// THE SALT LEDGER v3.39 — figures layer, drawn from spec.
// Mara Venn hauls the salt cart through the world the routes cross:
// full body exposed (~68% of figure height), lean + stepping legs,
// heel raised, hand gripping the shaft with 0px gap. The cart lives
// four moments: pushed (cover), wheels sunk (climax), stopped at the
// toll scale (gate), shafts down and sacks slack (trophy). Keepers
// are big profile figures facing her, one shared 30x20 eye.
(function () {
  'use strict';
  var V = window.V339, poly = V.poly, rr = V.rr, line = V.line,
    circ = V.circ, txt = V.txt, shadow = V.shadow;
  var SKIN = '#e8a878', SKIN_D = '#c97e52', INK = '#33241a';
  function limb(c, pts, w, col) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.lineJoin = 'round'; c.stroke(); }
  function boot(c, x, y, dir, lift) {
    poly(c, [[x - 10, y - 26 - lift], [x + 12, y - 26 - lift],
      [x + 14, y - 6 - lift], [x + 34 * dir, y - 4 - lift],
      [x + 34 * dir, y + 4 - lift], [x - 12, y + 4 - lift]],
      '#4a3220', INK, 2); }
  // Mara: hip fixed, torso leans into the haul, legs step.
  // Returns grip point so the cart shaft can meet her hand exactly.
  function mara(c, scene) {
    var lean = { cover: 15, climax: 19, gate: 4, trophy: 6 }[scene] *
      Math.PI / 180;
    var hip = { x: 380, y: 478 };
    var sh = { x: hip.x + Math.sin(lean) * 112, y: hip.y - Math.cos(lean) * 112 };
    var head = { x: sh.x + 16, y: sh.y - 54 };
    shadow(c, 292, 612, 150, 190, 0.3);
    // wheel ruts + footprints trailing behind her, on the road
    c.strokeStyle = 'rgba(60,34,20,0.4)'; c.lineWidth = 4;
    [596, 620].forEach(function (y) {
      c.beginPath(); c.moveTo(120, y + 14);
      c.quadraticCurveTo(300, y, 470, y - 6); c.stroke(); });
    var R = V.rng(53);
    for (var i = 0; i < 9; i++) {
      var fx = 196 + i * 30 + R() * 8, fy = 606 + (i % 2) * 16;
      c.save(); c.translate(fx, fy); c.rotate(-0.12);
      c.fillStyle = 'rgba(70,42,26,0.5)';
      c.fillRect(-11, -3.4, 22, 6.8); c.restore(); }
    // stepping legs (teal trousers), back heel raised mid-stride
    var step = scene === 'gate' || scene === 'trophy';
    var kneeF = { x: 428, y: 542 }, footF = { x: step ? 436 : 452, y: 608 };
    var kneeB = { x: 338, y: 540 }, footB = { x: step ? 330 : 302, y: 600 };
    limb(c, [[hip.x - 8, hip.y + 16], [kneeB.x, kneeB.y], [footB.x, footB.y - 14]],
      27, '#175e63');
    limb(c, [[hip.x + 10, hip.y + 16], [kneeF.x, kneeF.y], [footF.x, footF.y - 14]],
      29, '#1f7a72');
    boot(c, footB.x, footB.y, 1, step ? 0 : 13);   // heel lifted
    boot(c, footF.x, footF.y, 1, 0);
    // skirt flare with wind folds, hem flying back
    poly(c, [[hip.x - 34, hip.y - 26], [hip.x + 38, hip.y - 22],
      [hip.x + 62, hip.y + 58], [hip.x + 18, hip.y + 44],
      [hip.x - 16, hip.y + 62], [hip.x - 58, hip.y + 40]],
      '#1f7a72', INK, 2.4);
    poly(c, [[hip.x + 6, hip.y - 24], [hip.x + 38, hip.y - 22],
      [hip.x + 62, hip.y + 58], [hip.x + 18, hip.y + 44]],
      'rgba(10,60,64,0.35)');
    line(c, hip.x - 20, hip.y - 18, hip.x - 34, hip.y + 44, 'rgba(10,60,64,0.6)', 3);
    line(c, hip.x + 22, hip.y - 18, hip.x + 34, hip.y + 48, 'rgba(190,240,230,0.5)', 3);
    // torso: red jacket leaning into the shafts, lit from the left
    var waist = { x: hip.x + Math.sin(lean) * 26, y: hip.y - 30 };
    poly(c, [[waist.x - 36, waist.y + 26], [sh.x - 30, sh.y - 6],
      [sh.x + 34, sh.y + 2], [waist.x + 40, waist.y + 30],
      [waist.x + 6, waist.y + 40]], '#b8412f', INK, 2.6);
    poly(c, [[sh.x + 8, sh.y - 2], [sh.x + 34, sh.y + 2],
      [waist.x + 40, waist.y + 30], [waist.x + 14, waist.y + 34]],
      'rgba(90,26,16,0.4)');
    line(c, sh.x - 22, sh.y + 8, waist.x - 24, waist.y + 30,
      'rgba(255,214,170,0.75)', 5);
    // satchel strap + brass buttons + turmeric scarf flying back
    line(c, sh.x - 24, sh.y + 12, waist.x + 34, waist.y + 30, '#5a3a22', 9);
    circ(c, sh.x + 16, sh.y + 34, 4.6, '#e8b64c', INK, 1.4);
    circ(c, waist.x + 20, waist.y + 6, 4.6, '#e8b64c', INK, 1.4);
    poly(c, [[sh.x - 8, sh.y - 14], [sh.x - 74, sh.y + 2],
      [sh.x - 88, sh.y + 26], [sh.x - 26, sh.y + 16]], '#e8a83e', INK, 2);
    // braid down her back
    for (var b = 0; b < 6; b++) {
      circ(c, sh.x - 36 - b * 3, sh.y - 24 + b * 20, 10.5 - b * 0.7,
        b % 2 ? '#5a3420' : '#6e422a', INK, 1.6); }
    circ(c, sh.x - 52, sh.y + 104, 7, '#b8412f', INK, 1.6);
    // head in profile, facing the keeper
    circ(c, head.x, head.y, 37, SKIN, INK, 2.6);
    poly(c, [[head.x + 30, head.y - 4], [head.x + 48, head.y + 8],
      [head.x + 29, head.y + 16]], SKIN, INK, 2);          // nose
    circ(c, head.x - 8, head.y + 4, 9, SKIN_D, INK, 1.8);  // ear
    // eye: white almond + iris + lash, readable at thumbnail size
    c.beginPath(); c.ellipse(head.x + 17, head.y - 6, 13, 8.6, 0, 0, 6.2832);
    c.fillStyle = '#fffaf0'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2;
    c.stroke();
    circ(c, head.x + 21, head.y - 6, 5.4, '#33241a');
    circ(c, head.x + 23, head.y - 8.4, 1.9, '#ffffff');
    line(c, head.x + 4, head.y - 20, head.x + 30, head.y - 22, INK, 4.4);
    c.beginPath(); c.arc(head.x + 22, head.y + 18, 10, 0.25, 1.5);
    c.strokeStyle = '#8a4a34'; c.lineWidth = 3; c.stroke(); // mouth
    circ(c, head.x + 12, head.y + 14, 8, 'rgba(232,120,90,0.4)');
    // wide hat, crown + brim shading the face from the left sun
    c.beginPath(); c.ellipse(head.x + 4, head.y - 30, 74, 15, -0.06, 0, 6.2832);
    c.fillStyle = '#a86f2e'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.6;
    c.stroke();
    poly(c, [[head.x - 40, head.y - 32], [head.x - 26, head.y - 74],
      [head.x + 30, head.y - 78], [head.x + 46, head.y - 30]],
      '#c98a2e', INK, 2.6);
    poly(c, [[head.x + 6, head.y - 76], [head.x + 30, head.y - 78],
      [head.x + 46, head.y - 30], [head.x + 14, head.y - 30]],
      'rgba(110,66,22,0.4)');
    line(c, head.x - 38, head.y - 40, head.x + 44, head.y - 38, '#b8412f', 9);
    // arms: front arm reaches to the shaft grip; trophy arm waves
    var grip = { x: 486, y: 516 };
    if (scene === 'trophy') {
      limb(c, [[sh.x + 6, sh.y + 14], [sh.x - 44, sh.y - 52],
        [sh.x - 66, sh.y - 112]], 23, '#b8412f');
      circ(c, sh.x - 68, sh.y - 120, 13, SKIN, INK, 2.2);
      limb(c, [[sh.x + 18, sh.y + 20], [sh.x + 66, sh.y + 82],
        [518, 542]], 23, '#a03a28');
      circ(c, 518, 542, 13, SKIN, INK, 2.2);
    } else {
      limb(c, [[sh.x + 14, sh.y + 16], [452, 452], [grip.x, grip.y]], 24, '#b8412f');
      limb(c, [[sh.x - 16, sh.y + 22], [404, 466], [462, 528]], 21, '#93331f');
      circ(c, 462, 528, 12, SKIN, INK, 2.2);
    }
    circ(c, grip.x, grip.y, 13.5, SKIN, INK, 2.4);  // hand ON the shaft
    return { grip: grip, top: head.y - 78, feet: 612,
             bodyTop: sh.y, leanDeg: Math.round(lean * 180 / Math.PI) }; }
  // The salt cart: 230px of exposed bed, four lived states.
  function cart(c, scene, grip) {
    var x = 510, bedY = 528, w = 230, tilt = { cover: -3, climax: 5,
      gate: 0, trophy: -1 }[scene] * Math.PI / 180;
    shadow(c, x - 6, 618, w + 26, 170, 0.32);
    c.save(); c.translate(x + w / 2, bedY + 30); c.rotate(tilt);
    c.translate(-(x + w / 2), -(bedY + 30));
    // sacks: full and taut, or slack and half-empty at trophy
    var slack = scene === 'trophy';
    var sackCols = ['#f2e3c0', '#e8d3a2', '#efe0ba'];
    for (var s = 0; s < 3; s++) {
      var sx = x + 8 + s * 76, sy = bedY - (slack ? 30 : 52) + (s % 2) * 8;
      c.beginPath();
      c.ellipse(sx + 30, sy + 22, 36, slack ? 20 : 30, (s - 1) * 0.14, 0, 6.2832);
      c.fillStyle = sackCols[s]; c.fill(); c.strokeStyle = INK;
      c.lineWidth = 2.4; c.stroke();
      line(c, sx + 2, sy + 8, sx + 58, sy + 34, 'rgba(146,102,58,0.65)', 3);
      line(c, sx + 58, sy + 8, sx + 2, sy + 34, 'rgba(146,102,58,0.45)', 3); }
    // bed planks + side board with the post's name
    c.fillStyle = '#7c4f2a'; c.fillRect(x, bedY, w, 52);
    c.fillStyle = 'rgba(46,28,16,0.35)'; c.fillRect(x, bedY + 34, w, 18);
    for (var p = 0; p < 5; p++)
      line(c, x + 8 + p * 54, bedY + 4, x + 8 + p * 54, bedY + 48,
        'rgba(46,28,16,0.55)', 3);
    line(c, x, bedY + 2, x + w, bedY + 2, '#a8743c', 6);
    txt(c, 'LOW TIDE POST', x + w / 2 + 38, bedY + 36,
      'bold 19px Georgia,serif', '#fdf3d8', 'center');
    // big sealed envelope riding on top, seal fully visible
    c.save(); c.translate(x + 104, bedY - 68); c.rotate(-0.05);
    rr(c, -86, -42, 172, 84, 8, '#fdf6e0', INK, 2.8);
    poly(c, [[-86, -42], [0, 14], [86, -42]], '#f4e6c4', 'rgba(90,58,34,0.7)', 2.2);
    line(c, -86, 42, -16, -2, 'rgba(90,58,34,0.55)', 2.2);
    line(c, 86, 42, 16, -2, 'rgba(90,58,34,0.55)', 2.2);
    circ(c, 0, 10, 17, '#b8412f', '#7c2818', 2.6);
    txt(c, '✉', 0, 18, 'bold 19px Georgia,serif', '#fdf3d8', 'center');
    c.restore();
    // spoked wheels
    [[x + 52, 592, 40], [x + 178, 596, 34]].forEach(function (wh) {
      circ(c, wh[0], wh[1], wh[2], 'rgba(90,58,34,0.16)', '#4a3220', 7);
      for (var sp = 0; sp < 6; sp++) {
        var a = sp * Math.PI / 3 + 0.4;
        line(c, wh[0], wh[1], wh[0] + Math.cos(a) * (wh[2] - 4),
          wh[1] + Math.sin(a) * (wh[2] - 4), '#5a3a22', 4.4); }
      circ(c, wh[0], wh[1], 9, '#e8b64c', INK, 2.2); });
    c.restore();
    // shafts: taut to Mara's grip, lowered at gate, down at trophy
    if (scene === 'trophy') {
      limb(c, [[x + 16, bedY + 38], [452, 606]], 9, '#5a3a22');
      limb(c, [[x + 30, bedY + 52], [478, 620]], 9, '#6e4a2c');
    } else if (scene === 'gate') {
      limb(c, [[x + 8, bedY + 30], [grip.x, grip.y + 26]], 9, '#5a3a22');
      limb(c, [[x + 22, bedY + 46], [grip.x + 6, grip.y + 40]], 9, '#6e4a2c');
      circ(c, grip.x, grip.y, 13.5, SKIN, INK, 2.4);
    } else {
      limb(c, [[x + 8, bedY + 26], [grip.x, grip.y]], 9.5, '#5a3a22');
      limb(c, [[x + 22, bedY + 44], [462, 528]], 9, '#6e4a2c');
      circ(c, grip.x, grip.y, 13.5, SKIN, INK, 2.4);
      circ(c, 462, 528, 12, SKIN, INK, 2.2); }
    if (scene === 'climax') {               // wheels sunk in the mudcut
      poly(c, [[x - 16, 636], [x + 40, 586], [x + 120, 606], [x + 196, 590],
        [x + w + 22, 612], [x + w + 30, 636]], 'rgba(110,66,44,0.88)');
      poly(c, [[x + 6, 636], [x + 66, 602], [x + 150, 618], [x + 220, 606],
        [x + w + 16, 636]], 'rgba(70,42,28,0.85)');
      var R = V.rng(67);
      for (var d = 0; d < 42; d++) {        // mud splash
        circ(c, x + R() * w, 566 + R() * 56, 2 + R() * 4.4,
          'rgba(90,54,34,0.85)'); }
      c.strokeStyle = 'rgba(190,240,230,0.8)'; c.lineWidth = 3.4;
      c.beginPath(); c.ellipse(x + 52, 620, 66, 11, 0, 0.15, 2.9); c.stroke();
      c.beginPath(); c.ellipse(x + 178, 622, 56, 10, 0, 0.15, 2.9); c.stroke(); }
    if (scene === 'gate') tollScale(c, x);
    return { x: x, w: w, bedY: bedY }; }
  function tollScale(c, cartX) {            // Anselma's salt scale
    var px = cartX - 66, top = 452;
    shadow(c, px - 58, 618, 130, 110, 0.3);
    line(c, px, 616, px, top, '#4a3220', 8);
    line(c, px - 62, top + 6, px + 62, top - 4, '#5a3a22', 7);
    circ(c, px, top, 9, '#e8b64c', INK, 2.2);
    [[px - 58, '2'], [px + 58, 'salt']].forEach(function (pan) {
      line(c, pan[0], top + 4, pan[0] - 24, top + 52, '#33241a', 2.6);
      line(c, pan[0], top + 4, pan[0] + 24, top + 52, '#33241a', 2.6);
      c.beginPath(); c.ellipse(pan[0], top + 58, 34, 11, 0, 0, 3.15);
      c.fillStyle = '#8a5a16'; c.fill(); c.strokeStyle = INK;
      c.lineWidth = 2.2; c.stroke();
      if (pan[1] === '2') {
        rr(c, pan[0] - 15, top + 22, 30, 30, 5, '#3c4a56', INK, 2.2);
        txt(c, '2', pan[0], top + 45, 'bold 20px Georgia,serif', '#fdf3d8', 'center');
      } else {
        c.beginPath(); c.ellipse(pan[0], top + 46, 26, 15, 0, 3.15, 6.28);
        c.fillStyle = '#fdf6e0'; c.fill(); c.strokeStyle = INK; c.stroke(); } });
    poly(c, [[px - 34, 616], [px + 34, 616], [px + 16, 592], [px - 16, 592]],
      '#5a3a22', INK, 2.2); }
  // Keeper: big profile facing Mara (left). One shared eye, 30x20px,
  // so Bao and Ilya read identically at thumbnail size.
  function keeperEye(c, x, y) {
    c.beginPath(); c.ellipse(x, y, 15, 10, 0, 0, 6.2832);
    c.fillStyle = '#fffaf0'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.6;
    c.stroke();
    circ(c, x - 5, y, 6.4, '#33241a');
    circ(c, x - 7.4, y - 2.6, 2.2, '#ffffff');
    line(c, x - 16, y - 17, x + 13, y - 19, INK, 5);   // brow
    return { w: 30, h: 20 }; }
  function keeper(c, cfg) {
    var cx = 918, headY = 316, hipY = 486;
    shadow(c, cx - 96, 626, 196, 170, 0.3);
    // robe: broad shoulders to a hem the foreground reeds occlude
    poly(c, [[cx - 88, hipY - 96], [cx - 40, hipY - 128], [cx + 62, hipY - 122],
      [cx + 96, hipY - 60], [cx + 104, 636], [cx - 98, 636],
      [cx - 102, hipY - 30]], cfg.robe, INK, 2.8);
    poly(c, [[cx + 30, hipY - 124], [cx + 62, hipY - 122], [cx + 96, hipY - 60],
      [cx + 104, 636], [cx + 44, 636]], 'rgba(20,26,44,0.30)');
    for (var f = 0; f < 4; f++)             // cloth folds, light left
      line(c, cx - 66 + f * 38, hipY - 66, cx - 78 + f * 44, 624,
        f % 2 ? 'rgba(255,246,220,0.28)' : 'rgba(16,22,40,0.30)', 4.4);
    // apron / sash / scarf identity per keeper
    if (cfg.apron) {
      poly(c, [[cx - 52, hipY - 84], [cx + 30, hipY - 88], [cx + 44, 600],
        [cx + 6, 622], [cx - 58, 604]], '#f2e3c0', INK, 2.4);
      line(c, cx - 54, hipY - 30, cx + 38, hipY - 34, '#b8412f', 11);
      line(c, cx - 34, hipY - 76, cx - 40, hipY + 96, 'rgba(146,102,58,0.55)', 3.4);
      line(c, cx + 8, hipY - 80, cx + 14, hipY + 100, 'rgba(146,102,58,0.45)', 3.4);
      rr(c, cx - 38, hipY + 34, 62, 52, 7, 'rgba(232,211,172,0.9)', INK, 2.2);
      line(c, cx - 30, hipY + 48, cx + 16, hipY + 48, 'rgba(90,58,34,0.7)', 2.4);
      circ(c, cx + 52, hipY + 6, 10, 'none', '#e8b64c', 4);  // key ring
      line(c, cx + 52, hipY + 16, cx + 52, hipY + 38, '#e8b64c', 5);
      line(c, cx + 52, hipY + 30, cx + 63, hipY + 30, '#e8b64c', 5); }
    if (cfg.scarf) {
      poly(c, [[cx - 52, hipY - 116], [cx + 40, hipY - 124], [cx + 26, hipY - 80],
        [cx - 30, hipY - 72]], cfg.scarf, INK, 2.4);
      poly(c, [[cx - 34, hipY - 80], [cx - 2, hipY - 74], [cx - 12, hipY - 4],
        [cx - 44, hipY - 14]], cfg.scarf, INK, 2.2);
      line(c, cx - 26, hipY - 72, cx - 20, hipY - 18, 'rgba(140,90,20,0.65)', 3.4);
      line(c, cx - 44, hipY - 96, cx + 36, hipY - 104, 'rgba(255,246,220,0.5)', 4); }
    if (cfg.veil) {
      poly(c, [[cx + 8, headY - 66], [cx + 88, headY - 30], [cx + 96, hipY + 30],
        [cx + 40, hipY - 40]], 'rgba(84,52,120,0.92)', INK, 2.4); }
    // head in profile facing left
    circ(c, cx - 6, headY, 52, cfg.skin, INK, 2.8);
    poly(c, [[cx - 50, headY - 6], [cx - 76, headY + 12], [cx - 48, headY + 24]],
      cfg.skin, INK, 2.2);                                   // nose
    circ(c, cx + 22, headY + 8, 12, cfg.skinD, INK, 2);      // ear
    var eye = keeperEye(c, cx - 26, headY - 10);
    if (cfg.glasses) {
      c.beginPath(); c.ellipse(cx - 26, headY - 10, 24, 19, 0, 0, 6.2832);
      c.strokeStyle = '#33241a'; c.lineWidth = 3.4; c.stroke();
      line(c, cx - 2, headY - 14, cx + 26, headY - 6, INK, 3.4); }
    if (cfg.beard) {
      poly(c, [[cx - 58, headY + 20], [cx - 34, headY + 40], [cx - 44, headY + 84],
        [cx - 18, headY + 108], [cx + 8, headY + 88], [cx + 22, headY + 40],
        [cx + 2, headY + 50], [cx - 28, headY + 54]], cfg.beard, INK, 2.4);
      line(c, cx - 32, headY + 58, cx - 26, headY + 92, 'rgba(90,70,50,0.55)', 3.4);
      line(c, cx - 6, headY + 60, cx - 4, headY + 96, 'rgba(90,70,50,0.55)', 3.4);
      line(c, cx + 12, headY + 56, cx + 10, headY + 82, 'rgba(90,70,50,0.45)', 3); }
    else {
      c.beginPath(); c.arc(cx - 34, headY + 30, 13, 0.4, 1.9);
      c.strokeStyle = '#8a4a34'; c.lineWidth = 3.6; c.stroke();
      circ(c, cx - 22, headY + 24, 11, 'rgba(232,120,90,0.38)'); }
    if (cfg.greyHair) {                     // silver bun + strands
      circ(c, cx + 48, headY - 38, 24, '#d8d8dc', INK, 2.4);
      for (var s2 = 0; s2 < 4; s2++)
        line(c, cx - 44 + s2 * 16, headY - 44, cx + 30, headY - 30 + s2 * 8,
          'rgba(240,240,244,0.85)', 4.6); }
    // wide keeper hat
    c.beginPath(); c.ellipse(cx - 2, headY - 44, 118, 20, 0.05, 0, 6.2832);
    c.fillStyle = cfg.hat; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.8;
    c.stroke();
    poly(c, [[cx - 62, headY - 46], [cx - 44, headY - 104], [cx + 40, headY - 108],
      [cx + 64, headY - 44]], cfg.hat, INK, 2.8);
    poly(c, [[cx + 8, headY - 106], [cx + 40, headY - 108], [cx + 64, headY - 44],
      [cx + 20, headY - 44]], 'rgba(16,22,40,0.28)');
    line(c, cx - 58, headY - 58, cx + 60, headY - 56, cfg.band, 11);
    // reaching arm: stamp / rope / page / open hand, by scene
    var hand = { x: cx - 138, y: hipY - 6 };
    limb(c, [[cx - 62, hipY - 78], [cx - 116, hipY - 44], [hand.x, hand.y]],
      30, cfg.robe);
    circ(c, hand.x, hand.y, 16, cfg.skin, INK, 2.4);
    if (cfg.hold === 'stamp') {
      rr(c, hand.x - 26, hand.y - 34, 52, 30, 6, '#5a3a22', INK, 2.4);
      txt(c, 'PAID', hand.x, hand.y - 13, 'bold 16px Georgia,serif',
        '#fdf3d8', 'center'); }
    if (cfg.hold === 'rope') {
      c.strokeStyle = '#8a6a3c'; c.lineWidth = 6; c.beginPath();
      c.moveTo(hand.x, hand.y); c.quadraticCurveTo(796, 522, 744, 556);
      c.stroke(); }
    if (cfg.hold === 'page') {
      c.save(); c.translate(hand.x - 6, hand.y - 26); c.rotate(-0.1);
      rr(c, -52, -66, 104, 132, 6, '#fdf6e0', INK, 2.6);
      txt(c, 'FINAL', 0, -38, 'bold 19px Georgia,serif', '#7c2818', 'center');
      txt(c, 'PAGE', 0, -15, 'bold 19px Georgia,serif', '#7c2818', 'center');
      for (var ln = 0; ln < 4; ln++)
        line(c, -38, 4 + ln * 17, 38 - (ln % 2) * 16, 4 + ln * 17,
          'rgba(90,58,34,0.65)', 3);
      circ(c, 26, 52, 13, '#b8412f', '#7c2818', 2.2);
      c.restore(); }
    return { eye: eye, hand: hand }; }
  // Letter card (left) — never over the cart (cart starts x=510).
  function letterCard(c, cfg) {
    var x = 16, y = 438, w = 200, h = 140;
    shadow(c, x, y + h - 4, w, 34, 0.28);
    rr(c, x, y, w, h, 13, '#fdf6e0', '#5a3a22', 3);
    rr(c, x + 8, y + 8, w - 16, h - 16, 9, null, 'rgba(146,102,58,0.55)', 1.8);
    txt(c, 'LETTER', x + 18, y + 42, 'bold 31px Georgia,serif', '#33241a');
    circ(c, x + w - 34, y + 32, 19, cfg.badge, INK, 2.4);
    txt(c, cfg.num, x + w - 34, y + 40, 'bold 22px Georgia,serif',
      '#fdf3d8', 'center');
    txt(c, cfg.line1, x + 18, y + 74, 'bold 18px Georgia,serif', '#7c2818');
    txt(c, cfg.line2, x + 18, y + 100, 'bold 17px Georgia,serif', '#33241a');
    txt(c, cfg.line3, x + 18, y + 124, 'bold 16px Georgia,serif', '#5a4632');
    return { x: x, y: y, w: w, h: h }; }
  // The single SALT plaque per frame.
  function saltPlaque(c) {
    var x = 16, y = 588, w = 154, h = 40;
    shadow(c, x, y + h - 3, w, 26, 0.28);
    rr(c, x, y, w, h, 10, '#8a5a16', '#fdf3d8', 2.6);
    txt(c, 'SALT', x + w / 2, y + 28, 'bold 24px Georgia,serif',
      '#fff8e6', 'center');
    return { x: x, y: y, w: w, h: h }; }
  window.V339F = { mara: mara, cart: cart, keeper: keeper,
    keeperEye: keeperEye, letterCard: letterCard, saltPlaque: saltPlaque };
})();
