/* Aarohi Momos Cafe - service worker.
   Network first for the app itself, so a deploy is never hidden behind a cache.
   Cache is the offline fallback only. Bump VERSION on every deploy. */

var VERSION = 'v3.0.6';
var CACHE = 'aarohi-' + VERSION;
var SHELL = [
  './',
  './index.html',
  './counter.html',
  './shop.css',
  './shop.js',
  './qr.js',
  './styles.css',
  './app.js',
  './supabase-sync.js',
  './thermal-printer.js',
  './manifest-shop.webmanifest',
  './manifest.webmanifest',
  './icon-shop.svg',
  './icon-shop-192.png',
  './icon.svg',
  './inter.woff2',
  './dev.woff2'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(SHELL.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () { /* optional file */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE && (key.indexOf('aarohi-') === 0 || key.indexOf('counter-cafe-billing-') === 0)) return caches.delete(key);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (event) {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

function networkFirst(request, fallbackUrl) {
  return fetch(request).then(function (response) {
    if (response && response.ok) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
    }
    return response;
  }).catch(function () {
    return caches.match(request).then(function (hit) {
      return hit || (fallbackUrl ? caches.match(fallbackUrl) : null) || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    });
  });
}

function cacheFirst(request) {
  return caches.match(request).then(function (hit) {
    return hit || fetch(request).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
      }
      return response;
    }).catch(function () { return new Response('', { status: 504 }); });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Supabase and everything else goes straight to the network

  if (request.mode === 'navigate') {
    var fallback = /counter\.html/.test(url.pathname) ? './counter.html' : './index.html';
    event.respondWith(networkFirst(request, fallback));
    return;
  }

  if (/\/fonts\//.test(url.pathname) || /\.(png|jpe?g|svg|webp|ico)$/.test(url.pathname)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (/\.(css|js|json|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/')) {
    event.respondWith(networkFirst(request));
  }
});
