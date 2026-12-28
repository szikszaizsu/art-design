/* Bemutatólap nagyító: kattintásra előjön, újabb kattintásra (vagy Esc) eltűnik. */
(function () {
  var css = document.createElement("style");
  css.textContent =
    ".ehh-nagy{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,10,10,.86);opacity:0;pointer-events:none;transition:opacity .2s;cursor:zoom-out}" +
    ".ehh-nagy.on{opacity:1;pointer-events:auto}" +
    ".ehh-nagy img{max-width:100%;max-height:100%;width:auto;height:auto;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5);transform:scale(.96);transition:transform .2s}" +
    ".ehh-nagy.on img{transform:scale(1)}" +
    ".ehh-lapok a{cursor:zoom-in}" +
    ".ehh-egyenkent{margin-top:44px}" +
    ".ehh-egyenkent h3{font:600 1.6rem/1.2 'Cormorant Garamond',Georgia,serif;color:var(--ink);margin:0 0 6px;text-align:center}" +
    ".ehh-egyenkent p{margin:0 0 18px;color:var(--muted);font-size:1.1rem;line-height:1.5;text-align:center}" +
    ".ehh-egyenkent .ehh-lapok{grid-template-columns:1fr}" +
    ".ehh-egyenkent .ehh-lapok img{aspect-ratio:1/1}" +
    "@media(min-width:620px){.ehh-egyenkent .ehh-lapok{grid-template-columns:repeat(2,minmax(0,1fr))}.ehh-egyenkent .ehh-lapok a:first-child{grid-column:1/-1}}" +
    ".ehh-quote{margin:0 auto 36px;max-width:640px;text-align:center;font:600 clamp(1.6rem,3.4vw,2.1rem)/1.3 'Cormorant Garamond',Georgia,serif;color:#8f1f1f}" +
    ".ehh-quote cite{display:block;margin-top:12px;font:500 1.05rem/1.4 Inter,sans-serif;font-style:normal;color:var(--muted);letter-spacing:.04em}" +
    ".ehh-about-grid{display:grid;gap:18px;grid-template-columns:1fr}" +
    "@media(min-width:820px){.ehh-about-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}" +
    ".ehh-about-grid>div{background:#fff;border:1px solid rgba(17,17,17,.1);border-radius:20px;padding:24px 24px 26px}" +
    ".ehh-about-grid h3{margin:0 0 10px;font:600 1.05rem/1.3 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#8f1f1f}" +
    ".ehh-about-grid p{margin:0;font-size:1.15rem;line-height:1.6;color:var(--ink)}" +
    ":root[data-theme='dark'] .ehh-about-grid>div{background:#141414;border-color:rgba(255,255,255,.1)}" +
    ":root[data-theme='dark'] .ehh-quote,:root[data-theme='dark'] .ehh-about-grid h3{color:#e88a8a}";
  document.head.appendChild(css);

  /* Használatban: az 5. lap jelenetei egyenként is */
  var JELENETEK = ["m2", "g", "e3", "y1", "x3", "e1", "c3b", "l1", "c4", "k1", "f3", "kx", "ck", "ck2", "dv", "dr", "e5", "e6", "e7", "e8", "e9"];
  var NEVEK = [["plakat", "Plakát"], ["kituzo", "Kitűző"], ["profilkep", "Profilkép"], ["taska", "Vászontáska"], ["jegy", "Belépőjegy"]];
  var lap5 = document.querySelector('.ehh-lapok a[href*="-5.webp"]');
  var m = lap5 && lap5.getAttribute("href").match(/lapok\/([a-z0-9]+)-5\.webp/);
  if (m && JELENETEK.indexOf(m[1]) > -1) {
    var sec = document.createElement("div");
    sec.className = "ehh-egyenkent";
    var html = "<h3>Használatban</h3><p>Koppints egy képre, és nagyban megnézheted.</p><div class=\"ehh-lapok\">";
    NEVEK.forEach(function (n, i) {
      var src = "../hasznalat/" + m[1] + "-" + n[0] + ".webp?v=13";
      html += '<a href="' + src + '"><img src="' + src + '" alt="' + n[1] + '" width="1000" height="1000" loading="lazy"></a>';
    });
    sec.innerHTML = html + "</div>";
    lap5.closest(".ehh-lapok").insertAdjacentElement("afterend", sec);
    lap5.remove(); /* az összesítő 5. lap helyett a jelenetek egyenként látszanak */
  }

  var box = document.createElement("div");
  box.className = "ehh-nagy";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Bemutatólap nagyítva, kattints a bezáráshoz");
  var img = document.createElement("img");
  img.alt = "";
  box.appendChild(img);
  document.body.appendChild(box);

  function zar() {
    box.classList.remove("on");
    document.documentElement.style.overflow = "";
  }
  box.addEventListener("click", zar);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") zar();
  });

  document.querySelectorAll(".ehh-lapok a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var kep = a.querySelector("img");
      img.src = a.getAttribute("href");
      img.alt = kep ? kep.alt : "";
      box.classList.add("on");
      document.documentElement.style.overflow = "hidden";
    });
  });
})();
