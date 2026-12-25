// v3.23 lever 1+3: restore living MASS (salt caravan, foreground sacks,
// layered reeds, saturated terrain) and fill the trophy yard / house volume.
// Light comes from the LEFT in every frame: every shadow falls to the right.
// Drawn as a pixel-space overlay after the base scene, so the priced tags,
// panels, minimap and scope-proof lines of v3.22 stay exactly where they were.
(function () {
  'use strict';
  // Deterministic grain/reed scatter: same picture on every render.
  let seed = 20261225;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  // Long soft shadow thrown to the right of an object standing at (x, gy).
  function groundShadow(ctx, x, gy, w, alpha) {
    const g = ctx.createLinearGradient(x, gy, x + w, gy);
    g.addColorStop(0, 'rgba(74,48,28,' + alpha + ')');
    g.addColorStop(1, 'rgba(74,48,28,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, gy, w / 2, w * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // One salt sack: bulging body, tied neck, seam curve, lit left / shaded right.
  function sack(ctx, x, y, w, h, tone) {
    groundShadow(ctx, x + w * 0.2, y + h + 4, w * 1.15, 0.30);
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, tone[0]); g.addColorStop(0.55, tone[1]); g.addColorStop(1, tone[2]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.10, y + h);
    ctx.bezierCurveTo(x - w * 0.06, y + h * 0.55, x + w * 0.08, y + h * 0.26, x + w * 0.30, y + h * 0.15);
    ctx.lineTo(x + w * 0.36, y + h * 0.03); ctx.lineTo(x + w * 0.66, y + h * 0.03);
    ctx.lineTo(x + w * 0.72, y + h * 0.15);
    ctx.bezierCurveTo(x + w * 0.94, y + h * 0.26, x + w * 1.06, y + h * 0.55, x + w * 0.92, y + h);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(122,84,44,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
    // tied neck + seam + salt dust on the lit shoulder
    ctx.strokeStyle = 'rgba(110,72,36,0.8)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x + w * 0.30, y + h * 0.16); ctx.quadraticCurveTo(x + w * 0.51, y + h * 0.24, x + w * 0.72, y + h * 0.16); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,104,58,0.45)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x + w * 0.50, y + h * 0.24); ctx.quadraticCurveTo(x + w * 0.44, y + h * 0.60, x + w * 0.50, y + h * 0.96); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,104,58,0.4)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x + w * 0.08, y + h * 0.62);
    ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.72, x + w * 0.94, y + h * 0.60); ctx.stroke();
    ctx.fillStyle = 'rgba(190,146,84,0.55)';
    ctx.beginPath(); ctx.moveTo(x + w * 0.36, y + h * 0.04); ctx.lineTo(x + w * 0.66, y + h * 0.04);
    ctx.lineTo(x + w * 0.58, y + h * 0.15); ctx.lineTo(x + w * 0.42, y + h * 0.15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,252,240,0.5)';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(x + w * (0.16 + rnd() * 0.3), y + h * (0.3 + rnd() * 0.55), 1.4 + rnd() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const SACK_TONES = [
    ['#f2dfba', '#e2c48c', '#b78f4e'],
    ['#ecd6ac', '#d9b878', '#a87f42'],
    ['#f6e6c4', '#e8cc96', '#c09a58'],
  ];
  // A stacked pile: bottom row, then a smaller row seated in the hollows.
  function sackPile(ctx, x, gy, w, rows, s) {
    const sw = w / 3, sh = sw * 0.80;
    for (let r = 0; r < rows; r++) {
      const n = 3 - (r > 1 ? 1 : 0);
      const off = (3 - n) * sw * 0.5 + (r % 2) * sw * 0.14;
      for (let i = 0; i < n; i++) {
        sack(ctx, x + off + i * sw * 0.94, gy - sh * (r + 1) + r * sh * 0.30, sw, sh, SACK_TONES[(i + r + s) % 3]);
      }
    }
  }
  // Layered salt-grass / reed cluster. Far = pale + thin, near = dark + tall.
  function reeds(ctx, x, gy, w, h, tone, alpha, count) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const bx = x + rnd() * w, lean = (rnd() - 0.32) * h * 0.34, hh = h * (0.55 + rnd() * 0.5);
      ctx.strokeStyle = tone; ctx.lineWidth = 1.6 + rnd() * 2.2;
      ctx.beginPath(); ctx.moveTo(bx, gy);
      ctx.quadraticCurveTo(bx + lean * 0.3, gy - hh * 0.6, bx + lean, gy - hh); ctx.stroke();
      if (rnd() > 0.55) { // seed head catching the left light
        ctx.fillStyle = 'rgba(226,178,96,0.9)';
        ctx.beginPath(); ctx.ellipse(bx + lean, gy - hh, 2.6, 7, lean * 0.01, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }
  // Small named-person tag, same navy pill language as the base scene.
  function nameTag(ctx, x, y, text) {
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(text).width + 22;
    ctx.fillStyle = 'rgba(18,42,58,0.92)'; rr(ctx, x, y, w, 26, 13); ctx.fill();
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#fdf6e3'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    ctx.fillText(text, x + w / 2, y + 14); ctx.textAlign = 'left';
    return w;
  }
  // Two-wheel salt cart: spoked wheels, plank bed, stacked sacks, side shadow.
  function cart(ctx, x, gy, s, toneShift) {
    const bedW = 210 * s, bedY = gy - 92 * s, wheelR = 40 * s;
    groundShadow(ctx, x + 10 * s, gy + 6 * s, bedW * 1.25, 0.34);
    // sacks heaped on the bed, two rows deep
    sack(ctx, x + 4 * s, bedY - 58 * s, 70 * s, 62 * s, SACK_TONES[toneShift % 3]);
    sack(ctx, x + 68 * s, bedY - 62 * s, 72 * s, 66 * s, SACK_TONES[(toneShift + 1) % 3]);
    sack(ctx, x + 136 * s, bedY - 56 * s, 68 * s, 60 * s, SACK_TONES[(toneShift + 2) % 3]);
    sack(ctx, x + 34 * s, bedY - 104 * s, 66 * s, 58 * s, SACK_TONES[(toneShift + 2) % 3]);
    sack(ctx, x + 100 * s, bedY - 108 * s, 68 * s, 60 * s, SACK_TONES[toneShift % 3]);
    // plank bed with lit top edge and shaded right end
    const bg = ctx.createLinearGradient(x, bedY, x, bedY + 30 * s);
    bg.addColorStop(0, '#a9713d'); bg.addColorStop(1, '#7c4f27');
    ctx.fillStyle = bg; rr(ctx, x, bedY, bedW, 30 * s, 5 * s); ctx.fill();
    ctx.strokeStyle = 'rgba(70,42,18,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.strokeStyle = 'rgba(70,42,18,0.45)';
    for (let i = 1; i < 6; i++) {
      ctx.beginPath(); ctx.moveTo(x + bedW * i / 6, bedY + 3 * s); ctx.lineTo(x + bedW * i / 6, bedY + 27 * s); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,226,160,0.75)'; ctx.fillRect(x + 3 * s, bedY + 2 * s, bedW - 6 * s, 3 * s);
    // shafts reaching right toward the puller
    ctx.strokeStyle = '#6e4520'; ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + bedW - 6 * s, bedY + 16 * s); ctx.lineTo(x + bedW + 62 * s, bedY + 44 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + bedW - 6 * s, bedY + 26 * s); ctx.lineTo(x + bedW + 58 * s, bedY + 62 * s); ctx.stroke();
    // spoked wheels, hub lit from the left
    [x + 46 * s, x + bedW - 46 * s].forEach(function (cx) {
      const cy = gy - wheelR + 4 * s;
      ctx.strokeStyle = '#5d3a1a'; ctx.lineWidth = 7 * s;
      ctx.beginPath(); ctx.arc(cx, cy, wheelR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,220,150,0.55)'; ctx.lineWidth = 2.4 * s;
      ctx.beginPath(); ctx.arc(cx, cy, wheelR, Math.PI * 0.75, Math.PI * 1.35); ctx.stroke();
      ctx.strokeStyle = '#7c5228'; ctx.lineWidth = 3.4 * s;
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + 0.4;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * wheelR * 0.94, cy + Math.sin(a) * wheelR * 0.94); ctx.stroke();
      }
      ctx.fillStyle = '#8a5a2c'; ctx.beginPath(); ctx.arc(cx, cy, 9 * s, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8bd76'; ctx.beginPath(); ctx.arc(cx - 3 * s, cy - 3 * s, 3.4 * s, 0, Math.PI * 2); ctx.fill();
    });
  }
  // A hauler leaning into the shafts: named, mid-stride, shadow to the right.
  function hauler(ctx, x, gy, s, coat, hat) {
    groundShadow(ctx, x - 6 * s, gy + 4 * s, 86 * s, 0.32);
    ctx.lineCap = 'round';
    // legs mid-stride
    ctx.strokeStyle = '#3d4a55'; ctx.lineWidth = 14 * s;
    ctx.beginPath(); ctx.moveTo(x, gy - 58 * s); ctx.lineTo(x + 20 * s, gy - 26 * s); ctx.lineTo(x + 30 * s, gy - 2 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, gy - 58 * s); ctx.lineTo(x - 18 * s, gy - 30 * s); ctx.lineTo(x - 30 * s, gy - 4 * s); ctx.stroke();
    // leaning torso with shaded right side
    const tg = ctx.createLinearGradient(x - 20 * s, 0, x + 26 * s, 0);
    tg.addColorStop(0, coat[0]); tg.addColorStop(1, coat[1]);
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(x - 22 * s, gy - 50 * s); ctx.quadraticCurveTo(x - 8 * s, gy - 110 * s, x + 14 * s, gy - 120 * s);
    ctx.quadraticCurveTo(x + 36 * s, gy - 98 * s, x + 24 * s, gy - 48 * s);
    ctx.quadraticCurveTo(x, gy - 38 * s, x - 22 * s, gy - 50 * s); ctx.closePath(); ctx.fill();
    // arms reaching back to the shafts
    ctx.strokeStyle = coat[1]; ctx.lineWidth = 9 * s;
    ctx.beginPath(); ctx.moveTo(x + 8 * s, gy - 104 * s); ctx.lineTo(x - 26 * s, gy - 74 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 12 * s, gy - 96 * s); ctx.lineTo(x - 20 * s, gy - 60 * s); ctx.stroke();
    // head + wide hat, face lit from the left
    ctx.fillStyle = '#f2c49b'; ctx.beginPath(); ctx.arc(x + 20 * s, gy - 130 * s, 19 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(160,96,54,0.35)';
    ctx.beginPath(); ctx.arc(x + 28 * s, gy - 128 * s, 14 * s, -0.9, 1.2); ctx.fill();
    ctx.fillStyle = hat;
    ctx.beginPath(); ctx.ellipse(x + 19 * s, gy - 145 * s, 32 * s, 8 * s, -0.08, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 19 * s, gy - 152 * s, 17 * s, 11 * s, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c2118'; ctx.beginPath(); ctx.arc(x + 29 * s, gy - 130 * s, 2.6 * s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120,66,40,0.8)'; ctx.lineWidth = 2 * s;
    ctx.beginPath(); ctx.arc(x + 26 * s, gy - 120 * s, 6 * s, 0.2, 1.6); ctx.stroke();
  }
  window.__v323 = { rr, groundShadow, sack, sackPile, reeds, nameTag, cart, hauler, rnd };
})();

// ---- scene mass: climax caravan field + trophy yard/house volume ----
(function () {
  'use strict';
  const H = window.__v323;
  function climax(ctx) {
    // Saturated salt-cream/ochre terrain wash over the washed-out middle
    // ground only (stops before the right panel at x=945, under the tags).
    const tg = ctx.createLinearGradient(0, 282, 0, 645);
    tg.addColorStop(0, 'rgba(226,168,84,0)');
    tg.addColorStop(0.12, 'rgba(226,168,84,0.16)');
    tg.addColorStop(0.55, 'rgba(214,146,64,0.20)');
    tg.addColorStop(1, 'rgba(196,124,54,0.24)');
    ctx.fillStyle = tg; ctx.fillRect(0, 282, 945, 363);
    // Soft cloud-shadow masses replacing the flat scallop band: warm grey
    // bellies with a lit rim, drifting right of the sun.
    [[430, 150, 210, 46], [640, 196, 250, 52], [330, 232, 190, 40], [790, 120, 170, 38]].forEach(function (c) {
      const g = ctx.createRadialGradient(c[0] - c[2] * 0.3, c[1] - 14, 10, c[0], c[1], c[2]);
      g.addColorStop(0, 'rgba(255,248,228,0.30)');
      g.addColorStop(0.65, 'rgba(206,186,158,0.20)');
      g.addColorStop(1, 'rgba(180,158,128,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(c[0], c[1], c[2], c[3], 0, 0, Math.PI * 2); ctx.fill();
    });
    // Ochre hill mounds on the horizon: saturated terrain, soft shadow side.
    [[470, 372, 240, 58], [730, 378, 280, 64], [150, 366, 220, 48]].forEach(function (m) {
      const g = ctx.createLinearGradient(m[0] - m[2], 0, m[0] + m[2], 0);
      g.addColorStop(0, 'rgba(232,182,102,0.50)');
      g.addColorStop(0.6, 'rgba(214,158,84,0.42)');
      g.addColorStop(1, 'rgba(178,124,62,0.40)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(m[0], m[1], m[2], m[3], 0, Math.PI, Math.PI * 2); ctx.fill();
    });
    // Far reed band, pale with distance, filling the empty middle horizon.
    H.reeds(ctx, 350, 372, 300, 92, '#a8a06a', 0.55, 90);
    H.reeds(ctx, 620, 386, 320, 84, '#9c945e', 0.6, 90);
    H.reeds(ctx, 30, 360, 300, 70, '#a8a06a', 0.45, 60);
    // Wet mudcut ribbon with body: dark track + sky shine, running from the
    // foreground sacks up behind the caravan, left of Mara's legs.
    ctx.beginPath();
    ctx.moveTo(272, 645); ctx.quadraticCurveTo(330, 545, 430, 468);
    ctx.quadraticCurveTo(500, 430, 560, 424); ctx.lineTo(600, 448);
    ctx.quadraticCurveTo(500, 478, 400, 540); ctx.quadraticCurveTo(330, 600, 352, 645);
    ctx.closePath();
    const mg = ctx.createLinearGradient(150, 645, 600, 424);
    mg.addColorStop(0, 'rgba(96,66,40,0.55)'); mg.addColorStop(1, 'rgba(120,88,52,0.35)');
    ctx.fillStyle = mg; ctx.fill();
    ctx.strokeStyle = 'rgba(190,220,228,0.5)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(300, 632); ctx.quadraticCurveTo(340, 535, 455, 472); ctx.stroke();
    ctx.strokeStyle = 'rgba(70,46,26,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(288, 640); ctx.quadraticCurveTo(320, 545, 440, 480); ctx.stroke();
    // THE CARAVAN, real mass behind Mara: near cart centre-left with its
    // hauler leaning into the shafts, second cart receding at the left edge.
    // Clip masks keep the caravan BEHIND the foreground keepers/Mara.
    ctx.save(); ctx.beginPath(); ctx.rect(0, 372, 214, 273); ctx.clip();
    H.cart(ctx, 14, 560, 0.80, 1); ctx.restore();
    H.cart(ctx, 318, 508, 0.80, 0);
    H.hauler(ctx, 448, 556, 0.95, ['#7a4a8c', '#5d3670'], '#8a5a2c');
    // Near reed clumps in front of the carts' wheels, dark and tall.
    H.reeds(ctx, 292, 548, 96, 82, '#5f7038', 0.85, 34);
    H.reeds(ctx, 612, 540, 84, 76, '#66763c', 0.8, 30);
    H.reeds(ctx, 862, 548, 80, 84, '#5f7038', 0.75, 28);
    // Foreground salt-sack row, bottom centre-left: seams, dust, long shadows.
    H.sackPile(ctx, 282, 644, 182, 2, 0);
    H.sackPile(ctx, 462, 646, 154, 2, 1);
    H.sack(ctx, 648, 584, 66, 60, ['#f2dfba', '#e2c48c', '#b78f4e']);
    // Salt-grass tufts stitching sacks to ground.
    H.reeds(ctx, 262, 644, 400, 38, '#6d7c40', 0.85, 50);
    H.nameTag(ctx, 396, 322, 'Petter hauls salt');
  }
  function trophy(ctx) {
    // House volume: eave shadow band, shaded right wall, deep windows,
    // salt-brick courses on the visible facade (clear of Mara + her label).
    const eg = ctx.createLinearGradient(0, 288, 0, 330);
    eg.addColorStop(0, 'rgba(70,48,30,0.30)'); eg.addColorStop(1, 'rgba(70,48,30,0)');
    ctx.fillStyle = eg; ctx.fillRect(448, 300, 238, 34);
    ctx.fillStyle = 'rgba(120,80,44,0.14)'; ctx.fillRect(636, 330, 52, 98);
    ctx.strokeStyle = 'rgba(150,108,64,0.18)'; ctx.lineWidth = 1.4;
    for (let y = 340; y < 424; y += 14) {
      ctx.beginPath(); ctx.moveTo(452, y); ctx.lineTo(688, y); ctx.stroke();
      for (let x = 452 + ((y / 14) % 2) * 22; x < 688; x += 44) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 14); ctx.stroke();
      }
    }
    // Deep-set windows: dark reveal on the right, warm lamplight inside.
    [[462, 334], [622, 334]].forEach(function (wpos) {
      ctx.fillStyle = 'rgba(60,40,24,0.85)'; H.rr(ctx, wpos[0], wpos[1], 38, 48, 4); ctx.fill();
      const wg = ctx.createLinearGradient(wpos[0], wpos[1], wpos[0] + 44, wpos[1]);
      wg.addColorStop(0, '#f4c46a'); wg.addColorStop(0.7, '#d18f38'); wg.addColorStop(1, '#8a551f');
      ctx.fillStyle = wg; H.rr(ctx, wpos[0] + 4, wpos[1] + 4, 30, 40, 3); ctx.fill();
      ctx.strokeStyle = 'rgba(70,44,20,0.8)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(wpos[0] + 19, wpos[1] + 4); ctx.lineTo(wpos[0] + 19, wpos[1] + 44); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wpos[0] + 4, wpos[1] + 24); ctx.lineTo(wpos[0] + 34, wpos[1] + 24); ctx.stroke();
      ctx.fillStyle = 'rgba(255,240,200,0.8)'; ctx.fillRect(wpos[0] - 3, wpos[1] + 48, 44, 5);
      H.groundShadow(ctx, wpos[0], wpos[1] + 62, 70, 0.22);
    });
    // Yard mass left: sack stacks, a hand cart, salt-grass, long shadows.
    H.sackPile(ctx, 286, 640, 176, 2, 2);
    H.cart(ctx, 44, 524, 0.66, 2);
    H.reeds(ctx, 40, 560, 200, 96, '#66763c', 0.85, 52);
    H.reeds(ctx, 330, 600, 150, 84, '#5f7038', 0.85, 42);
    H.reeds(ctx, 700, 620, 170, 78, '#66763c', 0.8, 40);
    H.sack(ctx, 736, 560, 66, 60, ['#f2dfba', '#e2c48c', '#b78f4e']);
    H.sack(ctx, 800, 574, 58, 54, ['#ecd6ac', '#d9b878', '#a87f42']);
    // Named neighbours come to hear the last page: small, behind the heroes.
    H.hauler(ctx, 288, 502, 0.72, ['#2e6f73', '#1f4f52'], '#c8a468');
    H.hauler(ctx, 398, 548, 0.78, ['#8c4a3a', '#6b3527'], '#5d3a1a');
    H.nameTag(ctx, 232, 508, 'Widow Sabel');
    H.nameTag(ctx, 330, 556, 'Tomas the reed-man');
  }
  window.__v323mass = function (scene, ctx) {
    if (scene === 'climax') climax(ctx);
    else if (scene === 'trophy') trophy(ctx);
  };
})();
