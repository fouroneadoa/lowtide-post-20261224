/* THE SALT LEDGER v3.33 — recipient POV 3/4 (lever A), fresh from spec. */
/* ---- Lever A: recipient, true 3/4 turn toward Mara (facing left) ---- */
(function () {
  'use strict';
  var G = window.SL3, V = G.v333, curve = V.curve;
  /* opts: {coat:[lit,mid,shade], hat, skin, lean, scarf, hold} centre x=762 */
  V.recipient = function (c, opts) {
    opts = opts || {};
    var coat = opts.coat || ['#4a7ab5', '#2e5a8a', '#1c3454'];
    var skin = opts.skin || '#e0a878', lean = opts.lean || 0;
    c.save(); c.translate(762, 640); c.rotate(lean); c.translate(-762, -640);
    G.shadow(c, 730, 642, 300, 24, 0.36);
    /* legs: near leg lit, far leg shade, fold creases, boots */
    [[700, 742, '#5a4636', '#3a2c22'], [768, 812, '#46362a', '#2c2019']].forEach(function (lg, li) {
      c.beginPath();
      c.moveTo(lg[0], 548); c.lineTo(lg[1], 548);
      c.lineTo(lg[1] - 6, 624); c.lineTo(lg[0] + 8, 624); c.closePath();
      c.fillStyle = V.grad(c, lg[0], 0, lg[1], 0, [[0, lg[2]], [1, lg[3]]]); c.fill();
      c.strokeStyle = 'rgba(40,24,18,0.55)'; c.lineWidth = 1.8; c.stroke();
      curve(c, [[lg[0] + 16, 556], [lg[0] + 13, 592], [lg[0] + 17, 620]],
            'rgba(255,220,170,' + (li ? 0.25 : 0.55) + ')', 3);
      curve(c, [[lg[1] - 15, 556], [lg[1] - 12, 592], [lg[1] - 16, 620]],
            'rgba(24,14,12,0.5)', 3.4);
      c.fillStyle = li ? '#2c1e16' : '#3d281a';
      c.beginPath();
      c.moveTo(lg[0] + 4, 622); c.lineTo(lg[1] - 4, 622); c.lineTo(lg[1] + 16, 640);
      c.lineTo(lg[0] - 14, 640); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,220,170,0.5)'; c.fillRect(lg[0] - 12, 622, 26, 4);
    });
    /* far arm bent, holding ledger/stamp at the hip */
    V.limb(c, [818, 440], [852, 512], 46, 36, coat[1], coat[2]);
    V.limb(c, [852, 512], [812, 546], 34, 27, coat[1], coat[2]);
    if (opts.hold !== 'none') {
      c.save(); c.translate(800, 556); c.rotate(0.16);
      G.rr(c, -30, -8, 62, 44, 5);
      c.fillStyle = V.grad(c, -30, 0, 32, 0, [[0, '#7a4a6e'], [1, '#4a2c44']]); c.fill();
      c.strokeStyle = '#38203a'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#fdf0d2'; c.fillRect(-24, -2, 50, 32);
      c.strokeStyle = 'rgba(122,76,38,0.7)'; c.lineWidth = 1.4;
      [6, 14, 22].forEach(function (y) {
        c.beginPath(); c.moveTo(-19, y); c.lineTo(21, y); c.stroke();
      });
      c.restore();
    }
    V.hand(c, 814, 548, 0.92, -1, skin);
    /* torso: lit front plane (left) + shade side plane (right) */
    var torso = function () {
      c.beginPath();
      c.moveTo(696, 566);
      c.bezierCurveTo(682, 500, 684, 452, 706, 422);
      c.quadraticCurveTo(748, 402, 796, 408);
      c.quadraticCurveTo(834, 414, 838, 452);
      c.bezierCurveTo(840, 506, 830, 544, 820, 566);
      c.quadraticCurveTo(758, 580, 696, 566);
      c.closePath();
    };
    torso();
    c.fillStyle = V.grad(c, 684, 0, 840, 0,
      [[0, coat[0]], [0.42, coat[0]], [0.62, coat[1]], [1, coat[2]]]);
    c.fill();
    c.save(); torso(); c.clip();
    c.beginPath(); /* shade plane boundary, curved like a turned chest */
    c.moveTo(778, 404); c.quadraticCurveTo(800, 486, 788, 576);
    c.lineTo(846, 576); c.lineTo(846, 404); c.closePath();
    c.fillStyle = 'rgba(18,24,44,0.34)'; c.fill();
    c.fillStyle = V.grad(c, 0, 404, 0, 576,
      [[0, 'rgba(255,220,165,0.16)'], [0.55, 'rgba(255,220,165,0)'],
       [1, 'rgba(16,20,38,0.36)']]);
    c.fillRect(680, 400, 166, 180);
    [716, 744, 806].forEach(function (fx, i) { /* coat folds */
      curve(c, [[fx, 438], [fx - 4 + i * 3, 504], [fx - 2, 564]],
            'rgba(14,20,38,' + (0.3 + i * 0.1) + ')', 4.2);
      curve(c, [[fx - 5, 438], [fx - 9 + i * 3, 504], [fx - 7, 564]],
            'rgba(255,224,170,' + (0.5 - i * 0.13) + ')', 2.6);
    });
    curve(c, [[692, 522], [762, 538], [832, 520]], 'rgba(14,20,38,0.4)', 4);
    /* offset button column (3/4: not centred) + pocket flap */
    [452, 486, 520].forEach(function (y) {
      c.fillStyle = G.GOLD; c.beginPath(); c.arc(742, y, 6, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(90,55,15,0.8)'; c.lineWidth = 1.6; c.stroke();
      c.fillStyle = 'rgba(255,248,220,0.85)';
      c.beginPath(); c.arc(740, y - 2, 2, 0, Math.PI * 2); c.fill();
    });
    c.fillStyle = coat[1]; G.rr(c, 700, 492, 40, 17, 4); c.fill();
    c.strokeStyle = 'rgba(14,20,38,0.55)'; c.lineWidth = 1.8; c.stroke();
    c.fillStyle = G.GOLD; c.beginPath(); c.arc(720, 500, 4.4, 0, Math.PI * 2); c.fill();
    /* belt */
    c.fillStyle = V.grad(c, 690, 0, 838, 0, [[0, '#7a4c26'], [1, '#3d2412']]);
    c.fillRect(688, 544, 152, 20);
    c.fillStyle = G.GOLD; G.rr(c, 744, 546, 30, 16, 3); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 2; c.stroke();
    c.restore();
    torso(); c.strokeStyle = 'rgba(20,26,44,0.6)'; c.lineWidth = 2.4; c.stroke();
    curve(c, [[706, 424], [688, 478], [694, 552]], 'rgba(255,220,160,0.95)', 5.5);
    /* scarf / collar wrapping the turned neck */
    if (opts.scarf) {
      c.fillStyle = V.grad(c, 700, 0, 812, 0, [[0, opts.scarf], [1, 'rgba(30,16,30,0.55)']]);
      c.beginPath();
      c.moveTo(704, 428); c.quadraticCurveTo(758, 400, 810, 420);
      c.quadraticCurveTo(800, 448, 752, 450); c.quadraticCurveTo(712, 448, 704, 428);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(40,20,30,0.5)'; c.lineWidth = 1.8; c.stroke();
      curve(c, [[716, 424], [756, 436], [798, 426]], 'rgba(255,230,190,0.6)', 3);
    }
    /* receiving arm: shoulder -> elbow low -> wrist up under envelope */
    V.limb(c, [712, 444], [668, 506], 52, 40, coat[0], coat[2]);
    V.limb(c, [668, 506], [652, 478], 38, 29, coat[0], coat[2]);
    c.fillStyle = '#f2e3c2';
    c.beginPath(); c.ellipse(654, 480, 14, 17, -0.6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(122,76,38,0.6)'; c.lineWidth = 1.6; c.stroke();
    V.hand(c, 642, 496, 1.0, -1, skin);
    /* head turned 3/4 left: hair/back right, cheek+chin+nose left */
    c.fillStyle = skin;
    c.beginPath();
    c.moveTo(724, 316);
    c.quadraticCurveTo(700, 330, 702, 360);   /* brow -> nose bridge */
    c.lineTo(694, 372);                        /* nose tip */
    c.quadraticCurveTo(702, 380, 706, 386);
    c.quadraticCurveTo(704, 398, 716, 406);   /* lips -> chin */
    c.quadraticCurveTo(738, 416, 758, 406);   /* jaw */
    c.quadraticCurveTo(792, 392, 794, 352);
    c.quadraticCurveTo(794, 314, 758, 304);
    c.quadraticCurveTo(736, 302, 724, 316);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,66,40,0.55)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = 'rgba(190,110,70,0.45)';   /* cheek warmth */
    c.beginPath(); c.ellipse(722, 378, 12, 8, 0.3, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(150,84,52,0.35)';    /* shade under jaw */
    c.beginPath(); c.ellipse(748, 404, 22, 9, 0.15, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#5d3426'; c.lineWidth = 3.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(712, 344); c.quadraticCurveTo(724, 339, 734, 344); c.stroke();
    c.fillStyle = '#2c1c16';
    c.beginPath(); c.ellipse(723, 354, 3.8, 5.2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff8e8';
    c.beginPath(); c.arc(721.6, 351.6, 1.4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2.8;
    c.beginPath(); c.moveTo(706, 392); c.quadraticCurveTo(716, 397, 726, 393); c.stroke();
    /* ear on the turned side + hair mass behind */
    c.fillStyle = skin;
    c.beginPath(); c.ellipse(766, 362, 9, 13, 0.15, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(120,66,40,0.6)'; c.lineWidth = 1.8; c.stroke();
    c.beginPath(); c.ellipse(766, 362, 4, 7, 0.15, 0, Math.PI * 2); c.stroke();
    c.fillStyle = opts.hair || '#33241c';
    c.beginPath();
    c.moveTo(730, 310);
    c.quadraticCurveTo(776, 292, 798, 326);
    c.quadraticCurveTo(808, 368, 790, 402);
    c.quadraticCurveTo(782, 362, 776, 338);
    c.quadraticCurveTo(756, 314, 730, 310);
    c.closePath(); c.fill();
    for (var i = 0; i < 5; i++) {
      curve(c, [[744 + i * 12, 306 + i * 3], [776 + i * 5, 340], [786 - i * 2, 388]],
            i < 2 ? 'rgba(200,140,90,0.7)' : 'rgba(90,60,40,0.8)', 3.4);
    }
    /* hat: brim ellipse tilted, crown with lit/shade planes */
    c.save(); c.translate(754, 308); c.rotate(0.07);
    c.fillStyle = V.grad(c, -56, -62, 56, 0,
      [[0, opts.hat || '#2e4a6e'], [0.55, opts.hat || '#2e4a6e'], [1, 'rgba(14,20,38,0.75)']]);
    c.beginPath();
    c.moveTo(-46, 2); c.quadraticCurveTo(-42, -48, 0, -53);
    c.quadraticCurveTo(44, -48, 48, 2); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(20,26,44,0.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = G.GOLD; c.fillRect(-47, -15, 96, 13);
    c.fillStyle = 'rgba(255,240,200,0.55)'; c.fillRect(-47, -15, 42, 4);
    c.fillStyle = V.grad(c, -100, 0, 100, 0,
      [[0, opts.hat || '#2e4a6e'], [1, 'rgba(12,18,34,0.9)']]);
    c.beginPath(); c.ellipse(0, 5, 84, 17, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(20,26,44,0.65)'; c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = 'rgba(255,220,160,0.95)'; c.lineWidth = 4;
    c.beginPath(); c.ellipse(0, 5, 84, 17, 0, Math.PI * 0.94, Math.PI * 1.5); c.stroke();
    c.restore();
    c.restore();
  };
})();
