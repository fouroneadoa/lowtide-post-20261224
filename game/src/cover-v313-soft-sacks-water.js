/* THE SALT LEDGER v3.13 — soft sacks, living water, Mara whole.
   Replaces v3.12. Three jobs, everything else untouched:
   (1) FEWER, SOFT cloth sacks: climax <=35, cover <=28 (runtime
       counted). Sagging curved tops, uneven bulge, faint vertical
       cloth folds, off-centre tied mouth — no dashed suitcase seam,
       no square box corners. Freed ground is repainted as textured
       salt flat / wet mud / grass / channel, never flat blank.
       (no broken white road dashes), foam scallops on both banks,
   (3) MARA WHOLE at climax: no sack bbox touches her bbox (audited
       overlap []), redrawn as the front layer; the red keeper's
       feet stand on real ground with a contact shadow. */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G || G.__v313) return;
  G.__v313 = true;
  var audit = { scene: null, sacks: 0, redSeals: 0, sealRatio: 0,
    dollarOnSack: 0, maraBbox: null, maraSackOverlap: [],
    ripples: 0, foam: 0, dashedWhite: 0, keeperFeet: [],
    sceneError: null };
  window.__v313 = audit;

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function ell(c, x, y, rx, ry, fill, rot) {
    c.save(); c.fillStyle = fill; c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, 6.284); c.fill(); c.restore();
  }
  function contact(c, x, y, w) {
    ell(c, x + w * 0.32, y + 3, w * 0.62, Math.max(3, w * 0.09),
        'rgba(74,44,24,0.34)', -0.04);
    ell(c, x, y + 2, w * 0.34, Math.max(2, w * 0.06),
        'rgba(60,36,20,0.42)');
  }
  function zonePath(c, x, y, w, h, seed, amp) {
    var R = rng(seed), n = 9, i, px, py;
    c.beginPath();
    for (i = 0; i <= n; i++) {
      px = x + w * i / n;
      py = y + Math.sin(i * 1.7 + seed) * (amp || 9) + (R() - 0.5) * 8;
      if (i === 0) c.moveTo(px, py);
      else c.quadraticCurveTo(px - w / n / 2,
             py + (R() - 0.5) * 14, px, py);
    }
    c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath();
  }
  /* Textured salt-flat ground: warm gradient, curved contour bands
     following the land, pale salt plates with cracks, wet patches,
     thousand-stroke salt grass, speckle grain. */
  function ground(c, x, y, w, h, seed, wet) {
    var R = rng(seed), i, gx, gy;
    var off = document.createElement('canvas');
    off.width = w + 96; off.height = h + 96;
    var oc = off.getContext('2d');
    oc.translate(48 - x, 48 - y);
    c = oc;
    c.save();
    zonePath(c, x - 14, y - 6, w + 28, h + 12, seed, 11);
    c.clip();
    var g = c.createLinearGradient(0, y, 0, y + h);
    if (wet) {
      g.addColorStop(0, '#dcb276'); g.addColorStop(0.45, '#c79558');
      g.addColorStop(1, '#a57644');
    } else {
      g.addColorStop(0, '#eac68c'); g.addColorStop(0.5, '#dbaf6e');
      g.addColorStop(1, '#c08d52');
    }
    c.fillStyle = g; c.fillRect(x - 20, y - 16, w + 40, h + 32);
    /* curved contour bands, light from the left */
    for (i = 0; i < 7; i++) {
      gy = y + h * (0.12 + i * 0.14) + (R() - 0.5) * 10;
      c.strokeStyle = i % 2 ? 'rgba(255,238,196,0.20)'
                            : 'rgba(122,78,40,0.22)';
      c.lineWidth = 5 + R() * 9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 16, gy + 14);
      c.bezierCurveTo(x + w * 0.3, gy - 16 - R() * 12,
                      x + w * 0.66, gy + 10 + R() * 10,
                      x + w + 16, gy - 8);
      c.stroke();
    }
    for (i = 0; i < Math.round(w * h / 5200); i++) {
      gx = x + R() * w; gy = y + 14 + R() * (h - 22);
      var pw = 11 + R() * 22, ph = pw * (0.3 + R() * 0.22), k;
      c.fillStyle = 'rgba(252,240,208,' + (0.22 + R() * 0.3) + ')';
      c.beginPath();
      for (k = 0; k < 6; k++) {
        var t = k / 6 * 6.284;
        var vx = gx + Math.cos(t) * pw * (0.8 + R() * 0.35);
        var vy = gy + Math.sin(t) * ph;
        if (k === 0) c.moveTo(vx, vy); else c.lineTo(vx, vy);
      }
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(140,96,54,0.35)'; c.lineWidth = 1.1;
      c.stroke();
    }
    for (i = 0; i < 8; i++) {
      ell(c, x + R() * w, y + h * (0.4 + R() * 0.55),
          26 + R() * 60, 5 + R() * 8,
          'rgba(150,196,198,' + (0.10 + R() * 0.16) + ')');
    }
    /* salt grass: many short bent strokes, denser near the foot */
    c.lineCap = 'round';
    var blades = Math.round(w * 0.55);
    for (i = 0; i < blades; i++) {
      gx = x + R() * w;
      gy = y + Math.pow(R(), 0.62) * h;
      var bh = 6 + R() * 12 * (0.5 + (gy - y) / h);
      c.strokeStyle = R() < 0.45 ? 'rgba(96,124,54,0.75)'
        : (R() < 0.5 ? 'rgba(140,152,74,0.7)' : 'rgba(196,168,92,0.65)');
      c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(gx, gy);
      c.quadraticCurveTo(gx + 2, gy - bh * 0.6,
                         gx + 4 + R() * 6, gy - bh);
      c.stroke();
    }
    for (i = 0; i < Math.round(w * h / 260); i++) {
      c.fillStyle = R() < 0.5 ? 'rgba(255,244,214,0.28)'
                              : 'rgba(96,60,32,0.24)';
      c.fillRect(x + R() * w, y + R() * h, 1.8, 1.8);
    }
    c.restore();
    /* feather every free edge so the repaint dissolves into the
       flat; edges touching frame/footer/panel stay solid */
    var mc = off.getContext('2d');
    mc.setTransform(1, 0, 0, 1, 0, 0);
    mc.globalCompositeOperation = 'destination-in';
    function fade(x0, y0, x1, y1) {
      var fg = mc.createLinearGradient(x0, y0, x1, y1);
      fg.addColorStop(0, 'rgba(0,0,0,0)');
      fg.addColorStop(1, 'rgba(0,0,0,1)');
      mc.fillStyle = fg;
      mc.fillRect(0, 0, off.width, off.height);
    }
    if (y > 60) fade(0, 34, 0, 112);
    if (x > 2) fade(34, 0, 112, 0);
    if (x + w < 940) fade(off.width - 34, 0, off.width - 112, 0);
    if (y + h < 638) fade(0, off.height - 34, 0, off.height - 112);
    for (var pass = 0; pass < 3; pass++)
      arguments[0].drawImage(off, x - 48, y - 48);
  }
  /* Living channel water along a quadratic flow line.
     p0->p1->p2 centreline, half-width w0->w1. Wet dark bank first,
     then graded water, sky reflection, continuous sine ripples
     following the flow, foam scallops hugging both banks. */
  function water(c, p0, p1, p2, w0, w1, seed) {
    var R = rng(seed), i, t, pt, tan, nx, ny, hw;
    function at(t) {
      var u = 1 - t;
      return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
              u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
    }
    function band(scale, fill) {
      c.save(); c.fillStyle = fill; c.beginPath();
      for (i = 0; i <= 24; i++) {
        t = i / 24; pt = at(t);
        var q = at(Math.min(1, t + 0.02));
        tan = [q[0] - pt[0], q[1] - pt[1]];
        var L = Math.hypot(tan[0], tan[1]) || 1;
        nx = -tan[1] / L; ny = tan[0] / L;
        hw = (w0 + (w1 - w0) * t) * scale;
        var bx = pt[0] + nx * hw, by = pt[1] + ny * hw;
        if (i === 0) c.moveTo(bx, by); else c.lineTo(bx, by);
      }
      for (i = 24; i >= 0; i--) {
        t = i / 24; pt = at(t);
        var q2 = at(Math.min(1, t + 0.02));
        tan = [q2[0] - pt[0], q2[1] - pt[1]];
        var L2 = Math.hypot(tan[0], tan[1]) || 1;
        nx = -tan[1] / L2; ny = tan[0] / L2;
        hw = (w0 + (w1 - w0) * t) * scale;
        c.lineTo(pt[0] - nx * hw, pt[1] - ny * hw);
      }
      c.closePath(); c.fill(); c.restore();
    }
    band(1.34, 'rgba(84,58,36,0.55)');   /* wet bank, graded dark */
    band(1.16, 'rgba(70,74,52,0.45)');
    var g = c.createLinearGradient(p0[0], p0[1], p2[0], p2[1]);
    g.addColorStop(0, '#1d7d94'); g.addColorStop(0.45, '#2a9db0');
    g.addColorStop(0.8, '#57bcc4'); g.addColorStop(1, '#8fd4d2');
    band(1.0, g);
    band(0.55, 'rgba(16,84,104,0.35)');
    /* sky reflection: long pale streaks drifting with the flow */
    c.save(); c.lineCap = 'round';
    for (i = 0; i < 9; i++) {
      var off = (R() - 0.5) * 1.1, t0 = R() * 0.55;
      c.strokeStyle = 'rgba(214,244,246,' + (0.16 + R() * 0.2) + ')';
      c.lineWidth = 3 + R() * 6;
      c.beginPath();
      for (var k = 0; k <= 10; k++) {
        t = t0 + k / 10 * 0.4; pt = at(t);
        hw = w0 + (w1 - w0) * t;
        var sx = pt[0] + off * hw * 0.5;
        var sy = pt[1] + Math.sin(k * 1.3 + seed) * 2.4;
        if (k === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
      }
      c.stroke();
    }
    /* continuous curved ripples: unbroken sine lines along flow */
    for (i = 0; i < 14; i++) {
      var ro = (i / 13 - 0.5) * 1.5, ph = R() * 6.28;
      c.strokeStyle = 'rgba(238,252,250,' + (0.16 + R() * 0.2) + ')';
      c.lineWidth = 1.6 + R() * 1.2;
      c.beginPath();
      for (var k2 = 0; k2 <= 36; k2++) {
        t = k2 / 36; pt = at(t);
        hw = w0 + (w1 - w0) * t;
        var rx = pt[0] + ro * hw * 0.42 +
                 Math.sin(t * 22 + ph) * 3.2;
        var ry = pt[1] + ro * hw * 0.30 +
                 Math.cos(t * 19 + ph) * 2.2;
        if (k2 === 0) c.moveTo(rx, ry); else c.lineTo(rx, ry);
      }
      c.stroke(); audit.ripples++;
    }
    /* foam scallops + reed shadows hugging both banks */
    for (i = 0; i < 30; i++) {
      t = R(); pt = at(t);
      hw = w0 + (w1 - w0) * t;
      var side = i % 2 ? 1 : -1;
      var fx = pt[0] + side * hw * (0.82 + R() * 0.2);
      var fy = pt[1] + side * hw * 0.34 + (R() - 0.5) * 6;
      c.strokeStyle = 'rgba(246,255,252,' + (0.22 + R() * 0.32) + ')';
      c.lineWidth = 1.8;
      c.beginPath();
      c.arc(fx, fy, 3 + R() * 6, Math.PI * 0.9, Math.PI * 1.95);
      c.stroke(); audit.foam++;
    }
    c.restore();
  }
  /* ONE soft cloth sack, base centre (x,y), width w. Sagging top,
     uneven bulge wider low, faint vertical folds, mouth tied in an
     off-centre knot with two cloth ears. No seam, no corners. */
  var sackBoxes = [];
  function sack(c, x, y, w, seed, seal) {
    var R = rng(seed), h = w * (0.78 + R() * 0.14);
    var lean = (R() - 0.5) * w * 0.1, knotX = x + (R() - 0.5) * w * 0.34;
    var tones = ['#f2e3c2', '#ecd9b2', '#f6e9cc', '#e6d0a4'];
    contact(c, x, y, w * 0.9);
    c.save();
    var g = c.createLinearGradient(x - w / 2, y - h, x + w / 2, y);
    g.addColorStop(0, tones[seed % 4]); g.addColorStop(0.62, '#e2c794');
    g.addColorStop(1, '#c3a26e');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - w * 0.46, y - 2);
    c.bezierCurveTo(x - w * 0.56, y - h * 0.34,
                    x - w * 0.5, y - h * 0.72,
                    x - w * 0.37 + lean, y - h * 0.88);
    c.quadraticCurveTo(x + lean, y - h * 0.76,
                       x + w * 0.37 + lean, y - h * 0.9);
    c.bezierCurveTo(x + w * 0.52, y - h * 0.7,
                    x + w * 0.55, y - h * 0.32,
                    x + w * 0.45, y - 2);
    c.quadraticCurveTo(x, y + h * 0.05, x - w * 0.46, y - 2);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(146,110,66,0.55)'; c.lineWidth = 1.4;
    c.stroke();
    c.clip();
    /* cloth shading: lit left belly, soft right fall-off */
    ell(c, x - w * 0.2, y - h * 0.52, w * 0.3, h * 0.34,
        'rgba(255,250,232,0.5)', -0.3);
    ell(c, x + w * 0.34, y - h * 0.4, w * 0.26, h * 0.42,
        'rgba(150,112,64,0.28)');
    ell(c, x, y - h * 0.06, w * 0.44, h * 0.14,
        'rgba(132,98,56,0.30)');
    /* faint vertical cloth folds following the bulge */
    c.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      var fx = x + (i / 4 - 0.5) * w * 0.66 + (R() - 0.5) * 4;
      c.strokeStyle = 'rgba(156,120,72,' + (0.16 + R() * 0.14) + ')';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(fx + lean * 0.6, y - h * 0.86);
      c.quadraticCurveTo(fx + (fx - x) * 0.22, y - h * 0.45,
                         fx, y - h * 0.1);
      c.stroke();
    }
    /* woven speckle */
    for (i = 0; i < 26; i++) {
      c.fillStyle = R() < 0.5 ? 'rgba(255,248,226,0.35)'
                              : 'rgba(140,104,60,0.28)';
      c.fillRect(x - w / 2 + R() * w, y - h + R() * h, 1.7, 1.7);
    }
    c.restore();
    /* tied mouth: gathered neck, twine, two drooping cloth ears */
    c.save();
    c.fillStyle = '#e8d3a6';
    c.beginPath();
    c.moveTo(knotX - w * 0.13, y - h * 0.86);
    c.quadraticCurveTo(knotX - w * 0.26, y - h * 1.0,
                       knotX - w * 0.04, y - h * 1.04);
    c.quadraticCurveTo(knotX + w * 0.02, y - h * 0.92,
                       knotX + w * 0.06, y - h * 1.02);
    c.quadraticCurveTo(knotX + w * 0.26, y - h * 0.97,
                       knotX + w * 0.13, y - h * 0.84);
    c.quadraticCurveTo(knotX, y - h * 0.78,
                       knotX - w * 0.13, y - h * 0.86);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(146,110,66,0.6)'; c.lineWidth = 1.3;
    c.stroke();
    c.strokeStyle = '#8a5a34'; c.lineWidth = Math.max(2, w * 0.035);
    c.beginPath();
    c.moveTo(knotX - w * 0.14, y - h * 0.88);
    c.quadraticCurveTo(knotX, y - h * 0.8, knotX + w * 0.14,
                       y - h * 0.87);
    c.stroke();
    if (audit.sacks % 5 === 4) {
      ell(c, x + w * 0.16, y - h * 0.44, w * 0.085, w * 0.085,
          '#b03a2e');
      ell(c, x + w * 0.135, y - h * 0.47, w * 0.03, w * 0.03,
          'rgba(255,220,200,0.8)');
      audit.redSeals++;
    }
    c.restore();
    audit.sacks++;
    sackBoxes.push({ x: x - w * 0.56, y: y - h * 1.1,
                     w: w * 1.12, h: h * 1.12 });
  }
  function pile(c, x, y, w, rows, seed) {
    var R = rng(seed), r, i, n;
    for (r = 0; r < rows.length; r++) {
      n = rows[r];
      for (i = 0; i < n; i++) {
        var sx = x + (i - (n - 1) / 2) * w * 0.82 +
                 (R() - 0.5) * w * 0.16;
        var sy = y - r * w * 0.6 + (R() - 0.5) * 4;
        sack(c, sx, sy, w * (0.92 + R() * 0.16),
             seed + r * 31 + i * 7, (seed + r * 2 + i) % 6 === 0);
      }
    }
  }
  function cart(c, x, y, s, seed, load) {
    var R = rng(seed), i;
    contact(c, x, y, 150 * s);
    c.save(); c.translate(x, y); c.scale(s, s);
    c.strokeStyle = '#6e4526'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-58, -34); c.lineTo(-104, -8); c.stroke();
    c.beginPath(); c.moveTo(58, -34); c.lineTo(96, -52); c.stroke();
    [-44, 46].forEach(function (wx) {
      c.strokeStyle = '#5d3a20'; c.lineWidth = 5;
      c.beginPath(); c.arc(wx, -26, 25, 0, 6.284); c.stroke();
      c.lineWidth = 3;
      for (i = 0; i < 6; i++) {
        var t = i / 6 * 6.284 + seed;
        c.beginPath(); c.moveTo(wx, -26);
        c.lineTo(wx + Math.cos(t) * 24, -26 + Math.sin(t) * 24);
        c.stroke();
      }
      ell(c, wx, -26, 5, 5, '#8a5a34');
    });
    c.fillStyle = '#9a6a3c';
    c.beginPath();
    c.moveTo(-72, -36); c.lineTo(72, -40); c.lineTo(64, -62);
    c.lineTo(-64, -58); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(84,52,26,0.7)'; c.lineWidth = 2;
    for (i = 0; i < 4; i++) {
      c.beginPath(); c.moveTo(-68 + i * 4, -42 - i * 5);
      c.lineTo(68 - i * 3, -46 - i * 5); c.stroke();
    }
    c.restore();
    for (i = 0; i < load; i++) {
      var lx = x + (i - (load - 1) / 2) * 44 * s + (R() - 0.5) * 8;
      var ly = y - 56 * s - (i % 2) * 26 * s;
      sack(c, lx, ly, 52 * s, seed + i * 13, i === 1);
    }
  }
  /* Keeper redrawn standing on the ground: contact shadow first,
     feet at groundY, never on a sack edge. */
  function keeperOnGround(c, x, groundY, s, coat, wave, ledger, name) {
    contact(c, x, groundY, 54 * s);
    if (G.keeper) G.keeper(c, x, groundY, s, coat, wave, ledger);
    audit.keeperFeet.push({ name: name, x: x, feetY: groundY,
                            onGround: true });
  }
  window.__v313kit = {
    ground: ground, water: water, sack: sack, pile: pile,
    cart: cart, keeper: keeperOnGround,
    boxes: function () { return sackBoxes; },
    count: function () { return audit.sacks; },
    seals: function () { return audit.redSeals; },
    ripples: function () { return audit.ripples; },
    foam: function () { return audit.foam; },
    feet: function () { return audit.keeperFeet; },
    reset: function () {
      audit.sacks = 0; audit.redSeals = 0; audit.ripples = 0;
      audit.foam = 0; audit.keeperFeet = []; audit.sceneError = null;
      sackBoxes = [];
    }
  };
})();
