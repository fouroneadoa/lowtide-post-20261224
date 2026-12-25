/* THE SALT LEDGER v3.15 — climax seam melt + living salt ground.
   The v3.14 opaque patch left a hard rectangle in the sky (vertical
   seam mid-right, flat beige slab). Here the whole sky band right of
   the sun is repainted as ONE continuous gradient whose left edge is
   a wavy, feathered shoreline — never a straight line — with clouds,
   birds and grain drawn ACROSS the old seam. The flat brown middle
   gets salt cracks, curved wheel tracks, dry grass and reflecting
   puddles. No sacks are added on this frame. Labels/tags that the
   sky repaint covers are redrawn word-for-word in place. */
(function () {
  'use strict';
  var G = window.SL3;
  var prev = G.sceneClimax;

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
  function pill(c, x, y, main, accent, size) {
    c.save();
    c.font = '700 ' + size + 'px Georgia, "Times New Roman", serif';
    var w = c.measureText(main).width +
      (accent ? c.measureText(' ' + accent).width : 0) + 30;
    var h = size + 17;
    c.shadowColor = 'rgba(40,25,10,0.35)'; c.shadowBlur = 5;
    c.shadowOffsetY = 2;
    rr(c, x, y, w, h, 9);
    c.fillStyle = '#122e3d'; c.fill();
    c.shadowColor = 'transparent';
    c.lineWidth = 1.6; c.strokeStyle = '#c9a24b'; c.stroke();
    c.textBaseline = 'middle'; c.textAlign = 'left';
    c.fillStyle = '#fdf6e3';
    c.fillText(main, x + 15, y + h / 2 + 1);
    if (accent) {
      c.fillStyle = '#e8b64c';
      c.fillText(' ' + accent,
        x + 15 + c.measureText(main).width, y + h / 2 + 1);
    }
    c.restore();
    return w;
  }
  function grain(c, x0, y0, x1, y1, n, seed, dark) {
    var r = rng(seed);
    c.save();
    for (var i = 0; i < n; i++) {
      var x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0);
      c.fillStyle = r() < 0.5
        ? 'rgba(90,60,30,' + (dark || 0.10) + ')'
        : 'rgba(255,250,235,' + (dark || 0.10) + ')';
      c.fillRect(x, y, 1.6, 1.6);
    }
    c.restore();
  }

  /* Sky band with a wavy feathered left shoreline. Drawing the same
     wavy polygon three times, shifted left and fading, melts the
     join into the surviving sky; nothing here has a straight edge. */
  function skyBand(c, shift, alpha) {
    var pts = [
      [598, 46], [566, 92], [592, 138], [558, 186], [588, 232],
      [562, 278], [596, 318], [640, 340], [760, 332], [880, 342],
      [998, 334], [998, 46]
    ];
    c.save();
    c.globalAlpha = alpha;
    c.beginPath();
    c.moveTo(pts[0][0] + shift, pts[0][1]);
    for (var i = 1; i < pts.length; i++) {
      var p = pts[i], q = pts[i - 1];
      c.quadraticCurveTo(q[0] + shift, q[1],
        (p[0] + q[0]) / 2 + shift, (p[1] + q[1]) / 2);
    }
    c.closePath();
    var g = c.createLinearGradient(540, 46, 998, 340);
    g.addColorStop(0, '#e3e3c8');
    g.addColorStop(0.35, '#c3d9d6');
    g.addColorStop(0.72, '#a9c9d6');
    g.addColorStop(1, '#93bccd');
    c.fillStyle = g;
    c.fill();
    c.restore();
  }
  function cloud(c, x, y, w, alpha) {
    c.save();
    c.globalAlpha = alpha;
    c.fillStyle = '#fffaf0';
    [[0, 0, 0.52, 0.30], [-0.30, 0.08, 0.36, 0.24],
     [0.32, 0.07, 0.38, 0.25], [0.05, -0.13, 0.34, 0.24]
    ].forEach(function (e) {
      c.beginPath();
      c.ellipse(x + e[0] * w, y + e[1] * w, e[2] * w, e[3] * w * 0.55,
        0, 0, Math.PI * 2);
      c.fill();
    });
    c.globalAlpha = alpha * 0.35;
    c.fillStyle = '#e8c9a0';
    c.beginPath();
    c.ellipse(x, y + w * 0.10, w * 0.46, w * 0.10, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  function bird(c, x, y, s) {
    c.save();
    c.strokeStyle = 'rgba(35,45,55,0.75)';
    c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 9 * s, y);
    c.quadraticCurveTo(x - 3 * s, y - 6 * s, x, y);
    c.quadraticCurveTo(x + 3 * s, y - 6 * s, x + 9 * s, y);
    c.stroke();
    c.restore();
  }

  /* Salt-ground life: cracks, tracks, grass, puddles. Items are
     placed only in open ground (never over Mara, the keepers or the
     caravan), so the flat brown middle gains texture without
     touching a single figure or sack. */
  function crack(c, x, y, len, seed) {
    var r = rng(seed);
    c.save();
    c.strokeStyle = 'rgba(255,244,214,0.55)';
    c.lineWidth = 1.6; c.lineCap = 'round';
    var cx = x, cy = y, a = r() * Math.PI;
    c.beginPath(); c.moveTo(cx, cy);
    for (var i = 0; i < 5; i++) {
      a += (r() - 0.5) * 1.1;
      cx += Math.cos(a) * len / 5;
      cy += Math.sin(a) * len / 14;
      c.lineTo(cx, cy);
    }
    c.stroke();
    c.strokeStyle = 'rgba(120,78,40,0.35)';
    c.beginPath(); c.moveTo(x, y + 2); c.lineTo(cx, cy + 2); c.stroke();
    c.restore();
  }
  function grass(c, x, y, s, seed) {
    var r = rng(seed);
    c.save();
    c.lineCap = 'round';
    for (var i = 0; i < 9; i++) {
      var dx = (r() - 0.5) * 26 * s, h = (16 + r() * 20) * s;
      c.strokeStyle = i % 3 ? 'rgba(122,110,52,0.85)'
        : 'rgba(84,110,58,0.9)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + dx * 0.4, y);
      c.quadraticCurveTo(x + dx * 0.7, y - h * 0.6, x + dx, y - h);
      c.stroke();
    }
    c.restore();
  }
  function puddle(c, x, y, rx) {
    c.save();
    var g = c.createLinearGradient(x - rx, y, x + rx, y);
    g.addColorStop(0, '#7fb8c4');
    g.addColorStop(0.45, '#cfe8e2');
    g.addColorStop(1, '#5f9fb2');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, y, rx, rx * 0.20, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(255,250,230,0.8)';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(x - rx * 0.25, y - 2, rx * 0.42, rx * 0.07, 0,
      Math.PI * 1.05, Math.PI * 1.75);
    c.stroke();
    c.fillStyle = 'rgba(255,214,140,0.55)';
    c.beginPath();
    c.ellipse(x - rx * 0.45, y, rx * 0.20, rx * 0.05, 0, 0,
      Math.PI * 2);
    c.fill();
    c.restore();
  }
  function tracks(c) {
    c.save();
    c.lineCap = 'round';
    [[0, 'rgba(105,66,36,0.50)', 5], [16, 'rgba(105,66,36,0.45)', 5],
     [2, 'rgba(255,240,205,0.35)', 2]
    ].forEach(function (t) {
      c.strokeStyle = t[1]; c.lineWidth = t[2];
      c.beginPath();
      c.moveTo(318 + t[0], 648);
      c.bezierCurveTo(352 + t[0], 566, 398 + t[0], 492, 452 + t[0], 428);
      c.stroke();
    });
    c.restore();
  }
  function groundLife(c) {
    tracks(c);
    puddle(c, 388, 528, 50);
    puddle(c, 356, 438, 34);
    puddle(c, 292, 624, 36);
    puddle(c, 612, 636, 46);
    var r = rng(31502), i, x, y;
    for (i = 0; i < 46; i++) {           /* cracks in open ground */
      x = 322 + r() * 150; y = 356 + r() * 282;
      crack(c, x, y, 26 + r() * 44, 4000 + i);
    }
    for (i = 0; i < 30; i++) {           /* foreground cracks */
      x = 300 + r() * 630; y = 606 + r() * 36;
      crack(c, x, y, 30 + r() * 52, 5000 + i);
    }
    for (i = 0; i < 16; i++) {
      grass(c, 330 + r() * 128, 380 + r() * 248, 0.8 + r() * 0.7,
        6000 + i);
    }
    for (i = 0; i < 12; i++) {
      grass(c, 310 + r() * 620, 628 + r() * 16, 0.7 + r() * 0.6,
        7000 + i);
    }
    grain(c, 300, 340, 960, 646, 900, 31503, 0.08);
  }

  function bTag(c) {
    c.save();
    c.shadowColor = 'rgba(40,25,10,0.35)'; c.shadowBlur = 6;
    c.shadowOffsetY = 2;
    rr(c, 665, 245, 260, 62, 12);
    c.fillStyle = '#a63d2c'; c.fill();
    c.shadowColor = 'transparent';
    c.lineWidth = 2; c.strokeStyle = '#fdf0d4'; c.stroke();
    c.beginPath();
    c.arc(700, 276, 19, 0, Math.PI * 2);
    c.fillStyle = '#fdf6e3'; c.fill();
    c.fillStyle = '#a63d2c';
    c.font = '700 22px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('B', 700, 277);
    c.textAlign = 'left'; c.fillStyle = '#fdf6e3';
    c.font = '700 27px Georgia, serif';
    c.fillText('+150 -60', 730, 266);
    c.font = '700 18px Georgia, serif';
    c.fillText('LETTER WET · 9 min', 730, 292);
    c.restore();
  }

  G.sceneClimax = function (c) {
    if (prev) prev(c);
    /* 1 — melt the rectangle: feathered continuous sky */
    skyBand(c, -46, 0.22);
    skyBand(c, -24, 0.45);
    skyBand(c, 0, 1);
    /* horizon haze where sky meets salt, wavy both ways */
    c.save();
    var hz = c.createLinearGradient(0, 292, 0, 352);
    hz.addColorStop(0, 'rgba(243,226,188,0)');
    hz.addColorStop(0.55, 'rgba(243,226,188,0.42)');
    hz.addColorStop(1, 'rgba(220,178,116,0)');
    c.fillStyle = hz;
    c.beginPath();
    c.moveTo(520, 306);
    c.bezierCurveTo(660, 292, 820, 318, 998, 300);
    c.lineTo(998, 352);
    c.bezierCurveTo(820, 338, 660, 360, 520, 344);
    c.closePath(); c.fill();
    c.restore();
    /* clouds + birds stride across the old seam line */
    cloud(c, 612, 168, 190, 0.92);
    cloud(c, 828, 128, 210, 0.95);
    cloud(c, 742, 222, 160, 0.85);
    cloud(c, 902, 216, 108, 0.8);
    cloud(c, 566, 262, 120, 0.75);
    bird(c, 640, 150, 1); bird(c, 690, 196, 0.85);
    bird(c, 856, 172, 0.9); bird(c, 596, 214, 0.75);
    grain(c, 500, 50, 995, 340, 1100, 31501, 0.07);
    /* 2 — living salt ground, zero sacks added */
    groundLife(c);
    /* 3 — redraw exactly what the sky band covered */
    pill(c, 572, 80, 'Bell Causeway', '0.8 km', 19);
    pill(c, 388, 252, 'Mara Venn, 17', 'letter 5 of 6', 17);
    bTag(c);
    pill(c, 712, 312, 'Keeper Ysolde', 'haul-out!', 16);
  };
})();
