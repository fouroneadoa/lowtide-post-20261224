/* THE SALT LEDGER v3.18 gate POV, part 2: Anselma, letter, Mara POV,
   labels/tags, sceneGate wrap. Part 1 (cover-v318-gate-pov.js) holds
   the backdrop, arch and sacks and must load first. */
(function () {
  var L = window.__v318lib;
  var G = L.G, SL = L.SL, audit = L.audit, SERIF = L.SERIF;
  var rr = L.rr, poly = L.poly, ell = L.ell, curve = L.curve;
  var txt = L.txt, longShadow = L.longShadow;

  /* ---- foreground: Sister Anselma, aged face, stamping the letter ---- */
  function hand(c, x, y, s, rot, skin) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    ell(c, 0, 0, 17 * s, 13 * s, skin || '#e0aa7e');
    for (var i = 0; i < 4; i++) {
      curve(c, [[(-12 + i * 8) * s, 6 * s], [(-13 + i * 8) * s, 20 * s],
        [(-10 + i * 8) * s, 27 * s]], skin || '#e0aa7e', 6.4 * s);
      curve(c, [[(-12 + i * 8) * s, 14 * s], [(-12 + i * 8) * s, 18 * s],
        [(-11 + i * 8) * s, 22 * s]], 'rgba(140,92,54,0.6)', 1.3 * s);
    }
    curve(c, [[15 * s, 2 * s], [24 * s, 10 * s], [22 * s, 20 * s]],
      skin || '#e0aa7e', 6.4 * s);
    c.restore();
  }
  function anselma(c, stats) {
    longShadow(c, 438, 602, 268, 96);
    /* robe: lit left, shaded right, hem above the shoes */
    var robe = c.createLinearGradient(322, 0, 548, 0);
    robe.addColorStop(0, '#7d3f8c'); robe.addColorStop(0.55, '#5b2a63');
    robe.addColorStop(1, '#3c1a44');
    c.fillStyle = robe; c.beginPath();
    c.moveTo(362, 296); c.quadraticCurveTo(432, 272, 502, 296);
    c.bezierCurveTo(528, 390, 542, 500, 550, 596);
    c.quadraticCurveTo(436, 614, 322, 596);
    c.bezierCurveTo(330, 496, 340, 392, 362, 296); c.fill();
    c.strokeStyle = 'rgba(34,14,40,0.6)'; c.lineWidth = 2.4; c.stroke();
    [356, 392, 472, 508].forEach(function (fx, i) {
      curve(c, [[fx, 330 + i * 6], [fx - 8 + i * 5, 460], [fx - 14 + i * 8, 590]],
        'rgba(26,10,32,0.62)', 3.2);
      curve(c, [[fx + 7, 334 + i * 6], [fx + 1 + i * 5, 458], [fx - 4 + i * 8, 588]],
        'rgba(205,150,215,0.5)', 2.2);
    });
    poly(c, [[322, 578], [550, 578], [550, 596], [322, 596]],
      'rgba(224,168,60,0.85)');
    /* gold sash across the chest, teal scarf at the throat */
    poly(c, [[374, 300], [404, 290], [508, 388], [488, 406], [386, 326]],
      '#e0a83c');
    poly(c, [[404, 290], [508, 388], [488, 406], [430, 338]],
      'rgba(150,96,20,0.45)');
    curve(c, [[392, 306], [446, 356], [496, 398]], 'rgba(140,88,18,0.7)', 2.4);
    curve(c, [[382, 318], [434, 366], [484, 404]], 'rgba(255,232,160,0.7)', 2);
    ell(c, 432, 292, 34, 15, '#14606e');
    ell(c, 432, 288, 26, 10, '#1d7d8c');
    /* left sleeve reaching under the letter */
    poly(c, [[362, 312], [404, 344], [470, 512], [428, 540], [352, 420]],
      '#4c2154');
    poly(c, [[362, 312], [384, 330], [428, 540], [352, 420]],
      'rgba(160,100,175,0.4)');
    /* neck with age lines, then the head: long face, not a doll */
    poly(c, [[414, 258], [450, 258], [454, 296], [410, 296]], '#d99c6e');
    curve(c, [[416, 274], [432, 278], [448, 274]], 'rgba(140,92,54,0.65)', 1.8);
    curve(c, [[418, 286], [432, 290], [446, 286]], 'rgba(140,92,54,0.55)', 1.6);
    var face = c.createLinearGradient(386, 0, 478, 0);
    face.addColorStop(0, '#f0bc8e'); face.addColorStop(0.6, '#e0aa7e');
    face.addColorStop(1, '#c07f52');
    c.fillStyle = face; c.beginPath();
    c.ellipse(432, 220, 46, 59, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(120,74,40,0.55)'; c.lineWidth = 2; c.stroke();
    ell(c, 387, 230, 8, 13, '#d99c6e'); ell(c, 477, 230, 8, 13, '#c07f52');
    ell(c, 387, 248, 4, 6, '#e0a83c');
    /* silver hair swept back into a bun, strand by strand */
    ell(c, 470, 168, 19, 17, '#ddd6c8');
    ell(c, 477, 173, 13, 12, '#b9b2a4');
    curve(c, [[456, 158], [468, 152], [482, 160]], 'rgba(150,142,128,0.9)', 2.2);
    curve(c, [[454, 170], [468, 164], [484, 172]], 'rgba(150,142,128,0.8)', 2);
    c.save(); c.beginPath(); c.ellipse(432, 220, 47, 60, 0, 0, Math.PI * 2);
    c.clip();
    poly(c, [[382, 226], [386, 162], [432, 150], [480, 164], [482, 220],
      [462, 188], [432, 176], [402, 188]], '#e8e2d4');
    poly(c, [[448, 156], [480, 164], [482, 220], [462, 188], [446, 178]],
      'rgba(160,152,138,0.6)');
    for (var i = 0; i < 7; i++) {
      curve(c, [[396 + i * 11, 196 - Math.abs(i - 3) * 4],
        [404 + i * 11, 172], [428 + i * 8, 158]],
        i % 2 ? 'rgba(150,142,128,0.8)' : 'rgba(255,252,244,0.9)', 2.2);
    }
    c.restore();
    curve(c, [[402, 188], [432, 176], [462, 188]], 'rgba(140,132,118,0.8)', 2.4);
    /* forehead wrinkles, brows raised in concentration */
    curve(c, [[404, 196], [432, 191], [460, 196]], 'rgba(150,98,58,0.65)', 1.8);
    curve(c, [[408, 205], [432, 201], [456, 205]], 'rgba(150,98,58,0.5)', 1.6);
    curve(c, [[398, 212], [413, 206], [428, 211]], '#8a8274', 3.4);
    curve(c, [[438, 211], [452, 206], [466, 212]], '#8a8274', 3.4);
    /* wire glasses, eyes cast down at the letter */
    c.save(); c.strokeStyle = '#4a3a28'; c.lineWidth = 2.6;
    c.beginPath(); c.ellipse(413, 226, 17, 15, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(453, 226, 17, 15, 0, 0, Math.PI * 2); c.stroke();
    c.restore();
    curve(c, [[430, 222], [433, 219], [436, 222]], '#4a3a28', 2.6);
    curve(c, [[396, 222], [390, 220], [386, 224]], '#4a3a28', 2.4);
    curve(c, [[470, 222], [476, 220], [480, 224]], '#4a3a28', 2.4);
    ell(c, 413, 232, 3.6, 4.4, '#33241a'); ell(c, 453, 232, 3.6, 4.4, '#33241a');
    curve(c, [[400, 220], [413, 216], [426, 220]], 'rgba(120,74,40,0.8)', 2);
    curve(c, [[440, 220], [453, 216], [466, 220]], 'rgba(120,74,40,0.8)', 2);
    curve(c, [[394, 234], [388, 238], [386, 244]], 'rgba(150,98,58,0.6)', 1.6);
    curve(c, [[472, 234], [478, 238], [480, 244]], 'rgba(150,98,58,0.6)', 1.6);
    /* long nose, cheek lines, small set mouth, chin */
    curve(c, [[433, 228], [430, 244], [426, 254]], 'rgba(140,92,54,0.85)', 2.4);
    curve(c, [[426, 254], [433, 258], [441, 254]], 'rgba(140,92,54,0.85)', 2.4);
    ell(c, 429, 255, 2.2, 1.8, '#8a5a34'); ell(c, 438, 255, 2.2, 1.8, '#8a5a34');
    curve(c, [[412, 252], [406, 262], [410, 270]], 'rgba(150,98,58,0.65)', 2);
    curve(c, [[454, 252], [460, 262], [456, 270]], 'rgba(150,98,58,0.65)', 2);
    curve(c, [[420, 269], [433, 266], [446, 269]], '#9c4a3c', 3.2);
    curve(c, [[424, 276], [433, 279], [442, 276]], 'rgba(150,98,58,0.55)', 1.8);
    ell(c, 404, 248, 9, 6, 'rgba(205,120,90,0.35)');
    /* the big letter, held out toward the player */
    c.save(); c.translate(552, 462); c.rotate(-0.07);
    poly(c, [[-112, -70], [124, -62], [124, 86], [-112, 86]],
      'rgba(84,50,24,0.35)');
    var paper = c.createLinearGradient(-118, 0, 118, 0);
    paper.addColorStop(0, '#fff8e2'); paper.addColorStop(1, '#ecd9ac');
    rr(c, -118, -79, 236, 158, 6); c.fillStyle = paper; c.fill();
    c.strokeStyle = '#a8844e'; c.lineWidth = 2.6; c.stroke();
    rr(c, -106, -67, 212, 134, 4);
    c.strokeStyle = 'rgba(168,132,78,0.55)'; c.lineWidth = 1.6; c.stroke();
    txt(c, 'LETTER 2', -96, -44, 27, '#5a3a1e');
    txt(c, 'SALTGATE', -96, -14, 22, '#8c5a24');
    txt(c, 'for the keeper', -96, 12, 15, '#7a5c34', 'left', 'italic bold');
    [34, 50].forEach(function (ly) {
      curve(c, [[-96, ly], [-40, ly - 2], [6, ly]], 'rgba(122,92,52,0.6)', 2);
    });
    ell(c, 76, 42, 21, 21, 'rgba(178,58,46,0.75)');
    ell(c, 76, 42, 14, 14, 'rgba(207,90,72,0.8)');
    txt(c, '2', 76, 43, 17, '#fff3e0', 'center');
    c.restore();
    /* right sleeve + stamp pressing the fresh seal onto the letter */
    poly(c, [[498, 314], [548, 356], [624, 404], [606, 442], [520, 404],
      [478, 348]], '#3c1a44');
    poly(c, [[498, 314], [524, 338], [606, 442], [520, 404], [478, 348]],
      'rgba(175,115,190,0.45)');
    curve(c, [[596, 392], [612, 414], [606, 442]], '#e0a83c', 7);
    ell(c, 640, 430, 24, 24, '#b23a2e');
    ell(c, 640, 430, 16, 16, '#cf5a48');
    txt(c, 'PAID', 640, 431, 13, '#fff3e0', 'center');
    poly(c, [[626, 414], [654, 414], [646, 392], [634, 392]], '#6e4a26');
    curve(c, [[640, 392], [640, 372], [640, 356]], '#8a5a34', 13);
    ell(c, 640, 350, 12, 14, '#a87444');
    ell(c, 635, 343, 6, 7, '#c08c52');
    hand(c, 642, 372, 0.95, -0.5);
    hand(c, 452, 526, 1.05, 0.35);
    /* shoes under the hem, planted on the salt */
    ell(c, 394, 604, 30, 10, '#3a2a1c'); ell(c, 478, 604, 30, 10, '#2e2116');
    ell(c, 384, 600, 16, 6, '#5a4632'); ell(c, 468, 600, 16, 6, '#4a3826');
    stats.anselmaTop = 148; stats.anselmaFeet = 606;
    stats.anselmaH = 458; stats.anselmaPct = Math.round(1000 * 458 / 720) / 10;
    stats.letterW = 236; stats.letterH = 158;
  }

  /* ---- player POV: Mara's hands and handlebar, lower left ---- */
  function pov(c, stats) {
    /* shoulder and satchel strap cropped by the frame edge */
    poly(c, [[0, 648], [0, 556], [86, 532], [178, 574], [216, 648]], '#9c3327');
    poly(c, [[0, 648], [0, 556], [86, 532], [120, 560], [96, 648]],
      'rgba(255,170,130,0.28)');
    curve(c, [[6, 566], [80, 600], [150, 648]], '#14606e', 15);
    curve(c, [[6, 566], [80, 600], [150, 648]], '#1d7d8c', 6);
    /* forearms in red sleeves reaching for the grips */
    curve(c, [[56, 652], [104, 606], [150, 564]], '#b23a2e', 50);
    curve(c, [[56, 652], [104, 606], [150, 564]], 'rgba(255,170,130,0.35)', 17);
    curve(c, [[398, 652], [370, 600], [346, 556]], '#b23a2e', 50);
    curve(c, [[398, 652], [370, 600], [346, 556]], 'rgba(120,30,22,0.45)', 18);
    ell(c, 146, 568, 27, 19, '#7e281e'); ell(c, 350, 558, 27, 19, '#7e281e');
    /* front wheel arc and fork below the bar */
    curve(c, [[150, 648], [196, 606], [252, 592]], '#3a3f44', 7);
    curve(c, [[252, 592], [312, 606], [352, 648]], '#3a3f44', 7);
    curve(c, [[250, 566], [252, 606], [254, 648]], '#14606e', 11);
    /* wicker basket with a letter corner sticking out */
    poly(c, [[196, 578], [308, 578], [296, 648], [208, 648]], '#b98a4e');
    [596, 614, 632].forEach(function (by) {
      curve(c, [[200, by], [252, by + 4], [304, by]], 'rgba(110,74,38,0.65)', 3);
    });
    [222, 252, 282].forEach(function (bx) {
      curve(c, [[bx, 580], [bx - 3, 614], [bx - 5, 646]],
        'rgba(110,74,38,0.55)', 3);
    });
    poly(c, [[226, 578], [244, 544], [272, 552], [262, 578]], '#fff8e2');
    ell(c, 254, 564, 7, 7, '#b23a2e');
    /* swept handlebar, grips, brass bell, brake levers */
    curve(c, [[124, 570], [196, 528], [252, 532]], '#565d63', 13);
    curve(c, [[252, 532], [312, 528], [370, 558]], '#565d63', 13);
    curve(c, [[124, 566], [196, 524], [252, 528]], '#c9d2d8', 5);
    curve(c, [[252, 528], [312, 524], [370, 554]], '#c9d2d8', 5);
    curve(c, [[116, 576], [144, 562], [166, 550]], '#6e4a26', 17);
    curve(c, [[340, 546], [360, 554], [378, 566]], '#6e4a26', 17);
    ell(c, 252, 518, 17, 11, '#e0a83c'); ell(c, 246, 514, 8, 5, '#ffe9a8');
    curve(c, [[178, 540], [198, 564], [208, 586]], '#8a929a', 4.6);
    curve(c, [[328, 540], [314, 566], [306, 588]], '#8a929a', 4.6);
    /* hands wrapped over the grips, fingers and thumbs visible */
    hand(c, 144, 552, 1.38, 0.9, '#e8b48c');
    hand(c, 354, 546, 1.38, -0.9, '#dfa878');
    stats.povHands = 2; stats.povGripY = 552;
  }

  /* ---- named labels and the three priced route tags ---- */
  function pill(c, cx, cy, s) {
    c.save(); c.font = 'bold 16px ' + SERIF;
    var w = c.measureText(s).width + 30; c.restore();
    rr(c, cx - w / 2, cy - 16, w, 32, 15);
    c.fillStyle = 'rgba(16,42,56,0.92)'; c.fill();
    c.strokeStyle = '#e0a83c'; c.lineWidth = 2; c.stroke();
    txt(c, s, cx, cy + 1, 16, '#fff3d6', 'center');
  }
  function routeTag(c, x, y, w, letter, main, sub, col) {
    poly(c, [[x + 5, y + 66], [x + w + 5, y + 66], [x + w - 8, y + 78],
      [x + 16, y + 78]], 'rgba(84,50,24,0.35)');
    rr(c, x, y, w, 66, 13); c.fillStyle = col; c.fill();
    c.strokeStyle = '#fff3d6'; c.lineWidth = 2.6; c.stroke();
    ell(c, x + 27, y + 33, 19, 19, '#fff8e2');
    txt(c, letter, x + 27, y + 34, 21, col, 'center');
    txt(c, main, x + 54, y + 24, 26, '#fff8e2');
    txt(c, sub, x + 54, y + 49, 14, '#ffe9b8');
  }
  function labelsAndTags(c) {
    pill(c, 742, 92, 'Saltgate Arch 2.2 km');
    pill(c, 432, 116, 'Sister Anselma - keeper');
    pill(c, 123, 222, 'Toll Bell 1.1 km');
    pill(c, 812, 312, 'Gatekeeper Hut 0.4 km');
    pill(c, 148, 340, 'Saltgate queue - waiting on tide');
    pill(c, 142, 472, 'Mara Venn, 17 - letter 2 of 6');
    pill(c, 436, 622, 'HER ROAD IS MELTING AWAY');
    routeTag(c, 24, 384, 158, 'C', '+135', 'reed boat under', '#14606e');
    routeTag(c, 692, 428, 162, 'A', '+120', 'pay 2 salt', '#a86e14');
    routeTag(c, 452, 536, 200, 'B', '+150 -60', 'slip the mud-cut', '#a83226');
  }

  function paintGate(c, stats) {
    c.save(); c.beginPath(); c.rect(0, 46, 948, 602); c.clip();
    L.backdrop(c);
    L.towerAndQueue(c);
    L.archAndHut(c);
    L.sackField(c, stats);
    anselma(c, stats);
    pov(c, stats);
    L.grain(c, 1100, 0, 46, 948, 648, 318);
    /* warm light wash from the left, gentle edge shade at right */
    var wash = c.createLinearGradient(0, 0, 948, 0);
    wash.addColorStop(0, 'rgba(255,214,130,0.16)');
    wash.addColorStop(0.6, 'rgba(255,214,130,0)');
    wash.addColorStop(1, 'rgba(70,44,60,0.14)');
    c.fillStyle = wash; c.fillRect(0, 46, 948, 602);
    labelsAndTags(c);
    c.restore();
    c.save(); c.beginPath(); c.rect(948, 46, 56, 198); c.clip();
    var strip = c.createLinearGradient(0, 46, 948, 340);
    strip.addColorStop(0, '#fdf0c0'); strip.addColorStop(0.55, '#f3e3b4');
    strip.addColorStop(1, '#bcd9dc');
    c.fillStyle = strip; c.fillRect(948, 46, 56, 198);
    ell(c, 1010, 118, 84, 17, 'rgba(255,252,240,0.65)');
    c.restore();
  }

  var baseGate = G.sceneGate;
  G.sceneGate = function (c, state) {
    baseGate(c, state);
    var stats = { panelX: 948 };
    try {
      paintGate(c, stats);
      if (G.PANEL) {
        stats.panelPct = Math.round(10000 * G.PANEL.w * G.PANEL.h /
          (1280 * 720)) / 100;
      }
      stats.sums = { cover: 4 * 150 + 9 * 35 + 65, climax: 150 - 60,
        gate: 150 + 175 + 280 + 40,
        trophy: 750 + 90 + 490 + 440 + 185 + 120 };
      if (SL.scopeCounts) stats.scope = SL.scopeCounts();
      audit.scenes.gate = stats; audit.sceneError = null;
      var el = document.getElementById('v318-audit');
      if (!el) {
        el = document.createElement('div');
        el.id = 'v318-audit'; el.style.display = 'none';
        document.body.appendChild(el);
      }
      el.textContent = JSON.stringify(audit);
    } catch (e) {
      audit.sceneError = String(e && e.message || e);
      stats.sceneError = audit.sceneError;
      audit.scenes.gate = stats;
    }
  };
})();
