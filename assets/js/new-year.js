/* Rolls Rose: New Year's Eve campaign helpers (shared by index.html and new-year.html)
   - countdown to midnight in Cairo
   - Dec 31 slot board data (demo capacity) and "hold a slot" that pre-fills checkout */
(function () {
  const { t, cairoNow, LS } = window.RR;

  /* which New Year we are counting down to: on Jan 1 we celebrate the one that just started */
  function info() {
    const now = cairoNow();
    const celebrating = now.getMonth() === 0 && now.getDate() === 1;
    const year = celebrating ? now.getFullYear() : now.getFullYear() + 1;
    const target = new Date(year, 0, 1, 0, 0, 0, 0); /* Cairo wall clock, same frame as cairoNow() */
    const eve = `${year - 1}-12-31`;
    const ms = Math.max(0, target - now);
    return {
      year, eve, celebrating, ms,
      d: Math.floor(ms / 864e5), h: Math.floor((ms % 864e5) / 36e5), m: Math.floor((ms % 36e5) / 6e4), s: Math.floor((ms % 6e4) / 1e3)
    };
  }

  const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  const num = (n, pad = 0) => {
    const s = String(n).padStart(pad, '0');
    return RR.lang === 'ar' ? s.replace(/\d/g, (d) => AR_DIGITS[d]) : s;
  };

  /* countdown markup; `cls` picks the hero (ny-count) or banner (banner-count) look */
  function countdownHTML(cls = 'ny-count', withSeconds = true) {
    const units = [['d', t('Days', 'يوم')], ['h', t('Hours', 'ساعة')], ['m', t('Min', 'دقيقة')]];
    if (withSeconds) units.push(['s', t('Sec', 'ثانية')]);
    const i = info();
    return `<div class="${cls}" role="timer" aria-live="off" aria-label="${t(`Countdown to ${i.year}`, `العد التنازلي لـ ${num(i.year)}`)}">${units
      .map(([k, label]) => `<div class="u" data-u="${k}"><b>${num(i[k], 2)}</b><span>${label}</span></div>`).join('')}</div>`;
  }
  /* update every [data-u] digit inside root; only animate the units that changed */
  function tick(root) {
    const i = info();
    root.querySelectorAll('[data-u]').forEach((u) => {
      const b = u.querySelector('b'); const v = num(i[u.dataset.u], 2);
      if (b.textContent !== v) { b.textContent = v; u.classList.remove('tick'); void u.offsetWidth; u.classList.add('tick'); }
    });
    return i;
  }
  function startCountdown(root, onZero) {
    if (!root) return;
    let fired = false;
    const run = () => { const i = tick(root); if (!i.ms && !fired) { fired = true; onZero && onZero(); } };
    run();
    return setInterval(run, 1000);
  }

  /* Dec 31 delivery board: demo capacity per 2-hour slot (from D.slots) */
  const CAP = 40;
  const LEFT = [22, 15, 9, 5, 2, 0];
  function slotBoard() {
    return RR.D.slots.map((s, i) => {
      const left = LEFT[i] ?? CAP;
      return { i, ...s, left, cap: CAP, state: left === 0 ? 'out' : left <= 5 ? 'low' : 'ok' };
    });
  }
  const slotLabel = (s) => {
    const h = (x) => RR.lang === 'ar' ? num(x > 12 ? x - 12 : x) + (x >= 12 ? ' م' : ' ص') : (x > 12 ? x - 12 : x) + (x >= 12 ? ' PM' : ' AM');
    return `${h(s.start)} – ${h(s.end)}`;
  };

  /* holding a slot pre-fills the checkout date and time; checkout shows the held day even beyond its 7-day window */
  function hold(slotIndex) {
    const i = info();
    const hold = { date: i.eve, slot: slotIndex, at: Date.now() };
    LS.set('rr_ny_hold', hold);
    const f = LS.get('rr_checkout', {});
    LS.set('rr_checkout', { ...f, date: i.eve, slot: slotIndex, exact: false });
    return hold;
  }
  function held() {
    const h = LS.get('rr_ny_hold', null);
    return h && h.date === info().eve ? h : null;
  }
  function release() { LS.set('rr_ny_hold', null); }

  /* one confetti burst (gold, champagne and rose); skipped for reduced motion */
  function confetti(host) {
    if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'ny-confetti'; box.setAttribute('aria-hidden', 'true');
    const colors = ['#F6E2A8', '#E6C77D', '#C9A45C', '#F43F6B', '#FFFFFF'];
    box.innerHTML = Array.from({ length: 46 }, () => {
      const left = Math.random() * 100, x = (Math.random() - .5) * 220, r = 360 + Math.random() * 720;
      const dur = 2.4 + Math.random() * 1.8, delay = .2 + Math.random() * .9, c = colors[Math.floor(Math.random() * colors.length)];
      const round = Math.random() > .6 ? 'border-radius:50%;width:7px;height:7px;' : '';
      return `<i style="left:${left}%;background:${c};${round}--x:${x}px;--r:${r}deg;--dur:${dur}s;--delay:${delay}s"></i>`;
    }).join('');
    host.appendChild(box); setTimeout(() => box.remove(), 5200);
  }

  RR.ny = { info, num, countdownHTML, tick, startCountdown, slotBoard, slotLabel, hold, held, release, confetti };

  /* Seasonal markup: while the New Year season is on, page copy swaps to its data-ny-* variants.
     Runs before the shell boots, so applyLang and the headline split pick up the seasonal text.
       data-ny-en / data-ny-ar  replace data-en / data-ar ({Y} becomes the coming year)
       data-ny-href             replaces href
       data-ny-bg               replaces the background image
       data-ny-only             shown only in season (CSS hides it otherwise) */
  const AR = (v) => String(v).replace(/\d/g, (d) => AR_DIGITS[d]);
  const fill = (v, ar) => v.replace(/\{Y\}/g, ar ? AR(info().year) : String(info().year));
  function applySeasonCopy() {
    const on = RR.season === 'newyear';
    document.querySelectorAll('[data-ny-en]').forEach((el) => {
      if (!el.hasAttribute('data-base-en')) { el.setAttribute('data-base-en', el.getAttribute('data-en') || ''); el.setAttribute('data-base-ar', el.getAttribute('data-ar') || ''); }
      el.setAttribute('data-en', on ? fill(el.getAttribute('data-ny-en'), false) : el.getAttribute('data-base-en'));
      el.setAttribute('data-ar', on && el.hasAttribute('data-ny-ar') ? fill(el.getAttribute('data-ny-ar'), true) : el.getAttribute('data-base-ar'));
    });
    document.querySelectorAll('[data-ny-href]').forEach((el) => {
      if (!el.hasAttribute('data-base-href')) el.setAttribute('data-base-href', el.getAttribute('href'));
      el.setAttribute('href', on ? el.getAttribute('data-ny-href') : el.getAttribute('data-base-href'));
    });
    document.querySelectorAll('[data-ny-bg]').forEach((el) => {
      if (!el.hasAttribute('data-base-bg')) el.setAttribute('data-base-bg', el.style.backgroundImage);
      el.style.backgroundImage = on ? `url('${el.getAttribute('data-ny-bg')}')` : el.getAttribute('data-base-bg');
    });
  }
  applySeasonCopy();
  document.addEventListener('rr:season', applySeasonCopy);
})();
