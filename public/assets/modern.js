// Pixelpin – modern réteg a főoldalon: részek beúszása görgetéskor + partnerlogók végtelenített sávban.
// Aki kikapcsolta az animációkat (prefers-reduced-motion), annál egyik sem fut, minden a helyén áll.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // beúszás görgetéskor
  const blocks = document.querySelectorAll('main > section:not(:first-child)');
  if ('IntersectionObserver' in window && blocks.length) {
    document.documentElement.classList.add('mx-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('mx-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    blocks.forEach((b) => {
      b.classList.add('mx-r');
      // ami betöltéskor már látszik (vagy horgonyról ugrottunk rá), az azonnal megjelenik
      if (b.getBoundingClientRect().top < innerHeight * 0.9) b.classList.add('mx-in'); else io.observe(b);
    });
  }

  // partnerlogók: két egyforma fél, ami balra úszik; a másolatok rejtettek a felolvasók és a Tab elől
  const logos = document.querySelector('.hv-logos');
  if (logos && logos.children.length) {
    const items = [...logos.children];
    const track = document.createElement('div');
    track.className = 'mx-track';
    const copy = (hidden) => items.forEach((el) => {
      const c = hidden ? el.cloneNode(true) : el;
      if (hidden) { c.setAttribute('aria-hidden', 'true'); c.setAttribute('tabindex', '-1'); c.removeAttribute('aria-label'); }
      track.appendChild(c);
    });
    copy(false); copy(true); copy(true); copy(true);
    track.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
    logos.appendChild(track);
    logos.classList.add('mx-marquee');
  }
})();
