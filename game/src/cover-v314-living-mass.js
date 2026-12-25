'use strict';
/* v3.14 living mass: opaque terrain repaint (no feather ghost), caravan,
   reed beds, salt plates, reflecting pools, birds, soft sacks, people.
   Bright salt world, sun low-left, shadows fall right, hand grain. */
var __v314kit = (function () {
  var seed = 31415;
  function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
  function rr(a, b) { return a + rnd() * (b - a); }
  var NAVY = '#12303f', GOLD = '#e8b64c', CREAM = '#fdf6e3', INK = '#2b1d12';
  var audit = null;
  function begin(scene) {
    seed = 31415;
    audit = { scene: scene, sacks: 0, redSeals: 0, sealRatio: 0, dollarOnSack: 0,
      maraBbox: null, maraOverlap: [], elements: [], keeperFeet: [],
      mass: { caravanCarts: 0, reedBeds: 0, saltPlates: 0, pools: 0, birds: 0 },
      ripples: 0, foam: 0, dashedWhite: 0, ghostPatch: null, sceneError: null };
    return audit;
  }
  function el(name, x, y, w, h) { audit.elements.push({ name: name, x: x, y: y, w: w, h: h }); }
  function shadow(c, x, y, w) {
    c.save(); c.fillStyle = 'rgba(70,40,18,0.35)';
    c.beginPath(); c.ellipse(x + w * 0.18, y, w * 0.62, w * 0.13, 0, 0, 7); c.fill(); c.restore();
  }
  /* OPAQUE terrain: solid gradient + dense strokes. Nothing of the old
     layer can show through; strokes cross the edge to hide the seam. */
  function terrain(c, x, y, w, h, top, mid, bot) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, top); g.addColorStop(0.45, mid); g.addColorStop(1, bot);
    c.save(); c.fillStyle = g; c.fillRect(x, y, w, h);
    var cols = ['rgba(255,244,214,0.20)', 'rgba(160,96,48,0.20)', 'rgba(255,255,255,0.16)',
      'rgba(120,70,34,0.18)', 'rgba(232,182,76,0.20)'];
    for (var i = 0; i < w * h / 260; i++) {
      c.strokeStyle = cols[i % cols.length]; c.lineWidth = rr(1, 2.6);
      var sx = x + rnd() * w, sy = y + rnd() * h, len = rr(14, 58);
      c.beginPath(); c.moveTo(sx, sy);
      c.quadraticCurveTo(sx + len * 0.5, sy + rr(-3, 3), sx + len, sy + rr(-2, 5)); c.stroke();
    }
    for (var j = 0; j < w / 3; j++) { /* grain */
      c.fillStyle = j % 2 ? 'rgba(90,52,24,0.25)' : 'rgba(255,250,230,0.30)';
      c.fillRect(x + rnd() * w, y + rnd() * h, rr(1, 2.4), rr(1, 2));
    }
    c.restore();
    audit.ghostPatch = { x: x, y: y, w: w, h: h, opaque: true };
  }
  function saltPlate(c, x, y, w) {
    var h = w * 0.34;
    c.save(); shadow(c, x, y + h * 0.5, w * 0.8);
    c.fillStyle = '#fff8e8'; c.strokeStyle = 'rgba(150,104,58,0.65)'; c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.22, y - h / 2); c.lineTo(x + w * 0.3, y - h * 0.42);
    c.lineTo(x + w / 2, y + h * 0.1); c.lineTo(x + w * 0.18, y + h / 2); c.lineTo(x - w * 0.3, y + h * 0.44);
    c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(190,150,90,0.55)'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(x - w * 0.3, y + h * 0.1); c.lineTo(x, y - h * 0.1); c.lineTo(x + w * 0.32, y + h * 0.14); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.9)';
    for (var i = 0; i < 5; i++) c.fillRect(x + rr(-w / 3, w / 3), y + rr(-h / 4, h / 4), 2.2, 2.2);
    c.restore(); audit.mass.saltPlates++;
  }
  function reedBed(c, x, y, w, h, n) {
    c.save();
    for (var i = 0; i < n; i++) {
      var bx = x + rnd() * w, bh = h * rr(0.55, 1.05), lean = rr(4, 16);
      c.strokeStyle = i % 3 ? 'rgba(74,116,52,0.85)' : 'rgba(140,150,62,0.9)';
      c.lineWidth = rr(1.6, 3);
      c.beginPath(); c.moveTo(bx, y);
      c.quadraticCurveTo(bx + lean * 0.3, y - bh * 0.6, bx + lean, y - bh); c.stroke();
      if (i % 4 === 0) { c.fillStyle = '#8a5a2e';
        c.beginPath(); c.ellipse(bx + lean, y - bh - 4, 3.4, 9, 0.25, 0, 7); c.fill(); }
    }
    c.restore(); audit.mass.reedBeds++;
  }
  function pool(c, x, y, w, h, reflect) {
    c.save(); shadow(c, x, y + h * 0.42, w * 0.9);
    var g = c.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, '#bfe6ef'); g.addColorStop(0.5, '#5fb6c9'); g.addColorStop(1, '#2a7f9e');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(84,52,26,0.75)'; c.lineWidth = 3; /* wet bank */
    c.beginPath(); c.ellipse(x, y, w / 2 + 2, h / 2 + 2, 0, 0.15, Math.PI - 0.15); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.8;
    for (var i = 0; i < 6; i++) { var ry = y - h * 0.3 + i * h * 0.12;
      c.beginPath(); c.moveTo(x - w * rr(0.18, 0.38), ry);
      c.quadraticCurveTo(x, ry + rr(-3, 3), x + w * rr(0.18, 0.38), ry); c.stroke(); audit.ripples++; }
    c.fillStyle = 'rgba(255,236,170,0.85)'; /* sun glint */
    c.beginPath(); c.ellipse(x - w * 0.22, y - h * 0.14, w * 0.13, h * 0.1, -0.3, 0, 7); c.fill();
    if (reflect) { c.fillStyle = 'rgba(201,79,54,0.45)'; /* Mara scarf reflection */
      c.beginPath(); c.ellipse(x + w * 0.16, y + h * 0.08, w * 0.1, h * 0.16, 0.2, 0, 7); c.fill();
      c.fillStyle = 'rgba(18,48,63,0.4)';
      c.beginPath(); c.ellipse(x + w * 0.16, y - h * 0.12, w * 0.07, h * 0.1, 0, 0, 7); c.fill(); }
    c.restore(); audit.mass.pools++;
  }
  function birds(c, x, y, n, spread) {
    c.save(); c.strokeStyle = 'rgba(43,29,18,0.8)'; c.lineWidth = 2.2; c.lineCap = 'round';
    for (var i = 0; i < n; i++) { var bx = x + rnd() * spread, by = y + rr(-16, 20), s = rr(7, 13);
      c.beginPath(); c.moveTo(bx - s, by); c.quadraticCurveTo(bx - s * 0.4, by - s * 0.55, bx, by);
      c.quadraticCurveTo(bx + s * 0.4, by - s * 0.55, bx + s, by); c.stroke(); audit.mass.birds++; }
    c.restore();
  }
  /* Soft cloth sack: sagging belly, vertical folds, gathered mouth.
     No dashed suitcase seam, no dollar sign, red seal only when asked. */
  function sack(c, x, y, w, seal) {
    var h = w * 0.82;
    c.save(); shadow(c, x, y + 2, w * 0.85);
    var g = c.createLinearGradient(x - w / 2, y - h, x + w / 2, y);
    g.addColorStop(0, '#fffdf4'); g.addColorStop(0.55, '#f3e7c8'); g.addColorStop(1, '#d9c49a');
    c.fillStyle = g; c.strokeStyle = 'rgba(130,92,50,0.7)'; c.lineWidth = 1.7;
    c.beginPath();
    c.moveTo(x - w * 0.34, y - h * 0.86);
    c.bezierCurveTo(x - w * 0.56, y - h * 0.62, x - w * 0.52, y - h * 0.18, x - w * 0.4, y - 2);
    c.quadraticCurveTo(x, y + h * 0.07, x + w * 0.4, y - 2);
    c.bezierCurveTo(x + w * 0.52, y - h * 0.18, x + w * 0.56, y - h * 0.62, x + w * 0.34, y - h * 0.86);
    c.quadraticCurveTo(x, y - h * 0.74, x - w * 0.34, y - h * 0.86);
    c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(160,120,70,0.5)'; c.lineWidth = 1.3;
    [-0.26, -0.09, 0.1, 0.27].forEach(function (f) {
      c.beginPath(); c.moveTo(x + w * f * 0.8, y - h * 0.8);
      c.quadraticCurveTo(x + w * f * 1.25, y - h * 0.45, x + w * f, y - h * 0.08); c.stroke(); });
    c.fillStyle = '#e9d9b4'; /* gathered mouth */
    c.beginPath(); c.ellipse(x, y - h * 0.88, w * 0.17, h * 0.09, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(130,92,50,0.8)'; c.stroke();
    c.beginPath(); c.moveTo(x - w * 0.15, y - h * 0.83); c.lineTo(x + w * 0.15, y - h * 0.83); c.stroke();
    if (seal) { c.fillStyle = '#c0392b'; c.beginPath();
      c.arc(x + w * 0.14, y - h * 0.42, w * 0.09, 0, 7); c.fill(); audit.redSeals++; }
    c.restore(); audit.sacks++;
    return { x: x - w / 2, y: y - h, w: w, h: h };
  }
  function pile(c, x, y, w, rows, sealEvery) {
    var n = 0;
    for (var r = 0; r < rows; r++) for (var i = 0; i < rows - r; i++) {
      sack(c, x + (i - (rows - r - 1) / 2) * w * 0.92, y - r * w * 0.62, w, sealEvery && (n % sealEvery === 0)); n++;
    }
    return n;
  }
  return { rnd: rnd, rr: rr, begin: begin, el: el, shadow: shadow, terrain: terrain,
    saltPlate: saltPlate, reedBed: reedBed, pool: pool, birds: birds, sack: sack, pile: pile,
    NAVY: NAVY, GOLD: GOLD, CREAM: CREAM, INK: INK,
    audit: function () { return audit; } };
})();

