/* THE SALT LEDGER v3.15 — cover: three keepers, three poses.
   Fixes the v3.14 doll-row (three identical scroll-holders standing
   on water/sacks) and the small Mara. One keeper sits on a crate
   with her ledger, one waves Mara in, one holds a lantern high;
   heads sit at three different heights and every foot lands on a
   dry salt bank with a contact shadow. Mara is redrawn big in the
   foreground, fully clear of every label and the price panel.
   Caravan sacks are soft cloth: knot tied off to one side, folds
   asymmetric, no pumpkin ribs, red seals on at most a quarter. */
(function () {
  'use strict';
  var G = window.SL3;
  var prev = G.sceneCover;

  /* Mara v3.15 bounding box (drawn below, checked vs labels):
     x 218..465, y 412..642. v3.14 Mara measured x 330..445,
     y 475..645 from the screenshot — 115x170 then, 247x230 now. */
  var MARA = { x0: 218, y0: 412, x1: 465, y1: 642 };
  /* every sack drawn by this layer, counted: 12 (cover cap 28) */
  var SACKS = [
    [852, 398, 54, 1], [908, 392, 50, 0], [880, 438, 58, 0],
    [928, 434, 46, 0], [838, 444, 48, 0], [902, 472, 52, 0],
    [856, 478, 44, 0], [478, 596, 46, 0], [742, 604, 48, 1],
    [250, 492, 44, 0], [282, 466, 40, 0], [636, 612, 42, 0]
  ];

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function pill(c, x, y, main, accent, size) {
    c.save();
    c.font = '700 ' + size + 'px Georgia, "Times New Roman", serif';
    var w = c.measureText(main).width +
      (accent ? c.measureText(' ' + accent).width : 0) + 30;
    var h = size + 17;
    c.shadowColor = 'rgba(40,25,10,0.35)'; c.shadowBlur = 5;
    c.shadowOffsetY = 2;
    rr(c, x, y, w, h, 9);
    c.fillStyle = '#122e3d'; c.fill();
    c.shadowColor = 'transparent';
    c.lineWidth = 1.6; c.strokeStyle = '#c9a24b'; c.stroke();
    c.textBaseline = 'middle'; c.textAlign = 'left';
    c.fillStyle = '#fdf6e3';
    c.fillText(main, x + 15, y + h / 2 + 1);
    if (accent) {
      c.fillStyle = '#e8b64c';
      c.fillText(' ' + accent,
        x + 15 + c.measureText(main).width, y + h / 2 + 1);
    }
    c.restore();
    return { x: x, y: y, w: w, h: h };
  }
  function grain(c, x0, y0, x1, y1, n, seed) {
    var r = rng(seed);
    c.save();
    for (var i = 0; i < n; i++) {
      c.fillStyle = r() < 0.5 ? 'rgba(90,60,30,0.10)'
        : 'rgba(255,250,235,0.10)';
      c.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1.6, 1.6);
    }
    c.restore();
  }
  function shadow(c, x, y, rx) {
    c.save();
    c.fillStyle = 'rgba(74,44,22,0.38)';
    c.beginPath();
    c.ellipse(x + rx * 0.35, y, rx, rx * 0.16, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  /* Soft cloth sack: bulge off-centre, knot tied to ONE side,
     two uneven fold curves, light from the left. No symmetric
     vertical ribs, so it never reads as a pumpkin. */
  function sack(c, x, y, w, sealed, seed) {
    var h = w * 1.02, r = rng(seed);
    var lean = (r() - 0.5) * w * 0.16;
    var knotX = x + w * (0.60 + r() * 0.14);
    shadow(c, x, y + h * 0.52, w * 0.52);
    c.save();
    var g = c.createLinearGradient(x - w / 2, y, x + w / 2, y);
    g.addColorStop(0, '#fff6e0');
    g.addColorStop(0.55, '#f3e3c2');
    g.addColorStop(1, '#d9bd8f');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - w * 0.46, y + h * 0.48);
    c.bezierCurveTo(x - w * 0.56, y + h * 0.05,
      x - w * 0.30 + lean, y - h * 0.34, knotX - w * 0.10, y - h * 0.40);
    c.bezierCurveTo(x + w * 0.34 + lean, y - h * 0.30,
      x + w * 0.54, y + h * 0.10, x + w * 0.44, y + h * 0.48);
    c.quadraticCurveTo(x, y + h * 0.60, x - w * 0.46, y + h * 0.48);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(146,108,64,0.55)';
    c.lineWidth = 1.6; c.stroke();
    /* asymmetric folds: one long diagonal, one short hook */
    c.strokeStyle = 'rgba(160,122,72,0.45)';
    c.lineWidth = 1.8; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(knotX - w * 0.06, y - h * 0.34);
    c.bezierCurveTo(x - w * 0.05, y - h * 0.05,
      x - w * 0.22, y + h * 0.22, x - w * 0.30, y + h * 0.44);
    c.stroke();
    c.beginPath();
    c.moveTo(knotX + w * 0.04, y - h * 0.32);
    c.quadraticCurveTo(x + w * 0.30, y + h * 0.02,
      x + w * 0.24, y + h * 0.30);
    c.stroke();
    /* tied mouth, offset right, with a loose cloth ear */
    c.fillStyle = '#e9d3a8';
    c.beginPath();
    c.ellipse(knotX, y - h * 0.44, w * 0.13, h * 0.10, 0.35, 0,
      Math.PI * 2);
    c.fill(); c.stroke();
    c.beginPath();
    c.moveTo(knotX + w * 0.08, y - h * 0.48);
    c.quadraticCurveTo(knotX + w * 0.24, y - h * 0.56,
      knotX + w * 0.26, y - h * 0.36);
    c.quadraticCurveTo(knotX + w * 0.14, y - h * 0.40,
      knotX + w * 0.08, y - h * 0.48);
    c.fillStyle = '#f7ead0'; c.fill(); c.stroke();
    c.strokeStyle = '#8a5a34'; c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(knotX - w * 0.12, y - h * 0.38);
    c.quadraticCurveTo(knotX, y - h * 0.30, knotX + w * 0.13,
      y - h * 0.40);
    c.stroke();
    if (sealed) {
      c.fillStyle = '#b03a2e';
      c.beginPath();
      c.arc(x - w * 0.14, y + h * 0.14, w * 0.085, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = 'rgba(255,220,190,0.7)';
      c.beginPath();
      c.arc(x - w * 0.17, y + h * 0.10, w * 0.03, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function reeds(c, x, y, s, seed) {
    var r = rng(seed);
    c.save(); c.lineCap = 'round';
    for (var i = 0; i < 14; i++) {
      var dx = (r() - 0.5) * 44 * s, h = (42 + r() * 46) * s;
      c.strokeStyle = i % 3 ? 'rgba(74,116,58,0.9)'
        : 'rgba(122,130,62,0.9)';
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(x + dx * 0.5, y);
      c.quadraticCurveTo(x + dx * 0.8, y - h * 0.6, x + dx, y - h);
      c.stroke();
      if (i % 4 === 0) {
        c.fillStyle = '#6b4630';
        c.beginPath();
        c.ellipse(x + dx, y - h - 5 * s, 3.4 * s, 9 * s, dx * 0.01,
          0, Math.PI * 2);
        c.fill();
      }
    }
    c.restore();
  }
  function crack(c, x, y, len, seed) {
    var r = rng(seed), cx = x, cy = y, a = r() * Math.PI;
    c.save();
    c.strokeStyle = 'rgba(255,244,214,0.55)';
    c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx, cy);
    for (var i = 0; i < 5; i++) {
      a += (r() - 0.5) * 1.1;
      cx += Math.cos(a) * len / 5;
      cy += Math.sin(a) * len / 14;
      c.lineTo(cx, cy);
    }
    c.stroke();
    c.restore();
  }

  /* Foreground repaint: one wavy-topped landmass (salt field ->
     dry bank -> channel lip), feathered by grain and reeds drawn
     across its top edge. Covers the doll-row, the old small Mara,
     the pumpkin caravan and the water the keepers stood in. */
  function landmass(c) {
    var pts = [
      [150, 434], [232, 410], [362, 402], [502, 408], [642, 400],
      [762, 392], [832, 360], [902, 342], [948, 352], [948, 648],
      [164, 648], [142, 598], [158, 538], [138, 480]
    ];
    c.save();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) {
      var p = pts[i], q = pts[i - 1];
      c.quadraticCurveTo(q[0], q[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    c.closePath();
    var g = c.createLinearGradient(0, 340, 0, 648);
    g.addColorStop(0, '#dcb276');
    g.addColorStop(0.42, '#e6c48c');
    g.addColorStop(0.78, '#ecd3a0');
    g.addColorStop(1, '#e2c491');
    c.fillStyle = g;
    c.fill();
    c.clip();
    /* sun-warm patches + salt pans, hand texture */
    var r = rng(31510), j;
    for (j = 0; j < 26; j++) {
      c.fillStyle = j % 2 ? 'rgba(255,240,205,0.20)'
        : 'rgba(178,124,70,0.16)';
      c.beginPath();
      c.ellipse(180 + r() * 740, 410 + r() * 220, 40 + r() * 90,
        10 + r() * 22, (r() - 0.5) * 0.3, 0, Math.PI * 2);
      c.fill();
    }
    /* channel water along the bottom-left, under Mara's road */
    var wg = c.createLinearGradient(0, 560, 0, 648);
    wg.addColorStop(0, '#3d9db4');
    wg.addColorStop(1, '#1f6f8c');
    c.fillStyle = wg;
    c.beginPath();
    c.moveTo(120, 648);
    c.bezierCurveTo(220, 596, 340, 584, 470, 606);
    c.bezierCurveTo(560, 620, 620, 640, 700, 648);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,252,240,0.65)';
    c.lineWidth = 2.4; c.lineCap = 'round';
    for (j = 0; j < 9; j++) {
      var wx = 190 + j * 52 + r() * 20, wy = 614 + r() * 24;
      c.beginPath();
      c.arc(wx, wy, 10 + r() * 8, Math.PI * 1.1, Math.PI * 1.8);
      c.stroke();
    }
    /* pale causeway Mara rides, curving in from the left */
    c.fillStyle = '#f6e3b8';
    c.beginPath();
    c.moveTo(128, 648);
    c.bezierCurveTo(250, 560, 380, 548, 520, 580);
    c.bezierCurveTo(430, 610, 300, 632, 220, 648);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(170,116,64,0.5)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(150, 640);
    c.bezierCurveTo(270, 566, 390, 556, 505, 584);
    c.stroke();
    /* dry salt bank the keepers stand on */
    c.fillStyle = '#f2ddae';
    c.beginPath();
    c.ellipse(712, 634, 268, 52, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255,248,226,0.55)';
    c.beginPath();
    c.ellipse(690, 622, 220, 34, 0, 0, Math.PI * 2);
    c.fill();
    for (j = 0; j < 34; j++) {
      crack(c, 480 + r() * 440, 560 + r() * 76, 26 + r() * 46,
        8000 + j);
    }
    for (j = 0; j < 22; j++) {
      crack(c, 180 + r() * 300, 430 + r() * 130, 24 + r() * 40,
        9000 + j);
    }
    /* hand hatch strokes so the pale field never reads flat */
    c.lineCap = 'round';
    for (j = 0; j < 90; j++) {
      var hx = 170 + r() * 750, hy = 420 + r() * 210;
      c.strokeStyle = j % 2 ? 'rgba(170,118,66,0.28)'
        : 'rgba(255,246,220,0.35)';
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(hx, hy);
      c.quadraticCurveTo(hx + 16, hy - 4, hx + 34 + r() * 26, hy + 2);
      c.stroke();
    }
    c.restore();
    grain(c, 140, 350, 946, 646, 1500, 31511);
    /* reeds stride across the wavy top edge, melting the join */
    reeds(c, 206, 438, 0.8, 21);
    reeds(c, 478, 432, 0.9, 22);
    reeds(c, 618, 426, 0.75, 23);
    reeds(c, 760, 420, 0.85, 24);
    reeds(c, 316, 436, 0.7, 27);
    reeds(c, 392, 430, 0.65, 28);
    reeds(c, 552, 428, 0.7, 29);
    reeds(c, 700, 424, 0.65, 30);
    reeds(c, 936, 560, 1.0, 25);
    reeds(c, 168, 560, 0.9, 26);
  }
  G.v315 = { prev: prev, SACKS: SACKS, pill: pill, grain: grain,
    shadow: shadow, sack: sack, landmass: landmass, rr: rr };
})();
