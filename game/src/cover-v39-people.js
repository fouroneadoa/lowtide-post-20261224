/* THE SALT LEDGER v3.9 — people gain volume, climax labels sit on
   salt-earth. Overlay after v3.8: long shadows thrown right (sun
   left, as everywhere), a shaded right side and a warm rim on the
   sun side of every keeper and Mara; then the climax label patch. */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G) return;
  var seed = 3947;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  /* [x, feetY, height, width] per figure, read off the v3.8 frames. */
  var PEOPLE = {
    cover: [
      [435, 606, 112, 82],  /* Mara on her cart */
      [535, 608, 150, 52],  /* Keeper An */
      [592, 622, 192, 72],  /* teal keeper with the ledger */
      [878, 620, 188, 66]   /* woman in purple, right */
    ],
    climax: [
      [126, 524, 168, 62],  /* caravan keeper, left */
      [358, 544, 158, 56],  /* woman in purple */
      [438, 622, 128, 84],  /* Mara, hauled out */
      [722, 520, 172, 64],  /* Keeper Bao */
      [882, 524, 196, 76]   /* Keeper Cuong */
    ],
    gate: [
      [404, 622, 122, 80],  /* Mara at the arch */
      [760, 524, 196, 78]   /* Sister Anselma */
    ],
    trophy: [
      [452, 622, 124, 82],  /* Mara, home */
      [688, 528, 200, 80]   /* Mere Keeper Ilya */
    ]
  };

  function shadePerson(c, x, feet, h, w) {
    var top = feet - h;
    c.save();
    /* long cast shadow to the right, layered for a soft edge */
    for (var i = 3; i >= 1; i--) {
      c.fillStyle = 'rgba(70,42,24,' + (0.07 + (3 - i) * 0.05) + ')';
      c.beginPath();
      c.ellipse(x + w * 0.72, feet + 5, w * (0.85 + i * 0.16),
                9 + i * 2.6, 0.05, 0, 6.29);
      c.fill();
    }
    /* contact shadow under the feet */
    c.fillStyle = 'rgba(58,34,20,0.42)';
    c.beginPath();
    c.ellipse(x + 4, feet + 3, w * 0.52, 8, 0, 0, 6.29);
    c.fill();
    /* shaded right side of the body: soft vertical wash, head spared */
    var grad = c.createLinearGradient(x, 0, x + w * 0.62, 0);
    grad.addColorStop(0, 'rgba(46,26,30,0)');
    grad.addColorStop(1, 'rgba(46,26,30,0.22)');
    c.fillStyle = grad;
    c.beginPath();
    c.ellipse(x + w * 0.2, top + h * 0.62, w * 0.42, h * 0.38, 0, 0, 6.29);
    c.fill();
    /* warm rim light down the sun (left) side */
    c.strokeStyle = 'rgba(255,216,150,0.75)';
    c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - w * 0.4, top + h * 0.3);
    c.quadraticCurveTo(x - w * 0.52, top + h * 0.62, x - w * 0.36, feet - 8);
    c.stroke();
    c.strokeStyle = 'rgba(255,232,182,0.5)'; c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(x - w * 0.3, top + h * 0.26);
    c.quadraticCurveTo(x - w * 0.42, top + h * 0.6, x - w * 0.27, feet - 14);
    c.stroke();
    c.restore();
  }

  /* Climax: the pale rectangle behind the Mara / Salt-carts labels
     becomes salt-earth — ochre dirt, white salt flecks, grass tufts —
     feathered into the ground, then both labels redrawn on top. */
  function climaxPatch(c) {
    seed = 3947;
    var x0 = 312, y0 = 376, x1 = 708, y1 = 420;
    c.save();
    for (var i = 4; i >= 0; i--) {
      var m = i * 7;
      var grad = c.createLinearGradient(x0, y0 - m, x0, y1 + m);
      grad.addColorStop(0, 'rgba(203,164,106,' + (0.32 + (4 - i) * 0.16) + ')');
      grad.addColorStop(1, 'rgba(168,124,74,' + (0.32 + (4 - i) * 0.16) + ')');
      c.fillStyle = grad;
      c.beginPath();
      c.ellipse((x0 + x1) / 2, (y0 + y1) / 2,
                (x1 - x0) / 2 + m, (y1 - y0) / 2 + m * 0.7, 0, 0, 6.29);
      c.fill();
    }
    /* salt flecks + dirt speckle */
    for (var s = 0; s < 260; s++) {
      var px = x0 + rnd() * (x1 - x0), py = y0 + rnd() * (y1 - y0);
      c.fillStyle = rnd() < 0.55 ? 'rgba(255,250,232,0.75)'
                                 : 'rgba(110,76,42,0.5)';
      c.fillRect(px, py, 2.4, 1.6);
    }
    /* grass strokes along the patch edge */
    c.strokeStyle = 'rgba(96,128,62,0.8)'; c.lineWidth = 1.8;
    c.lineCap = 'round';
    for (var gI = 0; gI < 46; gI++) {
      var gx = x0 + 8 + rnd() * (x1 - x0 - 16);
      var gy = y1 - 2 + rnd() * 8;
      c.beginPath(); c.moveTo(gx, gy);
      c.quadraticCurveTo(gx + 3, gy - 9, gx + 7 + rnd() * 5, gy - 14 - rnd() * 8);
      c.stroke();
    }
    c.restore();
    /* labels back on top, fully exposed */
    G.pill(c, 430, 398, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
    G.pill(c, 627, 388, 'Salt carts escaping', '', 14, 'center');
  }

  /* Wrap the four scenes: v3.8 frame first, then sacks, then people
     volume, then (climax) the label patch. Panel x>=948 untouched. */
  var NAMES = { sceneCover: 'cover', sceneClimax: 'climax',
                sceneGate: 'gate', sceneTrophy: 'trophy' };
  Object.keys(NAMES).forEach(function (name) {
    var orig = G[name];
    if (!orig) return;
    G[name] = function (c, state) {
      var r = orig.call(G, c, state);
      var scene = NAMES[name];
      if (window.__v39sacks) window.__v39sacks(c, scene);
      (PEOPLE[scene] || []).forEach(function (p) {
        shadePerson(c, p[0], p[1], p[2], p[3]);
      });
      if (scene === 'climax') climaxPatch(c);
      /* figures the sack overlay swallowed, redrawn in front */
      if (scene === 'cover' && G.keeper) {
        G.keeper(c, 872, 622, 1.12, '#7a2e4a', false, false);
        shadePerson(c, 872, 622, 188, 66);
      }
      if (scene === 'climax' && G.keeper) {
        G.keeper(c, 364, 548, 0.98, '#7a2e4a', false, false);
        shadePerson(c, 364, 548, 158, 56);
      }
      return r;
    };
  });
})();
