/* THE SALT LEDGER v3.34 — panels kept small so the world fills
   the frame: price/ledger panel 288x312 + minimap 262x178 is
   14.8% of the 1280x720 frame (climax ledger 288x272: 13.6%).
   Every number on a panel adds up on the same frame. */
(function () {
  'use strict';
  var G = window.SL3;
  G.PANEL334 = { x: 976, y: 246, w: 288, h: 312 };

  function panelShell(c, p, title, sub) {
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    G.rr(c, p.x, p.y, p.w, p.h, 14);
    c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY;
    G.rr(c, p.x, p.y, p.w, 48, 14); c.fill();
    c.fillRect(p.x, p.y + 32, p.w, 16);
    G.text(c, title, p.x + 15, p.y + 18, 17.5, '#fff8e8', 'left', 800);
    G.text(c, sub, p.x + 15, p.y + 37, 13.5, '#f2cf8a', 'left', 700);
    c.restore();
  }

  /* The priced choice: A +120 / B +150 −60 LETTER WET 9min /
     C +135, each row naming when it wins. Foot line is the
     audited sum for the frame. */
  G.pricePanel334 = function (c, o) {
    var p = G.PANEL334;
    panelShell(c, p, o.title, o.sub);
    var rows = [
      { k: 'A', name: 'CAUSEWAY', price: '+120', col: '#b07a1e', bg: '#fbf0d2',
        line: '2.7 km · 14 min · −2 salt', win: 'WINS when stamina is low (21)' },
      { k: 'B', name: 'MUDCUT', price: '+150', col: '#a63d2c', bg: '#fbe3d8',
        line: '1.8 km · 9 min · −18 stamina', win: 'WINS for points — letter wet −60' },
      { k: 'C', name: 'REED BOAT', price: '+135', col: '#14606b', bg: '#dff0ec',
        line: '3.1 km · 17 min · −1 salt', win: 'WINS when salt is nearly gone (3)' }
    ];
    var ry = p.y + 56, rh = (p.h - 56 - 30) / 3;
    rows.forEach(function (row, i) {
      var top = ry + i * rh;
      G.rr(c, p.x + 9, top + 3, p.w - 18, rh - 7, 10);
      c.fillStyle = row.bg; c.fill();
      c.strokeStyle = row.col; c.lineWidth = 2; c.stroke();
      c.fillStyle = row.col;
      c.beginPath(); c.arc(p.x + 32, top + 22, 14, 0, Math.PI * 2); c.fill();
      G.text(c, row.k, p.x + 32, top + 23, 16, '#fff8e8', 'center', 800);
      G.text(c, row.name, p.x + 54, top + 22, 20, G.INK, 'left', 800);
      G.text(c, row.price, p.x + p.w - 16, top + 22, 23, row.col, 'right', 800);
      G.text(c, row.line, p.x + 54, top + 43, 14.5, '#5d4632', 'left', 700);
      G.text(c, row.win, p.x + 16, top + 61, 13.5, row.col, 'left', 800);
    });
    G.text(c, o.foot, p.x + p.w / 2, p.y + p.h - 14, 14.5, G.INK, 'center', 800);
    return p;
  };

  /* Ledger: lines visibly add to the total printed under them. */
  G.ledger334 = function (c, o) {
    var p = { x: 976, y: 246, w: 288, h: o.h || 312 };
    panelShell(c, p, o.title, o.sub);
    var lh = 25;
    o.lines.forEach(function (l, i) {
      var ly = p.y + 70 + i * lh;
      if (i % 2 === 0) {
        c.fillStyle = 'rgba(242,182,60,0.15)';
        c.fillRect(p.x + 8, ly - 11, p.w - 16, 22);
      }
      G.text(c, l[0], p.x + 15, ly, 13.8, G.INK, 'left', 700);
      G.text(c, l[1], p.x + p.w - 58, ly, 12.5, '#8a6a44', 'right', 700);
      G.text(c, String(l[2]), p.x + p.w - 15, ly, 16, G.INK, 'right', 800);
    });
    var ty = p.y + 70 + o.lines.length * lh + 6;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(p.x + 14, ty - 14); c.lineTo(p.x + p.w - 14, ty - 14);
    c.stroke();
    G.text(c, 'TOTAL', p.x + 15, ty + 8, 18, G.INK, 'left', 800);
    G.text(c, String(o.total), p.x + p.w - 15, ty + 8, 27, '#a63d2c', 'right', 800);
    if (o.decisions) {
      G.text(c, 'DECISIONS THAT MATTERED', p.x + 15, ty + 36, 13.5, '#14606b', 'left', 800);
      o.decisions.forEach(function (d, i) {
        G.text(c, '· ' + d, p.x + 15, ty + 57 + i * 21, 12.8, '#4a3828', 'left', 700);
      });
    }
    return p;
  };

  /* LETTER card bottom-left, whole text clear of every edge. */
  G.letterCard334 = function (c, num, line2, line3, col) {
    var x = 24, y = 448, w = 228, h = 132;
    c.save();
    c.shadowColor = 'rgba(40,20,16,0.5)'; c.shadowBlur = 12; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 12);
    c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.setLineDash([6, 5]); c.strokeStyle = 'rgba(122,76,42,0.55)'; c.lineWidth = 1.6;
    G.rr(c, x + 7, y + 7, w - 14, h - 14, 9); c.stroke();
    c.setLineDash([]);
    G.text(c, 'LETTER', x + 18, y + 34, 36, G.INK, 'left', 800);
    c.fillStyle = col;
    c.beginPath(); c.arc(x + w - 36, y + 34, 21, 0, Math.PI * 2); c.fill();
    G.text(c, String(num), x + w - 36, y + 35, 24, '#fff8e8', 'center', 800);
    G.text(c, line2, x + 18, y + 76, 19, col, 'left', 800);
    G.text(c, line3, x + 18, y + 106, 17.5, '#4a3828', 'left', 700);
    c.restore();
  };

  /* Footer: law readable at 300px, SALT IS MONEY on every frame,
     scope-proof arithmetic bottom-right, all text ≥16px from
     the side edges and ≥20px from the bottom. */
  G.footer334 = function (c, law) {
    c.fillStyle = G.NAVY; c.fillRect(0, G.FOOT, 1280, 720 - G.FOOT);
    c.fillStyle = G.GOLD; c.fillRect(0, G.FOOT, 1280, 3);
    G.text(c, law, 20, G.FOOT + 25, 28, G.GOLD, 'left', 800);
    if (law.indexOf('SALT IS MONEY') !== 0) {
      G.text(c, 'SALT IS MONEY · every road dissolves behind you',
             20, G.FOOT + 55, 15.5, '#e8dcc0', 'left', 700);
    } else {
      G.text(c, 'six sealed letters · one morning · no way back',
             20, G.FOOT + 55, 15.5, '#e8dcc0', 'left', 700);
    }
    G.text(c, '12×4=48 landmarks · 12×2=24 keepers',
           1262, G.FOOT + 22, 15.5, '#e8dcc0', 'right', 800);
    G.text(c, '144×2=288 tide-signs · 6+30=36 tasks · 17.3 km²',
           1262, G.FOOT + 48, 15.5, '#e8dcc0', 'right', 800);
  };
})();

