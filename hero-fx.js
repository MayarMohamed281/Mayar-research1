"use strict";
/* Hero scenes: one idea per page, drawn on a canvas in that page's own palette. */
(function () {
  var theme = document.body.getAttribute("data-theme");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PAL = {
    index: { a: "#D4AF37", b: "#f3d889", t: "#f4f0e5", m: "#aaa59a" },
    r1: { a: "#C6907C", b: "#E8CAB3", c: "#944B33", t: "#F8F1EB", m: "#C5A480" },
    r2: { a: "#9A6BC2", b: "#BD83E8", c: "#70429A", t: "#F5F5EF", m: "#E0C9F4" },
    r3: { a: "#42D6B5", b: "#A78BFA", c: "#FF8B72", d: "#B8860B", t: "#F5F5FF", m: "#AAA9B5" },
    r4: { a: "#287C91", b: "#A6B8C8", t: "#F2F4F5", m: "#b5c3cf" },
    r5: { a: "#BA71A2", b: "#ECD0EC", c: "#7E2A53", t: "#ECD0EC", m: "#D8B8D5" }
  }[theme];
  var HOST = { index: ".hero-art", r1: ".hero-art", r2: ".hero-art", r3: ".hero-art", r4: ".hero-art" }[theme];
  if (!PAL) return;
  var host = HOST ? document.querySelector(HOST) : null;
  if (!host) return;

  function rgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function quad(p0, cp, p1, u) {
    var v = 1 - u;
    return { x: v * v * p0.x + 2 * v * u * cp.x + u * u * p1.x, y: v * v * p0.y + 2 * v * u * cp.y + u * u * p1.y };
  }
  var SANS = '"Space Grotesk","Inter",system-ui,sans-serif';

  /* ---------- scenes ---------- */
  var scenes = {};

  /* INDEX: five studies as a clickable constellation */
  scenes.index = {
    label: "Five connected research studies shown as a constellation. Each star links to a study.",
    nodes: [["01", "Evolution of AI", "research-01.html", .12, .68], ["02", "Types & Technologies", "research-02.html", .31, .30],
      ["03", "How AI Learns", "research-03.html", .52, .70], ["04", "Does AI Understand?", "research-04.html", .72, .30], ["05", "Future & Limits", "research-05.html", .89, .62]],
    init: function (s, W, H) {
      s.dust = []; for (var i = 0; i < 48; i++) s.dust.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.4 + .4 });
    },
    draw: function (c, t, W, H, m, s) {
      var i, j, d = s.dust;
      for (i = 0; i < d.length; i++) {
        var p = d[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        for (j = i + 1; j < d.length; j++) { var q = d[j], dist = Math.hypot(p.x - q.x, p.y - q.y); if (dist < 90) { c.strokeStyle = rgba(PAL.a, (1 - dist / 90) * .13); c.lineWidth = .7; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); } }
        c.fillStyle = rgba(PAL.b, .5); c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill();
      }
      var N = this.nodes, pts = N.map(function (n) { return { x: n[3] * W, y: n[4] * H }; }), hover = -1;
      for (i = 0; i < pts.length; i++) if (Math.hypot(m.x - pts[i].x, m.y - pts[i].y) < 30) hover = i;
      s.hover = hover; s.cursor = hover >= 0 ? "pointer" : "default"; s.href = hover >= 0 ? N[hover][2] : null;
      for (i = 0; i < pts.length - 1; i++) {
        var cp = { x: (pts[i].x + pts[i + 1].x) / 2, y: (pts[i].y + pts[i + 1].y) / 2 + (i % 2 ? -1 : 1) * H * .14 };
        c.strokeStyle = rgba(PAL.a, .45); c.lineWidth = 1.2; c.beginPath(); c.moveTo(pts[i].x, pts[i].y); c.quadraticCurveTo(cp.x, cp.y, pts[i + 1].x, pts[i + 1].y); c.stroke();
        for (j = 0; j < 3; j++) {
          var u = (t * .22 + i * .3 + j / 3) % 1, pp = quad(pts[i], cp, pts[i + 1], u);
          c.fillStyle = rgba(PAL.b, .9 * Math.sin(u * Math.PI)); c.shadowColor = PAL.a; c.shadowBlur = 12; c.beginPath(); c.arc(pp.x, pp.y, 2.4, 0, 6.3); c.fill(); c.shadowBlur = 0;
        }
      }
      for (i = 0; i < pts.length; i++) {
        var on = i === hover, r = (on ? 21 : 16) + Math.sin(t * 2 + i) * 1.3;
        c.fillStyle = "#000"; c.beginPath(); c.arc(pts[i].x, pts[i].y, r, 0, 6.3); c.fill();
        c.strokeStyle = on ? PAL.b : PAL.a; c.lineWidth = on ? 2.2 : 1.4; c.shadowColor = PAL.a; c.shadowBlur = on ? 22 : 10; c.stroke(); c.shadowBlur = 0;
        c.strokeStyle = rgba(PAL.a, .22); c.beginPath(); c.arc(pts[i].x, pts[i].y, r + 9 + Math.sin(t * 1.6 + i) * 3, 0, 6.3); c.stroke();
        c.fillStyle = on ? PAL.b : PAL.a; c.font = "700 11px " + SANS; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(N[i][0], pts[i].x, pts[i].y);
        c.fillStyle = on ? PAL.t : PAL.m; c.font = (on ? "700 12px " : "500 11px ") + SANS; c.fillText(N[i][1], pts[i].x, pts[i].y + (i % 2 ? -1 : 1) * (r + 22) * (i === 1 || i === 3 ? -1 : 1));
      }
    }
  };

  /* 01: the history of AI as a rising timeline, with a terminal asking the founding question */
  scenes.r1 = {
    label: "Animated timeline of milestones in the history of artificial intelligence, from 1950 to 2022.",
    ms: [[1950, "Turing Test"], [1956, "Dartmouth"], [1997, "Deep Blue"], [2012, "Deep learning"], [2017, "Transformers"], [2022, "Generative AI"]],
    draw: function (c, t, W, H, m, s) {
      var pad = Math.max(34, W * .09), n = this.ms.length, cyc = 13, k = reduce ? cyc * .8 : t % cyc;
      var prog = ease(k / 7.5) * 1.02, fade = k > 11 ? Math.max(0, (cyc - k) / 2) : 1, i;
      var pts = this.ms.map(function (_, i) { var f = i / (n - 1); return { x: pad + f * (W - 2 * pad), y: H * .8 - Math.pow(f, 1.7) * H * .5 }; });
      c.globalAlpha = fade;
      c.strokeStyle = rgba(PAL.b, .07); c.lineWidth = 1;
      for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(pad, H * (.2 + i * .13)); c.lineTo(W - pad, H * (.2 + i * .13)); c.stroke(); }
      var line = "Can machines think?", typed = Math.min(line.length, Math.floor(t * 9));
      c.fillStyle = PAL.m; c.font = "500 12px 'DM Mono',ui-monospace,monospace"; c.textAlign = "left"; c.textBaseline = "alphabetic";
      c.fillText("> " + (reduce ? line : line.slice(0, typed)) + (Math.floor(t * 2) % 2 || reduce ? "_" : " "), pad, H * .12);
      // path
      c.strokeStyle = PAL.a; c.lineWidth = 2; c.shadowColor = PAL.a; c.shadowBlur = 10; c.beginPath(); c.moveTo(pts[0].x, pts[0].y);
      for (i = 1; i < n; i++) {
        var seg = Math.max(0, Math.min(1, prog * (n - 1) - (i - 1))); if (seg <= 0) break;
        var a = pts[i - 1], b = pts[i], cx = (a.x + b.x) / 2, cy = b.y + (a.y - b.y) * .15;
        var e = quad(a, { x: cx, y: cy }, b, seg); // approximate partial curve
        c.quadraticCurveTo(a.x + (cx - a.x) * seg, a.y + (cy - a.y) * seg, e.x, e.y);
      }
      c.stroke(); c.shadowBlur = 0;
      for (i = 0; i < n; i++) {
        var shown = ease(prog * (n - 1) - (i - .15)); if (shown <= 0) continue;
        var on = Math.hypot(m.x - pts[i].x, m.y - pts[i].y) < 26, r = Math.max(.5, (6 + i * 2.6) * shown + (on ? 3 : 0) + Math.sin(t * 2.2 + i) * .8 * shown);
        c.fillStyle = rgba(PAL.a, .16 * shown); c.beginPath(); c.arc(pts[i].x, pts[i].y, r + 10, 0, 6.3); c.fill();
        c.fillStyle = i === n - 1 ? PAL.b : PAL.a; c.beginPath(); c.arc(pts[i].x, pts[i].y, r, 0, 6.3); c.fill();
        c.globalAlpha = fade * shown; c.textAlign = "center";
        c.fillStyle = PAL.b; c.font = "italic 600 " + (15 + i) + "px 'Playfair Display',Georgia,serif"; c.fillText(String(this.ms[i][0]), pts[i].x, pts[i].y - r - 16);
        c.fillStyle = on ? PAL.t : PAL.m; c.font = "500 11px 'DM Sans',sans-serif"; c.fillText(this.ms[i][1], pts[i].x, pts[i].y + r + 20);
        c.globalAlpha = fade;
      }
      c.globalAlpha = 1;
    }
  };

  /* 02: nested rings, AI contains ML contains DL contains generative AI, with technology satellites */
  scenes.r2 = {
    label: "Nested rings showing artificial intelligence, machine learning, deep learning and generative AI, with technologies orbiting.",
    rings: [["ARTIFICIAL INTELLIGENCE", .46], ["MACHINE LEARNING", .35], ["DEEP LEARNING", .24]],
    sats: [["Computer Vision", 0, .46], ["Language / NLP", 2.1, .46], ["Robotics", 4.2, .46], ["Neural networks", 1, .35], ["Reinforcement", 3.6, .35]],
    draw: function (c, t, W, H, m) {
      var cx = W / 2 + (m.in ? (m.x - W / 2) * .03 : 0), cy = H / 2 + (m.in ? (m.y - H / 2) * .03 : 0), i, R = Math.min(W, H);
      var wave = (t % 4) / 4; c.strokeStyle = rgba(PAL.b, .35 * (1 - wave)); c.lineWidth = 1.2; c.beginPath(); c.arc(cx, cy, R * (.08 + wave * .42), 0, 6.3); c.stroke();
      for (i = 0; i < this.rings.length; i++) {
        var r = R * this.rings[i][1], hot = Math.abs(Math.hypot(m.x - cx, m.y - cy) - r) < 18;
        c.save(); c.setLineDash([4, 9]); c.lineDashOffset = -t * (10 + i * 6) * (i % 2 ? -1 : 1);
        c.strokeStyle = hot ? PAL.b : rgba(PAL.b, .5 - i * .08); c.lineWidth = hot ? 2.2 : 1.3; c.beginPath(); c.arc(cx, cy, r, 0, 6.3); c.stroke(); c.restore();
        c.fillStyle = hot ? PAL.t : PAL.m; c.font = "600 9.5px " + SANS; c.textAlign = "center"; c.fillText(this.rings[i][0], cx, cy - r - 8);
      }
      var g = c.createRadialGradient(cx, cy, 0, cx, cy, R * .13); g.addColorStop(0, rgba(PAL.b, .95)); g.addColorStop(.5, rgba(PAL.a, .55)); g.addColorStop(1, rgba(PAL.c, 0));
      c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * (.13 + Math.sin(t * 2) * .006), 0, 6.3); c.fill();
      c.fillStyle = "#16091f"; c.font = "700 10px " + SANS; c.textBaseline = "middle"; c.fillText("GENERATIVE", cx, cy - 6); c.fillText("AI", cx, cy + 7); c.textBaseline = "alphabetic";
      for (i = 0; i < this.sats.length; i++) {
        var sa = this.sats[i], ang = sa[1] + t * (.22 - i * .02), rr_ = R * sa[2], x = cx + Math.cos(ang) * rr_, y = cy + Math.sin(ang) * rr_;
        var on = Math.hypot(m.x - x, m.y - y) < 22;
        c.strokeStyle = rgba(PAL.a, .25); c.lineWidth = 1; c.beginPath(); c.moveTo(cx, cy); c.lineTo(x, y); c.stroke();
        c.fillStyle = rgba(PAL.a, .25); c.beginPath(); c.arc(x, y, on ? 16 : 11, 0, 6.3); c.fill();
        c.fillStyle = on ? PAL.t : PAL.b; c.beginPath(); c.arc(x, y, on ? 6 : 4.5, 0, 6.3); c.fill();
        c.fillStyle = on ? PAL.t : PAL.m; c.font = (on ? "700 " : "500 ") + "10.5px " + SANS; c.fillText(sa[0], x, y - 15);
      }
    }
  };

  /* 03: a model learning, explained step by step so a first-time visitor can follow it */
  scenes.r3 = {
    label: "Animation in three steps: examples start scattered, the model groups similar ones, then predicts the group of a new example.",
    steps: ["Data", "Training", "Prediction"],
    notes: ["1. The model is shown many examples. At first they are scattered and it knows nothing.",
            "2. It adjusts itself over and over, pulling similar examples into groups. The error (loss) falls.",
            "3. A brand-new example arrives. The model uses what it learned to predict its group."],
    names: ["Group A", "Group B", "Group C"],
    init: function (s, W, H) {
      var cs = [[.24, .30, "b"], [.68, .26, "a"], [.46, .62, "c"]]; s.pts = [];
      for (var i = 0; i < 90; i++) { var k = i % 3, cc = cs[k]; s.pts.push({ k: k, sx: Math.random(), sy: Math.random() * .8, ox: (Math.random() + Math.random() + Math.random() - 1.5) * .12, oy: (Math.random() + Math.random() + Math.random() - 1.5) * .12, cx: cc[0], cy: cc[1], col: cc[2] }); }
      s.cs = cs; s.newK = 0;
    },
    wrap: function (c, text, x, y, maxW, lh) {
      var words = text.split(" "), line = "", yy = y, i;
      for (i = 0; i < words.length; i++) { var test = line ? line + " " + words[i] : words[i]; if (c.measureText(test).width > maxW && line) { c.fillText(line, x, yy); line = words[i]; yy += lh; } else line = test; }
      c.fillText(line, x, yy);
    },
    draw: function (c, t, W, H, m, s) {
      var cyc = 18, k = reduce ? 12 : t % cyc, i;
      var e = ease((k - 1.2) / 7.5), step = k < 1.2 ? 0 : (k < 9.6 ? 1 : 2), fade = k > 16.4 ? Math.max(0, (cyc - k) / 1.6) : 1;
      if (k < .4 && !reduce) s.newK = (s.newK + 1) % 3;
      var topH = H - 112;
      c.globalAlpha = fade;
      for (i = 0; i < 3; i++) { var cc = s.cs[i]; c.strokeStyle = rgba(PAL[cc[2]], .4 * e); c.setLineDash([3, 6]); c.beginPath(); c.arc(cc[0] * W, cc[1] * topH, Math.min(W, topH) * .15, 0, 6.3); c.stroke(); c.setLineDash([]);
        if (e > .85) { c.fillStyle = PAL[cc[2]]; c.font = "700 10px " + SANS; c.textAlign = "center"; c.fillText(this.names[i].toUpperCase(), cc[0] * W, cc[1] * topH - Math.min(W, topH) * .15 - 7); } }
      for (i = 0; i < s.pts.length; i++) {
        var p = s.pts[i], x0 = p.sx * W * .92 + W * .04, y0 = p.sy * topH + 16, x1 = (p.cx + p.ox) * W, y1 = (p.cy + p.oy) * topH;
        var x = x0 + (x1 - x0) * e + Math.sin(t * 1.3 + i) * (1 - e) * 5, y = y0 + (y1 - y0) * e + Math.cos(t * 1.1 + i) * (1 - e) * 5;
        var dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (m.in && d < 60 && d > 0) { x += dx / d * (60 - d) * .5; y += dy / d * (60 - d) * .5; }
        c.fillStyle = rgba(PAL.m, .55 * (1 - e)); c.beginPath(); c.arc(x, y, 3, 0, 6.3); c.fill();
        c.fillStyle = rgba(PAL[p.col], .95 * e); c.shadowColor = PAL[p.col]; c.shadowBlur = 8 * e; c.beginPath(); c.arc(x, y, 3.4, 0, 6.3); c.fill(); c.shadowBlur = 0;
      }
      if (step === 2) {
        var tgt = s.cs[s.newK], u = ease((k - 9.8) / 2.4), nx = W * .9 + (tgt[0] * W - W * .9) * u, ny = H * .08 + (tgt[1] * topH - H * .08) * u;
        c.fillStyle = PAL.t; c.shadowColor = PAL.t; c.shadowBlur = 14; c.beginPath(); c.arc(nx, ny, 6, 0, 6.3); c.fill(); c.shadowBlur = 0;
        c.fillStyle = "#050505"; c.font = "800 9px " + SANS; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", nx, ny + .5); c.textBaseline = "alphabetic";
        c.fillStyle = PAL.t; c.font = "600 11px " + SANS; c.textAlign = u < .95 ? "right" : "center";
        c.fillText(u < .95 ? "new example" : "predicted: " + this.names[s.newK], u < .95 ? nx - 12 : nx, u < .95 ? ny + 4 : ny + 22);
      }
      c.textAlign = "left"; c.font = "600 10px " + SANS; c.fillStyle = PAL.m; c.fillText("TRAINING", 14, 22); c.fillStyle = PAL.t; c.fillText(String(Math.round(e * 120)).padStart(3, "0") + " / 120", 76, 22);
      c.fillStyle = PAL.m; c.fillText("ERROR", 14, 38); c.fillStyle = PAL.d || PAL.t; c.fillText((.92 * (1 - e) + .03).toFixed(2), 76, 38);
      // step bar + plain-language caption
      var by = H - 100; c.fillStyle = rgba(PAL.m, .08); rr(c, 8, by, W - 16, 92, 12); c.fill();
      var cw = (W - 40) / 3;
      for (i = 0; i < 3; i++) {
        var on = i === step, bx = 20 + i * cw;
        c.fillStyle = on ? PAL.a : rgba(PAL.m, .22); rr(c, bx, by + 12, cw - 8, 4, 2); c.fill();
        c.fillStyle = on ? PAL.t : PAL.m; c.font = (on ? "700 " : "500 ") + "11px " + SANS; c.textAlign = "left"; c.fillText((i + 1) + "  " + this.steps[i].toUpperCase(), bx, by + 34);
      }
      c.fillStyle = PAL.t; c.font = "500 12.5px " + SANS; c.textAlign = "left"; this.wrap(c, this.notes[step], 20, by + 56, W - 40, 17);
      c.globalAlpha = 1;
    }
  };

  /* 04: does it understand? tokens orbit a core; patterns ripple out, and the question "meaning?" appears */
  scenes.r4 = {
    label: "Words and data points orbiting an AI core. The label alternates between pattern recognition and the question of meaning.",
    words: ["pattern", "data", "context", "token", "probability", "language", "answer", "?", "prediction", "meaning?"],
    draw: function (c, t, W, H, m) {
      var cx = W / 2, cy = H / 2, R = Math.min(W, H) * .62, mx = m.in ? (m.x - cx) / W : 0, my = m.in ? (m.y - cy) / H : 0, i;
      for (i = 0; i < 3; i++) { c.strokeStyle = rgba(PAL.b, .16 + i * .03); c.lineWidth = 1; c.beginPath(); c.ellipse(cx + mx * 14 * i, cy + my * 10 * i, R * (.5 + i * .22), R * (.2 + i * .1), -.38 + i * .22, 0, 6.3); c.stroke(); }
      var q = (t % 6) / 6; c.strokeStyle = rgba(PAL.a, .5 * (1 - q)); c.lineWidth = 1.6; c.beginPath(); c.arc(cx, cy, R * (.1 + q * .55), 0, 6.3); c.stroke();
      var words = this.words, back = [], front = [];
      for (i = 0; i < words.length; i++) {
        var o = i % 3, ang = i * 2.4 + t * (.28 - o * .06), a = R * (.5 + o * .22), b = R * (.2 + o * .1), rot = -.38 + o * .22;
        var ex = Math.cos(ang) * a, ey = Math.sin(ang) * b, x = cx + mx * 14 * o + ex * Math.cos(rot) - ey * Math.sin(rot), y = cy + my * 10 * o + ex * Math.sin(rot) + ey * Math.cos(rot);
        (Math.sin(ang) > 0 ? front : back).push({ w: words[i], x: x, y: y, d: .45 + .55 * (Math.sin(ang) + 1) / 2 });
      }
      function drawW(L) { L.forEach(function (p) { c.globalAlpha = p.d; var q2 = p.w.indexOf("?") >= 0; c.fillStyle = q2 ? PAL.t : PAL.b; c.font = (q2 ? "700 " : "500 ") + (10 + p.d * 3) + "px 'DM Mono',ui-monospace,monospace"; c.textAlign = "center"; c.fillText(p.w, p.x, p.y); c.fillStyle = rgba(PAL.b, .8); c.beginPath(); c.arc(p.x, p.y + 6, 1.6, 0, 6.3); c.fill(); }); c.globalAlpha = 1; }
      drawW(back);
      var gr = c.createRadialGradient(cx - R * .05, cy - R * .06, R * .02, cx, cy, R * .2); gr.addColorStop(0, "#6fb4c6"); gr.addColorStop(.55, PAL.a); gr.addColorStop(1, "#0b2535");
      c.shadowColor = PAL.a; c.shadowBlur = 36 + Math.sin(t * 2) * 8; c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, R * .17, 0, 6.3); c.fill(); c.shadowBlur = 0;
      c.fillStyle = PAL.t; c.font = "800 " + R * .1 + "px " + SANS; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("AI", cx, cy); c.textBaseline = "alphabetic";
      drawW(front);
      var ph = (t % 6) < 3 ? 0 : 1, fa = Math.abs(Math.sin((t % 3) / 3 * Math.PI));
      c.globalAlpha = .25 + .75 * fa; c.fillStyle = ph ? PAL.t : PAL.b; c.font = "600 12px 'DM Mono',ui-monospace,monospace"; c.fillText(ph ? "MEANING?" : "PATTERN RECOGNITION", cx, cy + R * .34); c.globalAlpha = 1;
    }
  };

  /* ---------- engine ---------- */
  var scene = scenes[theme];
  if (!scene) return;
  host.textContent = ""; host.setAttribute("data-fx", theme);
  var cv = document.createElement("canvas"); cv.setAttribute("role", "img"); cv.setAttribute("aria-label", scene.label); host.appendChild(cv);
  if (theme === "index") {
    var ul = document.createElement("ul"); ul.className = "sx-sr";
    scene.nodes.forEach(function (n) { var li = document.createElement("li"), a = document.createElement("a"); a.href = n[2]; a.textContent = n[0] + " " + n[1]; li.appendChild(a); ul.appendChild(li); });
    host.appendChild(ul);
  }
  var ctx = cv.getContext("2d"), W = 0, H = 0, state = {}, mouse = { x: -999, y: -999, in: false }, t0 = performance.now(), raf = 0, visible = true;
  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2); W = host.clientWidth; H = host.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (scene.init) scene.init(state, W, H); if (reduce) frame(performance.now());
  }
  function frame(now) {
    var t = reduce ? 9 : (now - t0) / 1000; ctx.clearRect(0, 0, W, H); ctx.textBaseline = "alphabetic";
    scene.draw(ctx, t, W, H, mouse, state); cv.style.cursor = state.cursor || "default";
    if (!reduce && visible) raf = requestAnimationFrame(frame);
  }
  function pos(e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.in = true; }
  cv.addEventListener("pointermove", pos); cv.addEventListener("pointerdown", pos);
  cv.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; mouse.in = false; });
  cv.addEventListener("click", function () { if (state.href) location.href = state.href; });
  window.addEventListener("resize", size);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !visible) { visible = true; if (!reduce) raf = requestAnimationFrame(frame); } visible = v; }, { threshold: 0 }).observe(host);
  size(); if (!reduce) raf = requestAnimationFrame(frame);
})();
