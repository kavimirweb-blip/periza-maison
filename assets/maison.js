/* The Maison design: a couture-house layout after the big Indian maisons, filled only with Periza's own photographs and reels. */
window.PZD = function (c) {
  const { $, $$, app, livP, bySlug, im, money, openNow, SHOP_PHONE, MAP_PHONE, MAPS, WA, still } = c;
  let timers = [], obs = [];
  const clean = () => { timers.forEach(clearInterval); timers = []; obs.forEach(o => o.disconnect()); obs = []; };
  const img = (k, alt) => `<img src="${im(k)}" alt="${alt || ''}" loading="lazy">`;
  const vid = (n, poster) => `<video muted loop playsinline preload="none" poster="${im(poster)}" data-src="media/r${n}.mp4"></video>`;
  const pause = `<button class="m-pause" type="button" aria-label="Pause video" aria-pressed="false"><i></i></button>`;
  const arrows = `<button class="m-arr prev" type="button" aria-label="Previous"></button><button class="m-arr next" type="button" aria-label="Next"></button>`;

  /* films load when near, play only while seen, and stop when the visitor pauses them */
  function films(root) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target; v.seen = e.isIntersecting && e.intersectionRatio > .2;
      if (v.seen) { if (!v.src) v.src = v.dataset.src; if (!v.held && !still) v.play().catch(() => {}); } else v.pause();
    }), { threshold: [0, .25] });
    $$('video[data-src]', root).forEach(v => io.observe(v)); obs.push(io);
    $$('.m-pause', root).forEach(b => b.onclick = () => {
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Play video' : 'Pause video');
      $$('video', b.closest('[data-films]')).forEach(v => { v.held = on; if (on) v.pause(); else if (v.seen) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } });
    });
  }

  /* a row where the middle card is large and its neighbours peek in */
  function peek(sec) {
    const cards = $$('.pk-card', sec), n = cards.length; let i = 0;
    const set = k => {
      i = (k + n) % n;
      cards.forEach((el, j) => { let d = ((j - i) % n + n) % n; if (d > n / 2) d -= n; el.style.setProperty('--d', d); el.style.setProperty('--ad', Math.abs(d)); el.classList.toggle('on', d === 0); el.classList.toggle('far', Math.abs(d) > 2); });
      const name = $('.pk-name', sec); if (name) name.textContent = cards[i].dataset.name || '';
      $$('video', sec).forEach(v => { const on = v.closest('.pk-card').classList.contains('on'); v.held = !on; if (!on) v.pause(); else if (v.seen && !still) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } });
    };
    $('.prev', sec).onclick = () => set(i - 1); $('.next', sec).onclick = () => set(i + 1);
    cards.forEach((el, j) => el.addEventListener('click', e => { if (j !== i) { e.preventDefault(); set(j); } }));
    let x = null; const t = $('.pk-track', sec); t.addEventListener('pointerdown', e => x = e.clientX); t.addEventListener('pointerup', e => { if (x !== null && Math.abs(e.clientX - x) > 40) set(i + (e.clientX < x ? 1 : -1)); x = null; });
    set(0);
  }

  function slider(sec, ms) {
    const s = $$('.sl', sec), dots = $('.m-dots', sec); let i = 0, t;
    if (dots) dots.innerHTML = s.map((_, k) => `<button type="button" aria-label="Slide ${k + 1}"></button>`).join('');
    const set = k => { i = (k + s.length) % s.length; s.forEach((el, j) => { el.classList.toggle('on', j === i); el.inert = j !== i; }); if (dots) $$('button', dots).forEach((b, j) => b.setAttribute('aria-current', j === i)); };
    const auto = () => { clearInterval(t); if (ms && !still) { t = setInterval(() => { if (!document.hidden) set(i + 1); }, ms); timers.push(t); } };
    $('.prev', sec).onclick = () => { set(i - 1); auto(); }; $('.next', sec).onclick = () => { set(i + 1); auto(); };
    if (dots) $$('button', dots).forEach((b, j) => b.onclick = () => { set(j); auto(); });
    let x = null; sec.addEventListener('pointerdown', e => x = e.clientX); sec.addEventListener('pointerup', e => { if (x !== null && Math.abs(e.clientX - x) > 50) { set(i + (e.clientX < x ? 1 : -1)); auto(); } x = null; });
    set(0); auto();
  }

  const SLIDES = [
    ['The Wedding Edit', 'Lehengas for every function', 'Shop now', '#/shop/lehengas', [vid(1, 'jheel'), vid(3, 'surkh'), vid(2, 'neelam')]],
    ['After Dark', 'Gowns and drapes', 'Shop now', '#/shop/gowns', [img('zamurd', 'Zamurd, an emerald gown'), img('noir_b', 'Noir, a black saree gown'), img('sapphire_b', 'Sapphire, a blue drape')]],
    ['The Day Functions', 'Kurta and co-ord sets', 'Shop now', '#/shop/kurta-sets', [img('ivory', 'Ivory kurta set'), img('tamra', 'Tamra copper kurta set'), img('gulaab_b', 'Gulaab blush kurta set')]],
    ['The Courtyard', 'The looks in motion', 'View the runway', '#/runway', [img('e5', 'Red lehenga under an arch'), img('e26', 'A lehenga mid twirl'), img('e18', 'A look by the piano')]]
  ];
  const TILES = [['Lehengas', 'surkh_b', '#/shop/lehengas'], ['Kurta Sets', 'ivory', '#/shop/kurta-sets'], ['Gowns', 'zamurd', '#/shop/gowns'], ['Saree Gowns', 'noir_b', '#/product/noir-saree']];
  const OCC = [['Wedding', 'neelam'], ['Sangeet', 'jheel_b'], ['Festive', 'sabz_b'], ['Cocktail', 'sapphire'], ['Karwa Chauth', 'tamra_b']];
  const HOUSE = [['e5', 'Red, under a Moorish arch'], ['e26', 'Ready to twirl'], ['e14', 'Ivory in the courtyard'], ['e23', 'Plum against green'], ['e18', 'By the piano'], ['e21', 'Black and silver'], ['e20', 'The wedding party'], ['e15', 'Blush at dusk']];
  const PROCESS = [
    ['First conversation', 'Bring the dates, the functions and anything you have saved. In the studio or on a video call.', 'safed'],
    ['Measurements', 'Your measurements are taken for each piece, so it is cut for you and not for a size chart.', 'chandni'],
    ['Design and embroidery', 'Colour, fabric and handwork are agreed before work begins on the piece.', 'sabz'],
    ['Fitting and delivery', 'Try it on, mark the last changes, then collect it or have it sent.', 'surkh']
  ];

  function home() {
    clean(); document.title = 'Periza Couture | The House of Periza, 100 Feet Road, Chhatarpur';
    const o = openNow(), hero = bySlug('neelam') || livP()[0];
    app.innerHTML = `
    <h1 class="sr">Periza Couture: lehengas, kurta sets and gowns in Chhatarpur, New Delhi</h1>
    <section class="m-hero" data-films aria-roledescription="carousel" aria-label="This season">
      ${SLIDES.map(s => `<div class="sl"><div class="tri">${s[4].map(m => `<div>${m}</div>`).join('')}</div><div class="sl-t"><h2>${s[0]}</h2><p>${s[1]}</p><a href="${s[3]}">${s[2]}</a></div></div>`).join('')}
      ${arrows}<div class="m-dots"></div>${pause}
    </section>

    <section class="m-sec m-curated"><header><h2>Curated this season</h2><p>Four ways into the collection, each made to your measure</p></header>
      <div class="m-tiles">${TILES.map(t => `<a href="${t[2]}">${img(t[1], t[0])}<span>${t[0]}</span></a>`).join('')}</div></section>

    <section class="m-sec m-occ"><header><img class="m-crest" src="img/crest_k.png" alt=""><p class="m-line">Couture for the whole wedding, from the first haldi morning to the last reception photograph.</p></header>
      <div class="m-occ-row">${OCC.map(t => `<a href="#/shop?occ=${encodeURIComponent(t[0])}">${img(t[1], t[0] + ' look')}<b>${t[0]}</b><span>Discover</span></a>`).join('')}</div></section>

    <section class="m-sec"><div class="m-card" data-films>
      <video class="m-blur" muted loop playsinline preload="none" poster="${im('neelam')}" data-src="media/r2.mp4" aria-hidden="true"></video>
      <div class="m-card-v">${vid(2, 'neelam')}</div>
      <div class="m-card-t"><h2>The Bridal Lehenga</h2><a href="#/product/${hero.slug}">Explore ${hero.name}</a></div>${pause}</div></section>

    <section class="m-sec m-split">
      <div class="m-art"><div class="m-art-in"><p class="m-script">The Courtyard<br>Collection</p><p>Embroidered gardens on aqua tulle, mirror work in deep pink, tonal sage. Photographed among carved doors and scalloped arches.</p><a class="m-btn" href="#/appointment">Enquire</a></div></div>
      <div class="m-slide">${[['jheel', 'Jheel', 'jheel'], ['jheel_b', 'Jheel', 'jheel'], ['surkh_b', 'Surkh', 'surkh'], ['sabz_b', 'Sabz', 'sabz']].map(x => `<a class="sl" href="#/product/${x[2]}">${img(x[0], x[1])}<span>${x[1]}</span></a>`).join('')}${arrows}</div>
    </section>

    <section class="m-sec m-peek m-vows" data-films><header><h2>Periza Vows</h2><p>The pieces in motion</p></header>
      <div class="pk"><div class="pk-track">${[[1, 'jheel', 'Jheel'], [2, 'neelam', 'Neelam'], [3, 'surkh', 'Surkh'], [4, 'sapphire', 'Sapphire']].map(r => `<div class="pk-card" data-name="${r[2]}">${vid(r[0], r[1])}</div>`).join('')}</div>${arrows}</div>
      <p class="pk-name"></p><p class="m-center"><a class="m-under" href="#/trousseau">Plan your wedding wardrobe</a></p>${pause}</section>

    <section class="m-sec m-peek m-in"><header><h2>In Periza</h2><p>From the label's own shoots</p></header>
      <div class="pk"><div class="pk-track">${HOUSE.map(x => `<a class="pk-card" href="#/runway" data-name="${x[1]}">${img(x[0], x[1])}</a>`).join('')}</div>${arrows}</div>
      <p class="pk-name"></p><p class="m-center"><a class="m-under" href="#/runway">View all</a></p></section>

    <section class="m-banner"><div class="tri">${[img('e5'), img('e20', 'The wedding party'), img('e15')].map(m => `<div>${m}</div>`).join('')}</div><div class="sl-t"><h2>The Wedding Party</h2><a href="#/shop">View the collection</a></div></section>

    <section class="m-sec m-proc"><div class="m-proc-t"><h2>The couture process</h2>
      <div class="m-acc">${PROCESS.map((p, i) => `<details name="proc" data-i="${i}" ${i ? '' : 'open'}><summary>${p[0]}</summary><p>${p[1]}</p></details>`).join('')}</div>
      <p class="note">An outline of a made-to-measure order. <span class="tbd">studio to confirm</span></p></div>
      <div class="m-proc-p">${PROCESS.map((p, i) => `<img class="${i ? '' : 'on'}" src="${im(p[2])}" alt="" loading="lazy">`).join('')}<a class="m-btn lt" href="#/appointment">Book an appointment</a></div></section>

    <section class="m-sec m-house"><div class="m-house-t"><h2>The house</h2><p>Periza Couture makes lehengas, kurta sets and gowns in Delhi, from its studio on 100 Feet Road in Chhatarpur. Embroidery, drape and movement, cut to your measurements.</p><p><i class="dot ${o.o ? '' : 'off'}"></i>${o.t} &middot; Tuesday to Sunday, 11:30 AM to 7:30 PM</p><a class="m-under" href="#/page/about">Our story</a><img class="m-sign" src="img/logo.png" alt="Periza Couture"></div>
      <div class="m-slide">${['safed', 'kaali', 'chandni'].map(k => `<div class="sl">${img(k, k)}</div>`).join('')}${arrows}</div></section>

    <section class="m-sec m-visit"><header><h2>Visit the studio</h2><p>100 Feet Road, Chhatarpur Enclave Phase 2, New Delhi 110074</p></header>
      <iframe title="Google map to Periza Couture" loading="lazy" src="https://maps.google.com/maps?q=28.5010686,77.1857312&z=16&output=embed"></iframe>
      <p class="m-center"><a class="m-under" href="${MAPS}" target="_blank" rel="noopener">Get directions</a><a class="m-under" href="tel:+919311245297">${SHOP_PHONE}</a><a class="m-under" href="tel:+919205007856">Listing: ${MAP_PHONE}</a></p></section>`;
    slider($('.m-hero'), 7000); $$('.m-slide').forEach(s => slider(s, 0)); $$('.m-peek').forEach(peek); films(app);
    $$('.m-acc details').forEach(d => d.addEventListener('toggle', () => { if (!d.open) return; $$('.m-acc details').forEach(x => { if (x !== d) x.open = false; }); $$('.m-proc-p img').forEach((m, i) => m.classList.toggle('on', i === +d.dataset.i)); }));
    window.__scrubOff = clean;
  }

  function runway() {
    clean(); document.title = 'Runway | Periza Couture';
    const R = [
      ['Jheel', 'A garden on aqua tulle', 'jheel', [vid(1, 'jheel')], 'jheel'],
      ['Neelam', 'Midnight blue and gold beadwork', 'neelam', [vid(2, 'neelam')], 'neelam'],
      ['Surkh', 'Deep pink, mirror work', 'surkh', [vid(3, 'surkh')], 'surkh'],
      ['Sapphire', 'Structure and drape', 'sapphire', [vid(4, 'sapphire')], 'sapphire']];
    app.innerHTML = R.map(r => `<section class="m-run" data-films><video class="m-blur" muted loop playsinline preload="none" poster="${im(r[2])}" data-src="${r[3][0].match(/data-src="([^"]+)/)[1]}" aria-hidden="true"></video><div class="m-run-v">${r[3][0]}</div><div class="sl-t"><h2>${r[0]}</h2><p>${r[1]}</p><span><a href="#/product/${r[4]}">View the piece</a><a href="#/appointment">Enquire</a></span></div>${pause}</section>`).join('') +
      `<section class="m-sec"><header><h2>The lookbook</h2></header><div class="m-book">${HOUSE.map(x => `<figure>${img(x[0], x[1])}<figcaption>${x[1]}</figcaption></figure>`).join('')}</div></section>`;
    films(app); window.__scrubOff = clean;
  }

  /* small touches on the shared shop pages */
  function after(path) {
    if (/^\/shop/.test(path)) {
      const h = $('.colhead'), tools = $('.coltools'); if (!h || !tools) return;
      $('#fbtn').textContent = 'Show filter';
      $('#fbtn').onclick = () => { const on = $('#filters').classList.toggle('on'); $('.collayout').classList.toggle('open', on); $('#fbtn').textContent = on ? 'Hide filter' : 'Show filter'; };
      const g = document.createElement('button'); g.type = 'button'; g.className = 'm-gridt'; g.setAttribute('aria-label', 'Change grid size'); g.innerHTML = '<i></i><i></i><i></i><i></i>';
      g.onclick = () => $('#pgrid').classList.toggle('two'); tools.appendChild(g);
    }
    if (/^\/product\//.test(path)) {
      const b = $('.buy2'); if (!b || !$('#buynow')) return;
      const slug = path.split('/')[2], p = bySlug(slug);
      const a = document.createElement('a'); a.className = 'btn dark m-try'; a.href = '#/appointment?n=' + encodeURIComponent('I would like to try ' + p.name); a.textContent = 'Book a try-on';
      b.prepend(a);
    }
  }

  return { home, after, routes: [[/^\/runway$/, runway]] };
};

