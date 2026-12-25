/* v3.30 scenes: four frames on the one-point-perspective salt causeway.
   Full repaint per scene (no ghost labels from older layers), panels and
   priced tags pinned in the world, every label padded and inside frame. */
(function () {
  'use strict';
  var scene = new URLSearchParams(location.search).get('scene');
  if (['cover', 'climax', 'gate', 'trophy'].indexOf(scene) < 0) return;
  /* Scene mode only: freeze every other painter (game loop + older
     overlays load after this script). Play mode returns above, untouched. */
  var _raf = window.requestAnimationFrame.bind(window);
  var _st = window.setTimeout.bind(window);
  var _si = window.setInterval.bind(window);
  window.requestAnimationFrame = function () { return 0; };
  window.setTimeout = function () { return 0; };
  window.setInterval = function () { return 0; };
  var S = window.SALT330;
  var INK = '#17303c', GOLD = '#e8b34b', CREAM = '#fdf6e0';
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function text(c, s, x, y, font, col, align) {
    c.font = font; c.fillStyle = col; c.textAlign = align || 'left';
    c.textBaseline = 'middle'; c.fillText(s, x, y);
  }
  /* Name pill: measured, padded >=14px, clamped >=12px from every edge
     and clear of the right panel (x+w <= 940). Optional gold tail. */
  function pill(c, x, y, s, tail) {
    c.font = 'bold 16px Georgia, serif';
    var w = c.measureText(s + (tail ? ' ' + tail : '')).width + 30;
    x = Math.max(12, Math.min(x, 940 - w));
    y = Math.max(52, Math.min(y, 612));
    c.fillStyle = 'rgba(23,48,60,0.92)'; rr(c, x, y, w, 32, 9); c.fill();
    c.strokeStyle = 'rgba(232,179,75,0.75)'; c.lineWidth = 1.4; c.stroke();
    text(c, s, x + 15, y + 17, 'bold 16px Georgia, serif', CREAM);
    if (tail) text(c, tail, x + 15 + c.measureText(s + ' ').width, y + 17, 'bold 16px Georgia, serif', GOLD);
    return { x: x, y: y, w: w };
  }
  /* Priced route tag pinned on a converging route, in the world. */
  function tag(c, x, y, letter, l1, l2, bg) {
    c.font = 'bold 21px Georgia, serif';
    var w = Math.max(c.measureText(l1).width, c.measureText(l2).width) + 58;
    x = Math.max(14, Math.min(x, 940 - w));
    c.fillStyle = 'rgba(90,60,30,0.35)'; rr(c, x + 5, y + 7, w, 58, 11); c.fill();
    c.fillStyle = bg; rr(c, x, y, w, 58, 11); c.fill();
    c.strokeStyle = CREAM; c.lineWidth = 2; c.stroke();
    c.fillStyle = CREAM; c.beginPath(); c.arc(x + 24, y + 29, 15, 0, 7); c.fill();
    text(c, letter, x + 24, y + 30, 'bold 19px Georgia, serif', bg, 'center');
    text(c, l1, x + 47, y + 19, 'bold 21px Georgia, serif', '#fff');
    text(c, l2, x + 47, y + 43, 'bold 16px Georgia, serif', '#ffe9b8');
    c.strokeStyle = '#5d3d22'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x + 24, y + 58); c.lineTo(x + 24, y + 82); c.stroke();
  }
  function hud(c, left, mid, right) {
    c.fillStyle = INK; c.fillRect(0, 0, 1280, 44);
    c.fillStyle = GOLD; c.fillRect(0, 44, 1280, 3);
    text(c, left, 16, 23, 'bold 21px Georgia, serif', '#fff');
    text(c, mid, 640, 23, 'bold 20px Georgia, serif', '#eaf2ee', 'center');
    text(c, right, 1264, 23, 'bold 20px Georgia, serif', GOLD, 'right');
  }
  function footer(c, headline) {
    c.fillStyle = INK; c.fillRect(0, 648, 1280, 72);
    c.fillStyle = GOLD; c.fillRect(0, 648, 1280, 3);
    text(c, headline, 16, 676, 'bold 29px Georgia, serif', GOLD);
    text(c, '12 districts · 48 landmarks · 144 priced routes · 36 tasks · ' + '24 keepers · 17.3 km² of dissolving salt', 16, 704, '15px Georgia, serif', '#dfe9e4');
    text(c, '12x4=48 landmarks · 12x2=24 keepers', 1264, 664, 'bold 14px Georgia, serif', '#fff', 'right');
    text(c, '144x2=288 tide-signs · 6+30=36 tasks · 17.3 km2', 1264, 686, 'bold 14px Georgia, serif', '#fff', 'right');
    text(c, '1 2 3 choose · WASD ride · M map', 1264, 707, '14px Georgia, serif', '#bcd2cc', 'right');
  }
  function minimap(c) {
    var x = 1000, y = 54, w = 264, h = 178;
    c.fillStyle = INK; rr(c, x, y, w, h, 12); c.fill();
    c.fillStyle = '#f0dcb2'; rr(c, x + 4, y + 30, w - 8, h - 34, 8); c.fill();
    text(c, 'THE FLATS — 144 priced routes', x + 12, y + 16, 'bold 14px Georgia, serif', '#fff');
    text(c, 'N ↑', x + w - 14, y + 16, 'bold 14px Georgia, serif', GOLD, 'right');
    c.save(); rr(c, x + 4, y + 30, w - 8, h - 34, 8); c.clip();
    c.strokeStyle = 'rgba(120,160,170,0.8)'; c.lineWidth = 9;
    c.beginPath(); c.moveTo(x + 8, y + 150);
    c.quadraticCurveTo(x + 120, y + 96, x + w - 8, y + 52); c.stroke();
    [['#2e7d8c', 0], ['#8a4a6b', 34], ['#a63d2a', -26]].forEach(function (r) {
      c.strokeStyle = r[0]; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x + 14, y + 156 + r[1] * 0.4);
      c.quadraticCurveTo(x + 130, y + 92 + r[1], x + w - 22, y + 58 + r[1] * 0.5);
      c.stroke();
    });
    [[36, 128], [92, 104], [150, 84], [204, 66], [70, 140], [176, 118]]
      .forEach(function (p) {
        c.fillStyle = '#fff'; c.beginPath();
        c.arc(x + p[0], y + p[1], 4.5, 0, 7); c.fill();
        c.strokeStyle = '#6b4423'; c.lineWidth = 1.4; c.stroke();
      });
    c.fillStyle = '#c8452c';
    c.beginPath(); c.moveTo(x + 214, y + 44); c.lineTo(x + 234, y + 52);
    c.lineTo(x + 214, y + 60); c.closePath(); c.fill();
    c.fillRect(x + 212, y + 44, 3, 26);
    text(c, 'Saltgate', x + 16, y + 66, '12px Georgia, serif', '#4a3620');
    text(c, 'Bell Causeway', x + 150, y + 52, '12px Georgia, serif', '#4a3620');
    text(c, 'Brinewick', x + 58, y + 164, '12px Georgia, serif', '#4a3620');
    text(c, 'Postmere', x + 196, y + 164, '12px Georgia, serif', '#4a3620');
    c.restore();
    c.strokeStyle = GOLD; c.lineWidth = 1.6; rr(c, x, y, w, h, 12); c.stroke();
  }
  /* Right panel: 312 x 392 max = 13.3% of frame (<=15% rule). */
  function panel(c, title, sub, y, h) {
    var x = 952, w = 312;
    c.fillStyle = INK; rr(c, x, y, w, h, 14); c.fill();
    text(c, title, x + 16, y + 24, 'bold 17px Georgia, serif', '#fff');
    if (sub) text(c, sub, x + 16, y + 47, 'italic 14px Georgia, serif', '#e8cf96');
    c.strokeStyle = GOLD; c.lineWidth = 1.6; rr(c, x, y, w, h, 14); c.stroke();
    return { x: x, y: y, w: w, h: h };
  }
  function routeCard(c, x, y, letter, name, price, l1, l2, bg, edge) {
    var w = 280, h = 92;
    c.fillStyle = bg; rr(c, x, y, w, h, 11); c.fill();
    c.strokeStyle = edge; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = edge; c.beginPath(); c.arc(x + 24, y + 26, 15, 0, 7); c.fill();
    text(c, letter, x + 24, y + 27, 'bold 18px Georgia, serif', '#fff', 'center');
    text(c, name, x + 48, y + 26, 'bold 21px Georgia, serif', INK);
    text(c, price, x + w - 14, y + 26, 'bold 21px Georgia, serif', '#a86a14', 'right');
    text(c, l1, x + 48, y + 50, '14px Georgia, serif', '#4a4234');
    text(c, l2, x + 16, y + 73, 'bold 13px Georgia, serif', '#8a4a1c');
  }
  function choosePanel(c, title, sub, sumLine) {
    var p = panel(c, title, sub, 242, 398);
    routeCard(c, p.x + 16, p.y + 60, 'A', 'CAUSEWAY', '+120', '2.7 km · 14 min · -2 salt', 'WINS when stamina is low (21 left)', '#fdf3d8', '#c99a2e');
    routeCard(c, p.x + 16, p.y + 160, 'B', 'MUDCUT', '+150', '1.8 km · 9 min · -18 stamina', 'WINS when you need points and dare', '#fbe4da', '#b03a2a');
    routeCard(c, p.x + 16, p.y + 260, 'C', 'REED BOAT', '+135', '3.1 km · 17 min · -1 salt', 'WINS when salt is nearly gone (3 left)', '#dff0ee', '#2e7d8c');
    text(c, sumLine, p.x + p.w / 2, p.y + 378, 'bold 15px Georgia, serif', '#fff', 'center');
  }
  function letterCard(c, x, y, big, l1, l2, seal) {
    var w = 252, h = 196;
    c.fillStyle = 'rgba(90,60,30,0.35)'; rr(c, x + 7, y + 9, w, h, 6); c.fill();
    c.fillStyle = CREAM; rr(c, x, y, w, h, 6); c.fill();
    c.strokeStyle = '#c9a45c'; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = 'rgba(160,120,70,0.5)'; c.lineWidth = 1.2;
    rr(c, x + 9, y + 9, w - 18, h - 18, 4); c.stroke();
    text(c, 'LETTER', x + w / 2, y + 42, 'bold 42px Georgia, serif', INK, 'center');
    text(c, big, x + w / 2, y + 84, 'bold 25px Georgia, serif', '#b03a2a', 'center');
    text(c, l1, x + w / 2, y + 118, '18px Georgia, serif', '#4a4234', 'center');
    text(c, l2, x + w / 2, y + 146, '16px Georgia, serif', '#6b5a40', 'center');
    c.fillStyle = '#b03a2a'; c.beginPath();
    c.arc(x + w - 36, y + h - 34, 21, 0, 7); c.fill();
    text(c, seal, x + w - 36, y + h - 33, 'bold 20px Georgia, serif', '#fff', 'center');
  }
  function sign(c, x, y, s, rot, col) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    c.font = 'bold 30px Georgia, serif';
    var w = c.measureText(s).width + 44;
    c.fillStyle = 'rgba(90,60,30,0.35)'; rr(c, -w / 2 + 5, -24 + 7, w, 52, 8); c.fill();
    c.fillStyle = CREAM; rr(c, -w / 2, -24, w, 52, 8); c.fill();
    c.strokeStyle = col; c.lineWidth = 3; c.stroke();
    text(c, s, 0, 3, 'bold 30px Georgia, serif', col, 'center');
    c.restore();
  }
  /* Distant named world on the horizon: chapel, mill, far houses paling. */
  function horizon(c) {
    S.chapel(c, 252, 402, 0.34, 0.55);
    S.windmill(c, 806, 404, 0.42, 0.5);
    S.house(c, 120, 406, 0.4, 0.6, '#9a6a52');
    S.house(c, 648, 404, 0.36, 0.62, '#8a7a68');
    S.house(c, 884, 408, 0.46, 0.45, '#a86a4a');
    /* far caravan on the road, tiny at the vanishing point */
    S.cart(c, 492, 424, 0.24, 0.45, false);
    S.person(c, 540, 426, 34, { coat: '#7a6a8a', dark: '#5a4c6a' });
  }
  function base(c, wet) {
    c.fillStyle = '#e8cf9e'; c.fillRect(0, 0, 1280, 720);
    S.sky(c, scene === 'trophy');
    horizon(c);
    S.pans(c, wet);
    S.causeway(c, wet);
    S.reeds(c, 66, 560, 1.15, 0.05); S.reeds(c, 902, 540, 1.0, 0.1);
    S.reeds(c, 238, 452, 0.55, 0.4); S.reeds(c, 760, 448, 0.5, 0.45);
  }
  function cover(c) {
    base(c, false);
    S.house(c, 36, 500, 0.95, 0.08);            /* Post House, left pan */
    S.house(c, 742, 512, 0.85, 0.12, '#8a4a3a'); /* salt store, right pan */
    S.chapel(c, 300, 470, 0.62, 0.3);
    S.cart(c, 548, 496, 0.54, 0.24, false);      /* mid caravan on road */
    S.person(c, 712, 502, 88, { coat: '#4a6a8a', dark: '#35506a' });
    /* priced tags pinned on the three converging routes */
    tag(c, 424, 296, 'A', '+120', '2.7 km - 14 min', '#c99a2e');
    tag(c, 646, 282, 'B', '+150 -60', 'LETTER WET - 9 min', '#b03a2a');
    tag(c, 16, 392, 'C', '+135', '3.1 km - 17 min', '#2e7d8c');
    /* human moment: Mara hands letter 5 to Keeper Bao, foreground */
    S.sack(c, 852, 640, 1.25, true);
    S.sack(c, 764, 646, 0.95, false);
    S.person(c, 238, 642, 252, { coat: '#a63d2a', dark: '#7c2a1c', skirt: true,
      apron: true, hair: true, pose: 'give', dir: 1, scarf: '#e8b34b' });
    S.person(c, 686, 640, 218, { coat: '#35506a', dark: '#263c50',
      hat: '#7c4a2a', glasses: true, pose: 'give', dir: -1 });
    letterCard(c, 356, 440, 'for Keeper Bao', 'via Bell Causeway', 'letter 5 of 6 - dry', '5');
    pill(c, 548, 96, 'Bell Causeway', '2.7 km');
    pill(c, 296, 196, 'Marsh Chapel', '1.9 km');
    pill(c, 688, 168, 'Causeway End', '4.2 km');
    pill(c, 792, 214, 'Saltgate', '5.6 km');
    pill(c, 44, 268, 'Post House', 'gone');
    pill(c, 168, 344, 'Mara Venn, 17 · letter 5 of 6');
    pill(c, 612, 364, 'Keeper Bao');
    pill(c, 792, 428, 'Salt store');
    S.grain(c);
    hud(c, 'Letter 5 of 6 · 10:56', 'Widow Sabel waits — via Bell Causeway 2.7 km', 'score 980 · salt 3 · tide 12:40 · 104 min');
    minimap(c);
    choosePanel(c, 'CHOOSE — no choice, no road', 'to Bell Causeway · Keeper Ysolde waits', '980 = 4x150 + 9x35 + 65 · salt 3 · stam 21');
    footer(c, 'SALT IS MONEY — THE ROAD MELTS BEHIND YOU');
  }
  function climax(c) {
    base(c, true);
    S.house(c, 60, 492, 0.8, 0.15, '#7d8b96');
    S.cart(c, 452, 478, 0.7, 0.18, false);      /* caravan stuck mid-road */
    S.person(c, 548, 492, 104, { coat: '#6a4a8a', dark: '#4e3568', pose: 'haul' });
    sign(c, 162, 250, 'LETTER WET -60', -0.06, '#b03a2a');
    tag(c, 646, 240, 'B', '+150 -60', 'LETTER WET - 9 min', '#b03a2a');
    /* foreground haul-out: sacks left, Mara centre, keeper right */
    S.sack(c, 300, 648, 1.2, false);
    S.sack(c, 62, 642, 1.0, false);
    S.sack(c, 176, 646, 1.45, true);
    S.person(c, 512, 644, 236, { coat: '#a63d2a', dark: '#7c2a1c', skirt: true,
      hair: true, pose: 'haul', scarf: '#c8452c' });
    S.person(c, 758, 642, 214, { coat: '#35506a', dark: '#263c50',
      hat: '#7c4a2a', glasses: true, pose: 'haul' });
    c.strokeStyle = '#6b4423'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(578, 556); c.lineTo(472, 508); c.stroke();
    c.beginPath(); c.moveTo(802, 562); c.lineTo(624, 524); c.stroke();
    pill(c, 548, 96, 'Bell Causeway', '0.8 km');
    pill(c, 372, 200, 'Marsh Chapel', 'gone');
    pill(c, 356, 256, 'Mara Venn · letter 5 of 6');
    pill(c, 16, 306, 'Brinewick salt caravan -', 'hauling out');
    pill(c, 428, 346, 'Petter hauls salt');
    pill(c, 640, 306, 'Keeper Ysolde', 'haul-out!');
    pill(c, 716, 356, 'Keeper Bao hauls');
    pill(c, 16, 556, '53 min to flood - tide rising');
    S.grain(c);
    hud(c, 'Letter 5 of 6 · 11:47', 'The tide is on the mudcut — Ysolde hauls her out', 'score 980 · salt 3 · stam 3 · 53 min');
    minimap(c);
    var p = panel(c, 'THE MUDCUT TAKES ITS PRICE', '', 242, 252);
    var rows = [['letter 5, now wet', '150 - 60', '90'],
      ['keeper haul-out fee', 'paid in salt', '0'],
      ['Mudcut route bonus', 'lost to the mud', '0']];
    rows.forEach(function (r, i) {
      var y = p.y + 66 + i * 40;
      c.fillStyle = i % 2 ? '#f7ecd2' : '#fdf6e0';
      rr(c, p.x + 14, y - 17, p.w - 28, 34, 5); c.fill();
      text(c, r[0], p.x + 24, y, 'bold 15px Georgia, serif', INK);
      text(c, r[1], p.x + p.w - 62, y, '13px Georgia, serif', '#6b5a40', 'right');
      text(c, r[2], p.x + p.w - 24, y, 'bold 17px Georgia, serif', INK, 'right');
    });
    c.fillStyle = INK; c.fillRect(p.x + 16, p.y + 196, p.w - 32, 2.4);
    text(c, 'TOTAL', p.x + 18, p.y + 222, 'bold 22px Georgia, serif', '#fff');
    text(c, '90', p.x + p.w - 18, p.y + 222, 'bold 30px Georgia, serif', '#e86a4a', 'right');
    footer(c, 'THE TIDE EATS THE ROAD — AND THE LETTER PAYS -60');
  }
  function gate(c) {
    base(c, false);
    /* gate arch straddling the causeway at mid-depth */
    var gy = 512;
    S.shadow(c, 330, gy, 210); S.shadow(c, 700, gy, 210);
    [318, 688].forEach(function (x) {
      S.poly(c, [[x, gy], [x + 34, gy], [x + 30, gy - 218], [x + 4, gy - 218]], '#f4e6c6', 'rgba(120,84,44,0.7)', 2);
      S.poly(c, [[x + 34, gy], [x + 52, gy - 12], [x + 48, gy - 230],
        [x + 30, gy - 218]], '#cbb086');
      c.fillStyle = '#b5502f';
      c.beginPath(); c.arc(x + 17, gy - 232, 17, 0, 7); c.fill();
    });
    S.poly(c, [[306, gy - 218], [734, gy - 218], [734, gy - 262], [306, gy - 262]], '#8a4a3a', 'rgba(90,50,30,0.7)', 2);
    S.poly(c, [[306, gy - 262], [734, gy - 262], [714, gy - 284], [326, gy - 284]], '#b5502f');
    text(c, 'SALTGATE', 520, gy - 239, 'bold 30px Georgia, serif', CREAM, 'center');
    /* bunting from the arch toward the viewer, shrinking flags */
    for (var i = 0; i < 9; i++) {
      var f = i / 9, bx = 330 - f * 270, by = gy - 252 + f * 96 + Math.sin(f * 3) * 14;
      var s = 15 + f * 17;
      S.poly(c, [[bx, by], [bx + s, by + 3], [bx + s / 2, by + s * 1.25]],
        ['#c8452c', '#e8b34b', '#2e7d8c'][i % 3]);
    }
    S.house(c, 756, 540, 0.92, 0.06, '#8a4a3a');  /* gatekeeper hut */
    S.cart(c, 428, 524, 0.46, 0.14, false);        /* caravan through gate */
    S.person(c, 640, 562, 118, { coat: '#4a6a8a', dark: '#35506a', pose: 'haul' });
    S.person(c, 452, 500, 74, { coat: '#7a6a3a', dark: '#5c4e2a' });
    S.person(c, 500, 472, 54, { coat: '#8a4a6b', dark: '#68354e' });
    tag(c, 16, 392, 'C', '+135', 'reed boat under', '#2e7d8c');
    tag(c, 700, 428, 'A', '+120', 'pay 2 salt', '#c99a2e');
    tag(c, 648, 570, 'B', '+150 -60', 'mudcut dare', '#b03a2a');
    /* Sister Anselma, foreground keeper, letter card before her */
    S.sack(c, 846, 642, 1.2, true);
    S.person(c, 268, 644, 262, { coat: '#2e6a6e', dark: '#1f4c4f', skirt: true,
      apron: true, glasses: true, hat: '#7d8b96', pose: 'give', dir: 1,
      skin: '#eec39e' });
    letterCard(c, 368, 448, 'SALTGATE', 'for the keeper', 'paid 2 salt - dry', '2');
    pill(c, 356, 96, 'Sister Anselma - keeper');
    pill(c, 700, 108, 'Saltgate Arch', '2.2 km');
    pill(c, 52, 196, 'salt-flag line');
    pill(c, 52, 236, 'Toll Bell', '1.1 km');
    pill(c, 742, 330, 'Gatekeeper Hut', '0.4 km');
    pill(c, 36, 316, 'Saltgate queue - waiting on tide');
    pill(c, 84, 462, 'Mara Venn, 17 - letter 2 of 6');
    pill(c, 96, 596, 'HER ROAD IS MINE TO PRICE');
    S.grain(c);
    hud(c, 'Letter 2 of 6 · 08:41', 'Sister Anselma waits at the Saltgate Arch', 'score 645 · salt 5 · stam 34 · tide 12:40');
    minimap(c);
    choosePanel(c, 'THE SALTGATE TOLL', 'Sister Anselma stamps, or the tide does', '645 = 150+175+280+40 - salt 5');
    footer(c, 'EVERY GATE HAS A PRICE — PAY IT BEFORE THE TIDE DOES');
  }
  function trophy(c) {
    base(c, false);
    S.house(c, 660, 500, 0.95, 0.1, '#8a4a3a');   /* Mere Keeper House */
    S.house(c, 60, 512, 0.8, 0.14);
    S.cart(c, 430, 516, 0.7, 0.14, false);        /* home caravan */
    S.person(c, 548, 518, 96, { coat: '#7a6a3a', dark: '#5c4e2a', pose: 'haul' });
    sign(c, 222, 268, '6 LETTERS HOME', -0.05, '#2e7d8c');
    /* trophy moment: Mara raises the last letter, Ilya reads aloud */
    S.sack(c, 140, 646, 1.55, true);
    S.sack(c, 272, 650, 1.05, false);
    S.person(c, 472, 644, 240, { coat: '#a63d2a', dark: '#7c2a1c', skirt: true,
      apron: true, hair: true, pose: 'raise', scarf: '#e8b34b' });
    S.person(c, 868, 642, 222, { coat: '#35506a', dark: '#263c50',
      hat: '#5d3d22', glasses: true, beard: true, pose: 'give', dir: -1 });
    S.person(c, 352, 638, 182, { coat: '#6a4a8a', dark: '#4e3568', skirt: true,
      hat: '#8a5a34' });
    letterCard(c, 566, 448, 'FINAL PAGE', 'the salt ledger, page 6 of 6', 'home dry - salt 1 left', '6');
    pill(c, 16, 330, 'Postmere home caravan -', 'salt brought in');
    pill(c, 386, 362, 'Mara Venn, 17 - 6 of 6 delivered');
    pill(c, 252, 496, 'Widow Sabel');
    pill(c, 446, 424, 'Tomas the reed-man');
    pill(c, 566, 292, 'Mere Keeper Ilya', 'reads it aloud');
    pill(c, 452, 196, 'Mere Keeper House', 'Postmere');
    pill(c, 700, 240, 'Far Channel Light', '0.9 km');
    pill(c, 196, 196, 'Last Post Box', '0.3 km');
    S.grain(c);
    hud(c, '6 of 6 letters · 12:02', 'Ilya reads the last page aloud to the mere', 'FINAL 2075 · salt 1 · 38 min spare');
    minimap(c);
    var p = panel(c, 'THE SALT LEDGER - FINAL PAGE', '', 242, 398);
    var rows = [['5 sealed letters delivered dry', '5 x 150', '750'],
      ['1 sealed letter delivered wet', '150 - 60', '90'],
      ['14 landmarks sighted', '14 x 35', '490'],
      ['11 parcels signed for', '11 x 40', '440'],
      ['route bonuses banked', 'priced - chosen', '185'],
      ['tide bonus, home early', '38 min spare', '120']];
    rows.forEach(function (r, i) {
      var y = p.y + 58 + i * 34;
      c.fillStyle = i % 2 ? '#f7ecd2' : '#fdf6e0';
      rr(c, p.x + 14, y - 15, p.w - 28, 30, 5); c.fill();
      text(c, r[0], p.x + 22, y, 'bold 13.5px Georgia, serif', INK);
      text(c, r[1], p.x + p.w - 64, y, '12px Georgia, serif', '#6b5a40', 'right');
      text(c, r[2], p.x + p.w - 22, y, 'bold 16px Georgia, serif', INK, 'right');
    });
    c.fillStyle = INK; c.fillRect(p.x + 16, p.y + 262, p.w - 32, 2.4);
    text(c, 'TOTAL', p.x + 18, p.y + 288, 'bold 22px Georgia, serif', '#fff');
    text(c, '2075', p.x + p.w - 18, p.y + 288, 'bold 30px Georgia, serif', '#e86a4a', 'right');
    text(c, 'DECISIONS THAT MATTERED', p.x + 18, p.y + 320, 'bold 14px Georgia, serif', '#7fd4dc');
    ['- Bellmarsh Mudcut: 9 min saved, letter wet -60', '- Reed Boat: -1 salt, +135, letter stayed dry', '- Saltgate toll in stamina -14, kept 2 salt', '- Causeway home at salt 1: she walked']
      .forEach(function (s, i) {
        text(c, s, p.x + 18, p.y + 342 + i * 17, '12.5px Georgia, serif', '#eaf2ee');
      });
    footer(c, 'SHE CROSSED ON ROADS THAT NO LONGER EXIST');
  }
  function paint() {
    var cv = document.getElementById('game');
    if (!cv) return;
    /* hide foreign overlay canvases (older layers, z-index 9999) */
    document.querySelectorAll('canvas').forEach(function (o) {
      if (o !== cv && o.parentNode) o.parentNode.removeChild(o);
    });
    cv.width = 1280; cv.height = 720; /* reset clip/composite left by older layers */
    var c = cv.getContext('2d');
    c.globalCompositeOperation = 'source-over';
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1; c.setLineDash([]);
    ({ cover: cover, climax: climax, gate: gate, trophy: trophy })[scene](c);
    c.restore();
  }
  paint();
  var n = 0;
  (function loop() { paint(); if (++n < 3600) _raf(loop); })();
  _si(paint, 100);
})();
