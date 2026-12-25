/* v3.31 DENSIFY world painter — fresh from spec.
   One-point perspective salt causeway (VP x=500, horizon y=392 = 54%),
   but the frame is now FULL: layered cloud bands, distant masts and
   roofs on the horizon, dense seeded mass both sides of the road
   (salt cones, sack stacks, reed bundles, barrels, crates, baskets,
   stones, rope posts) growing toward the foreground, cracked/grained
   terrain with brine glints, and shaped human figures with bent arms,
   hands, stepping legs and fluttering cloth. Sun low LEFT, every
   shadow falls long to the RIGHT. No text lives in this file. */
(function () {
  'use strict';
  var HY = 392, VPX = 500;
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function roadL(y) { return 470 + (290 - 470) * (y - HY) / 264; }
  function roadR(y) { return 530 + (730 - 530) * (y - HY) / 264; }
  function poly(c, pts, fill) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fillStyle = fill; c.fill(); }
  function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 6.2832); c.fillStyle = fill; c.fill(); }
  function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fillStyle = fill; c.fill(); }
  function line(c, x1, y1, x2, y2, col, w) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); }
  function shadow(c, x, y, w, h) { poly(c, [[x, y], [x + w * 1.9, y + h * 0.32], [x + w * 1.9, y + h * 0.52], [x + w * 0.4, y + h * 0.3]], 'rgba(90,45,30,0.28)'); }

  function sky(c, mood) {
    var g = c.createLinearGradient(0, 40, 0, HY);
    if (mood === 'climax') { g.addColorStop(0, '#2e5f74'); g.addColorStop(0.45, '#7fa8a4'); g.addColorStop(0.8, '#e8c48a'); g.addColorStop(1, '#f4d9a0'); }
    else if (mood === 'trophy') { g.addColorStop(0, '#3d7ea6'); g.addColorStop(0.4, '#93c4c9'); g.addColorStop(0.75, '#f2cf92'); g.addColorStop(1, '#fbe3ae'); }
    else { g.addColorStop(0, '#35708f'); g.addColorStop(0.42, '#8fbec2'); g.addColorStop(0.78, '#efc98d'); g.addColorStop(1, '#f7dcab'); }
    c.fillStyle = g; c.fillRect(0, 40, 1280, HY - 40);
    // sun low left + halo, the one light for every shadow
    var sg = c.createRadialGradient(150, 150, 10, 150, 150, 240);
    sg.addColorStop(0, 'rgba(255,236,170,0.95)'); sg.addColorStop(0.25, 'rgba(255,205,110,0.55)'); sg.addColorStop(1, 'rgba(255,205,110,0)');
    c.fillStyle = sg; c.fillRect(0, 40, 560, 360);
    ell(c, 150, 150, 46, 46, '#ffdf8e'); ell(c, 150, 150, 38, 38, '#ffeeb4');
    // layered cloud bands: cool tops, warm lit bellies, cast shade below
    var R = rng(mood === 'climax' ? 71 : 37), i, j;
    var bands = [[84, 0.55], [132, 0.78], [186, 0.98], [244, 1.12]];
    for (i = 0; i < bands.length; i++) {
      var by = bands[i][0], bs = bands[i][1];
      for (j = 0; j < 7; j++) {
        var cx = -40 + j * 195 + R() * 80, cw = (95 + R() * 85) * bs, ch = (20 + R() * 16) * bs;
        ell(c, cx, by + ch * 0.55, cw * 0.52, ch * 0.62, mood === 'climax' ? 'rgba(70,95,105,0.55)' : 'rgba(120,130,140,0.38)');
        ell(c, cx - cw * 0.18, by, cw * 0.4, ch, 'rgba(255,248,232,0.92)');
        ell(c, cx + cw * 0.22, by + ch * 0.18, cw * 0.36, ch * 0.82, 'rgba(252,232,200,0.9)');
        ell(c, cx, by - ch * 0.42, cw * 0.3, ch * 0.72, 'rgba(255,255,250,0.95)');
        ell(c, cx - cw * 0.3, by - ch * 0.2, cw * 0.2, ch * 0.55, 'rgba(255,250,238,0.9)');
        ell(c, cx + cw * 0.32, by - ch * 0.28, cw * 0.18, ch * 0.5, 'rgba(255,250,238,0.9)');
      }
    }
    // distant birds
    c.strokeStyle = 'rgba(40,60,70,0.75)'; c.lineWidth = 2.4; c.lineCap = 'round';
    var birds = [[640, 108, 13], [700, 88, 10], [760, 122, 12], [880, 96, 9], [420, 84, 10], [950, 140, 11]];
    for (i = 0; i < birds.length; i++) { var b = birds[i]; c.beginPath(); c.moveTo(b[0] - b[2], b[1]); c.quadraticCurveTo(b[0] - b[2] * 0.4, b[1] - b[2] * 0.55, b[0], b[1]); c.quadraticCurveTo(b[0] + b[2] * 0.4, b[1] - b[2] * 0.55, b[0] + b[2], b[1]); c.stroke(); }
  }

  function horizonTown(c, mood) {
    var R = rng(99), i;
    // far shore band + atmospheric roofs, masts, a windmill, channel light
    c.fillStyle = 'rgba(146,120,96,0.55)'; c.fillRect(0, HY - 14, 1280, 16);
    for (i = 0; i < 26; i++) {
      var x = 8 + i * 50 + R() * 22; if (x > 440 && x < 560) continue;
      var w = 26 + R() * 30, h = 12 + R() * 20;
      c.fillStyle = 'rgba(238,222,196,0.85)'; c.fillRect(x, HY - h, w, h);
      poly(c, [[x - 3, HY - h], [x + w / 2, HY - h - 9 - R() * 8], [x + w + 3, HY - h]], 'rgba(150,74,52,0.85)');
    }
    var masts = [120, 300, 660, 830, 960];
    for (i = 0; i < masts.length; i++) { var mx = masts[i]; line(c, mx, HY, mx, HY - 74 - (i % 3) * 14, 'rgba(80,58,44,0.8)', 3); line(c, mx, HY - 60, mx + 26, HY - 34, 'rgba(80,58,44,0.55)', 2); poly(c, [[mx + 2, HY - 68 - (i % 3) * 14], [mx + 30, HY - 52 - (i % 3) * 14], [mx + 2, HY - 40]], 'rgba(250,240,220,0.75)'); }
    // windmill left of VP
    line(c, 386, HY, 398, HY - 66, '#7a5a40', 5); line(c, 414, HY, 402, HY - 66, '#7a5a40', 5);
    for (i = 0; i < 4; i++) { var a = i * 1.5708 + 0.5; line(c, 400, HY - 70, 400 + Math.cos(a) * 34, HY - 70 + Math.sin(a) * 34, 'rgba(250,242,224,0.9)', 5); }
    ell(c, 400, HY - 70, 5, 5, '#5d4230');
    // channel light right
    poly(c, [[905, HY], [912, HY - 58], [922, HY - 58], [929, HY]], '#e8ddc8'); poly(c, [[909, HY - 34], [925, HY - 34], [923, HY - 20], [911, HY - 20]], '#b03a2a');
    ell(c, 917, HY - 64, 7, 7, '#ffe9a0');
  }

  function terrain(c, mood) {
    var g = c.createLinearGradient(0, HY, 0, 656);
    g.addColorStop(0, '#e6c491'); g.addColorStop(0.35, '#dfa96e'); g.addColorStop(0.7, '#cf8a58'); g.addColorStop(1, '#b96f45');
    c.fillStyle = g; c.fillRect(0, HY, 1280, 656 - HY);
    var R = rng(mood === 'gate' ? 55 : 23), i, j;
    // salt pans: pale cracked plates left, rose mud right, turquoise brine
    for (i = 0; i < 46; i++) {
      var y = HY + 8 + R() * 248, s = 0.25 + (y - HY) / 264, x = R() * 980;
      if (x > roadL(y) - 30 && x < roadR(y) + 10) continue;
      var w = (60 + R() * 130) * s, h = w * 0.16;
      ell(c, x, y, w / 2, h, i % 3 === 0 ? 'rgba(247,232,205,0.75)' : (i % 3 === 1 ? 'rgba(196,110,84,0.5)' : 'rgba(240,205,160,0.65)'));
      c.strokeStyle = 'rgba(120,74,48,0.35)'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(x, y, w / 2, h, 0, 0.15, 2.9); c.stroke();
    }
    for (i = 0; i < 14; i++) { // brine pools with sun glint
      var by2 = HY + 26 + R() * 225, bs2 = 0.3 + (by2 - HY) / 264, bx = R() * 950;
      if (bx > roadL(by2) - 40 && bx < roadR(by2)) continue;
      var bw = (70 + R() * 120) * bs2;
      ell(c, bx, by2, bw / 2, bw * 0.11, mood === 'climax' ? 'rgba(46,130,140,0.85)' : 'rgba(64,158,160,0.8)');
      ell(c, bx - bw * 0.16, by2 - bw * 0.03, bw * 0.2, bw * 0.035, 'rgba(255,240,190,0.85)');
      line(c, bx - bw * 0.3, by2 + bw * 0.05, bx + bw * 0.24, by2 + bw * 0.05, 'rgba(230,250,248,0.6)', 2);
    }
    // crack networks + grain
    c.strokeStyle = 'rgba(110,64,40,0.4)'; c.lineWidth = 1.3;
    for (i = 0; i < 60; i++) {
      var cy = HY + 14 + R() * 240, cx2 = R() * 980; if (cx2 > roadL(cy) && cx2 < roadR(cy)) continue;
      var cs = 8 + (cy - HY) * 0.14; c.beginPath(); c.moveTo(cx2, cy);
      for (j = 0; j < 4; j++) { cx2 += (R() - 0.3) * cs * 2; cy += (R() - 0.5) * cs * 0.5; c.lineTo(cx2, cy); } c.stroke();
    }
    for (i = 0; i < 1500; i++) {
      var gy = HY + R() * 262, gx = R() * 1280;
      c.fillStyle = R() > 0.5 ? 'rgba(255,240,210,0.35)' : 'rgba(110,60,36,0.3)';
      c.fillRect(gx, gy, 2.2, 1.6);
    }
    // reed / salt-grass tufts by depth, both sides
    for (i = 0; i < 130; i++) {
      var ty = HY + 12 + Math.pow(R(), 0.8) * 244, tx = R() * 975;
      if (tx > roadL(ty) - 14 && tx < roadR(ty) + 8) continue;
      var th = 8 + (ty - HY) * 0.16 * (0.7 + R() * 0.7);
      for (j = 0; j < 5; j++) line(c, tx, ty, tx + (j - 2) * th * 0.16, ty - th * (0.75 + R() * 0.4), j % 2 ? '#7d8f4a' : '#a8a04e', Math.max(1.2, th * 0.06));
    }
  }

  function road(c, mood) {
    poly(c, [[470, HY], [530, HY], [730, 656], [290, 656]], '#e9d3a8');
    poly(c, [[470, HY], [500, HY], [510, 656], [290, 656]], 'rgba(255,244,214,0.55)'); // lit left half
    poly(c, [[500, HY], [530, HY], [730, 656], [510, 656]], 'rgba(178,120,78,0.35)'); // shaded right half
    var R = rng(7), i;
    // converging slab joints + wheel ruts to the VP
    for (i = 0; i < 11; i++) {
      var t = Math.pow(i / 10, 1.7), y = HY + 6 + t * 252;
      line(c, roadL(y), y, roadR(y), y, 'rgba(130,86,54,0.55)', 1 + t * 3.4);
      var jx = roadL(y) + (roadR(y) - roadL(y)) * (0.3 + (i % 3) * 0.2);
      line(c, jx, y, jx - 6 - t * 16, y + 8 + t * 26, 'rgba(130,86,54,0.4)', 1 + t * 2.4);
    }
    line(c, 488, HY + 2, 408, 656, 'rgba(120,78,48,0.65)', 5);
    line(c, 514, HY + 2, 622, 656, 'rgba(120,78,48,0.65)', 5);
    line(c, 470, HY, 290, 656, '#8a5a38', 4); line(c, 530, HY, 730, 656, '#8a5a38', 4);
    for (i = 0; i < 260; i++) { var y2 = HY + R() * 262, x = roadL(y2) + R() * (roadR(y2) - roadL(y2)); c.fillStyle = R() > 0.5 ? 'rgba(255,250,230,0.5)' : 'rgba(140,92,56,0.4)'; c.fillRect(x, y2, 3, 2); }
    if (mood === 'climax') { // tide sheet eating the road from the right
      poly(c, [[560, 470], [760, 520], [730, 656], [470, 656], [520, 560]], 'rgba(52,140,150,0.78)');
      for (i = 0; i < 9; i++) line(c, 500 + i * 26, 600 + (i % 3) * 18, 560 + i * 26, 600 + (i % 3) * 18, 'rgba(240,252,248,0.75)', 3);
      for (i = 0; i < 40; i++) ell(c, 500 + R() * 230, 520 + R() * 130, 3 + R() * 6, 2 + R() * 3, 'rgba(255,255,250,0.8)');
    }
  }

  /* ---- mass objects: each takes base-centre x, ground y, scale s ---- */
  function saltCone(c, x, y, s, R) {
    shadow(c, x - 34 * s, y, 68 * s, 14 * s);
    poly(c, [[x - 38 * s, y], [x, y - 58 * s], [x + 38 * s, y]], '#e8dcc4');
    poly(c, [[x - 38 * s, y], [x, y - 58 * s], [x - 4 * s, y]], '#fdf6e2'); // lit face
    poly(c, [[x, y - 58 * s], [x + 38 * s, y], [x - 4 * s, y]], '#c9b18c'); // shade face
    c.strokeStyle = 'rgba(140,110,76,0.55)'; c.lineWidth = Math.max(1, 1.6 * s);
    for (var i = 1; i < 5; i++) { var t = i / 5; c.beginPath(); c.moveTo(x - 38 * s * (1 - t), y - 58 * s * t); c.quadraticCurveTo(x, y - 58 * s * t + 7 * s, x + 38 * s * (1 - t), y - 58 * s * t); c.stroke(); }
    ell(c, x, y, 40 * s, 6 * s, 'rgba(255,250,236,0.7)');
  }
  function sack(c, x, y, w, h, tone) {
    rr(c, x - w / 2, y - h, w, h, w * 0.32, tone);
    c.strokeStyle = 'rgba(130,92,56,0.55)'; c.lineWidth = Math.max(1, h * 0.035);
    c.beginPath(); c.roundRect(x - w / 2, y - h, w, h, w * 0.32); c.stroke();
    line(c, x, y - h + 3, x, y - 3, 'rgba(130,92,56,0.4)', Math.max(1, h * 0.03));
    ell(c, x - w * 0.2, y - h * 0.72, w * 0.26, h * 0.2, 'rgba(255,252,240,0.55)');
    line(c, x - w / 2 + 3, y - h * 0.34, x + w / 2 - 3, y - h * 0.34, 'rgba(120,84,50,0.65)', Math.max(1.4, h * 0.07));
    poly(c, [[x - w * 0.16, y - h], [x, y - h - h * 0.22], [x + w * 0.16, y - h]], tone); // tied neck
  }
  function sackStack(c, x, y, s, plaque) {
    shadow(c, x - 46 * s, y, 92 * s, 16 * s);
    sack(c, x - 30 * s, y, 56 * s, 44 * s, '#e6d7ba'); sack(c, x + 28 * s, y, 58 * s, 48 * s, '#dcc7a2');
    sack(c, x - 4 * s, y - 40 * s, 54 * s, 42 * s, '#f0e2c6'); sack(c, x + 34 * s, y - 42 * s, 44 * s, 36 * s, '#e2d0ac');
    if (plaque) { // the ONE SALT plaque of the frame
      rr(c, x - 34 * s, y - 34 * s, 68 * s, 30 * s, 4, '#f7ecd2');
      c.strokeStyle = '#8a5a38'; c.lineWidth = 2; c.setLineDash([5, 4]); c.strokeRect(x - 30 * s, y - 30 * s, 60 * s, 22 * s); c.setLineDash([]);
      c.fillStyle = '#5d3d24'; c.font = 'bold ' + Math.round(19 * s) + 'px Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('SALT', x, y - 18 * s);
    }
  }
  function reedBundle(c, x, y, s, R) {
    shadow(c, x - 16 * s, y, 34 * s, 10 * s);
    for (var i = 0; i < 13; i++) { var dx = (i - 6) * 3.4 * s; line(c, x + dx * 0.4, y, x + dx, y - (64 + R() * 26) * s, i % 3 ? '#9aa04e' : '#c2a95c', Math.max(1.4, 2.6 * s)); }
    line(c, x - 15 * s, y - 26 * s, x + 15 * s, y - 30 * s, '#8a4a30', Math.max(2, 4 * s));
    line(c, x - 12 * s, y - 44 * s, x + 12 * s, y - 48 * s, '#8a4a30', Math.max(2, 3.4 * s));
  }
  function barrel(c, x, y, s) {
    shadow(c, x - 24 * s, y, 48 * s, 12 * s);
    poly(c, [[x - 22 * s, y], [x - 26 * s, y - 30 * s], [x - 20 * s, y - 56 * s], [x + 20 * s, y - 56 * s], [x + 26 * s, y - 30 * s], [x + 22 * s, y]], '#a5713f');
    poly(c, [[x - 22 * s, y], [x - 26 * s, y - 30 * s], [x - 20 * s, y - 56 * s], [x - 4 * s, y - 56 * s], [x - 6 * s, y]], '#c08a4e');
    ell(c, x, y - 56 * s, 20 * s, 6 * s, '#e8dcc0'); ell(c, x, y - 57 * s, 14 * s, 4 * s, '#fdf6e2');
    line(c, x - 25 * s, y - 16 * s, x + 25 * s, y - 16 * s, '#5d4230', Math.max(1.6, 3 * s));
    line(c, x - 25 * s, y - 42 * s, x + 25 * s, y - 42 * s, '#5d4230', Math.max(1.6, 3 * s));
  }
  function crate(c, x, y, s, R) {
    shadow(c, x - 30 * s, y, 62 * s, 13 * s);
    poly(c, [[x - 30 * s, y], [x - 30 * s, y - 40 * s], [x + 22 * s, y - 40 * s], [x + 22 * s, y]], '#b98a56'); // front
    poly(c, [[x + 22 * s, y], [x + 22 * s, y - 40 * s], [x + 38 * s, y - 52 * s], [x + 38 * s, y - 12 * s]], '#8a6238'); // side
    poly(c, [[x - 30 * s, y - 40 * s], [x - 14 * s, y - 52 * s], [x + 38 * s, y - 52 * s], [x + 22 * s, y - 40 * s]], '#d8b07a'); // top
    line(c, x - 30 * s, y - 20 * s, x + 22 * s, y - 20 * s, 'rgba(90,58,32,0.7)', Math.max(1.4, 2.4 * s));
    line(c, x - 30 * s, y - 40 * s, x + 22 * s, y, 'rgba(90,58,32,0.5)', Math.max(1.2, 2 * s));
    if (R() > 0.4) { sack(c, x - 2 * s, y - 46 * s, 40 * s, 30 * s, '#e9dab9'); }
  }
  function basket(c, x, y, s) {
    shadow(c, x - 26 * s, y, 54 * s, 11 * s);
    poly(c, [[x - 20 * s, y], [x - 30 * s, y - 34 * s], [x + 30 * s, y - 34 * s], [x + 20 * s, y]], '#c49a58');
    ell(c, x, y - 34 * s, 30 * s, 7 * s, '#e9dab9'); ell(c, x - 6 * s, y - 37 * s, 18 * s, 5 * s, '#fdf6e2');
    for (var i = 1; i < 4; i++) line(c, x - 28 * s + i * 3 * s, y - i * 8 * s, x + 28 * s - i * 3 * s, y - i * 8 * s, 'rgba(110,74,38,0.6)', Math.max(1.2, 2 * s));
  }
  function stones(c, x, y, s, R) {
    shadow(c, x - 30 * s, y, 64 * s, 11 * s);
    for (var i = 0; i < 6; i++) { var sx = x + (R() - 0.5) * 56 * s, sr = (9 + R() * 13) * s; ell(c, sx, y - sr * 0.5, sr, sr * 0.72, i % 2 ? '#9a8a7c' : '#b3a28e'); ell(c, sx - sr * 0.3, y - sr * 0.85, sr * 0.45, sr * 0.3, 'rgba(255,246,228,0.6)'); }
  }
  function house(c, x, y, w, h, roof, wall) {
    shadow(c, x, y, w, 14);
    poly(c, [[x, y], [x, y - h], [x + w * 0.78, y - h], [x + w * 0.78, y]], wall);
    poly(c, [[x + w * 0.78, y], [x + w * 0.78, y - h], [x + w, y - h * 0.82], [x + w, y]], '#c9b294');
    poly(c, [[x - w * 0.06, y - h], [x + w * 0.39, y - h * 1.42], [x + w * 0.84, y - h]], roof);
    poly(c, [[x + w * 0.39, y - h * 1.42], [x + w * 1.06, y - h * 0.82], [x + w * 0.84, y - h]], '#7e3b2c');
    c.fillStyle = '#6b4a34'; c.fillRect(x + w * 0.62, y - h * 1.34, w * 0.1, h * 0.3); // chimney
    ell(c, x + w * 0.68, y - h * 1.5, w * 0.09, h * 0.09, 'rgba(250,246,238,0.75)');
    ell(c, x + w * 0.78, y - h * 1.66, w * 0.13, h * 0.12, 'rgba(250,246,238,0.55)');
    c.fillStyle = '#ffe9a0'; c.fillRect(x + w * 0.14, y - h * 0.68, w * 0.18, h * 0.26); c.fillRect(x + w * 0.48, y - h * 0.68, w * 0.18, h * 0.26);
    c.strokeStyle = '#6b4a34'; c.lineWidth = 2; c.strokeRect(x + w * 0.14, y - h * 0.68, w * 0.18, h * 0.26); c.strokeRect(x + w * 0.48, y - h * 0.68, w * 0.18, h * 0.26);
    c.fillStyle = '#5d3d24'; c.fillRect(x + w * 0.32, y - h * 0.42, w * 0.17, h * 0.42);
    line(c, x, y - h * 0.12, x + w * 0.78, y - h * 0.12, 'rgba(120,84,50,0.5)', 2);
  }
  function ropePosts(c) {
    var rows = [408, 434, 466, 506, 556, 620], side, i;
    for (side = -1; side <= 1; side += 2) {
      var prev = null;
      for (i = 0; i < rows.length; i++) {
        var y = rows[i], s = 0.3 + (y - HY) / 264 * 1.15;
        var x = side < 0 ? roadL(y) - 16 - s * 14 : roadR(y) + 16 + s * 14;
        if (prev) { c.beginPath(); c.moveTo(prev[0], prev[1]); c.quadraticCurveTo((prev[0] + x) / 2, (prev[1] + y - 34 * s) / 2 + 9 * s, x, y - 34 * s); c.strokeStyle = 'rgba(96,64,40,0.85)'; c.lineWidth = Math.max(1.4, 2.6 * s); c.stroke(); }
        shadow(c, x - 4 * s, y, 10 * s, 6 * s);
        poly(c, [[x - 4 * s, y], [x - 3 * s, y - 40 * s], [x + 4 * s, y - 40 * s], [x + 5 * s, y]], '#7a5232');
        poly(c, [[x - 4 * s, y], [x - 3 * s, y - 40 * s], [x, y - 40 * s], [x, y]], '#9a6c42');
        if (i % 2 === 0) poly(c, [[x, y - 40 * s], [x + side * 22 * s, y - 34 * s], [x, y - 27 * s]], i % 4 === 0 ? '#d9a441' : '#b03a2a'); // salt flag
        prev = [x, y - 34 * s];
      }
    }
  }
  function mass(c, mood, plaqueSide) {
    var R = rng(mood === 'gate' ? 1234 : mood === 'climax' ? 987 : mood === 'trophy' ? 555 : 2024);
    // houses mid-ground, both sides, off the road axis
    house(c, 46, 452, 128, 74, '#a54432', '#f2e4c8');
    house(c, 196, 430, 92, 56, '#8a4a34', '#e9dab9');
    house(c, 812, 446, 118, 70, '#a54432', '#f2e4c8');
    house(c, 716, 424, 80, 50, '#7e5a34', '#e9dab9');
    if (mood !== 'gate') { house(c, 300, 414, 62, 40, '#96503a', '#efe0c2'); house(c, 612, 412, 58, 38, '#96503a', '#efe0c2'); }
    // seeded dense rows: far small+hazed, foreground large+detailed
    var rows = [416, 440, 470, 508, 556, 618];
    var kinds = ['cone', 'sacks', 'reed', 'barrel', 'crate', 'basket', 'stones', 'cone', 'reed', 'sacks'];
    for (var ri = 0; ri < rows.length; ri++) {
      var y = rows[ri], s = 0.34 + (y - HY) / 264 * 1.5;
      var slots = [];
      var lx = 26; while (lx < roadL(y) - 44 * s) { slots.push(lx + R() * 26); lx += (86 + R() * 60) * s; }
      var rx = roadR(y) + 52 * s; while (rx < 958) { slots.push(rx + R() * 20); rx += (86 + R() * 60) * s; }
      for (var si = 0; si < slots.length; si++) {
        var x = slots[si], jy = y + (R() - 0.5) * 16 * s, kind = kinds[Math.floor(R() * kinds.length)];
        if (plaqueSide !== 0 && ri === rows.length - 1 && si === (plaqueSide < 0 ? 0 : slots.length - 1)) kind = 'plaque';
        if (kind === 'cone') saltCone(c, x, jy, s * (0.85 + R() * 0.4), R);
        else if (kind === 'sacks') sackStack(c, x, jy, s * 0.9, false);
        else if (kind === 'plaque') sackStack(c, x, jy, Math.max(s, 1.05), true);
        else if (kind === 'reed') reedBundle(c, x, jy, s, R);
        else if (kind === 'barrel') { barrel(c, x, jy, s); if (R() > 0.5) barrel(c, x + 40 * s, jy + 4, s * 0.85); }
        else if (kind === 'crate') crate(c, x, jy, s, R);
        else if (kind === 'basket') basket(c, x, jy, s * 1.1);
        else stones(c, x, jy, s, R);
        if (ri < 3) { c.fillStyle = 'rgba(240,220,190,' + (0.34 - ri * 0.1) + ')'; c.fillRect(x - 60 * s, jy - 92 * s, 130 * s, 96 * s); } // atmospheric haze on far mass
      }
    }
    ropePosts(c);
  }

  /* ---- shaped figure: sloped shoulders, folds, bent arms + hands,
         stepping legs, scarf/hat mass, minimal face ---- */
  function person(c, x, y, h, o) {
    var u = h / 100; shadow(c, x - 16 * u, y, 40 * u, 9 * u);
    var hipY = y - 46 * u, shY = y - 78 * u, dir = o.dir || 1;
    // stepping legs + boots
    poly(c, [[x - 7 * u, hipY], [x + 2 * u, hipY], [x + 13 * u * dir, y - 4 * u], [x + 5 * u * dir, y - 2 * u]], o.trousers);
    poly(c, [[x - 2 * u, hipY], [x + 7 * u, hipY], [x - 11 * u * dir, y - 3 * u], [x - 18 * u * dir, y - 1 * u]], o.trousers);
    poly(c, [[x + 4 * u * dir, y - 5 * u], [x + 19 * u * dir, y - 4 * u], [x + 19 * u * dir, y], [x + 4 * u * dir, y]], '#3d2a1c');
    poly(c, [[x - 20 * u * dir, y - 4 * u], [x - 6 * u * dir, y - 5 * u], [x - 6 * u * dir, y], [x - 20 * u * dir, y]], '#3d2a1c');
    // coat: sloped shoulders, nipped waist, fluttering hem
    c.beginPath();
    c.moveTo(x - 15 * u, shY + 4 * u);
    c.quadraticCurveTo(x - 8 * u, shY - 3 * u, x, shY - 3 * u);
    c.quadraticCurveTo(x + 9 * u, shY - 3 * u, x + 16 * u, shY + 5 * u);
    c.quadraticCurveTo(x + 13 * u, hipY - 6 * u, x + 17 * u, y - 34 * u);
    c.quadraticCurveTo(x + 8 * u, y - 29 * u, x + 2 * u, y - 35 * u);
    c.quadraticCurveTo(x - 7 * u, y - 28 * u, x - 18 * u, y - 33 * u);
    c.quadraticCurveTo(x - 13 * u, hipY - 4 * u, x - 15 * u, shY + 4 * u);
    c.closePath(); c.fillStyle = o.coat; c.fill();
    poly(c, [[x + 2 * u, shY], [x + 16 * u, shY + 5 * u], [x + 17 * u, y - 34 * u], [x + 3 * u, y - 34 * u]], 'rgba(0,0,0,0.18)'); // shade side
    c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = Math.max(1.2, 1.5 * u);
    for (var i = -1; i < 3; i++) { c.beginPath(); c.moveTo(x + i * 7 * u, shY + 12 * u); c.quadraticCurveTo(x + i * 8 * u, hipY, x + (i * 8 - 3) * u, y - 35 * u); c.stroke(); }
    line(c, x - 13 * u, hipY - 4 * u, x + 14 * u, hipY - 5 * u, o.belt || '#3d2a1c', Math.max(2, 3.4 * u));
    ell(c, x + 2 * u, hipY - 4.5 * u, 3 * u, 2.4 * u, '#e8c46a');
    if (o.apron) poly(c, [[x - 9 * u, hipY - 8 * u], [x + 10 * u, hipY - 8 * u], [x + 13 * u, y - 36 * u], [x - 11 * u, y - 36 * u]], 'rgba(247,236,210,0.92)');
    // arms: upper + forearm + hand; front arm reaches with the letter
    var shX = x + 13 * u * dir, elX = x + 24 * u * dir, elY = shY + 20 * u;
    var haX = x + (o.reach ? 40 : 30) * u * dir, haY = shY + (o.reach ? 24 : 34) * u;
    line(c, shX, shY + 6 * u, elX, elY, o.coat, 8.5 * u);
    line(c, elX, elY, haX, haY, o.coat, 7 * u);
    ell(c, haX, haY, 4.2 * u, 3.6 * u, o.skin);
    var shX2 = x - 13 * u * dir, elX2 = x - 22 * u * dir, elY2 = shY + 22 * u, haX2 = x - 16 * u * dir, haY2 = shY + 38 * u;
    line(c, shX2, shY + 6 * u, elX2, elY2, o.coat, 8.5 * u);
    line(c, elX2, elY2, haX2, haY2, o.coat, 7 * u);
    ell(c, haX2, haY2, 4 * u, 3.4 * u, o.skin);
    if (o.letter) { // sealed letter in the reaching hand
      c.save(); c.translate(haX + 8 * u * dir, haY - 4 * u); c.rotate(-0.16 * dir);
      rr(c, -13 * u, -9 * u, 26 * u, 18 * u, 2, '#fdf6e2');
      line(c, -13 * u, -9 * u, 0, 2 * u, '#c9b18c', Math.max(1, 1.4 * u)); line(c, 13 * u, -9 * u, 0, 2 * u, '#c9b18c', Math.max(1, 1.4 * u));
      ell(c, 0, 2 * u, 3.4 * u, 3.4 * u, '#b03a2a'); c.restore();
    }
    if (o.rope) line(c, haX, haY, haX + 90 * u * dir, haY + 26 * u, '#6b4a34', Math.max(2, 3 * u));
    // scarf with fluttering tail (wind from the left sun side)
    poly(c, [[x - 7 * u, shY - 2 * u], [x + 8 * u, shY - 3 * u], [x + 7 * u, shY + 3 * u], [x - 6 * u, shY + 4 * u]], o.scarf);
    c.beginPath(); c.moveTo(x - 7 * u, shY + 2 * u); c.quadraticCurveTo(x - 20 * u, shY - 2 * u, x - 27 * u, shY + 7 * u); c.quadraticCurveTo(x - 18 * u, shY + 10 * u, x - 6 * u, shY + 6 * u); c.closePath(); c.fillStyle = o.scarf; c.fill();
    // head: face, nose, eye, brow, cheek, hair mass / hat
    var hx = x + 2 * u * dir, hy = shY - 13 * u;
    ell(c, hx, hy, 9.5 * u, 11 * u, o.skin);
    poly(c, [[hx + 7 * u * dir, hy - 1 * u], [hx + 12 * u * dir, hy + 3 * u], [hx + 7 * u * dir, hy + 4 * u]], o.skin); // nose
    ell(c, hx + 4.5 * u * dir, hy - 2 * u, 1.5 * u, 1.9 * u, '#2a1c12'); // eye
    line(c, hx + 1 * u * dir, hy - 6 * u, hx + 7 * u * dir, hy - 6.5 * u, '#4a3220', Math.max(1.2, 1.8 * u)); // brow
    ell(c, hx + 3 * u * dir, hy + 4.5 * u, 3 * u, 2 * u, 'rgba(220,120,90,0.55)'); // cheek
    line(c, hx + 3 * u * dir, hy + 7.5 * u, hx + 7.5 * u * dir, hy + 7 * u, '#8a4a3a', Math.max(1, 1.5 * u)); // mouth
    if (o.beard) { c.beginPath(); c.ellipse(hx + 2 * u * dir, hy + 8 * u, 8 * u, 7 * u, 0, 0.2, 2.9); c.fillStyle = o.beard; c.fill(); }
    if (o.hat) {
      ell(c, hx, hy - 8 * u, 17 * u, 4.4 * u, o.hat);
      poly(c, [[hx - 10 * u, hy - 8 * u], [hx - 7 * u, hy - 20 * u], [hx + 8 * u, hy - 20 * u], [hx + 11 * u, hy - 8 * u]], o.hat);
      poly(c, [[hx + 2 * u, hy - 20 * u], [hx + 8 * u, hy - 20 * u], [hx + 11 * u, hy - 8 * u], [hx + 3 * u, hy - 8 * u]], 'rgba(0,0,0,0.22)');
      line(c, hx - 9 * u, hy - 11 * u, hx + 10 * u, hy - 11 * u, o.scarf, Math.max(1.6, 2.6 * u));
    } else { // hair mass + bun
      c.beginPath(); c.ellipse(hx - 1 * u * dir, hy - 4 * u, 10.5 * u, 9 * u, 0, Math.PI * 0.95, Math.PI * 2.05); c.fillStyle = o.hair; c.fill();
      ell(c, hx - 10 * u * dir, hy - 9 * u, 5 * u, 5 * u, o.hair);
      poly(c, [[hx - 10 * u, hy - 12 * u], [hx + 10 * u, hy - 13 * u], [hx + 9 * u, hy - 8 * u], [hx - 9 * u, hy - 7 * u]], o.scarf); // headband
    }
    return { handX: haX, handY: haY };
  }

  function cart(c, x, y, s, tilt) {
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    shadow(c, -70 * s, 6 * s, 150 * s, 14 * s);
    ell(c, -46 * s, -26 * s, 27 * s, 27 * s, 'rgba(0,0,0,0)'); c.strokeStyle = '#5d3d24'; c.lineWidth = 6 * s;
    c.beginPath(); c.arc(-46 * s, -26 * s, 26 * s, 0, 6.2832); c.stroke();
    c.beginPath(); c.arc(52 * s, -22 * s, 21 * s, 0, 6.2832); c.stroke();
    for (var i = 0; i < 6; i++) { var a = i * 1.047; line(c, -46 * s, -26 * s, -46 * s + Math.cos(a) * 25 * s, -26 * s + Math.sin(a) * 25 * s, '#7a5232', 3.4 * s); }
    poly(c, [[-72 * s, -58 * s], [76 * s, -58 * s], [64 * s, -30 * s], [-60 * s, -30 * s]], '#8a6238');
    poly(c, [[-72 * s, -58 * s], [76 * s, -58 * s], [70 * s, -46 * s], [-66 * s, -46 * s]], '#a5713f');
    sack(c, -38 * s, -54 * s, 52 * s, 42 * s, '#e6d7ba'); sack(c, 16 * s, -54 * s, 56 * s, 46 * s, '#f0e2c6'); sack(c, 58 * s, -54 * s, 40 * s, 34 * s, '#dcc7a2');
    line(c, 76 * s, -44 * s, 128 * s, -26 * s, '#5d3d24', 5 * s); line(c, 76 * s, -34 * s, 128 * s, -18 * s, '#5d3d24', 5 * s);
    c.restore();
  }

  function gateArch(c) {
    // Saltgate arch astride the road, pillars in perspective
    shadow(c, 330, 512, 90, 18); shadow(c, 640, 512, 90, 18);
    poly(c, [[348, 512], [356, 268], [408, 268], [416, 512]], '#e9dab9');
    poly(c, [[408, 268], [416, 512], [440, 496], [432, 282]], '#c9b294');
    poly(c, [[612, 512], [620, 268], [672, 268], [680, 512]], '#e9dab9');
    poly(c, [[672, 268], [680, 512], [704, 496], [696, 282]], '#c9b294');
    for (var i = 0; i < 5; i++) { line(c, 352, 316 + i * 44, 414, 316 + i * 44, 'rgba(130,92,56,0.5)', 2.4); line(c, 616, 316 + i * 44, 678, 316 + i * 44, 'rgba(130,92,56,0.5)', 2.4); }
    poly(c, [[322, 268], [706, 268], [724, 214], [340, 214]], '#a54432'); // beam top face
    poly(c, [[322, 268], [706, 268], [706, 316], [322, 316]], '#8e3a2a'); // beam front
    poly(c, [[706, 268], [724, 214], [724, 262], [706, 316]], '#6e2c20');
    c.fillStyle = '#fdf0d0'; c.font = 'bold 40px Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('S A L T G A T E', 514, 293);
    // hanging toll bell + flags on the beam
    line(c, 514, 316, 514, 338, '#5d3d24', 3); poly(c, [[500, 362], [514, 336], [528, 362]], '#e8c46a'); ell(c, 514, 364, 5, 5, '#8a5a38');
    var cols = ['#d9a441', '#b03a2a', '#2e7f86', '#d9a441', '#b03a2a'];
    for (i = 0; i < 5; i++) poly(c, [[356 + i * 72, 214], [392 + i * 72, 214], [374 + i * 72, 182]], cols[i]);
  }

  function bunting(c) {
    var cols = ['#b03a2a', '#d9a441', '#2e7f86', '#e8e0cc', '#7d8f4a'];
    var strings = [[30, 120, 500, 66], [500, 66, 975, 128], [60, 210, 470, 150], [540, 150, 960, 216]];
    for (var si = 0; si < strings.length; si++) {
      var s = strings[si]; c.beginPath(); c.moveTo(s[0], s[1]);
      c.quadraticCurveTo((s[0] + s[2]) / 2, Math.max(s[1], s[3]) + 46, s[2], s[3]);
      c.strokeStyle = 'rgba(80,54,36,0.8)'; c.lineWidth = 2.2; c.stroke();
      for (var i = 1; i < 12; i++) {
        var t = i / 12, x = (1 - t) * (1 - t) * s[0] + 2 * (1 - t) * t * (s[0] + s[2]) / 2 + t * t * s[2];
        var y = (1 - t) * (1 - t) * s[1] + 2 * (1 - t) * t * (Math.max(s[1], s[3]) + 46) + t * t * s[3];
        poly(c, [[x - 11, y], [x + 11, y], [x, y + 24]], cols[(i + si) % cols.length]);
      }
    }
  }

  window.__V331 = { HY: HY, VPX: VPX, roadL: roadL, roadR: roadR, rng: rng, poly: poly, ell: ell, rr: rr, line: line,
    sky: sky, horizonTown: horizonTown, terrain: terrain, road: road, mass: mass, person: person, cart: cart,
    gateArch: gateArch, bunting: bunting, sackStack: sackStack, saltCone: saltCone, reedBundle: reedBundle };
})();
