// Ködös hero: a munkák fölött köd ül (a bevezető utolsó képkockája). Az egér vagy az ujj szétoszlatja,
// a köd lassan visszaúszik. Ha senki nem mozgatja, egy láthatatlan "szellő" magától tisztít egy-egy foltot.
(() => {
  const hero = document.querySelector('.hv-fog');
  if (!hero) return;
  const canvas = hero.querySelector('.fog-canvas');
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fog = new Image();
  fog.src = hero.dataset.fog || '/assets/intro/f120.webp';
  let W = 0, H = 0, dpr = 1, last = null, idle = 0, raf = 0, on = true, t0 = performance.now();

  const cover = (alpha) => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha;
    if (fog.complete && fog.naturalWidth) {
      const s = Math.max(W / fog.naturalWidth, H / fog.naturalHeight);
      const w = fog.naturalWidth * s, h = fog.naturalHeight * s;
      ctx.drawImage(fog, (W - w) / 2, (H - h) / 2, w, h);
    } else { ctx.fillStyle = '#EFEDE7'; ctx.fillRect(0, 0, W, H); }
    ctx.globalAlpha = 1;
  };
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = canvas.width = Math.max(1, Math.round(r.width * dpr));
    H = canvas.height = Math.max(1, Math.round(r.height * dpr));
    cover(1);
  };
  const brush = (x, y, r) => {
    ctx.globalCompositeOperation = 'destination-out';
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,.85)');
    g.addColorStop(.55, 'rgba(0,0,0,.35)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  };
  // két pont között sűrűn ecsetel, hogy gyors mozgásnál se legyen szaggatott a nyom
  const stroke = (a, b, r) => {
    const d = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.ceil(d / (r * .25)));
    for (let i = 1; i <= n; i++) brush(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, r);
  };
  const radius = () => Math.max(90, Math.min(W, H) * .16);

  const point = (e) => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; };
  hero.addEventListener('pointermove', (e) => {
    const p = point(e);
    stroke(last || p, p, radius());
    last = p; idle = performance.now();
    hero.classList.add('fog-used');
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { last = null; });

  let wanderPrev = null;
  const tick = (now) => {
    raf = 0;
    if (!on) return;
    cover(.016); // a köd lassan visszaúszik
    if (now - idle > 2200) {
      const k = (now - t0) / 1000;
      const p = { x: W * (.5 + .38 * Math.sin(k * .5)), y: H * (.55 + .3 * Math.sin(k * .83 + 1.1)) };
      stroke(wanderPrev || p, p, radius() * .9);
      wanderPrev = p;
    } else wanderPrev = null;
    raf = requestAnimationFrame(tick);
  };

  fog.onload = () => cover(1);
  addEventListener('resize', size);
  size();
  if (reduce) return;
  new IntersectionObserver((es) => { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(tick); }).observe(hero);
  raf = requestAnimationFrame(tick);
})();
