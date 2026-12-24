/* THE SALT LEDGER — the four frames, rendered by the game engine.
   ?scene=cover|climax|gate|trophy poses the same world, people, map
   and panels the player uses. Composition law, learned the hard way:
   the perspective world fills at least 65% of the frame, the price
   panel stays under 30% of the width, landmarks carry name + km on
   the horizon, routes are painted on the ground with km + minutes,
   the minimap is large, and Mara is big in the foreground. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  var D = SL.draw;

  function vista(ctx, W, H, horizon, seed) {
    D.sky(ctx, W, horizon);
    D.farShore(ctx, W, horizon, seed);
    D.ground(ctx, W, H, horizon, seed + 90);
  }

  function horizonLandmark(ctx, kind, x, y, w, hue, name, km, signY) {
    D.building(ctx, kind, x, y, w, hue);
    D.nameSign(ctx, x, signY || (y - w * 1.72), name, km, 0.92);
  }

  /* FRAME 1 — COVER. Letter 5 of 6, salt 3, stamina 21: nearly spent.
     Three priced roads on the ground to Bell Causeway; the road behind
     Mara is already dissolving. */
  D.sceneCover = function (ctx, W, H) {
    var horizon = 252;
    vista(ctx, W, H, horizon, 11);
    /* Horizon landmarks with name + km. */
    horizonLandmark(ctx, 'chapel', 452, 318, 92, '#1f7a72', 'Marsh Chapel', '1.9 km', 176);
    horizonLandmark(ctx, 'bell', 652, 330, 104, '#e8b64c', 'Bell Causeway', '2.7 km', 138);
    horizonLandmark(ctx, 'tower', 838, 322, 76, '#c94f36', 'Causeway End', '4.2 km', 182);
    D.building(ctx, 'house', 128, 330, 86, '#c94f36');
    D.nameSign(ctx, 128, 214, 'Post House', 'behind · gone', 0.85);
    D.reeds(ctx, 520, 372, 64, 61);
    D.reeds(ctx, 770, 392, 74, 62);
    D.saltPile(ctx, 858, 470, 120);
    D.pool(ctx, 700, 452, 300, 42);
    D.pool(ctx, 300, 430, 230, 34);

    /* Three priced routes painted ON the ground, converging on the bell. */
    D.groundRoad(ctx, [
      { x: 356, y: 668, w: 150 }, { x: 470, y: 540, w: 104 },
      { x: 566, y: 440, w: 70 }, { x: 632, y: 356, w: 40 }
    ], '#e8b64c', '#9a6b14', { seed: 21 });
    D.groundRoad(ctx, [
      { x: 520, y: 690, w: 132 }, { x: 590, y: 552, w: 92 },
      { x: 640, y: 448, w: 60 }, { x: 660, y: 356, w: 36 }
    ], '#c94f36', '#7e2a1a', { seed: 22 });
    D.groundRoad(ctx, [
      { x: 150, y: 700, w: 128 }, { x: 330, y: 580, w: 96 },
      { x: 500, y: 472, w: 64 }, { x: 612, y: 364, w: 38 }
    ], '#1a918a', '#0f4f49', { seed: 23 });
    D.routeLabel(ctx, 548, 448, 'A · 2.7 km · 14 min', '#9a6b14', 19);
    D.routeLabel(ctx, 724, 556, 'B · 1.8 km · 9 min', '#a33327', 19);
    D.routeLabel(ctx, 128, 462, 'C · 3.1 km · 17 min', '#0f6e6b', 19);

    /* The road behind her, dissolving: from the bottom-left corner up
       to her wheels, cracked, bubbling, red-flagged, gone. */
    D.dissolvingRoad(ctx, [
      { x: 86, y: 716, w: 200 }, { x: 160, y: 648, w: 164 },
      { x: 228, y: 596, w: 130 }, { x: 292, y: 558, w: 98 }
    ], 0.7);

    /* Mara, large, hauling the salt cart at the fork. */
    D.cart(ctx, 428, 574, 252, { wheelAngle: 0.5 });
    D.mara(ctx, 252, 668, 308, 'pull');
    D.foreground(ctx, W, H, 101);
    D.routeLabel(ctx, 150, 648, 'road behind: GONE', '#7e2a1a', 16);
    D.routeLabel(ctx, 252, 338, 'Mara Venn, 17 · letter 5 of 6', '#7e2a1a', 16);

    /* Panels: rule, ledger chip, big minimap, compact price panel. */
    D.ruleBanner(ctx, W, 40, 41);
    D.hudChip(ctx, 16, 82, {
      score: 980, breakdown: '980 = 4×150 letters + 9×35 landmarks + 65 routes',
      salt: 3, stamina: 21, letter: 5, minutes: 286
    });
    var bell = SL.landmarkByName('Bell Causeway');
    D.minimap(ctx, 920, 82, 330, {
      px: bell.x - 620, py: bell.y + 480, targetName: 'Bell Causeway',
      title: 'THE FLATS — 144 priced routes, red = dissolved'
    });
    D.pricePanel(ctx, 904, 368, SL.COVER_CHOICES,
      'CHOOSE — no choice, no road', 1, true);
    D.footer(ctx, W, H);
    D.vignette(ctx, W, H);
  };

  /* FRAME 2 — CLIMAX. She took the Mudcut. It dissolved under the cart,
     the letter is wet (-60 on the letter itself), Keeper Ysolde hauls
     the rope, and the crust countdown reads 0:47. */
  D.sceneClimax = function (ctx, W, H) {
    var horizon = 240;
    vista(ctx, W, H, horizon, 23);
    horizonLandmark(ctx, 'bell', 700, 322, 96, '#e8b64c', 'Bell Causeway', '0.8 km', 146);
    horizonLandmark(ctx, 'chapel', 420, 314, 84, '#1f7a72', 'Marsh Chapel', '1.4 km', 176);
    D.building(ctx, 'house', 150, 326, 80, '#c94f36');
    /* The Mudcut, collapsing in a wide brine pool. */
    D.pool(ctx, 470, 560, 760, 150);
    D.pool(ctx, 300, 660, 520, 110);
    D.dissolvingRoad(ctx, [
      { x: 60, y: 712, w: 230 }, { x: 220, y: 630, w: 180 },
      { x: 380, y: 566, w: 140 }, { x: 540, y: 512, w: 104 },
      { x: 680, y: 452, w: 76 }, { x: 700, y: 380, w: 48 }
    ], 1);
    D.reeds(ctx, 820, 520, 110, 71);
    D.reeds(ctx, 150, 470, 84, 72);
    /* Splashes and bubbles around the sinking wheels. */
    var rnd = D.rng(808);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (var i = 0; i < 60; i++) {
      var bx = 330 + rnd() * 420, by = 540 + rnd() * 130;
      ctx.beginPath();
      ctx.arc(bx, by - rnd() * 46, 2 + rnd() * 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 3;
    for (var rI = 0; rI < 5; rI++) {
      ctx.beginPath();
      ctx.ellipse(520, 622, 90 + rI * 52, 16 + rI * 8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    /* Cart sunk to the axle, wet letter aboard; Mara pushing, Ysolde hauling. */
    ctx.save();
    ctx.translate(520, 566);
    ctx.rotate(-0.045);
    D.cart(ctx, 0, 0, 300, { wheelAngle: 1.2, wetLetter: true });
    ctx.restore();
    D.mara(ctx, 318, 664, 296, 'pull');
    D.keeper(ctx, 800, 618, 252, '#1f7a72', 'haul');
    D.routeLabel(ctx, 712, 652, 'Keeper Ysolde hauls — “Off the crust, Mara!”', '#0f4f49', 16);
    /* The price, on the letter itself. */
    ctx.save();
    ctx.translate(612, 468);
    ctx.rotate(-0.08);
    ctx.fillStyle = '#d8c9a8';
    D.rr(ctx, -68, -42, 136, 84, 8); ctx.fill();
    ctx.fillStyle = 'rgba(31,138,128,0.5)';
    ctx.beginPath(); ctx.ellipse(0, 20, 62, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(43,29,18,0.55)'; ctx.lineWidth = 2;
    for (var l = 0; l < 3; l++) {
      ctx.beginPath(); ctx.moveTo(-50, -24 + l * 15); ctx.lineTo(28, -24 + l * 15); ctx.stroke();
    }
    ctx.fillStyle = '#8c2a20';
    ctx.beginPath(); ctx.arc(44, 24, 12, 0, Math.PI * 2); ctx.fill();
    D.text(ctx, 'S', 44, 25, 14, '#fff6e0', 'center', '800');
    ctx.restore();
    D.foreground(ctx, W, H, 202);
    D.routeLabel(ctx, 612, 404, 'LETTER WET  −60', '#a33327', 26);
    /* Crust countdown. */
    D.card(ctx, 16, 82, 300, 104, '#ffe9d6');
    D.text(ctx, 'CRUST GIVES IN', 166, 106, 16, '#7e2a1a', 'center', '800');
    D.text(ctx, '0:47', 166, 146, 52, '#c94f36', 'center', '800');
    D.ruleBanner(ctx, W, 40, 41);
    D.hudChip(ctx, 16, 200, {
      score: 890, breakdown: '890 = 980 − 60 wet letter − 30 lost bonus',
      salt: 3, stamina: 3, letter: 5, minutes: 295
    });
    D.minimap(ctx, 920, 82, 330, {
      px: 3050, py: 760, targetName: 'Bell Causeway',
      title: 'THE MUDCUT IS GONE — red dash behind her'
    });
    D.ledgerPanel(ctx, 904, 368, 360, SL.LEDGER.climax, false);
    D.footer(ctx, W, H);
    D.vignette(ctx, W, H);
  };

  /* FRAME 3 — THE SALTGATE. A priced decision at the arch, with the
     twelve district stamps as scope-proof inside the gameplay. */
  D.sceneGate = function (ctx, W, H) {
    var horizon = 246;
    vista(ctx, W, H, horizon, 37);
    horizonLandmark(ctx, 'bell', 806, 318, 84, '#e8b64c', 'Toll Bell', '0.4 km', 168);
    horizonLandmark(ctx, 'tower', 150, 322, 72, '#c94f36', 'Stamp Wall', '0.6 km', 190);
    /* The gate itself, big, centre-left, road running through it. */
    D.groundRoad(ctx, [
      { x: 470, y: 712, w: 300 }, { x: 472, y: 580, w: 210 },
      { x: 474, y: 470, w: 140 }, { x: 476, y: 392, w: 92 }
    ], '#e8d2a4', '#9a6b14', { seed: 41 });
    D.building(ctx, 'gate', 500, 502, 296, '#e8b64c');
    D.nameSign(ctx, 536, 142, 'Saltgate Arch', 'pay salt·stamina·time', 0.95);
    /* Bunting of the twelve district colours over the road. */
    D.flagBunting(ctx, 210, 300, 742, 300,
      SL.DISTRICTS.map(function (d) { return d.hue; }));
    D.saltPile(ctx, 150, 560, 150);
    D.pool(ctx, 800, 520, 300, 44);
    D.reeds(ctx, 860, 470, 88, 81);
    /* Sister Anselma at the toll board; Mara and cart before the arch. */
    D.keeper(ctx, 648, 560, 216, '#e8b64c', 'welcome');
    D.textShadow(ctx, 'Sister Anselma, gate keeper', 648, 586, 17, '#fff6e0', 'center');
    D.cart(ctx, 356, 596, 220, { wheelAngle: 0.9 });
    D.mara(ctx, 196, 664, 286, 'stand');
    D.routeLabel(ctx, 196, 356, 'Mara Venn · letter 2 of 6', '#7e2a1a', 15);
    /* Toll board nailed by the arch. */
    D.card(ctx, 690, 356, 196, 118, '#fff6e0');
    D.text(ctx, 'TOLL BOARD', 788, 380, 17, '#7e2a1a', 'center', '800');
    D.text(ctx, 'salt · stamina · time', 788, 406, 14.5, '#5f3c1f', 'center', '700');
    D.text(ctx, 'never nothing', 788, 430, 16, '#c94f36', 'center', '800');
    D.text(ctx, '— Anselma', 788, 454, 13.5, '#9a6b14', 'center', '700');
    D.foreground(ctx, W, H, 303);
    /* Panels. */
    D.ruleBanner(ctx, W, 40, 41);
    D.hudChip(ctx, 16, 82, {
      score: 645, breakdown: '645 = 150 letter + 5×35 + 7×40 parcels + 40',
      salt: 7, stamina: 64, letter: 2, minutes: 118
    });
    D.minimap(ctx, 920, 82, 330, {
      px: 1800, py: 600, targetName: 'Saltgate Arch',
      title: 'SALTGATE — letter 2 of 6, road east priced'
    });
    D.pricePanel(ctx, 904, 368, SL.GATE_CHOICES,
      'PAY THE GATE — choose your price', 1, true);
    D.stampStrip(ctx, 300, 566, 560, 7);
    D.footer(ctx, W, H);
    D.vignette(ctx, W, H);
  };

  /* FRAME 4 — TROPHY, hard-earned. Giant total with every line adding
     up, the four decisions that mattered, salt 1 and stamina 12 left
     (no 100%, no zero-error run), and the journey map. */
  D.sceneTrophy = function (ctx, W, H) {
    var horizon = 238;
    vista(ctx, W, H, horizon, 53);
    horizonLandmark(ctx, 'tower', 180, 316, 84, '#14666b', 'Postmere Light', '0.3 km', 176);
    horizonLandmark(ctx, 'house', 820, 322, 92, '#14666b', 'Mere Keeper House', 'arrived', 190);
    D.pool(ctx, 520, 430, 420, 52);
    D.reeds(ctx, 300, 420, 92, 91);
    D.reeds(ctx, 760, 452, 100, 92);
    D.saltPile(ctx, 96, 520, 140);
    /* The dissolved road behind her, all the way to the horizon. */
    D.dissolvingRoad(ctx, [
      { x: 240, y: 714, w: 200 }, { x: 330, y: 620, w: 150 },
      { x: 420, y: 540, w: 112 }, { x: 510, y: 470, w: 82 },
      { x: 600, y: 414, w: 58 }, { x: 700, y: 368, w: 40 }
    ], 1);
    /* The six letter keepers stand in a row across the middle ground,
       each named, in district colours — the journey made visible. */
    var rowKeepers = [
      ['Old Tomas', '#c94f36'], ['Anselma', '#e8b64c'], ['Ysolde', '#1f7a72'],
      ['Ruel', '#5d8a3c'], ['Sabel', '#8c2f4a'], ['Uma', '#14666b']
    ];
    rowKeepers.forEach(function (k, i) {
      var kx = 448 + i * 88;
      D.keeper(ctx, kx, 482, 142, k[1], 'welcome');
      D.routeLabel(ctx, kx, 322, k[0], '#5f3c1f', 13);
    });
    /* Mara reading the last letter aloud with Ilya; cart beside her. */
    D.cart(ctx, 560, 600, 240, { wheelAngle: 2.1 });
    D.keeper(ctx, 660, 656, 248, '#14666b', 'welcome');
    D.routeLabel(ctx, 660, 392, 'Mere Keeper Ilya', '#0f4f49', 15);
    D.mara(ctx, 428, 682, 300, 'read');
    /* Relics of the road in the near ground: 6 envelopes, bell, sack. */
    D.journeyProps(ctx, 452, 528);
    D.foreground(ctx, W, H, 404);
    D.routeLabel(ctx, 428, 366, 'Mara Venn — all 6 letters delivered', '#7e2a1a', 16);
    /* Panels: rule, remaining resources, journey map, final ledger. */
    D.ruleBanner(ctx, W, 40, 41);
    D.hudChip(ctx, 16, 82, {
      score: 2075, breakdown: '2075 = 750 + 90 wet + 490 + 440 + 185 + 120',
      salt: 1, stamina: 12, letter: 6, minutes: 352
    });
    D.routeLabel(ctx, 192, 224, 'salt 1 · stamina 12 left', '#7e2a1a', 15);
    D.minimap(ctx, 920, 82, 330, {
      px: 4560, py: 3060, targetName: 'Mere Keeper House',
      title: 'THE JOURNEY — every red dash a road she used'
    });
    D.ledgerPanel(ctx, 904, 368, 360, SL.LEDGER.trophy, true);
    /* Decisions that mattered, bottom-left. */
    var dx = 16, dy = 452, dw = 372;
    D.card(ctx, dx, dy, dw, 196, '#fff6e0');
    D.text(ctx, 'DECISIONS THAT MATTERED', dx + dw / 2, dy + 24, 16.5, '#7e2a1a', 'center', '800');
    SL.DECISIONS.forEach(function (line, i) {
      var words = line.split(' '), rows = [''], ri = 0;
      words.forEach(function (word) {
        if ((rows[ri] + ' ' + word).length > 44) { rows.push(word); ri++; }
        else rows[ri] = rows[ri] ? rows[ri] + ' ' + word : word;
      });
      rows.forEach(function (row, j) {
        D.text(ctx, (j === 0 ? '• ' : '  ') + row, dx + 16, dy + 52 + i * 38 + j * 17,
          13.5, '#2b1d12', 'left', '700');
      });
    });
    D.footer(ctx, W, H);
    D.vignette(ctx, W, H);
  };

  /* Title moment before the ride: the flats at dawn, Mara and the cart,
     the rule, and how to play. Shown until the first key or click. */
  D.sceneTitle = function (ctx, W, H) {
    var horizon = 262;
    vista(ctx, W, H, horizon, 67);
    horizonLandmark(ctx, 'bell', 640, 336, 110, '#e8b64c', 'Bell Causeway', '2.7 km', 150);
    horizonLandmark(ctx, 'gate', 300, 330, 120, '#e8b64c', 'Saltgate Arch', '1.2 km', 196);
    horizonLandmark(ctx, 'tower', 940, 328, 82, '#14666b', 'Postmere Light', '6.4 km', 196);
    D.pool(ctx, 760, 470, 340, 46);
    D.reeds(ctx, 480, 420, 80, 97);
    D.saltPile(ctx, 1050, 540, 170);
    D.groundRoad(ctx, [
      { x: 420, y: 712, w: 190 }, { x: 500, y: 580, w: 130 },
      { x: 575, y: 470, w: 86 }, { x: 628, y: 380, w: 52 }
    ], '#e8b64c', '#9a6b14', { seed: 51 });
    D.dissolvingRoad(ctx, [
      { x: 40, y: 714, w: 220 }, { x: 160, y: 646, w: 170 },
      { x: 262, y: 596, w: 130 }
    ], 0.6);
    D.cart(ctx, 520, 596, 264, { wheelAngle: 0.2 });
    D.mara(ctx, 330, 688, 320, 'pull');
    D.textShadow(ctx, 'THE SALT LEDGER', W / 2, 74, 64, '#fff6e0', 'center');
    D.ruleBanner(ctx, W, 140, 34);
    D.textShadow(ctx, 'Mara Venn, 17, delivers six sealed letters before the flood —',
      W / 2, 196, 21, '#fff6e0', 'center');
    D.textShadow(ctx, 'every road she rides dissolves behind her wheels.',
      W / 2, 226, 21, '#fff6e0', 'center');
    D.controlsHint(ctx, 896, 392);
    D.minimap(ctx, 920, 82, 330, {
      px: 360, py: 730, targetName: 'Saltgate Arch',
      title: 'THE FLATS — 144 priced routes'
    });
    D.textShadow(ctx, 'press any key or click to ride', 330, 716 - 24, 19, '#ffdf9e', 'center');
    D.footer(ctx, W, H);
    D.vignette(ctx, W, H);
  };

  D.SCENES = {
    cover: D.sceneCover, climax: D.sceneClimax,
    gate: D.sceneGate, trophy: D.sceneTrophy, title: D.sceneTitle
  };
})();
