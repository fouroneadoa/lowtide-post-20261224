/* THE SALT LEDGER v3.5 — soft terrain masses, natural heads, fine grass.
   One dawn salt-flat world, sun left: warm lit slopes, turquoise shade.
   Structure learned from the feed's best (solid landmass, foreground
   texture of thousands of strokes); content, names, numbers are ours. */
(function () {
  'use strict';
  var G = window.SL3;
  var stats = window.__v35 = { washMasses: 0, saltStrokes: 0,
    grassBlades: 0, reedsCalls: 0, keeperHeadRatio: 132 / 18,
    maraHeadRatio: 163 / 22 };
  var ground0 = G.ground;

  /* 1) Terrain: the mosaic facets stay as underpainting, but eleven
     large soft masses + one directional wash melt their edges into a
     single landform. Warm light from the left, turquoise shade right,
     matched saturation so neither side shouts. */
  G.ground = function (c, seed, flood) {
    ground0(c, seed, flood);
    var r = G.rng((seed || 11) * 7 + 35), i, x, y, d;
    c.save();
    c.beginPath(); c.rect(0, 252, 1280, 394); c.clip();
    var masses = [
      [120, 330, 430, 120, '255,196,120', 0.52], [420, 300, 460, 105, '255,214,150', 0.48],
      [760, 315, 430, 110, '250,205,145', 0.44], [1080, 330, 420, 125, '96,168,168', 0.48],
      [180, 470, 520, 175, '255,186,110', 0.54], [560, 450, 540, 180, '255,220,165', 0.48],
      [940, 470, 520, 185, '70,150,155', 0.52], [300, 610, 620, 170, '255,200,130', 0.52],
      [760, 615, 640, 175, '120,180,165', 0.48], [1150, 600, 460, 180, '60,140,150', 0.32],
      [640, 380, 900, 150, '255,236,195', 0.40]
    ];
    masses.forEach(function (m) {
      var g = c.createRadialGradient(m[0], m[1], 10, m[0], m[1], m[2] / 2);
      g.addColorStop(0, 'rgba(' + m[4] + ',' + m[5] + ')');
      g.addColorStop(0.65, 'rgba(' + m[4] + ',' + (m[5] * 0.55) + ')');
      g.addColorStop(1, 'rgba(' + m[4] + ',0)');
      c.save(); c.translate(m[0], m[1]); c.scale(1, m[3] / m[2]);
      c.translate(-m[0], -m[1]); c.fillStyle = g;
      c.beginPath(); c.arc(m[0], m[1], m[2] / 2, 0, 7); c.fill(); c.restore();
      stats.washMasses += 1;
    });
    var wash = c.createLinearGradient(0, 272, 1280, 646);
    wash.addColorStop(0, 'rgba(255,190,110,0.30)');
    wash.addColorStop(0.5, 'rgba(252,232,195,0.26)');
    wash.addColorStop(1, 'rgba(18,105,118,0.34)');
    c.fillStyle = wash; c.fillRect(0, 252, 1280, 394);
    /* hand texture: 1100 fine salt strokes, longer near the viewer */
    var cols = ['rgba(255,250,230,0.20)', 'rgba(190,110,60,0.16)',
      'rgba(20,105,115,0.16)', 'rgba(255,215,150,0.20)'];
    for (i = 0; i < 4; i++) {
      c.strokeStyle = cols[i]; c.lineWidth = 1.3; c.beginPath();
      for (var k = 0; k < 275; k++) {
        x = r() * 1280; y = 285 + Math.pow(r(), 0.72) * 355;
        d = (y - 272) / 374;
        c.moveTo(x, y);
        c.lineTo(x + (7 + r() * 22) * (0.35 + d), y + (r() - 0.5) * 3);
        stats.saltStrokes += 1;
      }
      c.stroke();
    }
    c.restore();
  };

  /* 3) Salt grass: 850 hair-thin blades per stand, wind-bent, batched
     by colour. Dense and tall in front, the same stand reads small
     and pale at distance through its scale argument. */
  G.reeds = function (c, x, y, s, seed, tone) {
    var r = G.rng((seed || 51) * 131 + 7), i, dx, bx, by, h, bend;
    var cols = ['#2e7d5b', '#3f9e63', '#1f6f6a', '#7fb069', '#c9a94e'];
    stats.reedsCalls += 1;
    c.save();
    c.fillStyle = 'rgba(30,60,55,0.25)';
    c.beginPath(); c.ellipse(x + 14 * s, y + 3 * s, 82 * s, 9 * s, 0, 0, 7); c.fill();
    for (var ci = 0; ci < cols.length; ci++) {
      c.strokeStyle = cols[ci];
      c.globalAlpha = tone ? 0.75 : 0.92;
      c.lineWidth = Math.max(1, 1.35 * s);
      c.lineCap = 'round'; c.beginPath();
      for (i = 0; i < 170; i++) {
        dx = (r() + r() - 1) * 80 * s;
        bx = x + dx; by = y + (r() * 13 - 3) * s;
        h = (44 + r() * 82) * s * (1 - Math.abs(dx) / (300 * s));
        bend = (13 + r() * 17) * s;
        c.moveTo(bx, by);
        c.quadraticCurveTo(bx + bend * 0.25, by - h * 0.62, bx + bend, by - h);
        stats.grassBlades += 1;
      }
      c.stroke();
    }
    /* pale seed heads catching the light */
    c.globalAlpha = 0.9; c.fillStyle = '#e8cf8a';
    for (i = 0; i < 55; i++) {
      dx = (r() + r() - 1) * 68 * s;
      h = (72 + r() * 52) * s;
      c.beginPath();
      c.ellipse(x + dx + 16 * s, y - h, 2.4 * s, 5 * s, 0.5, 0, 7); c.fill();
    }
    c.restore();
  };
})();

