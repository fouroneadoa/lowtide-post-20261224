/* v3.21 people: every figure in all four frames is fully opaque
   (alpha = 1 on every torso, sleeve, fold and leg) with a body that
   has shoulders, a waist and sleeve volume - no flat trapezoids, no
   translucent cloth, no angry brows. Cover keepers An, Bao and Cuong
   stand with whole legs and shoes above the headline band (shoe
   soles end at y=640, band top y=648). Runs after the v3.21 ground
   layer. Panels, price tags, headlines, top bar: never painted. */
(function () {
  var G = window.SL3;
  if (!G || !G.sceneCover || !G.sceneClimax || !G.sceneGate || !G.sceneTrophy) return;
  var prev = { cover: G.sceneCover, climax: G.sceneClimax,
    gate: G.sceneGate, trophy: G.sceneTrophy };
  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function poly(c, pts, fill) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function ell(c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); c.fillStyle = fill; c.fill();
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
  function speck(c, x, y, w, h, n, seed, dark, light) {
    var s = seed;
    for (var i = 0; i < n; i++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      var gx = x + (s % 1000) / 1000 * w;
      s = (s * 1103515245 + 12345) % 2147483648;
      c.fillStyle = i % 3 ? dark : light;
      c.fillRect(gx, y + (s % 1000) / 1000 * h, 2.2, 2.2);
    }
  }
  function hand(c, x, y, ang, skin, s) {
    var dx = Math.cos(ang), dy = Math.sin(ang), px = -dy, py = dx, i, off;
    for (i = 0; i < 4; i++) {
      off = (i - 1.5) * 8.5 * s;
      var fx = x + px * off, fy = y + py * off;
      var len = (22 - Math.abs(i - 1.5) * 3.5) * s;
      limb(c, fx, fy, fx + dx * len, fy + dy * len, 9 * s, '#7a4a2c');
      limb(c, fx, fy, fx + dx * len, fy + dy * len, 7 * s, skin);
      ell(c, fx + dx * len, fy + dy * len, 3.4 * s, 3.4 * s, skin);
    }
    ell(c, x - dx * 7 * s, y - dy * 7 * s, 14 * s, 12 * s, skin, ang); limb(c, x - px * 11 * s, y - py * 11 * s,
      x - px * 11 * s + dx * 15 * s - px * 5 * s,
      y - py * 11 * s + dy * 15 * s - py * 5 * s, 6.5 * s, skin);
  }
  function fist(c, x, y, skin, s) {
    ell(c, x, y, 14 * s, 12 * s, skin, -0.4); c.strokeStyle = '#7a4a2c'; c.lineWidth = 2;
    for (var i = -1; i < 2; i++) {
      c.beginPath(); c.arc(x + i * 7 * s, y - 2 * s, 6 * s, 0.4, 2.6); c.stroke();
    }
  }
  /* Opaque body with volume: rounded shoulders, pinched waist, flared
     hem; lit left panel, dark right side, opaque fold wedges, solid
     rim light on the sun side. col = [base, lit, shade, fold] */
  function body(c, cx, top, sw, ww, hw, hem, col, seed) {
    var waistY = top + (hem - top) * 0.52; c.beginPath();
    c.moveTo(cx - sw * 0.42, top); c.quadraticCurveTo(cx - sw * 0.58, top + 6, cx - sw * 0.55, top + 34);
    c.quadraticCurveTo(cx - ww * 0.56, waistY, cx - hw * 0.54, hem - 14);
    c.quadraticCurveTo(cx - hw * 0.52, hem, cx - hw * 0.34, hem); c.lineTo(cx + hw * 0.34, hem);
    c.quadraticCurveTo(cx + hw * 0.52, hem, cx + hw * 0.54, hem - 14);
    c.quadraticCurveTo(cx + ww * 0.56, waistY, cx + sw * 0.55, top + 34);
    c.quadraticCurveTo(cx + sw * 0.58, top + 6, cx + sw * 0.42, top);
    c.quadraticCurveTo(cx, top - 12, cx - sw * 0.42, top); c.closePath(); c.fillStyle = col[0]; c.fill();
    c.save(); c.clip(); poly(c, [[cx - sw * 0.6, top - 14], [cx - sw * 0.08, top - 14],
      [cx - ww * 0.16, hem + 4], [cx - hw * 0.6, hem + 4]], col[1]); /* lit */
    poly(c, [[cx + sw * 0.18, top - 14], [cx + sw * 0.62, top - 14],
      [cx + hw * 0.62, hem + 4], [cx + ww * 0.2, hem + 4]], col[2]); /* shade */
    var fx = [-0.34, -0.05, 0.26];
    for (var i = 0; i < 3; i++) /* opaque cloth folds */
      poly(c, [[cx + fx[i] * sw, top + 26], [cx + fx[i] * sw + 13, top + 30],
        [cx + fx[i] * hw + 16, hem], [cx + fx[i] * hw - 4, hem]],
        i === 1 ? col[1] : col[3]);
    poly(c, [[cx - hw * 0.56, hem - 16], [cx + hw * 0.56, hem - 16],
      [cx + hw * 0.56, hem], [cx - hw * 0.56, hem]], col[2]); /* hem band */
    speck(c, cx - hw * 0.55, top, hw * 1.1, hem - top, 90, seed, col[2], col[1]); c.restore();
    curve(c, [[cx - sw * 0.55, top + 30], [cx - ww * 0.6, waistY],
      [cx - hw * 0.53, hem - 12]], 5, '#ffd696'); /* rim, sun from left */
    ell(c, cx - sw * 0.46, top + 16, sw * 0.17, 17, col[1]); /* shoulder caps */
    ell(c, cx + sw * 0.46, top + 16, sw * 0.17, 17, col[2]);
  }
  /* Sleeve with volume: fat upper arm, shaded underside, cuff band */
  function sleeve(c, x1, y1, x2, y2, w, col, cuff) {
    limb(c, x1, y1 + w * 0.22, x2, y2 + w * 0.22, w * 0.92, col[2]); limb(c, x1, y1, x2, y2, w, col[0]);
    limb(c, x1, y1 - w * 0.26, x2, y2 - w * 0.26, w * 0.42, col[1]);
    var mx = x1 + (x2 - x1) * 0.82, my = y1 + (y2 - y1) * 0.82;
    limb(c, mx, my, x2, y2, w * 1.04, cuff || col[2]);
    curve(c, [[x1, y1 - w * 0.4], [(x1 + x2) / 2, (y1 + y2) / 2 - w * 0.52],
      [x2, y2 - w * 0.4]], 3.5, '#ffd696');
  }
  /* Whole legs + shoes; soleY is the measured bottom of the shoe */
  function legs(c, cx, hipY, soleY, trouser, shoe, spread) {
    ell(c, cx + 18, soleY + 3, spread + 34, 8, 'rgba(80,45,20,0.32)');
    [-1, 1].forEach(function (sgn) {
      var hx = cx + sgn * spread * 0.55, ax = cx + sgn * spread;
      poly(c, [[hx - 17, hipY], [hx + 17, hipY], [ax + 13, soleY - 16],
        [ax - 13, soleY - 16]], trouser);
      poly(c, [[hx + 4, hipY], [hx + 17, hipY], [ax + 13, soleY - 16],
        [ax + 2, soleY - 16]], '#1d4a52'); /* shaded outer leg */
      poly(c, [[ax - 15, soleY], [ax + 24, soleY], [ax + 18, soleY - 15],
        [ax - 10, soleY - 17]], shoe); /* shoe with toe */
      limb(c, ax - 14, soleY - 2, ax + 23, soleY - 2, 3.5, '#d9b078'); /* sole */
      ell(c, ax + 2, soleY - 13, 9, 5, '#6a4526');
    });
  }
  /* Head redrawn opaque with gentle level brows (no angry slant) */
  function head(c, kind, cx, cy, r, look, mouthKind) {
    var skin = kind === 'ysolde' ? '#c98a5e' : kind === 'ilya' ? '#e3aa7d' : '#eebd94';
    var shade = kind === 'ysolde' ? '#b57a4e' : '#d69a68';
    ell(c, cx - r * 0.96, cy + r * 0.1, r * 0.2, r * 0.3, skin);
    ell(c, cx + r * 0.96, cy + r * 0.1, r * 0.2, r * 0.3, shade);
    c.beginPath(); c.ellipse(cx, cy, r * 0.92, r * 1.05, 0, 0, 6.2832); c.fillStyle = skin; c.fill();
    c.beginPath(); c.ellipse(cx + r * 0.52, cy + r * 0.12, r * 0.44, r * 0.88, 0, -1.15, 1.15);
    c.fillStyle = shade; c.fill(); /* solid side shade, sun from left */
    c.beginPath(); c.ellipse(cx - r * 0.9, cy, r * 0.15, r * 0.78, 0, 1.95, 4.35);
    c.strokeStyle = '#ffd696'; c.lineWidth = 4; c.stroke(); var ey = cy - r * 0.06, ex = r * 0.36;
    [-1, 1].forEach(function (sgn) {
      ell(c, cx + sgn * ex, ey, r * 0.17, r * 0.13, '#fff8ec');
      ell(c, cx + sgn * ex + look * r * 0.07, ey, r * 0.075, r * 0.09, '#2c1c12');
      curve(c, [[cx + sgn * ex - r * 0.19, ey - r * 0.3],
        [cx + sgn * ex, ey - r * 0.4],
        [cx + sgn * ex + r * 0.19, ey - r * 0.3]], 4.2,
        kind === 'ilya' ? '#e8e4da' : '#4a2e1a'); /* soft level brow */
    }); curve(c, [[cx + look * r * 0.05, ey + r * 0.14], [cx + r * 0.15, cy + r * 0.38],
      [cx - r * 0.03, cy + r * 0.47]], 2.6, '#9a6238');
    ell(c, cx - r * 0.52, cy + r * 0.42, r * 0.17, r * 0.11, '#e8a878'); /* cheek */
    if (mouthKind === 'strain') {
      rr(c, cx - r * 0.25, cy + r * 0.62, r * 0.5, r * 0.19, 5);
      c.fillStyle = '#fff6e6'; c.fill(); c.strokeStyle = '#7a4a2c'; c.lineWidth = 2; c.stroke();
      limb(c, cx - r * 0.25, cy + r * 0.71, cx + r * 0.25, cy + r * 0.71, 1.8, '#b08a68');
    } else if (mouthKind === 'read' && kind !== 'ilya') {
      ell(c, cx, cy + r * 0.8, r * 0.19, r * 0.25, '#6e2f26');
      ell(c, cx, cy + r * 0.93, r * 0.12, r * 0.1, '#c46a5e');
    } else if (mouthKind === 'relief') {
      c.beginPath(); c.arc(cx, cy + r * 0.5, r * 0.3, 0.35, 2.8);
      c.strokeStyle = '#8a4a30'; c.lineWidth = 4; c.stroke();
    } else {
      ell(c, cx + r * 0.05, cy + r * 0.68, r * 0.14, r * 0.18, '#7a3a2c');
    }
    if (kind === 'mara') {
      c.beginPath(); c.ellipse(cx, cy - r * 0.64, r * 0.99, r * 0.62, 0, 3.35, 6.1);
      c.fillStyle = '#3a2417'; c.fill();
      poly(c, [[cx - r, cy - r * 0.82], [cx + r, cy - r * 0.94],
        [cx + r * 0.96, cy - r * 0.62], [cx - r * 0.96, cy - r * 0.5]], '#d9a83c');
      for (var i = 0; i < 6; i++)
        ell(c, cx - r * 1.02 + (i % 2) * 6, cy + r * 0.2 + i * r * 0.3,
          r * 0.24, r * 0.21, i % 2 ? '#452b1a' : '#33200f');
      for (var f = 0; f < 7; f++)
        ell(c, cx - r * 0.45 + f * r * 0.15, cy + r * 0.34 + (f % 2) * 4, 2.2, 2.2, '#b57a4e');
    } else if (kind === 'ysolde') {
      c.beginPath(); c.ellipse(cx, cy - r * 0.6, r * 1.03, r * 0.66, 0, 3.3, 6.15);
      c.fillStyle = '#175263'; c.fill();
      poly(c, [[cx - r * 1.02, cy - r * 0.42], [cx - r * 0.55, cy - r * 0.97],
        [cx - r * 0.2, cy - r * 0.52], [cx - r * 0.75, cy - r * 0.2]], '#1f6a7d');
      ell(c, cx + r * 0.84, cy - r * 0.8, r * 0.34, r * 0.3, '#175263');
      limb(c, cx + r * 0.92, cy - r * 0.55, cx + r * 1.14, cy + r * 0.38, 10, '#1f6a7d');
      curve(c, [[cx - r * 0.75, cy - r * 0.92], [cx - r * 0.3, cy - r * 1.08],
        [cx + r * 0.1, cy - r * 0.95]], 5, '#d8d8d2');
      ell(c, cx - r * 1.0, cy + r * 0.44, 4, 6, '#d9a83c');
    } else {
      ell(c, cx - r * 0.92, cy - r * 0.3, r * 0.3, r * 0.52, '#e8e4da');
      ell(c, cx + r * 0.92, cy - r * 0.3, r * 0.3, r * 0.52, '#e8e4da');
      curve(c, [[cx - r * 0.55, cy - r * 0.82], [cx - r * 0.2, cy - r * 0.98],
        [cx + r * 0.15, cy - r * 0.85]], 6, '#fff0d2');
      [-1, 1].forEach(function (sgn) {
        c.beginPath(); c.arc(cx + sgn * ex, ey, r * 0.27, 0, 6.2832);
        c.strokeStyle = '#4a3421'; c.lineWidth = 3; c.stroke();
      });
      limb(c, cx - ex + r * 0.27, ey, cx + ex - r * 0.27, ey, 3, '#4a3421');
      c.beginPath(); c.ellipse(cx, cy + r * 0.64, r * 0.86, r * 0.72, 0, 0.25, 2.9);
      c.fillStyle = '#ece7db'; c.fill();
      for (var b = 0; b < 5; b++)
        curve(c, [[cx - r * 0.55 + b * r * 0.27, cy + r * 0.74],
          [cx - r * 0.5 + b * r * 0.27, cy + r * 1.06],
          [cx - r * 0.58 + b * r * 0.29, cy + r * 1.28]], 3, '#b8ac96');
      ell(c, cx, cy + r * 0.8, r * 0.17, r * 0.22, '#6e2f26'); /* mouth in beard */
    }
  }
  /* soften brows on a head we keep: skin patch + level arcs */
  function softBrows(c, cx, cy, skin, col) {
    ell(c, cx, cy, 34, 11, skin); curve(c, [[cx - 30, cy + 2], [cx - 16, cy - 5], [cx - 3, cy + 1]], 4, col);
    curve(c, [[cx + 3, cy + 1], [cx + 16, cy - 5], [cx + 30, cy + 2]], 4, col);
  }
  function pill(c, x, y, w, text) {
    rr(c, x, y, w, 32, 9); c.fillStyle = '#17303e'; c.fill();
    c.strokeStyle = '#c9a24d'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f7ecd2'; c.font = 'bold 16px Georgia,serif';
    c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(text, x + 14, y + 17);
  }
  var RED = ['#b03a2e', '#c8503f', '#8e2c22', '#9c3327'];
  var TEAL = ['#175263', '#1f6a7d', '#0f3d4a', '#12434f'];
  var TEAL2 = ['#1c4a56', '#25606a', '#12333d', '#16404a'];
  var PURPLE = ['#5e2f8c', '#7d47ad', '#4a2170', '#552a80'];
  /* ---- COVER: Mara opaque; keepers whole above the headline ---- */
  function cover(c) {
    /* Mara: curved jacket, sleeve volume, nothing shows through */
    body(c, 308, 404, 148, 112, 152, 540, RED, 32111);
    poly(c, [[278, 404], [338, 404], [330, 434], [286, 434]], '#8e2c22'); /* collar */
    poly(c, [[238, 512], [380, 506], [384, 532], [234, 538]], '#5f3c20'); /* belt */
    ell(c, 310, 521, 13, 10, '#d9a83c');
    for (var i = 0; i < 3; i++) ell(c, 312, 452 + i * 24, 5, 5, '#f0c85e');
    for (var b2 = 0; b2 < 5; b2++) /* braid over her shoulder */
      ell(c, 248 + (b2 % 2) * 7, 420 + b2 * 22, 13, 11, b2 % 2 ? '#452b1a' : '#33200f');
    sleeve(c, 252, 440, 302, 484, 34, RED, '#8e2c22');   /* arm to the grip */
    hand(c, 298, 490, 0.5, '#eebd94', 0.9);
    sleeve(c, 356, 442, 406, 508, 32, RED, '#8e2c22');   /* arm to the letter */
    hand(c, 402, 516, 0.12, '#eebd94', 1.0);            /* fingers on its edge */
    /* keepers An / Bao / Cuong: torso, waist, legs, whole shoes */
    poly(c, [[816, 594], [948, 594], [948, 648], [816, 648]], '#d9b078');
    speck(c, 816, 594, 132, 54, 70, 32115, '#b98d54', '#f4e3ba');
    var keepers = [
      { cx: 698, col: TEAL, skin: '#e3aa7d', browY: 466 },
      { cx: 788, col: TEAL2, skin: '#c98a5e', browY: 466 },
      { cx: 888, col: PURPLE, skin: '#eebd94', browY: 466 }
    ];
    keepers.forEach(function (k, idx) {
      legs(c, k.cx, 592, 640, '#2e4a52', '#3a2818', 26); /* soles y=640 */
      body(c, k.cx, 522, 86, 70, 94, 598, k.col, 32120 + idx);
      sleeve(c, k.cx - 38, 542, k.cx - 48, 590, 22, k.col);
      sleeve(c, k.cx + 38, 542, k.cx + 48, 590, 22, k.col);
      hand(c, k.cx - 48, 596, 1.45, k.skin, 0.8);
      hand(c, k.cx + 48, 596, 1.7, k.skin, 0.8);
      poly(c, [[k.cx - 13, 522], [k.cx + 13, 522], [k.cx + 8, 540],
        [k.cx - 8, 540]], '#c9a24d'); /* collar clasp */
    }); pill(c, 824, 578, 132, 'Keeper Cuong'); /* above his shoes, feet clear */
  }
  /* ---- CLIMAX: Mara + Ysolde opaque, soft brows, rope gripped ---- */
  function climax(c) {
    /* small caravan figures, opaque too */
    body(c, 212, 458, 44, 36, 50, 506, TEAL, 32131); sleeve(c, 192, 466, 176, 498, 17, TEAL);
    body(c, 322, 430, 42, 34, 48, 482, PURPLE, 32132); sleeve(c, 340, 438, 356, 468, 16, PURPLE);
    /* Ysolde leaning back on the rope */
    legs(c, 820, 606, 640, '#12434f', '#4a3421', 34); body(c, 820, 452, 116, 92, 148, 622, TEAL, 32133);
    curve(c, [[756, 540], [820, 558], [888, 538]], 10, '#8a6a42'); /* rope belt */
    sleeve(c, 776, 476, 712, 454, 36, TEAL); sleeve(c, 792, 514, 730, 503, 33, TEAL2);
    limb(c, 802, 438, 834, 438, 17, '#c98a5e'); head(c, 'ysolde', 818, 408, 42, -1, 'strain');
    poly(c, [[788, 450], [850, 450], [862, 484], [776, 486]], '#1f6a7d');
    /* Mara knee-deep, clutching the wet letter box */
    legs(c, 522, 540, 640, '#2e6a72', '#4a3421', 38);
    ell(c, 492, 638, 36, 9, '#7d9aa8'); ell(c, 580, 636, 30, 8, '#8fb4bc');
    body(c, 520, 438, 118, 94, 124, 556, RED, 32134);
    poly(c, [[458, 534], [582, 530], [584, 554], [456, 558]], '#5f3c20'); ell(c, 520, 543, 12, 9, '#d9a83c');
    sleeve(c, 472, 466, 452, 526, 34, RED, '#8e2c22'); sleeve(c, 562, 462, 638, 500, 34, RED, '#8e2c22');
    /* wet letter box back on her chest, opaque */
    c.save(); c.translate(508, 500); c.rotate(-0.07);
    poly(c, [[-36, -34], [28, -34], [24, -78], [-30, -72]], '#f3e6c8');
    limb(c, -24, -60, 14, -62, 3, '#8a6a42'); limb(c, -22, -48, 6, -49, 3, '#8a6a42');
    rr(c, -52, -34, 104, 72, 7); c.fillStyle = '#8a5a34'; c.fill();
    c.strokeStyle = '#5f3c20'; c.lineWidth = 3; c.stroke();
    rr(c, -52, -34, 104, 20, 7); c.fillStyle = '#a06a3e'; c.fill(); ell(c, 34, 16, 13, 13, '#b03a2e');
    c.fillStyle = '#fff3da'; c.font = 'bold 15px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('5', 34, 17); c.restore();
    hand(c, 460, 534, -0.5, '#eebd94', 1.0); limb(c, 502, 434, 536, 434, 17, '#eebd94');
    head(c, 'mara', 518, 396, 44, 1, 'gasp');
    poly(c, [[490, 434], [548, 434], [556, 460], [482, 460]], '#8e2c22');
    /* haul rope over the new sleeves, fists on it */
    curve(c, [[648, 506], [690, 492], [712, 456]], 9, '#8a6a42');
    curve(c, [[648, 506], [690, 492], [712, 456]], 4, '#c9a86a');
    curve(c, [[648, 512], [700, 522], [728, 504]], 8, '#8a6a42');
    curve(c, [[648, 512], [700, 522], [728, 504]], 3.5, '#c9a86a');
    fist(c, 648, 508, '#eebd94', 1.15); ell(c, 648, 508, 9, 8, '#a8845a');
    fist(c, 710, 454, '#c98a5e', 1.1); fist(c, 728, 503, '#c98a5e', 1.1);
    poly(c, [[850, 316], [946, 316], [946, 352], [850, 352]], '#dcb87e'); speck(c, 850, 316, 96, 36, 40, 32116, '#b98d54', '#f4e3ba'); pill(c, 655, 314, 198, 'Keeper Ysolde haul-out!'); pill(c, 792, 354, 150, 'Keeper Bao hauls');
  }
  /* ---- GATE: Anselma's robe with waist + sleeve volume ---- */
  function gate(c) {
    /* queue figures bottom-left, opaque */
    body(c, 472, 284, 176, 132, 238, 612, PURPLE, 32144);
    poly(c, [[404, 290], [454, 290], [582, 432], [540, 464]], '#c9a24d'); /* sash */
    poly(c, [[404, 290], [428, 290], [552, 448], [540, 464]], '#e0bc66');
    poly(c, [[454, 290], [468, 298], [582, 432], [566, 444]], '#a8842e');
    c.beginPath(); c.ellipse(472, 290, 54, 20, 0, 0.15, 3.0); c.fillStyle = '#175263'; c.fill(); /* collar */
    sleeve(c, 536, 318, 640, 424, 46, PURPLE, '#c9a24d'); /* stamping arm */
    sleeve(c, 406, 330, 420, 540, 42, PURPLE);            /* letter arm */
    /* letter back on top, opaque, clear of tag B */
    c.save(); rr(c, 428, 392, 216, 152, 8); c.fillStyle = '#f7ecd2'; c.fill();
    c.strokeStyle = '#8a6a42'; c.lineWidth = 3; c.stroke(); c.clip();
    poly(c, [[428, 544], [428, 470], [500, 520]], '#e3d0a4');
    c.fillStyle = '#5a4028'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = 'bold 37px Georgia,serif'; c.fillText('LETTER', 452, 428);
    c.font = 'bold 30px Georgia,serif'; c.fillText('SALTGATE', 452, 466);
    c.font = 'italic 21px Georgia,serif'; c.fillText('for the keeper', 452, 498);
    limb(c, 452, 522, 560, 522, 2.5, '#8a6a42'); ell(c, 606, 506, 23, 23, '#c44a3a');
    c.fillStyle = '#fff3da'; c.font = 'bold 22px Georgia,serif';
    c.textAlign = 'center'; c.fillText('2', 606, 508); c.restore();
    ell(c, 642, 442, 27, 27, '#b03a2e'); ell(c, 642, 442, 21, 21, '#c44a3a');
    c.fillStyle = '#fff3da'; c.font = 'bold 15px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PAID', 642, 443);
    poly(c, [[630, 416], [654, 416], [648, 392], [636, 392]], '#5f3c20'); ell(c, 642, 388, 13, 11, '#8a5a34');
    hand(c, 640, 396, 1.25, '#e3aa7d', 0.95); hand(c, 440, 552, -0.35, '#e3aa7d', 1.0);
    /* price tag B back on top, text unchanged */
    rr(c, 450, 532, 202, 78, 12); c.fillStyle = '#a52a24'; c.fill();
    c.strokeStyle = '#f7ecd2'; c.lineWidth = 2.5; c.stroke(); ell(c, 486, 571, 24, 24, '#f7ecd2');
    c.fillStyle = '#a52a24'; c.font = 'bold 26px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('B', 486, 573);
    c.fillStyle = '#fff3da'; c.font = 'bold 31px Georgia,serif'; c.textAlign = 'left';
    c.fillText('+150 -60', 522, 561); c.font = '16px Georgia,serif'; c.fillText('slip the mud-cut', 522, 591);
  }
  /* ---- TROPHY: Mara + Ilya opaque, ledger and cup held ---- */
  function trophy(c) {
    /* Ilya */
    legs(c, 768, 606, 640, '#12434f', '#4a3421', 34); body(c, 768, 452, 122, 96, 156, 622, TEAL, 32152);
    sleeve(c, 716, 482, 676, 540, 36, TEAL); sleeve(c, 820, 482, 856, 536, 36, TEAL2);
    /* open ledger, both hands on its edges */
    poly(c, [[666, 512], [764, 496], [764, 592], [666, 606]], '#f7ecd2');
    poly(c, [[764, 496], [862, 512], [862, 606], [764, 592]], '#efe0bc');
    c.strokeStyle = '#8a6a42'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(666, 512); c.lineTo(764, 496); c.lineTo(862, 512);
    c.lineTo(862, 606); c.lineTo(764, 592); c.lineTo(666, 606); c.closePath(); c.stroke();
    limb(c, 764, 496, 764, 592, 3, '#b08a5a'); c.fillStyle = '#5a4028'; c.font = 'bold 17px Georgia,serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('THE SALT', 704, 528); c.fillText('LEDGER', 704, 550);
    c.font = 'italic 14px Georgia,serif'; c.fillText('final page', 704, 574);
    for (var ln = 0; ln < 4; ln++)
      limb(c, 780, 528 + ln * 18, 846 - (ln % 2) * 22, 532 + ln * 18, 3, '#8a6a42');
    ell(c, 830, 584, 14, 14, '#b03a2e'); c.fillStyle = '#fff3da'; c.font = 'bold 14px Georgia,serif';
    c.textAlign = 'center'; c.fillText('6', 830, 585); hand(c, 670, 552, 0.15, '#e3aa7d', 1.05);
    hand(c, 858, 550, 3.0, '#e3aa7d', 1.05); head(c, 'ilya', 768, 396, 44, -1, 'read');
    poly(c, [[742, 450], [796, 450], [812, 482], [726, 482]], '#1f6a7d'); /* Mara offering the salt cup */
    legs(c, 512, 542, 640, '#2e6a72', '#4a3421', 36); body(c, 508, 440, 116, 92, 122, 556, RED, 32153);
    limb(c, 462, 456, 548, 536, 11, '#8a5a34'); /* satchel strap */
    poly(c, [[450, 536], [568, 532], [570, 554], [448, 558]], '#5f3c20'); ell(c, 508, 545, 12, 9, '#d9a83c');
    sleeve(c, 460, 470, 440, 534, 34, RED, '#8e2c22'); hand(c, 438, 544, 1.35, '#eebd94', 1.0);
    sleeve(c, 552, 464, 632, 492, 34, RED, '#8e2c22');
    poly(c, [[622, 452], [672, 452], [660, 486], [634, 486]], '#d9a83c'); /* cup */
    poly(c, [[622, 452], [640, 452], [640, 486], [634, 486]], '#f0c85e');
    limb(c, 647, 486, 647, 502, 7, '#b8862e'); ell(c, 647, 506, 20, 6, '#b8862e');
    ell(c, 647, 450, 24, 9, '#fffaf0'); ell(c, 640, 444, 13, 7, '#ffffff');
    for (var s2 = 0; s2 < 6; s2++)
      ell(c, 618 + s2 * 12, 428 - (s2 % 3) * 9, 2.6, 2.6, '#fff6c8');
    hand(c, 640, 500, -1.2, '#eebd94', 1.05); limb(c, 490, 438, 524, 438, 17, '#eebd94');
    head(c, 'mara', 506, 400, 44, 1, 'relief');
    poly(c, [[480, 438], [536, 438], [544, 462], [472, 462]], '#8e2c22');
    rr(c, 338, 394, 246, 32, 9); c.fillStyle = '#17303e'; c.fill();
    c.strokeStyle = '#c9a24d'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f7ecd2'; c.font = 'bold 16px Georgia,serif';
    c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Mara Venn, 17', 352, 411);
    c.fillStyle = '#e8b84b'; c.fillText('6 of 6 delivered', 468, 411);
  }
  G.sceneCover = function (c, s) { prev.cover(c, s); cover(c); };
  G.sceneClimax = function (c) { prev.climax(c); climax(c); };
  G.sceneGate = function (c, s) { prev.gate(c, s); gate(c); };
  G.sceneTrophy = function (c) { prev.trophy(c); trophy(c); };
})();
