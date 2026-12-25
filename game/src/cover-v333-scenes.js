/* THE SALT LEDGER v3.33 — scenes, written fresh from spec.
   Panel+minimap area budget (1280x720=921600px): map 250x150=37500;
   cover/gate panel 292x298=87016 -> 13.51%; climax 292x243=70956
   -> 11.77%; trophy 292x342=99864 -> 14.90%. All <=15%.
   Sums: 980=4x150+9x35+65 · 90=150-60 · 645=150+175+280+40 ·
   2075=750+90+490+440+185+120. Scope: 12x4=48, 12x2=24,
   144x2=288, 6+30=36, shown in every footer. */
(function () {
  'use strict';
  var G = window.SL3, V = G.v333;
  var MAP = { x: 1014, y: 56, w: 250, h: 150 };
  var PANEL = { x: 972, w: 292 };
  V.MAP333 = MAP; V.PANEL333 = PANEL;
  function hud(c, left, mid, right) {
    c.fillStyle = G.NAVY; c.fillRect(0, 0, 1280, G.HUD);
    c.fillStyle = G.GOLD; c.fillRect(0, G.HUD - 3, 1280, 3);
    G.text(c, left, 18, 24, 21, '#fff8e8', 'left', 800);
    G.text(c, mid, 640, 24, 18.5, '#cfe6ee', 'center', 700);
    G.text(c, right, 1262, 24, 21, G.GOLD, 'right', 800);
  }
  function footer(c, law) {
    c.fillStyle = G.NAVY; c.fillRect(0, G.FOOT, 1280, 720 - G.FOOT);
    c.fillStyle = G.GOLD; c.fillRect(0, G.FOOT, 1280, 3);
    G.text(c, law, 20, G.FOOT + 27, 28, G.GOLD, 'left', 800);
    G.text(c, '12×4=48 landmarks · 12×2=24 keepers', 1262, G.FOOT + 20, 15.5, '#e8dcc0', 'right', 700);
    G.text(c, '144×2=288 tide-signs · 6+30=36 tasks · 17.3 km2', 1262, G.FOOT + 46, 15.5, '#e8dcc0', 'right', 700);
  }
  function minimap(c) {
    var x = MAP.x, y = MAP.y, w = MAP.w, h = MAP.h, r = G.rng(777), i;
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.45)'; c.shadowBlur = 10; c.shadowOffsetY = 4;
    G.rr(c, x, y, w, h, 10);
    c.fillStyle = V.grad(c, x, y, x + w, y + h, [[0, '#f6dfae'], [0.5, '#eebd8d'], [1, '#df9a72']]);
    c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0; c.clip();
    var pans = ['#f2c184', '#e8a58e', '#a8d8cf', '#f6e3bc', '#e5b7a0', '#9fd0d4',
                '#f0c493', '#dfa184', '#bfe0d8', '#eebd8d', '#e7b7a0', '#f2d3a4'];
    for (i = 0; i < 12; i++) {
      c.globalAlpha = 0.75; c.fillStyle = pans[i];
      c.beginPath();
      c.ellipse(x + (i % 4) * (w / 4) + w / 8 + (r() - 0.5) * 12,
                y + 24 + ((i / 4) | 0) * ((h - 24) / 3) + (h - 24) / 6,
                w / 7.4, (h - 24) / 5.2, r() * 0.8 - 0.4, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
    c.strokeStyle = '#17808c'; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 8, y + h - 16);
    c.bezierCurveTo(x + 66, y + h - 50, x + 92, y + 84, x + 160, y + 64);
    c.bezierCurveTo(x + 198, y + 54, x + 218, y + 40, x + w - 6, y + 36); c.stroke();
    var dest = [x + 186, y + 52], start = [x + 50, y + h - 30];
    G.curveLine(c, start, [x + 104, y + 96], dest, '#fff6dd', 5);
    G.curveLine(c, start, [x + 142, y + h - 26], [x + 216, y + 82], '#7a3b2e', 4.4);
    G.curveLine(c, start, [x + 42, y + 82], [x + 114, y + 46], '#0f6e7c', 4.4);
    G.curveLine(c, [x + 14, y + h - 10], [x + 32, y + h - 22], start, '#17303a', 3.6, [5, 5]);
    [[50, 112], [114, 46], [186, 52], [216, 82], [80, 74], [150, 104], [34, 52], [204, 116]]
      .forEach(function (p, j) {
        c.fillStyle = j === 2 ? '#c0392b' : '#fff8e8';
        c.beginPath(); c.arc(x + p[0], y + p[1], j === 2 ? 6 : 4.2, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#7a4c2a'; c.lineWidth = 1.6; c.stroke();
      });
    c.strokeStyle = '#5d3b26'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(dest[0], dest[1]); c.lineTo(dest[0], dest[1] - 16); c.stroke();
    G.poly(c, [[dest[0], dest[1] - 16], [dest[0] + 14, dest[1] - 12], [dest[0], dest[1] - 8]], '#c0392b');
    c.save(); c.translate(start[0], start[1]); c.rotate(-0.7);
    G.poly(c, [[13, 0], [-8, -8], [-4, 0], [-8, 8]], '#c0392b', '#fff8e8', 1.8);
    c.restore();
    c.strokeStyle = 'rgba(192,57,43,0.55)'; c.lineWidth = 2;
    c.beginPath(); c.arc(start[0], start[1], 14, 0, Math.PI * 2); c.stroke();
    G.text(c, 'Saltgate', x + 20, y + 44, 12.5, '#5d3b26', 'left', 800);
    G.text(c, 'Bell Causeway', x + 102, y + 35, 12.5, '#5d3b26', 'left', 800);
    G.text(c, 'Brinewick', x + 62, y + h - 18, 12.5, '#5d3b26', 'left', 800);
    G.text(c, 'Postmere', x + w - 64, y + h - 14, 12.5, '#5d3b26', 'left', 800);
    c.restore();
    G.rr(c, x, y, w, h, 10); c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY; G.rr(c, x, y, w, 24, 10); c.fill(); c.fillRect(x, y + 13, w, 11);
    G.text(c, 'THE FLATS · 144 routes', x + 12, y + 13, 14.5, '#fff8e8', 'left', 800);
    G.text(c, 'N ↑', x + w - 12, y + 13, 14.5, G.GOLD, 'right', 800);
  }
  var ROWS = [
    { k: 'A', name: 'CAUSEWAY', price: '+120', col: '#b07a1e', bg: '#fbf0d2',
      line: '2.7 km · 14 min · −2 salt', win: 'WINS when stamina is low (21)' },
    { k: 'B', name: 'MUDCUT', price: '+150', col: '#a63d2c', bg: '#fbe3d8',
      line: '1.8 km · 9 min · −18 stamina', win: 'WINS for points — letter wet −60' },
    { k: 'C', name: 'REED BOAT', price: '+135', col: '#14606b', bg: '#dff0ec',
      line: '3.1 km · 17 min · −1 salt', win: 'WINS when salt is nearly gone (3)' }
  ];
  function pricePanel(c, y, title, sub, foot, selected) {
    var x = PANEL.x, w = PANEL.w, h = 298;
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 14); c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY; G.rr(c, x, y, w, 46, 14); c.fill(); c.fillRect(x, y + 30, w, 16);
    G.text(c, title, x + 15, y + 17, 17.5, '#fff8e8', 'left', 800);
    G.text(c, sub, x + 15, y + 36, 13.5, '#f2cf8a', 'left', 700);
    ROWS.forEach(function (row, i) {
      var top = y + 54 + i * 72;
      G.rr(c, x + 9, top, w - 18, 65, 10);
      c.fillStyle = row.bg; c.fill();
      c.strokeStyle = row.col; c.lineWidth = selected === row.k ? 4.4 : 2; c.stroke();
      c.fillStyle = row.col;
      c.beginPath(); c.arc(x + 32, top + 21, 14, 0, Math.PI * 2); c.fill();
      G.text(c, row.k, x + 32, top + 22, 16, '#fff8e8', 'center', 800);
      G.text(c, row.name, x + 54, top + 21, 20, G.INK, 'left', 800);
      G.text(c, row.price, x + w - 16, top + 21, 23, row.col, 'right', 800);
      G.text(c, row.line, x + 54, top + 42, 14.5, '#5d4632', 'left', 700);
      G.text(c, row.win, x + 16, top + 56, 13, row.col, 'left', 800);
    });
    G.text(c, foot, x + w / 2, y + h - 14, 14, G.INK, 'center', 800);
    c.restore();
  }
  function ledgerPanel(c, y, h, title, sub, lines, total, decisions) {
    var x = PANEL.x, w = PANEL.w;
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 14); c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY; G.rr(c, x, y, w, 44, 14); c.fill(); c.fillRect(x, y + 28, w, 16);
    G.text(c, title, x + 15, y + 16, title.length > 26 ? 14.5 : 16.5, '#fff8e8', 'left', 800);
    G.text(c, sub, x + 15, y + 34, 13, '#f2cf8a', 'left', 700);
    var lh = lines.length > 4 ? 27 : 22;
    lines.forEach(function (l, i) {
      var ly = y + 62 + i * lh;
      if (i % 2 === 0) { c.fillStyle = 'rgba(242,182,60,0.15)'; c.fillRect(x + 8, ly - 11, w - 16, 22); }
      G.text(c, l[0], x + 15, ly, 14, G.INK, 'left', 700);
      G.text(c, l[1], x + w - 62, ly, 12.5, '#8a6a44', 'right', 700);
      G.text(c, String(l[2]), x + w - 15, ly, 15.5, G.INK, 'right', 800);
    });
    var ty = y + 62 + lines.length * lh + 4;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 14, ty - 13); c.lineTo(x + w - 14, ty - 13); c.stroke();
    G.text(c, 'TOTAL', x + 15, ty + 5, 18, G.INK, 'left', 800);
    G.text(c, String(total), x + w - 15, ty + 5, 25, '#a63d2c', 'right', 800);
    var dy = ty + 30;
    G.text(c, 'DECISIONS THAT MATTERED', x + 15, dy, 13.5, '#14606b', 'left', 800);
    decisions.forEach(function (d, i) {
      G.text(c, '· ' + d, x + 15, dy + 20 + i * 20, 13, '#4a3828', 'left', 700);
    });
    c.restore();
  }
  V.hud333 = hud; V.footer333 = footer; V.minimap333 = minimap;
  V.pricePanel333 = pricePanel; V.ledgerPanel333 = ledgerPanel;
  /* shared world stack; keepOut protects panel/map/card/tags from mass */
  V.backdrop = function (c, seed, kind) {
    V.streakSky(c, seed, kind === 'trophy');
    G.ground(c, seed, 0);
    if (kind === 'gate') {
      V.settlement(c, seed + 3, 1180);
      V.roads(c, false);
      V.gateArch(c);
    } else {
      V.settlement(c, seed + 3, 655);
      V.roads(c, kind === 'climax');
      if (kind === 'trophy') V.bunting(c);
    }
    var keep = [[960, 44, 320, 560], [12, 436, 252, 200], [522, 330, 128, 318]];
    var n = V.saltMass(c, seed + 11, keep);
    V.pile(c, 856, 438, 104, 48, seed + 901);
    V.pile(c, 842, 646, 128, 62, seed + 903); V.sack(c, 936, 644, 58, 88, seed + 904);
    V.sack(c, 872, 560, 48, 66, seed + 905); V.pile(c, 516, 646, 124, 56, seed + 906);
    V.sack(c, 676, 646, 54, 80, seed + 907); V.pile(c, 148, 646, 118, 52, seed + 908);
    V.pile(c, 8, 386, 84, 40, seed + 909); V.sack(c, 44, 372, 40, 56, seed + 910);
    n += 9;
    /* reeds + flag posts in the near layer */
    [[352, 632], [896, 618], [120, 640], [660, 640]].forEach(function (p, i) {
      G.reeds(c, p[0], p[1], 0.9, seed + i * 7);
    });
    G.grain(c);
    return n;
  };
})();
/* ---- v3.33 four frames ---- */
(function () {
  'use strict';
  var G = window.SL3, V = G.v333;
  function pill(c, x, y, name, km, size) { G.pill(c, x, y, name, km || '', size || 16, 'center'); }
  function tags(c, a, b, cc) {
    G.routeTag(c, a[0], a[1], 'A', '+120', a[2], '#b07a1e', 21);
    G.routeTag(c, b[0], b[1], 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 21);
    G.routeTag(c, cc[0], cc[1], 'C', '+135', cc[2], '#14606b', 21);
  }
  G.sceneCover = function (c, state) {
    state = state || {};
    V.backdrop(c, 331, 'cover');
    V.smallKeeper(c, 66, 444, 104, '#7a4a6e', '#3a2a4a');
    V.mara(c, {});
    V.recipient(c, { coat: ['#4a7ab5', '#2e5a8a', '#1c3454'], hat: '#22344e' });
    V.envelope(c, 606, 472, 138, -0.04, false);
    V.hand(c, 652, 504, 0.95, -1, '#e0a878'); V.hand(c, 566, 510, 0.9, 1, '#e8a878');
    V.letterCard(c, 5, 'for Keeper Bao', 'Bell Causeway · 5 dry', '#c0392b');
    V.saltPlaque(c, 54, 592);
    tags(c, [612, 336, '2.7 km · 14 min'], [874, 486, ''], [150, 414, '3.1 km · 17 min']);
    pill(c, 640, 110, 'Bell Causeway', '2.7 km', 17);
    pill(c, 385, 194, 'Marsh Chapel', '1.9 km');
    pill(c, 806, 194, 'Causeway End', '4.2 km');
    pill(c, 884, 252, 'Saltgate', '5.6 km', 15);
    pill(c, 106, 270, 'Post House', 'gone', 15);
    pill(c, 372, 228, 'Mara Venn, 17', 'letter 5 of 6', 16);
    pill(c, 762, 228, 'Keeper Bao', '', 16);
    pill(c, 902, 330, 'Salt store', '', 15);
    V.minimap333(c);
    V.pricePanel333(c, 254, 'CHOOSE — no choice, no road',
      'to Bell Causeway · Ysolde waits', '980 = 4×150 + 9×35 + 65 · salt 3', state.selected);
    V.hud333(c, 'Letter 5 of 6 · 10:56',
      'Widow Sabel waits — via Bell Causeway 2.7 km',
      'score 980 · salt 3 · tide 12:40 · 104 min');
    V.footer333(c, 'SALT IS MONEY — THE ROAD MELTS BEHIND YOU');
  };
  G.sceneClimax = function (c) {
    V.backdrop(c, 447, 'climax');
    V.smallKeeper(c, 66, 444, 104, '#14606b', '#0f3a42');
    V.smallKeeper(c, 918, 452, 96, '#b07a1e', '#5d3a10');
    V.mara(c, {});
    V.recipient(c, { coat: ['#4a7ab5', '#2e5a8a', '#1c3454'], hat: '#22344e', lean: -0.035 });
    V.envelope(c, 606, 472, 138, 0.05, true);
    V.hand(c, 652, 504, 0.95, -1, '#e0a878'); V.hand(c, 566, 510, 0.9, 1, '#e8a878');
    V.letterCard(c, 5, 'for Keeper Bao', 'Bell Causeway · 5 wet', '#14606b');
    V.saltPlaque(c, 54, 592);
    G.routeTag(c, 596, 382, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 22);
    G.stamp(c, 212, 254, 'LETTER WET −60', '#a63d2c', -0.09);
    pill(c, 640, 110, 'Bell Causeway', '0.8 km', 17);
    pill(c, 806, 194, 'Causeway End', 'gone', 15);
    pill(c, 158, 322, 'Salt caravan', 'hauling out', 15);
    pill(c, 150, 424, 'Petter hauls salt', '', 15);
    pill(c, 612, 300, 'Keeper Ysolde', 'haul-out!', 15);
    pill(c, 762, 228, 'Keeper Bao hauls', '', 16);
    pill(c, 502, 226, 'Mara Venn, 17', 'letter 5 of 6', 16);
    V.minimap333(c);
    V.ledgerPanel333(c, 306, 243, 'THE MUDCUT TAKES ITS PRICE', 'the tide collects in person',
      [['letter 5, now wet', '150 − 60', 90], ['keeper haul-out fee', 'paid in salt', 0],
       ['Mudcut route bonus', 'lost to the mud', 0], ['salt kept for the gate', '3 kept', 0]],
      90, ['Mudcut: 9 min saved, wet −60', 'Ysolde haul-out: paid in salt, not score']);
    V.hud333(c, 'Letter 5 of 6 · 11:47',
      'The tide is on the mudcut — Ysolde hauls her out',
      'score 980 · salt 3 · stam 3 · 53 min');
    V.footer333(c, 'THE TIDE EATS THE ROAD — AND THE LETTER PAYS −60');
  };
  G.sceneGate = function (c) {
    V.backdrop(c, 559, 'gate');
    V.smallKeeper(c, 84, 444, 100, '#7a4a6e', '#3a2a4a');
    V.smallKeeper(c, 150, 452, 84, '#14606b', '#0f3a42');
    V.mara(c, {});
    V.recipient(c, { coat: ['#9a6ab5', '#6e4488', '#3f2654'], hat: '#33204a',
                     scarf: '#f2b63c', hair: '#241820' });
    V.envelope(c, 606, 472, 138, -0.03, false);
    V.hand(c, 652, 504, 0.95, -1, '#e0a878'); V.hand(c, 566, 510, 0.9, 1, '#e8a878');
    V.letterCard(c, 2, 'SALT GATE toll', 'paid 2 salt · 2 dry', '#6e4488');
    V.saltPlaque(c, 54, 592);
    tags(c, [612, 392, 'pay 2 salt'], [874, 512, ''], [150, 414, '3.1 km · reed boat']);
    pill(c, 150, 150, 'salt-flag line', '', 15);
    pill(c, 150, 204, 'Toll Bell', '1.1 km', 15);
    pill(c, 178, 256, 'Saltgate queue', 'waiting on tide', 15);
    pill(c, 720, 110, 'Saltgate Arch', '2.2 km', 17);
    pill(c, 890, 360, 'Gatekeeper Hut', '0.4 km', 14);
    pill(c, 372, 228, 'Mara Venn, 17', 'letter 2 of 6', 16);
    pill(c, 762, 180, 'Sister Anselma', 'keeper', 16);
    V.minimap333(c);
    V.pricePanel333(c, 254, 'THE SALTGATE TOLL',
      'Sister Anselma stamps, or the tide does',
      '645 = 150 + 175 + 280 + 40 · salt 5', null);
    V.hud333(c, 'Letter 2 of 6 · 08:41',
      'Sister Anselma waits at the Saltgate Arch',
      'score 645 · salt 5 · stam 34 · tide 12:40');
    V.footer333(c, 'EVERY GATE HAS A PRICE — PAY IT BEFORE THE TIDE DOES');
  };
  G.sceneTrophy = function (c) {
    V.backdrop(c, 673, 'trophy');
    V.smallKeeper(c, 120, 446, 108, '#7a4a6e', '#3a2a4a');
    V.smallKeeper(c, 926, 640, 150, '#b07a1e', '#5d3a10');
    V.mara(c, {});
    V.recipient(c, { coat: ['#3fa8a0', '#247a76', '#14424a'], hat: '#173a3e',
                     scarf: '#e2725b', hair: '#1e1a16' });
    V.envelope(c, 606, 472, 138, -0.05, false);
    V.hand(c, 652, 504, 0.95, -1, '#e0a878'); V.hand(c, 566, 510, 0.9, 1, '#e8a878');
    V.letterCard(c, 6, 'FINAL PAGE', 'letter 6 · home dry', '#14606b');
    V.saltPlaque(c, 54, 592);
    c.save(); c.translate(232, 290); c.rotate(-0.05);
    c.shadowColor = 'rgba(60,30,20,0.4)'; c.shadowBlur = 9; c.shadowOffsetY = 4;
    G.rr(c, -162, -29, 324, 58, 9);
    c.fillStyle = 'rgba(253,246,224,0.96)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#14606b'; c.lineWidth = 3.4; c.stroke();
    G.text(c, '6 LETTERS HOME', 0, 1, 33, '#14606b', 'center', 800);
    c.restore();
    pill(c, 250, 198, 'Last Post Box', '0.3 km', 15);
    pill(c, 640, 198, 'Mere Keeper House', 'Postmere', 15);
    pill(c, 640, 148, 'Far Channel Light', '0.9 km', 15);
    pill(c, 180, 356, 'Postmere caravan', 'salt brought in', 15);
    pill(c, 150, 424, 'Widow Sabel', '', 15);
    pill(c, 912, 452, 'Tomas, reed-man', '', 14.5);
    pill(c, 372, 228, 'Mara Venn, 17', '6 of 6 delivered', 16);
    pill(c, 762, 228, 'Mere Keeper Ilya', 'reads it aloud', 15);
    V.minimap333(c);
    V.ledgerPanel333(c, 214, 342, 'THE SALT LEDGER — FINAL PAGE',
      'every road gone, every letter home',
      [['5 sealed letters delivered dry', '5 × 150', 750],
       ['1 sealed letter delivered wet', '150 − 60', 90],
       ['14 landmarks sighted', '14 × 35', 490],
       ['11 parcels signed for', '11 × 40', 440],
       ['route bonuses banked', 'priced · chosen', 185],
       ['tide bonus, home early', '38 min spare', 120]],
      2075, ['Bellmarsh Mudcut: 9 min saved, wet −60', 'Reed Boat: −1 salt, +135, letter dry']);
    V.hud333(c, '6 of 6 letters · 12:02',
      'Ilya reads the last page aloud to the mere',
      'FINAL 2075 · salt 1 · 38 min spare');
    V.footer333(c, 'SHE CROSSED ON ROADS THAT NO LONGER EXIST');
  };
})();
