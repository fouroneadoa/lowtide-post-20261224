/* THE SALT LEDGER v3.2 — the melt wound, exposed.
   The dissolved road is a wide cracked sheet across the foreground:
   it starts at Mara's rear wheel and eats the whole bottom of the
   frame. Nothing stands on its main sheet — the caravan works its
   far edge, Mara rides its near lip, and the label is a small tag
   at the sheet's left edge, never over the wound itself. */
(function () {
  'use strict';
  var G = window.SL3;

  /* The wound polygon: top edge ~y500, notch at the route junction
     (x 500..650) so the three priced roads still meet Mara. */
  G.V32_MELT = [[0, 646], [945, 646], [945, 486], [812, 468],
                [668, 484], [636, 578], [512, 584], [476, 492],
                [312, 464], [128, 478], [0, 494]];

  G.v32Melt = function (c, rearWheel) {
    var pts = G.V32_MELT, r = G.rng(320), i;
    /* wet halo under the sheet */
    c.save(); c.globalAlpha = 0.4;
    G.poly(c, pts.map(function (p) { return [p[0], p[1] + 9]; }), '#2c1420');
    c.restore();
    /* black-turquoise water, brighter where it bubbles up */
    var g = c.createLinearGradient(0, 498, 0, G.FOOT);
    g.addColorStop(0, '#0a7d8d');
    g.addColorStop(0.4, '#08485c');
    g.addColorStop(1, '#04222e');
    G.poly(c, pts, g, 'rgba(255,240,205,0.9)', 2.6);
    /* turquoise upwelling veins across the sheet */
    c.save(); c.lineCap = 'round';
    for (i = 0; i < 26; i++) {
      var x = 20 + r() * 900, y = 522 + r() * 108;
      c.strokeStyle = 'rgba(64,214,220,' + (0.35 + r() * 0.45) + ')';
      c.lineWidth = 2 + r() * 3.6;
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + 34 + r() * 60, y - 8 - r() * 14,
                         x + 80 + r() * 110, y + (r() - 0.5) * 18);
      c.stroke();
    }
    /* broken salt plates tilting in the melt, kept sparse so the
       dark sheet stays exposed */
    for (i = 0; i < 9; i++) {
      var px = 24 + r() * 890, py = 520 + r() * 104, s = 8 + r() * 17;
      c.save(); c.translate(px, py); c.rotate((r() - 0.5) * 0.9);
      c.globalAlpha = 0.8 + r() * 0.2;
      G.poly(c, [[-s, 0], [-s * 0.3, -s * 0.42], [s * 0.7, -s * 0.3],
                 [s, s * 0.22], [0, s * 0.45]],
             r() > 0.42 ? '#f4dcb2' : '#dfa87e', 'rgba(70,36,30,0.85)', 1.4);
      c.restore();
    }
    /* foam bubbles */
    for (i = 0; i < 90; i++) {
      var bx = 12 + r() * 920, by = 516 + r() * 118, br = 1.8 + r() * 5.6;
      c.strokeStyle = 'rgba(200,246,242,' + (0.45 + r() * 0.55) + ')';
      c.lineWidth = 1.5;
      c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.8)';
      c.fillRect(bx - br * 0.4, by - br * 0.55, 2.2, 1.5);
    }
    /* cracks biting from the sheet edge into dry crust */
    c.strokeStyle = 'rgba(40,18,24,0.9)';
    for (i = 0; i < 18; i++) {
      var cx = 30 + r() * 880, cy = 502 + r() * 26;
      c.lineWidth = 2.4 - r() * 1.2;
      c.beginPath(); c.moveTo(cx, cy);
      c.lineTo(cx + (r() - 0.5) * 76, cy - 16 - r() * 36);
      c.lineTo(cx + (r() - 0.5) * 120, cy - 38 - r() * 46);
      c.stroke();
    }
    /* THE antagonist acting on the object: a bright crack runs from
       Mara's rear wheel straight into the sheet, foam at the bite */
    if (rearWheel) {
      c.strokeStyle = '#0a2e3c'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(rearWheel[0], rearWheel[1]);
      c.quadraticCurveTo(rearWheel[0] - 90, rearWheel[1] + 16,
                         rearWheel[0] - 210, rearWheel[1] + 4);
      c.stroke();
      c.strokeStyle = 'rgba(120,230,232,0.95)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(rearWheel[0], rearWheel[1]);
      c.quadraticCurveTo(rearWheel[0] - 90, rearWheel[1] + 13,
                         rearWheel[0] - 210, rearWheel[1] + 1);
      c.stroke();
      for (i = 0; i < 14; i++) {
        var fx = rearWheel[0] - r() * 200, fy = rearWheel[1] + (r() - 0.5) * 22;
        c.strokeStyle = 'rgba(255,255,250,0.9)'; c.lineWidth = 2;
        c.beginPath(); c.arc(fx, fy, 2 + r() * 4.4, 0, Math.PI * 2); c.stroke();
      }
    }
    c.restore();
    /* small edge tag (14px), at the sheet's left lip — not over it */
    G.pill(c, 12, 472, 'road melts behind you', '', 14, 'left');
  };
})();

/* Cover composition v3.2 (second half): terrain, priced roads,
   landmarks, exposed melt, Mara, caravan mass, panel, law. */
(function () {
  'use strict';
  var G = window.SL3;

  G.v32Labels = function (c) {
    G.pill(c, 655, 104, 'Bell Causeway', '2.7 km', 18, 'center');
    G.pill(c, 388, 214, 'Marsh Chapel', '1.9 km', 16, 'center');
    G.pill(c, 788, 180, 'Causeway End', '4.2 km', 15, 'center');
    G.pill(c, 892, 212, 'Saltgate', '5.6 km', 14, 'center');
    G.pill(c, 112, 274, 'Post House', 'gone', 15, 'center');
    /* priced decisions pinned ON their roads, clear of the caravan */
    G.routeTag(c, 648, 358, 'A', '+120', '2.7 km · 14 min', '#b07a1e', 21);
    G.routeTag(c, 862, 392, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 20);
    G.routeTag(c, 218, 452, 'C', '+135', '3.1 km · 17 min', '#14606b', 20);
    /* the wet price, tied to the melt sheet itself */
    G.pill(c, 352, 482, 'LETTER WET', '−60', 14, 'center');
    G.pill(c, 372, 392, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
  };

  G.sceneCover = function (c, state) {
    state = state || {};
    var mx = state.mx == null ? 372 : state.mx;
    G.sky(c, 7);
    G.v32Terrain(c);
    G.v32Pans(c);
    G.routes(c, { jx: 560, jy: 584 });
    G.landmarksCover(c);
    G.v32Melt(c, [mx - 78, 626]);
    G.maraCart(c, mx, 642, 1.02, state.phase == null ? 0.7 : state.phase);
    G.v32Caravan(c);
    G.grain(c);
    G.v32Labels(c);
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
