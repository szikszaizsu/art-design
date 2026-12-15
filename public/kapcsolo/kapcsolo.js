// Nappal/éjjel kapcsoló a hero-ban. Az oldal témáját váltja (sötét téma = éjjel, világos = nappal),
// ugyanúgy, mint a fejléc hold-gombja ('szs-tema' a localStorage-ban), és követi, ha ott váltanak.
(function () {
  var btn = document.querySelector('.kp-toggle');
  if (!btn) return;
  var root = document.documentElement;
  var hop = btn.querySelector('.kp-hop');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var busy = false;

  var isDark = function () { return root.dataset.theme === 'dark'; };
  var label = function () {
    var l = (root.lang || 'hu').slice(0, 2);
    var night = isDark();
    if (l === 'en') return night ? 'Switch to light theme' : 'Switch to dark theme';
    if (l === 'ro') return night ? 'Comută pe tema luminoasă' : 'Comută pe tema întunecată';
    return night ? 'Váltás világos témára' : 'Váltás sötét témára';
  };
  var sync = function (animate) {
    var night = isDark();
    if (night === btn.classList.contains('is-night')) { btn.setAttribute('aria-label', label()); return; }
    if (animate && !reduce) {
      btn.classList.add('kp-anim');
      hop.classList.remove('go'); void hop.offsetWidth; hop.classList.add('go');
    }
    btn.classList.toggle('is-night', night);
    btn.setAttribute('aria-pressed', night ? 'true' : 'false');
    btn.setAttribute('aria-label', label());
  };
  sync(false);

  btn.addEventListener('click', function () {
    if (busy) return;
    busy = true;
    var dark = !isDark();
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('szs-tema', dark ? 'dark' : 'light'); } catch (e) {}
    setTimeout(function () { busy = false; }, reduce ? 0 : 1900);
  });
  // a fejléc gombja vagy a nyelvváltás után is igazodjon
  new MutationObserver(function () { sync(true); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
})();
