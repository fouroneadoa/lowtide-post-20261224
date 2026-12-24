/* v3.8 fix 1+4: stone arch gate (no slab) + trophy house as a 3D block.
   Loaded after v3.7; replaces G.gate outright and G.house for large
   houses only, so the horizon shows through the arch opening. */
(function () {
  var G = window.SL3;
  var V = window.__v38 = window.__v38 || { stacks: {}, labels: {}, sacks: 0 };
  var origHouse = G.house;

  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  }
  function ln(c, x1, y1, x2, y2, col, w) {
    c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
  }
  function tiles(c, x, y, w, h, base, dark, rows) {
    /* layered roof tiles: scalloped rows, darker toward the eave */
    var r, i, rh = h / rows, tw = Math.max(14, w / 16);
    for (r = 0; r < rows; r++) {
      var yy = y + r * rh, inset = (rows - 1 - r) * (w * 0.012);
      c.fillStyle = r % 2 ? dark : base;
      c.beginPath();
      c.moveTo(x + inset, yy + rh);
      for (i = 0; i * tw < w - inset * 2; i++) {
        c.arc(x + inset + i * tw + tw / 2, yy + rh, tw / 2, Math.PI, 0, true);
      }
      c.lineTo(x + w - inset, yy); c.lineTo(x + inset, yy);
      c.closePath(); c.fill();
      ln(c, x + inset, yy + rh, x + w - inset, yy + rh, 'rgba(40,26,18,0.45)', 1.6);
    }
  }
  function stonePier(c, x, top, w, base, seed) {
    /* long shadow to the right: morning light comes from the left */
    poly(c, [[x + w * 0.4, base], [x + w + w * 1.5, base + 16],
             [x + w + w * 1.2, base + 24], [x, base + 8]], 'rgba(74,48,30,0.30)');
    var dx = w * 0.34, dy = -w * 0.16; /* depth: dark right side face */
    poly(c, [[x + w, top], [x + w + dx, top + dy], [x + w + dx, base + dy], [x + w, base]],
         '#8a6f52', 'rgba(58,40,26,0.85)', 2.2);
    var g = c.createLinearGradient(x, top, x + w, base);
    g.addColorStop(0, '#e8d9ba'); g.addColorStop(0.6, '#d9c49c'); g.addColorStop(1, '#bfa27a');
    c.fillStyle = g; c.fillRect(x, top, w, base - top);
    c.strokeStyle = 'rgba(58,40,26,0.9)'; c.lineWidth = 2.6;
    c.strokeRect(x, top, w, base - top);
    var course = Math.max(16, (base - top) / 7), yy, i;
    for (yy = top + course; yy < base - 4; yy += course) {
      ln(c, x + 2, yy, x + w - 2, yy, 'rgba(96,72,44,0.55)', 1.8);
      ln(c, x + w + 2, yy + dy * 0.4, x + w + dx - 2, yy + dy * 0.4, 'rgba(60,42,26,0.5)', 1.6);
      var off = ((Math.round(yy / course) + seed) % 2) * w * 0.28;
      for (i = 0; i < 2; i++) {
        var vx = x + w * 0.3 + off + i * w * 0.34;
        if (vx < x + w - 6) ln(c, vx, yy - course + 3, vx, yy - 3, 'rgba(96,72,44,0.45)', 1.6);
      }
    }
    /* capital + plinth */
    c.fillStyle = '#c9ae7e'; c.fillRect(x - 5, top - 9, w + 10, 11);
    c.strokeStyle = 'rgba(58,40,26,0.9)'; c.lineWidth = 2.2;
    c.strokeRect(x - 5, top - 9, w + 10, 11);
    c.fillStyle = '#a98a5f'; c.fillRect(x - 6, base - 14, w + 12, 14);
    c.strokeRect(x - 6, base - 14, w + 12, 14);
    /* slit window with real depth */
    var wx = x + w * 0.38, wy = top + (base - top) * 0.3, ww = w * 0.24, wh = (base - top) * 0.16;
    c.fillStyle = '#4a3826'; c.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
    var wg = c.createLinearGradient(wx, wy, wx + ww, wy + wh);
    wg.addColorStop(0, '#ffd98a'); wg.addColorStop(1, '#8a5a30');
    c.fillStyle = wg; c.fillRect(wx, wy, ww, wh);
    ln(c, wx + ww / 2, wy, wx + ww / 2, wy + wh, 'rgba(58,40,26,0.85)', 2);
    c.fillStyle = '#c9ae7e'; c.fillRect(wx - 5, wy + wh + 3, ww + 10, 5);
  }

  /* THE SALTGATE ARCH: two stone piers, a true arch band with voussoirs,
     a SHORT tiled roof cap. Nothing crosses the middle: sky, hills and
     the salt road stay visible through the opening. */
  G.gate = function (c, x, base, w, h) {
    var pierW = w * 0.20, span = w * 0.68;
    var lx = x - span / 2 - pierW / 2, rx = x + span / 2 - pierW / 2;
    var spring = base - h * 0.58;           /* arch springing line */
    var archTop = base - h * 0.86;
    stonePier(c, lx, spring, pierW, base, 1);
    stonePier(c, rx, spring, pierW, base, 2);
    /* arch band: outer arc minus inner arc, stone-filled */
    c.save();
    c.beginPath();
    c.ellipse(x, spring, span / 2 + pierW * 0.55, spring - archTop + h * 0.1, 0, Math.PI, 0);
    c.ellipse(x, spring, span / 2 - pierW * 0.1, spring - archTop - h * 0.06, 0, 0, Math.PI, true);
    c.closePath();
    var g = c.createLinearGradient(x - span / 2, archTop, x + span / 2, spring);
    g.addColorStop(0, '#e8d9ba'); g.addColorStop(0.55, '#d3ba8f'); g.addColorStop(1, '#a98a5f');
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(58,40,26,0.92)'; c.lineWidth = Math.max(2, w * 0.008); c.stroke();
    c.clip();
    var i, a;
    for (i = 0; i <= 12; i++) { /* voussoir joints radiating */
      a = Math.PI + (i / 12) * Math.PI;
      ln(c, x + Math.cos(a) * (span / 2 - pierW * 0.2), spring + Math.sin(a) * (spring - archTop),
            x + Math.cos(a) * (span / 2 + pierW * 0.8), spring + Math.sin(a) * (spring - archTop + h * 0.16),
            'rgba(96,72,44,0.6)', 2);
    }
    c.restore();
    /* keystone */
    poly(c, [[x - w * 0.035, archTop - h * 0.02], [x + w * 0.035, archTop - h * 0.02],
             [x + w * 0.025, archTop + h * 0.13], [x - w * 0.025, archTop + h * 0.13]],
         '#c9ae7e', 'rgba(58,40,26,0.9)', 2);
    /* short tiled roof cap, thick eave, dark side slope */
    var roofW = span + pierW * 1.25, roofY = archTop - h * 0.21, roofH = h * 0.21;
    poly(c, [[x + roofW / 2, roofY + roofH], [x + roofW / 2 + w * 0.07, roofY + roofH - h * 0.05],
             [x + w * 0.07, roofY - h * 0.05], [x, roofY]], '#5d3a2a', 'rgba(40,26,18,0.8)', 2);
    poly(c, [[x - roofW / 2, roofY + roofH], [x, roofY], [x + roofW / 2, roofY + roofH]],
         '#a6503a', 'rgba(58,32,22,0.9)', 2.4);
    c.save();
    c.beginPath();
    c.moveTo(x - roofW / 2, roofY + roofH); c.lineTo(x, roofY); c.lineTo(x + roofW / 2, roofY + roofH);
    c.closePath(); c.clip();
    tiles(c, x - roofW / 2, roofY + 2, roofW, roofH, '#c4634a', '#7e3828', 5);
    c.restore();
    var rt, rf, ry, rh2;
    for (rt = 1; rt <= 4; rt++) { /* tile courses parallel to the eave */
      rf = rt / 5; ry = roofY + roofH * rf; rh2 = roofW / 2 * rf;
      ln(c, x - rh2, ry, x + rh2, ry, 'rgba(70,34,24,0.65)', 2.4);
      var tx;
      for (tx = -rh2 + 12; tx < rh2 - 6; tx += 24) {
        ln(c, x + tx, ry - roofH / 5 + 3, x + tx, ry - 2, 'rgba(70,34,24,0.4)', 1.7);
      }
    }
    ln(c, x - roofW / 2 - 4, roofY + roofH, x + roofW / 2 + 4, roofY + roofH, 'rgba(46,28,18,0.95)', Math.max(3, h * 0.02));
    /* bell + lantern hanging in the arch, small against the horizon */
    if (w > 160) {
      ln(c, x, archTop + h * 0.1, x, archTop + h * 0.2, 'rgba(58,40,26,0.9)', 2.4);
      poly(c, [[x - 11, archTop + h * 0.27], [x + 11, archTop + h * 0.27],
               [x + 6, archTop + h * 0.19], [x - 6, archTop + h * 0.19]],
           '#d9a441', 'rgba(90,58,20,0.9)', 2);
      c.fillStyle = '#8a5a20';
      c.beginPath(); c.arc(x, archTop + h * 0.285, 3.4, 0, 7); c.fill();
    }
    V.gate = [Math.round(x - roofW / 2), Math.round(roofY), Math.round(x + roofW / 2), Math.round(base)];
  };

  function win3d(c, x, y, w, h) {
    c.fillStyle = 'rgba(58,40,26,0.35)'; c.fillRect(x + 4, y + 5, w, h); /* cast shade */
    c.fillStyle = '#3d2c1e'; c.fillRect(x - 4, y - 4, w + 8, h + 8);    /* deep frame */
    var g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#ffe2a0'); g.addColorStop(0.55, '#f4b95e'); g.addColorStop(1, '#9a6228');
    c.fillStyle = g; c.fillRect(x, y, w, h);
    ln(c, x + w / 2, y, x + w / 2, y + h, 'rgba(58,40,26,0.9)', 3);
    ln(c, x, y + h / 2, x + w, y + h / 2, 'rgba(58,40,26,0.9)', 3);
    c.fillStyle = '#c9ae7e'; c.fillRect(x - 7, y + h + 4, w + 14, 6);    /* sill */
    c.strokeStyle = 'rgba(58,40,26,0.8)'; c.lineWidth = 1.6;
    c.strokeRect(x - 7, y + h + 4, w + 14, 6);
  }

  /* Trophy house as a real block: dark side wall, thick tiled roof with
     a side slope, chimney, recessed windows, stepped door, long shadow.
     Small houses keep the v3.7 drawing (already 3D at that scale). */
  G.house = function (c, x, base, w, h, roof, wall, haze) {
    if (w < 150 || haze) return origHouse.call(G, c, x, base, w, h, roof, wall, haze);
    var fx = x - w / 2, fw = w * 0.82, dx = w * 0.30, dy = -h * 0.11;
    var wallTop = base - h * 0.58, peak = base - h;
    poly(c, [[fx + fw * 0.3, base], [fx + fw + dx + w * 0.55, base + 20],
             [fx + fw + dx + w * 0.3, base + 30], [fx, base + 10]], 'rgba(74,48,30,0.30)');
    /* side wall, in shade */
    poly(c, [[fx + fw, wallTop], [fx + fw + dx, wallTop + dy],
             [fx + fw + dx, base + dy], [fx + fw, base]], '#cbb086', 'rgba(74,52,32,0.9)', 2.6);
    var i;
    for (i = 1; i < 5; i++) {
      var yy = wallTop + (base - wallTop) * i / 5;
      ln(c, fx + fw + 3, yy, fx + fw + dx - 3, yy + dy, 'rgba(120,90,54,0.4)', 1.8);
    }
    win3d(c, fx + fw + dx * 0.3, wallTop + h * 0.16, w * 0.11, h * 0.17);
    /* front wall, lit */
    var g = c.createLinearGradient(fx, wallTop, fx + fw, base);
    g.addColorStop(0, '#fff6de'); g.addColorStop(0.7, wall || '#fdf0d4'); g.addColorStop(1, '#e3cda2');
    c.fillStyle = g; c.fillRect(fx, wallTop, fw, base - wallTop);
    c.strokeStyle = 'rgba(74,52,32,0.92)'; c.lineWidth = 2.8;
    c.strokeRect(fx, wallTop, fw, base - wallTop);
    for (i = 1; i < 5; i++) { /* plaster courses */
      ln(c, fx + 3, wallTop + (base - wallTop) * i / 5, fx + fw - 3,
         wallTop + (base - wallTop) * i / 5, 'rgba(150,116,70,0.30)', 1.8);
    }
    c.fillStyle = '#a98a5f'; c.fillRect(fx - 4, base - 15, fw + 8, 15); /* foundation */
    c.strokeRect(fx - 4, base - 15, fw + 8, 15);
    /* gable triangle */
    poly(c, [[fx, wallTop], [fx + fw / 2, peak + h * 0.1], [fx + fw, wallTop]],
         '#f7ead0', 'rgba(74,52,32,0.85)', 2.4);
    win3d(c, fx + fw / 2 - w * 0.055, peak + h * 0.24, w * 0.11, h * 0.15);
    /* thick tiled roof: front slope + dark side slope + eave shadow */
    poly(c, [[fx + fw / 2, peak], [fx + fw + 14, wallTop + 6],
             [fx + fw + dx + 12, wallTop + dy + 2], [fx + fw / 2 + dx, peak + dy]],
         '#0e4a54', 'rgba(20,44,50,0.9)', 2.4);
    poly(c, [[fx - 16, wallTop + 8], [fx + fw / 2, peak], [fx + fw + 14, wallTop + 6]],
         roof || '#14606b', 'rgba(20,44,50,0.92)', 2.8);
    c.save();
    c.beginPath();
    c.moveTo(fx - 16, wallTop + 8); c.lineTo(fx + fw / 2, peak); c.lineTo(fx + fw + 14, wallTop + 6);
    c.closePath(); c.clip();
    tiles(c, fx - 16, peak + 4, fw + 32, wallTop - peak + 4, '#1a7282', '#12525e', 6);
    c.restore();
    ln(c, fx - 18, wallTop + 9, fx + fw + 16, wallTop + 7, 'rgba(20,44,50,0.95)', 6);
    c.fillStyle = 'rgba(74,52,32,0.28)'; c.fillRect(fx, wallTop + 10, fw, 10); /* eave shade */
    /* chimney with cap, on the side slope */
    var chx = fx + fw * 0.70, chy = peak + h * 0.07;
    poly(c, [[chx + 24, chy - 34], [chx + 34, chy - 40], [chx + 34, chy + 8], [chx + 24, chy + 12]],
         '#8a5a44', 'rgba(58,36,26,0.9)', 2);
    c.fillStyle = '#b07a5c'; c.fillRect(chx, chy - 34, 24, 46);
    c.strokeStyle = 'rgba(58,36,26,0.9)'; c.lineWidth = 2.2; c.strokeRect(chx, chy - 34, 24, 46);
    ln(c, chx, chy - 18, chx + 24, chy - 18, 'rgba(90,54,36,0.6)', 1.8);
    ln(c, chx, chy - 2, chx + 24, chy - 2, 'rgba(90,54,36,0.6)', 1.8);
    c.fillStyle = '#6e4630'; c.fillRect(chx - 4, chy - 42, 36, 9); c.strokeRect(chx - 4, chy - 42, 36, 9);
    /* windows + arched door with a stone step */
    win3d(c, fx + w * 0.1, wallTop + h * 0.14, w * 0.14, h * 0.2);
    win3d(c, fx + fw - w * 0.24, wallTop + h * 0.14, w * 0.14, h * 0.2);
    var doorX = fx + fw / 2 - w * 0.09, doorY = base - h * 0.34, doorW = w * 0.18;
    c.fillStyle = '#3d2c1e';
    c.beginPath();
    c.moveTo(doorX - 4, base); c.lineTo(doorX - 4, doorY + doorW / 2);
    c.arc(doorX + doorW / 2, doorY + doorW / 2, doorW / 2 + 4, Math.PI, 0);
    c.lineTo(doorX + doorW + 4, base); c.closePath(); c.fill();
    var dg = c.createLinearGradient(doorX, doorY, doorX + doorW, base);
    dg.addColorStop(0, '#8a4a34'); dg.addColorStop(1, '#5d3226');
    c.fillStyle = dg;
    c.beginPath();
    c.moveTo(doorX, base); c.lineTo(doorX, doorY + doorW / 2);
    c.arc(doorX + doorW / 2, doorY + doorW / 2, doorW / 2, Math.PI, 0);
    c.lineTo(doorX + doorW, base); c.closePath(); c.fill();
    ln(c, doorX + doorW / 2, doorY + 4, doorX + doorW / 2, base - 4, 'rgba(40,22,16,0.7)', 2.4);
    c.fillStyle = '#d9a441';
    c.beginPath(); c.arc(doorX + doorW - 8, base - h * 0.16, 3.6, 0, 7); c.fill();
    c.fillStyle = '#c9ae7e'; c.fillRect(doorX - 9, base - 2, doorW + 18, 7); /* step */
    c.strokeStyle = 'rgba(74,52,32,0.85)'; c.lineWidth = 1.8;
    c.strokeRect(doorX - 9, base - 2, doorW + 18, 7);
    V.house = [Math.round(fx - 16), Math.round(peak + dy), Math.round(fx + fw + dx + 12), Math.round(base + 7)];
  };
})();
