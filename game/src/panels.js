/* THE SALT LEDGER v3 — HUD, minimap, price panel, footer.
   The priced decision lives IN the world (route labels on the roads);
   the panel only totals it, and stays under 30% of the frame. */
(function () {
  'use strict';
  var G = window.SL3;
  G.PANEL = { x: 948, y: 244, w: 316, h: 392 };
  G.MAP = { x: 1002, y: 56, w: 262, h: 178 };

  G.text = function (c, s, x, y, size, col, align, weight, font) {
    c.save();
    c.font = (weight || 700) + ' ' + size + 'px ' + (font || 'Georgia, serif');
    c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'middle';
    c.fillText(s, x, y);
    c.restore();
  };

  /* Top bar: live numbers, game running at full power. */
  G.hud = function (c, o) {
    c.fillStyle = G.NAVY; c.fillRect(0, 0, 1280, G.HUD);
    c.fillStyle = G.GOLD; c.fillRect(0, G.HUD - 3, 1280, 3);
    G.text(c, o.left, 18, 24, 21, '#fff8e8', 'left', 800);
    if (o.mid) G.text(c, o.mid, 640, 24, 18.5, '#cfe6ee', 'center', 700);
    G.text(c, o.right, 1262, 24, 21, G.GOLD, 'right', 800);
  };

  /* Bottom law banner + scope strip + keys. Law readable at 300px. */
  G.footer = function (c, law, scope) {
    c.fillStyle = G.NAVY; c.fillRect(0, G.FOOT, 1280, 720 - G.FOOT);
    c.fillStyle = G.GOLD; c.fillRect(0, G.FOOT, 1280, 3);
    G.text(c, law || 'SALT IS MONEY — THE ROAD MELTS BEHIND YOU',
           20, G.FOOT + 26, 29, G.GOLD, 'left', 800);
    G.text(c, scope || '12 districts · 48 landmarks · 144 priced routes · 36 tasks · 24 keepers · 17.3 km² of dissolving salt',
           20, G.FOOT + 56, 16.5, '#e8dcc0', 'left', 700);
    G.text(c, '1 2 3 choose · WASD ride · M map', 1262, G.FOOT + 56, 15, '#9fc4d4', 'right', 700);
  };

  /* Minimap = the world in miniature, same saturated palette:
     rose/cream pans, turquoise channel, three curved routes,
     named landmarks, Mara's arrow and heading. */
  G.minimap = function (c, o) {
    o = o || {};
    var m = G.MAP, x = m.x, y = m.y, w = m.w, h = m.h;
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.45)'; c.shadowBlur = 10; c.shadowOffsetY = 4;
    G.rr(c, x, y, w, h, 10);
    var g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#f6dfae'); g.addColorStop(0.5, '#eebd8d'); g.addColorStop(1, '#df9a72');
    c.fillStyle = g; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.clip();
    var r = G.rng(777), i;
    /* district pans */
    var pans = ['#f2c184', '#e8a58e', '#a8d8cf', '#f6e3bc', '#e5b7a0', '#9fd0d4',
                '#f0c493', '#dfa184', '#bfe0d8', '#eebd8d', '#e7b7a0', '#f2d3a4'];
    for (i = 0; i < 12; i++) {
      var px = x + (i % 4) * (w / 4), py = y + 24 + ((i / 4) | 0) * ((h - 24) / 3);
      c.globalAlpha = 0.75; c.fillStyle = pans[i];
      c.beginPath();
      c.ellipse(px + w / 8 + (r() - 0.5) * 14, py + (h - 24) / 6,
                w / 7.4, (h - 24) / 5.2, r() * 0.8 - 0.4, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
    /* turquoise channel winding through */
    c.strokeStyle = '#17808c'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x + 8, y + h - 18);
    c.bezierCurveTo(x + 70, y + h - 58, x + 96, y + 96, x + 168, y + 74);
    c.bezierCurveTo(x + 208, y + 62, x + 228, y + 44, x + w - 6, y + 40);
    c.stroke();
    c.strokeStyle = 'rgba(220,250,248,0.75)'; c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(x + 8, y + h - 21);
    c.bezierCurveTo(x + 70, y + h - 61, x + 96, y + 93, x + 168, y + 71);
    c.stroke();
    /* three curved routes to the destination */
    var dest = [x + 196, y + 58], start = [x + 52, y + h - 34];
    G.curveLine(c, start, [x + 108, y + 108], dest, '#fff6dd', 5);
    G.curveLine(c, start, [x + 150, y + h - 30], [x + 226, y + 92], '#7a3b2e', 4.4);
    G.curveLine(c, start, [x + 44, y + 92], [x + 120, y + 52], '#0f6e7c', 4.4);
    /* dissolved route behind Mara: dashed dark */
    G.curveLine(c, [x + 14, y + h - 12], [x + 34, y + h - 26], start, '#17303a', 3.6, [5, 5]);
    /* landmark dots + tiny towers */
    var lm = [[52, 128], [120, 52], [196, 58], [226, 92], [84, 84], [158, 118],
              [36, 58], [214, 132], [132, 140], [240, 44]];
    lm.forEach(function (p, j) {
      c.fillStyle = j === 2 ? '#c0392b' : '#fff8e8';
      c.beginPath(); c.arc(x + p[0], y + p[1], j === 2 ? 6 : 4.2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#7a4c2a'; c.lineWidth = 1.6; c.stroke();
    });
    /* destination flag */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(dest[0], dest[1]); c.lineTo(dest[0], dest[1] - 17); c.stroke();
    c.fillStyle = '#c0392b';
    G.poly(c, [[dest[0], dest[1] - 17], [dest[0] + 14, dest[1] - 13], [dest[0], dest[1] - 9]], '#c0392b');
    /* Mara arrow + heading */
    var mx = x + (o.mx == null ? 52 : o.mx), my = y + (o.my == null ? h - 34 : o.my);
    c.save(); c.translate(mx, my); c.rotate(o.heading == null ? -0.7 : o.heading);
    c.fillStyle = '#c0392b';
    G.poly(c, [[13, 0], [-8, -8], [-4, 0], [-8, 8]], '#c0392b', '#fff8e8', 1.8);
    c.restore();
    c.strokeStyle = 'rgba(192,57,43,0.55)'; c.lineWidth = 2;
    c.beginPath(); c.arc(mx, my, 15, 0, Math.PI * 2); c.stroke();
    /* names on the miniature world */
    G.text(c, 'Brinewick', x + 66, y + h - 20, 12.5, '#5d3b26', 'left', 800);
    G.text(c, 'Bell Causeway', x + 122, y + 40, 12.5, '#5d3b26', 'left', 800);
    G.text(c, 'Saltgate', x + 24, y + 54, 12.5, '#5d3b26', 'left', 800);
    G.text(c, 'Postmere', x + w - 66, y + h - 16, 12.5, '#5d3b26', 'left', 800);
    c.restore();
    /* frame + title */
    G.rr(c, x, y, w, h, 10);
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY;
    G.rr(c, x, y, w, 25, 10); c.fill();
    c.fillRect(x, y + 14, w, 11);
    G.text(c, 'THE FLATS — 144 priced routes', x + 12, y + 13, 14.5, '#fff8e8', 'left', 800);
    G.text(c, 'N ↑', x + w - 12, y + 13, 14.5, G.GOLD, 'right', 800);
  };
})();

/* ---- price panel + ledger + in-world route tags ---- */
(function () {
  'use strict';
  var G = window.SL3;

  /* Route tag planted ON the road in the world: letter chip, price,
     km/min. Halo behind so grass/water never touches the type. */
  G.routeTag = function (c, x, y, letter, price, sub, col, size) {
    size = size || 21;
    c.font = '800 ' + size + 'px Georgia, serif';
    var w = c.measureText(letter + '  ' + price).width + 34;
    if (sub) {
      c.font = '700 ' + (size - 4) + 'px Georgia, serif';
      w = Math.max(w, c.measureText(sub).width + 26);
    }
    var h = sub ? size + 30 : size + 16;
    c.save();
    c.shadowColor = 'rgba(255,244,214,0.98)'; c.shadowBlur = 12;
    G.rr(c, x - w / 2, y - h / 2, w, h, 9);
    c.fillStyle = col; c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = '#fff8e8'; c.lineWidth = 2.2; c.stroke();
    /* chip */
    c.fillStyle = '#fff8e8';
    c.beginPath(); c.arc(x - w / 2 + 20, y - (sub ? 9 : 0), 13, 0, Math.PI * 2); c.fill();
    G.text(c, letter, x - w / 2 + 20, y - (sub ? 8 : 1), 17, col, 'center', 800);
    G.text(c, price, x - w / 2 + 40, y - (sub ? 9 : 0), size, '#fff8e8', 'left', 800);
    if (sub) G.text(c, sub, x, y + size * 0.72, size - 4, '#ffe9b8', 'center', 700);
    c.restore();
    return { w: w, h: h };
  };

  /* The choice panel. Rows carry the audited payoffs:
     A +120 · B +150 −60 LETTER WET · C +135. */
  G.pricePanel = function (c, o) {
    o = o || {};
    var p = o.rect || G.PANEL, x = p.x, y = p.y, w = p.w, h = p.h;
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 14);
    c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    /* header */
    c.fillStyle = G.NAVY;
    G.rr(c, x, y, w, 52, 14); c.fill();
    c.fillRect(x, y + 34, w, 18);
    G.text(c, o.title || 'CHOOSE — no choice, no road', x + 16, y + 20, 19, '#fff8e8', 'left', 800);
    G.text(c, o.sub || 'to Bell Causeway · Keeper Ysolde waits', x + 16, y + 40, 14.5, '#f2cf8a', 'left', 700);
    var rows = o.rows || [
      { k: 'A', name: 'CAUSEWAY', price: '+120', col: '#b07a1e', bg: '#fbf0d2',
        line: '2.7 km · 14 min · −2 salt',
        win: 'WINS when stamina is low (21 left)',
        note: 'Raised salt. Slow, dry, certain.' },
      { k: 'B', name: 'MUDCUT', price: '+150', col: '#a63d2c', bg: '#fbe3d8',
        line: '1.8 km · 9 min · −18 stamina',
        win: 'WINS when you need points and dare',
        note: '+150 dry, letter wets −60 if crust gives.' },
      { k: 'C', name: 'REED BOAT', price: '+135', col: '#14606b', bg: '#dff0ec',
        line: '3.1 km · 17 min · −1 salt',
        win: 'WINS when salt is nearly gone (3 left)',
        note: 'Poled channel. Parcel free, letter dry.' }
    ];
    var ry = y + 62, rh = (h - 62 - 40) / rows.length;
    rows.forEach(function (row, i) {
      var top = ry + i * rh;
      G.rr(c, x + 10, top + 4, w - 20, rh - 9, 10);
      c.fillStyle = row.bg; c.fill();
      c.strokeStyle = row.col; c.lineWidth = (o.selected === row.k) ? 4 : 2; c.stroke();
      if (o.selected === row.k) {
        G.text(c, '▶ RIDING', x + w - 18, top + 20, 13, row.col, 'right', 800);
      }
      c.fillStyle = row.col;
      c.beginPath(); c.arc(x + 34, top + 24, 15, 0, Math.PI * 2); c.fill();
      G.text(c, row.k, x + 34, top + 25, 17, '#fff8e8', 'center', 800);
      G.text(c, row.name, x + 58, top + 24, 21, G.INK, 'left', 800);
      G.text(c, row.price, x + w - 18, top + 24, 24, row.col, 'right', 800);
      G.text(c, row.line, x + 58, top + 46, 15.5, '#5d4632', 'left', 700);
      G.text(c, row.win, x + 18, top + 66, 14, row.col, 'left', 800);
      G.text(c, row.note, x + 18, top + 84, 13.5, '#6d5540', 'left', 600);
    });
    G.text(c, o.foot || '980 = 4×150 + 9×35 + 65 · salt 3 · stam 21',
           x + w / 2, y + h - 19, 14, G.INK, 'center', 800);
    c.restore();
    return p;
  };

  /* Ledger panel: lines that visibly add to the audited total. */
  G.ledgerPanel = function (c, x, y, w, ledger, decisions) {
    var lines = ledger.lines, lh = 27;
    var h = 58 + lines.length * lh + 46 + (decisions ? decisions.length * 24 + 34 : 0);
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 14);
    c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY;
    G.rr(c, x, y, w, 50, 14); c.fill();
    c.fillRect(x, y + 32, w, 18);
    G.text(c, ledger.title, x + 16, y + 26, 17.5, '#fff8e8', 'left', 800);
    lines.forEach(function (l, i) {
      var ly = y + 74 + i * lh;
      if (i % 2 === 0) {
        c.fillStyle = 'rgba(242,182,60,0.14)';
        c.fillRect(x + 8, ly - 12, w - 16, 24);
      }
      G.text(c, l[0], x + 16, ly, 14.8, G.INK, 'left', 700);
      G.text(c, l[1], x + w - 66, ly, 13.5, '#8a6a44', 'right', 700);
      G.text(c, String(l[2]), x + w - 16, ly, 16.5, G.INK, 'right', 800);
    });
    var ty = y + 74 + lines.length * lh + 8;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 14, ty - 16); c.lineTo(x + w - 14, ty - 16); c.stroke();
    G.text(c, 'TOTAL', x + 16, ty + 6, 19, G.INK, 'left', 800);
    G.text(c, String(ledger.total), x + w - 16, ty + 6, 26, '#a63d2c', 'right', 800);
    if (decisions) {
      var dy = ty + 40;
      G.text(c, 'DECISIONS THAT MATTERED', x + 16, dy, 15, '#14606b', 'left', 800);
      decisions.forEach(function (d, i) {
        G.text(c, '· ' + d, x + 16, dy + 24 + i * 24, 13.8, '#4a3828', 'left', 700);
      });
    }
    c.restore();
    return h;
  };

  /* Big rotated stamp (LETTER WET −60). */
  G.stamp = function (c, x, y, s, col, rot) {
    c.save(); c.translate(x, y); c.rotate(rot || -0.12);
    c.font = '800 30px Georgia, serif';
    var w = c.measureText(s).width + 36;
    G.rr(c, -w / 2, -27, w, 54, 8);
    c.fillStyle = 'rgba(253,246,224,0.92)'; c.fill();
    c.strokeStyle = col; c.lineWidth = 4; c.stroke();
    G.text(c, s, 0, 1, 30, col, 'center', 800);
    c.restore();
  };
})();
