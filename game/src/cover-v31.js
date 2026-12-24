/* THE SALT LEDGER v3.1 — sculpted world pass.
   Same ledger, same prices, same scope as v3. What changes is the
   ground itself: carved mounds and gullies, buildings with volume
   and long shadows from one left sun, three coloured roads that
   curve across the land to Bell Causeway with their price tags
   standing on them, and the melted road as a wide cracked,
   foaming wound across the foreground behind Mara's rear wheel. */
(function () {
  'use strict';
  var G = window.SL3;

  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.min(255, Math.round(((n >> 16) & 255) * f));
    var g = Math.min(255, Math.round(((n >> 8) & 255) * f));
    var b = Math.min(255, Math.round((n & 255) * f));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  }
  function ell(c, x, y, rx, ry, fill, stroke, lw) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  }
  function arcLine(c, x, y, rx, ry, a0, a1, style, lw) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, a0, a1);
    c.strokeStyle = style; c.lineWidth = lw; c.stroke();
  }
  G.v31 = { shade: shade, poly: poly, ell: ell };

  /* ---------- (d) sculpted terrain over the v3 ground ---------- */
  var groundV3 = G.ground;
  G.ground = function (c, seed, flood) {
    groundV3(c, seed, flood);
    var rnd = G.rng(seed * 31 + 7);
    c.save();
    c.beginPath(); c.rect(0, G.HOR - 26, 1280, G.FOOT - G.HOR + 26); c.clip();

    /* far rolling ridge: overlapping mounds, contour lines, haze */
    var ridge = [
      [-40, 292, 300, 52, '#c9a45c'], [210, 284, 330, 58, '#d9b264'],
      [470, 290, 300, 50, '#c39a52'], [720, 282, 320, 56, '#dcb96e'],
      [990, 290, 330, 52, '#c9a45c'], [1240, 284, 300, 56, '#d9b264']
    ];
    ridge.forEach(function (m, i) {
      ell(c, m[0], m[1], m[2], m[3], m[4]);
      for (var k = 1; k <= 3; k++) {
        arcLine(c, m[0] - 14, m[1] + 4, m[2] * (1 - k * 0.22),
          m[3] * (1 - k * 0.24), Math.PI * 1.08, Math.PI * 1.92,
          'rgba(122,82,36,' + (0.34 - k * 0.07) + ')', 2.2);
      }
      /* sunlit crest left, shaded flank right */
      arcLine(c, m[0], m[1], m[2] * 0.97, m[3] * 0.94,
        Math.PI * 1.15, Math.PI * 1.55, 'rgba(255,240,200,0.55)', 5);
      arcLine(c, m[0], m[1], m[2] * 0.97, m[3] * 0.94,
        Math.PI * 1.62, Math.PI * 1.98, 'rgba(110,70,34,0.35)', 7);
      void i;
    });

    /* mid mounds with carved contour rings + long right shadows */
    var mounds = [
      [118, 452, 210, 46, '#e3b96a'], [300, 408, 170, 34, '#d8ab5e'],
      [838, 438, 220, 48, '#e0b264'], [700, 392, 150, 30, '#d3a356'],
      [120, 548, 260, 54, '#e8c078'], [880, 552, 240, 56, '#e3ba6c']
    ];
    mounds.forEach(function (m) {
      ell(c, m[0] + 46, m[1] + 16, m[2] * 0.92, m[3] * 0.72,
        'rgba(96,58,30,0.20)');
      ell(c, m[0], m[1], m[2], m[3], m[4]);
      for (var k = 1; k <= 4; k++) {
        arcLine(c, m[0] - 10, m[1] + 3, m[2] * (1 - k * 0.19),
          m[3] * (1 - k * 0.2), Math.PI * 1.04, Math.PI * 1.96,
          'rgba(130,86,38,' + (0.4 - k * 0.07) + ')', 2.4);
      }
      arcLine(c, m[0], m[1], m[2] * 0.96, m[3] * 0.92,
        Math.PI * 1.12, Math.PI * 1.5, 'rgba(255,244,205,0.6)', 6);
    });

    /* salt pans: pink / ochre plates with a dropped shadow edge */
    var pans = [
      [[36, 392], [210, 378], [268, 402], [120, 424], [30, 414]], '#e8a58e',
      [[742, 368], [916, 356], [972, 382], [820, 400], [736, 390]], '#df9a7e',
      [[58, 486], [196, 470], [238, 498], [96, 518], [48, 506]], '#eebd8a',
      [[700, 470], [852, 456], [896, 484], [748, 502], [694, 490]], '#e8a58e'
    ];
    for (var p = 0; p < pans.length; p += 2) {
      var pts = pans[p], col = pans[p + 1];
      poly(c, pts.map(function (q) { return [q[0] + 12, q[1] + 10]; }),
        'rgba(96,52,34,0.28)');
      poly(c, pts, col, 'rgba(140,80,44,0.55)', 2.5);
      var cx = 0, cy = 0;
      pts.forEach(function (q) { cx += q[0]; cy += q[1]; });
      cx /= pts.length; cy /= pts.length;
      poly(c, pts.map(function (q) {
        return [cx + (q[0] - cx) * 0.62, cy + (q[1] - cy) * 0.62];
      }), null, 'rgba(255,246,220,0.65)', 2);
      poly(c, pts.map(function (q) {
        return [cx + (q[0] - cx) * 0.32, cy + (q[1] - cy) * 0.32];
      }), 'rgba(255,250,232,0.5)');
    }

    /* carved gullies: thin turquoise water winding downhill */
    var gullies = [
      [[40, 366], [150, 388], [128, 424], [220, 452]],
      [[940, 362], [848, 390], [902, 424], [820, 458]],
      [[486, 358], [420, 384], [470, 412], [404, 442]]
    ];
    gullies.forEach(function (path) {
      [ [7, 'rgba(20,96,110,0.55)'], [4, 'rgba(42,157,176,0.75)'], [1.6, 'rgba(168,226,228,0.8)'] ]
        .forEach(function (pass) {
          c.beginPath();
          c.moveTo(path[0][0], path[0][1]);
          for (var i = 1; i < path.length - 1; i++) {
            var mx = (path[i][0] + path[i + 1][0]) / 2;
            var my = (path[i][1] + path[i + 1][1]) / 2;
            c.quadraticCurveTo(path[i][0], path[i][1], mx, my);
          }
          c.lineTo(path[path.length - 1][0], path[path.length - 1][1]);
          c.strokeStyle = pass[1]; c.lineWidth = pass[0];
          c.lineCap = 'round'; c.stroke();
        });
    });

    /* scattered salt crust shards catching the light */
    for (var s = 0; s < 130; s++) {
      var sx = rnd() * 1280, sy = 330 + rnd() * 310;
      var ss = 3 + rnd() * (sy - 300) * 0.045;
      poly(c, [[sx, sy], [sx + ss * 1.7, sy + ss * 0.4],
               [sx + ss * 0.7, sy + ss]],
        rnd() > 0.5 ? 'rgba(255,250,230,0.5)' : 'rgba(150,96,50,0.35)');
    }
    c.restore();
  };

  /* ---------- (c) buildings with volume, one left sun ---------- */
  function longShadow(c, x, base, w, h) {
    poly(c, [[x - w / 2, base], [x + w / 2, base],
             [x + w / 2 + h * 0.85, base + 15], [x - w / 2 + h * 0.55, base + 15]],
      'rgba(74,44,28,0.30)');
  }

  G.house = function (c, x, base, w, h, roof, wall, haze) {
    c.save();
    if (haze) c.globalAlpha = 0.88;
    var dx = w * 0.24, dy = -h * 0.09;      /* depth offset, up-right */
    var wallH = h * 0.58, roofH = h - wallH;
    var x0 = x - w / 2, x1 = x + w / 2, top = base - wallH;
    longShadow(c, x, base, w + dx, h);
    /* side wall (darker) then front wall (lit) */
    poly(c, [[x1, base], [x1 + dx, base + dy], [x1 + dx, top + dy], [x1, top]],
      shade(wall.charAt(0) === '#' ? wall : '#fdf0d4', 0.72),
      'rgba(70,44,30,0.5)', 2);
    var grad = c.createLinearGradient(x0, top, x1, base);
    grad.addColorStop(0, wall); grad.addColorStop(1, shade(
      wall.charAt(0) === '#' ? wall : '#fdf0d4', 0.86));
    poly(c, [[x0, base], [x1, base], [x1, top], [x0, top]], grad,
      'rgba(70,44,30,0.55)', 2.5);
    /* stone footing + plank lines */
    poly(c, [[x0, base], [x1, base], [x1, base - h * 0.09], [x0, base - h * 0.09]],
      '#9a7a5c', 'rgba(70,44,30,0.5)', 1.5);
    c.strokeStyle = 'rgba(120,84,50,0.35)'; c.lineWidth = 1.6;
    for (var i = 1; i < 5; i++) {
      var ly = top + wallH * i / 5;
      c.beginPath(); c.moveTo(x0 + 3, ly); c.lineTo(x1 - 3, ly); c.stroke();
    }
    /* roof: front slope lit, side slope dark, ridge offset by depth.
       Silhouette varies with the building: steep chapel spire,
       gambrel post house, wide dormered keeper house. */
    var style = h > w * 1.02 ? 'spire' : (w > 150 ? 'dormer' : 'gambrel');
    var peakY = base - h, ridgeX = x;
    if (style === 'spire') {
      poly(c, [[x1 + 6, top], [x1 + dx + 6, top + dy],
               [ridgeX + dx, peakY + dy], [ridgeX, peakY]],
        shade(roof, 0.62), 'rgba(50,30,24,0.6)', 2);
      poly(c, [[x0 - 8, top], [x1 + 6, top], [ridgeX, peakY]],
        roof, 'rgba(50,30,24,0.6)', 2.5);
      /* bell slit + finial */
      poly(c, [[x - 7, peakY + roofH * 0.34], [x + 7, peakY + roofH * 0.34],
               [x + 7, peakY + roofH * 0.62], [x - 7, peakY + roofH * 0.62]],
        '#17303a');
      ell(c, x, peakY + roofH * 0.5, 4.5, 6, G.GOLD);
      c.strokeStyle = '#17303a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x, peakY); c.lineTo(x, peakY - 16); c.stroke();
      c.beginPath(); c.moveTo(x - 7, peakY - 10); c.lineTo(x + 7, peakY - 10);
      c.stroke();
    } else if (style === 'gambrel') {
      var mx = w * 0.30, my = top - roofH * 0.55;
      poly(c, [[x1 + 6, top], [x1 + dx + 6, top + dy],
               [x + mx + dx, my + dy], [x + mx, my]],
        shade(roof, 0.6), 'rgba(50,30,24,0.6)', 2);
      poly(c, [[x0 - 8, top], [x1 + 6, top], [x + mx, my], [x - mx, my]],
        roof, 'rgba(50,30,24,0.6)', 2.5);
      poly(c, [[x - mx, my], [x + mx, my], [x + mx + dx, my + dy],
               [x - mx + dx, my + dy]], shade(roof, 0.78),
        'rgba(50,30,24,0.5)', 2);
      /* chimney with smoke curl */
      poly(c, [[x + w * 0.2, my - 4], [x + w * 0.32, my - 4],
               [x + w * 0.32, my - roofH * 0.42], [x + w * 0.2, my - roofH * 0.42]],
        '#8a5a44', 'rgba(50,30,24,0.6)', 2);
      ell(c, x + w * 0.3, my - roofH * 0.55, 8, 5, 'rgba(255,252,244,0.8)');
      ell(c, x + w * 0.42, my - roofH * 0.72, 12, 7, 'rgba(255,252,244,0.6)');
    } else {
      poly(c, [[x1 + 8, top], [x1 + dx + 8, top + dy],
               [ridgeX + dx, peakY + dy], [ridgeX, peakY]],
        shade(roof, 0.6), 'rgba(50,30,24,0.6)', 2);
      poly(c, [[x0 - 10, top], [x1 + 8, top], [ridgeX, peakY]],
        roof, 'rgba(50,30,24,0.6)', 2.5);
      /* two dormers with lit windows */
      [-0.26, 0.24].forEach(function (f) {
        var dw = w * 0.15, dh = roofH * 0.42;
        var dxx = x + w * f, dyy = top - dh * 0.55;
        poly(c, [[dxx - dw / 2, dyy + dh], [dxx + dw / 2, dyy + dh],
                 [dxx + dw / 2, dyy], [dxx - dw / 2, dyy]],
          wall, 'rgba(70,44,30,0.6)', 2);
        poly(c, [[dxx - dw * 0.65, dyy], [dxx + dw * 0.65, dyy], [dxx, dyy - dh * 0.5]],
          shade(roof, 0.8), 'rgba(50,30,24,0.6)', 2);
        poly(c, [[dxx - dw * 0.3, dyy + dh * 0.25], [dxx + dw * 0.3, dyy + dh * 0.25],
                 [dxx + dw * 0.3, dyy + dh * 0.8], [dxx - dw * 0.3, dyy + dh * 0.8]],
          '#ffd98a', 'rgba(70,44,30,0.7)', 1.5);
      });
    }
    /* shingle arcs on the lit slope */
    c.strokeStyle = 'rgba(40,24,20,0.28)'; c.lineWidth = 1.8;
    for (var r2 = 1; r2 <= 3; r2++) {
      var t = r2 / 4, yy = top - roofH * t;
      c.beginPath();
      c.moveTo(x0 + (ridgeX - x0) * t, yy);
      c.lineTo(x1 + (ridgeX - x1) * t, yy);
      c.stroke();
    }
    /* arched door + warm windows, side window in shade */
    var dw2 = w * 0.2, dh2 = wallH * 0.62;
    c.beginPath();
    c.moveTo(x - dw2 / 2, base - h * 0.08);
    c.lineTo(x - dw2 / 2, base - h * 0.08 - dh2 + dw2 / 2);
    c.arc(x, base - h * 0.08 - dh2 + dw2 / 2, dw2 / 2, Math.PI, 0);
    c.lineTo(x + dw2 / 2, base - h * 0.08);
    c.closePath(); c.fillStyle = '#5d3a26'; c.fill();
    c.strokeStyle = 'rgba(40,24,16,0.8)'; c.lineWidth = 2.5; c.stroke();
    ell(c, x + dw2 * 0.28, base - h * 0.08 - dh2 * 0.45, 3, 3, G.GOLD);
    [-0.32, 0.32].forEach(function (f) {
      var wx = x + w * f, wy = top + wallH * 0.24, ww = w * 0.17, wh = wallH * 0.4;
      poly(c, [[wx - ww / 2, wy], [wx + ww / 2, wy],
               [wx + ww / 2, wy + wh], [wx - ww / 2, wy + wh]],
        '#ffd98a', 'rgba(70,44,30,0.75)', 2.5);
      c.strokeStyle = 'rgba(70,44,30,0.75)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx, wy + wh); c.stroke();
      c.beginPath(); c.moveTo(wx - ww / 2, wy + wh / 2);
      c.lineTo(wx + ww / 2, wy + wh / 2); c.stroke();
    });
    poly(c, [[x1 + dx * 0.3, top + dy + wallH * 0.3],
             [x1 + dx * 0.75, top + dy * 0.75 + wallH * 0.3],
             [x1 + dx * 0.75, top + dy * 0.75 + wallH * 0.62],
             [x1 + dx * 0.3, top + dy + wallH * 0.62]],
      '#c9a45c', 'rgba(70,44,30,0.6)', 1.5);
    c.restore();
  };

  G.tower = function (c, x, base, h, roof, haze) {
    c.save();
    if (haze) c.globalAlpha = 0.9;
    var w = h * 0.34, roofH = h * 0.34, bodyH = h - roofH;
    var top = base - bodyH, x0 = x - w / 2, x1 = x + w / 2;
    longShadow(c, x, base, w, h * 0.8);
    /* tapered body: lit front, shaded right flank */
    var grad = c.createLinearGradient(x0, top, x1, base);
    grad.addColorStop(0, '#fff3d8'); grad.addColorStop(0.55, '#f3dfba');
    grad.addColorStop(1, '#c8a878');
    poly(c, [[x0 - w * 0.08, base], [x1 + w * 0.08, base],
             [x1, top], [x0, top]], grad, 'rgba(70,44,30,0.55)', 2.5);
    poly(c, [[x + w * 0.14, base], [x1 + w * 0.08, base], [x1, top],
             [x + w * 0.14, top]], 'rgba(122,84,48,0.38)');
    /* stone bands + slit windows climbing */
    for (var i = 1; i <= 3; i++) {
      var by = base - bodyH * i / 3.4;
      c.strokeStyle = 'rgba(120,84,50,0.5)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x0 - w * 0.05, by); c.lineTo(x1 + w * 0.05, by);
      c.stroke();
      poly(c, [[x - 5, by - bodyH * 0.16], [x + 5, by - bodyH * 0.16],
               [x + 5, by - bodyH * 0.04], [x - 5, by - bodyH * 0.04]],
        '#17303a');
    }
    /* arched door */
    c.beginPath();
    c.moveTo(x - w * 0.16, base); c.lineTo(x - w * 0.16, base - bodyH * 0.2);
    c.arc(x, base - bodyH * 0.2, w * 0.16, Math.PI, 0);
    c.lineTo(x + w * 0.16, base); c.closePath();
    c.fillStyle = '#5d3a26'; c.fill();
    c.strokeStyle = 'rgba(40,24,16,0.8)'; c.lineWidth = 2.5; c.stroke();
    /* balcony ring under the bell chamber */
    ell(c, x, top + 4, w * 0.72, w * 0.2, '#8a5a44', 'rgba(50,30,24,0.6)', 2);
    c.strokeStyle = 'rgba(50,30,24,0.75)'; c.lineWidth = 2.4;
    for (var b = -3; b <= 3; b++) {
      c.beginPath();
      c.moveTo(x + b * w * 0.19, top + 2);
      c.lineTo(x + b * w * 0.19, top - roofH * 0.16);
      c.stroke();
    }
    /* bell chamber: arch opening, gold bell, cone roof shaded right */
    var chY = top - roofH * 0.42;
    poly(c, [[x0 + w * 0.06, top], [x1 - w * 0.06, top],
             [x1 - w * 0.14, chY], [x0 + w * 0.14, chY]],
      '#f8e7c0', 'rgba(70,44,30,0.55)', 2.5);
    c.beginPath();
    c.moveTo(x - w * 0.2, top - 2); c.lineTo(x - w * 0.2, chY + roofH * 0.18);
    c.arc(x, chY + roofH * 0.18, w * 0.2, Math.PI, 0);
    c.lineTo(x + w * 0.2, top - 2); c.closePath();
    c.fillStyle = '#17303a'; c.fill();
    ell(c, x, chY + roofH * 0.26, w * 0.13, roofH * 0.14, G.GOLD,
      'rgba(90,58,10,0.8)', 1.5);
    poly(c, [[x - w * 0.72, chY + 4], [x + w * 0.72, chY + 4],
             [x, base - h]], roof, 'rgba(50,30,24,0.6)', 2.5);
    poly(c, [[x, chY + 4], [x + w * 0.72, chY + 4], [x, base - h]],
      shade(roof, 0.62));
    c.strokeStyle = 'rgba(40,24,20,0.3)'; c.lineWidth = 2;
    [0.3, 0.55, 0.78].forEach(function (t) {
      var yy = chY + 4 - (chY + 4 - (base - h)) * t;
      c.beginPath();
      c.moveTo(x - w * 0.72 * (1 - t), yy);
      c.lineTo(x + w * 0.72 * (1 - t), yy);
      c.stroke();
    });
    /* flag on a pole, flying right with the wind */
    c.strokeStyle = '#17303a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, base - h); c.lineTo(x, base - h - 20); c.stroke();
    poly(c, [[x, base - h - 20], [x + 26, base - h - 14], [x, base - h - 7]],
      G.GOLD, 'rgba(90,58,10,0.7)', 1.5);
    c.restore();
  };
})();

