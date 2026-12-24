/* THE SALT LEDGER v3 — four frames, one perspective world.
   Cover / climax / gate / trophy share: horizon 38%, vanishing point
   (720,272), sun left, shadows right, Mara in motion, melt behind. */
(function () {
  'use strict';
  var G = window.SL3;

  /* The three priced roads, curved with the land, converging far. */
  G.routes = function (c, o) {
    o = o || {};
    var jx = o.jx == null ? 535 : o.jx, jy = o.jy == null ? 602 : o.jy;
    /* C — reed boat channel, turquoise, curving left to Marsh Chapel */
    G.ribbon(c, [jx - 35, jy + 14], [252, 502], [380, 344], 44, 12, '#2a9db0', 'rgba(18,92,110,0.8)');
    G.ribbon(c, [jx - 35, jy + 10], [258, 496], [382, 346], 25, 6, '#5fc4cc');
    G.curveLine(c, [jx - 52, jy + 2], [240, 490], [374, 342], 'rgba(255,255,250,0.8)', 2.4, [14, 18]);
    /* B — mudcut, dark wet curve bowing right to Causeway End */
    G.ribbon(c, [jx + 26, jy + 8], [772, 512], [812, 332], 52, 12, '#5d3226', 'rgba(52,26,22,0.85)');
    G.ribbon(c, [jx + 26, jy + 4], [766, 506], [810, 334], 30, 6, '#7d4630');
    G.curveLine(c, [jx + 40, jy], [786, 500], [820, 336], 'rgba(255,214,170,0.55)', 3, [10, 16]);
    /* A — raised causeway, pale, straightest curve to Bell Causeway */
    G.ribbon(c, [jx + 14, jy + 14], [600, 462], [662, 324], 62, 15, 'rgba(90,45,40,0.35)');
    G.ribbon(c, [jx, jy], [592, 452], [655, 320], 58, 14, '#f8e7c0', 'rgba(150,96,58,0.9)');
    G.ribbon(c, [jx, jy - 3], [590, 448], [654, 320], 36, 8, '#fff3d2');
    G.curveLine(c, [jx, jy - 4], [590, 446], [654, 320], 'rgba(176,84,58,0.75)', 3, [16, 14]);
    /* causeway edge posts shrinking with distance */
    [0.16, 0.38, 0.58, 0.76, 0.9].forEach(function (t, i) {
      var p = G.qp([jx, jy], [592, 452], [655, 320], t);
      var s = 1 - t * 0.72;
      G.flagPost(c, p[0] - 34 * s - 6, p[1] + 4, s * 0.85, i % 2 ? '#c8432b' : G.GOLD);
    });
    if (o.boat) G.boat(c, 358, 356, 0.42, false);
  };

  G.landmarksCover = function (c) {
    /* far: tide-gate silhouette in haze */
    c.save(); c.globalAlpha = 0.66;
    G.gate(c, 884, 298, 88, 62);
    c.restore();
    /* mid: Causeway End (smaller, paler), Marsh Chapel, Bell Causeway */
    G.tower(c, 812, 332, 92, '#14606b', true);
    G.house(c, 388, 340, 104, 108, '#14606b', '#fdf0d4');
    G.tower(c, 655, 324, 168, '#b03a2e');
    /* near-left behind Mara: the Post House she left, road gone */
    G.house(c, 112, 372, 98, 82, '#a63d2c', '#fff3d8');
    G.reeds(c, 268, 408, 0.62, 51);
    G.reeds(c, 452, 386, 0.5, 52);
    G.reeds(c, 866, 404, 0.55, 53);
    G.reeds(c, 884, 624, 1.25, 54);
    G.reeds(c, 908, 578, 0.85, 55);
    G.flagPost(c, 196, 452, 0.8, '#c8432b');
    G.flagPost(c, 880, 486, 0.95, G.GOLD);
  };

  G.coverLabels = function (c) {
    G.pill(c, 655, 104, 'Bell Causeway', '2.7 km', 18, 'center');
    G.pill(c, 388, 214, 'Marsh Chapel', '1.9 km', 16, 'center');
    G.pill(c, 788, 180, 'Causeway End', '4.2 km', 15, 'center');
    G.pill(c, 892, 212, 'Saltgate', '5.6 km', 14, 'center');
    G.pill(c, 112, 274, 'Post House', 'gone', 15, 'center');
    /* priced decisions ON the roads */
    G.routeTag(c, 616, 402, 'A', '+120', '2.7 km · 14 min', '#b07a1e', 22);
    G.routeTag(c, 748, 488, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 21);
    G.routeTag(c, 226, 480, 'C', '+135', '3.1 km · 17 min', '#14606b', 21);
    G.pill(c, 398, 398, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
  };

  G.sceneCover = function (c, state) {
    state = state || {};
    G.sky(c, 7);
    G.ground(c, 11);
    G.routes(c, state);
    G.landmarksCover(c);
    /* antagonist: the road melting behind her wheels, foreground */
    G.meltTrail(c, [[0, 646], [628, 646], [566, 602], [400, 578], [190, 584], [0, 600]], 23);
    G.maraCart(c, state.mx == null ? 425 : state.mx, 642, 1.02,
               state.phase == null ? 0.7 : state.phase);
    G.pill(c, 14, 622, 'ROAD MELTS BEHIND YOU', '', 15, 'left');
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

/* ---- climax / gate / trophy (appended second half) ---- */
(function () {
  'use strict';
  var G = window.SL3;
  var SL = window.SL || {};

  function ledger(key, fallback) {
    return (SL.LEDGER && SL.LEDGER[key]) || fallback;
  }

  /* CLIMAX: the tide itself chasing her up the mudcut. */
  G.sceneClimax = function (c) {
    G.sky(c, 13, true);
    G.ground(c, 17, 392);
    /* mudcut under her, causeway ahead to the tower */
    G.ribbon(c, [520, 640], [640, 500], [668, 330], 76, 16, '#5d3226', 'rgba(52,26,22,0.85)');
    G.ribbon(c, [520, 634], [636, 496], [666, 332], 44, 8, '#7d4630');
    G.ribbon(c, [300, 646], [420, 520], [520, 400], 54, 12, '#2a9db0', 'rgba(18,92,110,0.8)');
    G.tower(c, 668, 332, 188, '#b03a2e');
    G.house(c, 362, 356, 96, 100, '#14606b', '#fdf0d4');
    G.tower(c, 852, 338, 84, '#14606b', true);
    G.keeper(c, 724, 338, 0.92, '#14606b', true, false);
    G.reeds(c, 884, 620, 1.2, 61);
    G.reeds(c, 150, 470, 0.8, 62);
    G.flagPost(c, 560, 470, 0.9, '#c8432b');
    /* melt + floodwater swallowing the road behind, huge foreground */
    G.meltTrail(c, [[0, 646], [700, 646], [610, 596], [420, 566], [180, 576], [0, 592]], 37);
    G.maraCart(c, 430, 644, 1.12, 2.1);
    G.pill(c, 16, 620, 'ROAD GONE BEHIND HER', '', 15, 'left');
    G.grain(c);
    G.pill(c, 668, 96, 'Bell Causeway', '0.8 km', 18, 'center');
    G.pill(c, 362, 232, 'Marsh Chapel', 'gone', 15, 'center');
    G.pill(c, 724, 214, 'Keeper Ysolde', 'haul-out!', 15, 'center');
    G.pill(c, 430, 398, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
    G.routeTag(c, 640, 452, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 21);
    G.stamp(c, 252, 308, 'LETTER WET −60', '#a63d2c', -0.1);
    G.minimap(c, { mx: 120, my: 92, heading: -0.5 });
    G.ledgerPanel(c, 948, 244, 316, ledger('climax', {
      title: 'THE MUDCUT TAKES ITS PRICE',
      lines: [['letter 5, now wet', '150 − 60', 90],
              ['keeper haul-out fee', 'paid in salt', 0],
              ['Mudcut route bonus', 'lost to the mud', 0]],
      total: 90
    }));
    G.text(c, 'tide 11:47 · 53 min to flood · stam 3 · salt 3',
           1106, 560, 16, G.INK, 'center', 800);
    G.hud(c, {
      left: 'Letter 5 of 6 · 11:47',
      mid: 'The tide is on the mudcut — Ysolde hauls her out',
      right: 'score 980 · salt 3 · stam 3 · 53 min'
    });
    G.footer(c, 'THE TIDE EATS THE ROAD — AND THE LETTER PAYS −60');
  };

  /* GATE: Sister Anselma at the Saltgate, priced decision at the arch. */
  G.sceneGate = function (c) {
    G.sky(c, 19);
    G.ground(c, 29);
    /* three roads converging on the gate */
    G.ribbon(c, [470, 640], [560, 510], [640, 430], 64, 30, '#f8e7c0', 'rgba(150,96,58,0.9)');
    G.ribbon(c, [560, 646], [740, 540], [700, 436], 48, 20, '#5d3226', 'rgba(52,26,22,0.85)');
    G.ribbon(c, [380, 646], [330, 520], [560, 440], 50, 18, '#2a9db0', 'rgba(18,92,110,0.8)');
    G.gate(c, 640, 438, 430, 252);
    G.tower(c, 300, 348, 96, '#b03a2e', true);
    G.house(c, 880, 360, 92, 92, '#a63d2c', '#fff3d8', true);
    G.keeper(c, 760, 452, 1.18, '#7a2e4a', false, true);
    G.reeds(c, 180, 560, 1.05, 71);
    G.reeds(c, 892, 612, 1.15, 72);
    G.flagPost(c, 452, 500, 0.95, G.GOLD);
    G.flagPost(c, 828, 506, 0.9, '#c8432b');
    G.meltTrail(c, [[0, 646], [560, 646], [510, 604], [320, 584], [120, 592], [0, 604]], 41);
    G.maraCart(c, 402, 644, 1.04, 1.3);
    G.pill(c, 14, 622, 'ROAD MELTS BEHIND YOU', '', 15, 'left');
    G.grain(c);
    G.pill(c, 640, 128, 'Saltgate Arch', '2.2 km', 19, 'center');
    G.pill(c, 300, 226, 'Toll Bell', '1.1 km', 15, 'center');
    G.pill(c, 842, 246, 'Gatekeeper Hut', '0.4 km', 15, 'center');
    G.pill(c, 760, 292, 'Sister Anselma', 'keeper', 16, 'center');
    G.pill(c, 402, 404, 'Mara Venn, 17', 'letter 2 of 6', 16, 'center');
    G.routeTag(c, 592, 502, 'A', '+120', 'pay 2 salt', '#b07a1e', 20);
    G.routeTag(c, 742, 548, 'B', '+150 −60', 'slip the mudcut', '#a63d2c', 20);
    G.routeTag(c, 212, 502, 'C', '+135', 'reed boat under', '#14606b', 20);
    G.minimap(c, { mx: 96, my: 104, heading: -0.9 });
    G.pricePanel(c, {
      title: 'THE SALTGATE TOLL',
      sub: 'Sister Anselma stamps, or the tide does',
      foot: 'ledger 645 = 150 + 175 + 280 + 40 · salt 5'
    });
    G.hud(c, {
      left: 'Letter 2 of 6 · 08:41',
      mid: 'Sister Anselma waits at the Saltgate Arch',
      right: 'score 645 · salt 5 · stam 34 · tide 12:40'
    });
    G.footer(c, 'EVERY GATE HAS A PRICE — PAY IT BEFORE THE TIDE DOES');
  };

  /* TROPHY: Postmere at rest, final ledger + decisions that mattered. */
  G.sceneTrophy = function (c) {
    G.sky(c, 23, true);
    G.ground(c, 31);
    G.ribbon(c, [430, 646], [540, 520], [600, 410], 66, 24, '#f8e7c0', 'rgba(150,96,58,0.9)');
    G.ribbon(c, [330, 646], [300, 530], [470, 430], 48, 16, '#2a9db0', 'rgba(18,92,110,0.8)');
    G.house(c, 600, 414, 190, 176, '#14606b', '#fdf0d4');
    G.tower(c, 806, 396, 128, '#b03a2e');
    G.house(c, 300, 380, 104, 96, '#a63d2c', '#fff3d8', true);
    G.keeper(c, 688, 470, 1.22, '#14606b', true, true);
    G.boat(c, 268, 508, 0.72, false);
    G.reeds(c, 150, 590, 1.15, 81);
    G.reeds(c, 880, 616, 1.2, 82);
    G.flagPost(c, 470, 500, 1.0, G.GOLD);
    G.flagPost(c, 852, 500, 0.95, '#c8432b');
    /* the melted road behind, now still water with her flag planted */
    G.meltTrail(c, [[0, 646], [470, 646], [420, 608], [260, 590], [90, 598], [0, 608]], 43);
    G.maraCart(c, 452, 644, 1.04, 0.2, { noFlag: false });
    G.pill(c, 14, 622, 'EVERY ROAD BEHIND HER: GONE', '', 15, 'left');
    G.grain(c);
    G.pill(c, 600, 210, 'Mere Keeper House', 'Postmere', 18, 'center');
    G.pill(c, 788, 232, 'Far Channel Light', '0.9 km', 14, 'center');
    G.pill(c, 300, 258, 'Last Post Box', '0.3 km', 15, 'center');
    G.pill(c, 688, 304, 'Mere Keeper Ilya', 'reads it aloud', 15, 'center');
    G.pill(c, 452, 404, 'Mara Venn, 17', '6 of 6 delivered', 16, 'center');
    G.stamp(c, 250, 300, '6 LETTERS HOME', '#14606b', -0.07);
    G.minimap(c, { mx: 214, my: 52, heading: -0.2 });
    G.ledgerPanel(c, 880, 244, 384, ledger('trophy', {
      title: 'THE SALT LEDGER — FINAL PAGE',
      lines: [['5 sealed letters delivered dry', '5 × 150', 750],
              ['1 sealed letter delivered wet', '150 − 60', 90],
              ['14 landmarks sighted', '14 × 35', 490],
              ['11 parcels signed for', '11 × 40', 440],
              ['route bonuses banked', 'priced · chosen · gone', 185],
              ['tide bonus, home early', '38 min spare', 120]],
      total: 2075
    }), [
      'Bellmarsh Mudcut: 9 min saved, letter wet −60',
      'Reed Boat: −1 salt, +135, letter stayed dry',
      'Saltgate toll in stamina −14, kept 2 salt',
      'Causeway home at salt 1: she walked'
    ]);
    G.hud(c, {
      left: '6 of 6 letters · 12:02',
      mid: 'Ilya reads the last page aloud to the mere',
      right: 'FINAL 2075 · salt 1 · 38 min spare'
    });
    G.footer(c, 'SHE CROSSED ON ROADS THAT NO LONGER EXIST');
  };
})();
