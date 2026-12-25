(function () {
  'use strict';
  var G = window.SL3;
  function limb(c, x0, y0, x1, y1, x2, y2, w0, col, shade) {
    c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = w0;
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2); c.stroke();
    c.strokeStyle = shade; c.lineWidth = w0 * 0.42;
    c.beginPath(); c.moveTo(x0 + w0 * 0.22, y0 + 4);
    c.quadraticCurveTo(x1 + w0 * 0.22, y1 + 4, x2 + w0 * 0.1, y2 + 3); c.stroke();
    c.strokeStyle = 'rgba(255,214,150,0.75)'; c.lineWidth = Math.max(2, w0 * 0.14);
    c.beginPath(); c.moveTo(x0 - w0 * 0.34, y0 - 2);
    c.quadraticCurveTo(x1 - w0 * 0.34, y1 - 2, x2 - w0 * 0.2, y2 - 2); c.stroke();
  }
  function hand(c, x, y, s, flip) {
    c.fillStyle = '#eaa87c';
    c.beginPath(); c.ellipse(x, y, 13 * s, 10 * s, flip ? -0.4 : 0.4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(138,74,52,0.85)'; c.lineWidth = 1.8 * s; c.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(x + (flip ? -8 : 8) * s, y - 5 * s + i * 5 * s);
      c.quadraticCurveTo(x + (flip ? -17 : 17) * s, y - 6 * s + i * 5 * s,
                         x + (flip ? -19 : 19) * s, y - 1 * s + i * 5 * s);
      c.stroke();
    }
  }
  /* MARA from behind-left, over-shoulder POV: shoulders fill the
     foreground, head turned three-quarter (cheek, ear, eye visible),
     right arm reaching out with the letter. Base cropped by frame. */
  G.povMara = function (c, cx, baseY, s, handTo) {
    var shW = 312 * s, shY = baseY - 196 * s, headX = cx + 26 * s, headY = shY - 62 * s;
    G.__maraShoulderW = shW;
    G.shadow(c, cx - shW * 0.42, baseY - 4, shW * 1.35, 26 * s, 0.34);
    var g = c.createLinearGradient(cx - shW / 2, 0, cx + shW / 2, 0);
    g.addColorStop(0, '#d94f35'); g.addColorStop(0.45, '#b53424'); g.addColorStop(1, '#7c2317');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(cx - shW * 0.52, baseY);
    c.bezierCurveTo(cx - shW * 0.55, shY + 66 * s, cx - shW * 0.47, shY + 8 * s,
                    cx - shW * 0.30, shY - 16 * s);
    c.quadraticCurveTo(cx - 6 * s, shY - 34 * s, cx + shW * 0.26, shY - 20 * s);
    c.bezierCurveTo(cx + shW * 0.46, shY - 6 * s, cx + shW * 0.5, shY + 70 * s,
                    cx + shW * 0.44, baseY);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,26,18,0.7)'; c.lineWidth = 2.4 * s; c.stroke();
    /* coat fold creases + lit left shoulder plane */
    c.save(); c.clip();
    c.fillStyle = 'rgba(255,196,120,0.30)';
    c.beginPath();
    c.moveTo(cx - shW * 0.52, baseY); c.lineTo(cx - shW * 0.5, shY);
    c.quadraticCurveTo(cx - shW * 0.2, shY - 26 * s, cx - shW * 0.08, shY + 30 * s);
    c.quadraticCurveTo(cx - shW * 0.22, baseY - 60 * s, cx - shW * 0.3, baseY);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(70,18,22,0.34)';
    c.beginPath();
    c.moveTo(cx + shW * 0.2, shY - 18 * s);
    c.quadraticCurveTo(cx + shW * 0.5, shY + 40 * s, cx + shW * 0.44, baseY);
    c.lineTo(cx + shW * 0.16, baseY);
    c.quadraticCurveTo(cx + shW * 0.24, shY + 90 * s, cx + shW * 0.2, shY - 18 * s);
    c.fill();
    c.strokeStyle = 'rgba(74,20,16,0.72)'; c.lineWidth = 4.2 * s; c.lineCap = 'round';
    [-0.3, -0.12, 0.08, 0.26].forEach(function (f, i) {
      c.beginPath();
      c.moveTo(cx + shW * f, shY + (18 + i * 7) * s);
      c.bezierCurveTo(cx + shW * (f - 0.05), shY + 84 * s,
                      cx + shW * (f + 0.04), baseY - 70 * s,
                      cx + shW * (f - 0.02), baseY);
      c.stroke();
    });
    c.strokeStyle = 'rgba(255,214,150,0.6)'; c.lineWidth = 2.2 * s;
    [-0.38, -0.2].forEach(function (f) {
      c.beginPath(); c.moveTo(cx + shW * f, shY + 16 * s);
      c.quadraticCurveTo(cx + shW * (f - 0.04), shY + 96 * s, cx + shW * f, baseY);
      c.stroke();
    });
    c.restore();
    /* belt + hem band grounding the torso volume */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 12 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx - shW * 0.46, baseY - 34 * s);
    c.quadraticCurveTo(cx, baseY - 22 * s, cx + shW * 0.42, baseY - 38 * s); c.stroke();
    c.fillStyle = G.GOLD;
    G.rr(c, cx - 14 * s, baseY - 42 * s, 28 * s, 18 * s, 4 * s); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 2 * s; c.stroke();
    /* satchel strap diagonal across the back + satchel at left hip */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 13 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx + shW * 0.3, shY + 6 * s);
    c.lineTo(cx - shW * 0.34, baseY - 58 * s); c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.65)'; c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(cx + shW * 0.3 - 5 * s, shY + 4 * s);
    c.lineTo(cx - shW * 0.34 - 5 * s, baseY - 60 * s); c.stroke();
    c.fillStyle = '#7a4c2a';
    G.rr(c, cx - shW * 0.5, baseY - 92 * s, 74 * s, 62 * s, 8 * s); c.fill();
    c.strokeStyle = '#4a2c18'; c.lineWidth = 2.4 * s; c.stroke();
    c.fillStyle = '#96683a'; c.fillRect(cx - shW * 0.5, baseY - 92 * s, 74 * s, 20 * s);
    G.letter(c, cx - shW * 0.5 + 37 * s, baseY - 98 * s, 44 * s, -0.12);
    /* braid down the back */
    c.strokeStyle = '#2b1c16'; c.lineWidth = 15 * s;
    c.beginPath(); c.moveTo(headX - 22 * s, headY + 26 * s);
    c.bezierCurveTo(cx - 34 * s, shY + 44 * s, cx - 8 * s, shY + 96 * s, cx - 26 * s, shY + 148 * s);
    c.stroke();
    c.strokeStyle = 'rgba(255,196,120,0.5)'; c.lineWidth = 3.4 * s;
    c.beginPath(); c.moveTo(headX - 30 * s, headY + 26 * s);
    c.bezierCurveTo(cx - 42 * s, shY + 44 * s, cx - 16 * s, shY + 96 * s, cx - 34 * s, shY + 146 * s);
    c.stroke();
    c.fillStyle = G.GOLD;
    c.beginPath(); c.arc(cx - 26 * s, shY + 152 * s, 7 * s, 0, Math.PI * 2); c.fill();
    /* scarf knot at neck, tails streaming left */
    c.fillStyle = '#d94f6a';
    c.beginPath();
    c.moveTo(headX - 30 * s, headY + 38 * s);
    c.quadraticCurveTo(cx - shW * 0.52, shY + 6 * s, cx - shW * 0.62, shY + 34 * s);
    c.quadraticCurveTo(cx - shW * 0.4, shY + 44 * s, headX - 18 * s, headY + 52 * s);
    c.closePath(); c.fill();
    c.fillStyle = '#f2b63c';
    c.beginPath(); c.ellipse(headX - 16 * s, headY + 44 * s, 30 * s, 13 * s, -0.25, 0, Math.PI * 2); c.fill();
    /* head three-quarter from behind: hair mass left/back, cheek right */
    c.fillStyle = '#f0b98a';
    c.beginPath();
    c.moveTo(headX - 30 * s, headY - 34 * s);
    c.bezierCurveTo(headX + 26 * s, headY - 44 * s, headX + 44 * s, headY - 12 * s,
                    headX + 40 * s, headY + 14 * s);
    c.quadraticCurveTo(headX + 48 * s, headY + 20 * s, headX + 38 * s, headY + 26 * s);
    c.bezierCurveTo(headX + 30 * s, headY + 46 * s, headX + 2 * s, headY + 50 * s,
                    headX - 18 * s, headY + 40 * s);
    c.bezierCurveTo(headX - 40 * s, headY + 22 * s, headX - 42 * s, headY - 16 * s,
                    headX - 30 * s, headY - 34 * s);
    c.closePath(); c.fill();
    /* hair sweeping over back of head, lit rim left */
    var hg = c.createLinearGradient(headX - 44 * s, 0, headX + 30 * s, 0);
    hg.addColorStop(0, '#4a2c1e'); hg.addColorStop(0.6, '#2b1c16'); hg.addColorStop(1, '#1c110c');
    c.fillStyle = hg;
    c.beginPath();
    c.moveTo(headX - 42 * s, headY + 30 * s);
    c.bezierCurveTo(headX - 50 * s, headY - 26 * s, headX - 18 * s, headY - 48 * s,
                    headX + 14 * s, headY - 44 * s);
    c.bezierCurveTo(headX + 30 * s, headY - 40 * s, headX + 34 * s, headY - 26 * s,
                    headX + 26 * s, headY - 14 * s);
    c.bezierCurveTo(headX + 6 * s, headY - 26 * s, headX - 8 * s, headY - 6 * s,
                    headX - 12 * s, headY + 16 * s);
    c.quadraticCurveTo(headX - 26 * s, headY + 38 * s, headX - 42 * s, headY + 30 * s);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,196,120,0.85)'; c.lineWidth = 3.4 * s;
    c.beginPath();
    c.moveTo(headX - 42 * s, headY + 24 * s);
    c.bezierCurveTo(headX - 50 * s, headY - 24 * s, headX - 20 * s, headY - 46 * s,
                    headX + 10 * s, headY - 44 * s);
    c.stroke();
    /* ear, eye looking right, brow, cheek blush, mouth hint */
    c.fillStyle = '#eaa87c';
    c.beginPath(); c.ellipse(headX - 2 * s, headY + 8 * s, 8 * s, 11 * s, 0.1, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(138,74,52,0.8)'; c.lineWidth = 1.8 * s;
    c.beginPath(); c.arc(headX - 2 * s, headY + 8 * s, 4.6 * s, -1, 1.6); c.stroke();
    c.fillStyle = '#241611';
    c.beginPath(); c.ellipse(headX + 27 * s, headY + 2 * s, 3.4 * s, 4.4 * s, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#241611'; c.lineWidth = 3 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(headX + 19 * s, headY - 8 * s);
    c.quadraticCurveTo(headX + 28 * s, headY - 11 * s, headX + 36 * s, headY - 7 * s); c.stroke();
    c.save(); c.globalAlpha = 0.45; c.fillStyle = '#e86a5a';
    c.beginPath(); c.ellipse(headX + 24 * s, headY + 18 * s, 9 * s, 5.4 * s, -0.2, 0, Math.PI * 2); c.fill();
    c.restore();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2.4 * s;
    c.beginPath(); c.arc(headX + 30 * s, headY + 28 * s, 7 * s, 0.3, 1.7); c.stroke();
    /* wide hat tilted, seen from behind-above */
    c.save(); c.translate(headX - 4 * s, headY - 38 * s); c.rotate(-0.1);
    c.fillStyle = '#3a2a20';
    c.beginPath(); c.ellipse(0, 0, 76 * s, 17 * s, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#5d4230';
    c.beginPath(); c.ellipse(-8 * s, -3 * s, 66 * s, 13 * s, 0, Math.PI, Math.PI * 2); c.fill();
    var cg2 = c.createLinearGradient(-34 * s, 0, 34 * s, 0);
    cg2.addColorStop(0, '#6d4c34'); cg2.addColorStop(1, '#38261a');
    c.fillStyle = cg2;
    c.beginPath();
    c.moveTo(-36 * s, -2 * s);
    c.bezierCurveTo(-34 * s, -34 * s, -14 * s, -46 * s, 2 * s, -46 * s);
    c.bezierCurveTo(24 * s, -46 * s, 36 * s, -30 * s, 36 * s, -2 * s);
    c.quadraticCurveTo(0, 6 * s, -36 * s, -2 * s);
    c.closePath(); c.fill();
    c.fillStyle = G.GOLD; c.fillRect(-36 * s, -13 * s, 72 * s, 9 * s);
    c.restore();
    /* reaching right arm to the letter */
    if (handTo) {
      limb(c, cx + shW * 0.34, shY + 34 * s,
           (cx + handTo[0]) / 2 + 26 * s, (shY + handTo[1]) / 2 + 30 * s,
           handTo[0], handTo[1], 40 * s, '#b53424', 'rgba(90,26,18,0.55)');
      c.fillStyle = '#fdf0d4';
      c.beginPath(); c.ellipse(handTo[0] - 8 * s, handTo[1] + 2 * s, 12 * s, 16 * s, 0.7, 0, Math.PI * 2); c.fill();
      hand(c, handTo[0] + 6 * s, handTo[1], s, false);
    }
    return { shoulderW: shW, head: [headX, headY] };
  };
  /* recipient three-quarter: slanted shoulders, coat opening diagonal,
     one boot forward, arm reaching left to take the letter. */
  G.recipient332 = function (c, cx, baseY, h, coat, dark, handTo, opts) {
    opts = opts || {};
    var u = h / 250, shY = baseY - h * 0.72, headY = baseY - h * 0.88;
    G.shadow(c, cx - 52 * u, baseY, 210 * u, 20 * u, 0.34);
    /* legs: one forward, one back — not a symmetric robe */
    limb(c, cx - 14 * u, baseY - h * 0.34, cx - 34 * u, baseY - h * 0.17,
         cx - 44 * u, baseY - 8 * u, 26 * u, '#2c3e4a', 'rgba(16,28,38,0.6)');
    limb(c, cx + 20 * u, baseY - h * 0.34, cx + 40 * u, baseY - h * 0.18,
         cx + 34 * u, baseY - 8 * u, 26 * u, '#22323e', 'rgba(16,28,38,0.6)');
    c.fillStyle = '#3d2a20';
    G.rr(c, cx - 66 * u, baseY - 14 * u, 44 * u, 14 * u, 5 * u); c.fill();
    G.rr(c, cx + 14 * u, baseY - 14 * u, 46 * u, 14 * u, 5 * u); c.fill();
    /* coat torso, shoulders slanted toward Mara (left lower) */
    var g = c.createLinearGradient(cx - 70 * u, 0, cx + 76 * u, 0);
    g.addColorStop(0, coat); g.addColorStop(0.55, coat); g.addColorStop(1, dark);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(cx - 62 * u, baseY - h * 0.3);
    c.bezierCurveTo(cx - 72 * u, shY + 30 * u, cx - 58 * u, shY - 2 * u, cx - 34 * u, shY - 12 * u);
    c.quadraticCurveTo(cx + 6 * u, shY - 26 * u, cx + 44 * u, shY - 16 * u);
    c.bezierCurveTo(cx + 72 * u, shY + 6 * u, cx + 76 * u, baseY - h * 0.42, cx + 64 * u, baseY - h * 0.28);
    c.quadraticCurveTo(cx, baseY - h * 0.2, cx - 62 * u, baseY - h * 0.3);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(24,20,30,0.65)'; c.lineWidth = 2.4 * u; c.stroke();
    c.save(); c.clip();
    c.fillStyle = 'rgba(255,220,160,0.28)';
    c.beginPath(); c.moveTo(cx - 70 * u, baseY); c.lineTo(cx - 58 * u, shY);
    c.quadraticCurveTo(cx - 20 * u, shY - 14 * u, cx - 12 * u, baseY - h * 0.3);
    c.lineTo(cx - 30 * u, baseY); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(20,18,30,0.5)'; c.lineWidth = 3 * u; c.lineCap = 'round';
    [-34, -8, 22, 46].forEach(function (f) {
      c.beginPath(); c.moveTo(cx + f * u, shY + 26 * u);
      c.quadraticCurveTo(cx + (f - 6) * u, baseY - h * 0.46, cx + (f + 2) * u, baseY - h * 0.27);
      c.stroke();
    });
    c.restore();
    /* diagonal coat opening + buttons + belt */
    c.strokeStyle = 'rgba(253,240,212,0.9)'; c.lineWidth = 4 * u;
    c.beginPath(); c.moveTo(cx - 6 * u, shY - 8 * u);
    c.quadraticCurveTo(cx + 8 * u, baseY - h * 0.5, cx + 2 * u, baseY - h * 0.28); c.stroke();
    c.fillStyle = G.GOLD;
    [0.6, 0.5, 0.4].forEach(function (t) {
      c.beginPath(); c.arc(cx + 12 * u, baseY - h * t, 4.4 * u, 0, Math.PI * 2); c.fill();
    });
    c.strokeStyle = '#5d3b26'; c.lineWidth = 10 * u;
    c.beginPath(); c.moveTo(cx - 58 * u, baseY - h * 0.42);
    c.quadraticCurveTo(cx, baseY - h * 0.38, cx + 62 * u, baseY - h * 0.44); c.stroke();
    /* far arm down holding ledger / rope */
    limb(c, cx + 52 * u, shY + 16 * u, cx + 82 * u, baseY - h * 0.5,
         cx + 70 * u, baseY - h * 0.34, 30 * u, coat, 'rgba(20,18,30,0.5)');
    hand(c, cx + 68 * u, baseY - h * 0.32, u, false);
    if (opts.ledger) {
      c.save(); c.translate(cx + 66 * u, baseY - h * 0.3); c.rotate(0.16);
      c.fillStyle = '#fdf6e0'; c.fillRect(-26 * u, -19 * u, 52 * u, 38 * u);
      c.strokeStyle = '#8a5a33'; c.lineWidth = 2.4 * u; c.strokeRect(-26 * u, -19 * u, 52 * u, 38 * u);
      c.strokeStyle = 'rgba(23,48,58,0.7)'; c.lineWidth = 1.8 * u;
      [-9, 0, 9].forEach(function (ly) {
        c.beginPath(); c.moveTo(-19 * u, ly * u); c.lineTo(19 * u, ly * u); c.stroke();
      });
      c.restore();
    }
    /* head three-quarter looking left toward Mara */
    c.fillStyle = '#e8a87c';
    c.beginPath();
    c.moveTo(cx - 34 * u, headY - 26 * u);
    c.bezierCurveTo(cx - 8 * u, headY - 44 * u, cx + 30 * u, headY - 38 * u, cx + 36 * u, headY - 8 * u);
    c.bezierCurveTo(cx + 40 * u, headY + 22 * u, cx + 18 * u, headY + 42 * u, cx - 4 * u, headY + 42 * u);
    c.quadraticCurveTo(cx - 30 * u, headY + 40 * u, cx - 38 * u, headY + 18 * u);
    c.quadraticCurveTo(cx - 48 * u, headY + 12 * u, cx - 38 * u, headY + 4 * u);
    c.bezierCurveTo(cx - 42 * u, headY - 10 * u, cx - 40 * u, headY - 18 * u, cx - 34 * u, headY - 26 * u);
    c.closePath(); c.fill();
    /* shade plane on the far cheek (light from left) */
    c.save(); c.globalAlpha = 0.32; c.fillStyle = '#9a5a3c';
    c.beginPath();
    c.moveTo(cx + 14 * u, headY - 34 * u);
    c.bezierCurveTo(cx + 34 * u, headY - 24 * u, cx + 40 * u, headY + 10 * u, cx + 26 * u, headY + 36 * u);
    c.quadraticCurveTo(cx + 16 * u, headY + 6 * u, cx + 14 * u, headY - 34 * u);
    c.fill(); c.restore();
    c.fillStyle = '#eaa87c';
    c.beginPath(); c.ellipse(cx + 30 * u, headY + 6 * u, 7 * u, 10 * u, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#241611';
    c.beginPath(); c.ellipse(cx - 18 * u, headY + 2 * u, 3.4 * u, 4.4 * u, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(cx + 8 * u, headY + 1 * u, 3 * u, 4 * u, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#241611'; c.lineWidth = 3 * u; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx - 27 * u, headY - 8 * u);
    c.quadraticCurveTo(cx - 17 * u, headY - 12 * u, cx - 8 * u, headY - 8 * u); c.stroke();
    c.beginPath(); c.moveTo(cx + 1 * u, headY - 9 * u);
    c.quadraticCurveTo(cx + 10 * u, headY - 12 * u, cx + 17 * u, headY - 8 * u); c.stroke();
    c.strokeStyle = 'rgba(138,74,52,0.85)'; c.lineWidth = 2.2 * u;
    c.beginPath(); c.moveTo(cx - 10 * u, headY + 6 * u);
    c.quadraticCurveTo(cx - 14 * u, headY + 16 * u, cx - 8 * u, headY + 19 * u); c.stroke();
    c.save(); c.globalAlpha = 0.4; c.fillStyle = '#e86a5a';
    c.beginPath(); c.ellipse(cx - 22 * u, headY + 17 * u, 8 * u, 5 * u, 0.2, 0, Math.PI * 2); c.fill();
    c.restore();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2.6 * u;
    c.beginPath(); c.arc(cx - 12 * u, headY + 24 * u, 9 * u, 0.25, 2.2); c.stroke();
    if (opts.beard) {
      c.fillStyle = 'rgba(60,44,36,0.9)';
      c.beginPath();
      c.moveTo(cx - 34 * u, headY + 14 * u);
      c.quadraticCurveTo(cx - 6 * u, headY + 58 * u, cx + 26 * u, headY + 30 * u);
      c.quadraticCurveTo(cx + 6 * u, headY + 40 * u, cx - 16 * u, headY + 34 * u);
      c.quadraticCurveTo(cx - 30 * u, headY + 28 * u, cx - 34 * u, headY + 14 * u);
      c.fill();
    }
    /* hat tilted, brim asymmetric */
    c.save(); c.translate(cx + 2 * u, headY - 34 * u); c.rotate(0.09);
    c.fillStyle = '#2e2622';
    c.beginPath(); c.ellipse(0, 0, 68 * u, 15 * u, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,220,160,0.35)';
    c.beginPath(); c.ellipse(-14 * u, -3 * u, 50 * u, 10 * u, 0, Math.PI, Math.PI * 2); c.fill();
    var hg = c.createLinearGradient(-32 * u, 0, 32 * u, 0);
    hg.addColorStop(0, '#54423a'); hg.addColorStop(1, '#241a16');
    c.fillStyle = hg;
    c.beginPath();
    c.moveTo(-33 * u, -2 * u);
    c.bezierCurveTo(-32 * u, -38 * u, -12 * u, -50 * u, 4 * u, -50 * u);
    c.bezierCurveTo(26 * u, -50 * u, 34 * u, -32 * u, 33 * u, -2 * u);
    c.quadraticCurveTo(0, 5 * u, -33 * u, -2 * u);
    c.closePath(); c.fill();
    c.fillStyle = opts.hatBand || G.GOLD; c.fillRect(-33 * u, -14 * u, 66 * u, 9 * u);
    c.restore();
    /* reaching arm to the letter (drawn last, over coat) */
    if (handTo) {
      limb(c, cx - 48 * u, shY + 22 * u,
           (cx + handTo[0]) / 2 - 20 * u, (shY + handTo[1]) / 2 + 26 * u,
           handTo[0], handTo[1], 32 * u, coat, 'rgba(20,18,30,0.5)');
      c.fillStyle = '#fdf0d4';
      c.beginPath(); c.ellipse(handTo[0] + 8 * u, handTo[1] + 2 * u, 10 * u, 14 * u, -0.7, 0, Math.PI * 2); c.fill();
      hand(c, handTo[0] - 6 * u, handTo[1], u, true);
    }
  };
  /* small background keeper, three-quarter, for depth crowds */
  G.smallFigure = function (c, x, y, h, coat, seed) {
    var u = h / 120, r = G.rng(seed), lean = (r() - 0.5) * 10 * u;
    G.shadow(c, x - 20 * u, y, 84 * u, 10 * u, 0.3);
    var g = c.createLinearGradient(x - 26 * u, 0, x + 26 * u, 0);
    g.addColorStop(0, coat); g.addColorStop(1, '#33222e');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - 15 * u + lean, y - h * 0.72);
    c.quadraticCurveTo(x + lean, y - h * 0.8, x + 16 * u + lean, y - h * 0.7);
    c.quadraticCurveTo(x + 26 * u, y - h * 0.3, x + 22 * u, y);
    c.lineTo(x - 24 * u, y);
    c.quadraticCurveTo(x - 26 * u, y - h * 0.34, x - 15 * u + lean, y - h * 0.72);
    c.closePath(); c.fill();
    c.strokeStyle = G.GOLD; c.lineWidth = 4.4 * u;
    c.beginPath(); c.moveTo(x - 17 * u, y - h * 0.48); c.lineTo(x + 19 * u, y - h * 0.42); c.stroke();
    limb(c, x + 14 * u + lean, y - h * 0.66, x + 34 * u, y - h * 0.78,
         x + 38 * u, y - h * 0.94, 10 * u, coat, 'rgba(20,18,30,0.5)');
    c.fillStyle = '#e8a87c';
    c.beginPath(); c.arc(x + lean, y - h * 0.86, 14 * u, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#241611';
    c.beginPath(); c.arc(x + lean - 5 * u, y - h * 0.87, 1.9 * u, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x + lean + 4 * u, y - h * 0.87, 1.9 * u, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f2e3c2';
    c.beginPath(); c.ellipse(x + lean, y - h * 0.95, 25 * u, 6 * u, -0.06, 0, Math.PI * 2); c.fill();
    c.fillStyle = coat;
    c.beginPath(); c.ellipse(x + lean, y - h * 0.99, 14 * u, 8.4 * u, 0, Math.PI, Math.PI * 2); c.fill();
  };
  /* the handed-over envelope, large and readable, seal centre */
  G.bigLetter = function (c, x, y, w, rot, wet) {
    c.save(); c.translate(x, y); c.rotate(rot || -0.06);
    c.shadowColor = 'rgba(40,24,20,0.45)'; c.shadowBlur = 10; c.shadowOffsetY = 5;
    c.fillStyle = wet ? '#e8ddc2' : '#fff8e8';
    c.fillRect(-w / 2, -w * 0.31, w, w * 0.62);
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#a63d2c'; c.lineWidth = 2.6;
    c.strokeRect(-w / 2, -w * 0.31, w, w * 0.62);
    c.beginPath();
    c.moveTo(-w / 2, -w * 0.31); c.lineTo(0, w * 0.08); c.lineTo(w / 2, -w * 0.31);
    c.moveTo(-w / 2, w * 0.31); c.lineTo(-w * 0.14, -w * 0.02);
    c.moveTo(w / 2, w * 0.31); c.lineTo(w * 0.14, -w * 0.02);
    c.stroke();
    if (wet) {
      c.fillStyle = 'rgba(42,157,176,0.4)';
      c.beginPath(); c.ellipse(-w * 0.2, w * 0.14, w * 0.3, w * 0.15, 0.2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(42,157,176,0.85)'; c.lineWidth = 3; c.lineCap = 'round';
      [-0.3, 0, 0.3].forEach(function (f) {
        c.beginPath(); c.moveTo(w * f, w * 0.31); c.lineTo(w * f, w * 0.44); c.stroke();
      });
    }
    c.fillStyle = '#c0392b';
    c.beginPath(); c.arc(0, w * 0.06, w * 0.115, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7e2418'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fff3d6';
    c.font = '800 ' + (w * 0.13) + 'px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('S', 0, w * 0.07);
    /* both hands gripping the envelope edges, in front */
    [-1, 1].forEach(function (sgn) {
      c.fillStyle = '#eaa87c';
      c.beginPath();
      c.ellipse(sgn * (w / 2 - 3), w * 0.02, w * 0.085, w * 0.11, sgn * 0.35, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(138,74,52,0.85)'; c.lineWidth = 1.8; c.lineCap = 'round';
      for (var i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(sgn * (w / 2 - 8), -w * 0.05 + i * w * 0.07);
        c.quadraticCurveTo(sgn * (w / 2 - w * 0.1), -w * 0.04 + i * w * 0.07,
                           sgn * (w / 2 - w * 0.13), w * 0.01 + i * w * 0.07);
        c.stroke();
      }
    });
    c.restore();
  };
})();
