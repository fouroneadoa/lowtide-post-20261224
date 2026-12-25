/* THE SALT LEDGER v3.32 — world primitives.
   Lever vs v3.31: POV back/three-quarter figures with volume, long
   streak clouds (no repeated discs), every salt sack a different
   silhouette/tone, LETTER card text never cut by its badge.
   Sun low LEFT, shadows long RIGHT, bright salt morning. */
(function () {
  'use strict';
  var G = window.SL3;
  G.MAP = { x: 1012, y: 56, w: 252, h: 122 };
  G.PANEL = { x: 992, y: 282, w: 272, h: 345 };
  G.__boxes = [];
  G.__maraShoulderW = 0;
  function box(name, x, y, w, h) { G.__boxes.push({ name: name, x: x, y: y, w: w, h: h }); }
  G.__box = box;
  /* record label boxes so overlaps can be audited, not eyeballed */
  var pill0 = G.pill, tag0 = G.routeTag, stamp0 = G.stamp;
  G.pill = function (c, x, y, name, km, size, align) {
    var w = pill0(c, x, y, name, km, size, align), h = (size || 17) + 13;
    var px = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    box('pill:' + name, px, y - h / 2, w, h); return w;
  };
  G.routeTag = function (c, x, y, letter, price, sub, col, size) {
    var r = tag0(c, x, y, letter, price, sub, col, size);
    box('tag:' + letter, x - r.w / 2, y - r.h / 2, r.w, r.h); return r;
  };
  G.stamp = function (c, x, y, s, col, rot) {
    stamp0(c, x, y, s, col, rot);
    c.font = '800 30px Georgia, serif';
    var w = c.measureText(s).width + 36;
    box('stamp:' + s, x - w / 2, y - 27, w, 54);
  };

  /* ---- sky: long tapered cloud BANDS, varied length/tone/alpha ---- */
  G.skyBands = function (c, seed, warm) {
    var g = c.createLinearGradient(0, G.HUD, 900, G.HOR);
    g.addColorStop(0, warm ? '#ffdf9a' : '#ffe7ae');
    g.addColorStop(0.38, '#b9dfea'); g.addColorStop(0.75, '#8abfdd');
    g.addColorStop(1, '#c7dbe6');
    c.fillStyle = g; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    var sg = c.createRadialGradient(150, 140, 8, 150, 140, 250);
    sg.addColorStop(0, 'rgba(255,240,180,0.98)');
    sg.addColorStop(0.24, 'rgba(255,208,112,0.52)');
    sg.addColorStop(1, 'rgba(255,208,112,0)');
    c.fillStyle = sg; c.fillRect(0, G.HUD, 1280, G.HOR - G.HUD);
    c.fillStyle = '#fff4c8';
    c.beginPath(); c.arc(150, 140, 33, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(242,160,60,0.75)'; c.lineWidth = 3; c.stroke();
    var r = G.rng(seed * 101 + 7), i;
    var tones = ['255,255,252', '255,244,220', '250,232,224', '226,238,246', '255,250,238'];
    for (i = 0; i < 15; i++) {
      var y = 60 + r() * 172, len = 190 + r() * 430, th = 9 + r() * 19;
      var x = -60 + r() * (1240 - len * 0.55), a = 0.34 + r() * 0.5;
      var tone = tones[(r() * tones.length) | 0], lift = (r() - 0.5) * th * 1.5;
      /* one long tapered band: pointed ends, uneven top and belly */
      c.save(); c.globalAlpha = a; c.fillStyle = 'rgb(' + tone + ')';
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x + len * 0.22, y - th * (0.7 + r() * 0.7),
                      x + len * 0.58, y - th * (0.5 + r() * 0.9) + lift,
                      x + len, y + lift * 0.4);
      c.bezierCurveTo(x + len * 0.66, y + th * (0.55 + r() * 0.6),
                      x + len * 0.30, y + th * (0.75 + r() * 0.5), x, y);
      c.closePath(); c.fill();
      /* inner streaks following the band, never a disc stack */
      c.globalAlpha = a * 0.55; c.strokeStyle = 'rgba(190,205,220,0.8)';
      c.lineWidth = Math.max(1.4, th * 0.16); c.lineCap = 'round';
      var sx = x + len * (0.12 + r() * 0.2);
      c.beginPath(); c.moveTo(sx, y + th * 0.18);
      c.quadraticCurveTo(x + len * 0.5, y + th * 0.42 + lift * 0.4,
                         x + len * (0.78 + r() * 0.16), y + lift * 0.4 + th * 0.1);
      c.stroke();
      /* gold underlight on the sun (left) end only */
      c.globalAlpha = a * 0.8; c.strokeStyle = 'rgba(255,196,110,0.95)';
      c.lineWidth = Math.max(1.6, th * 0.2);
      c.beginPath(); c.moveTo(x + len * 0.03, y + th * 0.22);
      c.quadraticCurveTo(x + len * 0.2, y + th * 0.62, x + len * (0.34 + r() * 0.14), y + th * 0.5);
      c.stroke(); c.restore();
    }
    /* far ridge in haze + gulls */
    c.beginPath(); c.moveTo(0, G.HOR);
    var ridge = [[0, 240], [140, 208], [275, 234], [405, 200], [535, 230], [670, 206],
                 [800, 232], [920, 212], [1045, 236], [1160, 218], [1280, 240], [1280, G.HOR]];
    ridge.forEach(function (p) { c.lineTo(p[0], p[1]); });
    c.closePath();
    var mg = c.createLinearGradient(0, 195, 0, G.HOR);
    mg.addColorStop(0, 'rgba(120,140,192,0.72)'); mg.addColorStop(1, 'rgba(196,186,208,0.5)');
    c.fillStyle = mg; c.fill();
    c.strokeStyle = 'rgba(255,242,214,0.7)'; c.lineWidth = 2;
    c.beginPath();
    ridge.slice(0, 11).forEach(function (p, j) { j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.stroke();
    c.strokeStyle = 'rgba(23,48,58,0.78)'; c.lineCap = 'round';
    for (i = 0; i < 8; i++) {
      var bx = 290 + r() * 780, by = 74 + r() * 86, s = 6 + r() * 8;
      c.lineWidth = 1.8 + r();
      c.beginPath();
      c.moveTo(bx - s, by); c.quadraticCurveTo(bx - s / 2, by - s * 0.75, bx, by);
      c.quadraticCurveTo(bx + s / 2, by - s * 0.75, bx + s, by); c.stroke();
    }
  };

  /* ---- one salt sack: unique silhouette, tone, knot, folds, patch ---- */
  var SACK_TONES = [['#fff8e2', '#e3c298'], ['#fdf0d0', '#d9b285'], ['#f7e7c4', '#cfa87e'],
                    ['#fff3da', '#e8c9a4'], ['#f3e2c0', '#c9a075'], ['#fef6e4', '#dec09a']];
  G.sack332 = function (c, x, y, w, h, seed) {
    var r = G.rng(seed), lean = (r() - 0.5) * w * 0.22;
    var bulgeL = 0.86 + r() * 0.3, bulgeR = 0.86 + r() * 0.3;
    var neckX = x + lean + (r() - 0.5) * w * 0.3, neckY = y - h;
    var tone = SACK_TONES[(r() * SACK_TONES.length) | 0];
    G.shadow(c, x - w * 0.32, y, w * 1.25, Math.max(4, h * 0.14), 0.3);
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, tone[0]); g.addColorStop(0.55, tone[0]); g.addColorStop(1, tone[1]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - w * 0.46, y);
    c.bezierCurveTo(x - w * 0.52 * bulgeL, y - h * 0.38, x - w * 0.34, y - h * 0.74,
                    neckX - w * 0.13, neckY + h * 0.1);
    c.quadraticCurveTo(neckX, neckY - h * 0.05, neckX + w * 0.15, neckY + h * 0.1);
    c.bezierCurveTo(x + w * 0.36, y - h * 0.72, x + w * 0.52 * bulgeR, y - h * 0.36,
                    x + w * 0.46, y);
    c.quadraticCurveTo(x, y + h * 0.05, x - w * 0.46, y);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(122,76,44,0.72)'; c.lineWidth = Math.max(1, w * 0.022); c.stroke();
    /* gathered knot + tie rope, offset every time */
    c.fillStyle = tone[1];
    c.beginPath();
    c.moveTo(neckX - w * 0.13, neckY + h * 0.1);
    c.quadraticCurveTo(neckX - w * 0.05, neckY - h * 0.16, neckX + w * (0.02 + r() * 0.08), neckY - h * 0.1);
    c.quadraticCurveTo(neckX + w * 0.16, neckY - h * 0.02, neckX + w * 0.15, neckY + h * 0.1);
    c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#8a5a33'; c.lineWidth = Math.max(1.2, w * 0.035);
    c.beginPath(); c.moveTo(neckX - w * 0.16, neckY + h * 0.1);
    c.quadraticCurveTo(neckX, neckY + h * 0.17, neckX + w * 0.18, neckY + h * 0.09); c.stroke();
    /* fold creases running down from the knot */
    c.strokeStyle = 'rgba(150,104,64,0.55)'; c.lineWidth = Math.max(0.8, w * 0.016);
    var folds = 2 + ((r() * 3) | 0), i;
    for (i = 0; i < folds; i++) {
      var fx = x + (r() - 0.5) * w * 0.62;
      c.beginPath(); c.moveTo(neckX + (fx - neckX) * 0.25, neckY + h * 0.14);
      c.quadraticCurveTo(fx, y - h * 0.45, fx + (r() - 0.5) * w * 0.16, y - h * 0.06);
      c.stroke();
    }
    /* stitched patch on some sacks, stamp on others — never both alike */
    if (r() > 0.55 && w > 34) {
      c.save(); c.translate(x + (r() - 0.5) * w * 0.4, y - h * (0.3 + r() * 0.3));
      c.rotate((r() - 0.5) * 0.5);
      c.fillStyle = 'rgba(214,178,132,0.85)';
      c.fillRect(-w * 0.13, -h * 0.11, w * 0.26, h * 0.22);
      c.strokeStyle = 'rgba(122,76,44,0.8)'; c.setLineDash([3, 3]); c.lineWidth = 1.2;
      c.strokeRect(-w * 0.13, -h * 0.11, w * 0.26, h * 0.22); c.restore();
    } else if (w > 40) {
      c.fillStyle = 'rgba(20,96,107,0.78)';
      c.font = '800 ' + (h * 0.34) + 'px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('S', x + (r() - 0.5) * w * 0.2, y - h * 0.42);
    }
    /* sun rim on the left edge */
    c.strokeStyle = 'rgba(255,252,240,0.9)'; c.lineWidth = Math.max(1.2, w * 0.03);
    c.beginPath(); c.moveTo(x - w * 0.44, y - h * 0.08);
    c.bezierCurveTo(x - w * 0.5 * bulgeL, y - h * 0.4, x - w * 0.32, y - h * 0.72,
                    neckX - w * 0.12, neckY + h * 0.12);
    c.stroke();
  };
  /* salt pyramid mound with facets, varied apex */
  G.pyramid332 = function (c, x, y, w, h, seed) {
    var r = G.rng(seed), ax = x + (r() - 0.5) * w * 0.24;
    G.shadow(c, x - w * 0.3, y, w * 1.2, Math.max(4, h * 0.16), 0.3);
    G.poly(c, [[x - w / 2, y], [ax, y - h], [x + w * 0.06, y]], '#fff6dd');
    G.poly(c, [[ax, y - h], [x + w / 2, y], [x + w * 0.06, y]], '#e0ba90');
    c.strokeStyle = 'rgba(150,104,64,0.5)'; c.lineWidth = 1.2;
    for (var i = 1; i < 4; i++) {
      var t = i / 4, yy = y - h * t;
      c.beginPath();
      c.moveTo(x - w / 2 + (ax - x + w / 2) * t, yy);
      c.quadraticCurveTo(x, yy + h * 0.05, x + w / 2 - (x + w / 2 - ax) * t, yy);
      c.stroke();
    }
    c.strokeStyle = 'rgba(122,76,44,0.65)';
    c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(ax, y - h); c.lineTo(x + w / 2, y); c.stroke();
  };
  /* barrel with varied stave tone and hoop positions */
  G.barrel332 = function (c, x, y, w, h, seed) {
    var r = G.rng(seed);
    G.shadow(c, x - w * 0.3, y, w * 1.2, h * 0.12, 0.3);
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#b9834f'); g.addColorStop(0.6, '#96683a'); g.addColorStop(1, '#6d4726');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - w * 0.42, y - h);
    c.bezierCurveTo(x - w * 0.56, y - h * 0.5, x - w * 0.5, y - h * 0.2, x - w * 0.42, y);
    c.lineTo(x + w * 0.42, y);
    c.bezierCurveTo(x + w * 0.5, y - h * 0.2, x + w * 0.56, y - h * 0.5, x + w * 0.42, y - h);
    c.quadraticCurveTo(x, y - h - h * 0.07, x - w * 0.42, y - h);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,42,22,0.75)'; c.lineWidth = 1.6; c.stroke();
    c.strokeStyle = 'rgba(70,42,22,0.45)'; c.lineWidth = 1.2;
    for (var i = -2; i < 3; i++) {
      c.beginPath(); c.moveTo(x + i * w * 0.18, y - h);
      c.quadraticCurveTo(x + i * w * 0.23, y - h * 0.5, x + i * w * 0.18, y); c.stroke();
    }
    c.strokeStyle = '#4a2c18'; c.lineWidth = Math.max(2, h * 0.05);
    [0.18 + r() * 0.1, 0.55 + r() * 0.12, 0.86].forEach(function (t) {
      c.beginPath(); c.moveTo(x - w * 0.5, y - h * t);
      c.quadraticCurveTo(x, y - h * t + h * 0.04, x + w * 0.5, y - h * t); c.stroke();
    });
    c.fillStyle = '#fff3d6';
    c.beginPath(); c.ellipse(x, y - h, w * 0.42, h * 0.07, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(122,76,44,0.8)'; c.lineWidth = 1.4; c.stroke();
  };
  /* dense mass flanking the converging road: sacks, pyramids, barrels,
     reeds, flags — far small to near large, both sides, one VP. */
  G.massFlanks = function (c, seed, rightLimit) {
    var r = G.rng(seed * 733 + 19), i, t, y, s;
    rightLimit = rightLimit || 950;
    for (i = 0; i < 46; i++) {
      t = Math.pow(i / 45, 1.35);
      y = 336 + t * 300; s = 0.22 + t * 1.25;
      var spread = 120 + t * 560;
      var lx = 640 - spread * (0.55 + r() * 0.75), rx = 680 + spread * (0.5 + r() * 0.72);
      var pick = r();
      if (lx > 6) {
        if (pick < 0.52) G.sack332(c, lx, y, 58 * s, 52 * s, seed * 1000 + i * 17 + 3);
        else if (pick < 0.78) G.pyramid332(c, lx, y, 76 * s, 44 * s, seed * 1000 + i * 23 + 5);
        else if (pick < 0.9) G.barrel332(c, lx, y, 40 * s, 52 * s, seed * 1000 + i * 29 + 7);
        else G.reeds(c, lx, y, s * 0.9, seed * 100 + i);
      }
      pick = r();
      if (rx < rightLimit) {
        if (pick < 0.52) G.sack332(c, rx, y + 4, 58 * s, 52 * s, seed * 2000 + i * 19 + 11);
        else if (pick < 0.78) G.pyramid332(c, rx, y + 4, 76 * s, 44 * s, seed * 2000 + i * 27 + 13);
        else if (pick < 0.9) G.barrel332(c, rx, y + 4, 40 * s, 52 * s, seed * 2000 + i * 31 + 17);
        else G.reeds(c, rx, y + 4, s * 0.9, seed * 200 + i);
      }
    }
    /* horizon sack row: small varied stacks across the far flats */
    for (i = 0; i < 30; i++) {
      var hx2 = 24 + i * 42 + (r() - 0.5) * 22, hy2 = 338 + r() * 26;
      if (hx2 > 545 && hx2 < 775) continue;
      if (r() > 0.42) G.sack332(c, hx2, hy2, 30 + r() * 16, 26 + r() * 12, seed * 3000 + i * 13 + 3);
      else G.pyramid332(c, hx2, hy2, 40 + r() * 18, 24 + r() * 10, seed * 3000 + i * 17 + 5);
    }
    /* foreground sack stack, bottom-right corner, varied silhouettes */
    G.sack332(c, 842, 648, 74, 64, seed * 4000 + 7);
    G.sack332(c, 922, 648, 98, 90, seed * 4000 + 13);
    G.pyramid332(c, 978, 648, 82, 56, seed * 4000 + 19);
    G.barrel332(c, 788, 648, 52, 68, seed * 4000 + 23);
    /* horizon hamlet: tiny roofs both sides of the landmarks */
    for (i = 0; i < 16; i++) {
      var hx = 30 + i * 78 + (r() - 0.5) * 30;
      if (hx > 330 && hx < 940) continue;
      var hh = 26 + r() * 30;
      G.house(c, hx, 342 + r() * 10, hh * 1.15, hh, r() > 0.5 ? '#a63d2c' : '#14606b',
              '#fdf0d4', true);
    }
  };
})();


/* ---- LETTER card (badge can never cut text) + panels + footer ---- */
(function () {
  'use strict';
  var G = window.SL3;
  function fit(c, s, maxW, size, weight) {
    var z = size;
    c.font = weight + ' ' + z + 'px Georgia, serif';
    while (c.measureText(s).width > maxW && z > 9) {
      z -= 0.5; c.font = weight + ' ' + z + 'px Georgia, serif';
    }
    return z;
  }
  /* Card: badge sits on the TOP-RIGHT corner, title left-aligned,
     every line fitted to width-28 with >=14px padding both sides. */
  G.letterCard = function (c, x, y, w, h, badge, line2, line3) {
    G.__box('letterCard', x, y, w, h);
    c.save();
    c.shadowColor = 'rgba(40,24,20,0.45)'; c.shadowBlur = 12; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 12);
    c.fillStyle = '#fdf6e0'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#8a5a33'; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = 'rgba(166,61,44,0.75)'; c.lineWidth = 1.8; c.setLineDash([6, 5]);
    G.rr(c, x + 8, y + 8, w - 16, h - 16, 9); c.stroke(); c.setLineDash([]);
    var z1 = fit(c, 'LETTER', w - 84, 37, 800);
    G.text(c, 'LETTER', x + 16, y + 34, z1, '#17303a', 'left', 800);
    var z2 = fit(c, line2, w - 28, 21, 800);
    G.text(c, line2, x + 16, y + 72, z2, '#a63d2c', 'left', 800);
    var z3 = fit(c, line3, w - 28, 17.5, 700);
    G.text(c, line3, x + 16, y + 102, z3, '#5d4632', 'left', 700);
    /* badge clear of every glyph: corner, above line2/line3 band */
    c.fillStyle = '#c0392b';
    c.beginPath(); c.arc(x + w - 26, y + 30, 21, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff8e8'; c.lineWidth = 3; c.stroke();
    G.text(c, badge, x + w - 26, y + 31, 22, '#fff8e8', 'center', 800);
    c.restore();
  };
  G.saltPlaque = function (c, cx, cy) {
    G.__box('saltPlaque', cx - 44, cy - 15, 88, 30);
    c.save();
    G.rr(c, cx - 44, cy - 15, 88, 30, 5);
    c.fillStyle = 'rgba(253,246,224,0.94)'; c.fill();
    c.strokeStyle = '#8a5a33'; c.lineWidth = 2; c.setLineDash([5, 4]); c.stroke();
    c.setLineDash([]);
    G.text(c, 'SALT', cx, cy + 1, 19, '#5d3b26', 'center', 800);
    c.restore();
  };
  /* compact priced-choice panel, 272x345, all padding >=12px */
  G.pricePanel332 = function (c, o) {
    o = o || {};
    var p = G.PANEL, x = p.x, y = p.y, w = p.w, h = p.h;
    G.__box('panel', x, y, w, h);
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 14); c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY;
    G.rr(c, x, y, w, 50, 14); c.fill(); c.fillRect(x, y + 32, w, 18);
    G.text(c, o.title || 'CHOOSE — no choice, no road', x + 14, y + 19,
           fit(c, o.title || 'CHOOSE — no choice, no road', w - 28, 17.5, 800),
           '#fff8e8', 'left', 800);
    G.text(c, o.sub || 'to Bell Causeway · Ysolde waits', x + 14, y + 39, 13.5, '#f2cf8a', 'left', 700);
    var rows = [
      { k: 'A', name: 'CAUSEWAY', price: '+120', col: '#b07a1e', bg: '#fbf0d2',
        line: '2.7 km · 14 min · −2 salt', win: 'WINS when stamina is low (21)' },
      { k: 'B', name: 'MUDCUT', price: '+150', col: '#a63d2c', bg: '#fbe3d8',
        line: '1.8 km · 9 min · −18 stamina', win: 'WINS for points — letter wet −60' },
      { k: 'C', name: 'REED BOAT', price: '+135', col: '#14606b', bg: '#dff0ec',
        line: '3.1 km · 17 min · −1 salt', win: 'WINS when salt is nearly gone (3)' }
    ];
    rows.forEach(function (row, i) {
      var top = y + 58 + i * 82;
      G.rr(c, x + 10, top, w - 20, 74, 10);
      c.fillStyle = row.bg; c.fill();
      c.strokeStyle = row.col; c.lineWidth = o.selected === row.k ? 4 : 2; c.stroke();
      c.fillStyle = row.col;
      c.beginPath(); c.arc(x + 32, top + 22, 14, 0, Math.PI * 2); c.fill();
      G.text(c, row.k, x + 32, top + 23, 16, '#fff8e8', 'center', 800);
      G.text(c, row.name, x + 54, top + 22, 19, G.INK, 'left', 800);
      G.text(c, row.price, x + w - 16, top + 22, 22, row.col, 'right', 800);
      G.text(c, row.line, x + 54, top + 44, 13.5, '#5d4632', 'left', 700);
      G.text(c, row.win, x + 16, top + 63, 12.5, row.col, 'left', 800);
    });
    G.text(c, o.foot || '980 = 4×150 + 9×35 + 65 · salt 3',
           x + w / 2, y + h - 18, 13.5, G.INK, 'center', 800);
    c.restore();
  };
  /* compact ledger panel with explicit rect (area-audited) */
  G.ledger332 = function (c, rect, title, sub, lines, total, decisions) {
    var x = rect.x, y = rect.y, w = rect.w, h = rect.h;
    G.__box('panel', x, y, w, h);
    c.save();
    c.shadowColor = 'rgba(20,30,40,0.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    G.rr(c, x, y, w, h, 14); c.fillStyle = 'rgba(253,246,224,0.97)'; c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = G.NAVY;
    G.rr(c, x, y, w, 50, 14); c.fill(); c.fillRect(x, y + 32, w, 18);
    G.text(c, title, x + 14, y + 19, fit(c, title, w - 28, 16.5, 800), '#fff8e8', 'left', 800);
    G.text(c, sub, x + 14, y + 39, 13, '#f2cf8a', 'left', 700);
    var lh = decisions ? 25 : 34, ly = y + 72;
    lines.forEach(function (l, i) {
      if (i % 2 === 0) { c.fillStyle = 'rgba(242,182,60,0.15)'; c.fillRect(x + 8, ly - 11, w - 16, lh - 3); }
      G.text(c, l[0], x + 14, ly, fit(c, l[0], w - 118, 13.5, 700), G.INK, 'left', 700);
      G.text(c, l[1], x + w - 58, ly, 12, '#8a6a44', 'right', 700);
      G.text(c, String(l[2]), x + w - 14, ly, 15.5, G.INK, 'right', 800);
      ly += lh;
    });
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 14, ly - 8); c.lineTo(x + w - 14, ly - 8); c.stroke();
    G.text(c, 'TOTAL', x + 14, ly + 12, 18, G.INK, 'left', 800);
    G.text(c, String(total), x + w - 14, ly + 12, 25, '#a63d2c', 'right', 800);
    if (decisions) {
      var dy = ly + 40;
      G.text(c, 'DECISIONS THAT MATTERED', x + 14, dy, 13.5, '#14606b', 'left', 800);
      decisions.forEach(function (d, i) {
        G.text(c, '· ' + d, x + 14, dy + 21 + i * 20,
               fit(c, '· ' + d, w - 28, 12.5, 700), '#4a3828', 'left', 700);
      });
    }
    c.restore();
  };
  /* footer: law left, scope-proof equations right, both whole */
  G.footer332 = function (c, law) {
    c.fillStyle = G.NAVY; c.fillRect(0, G.FOOT, 1280, 720 - G.FOOT);
    c.fillStyle = G.GOLD; c.fillRect(0, G.FOOT, 1280, 3);
    var z = fit(c, law, 790, 28, 800);
    G.text(c, law, 20, G.FOOT + 27, z, G.GOLD, 'left', 800);
    G.__box('footerLaw', 20, G.FOOT + 27 - z / 2, 790, z);
    G.text(c, '12x4=48 landmarks · 12x2=24 keepers', 1262, G.FOOT + 20, 15.5, '#e8dcc0', 'right', 800);
    G.text(c, '144x2=288 tide-signs · 6+30=36 tasks · 17.3 km2', 1262, G.FOOT + 47, 15.5, '#e8dcc0', 'right', 800);
    G.__box('footerScope', 830, G.FOOT + 6, 432, 56);
  };
  G.minimapBox = function () {
    G.__box('minimap', G.MAP.x, G.MAP.y, G.MAP.w, G.MAP.h);
  };
})();
