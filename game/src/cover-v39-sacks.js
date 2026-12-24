/* THE SALT LEDGER v3.9 — break the sack grid.
   Overlay only: varied cloth sacks (size 0.7–1.35x, tilted, cream /
   ochre / grey-blue / pale-brown) laid over the v3.8 uniform stacks,
   open mouths spilling white salt, and square sacks over every far
   round-sack cluster. Sun stays left, shadows fall right. */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G) return;

  var CLOTH = [
    ['#f3e5c3', '#d9c294', '#b89a68'], /* cream */
    ['#e8cf9e', '#c9a86a', '#9d7c48'], /* ochre */
    ['#cfd4cd', '#a9b2a8', '#7e8a80'], /* grey-blue */
    ['#e6cdb2', '#c4a37e', '#96754f'], /* pale brown */
    ['#f7edd2', '#e0cda2', '#bda075']  /* bleached */
  ];
  var seed = 3901;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  /* One cloth sack centred at (x,y), w x h, tilted rot radians.
     open=true: mouth gapes, salt mounds and spills down the front. */
  function sack(c, x, y, w, h, rot, cloth, open) {
    var col = CLOTH[cloth % CLOTH.length];
    c.save();
    /* ground shadow, thrown right by the left sun */
    c.fillStyle = 'rgba(74,44,26,0.30)';
    c.beginPath();
    c.ellipse(x + w * 0.34, y + h * 0.52, w * 0.62, h * 0.13, 0.06, 0, 6.29);
    c.fill();
    c.translate(x, y); c.rotate(rot);
    var hw = w / 2, hh = h / 2;
    /* body: square cloth with a soft bulge, never an egg */
    var grad = c.createLinearGradient(-hw, 0, hw, 0);
    grad.addColorStop(0, col[0]); grad.addColorStop(0.55, col[1]);
    grad.addColorStop(1, col[2]);
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(-hw + 3, -hh + 6);
    c.quadraticCurveTo(-hw, 0, -hw + 3, hh - 3);
    c.quadraticCurveTo(0, hh + 3, hw - 4, hh - 4);
    c.quadraticCurveTo(hw + 2, 0, hw - 3, -hh + 6);
    c.quadraticCurveTo(0, -hh - 2, -hw + 3, -hh + 6);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(96,66,38,0.55)'; c.lineWidth = 1.6; c.stroke();
    /* dark side face on the right */
    c.fillStyle = 'rgba(84,56,32,0.28)';
    c.beginPath();
    c.moveTo(hw * 0.55, -hh + 5);
    c.quadraticCurveTo(hw, 0, hw - 3, hh - 3);
    c.lineTo(hw * 0.55, hh - 3);
    c.closePath(); c.fill();
    /* sunlit rim down the left edge */
    c.strokeStyle = 'rgba(255,238,196,0.85)'; c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(-hw + 3, -hh + 8);
    c.quadraticCurveTo(-hw - 1, 0, -hw + 5, hh - 6);
    c.stroke();
    /* stitched seams */
    c.strokeStyle = 'rgba(110,80,46,0.6)'; c.lineWidth = 1.3;
    c.setLineDash([5, 4]);
    rr(c, -hw + 7, -hh + 9, w - 14, h - 16, 5); c.stroke();
    c.setLineDash([]);
    /* cloth grain */
    c.fillStyle = 'rgba(120,90,52,0.20)';
    for (var i = 0; i < 14; i++) {
      c.fillRect(-hw + 6 + rnd() * (w - 12), -hh + 8 + rnd() * (h - 16), 2.2, 1.4);
    }
    /* stamped salt mark */
    if (w > 34) {
      c.fillStyle = 'rgba(122,84,44,0.55)';
      c.font = '700 ' + Math.round(h * 0.34) + 'px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('$', -w * 0.06, h * 0.08);
    }
    if (open) {
      /* gaping mouth: dark throat, white salt mound heaped over */
      c.fillStyle = '#5d4630';
      c.beginPath(); c.ellipse(0, -hh + 4, hw * 0.72, h * 0.16, 0, 0, 6.29); c.fill();
      c.fillStyle = '#fffdf4';
      c.beginPath();
      c.moveTo(-hw * 0.7, -hh + 5);
      c.quadraticCurveTo(-hw * 0.25, -hh - h * 0.13, hw * 0.05, -hh - h * 0.1);
      c.quadraticCurveTo(hw * 0.45, -hh - h * 0.11, hw * 0.7, -hh + 5);
      c.quadraticCurveTo(0, -hh + h * 0.14, -hw * 0.7, -hh + 5);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(190,170,130,0.7)'; c.lineWidth = 1.2; c.stroke();
      /* salt spilling down the front face */
      c.fillStyle = 'rgba(255,253,244,0.95)';
      for (var s = 0; s < 18; s++) {
        var t = rnd();
        var sx = -hw * 0.3 + rnd() * hw * 0.75 + t * w * 0.12;
        var sy = -hh + 8 + t * (h - 12);
        c.beginPath(); c.arc(sx, sy, 0.9 + rnd() * 1.5 * (1 - t * 0.5), 0, 6.29); c.fill();
      }
      /* folded-back mouth flaps */
      c.fillStyle = col[2];
      c.beginPath();
      c.moveTo(-hw * 0.72, -hh + 3); c.lineTo(-hw * 1.02, -hh - h * 0.12);
      c.lineTo(-hw * 0.4, -hh - h * 0.05); c.closePath(); c.fill();
      c.beginPath();
      c.moveTo(hw * 0.72, -hh + 3); c.lineTo(hw * 1.0, -hh - h * 0.1);
      c.lineTo(hw * 0.42, -hh - h * 0.04); c.closePath(); c.fill();
    } else {
      /* gathered neck tied with red twine */
      c.fillStyle = col[0];
      c.beginPath();
      c.moveTo(-hw * 0.34, -hh + 4);
      c.quadraticCurveTo(-hw * 0.2, -hh - h * 0.11, 0, -hh - h * 0.24);
      c.quadraticCurveTo(hw * 0.22, -hh - h * 0.18, hw * 0.34, -hh + 4);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(96,66,38,0.5)'; c.lineWidth = 1.2; c.stroke();
      /* twine colour varies per sack (position hash): red on roughly
         one sack in five, the rest brown / teal / ochre / grey */
      var twHash = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      var twine = twHash < 0.2 ? '#b03a2e'
        : ['#8a5a30', '#14606b', '#b07a1e', '#6e6250'][Math.floor(twHash * 5) % 4];
      c.fillStyle = twine;
      rr(c, -hw * 0.36, -hh - h * 0.045, w * 0.36, Math.max(4, h * 0.09), 2); c.fill();
      c.strokeStyle = twine; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(hw * 0.1, -hh);
      c.quadraticCurveTo(hw * 0.34, -hh + h * 0.1, hw * 0.26, -hh + h * 0.24);
      c.stroke();
    }
    c.restore();
    if (open) {
      /* spilled pile at the foot, trailing right */
      c.fillStyle = 'rgba(255,253,244,0.92)';
      c.beginPath();
      c.ellipse(x + w * 0.22, y + h * 0.56, w * 0.42, h * 0.1, 0, 0, 6.29); c.fill();
      for (var p = 0; p < 16; p++) {
        c.beginPath();
        c.arc(x + w * 0.1 + rnd() * w * 0.85, y + h * 0.54 + rnd() * 7,
              0.8 + rnd() * 1.4, 0, 6.29);
        c.fill();
      }
    }
  }

  /* Cluster tables: [x, y, w, h, rot, cloth, open]. Sizes vary
     0.7–1.35x of the old uniform cell, tilts differ per sack. */
  var CLUSTERS = {
    cover: [
      /* main cart stack — grid broken, 3 open */
      [714, 404, 50, 42, -0.06, 2, 0], [772, 398, 60, 48, 0.04, 0, 0],
      [826, 406, 44, 40, 0.1, 3, 0], [712, 450, 68, 58, 0.05, 1, 0],
      [780, 444, 76, 64, -0.03, 4, 1], [830, 454, 50, 52, -0.09, 2, 0],
      [706, 500, 60, 52, -0.1, 3, 1], [772, 496, 82, 58, 0.02, 0, 0],
      [830, 504, 54, 48, 0.08, 1, 0], [668, 514, 44, 54, 0.3, 2, 1],
      /* far stack by Marsh Chapel */
      [500, 318, 26, 27, -0.07, 1, 0], [526, 315, 29, 30, 0.05, 0, 0],
      [502, 343, 31, 27, 0.04, 3, 0], [530, 341, 26, 29, -0.08, 2, 1],
      /* pair in the melt water, foreground left */
      [238, 614, 44, 52, -0.05, 4, 0], [296, 610, 50, 56, 0.07, 1, 1]
    ],
    climax: [
      /* left caravan, gap left for its keeper */
      [46, 410, 58, 48, -0.05, 0, 0], [210, 404, 64, 52, 0.04, 1, 0],
      [272, 416, 46, 44, 0.1, 3, 0], [44, 452, 72, 56, 0.03, 2, 1],
      [208, 448, 64, 60, -0.06, 4, 0], [270, 456, 54, 50, -0.1, 0, 0],
      [52, 500, 58, 44, -0.08, 1, 0], [214, 498, 76, 48, 0.05, 3, 1],
      [276, 502, 48, 42, 0.12, 2, 0],
      /* round far sacks, centre-left — squared over */
      [252, 474, 40, 38, -0.06, 4, 0], [288, 468, 44, 42, 0.05, 1, 1],
      [320, 476, 36, 36, -0.1, 2, 0],
      /* far stack on the causeway + pair by Keeper Bao */
      [500, 322, 34, 36, -0.06, 0, 0], [534, 318, 38, 40, 0.05, 3, 0],
      [566, 324, 30, 34, 0.1, 2, 0], [502, 352, 40, 32, 0.04, 1, 1],
      [540, 350, 34, 34, -0.07, 4, 0], [796, 356, 27, 34, -0.05, 1, 0],
      [822, 360, 25, 31, 0.08, 0, 0],
      /* right stack flanking Keeper Cuong + front row */
      [812, 436, 48, 56, -0.04, 3, 0], [930, 442, 36, 52, 0.07, 2, 0],
      [810, 492, 52, 54, 0.06, 0, 1], [932, 496, 34, 48, -0.08, 1, 0],
      [806, 536, 56, 42, -0.05, 4, 0], [880, 540, 70, 44, 0.03, 1, 1],
      /* small foreground cart, bottom centre-right */
      [600, 544, 40, 42, -0.06, 2, 0], [642, 540, 46, 46, 0.05, 0, 1],
      [684, 546, 38, 40, -0.1, 3, 0], [604, 586, 48, 42, 0.04, 1, 0],
      [650, 584, 42, 44, -0.05, 4, 1], [690, 588, 40, 40, 0.09, 2, 0]
    ],
    gate: [
      /* Saltgate queue, left */
      [62, 372, 49, 43, -0.05, 0, 0], [122, 366, 56, 48, 0.04, 1, 0],
      [184, 372, 45, 41, 0.1, 3, 0], [232, 370, 37, 39, -0.07, 2, 1],
      [58, 410, 64, 52, 0.03, 4, 1], [126, 406, 56, 56, -0.06, 2, 0],
      [188, 412, 62, 50, 0.06, 0, 0], [70, 452, 54, 40, -0.09, 1, 0],
      [140, 450, 68, 44, 0.02, 3, 1], [206, 454, 52, 40, 0.08, 4, 0],
      /* back row over the round far sacks */
      [48, 340, 42, 36, -0.06, 3, 0], [104, 336, 48, 40, 0.05, 0, 0],
      [162, 342, 40, 36, -0.09, 1, 1], [216, 338, 44, 38, 0.07, 4, 0],
      /* pair waiting by the reed boat */
      [202, 572, 38, 42, -0.06, 1, 1], [246, 570, 35, 39, 0.07, 0, 0]
    ],
    trophy: [
      /* home caravan, left */
      [58, 440, 53, 47, -0.05, 1, 0], [122, 434, 60, 52, 0.04, 0, 0],
      [188, 441, 49, 45, 0.1, 3, 0], [244, 438, 41, 43, -0.07, 2, 1],
      [54, 482, 66, 54, 0.03, 4, 1], [124, 478, 58, 58, -0.06, 2, 0],
      [190, 484, 64, 52, 0.06, 0, 0], [248, 480, 46, 48, -0.1, 1, 0],
      [66, 524, 58, 42, -0.08, 3, 0], [140, 522, 72, 46, 0.02, 4, 1],
      [214, 526, 56, 42, 0.09, 1, 0],
      /* round sacks at the far left edge — squared over */
      [16, 446, 38, 42, -0.06, 0, 0], [14, 492, 42, 44, 0.05, 3, 1],
      [18, 536, 36, 40, -0.1, 2, 0], [10, 468, 34, 40, 0.08, 4, 0],
      [12, 514, 32, 38, -0.05, 1, 0]
    ]
  };

  window.__v39sacks = function (c, scene) {
    seed = 3901;
    var list = CLUSTERS[scene] || [];
    var open = 0;
    list.forEach(function (s) {
      if (s[6]) open++;
      sack(c, s[0], s[1], s[2], s[3], s[4], s[5], !!s[6]);
    });
    return { total: list.length, open: open };
  };
})();
