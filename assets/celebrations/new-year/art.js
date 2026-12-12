/* Rolls Rose: New Year celebration art (vector, generated, no image requests)
   Shaded pine made of needles, glossy baubles, 3D gift boxes with satin bows,
   a snowman, glossy balloons, sparkly firework bursts and a Santa hat.
   Every builder returns an SVG string. A seeded random keeps the art identical on every load. */
(function () {
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const f = (n) => Math.round(n * 10) / 10;
  let n = 0; const pre = () => `nya${++n}`;

  /* shared paint: one <defs> per SVG, ids prefixed so several SVGs can live on a page */
  function defs(P) {
    const rad = (id, stops, cx = .36, cy = .3, r = .78) => `<radialGradient id="${P}-${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
    const lin = (id, stops, x2 = 1, y2 = 1) => `<linearGradient id="${P}-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
    return `<defs>
      ${rad('red', [[0, '#FFD6DC'], [.1, '#FF5470'], [.38, '#D3102F'], [.8, '#780617'], [1, '#43020C']])}
      ${rad('gold', [[0, '#FFFCEB'], [.12, '#FBE7A6'], [.42, '#E2B456'], [.8, '#9A691D'], [1, '#5A3B0B']])}
      ${rad('glow', [[0, '#FFF1C4', .95], [.35, '#FFD97A', .45], [1, '#FFD97A', 0]], .5, .5, .5)}
      ${rad('snow', [[0, '#FFFFFF'], [.55, '#F2F6FA'], [1, '#BCC8D6']], .4, .32, .8)}
      ${rad('bred', [[0, '#FFC9D2'], [.18, '#F2344F'], [.62, '#C20B2B'], [1, '#650313']], .34, .28, .85)}
      ${rad('bgold', [[0, '#FFF8DC'], [.2, '#F7D57E'], [.62, '#CE973A'], [1, '#6F4B10']], .34, .28, .85)}
      ${rad('shadow', [[0, '#000', .32], [1, '#000', 0]], .5, .5, .5)}
      ${lin('cap', [[0, '#7E5F22'], [.3, '#F6E2A8'], [.55, '#B8893A'], [.8, '#F3DC9A'], [1, '#6B4E18']], 1, 0)}
      ${lin('satin', [[0, '#7A0A1E'], [.3, '#D81E38'], [.46, '#FF7487'], [.6, '#C8102E'], [1, '#6E0818']], 1, 1)}
      ${lin('ribgold', [[0, '#7E5F22'], [.35, '#F7E3A1'], [.55, '#E0B95E'], [.8, '#F6DD98'], [1, '#7E5F22']], 1, 0)}
      ${lin('ribred', [[0, '#7A0A1E'], [.4, '#E5253F'], [.55, '#FF7A8D'], [.75, '#C8102E'], [1, '#6E0818']], 1, 0)}
      ${lin('rfront', [[0, '#E8273F'], [.55, '#B10F28'], [1, '#760919']])}
      ${lin('rside', [[0, '#7A0919'], [1, '#43040E']], 0, 1)}
      ${lin('rtop', [[0, '#F65369'], [1, '#C9142F']])}
      ${lin('gfront', [[0, '#FBE6A8'], [.5, '#DDB159'], [1, '#A2741F']])}
      ${lin('gside', [[0, '#94681C'], [1, '#5E420F']], 0, 1)}
      ${lin('gtop', [[0, '#FFF1C6'], [1, '#E2BB62']])}
      ${lin('cfront', [[0, '#FFFBF5'], [.6, '#F0E5D6'], [1, '#D6C3AB']])}
      ${lin('cside', [[0, '#CDB89B'], [1, '#A89072']], 0, 1)}
      ${lin('ctop', [[0, '#FFFFFF'], [1, '#F3E9DC']])}
      ${lin('hat', [[0, '#45454C'], [.5, '#1A1A1F'], [1, '#050507']], 1, 0)}
      ${lin('carrot', [[0, '#FFB15C'], [1, '#D9561A']], 1, 1)}
      ${lin('velvet', [[0, '#F03A55'], [.55, '#C10E2B'], [1, '#6E0716']])}
      ${lin('gold3d', [[0, '#FFF3C4'], [.35, '#F3CF78'], [.6, '#C99634'], [1, '#F6DA8C']], 0, 1)}
    </defs>`;
  }

  /* ---------- pine: needles radiating from a path, shaded dark to light ---------- */
  const SHADES = ['#0C2414', '#143A23', '#1D5032', '#28663F', '#3A8150'];
  function pine(pts, thick, r, o = {}) {
    const segs = SHADES.map(() => []), tips = [], density = o.n || 7;
    pts.forEach(([x, y]) => {
      for (let i = 0; i < density; i++) {
        const a = r() * Math.PI * 2, l = thick * (.3 + r() * .34);
        const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l * (o.flat || 1);
        /* needles facing up catch the light */
        let s = Math.floor(r() * 3) + (Math.sin(a) < -.2 ? 2 : 0); s = Math.min(4, s);
        segs[s].push(`M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}`);
        if (r() < .14) tips.push(`M${f(x2)} ${f(y2)}l${f(Math.cos(a) * 3)} ${f(Math.sin(a) * 3)}`);
      }
    });
    const core = 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L');
    return `<path d="${core}" stroke="#091C10" stroke-width="${f(thick * .66)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      + segs.map((s, i) => `<path d="${s.join('')}" stroke="${SHADES[i]}" stroke-width="${i < 2 ? 1.7 : 1.35}" stroke-linecap="round" fill="none"/>`).join('')
      + `<path d="${tips.join('')}" stroke="#86C38B" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".75"/>`;
  }
  const along = (fn, t0, t1, step) => { const out = []; for (let t = t0; t <= t1; t += step) out.push(fn(t)); return out; };

  /* ---------- baubles, lights ---------- */
  function bauble(P, x, y, r, k, str = 0) {
    return `${str ? `<line x1="${f(x)}" y1="${f(y - r - str)}" x2="${f(x)}" y2="${f(y - r)}" stroke="#C9A45C" stroke-width="1"/>` : ''}
      <circle cx="${f(x + r * .18)}" cy="${f(y + r * .24)}" r="${f(r)}" fill="#000" opacity=".18"/>
      <circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${P}-${k})"/>
      <ellipse cx="${f(x + r * .22)}" cy="${f(y + r * .5)}" rx="${f(r * .5)}" ry="${f(r * .17)}" fill="#fff" opacity=".13"/>
      <ellipse cx="${f(x - r * .36)}" cy="${f(y - r * .38)}" rx="${f(r * .24)}" ry="${f(r * .13)}" fill="#fff" opacity=".8" transform="rotate(-38 ${f(x - r * .36)} ${f(y - r * .38)})"/>
      <rect x="${f(x - r * .28)}" y="${f(y - r * 1.18)}" width="${f(r * .56)}" height="${f(r * .3)}" rx="${f(r * .07)}" fill="url(#${P}-cap)"/>`;
  }
  const light = (P, x, y, s = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(8 * s)}" fill="url(#${P}-glow)"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(1.8 * s)}" fill="#FFF8DE"/>`;

  /* ---------- satin bow ---------- */
  function bow(P, cx, cy, s, fill = 'satin') {
    const L = (d) => d.map((v, i) => (i % 2 ? cy + v * s : cx + v * s)).map(f);
    const loop = (m) => { const [a, b, c, d2, e, g, h, i2, j, k, l, mm] = L([-30 * m, -34, -64 * m, -12, -46 * m, 10, -34 * m, 22, -12 * m, 10, 0, 0]); return `M${f(cx)} ${f(cy)}C${a} ${b},${c} ${d2},${e} ${g}C${h} ${i2},${j} ${k},${l} ${mm}Z`; };
    const inner = (m) => { const [a, b, c, d2, e, g] = L([-24 * m, -20, -44 * m, -8, -32 * m, 6]); return `M${f(cx)} ${f(cy)}C${a} ${b},${c} ${d2},${e} ${g}Z`; };
    const tail = (m) => { const p = L([-4 * m, 4, -30 * m, 54, -20 * m, 47, -14 * m, 60, 3 * m, 8]); return `M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}L${p[6]} ${p[7]}L${p[8]} ${p[9]}Z`; };
    return `<g>${[1, -1].map((m) => `<path d="${tail(m)}" fill="url(#${P}-${fill})"/>`).join('')}
      ${[1, -1].map((m) => `<path d="${loop(m)}" fill="url(#${P}-${fill})"/><path d="${inner(m)}" fill="#3a0008" opacity=".28"/>`).join('')}
      ${[1, -1].map((m) => `<path d="M${f(cx)} ${f(cy)}C${f(cx - 26 * m * s)} ${f(cy - 26 * s)},${f(cx - 52 * m * s)} ${f(cy - 14 * s)},${f(cx - 50 * m * s)} ${f(cy - 2 * s)}" stroke="#fff" stroke-opacity=".35" stroke-width="${f(1.6 * s)}" fill="none"/>`).join('')}
      <ellipse cx="${f(cx)}" cy="${f(cy + 1 * s)}" rx="${f(9 * s)}" ry="${f(11 * s)}" fill="url(#${P}-${fill})"/><ellipse cx="${f(cx - 2 * s)}" cy="${f(cy - 3 * s)}" rx="${f(3 * s)}" ry="${f(4 * s)}" fill="#fff" opacity=".3"/></g>`;
  }

  /* ---------- gift box with lid, side, satin ribbon and bow ---------- */
  function gift(P, x, y, w, h, k, bs = 1) {
    const d = w * .2, dy = d * .55, lh = h * .2, o = w * .05, rw = w * .15;
    const c = { r: ['rfront', 'rside', 'rtop', 'ribgold', 'gold-bow'], g: ['gfront', 'gside', 'gtop', 'ribred', 'satin'], c: ['cfront', 'cside', 'ctop', 'ribred', 'satin'] }[k];
    const bowFill = k === 'r' ? 'ribgold' : 'satin';
    const pts = (a) => a.map(([px, py]) => `${f(px)},${f(py)}`).join(' ');
    const mx = x + w / 2;
    return `<g>
      <ellipse cx="${f(x + w / 2 + d / 2)}" cy="${f(y + h)}" rx="${f(w * .62)}" ry="${f(h * .08)}" fill="url(#${P}-shadow)"/>
      <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#${P}-${c[0]})"/>
      <polygon points="${pts([[x + w, y], [x + w + d, y - dy], [x + w + d, y + h - dy], [x + w, y + h]])}" fill="url(#${P}-${c[1]})"/>
      <rect x="${f(mx - rw / 2)}" y="${f(y)}" width="${f(rw)}" height="${f(h)}" fill="url(#${P}-${c[3]})"/>
      <polygon points="${pts([[x + w, y + h * .42], [x + w + d, y + h * .42 - dy], [x + w + d, y + h * .42 - dy + rw * .8], [x + w, y + h * .42 + rw * .8]])}" fill="url(#${P}-${c[3]})" opacity=".85"/>
      <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(Math.max(3, h * .05))}" fill="#000" opacity=".2"/>
      <rect x="${f(x - o)}" y="${f(y - lh)}" width="${f(w + 2 * o)}" height="${f(lh)}" fill="url(#${P}-${c[0]})"/>
      <polygon points="${pts([[x + w + o, y - lh], [x + w + o + d, y - lh - dy], [x + w + o + d, y - dy], [x + w + o, y]])}" fill="url(#${P}-${c[1]})"/>
      <polygon points="${pts([[x - o, y - lh], [x + w + o, y - lh], [x + w + o + d, y - lh - dy], [x - o + d, y - lh - dy]])}" fill="url(#${P}-${c[2]})"/>
      <rect x="${f(mx - rw / 2)}" y="${f(y - lh)}" width="${f(rw)}" height="${f(lh)}" fill="url(#${P}-${c[3]})"/>
      <polygon points="${pts([[mx - rw / 2, y - lh], [mx + rw / 2, y - lh], [mx + rw / 2 + d, y - lh - dy], [mx - rw / 2 + d, y - lh - dy]])}" fill="url(#${P}-${c[3]})"/>
      <line x1="${f(x - o)}" y1="${f(y - lh)}" x2="${f(x + w + o)}" y2="${f(y - lh)}" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
      ${bow(P, mx + d / 2, y - lh - dy / 2, bs * w / 110, bowFill)}
    </g>`;
  }

  /* ---------- garland across the top (+ swags down the corners on wide screens) ---------- */
  function garland(W, band) {
    const P = pre(), r = rng(7);
    const lights = [], baubles = [];
    let g = '';
    const y0 = band * .18, y1 = band * .5, y2 = band * .78;
    g += pine(along((x) => [x, y0 + Math.sin(x / 80) * band * .08], -30, W + 30, 5), band * .7, r, { n: 6 });
    g += pine(along((x) => [x, y1 + Math.sin(x / 120 + 1) * band * .1], -30, W + 30, 5), band * .78, r, { n: 7 });
    g += pine(along((x) => [x, y2 + Math.sin(x / 64 + 2) * band * .08], -30, W + 30, 6), band * .52, r, { n: 6, flat: .8 });
    /* corner swags */
    const swag = (side) => along((t) => [side ? W - 14 - Math.sin(t * 3) * 18 : 14 + Math.sin(t * 3) * 18, band * .6 + t * 300], 0, 1, .018);
    const sw = W >= 1200 ? pine(swag(0), 54, r, { n: 7 }) + pine(swag(1), 54, r, { n: 7 }) : '';
    /* fairy lights tucked in the band */
    for (let x = 8; x < W; x += 20 + r() * 16) { const y = band * (.15 + r() * .7); lights.push([x, y]); }
    if (W >= 1200) for (let t = 0; t <= 1; t += .07) { [0, 1].forEach((side) => { const y = band * .6 + t * 300; const x = side ? W - 14 - Math.sin(t * 3) * 18 + (r() - .5) * 30 : 14 + Math.sin(t * 3) * 18 + (r() - .5) * 30; lights.push([x, y]); }); }
    /* baubles: in the band everywhere; a few hang below the band only at the outer quarters */
    for (let x = 30 + r() * 30; x < W - 10; x += 60 + r() * 70) {
      const outer = x < W * .22 || x > W * .78, rr = band * (.16 + r() * .14);
      const hang = outer && r() < .55 ? band * (.2 + r() * .55) : 0;
      baubles.push(bauble(P, x, band * (.45 + r() * .3) + hang, rr, r() < .5 ? 'red' : 'gold', hang ? hang + band * .2 : 0));
    }
    if (W >= 1200) [[40, 150, 20, 'gold'], [60, 250, 16, 'red'], [22, 330, 14, 'gold'], [W - 42, 170, 19, 'red'], [W - 60, 270, 22, 'gold'], [W - 26, 340, 14, 'red']].forEach(([x, y, rr, k]) => baubles.push(bauble(P, x, y, rr, k)));
    const bowSize = Math.min(1.25, Math.max(.7, band / 60));
    const svg = `<svg class="nyd-garland__svg" viewBox="0 0 ${W} ${W >= 1200 ? band + 330 : band * 2.4}" width="${W}" aria-hidden="true" focusable="false">${defs(P)}
      ${sw}${g}<g>${lights.map(([x, y]) => light(P, x, y, .9)).join('')}</g>${baubles.join('')}${bow(P, W / 2, band * .42, bowSize)}</svg>`;
    return { svg, lights };
  }

  /* ---------- gift piles ---------- */
  function pileLeft() {
    const P = pre(), r = rng(21);
    return `<svg viewBox="0 0 460 320" aria-hidden="true" focusable="false">${defs(P)}
      ${pine(along((t) => [t * 200, 300 - t * 110], 0, 1, .02), 44, r)}${pine(along((t) => [300 + t * 160, 312 - t * 80], 0, 1, .025), 40, r)}
      ${gift(P, 168, 118, 112, 104, 'c', .9)}
      ${gift(P, 18, 126, 146, 150, 'r', 1)}
      ${gift(P, 160, 200, 116, 92, 'g', .9)}
      ${gift(P, 182, 148, 66, 50, 'r', .8)}
      ${gift(P, 292, 236, 78, 62, 'r', .85)}
      ${pine(along((t) => [-10 + t * 120, 318 - t * 26], 0, 1, .03), 30, r)}
      ${bauble(P, 118, 296, 20, 'red')}${bauble(P, 262, 302, 15, 'gold')}${bauble(P, 400, 300, 14, 'red')}${bauble(P, 40, 300, 13, 'gold')}
      ${[[10, 288], [70, 300], [150, 310], [210, 306], [330, 306], [380, 292], [440, 280]].map(([x, y]) => light(P, x, y, 1.1)).join('')}
    </svg>`;
  }
  function pileRight() {
    const P = pre(), r = rng(33);
    return `<svg viewBox="0 0 300 200" aria-hidden="true" focusable="false">${defs(P)}
      ${pine(along((t) => [t * 300, 196 - Math.sin(t * 3.1) * 24], 0, 1, .02), 38, r)}
      ${gift(P, 20, 108, 78, 74, 'g', .85)}${gift(P, 104, 84, 92, 100, 'r', .9)}${gift(P, 204, 120, 66, 62, 'r', .8)}
      ${bauble(P, 98, 186, 12, 'gold')}${bauble(P, 210, 190, 11, 'red')}
      ${[[30, 188], [80, 194], [150, 196], [196, 192], [250, 188]].map(([x, y]) => light(P, x, y)).join('')}
    </svg>`;
  }
  function pileSmall(mirror) {
    const P = pre(), r = rng(mirror ? 44 : 55);
    return `<svg viewBox="0 0 220 130" aria-hidden="true" focusable="false"${mirror ? ' style="transform:scaleX(-1)"' : ''}>${defs(P)}
      ${pine(along((t) => [20 + t * 200, 122 - t * 34], 0, 1, .03), 30, r)}
      ${gift(P, 14, 58, 84, 66, 'r', .9)}${gift(P, 102, 74, 64, 50, 'g', .8)}
      ${bauble(P, 176, 116, 10, 'red')}${[[20, 124], [80, 128], [140, 126], [190, 118]].map(([x, y]) => light(P, x, y)).join('')}
    </svg>`;
  }

  /* ---------- snowman ---------- */
  function snowman() {
    const P = pre();
    return `<svg viewBox="0 0 220 290" aria-hidden="true" focusable="false">${defs(P)}
      <ellipse cx="110" cy="282" rx="86" ry="10" fill="url(#${P}-shadow)"/>
      <path d="M150 150 L196 104" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round"/><path d="M186 112 l14 -4 M190 106 l-2 -12" stroke="#5b3a1e" stroke-width="3" stroke-linecap="round"/>
      <path d="M68 150 L30 120" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round"/>
      <path d="M14 96 C6 108 14 124 28 126 C40 128 46 118 44 108 L40 96 C46 90 42 82 36 86 L32 92 C28 84 18 86 14 96Z" fill="url(#${P}-velvet)"/><rect x="26" y="118" width="22" height="9" rx="4" transform="rotate(38 37 122)" fill="#FBF8F4"/>
      <circle cx="110" cy="222" r="62" fill="url(#${P}-snow)"/>
      <circle cx="110" cy="146" r="46" fill="url(#${P}-snow)"/>
      <circle cx="110" cy="84" r="36" fill="url(#${P}-snow)"/>
      ${[[110, 132], [110, 152], [110, 172]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#1c1c22"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.4" fill="#fff" opacity=".5"/>`).join('')}
      <circle cx="98" cy="78" r="4.4" fill="#141418"/><circle cx="122" cy="78" r="4.4" fill="#141418"/><circle cx="96.6" cy="76.6" r="1.3" fill="#fff"/><circle cx="120.6" cy="76.6" r="1.3" fill="#fff"/>
      <circle cx="90" cy="92" r="7" fill="#FF8FA3" opacity=".45"/><circle cx="130" cy="92" r="7" fill="#FF8FA3" opacity=".45"/>
      <path d="M108 86 L150 94 L108 94Z" fill="url(#${P}-carrot)"/><path d="M118 89 l3 3 M128 91 l2 2" stroke="#B24A14" stroke-width="1"/>
      ${[[96, 101], [102, 104], [110, 105], [118, 104], [124, 101]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#1c1c22"/>`).join('')}
      <path d="M72 116 C90 126 130 126 148 116 L150 130 C128 140 92 140 70 130Z" fill="url(#${P}-velvet)"/>
      <path d="M80 120 l2 12 M96 124 l1 12 M112 125 l0 12 M128 124 l-1 12 M142 120 l-2 12" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>
      <path d="M126 128 L140 190 L118 192 L112 130Z" fill="url(#${P}-velvet)"/><path d="M120 150 l20 -2 M122 166 l20 -2" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>
      <path d="M118 192 l-2 8 M124 192 l0 8 M130 191 l1 8 M136 190 l2 8" stroke="#C10E2B" stroke-width="2"/>
      <ellipse cx="110" cy="54" rx="48" ry="9" fill="url(#${P}-hat)"/>
      <path d="M80 54 L84 6 C96 0 124 0 136 6 L140 54Z" fill="url(#${P}-hat)"/>
      <rect x="82" y="38" width="56" height="10" fill="url(#${P}-velvet)"/>
      <path d="M124 38 c6 -8 16 -8 18 0 c-6 2 -12 4 -18 0Z M124 38 c-2 -9 6 -14 12 -10 c-4 4 -8 8 -12 10Z" fill="#1F6B3A"/><circle cx="124" cy="40" r="3" fill="#E11D48"/><circle cx="129" cy="42" r="2.6" fill="#E11D48"/>
    </svg>`;
  }

  /* ---------- balloon bunch ---------- */
  function balloons() {
    const P = pre();
    const b = (cx, cy, rr, k) => `<path d="M${cx} ${f(cy - rr * 1.1)}C${f(cx + rr * 1.06)} ${f(cy - rr * 1.1)},${f(cx + rr * 1.06)} ${f(cy + rr * .62)},${cx} ${f(cy + rr * 1.12)}C${f(cx - rr * 1.06)} ${f(cy + rr * .62)},${f(cx - rr * 1.06)} ${f(cy - rr * 1.1)},${cx} ${f(cy - rr * 1.1)}Z" fill="url(#${P}-${k})"/>
      <ellipse cx="${f(cx - rr * .34)}" cy="${f(cy - rr * .45)}" rx="${f(rr * .28)}" ry="${f(rr * .44)}" fill="#fff" opacity=".22" transform="rotate(-24 ${f(cx - rr * .34)} ${f(cy - rr * .45)})"/>
      <ellipse cx="${f(cx - rr * .4)}" cy="${f(cy - rr * .55)}" rx="${f(rr * .1)}" ry="${f(rr * .2)}" fill="#fff" opacity=".85" transform="rotate(-24 ${f(cx - rr * .4)} ${f(cy - rr * .55)})"/>
      <path d="M${f(cx - 5)} ${f(cy + rr * 1.12)}h10l-3 7h-4z" fill="${k === 'bred' ? '#8E0A1E' : '#9A691D'}"/>`;
    const list = [[150, 82, 48, 'bred'], [78, 140, 46, 'bgold'], [190, 176, 50, 'bred'], [112, 232, 44, 'bgold'], [210, 70, 34, 'bgold']];
    const strings = list.map(([cx, cy, rr], i) => `<path d="M${cx} ${f(cy + rr * 1.12 + 7)}C${cx + (i % 2 ? 20 : -16)} ${f(cy + rr * 2)},${140 + i * 4} 400,${150 + i * 3} 470" stroke="#C9A45C" stroke-width="1.1" fill="none" opacity=".8"/>`).join('');
    return `<svg viewBox="0 0 260 470" aria-hidden="true" focusable="false">${defs(P)}${strings}${list.map((l) => b(...l)).join('')}</svg>`;
  }

  /* ---------- firework burst: rays with sparkle trails ---------- */
  function burst(seed, palette) {
    const P = pre(), r = rng(seed); let s = '';
    const N = 96;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + r() * .05, inner = 8 + r() * 10, outer = 58 + r() * 46;
      const c = palette[Math.floor(r() * palette.length)];
      const ca = Math.cos(a), sa = Math.sin(a);
      s += `<line x1="${f(ca * inner)}" y1="${f(sa * inner)}" x2="${f(ca * outer)}" y2="${f(sa * outer)}" stroke="${c}" stroke-width="${f(.7 + r() * .6)}" stroke-linecap="round" opacity="${f(.45 + r() * .4)}"/>`;
      s += `<circle cx="${f(ca * outer)}" cy="${f(sa * outer)}" r="${f(1.1 + r() * 1.2)}" fill="${c}"/>`;
      if (r() < .5) s += `<circle cx="${f(ca * outer * .78)}" cy="${f(sa * outer * .78)}" r=".9" fill="#FFF6DC"/>`;
    }
    return `<svg viewBox="-112 -112 224 224" aria-hidden="true" focusable="false"><defs><radialGradient id="${P}-c"><stop offset="0" stop-color="#FFF4D6" stop-opacity=".9"/><stop offset="1" stop-color="#FFE0A0" stop-opacity="0"/></radialGradient></defs><circle r="44" fill="url(#${P}-c)"/>${s}</svg>`;
  }

  /* ---------- Santa hat (velvet, fur trim, pompom) ---------- */
  function hat() {
    const P = pre(), r = rng(9);
    let fur = '';
    for (let i = 0; i < 70; i++) { const x = 6 + r() * 96, y = 70 + r() * 20; fur += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(3 + r() * 4)}" fill="${r() < .5 ? '#FFFFFF' : '#ECE6DE'}"/>`; }
    let pom = '';
    for (let i = 0; i < 30; i++) { const a = r() * Math.PI * 2, d = r() * 10; pom += `<circle cx="${f(112 + Math.cos(a) * d)}" cy="${f(34 + Math.sin(a) * d)}" r="${f(3 + r() * 4)}" fill="${r() < .5 ? '#FFFFFF' : '#EDE7DF'}"/>`; }
    return `<svg viewBox="0 0 130 100" aria-hidden="true" focusable="false">${defs(P)}
      <path d="M12 78 C18 40 48 8 86 10 C104 11 116 20 114 34 C104 26 96 26 90 32 C80 44 86 62 98 78Z" fill="url(#${P}-velvet)"/>
      <path d="M40 40 C56 26 74 22 88 24" stroke="#fff" stroke-opacity=".22" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M70 70 C76 54 84 42 92 36" stroke="#5a0010" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="4" y="68" width="102" height="24" rx="12" fill="#F4EFE8"/>${fur}${pom}</svg>`;
  }

  window.NYART = { garland, pileLeft, pileRight, pileSmall, snowman, balloons, burst, hat, rng };
})();
