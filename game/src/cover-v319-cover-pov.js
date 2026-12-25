/* v3.19 cover POV: Mara large in the foreground handing a named letter
   to three distinct keepers. One consistent salt-flat world, low sun
   from the left, long shadows to the right, hand grain throughout. */
(function () {
  var G = window.SL3;
  if (!G || !G.sceneCover) return;
  var prevCover = G.sceneCover;

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function poly(c, pts, fill) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function ell(c, x, y, rx, ry, fill) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function curve(c, pts, stroke, w) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i + 1 < pts.length; i += 2)
      c.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  function limb(c, pts, stroke, w) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.strokeStyle = stroke; c.lineWidth = w; c.lineJoin = 'round';
    c.lineCap = 'round'; c.stroke();
  }
  function grad(c, x0, x1, stops) {
    var g = c.createLinearGradient(x0, 0, x1, 0);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function vgrad(c, y0, y1, stops) {
    var g = c.createLinearGradient(0, y0, 0, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  var seed = 31917;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  function grain(c, x, y, w, h, n, alpha) {
    seed = 31917;
    for (var i = 0; i < n; i++) {
      var gx = x + rnd() * w, gy = y + rnd() * h;
      c.fillStyle = rnd() > 0.5 ? 'rgba(255,244,214,' + alpha + ')'
                                : 'rgba(74,44,20,' + alpha + ')';
      c.fillRect(gx, gy, 1.6, 1.6);
    }
  }
  function contact(c, x, y, rx) {
    ell(c, x + rx * 0.45, y, rx, rx * 0.13, 'rgba(70,38,16,0.34)');
    ell(c, x, y - 2, rx * 0.55, rx * 0.09, 'rgba(52,26,10,0.42)');
  }
  function pill(c, x, y, text, accent) {
    c.font = 'bold 17px Georgia, serif';
    var w = c.measureText(text).width + 30;
    rr(c, x, y, w, 30, 9);
    c.fillStyle = '#12303e'; c.fill();
    c.strokeStyle = '#d9a441'; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = accent || '#f3e5c3'; c.textBaseline = 'middle';
    c.fillText(text, x + 15, y + 16);
    return w;
  }

  /* Foreground salt flat the figures stand on: warm crust, a dissolving
     road, sky puddles, cracks and reed tufts, all lit from the left. */
  function ground(c) {
    poly(c, [[212, 470], [330, 412], [545, 396], [765, 404], [946, 440],
             [946, 646], [212, 646]],
      vgrad(c, 406, 646, [[0, '#ecc98f'], [0.55, '#dfae6d'], [1, '#c68a4e']]));
    var crust = [[300, 500, 90, 15], [520, 470, 120, 17], [760, 500, 130, 18],
                 [420, 590, 150, 20], [700, 605, 170, 20], [905, 565, 70, 14]];
    for (var i = 0; i < crust.length; i++)
      ell(c, crust[i][0], crust[i][1], crust[i][2], crust[i][3], 'rgba(252,240,210,0.55)');
    curve(c, [[238, 646], [430, 560], [640, 520], [905, 468]],
      'rgba(146,92,46,0.55)', 34);
    curve(c, [[238, 646], [430, 560], [640, 520], [905, 468]],
      'rgba(238,205,150,0.75)', 20);
    ell(c, 330, 622, 105, 13, 'rgba(64,150,160,0.55)');
    ell(c, 330, 619, 88, 9, 'rgba(168,222,220,0.65)');
    ell(c, 800, 628, 120, 12, 'rgba(64,150,160,0.45)');
    ell(c, 800, 625, 100, 8, 'rgba(168,222,220,0.55)');
    seed = 7717;
    for (var k = 0; k < 26; k++) {
      var cx = 240 + rnd() * 680, cy = 450 + rnd() * 180;
      curve(c, [[cx, cy], [cx + 14 + rnd() * 22, cy + 3], [cx + 34 + rnd() * 30, cy + 1]],
        'rgba(110,66,30,0.4)', 1.6);
    }
    for (var t = 0; t < 30; t++) {
      var tx = 235 + rnd() * 695, ty = 470 + rnd() * 165, th = 12 + rnd() * 20;
      curve(c, [[tx, ty], [tx - 3, ty - th * 0.6], [tx - 6 - rnd() * 5, ty - th]],
        'rgba(94,116,52,0.8)', 2.2);
      curve(c, [[tx, ty], [tx + 2, ty - th * 0.6], [tx + 5 + rnd() * 5, ty - th * 0.9]],
        'rgba(126,140,62,0.8)', 2.2);
    }
    for (var m = 0; m < 16; m++) {
      var mx = 230 + m * 46, my = 402 + Math.sin(m * 1.7) * 12 + (m > 11 ? 22 : 0);
      ell(c, mx, my, 42, 9, 'rgba(236,201,143,0.55)');
      ell(c, mx + 8, my + 8, 30, 9, 'rgba(252,240,210,0.5)');
    }
    grain(c, 212, 410, 734, 236, 650, 0.10);
  }

  /* A keeper robe with three-tone folds and a lit left rim. */
  function robe(c, cx, top, feet, half, cols) {
    contact(c, cx, feet + 4, half * 1.25);
    poly(c, [[cx - half * 0.62, top], [cx + half * 0.62, top],
             [cx + half, feet], [cx - half, feet]],
      grad(c, cx - half, cx + half, [[0, cols[0]], [0.45, cols[1]], [1, cols[2]]]));
    for (var i = -2; i <= 2; i++) {
      var fx = cx + i * half * 0.34;
      curve(c, [[fx, top + 14], [fx + i * 4, (top + feet) / 2], [fx + i * 7, feet - 4]],
        i < 0 ? 'rgba(255,240,205,0.28)' : 'rgba(20,16,28,0.30)', 5);
    }
    curve(c, [[cx - half * 0.62, top + 2], [cx - half * 0.86, (top + feet) / 2],
              [cx - half + 2, feet - 2]], 'rgba(255,214,140,0.85)', 3.5);
    poly(c, [[cx - half * 0.62, top], [cx + half * 0.62, top],
             [cx + half * 0.30, top + 34], [cx - half * 0.30, top + 34]],
      'rgba(20,16,28,0.22)');
  }
  function hand(c, x, y, r, skin) {
    ell(c, x, y, r, r * 0.82, skin);
    for (var i = 0; i < 4; i++)
      limb(c, [[x - r * 0.5 + i * r * 0.34, y + r * 0.4],
               [x - r * 0.55 + i * r * 0.36, y + r * 1.05]], skin, r * 0.30);
  }

  /* Keeper An: grey bun, round glasses, ledger in both hands, flat mouth. */
  function keeperAn(c) {
    var cx = 698, feet = 634;
    robe(c, cx, 512, feet, 52, ['#2e7d86', '#1f5f6b', '#143f4a']);
    limb(c, [[cx - 34, 528], [cx - 30, 566], [cx - 14, 584]], '#1f5f6b', 17);
    limb(c, [[cx + 34, 528], [cx + 30, 566], [cx + 14, 584]], '#17505c', 17);
    rr(c, cx - 27, 552, 54, 44, 4);
    c.fillStyle = '#7a3b26'; c.fill();
    rr(c, cx - 23, 556, 46, 36, 3);
    c.fillStyle = '#f6ead0'; c.fill();
    c.strokeStyle = 'rgba(90,60,30,0.65)'; c.lineWidth = 1.6;
    for (var i = 0; i < 4; i++) {
      c.beginPath(); c.moveTo(cx - 17, 564 + i * 8); c.lineTo(cx + 17, 564 + i * 8); c.stroke();
    }
    hand(c, cx - 25, 590, 8, '#e3a878'); hand(c, cx + 25, 590, 8, '#e3a878');
    ell(c, cx, 480, 31, 35, '#eab086');
    ell(c, cx - 9, 476, 20, 26, 'rgba(255,226,180,0.5)');
    ell(c, cx, 448, 15, 13, '#cfd4d6');            /* grey bun */
    c.beginPath(); c.arc(cx, 474, 28, Math.PI * 1.02, Math.PI * 1.98);
    c.strokeStyle = '#b9c0c4'; c.lineWidth = 11; c.stroke();
    c.strokeStyle = '#3a2c20'; c.lineWidth = 2.4;  /* glasses */
    c.beginPath(); c.arc(cx - 11, 482, 9.5, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(cx + 11, 482, 9.5, 0, Math.PI * 2); c.stroke();
    limb(c, [[cx - 2, 480], [cx + 2, 480]], '#3a2c20', 2.4);
    ell(c, cx - 11, 483, 2.4, 3, '#2a1c12'); ell(c, cx + 11, 483, 2.4, 3, '#2a1c12');
    curve(c, [[cx - 19, 470], [cx - 11, 467], [cx - 3, 470]], '#8a9296', 3);
    curve(c, [[cx + 3, 470], [cx + 11, 467], [cx + 19, 470]], '#8a9296', 3);
    curve(c, [[cx - 20, 494], [cx - 14, 497], [cx - 8, 495]], 'rgba(150,90,55,0.7)', 1.8);
    curve(c, [[cx + 8, 495], [cx + 14, 497], [cx + 20, 494]], 'rgba(150,90,55,0.7)', 1.8);
    limb(c, [[cx - 8, 505], [cx + 8, 505]], '#8a4a38', 3);   /* flat mouth */
    ell(c, cx - 30, 632, 13, 6, '#4a2e1c'); ell(c, cx + 30, 632, 13, 6, '#4a2e1c');
  }

  /* Keeper Bao: deep skin, beard, tilted cap, one arm points the route,
     the other reaches open-palmed for Mara's letter. */
  function keeperBao(c) {
    var cx = 792, feet = 634;
    robe(c, cx, 500, feet, 55, ['#2b8a8f', '#1d6a72', '#12484f']);
    poly(c, [[cx - 40, 512], [cx + 44, 556], [cx + 40, 578], [cx - 44, 534]],
      '#d9a441');                                   /* mustard sash */
    limb(c, [[cx + 36, 516], [cx + 66, 482], [cx + 88, 452]], '#1d6a72', 18);
    hand(c, cx + 92, 448, 9, '#8a5a34');
    limb(c, [[cx + 96, 444], [cx + 108, 430]], '#8a5a34', 5);
    limb(c, [[cx - 36, 516], [cx - 66, 544], [cx - 88, 560]], '#256f77', 18);
    hand(c, cx - 94, 564, 10, '#96653c');
    ell(c, cx, 464, 32, 36, '#96653c');
    ell(c, cx - 10, 460, 20, 27, 'rgba(255,214,160,0.35)');
    poly(c, [[cx - 24, 478], [cx + 24, 478], [cx + 16, 512], [cx - 16, 512]],
      '#241812');                                   /* beard */
    ell(c, cx, 490, 13, 8, '#96653c');
    rr(c, cx - 11, 486, 22, 9, 4); c.fillStyle = '#fff6e2'; c.fill();
    limb(c, [[cx - 11, 490], [cx + 11, 490]], '#5a3a22', 2);
    ell(c, cx - 11, 466, 3, 3.6, '#1c1008'); ell(c, cx + 11, 466, 3, 3.6, '#1c1008');
    curve(c, [[cx - 20, 456], [cx - 11, 452], [cx - 3, 456]], '#241812', 4);
    curve(c, [[cx + 3, 456], [cx + 11, 452], [cx + 20, 456]], '#241812', 4);
    poly(c, [[cx - 30, 448], [cx + 26, 438], [cx + 30, 452], [cx - 26, 460]],
      '#b33a2b');                                   /* tilted cap */
    ell(c, cx + 2, 440, 24, 12, '#c94a34');
    ell(c, cx - 32, 632, 14, 6, '#3c2616'); ell(c, cx + 32, 632, 14, 6, '#3c2616');
  }

  /* Keeper Cuong: bald, long white beard, squint, staff planted in salt. */
  function keeperCuong(c) {
    var cx = 878, feet = 634;
    robe(c, cx, 522, feet, 50, ['#7a4a9e', '#5d3580', '#3f2359']);
    limb(c, [[cx + 34, 536], [cx + 52, 568], [cx + 56, 592]], '#5d3580', 17);
    limb(c, [[cx + 58, 500], [cx + 62, 634]], '#6b4423', 7);   /* staff */
    ell(c, cx + 58, 496, 8, 10, '#d9a441');
    hand(c, cx + 57, 592, 8.5, '#d99a68');
    limb(c, [[cx - 34, 536], [cx - 50, 572], [cx - 46, 600]], '#4c2a6b', 17);
    hand(c, cx - 45, 604, 8.5, '#d99a68');
    ell(c, cx, 490, 30, 34, '#e0a26e');
    ell(c, cx - 9, 486, 19, 25, 'rgba(255,226,180,0.5)');
    poly(c, [[cx - 20, 500], [cx + 20, 500], [cx + 12, 566], [cx, 578],
             [cx - 12, 566]], '#eef0ee');           /* white beard */
    for (var i = -2; i <= 2; i++)
      curve(c, [[cx + i * 7, 512], [cx + i * 6, 540], [cx + i * 4, 566]],
        'rgba(160,168,170,0.7)', 2.4);
    ell(c, cx, 502, 10, 6, '#e0a26e');
    limb(c, [[cx - 7, 506], [cx + 7, 506]], '#7a4030', 3);
    limb(c, [[cx - 17, 488], [cx - 6, 490]], '#2a1c12', 3.4);  /* squint */
    limb(c, [[cx + 6, 490], [cx + 17, 488]], '#2a1c12', 3.4);
    curve(c, [[cx - 20, 478], [cx - 11, 474], [cx - 3, 478]], '#eef0ee', 5);
    curve(c, [[cx + 3, 478], [cx + 11, 474], [cx + 20, 478]], '#eef0ee', 5);
    ell(c, cx - 27, 478, 7, 10, '#e0a26e'); ell(c, cx + 27, 478, 7, 10, '#e0a26e');
    ell(c, cx - 28, 632, 13, 6, '#4a2e1c'); ell(c, cx + 28, 632, 13, 6, '#4a2e1c');
  }

  /* Mara's bicycle leaning at her hip: big foreground wheels, teal frame,
     handlebar under her left hand, satchel of letters on the rack. */
  function bicycle(c) {
    contact(c, 330, 642, 150);
    function wheel(x, y, r) {
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
      c.strokeStyle = '#26343a'; c.lineWidth = 7; c.stroke();
      c.beginPath(); c.arc(x, y, r - 6, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(240,220,180,0.8)'; c.lineWidth = 2; c.stroke();
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        limb(c, [[x, y], [x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5)]],
          'rgba(220,228,228,0.75)', 2);
      }
      ell(c, x, y, 7, 7, '#d9a441');
    }
    wheel(232, 582, 58);
    wheel(398, 594, 48);
    limb(c, [[232, 582], [306, 514], [398, 594]], '#17707c', 9);
    limb(c, [[306, 514], [378, 524], [398, 594]], '#1d8593', 9);
    limb(c, [[306, 514], [340, 586], [398, 594]], '#125c66', 8);
    limb(c, [[232, 582], [266, 502]], '#17707c', 8);
    curve(c, [[266, 502], [238, 482], [210, 486]], '#26343a', 7);
    ell(c, 208, 486, 9, 6, '#4a2e1c');
    limb(c, [[378, 524], [374, 502]], '#26343a', 7);
    ell(c, 374, 500, 20, 7, '#6b4423');
    rr(c, 392, 532, 62, 48, 7);
    c.fillStyle = grad(c, 392, 454, [[0, '#9a5c30'], [1, '#6e3e1e']]); c.fill();
    c.strokeStyle = '#4a2a12'; c.lineWidth = 2.5; c.stroke();
    poly(c, [[402, 532], [420, 512], [436, 532]], '#f6ead0');
    poly(c, [[424, 532], [440, 516], [450, 532]], '#efe0bc');
    ell(c, 423, 552, 8, 8, '#b33a2b');
  }

  /* The named letter, held out toward the keepers: paper gradient, flap,
     addressee readable, one small red seal, no price on the envelope. */
  function bigLetter(c) {
    poly(c, [[420, 452], [656, 452], [700, 606], [464, 606]],
      'rgba(70,38,16,0.18)');
    rr(c, 408, 438, 236, 158, 8);
    c.fillStyle = vgrad(c, 438, 596, [[0, '#fdf6e0'], [0.6, '#f6ead0'], [1, '#ecd9ae']]);
    c.fill();
    c.strokeStyle = '#8a6a3c'; c.lineWidth = 3; c.stroke();
    poly(c, [[408, 446], [644, 446], [526, 522]], 'rgba(214,188,138,0.55)');
    curve(c, [[408, 446], [470, 492], [526, 522]], 'rgba(138,106,60,0.8)', 2.5);
    curve(c, [[644, 446], [586, 492], [526, 522]], 'rgba(138,106,60,0.8)', 2.5);
    c.fillStyle = '#5a3a1e'; c.textBaseline = 'alphabetic';
    c.font = 'bold 34px Georgia, serif';
    c.fillText('LETTER', 432, 492);
    c.font = 'italic bold 24px Georgia, serif';
    c.fillStyle = '#7a2e22';
    c.fillText('for Keeper Bao', 432, 528);
    c.font = 'italic 19px Georgia, serif';
    c.fillStyle = '#5a4a30';
    c.fillText('via Bell Causeway', 432, 556);
    c.font = '15px Georgia, serif';
    c.fillText('letter 5 of 6 - keep dry', 432, 580);
    ell(c, 606, 556, 25, 25, '#b33a2b');
    ell(c, 598, 548, 16, 14, 'rgba(255,190,150,0.45)');
    c.fillStyle = '#fdf0d8'; c.font = 'bold 24px Georgia, serif';
    c.fillText('5', 599, 565);
    grain(c, 412, 442, 228, 150, 160, 0.07);
  }

  /* Mara Venn, 17, foreground: 386 px tall, braid, freckles, determined
     mouth, left hand gripping the handlebar, right arm offering the
     letter to the keepers. Sun from the left, shadow thrown right. */
  function mara(c) {
    poly(c, [[300, 640], [520, 646], [430, 622], [320, 618]],
      'rgba(70,38,16,0.30)');
    contact(c, 300, 640, 105);
    limb(c, [[292, 512], [268, 578], [252, 632]], '#17505c', 30);
    limb(c, [[330, 512], [356, 576], [382, 628]], '#1d6a72', 30);
    ell(c, 246, 636, 22, 9, '#4a2e1c');
    ell(c, 390, 634, 22, 9, '#4a2e1c');
    poly(c, [[238, 372], [356, 372], [384, 530], [222, 530]],
      grad(c, 222, 384, [[0, '#d95f43'], [0.5, '#b33a2b'], [1, '#7e261c']]));
    for (var i = 0; i < 4; i++) {
      var fx = 256 + i * 34;
      curve(c, [[fx, 396], [fx - 4 + i * 3, 462], [fx - 8 + i * 5, 524]],
        i < 2 ? 'rgba(255,205,160,0.30)' : 'rgba(60,14,8,0.32)', 6);
    }
    curve(c, [[240, 376], [228, 452], [224, 526]], 'rgba(255,214,140,0.9)', 4);
    poly(c, [[232, 462], [372, 462], [376, 486], [228, 486]], '#5a3a1e');
    rr(c, 292, 464, 26, 20, 4); c.fillStyle = '#d9a441'; c.fill();
    rr(c, 202, 502, 62, 68, 9);
    c.fillStyle = grad(c, 202, 264, [[0, '#2e7d86'], [1, '#17505c']]); c.fill();
    c.strokeStyle = '#0f3842'; c.lineWidth = 3; c.stroke();
    poly(c, [[212, 502], [228, 484], [242, 502]], '#f6ead0');
    poly(c, [[232, 502], [246, 488], [256, 502]], '#efe0bc');
    ell(c, 233, 536, 11, 11, '#d9a441');
    limb(c, [[252, 392], [214, 442], [212, 486]], '#c94a34', 26);
    hand(c, 211, 488, 11, '#e8a97e');
    limb(c, [[348, 396], [396, 472], [424, 548]], '#a93426', 26);
    curve(c, [[352, 400], [398, 474], [422, 544]], 'rgba(255,205,160,0.35)', 7);
    ell(c, 300, 318, 46, 54, '#eeb088');
    ell(c, 282, 310, 34, 46, 'rgba(255,230,190,0.55)');
    ell(c, 344, 324, 7, 11, '#e8a97e');
    c.beginPath(); c.arc(298, 306, 50, Math.PI * 0.95, Math.PI * 2.02);
    c.strokeStyle = '#3a2416'; c.lineWidth = 20; c.stroke();
    poly(c, [[254, 272], [346, 260], [350, 280], [258, 292]], '#d9a441');
    for (var b = 0; b < 5; b++)
      ell(c, 262 - b * 4, 356 + b * 26, 15 - b, 17, b % 2 ? '#4a2e1c' : '#3a2416');
    ell(c, 242, 492, 8, 12, '#b33a2b');
    ell(c, 314, 322, 4.5, 5.5, '#241408');
    curve(c, [[306, 316], [314, 312], [323, 316]], '#241408', 3);
    curve(c, [[334, 314], [341, 311], [348, 315]], '#241408', 3);
    ell(c, 340, 320, 4, 5, '#241408');
    curve(c, [[302, 306], [314, 301], [326, 305]], '#3a2416', 5);
    curve(c, [[332, 304], [341, 300], [349, 304]], '#3a2416', 5);
    curve(c, [[330, 326], [336, 340], [330, 346]], 'rgba(160,96,55,0.8)', 3);
    curve(c, [[312, 362], [326, 366], [340, 360]], '#8a4030', 4.5);
    seed = 5150;
    for (var f = 0; f < 14; f++)
      ell(c, 300 + rnd() * 42, 338 + rnd() * 16, 1.8, 1.8, 'rgba(160,90,45,0.75)');
    ell(c, 300, 344, 12, 8, 'rgba(232,130,90,0.35)');
    poly(c, [[258, 366], [344, 366], [330, 398], [272, 398]], '#17707c');
    curve(c, [[262, 374], [300, 386], [340, 374]], 'rgba(255,240,205,0.5)', 4);
    grain(c, 220, 260, 170, 280, 260, 0.08);
  }

  function coverPov(c) {
    ground(c);
    keeperAn(c);
    keeperBao(c);
    keeperCuong(c);
    bicycle(c);
    mara(c);
    bigLetter(c);
    limb(c, [[352, 478], [392, 548], [420, 590]], '#a93426', 21);
    curve(c, [[356, 482], [394, 550], [418, 586]], 'rgba(255,205,160,0.4)', 6);
    hand(c, 424, 594, 12, '#eeb088');
    pill(c, 270, 373, 'Mara Venn, 17  letter 5 of 6');
    pill(c, 492, 408, 'Keeper An  ledger');
    pill(c, 612, 380, 'Keeper Bao');
    pill(c, 812, 600, 'Keeper Cuong');
  }

  G.sceneCover = function (c, state) {
    var out = prevCover(c, state);
    coverPov(c);
    return out;
  };
  window.__v319cover = {
    maraHeightPx: 386, maraFramePct: 53.6,
    letterW: 236, letterH: 158, sealAreaPct: 5.7,
    keepers: ['An glasses+bun+ledger', 'Bao beard+cap+pointing',
              'Cuong bald+white-beard+staff'],
    panelTouched: false, tagBTouched: false
  };
})();
