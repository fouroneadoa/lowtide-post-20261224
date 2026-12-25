'use strict';
/* v3.14 scenes: opaque repaint kills the feather ghost; climax is filled
   with living mass (caravan, reeds, plates, pools, birds), Mara big and
   central; cover keeper cluster is spread out on fresh opaque ground. */
(function () {
  var K = __v314kit;
  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }
  function finish(coveredSacks, baseSacks) {
    var a = K.audit();
    a.sacks = baseSacks - coveredSacks + a.sacks;
    a.sealRatio = a.sacks ? Math.round((a.redSeals / a.sacks) * 1000) / 1000 : 0;
    if (a.maraBbox) a.maraOverlap = a.elements.filter(function (e) {
      return overlaps(e, a.maraBbox);
    }).map(function (e) { return e.name; });
    window.__v314 = a;
    return a;
  }
  function coveredBy(patch) {
    if (!window.__v313kit || !__v313kit.boxes) return 0;
    return __v313kit.boxes().filter(function (b) { return overlaps(b, patch); }).length;
  }

  function skyPatch(c, x, y, w, h) { /* opaque sky, warm left to blue right */
    var g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#f2ddae'); g.addColorStop(0.45, '#dfe4cf'); g.addColorStop(1, '#a9cbdd');
    c.save(); c.fillStyle = g; c.fillRect(x, y, w, h);
    for (var i = 0; i < w * h / 900; i++) {
      c.fillStyle = i % 2 ? 'rgba(255,252,240,0.35)' : 'rgba(120,140,150,0.18)';
      c.fillRect(x + K.rnd() * w, y + K.rnd() * h, 2, 1.6); }
    c.restore();
  }
  function climax(c) {
    var a = K.begin('climax');
    var patch = { x: 0, y: 296, w: 948, h: 350 };
    var covered = coveredBy(patch);
    /* 1. OPAQUE ground over the whole old midground: ghost gone. */
    K.terrain(c, patch.x, patch.y, patch.w, patch.h, '#f0d49a', '#dfae6b', '#bd7f42');
    /* opaque sky/horizon over the old tower, old labels, old stamp top */
    skyPatch(c, 0, 214, 948, 84);
    skyPatch(c, 596, 128, 352, 168);
    c.save(); c.fillStyle = 'rgba(255,252,240,0.85)';
    [[150, 244, 120], [430, 232, 150], [700, 176, 130], [880, 150, 110]].forEach(function (cl) {
      c.beginPath(); c.ellipse(cl[0], cl[1], cl[2] / 2, 15, 0, 0, 7); c.fill(); });
    c.fillStyle = 'rgba(146,150,150,0.55)'; c.beginPath(); /* far hills */
    c.moveTo(0, 296); c.quadraticCurveTo(180, 252, 360, 288);
    c.quadraticCurveTo(560, 258, 740, 290); c.quadraticCurveTo(860, 268, 948, 292);
    c.lineTo(948, 296); c.closePath(); c.fill(); c.restore();
    var mc = K.pill(c, 300, 220, 'Marsh Chapel', ' gone', 16);
    K.el('Marsh Chapel label', mc.x, mc.y, mc.w, mc.h);
    /* distant reed line + salt plates: no flat empty field */
    K.reedBed(c, 8, 352, 330, 46, 120);
    K.reedBed(c, 724, 356, 216, 44, 90);
    [[120, 452, 92], [292, 486, 76], [770, 528, 88], [902, 500, 70],
     [196, 392, 64], [852, 404, 60], [330, 420, 58]].forEach(function (p) {
      K.saltPlate(c, p[0], p[1], p[2]); });
    /* tower + house redrawn whole (their bases were in the ghost band) */
    c.save();
    c.fillStyle = '#f7ecd2'; c.fillRect(738, 330, 74, 142);
    c.fillStyle = '#e3d0a8'; c.fillRect(738, 330, 20, 142);
    c.fillStyle = '#a83a28'; c.beginPath();
    c.moveTo(728, 332); c.lineTo(775, 282); c.lineTo(822, 332); c.closePath(); c.fill();
    c.fillStyle = '#31556e'; c.fillRect(762, 356, 24, 34); c.fillRect(762, 414, 24, 58);
    c.fillStyle = K.GOLD; c.beginPath(); c.arc(775, 278, 6, 0, 7); c.fill();
    c.fillStyle = '#fdf6e3'; c.fillRect(848, 392, 82, 80);
    c.fillStyle = '#177e8c'; c.beginPath();
    c.moveTo(840, 394); c.lineTo(889, 356); c.lineTo(938, 394); c.closePath(); c.fill();
    c.fillStyle = '#31556e'; c.fillRect(878, 420, 22, 52); c.fillRect(856, 406, 18, 22);
    c.restore();
    K.el('tower', 728, 282, 94, 190); K.el('house', 840, 356, 98, 116);
    /* 2. Living mass: caravan of salt carts hauling out, left */
    var cart2 = K.cart(c, 226, 482, 0.72, '#6b3a6e', 'caravan puller 2', 4);
    var cart1 = K.cart(c, 138, 556, 1.0, '#177e8c', 'caravan puller 1', 6);
    K.el('caravan cart 2', cart2.x, cart2.y, cart2.w, cart2.h);
    K.el('caravan cart 1', cart1.x, cart1.y, cart1.w, cart1.h);
    K.reedBed(c, 6, 472, 110, 60, 80);
    K.reedBed(c, 724, 646, 60, 78, 42);
    /* water: channel foreground left, reflecting pool right */
    K.channel(c, 0, 592, 368, 54);
    K.pool(c, 838, 620, 222, 44, true);
    K.pool(c, 296, 622, 142, 36, false);
    K.el('channel', 0, 592, 368, 54); K.el('pool left', 225, 604, 142, 36); K.el('pool right', 727, 598, 222, 44);
    /* sack piles (soft cloth, counted) */
    K.pile(c, 816, 596, 52, 2, 3);
    K.pile(c, 92, 590, 52, 2, 0);
    K.el('sack pile right', 762, 532, 108, 64);
    K.el('sack pile left', 40, 528, 104, 62);
    /* keepers hauling: Ysolde ropes Mara out of the mudcut */
    var ysolde = K.keeper(c, 788, 512, 176, '#177e8c', 'Keeper Ysolde', false);
    var bao = K.keeper(c, 868, 580, 150, '#6b3a6e', 'Keeper Bao', false);
    var cuong = K.keeper(c, 912, 640, 138, '#a83a28', 'Keeper Cuong', false);
    K.el('Keeper Ysolde', ysolde.x, ysolde.y, ysolde.w, ysolde.h);
    K.el('Keeper Bao', bao.x, bao.y, bao.w, bao.h);
    K.el('Keeper Cuong', cuong.x, cuong.y, cuong.w, cuong.h);
    /* 3. Mara BIG and CENTRAL (bbox centre x=550, was 455) */
    var mara = K.mara(c, 550, 622, 1.12);
    c.save(); c.strokeStyle = 'rgba(95,60,28,0.9)'; c.lineWidth = 3.4; /* haul rope */
    c.beginPath(); c.moveTo(756, 448);
    c.quadraticCurveTo(720, 500, mara.x + mara.w - 26, 540); c.stroke(); c.restore();
    c.save(); c.strokeStyle = 'rgba(96,58,30,0.75)'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(392, 628); c.quadraticCurveTo(330, 636, 268, 630); c.stroke();
    c.fillStyle = 'rgba(96,58,30,0.8)';
    for (var m = 0; m < 12; m++) { c.beginPath();
      c.arc(428 + K.rnd() * 60, 596 + K.rnd() * 34, 2 + K.rnd() * 3.4, 0, 7); c.fill(); }
    c.restore();
    c.save(); c.fillStyle = 'rgba(255,252,240,0.9)';
    [[596, 170, 150], [596, 250, 170], [700, 128, 160], [880, 128, 140], [120, 214, 170], [470, 214, 150]]
      .forEach(function (cl) { c.beginPath(); c.ellipse(cl[0], cl[1], cl[2] / 2, 16, 0, 0, 7); c.fill(); });
    c.restore();
    K.birds(c, 170, 196, 9, 680);
    /* labels + priced tag, all clear of Mara's bbox */
    var stamp = K.stamp(c, 30, 256, 'LETTER WET -60');
    K.el('stamp', stamp.x, stamp.y, stamp.w, stamp.h);
    var mp = K.pill(c, 392, 246, 'Mara Venn, 17', ' letter 5 of 6', 19);
    K.el('Mara label', mp.x, mp.y, mp.w, mp.h);
    var tag = K.tagB(c, 676, 240);
    K.el('tag B', tag.x, tag.y, tag.w, tag.h);
    var cp = K.pill(c, 24, 352, 'Brinewick salt caravan', ' · hauling out', 16);
    K.el('caravan label', cp.x, cp.y, cp.w, cp.h);
    var yp = K.pill(c, 724, 300, 'Keeper Ysolde', ' haul-out!', 16);
    K.el('Ysolde label', yp.x, yp.y, yp.w, yp.h);
    var bp = K.pill(c, 806, 386, 'Keeper Bao', ' hauls', 15);
    K.el('Bao label', bp.x, bp.y, bp.w, bp.h);
    var tp = K.pill(c, 16, 600, 'THE TIDE TOOK HER ROAD', '', 16);
    K.el('tide label', tp.x, tp.y, tp.w, tp.h);
    return finish(covered, window.__v313 ? __v313.sacks : covered);
  }
  window.__v314climax = climax;
})();

