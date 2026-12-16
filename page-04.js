"use strict";
/* Page 04: clearer chapter headings (big numeral + title stacked) and a dot rail for jumping between chapters. */
(function () {
  var secs = [].slice.call(document.querySelectorAll("main > section.section"));
  if (!secs.length) return;
  var rail = document.createElement("nav"); rail.className = "rail"; rail.setAttribute("aria-label", "Chapters");
  var dots = secs.map(function (s, i) {
    var head = s.querySelector(".section-head"), num = s.querySelector(".section-number"), title = s.querySelector("h2");
    if (!s.id) s.id = "chapter-" + (i + 1);
    var label = num && num.textContent.indexOf("/") > -1 ? num.textContent.split("/")[1].trim() : (title ? title.textContent.trim() : "Chapter " + (i + 1));
    if (head && head.children.length >= 2) {
      var n = document.createElement("div"); n.className = "chap-num"; n.setAttribute("aria-hidden", "true"); n.textContent = String(i + 1).padStart(2, "0");
      head.children[1].insertBefore(head.children[0], head.children[1].firstChild);
      head.insertBefore(n, head.firstChild);
      if (num) num.textContent = label;
    }
    var a = document.createElement("a"); a.href = "#" + s.id; a.setAttribute("data-label", label.toLowerCase().replace(/(^|\s)\S/g, function (m) { return m.toUpperCase(); }));
    a.setAttribute("aria-label", "Go to chapter " + (i + 1) + ": " + label); rail.appendChild(a); return a;
  });
  document.body.appendChild(rail);
  function onScroll() {
    var mid = window.innerHeight * .4, cur = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top <= mid) cur = i; });
    dots.forEach(function (d, i) { d.classList.toggle("is-current", i === cur); });
    var r = secs[0].getBoundingClientRect().top, last = secs[secs.length - 1].getBoundingClientRect().bottom;
    rail.classList.toggle("is-on", r < window.innerHeight * .6 && last > window.innerHeight * .3);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll); onScroll();
})();
