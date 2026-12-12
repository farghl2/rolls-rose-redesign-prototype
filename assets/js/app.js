/* Rolls Rose redesign prototype: shared app shell
   - SVG icon sprite (replaces the 670 KB Font Awesome JS)
   - header, footer, drawers, WhatsApp float, toasts
   - EN/AR switching (data-en / data-ar), light/dark theme
   - cart state in localStorage, search suggestions, same-day countdown */
(function () {
  const D = window.RR_DATA;
  /* seasonal theme: settings.season makes the campaign available (null = never);
     visitors can switch it off and on with the New Year toggle (saved as rr_season_on) */
  const SEASON_KEY = D.settings.season || null;
  const ALL_OCCASIONS = D.occasions.slice(), ALL_FAQS = D.faqs.slice();
  let SEASON = null;
  function applySeasonState(on) {
    SEASON = SEASON_KEY && on ? SEASON_KEY : null;
    if (SEASON) document.documentElement.dataset.season = SEASON; else delete document.documentElement.dataset.season;
    /* mutate in place: pages keep references to these arrays */
    D.occasions.splice(0, D.occasions.length, ...ALL_OCCASIONS.filter((o) => SEASON || !o.season));
    D.faqs.splice(0, D.faqs.length, ...ALL_FAQS.filter((f) => SEASON || !f.season));
  }
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked: keep working in memory */ } }
  };
  applySeasonState(LS.get('rr_season_on', true));

  /* ---------- state ---------- */
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || LS.get('rr_lang', 'en');
  if (!['en', 'ar'].includes(lang)) lang = 'en';
  let cart = LS.get('rr_cart', []);
  let wishlist = LS.get('rr_wish', []);
  const listeners = [];

  const t = (en, ar) => (lang === 'ar' ? ar : en);
  const nameOf = (o) => (lang === 'ar' ? o.ar : o.en);
  const fmt = (n) => Number(n).toLocaleString('en-US') + ' ' + t('EGP', 'ج.م');
  const byId = (id) => D.products.find((p) => p.id === +id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- icons ---------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bag: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    heart: '<path d="M12 20s-7-4.4-9-9.2C1.7 7.4 4 4 7.4 4c2 0 3.4 1.1 4.6 2.6C13.2 5.1 14.6 4 16.6 4 20 4 22.3 7.4 21 10.8 19 15.6 12 20 12 20Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19 14 10"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    wallet: '<path d="M4 7h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11"/><circle cx="16" cy="13" r="1.3"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8Zm0 0s2-5 4.5-3.5S15 8 12 8Z"/>',
    balloon: '<path d="M12 3a6 6 0 0 1 6 6c0 4-3 7-6 7s-6-3-6-7a6 6 0 0 1 6-6Z"/><path d="M12 16v1m0 0c0 2-2 2-2 4"/>',
    vase: '<path d="M9 3h6M10 3v3c-3 2-4 5-4 8a6 6 0 0 0 12 0c0-3-1-6-4-8V3"/>',
    teddy: '<circle cx="12" cy="13" r="6"/><circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="10" cy="12" r=".6"/><circle cx="14" cy="12" r=".6"/><path d="M11 15.5h2"/>',
    rings: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="m10 5 2-2 2 2"/>',
    cake: '<path d="M4 21h16V12H4zM4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0"/><path d="M12 12V8M12 5.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5Z"/>',
    flower: '<circle cx="12" cy="9" r="2.5"/><path d="M12 6.5C12 3 15 3 15 5.5S12 9 12 9 9 8 9 5.5 12 3 12 6.5Z"/><path d="M12 11.5V21M12 16c-3 0-5-2-5-4 3 0 5 2 5 4Zm0 1c3 0 5-2 5-4-3 0-5 2-5 4Z"/>',
    veil: '<path d="M12 3c-4 0-6 3-6 6v12h12V9c0-3-2-6-6-6Z"/><path d="M9 9c1 1 5 1 6 0"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
    baby: '<circle cx="12" cy="10" r="6"/><path d="M9.5 9.5h.01M14.5 9.5h.01M10 12.5c1 1 3 1 4 0"/><path d="M8 18l-1 3M16 18l1 3"/>',
    sorry: '<path d="M4 5h16v11H9l-5 4z"/><path d="M12 13s-3-1.8-3-3.6A1.6 1.6 0 0 1 12 9a1.6 1.6 0 0 1 3 .4C15 11.2 12 13 12 13Z"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2L9 9.5Z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M12 12 4 7.5M12 12l8-4.5M12 12v9"/>',
    home: '<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/>'
  };
  /* payment method logos (simplified marks, drawn inline: no extra requests) */
  const PAY = {
    visa: '<rect width="46" height="30" rx="6" fill="#fff"/><text x="23" y="20" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="800" font-style="italic" fill="#1A1F71" letter-spacing=".5">VISA</text>',
    mastercard: '<rect width="46" height="30" rx="6" fill="#fff"/><circle cx="19" cy="15" r="8" fill="#EB001B"/><circle cx="27" cy="15" r="8" fill="#F79E1B"/><path d="M23 8.1a8 8 0 0 1 0 13.8 8 8 0 0 1 0-13.8Z" fill="#FF5F00"/>',
    meeza: '<rect width="46" height="30" rx="6" fill="#fff"/><text x="23" y="19.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="800" fill="#0D6B3D">meeza</text><rect x="12" y="22" width="22" height="2" rx="1" fill="#E3A22B"/>',
    instapay: '<rect width="46" height="30" rx="6" fill="#4B1D6E"/><text x="23" y="19" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="8.6" font-weight="800" fill="#fff">InstaPay</text>',
    vodafone: '<rect width="46" height="30" rx="6" fill="#E60000"/><circle cx="14" cy="15" r="7" fill="#fff"/><path d="M15.6 11.2c-1.9.2-3.4 1.8-3.4 3.8 0 2.1 1.6 3.6 3.3 3.6 1.5 0 2.6-1.2 2.6-2.6 0-1.6-1.3-2.4-2.7-2.6.1-.9.3-1.6.2-2.2Z" fill="#E60000"/><text x="32" y="18.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="7.5" font-weight="800" fill="#fff">Cash</text>',
    applepay: '<rect width="46" height="30" rx="6" fill="#000"/><text x="23" y="19" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif" font-size="9" font-weight="600" fill="#fff">Apple Pay</text>',
    cod: '<rect width="46" height="30" rx="6" fill="#E9F7EF"/><rect x="9" y="9" width="28" height="13" rx="2.5" fill="none" stroke="#15803D" stroke-width="1.6"/><circle cx="23" cy="15.5" r="3" fill="none" stroke="#15803D" stroke-width="1.6"/>'
  };
  const PAY_NAMES = { visa: 'Visa', mastercard: 'Mastercard', meeza: 'Meeza', instapay: 'InstaPay', vodafone: 'Vodafone Cash', applepay: 'Apple Pay', cod: 'Cash on delivery' };
  const payLogo = (k) => `<svg class="pay-logo" viewBox="0 0 46 30" role="img" aria-label="${PAY_NAMES[k]}">${PAY[k]}</svg>`;
  const payLogos = (keys) => `<span class="pay-logos">${keys.map(payLogo).join('')}</span>`;

  /* animated empty-state illustrations (play once; themed with CSS variables) */
  function emptyArt(kind = 'search') {
    const ground = '<ellipse class="ea-ground" cx="120" cy="164" rx="86" ry="9"/>';
    const sparkles = '<g class="ea-sparkles"><path d="M40 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M200 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle cx="208" cy="92" r="3"/><circle cx="30" cy="104" r="2.5"/></g>';
    const petal = '<path class="ea-petal" d="M0 0c6-8 18-6 18 2S8 14 0 0z" transform="translate(150 20)"/>';
    let body = '';
    if (kind === 'search') {
      body = `<g class="ea-vase"><path class="ea-fill" d="M92 72h56c2 0 3 2 2 4-6 10-6 20 2 34 9 16 6 40-14 50H102c-20-10-23-34-14-50 8-14 8-24 2-34-1-2 0-4 2-4z"/>
        <path class="ea-line" d="M92 72h56M98 72c0-6 4-10 22-10s22 4 22 10"/>
        <path class="ea-stem" d="M120 62c-2-14 6-24 14-30"/><path class="ea-leaf" d="M128 42c8-6 16-4 18 0-6 6-12 6-18 0z"/></g>
        ${petal}
        <g class="ea-lens"><circle class="ea-lens-glass" cx="176" cy="112" r="20"/><path class="ea-line ea-thick" d="M190 126l16 16"/></g>`;
    } else if (kind === 'cart') {
      body = `<g class="ea-bag"><path class="ea-fill" d="M78 70h84l8 92H70z"/><path class="ea-line" d="M100 70v-8a20 20 0 0 1 40 0v8"/>
        <path class="ea-accent" d="M70 110h100v10H70z" opacity=".9"/><path class="ea-accent" d="M114 104c-10-10-22-4-16 6h16zm12 0c10-10 22-4 16 6h-16z"/></g>
        <path class="ea-heart" d="M120 52s-10-6-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 7-10 13-10 13z"/>`;
    } else {
      body = `<g class="ea-404"><text x="120" y="118" text-anchor="middle" class="ea-num">4<tspan class="ea-zero">0</tspan>4</text></g>
        <g class="ea-wilt"><path class="ea-stem" d="M120 160c0-30 2-46 14-58"/><circle class="ea-rose" cx="138" cy="98" r="12"/><path class="ea-leaf" d="M121 136c-10-4-14-10-12-14 8 0 12 6 12 14z"/></g>
        ${petal}`;
    }
    return `<svg class="empty-art empty-art--${kind}" viewBox="0 0 240 180" role="img" aria-hidden="true">${ground}${sparkles}${body}</svg>`;
  }

  const icon = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const ROSE_LOGO = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><g fill="currentColor"><path d="M20 6c-6 0-10 4.5-10 10 0 5 3.6 9 8.6 10.3V34h2.8v-7.7C26.4 25 30 21 30 16c0-5.5-4-10-10-10Zm0 3.2c2.6 0 4.6 1.3 5.5 3.3-1.9-.8-4.2-.6-5.5.7-1.3-1.3-3.6-1.5-5.5-.7.9-2 2.9-3.3 5.5-3.3Zm-6.7 6.9c1.7-1.5 4.8-1.3 6.7.7 1.9-2 5-2.2 6.7-.7-.2 4.3-3.2 7.4-6.7 7.4s-6.5-3.1-6.7-7.4Z"/><path d="M17.5 30c-2.3-.4-4.4-1.6-5.5-3.6 2.3.1 4.3 1 5.5 2.4V30Zm5 0v-1.2c1.2-1.4 3.2-2.3 5.5-2.4-1.1 2-3.2 3.2-5.5 3.6Z" opacity=".75"/></g></svg>`;

  /* ---------- i18n ---------- */
  function applyLang(root = document) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.querySelectorAll('[data-en]').forEach((el) => {
      const v = el.getAttribute('data-' + lang);
      if (v == null) return;
      if (el.hasAttribute('data-html')) el.innerHTML = v; else el.textContent = v;
    });
    root.querySelectorAll('[data-en-ph]').forEach((el) => { el.placeholder = el.getAttribute('data-' + lang + '-ph'); });
    root.querySelectorAll('[data-en-aria]').forEach((el) => { el.setAttribute('aria-label', el.getAttribute('data-' + lang + '-aria')); });
    root.querySelectorAll('[data-en-title]').forEach((el) => { if (el.tagName === 'TITLE') document.title = el.getAttribute('data-' + lang + '-title'); });
    const tt = document.querySelector('title[data-en-title]');
    if (tt) document.title = tt.getAttribute('data-' + lang + '-title');
  }
  function setLang(l) {
    lang = l; LS.set('rr_lang', l);
    const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(null, '', u);
    applyLang(); renderShell(); listeners.forEach((fn) => fn()); splitWords();
  }

  /* ---------- theme ---------- */
  const themeSaved = LS.get('rr_theme', null);
  if (themeSaved) document.documentElement.dataset.theme = themeSaved;
  const isDark = () => {
    const th = document.documentElement.dataset.theme;
    return th ? th === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };
  function toggleTheme() {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next; LS.set('rr_theme', next); renderShell();
  }

  /* ---------- cart ---------- */
  const lineKey = (l) => [l.id, l.v || 0, (l.addons || []).slice().sort().join('+')].join('|');
  function lineUnitPrice(l) {
    const p = byId(l.id); if (!p) return 0;
    const base = p.variants ? p.variants[l.v || 0].price : p.price;
    const add = (l.addons || []).reduce((s, k) => s + (D.addOns.find((a) => a.key === k)?.price || 0), 0);
    return base + add;
  }
  const cartCount = () => cart.reduce((s, l) => s + l.qty, 0);
  const cartSubtotal = () => cart.reduce((s, l) => s + lineUnitPrice(l) * l.qty, 0);
  function saveCart() { LS.set('rr_cart', cart); updateCartBadge(); renderCart(); listeners.forEach((fn) => fn('cart')); }
  function addToCart(id, v = 0, qty = 1, addons = [], opts = {}) {
    const line = { id: +id, v, qty, addons };
    const ex = cart.find((l) => lineKey(l) === lineKey(line));
    if (ex) ex.qty = Math.min(20, ex.qty + qty); else cart.push(line);
    const done = () => {
      saveCart();
      const b = document.querySelector('.cart-btn .badge-count');
      if (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
      if (!opts.silent) setTimeout(() => openDrawer('cart-drawer'), 260);
    };
    if (opts.silent) return done();
    flyToCart(lastPress, done);
  }

  /* ---------- motion ---------- */
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastPress = null;
  document.addEventListener('pointerdown', (e) => { lastPress = e.target; }, true);

  /* the product photo flies into the cart icon (finite; skipped under reduced motion) */
  function flyToCart(from, done) {
    const src = from?.closest?.('.card')?.querySelector('.card-media img') || (from && document.getElementById('main-img'));
    const target = document.querySelector('.cart-btn');
    if (reduce() || !src || !target || !src.animate) return done();
    const a = src.getBoundingClientRect(); const b = target.getBoundingClientRect();
    const size = Math.min(a.width, 220);
    const clone = document.createElement('img'); clone.src = src.currentSrc || src.src; clone.className = 'fly'; clone.alt = '';
    Object.assign(clone.style, { width: size + 'px', height: size * 1.2 + 'px', left: a.left + (a.width - size) / 2 + 'px', top: a.top + (a.height - size * 1.2) / 2 + 'px' });
    document.body.appendChild(clone);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2); const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    clone.animate([
      { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1, borderRadius: '18px' },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.35 - 80}px) scale(.55) rotate(-8deg)`, opacity: 1, borderRadius: '40px', offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.08) rotate(-16deg)`, opacity: .4, borderRadius: '50%' }
    ], { duration: 760, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { clone.remove(); done(); };
  }

  /* scroll reveals: tag elements as they appear, reveal once */
  const REVEAL_SEL = '.section-head, .card, .occ-card, .cat, .step, .review, .budget-band, .faq-group, .page-title, .acc, .timeline li, .statement-grid, .reviews, .summary-items';
  let io = null;
  function setupReveal() {
    if (reduce() || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('motion');
    io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target; el.classList.add('is-in'); io.unobserve(el);
      /* hand control back to the component's own hover transitions once revealed */
      setTimeout(() => { el.setAttribute('data-revealed', ''); el.removeAttribute('data-reveal'); el.classList.remove('is-in'); }, 1000 + (parseInt(el.style.getPropertyValue('--d')) || 0));
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const tag = (root) => {
      if (document.body.dataset.shell === 'checkout') return;
      root.querySelectorAll?.(REVEAL_SEL).forEach((el) => {
        if (el.hasAttribute('data-reveal') || el.hasAttribute('data-revealed') || el.closest('.drawer')) return;
        const sibs = [...el.parentElement.children].filter((c) => c.matches(REVEAL_SEL));
        el.style.setProperty('--d', (Math.max(0, sibs.indexOf(el)) % 6) * 80 + 'ms');
        el.setAttribute('data-reveal', ''); io.observe(el);
      });
    };
    const main = document.getElementById('main');
    if (main) { tag(main); new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && tag(n.parentElement || n)))).observe(main, { childList: true, subtree: true }); }
  }

  /* split [data-split] headings into words that rise from a mask */
  function splitWords() {
    if (reduce()) return;
    document.querySelectorAll('[data-split]').forEach((el) => {
      let i = 0;
      const wrap = (txt) => txt.split(/(\s+)/).map((w) => (/^\s+$/.test(w) || !w ? w : `<span class="w"><span style="--i:${i++}">${w}</span></span>`)).join('');
      el.innerHTML = [...el.childNodes].map((n) => n.nodeType === 3 ? wrap(n.textContent) : `<${n.tagName.toLowerCase()}>${wrap(n.textContent)}</${n.tagName.toLowerCase()}>`).join('');
      el.classList.remove('split'); void el.offsetWidth; el.classList.add('split');
    });
  }

  /* subtle pointer depth on the hero (CSS translate, so it doesn't fight the entrance animations) */
  function heroDepth() {
    const m = document.querySelector('.hero-media');
    if (!m || reduce() || !matchMedia('(hover: hover)').matches) return;
    const layers = m.querySelectorAll('[data-depth]');
    m.addEventListener('pointermove', (e) => {
      const r = m.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5; const y = (e.clientY - r.top) / r.height - .5;
      layers.forEach((l) => { const d = +l.dataset.depth; l.style.translate = `${x * d}px ${y * d}px`; });
    });
    m.addEventListener('pointerleave', () => layers.forEach((l) => { l.style.translate = '0 0'; }));
  }

  /* rose-petal burst for the order confirmation */
  function petals() {
    if (reduce()) return;
    const box = document.createElement('div'); box.className = 'petals'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = Array.from({ length: 34 }, () => {
      const left = Math.random() * 100, x = (Math.random() - .5) * 240, r = 360 + Math.random() * 540, dur = 2.2 + Math.random() * 1.6, delay = Math.random() * .6, s = .7 + Math.random() * .8;
      return `<span class="petal" style="left:${left}%;--x:${x}px;--r:${r}deg;--dur:${dur}s;--delay:${delay}s;scale:${s}"></span>`;
    }).join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 4500);
  }

  /* product image morphs into the product page (cross-document view transition) */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="product.html"]'); if (!a) return;
    const img = a.closest('.card')?.querySelector('.card-media img'); if (img) img.style.viewTransitionName = 'product-hero';
  });
  window.addEventListener('pageshow', () => document.querySelectorAll('.card-media img').forEach((i) => { i.style.viewTransitionName = ''; }));

  /* header gains depth once you scroll */
  window.addEventListener('scroll', () => document.querySelector('.site-header')?.classList.toggle('is-scrolled', scrollY > 12), { passive: true });
  function setQty(i, q) {
    if (q < 1) return removeLine(i);
    cart[i].qty = Math.min(20, q); saveCart();
  }
  function removeLine(i) {
    const removed = cart.splice(i, 1)[0]; saveCart();
    toast(t('Item removed', 'تم حذف المنتج'), t('Undo', 'تراجع'), () => { cart.splice(i, 0, removed); saveCart(); });
  }
  function updateCartBadge() {
    document.querySelectorAll('.cart-btn .badge-count').forEach((b) => { const c = cartCount(); b.textContent = c || ''; b.dataset.count = c; });
  }
  function lineMeta(l) {
    const p = byId(l.id); const parts = [];
    if (p.variants) parts.push(nameOf(p.variants[l.v || 0]));
    (l.addons || []).forEach((k) => { const a = D.addOns.find((x) => x.key === k); if (a) parts.push('+ ' + nameOf(a)); });
    return parts.join(' · ');
  }
  function renderCart() {
    const body = document.getElementById('cart-body'); const foot = document.getElementById('cart-foot');
    if (!body) return;
    if (!cart.length) {
      body.innerHTML = `<div class="empty-state">${emptyArt('cart')}<p><strong>${t('Your cart is empty', 'السلة فاضية')}</strong></p><p>${t('Find the perfect bouquet for your occasion.', 'لاقي البوكيه المناسب لمناسبتك.')}</p><a class="btn" href="shop.html">${t('Shop bestsellers', 'تسوّق الأكثر مبيعاً')}</a></div>`;
      foot.hidden = true; return;
    }
    foot.hidden = false;
    body.innerHTML = cart.map((l, i) => {
      const p = byId(l.id);
      return `<div class="cart-line">
        <img src="${p.img}" alt="${esc(nameOf(p))}" width="76" height="92" loading="lazy">
        <div><h3>${esc(nameOf(p))}</h3><div class="meta">${esc(lineMeta(l))}</div>
          <div class="qty" role="group" aria-label="${t('Quantity', 'الكمية')}">
            <button type="button" data-q="${i}" data-d="-1" aria-label="${t('Decrease', 'تقليل')}">${icon('minus')}</button>
            <output aria-live="polite">${l.qty}</output>
            <button type="button" data-q="${i}" data-d="1" aria-label="${t('Increase', 'زيادة')}">${icon('plus')}</button>
          </div></div>
        <div style="text-align:end;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end">
          <span class="price">${fmt(lineUnitPrice(l) * l.qty)}</span>
          <button type="button" class="link-btn" data-rm="${i}">${t('Remove', 'حذف')}</button></div>
      </div>`;
    }).join('') + `<div class="cart-extras"><p class="label">${t('Complete the gift', 'كمّل الهدية')}</p>
      <div class="cart-addons">${D.addOns.slice(0, 3).map((a) => `<button type="button" class="cart-addon" data-cart-addon="${a.key}"><span class="ic">${icon(a.icon)}</span><span class="name">${esc(nameOf(a))}</span><span class="price">+${fmt(a.price)}</span></button>`).join('')}</div>
      <p class="free-hint">${icon('clock')}<span>${t('Pick your delivery date & 2-hour slot at checkout.', 'اختار يوم التوصيل وفترة الساعتين في صفحة الدفع.')}</span></p></div>`;
    const sub = cartSubtotal();
    foot.innerHTML = `<div class="totals"><div class="grand"><span>${t('Subtotal', 'المجموع الفرعي')}</span><span>${fmt(sub)}</span></div>
      <div class="muted"><span>${t('Delivery', 'التوصيل')}</span><span>${t('from', 'من')} ${fmt(130)}</span></div></div>
      <a class="btn btn--block cart-cta" href="checkout.html">${t('Checkout', 'إتمام الطلب')} ${icon('arrow', 'flip-rtl')}</a>
      <button type="button" class="link-btn cart-continue" data-close>${t('Continue shopping', 'كمّل تسوّق')}</button>`;
  }

  /* ---------- drawers ---------- */
  let lastFocus = null;
  function openDrawer(id) {
    const d = document.getElementById(id); if (!d) return;
    lastFocus = document.activeElement;
    d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false');
    document.querySelector('.scrim').classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => (d.querySelector('[data-autofocus]') || d.querySelector('button, a, input'))?.focus(), 60);
  }
  function closeDrawers() {
    document.querySelectorAll('.drawer.is-open').forEach((d) => { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); });
    document.querySelector('.scrim')?.classList.remove('is-open');
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  }

  /* ---------- toast ---------- */
  function toast(msg, actionLabel, action) {
    const r = document.querySelector('.toast-region'); if (!r) return;
    const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
    el.innerHTML = `<span>${esc(msg)}</span>` + (actionLabel ? `<button type="button">${esc(actionLabel)}</button>` : '');
    if (action) el.querySelector('button').onclick = () => { action(); el.remove(); };
    r.appendChild(el); setTimeout(() => el.remove(), 5000);
  }

  /* ---------- product card ---------- */
  function stars(r = 5) { return '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r)); }
  function productCard(p, opts = {}) {
    const fav = wishlist.includes(p.id);
    const sub = [p.roses ? t(`${p.roses} roses`, `${p.roses} وردة`) : null, nameOf(D.types.find((x) => x.key === p.type))].filter(Boolean).join(' · ');
    const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    const href = `product.html?id=${p.id}`;
    return `<article class="card">
      <div class="card-media">
        <img src="${p.img}" alt="${esc(nameOf(p))}: ${esc(sub)}" width="400" height="500" loading="lazy" decoding="async">
        ${off || (SEASON === 'newyear' && p.occasions.includes('newyear')) ? `<div class="card-badges">${SEASON === 'newyear' && p.occasions.includes('newyear') ? `<span class="pill pill--ny">✦ ${t('New Year pick', 'اختيار رأس السنة')}</span>` : ''}${off ? `<span class="pill pill--sale" dir="ltr">-${off}%</span>` : ''}</div>` : ''}
        <button type="button" class="icon-btn card-fav" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${t('Save to wishlist', 'أضف للمفضلة')}">${icon('heart')}</button>
        ${opts.quick === false ? '' : `<div class="card-quick"><button type="button" class="btn btn--block btn--sm" data-add="${p.id}">${icon('bag')}${t('Add to cart', 'أضف للسلة')}</button></div>`}
      </div>
      <div class="card-body">
        <h3 class="card-title"><a href="${href}">${esc(nameOf(p))}</a></h3>
        <div class="card-price">${p.variants ? `<span class="muted" style="font-size:var(--fs-xs)">${t('from', 'من')}</span>` : ''}<span class="price">${fmt(p.price)}</span>${p.was ? `<span class="was">${fmt(p.was)}</span>` : ''}</div>
        <button type="button" class="btn btn--ghost btn--sm card-add" data-add="${p.id}">${t('Add to cart', 'أضف للسلة')}</button>
      </div>
    </article>`;
  }

  /* ---------- search ---------- */
  function searchProducts(q) {
    q = q.trim().toLowerCase(); if (q.length < 2) return [];
    const words = q.split(/\s+/);
    return D.products.filter((p) => {
      const hay = [p.en, p.ar, p.cat, p.type, ...p.colors, ...p.colors.map((c) => D.colors.find((x) => x.key === c)?.ar), ...p.occasions.map((o) => { const oc = D.occasions.find((x) => x.key === o); return oc.en + ' ' + oc.ar; }), p.roses ? p.roses + ' roses وردة' : ''].join(' ').toLowerCase();
      return words.every((w) => hay.includes(w));
    }).slice(0, 6);
  }
  function bindSearch(input, box) {
    let sel = -1;
    const render = () => {
      const res = searchProducts(input.value);
      if (input.value.trim().length < 2) { box.classList.remove('is-open'); return; }
      box.innerHTML = res.length ? res.map((p, i) => `<a href="product.html?id=${p.id}" role="option" aria-selected="${i === sel}"><img src="${p.img}" alt="" width="44" height="44" loading="lazy"><span><span class="s-name">${esc(nameOf(p))}</span><br><span class="s-price">${fmt(p.price)}</span></span></a>`).join('')
        + `<a href="shop.html?q=${encodeURIComponent(input.value)}" style="justify-content:center;font-size:var(--fs-sm);font-weight:600">${t('See all results', 'كل النتائج')} ${icon('arrow', 'flip-rtl')}</a>`
        : `<div class="suggest-empty">${t('No results. Try “red”, “box” or “wedding”, or', 'مفيش نتائج. جرّب "أحمر" أو "بوكس" أو "فرح"، أو')} <a href="https://wa.me/${D.settings.whatsapp}" style="color:var(--accent-text);font-weight:600">${t('ask us on WhatsApp', 'اسألنا على واتساب')}</a></div>`;
      box.classList.add('is-open');
    };
    input.addEventListener('input', () => { sel = -1; render(); });
    input.addEventListener('focus', render);
    input.addEventListener('keydown', (e) => {
      const items = [...box.querySelectorAll('a[role=option]')];
      if (e.key === 'ArrowDown') { sel = Math.min(items.length - 1, sel + 1); render(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(-1, sel - 1); render(); e.preventDefault(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (sel >= 0 && items[sel]) location.href = items[sel].href; else location.href = 'shop.html?q=' + encodeURIComponent(input.value); }
      else if (e.key === 'Escape') { box.classList.remove('is-open'); }
    });
    document.addEventListener('click', (e) => { if (!box.contains(e.target) && e.target !== input) box.classList.remove('is-open'); });
  }

  /* ---------- same-day countdown ---------- */
  function cairoNow() {
    const s = new Date().toLocaleString('en-US', { timeZone: 'Africa/Cairo' });
    return new Date(s);
  }
  function cutoffInfo() {
    const now = cairoNow(); const cut = new Date(now); cut.setHours(D.settings.cutoffHour, 0, 0, 0);
    const ms = cut - now;
    if (ms <= 0) return { sameDay: false, text: '' };
    const h = Math.floor(ms / 3.6e6), m = Math.floor((ms % 3.6e6) / 6e4);
    return { sameDay: true, h, m, text: lang === 'ar' ? `${h} س ${m} د` : `${h}h ${m}m` };
  }

  /* ---------- shell ---------- */
  const NAV = [
    { href: 'index.html', en: 'Home', ar: 'الرئيسية' },
    { href: 'shop.html', en: 'Shop all', ar: 'كل المنتجات' },
    { href: 'new-year.html', en: 'New Year', ar: 'رأس السنة', cls: 'nav-ny', season: 'newyear' },
    { href: 'shop.html?occasion=love', en: 'Love', ar: 'حب' },
    { href: 'shop.html?cat=boxes', en: 'Boxes', ar: 'بوكسات' },
    { href: 'shop.html?cat=wedding', en: 'Weddings', ar: 'أفراح' },
    { href: 'faq.html', en: 'Help', ar: 'مساعدة' }
  ];
  function currentNav(href) {
    const here = location.pathname.split('/').pop() || 'index.html';
    const [file, q] = href.split('?');
    if (file !== here) return false;
    if (!q) return !location.search || here !== 'shop.html';
    return location.search.includes(q);
  }

  /* New Year line in the announcement bar: links to the campaign, counts down in days and hours */
  function announceNY() {
    const i = RR.ny.info(); const n = RR.ny.num;
    const left = i.celebrating ? '' : t(` · <b class="ny-left">${i.d}d ${i.h}h</b> to go`, ` · فاضل <b class="ny-left">${n(i.d)} يوم ${n(i.h)} ساعة</b>`);
    return `<a class="announce-ny" href="new-year.html"><span class="star" aria-hidden="true">✦</span><span>${i.celebrating
      ? t(`Happy New Year ${i.year}! Same-day delivery is open from 10 AM`, `سنة سعيدة ${n(i.year)}! التوصيل في نفس اليوم متاح من ١٠ الصبح`)
      : t(`Happy New Year! Hold your Dec 31 delivery slot`, `سنة سعيدة! احجز ميعاد توصيل ٣١ ديسمبر`)}${left}</span></a><span class="announce-sep hide-sm" aria-hidden="true"></span>`;
  }
  function footerNY() {
    if (SEASON !== 'newyear' || !window.RR?.ny) return '';
    const i = RR.ny.info();
    return `<div class="footer-ny"><div><span class="k">✦ ${t('From all of us at Rolls Rose', 'من كل فريق رولز روز')}</span>
      <strong>${t(`Happy New Year. Here’s to a ${i.year} full of roses.`, `كل سنة وانتم طيبين. وعقبال ${RR.ny.num(i.year)} مليانة ورد.`)}</strong></div>
      <a class="btn btn--gold btn--sm" href="new-year.html">${t('Shop New Year', 'تسوّق رأس السنة')} ${icon('arrow', 'flip-rtl')}</a></div>`;
  }

  function renderShell() {
    const mode = document.body.dataset.shell || 'full';
    const head = document.getElementById('site-header');
    const c = cutoffInfo();
    if (head && mode === 'full') {
      head.innerHTML = `
      <div class="announce"><div class="container">${SEASON === 'newyear' && window.RR?.ny ? announceNY() : ''}<span class="announce-day ${SEASON === 'newyear' ? 'hide-sm' : ''}">${icon('truck')}<span>${c.sameDay
        ? t(`Same-day delivery in Cairo & Giza. Order within <strong>${c.text}</strong>`, `توصيل في نفس اليوم في القاهرة والجيزة. اطلب خلال <strong>${c.text}</strong>`)
        : t('Order now for delivery tomorrow from 10 AM. Cairo & Giza', 'اطلب دلوقتي والتوصيل بكرة من ١٠ الصبح. القاهرة والجيزة')}</span></span></div></div>
      <header class="site-header"><div class="header-shell"><div class="header-row">
        <button type="button" class="icon-btn menu-btn" data-open="menu-drawer" aria-label="${t('Open menu', 'فتح القائمة')}">${icon('menu')}</button>
        <a class="brand" href="index.html" aria-label="Rolls Rose ${t('home', 'الرئيسية')}">${ROSE_LOGO}<span class="brand-name">Rolls <span>Rose</span></span></a>
        <nav class="main-nav" aria-label="${t('Main', 'الرئيسية')}">${NAV.slice(1).filter((n) => !n.season || n.season === SEASON).map((n) => `<a href="${n.href}" ${n.cls ? `class="${n.cls}"` : ''} ${currentNav(n.href) ? 'aria-current="page"' : ''}>${nameOf(n)}</a>`).join('')}</nav>
        <div class="header-search" role="search">${icon('search')}<input type="search" id="hs-input" autocomplete="off" aria-label="${t('Search flowers', 'ابحث عن ورد')}" placeholder="${t('Search “red 50”, “box”, “wedding”…', 'ابحث "أحمر ٥٠"، "بوكس"، "فرح"…')}"><div class="suggest" id="hs-suggest" role="listbox"></div></div>
        <div class="header-actions">
          <button type="button" class="icon-btn search-btn" data-open="menu-drawer" aria-label="${t('Search', 'بحث')}">${icon('search')}</button>
          <button type="button" class="icon-btn lang-btn" data-lang aria-label="${t('Switch to Arabic', 'التبديل للإنجليزية')}">${t('عربي', 'EN')}</button>
          <button type="button" class="icon-btn" data-theme-toggle aria-label="${isDark() ? t('Switch to light mode', 'الوضع الفاتح') : t('Switch to dark mode', 'الوضع الداكن')}">${icon(isDark() ? 'sun' : 'moon')}</button>
          <a class="icon-btn hide-sm" href="track.html" aria-label="${t('Track order / account', 'تتبع الطلب / حسابي')}">${icon('user')}</a>
          <button type="button" class="icon-btn cart-btn" data-open="cart-drawer" aria-label="${t('Open cart', 'فتح السلة')}">${icon('bag')}<span class="badge-count"></span></button>
        </div>
      </div></div></header>`;
      bindSearch(document.getElementById('hs-input'), document.getElementById('hs-suggest'));
    }
    if (head && mode === 'checkout') {
      head.innerHTML = `<header class="site-header checkout-header"><div class="header-shell"><div class="header-row">
        <a class="brand" href="index.html" aria-label="Rolls Rose ${t('home', 'الرئيسية')}">${ROSE_LOGO}<span class="brand-name">Rolls <span>Rose</span></span></a>
        <div class="flex"><span class="secure hide-sm">${icon('lock')}${t('Secure checkout', 'دفع آمن')}</span>
        <button type="button" class="icon-btn lang-btn" data-lang>${t('عربي', 'EN')}</button>
        <button type="button" class="icon-btn" data-theme-toggle aria-label="${t('Toggle theme', 'تغيير المظهر')}">${icon(isDark() ? 'sun' : 'moon')}</button></div>
      </div></div></header>`;
    }

    const foot = document.getElementById('site-footer');
    if (foot) {
      foot.innerHTML = `<footer class="site-footer"><div class="container">
        ${footerNY()}
        <div class="footer-grid">
          <div class="footer-brand"><a class="brand" href="index.html">${ROSE_LOGO}<span class="brand-name">Rolls <span>Rose</span></span></a>
            <p class="mt-5">${t('Luxury roses, arranged by hand in Cairo and delivered to your door, at the time you choose.', 'ورد فاخر بيتنسّق بإيدينا في القاهرة ويوصل لحد الباب في الميعاد اللي تختاره.')}</p>
            <div class="socials"><a href="${D.settings.instagram}" aria-label="Instagram" rel="noopener">${icon('instagram')}</a><a href="${D.settings.facebook}" aria-label="Facebook" rel="noopener">${icon('facebook')}</a><a href="https://wa.me/${D.settings.whatsapp}" aria-label="WhatsApp" rel="noopener">${icon('whatsapp')}</a></div></div>
          <div><h3>${t('Shop', 'تسوّق')}</h3><ul>
            ${D.categories.map((c) => `<li><a href="shop.html?cat=${c.key}">${nameOf(c)}</a></li>`).join('')}
            ${SEASON === 'newyear' ? `<li><a href="new-year.html">${t("New Year's Eve", 'ليلة رأس السنة')}</a></li>` : ''}
            <li><a href="shop.html?occasion=mothers">${t("Mother's Day", 'عيد الأم')}</a></li></ul></div>
          <div><h3>${t('Help', 'مساعدة')}</h3><ul>
            <li><a href="faq.html">${t('FAQ', 'الأسئلة الشائعة')}</a></li>
            <li><a href="track.html">${t('Track your order', 'تتبع طلبك')}</a></li>
            <li><a href="faq.html#delivery">${t('Delivery & areas', 'التوصيل والمناطق')}</a></li>
            <li><a href="faq.html#payment">${t('Cancellation & refunds', 'الإلغاء والاسترداد')}</a></li>
            <li><a href="faq.html#custom">${t('Weddings & custom orders', 'الأفراح والطلبات الخاصة')}</a></li></ul></div>
          <div><h3>${t('Contact', 'تواصل معنا')}</h3><ul class="footer-contact">
            <li>${icon('phone')}<a href="tel:${D.settings.phone}" dir="ltr">${D.settings.phone}</a></li>
            <li>${icon('mail')}<a href="mailto:${D.settings.email}">${D.settings.email}</a></li>
            <li>${icon('clock')}<span>${t(D.settings.hoursEn, D.settings.hoursAr)}</span></li>
            <li>${icon('pin')}<span>${t('Cairo, Egypt · showroom address TBC', 'القاهرة، مصر · عنوان المعرض لاحقاً')}</span></li></ul></div>
        </div>
        <div class="footer-word" aria-hidden="true">Rolls <em>Rose</em></div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} Rolls Rose. ${t('All rights reserved.', 'جميع الحقوق محفوظة.')}</span>
          <div aria-label="${t('Payment methods', 'طرق الدفع')}">${payLogos(['visa', 'mastercard', 'meeza', 'instapay', 'vodafone', 'applepay', 'cod'])}</div>
          <span class="proto-note">${icon('info')}${t('Redesign prototype. Sample reviews and some proposed content.', 'نموذج تصميم. التقييمات ومحتوى بعض الأجزاء للعرض فقط.')}</span></div>
      </div></footer>`;
    }

    /* drawers, scrim, toasts, WhatsApp: one per page */
    let layer = document.getElementById('rr-layer');
    if (!layer) { layer = document.createElement('div'); layer.id = 'rr-layer'; document.body.appendChild(layer); }
    const prod = document.body.dataset.product ? byId(document.body.dataset.product) : null;
    const waText = prod ? t(`Hi Rolls Rose, I'm interested in ${prod.en}: ${location.href}`, `أهلاً رولز روز، مهتم بـ ${prod.ar}: ${location.href}`) : t('Hi Rolls Rose, I have a question', 'أهلاً رولز روز، عندي استفسار');
    const hour = cairoNow().getHours(); const online = hour >= 10 && hour < 22;
    layer.innerHTML = `
      <div class="scrim" data-close></div>
      <aside class="drawer" id="cart-drawer" aria-hidden="true" aria-labelledby="cart-title" role="dialog" aria-modal="true">
        <div class="drawer-head"><h2 id="cart-title">${t('Your cart', 'سلة المشتريات')}</h2><button type="button" class="icon-btn" data-close aria-label="${t('Close', 'إغلاق')}" data-autofocus>${icon('close')}</button></div>
        <div class="drawer-body" id="cart-body"></div><div class="drawer-foot" id="cart-foot"></div></aside>
      <aside class="drawer drawer--start" id="menu-drawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="${t('Menu', 'القائمة')}">
        <div class="drawer-head">${ROSE_LOGO.replace('brand-mark', 'brand-mark')}<button type="button" class="icon-btn" data-close aria-label="${t('Close', 'إغلاق')}">${icon('close')}</button></div>
        <div class="drawer-body"><div class="mobile-search">${icon('search')}<input type="search" id="ms-input" data-autofocus autocomplete="off" aria-label="${t('Search flowers', 'ابحث عن ورد')}" placeholder="${t('Search flowers…', 'ابحث عن ورد…')}"><div class="suggest" id="ms-suggest" role="listbox"></div></div>
          <nav class="mobile-nav">${NAV.filter((n) => !n.season || n.season === SEASON).map((n) => `<a href="${n.href}" ${n.cls ? `class="${n.cls}"` : ''}>${nameOf(n)} ${icon('chevron', 'flip-rtl')}</a>`).join('')}<a href="track.html">${t('Track order', 'تتبع الطلب')} ${icon('chevron', 'flip-rtl')}</a></nav>
          <div class="flex mt-6"><button type="button" class="btn btn--ghost btn--sm" data-theme-toggle>${icon(isDark() ? 'sun' : 'moon')}${isDark() ? t('Light mode', 'الوضع الفاتح') : t('Dark mode', 'الوضع الداكن')}</button><button type="button" class="btn btn--ghost btn--sm" data-lang>${icon('globe')}${t('العربية', 'English')}</button></div>
          <p class="label mt-6">${t('Shop by occasion', 'تسوّق حسب المناسبة')}</p>
          <div class="flex wrap">${D.occasions.slice(0, 6).map((o) => `<a class="chip" href="shop.html?occasion=${o.key}">${nameOf(o)}</a>`).join('')}</div></div></aside>
      <div class="toast-region" aria-live="polite"></div>
      ${document.body.dataset.shell === 'checkout' ? '' : `<a class="wa-float" href="https://wa.me/${D.settings.whatsapp}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener" aria-label="${t('Chat on WhatsApp', 'كلمنا واتساب')}">${icon('whatsapp')}<span class="wa-text">${t('Chat with us', 'كلمنا')}<span class="wa-status">${online ? t('Online, replies in minutes', 'متاحين، بنرد خلال دقايق') : t('We reply from 10 AM', 'بنرد من ١٠ الصبح')}</span></span></a>`}`;
    const ms = document.getElementById('ms-input'); if (ms) bindSearch(ms, document.getElementById('ms-suggest'));
    renderCart(); updateCartBadge();
  }

  /* ---------- global events ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-open],[data-close],[data-lang],[data-theme-toggle],[data-add],[data-fav],[data-q],[data-rm],[data-cart-addon]');
    if (!el) return;
    if (el.hasAttribute('data-open')) { openDrawer(el.dataset.open); }
    else if (el.hasAttribute('data-close')) { closeDrawers(); }
    else if (el.hasAttribute('data-lang')) { setLang(lang === 'ar' ? 'en' : 'ar'); }
    else if (el.hasAttribute('data-theme-toggle')) { toggleTheme(); }
    else if (el.hasAttribute('data-add')) { e.preventDefault(); addToCart(el.dataset.add); }
    else if (el.hasAttribute('data-fav')) {
      e.preventDefault(); const id = +el.dataset.fav;
      wishlist = wishlist.includes(id) ? wishlist.filter((x) => x !== id) : [...wishlist, id]; LS.set('rr_wish', wishlist);
      el.setAttribute('aria-pressed', wishlist.includes(id));
      toast(wishlist.includes(id) ? t('Saved to your wishlist', 'اتحفظ في المفضلة') : t('Removed from wishlist', 'اتشال من المفضلة'));
    }
    else if (el.hasAttribute('data-q')) { const i = +el.dataset.q; setQty(i, cart[i].qty + +el.dataset.d); }
    else if (el.hasAttribute('data-rm')) { removeLine(+el.dataset.rm); }
    else if (el.hasAttribute('data-cart-addon')) {
      const last = cart[cart.length - 1]; if (!last) return;
      last.addons = [...new Set([...(last.addons || []), el.dataset.cartAddon])]; saveCart();
      toast(t('Added to your gift', 'اتضاف للهدية'));
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawers(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => renderShell());

  /* ---------- public API ---------- */
  window.RR = {
    D, t, nameOf, fmt, byId, esc, icon, ROSE_LOGO, productCard, addToCart, openDrawer, closeDrawers, toast,
    cutoffInfo, cairoNow, lineUnitPrice, lineMeta, stars, petals, payLogos, emptyArt,
    get season() { return SEASON; }, seasonKey: SEASON_KEY, setSeason, get lang() { return lang; }, get cart() { return cart; }, clearCart() { cart = []; saveCart(); },
    cartSubtotal, onChange(fn) { listeners.push(fn); }, applyLang, LS
  };

  /* switch the season live: copy swaps (rr:season listeners) run first, then the shell and pages re-render */
  function setSeason(on) {
    LS.set('rr_season_on', !!on); applySeasonState(!!on);
    document.dispatchEvent(new CustomEvent('rr:season', { detail: { season: SEASON } }));
    applyLang(); renderShell(); listeners.forEach((fn) => fn('season')); splitWords();
  }

  /* boot */
  document.addEventListener('DOMContentLoaded', () => {
    applyLang(); renderShell(); setupReveal(); splitWords(); heroDepth();
    setInterval(() => {
      const a = document.querySelector('.announce strong'); const c = cutoffInfo(); if (a && c.sameDay) a.textContent = c.text;
      const ny = document.querySelector('.announce .ny-left'); if (ny && RR.ny) { const i = RR.ny.info(); ny.textContent = lang === 'ar' ? `${RR.ny.num(i.d)} يوم ${RR.ny.num(i.h)} ساعة` : `${i.d}d ${i.h}h`; }
    }, 30000);
  });
})();
