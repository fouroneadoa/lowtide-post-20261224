/* THE SALT LEDGER v3 — one-point perspective world.
   Sun low on the LEFT every frame; every shadow falls long to the
   RIGHT. Horizon at 38% of the scene, vanishing point (720,272).
   Palette: dawn gold, salt cream, rose mud, turquoise shallows,
   brick red, turmeric, deep teal-navy ink. Hand texture: seeded
   grain, uneven brush strokes, cracked salt plates. */
(function () {
  'use strict';
  var G = window.SL3 = window.SL3 || {};
  G.W = 1280; G.H = 720; G.HUD = 46; G.HOR = 272; G.FOOT = 646;
  G.VP = { x: 720, y: 272 };
  G.INK = '#17303a'; G.NAVY = '#142b3d'; G.GOLD = '#f2b63c';
  G.CREAM = '#fff3d6'; G.PAPER = '#fdf6e0';

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  G.rng = rng;

  G.rr = function (c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  };
  G.poly = function (c, pts, fill, stroke, lw) {
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.5; c.stroke(); }
  };
  /* Long shadow to the right of a ground point (sun on the left). */
  G.shadow = function (c, x, y, len, wid, alpha) {
    c.save();
    c.globalAlpha = alpha == null ? 0.28 : alpha;
    c.fillStyle = '#5a2d3a';
    c.beginPath();
    c.ellipse(x + len / 2, y + wid * 0.22, len / 2, wid / 2, 0.06, 0, Math.PI * 2);
    c.fill();
    c.restore();
  };
  /* Name pill: dark ink, white name, gold km. Drawn last, halo first,
     so nothing ever touches the letters. Returns width. */
  G.pill = function (c, x, y, name, km, size, align) {
    size = size || 17;
    c.font = '700 ' + size + 'px Georgia, serif';
    var w1 = c.measureText(name).width;
    c.font = '800 ' + size + 'px Georgia, serif';
    var w2 = km ? c.measureText(' ' + km).width : 0;
    var w = w1 + w2 + 22, h = size + 13;
    var px = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    c.save();
    c.shadowColor = 'rgba(255,244,214,0.95)'; c.shadowBlur = 9;
    G.rr(c, px, y - h / 2, w, h, 7);
    c.fillStyle = 'rgba(18,42,56,0.94)'; c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = 'rgba(242,182,60,0.85)'; c.lineWidth = 1.4; c.stroke();
    c.textBaseline = 'middle'; c.textAlign = 'left';
    c.font = '700 ' + size + 'px Georgia, serif';
    c.fillStyle = '#fff8e8'; c.fillText(name, px + 11, y + 1);
    if (km) {
      c.font = '800 ' + size + 'px Georgia, serif';
      c.fillStyle = G.GOLD; c.fillText(' ' + km, px + 11 + w1, y + 1);
    }
    c.restore();
    return w;
  };
  /* Quadratic curve point + tangent. */
  G.qp = function (p0, p1, p2, t) {
    var u = 1 - t;
    return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
            u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
  };
  /* Tapered ribbon along a quadratic curve: wide near, thin far. */
  G.ribbon = function (c, p0, p1, p2, w0, w1, fill, edge) {
    var L = [], R = [], i, t, p, q, dx, dy, m, w;
    for (i = 0; i <= 28; i++) {
      t = i / 28;
      p = G.qp(p0, p1, p2, t);
      q = G.qp(p0, p1, p2, Math.min(1, t + 0.02));
      dx = q[0] - p[0]; dy = q[1] - p[1];
      m = Math.hypot(dx, dy) || 1;
      w = (w0 + (w1 - w0) * t) / 2;
      L.push([p[0] - dy / m * w, p[1] + dx / m * w]);
      R.push([p[0] + dy / m * w, p[1] - dx / m * w]);
    }
    G.poly(c, L.concat(R.reverse()), fill, edge, 2);
    return { L: L, R: R };
  };
  G.curveLine = function (c, p0, p1, p2, style, lw, dash) {
    c.save();
    c.strokeStyle = style; c.lineWidth = lw; c.lineCap = 'round';
    if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(p0[0], p0[1]);
    c.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); c.stroke();
    c.restore();
  };

  /* ---- sky: dawn from the left, hazy far ridge, birds ---- */
  G.sky = function (c, seed, warm) {
    var g = c.createLinearGradient(0, G.HUD, 1280, G.HOR);
    g.addColorStop(0, warm ? '#ffd98a' : '#ffe3a1');
    g.addColorStop(0.34, '#bfe0e8');
    g.addColorStop(0.72, '#8fc3dd');
    g.addColorStop(1, '#c9d9e4');
    c.fillStyle = g; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    /* sun low left + glow */
    var sg = c.createRadialGradient(148, 138, 8, 148, 138, 230);
    sg.addColorStop(0, 'rgba(255,236,170,0.98)');
    sg.addColorStop(0.22, 'rgba(255,205,110,0.55)');
    sg.addColorStop(1, 'rgba(255,205,110,0)');
    c.fillStyle = sg; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    c.fillStyle = '#fff3c4';
    c.beginPath(); c.arc(148, 138, 34, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(242,160,60,0.7)'; c.lineWidth = 3; c.stroke();
    var r = rng(seed || 7), i, x, y, s;
    /* clouds: soft stacked ellipses, lit from left */
    for (i = 0; i < 9; i++) {
      x = 60 + r() * 1160; y = 66 + r() * 105; s = 0.55 + r() * 0.9;
      c.save(); c.globalAlpha = 0.5 + r() * 0.35;
      c.fillStyle = '#ffffff';
      [[0, 0, 46, 15], [-34, 5, 32, 11], [36, 6, 34, 12], [4, -9, 30, 12]].forEach(function (e) {
        c.beginPath(); c.ellipse(x + e[0] * s, y + e[1] * s, e[2] * s, e[3] * s, 0, 0, Math.PI * 2); c.fill();
      });
      c.globalAlpha *= 0.5; c.fillStyle = '#ffd9a0';
      c.beginPath(); c.ellipse(x - 18 * s, y + 4 * s, 30 * s, 8 * s, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    /* far ridge: atmospheric, blue-violet, snow-light tops */
    c.beginPath(); c.moveTo(0, G.HOR);
    var ridge = [[0, 238], [130, 205], [265, 232], [390, 196], [520, 228], [660, 202],
                 [790, 230], [905, 208], [1030, 234], [1150, 214], [1280, 238], [1280, G.HOR]];
    ridge.forEach(function (p) { c.lineTo(p[0], p[1]); });
    c.closePath();
    var mg = c.createLinearGradient(0, 190, 0, G.HOR);
    mg.addColorStop(0, 'rgba(122,140,190,0.75)');
    mg.addColorStop(1, 'rgba(190,180,205,0.55)');
    c.fillStyle = mg; c.fill();
    c.strokeStyle = 'rgba(255,240,210,0.65)'; c.lineWidth = 2;
    c.beginPath();
    ridge.slice(0, 11).forEach(function (p, j) { j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.stroke();
    /* gulls */
    c.strokeStyle = 'rgba(23,48,58,0.75)'; c.lineWidth = 2.2; c.lineCap = 'round';
    for (i = 0; i < 7; i++) {
      x = 300 + r() * 760; y = 78 + r() * 80; s = 6 + r() * 7;
      c.beginPath();
      c.moveTo(x - s, y); c.quadraticCurveTo(x - s / 2, y - s * 0.7, x, y);
      c.quadraticCurveTo(x + s / 2, y - s * 0.7, x + s, y); c.stroke();
    }
  };
})();

/* ---- ground + texture (appended second half) ---- */
(function () {
  'use strict';
  var G = window.SL3;

  /* Salt flat converging to the vanishing point: perspective bands,
     radiating cracks, rose/turquoise pans as converging wedges. */
  G.ground = function (c, seed, flood) {
    var g = c.createLinearGradient(0, G.HOR, 0, G.FOOT);
    g.addColorStop(0, '#ecd3a0');
    g.addColorStop(0.35, '#f0bd7e');
    g.addColorStop(0.7, '#e08e58');
    g.addColorStop(1, '#c96f47');
    c.fillStyle = g; c.fillRect(0, G.HOR, 1280, G.FOOT - G.HOR);
    /* converging pan wedges from VP */
    var wedges = [
      [-260, '#e7b7a0', 0.55], [40, '#f6e3bc', 0.8], [330, '#a8d8cf', 0.5],
      [560, '#f0c493', 0.75], [820, '#e5a58e', 0.55], [1080, '#9fd0d4', 0.5],
      [1360, '#f2d3a4', 0.7], [1620, '#e0a184', 0.55]
    ];
    for (var i = 0; i < wedges.length - 1; i++) {
      c.save(); c.globalAlpha = wedges[i][2];
      G.poly(c, [[G.VP.x, G.VP.y], [wedges[i][0], G.FOOT], [wedges[i + 1][0], G.FOOT]], wedges[i][1]);
      c.restore();
    }
    /* transverse tide lines, spacing grows toward viewer */
    c.save();
    for (i = 0; i < 11; i++) {
      var t = i / 10, y = G.HOR + Math.pow(t, 1.75) * (G.FOOT - G.HOR);
      c.strokeStyle = 'rgba(255,246,220,' + (0.16 + t * 0.3) + ')';
      c.lineWidth = 1 + t * 3.4;
      c.beginPath();
      c.moveTo(-40, y + 16 * t);
      c.quadraticCurveTo(640, y - 26 * t - 4, 1320, y + 10 * t);
      c.stroke();
    }
    /* radiating cracks from VP */
    c.strokeStyle = 'rgba(122,72,52,0.4)';
    for (i = 0; i < 17; i++) {
      var bx = -320 + i * 118;
      c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(G.VP.x, G.VP.y + 2);
      c.quadraticCurveTo(G.VP.x + (bx - G.VP.x) * 0.45, 430, bx, G.FOOT);
      c.stroke();
    }
    c.restore();
    G.brush(c, seed || 11);
    G.saltPlates(c, seed || 11);
    if (flood) G.floodSheet(c, flood);
  };

  /* Hand brush strokes following perspective + speckle. */
  G.brush = function (c, seed, flood) {
    var r = G.rng(seed * 31 + 5), i, x, y, t, len;
    var cols = ['rgba(255,240,205,', 'rgba(214,130,84,', 'rgba(160,90,70,',
                'rgba(120,190,190,', 'rgba(255,214,150,'];
    c.save(); c.lineCap = 'round';
    for (i = 0; i < 520; i++) {
      t = Math.pow(r(), 1.5);
      y = G.HOR + 6 + t * (G.FOOT - G.HOR - 10);
      x = r() * 1280;
      len = 8 + t * 54 * (0.4 + r());
      c.strokeStyle = cols[(r() * cols.length) | 0] + (0.10 + r() * 0.22) + ')';
      c.lineWidth = 1 + t * 4.5;
      var ang = Math.atan2(y - G.VP.y, x - G.VP.x) + (r() - 0.5) * 0.5;
      c.beginPath(); c.moveTo(x, y);
      c.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len * 0.32);
      c.stroke();
    }
    /* sparkle salt crystals, bigger near viewer */
    for (i = 0; i < 260; i++) {
      t = Math.pow(r(), 1.4);
      y = G.HOR + 8 + t * (G.FOOT - G.HOR - 14);
      x = r() * 1280;
      c.fillStyle = 'rgba(255,252,240,' + (0.35 + r() * 0.55) + ')';
      var s = 0.8 + t * 2.6;
      c.fillRect(x, y, s * 1.7, s * 0.55);
    }
    c.restore();
  };

  /* Cracked salt plates in the foreground: jittered polygons. */
  G.saltPlates = function (c, seed) {
    var r = G.rng(seed * 17 + 3), row, col;
    c.save();
    for (row = 0; row < 4; row++) {
      var y0 = 500 + row * 38, hh = 30 + row * 9;
      for (col = 0; col < 12; col++) {
        var x0 = -30 + col * 118 + (row % 2) * 52, ww = 104 + row * 16;
        var j = function () { return (r() - 0.5) * 14; };
        c.globalAlpha = 0.10 + r() * 0.10;
        G.poly(c, [[x0 + j(), y0 + j() * 0.4], [x0 + ww + j(), y0 + j() * 0.4],
                   [x0 + ww - 12 + j(), y0 + hh + j() * 0.4], [x0 + 10 + j(), y0 + hh + j() * 0.4]],
               r() > 0.5 ? '#fff0cd' : '#e9b58c', 'rgba(110,62,44,0.55)', 1.3);
      }
    }
    c.restore();
  };

  /* Shallow flood sheet with foam edge (climax). */
  G.floodSheet = function (c, edgeY) {
    var g = c.createLinearGradient(0, edgeY, 0, G.FOOT);
    g.addColorStop(0, 'rgba(64,170,178,0.82)');
    g.addColorStop(1, 'rgba(18,92,110,0.94)');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(430, G.FOOT); c.lineTo(760, edgeY + 60);
    c.quadraticCurveTo(1010, edgeY - 26, 1280, edgeY + 34);
    c.lineTo(1280, G.FOOT); c.closePath(); c.fill();
    var r = G.rng(99), i;
    c.strokeStyle = 'rgba(255,255,250,0.9)'; c.lineCap = 'round';
    for (i = 0; i < 46; i++) {
      var t = i / 45;
      var x = 760 + t * 520, y = edgeY + 60 - Math.sin(t * Math.PI) * 84 + t * -26 + (r() - 0.5) * 16;
      c.lineWidth = 2 + r() * 3.4;
      c.beginPath(); c.moveTo(x - 16 - r() * 22, y);
      c.quadraticCurveTo(x, y - 7 - r() * 8, x + 18 + r() * 24, y + 2); c.stroke();
    }
    c.strokeStyle = 'rgba(220,250,248,0.5)';
    for (i = 0; i < 60; i++) {
      var fx = 620 + r() * 640, fy = edgeY + 40 + r() * (G.FOOT - edgeY - 50);
      c.lineWidth = 1.6 + r() * 2;
      c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + 22 + r() * 46, fy + (r() - 0.5) * 5); c.stroke();
    }
  };

  /* THE antagonist on an object: crust cracked open behind the wheels,
     black water bubbling up through broken salt plates. */
  G.meltTrail = function (c, pts, seed, label) {
    var r = G.rng(seed || 23), i;
    /* dark wet halo */
    c.save(); c.globalAlpha = 0.35;
    G.poly(c, pts.map(function (p) { return [p[0], p[1] + 10]; }), '#3d1f26');
    c.restore();
    var g = c.createLinearGradient(0, pts[0][1] - 60, 0, G.FOOT);
    g.addColorStop(0, '#175263'); g.addColorStop(0.55, '#0d3342'); g.addColorStop(1, '#081e2c');
    G.poly(c, pts, g, 'rgba(255,240,205,0.75)', 2.4);
    /* broken plates floating / tilted in the melt */
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    for (i = 0; i < 34; i++) {
      var x = x0 + 14 + r() * (x1 - x0 - 28);
      var y = y0 + 12 + r() * (y1 - y0 - 20);
      var s = 9 + r() * 26;
      c.save(); c.translate(x, y); c.rotate((r() - 0.5) * 0.9);
      c.globalAlpha = 0.75 + r() * 0.25;
      G.poly(c, [[-s, 0], [-s * 0.3, -s * 0.42], [s * 0.7, -s * 0.3], [s, s * 0.22], [0, s * 0.45]],
             r() > 0.42 ? '#f4dcb2' : '#dfa87e', 'rgba(70,36,30,0.8)', 1.4);
      c.restore();
    }
    /* bubbles + foam rings */
    for (i = 0; i < 70; i++) {
      var bx = x0 + 10 + r() * (x1 - x0 - 20);
      var by = y0 + 10 + r() * (y1 - y0 - 16);
      var br = 1.6 + r() * 5.2;
      c.strokeStyle = 'rgba(190,240,238,' + (0.4 + r() * 0.55) + ')';
      c.lineWidth = 1.4;
      c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.75)';
      c.fillRect(bx - br * 0.4, by - br * 0.55, 2, 1.4);
    }
    /* cracks radiating from the melt edge into dry crust */
    c.strokeStyle = 'rgba(52,26,28,0.85)'; c.lineCap = 'round';
    for (i = 0; i < 15; i++) {
      var cx = x0 + 30 + r() * (x1 - x0 - 60), cy = y0 + r() * 22;
      c.lineWidth = 2.2 - r();
      c.beginPath(); c.moveTo(cx, cy);
      c.lineTo(cx + (r() - 0.5) * 70, cy - 14 - r() * 34);
      c.lineTo(cx + (r() - 0.5) * 110, cy - 34 - r() * 44);
      c.stroke();
    }
    if (label) G.pill(c, label[0], label[1], label[2], label[3] || '', label[4] || 16, 'left');
  };

  /* Reed / salt-grass clump, lit from left, shadow to right. */
  G.reeds = function (c, x, y, s, seed, tone) {
    var r = G.rng(seed), i;
    G.shadow(c, x, y, 44 * s, 9 * s, 0.22);
    c.save(); c.lineCap = 'round';
    for (i = 0; i < 17; i++) {
      var dx = (r() - 0.5) * 30 * s, h = (30 + r() * 42) * s;
      var lean = 7 * s + r() * 12 * s;
      c.strokeStyle = tone || (r() > 0.5 ? '#7d8f3e' : '#a9a24b');
      c.lineWidth = (1.6 + r() * 1.8) * s;
      c.beginPath(); c.moveTo(x + dx, y);
      c.quadraticCurveTo(x + dx + lean * 0.3, y - h * 0.6, x + dx + lean, y - h);
      c.stroke();
      if (r() > 0.62) {
        c.fillStyle = '#8a5a33';
        c.beginPath();
        c.ellipse(x + dx + lean, y - h - 4 * s, 2.6 * s, 6.5 * s, 0.24, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.restore();
  };

  /* Flag post, scale by depth; flag streams right (wind + motion). */
  G.flagPost = function (c, x, y, s, col) {
    G.shadow(c, x, y, 52 * s, 8 * s, 0.25);
    c.strokeStyle = '#5d3b26'; c.lineWidth = 3.4 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 58 * s); c.stroke();
    c.fillStyle = col || '#f2b63c';
    c.beginPath();
    c.moveTo(x, y - 58 * s);
    c.quadraticCurveTo(x + 22 * s, y - 54 * s, x + 36 * s, y - 47 * s);
    c.quadraticCurveTo(x + 20 * s, y - 43 * s, x, y - 40 * s);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,45,25,0.6)'; c.lineWidth = 1.2 * s; c.stroke();
  };

  /* Film grain overlay, pre-rendered once. */
  var grain = null;
  G.grain = function (c) {
    if (!grain) {
      grain = document.createElement('canvas');
      grain.width = 320; grain.height = 180;
      var gc = grain.getContext('2d'), r = G.rng(4242), i;
      for (i = 0; i < 9000; i++) {
        gc.fillStyle = r() > 0.5 ? 'rgba(255,250,235,0.16)' : 'rgba(40,20,16,0.14)';
        gc.fillRect(r() * 320, r() * 180, 1.3, 1.3);
      }
    }
    c.save(); c.globalAlpha = 0.5;
    var pat = c.createPattern(grain, 'repeat');
    c.fillStyle = pat; c.fillRect(0, G.HUD, 1280, G.FOOT - G.HUD);
    c.restore();
    /* warm vignette, light from left */
    var v = c.createRadialGradient(300, 300, 240, 640, 380, 980);
    v.addColorStop(0, 'rgba(255,214,140,0.10)');
    v.addColorStop(1, 'rgba(30,16,28,0.20)');
    c.fillStyle = v; c.fillRect(0, G.HUD, 1280, G.FOOT - G.HUD);
  };
})();
