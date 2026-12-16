"use strict";
/* Home: the five studies become expanding panels (hover, focus or tap to open one). */
(function () {
  document.body.classList.add("js-ready");
  var items = [].slice.call(document.querySelectorAll(".research-item"));
  if (!items.length) return;
  function set(el) { items.forEach(function (i) { i.classList.toggle("is-active", i === el); }); }
  items.forEach(function (it) {
    it.addEventListener("mouseenter", function () { set(it); });
    it.addEventListener("focus", function () { set(it); });
  });
  set(items[0]);
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12 }) : null;
  [].slice.call(document.querySelectorAll(".research-item,.team-profile,.section-heading,.team-intro")).forEach(function (e, n) { e.style.setProperty("--d", (n % 5) * 70 + "ms"); if (io) io.observe(e); else e.classList.add("in"); });
})();