/* ---- v3.1 roads, melt wound, cover composition ---- */
(function () {
  'use strict';
  var G = window.SL3;
  var poly = G.v31.poly, ell = G.v31.ell;

  /* Smooth path through points (Catmull-Rom sampling). */
  function sample(pts, n) {
    var out = [], ext = [pts[0]].concat(pts, [pts[pts.length - 1]]);
    for (var i = 1; i < ext.length - 2; i++) {
      for (var j = 0; j < n; j++) {
        var t = j / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(function (k) {
          return 0.5 * ((2 * ext[i][k]) +
            (-ext[i - 1][k] + ext[i + 1][k]) * t +
            (2 * ext[i - 1][k] - 5 * ext[i][k] + 4 * ext[i + 1][k] -
             ext[i + 2][k]) * t2 +
            (-ext[i - 1][k] + 3 * ext[i][k] - 3 * ext[i + 1][k] +
             ext[i + 2][k]) * t3);
        }));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  /* Tapered road: shadow to the right, dark edge, coloured body,
     pale centre, twin wheel tracks, edge posts. Width follows
     perspective: wide at Mara, narrow at the destination. */
  function road(c, pts, wNear, wFar, body, edge, centre, track) {
    var path = sample(pts, 14), N = path.length;
    function stroke(offX, offY, scale, style, dash) {
      c.save();
      if (dash) c.setLineDash(dash);
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (var i = 0; i < N - 1; i++) {
        var t = i / (N - 1);
        c.beginPath();
        c.moveTo(path[i][0] + offX, path[i][1] + offY);
        c.lineTo(path[i + 1][0] + offX, path[i + 1][1] + offY);
        c.strokeStyle = style;
        c.lineWidth = Math.max(2, (wNear + (wFar - wNear) * t) * scale);
        c.stroke();
      }
      c.restore();
    }
    stroke(13, 9, 1.02, 'rgba(74,44,28,0.30)');
    stroke(0, 0, 1.14, edge);
    stroke(0, 0, 1.0, body);
    stroke(0, -2, 0.58, centre);
    /* twin wheel tracks, offset either side of centre */
    [-0.24, 0.24].forEach(function (f) {
      c.save(); c.lineCap = 'round';
      for (var i = 0; i < N - 1; i += 2) {
        var t = i / (N - 1);
        var w = wNear + (wFar - wNear) * t;
        var dx = path[i + 1][0] - path[i][0], dy = path[i + 1][1] - path[i][1];
        var len = Math.hypot(dx, dy) || 1;
        var nx = -dy / len * w * f, ny = dx / len * w * f;
        c.beginPath();
        c.moveTo(path[i][0] + nx, path[i][1] + ny);
        c.lineTo(path[i + 1][0] + nx, path[i + 1][1] + ny);
        c.strokeStyle = track;
        c.lineWidth = Math.max(1.6, w * 0.09);
        c.stroke();
      }
      c.restore();
    });
    return path;
  }
  function posts(c, path, col) {
    [0.22, 0.45, 0.68, 0.87].forEach(function (t, i) {
      var p = path[Math.floor(t * (path.length - 1))];
      G.flagPost(c, p[0] - 30 * (1 - t) - 8, p[1] + 6,
        0.95 - t * 0.55, i % 2 ? col : G.GOLD);
    });
  }

  /* (b) three roads, three colours, one destination: Bell Causeway.
     A ochre raised causeway, B brick-red mudcut bowing right past
     Causeway End, C turquoise reed channel sweeping left past
     Marsh Chapel. All three land at the tower foot. */
  var PATHS = {
    A: [[548, 624], [586, 528], [610, 446], [636, 372], [652, 330]],
    B: [[566, 628], [706, 566], [812, 478], [824, 398], [742, 348], [672, 330]],
    C: [[498, 624], [336, 566], [252, 478], [322, 398], [498, 350], [638, 330]]
  };
  G.routes = function (c, o) {
    o = o || {};
    var pc = road(c, PATHS.C, 52, 13, '#1595a8', '#0d5a6b', '#5fc4cc',
      'rgba(255,255,250,0.75)');
    var pb = road(c, PATHS.B, 58, 14, '#a63d2c', '#5d2418', '#c65a3a',
      'rgba(255,214,170,0.6)');
    var pa = road(c, PATHS.A, 64, 16, '#d99a2b', '#8a5a14', '#f2c14e',
      'rgba(122,72,16,0.65)');
    posts(c, pa, '#c8432b'); posts(c, pb, '#a63d2c'); posts(c, pc, '#14606b');
    if (o.boat) G.boat(c, 330, 430, 0.5, false);
    G.boat(c, 366, 404, 0.44, false);
  };

  /* Tags stand ON their road, with a pin planted in the roadbed. */
  function tagOnRoad(c, x, y, pinX, pinY, letter, price, sub, col) {
    c.save();
    c.strokeStyle = '#fff8e8'; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(x, y + 24); c.lineTo(pinX, pinY); c.stroke();
    c.strokeStyle = col; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y + 24); c.lineTo(pinX, pinY); c.stroke();
    ell(c, pinX, pinY, 9, 6, col, '#fff8e8', 2.5);
    ell(c, pinX, pinY, 3, 2.4, '#fff8e8');
    c.restore();
    G.routeTag(c, x, y, letter, price, sub, col, 22);
  }

  /* (a) the melt wound: wide cracked sheet from the rear wheel to
     the bottom-left corner. Black cracks, white salt foam,
     turquoise collapse pools, floating crust plates. */
  G.meltTrail = function (c, pts, seed) {
    var rnd = G.rng(seed * 17 + 3);
    c.save();
    var grad = c.createLinearGradient(0, 520, 0, 646);
    grad.addColorStop(0, '#4a2c20'); grad.addColorStop(0.45, '#2e1c16');
    grad.addColorStop(1, '#173a42');
    poly(c, pts, grad, 'rgba(20,12,10,0.9)', 3);
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    pts.forEach(function (p) { c.lineTo(p[0], p[1]); });
    c.closePath(); c.clip();
    /* turquoise collapse pools */
    for (var i = 0; i < 16; i++) {
      var px = rnd() * 640, py = 548 + rnd() * 96;
      var pr = 16 + rnd() * 46;
      ell(c, px, py, pr, pr * 0.34, i % 3 ? '#1595a8' : '#2a9db0');
      ell(c, px - pr * 0.25, py - pr * 0.1, pr * 0.55, pr * 0.17,
        'rgba(168,226,228,0.75)');
    }
    /* floating salt plates, tilting as they sink */
    for (var j = 0; j < 26; j++) {
      var qx = rnd() * 640, qy = 545 + rnd() * 100, qs = 12 + rnd() * 34;
      poly(c, [[qx, qy], [qx + qs, qy + qs * 0.22],
               [qx + qs * 0.7, qy + qs * 0.5], [qx - qs * 0.25, qy + qs * 0.3]],
        j % 4 ? '#f3dfba' : '#e8a58e', 'rgba(60,36,24,0.65)', 2);
    }
    /* black branching cracks with white foam along them */
    for (var k = 0; k < 30; k++) {
      var cx0 = rnd() * 620, cy0 = 540 + rnd() * 100;
      var ang = rnd() * Math.PI * 2, len = 34 + rnd() * 90;
      c.strokeStyle = 'rgba(8,6,6,0.92)'; c.lineWidth = 3.4;
      c.lineCap = 'round';
      c.beginPath(); c.moveTo(cx0, cy0);
      var mx = cx0 + Math.cos(ang) * len * 0.5 + (rnd() - 0.5) * 26;
      var my = cy0 + Math.sin(ang) * len * 0.22 + (rnd() - 0.5) * 14;
      c.lineTo(mx, my);
      c.lineTo(cx0 + Math.cos(ang) * len, cy0 + Math.sin(ang) * len * 0.4);
      c.stroke();
      c.strokeStyle = 'rgba(255,252,240,0.85)'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(cx0, cy0 - 3); c.lineTo(mx, my - 3);
      c.lineTo(cx0 + Math.cos(ang) * len, cy0 + Math.sin(ang) * len * 0.4 - 3);
      c.stroke();
    }
    /* fizzing foam bubbles */
    for (var f = 0; f < 190; f++) {
      var fx = rnd() * 660, fy = 540 + rnd() * 106, fr = 1.6 + rnd() * 5;
      ell(c, fx, fy, fr, fr * 0.72,
        f % 3 ? 'rgba(255,252,240,0.9)' : 'rgba(168,226,228,0.9)');
    }
    c.restore();
    /* jagged foam lip along the top edge of the wound */
    c.save();
    c.strokeStyle = 'rgba(255,252,240,0.95)'; c.lineWidth = 4;
    c.lineCap = 'round';
    c.beginPath();
    var top = pts.slice(2).reverse();
    top.forEach(function (p, i2) {
      if (i2 === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]);
    });
    c.stroke();
    c.restore();
  };

  /* big foreground salt grass, both bottom corners (near layer) */
  function foreGrass(c, x, base, s, seed, flip) {
    var rnd = G.rng(seed);
    c.save();
    ell(c, x + 40 * s * flip, base + 4, 95 * s, 15 * s, 'rgba(74,44,28,0.30)');
    for (var i = 0; i < 46; i++) {
      var bx = x + (rnd() - 0.5) * 150 * s;
      var bh = (70 + rnd() * 105) * s;
      var bend = (14 + rnd() * 34) * s * flip;
      c.strokeStyle = ['#7a7a3a', '#9a8a3c', '#5d6b34', '#b89a44'][i % 4];
      c.lineWidth = 3.6 * s; c.lineCap = 'round';
      c.beginPath(); c.moveTo(bx, base);
      c.quadraticCurveTo(bx + bend * 0.3, base - bh * 0.6,
        bx + bend, base - bh);
      c.stroke();
      if (i % 3 === 0) {
        ell(c, bx + bend, base - bh, 4.5 * s, 11 * s, '#e8c078');
      }
    }
    c.restore();
  }

  G.landmarksCover = function (c) {
    /* far Saltgate: twin mini-towers + arch in haze */
    c.save(); c.globalAlpha = 0.82;
    G.tower(c, 852, 330, 84, '#14606b', true);
    G.tower(c, 922, 330, 84, '#14606b', true);
    poly(c, [[852, 330], [922, 330], [922, 286], [852, 286]],
      'rgba(214,192,148,0.95)', 'rgba(70,44,30,0.5)', 2);
    c.beginPath();
    c.moveTo(872, 330); c.lineTo(872, 306);
    c.arc(887, 306, 15, Math.PI, 0); c.lineTo(902, 330); c.closePath();
    c.fillStyle = '#17303a'; c.fill();
    c.restore();
    G.tower(c, 812, 336, 96, '#14606b', true);
    G.house(c, 388, 344, 106, 118, '#14606b', '#fdf0d4');
    G.tower(c, 655, 330, 176, '#b03a2e');
    G.house(c, 112, 376, 100, 86, '#a63d2c', '#fff3d8');
    G.reeds(c, 268, 412, 0.62, 51);
    G.reeds(c, 470, 392, 0.5, 52);
    G.reeds(c, 866, 408, 0.55, 53);
    G.flagPost(c, 196, 456, 0.8, '#c8432b');
    G.flagPost(c, 884, 492, 0.95, G.GOLD);
  };

  G.coverLabels = function (c) {
    G.pill(c, 655, 100, 'Bell Causeway', '2.7 km', 18, 'center');
    G.pill(c, 388, 208, 'Marsh Chapel', '1.9 km', 16, 'center');
    G.pill(c, 788, 176, 'Causeway End', '4.2 km', 15, 'center');
    G.pill(c, 892, 208, 'Saltgate', '5.6 km', 14, 'center');
    G.pill(c, 112, 270, 'Post House', 'gone', 15, 'center');
    G.pill(c, 398, 396, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
    /* price tags planted on their own coloured road */
    tagOnRoad(c, 648, 428, 612, 462, 'A', '+120', '2.7 km · 14 min', '#b07a1e');
    tagOnRoad(c, 748, 518, 798, 492, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c');
    tagOnRoad(c, 252, 470, 262, 500, 'C', '+135', '3.1 km · 17 min', '#0d6b7a');
  };

  G.sceneCover = function (c, state) {
    state = state || {};
    G.sky(c, 7);
    G.ground(c, 11);
    G.routes(c, state);
    G.landmarksCover(c);
    /* (a) melt wound: rear wheel to bottom-left corner, wide */
    G.meltTrail(c, [[0, 646], [672, 646], [612, 600], [462, 574],
                    [302, 550], [148, 532], [0, 540]], 23);
    G.maraCart(c, state.mx == null ? 425 : state.mx, 642, 1.02,
               state.phase == null ? 0.7 : state.phase);
    foreGrass(c, 24, 648, 0.85, 91, 1);
    foreGrass(c, 905, 648, 1.12, 92, -1);
    /* label lying on the wound itself, tilted with its edge */
    c.save();
    c.translate(232, 610); c.rotate(-0.045);
    c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 8;
    G.rr(c, -158, -19, 316, 38, 8);
    c.fillStyle = 'rgba(18,42,56,0.96)'; c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = G.GOLD; c.lineWidth = 2.4; c.stroke();
    G.text(c, 'ROAD MELTS BEHIND YOU', 0, 1, 21, '#fff8e8', 'center', 800);
    c.restore();
    /* crack arrow from label toward her rear wheel */
    c.save();
    c.strokeStyle = '#fff8e8'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(398, 604); c.lineTo(430, 594); c.stroke();
    poly(c, [[432, 594], [414, 586], [416, 602]], '#fff8e8');
    c.restore();
    G.grain(c);
    G.coverLabels(c);
    G.minimap(c, {});
    G.pricePanel(c, { selected: state.selected });
    G.hud(c, {
      left: 'Letter 5 of 6 · 10:56',
      mid: 'Widow Sabel waits — via Bell Causeway 2.7 km',
      right: 'score 980 · salt 3 · tide 12:40 · 104 min'
    });
    G.footer(c);
  };
})();
