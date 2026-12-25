/* THE SALT LEDGER v3.34 — figures.
   Mara seen over her big shoulder (POV 3/4 from behind-left);
   the recipient faces her in 3/4 with a LARGE readable face:
   114px tall on the 1280x720 frame (15.8% of frame height,
   face width 92px = 7.2% of frame width), hat brim lifted clear
   of the forehead so eye, cheek, nose and chin read at 300px.
   The sealed envelope passes between their hands at centre —
   the priced decision made flesh. Sun from the left throughout. */
(function () {
  'use strict';
  var G = window.SL3, shade = G.shade334;

  function limb(c, pts, w0, w1, col) {
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = shade(col, 0.72); c.lineWidth = w0 + 5;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); c.stroke();
    var g = c.createLinearGradient(pts[0][0], pts[0][1] - w0, pts[2][0], pts[2][1] + w1);
    g.addColorStop(0, shade(col, 1.1)); g.addColorStop(1, shade(col, 0.8));
    c.strokeStyle = g; c.lineWidth = w0;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); c.stroke();
    c.restore();
  }
  G.limb334 = limb;

  /* Hand with knuckle bumps and finger separations, gripping. */
  G.hand334 = function (c, x, y, s, flip, skin) {
    c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
    var g = c.createLinearGradient(-16, -14, 18, 16);
    g.addColorStop(0, shade(skin, 1.08)); g.addColorStop(1, shade(skin, 0.82));
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-15, 10);
    c.quadraticCurveTo(-19, -8, -6, -13);
    c.quadraticCurveTo(2, -19, 9, -13);
    c.quadraticCurveTo(19, -10, 18, 2);
    c.quadraticCurveTo(17, 13, 5, 15);
    c.quadraticCurveTo(-8, 17, -15, 10);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,60,40,0.55)'; c.lineWidth = 1.6; c.stroke();
    c.strokeStyle = 'rgba(110,60,40,0.5)'; c.lineWidth = 1.7; c.lineCap = 'round';
    [-7, 0, 7].forEach(function (fx) {
      c.beginPath(); c.moveTo(fx, -12);
      c.quadraticCurveTo(fx + 2, -2, fx + 1, 8); c.stroke();
    });
    /* thumb */
    c.fillStyle = shade(skin, 0.96);
    c.beginPath(); c.ellipse(-13, 2, 6, 10, 0.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(110,60,40,0.45)'; c.lineWidth = 1.4; c.stroke();
    c.restore();
  };

  /* MARA — back 3/4, shoulder 330px wide (25.8% of frame width),
     cloth gradient with fold grooves and ridges, strap with
     buckle casting its shadow, rim light on the left shoulder. */
  G.mara334 = function (c, coat) {
    coat = coat || '#c2502f';
    /* ground shadow to the right */
    c.fillStyle = 'rgba(90,45,58,0.32)';
    c.beginPath(); c.ellipse(470, 644, 210, 20, 0.04, 0, Math.PI * 2); c.fill();
    /* torso: one big cloth mass, lit left, deep shade right */
    var g = c.createLinearGradient(225, 400, 560, 646);
    g.addColorStop(0, shade(coat, 1.14));
    g.addColorStop(0.45, coat);
    g.addColorStop(1, shade(coat, 0.52));
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(238, 646);
    c.quadraticCurveTo(222, 500, 262, 442);
    c.quadraticCurveTo(300, 392, 392, 384);
    c.quadraticCurveTo(492, 392, 532, 452);
    c.quadraticCurveTo(560, 540, 552, 646);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,28,30,0.6)'; c.lineWidth = 2.4; c.stroke();
    /* fold grooves + ridge highlights, following the back */
    c.save(); c.lineCap = 'round';
    var folds = [[292, 440, 282, 640], [348, 424, 344, 644], [404, 420, 408, 646],
                 [458, 430, 470, 644], [505, 462, 522, 642]];
    folds.forEach(function (f) {
      c.strokeStyle = 'rgba(70,24,28,0.42)'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(f[0], f[1]);
      c.quadraticCurveTo(f[0] - 8, (f[1] + f[3]) / 2, f[2], f[3]); c.stroke();
      c.strokeStyle = 'rgba(255,196,150,0.4)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(f[0] + 7, f[1] + 4);
      c.quadraticCurveTo(f[0] - 1, (f[1] + f[3]) / 2, f[2] + 7, f[3]); c.stroke();
    });
    /* horizontal cloth creases */
    [500, 566].forEach(function (y) {
      c.strokeStyle = 'rgba(70,24,28,0.3)'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(252, y);
      c.quadraticCurveTo(400, y + 16, 544, y - 4); c.stroke();
    });
    c.restore();
    /* rim light down the left shoulder */
    c.strokeStyle = 'rgba(255,226,170,0.95)'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(266, 446);
    c.quadraticCurveTo(300, 398, 386, 388); c.stroke();
    /* satchel strap diagonal, shadow first, then leather + buckle */
    c.save(); c.lineCap = 'round';
    c.strokeStyle = 'rgba(50,20,24,0.45)'; c.lineWidth = 34;
    c.beginPath(); c.moveTo(300, 452); c.lineTo(528, 634); c.stroke();
    var lg = c.createLinearGradient(300, 440, 528, 646);
    lg.addColorStop(0, '#8a5a33'); lg.addColorStop(1, '#5d3b26');
    c.strokeStyle = lg; c.lineWidth = 30;
    c.beginPath(); c.moveTo(296, 446); c.lineTo(524, 628); c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.55)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(288, 438); c.lineTo(516, 620); c.stroke();
    c.setLineDash([7, 6]); c.strokeStyle = 'rgba(255,240,205,0.8)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(296, 446); c.lineTo(524, 628); c.stroke();
    c.setLineDash([]);
    c.restore();
    /* brass buckle */
    c.save(); c.translate(430, 552); c.rotate(0.72);
    c.fillStyle = '#f2b63c'; G.rr(c, -19, -15, 38, 30, 5); c.fill();
    c.fillStyle = '#8a5a33'; G.rr(c, -11, -8, 22, 16, 3); c.fill();
    c.restore();
    /* small spare envelope peeking from the satchel */
    c.save(); c.translate(300, 612); c.rotate(-0.1);
    c.fillStyle = '#fdf6e0'; c.fillRect(-34, -24, 68, 48);
    c.strokeStyle = 'rgba(122,76,42,0.8)'; c.lineWidth = 2;
    c.strokeRect(-34, -24, 68, 48);
    c.beginPath(); c.moveTo(-34, -24); c.lineTo(0, 4); c.lineTo(34, -24); c.stroke();
    c.fillStyle = '#c0392b';
    c.beginPath(); c.arc(0, 6, 8, 0, Math.PI * 2); c.fill();
    c.restore();
    /* neck, hair mass under the hat, ear hint at the 3/4 turn */
    c.fillStyle = '#e8a87c'; c.fillRect(372, 356, 38, 42);
    var hg = c.createLinearGradient(320, 300, 470, 430);
    hg.addColorStop(0, '#6e3a26'); hg.addColorStop(1, '#3c2018');
    c.fillStyle = hg;
    c.beginPath();
    c.moveTo(322, 330);
    c.quadraticCurveTo(316, 420, 348, 452);
    c.quadraticCurveTo(392, 428, 436, 452);
    c.quadraticCurveTo(468, 416, 460, 330);
    c.quadraticCurveTo(392, 300, 322, 330);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,200,150,0.4)'; c.lineWidth = 3; c.lineCap = 'round';
    [348, 378, 408, 436].forEach(function (x) {
      c.beginPath(); c.moveTo(x, 330);
      c.quadraticCurveTo(x - 6, 392, x + 2, 444); c.stroke();
    });
    /* cheek sliver + ear: she turns toward the recipient */
    c.fillStyle = '#f0b98c';
    c.beginPath(); c.ellipse(452, 362, 17, 30, 0.12, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(440, 366, 8, 12, 0, 0, Math.PI * 2); c.fill();
    /* wide hat: crown with band, brim lit left, shade right */
    var cg = c.createLinearGradient(322, 268, 462, 340);
    cg.addColorStop(0, '#8a5a33'); cg.addColorStop(1, '#4e3018');
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(326, 338);
    c.quadraticCurveTo(330, 272, 392, 264);
    c.quadraticCurveTo(454, 272, 458, 338);
    c.closePath(); c.fill();
    c.fillStyle = '#a63d2c'; c.fillRect(328, 316, 128, 17);
    c.fillStyle = '#f2b63c'; c.fillRect(382, 316, 20, 17);
    var bg = c.createLinearGradient(238, 330, 552, 356);
    bg.addColorStop(0, '#a06a3a'); bg.addColorStop(0.55, '#7a4c2a');
    bg.addColorStop(1, '#4e3018');
    c.fillStyle = bg;
    c.beginPath(); c.ellipse(395, 340, 158, 27, -0.015, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(60,34,20,0.7)'; c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.85)'; c.lineWidth = 3.4;
    c.beginPath(); c.ellipse(395, 338, 156, 25, -0.015, Math.PI * 1.02, Math.PI * 1.62);
    c.stroke();
    /* right arm reaching to the envelope */
    limb(c, [[508, 470], [560, 520], [596, 512]], 40, 30, coat);
    c.fillStyle = shade(coat, 0.78);
    c.beginPath(); c.ellipse(584, 514, 22, 26, 0.5, 0, Math.PI * 2); c.fill();
  };
})();

