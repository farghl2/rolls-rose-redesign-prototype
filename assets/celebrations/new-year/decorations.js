/* Rolls Rose: New Year celebration layer
   Places the art from art.js around the existing UI without changing it:
     - a lush pine garland band across the top (baubles, warm lights, a satin bow), swags down the corners
     - home hero: warm backdrop, gold firework bursts, confetti, 3D gold "Happy New Year" lettering with a
       Santa hat, a balloon bunch, gift piles and a snowman
     - small gift piles on the footer's top corners
     - a toggle (bottom corner + phone menu) that switches the whole New Year experience off and on
   Decorative layers are aria-hidden and pointer-events: none; motion is CSS transform/opacity only.
   Needs app.js (RR.season, RR.setSeason), new-year.js and art.js. */
(function () {
  const RR = window.RR, A = window.NYART;
  if (!RR || !A || !RR.seasonKey) return;

  const { t } = RR;
  const NS = 'data-nyd';

  function layer(cls, html, where, how = 'append') {
    const el = document.createElement('div'); el.className = cls; el.setAttribute(NS, ''); el.setAttribute('aria-hidden', 'true'); el.innerHTML = html;
    if (how === 'before') where.parentNode.insertBefore(el, where); else where[how](el);
    return el;
  }

  /* ---------- garland band ---------- */
  let builtWidth = 0;
  function bandHeight() { return innerWidth < 768 ? 46 : innerWidth < 1200 ? 58 : 70; }
  function buildTop() {
    const W = document.documentElement.clientWidth, band = bandHeight();
    builtWidth = W;
    const { svg, lights } = A.garland(W, band);
    /* a handful of lights twinkle on their own compositor layer */
    const r = A.rng(3);
    const glints = lights.filter(() => r() < .28).slice(0, 40)
      .map(([x, y], i) => `<i class="nyd-glint" style="left:${Math.round(x)}px;top:${Math.round(y)}px;--d:${(-(i * .37) % 3).toFixed(2)}s"></i>`).join('');
    document.documentElement.style.setProperty('--nyd-band', band + 'px');
    layer('nyd-top', `${svg}${glints}`, document.body, 'prepend');
  }

  /* ---------- home hero ---------- */
  function buildHero() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const pal = { gold: ['#F2C46B', '#F7DB9A', '#FFF3D6', '#E8B04E'], peach: ['#F7C3A3', '#F9D9B8', '#FFF1E0', '#F2A98A'], rose: ['#F58BA0', '#F9C0CB', '#FFE9EE', '#F2C46B'] };
    const bursts = [[38, 3, 1.15, 'peach', 0], [56, -2, .95, 'gold', 1.8], [90, 4, 1, 'peach', 3.2], [4, 20, .85, 'gold', 4.4], [99, 30, .9, 'rose', 2.4], [47, 36, .6, 'gold', 5.4]]
      .map(([x, y, s, p, d], i) => `<span class="nyd-burst ${i > 2 ? 'nyd-lite' : ''}" style="left:${x}%;top:${y}%;--s:${s};--d:${d}s">${A.burst(11 + i * 7, pal[p])}</span>`).join('');
    const r = A.rng(5);
    const kinds = ['gold', 'gold', 'silver', 'red', 'gold', 'red'];
    const confetti = Array.from({ length: 38 }, (_, i) => {
      const k = kinds[i % kinds.length], x = (r() * 100).toFixed(1), y = (r() * 96).toFixed(1), rot = Math.round(r() * 360), s = (.7 + r() * .7).toFixed(2);
      return `<i class="nyd-cf nyd-cf--${k} ${i % 3 ? '' : 'nyd-lite'}" style="left:${x}%;top:${y}%;--r:${rot}deg;--sc:${s}"></i>`;
    }).join('');
    const falling = Array.from({ length: 14 }, (_, i) => {
      const k = kinds[(i + 2) % kinds.length];
      return `<i class="nyd-fall nyd-cf--${k} ${i > 6 ? 'nyd-lite' : ''}" style="left:${((i * 41 + 9) % 100)}%;--dur:${14 + (i * 5) % 9}s;--delay:${-(i * 2.1).toFixed(1)}s;--x:${((i * 37) % 120) - 60}px"></i>`;
    }).join('');
    const sparkles = [[30, 12, 1.2], [9, 40, .9], [62, 18, 1], [83, 30, .8], [22, 74, 1], [70, 88, .9], [4, 66, .7]]
      .map(([x, y, s], i) => `<i class="nyd-star ${i > 3 ? 'nyd-lite' : ''}" style="left:${x}%;top:${y}%;--sc:${s};--d:${-(i * .9).toFixed(1)}s"></i>`).join('');

    layer('nyd-hero', `<div class="nyd-hero__bg"></div>${bursts}${sparkles}${confetti}${falling}`, hero, 'prepend');

    const words = RR.lang === 'ar' ? ['سنة', 'سعيدة'] : ['Happy', 'New Year'];
    layer('nyd-hero-front', `
      <div class="container nyd-hero__wrap">
        <div class="nyd-letter" lang="${RR.lang}">
          <span class="nyd-letter__hat">${A.hat()}</span>
          <span class="nyd-letter__l1" data-t="${words[0]}">${words[0]}</span>
          <span class="nyd-letter__l2" data-t="${words[1]}">${words[1]}</span>
          <svg class="nyd-letter__swash" viewBox="0 0 400 40" aria-hidden="true"><defs><linearGradient id="nyd-sw" x1="0" x2="1"><stop offset="0" stop-color="#C99634" stop-opacity="0"/><stop offset=".25" stop-color="#F3CF78"/><stop offset=".7" stop-color="#C99634"/><stop offset="1" stop-color="#F6DA8C" stop-opacity="0"/></linearGradient></defs><path d="M6 30 C120 8 260 6 394 18 C270 14 130 18 10 34Z" fill="url(#nyd-sw)"/></svg>
          <i class="nyd-letter__star"></i><i class="nyd-letter__star nyd-letter__star--2"></i>
        </div>
      </div>
      <span class="nyd-balloons">${A.balloons()}</span>
      <span class="nyd-pile nyd-pile--left">${A.pileLeft()}</span>
      <span class="nyd-pile nyd-pile--right">${A.pileRight()}</span>
      <span class="nyd-snowman">${A.snowman()}</span>`, hero, 'append');
  }

  /* ---------- footer gifts ---------- */
  function buildGround() {
    const foot = document.getElementById('site-footer');
    if (!foot) return;
    layer('nyd-ground', `<span class="nyd-gifts nyd-gifts--start">${A.pileSmall(false)}</span><span class="nyd-gifts nyd-gifts--end">${A.pileSmall(true)}</span>`, foot, 'before');
  }

  /* hat for the WhatsApp button and a sparkle image, as CSS images */
  const SPARK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".5" stop-color="#F3CF78"/><stop offset="1" stop-color="#B8893A"/></linearGradient></defs><path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill="url(#s)"/></svg>';
  const cssImg = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  /* ---------- mount / unmount ---------- */
  let mounted = false, fontLoaded = false;
  function mount() {
    if (mounted) return; mounted = true;
    if (!fontLoaded) {
      const l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Damion&display=swap';
      document.head.appendChild(l); fontLoaded = true;
    }
    document.documentElement.classList.add('nyd-on');
    buildTop(); buildHero(); buildGround();
  }
  function unmount() {
    if (!mounted) return; mounted = false;
    document.querySelectorAll(`[${NS}]`).forEach((el) => el.remove());
    document.documentElement.classList.remove('nyd-on');
  }
  function refresh() { unmount(); if (RR.season) mount(); renderToggle(); }

  /* ---------- toggle ---------- */
  function renderToggle() {
    let btn = document.querySelector('.nyd-toggle');
    if (!btn) {
      btn = document.createElement('button'); btn.type = 'button'; btn.className = 'nyd-toggle'; btn.setAttribute('data-ny-toggle', '');
      document.body.appendChild(btn);
    }
    const on = !!RR.season;
    btn.setAttribute('aria-pressed', on);
    btn.setAttribute('aria-label', t('New Year look', 'شكل رأس السنة'));
    btn.title = on ? t('Switch back to the everyday look', 'ارجع للشكل العادي') : t('Turn on the New Year look', 'شغّل شكل رأس السنة');
    btn.innerHTML = `<span class="nyd-toggle__ic" aria-hidden="true"></span><span class="nyd-toggle__lb">${t('New Year', 'رأس السنة')}</span><span class="nyd-toggle__sw" aria-hidden="true"><span></span></span>`;
    const menuRow = document.querySelector('#menu-drawer .flex.mt-6');
    if (menuRow && !menuRow.querySelector('[data-ny-toggle]')) {
      menuRow.insertAdjacentHTML('beforeend', `<button type="button" class="btn btn--ghost btn--sm nyd-menu-toggle" data-ny-toggle aria-pressed="${on}"><span class="nyd-toggle__ic" aria-hidden="true"></span>${on ? t('New Year: on', 'رأس السنة: شغّال') : t('New Year: off', 'رأس السنة: مقفول')}</button>`);
    }
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-ny-toggle]')) return;
    const on = !RR.season;
    RR.setSeason(on);
    RR.toast(on ? t('New Year look is on', 'شكل رأس السنة اتشغّل') : t('Back to the everyday look', 'رجعنا للشكل العادي'));
  });

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement.style;
    root.setProperty('--nyd-spark', cssImg(SPARK));
    root.setProperty('--nyd-hat', cssImg(A.hat().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')));
    if (RR.season) mount();
    renderToggle();
    /* rebuild the garland for a new width (debounced) */
    let tm = 0;
    addEventListener('resize', () => {
      clearTimeout(tm);
      tm = setTimeout(() => { if (mounted && Math.abs(document.documentElement.clientWidth - builtWidth) > 40) refresh(); }, 250);
    }, { passive: true });
    RR.onChange((w) => { if (w !== 'cart') refresh(); });
  });
})();
