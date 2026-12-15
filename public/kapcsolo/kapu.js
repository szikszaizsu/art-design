// Beléptető kapu a főoldal előtt: éjszakai táj, a pamacs és a hold.
// A kapcsolóra kattintva felkel a nap, a pamacs átugrik, aztán a kapu elhalványul és beenged az oldalra.
// Munkamenetenként egyszer jelenik meg (sessionStorage). Szinkron fut a <body> elején, így nincs villanás.
(function () {
  var KEY = 'szs-kapu';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  var lang = 'hu';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    lang = q || localStorage.getItem('portfolio-language') || 'hu';
  } catch (e) {}
  var T = {
    hu: { eyebrow: 'Üdv a Pixelpinsnél', night: 'éjszakát', day: 'reggelt', pre: 'Jó', hint: 'Kapcsold fel a napot, és lépj be', on: 'Belépés: kapcsold fel a napot' },
    en: { eyebrow: 'Welcome to Pixelpins', night: 'night', day: 'morning', pre: 'Good', hint: 'Switch on the sun to come in', on: 'Enter: switch on the sun' },
    ro: { eyebrow: 'Bine ai venit la Pixelpins', night: 'Noapte bună', day: 'Bună dimineața', pre: '', hint: 'Aprinde soarele ca să intri', on: 'Intră: aprinde soarele' }
  }[lang] || null;
  if (!T) T = { eyebrow: 'Üdv a Pixelpinsnél', night: 'éjszakát', day: 'reggelt', pre: 'Jó', hint: 'Kapcsold fel a napot, és lépj be', on: 'Belépés: kapcsold fel a napot' };

  var B = '/kapcsolo/img/';
  var title = function (w) { return (T.pre ? T.pre + ' ' : '') + '<em>' + w + '</em>'; };
  var star = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-11 3.2-3.4 11-3 4.9 2 7 10 0 5.6-7 10-4.9 2-11-3-3.2-3.4Z" fill="#ffe7a8" stroke="#fff6d8" stroke-width="1.2" stroke-linejoin="round"/></svg>';

  document.documentElement.classList.add('kapu-on');
  document.body.insertAdjacentHTML('afterbegin',
    '<div id="kapu" role="dialog" aria-modal="true" aria-labelledby="kp-title">' +
      '<div class="kp-sky kp-night"></div><div class="kp-sky kp-day"></div><div class="kp-stars" aria-hidden="true"></div>' +
      '<div class="kp-head"><p class="kp-eyebrow">' + T.eyebrow + '</p><h2 class="kp-title" id="kp-title">' + title(T.night) + '</h2></div>' +
      '<button class="kp-toggle" type="button" role="switch" aria-checked="false" aria-label="' + T.on + '">' +
        '<span class="kp-shell" aria-hidden="true"><span class="kp-window">' +
          '<img class="kp-land kp-land-night" src="' + B + 'taj-ejjel.webp" alt="">' +
          '<img class="kp-land kp-land-day" src="' + B + 'taj-nappal.webp" alt="">' +
          '<span class="kp-knob"><span class="kp-orb"><img class="kp-moon" src="' + B + 'hold.webp" alt=""><img class="kp-sun" src="' + B + 'nap.webp" alt=""></span></span>' +
        '</span></span>' +
        '<span class="kp-fig" aria-hidden="true"><span class="kp-hop"><span class="kp-flip">' +
          '<img src="' + B + 'pamacs.webp" alt=""><span class="kp-star">' + star + '</span>' +
        '</span></span></span>' +
      '</button>' +
      '<p class="kp-hint">' + T.hint + '</p>' +
    '</div>');

  var k = document.getElementById('kapu');
  var btn = k.querySelector('.kp-toggle');
  var hop = k.querySelector('.kp-hop');
  var h = k.querySelector('.kp-title');

  var s = k.querySelector('.kp-stars');
  for (var i = 0; i < 70; i++) {
    var e = document.createElement('i');
    e.style.left = Math.random() * 100 + '%';
    e.style.top = Math.random() * 70 + '%';
    e.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
    if (Math.random() < 0.25) e.style.width = e.style.height = '3px';
    s.appendChild(e);
  }

  var done = false;
  function enter() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    k.classList.add('is-day');
    btn.setAttribute('aria-checked', 'true');
    hop.classList.add('go');
    // a cím lágyan cserélődik: elhalványul, majd az új szöveg beúszik
    h.classList.add('is-swap');
    setTimeout(function () { h.innerHTML = title(T.day); h.classList.remove('is-swap'); }, reduce ? 0 : 420);
    setTimeout(function () {
      // kilépés: a nap helyéről táguló fénykörben tűnik elő az oldal
      var r = k.querySelector('.kp-knob').getBoundingClientRect();
      k.style.setProperty('--sx', (r.left + r.width / 2) + 'px');
      k.style.setProperty('--sy', (r.top + r.height / 2) + 'px');
      k.classList.add('is-out');
      document.documentElement.classList.remove('kapu-on');
      setTimeout(function () { k.remove(); }, reduce ? 0 : 1300);
    }, reduce ? 0 : 2700);
  }
  btn.addEventListener('click', enter);
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') enter(); });
})();
