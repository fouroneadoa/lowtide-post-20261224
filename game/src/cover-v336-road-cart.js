/* THE SALT LEDGER v3.36 — wide exposed causeway + readable salt cart.
   Mechanism borrowed, content ours: the road owns the bottom centre,
   a spoked cart stands in the foreground beside Mara, saturated salt
   mass frames both corners, one left light, long shadows to the right.
   Overlay repaint only: panels/minimap/HUD/footer zones are never
   painted over; every label we touch is redrawn on top, whole. */
(function () {
  'use strict';
  var G = window.SL3;
  var V = G.v336 = {};
  V.poly = function (c, pts, fill, stroke, lw) {
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  };
  V.ell = function (c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  };
  V.line = function (c, x1, y1, x2, y2, col, lw, dash) {
    c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
    if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
  };
  V.curve = function (c, p0, p1, p2, col, lw, dash) {
    c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
    if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(p0[0], p0[1]);
    c.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); c.stroke(); c.restore();
  };
  /* deterministic grain, hand-drawn feel */
  V.grain = function (c, x0, y0, x1, y1, n, seed) {
    var s = seed || 7;
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    for (var i = 0; i < n; i++) {
      var x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
      c.fillStyle = rnd() > 0.5 ? 'rgba(90,50,25,0.16)' : 'rgba(255,250,230,0.20)';
      c.fillRect(x, y, 2.2, 2.2);
    }
  };
  /* Deeper sky wash (left of minimap only), labels redrawn after. */
  V.skyDeepen = function (c, warm) {
    var g = c.createLinearGradient(0, 48, 0, 330);
    g.addColorStop(0, warm ? 'rgba(38,92,120,0.34)' : 'rgba(30,84,116,0.38)');
    g.addColorStop(0.55, 'rgba(240,170,90,0.10)');
    g.addColorStop(1, 'rgba(240,170,90,0)');
    c.fillStyle = g; c.fillRect(0, 48, 995, 282);
    /* soft cotton clouds, lit left, shadowed right */
    [[250, 112, 62], [520, 88, 48], [845, 122, 44]].forEach(function (cl) {
      V.ell(c, cl[0] + 16, cl[1] + 10, cl[2], cl[2] * 0.30, 'rgba(190,150,130,0.35)');
      V.ell(c, cl[0], cl[1], cl[2], cl[2] * 0.32, 'rgba(255,246,226,0.62)');
      V.ell(c, cl[0] - cl[2] * 0.4, cl[1] + 6, cl[2] * 0.55, cl[2] * 0.24, 'rgba(255,250,236,0.9)');
    });
  };
  /* Saturated salt-pan mass either side of the road. */
  V.pans = function (c, seed) {
    var left = [
      [[238, 452], [468, 408], [492, 520], [300, 592], [238, 560]],
      [[252, 560], [492, 520], [478, 646], [252, 646]]
    ], right = [
      [[742, 430], [946, 404], [946, 540], [806, 580]],
      [[806, 580], [946, 540], [946, 646], [812, 646]]
    ];
    V.poly(c, left[0], '#e08a5e'); V.poly(c, left[1], '#c96a4a');
    V.poly(c, right[0], '#e8a35c'); V.poly(c, right[1], '#d97e4e');
    /* pan facet lines + brine sheen */
    V.line(c, 300, 592, 468, 408, 'rgba(120,55,35,0.45)', 3);
    V.line(c, 806, 580, 946, 404, 'rgba(120,55,35,0.4)', 3);
    V.ell(c, 368, 500, 78, 20, 'rgba(64,170,178,0.55)', -0.12);
    V.ell(c, 872, 486, 62, 17, 'rgba(64,170,178,0.5)', 0.1);
    V.ell(c, 360, 494, 52, 11, 'rgba(210,245,240,0.65)', -0.12);
    V.grain(c, 240, 410, 946, 646, 260, seed || 31);
  };
  /* Three-face house: lit front, shaded side, roof. */
  V.house3 = function (c, x, y, w, h, wall, roof) {
    V.poly(c, [[x, y], [x + w * 0.68, y], [x + w * 0.68, y - h], [x, y - h]], wall);
    V.poly(c, [[x + w * 0.68, y], [x + w, y - h * 0.22], [x + w, y - h * 1.18],
               [x + w * 0.68, y - h]], 'rgba(70,40,30,0.42)');
    V.poly(c, [[x - 8, y - h], [x + w * 0.34, y - h * 1.42], [x + w * 0.76, y - h]],
           roof, 'rgba(60,30,25,0.6)', 2.4);
    V.poly(c, [[x + w * 0.34, y - h * 1.42], [x + w + 8, y - h * 1.18],
               [x + w * 0.76, y - h]], 'rgba(40,60,66,0.55)');
    c.fillStyle = '#ffe9a8'; c.fillRect(x + w * 0.14, y - h * 0.72, w * 0.2, h * 0.3);
    c.fillStyle = 'rgba(50,30,25,0.85)';
    c.fillRect(x + w * 0.44, y - h * 0.52, w * 0.17, h * 0.52);
  };
  /* THE ROAD: wide trapezoid, exposed centre, ruts, melt pools,
     edge stones and flag posts shrinking to the tower foot. */
  V.road = function (c, bl, br, tl, tr, ty) {
    var by = 646;
    /* long shadow cast right of the raised causeway */
    V.poly(c, [[bl + 26, by], [br + 44, by], [tr + 16, ty], [tl + 12, ty]],
           'rgba(96,48,34,0.35)');
    var g = c.createLinearGradient(0, ty, 0, by);
    g.addColorStop(0, '#f7dfae'); g.addColorStop(0.55, '#f3cf8e');
    g.addColorStop(1, '#eebd76');
    V.poly(c, [[bl, by], [br, by], [tr, ty], [tl, ty]], g);
    /* centre worn pale strip */
    V.poly(c, [[bl + (br - bl) * 0.30, by], [bl + (br - bl) * 0.72, by],
               [tl + (tr - tl) * 0.70, ty], [tl + (tr - tl) * 0.32, ty]],
           'rgba(255,244,205,0.75)');
    /* wheel ruts converging */
    [0.24, 0.78].forEach(function (f) {
      V.curve(c, [bl + (br - bl) * f, by],
              [bl + (br - bl) * f + (tl - bl) * 0.45, (by + ty) / 2],
              [tl + (tr - tl) * f, ty], 'rgba(146,84,44,0.8)', 6);
      V.curve(c, [bl + (br - bl) * f - 7, by],
              [bl + (br - bl) * f + (tl - bl) * 0.45 - 5, (by + ty) / 2],
              [tl + (tr - tl) * f - 3, ty], 'rgba(255,248,220,0.8)', 2.4);
    });
    /* melt pools on the road — it dissolves as she walks */
    [[0.46, 0.80, 52], [0.62, 0.52, 34], [0.40, 0.30, 22]].forEach(function (p) {
      var y = ty + (by - ty) * p[1];
      var lx = tl + (bl - tl) * p[1], rx = tr + (br - tr) * p[1];
      var x = lx + (rx - lx) * p[0];
      V.ell(c, x + 5, y + 4, p[2], p[2] * 0.30, 'rgba(120,60,35,0.35)');
      V.ell(c, x, y, p[2], p[2] * 0.30, '#3fa8b4');
      V.ell(c, x - p[2] * 0.3, y - 3, p[2] * 0.5, p[2] * 0.15, 'rgba(220,250,246,0.85)');
    });
    /* edge stones + flag posts, both sides, shrinking far */
    [0.06, 0.30, 0.55, 0.80].forEach(function (t, i) {
      var y = by - (by - ty) * t, s = 1 - t * 0.72;
      var lx = bl + (tl - bl) * t, rx = br + (tr - br) * t;
      V.ell(c, lx - 4, y, 15 * s + 4, 8 * s + 3, '#b98a5e');
      V.ell(c, rx + 6, y, 15 * s + 4, 8 * s + 3, '#a87a52');
      V.line(c, lx - 16 * s, y, lx - 16 * s, y - 52 * s, '#5d3b26', 4 * s + 1);
      V.poly(c, [[lx - 16 * s, y - 52 * s], [lx - 16 * s + 30 * s, y - 44 * s],
                 [lx - 16 * s, y - 36 * s]], i % 2 ? '#c8432b' : '#e8a81c');
      V.line(c, rx + 18 * s, y, rx + 18 * s, y - 46 * s, '#5d3b26', 4 * s + 1);
      V.poly(c, [[rx + 18 * s, y - 46 * s], [rx + 18 * s + 26 * s, y - 39 * s],
                 [rx + 18 * s, y - 32 * s]], i % 2 ? '#e8a81c' : '#14606b');
    });
    V.grain(c, bl, ty + 30, br, by, 170, 97);
  };
  /* Faceted salt pile: bright left facet, shadow right, sparkle. */
  V.pile = function (c, cx, baseY, w, h) {
    V.ell(c, cx + w * 0.22, baseY - 4, w * 0.58, 15, 'rgba(96,48,34,0.38)');
    var apex = [cx - w * 0.06, baseY - h];
    V.poly(c, [[cx - w / 2, baseY], apex, [cx - w * 0.02, baseY]], '#fff3d4');
    V.poly(c, [apex, [cx + w / 2, baseY], [cx - w * 0.02, baseY]], '#e3b47e');
    V.poly(c, [apex, [cx + w * 0.24, baseY - h * 0.42], [cx - w * 0.02, baseY]],
           '#f6dcab');
    V.poly(c, [[cx - w * 0.34, baseY], [cx - w * 0.16, baseY - h * 0.5],
               [cx - w * 0.02, baseY]], '#fbeecb');
    V.line(c, apex[0], apex[1], cx - w * 0.02, baseY, 'rgba(150,96,58,0.55)', 2.4);
    for (var i = 0; i < 26; i++) {
      var t = (i * 37 % 100) / 100, y = baseY - h * t * 0.92;
      var spread = w * 0.44 * (1 - t);
      var x = cx - spread + ((i * 53) % 100) / 100 * spread * 1.7;
      c.fillStyle = i % 3 ? 'rgba(255,255,250,0.9)' : 'rgba(190,130,80,0.7)';
      c.fillRect(x, y, 3, 3);
    }
  };
  /* Dark saturated reeds, corner mass. */
  V.reeds = function (c, x, baseY, s, seed) {
    var cols = ['#0f5a52', '#14665a', '#1a7a66', '#0d4a4a'];
    for (var i = 0; i < 22; i++) {
      var dx = ((i * 41 + seed) % 90) - 45, h = (70 + (i * 29) % 70) * s;
      var lean = ((i * 17) % 30) - 15;
      V.curve(c, [x + dx * s, baseY], [x + (dx + lean * 0.4) * s, baseY - h * 0.6],
              [x + (dx + lean) * s, baseY - h], cols[i % 4], 4.4 * s);
      if (i % 3 === 0) V.ell(c, x + (dx + lean) * s, baseY - h - 7 * s,
                             5 * s, 13 * s, '#7a4a2a', lean * 0.01);
    }
  };
  /* Salt sacks, tilted, stacked offset — no lettering on them. */
  V.sack = function (c, x, y, w, h, rot, tone) {
    c.save(); c.translate(x, y); c.rotate(rot);
    var g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, tone || '#fdf0d0'); g.addColorStop(0.62, '#f0d5a2');
    g.addColorStop(1, '#c99a66');
    G.rr(c, -w / 2, -h / 2, w, h, h * 0.46); c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(122,76,42,0.75)'; c.lineWidth = 2.6; c.stroke();
    V.line(c, -w * 0.30, -h / 2 + 7, w * 0.30, -h / 2 + 7, 'rgba(150,96,58,0.7)', 2.4, [6, 5]);
    V.curve(c, [-w * 0.34, h * 0.16], [0, h * 0.30], [w * 0.34, h * 0.14],
            'rgba(150,96,58,0.5)', 2.2);
    c.restore();
  };
  /* Spoked wheel, big enough to read as a wheel at 300px. */
  V.wheel = function (c, x, y, r) {
    V.ell(c, x + r * 0.34, y + r * 0.88, r * 1.05, r * 0.22, 'rgba(80,40,28,0.4)');
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = '#4a2c1c'; c.lineWidth = Math.max(6, r * 0.20); c.stroke();
    c.beginPath(); c.arc(x, y, r * 0.82, 0, Math.PI * 2);
    c.strokeStyle = '#8a5a34'; c.lineWidth = 3.4; c.stroke();
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4 + 0.3;
      V.line(c, x, y, x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84,
             '#6d4526', Math.max(4, r * 0.11));
    }
    c.beginPath(); c.arc(x, y, r * 0.24, 0, Math.PI * 2);
    c.fillStyle = '#a63d2c'; c.fill();
    c.strokeStyle = '#fff3d4'; c.lineWidth = 2.6; c.stroke();
  };
  /* THE CART: two big spoked wheels, plank bed, salt sacks, pull
     handles and rope toward Mara. No SALT lettering (plaque owns it). */
  V.cart = function (c, x, baseY, s) {
    var w = 212 * s;
    /* handles reaching left to Mara's hands */
    V.line(c, x + 18 * s, baseY - 96 * s, x - 74 * s, baseY - 128 * s, '#5d3b26', 8 * s);
    V.line(c, x + 30 * s, baseY - 78 * s, x - 66 * s, baseY - 104 * s, '#7a4c2a', 6 * s);
    V.curve(c, [x - 70 * s, baseY - 124 * s], [x - 20 * s, baseY - 84 * s],
            [x + 44 * s, baseY - 96 * s], 'rgba(90,55,30,0.85)', 3.4 * s);
    /* sacks heaped on the bed */
    V.sack(c, x + w * 0.30, baseY - 152 * s, 104 * s, 62 * s, -0.10);
    V.sack(c, x + w * 0.72, baseY - 148 * s, 98 * s, 60 * s, 0.12, '#fbe8c4');
    V.sack(c, x + w * 0.50, baseY - 192 * s, 92 * s, 56 * s, -0.04);
    /* plank bed, lit top, shaded side */
    V.poly(c, [[x, baseY - 118 * s], [x + w, baseY - 118 * s],
               [x + w - 14 * s, baseY - 92 * s], [x + 14 * s, baseY - 92 * s]], '#a8703e');
    V.poly(c, [[x + 14 * s, baseY - 92 * s], [x + w - 14 * s, baseY - 92 * s],
               [x + w - 22 * s, baseY - 58 * s], [x + 22 * s, baseY - 58 * s]], '#7d4f28');
    for (var i = 1; i < 5; i++) {
      var px = x + (w / 5) * i;
      V.line(c, px, baseY - 116 * s, px - 4 * s, baseY - 60 * s, 'rgba(50,28,16,0.55)', 2.6 * s);
    }
    V.line(c, x + 16 * s, baseY - 76 * s, x + w - 16 * s, baseY - 76 * s,
           'rgba(255,220,170,0.5)', 3 * s);
    /* axle + wheels in front of the bed shadow */
    V.line(c, x + 44 * s, baseY - 44 * s, x + w - 40 * s, baseY - 40 * s, '#4a2c1c', 7 * s);
    V.wheel(c, x + 48 * s, baseY - 44 * s, 44 * s);
    V.wheel(c, x + w - 42 * s, baseY - 38 * s, 37 * s);
    return w;
  };
  /* Mara from behind (POV shoulder), plaid coat, strap, braid. */
  V.mara = function (c, cx, topY, s, coat, armTo) {
    /* coat: shoulder width ~300px at s=1 (23-24% of frame) */
    var g = c.createLinearGradient(cx - 150 * s, 0, cx + 150 * s, 0);
    g.addColorStop(0, coat[0]); g.addColorStop(0.6, coat[1]); g.addColorStop(1, coat[2]);
    V.poly(c, [[cx - 118 * s, topY + 96 * s], [cx + 118 * s, topY + 96 * s],
               [cx + 152 * s, 646], [cx - 152 * s, 646]], g);
    c.save();
    c.beginPath();
    c.moveTo(cx - 118 * s, topY + 96 * s); c.lineTo(cx + 118 * s, topY + 96 * s);
    c.lineTo(cx + 152 * s, 646); c.lineTo(cx - 152 * s, 646); c.closePath(); c.clip();
    for (var i = -4; i < 6; i++) {
      V.line(c, cx + i * 42 * s, topY + 90 * s, cx + i * 52 * s, 646,
             'rgba(70,26,20,0.4)', 7 * s);
      V.line(c, cx - 160 * s, topY + (140 + i * 52) * s, cx + 160 * s,
             topY + (140 + i * 52) * s, 'rgba(255,190,130,0.28)', 5 * s);
    }
    c.restore();
    /* satchel strap diagonal + brass buckle */
    V.line(c, cx - 96 * s, topY + 128 * s, cx + 108 * s, topY + 292 * s, '#5d3b26', 20 * s);
    V.line(c, cx - 96 * s, topY + 128 * s, cx + 108 * s, topY + 292 * s, '#8a5a34', 12 * s);
    c.save(); c.translate(cx + 6 * s, topY + 212 * s); c.rotate(0.68);
    c.strokeStyle = '#e8a81c'; c.lineWidth = 5 * s;
    c.strokeRect(-15 * s, -11 * s, 30 * s, 22 * s); c.restore();
    /* reaching arm toward the letter */
    if (armTo) {
      V.poly(c, [[cx + 96 * s, topY + 150 * s], [armTo[0], armTo[1] - 15 * s],
                 [armTo[0], armTo[1] + 17 * s], [cx + 112 * s, topY + 212 * s]], coat[1]);
      V.ell(c, armTo[0] + 8 * s, armTo[1] + 2 * s, 17 * s, 13 * s, '#e8a87e');
    }
    /* hair + braid down the back */
    V.ell(c, cx, topY + 66 * s, 56 * s, 62 * s, '#3a2418');
    for (var b = 0; b < 5; b++) {
      V.ell(c, cx + (b % 2 ? 9 : -9) * s, topY + (122 + b * 27) * s,
            17 * s, 20 * s, b % 2 ? '#4a2e1e' : '#33200f');
    }
    V.ell(c, cx, topY + 268 * s, 10 * s, 14 * s, '#c8432b');
    /* wide hat, lit left brim, shadow right */
    V.ell(c, cx + 8 * s, topY + 44 * s, 168 * s, 40 * s, 'rgba(60,32,20,0.55)');
    V.ell(c, cx, topY + 36 * s, 168 * s, 40 * s, '#8a5a30');
    V.ell(c, cx - 34 * s, topY + 30 * s, 128 * s, 30 * s, '#a8703e');
    V.poly(c, [[cx - 72 * s, topY + 34 * s], [cx - 46 * s, topY - 44 * s],
               [cx + 52 * s, topY - 44 * s], [cx + 76 * s, topY + 34 * s]], '#7d4f28');
    V.poly(c, [[cx - 72 * s, topY + 34 * s], [cx - 46 * s, topY - 44 * s],
               [cx - 6 * s, topY - 44 * s], [cx - 16 * s, topY + 34 * s]], '#96622f');
    c.fillStyle = '#a63d2c'; c.fillRect(cx - 70 * s, topY + 14 * s, 144 * s, 15 * s);
  };
  /* Recipient in strict profile: one eye, nose, lips, chin, bun. */
  V.profile = function (c, cx, topY, s, coat, hat, armTo) {
    /* coat body */
    var g = c.createLinearGradient(cx - 90 * s, 0, cx + 110 * s, 0);
    g.addColorStop(0, coat[0]); g.addColorStop(0.65, coat[1]); g.addColorStop(1, coat[2]);
    V.poly(c, [[cx - 62 * s, topY + 150 * s], [cx + 84 * s, topY + 142 * s],
               [cx + 108 * s, 646], [cx - 88 * s, 646]], g);
    V.line(c, cx - 30 * s, topY + 158 * s, cx - 44 * s, 646, 'rgba(255,240,210,0.35)', 5 * s);
    V.line(c, cx + 40 * s, topY + 150 * s, cx + 58 * s, 646, 'rgba(20,30,40,0.4)', 7 * s);
    /* buttons down the front edge */
    for (var i = 0; i < 4; i++) {
      c.beginPath(); c.arc(cx - 52 * s, topY + (196 + i * 52) * s, 6 * s, 0, Math.PI * 2);
      c.fillStyle = '#e8a81c'; c.fill();
    }
    /* arm reaching left to take the letter */
    if (armTo) {
      V.poly(c, [[cx - 56 * s, topY + 196 * s], [armTo[0], armTo[1] - 14 * s],
                 [armTo[0], armTo[1] + 16 * s], [cx - 40 * s, topY + 262 * s]], coat[1]);
      V.ell(c, armTo[0] - 6 * s, armTo[1] + 2 * s, 16 * s, 12 * s, '#eebd96');
    }
    /* neck + profile face looking left */
    c.fillStyle = '#dfa172';
    c.fillRect(cx - 26 * s, topY + 104 * s, 40 * s, 58 * s);
    c.beginPath();
    c.moveTo(cx + 44 * s, topY + 6 * s);          /* back of skull */
    c.quadraticCurveTo(cx - 34 * s, topY - 6 * s, cx - 44 * s, topY + 38 * s);
    c.lineTo(cx - 46 * s, topY + 58 * s);          /* forehead */
    c.lineTo(cx - 66 * s, topY + 84 * s);          /* nose tip */
    c.lineTo(cx - 46 * s, topY + 92 * s);          /* under nose */
    c.lineTo(cx - 52 * s, topY + 104 * s);         /* lips */
    c.lineTo(cx - 44 * s, topY + 114 * s);
    c.quadraticCurveTo(cx - 54 * s, topY + 132 * s, cx - 30 * s, topY + 140 * s);
    c.lineTo(cx + 22 * s, topY + 142 * s);         /* jaw */
    c.quadraticCurveTo(cx + 52 * s, topY + 96 * s, cx + 44 * s, topY + 6 * s);
    c.closePath();
    var fg = c.createLinearGradient(cx - 66 * s, 0, cx + 52 * s, 0);
    fg.addColorStop(0, '#f6c79c'); fg.addColorStop(0.6, '#eebd96');
    fg.addColorStop(1, '#d99a6e');
    c.fillStyle = fg; c.fill();
    c.strokeStyle = 'rgba(110,60,35,0.55)'; c.lineWidth = 2.4 * s; c.stroke();
    /* hair sweep + bun at back, one ear, ONE eye, brow, smile */
    V.poly(c, [[cx - 44 * s, topY + 40 * s], [cx - 20 * s, topY + 2 * s],
               [cx + 44 * s, topY + 6 * s], [cx + 50 * s, topY + 74 * s],
               [cx + 26 * s, topY + 58 * s], [cx - 6 * s, topY + 34 * s],
               [cx - 34 * s, topY + 52 * s]], '#2e1c12');
    V.ell(c, cx + 56 * s, topY + 66 * s, 20 * s, 24 * s, '#2e1c12');
    V.ell(c, cx + 16 * s, topY + 88 * s, 11 * s, 14 * s, '#e8a87e');
    V.ell(c, cx - 34 * s, topY + 72 * s, 6.5 * s, 8.5 * s, '#241812');
    V.ell(c, cx - 36 * s, topY + 69 * s, 2.2 * s, 2.6 * s, '#fff8e8');
    V.curve(c, [cx - 46 * s, topY + 56 * s], [cx - 34 * s, topY + 50 * s],
            [cx - 22 * s, topY + 55 * s], '#2e1c12', 4.4 * s);
    V.curve(c, [cx - 50 * s, topY + 112 * s], [cx - 40 * s, topY + 120 * s],
            [cx - 28 * s, topY + 118 * s], '#a65a3a', 3.4 * s);
    V.ell(c, cx - 26 * s, topY + 100 * s, 13 * s, 8 * s, 'rgba(230,120,90,0.4)');
    /* wide hat over the profile */
    V.ell(c, cx + 6 * s, topY + 26 * s, 138 * s, 30 * s, 'rgba(30,30,50,0.5)');
    V.ell(c, cx, topY + 18 * s, 138 * s, 30 * s, hat[1]);
    V.ell(c, cx - 30 * s, topY + 13 * s, 102 * s, 22 * s, hat[0]);
    V.poly(c, [[cx - 58 * s, topY + 16 * s], [cx - 38 * s, topY - 46 * s],
               [cx + 44 * s, topY - 46 * s], [cx + 62 * s, topY + 16 * s]], hat[1]);
    V.poly(c, [[cx - 58 * s, topY + 16 * s], [cx - 38 * s, topY - 46 * s],
               [cx - 4 * s, topY - 46 * s], [cx - 12 * s, topY + 16 * s]], hat[0]);
    c.fillStyle = '#e8a81c'; c.fillRect(cx - 52 * s, topY + 2 * s, 108 * s, 11 * s);
  };
  /* The letter, smaller and off-centre, seal star, held between hands. */
  V.letter = function (c, x, y, w, h) {
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-0.03);
    c.shadowColor = 'rgba(70,40,25,0.45)'; c.shadowBlur = 10; c.shadowOffsetY = 5;
    G.rr(c, -w / 2, -h / 2, w, h, 6);
    var g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#f0dcba');
    c.fillStyle = g; c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#b98a5e'; c.lineWidth = 2.6; c.stroke();
    V.line(c, -w / 2 + 4, -h / 2 + 4, 0, h * 0.10, 'rgba(150,96,58,0.65)', 2.4);
    V.line(c, w / 2 - 4, -h / 2 + 4, 0, h * 0.10, 'rgba(150,96,58,0.65)', 2.4);
    V.line(c, -w / 2 + 4, h / 2 - 4, -w * 0.16, h * 0.14, 'rgba(150,96,58,0.45)', 2.2);
    V.line(c, w / 2 - 4, h / 2 - 4, w * 0.16, h * 0.14, 'rgba(150,96,58,0.45)', 2.2);
    c.beginPath(); c.arc(0, h * 0.12, 19, 0, Math.PI * 2);
    c.fillStyle = '#b03a2e'; c.fill();
    c.strokeStyle = '#e8a81c'; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = '#ffd94a';
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 13;
      var px = Math.cos(a) * r, py = h * 0.12 + Math.sin(a) * r;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
    c.restore();
  };
  /* LETTER card bottom-left, whole text, >=12px from every edge. */
  V.letterCard = function (c, num, line2, line3, col) {
    var x = 24, y = 445, w = 228, h = 153;
    c.save();
    c.shadowColor = 'rgba(60,35,20,0.45)'; c.shadowBlur = 10; c.shadowOffsetY = 4;
    G.rr(c, x, y, w, h, 12); c.fillStyle = '#fdf6e0'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.setLineDash([6, 5]); c.strokeStyle = 'rgba(150,96,58,0.8)'; c.lineWidth = 2;
    G.rr(c, x + 9, y + 9, w - 18, h - 18, 9); c.stroke(); c.setLineDash([]);
    G.text(c, 'LETTER', x + 20, y + 42, 35, '#33241a', 'left', 800);
    c.beginPath(); c.arc(x + w - 36, y + 42, 21, 0, Math.PI * 2);
    c.fillStyle = col; c.fill();
    G.text(c, String(num), x + w - 36, y + 43, 25, '#fff8e8', 'center', 800);
    G.text(c, line2, x + 20, y + 88, 21, col, 'left', 800);
    G.text(c, line3, x + 20, y + 122, 20, '#33241a', 'left', 700);
    c.restore();
  };
  /* The one SALT plaque per frame, bottom-left corner. */
  V.saltPlaque = function (c) {
    var x = 24, y = 608, w = 118, h = 38;
    c.save();
    c.shadowColor = 'rgba(60,35,20,0.5)'; c.shadowBlur = 8; c.shadowOffsetY = 3;
    G.rr(c, x, y, w, h, 9);
    var g = c.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#a8703e'); g.addColorStop(1, '#7d4f28');
    c.fillStyle = g; c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#e8c88a'; c.lineWidth = 2.4; c.stroke();
    G.text(c, 'SALT', x + w / 2, y + h / 2 + 1, 25, '#fff3d4', 'center', 800);
    c.restore();
  };
})();
