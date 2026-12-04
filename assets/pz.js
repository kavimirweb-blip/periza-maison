/* Periza v2 motion: arrival film, look-closer zoom, 3D arcade of looks, sideways season strip, stitched thread. */
window.PZ = (function () {
  const clamp = v => Math.min(1, Math.max(0, v)), span = (p, a, b) => clamp((p - a) / (b - a));
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onScroll = fn => { let r = 0; const f = () => { if (!r) r = requestAnimationFrame(() => { r = 0; fn(); }); }; addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); fn(); return () => { removeEventListener('scroll', f); removeEventListener('resize', f); cancelAnimationFrame(r); }; };
  const progress = el => { const r = el.getBoundingClientRect(), run = r.height - innerHeight; return run > 0 ? clamp(-r.top / run) : 0; };

  /* frames of the walk-in film (made in Google Flow), scrubbed by scroll; it ends on an empty niche that a real photograph steps out of */
  function reel(sec) {
    const N = 190, cv = sec.querySelector('canvas'), ctx = cv.getContext('2d');
    const tall = matchMedia('(max-aspect-ratio: 1/1)').matches, dir = tall ? 'media/film-s/a' : 'media/film/a';
    const V = tall ? { w: 576, h: 1024, n: [.400, .514, .201, .193] } : { w: 1280, h: 720, n: [.455, .389, .092, .333] };
    const img = new Array(N), ok = new Array(N); let want = 0, mix = 0, key = '', started = false, dead = false, cur = 0, tgt = 0, raf = 0, live = false;
    const beats = [...sec.querySelectorAll('[data-from]')], bar = sec.querySelector('.r-bar i'), niche = sec.querySelector('.r-niche'), stage = sec.querySelector('.r-stage');
    const load = i => new Promise(res => { if (img[i]) return res(); const m = new Image(); img[i] = m; m.onload = () => { ok[i] = 1; if (Math.abs(i - want) < 7) { key = ''; draw(); } res(); }; m.onerror = () => res(); m.src = dir + String(i).padStart(3, '0') + '.webp'; });
    const near = k => { for (let d = 0; d < N; d++) { if (ok[k - d]) return k - d; if (ok[k + d]) return k + d; } return -1; };
    function draw() {
      const i = near(want); if (i < 0) return; const j = mix > .02 && ok[i + 1] ? i + 1 : -1, k = i + ':' + (j < 0 ? 0 : mix.toFixed(2)); if (k === key) return; key = k;
      const m = img[i]; if (cv.width !== m.naturalWidth) { cv.width = m.naturalWidth; cv.height = m.naturalHeight; }
      ctx.globalAlpha = 1; ctx.drawImage(m, 0, 0); if (j >= 0) { ctx.globalAlpha = mix; ctx.drawImage(img[j], 0, 0); ctx.globalAlpha = 1; } cv.classList.add('on');
    }
    async function preload() { if (started) return; started = true; const order = []; [12, 4, 2, 1].forEach(s => { for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i); }); order.push(N - 1); for (let k = 0; k < order.length && !dead; k += 8) await Promise.all(order.slice(k, k + 8).map(load)); }
    /* the whole frame is always shown (never cropped), so every mark Google puts on it stays on screen */
    function place(p) {
      const W = stage.clientWidth, H = stage.clientHeight, s = Math.min(W / V.w, H / V.h), ox = (W - V.w * s) / 2, oy = (H - V.h * s) / 2;
      const a = [ox + V.n[0] * V.w * s, oy + V.n[1] * V.h * s, V.n[2] * V.w * s, V.n[3] * V.h * s];
      const th = tall ? H * .47 : H * .74, tw = th * (tall ? .7 : .7), b = [(tall ? W * .5 : W * .6) - tw / 2, tall ? H * .13 : H * .15, tw, th];
      const u0 = span(p, .865, .965), u = u0 * u0 * (3 - 2 * u0), r = a.map((v, i) => v + (b[i] - v) * u);
      niche.style.cssText = `left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;opacity:${span(p, .835, .875)}`;
      stage.style.setProperty('--dim', u);
    }
    function paint(p) {
      const f = clamp(p / .84) * (N - 1); want = Math.floor(f); mix = f - want; draw(); place(p);
      beats.forEach(b => b.classList.toggle('on', p >= +b.dataset.from && p < +b.dataset.to));
      sec.classList.toggle('moved', p > .012); bar.style.transform = 'scaleX(' + p + ')';
    }
    function loop() { raf = 0; if (dead) return; cur += (tgt - cur) * .14; if (Math.abs(tgt - cur) < .0003) cur = tgt; paint(cur); if (live && cur !== tgt) raf = requestAnimationFrame(loop); }
    if (still()) { sec.classList.add('still'); want = N - 1; load(N - 1).then(draw); place(1); beats.forEach((b, i) => b.classList.toggle('on', i === beats.length - 1)); return () => { dead = true; }; }
    const io = new IntersectionObserver(es => { live = es[0].isIntersecting; if (live) { preload(); tgt = cur = progress(sec); paint(cur); } }, { rootMargin: '300px 0px' }); io.observe(sec);
    const off = onScroll(() => { tgt = progress(sec); if (live && !raf) raf = requestAnimationFrame(loop); }); paint(0);
    return () => { dead = true; off(); io.disconnect(); cancelAnimationFrame(raf); };
  }

  /* zoom into the embroidery of one real photograph */
  function closer(sec, spots) {
    const im = sec.querySelector('.k-photo img'), li = [...sec.querySelectorAll('[data-k]')];
    if (still()) { li.forEach(x => x.classList.add('on')); return () => {}; }
    const stops = [[50, 50, 1]].concat(spots.map((s, i) => [s[2], s[3], [2.5, 2.7, 2.4][i]]));
    return onScroll(() => {
      const p = progress(sec), n = stops.length - 1, x = Math.min(n - 1e-6, p / .94 * n), i = Math.floor(x), u0 = clamp((x - i) / .65), u = u0 * u0 * (3 - 2 * u0), a = stops[i], b = stops[i + 1];
      const fx = a[0] + (b[0] - a[0]) * u, fy = a[1] + (b[1] - a[1]) * u, s = a[2] + (b[2] - a[2]) * u;
      im.style.transformOrigin = '0 0';
      const w = im.offsetWidth, h = im.offsetHeight, k = clamp((s - 1) / 1.2);
      const tx = Math.min(0, Math.max(w - w * s, w / 2 - fx / 100 * w * s)) * k + (w - w * s) / 2 * (1 - k);
      const ty = Math.min(0, Math.max(h - h * s, h / 2 - fy / 100 * h * s)) * k + (h - h * s) / 2 * (1 - k);
      im.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
      const on = p < .08 ? -1 : u > .5 ? i : i - 1; li.forEach((el, j) => el.classList.toggle('on', j === on));
    });
  }

  /* the looks hung round a drum, turned in 3D */
  function drum(sec, list, info) {
    const d = sec.querySelector('#drum'), panes = [...d.children], n = panes.length, name = sec.querySelector('#wname'), step = 360 / n;
    let ang = 0, vel = 0, target = null, drag = null, moved = 0, raf = 0, vis = false, front = -1, idle = performance.now();
    const radius = () => { const w = panes[0].offsetWidth; d.style.setProperty('--r', Math.round(w / 2 / Math.tan(Math.PI / n) + w * .16) + 'px'); };
    function paint() {
      d.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${ang}deg)`;
      const f = ((Math.round(-ang / step) % n) + n) % n;
      panes.forEach((p, i) => { let a = ((i * step + ang) % 360 + 540) % 360 - 180; const c = Math.cos(a * Math.PI / 180); p.style.opacity = Math.max(0, (c + .15) / 1.15); p.style.visibility = c < -.1 ? 'hidden' : ''; p.classList.toggle('front', i === f); });
      if (f !== front) { front = f; name.innerHTML = info(list[f]); }
    }
    function loop(t) { if (!vis) return; if (target !== null) { ang += (target - ang) * .1; if (Math.abs(target - ang) < .05) { ang = target; target = null; idle = t; } } else if (drag === null) { if (Math.abs(vel) > .02) { ang += vel; vel *= .94; if (Math.abs(vel) <= .02) target = Math.round(ang / step) * step; } else if (!still() && t - idle > 3600) { target = (Math.round(ang / step) - 1) * step; } } paint(); raf = requestAnimationFrame(loop); }
    const go = k => { target = (Math.round((target === null ? ang : target) / step) - k) * step; vel = 0; };
    const down = e => { drag = e.clientX; moved = 0; vel = 0; target = null; };
    const move = e => { if (drag === null) return; const dx = e.clientX - drag; drag = e.clientX; moved += Math.abs(dx); vel = dx * .16; ang += vel; };
    const up = () => { if (drag === null) return; drag = null; idle = performance.now(); if (Math.abs(vel) < .4) { vel = 0; target = Math.round(ang / step) * step; } };
    const wrap = sec.querySelector('.drum-wrap');
    wrap.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    sec.addEventListener('click', e => { const s = e.target.closest('[data-spin]'); if (s) { go(+s.dataset.spin); idle = performance.now(); return; } const p = e.target.closest('.pane'); if (p && moved < 8) { const i = +p.dataset.i; if (p.classList.contains('front')) location.hash = '#/product/' + list[i].slug; else { let diff = ((i - front) % n + n) % n; if (diff > n / 2) diff -= n; go(diff); } } });
    const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; cancelAnimationFrame(raf); if (vis) { radius(); idle = performance.now(); raf = requestAnimationFrame(loop); } }); io.observe(sec);
    addEventListener('resize', radius); radius(); paint();
    return () => { vis = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('resize', radius); };
  }

  function strip(sec) {
    const tr = sec.querySelector('.track');
    const flat = () => still() || innerWidth < 861;
    const off = onScroll(() => { if (flat()) { sec.style.height = ''; tr.style.transform = ''; return; } const over = Math.max(0, tr.scrollWidth - innerWidth); sec.style.height = innerHeight + over + 'px'; const p = clamp(-sec.getBoundingClientRect().top / (over || 1)); tr.style.transform = `translate3d(${-p * over}px,0,0)`; });
    const t = setTimeout(() => dispatchEvent(new Event('resize')), 900);
    return () => { off(); clearTimeout(t); };
  }

  function thread(sec) {
    const path = sec.querySelector('.thread path'), par = [...sec.querySelectorAll('[data-par]')];
    if (still()) return () => {};
    return onScroll(() => { const r = sec.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; const p = clamp((innerHeight - r.top) / (r.height * .85)); path.style.strokeDashoffset = 1 - p; par.forEach(el => { const b = el.getBoundingClientRect(); el.style.translate = `0 ${(((b.top + b.height / 2) - innerHeight / 2) / innerHeight * +el.dataset.par).toFixed(1)}px`; }); });
  }
  return { reel, closer, drum, strip, thread };
})();
