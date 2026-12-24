/* THE SALT LEDGER v3.3 — seamless sculpted salt hills.
   One dawn world for all four frames: continuous crest curves,
   blended colour washes (no cell outlines, no patchwork grid),
   one light from the upper left so every shadow falls right,
   three depth layers with atmospheric perspective, hand grain. */
(function () {
  'use strict';
  var G = window.SL3;

  function seeded(seed) {
    var a = seed >>> 0 || 1;
    return function () {
      a = (a * 1664525 + 1013904223) >>> 0;
      return a / 4294967296;
    };
  }

  /* A soft colour wash: radial gradient, fully blended edges. */
  function wash(c, x, y, rx, ry, col, alpha) {
    var g = c.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y); c.scale(1, ry / rx); c.translate(-x, -y);
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y, rx, 0, 6.284); c.fill();
    c.restore();
  }

  /* One continuous hill band: crest is a smooth wave, the body is a
     vertical gradient, the lee side gets a soft shadow wash that
     follows the same crest curve. No stroke around the band. */
  function hillBand(c, seed, crestY, amp, cols, shadowCol, phase) {
    var r = seeded(seed), pts = [], x, y, i;
    for (x = -60; x <= 1340; x += 70) {
      y = crestY + Math.sin((x + phase) / 210) * amp
        + Math.sin((x + phase * 2) / 97) * amp * 0.35
        + (r() - 0.5) * amp * 0.5;
      pts.push([x, y]);
    }
    var g = c.createLinearGradient(0, crestY - amp, 0, 660);
    g.addColorStop(0, cols[0]); g.addColorStop(0.55, cols[1]);
    g.addColorStop(1, cols[2]);
    c.fillStyle = g;
    c.beginPath(); c.moveTo(-60, 660);
    c.lineTo(pts[0][0], pts[0][1]);
    for (i = 1; i < pts.length - 1; i++) {
      var mx = (pts[i][0] + pts[i + 1][0]) / 2;
      var my = (pts[i][1] + pts[i + 1][1]) / 2;
      c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    c.lineTo(1340, pts[pts.length - 1][1]); c.lineTo(1340, 660);
    c.closePath(); c.fill();
    /* lee shadow: same crest, pushed right and down, blurred soft */
    c.save();
    c.globalAlpha = 0.17; c.fillStyle = shadowCol;
    c.shadowColor = shadowCol; c.shadowBlur = 34;
    c.beginPath();
    c.moveTo(pts[0][0] + 46, pts[0][1] + 30);
    for (i = 1; i < pts.length - 1; i++) {
      var sx = (pts[i][0] + pts[i + 1][0]) / 2 + 46;
      var sy = (pts[i][1] + pts[i + 1][1]) / 2 + 30;
      c.quadraticCurveTo(pts[i][0] + 46, pts[i][1] + 30, sx, sy);
    }
    for (i = pts.length - 1; i >= 0; i--) {
      c.lineTo(pts[i][0] + 150, pts[i][1] + 96);
    }
    c.closePath(); c.fill();
    c.restore();
    /* sunlit crest line, broken and hand-drawn */
    c.save();
    c.strokeStyle = 'rgba(255,246,214,0.85)'; c.lineWidth = 3.2;
    c.lineCap = 'round'; c.shadowColor = 'rgba(255,240,200,0.9)';
    c.shadowBlur = 7;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (i = 1; i < pts.length - 1; i++) {
      var cx = (pts[i][0] + pts[i + 1][0]) / 2;
      var cy = (pts[i][1] + pts[i + 1][1]) / 2;
      c.quadraticCurveTo(pts[i][0], pts[i][1], cx, cy);
    }
    c.stroke(); c.restore();
    return pts;
  }

  /* Hand grain: uneven speckles and short salt strokes, denser near. */
  function grainField(c, seed, y0, y1, n, cols) {
    var r = seeded(seed), i, x, y, s;
    c.save(); c.lineCap = 'round';
    for (i = 0; i < n; i++) {
      x = r() * 1280; y = y0 + Math.pow(r(), 0.72) * (y1 - y0);
      s = 1 + (y - y0) / (y1 - y0) * 3.4;
      c.globalAlpha = 0.09 + r() * 0.2;
      c.strokeStyle = cols[(r() * cols.length) | 0];
      c.lineWidth = 1 + r() * 1.6;
      c.beginPath(); c.moveTo(x, y);
      c.lineTo(x + s * (2 + r() * 4), y + (r() - 0.5) * s * 1.6);
      c.stroke();
      if (r() < 0.4) {
        c.fillStyle = c.strokeStyle;
        c.beginPath(); c.arc(x + s * 3, y + s, s * 0.55, 0, 6.284); c.fill();
      }
    }
    c.restore();
  }

  /* The shared world ground (climax / gate / trophy): far hills pale
     blue-pink, mid hills saturated rose and ochre, near ground deep
     teal and warm salt. Same palette and light as the cover. */
  function saltWorld(c, seed, flood) {
    var s = seed || 11;
    /* far layer — atmospheric, pale blue over pink */
    hillBand(c, s + 1, 262, 20,
      ['#6fa8c8', '#d97e96', '#e06a6a'], '#7a7fae', 40);
    wash(c, 250, 322, 330, 92, '#e05a76', 0.66);
    wash(c, 980, 312, 360, 96, '#3f8fb0', 0.6);
    /* mid layer — saturated rose mud and ochre salt */
    hillBand(c, s + 2, 322, 26,
      ['#f05a2e', '#e0384e', '#c02a48'], '#6e2a44', 190);
    wash(c, 170, 405, 350, 112, '#e88a0f', 0.62);
    wash(c, 760, 398, 390, 118, '#e83a5e', 0.58);
    wash(c, 1160, 430, 300, 104, '#06909e', 0.58);
    /* near layer — deep teal pan against warm ochre salt */
    hillBand(c, s + 3, 448, 30,
      ['#0aa0b4', '#07808e', '#056878'], '#083f52', 330);
    wash(c, 240, 560, 400, 126, '#e89a1f', 0.3);
    wash(c, 920, 575, 430, 130, '#e07e1e', 0.3);
    wash(c, 620, 635, 500, 116, '#06909e', 0.5);
    if (flood) {
      wash(c, 420, flood + 120, 560, 150, '#0a6d84', 0.55);
      wash(c, 980, flood + 170, 480, 140, '#0e7d8c', 0.5);
    }
    grainField(c, s + 4, 300, 646, 900,
      ['#fff3d6', '#7a2e44', '#0a5a6b', '#8a4a1e']);
    /* final saturated glaze so the hills hold colour in JPEG */
    wash(c, 640, 398, 720, 152, '#e0384e', 0.2);
    wash(c, 640, 582, 740, 142, '#07808e', 0.2);
    wash(c, 150, 470, 330, 140, '#e88a0f', 0.18);
    /* long cast shadows from the one upper-left sun */
    c.save(); c.globalAlpha = 0.11; c.fillStyle = '#4a2440';
    c.shadowColor = '#4a2440'; c.shadowBlur = 26;
    var r = seeded(s + 5), i;
    for (i = 0; i < 7; i++) {
      var x = 60 + r() * 1080, y = 400 + r() * 220;
      c.beginPath();
      c.ellipse(x + 70, y + 14, 110 + r() * 90, 13 + r() * 9, 0.1, 0, 6.284);
      c.fill();
    }
    c.restore();
  }

  G.ground = function (c, seed, flood) { saltWorld(c, seed, flood); };
  /* Cover terrain: the same seamless world, cover seed. */
  G.v32Terrain = function (c) { saltWorld(c, 41, 0); };
  /* Pans are now blended washes inside the hills — no hard cells. */
  G.v32Pans = function (c) {
    wash(c, 210, 392, 250, 74, '#06909e', 0.3);
    wash(c, 700, 380, 280, 80, '#f0a81e', 0.28);
    wash(c, 1080, 410, 240, 78, '#e83a5e', 0.3);
    grainField(c, 97, 330, 560, 320, ['#fff3d6', '#0a5a6b', '#7a2e44']);
  };
  G.v33SaltWorld = saltWorld;
})();
