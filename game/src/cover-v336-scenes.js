/* THE SALT LEDGER v3.36 — four frames, four different layouts.
   Cover: road owns bottom centre (455..825 at y=646, 370px = 28.9%),
   cart foreground left of it, Mara dạt trái, Bao profile dạt phải,
   letter small between hands, tag A planted beside the road.
   Climax/gate/trophy: recipient in one-eye profile every time,
   diagonal road with a different origin each frame, faceted salt
   foreground, cart changing side. Panels/minimap/HUD/footer and
   their sums are never painted over; touched labels redrawn whole. */
(function () {
  'use strict';
  var G = window.SL3, V = G.v336;
  var MARA_COAT = ['#d97e4e', '#c05a34', '#8a3a26'];
  var origCover = G.sceneCover, origClimax = G.sceneClimax;
  var origGate = G.sceneGate, origTrophy = G.sceneTrophy;

  function tags(c, ax, ay, bx, by) {
    G.routeTag(c, ax, ay, 'A', '+120', '2.7 km · 14 min', '#b07a1e', 22);
    G.routeTag(c, bx, by, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 21);
    G.routeTag(c, 150, 408, 'C', '+135', '3.1 km · 17 min', '#14606b', 21);
  }
  function patchTag(c, w) { /* erase the old A tag peeking by the road */
    c.fillStyle = '#df9a66'; c.fillRect(488, 336, w || 104, 76);
    if (w > 60) { /* scenic patch: roofs + pans, no blank slab */
      var g = c.createLinearGradient(0, 336, 0, 412);
      g.addColorStop(0, '#e8c9a0'); g.addColorStop(1, '#df9a66');
      c.fillStyle = g; c.fillRect(488, 336, w, 76);
      V.house3(c, 512, 414, 96, 58, '#fdf0d4', '#14606b');
      V.house3(c, 624, 414, 84, 50, '#fff3d8', '#a63d2c');
    }
    V.line(c, 488, 396, 592, 366, 'rgba(120,55,35,0.45)', 3);
    V.ell(c, 538, 388, 42, 12, 'rgba(64,170,178,0.45)', -0.1);
  }
  function arms(c, mx, my, rx, ry, coat) {
    V.line(c, mx, my, 560, 508, '#b04e2e', 19);
    V.ell(c, 566, 510, 16, 12, '#e8a87e');
    V.line(c, rx, ry, 738, 506, coat, 23);
    V.ell(c, 732, 508, 15, 11, '#eebd96');
  }
  function maraPill(c, sub) {
    G.pill(c, 398, 226, 'Mara Venn, 17', sub, 16, 'center');
  }

  /* COVER — the duel frame: route + vehicle + mass, all foreground. */
  G.sceneCover = function (c, state) {
    origCover(c, state);
    V.skyDeepen(c, false);
    G.pill(c, 655, 104, 'Bell Causeway', '2.7 km', 18, 'center');

    V.pans(c, 31); patchTag(c);
    V.house3(c, 262, 458, 118, 74, '#fdf0d4', '#14606b');
    V.house3(c, 852, 452, 92, 62, '#fff3d8', '#a63d2c');
    /* road exposed 455..805 between pile and pile at the bottom */
    V.road(c, 455, 825, 612, 702, 335);
    V.reeds(c, 292, 646, 1.05, 13);
    V.reeds(c, 922, 646, 0.95, 29);

    /* figures dạt to the edges, road centre stays open */
    V.mara(c, 205, 275, 1.0, MARA_COAT, [562, 512]);
    V.profile(c, 820, 262, 0.92,
              ['#3a6ea8', '#2a4f82', '#1c3558'], ['#3a6ea8', '#24466e'],
              [742, 512]);
    /* cart beside Mara, 212px wide, wheels read at thumbnail size */
    V.cart(c, 252, 646, 1.0);
    V.pile(c, 430, 646, 96, 70);
    V.pile(c, 882, 646, 124, 112);
    arms(c, 322, 458, 772, 462, '#2a4f82');
    V.letter(c, 568, 472, 168, 80);
    tags(c, 505, 405, 842, 560);
    G.pill(c, 805, 198, 'Keeper Bao', 'waits', 15, 'center');
    G.pill(c, 330, 200, 'Marsh Chapel', '1.9 km', 16, 'center');
    G.pill(c, 112, 252, 'Post House', 'gone', 15, 'center');
    maraPill(c, 'letter 5 of 6');
    V.letterCard(c, 5, 'for Keeper Bao', 'Bell Causeway · 5 dry', '#b03a2e');
    V.saltPlaque(c);
    V.grain(c, 0, 330, 946, 646, 120, 53);
  };

  /* CLIMAX — road swings in from lower-left, Ysolde hauls in profile. */
  G.sceneClimax = function (c) {
    origClimax(c);
    V.skyDeepen(c, true);
    G.pill(c, 655, 104, 'Bell Causeway', '0.8 km', 18, 'center');

    V.pans(c, 41); patchTag(c);
    V.house3(c, 268, 462, 110, 70, '#fdf0d4', '#14606b');
    V.road(c, 400, 782, 618, 706, 332);
    /* floodwater eating the left pan */
    V.ell(c, 330, 600, 130, 34, 'rgba(38,140,152,0.75)', -0.06);
    V.ell(c, 300, 590, 84, 20, 'rgba(190,240,238,0.8)', -0.06);
    V.reeds(c, 918, 646, 1.0, 37);
    V.mara(c, 188, 282, 0.97, MARA_COAT, [554, 518]);
    V.profile(c, 822, 270, 0.92,
              ['#1a7a72', '#14665e', '#0d4442'], ['#8a5a30', '#6d4526'],
              [730, 518]);
    V.cart(c, 240, 646, 0.94);
    V.pile(c, 882, 646, 124, 104);
    arms(c, 306, 464, 774, 468, '#14665e');
    V.letter(c, 560, 480, 164, 78);
    /* haul rope from Ysolde's hand down to the cart */
    V.curve(c, [726, 512], [600, 566], [448, 566], 'rgba(90,55,30,0.9)', 4);
    G.stamp(c, 252, 316, 'LETTER WET −60', '#a63d2c', -0.1);
    tags(c, 512, 405, 842, 560);
    G.pill(c, 800, 200, 'Keeper Ysolde', 'haul-out!', 15, 'center');
    G.pill(c, 112, 260, 'Salt caravan', 'hauling out', 15, 'center');
    maraPill(c, 'letter 5 of 6');
    V.letterCard(c, 5, 'for Keeper Bao', 'Bell Causeway · 5 wet', '#14606b');
    V.saltPlaque(c);
    V.grain(c, 0, 330, 946, 646, 120, 61);
  };

  /* GATE — road widest at lower-right, Anselma profile, sign clear. */
  G.sceneGate = function (c) {
    origGate(c);
    V.skyDeepen(c, false);
    G.pill(c, 640, 150, 'Saltgate Arch', '2.2 km', 19, 'center');
    V.pans(c, 43); patchTag(c, 224);
    V.house3(c, 856, 458, 88, 60, '#fff3d8', '#a63d2c');
    V.road(c, 478, 852, 596, 700, 428);
    V.reeds(c, 286, 646, 1.0, 17);
    V.reeds(c, 924, 646, 0.9, 23);

    V.mara(c, 196, 278, 0.98, MARA_COAT, [566, 506]);
    V.profile(c, 824, 266, 0.92,
              ['#8a4a72', '#6d3560', '#4a2442'], ['#7a2e5a', '#5a2144'],
              [746, 506]);
    V.cart(c, 238, 646, 0.9);
    V.pile(c, 882, 646, 124, 96);
    V.pile(c, 432, 646, 100, 64);
    arms(c, 314, 460, 776, 464, '#6d3560');
    V.letter(c, 572, 468, 168, 80);
    /* gate sign, whole text, clear of both hats */
    c.save();
    c.shadowColor = 'rgba(60,35,20,0.5)'; c.shadowBlur = 9; c.shadowOffsetY = 4;
    G.rr(c, 462, 258, 280, 48, 10); c.fillStyle = '#17303a'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#e8a81c'; c.lineWidth = 3; c.stroke();
    G.text(c, 'SALT GATE', 602, 283, 34, '#ffd94a', 'center', 800);
    c.restore();
    tags(c, 512, 408, 842, 560);
    G.pill(c, 822, 200, 'Sister Anselma', 'keeper', 16, 'center');
    G.pill(c, 150, 209, 'Toll Bell', '1.1 km', 15, 'center');
    maraPill(c, 'letter 2 of 6');
    V.letterCard(c, 2, 'SALT GATE toll', 'paid 2 salt · 2 dry', '#7a2e5a');
    V.saltPlaque(c);
    V.grain(c, 0, 330, 946, 646, 120, 67);
  };

  /* TROPHY — cart on the right now, bunting, Ilya reads in profile. */
  G.sceneTrophy = function (c) {
    origTrophy(c);
    V.skyDeepen(c, true);
    /* bunting strings, flags alternating, clear of the minimap */
    [[70, 138, 470, 168], [470, 168, 880, 130]].forEach(function (str, si) {
      V.curve(c, [str[0], str[1]], [(str[0] + str[2]) / 2, Math.max(str[1], str[3]) + 34],
              [str[2], str[3]], 'rgba(90,55,30,0.8)', 2.6);
      var cols = ['#c8432b', '#e8a81c', '#14606b', '#fdf0d4'];
      for (var i = 1; i < 9; i++) {
        var t = i / 9;
        var x = str[0] + (str[2] - str[0]) * t;
        var y = str[1] + (str[3] - str[1]) * t + Math.sin(t * Math.PI) * 30;
        V.poly(c, [[x - 13, y], [x + 13, y], [x, y + 30]], cols[(i + si) % 4]);
      }
    });
    G.pill(c, 655, 96, 'Far Channel Light', '0.9 km', 14, 'center');
    V.pans(c, 47); patchTag(c, 184);
    V.house3(c, 272, 466, 104, 66, '#fdf0d4', '#a63d2c');
    V.road(c, 418, 798, 606, 696, 360);
    V.reeds(c, 290, 646, 1.0, 19);
    V.mara(c, 192, 280, 0.98, MARA_COAT, [550, 500]);
    V.profile(c, 812, 258, 0.9,
              ['#1a7a72', '#14665e', '#0d4442'], ['#1a7a72', '#0f5450'],
              [726, 500]);
    /* cart foreground right this time, sacks heaped high */
    c.fillStyle = '#d97e4e'; c.fillRect(918, 498, 42, 110);
    V.cart(c, 724, 646, 0.92);
    V.pile(c, 380, 646, 116, 72);
    arms(c, 310, 462, 764, 456, '#14665e');
    V.letter(c, 556, 462, 164, 78);
    G.stamp(c, 252, 300, '6 LETTERS HOME', '#14606b', -0.07);
    tags(c, 505, 408, 842, 560);
    G.pill(c, 812, 198, 'Mere Keeper Ilya', 'reads it aloud', 15, 'center');
    G.pill(c, 112, 266, 'Last Post Box', '0.3 km', 15, 'center');
    maraPill(c, '6 of 6 delivered');
    V.letterCard(c, 6, 'FINAL PAGE', 'letter 6 · home dry', '#14606b');
    V.saltPlaque(c);
    V.grain(c, 0, 330, 946, 646, 120, 71);
  };
})();
