/* THE SALT LEDGER v3.2 — saturated sculpted terrain for the cover.
   One sun, low on the LEFT: every pan and mound carries a bright lit
   facet on its left face and a deep saturated shadow facet on its
   right, with a long cast shadow falling right. Three depth layers:
   hazy violet-teal far mounds, saturated mid pans, dark near ridges.
   Palette is deliberately jewel-bright (turquoise, salt pink, ochre,
   brick) so the land itself, not the HUD, carries the frame. */
(function () {
  'use strict';
  var G = window.SL3;

  /* A raised salt pan: shadow facet to the right, lit top, ridge
     highlight on the sun side, hand speckles and crack seams. */
  function pan(c, pts, lit, shadow, seed) {
    var r = G.rng(seed), i;
    G.poly(c, pts.map(function (p) { return [p[0] + 16, p[1] + 12]; }), shadow);
    G.poly(c, pts, lit, 'rgba(70,32,28,0.55)', 2);
    /* inner contour, uneven, following the pan shape */
    var cx = 0, cy = 0;
    pts.forEach(function (p) { cx += p[0]; cy += p[1]; });
    cx /= pts.length; cy /= pts.length;
    c.save();
    c.strokeStyle = 'rgba(255,246,220,0.5)'; c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath();
    pts.forEach(function (p, j) {
      var x = cx + (p[0] - cx) * 0.72 + (r() - 0.5) * 8;
      var y = cy + (p[1] - cy) * 0.66 + (r() - 0.5) * 6;
      j ? c.lineTo(x, y) : c.moveTo(x, y);
    });
    c.closePath(); c.stroke();
    /* ridge light on the left/top edges (sun side) */
    c.strokeStyle = 'rgba(255,250,225,0.95)'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(pts[3][0], pts[3][1]);
    c.lineTo(pts[0][0], pts[0][1]); c.lineTo(pts[1][0], pts[1][1]); c.stroke();
    /* salt speckle + grass dots, denser toward the viewer */
    for (i = 0; i < 46; i++) {
      var t = r(), u = r();
      var x2 = pts[0][0] + (pts[1][0] - pts[0][0]) * t + (pts[3][0] - pts[0][0]) * u * 0.4;
      var y2 = pts[0][1] + (pts[3][1] - pts[0][1]) * u;
      c.fillStyle = r() > 0.45 ? 'rgba(255,252,240,0.75)' : 'rgba(46,70,40,0.55)';
      c.fillRect(x2, y2, 2.6, 1.5);
    }
    c.restore();
  }

  /* A sculpted mound: lit left slope, shadow right slope, crest line,
     contour strokes wrapping the volume. */
  function mound(c, peak, left, right, base, lit, shadow, seed) {
    var r = G.rng(seed), i;
    G.poly(c, [[peak[0], peak[1]], [right, base], [peak[0] + 26, base]], shadow);
    G.poly(c, [[left, base], [peak[0], peak[1]], [peak[0] + 26, base]], lit);
    c.save(); c.lineCap = 'round';
    c.strokeStyle = 'rgba(255,248,220,0.9)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(left, base);
    c.quadraticCurveTo((left + peak[0]) / 2, (base + peak[1]) / 2 - 14, peak[0], peak[1]);
    c.stroke();
    for (i = 1; i <= 3; i++) {
      var t = i / 4;
      c.strokeStyle = 'rgba(60,30,34,' + (0.16 + t * 0.14) + ')';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(left + (peak[0] - left) * t * 0.7, base - (base - peak[1]) * t * 0.55);
      c.quadraticCurveTo(peak[0] + 10, base - (base - peak[1]) * t * 0.8,
                         right - (right - peak[0]) * t * 0.55,
                         base - (base - peak[1]) * t * 0.5);
      c.stroke();
    }
    for (i = 0; i < 60; i++) {
      var x = left + r() * (right - left);
      var y = peak[1] + 18 + r() * (base - peak[1] - 24);
      c.fillStyle = r() > 0.5 ? 'rgba(255,250,235,0.6)' : 'rgba(50,74,42,0.5)';
      c.fillRect(x, y, 2.4, 1.4);
    }
    c.restore();
  }

  G.v32Terrain = function (c) {
    /* base: saturated ochre falling to brick at the viewer */
    var g = c.createLinearGradient(0, G.HOR, 0, G.FOOT);
    g.addColorStop(0, '#e8a13c');
    g.addColorStop(0.45, '#dd7f2e');
    g.addColorStop(1, '#b84a2a');
    c.fillStyle = g; c.fillRect(0, G.HOR, 1280, G.FOOT - G.HOR);

    /* FAR layer: violet-teal mounds in haze, still saturated */
    mound(c, [150, 252], -60, 380, 348, '#7e6bb8', '#4c3f8f', 101);
    mound(c, [520, 240], 300, 760, 340, '#2e8fa3', '#175d78', 102);
    mound(c, [920, 248], 700, 1180, 346, '#c65b8f', '#7e3568', 103);
    mound(c, [1210, 258], 1020, 1400, 350, '#3d9db0', '#1c6076', 104);
    /* haze veil only over the far layer (atmospheric perspective) */
    var hz = c.createLinearGradient(0, 240, 0, 356);
    hz.addColorStop(0, 'rgba(190,215,235,0.34)');
    hz.addColorStop(1, 'rgba(190,215,235,0)');
    c.fillStyle = hz; c.fillRect(0, 240, 1280, 116);
  };
})();

