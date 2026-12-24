/* THE SALT LEDGER v3.2 — foreground mass for the cover.
   A keeper caravan hauling the salt cart across the melt edge fills
   the lower-right foreground (the flock-mass lesson): four named
   keepers, a cart stacked with salt sacks, tall salt grass at the
   right edge. Sun from the left, every shadow long to the right.
   Mass bounding box: x 540..945, y 350..646. */
(function () {
  'use strict';
  var G = window.SL3;

  function sack(c, x, y, w, h, tone) {
    c.save();
    c.shadowColor = 'rgba(60,26,24,0.45)'; c.shadowBlur = 5; c.shadowOffsetX = 5;
    G.rr(c, x, y, w, h, 13);
    c.fillStyle = tone; c.fill();
    c.shadowBlur = 0; c.shadowOffsetX = 0;
    c.strokeStyle = 'rgba(96,58,34,0.8)'; c.lineWidth = 2; c.stroke();
    /* tied neck + seam */
    c.strokeStyle = 'rgba(96,58,34,0.65)'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(x + 7, y + 9); c.lineTo(x + w - 7, y + 9); c.stroke();
    c.beginPath(); c.moveTo(x + w / 2, y + 10); c.lineTo(x + w / 2, y + h - 7); c.stroke();
    G.text(c, 'S', x + w / 2, y + h / 2 + 7, 21, '#8a5a2a', 'center', 800);
    /* lit left edge */
    c.strokeStyle = 'rgba(255,252,240,0.9)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x + 4, y + h - 8); c.lineTo(x + 4, y + 10); c.stroke();
    c.restore();
  }

  function wheel(c, x, y, r) {
    G.shadow(c, x, y + r - 4, r * 2.6, 13, 0.34);
    c.save(); c.lineCap = 'round';
    c.strokeStyle = '#4a2c1c'; c.lineWidth = 7;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#7a4a28'; c.lineWidth = 4;
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3 + 0.35;
      c.beginPath(); c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3)); c.stroke();
    }
    c.fillStyle = '#c8432b';
    c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(255,240,210,0.85)'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(x, y, r - 5, Math.PI * 0.75, Math.PI * 1.45); c.stroke();
    c.restore();
  }

  /* The salt cart: plank bed, nine sacks, flag, haul rope to the left. */
  G.v32SaltCart = function (c, x, y) {
    /* haul rope toward Keeper Bao */
    c.save(); c.strokeStyle = '#5d3b26'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 96, y - 62);
    c.quadraticCurveTo(x - 150, y - 44, x - 196, y - 78); c.stroke();
    c.restore();
    /* bed with lit top and shadow side */
    G.poly(c, [[x - 104, y - 58], [x + 108, y - 58], [x + 92, y - 6], [x - 88, y - 6]],
           '#8a5426', 'rgba(58,32,18,0.9)', 2.4);
    G.poly(c, [[x - 104, y - 58], [x + 108, y - 58], [x + 96, y - 44], [x - 92, y - 44]],
           '#c07f3a');
    c.save(); c.strokeStyle = 'rgba(58,32,18,0.55)'; c.lineWidth = 2;
    [-64, -22, 22, 64].forEach(function (dx) {
      c.beginPath(); c.moveTo(x + dx, y - 56); c.lineTo(x + dx * 0.9, y - 10); c.stroke();
    });
    c.restore();
    /* sacks: two rows, sunlit cream against brick shadow */
    sack(c, x - 92, y - 112, 62, 58, '#f7e3b8');
    sack(c, x - 26, y - 118, 64, 62, '#fdf0d0');
    sack(c, x + 42, y - 110, 60, 56, '#f2d9a8');
    sack(c, x - 58, y - 158, 60, 52, '#fdf0d0');
    sack(c, x + 8, y - 162, 62, 54, '#f7e3b8');
    /* flag on the load, streaming right */
    c.save(); c.strokeStyle = '#5d3b26'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 34, y - 150); c.lineTo(x + 34, y - 216); c.stroke();
    c.fillStyle = '#c8432b';
    c.beginPath(); c.moveTo(x + 34, y - 216);
    c.quadraticCurveTo(x + 72, y - 210, x + 92, y - 198);
    c.quadraticCurveTo(x + 68, y - 192, x + 34, y - 188);
    c.closePath(); c.fill();
    c.restore();
    wheel(c, x - 66, y + 22, 40);
    wheel(c, x + 70, y + 22, 40);
  };
})();

/* The caravan itself (second half): named keepers + tall grass. */
(function () {
  'use strict';
  var G = window.SL3;

  G.v32Caravan = function (c) {
    /* tall salt grass, right edge — near layer, height 350..646 */
    G.reeds(c, 928, 646, 3.1, 301, '#6d7f2e');
    G.reeds(c, 896, 646, 2.5, 302, '#93a03c');
    G.reeds(c, 556, 646, 1.7, 303, '#7d8f3e');
    /* rear keeper, smaller, waving Mara through */
    G.keeper(c, 548, 586, 1.05, '#7a2e4a', true, false);
    /* cart first so keepers overlap its edges, not the sacks */
    G.v32SaltCart(c, 798, 546);
    /* Keeper Bao hauls the rope; Keeper An leads with the ledger;
       Keeper Cuong steadies the load at the grass edge */
    G.keeper(c, 688, 600, 1.42, '#a63d2c', false, false);
    G.keeper(c, 596, 608, 1.5, '#14606b', false, true);
    G.keeper(c, 912, 604, 1.38, '#7a2e4a', false, false);
    /* names on the people, small and clear of the route tags */
    G.pill(c, 524, 430, 'Keeper An', 'ledger', 13, 'center');
    G.pill(c, 672, 404, 'Keeper Bao', 'hauls', 13, 'center');
    G.pill(c, 798, 534, 'Salt cart', '9 sacks', 13, 'center');
    /* foreground grass in front of the caravan feet */
    G.reeds(c, 938, 646, 2.8, 304, '#6d7f2e');
    G.reeds(c, 552, 646, 1.9, 305, '#93a03c');
    G.pill(c, 878, 622, 'Keeper Cuong', '', 13, 'center');
  };
})();
