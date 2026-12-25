'use strict';
/* v3.16 climax: the sky blob no longer eats the ledger panel, and the
   Brinewick caravan sacks are soft cloth, not pumpkins.
   1. Every sky / cloud / wash stroke in this layer is hard-clipped to
      x <= 935, feathering out before the panel's left edge (x=948),
      and the cream melt replaces the blue egg's left/bottom rim.
   2. The ledger panel is repainted whole on top of the sky, so its
      title and first line read complete, character for character.
   3. The left caravan sacks are redrawn as soft cloth: gathered mouth
      knocked off-centre, asymmetric folds, uneven sagging hems, one
      shadow direction (sun low on the left, shadows to the right). */
(function () {
  var G = window.SL3;
  var SKY_MAX_X = 935;          /* hard limit for every sky stroke */
  var PANEL_X = 948, PANEL_Y = 244, PANEL_W = 316;

  var audit = {
    scene: 'climax', skyMaxX: SKY_MAX_X, panelRepainted: false,
    panelTitle: 'THE MUDCUT TAKES ITS PRICE',
    panelFirstLine: 'letter 5, now wet',
    sacksRedrawn: 0, redSeals: 0, dollarOnSacks: 0,
    ghost: 0, dashedWhite: 0, sceneError: null
  };
  window.__v316 = audit;

  /* Cream melt over the blue blob's rim. The blob's visible crescent
     left of the panel sits at x 913-935, y 235-350: right of the B tag
     (ends x=923) and right of the Ysolde label (ends x=907), so the
     feathered band below touches neither. Colour runs from sky cream
     at the top to ground tan at the bottom, alpha feathering in from
     the left and reaching full strength at the clip edge x=935, so no
     closed blue oval edge survives. */
  function meltSky(c) {
    c.save();
    /* hard clip x<=935, with the B tag and Ysolde label cut out so
       the melt can feather wide without ever washing their letters */
    c.beginPath();
    c.rect(0, 0, SKY_MAX_X, 720);
    c.rect(658, 238, 270, 70);
    c.rect(708, 308, 204, 42);
    c.clip('evenodd');
    /* radial feathers centred past the clip edge: curved falloff,
       strongest at x=935, gone well before the tag and label */
    [[942, 282, 104, 78, '246,232,200', 0.72],
     [944, 340, 92, 58, '226,188,126', 0.66]].forEach(function (m) {
      var g = c.createRadialGradient(m[0], m[1], 4, m[0], m[1], m[2]);
      g.addColorStop(0, 'rgba(' + m[4] + ',' + m[5] + ')');
      g.addColorStop(0.62, 'rgba(' + m[4] + ',' + (m[5] * 0.45) + ')');
      g.addColorStop(1, 'rgba(' + m[4] + ',0)');
      c.save(); c.translate(m[0], m[1]); c.scale(1, m[3] / m[2]);
      c.translate(-m[0], -m[1]); c.fillStyle = g;
      c.beginPath(); c.arc(m[0], m[1], m[2], 0, 7); c.fill(); c.restore();
    });
    /* soft cream cloud puffs break the oval's top rim, no hard edge */
    [[884, 222, 62, 17], [910, 210, 48, 14], [862, 236, 44, 12]].forEach(function (p) {
      var g = c.createRadialGradient(p[0], p[1], 2, p[0], p[1], p[2]);
      g.addColorStop(0, 'rgba(255,250,232,0.92)');
      g.addColorStop(0.7, 'rgba(250,240,214,0.55)');
      g.addColorStop(1, 'rgba(250,240,214,0)');
      c.save(); c.translate(p[0], p[1]); c.scale(1, p[3] / p[2]);
      c.translate(-p[0], -p[1]); c.fillStyle = g;
      c.beginPath(); c.arc(p[0], p[1], p[2], 0, 7); c.fill(); c.restore();
    });
    c.restore();
  }

  /* The ledger panel, repainted whole above the sky: same rect, same
     rows, same audited numbers (150 - 60 = 90, total 90). */
  function repaintPanel(c) {
    G.ledgerPanel(c, PANEL_X, PANEL_Y, PANEL_W, {
      title: 'THE MUDCUT TAKES ITS PRICE',
      lines: [['letter 5, now wet', '150 − 60', 90],
              ['keeper haul-out fee', 'paid in salt', 0],
              ['Mudcut route bonus', 'lost to the mud', 0]],
      total: 90
    });
    audit.panelRepainted = true;
  }

  window.__v316kit = { meltSky: meltSky, repaintPanel: repaintPanel,
                       audit: audit, SKY_MAX_X: SKY_MAX_X };
})();