/* header: mega menu, a compact bar that returns when you scroll up, search suggestions */
(function () {
  const nav = document.getElementById('nav'); let last = scrollY;
  addEventListener('scroll', () => { const y = scrollY, up = y < last; if (Math.abs(y - last) > 4) { nav.classList.toggle('stuck', y > 160); nav.classList.toggle('away', y > 160 && !up); last = y; } if (y <= 160) nav.classList.remove('stuck', 'away'); }, { passive: true });
  const mega = document.getElementById('mega'), trig = nav.querySelector('[data-mega]'); let t;
  const show = on => { clearTimeout(t); if (on) { mega.classList.add('on'); nav.classList.add('open'); } else t = setTimeout(() => { mega.classList.remove('on'); nav.classList.remove('open'); }, 140); trig.setAttribute('aria-expanded', on); };
  [trig, mega].forEach(el => { el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(true); }); el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(false); }); });
  trig.addEventListener('focus', () => show(true));
  mega.addEventListener('click', e => { if (e.target.closest('a')) { mega.classList.remove('on'); nav.classList.remove('open'); } });
  nav.addEventListener('focusout', e => { if (!nav.contains(e.relatedTarget)) show(false); });
  addEventListener('hashchange', () => { mega.classList.remove('on'); nav.classList.remove('open'); });
  document.querySelectorAll('[data-pop]').forEach(b => b.onclick = () => { const q = document.getElementById('q'); q.value = b.dataset.pop; q.dispatchEvent(new Event('input')); });
  const burger = document.getElementById('burger'), side = document.getElementById('side');
  const sideSet = on => { side.classList.toggle('on', on); side.setAttribute('aria-hidden', !on); side.inert = !on; document.body.style.overflow = on ? 'hidden' : ''; };
  sideSet(false);
  setTimeout(() => { burger.onclick = () => sideSet(true); }, 0);
  side.addEventListener('click', e => { if (e.target.closest('a,[data-sidex]')) sideSet(false); });
})();
