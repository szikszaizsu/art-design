// Beúszás: a főmondat szavai betöltéskor egyenként, enyhe elmosódásból élesednek ki, utána a többi szöveg is.
// A fordítás (language.js) után fut, ezért a már lefordított mondatot bontja szavakra.
// A kulcsszó (ügyfelet / clients / clienți) piros kiemelést kap. Nyelvváltáskor a mondat újraépül.
(() => {
  const hero = document.querySelector('.hv-hero-solo');
  const lead = hero && hero.querySelector('.hv-lead');
  if (!lead) return;
  // a language.js ezt az eredeti szövegcsomópontot fordítja akkor is, ha már nincs a lapon
  const source = [...lead.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
  if (!source) return;
  const KEY = /^(ügyfel|client)/i;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const build = () => {
    const text = source.textContent.trim();
    const words = text.split(/\s+/);
    lead.setAttribute('aria-label', text);
    // data-break="N": az N. szó (0-tól) új sorba kerül, és halványabb (két soros, modern cím)
    const br = lead.dataset.break ? +lead.dataset.break : -1;
    lead.innerHTML = words.map((w, i) => (i === br ? '<br>' : '') + `<span class="hv-w${KEY.test(w) ? ' hv-hl' : ''}${br >= 0 && i >= br ? ' hv-soft' : ''}" aria-hidden="true" style="--i:${i}">${esc(w)}</span>`).join(' ');
  };
  build();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) hero.classList.add('hv-intro');
  let last = source.textContent;
  new MutationObserver(() => {
    if (source.textContent === last) return;
    last = source.textContent;
    hero.classList.remove('hv-intro');
    build();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
