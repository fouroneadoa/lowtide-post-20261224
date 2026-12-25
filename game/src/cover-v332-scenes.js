/* THE SALT LEDGER v3.32 — four frames, one bright salt world.
   Cover / climax / gate / trophy: Mara POV back-left foreground,
   letter handed over at centre, roads converging to one point,
   priced tags on the roads, panels <=15% of frame. */
(function () {
  'use strict';
  var G = window.SL3;
  function reset() { G.__boxes = []; }
  function bunting(c, x0, y0, x1, y1, sag, n) {
    var cols = ['#c8432b', '#f2b63c', '#17808c', '#e86a92', '#7d8f3e'];
    c.strokeStyle = 'rgba(70,44,34,0.8)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); c.stroke();
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, u = 1 - t;
      var px = u * u * x0 + 2 * u * t * (x0 + x1) / 2 + t * t * x1;
      var py = u * u * y0 + 2 * u * t * (Math.max(y0, y1) + sag) + t * t * y1;
      G.poly(c, [[px - 13, py], [px + 13, py + 2], [px, py + 30]], cols[i % 5],
             'rgba(70,44,34,0.5)', 1.2);
    }
  }
  function melt(c, pts, seed) { G.meltTrail(c, pts, seed); }
  function finish(c, hud, law) {
    G.minimap(c, {}); G.minimapBox();
    /* repaint minimap header: shorter title, N clear of the text */
    c.fillStyle = G.NAVY;
    G.rr(c, G.MAP.x, G.MAP.y, G.MAP.w, 25, 10); c.fill();
    c.fillRect(G.MAP.x, G.MAP.y + 14, G.MAP.w, 11);
    G.text(c, 'THE FLATS · 144 routes', G.MAP.x + 12, G.MAP.y + 13, 14.5, '#fff8e8', 'left', 800);
    G.text(c, 'N ↑', G.MAP.x + G.MAP.w - 12, G.MAP.y + 13, 14.5, G.GOLD, 'right', 800);
    G.hud(c, hud); G.footer332(c, law);
  }

  G.sceneCover = function (c, state) {
    state = state || {}; reset();
    G.skyBands(c, 7); G.ground(c, 11);
    G.routes(c, { boat: true });
    G.landmarksCover(c);
    G.massFlanks(c, 7, 950);
    G.smallFigure(c, 252, 478, 112, '#6d3b8a', 71);
    G.smallFigure(c, 912, 612, 108, '#14606b', 73);
    melt(c, [[235, 646], [770, 646], [705, 608], [430, 598], [285, 618]], 23);
    var mx = 410 + ((state.mx == null ? 375 : state.mx) - 375) * 0.3;
    G.recipient332(c, 732, 632, 252, '#2456a8', '#16283f', [620, 500], { beard: true });
    G.povMara(c, mx, 646, 1, [534, 512]);
    G.bigLetter(c, 580, 502, 96, -0.06, false);
    G.grain(c);
    G.pill(c, 655, 112, 'Bell Causeway', '2.7 km', 18, 'center');
    G.pill(c, 388, 202, 'Marsh Chapel', '1.9 km', 16, 'center');
    G.pill(c, 795, 188, 'Causeway End', '4.2 km', 15, 'center');
    G.pill(c, 892, 248, 'Saltgate', '5.6 km', 14, 'center');
    G.pill(c, 112, 268, 'Post House', 'gone', 15, 'center');
    G.pill(c, 360, 312, 'Mara Venn, 17', 'letter 5 of 6', 15, 'center');
    G.pill(c, 745, 352, 'Keeper Bao', '', 16, 'center');
    G.pill(c, 900, 398, 'Salt store', '', 15, 'center');
    G.routeTag(c, 585, 322, 'A', '+120', '2.7 km · 14 min', '#b07a1e', 20);
    G.routeTag(c, 888, 478, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 20);
    G.routeTag(c, 148, 420, 'C', '+135', '3.1 km · 17 min', '#14606b', 20);
    G.letterCard(c, 24, 462, 214, 126, '5', 'for Keeper Bao', 'Bell Causeway · 5 dry');
    G.saltPlaque(c, 131, 618);
    G.pricePanel332(c, { selected: state.selected });
    finish(c, {
      left: 'Letter 5 of 6 · 10:56',
      mid: 'Widow Sabel waits — via Bell Causeway 2.7 km',
      right: 'score 980 · salt 3 · tide 12:40 · 104 min'
    }, 'SALT IS MONEY — THE ROAD MELTS BEHIND YOU');
  };

  G.sceneClimax = function (c) {
    reset();
    G.skyBands(c, 13, true); G.ground(c, 17, 392);
    G.ribbon(c, [520, 640], [640, 500], [668, 330], 76, 16, '#5d3226', 'rgba(52,26,22,0.85)');
    G.ribbon(c, [520, 634], [636, 496], [666, 332], 44, 8, '#7d4630');
    G.ribbon(c, [300, 646], [420, 520], [520, 400], 54, 12, '#2a9db0', 'rgba(18,92,110,0.8)');
    G.tower(c, 668, 332, 188, '#b03a2e');
    G.house(c, 362, 356, 96, 100, '#14606b', '#fdf0d4');
    G.tower(c, 852, 338, 84, '#14606b', true);
    G.massFlanks(c, 13, 950);
    G.smallFigure(c, 678, 502, 152, '#6d3b8a', 83);
    G.smallFigure(c, 205, 552, 138, '#8a5a33', 89);
    melt(c, [[235, 646], [790, 646], [710, 606], [440, 594], [290, 616]], 37);
    /* haul-out rope sagging from Mara to Bao, over the flood */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(512, 566);
    c.quadraticCurveTo(600, 596, 688, 548); c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.7)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(512, 562);
    c.quadraticCurveTo(600, 592, 688, 544); c.stroke();
    G.recipient332(c, 748, 636, 248, '#2456a8', '#16283f', [628, 505], { beard: true });
    G.povMara(c, 388, 646, 1, [540, 516]);
    G.bigLetter(c, 586, 508, 94, -0.1, true);
    G.grain(c);
    G.stamp(c, 205, 252, 'LETTER WET −60', '#a63d2c', -0.08);
    G.pill(c, 668, 112, 'Bell Causeway', '0.8 km', 18, 'center');
    G.pill(c, 362, 205, 'Marsh Chapel', 'gone', 15, 'center');
    G.pill(c, 135, 325, 'Salt caravan', 'hauling out', 15, 'center');
    G.pill(c, 400, 305, 'Mara Venn', 'letter 5 of 6', 15, 'center');
    G.pill(c, 640, 292, 'Keeper Ysolde', 'haul-out!', 15, 'center');
    G.pill(c, 205, 430, 'Petter hauls salt', '', 15, 'center');
    G.pill(c, 822, 420, 'Keeper Bao hauls', '', 15, 'center');
    G.routeTag(c, 620, 372, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 20);
    G.pill(c, 150, 578, '53 min to flood', 'tide rising', 15, 'center');
    G.saltPlaque(c, 105, 622);
    G.ledger332(c, { x: 984, y: 250, w: 280, h: 278 },
      'THE MUDCUT TAKES ITS PRICE', 'the tide collects in person',
      [['letter 5, now wet', '150 − 60', 90],
       ['keeper haul-out fee', 'paid in salt', 0],
       ['Mudcut route bonus', 'lost to the mud', 0],
       ['salt kept for the gate', '3 kept', 0]], 90,
      ['Mudcut: 9 min saved, letter wet −60',
       'Ysolde haul-out: paid in salt, not score']);
    finish(c, {
      left: 'Letter 5 of 6 · 11:47',
      mid: 'The tide is on the mudcut — Ysolde hauls her out',
      right: 'score 980 · salt 3 · stam 3 · 53 min'
    }, 'THE TIDE EATS THE ROAD — AND THE LETTER PAYS −60');
  };

  G.sceneGate = function (c) {
    reset();
    G.skyBands(c, 19); G.ground(c, 29);
    G.ribbon(c, [470, 640], [560, 510], [640, 430], 64, 30, '#f8e7c0', 'rgba(150,96,58,0.9)');
    G.ribbon(c, [560, 646], [740, 540], [700, 436], 48, 20, '#5d3226', 'rgba(52,26,22,0.85)');
    G.ribbon(c, [380, 646], [330, 520], [560, 440], 50, 18, '#2a9db0', 'rgba(18,92,110,0.8)');
    G.gate(c, 565, 442, 470, 272);
    G.__box('saltgatePlaque', 395, 216, 340, 46);
    G.rr(c, 395, 216, 340, 46, 8);
    c.fillStyle = '#142b3d'; c.fill();
    c.strokeStyle = '#f2b63c'; c.lineWidth = 2.2; c.stroke();
    G.text(c, 'S A L T G A T E', 565, 240, 32, '#f2b63c', 'center', 800);
    G.tower(c, 300, 348, 96, '#b03a2e', true);
    G.house(c, 880, 360, 92, 92, '#a63d2c', '#fff3d8', true);
    G.massFlanks(c, 21, 950);
    G.smallFigure(c, 248, 478, 112, '#6d3b8a', 97);
    G.smallFigure(c, 612, 488, 116, '#14606b', 101);
    melt(c, [[235, 646], [780, 646], [705, 608], [435, 598], [290, 618]], 41);
    G.recipient332(c, 762, 634, 254, '#7a2e4a', '#3d1a2c', [632, 502],
                   { ledger: true, hatBand: '#f2b63c' });
    G.povMara(c, 392, 646, 1, [542, 514]);
    G.bigLetter(c, 589, 504, 96, -0.05, false);
    G.grain(c);
    G.pill(c, 700, 128, 'Saltgate Arch', '2.2 km', 17, 'center');
    G.pill(c, 125, 160, 'salt-flag line', '', 15, 'center');
    G.pill(c, 150, 208, 'Toll Bell', '1.1 km', 15, 'center');
    G.pill(c, 170, 262, 'Saltgate queue', 'waiting on tide', 15, 'center');
    G.pill(c, 895, 262, 'Gatekeeper Hut', '0.4 km', 15, 'center');
    G.pill(c, 375, 305, 'Mara Venn, 17', 'letter 2 of 6', 15, 'center');
    G.pill(c, 762, 330, 'Sister Anselma', 'keeper', 16, 'center');
    G.routeTag(c, 600, 408, 'A', '+120', 'pay 2 salt', '#b07a1e', 20);
    G.routeTag(c, 888, 565, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 20);
    G.routeTag(c, 148, 420, 'C', '+135', '3.1 km · reed boat', '#14606b', 20);
    G.letterCard(c, 24, 462, 214, 126, '2', 'SALT GATE toll', 'paid 2 salt · 2 dry');
    G.saltPlaque(c, 131, 618);
    G.pricePanel332(c, {
      title: 'THE SALTGATE TOLL',
      sub: 'Sister Anselma stamps, or the tide does',
      foot: '645 = 150 + 175 + 280 + 40 · salt 5'
    });
    finish(c, {
      left: 'Letter 2 of 6 · 08:41',
      mid: 'Sister Anselma waits at the Saltgate Arch',
      right: 'score 645 · salt 5 · stam 34 · tide 12:40'
    }, 'EVERY GATE HAS A PRICE — PAY IT BEFORE THE TIDE DOES');
  };

  G.sceneTrophy = function (c) {
    reset();
    G.skyBands(c, 23, true); G.ground(c, 31);
    G.ribbon(c, [430, 646], [540, 520], [600, 410], 66, 24, '#f8e7c0', 'rgba(150,96,58,0.9)');
    G.ribbon(c, [330, 646], [300, 530], [470, 430], 48, 16, '#2a9db0', 'rgba(18,92,110,0.8)');
    G.house(c, 600, 414, 190, 176, '#14606b', '#fdf0d4');
    G.tower(c, 806, 396, 128, '#b03a2e');
    G.house(c, 300, 380, 104, 96, '#a63d2c', '#fff3d8', true);
    G.massFlanks(c, 23, 950);
    bunting(c, 10, 66, 500, 92, 66, 13);
    bunting(c, 500, 92, 985, 70, 60, 13);
    G.boat(c, 268, 508, 0.72, false);
    G.smallFigure(c, 205, 472, 102, '#6d3b8a', 103);
    G.smallFigure(c, 898, 614, 132, '#8a5a33', 107);
    melt(c, [[235, 646], [780, 646], [705, 610], [435, 600], [290, 620]], 43);
    G.recipient332(c, 758, 634, 254, '#14606b', '#0d3038', [632, 502],
                   { ledger: true });
    G.povMara(c, 395, 646, 1, [542, 514]);
    G.bigLetter(c, 589, 504, 96, -0.05, false);
    G.grain(c);
    G.stamp(c, 240, 262, '6 LETTERS HOME', '#14606b', -0.06);
    G.pill(c, 245, 185, 'Last Post Box', '0.3 km', 15, 'center');
    G.pill(c, 590, 185, 'Mere Keeper House', 'Postmere', 16, 'center');
    G.pill(c, 820, 300, 'Far Channel Light', '0.9 km', 14, 'center');
    G.pill(c, 210, 352, 'Postmere caravan', 'salt brought in', 15, 'center');
    G.pill(c, 395, 312, 'Mara Venn, 17', '6 of 6 delivered', 15, 'center');
    G.pill(c, 700, 348, 'Mere Keeper Ilya', 'reads it aloud', 15, 'center');
    G.pill(c, 205, 444, 'Widow Sabel', '', 15, 'center');
    G.pill(c, 872, 452, 'Tomas, reed-man', '', 15, 'center');
    G.letterCard(c, 24, 462, 214, 126, '6', 'FINAL PAGE', 'letter 6 · home dry');
    G.saltPlaque(c, 131, 618);
    G.ledger332(c, { x: 964, y: 240, w: 300, h: 356 },
      'THE SALT LEDGER — FINAL PAGE', 'every road gone, every letter home',
      [['5 sealed letters delivered dry', '5 × 150', 750],
       ['1 sealed letter delivered wet', '150 − 60', 90],
       ['14 landmarks sighted', '14 × 35', 490],
       ['11 parcels signed for', '11 × 40', 440],
       ['route bonuses banked', 'priced · chosen', 185],
       ['tide bonus, home early', '38 min spare', 120]], 2075,
      ['Bellmarsh Mudcut: 9 min saved, wet −60',
       'Reed Boat: −1 salt, +135, letter dry']);
    finish(c, {
      left: '6 of 6 letters · 12:02',
      mid: 'Ilya reads the last page aloud to the mere',
      right: 'FINAL 2075 · salt 1 · 38 min spare'
    }, 'SHE CROSSED ON ROADS THAT NO LONGER EXIST');
  };
})();
