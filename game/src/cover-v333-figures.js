/* THE SALT LEDGER v3.33 — figures, written fresh from spec.
   Lever A: recipient in true 3/4 turn (shoulders/head angled, only
   cheek+chin+nose-tip of the face, torso in lit/shade planes, jointed
   receiving arm, folds, rim light, ground shadow to the right).
   Lever C: Mara POV foreground, shoulder span 312px = 24.4% of frame
   width, coat in a left-lit -> right-shade gradient with real cloth
   folds (dark crease + lit ridge), seams, strap shadow, rim light.
   No flat colour slabs, no round two-eye cartoon faces. */
(function () {
  'use strict';
  var G = window.SL3, V = G.v333;
  function path(c, pts, close) {
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    if (close !== false) c.closePath();
  }
  function curve(c, pts, style, lw) {
    c.strokeStyle = style; c.lineWidth = lw; c.lineCap = 'round';
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++)
      c.quadraticCurveTo(pts[i][0], pts[i][1],
        (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); c.stroke();
  }
  V.curve = curve;
  /* tapered limb segment with lit top edge + shade underside */
  function limb(c, a, b, w0, w1, lit, shade) {
    var dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
    var nx = -dy / m, ny = dx / m;
    var pts = [[a[0] + nx * w0 / 2, a[1] + ny * w0 / 2],
               [b[0] + nx * w1 / 2, b[1] + ny * w1 / 2],
               [b[0] - nx * w1 / 2, b[1] - ny * w1 / 2],
               [a[0] - nx * w0 / 2, a[1] - ny * w0 / 2]];
    var g = c.createLinearGradient(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2,
                                   a[0] - nx * w0 / 2, a[1] - ny * w0 / 2);
    g.addColorStop(0, lit); g.addColorStop(0.55, lit); g.addColorStop(1, shade);
    path(c, pts); c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(60,30,26,0.45)'; c.lineWidth = 1.6; c.stroke();
    curve(c, [[a[0] + nx * w0 * 0.32, a[1] + ny * w0 * 0.32],
              [(a[0] + b[0]) / 2 + nx * w0 * 0.3, (a[1] + b[1]) / 2 + ny * w0 * 0.3],
              [b[0] + nx * w1 * 0.3, b[1] + ny * w1 * 0.3]],
          'rgba(255,224,170,0.65)', Math.max(2, w0 * 0.1));
  }
  V.limb = limb;
  function hand(c, x, y, s, flip, skin) {
    c.save(); c.translate(x, y); c.scale(flip * s, s);
    c.fillStyle = skin;
    c.beginPath(); c.ellipse(0, 0, 15, 11, -0.3, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(110,62,40,0.6)'; c.lineWidth = 1.4; c.stroke();
    for (var i = 0; i < 4; i++) {
      var fx = -12 + i * 7, fl = 15 - Math.abs(i - 1.4) * 2.6;
      c.strokeStyle = skin; c.lineWidth = 5.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(fx, 6);
      c.quadraticCurveTo(fx - 2, 6 + fl * 0.6, fx - 5, 6 + fl); c.stroke();
      c.strokeStyle = 'rgba(110,62,40,0.45)'; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(fx + 2.4, 7);
      c.quadraticCurveTo(fx, 6 + fl * 0.6, fx - 2.6, 6 + fl); c.stroke();
    }
    c.strokeStyle = skin; c.lineWidth = 5.6;
    c.beginPath(); c.moveTo(12, 2); c.quadraticCurveTo(19, 7, 17, 14); c.stroke();
    c.fillStyle = 'rgba(255,230,195,0.55)';
    c.beginPath(); c.ellipse(-5, -4, 8, 5, -0.4, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  V.hand = hand;
  /* sealed envelope, optional wet stain + drip; seal is a gold star */
  V.envelope = function (c, x, y, w, rot, wet) {
    var h = w * 0.64;
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    c.shadowColor = 'rgba(60,30,20,0.4)'; c.shadowBlur = 9; c.shadowOffsetY = 5;
    G.rr(c, -w / 2, -h / 2, w, h, 5);
    c.fillStyle = V.grad(c, -w / 2, -h / 2, w / 2, h / 2,
      [[0, '#fffaf0'], [0.6, '#fdf0d2'], [1, '#ecd3a4']]);
    c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#9a6a3c'; c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = 'rgba(154,106,60,0.75)'; c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-w / 2 + 3, -h / 2 + 3); c.lineTo(0, h * 0.08); c.lineTo(w / 2 - 3, -h / 2 + 3);
    c.moveTo(-w / 2 + 3, h / 2 - 3); c.lineTo(-w * 0.12, -h * 0.02);
    c.moveTo(w / 2 - 3, h / 2 - 3); c.lineTo(w * 0.12, -h * 0.02);
    c.stroke();
    if (wet) {
      c.fillStyle = 'rgba(23,82,99,0.4)';
      c.beginPath(); c.ellipse(w * 0.22, h * 0.3, w * 0.3, h * 0.24, 0.2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(23,82,99,0.85)'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(w * 0.3, h / 2); c.lineTo(w * 0.3, h / 2 + 17); c.stroke();
      c.fillStyle = 'rgba(63,168,178,0.9)';
      c.beginPath(); c.ellipse(w * 0.3, h / 2 + 22, 4, 6.5, 0, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#c0392b';
    c.beginPath(); c.arc(0, h * 0.1, w * 0.115, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7e2418'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f2b63c';
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? w * 0.036 : w * 0.082;
      var px = Math.cos(a) * rr, py = h * 0.1 + Math.sin(a) * rr;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
    c.restore();
  };
  /* LETTER card: whole, badge inside top-right, nothing over it.
     Fixed rect (24,448,224,128); scenes keep mass/figures out. */
  V.letterCard = function (c, num, line2, line3, col) {
    var x = 24, y = 448, w = 224, h = 128;
    c.save();
    c.shadowColor = 'rgba(60,30,20,0.45)'; c.shadowBlur = 10; c.shadowOffsetY = 4;
    G.rr(c, x, y, w, h, 12);
    c.fillStyle = V.grad(c, x, y, x + w, y + h, [[0, '#fffaf0'], [1, '#f6e3ba']]);
    c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c26'; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = 'rgba(122,76,38,0.65)'; c.lineWidth = 1.6; c.setLineDash([6, 4]);
    G.rr(c, x + 8, y + 8, w - 16, h - 16, 8); c.stroke(); c.setLineDash([]);
    G.text(c, 'LETTER', x + 20, y + 36, 35, G.INK, 'left', 800);
    c.fillStyle = col || '#c0392b';
    c.beginPath(); c.arc(x + w - 32, y + 34, 21, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff8e8'; c.lineWidth = 2.4; c.stroke();
    G.text(c, String(num), x + w - 32, y + 35, 24, '#fff8e8', 'center', 800);
    G.text(c, line2, x + 20, y + 74, 21, col || '#a63d2c', 'left', 800);
    G.text(c, line3, x + 20, y + 104, 19, '#5d4632', 'left', 700);
    c.restore();
  };
  /* small background keeper, back 3/4, no face */
  V.smallKeeper = function (c, x, base, h, coat, hat) {
    var w = h * 0.42;
    G.shadow(c, x, base, h * 0.85, h * 0.09, 0.28);
    path(c, [[x - w * 0.34, base], [x - w * 0.3, base - h * 0.42],
             [x + w * 0.3, base - h * 0.42], [x + w * 0.36, base]]);
    c.fillStyle = '#4a3a34'; c.fill();
    path(c, [[x - w / 2, base - h * 0.38], [x - w * 0.44, base - h * 0.78],
             [x - w * 0.1, base - h * 0.86], [x + w * 0.42, base - h * 0.8],
             [x + w / 2, base - h * 0.38]]);
    c.fillStyle = V.grad(c, x - w / 2, 0, x + w / 2, 0,
      [[0, coat], [0.6, coat], [1, 'rgba(40,20,30,0.55)']]);
    c.fill();
    c.strokeStyle = 'rgba(50,28,24,0.5)'; c.lineWidth = 1.4; c.stroke();
    curve(c, [[x - w * 0.44, base - h * 0.76], [x - w * 0.4, base - h * 0.55],
              [x - w * 0.44, base - h * 0.4]], 'rgba(255,224,170,0.8)', 2.4);
    c.fillStyle = '#e8b48c';
    c.beginPath(); c.ellipse(x - w * 0.06, base - h * 0.9, w * 0.2, h * 0.085, -0.15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3a2a22';
    c.beginPath(); c.ellipse(x + w * 0.08, base - h * 0.92, w * 0.2, h * 0.09, 0.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = hat;
    c.beginPath(); c.ellipse(x, base - h * 0.965, w * 0.52, h * 0.045, -0.07, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(x + w * 0.04, base - h * 1.0, w * 0.27, h * 0.075, -0.07, Math.PI, 0); c.fill();
  };
})();
/* ---- Lever C: Mara POV foreground (shoulder span exactly 312px) ---- */
(function () {
  'use strict';
  var G = window.SL3, V = G.v333, curve = V.curve;
  /* opts: {coat:[lit,mid,shade], lean} torso x 214..526, top 404 */
  V.mara = function (c, opts) {
    opts = opts || {};
    var coat = opts.coat || ['#d96a44', '#b2432a', '#6e2430'];
    var L = 214, R = 526, TOP = 404, BOT = 650;
    G.shadow(c, 300, 644, 330, 26, 0.34);
    /* reaching arm BEHIND envelope: shoulder->elbow->wrist */
    V.limb(c, [492, 452], [548, 508], 62, 46, coat[1], coat[2]);
    V.limb(c, [548, 508], [598, 486], 44, 32, coat[0], coat[2]);
    c.fillStyle = '#f2e3c2';
    c.beginPath(); c.ellipse(592, 488, 17, 20, 0.7, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(122,76,38,0.6)'; c.lineWidth = 1.6; c.stroke();
    /* torso silhouette: broad back, near shoulder left, waist taper */
    var torso = function () {
      c.beginPath();
      c.moveTo(L + 26, BOT);
      c.bezierCurveTo(L - 4, 560, L + 2, 470, L + 44, 428);
      c.quadraticCurveTo(L + 92, TOP - 6, 372, TOP);
      c.quadraticCurveTo(468, TOP + 2, R - 30, 440);
      c.bezierCurveTo(R + 2, 500, R - 6, 580, R - 34, BOT);
      c.closePath();
    };
    torso();
    c.fillStyle = V.grad(c, L, 0, R, 0,
      [[0, coat[0]], [0.34, coat[1]], [0.72, coat[1]], [1, coat[2]]]);
    c.fill();
    c.save(); torso(); c.clip();
    /* vertical light falloff + warm bounce from salt below */
    c.fillStyle = V.grad(c, 0, TOP, 0, BOT,
      [[0, 'rgba(255,220,165,0.20)'], [0.5, 'rgba(255,220,165,0)'],
       [1, 'rgba(70,24,30,0.34)']]);
    c.fillRect(L - 10, TOP - 10, 340, 270);
    /* cloth folds: 8 vertical crease+ridge pairs following the back */
    var folds = [252, 292, 330, 368, 404, 440, 472, 498];
    folds.forEach(function (fx, i) {
      var sway = (i - 3.5) * 5;
      curve(c, [[fx, 442 + Math.abs(i - 3.5) * 7], [fx + sway, 540], [fx + sway * 1.5, 648]],
            'rgba(66,20,26,' + (0.34 + i * 0.045) + ')', 5.5);
      curve(c, [[fx - 6, 442 + Math.abs(i - 3.5) * 7], [fx + sway - 6, 540],
                [fx + sway * 1.5 - 6, 648]],
            'rgba(255,196,140,' + (0.5 - i * 0.045) + ')', 3.2);
    });
    /* horizontal waist + shoulder-blade creases */
    [[470, 0.4], [566, 0.5], [612, 0.42]].forEach(function (cr) {
      curve(c, [[L + 22, cr[0]], [372, cr[0] + 20], [R - 26, cr[0] - 4]],
            'rgba(66,20,26,' + cr[1] + ')', 4.4);
      curve(c, [[L + 22, cr[0] - 6], [372, cr[0] + 14], [R - 26, cr[0] - 10]],
            'rgba(255,196,140,0.34)', 2.6);
    });
    /* centre back seam, stitched */
    c.strokeStyle = 'rgba(66,20,26,0.55)'; c.lineWidth = 2.2; c.setLineDash([7, 5]);
    c.beginPath(); c.moveTo(372, 414); c.quadraticCurveTo(378, 530, 384, 648); c.stroke();
    c.setLineDash([]);
    /* satchel strap diagonal, casting shadow on the coat */
    c.save(); c.translate(9, 11); c.globalAlpha = 0.4;
    V.limb(c, [486, 424], [268, 612], 34, 34, '#2e1a1e', '#2e1a1e');
    c.restore();
    V.limb(c, [486, 424], [268, 612], 32, 32, '#8a5a30', '#4e3018');
    c.strokeStyle = 'rgba(255,230,180,0.55)'; c.lineWidth = 1.8; c.setLineDash([6, 4]);
    c.beginPath(); c.moveTo(478, 432); c.lineTo(276, 604); c.stroke(); c.setLineDash([]);
    c.fillStyle = G.GOLD; G.rr(c, 362, 502, 34, 26, 5); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = coat[2]; G.rr(c, 371, 509, 16, 12, 3); c.fill();
    /* belt + buckle at waist */
    c.fillStyle = V.grad(c, L, 0, R, 0, [[0, '#7a4c26'], [1, '#3d2412']]);
    c.fillRect(L + 6, 588, 308, 26);
    c.fillStyle = 'rgba(255,220,165,0.35)'; c.fillRect(L + 6, 588, 308, 5);
    c.fillStyle = G.GOLD; G.rr(c, 356, 590, 38, 22, 4); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 2.2; c.stroke();
    c.restore();
    torso(); c.strokeStyle = 'rgba(58,22,26,0.6)'; c.lineWidth = 2.4; c.stroke();
    /* rim light: lit left shoulder + back edge */
    curve(c, [[L + 44, 430], [L + 8, 486], [L + 16, 580], [L + 30, 646]],
          'rgba(255,214,140,0.95)', 6);
    curve(c, [[L + 52, 424], [300, TOP + 2], [420, TOP + 4]],
          'rgba(255,230,175,0.8)', 4.5);
    /* satchel at left hip with a spare envelope peeking */
    c.save(); c.translate(286, 606); c.rotate(0.06);
    c.shadowColor = 'rgba(50,24,20,0.45)'; c.shadowBlur = 8; c.shadowOffsetY = 4;
    G.rr(c, -58, -34, 116, 78, 12);
    c.fillStyle = V.grad(c, -58, 0, 58, 0, [[0, '#a9743f'], [0.55, '#8a5a30'], [1, '#5d3a1e']]);
    c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#4e3018'; c.lineWidth = 2.4; c.stroke();
    V.envelope(c, -18, -44, 74, -0.14, false);
    G.rr(c, -58, -34, 116, 30, 12); c.fillStyle = '#7a4c26'; c.fill();
    c.strokeStyle = '#4e3018'; c.stroke();
    c.fillStyle = G.GOLD; c.beginPath(); c.arc(0, 2, 9, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 2; c.stroke();
    curve(c, [[-46, 14], [-20, 30], [8, 38]], 'rgba(255,230,180,0.5)', 3);
    c.restore();
    /* head 3/4 from behind-left: hair mass, cheek + jaw sliver right */
    c.fillStyle = '#4a2c20';
    c.beginPath(); c.ellipse(356, 356, 56, 62, 0.12, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e8a878';
    c.beginPath();
    c.moveTo(390, 312);
    c.quadraticCurveTo(434, 330, 432, 368);
    c.quadraticCurveTo(430, 402, 400, 418);
    c.quadraticCurveTo(382, 420, 376, 404);
    c.quadraticCurveTo(388, 356, 392, 306);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(190,110,70,0.5)';
    c.beginPath(); c.ellipse(414, 376, 11, 8, 0.3, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#5d3426'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(404, 344); c.quadraticCurveTo(414, 340, 422, 345); c.stroke();
    c.fillStyle = '#2c1c16';
    c.beginPath(); c.ellipse(414, 356, 3.6, 5, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(404, 392); c.quadraticCurveTo(414, 397, 422, 392); c.stroke();
    /* hair strands over the back of the head, lit left */
    for (var i = 0; i < 7; i++) {
      var hx = 312 + i * 13;
      curve(c, [[hx, 302 + Math.abs(i - 3) * 5], [hx - 8, 356], [hx - 2, 414]],
            i < 3 ? 'rgba(214,140,84,0.85)' : 'rgba(90,52,34,0.9)', 4.4);
    }
    /* braid down the right shoulder, segmented, lit/shade */
    for (i = 0; i < 6; i++) {
      var bx = 446 + Math.sin(i * 1.2) * 9, by = 404 + i * 27;
      c.fillStyle = i % 2 ? '#5d3826' : '#6e4430';
      c.beginPath(); c.ellipse(bx, by, 17, 15, i % 2 ? 0.6 : -0.6, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(40,22,16,0.55)'; c.lineWidth = 1.6; c.stroke();
      c.strokeStyle = 'rgba(255,196,140,0.7)'; c.lineWidth = 2.6;
      c.beginPath(); c.ellipse(bx - 4, by - 3, 12, 9, -0.6, Math.PI * 0.9, Math.PI * 1.6); c.stroke();
    }
    c.fillStyle = '#c0392b';
    c.beginPath(); c.ellipse(446, 570, 12, 8, 0.3, 0, Math.PI * 2); c.fill();
    /* wide hat, tilted, crown gradient + band + lit brim edge */
    c.save(); c.translate(362, 306); c.rotate(-0.055);
    c.fillStyle = V.grad(c, -70, -78, 70, 0, [[0, '#8a5a34'], [0.55, '#5d3a22'], [1, '#38220f']]);
    c.beginPath();
    c.moveTo(-54, 2); c.quadraticCurveTo(-50, -54, 0, -60);
    c.quadraticCurveTo(52, -54, 56, 2); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,22,12,0.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#a63d2c'; c.fillRect(-55, -18, 112, 17);
    c.fillStyle = 'rgba(255,214,140,0.5)'; c.fillRect(-55, -18, 50, 5);
    c.fillStyle = G.GOLD; G.rr(c, 26, -17, 22, 15, 3); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 2; c.stroke();
    c.fillStyle = V.grad(c, -162, 0, 162, 0, [[0, '#7a4c26'], [0.5, '#54331a'], [1, '#2e1c0e']]);
    c.beginPath(); c.ellipse(0, 6, 130, 21, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(40,22,12,0.65)'; c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = 'rgba(255,214,140,0.95)'; c.lineWidth = 4.5;
    c.beginPath(); c.ellipse(0, 6, 130, 21, 0, Math.PI * 0.92, Math.PI * 1.52); c.stroke();
    c.restore();
    /* hand under envelope (drawn after torso, before envelope) */
    V.hand(c, 606, 500, 1.05, 1, '#e8a878');
  };
})();
