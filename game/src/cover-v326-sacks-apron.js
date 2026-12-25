/* v3.26 — sacks that read as sacks, Bao's apron under his chin. */
(function () {
  'use strict';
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
    c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r);
    c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r);
    c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r);
    c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r);
    c.closePath();
  }
  function sack(c, cx, cy, len, thick, angle, strap, seed, hero) {
    var R = rng(seed), i, x, y;
    c.save();
    c.translate(cx, cy); c.rotate(angle * Math.PI / 180);
    c.fillStyle = 'rgba(90,64,32,0.35)';
    c.beginPath(); c.ellipse(len * 0.04, thick * 0.52, len * 0.5, thick * 0.16, 0, 0, 7); c.fill();
    var hw = len / 2, hh = thick / 2, sag = thick * 0.07;
    function body() {
      c.beginPath();
      c.moveTo(-hw + hh * 0.55, -hh);
      c.quadraticCurveTo(0, -hh + sag, hw - hh * 0.55, -hh);
      c.quadraticCurveTo(hw, -hh, hw, -hh * 0.25);
      c.quadraticCurveTo(hw, hh * 0.55, hw - hh * 0.6, hh);
      c.quadraticCurveTo(0, hh + sag * 0.6, -hw + hh * 0.6, hh);
      c.quadraticCurveTo(-hw, hh * 0.55, -hw, -hh * 0.25);
      c.quadraticCurveTo(-hw, -hh, -hw + hh * 0.55, -hh);
      c.closePath();
    }
    var g = c.createLinearGradient(-hw, -hh, hw * 0.7, hh);
    g.addColorStop(0, '#f7ead0'); g.addColorStop(0.45, '#ecd9ae');
    g.addColorStop(0.8, '#d9ba82'); g.addColorStop(1, '#c2a068');
    body(); c.fillStyle = g; c.fill();
    c.save(); body(); c.clip();
    c.fillStyle = 'rgba(255,250,232,0.55)';
    c.beginPath(); c.ellipse(-hw * 0.45, -hh * 0.45, len * 0.34, thick * 0.34, -0.2, 0, 7); c.fill();
    c.fillStyle = 'rgba(122,84,40,0.30)';
    c.beginPath(); c.ellipse(hw * 0.55, hh * 0.75, len * 0.42, thick * 0.4, 0, 0, 7); c.fill();
    for (i = 0; i < 90; i++) {
      x = -hw + R() * len; y = -hh + R() * thick;
      c.fillStyle = R() > 0.5 ? 'rgba(146,110,60,0.35)' : 'rgba(255,246,220,0.5)';
      c.fillRect(x, y, 2.2, 1.4);
    }
    c.strokeStyle = 'rgba(133,96,50,0.45)'; c.lineWidth = 1.6;
    for (i = 0; i < 4; i++) {
      var wy = -hh * 0.35 + i * thick * 0.24 + R() * 4;
      c.beginPath();
      c.moveTo(-hw * 0.82, wy);
      c.quadraticCurveTo(0, wy + thick * 0.13, hw * 0.82, wy - 2);
      c.stroke();
    }
    [-0.30, 0.30].forEach(function (fx) {
      var sx = fx * len, sw = Math.max(13, len * 0.085);
      c.fillStyle = strap;
      c.fillRect(sx - sw / 2, -hh - 2, sw, thick + 4);
      c.fillStyle = 'rgba(255,244,214,0.35)';
      c.fillRect(sx - sw / 2, -hh - 2, 3, thick + 4);
      c.fillStyle = 'rgba(40,26,12,0.35)';
      c.fillRect(sx + sw / 2 - 3, -hh - 2, 3, thick + 4);
      c.strokeStyle = 'rgba(255,240,205,0.9)'; c.lineWidth = 1.8;
      c.setLineDash([5, 4]);
      [-sw / 2 + 4, sw / 2 - 4].forEach(function (off) {
        c.beginPath(); c.moveTo(sx + off, -hh + 3); c.lineTo(sx + off, hh - 3); c.stroke();
      });
      c.setLineDash([]);
    });
    if (hero) {
      c.strokeStyle = strap; c.lineWidth = Math.max(9, thick * 0.13);
      c.beginPath();
      c.moveTo(-len * 0.30, -hh + 4); c.lineTo(len * 0.30, hh - 4);
      c.moveTo(len * 0.30, -hh + 4); c.lineTo(-len * 0.30, hh - 4);
      c.stroke();
      c.strokeStyle = 'rgba(255,240,205,0.75)'; c.lineWidth = 1.6;
      c.setLineDash([5, 4]);
      c.beginPath();
      c.moveTo(-len * 0.30, -hh + 4); c.lineTo(len * 0.30, hh - 4);
      c.stroke(); c.setLineDash([]);
    }
    c.restore();
    body(); c.strokeStyle = '#6d4c26'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(109,76,38,0.8)'; c.lineWidth = 2.4;
    c.setLineDash([6, 4]);
    [-1, 1].forEach(function (sd) {
      c.beginPath();
      c.moveTo(sd * (hw - hh * 0.42), -hh * 0.78);
      c.quadraticCurveTo(sd * (hw - hh * 0.18), 0, sd * (hw - hh * 0.42), hh * 0.78);
      c.stroke();
    });
    c.strokeStyle = '#7a4a22'; c.lineWidth = 2.6; c.setLineDash([9, 6]);
    c.beginPath();
    c.moveTo(-hw * 0.86, -hh * 0.52);
    c.quadraticCurveTo(0, -hh * 0.40, hw * 0.86, -hh * 0.52);
    c.stroke(); c.setLineDash([]);
    if (hero) {
      c.fillStyle = 'rgba(248,238,214,0.92)';
      rr(c, -len * 0.21, hh * 0.02, len * 0.42, thick * 0.58, 8); c.fill();
      c.strokeStyle = 'rgba(122,90,48,0.7)'; c.lineWidth = 1.8;
      rr(c, -len * 0.21, hh * 0.02, len * 0.42, thick * 0.58, 8); c.stroke();
      c.fillStyle = '#4a3418';
      c.font = '700 ' + Math.round(thick * 0.44) + 'px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('S A L T', 0, hh * 0.34);
    }
    c.restore();
  }
  function ground(c, x, y, w, h, seed) {
    var R = rng(seed), i;
    var g = c.createLinearGradient(x, y, x + w * 0.4, y + h);
    g.addColorStop(0, '#e9d3a4'); g.addColorStop(0.55, '#dfc28c');
    g.addColorStop(1, '#c8a468');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + 14);
    for (var gx = 0; gx <= w; gx += 32) {
      c.quadraticCurveTo(x + gx + 16, y - 4 + R() * 16, x + Math.min(w, gx + 32), y + 8 + R() * 10);
    }
    c.lineTo(x + w, y + h); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,116,64,0.5)'; c.lineWidth = 1.6;
    for (i = 0; i < 26; i++) {
      var px = x + R() * w, py = y + R() * h, pr = 16 + R() * 42;
      c.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = k / 6 * Math.PI * 2 + R() * 0.5;
        var vx = px + Math.cos(a) * pr, vy = py + Math.sin(a) * pr * 0.42;
        if (k === 0) c.moveTo(vx, vy); else c.lineTo(vx, vy);
      }
      c.closePath(); c.stroke();
    }
    for (i = 0; i < 160; i++) {
      c.fillStyle = R() > 0.5 ? 'rgba(255,248,226,0.65)' : 'rgba(140,104,56,0.4)';
      c.fillRect(x + R() * w, y + R() * h, 2.4, 1.6);
    }
    c.strokeStyle = '#7d7a35'; c.lineWidth = 2.4; c.lineCap = 'round';
    for (i = 0; i < 22; i++) {
      var rx = x + (i % 2 ? R() * 26 : w - R() * 26), ry = y + h - R() * h * 0.5;
      c.beginPath(); c.moveTo(rx, ry);
      c.quadraticCurveTo(rx + 4, ry - 26, rx + 13 + R() * 8, ry - 40 - R() * 22);
      c.stroke();
    }
  }
  function label(c, x, y, text, gold) {
    c.font = '700 17px Georgia, serif';
    var w = c.measureText(text).width + 30;
    c.fillStyle = 'rgba(70,48,20,0.35)';
    rr(c, x + 3, y + 4, w, 34, 9); c.fill();
    c.fillStyle = '#17384a'; rr(c, x, y, w, 34, 9); c.fill();
    c.strokeStyle = '#d9b877'; c.lineWidth = 1.6; rr(c, x, y, w, 34, 9); c.stroke();
    c.fillStyle = gold ? '#f2d492' : '#fdf6e3';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText(text, x + 15, y + 18);
    return w;
  }
  function baoApron(c, cx, chinY, w, h, seed) {
    var R = rng(seed), i;
    var tg = c.createLinearGradient(cx - w / 2, chinY, cx + w / 2, chinY + h);
    tg.addColorStop(0, '#8c4a34'); tg.addColorStop(0.55, '#7a3d2c');
    tg.addColorStop(1, '#5f2f24');
    c.fillStyle = tg;
    c.beginPath();
    c.moveTo(cx - w * 0.42, chinY + 8);
    c.quadraticCurveTo(cx, chinY + 0, cx + w * 0.42, chinY + 8);
    c.lineTo(cx + w * 0.47, chinY + h);
    c.lineTo(cx - w * 0.47, chinY + h);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(46,24,16,0.65)'; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = '#6e3828'; c.lineWidth = w * 0.15; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - w * 0.36, chinY + h * 0.16);
    c.quadraticCurveTo(cx - w * 0.56, chinY + h * 0.42, cx - w * 0.44, chinY + h * 0.66);
    c.moveTo(cx + w * 0.36, chinY + h * 0.16);
    c.quadraticCurveTo(cx + w * 0.58, chinY + h * 0.40, cx + w * 0.50, chinY + h * 0.60);
    c.stroke();
    c.fillStyle = '#e8b48c';
    c.beginPath(); c.arc(cx - w * 0.44, chinY + h * 0.68, w * 0.062, 0, 7); c.fill();
    c.beginPath(); c.arc(cx + w * 0.50, chinY + h * 0.62, w * 0.062, 0, 7); c.fill();
    var fy = chinY - 40;
    c.fillStyle = '#eebd94';
    c.beginPath(); c.ellipse(cx, fy, 35, 42, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(90,58,32,0.55)'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(cx, fy, 35, 42, 0, 0, 7); c.stroke();
    c.fillStyle = '#4c3a28';
    c.beginPath(); c.ellipse(cx, fy - 30, 36, 20, 0, Math.PI, 0); c.fill();
    c.beginPath(); c.ellipse(cx - 33, fy - 8, 7, 18, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(cx + 33, fy - 8, 7, 18, 0, 0, 7); c.fill();
    c.fillStyle = '#5d4630';
    c.beginPath(); c.ellipse(cx, fy + 30, 27, 17, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#eebd94';
    c.beginPath(); c.ellipse(cx, fy + 24, 15, 9, 0, 0, 7); c.fill();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.arc(cx, fy + 20, 8, 0.25, Math.PI - 0.25); c.stroke();
    c.strokeStyle = 'rgba(90,58,32,0.8)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(cx, fy + 2); c.quadraticCurveTo(cx + 4, fy + 12, cx, fy + 16); c.stroke();
    c.strokeStyle = '#33302a'; c.lineWidth = 3;
    [-15, 15].forEach(function (off) {
      c.beginPath(); c.arc(cx + off, fy - 6, 12.5, 0, 7); c.stroke();
      c.fillStyle = '#2c2118';
      c.beginPath(); c.arc(cx + off, fy - 6, 3.2, 0, 7); c.fill();
      c.strokeStyle = '#4c3a28'; c.lineWidth = 3.4;
      c.beginPath(); c.moveTo(cx + off - 10, fy - 24);
      c.quadraticCurveTo(cx + off, fy - 28, cx + off + 10, fy - 24); c.stroke();
      c.strokeStyle = '#33302a'; c.lineWidth = 3;
    });
    c.beginPath(); c.moveTo(cx - 3, fy - 8); c.lineTo(cx + 3, fy - 8); c.stroke();
    c.fillStyle = 'rgba(214,120,84,0.4)';
    c.beginPath(); c.ellipse(cx - 24, fy + 12, 7, 5, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(cx + 24, fy + 12, 7, 5, 0, 0, 7); c.fill();
    var bibW = w * 0.42, bibTop = chinY + h * 0.14, waistY = chinY + h * 0.46;
    c.strokeStyle = '#274b5c'; c.lineWidth = 7;
    c.beginPath();
    c.moveTo(cx - w * 0.13, chinY + 4); c.lineTo(cx - bibW / 2, bibTop + 4);
    c.moveTo(cx + w * 0.13, chinY + 4); c.lineTo(cx + bibW / 2, bibTop + 4);
    c.stroke();
    function cloth() {
      c.beginPath();
      c.moveTo(cx - bibW / 2, bibTop);
      c.lineTo(cx + bibW / 2, bibTop);
      c.quadraticCurveTo(cx + w * 0.30, waistY, cx + w * 0.40, chinY + h * 0.78);
      c.quadraticCurveTo(cx + w * 0.30, chinY + h * 0.86, cx + w * 0.16, chinY + h * 0.97);
      c.quadraticCurveTo(cx + w * 0.02, chinY + h * 0.88, cx - w * 0.14, chinY + h * 1.0);
      c.quadraticCurveTo(cx - w * 0.30, chinY + h * 0.92, cx - w * 0.38, chinY + h * 0.80);
      c.quadraticCurveTo(cx - w * 0.30, waistY, cx - bibW / 2, bibTop);
      c.closePath();
    }
    var ag = c.createLinearGradient(cx - w / 2, bibTop, cx + w / 2, chinY + h);
    ag.addColorStop(0, '#f6ead2'); ag.addColorStop(0.5, '#eeddb9');
    ag.addColorStop(1, '#d8bc88');
    cloth(); c.fillStyle = ag; c.fill();
    c.save(); cloth(); c.clip();
    c.fillStyle = 'rgba(255,250,234,0.6)';
    c.beginPath(); c.ellipse(cx - w * 0.14, bibTop + h * 0.2, w * 0.2, h * 0.3, 0.15, 0, 7); c.fill();
    for (i = 0; i < 7; i++) {
      var fx = -0.30 + i * 0.10;
      c.strokeStyle = i % 2 ? 'rgba(122,84,40,0.55)' : 'rgba(255,248,228,0.8)';
      c.lineWidth = i % 2 ? 3.4 : 2.2;
      c.beginPath();
      c.moveTo(cx + fx * w * 0.55, waistY + 6);
      c.quadraticCurveTo(cx + fx * w * 0.95, chinY + h * 0.74,
        cx + fx * w * 1.08 + (fx > 0.1 ? 10 : 0), chinY + h * (0.9 + R() * 0.08));
      c.stroke();
    }
    for (i = 0; i < 70; i++) {
      c.fillStyle = R() > 0.5 ? 'rgba(146,110,60,0.3)' : 'rgba(255,246,220,0.55)';
      c.fillRect(cx - w * 0.38 + R() * w * 0.76, bibTop + R() * h * 0.82, 2.2, 1.4);
    }
    c.restore();
    cloth(); c.strokeStyle = '#7a5a30'; c.lineWidth = 3; c.stroke();
    c.fillStyle = '#274b5c';
    c.fillRect(cx - w * 0.335, waistY - 7, w * 0.67, 14);
    c.strokeStyle = '#274b5c'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx + w * 0.33, waistY);
    c.quadraticCurveTo(cx + w * 0.5, waistY + 12, cx + w * 0.46, waistY + 34);
    c.stroke();
    c.fillStyle = '#4a3418';
    c.font = '700 ' + Math.round(w * 0.155) + 'px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('S A L T', cx, chinY + h * 0.615);
    c.strokeStyle = 'rgba(122,90,48,0.85)'; c.lineWidth = 2.4;
    c.setLineDash([6, 4]);
    rr(c, cx - w * 0.17, chinY + h * 0.75, w * 0.34, h * 0.15, 6); c.stroke();
    c.setLineDash([]);
  }
  var TEAL = '#2c5f6e', RUST = '#a34a2e', PLUM = '#6e4460';
  function climax(c) {
    ground(c, 6, 376, 452, 264, 32601);
    ground(c, 428, 388, 266, 252, 32602);
    ground(c, 862, 496, 60, 146, 32604);
    sack(c, 118, 596, 216, 62, -2, TEAL, 11, true);
    sack(c, 322, 600, 204, 60, 2, RUST, 12, true);
    sack(c, 128, 528, 196, 58, 2, RUST, 13, true);
    sack(c, 318, 532, 188, 56, -3, TEAL, 14, true);
    sack(c, 205, 462, 208, 58, -1, PLUM, 15, true);
    sack(c, 150, 404, 168, 50, 3, TEAL, 16, true);
    sack(c, 330, 408, 158, 48, -4, RUST, 17, false);
    sack(c, 548, 602, 220, 62, 1, RUST, 21, true);
    sack(c, 540, 534, 204, 58, -2, TEAL, 22, true);
    sack(c, 552, 470, 190, 56, 3, PLUM, 23, true);
    sack(c, 545, 414, 168, 50, -3, TEAL, 24, true);
    sack(c, 894, 592, 76, 48, -3, RUST, 25, false);
    baoApron(c, 784, 492, 162, 150, 32603);
    /* cart bed + spoked wheels under the left stack */
    c.fillStyle = '#7a5230'; c.fillRect(14, 606, 430, 12);
    [92, 322].forEach(function (wx) {
      c.strokeStyle = '#5d3d22'; c.lineWidth = 6;
      c.beginPath(); c.arc(wx, 622, 23, 0, 7); c.stroke();
      c.lineWidth = 3;
      for (var sp = 0; sp < 6; sp++) {
        var sa = sp / 6 * Math.PI * 2;
        c.beginPath(); c.moveTo(wx, 622);
        c.lineTo(wx + Math.cos(sa) * 21, 622 + Math.sin(sa) * 21); c.stroke();
      }
      c.fillStyle = '#3f2a16'; c.beginPath(); c.arc(wx, 622, 6, 0, 7); c.fill();
    });
    /* Petter hauling a rope off the centre stack — the human moment */
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(560, 452); c.quadraticCurveTo(510, 478, 478, 500); c.stroke();
    c.fillStyle = '#6e4460';
    c.beginPath();
    c.moveTo(438, 640); c.quadraticCurveTo(434, 520, 448, 486);
    c.quadraticCurveTo(466, 470, 486, 486);
    c.quadraticCurveTo(498, 540, 494, 640); c.closePath(); c.fill();
    c.fillStyle = '#2c5f6e'; c.fillRect(446, 484, 44, 13); c.fillStyle = '#a34a2e'; c.fillRect(440, 556, 54, 11);
    c.strokeStyle = '#5d3860'; c.lineWidth = 14;
    c.beginPath(); c.moveTo(486, 510); c.quadraticCurveTo(502, 496, 506, 484); c.stroke();
    c.fillStyle = '#eebd94'; c.beginPath(); c.arc(507, 482, 8, 0, 7); c.fill();
    c.fillStyle = '#eebd94'; c.beginPath(); c.arc(467, 458, 21, 0, 7); c.fill();
    c.fillStyle = '#3d2c1e';
    c.beginPath(); c.ellipse(467, 442, 22, 11, 0, Math.PI, 0); c.fill();
    c.fillRect(440, 440, 54, 6);
    c.fillStyle = '#2c2118';
    c.beginPath(); c.arc(460, 458, 2.6, 0, 7); c.fill();
    c.beginPath(); c.arc(475, 458, 2.6, 0, 7); c.fill();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(467, 466, 6, 0.3, Math.PI - 0.3); c.stroke();
    c.fillStyle = '#e6cf9f'; c.fillRect(10, 348, 334, 32); c.fillRect(496, 314, 46, 42); c.strokeStyle = '#7d7a35'; c.lineWidth = 2.2;
    for (var ri = 0; ri < 14; ri++) {
      var rx2 = 16 + ri * 24;
      c.beginPath(); c.moveTo(rx2, 380); c.quadraticCurveTo(rx2 + 3, 362, rx2 + 9, 350); c.stroke();
    }
    label(c, 16, 336, 'Brinewick salt caravan · hauling out');
    label(c, 356, 316, 'Petter hauls salt');
    label(c, 760, 370, 'Keeper Bao hauls');
  }
  function gate(c) {
    ground(c, 636, 466, 310, 176, 32611);
    sack(c, 692, 404, 172, 52, -2, TEAL, 31, true);
    sack(c, 792, 480, 168, 52, 2, PLUM, 36, true);
    sack(c, 842, 452, 150, 48, -2, TEAL, 37, true);
    sack(c, 706, 512, 196, 58, 2, RUST, 32, true);
    sack(c, 852, 606, 176, 60, -2, TEAL, 33, true);
    sack(c, 700, 600, 200, 60, 1, PLUM, 34, true);
    sack(c, 848, 540, 180, 56, 3, RUST, 35, true);
    c.fillStyle = 'rgba(70,48,20,0.35)'; rr(c, 699, 449, 158, 64, 12); c.fill();
    c.fillStyle = '#b07a2a'; rr(c, 695, 445, 158, 64, 12); c.fill();
    c.strokeStyle = '#fdf6e3'; c.lineWidth = 2; rr(c, 695, 445, 158, 64, 12); c.stroke();
    c.fillStyle = '#fdf6e3'; c.beginPath(); c.arc(722, 477, 17, 0, 7); c.fill();
    c.fillStyle = '#7a4a12'; c.font = '700 20px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('A', 722, 478);
    c.fillStyle = '#fdf6e3'; c.font = '700 27px Georgia, serif';
    c.textAlign = 'left'; c.fillText('+120', 748, 468);
    c.font = 'italic 700 15px Georgia, serif'; c.fillText('pay 2 salt', 748, 494);
    c.fillStyle = 'rgba(70,48,20,0.35)'; rr(c, 456, 542, 206, 80, 12); c.fill();
    c.fillStyle = '#a63d2c'; rr(c, 452, 538, 206, 80, 12); c.fill();
    c.strokeStyle = '#fdf6e3'; c.lineWidth = 2; rr(c, 452, 538, 206, 80, 12); c.stroke();
    c.fillStyle = '#fdf6e3'; c.beginPath(); c.arc(486, 578, 19, 0, 7); c.fill();
    c.fillStyle = '#7a2418'; c.font = '700 22px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('B', 486, 579);
    c.fillStyle = '#fdf6e3'; c.font = '700 30px Georgia, serif';
    c.textAlign = 'left'; c.fillText('+150 -60', 516, 566);
    c.font = 'italic 700 16px Georgia, serif'; c.fillText('slip the mud-cut', 516, 596);
  }
  function trophy(c) {
    ground(c, 6, 388, 342, 254, 32621);
    sack(c, 112, 596, 208, 60, -2, TEAL, 41, true);
    sack(c, 262, 600, 172, 56, 2, RUST, 42, true);
    sack(c, 120, 530, 196, 58, 2, RUST, 43, true);
    sack(c, 272, 534, 164, 54, -3, TEAL, 44, true);
    sack(c, 168, 466, 204, 58, -1, PLUM, 45, true);
    label(c, 14, 356, 'Postmere home caravan · salt brought in');
    label(c, 226, 508, 'Widow Sabel');
    label(c, 330, 558, 'Tomas the reed-man');
  }
  function cover(c) {
    sack(c, 878, 536, 132, 52, -2, TEAL, 51, true);
    sack(c, 882, 594, 124, 50, 2, RUST, 52, true);
    baoApron(c, 766, 490, 154, 142, 32631);
    label(c, 796, 604, 'Keeper Cuong');
  }
  function paint() {
    var scene = new URLSearchParams(location.search).get('scene');
    if (!scene) return;
    var cv = document.getElementById('game');
    if (!cv) return;
    var c = cv.getContext('2d');
    if (scene === 'climax') climax(c);
    else if (scene === 'gate') gate(c);
    else if (scene === 'trophy') trophy(c);
    else if (scene === 'cover') cover(c);
  }
  window.addEventListener('load', function () {
    var frame = 0;
    (function loop() {
      paint();
      frame += 1;
      if (frame < 900) requestAnimationFrame(loop);
    })();
  });
})();
