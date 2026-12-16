"use strict";
(function () {
  var cards = [].slice.call(document.querySelectorAll(".research-card"));
  function setOpen(c, open) { c.classList.toggle("open", open); var b = c.querySelector(".card-toggle"); if (b) b.setAttribute("aria-expanded", String(open)); }
  /* expand / collapse all */
  var head = document.querySelector(".section-heading");
  if (head && cards.length) {
    var tools = document.createElement("div"); tools.className = "cards-tools";
    [["Expand all", true], ["Collapse all", false]].forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = t[0];
      b.addEventListener("click", function () { cards.forEach(function (c) { setOpen(c, t[1]); }); });
      tools.appendChild(b);
    });
    head.appendChild(tools);
  }
  /* hero path cards open the matching topic, and light up one after another */
  var paths = [].slice.call(document.querySelectorAll(".path-card"));
  paths.forEach(function (a) {
    a.addEventListener("click", function (e) {
      var c = cards[parseInt(a.getAttribute("data-target"), 10)]; if (!c) return; e.preventDefault();
      cards.forEach(function (x) { setOpen(x, x === c); });
      setTimeout(function () { c.scrollIntoView({ behavior: "smooth", block: "center" }); }, 40);
    });
  });
  if (paths.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var n = 0, hold = false;
    paths.forEach(function (a) { a.addEventListener("mouseenter", function () { hold = true; paths.forEach(function (p) { p.classList.remove("is-lit"); }); }); a.addEventListener("mouseleave", function () { hold = false; }); });
    setInterval(function () { if (hold) return; paths.forEach(function (p, i) { p.classList.toggle("is-lit", i === n % paths.length); }); n++; }, 2200);
  }
})();
