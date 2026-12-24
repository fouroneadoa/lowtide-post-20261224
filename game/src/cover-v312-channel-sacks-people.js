/* v3.12 — three crit4 fixes only, everything else untouched:
   (1) cover: the closed oval melt patch around Mara becomes one long
       diagonal water channel that runs out of the frame (no closed
       curve anywhere in this file), uneven wet banks, salt grass on
       the edges, melt streak joining the track behind her wheels.
   (2) every sack cluster: the readable grid is broken — strong size /
       angle / spacing variance, fallen sacks tilted past 0.35 rad,
       off-centre overlaps. Stats land in window.__v312.
   (3) people volume: Mara + keepers are shaded on their exact
       silhouette (offscreen source-atop gradient, light from the
       left, dark right face), long shadow thrown right, contact
       shadow under feet / wheels. Head stays 1/7.3, bun + scarf
       untouched, Mara fully uncovered (bbox overlap audited). */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G || G.__v312) return;
  G.__v312 = true;
  var audit = { scene: null, sacks: null, channel: null,
    people: { keepers: 0, mara: 0 }, overlap: [], sceneError: null };
  window.__v312 = audit;
  var maraBox = null, keeperBoxes = [];

  function poly(c, pts, fill) {
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  /* Long cast shadow to the right + dark contact patch (polygons,
     never a closed oval). Sun sits low on the left in every frame. */
  function castShadow(c, x, y, s, len, wid) {
    c.save();
    c.globalAlpha = 0.30; c.fillStyle = '#4a2436';
    poly(c, [[x - wid * s, y - 2 * s], [x + len * s, y + 5 * s],
      [x + (len + 9) * s, y + 11 * s], [x - (wid - 6) * s, y + 6 * s]], '#4a2436');
    c.globalAlpha = 0.42;
    poly(c, [[x - wid * s, y - 3 * s], [x + wid * 1.15 * s, y - 1 * s],
      [x + wid * 0.8 * s, y + 5 * s], [x - wid * 0.7 * s, y + 5 * s]], '#3a1c2c');
    c.restore();
  }
  /* Volume wash painted on the torso itself: warm light face on the
     left, dark face on the right, fold lines, shaded head halves.
     Sun is low on the left in every frame, so this never flips. */
  function torsoShade(c, x, topY, hemY, topHalf, hemHalf, s) {
    c.save();
    poly(c, [[x - topHalf * s, topY], [x - topHalf * 0.30 * s, topY - 4 * s],
      [x - hemHalf * 0.34 * s, hemY], [x - hemHalf * s, hemY]],
      'rgba(255,240,200,0.22)');
    poly(c, [[x + topHalf * 0.34 * s, topY - 4 * s], [x + topHalf * s, topY],
      [x + hemHalf * s, hemY], [x + hemHalf * 0.36 * s, hemY]],
      'rgba(20,10,30,0.26)');
    c.strokeStyle = 'rgba(24,12,26,0.30)'; c.lineWidth = 1.8 * s;
    c.lineCap = 'round';
    [-0.45, 0.08, 0.52].forEach(function (f) {
      c.beginPath();
      c.moveTo(x + f * topHalf * s, topY + 8 * s);
      c.quadraticCurveTo(x + f * hemHalf * 1.12 * s,
        (topY + hemY) / 2, x + f * hemHalf * s, hemY - 4 * s);
      c.stroke();
    });
    c.strokeStyle = 'rgba(255,246,218,0.55)'; c.lineWidth = 2.6 * s;
    c.beginPath(); /* lit left shoulder cap */
    c.moveTo(x - topHalf * s, topY + 6 * s);
    c.quadraticCurveTo(x - topHalf * 0.55 * s, topY - 7 * s,
      x - topHalf * 0.05 * s, topY - 5 * s);
    c.stroke();
    c.restore();
  }
  function headShade(c, x, y, r) {
    c.save();
    c.beginPath(); c.arc(x, y, r, Math.PI * 0.5, Math.PI * 1.5);
    c.closePath(); c.fillStyle = 'rgba(255,242,205,0.16)'; c.fill();
    c.beginPath(); c.arc(x, y, r, -Math.PI * 0.5, Math.PI * 0.5);
    c.closePath(); c.fillStyle = 'rgba(22,10,30,0.20)'; c.fill();
    c.restore();
  }
  var keeper0 = G.keeper, mara0 = G.maraCart;
  if (keeper0) G.keeper = function (c, x, y, s, coat, wave, ledger) {
    castShadow(c, x, y, s, 58, 17);
    keeper0(c, x, y, s, coat, wave, ledger);
    torsoShade(c, x, y - 80 * s, y - 7 * s, 13.5, 17, s);
    headShade(c, x, y - 92 * s, 8 * s);
    audit.people.keepers += 1;
    keeperBoxes.push([x - 24 * s, y - 100 * s, x + 24 * s, y]);
  };
  if (mara0) G.maraCart = function (c, x, y, s, phase, opts) {
    castShadow(c, x + 6 * s, y, s, 118, 74);
    mara0(c, x, y, s, phase, opts);
    torsoShade(c, x - 4 * s, y - 138 * s, y - 72 * s, 21, 27, s);
    headShade(c, x - 2 * s, y - 160 * s, 11.5 * s);
    poly(c, [[x + 34 * s, y - 96 * s], [x + 92 * s, y - 88 * s],
      [x + 92 * s, y - 44 * s], [x + 40 * s, y - 40 * s]],
      'rgba(20,10,30,0.13)'); /* cart load, dark right face */
    audit.people.mara += 1;
    maraBox = [x - 36 * s, y - 178 * s, x + 38 * s, y - 38 * s];
  };

  /* ---- (1) long diagonal channel, cover frame ---- */
  function grassTuft(c, x, y, s, rnd, tone) {
    c.save(); c.strokeStyle = tone; c.lineWidth = 2.1; c.lineCap = 'round';
    for (var i = 0; i < 6; i++) {
      var lean = (rnd() - 0.28) * 15 * s, h = (13 + rnd() * 17) * s;
      c.beginPath(); c.moveTo(x + (i - 2.5) * 3.2 * s, y);
      c.quadraticCurveTo(x + lean * 0.4, y - h * 0.62, x + lean, y - h);
      c.stroke();
    }
    c.restore();
  }
  function earthPatch(c, pts, seed, top, bottom) {
    var rnd = G.rng(seed);
    var g = c.createLinearGradient(0, top, 0, bottom);
    g.addColorStop(0, '#bd8c50'); g.addColorStop(0.55, '#a8743c');
    g.addColorStop(1, '#8a5c2c');
    poly(c, pts, g);
    c.save(); poly(c, pts); c.clip();
    for (var i = 0; i < 72; i++) { /* salt-crust plates, hand-jittered */
      var px = 90 + rnd() * 880, py = top + rnd() * (bottom - top);
      var r = 12 + rnd() * 34, plate = [];
      for (var k = 0; k < 7; k++) {
        var a = k / 7 * Math.PI * 2, rr = r * (0.55 + rnd() * 0.7);
        plate.push([px + Math.cos(a) * rr, py + Math.sin(a) * rr * 0.42]);
      }
      c.globalAlpha = 0.16 + rnd() * 0.20;
      poly(c, plate, rnd() > 0.5 ? '#f4e3ba' : '#7c4c26');
    }
    c.globalAlpha = 0.5; c.strokeStyle = '#6e4423'; c.lineWidth = 1.3;
    for (var j = 0; j < 48; j++) { /* cracked crust strokes */
      var cx = 90 + rnd() * 880, cy = top + rnd() * (bottom - top);
      c.beginPath(); c.moveTo(cx, cy);
      c.lineTo(cx + 14 + rnd() * 30, cy + (rnd() - 0.5) * 9);
      c.lineTo(cx + 30 + rnd() * 36, cy + (rnd() - 0.5) * 14); c.stroke();
    }
    c.restore(); c.globalAlpha = 1;
  }
  function channel(c) {
    var rnd = G.rng(31201);
    /* centreline exits the frame left and bottom-right: no closure */
    var line = [[-40, 572], [120, 590], [268, 608], [398, 630],
      [520, 656], [648, 690], [770, 730]];
    var widths = [40, 52, 62, 70, 80, 92, 104];
    var upper = [], lower = [], i, p, q, dx, dy, len, nx, ny, w;
    for (i = 0; i < line.length; i++) {
      p = line[i]; q = line[Math.min(i + 1, line.length - 1)];
      var r0 = line[Math.max(i - 1, 0)];
      dx = q[0] - r0[0]; dy = q[1] - r0[1]; len = Math.hypot(dx, dy);
      nx = -dy / len; ny = dx / len; w = widths[i] / 2;
      var ju = (rnd() - 0.5) * 15, jl = (rnd() - 0.5) * 15;
      upper.push([p[0] + nx * (w + ju), p[1] + ny * (w + ju)]);
      lower.push([p[0] - nx * (w + jl), p[1] - ny * (w + jl)]);
    }
    var bank = upper.concat(lower.slice().reverse());
    poly(c, bank.map(function (pt) { return [pt[0], pt[1] + 7]; }),
      'rgba(74,44,30,0.55)'); /* wet under-bank, offset down-right */
    var g = c.createLinearGradient(0, 540, 0, 720);
    g.addColorStop(0, '#3d9db4'); g.addColorStop(0.5, '#2b7f9c');
    g.addColorStop(1, '#1f6484');
    poly(c, bank, g);
    c.save(); poly(c, bank); c.clip();
    for (i = 0; i < 30; i++) { /* flow streaks along the current */
      var t = rnd(), seg = Math.min(5, Math.floor(t * 6)), f = t * 6 - seg;
      var sx = line[seg][0] + (line[seg + 1][0] - line[seg][0]) * f;
      var sy = line[seg][1] + (line[seg + 1][1] - line[seg][1]) * f
        + (rnd() - 0.5) * widths[seg] * 0.72;
      c.strokeStyle = rnd() > 0.42 ? 'rgba(214,244,248,0.55)'
        : 'rgba(16,74,96,0.45)';
      c.lineWidth = 1.6 + rnd() * 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(sx, sy);
      c.quadraticCurveTo(sx + 34, sy + 7, sx + 62 + rnd() * 46, sy + 13);
      c.stroke();
    }
    /* melt streak: pale dissolved track joining the wheel line */
    c.strokeStyle = 'rgba(238,250,246,0.75)'; c.lineWidth = 5;
    c.setLineDash([16, 11]); c.beginPath();
    c.moveTo(96, 596); c.quadraticCurveTo(250, 616, 372, 638); c.stroke();
    c.setLineDash([]);
    c.restore();
    /* broken dark bank strokes + salt grass chewing the edges */
    [upper, lower].forEach(function (edge, side) {
      for (i = 0; i < edge.length - 1; i++) {
        if (rnd() < 0.18) continue;
        c.strokeStyle = 'rgba(84,50,28,0.8)'; c.lineWidth = 3.4;
        c.lineCap = 'round'; c.beginPath();
        c.moveTo(edge[i][0], edge[i][1]);
        c.quadraticCurveTo((edge[i][0] + edge[i + 1][0]) / 2,
          (edge[i][1] + edge[i + 1][1]) / 2 + (side ? 5 : -5),
          edge[i + 1][0], edge[i + 1][1]);
        c.stroke();
      }
      edge.forEach(function (pt) {
        if (pt[0] > 6 && pt[0] < 940 && rnd() > 0.22)
          grassTuft(c, pt[0] + (rnd() - 0.5) * 22,
            pt[1] + (side ? 8 : -3), 0.8 + rnd() * 0.7, rnd,
            rnd() > 0.4 ? '#4d7d35' : '#6d9a3e');
      });
    });
    audit.channel = { points: line.length, exitsFrame: true,
      closedCurve: false, widthMin: 40, widthMax: 104 };
  }

  /* ---- (2) chaotic square cloth sacks, grid broken ---- */
  function sack(c, x, y, w, ang, kind, seal, rnd) {
    var fallen = Math.abs(ang) >= 0.35;
    var h = w * (fallen ? 0.60 : 0.86 + rnd() * 0.22);
    c.save(); c.translate(x, y);
    c.globalAlpha = 0.23; /* cast shadow, sun from the left */
    poly(c, [[-w * 0.42, h * 0.40], [w * 0.95, h * 0.55],
      [w * 1.05, h * 0.66], [-w * 0.30, h * 0.55]], '#4a2436');
    c.globalAlpha = 1; c.rotate(ang);
    var g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, '#f0e2c2'); g.addColorStop(0.45, '#ddc69c');
    g.addColorStop(1, '#a98a5f');
    G.rr(c, -w / 2, -h / 2, w, h, w * 0.15);
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(96,66,36,0.85)'; c.lineWidth = 2; c.stroke();
    poly(c, [[w * 0.22, -h / 2 + 3], [w / 2 - 2, -h * 0.30],
      [w / 2 - 2, h / 2 - 3], [w * 0.22, h / 2 - 3]],
      'rgba(122,88,50,0.30)'); /* shaded right face */
    c.save(); /* stitched seam inset */
    c.setLineDash([5, 4]); c.strokeStyle = 'rgba(110,78,42,0.48)';
    c.lineWidth = 1.3;
    G.rr(c, -w / 2 + 6, -h / 2 + 6, w - 12, h - 12, w * 0.11); c.stroke();
    c.restore();
    if (kind === 0) { /* knotted neck + tie band */
      poly(c, [[-w * 0.16, -h / 2], [-w * 0.05, -h / 2 - w * 0.17],
        [w * 0.10, -h / 2 - w * 0.13], [w * 0.17, -h / 2]], '#cbb181');
      c.fillStyle = '#8a5a30';
      c.fillRect(-w * 0.18, -h / 2 - 2, w * 0.37, 5);
    } else if (kind === 1) { /* open mouth, salt heaped inside */
      G.rr(c, -w * 0.34, -h / 2 - w * 0.05, w * 0.68, w * 0.20, w * 0.09);
      c.fillStyle = '#7a5a38'; c.fill();
      c.fillStyle = '#fdf8ea';
      for (var i = 0; i < 5; i++) {
        c.beginPath();
        c.arc(-w * 0.26 + i * w * 0.13, -h / 2 + w * 0.02,
          w * (0.07 + rnd() * 0.045), Math.PI, 0);
        c.fill();
      }
    } else { /* folded flap */
      c.strokeStyle = 'rgba(110,78,42,0.8)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-w / 2 + 4, -h * 0.24);
      c.quadraticCurveTo(0, -h * 0.34, w / 2 - 4, -h * 0.20); c.stroke();
    }
    if (seal) { /* red wax seal, at most one sack in five */
      c.beginPath(); c.arc(w * 0.16, h * 0.10, Math.max(5, w * 0.11),
        0, Math.PI * 2);
      c.fillStyle = '#b3372a'; c.fill();
      c.strokeStyle = 'rgba(255,236,210,0.9)'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(w * 0.10, h * 0.10);
      c.lineTo(w * 0.22, h * 0.10); c.stroke();
    }
    if (fallen) { /* spilled salt at the mouth */
      c.fillStyle = 'rgba(253,248,234,0.92)';
      for (var j = 0; j < 7; j++) {
        c.beginPath();
        c.arc(w * (0.42 + rnd() * 0.30), h * (0.28 + rnd() * 0.24),
          2 + rnd() * 4.5, 0, Math.PI * 2); c.fill();
      }
    }
    c.restore();
    return h;
  }
  function sackField(c, zone, seed, target, stats) {
    var rnd = G.rng(seed), placed = [], tries = 0;
    while (placed.length < target && tries < target * 60) {
      tries += 1;
      var fx = rnd(), fy = Math.pow(rnd(), 0.82);
      var x = zone[0] + fx * zone[2], y = zone[1] + fy * zone[3];
      var w = (30 + fy * 30) * (0.70 + rnd() * 0.58);
      var ok = true;
      for (var i = 0; i < placed.length; i++) {
        var d = Math.hypot(x - placed[i][0], (y - placed[i][1]) * 1.35);
        if (d < (w + placed[i][2]) * 0.23) { ok = false; break; }
      }
      if (!ok) continue;
      var roll = rnd(), ang;
      if (roll < 0.50) ang = (rnd() - 0.5) * 0.34;
      else if (roll < 0.78) ang = (0.18 + rnd() * 0.17) * (rnd() > 0.5 ? 1 : -1);
      else ang = (0.38 + rnd() * 0.26) * (rnd() > 0.5 ? 1 : -1);
      placed.push([x, y, w, ang]);
    }
    placed.sort(function (a, b) { return a[1] - b[1]; });
    placed.forEach(function (p, i) {
      sack(c, p[0], p[1], p[2], p[3], i % 3, i % 5 === 2, rnd);
      stats.count += 1;
      stats.angMin = Math.min(stats.angMin, p[3]);
      stats.angMax = Math.max(stats.angMax, p[3]);
      stats.wMin = Math.min(stats.wMin, p[2]);
      stats.wMax = Math.max(stats.wMax, p[2]);
      if (Math.abs(p[3]) >= 0.35) stats.strong += 1;
      if (i % 5 === 2) stats.seals += 1;
    });
  }
  function jitterRect(x, y, w, h, seed, amp) {
    var rnd = G.rng(seed), pts = [], i, n = 7;
    for (i = 0; i <= n; i++) pts.push([x + w * i / n, y + (rnd() - 0.5) * amp]);
    for (i = 1; i <= n; i++) pts.push([x + w + (rnd() - 0.5) * amp, y + h * i / n]);
    for (i = n - 1; i >= 0; i--) pts.push([x + w * i / n, y + h + (rnd() - 0.5) * amp]);
    for (i = n - 1; i >= 1; i--) pts.push([x + (rnd() - 0.5) * amp, y + h * i / n]);
    return pts;
  }
  /* zones + label/people exclusions per frame (panel + footer always) */
  var PLAN = {
    cover: { zones: [[650, 392, 294, 240, 40]],
      keep: [[688, 314, 246, 56], [734, 522, 132, 36], [820, 602, 114, 36],
        [604, 398, 92, 32], [452, 422, 128, 32], [546, 324, 144, 58],
        [656, 454, 68, 160], [846, 484, 68, 116], [586, 434, 34, 44],
        [148, 426, 132, 54], [284, 468, 140, 34], [22, 494, 164, 34],
        [266, 376, 214, 32]] },
    climax: { zones: [[10, 396, 314, 150, 32], [648, 396, 296, 162, 33]],
      keep: [[830, 342, 114, 32], [654, 324, 126, 32], [858, 378, 56, 74],
        [668, 358, 40, 76], [20, 352, 230, 32], [12, 542, 222, 36],
        [558, 370, 140, 32], [510, 422, 188, 56], [324, 380, 200, 34]] },
    gate: { zones: [[10, 356, 288, 186, 32]],
      keep: [[20, 298, 248, 32], [144, 476, 140, 56], [20, 544, 218, 36],
        [304, 386, 204, 34]] },
    trophy: { zones: [[10, 410, 308, 144, 30]],
      keep: [[20, 366, 256, 32], [10, 542, 284, 36], [334, 386, 242, 34]] }
  };
  function clipKeep(c, keep) {
    c.beginPath(); c.rect(0, 46, 948, 600);
    keep.forEach(function (r) { c.rect(r[0], r[1], r[2], r[3]); });
    c.clip('evenodd');
  }
  function overlay(c, scene) {
    var plan = PLAN[scene]; if (!plan) return;
    var stats = { count: 0, angMin: 9, angMax: -9, wMin: 999, wMax: 0,
      strong: 0, seals: 0 };
    c.save(); clipKeep(c, plan.keep);
    if (scene === 'cover') {
      earthPatch(c, jitterRect(150, 528, 510, 124, 31202, 38), 31203, 528, 652);
      channel(c);
    }
    plan.zones.forEach(function (z, zi) {
      sackField(c, z, 31230 + zi * 131 + scene.length * 17, z[4], stats);
    });
    /* foreground grass chewing the bottom edge of every field */
    var rnd = G.rng(31240 + scene.length);
    plan.zones.forEach(function (z) {
      for (var i = 0; i < 9; i++)
        grassTuft(c, z[0] + rnd() * z[2], z[1] + z[3] + 8,
          0.9 + rnd() * 0.8, rnd, rnd() > 0.4 ? '#4d7d35' : '#7aa544');
    });
    c.restore();
    if (scene === 'cover') {
      var gr = G.rng(31255); /* grass + mud streaks chewing patch top */
      for (var gx = 186; gx < 648; gx += 34 + gr() * 30)
        grassTuft(c, gx, 540 + (gr() - 0.5) * 18, 0.8 + gr() * 0.7, gr,
          gr() > 0.4 ? '#4d7d35' : '#7aa544');
      c.save(); c.globalAlpha = 0.35; c.fillStyle = '#6e4423';
      for (var mi = 0; mi < 6; mi++) {
        var mx = 210 + gr() * 400, my = 552 + gr() * 52;
        poly(c, [[mx, my], [mx + 46 + gr() * 60, my + 5],
          [mx + 38 + gr() * 50, my + 13], [mx + 6, my + 10]], '#6e4423');
      }
      c.restore();
      if (G.keeper) { /* keepers in front of sacks, behind the pills */
        c.save(); c.beginPath(); c.rect(0, 46, 948, 600);
        [[604, 398, 92, 32], [734, 522, 132, 36], [820, 602, 114, 36]]
          .forEach(function (r) { c.rect(r[0], r[1], r[2], r[3]); });
        c.clip('evenodd');
        G.keeper(c, 682, 606, 1.52, '#a63d2c', false, false);
        G.keeper(c, 872, 622, 1.12, '#7a2e4a', false, false);
        c.restore();
      }
      if (G.maraCart) G.maraCart(c, 415, 640, 1.08, 0.7);
    }
    stats.angMin = +stats.angMin.toFixed(3);
    stats.angMax = +stats.angMax.toFixed(3);
    stats.wMin = Math.round(stats.wMin); stats.wMax = Math.round(stats.wMax);
    audit.sacks = stats;
  }
  var NAMES = { sceneCover: 'cover', sceneClimax: 'climax',
    sceneGate: 'gate', sceneTrophy: 'trophy' };
  Object.keys(NAMES).forEach(function (name) {
    var orig = G[name];
    if (!orig || orig.__v312) return;
    var wrapped = function (c, state) {
      audit.scene = NAMES[name]; audit.sceneError = null;
      audit.people = { keepers: 0, mara: 0 };
      maraBox = null; keeperBoxes = [];
      try {
        orig(c, state);
        overlay(c, NAMES[name]);
      } catch (e) { audit.sceneError = String(e && e.message || e); }
      audit.overlap = [];
      if (maraBox) keeperBoxes.forEach(function (b, i) {
        if (b[0] < maraBox[2] && b[2] > maraBox[0] &&
            b[1] < maraBox[3] && b[3] > maraBox[1])
          audit.overlap.push(i);
      });
      audit.maraBox = maraBox && maraBox.map(Math.round);
    };
    wrapped.__v312 = true;
    G[name] = wrapped;
  });
})();