/* ---- recipient with the big face + the envelope (second half) ---- */
(function () {
  'use strict';
  var G = window.SL3, shade = G.shade334;

  /* RECIPIENT — 3/4 facing Mara. Face box: x 758..850 (92px),
     y 318..432 (114px tall). Brim sits at y~306, clear above the
     forehead. One full eye + brow, nose bridge to tip, cheek with
     warm blush, mouth, chin and jaw shadow all drawn large. */
  G.recipient334 = function (c, coat, hat, skin) {
    coat = coat || '#2a5d8f'; hat = hat || '#274b6e'; skin = skin || '#f0b98c';
    c.fillStyle = 'rgba(90,45,58,0.32)';
    c.beginPath(); c.ellipse(880, 644, 180, 19, 0.04, 0, Math.PI * 2); c.fill();
    /* torso: lit front, darker right side plane */
    var g = c.createLinearGradient(692, 430, 932, 646);
    g.addColorStop(0, shade(coat, 1.16));
    g.addColorStop(0.55, coat);
    g.addColorStop(1, shade(coat, 0.55));
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(700, 646);
    c.quadraticCurveTo(688, 520, 716, 462);
    c.quadraticCurveTo(748, 420, 812, 416);
    c.quadraticCurveTo(884, 420, 914, 466);
    c.quadraticCurveTo(938, 545, 932, 646);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(24,36,52,0.6)'; c.lineWidth = 2.4; c.stroke();
    /* side plane seam + folds */
    c.save(); c.lineCap = 'round';
    c.strokeStyle = 'rgba(16,28,44,0.45)'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(878, 448);
    c.quadraticCurveTo(900, 545, 896, 646); c.stroke();
    [742, 788].forEach(function (x) {
      c.strokeStyle = 'rgba(16,28,44,0.32)'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(x, 470);
      c.quadraticCurveTo(x - 6, 560, x, 646); c.stroke();
      c.strokeStyle = 'rgba(210,235,250,0.35)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x + 7, 474);
      c.quadraticCurveTo(x + 1, 560, x + 7, 646); c.stroke();
    });
    c.restore();
    /* neck + jaw shadow */
    c.fillStyle = shade(skin, 0.84); c.fillRect(792, 408, 36, 26);
    /* collar, placket, brass buttons */
    G.poly(c, [[774, 418], [812, 458], [850, 418], [838, 406], [812, 434],
               [786, 406]], shade(coat, 0.72), 'rgba(16,28,44,0.5)', 1.6);
    c.strokeStyle = 'rgba(16,28,44,0.5)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(812, 462); c.lineTo(812, 646); c.stroke();
    [492, 534, 576, 618].forEach(function (y) {
      c.fillStyle = '#f2b63c';
      c.beginPath(); c.arc(812, y, 7, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,246,220,0.9)';
      c.beginPath(); c.arc(810, y - 2, 2.4, 0, Math.PI * 2); c.fill();
    });
    /* pocket with flap */
    c.fillStyle = shade(coat, 0.82);
    G.rr(c, 726, 540, 52, 44, 5); c.fill();
    c.strokeStyle = 'rgba(16,28,44,0.5)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = shade(coat, 0.68); c.fillRect(726, 540, 52, 13);
    /* left arm reaching for the envelope */
    G.limb334(c, [[724, 486], [688, 536], [664, 528]], 38, 28, coat);
    c.fillStyle = shade(coat, 0.8);
    c.beginPath(); c.ellipse(676, 530, 20, 24, -0.5, 0, Math.PI * 2); c.fill();
    /* FACE — big, 3/4 turned left toward Mara */
    var fg = c.createLinearGradient(756, 318, 852, 432);
    fg.addColorStop(0, shade(skin, 1.1));
    fg.addColorStop(0.6, skin);
    fg.addColorStop(1, shade(skin, 0.8));
    c.fillStyle = fg;
    c.beginPath();
    c.moveTo(770, 322);                       /* left temple */
    c.quadraticCurveTo(762, 372, 776, 404);   /* left cheek */
    c.quadraticCurveTo(788, 430, 812, 432);   /* chin */
    c.quadraticCurveTo(840, 428, 848, 398);   /* right jaw */
    c.quadraticCurveTo(854, 356, 844, 324);   /* right side */
    c.quadraticCurveTo(806, 308, 770, 322);   /* forehead */
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,60,40,0.55)'; c.lineWidth = 2.2; c.stroke();
    /* ear on the shade side */
    c.fillStyle = shade(skin, 0.92);
    c.beginPath(); c.ellipse(848, 372, 10, 16, 0.1, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(110,60,40,0.5)'; c.lineWidth = 1.8; c.stroke();
    c.beginPath(); c.arc(848, 372, 5, -1.2, 1.4); c.stroke();
    /* hair fringe under the brim, side lock */
    c.fillStyle = '#4a2c1c';
    c.beginPath();
    c.moveTo(766, 330);
    c.quadraticCurveTo(806, 310, 848, 328);
    c.quadraticCurveTo(850, 340, 842, 342);
    c.quadraticCurveTo(806, 326, 774, 340);
    c.quadraticCurveTo(766, 340, 766, 330);
    c.closePath(); c.fill();
    c.beginPath(); c.ellipse(846, 356, 8, 26, 0.08, 0, Math.PI * 2); c.fill();
    /* brow + eye (large, readable at thumbnail) */
    c.strokeStyle = '#3c2018'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(780, 356);
    c.quadraticCurveTo(796, 348, 814, 354); c.stroke();
    c.fillStyle = '#fffaf0';
    c.beginPath(); c.ellipse(797, 368, 13, 8.5, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(60,32,24,0.8)'; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = '#2c1c14';
    c.beginPath(); c.arc(793, 368, 5.6, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(791, 365.5, 2, 0, Math.PI * 2); c.fill();
    /* far eye, smaller in 3/4 */
    c.strokeStyle = '#3c2018'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(826, 358);
    c.quadraticCurveTo(834, 353, 842, 357); c.stroke();
    c.fillStyle = '#fffaf0';
    c.beginPath(); c.ellipse(834, 369, 8, 6, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#2c1c14';
    c.beginPath(); c.arc(831, 369, 4, 0, Math.PI * 2); c.fill();
    /* nose: bridge highlight, tip, nostril shadow */
    c.strokeStyle = 'rgba(150,84,52,0.85)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(806, 366);
    c.quadraticCurveTo(798, 388, 792, 396);
    c.quadraticCurveTo(798, 404, 810, 402); c.stroke();
    c.strokeStyle = 'rgba(255,230,200,0.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(800, 370);
    c.quadraticCurveTo(794, 388, 790, 394); c.stroke();
    /* cheek blush + smile crease */
    c.save(); c.globalAlpha = 0.5; c.fillStyle = '#e88a68';
    c.beginPath(); c.ellipse(782, 394, 15, 9, -0.2, 0, Math.PI * 2); c.fill();
    c.restore();
    c.strokeStyle = 'rgba(150,84,52,0.6)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(776, 402);
    c.quadraticCurveTo(784, 412, 796, 414); c.stroke();
    /* mouth: warm, slightly open with relief */
    c.fillStyle = '#8a3b2e';
    c.beginPath();
    c.moveTo(788, 416);
    c.quadraticCurveTo(804, 426, 822, 415);
    c.quadraticCurveTo(806, 421, 788, 416);
    c.closePath(); c.fill();
    c.strokeStyle = '#6e2c22'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(788, 416);
    c.quadraticCurveTo(805, 424, 822, 415); c.stroke();
    /* chin + jaw shade */
    c.strokeStyle = 'rgba(150,84,52,0.45)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(796, 428);
    c.quadraticCurveTo(812, 434, 830, 424); c.stroke();
    /* HAT — brim lifted clear above the forehead (face uncovered) */
    var hg = c.createLinearGradient(748, 232, 866, 312);
    hg.addColorStop(0, shade(hat, 1.18)); hg.addColorStop(1, shade(hat, 0.6));
    c.fillStyle = hg;
    c.beginPath();
    c.moveTo(752, 306);
    c.quadraticCurveTo(756, 238, 808, 230);
    c.quadraticCurveTo(860, 238, 864, 306);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(16,28,44,0.55)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f2b63c'; c.fillRect(754, 284, 108, 15);
    c.fillStyle = shade(hat, 0.7); c.fillRect(800, 284, 18, 15);
    var bg = c.createLinearGradient(678, 300, 938, 324);
    bg.addColorStop(0, shade(hat, 1.22));
    bg.addColorStop(0.55, hat);
    bg.addColorStop(1, shade(hat, 0.55));
    c.fillStyle = bg;
    c.beginPath(); c.ellipse(808, 308, 132, 21, -0.02, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(16,28,44,0.65)'; c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = 'rgba(255,232,185,0.9)'; c.lineWidth = 3.2;
    c.beginPath(); c.ellipse(808, 306, 130, 19, -0.02, Math.PI * 1.04, Math.PI * 1.6);
    c.stroke();
    /* soft shadow the brim throws on the forehead only */
    c.save(); c.globalAlpha = 0.16; c.fillStyle = '#5a2d3a';
    c.beginPath(); c.ellipse(806, 326, 42, 8, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  };

  /* The sealed envelope between their hands. Wet variant carries
     the antagonist on the object: tide stain + drip + −60 tag. */
  G.envelope334 = function (c, wet) {
    c.save(); c.translate(604, 484); c.rotate(-0.045);
    c.shadowColor = 'rgba(40,20,16,0.5)'; c.shadowBlur = 12; c.shadowOffsetY = 6;
    var g = c.createLinearGradient(-88, -58, 88, 58);
    g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#f0dfba');
    c.fillStyle = g; c.fillRect(-88, -58, 176, 116);
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = 'rgba(122,76,42,0.85)'; c.lineWidth = 2.6;
    c.strokeRect(-88, -58, 176, 116);
    c.strokeStyle = 'rgba(122,76,42,0.55)'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-88, -58); c.lineTo(0, 14); c.lineTo(88, -58);
    c.moveTo(-88, 58); c.lineTo(-30, 6);
    c.moveTo(88, 58); c.lineTo(30, 6);
    c.stroke();
    if (wet) {
      var wg = c.createRadialGradient(52, 44, 6, 52, 44, 84);
      wg.addColorStop(0, 'rgba(24,92,110,0.75)');
      wg.addColorStop(0.7, 'rgba(24,92,110,0.4)');
      wg.addColorStop(1, 'rgba(24,92,110,0)');
      c.fillStyle = wg; c.fillRect(-88, -58, 176, 116);
      c.strokeStyle = 'rgba(18,92,110,0.9)'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(58, 58); c.lineTo(58, 78); c.stroke();
      c.fillStyle = '#2a9db0';
      c.beginPath(); c.ellipse(58, 84, 5, 8, 0, 0, Math.PI * 2); c.fill();
    }
    /* wax seal with star */
    c.fillStyle = '#c0392b';
    c.beginPath(); c.arc(0, 14, 21, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7e2418'; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = '#f2b63c';
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? 6 : 13;
      var px = Math.cos(a) * rad, py = 14 + Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
    c.restore();
    /* hands over the envelope edges */
    G.hand334(c, 532, 512, 1.25, false, '#e8a87c');
    G.hand334(c, 676, 528, 1.25, true, '#f0b98c');
  };
})();
