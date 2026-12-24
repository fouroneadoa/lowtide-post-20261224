/* THE SALT LEDGER v3.6 — seamless curved salt hills.
   One dawn world: sun low at left, every mass is a single continuous
   curved body — bright crest on the sun side melting into a smooth
   lee shadow at right. No facets, no mosaic, no quilt lines: form
   comes from gradient + a thousand fine salt strokes that follow
   each slope. Left and right earth share one palette band so the
   saturation stays even across the frame. */
(function () {
  'use strict';
  var G = window.SL3;

  /* own seeded rng so strokes are identical every run */
  function rng(seed) {
    var a = (seed * 2654435761) >>> 0 || 1;
    return function () {
      a ^= a << 13; a >>>= 0; a ^= a >> 17; a ^= a << 5; a >>>= 0;
      return a / 4294967296;
    };
  }

  /* One hill mass: a smooth dome whose crest is a single bezier.
     cx,cy = crest centre; w = half width; drop = how far the body
     falls below the crest; tone = [crest, mid, lee] gradient stops.
     The gradient always runs sun-side (upper left) to lee (lower
     right) — the same light direction on every mass, every frame. */
  function hill(c, cx, cy, w, drop, tone, r, strokes) {
    var x0 = cx - w, x1 = cx + w, yb = cy + drop;
    c.save();
    c.beginPath();
    c.moveTo(x0, yb);
    c.bezierCurveTo(x0 + w * 0.04, cy + drop * 0.52,
                    cx - w * 0.46, cy - drop * 0.10, cx, cy);
    c.bezierCurveTo(cx + w * 0.48, cy + drop * 0.08,
                    x1 - w * 0.03, cy + drop * 0.58, x1, yb);
    c.bezierCurveTo(cx + w * 0.5, yb + drop * 0.10,
                    cx - w * 0.5, yb + drop * 0.10, x0, yb);
    c.closePath();
    var g = c.createLinearGradient(cx - w * 0.72, cy - drop * 0.18,
                                   cx + w * 0.78, yb);
    g.addColorStop(0, tone[0]);
    g.addColorStop(0.42, tone[1]);
    g.addColorStop(0.78, tone[2]);
    g.addColorStop(1, tone[3]);
    c.fillStyle = g;
    c.fill();
    c.clip();

    /* lee shadow: a soft dark wash pooling on the right flank,
       feathered in three passes so no edge ever reads as a line */
    for (var k = 0; k < 3; k++) {
      var sg = c.createRadialGradient(cx + w * (0.52 + k * 0.1),
                                      cy + drop * 0.55, 6,
                                      cx + w * 0.62, cy + drop * 0.55,
                                      w * (0.72 - k * 0.13));
      sg.addColorStop(0, 'rgba(96,52,34,0.20)');
      sg.addColorStop(1, 'rgba(96,52,34,0)');
      c.fillStyle = sg;
      c.fillRect(x0, cy - drop * 0.2, w * 2, drop * 1.4);
    }
    /* sun warmth pooling on the left flank, same feathering */
    var wg = c.createRadialGradient(cx - w * 0.48, cy + drop * 0.3, 6,
                                    cx - w * 0.48, cy + drop * 0.3, w * 0.8);
    wg.addColorStop(0, 'rgba(255,214,140,0.16)');
    wg.addColorStop(1, 'rgba(255,226,160,0)');
    c.fillStyle = wg;
    c.fillRect(x0, cy - drop * 0.2, w * 2, drop * 1.4);

    /* a thousand fine salt strokes following the slope: each stroke
       tilts with its side of the crest, length and alpha jittered
       by hand. Strokes, never cells — texture without a grid. */
    c.lineCap = 'round';
    for (var i = 0; i < strokes; i++) {
      var t = r() * 2 - 1;                 /* -1 left flank .. 1 right */
      var sx = cx + t * w * 0.94;
      var crestY = cy + Math.pow(Math.abs(t), 2.1) * drop * 0.62;
      var sy = crestY + Math.pow(r(), 1.35) * drop * 0.95;
      var ang = t * 0.62 + (r() - 0.5) * 0.22;
      var len = 5 + r() * 13 * (0.5 + drop / 260);
      var pick = r();
      c.strokeStyle = pick < 0.42 ? 'rgba(255,236,190,0.34)'
                    : pick < 0.78 ? 'rgba(122,62,28,0.38)'
                                  : 'rgba(255,248,225,0.40)';
      c.lineWidth = 0.8 + r() * 1.3;
      c.beginPath();
      c.moveTo(sx, sy);
      c.quadraticCurveTo(sx + Math.cos(ang) * len * 0.5,
                         sy + Math.sin(ang) * len * 0.5 + 1.2,
                         sx + Math.cos(ang) * len,
                         sy + Math.sin(ang) * len);
      c.stroke();
    }
    /* salt sparkle grain, denser near the crest where dawn hits */
    for (var j = 0; j < strokes / 3; j++) {
      var gt = r() * 2 - 1;
      var gx = cx + gt * w * 0.92;
      var gy = cy + Math.pow(Math.abs(gt), 2.1) * drop * 0.62
             + Math.pow(r(), 1.8) * drop * 0.8;
      c.fillStyle = 'rgba(255,250,232,' + (0.25 + r() * 0.5) + ')';
      c.fillRect(gx, gy, 1.6, 1.6);
    }
    c.restore();

    /* crest light: one soft breathing highlight along the ridge,
       drawn wide and faint under a narrower brighter pass */
    for (var p = 0; p < 3; p++) {
      c.save();
      c.globalAlpha = 0.06 + p * 0.07;
      c.strokeStyle = '#fff0c4';
      c.lineWidth = 13 - p * 4.5;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x0 + w * 0.16, cy + drop * 0.30);
      c.bezierCurveTo(cx - w * 0.5, cy - drop * 0.04, cx - w * 0.1, cy,
                      cx + w * 0.28, cy + drop * 0.10);
      c.stroke();
      c.restore();
    }
  }

  /* a still salt pan: smooth ellipse of dawn water, cream rim,
     one sun glint — a pool, not a tile */
  function pan(c, cx, cy, rx, ry, r) {
    c.save();
    var g = c.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
    g.addColorStop(0, '#7fc4b8');
    g.addColorStop(0.55, '#4f9a94');
    g.addColorStop(1, '#35706e');
    c.beginPath();
    c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(255,243,214,0.45)';
    c.lineWidth = 2.4; c.stroke();
    c.clip();
    c.strokeStyle = 'rgba(255,250,230,0.55)';
    c.lineCap = 'round';
    for (var i = 0; i < 26; i++) {
      var sx = cx - rx + r() * rx * 1.5, sy = cy - ry + r() * ry * 2;
      c.lineWidth = 0.8 + r() * 1.2;
      c.beginPath(); c.moveTo(sx, sy);
      c.lineTo(sx + 6 + r() * 16, sy + (r() - 0.5) * 2); c.stroke();
    }
    c.restore();
  }

  /* G.ground — the whole salt earth as overlapping curved masses:
     far ridge, mid domes left and right of the vanishing valley,
     near masses, and a foreground swell. Both flanks of the frame
     are built from the same tone band, so neither side runs hot
     or washed against the other. */
  G.ground = function (c, seed, flood) {
    var r = rng(seed || 11);
    var HOR = G.HOR, FOOT = G.FOOT;

    /* base earth under everything: one continuous dawn gradient */
    var base = c.createLinearGradient(0, HOR - 6, 0, FOOT);
    base.addColorStop(0, '#e5b26a');
    base.addColorStop(0.45, '#cf8c42');
    base.addColorStop(1, '#9c5f2e');
    c.fillStyle = base;
    c.fillRect(0, HOR - 6, G.W, FOOT - HOR + 6);

    var far  = ['#e7b866', '#d18f42', '#b1763f', '#8f5c30'];
    var mid  = ['#e7b25c', '#cb7f30', '#a8642f', '#7e4a26'];
    var near = ['#e7b058', '#c97d2c', '#a05e2a', '#774522'];

    /* far ridge rolling across the horizon, hazed but warm */
    hill(c, 170, HOR + 6, 270, 128, far, r, 510);
    hill(c, 620, HOR - 2, 300, 116, far, r, 510);
    hill(c, 1080, HOR + 8, 270, 128, far, r, 510);

    /* still pans in the far valley floor */
    pan(c, 300, HOR + 74, 92, 15, r);
    pan(c, 980, HOR + 70, 104, 16, r);

    /* mid domes: the big left and right masses the eye rests on,
       mirror-weighted so left and right carry the same colour */
    hill(c, 195, HOR + 44, 305, 238, mid, r, 1054);
    hill(c, 1085, HOR + 50, 305, 238, mid, r, 1054);
    hill(c, 635, HOR + 76, 280, 196, mid, r, 782);

    /* mid pans tucked against the domes */
    pan(c, 128, HOR + 168, 118, 20, r);
    pan(c, 1152, HOR + 168, 118, 20, r);

    /* near masses shouldering into the foreground corners */
    hill(c, 40, FOOT - 196, 330, 250, near, r, 1088);
    hill(c, 1240, FOOT - 190, 330, 250, near, r, 1088);
    hill(c, 640, FOOT - 118, 440, 190, near, r, 952);

    /* foreground swell along the bottom edge, darkest lee */
    hill(c, 290, FOOT - 52, 470, 128, near, r, 884);
    hill(c, 990, FOOT - 46, 470, 128, near, r, 884);

    /* long soft shadows cast rightward by the low sun, pooling
       in the valleys between masses — atmosphere, not outlines */
    for (var i = 0; i < 7; i++) {
      var sx = 90 + i * 175 + r() * 60, sy = HOR + 130 + r() * 210;
      var sg = c.createRadialGradient(sx, sy, 4, sx, sy, 150 + r() * 90);
      sg.addColorStop(0, 'rgba(92,50,32,0.16)');
      sg.addColorStop(1, 'rgba(92,50,32,0)');
      c.save();
      c.translate(sx, sy); c.scale(1.9, 0.42); c.translate(-sx, -sy);
      c.fillStyle = sg;
      c.beginPath(); c.arc(sx, sy, 190, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    /* unifying pass: soft light pools + fine strokes drawn
       across every seam, so masses read as one continuous earth */
    for (var b = 0; b < 12; b++) {
      var bx = r() * G.W, by = HOR + 40 + r() * (FOOT - HOR - 60);
      var bg2 = c.createRadialGradient(bx, by, 4, bx, by, 130 + r() * 150);
      var warm = b % 2 === 0;
      bg2.addColorStop(0, warm ? 'rgba(255,214,140,0.13)'
                               : 'rgba(96,52,30,0.13)');
      bg2.addColorStop(1, 'rgba(96,52,30,0)');
      c.save();
      c.translate(bx, by); c.scale(1.8, 0.5); c.translate(-bx, -by);
      c.fillStyle = bg2;
      c.beginPath(); c.arc(bx, by, 240, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    c.lineCap = 'round';
    for (var t2 = 0; t2 < 1900; t2++) {
      var tx = r() * G.W;
      var ty = HOR + 14 + Math.pow(r(), 0.8) * (FOOT - HOR - 20);
      var tang = Math.sin(tx / 260) * 0.35 + (r() - 0.5) * 0.25;
      var tlen = 5 + r() * 14;
      var tpick = r();
      c.strokeStyle = tpick < 0.4 ? 'rgba(255,238,196,0.26)'
                    : tpick < 0.8 ? 'rgba(116,58,26,0.30)'
                                  : 'rgba(255,250,230,0.34)';
      c.lineWidth = 0.8 + r() * 1.2;
      c.beginPath(); c.moveTo(tx, ty);
      c.quadraticCurveTo(tx + Math.cos(tang) * tlen * 0.5,
                         ty + Math.sin(tang) * tlen * 0.5 + 1,
                         tx + Math.cos(tang) * tlen,
                         ty + Math.sin(tang) * tlen);
      c.stroke();
    }

    /* flood variant (climax): tide water sheeting over the low
       ground, smooth and translucent, crests still showing */
    if (flood) {
      var fg = c.createLinearGradient(0, flood - 30, 0, FOOT);
      fg.addColorStop(0, 'rgba(79,154,148,0)');
      fg.addColorStop(0.35, 'rgba(79,154,148,0.13)');
      fg.addColorStop(1, 'rgba(43,102,104,0.26)');
      c.fillStyle = fg;
      c.fillRect(0, flood - 30, G.W, FOOT - flood + 30);
      c.strokeStyle = 'rgba(255,250,230,0.4)';
      c.lineCap = 'round';
      for (var j = 0; j < 90; j++) {
        var fx = r() * G.W, fy = flood + r() * (FOOT - flood);
        c.lineWidth = 0.8 + r() * 1.4;
        c.beginPath(); c.moveTo(fx, fy);
        c.lineTo(fx + 10 + r() * 30, fy + (r() - 0.5) * 3); c.stroke();
      }
    }
  };

  /* cover frame draws its earth through the old facet entry
     points — route both to the seamless hills so no facet or
     quilt pan is ever drawn again */
  G.v32Terrain = function (c) { G.ground(c, 11); };
  G.v32Pans = function () {};
})();

