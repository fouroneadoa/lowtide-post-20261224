/* THE SALT LEDGER v3.33 — world layer, written fresh from spec.
   Lever B: salt mass with NO repeated stamp pattern. Every pile is
   an asymmetric faceted solid (off-centre apex, 3-5 tone facets,
   rake marks, scoop notch, long right shadow); every sack varies
   silhouette / tone / fold / patch by its own seed. No "S" stamps
   anywhere — one wooden SALT plaque per frame, drawn by scenes.
   Light: one low sun on the LEFT, all shadows fall RIGHT.
   Sky: long streak clouds 190-620px, soft edges, layered tones. */
(function () {
  'use strict';
  var G = window.SL3;
  var V = G.v333 = G.v333 || {};
  function grad(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  V.grad = grad;
  /* Long streak clouds: horizontal ribbons, seeded length/tone/alpha,
     soft tapered ends (stacked translucent strokes), warm lit underside
     on the left half, cool shade right. Never discs. */
  V.streakSky = function (c, seed, warm) {
    var g = grad(c, 0, G.HUD, 1280, G.HOR, [
      [0, warm ? '#ffd98a' : '#ffe0a0'], [0.3, '#c4e2e6'],
      [0.68, '#8fc3dd'], [1, '#cfdde6']]);
    c.fillStyle = g; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    var sg = c.createRadialGradient(150, 140, 8, 150, 140, 250);
    sg.addColorStop(0, 'rgba(255,238,175,0.98)');
    sg.addColorStop(0.2, 'rgba(255,206,110,0.55)');
    sg.addColorStop(1, 'rgba(255,206,110,0)');
    c.fillStyle = sg; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    c.fillStyle = '#ffdf8e';
    c.beginPath(); c.arc(150, 140, 33, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(242,160,60,0.7)'; c.lineWidth = 3; c.stroke();
    var r = G.rng(seed), i, k;
    for (i = 0; i < 15; i++) {
      var len = 190 + r() * 430;               /* 190..620 px */
      var x = -40 + r() * (1280 - len * 0.55);
      var y = 62 + r() * 150;
      var th = 5 + r() * 11;
      var alpha = 0.16 + r() * 0.34;
      var tone = r();
      var col = tone < 0.4 ? '255,250,238' : tone < 0.75 ? '255,232,200' : '214,232,242';
      c.save(); c.lineCap = 'round';
      for (k = 0; k < 5; k++) {
        var f = k / 4, inset = f * len * 0.16;
        c.strokeStyle = 'rgba(' + col + ',' + (alpha * (1 - f * 0.55)) + ')';
        c.lineWidth = th * (1 - f * 0.62);
        c.beginPath();
        c.moveTo(x + inset, y + (r() - 0.5) * 3);
        c.quadraticCurveTo(x + len / 2, y - th * 0.55 - r() * 4, x + len - inset, y + (r() - 0.5) * 3);
        c.stroke();
      }
      c.strokeStyle = 'rgba(255,196,120,' + (alpha * 0.8) + ')';
      c.lineWidth = th * 0.5;
      c.beginPath(); c.moveTo(x + len * 0.06, y + th * 0.55);
      c.quadraticCurveTo(x + len * 0.22, y + th * 0.2, x + len * 0.4, y + th * 0.5);
      c.stroke();
      c.restore();
    }
    var ridge = [[0, 240], [140, 206], [270, 234], [400, 198], [530, 230],
                 [665, 204], [795, 232], [910, 210], [1035, 236], [1155, 216], [1280, 240]];
    c.beginPath(); c.moveTo(0, G.HOR);
    ridge.forEach(function (p) { c.lineTo(p[0], p[1]); });
    c.lineTo(1280, G.HOR); c.closePath();
    c.fillStyle = grad(c, 0, 192, 0, G.HOR,
      [[0, 'rgba(120,140,192,0.72)'], [1, 'rgba(196,184,208,0.5)']]);
    c.fill();
    c.strokeStyle = 'rgba(255,240,210,0.6)'; c.lineWidth = 2;
    c.beginPath();
    ridge.forEach(function (p, j) { j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.stroke();
    c.fillStyle = grad(c, 0, 236, 0, G.HOR + 26,
      [[0, 'rgba(255,240,210,0)'], [0.6, 'rgba(255,240,210,0.34)'], [1, 'rgba(255,240,210,0)']]);
    c.fillRect(0, 236, 1280, G.HOR - 210);
    c.strokeStyle = 'rgba(23,48,58,0.72)'; c.lineWidth = 2.2; c.lineCap = 'round';
    for (i = 0; i < 7; i++) {
      var gx = 320 + r() * 700, gy = 80 + r() * 76, s = 6 + r() * 7;
      c.beginPath();
      c.moveTo(gx - s, gy); c.quadraticCurveTo(gx - s / 2, gy - s * 0.7, gx, gy);
      c.quadraticCurveTo(gx + s / 2, gy - s * 0.7, gx + s, gy); c.stroke();
    }
  };
  var PILE_TONES = [
    ['#fff8e2', '#f2d8a8', '#dda96e', '#b57e4c'],
    ['#fdf3da', '#ecc794', '#d29a5e', '#a06a3e'],
    ['#fffaf0', '#f4dcb0', '#e0b47a', '#ba8a54'],
    ['#fbeed2', '#e8c48c', '#c89154', '#96683a']
  ];
  V.pile = function (c, x, base, w, h, seed) {
    var r = G.rng(seed);
    var tones = PILE_TONES[(r() * PILE_TONES.length) | 0];
    var apexX = x + w * (0.30 + r() * 0.34);       /* off-centre apex */
    var apexY = base - h * (0.86 + r() * 0.22);
    var n = 5 + ((r() * 3) | 0);                    /* 5..7 rim points */
    var rim = [], i, t;
    for (i = 0; i <= n; i++) {
      t = i / n;
      var rx = x + w * t;
      var ry = base - Math.sin(t * Math.PI) * h * (0.24 + r() * 0.3) - r() * h * 0.06;
      if (i === 0 || i === n) ry = base - r() * 3;
      rim.push([rx, ry]);
    }
    G.shadow(c, x + w * 0.18, base + 2, w * (1.15 + r() * 0.5), h * 0.30, 0.30);
    for (i = 0; i < n; i++) {
      var mid = (rim[i][0] + rim[i + 1][0]) / 2;
      var facing = (mid - apexX) / (w / 2);          /* -1 lit .. +1 shade */
      var ti = facing < -0.45 ? 0 : facing < 0.05 ? 1 : facing < 0.55 ? 2 : 3;
      if (r() > 0.78) ti = Math.max(0, Math.min(3, ti + (r() > 0.5 ? 1 : -1)));
      G.poly(c, [[apexX, apexY], rim[i], rim[i + 1]], tones[ti],
             'rgba(122,76,40,0.6)', 1.5);
    }
    c.strokeStyle = 'rgba(255,255,248,0.9)'; c.lineWidth = Math.max(1.4, h * 0.045);
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(rim[0][0] + 2, rim[0][1] - 2);
    c.quadraticCurveTo(x + w * 0.2, base - h * 0.62, apexX, apexY); c.stroke();
    c.strokeStyle = 'rgba(166,112,66,0.5)';
    var marks = 3 + ((r() * 4) | 0);
    for (i = 0; i < marks; i++) {
      var mx = x + w * (0.14 + r() * 0.55);
      var my = base - h * (0.16 + r() * 0.5);
      var ml = w * (0.1 + r() * 0.16);
      c.lineWidth = Math.max(1, h * 0.03);
      c.beginPath(); c.moveTo(mx, my);
      c.quadraticCurveTo(mx + ml * 0.5, my - h * 0.07, mx + ml, my + (r() - 0.5) * 4);
      c.stroke();
    }
    if (r() > 0.4) {
      var nx = x + w * (0.68 + r() * 0.16), ny = base - h * (0.2 + r() * 0.25);
      c.fillStyle = 'rgba(160,104,60,0.45)';
      c.beginPath(); c.ellipse(nx, ny, w * 0.09, h * 0.13, 0.5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(255,248,226,0.8)'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(nx - 2, ny - 2, w * 0.09, h * 0.13, 0.5, Math.PI * 0.9, Math.PI * 1.7); c.stroke();
    }
    c.fillStyle = 'rgba(255,255,252,0.85)';
    for (i = 0; i < 14; i++) {
      var sx = x + w * r() * 0.6, sy = base - h * r() * 0.75;
      c.fillRect(sx, sy, 2.2, 1.2);
    }
  };
  var SACK_TONES = [
    ['#f3e2bc', '#e2c491', '#b98d5c'], ['#ecd9b2', '#d8b57e', '#a87c50'],
    ['#f7ead0', '#e8cc9c', '#c49a68'], ['#e6d0a4', '#cfae78', '#9c7448'],
    ['#f0deb8', '#dcbc88', '#b08858']
  ];
  V.sack = function (c, x, base, w, h, seed) {
    var r = G.rng(seed);
    var tones = SACK_TONES[(r() * SACK_TONES.length) | 0];
    var lean = (r() - 0.5) * w * 0.16;
    var belly = 0.86 + r() * 0.3;                    /* width swell */
    var neckW = w * (0.3 + r() * 0.22);
    var topY = base - h;
    G.shadow(c, x - w * 0.1, base + 2, w * (1.2 + r() * 0.5), h * 0.2, 0.3);
    var body = function () {
      c.beginPath();
      c.moveTo(x - w * 0.42, base);
      c.bezierCurveTo(x - w * belly * 0.62, base - h * 0.34,
                      x - w * belly * 0.5 + lean * 0.4, base - h * 0.72,
                      x - neckW / 2 + lean, topY + h * 0.1);
      c.quadraticCurveTo(x + lean, topY - h * 0.04, x + neckW / 2 + lean, topY + h * 0.1);
      c.bezierCurveTo(x + w * belly * 0.52 + lean * 0.4, base - h * 0.7,
                      x + w * belly * 0.6, base - h * 0.32,
                      x + w * 0.42, base);
      c.quadraticCurveTo(x, base + h * 0.05, x - w * 0.42, base);
      c.closePath();
    };
    body();
    c.fillStyle = grad(c, x - w / 2, 0, x + w / 2, 0,
      [[0, tones[0]], [0.52, tones[1]], [1, tones[2]]]);
    c.fill();
    c.strokeStyle = 'rgba(92,56,28,0.85)'; c.lineWidth = Math.max(1.6, w * 0.03); c.stroke();
    c.save(); body(); c.clip();
    var folds = 2 + ((r() * 3) | 0), i;
    for (i = 0; i < folds; i++) {
      var fx = x - w * 0.3 + (w * 0.6) * (folds === 1 ? 0.5 : i / (folds - 1)) + (r() - 0.5) * 8;
      var sway = (r() - 0.5) * w * 0.2;
      c.strokeStyle = 'rgba(120,78,42,0.5)'; c.lineWidth = Math.max(1.2, w * 0.03);
      c.beginPath(); c.moveTo(fx + lean * 0.6, topY + h * 0.16);
      c.quadraticCurveTo(fx + sway, base - h * 0.45, fx + sway * 0.4, base - 3); c.stroke();
      c.strokeStyle = 'rgba(255,250,230,0.55)'; c.lineWidth = Math.max(1, w * 0.02);
      c.beginPath(); c.moveTo(fx + lean * 0.6 - 3, topY + h * 0.16);
      c.quadraticCurveTo(fx + sway - 3, base - h * 0.45, fx + sway * 0.4 - 3, base - 3); c.stroke();
    }
    c.strokeStyle = 'rgba(120,78,42,0.4)'; c.lineWidth = Math.max(1, w * 0.024);
    c.beginPath(); c.moveTo(x - w * 0.44, base - h * (0.3 + r() * 0.14));
    c.quadraticCurveTo(x, base - h * (0.22 + r() * 0.1), x + w * 0.44, base - h * (0.32 + r() * 0.12));
    c.stroke();
    if (r() > 0.45) {
      var pw = w * (0.26 + r() * 0.16), ph = h * (0.2 + r() * 0.14);
      var px = x + (r() - 0.5) * w * 0.4, py = base - h * (0.34 + r() * 0.3);
      c.save(); c.translate(px, py); c.rotate((r() - 0.5) * 0.5);
      c.fillStyle = ['#c96f4a', '#7d9b8a', '#b08a4f', '#9a6a7a'][(r() * 4) | 0];
      c.globalAlpha = 0.85; c.fillRect(-pw / 2, -ph / 2, pw, ph); c.globalAlpha = 1;
      c.strokeStyle = 'rgba(70,44,26,0.8)'; c.lineWidth = 1.2;
      c.setLineDash([3.4, 2.6]); c.strokeRect(-pw / 2 + 2, -ph / 2 + 2, pw - 4, ph - 4);
      c.setLineDash([]); c.restore();
    }
    c.fillStyle = 'rgba(255,248,226,0.75)';
    c.beginPath(); c.ellipse(x + w * 0.3, base + 1, w * 0.34, h * 0.05, 0, 0, Math.PI * 2); c.fill();
    c.restore();
    c.fillStyle = tones[1];
    c.beginPath();
    c.moveTo(x - neckW / 2 + lean, topY + h * 0.12);
    c.quadraticCurveTo(x - neckW * 0.7 + lean, topY - h * 0.1, x + lean + (r() - 0.5) * 8, topY - h * (0.1 + r() * 0.08));
    c.quadraticCurveTo(x + neckW * 0.72 + lean, topY - h * 0.08, x + neckW / 2 + lean, topY + h * 0.12);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,72,40,0.6)'; c.lineWidth = 1.3; c.stroke();
    c.strokeStyle = '#7a4c26'; c.lineWidth = Math.max(1.6, w * 0.04);
    c.beginPath(); c.moveTo(x - neckW / 2 + lean - 1, topY + h * 0.1);
    c.quadraticCurveTo(x + lean, topY + h * 0.16, x + neckW / 2 + lean + 1, topY + h * 0.1); c.stroke();
    c.beginPath(); c.moveTo(x + neckW / 2 + lean, topY + h * 0.1);
    c.quadraticCurveTo(x + neckW * 0.9 + lean, topY + h * 0.22, x + neckW * 0.7 + lean, topY + h * (0.3 + r() * 0.12));
    c.stroke();
  };
})();
(function () {
  'use strict';
  var G = window.SL3, V = G.v333;
  /* Dense mass on BOTH road sides, foreground to horizon.
     keepOut: array of [x,y,w,h] rects (figures/panel/card/labels)
     that mass must not enter. Returns count drawn (for audit). */
  V.saltMass = function (c, seed, keepOut) {
    var r = G.rng(seed), drawn = 0;
    function blocked(x, y, w, h) {
      return keepOut.some(function (k) {
        return x < k[0] + k[2] && x + w > k[0] && y - h < k[1] + k[3] && y > k[1];
      });
    }
    var rows = [[332, 0.42, 18], [376, 0.56, 17], [434, 0.74, 16],
                [506, 0.98, 14], [584, 1.28, 12], [646, 1.6, 10]];
    rows.forEach(function (row, ri) {
      var baseY = row[0], s = row[1], count = row[2];
      for (var i = 0; i < count; i++) {
        var t = count === 1 ? 0.5 : i / (count - 1);
        var x = -30 + t * 1300 + (r() - 0.5) * 56;
        var y = baseY + (r() - 0.5) * 22;
        var kind = r();
        var sd = seed * 1000 + ri * 131 + i * 17 + ((r() * 90) | 0);
        if (kind < 0.52) {
          var w = (86 + r() * 74) * s, h = (40 + r() * 34) * s;
          if (blocked(x, y, w, h)) continue;
          V.pile(c, x, y, w, h, sd); drawn++;
        } else {
          var sw = (44 + r() * 30) * s, sh = (58 + r() * 40) * s;
          if (blocked(x, y, sw, sh)) continue;
          V.sack(c, x + sw / 2, y, sw, sh, sd); drawn++;
          if (r() > 0.55 && !blocked(x + sw * 0.8, y + 4, sw * 0.8, sh * 0.8)) {
            V.sack(c, x + sw * 1.15, y + 5, sw * 0.8, sh * (0.72 + r() * 0.2), sd + 7);
            drawn++;
          }
        }
      }
    });
    return drawn;
  };
  /* The one wooden SALT plaque per frame. Caller keeps it >=15px
     from the LETTER card. */
  V.saltPlaque = function (c, x, y) {
    c.save();
    c.shadowColor = 'rgba(60,30,20,0.4)'; c.shadowBlur = 6; c.shadowOffsetY = 3;
    G.rr(c, x, y, 98, 32, 5);
    c.fillStyle = V.grad(c, x, y, x + 98, y, [[0, '#a9743f'], [0.55, '#8a5a30'], [1, '#6d4423']]);
    c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#4e3018'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(255,230,180,0.5)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x + 6, y + 8); c.lineTo(x + 92, y + 6);
    c.moveTo(x + 6, y + 25); c.lineTo(x + 92, y + 27); c.stroke();
    G.text(c, 'SALT', x + 49, y + 17, 19, '#fff3d6', 'center', 800);
    c.restore();
  };
  V.roads = function (c, flood) {
    G.ribbon(c, [430, 648], [300, 500], [470, 318], 150, 26, '#2b8a94', 'rgba(255,244,210,0.8)');
    G.ribbon(c, [430, 648], [300, 500], [470, 318], 104, 15, '#3fa8b2');
    var r = G.rng(515), i, p;
    c.strokeStyle = 'rgba(230,252,250,0.75)'; c.lineCap = 'round';
    for (i = 0; i < 26; i++) {
      p = G.qp([430, 648], [300, 500], [470, 318], r());
      c.lineWidth = 1.6 + r() * 2.2;
      c.beginPath(); c.moveTo(p[0] - 14 - r() * 20, p[1]);
      c.lineTo(p[0] + 12 + r() * 22, p[1] + (r() - 0.5) * 5); c.stroke();
    }
    G.ribbon(c, [590, 648], [610, 470], [662, 322], 190, 34, '#f2ddae', 'rgba(150,96,58,0.7)');
    G.ribbon(c, [590, 648], [610, 470], [662, 322], 128, 20, '#f9ecc6');
    for (i = 0; i < 7; i++) {
      var t = i / 6;
      p = G.qp([590, 648], [610, 470], [662, 322], t);
      var wHalf = (190 + (34 - 190) * t) / 2;
      G.flagPost(c, p[0] - wHalf - 6, p[1] + 4, 0.95 - t * 0.62, i % 2 ? '#c0392b' : '#f2b63c');
      G.flagPost(c, p[0] + wHalf + 6, p[1] + 4, 0.95 - t * 0.62, i % 2 ? '#f2b63c' : '#14606b');
    }
    G.ribbon(c, [700, 648], [830, 520], [800, 330], 150, 28,
             flood ? '#175263' : '#8a5a48', 'rgba(255,240,205,0.65)');
    G.ribbon(c, [700, 648], [830, 520], [800, 330], 96, 16,
             flood ? '#1f6a7a' : '#a06a50');
    c.strokeStyle = 'rgba(52,30,26,0.55)'; c.lineCap = 'round';
    for (i = 0; i < 20; i++) {
      p = G.qp([700, 648], [830, 520], [800, 330], r());
      c.lineWidth = 1.4 + r() * 2;
      c.beginPath(); c.moveTo(p[0] - 18 - r() * 22, p[1]);
      c.quadraticCurveTo(p[0], p[1] - 5, p[0] + 16 + r() * 24, p[1] + 2); c.stroke();
    }
    if (flood) G.floodSheet(c, 452);
  };
  V.settlement = function (c, seed, towerX) {
    var r = G.rng(seed), i;
    var roofs = ['#14606b', '#a63d2c', '#7a4a6e', '#b07a1e', '#2b6a7a'];
    for (i = 0; i < 13; i++) {
      var x = 36 + i * 102 + (r() - 0.5) * 34;
      if (Math.abs(x - towerX) < 78) continue;
      var base = 336 + (r() - 0.5) * 16;
      var w = 62 + r() * 42, h = 44 + r() * 30;
      G.house(c, x, base, w, h, roofs[(r() * roofs.length) | 0], '#f6e7c8', true);
    }
    G.tower(c, towerX, 344, 196, '#a63d2c', false);
    G.house(c, 150, 408, 118, 78, '#14606b', '#fdf0d2', false);
    G.house(c, 905, 402, 108, 72, '#7a4a6e', '#fbeed2', false);
    G.house(c, 1062, 392, 92, 62, '#a63d2c', '#fdf0d2', false);
  };
  V.gateArch = function (c) {
    [452, 828].forEach(function (x, idx) {
      G.shadow(c, x - 40, 452, 190, 20, 0.3);
      var g = V.grad(c, x - 62, 0, x + 62, 0,
        [[0, '#fff6dd'], [0.55, '#f0d9ae'], [1, '#c4936e']]);
      G.poly(c, [[x - 62, 452], [x - 46, 196], [x + 46, 196], [x + 62, 452]], g,
             'rgba(90,50,40,0.55)', 2);
      c.strokeStyle = 'rgba(176,84,58,0.75)'; c.lineWidth = 5;
      [300, 368].forEach(function (y) {
        c.beginPath(); c.moveTo(x - 56, y); c.lineTo(x + 56, y); c.stroke();
      });
      c.fillStyle = '#31424e';
      G.rr(c, x - 15, 226, 30, 44, 13); c.fill();
      c.fillStyle = G.GOLD;
      c.beginPath(); c.arc(x, 252, 10, Math.PI, 0); c.lineTo(x + 13, 264); c.lineTo(x - 13, 264);
      c.closePath(); c.fill();
      G.poly(c, [[x - 74, 200], [x, 108], [x + 4, 200]], '#1d7a84', 'rgba(20,60,66,0.6)', 2);
      G.poly(c, [[x, 108], [x + 74, 200], [x + 4, 200]], '#0f4a54', 'rgba(20,60,66,0.6)', 2);
      c.fillStyle = G.GOLD;
      c.beginPath(); c.arc(x, 104, 7, 0, Math.PI * 2); c.fill();
      if (idx === 0) { /* toll window with warm light */
        c.fillStyle = '#ffd98a'; G.rr(c, x - 20, 392, 40, 52, 6); c.fill();
        c.strokeStyle = '#7a4c26'; c.lineWidth = 2.4; c.stroke();
        c.beginPath(); c.moveTo(x, 392); c.lineTo(x, 444); c.stroke();
      }
    });
    c.fillStyle = V.grad(c, 452, 0, 828, 0, [[0, '#8a5a30'], [1, '#5d3a1e']]);
    c.fillRect(452, 212, 376, 16);
    c.save();
    c.shadowColor = 'rgba(60,30,20,0.45)'; c.shadowBlur = 8; c.shadowOffsetY = 4;
    G.rr(c, 500, 202, 280, 46, 8);
    c.fillStyle = G.NAVY; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = G.GOLD; c.lineWidth = 2.4; c.stroke();
    G.text(c, 'S A L T G A T E', 640, 226, 30, G.GOLD, 'center', 800);
    c.restore();
    var r = G.rng(88), i;
    c.strokeStyle = 'rgba(70,44,26,0.8)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(500, 322); c.quadraticCurveTo(640, 348, 780, 322); c.stroke();
    var cols = ['#c0392b', '#f2b63c', '#14606b', '#e8e0cc', '#7a4a6e'];
    for (i = 0; i < 9; i++) {
      var t = (i + 0.5) / 9, p = G.qp([500, 322], [640, 348], [780, 322], t);
      G.poly(c, [[p[0] - 11, p[1]], [p[0] + 11, p[1]], [p[0], p[1] + 26]], cols[i % 5],
             'rgba(70,44,26,0.5)', 1.2);
    }
  };
  V.bunting = function (c) {
    var cols = ['#c0392b', '#f2b63c', '#14606b', '#e2725b', '#7a4a6e', '#3fa8b2'];
    [[16, 74, 640, 128, 1264, 70], [16, 118, 640, 168, 1010, 112]].forEach(function (s, si) {
      c.strokeStyle = 'rgba(70,44,26,0.75)'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(s[0], s[1]);
      c.quadraticCurveTo(s[2], s[3], s[4], s[5]); c.stroke();
      var n = si === 0 ? 17 : 13, i;
      for (i = 0; i < n; i++) {
        var t = (i + 0.5) / n;
        var p = G.qp([s[0], s[1]], [s[2], s[3]], [s[4], s[5]], t);
        var w = 30 - si * 5, h = 40 - si * 7;
        G.poly(c, [[p[0] - w / 2, p[1]], [p[0] + w / 2, p[1]], [p[0] + 3, p[1] + h]],
               cols[(i + si * 2) % cols.length], 'rgba(70,44,26,0.45)', 1.2);
        G.poly(c, [[p[0], p[1]], [p[0] + w / 2, p[1]], [p[0] + 3, p[1] + h]],
               'rgba(40,20,30,0.22)');
      }
    });
  };
})();