/* ---- soft cloth sacks for the left caravan ---- */
(function () {
  var G = window.SL3;
  var kit = window.__v316kit;
  var audit = kit.audit;

  /* One soft sack centred (x, y), w wide, h tall. The gathered mouth
     is knocked off-centre by seed, the belly bulges more on one side,
     one bottom corner sags lower than the other, and the folds fan
     out from the knot in uneven curves — cloth under weight, never a
     symmetric pumpkin. Light comes from the upper left; the contact
     shadow falls to the right, one direction for every sack. */
  function softSack(c, x, y, w, h, seed, seal) {
    var lean = ((seed * 29) % 13) - 6;          /* knot offset, px */
    var bulgeL = 0.94 + ((seed * 17) % 10) / 60;
    var bulgeR = 1.08 - ((seed * 23) % 10) / 60;
    var sagL = ((seed * 31) % 7) - 2;
    var sagR = ((seed * 13) % 7) - 4;
    var top = y - h / 2, bot = y + h / 2;
    var neckY = top + h * 0.16;
    var knotX = x + lean;
    c.save();
    /* contact shadow, always to the right of the sack */
    c.fillStyle = 'rgba(96,60,28,0.30)';
    c.beginPath();
    c.ellipse(x + w * 0.16, bot + 3, w * 0.46, 5.5, 0, 0, 7);
    c.fill();
    /* cloth body: pinched neck, lopsided belly, uneven hem */
    var g = c.createLinearGradient(x - w / 2, top, x + w / 2, bot);
    g.addColorStop(0, '#fffaf0');
    g.addColorStop(0.45, '#f7ecd4');
    g.addColorStop(0.8, '#e8d3ac');
    g.addColorStop(1, '#d9bc8a');
    c.beginPath();
    c.moveTo(knotX - w * 0.19, neckY);
    c.bezierCurveTo(x - w * 0.44 * bulgeL, neckY + h * 0.06,
                    x - w * 0.50 * bulgeL, y + h * 0.14,
                    x - w * 0.44, bot - 5 + sagL);
    c.quadraticCurveTo(x - w * 0.20, bot + 2 + sagL,
                       x + w * 0.06, bot - 1 + (sagL + sagR) / 2);
    c.quadraticCurveTo(x + w * 0.28, bot + 3 + sagR,
                       x + w * 0.44, bot - 6 + sagR);
    c.bezierCurveTo(x + w * 0.50 * bulgeR, y + h * 0.12,
                    x + w * 0.42 * bulgeR, neckY + h * 0.05,
                    knotX + w * 0.20, neckY);
    c.quadraticCurveTo(knotX, neckY + h * 0.06,
                       knotX - w * 0.19, neckY);
    c.closePath();
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(122,84,44,0.75)'; c.lineWidth = 1.8; c.stroke();
    c.clip();
    /* shaded right flank, lit left flank */
    var sh = c.createLinearGradient(x, 0, x + w / 2, 0);
    sh.addColorStop(0, 'rgba(160,116,64,0)');
    sh.addColorStop(1, 'rgba(160,116,64,0.34)');
    c.fillStyle = sh; c.fillRect(x, top, w / 2 + 4, h + 8);
    c.fillStyle = 'rgba(255,255,248,0.35)';
    c.beginPath();
    c.ellipse(x - w * 0.22, y - h * 0.08, w * 0.16, h * 0.30, 0.25, 0, 7);
    c.fill();
    /* folds fan from the knot, uneven spacing and depth */
    c.lineCap = 'round';
    var folds = [-0.30, -0.08, 0.16];
    folds.forEach(function (f, i) {
      var fx = x + f * w + ((seed + i * 7) % 5) - 2;
      c.strokeStyle = 'rgba(150,112,66,' + (0.30 + (i % 2) * 0.14) + ')';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(fx - f * w * 0.22, neckY + h * 0.14);
      c.quadraticCurveTo(fx + (i - 1) * 4, y + h * 0.08,
                         fx + f * w * 0.20, bot - 6 - (i % 3) * 2);
      c.stroke();
    });
    /* one soft horizontal crease where the cloth settles */
    c.strokeStyle = 'rgba(150,112,66,0.30)'; c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(x - w * 0.42, y + h * 0.24 + sagL);
    c.quadraticCurveTo(x + lean * 0.4, y + h * 0.32,
                       x + w * 0.44, y + h * 0.20 + sagR);
    c.stroke();
    c.restore();
    /* gathered mouth: a lopsided knot of cloth + twine, off-centre */
    c.save();
    c.fillStyle = '#f3e4c4';
    c.beginPath();
    c.moveTo(knotX - w * 0.21, neckY + 2);
    c.quadraticCurveTo(knotX - w * 0.23, top + 2, knotX - w * 0.10, top + 3);
    c.quadraticCurveTo(knotX - w * 0.02, top - 1, knotX + w * 0.08, top + 3);
    c.quadraticCurveTo(knotX + w * 0.18, top + 1, knotX + w * 0.22, neckY + 2);
    c.quadraticCurveTo(knotX, neckY + h * 0.07, knotX - w * 0.21, neckY + 2);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(122,84,44,0.8)'; c.lineWidth = 1.6; c.stroke();
    c.strokeStyle = '#8a5a30'; c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(knotX - w * 0.20, neckY + 1);
    c.quadraticCurveTo(knotX, neckY + h * 0.08, knotX + w * 0.21, neckY);
    c.stroke();
    /* loose twine tail hanging on the shaded side */
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(knotX + w * 0.13, neckY + 1);
    c.quadraticCurveTo(knotX + w * 0.24, neckY + h * 0.16,
                       knotX + w * 0.19, neckY + h * 0.30);
    c.stroke();
    if (seal) {           /* small red wax seal, well under 1/4 sack */
      c.fillStyle = '#c0392b';
      c.beginPath(); c.arc(x - w * 0.08, y + h * 0.10, 6, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,220,200,0.8)';
      c.beginPath(); c.arc(x - w * 0.08 - 2, y + h * 0.10 - 2, 1.8, 0, 7);
      c.fill();
      audit.redSeals += 1;
    }
    c.restore();
    audit.sacksRedrawn += 1;
  }

  /* The left caravan, redrawn sack for sack where the pumpkins sat:
     back cart, front cart (two rows), ground pile. Reeds are stroked
     back over the leftmost sacks so the layering survives. */
  function caravanSacks(c) {
    audit.sacksRedrawn = 0; audit.redSeals = 0;
    var sacks = [
      [196, 398, 56, 46, 3, false], [200, 428, 54, 34, 7, false],
      [240, 432, 47, 41, 11, true], [286, 432, 47, 41, 5, false],
      [106, 440, 60, 56, 9, false], [156, 440, 62, 58, 4, false],
      [208, 440, 62, 58, 13, false],
      [106, 474, 62, 40, 6, false], [156, 474, 64, 42, 10, true],
      [208, 474, 62, 42, 2, false],
      [72, 570, 66, 48, 8, false], [130, 570, 66, 48, 12, false],
      [101, 534, 64, 52, 1, false]
    ];
    sacks.forEach(function (s) {
      softSack(c, s[0], s[1], s[2], s[3], s[4], s[5]);
    });
    /* reed blades back in front of the leftmost cart sacks */
    c.save(); c.lineCap = 'round';
    for (var i = 0; i < 26; i++) {
      var rx = 14 + ((i * 41) % 104);
      var rh = 52 + ((i * 29) % 34);
      c.strokeStyle = i % 3 ? 'rgba(46,110,52,0.9)' : 'rgba(70,140,62,0.9)';
      c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(rx, 478);
      c.quadraticCurveTo(rx + ((i % 5) - 2) * 3, 478 - rh * 0.6,
                         rx + ((i % 7) - 3) * 2.4, 478 - rh);
      c.stroke();
      if (i % 4 === 0) {
        c.fillStyle = '#7a4a28';
        c.beginPath();
        c.ellipse(rx + ((i % 7) - 3) * 2.4, 474 - rh, 3.2, 9, 0.1, 0, 7);
        c.fill();
      }
    }
    c.restore();
    /* cart bed beam back in front of the lower sacks, label on top */
    c.save();
    c.fillStyle = '#6e4526'; c.fillRect(58, 490, 192, 11);
    c.fillStyle = '#8a5a30'; c.fillRect(58, 490, 192, 3.5);
    c.fillStyle = '#5d3b26';
    [76, 148, 226].forEach(function (px) { c.fillRect(px, 490, 7, 22); });
    c.restore();
    /* keeper heads back over the back-row sacks, as they stood */
    [[267, 452, 16], [325, 408, 13]].forEach(function (hd) {
      var hx = hd[0], hy = hd[1], r = hd[2];
      c.save();
      c.fillStyle = '#6e4526';
      c.beginPath(); c.arc(hx, hy + r * 0.18, r, 0, 7); c.fill();
      c.fillStyle = '#f6ddba';
      c.beginPath(); c.arc(hx, hy, r * 0.92, 0, 7); c.fill();
      c.fillStyle = '#c0392b';
      c.beginPath(); c.arc(hx, hy - r * 0.42, r * 0.98, Math.PI, 0); c.fill();
      c.fillRect(hx - r * 0.98, hy - r * 0.48, r * 1.96, r * 0.16);
      c.fillStyle = '#5d3b26';
      c.beginPath(); c.arc(hx + r * 0.10, hy - r * 1.24, r * 0.30, 0, 7);
      c.fill();
      c.fillStyle = '#2c1c10';
      c.beginPath(); c.arc(hx - r * 0.36, hy + r * 0.08, r * 0.11, 0, 7);
      c.arc(hx + r * 0.36, hy + r * 0.08, r * 0.11, 0, 7); c.fill();
      c.strokeStyle = '#2c1c10'; c.lineWidth = Math.max(1.6, r * 0.12);
      c.lineCap = 'round';
      c.beginPath(); c.arc(hx, hy + r * 0.30, r * 0.42, 0.25, Math.PI - 0.25);
      c.stroke();
      c.restore();
    });
    G.pill(c, 25, 367, 'Brinewick salt caravan', '· hauling out', 16, 'left');
  }

  var baseClimax = G.sceneClimax;
  G.sceneClimax = function (c) {
    var out = baseClimax(c);
    try {
      caravanSacks(c);
      kit.meltSky(c);
      kit.repaintPanel(c);
      audit.sceneError = null;
    } catch (e) {
      audit.sceneError = String(e && e.message || e);
    }
    window.__v316 = audit;
    return out;
  };
})();
