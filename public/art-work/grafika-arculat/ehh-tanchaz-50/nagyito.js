/* Bemutatólap nagyító: kattintásra előjön, újabb kattintásra (vagy Esc) eltűnik. */
(function () {
  var css = document.createElement("style");
  css.textContent =
    ".ehh-nagy{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,10,10,.86);opacity:0;pointer-events:none;transition:opacity .2s;cursor:zoom-out}" +
    ".ehh-nagy.on{opacity:1;pointer-events:auto}" +
    ".ehh-nagy img{max-width:100%;max-height:100%;width:auto;height:auto;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5);transform:scale(.96);transition:transform .2s}" +
    ".ehh-nagy.on img{transform:scale(1)}" +
    ".ehh-lapok a{cursor:zoom-in}";
  document.head.appendChild(css);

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