/* ---- big stamp + the three priced tags on the world ---- */
(function () {
  'use strict';
  var G = window.SL3;

  G.stamp334 = function (c, x, y, s, col, rot) {
    c.save(); c.translate(x, y); c.rotate(rot || -0.09);
    c.font = '800 31px Georgia, serif';
    var w = c.measureText(s).width + 38;
    c.shadowColor = 'rgba(40,20,16,0.4)'; c.shadowBlur = 9; c.shadowOffsetY = 3;
    G.rr(c, -w / 2, -28, w, 56, 8);
    c.fillStyle = 'rgba(253,246,224,0.94)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = col; c.lineWidth = 4; c.stroke();
    G.text(c, s, 0, 1, 31, col, 'center', 800);
    c.restore();
  };

  /* A/B/C priced tags planted in the world, big enough for the
     300px thumbnail: A +120, B +150 −60 LETTER WET 9 min, C +135. */
  G.tags334 = function (c, ax, ay, bx, by, cx, cy) {
    G.routeTag(c, ax, ay, 'A', '+120', '2.7 km · 14 min', '#b07a1e', 22);
    G.routeTag(c, bx, by, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 22);
    G.routeTag(c, cx, cy, 'C', '+135', '3.1 km · 17 min', '#14606b', 22);
  };
})();

