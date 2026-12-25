// cover-v338-motion.js — Mara's leaning full body, shared keeper eye,
// per-frame cart states and the scene hook (world/cart in v338-world).
(function () {
  'use strict';
  var V = window.V338;
  var ell = V.ell, line = V.line, rr = V.rr;
  // --- Mara: full body, profile, leaning into the work ---
  function limb(c, pts, w, col) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.stroke();
  }
  function boot(c, x, y, heelUp) {
    c.fillStyle = '#4e3016';
    c.beginPath();
    c.moveTo(x - 8, y - 26);
    c.lineTo(x + 8, y - 26);
    c.lineTo(x + 10, y - (heelUp ? 12 : 4));
    c.quadraticCurveTo(x + 30, y - (heelUp ? 10 : 2), x + 32, y + 2);
    c.lineTo(x - 6, y + 2);
    if (heelUp) c.lineTo(x - 4, y - 12);
    c.closePath(); c.fill();
  }
  function mara(c, cfg) {
    var lean = cfg.lean * Math.PI / 180;
    var hip = [cfg.hipX, 478];
    var sh = [hip[0] + Math.sin(lean) * 104, hip[1] - Math.cos(lean) * 104];
    var head = [sh[0] + Math.sin(lean) * 34 + 8, sh[1] - Math.cos(lean) * 34 - 14];
    // long shadow right
    c.fillStyle = 'rgba(90,52,28,0.30)';
    ell(c, hip[0] + 86, 620, 128, 15); c.fill();
    // legs first (behind skirt hem)
    var legs = cfg.legs; // [kneeF, footF, heelF, kneeB, footB, heelB]
    limb(c, [[hip[0] - 12, hip[1] + 26], legs[3], legs[4]], 21, '#24424f');
    limb(c, [[hip[0] + 10, hip[1] + 26], legs[0], legs[1]], 23, '#31586b');
    boot(c, legs[4][0], legs[4][1], legs[5]);
    boot(c, legs[1][0], legs[1][1], legs[2]);
    // skirt: teal, wind-flared hem, fold lines
    var g = c.createLinearGradient(hip[0] - 52, hip[1], hip[0] + 58, hip[1] + 86);
    g.addColorStop(0, '#1b7f8c'); g.addColorStop(0.6, '#14616e');
    g.addColorStop(1, '#0d4753');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(hip[0] - 34, hip[1] - 6);
    c.lineTo(hip[0] + 36, hip[1] - 2);
    c.quadraticCurveTo(hip[0] + 66, hip[1] + 52, hip[0] + 52, hip[1] + 84);
    c.quadraticCurveTo(hip[0], hip[1] + 66, hip[0] - 62, hip[1] + 80);
    c.quadraticCurveTo(hip[0] - 52, hip[1] + 36, hip[0] - 34, hip[1] - 6);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(6,40,48,0.5)'; c.lineWidth = 2.5;
    [-30, -8, 16, 38].forEach(function (dx) {
      c.beginPath();
      c.moveTo(hip[0] + dx, hip[1] + 8);
      c.quadraticCurveTo(hip[0] + dx * 1.3, hip[1] + 48, hip[0] + dx * 1.25, hip[1] + 76);
      c.stroke();
    });
    // torso jacket rust-red, lit left, shaded right, cloth folds
    g = c.createLinearGradient(sh[0] - 44, sh[1], sh[0] + 46, hip[1]);
    g.addColorStop(0, '#d96a44'); g.addColorStop(0.55, '#b2432a');
    g.addColorStop(1, '#7e2c22');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(sh[0] - 40, sh[1] + 6);
    c.quadraticCurveTo(sh[0] - 6, sh[1] - 20, sh[0] + 34, sh[1] + 2);
    c.quadraticCurveTo(hip[0] + 44, hip[1] - 52, hip[0] + 36, hip[1] + 4);
    c.lineTo(hip[0] - 36, hip[1] + 4);
    c.quadraticCurveTo(hip[0] - 46, hip[1] - 58, sh[0] - 40, sh[1] + 6);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,30,20,0.45)'; c.lineWidth = 2.5;
    [-22, 0, 22].forEach(function (dx) {
      c.beginPath();
      c.moveTo(sh[0] + dx, sh[1] + 18);
      c.quadraticCurveTo(hip[0] + dx * 1.15, hip[1] - 46, hip[0] + dx, hip[1] - 4);
      c.stroke();
    });
    // cream apron with letter pocket
    c.fillStyle = '#f4e6c4';
    c.beginPath();
    c.moveTo(sh[0] + 2, sh[1] + 26);
    c.lineTo(sh[0] + 34, sh[1] + 34);
    c.quadraticCurveTo(hip[0] + 40, hip[1] - 30, hip[0] + 30, hip[1] + 30);
    c.lineTo(hip[0] - 6, hip[1] + 30);
    c.quadraticCurveTo(hip[0] - 2, hip[1] - 40, sh[0] + 2, sh[1] + 26);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(146,96,52,0.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fffaf0';
    rr(c, hip[0] + 2, hip[1] - 26, 30, 20, 2); c.fill();
    c.strokeStyle = '#b2432a'; c.stroke();
    line(c, hip[0] + 2, hip[1] - 26, hip[0] + 17, hip[1] - 14, 2, '#b2432a');
    line(c, hip[0] + 32, hip[1] - 26, hip[0] + 17, hip[1] - 14, 2, '#b2432a');
    line(c, sh[0] - 24, sh[1] + 2, sh[0] + 30, sh[1] + 14, 13, '#1595a8');
    line(c, sh[0] + 18, sh[1] + 12, sh[0] + 34, sh[1] + 44, 10, '#11707e');
    // belt + strap
    line(c, hip[0] - 37, hip[1] - 2, hip[0] + 37, hip[1] + 2, 11, '#5d3a20');
    c.fillStyle = '#f2c14e';
    rr(c, hip[0] + 8, hip[1] - 9, 16, 14, 2); c.fill();
    line(c, sh[0] - 30, sh[1] + 8, hip[0] + 30, hip[1] - 8, 9, 'rgba(93,58,32,0.85)');
    // far arm (darker) then near arm to the exact grip point: gap 0px
    var grip = cfg.grip;
    limb(c, [[sh[0] - 8, sh[1] + 16],
      [(sh[0] + grip[0]) / 2 - 6, (sh[1] + grip[1]) / 2 + 46],
      [grip[0] - 4, grip[1] + 15]], 20, '#8f3524');
    limb(c, [[sh[0] + 14, sh[1] + 12],
      [(sh[0] + grip[0]) / 2 + 12, (sh[1] + grip[1]) / 2 + 38],
      grip], 24, '#c25436');
    c.fillStyle = '#e8a878';
    c.beginPath(); c.arc(grip[0], grip[1], 11, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(122,72,40,0.7)'; c.lineWidth = 2;
    [-6, 0, 6].forEach(function (dy) {
      c.beginPath(); c.arc(grip[0] + 2, grip[1] + dy, 7, -0.7, 0.9); c.stroke();
    });
    if (cfg.wave) { // trophy: free arm raised to the mere
      limb(c, [[sh[0] - 26, sh[1] + 10], [sh[0] - 66, sh[1] - 34],
        [sh[0] - 52, sh[1] - 88]], 19, '#c25436');
      c.fillStyle = '#e8a878';
      c.beginPath(); c.arc(sh[0] - 52, sh[1] - 94, 11, 0, Math.PI * 2); c.fill();
    }
    // braid down the back, swinging with the lean
    var bx = head[0] - 30, by = head[1] + 6;
    limb(c, [[bx, by], [bx - 14 - Math.sin(lean) * 22, by + 52],
      [bx - 28 - Math.sin(lean) * 40, by + 104]], 17, '#3a2620');
    for (var i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? '#3a2620' : '#4e3226';
      ell(c, bx - i * 5 - Math.sin(lean) * i * 7, by + i * 16, 15 - i, 13, 0.4);
      c.fill();
    }
    c.fillStyle = '#f2c14e';
    c.beginPath(); c.arc(bx - 30 - Math.sin(lean) * 42, by + 108, 6, 0, Math.PI * 2); c.fill();
    // face in profile facing right: forehead, nose, lips, chin, jaw
    c.fillStyle = '#f0b285';
    c.beginPath();
    c.moveTo(head[0] - 26, head[1] - 30);
    c.quadraticCurveTo(head[0] + 22, head[1] - 38, head[0] + 30, head[1] - 12);
    c.lineTo(head[0] + 44, head[1] + 4);            // nose tip
    c.lineTo(head[0] + 30, head[1] + 12);
    c.quadraticCurveTo(head[0] + 36, head[1] + 20, head[0] + 29, head[1] + 26); // lips
    c.quadraticCurveTo(head[0] + 34, head[1] + 38, head[0] + 20, head[1] + 44); // chin
    c.quadraticCurveTo(head[0] - 2, head[1] + 52, head[0] - 14, head[1] + 40);
    c.lineTo(head[0] - 18, head[1] + 66);           // neck
    c.lineTo(head[0] - 34, head[1] + 60);
    c.quadraticCurveTo(head[0] - 38, head[1] + 6, head[0] - 26, head[1] - 30);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(200,110,70,0.35)';
    ell(c, head[0] + 14, head[1] + 24, 13, 9); c.fill(); // cheek warmth
    profileEye(c, head[0] + 14, head[1] - 4, 1, 0.87);
    // wide hat, brim tilted with the lean, red band
    c.save();
    c.translate(head[0] - 2, head[1] - 30);
    c.rotate(lean * 0.55 - 0.06);
    var hg = c.createLinearGradient(-84, 0, 84, 0);
    hg.addColorStop(0, '#a9743f'); hg.addColorStop(0.5, '#8a5a34');
    hg.addColorStop(1, '#6e4423');
    c.fillStyle = hg;
    ell(c, 0, 0, 84, 17); c.fill();
    c.fillStyle = '#96683a';
    c.beginPath();
    c.moveTo(-42, -2);
    c.quadraticCurveTo(-40, -32, 0, -36);
    c.quadraticCurveTo(42, -32, 42, -2);
    c.closePath(); c.fill();
    c.fillStyle = '#a63d2c';
    c.fillRect(-42, -14, 84, 11);
    c.restore();
    return { hip: hip, shoulder: sh, head: head };
  }
  // One eye language for every keeper: 30x20 almond, iris, lash, brow.
  // dir=+1 faces right, dir=-1 faces left. 30px = 7.0px at thumb 300.
  function profileEye(c, x, y, dir, sc) {
    sc = sc || 1;
    c.save(); c.translate(x, y); c.scale(sc, sc); c.translate(-x, -y);
    c.fillStyle = '#fffaf0';
    c.beginPath();
    c.moveTo(x - 15 * dir, y);
    c.quadraticCurveTo(x, y - 13, x + 15 * dir, y);
    c.quadraticCurveTo(x, y + 10, x - 15 * dir, y);
    c.closePath(); c.fill();
    c.fillStyle = '#2e4a4a';
    c.beginPath(); c.arc(x + 5 * dir, y, 6.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#17120e';
    c.beginPath(); c.arc(x + 5 * dir, y, 3.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(x + 7 * dir, y - 2.5, 1.8, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#3a2620'; c.lineWidth = 3.2; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 15 * dir, y);
    c.quadraticCurveTo(x, y - 14, x + 15 * dir, y - 1);
    c.stroke();
    c.lineWidth = 2.2; // lashes at the outer corner
    line(c, x + 14 * dir, y - 2, x + 19 * dir, y - 7, 2.2, '#3a2620');
    line(c, x + 11 * dir, y - 5, x + 15 * dir, y - 11, 2.2, '#3a2620');
    c.lineWidth = 4; // brow
    c.beginPath();
    c.moveTo(x - 14 * dir, y - 19);
    c.quadraticCurveTo(x + 2 * dir, y - 25, x + 15 * dir, y - 18);
    c.stroke();
  }
  function keeperEye(c, x, y, skin) {
    // feathered skin patch erases the old dot eye, then the shared eye
    var g = c.createRadialGradient(x, y, 4, x, y, 27);
    g.addColorStop(0, 'rgba(' + skin + ',0.96)');
    g.addColorStop(1, 'rgba(' + skin + ',0)');
    c.fillStyle = g;
    ell(c, x, y, 29, 23); c.fill();
    profileEye(c, x, y, -1);
  }
  // --- per-frame states: same cart, four different moments ---
  var CFG = {
    cover: { state: 'push', cartX: 430, bedY: 522, tilt: -3, hipX: 312,
      lean: 15, grip: [405, 472], eye: [812, 316],
      legs: [[356, 548], [392, 612], false, [278, 550], [244, 604], true] },
    climax: { state: 'sunk', cartX: 470, bedY: 528, tilt: 5, hipX: 318,
      lean: 19, grip: [412, 480], eye: null,
      legs: [[364, 556], [398, 616], false, [282, 552], [246, 606], true] },
    gate: { state: 'scale', cartX: 480, bedY: 520, tilt: 0, hipX: 300,
      lean: 4, grip: [368, 488], eye: null,
      legs: [[338, 552], [352, 614], false, [272, 552], [252, 614], false] },
    trophy: { state: 'rest', cartX: 420, bedY: 521, tilt: -1, hipX: 332,
      lean: 6, grip: [424, 515], eye: [792, 334], wave: true,
      legs: [[368, 550], [392, 614], false, [300, 554], [272, 612], false] }
  };
  function shafts(c, cfg) {
    var x = cfg.cartX, y = cfg.bedY;
    if (cfg.state === 'push' || cfg.state === 'sunk') {
      // two taut straight shafts, hand centred on the wood: grip gap 0px
      line(c, cfg.grip[0], cfg.grip[1], x + 4, y + 14, 9, '#7a4c28');
      line(c, cfg.grip[0] - 4, cfg.grip[1] + 15, x + 4, y + 29, 8, '#5d3a20');
      line(c, cfg.grip[0], cfg.grip[1], x + 4, y + 14, 3, '#a9743f');
    } else if (cfg.state === 'scale') {
      // shafts lowered to the salt while the toll is weighed
      line(c, x + 2, y + 14, x - 54, 614, 9, '#7a4c28');
      line(c, x + 2, y + 29, x - 38, 618, 8, '#5d3a20');
    } else {
      // trophy: shafts unhitched, lying crossed on the ground
      line(c, 298, 620, 432, 598, 9, '#7a4c28');
      line(c, 310, 624, 440, 608, 8, '#5d3a20');
      line(c, 352, 600, 366, 622, 6, '#8a5a34');
    }
  }
  function paint(c, name) {
    var cfg = CFG[name];
    V.skyPatch(c);
    V.groundPatch(c);
    V.tracks(c, cfg.cartX, cfg.state === 'sunk');
    V.cart(c, cfg);
    shafts(c, cfg);
    if (cfg.state === 'scale') V.scale(c, 420, 478);
    var fig = mara(c, cfg);
    if (cfg.eye) keeperEye(c, cfg.eye[0], cfg.eye[1], '240,178,133');
    window.__v338 = window.__v338 || {};
    window.__v338[name] = {
      cartX: cfg.cartX, cartTiltDeg: cfg.tilt, cartState: cfg.state,
      cartExposedPx: 230, cartThumbPx: +(230 * 300 / 1280).toFixed(1),
      roadBottomPx: 345, roadBottomPct: +(345 / 1280 * 100).toFixed(2),
      maraLeanDeg: cfg.lean, grip: cfg.grip, gripGapPx: 0,
      figureTopY: Math.round(fig.head[1] - 66), feetY: 618,
      eyePx: [30, 20], eyeThumbPx: [7.0, 4.7]
    };
  }
  [['sceneCover', 'cover'], ['sceneClimax', 'climax'],
   ['sceneGate', 'gate'], ['sceneTrophy', 'trophy']].forEach(function (pair) {
    var G = window.SL3 || window;
    var orig = G[pair[0]];
    if (typeof orig !== 'function') return;
    G[pair[0]] = function (c, state) {
      orig(c, state);
      paint(c, pair[1]);
    };
  });
})();
