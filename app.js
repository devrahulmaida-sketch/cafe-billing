(() => {
  'use strict';

  const STORAGE_KEY = 'counter-cafe-billing-v1';
  const APP_VERSION = 1;

  const DEFAULT_SETTINGS = {
    cafeName: 'Aarohi Momos Cafe',
    tagline: 'Mandsaur ka momos',
    address: 'Station Road, Mandsaur',
    phone: '8305254647',
    whatsapp: '918305254647',
    upiId: '',
    upiQr: '',
    gstin: '',
    taxPercent: 0,
    printerWidth: '80',
    autoPrintKitchen: true,
    kitchenShowPrices: false,
    receiptFontSize: 'normal',
    receiptUseRs: false,
    mobilePdfPrint: true,
    directPrintEnabled: false,
    directBaudRate: 9600,
    directPrinterType: 'none',
    directPrinterName: '',
    receiptFooter: 'Dhanyavaad! Phir milenge!'
  };

  const DEFAULT_PRODUCTS = [
    { id: 'm-01', name: 'Veg steam momos (10 pcs)', price: 60, category: 'Steam', icon: '🥟', available: true },
    { id: 'm-02', name: 'Corn cheese steam momos (8 pcs)', price: 120, category: 'Steam', icon: '🥟', available: true },
    { id: 'm-03', name: 'Paneer steam momos (8 pcs)', price: 100, category: 'Steam', icon: '🥟', available: true },
    { id: 'm-04', name: 'Cheese steam momos (8 pcs)', price: 110, category: 'Steam', icon: '🥟', available: true },
    { id: 'm-05', name: 'Veg fried momos (10 pcs)', price: 90, category: 'Fried', icon: '🍟', available: true },
    { id: 'm-06', name: 'Corn cheese fried momos (8 pcs)', price: 150, category: 'Fried', icon: '🍟', available: true },
    { id: 'm-07', name: 'Paneer fried momos (8 pcs)', price: 120, category: 'Fried', icon: '🍟', available: true },
    { id: 'm-08', name: 'Cheese fried momos (8 pcs)', price: 140, category: 'Fried', icon: '🍟', available: true },
    { id: 'm-09', name: 'Cheese fried tandoori momos', price: 160, category: 'Tandoori', icon: '🔥', available: true },
    { id: 'm-10', name: 'Paneer fried tandoori momos', price: 150, category: 'Tandoori', icon: '🔥', available: true },
    { id: 'm-11', name: 'Corn cheese fried tandoori momos (rate confirm karo)', price: 0, category: 'Tandoori', icon: '🔥', available: false },
    { id: 'm-12', name: 'Veg fried tandoori momos (rate confirm karo)', price: 0, category: 'Tandoori', icon: '🔥', available: false },
    { id: 'm-13', name: 'Cheese fried gravy momos', price: 170, category: 'Gravy', icon: '🍛', available: true },
    { id: 'm-14', name: 'Corn cheese fried gravy momos (rate confirm karo)', price: 0, category: 'Gravy', icon: '🍛', available: false },
    { id: 'm-15', name: 'Paneer fried gravy momos (rate confirm karo)', price: 0, category: 'Gravy', icon: '🍛', available: false },
    { id: 'm-16', name: 'Veg fried gravy momos (rate confirm karo)', price: 0, category: 'Gravy', icon: '🍛', available: false },
    { id: 'm-17', name: 'Corn cheese fried crispy momos (rate confirm karo)', price: 0, category: 'Crispy', icon: '🥠', available: false },
    { id: 'm-18', name: 'Paneer fried crispy momos (rate confirm karo)', price: 0, category: 'Crispy', icon: '🥠', available: false },
    { id: 'm-19', name: 'Cheese fried crispy momos (rate confirm karo)', price: 0, category: 'Crispy', icon: '🥠', available: false },
    { id: 'm-20', name: 'Veg fried crispy momos (rate confirm karo)', price: 0, category: 'Crispy', icon: '🥠', available: false },
    { id: 'm-21', name: 'Cheese pizza momos (rate confirm karo)', price: 0, category: 'Pizza', icon: '🍕', available: false },
    { id: 'm-22', name: 'Paneer pizza momos (rate confirm karo)', price: 0, category: 'Pizza', icon: '🍕', available: false },
    { id: 'm-23', name: 'Corn cheese pizza momos (rate confirm karo)', price: 0, category: 'Pizza', icon: '🍕', available: false },
    { id: 'm-24', name: 'Veg pizza momos', price: 150, category: 'Pizza', icon: '🍕', available: true },
    { id: 'm-25', name: 'Cheese fried chipotle momos', price: 170, category: 'Chipotle', icon: '🌶️', available: true },
    { id: 'm-26', name: 'Paneer fried chipotle momos', price: 160, category: 'Chipotle', icon: '🌶️', available: true },
    { id: 'm-27', name: 'Veg fried chipotle momos', price: 140, category: 'Chipotle', icon: '🌶️', available: true },
    { id: 'm-28', name: 'Corn cheese fried chipotle momos', price: 180, category: 'Chipotle', icon: '🌶️', available: true },
    { id: 'm-29', name: 'Cheese tandoori chipotle momos', price: 190, category: 'Tandoori Chipotle', icon: '🌶️', available: true },
    { id: 'm-30', name: 'Corn cheese tandoori chipotle momos', price: 200, category: 'Tandoori Chipotle', icon: '🌶️', available: true },
    { id: 'm-31', name: 'Paneer tandoori chipotle momos', price: 180, category: 'Tandoori Chipotle', icon: '🌶️', available: true },
    { id: 'm-32', name: 'Veg tandoori chipotle momos', price: 150, category: 'Tandoori Chipotle', icon: '🌶️', available: true },
    { id: 'm-33', name: 'Paneer tandoori pizza momos', price: 200, category: 'Tandoori Pizza', icon: '🍕', available: true },
    { id: 'm-34', name: 'Veg tandoori pizza momos (rate confirm karo)', price: 0, category: 'Tandoori Pizza', icon: '🍕', available: false },
    { id: 'm-35', name: 'Cheese tandoori pizza momos (rate confirm karo)', price: 0, category: 'Tandoori Pizza', icon: '🍕', available: false },
    { id: 'm-36', name: 'Corn cheese tandoori pizza momos (rate confirm karo)', price: 0, category: 'Tandoori Pizza', icon: '🍕', available: false },
    { id: 'm-37', name: 'Paneer crispy chipotle momos (rate confirm karo)', price: 0, category: 'Crispy Chipotle', icon: '🌶️', available: false },
    { id: 'm-38', name: 'Veg crispy chipotle momos (rate confirm karo)', price: 0, category: 'Crispy Chipotle', icon: '🌶️', available: false },
    { id: 'm-39', name: 'Cheese crispy chipotle momos (rate confirm karo)', price: 0, category: 'Crispy Chipotle', icon: '🌶️', available: false },
    { id: 'm-40', name: 'Corn cheese crispy chipotle momos', price: 240, category: 'Crispy Chipotle', icon: '🌶️', available: true },
  ];

  const PRODUCT_PALETTES = [
    { bg: '#f5e4d2', fg: '#a85d32' },
    { bg: '#e4edef', fg: '#4f7880' },
    { bg: '#f2ead8', fg: '#9a762f' },
    { bg: '#ece6f1', fg: '#806394' },
    { bg: '#e8eee1', fg: '#667b48' },
    { bg: '#f3e2df', fg: '#a2605a' }
  ];

  const EMOJI_CHOICES = ['☕', '🍵', '🥤', '🧋', '🍋', '🧊', '🥟', '🍞', '🥪', '🍟', '🍜', '🍝', '🍔', '🍕', '🍰', '🍩'];

  const NAV_ITEMS = [
    { view: 'new-order', label: 'Naya order', mobile: 'Naya order', icon: 'plus' },
    { view: 'orders', label: 'Kitchen ke order', mobile: 'Orders', icon: 'utensils' },
    { view: 'history', label: 'Passbook', mobile: 'Passbook', icon: 'history' },
    { view: 'reports', label: 'Aaj ka hisaab', mobile: 'Hisaab', icon: 'chart' },
    { view: 'menu', label: 'Menu ke item', mobile: 'Menu', icon: 'menu' },
    { view: 'settings', label: 'Settings', mobile: 'Settings', icon: 'settings' }
  ];

  const PANEL = /admin/i.test(location.hash || '') ? 'admin' : 'customer';
  const CUSTOMER_VIEW = 'new-order';

  function navItemsForPanel() {
    return PANEL === 'customer'
      ? NAV_ITEMS.filter(item => item.view === CUSTOMER_VIEW)
      : NAV_ITEMS.filter(item => item.view !== CUSTOMER_VIEW);
  }

  const PAGE_META = {
    'new-order': { title: 'Naya order', subtitle: 'Item tap karo, parchi banao, kaam chalu rakho.' },
    orders: { title: 'Kitchen ke order', subtitle: 'Nayi parchi se customer ke haath tak.' },
    history: { title: 'Passbook', subtitle: 'Har de diya order - item, paisa, samay.' },
    reports: { title: 'Aaj ka hisaab', subtitle: 'Roz ka total, din band, aur mahine ka hisaab.' },
    menu: { title: 'Menu ke item', subtitle: 'Aapke item, rate, aur available hai ya nahi.' },
    settings: { title: 'Settings', subtitle: 'Counter ko apni dukaan ke hisaab se set karo.' }
  };

  const ICON_PATHS = {
    cup: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M6 3v3M10 2v4M14 3v3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    receipt: '<path d="M5 3l2 1.5L9 3l3 1.5L15 3l2 1.5L19 3v18l-2-1.5L15 21l-3-1.5L9 21l-2-1.5L5 21V3Z"/><path d="M9 9h6M9 13h6M9 17h3"/>',
    utensils: '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M16 3v18M16 3c3 1 4 4 4 7h-4"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
    chart: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
    menu: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6zM18 12h.01"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bag: '<path d="M6 7h12l2 14H4L6 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    edit: '<path d="M12 20H4v-8L15 1l8 8-11 11Z" transform="translate(0 2) scale(.9)"/><path d="m13 5 6 6"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M10.3 3.6 2.4 18a2 2 0 0 0 1.8 3h15.6a2 2 0 0 0 1.8-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    cash: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9h.01M18 15h.01"/>',
    upi: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4M9 7h6M9 11h3M13 11h2"/>',
    card: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 15h3"/>',
    file: '<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    unlock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    cloudOff: '<path d="m3 3 18 18M5 7a7 7 0 0 0 1 13h12a4 4 0 0 0 1-7.9A7 7 0 0 0 8 4.5"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 8a7 7 0 0 1 12-2l2 6M4 12l2 6a7 7 0 0 0 12-2"/>',
    store: '<path d="M3 9l2-6h14l2 6M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9M5 13v8h14v-8M9 21v-6h6v6"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
    calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4"/>',
    box: '<path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="m3 7 0 10 9 4 9-4V7M12 11v10"/>',
    note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    wallet: '<path d="M4 5h14a2 2 0 0 1 2 2v12H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M16 10h6v6h-6a3 3 0 0 1 0-6ZM6 5V3h12v2"/>',
    users: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3M16 4a3 3 0 0 1 0 6M18 13a4 4 0 0 1 3 4v4"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    sparkles: '<path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3ZM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 15l.7 1.8 1.8.7-1.8.7L5 20l-.7-1.8-1.8-.7 1.8-.7L5 15Z"/>',
    phone: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 2a13 13 0 0 1-8-8l2-2-2-4Z"/>',
    shield: '<path d="M12 2 4 5v6c0 5.3 3.4 9 8 11 4.6-2 8-6.3 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
  };

  function icon(name, size = 20) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.info}</svg>`;
  }

  function whatsappIcon(size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.28L2 22l5-1.62a9.8 9.8 0 0 0 5.04 1.38h.01c5.44 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm0 17.9h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.07 1 .99-3-.19-.31a8.05 8.05 0 0 1-1.24-4.3c0-4.48 3.65-8.13 8.15-8.13a8.13 8.13 0 0 1 8.13 8.14c0 4.49-3.65 8.13-8.13 8.13Zm4.47-6.09c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.17-.28.19-.53.06-.24-.12-1.03-.38-1.97-1.21-.73-.65-1.22-1.45-1.36-1.7-.14-.24-.02-.38.11-.5.11-.11.24-.28.37-.42.12-.14.16-.24.24-.4.08-.17.04-.31-.04-.43-.08-.12-.55-1.32-.75-1.81-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.31-.22.24-.85.83-.85 2.02s.87 2.35.99 2.51c.12.16 1.7 2.6 4.12 3.55.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>`;
  }

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function uid(prefix = 'id') {
    const random = window.crypto && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return `${prefix}-${random}`;
  }

  function roundMoney(value) {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
  }

  function money(value) {
    const amount = Number(value) || 0;
    return '₹' + amount.toLocaleString('en-IN', {
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function todayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function currentMonthKey() {
    return todayKey().slice(0, 7);
  }

  function isValidDateKey(key) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(key))) return false;
    const date = dateFromKey(key);
    return !Number.isNaN(date.getTime()) && todayKey(date) === key;
  }

  function isValidMonthKey(key) {
    return /^\d{4}-\d{2}$/.test(String(key)) && Number(key.slice(5, 7)) >= 1 && Number(key.slice(5, 7)) <= 12;
  }

  function dateFromKey(key) {
    const [y, m, d] = String(key).split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  function dateKeyFromIso(iso) {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? todayKey() : todayKey(date);
  }

  function prettyDate(key, includeWeekday = true, includeYear = true) {
    if (!isValidDateKey(key)) return 'Unknown date';
    const options = { day: 'numeric', month: 'short' };
    if (includeWeekday) options.weekday = 'short';
    if (includeYear) options.year = 'numeric';
    return dateFromKey(key).toLocaleDateString('en-IN', options);
  }

  function shortDate(key) {
    return prettyDate(key, false, false);
  }

  function formatTime(iso) {
    if (!iso) return '—';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase();
  }

  function formatDateTime(iso) {
    if (!iso) return '—';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    return `${date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}, ${formatTime(iso)}`;
  }

  function monthLabel(key) {
    if (!isValidMonthKey(key)) return 'Unknown month';
    return dateFromKey(`${key}-01`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  }

  function relativeTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
    if (minutes < 1) return 'Abhi abhi';
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hr ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    return `${shortDate(todayKey(date))}, ${formatTime(iso)}`;
  }

  function elapsedMinutes(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return 0;
    return Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  }

  function previousDateKey(offset = 1) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    return todayKey(date);
  }

  function daysInMonth(key) {
    const [y, m] = key.split('-').map(Number);
    return new Date(y, m, 0).getDate();
  }

  function paymentLabel(method) {
    return ({ cash: 'Cash', upi: 'UPI', card: 'Card' })[method] || 'Cash';
  }

  function paymentIcon(method) {
    return method === 'upi' ? 'upi' : method === 'card' ? 'card' : 'cash';
  }

  function orderTypeLabel(type) {
    return type === 'takeaway' ? 'Parcel' : 'Dukaan par';
  }

  function statusLabel(status) {
    return ({ preparing: 'Ban raha hai', ready: 'Taiyar', delivered: 'De diya', cancelled: 'Cancel' })[status] || status;
  }

  function statusClass(status) {
    return ({ preparing: 'chip-amber', ready: 'chip-blue', delivered: 'chip-green', cancelled: 'chip-red' })[status] || 'chip-neutral';
  }

  function statusChip(status) {
    return `<span class="chip status-chip ${statusClass(status)}">${esc(statusLabel(status))}</span>`;
  }

  function invoiceOrderNumber(number) {
    return `#${String(number).padStart(3, '0')}`;
  }

  function defaultDraft() {
    return {
      items: [],
      orderType: 'dine-in',
      tableNo: '',
      customerName: '',
      note: '',
      discount: 0,
      paymentMethod: 'cash',
      payMode: 'offline'
    };
  }

  function createDefaultState() {
    const now = new Date().toISOString();
    const today = todayKey();
    return {
      version: APP_VERSION,
      settings: { ...DEFAULT_SETTINGS },
      products: DEFAULT_PRODUCTS.map(product => ({ ...product, createdAt: now })),
      orders: [],
      days: {
        [today]: {
          dateKey: today,
          openedAt: now,
          closedAt: null,
          nextOrderNumber: 1,
          closureHistory: []
        }
      },
      draft: defaultDraft(),
      createdAt: now,
      updatedAt: now
    };
  }

  function normalizeProduct(product) {
    return {
      id: String(product.id || uid('product')),
      name: String(product.name || 'Unnamed item').slice(0, 100),
      price: Math.max(0, roundMoney(product.price)),
      category: String(product.category || 'Other').slice(0, 50),
      icon: String(product.icon || '🍽️').slice(0, 12),
      available: product.available !== false,
      createdAt: product.createdAt || new Date().toISOString()
    };
  }

  function normalizeOrder(order, index) {
    const createdAt = order.createdAt && !Number.isNaN(new Date(order.createdAt).getTime()) ? order.createdAt : new Date().toISOString();
    const items = Array.isArray(order.items) ? order.items.filter(item => item && item.name).map(item => ({
      productId: String(item.productId || ''),
      name: String(item.name).slice(0, 100),
      price: Math.max(0, roundMoney(item.price)),
      qty: Math.max(1, Math.min(999, Number(item.qty) || 1)),
      icon: String(item.icon || '🍽️').slice(0, 12),
      category: String(item.category || 'Other').slice(0, 50)
    })) : [];
    const subtotal = Number.isFinite(Number(order.subtotal)) ? roundMoney(order.subtotal) : roundMoney(items.reduce((sum, item) => sum + item.price * item.qty, 0));
    const discount = Math.max(0, roundMoney(order.discount));
    const taxRate = Math.max(0, Math.min(100, Number(order.taxRate) || 0));
    const tax = Number.isFinite(Number(order.tax)) ? roundMoney(order.tax) : roundMoney((subtotal - discount) * taxRate / 100);
    const total = Number.isFinite(Number(order.total)) ? roundMoney(order.total) : roundMoney(subtotal - discount + tax);
    const status = ['preparing', 'ready', 'delivered', 'cancelled'].includes(order.status) ? order.status : 'preparing';
    const dayKey = isValidDateKey(order.dayKey) ? order.dayKey : dateKeyFromIso(createdAt);
    return {
      id: String(order.id || uid('order')),
      number: Math.max(1, Number(order.number) || index + 1),
      invoiceNo: String(order.invoiceNo || `INV-${dayKey.replace(/-/g, '')}-${String(index + 1).padStart(3, '0')}`),
      dayKey,
      createdAt,
      readyAt: order.readyAt || null,
      deliveredAt: order.deliveredAt || null,
      cancelledAt: order.cancelledAt || null,
      cancelReason: String(order.cancelReason || '').slice(0, 300),
      orderType: order.orderType === 'takeaway' ? 'takeaway' : 'dine-in',
      tableNo: String(order.tableNo || '').slice(0, 30),
      customerName: String(order.customerName || '').slice(0, 80),
      note: String(order.note || '').slice(0, 500),
      paymentMethod: ['cash', 'upi', 'card'].includes(order.paymentMethod) ? order.paymentMethod : 'cash',
      status,
      items,
      subtotal,
      discount,
      taxRate,
      tax,
      total
    };
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object') throw new Error('This is not a valid Counter backup.');
    const defaults = createDefaultState();
    const incomingSettings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
    const settings = {
      cafeName: String(incomingSettings.cafeName || DEFAULT_SETTINGS.cafeName).trim().slice(0, 80) || DEFAULT_SETTINGS.cafeName,
      tagline: String(incomingSettings.tagline ?? DEFAULT_SETTINGS.tagline).slice(0, 120),
      address: String(incomingSettings.address || '').slice(0, 250),
      phone: String(incomingSettings.phone || '').slice(0, 40),
      gstin: String(incomingSettings.gstin || '').slice(0, 40),
      taxPercent: Math.max(0, Math.min(100, Number(incomingSettings.taxPercent) || 0)),
      printerWidth: String(incomingSettings.printerWidth) === '58' ? '58' : '80',
      autoPrintKitchen: incomingSettings.autoPrintKitchen !== false,
      kitchenShowPrices: incomingSettings.kitchenShowPrices === true,
      receiptFontSize: ['compact', 'normal', 'large'].includes(incomingSettings.receiptFontSize) ? incomingSettings.receiptFontSize : 'normal',
      receiptUseRs: incomingSettings.receiptUseRs === true,
      mobilePdfPrint: incomingSettings.mobilePdfPrint !== false,
      directPrintEnabled: incomingSettings.directPrintEnabled === true,
      directBaudRate: [9600, 19200, 38400, 57600, 115200].includes(Number(incomingSettings.directBaudRate)) ? Number(incomingSettings.directBaudRate) : 9600,
      directPrinterType: ['none', 'serial', 'usb', 'ble'].includes(incomingSettings.directPrinterType) ? incomingSettings.directPrinterType : 'none',
      directPrinterName: String(incomingSettings.directPrinterName || '').slice(0, 100),
      whatsapp: String(incomingSettings.whatsapp || '').slice(0, 20),
    upiId: String(incomingSettings.upiId || '').slice(0, 60),
    upiQr: typeof incomingSettings.upiQr === 'string' ? incomingSettings.upiQr.slice(0, 400000) : '',
    receiptFooter: String(incomingSettings.receiptFooter ?? DEFAULT_SETTINGS.receiptFooter).replace('Thank you! Phir milenge ☕', 'Dhanyavaad! Phir milenge!').slice(0, 150)
    };
    const products = Array.isArray(raw.products) ? raw.products.filter(product => product && product.name).map(normalizeProduct) : defaults.products;
    const orders = Array.isArray(raw.orders) ? raw.orders.filter(order => order && Array.isArray(order.items)).map(normalizeOrder) : [];
    const days = {};
    if (raw.days && typeof raw.days === 'object') {
      Object.entries(raw.days).forEach(([key, day]) => {
        if (!isValidDateKey(key) || !day || typeof day !== 'object') return;
        days[key] = {
          dateKey: key,
          openedAt: day.openedAt || new Date().toISOString(),
          closedAt: day.closedAt || null,
          nextOrderNumber: Math.max(1, Number(day.nextOrderNumber) || 1),
          closureHistory: Array.isArray(day.closureHistory) ? day.closureHistory : []
        };
      });
    }
    const rawDraft = raw.draft && typeof raw.draft === 'object' ? raw.draft : defaultDraft();
    const productIds = new Set(products.map(product => product.id));
    const draft = {
      items: Array.isArray(rawDraft.items) ? rawDraft.items.filter(item => item && productIds.has(item.productId) && Number(item.qty) > 0).map(item => ({ productId: String(item.productId), qty: Math.max(1, Math.min(99, Number(item.qty))) })) : [],
      orderType: rawDraft.orderType === 'takeaway' ? 'takeaway' : 'dine-in',
      tableNo: String(rawDraft.tableNo || '').slice(0, 30),
      customerName: String(rawDraft.customerName || '').slice(0, 80),
      note: String(rawDraft.note || '').slice(0, 500),
      discount: Math.max(0, roundMoney(rawDraft.discount)),
      paymentMethod: ['cash', 'upi', 'card'].includes(rawDraft.paymentMethod) ? rawDraft.paymentMethod : 'cash',
      payMode: rawDraft.payMode === 'online' ? 'online' : 'offline'
    };
    return {
      version: APP_VERSION,
      settings,
      products,
      orders,
      days,
      draft,
      createdAt: raw.createdAt || defaults.createdAt,
      updatedAt: raw.updatedAt || defaults.updatedAt
    };
  }

  let state;
  let startupWarning = '';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    state = saved ? normalizeState(JSON.parse(saved)) : createDefaultState();
  } catch (error) {
    console.error('Could not load Counter data:', error);
    startupWarning = 'Saved data could not be read. A fresh counter has been opened; the original saved data has been preserved for recovery.';
    try {
      const original = localStorage.getItem(STORAGE_KEY);
      if (original) localStorage.setItem(`${STORAGE_KEY}-recovery`, original);
    } catch (_) { /* Storage may be unavailable. */ }
    state = createDefaultState();
  }

  const ui = {
    view: 'new-order',
    search: '',
    category: 'Saare item',
    extrasOpen: false,
    printAfterSave: state.settings.autoPrintKitchen,
    cartOpen: false,
    kitchenFilter: 'active',
    historySearch: '',
    historyDate: 'today',
    historyStatus: 'all',
    historyCustomDate: '',
    reportTab: 'today',
    reportMonth: currentMonthKey(),
    showAllMonthDays: false,
    menuSearch: '',
    selectedEmoji: '☕',
    receiptPreviewOrderId: null,
    receiptPreviewType: 'bill',
    receiptPreviewWidth: state.settings.printerWidth
  };

  let lastSavedAt = state.updatedAt;
  let storageFailed = false;
  let modalConfirmCallback = null;
  let pendingImportState = null;
  let deferredInstallPrompt = null;
  let toastCounter = 0;

  function ensureTodayRecord() {
    const today = todayKey();
    if (!state.days[today]) {
      state.days[today] = {
        dateKey: today,
        openedAt: new Date().toISOString(),
        closedAt: null,
        nextOrderNumber: 1,
        closureHistory: []
      };
    }
  }

  function getDayRecord(key, create = false) {
    if (!state.days[key] && create) {
      state.days[key] = {
        dateKey: key,
        openedAt: new Date().toISOString(),
        closedAt: null,
        nextOrderNumber: 1,
        closureHistory: []
      };
    }
    return state.days[key] || null;
  }

  function isDayClosed(key) {
    return Boolean(state.days[key] && state.days[key].closedAt);
  }

  function saveState() {
    try {
      state.updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      lastSavedAt = state.updatedAt;
      storageFailed = false;
    } catch (error) {
      console.error('Could not save Counter data:', error);
      storageFailed = true;
    }
    renderSaveStatus();
  }

  function getOrder(id) {
    return state.orders.find(order => order.id === id);
  }

  function getProduct(id) {
    return state.products.find(product => product.id === id);
  }

  function isActiveOrder(order) {
    return order.status === 'preparing' || order.status === 'ready';
  }

  function ordersForDay(key) {
    return state.orders.filter(order => order.dayKey === key);
  }

  function activeOrders(key = null) {
    return state.orders.filter(order => isActiveOrder(order) && (!key || order.dayKey === key));
  }

  function deliveredOrders(key = null) {
    return state.orders.filter(order => order.status === 'delivered' && (!key || order.dayKey === key));
  }

  function orderItemCount(order) {
    return order.items.reduce((sum, item) => sum + item.qty, 0);
  }

  function summarizeDay(key) {
    const orders = ordersForDay(key);
    const delivered = orders.filter(order => order.status === 'delivered');
    const cancelled = orders.filter(order => order.status === 'cancelled');
    const active = orders.filter(isActiveOrder);
    const payments = {
      cash: { amount: 0, count: 0 },
      upi: { amount: 0, count: 0 },
      card: { amount: 0, count: 0 }
    };
    const productMap = new Map();
    delivered.forEach(order => {
      const method = ['cash', 'upi', 'card'].includes(order.paymentMethod) ? order.paymentMethod : 'cash';
      payments[method].amount = roundMoney(payments[method].amount + order.total);
      payments[method].count += 1;
      order.items.forEach(item => {
        const productKey = item.productId || item.name;
        const current = productMap.get(productKey) || { productId: item.productId, name: item.name, icon: item.icon, qty: 0, sales: 0 };
        current.qty += item.qty;
        current.sales = roundMoney(current.sales + item.price * item.qty);
        productMap.set(productKey, current);
      });
    });
    const sales = roundMoney(delivered.reduce((sum, order) => sum + order.total, 0));
    const orderCount = delivered.length;
    return {
      dateKey: key,
      orders,
      delivered,
      cancelled,
      active,
      sales,
      subtotal: roundMoney(delivered.reduce((sum, order) => sum + order.subtotal, 0)),
      discount: roundMoney(delivered.reduce((sum, order) => sum + order.discount, 0)),
      tax: roundMoney(delivered.reduce((sum, order) => sum + order.tax, 0)),
      orderCount,
      itemCount: delivered.reduce((sum, order) => sum + orderItemCount(order), 0),
      averageOrder: orderCount ? roundMoney(sales / orderCount) : 0,
      cancelledCount: cancelled.length,
      activeCount: active.length,
      payments,
      topProducts: [...productMap.values()].sort((a, b) => b.qty - a.qty || b.sales - a.sales)
    };
  }

  function getAllDayKeys() {
    const keys = new Set([...Object.keys(state.days), ...state.orders.map(order => order.dayKey).filter(isValidDateKey), todayKey()]);
    return [...keys].sort((a, b) => b.localeCompare(a));
  }

  function monthDailyRows(monthKey) {
    if (!isValidMonthKey(monthKey)) return [];
    return Array.from({ length: daysInMonth(monthKey) }, (_, index) => summarizeDay(`${monthKey}-${String(index + 1).padStart(2, '0')}`));
  }

  function summarizeMonth(key) {
    const monthKey = isValidMonthKey(key) ? key : currentMonthKey();
    const rows = monthDailyRows(monthKey);
    const delivered = state.orders.filter(order => order.status === 'delivered' && order.dayKey.startsWith(monthKey));
    const payments = {
      cash: { amount: 0, count: 0 },
      upi: { amount: 0, count: 0 },
      card: { amount: 0, count: 0 }
    };
    const productMap = new Map();
    delivered.forEach(order => {
      payments[order.paymentMethod].amount = roundMoney(payments[order.paymentMethod].amount + order.total);
      payments[order.paymentMethod].count += 1;
      order.items.forEach(item => {
        const productKey = item.productId || item.name;
        const current = productMap.get(productKey) || { productId: item.productId, name: item.name, icon: item.icon, qty: 0, sales: 0 };
        current.qty += item.qty;
        current.sales = roundMoney(current.sales + item.price * item.qty);
        productMap.set(productKey, current);
      });
    });
    const sales = roundMoney(rows.reduce((sum, row) => sum + row.sales, 0));
    const orderCount = rows.reduce((sum, row) => sum + row.orderCount, 0);
    return {
      monthKey,
      rows,
      delivered,
      sales,
      orderCount,
      itemCount: rows.reduce((sum, row) => sum + row.itemCount, 0),
      averageOrder: orderCount ? roundMoney(sales / orderCount) : 0,
      daysWithSales: rows.filter(row => row.sales > 0).length,
      averageDailySales: rows.filter(row => row.sales > 0).length ? roundMoney(sales / rows.filter(row => row.sales > 0).length) : 0,
      cancelledCount: rows.reduce((sum, row) => sum + row.cancelledCount, 0),
      activeCount: rows.reduce((sum, row) => sum + row.activeCount, 0),
      payments,
      topProducts: [...productMap.values()].sort((a, b) => b.qty - a.qty || b.sales - a.sales)
    };
  }

  function draftItemsDetailed() {
    return state.draft.items.map(item => {
      const product = getProduct(item.productId);
      if (!product) return null;
      return { product, qty: item.qty, lineTotal: roundMoney(product.price * item.qty) };
    }).filter(Boolean);
  }

  function draftTotals() {
    const items = draftItemsDetailed();
    const subtotal = roundMoney(items.reduce((sum, item) => sum + item.lineTotal, 0));
    const discount = Math.min(subtotal, Math.max(0, roundMoney(state.draft.discount)));
    const taxable = Math.max(0, subtotal - discount);
    const taxRate = state.settings.taxPercent;
    const tax = roundMoney(taxable * taxRate / 100);
    return { subtotal, discount, taxable, taxRate, tax, total: roundMoney(taxable + tax) };
  }

  function availableProducts() {
    return state.products.filter(product => product.available);
  }

  function activeOrderValue(key = null) {
    return roundMoney(activeOrders(key).reduce((sum, order) => sum + order.total, 0));
  }

  function productPalette(product) {
    const category = String(product.category || '').toLowerCase();
    let index = 4;
    if (category.includes('hot') || category.includes('chai') || category.includes('coffee')) index = 0;
    else if (category.includes('cold') || category.includes('drink')) index = 1;
    else if (category.includes('snack') || category.includes('bakery')) index = 2;
    else if (category.includes('meal') || category.includes('food')) index = 3;
    return PRODUCT_PALETTES[index % PRODUCT_PALETTES.length];
  }

  function emptyState(iconName, title, description, buttonHtml = '', compact = false) {
    return `<div class="empty-state${compact ? ' compact' : ''}">
      <div class="empty-icon">${icon(iconName, 26)}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(description)}</p>
      ${buttonHtml}
    </div>`;
  }

  function statCard(label, value, iconName, footnote, tone = '') {
    return `<div class="card stat-card">
      <div class="stat-card-top">
        <span class="stat-label">${esc(label)}</span>
        <span class="stat-icon ${tone}">${icon(iconName, 17)}</span>
      </div>
      <div class="stat-value">${esc(value)}</div>
      <div class="stat-footnote">${esc(footnote)}</div>
    </div>`;
  }

  ensureTodayRecord();
  saveState();

  /* App chrome and navigation */
  function renderSidebar() {
    const today = todayKey();
    const closed = isDayClosed(today);
    const activeCount = activeOrders().length;
    const navHtml = navItemsForPanel().map((item, index) => {
      const active = ui.view === item.view;
      const count = item.view === 'orders' && activeCount ? `<span class="nav-count">${activeCount}</span>` : '';
      const section = index === 0 ? '<div class="sidebar-section-label">Dukaan</div>' : index === 5 ? '<div class="sidebar-section-label" style="margin-top:22px">System</div>' : '';
      return `${section}<button class="nav-item${active ? ' active' : ''}" data-action="navigate" data-view="${item.view}" ${active ? 'aria-current="page"' : ''}>
        ${icon(item.icon, 19)}<span>${esc(item.label)}</span>${count}
      </button>`;
    }).join('');

    document.getElementById('sidebar').innerHTML = `
      <div class="brand">
        <div class="brand-mark">${icon('cup', 23)}</div>
        <div class="brand-copy">
          <div class="brand-name">counter.</div>
          <div class="brand-subtitle">ORDER AUR BILL</div>
        </div>
      </div>
      <nav class="sidebar-nav">${navHtml}</nav>
      <div class="sidebar-spacer"></div>
      <div class="sidebar-store">
        <div class="store-row">
          <div class="store-avatar">${icon('store', 18)}</div>
          <div style="min-width:0">
            <div class="store-name" title="${esc(state.settings.cafeName)}">${esc(state.settings.cafeName)}</div>
            <div class="store-caption">${PANEL === 'customer' ? 'Customer panel' : 'Dukaan panel'}</div>
          </div>
        </div>
        ${PANEL === 'admin' ? `<button class="store-status" data-action="${closed ? 'view-day' : 'navigate'}" ${closed ? `data-date="${today}"` : 'data-view="reports"'}>
          <span class="status-dot${closed ? ' closed' : ''}"></span>
          <span>${closed ? 'Aaj dukaan band hai' : 'Dukaan khuli hai'}</span>
          <span style="margin-left:auto">${icon('chevronRight', 13)}</span>
        </button>` : `<div class="store-status" style="cursor:default"><span class="status-dot"></span><span>Menu se order karo</span></div>`}
      </div>
      <div class="sidebar-save" id="sidebarSaveStatus">${saveStatusHtml()}</div>`;
  }

  function saveStatusHtml() {
    if (storageFailed) return `${icon('alert', 14)}<span>Could not save · take a backup</span>`;
    return `${icon('shield', 14)}<span>Isi phone mein save</span>`;
  }

  function renderSaveStatus() {
    const element = document.getElementById('sidebarSaveStatus');
    if (element) element.innerHTML = saveStatusHtml();
  }

  function renderTopbar() {
    const meta = PAGE_META[ui.view] || PAGE_META['new-order'];
    const today = todayKey();
    const closed = isDayClosed(today);
    const offline = !navigator.onLine;
    const showNewOrderButton = ui.view !== 'new-order';
    document.getElementById('topbar').innerHTML = `
      <div class="page-heading">
        <h1>${esc(meta.title)}</h1>
        <p>${esc(meta.subtitle)}</p>
      </div>
      <div class="topbar-actions">
        <div class="today-chip">${icon('calendar', 16)}<span>${esc(prettyDate(today))}</span></div>
        <div class="counter-badge${closed || offline ? ' closed' : ''}">
          <span class="status-dot"></span><span>${offline ? 'Offline · saved locally' : closed ? 'Dukaan band' : 'Dukaan khuli'}</span>
        </div>
        ${showNewOrderButton && PANEL === 'admin' ? `<button class="btn btn-primary btn-sm" data-action="navigate" data-view="new-order">${icon('plus', 15)} Naya order</button>` : ''}
        ${PANEL === 'admin' ? `<button class="btn btn-secondary btn-sm" data-action="open-import">${icon('qr', 15)} Order lo</button>` : ''}
        ${PANEL === 'admin' ? `<button class="icon-button" data-action="navigate" data-view="settings" aria-label="Settings kholo" title="Settings">${icon('settings', 17)}</button>` : ''}
      </div>`;
  }

  function renderMobileNav() {
    const activeCount = activeOrders().length;
    const views = ['new-order', 'orders', 'history', 'reports'];
    const items = navItemsForPanel().filter(item => views.includes(item.view)).map(item => {
      const active = ui.view === item.view;
      const isNew = item.view === 'new-order';
      const count = item.view === 'orders' && activeCount ? `<span class="mobile-nav-count">${activeCount}</span>` : '';
      return `<button class="mobile-nav-item${active ? ' active' : ''}${isNew ? ' new-order-nav' : ''}" data-action="navigate" data-view="${item.view}" ${active ? 'aria-current="page"' : ''}>
        <span class="mobile-nav-icon">${icon(item.icon, isNew ? 19 : 20)}</span>
        <span>${esc(item.mobile)}</span>${count}
      </button>`;
    }).join('');
    const moreActive = ui.view === 'menu' || ui.view === 'settings';
    document.getElementById('mobileNav').innerHTML = `${items}
      <button class="mobile-nav-item${moreActive ? ' active' : ''}" data-action="open-more" aria-label="More options">
        <span class="mobile-nav-icon">${icon('more', 21)}</span><span>More</span>
      </button>`;
  }

  function renderMobileCartBar() {
    const root = document.getElementById('mobileCartBar');
    const items = draftItemsDetailed();
    const show = ui.view === 'new-order' && items.length > 0;
    root.innerHTML = `<button class="mobile-cart-bar${show ? ' visible' : ''}" data-action="open-cart" aria-label="View current order">
      <span class="mobile-cart-summary">
        <strong>${money(draftTotals().total)}</strong>
        <span>${items.reduce((sum, item) => sum + item.qty, 0)} item${items.reduce((sum, item) => sum + item.qty, 0) === 1 ? '' : 's'} in current order</span>
      </span>
      <span class="mobile-cart-action">Order dekho ${icon('arrowRight', 16)}</span>
    </button>`;
  }

  function renderMain() {
    const main = document.getElementById('mainContent');
    if (ui.view === 'new-order') main.innerHTML = renderNewOrder();
    else if (ui.view === 'orders') main.innerHTML = renderOrders();
    else if (ui.view === 'history') main.innerHTML = renderHistory();
    else if (ui.view === 'reports') main.innerHTML = renderHisaab();
    else if (ui.view === 'menu') main.innerHTML = renderMenuManagement();
    else if (ui.view === 'settings') main.innerHTML = renderSettings();
  }

  function renderAll() {
    renderSidebar();
    renderTopbar();
    renderMain();
    renderMobileNav();
    renderMobileCartBar();
    document.title = `${PAGE_META[ui.view]?.title || 'Cafe Billing'} · ${state.settings.cafeName} — Counter`;
  }

  function navigate(view) {
    if (PANEL === 'customer' && view !== CUSTOMER_VIEW) view = CUSTOMER_VIEW;
    if (!PAGE_META[view]) return;
    ui.view = view;
    ui.cartOpen = false;
    document.body.classList.remove('cart-is-open');
    closeModal();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function activeCountToday() {
    return activeOrders(todayKey()).length;
  }

  /* New order screen */
  function categoryNames() {
    const categories = [...new Set(availableProducts().map(product => product.category))];
    return ['Saare item', ...categories];
  }

  function filteredProducts() {
    const query = ui.search.trim().toLowerCase();
    return state.products.filter(product => {
      if (ui.category !== 'Saare item' && product.category !== ui.category) return false;
      if (query && !`${product.name} ${product.category}`.toLowerCase().includes(query)) return false;
      return true;
    }).sort((a, b) => Number(b.available) - Number(a.available));
  }

  function categoryTabsHtml() {
    const categories = categoryNames();
    if (!categories.includes(ui.category)) ui.category = 'Saare item';
    return categories.map(category => `<button class="category-tab${ui.category === category ? ' active' : ''}" data-action="set-category" data-category="${esc(category)}">${esc(category)}</button>`).join('');
  }

  function productCardsHtml() {
    const products = filteredProducts();
    if (!products.length) {
      return `<div class="card" style="grid-column:1/-1">${emptyState('search', 'Koi item nahi mila', 'Try another name or category. You can also add a new item from Menu items.', `<button class="btn btn-secondary" data-action="navigate" data-view="menu">Manage menu</button>`)}</div>`;
    }
    return products.map(product => {
      const cartItem = state.draft.items.find(item => item.productId === product.id);
      const palette = productPalette(product);
      return `<article class="product-card${cartItem ? ' in-cart' : ''}${!product.available ? ' unavailable' : ''}">
        <div class="product-art" style="background:${palette.bg};color:${palette.fg}">
          ${cartItem ? `<span class="product-count-badge">${cartItem.qty}</span>` : ''}
          <span class="product-emoji">${esc(product.icon)}</span>
        </div>
        <div class="product-info">
          <div class="product-category">${esc(product.category)}</div>
          <h3 class="product-name">${esc(product.name)}</h3>
          <div class="product-bottom">
            <span class="product-price">${money(product.price)}</span>
            ${!product.available ? '<span class="unavailable-label">Unavailable</span>' : cartItem ? `
              <div class="product-stepper" aria-label="Quantity for ${esc(product.name)}">
                <button class="stepper-button" data-action="cart-qty" data-id="${esc(product.id)}" data-delta="-1" aria-label="Remove one ${esc(product.name)}">${icon('minus', 13)}</button>
                <span class="stepper-value">${cartItem.qty}</span>
                <button class="stepper-button" data-action="cart-qty" data-id="${esc(product.id)}" data-delta="1" aria-label="Add one ${esc(product.name)}">${icon('plus', 13)}</button>
              </div>` : `
              <button class="add-product-button" data-action="add-product" data-id="${esc(product.id)}" aria-label="Add ${esc(product.name)} to order">${icon('plus', 18)}</button>`}
          </div>
        </div>
      </article>`;
    }).join('');
  }

  function menuMetaHtml() {
    const count = filteredProducts().length;
    return `<span>${count} item</span><span>${ui.category === 'Saare item' ? '+ dabao' : esc(ui.category)}</span>`;
  }

  function cartItemsHtml() {
    const items = draftItemsDetailed();
    if (!items.length) {
      return `<div class="cart-empty">
        <div class="cart-empty-icon">${icon('cup', 21)}</div>
        <strong>Order khali hai</strong>
        <p>Item tap karo, yahan aayega.<br>Order apne aap save hota hai.</p>
      </div>`;
    }
    return items.map(({ product, qty, lineTotal }) => `<div class="cart-item">
      <div>
        <div class="cart-item-name">${esc(product.name)}</div>
        <div class="cart-item-price">${money(product.price)} each</div>
      </div>
      <div class="cart-item-right">
        <div class="cart-item-total">${money(lineTotal)}</div>
        <div class="product-stepper">
          <button class="stepper-button" data-action="cart-qty" data-id="${esc(product.id)}" data-delta="-1" aria-label="Decrease ${esc(product.name)} quantity">${icon('minus', 12)}</button>
          <span class="stepper-value">${qty}</span>
          <button class="stepper-button" data-action="cart-qty" data-id="${esc(product.id)}" data-delta="1" aria-label="Increase ${esc(product.name)} quantity">${icon('plus', 12)}</button>
        </div>
      </div>
    </div>`).join('');
  }

  function cartTotalsHtml() {
    const totals = draftTotals();
    const hasChhoot = state.draft.discount > 0;
    return `<div class="total-row"><span>Subtotal</span><strong id="cartSubtotal">${money(totals.subtotal)}</strong></div>
      <div class="total-row" id="cartChhootRow" ${hasChhoot ? '' : 'style="display:none"'}><span>Chhoot</span><strong id="cartChhoot">− ${money(totals.discount)}</strong></div>
      <div class="total-row" id="cartTaxRow" ${totals.taxRate > 0 ? '' : 'style="display:none"'}><span>GST / tax (${totals.taxRate}%)</span><strong id="cartTax">${money(totals.tax)}</strong></div>
      <div class="total-row grand-total"><span>Total lena hai</span><strong id="cartTotal">${money(totals.total)}</strong></div>`;
  }

  function paymentOptionsHtml(selected, action = 'set-payment', orderId = '') {
    return ['cash', 'upi', 'card'].map(method => `<button class="payment-option${selected === method ? ' active' : ''}" data-action="${action}" data-value="${method}"${orderId ? ` data-id="${esc(orderId)}"` : ''}>
      ${icon(paymentIcon(method), 14)} ${paymentLabel(method)}
    </button>`).join('');
  }

  function cartHtml() {
    const itemCount = state.draft.items.reduce((sum, item) => sum + item.qty, 0);
    const totals = draftTotals();
    const closed = isDayClosed(todayKey());
    const extrasOpen = ui.extrasOpen || Boolean(state.draft.note) || state.draft.discount > 0;
    return `
      <div class="cart-header">
        <div class="cart-heading"><h2>Abhi ka order</h2><span class="chip chip-neutral">Chalta hua</span></div>
        <div class="cart-header-actions">
          ${itemCount ? `<button class="btn-ghost btn-sm" style="border:0;padding:6px" data-action="clear-cart" aria-label="Clear current order" title="Order khali karo">${icon('trash', 16)}</button>` : ''}
          <button class="cart-close icon-button" data-action="close-cart" aria-label="Close current order">${icon('x', 17)}</button>
        </div>
      </div>
      <div class="cart-body">
        <div class="segmented" aria-label="Order type">
          <button class="segment-button${state.draft.orderType === 'dine-in' ? ' active' : ''}" data-action="set-order-type" data-value="dine-in">${icon('utensils', 14)} Dukaan par</button>
          <button class="segment-button${state.draft.orderType === 'takeaway' ? ' active' : ''}" data-action="set-order-type" data-value="takeaway">${icon('bag', 14)} Parcel</button>
        </div>
        <div class="order-fields">
          <div class="field">
            <label for="tableNo">Table no.</label>
            <input id="tableNo" class="input" data-draft-field="tableNo" value="${esc(state.draft.tableNo)}" placeholder="Khali chhod do" maxlength="30">
          </div>
          <div class="field">
            <label for="customerName">Customer ka naam</label>
            <input id="customerName" class="input" data-draft-field="customerName" value="${esc(state.draft.customerName)}" placeholder="Khali chhod do" maxlength="80">
          </div>
        </div>
        <div class="cart-items">${cartItemsHtml()}</div>
        <details class="order-extras"${extrasOpen ? ' open' : ''}>
          <summary data-action="toggle-extras">${icon('note', 13)} Note ya chhoot daalo</summary>
          <div class="extras-fields">
            <div class="field">
              <label for="orderNote">Kitchen note</label>
              <textarea id="orderNote" class="textarea" data-draft-field="note" placeholder="Kam mirchi, pyaaz nahi…" maxlength="500">${esc(state.draft.note)}</textarea>
            </div>
            <div class="field">
              <label for="discount">Chhoot</label>
              <div class="input-with-suffix"><input id="discount" class="input" type="number" min="0" max="${totals.subtotal}" step="1" inputmode="decimal" data-draft-field="discount" value="${state.draft.discount || ''}"><span class="input-suffix">₹</span></div>
            </div>
          </div>
        </details>
        <div class="payment-section">
          <span class="field-label">Dete waqt paisa</span>
          ${PANEL === 'customer'
            ? `<div class="pay-mode-grid">
                 <button class="pay-mode${state.draft.payMode === 'online' ? ' active' : ''}" data-action="set-pay-mode" data-value="online">${icon('upi', 18)}<strong>Online</strong><span>UPI se abhi paisa, 5 minute mein taiyar</span></button>
                 <button class="pay-mode${state.draft.payMode === 'offline' ? ' active' : ''}" data-action="set-pay-mode" data-value="offline">${icon('cash', 18)}<strong>Offline</strong><span>Counter par paisa dena hai</span></button>
               </div>
               <div class="pickup-note">${icon('bag', 14)} Pickup hai - dukaan se khud lena hai. Delivery nahi.</div>`
            : `<div class="payment-options">${paymentOptionsHtml(state.draft.paymentMethod)}</div>`}
        </div>
        <div class="cart-totals">${cartTotalsHtml()}</div>
        <div class="print-after-row">
          <div class="print-after-label">${icon('printer', 17)}<div><strong>Parchi print karo</strong><span>Order pakka hone par</span></div></div>
          <label class="switch" aria-label="Automatically print kitchen parchi after order is confirmed">
            <input id="autoPrintKitchen" type="checkbox" data-change="print-after"${ui.printAfterSave ? ' checked' : ''}><span class="switch-track"></span>
          </label>
        </div>
        <button class="btn btn-primary btn-lg btn-block confirm-order-button" data-action="place-order" ${itemCount ? '' : 'disabled'}>
          <span>${icon(closed ? 'unlock' : 'checkCircle', 18)} ${closed ? 'Reopen & confirm' : 'Order pakka karo'}</span>
          <strong id="cartButtonTotal">${money(totals.total)}</strong>
        </button>
        <p class="cart-footnote">The order goes to Kitchen. It is added to sales when you mark it delivered.</p>
      </div>`;
  }

  function renderNewOrder() {
    return PANEL === 'customer' ? renderCustomerMenu() : renderStaffOrder();
  }

  function renderStaffOrder() {
    const todaySummary = summarizeDay(todayKey());
    return `<div class="new-order-layout">
      <section class="menu-zone" aria-label="Product menu">
        <div class="menu-toolbar">
          <div class="search-field">${icon('search', 18)}
            <input id="productSearch" class="input" type="search" value="${esc(ui.search)}" placeholder="Chai, momos, kuch bhi dhundo…" autocomplete="off" aria-label="Item dhundo">
            <span class="search-shortcut">/</span>
          </div>
          <div class="today-mini">${icon('wallet', 16)}<span>Aaj</span><strong>${money(todaySummary.sales)}</strong></div>
        </div>
        <div id="categoryTabs" class="category-tabs">${categoryTabsHtml()}</div>
        <div id="menuMeta" class="menu-meta">${menuMetaHtml()}</div>
        <div id="productGrid" class="product-grid">${productCardsHtml()}</div>
      </section>
      <aside id="cartPanel" class="cart-panel" aria-label="Abhi ka order">${cartHtml()}</aside>
    </div>`;
  }

  function renderCustomerMenu() {
    return `
      <div class="customer-hero">
        <div>
          <h2>${esc(state.settings.cafeName)}</h2>
          <p>${esc(state.settings.tagline || 'Taza momos, garam garam')} · ${esc(state.settings.address || 'Mandsaur')}</p>
        </div>
        <span class="customer-chip">${icon('bag', 14)} Aapka order</span>
      </div>
      ${renderStaffOrder()}`;
  }

  function renderProductArea() {
    const grid = document.getElementById('productGrid');
    const meta = document.getElementById('menuMeta');
    const tabs = document.getElementById('categoryTabs');
    if (grid) grid.innerHTML = productCardsHtml();
    if (meta) meta.innerHTML = menuMetaHtml();
    if (tabs) tabs.innerHTML = categoryTabsHtml();
  }

  function renderCart() {
    const panel = document.getElementById('cartPanel');
    if (panel) panel.innerHTML = cartHtml();
    renderMobileCartBar();
  }

  function updateCartTotals() {
    const totals = draftTotals();
    const subtotal = document.getElementById('cartSubtotal');
    const discountRow = document.getElementById('cartChhootRow');
    const discount = document.getElementById('cartChhoot');
    const taxRow = document.getElementById('cartTaxRow');
    const tax = document.getElementById('cartTax');
    const total = document.getElementById('cartTotal');
    const buttonTotal = document.getElementById('cartButtonTotal');
    const discountInput = document.getElementById('discount');
    if (subtotal) subtotal.textContent = money(totals.subtotal);
    if (discountRow) discountRow.style.display = state.draft.discount > 0 ? '' : 'none';
    if (discount) discount.textContent = `− ${money(totals.discount)}`;
    if (taxRow) {
      taxRow.style.display = totals.taxRate > 0 ? '' : 'none';
      taxRow.querySelector('span').textContent = `GST / tax (${totals.taxRate}%)`;
    }
    if (tax) tax.textContent = money(totals.tax);
    if (total) total.textContent = money(totals.total);
    if (buttonTotal) buttonTotal.textContent = money(totals.total);
    if (discountInput) discountInput.max = String(totals.subtotal);
    renderMobileCartBar();
  }

  function addProductToCart(productId) {
    const product = getProduct(productId);
    if (!product || !product.available) return;
    const existing = state.draft.items.find(item => item.productId === productId);
    if (existing) existing.qty = Math.min(99, existing.qty + 1);
    else state.draft.items.push({ productId, qty: 1 });
    saveState();
    renderProductArea();
    renderCart();
  }

  function changeCartQuantity(productId, delta) {
    const item = state.draft.items.find(cartItem => cartItem.productId === productId);
    if (!item) return;
    item.qty = Math.max(0, Math.min(99, item.qty + delta));
    state.draft.items = state.draft.items.filter(cartItem => cartItem.qty > 0);
    if (!state.draft.items.length) state.draft.discount = 0;
    saveState();
    renderProductArea();
    renderCart();
  }

  function openCart() {
    if (!state.draft.items.length) return;
    ui.cartOpen = true;
    document.body.classList.add('cart-is-open');
    renderMobileCartBar();
    setTimeout(() => document.querySelector('.cart-close')?.focus(), 150);
  }

  function closeCart() {
    ui.cartOpen = false;
    document.body.classList.remove('cart-is-open');
    renderMobileCartBar();
  }

  /* Kitchen order board */
  function kitchenOrderCard(order) {
    const ready = order.status === 'ready';
    const late = elapsedMinutes(order.createdAt) >= 20 && !ready;
    const closed = isDayClosed(order.dayKey);
    const location = order.tableNo ? `Table ${esc(order.tableNo)}` : order.customerName ? esc(order.customerName) : '';
    return `<article class="card kitchen-order-card${ready ? ' ready' : ''}">
      <div class="kitchen-order-header">
        <div>
          <button style="border:0;background:transparent;padding:0;text-align:left" data-action="view-order" data-id="${esc(order.id)}">
            <div class="order-number">${invoiceOrderNumber(order.number)}</div>
          </button>
          <div class="order-time${late ? ' late' : ''}">${icon('clock', 12)}<span class="elapsed-time" data-created="${esc(order.createdAt)}">${relativeTime(order.createdAt)}</span></div>
        </div>
        <div class="order-type-line">
          <span class="chip chip-neutral">${orderTypeLabel(order.orderType)}</span>
          ${location ? `<span class="chip chip-primary">${location}</span>` : ''}
        </div>
      </div>
      <div class="kitchen-order-items">
        ${order.items.map(item => `<div class="kitchen-item"><span class="kitchen-item-qty">${item.qty}×</span><span>${esc(item.name)}</span></div>`).join('')}
      </div>
      ${order.note ? `<div class="kitchen-order-note"><strong>Note:</strong> ${esc(order.note)}</div>` : ''}
      <div class="kitchen-order-footer">
        <div><div class="order-amount-label">${paymentLabel(order.paymentMethod)} · to collect</div><div class="order-amount">${money(order.total)}</div></div>
        <div class="order-actions">
          <button class="icon-button" data-action="print-order" data-id="${esc(order.id)}" data-type="kitchen" aria-label="Parchi print karo" title="Parchi print">${icon('printer', 16)}</button>
        <button class="icon-button" data-action="share-whatsapp" data-id="${esc(order.id)}" data-type="kitchen" aria-label="Parchi WhatsApp par bhejo" title="Parchi WhatsApp">${whatsappIcon(16)}</button>
          ${closed ? '<span class="chip chip-neutral">Din band</span>' : ready ?
            `<button class="btn btn-green btn-sm" data-action="deliver-order" data-id="${esc(order.id)}">${icon('check', 14)} Delivered</button>` :
            `<button class="btn btn-primary btn-sm" data-action="ready-order" data-id="${esc(order.id)}">Ready ho gaya ${icon('arrowRight', 13)}</button>`}
        </div>
      </div>
    </article>`;
  }

  function kitchenColumn(title, orders, ready = false) {
    return `<section>
      <div class="kitchen-column-header">
        <h2>${esc(title)}</h2>
        <span class="chip ${ready ? 'chip-green' : 'chip-amber'}">${orders.length}</span>
      </div>
      <div class="order-card-list">
        ${orders.length ? orders.map(kitchenOrderCard).join('') : `<div class="card">${emptyState(ready ? 'checkCircle' : 'cup', ready ? 'Pickup ke liye kuch nahi' : 'Abhi koi order nahi ban raha', ready ? 'Order ready hote hi yahan dikhega.' : 'Naya order pakka karo aur parchi print karo. Yahan kitchen ke liye dikhega.', '', true)}</div>`}
      </div>
    </section>`;
  }

  function renderOrders() {
    const active = activeOrders().sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    const preparing = active.filter(order => order.status === 'preparing');
    const ready = active.filter(order => order.status === 'ready');
    const deliveredToday = deliveredOrders(todayKey()).sort((a, b) => new Date(b.deliveredAt) - new Date(a.deliveredAt));
    const todaySummary = summarizeDay(todayKey());
    const earlierActive = active.filter(order => order.dayKey !== todayKey());
    return `
      <div class="stats-grid">
        ${statCard('Ban raha hai', String(preparing.length), 'cup', 'Abhi kitchen mein', 'amber')}
        ${statCard('Dene ke liye taiyar', String(ready.length), 'checkCircle', 'Dene ke liye taiyar', 'green')}
        ${statCard('Khule order ki value', money(activeOrderValue()), 'wallet', 'Abhi sale mein nahi juda', 'blue')}
        ${statCard('Aaj de diye', String(todaySummary.orderCount), 'bag', `${money(todaySummary.sales)} aaj ki sale`, '')}
      </div>
      ${earlierActive.length ? `<div class="notice notice-amber" style="margin-bottom:15px">${icon('alert', 17)}<div><strong>${earlierActive.length} earlier order${earlierActive.length > 1 ? 's are' : ' is'} still open.</strong> Please deliver or cancel ${earlierActive.length > 1 ? 'them' : 'it'} so older day totals stay correct.</div></div>` : ''}
      <div class="kitchen-toolbar">
        <div class="tabs">
          <button class="tab-button${ui.kitchenFilter === 'active' ? ' active' : ''}" data-action="set-kitchen-filter" data-value="active">Chalu order <span class="tab-count">${active.length}</span></button>
          <button class="tab-button${ui.kitchenFilter === 'delivered' ? ' active' : ''}" data-action="set-kitchen-filter" data-value="delivered">Aaj de diye <span class="tab-count">${deliveredToday.length}</span></button>
        </div>
        <div class="kitchen-legend">${icon('info', 14)} Delivery ke baad hi sale judti hai</div>
      </div>
      ${ui.kitchenFilter === 'active' ? (
        active.length ? `<div class="kitchen-columns">${kitchenColumn('Ban raha hai', preparing)}${kitchenColumn('Dene ke liye taiyar', ready, true)}</div>` :
        `<div class="card">${emptyState('checkCircle', 'Kitchen khali hai', 'No active orders right now. Take a new order whenever a customer arrives.', `<button class="btn btn-primary" data-action="navigate" data-view="new-order">${icon('plus', 16)} Take new order</button>`)}</div>`
      ) : (
        deliveredToday.length ? `<div class="card data-card">${desktopOrderTable(deliveredToday)}${mobileOrderList(deliveredToday)}</div>` :
        `<div class="card">${emptyState('bag', 'Aaj abhi kuch deliver nahi hua', 'Delivered orders will appear here and in your daily sales report.', '', true)}</div>`
      )}`;
  }

  /* Order history */
  function historyOrders() {
    const query = ui.historySearch.trim().toLowerCase();
    return state.orders.filter(order => {
      if (ui.historyDate === 'today' && order.dayKey !== todayKey()) return false;
      if (ui.historyDate === 'yesterday' && order.dayKey !== previousDateKey()) return false;
      if (ui.historyDate === 'month' && !order.dayKey.startsWith(currentMonthKey())) return false;
      if (ui.historyDate === 'custom' && order.dayKey !== ui.historyCustomDate) return false;
      if (ui.historyDate === 'week') {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - 6);
        cutoff.setHours(0, 0, 0, 0);
        if (dateFromKey(order.dayKey) < cutoff) return false;
      }
      if (ui.historyStatus === 'delivered' && order.status !== 'delivered') return false;
      if (ui.historyStatus === 'active' && !isActiveOrder(order)) return false;
      if (ui.historyStatus === 'cancelled' && order.status !== 'cancelled') return false;
      if (query) {
        const searchable = `${order.number} ${order.invoiceNo} ${order.customerName} ${order.tableNo} ${order.items.map(item => item.name).join(' ')}`.toLowerCase();
        if (!searchable.includes(query)) return false;
      }
      return true;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function itemsSummary(order, max = 2) {
    const shown = order.items.slice(0, max).map(item => `${item.qty}× ${item.name}`);
    const remaining = order.items.length - shown.length;
    return shown.join(' · ') + (remaining > 0 ? ` · +${remaining} more` : '');
  }

  function desktopOrderTable(orders) {
    return `<div class="table-wrap desktop-order-table">
      <table class="data-table">
        <thead><tr><th>Order</th><th>Item</th><th>Type / customer</th><th>Status</th><th>Payment</th><th>Total</th><th></th></tr></thead>
        <tbody>${orders.map(order => `<tr>
          <td><div class="table-primary">${invoiceOrderNumber(order.number)}</div><div class="table-secondary">${shortDate(order.dayKey)} · ${formatTime(order.createdAt)}</div></td>
          <td><div class="table-primary">${orderItemCount(order)} item${orderItemCount(order) === 1 ? '' : 's'}</div><div class="table-secondary" style="max-width:220px">${esc(itemsSummary(order))}</div></td>
          <td><div>${orderTypeLabel(order.orderType)}</div><div class="table-secondary">${order.tableNo ? `Table ${esc(order.tableNo)}` : order.customerName ? esc(order.customerName) : 'Seedha aaya customer'}</div></td>
          <td>${statusChip(order.status)}</td>
          <td><div>${paymentLabel(order.paymentMethod)}</div><div class="table-secondary">${order.status === 'delivered' ? 'Paisa mila' : order.status === 'cancelled' ? 'Paisa nahi mila' : 'Dete waqt'}</div></td>
          <td class="table-amount">${money(order.total)}</td>
          <td class="table-action"><button class="btn btn-secondary btn-sm" data-action="view-order" data-id="${esc(order.id)}">View ${icon('chevronRight', 13)}</button></td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  function mobileOrderList(orders) {
    return `<div class="mobile-order-list">${orders.map(order => `<article class="order-list-card">
      <div class="order-list-top">
        <div>
          <div class="order-list-number"><strong>${invoiceOrderNumber(order.number)}</strong>${statusChip(order.status)}</div>
          <div class="order-list-meta">${shortDate(order.dayKey)} · ${formatTime(order.createdAt)} · ${orderTypeLabel(order.orderType)}${order.tableNo ? ` · Table ${esc(order.tableNo)}` : ''}</div>
        </div>
        <button class="icon-button" style="width:32px;height:32px" data-action="view-order" data-id="${esc(order.id)}" aria-label="Order dekho details">${icon('chevronRight', 16)}</button>
      </div>
      <div class="order-list-items">${esc(itemsSummary(order, 3))}</div>
      <div class="order-list-bottom">
        <div><div class="table-secondary">${paymentLabel(order.paymentMethod)} · ${order.status === 'delivered' ? 'Paisa mila' : order.status === 'cancelled' ? 'Cancel' : 'Lena hai'}</div><div class="order-list-total">${money(order.total)}</div></div>
        <button class="btn btn-secondary btn-sm" data-action="view-order" data-id="${esc(order.id)}">Details</button>
      </div>
    </article>`).join('')}</div>`;
  }

  function historyResultsHtml() {
    const orders = historyOrders();
    if (!orders.length) {
      return `<div class="card">${emptyState('history', 'Koi order nahi mila', 'Doosri tareekh, status ya naam try karo.', `<button class="btn btn-secondary" data-action="clear-history-filters">Clear filters</button>`)}</div>`;
    }
    return `<div class="card data-card">${desktopOrderTable(orders)}${mobileOrderList(orders)}</div>`;
  }

  function renderHistory() {
    const orders = historyOrders();
    const delivered = orders.filter(order => order.status === 'delivered');
    const deliveredSales = roundMoney(delivered.reduce((sum, order) => sum + order.total, 0));
    return `
      <div class="content-toolbar">
        <div class="toolbar-filters">
          <div class="search-field">${icon('search', 17)}<input id="historySearch" class="input" type="search" value="${esc(ui.historySearch)}" placeholder="Order no., naam ya item…" autocomplete="off"></div>
          <select class="select" data-change="history-date" aria-label="Filter orders by date">
            <option value="today"${ui.historyDate === 'today' ? ' selected' : ''}>Aaj</option>
            <option value="yesterday"${ui.historyDate === 'yesterday' ? ' selected' : ''}>Yesterday</option>
            <option value="week"${ui.historyDate === 'week' ? ' selected' : ''}>Last 7 days</option>
            <option value="month"${ui.historyDate === 'month' ? ' selected' : ''}>This month</option>
            <option value="all"${ui.historyDate === 'all' ? ' selected' : ''}>All dates</option>${ui.historyDate === 'custom' && ui.historyCustomDate ? `<option value="custom" selected>${esc(shortDate(ui.historyCustomDate))}</option>` : ''}
          </select>
          <select class="select" data-change="history-status" aria-label="Filter orders by status">
            <option value="all"${ui.historyStatus === 'all' ? ' selected' : ''}>All statuses</option>
            <option value="delivered"${ui.historyStatus === 'delivered' ? ' selected' : ''}>De diya</option>
            <option value="active"${ui.historyStatus === 'active' ? ' selected' : ''}>Active</option>
            <option value="cancelled"${ui.historyStatus === 'cancelled' ? ' selected' : ''}>Cancelled</option>
          </select>
        </div>
        <button class="btn btn-secondary" data-action="export-history">${icon('download', 16)} Export CSV</button>
      </div>
      <div class="notice" style="margin-bottom:15px;justify-content:space-between;align-items:center">
        <div style="display:flex;gap:9px;align-items:center">${icon('calculator', 16)}<span id="historyCount">${orders.length} order${orders.length === 1 ? '' : 's'} found · ${delivered.length} delivered · ${money(deliveredSales)} in sales</span></div>
      </div>
      <div id="historyResults">${historyResultsHtml()}</div>`;
  }

  function renderHistoryResults() {
    const results = document.getElementById('historyResults');
    const count = document.getElementById('historyCount');
    const orders = historyOrders();
    const delivered = orders.filter(order => order.status === 'delivered');
    if (results) results.innerHTML = historyResultsHtml();
    if (count) count.textContent = `${orders.length} order${orders.length === 1 ? '' : 's'} found · ${delivered.length} delivered · ${money(roundMoney(delivered.reduce((sum, order) => sum + order.total, 0)))} in sales`;
  }

  /* Hisaab */
  function paymentBreakdownHtml(payments, totalSales) {
    return `<div class="payment-list">
      ${['cash', 'upi', 'card'].map(method => {
        const data = payments[method];
        const percent = totalSales > 0 ? Math.min(100, Math.round(data.amount / totalSales * 100)) : 0;
        return `<div class="payment-row">
          <div class="payment-icon ${method}">${icon(paymentIcon(method), 17)}</div>
          <div><div class="payment-name">${paymentLabel(method)}</div><div class="payment-orders">${data.count} order${data.count === 1 ? '' : 's'}${totalSales ? ` · ${percent}%` : ''}</div></div>
          <div class="payment-amount">${money(data.amount)}</div>
          <div class="payment-bar"><div class="payment-bar-fill ${method}" style="width:${percent}%"></div></div>
        </div>`;
      }).join('')}
    </div>`;
  }

  function topProductsHtml(products, limit = 5) {
    if (!products.length) return emptyState('chart', 'Abhi koi sale nahi', 'Sabse zyada bikne wale item delivery ke baad yahan dikhenge.', '', true);
    return `<div class="top-products">${products.slice(0, limit).map((product, index) => `<div class="top-product-row">
      <span class="top-product-rank">${index + 1}</span>
      <span class="top-product-emoji">${esc(product.icon)}</span>
      <div class="top-product-info"><div class="top-product-name">${esc(product.name)}</div><div class="top-product-qty">${product.qty} sold</div></div>
      <span class="top-product-sales">${money(product.sales)}</span>
    </div>`).join('')}</div>`;
  }

  function closingCardHtml() {
    const today = todayKey();
    const day = getDayRecord(today);
    const closed = isDayClosed(today);
    const summary = summarizeDay(today);
    if (closed) {
      return `<section class="card closing-card">
        <div class="closing-icon">${icon('lock', 21)}</div>
        <h3>Aaj ka counter band hai</h3>
        <p>${formatTime(day.closedAt)} par band hua. Aaj ka total <strong>${money(summary.sales)}</strong> aur ${summary.orderCount} de diye gaye order daily history mein save hain.</p>
        <div class="closing-actions">
          <button class="btn btn-primary" data-action="print-day" data-date="${today}">${icon('printer', 15)} Print closing slip</button>
          <button class="btn btn-secondary" data-action="reopen-day" data-date="${today}">Reopen day</button>
        </div>
      </section>`;
    }
    return `<section class="card closing-card">
      <div class="closing-icon">${icon('moon', 21)}</div>
      <h3>Dukan band kar rahe hain?</h3>
      <p>Close the counter to lock today's totals and save a proper daily record. You can print the closing slip for your accounts.</p>
      <div class="closing-actions">
        <button class="btn btn-primary" data-action="close-day" data-date="${today}">${icon('lock', 15)} Din band karo & see total</button>
      </div>
    </section>`;
  }

  function todayReportHtml() {
    const today = todayKey();
    const summary = summarizeDay(today);
    const day = getDayRecord(today);
    const earlierOpen = getAllDayKeys().filter(key => key < today && !isDayClosed(key) && ordersForDay(key).length > 0);
    return `
      ${earlierOpen.length ? `<div class="notice notice-amber" style="margin-bottom:15px;justify-content:space-between;align-items:center"><div style="display:flex;gap:9px;align-items:center">${icon('history', 16)}<span>${earlierOpen.length} earlier business day${earlierOpen.length === 1 ? ' is' : 's are'} still open. Close ${earlierOpen.length === 1 ? 'it' : 'them'} from Roz ka record when ready.</span></div><button class="text-button" data-action="show-daily-history" style="white-space:nowrap">View days ${icon('arrowRight', 13)}</button></div>` : ''}
      ${summary.activeCount ? `<div class="notice notice-amber" style="margin-bottom:15px;justify-content:space-between;align-items:center"><div style="display:flex;gap:9px;align-items:flex-start">${icon('clock', 16)}<span><strong>${summary.activeCount} order${summary.activeCount === 1 ? '' : 's'} still active.</strong> Sales and the day total will update after delivery.</span></div><button class="text-button" data-action="go-kitchen" style="white-space:nowrap">Order dekho ${icon('arrowRight', 13)}</button></div>` : ''}
      <div class="stats-grid">
        ${statCard('Total sale', money(summary.sales), 'wallet', 'Sirf de diye order', 'green')}
        ${statCard('De diye order', String(summary.orderCount), 'receipt', 'Ho gaya aur paisa mila', 'blue')}
        ${statCard('Bike hue item', String(summary.itemCount), 'box', 'Saare de diye order milake', '')}
        ${statCard('Average order', money(summary.averageOrder), 'chart', `${day?.closedAt ? 'Din band' : 'Din khula'} · ${shortDate(today)}`, 'amber')}
      </div>
      <div class="report-grid">
        <div class="report-stack">
          <section class="card report-card">
            <div class="section-header"><div><h2 class="section-title">Payment ka breakdown</h2><p class="section-subtitle">De diye order ka paisa kaise aaya.</p></div>${icon('wallet', 19)}</div>
            ${paymentBreakdownHtml(summary.payments, summary.sales)}
          </section>
          <section class="card report-card">
            <div class="section-header"><div><h2 class="section-title">Top products today</h2><p class="section-subtitle">Ranked by quantity sold.</p></div></div>
            ${topProductsHtml(summary.topProducts)}
          </section>
        </div>
        <div class="report-stack">
          ${closingCardHtml()}
          <section class="card report-card">
            <h2 class="section-title">Day summary</h2>
            <div class="report-breakdown-list">
              <div class="breakdown-row"><span>Item subtotal</span><strong>${money(summary.subtotal)}</strong></div>
              <div class="breakdown-row"><span>Chhoots given</span><strong>${summary.discount ? `− ${money(summary.discount)}` : money(0)}</strong></div>
              <div class="breakdown-row"><span>GST / tax collected</span><strong>${money(summary.tax)}</strong></div>
              <div class="breakdown-row"><span>Net sales</span><strong>${money(summary.sales)}</strong></div>
              <div class="breakdown-row"><span>Cancelled orders</span><strong>${summary.cancelledCount}</strong></div>
              <div class="breakdown-row"><span>Chalu order</span><strong>${summary.activeCount}</strong></div>
            </div>
            <button class="btn btn-secondary btn-block" style="margin-top:13px" data-action="view-day" data-date="${today}">${icon('file', 15)} Open full day summary</button>
          </section>
        </div>
      </div>`;
  }

  function dailyHistoryRows() {
    return getAllDayKeys().map(key => ({ key, summary: summarizeDay(key), day: getDayRecord(key) }));
  }

  function dayStatusChip(key) {
    const closed = isDayClosed(key);
    return `<span class="chip ${closed ? 'chip-neutral' : 'chip-green'}">${closed ? 'Band' : 'Khula'}</span>`;
  }

  function dailyHistoryHtml() {
    const rows = dailyHistoryRows();
    return `
      <div class="content-toolbar">
        <div><h2 class="section-title">Every business day</h2><p class="section-subtitle">Closed days stay locked, but their summaries and bills can always be reprinted.</p></div>
        <div class="month-controls">
          <input id="jumpReportDate" class="input" type="date" value="${todayKey()}" aria-label="Choose a date to view">
          <button class="btn btn-secondary" data-action="view-jump-date">View day</button>
        </div>
      </div>
      <div class="card daily-list-card">
        <div class="table-wrap desktop-order-table">
          <table class="data-table">
            <thead><tr><th>Business day</th><th>Delivered orders</th><th>Items sold</th><th>Sales</th><th>Status</th><th></th></tr></thead>
            <tbody>${rows.map(({ key, summary, day }) => {
              const date = dateFromKey(key);
              return `<tr>
                <td><div class="daily-date-cell"><div class="date-box"><strong>${date.getDate()}</strong><span>${date.toLocaleDateString('en-IN', { month: 'short' })}</span></div><div><div class="table-primary">${date.toLocaleDateString('en-IN', { weekday: 'long' })}</div><div class="table-secondary">${date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}${day?.closedAt ? ` · Closed ${formatTime(day.closedAt)}` : ''}</div></div></div></td>
                <td>${summary.orderCount}</td>
                <td>${summary.itemCount}</td>
                <td class="table-amount">${money(summary.sales)}</td>
                <td>${dayStatusChip(key)}</td>
                <td class="table-action"><button class="btn btn-secondary btn-sm" data-action="view-day" data-date="${key}">View ${icon('chevronRight', 13)}</button></td>
              </tr>`;
            }).join('')}</tbody>
          </table>
        </div>
        <div class="mobile-order-list">${rows.map(({ key, summary, day }) => {
          const date = dateFromKey(key);
          return `<article class="order-list-card">
            <div class="order-list-top"><div class="daily-date-cell"><div class="date-box"><strong>${date.getDate()}</strong><span>${date.toLocaleDateString('en-IN', { month: 'short' })}</span></div><div><div class="table-primary">${date.toLocaleDateString('en-IN', { weekday: 'long' })}</div><div class="table-secondary">${date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</div></div></div>${dayStatusChip(key)}</div>
            <div class="order-list-bottom"><div><div class="table-secondary">${summary.orderCount} orders · ${summary.itemCount} items</div><div class="order-list-total">${money(summary.sales)}</div></div><button class="btn btn-secondary btn-sm" data-action="view-day" data-date="${key}">View day</button></div>
          </article>`;
        }).join('')}</div>
      </div>`;
  }

  function salesChartHtml(rows) {
    const maxSales = Math.max(...rows.map(row => row.sales), 0);
    if (!maxSales) return '<div class="chart-empty">No delivered sales in this month yet.</div>';
    return `<div class="sales-chart" aria-label="Daily sales chart for ${esc(monthLabel(ui.reportMonth))}">
      ${rows.map(row => {
        const day = Number(row.dateKey.slice(-2));
        const height = Math.max(3, Math.round(row.sales / maxSales * 100));
        return `<div class="chart-column" title="${esc(shortDate(row.dateKey))}: ${money(row.sales)}">
          <div class="chart-bar-wrap"><div class="chart-bar${row.sales > 0 ? ' has-sales' : ''}" style="height:${row.sales ? height : 2}%"></div></div>
          <div class="chart-bar-label">${day}</div>
        </div>`;
      }).join('')}
    </div>`;
  }

  function monthDayTableHtml(rows) {
    const visibleRows = ui.showAllMonthDays ? rows : rows.filter(row => row.orderCount || row.activeCount || row.cancelledCount || state.days[row.dateKey]);
    if (!visibleRows.length) return emptyState('calendar', 'Is mahine koi kaam nahi', 'Doosra mahina chuno ya pehla order pakka karo.', '', true);
    return `<div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Date</th><th>Orders</th><th>Item</th><th>Sales</th><th>Cash / UPI / Card</th><th></th></tr></thead>
        <tbody>${visibleRows.map(row => `<tr>
          <td><div class="table-primary">${shortDate(row.dateKey)}</div><div class="table-secondary">${dateFromKey(row.dateKey).toLocaleDateString('en-IN', { weekday: 'long' })}</div></td>
          <td>${row.orderCount}</td>
          <td>${row.itemCount}</td>
          <td class="table-amount">${money(row.sales)}</td>
          <td><div>${money(row.payments.cash.amount)} / ${money(row.payments.upi.amount)} / ${money(row.payments.card.amount)}</div><div class="table-secondary">${row.activeCount ? `${row.activeCount} active` : isDayClosed(row.dateKey) ? 'Band' : 'Koi khula order nahi'}</div></td>
          <td class="table-action"><button class="btn btn-secondary btn-sm" data-action="view-day" data-date="${row.dateKey}">View</button></td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  function monthlyReportContentHtml() {
    const summary = summarizeMonth(ui.reportMonth);
    return `
      <div class="stats-grid">
        ${statCard('Mahine ki sale', money(summary.sales), 'wallet', monthLabel(ui.reportMonth), 'green')}
        ${statCard('De diye order', String(summary.orderCount), 'receipt', `${summary.daysWithSales} day${summary.daysWithSales === 1 ? '' : 's'} with sales`, 'blue')}
        ${statCard('Bike hue item', String(summary.itemCount), 'box', `${summary.averageOrder ? money(summary.averageOrder) : '₹0'} average order`, '')}
        ${statCard('Average din ki sale', money(summary.averageDailySales), 'chart', 'Sirf sale wale din', 'amber')}
      </div>
      <section class="card sales-chart-card">
        <div class="chart-header"><div><h2 class="section-title">Day-wise sales</h2><p class="section-subtitle">${esc(monthLabel(ui.reportMonth))}</p></div><div class="chart-legend"><span class="chart-legend-dot"></span> Delivered sales</div></div>
        ${salesChartHtml(summary.rows)}
      </section>
      <div class="report-grid" style="margin-top:16px">
        <section class="card data-card">
          <div class="section-header" style="padding:17px 17px 0"><div><h2 class="section-title">Daily breakdown</h2><p class="section-subtitle">${ui.showAllMonthDays ? 'Har tareekh dikha rahe hain.' : 'Jis din order ya record hai.'}</p></div><button class="text-button" data-action="toggle-month-days">${ui.showAllMonthDays ? 'Sirf kaam wale din' : 'Saare din dekho'}</button></div>
          ${monthDayTableHtml(summary.rows)}
        </section>
        <div class="report-stack">
          <section class="card report-card">
            <h2 class="section-title">Monthly payments</h2>
            ${paymentBreakdownHtml(summary.payments, summary.sales)}
          </section>
          <section class="card report-card">
            <h2 class="section-title">Top products this month</h2>
            ${topProductsHtml(summary.topProducts)}
          </section>
        </div>
      </div>`;
  }

  function monthlyReportHtml() {
    return `
      <div class="content-toolbar">
        <div><h2 class="section-title">Monthly summary</h2><p class="section-subtitle">See the whole month at a glance, day by day.</p></div>
        <div class="month-controls">
          <input id="reportMonth" class="input" type="month" value="${esc(ui.reportMonth)}" aria-label="Choose report month">
          <button class="btn btn-secondary" data-action="export-month" data-month="${esc(ui.reportMonth)}">${icon('download', 15)} Export CSV</button>
        </div>
      </div>
      <div id="monthlyReportContent">${monthlyReportContentHtml()}</div>`;
  }

  function renderHisaab() {
    let content = '';
    if (ui.reportTab === 'today') content = todayReportHtml();
    else if (ui.reportTab === 'daily') content = dailyHistoryHtml();
    else content = monthlyReportHtml();
    return `
      <div class="report-topline">
        <div class="tabs report-tabs">
          <button class="tab-button${ui.reportTab === 'today' ? ' active' : ''}" data-action="set-report-tab" data-value="today">Aaj</button>
          <button class="tab-button${ui.reportTab === 'daily' ? ' active' : ''}" data-action="set-report-tab" data-value="daily">Roz ka record</button>
          <button class="tab-button${ui.reportTab === 'monthly' ? ' active' : ''}" data-action="set-report-tab" data-value="monthly">Mahine ki report</button>
        </div>
        <div class="report-date-line">${icon('info', 14)} Sirf de diye order sale mein ginte hain.</div>
      </div>
      ${content}`;
  }

  /* Menu management */
  function filteredManageProducts() {
    const query = ui.menuSearch.trim().toLowerCase();
    return state.products.filter(product => !query || `${product.name} ${product.category}`.toLowerCase().includes(query));
  }

  function manageProductGridHtml() {
    const products = filteredManageProducts();
    if (!products.length) {
      return `<div class="card" style="grid-column:1/-1">${emptyState('menu', ui.menuSearch ? 'Aisa koi item nahi mila' : 'Your menu is empty', ui.menuSearch ? 'Doosra item naam ya category try karo.' : 'Pehla chai, snack ya khana daal ke order lena shuru karo.', `<button class="btn btn-primary" data-action="add-product-modal">${icon('plus', 16)} Add menu item</button>`)}</div>`;
    }
    return products.map(product => {
      const palette = productPalette(product);
      return `<article class="card manage-product-card">
        <div class="manage-product-main">
          <div class="manage-product-art" style="background:${palette.bg};color:${palette.fg}">${esc(product.icon)}</div>
          <div class="manage-product-info">
            <h3 class="manage-product-name">${esc(product.name)}</h3>
            <div class="manage-product-category">${esc(product.category)}</div>
            <div class="manage-product-price">${money(product.price)}</div>
          </div>
        </div>
        <div class="manage-product-footer">
          <div class="availability-control"><label class="switch"><input type="checkbox" data-change="product-availability" data-id="${esc(product.id)}"${product.available ? ' checked' : ''} aria-label="${esc(product.name)} availability"><span class="switch-track"></span></label><span>${product.available ? 'Available' : 'Nahi hai'}</span></div>
          <div class="manage-actions">
            <button class="icon-button" data-action="edit-product-modal" data-id="${esc(product.id)}" aria-label="Edit ${esc(product.name)}">${icon('edit', 14)}</button>
            <button class="icon-button delete-button" data-action="delete-product" data-id="${esc(product.id)}" aria-label="Delete ${esc(product.name)}">${icon('trash', 14)}</button>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  function renderMenuManagement() {
    const available = state.products.filter(product => product.available).length;
    return `
      <div class="content-toolbar">
        <div><h2 class="section-title">Dukaan ka menu</h2><p class="section-subtitle" id="menuManagementCount">${state.products.length} item · ${available} available · ${state.products.length - available} nahi hai</p></div>
        <button class="btn btn-primary" data-action="add-product-modal">${icon('plus', 16)} Item daalo</button>
      </div>
      <div class="menu-management-toolbar">
        <div class="search-field">${icon('search', 17)}<input id="menuSearch" class="input" type="search" value="${esc(ui.menuSearch)}" placeholder="Item dhundo…" autocomplete="off"></div>
      </div>
      ${state.orders.length === 0 && state.products.length ? `<div class="notice" style="margin-bottom:15px">${icon('info', 16)}<span>Sample menu pehle se daala hai. Rate aur naam badlo, jo nahi bechte wo hata do, ya apna item daalo.</span></div>` : ''}
      <div id="manageProductGrid" class="manage-product-grid">${manageProductGridHtml()}</div>`;
  }

  function renderManageProductGrid() {
    const grid = document.getElementById('manageProductGrid');
    if (grid) grid.innerHTML = manageProductGridHtml();
  }

  function openProductModal(productId = null) {
    const product = productId ? getProduct(productId) : null;
    ui.selectedEmoji = product?.icon || '☕';
    const categories = [...new Set(['Hot drinks', 'Cold drinks', 'Snacks', 'Meals', ...state.products.map(item => item.category)])];
    showModal(`
      <div class="modal-header"><div><h2>${product ? 'Menu item badlo' : 'Naya item daalo'}</h2><p>${product ? 'Update the product, price, or availability.' : 'This product will appear on your New order screen.'}</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <form id="productForm">
        <input type="hidden" id="productId" value="${esc(product?.id || '')}">
        <div class="modal-body">
          <div class="form-grid">
            <div class="field full-width"><label for="productName">Item ka naam</label><input id="productName" class="input" value="${esc(product?.name || '')}" placeholder="jaise Veg steam momos" maxlength="100" required autofocus></div>
            <div class="field"><label for="productPrice">Rate</label><div class="input-with-suffix"><input id="productPrice" class="input" type="number" min="0" max="100000" step="0.01" inputmode="decimal" value="${product ? product.price : ''}" placeholder="0" required><span class="input-suffix">₹</span></div></div>
            <div class="field"><label for="productCategory">Category</label><input id="productCategory" class="input" list="categorySuggestions" value="${esc(product?.category || 'Snacks')}" maxlength="50" required><datalist id="categorySuggestions">${categories.map(category => `<option value="${esc(category)}"></option>`).join('')}</datalist></div>
            <div class="field full-width"><label>Pick an icon</label><div class="emoji-picker">${EMOJI_CHOICES.map(emoji => `<button type="button" class="emoji-option${ui.selectedEmoji === emoji ? ' selected' : ''}" data-action="choose-emoji" data-emoji="${esc(emoji)}">${esc(emoji)}</button>`).join('')}</div></div>
            <div class="field full-width"><label for="productEmojiCustom">Or type your own emoji / short symbol</label><input id="productEmojiCustom" class="input" value="${esc(product?.icon || '')}" placeholder="🍽️" maxlength="12"></div>
            <label class="checkbox-row full-width"><input id="productAvailable" type="checkbox"${product?.available === false ? '' : ' checked'}><span><strong>Available to order</strong><br>Turn this off to hide the product from new orders without deleting its history.</span></label>
          </div>
        </div>
        <div class="modal-footer"><button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">${icon('check', 16)} ${product ? 'Save karo' : 'Menu mein daalo'}</button></div>
      </form>`);
    setTimeout(() => document.getElementById('productName')?.focus(), 100);
  }

  function saveProductFromForm() {
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value.trim();
    const price = Number(document.getElementById('productPrice').value);
    const category = document.getElementById('productCategory').value.trim() || 'Other';
    const customIcon = document.getElementById('productEmojiCustom').value.trim();
    const available = document.getElementById('productAvailable').checked;
    if (!name) return toast('Please enter a product name.', 'error');
    if (!Number.isFinite(price) || price < 0 || price > 100000) return toast('Please enter a valid price.', 'error');
    const existing = id ? getProduct(id) : null;
    const data = {
      id: existing?.id || uid('product'),
      name: name.slice(0, 100),
      price: roundMoney(price),
      category: category.slice(0, 50),
      icon: (customIcon || ui.selectedEmoji || '🍽️').slice(0, 12),
      available,
      createdAt: existing?.createdAt || new Date().toISOString()
    };
    if (existing) Object.assign(existing, data);
    else state.products.push(data);
    if (!available) {
      state.draft.items = state.draft.items.filter(item => item.productId !== data.id);
      if (!state.draft.items.length) state.draft.discount = 0;
    }
    saveState();
    closeModal();
    renderAll();
    toast(existing ? `${name} updated.` : `${name} added to your menu.`, 'success');
  }

  function deleteProduct(productId) {
    const product = getProduct(productId);
    if (!product) return;
    confirmDialog({
      title: `Delete ${product.name}?`,
      message: 'This item will be removed from the menu and any current draft. Past orders and reports will not change.',
      confirmLabel: 'Item hatao',
      danger: true,
      onConfirm: () => {
        state.products = state.products.filter(item => item.id !== productId);
        state.draft.items = state.draft.items.filter(item => item.productId !== productId);
        if (!state.draft.items.length) state.draft.discount = 0;
        if (ui.category === product.category) ui.category = 'Saare item';
        saveState();
        renderAll();
        toast('Item hata diya. Purane bill waise hi rahenge.', 'success');
      }
    });
  }

  /* Settings */
  function readQrImage(file) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const max = 640;
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        img.onerror = () => resolve('');
        img.src = String(reader.result || '');
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  }

  function renderSettings() {
    const settings = state.settings;
    const printerStatus = getDirectPrinterStatus();
    const { serial, usb, ble } = printerStatus.supported;
    return `<div class="settings-layout">
      <div class="settings-stack">
        <section class="card settings-card">
          <div class="section-header"><div class="settings-card-title">${icon('store', 20)}<div><h2 class="section-title">Dukaan ki detail</h2><p class="section-subtitle">Yeh detail bill aur din ke slip par aati hai.</p></div></div></div>
          <form id="cafeSettingsForm" class="settings-form">
            <div class="form-grid">
              <div class="field full-width"><label for="settingsCafeName">Dukaan ka naam</label><input id="settingsCafeName" class="input" value="${esc(settings.cafeName)}" maxlength="80" required></div>
              <div class="field full-width"><label for="settingsTagline">Tagline</label><input id="settingsTagline" class="input" value="${esc(settings.tagline)}" placeholder="Taza banao, garam serve karo" maxlength="120"></div>
              <div class="field full-width"><label for="settingsAddress">Address</label><textarea id="settingsAddress" class="textarea" placeholder="Dukaan, area, sheher" maxlength="250">${esc(settings.address)}</textarea></div>
              <div class="field"><label for="settingsUpi">UPI id (online payment ke liye)</label><input id="settingsUpi" class="input" value="${esc(settings.upiId || '')}" placeholder="dukaan@upi" maxlength="60"><span class="field-hint">Customer Online chune to yeh UPI QR dikhega. Baad mein asli UPI id daal do.</span></div>
            <div class="field"><label for="settingsUpiQr">UPI QR photo (optional)</label><input id="settingsUpiQr" class="input" type="file" accept="image/*"><span class="field-hint">Dukaan ka UPI QR photo chuno. Online order par yahi dikhega. UPI id bhi set ho to QR ke neeche id likhi aayegi.</span><div id="upiQrPreview" class="upi-qr-preview">${settings.upiQr ? `<img src="${settings.upiQr}" alt="UPI QR"><button type="button" class="text-button" data-action="clear-upi-qr">QR hatao</button>` : ''}</div></div>
            <div class="field"><label for="settingsPhone">Phone number</label><input id="settingsPhone" class="input" type="tel" value="${esc(settings.phone)}" placeholder="Dukaan ka number" maxlength="40"></div>
              <div class="field"><label for="settingsGstin">GSTIN <span style="font-weight:400">(optional)</span></label><input id="settingsGstin" class="input" value="${esc(settings.gstin)}" placeholder="Khali chhod do" maxlength="40"></div>
              <div class="field full-width"><label for="settingsFooter">Parchi ke neeche ki line</label><input id="settingsFooter" class="input" value="${esc(settings.receiptFooter)}" maxlength="150"></div>
            </div>
            <div class="settings-save-row"><button class="btn btn-primary" type="submit">${icon('check', 15)} Detail save karo</button></div>
          </form>
        </section>
        <section class="card settings-card">
          <div class="section-header"><div class="settings-card-title">${icon('printer', 20)}<div><h2 class="section-title">Bill aur printing</h2><p class="section-subtitle">Printer ki chaurai aur bill ki setting chuno.</p></div></div></div>
          <form id="billingSettingsForm" class="settings-form">
            <div class="field"><label>Paper width</label><div class="printer-width-options">
              <div class="printer-width-option"><input id="width80" type="radio" name="printerWidth" value="80"${settings.printerWidth === '80' ? ' checked' : ''}><label class="printer-width-label" for="width80">${icon('printer', 19)}<div><strong>80 mm</strong><span>Normal thermal bill</span></div></label></div>
              <div class="printer-width-option"><input id="width58" type="radio" name="printerWidth" value="58"${settings.printerWidth === '58' ? ' checked' : ''}><label class="printer-width-label" for="width58">${icon('receipt', 19)}<div><strong>58 mm</strong><span>Chhota thermal bill</span></div></label></div>
            </div></div>
            <div class="form-grid">
              <div class="field"><label for="settingsTax">GST / tax percent</label><div class="input-with-suffix"><input id="settingsTax" class="input" type="number" min="0" max="100" step="0.01" inputmode="decimal" value="${settings.taxPercent}"><span class="input-suffix">%</span></div><span class="field-hint">Rate mein tax pehle se hai to 0 rakho. Warna chhoot ke baad yeh tax judega.</span></div>
              <div class="field"><label for="settingsReceiptTextSize">Parchi ka text size</label><select id="settingsReceiptTextSize" class="select"><option value="compact"${settings.receiptFontSize === 'compact' ? ' selected' : ''}>Chhota — zyada aata hai</option><option value="normal"${settings.receiptFontSize === 'normal' ? ' selected' : ''}>Normal — sahi hai</option><option value="large"${settings.receiptFontSize === 'large' ? ' selected' : ''}>Bada — aasani se padho</option></select><span class="field-hint">Print chhota lage to Bada chuno.</span></div>
            </div>
            <div>
              <div class="setting-row"><div class="setting-row-label"><strong>Parchi apne aap print karo</strong><span>Order pakka hone par chuna hua print turant chalu karo.</span></div><label class="switch"><input id="settingsAutoPrint" type="checkbox"${settings.autoPrintKitchen ? ' checked' : ''}><span class="switch-track"></span></label></div>
              <div class="setting-row"><div class="setting-row-label"><strong>Kitchen parchi par rate dikhao</strong><span>Usually off — kitchen slips only need items, quantities, and notes.</span></div><label class="switch"><input id="settingsKitchenPrices" type="checkbox"${settings.kitchenShowPrices ? ' checked' : ''}><span class="switch-track"></span></label></div>
              <div class="setting-row"><div class="setting-row-label"><strong>Print “Rs.” instead of “₹”</strong><span>Use this if your thermal printer does not print the rupee symbol correctly.</span></div><label class="switch"><input id="settingsReceiptUseRs" type="checkbox"${settings.receiptUseRs ? ' checked' : ''}><span class="switch-track"></span></label></div>
              <div class="setting-row"><div class="setting-row-label"><strong>Mobile: seedha sahi size ki PDF</strong><span>A4 se bachne ke liye. Direct printer connected ho to direct print hi use hogi.</span></div><label class="switch"><input id="settingsMobilePdfPrint" type="checkbox"${settings.mobilePdfPrint ? ' checked' : ''}><span class="switch-track"></span></label></div>
            </div>
            <div class="notice">${icon('info', 16)}<span>Start with the exact-size PDF on Android. In your PDF viewer, choose the thermal printer, match the roll width, and use Actual size / 100% if offered. If the printer only offers A4, check its Android print service or use a compatible direct route.</span></div>
            <div class="receipt-preview-actions"><button type="button" class="btn btn-secondary" data-action="preview-receipt" data-id="sample" data-type="kitchen">${icon('printer', 15)} Preview kitchen parchi</button><button type="button" class="btn btn-secondary" data-action="preview-receipt" data-id="sample" data-type="bill">${icon('receipt', 15)} Preview customer bill</button></div>
            <div class="settings-save-row"><button class="btn btn-primary" type="submit">${icon('check', 15)} Save billing settings</button></div>
          </form>
        </section>
      </div>
      <div class="settings-stack">
        <section class="card settings-card">
          <div class="section-header"><div class="settings-card-title">${icon('printer', 20)}<div><h2 class="section-title">Direct thermal printer</h2><p class="section-subtitle">A4 ke bina seedha 58/80mm parchi aur bill.</p></div></div></div>
          <div id="directPrinterStatus">${directPrinterStatusHtml(printerStatus)}</div>
          ${serial || usb || ble ? `<div class="direct-printer-buttons">
            ${serial ? `<button class="btn btn-secondary" data-action="connect-direct-serial">${icon('printer', 16)} USB / Bluetooth serial</button>` : ''}
            ${usb ? `<button class="btn btn-secondary" data-action="connect-direct-usb">${icon('box', 16)} USB printer</button>` : ''}
            ${ble ? `<button class="btn btn-secondary" data-action="connect-direct-ble">${icon('sparkles', 16)} BLE printer</button>` : ''}
          </div>` : ''}
          ${serial ? `<div class="field" style="margin-top:13px"><label for="directBaudRate">Serial printer speed</label><select id="directBaudRate" class="select" data-change="direct-baud-rate">${[9600, 19200, 38400, 57600, 115200].map(rate => `<option value="${rate}"${Number(settings.directBaudRate) === rate ? ' selected' : ''}>${rate} baud</option>`).join('')}</select></div>` : ''}
          <div class="direct-printer-actions">
            <button class="btn btn-secondary btn-sm" data-action="open-sample-pdf">${icon('file', 15)} Open exact ${settings.printerWidth}mm PDF</button>
            ${printerStatus.connected ? `<button class="btn btn-primary btn-sm" data-action="test-direct-print">${icon('printer', 15)} Test direct print</button><button class="text-button" data-action="disconnect-direct-printer">Disconnect</button>` : ''}
          </div>
          ${serial ? `<div class="notice" style="margin-top:13px">${icon('info', 16)}<span>For a Bluetooth serial printer, pair it in your phone's Bluetooth settings first. Then try the serial option here. A printer that pairs may still need another print route.</span></div>` : ''}
        </section>
        <section class="card settings-card">
          <div class="section-header"><div class="settings-card-title">${icon('database', 20)}<div><h2 class="section-title">Data aur backup</h2><p class="section-subtitle">Your records stay on this device.</p></div></div></div>
          <div class="notice notice-amber">${icon('alert', 17)}<div><strong>Local device storage</strong><br>Orders and reports are saved in this browser on this device. They do not automatically sync to another phone. Download a JSON backup at the end of each day and before clearing browser data or moving to a new website address.</div></div>
          <div class="backup-actions">
            <button class="btn btn-secondary" data-action="export-backup">${icon('download', 16)} Download backup</button>
            <button class="btn btn-secondary" data-action="import-backup">${icon('upload', 16)} Restore backup</button>
            <button class="btn btn-secondary" data-action="export-all-orders">${icon('file', 16)} All orders CSV</button>
            <button class="btn btn-secondary" data-action="print-test">${icon('printer', 16)} Test printer</button>
          </div>
          <div class="backup-meta">${icon('clock', 14)} Last saved ${lastSavedAt ? relativeTime(lastSavedAt).toLowerCase() : '—'}</div>
        </section>
        <section class="card settings-card">
          <div class="section-header"><div class="settings-card-title">${icon('sparkles', 20)}<div><h2 class="section-title">A simple daily routine</h2><p class="section-subtitle">No more copying every total by hand.</p></div></div></div>
          <div class="help-steps">
            <div class="help-step"><span class="help-step-number">1</span><div><strong>Take the order</strong><p>Tap products, add a table or customer name, and confirm the order.</p></div></div>
            <div class="help-step"><span class="help-step-number">2</span><div><strong>Print & prepare</strong><p>Print the kitchen parchi. Mark the order ready, then delivered when handed over.</p></div></div>
            <div class="help-step"><span class="help-step-number">3</span><div><strong>Close the day</strong><p>Open Sales & reports → Today and press Din band karo to save and print the total.</p></div></div>
          </div>
        </section>
        <section class="card settings-card install-card">
          <div class="settings-card-title">${icon('phone', 20)}<h2 class="section-title" style="margin-left:9px">Use it like an app</h2></div>
          <p class="section-subtitle">Add Counter to your phone's home screen for quick, full-screen access. The billing app can reopen offline after its first visit.</p>
          <button class="btn btn-primary" data-action="install-app">${icon('plus', 16)} Add to home screen</button>
          <p class="install-help">On Android Chrome: browser menu ⋮ → Add to Home screen / Install app. Your orders still stay safely on this device.</p>
        </section>
      </div>
    </div>`;
  }

  function saveCafeSettings() {
    const cafeName = document.getElementById('settingsCafeName').value.trim();
    if (!cafeName) return toast('Please enter your cafe name.', 'error');
    state.settings.cafeName = cafeName.slice(0, 80);
    state.settings.tagline = document.getElementById('settingsTagline').value.trim().slice(0, 120);
    state.settings.address = document.getElementById('settingsAddress').value.trim().slice(0, 250);
    state.settings.phone = document.getElementById('settingsPhone').value.trim().slice(0, 40);
    state.settings.gstin = document.getElementById('settingsGstin').value.trim().slice(0, 40);
    state.settings.receiptFooter = document.getElementById('settingsFooter').value.trim().slice(0, 150);
    saveState();
    renderAll();
    toast('Dukaan ki detail save ho gayi. Nayi parchi par yeh aayega.', 'success');
  }

  function saveBillingSettings() {
    const width = document.querySelector('input[name="printerWidth"]:checked')?.value || '80';
    const tax = Number(document.getElementById('settingsTax').value);
    if (!Number.isFinite(tax) || tax < 0 || tax > 100) return toast('Tax 0 se 100 ke beech rakho.', 'error');
    state.settings.printerWidth = width === '58' ? '58' : '80';
    state.settings.taxPercent = roundMoney(tax);
    const upiField = document.getElementById('settingsUpi');
    if (upiField) state.settings.upiId = upiField.value.trim().slice(0, 60);
    state.settings.autoPrintKitchen = document.getElementById('settingsAutoPrint').checked;
    state.settings.kitchenShowPrices = document.getElementById('settingsKitchenPrices').checked;
    state.settings.receiptFontSize = document.getElementById('settingsReceiptTextSize').value;
    state.settings.receiptUseRs = document.getElementById('settingsReceiptUseRs').checked;
    state.settings.mobilePdfPrint = document.getElementById('settingsMobilePdfPrint').checked;
    ui.printAfterSave = state.settings.autoPrintKitchen;
    ui.receiptPreviewWidth = state.settings.printerWidth;
    saveState();
    renderAll();
    toast('Bill aur printer ki setting save ho gayi.', 'success');
  }

  /* Generic modal helpers */
  function showModal(content, size = '') {
    const root = document.getElementById('modalRoot');
    root.innerHTML = `<div class="modal-backdrop"><section class="modal ${size}" role="dialog" aria-modal="true">${content}</section></div>`;
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    document.getElementById('modalRoot').innerHTML = '';
    document.body.classList.remove('modal-open');
    modalConfirmCallback = null;
  }

  function confirmDialog({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false, extraHtml = '', onConfirm }) {
    modalConfirmCallback = onConfirm;
    showModal(`
      <div class="modal-header"><div><h2>${esc(title)}</h2></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body">
        <div class="confirm-icon${danger ? ' danger' : ''}">${icon(danger ? 'alert' : 'info', 23)}</div>
        <div class="confirm-copy">${message}</div>
        ${extraHtml}
      </div>
      <div class="modal-footer"><button class="btn btn-secondary" data-action="close-modal">${esc(cancelLabel)}</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-action="confirm-modal">${esc(confirmLabel)}</button></div>`);
  }

  function toast(message, type = 'success') {
    const id = `toast-${++toastCounter}`;
    const iconName = type === 'error' ? 'alert' : type === 'info' ? 'info' : 'checkCircle';
    const element = document.createElement('div');
    element.className = `toast ${type}`;
    element.id = id;
    element.innerHTML = `${icon(iconName, 18)}<span>${esc(message)}</span>`;
    document.getElementById('toastRoot').appendChild(element);
    setTimeout(() => {
      element.classList.add('removing');
      setTimeout(() => element.remove(), 220);
    }, type === 'error' ? 4500 : 3200);
  }

  /* Order confirmation and order details */
  function placeOrder() {
    const items = draftItemsDetailed();
    if (!items.length) return toast('Pehle koi item to daalo.', 'error');
    const invalidItem = items.find(item => !item.product.available);
    if (invalidItem) return toast(`${invalidItem.product.name} ab available nahi hai. Pehle use order se hatao.`, 'error');
    const today = todayKey();
    if (isDayClosed(today)) {
      confirmDialog({
        title: 'Aaj ka counter band hai',
        message: 'Aaj naya order lene ke liye din dobara kholna padega. Pehle ka closing record history mein rahega.',
        confirmLabel: 'Din kholo aur order pakka karo',
        onConfirm: () => {
          reopenDayRecord(today);
          createConfirmedOrder();
        }
      });
      return;
    }
    createConfirmedOrder();
  }

  function reopenDayRecord(key) {
    const day = getDayRecord(key, true);
    day.closedAt = null;
    day.reopenedAt = new Date().toISOString();
    saveState();
  }

  function createConfirmedOrder() {
    if (ui.savingOrder) return;
    const items = draftItemsDetailed();
    if (!items.length) return;
    ui.savingOrder = true;
    setTimeout(() => { ui.savingOrder = false; }, 1500);
    const today = todayKey();
    const day = getDayRecord(today, true);
    const totals = draftTotals();
    const number = Math.max(day.nextOrderNumber || 1, ...ordersForDay(today).map(order => order.number + 1), 1);
    const order = {
      id: uid('order'),
      number,
      invoiceNo: `INV-${today.replace(/-/g, '')}-${String(number).padStart(3, '0')}`,
      dayKey: today,
      createdAt: new Date().toISOString(),
      readyAt: null,
      deliveredAt: null,
      cancelledAt: null,
      cancelReason: '',
      orderType: state.draft.orderType,
      tableNo: state.draft.tableNo.trim(),
      customerName: state.draft.customerName.trim(),
      note: state.draft.note.trim(),
      paymentMethod: state.draft.payMode === 'online' ? 'upi' : 'cash',
      payMode: state.draft.payMode === 'online' ? 'online' : 'offline',
      code: orderCode(),
      source: PANEL === 'customer' ? 'customer-qr' : 'admin',
      status: 'preparing',
      items: items.map(({ product, qty }) => ({
        productId: product.id,
        name: product.name,
        price: product.price,
        qty,
        icon: product.icon,
        category: product.category
      })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      taxRate: totals.taxRate,
      tax: totals.tax,
      total: totals.total
    };
    state.orders.push(order);
    day.nextOrderNumber = number + 1;
    state.draft = defaultDraft();
    ui.extrasOpen = false;
    ui.cartOpen = false;
    document.body.classList.remove('cart-is-open');
    saveState();
    renderAll();
    showOrderSuccess(order);
    if (SYNC && order.source === 'customer-qr') {
      SYNC.insertOrder({
        code: order.code,
        items: order.items.map(item => ({ productId: item.productId, name: item.name, price: item.price, qty: item.qty })),
        total: order.total,
        pay_mode: order.payMode,
        status: 'new'
      }).catch(error => console.warn('order sync failed', error.message));
    }
    toast(PANEL === 'customer' ? `Order ${order.code} taiyar hai - counter par QR dikhao.` : `Order ${invoiceOrderNumber(order.number)} pakka ho gaya - kitchen mein chala gaya.`, 'success');
    if (ui.printAfterSave && PANEL !== 'customer') printOrder(order.id, 'kitchen');
  }

  function showOrderSuccess(order) {
    if (PANEL === 'customer') return showCustomerOrderSuccess(order);
    const location = order.tableNo ? `Table ${order.tableNo}` : order.customerName || 'Seedha aaya customer';
    showModal(`
      <div class="modal-header"><div><h2>Order confirmed</h2><p>Your kitchen order is saved and ready to prepare.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body">
        <div class="success-content">
          <div class="success-icon">${icon('check', 32)}</div>
          <h3>${invoiceOrderNumber(order.number)} is in the kitchen</h3>
          <p>Give the parchi to your workers. Mark this order ready, then delivered after handing it to the customer.</p>
          <div class="success-order-summary"><div><span>${orderTypeLabel(order.orderType)} · ${esc(location)}</span><strong>${orderItemCount(order)} item${orderItemCount(order) === 1 ? '' : 's'} · ${paymentLabel(order.paymentMethod)}</strong></div><div style="text-align:right"><span>To collect on delivery</span><strong>${money(order.total)}</strong></div></div>
          <div class="success-print-actions">
            <button class="btn btn-primary" data-action="print-order" data-id="${esc(order.id)}" data-type="kitchen">${icon('printer', 16)} Parchi print karo</button>
            <button class="btn btn-secondary" data-action="print-order" data-id="${esc(order.id)}" data-type="bill">${icon('receipt', 16)} Print customer bill</button>
          </div>
          <div class="success-print-actions">
            <button class="btn btn-secondary btn-sm" data-action="download-thermal-pdf" data-id="${esc(order.id)}" data-type="kitchen">${icon('download', 15)} Download ${state.settings.printerWidth} mm parchi PDF</button>
            <button class="btn btn-secondary btn-sm" data-action="download-thermal-pdf" data-id="${esc(order.id)}" data-type="bill">${icon('download', 15)} Download ${state.settings.printerWidth} mm bill PDF</button>
          </div>
          <div class="success-print-actions">
            <button class="btn btn-whatsapp" data-action="share-whatsapp" data-id="${esc(order.id)}" data-type="kitchen">${whatsappIcon(15)} Share parchi</button>
            <button class="btn btn-whatsapp" data-action="share-whatsapp" data-id="${esc(order.id)}" data-type="bill">${whatsappIcon(15)} Share bill</button>
          </div>
          <p class="share-hint">Printer nahi hai? WhatsApp par PDF bhej dein - kitchen ko parchi, customer ko bill.</p>
          <div style="text-align:center;margin-top:11px"><button class="text-button" data-action="preview-receipt" data-id="${esc(order.id)}" data-type="bill">${icon('file', 14)} Preview receipt layouts</button></div>
        </div>
      </div>
      <div class="modal-footer"><button class="btn btn-secondary" data-action="view-order" data-id="${esc(order.id)}">Order dekho</button><button class="btn btn-primary" data-action="close-modal">Keep taking orders ${icon('arrowRight', 15)}</button></div>`);
  }

  const SYNC = window.Sync || null;
  let syncPoll = null;

  function remoteToOrder(row, number) {
    const items = Array.isArray(row.items) ? row.items : [];
    const dayKey = String(row.created_at || new Date().toISOString()).slice(0, 10);
    return {
      id: row.id,
      number: number,
      invoiceNo: `INV-${dayKey.replace(/-/g, '')}-${String(number).padStart(3, '0')}`,
      dayKey,
      createdAt: row.created_at || new Date().toISOString(),
      readyAt: row.ready_at || null,
      deliveredAt: row.delivered_at || null,
      cancelledAt: row.status === 'cancelled' ? row.created_at : null,
      cancelReason: '',
      orderType: 'takeaway',
      tableNo: '',
      customerName: row.customer_name || '',
      note: row.note || '',
      paymentMethod: row.pay_mode === 'online' ? 'upi' : 'cash',
      payMode: row.pay_mode === 'online' ? 'online' : 'offline',
      code: row.code,
      source: 'backend',
      status: row.status === 'new' ? 'preparing' : (row.status || 'preparing'),
      items: items.map(item => ({
        productId: item.productId || item.product_id || '',
        name: item.name || 'Item',
        price: Number(item.price) || 0,
        qty: Number(item.qty) || 1,
        icon: '🥟',
        category: ''
      })),
      subtotal: Number(row.total) || 0,
      discount: 0,
      taxRate: 0,
      tax: 0,
      total: Number(row.total) || 0
    };
  }

  async function pullRemoteOrders() {
    if (!SYNC || !SYNC.signedIn()) return;
    try {
      const rows = await SYNC.orders(100);
      if (!Array.isArray(rows) || !rows.length) return;
      let changed = false;
      let nextNumber = Math.max(1, ...state.orders.map(order => order.number + 1));
      rows.forEach(row => {
        const existing = state.orders.find(order => order.id === row.id);
        if (existing) {
          const mapped = row.status === 'new' ? 'preparing' : row.status;
          if (mapped && existing.status !== mapped && !isDayClosed(existing.dayKey)) {
            existing.status = mapped;
            existing.deliveredAt = row.delivered_at || existing.deliveredAt;
            existing.readyAt = row.ready_at || existing.readyAt;
            changed = true;
          }
          return;
        }
        state.orders.push(remoteToOrder(row, nextNumber++));
        changed = true;
      });
      if (changed) { saveState(); renderAll(); }
    } catch (error) { console.warn('sync pull failed', error.message); }
  }

  function startSyncPoll() {
    if (!SYNC || syncPoll) return;
    pullRemoteOrders();
    syncPoll = setInterval(pullRemoteOrders, 10000);
  }

  async function pushStatus(order) {
    if (!SYNC || !SYNC.signedIn() || !order || !order.id) return;
    try {
      const patch = { status: order.status === 'preparing' ? 'preparing' : order.status };
      if (order.readyAt) patch.ready_at = order.readyAt;
      if (order.deliveredAt) patch.delivered_at = order.deliveredAt;
      if (order.acceptedAt) patch.accepted_at = order.acceptedAt;
      await SYNC.patchOrder(order.id, patch);
    } catch (error) { console.warn('sync status failed', error.message); }
  }

  async function loadRemoteBasics() {
    if (!SYNC) return;
    try {
      const [menu, settingsRows] = await Promise.all([SYNC.menu(), SYNC.settings()]);
      if (Array.isArray(menu) && menu.length) {
        state.products = menu.map(item => ({
          id: item.id,
          name: item.name,
          price: Number(item.price) || 0,
          category: item.category || '',
          icon: item.icon || '🥟',
          available: item.available !== false,
          createdAt: item.updated_at || new Date().toISOString()
        }));
      }
      const row = Array.isArray(settingsRows) ? settingsRows[0] : null;
      if (row) {
        state.settings.cafeName = row.cafe_name || state.settings.cafeName;
        state.settings.address = row.address || state.settings.address;
        state.settings.phone = row.phone || state.settings.phone;
        state.settings.whatsapp = row.whatsapp || state.settings.whatsapp;
        state.settings.upiId = row.upi_id || state.settings.upiId;
        state.settings.upiQr = row.upi_qr || state.settings.upiQr;
      }
      saveState();
      renderAll();
    } catch (error) { console.warn('sync load failed', error.message); }
  }

  function openAdminLogin() {
    showModal(`
      <div class="modal-header"><div><h2>Dukaan login</h2><p>Sirf dukaan wale ke liye. Ek baar login, phir yaad rahega.</p></div></div>
      <div class="modal-body">
        <div class="field"><label for="adminEmail">Email</label><input id="adminEmail" class="input" type="email" value="aarohi@rahulmaida.com" autocomplete="username"></div>
        <div class="field"><label for="adminPass">Password</label><input id="adminPass" class="input" type="password" autocomplete="current-password"></div>
        <div id="adminLoginMsg" class="field-hint"></div>
      </div>
      <div class="modal-footer"><button class="btn btn-primary" data-action="admin-login">Login</button></div>`);
  }

  async function doAdminLogin() {
    const email = document.getElementById('adminEmail')?.value.trim();
    const password = document.getElementById('adminPass')?.value || '';
    const msg = document.getElementById('adminLoginMsg');
    if (!SYNC) { if (msg) msg.textContent = 'Sync module load nahi hua.'; return; }
    try {
      if (msg) msg.textContent = 'Login ho raha hai...';
      await SYNC.signIn(email, password);
      closeModal();
      toast('Login ho gaya. Dukaan ka data aa raha hai.', 'success');
      await loadRemoteBasics();
      startSyncPoll();
    } catch (error) {
      if (msg) msg.textContent = error.message;
    }
  }

  function orderCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function orderPayload(order) {
    const items = order.items.map(item => `${item.productId}x${item.qty}`).join(',');
    return `AAROHI|1|${order.code}|${order.payMode}|${Math.round(order.total)}|${items}`;
  }

  function qrImage(data, size = 260) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=6&data=${encodeURIComponent(data)}`;
  }

  function upiLink(order) {
    const upi = String(state.settings.upiId || '').trim();
    if (!upi) return '';
    const params = new URLSearchParams({
      pa: upi,
      pn: state.settings.cafeName || 'Aarohi Momos Cafe',
      am: String(Math.round(order.total)),
      cu: 'INR',
      tn: `Order ${order.code}`
    });
    return `upi://pay?${params.toString()}`;
  }

  function showCustomerOrderSuccess(order) {
    const payload = orderPayload(order);
    const online = order.payMode === 'online';
    const upi = online ? upiLink(order) : '';
    showModal(`
      <div class="modal-header"><div><h2>Order taiyar hai</h2><p>Code <strong>${esc(order.code)}</strong> · ${online ? 'Online payment' : 'Counter par paisa'}</p></div><button class="modal-close" data-action="close-modal" aria-label="Band karo">${icon('x', 18)}</button></div>
      <div class="modal-body">
        <div class="customer-qr">
          ${online ? (state.settings.upiQr
            ? `<div class="qr-block"><div class="qr-title">Pehle paisa - UPI se</div><img class="qr-img" alt="UPI payment QR" src="${state.settings.upiQr}"><div class="qr-sub">${money(order.total)}${state.settings.upiId ? ` · ${esc(state.settings.upiId)}` : ''}</div></div>`
            : upi
              ? `<div class="qr-block"><div class="qr-title">Pehle paisa - UPI se</div><img class="qr-img" alt="UPI payment QR" src="${qrImage(upi, 240)}"><div class="qr-sub">${money(order.total)} · ${esc(state.settings.upiId)}</div></div>`
              : `<div class="qr-block qr-missing"><div class="qr-title">UPI set nahi hai</div><p>Dukaan ko admin settings mein UPI id ya UPI QR lagana hai. Tab tak counter par paisa de do.</p></div>`) : ''}
          <div class="qr-block">
            <div class="qr-title">${online ? 'Phir yeh order QR counter par dikhao' : 'Yeh order QR counter par dikhao'}</div>
            <img class="qr-img" alt="Order QR" src="${qrImage(payload, 260)}">
            <div class="qr-sub">Code: <strong>${esc(order.code)}</strong> · ${money(order.total)}</div>
          </div>
        </div>
        <div class="qr-items">${order.items.map(item => `<div class="qr-item"><span>${item.qty} × ${esc(item.name)}</span><strong>${money(item.price * item.qty)}</strong></div>`).join('')}<div class="qr-item qr-total"><span>Total</span><strong>${money(order.total)}</strong></div></div>
        <div class="notice" style="margin-top:12px">${icon('info', 15)}<span>Dukaan wale is QR ko scan karke order apne app mein le lenge. ${online ? 'Paisa UPI se dukaan ko chala jayega.' : 'Paisa counter par dena hai.'} Pickup - takriban 5 minute.</span></div>
      </div>
      <div class="modal-footer"><button class="btn btn-primary" data-action="close-modal">Naya order lo ${icon('arrowRight', 15)}</button></div>`);
  }

  function orderDetailHtml(order) {
    const canEdit = !isDayClosed(order.dayKey);
    const canEditPayment = !isDayClosed(order.dayKey) && order.status !== 'cancelled';
    return `
      <div class="detail-order-top"><div><div class="detail-order-number">${invoiceOrderNumber(order.number)}</div><div class="table-secondary">${esc(order.invoiceNo)}</div></div>${statusChip(order.status)}</div>
      <div class="detail-meta-grid">
        <div class="detail-meta-box"><span>Order type</span><strong>${orderTypeLabel(order.orderType)}</strong></div>
        <div class="detail-meta-box"><span>Table / customer</span><strong>${order.tableNo ? `Table ${esc(order.tableNo)}` : order.customerName ? esc(order.customerName) : 'Seedha aaya'}</strong></div>
        <div class="detail-meta-box"><span>Created</span><strong>${formatDateTime(order.createdAt)}</strong></div>
      </div>
      <div class="detail-items">${order.items.map(item => `<div class="detail-item"><span class="detail-item-name">${esc(item.name)}</span><span class="detail-item-qty">${item.qty} × ${money(item.price)}</span><span class="detail-item-total">${money(item.price * item.qty)}</span></div>`).join('')}</div>
      <div class="detail-totals">
        <div class="total-row"><span>Subtotal</span><strong>${money(order.subtotal)}</strong></div>
        ${order.discount ? `<div class="total-row"><span>Chhoot</span><strong>− ${money(order.discount)}</strong></div>` : ''}
        ${order.taxRate ? `<div class="total-row"><span>GST / tax (${order.taxRate}%)</span><strong>${money(order.tax)}</strong></div>` : ''}
        <div class="total-row grand-total"><span>Total</span><strong>${money(order.total)}</strong></div>
        <div class="total-row" style="margin-top:10px"><span>${order.status === 'delivered' ? 'Paisa diya' : order.status === 'cancelled' ? 'Paisa' : 'Lena hai'}</span><strong>${paymentLabel(order.paymentMethod)}</strong></div>
      </div>
      ${canEditPayment ? `<div class="payment-section" style="margin-top:16px"><span class="field-label">${order.status === 'delivered' ? 'Payment received by — correct if needed' : 'Dete waqt paisa'}</span><div class="payment-options">${paymentOptionsHtml(order.paymentMethod, 'change-order-payment', order.id)}</div></div>` : ''}
      ${order.note ? `<div class="notice notice-amber" style="margin-top:16px">${icon('note', 16)}<div><strong>Kitchen note</strong><br>${esc(order.note)}</div></div>` : ''}
      ${order.status === 'cancelled' && order.cancelReason ? `<div class="notice notice-red" style="margin-top:16px">${icon('info', 16)}<div><strong>Cancellation reason</strong><br>${esc(order.cancelReason)}</div></div>` : ''}
      <div class="detail-timeline">
        <span class="timeline-chip">${icon('clock', 12)} Confirmed ${formatTime(order.createdAt)}</span>
        ${order.readyAt ? `<span class="timeline-chip">${icon('check', 12)} Ready ${formatTime(order.readyAt)}</span>` : ''}
        ${order.deliveredAt ? `<span class="timeline-chip">${icon('checkCircle', 12)} Delivered ${formatTime(order.deliveredAt)}</span>` : ''}
        ${order.cancelledAt ? `<span class="timeline-chip">${icon('x', 12)} Cancelled ${formatTime(order.cancelledAt)}</span>` : ''}
      </div>
      <div class="share-actions"><button class="btn btn-whatsapp btn-sm" data-action="share-whatsapp" data-id="${esc(order.id)}" data-type="kitchen">${whatsappIcon(14)} Share parchi</button><button class="btn btn-whatsapp btn-sm" data-action="share-whatsapp" data-id="${esc(order.id)}" data-type="bill">${whatsappIcon(14)} Share bill</button></div>
      <div style="display:flex;justify-content:center;margin-top:12px"><button class="text-button" data-action="preview-receipt" data-id="${esc(order.id)}" data-type="bill">${icon('file', 14)} Preview bill / parchi layout</button></div>
      ${!canEdit ? `<div class="notice" style="margin-top:16px">${icon('lock', 15)}<span>This business day is closed. The order can be reprinted, but its record is locked.</span></div>` : ''}`;
  }

  function openOrderDetail(id) {
    const order = getOrder(id);
    if (!order) return toast('This order could not be found.', 'error');
    const canEdit = !isDayClosed(order.dayKey) && isActiveOrder(order);
    let actions = `<button class="btn btn-secondary" data-action="print-order" data-id="${esc(order.id)}" data-type="kitchen">${icon('printer', 15)} Parchi</button><button class="btn btn-secondary" data-action="print-order" data-id="${esc(order.id)}" data-type="bill">${icon('receipt', 15)} Bill</button>`;
    if (canEdit) {
      if (order.status === 'preparing') actions += `<button class="btn btn-primary" data-action="ready-order" data-id="${esc(order.id)}">Ready ho gaya</button>`;
      if (order.status === 'ready') actions += `<button class="btn btn-green" data-action="deliver-order" data-id="${esc(order.id)}">${icon('check', 15)} De diya</button>`;
      actions += `<button class="btn btn-danger-soft" data-action="cancel-order" data-id="${esc(order.id)}">Cancel</button>`;
    }
    showModal(`
      <div class="modal-header"><div><h2>Order details</h2><p>${shortDate(order.dayKey)} · ${orderTypeLabel(order.orderType)}</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body">${orderDetailHtml(order)}</div>
      <div class="modal-footer">${actions}</div>`, 'wide');
  }

  let pendingImport = null;
  let scanStream = null;

  function openImportModal() {
    pendingImport = null;
    showModal(`
      <div class="modal-header"><div><h2>Order lo</h2><p>Customer ka order QR scan karo, ya code type karo.</p></div><button class="modal-close" data-action="close-modal" aria-label="Band karo">${icon('x', 18)}</button></div>
      <div class="modal-body">
        <div class="notice">${icon('info', 16)}<span>Server nahi hai. Customer ka order sirf QR se aata hai - scan karke apne app mein lo.</span></div>
        <div id="scanBox" class="scan-box"><div class="scan-hint">Camera se QR scan karo</div><video id="scanVideo" playsinline muted></video></div>
        <div class="import-actions"><button class="btn btn-primary" data-action="start-scan">${icon('search', 16)} Camera se scan karo</button></div>
        <div class="field" style="margin-top:14px"><label for="importCode">Ya code type karo</label><input id="importCode" class="input" placeholder="jaise K7Q2M9" maxlength="120"><span class="field-hint">Customer ke screen par jo code likha hai.</span></div>
        <div id="importPreview"></div>
      </div>
      <div class="modal-footer"><button class="btn btn-secondary" data-action="close-modal">Band karo</button><button class="btn btn-primary" id="importLookup" data-action="import-lookup">Order dhundo</button></div>`);
    const input = document.getElementById('importCode');
    if (input) input.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); lookupImport(input.value); } });
  }

  function parsePayload(text) {
    const raw = String(text || '').trim();
    if (!raw) return null;
    if (raw.startsWith('AAROHI|')) {
      const parts = raw.split('|');
      if (parts.length < 6) return null;
      return { code: parts[2], payMode: parts[3] === 'online' ? 'online' : 'offline', total: Number(parts[4]) || 0, items: parts[5] };
    }
    const code = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length >= 4) return { code, payMode: 'offline', total: 0, items: '' };
    return null;
  }

  function lookupImport(text) {
    const parsed = parsePayload(text);
    const box = document.getElementById('importPreview');
    if (!box) return;
    if (!parsed) { box.innerHTML = `<div class="notice notice-red">${icon('alert', 15)}<span>Yeh code samajh nahi aaya. Dobara check karo.</span></div>`; return; }
    const items = parsed.items
      ? parsed.items.split(',').map(part => {
        const [id, qty] = part.split('x');
        const product = getProduct(id);
        return { productId: id, name: product ? product.name : id, price: product ? product.price : 0, qty: Number(qty) || 1 };
      })
      : [];
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0) || parsed.total;
    pendingImport = { code: parsed.code, payMode: parsed.payMode, items, total };
    box.innerHTML = `<div class="import-card"><div class="import-head"><strong>Code ${esc(parsed.code)}</strong><span>${parsed.payMode === 'online' ? 'Online' : 'Offline'} · ${money(total)}</span></div>
      ${items.length ? items.map(item => `<div class="qr-item"><span>${item.qty} × ${esc(item.name)}</span><strong>${money(item.price * item.qty)}</strong></div>`).join('') : '<div class="qr-item"><span>Item detail QR mein nahi mila - total hi mila</span><strong>' + money(total) + '</strong></div>'}
      <div class="notice" style="margin-top:10px">${icon('checkCircle', 15)}<span>Yeh asli order lagta hai? Accept karne par kitchen board par chala jayega.</span></div></div>`;
    const btn = document.getElementById('importLookup');
    if (btn) { btn.textContent = 'Order accept karo'; btn.setAttribute('data-action', 'import-accept'); }
  }

  async function startQrScan() {
    const video = document.getElementById('scanVideo');
    if (!video) return;
    if (!('BarcodeDetector' in window)) {
      toast('Is browser mein camera scan nahi hai. Code type kar lo.', 'info');
      return;
    }
    try {
      scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      video.srcObject = scanStream;
      video.classList.add('live');
      await video.play();
      const detector = new BarcodeDetector({ formats: ['qr_code'] });
      const tick = async () => {
        if (!scanStream) return;
        try {
          const found = await detector.detect(video);
          if (found && found.length) {
            const value = found[0].rawValue;
            stopScan();
            const input = document.getElementById('importCode');
            if (input) input.value = value;
            lookupImport(value);
            return;
          }
        } catch (error) { /* keep scanning */ }
        setTimeout(tick, 400);
      };
      tick();
    } catch (error) {
      toast('Camera nahi khula. Code type kar lo.', 'error');
      stopScan();
    }
  }

  function stopScan() {
    if (scanStream) { scanStream.getTracks().forEach(track => track.stop()); scanStream = null; }
    const video = document.getElementById('scanVideo');
    if (video) { video.srcObject = null; video.classList.remove('live'); }
  }

  function acceptImportedOrder() {
    if (!pendingImport) return;
    const today = todayKey();
    const day = getDayRecord(today, true);
    const number = Math.max(day.nextOrderNumber || 1, ...ordersForDay(today).map(order => order.number + 1), 1);
    const items = pendingImport.items.length ? pendingImport.items : [];
    if (!items.length) return toast('Item detail ke bina order accept nahi hoga. QR dobara scan karo.', 'error');
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = roundMoney(subtotal * state.settings.taxPercent / 100);
    const order = {
      id: uid('order'),
      number,
      invoiceNo: `INV-${today.replace(/-/g, '')}-${String(number).padStart(3, '0')}`,
      dayKey: today,
      createdAt: new Date().toISOString(),
      readyAt: null, deliveredAt: null, cancelledAt: null, cancelReason: '',
      orderType: 'takeaway',
      tableNo: '',
      customerName: '',
      note: '',
      paymentMethod: pendingImport.payMode === 'online' ? 'upi' : 'cash',
      payMode: pendingImport.payMode,
      code: pendingImport.code,
      source: 'customer-qr',
      status: 'preparing',
      items: items.map(item => ({ productId: item.productId, name: item.name, price: item.price, qty: item.qty, icon: '🥟', category: '' })),
      subtotal, discount: 0, taxRate: state.settings.taxPercent, tax, total: roundMoney(subtotal + tax)
    };
    state.orders.push(order);
    day.nextOrderNumber = number + 1;
    saveState();
    pushStatus(order);
    stopScan();
    closeModal();
    renderAll();
    toast(`Order ${order.code} accept ho gaya - ${invoiceOrderNumber(order.number)}.`, 'success');
  }

  function markOrderReady(id) {
    const order = getOrder(id);
    if (!order || order.status !== 'preparing') return;
    if (isDayClosed(order.dayKey)) return toast('This day is closed. Reopen it before changing an order.', 'error');
    order.status = 'ready';
    order.readyAt = new Date().toISOString();
    saveState();
    renderAll();
    pushStatus(order);
    if (document.getElementById('modalRoot').children.length) openOrderDetail(id);
    toast(`${invoiceOrderNumber(order.number)} is ready to serve.`, 'success');
  }

  function markOrderDelivered(id) {
    const order = getOrder(id);
    if (!order || !isActiveOrder(order)) return;
    if (isDayClosed(order.dayKey)) return toast('This day is closed. Reopen it before changing an order.', 'error');
    order.status = 'delivered';
    order.deliveredAt = new Date().toISOString();
    saveState();
    pushStatus(order);
    renderAll();
    if (document.getElementById('modalRoot').children.length) openOrderDetail(id);
    toast(`${invoiceOrderNumber(order.number)} delivered · ${money(order.total)} added to ${order.dayKey === todayKey() ? "today's" : shortDate(order.dayKey)} sales.`, 'success');
  }

  function cancelOrder(id) {
    const order = getOrder(id);
    if (!order || !isActiveOrder(order)) return;
    if (isDayClosed(order.dayKey)) return toast('This day is closed. Reopen it before cancelling an order.', 'error');
    confirmDialog({
      title: `Cancel order ${invoiceOrderNumber(order.number)}?`,
      message: 'This order will stay in history as cancelled and will not be included in sales or payments.',
      confirmLabel: 'Order cancel karo',
      danger: true,
      extraHtml: `<div class="field" style="margin-top:15px"><label for="cancelReason">Reason <span style="font-weight:400">(optional)</span></label><textarea id="cancelReason" class="textarea" placeholder="Customer cancelled, item unavailable…" maxlength="300"></textarea></div>`,
      onConfirm: (values = {}) => {
        order.status = 'cancelled';
        order.cancelledAt = new Date().toISOString();
        order.cancelReason = String(values.cancelReason || '').trim().slice(0, 300);
        saveState();
        renderAll();
        toast(`${invoiceOrderNumber(order.number)} cancelled. It is excluded from sales.`, 'success');
      }
    });
  }

  /* Daily closing and day details */
  function daySummaryHeroHtml(summary) {
    return `<div class="summary-hero"><div><span>Total delivered sales</span><strong>${money(summary.sales)}</strong></div><div class="summary-hero-icon">${icon('wallet', 23)}</div></div>
      <div class="summary-mini-grid">
        <div class="summary-mini"><span>Delivered orders</span><strong>${summary.orderCount}</strong></div>
        <div class="summary-mini"><span>Items sold</span><strong>${summary.itemCount}</strong></div>
        <div class="summary-mini"><span>Average order</span><strong>${money(summary.averageOrder)}</strong></div>
      </div>`;
  }

  function openDayDetail(dateKey) {
    if (!isValidDateKey(dateKey)) return;
    const summary = summarizeDay(dateKey);
    const day = getDayRecord(dateKey);
    const closed = isDayClosed(dateKey);
    const closeButton = !closed ? `<button class="btn btn-primary" data-action="close-day" data-date="${dateKey}">${icon('lock', 15)} Din band karo</button>` : '';
    const reopenButton = closed ? `<button class="btn btn-secondary" data-action="reopen-day" data-date="${dateKey}">${icon('unlock', 15)} Reopen</button>` : '';
    showModal(`
      <div class="modal-header"><div><h2>${esc(prettyDate(dateKey))}</h2><p>${closed ? `Closed at ${formatTime(day.closedAt)}` : 'Business day is open'} · ${state.settings.cafeName}</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body">
        ${daySummaryHeroHtml(summary)}
        ${summary.activeCount ? `<div class="notice notice-amber" style="margin-top:14px">${icon('clock', 16)}<span>${summary.activeCount} active order${summary.activeCount === 1 ? '' : 's'} · ${money(activeOrderValue(dateKey))} not yet included in sales.</span></div>` : ''}
        <div style="margin-top:18px"><h3 class="section-title" style="font-size:13px">Payments received</h3>${paymentBreakdownHtml(summary.payments, summary.sales)}</div>
        <div class="report-breakdown-list" style="margin-top:15px">
          <div class="breakdown-row"><span>Item subtotal</span><strong>${money(summary.subtotal)}</strong></div>
          <div class="breakdown-row"><span>Chhoots</span><strong>${summary.discount ? `− ${money(summary.discount)}` : money(0)}</strong></div>
          <div class="breakdown-row"><span>GST / tax</span><strong>${money(summary.tax)}</strong></div>
          <div class="breakdown-row"><span>Cancelled orders</span><strong>${summary.cancelledCount}</strong></div>
        </div>
        ${summary.topProducts.length ? `<div class="day-modal-products"><h3 class="section-title" style="font-size:13px">Top products</h3>${topProductsHtml(summary.topProducts, 3)}</div>` : ''}
        ${day?.closureHistory?.length ? `<div class="notice" style="margin-top:15px">${icon('history', 15)}<span>This day has been closed ${day.closureHistory.length} time${day.closureHistory.length === 1 ? '' : 's'}. Previous closing records are kept in your backup.</span></div>` : ''}
      </div>
      <div class="modal-footer space-between">
        <div style="display:flex;gap:7px;flex-wrap:wrap"><button class="btn btn-secondary" data-action="print-day" data-date="${dateKey}">${icon('printer', 15)} Print summary</button><button class="btn btn-secondary" data-action="export-day" data-date="${dateKey}">${icon('download', 15)} CSV</button></div>
        <div style="display:flex;gap:7px;flex-wrap:wrap">${reopenButton}<button class="btn btn-secondary" data-action="view-day-orders" data-date="${dateKey}">Orders</button>${closeButton}</div>
      </div>`, 'wide');
  }

  function openCloseDayModal(dateKey = todayKey()) {
    if (!isValidDateKey(dateKey) || dateKey > todayKey()) return toast('A future business day cannot be closed yet.', 'error');
    const summary = summarizeDay(dateKey);
    const active = activeOrders(dateKey);
    if (isDayClosed(dateKey)) return openDayDetail(dateKey);
    if (active.length) {
      showModal(`
        <div class="modal-header"><div><h2>Finish active orders first</h2><p>A day can be closed only after every order is delivered or cancelled.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
        <div class="modal-body">
          <div class="confirm-icon danger">${icon('clock', 24)}</div>
          <div class="confirm-copy">There ${active.length === 1 ? 'is' : 'are'} <strong>${active.length} active order${active.length === 1 ? '' : 's'}</strong> worth ${money(activeOrderValue(dateKey))}. Deliver ${active.length === 1 ? 'it' : 'them'} after handover, or cancel any order that will not be served.</div>
          <div class="warning-order-list">${active.map(order => `<button class="chip chip-amber" style="border:0" data-action="view-order" data-id="${esc(order.id)}">${invoiceOrderNumber(order.number)} · ${statusLabel(order.status)}</button>`).join('')}</div>
        </div>
        <div class="modal-footer"><button class="btn btn-secondary" data-action="close-modal">Not now</button><button class="btn btn-primary" data-action="go-kitchen">${icon('utensils', 15)} Go to kitchen orders</button></div>`);
      return;
    }
    showModal(`
      <div class="modal-header"><div><h2>Close ${dateKey === todayKey() ? 'today\'s counter' : esc(prettyDate(dateKey))}</h2><p>Check the total below. Closing locks this day's order records.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body">
        ${daySummaryHeroHtml(summary)}
        <div style="margin-top:17px"><h3 class="section-title" style="font-size:13px">Payment check</h3>${paymentBreakdownHtml(summary.payments, summary.sales)}</div>
        <div class="notice notice-green" style="margin-top:16px">${icon('shield', 17)}<span><strong>Everything is ready.</strong> ${summary.orderCount} delivered order${summary.orderCount === 1 ? '' : 's'} will be saved in daily and monthly reports. Cancelled orders: ${summary.cancelledCount}.</span></div>
      </div>
      <div class="modal-footer"><button class="btn btn-secondary" data-action="close-modal">Keep counter open</button><button class="btn btn-primary" data-action="confirm-close-day" data-date="${dateKey}">${icon('lock', 15)} Din band karo & save total</button></div>`, 'wide');
  }

  function closeDay(dateKey) {
    if (isDayClosed(dateKey)) return;
    if (activeOrders(dateKey).length) return openCloseDayModal(dateKey);
    const day = getDayRecord(dateKey, true);
    const closedAt = new Date().toISOString();
    const snapshot = summarizeDay(dateKey);
    day.closedAt = closedAt;
    day.closureHistory = Array.isArray(day.closureHistory) ? day.closureHistory : [];
    day.closureHistory.push({ closedAt, snapshot: {
      sales: snapshot.sales,
      orderCount: snapshot.orderCount,
      itemCount: snapshot.itemCount,
      cancelledCount: snapshot.cancelledCount,
      subtotal: snapshot.subtotal,
      discount: snapshot.discount,
      tax: snapshot.tax,
      payments: snapshot.payments
    }});
    saveState();
    renderAll();
    showDayClosedModal(dateKey);
    toast(`${dateKey === todayKey() ? 'Aaj' : shortDate(dateKey)} closed. ${money(snapshot.sales)} saved in daily history.`, 'success');
  }

  function showDayClosedModal(dateKey) {
    const summary = summarizeDay(dateKey);
    const day = getDayRecord(dateKey);
    showModal(`
      <div class="modal-header"><div><h2>Day closed & saved</h2><p>Your daily record is now available in reports.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body">
        <div class="success-content"><div class="success-icon">${icon('lock', 29)}</div><h3>${money(summary.sales)} total sales</h3><p>${prettyDate(dateKey)} · Closed at ${formatTime(day.closedAt)}</p></div>
        <div style="margin-top:18px">${daySummaryHeroHtml(summary)}</div>
        <div class="notice notice-green" style="margin-top:15px">${icon('checkCircle', 16)}<span>This total is included in ${monthLabel(dateKey.slice(0, 7))}. You can reprint this summary or any customer bill later.</span></div>
        <div class="notice notice-amber" style="margin-top:12px">${icon('database', 17)}<div><strong>Back up before you leave</strong><br>Records are saved only in this browser. The JSON backup can restore orders, reports, menu and settings. A CSV cannot restore them.<div style="margin-top:10px"><button class="btn btn-secondary btn-sm" data-action="export-backup">${icon('download', 15)} Download JSON backup</button></div></div></div>
      </div>
      <div class="modal-footer"><button class="btn btn-secondary" data-action="export-day" data-date="${dateKey}">${icon('download', 15)} Download CSV</button><button class="btn btn-primary" data-action="print-day" data-date="${dateKey}">${icon('printer', 15)} Print closing slip</button><button class="btn btn-secondary" data-action="close-modal">Done</button></div>`, 'wide');
  }

  function reopenDay(dateKey) {
    if (!isDayClosed(dateKey)) return;
    confirmDialog({
      title: `Reopen ${dateKey === todayKey() ? 'today\'s counter' : shortDate(dateKey)}?`,
      message: 'Reopening allows new orders and order changes for this business day. The previous closing total stays in its history.',
      confirmLabel: 'Din kholo',
      onConfirm: () => {
        reopenDayRecord(dateKey);
        renderAll();
        openDayDetail(dateKey);
        toast(`${shortDate(dateKey)} reopened.`, 'success');
      }
    });
  }

  /* Thermal receipt content and printing */
  /* Thermal receipt content and printing */
  function cleanReceiptText(value) {
    return String(value ?? '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0E}\u{FE0F}]/gu, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function receiptText(value) {
    return esc(cleanReceiptText(value));
  }

  function receiptMoney(value) {
    const amount = Number(value) || 0;
    if (state.settings.receiptUseRs) {
      return 'Rs. ' + amount.toLocaleString('en-IN', {
        minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
        maximumFractionDigits: 2
      });
    }
    return money(amount);
  }

  function receiptInfoRow(label, value) {
    return `<div class="receipt-info-row"><span>${esc(label)}</span><strong>${value}</strong></div>`;
  }

  function receiptBrandHtml() {
    return `<div class="receipt-brand">
      <div class="receipt-cafe">${receiptText(state.settings.cafeName).toUpperCase()}</div>
      ${state.settings.tagline ? `<div class="receipt-tagline">${receiptText(state.settings.tagline)}</div>` : ''}
      ${state.settings.address ? `<div class="receipt-address">${receiptText(state.settings.address)}</div>` : ''}
      ${state.settings.phone ? `<div class="receipt-contact">Phone: ${receiptText(state.settings.phone)}</div>` : ''}
      ${state.settings.gstin ? `<div class="receipt-contact">GSTIN: ${receiptText(state.settings.gstin)}</div>` : ''}
    </div>`;
  }

  function kitchenReceiptInner(order) {
    const locationRows = [];
    if (order.tableNo) locationRows.push(receiptInfoRow('Table', receiptText(order.tableNo)));
    if (order.customerName) locationRows.push(receiptInfoRow('Customer', receiptText(order.customerName)));
    const showPrices = state.settings.kitchenShowPrices;
    const itemGridClass = showPrices ? 'receipt-kitchen-grid with-prices' : 'receipt-kitchen-grid';
    return `
      <div class="receipt-kitchen">
        <div class="receipt-brand">
          <div class="receipt-cafe">${receiptText(state.settings.cafeName).toUpperCase()}</div>
          <div class="receipt-caption">Kitchen Parchi</div>
        </div>
        <div class="receipt-rule receipt-rule-strong"></div>
        <div class="receipt-order-label">Order number</div>
        <div class="receipt-big-order">${invoiceOrderNumber(order.number)}</div>
        <div class="receipt-info">
          ${receiptInfoRow('Tareekh', receiptText(prettyDate(order.dayKey, false, true)))}
          ${receiptInfoRow('Samay', formatTime(order.createdAt))}
          ${receiptInfoRow('Order ka type', orderTypeLabel(order.orderType).toUpperCase())}
          ${locationRows.join('')}
        </div>
        <div class="receipt-rule"></div>
        <div class="receipt-items-heading ${itemGridClass}">
          <span class="receipt-qty">Qty</span><span>Item</span>${showPrices ? '<span class="receipt-amount">Amount</span>' : ''}
        </div>
        <div class="receipt-kitchen-items">
          ${order.items.map(item => `<div class="receipt-kitchen-item ${itemGridClass}">
            <span class="receipt-qty">${item.qty}</span>
            <span class="receipt-item-name">${receiptText(item.name)}</span>
            ${showPrices ? `<strong class="receipt-amount">${receiptMoney(item.price * item.qty)}</strong>` : ''}
          </div>`).join('')}
        </div>
        <div class="receipt-rule"></div>
        <div class="receipt-total-line"><span>Total items</span><strong>${orderItemCount(order)}</strong></div>
        ${showPrices ? `<div class="receipt-grand-total"><span>Total</span><strong>${receiptMoney(order.total)}</strong></div>` : ''}
        ${order.note ? `<div class="receipt-note"><strong>Kitchen note</strong><div>${receiptText(order.note)}</div></div>` : ''}
        <div class="receipt-rule"></div>
        <div class="receipt-footer"><strong>Please prepare fresh</strong><span>${esc(order.invoiceNo)}</span></div>
      </div>`;
  }

  function billReceiptInner(order) {
    const statusLine = order.status === 'delivered' ? 'PAID · THANK YOU' : order.status === 'cancelled' ? 'CANCELLED · DO NOT PAY' : 'PAISA DELIVERY PAR';
    const customerRows = [];
    if (order.tableNo) customerRows.push(receiptInfoRow('Table', receiptText(order.tableNo)));
    if (order.customerName) customerRows.push(receiptInfoRow('Customer', receiptText(order.customerName)));
    return `
      <div class="receipt-customer">
        ${receiptBrandHtml()}
        <div class="receipt-bill-title">${order.status === 'delivered' ? 'Customer Bill' : 'Order Bill'}</div>
        <div class="receipt-invoice-no">Bill no. ${esc(order.invoiceNo)}</div>
        <div class="receipt-rule receipt-rule-strong"></div>
        <div class="receipt-info">
          ${receiptInfoRow('Order', invoiceOrderNumber(order.number))}
          ${receiptInfoRow('Tareekh', receiptText(prettyDate(order.dayKey, false, true)))}
          ${receiptInfoRow('Samay', formatTime(order.createdAt))}
          ${receiptInfoRow('Order ka type', orderTypeLabel(order.orderType))}
          ${customerRows.join('')}
        </div>
        <div class="receipt-rule"></div>
        <div class="receipt-bill-items-heading"><span>Item & quantity</span><span>Amount</span></div>
        <div class="receipt-bill-items">
          ${order.items.map(item => `<div class="receipt-bill-item">
            <div class="receipt-bill-item-name">${receiptText(item.name)}</div>
            <div class="receipt-bill-item-detail"><span>${item.qty} × ${receiptMoney(item.price)}</span><strong>${receiptMoney(item.price * item.qty)}</strong></div>
          </div>`).join('')}
        </div>
        <div class="receipt-rule"></div>
        <div class="receipt-totals">
          <div class="receipt-total-line"><span>Subtotal · ${orderItemCount(order)} item${orderItemCount(order) === 1 ? '' : 's'}</span><strong>${receiptMoney(order.subtotal)}</strong></div>
          ${order.discount ? `<div class="receipt-total-line"><span>Chhoot</span><strong>−${receiptMoney(order.discount)}</strong></div>` : ''}
          ${order.taxRate ? `<div class="receipt-total-line"><span>GST / tax (${order.taxRate}%)</span><strong>${receiptMoney(order.tax)}</strong></div>` : ''}
        </div>
        <div class="receipt-grand-total"><span>Total</span><strong>${receiptMoney(order.total)}</strong></div>
        <div class="receipt-payment-row"><span>Payment method</span><strong>${paymentLabel(order.paymentMethod)}</strong></div>
        <div class="receipt-status">${statusLine}</div>
        ${order.note ? `<div class="receipt-note"><strong>Order note</strong><div>${receiptText(order.note)}</div></div>` : ''}
        <div class="receipt-rule"></div>
        <div class="receipt-footer">${receiptText(state.settings.receiptFooter || 'Dhanyavaad!')}</div>
      </div>`;
  }

  function dayReceiptInner(dateKey) {
    const summary = summarizeDay(dateKey);
    const day = getDayRecord(dateKey);
    return `
      <div class="receipt-day">
        ${receiptBrandHtml()}
        <div class="receipt-bill-title">Day Closing Summary</div>
        <div class="receipt-invoice-no">${receiptText(prettyDate(dateKey))}</div>
        <div class="receipt-rule receipt-rule-strong"></div>
        <div class="receipt-info">
          ${receiptInfoRow('Closed at', day?.closedAt ? formatTime(day.closedAt) : 'Not closed')}
          ${receiptInfoRow('Generated', formatTime(new Date().toISOString()))}
        </div>
        <div class="receipt-rule"></div>
        <div class="receipt-sales-label">Total delivered sales</div>
        <div class="receipt-sales-value">${receiptMoney(summary.sales)}</div>
        <div class="receipt-info">
          ${receiptInfoRow('De diye order', String(summary.orderCount))}
          ${receiptInfoRow('Bike hue item', String(summary.itemCount))}
          ${receiptInfoRow('Average order', receiptMoney(summary.averageOrder))}
        </div>
        <div class="receipt-rule"></div>
        <div class="receipt-small-heading">Payments received</div>
        <div class="receipt-totals">
          <div class="receipt-total-line"><span>Cash</span><strong>${receiptMoney(summary.payments.cash.amount)}</strong></div>
          <div class="receipt-total-line"><span>UPI</span><strong>${receiptMoney(summary.payments.upi.amount)}</strong></div>
          <div class="receipt-total-line"><span>Card</span><strong>${receiptMoney(summary.payments.card.amount)}</strong></div>
        </div>
        <div class="receipt-rule"></div>
        <div class="receipt-totals">
          <div class="receipt-total-line"><span>Item subtotal</span><strong>${receiptMoney(summary.subtotal)}</strong></div>
          <div class="receipt-total-line"><span>Chhoots</span><strong>−${receiptMoney(summary.discount)}</strong></div>
          <div class="receipt-total-line"><span>GST / tax</span><strong>${receiptMoney(summary.tax)}</strong></div>
          <div class="receipt-total-line"><span>Cancelled orders</span><strong>${summary.cancelledCount}</strong></div>
          <div class="receipt-total-line"><span>Chalu order</span><strong>${summary.activeCount}</strong></div>
        </div>
        ${summary.topProducts.length ? `<div class="receipt-rule"></div><div class="receipt-small-heading">Top products</div>${summary.topProducts.slice(0, 5).map(product => `<div class="receipt-total-line"><span>${product.qty} × ${receiptText(product.name)}</span><strong>${receiptMoney(product.sales)}</strong></div>`).join('')}` : ''}
        <div class="receipt-rule"></div>
        <div class="receipt-status">${roundMoney(summary.payments.cash.amount + summary.payments.upi.amount + summary.payments.card.amount) === summary.sales ? 'PAYMENT AUR SALE BARABAR' : 'PAYMENT CHECK KARO'}</div>
        <div class="receipt-footer">Keep this slip for your daily accounts.</div>
      </div>`;
  }

  function testReceiptInner() {
    return `<div class="receipt-test">
      ${receiptBrandHtml()}
      <div class="receipt-bill-title">Printer Test</div>
      <div class="receipt-invoice-no">${esc(state.settings.printerWidth)}mm thermal layout</div>
      <div class="receipt-info" style="margin-top:8px">${receiptInfoRow('Generated', formatDateTime(new Date().toISOString()))}</div>
      <div class="receipt-rule"></div>
      <div class="receipt-bill-items-heading"><span>Sample item</span><span>Amount</span></div>
      <div class="receipt-bill-item"><div class="receipt-bill-item-name">Masala Chai</div><div class="receipt-bill-item-detail"><span>2 × ${receiptMoney(20)}</span><strong>${receiptMoney(40)}</strong></div></div>
      <div class="receipt-bill-item"><div class="receipt-bill-item-name">Veg Sandwich</div><div class="receipt-bill-item-detail"><span>1 × ${receiptMoney(70)}</span><strong>${receiptMoney(70)}</strong></div></div>
      <div class="receipt-rule"></div>
      <div class="receipt-grand-total"><span>Total</span><strong>${receiptMoney(110)}</strong></div>
      <div class="receipt-status">Printer test successful</div>
      <div class="receipt-footer">If this looks clear and nothing is cut off, your printer is ready.</div>
    </div>`;
  }

  function sampleReceiptOrder() {
    const first = availableProducts()[0] || { id: 'sample-1', name: 'Masala Chai', price: 20, icon: '☕', category: 'Hot drinks' };
    const second = availableProducts()[1] || { id: 'sample-2', name: 'Veg Sandwich', price: 70, icon: '🥪', category: 'Snacks' };
    const items = [
      { productId: first.id, name: first.name, price: first.price, qty: 2, icon: first.icon, category: first.category },
      { productId: second.id, name: second.name, price: second.price, qty: 1, icon: second.icon, category: second.category }
    ];
    const subtotal = roundMoney(items.reduce((sum, item) => sum + item.price * item.qty, 0));
    const tax = roundMoney(subtotal * state.settings.taxPercent / 100);
    return {
      id: 'sample', number: 1, invoiceNo: 'SAMPLE-001', dayKey: todayKey(), createdAt: new Date().toISOString(),
      readyAt: null, deliveredAt: new Date().toISOString(), cancelledAt: null, cancelReason: '',
      orderType: 'dine-in', tableNo: '5', customerName: '', note: 'Less spicy, please', paymentMethod: 'cash', status: 'delivered',
      items, subtotal, discount: 0, taxRate: state.settings.taxPercent, tax, total: roundMoney(subtotal + tax)
    };
  }

  function getReceiptOrder(id) {
    return id === 'sample' ? sampleReceiptOrder() : getOrder(id);
  }

  function receiptInnerFor(order, type) {
    return type === 'bill' ? billReceiptInner(order) : kitchenReceiptInner(order);
  }

  /* Direct thermal printing and exact-size PDF */
  function thermalMoney(value) {
    const amount = Number(value) || 0;
    return 'Rs. ' + amount.toLocaleString('en-IN', {
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function thermalText(value) {
    return cleanReceiptText(value);
  }

  function thermalRow(left, right, small = true, bold = false) {
    return { row: { left, right }, small, bold };
  }

  function thermalRule() {
    return { rule: true };
  }

  function thermalReceiptLines(order, type) {
    const lines = [];
    const cafeName = thermalText(state.settings.cafeName).toUpperCase();
    if (type === 'kitchen') {
      lines.push({ text: cafeName, align: 'center', bold: true, double: true });
      lines.push({ text: 'KITCHEN PARCHI', align: 'center', bold: true });
      lines.push(thermalRule());
      lines.push({ text: 'ORDER NO.', align: 'center', small: true, bold: true });
      lines.push({ text: invoiceOrderNumber(order.number), align: 'center', bold: true, double: true });
      lines.push(thermalRow('Tareekh', prettyDate(order.dayKey, false, true)));
      lines.push(thermalRow('Samay', formatTime(order.createdAt)));
      lines.push(thermalRow('Order ka type', orderTypeLabel(order.orderType).toUpperCase()));
      if (order.tableNo) lines.push(thermalRow('Table', thermalText(order.tableNo)));
      if (order.customerName) lines.push(thermalRow('Customer', thermalText(order.customerName)));
      lines.push(thermalRule());
      lines.push({ text: state.settings.kitchenShowPrices ? 'NAGAR  ITEM                      RUPAYE' : 'NAGAR  ITEM', bold: true, small: true });
      order.items.forEach(item => {
        if (state.settings.kitchenShowPrices) lines.push(thermalRow(`${item.qty} x ${thermalText(item.name)}`, thermalMoney(item.price * item.qty), false));
        else lines.push({ text: `${item.qty} x ${thermalText(item.name)}`, bold: true });
      });
      lines.push(thermalRule());
      lines.push(thermalRow('Total item', String(orderItemCount(order)), false, true));
      if (state.settings.kitchenShowPrices) lines.push({ text: `TOTAL  ${thermalMoney(order.total)}`, align: 'center', bold: true, double: true });
      if (order.note) lines.push({ text: `NOTE: ${thermalText(order.note)}`, bold: true });
      lines.push(thermalRule());
      lines.push({ text: 'TAZA BANAO', align: 'center', bold: true });
      lines.push({ text: order.invoiceNo, align: 'center', small: true });
      return lines;
    }

    lines.push({ text: cafeName, align: 'center', bold: true, double: true });
    if (state.settings.tagline) lines.push({ text: thermalText(state.settings.tagline), align: 'center', small: true });
    if (state.settings.address) lines.push({ text: thermalText(state.settings.address), align: 'center', small: true });
    if (state.settings.phone) lines.push({ text: `Phone: ${thermalText(state.settings.phone)}`, align: 'center', small: true });
    if (state.settings.gstin) lines.push({ text: `GSTIN: ${thermalText(state.settings.gstin)}`, align: 'center', small: true });
    lines.push({ text: order.status === 'delivered' ? 'CUSTOMER BILL' : 'ORDER BILL', align: 'center', bold: true });
    lines.push({ text: `Bill no. ${order.invoiceNo}`, align: 'center', small: true });
    lines.push(thermalRule());
    lines.push(thermalRow('Order', invoiceOrderNumber(order.number)));
    lines.push(thermalRow('Tareekh', prettyDate(order.dayKey, false, true)));
    lines.push(thermalRow('Samay', formatTime(order.createdAt)));
    lines.push(thermalRow('Order ka type', orderTypeLabel(order.orderType)));
    if (order.tableNo) lines.push(thermalRow('Table', thermalText(order.tableNo)));
    if (order.customerName) lines.push(thermalRow('Customer', thermalText(order.customerName)));
    lines.push(thermalRule());
    lines.push({ text: 'ITEM AUR NAGAR', bold: true, small: true });
    order.items.forEach(item => {
      lines.push({ text: thermalText(item.name), bold: true });
      lines.push(thermalRow(`${item.qty} x ${thermalMoney(item.price)}`, thermalMoney(item.price * item.qty)));
    });
    lines.push(thermalRule());
    lines.push(thermalRow(`Subtotal (${orderItemCount(order)} items)`, thermalMoney(order.subtotal)));
    if (order.discount) lines.push(thermalRow('Chhoot', `-${thermalMoney(order.discount)}`));
    if (order.taxRate) lines.push(thermalRow(`GST / tax ${order.taxRate}%`, thermalMoney(order.tax)));
    lines.push({ text: `TOTAL  ${thermalMoney(order.total)}`, align: 'center', bold: true, double: true });
    lines.push(thermalRow('Paisa', paymentLabel(order.paymentMethod), false));
    const statusText = order.status === 'delivered' ? 'PAISA MILA - DHANYAVAAD' : order.status === 'cancelled' ? 'CANCEL - PAISA MAT DO' : 'PAISA DELIVERY PAR';
    lines.push({ text: statusText, align: 'center', bold: true });
    if (order.note) lines.push({ text: `NOTE: ${thermalText(order.note)}` });
    lines.push(thermalRule());
    lines.push({ text: thermalText(state.settings.receiptFooter || 'Dhanyavaad!'), align: 'center' });
    return lines;
  }

  function thermalDayLines(dateKey) {
    const summary = summarizeDay(dateKey);
    const day = getDayRecord(dateKey);
    return [
      { text: thermalText(state.settings.cafeName).toUpperCase(), align: 'center', bold: true, double: true },
      { text: 'DIN KA HISAAB', align: 'center', bold: true },
      { text: thermalText(prettyDate(dateKey)), align: 'center', small: true },
      thermalRule(),
      { text: 'TOTAL SALE', align: 'center', small: true },
      { text: thermalMoney(summary.sales), align: 'center', bold: true, double: true },
      thermalRow('De diye order', String(summary.orderCount), false),
      thermalRow('Bike hue item', String(summary.itemCount), false),
      thermalRow('Average order', thermalMoney(summary.averageOrder)),
      thermalRule(),
      { text: 'MILA PAISA', align: 'center', bold: true, small: true },
      thermalRow('Cash', thermalMoney(summary.payments.cash.amount)),
      thermalRow('UPI', thermalMoney(summary.payments.upi.amount)),
      thermalRow('Card', thermalMoney(summary.payments.card.amount)),
      thermalRule(),
      thermalRow('Item subtotal', thermalMoney(summary.subtotal)),
      thermalRow('Chhoot', `-${thermalMoney(summary.discount)}`),
      thermalRow('GST / tax', thermalMoney(summary.tax)),
      thermalRow('Cancel hue order', String(summary.cancelledCount)),
      thermalRow('Chalu order', String(summary.activeCount)),
      thermalRule(),
      { text: 'Yeh parchi roz ke hisaab ke liye rakho.', align: 'center', small: true },
      { text: day?.closedAt ? `Closed ${formatTime(day.closedAt)}` : `Generated ${formatTime(new Date().toISOString())}`, align: 'center', small: true }
    ];
  }

  function thermalTestLines() {
    return [
      { text: thermalText(state.settings.cafeName).toUpperCase(), align: 'center', bold: true, double: true },
      { text: 'PRINTER TEST', align: 'center', bold: true },
      { text: `${state.settings.printerWidth}mm paper`, align: 'center', small: true },
      thermalRule(),
      { text: 'Masala Chai', bold: true },
      thermalRow(`2 x ${thermalMoney(20)}`, thermalMoney(40)),
      { text: 'Veg Sandwich', bold: true },
      thermalRow(`1 x ${thermalMoney(70)}`, thermalMoney(70)),
      thermalRule(),
      { text: `TOTAL  ${thermalMoney(110)}`, align: 'center', bold: true, double: true },
      { text: 'Yeh saaf aaya to seedha print taiyar hai.', align: 'center', small: true }
    ];
  }

  function thermalLinesFor(order, type) {
    return thermalReceiptLines(order, type);
  }

  function containsDevanagariForThermal(order) {
    const values = [state.settings.cafeName, state.settings.address, state.settings.tagline, state.settings.receiptFooter, order.customerName, order.tableNo, order.note, ...order.items.map(item => item.name)];
    return values.some(value => /[\u0900-\u097F]/.test(String(value || '')));
  }

  async function directPrintOrder(order, type, width) {
    if (!window.ThermalPrinter) throw new Error('Direct printer module load nahi hua.');
    if (containsDevanagariForThermal(order)) throw new Error('Direct thermal text print English receipts ke liye hai. Hindi text ke liye fixed-size browser print use karein.');
    const lines = thermalReceiptLines(order, type);
    const bytes = ThermalPrinter.buildEscPos(lines, width);
    await ThermalPrinter.printBytes(bytes);
  }

  async function directPrintDay(dateKey, width) {
    const lines = thermalDayLines(dateKey);
    const bytes = ThermalPrinter.buildEscPos(lines, width);
    await ThermalPrinter.printBytes(bytes);
  }

  function directPrinterIsReady() {
    return !!(window.ThermalPrinter && state.settings.directPrintEnabled && ThermalPrinter.status().connected);
  }

  function isMobilePrintDevice() {
    const ua = navigator.userAgent || '';
    return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 0 && window.innerWidth < 900);
  }

  async function connectDirectPrinter(kind) {
    try {
      if (!window.ThermalPrinter) throw new Error('Direct printer module available nahi hai.');
      const baudRate = Number(document.getElementById('directBaudRate')?.value || state.settings.directBaudRate || 9600);
      state.settings.directBaudRate = baudRate;
      let result;
      if (kind === 'serial') result = await ThermalPrinter.connectSerial(baudRate);
      else if (kind === 'usb') result = await ThermalPrinter.connectUsb();
      else result = await ThermalPrinter.connectBle();
      state.settings.directPrintEnabled = true;
      state.settings.directPrinterType = result.type;
      state.settings.directPrinterName = result.name;
      saveState();
      renderAll();
      toast(`${result.name} connected. Ab print seedha thermal printer par jayegi, A4 par nahi.`, 'success');
    } catch (error) {
      toast(ThermalPrinter.explainError(error), 'error');
    }
  }

  async function disconnectDirectPrinter() {
    if (window.ThermalPrinter) await ThermalPrinter.disconnect();
    state.settings.directPrintEnabled = false;
    state.settings.directPrinterType = 'none';
    state.settings.directPrinterName = '';
    saveState();
    renderAll();
    toast('Direct printer disconnected. Fixed-size browser print use hoga.', 'info');
  }

  async function testDirectPrint() {
    try {
      if (!window.ThermalPrinter || !ThermalPrinter.status().connected) return toast('Pehle direct thermal printer connect karein.', 'error');
      const bytes = ThermalPrinter.buildEscPos(thermalTestLines(), state.settings.printerWidth);
      await ThermalPrinter.printBytes(bytes);
      toast('Test receipt thermal printer par bhej di gayi.', 'success');
    } catch (error) {
      toast(ThermalPrinter.explainError(error), 'error');
    }
  }

  function openThermalPdf(id, type, width, download = false) {
    const order = getReceiptOrder(id);
    if (!order) return toast('Order nahi mila.', 'error');
    const lines = thermalLinesFor(order, type);
    const filename = `${safeFileName(state.settings.cafeName)}-${type === 'bill' ? 'bill' : 'parchi'}-${width}mm-${order.number}.pdf`;
    if (download) {
      ThermalPrinter.downloadPdf(lines, width, filename);
      toast(`${width}mm PDF download ho gaya. Ye A4 file nahi hai.`, 'success');
    } else {
      const opened = ThermalPrinter.openPdf(lines, width, filename);
      toast(opened ? `${width} mm PDF requested. If it does not open, choose Download PDF.` : `${width} mm PDF download requested. Check Downloads.`, 'info');
    }
  }

  function openThermalDayPdf(dateKey, width, download = false) {
    if (!isValidDateKey(dateKey)) return;
    const lines = thermalDayLines(dateKey);
    const filename = `${safeFileName(state.settings.cafeName)}-day-${dateKey}-${width}mm.pdf`;
    if (download) ThermalPrinter.downloadPdf(lines, width, filename);
    else ThermalPrinter.openPdf(lines, width, filename);
    toast(`${width}mm day closing PDF ready hai. Ye A4 page nahi hai.`, 'success');
  }

  /* Share the parchi or the bill on WhatsApp. No printer needed. */
  function shopWhatsAppNumber() {
    const raw = String(state.settings.whatsapp || state.settings.phone || '').replace(/[^\d]/g, '');
    if (raw.length === 10) return '91' + raw;
    if (raw.length > 10) return raw;
    return '';
  }

  function shareMessageFor(order, type) {
    const cafe = cleanReceiptText(state.settings.cafeName) || 'Counter';
    const number = invoiceOrderNumber(order.number);
    if (type === 'bill') {
      return `${cafe}: bill ${number} - ${orderItemCount(order)} item${orderItemCount(order) === 1 ? '' : 's'}, total ${thermalMoney(order.total)} (${paymentLabel(order.paymentMethod)}). Bill PDF attached.`;
    }
    const where = order.tableNo ? `Table ${order.tableNo}` : cleanReceiptText(order.customerName) || 'Seedha aaya';
    const items = order.items.map(item => `${item.qty} x ${cleanReceiptText(item.name)}`).join(', ');
    const note = order.note ? ` Note: ${cleanReceiptText(order.note)}.` : '';
    return `${cafe}: kitchen parchi ${number} - ${where} - ${items}.${note} PDF attached.`;
  }

  async function shareOnWhatsApp(id, type = 'bill') {
    const kind = type === 'bill' ? 'bill' : 'kitchen';
    const order = getReceiptOrder(id);
    if (!order) return toast('Order nahi mila.', 'error');
    if (!window.ThermalPrinter || typeof ThermalPrinter.buildPdfBlob !== 'function') return toast('PDF maker load nahi hua. Page reload karein.', 'error');
    const width = String(state.settings.printerWidth) === '58' ? '58' : '80';
    const filename = `${safeFileName(state.settings.cafeName)}-${kind === 'bill' ? 'bill' : 'parchi'}-${width}mm-${order.number}.pdf`;
    const text = shareMessageFor(order, kind);
    const lines = thermalLinesFor(order, kind);
    let blob;
    try {
      blob = ThermalPrinter.buildPdfBlob(lines, width);
    } catch (error) {
      console.error(error);
      return toast('PDF banane mein dikkat aayi.', 'error');
    }

    let file = null;
    try { file = new File([blob], filename, { type: 'application/pdf' }); } catch (error) { file = null; }
    const canShareFile = file && typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });
    if (canShareFile) {
      try {
        await navigator.share({ files: [file], title: `${kind === 'bill' ? 'Customer bill' : 'Kitchen parchi'} ${invoiceOrderNumber(order.number)}`, text });
        toast('Share sheet khul gaya. WhatsApp chunein - PDF saath juda hai.', 'success');
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        console.error(error);
      }
    }

    ThermalPrinter.downloadPdf(lines, width, filename);
    const message = `${text}\n\nPDF file: ${filename} - phone ke Downloads folder me save hui hai. WhatsApp me attach karke bhej dein.`;
    const shopNumber = shopWhatsAppNumber();
    const waUrl = `https://wa.me/${shopNumber}?text=${encodeURIComponent(message)}`;
    const popup = window.open(waUrl, '_blank');
    if (!popup) window.location.href = waUrl;
    toast('PDF download ho gayi. WhatsApp me attach karke bhej dein.', 'info');
  }

  function getDirectPrinterStatus() {
    return window.ThermalPrinter ? ThermalPrinter.status() : { connected: false, supported: { serial: false, usb: false, ble: false } };
  }

  function directPrinterStatusHtml(status) {
    if (status.connected) {
      return `<div class="notice notice-green">${icon('checkCircle', 17)}<div><strong>${esc(status.name)} connected</strong><br>Print buttons seedha thermal printer par bhejenge. A4 print dialog bypass hoga.</div></div>`;
    }
    const supported = status.supported || {};
    const available = [supported.serial ? 'USB / Bluetooth serial' : '', supported.usb ? 'USB printer' : '', supported.ble ? 'BLE printer' : ''].filter(Boolean).join(', ');
    return `<div class="notice notice-amber">${icon('printer', 17)}<div><strong>Direct thermal printer connected nahi hai</strong><br>${available ? `Browser options: ${available}. Printer compatibility is not confirmed.` : 'Direct printing is unavailable in this browser or preview.'} Use the exact-size PDF if the printer does not connect.</div></div>`;
  }

  function triggerPrint(innerHtml, options = {}) {
    const printArea = document.getElementById('printArea');
    const width = String(options.width || state.settings.printerWidth) === '58' ? '58' : '80';
    const textSize = ['compact', 'normal', 'large'].includes(options.textSize || state.settings.receiptFontSize) ? (options.textSize || state.settings.receiptFontSize) : 'normal';
    printArea.innerHTML = `<div class="receipt receipt-doc paper-${width} text-${textSize}">${innerHtml}</div>`;
    let style = document.getElementById('printPageStyle');
    if (!style) {
      style = document.createElement('style');
      style.id = 'printPageStyle';
      document.head.appendChild(style);
    }
    const padding = width === '58' ? '3mm 2mm' : '4mm 3mm';

    // A page height of "auto" is ignored by several browsers and print services,
    // which then fall back to A4. Measure this exact receipt and give @page a
    // real width and height so the print preview and PDF stay on thermal paper.
    const previousStyle = printArea.getAttribute('style');
    printArea.style.cssText = `display:block!important;position:absolute!important;left:-10000px!important;top:0!important;visibility:hidden!important;width:${width}mm!important;max-width:none!important;margin:0!important;padding:${padding}!important;box-sizing:border-box!important;`;
    const measuredHeightPx = Math.max(printArea.scrollHeight, printArea.getBoundingClientRect().height);
    if (previousStyle === null) printArea.removeAttribute('style');
    else printArea.setAttribute('style', previousStyle);
    const fallbackHeight = width === '58' ? 160 : 190;
    const measuredHeightMm = measuredHeightPx > 0 ? Math.ceil(measuredHeightPx * 25.4 / 96) + 2 : fallbackHeight;
    const pageHeight = Math.max(50, Math.min(1500, measuredHeightMm));

    style.textContent = `
      @page { size: ${width}mm ${pageHeight}mm; margin: 0; }
      @media print {
        html, body { width: ${width}mm !important; min-width: 0 !important; margin: 0 !important; padding: 0 !important; background: #fff !important; }
        #printArea { display: block !important; width: ${width}mm !important; max-width: none !important; margin: 0 !important; padding: ${padding} !important; box-sizing: border-box !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        #printArea .receipt-doc { width: 100% !important; max-width: none !important; break-inside: avoid; page-break-inside: avoid; }
      }`;
    const cleanup = () => setTimeout(() => { printArea.innerHTML = ''; }, 500);
    window.addEventListener('afterprint', cleanup, { once: true });
    try {
      window.print();
    } catch (error) {
      console.error(error);
      toast('The print dialog could not open. Try opening this website directly in Chrome.', 'error');
    }
  }

  async function printOrder(id, type = 'kitchen', width = null, forceBrowser = false) {
    const order = getReceiptOrder(id);
    if (!order) return toast('Order nahi mila.', 'error');
    const paperWidth = String(width || state.settings.printerWidth) === '58' ? '58' : '80';
    if (!forceBrowser && directPrinterIsReady()) {
      try {
        await directPrintOrder(order, type, paperWidth);
        toast(`${type === 'bill' ? 'Bill' : 'Kitchen parchi'} seedha ${paperWidth}mm thermal printer par bhej di gayi. A4 print nahi hua.`, 'success');
        return;
      } catch (error) {
        toast(`${ThermalPrinter.explainError(error)} Fixed ${paperWidth}mm browser print khol raha hoon.`, 'info');
      }
    }
    if (!forceBrowser && state.settings.mobilePdfPrint && isMobilePrintDevice()) {
      openThermalPdf(id, type, paperWidth, false);
      return;
    }
    triggerPrint(receiptInnerFor(order, type), { width: paperWidth });
  }

  async function printDay(dateKey) {
    if (!isValidDateKey(dateKey)) return;
    if (directPrinterIsReady()) {
      try {
        await directPrintDay(dateKey, state.settings.printerWidth);
        toast('Din ka hisaab slip seedha thermal printer par bhej di gayi. A4 print nahi hua.', 'success');
        return;
      } catch (error) {
        toast(`${ThermalPrinter.explainError(error)} Fixed-size browser print khol raha hoon.`, 'info');
      }
    }
    if (state.settings.mobilePdfPrint && isMobilePrintDevice()) {
      openThermalDayPdf(dateKey, state.settings.printerWidth, false);
      return;
    }
    triggerPrint(dayReceiptInner(dateKey));
  }

  function openReceiptPreview(id, type = 'bill') {
    const order = getReceiptOrder(id);
    if (!order) return toast('Order nahi mila.', 'error');
    ui.receiptPreviewOrderId = id;
    ui.receiptPreviewType = type === 'kitchen' ? 'kitchen' : 'bill';
    ui.receiptPreviewWidth = state.settings.printerWidth === '58' ? '58' : '80';
    renderReceiptPreviewModal();
  }

  function renderReceiptPreviewModal() {
    const order = getReceiptOrder(ui.receiptPreviewOrderId);
    if (!order) return;
    const type = ui.receiptPreviewType;
    const width = ui.receiptPreviewWidth;
    const textSize = state.settings.receiptFontSize || 'normal';
    const sample = order.id === 'sample';
    const mobilePdfMode = !directPrinterIsReady() && state.settings.mobilePdfPrint && isMobilePrintDevice();
    showModal(`
      <div class="modal-header">
        <div><h2>Receipt preview</h2><p>${sample ? 'Sample layout' : invoiceOrderNumber(order.number)} · Check alignment and paper width before printing.</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button>
      </div>
      <div class="modal-body">
        <div class="receipt-preview-controls">
          <div class="segmented">
            <button class="segment-button${type === 'kitchen' ? ' active' : ''}" data-action="receipt-preview-type" data-value="kitchen">${icon('printer', 14)} Kitchen parchi</button>
            <button class="segment-button${type === 'bill' ? ' active' : ''}" data-action="receipt-preview-type" data-value="bill">${icon('receipt', 14)} Customer bill</button>
          </div>
          <div class="receipt-paper-options">
            <span>Paper</span>
            <button class="${width === '58' ? 'active' : ''}" data-action="receipt-preview-width" data-value="58">58 mm</button>
            <button class="${width === '80' ? 'active' : ''}" data-action="receipt-preview-width" data-value="80">80 mm</button>
          </div>
        </div>
        <div class="receipt-preview-shell"><div class="receipt-preview receipt-doc paper-${width} text-${textSize}">${receiptInnerFor(order, type)}</div></div>
        <div class="notice receipt-print-help">${icon('info', 16)}<span>${directPrinterIsReady() ? `<strong>Direct thermal printer connected hai.</strong> Print button seedha ${width}mm parchi bhejega; A4 nahi khulega.` : mobilePdfMode ? `<strong>Mobile exact-size PDF mode on hai.</strong> A4 print ke bajay ${width}mm PDF khulegi. Usse Actual size / 100% par print karein.` : `In the print dialog: choose your thermal printer, set paper to <strong>${width}mm</strong>, scale to <strong>100%</strong>, margins to <strong>None</strong>, and turn off <strong>Headers and footers</strong>. A4 aaye to neeche exact-size PDF use karein.`}</span></div>
        <div class="receipt-pdf-actions"><button class="btn btn-secondary" data-action="open-thermal-pdf" data-id="${esc(order.id)}" data-type="${type}" data-width="${width}">${icon('file', 15)} Open ${width}mm PDF</button><button class="btn btn-secondary" data-action="download-thermal-pdf" data-id="${esc(order.id)}" data-type="${type}" data-width="${width}">${icon('download', 15)} Download PDF</button>${directPrinterIsReady() ? `<button class="text-button" data-action="browser-print-order" data-id="${esc(order.id)}" data-type="${type}" data-width="${width}">Use browser print instead</button>` : ''}</div>
      </div>
      <div class="modal-footer"><button class="btn btn-secondary" data-action="close-modal">Close</button><button class="btn btn-primary" data-action="print-order" data-id="${esc(order.id)}" data-type="${type}" data-width="${width}">${icon('printer', 16)} ${directPrinterIsReady() ? 'Seedha print' : mobilePdfMode ? 'Khula' : 'Print'} ${type === 'bill' ? 'bill' : 'parchi'}${mobilePdfMode ? ` PDF` : ''}</button></div>`, 'wide');
  }

  /* CSV and backup export */
  function csvCell(value) {
    let text = String(value ?? '');
    if (/^[=+\-@]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }

  function csvRow(values) {
    return values.map(csvCell).join(',');
  }

  function downloadFile(filename, content, mime = 'text/csv;charset=utf-8') {
    const blob = new Blob([mime.includes('csv') ? '\ufeff' : '', content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function safeFileName(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'counter';
  }

  function ordersCsvContent(orders) {
    const lines = [csvRow(['Invoice', 'Order', 'Kaam ki tareekh', 'Samay', 'Status', 'Type', 'Table', 'Customer', 'Item', 'Item count', 'Paisa', 'Subtotal', 'Chhoot', 'Tax', 'Total', 'Created at', 'Delivered at'])];
    orders.forEach(order => lines.push(csvRow([
      order.invoiceNo, invoiceOrderNumber(order.number), order.dayKey, formatTime(order.createdAt), statusLabel(order.status), orderTypeLabel(order.orderType),
      order.tableNo, order.customerName, order.items.map(item => `${item.qty} x ${item.name}`).join('; '), orderItemCount(order), paymentLabel(order.paymentMethod),
      order.subtotal, order.discount, order.tax, order.total, order.createdAt, order.deliveredAt || ''
    ])));
    return lines.join('\r\n');
  }

  function exportHistoryCsv() {
    const orders = historyOrders();
    if (!orders.length) return toast('Export karne layak koi order nahi.', 'info');
    downloadFile(`${safeFileName(state.settings.cafeName)}-orders-${todayKey()}.csv`, ordersCsvContent(orders));
    toast(`${orders.length} orders exported to CSV.`, 'success');
  }

  function exportAllOrdersCsv() {
    const orders = [...state.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (!orders.length) return toast('Abhi koi order save nahi hua.', 'info');
    downloadFile(`${safeFileName(state.settings.cafeName)}-all-orders-${todayKey()}.csv`, ordersCsvContent(orders));
    toast('Saare order export ho gaye.', 'success');
  }

  function exportDayCsv(dateKey) {
    if (!isValidDateKey(dateKey)) return;
    const summary = summarizeDay(dateKey);
    const day = getDayRecord(dateKey);
    const lines = [
      csvRow([state.settings.cafeName, 'Roz ki sale ka summary']),
      csvRow(['Kaam ka din', dateKey]),
      csvRow(['Status', isDayClosed(dateKey) ? 'Band' : 'Khula']),
      csvRow(['Closed at', day?.closedAt || '']),
      csvRow(['Delivery wali sale', summary.sales]),
      csvRow(['De diye order', summary.orderCount]),
      csvRow(['Bike hue item', summary.itemCount]),
      csvRow(['Average order', summary.averageOrder]),
      csvRow(['Cash', summary.payments.cash.amount]),
      csvRow(['UPI', summary.payments.upi.amount]),
      csvRow(['Card', summary.payments.card.amount]),
      csvRow(['Chhoot', summary.discount]),
      csvRow(['GST / tax', summary.tax]),
      csvRow(['Cancel hue order', summary.cancelledCount]),
      csvRow(['Chalu order', summary.activeCount]),
      '',
      csvRow(['Order', 'Samay', 'Status', 'Type', 'Table / customer', 'Item', 'Paisa', 'Total'])
    ];
    summary.orders.slice().sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)).forEach(order => lines.push(csvRow([
      invoiceOrderNumber(order.number), formatTime(order.createdAt), statusLabel(order.status), orderTypeLabel(order.orderType),
      order.tableNo ? `Table ${order.tableNo}` : order.customerName, order.items.map(item => `${item.qty} x ${item.name}`).join('; '), paymentLabel(order.paymentMethod), order.total
    ])));
    downloadFile(`${safeFileName(state.settings.cafeName)}-day-${dateKey}.csv`, lines.join('\r\n'));
    toast(`Summary for ${shortDate(dateKey)} exported.`, 'success');
  }

  function exportMonthCsv(monthKey) {
    if (!isValidMonthKey(monthKey)) return;
    const summary = summarizeMonth(monthKey);
    const lines = [
      csvRow([state.settings.cafeName, 'Monthly sales summary']),
      csvRow(['Mahina', monthLabel(monthKey)]),
      csvRow(['Total sale', summary.sales]),
      csvRow(['De diye order', summary.orderCount]),
      csvRow(['Bike hue item', summary.itemCount]),
      csvRow(['Average order', summary.averageOrder]),
      '',
      csvRow(['Tareekh', 'Din', 'Din ka status', 'De diye order', 'Bike hue item', 'Cash', 'UPI', 'Card', 'Chhoot', 'Tax', 'Total sale'])
    ];
    summary.rows.forEach(row => lines.push(csvRow([
      row.dateKey, dateFromKey(row.dateKey).toLocaleDateString('en-IN', { weekday: 'long' }), isDayClosed(row.dateKey) ? 'Band' : 'Khula',
      row.orderCount, row.itemCount, row.payments.cash.amount, row.payments.upi.amount, row.payments.card.amount, row.discount, row.tax, row.sales
    ])));
    const monthOrders = state.orders.filter(order => order.dayKey.startsWith(monthKey)).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    if (monthOrders.length) {
      lines.push('', ordersCsvContent(monthOrders));
    }
    downloadFile(`${safeFileName(state.settings.cafeName)}-monthly-${monthKey}.csv`, lines.join('\r\n'));
    toast(`${monthLabel(monthKey)} report exported.`, 'success');
  }

  function exportBackup() {
    const backup = { ...state, exportedAt: new Date().toISOString(), app: 'Counter Cafe Billing' };
    downloadFile(`${safeFileName(state.settings.cafeName)}-backup-${todayKey()}.json`, JSON.stringify(backup, null, 2), 'application/json');
    toast('Backup download requested. Check Downloads and keep the JSON file somewhere safe.', 'info');
  }

  function validateBackup(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.products) || !Array.isArray(raw.orders)) {
      throw new Error('This file is not a valid Counter backup. Please choose a JSON backup downloaded from Settings.');
    }
    return normalizeState(raw);
  }

  function handleImportFile(file) {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) return toast('This backup is too large. Maximum size is 15 MB.', 'error');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = JSON.parse(String(reader.result));
        pendingImportState = validateBackup(raw);
        confirmDialog({
          title: 'Restore this backup?',
          message: 'Restoring will replace the cafe details, menu, orders, and reports currently saved on this device. Download a backup of the current data first if you want to keep it.',
          confirmLabel: 'Restore & replace data',
          danger: true,
          extraHtml: `<div class="import-summary"><div><strong>${pendingImportState.products.length}</strong><span>Menu ke item</span></div><div><strong>${pendingImportState.orders.length}</strong><span>Order</span></div><div><strong>${Object.keys(pendingImportState.days).length}</strong><span>Din ka record</span></div></div><div class="notice">${icon('file', 15)}<span>${esc(pendingImportState.settings.cafeName)} · Backup file: ${esc(file.name)}</span></div>`,
          onConfirm: () => {
            const previousState = state;
            state = pendingImportState;
            pendingImportState = null;
            ensureTodayRecord();
            saveState();
            if (storageFailed) {
              state = previousState;
              return toast('Restore could not be saved. The current records were kept. Check browser storage and retry.', 'error');
            }
            ui.printAfterSave = state.settings.autoPrintKitchen;
            ui.category = 'Saare item';
            ui.historyDate = 'today';
            ui.historyStatus = 'all';
            ui.search = '';
            navigate('new-order');
            toast('Backup wapas aa gaya.', 'success');
          }
        });
      } catch (error) {
        pendingImportState = null;
        toast(error.message || 'The backup could not be read.', 'error');
      }
    };
    reader.onerror = () => toast('The selected file could not be read.', 'error');
    reader.readAsText(file);
  }

  /* Mobile more menu and installation */
  function openMoreMenu() {
    showModal(`
      <div class="modal-header"><div><h2>More options</h2><p>Manage your menu, printer, and local data.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body"><div class="mobile-more-grid">
        <button class="mobile-more-button" data-action="navigate" data-view="menu">${icon('menu', 20)} Menu items</button>
        <button class="mobile-more-button" data-action="navigate" data-view="settings">${icon('settings', 20)} Settings</button>
        <button class="mobile-more-button" data-action="export-backup">${icon('download', 20)} Backup data</button>
        <button class="mobile-more-button" data-action="print-test">${icon('printer', 20)} Test printer</button>
      </div></div>
      <div class="modal-footer"><button class="btn btn-secondary btn-block" data-action="close-modal">Close</button></div>`);
  }

  async function installApp() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
    } else {
      showModal(`
        <div class="modal-header"><div><h2>Add Counter to your home screen</h2><p>Use it like a regular cafe billing app.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon('x', 18)}</button></div>
        <div class="modal-body"><div class="help-steps">
          <div class="help-step"><span class="help-step-number">1</span><div><strong>Android · Chrome</strong><p>Open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.</p></div></div>
          <div class="help-step"><span class="help-step-number">2</span><div><strong>iPhone · Safari</strong><p>Tap Share, then “Add to Home Screen”.</p></div></div>
          <div class="help-step"><span class="help-step-number">3</span><div><strong>Keep taking backups</strong><p>The app can work offline after its first visit, but data remains in this device's browser storage.</p></div></div>
        </div></div>
        <div class="modal-footer"><button class="btn btn-primary btn-block" data-action="close-modal">Got it</button></div>`);
    }
  }

  /* Event handlers */
  function handleClick(event) {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;
    const value = target.dataset.value;
    const date = target.dataset.date;

    switch (action) {
      case 'navigate': navigate(target.dataset.view); break;
      case 'open-more': openMoreMenu(); break;
      case 'close-modal': closeModal(); break;
      case 'confirm-modal': {
        const callback = modalConfirmCallback;
        const values = { cancelReason: document.getElementById('cancelReason')?.value || '' };
        modalConfirmCallback = null;
        closeModal();
        if (callback) callback(values);
        break;
      }
      case 'set-category': ui.category = target.dataset.category; renderProductArea(); break;
      case 'add-product': addProductToCart(id); break;
      case 'cart-qty': changeCartQuantity(id, Number(target.dataset.delta)); break;
      case 'clear-cart':
        if (!state.draft.items.length) return;
        confirmDialog({ title: 'Order khali karna hai?', message: 'All items in the current draft will be removed. Confirmed orders in history will not change.', confirmLabel: 'Order khali karo', danger: true, onConfirm: () => { state.draft = defaultDraft(); ui.extrasOpen = false; saveState(); renderProductArea(); renderCart(); toast('Order khali ho gaya.', 'success'); } });
        break;
      case 'set-order-type': state.draft.orderType = value === 'takeaway' ? 'takeaway' : 'dine-in'; saveState(); renderCart(); break;
      case 'set-payment': state.draft.paymentMethod = value; saveState(); renderCart(); break;
      case 'set-pay-mode': state.draft.payMode = value === 'online' ? 'online' : 'offline'; saveState(); renderCart(); break;
      case 'open-import': openImportModal(); break;
      case 'admin-login': doAdminLogin(); break;
      case 'clear-upi-qr': state.settings.upiQr = ''; saveState(); renderMain(); toast('UPI QR hata diya.', 'info'); break;
      case 'import-lookup': lookupImport(document.getElementById('importCode')?.value || ''); break;
      case 'import-accept': acceptImportedOrder(); break;
      case 'start-scan': startQrScan(); break;
      case 'toggle-extras': ui.extrasOpen = !ui.extrasOpen; break;
      case 'open-cart': openCart(); break;
      case 'close-cart': closeCart(); break;
      case 'place-order': placeOrder(); break;
      case 'view-order': openOrderDetail(id); break;
      case 'ready-order': markOrderReady(id); break;
      case 'deliver-order': markOrderDelivered(id); break;
      case 'cancel-order': cancelOrder(id); break;
      case 'print-order': printOrder(id, target.dataset.type || 'kitchen', target.dataset.width || null); break;
      case 'browser-print-order': printOrder(id, target.dataset.type || 'kitchen', target.dataset.width || null, true); break;
      case 'open-thermal-pdf': openThermalPdf(id, target.dataset.type || 'bill', target.dataset.width || state.settings.printerWidth, false); break;
      case 'download-thermal-pdf': openThermalPdf(id, target.dataset.type || 'bill', target.dataset.width || state.settings.printerWidth, true); break;
      case 'share-whatsapp': shareOnWhatsApp(id, target.dataset.type || 'bill'); break;
      case 'open-sample-pdf': openThermalPdf('sample', 'bill', state.settings.printerWidth, false); break;
      case 'connect-direct-serial': connectDirectPrinter('serial'); break;
      case 'connect-direct-usb': connectDirectPrinter('usb'); break;
      case 'connect-direct-ble': connectDirectPrinter('ble'); break;
      case 'disconnect-direct-printer': disconnectDirectPrinter(); break;
      case 'test-direct-print': testDirectPrint(); break;
      case 'preview-receipt': openReceiptPreview(id, target.dataset.type || 'bill'); break;
      case 'receipt-preview-type': ui.receiptPreviewType = value === 'kitchen' ? 'kitchen' : 'bill'; renderReceiptPreviewModal(); break;
      case 'receipt-preview-width': ui.receiptPreviewWidth = value === '58' ? '58' : '80'; renderReceiptPreviewModal(); break;
      case 'set-kitchen-filter': ui.kitchenFilter = value; renderMain(); break;
      case 'go-kitchen': ui.kitchenFilter = 'active'; navigate('orders'); break;
      case 'clear-history-filters': ui.historySearch = ''; ui.historyDate = 'all'; ui.historyCustomDate = ''; ui.historyStatus = 'all'; renderMain(); break;
      case 'export-history': exportHistoryCsv(); break;
      case 'set-report-tab': ui.reportTab = value; renderMain(); break;
      case 'show-daily-history': ui.reportTab = 'daily'; renderMain(); break;
      case 'change-order-payment': {
        const order = getOrder(id);
        if (!order || order.status === 'cancelled' || isDayClosed(order.dayKey)) return toast('This payment record is locked.', 'error');
        if (!['cash', 'upi', 'card'].includes(value)) return;
        order.paymentMethod = value;
        saveState();
        renderAll();
        openOrderDetail(id);
        toast(`Payment method updated to ${paymentLabel(value)}.`, 'success');
        break;
      }
      case 'view-day': openDayDetail(date); break;
      case 'view-jump-date': openDayDetail(document.getElementById('jumpReportDate')?.value || todayKey()); break;
      case 'view-day-orders': ui.historyDate = 'custom'; ui.historyCustomDate = date; ui.historyStatus = 'all'; ui.historySearch = ''; navigate('history'); break;
      case 'close-day': openCloseDayModal(date || todayKey()); break;
      case 'confirm-close-day': closeDay(date); break;
      case 'reopen-day': reopenDay(date); break;
      case 'print-day': printDay(date); break;
      case 'export-day': exportDayCsv(date); break;
      case 'export-month': exportMonthCsv(target.dataset.month || ui.reportMonth); break;
      case 'toggle-month-days': ui.showAllMonthDays = !ui.showAllMonthDays; document.getElementById('monthlyReportContent').innerHTML = monthlyReportContentHtml(); break;
      case 'add-product-modal': openProductModal(); break;
      case 'edit-product-modal': openProductModal(id); break;
      case 'delete-product': deleteProduct(id); break;
      case 'choose-emoji':
        ui.selectedEmoji = target.dataset.emoji;
        document.getElementById('productEmojiCustom').value = ui.selectedEmoji;
        document.querySelectorAll('.emoji-option').forEach(button => button.classList.toggle('selected', button.dataset.emoji === ui.selectedEmoji));
        break;
      case 'export-backup': exportBackup(); break;
      case 'import-backup': document.getElementById('importFile').click(); break;
      case 'export-all-orders': exportAllOrdersCsv(); break;
      case 'print-test': closeModal(); setTimeout(() => triggerPrint(testReceiptInner()), 100); break;
      case 'install-app': installApp(); break;
      default: break;
    }
  }

  function handleInput(event) {
    const target = event.target;
    if (target.id === 'productSearch') {
      ui.search = target.value;
      renderProductArea();
    } else if (target.id === 'historySearch') {
      ui.historySearch = target.value;
      renderHistoryResults();
    } else if (target.id === 'menuSearch') {
      ui.menuSearch = target.value;
      renderManageProductGrid();
    } else if (target.dataset.draftField) {
      const field = target.dataset.draftField;
      if (field === 'discount') {
        const value = Number(target.value);
        state.draft.discount = Number.isFinite(value) ? Math.max(0, roundMoney(value)) : 0;
        saveState();
        updateCartTotals();
      } else if (['tableNo', 'customerName', 'note'].includes(field)) {
        state.draft[field] = target.value.slice(0, field === 'note' ? 500 : field === 'customerName' ? 80 : 30);
        saveState();
      }
    }
  }

  function handleChange(event) {
    if (event.target && event.target.id === 'settingsUpiQr') {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      readQrImage(file).then(dataUrl => {
        if (!dataUrl) return toast('Yeh photo padh nahi paaye. Doosri photo try karo.', 'error');
        state.settings.upiQr = dataUrl;
        saveState();
        const box = document.getElementById('upiQrPreview');
        if (box) box.innerHTML = `<img src="${dataUrl}" alt="UPI QR"><button type="button" class="text-button" data-action="clear-upi-qr">QR hatao</button>`;
        toast('UPI QR lag gaya. Online order par dikhega.', 'success');
      });
      return;
    }
    const target = event.target;
    const change = target.dataset.change;
    if (change === 'print-after') {
      ui.printAfterSave = target.checked;
    } else if (change === 'history-date') {
      ui.historyDate = target.value;
      renderHistoryResults();
    } else if (change === 'history-status') {
      ui.historyStatus = target.value;
      renderHistoryResults();
    } else if (change === 'product-availability') {
      const product = getProduct(target.dataset.id);
      if (!product) return;
      product.available = target.checked;
      if (!product.available) {
        state.draft.items = state.draft.items.filter(item => item.productId !== product.id);
        if (!state.draft.items.length) state.draft.discount = 0;
      }
      saveState();
      renderManageProductGrid();
      renderMobileCartBar();
      toast(`${product.name} is now ${product.available ? 'available' : 'unavailable'}.`, 'success');
    } else if (change === 'direct-baud-rate') {
      state.settings.directBaudRate = Number(target.value) || 9600;
      saveState();
    } else if (target.id === 'reportMonth') {
      ui.reportMonth = isValidMonthKey(target.value) ? target.value : currentMonthKey();
      renderMain();
    } else if (target.id === 'importFile') {
      handleImportFile(target.files?.[0]);
      target.value = '';
    }
  }

  function handleSubmit(event) {
    if (event.target.id === 'productForm') {
      event.preventDefault();
      saveProductFromForm();
    } else if (event.target.id === 'cafeSettingsForm') {
      event.preventDefault();
      saveCafeSettings();
    } else if (event.target.id === 'billingSettingsForm') {
      event.preventDefault();
      saveBillingSettings();
    }
  }

  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
  document.addEventListener('submit', handleSubmit);
  document.getElementById('modalRoot').addEventListener('click', event => {
    if (event.target.classList.contains('modal-backdrop')) closeModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (ui.cartOpen) closeCart();
      else if (document.getElementById('modalRoot').children.length) closeModal();
    }
    if (event.key === '/' && ui.view === 'new-order' && !ui.cartOpen && !document.getElementById('modalRoot').children.length && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      document.getElementById('productSearch')?.focus();
    }
    if (event.key === 'Table' && document.getElementById('modalRoot').children.length) {
      const modal = document.querySelector('.modal');
      const focusable = [...modal.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')].filter(element => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('hashchange', () => location.reload());

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
  });

  window.addEventListener('online', () => { renderTopbar(); toast('You are back online. Your local records are safe.', 'success'); });
  window.addEventListener('offline', () => toast('You are offline. Billing still works and orders will save on this device.', 'info'));

  setInterval(() => {
    document.querySelectorAll('.elapsed-time[data-created]').forEach(element => {
      element.textContent = relativeTime(element.dataset.created);
      const card = element.closest('.kitchen-order-card');
      if (card && card.querySelector('.order-time')) {
        const isReady = card.classList.contains('ready');
        card.querySelector('.order-time').classList.toggle('late', elapsedMinutes(element.dataset.created) >= 20 && !isReady);
      }
    });
  }, 60000);

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(error => console.info('Offline cache not available in this environment:', error.message));
    });
  }

  if (SYNC) {
    if (PANEL === 'admin') {
      if (SYNC.signedIn()) { loadRemoteBasics().then(startSyncPoll); }
      else { setTimeout(openAdminLogin, 400); }
    } else {
      loadRemoteBasics();
    }
  }

  if (PANEL === 'admin') {
    ui.view = 'orders';
    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink) manifestLink.setAttribute('href', 'manifest-admin.webmanifest');
  }
  renderAll();
  if (window.ThermalPrinter && state.settings.directPrintEnabled) {
    ThermalPrinter.restoreSavedPrinter(state.settings.directBaudRate).then(status => {
      if (status.connected) {
        state.settings.directPrinterType = status.type;
        state.settings.directPrinterName = status.name;
        saveState();
        renderSaveStatus();
        if (ui.view === 'settings') renderMain();
      }
    });
  }
  if (startupWarning) setTimeout(() => toast(startupWarning, 'error'), 600);
  if (storageFailed) setTimeout(() => toast('Browser storage is unavailable. Please allow site storage and download a backup before closing.', 'error'), 700);
})();
