// Görgetős bevezető a főoldal tetején: a ködös erdélyi fenyves fölötti repülést a görgetés "tekeri" (képkocka-sorozat vásznon).
// Az elején cím és alcím, a végén a kép fehér ködbe olvad, és onnan folytatódik az oldal.
// Gombok: Lejátszás (magától végiggörget) és Átugrás (a bevezető utánra ugrik). Csökkentett mozgásnál csak az első kép látszik.
// data-reverse: ugyanez visszafelé (az oldal alján a ködből vissza a felhők fölé).
(() => {
const init = (root) => {
  const rev = 'reverse' in root.dataset;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const N = +root.dataset.frames || 120;
  // sötét témában az esti képsor (data-src-night), világosban a nappali
  const night = () => document.documentElement.dataset.theme === 'dark' && root.dataset.srcNight;
  let base = night() ? root.dataset.srcNight : root.dataset.src;
  const src = (i) => (base + '').replace('{n}', String(i + 1).padStart(3, '0'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frames = new Array(N);
  let shown = -1, want = 0, raf = 0;

  // a bevezető a ragadós fejléc alá csúszik, így a teljes képernyőt kitölti
  const head = document.querySelector('.site-header');
  const fit = () => {
    if (head && !rev) root.style.marginTop = -head.offsetHeight + 'px';
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    shown = -1; draw();
  };
  // a legközelebbi már betöltött képkockát rajzolja ki (betöltés közben is folyamatos marad)
  const nearest = (i) => {
    for (let d = 0; d < N; d++) {
      if (frames[i - d] && frames[i - d].complete && frames[i - d].naturalWidth) return i - d;
      if (frames[i + d] && frames[i + d].complete && frames[i + d].naturalWidth) return i + d;
    }
    return -1;
  };
  function draw() {
    raf = 0;
    const i = nearest(want);
    if (i < 0 || i === shown) return;
    const img = frames[i], cw = canvas.width, ch = canvas.height;
    const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    shown = i;
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const load = (i) => new Promise((res) => {
    const im = new Image(); im.decoding = 'async'; im.onload = im.onerror = () => { res(); if (Math.abs(i - want) < 3) { shown = -1; queue(); } };
    im.src = src(i); frames[i] = im;
  });

  const progress = () => {
    const r = root.getBoundingClientRect();
    const total = root.offsetHeight - innerHeight;
    return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
  };
  const update = () => {
    const p = progress();
    root.style.setProperty('--p', p.toFixed(4));
    want = Math.round((rev ? 1 - p : p) * (N - 1));
    queue();
  };

  addEventListener('resize', fit);
  fit();
  const first = rev ? N - 1 : 0;
  load(first).then(() => { fit(); update(); });
  if (reduce) { root.classList.add('intro-static'); return; }
  addEventListener('scroll', update, { passive: true });
  // a többi képkocka: előbb minden 8., aztán sűrítve, hogy gyorsan legyen durva előnézet az egész úthoz
  const loadAll = async () => {
    const order = [];
    for (const step of [8, 4, 2, 1]) for (let i = 0; i < N; i += step) if (!order.includes(i)) order.push(i);
    for (let k = 0; k < order.length; k += 6) await Promise.all(order.slice(k, k + 6).map((i) => frames[i] ? null : load(i)));
  };
  // a lap alján lévő változat csak akkor tölt, ha közel ér hozzá a látogató
  if (rev) { const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); loadAll(); } }, { rootMargin: '1500px 0px' }); io.observe(root); }
  else loadAll();

  const end = () => root.offsetTop + root.offsetHeight - innerHeight * 0.999;
  root.querySelector('[data-intro-skip]')?.addEventListener('click', () => scrollTo({ top: root.offsetTop + root.offsetHeight, behavior: 'smooth' }));
  let playing = 0;
  root.querySelector('[data-intro-play]')?.addEventListener('click', () => {
    if (playing) return;
    const from = scrollY, to = end(), t0 = performance.now(), dur = 9000;
    const stop = () => { cancelAnimationFrame(playing); playing = 0; removeEventListener('wheel', stop); removeEventListener('touchstart', stop); };
    addEventListener('wheel', stop, { passive: true }); addEventListener('touchstart', stop, { passive: true });
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      scrollTo(0, from + (to - from) * k);
      if (k < 1) playing = requestAnimationFrame(step); else stop();
    };
    playing = requestAnimationFrame(step);
  });
  update();
  // témaváltáskor a képsort újratölti a másik színben
  new MutationObserver(() => {
    const nb = night() ? root.dataset.srcNight : root.dataset.src;
    if (nb === base) return;
    base = nb; frames = new Array(N); shown = -1;
    load(want).then(() => { shown = -1; queue(); });
    if (!reduce) loadAll();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
};
document.querySelectorAll('[data-intro]').forEach(init);
})();