/* Mid + near pans (second half): jewel patchwork with volume. */
(function () {
  'use strict';
  var G = window.SL3;
  function pan(c, pts, lit, shadow, seed) {
    var r = G.rng(seed), i;
    G.poly(c, pts.map(function (p) { return [p[0] + 18, p[1] + 13]; }), shadow);
    G.poly(c, pts, lit, 'rgba(64,28,26,0.6)', 2.2);
    var cx = 0, cy = 0;
    pts.forEach(function (p) { cx += p[0]; cy += p[1]; });
    cx /= pts.length; cy /= pts.length;
    c.save(); c.lineCap = 'round';
    c.strokeStyle = 'rgba(255,246,220,0.55)'; c.lineWidth = 2.2;
    c.beginPath();
    pts.forEach(function (p, j) {
      var x = cx + (p[0] - cx) * 0.7 + (r() - 0.5) * 10;
      var y = cy + (p[1] - cy) * 0.64 + (r() - 0.5) * 7;
      j ? c.lineTo(x, y) : c.moveTo(x, y);
    });
    c.closePath(); c.stroke();
    c.strokeStyle = 'rgba(255,250,225,0.95)'; c.lineWidth = 3.8;
    c.beginPath(); c.moveTo(pts[3][0], pts[3][1]);
    c.lineTo(pts[0][0], pts[0][1]); c.lineTo(pts[1][0], pts[1][1]); c.stroke();
    /* crack seams */
    c.strokeStyle = 'rgba(52,26,30,0.5)'; c.lineWidth = 1.6;
    for (i = 0; i < 4; i++) {
      var x0 = cx + (r() - 0.5) * 90, y0 = cy + (r() - 0.5) * 34;
      c.beginPath(); c.moveTo(x0, y0);
      c.lineTo(x0 + (r() - 0.5) * 80, y0 + 12 + r() * 22); c.stroke();
    }
    for (i = 0; i < 70; i++) {
      var t = r(), u = r();
      var x2 = pts[0][0] + (pts[1][0] - pts[0][0]) * t + (pts[3][0] - pts[0][0]) * u * 0.45;
      var y2 = pts[0][1] + (pts[3][1] - pts[0][1]) * u;
      c.fillStyle = r() > 0.42 ? 'rgba(255,252,240,0.8)' : 'rgba(40,66,36,0.6)';
      c.fillRect(x2, y2, 3, 1.7);
    }
    c.restore();
  }

  G.v32Pans = function (c) {
    /* MID row — behind the landmarks, saturated teal/pink/ochre */
    pan(c, [[-30, 338], [240, 326], [300, 408], [-40, 430]], '#e83e7c', '#9c2f5c', 201);
    pan(c, [[240, 326], [520, 318], [560, 402], [300, 408]], '#0499a8', '#076b7d', 202);
    pan(c, [[520, 318], [800, 326], [840, 410], [560, 402]], '#ee8f0a', '#b45f10', 203);
    pan(c, [[800, 326], [1080, 336], [1120, 420], [840, 410]], '#d63c26', '#8f2a24', 204);
    pan(c, [[1080, 336], [1320, 344], [1340, 430], [1120, 420]], '#0a9683', '#0b645f', 205);
    /* NEAR row — biggest facets, deepest shadow sides */
    pan(c, [[-50, 430], [300, 408], [360, 528], [-60, 560]], '#e86a12', '#9c4416', 206);
    pan(c, [[300, 408], [560, 402], [610, 522], [360, 528]], '#dd3568', '#93294f', 207);
    pan(c, [[560, 402], [840, 410], [890, 530], [610, 522]], '#07889b', '#075a6e', 208);
    pan(c, [[840, 410], [1120, 420], [1160, 540], [890, 530]], '#ef9c08', '#b06a0d', 209);
    pan(c, [[1120, 420], [1340, 430], [1360, 550], [1160, 540]], '#c23a58', '#7e2a44', 210);
    /* sculpted facet mounds rising off the near pans */
    [[70, 512, 205, 408, 360, 512, '#f08a1d', '#a34d12'],
     [400, 518, 520, 420, 640, 518, '#e84f7e', '#93305a'],
     [700, 522, 800, 428, 920, 522, '#0d9aa8', '#07606e']].forEach(function (m) {
      G.poly(c, [[m[2], m[3]], [m[4], m[5]], [m[2] + 22, m[5]]], m[7]);
      G.poly(c, [[m[0], m[1]], [m[2], m[3]], [m[2] + 22, m[5]]], m[6]);
      c.save(); c.strokeStyle = 'rgba(255,248,220,0.85)'; c.lineWidth = 3;
      c.lineCap = 'round'; c.beginPath(); c.moveTo(m[0], m[1]);
      c.quadraticCurveTo((m[0] + m[2]) / 2, (m[1] + m[3]) / 2 - 12, m[2], m[3]);
      c.stroke(); c.restore();
    });
    /* cast shadows of the near ridges, long to the right */
    c.save(); c.globalAlpha = 0.2; c.fillStyle = '#4a1e2e';
    [[360, 528], [610, 522], [890, 530]].forEach(function (p) {
      c.beginPath();
      c.ellipse(p[0] + 90, p[1] + 16, 120, 15, 0.05, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  };
})();
