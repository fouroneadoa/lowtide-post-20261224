/* THE SALT LEDGER v3.15 — cover people: three keeper poses + big
   Mara. Helpers, sacks and the landmass live in cover-v315-cover.js
   (loaded first); this file draws the people and wraps sceneCover. */
(function () {
  'use strict';
  var G = window.SL3;
  var H = G.v315;
  var prev = H.prev, SACKS = H.SACKS, pill = H.pill, grain = H.grain,
      shadow = H.shadow, sack = H.sack, landmass = H.landmass, rr = H.rr;


  function head(c, x, y, r, cap) {
    c.save();
    c.fillStyle = '#f2c49b';
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.fillStyle = cap;
    c.beginPath(); c.arc(x, y - r * 0.18, r, Math.PI, Math.PI * 2);
    c.fill();
    c.beginPath(); c.arc(x, y - r * 1.02, r * 0.30, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#4a3220';
    c.beginPath();
    c.arc(x - r * 0.34, y + r * 0.08, r * 0.10, 0, Math.PI * 2);
    c.arc(x + r * 0.34, y + r * 0.08, r * 0.10, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#7a4a2c'; c.lineWidth = 2.2; c.lineCap = 'round';
    c.beginPath();
    c.arc(x, y + r * 0.28, r * 0.42, Math.PI * 0.15, Math.PI * 0.85);
    c.stroke();
    c.fillStyle = 'rgba(214,120,90,0.45)';
    c.beginPath();
    c.arc(x - r * 0.58, y + r * 0.38, r * 0.20, 0, Math.PI * 2);
    c.arc(x + r * 0.58, y + r * 0.38, r * 0.20, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  function robe(c, x, yTop, yBot, wTop, wBot, col, trim) {
    var g = c.createLinearGradient(x - wBot / 2, 0, x + wBot / 2, 0);
    g.addColorStop(0, col); g.addColorStop(1, trim);
    c.save(); c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - wTop / 2, yTop);
    c.bezierCurveTo(x - wBot / 2, yTop + (yBot - yTop) * 0.4,
      x - wBot / 2, yBot - 14, x - wBot / 2 + 6, yBot);
    c.quadraticCurveTo(x, yBot + 8, x + wBot / 2 - 6, yBot);
    c.bezierCurveTo(x + wBot / 2, yBot - 14,
      x + wBot / 2, yTop + (yBot - yTop) * 0.4, x + wTop / 2, yTop);
    c.quadraticCurveTo(x, yTop - 12, x - wTop / 2, yTop);
    c.closePath(); c.fill();
    c.fillStyle = '#e8b64c';
    c.beginPath();
    c.moveTo(x - 15, yTop + 2); c.lineTo(x + 15, yTop + 2);
    c.lineTo(x, yTop + 34); c.closePath(); c.fill();
    c.fillStyle = '#3a2a1a';
    c.fillRect(x - wTop / 2 - 4, yTop + (yBot - yTop) * 0.52,
      wTop + 8, 9);
    c.fillStyle = '#e8b64c';
    c.fillRect(x - 7, yTop + (yBot - yTop) * 0.52, 14, 9);
    c.restore();
  }
  function arm(c, x0, y0, x1, y1, x2, y2, col, w) {
    c.save(); c.strokeStyle = col; c.lineWidth = w;
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x0, y0);
    c.quadraticCurveTo(x1, y1, x2, y2); c.stroke();
    c.fillStyle = '#f2c49b';
    c.beginPath(); c.arc(x2, y2, w * 0.42, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  function shoes(c, x1, x2, y) {
    shadow(c, (x1 + x2) / 2, y + 6, Math.abs(x2 - x1) / 2 + 26);
    c.save(); c.fillStyle = '#3a2a1a';
    [x1, x2].forEach(function (x) {
      c.beginPath();
      c.ellipse(x, y, 15, 7, 0, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  }
  /* Keeper An — SITTING on a crate, ledger on her knees.
     Head top y 459, feet on dry bank y 638. */
  function keeperSitting(c) {
    shadow(c, 545, 636, 62);
    c.save();
    c.fillStyle = '#9a6a3e'; rr(c, 494, 562, 102, 70, 5); c.fill();
    c.strokeStyle = 'rgba(70,44,22,0.7)'; c.lineWidth = 2.4;
    rr(c, 494, 562, 102, 70, 5); c.stroke();
    c.beginPath();
    c.moveTo(494, 586); c.lineTo(596, 586);
    c.moveTo(494, 610); c.lineTo(596, 610);
    c.moveTo(516, 562); c.lineTo(516, 632);
    c.moveTo(576, 562); c.lineTo(576, 632); c.stroke();
    c.restore();
    robe(c, 545, 498, 562, 62, 84, '#6d3a7d', '#4c2560');
    c.save(); c.strokeStyle = '#4c2560'; c.lineWidth = 17;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(528, 556); c.lineTo(504, 582);
    c.lineTo(510, 632); c.stroke();
    c.beginPath(); c.moveTo(562, 556); c.lineTo(586, 582);
    c.lineTo(582, 632); c.stroke(); c.restore();
    shoes(c, 508, 584, 638);
    arm(c, 520, 516, 496, 548, 518, 572, '#6d3a7d', 16);
    arm(c, 570, 516, 592, 544, 574, 570, '#6d3a7d', 16);
    c.save();
    c.translate(545, 540); c.rotate(-0.06);
    c.fillStyle = '#fdf6e3'; rr(c, -27, -20, 54, 40, 3); c.fill();
    c.strokeStyle = '#b09a72'; c.lineWidth = 1.6;
    rr(c, -27, -20, 54, 40, 3); c.stroke();
    c.strokeStyle = 'rgba(90,70,50,0.65)'; c.lineWidth = 2;
    [-9, 0, 9].forEach(function (dy) {
      c.beginPath(); c.moveTo(-19, dy); c.lineTo(19, dy); c.stroke();
    });
    c.fillStyle = '#b03a2e';
    c.beginPath(); c.arc(14, 13, 5.5, 0, Math.PI * 2); c.fill();
    c.restore();
    head(c, 545, 478, 20, '#b03a2e');
  }
  /* Keeper Bao — STANDING, waving Mara in. Head top y 432,
     waving hand y 402, feet on dry bank y 640. */
  function keeperWaving(c) {
    robe(c, 685, 472, 634, 64, 92, '#14606b', '#0d4550');
    shoes(c, 662, 708, 640);
    arm(c, 658, 490, 636, 540, 644, 584, '#14606b', 17);
    c.save(); c.translate(644, 596); c.rotate(0.18);
    c.fillStyle = '#fdf6e3'; rr(c, -15, -11, 30, 22, 2); c.fill();
    c.strokeStyle = '#b09a72'; rr(c, -15, -11, 30, 22, 2); c.stroke();
    c.restore();
    arm(c, 712, 486, 742, 450, 752, 412, '#14606b', 17);
    c.save(); c.strokeStyle = '#f2c49b'; c.lineWidth = 4.4;
    c.lineCap = 'round';
    [[-9, -16], [-3, -19], [4, -18], [10, -13]].forEach(function (f) {
      c.beginPath(); c.moveTo(752, 406);
      c.lineTo(752 + f[0], 406 + f[1]); c.stroke();
    });
    c.restore();
    head(c, 685, 452, 20, '#b03a2e');
  }
  /* Third keeper — LANTERN held high. Head top y 448 (lower than
     Bao, higher than seated An), lantern y 398, feet y 640. */
  function keeperLantern(c) {
    robe(c, 808, 488, 634, 62, 90, '#a63d2c', '#7e2a1e');
    shoes(c, 786, 830, 640);
    arm(c, 782, 506, 762, 552, 768, 592, '#a63d2c', 17);
    arm(c, 834, 500, 856, 462, 860, 428, '#a63d2c', 17);
    c.save();
    var glow = c.createRadialGradient(862, 402, 4, 862, 402, 58);
    glow.addColorStop(0, 'rgba(255,214,130,0.85)');
    glow.addColorStop(1, 'rgba(255,214,130,0)');
    c.fillStyle = glow;
    c.beginPath(); c.arc(862, 402, 58, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#5a3a22'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(860, 428); c.lineTo(862, 416); c.stroke();
    rr(c, 846, 384, 32, 34, 6);
    c.fillStyle = '#ffdf9e'; c.fill();
    c.strokeStyle = '#7a4a26'; c.lineWidth = 2.6;
    rr(c, 846, 384, 32, 34, 6); c.stroke();
    c.beginPath();
    c.moveTo(846, 384); c.lineTo(862, 372); c.lineTo(878, 384);
    c.stroke();
    c.fillStyle = '#e08a3c';
    c.beginPath();
    c.ellipse(862, 402, 6, 10, 0, 0, Math.PI * 2); c.fill();
    c.restore();
    head(c, 808, 468, 20, '#14606b');
  }
  function keeperSmall(c) {
    robe(c, 902, 546, 626, 40, 58, '#6d3a7d', '#4c2560');
    shoes(c, 888, 916, 632);
    arm(c, 886, 558, 874, 586, 878, 606, '#6d3a7d', 12);
    arm(c, 918, 558, 930, 584, 926, 604, '#6d3a7d', 12);
    head(c, 902, 528, 15, '#b03a2e');
  }
  /* Mara, big: bbox x 218..465 y 412..642 (see MARA above).
     Scarf flying, letter box on the bars, sacks on the rear rack,
     wheels on the pale causeway, long shadow to the right. */
  function mara(c) {
    shadow(c, 345, 644, 128);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    [[272, 592], [418, 592]].forEach(function (w) {
      c.strokeStyle = '#24343e'; c.lineWidth = 7;
      c.beginPath(); c.arc(w[0], w[1], 50, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(240,230,205,0.75)'; c.lineWidth = 2;
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3 + 0.4;
        c.beginPath(); c.moveTo(w[0], w[1]);
        c.lineTo(w[0] + Math.cos(a) * 47, w[1] + Math.sin(a) * 47);
        c.stroke();
      }
      c.fillStyle = '#c9a24b';
      c.beginPath(); c.arc(w[0], w[1], 7, 0, Math.PI * 2); c.fill();
    });
    c.strokeStyle = '#14606b'; c.lineWidth = 9;
    c.beginPath();
    c.moveTo(272, 592); c.lineTo(338, 592); c.lineTo(306, 512);
    c.lineTo(272, 592);
    c.moveTo(338, 592); c.lineTo(404, 508); c.lineTo(418, 592);
    c.moveTo(306, 512); c.lineTo(404, 508);
    c.stroke();
    c.strokeStyle = '#24343e'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(404, 508); c.lineTo(414, 486);
    c.moveTo(398, 484); c.quadraticCurveTo(416, 476, 428, 486);
    c.stroke();
    c.fillStyle = '#5a3a22';
    c.beginPath(); c.ellipse(302, 506, 20, 7, -0.08, 0, Math.PI * 2);
    c.fill();
    c.restore();
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    /* flying scarf */
    c.fillStyle = '#e8b64c';
    c.beginPath();
    c.moveTo(392, 452);
    c.bezierCurveTo(342, 428, 296, 440, 250, 424);
    c.bezierCurveTo(282, 444, 306, 438, 330, 452);
    c.bezierCurveTo(352, 464, 374, 466, 390, 466);
    c.closePath(); c.fill();
    /* legs pedalling */
    c.strokeStyle = '#33566b'; c.lineWidth = 17;
    c.beginPath(); c.moveTo(322, 500); c.lineTo(362, 548);
    c.lineTo(340, 592); c.stroke();
    c.strokeStyle = '#27455a';
    c.beginPath(); c.moveTo(316, 504); c.lineTo(322, 556);
    c.lineTo(356, 578); c.stroke();
    c.fillStyle = '#3a2a1a';
    c.beginPath(); c.ellipse(344, 596, 14, 6, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath(); c.ellipse(360, 580, 14, 6, 0, 0, Math.PI * 2);
    c.fill();
    /* red coat torso leaning into the ride */
    var g = c.createLinearGradient(300, 440, 400, 520);
    g.addColorStop(0, '#c8432b'); g.addColorStop(1, '#9c2f1f');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(306, 512);
    c.bezierCurveTo(318, 470, 350, 446, 388, 440);
    c.bezierCurveTo(404, 452, 402, 478, 384, 496);
    c.bezierCurveTo(360, 514, 328, 520, 306, 512);
    c.closePath(); c.fill();
    c.strokeStyle = '#8e2a1c'; c.lineWidth = 16;
    c.beginPath(); c.moveTo(386, 462); c.lineTo(416, 484); c.stroke();
    c.fillStyle = '#f2c49b';
    c.beginPath(); c.arc(418, 486, 8, 0, Math.PI * 2); c.fill();
    c.restore();
    sack(c, 242, 488, 42, 0, 31);
    sack(c, 272, 460, 38, 0, 32);
    /* letter box on the bars, inside the bbox (right edge 465) */
    c.save();
    c.fillStyle = '#8a5a34'; rr(c, 414, 500, 51, 42, 4); c.fill();
    c.strokeStyle = 'rgba(70,44,22,0.8)'; c.lineWidth = 2.2;
    rr(c, 414, 500, 51, 42, 4); c.stroke();
    c.beginPath(); c.moveTo(414, 514); c.lineTo(465, 514);
    c.moveTo(414, 528); c.lineTo(465, 528); c.stroke();
    c.fillStyle = '#fdf6e3'; rr(c, 422, 482, 36, 26, 2); c.fill();
    c.strokeStyle = '#b09a72'; rr(c, 422, 482, 36, 26, 2); c.stroke();
    c.fillStyle = '#b03a2e';
    c.beginPath(); c.arc(440, 495, 6, 0, Math.PI * 2); c.fill();
    c.restore();
    head(c, 402, 432, 20, '#14606b');
  }
  function tag(c, x, y, letter, price, sub, col) {
    c.save();
    c.shadowColor = 'rgba(40,25,10,0.35)'; c.shadowBlur = 6;
    c.shadowOffsetY = 2;
    rr(c, x, y, 132, 56, 11);
    c.fillStyle = col; c.fill();
    c.shadowColor = 'transparent';
    c.lineWidth = 2; c.strokeStyle = '#fdf0d4'; c.stroke();
    c.beginPath(); c.arc(x + 26, y + 19, 15, 0, Math.PI * 2);
    c.fillStyle = '#fdf6e3'; c.fill();
    c.fillStyle = col;
    c.font = '700 20px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(letter, x + 26, y + 20);
    c.textAlign = 'left'; c.fillStyle = '#fdf6e3';
    c.font = '700 24px Georgia, serif';
    c.fillText(price, x + 48, y + 18);
    c.font = '700 14px Georgia, serif';
    c.fillText(sub, x + 13, y + 43);
    c.restore();
  }
  function bTag(c) {
    c.save();
    c.shadowColor = 'rgba(40,25,10,0.35)'; c.shadowBlur = 6;
    c.shadowOffsetY = 2;
    rr(c, 750, 318, 182, 54, 11);
    c.fillStyle = '#a63d2c'; c.fill();
    c.shadowColor = 'transparent';
    c.lineWidth = 2; c.strokeStyle = '#fdf0d4'; c.stroke();
    c.beginPath(); c.arc(779, 345, 17, 0, Math.PI * 2);
    c.fillStyle = '#fdf6e3'; c.fill();
    c.fillStyle = '#a63d2c';
    c.font = '700 20px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('B', 779, 346);
    c.textAlign = 'left'; c.fillStyle = '#fdf6e3';
    c.font = '700 23px Georgia, serif';
    c.fillText('+150 -60', 804, 336);
    c.font = '700 15px Georgia, serif';
    c.fillText('LETTER WET · 9 min', 804, 358);
    c.restore();
  }

  G.sceneCover = function (c, state) {
    if (prev) prev(c, state);
    landmass(c);
    /* caravan + bank sacks (Mara's two rack sacks draw with her) */
    SACKS.forEach(function (s, i) {
      if (i < 9 || i === 11) sack(c, s[0], s[1], s[2], s[3], 100 + i);
    });
    keeperSitting(c);
    keeperWaving(c);
    keeperLantern(c);
    keeperSmall(c);
    mara(c);
    grain(c, 140, 400, 946, 646, 700, 31512);
    /* labels/tags redrawn word-for-word, clear of Mara's bbox:
       Mara x218..465 y412..642; nearest label starts x492. */
    pill(c, 270, 372, 'Mara Venn, 17', 'letter 5 of 6', 16);
    pill(c, 492, 408, 'Keeper An', 'ledger', 16);
    pill(c, 612, 378, 'Keeper Bao', '', 16);
    pill(c, 845, 466, 'soft salt', '', 14);
    pill(c, 824, 588, 'Keeper Cuong', '', 15);
    tag(c, 24, 402, 'C', '+135', '3.1 km · 17 min', '#14606b');
    pill(c, 24, 462, 'LETTER WET', '-60', 15);
    c.save();
    rr(c, 24, 494, 188, 31, 9);
    c.fillStyle = '#122e3d'; c.fill();
    c.lineWidth = 1.6; c.strokeStyle = '#c9a24b'; c.stroke();
    c.font = '700 14px Georgia, serif';
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillStyle = '#fdf6e3';
    c.fillText('no road back for Mara', 39, 515);
    c.restore();
    bTag(c);
  };
})();
