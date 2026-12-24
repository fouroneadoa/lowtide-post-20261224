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
