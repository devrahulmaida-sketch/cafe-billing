/* Aarohi Momos Cafe - Supabase sync (plain REST, no library).
   Public publishable key only; every table is protected by row-level security. */
(function (global) {
  'use strict';

  const URL = 'https://vxtkxdnurrnfutaqnrhi.supabase.co';
  const KEY = 'sb_publishable_NR75I4zXOrT8SNYW93-mYw_FTx2hE1g';
  const SESSION_KEY = 'aarohi-sync-session';

  function baseHeaders(token) {
    return {
      apikey: KEY,
      Authorization: 'Bearer ' + (token || KEY),
      'Content-Type': 'application/json'
    };
  }

  function readSession() {
    try {
      const raw = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (!raw || !raw.access_token) return null;
      return raw;
    } catch (error) { return null; }
  }

  function saveSession(data, email) {
    const session = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      email: email || data.user?.email || ''
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  function clearSession() { localStorage.removeItem(SESSION_KEY); }

  async function signIn(email, password) {
    const response = await fetch(URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: baseHeaders(),
      body: JSON.stringify({ email, password })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error_description || data.msg || data.message || 'Login nahi hua');
    return saveSession(data, email);
  }

  async function refreshSession() {
    const session = readSession();
    if (!session || !session.refresh_token) return null;
    const response = await fetch(URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: baseHeaders(),
      body: JSON.stringify({ refresh_token: session.refresh_token })
    });
    if (!response.ok) { clearSession(); return null; }
    const data = await response.json();
    return saveSession(data, session.email);
  }

  async function token(requireAuth) {
    let session = readSession();
    if (!session) {
      if (requireAuth) throw new Error('Login chahiye');
      return null;
    }
    if (session.expires_at - 60000 < Date.now()) session = await refreshSession();
    if (!session && requireAuth) throw new Error('Session khatam - dobara login karo');
    return session ? session.access_token : null;
  }

  async function rest(path, options = {}, requireAuth = false) {
    const authToken = await token(requireAuth);
    const response = await fetch(URL + '/rest/v1/' + path, {
      ...options,
      headers: { ...baseHeaders(authToken), ...(options.headers || {}) }
    });
    if (!response.ok) {
      const text = await response.text().catch(() => '');
      throw new Error('Sync ' + response.status + ': ' + text.slice(0, 160));
    }
    if (response.status === 204) return null;
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }

  const api = {
    URL,
    signedIn: () => !!readSession(),
    sessionEmail: () => (readSession() || {}).email || '',
    signIn,
    signOut: clearSession,
    menu: () => rest('menu_items?select=*&order=sort_order.asc'),
    settings: () => rest('shop_settings?id=eq.1&select=*'),
    orders: (limit = 100) => rest('orders?select=*&order=created_at.desc&limit=' + limit, {}, true),
    insertOrder: order => rest('orders', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify(order)
    }, false),
    patchOrder: (id, patch) => rest('orders?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify(patch)
    }, true),
    saveSettings: patch => rest('shop_settings?id=eq.1', {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify(patch)
    }, true)
  };

  global.Sync = api;
})(window);
