/* v3.20 climax + trophy POV: the two doll frames join cover/gate.
   Mara and Keeper Ysolde haul the wet letter out of the mudcut at
   foreground scale; Mara and Mere Keeper Ilya close the ledger at
   foreground scale. One bright salt world, low sun from the left,
   long shadows to the right, hand grain, everything named.
   Panels, price tags, headlines and the top bar are never painted. */
(function () {
  var G = window.SL3;
  if (!G || !G.sceneClimax || !G.sceneTrophy) return;
  var prevClimax = G.sceneClimax, prevTrophy = G.sceneTrophy;

  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function poly(c, pts, fill) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function ell(c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832);
    c.fillStyle = fill; c.fill();
  }
  function limb(c, x1, y1, x2, y2, w, col) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  function curve(c, pts, w, col) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  function grain(c, x, y, w, h, n, seed) {
    var s = seed;
    for (var i = 0; i < n; i++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      var gx = x + (s % 1000) / 1000 * w;
      s = (s * 1103515245 + 12345) % 2147483648;
      var gy = y + (s % 1000) / 1000 * h;
      c.fillStyle = i % 3 ? 'rgba(90,55,25,0.16)' : 'rgba(255,246,220,0.20)';
      c.fillRect(gx, gy, 2, 2);
    }
  }
  function shadow(c, x, y, rx) {
    ell(c, x + rx * 0.55, y, rx, rx * 0.16, 'rgba(80,45,20,0.30)');
  }
  function pill(c, x, y, w, text, gold) {
    rr(c, x, y, w, 32, 9); c.fillStyle = '#17303e'; c.fill();
    c.strokeStyle = '#c9a24d'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f7ecd2'; c.font = 'bold 16px Georgia,serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText(text, x + 14, y + 17);
    if (gold) { c.fillStyle = '#e8b84b'; c.fillText(gold, x + 14 + c.measureText(text).width + 6, y + 17); }
  }
  /* A hand with fingers that visibly wrap what it holds. ang = finger dir. */
  function hand(c, x, y, ang, skin, s) {
    var dx = Math.cos(ang), dy = Math.sin(ang), px = -dy, py = dx, i, off;
    for (i = 0; i < 4; i++) {
      off = (i - 1.5) * 8 * s;
      var fx = x + px * off, fy = y + py * off;
      var len = (20 - Math.abs(i - 1.5) * 3) * s;
      limb(c, fx, fy, fx + dx * len, fy + dy * len, 8.5 * s, '#7a4a2c');
      limb(c, fx, fy, fx + dx * len, fy + dy * len, 6.5 * s, skin);
    }
    ell(c, x - dx * 6 * s, y - dy * 6 * s, 13 * s, 11 * s, skin, ang);
    limb(c, x - px * 10 * s, y - py * 10 * s,
      x - px * 10 * s + dx * 13 * s - px * 5 * s,
      y - py * 10 * s + dy * 13 * s - py * 5 * s, 6 * s, skin);
  }
  function fist(c, x, y, skin, s) {
    ell(c, x, y, 14 * s, 12 * s, skin, -0.4);
    c.strokeStyle = 'rgba(122,74,44,0.85)'; c.lineWidth = 2;
    for (var i = -1; i < 2; i++) {
      c.beginPath(); c.arc(x + i * 7 * s, y - 2 * s, 6 * s, 0.4, 2.6); c.stroke();
    }
  }
  /* Three different faces: young braided Mara, older silver-streaked
     Ysolde, bald white-bearded Ilya. No two share a mouth or brow. */
  function face(c, kind, cx, cy, r, look) {
    var skin = kind === 'ysolde' ? '#c98a5e' : kind === 'ilya' ? '#e3aa7d' : '#eebd94';
    ell(c, cx - r * 0.98, cy + r * 0.08, r * 0.20, r * 0.30, skin); /* ears */
    ell(c, cx + r * 0.98, cy + r * 0.08, r * 0.20, r * 0.30, skin);
    c.beginPath(); /* head with a jaw, not a circle */
    c.ellipse(cx, cy, r * 0.92, r * 1.04, 0, 0, 6.2832);
    c.fillStyle = skin; c.fill();
    c.beginPath(); c.ellipse(cx + r * 0.45, cy + r * 0.1, r * 0.55, r * 0.9, 0, -1.2, 1.2);
    c.fillStyle = 'rgba(160,95,55,0.20)'; c.fill(); /* shade, sun from left */
    c.beginPath(); c.ellipse(cx - r * 0.88, cy, r * 0.16, r * 0.8, 0, 1.9, 4.4);
    c.strokeStyle = 'rgba(255,214,150,0.9)'; c.lineWidth = 4; c.stroke();
    var ey = cy - r * 0.08, ex = r * 0.36;
    [-1, 1].forEach(function (sgn) {
      ell(c, cx + sgn * ex, ey, r * 0.17, r * 0.13, '#fff8ec');
      ell(c, cx + sgn * ex + look * r * 0.07, ey, r * 0.075, r * 0.09, '#2c1c12');
      c.beginPath(); c.moveTo(cx + sgn * ex - r * 0.18, ey - r * 0.12);
      c.quadraticCurveTo(cx + sgn * ex, ey - r * 0.22, cx + sgn * ex + r * 0.18, ey - r * 0.12);
      c.strokeStyle = '#5a3822'; c.lineWidth = 2.4; c.stroke();
    });
    c.beginPath(); /* nose */
    c.moveTo(cx + look * r * 0.05, ey + r * 0.12);
    c.quadraticCurveTo(cx + r * 0.14, cy + r * 0.38, cx - r * 0.04, cy + r * 0.46);
    c.strokeStyle = 'rgba(122,74,44,0.8)'; c.lineWidth = 2.6; c.stroke();
    if (kind === 'mara') {
      c.beginPath(); c.ellipse(cx, cy - r * 0.62, r * 0.98, r * 0.62, 0, 3.35, 6.1);
      c.fillStyle = '#3a2417'; c.fill(); /* hair cap */
      poly(c, [[cx - r * 1.0, cy - r * 0.80], [cx + r * 1.0, cy - r * 0.92],
        [cx + r * 0.96, cy - r * 0.62], [cx - r * 0.96, cy - r * 0.50]], '#d9a83c');
      for (var i = 0; i < 6; i++) /* braid over her left shoulder */
        ell(c, cx - r * 1.0 + (i % 2) * 6, cy + r * 0.22 + i * r * 0.30,
          r * 0.24, r * 0.21, i % 2 ? '#452b1a' : '#33200f');
      limb(c, cx - ex - r * 0.2, ey - r * 0.34, cx - ex + r * 0.18, ey - r * 0.24, 4.5, '#33200f');
      limb(c, cx + ex + r * 0.2, ey - r * 0.34, cx + ex - r * 0.18, ey - r * 0.24, 4.5, '#33200f');
      for (var f = 0; f < 7; f++) /* freckles */
        ell(c, cx - r * 0.45 + f * r * 0.15, cy + r * 0.34 + (f % 2) * 4, 2.2, 2.2, 'rgba(150,90,50,0.7)');
    } else if (kind === 'ysolde') {
      c.beginPath(); c.ellipse(cx, cy - r * 0.58, r * 1.02, r * 0.66, 0, 3.3, 6.15);
      c.fillStyle = '#175263'; c.fill(); /* teal headscarf */
      poly(c, [[cx - r * 1.02, cy - r * 0.4], [cx - r * 0.55, cy - r * 0.95],
        [cx - r * 0.2, cy - r * 0.5], [cx - r * 0.75, cy - r * 0.18]], '#1f6a7d');
      ell(c, cx + r * 0.82, cy - r * 0.78, r * 0.34, r * 0.30, '#175263'); /* knot */
      limb(c, cx + r * 0.9, cy - r * 0.55, cx + r * 1.12, cy + r * 0.35, 9, '#1f6a7d');
      c.beginPath(); c.ellipse(cx - r * 0.3, cy - r * 0.86, r * 0.5, r * 0.2, -0.3, 3.4, 5.6);
      c.strokeStyle = '#d8d8d2'; c.lineWidth = 5; c.stroke(); /* silver streak */
      limb(c, cx - ex - r * 0.22, ey - r * 0.30, cx - ex + r * 0.2, ey - r * 0.38, 5, '#241a14');
      limb(c, cx + ex + r * 0.22, ey - r * 0.30, cx + ex - r * 0.2, ey - r * 0.38, 5, '#241a14');
      [-1, 1].forEach(function (sgn) { /* crow's feet + cheek lines */
        limb(c, cx + sgn * r * 0.62, ey, cx + sgn * r * 0.82, ey - r * 0.1, 2, 'rgba(110,65,35,0.7)');
        limb(c, cx + sgn * r * 0.55, cy + r * 0.42, cx + sgn * r * 0.68, cy + r * 0.66, 2.2, 'rgba(110,65,35,0.6)');
      });
      ell(c, cx - r * 1.0, cy + r * 0.42, 4, 6, '#d9a83c'); /* earring */
    } else {
      ell(c, cx - r * 0.92, cy - r * 0.28, r * 0.30, r * 0.52, '#e8e4da'); /* side hair */
      ell(c, cx + r * 0.92, cy - r * 0.28, r * 0.30, r * 0.52, '#e8e4da');
      c.beginPath(); c.ellipse(cx - r * 0.25, cy - r * 0.78, r * 0.42, r * 0.2, -0.4, 3.4, 5.8);
      c.strokeStyle = 'rgba(255,240,210,0.95)'; c.lineWidth = 6; c.stroke(); /* bald shine */
      for (var w = 0; w < 3; w++) /* forehead wrinkles */
        curve(c, [[cx - r * 0.5, cy - r * (0.52 - w * 0.13)],
          [cx, cy - r * (0.60 - w * 0.13)], [cx + r * 0.5, cy - r * (0.52 - w * 0.13)]],
          2, 'rgba(140,90,55,0.55)');
      limb(c, cx - ex - r * 0.24, ey - r * 0.30, cx - ex + r * 0.22, ey - r * 0.36, 7, '#e8e4da');
      limb(c, cx + ex + r * 0.24, ey - r * 0.30, cx + ex - r * 0.22, ey - r * 0.36, 7, '#e8e4da');
      [-1, 1].forEach(function (sgn) { /* round glasses */
        c.beginPath(); c.arc(cx + sgn * ex, ey, r * 0.27, 0, 6.2832);
        c.strokeStyle = '#4a3421'; c.lineWidth = 3; c.stroke();
      });
      limb(c, cx - ex + r * 0.27, ey, cx + ex - r * 0.27, ey, 3, '#4a3421');
      c.beginPath(); /* white beard around the jaw */
      c.ellipse(cx, cy + r * 0.62, r * 0.86, r * 0.72, 0, 0.25, 2.9);
      c.fillStyle = '#ece7db'; c.fill();
      for (var b = 0; b < 5; b++)
        curve(c, [[cx - r * 0.55 + b * r * 0.27, cy + r * 0.72],
          [cx - r * 0.5 + b * r * 0.27, cy + r * 1.05],
          [cx - r * 0.58 + b * r * 0.29, cy + r * 1.28]], 3, 'rgba(170,160,140,0.8)');
    }
  }
  function mouth(c, kind, cx, cy, r) {
    if (kind === 'strain') { /* gritted teeth */
      rr(c, cx - r * 0.26, cy + r * 0.62, r * 0.52, r * 0.2, 5);
      c.fillStyle = '#fff6e6'; c.fill(); c.strokeStyle = '#7a4a2c'; c.lineWidth = 2; c.stroke();
      limb(c, cx - r * 0.26, cy + r * 0.72, cx + r * 0.26, cy + r * 0.72, 1.8, '#b08a68');
    } else if (kind === 'read') { /* open, mid-sentence */
      ell(c, cx, cy + r * 0.78, r * 0.20, r * 0.26, '#6e2f26');
      ell(c, cx, cy + r * 0.92, r * 0.13, r * 0.1, '#c46a5e');
    } else if (kind === 'relief') {
      c.beginPath(); c.arc(cx, cy + r * 0.52, r * 0.3, 0.35, 2.8);
      c.strokeStyle = '#8a4a30'; c.lineWidth = 4; c.stroke();
    } else { /* Mara climax: small open gasp */
      ell(c, cx + r * 0.05, cy + r * 0.68, r * 0.14, r * 0.18, '#7a3a2c');
    }
  }

  /* ---- CLIMAX: Ysolde hauls Mara and the wet letter out of the mud ---- */
  function climax(c) {
    /* foreground mudflat replaces the doll-scale centre; tag B and the
       name pills above y=345 stay untouched */
    var g = c.createLinearGradient(0, 345, 0, 648);
    g.addColorStop(0, '#d9b078'); g.addColorStop(0.55, '#c08d54'); g.addColorStop(1, '#96683a');
    c.fillStyle = g; c.fillRect(398, 345, 544, 303);
    for (var i = 0; i < 12; i++) /* scalloped mud bank along the top edge */
      ell(c, 420 + i * 42, 348 + (i % 3) * 5, 34, 13, i % 2 ? '#d9b078' : '#cfa66c');
    for (var e = 0; e < 10; e++) { /* feathered side edges into the flats */
      ell(c, 400, 370 + e * 30, 26, 17, 'rgba(207,166,108,0.55)');
    }
    for (var cr = 0; cr < 12; cr++) /* salt-crust cracks */
      curve(c, [[430 + cr * 42, 430 + (cr % 4) * 46], [455 + cr * 42, 442 + (cr % 4) * 46],
        [485 + cr * 42, 436 + (cr % 4) * 46]], 2, 'rgba(255,244,214,0.5)');
    ell(c, 560, 618, 190, 30, '#7d9aa8'); /* flood puddles catching sky */
    ell(c, 560, 612, 170, 24, '#a8c4cc');
    ell(c, 850, 600, 105, 22, '#8faeB8'); ell(c, 845, 595, 88, 16, '#b4ccd2');
    ell(c, 470, 520, 90, 16, 'rgba(140,170,180,0.75)');
    curve(c, [[410, 560], [600, 600], [940, 575]], 7, 'rgba(110,70,35,0.5)'); /* ruts */
    curve(c, [[410, 585], [620, 628], [940, 605]], 6, 'rgba(110,70,35,0.45)');
    for (var r2 = 0; r2 < 26; r2++) { /* reed fringe, near layer */
      var rx = 405 + r2 * 21 + (r2 % 4) * 3;
      if (rx > 460 && rx < 900 && r2 % 2) continue;
      curve(c, [[rx, 648], [rx - 6, 600], [rx + (r2 % 3 - 1) * 9, 562 - (r2 % 5) * 7]],
        3.4, r2 % 3 ? '#5d7a3a' : '#7a9448');
    }
    grain(c, 398, 345, 549, 303, 420, 3201);
    [[432, 520, 34], [458, 548, 28], [424, 562, 30]].forEach(function (sk) {
      ell(c, sk[0], sk[1], sk[2], sk[2] * 0.82, '#e8dcc0');
      poly(c, [[sk[0] - 9, sk[1] - sk[2] * 0.8], [sk[0] + 7, sk[1] - sk[2] * 0.86],
        [sk[0] + 2, sk[1] - sk[2] * 0.55]], '#c9b48c');
    });
    /* her bicycle, down in the mud behind her */
    shadow(c, 500, 632, 95);
    c.beginPath(); c.ellipse(478, 592, 62, 44, -0.25, 0, 6.2832);
    c.strokeStyle = '#33424a'; c.lineWidth = 7; c.stroke();
    for (var sp = 0; sp < 6; sp++)
      limb(c, 478, 592, 478 + Math.cos(sp * 1.05) * 58, 592 + Math.sin(sp * 1.05) * 40, 2, 'rgba(230,225,205,0.8)');
    limb(c, 478, 592, 560, 548, 6, '#2e6a72');
    limb(c, 560, 548, 596, 522, 6, '#2e6a72');
    curve(c, [[578, 512], [600, 500], [618, 516]], 6, '#33424a'); /* bars in mud */

    /* Ysolde first (farther right), leaning back against the rope */
    shadow(c, 822, 642, 88);
    poly(c, [[772, 470], [862, 462], [892, 640], [748, 640]], '#175263'); /* robe */
    poly(c, [[800, 468], [828, 466], [845, 640], [812, 640]], '#0f3d4a'); /* opaque folds */
    poly(c, [[768, 475], [788, 470], [790, 640], [758, 640]], '#1f6a7d');
    poly(c, [[845, 465], [862, 462], [892, 640], [868, 640]], '#12434f');
    limb(c, 772, 478, 706, 452, 30, '#175263'); /* hauling arms */
    limb(c, 790, 512, 722, 502, 28, '#12434f');
    poly(c, [[782, 640], [812, 640], [806, 612], [778, 616]], '#4a3421'); /* braced boots */
    poly(c, [[838, 640], [872, 640], [858, 610], [832, 614]], '#4a3421');
    ell(c, 790, 638, 26, 7, 'rgba(110,70,35,0.65)'); /* mud splash */
    ell(c, 862, 636, 24, 7, 'rgba(110,70,35,0.65)');
    limb(c, 800, 446, 836, 446, 16, '#c98a5e'); /* neck */
    face(c, 'ysolde', 818, 408, 42, -1);
    mouth(c, 'strain', 818, 408, 42);
    poly(c, [[788, 452], [850, 452], [862, 486], [776, 488]], '#1f6a7d'); /* collar */

    /* Mara, knee-deep, clutching the letter box, gripping the rope */
    shadow(c, 528, 644, 92);
    poly(c, [[478, 540], [522, 545], [512, 640], [468, 640]], '#2e6a72'); /* legs */
    poly(c, [[528, 545], [566, 540], [596, 618], [552, 632]], '#25606a');
    poly(c, [[462, 640], [516, 640], [510, 616], [466, 618]], '#4a3421'); /* boot in mud */
    poly(c, [[552, 632], [602, 618], [600, 640], [556, 644]], '#4a3421');
    ell(c, 492, 636, 34, 9, 'rgba(125,154,168,0.8)'); /* splash ring */
    poly(c, [[472, 448], [562, 440], [578, 552], [462, 556]], '#b03a2e'); /* jacket */
    poly(c, [[540, 442], [562, 440], [578, 552], [548, 554]], '#8e2c22'); /* shade side */
    poly(c, [[472, 448], [492, 446], [486, 554], [462, 556]], '#c44a3a'); /* lit side */
    limb(c, 470, 470, 452, 528, 27, '#b03a2e'); /* left arm cradling box */
    /* the wet letter box against her chest, letter sticking out */
    c.save(); c.translate(508, 500); c.rotate(-0.07);
    rr(c, -52, -34, 104, 72, 7); c.fillStyle = '#8a5a34'; c.fill();
    c.strokeStyle = '#5f3c20'; c.lineWidth = 3; c.stroke();
    rr(c, -52, -34, 104, 20, 7); c.fillStyle = '#a06a3e'; c.fill();
    poly(c, [[-38, -34], [30, -34], [26, -80], [-32, -74]], '#f3e6c8'); /* wet letter */
    limb(c, -26, -62, 16, -64, 3, 'rgba(120,90,60,0.7)');
    limb(c, -24, -50, 8, -51, 3, 'rgba(120,90,60,0.7)');
    ell(c, 34, 16, 13, 13, '#b03a2e');
    c.fillStyle = '#fff3da'; c.font = 'bold 15px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('5', 34, 17);
    c.restore();
    hand(c, 462, 532, -0.5, '#eebd94', 1.0); /* fingers under the box edge */
    limb(c, 558, 466, 636, 500, 27, '#b03a2e'); /* right arm to the rope */
    limb(c, 500, 436, 538, 436, 17, '#eebd94');
    face(c, 'mara', 518, 396, 44, 1);
    mouth(c, 'gasp', 518, 396, 44);
    poly(c, [[492, 436], [548, 436], [556, 462], [484, 462]], '#8e2c22'); /* collar */
    poly(c, [[476, 470], [542, 466], [536, 438], [482, 442]], '#f3e6c8'); /* wet letter */
    limb(c, 488, 454, 526, 452, 3, 'rgba(120,90,60,0.7)');
    ell(c, 528, 462, 7, 7, '#b03a2e');
    /* the haul rope: taut, sagging, gripped at both ends */
    curve(c, [[648, 506], [690, 492], [712, 456]], 9, '#8a6a42');
    curve(c, [[648, 506], [690, 492], [712, 456]], 4, '#c9a86a');
    curve(c, [[648, 512], [700, 522], [728, 504]], 8, '#8a6a42');
    curve(c, [[648, 512], [700, 522], [728, 504]], 3.5, '#c9a86a');
    fist(c, 648, 508, '#eebd94', 1.15); /* Mara's grip on the knot */
    ell(c, 648, 508, 9, 8, '#a8845a');
    fist(c, 710, 454, '#c98a5e', 1.1); /* Ysolde hand over hand */
    fist(c, 728, 503, '#c98a5e', 1.1);
    for (var d = 0; d < 9; d++) /* spray off the rope and boots */
      ell(c, 620 + d * 14, 540 + (d % 3) * 16, 3, 4.5, 'rgba(190,220,228,0.9)');
    poly(c, [[462, 536], [578, 532], [580, 552], [460, 556]], '#5f3c20'); /* Mara belt */
    ell(c, 520, 544, 12, 9, '#d9a83c');
    curve(c, [[752, 540], [820, 556], [890, 538]], 9, '#8a6a42'); /* Ysolde rope belt */
    pill(c, 792, 354, 150, 'Keeper Bao hauls');
    grain(c, 430, 360, 500, 280, 260, 777);
  }

  /* ---- TROPHY: Ilya reads the final page aloud, Mara holds the cup ---- */
  function trophy(c) {
    var g = c.createLinearGradient(0, 350, 0, 648);
    g.addColorStop(0, '#e2c08a'); g.addColorStop(0.6, '#cfa66c'); g.addColorStop(1, '#a87c48');
    c.fillStyle = g; c.fillRect(395, 350, 483, 298);
    for (var i = 0; i < 11; i++)
      ell(c, 415 + i * 43, 352 + (i % 3) * 5, 34, 13, i % 2 ? '#e2c08a' : '#d9b078');
    for (var e2 = 0; e2 < 10; e2++) {
      ell(c, 397, 375 + e2 * 29, 26, 17, 'rgba(217,176,120,0.55)');
    }
    for (var cr2 = 0; cr2 < 10; cr2++)
      curve(c, [[425 + cr2 * 42, 500 + (cr2 % 3) * 44], [450 + cr2 * 42, 512 + (cr2 % 3) * 44],
        [480 + cr2 * 42, 506 + (cr2 % 3) * 44]], 2, 'rgba(255,244,214,0.5)');
    /* keeper house lower wall redrawn behind the figures */
    c.fillStyle = '#f0e2c4'; c.fillRect(578, 352, 172, 128);
    c.fillStyle = '#e0cda4'; c.fillRect(700, 352, 50, 128);
    poly(c, [[640, 480], [640, 408], [664, 388], [688, 408], [688, 480]], '#6a4526');
    ell(c, 680, 440, 4, 4, '#d9a83c');
    rr(c, 596, 388, 34, 42, 4); c.fillStyle = '#f7d98a'; c.fill();
    c.strokeStyle = '#6a4526'; c.lineWidth = 3; c.stroke();
    limb(c, 613, 388, 613, 430, 3, '#6a4526'); limb(c, 596, 409, 630, 409, 3, '#6a4526');
    curve(c, [[400, 600], [640, 632], [945, 598]], 8, 'rgba(255,248,228,0.55)'); /* salt path */
    for (var r2 = 0; r2 < 20; r2++) {
      var rx = 836 + (r2 % 5) * 9;
      curve(c, [[rx, 648], [rx - 5, 596], [rx + (r2 % 3 - 1) * 10, 548 - (r2 % 4) * 12]],
        3.4, r2 % 3 ? '#5d7a3a' : '#7a9448');
    }
    grain(c, 395, 350, 483, 298, 400, 4207);
    [[430, 545, 36], [462, 578, 30], [420, 592, 32]].forEach(function (sk) {
      ell(c, sk[0], sk[1], sk[2], sk[2] * 0.82, '#e8dcc0');
      poly(c, [[sk[0] - 9, sk[1] - sk[2] * 0.8], [sk[0] + 7, sk[1] - sk[2] * 0.86],
        [sk[0] + 2, sk[1] - sk[2] * 0.55]], '#c9b48c');
      curve(c, [[sk[0] - sk[2] * 0.6, sk[1] - 4], [sk[0], sk[1] + 6],
        [sk[0] + sk[2] * 0.6, sk[1] - 4]], 2.5, 'rgba(150,120,80,0.7)');
    });
    for (var st = 0; st < 7; st++) /* house base stones */
      ell(c, 590 + st * 24, 486, 13, 8, st % 2 ? '#c9b48c' : '#b89a6c');

    c.save(); c.translate(-34, 0); /* Ilya clear of the wider final panel */
    shadow(c, 806, 644, 92);
    poly(c, [[748, 462], [856, 462], [884, 642], [722, 642]], '#175263');
    poly(c, [[788, 462], [818, 462], [830, 642], [796, 642]], '#0f3d4a'); /* opaque folds */
    poly(c, [[748, 466], [770, 464], [762, 642], [734, 642]], '#1f6a7d');
    poly(c, [[842, 464], [856, 462], [884, 642], [860, 642]], '#12434f');
    poly(c, [[752, 642], [788, 642], [782, 616], [756, 618]], '#4a3421');
    poly(c, [[822, 642], [858, 642], [850, 616], [826, 618]], '#4a3421');
    limb(c, 756, 486, 706, 540, 29, '#175263'); /* arms to the ledger */
    limb(c, 852, 486, 892, 536, 29, '#12434f');
    /* open ledger: two named pages, both hands on its edges */
    poly(c, [[700, 512], [798, 496], [798, 592], [700, 606]], '#f7ecd2');
    poly(c, [[798, 496], [896, 512], [896, 606], [798, 592]], '#efe0bc');
    c.strokeStyle = '#8a6a42'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(700, 512); c.lineTo(798, 496); c.lineTo(896, 512);
    c.lineTo(896, 606); c.lineTo(798, 592); c.lineTo(700, 606); c.closePath(); c.stroke();
    limb(c, 798, 496, 798, 592, 3, '#b08a5a');
    c.fillStyle = '#5a4028'; c.font = 'bold 17px Georgia,serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('THE SALT', 738, 528); c.fillText('LEDGER', 738, 550);
    c.font = 'italic 14px Georgia,serif'; c.fillText('final page', 738, 574);
    for (var ln = 0; ln < 4; ln++)
      limb(c, 814, 528 + ln * 18, 880 - (ln % 2) * 22, 532 + ln * 18, 3, 'rgba(110,80,50,0.75)');
    ell(c, 864, 584, 14, 14, '#b03a2e');
    c.fillStyle = '#fff3da'; c.font = 'bold 14px Georgia,serif';
    c.textAlign = 'center'; c.fillText('6', 864, 585);
    hand(c, 704, 552, 0.15, '#e3aa7d', 1.05); /* fingers over left page edge */
    hand(c, 892, 550, 3.0, '#e3aa7d', 1.05); /* fingers over right page edge */
    face(c, 'ilya', 802, 396, 44, -1);
    mouth(c, 'read', 802, 396, 44);
    poly(c, [[776, 452], [830, 452], [846, 484], [760, 484]], '#1f6a7d'); /* collar */
    c.restore();

    /* Mara, big, offering the salt cup she won */
    shadow(c, 512, 644, 88);
    poly(c, [[466, 542], [508, 546], [500, 640], [458, 640]], '#2e6a72');
    poly(c, [[512, 546], [550, 542], [574, 636], [532, 640]], '#25606a');
    poly(c, [[452, 640], [504, 640], [498, 616], [458, 618]], '#4a3421');
    poly(c, [[530, 640], [580, 636], [576, 616], [534, 618]], '#4a3421');
    poly(c, [[460, 450], [552, 442], [566, 552], [452, 556]], '#b03a2e');
    poly(c, [[528, 444], [552, 442], [566, 552], [538, 554]], '#8e2c22');
    poly(c, [[460, 450], [482, 448], [476, 554], [452, 556]], '#c44a3a');
    limb(c, 462, 474, 440, 536, 27, '#b03a2e'); /* left arm down, relaxed */
    hand(c, 438, 544, 1.35, '#eebd94', 1.0);
    limb(c, 550, 468, 632, 492, 27, '#b03a2e'); /* right arm offering */
    /* the salt cup in her hand: bowl, stem, heaped salt, sparkle */
    poly(c, [[622, 452], [672, 452], [660, 486], [634, 486]], '#d9a83c');
    poly(c, [[622, 452], [640, 452], [640, 486], [634, 486]], '#f0c85e');
    limb(c, 647, 486, 647, 502, 7, '#b8862e');
    ell(c, 647, 506, 20, 6, '#b8862e');
    ell(c, 647, 450, 24, 9, '#fffaf0'); /* heaped white salt */
    ell(c, 640, 444, 13, 7, '#ffffff');
    for (var s2 = 0; s2 < 6; s2++)
      ell(c, 618 + s2 * 12, 428 - (s2 % 3) * 9, 2.6, 2.6, 'rgba(255,246,200,0.95)');
    hand(c, 640, 500, -1.2, '#eebd94', 1.05); /* fingers curled round the stem */
    limb(c, 488, 440, 526, 440, 17, '#eebd94');
    face(c, 'mara', 506, 400, 44, 1);
    mouth(c, 'relief', 506, 400, 44);
    poly(c, [[480, 440], [536, 440], [544, 464], [472, 464]], '#8e2c22');
    poly(c, [[452, 538], [566, 534], [568, 554], [450, 558]], '#5f3c20'); /* Mara belt */
    ell(c, 508, 546, 12, 9, '#d9a83c');
    limb(c, 468, 458, 548, 536, 10, '#8a5a34'); /* satchel strap */
    pill(c, 338, 394, 246, 'Mara Venn, 17', '6 of 6 delivered');
    grain(c, 410, 365, 460, 275, 260, 991);
  }

  G.sceneClimax = function (c) { prevClimax(c); climax(c); };
  G.sceneTrophy = function (c) { prevTrophy(c); trophy(c); };
})();
