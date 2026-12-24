/* THE SALT LEDGER v3 — buildings and people, drawn fresh.
   Light from the left: lit faces cream/gold, shade faces plum-brown,
   long shadows to the right. Scale = depth in the perspective. */
(function () {
  'use strict';
  var G = window.SL3;

  function shade(c, x, y, w, h) {
    var g = c.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, 'rgba(255,226,160,0.34)');
    g.addColorStop(0.55, 'rgba(255,226,160,0)');
    g.addColorStop(1, 'rgba(84,38,52,0.34)');
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }

  /* Bell tower: tapered, banded, arched bell opening, cone roof. */
  G.tower = function (c, x, base, h, roof, haze) {
    var w = h * 0.34;
    G.shadow(c, x - w * 0.4, base, h * 1.15, h * 0.10, 0.30);
    c.save();
    if (haze) c.globalAlpha = 0.72;
    /* body */
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#fff6dd'); g.addColorStop(0.55, '#f3ddba'); g.addColorStop(1, '#c99a7d');
    G.poly(c, [[x - w / 2, base], [x - w * 0.36, base - h * 0.78],
               [x + w * 0.36, base - h * 0.78], [x + w / 2, base]], g, 'rgba(90,50,40,0.55)', 1.6);
    /* bands */
    c.strokeStyle = 'rgba(176,84,58,0.8)';
    [0.24, 0.46, 0.66].forEach(function (t) {
      var y = base - h * t, ww = w * (1 - t * 0.28);
      c.lineWidth = Math.max(1.4, h * 0.022);
      c.beginPath(); c.moveTo(x - ww / 2, y); c.lineTo(x + ww / 2, y); c.stroke();
    });
    /* door + windows */
    c.fillStyle = '#4a2c22';
    G.rr(c, x - w * 0.13, base - h * 0.24, w * 0.26, h * 0.24, w * 0.12); c.fill();
    c.fillStyle = '#2c4a56';
    [[-0.16, 0.56], [0.10, 0.40]].forEach(function (p) {
      G.rr(c, x + p[0] * w, base - h * p[1], w * 0.15, h * 0.11, 3); c.fill();
    });
    /* bell arch */
    var ay = base - h * 0.78, aw = w * 0.62;
    c.fillStyle = '#fff1d2';
    G.rr(c, x - aw / 2, ay - h * 0.02, aw, h * 0.17, 4); c.fill();
    c.strokeStyle = 'rgba(90,50,40,0.6)'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#31424e';
    c.beginPath();
    c.moveTo(x - aw * 0.30, ay + h * 0.15);
    c.lineTo(x - aw * 0.30, ay + h * 0.05);
    c.quadraticCurveTo(x, ay - h * 0.045, x + aw * 0.30, ay + h * 0.05);
    c.lineTo(x + aw * 0.30, ay + h * 0.15); c.closePath(); c.fill();
    /* bell */
    c.fillStyle = G.GOLD;
    c.beginPath();
    c.moveTo(x - aw * 0.17, ay + h * 0.115);
    c.quadraticCurveTo(x - aw * 0.15, ay + h * 0.02, x, ay + h * 0.015);
    c.quadraticCurveTo(x + aw * 0.15, ay + h * 0.02, x + aw * 0.17, ay + h * 0.115);
    c.closePath(); c.fill();
    c.strokeStyle = '#9a6214'; c.lineWidth = 1.3; c.stroke();
    c.fillStyle = '#7a4c10';
    c.beginPath(); c.arc(x, ay + h * 0.13, Math.max(2, h * 0.018), 0, Math.PI * 2); c.fill();
    /* cone roof + finial flag */
    var ry = ay - h * 0.02;
    G.poly(c, [[x - aw * 0.66, ry], [x, ry - h * 0.30], [x + aw * 0.66, ry]],
           roof || '#b03a2e', 'rgba(80,30,26,0.7)', 1.6);
    G.poly(c, [[x, ry - h * 0.30], [x + aw * 0.66, ry], [x + aw * 0.1, ry]], 'rgba(70,24,34,0.38)');
    c.strokeStyle = '#5d3b26'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, ry - h * 0.30); c.lineTo(x, ry - h * 0.40); c.stroke();
    c.fillStyle = G.GOLD;
    c.beginPath();
    c.moveTo(x, ry - h * 0.40);
    c.quadraticCurveTo(x + h * 0.11, ry - h * 0.385, x + h * 0.17, ry - h * 0.355);
    c.quadraticCurveTo(x + h * 0.08, ry - h * 0.34, x, ry - h * 0.335);
    c.closePath(); c.fill();
    c.restore();
  };

  /* Chapel / house with steep roof, lit left wall, shadow right. */
  G.house = function (c, x, base, w, h, roof, wall, haze) {
    G.shadow(c, x - w * 0.35, base, w * 1.7, h * 0.14, 0.28);
    c.save();
    if (haze) c.globalAlpha = 0.78;
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, wall || '#fff3d8'); g.addColorStop(1, '#d8ab84');
    c.fillStyle = g;
    c.fillRect(x - w / 2, base - h * 0.62, w, h * 0.62);
    c.strokeStyle = 'rgba(90,50,40,0.55)'; c.lineWidth = 1.5;
    c.strokeRect(x - w / 2, base - h * 0.62, w, h * 0.62);
    /* roof */
    G.poly(c, [[x - w * 0.62, base - h * 0.62], [x, base - h], [x + w * 0.62, base - h * 0.62]],
           roof || '#a63d2c', 'rgba(80,30,26,0.7)', 1.6);
    G.poly(c, [[x, base - h], [x + w * 0.62, base - h * 0.62], [x + w * 0.08, base - h * 0.62]],
           'rgba(70,24,34,0.40)');
    /* roof tile strokes */
    c.strokeStyle = 'rgba(255,220,180,0.35)'; c.lineWidth = 1.2;
    for (var i = 1; i < 4; i++) {
      var t = i / 4;
      c.beginPath();
      c.moveTo(x - w * 0.62 + w * 0.62 * t, base - h * 0.62 - h * 0.38 * t);
      c.lineTo(x + w * 0.62 - w * 0.62 * t, base - h * 0.62 - h * 0.38 * t);
      c.stroke();
    }
    /* door, round window, side windows */
    c.fillStyle = '#4a2c22';
    G.rr(c, x - w * 0.11, base - h * 0.36, w * 0.22, h * 0.36, w * 0.1); c.fill();
    c.fillStyle = '#ffe9a8';
    c.beginPath(); c.arc(x, base - h * 0.74, w * 0.10, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#2c4a56';
    [-0.34, 0.24].forEach(function (dx) {
      G.rr(c, x + dx * w, base - h * 0.50, w * 0.16, h * 0.20, 3); c.fill();
      c.strokeStyle = 'rgba(255,240,210,0.8)'; c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(x + dx * w + w * 0.08, base - h * 0.50);
      c.lineTo(x + dx * w + w * 0.08, base - h * 0.30);
      c.stroke();
    });
    c.restore();
  };

  /* The Saltgate: great arch, twin towers, hanging toll bell, gauge. */
  G.gate = function (c, x, base, w, h) {
    G.shadow(c, x - w * 0.4, base, w * 1.15, h * 0.09, 0.30);
    var tw = w * 0.20;
    [-1, 1].forEach(function (s) {
      var tx = x + s * (w / 2 - tw / 2);
      var g = c.createLinearGradient(tx - tw / 2, 0, tx + tw / 2, 0);
      g.addColorStop(0, '#fff3d8'); g.addColorStop(1, '#caa07e');
      c.fillStyle = g;
      c.fillRect(tx - tw / 2, base - h, tw, h);
      c.strokeStyle = 'rgba(90,50,40,0.6)'; c.lineWidth = 1.8;
      c.strokeRect(tx - tw / 2, base - h, tw, h);
      G.poly(c, [[tx - tw * 0.68, base - h], [tx, base - h * 1.24], [tx + tw * 0.68, base - h]],
             '#14606b', 'rgba(20,50,56,0.7)', 1.8);
      c.fillStyle = '#2c4a56';
      G.rr(c, tx - tw * 0.16, base - h * 0.82, tw * 0.32, h * 0.16, 5); c.fill();
      G.rr(c, tx - tw * 0.16, base - h * 0.52, tw * 0.32, h * 0.16, 5); c.fill();
      c.fillStyle = G.GOLD;
      c.beginPath(); c.arc(tx, base - h * 1.27, 5, 0, Math.PI * 2); c.fill();
    });
    /* arch beam + opening */
    var ay = base - h * 0.86;
    c.fillStyle = '#f7e3bc';
    c.fillRect(x - w / 2, ay, w, h * 0.20);
    c.strokeStyle = 'rgba(90,50,40,0.65)'; c.lineWidth = 2;
    c.strokeRect(x - w / 2, ay, w, h * 0.20);
    c.fillStyle = '#14606b';
    c.fillRect(x - w / 2, ay, w, h * 0.055);
    /* arch curve cut: paint sky/ground through */
    c.save();
    c.beginPath();
    c.moveTo(x - w * 0.27, base);
    c.lineTo(x - w * 0.27, base - h * 0.42);
    c.quadraticCurveTo(x, base - h * 0.78, x + w * 0.27, base - h * 0.42);
    c.lineTo(x + w * 0.27, base); c.closePath();
    var ag = c.createLinearGradient(0, base - h * 0.78, 0, base);
    ag.addColorStop(0, '#7fb6c4'); ag.addColorStop(0.45, '#d9c49a'); ag.addColorStop(1, '#d98a63');
    c.fillStyle = ag; c.fill();
    c.clip();
    /* road through the arch, converging */
    G.ribbon(c, [x - 8, base], [x + 6, base - h * 0.3], [x + 14, base - h * 0.52],
             w * 0.34, 10, '#f6e3bc', 'rgba(122,72,52,0.6)');
    c.restore();
    c.strokeStyle = '#8a5a33'; c.lineWidth = 5;
    c.beginPath();
    c.moveTo(x - w * 0.27, base);
    c.lineTo(x - w * 0.27, base - h * 0.42);
    c.quadraticCurveTo(x, base - h * 0.78, x + w * 0.27, base - h * 0.42);
    c.lineTo(x + w * 0.27, base); c.stroke();
    /* toll bell hanging in the arch */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, ay + h * 0.20); c.lineTo(x, ay + h * 0.30); c.stroke();
    c.fillStyle = G.GOLD;
    c.beginPath();
    c.moveTo(x - 17, ay + h * 0.42);
    c.quadraticCurveTo(x - 14, ay + h * 0.30, x, ay + h * 0.29);
    c.quadraticCurveTo(x + 14, ay + h * 0.30, x + 17, ay + h * 0.42);
    c.closePath(); c.fill();
    c.strokeStyle = '#9a6214'; c.lineWidth = 1.6; c.stroke();
    /* bunting across the beam */
    var cols = ['#c8432b', '#f2b63c', '#17808c', '#e86a92'];
    for (var i = 0; i < 9; i++) {
      var bx = x - w * 0.42 + i * w * 0.105;
      var by = ay + h * 0.075 + Math.sin(i / 8 * Math.PI) * h * 0.035;
      c.fillStyle = cols[i % 4];
      G.poly(c, [[bx, by], [bx + w * 0.07, by], [bx + w * 0.035, by + h * 0.075]], cols[i % 4]);
    }
  };

  /* Reed boat with pole, letters dry under a reed hood. */
  G.boat = function (c, x, y, s, flip) {
    c.save(); c.translate(x, y); c.scale((flip ? -1 : 1) * s, s);
    G.shadow(c, -30, 16, 130, 14, 0.25);
    c.fillStyle = '#7a4c2a';
    c.beginPath();
    c.moveTo(-62, 0); c.quadraticCurveTo(0, 26, 66, -6);
    c.lineTo(52, 8); c.quadraticCurveTo(0, 34, -48, 12);
    c.closePath(); c.fill();
    c.strokeStyle = '#4a2c18'; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.55)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-56, 2); c.quadraticCurveTo(0, 24, 58, -3); c.stroke();
    /* reed hood + letters */
    c.fillStyle = '#a9a24b';
    c.beginPath();
    c.moveTo(-26, 2); c.quadraticCurveTo(2, -34, 30, 0); c.closePath(); c.fill();
    c.strokeStyle = '#6d7a33'; c.lineWidth = 1.6;
    for (var i = -2; i < 3; i++) {
      c.beginPath(); c.moveTo(i * 11, 0);
      c.quadraticCurveTo(i * 8, -20, 2 + i * 4, -30 + Math.abs(i) * 5); c.stroke();
    }
    c.fillStyle = '#fff8e8';
    c.save(); c.translate(40, -8); c.rotate(-0.18);
    c.fillRect(-13, -8, 26, 16);
    c.strokeStyle = '#b03a2e'; c.lineWidth = 1.6; c.strokeRect(-13, -8, 26, 16);
    c.beginPath(); c.moveTo(-13, -8); c.lineTo(0, 2); c.lineTo(13, -8); c.stroke();
    c.restore();
    c.restore();
  };
})();