/* ---- village rows, faceted salt, sacks, plaque (third pass) ---- */
(function () {
  'use strict';
  var G = window.SL3, shade = G.shade334;
  var ROOFS = ['#b03a2e', '#14606b', '#c46a2a', '#7a2e4a', '#a63d2c', '#1c6e7c'];
  var WALLS = ['#fdf0d4', '#f6e3bc', '#fbe8cf', '#f3ddba', '#fdeed6', '#f6e0c4'];

  /* Village in three depth rows; sizes shrink toward the horizon.
     Returns the number of 3-face houses/tents drawn. */
  G.village334 = function (c, seed, skip) {
    var r = G.rng(seed), n = 0;
    var rows = [
      { base: 336, w: 52, xs: [70, 168, 268, 472, 872, 962], haze: 0.55 },
      { base: 392, w: 86, xs: [56, 196, 330, 884], haze: 0.22 },
      { base: 478, w: 128, xs: [92, 918], haze: 0 }
    ];
    rows.forEach(function (row, ri) {
      row.xs.forEach(function (x, xi) {
        if (skip && skip[ri + ':' + xi]) return;
        var w = row.w * (0.88 + r() * 0.3), h = w * (0.72 + r() * 0.3);
        G.house334(c, x + (r() - 0.5) * 14, row.base + (r() - 0.5) * 8, w, h,
                   ROOFS[(r() * ROOFS.length) | 0], WALLS[(r() * WALLS.length) | 0],
                   { canvas: r() > 0.55, haze: row.haze });
        n++;
      });
    });
    return n;
  };

  /* Faceted salt pile: asymmetric apex, 4-tone facets, rake lines,
     shovel notch. No repeated stamp marks. */
  G.saltPile334 = function (c, x, base, w, h, seed) {
    var r = G.rng(seed), apex = x + (r() - 0.5) * w * 0.34, ay = base - h;
    G.shadow(c, x, base, w * 0.95, h * 0.22, 0.26);
    var tones = ['#fff8e8', '#f6e3bc', '#e9cf9f', '#d9b57e'];
    var pts = [[x - w / 2, base], [x - w * 0.3, base - h * 0.52], [apex, ay],
               [x + w * 0.32, base - h * 0.46], [x + w / 2, base]];
    for (var i = 0; i < 4; i++) {
      G.poly(c, [pts[i], pts[i + 1], [x + (r() - 0.5) * w * 0.2, base]],
             tones[i], 'rgba(150,110,70,0.35)', 1.2);
    }
    c.strokeStyle = 'rgba(170,125,80,0.5)'; c.lineWidth = 1.6; c.lineCap = 'round';
    for (i = 0; i < 5; i++) {
      var t = 0.25 + r() * 0.65;
      c.beginPath();
      c.moveTo(apex + (x - w / 2 - apex) * t, ay + (base - ay) * t);
      c.quadraticCurveTo(x, ay + (base - ay) * (t + 0.1),
                         apex + (x + w / 2 - apex) * t, ay + (base - ay) * t);
      c.stroke();
    }
    /* shovel notch + sparkle */
    G.poly(c, [[x + w * 0.12, base], [x + w * 0.2, base - h * 0.3],
               [x + w * 0.34, base]], 'rgba(190,150,100,0.55)');
    for (i = 0; i < 26; i++) {
      c.fillStyle = 'rgba(255,255,250,' + (0.4 + r() * 0.55) + ')';
      c.fillRect(x + (r() - 0.5) * w * 0.8, base - r() * h * 0.8, 2.4, 1.4);
    }
  };

  /* Salt sacks: varied silhouette, tone, fold, patch, tied neck. */
  G.sacks334 = function (c, x, base, s, seed) {
    var r = G.rng(seed);
    [[0, 0, 1], [52, 4, 0.82], [24, -34, 0.72]].forEach(function (p, j) {
      var cx = x + p[0] * s, by = base + p[1] * s, w = 62 * s * p[2], h = 52 * s * p[2];
      var tone = ['#e8d3a8', '#dfc294', '#eed9b4'][j];
      G.shadow(c, cx, by, w * 0.9, 10 * s, 0.24);
      var g = c.createLinearGradient(cx - w / 2, by - h, cx + w / 2, by);
      g.addColorStop(0, shade(tone, 1.08)); g.addColorStop(1, shade(tone, 0.74));
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(cx - w / 2, by);
      c.quadraticCurveTo(cx - w * 0.56, by - h * 0.72, cx - w * 0.16, by - h * 0.92);
      c.lineTo(cx + w * 0.16, by - h * 0.92);
      c.quadraticCurveTo(cx + w * 0.56, by - h * 0.7, cx + w / 2, by);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(110,78,48,0.6)'; c.lineWidth = 1.6; c.stroke();
      c.strokeStyle = 'rgba(110,78,48,0.45)';
      for (var i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(cx - w * 0.3 + i * w * 0.28, by - h * 0.86);
        c.quadraticCurveTo(cx - w * 0.36 + i * w * 0.3, by - h * 0.45,
                           cx - w * 0.3 + i * w * 0.3, by - 3);
        c.stroke();
      }
      c.fillStyle = shade(tone, 0.8);
      c.fillRect(cx - w * 0.17, by - h - 4 * s, w * 0.34, 9 * s);
      c.strokeStyle = '#8a5a33'; c.lineWidth = 2.4 * s;
      c.beginPath(); c.moveTo(cx - w * 0.19, by - h * 0.9);
      c.lineTo(cx + w * 0.19, by - h * 0.9); c.stroke();
      if (j === 0) {  /* stitched patch, no letter stamp */
        c.fillStyle = 'rgba(180,120,80,0.55)';
        c.fillRect(cx + w * 0.08, by - h * 0.52, w * 0.3, h * 0.3);
        c.strokeStyle = 'rgba(90,55,35,0.7)'; c.lineWidth = 1.2;
        c.setLineDash([4, 3]);
        c.strokeRect(cx + w * 0.08, by - h * 0.52, w * 0.3, h * 0.3);
        c.setLineDash([]);
      }
    });
  };

  /* The single SALT plaque per frame: carved wood, gold letters. */
  G.plaque334 = function (c, x, y) {
    c.save();
    c.shadowColor = 'rgba(40,20,16,0.45)'; c.shadowBlur = 8; c.shadowOffsetY = 3;
    G.rr(c, x, y, 112, 38, 7);
    var g = c.createLinearGradient(x, y, x, y + 38);
    g.addColorStop(0, '#8a5a33'); g.addColorStop(1, '#5d3b26');
    c.fillStyle = g; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#f2b63c'; c.lineWidth = 2; c.stroke();
    G.text(c, 'SALT', x + 56, y + 20, 23, '#ffe9b0', 'center', 800);
    c.restore();
  };
})();
