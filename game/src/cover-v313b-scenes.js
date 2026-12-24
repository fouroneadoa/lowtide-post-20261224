/* THE SALT LEDGER v3.13b — scene repaints using v3.13 soft sacks,
   living water and textured ground. Sack budgets (runtime counted
   in window.__v313): cover 26/28, climax 30/35, gate 15, trophy 15.
   Mara climax bbox is kept sack-free; tags/pills redrawn in place
   so every price, sum and label of v3.12 survives unchanged. */
(function () {
  'use strict';
  var G = window.SL3;
  var V = window.__v313kit;
  if (!G || !V || G.__v313b) return;
  G.__v313b = true;
  var audit = window.__v313;

  function cover(c) {
    /* mid causeway cart: boxy stack -> hill ground + 4 soft sacks */
    V.ground(c, 500, 246, 168, 124, 31301, false);
    V.pile(c, 600, 368, 36, [3, 1], 31302);
    /* right sack wall -> open salt flat with the mudcut sheen */
    V.ground(c, 648, 372, 302, 274, 31303, true);
    V.water(c, [952, 470], [820, 520], [676, 612], 17, 30, 31304);
    V.cart(c, 820, 622, 1.0, 31305, 5);
    V.pile(c, 716, 502, 46, [3, 2], 31306);
    V.pile(c, 892, 472, 42, [3, 2], 31307);
    V.sack(c, 668, 640, 54, 31308, false);
    V.sack(c, 922, 638, 48, 31309, true);
    /* foreground channel: living water under Mara's road */
    V.ground(c, -10, 540, 360, 60, 31310, true);
    V.water(c, [-30, 628], [190, 578], [470, 626], 34, 22, 31311);
    V.sack(c, 96, 560, 44, 31312, false);
    V.sack(c, 150, 566, 40, 31313, false);
    /* people back on real ground, red keeper included */
    V.keeper(c, 520, 614, 0.92, '#7a2e4a', false, false, 'Keeper An');
    V.keeper(c, 598, 626, 1.1, '#14606b', false, true, 'Keeper Bao');
    V.keeper(c, 684, 620, 1.12, '#a63d2c', false, false, 'red keeper');
    V.keeper(c, 880, 630, 1.06, '#7a2e4a', false, false, 'Keeper Cuong');
    if (G.maraCart) G.maraCart(c, 415, 640, 1.08, 0.7);
    /* labels + priced tags redrawn exactly where they stood */
    G.pill(c, 500, 432, 'Keeper An', 'ledger', 14, 'center');
    G.pill(c, 656, 408, 'Keeper Bao', '', 14, 'center');
    G.pill(c, 880, 600, 'Keeper Cuong', '', 14, 'center');
    G.pill(c, 812, 528, 'Salt cart ·', 'soft salt', 14, 'center');
    G.routeTag(c, 618, 352, 'A', '+120', '2.7 km · 14 min',
               '#b07a1e', 21);
  }
  function climax(c) {
    /* every sack wall repainted as wet flood flat first */
    V.ground(c, -12, 386, 348, 260, 31321, true);
    V.ground(c, 330, 408, 372, 238, 31322, true);
    V.ground(c, 696, 380, 238, 266, 31323, true);
    V.ground(c, 376, 258, 264, 138, 31324, false);
    V.ground(c, 628, 304, 184, 64, 31335, false);
    /* flood channel sweeping under Mara, foam on both banks */
    V.water(c, [-30, 638], [240, 596], [560, 638], 30, 20, 31325);
    V.water(c, [928, 556], [842, 594], [742, 640], 18, 26, 31326);
    /* 30 soft sacks, none inside Mara's bbox x335..575 y435..646 */
    V.cart(c, 138, 600, 1.0, 31327, 5);
    V.pile(c, 262, 560, 48, [3, 2], 31328);
    V.pile(c, 470, 388, 38, [3, 2], 31329);
    V.pile(c, 826, 540, 50, [3, 2, 1], 31330);
    V.pile(c, 646, 628, 46, [3, 1], 31331);
    V.sack(c, 52, 640, 52, 31332, true);
    V.sack(c, 920, 642, 50, 31333, false);
    V.sack(c, 640, 452, 40, 31334, false);
    /* keepers on the ground; hauler clear of Mara's silhouette */
    V.keeper(c, 118, 566, 0.82, '#14606b', false, false, 'caravan');
    V.keeper(c, 302, 600, 0.96, '#7a2e4a', false, false, 'hauler');
    V.keeper(c, 716, 492, 0.84, '#a63d2c', false, false, 'Keeper Bao');
    V.keeper(c, 862, 612, 1.12, '#14606b', false, false, 'Keeper Cuong');
    /* MARA WHOLE, front layer, nothing over her body */
    if (G.maraCart) G.maraCart(c, 430, 644, 1.12, 2.1);
    audit.maraBbox = { x: 335, y: 435, w: 240, h: 211 };
    audit.maraSackOverlap = V.boxes().filter(function (b) {
      var m = audit.maraBbox;
      return b.x < m.x + m.w && b.x + b.w > m.x &&
             b.y < m.y + m.h && b.y + b.h > m.y;
    });
    G.pill(c, 430, 398, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
    G.pill(c, 627, 395, 'Salt carts escaping', '', 14, 'center');
    V.keeper(c, 724, 338, 0.92, '#14606b', true, false, 'Keeper Ysolde');
    G.pill(c, 724, 214, 'Keeper Ysolde', 'haul-out!', 15, 'center');
    G.pill(c, 700, 338, 'Keeper Bao', 'hauls', 14, 'center');
    G.pill(c, 16, 620, 'THE TIDE TOOK HER ROAD', '', 15, 'left');
    G.routeTag(c, 605, 445, 'B', '+150 −60', 'LETTER WET · 9 min',
               '#a63d2c', 21);
  }
  function gate(c) {
    V.ground(c, -12, 290, 302, 356, 31341, true);
    V.water(c, [-30, 636], [150, 592], [372, 632], 30, 20, 31342);
    V.cart(c, 128, 545, 0.95, 31343, 5);
    V.pile(c, 238, 500, 44, [3, 2], 31344);
    V.pile(c, 92, 430, 38, [3, 2], 31345);
    V.keeper(c, 272, 586, 0.9, '#14606b', false, false, 'queue keeper');
    if (G.maraCart) G.maraCart(c, 402, 644, 1.04, 1.3);
    G.pill(c, 152, 312, 'Saltgate queue', 'waiting on tide',
           14, 'center');
    G.pill(c, 402, 404, 'Mara Venn, 17', 'letter 2 of 6', 16, 'center');
    G.pill(c, 14, 622, 'HER ROAD IS MELTING AWAY', '', 15, 'left');
    G.routeTag(c, 212, 502, 'C', '+135', 'reed boat under',
               '#14606b', 20);
  }
  function trophy(c) {
    V.ground(c, -12, 396, 344, 250, 31351, false);
    V.water(c, [-30, 638], [170, 600], [400, 634], 28, 18, 31352);
    V.cart(c, 140, 596, 0.98, 31353, 5);
    V.pile(c, 262, 540, 46, [3, 2], 31354);
    V.pile(c, 96, 478, 40, [3, 2], 31355);
    V.keeper(c, 212, 560, 0.86, '#14606b', false, false, 'home keeper');
    if (G.maraCart) G.maraCart(c, 452, 644, 1.04, 0.2, { noFlag: false });
    G.pill(c, 140, 380, 'Postmere home caravan', 'salt brought in', 14,
           'center');
    G.pill(c, 14, 622, 'NO ROAD BACK: ALL GONE', '', 15, 'left');
  }
  var SCENES = { sceneCover: ['cover', cover],
                 sceneClimax: ['climax', climax],
                 sceneGate: ['gate', gate],
                 sceneTrophy: ['trophy', trophy] };
  Object.keys(SCENES).forEach(function (name) {
    var orig = G[name];
    if (!orig || orig.__v313) return;
    var scene = SCENES[name][0], paint = SCENES[name][1];
    var wrapped = function (c, state) {
      V.reset();
      var r = orig.call(G, c, state);
      try { paint(c); }
      catch (e) { audit.sceneError = String(e && e.message || e); }
      audit.scene = scene;
      audit.sacks = V.count();
      audit.redSeals = V.seals();
      audit.sealRatio = audit.sacks
        ? Math.round(audit.redSeals / audit.sacks * 1000) / 1000 : 0;
      audit.ripples = V.ripples();
      audit.foam = V.foam();
      audit.keeperFeet = V.feet();
      if (scene !== 'climax') {
        audit.maraBbox = null; audit.maraSackOverlap = [];
      }
      var v310 = window.__v310 || {};
      audit.dollarOnSack = v310.dollarPainted || 0;
      if (v310.sceneError) audit.sceneError = v310.sceneError;
      var el = document.getElementById('v313-audit');
      if (!el) {
        el = document.createElement('div');
        el.id = 'v313-audit'; el.style.display = 'none';
        document.body.appendChild(el);
      }
      el.textContent = 'V313AUDIT ' + JSON.stringify(audit);
      return r;
    };
    wrapped.__v313 = true;
    G[name] = wrapped;
  });
})();