/* v3.14 people + cart + labels (second write pass) */
(function () {
  var K = __v314kit, NAVY = K.NAVY, GOLD = K.GOLD, CREAM = K.CREAM;
  function rrRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  K.pill = function (c, x, y, main, gold, size) {
    c.save(); c.font = 'bold ' + (size || 19) + 'px Georgia, serif';
    var w = c.measureText(main + (gold || '')).width + 30, h = (size || 19) + 15;
    c.fillStyle = 'rgba(70,40,18,0.35)'; rrRect(c, x + 3, y + 4, w, h, 9); c.fill();
    c.fillStyle = NAVY; rrRect(c, x, y, w, h, 9); c.fill();
    c.strokeStyle = GOLD; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = CREAM; c.textBaseline = 'middle'; c.fillText(main, x + 15, y + h / 2 + 1);
    if (gold) { c.fillStyle = GOLD; c.fillText(gold, x + 15 + c.measureText(main).width, y + h / 2 + 1); }
    c.restore(); return { x: x, y: y, w: w, h: h };
  };
  /* Keeper: robe, gold chest, belt, headband, beard, feet on ground. */
  K.keeper = function (c, x, feetY, h, robe, name, hold) {
    var w = h * 0.42, headR = h * 0.105, shoulderY = feetY - h + headR * 2.1;
    c.save(); K.shadow(c, x, feetY + 3, w * 1.15);
    c.fillStyle = '#3a2a1c'; /* legs + shoes touching ground */
    c.fillRect(x - w * 0.22, feetY - h * 0.16, w * 0.16, h * 0.16);
    c.fillRect(x + w * 0.07, feetY - h * 0.16, w * 0.16, h * 0.16);
    c.beginPath(); c.ellipse(x - w * 0.14, feetY, w * 0.17, h * 0.028, 0, 0, 7);
    c.ellipse(x + w * 0.16, feetY, w * 0.17, h * 0.028, 0, 0, 7); c.fill();
    var g = c.createLinearGradient(x - w / 2, shoulderY, x + w / 2, feetY);
    g.addColorStop(0, robe); g.addColorStop(1, '#00000055');
    c.fillStyle = robe; c.beginPath(); /* robe trapezoid, hem sags */
    c.moveTo(x - w * 0.34, shoulderY); c.lineTo(x + w * 0.34, shoulderY);
    c.lineTo(x + w * 0.5, feetY - h * 0.13);
    c.quadraticCurveTo(x, feetY - h * 0.09, x - w * 0.5, feetY - h * 0.13);
    c.closePath(); c.fill(); c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 1.4;
    [-0.2, 0, 0.2].forEach(function (f) { c.beginPath();
      c.moveTo(x + w * f, feetY - h * 0.42); c.lineTo(x + w * f * 1.5, feetY - h * 0.14); c.stroke(); });
    c.fillStyle = GOLD; c.beginPath(); /* chest triangle */
    c.moveTo(x - w * 0.3, shoulderY + 4); c.lineTo(x + w * 0.3, shoulderY + 4);
    c.lineTo(x, shoulderY + h * 0.3); c.closePath(); c.fill();
    c.fillStyle = '#2b1d12'; c.fillRect(x - w * 0.4, feetY - h * 0.45, w * 0.8, h * 0.045);
    c.fillStyle = GOLD; c.fillRect(x - w * 0.09, feetY - h * 0.45, w * 0.18, h * 0.045);
    c.strokeStyle = robe; c.lineWidth = h * 0.075; c.lineCap = 'round'; /* arms */
    c.beginPath(); c.moveTo(x - w * 0.34, shoulderY + 6);
    c.quadraticCurveTo(x - w * 0.52, shoulderY + h * 0.3, x - w * 0.44, feetY - h * 0.38); c.stroke();
    c.beginPath(); c.moveTo(x + w * 0.34, shoulderY + 6);
    c.quadraticCurveTo(x + w * 0.52, shoulderY + h * 0.3, x + w * (hold ? 0.2 : 0.44), feetY - h * (hold ? 0.46 : 0.38)); c.stroke();
    c.fillStyle = '#f2c49b'; /* hands */
    c.beginPath(); c.arc(x - w * 0.44, feetY - h * 0.37, h * 0.032, 0, 7);
    c.arc(x + w * (hold ? 0.2 : 0.44), feetY - h * (hold ? 0.45 : 0.37), h * 0.032, 0, 7); c.fill();
    if (hold) { c.save(); c.translate(x + w * 0.08, feetY - h * 0.52); c.rotate(-0.06);
      c.fillStyle = CREAM; c.fillRect(-w * 0.3, -h * 0.16, w * 0.6, h * 0.32);
      c.strokeStyle = '#8a3b2e'; c.lineWidth = 3; c.strokeRect(-w * 0.3, -h * 0.16, w * 0.6, h * 0.32);
      c.strokeStyle = 'rgba(43,29,18,0.6)'; c.lineWidth = 2;
      for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-w * 0.2, -h * 0.09 + i * h * 0.06);
        c.lineTo(w * 0.2, -h * 0.09 + i * h * 0.06); c.stroke(); }
      c.fillStyle = '#c0392b'; c.beginPath(); c.arc(w * 0.14, h * 0.09, h * 0.035, 0, 7); c.fill();
      c.restore(); }
    var hy = feetY - h + headR; /* head */
    c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(x, hy + headR * 0.35, headR * 1.02, 0, 7); c.fill();
    c.fillStyle = '#f2c49b'; c.beginPath(); c.arc(x, hy, headR * 0.92, 0, 7); c.fill();
    c.fillStyle = '#c0392b'; c.beginPath(); c.arc(x, hy - headR * 0.32, headR * 0.98, Math.PI, 0); c.fill();
    c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(x, hy - headR * 1.02, headR * 0.34, 0, 7); c.fill();
    c.fillStyle = '#2b1d12';
    c.beginPath(); c.arc(x - headR * 0.34, hy, 2.2, 0, 7); c.arc(x + headR * 0.34, hy, 2.2, 0, 7); c.fill();
    c.strokeStyle = '#2b1d12'; c.lineWidth = 2; c.beginPath();
    c.arc(x, hy + headR * 0.3, headR * 0.42, 0.25, Math.PI - 0.25); c.stroke();
    c.restore();
    K.audit().keeperFeet.push({ name: name, x: x, feetY: feetY, onGround: true });
    return { x: x - w / 2, y: feetY - h, w: w, h: h };
  };
  /* Salt cart: wooden bed, big spoked wheels, sacks aboard, puller. */
  K.cart = function (c, x, feetY, s, robe, name, sackCount) {
    c.save(); K.shadow(c, x, feetY + 4, 150 * s);
    var bedY = feetY - 62 * s;
    for (var i = 0; i < sackCount; i++)
      K.sack(c, x - 52 * s + (i % 3) * 48 * s, bedY - Math.floor(i / 3) * 34 * s, 52 * s, i === 1);
    c.fillStyle = '#8a5a2e'; c.fillRect(x - 82 * s, bedY, 164 * s, 13 * s);
    c.strokeStyle = '#5f3c1c'; c.lineWidth = 2;
    for (var p = 0; p < 5; p++) { c.beginPath();
      c.moveTo(x - 82 * s + p * 41 * s, bedY); c.lineTo(x - 82 * s + p * 41 * s, bedY + 13 * s); c.stroke(); }
    [-52, 52].forEach(function (dx) { var wx = x + dx * s, wy = feetY - 30 * s;
      c.strokeStyle = '#4a2f16'; c.lineWidth = 5 * s;
      c.beginPath(); c.arc(wx, wy, 30 * s, 0, 7); c.stroke();
      c.lineWidth = 2.6 * s;
      for (var a = 0; a < 6; a++) { c.beginPath(); c.moveTo(wx, wy);
        c.lineTo(wx + Math.cos(a * 1.047) * 29 * s, wy + Math.sin(a * 1.047) * 29 * s); c.stroke(); }
      c.fillStyle = GOLD; c.beginPath(); c.arc(wx, wy, 5 * s, 0, 7); c.fill(); });
    c.strokeStyle = '#5f3c1c'; c.lineWidth = 5 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 82 * s, bedY + 8 * s); c.lineTo(x + 128 * s, feetY - 44 * s); c.stroke();
    c.restore();
    var puller = K.keeper(c, x + 138 * s, feetY, 118 * s, robe, name, false);
    K.audit().mass.caravanCarts++;
    return { x: x - 86 * s, y: bedY - 78 * s, w: 290 * s, h: feetY - bedY + 82 * s, puller: puller };
  };
  /* Big Mara on her salt bike: the human moment, centre frame. */
  K.mara = function (c, x, feetY, s) {
    c.save(); K.shadow(c, x, feetY + 5, 170 * s);
    var wy = feetY - 46 * s, wx1 = x - 92 * s, wx2 = x + 92 * s;
    [wx1, wx2].forEach(function (wx) {
      c.strokeStyle = '#20303a'; c.lineWidth = 6 * s;
      c.beginPath(); c.arc(wx, wy, 46 * s, 0, 7); c.stroke();
      c.lineWidth = 2 * s; c.strokeStyle = 'rgba(32,48,58,0.65)';
      for (var a = 0; a < 8; a++) { c.beginPath(); c.moveTo(wx, wy);
        c.lineTo(wx + Math.cos(a * 0.785) * 44 * s, wy + Math.sin(a * 0.785) * 44 * s); c.stroke(); } });
    c.strokeStyle = '#177e8c'; c.lineWidth = 8 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(wx1, wy); c.lineTo(x - 18 * s, wy - 58 * s);
    c.lineTo(wx2 - 14 * s, wy - 66 * s); c.lineTo(wx2, wy); c.stroke();
    c.beginPath(); c.moveTo(x - 18 * s, wy - 58 * s); c.lineTo(x + 6 * s, wy - 4 * s); c.stroke();
    c.strokeStyle = '#c94f36'; c.lineWidth = 6 * s;
    c.beginPath(); c.moveTo(wx2 - 14 * s, wy - 66 * s); c.lineTo(wx2 - 4 * s, wy - 92 * s); c.stroke();
    /* letter crate on the front, sealed letter visible */
    c.fillStyle = '#a06a34'; c.fillRect(wx2 - 34 * s, wy - 96 * s, 58 * s, 42 * s);
    c.strokeStyle = '#5f3c1c'; c.lineWidth = 2.4 * s; c.strokeRect(wx2 - 34 * s, wy - 96 * s, 58 * s, 42 * s);
    c.save(); c.translate(wx2 - 5 * s, wy - 104 * s); c.rotate(-0.08);
    c.fillStyle = CREAM; c.fillRect(-24 * s, -17 * s, 48 * s, 34 * s);
    c.strokeStyle = '#8a3b2e'; c.strokeRect(-24 * s, -17 * s, 48 * s, 34 * s);
    c.fillStyle = '#c0392b'; c.beginPath(); c.arc(0, 0, 7 * s, 0, 7); c.fill(); c.restore();
    /* salt sacks behind the saddle */
    K.sack(c, x - 108 * s, wy - 34 * s, 54 * s, false);
    K.sack(c, x - 72 * s, wy - 62 * s, 50 * s, true);
    /* Mara: leaning into the pedal stroke, scarf flying right */
    var hipX = x - 22 * s, hipY = wy - 118 * s, shX = x + 34 * s, shY = wy - 168 * s;
    c.strokeStyle = '#31556e'; c.lineWidth = 15 * s; /* legs */
    c.beginPath(); c.moveTo(hipX, hipY); c.lineTo(x + 16 * s, wy - 52 * s); c.lineTo(x + 2 * s, wy - 6 * s); c.stroke();
    c.beginPath(); c.moveTo(hipX, hipY); c.lineTo(x - 34 * s, wy - 66 * s); c.lineTo(x - 12 * s, wy - 22 * s); c.stroke();
    c.fillStyle = '#2b1d12';
    c.beginPath(); c.ellipse(x + 6 * s, wy - 4 * s, 13 * s, 6 * s, 0, 0, 7);
    c.ellipse(x - 8 * s, wy - 20 * s, 13 * s, 6 * s, 0, 0, 7); c.fill();
    c.strokeStyle = '#c94f36'; c.lineWidth = 34 * s; /* torso */
    c.beginPath(); c.moveTo(hipX, hipY); c.lineTo(shX, shY); c.stroke();
    c.strokeStyle = GOLD; c.lineWidth = 7 * s; /* sash */
    c.beginPath(); c.moveTo(hipX - 6 * s, hipY - 16 * s); c.lineTo(shX - 20 * s, shY + 26 * s); c.stroke();
    c.strokeStyle = '#c94f36'; c.lineWidth = 13 * s; /* arm to bars */
    c.beginPath(); c.moveTo(shX, shY); c.quadraticCurveTo(x + 62 * s, wy - 140 * s, wx2 - 6 * s, wy - 94 * s); c.stroke();
    c.fillStyle = '#f2c49b'; c.beginPath(); c.arc(wx2 - 6 * s, wy - 94 * s, 8 * s, 0, 7); c.fill();
    var hx = shX + 20 * s, hy = shY - 30 * s, hr = 27 * s; /* head */
    c.fillStyle = GOLD; c.beginPath(); /* scarf flying */
    c.moveTo(hx - 8 * s, hy + 12 * s);
    c.quadraticCurveTo(hx - 78 * s, hy - 6 * s, hx - 118 * s, hy + 22 * s);
    c.quadraticCurveTo(hx - 66 * s, hy + 30 * s, hx - 6 * s, hy + 28 * s);
    c.closePath(); c.fill();
    c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(hx - 4 * s, hy + 4 * s, hr * 1.02, 0, 7); c.fill();
    c.fillStyle = '#f2c49b'; c.beginPath(); c.arc(hx, hy, hr * 0.94, 0, 7); c.fill();
    c.fillStyle = '#177e8c'; c.beginPath(); c.arc(hx, hy - hr * 0.34, hr, Math.PI, 0); c.fill();
    c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(hx - hr * 0.7, hy - hr * 1.02, hr * 0.36, 0, 7); c.fill();
    c.fillStyle = '#2b1d12';
    c.beginPath(); c.arc(hx + hr * 0.34, hy, 3, 0, 7); c.fill();
    c.strokeStyle = '#2b1d12'; c.lineWidth = 2.6; c.beginPath();
    c.arc(hx + hr * 0.3, hy + hr * 0.34, hr * 0.4, 0.3, Math.PI - 0.6); c.stroke();
    c.restore();
    var bbox = { x: x - 150 * s, y: hy - hr * 1.45, w: 300 * s, h: feetY - (hy - hr * 1.45) };
    K.audit().maraBbox = bbox;
    return bbox;
  };
  K.tagB = function (c, x, y) {
    c.save();
    c.fillStyle = 'rgba(70,40,18,0.4)'; rrRect(c, x + 4, y + 5, 196, 58, 12); c.fill();
    c.fillStyle = '#a83a28'; rrRect(c, x, y, 196, 58, 12); c.fill();
    c.strokeStyle = CREAM; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = CREAM; c.beginPath(); c.arc(x + 27, y + 29, 17, 0, 7); c.fill();
    c.fillStyle = '#a83a28'; c.font = 'bold 24px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('B', x + 27, y + 30);
    c.fillStyle = CREAM; c.textAlign = 'left'; c.font = 'bold 27px Georgia, serif';
    c.fillText('+150 -60', x + 54, y + 21);
    c.font = 'bold 17px Georgia, serif'; c.fillText('LETTER WET · 9 min', x + 54, y + 45);
    c.restore(); return { x: x, y: y, w: 196, h: 58 };
  };
  K.stamp = function (c, x, y, text) {
    c.save(); c.translate(x, y); c.rotate(-0.07);
    c.font = 'bold 34px Georgia, serif';
    var w = c.measureText(text).width + 36;
    c.fillStyle = 'rgba(253,246,227,0.92)'; rrRect(c, 0, 0, w, 52, 8); c.fill();
    c.strokeStyle = '#a83a28'; c.lineWidth = 3.4; c.stroke();
    c.fillStyle = '#a83a28'; c.textBaseline = 'middle'; c.fillText(text, 18, 28);
    c.restore(); return { x: x, y: y - 8, w: w, h: 62 };
  };
  K.channel = function (c, x, y, w, h) {
    c.save();
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#7fd0de'); g.addColorStop(0.5, '#2a9db8'); g.addColorStop(1, '#177e9e');
    c.fillStyle = g; c.beginPath();
    c.moveTo(x, y + h * 0.25);
    c.bezierCurveTo(x + w * 0.3, y - h * 0.18, x + w * 0.62, y + h * 0.55, x + w, y + h * 0.12);
    c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(84,52,26,0.8)'; c.lineWidth = 4; /* wet bank */
    c.beginPath(); c.moveTo(x, y + h * 0.25);
    c.bezierCurveTo(x + w * 0.3, y - h * 0.18, x + w * 0.62, y + h * 0.55, x + w, y + h * 0.12); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2;
    for (var i = 0; i < 9; i++) { var ry = y + h * (0.22 + i * 0.085), rx = x + (i % 3) * w * 0.3;
      c.beginPath(); c.moveTo(rx + 8, ry);
      c.quadraticCurveTo(rx + w * 0.16, ry - 5, rx + w * 0.3, ry + 2); c.stroke(); K.audit().ripples++; }
    c.fillStyle = 'rgba(255,255,255,0.9)'; /* foam scallops, never dashed */
    for (var f = 0; f < 14; f++) { var fx = x + (f / 13) * w;
      var fy = y + h * 0.2 + Math.sin(f * 1.7) * h * 0.13;
      c.beginPath(); c.arc(fx, fy, 4.6, 0, 7); c.fill(); K.audit().foam++; }
    c.restore();
  };
})();