/* 2) People with natural heads: keeper 132 tall, head 18 (1/7.3);
   Mara head 22 over a 163 head-to-pedal span (1/7.4). Bun, shoulder
   scarf and cap keep every figure recognisable at 300px. */
(function () {
  'use strict';
  var G = window.SL3;
  function line(c, pts, col, w) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.lineJoin = 'round'; c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.stroke();
  }
  function head(c, x, y, rad, cap) {
    c.fillStyle = '#4a2c20';
    c.beginPath(); c.arc(x - rad * 0.95, y - rad * 0.55, rad * 0.48, 0, 7); c.fill();
    c.fillStyle = '#f2c49b';
    c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill();
    c.strokeStyle = 'rgba(40,25,20,0.55)'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#4a2c20';
    c.beginPath(); c.arc(x - rad * 0.18, y - rad * 0.28, rad * 1.02,
      Math.PI * 0.95, Math.PI * 1.95); c.lineTo(x - rad * 0.2, y - rad * 0.2);
    c.closePath(); c.fill();
    if (cap) {
      c.fillStyle = '#c8432b';
      c.beginPath(); c.arc(x, y - rad * 0.22, rad * 1.08, Math.PI, 0); c.fill();
      c.beginPath(); c.ellipse(x + rad * 1.25, y - rad * 0.25,
        rad * 0.85, rad * 0.24, 0.12, 0, 7); c.fill();
    }
    c.fillStyle = '#26303a';
    c.beginPath(); c.arc(x + rad * 0.42, y + rad * 0.05, rad * 0.11, 0, 7); c.fill();
    c.strokeStyle = 'rgba(120,60,40,0.8)'; c.lineWidth = 1.3;
    c.beginPath(); c.arc(x + rad * 0.45, y + rad * 0.42, rad * 0.3, 0.2, 1.5); c.stroke();
  }

  G.keeper = function (c, x, y, s, coat, wave, ledger) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(40,35,45,0.28)';
    c.beginPath(); c.ellipse(16, 2, 34, 6, 0, 0, 7); c.fill();
    line(c, [[-7, -54], [-8, -8]], '#33424e', 9);
    line(c, [[8, -54], [10, -8]], '#26333e', 9);
    c.fillStyle = '#3a2a22';
    c.fillRect(-15, -9, 15, 7); c.fillRect(3, -9, 16, 7);
    /* coat: warm lit left flank, turquoise shade right */
    G.poly(c, [[-15, -104], [15, -104], [23, -46], [-23, -46]], coat,
      'rgba(30,25,30,0.6)', 2);
    G.poly(c, [[0, -104], [15, -104], [23, -46], [2, -46]],
      'rgba(15,90,100,0.35)');
    G.poly(c, [[-15, -104], [-4, -104], [-8, -46], [-23, -46]],
      'rgba(255,205,140,0.28)');
    c.fillStyle = '#f2b63c'; c.fillRect(-19, -66, 38, 6);
    line(c, [[-13, -98], [-26, -70], [-24, -48]], coat, 10);
    if (wave) line(c, [[13, -98], [30, -116], [38, -134]], coat, 10);
    else line(c, [[13, -98], [27, -72], [25, -50]], coat, 10);
    c.fillStyle = '#f2c49b';
    c.beginPath(); c.arc(wave ? 39 : 25, wave ? -136 : -48, 5, 0, 7); c.fill();
    c.beginPath(); c.arc(-24, -46, 5, 0, 7); c.fill();
    if (ledger) {
      c.save(); c.translate(-34, -66); c.rotate(-0.1);
      c.fillStyle = '#fdf6e0'; c.fillRect(-13, -17, 26, 34);
      c.strokeStyle = '#8a6a45'; c.lineWidth = 2; c.strokeRect(-13, -17, 26, 34);
      c.strokeStyle = 'rgba(90,70,50,0.7)'; c.lineWidth = 1.4;
      [-9, -3, 3].forEach(function (yy) {
        c.beginPath(); c.moveTo(-9, yy); c.lineTo(9, yy); c.stroke();
      });
      c.fillStyle = '#c8432b';
      c.beginPath(); c.arc(6, 11, 4.5, 0, 7); c.fill();
      c.restore();
    }
    /* shoulder scarf, the keeper's signature in every frame */
    G.poly(c, [[-13, -108], [13, -108], [7, -90], [-4, -96], [-11, -88]],
      '#f2b63c', 'rgba(120,80,20,0.6)', 1.6);
    head(c, 0, -118, 9, false);
    c.restore();
  };

  G.maraCart = function (c, x, y, s, phase, opts) {
    phase = phase == null ? 0.7 : phase;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(40,35,45,0.30)';
    c.beginPath(); c.ellipse(14, 2, 132, 9, 0, 0, 7); c.fill();
    if (!(opts && opts.noFlag)) {
      line(c, [[-124, -38], [-130, -148]], '#6b4a30', 3.5);
      G.poly(c, [[-130, -148], [-96, -140], [-130, -128]], '#f2b63c',
        'rgba(120,80,20,0.7)', 1.6);
    }
    [[-92], [98]].forEach(function (w) {
      c.strokeStyle = '#26333e'; c.lineWidth = 7;
      c.beginPath(); c.arc(w[0], -40, 39, 0, 7); c.stroke();
      c.strokeStyle = 'rgba(255,243,214,0.85)'; c.lineWidth = 2;
      c.beginPath(); c.arc(w[0], -40, 34, 0, 7); c.stroke();
      c.lineWidth = 1.4; c.strokeStyle = 'rgba(60,70,80,0.65)';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4 + phase * 0.4;
        c.beginPath(); c.moveTo(w[0], -40);
        c.lineTo(w[0] + Math.cos(a) * 34, -40 + Math.sin(a) * 34); c.stroke();
      }
      c.fillStyle = '#c8432b';
      c.beginPath(); c.arc(w[0], -40, 5.5, 0, 7); c.fill();
    });
    line(c, [[-92, -40], [-30, -106], [8, -44], [-92, -40]], '#14606b', 6);
    line(c, [[-30, -106], [70, -102], [98, -40]], '#14606b', 6);
    line(c, [[8, -44], [70, -102]], '#1b7a86', 6);
    line(c, [[62, -112], [76, -104]], '#26333e', 5);
    /* salt sacks behind her — the cargo that is money */
    [[-86, -88, 27], [-56, -96, 24], [-72, -118, 22]].forEach(function (sk) {
      c.fillStyle = '#f7ecd2';
      c.beginPath(); c.ellipse(sk[0], sk[1], sk[2], sk[2] * 0.82, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(140,105,60,0.8)'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#14606b'; c.font = '800 17px Georgia, serif';
      c.textAlign = 'center'; c.fillText('S', sk[0], sk[1] + 6);
    });
    /* front basket with sealed letters */
    c.save(); c.translate(96, -102); c.rotate(0.06);
    c.fillStyle = '#fdf6e0'; c.fillRect(-16, -26, 30, 20);
    c.strokeStyle = '#8a6a45'; c.lineWidth = 1.6; c.strokeRect(-16, -26, 30, 20);
    c.fillStyle = '#c8432b'; c.beginPath(); c.arc(0, -16, 4, 0, 7); c.fill();
    G.poly(c, [[-24, -8], [24, -8], [17, 24], [-17, 24]], '#a9743f',
      'rgba(80,50,25,0.8)', 2);
    c.strokeStyle = 'rgba(80,50,25,0.65)'; c.lineWidth = 1.6;
    [-14, -5, 4, 13].forEach(function (xx) {
      c.beginPath(); c.moveTo(xx, -8); c.lineTo(xx * 0.8, 24); c.stroke();
    });
    c.restore();
    /* Mara leaning into the ride */
    var f1 = [8 + Math.cos(phase) * 17, -44 + Math.sin(phase) * 17];
    var f2 = [8 - Math.cos(phase) * 17, -44 - Math.sin(phase) * 17];
    line(c, [[-16, -112], [2, -76], f2], '#33424e', 11);
    line(c, [[-16, -112], [22, -80], f1], '#26333e', 11);
    c.fillStyle = '#3a2a22';
    c.fillRect(f1[0] - 3, f1[1] - 4, 16, 7);
    c.fillRect(f2[0] - 3, f2[1] - 4, 16, 7);
    G.poly(c, [[-24, -118], [20, -158], [36, -146], [2, -104], [-14, -102]],
      '#c8432b', 'rgba(90,30,25,0.65)', 2);
    G.poly(c, [[20, -158], [36, -146], [2, -104], [-6, -112]],
      'rgba(255,205,140,0.30)');
    line(c, [[26, -150], [52, -128], [70, -108]], '#a63d2c', 10);
    c.fillStyle = '#f2c49b';
    c.beginPath(); c.arc(71, -107, 5, 0, 7); c.fill();
    /* gold scarf streaming behind, bun + red cap */
    G.poly(c, [[34, -160], [-6, -168], [-34, -156], [2, -148], [30, -148]],
      '#f2b63c', 'rgba(120,80,20,0.6)', 1.6);
    head(c, 44, -168, 11, true);
    c.restore();
  };
})();
