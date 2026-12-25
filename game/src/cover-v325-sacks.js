/* THE SALT LEDGER v3.25 — salt sacks change SILHOUETTE, not just size.
   Round 12 lesson: varied size/angle on the same beehive dome kept the
   foreground reading as a dome pattern. So every sack here is one of
   three new shapes and no dome survives in the climax foreground or
   the trophy yard:
     (1) horizontal sacks stacked with offset axes (carts + foreground),
     (2) a sack slung from a shoulder strap, hanging at one hip,
     (3) a half-submerged sack cut by the waterline, wet-dark below.
   Light still comes from the left; cloth grain is hand-seeded so the
   render is byte-identical run to run. Labels are never touched:
   every shape stays below / beside the label layer. */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G || G.__v325sacks) return;
  G.__v325sacks = true;

  /* deterministic grain: same seed, same specks, every run */
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function ell(c, x, y, rx, ry, fill) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  }
  function grain(c, x, y, w, h, seed, n, alpha) {
    var r = rng(seed), i;
    for (i = 0; i < n; i++) {
      var gx = x + r() * w, gy = y + r() * h;
      c.fillStyle = r() > 0.5
        ? 'rgba(120,92,52,' + alpha + ')'
        : 'rgba(255,250,232,' + alpha + ')';
      c.fillRect(gx, gy, 1.6, 1.6);
    }
  }
  /* soft contact shadow, stretched right because light is from the left */
  function shadow(c, x, y, w) {
    var g = c.createRadialGradient(x, y, 4, x, y, w * 0.62);
    g.addColorStop(0, 'rgba(74,50,26,0.20)');
    g.addColorStop(1, 'rgba(74,50,26,0)');
    c.save(); c.translate(x, y); c.scale(1, 0.22); c.translate(-x, -y);
    c.beginPath(); c.arc(x, y, w * 0.62, 0, Math.PI * 2);
    c.fillStyle = g; c.fill(); c.restore();
  }

  /* One horizontal sack: long belly lying on its side, tied neck with
     two cloth ears at one end, stitched seam running the length,
     belly sagging between two cloth bands. angle = axis tilt (deg),
     neck = +1 neck at right end, -1 at left. */
  function lyingSack(c, cx, cy, len, thick, angleDeg, neck, seed, seal) {
    var r = rng(seed);
    c.save();
    c.translate(cx, cy);
    c.rotate(angleDeg * Math.PI / 180);
    var hl = len / 2, ht = thick / 2;
    var sag = thick * (0.10 + r() * 0.08);
    /* body */
    var body = c.createLinearGradient(0, -ht, 0, ht);
    body.addColorStop(0, '#f7ecd2');
    body.addColorStop(0.42, '#ecd9ae');
    body.addColorStop(0.78, '#d9bd85');
    body.addColorStop(1, '#b8935a');
    c.beginPath();
    c.moveTo(-hl + ht * 0.55, -ht * 0.72);
    c.bezierCurveTo(-hl * 0.45, -ht * 1.12, hl * 0.30, -ht * 1.05, hl - ht * 0.5, -ht * 0.66);
    c.bezierCurveTo(hl + ht * 0.28, -ht * 0.18, hl + ht * 0.22, ht * 0.42, hl - ht * 0.55, ht * 0.78);
    c.bezierCurveTo(hl * 0.35, ht + sag, -hl * 0.40, ht + sag * 0.8, -hl + ht * 0.45, ht * 0.74);
    c.bezierCurveTo(-hl - ht * 0.30, ht * 0.30, -hl - ht * 0.26, -ht * 0.30, -hl + ht * 0.55, -ht * 0.72);
    c.closePath();
    c.fillStyle = body; c.fill();
    c.strokeStyle = 'rgba(110,80,40,0.55)'; c.lineWidth = 1.6; c.stroke();
    c.save(); c.clip();
    /* left light: bright shoulder on the left third, shade to the right */
    var lg = c.createLinearGradient(-hl, 0, hl, 0);
    lg.addColorStop(0, 'rgba(255,252,238,0.50)');
    lg.addColorStop(0.38, 'rgba(255,252,238,0)');
    lg.addColorStop(1, 'rgba(96,64,30,0.34)');
    c.fillStyle = lg; c.fillRect(-hl - ht, -ht * 1.3, len + thick, thick * 2.8);
    /* cloth bands where the belly is pinched by twine */
    [-0.52, 0.08, 0.58].forEach(function (f, i) {
      var bx = hl * f + (r() - 0.5) * 6;
      c.strokeStyle = 'rgba(122,88,44,' + (0.35 + i * 0.08) + ')';
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(bx, -ht * 1.05);
      c.quadraticCurveTo(bx + ht * 0.22, 0, bx, ht * 1.05);
      c.stroke();
    });
    /* wrinkle fans pulling toward the neck */
    c.strokeStyle = 'rgba(130,96,50,0.40)'; c.lineWidth = 1.3;
    for (var i = 0; i < 5; i++) {
      var wy = -ht * 0.62 + i * ht * 0.31;
      c.beginPath();
      c.moveTo(neck * hl * 0.86, wy * 0.35);
      c.quadraticCurveTo(neck * hl * 0.55, wy, neck * hl * 0.18, wy * 1.12);
      c.stroke();
    }
    grain(c, -hl, -ht, len, thick, seed + 7, Math.round(len * 0.55), 0.16);
    c.restore();
    /* stitched seam along the top length */
    c.strokeStyle = 'rgba(104,72,34,0.75)'; c.lineWidth = 1.5;
    c.setLineDash([5, 4]);
    c.beginPath();
    c.moveTo(-hl + ht * 0.8, -ht * 0.52);
    c.quadraticCurveTo(0, -ht * 0.86, hl - ht * 0.8, -ht * 0.48);
    c.stroke();
    c.setLineDash([]);
    /* tied neck + ears at one end */
    var nx = neck * (hl + ht * 0.10);
    c.strokeStyle = '#8a6a38'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(nx - neck * 4, -ht * 0.34); c.lineTo(nx - neck * 4, ht * 0.34); c.stroke();
    c.fillStyle = '#e6d2a4';
    c.beginPath();
    c.moveTo(nx, -ht * 0.30);
    c.quadraticCurveTo(nx + neck * ht * 0.85, -ht * 0.95, nx + neck * ht * 0.55, -ht * 0.08);
    c.quadraticCurveTo(nx + neck * ht * 0.95, ht * 0.42, nx, ht * 0.32);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,80,40,0.6)'; c.lineWidth = 1.4; c.stroke();
    if (seal) { /* red wax seal, sparing: at most one sack in four */
      ell(c, -neck * hl * 0.34, ht * 0.10, ht * 0.30, ht * 0.30, '#b03a2e');
      ell(c, -neck * hl * 0.40, ht * 0.02, ht * 0.11, ht * 0.11, 'rgba(255,220,200,0.8)');
    }
    c.restore();
  }

  /* A stack of lying sacks: each layer offset sideways and tilted a
     different way, so no two axes line up like a pattern. */
  function stack(c, baseX, baseY, rows, seed) {
    var r = rng(seed), placed = [];
    rows.forEach(function (row, ri) {
      row.forEach(function (s, si) {
        var x = baseX + s[0], y = baseY + s[1];
        shadow(c, x + 8, y + s[3] * 0.52, s[2]);
        lyingSack(c, x, y, s[2], s[3], s[4], s[5], seed + ri * 31 + si * 7, !!s[6]);
        placed.push(s[2]);
      });
    });
    return placed;
  }

  /* Sack slung from one shoulder: strap runs diagonally across the
     chest, the sack hangs steep at the opposite hip, neck up. */
  function shoulderSack(c, shoulderX, shoulderY, hipX, hipY, len, thick, seed) {
    c.strokeStyle = '#7a5a30'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(shoulderX, shoulderY);
    c.quadraticCurveTo((shoulderX + hipX) / 2, (shoulderY + hipY) / 2 + 14, hipX, hipY - len * 0.34);
    c.stroke();
    c.strokeStyle = 'rgba(255,240,205,0.55)'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(shoulderX - 2, shoulderY);
    c.quadraticCurveTo((shoulderX + hipX) / 2 - 2, (shoulderY + hipY) / 2 + 12, hipX - 2, hipY - len * 0.34);
    c.stroke();
    shadow(c, hipX + 10, hipY + len * 0.46, thick * 1.7);
    lyingSack(c, hipX, hipY, len, thick, 68, 1, seed, false);
  }

  /* Half-submerged sack: the waterline cuts straight across the belly,
     the drowned half goes wet-dark, ripples ring the hull. */
  function drownedSack(c, cx, cy, len, thick, angleDeg, seed) {
    var waterY = cy + thick * 0.08;
    shadow(c, cx + 6, waterY + thick * 0.30, len);
    lyingSack(c, cx, cy, len, thick, angleDeg, 1, seed, false);
    c.save();
    c.beginPath();
    c.ellipse(cx, cy, len * 0.54, thick * 0.62, angleDeg * Math.PI / 180, 0, Math.PI * 2);
    c.clip();
    var wet = c.createLinearGradient(0, waterY, 0, cy + thick * 0.7);
    wet.addColorStop(0, 'rgba(38,92,96,0.55)');
    wet.addColorStop(1, 'rgba(24,58,66,0.88)');
    c.fillStyle = wet;
    c.fillRect(cx - len * 0.6, waterY, len * 1.2, thick);
    c.restore();
    /* bright waterline where tide meets cloth */
    c.strokeStyle = 'rgba(220,246,240,0.9)'; c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(cx - len * 0.48, waterY);
    c.quadraticCurveTo(cx, waterY - 4, cx + len * 0.48, waterY);
    c.stroke();
    /* ripple rings + salt-white foam flecks */
    var r = rng(seed + 3);
    for (var i = 0; i < 3; i++) {
      c.strokeStyle = 'rgba(205,238,230,' + (0.55 - i * 0.14) + ')';
      c.lineWidth = 1.8;
      c.beginPath();
      c.ellipse(cx + (r() - 0.5) * 14, waterY + 6 + i * 7,
        len * (0.52 + i * 0.13), thick * (0.20 + i * 0.07), 0, 0.15, Math.PI - 0.15);
      c.stroke();
    }
    for (var j = 0; j < 16; j++) {
      ell(c, cx - len * 0.5 + r() * len, waterY + 2 + r() * 12, 2.4, 1.2,
        'rgba(240,252,246,0.75)');
    }
  }

  /* ---- climax: carts + foreground piles, all lying / slung / drowned.
     Label layer (caravan y<=380, Petter y<=352, Ysolde y<=362,
     Bao y<=412) is never entered. ---- */
  function climax(c) {
    stack(c, 0, 0, [
      [[95, 452, 150, 50, -4, 1], [215, 458, 128, 46, 5, -1]],
      [[140, 414, 142, 48, 6, -1, 1], [248, 424, 104, 42, -9, 1]],
      [[205, 405, 150, 46, -5, 1]]
    ], 32501); /* left cart: 5 lying */
    stack(c, 0, 0, [
      [[545, 468, 150, 50, 4, -1], [655, 475, 120, 44, -6, 1]],
      [[575, 430, 138, 46, -7, 1], [672, 438, 104, 40, 8, -1]],
      [[480, 398, 130, 44, -6, 1], [548, 372, 118, 42, 7, -1, 1]]
    ], 32541); /* right cart: 6 lying, crown clear of both labels */
    stack(c, 0, 0, [
      [[360, 625, 175, 56, -4, 1], [545, 630, 165, 52, 5, -1]],
      [[440, 585, 160, 50, 8, -1], [610, 592, 140, 46, -7, 1, 1]],
      [[470, 548, 150, 46, -5, 1]]
    ], 32581); /* foreground piles: 5 lying, axes all offset */
    shoulderSack(c, 408, 428, 352, 515, 105, 58, 32621); /* Petter */
    shoulderSack(c, 738, 480, 872, 545, 115, 60, 32641); /* Bao */
    drownedSack(c, 398, 622, 142, 52, -3, 32661);
    drownedSack(c, 700, 626, 138, 50, 4, 32681);
    drownedSack(c, 890, 618, 126, 48, -5, 32701);
  }

  /* ---- trophy: caravan cart + yard, same three silhouettes ---- */
  function trophy(c) {
    stack(c, 0, 0, [
      [[100, 478, 150, 50, -5, 1], [222, 484, 126, 46, 6, -1]],
      [[145, 440, 142, 48, 7, -1], [252, 448, 108, 42, -8, 1]],
      [[185, 420, 134, 42, -6, 1, 1]]
    ], 32721); /* cart: 5 lying */
    stack(c, 0, 0, [
      [[455, 620, 155, 50, 5, 1]]
    ], 32761); /* yard: 1 lying */
    shoulderSack(c, 448, 468, 515, 525, 95, 56, 32781); /* Tomas to Mara */
    drownedSack(c, 330, 638, 140, 50, 3, 32801); /* mere puddle */
  }

  /* ---- gate: background queue stack, clear of both labels ---- */
  function gate(c) {
    stack(c, 0, 0, [
      [[700, 408, 140, 44, -4, 1]],
      [[688, 374, 128, 42, 6, -1]]
    ], 32821);
  }

  /* Paint after the v3.24 overlay (it repaints sacks/labels on load),
     so the new silhouettes land on top; labels stay untouched because
     every shape avoids the label layer. Screenshot scenes only. */
  function paint() {
    var scene = new URLSearchParams(location.search).get('scene');
    if (!scene) return;
    var cv = document.getElementById('game');
    if (!cv) return;
    var c = cv.getContext('2d');
    if (scene === 'climax') climax(c);
    else if (scene === 'trophy') trophy(c);
    else if (scene === 'gate') gate(c);
  }
  window.addEventListener('load', function () {
    /* v3.24 paints on double-rAF and repaints on events; repaint on a
       short rAF loop so the new silhouettes always land last */
    var frame = 0;
    (function loop() {
      frame++;
      if (frame === 3 || frame === 18 || frame === 40 || frame === 75 || frame === 118 || frame === 178 || frame === 258 || frame === 358 || frame === 438) paint();
      if (frame < 460) requestAnimationFrame(loop);
    })();
  });
})();