/* v3.14 cover: opaque patch under the keeper cluster, keepers spread */
(function () {
  var K = __v314kit;
  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }
  function cover(c) {
    var a = K.begin('cover');
    var patch = { x: 508, y: 402, w: 298, h: 244 };
    var covered = (window.__v313kit && __v313kit.boxes)
      ? __v313kit.boxes().filter(function (b) { return overlaps(b, patch); }).length : 0;
    /* OPAQUE ground: the halo / old-keeper layer cannot show through */
    K.terrain(c, patch.x, patch.y, patch.w, patch.h, '#dfae6b', '#c68d4e', '#9c6836');
    K.terrain(c, 600, 386, 148, 18, '#e9c384', '#e2b878', '#d29a58'); /* old label strip */
    K.reedBed(c, 512, 520, 54, 92, 46);
    K.reedBed(c, 748, 512, 54, 84, 40);
    K.saltPlate(c, 566, 452, 66);
    K.saltPlate(c, 762, 448, 58);
    K.channel(c, 508, 566, 298, 80);
    K.reedBed(c, 500, 646, 36, 120, 40); K.reedBed(c, 772, 646, 36, 110, 36);
    K.reedBed(c, 516, 430, 280, 30, 70);
    /* sack pile rebuilt soft, behind the red keeper */
    K.pile(c, 738, 566, 54, 3, 6);
    K.sack(c, 540, 642, 52, false);
    K.sack(c, 602, 646, 48, false);
    /* keepers SPREAD: centres 548 / 642 / 732 (was 520 / 598 / 684),
       feet on the ground, contact shadow under every pair of shoes */
    var an = K.keeper(c, 548, 614, 160, '#6b3a6e', 'Keeper An', true);
    var bao = K.keeper(c, 642, 630, 188, '#177e8c', 'Keeper Bao', true);
    var red = K.keeper(c, 732, 620, 172, '#a83a28', 'red keeper', false);
    K.el('Keeper An', an.x, an.y, an.w, an.h);
    K.el('Keeper Bao', bao.x, bao.y, bao.w, bao.h);
    K.el('red keeper', red.x, red.y, red.w, red.h);
    K.birds(c, 240, 120, 5, 420);
    var ap = K.pill(c, 432, 418, 'Keeper An', ' ledger', 18);
    K.el('An label', ap.x, ap.y, ap.w, ap.h);
    var bp = K.pill(c, 606, 390, 'Keeper Bao', '', 18);
    K.el('Bao label', bp.x, bp.y, bp.w, bp.h);
    a.redSeals = (window.__v313 ? __v313.redSeals : 0) + a.redSeals; /* upper bound */
    a.sacks = (window.__v313 ? __v313.sacks : covered) - covered + a.sacks;
    a.sealRatio = a.sacks ? Math.round((a.redSeals / a.sacks) * 1000) / 1000 : 0;
    window.__v314 = a;
    return a;
  }
  function passthrough(name) {
    var a = K.begin(name);
    if (window.__v313) { a.sacks = __v313.sacks; a.redSeals = __v313.redSeals;
      a.sealRatio = __v313.sealRatio; a.keeperFeet = __v313.keeperFeet || []; }
    window.__v314 = a;
    return a;
  }
  var base = { cover: SL3.sceneCover, climax: SL3.sceneClimax,
    gate: SL3.sceneGate, trophy: SL3.sceneTrophy };
  SL3.sceneCover = function (c) { base.cover(c); return cover(c); };
  SL3.sceneClimax = function (c) { base.climax(c); return window.__v314climax(c); };
  SL3.sceneGate = function (c) { base.gate(c); return passthrough('gate'); };
  SL3.sceneTrophy = function (c) { base.trophy(c); return passthrough('trophy'); };
})();
