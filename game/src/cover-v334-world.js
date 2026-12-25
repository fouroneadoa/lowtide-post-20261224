/* THE SALT LEDGER v3.34 — world volume pass.
   Lever A: every house/tent is a real 3-face block (bright front
   facing the left sun, clearly darker side face, thick tiled or
   folded-canvas roof, framed door/window, long shadow thrown to
   the right), shrinking with depth along a causeway that narrows
   to the vanishing point. Lever B: clouds are soft cotton clusters
   of many low-alpha ellipses whose edges dissolve — no ribbons,
   no hard outline — warm on the sun side, cool on the shade side. */
(function () {
  'use strict';
  var G = window.SL3;

  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.min(255, ((n >> 16) & 255) * f) | 0;
    var g = Math.min(255, ((n >> 8) & 255) * f) | 0;
    var b = Math.min(255, (n & 255) * f) | 0;
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  G.shade334 = shade;

  /* One soft cloud: 16-24 overlapping ellipses at alpha 0.05-0.16,
     largest and faintest at the rim so the edge melts into sky.
     Warm cream puffs on the left (sun), blue-grey shade puffs low
     on the right. Returns puff count for the build report. */
  G.cloud334 = function (c, x, y, s, seed, alpha) {
    var r = G.rng(seed), i, puffs = 0;
    c.save();
    /* cool under-shade, offset right and down */
    for (i = 0; i < 7; i++) {
      var a = (i / 7) * Math.PI * 2;
      c.globalAlpha = alpha * (0.2 + r() * 0.2);
      c.fillStyle = '#9db8cc';
      c.beginPath();
      c.ellipse(x + (Math.cos(a) * 52 + 26) * s, y + (Math.sin(a) * 13 + 12) * s,
                (44 + r() * 30) * s, (13 + r() * 8) * s, 0, 0, Math.PI * 2);
      c.fill(); puffs++;
    }
    /* warm lit body, denser toward the sunlit left core */
    for (i = 0; i < 15; i++) {
      var t = i / 14, ang = r() * Math.PI * 2, rad = Math.pow(r(), 0.6);
      var px = x + (Math.cos(ang) * 62 * rad - 14 * (1 - rad)) * s;
      var py = y + (Math.sin(ang) * 17 * rad - 6 * (1 - rad)) * s;
      c.globalAlpha = alpha * (0.16 + 0.42 * (1 - rad)) * (0.7 + r() * 0.5);
      c.fillStyle = px < x ? '#fff6e2' : '#f4ead8';
      c.beginPath();
      c.ellipse(px, py, (26 + 34 * (1 - rad) + r() * 16) * s,
                (11 + 13 * (1 - rad) + r() * 6) * s, (r() - 0.5) * 0.25, 0, Math.PI * 2);
      c.fill(); puffs++;
    }
    /* bright sun-kissed crest on the left */
    for (i = 0; i < 4; i++) {
      c.globalAlpha = alpha * 0.38;
      c.fillStyle = '#ffe9bb';
      c.beginPath();
      c.ellipse(x + (-46 + i * 20 + r() * 8) * s, y + (-13 + r() * 6) * s,
                (20 + r() * 12) * s, (8 + r() * 4) * s, 0, 0, Math.PI * 2);
      c.fill(); puffs++;
    }
    c.restore();
    return puffs;
  };

  /* Morning sky: sun low left, 7 soft cloud clusters in two depth
     layers (far layer smaller, paler, more transparent), hazy
     ridge, gulls. No ribbon bands anywhere. */
  G.sky334 = function (c, seed, warm) {
    var g = c.createLinearGradient(0, G.HUD, 900, G.HOR);
    g.addColorStop(0, warm ? '#ffdf9e' : '#ffe7ae');
    g.addColorStop(0.38, '#c4e2ea');
    g.addColorStop(0.75, '#93c6de');
    g.addColorStop(1, '#cfdde6');
    c.fillStyle = g; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    var sg = c.createRadialGradient(150, 140, 8, 150, 140, 250);
    sg.addColorStop(0, 'rgba(255,238,175,0.98)');
    sg.addColorStop(0.22, 'rgba(255,208,112,0.52)');
    sg.addColorStop(1, 'rgba(255,208,112,0)');
    c.fillStyle = sg; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    c.fillStyle = '#fff3c4';
    c.beginPath(); c.arc(150, 140, 33, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(242,160,60,0.65)'; c.lineWidth = 3; c.stroke();
    var r = G.rng(seed), i;
    /* far cloud layer: atmospheric, pale */
    var far = [[300, 92, 0.62], [560, 76, 0.5], [830, 96, 0.58], [1120, 80, 0.48]];
    far.forEach(function (p, j) { G.cloud334(c, p[0], p[1], p[2], seed * 7 + j * 13, 0.42); });
    /* near cloud layer: fuller, warmer */
    var near = [[210, 150, 0.95], [660, 128, 0.8], [1010, 158, 0.88]];
    near.forEach(function (p, j) { G.cloud334(c, p[0], p[1], p[2], seed * 11 + j * 17, 0.62); });
    /* hazy far ridge with lit crest */
    var ridge = [[0, 242], [130, 208], [265, 234], [390, 200], [520, 230], [660, 206],
                 [790, 232], [905, 212], [1030, 236], [1150, 218], [1280, 240]];
    c.beginPath(); c.moveTo(0, G.HOR);
    ridge.forEach(function (p) { c.lineTo(p[0], p[1]); });
    c.lineTo(1280, G.HOR); c.closePath();
    var mg = c.createLinearGradient(0, 195, 0, G.HOR);
    mg.addColorStop(0, 'rgba(126,144,192,0.72)');
    mg.addColorStop(1, 'rgba(196,186,208,0.5)');
    c.fillStyle = mg; c.fill();
    c.strokeStyle = 'rgba(255,242,214,0.6)'; c.lineWidth = 2;
    c.beginPath();
    ridge.forEach(function (p, j) { j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.stroke();
    c.strokeStyle = 'rgba(23,48,58,0.72)'; c.lineWidth = 2.2; c.lineCap = 'round';
    for (i = 0; i < 7; i++) {
      var x = 320 + r() * 720, y = 82 + r() * 74, s = 6 + r() * 7;
      c.beginPath();
      c.moveTo(x - s, y); c.quadraticCurveTo(x - s / 2, y - s * 0.7, x, y);
      c.quadraticCurveTo(x + s / 2, y - s * 0.7, x + s, y); c.stroke();
    }
  };
})();

/* ---- 3-face houses, tents, causeway, salt mass (second half) ---- */
(function () {
  'use strict';
  var G = window.SL3, shade = G.shade334;

  /* A house as a solid block. Front face (left, sunlit) is bright;
     the side face recedes up-right and is a clear step darker;
     the roof has two slopes plus a visible eave thickness, tile
     rows on the lit slope, fold seams on canvas. Door and window
     carry frames. One long shadow falls to the right. */
  G.house334 = function (c, x, base, w, h, roof, wall, opts) {
    opts = opts || {};
    var d = w * 0.44, dy = -h * 0.30;         /* depth offset */
    var top = base - h, rh = h * 0.42;        /* wall top, roof height */
    var haze = opts.haze || 0;
    c.save();
    if (haze) c.globalAlpha = 1 - haze * 0.45;
    /* long shadow to the right, same sun as everything else */
    c.fillStyle = 'rgba(90,45,58,0.30)';
    G.poly(c, [[x - w / 2, base], [x + w / 2 + d, base + dy * 0.4],
               [x + w / 2 + d + w * 0.85, base + w * 0.10],
               [x - w / 2 + w * 0.7, base + w * 0.13]]);
    /* side wall: darker step */
    var sg = c.createLinearGradient(x + w / 2, top, x + w / 2 + d, base);
    sg.addColorStop(0, shade(wall, 0.62)); sg.addColorStop(1, shade(wall, 0.48));
    G.poly(c, [[x + w / 2, top], [x + w / 2 + d, top + dy],
               [x + w / 2 + d, base + dy], [x + w / 2, base]], sg,
           'rgba(70,40,30,0.55)', 1.4);
    /* side window, framed, dimmer */
    if (w > 54) {
      var sx = x + w / 2 + d * 0.34, sy = top + dy * 0.34 + h * 0.24;
      G.poly(c, [[sx, sy], [sx + d * 0.4, sy + dy * 0.4],
                 [sx + d * 0.4, sy + dy * 0.4 + h * 0.26], [sx, sy + h * 0.26]],
             shade('#ffd98a', 0.72), '#5d3b26', 2);
    }
    /* front wall: bright, warm gradient down */
    var fg = c.createLinearGradient(x - w / 2, top, x + w / 2, base);
    fg.addColorStop(0, shade(wall, 1.06)); fg.addColorStop(1, shade(wall, 0.84));
    c.fillStyle = fg; c.fillRect(x - w / 2, top, w, h);
    c.strokeStyle = 'rgba(70,40,30,0.55)'; c.lineWidth = 1.4;
    c.strokeRect(x - w / 2, top, w, h);
    /* sunlit left edge highlight */
    c.fillStyle = 'rgba(255,240,200,0.75)';
    c.fillRect(x - w / 2, top, Math.max(2, w * 0.045), h);
    /* roof side slope (dark) then front slope (lit) */
    var apexX = x, apexY = top - rh;
    G.poly(c, [[apexX, apexY], [apexX + d, apexY + dy],
               [x + w / 2 + d + 5, top + dy], [x + w / 2 + 5, top]],
           shade(roof, 0.58), 'rgba(60,30,26,0.6)', 1.4);
    var rg = c.createLinearGradient(x - w / 2, apexY, x + w / 2, top);
    rg.addColorStop(0, shade(roof, 1.12)); rg.addColorStop(1, shade(roof, 0.82));
    G.poly(c, [[x - w / 2 - 6, top], [apexX, apexY], [x + w / 2 + 6, top]], rg,
           'rgba(60,30,26,0.65)', 1.6);
    /* eave thickness: dark band under the front roof edge */
    c.fillStyle = shade(roof, 0.5);
    c.fillRect(x - w / 2 - 6, top - 2, w + 12, Math.max(3, h * 0.05));
    c.fillStyle = 'rgba(255,226,170,0.8)';
    c.fillRect(x - w / 2 - 6, top - 2, w + 12, 1.6);
    /* tile rows / canvas folds on the lit slope, clipped to it */
    c.save();
    c.beginPath();
    c.moveTo(x - w / 2 - 6, top); c.lineTo(apexX, apexY); c.lineTo(x + w / 2 + 6, top);
    c.closePath(); c.clip();
    c.strokeStyle = opts.canvas ? 'rgba(90,60,40,0.45)' : 'rgba(70,28,24,0.4)';
    c.lineWidth = Math.max(1, w * 0.016);
    var rows = opts.canvas ? 5 : 4, i, t;
    for (i = 1; i <= rows; i++) {
      t = i / (rows + 0.6);
      var yy = apexY + rh * t, half = (w / 2 + 6) * t;
      c.beginPath();
      if (opts.canvas) {           /* vertical fold seams */
        var fx = x - w / 2 + (w * i) / (rows + 1);
        c.moveTo(fx + (apexX - fx) * 0.55, apexY + rh * 0.45);
        c.quadraticCurveTo(fx, top - rh * 0.3, fx, top);
      } else {                     /* horizontal tile courses */
        c.moveTo(x - half, yy);
        c.quadraticCurveTo(x, yy + rh * 0.06, x + half, yy);
      }
      c.stroke();
    }
    c.restore();
    /* ridge cap highlight */
    c.strokeStyle = 'rgba(255,232,185,0.9)'; c.lineWidth = Math.max(1.6, w * 0.03);
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(apexX, apexY); c.lineTo(apexX + d, apexY + dy); c.stroke();
    /* framed door + window on the front */
    if (w > 46) {
      var dw = w * 0.24, dh = h * 0.52, dx = x - w * 0.30;
      c.fillStyle = '#5d3b26'; c.fillRect(dx - 3, base - dh - 3, dw + 6, dh + 3);
      var dg = c.createLinearGradient(dx, base - dh, dx + dw, base);
      dg.addColorStop(0, shade(roof, 0.95)); dg.addColorStop(1, shade(roof, 0.62));
      c.fillStyle = dg; c.fillRect(dx, base - dh, dw, dh);
      c.fillStyle = '#f2b63c';
      c.beginPath(); c.arc(dx + dw - 5, base - dh * 0.48, 2.4, 0, Math.PI * 2); c.fill();
      var wx = x + w * 0.10, wy = top + h * 0.20, ww = w * 0.26, wh = h * 0.30;
      c.fillStyle = '#5d3b26'; c.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
      var wg = c.createLinearGradient(wx, wy, wx + ww, wy + wh);
      wg.addColorStop(0, '#ffe9b0'); wg.addColorStop(1, '#e8a860');
      c.fillStyle = wg; c.fillRect(wx, wy, ww, wh);
      c.strokeStyle = '#5d3b26'; c.lineWidth = 2;
      c.beginPath();
      c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh);
      c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2);
      c.stroke();
    }
    c.restore();
  };

  /* Bell tower as a 3-face block with a pyramidal cap that still
     shows lit + shade slopes and an eave band. */
  G.tower334 = function (c, x, base, w, h, roof, wall) {
    var d = w * 0.5, dy = -h * 0.16, top = base - h;
    c.fillStyle = 'rgba(90,45,58,0.30)';
    G.poly(c, [[x - w / 2, base], [x + w / 2 + d, base + dy * 0.4],
               [x + w / 2 + d + w * 1.1, base + w * 0.12],
               [x - w / 2 + w * 0.8, base + w * 0.15]]);
    G.poly(c, [[x + w / 2, top], [x + w / 2 + d, top + dy],
               [x + w / 2 + d, base + dy], [x + w / 2, base]],
           shade(wall, 0.58), 'rgba(70,40,30,0.55)', 1.4);
    var fg = c.createLinearGradient(x - w / 2, top, x + w / 2, base);
    fg.addColorStop(0, shade(wall, 1.05)); fg.addColorStop(1, shade(wall, 0.82));
    c.fillStyle = fg; c.fillRect(x - w / 2, top, w, h);
    c.strokeStyle = 'rgba(70,40,30,0.55)'; c.lineWidth = 1.4;
    c.strokeRect(x - w / 2, top, w, h);
    c.fillStyle = 'rgba(255,240,200,0.75)';
    c.fillRect(x - w / 2, top, Math.max(2, w * 0.05), h);
    /* arched bell window, framed */
    var bw = w * 0.42, bh = h * 0.30, bx = x - bw / 2, by = top + h * 0.14;
    c.fillStyle = '#5d3b26';
    c.beginPath();
    c.moveTo(bx - 3, by + bh); c.lineTo(bx - 3, by + bw / 2);
    c.arc(x, by + bw / 2, bw / 2 + 3, Math.PI, 0);
    c.lineTo(bx + bw + 3, by + bh); c.closePath(); c.fill();
    c.fillStyle = '#2c1c22';
    c.beginPath();
    c.moveTo(bx, by + bh); c.lineTo(bx, by + bw / 2);
    c.arc(x, by + bw / 2, bw / 2, Math.PI, 0);
    c.lineTo(bx + bw, by + bh); c.closePath(); c.fill();
    c.fillStyle = '#f2b63c';
    c.beginPath();
    c.moveTo(x - bw * 0.26, by + bh * 0.72);
    c.quadraticCurveTo(x, by + bh * 0.18, x + bw * 0.26, by + bh * 0.72);
    c.lineTo(x + bw * 0.34, by + bh * 0.84); c.lineTo(x - bw * 0.34, by + bh * 0.84);
    c.closePath(); c.fill();
    /* cap: lit slope, shade slope, eave thickness */
    var apexY = top - h * 0.42;
    G.poly(c, [[x, apexY], [x + d, apexY + dy], [x + w / 2 + d + 5, top + dy],
               [x + w / 2 + 5, top]], shade(roof, 0.56), 'rgba(60,30,26,0.6)', 1.4);
    var rg = c.createLinearGradient(x - w / 2, apexY, x + w / 2, top);
    rg.addColorStop(0, shade(roof, 1.14)); rg.addColorStop(1, shade(roof, 0.8));
    G.poly(c, [[x - w / 2 - 6, top], [x, apexY], [x + w / 2 + 6, top]], rg,
           'rgba(60,30,26,0.65)', 1.6);
    c.fillStyle = shade(roof, 0.48);
    c.fillRect(x - w / 2 - 6, top - 2, w + 12, Math.max(3, h * 0.035));
    c.strokeStyle = 'rgba(255,232,185,0.9)'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, apexY); c.lineTo(x + d, apexY + dy); c.stroke();
    c.fillStyle = '#f2b63c';
    c.beginPath(); c.arc(x, apexY - 4, 4, 0, Math.PI * 2); c.fill();
  };

  /* Causeway: wide in the foreground, narrowing to the vanishing
     point, plank courses spacing out toward the viewer, edge posts
     shrinking with depth — the eye is led deep into the world. */
  G.causeway334 = function (c, vx, vy, seed) {
    var r = G.rng(seed), i, t;
    /* shadow side (right) then lit deck */
    G.poly(c, [[420, 646], [880, 646], [vx + 26, vy], [vx - 20, vy]],
           'rgba(90,45,58,0.35)');
    var g = c.createLinearGradient(0, vy, 0, 646);
    g.addColorStop(0, '#f6e3ba'); g.addColorStop(1, '#eec48e');
    G.poly(c, [[380, 646], [830, 646], [vx + 18, vy], [vx - 22, vy]], g,
           'rgba(150,96,58,0.85)', 2);
    /* plank courses, geometric spacing */
    c.strokeStyle = 'rgba(150,96,58,0.55)'; c.lineCap = 'round';
    for (i = 1; i <= 9; i++) {
      t = Math.pow(i / 10, 1.7);
      var y = vy + t * (646 - vy);
      var lx = (vx - 22) + (380 - (vx - 22)) * t;
      var rx = (vx + 18) + (830 - (vx + 18)) * t;
      c.lineWidth = 1 + t * 3.2;
      c.beginPath(); c.moveTo(lx, y);
      c.quadraticCurveTo((lx + rx) / 2, y + 4 * t, rx, y); c.stroke();
    }
    /* centre worn line + salt sparkle */
    c.strokeStyle = 'rgba(176,84,58,0.7)'; c.lineWidth = 3;
    c.setLineDash([16, 14]);
    c.beginPath(); c.moveTo(600, 646); c.lineTo(vx - 2, vy + 4); c.stroke();
    c.setLineDash([]);
    for (i = 0; i < 90; i++) {
      t = Math.pow(r(), 1.4);
      var sy = vy + t * (640 - vy);
      var half = 20 + t * 150;
      c.fillStyle = 'rgba(255,252,240,' + (0.35 + r() * 0.5) + ')';
      c.fillRect(vx - 2 + (r() - 0.5) * 2 * half, sy, 2 + t * 3, 1.2 + t * 1.6);
    }
    /* edge posts shrinking to the vanishing point, flags right */
    [0.97, 0.8, 0.63, 0.48, 0.35, 0.24, 0.15].forEach(function (tt, j) {
      var y = vy + tt * (646 - vy);
      var lx = (vx - 22) + (380 - (vx - 22)) * tt;
      var rx = (vx + 18) + (830 - (vx + 18)) * tt;
      var s = 0.22 + tt * 0.95;
      G.flagPost(c, lx - 8 * s, y + 4, s, j % 2 ? '#c8432b' : G.GOLD);
      G.flagPost(c, rx + 8 * s, y + 4, s * 0.92, j % 2 ? G.GOLD : '#14606b');
    });
  };
})();

