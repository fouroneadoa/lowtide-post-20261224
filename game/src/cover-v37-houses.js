/* v3.7 houses: every house / tower / gatehouse redrawn as a true 3D
   block — lit front face, darker side face, roof with ridge + eave
   thickness, recessed windows/door, chimney, balcony, long shadow
   cast to the right (sun from the left). Silhouettes vary by position
   hash so no two buildings repeat as flat icons. */
(function () {
  var G = window.SL3;
  var V = window.__v37 = window.__v37 || { houses: {}, grass: {}, bbox: {}, path: {}, hills: 3 };

  function shade(hex, f) {
    if (!hex || hex[0] !== '#' || hex.length < 7) hex = '#f3e3c2';
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    function cl(v) { return Math.max(0, Math.min(255, Math.round(v))); }
    if (f >= 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
    else { r *= (1 + f); g *= (1 + f); b *= (1 + f); }
    return 'rgb(' + cl(r) + ',' + cl(g) + ',' + cl(b) + ')';
  }
  function poly(c, pts, fill) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function line(c, x1, y1, x2, y2, col, w) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  function longShadow(c, x, base, w, h) {
    c.save(); c.globalAlpha = 0.24; c.fillStyle = '#4a2f1c';
    c.beginPath();
    c.moveTo(x - w / 2, base); c.lineTo(x + w / 2, base);
    c.lineTo(x + w / 2 + h * 0.85, base + h * 0.16);
    c.lineTo(x - w / 2 + h * 0.55, base + h * 0.16);
    c.closePath(); c.fill(); c.restore();
  }
  function window3d(c, x, y, w, h, warm) {
    c.fillStyle = 'rgba(40,26,18,0.85)'; c.fillRect(x - 1.5, y - 1.5, w + 3, h + 3);
    var gr = c.createLinearGradient(x, y, x + w, y + h);
    gr.addColorStop(0, warm ? '#ffe3a8' : '#bfe0e2');
    gr.addColorStop(0.55, warm ? '#d99a4e' : '#6f9aa8');
    gr.addColorStop(1, warm ? '#b96f2e' : '#3d6474');
    c.fillStyle = gr; c.fillRect(x, y, w, h);
    line(c, x + w / 2, y, x + w / 2, y + h, 'rgba(40,26,18,0.8)', 1.6);
    line(c, x, y + h / 2, x + w, y + h / 2, 'rgba(40,26,18,0.8)', 1.6);
    line(c, x + 1, y + 1, x + w * 0.45, y + h * 0.4, 'rgba(255,255,240,0.75)', 1.6);
    c.fillStyle = 'rgba(255,250,235,0.9)'; c.fillRect(x - 2.5, y + h + 1.5, w + 5, 2.6);
  }
  function count() {
    var s = G.__v37scene || 'cover';
    V.houses[s] = (V.houses[s] || 0) + 1;
  }

  G.house = function (c, x, base, w, h, roof, wall, haze) {
    count();
    var hash = Math.abs(Math.round(x * 7 + base * 3)) % 5;
    var d = w * 0.34, dy = d * 0.46;               /* depth offset */
    var wallH = h * 0.58, eave = base - wallH;
    var peak = base - h, x0 = x - w / 2, x1 = x + w / 2;
    longShadow(c, x, base, w + d, h);
    /* side wall (right, in shade) */
    poly(c, [[x1, eave], [x1 + d, eave - dy], [x1 + d, base - dy], [x1, base]], shade(wall, -0.34));
    /* front wall, lit gradient */
    var gr = c.createLinearGradient(x0, eave, x1, base);
    gr.addColorStop(0, shade(wall, 0.14)); gr.addColorStop(0.6, shade(wall, 0));
    gr.addColorStop(1, shade(wall, -0.13));
    c.fillStyle = gr; c.fillRect(x0, eave, w, wallH);
    /* stone plinth + wall texture strokes */
    c.fillStyle = 'rgba(120,92,64,0.55)'; c.fillRect(x0, base - Math.max(4, h * 0.05), w, Math.max(4, h * 0.05));
    c.save(); c.globalAlpha = 0.16; c.strokeStyle = '#7a5a38'; c.lineWidth = 1;
    for (var i = 0; i < 7; i++) {
      var ty = eave + wallH * (0.14 + i * 0.12);
      c.beginPath(); c.moveTo(x0 + 3, ty); c.lineTo(x1 - 3, ty + (i % 2 ? 1.5 : -1.5)); c.stroke();
    }
    c.restore();
    /* roof: front slope, side slope, ridge thickness, eave shadow */
    var ov = w * 0.07;
    poly(c, [[x1 + ov, eave + 2], [x + d * 0.55, peak - dy * 0.55], [x1 + d + ov, eave - dy + 2]], shade(roof, -0.38));
    poly(c, [[x0 - ov, eave + 2], [x, peak], [x + d * 0.55, peak - dy * 0.55], [x1 + ov, eave + 2]], shade(roof, -0.05));
    poly(c, [[x0 - ov, eave + 2], [x, peak], [x - w * 0.16, peak + (eave - peak) * 0.32], [x0 - ov + w * 0.1, eave + 2]], shade(roof, 0.18));
    line(c, x, peak, x + d * 0.55, peak - dy * 0.55, shade(roof, 0.3), Math.max(2.4, h * 0.028));
    c.fillStyle = 'rgba(40,24,14,0.35)'; c.fillRect(x0 - ov, eave + 2, w + ov * 2, Math.max(2.5, h * 0.03));
    /* roof tile strokes following the slope */
    c.save(); c.globalAlpha = 0.22; c.strokeStyle = shade(roof, -0.45); c.lineWidth = 1.2;
    for (var t = 0.22; t < 0.95; t += 0.18) {
      line(c, x0 - ov + (x - x0 + ov) * t, eave + 2 + (peak - eave) * t,
              x1 + ov - (x1 + ov - x) * t, eave + 2 + (peak - eave) * t, shade(roof, -0.45), 1.2);
    }
    c.restore();
    /* chimney + smoke (some houses), dormer (others) */
    if (hash % 2 === 0) {
      var chx = x + w * 0.24, chy = peak + (eave - peak) * 0.30;
      c.fillStyle = '#8a5f45'; c.fillRect(chx, chy - h * 0.16, w * 0.09, h * 0.17);
      c.fillStyle = '#6d4832'; c.fillRect(chx + w * 0.055, chy - h * 0.16, w * 0.035, h * 0.17);
      c.fillStyle = '#5a3d2a'; c.fillRect(chx - 2, chy - h * 0.16 - 3, w * 0.09 + 4, 4);
      c.save(); c.globalAlpha = 0.35; c.fillStyle = '#ffffff';
      for (var s2 = 0; s2 < 3; s2++) {
        c.beginPath();
        c.ellipse(chx + w * 0.05 + s2 * 7, chy - h * 0.16 - 10 - s2 * 9, 5 + s2 * 2.4, 3.6 + s2 * 1.6, 0, 0, 6.283);
        c.fill();
      }
      c.restore();
    } else if (w > 70) {
      var dx = x - w * 0.13, dyw = peak + (eave - peak) * 0.52;
      c.fillStyle = shade(wall, 0.05); c.fillRect(dx, dyw, w * 0.2, h * 0.16);
      poly(c, [[dx - 3, dyw], [dx + w * 0.1, dyw - h * 0.09], [dx + w * 0.2 + 3, dyw]], shade(roof, -0.2));
      window3d(c, dx + w * 0.045, dyw + h * 0.035, w * 0.11, h * 0.1, true);
    }
    /* door with depth + step, windows, balcony on tall houses */
    var dw = Math.max(9, w * 0.17), dh = wallH * 0.52, doorX = x - dw / 2 + (hash - 2) * w * 0.05;
    c.fillStyle = 'rgba(40,26,18,0.8)'; c.fillRect(doorX - 2, base - dh - 2, dw + 4, dh + 2);
    var dg = c.createLinearGradient(doorX, base - dh, doorX + dw, base);
    dg.addColorStop(0, '#7a4a2c'); dg.addColorStop(1, '#4e2d1a');
    c.fillStyle = dg; c.fillRect(doorX, base - dh, dw, dh);
    line(c, doorX + dw / 2, base - dh, doorX + dw / 2, base, 'rgba(30,18,10,0.7)', 1.6);
    c.fillStyle = '#f2b63c'; c.beginPath(); c.arc(doorX + dw * 0.72, base - dh * 0.48, 1.9, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(140,110,78,0.8)'; c.fillRect(doorX - 4, base - 2.5, dw + 9, 3.5);
    var ww = Math.max(8, w * 0.15), wh = Math.max(10, wallH * 0.3);
    window3d(c, x0 + w * 0.1, eave + wallH * 0.2, ww, wh, hash % 2 === 0);
    window3d(c, x1 - w * 0.1 - ww, eave + wallH * 0.2, ww, wh, hash % 2 !== 0);
    if (h > 120) {
      window3d(c, x0 + w * 0.1, eave + wallH * 0.58, ww, wh * 0.9, true);
      var bx = x1 - w * 0.34, by = eave + wallH * 0.62;
      c.fillStyle = 'rgba(90,58,36,0.9)'; c.fillRect(bx, by, w * 0.3, 3.4);
      for (var bI = 0; bI <= 6; bI++) line(c, bx + bI * w * 0.05, by - h * 0.07, bx + bI * w * 0.05, by, 'rgba(90,58,36,0.9)', 1.6);
      line(c, bx, by - h * 0.07, bx + w * 0.3, by - h * 0.07, 'rgba(90,58,36,0.95)', 2.2);
      window3d(c, bx + w * 0.07, by - h * 0.2, ww, wh, false);
    }
    /* side window, foreshortened */
    if (w > 55) {
      poly(c, [[x1 + d * 0.3, eave + wallH * 0.24 - dy * 0.3], [x1 + d * 0.68, eave + wallH * 0.24 - dy * 0.68],
               [x1 + d * 0.68, eave + wallH * 0.56 - dy * 0.68], [x1 + d * 0.3, eave + wallH * 0.56 - dy * 0.3]],
           'rgba(38,62,74,0.9)');
    }
    /* haze handled by atmospheric hills; no wash rectangle */
  };

  G.tower = function (c, x, base, h, roof, haze) {
    count();
    var w = h * 0.42, d = w * 0.36, dy = d * 0.46;
    var top = base - h * 0.72, peak = base - h, x0 = x - w / 2, x1 = x + w / 2;
    longShadow(c, x, base, w + d, h);
    /* tapered side + front faces */
    poly(c, [[x1 - w * 0.06, top], [x1 - w * 0.06 + d, top - dy], [x1 + d, base - dy], [x1, base]], '#c9b18c');
    poly(c, [[x0 + w * 0.06, top], [x1 - w * 0.06, top], [x1, base], [x0, base]], '#f6e7c6');
    poly(c, [[x0 + w * 0.06, top], [x + w * 0.08, top], [x + w * 0.1, base], [x0, base]], '#fff3d6');
    /* stone courses + buttress */
    c.save(); c.globalAlpha = 0.18; c.strokeStyle = '#8a6a44'; c.lineWidth = 1.2;
    for (var i = 1; i < 7; i++) {
      var ty = top + (base - top) * i / 7;
      c.beginPath(); c.moveTo(x0 + 2, ty); c.lineTo(x1 - 2, ty); c.stroke();
    }
    c.restore();
    poly(c, [[x0, base], [x0 + w * 0.14, base - h * 0.3], [x0 + w * 0.2, base]], '#d8c096');
    /* balcony ring under the roof */
    c.fillStyle = 'rgba(90,58,36,0.95)'; c.fillRect(x0 - 4, top - 3, w + d * 0.7, 4);
    for (var bI = 0; bI <= 8; bI++) line(c, x0 - 2 + bI * w * 0.13, top - h * 0.055, x0 - 2 + bI * w * 0.13, top - 3, 'rgba(90,58,36,0.9)', 1.6);
    /* pyramid roof, three facets + finial */
    poly(c, [[x, peak], [x1 + w * 0.14, top - h * 0.04], [x + d * 0.6, peak - dy * 0.5]], shade(roof, -0.4));
    poly(c, [[x0 - w * 0.14, top - h * 0.04], [x, peak], [x1 + w * 0.14, top - h * 0.04]], shade(roof, -0.04));
    poly(c, [[x0 - w * 0.14, top - h * 0.04], [x, peak], [x - w * 0.14, top - h * 0.04]], shade(roof, 0.2));
    line(c, x, peak, x, peak - h * 0.07, '#5a3d2a', 2.4);
    c.fillStyle = '#f2b63c'; c.beginPath(); c.arc(x, peak - h * 0.08, Math.max(2.4, h * 0.018), 0, 6.283); c.fill();
    /* bell arch with depth + bell, slit windows, door */
    var bw = w * 0.34, bh = h * 0.17, bx = x - bw / 2, by = top + h * 0.05;
    c.fillStyle = '#2c1e14';
    c.beginPath(); c.moveTo(bx, by + bh); c.lineTo(bx, by + bw / 2);
    c.arc(x, by + bw / 2, bw / 2, Math.PI, 0); c.lineTo(bx + bw, by + bh); c.closePath(); c.fill();
    c.fillStyle = '#e8b34e';
    c.beginPath(); c.moveTo(x - bw * 0.26, by + bh * 0.78);
    c.quadraticCurveTo(x - bw * 0.2, by + bh * 0.3, x, by + bh * 0.24);
    c.quadraticCurveTo(x + bw * 0.2, by + bh * 0.3, x + bw * 0.26, by + bh * 0.78);
    c.closePath(); c.fill();
    c.fillStyle = '#8a5f1e'; c.fillRect(x - bw * 0.3, by + bh * 0.78, bw * 0.6, 3);
    window3d(c, x - w * 0.09, top + h * 0.32, w * 0.18, h * 0.11, true);
    window3d(c, x - w * 0.09, top + h * 0.5, w * 0.18, h * 0.11, false);
    var dw = w * 0.3, dh = h * 0.2;
    c.fillStyle = '#4e2d1a';
    c.beginPath(); c.moveTo(x - dw / 2, base); c.lineTo(x - dw / 2, base - dh + dw / 2);
    c.arc(x, base - dh + dw / 2, dw / 2, Math.PI, 0); c.lineTo(x + dw / 2, base); c.closePath(); c.fill();

  };

  G.gate = function (c, x, base, w, h) {
    count();
    var pw = w * 0.13, d = pw * 0.7, dy = d * 0.46;
    var x0 = x - w / 2, x1 = x + w / 2, top = base - h;
    longShadow(c, x, base, w, h);
    [x0, x1 - pw].forEach(function (px, idx) {
      poly(c, [[px + pw, top + h * 0.16], [px + pw + d, top + h * 0.16 - dy],
               [px + pw + d, base - dy], [px + pw, base]], '#bfa27c');
      var gr = c.createLinearGradient(px, top, px + pw, base);
      gr.addColorStop(0, '#f8ead0'); gr.addColorStop(1, '#dec49c');
      c.fillStyle = gr; c.fillRect(px, top + h * 0.16, pw, h * 0.84);
      c.save(); c.globalAlpha = 0.18; c.strokeStyle = '#8a6a44'; c.lineWidth = 1.2;
      for (var i = 1; i < 6; i++) {
        var ty = top + h * 0.16 + h * 0.84 * i / 6;
        c.beginPath(); c.moveTo(px + 2, ty); c.lineTo(px + pw - 2, ty); c.stroke();
      }
      c.restore();
      /* pyramid cap with facets */
      poly(c, [[px + pw / 2, top], [px + pw + 5, top + h * 0.17], [px + pw / 2 + d * 0.7, top - dy * 0.5]], '#274b4a');
      poly(c, [[px - 5, top + h * 0.17], [px + pw / 2, top], [px + pw + 5, top + h * 0.17]], '#35655f');
      window3d(c, px + pw * 0.28, top + h * 0.34, pw * 0.44, h * 0.14, idx === 0);
      /* hanging lantern */
      var lx = px + (idx === 0 ? pw + 7 : -7), ly = top + h * 0.3;
      line(c, lx, ly - 12, lx, ly, '#4a3421', 1.8);
      c.fillStyle = '#ffd98a'; c.fillRect(lx - 3.5, ly, 7, 9);
      c.strokeStyle = '#4a3421'; c.lineWidth = 1.4; c.strokeRect(lx - 3.5, ly, 7, 9);
    });
    /* arch beam with thickness: front face, underside, top face */
    var beamY = top + h * 0.09, beamH = h * 0.052;
    poly(c, [[x0, beamY], [x0 + d, beamY - dy], [x1 + d, beamY - dy], [x1, beamY]], '#8a6a4a');
    c.fillStyle = '#6d4f33'; c.fillRect(x0, beamY, w, beamH);
    c.fillStyle = 'rgba(30,18,10,0.45)'; c.fillRect(x0, beamY + beamH - 3, w, 3);
    c.save(); c.globalAlpha = 0.25; c.strokeStyle = '#3d2812'; c.lineWidth = 1.4;
    for (var i2 = 1; i2 < 9; i2++) {
      c.beginPath(); c.moveTo(x0 + w * i2 / 9, beamY + 2); c.lineTo(x0 + w * i2 / 9, beamY + beamH - 2); c.stroke();
    }
    c.restore();
    /* tiled crest + shield + pennant break up the beam slab */
    c.save(); c.globalAlpha = 0.3; c.strokeStyle = '#3d2812'; c.lineWidth = 1.3;
    for (var ti = 0; ti < 16; ti++) {
      var tx = x0 + w * ti / 16;
      c.beginPath(); c.moveTo(tx, beamY - dy * 0.85); c.lineTo(tx + w / 32, beamY); c.stroke();
    }
    c.restore();
    c.fillStyle = '#f2b63c'; c.beginPath(); c.arc(x, beamY + beamH / 2, Math.max(7, h * 0.032), 0, 6.283); c.fill();
    c.strokeStyle = '#6d4f33'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#a34a2e'; c.beginPath(); c.arc(x, beamY + beamH / 2, Math.max(3.4, h * 0.015), 0, 6.283); c.fill();
    line(c, x, beamY - dy - 2, x, beamY - dy - h * 0.09, '#4a3421', 2.4);
    c.fillStyle = '#c0392b';
    c.beginPath(); c.moveTo(x, beamY - dy - h * 0.09); c.lineTo(x + w * 0.07, beamY - dy - h * 0.065);
    c.lineTo(x, beamY - dy - h * 0.04); c.closePath(); c.fill();
    /* salt-crust arch curve under the beam */
    c.strokeStyle = 'rgba(255,248,228,0.32)'; c.lineWidth = Math.max(2, h * 0.012);
    c.beginPath(); c.arc(x, beamY + beamH + h * 0.24, w * 0.24, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  };
})();
