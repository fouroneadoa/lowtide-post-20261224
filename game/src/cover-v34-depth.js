/* THE SALT LEDGER v3.4 depth pass: faceted sculpted hills (lit warm /
   teal lee, one dawn light), dense salt-grass foreground mass, climax
   keeper convoy, volumetric buildings + natural keepers. Pricing untouched. */
(function () { 'use strict';
  var G = window.SL3; var ST = G.V34 = { facets: 0, tufts: 0, sacks: 0, posts: 0, convoy: 0 };
  var LIT = ['#f0a35e', '#e8894a', '#f4b26a', '#dd7a42', '#e99a58'];
  var LEE = ['#1d7076', '#155e66', '#257d7c', '#1a666e', '#2a8780'];
  var MID = ['#c65f49', '#b95344', '#cf6a4c', '#c25747'];
  var PAN = ['#e8b07a', '#d98a5c', '#7fb3a6', '#e5c493', '#c96a52', '#3f8f8a', '#e9d3a3', '#d97e57'];
  function pick(r, a) { return a[Math.floor(r() * a.length) % a.length]; }
  function shade(hex, f) { var n = parseInt(hex.slice(1), 16);
    var r = Math.min(255, Math.round(((n >> 16) & 255) * f));
    var g = Math.min(255, Math.round(((n >> 8) & 255) * f)); var b = Math.min(255, Math.round((n & 255) * f));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function hill(c, r, x0, x1, peakX, peakY, baseY, rows, segs, haze) { var pts = [], i, j, t, u;
    for (i = 0; i <= rows; i++) { pts.push([]);
      t = i / rows; for (j = 0; j <= segs; j++) { u = j / segs;
        var x = x0 + (x1 - x0) * u; var crest = peakY + Math.pow(Math.abs(x - peakX) / (x1 - x0), 1.6)
          * (baseY - peakY) * 2.1; var y = crest + (baseY - crest) * Math.pow(t, 1.25);
        var jx = (j === 0 || j === segs) ? 0 : (r() - 0.5) * 26;
        var jy = (i === 0 || i === rows) ? 0 : (r() - 0.5) * 13; pts[i].push([x + jx, y + jy]);
      }
    }
    for (i = 0; i < rows; i++) for (j = 0; j < segs; j++) { var cx = (pts[i][j][0] + pts[i][j + 1][0]) / 2;
      var slope = (pts[i][j + 1][1] - pts[i][j][1]); var col;
      if (cx < peakX - 14) col = pick(r, slope < 2 ? LIT : MID);
      else if (cx > peakX + 14) col = pick(r, slope > -2 ? LEE : MID);
      else col = pick(r, MID); var f = (1.06 - 0.30 * (i / rows)) * (0.92 + r() * 0.16);
      if (haze) f = f * 0.82 + 0.28;
      G.poly(c, [pts[i][j], pts[i][j + 1], pts[i + 1][j + 1], pts[i + 1][j]],
        shade(col, f), 'rgba(74,36,30,0.20)', 1); ST.facets++;
    }
    c.save(); c.strokeStyle = 'rgba(255,226,168,0.95)'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath();
    pts[0].forEach(function (p, k) { if (k === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]);
    });
    c.stroke(); c.restore();
    G.poly(c, [[peakX, peakY + 4], [peakX + (x1 - peakX) * 0.72, baseY], [peakX + 30, baseY]], 'rgba(16,74,82,0.30)');
  }
  function pans(c, r, y0, y1, flood) { var rows = 7, segs = 15, pts = [], i, j;
    for (i = 0; i <= rows; i++) { pts.push([]);
      var t = i / rows, y = y0 + (y1 - y0) * Math.pow(t, 1.35); for (j = 0; j <= segs; j++) {
        var x = -40 + (1360 * j) / segs + (j && j < segs ? (r() - 0.5) * 44 : 0);
        pts[i].push([x, y + (i && i < rows ? (r() - 0.5) * 12 : 0)]);
      }
    }
    for (i = 0; i < rows; i++) for (j = 0; j < segs; j++) { var cy = (pts[i][j][1] + pts[i + 1][j][1]) / 2;
      var col = (flood && cy > flood + 46)
        ? pick(r, ['#1b7d84', '#17707c', '#24908c', '#146a74'])
        : pick(r, PAN);
      G.poly(c, [pts[i][j], pts[i][j + 1], pts[i + 1][j + 1], pts[i + 1][j]],
        shade(col, 0.94 + r() * 0.14), 'rgba(70,40,34,0.28)', 1.2); ST.facets++;
    }
    c.save(); for (i = 0; i < 340; i++) { var x = r() * 1280, y = y0 + Math.pow(r(), 1.4) * (y1 - y0);
      var s = 1 + (y - y0) / (y1 - y0) * 3.2; c.fillStyle = r() < 0.55 ? 'rgba(255,244,214,0.75)'
        : 'rgba(90,50,38,0.35)'; c.fillRect(x, y, s * 2.2, s * 0.8);
    }
    c.strokeStyle = 'rgba(255,250,230,0.5)'; c.lineWidth = 1.6; for (i = 0; i < 46; i++) {
      var wx = r() * 1240, wy = y0 + 30 + r() * (y1 - y0 - 40); c.beginPath(); c.moveTo(wx, wy);
      c.quadraticCurveTo(wx + 16, wy - 4, wx + 34 + r() * 30, wy); c.stroke();
    }
    c.restore();
  }
  function saltWorld34(c, seed, flood) { var r = G.rng(seed * 97 + 13); var bg = c.createLinearGradient(0, 228, 0, 440); bg.addColorStop(0, '#e59a63'); bg.addColorStop(1, '#c96a52'); c.fillStyle = bg; c.fillRect(0, 228, 1280, 218);
    hill(c, r, -60, 760, 300, 238, 372, 6, 15, true); hill(c, r, 560, 1340, 980, 232, 368, 6, 15, true);
    hill(c, r, -80, 620, 190, 262, 430, 7, 14, false); hill(c, r, 430, 1100, 720, 252, 424, 7, 14, false);
    hill(c, r, 880, 1360, 1140, 268, 428, 6, 11, false); pans(c, r, 386, G.FOOT, flood); if (flood) {
      c.save(); c.strokeStyle = 'rgba(255,248,226,0.9)'; c.lineWidth = 3; c.beginPath();
      for (var x = 0; x <= 1280; x += 32) { var y = flood + 48 + Math.sin(x * 0.021 + seed) * 7;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke(); c.restore();
    }
  }
  G.ground = function (c, seed, flood) { saltWorld34(c, seed || 11, flood); };
  G.v32Terrain = function (c) { saltWorld34(c, 41, 0); };
  G.v32Pans = function () {  };
  function longShadow(c, x, base, len, wid) {
    G.poly(c, [[x, base], [x + len, base + wid * 0.55],
      [x + len * 0.92, base + wid], [x + wid * 0.4, base + wid * 0.7]], 'rgba(18,64,74,0.34)');
  }
  function win(c, x, y, w, h, lit) { c.fillStyle = lit ? '#ffd98a' : '#274b57';
    G.rr(c, x, y, w, h, 3); c.fill(); c.strokeStyle = 'rgba(70,40,28,0.8)'; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.stroke();
  }
  G.house = function (c, x, base, w, h, roof, wall, haze) { var d = w * 0.30, dy = d * 0.42, eave = base - h * 0.60;
    longShadow(c, x - w * 0.42, base - 2, w * 2.1, h * 0.15);
    G.poly(c, [[x + w / 2, eave], [x + w / 2 + d, eave - dy],
      [x + w / 2 + d, base - dy], [x + w / 2, base]], shade(wall, 0.62), 'rgba(70,40,28,0.55)', 2);
    G.poly(c, [[x - w / 2, eave], [x + w / 2, eave], [x + w / 2, base],
      [x - w / 2, base]], wall, 'rgba(70,40,28,0.55)', 2);
    c.save(); c.strokeStyle = 'rgba(120,80,50,0.35)'; c.lineWidth = 1.4; for (var i = 1; i < 4; i++) {
      c.beginPath(); c.moveTo(x - w / 2 + 4, eave + (base - eave) * i / 4);
      c.lineTo(x + w / 2 - 4, eave + (base - eave) * i / 4); c.stroke();
    }
    c.restore();
    G.poly(c, [[x, base - h], [x + w * 0.64, eave + 3], [x + w * 0.64 + d, eave + 3 - dy], [x + d, base - h - dy]],
      shade(roof, 0.58), 'rgba(50,30,26,0.6)', 2);
    G.poly(c, [[x - w * 0.64, eave + 3], [x, base - h], [x + w * 0.64, eave + 3]], roof, 'rgba(50,30,26,0.6)', 2);
    G.poly(c, [[x - w * 0.64, eave + 3], [x + w * 0.64, eave + 3],
      [x + w * 0.64, eave + 3 + h * 0.055], [x - w * 0.64, eave + 3 + h * 0.055]], shade(roof, 0.72));
    c.save(); c.strokeStyle = 'rgba(255,230,180,0.8)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(x - w * 0.64, eave + 3); c.lineTo(x, base - h); c.stroke(); c.restore();
    c.fillStyle = '#5d3b26';
    G.rr(c, x - w * 0.10, base - h * 0.36, w * 0.20, h * 0.36, w * 0.09); c.fill();
    c.fillStyle = G.GOLD; c.beginPath(); c.arc(x + w * 0.05, base - h * 0.19, 3, 0, 7); c.fill();
    win(c, x - w * 0.38, base - h * 0.50, w * 0.17, h * 0.20, true);
    win(c, x + w * 0.22, base - h * 0.50, w * 0.17, h * 0.20, false);
    if (false) { c.fillStyle = 'rgba(240,220,190,0.28)';
      c.fillRect(x - w * 0.7, base - h - dy, w * 1.4 + d, h + dy); }
  };
  G.tower = function (c, x, base, h, roof, haze) {
    var w = h * 0.42, d = w * 0.34, dy = d * 0.42, top = base - h * 0.74;
    longShadow(c, x - w * 0.4, base - 2, h * 1.25, h * 0.11);
    G.poly(c, [[x + w * 0.36, top], [x + w * 0.36 + d, top - dy],
      [x + w / 2 + d, base - dy], [x + w / 2, base]], '#cbb28a', 'rgba(70,40,28,0.55)', 2);
    G.poly(c, [[x - w * 0.36, top], [x + w * 0.36, top], [x + w / 2, base],
      [x - w / 2, base]], '#fdf0d4', 'rgba(70,40,28,0.55)', 2);
    c.save(); c.strokeStyle = 'rgba(150,110,70,0.5)'; c.lineWidth = 2;
    [0.3, 0.55, 0.8].forEach(function (t) { var y = top + (base - top) * t, hw = w * (0.36 + 0.14 * t);
      c.beginPath(); c.moveTo(x - hw, y); c.lineTo(x + hw, y); c.stroke();
    });
    c.restore();
    G.poly(c, [[x, base - h], [x + w * 0.62, top + 4], [x + w * 0.62 + d, top + 4 - dy], [x + d, base - h - dy]],
      shade(roof, 0.55), 'rgba(50,30,26,0.6)', 2);
    G.poly(c, [[x - w * 0.62, top + 4], [x, base - h], [x + w * 0.62, top + 4]], roof, 'rgba(50,30,26,0.6)', 2);
    G.poly(c, [[x - w * 0.62, top + 4], [x + w * 0.62, top + 4],
      [x + w * 0.62, top + 4 + h * 0.04], [x - w * 0.62, top + 4 + h * 0.04]], shade(roof, 0.7));
    c.strokeStyle = '#5d3b26'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, base - h); c.lineTo(x, base - h - h * 0.10); c.stroke();
    G.poly(c, [[x, base - h - h * 0.10], [x + h * 0.17, base - h - h * 0.065],
      [x, base - h - h * 0.03]], G.GOLD, 'rgba(90,60,20,0.6)', 1.4);
    win(c, x - w * 0.13, top + h * 0.16, w * 0.26, h * 0.15, true);
    win(c, x - w * 0.13, top + h * 0.44, w * 0.26, h * 0.15, false); c.fillStyle = '#5d3b26';
    G.rr(c, x - w * 0.14, base - h * 0.24, w * 0.28, h * 0.24, w * 0.12); c.fill();
    if (false) { c.fillStyle = 'rgba(240,220,190,0.30)';
      c.fillRect(x - w * 0.7, base - h * 1.12, w * 1.4 + d, h * 1.12); }
  };
  G.gate = function (c, x, base, w, h) {
    var tw = w * 0.20, d = tw * 0.5, dy = d * 0.42, wy = base - h * 0.74, aw = w * 0.27;
    longShadow(c, x - w * 0.46, base - 2, w * 1.15, h * 0.10);
    G.poly(c, [[x - w / 2 + tw * 0.3, wy], [x + w / 2 - tw * 0.3, wy],
      [x + w / 2 - tw * 0.3, base], [x - w / 2 + tw * 0.3, base]], '#e9d3a8', 'rgba(70,40,28,0.5)', 2);
    G.poly(c, [[x + w * 0.18, wy], [x + w / 2 - tw * 0.3, wy],
      [x + w / 2 - tw * 0.3, base], [x + w * 0.18, base]], 'rgba(160,116,72,0.45)');
    c.save(); c.strokeStyle = 'rgba(150,110,70,0.55)'; c.lineWidth = 2;
    for (var i = 1; i < 5; i++) { var yy = wy + (base - wy) * i / 5;
      c.beginPath(); c.moveTo(x - w / 2 + tw * 0.35, yy); c.lineTo(x + w / 2 - tw * 0.35, yy); c.stroke(); }
    c.restore();
    G.poly(c, [[x - w / 2 + tw * 0.3, wy], [x + w / 2 - tw * 0.3, wy],
      [x + w / 2 - tw * 0.3, wy + h * 0.055], [x - w / 2 + tw * 0.3, wy + h * 0.055]], '#c8a878');
    c.save(); c.beginPath();
    c.moveTo(x - aw, base); c.lineTo(x - aw, base - h * 0.40);
    c.quadraticCurveTo(x, base - h * 0.82, x + aw, base - h * 0.40);
    c.lineTo(x + aw, base); c.closePath(); c.clip();
    var gr = c.createLinearGradient(0, base - h * 0.8, 0, base);
    gr.addColorStop(0, '#f2c98a'); gr.addColorStop(0.55, '#d98a5c'); gr.addColorStop(1, '#1d7076');
    c.fillStyle = gr; c.fillRect(x - aw, base - h * 0.85, aw * 2, h * 0.85);
    G.poly(c, [[x - aw, base - h * 0.34], [x - aw * 0.2, base - h * 0.52], [x + aw * 0.5, base - h * 0.34]], '#b95344');
    G.poly(c, [[x + aw * 0.1, base - h * 0.34], [x + aw * 0.75, base - h * 0.5], [x + aw, base - h * 0.34]], '#155e66');
    G.ribbon(c, [x - aw * 0.55, base], [x, base - h * 0.3], [x + aw * 0.35, base - h * 0.42], w * 0.09, w * 0.025, '#f7e7c4');
    c.fillStyle = 'rgba(90,50,30,0.35)'; c.fillRect(x + aw * 0.55, base - h * 0.85, aw * 0.45, h * 0.85);
    c.restore();
    c.save(); c.beginPath();
    c.moveTo(x - aw, base); c.lineTo(x - aw, base - h * 0.40);
    c.quadraticCurveTo(x, base - h * 0.82, x + aw, base - h * 0.40);
    c.lineTo(x + aw, base); c.strokeStyle = 'rgba(70,40,28,0.75)'; c.lineWidth = 3.4; c.stroke(); c.restore();
    [-0.24, 0.24].forEach(function (fx) {
      var bx = x + w * fx;
      G.poly(c, [[bx - w * 0.045, wy + h * 0.07], [bx + w * 0.045, wy + h * 0.07],
        [bx + w * 0.045, wy + h * 0.34], [bx, wy + h * 0.40], [bx - w * 0.045, wy + h * 0.34]],
        fx < 0 ? '#a63d2c' : '#14606b', 'rgba(60,36,26,0.6)', 1.8);
      c.fillStyle = G.GOLD; c.beginPath(); c.arc(bx, wy + h * 0.17, h * 0.032, 0, 7); c.fill();
    });
    [-1, 1].forEach(function (sgn) {
      var tx = x + sgn * (w / 2 - tw / 2), top = base - h * 0.86;
      G.poly(c, [[tx + tw / 2, top], [tx + tw / 2 + d, top - dy],
        [tx + tw / 2 + d, base - dy], [tx + tw / 2, base]], '#c8ab7e', 'rgba(70,40,28,0.55)', 2);
      G.poly(c, [[tx - tw / 2, top], [tx + tw / 2, top], [tx + tw / 2, base],
        [tx - tw / 2, base]], '#f7e7c4', 'rgba(70,40,28,0.55)', 2);
      G.poly(c, [[tx, base - h * 1.14], [tx + tw * 0.68, top + 3],
        [tx + tw * 0.68 + d, top + 3 - dy], [tx + d, base - h * 1.14 - dy]], '#0f4c55', 'rgba(40,30,26,0.6)', 2);
      G.poly(c, [[tx - tw * 0.68, top + 3], [tx, base - h * 1.14],
        [tx + tw * 0.68, top + 3]], '#14606b', 'rgba(40,30,26,0.6)', 2);
      G.poly(c, [[tx - tw * 0.68, top + 3], [tx + tw * 0.68, top + 3],
        [tx + tw * 0.68, top + 3 + h * 0.035], [tx - tw * 0.68, top + 3 + h * 0.035]], '#0d454e');
      win(c, tx - tw * 0.16, top + h * 0.14, tw * 0.32, h * 0.13, true);
      win(c, tx - tw * 0.16, top + h * 0.42, tw * 0.32, h * 0.13, false);
    });
    c.strokeStyle = '#5d3b26'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(x, wy + h * 0.06); c.lineTo(x, wy + h * 0.20); c.stroke();
    c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(x, wy + h * 0.25, h * 0.045, 0, 7); c.fill();
    c.strokeStyle = 'rgba(90,60,20,0.7)'; c.lineWidth = 2; c.stroke();
  };
  G.keeper = function (c, x, y, s, coat, wave, ledger) { c.save(); c.translate(x, y); c.scale(s, s);
    longShadow(c, -14, -2, 118, 13); var dark = shade(coat, 0.62), lite = shade(coat, 1.18);
    c.strokeStyle = '#3a2c34'; c.lineCap = 'round'; c.lineWidth = 11;
    c.beginPath(); c.moveTo(-7, -44); c.lineTo(-11, -12); c.stroke();
    c.beginPath(); c.moveTo(8, -44); c.lineTo(14, -12); c.stroke(); c.fillStyle = '#2c2126';
    G.rr(c, -20, -13, 19, 9, 4); c.fill();
    G.rr(c, 6, -13, 20, 9, 4); c.fill();
    G.poly(c, [[-19, -96], [17, -96], [23, -38], [-24, -38]], coat, 'rgba(40,24,26,0.55)', 2);
    G.poly(c, [[4, -96], [17, -96], [23, -38], [8, -38]], dark);
    G.poly(c, [[-19, -96], [-9, -96], [-13, -38], [-24, -38]], lite);
    c.fillStyle = '#f2cf8a'; c.fillRect(-21, -56, 42, 6); c.fillStyle = '#8a5a2a'; c.fillRect(-4, -57, 9, 8);
    c.strokeStyle = coat; c.lineWidth = 12; if (wave) { c.beginPath(); c.moveTo(15, -88); c.lineTo(32, -104);
      c.lineTo(38, -126); c.stroke(); c.strokeStyle = '#e8b48c'; c.lineWidth = 9;
      c.beginPath(); c.moveTo(38, -126); c.lineTo(41, -136); c.stroke();
    } else { c.beginPath(); c.moveTo(15, -88); c.lineTo(27, -64); c.lineTo(24, -44); c.stroke();
    }
    c.strokeStyle = dark; c.lineWidth = 12; c.beginPath(); c.moveTo(-16, -88); c.lineTo(-29, -66);
    c.lineTo(-24, -46); c.stroke(); c.fillStyle = '#e8b48c'; c.beginPath(); c.arc(-24, -43, 6, 0, 7); c.fill();
    if (!wave) { c.beginPath(); c.arc(24, -41, 6, 0, 7); c.fill(); } if (ledger) {
      c.save(); c.translate(-30, -58); c.rotate(-0.16);
      c.fillStyle = '#fdf6e0'; G.rr(c, -13, -17, 27, 35, 3); c.fill();
      c.strokeStyle = '#8a5a2a'; c.lineWidth = 2; c.stroke();
      c.strokeStyle = 'rgba(90,60,40,0.7)'; c.lineWidth = 1.6;
      [-8, -1, 6].forEach(function (ly) { c.beginPath(); c.moveTo(-8, ly); c.lineTo(9, ly); c.stroke();
      });
      c.restore();
    }
    G.poly(c, [[-15, -98], [14, -98], [9, -85], [-10, -85]], '#f2b63c', 'rgba(90,60,20,0.5)', 1.6);
    G.poly(c, [[8, -96], [17, -98], [13, -70], [6, -74]], '#d99a2e'); c.fillStyle = '#eeb98f'; c.beginPath();
    c.arc(0, -111, 12, 0, 7); c.fill(); c.fillStyle = 'rgba(190,120,80,0.45)'; c.beginPath();
    c.arc(6, -110, 10, -0.9, 1.2); c.lineTo(6, -110); c.fill(); c.fillStyle = '#4a2e2a'; c.beginPath();
    c.arc(-1, -116, 12.4, Math.PI * 0.9, Math.PI * 2.05); c.fill();
    c.beginPath(); c.arc(-11, -121, 6.5, 0, 7); c.fill(); c.fillStyle = '#17303a'; c.beginPath();
    c.arc(6, -112, 1.9, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,60,40,0.8)'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(5, -104, 4.5, 0.15, 1.5); c.stroke(); c.restore();
  };
  var GRASS = ['#6d7f2e', '#93a03c', '#7d8f3e', '#5c7028', '#a8a844'];
  function tuft(c, r, x, y, s) { ST.tufts++;
    c.save(); c.translate(x, y); c.fillStyle = 'rgba(18,64,74,0.30)';
    c.beginPath(); c.ellipse(s * 0.55, 1, s * 0.95, s * 0.20, 0, 0, 7); c.fill();
    var blades = 8 + Math.floor(r() * 5), i; for (i = 0; i < blades; i++) {
      var a = -Math.PI / 2 + (r() - 0.5) * 1.25; var len = s * (1.5 + r() * 1.5); c.strokeStyle = pick(r, GRASS);
      c.lineWidth = Math.max(1.1, s * 0.16); c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0);
      c.quadraticCurveTo(Math.cos(a) * len * 0.4, Math.sin(a) * len * 0.62,
        Math.cos(a) * len + s * 0.35, Math.sin(a) * len); c.stroke();
    }
    c.fillStyle = 'rgba(255,246,220,0.5)'; for (i = 0; i < 2; i++) { c.beginPath();
      c.arc((r() - 0.5) * s * 1.7, -r() * s * 0.5, s * 0.13 + 0.8, 0, 7); c.fill();
    }
    c.restore();
  }
  function sack(c, x, y, s, letter) { ST.sacks++;
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(18,64,74,0.32)';
    c.beginPath(); c.ellipse(16, 2, 34, 7, 0, 0, 7); c.fill(); c.fillStyle = '#f3e3bc'; c.beginPath();
    c.ellipse(0, -17, 27, 19, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(190,150,95,0.55)'; c.beginPath();
    c.ellipse(11, -14, 16, 15, 0, -0.6, 1.7); c.fill(); c.strokeStyle = 'rgba(120,84,48,0.75)'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, -17, 27, 19, 0, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(-16, -30); c.quadraticCurveTo(0, -24, 16, -30); c.stroke();
    if (letter) G.text(c, 'S', 0, -11, 19, '#8a5a2a', 'center', 800); c.restore();
  }
  function stake(c, x, y, s, col) { ST.posts++;
    c.save(); c.translate(x, y); c.scale(s, s); longShadow(c, -3, 0, 52, 7);
    c.strokeStyle = '#5d3b26'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(3, -64); c.stroke();
    G.poly(c, [[3, -64], [34, -55], [3, -45]], col, 'rgba(70,40,28,0.6)', 1.6); c.restore();
  }
  function mass(c, seed, zones) { var r = G.rng(seed);
    zones.forEach(function (z) { for (var i = 0; i < z[4]; i++) { var x = z[0] + r() * (z[1] - z[0]);
        var y = z[2] + Math.pow(r(), 0.72) * (z[3] - z[2]); var s = 2.2 + Math.pow((y - 330) / 316, 1.6) * 13;
        tuft(c, r, x, y, s * (0.75 + r() * 0.6));
      }
    });
  }
  function cornerMass(c, seed) { mass(c, seed, [[-10, 64, 500, 646, 85], [800, 872, 500, 646, 70], [110, 300, 592, 646, 30], [620, 800, 600, 646, 26]]);
  }
  G.v32Caravan = function (c) { mass(c, 3401, [[-10, 150, 520, 646, 95], [700, 952, 486, 646, 95],
      [230, 520, 566, 646, 26], [150, 880, 420, 540, 46]]);
    sack(c, 716, 618, 1.15, true); sack(c, 772, 630, 1.3, true); sack(c, 742, 592, 1.0, true);
    sack(c, 212, 640, 1.05, true);
    stake(c, 884, 560, 1.0, G.GOLD); stake(c, 210, 586, 0.85, '#c8432b');
    G.v32SaltCart(c, 798, 546);
    G.keeper(c, 540, 592, 1.12, '#7a2e4a', true, false);
    G.keeper(c, 682, 606, 1.52, '#a63d2c', false, false);
    G.keeper(c, 590, 614, 1.6, '#14606b', false, true);
    G.keeper(c, 914, 610, 1.48, '#7a2e4a', false, false);
    mass(c, 3402, [[-6, 64, 560, 646, 36], [830, 950, 566, 646, 36]]);
    G.pill(c, 516, 438, 'Keeper An', 'ledger', 13, 'center');
    G.pill(c, 668, 414, 'Keeper Bao', 'hauls', 13, 'center');
    G.pill(c, 800, 540, 'Salt cart', '9 sacks', 13, 'center');
    G.pill(c, 878, 628, 'Keeper Cuong', '', 13, 'center');
  };
  function cart(c, x, y, s, n) { c.save(); c.translate(x, y); c.scale(s, s);
    longShadow(c, -58, 4, 190, 15); c.strokeStyle = '#4a3220'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(52, -34); c.lineTo(96, -52); c.stroke();
    c.beginPath(); c.moveTo(52, -22); c.lineTo(96, -38); c.stroke();
    [-38, 34].forEach(function (wx) { c.strokeStyle = '#3a2a1c'; c.lineWidth = 5;
      c.beginPath(); c.arc(wx, -18, 19, 0, 7); c.stroke(); c.lineWidth = 2.6; for (var a = 0; a < 6; a++) {
        c.beginPath(); c.moveTo(wx, -18); c.lineTo(wx + Math.cos(a * 1.047) * 18, -18 + Math.sin(a * 1.047) * 18);
        c.stroke();
      }
    });
    G.poly(c, [[-62, -66], [58, -66], [48, -30], [-52, -30]], '#a9743f', 'rgba(70,42,24,0.7)', 2.4);
    G.poly(c, [[-62, -66], [58, -66], [54, -52], [-58, -52]], '#c08a4e');
    c.strokeStyle = 'rgba(90,58,32,0.65)'; c.lineWidth = 2;
    [-34, -6, 22].forEach(function (px) { c.beginPath(); c.moveTo(px, -64); c.lineTo(px - 3, -32); c.stroke();
    });
    var spots = [[-36, -62], [2, -64], [38, -62], [-16, -88], [20, -88], [0, -110]];
    for (var i = 0; i < Math.min(n, 6); i++)
      sack(c, spots[i][0], spots[i][1], 0.92, i % 2 === 0); c.restore();
  }
  function climaxConvoy(c) { ST.convoy++;
    ST.climaxBox = [470, 362, 942, 574];
    G.ribbon(c, [452, 566], [660, 470], [928, 402], 46, 20, '#8a4a3a', 'rgba(70,36,30,0.6)');
    G.ribbon(c, [452, 566], [660, 470], [928, 402], 30, 12, '#c96a52'); var r = G.rng(3411), i;
    c.save(); c.strokeStyle = 'rgba(255,240,205,0.85)'; c.lineWidth = 2.4; for (i = 0; i < 22; i++) {
      var t = i / 22, p = G.qp([452, 566], [660, 470], [928, 402], t);
      c.beginPath(); c.moveTo(p[0] - 14, p[1] + (r() - 0.5) * 18);
      c.lineTo(p[0] + 12, p[1] + (r() - 0.5) * 18); c.stroke();
    }
    c.restore(); mass(c, 3412, [[470, 942, 430, 574, 90], [560, 942, 372, 470, 36]]); cart(c, 612, 520, 1.02, 6);
    cart(c, 806, 478, 0.86, 5); cart(c, 902, 548, 1.12, 6);
    sack(c, 520, 566, 1.25, true); sack(c, 566, 574, 1.05, true);
    sack(c, 716, 540, 1.15, true); sack(c, 700, 512, 0.95, false); stake(c, 540, 452, 0.95, '#c8432b');
    stake(c, 742, 420, 0.8, G.GOLD); stake(c, 920, 452, 1.0, '#c8432b');
    G.keeper(c, 716, 492, 1.18, '#a63d2c', false, false);
    G.keeper(c, 884, 500, 1.05, '#14606b', true, false);
    G.keeper(c, 648, 440, 0.88, '#7a2e4a', false, true);
    G.keeper(c, 796, 560, 1.34, '#14606b', false, false);
    G.keeper(c, 502, 532, 0.94, '#b07a1e', true, false);
    mass(c, 3413, [[470, 700, 540, 600, 30], [800, 950, 540, 610, 26]]);
    G.pill(c, 716, 338, 'Keeper Bao', 'hauls', 13, 'center');
    G.pill(c, 884, 356, 'Keeper Cuong', '', 13, 'center');
    G.pill(c, 612, 392, 'Salt carts', 'escaping', 13, 'center');
  }
  var sceneClimax0 = G.sceneClimax, sceneGate0 = G.sceneGate; var sceneTrophy0 = G.sceneTrophy;
  G.sceneClimax = function (c) { sceneClimax0(c);
    climaxConvoy(c);
    G.routeTag(c, 605, 445, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 20);
    mass(c, 3414, [[-8, 64, 540, 646, 38], [760, 945, 566, 646, 52]]);
  };
  G.sceneGate = function (c) { sceneGate0(c);
    cornerMass(c, 3421);
  };
  G.sceneTrophy = function (c) { sceneTrophy0(c);
    cornerMass(c, 3431);
  };
})();
