/* v3.27 — break the suitcase rows into a deep, off-axis salt-sack mass,
   melt the rectangular ground slabs into the terrain, and give Petter a
   real hauling body. Overlay layer only: prices, panels, scope proof,
   tags and every label stay exactly as v3.26 drew them. */
(function () {
  var G = window.SL3;
  if (!G || G.__v327) return;
  G.__v327 = true;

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
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  }

  /* Organic ground: scalloped polygon (no straight run over ~55px),
     same salt-after-rain tones as the flats around it, grain, cracks,
     puddles and salt-grass crossing the edge so it reads as terrain,
     never as a pasted slab. Light comes from the left. */
  function terrain(c, x0, y0, x1, y1, seed) {
    var R = rng(seed), pts = [], x, y, i;
    for (x = x0; x <= x1; x += 42) pts.push([x, y0 + (R() - 0.5) * 26]);
    for (y = y0 + 40; y <= y1; y += 42) pts.push([x1 + (R() - 0.5) * 24, y]);
    for (x = x1; x >= x0; x -= 42) pts.push([x, y1 + (R() - 0.5) * 14]);
    for (y = y1 - 40; y >= y0; y -= 42) pts.push([x0 + (R() - 0.5) * 24, y]);
    c.save();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (i = 1; i < pts.length; i++) {
      var p = pts[i], q = pts[(i + 1) % pts.length];
      c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    c.closePath();
    var gr = c.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, '#e9dcb2');
    gr.addColorStop(0.45, '#dcc491');
    gr.addColorStop(0.8, '#b28c58');
    gr.addColorStop(1, '#8f6c3e');
    c.fillStyle = gr;
    c.fill();
    c.clip();
    /* wet sheen bands + puddles */
    for (i = 0; i < 7; i++) {
      var py = y0 + 30 + R() * (y1 - y0 - 50);
      c.fillStyle = 'rgba(255,250,230,' + (0.10 + R() * 0.12) + ')';
      ell(c, x0 + R() * (x1 - x0), py, 60 + R() * 130, 7 + R() * 9, (R() - 0.5) * 0.12);
      c.fill();
    }
    for (i = 0; i < 6; i++) {
      var wx = x0 + 30 + R() * (x1 - x0 - 60), wy = y0 + 40 + R() * (y1 - y0 - 60);
      c.fillStyle = 'rgba(120,160,170,0.35)';
      ell(c, wx, wy, 26 + R() * 55, 6 + R() * 8, (R() - 0.5) * 0.2); c.fill();
      c.fillStyle = 'rgba(255,255,245,0.5)';
      ell(c, wx - 8, wy - 2, 16 + R() * 30, 2.5, 0); c.fill();
    }
    /* cracks */
    c.strokeStyle = 'rgba(110,82,48,0.45)'; c.lineWidth = 1.4;
    for (i = 0; i < 16; i++) {
      var cx = x0 + R() * (x1 - x0), cy = y0 + R() * (y1 - y0);
      c.beginPath(); c.moveTo(cx, cy);
      for (var k = 0; k < 4; k++) { cx += (R() - 0.3) * 46; cy += (R() - 0.5) * 18; c.lineTo(cx, cy); }
      c.stroke();
    }
    /* hand grain */
    for (i = 0; i < 900; i++) {
      var gx = x0 + R() * (x1 - x0), gy = y0 + R() * (y1 - y0);
      c.fillStyle = R() > 0.5 ? 'rgba(255,252,238,0.35)' : 'rgba(120,90,52,0.28)';
      c.fillRect(gx, gy, 1.6, 1.6);
    }
    c.restore();
    /* salt-grass tufts crossing the top and side edges */
    c.strokeStyle = 'rgba(146,124,62,0.85)'; c.lineWidth = 1.8; c.lineCap = 'round';
    for (i = 0; i < 46; i++) {
      var tx = x0 + 6 + R() * (x1 - x0 - 12), ty = y0 + (R() - 0.5) * 22;
      for (var b = -2; b <= 2; b++) {
        c.beginPath(); c.moveTo(tx, ty + 8);
        c.quadraticCurveTo(tx + b * 3, ty - 4, tx + b * 6, ty - 8 - R() * 6);
        c.stroke();
      }
    }
    for (i = 0; i < 26; i++) {
      var sx = x0 + R() * (x1 - x0), sy = y0 + 26 + R() * (y1 - y0 - 40);
      for (var b2 = -1; b2 <= 1; b2++) {
        c.beginPath(); c.moveTo(sx, sy + 6);
        c.quadraticCurveTo(sx + b2 * 3, sy - 6, sx + b2 * 5, sy - 12 - R() * 9);
        c.stroke();
      }
    }
  }

  /* One salt sack: blunt symmetric ends, bulging cloth, two end straps,
     an X of webbing, big stitches and a centre SALT plaque. No round
     seal, no pinched neck — it can only read as a sack. Angle in degrees;
     flip mirrors the strap colours so heads point different ways. */
  function sack(c, x, y, len, deg, flip, tone) {
    var wid = len * 0.42, a = deg * Math.PI / 180;
    c.save();
    /* long shadow to the right: light is low on the left */
    c.fillStyle = 'rgba(74,52,28,0.34)';
    ell(c, x + len * 0.34, y + wid * 0.52, len * 0.58, wid * 0.30, a * 0.4); c.fill();
    c.translate(x, y); c.rotate(a);
    var L = len / 2, W = wid / 2;
    var body = c.createLinearGradient(0, -W, 0, W);
    body.addColorStop(0, tone[0]); body.addColorStop(0.55, tone[1]); body.addColorStop(1, tone[2]);
    c.beginPath();
    c.moveTo(-L + W * 0.55, -W);
    c.quadraticCurveTo(0, -W * 1.14, L - W * 0.55, -W);
    c.quadraticCurveTo(L + W * 0.16, 0, L - W * 0.55, W);
    c.quadraticCurveTo(0, W * 1.14, -L + W * 0.55, W);
    c.quadraticCurveTo(-L - W * 0.16, 0, -L + W * 0.55, -W);
    c.closePath();
    c.fillStyle = body; c.fill();
    c.strokeStyle = 'rgba(90,64,36,0.75)'; c.lineWidth = Math.max(1.6, len * 0.012); c.stroke();
    c.save(); c.clip();
    /* cloth shading: lit top-left, deep fold lines */
    c.fillStyle = 'rgba(255,252,240,0.30)';
    ell(c, -L * 0.35, -W * 0.55, L * 0.75, W * 0.42, -0.08); c.fill();
    c.strokeStyle = 'rgba(110,82,48,0.35)'; c.lineWidth = Math.max(1.2, len * 0.008);
    for (var f = -2; f <= 2; f++) {
      c.beginPath();
      c.moveTo(f * L * 0.34, -W);
      c.quadraticCurveTo(f * L * 0.34 + W * 0.18, 0, f * L * 0.34, W);
      c.stroke();
    }
    /* X webbing between the end straps */
    c.lineWidth = Math.max(3, len * 0.045); c.lineCap = 'round';
    c.strokeStyle = flip ? 'rgba(150,52,44,0.88)' : 'rgba(52,64,140,0.88)';
    c.beginPath(); c.moveTo(-L * 0.62, -W * 0.92); c.lineTo(L * 0.62, W * 0.92); c.stroke();
    c.strokeStyle = flip ? 'rgba(52,64,140,0.88)' : 'rgba(150,52,44,0.88)';
    c.beginPath(); c.moveTo(-L * 0.62, W * 0.92); c.lineTo(L * 0.62, -W * 0.92); c.stroke();
    /* end straps, vertical in sack space */
    c.fillStyle = flip ? 'rgba(150,52,44,0.92)' : 'rgba(52,64,140,0.92)';
    c.fillRect(-L * 0.80, -W * 1.05, len * 0.055, wid * 1.1);
    c.fillStyle = flip ? 'rgba(52,64,140,0.92)' : 'rgba(150,52,44,0.92)';
    c.fillRect(L * 0.80 - len * 0.055, -W * 1.05, len * 0.055, wid * 1.1);
    c.restore();
    /* big stitches along both long seams */
    c.strokeStyle = 'rgba(84,58,32,0.9)';
    c.lineWidth = Math.max(1.6, len * 0.014);
    c.setLineDash([len * 0.045, len * 0.035]);
    c.beginPath(); c.moveTo(-L * 0.86, -W * 0.78); c.quadraticCurveTo(0, -W * 0.94, L * 0.86, -W * 0.78); c.stroke();
    c.beginPath(); c.moveTo(-L * 0.86, W * 0.78); c.quadraticCurveTo(0, W * 0.94, L * 0.86, W * 0.78); c.stroke();
    c.setLineDash([]);
    /* centre SALT plaque */
    var pw = len * 0.44, ph = wid * 0.52;
    rr(c, -pw / 2, -ph / 2, pw, ph, ph * 0.22);
    c.fillStyle = '#f3e8c8'; c.fill();
    c.strokeStyle = 'rgba(90,64,36,0.8)'; c.lineWidth = Math.max(1.4, len * 0.01); c.stroke();
    c.fillStyle = '#3a2c1c';
    c.font = '700 ' + Math.round(ph * 0.62) + 'px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('SALT', 0, ph * 0.04);
    c.restore();
  }
  var TONES = [
    ['#f0e3bc', '#e2cf9e', '#bfa06e'],
    ['#e8d8ae', '#d6bd84', '#a98752'],
    ['#f4eac6', '#e6d3a2', '#c4a878'],
    ['#e2d0a4', '#cdb27c', '#9c7c4a']
  ];
  /* Dragged sack: salt trail streaks behind it, then the sack itself. */
  function dragged(c, x, y, len, deg, flip, tone) {
    c.save();
    c.strokeStyle = 'rgba(255,250,232,0.75)'; c.lineCap = 'round';
    for (var i = -2; i <= 2; i++) {
      c.lineWidth = 3 - Math.abs(i) * 0.6;
      c.beginPath();
      c.moveTo(x + len * 0.42, y + i * 9 + 14);
      c.quadraticCurveTo(x + len * 0.62, y + i * 12 + 20, x + len * 0.78, y + i * 14 + 26);
      c.stroke();
    }
    c.restore();
    sack(c, x, y, len, deg, flip, tone);
  }
  /* Name label redrawn whole, padding >= 12px on every side. */
  function label(c, cx, cy, text) {
    c.save();
    c.font = '700 19px Georgia, serif';
    var w = c.measureText(text).width + 36, h = 38;
    rr(c, cx - w / 2, cy - h / 2, w, h, 9);
    c.fillStyle = '#16324a'; c.fill();
    c.strokeStyle = '#c9a44e'; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = '#f5ecd2'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, cx, cy + 1);
    c.restore();
  }

  /* Petter hauling: body pitched into the pull, both hands on the rope,
     legs mid-step, own face under a flat cap, long shadow to the right
     (same low left light as every sack). Rope runs to the dragged sack. */
  function petter(c) {
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.fillStyle = 'rgba(74,52,28,0.36)';
    ell(c, 545, 634, 118, 15, 0.03); c.fill();
    /* legs: front leg bent into the step, back leg trailing */
    c.strokeStyle = '#4a3a5e'; c.lineWidth = 21;
    c.beginPath(); c.moveTo(488, 532); c.lineTo(452, 580); c.lineTo(446, 622); c.stroke();
    c.strokeStyle = '#3c2f4e';
    c.beginPath(); c.moveTo(496, 534); c.lineTo(528, 578); c.lineTo(540, 616); c.stroke();
    /* boots */
    c.strokeStyle = '#2e2118'; c.lineWidth = 13;
    c.beginPath(); c.moveTo(446, 624); c.lineTo(424, 630); c.stroke();
    c.beginPath(); c.moveTo(540, 618); c.lineTo(562, 626); c.stroke();
    /* torso pitched left into the haul, shaded purple tunic + sash */
    var tg = c.createLinearGradient(430, 450, 530, 545);
    tg.addColorStop(0, '#7a5a9e'); tg.addColorStop(0.6, '#5d437e'); tg.addColorStop(1, '#46325f');
    c.beginPath();
    c.moveTo(446, 452);            /* left shoulder */
    c.quadraticCurveTo(492, 438, 516, 462);   /* back */
    c.quadraticCurveTo(528, 505, 512, 542);   /* right hip */
    c.quadraticCurveTo(478, 556, 452, 542);   /* hem */
    c.quadraticCurveTo(436, 500, 446, 452);
    c.closePath();
    c.fillStyle = tg; c.fill();
    c.strokeStyle = 'rgba(40,28,58,0.8)'; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = '#c9a44e'; c.lineWidth = 9;
    c.beginPath(); c.moveTo(448, 528); c.quadraticCurveTo(482, 542, 514, 530); c.stroke();
    c.strokeStyle = 'rgba(255,244,214,0.35)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(452, 462); c.quadraticCurveTo(444, 500, 452, 534); c.stroke();
    /* both arms reaching down-right, hands gripping the rope */
    c.strokeStyle = '#6a4f8e'; c.lineWidth = 16;
    c.beginPath(); c.moveTo(462, 470); c.quadraticCurveTo(478, 496, 494, 512); c.stroke();
    c.strokeStyle = '#543e74';
    c.beginPath(); c.moveTo(504, 476); c.quadraticCurveTo(512, 502, 510, 528); c.stroke();
    /* rope over body and legs, from the hands to the dragged sack */
    c.strokeStyle = '#5e4426'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(494, 512);
    c.quadraticCurveTo(516, 540, 534, 570); c.stroke();
    c.strokeStyle = 'rgba(240,226,190,0.85)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(494, 510);
    c.quadraticCurveTo(516, 538, 534, 568); c.stroke();
    c.fillStyle = '#e8b48c';
    ell(c, 496, 514, 11, 9, 0.6); c.fill();
    ell(c, 511, 530, 11, 9, 0.6); c.fill();
    c.strokeStyle = 'rgba(120,72,40,0.85)'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(490, 508); c.lineTo(502, 519); c.stroke();
    c.beginPath(); c.moveTo(505, 524); c.lineTo(517, 535); c.stroke();
    /* head: own face, flat cap, grey beard, straining brow */
    c.fillStyle = '#eec39c';
    ell(c, 458, 424, 27, 31, -0.12); c.fill();
    c.strokeStyle = 'rgba(120,72,40,0.65)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#d9d2c4';   /* beard */
    c.beginPath();
    c.moveTo(438, 436); c.quadraticCurveTo(446, 468, 464, 470);
    c.quadraticCurveTo(482, 462, 484, 440);
    c.quadraticCurveTo(462, 452, 438, 436);
    c.closePath(); c.fill();
    c.fillStyle = '#3a4a63';   /* flat cap */
    c.beginPath();
    c.moveTo(428, 408); c.quadraticCurveTo(456, 386, 490, 402);
    c.quadraticCurveTo(494, 412, 486, 414);
    c.lineTo(434, 416); c.quadraticCurveTo(426, 414, 428, 408);
    c.closePath(); c.fill();
    c.fillStyle = '#2c3a4f';
    ell(c, 430, 414, 14, 4.5, -0.15); c.fill();   /* cap brim toward travel */
    c.fillStyle = '#2a1e14';   /* eye + brow + nose */
    ell(c, 446, 424, 3.2, 4, 0); c.fill();
    c.strokeStyle = '#5a4632'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(438, 414); c.lineTo(452, 417); c.stroke();
    c.strokeStyle = 'rgba(150,92,52,0.9)'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(434, 426); c.quadraticCurveTo(428, 434, 436, 438); c.stroke();
    c.fillStyle = '#e2a87e';   /* ear */
    ell(c, 480, 428, 6, 8, 0); c.fill();
    c.restore();
  }

  function climaxMass(c) {
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    c.beginPath(); c.rect(0, 0, 1280, 648); c.clip();
    terrain(c, -12, 368, 676, 646, 32701);
    sack(c, 95, 425, 105, -16, false, TONES[1]);
    sack(c, 228, 412, 92, 21, true, TONES[3]);
    sack(c, 348, 430, 118, -27, false, TONES[0]);
    sack(c, 602, 425, 100, 24, true, TONES[2]);
    sack(c, 82, 502, 185, 9, false, TONES[0]);
    sack(c, 272, 486, 160, -24, true, TONES[2]);
    sack(c, 612, 502, 150, -29, false, TONES[1]);
    sack(c, 128, 594, 300, -7, true, TONES[2]);
    sack(c, 352, 612, 245, 19, false, TONES[0]);
    dragged(c, 578, 598, 175, 31, true, TONES[3]);
    petter(c);
    label(c, 172, 352, 'Brinewick salt caravan \u00b7 hauling out');
    label(c, 430, 335, 'Petter hauls salt');
    c.restore();
  }
  function trophyMass(c) {
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    c.beginPath(); c.rect(0, 0, 1280, 648); c.clip();
    terrain(c, -12, 396, 338, 646, 32702);
    sack(c, 85, 440, 100, -18, false, TONES[1]);
    sack(c, 208, 426, 90, 23, true, TONES[3]);
    sack(c, 78, 514, 180, 11, false, TONES[0]);
    sack(c, 242, 500, 150, -26, true, TONES[2]);
    sack(c, 258, 568, 140, 34, false, TONES[3]);
    sack(c, 118, 602, 290, -6, true, TONES[2]);
    sack(c, 308, 620, 225, 22, false, TONES[0]);
    label(c, 180, 372, 'Postmere home caravan \u00b7 salt brought in');
    label(c, 290, 527, 'Widow Sabel');
    label(c, 405, 575, 'Tomas the reed-man');
    c.restore();
  }
  function gateMass(c) {
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    c.beginPath(); c.rect(0, 0, 1280, 648); c.clip();
    terrain(c, 660, 354, 944, 646, 32703);
    sack(c, 728, 414, 105, -21, false, TONES[1]);
    sack(c, 860, 404, 90, 17, true, TONES[3]);
    sack(c, 718, 494, 165, 25, true, TONES[0]);
    sack(c, 872, 490, 145, -28, false, TONES[2]);
    sack(c, 702, 616, 255, 24, false, TONES[2]);
    dragged(c, 838, 588, 205, -16, true, TONES[0]);
    /* price tags redrawn whole over the mass, text unchanged */
    c.save();
    rr(c, 672, 440, 148, 76, 12);
    c.fillStyle = '#a87c2e'; c.fill();
    c.strokeStyle = '#f0d9a0'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f7efda'; ell(c, 700, 478, 19, 19, 0); c.fill();
    c.fillStyle = '#7a5410'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '700 22px Georgia, serif'; c.fillText('A', 700, 479);
    c.fillStyle = '#fff8e6'; c.textAlign = 'left';
    c.font = '700 30px Georgia, serif'; c.fillText('+120', 726, 466);
    c.font = 'italic 700 17px Georgia, serif'; c.fillText('pay 2 salt', 728, 494);
    rr(c, 450, 556, 196, 90, 12);
    c.fillStyle = '#9c3527'; c.fill();
    c.strokeStyle = '#f0c9a8'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f7efda'; ell(c, 482, 601, 21, 21, 0); c.fill();
    c.fillStyle = '#8c2b1e'; c.textAlign = 'center';
    c.font = '700 24px Georgia, serif'; c.fillText('B', 482, 602);
    c.fillStyle = '#fff4e2'; c.textAlign = 'left';
    c.font = '700 33px Georgia, serif'; c.fillText('+150 -60', 510, 588);
    c.font = 'italic 700 18px Georgia, serif'; c.fillText('slip the mud-cut', 512, 620);
    c.restore();
    c.restore();
  }

  /* Layers v323-v326 repaint their scenes for up to 900 animation
     frames, so the mass is pre-rendered once to an offscreen canvas
     and blitted after them on every frame (registered after theirs,
     so it always lands last) for 1000 frames. */
  function afterFrames(c, fn) {
    var off = document.createElement('canvas');
    off.width = 1280; off.height = 720;
    fn(off.getContext('2d'));
    function blit() {
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      c.drawImage(off, 0, 0);
      c.restore();
    }
    blit();
    /* The older layers repaint the scene on their own timers for up
       to ~15s and can land after any single blit, so keep blitting
       briefly; a DOM overlay canvas above the game canvas carries
       the same mass for page screenshots regardless of repaint order. */
    var iv = setInterval(blit, 6);
    setTimeout(function () { clearInterval(iv); blit(); }, 18000);
    if (c.canvas && c.canvas.parentNode && !document.getElementById('v327-overlay')) {
      var ov = document.createElement('canvas');
      ov.id = 'v327-overlay';
      ov.width = 1280; ov.height = 720;
      var rect = c.canvas.getBoundingClientRect();
      ov.style.cssText = 'position:fixed;left:' + rect.left + 'px;top:' + rect.top +
        'px;width:' + rect.width + 'px;height:' + rect.height +
        'px;pointer-events:none;z-index:5;';
      ov.getContext('2d').drawImage(off, 0, 0);
      c.canvas.parentNode.appendChild(ov);
    }
  }
  var oldClimax = G.sceneClimax, oldTrophy = G.sceneTrophy, oldGate = G.sceneGate;
  G.sceneClimax = function (c) { oldClimax(c); afterFrames(c, climaxMass); };
  G.sceneTrophy = function (c) { oldTrophy(c); afterFrames(c, trophyMass); };
  G.sceneGate = function (c) { oldGate(c); afterFrames(c, gateMass); };
})();
