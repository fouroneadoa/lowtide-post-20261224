// cover-v338-motion.js — v3.38: the cart lives a different moment in every
// frame (pushed / sunk in mud / stopped at the scale / shafts dropped),
// Mara's whole body leans into the work, and Bao + Ilya get the same
// profile eye language as Ysolde + Anselma. Painted over the v3.37 scenes
// only inside the free foreground corridor: LETTER card, price tags,
// panels, minimap, envelope and footer are never touched. Feathered
// elliptical masks erase the old hat/cart with no readable patch edge.
(function () {
  'use strict';
  var W = 1280, H = 720;
  // Deterministic seeded grain so every render is byte-identical.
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
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  }
  function line(c, x1, y1, x2, y2, w, col) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  // Paint drawFn into an offscreen patch, then fade its rim with an
  // elliptical alpha mask so no straight patch border can be read.
  function patch(c, x, y, w, h, drawFn) {
    var off = document.createElement('canvas');
    off.width = w; off.height = h;
    var o = off.getContext('2d');
    o.translate(-x, -y);
    drawFn(o);
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.globalCompositeOperation = 'destination-in';
    var g = o.createRadialGradient(0, 0, 0.55, 0, 0, 1);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.84, 'rgba(0,0,0,1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    o.save();
    o.translate(w / 2, h / 2);
    o.scale(w / 2, h / 2);
    o.fillStyle = g;
    o.fillRect(-1, -1, 2, 2);
    o.restore();
    c.drawImage(off, x, y);
  }
  function grain(c, x, y, w, h, n, seed, cols) {
    var r = rng(seed);
    for (var i = 0; i < n; i++) {
      c.fillStyle = cols[(r() * cols.length) | 0];
      c.globalAlpha = 0.10 + r() * 0.22;
      ell(c, x + r() * w, y + r() * h, 1 + r() * 3.2, 0.8 + r() * 1.8, r());
      c.fill();
    }
    c.globalAlpha = 1;
  }
  // --- background repair: old giant hat zone -> sky, roofs, soft cloud ---
  function skyPatch(c) {
    function scene(o) {
      var g = o.createLinearGradient(0, 235, 0, 420);
      g.addColorStop(0, '#dfd0aa'); g.addColorStop(0.45, '#d9b57e');
      g.addColorStop(1, '#c99e64');
      o.fillStyle = g; o.fillRect(30, 230, 460, 195);
      o.fillStyle = 'rgba(178,150,140,0.38)'; // distant hill band
      o.beginPath();
      o.moveTo(30, 330); o.lineTo(150, 292); o.lineTo(300, 318);
      o.lineTo(420, 296); o.lineTo(490, 326); o.lineTo(490, 425);
      o.lineTo(30, 425); o.closePath(); o.fill();
      var roofs = [[70, 356, 104, '#9c4a34'], [182, 340, 126, '#8a3d2c'],
        [316, 358, 116, '#a85538'], [120, 392, 140, '#7e4636'],
        [288, 396, 148, '#8f4c36'], [396, 344, 84, '#96503a']];
      roofs.forEach(function (rf) {
        o.fillStyle = '#e0bd8a';
        o.fillRect(rf[0] + 8, rf[1], rf[2] - 16, 62);
        o.fillStyle = 'rgba(120,70,45,0.38)';
        o.fillRect(rf[0] + rf[2] * 0.55, rf[1], rf[2] * 0.37, 62);
        o.fillStyle = '#5d4630';
        o.fillRect(rf[0] + rf[2] * 0.30, rf[1] + 22, 15, 20);
        o.fillRect(rf[0] + rf[2] * 0.62, rf[1] + 18, 13, 16);
        o.fillStyle = rf[3];
        o.beginPath();
        o.moveTo(rf[0] - 7, rf[1] + 5);
        o.lineTo(rf[0] + rf[2] / 2, rf[1] - 36);
        o.lineTo(rf[0] + rf[2] + 7, rf[1] + 5);
        o.closePath(); o.fill();
        o.fillStyle = 'rgba(255,220,170,0.45)';
        o.beginPath();
        o.moveTo(rf[0] - 7, rf[1] + 5);
        o.lineTo(rf[0] + rf[2] / 2, rf[1] - 36);
        o.lineTo(rf[0] + rf[2] / 2, rf[1] + 5);
        o.closePath(); o.fill();
      });
      grain(o, 40, 240, 440, 175, 240, 33801,
        ['#fff3d6', '#c99a68', '#a9744c']);
    }
    patch(c, 120, 242, 380, 176, scene);   // main hat mass, labels above/left
    patch(c, 55, 282, 190, 104, scene);    // left brim tip, below the labels
  }
  // --- ground repair + causeway: bottom road 295..640 = 345px = 27.0% ---
  function groundPatch(c) {
    patch(c, 195, 425, 370, 205, function (o) {
      var g = o.createLinearGradient(0, 402, 0, 630);
      g.addColorStop(0, '#e3c491'); g.addColorStop(0.6, '#d9b57e');
      g.addColorStop(1, '#c99e64');
      o.fillStyle = g; o.fillRect(195, 402, 370, 228);
      o.fillStyle = 'rgba(196,110,92,0.55)';
      ell(o, 262, 520, 92, 44, -0.2); o.fill();
      o.fillStyle = 'rgba(21,149,168,0.40)';
      ell(o, 300, 596, 110, 30, 0.1); o.fill();
      o.fillStyle = 'rgba(217,154,43,0.45)';
      ell(o, 505, 470, 84, 30, -0.15); o.fill();
      drawRoad(o);
      grain(o, 200, 408, 360, 218, 700, 33802,
        ['#fff0cd', '#b9854e', '#8a5a34', '#e8b07a']);
    });
    patch(c, 540, 520, 200, 110, function (o) {
      var g = o.createLinearGradient(0, 520, 0, 630);
      g.addColorStop(0, '#dcbc86'); g.addColorStop(1, '#c99e64');
      o.fillStyle = g; o.fillRect(540, 520, 200, 110);
      drawRoad(o);
      grain(o, 545, 525, 190, 100, 300, 33803,
        ['#fff0cd', '#b9854e', '#8a5a34']);
    });
  }
  function drawRoad(o) {
    // Pale causeway trapezoid converging to the tower, long shadow right.
    o.fillStyle = 'rgba(110,66,36,0.35)';
    o.beginPath();
    o.moveTo(330, 630); o.lineTo(672, 630); o.lineTo(606, 448);
    o.lineTo(540, 448); o.closePath(); o.fill();
    var g = o.createLinearGradient(0, 448, 0, 630);
    g.addColorStop(0, '#e2c892'); g.addColorStop(1, '#ecd7a8');
    o.fillStyle = g;
    o.beginPath();
    o.moveTo(295, 630); o.lineTo(640, 630); o.lineTo(592, 448);
    o.lineTo(528, 448); o.closePath(); o.fill();
    o.strokeStyle = 'rgba(146,96,52,0.65)'; o.lineWidth = 3;
    o.beginPath(); o.moveTo(295, 630); o.lineTo(528, 448); o.stroke();
    o.beginPath(); o.moveTo(640, 630); o.lineTo(592, 448); o.stroke();
    // Wheel ruts + slab joints shrinking with depth.
    o.strokeStyle = 'rgba(140,92,50,0.45)'; o.lineWidth = 4;
    o.beginPath(); o.moveTo(392, 630); o.lineTo(548, 452); o.stroke();
    o.beginPath(); o.moveTo(548, 630); o.lineTo(576, 452); o.stroke();
    o.lineWidth = 2; o.strokeStyle = 'rgba(146,96,52,0.35)';
    for (var i = 0; i < 6; i++) {
      var t = i / 6, y = 470 + t * 152;
      var lx = 528 - t * 233, rx = 592 + t * 48;
      o.beginPath(); o.moveTo(lx, y); o.lineTo(rx, y + 4); o.stroke();
    }
  }
  // Wheel tracks + footprints trailing behind the cart (left/below).
  function tracks(c, cartX, wet) {
    c.strokeStyle = wet ? 'rgba(70,52,36,0.75)' : 'rgba(120,78,42,0.55)';
    c.lineWidth = 5; c.lineCap = 'round';
    [0, 44].forEach(function (dy) {
      c.beginPath();
      c.moveTo(cartX - 6, 606 + dy * 0.4);
      c.quadraticCurveTo(cartX - 120, 618 + dy * 0.3, 212, 622);
      c.stroke();
    });
    var r = rng(33810 + cartX);
    for (var i = 0; i < 9; i++) {
      var x = 228 + i * 24 + r() * 6, y = 612 - (i % 2) * 13 + r() * 4;
      c.fillStyle = 'rgba(105,68,38,0.65)';
      ell(c, x, y, 9, 4.2, -0.25); c.fill();
      ell(c, x + 8, y + 2, 5, 3.4, -0.25); c.fill();
    }
  }
  // --- salt cart: bed x..x+230, tilt + state differ per frame ---
  function sack(c, x, y, w, h, tone, flat) {
    var g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, tone[0]); g.addColorStop(0.55, tone[1]);
    g.addColorStop(1, tone[2]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x + 6, y + h);
    c.quadraticCurveTo(x - 4, y + h * 0.35, x + w * 0.22, y + h * 0.16);
    c.quadraticCurveTo(x + w * 0.5, y - (flat ? 2 : 10), x + w * 0.78, y + h * 0.16);
    c.quadraticCurveTo(x + w + 4, y + h * 0.4, x + w - 6, y + h);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(122,84,48,0.55)'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(122,84,48,0.35)'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + w * 0.3, y + h * 0.25);
    c.quadraticCurveTo(x + w * 0.42, y + h * 0.6, x + w * 0.34, y + h - 4);
    c.moveTo(x + w * 0.68, y + h * 0.22);
    c.quadraticCurveTo(x + w * 0.6, y + h * 0.6, x + w * 0.7, y + h - 4);
    c.stroke();
    if (!flat) { // tied neck
      c.fillStyle = tone[2];
      ell(c, x + w / 2, y + 2, 11, 7); c.fill();
      line(c, x + w / 2 - 10, y + 8, x + w / 2 + 10, y + 8, 3, '#8a5a34');
    }
  }
  function wheel(c, x, y, r, sunk) {
    c.fillStyle = 'rgba(90,52,28,0.30)';
    ell(c, x + r * 0.9, y + r * 0.92, r * 1.15, r * 0.30); c.fill();
    c.strokeStyle = '#5d3a20'; c.lineWidth = 7;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#8a5a34'; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, r - 6, 0, Math.PI * 2); c.stroke();
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4 + 0.4;
      line(c, x, y, x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4),
        3.5, '#7a4c28');
    }
    c.fillStyle = '#a63d2c';
    c.beginPath(); c.arc(x, y, 8, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f2c14e';
    c.beginPath(); c.arc(x, y, 3.5, 0, Math.PI * 2); c.fill();
    if (sunk) { // muddy water swallowing the lower third
      c.fillStyle = 'rgba(38,110,116,0.78)';
      ell(c, x, y + r * 0.72, r + 26, r * 0.42); c.fill();
      c.strokeStyle = 'rgba(220,245,240,0.85)'; c.lineWidth = 2.5;
      c.beginPath();
      c.ellipse(x, y + r * 0.66, r + 18, r * 0.30, 0, Math.PI * 0.08, Math.PI * 0.92);
      c.stroke();
    }
  }
  var SACK_TONES = [['#fdf6e0', '#f0dfba', '#cdb083'],
    ['#f7ead0', '#e6cf9f', '#bfa06e'], ['#fffaf0', '#f4e6c4', '#d6ba8a']];
  function cart(c, cfg) {
    var x = cfg.cartX, bedY = cfg.bedY, w = 230;
    c.save();
    c.translate(x + w / 2, bedY + 30);
    c.rotate(cfg.tilt * Math.PI / 180);
    c.translate(-(x + w / 2), -(bedY + 30));
    // long shadow to the right (light from the left, every frame)
    c.fillStyle = 'rgba(90,52,28,0.28)';
    ell(c, x + w / 2 + 66, bedY + 92, w * 0.62, 17); c.fill();
    // sacks stay left of the envelope; a low salt heap fills the right bed
    var cap = Math.min(x + 122, 552);
    if (cfg.state === 'push') {
      sack(c, x + 10, bedY - 60, 96, 62, SACK_TONES[0], false);
      sack(c, x + 22, bedY - 76, 84, 48, SACK_TONES[2], false);
    } else if (cfg.state === 'sunk') {
      sack(c, x + 8, bedY - 58, 92, 60, SACK_TONES[1], false);
      sack(c, x + 16, bedY - 82, 82, 48, SACK_TONES[0], false);
      c.fillStyle = 'rgba(70,80,60,0.45)';
      c.fillRect(x + 8, bedY - 20, 92, 20);
    } else if (cfg.state === 'scale') {
      sack(c, x + 12, bedY - 56, 88, 58, SACK_TONES[0], false);
    } else {
      sack(c, x + 14, bedY - 36, 96, 38, SACK_TONES[2], true);
      sack(c, x + 30, bedY - 62, 80, 32, SACK_TONES[0], true);
    }
    // rope coil + spare letter crate sit inside the bed, flush with its top
    c.strokeStyle = '#8a5a34'; c.lineWidth = 5;
    c.beginPath(); c.arc(x + 168, bedY + 27, 15, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(x + 168, bedY + 27, 8, 0, Math.PI * 2); c.stroke();
    // bed: planks, side shade, iron bands, painted name
    var g = c.createLinearGradient(x, bedY, x, bedY + 52);
    g.addColorStop(0, '#9a6536'); g.addColorStop(1, '#6e4423');
    c.fillStyle = g; rr(c, x, bedY, w, 52, 6); c.fill();
    c.strokeStyle = '#4e3016'; c.lineWidth = 3; rr(c, x, bedY, w, 52, 6); c.stroke();
    c.strokeStyle = 'rgba(60,36,16,0.55)'; c.lineWidth = 2;
    [14, 28, 42].forEach(function (dy) {
      c.beginPath(); c.moveTo(x + 4, bedY + dy); c.lineTo(x + w - 4, bedY + dy); c.stroke();
    });
    [16, w - 16].forEach(function (dx) {
      c.fillStyle = 'rgba(46,40,38,0.85)';
      c.fillRect(x + dx - 4, bedY + 2, 8, 48);
    });
    c.fillStyle = '#f7ead0';
    c.font = 'bold 17px Georgia, serif'; c.textAlign = 'center';
    c.fillText('LOW TIDE POST', x + w / 2, bedY + 34);
    c.textAlign = 'left';
    wheel(c, x + 52, bedY + 66, 33, cfg.state === 'sunk');
    wheel(c, x + w - 52, bedY + 66, 33, cfg.state === 'sunk');
    c.restore();
    if (cfg.state === 'sunk') { // splash arcs + mud flecks
      var r = rng(33820);
      c.strokeStyle = 'rgba(220,245,240,0.9)'; c.lineWidth = 3; c.lineCap = 'round';
      for (var i = 0; i < 7; i++) {
        var sx = x + 20 + r() * 190, sy = bedY + 84 + r() * 12;
        c.beginPath(); c.arc(sx, sy, 7 + r() * 10, Math.PI * 1.05, Math.PI * 1.75); c.stroke();
      }
      grain(c, x, bedY + 70, 230, 46, 130, 33821, ['#5d4630', '#7a5c3a', '#3e6e72']);
    }
  }
  // Balance scale at the gate: sack vs iron weights, beam tipping.
  function scale(c, x, y) {
    line(c, x, y + 128, x, y, 7, '#5d3a20');
    line(c, x - 26, y + 132, x + 26, y + 132, 8, '#5d3a20');
    c.fillStyle = '#a63d2c';
    c.beginPath(); c.arc(x, y - 6, 8, 0, Math.PI * 2); c.fill();
    line(c, x - 52, y + 10, x + 52, y - 4, 6, '#7a4c28'); // beam tips to sack
    line(c, x - 52, y + 10, x - 70, y + 44, 2.5, '#4e3016');
    line(c, x - 52, y + 10, x - 34, y + 44, 2.5, '#4e3016');
    line(c, x + 52, y - 4, x + 34, y + 30, 2.5, '#4e3016');
    line(c, x + 52, y - 4, x + 70, y + 30, 2.5, '#4e3016');
    c.fillStyle = '#8a5a34';
    ell(c, x - 52, y + 48, 30, 8); c.fill();
    ell(c, x + 52, y + 34, 30, 8); c.fill();
    sack(c, x - 82, y + 2, 60, 44, SACK_TONES[2], false);
    c.fillStyle = '#3a3436';
    rr(c, x + 34, y + 8, 16, 24, 3); c.fill();
    rr(c, x + 54, y + 14, 13, 18, 3); c.fill();
    c.fillStyle = '#f2c14e'; c.font = 'bold 13px Georgia, serif';
    c.fillText('2', x + 39, y + 25);
  }
  window.V338 = { ell: ell, line: line, rr: rr, grain: grain,
    skyPatch: skyPatch, groundPatch: groundPatch, tracks: tracks,
    cart: cart, scale: scale };
})();