/* ---- people: Mara in motion, keepers (appended second half) ---- */
(function () {
  'use strict';
  var G = window.SL3;

  function wheel(c, x, y, r, phase) {
    c.save(); c.translate(x, y);
    /* motion blur arc */
    c.strokeStyle = 'rgba(70,44,34,0.30)'; c.lineWidth = r * 0.16; c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, r * 0.92, phase + 2.4, phase + 4.4); c.stroke();
    c.strokeStyle = '#3d2a20'; c.lineWidth = Math.max(3, r * 0.11);
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,0.85)'; c.lineWidth = Math.max(1.6, r * 0.045);
    c.beginPath(); c.arc(0, 0, r * 0.88, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#6d4a2f'; c.lineWidth = Math.max(2, r * 0.055);
    for (var i = 0; i < 8; i++) {
      var a = phase + i * Math.PI / 4;
      c.beginPath(); c.moveTo(0, 0);
      c.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92); c.stroke();
    }
    c.fillStyle = G.GOLD;
    c.beginPath(); c.arc(0, 0, r * 0.16, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 1.6; c.stroke();
    c.restore();
  }
  G.wheel = wheel;

  function letter(c, x, y, w, rot, seal) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    c.fillStyle = '#fff8e8'; c.fillRect(-w / 2, -w * 0.32, w, w * 0.64);
    c.strokeStyle = '#a63d2c'; c.lineWidth = 1.8; c.strokeRect(-w / 2, -w * 0.32, w, w * 0.64);
    c.beginPath();
    c.moveTo(-w / 2, -w * 0.32); c.lineTo(0, w * 0.06); c.lineTo(w / 2, -w * 0.32);
    c.stroke();
    c.fillStyle = seal || '#c0392b';
    c.beginPath(); c.arc(0, w * 0.10, w * 0.11, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  G.letter = letter;

  /* Mara Venn pedalling the salt cart, facing right, mid-stride.
     (x,y) = ground under the cart centre; s=1 -> ~215px tall.
     phase drives wheels, pedals, scarf and dust: she is MOVING. */
  G.maraCart = function (c, x, y, s, phase, opts) {
    opts = opts || {};
    phase = phase == null ? 0.7 : phase;
    c.save(); c.translate(x, y); c.scale(s, s);
    var bob = Math.sin(phase * 2) * 2.2;
    /* long shadow right */
    G.shadow(c, -120, 2, 330, 30, 0.34);
    /* salt dust kicked up behind the rear wheel */
    var r = G.rng(31);
    for (var i = 0; i < 16; i++) {
      var dx = -128 - r() * 92, dy = -6 - r() * 44;
      var dr = 7 + r() * 17;
      c.save(); c.globalAlpha = 0.16 + r() * 0.30;
      c.fillStyle = r() > 0.4 ? '#fff0cd' : '#e8b58c';
      c.beginPath(); c.ellipse(dx, dy, dr * 1.35, dr * 0.72, -0.2, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    /* speed lines */
    c.strokeStyle = 'rgba(255,248,230,0.65)'; c.lineWidth = 3; c.lineCap = 'round';
    [[-196, -118, 58], [-178, -84, 44], [-206, -52, 66]].forEach(function (l) {
      c.beginPath(); c.moveTo(l[0], l[1] + bob); c.lineTo(l[0] + l[2], l[1] + bob); c.stroke();
    });

    wheel(c, -96, -47, 47, phase);
    wheel(c, 108, -47, 47, phase + 0.55);
    /* frame + bed */
    c.strokeStyle = '#14606b'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-96, -47); c.lineTo(-18, -96); c.lineTo(66, -92); c.lineTo(108, -47);
    c.moveTo(66, -92); c.lineTo(18, -52); c.lineTo(-96, -47);
    c.moveTo(18, -52); c.lineTo(-6, -104);
    c.stroke();
    c.strokeStyle = 'rgba(255,240,210,0.7)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-92, -50); c.lineTo(-18, -99); c.stroke();
    /* wooden bed planks */
    c.fillStyle = '#8a5a33';
    G.rr(c, -128, -104, 92, 15, 4); c.fill();
    c.strokeStyle = '#5d3b26'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(60,36,20,0.55)'; c.lineWidth = 1.4;
    [-104, -80, -56].forEach(function (px) {
      c.beginPath(); c.moveTo(px, -104); c.lineTo(px, -89); c.stroke();
    });
    /* salt sacks on the bed, stamped S */
    [[-104, -122, 30], [-66, -120, 27], [-86, -146, 25]].forEach(function (sk) {
      var g = c.createLinearGradient(sk[0] - sk[2], 0, sk[0] + sk[2], 0);
      g.addColorStop(0, '#fff6dd'); g.addColorStop(1, '#d9b285');
      c.fillStyle = g;
      c.beginPath(); c.ellipse(sk[0], sk[1], sk[2], sk[2] * 0.78, -0.08, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(122,76,44,0.75)'; c.lineWidth = 1.8; c.stroke();
      c.fillStyle = '#14606b';
      c.font = '800 ' + (sk[2] * 0.72) + 'px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('S', sk[0], sk[1] + 1);
    });
    /* front basket with sealed letters */
    c.fillStyle = '#a9743f';
    G.poly(c, [[72, -118], [132, -118], [124, -76], [80, -76]], '#a9743f', '#5d3b26', 2.2);
    c.strokeStyle = 'rgba(70,42,22,0.6)'; c.lineWidth = 1.6;
    [88, 102, 116].forEach(function (px) {
      c.beginPath(); c.moveTo(px, -118); c.lineTo(px - 3, -76); c.stroke();
    });
    c.beginPath(); c.moveTo(74, -98); c.lineTo(130, -98); c.stroke();
    letter(c, 92, -128, 40, -0.22);
    letter(c, 116, -124, 36, 0.16, '#14606b');
    if (!opts.noFlag) {
      c.strokeStyle = '#5d3b26'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-124, -104); c.lineTo(-124, -168); c.stroke();
      c.fillStyle = G.GOLD;
      c.beginPath();
      c.moveTo(-124, -168);
      c.quadraticCurveTo(-100, -164 + Math.sin(phase * 3) * 3, -82, -156);
      c.quadraticCurveTo(-102, -150, -124, -148);
      c.closePath(); c.fill();
    }

    /* ---- Mara ---- */
    c.save(); c.translate(0, bob);
    var hip = [-2, -122], shoulder = [24, -168], head = [38, -192];
    /* scarf ribbons flying left */
    c.fillStyle = '#d94f6a';
    c.beginPath();
    c.moveTo(26, -176);
    c.quadraticCurveTo(-24, -188 + Math.sin(phase * 3.1) * 7, -80, -178 + Math.sin(phase * 3.1 + 1) * 10);
    c.quadraticCurveTo(-28, -168, 22, -164);
    c.closePath(); c.fill();
    c.fillStyle = '#f2b63c';
    c.beginPath();
    c.moveTo(24, -164);
    c.quadraticCurveTo(-18, -166 + Math.cos(phase * 2.7) * 6, -58, -146 + Math.cos(phase * 2.7 + 1) * 8);
    c.quadraticCurveTo(-14, -148, 20, -150);
    c.closePath(); c.fill();
    /* coat skirt streaming */
    var cg = c.createLinearGradient(-40, -170, 60, -90);
    cg.addColorStop(0, '#d94f35'); cg.addColorStop(0.6, '#b53424'); cg.addColorStop(1, '#7e2418');
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(hip[0] - 6, hip[1] - 44);
    c.quadraticCurveTo(shoulder[0] + 16, shoulder[1] + 6, shoulder[0] + 20, shoulder[1] + 34);
    c.quadraticCurveTo(34, -104, 22, -84);
    c.quadraticCurveTo(-14, -92, -44, -76 + Math.sin(phase * 2.4) * 5);
    c.quadraticCurveTo(-38, -116, hip[0] - 6, hip[1] - 44);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,26,18,0.65)'; c.lineWidth = 2; c.stroke();
    /* coat light edge (sun left) */
    c.strokeStyle = 'rgba(255,196,120,0.85)'; c.lineWidth = 3.4;
    c.beginPath();
    c.moveTo(hip[0] - 8, hip[1] - 42);
    c.quadraticCurveTo(-30, -118, -42, -80 + Math.sin(phase * 2.4) * 5);
    c.stroke();
    /* belt + satchel with the letter */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-14, -118); c.lineTo(30, -112); c.stroke();
    c.fillStyle = '#7a4c2a';
    G.rr(c, -34, -112, 34, 30, 5); c.fill();
    c.strokeStyle = '#4a2c18'; c.lineWidth = 2; c.stroke();
    letter(c, -17, -116, 30, -0.1);
    /* pedalling legs: crank at (16,-54) */
    var crank = [16, -54];
    [0, Math.PI].forEach(function (off, li) {
      var a = phase * 1.6 + off;
      var foot = [crank[0] + Math.cos(a) * 21, crank[1] + Math.sin(a) * 21];
      var knee = [(hip[0] + foot[0]) / 2 + 17, (hip[1] + foot[1]) / 2 - 4];
      c.strokeStyle = li ? '#274b5c' : '#315f73';
      c.lineWidth = 13; c.lineCap = 'round';
      c.beginPath(); c.moveTo(hip[0] + 4, hip[1] + 4); c.lineTo(knee[0], knee[1]); c.stroke();
      c.lineWidth = 10;
      c.beginPath(); c.moveTo(knee[0], knee[1]); c.lineTo(foot[0], foot[1]); c.stroke();
      /* boot */
      c.fillStyle = '#3d2a20';
      c.save(); c.translate(foot[0], foot[1]); c.rotate(0.12);
      G.rr(c, -6, -5, 24, 10, 4); c.fill();
      c.restore();
    });
    c.strokeStyle = '#3d2a20'; c.lineWidth = 3.4;
    c.beginPath(); c.arc(crank[0], crank[1], 21, 0, Math.PI * 2); c.stroke();
    /* arm to handlebar */
    var hand = [76, -126];
    c.strokeStyle = '#b53424'; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.moveTo(shoulder[0] + 8, shoulder[1] + 16);
    c.quadraticCurveTo(56, -138, hand[0], hand[1]); c.stroke();
    c.fillStyle = '#f0b98a';
    c.beginPath(); c.arc(hand[0], hand[1], 7.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#3d2a20'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(66, -118); c.quadraticCurveTo(78, -132, 90, -124); c.stroke();
    /* head in profile, looking ahead (right) */
    c.fillStyle = '#f0b98a';
    c.beginPath(); c.arc(head[0], head[1], 20, 0, Math.PI * 2); c.fill();
    /* nose + chin */
    c.beginPath();
    c.moveTo(head[0] + 16, head[1] - 2); c.lineTo(head[0] + 24, head[1] + 3);
    c.lineTo(head[0] + 15, head[1] + 6); c.closePath(); c.fill();
    /* hair: dark sweep + bun, turmeric band */
    c.fillStyle = '#2b1c16';
    c.beginPath(); c.arc(head[0] - 3, head[1] - 5, 20.5, Math.PI * 0.95, Math.PI * 2.02); c.fill();
    c.beginPath(); c.arc(head[0] - 19, head[1] - 13, 10.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = G.GOLD; c.lineWidth = 5;
    c.beginPath(); c.arc(head[0] - 2, head[1] - 4, 20, Math.PI * 1.18, Math.PI * 1.72); c.stroke();
    /* eye + brow + cheek */
    c.fillStyle = '#241611';
    c.beginPath(); c.arc(head[0] + 11, head[1] - 2, 2.6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#241611'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(head[0] + 6, head[1] - 9); c.lineTo(head[0] + 15, head[1] - 8); c.stroke();
    c.save(); c.globalAlpha = 0.5; c.fillStyle = '#e86a5a';
    c.beginPath(); c.ellipse(head[0] + 7, head[1] + 7, 6, 3.6, 0, 0, Math.PI * 2); c.fill();
    c.restore();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2;
    c.beginPath(); c.arc(head[0] + 12, head[1] + 8, 5, 0.15, 1.5); c.stroke();
    c.restore(); /* bob */
    c.restore();
  };

  /* Standing keeper, waving / holding a ledger. s=1 -> ~120px. */
  G.keeper = function (c, x, y, s, coat, wave, ledger) {
    c.save(); c.translate(x, y); c.scale(s, s);
    G.shadow(c, -16, 2, 92, 13, 0.30);
    /* robe */
    var g = c.createLinearGradient(-24, 0, 24, 0);
    g.addColorStop(0, coat); g.addColorStop(1, '#3a2430');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-13, -86); c.quadraticCurveTo(0, -94, 13, -86);
    c.quadraticCurveTo(22, -40, 26, 0); c.lineTo(-26, 0);
    c.quadraticCurveTo(-22, -40, -13, -86);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,20,24,0.6)'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-13, -84); c.quadraticCurveTo(-21, -40, -24, -2); c.stroke();
    /* sash */
    c.strokeStyle = G.GOLD; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-15, -58); c.lineTo(17, -50); c.stroke();
    /* arms */
    c.strokeStyle = coat; c.lineWidth = 10; c.lineCap = 'round';
    if (wave) {
      c.beginPath(); c.moveTo(11, -80); c.quadraticCurveTo(30, -96, 34, -118); c.stroke();
      c.fillStyle = '#f0b98a';
      c.beginPath(); c.arc(35, -122, 6.5, 0, Math.PI * 2); c.fill();
    } else {
      c.beginPath(); c.moveTo(11, -80); c.quadraticCurveTo(26, -62, 22, -44); c.stroke();
    }
    c.beginPath(); c.moveTo(-11, -80); c.quadraticCurveTo(-26, -64, -20, -46); c.stroke();
    if (ledger) {
      c.save(); c.translate(-22, -40); c.rotate(-0.14);
      c.fillStyle = '#fdf6e0'; c.fillRect(-15, -11, 30, 22);
      c.strokeStyle = '#8a5a33'; c.lineWidth = 2; c.strokeRect(-15, -11, 30, 22);
      c.strokeStyle = 'rgba(23,48,58,0.7)'; c.lineWidth = 1.4;
      [-5, 0, 5].forEach(function (ly) {
        c.beginPath(); c.moveTo(-11, ly); c.lineTo(11, ly); c.stroke();
      });
      c.restore();
    }
    /* head + hat */
    c.fillStyle = '#e8a87c';
    c.beginPath(); c.arc(0, -102, 15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#241611';
    c.beginPath(); c.arc(-4.5, -103, 2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(5.5, -103, 2, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2;
    c.beginPath(); c.arc(0, -95, 5, 0.2, Math.PI - 0.2); c.stroke();
    c.fillStyle = '#f2e3c2';
    c.beginPath(); c.ellipse(0, -113, 27, 6.5, -0.05, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(122,76,44,0.7)'; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = coat;
    c.beginPath(); c.ellipse(0, -118, 15, 9, 0, Math.PI, Math.PI * 2); c.fill();
    c.restore();
  };
})();
