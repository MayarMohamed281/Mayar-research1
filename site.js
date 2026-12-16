"use strict";
(function () {
  var btn = document.querySelector(".sx-burger");
  var nav = document.getElementById("sx-nav");
  var header = document.querySelector(".sx-header");
  var root = document.documentElement, lastY = window.pageYOffset, ticking = false;
  function setTop(hidden) { root.style.setProperty("--sx-top", hidden ? "0px" : (header ? header.offsetHeight : 0) + "px"); }
  setTop(false);
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.pageYOffset, open = nav && nav.classList.contains("is-open");
      if (header && !open) {
        if (y > lastY + 6 && y > 120) { header.classList.add("is-hidden"); setTop(true); }
        else if (y < lastY - 6 || y < 60) { header.classList.remove("is-hidden"); setTop(false); }
      }
      lastY = y; ticking = false;
    });
  }, { passive: true });
  if (header) header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); setTop(false); });
  if (!btn || !nav) return;
  function close() { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1100) close(); });
  // Fallback: mark the current page if the static aria-current is missing.
  if (!nav.querySelector("[aria-current]")) {
    var cur = location.pathname.split("/").pop() || "index.html";
    var a = nav.querySelector('a[href="' + cur + '"]');
    if (a) a.setAttribute("aria-current", "page");
  }
})();

/* any remote image that fails to load is replaced by a local placeholder (no broken-image icons) */
(function () {
  function fix(img) { if (img.dataset.fb) return; img.dataset.fb = "1"; img.src = "assets/img/image-fallback.svg"; }
  [].slice.call(document.images).forEach(function (img) {
    img.addEventListener("error", function () { fix(img); });
  });
})();
