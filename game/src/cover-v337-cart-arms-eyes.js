/* THE SALT LEDGER v3.37 - three measured levers, nothing else.
   1. CART FULLY EXPOSED: the LETTER card shrinks to x16..190 and the
      salt cart is redrawn in the clear zone x250..510 (260 px wide on
      the 1280 frame = 61 px on a 300 px thumb), with no card, tag or
      panel over it on cover or trophy. Two spoked wheels, two shafts,
      three named salt sacks, LOW TIDE POST painted on the bed.
   2. BENT ARM, REAL CONTACT: Mara's plank arm becomes a sleeved arm
      with a shoulder, an elbow joint and a hand whose centre is the
      shaft grip point (542,540) - hand centre minus shaft end = 0 px.
   3. PROFILE EYES: Ysolde (climax) and Anselma (gate) get a 30x20 px
      almond eye (7.0x4.7 px on the thumb) with iris, pupil, lashes and
      brow, plus a strengthened nose line and mouth.
   Prices, sums, panels, palette and the one left-hand light are
   untouched. Grain is a seeded LCG so every run is byte-identical. */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G || !G.sceneCover || !G.sceneClimax || !G.sceneGate || !G.sceneTrophy) return;
  var prev = { cover: G.sceneCover, climax: G.sceneClimax,
               gate: G.sceneGate, trophy: G.sceneTrophy };

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function grain(c, x, y, w, h, n, seed, alpha) {
    var rnd = rng(seed);
    c.save();
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    for (var i = 0; i < n; i++) {
      var gx = x + rnd() * w, gy = y + rnd() * h;
      c.fillStyle = rnd() < 0.5
        ? 'rgba(90,55,30,' + alpha + ')' : 'rgba(255,250,235,' + alpha + ')';
      c.fillRect(gx, gy, 1.6, 1.6);
    }
    c.restore();
  }

  /* Ground patch: erases the old plank, old cart and the right half of
     the old LETTER card, then re-lays salt flat, rose mud and the pale
     causeway band so the road still runs exposed to the bottom edge. */
  function groundPatch(c) {
    /* salt-ridge polygon, not a rectangle: wavy crest at y438..458,
       road-coloured right flank so the edge reads as terrain */
    var crest = [[176,456],[250,442],[340,450],[435,440],[510,448],[562,460]];
    function poly() {
      c.beginPath();
      c.moveTo(crest[0][0], crest[0][1]);
      for (var i = 1; i < crest.length; i++) {
        var a = crest[i-1], b = crest[i];
        c.quadraticCurveTo(a[0] + 30, a[1] - 7, b[0], b[1]);
      }
      c.lineTo(562, 644); c.lineTo(176, 644); c.closePath();
    }
    var g = c.createLinearGradient(176, 438, 176, 644);
    g.addColorStop(0, '#e9cba4'); g.addColorStop(0.55, '#e0b183');
    g.addColorStop(1, '#d29a68');
    poly(); c.fillStyle = g; c.fill();
    c.save(); poly(); c.clip();
    c.fillStyle = 'rgba(190,105,80,0.50)';
    c.beginPath();
    c.moveTo(176, 438); c.lineTo(330, 438); c.lineTo(300, 644);
    c.lineTo(176, 644); c.closePath(); c.fill();
    var rg = c.createLinearGradient(430, 438, 562, 644);
    rg.addColorStop(0, '#f3dfba'); rg.addColorStop(1, '#ecd3a4');
    c.fillStyle = rg;
    c.beginPath();
    c.moveTo(452, 438); c.lineTo(562, 462); c.lineTo(562, 644);
    c.lineTo(468, 644); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,100,55,0.65)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(452, 438); c.lineTo(468, 644); c.stroke();
    var rnd = rng(33701);
    c.strokeStyle = 'rgba(255,248,228,0.5)'; c.lineWidth = 1.4;
    for (var i = 0; i < 26; i++) {
      var cx = 190 + rnd() * 360, cy = 455 + rnd() * 180;
      c.beginPath(); c.moveTo(cx, cy);
      c.lineTo(cx + 14 + rnd() * 30, cy + 3 + rnd() * 8);
      c.lineTo(cx + 26 + rnd() * 34, cy - 2 + rnd() * 10);
      c.stroke();
    }
    c.restore();
    /* lit crest line + shadow just under it, feathering the join */
    c.strokeStyle = 'rgba(255,244,214,0.85)'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(crest[0][0], crest[0][1]);
    for (var j = 1; j < crest.length; j++) {
      var a2 = crest[j-1], b2 = crest[j];
      c.quadraticCurveTo(a2[0] + 30, a2[1] - 7, b2[0], b2[1]);
    }
    c.stroke();
    c.strokeStyle = 'rgba(140,85,45,0.35)'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(185, 464);
    c.quadraticCurveTo(360, 452, 555, 470); c.stroke();
    grain(c, 176, 442, 386, 202, 900, 33702, 0.16);
    /* feather the right flank into the original road */
    var fg = c.createLinearGradient(528, 0, 612, 0);
    fg.addColorStop(0, 'rgba(243,223,186,0.85)');
    fg.addColorStop(1, 'rgba(243,223,186,0)');
    c.fillStyle = fg; c.fillRect(528, 458, 84, 186);
    /* pale causeway wash below the envelope, widening the exposed
       road at the bottom edge */
    var bg = c.createLinearGradient(500, 0, 720, 0);
    bg.addColorStop(0, 'rgba(246,228,192,0.75)');
    bg.addColorStop(1, 'rgba(246,228,192,0)');
    c.fillStyle = bg; c.fillRect(500, 548, 220, 96);
  }

  /* Mara's coat column behind the sacks (patch erased her lower body). */
  function maraCoat(c) {
    var g = c.createLinearGradient(205, 432, 360, 560);
    g.addColorStop(0, '#c25a36'); g.addColorStop(1, '#9c3f24');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(232, 412);
    c.quadraticCurveTo(262, 384, 298, 382);
    c.quadraticCurveTo(332, 384, 348, 410);
    c.lineTo(358, 560); c.lineTo(205, 560); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,30,16,0.55)'; c.lineWidth = 2.5; c.stroke();
    c.strokeStyle = 'rgba(255,220,170,0.5)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(282, 392); c.lineTo(288, 556); c.stroke();
    c.fillStyle = '#f2c14e';
    [420, 452, 484].forEach(function (by) {
      c.beginPath(); c.arc(296, by, 5, 0, 6.2832); c.fill();
    });
    /* cream scarf at the neck, tucked under the hat shadow */
    c.fillStyle = '#f3e2c2';
    c.beginPath();
    c.moveTo(258, 392); c.lineTo(322, 392); c.lineTo(292, 432);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(140,100,55,0.8)'; c.lineWidth = 2; c.stroke();
    grain(c, 205, 382, 155, 178, 260, 33703, 0.14);
  }

  function sack(c, x, y, w, h, label) {
    var g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#f7ead0'); g.addColorStop(0.7, '#eed9b4');
    g.addColorStop(1, '#dec294');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x + 14, y + h);
    c.quadraticCurveTo(x - 4, y + h * 0.45, x + 16, y + 10);
    c.quadraticCurveTo(x + w * 0.5, y - 8, x + w - 16, y + 10);
    c.quadraticCurveTo(x + w + 4, y + h * 0.45, x + w - 14, y + h);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(122,84,44,0.8)'; c.lineWidth = 2.4; c.stroke();
    c.save(); c.setLineDash([6, 5]);
    c.strokeStyle = 'rgba(150,105,55,0.75)'; c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(x + 18, y + 16);
    c.quadraticCurveTo(x + w * 0.5, y + 2, x + w - 18, y + 16);
    c.stroke(); c.restore();
    c.strokeStyle = 'rgba(160,115,60,0.45)'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + 22, y + h - 14);
    c.quadraticCurveTo(x + w * 0.5, y + h - 4, x + w - 22, y + h - 14);
    c.stroke();
    c.fillStyle = 'rgba(160,110,55,0.28)';
    c.beginPath();
    c.moveTo(x + w - 30, y + 8);
    c.quadraticCurveTo(x + w + 2, y + h * 0.5, x + w - 16, y + h);
    c.lineTo(x + w - 44, y + h);
    c.quadraticCurveTo(x + w - 34, y + h * 0.5, x + w - 30, y + 8);
    c.closePath(); c.fill();
    if (label) {
      c.fillStyle = '#8a5a28';
      c.font = '700 17px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(label, x + w / 2, y + h * 0.55);
    }
  }

  function wheel(c, cx, cy, r) {
    c.fillStyle = 'rgba(60,35,18,0.35)';
    c.beginPath(); c.ellipse(cx + 16, cy + r - 2, r * 1.05, 9, 0, 0, 6.2832); c.fill();
    c.strokeStyle = '#3a2415'; c.lineWidth = 9;
    c.beginPath(); c.arc(cx, cy, r - 4, 0, 6.2832); c.stroke();
    c.strokeStyle = '#7a4c22'; c.lineWidth = 3;
    c.beginPath(); c.arc(cx, cy, r - 11, 0, 6.2832); c.stroke();
    c.strokeStyle = '#5d3a1c'; c.lineWidth = 4.5;
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4 + 0.2;
      c.beginPath(); c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10));
      c.stroke();
    }
    c.fillStyle = '#a63a2c';
    c.beginPath(); c.arc(cx, cy, 11, 0, 6.2832); c.fill();
    c.strokeStyle = '#f3e2c2'; c.lineWidth = 3;
    c.beginPath(); c.arc(cx, cy, 11, 0, 6.2832); c.stroke();
    c.fillStyle = '#f3e2c2';
    c.beginPath(); c.arc(cx, cy, 3.6, 0, 6.2832); c.fill();
  }

  /* THE CART - bed x250..510 (260 px), wheels r44 at (314,596)/(450,596),
     sacks to y420, shafts converging on the grip point (542,540).
     Nothing is drawn over it afterwards except Mara's gripping hand. */
  function saltCart(c) {
    /* long shadow to the right - one light, low on the left */
    c.fillStyle = 'rgba(80,45,22,0.30)';
    c.beginPath();
    c.moveTo(260, 632); c.lineTo(518, 640); c.lineTo(518, 644);
    c.lineTo(250, 644); c.closePath(); c.fill();
    /* shafts first, so the hand wraps over their ends */
    c.strokeStyle = '#4c2e16'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(506, 552); c.lineTo(542, 540); c.stroke();
    c.beginPath(); c.moveTo(506, 574); c.lineTo(538, 552); c.stroke();
    c.strokeStyle = '#8a5a2c'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(506, 549); c.lineTo(542, 537); c.stroke();
    /* axle + wheels */
    c.strokeStyle = '#3a2415'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(314, 596); c.lineTo(450, 596); c.stroke();
    wheel(c, 314, 596, 44);
    wheel(c, 450, 596, 44);
    /* bed */
    var g = c.createLinearGradient(230, 520, 230, 582);
    g.addColorStop(0, '#a06a34'); g.addColorStop(1, '#7c4f22');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(250, 520); c.lineTo(510, 520); c.lineTo(498, 582);
    c.lineTo(262, 582); c.closePath(); c.fill();
    c.strokeStyle = '#4c2e16'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(60,35,16,0.55)'; c.lineWidth = 2.4;
    for (var px = 292; px < 510; px += 42) {
      c.beginPath(); c.moveTo(px, 523); c.lineTo(px - 3, 579); c.stroke();
    }
    c.fillStyle = '#5d3a1c'; c.fillRect(246, 512, 268, 12);
    c.fillStyle = 'rgba(255,225,175,0.55)'; c.fillRect(246, 512, 268, 3);
    c.fillStyle = '#f7ead0';
    c.font = '700 16px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('LOW TIDE POST', 380, 552);
    /* three named salt sacks heaped above the rail */
    sack(c, 258, 460, 128, 60, '');
    sack(c, 376, 460, 128, 60, 'SALT');
    sack(c, 316, 420, 132, 62, '');
    grain(c, 246, 418, 268, 222, 420, 33704, 0.12);
  }

  /* BENT ARM - shoulder (300,432), elbow joint (420,422), wrist
     (524,528), hand centre = shaft grip (542,540). Sleeve is two
     tapered segments meeting at a joint disc with a crease, never a
     straight plank. Hand is drawn last, centred on the shaft end:
     contact gap 0 px by construction. */
  function limb(c, x1, y1, x2, y2, w1, w2, fill) {
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
    c.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2);
    c.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2);
    c.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,30,16,0.6)'; c.lineWidth = 2.4; c.stroke();
    /* lit upper edge - light from the left */
    c.strokeStyle = 'rgba(255,214,160,0.65)'; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
    c.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2);
    c.stroke();
  }
  function bentArm(c) {
    var sh = [300, 432], el = [420, 422], wr = [524, 528], grip = [542, 540];
    limb(c, sh[0], sh[1], el[0], el[1], 33, 27, '#b34a2e');
    limb(c, el[0], el[1], wr[0], wr[1], 29, 21, '#a8432a');
    /* shoulder pad + elbow joint disc with crease */
    c.fillStyle = '#c25a36';
    c.beginPath(); c.arc(sh[0], sh[1], 16.5, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(70,30,16,0.6)'; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = '#93401f';
    c.beginPath(); c.arc(el[0], el[1], 16, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(255,214,160,0.7)'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(el[0], el[1], 11, 2.6, 5.2); c.stroke();
    c.strokeStyle = 'rgba(60,25,12,0.65)';
    c.beginPath(); c.arc(el[0], el[1], 16, 0.4, 2.2); c.stroke();
    /* cream cuff at the wrist */
    c.fillStyle = '#f3e2c2';
    c.beginPath(); c.arc(wr[0], wr[1], 13, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(122,84,44,0.8)'; c.lineWidth = 2.2; c.stroke();
    /* hand centred exactly on the grip point, fingers wrapping the shaft */
    c.save();
    c.translate(grip[0], grip[1]); c.rotate(0.42);
    c.fillStyle = '#f0bd93';
    c.beginPath(); c.ellipse(0, 0, 18, 13.5, 0, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(120,66,36,0.85)'; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = 'rgba(140,80,44,0.9)'; c.lineWidth = 3; c.lineCap = 'round';
    [-9, -3, 3, 9].forEach(function (fx) {
      c.beginPath();
      c.moveTo(fx, -11);
      c.quadraticCurveTo(fx + 3, 0, fx, 11);
      c.stroke();
    });
    c.strokeStyle = 'rgba(120,66,36,0.9)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-14, 6);
    c.quadraticCurveTo(-20, -2, -12, -9); c.stroke();
    c.restore();
    grain(c, 300, 410, 265, 140, 220, 33705, 0.12);
  }

  /* SHRUNK LETTER CARD x16..190 (was x24..250): clears the cart zone.
     Text keeps >=14 px padding on every side. */
  function letterCard(c, num, line1, line2, line3, accent) {
    c.save();
    c.shadowColor = 'rgba(50,28,12,0.45)'; c.shadowBlur = 10;
    c.shadowOffsetX = 4; c.shadowOffsetY = 5;
    rr(c, 16, 438, 174, 148, 14);
    c.fillStyle = '#f8efdb'; c.fill();
    c.restore();
    rr(c, 16, 438, 174, 148, 14);
    c.strokeStyle = '#7a542c'; c.lineWidth = 2.6; c.stroke();
    c.save(); c.setLineDash([6, 5]);
    rr(c, 25, 447, 156, 130, 10);
    c.strokeStyle = 'rgba(140,100,55,0.8)'; c.lineWidth = 1.8; c.stroke();
    c.restore();
    c.fillStyle = '#2c1d10'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.font = '700 25px Georgia, serif';
    c.fillText('LETTER', 32, 486);
    c.fillStyle = accent;
    c.beginPath(); c.arc(164, 474, 16, 0, 6.2832); c.fill();
    c.fillStyle = '#f8efdb'; c.textAlign = 'center';
    c.font = '700 20px Georgia, serif';
    c.fillText(num, 164, 481);
    c.textAlign = 'left';
    c.fillStyle = accent; c.font = '700 17px Georgia, serif';
    c.fillText(line1, 32, 520);
    c.fillStyle = '#2c1d10'; c.font = '700 16px Georgia, serif';
    c.fillText(line2, 32, 546);
    c.font = '700 15px Georgia, serif';
    c.fillText(line3, 32, 570);
    grain(c, 16, 438, 174, 148, 200, 33706, 0.10);
  }

  /* PROFILE EYE 30x20 px at (780..810, 314..334): white almond, iris,
     pupil, highlight, lash line with three lashes, brow above; nose
     line and mouth strengthened so the profile reads at 300 px. */
  function profileFace(c) {
    /* skin patch erases the old small eye + old mouth line first,
       so only one eye and one mouth remain */
    var sg = c.createLinearGradient(758, 306, 820, 374);
    sg.addColorStop(0, '#f4cda6'); sg.addColorStop(1, '#eebd94');
    c.fillStyle = sg;
    c.beginPath(); c.ellipse(795, 330, 27, 25, 0, 0, 6.2832); c.fill();
    c.beginPath(); c.ellipse(786, 362, 18, 12, 0, 0, 6.2832); c.fill();
    /* cheek blush restored over the patch */
    c.fillStyle = 'rgba(238,150,120,0.40)';
    c.beginPath(); c.ellipse(792, 348, 10, 6, 0, 0, 6.2832); c.fill();
    /* mouth line over the existing profile */
    c.strokeStyle = 'rgba(140,80,44,0.95)'; c.lineWidth = 3.4;
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(774, 361);
    c.quadraticCurveTo(787, 368, 800, 362);
    c.stroke();
    /* eye white */
    c.fillStyle = '#fffaf0';
    c.beginPath();
    c.moveTo(780, 324);
    c.quadraticCurveTo(795, 310, 810, 324);
    c.quadraticCurveTo(795, 338, 780, 324);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,50,26,0.9)'; c.lineWidth = 2.2; c.stroke();
    /* iris + pupil + highlight, looking left toward Mara */
    c.fillStyle = '#6b3d1e';
    c.beginPath(); c.arc(792, 324, 7.5, 0, 6.2832); c.fill();
    c.fillStyle = '#1d1208';
    c.beginPath(); c.arc(792, 324, 3.8, 0, 6.2832); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(789.5, 320.5, 2, 0, 6.2832); c.fill();
    /* upper lash line + three lashes */
    c.strokeStyle = '#2c1a0e'; c.lineWidth = 4;
    c.beginPath();
    c.moveTo(779, 325);
    c.quadraticCurveTo(795, 309, 811, 324);
    c.stroke();
    c.lineWidth = 3;
    [[784, 317, 781, 311], [794, 314, 793, 308], [804, 317, 806, 311]]
      .forEach(function (l) {
        c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke();
      });
    /* brow */
    c.strokeStyle = '#3a2412'; c.lineWidth = 4;
    c.beginPath();
    c.moveTo(778, 302);
    c.quadraticCurveTo(795, 294, 812, 301);
    c.stroke();
  }

  /* Trophy: erase the old wheels peeking under tag B (tag itself is
     above y602 and untouched), so no cart hides behind the tag. */
  function trophyClear(c) {
    var g = c.createLinearGradient(738, 596, 738, 644);
    g.addColorStop(0, '#ecd3a4'); g.addColorStop(1, '#dfba84');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(738, 612);
    c.quadraticCurveTo(830, 598, 948, 608);
    c.lineTo(948, 644); c.lineTo(738, 644); c.closePath(); c.fill();
    /* cover the old hub peeking under tag B */
    c.fillStyle = '#ecd3a4';
    c.beginPath(); c.ellipse(772, 602, 30, 11, 0, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(255,248,228,0.55)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(755, 626); c.lineTo(835, 620);
    c.lineTo(905, 630); c.stroke();
    c.fillStyle = 'rgba(64,165,175,0.75)';
    c.beginPath(); c.ellipse(862, 636, 44, 7, 0, 0, 6.2832); c.fill();
    grain(c, 738, 600, 210, 44, 260, 33707, 0.16);
    var tg = c.createLinearGradient(712, 0, 770, 0);
    tg.addColorStop(0, 'rgba(236,211,164,0)');
    tg.addColorStop(1, 'rgba(236,211,164,0.9)');
    c.fillStyle = tg; c.fillRect(712, 604, 58, 40);
  }

  function common(c, num, l1, l2, l3, accent) {
    groundPatch(c);
    maraCoat(c);
    saltCart(c);
    bentArm(c);
    letterCard(c, num, l1, l2, l3, accent);
  }

  G.sceneCover = function (c, state) {
    prev.cover(c, state);
    common(c, '5', 'for Keeper Bao', 'Bell Causeway', '5 dry - salt 3', '#a63a2c');
  };
  G.sceneClimax = function (c) {
    prev.climax(c);
    common(c, '5', 'for Keeper Bao', 'Bell Causeway', '5 wet - paid in salt', '#14666b');
    profileFace(c); /* Ysolde */
  };
  G.sceneGate = function (c, state) {
    prev.gate(c, state);
    common(c, '2', 'SALT GATE toll', 'paid 2 salt', '2 dry - salt 5', '#6d2158');
    profileFace(c); /* Anselma */
  };
  G.sceneTrophy = function (c) {
    prev.trophy(c);
    trophyClear(c);
    common(c, '6', 'FINAL PAGE', 'letter 6', 'home dry - salt 1', '#14666b');
  };
})();
