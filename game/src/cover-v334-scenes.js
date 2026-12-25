/* THE SALT LEDGER v3.34 — four frames, one salt-flat morning.
   Cover (the priced choice) -> climax (the tide collects −60)
   -> gate (pay the toll) -> trophy (final page 2075).
   Every frame: 3-face village in depth rows, soft cotton clouds,
   Mara over-the-shoulder, recipient big face, envelope between
   their hands, one SALT plaque, panel+minimap under 15%. */
(function () {
  'use strict';
  var G = window.SL3;

  /* Shared world: sky, flats, converging causeway, village rows,
     bell tower, faceted salt, sacks, reeds. Returns house count. */
  G.backdrop334 = function (c, seed, opts) {
    opts = opts || {};
    G.sky334(c, seed, opts.warm);
    G.ground(c, seed + 4, opts.flood);
    G.causeway334(c, 656, 322, seed + 9);
    var houses = G.village334(c, seed + 21, opts.skip);
    if (!opts.noTower) {
      G.tower334(c, 656, 334, 62, 148, '#b03a2e', '#fdf0d4');
      houses++;
    }
    /* faceted salt mass both sides, sacks in the foreground */
    G.saltPile334(c, 238, 474, 150, 62, seed + 31);
    G.saltPile334(c, 918, 492, 138, 56, seed + 37);
    G.saltPile334(c, 150, 646, 210, 66, seed + 41);
    G.sacks334(c, 196, 646, 0.95, seed + 43);
    G.sacks334(c, 902, 646, 0.85, seed + 47);
    G.reeds(c, 300, 430, 0.6, seed + 51);
    G.reeds(c, 952, 610, 1.1, seed + 53);
    G.reeds(c, 96, 420, 0.7, seed + 57);
    return houses;
  };

  function finish(c, hud, law) {
    G.grain(c);
    G.hud(c, hud);
    G.footer334(c, law);
  }

  /* COVER — letter 5, the three priced roads, sum 980 on panel. */
  G.sceneCover = function (c, state) {
    G.backdrop334(c, 7, {});
    G.mara334(c);
    G.recipient334(c, '#2a5d8f', '#274b6e', '#f0b98c');
    G.envelope334(c, false);
    G.pill(c, 656, 106, 'Bell Causeway', '2.7 km', 18, 'center');
    G.pill(c, 330, 204, 'Marsh Chapel', '1.9 km', 15, 'center');
    G.pill(c, 112, 262, 'Post House', 'gone', 15, 'center');
    G.pill(c, 392, 224, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
    G.pill(c, 808, 196, 'Keeper Bao', 'waits', 16, 'center');
    G.tags334(c, 612, 372, 864, 514, 152, 402);
    G.letterCard334(c, 5, 'for Keeper Bao', 'Bell Causeway · 5 dry', '#a63d2c');
    G.plaque334(c, 24, 594);
    G.minimap(c, {});
    G.pricePanel334(c, {
      title: 'CHOOSE — no choice, no road',
      sub: 'to Bell Causeway · Keeper Bao waits',
      foot: '980 = 4×150 + 9×35 + 65 · salt 3'
    });
    finish(c, {
      left: 'Letter 5 of 6 · 10:56',
      mid: 'Keeper Bao waits — via Bell Causeway 2.7 km',
      right: 'score 980 · salt 3 · tide 12:40 · 104 min'
    }, 'SALT IS MONEY — THE ROAD MELTS BEHIND YOU');
  };

  /* CLIMAX — mudcut taken, tide wets the letter, total 90. */
  G.sceneClimax = function (c) {
    G.backdrop334(c, 13, { warm: true, flood: 400 });
    G.mara334(c);
    G.recipient334(c, '#14606b', '#0f4a54', '#e8a87c');
    G.envelope334(c, true);
    G.stamp334(c, 240, 296, 'LETTER WET −60', '#a63d2c', -0.09);
    G.pill(c, 656, 106, 'Bell Causeway', '0.8 km', 18, 'center');
    G.pill(c, 392, 224, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
    G.pill(c, 808, 196, 'Keeper Ysolde', 'haul-out!', 16, 'center');
    G.pill(c, 112, 262, 'Salt caravan', 'hauling out', 14, 'center');
    G.tags334(c, 612, 372, 864, 514, 152, 402);
    G.letterCard334(c, 5, 'for Keeper Bao', 'Bell Causeway · 5 wet', '#14606b');
    G.plaque334(c, 24, 594);
    G.minimap(c, { mx: 120, my: 92, heading: -0.5 });
    G.ledger334(c, {
      h: 272,
      title: 'THE MUDCUT TAKES ITS PRICE',
      sub: 'the tide collects in person',
      lines: [['letter 5, now wet', '150 − 60', 90],
              ['keeper haul-out fee', 'paid in salt', 0],
              ['Mudcut route bonus', 'lost to the mud', 0],
              ['salt kept for the gate', '3 kept', 0]],
      total: 90,
      decisions: ['Mudcut: 9 min saved, wet −60',
                  'Ysolde haul-out: paid in salt']
    });
    finish(c, {
      left: 'Letter 5 of 6 · 11:47',
      mid: 'The tide is on the mudcut — Ysolde hauls her out',
      right: 'score 980 · salt 3 · stam 3 · 53 min'
    }, 'THE TIDE EATS THE ROAD — THE LETTER PAYS −60');
  };
})();

/* ---- gate + trophy (second half) ---- */
(function () {
  'use strict';
  var G = window.SL3;

  function finish(c, hud, law) {
    G.grain(c);
    G.hud(c, hud);
    G.footer334(c, law);
  }

  /* GATE — the Saltgate arch as two 3-face towers and a beam,
     toll priced on the panel, sum 645. */
  G.sceneGate = function (c) {
    G.backdrop334(c, 19, { noTower: true });
    /* arch towers behind the figures */
    G.tower334(c, 492, 486, 92, 216, '#14606b', '#f6e3bc');
    G.tower334(c, 800, 486, 92, 216, '#14606b', '#f6e3bc');
    /* beam with thickness: lit top, dark underside */
    var bg = c.createLinearGradient(0, 252, 0, 306);
    bg.addColorStop(0, '#2a4a63'); bg.addColorStop(1, '#142b3d');
    c.fillStyle = bg;
    G.rr(c, 452, 252, 388, 54, 9); c.fill();
    c.strokeStyle = '#f2b63c'; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = 'rgba(255,232,185,0.85)'; c.fillRect(458, 254, 376, 3);
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(458, 298, 376, 6);
    G.text(c, 'SALT GATE', 596, 280, 30, '#f2b63c', 'center', 800);
    /* bells hanging under the beam */
    [520, 772].forEach(function (x) {
      c.strokeStyle = '#5d3b26'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x, 306); c.lineTo(x, 322); c.stroke();
      c.fillStyle = '#f2b63c';
      c.beginPath();
      c.moveTo(x - 13, 344);
      c.quadraticCurveTo(x, 316, x + 13, 344);
      c.lineTo(x + 17, 352); c.lineTo(x - 17, 352);
      c.closePath(); c.fill();
      c.strokeStyle = '#8a5a33'; c.lineWidth = 1.8; c.stroke();
    });
    G.mara334(c);
    G.recipient334(c, '#6e2e5a', '#4a1e42', '#f0b98c');
    G.envelope334(c, false);
    G.pill(c, 646, 150, 'Saltgate Arch', '2.2 km', 18, 'center');
    G.pill(c, 150, 204, 'Toll Bell', '1.1 km', 15, 'center');
    G.pill(c, 392, 224, 'Mara Venn, 17', 'letter 2 of 6', 16, 'center');
    G.pill(c, 808, 196, 'Sister Anselma', 'keeper', 16, 'center');
    G.tags334(c, 612, 372, 864, 514, 152, 402);
    G.letterCard334(c, 2, 'SALT GATE toll', 'paid 2 salt · 2 dry', '#6e2e5a');
    G.plaque334(c, 24, 594);
    G.minimap(c, { mx: 96, my: 104, heading: -0.9 });
    G.pricePanel334(c, {
      title: 'THE SALTGATE TOLL',
      sub: 'Sister Anselma stamps, or the tide does',
      foot: '645 = 150 + 175 + 280 + 40 · salt 5'
    });
    finish(c, {
      left: 'Letter 2 of 6 · 08:41',
      mid: 'Sister Anselma waits at the Saltgate Arch',
      right: 'score 645 · salt 5 · stam 34 · tide 12:40'
    }, 'EVERY GATE HAS A PRICE — PAY BEFORE THE TIDE');
  };

  /* TROPHY — bunting over Postmere, final page adds to 2075. */
  G.sceneTrophy = function (c) {
    G.backdrop334(c, 23, { warm: true });
    /* bunting: two sagging strings, flags lit/shade alternating */
    var cols = ['#c8432b', '#f2b63c', '#14606b', '#e8d3a8', '#7a2e4a'];
    [[52, 96, 640, 150, 1228, 92], [52, 150, 640, 202, 1228, 146]].forEach(
      function (s, si) {
        c.strokeStyle = 'rgba(93,59,38,0.85)'; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(s[0], s[1]);
        c.quadraticCurveTo(s[2], s[3], s[4], s[5]); c.stroke();
        for (var i = 1; i < 15; i++) {
          var t = i / 15, p = G.qp([s[0], s[1]], [s[2], s[3]], [s[4], s[5]], t);
          var q = G.qp([s[0], s[1]], [s[2], s[3]], [s[4], s[5]], t + 0.028);
          var col = cols[(i + si * 2) % cols.length];
          G.poly(c, [[p[0], p[1]], [q[0], q[1]], [(p[0] + q[0]) / 2 + 3, p[1] + 34]],
                 col, 'rgba(70,40,30,0.45)', 1.2);
          G.poly(c, [[(p[0] + q[0]) / 2, p[1] + 2], [q[0], q[1]],
                     [(p[0] + q[0]) / 2 + 3, p[1] + 34]],
                 'rgba(40,20,30,0.28)');
        }
      });
    G.mara334(c);
    G.recipient334(c, '#1c7a7c', '#14606b', '#e8a87c');
    G.envelope334(c, false);
    G.stamp334(c, 238, 296, '6 LETTERS HOME', '#14606b', -0.07);
    G.pill(c, 656, 106, 'Far Channel Light', '0.9 km', 15, 'center');
    G.pill(c, 392, 224, 'Mara Venn, 17', '6 of 6 delivered', 16, 'center');
    G.pill(c, 808, 196, 'Mere Keeper Ilya', 'reads it aloud', 15, 'center');
    G.pill(c, 112, 262, 'Last Post Box', '0.3 km', 14, 'center');
    G.tags334(c, 612, 372, 864, 514, 152, 402);
    G.letterCard334(c, 6, 'FINAL PAGE', 'letter 6 · home dry', '#14606b');
    G.plaque334(c, 24, 594);
    G.minimap(c, { mx: 214, my: 52, heading: -0.2 });
    G.ledger334(c, {
      h: 312,
      title: 'SALT LEDGER — FINAL PAGE',
      sub: 'every road gone, every letter home',
      lines: [['5 letters delivered dry', '5 × 150', 750],
              ['1 letter delivered wet', '150 − 60', 90],
              ['14 landmarks sighted', '14 × 35', 490],
              ['11 parcels signed for', '11 × 40', 440],
              ['route bonuses banked', 'priced · chosen', 185],
              ['tide bonus, home early', '38 min spare', 120]],
      total: 2075,
      decisions: ['Mudcut: 9 min saved, wet −60',
                  'Reed Boat: −1 salt, +135, dry']
    });
    finish(c, {
      left: '6 of 6 letters · 12:02',
      mid: 'Ilya reads the last page aloud to the mere',
      right: 'FINAL 2075 · salt 1 · 38 min spare'
    }, 'SHE CROSSED ON ROADS THAT NO LONGER EXIST');
  };
})();
