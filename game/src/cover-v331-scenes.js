/* v3.31 scenes — fresh layout from spec on the densified world.
   Same priced decision in every frame (A +120 causeway / B +150-60
   LETTER WET 9 min / C +135 reed boat), sums 980 / 645 / 90 / 2075,
   scope-proof in every footer, one SALT plaque per frame, small
   LETTER card parked off the road axis. Every label/tag/panel rect
   is registered in window.__V331_AUDIT so overlaps are measured,
   not eyeballed. Panel + minimap together stay under 15%. */
(function () {
  'use strict';
  var V = window.__V331, G = window.SL3;
  if (!V || !G) return;
  var rects = [], sceneName = '';
  function reg(name, x, y, w, h) { rects.push({ name: name, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }); }
  function font(c, px, bold, italic) { c.font = (italic ? 'italic ' : '') + (bold ? 'bold ' : '') + px + 'px Georgia,serif'; }
  function text(c, s, x, y, px, col, align, bold, italic) {
    font(c, px, bold, italic); c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'middle'; c.fillText(s, x, y);
  }
  function label(c, x, y, main, gold) {
    font(c, 19, true); var w1 = c.measureText(main).width;
    var w2 = gold ? c.measureText(' ' + gold).width : 0;
    var w = w1 + w2 + 30, h = 34; // 15px padding each side
    V.rr(c, x, y, w, h, 9, 'rgba(16,42,52,0.92)');
    c.strokeStyle = 'rgba(232,196,106,0.65)'; c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(x, y, w, h, 9); c.stroke();
    text(c, main, x + 15, y + h / 2 + 1, 19, '#fdf6e2', 'left', true);
    if (gold) text(c, ' ' + gold, x + 15 + w1, y + h / 2 + 1, 19, '#e8c46a', 'left', true);
    reg('label:' + main, x, y, w, h); return w;
  }
  function tag(c, x, y, letter, top, bottom, bg) {
    var w = letter === 'B' ? 256 : 198, h = 68;
    V.rr(c, x, y, w, h, 12, bg);
    c.strokeStyle = 'rgba(253,246,226,0.85)'; c.lineWidth = 2.4;
    c.beginPath(); c.roundRect(x, y, w, h, 12); c.stroke();
    V.ell(c, x + 30, y + h / 2, 19, 19, '#fdf6e2');
    text(c, letter, x + 30, y + h / 2 + 1, 24, bg, 'center', true);
    text(c, top, x + 60, y + 21, 27, '#fdf6e2', 'left', true);
    text(c, bottom, x + 60, y + 49, 19, '#ffe9b8', 'left', true);
    reg('tag:' + letter, x, y, w, h);
  }
  function banner(c, x, y, s, col, rot) {
    font(c, 38, true); var w = c.measureText(s).width + 44, h = 62;
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot || 0);
    V.rr(c, -w / 2, -h / 2, w, h, 12, '#fdf6e2');
    c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 12); c.stroke();
    text(c, s, 0, 2, 38, col, 'center', true); c.restore();
    reg('banner:' + s, x, y, w, h);
  }
  function letterCard(c, x, y, line2, line3, seal) {
    var w = 198, h = 136;
    V.poly(c, [[x + 8, y + h], [x + w + 26, y + h + 12], [x + w + 26, y + h + 22], [x + 30, y + h + 8]], 'rgba(90,45,30,0.3)');
    V.rr(c, x, y, w, h, 10, '#fdf6e2');
    c.strokeStyle = '#8a5a38'; c.lineWidth = 3; c.beginPath(); c.roundRect(x, y, w, h, 10); c.stroke();
    c.strokeStyle = 'rgba(138,90,56,0.55)'; c.lineWidth = 1.6; c.setLineDash([6, 5]);
    c.strokeRect(x + 9, y + 9, w - 18, h - 18); c.setLineDash([]);
    text(c, 'LETTER', x + w / 2, y + 34, 34, '#17323e', 'center', true);
    text(c, line2, x + w / 2, y + 68, 21, '#b03a2a', 'center', true);
    text(c, line3, x + (w-24) / 2, y + 96, 16, '#5d4a34', 'center', false, true);
    V.ell(c, x + w - 30, y + h - 28, 19, 19, '#b03a2a');
    text(c, seal, x + w - 30, y + h - 27, 20, '#fdf6e2', 'center', true);
    reg('letter-card', x, y, w, h);
  }
  function minimap(c) {
    var x = 1038, y = 54, w = 220, h = 128;
    V.rr(c, x, y, w, h, 12, '#17323e');
    text(c, 'THE FLATS · 144 routes', x + 14, y + 17, 14, '#fdf6e2', 'left', true);
    text(c, 'N ↑', x + w - 14, y + 17, 15, '#e8c46a', 'right', true);
    V.rr(c, x + 8, y + 30, w - 16, h - 40, 8, '#efdcb4');
    var routes = [['#b03a2a', 96], ['#2e7f86', 108], ['#7d5a8a', 120]];
    for (var i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(x + 16, y + routes[i][1] - 34);
      c.quadraticCurveTo(x + w * 0.55, y + routes[i][1] - 52, x + w - 24, y + 44 + i * 8);
      c.strokeStyle = routes[i][0]; c.lineWidth = 3.4; c.stroke();
    }
    var dots = [[34, 82], [78, 72], [122, 60], [164, 50], [196, 42]];
    for (i = 0; i < dots.length; i++) { V.ell(c, x + dots[i][0], y + dots[i][1], 5, 5, '#fdf6e2'); c.strokeStyle = '#5d3d24'; c.lineWidth = 1.6; c.beginPath(); c.arc(x + dots[i][0], y + dots[i][1], 5, 0, 6.2832); c.stroke(); }
    text(c, 'Saltgate', x + 16, y + 48, 13, '#5d4a34', 'left', false, true);
    text(c, 'Postmere', x + w - 16, y + h - 16, 13, '#5d4a34', 'right', false, true);
    reg('minimap', x, y, w, h); return w * h;
  }
  function panelShell(c, y, h, title, sub) {
    var x = 990, w = 268;
    V.rr(c, x, y, w, h, 14, 'rgba(16,42,52,0.96)');
    c.strokeStyle = 'rgba(232,196,106,0.7)'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(x, y, w, h, 14); c.stroke();
    font(c,19,true); var tpx = c.measureText(title).width > w-32 ? Math.floor(19*(w-32)/c.measureText(title).width) : 19;
    text(c, title, x + 16, y + 24, tpx, '#fdf6e2', 'left', true);
    if (sub) text(c, sub, x + 16, y + 47, 15, '#e8c46a', 'left', false, true);
    reg('panel', x, y, w, h); return { x: x, y: y, w: w, h: h, area: w * h };
  }
  function routeCards(c, p, top) {
    var rows = [
      ['A', 'CAUSEWAY', '+120', '2.7 km · 14 min · −2 salt', 'WINS when stamina is low (21 left)', '#f7ecd2', '#b98a2e'],
      ['B', 'MUDCUT', '+150', '1.8 km · 9 min · −18 stamina', 'WINS when you need points and dare', '#f6ddd2', '#b03a2a'],
      ['C', 'REED BOAT', '+135', '3.1 km · 17 min · −1 salt', 'WINS when salt is nearly gone (3 left)', '#d8ecea', '#2e7f86']
    ];
    for (var i = 0; i < 3; i++) {
      var r = rows[i], y = top + i * 82;
      V.rr(c, p.x + 12, y, p.w - 24, 74, 10, r[5]);
      V.ell(c, p.x + 36, y + 26, 15, 15, r[6]);
      text(c, r[0], p.x + 36, y + 27, 19, '#fdf6e2', 'center', true);
      text(c, r[1], p.x + 60, y + 26, 21, '#17323e', 'left', true);
      text(c, r[2], p.x + p.w - 24, y + 26, 22, r[6], 'right', true);
      text(c, r[3], p.x + 60, y + 47, 15, '#5d4a34', 'left', false);
      text(c, r[4], p.x + 16, y + 65, 13.5, '#7a4a2a', 'left', true);
    }
  }
  function ledgerRows(c, p, top, rows, rowH) {
    for (var i = 0; i < rows.length; i++) {
      var y = top + i * (rowH + 7);
      V.rr(c, p.x + 12, y, p.w - 24, rowH, 8, '#f7ecd2');
      text(c, rows[i][0], p.x + 22, y + rowH / 2 + 1, 14.5, '#17323e', 'left', true);
      text(c, rows[i][1], p.x + p.w - 70, y + rowH / 2 + 1, 14, '#7a6248', 'right', false);
      text(c, rows[i][2], p.x + p.w - 22, y + rowH / 2 + 1, 19, '#17323e', 'right', true);
    }
  }
  function topBar(c, left, mid, right) {
    c.fillStyle = '#122e3a'; c.fillRect(0, 0, 1280, 42);
    text(c, left, 16, 22, 20, '#fdf6e2', 'left', true);
    text(c, mid, 640, 22, 20, '#fdf6e2', 'center', true);
    text(c, right, 1264, 22, 20, '#e8c46a', 'right', true);
  }
  function footer(c, slogan) {
    c.fillStyle = '#122e3a'; c.fillRect(0, 656, 1280, 64);
    text(c, slogan, 16, 689, slogan.length > 44 ? 27 : 31, '#e8c46a', 'left', true);
    text(c, '12x4=48 landmarks · 12x2=24 keepers', 1264, 677, 16, '#fdf6e2', 'right', true);
    text(c, '144x2=288 tide-signs · 6+30=36 tasks · 17.3 km2', 1264, 700, 16, '#fdf6e2', 'right', true);
  }
  function base(c, mood, plaqueSide) {
    rects = [];
    V.sky(c, mood); V.horizonTown(c, mood); V.terrain(c, mood); V.road(c, mood); V.mass(c, mood, 0);
    V.sackStack(c, plaqueSide < 0 ? 108 : 868, 648, 1.12, true);
  }
  function finish(c, panelArea, mapArea) {
    var overlaps = [];
    for (var i = 0; i < rects.length; i++) for (var j = i + 1; j < rects.length; j++) {
      var a = rects[i], b = rects[j];
      var ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      var oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ox > 0 && oy > 0) overlaps.push(a.name + ' x ' + b.name + ' ' + ox + 'x' + oy);
    }
    var audit = { scene: sceneName, panelPct: Math.round((panelArea + mapArea) / 921600 * 10000) / 100,
      overlaps: overlaps, rects: rects };
    window.__V331_AUDIT = window.__V331_AUDIT || {}; window.__V331_AUDIT[sceneName] = audit;
    try {
      var el = document.getElementById('v331-audit');
      if (!el) { el = document.createElement('div'); el.id = 'v331-audit'; el.style.display = 'none'; document.body.appendChild(el); }
      el.textContent = JSON.stringify(window.__V331_AUDIT);
    } catch (e) { /* headless audit only */ }
  }
  var MARA = { coat: '#a52f24', trousers: '#5d3d24', scarf: '#e8c46a', skin: '#e8b08a', hair: '#3a2418', dir: 1, reach: true, letter: true };
  function keeper(coat, hat, beard) {
    return { coat: coat, trousers: '#3d3a34', scarf: '#e8e0cc', skin: '#d99a6c', hair: '#4a3220', hat: hat, beard: beard, dir: -1, reach: true };
  }

  function sceneCover(c) {
    sceneName = 'cover'; base(c, 'cover', 1);
    V.person(c, 382, 650, 242, MARA);
    V.person(c, 618, 644, 228, keeper('#2e4a6b', '#6b4a34', '#8a7a68'));
    V.person(c, 742, 560, 138, { coat: '#7d5a8a', trousers: '#3d3a34', scarf: '#e8c46a', skin: '#e8b08a', hair: '#2a1c12', hat: '#8a4a34', dir: -1 });
    letterCard(c, 36, 508, 'for Keeper Bao', 'Bell Causeway · 5 dry', '5');
    tag(c, 296, 252, 'A', '+120', '2.7 km · 14 min', '#b98a2e');
    tag(c, 520, 236, 'B', '+150 −60', 'LETTER WET · 9 min', '#b03a2a');
    tag(c, 36, 360, 'C', '+135', '3.1 km · 17 min', '#2e7f86');
    label(c, 452, 104, 'Bell Causeway', '2.7 km');
    label(c, 238, 168, 'Marsh Chapel', '1.9 km');
    label(c, 36, 250, 'Post House', 'gone');
    label(c, 672, 168, 'Causeway End', '4.2 km');
    label(c, 792, 252, 'Saltgate', '5.6 km');
    label(c, 238, 344, 'Mara Venn, 17 · letter 5 of 6');
    label(c, 536, 344, 'Keeper Bao');
    label(c, 806, 360, 'Salt store');
    var mapArea = minimap(c);
    var p = panelShell(c, 272, 360, 'CHOOSE — no choice, no road', 'to Bell Causeway · Keeper Ysolde waits');
    routeCards(c, p, p.y + 62);
    text(c, '980 = 4x150 + 9x35 + 65 · salt 3', p.x + 16, p.y + 336, 16.5, '#fdf6e2', 'left', true);
    topBar(c, 'Letter 5 of 6 · 10:56', 'Widow Sabel waits — via Bell Causeway 2.7 km', 'score 980 · salt 3 · tide 12:40 · 104 min');
    footer(c, 'SALT IS MONEY — THE ROAD MELTS BEHIND YOU');
    finish(c, p.area, mapArea);
  }
  function sceneGate(c) {
    sceneName = 'gate'; base(c, 'gate', -1);
    V.gateArch(c);
    V.person(c, 292, 642, 224, MARA);
    V.person(c, 706, 638, 216, keeper('#2e5a5e', '#3d3a34', null));
    V.person(c, 470, 548, 128, { coat: '#7d5a8a', trousers: '#3d3a34', scarf: '#e8c46a', skin: '#e8b08a', hair: '#2a1c12', hat: '#6b4a34', dir: 1 });
    V.person(c, 566, 540, 118, { coat: '#96503a', trousers: '#3d3a34', scarf: '#e8e0cc', skin: '#d99a6c', hair: '#4a3220', hat: '#8a4a34', dir: 1 });
    letterCard(c, 36, 452, 'SALT GATE toll', 'paid 2 salt · 2 dry', '2');
    tag(c, 724, 392, 'A', '+120', 'pay 2 salt', '#b98a2e');
    tag(c, 700, 552, 'B', '+150 −60', 'LETTER WET · 9 min', '#b03a2a');
    tag(c, 36, 312, 'C', '+135', 'reed boat under', '#2e7f86');
    label(c, 330, 96, 'Sister Anselma - keeper');
    label(c, 640, 110, 'Saltgate Arch', '2.2 km');
    label(c, 52, 180, 'salt-flag line');
    label(c, 52, 222, 'Toll Bell', '1.1 km');
    label(c, 36, 264, 'Saltgate queue - waiting on tide');
    label(c, 742, 300, 'Gatekeeper Hut', '0.4 km');
    label(c, 240, 386, 'Mara Venn, 17 · letter 2 of 6');
    var mapArea = minimap(c);
    var p = panelShell(c, 272, 360, 'THE SALTGATE TOLL', 'Sister Anselma stamps, or the tide does');
    routeCards(c, p, p.y + 62);
    text(c, '645 = 150 + 175 + 280 + 40 · salt 5', p.x + 16, p.y + 336, 16.5, '#fdf6e2', 'left', true);
    topBar(c, 'Letter 2 of 6 · 08:41', 'Sister Anselma waits at the Saltgate Arch', 'score 645 · salt 5 · stam 34 · tide 12:40');
    footer(c, 'EVERY GATE HAS A PRICE — PAY IT BEFORE THE TIDE DOES');
    finish(c, p.area, mapArea);
  }
  function sceneClimax(c) {
    sceneName = 'climax'; base(c, 'climax', -1);
    V.cart(c, 408, 552, 1.05, -0.07);
    V.person(c, 566, 528, 146, { coat: '#7d5a8a', trousers: '#3d3a34', scarf: '#e8c46a', skin: '#e8b08a', hair: '#2a1c12', hat: '#6b4a34', dir: 1, rope: true });
    var mara = {}; for (var k in MARA) mara[k] = MARA[k]; mara.letter = false; mara.rope = true;
    V.person(c, 468, 652, 244, mara);
    var bao = keeper('#2e4a6b', '#6b4a34', '#8a7a68'); bao.rope = true;
    V.person(c, 706, 646, 230, bao);
    banner(c, 16, 216, 'LETTER WET −60', '#b03a2a', -0.045);
    tag(c, 560, 258, 'B', '+150 −60', 'LETTER WET · 9 min', '#b03a2a');
    label(c, 452, 104, 'Bell Causeway', '0.8 km');
    label(c, 360, 176, 'Marsh Chapel', 'gone');
    label(c, 416, 214, 'Mara Venn · letter 5 of 6');
    label(c, 24, 300, 'Brinewick salt caravan', 'hauling out');
    label(c, 560, 330, 'Keeper Ysolde', 'haul-out!');
    label(c, 392, 358, 'Petter hauls salt');
    label(c, 640, 386, 'Keeper Bao hauls');
    label(c, 24, 560, '53 min to flood - tide rising');
    var mapArea = minimap(c);
    var p = panelShell(c, 300, 300, 'THE MUDCUT TAKES ITS PRICE', 'the tide collects in person');
    ledgerRows(c, p, p.y + 64, [
      ['letter 5, now wet', '150 − 60', '90'],
      ['keeper haul-out fee', 'paid salt', '0'],
      ['Mudcut route bonus', 'lost', '0']
    ], 42);
    text(c, 'TOTAL', p.x + 16, p.y + 252, 26, '#fdf6e2', 'left', true);
    text(c, '90', p.x + p.w - 22, p.y + 252, 40, '#e86a4e', 'right', true);
    topBar(c, 'Letter 5 of 6 · 11:47', 'The tide is on the mudcut — Ysolde hauls her out', 'score 980 · salt 3 · stam 3 · 53 min');
    footer(c, 'THE TIDE EATS THE ROAD — AND THE LETTER PAYS −60');
    finish(c, p.area, mapArea);
  }
  function sceneTrophy(c) {
    sceneName = 'trophy'; base(c, 'trophy', 1);
    V.bunting(c);
    V.person(c, 436, 566, 156, { coat: '#96503a', trousers: '#3d3a34', scarf: '#e8e0cc', skin: '#d99a6c', hair: '#4a3220', hat: '#6b4a34', dir: 1 });
    V.person(c, 332, 634, 196, { coat: '#5a3d7a', trousers: '#3d3a34', scarf: '#e8c46a', skin: '#e8b08a', hair: '#d8d0c0', dir: 1 });
    V.person(c, 524, 652, 240, MARA);
    V.person(c, 712, 646, 226, keeper('#2e5a5e', '#3d3a34', '#d8d0c0'));
    letterCard(c, 36, 508, 'FINAL PAGE', 'letter 6 · home dry', '6');
    banner(c, 60, 236, '6 LETTERS HOME', '#2e7f86', -0.03);
    label(c, 150, 176, 'Last Post Box', '0.3 km');
    label(c, 452, 176, 'Mere Keeper House', 'Postmere');
    label(c, 748, 252, 'Far Channel Light', '0.9 km');
    label(c, 520, 312, 'Mere Keeper Ilya', 'reads it aloud');
    label(c, 24, 330, 'Postmere home caravan', 'salt brought in');
    label(c, 360, 386, 'Mara Venn, 17 - 6 of 6 delivered');
    label(c, 452, 452, 'Tomas the reed-man');
    label(c, 248, 492, 'Widow Sabel');
    var mapArea = minimap(c);
    var p = panelShell(c, 232, 408, 'THE SALT LEDGER - FINAL PAGE', 'every road gone, every letter home');
    ledgerRows(c, p, p.y + 60, [
      ['5 sealed letters dry', '5 x 150', '750'],
      ['1 sealed letter wet', '150 − 60', '90'],
      ['14 landmarks', '14 x 35', '490'],
      ['11 parcels signed for', '11 x 40', '440'],
      ['route bonuses', 'priced', '185'],
      ['tide bonus, early', '38 min', '120']
    ], 32);
    text(c, 'TOTAL', p.x + 16, p.y + 322, 24, '#fdf6e2', 'left', true);
    text(c, '2075', p.x + p.w - 22, p.y + 322, 36, '#e86a4e', 'right', true);
    text(c, 'DECISIONS THAT MATTERED', p.x + 16, p.y + 356, 15, '#e8c46a', 'left', true);
    text(c, '- Bellmarsh Mudcut: 9 min saved, wet −60', p.x + 16, p.y + 378, 13.5, '#fdf6e2', 'left', false);
    text(c, '- Reed Boat: −1 salt, +135, letter dry', p.x + 16, p.y + 396, 13.5, '#fdf6e2', 'left', false);
    topBar(c, '6 of 6 letters · 12:02', 'Ilya reads the last page aloud to the mere', 'FINAL 2075 · salt 1 · 38 min spare');
    footer(c, 'SHE CROSSED ON ROADS THAT NO LONGER EXIST');
    finish(c, p.area, mapArea);
  }
  G.sceneCover = sceneCover; G.sceneGate = sceneGate; G.sceneClimax = sceneClimax; G.sceneTrophy = sceneTrophy;
  /* Repaint once after load so fonts/first paint settle identically. */
  var sceneParam = new URLSearchParams(location.search).get('scene');
  if (sceneParam) {
    var repaint = function () {
      var cv = document.getElementById('game'); if (!cv) return;
      var ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (sceneParam === 'cover') sceneCover(ctx);
      else if (sceneParam === 'gate') sceneGate(ctx);
      else if (sceneParam === 'climax') sceneClimax(ctx);
      else if (sceneParam === 'trophy') sceneTrophy(ctx);
    };
    window.addEventListener('load', function () {
      repaint(); window.setTimeout(repaint, 60); window.setTimeout(repaint, 250);
    });
  }
})();
