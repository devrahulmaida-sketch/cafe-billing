/* Aarohi Momos Cafe - customer shop front.
   Plain JS, no build step. Talks to Supabase with the publishable key only:
   anon can read the menu and shop settings, insert one order, and read the
   status of a single order code through the order_status function. */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://vxtkxdnurrnfutaqnrhi.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_NR75I4zXOrT8SNYW93-mYw_FTx2hE1g';
  var PLACEHOLDER_UPI = 'aarohi@upi'; // the value shop_settings still ships with; Online stays off until it changes
  var LS = { lang: 'aarohi-shop-lang', cart: 'aarohi-shop-cart', order: 'aarohi-shop-last-order', menu: 'aarohi-shop-menu' };
  var POLL_MS = 8000;

  /* ---------------- text ---------------- */

  var T = {
    hinglish: {
      open: 'Khula hai', closed: 'Band hai',
      step1: 'Menu se chuno', step1s: 'Item tap karo',
      step2: 'Order karo', step2s: 'Code milega',
      step3: 'Counter se lo', step3s: 'Taiyar hone par',
      search: 'Momo dhundo...', all: 'Sab', searchClear: 'Search clear karo',
      add: 'Add', awaitingRate: 'Rate abhi fix nahi hui', soldOut: 'Aaj khatam',
      cart: 'Cart', cartEmpty: 'Cart khali hai', cartEmptySub: 'Menu se momos add karo.', browse: 'Menu dekho',
      noResults: 'Kuch nahi mila', noResultsSub: 'Doosra naam ya category try karo.',
      yourOrder: 'Aapka order', clearCart: 'Khali karo', noteBtn: 'Note likho', noteEdit: 'Note badlo',
      notePlaceholder: 'extra chutney, kam mirch...',
      details: 'Aapki detail', name: 'Naam', namePh: 'Aapka naam', phone: 'Phone', phoneOpt: 'optional',
      phonePh: '10 digit number', shopNote: 'Dukaan ke liye note', shopNoteOpt: 'optional',
      shopNotePh: 'kam mirch, jaldi chahiye...',
      payment: 'Paisa kaise doge?', cash: 'Cash', cashSub: 'Counter par dena', online: 'UPI online',
      onlineSub: 'UPI id se pay karo', onlineOff: 'Abhi available nahi', onlineOffSub: 'Sample UPI id lagi hai, isliye online band hai',
      total: 'Total', place: 'Order karo', placing: 'Order ja raha hai...',
      failNet: 'Internet nahi hai', failNetSub: 'Connection check karo, phir dobara try karo. Aapka cart safe hai.',
      failServer: 'Order nahi gaya', failServerSub: 'Dukaan tak order nahi pahuncha. Dobara try karo.', retry: 'Dobara try karo',
      failMenu: 'Menu badal gaya', failMenuSub: 'Koi item abhi available nahi hai. Page refresh karke dobara try karo.',
      closedTitle: 'Dukaan abhi band hai', closedSub: 'Abhi order nahi le rahe. Thodi der baad try karo.',
      loading: 'Menu aa raha hai...', loadErr: 'Menu load nahi hua', loadErrSub: 'Internet check karke dobara try karo.',
      offline: 'Internet nahi hai', offlineSub: 'Purana menu dikha rahe hain. Order ke liye internet chahiye.',
      statusTitle: 'Order status', live: 'Live', offlineTag: 'Offline', lastCheck: 'Aakhri check',
      chipNew: 'Naya', chipPreparing: 'Ban raha', chipReady: 'Taiyar', chipDelivered: 'De diya', chipCancelled: 'Cancel',
      s1: 'Aapne order diya', s2: 'Dukaan ne confirm kiya', s3: 'Ban raha hai', s4: 'Taiyar hai', s5: 'De diya',
      stNew: 'Dukaan ne confirm nahi kiya', stNewSub: 'Counter wale ko ye code dikhao. Confirm karte hi status badal jayega.',
      stPreparing: 'Ban raha hai', stPreparingSub: 'Aapka order kitchen mein hai.',
      stReady: 'Taiyar hai', stReadySub: 'Counter se le lo, code dikhana.',
      stDelivered: 'De diya', stDeliveredSub: 'Maza aaye! Phir aana.',
      stCancelled: 'Order cancel ho gaya', stCancelledSub: 'Dukaan se baat karo.',
      stUnknown: 'Status nahi mila', stUnknownSub: 'Code check karo ya dukaan se poocho.',
      keepPage: 'Ye page khula rakho, status apne aap update hoga.',
      newOrder: 'Naya order', callShop: 'Call', waShop: 'WhatsApp',
      payAtCounter: 'Paisa counter par dena', payOnline: 'UPI se pay karo',
      scanQr: 'QR scan karke pay karo', upiIdLabel: 'UPI id', copy: 'Copy', copied: 'Copy ho gaya',
      placedTitle: 'Order chala gaya', item: 'item', items: 'items',
      yourCode: 'Aapka order code', showCode: 'Counter par ye code dikhao',
      shopNoteLabel: 'Dukaan ke liye', payLabel: 'Paisa', code: 'Code',
      added: 'add ho gaya', removed: 'hata diya', orderAgain: 'Phir se order karo',
      pickItems: 'Pehle kuch item add karo.', nameNeeded: 'Naam likho, counter par bulane ke liye.',
      phoneBad: 'Phone 10 digit ka hona chahiye.', qtyLimit: 'Ek item max 20.',
      footer: 'Order counter par pickup ke liye hai. Paisa counter par ya UPI se.',
      closedNote: 'Dukaan band hone par order nahi le sakte.', menuTitle: 'Menu aur order', refresh: 'Status refresh karo'
    },
    hi: {
      open: 'खुला है', closed: 'बंद है',
      step1: 'मेन्यू से चुनो', step1s: 'आइटम टैप करो',
      step2: 'ऑर्डर करो', step2s: 'कोड मिलेगा',
      step3: 'काउंटर से लो', step3s: 'तैयार होने पर',
      search: 'मोमोज़ खोजो...', all: 'सब', searchClear: 'सर्च साफ़ करो',
      add: 'जोड़ो', awaitingRate: 'रेट अभी तय नहीं हुई', soldOut: 'आज खत्म',
      cart: 'कार्ट', cartEmpty: 'कार्ट खाली है', cartEmptySub: 'मेन्यू से मोमोज़ जोड़ो।', browse: 'मेन्यू देखो',
      noResults: 'कुछ नहीं मिला', noResultsSub: 'दूसरा नाम या कैटेगरी ट्राई करो।',
      yourOrder: 'आपका ऑर्डर', clearCart: 'खाली करो', noteBtn: 'नोट लिखो', noteEdit: 'नोट बदलो',
      notePlaceholder: 'एक्स्ट्रा चटनी, कम मिर्च...',
      details: 'आपकी डिटेल', name: 'नाम', namePh: 'आपका नाम', phone: 'फ़ोन', phoneOpt: 'ऑप्शनल',
      phonePh: '10 अंकों का नंबर', shopNote: 'दुकान के लिए नोट', shopNoteOpt: 'ऑप्शनल',
      shopNotePh: 'कम मिर्च, जल्दी चाहिए...',
      payment: 'पैसा कैसे दोगे?', cash: 'कैश', cashSub: 'काउंटर पर देना', online: 'UPI ऑनलाइन',
      onlineSub: 'UPI id से पे करो', onlineOff: 'अभी उपलब्ध नहीं', onlineOffSub: 'सैंपल UPI id लगी है, इसलिए ऑनलाइन बंद है',
      total: 'टोटल', place: 'ऑर्डर करो', placing: 'ऑर्डर जा रहा है...',
      failNet: 'इंटरनेट नहीं है', failNetSub: 'कनेक्शन चेक करो, फिर दोबारा ट्राई करो। आपका कार्ट सेफ है।',
      failServer: 'ऑर्डर नहीं गया', failServerSub: 'दुकान तक ऑर्डर नहीं पहुंचा। दोबारा ट्राई करो।', retry: 'दोबारा ट्राई करो',
      failMenu: 'मेन्यू बदल गया', failMenuSub: 'कोई आइटम अभी उपलब्ध नहीं है। पेज रीफ्रेश करके दोबारा ट्राई करो।',
      closedTitle: 'दुकान अभी बंद है', closedSub: 'अभी ऑर्डर नहीं ले रहे। थोड़ी देर बाद ट्राई करो।',
      loading: 'मेन्यू आ रहा है...', loadErr: 'मेन्यू लोड नहीं हुआ', loadErrSub: 'इंटरनेट चेक करके दोबारा ट्राई करो।',
      offline: 'इंटरनेट नहीं है', offlineSub: 'पुराना मेन्यू दिखा रहे हैं। ऑर्डर के लिए इंटरनेट चाहिए।',
      statusTitle: 'ऑर्डर स्टेटस', live: 'लाइव', offlineTag: 'ऑफलाइन', lastCheck: 'आखिरी चेक',
      chipNew: 'नया', chipPreparing: 'बन रहा', chipReady: 'तैयार', chipDelivered: 'दे दिया', chipCancelled: 'कैंसल',
      s1: 'आपने ऑर्डर दिया', s2: 'दुकान ने कन्फर्म किया', s3: 'बन रहा है', s4: 'तैयार है', s5: 'दे दिया',
      stNew: 'दुकान ने कन्फर्म नहीं किया', stNewSub: 'काउंटर वाले को ये कोड दिखाओ। कन्फर्म करते ही स्टेटस बदल जाएगा।',
      stPreparing: 'बन रहा है', stPreparingSub: 'आपका ऑर्डर किचन में है।',
      stReady: 'तैयार है', stReadySub: 'काउंटर से ले लो, कोड दिखाना।',
      stDelivered: 'दे दिया', stDeliveredSub: 'मज़ा आए! फिर आना।',
      stCancelled: 'ऑर्डर कैंसल हो गया', stCancelledSub: 'दुकान से बात करो।',
      stUnknown: 'स्टेटस नहीं मिला', stUnknownSub: 'कोड चेक करो या दुकान से पूछो।',
      keepPage: 'ये पेज खुला रखो, स्टेटस अपने आप अपडेट होगा।',
      newOrder: 'नया ऑर्डर', callShop: 'कॉल', waShop: 'व्हाट्सऐप',
      payAtCounter: 'पैसा काउंटर पर देना', payOnline: 'UPI से पे करो',
      scanQr: 'QR स्कैन करके पे करो', upiIdLabel: 'UPI id', copy: 'कॉपी', copied: 'कॉपी हो गया',
      placedTitle: 'ऑर्डर चला गया', item: 'आइटम', items: 'आइटम',
      yourCode: 'आपका ऑर्डर कोड', showCode: 'काउंटर पर ये कोड दिखाओ',
      shopNoteLabel: 'दुकान के लिए', payLabel: 'पैसा', code: 'कोड',
      added: 'जुड़ गया', removed: 'हटा दिया', orderAgain: 'फिर से ऑर्डर करो',
      pickItems: 'पहले कुछ आइटम जोड़ो।', nameNeeded: 'नाम लिखो, काउंटर पर बुलाने के लिए।',
      phoneBad: 'फ़ोन 10 अंकों का होना चाहिए।', qtyLimit: 'एक आइटम max 20।',
      footer: 'ऑर्डर काउंटर पर पिकअप के लिए है। पैसा काउंटर पर या UPI से।',
      closedNote: 'दुकान बंद होने पर ऑर्डर नहीं ले सकते।', menuTitle: 'मेन्यू और ऑर्डर', refresh: 'स्टेटस रीफ्रेश करो'
    },
    en: {
      open: 'Open now', closed: 'Closed',
      step1: 'Pick your momos', step1s: 'Tap an item',
      step2: 'Place the order', step2s: 'Get a code',
      step3: 'Collect at counter', step3s: 'When it is ready',
      search: 'Search momos...', all: 'All', searchClear: 'Clear search',
      add: 'Add', awaitingRate: 'Price not set yet', soldOut: 'Sold out today',
      cart: 'Cart', cartEmpty: 'Your cart is empty', cartEmptySub: 'Add some momos from the menu.', browse: 'Browse menu',
      noResults: 'Nothing found', noResultsSub: 'Try another name or category.',
      yourOrder: 'Your order', clearCart: 'Clear', noteBtn: 'Add a note', noteEdit: 'Edit note',
      notePlaceholder: 'extra chutney, less chilli...',
      details: 'Your details', name: 'Name', namePh: 'Your name', phone: 'Phone', phoneOpt: 'optional',
      phonePh: '10 digit number', shopNote: 'Note for the shop', shopNoteOpt: 'optional',
      shopNotePh: 'less chilli, needed quickly...',
      payment: 'How will you pay?', cash: 'Cash', cashSub: 'Pay at the counter', online: 'UPI online',
      onlineSub: 'Pay with UPI id', onlineOff: 'Not available yet', onlineOffSub: 'A sample UPI id is set, so online is off',
      total: 'Total', place: 'Place order', placing: 'Placing your order...',
      failNet: 'You are offline', failNetSub: 'Check your connection and try again. Your cart is safe.',
      failServer: 'Order did not go through', failServerSub: 'The order did not reach the shop. Please try again.', retry: 'Try again',
      failMenu: 'The menu changed', failMenuSub: 'An item is not available right now. Refresh the page and try again.',
      closedTitle: 'The shop is closed', closedSub: 'We are not taking orders right now. Please try a little later.',
      loading: 'Loading the menu...', loadErr: 'Could not load the menu', loadErrSub: 'Check your connection and try again.',
      offline: 'You are offline', offlineSub: 'Showing the last saved menu. Ordering needs internet.',
      statusTitle: 'Order status', live: 'Live', offlineTag: 'Offline', lastCheck: 'Last checked',
      chipNew: 'New', chipPreparing: 'Cooking', chipReady: 'Ready', chipDelivered: 'Done', chipCancelled: 'Cancelled',
      s1: 'You placed the order', s2: 'Shop confirmed', s3: 'Being made', s4: 'Ready', s5: 'Handed over',
      stNew: 'Shop has not confirmed yet', stNewSub: 'Show this code at the counter. The status changes as soon as they confirm.',
      stPreparing: 'Being made', stPreparingSub: 'Your order is in the kitchen.',
      stReady: 'Ready', stReadySub: 'Collect it at the counter and show the code.',
      stDelivered: 'Handed over', stDeliveredSub: 'Enjoy! Come back soon.',
      stCancelled: 'Order cancelled', stCancelledSub: 'Please talk to the shop.',
      stUnknown: 'Status not found', stUnknownSub: 'Check the code or ask the shop.',
      keepPage: 'Keep this page open, the status updates by itself.',
      newOrder: 'New order', callShop: 'Call', waShop: 'WhatsApp',
      payAtCounter: 'Pay at the counter', payOnline: 'Pay by UPI',
      scanQr: 'Scan this QR to pay', upiIdLabel: 'UPI id', copy: 'Copy', copied: 'Copied',
      placedTitle: 'Order placed', item: 'item', items: 'items',
      yourCode: 'Your order code', showCode: 'Show this code at the counter',
      shopNoteLabel: 'Note for the shop', payLabel: 'Payment', code: 'Code',
      added: 'added', removed: 'removed', orderAgain: 'Order again',
      pickItems: 'Add something first.', nameNeeded: 'Add your name so the counter can call you.',
      phoneBad: 'Phone should be 10 digits.', qtyLimit: 'Max 20 of one item.',
      footer: 'Orders are for pickup at the counter. Pay by cash or UPI.',
      closedNote: 'Orders are off while the shop is closed.', menuTitle: 'Menu and ordering', refresh: 'Refresh status'
    }
  };

  var HI_WORDS = {
    veg: 'वेज', steam: 'स्टीम', momos: 'मोमोज़', corn: 'कॉर्न', cheese: 'चीज़', paneer: 'पनीर',
    fried: 'फ्राइड', tandoori: 'तंदूरी', gravy: 'ग्रेवी', crispy: 'क्रिस्पी', pizza: 'पिज़्ज़ा',
    chipotle: 'चिपोटले', pcs: 'पीस', rate: 'रेट', confirm: 'कन्फर्म', karo: 'करो'
  };
  var HI_CATS = {
    steam: 'स्टीम', fried: 'फ्राइड', tandoori: 'तंदूरी', gravy: 'ग्रेवी', crispy: 'क्रिस्पी',
    pizza: 'पिज़्ज़ा', chipotle: 'चिपोटले', 'tandoori chipotle': 'तंदूरी चिपोटले',
    'tandoori pizza': 'तंदूरी पिज़्ज़ा', 'crispy chipotle': 'क्रिस्पी चिपोटले'
  };

  /* ---------------- state ---------------- */

  var state = {
    lang: 'hinglish',
    menu: [],
    settings: null,
    loading: true,
    loadError: null,
    fromCache: false,
    online: true,
    cart: {},
    query: '',
    tab: 'all',
    sheet: false,
    noteOpen: {},
    form: { name: '', phone: '', note: '', pay: 'cash' },
    placing: false,
    placeError: null,
    order: null,
    status: null,
    statusError: null,
    statusAt: null,
    view: 'menu'
  };

  var pollTimer = null;
  var booted = false;

  function t(key) { return (T[state.lang] && T[state.lang][key]) || T.en[key] || key; }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function money(n) {
    var v = Math.round(Number(n) || 0);
    return '₹' + v.toLocaleString('en-IN');
  }

  function itemName(item) {
    if (state.lang !== 'hi') return item.name;
    return String(item.name).replace(/[A-Za-z]+/g, function (w) {
      return HI_WORDS[w.toLowerCase()] || w;
    });
  }

  function catName(cat) {
    if (state.lang !== 'hi') return cat;
    return HI_CATS[String(cat).toLowerCase()] || cat;
  }

  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* private mode */ }
    return null;
  }

  function icon(name, size) {
    var s = size || 18;
    var paths = {
      pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
      phone: '<path d="M6.6 3.5h2.8l1.4 3.5-2 1.3a11 11 0 0 0 5 5l1.3-2 3.5 1.4v2.8a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"/>',
      search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      minus: '<path d="M5 12h14"/>',
      check: '<path d="m5 13 4.5 4.5L19 7"/>',
      alert: '<path d="M12 4.5 3 20h18L12 4.5Z"/><path d="M12 10v4"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
      wa: '<path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z"/><path d="M9.2 8.6c.3 2.4 1.9 4 4.3 4.3"/>',
      copy: '<rect x="9" y="9" width="11" height="11" rx="2.4"/><path d="M15 6.5A2.5 2.5 0 0 0 12.5 4H6a2 2 0 0 0-2 2v6.5A2.5 2.5 0 0 0 6.5 15"/>',
      cart: '<path d="M4 5h2l2.2 9.5h9.2L19 8H7"/><circle cx="9.5" cy="18.5" r="1.4"/><circle cx="17" cy="18.5" r="1.4"/>',
      arrow: '<path d="M5 12h13m-5-6 6 6-6 6"/>',
      shop: '<path d="M4 9.5 5.5 5h13L20 9.5"/><path d="M4 9.5h16V19H4z"/><path d="M9.5 19v-4.5h5V19"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".7" fill="currentColor"/>'
    };
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || '') + '</svg>';
  }

  /* ---------------- backend ---------------- */

  function headers() {
    return { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' };
  }

  function request(path, options, ms) {
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms || 15000) : null;
    var opts = Object.assign({}, options, ctrl ? { signal: ctrl.signal } : {});
    return fetch(SUPABASE_URL + path, opts).then(function (res) {
      if (timer) clearTimeout(timer);
      return res.text().then(function (text) {
        var data = null;
        try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
        if (!res.ok) {
          var err = new Error((data && (data.message || data.error_description)) || ('HTTP ' + res.status));
          err.status = res.status;
          err.code = data && data.code;
          throw err;
        }
        return data;
      });
    }, function (error) {
      if (timer) clearTimeout(timer);
      throw error;
    });
  }

  function fetchMenu() {
    return request('/rest/v1/menu_items?select=id,name,price,category,icon,available,sort_order&order=sort_order.asc', { headers: headers() });
  }

  function fetchSettings() {
    return request('/rest/v1/shop_settings?id=eq.1&select=id,cafe_name,address,phone,whatsapp,upi_id,is_open', { headers: headers() });
  }

  function postOrder(payload) {
    /* The price and the total are computed by place_order on the server.
       This only says which items and how many. */
    return request('/rest/v1/rpc/place_order', {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(payload)
    }, 20000);
  }

  function fetchStatus(code) {
    return request('/rest/v1/rpc/order_status', {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ p_code: code })
    }, 12000);
  }

  /* ---------------- derived ---------------- */

  function isOpen() {
    return !state.settings || state.settings.is_open !== false;
  }

  function upi() {
    var id = String((state.settings && state.settings.upi_id) || '').trim();
    var looksReal = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(id);
    var placeholder = !id || id.toLowerCase() === PLACEHOLDER_UPI;
    return { id: id, enabled: looksReal && !placeholder };
  }

  function orderable(item) {
    return item.available === true && Number(item.price) > 0;
  }

  function visibleMenu() {
    return state.menu.filter(function (item) { return item && item.name; });
  }

  function categories() {
    var seen = {};
    var list = [];
    visibleMenu().forEach(function (item) {
      var cat = item.category || 'Momos';
      if (!seen[cat]) { seen[cat] = { name: cat, total: 0, ready: 0 }; list.push(seen[cat]); }
      seen[cat].total += 1;
      if (orderable(item)) seen[cat].ready += 1;
    });
    return list;
  }

  function matches(item) {
    if (state.tab !== 'all' && (item.category || 'Momos') !== state.tab) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (item.name + ' ' + (item.category || '') + ' ' + itemName(item)).toLowerCase().indexOf(q) > -1;
  }

  function cartLines() {
    var out = [];
    Object.keys(state.cart).forEach(function (id) {
      var entry = state.cart[id];
      var item = state.menu.filter(function (m) { return m.id === id; })[0];
      if (!item || !entry || entry.qty < 1) return;
      out.push({ item: item, qty: entry.qty, note: entry.note || '', line: Number(item.price) * entry.qty });
    });
    return out;
  }

  function cartTotals() {
    var lines = cartLines();
    var count = 0, total = 0;
    lines.forEach(function (l) { count += l.qty; total += l.line; });
    return { lines: lines, count: count, total: total };
  }

  function canOrder() {
    return isOpen() && cartTotals().count > 0;
  }

  /* ---------------- view: menu ---------------- */

  function brandMark(size) {
    var s = size || 42;
    return '<svg class="brand-mark" width="' + s + '" height="' + s + '" viewBox="0 0 64 64" role="img" aria-label="Aarohi Momos Cafe">' +
      '<defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f79a3c"/><stop offset="1" stop-color="#cf5118"/></linearGradient></defs>' +
      '<rect width="64" height="64" rx="18" fill="url(#bm)"/>' +
      '<path d="M32 26c-9.6 0-16 6.3-16 14.2h32C48 32.3 41.6 26 32 26Z" fill="#fff" opacity=".96"/>' +
      '<path d="M32 26v9M25.5 28.2l3.4 6.6M38.5 28.2l-3.4 6.6M20.5 34.4l5.2 4M43.5 34.4l-5.2 4" stroke="#e8712a" stroke-width="1.7" stroke-linecap="round" fill="none"/>' +
      '<path d="M15.5 42.5h33" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".92"/>' +
      '<path d="M27.5 20.5c0-2.2 2-3 2-5.2M34.5 20c0-2.2 2-3 2-5.2" stroke="#fff" stroke-width="2.1" stroke-linecap="round" opacity=".62" fill="none"/>' +
      '</svg>';
  }

  function topbarHtml() {
    var name = (state.settings && state.settings.cafe_name) || 'Aarohi Momos Cafe';
    var open = isOpen();
    return '<div class="topbar" id="topbar"><div class="topbar-inner">' +
      '<div class="brand">' + brandMark(42) +
        '<div class="brand-text"><div class="brand-name">' + esc(name) + '</div>' +
        '<div class="brand-sub">' + esc(open ? t('open') : t('closed')) + ' · Mandsaur</div></div>' +
      '</div>' +
      '<div class="lang" role="group" aria-label="Language">' +
        langBtn('hi', 'हिं') + langBtn('hinglish', 'Hing') + langBtn('en', 'EN') +
      '</div>' +
    '</div></div>';
  }

  function langBtn(code, label) {
    return '<button type="button" data-action="lang" data-lang="' + code + '" aria-pressed="' + (state.lang === code) + '">' + label + '</button>';
  }

  function heroHtml() {
    var s = state.settings || {};
    var open = isOpen();
    return '<section class="hero">' +
      '<div class="hero-top"><div>' +
        '<div class="hero-kicker">Aarohi Momos Cafe</div>' +
        '<h1 class="hero-title">' + (state.lang === 'hi' ? '<span class="dev">मोमोज़ का असली स्वाद</span>' : state.lang === 'en' ? 'Momos, made fresh in Mandsaur' : 'Mandsaur ke momos, taaza bante hain') + '</h1>' +
      '</div>' +
      '<span class="pill ' + (open ? 'pill-open' : 'pill-closed') + '"><i class="dot"></i>' + esc(open ? t('open') : t('closed')) + '</span>' +
      '</div>' +
      '<div class="hero-meta">' +
        (s.address ? '<span>' + icon('pin', 14) + esc(s.address) + '</span>' : '') +
        (s.phone ? '<span>' + icon('phone', 14) + '<a href="tel:+91' + esc(String(s.phone).replace(/\D/g, '').slice(-10)) + '">' + esc(s.phone) + '</a></span>' : '') +
      '</div>' +
      '<div class="hero-steps">' +
        '<div class="hero-step"><span class="num">1</span><b>' + esc(t('step1')) + '</b>' + esc(t('step1s')) + '</div>' +
        '<div class="hero-step"><span class="num">2</span><b>' + esc(t('step2')) + '</b>' + esc(t('step2s')) + '</div>' +
        '<div class="hero-step"><span class="num">3</span><b>' + esc(t('step3')) + '</b>' + esc(t('step3s')) + '</div>' +
      '</div>' +
    '</section>';
  }

  function controlsHtml() {
    return '<div class="controls">' +
      '<div class="search">' + icon('search', 18) +
        '<input id="searchInput" type="search" inputmode="search" autocomplete="off" enterkeyhint="search" ' +
        'placeholder="' + esc(t('search')) + '" aria-label="' + esc(t('search')) + '" value="' + esc(state.query) + '">' +
        (state.query ? '<button type="button" class="search-clear" data-action="clear-search" aria-label="' + esc(t('searchClear')) + '">' + icon('close', 16) + '</button>' : '') +
      '</div>' +
      '<div class="tabs" id="tabs" role="tablist">' + tabsHtml() + '</div>' +
    '</div>';
  }

  function tabsHtml() {
    var cats = categories();
    var all = visibleMenu().filter(orderable).length;
    var html = '<button type="button" class="tab" role="tab" data-action="tab" data-tab="all" aria-selected="' + (state.tab === 'all') + '">' +
      esc(t('all')) + '<span class="count">' + all + '</span></button>';
    cats.forEach(function (cat) {
      html += '<button type="button" class="tab" role="tab" data-action="tab" data-tab="' + esc(cat.name) + '" aria-selected="' + (state.tab === cat.name) + '">' +
        esc(catName(cat.name)) + '<span class="count">' + cat.ready + '</span></button>';
    });
    return html;
  }

  function itemHtml(item) {
    var entry = state.cart[item.id];
    var qty = entry ? entry.qty : 0;
    var ok = orderable(item);
    var why = '';
    if (!ok) {
      why = Number(item.price) > 0
        ? '<div class="item-why sold">' + icon('alert', 12) + esc(t('soldOut')) + '</div>'
        : '<div class="item-why">' + icon('alert', 12) + esc(t('awaitingRate')) + '</div>';
    }
    var action = '';
    if (ok && !isOpen()) {
      action = '<button type="button" class="add" disabled title="' + esc(t('closedNote')) + '">' + esc(t('closedTitle')) + '</button>';
    } else if (ok) {
      action = qty > 0
        ? '<div class="stepper"><button type="button" data-action="dec" data-id="' + esc(item.id) + '" aria-label="' + esc(t('removed')) + '">−</button>' +
          '<span class="qty">' + qty + '</span>' +
          '<button type="button" data-action="inc" data-id="' + esc(item.id) + '" aria-label="' + esc(t('added')) + '">+</button></div>'
        : '<button type="button" class="add" data-action="inc" data-id="' + esc(item.id) + '">' + esc(t('add')) + '</button>';
    }
    return '<article class="item' + (ok ? '' : ' out') + '" data-item="' + esc(item.id) + '">' +
      '<div class="item-tile" aria-hidden="true">' + esc(item.icon || '🥟') + '</div>' +
      '<div class="item-body"><h3 class="item-name">' + esc(itemName(item)) + '</h3>' +
        (Number(item.price) > 0 ? '<div class="item-price">' + money(item.price) + (ok ? '' : '<small>' + esc(catName(item.category || '')) + '</small>') + '</div>' : '') +
        why +
      '</div>' +
      '<div class="item-action">' + action + '</div>' +
    '</article>';
  }

  function listHtml() {
    if (state.loading) {
      var sk = '';
      for (var i = 0; i < 5; i++) sk += '<div class="sk-item"></div>';
      return '<div class="skeleton" aria-hidden="true">' + sk + '</div><p class="sr-only">' + esc(t('loading')) + '</p>';
    }
    if (state.loadError && !state.menu.length) {
      return '<div class="state"><div class="state-emoji">😕</div><h3>' + esc(t('loadErr')) + '</h3><p>' + esc(t('loadErrSub')) + '</p>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="reload">' + esc(t('retry')) + '</button></div>';
    }
    var items = visibleMenu().filter(matches);
    if (!items.length) {
      return '<div class="state"><div class="state-emoji">🔍</div><h3>' + esc(t('noResults')) + '</h3><p>' + esc(t('noResultsSub')) + '</p>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="reset-filters">' + esc(t('browse')) + '</button></div>';
    }
    var groups = [];
    var map = {};
    items.forEach(function (item) {
      var cat = item.category || 'Momos';
      if (!map[cat]) { map[cat] = []; groups.push(cat); }
      map[cat].push(item);
    });
    var html = '';
    groups.forEach(function (cat) {
      var list = map[cat];
      var ready = list.filter(orderable).length;
      html += '<section class="section"><div class="section-head"><h2 class="section-title">' + esc(catName(cat)) + '</h2>' +
        '<span class="section-note">' + ready + '/' + list.length + ' ' + esc(t('items')) + '</span></div>' +
        '<div class="items">' + list.map(itemHtml).join('') + '</div></section>';
    });
    return html;
  }

  function cartbarHtml() {
    var totals = cartTotals();
    if (!totals.count || state.view !== 'menu' || !isOpen()) return '<div class="cartbar" id="cartbar"><div class="cartbar-inner"></div></div>';
    return '<div class="cartbar show" id="cartbar"><div class="cartbar-inner">' +
      '<div class="cartbar-text"><div class="cartbar-count">' + totals.count + ' ' + esc(totals.count === 1 ? t('item') : t('items')) + '</div>' +
      '<div class="cartbar-total">' + money(totals.total) + '</div></div>' +
      '<button type="button" class="btn btn-primary" data-action="open-cart">' + icon('cart', 18) + esc(t('cart')) + '</button>' +
    '</div></div>';
  }

  /* ---------------- view: cart sheet ---------------- */

  function sheetHtml() {
    if (!state.sheet) return '';
    var totals = cartTotals();
    var body = '';
    if (!totals.lines.length) {
      body = '<div class="state" style="margin-top:6px"><div class="state-emoji">🛒</div><h3>' + esc(t('cartEmpty')) + '</h3>' +
        '<p>' + esc(t('cartEmptySub')) + '</p><button type="button" class="btn btn-primary btn-sm" data-action="close-cart">' + esc(t('browse')) + '</button></div>';
    } else {
      body = '<div class="lines">' + totals.lines.map(lineHtml).join('') + '</div>' +
        formHtml() + totalsHtml(totals) + (state.placeError ? errorHtml() : '');
    }
    return '<div class="backdrop show" id="backdrop" data-action="close-cart"></div>' +
      '<div class="sheet show" id="sheet" role="dialog" aria-modal="true" aria-label="' + esc(t('yourOrder')) + '"><div class="sheet-inner">' +
        '<div class="sheet-grab"><i></i></div>' +
        '<div class="sheet-head"><div><h2>' + esc(t('yourOrder')) + '</h2>' +
          '<p>' + (totals.count ? totals.count + ' ' + esc(totals.count === 1 ? t('item') : t('items')) + ' · ' + money(totals.total) : esc(t('cartEmpty'))) + '</p></div>' +
          '<button type="button" class="sheet-close" data-action="close-cart" aria-label="Close">' + icon('close', 18) + '</button></div>' +
        '<div class="sheet-body" id="sheetBody">' + body + '</div>' +
        (totals.lines.length ? '<div class="sheet-foot">' +
          '<button type="button" class="btn btn-primary btn-block" data-action="place" ' + (state.placing || !isOpen() ? 'disabled' : '') + '>' +
          (state.placing ? esc(t('placing')) : esc(t('place')) + ' · ' + money(totals.total)) + '</button></div>' : '') +
      '</div></div>';
  }

  function lineHtml(line) {
    var open = !!state.noteOpen[line.item.id];
    var has = !!line.note;
    return '<div class="line" data-line="' + esc(line.item.id) + '">' +
      '<div><div class="line-name">' + esc(itemName(line.item)) + '</div>' +
        '<div class="line-price">' + money(line.item.price) + ' × ' + line.qty + '</div></div>' +
      '<div style="display:flex;align-items:center;gap:10px;justify-content:flex-end">' +
        '<div class="stepper"><button type="button" data-action="dec" data-id="' + esc(line.item.id) + '" aria-label="−">−</button>' +
        '<span class="qty">' + line.qty + '</span>' +
        '<button type="button" data-action="inc" data-id="' + esc(line.item.id) + '" aria-label="+">+</button></div>' +
        '<div class="line-total">' + money(line.line) + '</div>' +
      '</div>' +
      '<div class="line-note-row">' +
        (open
          ? '<textarea class="line-note" rows="1" data-note="' + esc(line.item.id) + '" maxlength="80" placeholder="' + esc(t('notePlaceholder')) + '">' + esc(line.note) + '</textarea>'
          : '<button type="button" class="note-toggle' + (has ? ' has' : '') + '" data-action="toggle-note" data-id="' + esc(line.item.id) + '">' +
            (has ? esc(t('noteEdit')) + ': ' + esc(line.note) : esc(t('noteBtn'))) + '</button>') +
      '</div>' +
    '</div>';
  }

  function formHtml() {
    var f = state.form;
    return '<div class="form">' +
      '<div class="field"><label for="fName">' + esc(t('name')) + '</label>' +
        '<input id="fName" name="name" autocomplete="name" maxlength="60" placeholder="' + esc(t('namePh')) + '" value="' + esc(f.name) + '"></div>' +
      '<div class="field"><label for="fPhone">' + esc(t('phone')) + ' <span class="hint">(' + esc(t('phoneOpt')) + ')</span></label>' +
        '<input id="fPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="10" placeholder="' + esc(t('phonePh')) + '" value="' + esc(f.phone) + '"></div>' +
      '<div class="field"><label for="fNote">' + esc(t('shopNote')) + ' <span class="hint">(' + esc(t('shopNoteOpt')) + ')</span></label>' +
        '<textarea id="fNote" name="note" rows="2" maxlength="200" placeholder="' + esc(t('shopNotePh')) + '">' + esc(f.note) + '</textarea></div>' +
      '<div class="field"><label>' + esc(t('payment')) + '</label>' + payHtml() + '</div>' +
    '</div>';
  }

  function payHtml() {
    var u = upi();
    var cash = '<button type="button" class="pay-opt" data-action="pay" data-pay="cash" aria-pressed="' + (state.form.pay === 'cash') + '">' +
      '<span class="pay-radio"></span><span><span class="pay-label">' + esc(t('cash')) + '</span><br><span class="pay-sub">' + esc(t('cashSub')) + '</span></span><span></span></button>';
    var online = u.enabled
      ? '<button type="button" class="pay-opt" data-action="pay" data-pay="online" aria-pressed="' + (state.form.pay === 'online') + '">' +
        '<span class="pay-radio"></span><span><span class="pay-label">' + esc(t('online')) + '</span><br><span class="pay-sub">' + esc(u.id) + '</span></span><span></span></button>'
      : '<button type="button" class="pay-opt" disabled aria-pressed="false" title="' + esc(t('onlineOffSub')) + '">' +
        '<span class="pay-radio"></span><span><span class="pay-label">' + esc(t('online')) + '</span><br><span class="pay-sub">' + esc(t('onlineOffSub')) + '</span></span>' +
        '<span class="pay-badge">' + esc(t('onlineOff')) + '</span></button>';
    return '<div class="pay">' + cash + online + '</div>';
  }

  function totalsHtml(totals) {
    return '<div class="totals">' +
      '<div class="total-row grand"><span>' + esc(t('total')) + '</span><span>' + money(totals.total) + '</span></div>' +
    '</div>';
  }

  function errorHtml() {
    var e = state.placeError;
    var head = { net: 'failNet', closed: 'closedTitle', menu: 'failMenu', server: 'failServer' }[e] || 'failServer';
    var sub = { net: 'failNetSub', closed: 'closedSub', menu: 'failMenuSub', server: 'failServerSub' }[e] || 'failServerSub';
    return '<div class="notice notice-red" style="margin-top:14px">' + icon('alert', 18) +
      '<div><b>' + esc(t(head)) + '</b>' + esc(t(sub)) + '</div></div>';
  }

  /* ---------------- view: order status ---------------- */

  var STEP_KEYS = ['s1', 's2', 's3', 's4', 's5'];

  function statusWord(status) {
    return { new: t('stNew'), preparing: t('stPreparing'), ready: t('stReady'), delivered: t('stDelivered'), cancelled: t('stCancelled') }[status] || t('stUnknown');
  }

  function statusSay(status) {
    return { new: t('stNewSub'), preparing: t('stPreparingSub'), ready: t('stReadySub'), delivered: t('stDeliveredSub'), cancelled: t('stCancelledSub') }[status] || t('stUnknownSub');
  }

  function progress(status) {
    return {
      new: { done: 1, current: 2 },
      preparing: { done: 2, current: 3 },
      ready: { done: 3, current: 4 },
      delivered: { done: 5, current: 0 },
      cancelled: { done: 1, current: 0 }
    }[status] || { done: 1, current: 2 };
  }

  function fmtTime(value) {
    if (!value) return '';
    var d = new Date(value);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleTimeString(state.lang === 'en' ? 'en-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  function trackHtml(row) {
    var status = row ? row.status : 'new';
    var p = progress(status);
    var stamps = row ? [row.created_at, row.accepted_at, null, row.ready_at, row.delivered_at] : [];
    var html = '<div class="track">';
    STEP_KEYS.forEach(function (key, index) {
      var n = index + 1;
      var cls = 'step';
      if (p.done >= n) cls += ' done';
      if (p.current === n) cls += ' current';
      var time = fmtTime(stamps[index]);
      html += '<div class="' + cls + '"><div class="step-mark">' + (p.done >= n ? icon('check', 13) : n) + '</div>' +
        '<div><div class="step-title">' + esc(t(key)) + '</div>' +
        (time ? '<div class="step-time">' + esc(time) + '</div>' : '') + '</div></div>';
    });
    return html + '</div>';
  }

  var TONES = { new: 'new', preparing: 'preparing', ready: 'ready', delivered: 'delivered', cancelled: 'cancelled' };

  function toneOf(status) { return TONES[status] || 'new'; }

  function chipWord(status) {
    return { new: t('chipNew'), preparing: t('chipPreparing'), ready: t('chipReady'), delivered: t('chipDelivered'), cancelled: t('chipCancelled') }[status] || t('chipNew');
  }

  function statusCardHtml(changed) {
    var row = state.status;
    var status = row ? row.status : (state.statusError ? 'unknown' : 'new');
    var liveOn = state.online && !state.statusError;
    var checked = state.statusAt ? new Date(state.statusAt).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', second: '2-digit' }) : '';
    return '<div class="status-head">' +
        '<span class="status-chip"><i class="dot"></i>' + esc(chipWord(status)) + '</span>' +
        '<span class="status-live' + (liveOn ? '' : ' off') + '"><i class="dot"></i>' + esc(liveOn ? t('live') : t('offlineTag')) + '</span>' +
      '</div>' +
      '<div class="status-big' + (changed ? ' changed' : '') + '">' + esc(statusWord(status)) + '</div>' +
      '<div class="status-say">' + esc(statusSay(status)) + '</div>' +
      (checked ? '<div class="step-time" style="margin-top:8px">' + esc(t('lastCheck')) + ' ' + esc(checked) + '</div>' : '') +
      (status === 'cancelled' ? '' : trackHtml(row));
  }

  function orderSummaryHtml() {
    var o = state.order || {};
    var items = Array.isArray(o.items) ? o.items : [];
    var pay = o.pay === 'online' ? t('payOnline') : t('payAtCounter');
    var html = '<div class="order-summary">' +
      '<div class="sum-row"><span>' + esc(t('code')) + '</span><span>' + esc(o.code || '') + '</span></div>' +
      (items.length ? '<div class="sum-items">' + items.map(function (it) {
        return '<div class="sum-item"><span>' + esc(it.qty) + ' × ' + esc(it.name) + '</span><span>' + money(it.price * it.qty) + '</span></div>';
      }).join('') + '</div>' : '') +
      '<div class="sum-row" style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--line-strong)"><span>' + esc(t('total')) + '</span><span>' + money(o.total || (state.status && state.status.total) || 0) + '</span></div>' +
      '<div class="sum-row"><span>' + esc(t('payLabel')) + '</span><span>' + esc(pay) + '</span></div>' +
      (o.name ? '<div class="sum-row"><span>' + esc(t('name')) + '</span><span>' + esc(o.name) + '</span></div>' : '') +
      (o.note ? '<div class="sum-note">' + esc(t('shopNoteLabel')) + ': ' + esc(o.note) + '</div>' : '') +
    '</div>';
    return html;
  }

  function qrSvg(text) {
    if (typeof qrcode !== 'function') return '';
    try {
      var qr = qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      var n = qr.getModuleCount(), pad = 2, size = n + pad * 2, d = '';
      for (var r = 0; r < n; r++) {
        for (var c = 0; c < n; c++) {
          if (qr.isDark(r, c)) d += 'M' + (c + pad) + ' ' + (r + pad) + 'h1v1h-1z';
        }
      }
      return '<svg viewBox="0 0 ' + size + ' ' + size + '" shape-rendering="crispEdges" role="img" aria-label="UPI QR code"><rect width="' + size + '" height="' + size + '" fill="#fff"/><path d="' + d + '" fill="#2b1a10"/></svg>';
    } catch (e) { return ''; }
  }

  function upiUri(amount, code) {
    var u = upi();
    var name = (state.settings && state.settings.cafe_name) || 'Aarohi Momos Cafe';
    var parts = ['pa=' + encodeURIComponent(u.id), 'pn=' + encodeURIComponent(name)];
    if (amount) parts.push('am=' + encodeURIComponent(String(amount)));
    parts.push('cu=INR');
    if (code) parts.push('tn=' + encodeURIComponent('Order ' + code));
    return 'upi://pay?' + parts.join('&');
  }

  function upiCardHtml() {
    var o = state.order || {};
    var u = upi();
    if (!u.enabled || o.pay !== 'online') return '';
    var amount = o.total || (state.status && state.status.total) || 0;
    return '<div class="upi-card"><div class="qr-wrap">' + qrSvg(upiUri(amount, o.code)) + '</div>' +
      '<div class="upi-id">' + esc(u.id) + '</div>' +
      '<p class="upi-note">' + esc(t('scanQr')) + ' · ' + money(amount) + '</p>' +
      '<button type="button" class="btn btn-soft btn-sm" style="margin-top:10px" data-action="copy-upi">' + icon('copy', 15) + esc(t('copy')) + '</button></div>';
  }

  function statusPageHtml() {
    var o = state.order || {};
    var s = state.settings || {};
    var wa = String(s.whatsapp || s.phone || '').replace(/\D/g, '');
    var waHref = wa ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Order ' + (o.code || '') + ' ka status?') : '';
    return '<section class="ticket">' +
        '<div class="ticket-label">' + esc(t('yourCode')) + '</div>' +
        '<div class="ticket-code">' + esc(o.code || '') + '</div>' +
        '<div class="ticket-sub">' + esc(t('showCode')) + '</div>' +
      '</section>' +
      '<section class="status-card tone-' + toneOf(state.status ? state.status.status : 'new') + '" id="statusCard">' + statusCardHtml(false) + '</section>' +
      orderSummaryHtml() +
      upiCardHtml() +
      '<p class="footer-note" style="margin-top:14px">' + esc(t('keepPage')) + '</p>' +
      '<div class="actions-row two">' +
        (waHref ? '<a class="btn btn-wa" href="' + esc(waHref) + '" target="_blank" rel="noopener">' + icon('wa', 17) + esc(t('waShop')) + '</a>' : '') +
        (s.phone ? '<a class="btn btn-ghost" href="tel:+91' + esc(String(s.phone).replace(/\D/g, '').slice(-10)) + '">' + icon('phone', 16) + esc(t('callShop')) + '</a>' : '') +
      '</div>' +
      '<div class="actions-row"><button type="button" class="btn btn-primary btn-block" data-action="new-order">' + esc(t('newOrder')) + '</button></div>' +
      '<div class="actions-row"><button type="button" class="btn btn-ghost btn-sm btn-block" data-action="retry-status">' + esc(t('refresh')) + '</button></div>';
  }

  /* ---------------- render ---------------- */

  function render() {
    var active = document.activeElement;
    var focusId = active && active.id ? active.id : '';
    var selStart = null, selEnd = null;
    try { if (focusId && typeof active.selectionStart === 'number') { selStart = active.selectionStart; selEnd = active.selectionEnd; } } catch (e) {}

    var topbarHost = document.getElementById('topbarHost');
    var main = document.getElementById('main');
    var cartbarHost = document.getElementById('cartbarHost');
    var sheetHost = document.getElementById('sheetHost');

    if (topbarHost) topbarHost.innerHTML = topbarHtml();
    if (main) {
      main.innerHTML = state.view === 'status'
        ? statusPageHtml()
        : heroHtml() + offlineHtml() + closedHtml() + controlsHtml() + '<div id="list">' + listHtml() + '</div>';
    }
    if (cartbarHost) cartbarHost.innerHTML = cartbarHtml();
    if (sheetHost) sheetHost.innerHTML = sheetHtml();
    document.body.classList.toggle('sheet-open', !!state.sheet);
    document.documentElement.lang = state.lang === 'hi' ? 'hi' : state.lang === 'hinglish' ? 'hi-Latn' : 'en';
    document.title = state.view === 'status'
      ? (state.order && state.order.code ? 'Order ' + state.order.code + ' · ' : '') + ((state.settings && state.settings.cafe_name) || 'Aarohi Momos Cafe')
      : ((state.settings && state.settings.cafe_name) || 'Aarohi Momos Cafe') + ' · ' + t('menuTitle');

    if (focusId) {
      var again = document.getElementById(focusId);
      if (again && typeof again.focus === 'function') {
        again.focus();
        try { if (selStart != null && typeof again.setSelectionRange === 'function') again.setSelectionRange(selStart, selEnd); } catch (e) {}
      }
    }
  }

  function renderList() {
    var list = document.getElementById('list');
    if (list) list.innerHTML = listHtml();
    var tabs = document.getElementById('tabs');
    if (tabs) tabs.innerHTML = tabsHtml();
  }

  function renderSheet() {
    var active = document.activeElement;
    var focusId = active && active.id ? active.id : '';
    var caret = null;
    try { if (focusId && typeof active.selectionStart === 'number') caret = active.selectionStart; } catch (e) {}

    var sheetHost = document.getElementById('sheetHost');
    if (sheetHost) sheetHost.innerHTML = sheetHtml();
    document.body.classList.toggle('sheet-open', !!state.sheet);
    var cartbarHost = document.getElementById('cartbarHost');
    if (cartbarHost) cartbarHost.innerHTML = cartbarHtml();

    if (focusId) {
      var again = document.getElementById(focusId);
      if (again && typeof again.focus === 'function') {
        again.focus();
        try { if (caret != null && typeof again.setSelectionRange === 'function') again.setSelectionRange(caret, caret); } catch (e) {}
      }
    }
  }

  function renderStatusCard() {
    var card = document.getElementById('statusCard');
    if (!card) return;
    var key = state.status ? state.status.status : 'none';
    var changed = !!state.lastStatusKey && state.lastStatusKey !== key;
    state.lastStatusKey = key;
    card.className = 'status-card tone-' + toneOf(key);
    card.innerHTML = statusCardHtml(changed);
  }

  function offlineHtml() {
    if (state.online) return '';
    return '<div class="notice notice-warn">' + icon('alert', 18) + '<div><b>' + esc(t('offline')) + '</b>' + esc(t('offlineSub')) + '</div></div>';
  }

  function closedHtml() {
    if (isOpen()) return '';
    return '<div class="notice notice-red">' + icon('shop', 18) + '<div><b>' + esc(t('closedTitle')) + '</b>' + esc(t('closedSub')) + '</div></div>';
  }

  /* ---------------- toast ---------------- */

  function toast(message, isError) {
    if (state.sheet) return; /* the sheet already shows the change; a toast would sit on top of it */
    var host = document.getElementById('toasts');
    if (!host) return;
    while (host.children.length >= 2) host.removeChild(host.firstChild);
    var el = document.createElement('div');
    el.className = 'toast' + (isError ? ' err' : '');
    el.textContent = message;
    host.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  /* ---------------- cart ---------------- */

  function addItem(id, delta) {
    var item = state.menu.filter(function (m) { return m.id === id; })[0];
    if (!item || !orderable(item)) return;
    var entry = state.cart[id] || { qty: 0, note: '' };
    entry.qty = Math.max(0, Math.min(20, entry.qty + delta));
    if (entry.qty === 0) {
      delete state.cart[id];
      delete state.noteOpen[id];
    } else {
      state.cart[id] = entry;
    }
    store(LS.cart, state.cart);
    if (state.sheet) renderSheet(); else { renderList(); renderCartbar(); }
    if (delta > 0 && !state.sheet) toast(itemName(item) + ' ' + t('added'));
  }

  function renderCartbar() {
    var host = document.getElementById('cartbarHost');
    if (host) host.innerHTML = cartbarHtml();
  }

  function setNote(id, value) {
    if (!state.cart[id]) return;
    state.cart[id].note = String(value || '').slice(0, 80);
    store(LS.cart, state.cart);
  }

  /* ---------------- order ---------------- */



  function buildPayload() {
    var totals = cartTotals();
    var payMode = state.form.pay === 'online' && upi().enabled ? 'online' : 'offline';
    return {
      p_items: totals.lines.map(function (l) { return { productId: l.item.id, qty: l.qty }; }),
      p_customer_name: state.form.name.trim(),
      p_customer_phone: state.form.phone.replace(/\D/g, ''),
      p_note: state.form.note.trim(),
      p_pay_mode: payMode
    };
  }

  function placeOrder() {
    if (state.placing) return;
    if (!isOpen()) { toast(t('closedTitle'), true); return; }
    var totals = cartTotals();
    if (!totals.count) { toast(t('pickItems'), true); return; }
    var name = state.form.name.trim();
    if (!name) { focusField('fName'); toast(t('nameNeeded'), true); return; }
    var phone = state.form.phone.replace(/\D/g, '');
    if (phone && phone.length !== 10) { focusField('fPhone'); toast(t('phoneBad'), true); return; }

    var payload = buildPayload();
    var lines = totals.lines.map(function (l) {
      return { name: l.item.name, qty: l.qty, price: Number(l.item.price) };
    });

    state.placing = true;
    state.placeError = null;
    renderSheet();

    postOrder(payload).then(function (rows) {
      var row = Array.isArray(rows) ? rows[0] : rows;
      if (!row || !row.code) throw new Error('server');
      finishOrder(row, payload, lines);
    }).catch(function (error) {
      state.placing = false;
      var message = String((error && error.message) || '');
      if (error && (error.name === 'TypeError' || error.name === 'AbortError')) state.placeError = 'net';
      else if (/dukaan band/i.test(message)) state.placeError = 'closed';
      else if (/available nahi|nahi mila/i.test(message)) state.placeError = 'menu';
      else state.placeError = 'server';
      renderSheet();
      var key = state.placeError === 'net' ? 'failNet' : state.placeError === 'closed' ? 'closedTitle' : state.placeError === 'menu' ? 'failMenu' : 'failServer';
      toast(t(key), true);
    });
  }

  function finishOrder(row, payload, lines) {
    var order = {
      code: String(row.code),
      total: Number(row.total),
      pay: payload.p_pay_mode,
      name: payload.p_customer_name,
      note: payload.p_note,
      items: lines,
      at: Date.now()
    };
    state.order = order;
    state.cart = {};
    state.noteOpen = {};
    state.form = { name: '', phone: '', note: '', pay: 'cash' };
    state.placing = false;
    state.placeError = null;
    state.sheet = false;
    state.view = 'status';
    state.status = null;
    state.statusError = null;
    state.statusAt = null;
    store(LS.order, order);
    store(LS.cart, {});
    if (history.replaceState) history.replaceState(null, '', '#order=' + order.code);
    else location.hash = 'order=' + order.code;
    window.scrollTo(0, 0);
    render();
    loadStatus();
    startPolling();
  }

  function focusField(id) {
    var el = document.getElementById(id);
    if (el) { el.focus(); el.setAttribute('aria-invalid', 'true'); setTimeout(function () { el.removeAttribute('aria-invalid'); }, 2200); }
  }

  /* ---------------- status ---------------- */

  function loadStatus() {
    var code = state.order && state.order.code;
    if (!code) return Promise.resolve();
    return fetchStatus(code).then(function (rows) {
      var row = Array.isArray(rows) ? rows[0] : rows;
      state.statusAt = Date.now();
      state.statusError = null;
      state.status = row || null;
      if (!row) state.statusError = 'missing';
      if (state.view === 'status') {
        renderStatusCard();
        var upiHost = document.querySelector('.upi-card');
        if (upiHost) upiHost.outerHTML = upiCardHtml() || '<div></div>';
      }
      if (row && (row.status === 'delivered' || row.status === 'cancelled')) stopPolling();
      return row;
    }).catch(function () {
      state.statusError = 'net';
      if (state.view === 'status') renderStatusCard();
    });
  }

  function startPolling() {
    stopPolling();
    if (!state.order) return;
    pollTimer = setInterval(function () {
      if (document.hidden) return;
      if (!state.online) return;
      loadStatus();
    }, POLL_MS);
  }

  function stopPolling() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }

  /* ---------------- data ---------------- */

  function loadData() {
    state.loading = !state.menu.length;
    state.loadError = null;
    render();
    return Promise.all([fetchMenu(), fetchSettings()]).then(function (results) {
      var menu = results[0], settings = results[1];
      if (Array.isArray(menu) && menu.length) {
        state.menu = menu.map(function (item) {
          return {
            id: item.id, name: item.name, price: Number(item.price) || 0,
            category: item.category || 'Momos', icon: item.icon || '🥟',
            available: item.available === true, sort_order: item.sort_order || 0
          };
        }).sort(function (a, b) { return a.sort_order - b.sort_order; });
        store(LS.menu, state.menu);
      }
      if (Array.isArray(settings) && settings[0]) state.settings = settings[0];
      state.loading = false;
      state.fromCache = false;
      state.online = true;
      render();
    }).catch(function (error) {
      var cached = store(LS.menu);
      state.loading = false;
      if (Array.isArray(cached) && cached.length && !state.menu.length) {
        state.menu = cached;
        state.fromCache = true;
        state.loadError = 'net';
      } else {
        state.loadError = 'net';
      }
      state.online = navigator.onLine !== false;
      render();
    });
  }

  /* ---------------- events ---------------- */

  function onAction(event) {
    var target = event.target.closest('[data-action]');
    if (!target) return;
    var action = target.getAttribute('data-action');
    var id = target.getAttribute('data-id');

    if (action === 'lang') {
      var lang = target.getAttribute('data-lang');
      if (lang && T[lang]) {
        state.lang = lang;
        store(LS.lang, lang);
        render();
      }
      return;
    }
    if (action === 'tab') {
      state.tab = target.getAttribute('data-tab');
      renderList();
      var tabs = document.getElementById('tabs');
      if (tabs) Array.prototype.forEach.call(tabs.children, function (btn) {
        btn.setAttribute('aria-selected', String(btn.getAttribute('data-tab') === state.tab));
      });
      return;
    }
    if (action === 'inc') { addItem(id, 1); return; }
    if (action === 'dec') { addItem(id, -1); return; }
    if (action === 'open-cart') {
      if (!isOpen()) { toast(t('closedTitle'), true); return; }
      state.sheet = true;
      state.placeError = null;
      renderSheet();
      return;
    }
    if (action === 'close-cart') {
      state.sheet = false;
      state.placeError = null;
      renderSheet();
      return;
    }
    if (action === 'toggle-note') {
      state.noteOpen[id] = !state.noteOpen[id];
      renderSheet();
      var note = document.querySelector('[data-note="' + id + '"]');
      if (note) note.focus();
      return;
    }
    if (action === 'pay') {
      state.form.pay = target.getAttribute('data-pay') === 'online' ? 'online' : 'cash';
      renderSheet();
      return;
    }
    if (action === 'place') { placeOrder(); return; }
    if (action === 'reload') { loadData(); return; }
    if (action === 'reset-filters') {
      state.query = '';
      state.tab = 'all';
      render();
      return;
    }
    if (action === 'clear-search') {
      state.query = '';
      render();
      var input = document.getElementById('searchInput');
      if (input) input.focus();
      return;
    }
    if (action === 'new-order') {
      state.view = 'menu';
      state.order = null;
      state.status = null;
      stopPolling();
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (action === 'retry-status') { state.statusError = null; loadStatus(); return; }
    if (action === 'copy-upi') {
      var u = upi();
      var done = function () { toast(t('copied')); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u.id).then(done, done);
      else done();
      return;
    }
  }

  function onInput(event) {
    var el = event.target;
    if (el.id === 'searchInput') {
      state.query = el.value;
      renderList();
      return;
    }
    if (el.name === 'name' || el.name === 'phone' || el.name === 'note') {
      state.form[el.name] = el.value;
      return;
    }
    if (el.hasAttribute && el.hasAttribute('data-note')) {
      setNote(el.getAttribute('data-note'), el.value);
      return;
    }
  }

  function onKeydown(event) {
    if (event.key === 'Escape' && state.sheet) {
      state.sheet = false;
      state.placeError = null;
      renderSheet();
    }
    if (event.key === 'Enter' && !event.shiftKey && event.target && event.target.id === 'fPhone') {
      event.preventDefault();
      placeOrder();
    }
  }

  function onHashChange() {
    var code = (location.hash.match(/order=([A-Za-z0-9]{3,12})/) || [])[1];
    if (code) {
      var known = state.order && state.order.code === code;
      if (!known) {
        var saved = store(LS.order);
        state.order = saved && saved.code === code ? saved : { code: code };
        state.status = null;
        state.statusError = null;
      }
      state.view = 'status';
      state.sheet = false;
      render();
      loadStatus();
      startPolling();
    } else if (state.view === 'status') {
      state.view = 'menu';
      stopPolling();
      render();
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }

  function boot() {
    if (booted) return;
    booted = true;

    var savedLang = store(LS.lang);
    state.lang = T[savedLang] ? savedLang : 'hinglish';
    var savedCart = store(LS.cart);
    if (savedCart && typeof savedCart === 'object') state.cart = savedCart;
    state.online = navigator.onLine !== false;

    var code = (location.hash.match(/order=([A-Za-z0-9]{3,12})/) || [])[1];
    if (code) {
      var savedOrder = store(LS.order);
      state.order = savedOrder && savedOrder.code === code ? savedOrder : { code: code };
      state.view = 'status';
    }

    var cached = store(LS.menu);
    if (Array.isArray(cached) && cached.length) state.menu = cached;

    render();
    loadData();
    if (state.view === 'status') { loadStatus(); startPolling(); }
    registerServiceWorker();

    document.addEventListener('click', onAction);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    window.addEventListener('hashchange', onHashChange);

    window.addEventListener('online', function () {
      state.online = true;
      render();
      if (state.view === 'status') loadStatus();
      else loadData();
    });
    window.addEventListener('offline', function () {
      state.online = false;
      render();
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && state.view === 'status' && state.online) loadStatus();
    });
    window.addEventListener('scroll', function () {
      var bar = document.querySelector('.topbar');
      if (bar) bar.classList.toggle('scrolled', window.scrollY > 6);
      var controls = document.querySelector('.controls');
      if (controls) controls.classList.toggle('stuck', window.scrollY > 140);
    }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
