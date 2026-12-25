/* THE SALT LEDGER v3.29 — deep perspective mass.
   Light from the left in every frame: each block shows a lit left
   face, a darker right face and a pale top; every shadow falls
   right-and-down, length proportional to height. Sacks stop being
   a repeated SALT pattern: open mouths of sparkling salt, stitched
   seams, spilled piles, step-sacks and tied necks, at varied sizes
   and angles — at most two small SALT plaques per frame. */
(function () {
  'use strict';
  var G = window.SL3;
  var INK = '#17303a';
  function rng(seed) {
    var a = (seed * 2654435761) >>> 0;
    return function () {
      a = (a * 1664525 + 1013904223) >>> 0;
      return a / 4294967296;
    };
  }
  function text(c, str, x, y, size, col, align, weight) {
    c = window.__SL329Text || c;
    c.save();
    c.font = (weight || 700) + ' ' + size + 'px Georgia, serif';
    c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'middle';
    c.fillText(str, x, y);
    c.restore();
  }

  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  }
  /* Long shadow: sun low on the left, so shadows stretch to the
     right and slightly down, length ~1.5x the object's height. */
  function longShadow(c, x, y, w, h, alpha) {
    var L = h * 1.55;
    poly(c, [[x - w * 0.42, y], [x + w * 0.42, y],
             [x + w * 0.42 + L, y + h * 0.30], [x - w * 0.42 + L * 0.82, y + h * 0.30]],
         'rgba(74,44,52,' + (alpha || 0.30) + ')');
    poly(c, [[x - w * 0.30, y], [x + w * 0.30, y],
             [x + w * 0.30 + L * 0.8, y + h * 0.22], [x - w * 0.30 + L * 0.66, y + h * 0.22]],
         'rgba(52,30,44,0.22)');
  }
  /* Foreground salt ground with real perspective: plate rows grow
     toward the viewer, seams converge on the vanishing point, each
     plate has a lit top and a shaded lip. Far edge hazes out. */
  function groundPatch(c, pts, seed, tone) {
    c.save();
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.closePath(); c.clip();
    var top = Math.min.apply(null, pts.map(function (p) { return p[1]; }));
    var g = c.createLinearGradient(0, top, 0, 650);
    g.addColorStop(0, tone ? tone[0] : '#f3d9a4');
    g.addColorStop(0.45, tone ? tone[1] : '#eec493');
    g.addColorStop(1, tone ? tone[2] : '#dd9c6d');
    c.fillStyle = g; c.fillRect(0, top, 1280, 650 - top);
    var r = rng(seed), i, j;
    /* converging seams */
    c.strokeStyle = 'rgba(146,92,54,0.45)'; c.lineWidth = 2;
    for (i = -6; i <= 10; i++) {
      c.beginPath();
      c.moveTo(720 + i * 26, 272);
      c.lineTo(720 + i * 190, 650); c.stroke();
    }
    /* plate rows: spacing grows downward (perspective), each row
       casts a thin shaded lip on its lower edge */
    var y = top + 8, step = 13;
    while (y < 648) {
      c.strokeStyle = 'rgba(255,246,220,0.55)'; c.lineWidth = 2.4;
      c.beginPath();
      for (j = 0; j <= 1280; j += 80) {
        var yy = y + Math.sin((j + seed * 37) * 0.011) * 4;
        j ? c.lineTo(j, yy) : c.moveTo(j, yy);
      }
      c.stroke();
      c.strokeStyle = 'rgba(150,94,52,0.38)'; c.lineWidth = 3.2;
      c.beginPath();
      for (j = 0; j <= 1280; j += 80) {
        var y2 = y + 5 + Math.sin((j + seed * 37) * 0.011) * 4;
        j ? c.lineTo(j, y2) : c.moveTo(j, y2);
      }
      c.stroke();
      y += step; step *= 1.34;
    }
    /* scattered salt sparkle + rose mud pans, denser near viewer */
    for (i = 0; i < 260; i++) {
      var px = r() * 960, py = top + Math.pow(r(), 0.6) * (646 - top);
      var s = 1 + (py - top) / 90;
      c.fillStyle = r() > 0.32 ? 'rgba(255,252,240,0.75)' : 'rgba(198,120,86,0.5)';
      c.fillRect(px, py, s * 2.2, s);
    }
    for (i = 0; i < 9; i++) {
      var ex = 40 + r() * 880, ey = top + 30 + r() * (600 - top);
      var ew = 46 + (ey - top) * 0.35;
      c.fillStyle = i % 2 ? 'rgba(94,178,184,0.34)' : 'rgba(214,138,104,0.36)';
      c.beginPath(); c.ellipse(ex, ey, ew, ew * 0.16, -0.04, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,250,232,0.5)';
      c.beginPath(); c.ellipse(ex - ew * 0.3, ey - 3, ew * 0.42, ew * 0.05, -0.04, 0, Math.PI * 2); c.fill();
    }
    /* atmospheric haze on the far edge of the patch */
    var hz = c.createLinearGradient(0, top, 0, top + 74);
    hz.addColorStop(0, 'rgba(255,244,214,0.55)');
    hz.addColorStop(1, 'rgba(255,244,214,0)');
    c.fillStyle = hz; c.fillRect(0, top, 1280, 74);
    c.restore();
  }
  /* One sack as a solid block: pale top face, lit left face, dark
     right face, bulging silhouette. kind: open|stitched|spilled|
     step|tied. plaque=true draws the frame's one small SALT label. */
  function sack(c, x, y, w, h, rot, kind, stripe, plaque, seed) {
    longShadow(c, x, y, w, h * 0.92, 0.30);
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    var hw = w / 2, topY = -h, bulge = w * 0.07;
    var body = [[-hw, 0], [-hw - bulge, -h * 0.42], [-hw * 0.86, topY + h * 0.10],
                [-hw * 0.55, topY], [hw * 0.55, topY], [hw * 0.88, topY + h * 0.12],
                [hw + bulge, -h * 0.40], [hw, 0]];
    poly(c, body, '#e9d3a8', 'rgba(96,62,38,0.85)', 2.4);
    /* right face in shade, left face lit — same sun every time */
    c.save();
    c.beginPath();
    body.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.closePath(); c.clip();
    var lg = c.createLinearGradient(-hw, 0, hw, 0);
    lg.addColorStop(0, 'rgba(255,250,228,0.85)');
    lg.addColorStop(0.42, 'rgba(255,244,210,0.12)');
    lg.addColorStop(0.72, 'rgba(122,78,48,0.30)');
    lg.addColorStop(1, 'rgba(84,50,38,0.55)');
    c.fillStyle = lg; c.fillRect(-hw - bulge, topY, w + bulge * 2, h);
    /* cloth folds: vertical light/shade pairs following the bulge */
    var r = rng(seed || 7);
    for (var i = 0; i < 5; i++) {
      var fx = -hw * 0.8 + i * w * 0.19 + r() * 6;
      c.strokeStyle = 'rgba(110,72,42,0.35)'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(fx, topY + h * 0.16);
      c.quadraticCurveTo(fx - 5, -h * 0.45, fx + 3, -4); c.stroke();
      c.strokeStyle = 'rgba(255,252,238,0.6)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(fx + 5, topY + h * 0.16);
      c.quadraticCurveTo(fx, -h * 0.45, fx + 8, -4); c.stroke();
    }
    if (stripe) {
      c.fillStyle = stripe;
      c.fillRect(-hw - bulge, -h * 0.30, w + bulge * 2, h * 0.13);
      c.fillStyle = 'rgba(70,40,34,0.35)';
      c.fillRect(hw * 0.25, -h * 0.30, hw * 0.85, h * 0.13);
    }
    c.restore();
    if (kind === 'open') {
      /* rolled rim + white salt mound catching the light */
      c.fillStyle = '#c8a878';
      c.beginPath(); c.ellipse(0, topY + 2, hw * 0.62, h * 0.13, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(96,62,38,0.9)'; c.lineWidth = 2.4; c.stroke();
      c.fillStyle = '#fffdf4';
      c.beginPath(); c.ellipse(-hw * 0.08, topY - h * 0.015, hw * 0.5, h * 0.115, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(214,196,160,0.8)';
      c.beginPath(); c.ellipse(hw * 0.24, topY + h * 0.02, hw * 0.26, h * 0.07, 0, 0, Math.PI * 2); c.fill();
      sparkle(c, 0, topY, hw * 0.9, h * 0.16, seed || 3);
    } else if (kind === 'tied') {
      poly(c, [[-hw * 0.34, topY], [0, topY - h * 0.30], [hw * 0.34, topY]], '#dcc096', 'rgba(96,62,38,0.8)', 2);
      poly(c, [[0, topY - h * 0.30], [hw * 0.34, topY], [0, topY]], 'rgba(110,72,42,0.45)');
      c.strokeStyle = '#8a4a34'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-hw * 0.36, topY + 3); c.lineTo(hw * 0.36, topY + 3); c.stroke();
      c.beginPath(); c.moveTo(hw * 0.3, topY + 3);
      c.quadraticCurveTo(hw * 0.62, topY + h * 0.16, hw * 0.5, topY + h * 0.30); c.stroke();
    } else {
      /* stitched / step / spilled: a sewn seam, never a plaque row */
      c.strokeStyle = 'rgba(96,62,38,0.75)'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(-hw * 0.8, topY + h * 0.14);
      c.quadraticCurveTo(0, topY + h * 0.02, hw * 0.8, topY + h * 0.14); c.stroke();
      c.strokeStyle = '#7a4a30'; c.lineWidth = 2.4;
      for (var k = 0; k < 7; k++) {
        var sx = -hw * 0.68 + k * w * 0.19, sy = topY + h * 0.135 - Math.sin(k / 6 * Math.PI) * h * 0.045;
        c.beginPath();
        c.moveTo(sx - 5, sy - 5); c.lineTo(sx + 5, sy + 5);
        c.moveTo(sx + 5, sy - 5); c.lineTo(sx - 5, sy + 5); c.stroke();
      }
      if (kind === 'stitched') {
        c.save(); c.translate(-hw * 0.42, -h * 0.52); c.rotate(-0.09);
        c.fillStyle = '#b98d5e'; c.fillRect(-w * 0.15, -h * 0.14, w * 0.3, h * 0.28);
        c.strokeStyle = 'rgba(90,58,34,0.8)'; c.setLineDash([5, 4]); c.lineWidth = 2;
        c.strokeRect(-w * 0.15, -h * 0.14, w * 0.3, h * 0.28); c.restore();
      }
      if (kind === 'step') {
        /* top face dominant: it is a step across the channel */
        poly(c, [[-hw * 0.86, topY + h * 0.10], [-hw * 0.55, topY], [hw * 0.55, topY],
                 [hw * 0.88, topY + h * 0.12], [hw * 0.7, topY + h * 0.30], [-hw * 0.7, topY + h * 0.30]],
             'rgba(255,248,224,0.75)');
        c.fillStyle = 'rgba(140,96,58,0.55)';
        c.beginPath(); c.ellipse(-hw * 0.3, topY + h * 0.18, w * 0.11, h * 0.07, -0.2, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(hw * 0.28, topY + h * 0.22, w * 0.11, h * 0.07, -0.2, 0, Math.PI * 2); c.fill();
      }
    }
    if (plaque) {
      var tc = window.__SL329Text;
      if (tc && tc !== c) { tc.save(); tc.translate(x, y); tc.rotate(rot || 0);
        tc.translate(hw * 0.08, -h * 0.52); tc.rotate(-0.05); }
      c.save(); c.translate(hw * 0.08, -h * 0.52); c.rotate(-0.05);
      c.fillStyle = '#fdf3da'; c.fillRect(-34, -17, 68, 34);
      c.strokeStyle = '#8a5a34'; c.setLineDash([4, 3]); c.lineWidth = 1.8;
      c.strokeRect(-34, -17, 68, 34); c.setLineDash([]);
      text(c, 'SALT', 0, 1, 19, '#6d4426', 'center', 800);
      c.restore();
      if (tc && tc !== c) tc.restore();
    }
    c.restore();
    if (kind === 'spilled') {
      /* salt pouring out into a sparkling cone on the ground */
      poly(c, [[x + hw * 0.55, y + 2], [x + hw * 1.25, y + 2], [x + hw * 0.9, y - h * 0.34]],
           '#fffdf2', 'rgba(190,164,120,0.7)', 1.6);
      poly(c, [[x + hw * 0.9, y - h * 0.34], [x + hw * 1.25, y + 2], [x + hw * 0.9, y + 2]],
           'rgba(214,196,160,0.85)');
      sparkle(c, x + hw * 0.9, y - h * 0.16, w * 0.55, h * 0.3, (seed || 5) + 9);
    }
  }
  function sparkle(c, x, y, w, h, seed) {
    var r = rng(seed * 31 + 7);
    c.fillStyle = '#ffffff';
    for (var i = 0; i < 26; i++) {
      var px = x + (r() - 0.5) * w, py = y + (r() - 0.5) * h, s = 1.4 + r() * 2.4;
      c.globalAlpha = 0.55 + r() * 0.45;
      c.fillRect(px, py, s, s * 0.6);
    }
    c.globalAlpha = 1;
  }
  /* A house as three faces: lit front, shaded side, two roof planes,
     chimney shadow thrown long to the right. */
  function house3(c, x, base, w, h, roof, wall) {
    longShadow(c, x + w * 0.1, base, w * 1.15, h, 0.26);
    var d = w * 0.34, rise = h * 0.34;
    poly(c, [[x + w / 2, base - h], [x + w / 2 + d, base - h - rise * 0.55],
             [x + w / 2 + d, base - rise * 0.55], [x + w / 2, base]], shade(wall, -52), 'rgba(80,50,36,0.7)', 2);
    poly(c, [[x - w / 2, base - h], [x + w / 2, base - h], [x + w / 2, base], [x - w / 2, base]],
         wall, 'rgba(80,50,36,0.7)', 2);
    var lg = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    lg.addColorStop(0, 'rgba(255,250,230,0.55)'); lg.addColorStop(1, 'rgba(110,70,44,0.28)');
    c.fillStyle = lg; c.fillRect(x - w / 2, base - h, w, h);
    poly(c, [[x - w / 2 - 9, base - h], [x, base - h - rise], [x + w / 2 + 9, base - h]],
         roof, 'rgba(70,36,30,0.8)', 2.2);
    poly(c, [[x, base - h - rise], [x + w / 2 + 9, base - h], [x + w / 2 + d + 7, base - h - rise * 0.55]],
         shade(roof, -46), 'rgba(70,36,30,0.8)', 2);
    poly(c, [[x, base - h - rise], [x - w / 2 - 9, base - h], [x, base - h]],
         'rgba(255,240,210,0.30)');
    c.fillStyle = '#5d4030'; c.fillRect(x + w * 0.18, base - h - rise * 0.92, w * 0.13, rise * 0.62);
    c.fillStyle = 'rgba(255,255,255,0.75)';
    c.beginPath(); c.ellipse(x + w * 0.3, base - h - rise * 1.12, w * 0.13, rise * 0.17, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffd98a'; c.fillRect(x - w * 0.34, base - h * 0.68, w * 0.24, h * 0.3);
    c.strokeStyle = '#6d4a30'; c.lineWidth = 2.4; c.strokeRect(x - w * 0.34, base - h * 0.68, w * 0.24, h * 0.3);
    c.beginPath(); c.moveTo(x - w * 0.22, base - h * 0.68); c.lineTo(x - w * 0.22, base - h * 0.38); c.stroke();
    poly(c, [[x + w * 0.12, base], [x + w * 0.12, base - h * 0.52], [x + w * 0.38, base - h * 0.52], [x + w * 0.38, base]],
         '#6d4a30', 'rgba(60,38,26,0.8)', 2);
  }
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    function cl(v) { return Math.max(0, Math.min(255, v)); }
    return 'rgb(' + cl((n >> 16) + amt) + ',' + cl(((n >> 8) & 255) + amt) + ',' + cl((n & 255) + amt) + ')';
  }
  /* A keeper with volume: shaded coat, sphere-lit head, folded apron
     with wavy hem, waist ties and a pocket holding a real letter.
     (x, base) is the feet; s scales a ~215px figure. */
  function keeper3(c, x, base, s, coat, apron, hat, glasses) {
    longShadow(c, x, base, 74 * s, 205 * s, 0.30);
    c.save(); c.translate(x, base); c.scale(s, s);
    /* coat: lit left, dark right, flared hem */
    poly(c, [[-34, -168], [34, -168], [46, 0], [-46, 0]], coat, 'rgba(40,34,40,0.75)', 2.4);
    poly(c, [[6, -168], [34, -168], [46, 0], [10, 0]], 'rgba(24,20,38,0.38)');
    poly(c, [[-34, -168], [-16, -168], [-24, 0], [-46, 0]], 'rgba(255,246,220,0.30)');
    /* arms: tapered sleeves, hands clear of the apron */
    poly(c, [[-34, -160], [-58, -96], [-44, -88], [-26, -140]], shade(coat, -14), 'rgba(40,34,40,0.7)', 2);
    poly(c, [[34, -160], [60, -104], [46, -94], [26, -142]], shade(coat, -42), 'rgba(40,34,40,0.7)', 2);
    c.fillStyle = '#e8b48c';
    c.beginPath(); c.arc(-50, -90, 9, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(52, -98, 9, 0, Math.PI * 2); c.fill();
    if (apron) {
      /* folded apron: irregular wavy hem, fold light/shade stripes */
      var ap = [[-27, -148], [27, -148], [33, -52], [24, -40], [12, -50],
                [0, -38], [-13, -50], [-25, -41], [-33, -54]];
      poly(c, ap, apron, 'rgba(90,64,40,0.85)', 2.2);
      c.save();
      c.beginPath();
      ap.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
      c.closePath(); c.clip();
      for (var i = 0; i < 6; i++) {
        var fx = -27 + i * 11;
        c.fillStyle = i % 2 ? 'rgba(110,78,48,0.30)' : 'rgba(255,252,240,0.55)';
        poly(c, [[fx, -148], [fx + 6, -148], [fx + 9, -38], [fx + 2, -38]], c.fillStyle);
      }
      c.fillStyle = 'rgba(120,84,50,0.20)'; c.fillRect(-33, -66, 66, 30);
      c.restore();
      /* neck strap + waist ties knotted at the side */
      c.strokeStyle = shade(apron, -70); c.lineWidth = 4;
      c.beginPath(); c.moveTo(-20, -148); c.quadraticCurveTo(0, -172, 20, -148); c.stroke();
      c.beginPath(); c.moveTo(-31, -112); c.lineTo(31, -112); c.stroke();
      poly(c, [[31, -112], [52, -124], [48, -104]], shade(apron, -46), 'rgba(90,64,40,0.8)', 1.8);
      poly(c, [[31, -110], [50, -96], [38, -88]], shade(apron, -66), 'rgba(90,64,40,0.8)', 1.8);
      /* pocket with a letter and a salt spoon poking out */
      c.save(); c.translate(9, -84); c.rotate(0.05);
      c.fillStyle = '#fdf6e0'; c.fillRect(-11, -22, 22, 26);
      c.strokeStyle = '#a63d2c'; c.lineWidth = 1.8; c.strokeRect(-11, -22, 22, 26);
      c.fillStyle = '#a63d2c'; c.beginPath(); c.arc(0, -9, 4.6, 0, Math.PI * 2); c.fill();
      c.restore();
      c.strokeStyle = '#8a8f96'; c.lineWidth = 3.4;
      c.beginPath(); c.moveTo(-16, -70); c.lineTo(-22, -96); c.stroke();
      c.fillStyle = '#c9ced4';
      c.beginPath(); c.ellipse(-23, -100, 6, 8, 0.4, 0, Math.PI * 2); c.fill();
      poly(c, [[-24, -78], [24, -78], [21, -50], [-21, -50]], shade(apron, -26), 'rgba(90,64,40,0.85)', 2);
      c.strokeStyle = 'rgba(90,64,40,0.8)'; c.setLineDash([4, 3]); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-24, -74); c.lineTo(24, -74); c.stroke(); c.setLineDash([]);
    }
    /* head: sphere shading, light from the left */
    c.fillStyle = '#eebd96';
    c.beginPath(); c.arc(0, -186, 25, 0, Math.PI * 2); c.fill();
    c.save(); c.beginPath(); c.arc(0, -186, 25, 0, Math.PI * 2); c.clip();
    var hg = c.createLinearGradient(-25, 0, 25, 0);
    hg.addColorStop(0, 'rgba(255,248,226,0.75)');
    hg.addColorStop(0.55, 'rgba(255,248,226,0)');
    hg.addColorStop(1, 'rgba(120,70,44,0.45)');
    c.fillStyle = hg; c.fillRect(-25, -211, 50, 50); c.restore();
    c.strokeStyle = 'rgba(90,58,38,0.8)'; c.lineWidth = 2;
    c.beginPath(); c.arc(0, -186, 25, 0, Math.PI * 2); c.stroke();
    c.fillStyle = INK;
    c.beginPath(); c.arc(-9, -188, 2.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(9, -188, 2.6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, -178, 8, 0.25, Math.PI - 0.25); c.stroke();
    if (glasses) {
      c.strokeStyle = '#3a3f46'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(-10, -188, 10, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(11, -188, 10, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(0, -190); c.lineTo(1, -190); c.stroke();
    }
    /* hat: brim ellipse with shaded underside + two crown faces */
    c.fillStyle = shade(hat, -44);
    c.beginPath(); c.ellipse(2, -204, 38, 10, -0.05, 0, Math.PI * 2); c.fill();
    c.fillStyle = hat;
    c.beginPath(); c.ellipse(-2, -207, 38, 10, -0.05, 0, Math.PI * 2); c.fill();
    poly(c, [[-21, -206], [-15, -234], [4, -238], [4, -206]], hat, 'rgba(60,40,30,0.7)', 2);
    poly(c, [[4, -238], [19, -232], [22, -206], [4, -206]], shade(hat, -48), 'rgba(60,40,30,0.7)', 2);
    c.fillStyle = '#a63d2c'; c.fillRect(-20, -214, 42, 7);
    /* boots */
    c.fillStyle = '#4a3428';
    c.fillRect(-30, -12, 20, 12); c.fillRect(12, -12, 20, 12);
    c.restore();
  }
  /* The sealed letter, fully exposed: paper with a cast shadow,
     folded corner, wax seal — nothing stands over its words. */
  function letter3(c, x, y, w, h, lines, seal) {
    poly(c, [[x + 14, y + h], [x + w + 14, y + h], [x + w + 74, y + h + 26], [x + 60, y + h + 26]],
         'rgba(74,44,52,0.32)');
    var tc2 = window.__SL329Text;
    if (tc2 && tc2 !== c) { tc2.save(); tc2.translate(x, y); tc2.rotate(-0.012); }
    c.save(); c.translate(x, y); c.rotate(-0.012);
    var g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#fff8e2'); g.addColorStop(0.75, '#fdf0cd'); g.addColorStop(1, '#ecd9ac');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#8a6a44'; c.lineWidth = 2.6; c.strokeRect(0, 0, w, h);
    poly(c, [[w - 34, 0], [w, 34], [w - 34, 34]], '#e2c892', 'rgba(138,106,68,0.8)', 1.8);
    c.strokeStyle = 'rgba(160,120,70,0.5)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(16, 14); c.lineTo(w - 16, 14); c.stroke();
    text(c, lines[0], w / 2, 44, 40, INK, 'center', 800);
    text(c, lines[1], w / 2, 82, 24, '#a63d2c', 'center', 700, 'Georgia, serif');
    text(c, lines[2], w / 2, 112, 19, '#5d4632', 'center', 700);
    text(c, lines[3], w / 2, 138, 17, '#5d4632', 'center', 700);
    c.fillStyle = '#b03a2e';
    c.beginPath(); c.arc(w - 44, h - 34, 21, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,220,200,0.55)';
    c.beginPath(); c.arc(w - 52, h - 42, 8, 0, Math.PI * 2); c.fill();
    text(c, seal, w - 44, h - 33, 19, '#fff3d6', 'center', 800);
    c.restore();
    if (tc2 && tc2 !== c) tc2.restore();
  }
  window.__SL329 = { poly: poly, longShadow: longShadow, groundPatch: groundPatch,
                     sack: sack, house3: house3, keeper3: keeper3, letter3: letter3, shade: shade };
})();
