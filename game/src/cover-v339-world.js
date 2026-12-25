// THE SALT LEDGER v3.39 — world layer, drawn from spec.
// One consistent world: dawn after rain on the salt flats, low sun on
// the left, every shadow thrown long to the right, hand grain.
// The priced decision IS the ground: three route ribbons lie ON the
// terrain in perspective, converging on the destination landmark,
// chevrons flat on the road surface shrinking with depth, price
// badges pinned to the road edge. Foreground salt/reed mass in both
// lower corners occludes the frame edge for real depth. Terrain is
// one continuous pan/brine/grain system — no patch behind Mara.
(function () {
  'use strict';
  var W = 1280, H = 720, HOR = 302;           // horizon line
  var VP = { x: 700, y: 306 };                // convergence point
  function rng(seed) { var s = seed >>> 0; return function () {
    s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
  function rr(c, x, y, w, h, r, fill, stroke, lw) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
  function line(c, x1, y1, x2, y2, col, lw) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.stroke(); }
  function circ(c, x, y, r, fill, stroke, lw) {
    c.beginPath(); c.arc(x, y, r, 0, 6.2832);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
  function txt(c, s, x, y, font, col, align) {
    c.font = font; c.fillStyle = col; c.textAlign = align || 'left';
    c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
  // Long shadow to the right: one light direction for the whole set.
  function shadow(c, x, y, w, len, a) {
    poly(c, [[x, y], [x + w, y], [x + w + len, y + len * 0.16],
      [x + len * 0.7, y + len * 0.16]], 'rgba(74,44,32,' + (a || 0.28) + ')'); }
  function label(c, x, y, main, sub, accent) {
    c.font = 'bold 17px Georgia,serif';
    var w1 = c.measureText(main).width;
    c.font = 'bold 15px Georgia,serif';
    var w2 = sub ? c.measureText(' ' + sub).width : 0;
    var w = w1 + w2 + 28, h = 32;
    x = Math.max(14, Math.min(x, W - w - 14));
    shadow(c, x, y + h - 4, w, 26, 0.22);
    rr(c, x, y, w, h, 9, 'rgba(16,38,52,0.94)', '#e8b64c', 2);
    txt(c, main, x + 14, y + 22, 'bold 17px Georgia,serif', '#fdf3d8');
    if (sub) txt(c, sub, x + 14 + w1 + 6, y + 22,
      'bold 15px Georgia,serif', accent || '#f2c14e');
    return { x: x, y: y, w: w, h: h }; }
  function sky(c, scene) {
    var g = c.createLinearGradient(0, 44, 0, HOR + 40);
    g.addColorStop(0, '#7fb6c9'); g.addColorStop(0.45, '#cfe3d8');
    g.addColorStop(0.8, '#f7dfae'); g.addColorStop(1, '#f3cf96');
    c.fillStyle = g; c.fillRect(0, 44, W, HOR - 44 + 30);
    // low sun, left; rays fan right across the flats
    var sg = c.createRadialGradient(120, 150, 8, 120, 150, 340);
    sg.addColorStop(0, 'rgba(255,246,200,0.95)');
    sg.addColorStop(0.25, 'rgba(255,224,150,0.55)');
    sg.addColorStop(1, 'rgba(255,224,150,0)');
    c.fillStyle = sg; c.fillRect(0, 44, 760, 420);
    circ(c, 120, 150, 34, '#ffdf8a'); circ(c, 120, 150, 34, null, '#e8a83e', 3);
    var R = rng(41);
    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineCap = 'round';
    for (var i = 0; i < 7; i++) {           // hand-drawn cloud strokes
      var cx = 210 + R() * 760, cy = 78 + R() * 110, cw = 60 + R() * 130;
      c.lineWidth = 5 + R() * 6; c.beginPath();
      c.moveTo(cx - cw / 2, cy);
      c.quadraticCurveTo(cx - cw / 6, cy - 16 - R() * 10, cx + cw / 8, cy - 4);
      c.quadraticCurveTo(cx + cw / 3, cy - 14, cx + cw / 2, cy + 2); c.stroke(); }
    c.strokeStyle = 'rgba(38,64,78,0.8)'; c.lineWidth = 2.4;
    for (var b = 0; b < 6; b++) {           // gulls
      var bx = 330 + b * 92 + R() * 30, by = 96 + R() * 70, s = 7 + R() * 5;
      c.beginPath(); c.moveTo(bx - s, by);
      c.quadraticCurveTo(bx - s / 3, by - s * 0.8, bx, by);
      c.quadraticCurveTo(bx + s / 3, by - s * 0.8, bx + s, by); c.stroke(); }
    // distant shore hills, atmospheric (pale blue) — far layer
    poly(c, [[0, HOR], [0, 268], [180, 244], [380, 262], [560, 238],
      [760, 258], [960, 240], [1140, 260], [1280, 246], [1280, HOR]],
      'rgba(110,150,160,0.55)');
    poly(c, [[0, HOR], [0, 286], [240, 268], [520, 284], [820, 266],
      [1080, 282], [1280, 270], [1280, HOR]], 'rgba(96,138,138,0.5)');
    if (scene === 'trophy') bunting(c);
  }
  function bunting(c) {
    var cols = ['#b8412f', '#e8a83e', '#1f7a72', '#fdf3d8', '#31597e'];
    for (var row = 0; row < 2; row++) {
      var y0 = 66 + row * 52;
      c.beginPath(); c.moveTo(-10, y0);
      c.quadraticCurveTo(480, y0 + 64, 1010, y0 + 6);
      c.strokeStyle = 'rgba(60,44,30,0.85)'; c.lineWidth = 2.4; c.stroke();
      for (var i = 0; i < 17; i++) {
        var t = i / 16, x = -10 + t * 1020;
        var y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + 64) +
          t * t * (y0 + 6);
        poly(c, [[x - 13, y], [x + 13, y + 2], [x, y + 34]],
          cols[(i + row * 2) % 5], 'rgba(60,44,30,0.5)', 1.4); } }
  }
  // Continuous salt terrain: perspective pan rows + brine channels.
  // The same system runs behind Mara — no patch, no ellipse.
  function terrain(c, scene) {
    var g = c.createLinearGradient(0, HOR, 0, 636);
    g.addColorStop(0, '#e9d9b4'); g.addColorStop(0.35, '#e3c491');
    g.addColorStop(0.75, '#d9a86f'); g.addColorStop(1, '#c98d55');
    c.fillStyle = g; c.fillRect(0, HOR, W, 636 - HOR);
    var R = rng(97), rows = [302, 322, 348, 382, 426, 482, 552, 636];
    var panCols = ['#efe0ba', '#e8d3a2', '#dfc08a', '#e6cf9e', '#d8b57e'];
    for (var r = 0; r < rows.length - 1; r++) {
      var yT = rows[r], yB = rows[r + 1], n = 5 + r;
      for (var i = 0; i < n; i++) {
        var x0 = (i / n) * W + (R() - 0.5) * 30, x1 = ((i + 1) / n) * W;
        var inset = 3 + r * 1.6;
        poly(c, [[x0 + inset, yT + 2], [x1 - inset, yT + 2],
          [x1 - inset * 0.4, yB - 2], [x0 + inset * 0.4, yB - 2]],
          panCols[(i + r * 2) % 5], 'rgba(146,102,58,0.35)', 1.6); } }
    // brine channels: turquoise ribbons winding to the horizon
    var chans = [[-40, 470, 300, 420, 560, 356, 660, 310],
      [1320, 500, 1020, 440, 830, 368, 735, 312],
      [-40, 610, 260, 560, 470, 470, 620, 360]];
    chans.forEach(function (p, k) {
      c.beginPath(); c.moveTo(p[0], p[1]);
      c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
      c.strokeStyle = k === 2 ? 'rgba(31,122,114,0.5)' : 'rgba(46,150,150,0.62)';
      c.lineWidth = 20 - k * 4; c.lineCap = 'round'; c.stroke();
      c.strokeStyle = 'rgba(220,246,240,0.55)'; c.lineWidth = 4; c.stroke(); });
    // cracked crust + grain, denser in the foreground
    for (var d = 0; d < 900; d++) {
      var gy = HOR + Math.pow(R(), 1.6) * 334, gx = R() * W;
      var s = 1 + (gy - HOR) / 334 * 3.2;
      c.fillStyle = R() > 0.5 ? 'rgba(120,78,40,0.28)' : 'rgba(255,248,225,0.5)';
      c.fillRect(gx, gy, s * 2.2, s); }
    c.strokeStyle = 'rgba(130,86,46,0.4)';
    for (var k2 = 0; k2 < 46; k2++) {
      var kx = R() * W, ky = 380 + R() * 240, kl = 18 + R() * 46;
      c.lineWidth = 1.4; c.beginPath(); c.moveTo(kx, ky);
      c.lineTo(kx + kl * 0.6, ky + kl * 0.14);
      c.lineTo(kx + kl, ky + kl * 0.02); c.stroke(); }
    if (scene === 'climax') {               // tide water creeping in
      var wg = c.createLinearGradient(0, 470, 0, 636);
      wg.addColorStop(0, 'rgba(46,150,150,0)');
      wg.addColorStop(1, 'rgba(31,122,140,0.55)');
      c.fillStyle = wg; c.fillRect(0, 470, W, 166); }
  }
  // ---- the three priced routes, lying on the ground -----------------
  // Each route: foreground mouth -> control points -> VP. Width is a
  // function of depth, so the ribbon narrows as it converges.
  var ROUTES = [
    { id: 'A', name: 'CAUSEWAY', price: '+120', sub: '2.7 km · 14 min · −2 salt',
      badgeSub: '14 min · −2 salt',
      col: '#c98a2e', dark: '#8a5a16', lite: '#eec27a', w0: 126,
      pts: [[492, 648], [530, 520], [600, 420], [664, 348], [700, 308]] },
    { id: 'B', name: 'MUDCUT', price: '+150 −60', sub: 'LETTER WET · 9 min',
      badgeSub: 'LETTER WET · 9 min',
      col: '#b8412f', dark: '#7c2818', lite: '#e08a6a', w0: 118,
      pts: [[716, 648], [762, 530], [788, 438], [756, 356], [714, 310]] },
    { id: 'C', name: 'REED BOAT', price: '+135', sub: '3.1 km · 17 min · −1 salt',
      badgeSub: '17 min · −1 salt',
      col: '#1f7a72', dark: '#0f4d48', lite: '#5fb8ac', w0: 114,
      pts: [[218, 648], [248, 528], [368, 438], [556, 360], [686, 310]] }];
  function routePoint(rt, t) {              // catmull-rom through pts
    var p = rt.pts, n = p.length - 1, f = t * n, i = Math.min(n - 1, f | 0);
    var u = f - i, p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1];
    var p3 = p[Math.min(n, i + 2)];
    function cr(a, b, cc, d) { return 0.5 * ((2 * b) + (-a + cc) * u +
      (2 * a - 5 * b + 4 * cc - d) * u * u +
      (-a + 3 * b - 3 * cc + d) * u * u * u); }
    return { x: cr(p0[0], p1[0], p2[0], p3[0]),
             y: cr(p0[1], p1[1], p2[1], p3[1]) }; }
  function routeWidth(rt, t) { return rt.w0 * Math.pow(1 - t, 1.55) + 13; }
  function drawRoute(c, rt) {
    var N = 42, L = [], Rr = [], i, t, pt, pt2, dx, dy, m, w;
    for (i = 0; i <= N; i++) {
      t = i / N; pt = routePoint(rt, t); pt2 = routePoint(rt, Math.min(1, t + 0.02));
      dx = pt2.x - pt.x; dy = pt2.y - pt.y; m = Math.hypot(dx, dy) || 1;
      w = routeWidth(rt, t) / 2;
      L.push([pt.x - dy / m * w, pt.y + dx / m * w]);
      Rr.push([pt.x + dy / m * w, pt.y - dx / m * w]); }
    // cast shadow first, thrown right by the left sun
    poly(c, L.map(function (p) { return [p[0] + 16, p[1] + 7]; })
      .concat(Rr.slice().reverse().map(function (p) {
        return [p[0] + 16, p[1] + 7]; })), 'rgba(74,44,32,0.25)');
    poly(c, L.concat(Rr.slice().reverse()), rt.col, rt.dark, 3);
    // raised causeway crown / mud sheen / water lane down the middle
    var mid = [];
    for (i = 0; i <= N; i++) { pt = routePoint(rt, i / N); mid.push(pt); }
    c.beginPath(); c.moveTo(mid[0].x, mid[0].y);
    mid.forEach(function (p) { c.lineTo(p.x, p.y); });
    c.strokeStyle = rt.lite; c.lineWidth = 26; c.globalAlpha = 0.35;
    c.lineCap = 'round'; c.stroke(); c.globalAlpha = 1;
    // twin wheel ruts following the ribbon
    [-0.26, 0.26].forEach(function (off) {
      c.beginPath();
      for (i = 0; i <= N; i++) {
        t = i / N; pt = routePoint(rt, t);
        pt2 = routePoint(rt, Math.min(1, t + 0.02));
        dx = pt2.x - pt.x; dy = pt2.y - pt.y; m = Math.hypot(dx, dy) || 1;
        w = routeWidth(rt, t) * off;
        var x = pt.x - dy / m * w, y = pt.y + dx / m * w;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); }
      c.strokeStyle = 'rgba(60,34,20,0.45)'; c.lineWidth = 3; c.stroke(); });
    // chevrons flat ON the road, shrinking with depth, pointing home
    var chev = [];
    [0.06, 0.2, 0.34, 0.48, 0.62, 0.75, 0.87].forEach(function (t) {
      var p = routePoint(rt, t), q = routePoint(rt, Math.min(1, t + 0.03));
      var ang = Math.atan2(q.y - p.y, q.x - p.x);
      var s = 30 * Math.pow(1 - t, 1.2) + 6;   // 36px near -> 6px far
      chev.push(Math.round(s * 2));
      c.save(); c.translate(p.x, p.y); c.rotate(ang); c.scale(1, 0.52);
      c.beginPath(); c.moveTo(-s * 0.5, -s); c.lineTo(s * 0.75, 0);
      c.lineTo(-s * 0.5, s); c.lineTo(-s * 0.05, 0); c.closePath();
      c.fillStyle = 'rgba(253,243,216,0.92)'; c.fill();
      c.strokeStyle = rt.dark; c.lineWidth = 2; c.stroke(); c.restore(); });
    // edge posts with turmeric flags, smaller with depth
    [0.14, 0.42, 0.68, 0.88].forEach(function (t) {
      var p = routePoint(rt, t), w2 = routeWidth(rt, t) / 2;
      var h = 52 * (1 - t) + 12, x = p.x - w2 - 4;
      line(c, x, p.y, x, p.y - h, '#5a3a22', 3.4 * (1 - t) + 1.4);
      poly(c, [[x, p.y - h], [x + h * 0.62, p.y - h + h * 0.16],
        [x, p.y - h + h * 0.34]], '#e8a83e', 'rgba(90,58,34,0.6)', 1.2);
      shadow(c, x - 3, p.y, 6, h * 0.9, 0.3); });
    return { chevrons: chev, wNear: Math.round(routeWidth(rt, 0.04)),
             wFar: Math.round(routeWidth(rt, 0.92)) }; }
  // Price badge pinned INTO the road edge: pin foot touches the ribbon.
  function routeBadge(c, rt, t, bx, by) {
    var p = routePoint(rt, t), w = routeWidth(rt, t) / 2;
    var foot = { x: p.x - w * 0.55, y: p.y };
    shadow(c, bx, by + 52, 184, 30, 0.25);
    line(c, bx + 92, by + 56, foot.x, foot.y, '#3c2a1a', 4);
    circ(c, foot.x, foot.y, 7, '#fdf3d8', rt.dark, 3);
    rr(c, bx, by, 184, 56, 11, rt.col, '#fdf3d8', 3);
    circ(c, bx + 27, by + 28, 17, '#fdf3d8', rt.dark, 2.4);
    txt(c, rt.id, bx + 27, by + 36, 'bold 21px Georgia,serif', rt.dark, 'center');
    txt(c, rt.price, bx + 52, by + 27, 'bold 25px Georgia,serif', '#fff8e6');
    txt(c, rt.badgeSub, bx + 52, by + 48, 'bold 12.5px Georgia,serif', '#fff3d0');
    return { x: bx, y: by, w: 184, h: 56, foot: foot }; }
  // ---- foreground mass: salt mounds + reed walls, both corners ----
  function saltMound(c, cx, baseY, w, h, seed) {
    var R = rng(seed);
    shadow(c, cx - w / 2, baseY - 6, w, h * 1.15, 0.3);
    var pts = [[cx - w / 2, baseY]];
    for (var i = 1; i < 8; i++) {
      var t = i / 8;
      pts.push([cx - w / 2 + t * w,
        baseY - Math.sin(t * Math.PI) * h * (0.82 + R() * 0.3)]); }
    pts.push([cx + w / 2, baseY]);
    poly(c, pts, '#f2e3c0', 'rgba(146,102,58,0.55)', 2.4);
    for (var f = 0; f < 9; f++) {           // facets, lit left / shade right
      var fx = cx - w / 2 + (f / 9) * w, fh = Math.sin((f + 0.5) / 9 * Math.PI) * h;
      poly(c, [[fx, baseY], [fx + w / 18, baseY - fh], [fx + w / 9, baseY]],
        f % 2 ? 'rgba(255,250,232,0.75)' : 'rgba(196,152,96,0.45)'); }
    for (var d = 0; d < 130; d++) {
      var gx = cx + (R() - 0.5) * w * 0.92;
      var gy = baseY - R() * h * 0.8;
      c.fillStyle = R() > 0.5 ? 'rgba(255,255,248,0.8)' : 'rgba(150,104,58,0.4)';
      c.fillRect(gx, gy, 3.4, 2); } }
  function reedWall(c, x0, x1, baseY, hMax, seed, colA, colB) {
    var R = rng(seed);
    for (var x = x0; x < x1; x += 7) {
      var h = hMax * (0.55 + R() * 0.55), lean = 14 + R() * 26; // wind right
      var col = R() > 0.42 ? colA : colB;
      c.beginPath(); c.moveTo(x, baseY);
      c.quadraticCurveTo(x + lean * 0.3, baseY - h * 0.6, x + lean, baseY - h);
      c.strokeStyle = col; c.lineWidth = 3.6 + R() * 2.6; c.lineCap = 'round';
      c.stroke();
      if (R() > 0.55) {                     // seed head
        c.beginPath(); c.moveTo(x + lean, baseY - h);
        c.lineTo(x + lean + 5, baseY - h - 16);
        c.strokeStyle = '#a86f2e'; c.lineWidth = 5; c.stroke(); } } }
  function foregroundMass(c) {
    // left corner: mound + reeds rising past the letter card's shoulder
    saltMound(c, 96, 644, 330, 118, 7);
    saltMound(c, 332, 644, 250, 82, 11);
    reedWall(c, -6, 128, 644, 176, 21, '#2e7d5b', '#57a06a');
    reedWall(c, 150, 300, 644, 96, 23, '#3c8a5f', '#7fae54');
    // right corner: mound + reeds left of the panel, occluding edge
    saltMound(c, 1180, 644, 360, 128, 13);
    saltMound(c, 892, 644, 250, 88, 17);
    reedWall(c, 852, 1018, 644, 168, 29, '#2e7d5b', '#57a06a');
    reedWall(c, 1150, 1290, 644, 190, 31, '#357f57', '#6da85e');
    // geometric share of the two corner masses (mounds+reed walls)
    var area = 330 * 118 * 0.62 + 250 * 82 * 0.62 + 134 * 150 +
      360 * 128 * 0.62 + 250 * 88 * 0.62 + 166 * 140 + 140 * 160;
    return { massPct: Math.round(area / (W * H) * 1000) / 10,
             leftH: 176, rightH: 190 }; }
  // ---- midground houses + destination landmark ----------------------
  function house(c, x, y, w, h, wall, roof) {
    shadow(c, x, y, w, h * 1.1, 0.26);
    c.fillStyle = wall; c.fillRect(x, y - h, w, h);
    c.fillStyle = 'rgba(90,50,30,0.22)'; c.fillRect(x + w * 0.62, y - h, w * 0.38, h);
    poly(c, [[x - w * 0.1, y - h], [x + w / 2, y - h - h * 0.62],
      [x + w * 1.1, y - h]], roof, 'rgba(70,36,22,0.6)', 2);
    poly(c, [[x + w / 2, y - h - h * 0.62], [x + w * 1.1, y - h],
      [x + w * 0.62, y - h]], 'rgba(70,30,18,0.28)');
    c.fillStyle = '#ffe9a8';
    c.fillRect(x + w * 0.16, y - h * 0.68, w * 0.2, h * 0.3);
    c.fillStyle = '#4a3220'; c.fillRect(x + w * 0.58, y - h * 0.52, w * 0.24, h * 0.52);
    c.strokeStyle = 'rgba(90,58,34,0.5)'; c.lineWidth = 1.6;
    c.strokeRect(x + w * 0.16, y - h * 0.68, w * 0.2, h * 0.3); }
  function houses(c) {
    var rows = [
      [36, 362, 74, 48, '#f0dfbc', '#a03c28'], [132, 352, 62, 40, '#e8d3ac', '#8f4a30'],
      [214, 364, 80, 50, '#f4e6c4', '#b8412f'], [884, 356, 66, 44, '#e8d3ac', '#a03c28'],
      [966, 366, 82, 52, '#f0dfbc', '#8f4a30'], [500, 342, 50, 34, '#e2cda2', '#9c4630'],
      [790, 340, 48, 32, '#e2cda2', '#a03c28'], [318, 346, 46, 32, '#e8d3ac', '#8f4a30']];
    rows.forEach(function (r) { house(c, r[0], r[1], r[2], r[3], r[4], r[5]); });
    // washing / flag lines between roofs
    line(c, 120, 306, 320, 322, 'rgba(60,44,30,0.7)', 2);
    ['#b8412f', '#fdf3d8', '#1f7a72', '#e8a83e'].forEach(function (col, i) {
      poly(c, [[150 + i * 46, 310 + i * 3], [182 + i * 46, 313 + i * 3],
        [166 + i * 46, 340 + i * 3]], col, 'rgba(60,44,30,0.4)', 1.2); }); }
  function bellTower(c, scene) {
    var x = 648, base = 348, w = 104, top = 168;
    shadow(c, x, base, w, 150, 0.3);
    c.fillStyle = '#f0dfbc'; c.fillRect(x, top + 44, w, base - top - 44);
    c.fillStyle = 'rgba(120,76,40,0.25)';
    c.fillRect(x + w * 0.64, top + 44, w * 0.36, base - top - 44);
    c.strokeStyle = 'rgba(146,102,58,0.45)'; c.lineWidth = 1.6;
    for (var i = 1; i < 6; i++) {
      line(c, x, top + 44 + i * 24, x + w, top + 44 + i * 24,
        'rgba(146,102,58,0.4)', 1.6); }
    poly(c, [[x - 16, top + 48], [x + w / 2, top - 34], [x + w + 16, top + 48]],
      '#a03c28', 'rgba(70,36,22,0.65)', 2.4);
    poly(c, [[x + w / 2, top - 34], [x + w + 16, top + 48], [x + w * 0.64, top + 48]],
      'rgba(70,30,18,0.3)');
    // arched bell window, bell catching the left sun
    c.beginPath(); c.moveTo(x + 32, top + 108); c.lineTo(x + 32, top + 76);
    c.quadraticCurveTo(x + 52, top + 56, x + 72, top + 76);
    c.lineTo(x + 72, top + 108); c.closePath();
    c.fillStyle = '#33241a'; c.fill();
    poly(c, [[x + 40, top + 104], [x + 46, top + 76], [x + 58, top + 76],
      [x + 64, top + 104]], '#e8a83e', '#8a5a16', 2);
    circ(c, x + 52, top + 108, 5, '#8a5a16');
    c.fillStyle = '#4a3220'; c.fillRect(x + 38, base - 56, 28, 56);
    line(c, x + w / 2, top - 34, x + w / 2, top - 58, '#5a3a22', 3.4);
    poly(c, [[x + w / 2, top - 58], [x + w / 2 + 40, top - 50],
      [x + w / 2, top - 40]], '#e8a83e', 'rgba(90,58,34,0.6)', 1.4); }
  function saltGate(c) {
    var x = 596, base = 372, w = 216, top = 196;
    shadow(c, x, base, w, 170, 0.3);
    [x, x + w - 52].forEach(function (px) {   // two piers
      c.fillStyle = '#e8d3ac'; c.fillRect(px, top + 40, 52, base - top - 40);
      c.fillStyle = 'rgba(120,76,40,0.28)';
      c.fillRect(px + 34, top + 40, 18, base - top - 40);
      poly(c, [[px - 8, top + 44], [px + 26, top + 2], [px + 60, top + 44]],
        '#a03c28', 'rgba(70,36,22,0.6)', 2.2); });
    c.fillStyle = '#f0dfbc'; c.fillRect(x, top + 40, w, 40);
    c.fillStyle = 'rgba(120,76,40,0.22)'; c.fillRect(x + w * 0.66, top + 40, w * 0.34, 40);
    poly(c, [[x - 18, top + 44], [x + w / 2, top - 30], [x + w + 18, top + 44]],
      '#8f3524', 'rgba(70,36,22,0.65)', 2.4);
    rr(c, x + 28, top + 84, w - 56, 46, 10, '#10222b', '#e8b64c', 2.6);
    txt(c, 'SALT GATE', x + w / 2, top + 117, 'bold 30px Georgia,serif',
      '#f2c14e', 'center');
    // hanging toll bell + chain in the arch mouth
    line(c, x + w / 2, top + 130, x + w / 2, top + 152, '#5a3a22', 3);
    poly(c, [[x + w / 2 - 15, top + 176], [x + w / 2 - 8, top + 150],
      [x + w / 2 + 8, top + 150], [x + w / 2 + 15, top + 176]],
      '#e8a83e', '#8a5a16', 2);
    circ(c, x + w / 2, top + 180, 5, '#8a5a16'); }
  function grain(c, seed) {
    var R = rng(seed);
    for (var i = 0; i < 1500; i++) {
      c.fillStyle = R() > 0.5 ? 'rgba(90,58,34,0.10)' : 'rgba(255,250,235,0.12)';
      c.fillRect(R() * W, 44 + R() * 592, 2.2, 1.4); }
    var vg = c.createRadialGradient(640, 340, 420, 640, 340, 880);
    vg.addColorStop(0, 'rgba(60,36,20,0)');
    vg.addColorStop(1, 'rgba(60,36,20,0.20)');
    c.fillStyle = vg; c.fillRect(0, 44, W, 592); }
  window.V339 = { W: W, H: H, HOR: HOR, VP: VP, rng: rng, poly: poly,
    rr: rr, line: line, circ: circ, txt: txt, shadow: shadow, label: label,
    sky: sky, terrain: terrain, ROUTES: ROUTES, routePoint: routePoint,
    routeWidth: routeWidth, drawRoute: drawRoute, routeBadge: routeBadge,
    saltMound: saltMound, reedWall: reedWall, foregroundMass: foregroundMass,
    houses: houses, bellTower: bellTower, saltGate: saltGate, grain: grain };
})();
