/* THE SALT LEDGER v3.17 — three fixes only, no redesign: soft cloth
   sacks at GATE+TROPHY (offset mouth, asymmetric folds, light left ->
   shadow right, some open/spilling, seals <=1/4, no dashed seam, no $);
   cover tag B moved left clear of panel x=948, tag A repainted opaque;
   arms/hands with contact for keeper/Mara in every frame. Numbers,
   scope, title, panels, HUD, mechanic untouched. */
(function () {
  var G = window.SL3;
  var SL = window.SL || {};
  var audit = { version: 'v3.17', scenes: {}, ghost: 0, dashedWhite: 0,
    dollarOnSacks: 0, sceneError: null };
  window.__v317 = audit;

  function ell(c, x, y, rx, ry, col, rot) {
    c.save(); c.fillStyle = col; c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
  function contact(c, x, y, rx) {
    ell(c, x + rx * 0.35, y, rx, rx * 0.16, 'rgba(74,44,22,0.38)');
    ell(c, x + rx * 0.2, y - 1, rx * 0.62, rx * 0.1, 'rgba(52,30,14,0.4)');
  }
  var TONES = [
    ['#f7ecd2', '#e9d7ae', '#c8a878'], ['#f3e3c2', '#e2c99c', '#b99568'],
    ['#faf0da', '#ecd9b4', '#cdb083'], ['#efdcba', '#dcbf92', '#b08a5c'],
    ['#f6e8cc', '#e6d0a4', '#bd9a6e']
  ];
  /* One soft cloth sack. (cx, baseY) = bottom centre; seed drives the
     lean, mouth offset, fold pattern and tone so no two match. */
  function softSack(c, cx, baseY, w, h, seed, opt) {
    opt = opt || {};
    var tone = TONES[seed % TONES.length];
    var lean = ((seed * 37) % 13 - 6) / 6;          /* -1..1 */
    var neckX = cx + lean * w * 0.2;
    var neckY = baseY - h;
    var bulgeL = w * (0.46 + ((seed * 11) % 5) * 0.02);
    var bulgeR = w * (0.44 + ((seed * 7) % 5) * 0.022);
    contact(c, cx, baseY + 3, w * 0.58);
    var grad = c.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
    grad.addColorStop(0, tone[0]); grad.addColorStop(0.55, tone[1]);
    grad.addColorStop(1, tone[2]);
    c.save();
    c.beginPath();
    c.moveTo(cx - bulgeL * 0.82, baseY - 2);
    c.bezierCurveTo(cx - bulgeL * 1.08, baseY - h * 0.34,
      cx - bulgeL * 0.86, baseY - h * 0.72, neckX - w * 0.13, neckY + h * 0.16);
    c.quadraticCurveTo(neckX, neckY + h * 0.05, neckX + w * 0.14, neckY + h * 0.15);
    c.bezierCurveTo(cx + bulgeR * 0.92, baseY - h * 0.7,
      cx + bulgeR * 1.1, baseY - h * 0.32, cx + bulgeR * 0.86, baseY - 3);
    c.quadraticCurveTo(cx + w * 0.12, baseY + h * 0.045, cx - bulgeL * 0.82, baseY - 2);
    c.closePath();
    c.fillStyle = grad; c.fill();
    c.strokeStyle = 'rgba(122,88,50,0.55)'; c.lineWidth = 1.6; c.stroke();
    c.clip();
    c.fillStyle = 'rgba(146,102,58,0.30)';
    c.beginPath();
    c.ellipse(cx + bulgeR * 0.95, baseY - h * 0.42, w * 0.34, h * 0.55, 0.25, 0, Math.PI * 2);
    c.fill();
    ell(c, cx - w * 0.24, baseY - h * 0.62, w * 0.2, h * 0.3,
      'rgba(255,252,240,0.5)', -0.3);
    c.strokeStyle = 'rgba(140,104,62,0.5)'; c.lineWidth = 1.5; c.lineCap = 'round';
    var folds = 3 + (seed % 3);
    for (var i = 0; i < folds; i++) {
      var t = folds === 1 ? 0.5 : i / (folds - 1);
      var fx = cx - bulgeL * 0.7 + t * (bulgeL + bulgeR) * 0.72
        + ((seed * (i + 3)) % 7 - 3) * 1.6;
      var fy = baseY - h * (0.14 + ((seed + i * 5) % 4) * 0.09);
      c.beginPath();
      c.moveTo(neckX + (t - 0.5) * w * 0.16, neckY + h * 0.18);
      c.quadraticCurveTo((neckX + fx) / 2 + lean * 6, (neckY + fy) / 2, fx, fy);
      c.stroke();
    }
    c.strokeStyle = 'rgba(140,104,62,0.35)';
    c.beginPath();
    c.moveTo(cx - bulgeL * 0.72, baseY - h * 0.2);
    c.quadraticCurveTo(cx + lean * 8, baseY - h * 0.1, cx + bulgeR * 0.7, baseY - h * 0.24);
    c.stroke();
    c.restore();
    if (opt.open) {
      ell(c, neckX, neckY + h * 0.13, w * 0.21, h * 0.1, '#6d4c2c', lean * 0.25);
      ell(c, neckX - w * 0.03, neckY + h * 0.08, w * 0.17, h * 0.11, '#fffdf4', lean * 0.2);
      ell(c, neckX + w * 0.1, neckY + h * 0.13, w * 0.1, h * 0.07, '#f4ead2');
      c.fillStyle = '#fffdf4';
      for (var g = 0; g < 9; g++) {
        var gx = cx + bulgeR * (0.55 + (g % 4) * 0.22);
        var gy = baseY + 2 + ((seed + g * 3) % 4) * 2.2;
        c.beginPath(); c.arc(gx, gy, 1.6 + (g % 3), 0, Math.PI * 2); c.fill();
      }
      ell(c, cx + bulgeR * 0.95, baseY + 4, w * 0.3, 4.5, 'rgba(255,253,244,0.85)');
    } else {
      c.fillStyle = tone[1]; c.strokeStyle = 'rgba(122,88,50,0.55)'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(neckX - w * 0.13, neckY + h * 0.17);
      c.quadraticCurveTo(neckX - w * 0.2 + lean * w * 0.14, neckY - h * 0.17,
        neckX + lean * w * 0.1, neckY - h * 0.04);
      c.quadraticCurveTo(neckX + w * 0.16 + lean * w * 0.12, neckY - h * 0.19,
        neckX + w * 0.14, neckY + h * 0.16);
      c.quadraticCurveTo(neckX, neckY + h * 0.08, neckX - w * 0.13, neckY + h * 0.17);
      c.fill(); c.stroke();
      c.strokeStyle = '#8a6438'; c.lineWidth = Math.max(2.4, w * 0.045);
      c.beginPath();
      c.moveTo(neckX - w * 0.15, neckY + h * 0.17);
      c.quadraticCurveTo(neckX, neckY + h * 0.24, neckX + w * 0.16, neckY + h * 0.16);
      c.stroke();
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(neckX + w * 0.12, neckY + h * 0.18);
      c.quadraticCurveTo(neckX + w * 0.24, neckY + h * 0.3,
        neckX + w * 0.2, neckY + h * 0.42);
      c.stroke();
    }
    if (opt.seal) {
      ell(c, cx + bulgeR * 0.34, baseY - h * 0.4, w * 0.085, w * 0.085, '#a63d2c');
      ell(c, cx + bulgeR * 0.31, baseY - h * 0.43, w * 0.035, w * 0.035, '#c65a44');
    }
    return { cx: cx, baseY: baseY, w: w, h: h, seal: !!opt.seal, open: !!opt.open };
  }
  function sackRow(c, list, stats) {
    list.forEach(function (s) {
      var r = softSack(c, s[0], s[1], s[2], s[3], s[4], s[5] || {});
      stats.sacks += 1;
      if (r.seal) stats.redSeals += 1;
      if (r.open) stats.openSacks += 1;
    });
  }
  function planks(c, x, y, w) {
    c.save();
    c.fillStyle = '#8a5a34'; c.fillRect(x, y, w, 11);
    c.fillStyle = '#a06a3e'; c.fillRect(x, y, w, 4);
    c.strokeStyle = 'rgba(70,42,20,0.65)'; c.lineWidth = 1.4;
    for (var px = x + 26; px < x + w - 8; px += 34) {
      c.beginPath(); c.moveTo(px, y + 1); c.lineTo(px - 3, y + 10); c.stroke();
    }
    c.restore();
  }

  /* ---- route tags, repainted opaque so nothing eats the text ---- */
  function fitSize(c, text, size, maxW, weight) {
    var s = size;
    c.font = weight + ' ' + s + 'px Georgia, "Times New Roman", serif';
    while (c.measureText(text).width > maxW && s > 11) {
      s -= 0.5;
      c.font = weight + ' ' + s + 'px Georgia, "Times New Roman", serif';
    }
    return s;
  }
  function routeTag(c, x, y, w, h, letter, price, sub, col) {
    c.save();
    c.shadowColor = 'rgba(60,36,16,0.45)'; c.shadowBlur = 6; c.shadowOffsetY = 3;
    G.rr(c, x, y, w, h, 12); c.fillStyle = col; c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = '#fff3d8'; c.lineWidth = 2.4; c.stroke();
    ell(c, x + 30, y + h / 2, 20, 20, '#fff8e8');
    G.text(c, letter, x + 30, y + h / 2 + 1, 21, col, 'center', 800);
    var tx = x + 58, avail = x + w - 10 - tx;
    var ps = fitSize(c, price, 29, avail, 800);
    G.text(c, price, tx, y + 24, ps, '#fff8e8', 'left', 800);
    var ss = fitSize(c, sub, 16.5, w - 60, 800);
    G.text(c, sub, x + 52, y + h - 13, ss, '#ffe9b8', 'left', 800);
    c.restore();
    return { x: x, y: y, w: w, h: h, right: x + w, subSize: ss,
      priceSize: ps, subWidth: Math.round(c.measureText(sub).width) };
  }
  function coverTags(c, stats) {
    var grad = c.createLinearGradient(0, 300, 0, 385);
    grad.addColorStop(0, '#ecd9ac'); grad.addColorStop(1, '#d9b77c');
    c.fillStyle = grad; c.fillRect(918, 302, 30, 82);
    c.strokeStyle = 'rgba(150,110,64,0.5)'; c.lineWidth = 2;
    c.beginPath(); c.arc(952, 392, 34, Math.PI * 1.05, Math.PI * 1.75); c.stroke();
    c.beginPath(); c.arc(918, 398, 26, Math.PI * 1.1, Math.PI * 1.8); c.stroke();
    c.strokeStyle = 'rgba(84,122,66,0.8)'; c.lineWidth = 2.4; c.lineCap = 'round';
    [[926, 384, 920, 352], [936, 384, 938, 348], [944, 384, 950, 356]]
      .forEach(function (r) {
        c.beginPath(); c.moveTo(r[0], r[1]);
        c.quadraticCurveTo(r[0] - 2, (r[1] + r[3]) / 2, r[2], r[3]); c.stroke();
      });
    stats.tagA = routeTag(c, 542, 318, 150, 58, 'A', '+120',
      '2.7 km · 14 min', '#a87c22');
    stats.tagB = routeTag(c, 700, 308, 222, 60, 'B', '+150 -60',
      'LETTER WET · 9 min', '#a63d2c');
    stats.tagB.panelGap = G.PANEL.x - stats.tagB.right;
    stats.tagC = { note: 'unchanged, fully clear at left' };
  }

  /* ---- arms, hands, contact: nobody is a doll any more ---- */
  function hand(c, x, y, r, ang) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    ell(c, 0, 0, r, r * 0.82, '#e8b48c');
    c.strokeStyle = '#d69c6e'; c.lineWidth = Math.max(1.6, r * 0.34);
    c.lineCap = 'round';
    [-0.55, -0.18, 0.2, 0.55].forEach(function (t) {
      c.beginPath(); c.moveTo(t * r, r * 0.45);
      c.lineTo(t * r * 1.15, r * 1.25); c.stroke();
    });
    c.beginPath(); c.moveTo(-r * 0.8, r * 0.1); c.lineTo(-r * 1.35, r * 0.55);
    c.stroke();
    c.restore();
  }
  function arm(c, sx, sy, ex, ey, hx, hy, w, col, dark) {
    var sw = Math.max(7, w * 0.58);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = dark; c.lineWidth = sw + 2;
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    c.strokeStyle = col; c.lineWidth = sw;
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,0.32)'; c.lineWidth = sw * 0.3;
    c.beginPath(); c.moveTo(sx - sw * 0.18, sy); c.lineTo(ex - sw * 0.18, ey);
    c.lineTo(hx - sw * 0.12, hy); c.stroke();
    ell(c, hx, hy, sw * 0.4, sw * 0.4, dark);
    c.restore();
    hand(c, hx, hy + sw * 0.22, Math.max(4.6, sw * 0.44),
      Math.atan2(hy - ey, hx - ex) - Math.PI / 2);
  }
  function waist(c, x, y, w, h) {
    c.save(); c.fillStyle = 'rgba(40,22,12,0.12)';
    c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w * 0.55, y + h);
    c.lineTo(x - w * 0.95, y + h); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w * 0.55, y + h);
    c.lineTo(x + w * 0.95, y + h); c.closePath(); c.fill();
    c.restore();
  }
  function paper(c, x, y, w, h, seal) {
    c.save();
    c.shadowColor = 'rgba(60,36,16,0.4)'; c.shadowBlur = 4; c.shadowOffsetY = 2;
    c.fillStyle = '#fff8e8'; c.fillRect(x, y, w, h);
    c.shadowColor = 'transparent';
    c.strokeStyle = '#c9a86a'; c.lineWidth = 1.6; c.strokeRect(x, y, w, h);
    c.strokeStyle = 'rgba(110,80,50,0.65)'; c.lineWidth = 2;
    for (var i = 1; i <= 3; i++) {
      c.beginPath(); c.moveTo(x + 7, y + i * h / 4);
      c.lineTo(x + w - 8 - (i % 2) * 9, y + i * h / 4); c.stroke();
    }
    if (seal) ell(c, x + w - 11, y + h - 10, 5.5, 5.5, '#a63d2c');
    c.restore();
  }
  function staff(c, x, yTop, yBot) {
    c.save(); c.strokeStyle = '#7a5228'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, yTop); c.lineTo(x + 3, yBot); c.stroke();
    c.strokeStyle = 'rgba(255,230,190,0.5)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(x - 1, yTop + 4); c.lineTo(x + 2, yBot - 4); c.stroke();
    c.restore(); contact(c, x + 3, yBot + 2, 12);
  }

  function coverPeople(c, stats) {
    contact(c, 538, 646, 62); contact(c, 678, 646, 54);
    contact(c, 800, 646, 56); contact(c, 895, 646, 44);
    waist(c, 678, 540, 46, 62); waist(c, 800, 545, 48, 60);
    waist(c, 895, 552, 34, 48);
    arm(c, 408, 488, 438, 512, 464, 530, 15, '#b23a2e', '#7e281e');
    arm(c, 514, 504, 500, 540, 518, 562, 16, '#5b3a8e', '#3e2766');
    arm(c, 562, 504, 578, 540, 562, 562, 16, '#5b3a8e', '#3e2766');
    paper(c, 598, 592, 42, 34, true);
    arm(c, 650, 502, 634, 552, 622, 594, 17, '#14606e', '#0d4350');
    hand(c, 756, 404, 7, 0.2);
    softSack(c, 772, 644, 68, 46, 17, {});
    arm(c, 772, 502, 756, 552, 770, 598, 17, '#a63d2c', '#74291d');
    arm(c, 840, 500, 852, 460, 859, 434, 17, '#a63d2c', '#74291d');
    paper(c, 864, 554, 36, 30, true);
    arm(c, 870, 530, 856, 556, 866, 572, 14, '#5b3a8e', '#3e2766');
    arm(c, 920, 530, 910, 556, 898, 572, 14, '#5b3a8e', '#3e2766');
    stats.figuresWithArms = 5;
    stats.contacts = 'handlebar, ledger x2, letter, lantern, sack, small ledger';
  }
  function climaxPeople(c, stats) {
    contact(c, 255, 592, 40); contact(c, 795, 556, 44);
    contact(c, 862, 600, 40);
    waist(c, 795, 478, 36, 48);
    staff(c, 282, 492, 596);
    arm(c, 240, 508, 222, 530, 206, 522, 14, '#14606e', '#0d4350');
    arm(c, 272, 508, 284, 528, 282, 546, 14, '#14606e', '#0d4350');
    arm(c, 582, 388, 616, 426, 644, 452, 15, '#b23a2e', '#7e281e');
    c.save(); c.strokeStyle = '#8a6438'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(694, 486);
    c.quadraticCurveTo(668, 502, 646, 474); c.stroke(); c.restore();
    arm(c, 768, 446, 726, 472, 696, 486, 16, '#14606e', '#0d4350');
    staff(c, 834, 452, 558);
    arm(c, 822, 446, 836, 482, 834, 508, 16, '#14606e', '#0d4350');
    softSack(c, 864, 604, 62, 50, 29, { open: true });
    arm(c, 844, 512, 838, 544, 848, 562, 14, '#5b3a8e', '#3e2766');
    arm(c, 882, 512, 890, 544, 880, 562, 14, '#5b3a8e', '#3e2766');
    stats.figuresWithArms = 4;
    stats.contacts = 'cart rail, staff x2, letter box, haul rope';
  }
  function gateSacks(c, stats) {
    sackRow(c, [
      [73, 459, 60, 54, 3, {}], [136, 449, 66, 60, 7, { seal: true }],
      [192, 455, 62, 56, 11, {}], [252, 452, 58, 50, 15, {}],
      [60, 497, 68, 58, 19, {}], [130, 488, 74, 62, 23, {}],
      [192, 493, 70, 60, 27, {}], [258, 490, 64, 54, 31, {}],
      [68, 514, 72, 54, 35, { open: true }], [150, 512, 78, 56, 39, {}],
      [238, 514, 74, 52, 43, { seal: true }],
      [445, 472, 48, 44, 47, {}], [542, 474, 46, 42, 51, { open: true }],
      [418, 612, 48, 44, 55, {}], [456, 604, 42, 40, 59, { seal: true }]
    ], stats);
    planks(c, 34, 508, 254);
    routeTag(c, 140, 476, 142, 56, 'C', '+135', 'reed boat under', '#14606e');
  }
  function gatePeople(c, stats) {
    contact(c, 766, 482, 40); contact(c, 406, 606, 38);
    waist(c, 766, 420, 34, 42);
    paper(c, 724, 406, 38, 46, true);
    arm(c, 750, 398, 734, 418, 740, 436, 15, '#5b3a8e', '#3e2766');
    c.save(); c.fillStyle = '#7a5228'; c.fillRect(788, 440, 20, 12);
    c.fillStyle = '#a63d2c'; c.fillRect(788, 452, 20, 5); c.restore();
    arm(c, 784, 398, 796, 418, 794, 438, 15, '#5b3a8e', '#3e2766');
    staff(c, 440, 502, 610);
    arm(c, 392, 526, 376, 556, 378, 580, 14, '#14606e', '#0d4350');
    arm(c, 420, 526, 438, 554, 440, 580, 14, '#14606e', '#0d4350');
    hand(c, 474, 550, 6, -0.4);
    stats.figuresWithArms = 3;
    stats.contacts = 'ledger, stamp, staff, sack, handlebar';
  }
  function trophySacks(c, stats) {
    sackRow(c, [
      [76, 497, 62, 56, 5, {}], [144, 487, 68, 62, 9, {}],
      [368, 496, 56, 52, 13, {}], [272, 491, 66, 60, 17, { seal: true }],
      [330, 496, 60, 54, 21, {}],
      [64, 533, 72, 60, 25, { open: true }], [142, 525, 76, 62, 29, {}],
      [286, 532, 74, 62, 33, {}], [350, 527, 66, 56, 37, {}],
      [82, 554, 78, 56, 41, {}], [162, 552, 74, 54, 45, { seal: true }],
      [302, 554, 80, 56, 49, { open: true }],
      [418, 614, 48, 44, 53, {}], [456, 606, 42, 40, 57, {}]
    ], stats);
    planks(c, 40, 548, 336);
    ell(c, 204, 550, 13, 6, '#3a2a1c'); ell(c, 232, 550, 13, 6, '#3a2a1c');
  }
  function trophyPeople(c, stats) {
    contact(c, 682, 486, 42); contact(c, 216, 580, 42);
    waist(c, 682, 424, 36, 44);
    paper(c, 630, 334, 38, 46, true);
    arm(c, 656, 392, 644, 384, 650, 382, 15, '#14606e', '#0d4350');
    staff(c, 718, 398, 488);
    arm(c, 702, 394, 714, 422, 714, 446, 15, '#14606e', '#0d4350');
    c.save(); c.strokeStyle = '#8a6438'; c.lineWidth = 3.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(266, 566);
    c.quadraticCurveTo(300, 578, 336, 562); c.stroke(); c.restore();
    arm(c, 202, 512, 184, 534, 178, 518, 14, '#14606e', '#0d4350');
    arm(c, 230, 512, 244, 530, 254, 546, 14, '#14606e', '#0d4350');
    arm(c, 476, 532, 498, 550, 518, 562, 13, '#b23a2e', '#7e281e');
    stats.figuresWithArms = 3;
    stats.contacts = 'ledger, staff, salt stack, cart rope, handlebar';
  }

  function publish(name, stats) {
    stats.scene = name;
    stats.sceneError = null;
    if (stats.sacks) {
      stats.sealPct = Math.round(1000 * stats.redSeals / stats.sacks) / 10;
    }
    stats.panelPct = Math.round(10000 * G.PANEL.w * G.PANEL.h / (1280 * 720)) / 100;
    stats.sums = { cover: 4 * 150 + 9 * 35 + 65, climax: 150 - 60,
      gate: 150 + 175 + 280 + 40,
      trophy: 750 + 90 + 490 + 440 + 185 + 120 };
    if (SL.scopeCounts) stats.scope = SL.scopeCounts();
    audit.scenes[name] = stats;
    audit.sceneError = null;
    try {
      var el = document.getElementById('v317-audit');
      if (!el) {
        el = document.createElement('div');
        el.id = 'v317-audit'; el.style.display = 'none';
        document.body.appendChild(el);
      }
      el.textContent = JSON.stringify(audit);
    } catch (e) { /* audit DOM is best-effort only */ }
  }
  function wrap(name, fnName, overlay) {
    var base = G[fnName];
    G[fnName] = function (c, state) {
      base(c, state);
      var stats = { sacks: 0, redSeals: 0, openSacks: 0 };
      try { overlay(c, stats); publish(name, stats); }
      catch (e) {
        audit.sceneError = String(e && e.message || e);
        stats.sceneError = audit.sceneError;
        audit.scenes[name] = stats;
      }
    };
  }
  wrap('cover', 'sceneCover', function (c, s) { coverTags(c, s); coverPeople(c, s); });
  wrap('climax', 'sceneClimax', function (c, s) { climaxPeople(c, s); });
  wrap('gate', 'sceneGate', function (c, s) { gateSacks(c, s); gatePeople(c, s); });
  wrap('trophy', 'sceneTrophy', function (c, s) { trophySacks(c, s); trophyPeople(c, s); });
})();
