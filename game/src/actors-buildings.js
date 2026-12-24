/* THE SALT LEDGER v3 — buildings and people, drawn fresh.
   Light from the left: lit faces cream/gold, shade faces plum-brown,
   long shadows to the right. Scale = depth in the perspective. */
(function () {
  'use strict';
  var G = window.SL3;

  function shade(c, x, y, w, h) {
    var g = c.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, 'rgba(255,226,160,0.34)');
    g.addColorStop(0.55, 'rgba(255,226,160,0)');
    g.addColorStop(1, 'rgba(84,38,52,0.34)');
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }

  /* Bell tower: tapered, banded, arched bell opening, cone roof. */
  G.tower = function (c, x, base, h, roof, haze) {
    var w = h * 0.34;
    G.shadow(c, x - w * 0.4, base, h * 1.15, h * 0.10, 0.30);
    c.save();
    if (haze) c.globalAlpha = 0.72;
    /* body */
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#fff6dd'); g.addColorStop(0.55, '#f3ddba'); g.addColorStop(1, '#c99a7d');
    G.poly(c, [[x - w / 2, base], [x - w * 0.36, base - h * 0.78],
               [x + w * 0.36, base - h * 0.78], [x + w / 2, base]], g, 'rgba(90,50,40,0.55)', 1.6);
    /* bands */
    c.strokeStyle = 'rgba(176,84,58,0.8)';
    [0.24, 0.46, 0.66].forEach(function (t) {
      var y = base - h * t, ww = w * (1 - t * 0.28);
      c.lineWidth = Math.max(1.4, h * 0.022);
      c.beginPath(); c.moveTo(x - ww / 2, y); c.lineTo(x + ww / 2, y); c.stroke();
    });
    /* door + windows */
    c.fillStyle = '#4a2c22';
    G.rr(c, x - w * 0.13, base - h * 0.24, w * 0.26, h * 0.24, w * 0.12); c.fill();
    c.fillStyle = '#2c4a56';
    [[-0.16, 0.56], [0.10, 0.40]].forEach(function (p) {
      G.rr(c, x + p[0] * w, base - h * p[1], w * 0.15, h * 0.11, 3); c.fill();
    });
    /* bell arch */
    var ay = base - h * 0.78, aw = w * 0.62;
    c.fillStyle = '#fff1d2';
    G.rr(c, x - aw / 2, ay - h * 0.02, aw, h * 0.17, 4); c.fill();
    c.strokeStyle = 'rgba(90,50,40,0.6)'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#31424e';
    c.beginPath();
    c.moveTo(x - aw * 0.30, ay + h * 0.15);
    c.lineTo(x - aw * 0.30, ay + h * 0.05);
    c.quadraticCurveTo(x, ay - h * 0.045, x + aw * 0.30, ay + h * 0.05);
    c.lineTo(x + aw * 0.30, ay + h * 0.15); c.closePath(); c.fill();
    /* bell */
    c.fillStyle = G.GOLD;
    c.beginPath();
    c.moveTo(x - aw * 0.17, ay + h * 0.115);
    c.quadraticCurveTo(x - aw * 0.15, ay + h * 0.02, x, ay + h * 0.015);
    c.quadraticCurveTo(x + aw * 0.15, ay + h * 0.02, x + aw * 0.17, ay + h * 0.115);
    c.closePath(); c.fill();
    c.strokeStyle = '#9a6214'; c.lineWidth = 1.3; c.stroke();
    c.fillStyle = '#7a4c10';
    c.beginPath(); c.arc(x, ay + h * 0.13, Math.max(2, h * 0.018), 0, Math.PI * 2); c.fill();
    /* cone roof + finial flag */
    var ry = ay - h * 0.02;
    G.poly(c, [[x - aw * 0.66, ry], [x, ry - h * 0.30], [x + aw * 0.66, ry]],
           roof || '#b03a2e', 'rgba(80,30,26,0.7)', 1.6);
    G.poly(c, [[x, ry - h * 0.30], [x + aw * 0.66, ry], [x + aw * 0.1, ry]], 'rgba(70,24,34,0.38)');
    c.strokeStyle = '#5d3b26'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, ry - h * 0.30); c.lineTo(x, ry - h * 0.40); c.stroke();
    c.fillStyle = G.GOLD;
    c.beginPath();
    c.moveTo(x, ry - h * 0.40);
    c.quadraticCurveTo(x + h * 0.11, ry - h * 0.385, x + h * 0.17, ry - h * 0.355);
    c.quadraticCurveTo(x + h * 0.08, ry - h * 0.34, x, ry - h * 0.335);
    c.closePath(); c.fill();
    c.restore();
  };

  /* Chapel / house with steep roof, lit left wall, shadow right. */
  G.house = function (c, x, base, w, h, roof, wall, haze) {
    G.shadow(c, x - w * 0.35, base, w * 1.7, h * 0.14, 0.28);
    c.save();
    if (haze) c.globalAlpha = 0.78;
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, wall || '#fff3d8'); g.addColorStop(1, '#d8ab84');
    c.fillStyle = g;
    c.fillRect(x - w / 2, base - h * 0.62, w, h * 0.62);
    c.strokeStyle = 'rgba(90,50,40,0.55)'; c.lineWidth = 1.5;
    c.strokeRect(x - w / 2, base - h * 0.62, w, h * 0.62);
    /* roof */
    G.poly(c, [[x - w * 0.62, base - h * 0.62], [x, base - h], [x + w * 0.62, base - h * 0.62]],
           roof || '#a63d2c', 'rgba(80,30,26,0.7)', 1.6);
    G.poly(c, [[x, base - h], [x + w * 0.62, base - h * 0.62], [x + w * 0.08, base - h * 0.62]],
           'rgba(70,24,34,0.40)');
    /* roof tile strokes */
    c.strokeStyle = 'rgba(255,220,180,0.35)'; c.lineWidth = 1.2;
    for (var i = 1; i < 4; i++) {
      var t = i / 4;
      c.beginPath();
      c.moveTo(x - w * 0.62 + w * 0.62 * t, base - h * 0.62 - h * 0.38 * t);
      c.lineTo(x + w * 0.62 - w * 0.62 * t, base - h * 0.62 - h * 0.38 * t);
      c.stroke();
    }
    /* door, round window, side windows */
    c.fillStyle = '#4a2c22';
    G.rr(c, x - w * 0.11, base - h * 0.36, w * 0.22, h * 0.36, w * 0.1); c.fill();
    c.fillStyle = '#ffe9a8';
    c.beginPath(); c.arc(x, base - h * 0.74, w * 0.10, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#2c4a56';
    [-0.34, 0.24].forEach(function (dx) {
      G.rr(c, x + dx * w, base - h * 0.50, w * 0.16, h * 0.20, 3); c.fill();
      c.strokeStyle = 'rgba(255,240,210,0.8)'; c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(x + dx * w + w * 0.08, base - h * 0.50);
      c.lineTo(x + dx * w + w * 0.08, base - h * 0.30);
      c.stroke();
    });
    c.restore();
  };

  /* The Saltgate: great arch, twin towers, hanging toll bell, gauge. */
  G.gate = function (c, x, base, w, h) {
    G.shadow(c, x - w * 0.4, base, w * 1.15, h * 0.09, 0.30);
    var tw = w * 0.20;
    [-1, 1].forEach(function (s) {
      var tx = x + s * (w / 2 - tw / 2);
      var g = c.createLinearGradient(tx - tw / 2, 0, tx + tw / 2, 0);
      g.addColorStop(0, '#fff3d8'); g.addColorStop(1, '#caa07e');
      c.fillStyle = g;
      c.fillRect(tx - tw / 2, base - h, tw, h);
      c.strokeStyle = 'rgba(90,50,40,0.6)'; c.lineWidth = 1.8;
      c.strokeRect(tx - tw / 2, base - h, tw, h);
      G.poly(c, [[tx - tw * 0.68, base - h], [tx, base - h * 1.24], [tx + tw * 0.68, base - h]],
             '#14606b', 'rgba(20,50,56,0.7)', 1.8);
      c.fillStyle = '#2c4a56';
      G.rr(c, tx - tw * 0.16, base - h * 0.82, tw * 0.32, h * 0.16, 5); c.fill();
      G.rr(c, tx - tw * 0.16, base - h * 0.52, tw * 0.32, h * 0.16, 5); c.fill();
      c.fillStyle = G.GOLD;
      c.beginPath(); c.arc(tx, base - h * 1.27, 5, 0, Math.PI * 2); c.fill();
    });
    /* arch beam + opening */
    var ay = base - h * 0.86;
    c.fillStyle = '#f7e3bc';
    c.fillRect(x - w / 2, ay, w, h * 0.20);
    c.strokeStyle = 'rgba(90,50,40,0.65)'; c.lineWidth = 2;
    c.strokeRect(x - w / 2, ay, w, h * 0.20);
    c.fillStyle = '#14606b';
    c.fillRect(x - w / 2, ay, w, h * 0.055);
    /* arch curve cut: paint sky/ground through */
    c.save();
    c.beginPath();
    c.moveTo(x - w * 0.27, base);
    c.lineTo(x - w * 0.27, base - h * 0.42);
    c.quadraticCurveTo(x, base - h * 0.78, x + w * 0.27, base - h * 0.42);
    c.lineTo(x + w * 0.27, base); c.closePath();
    var ag = c.createLinearGradient(0, base - h * 0.78, 0, base);
    ag.addColorStop(0, '#7fb6c4'); ag.addColorStop(0.45, '#d9c49a'); ag.addColorStop(1, '#d98a63');
    c.fillStyle = ag; c.fill();
    c.clip();
    /* road through the arch, converging */
    G.ribbon(c, [x - 8, base], [x + 6, base - h * 0.3], [x + 14, base - h * 0.52],
             w * 0.34, 10, '#f6e3bc', 'rgba(122,72,52,0.6)');
    c.restore();
    c.strokeStyle = '#8a5a33'; c.lineWidth = 5;
    c.beginPath();
    c.moveTo(x - w * 0.27, base);
    c.lineTo(x - w * 0.27, base - h * 0.42);
    c.quadraticCurveTo(x, base - h * 0.78, x + w * 0.27, base - h * 0.42);
    c.lineTo(x + w * 0.27, base); c.stroke();
    /* toll bell hanging in the arch */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, ay + h * 0.20); c.lineTo(x, ay + h * 0.30); c.stroke();
    c.fillStyle = G.GOLD;
    c.beginPath();
    c.moveTo(x - 17, ay + h * 0.42);
    c.quadraticCurveTo(x - 14, ay + h * 0.30, x, ay + h * 0.29);
    c.quadraticCurveTo(x + 14, ay + h * 0.30, x + 17, ay + h * 0.42);
    c.closePath(); c.fill();
    c.strokeStyle = '#9a6214'; c.lineWidth = 1.6; c.stroke();
    /* bunting across the beam */
    var cols = ['#c8432b', '#f2b63c', '#17808c', '#e86a92'];
    for (var i = 0; i < 9; i++) {
      var bx = x - w * 0.42 + i * w * 0.105;
      var by = ay + h * 0.075 + Math.sin(i / 8 * Math.PI) * h * 0.035;
      c.fillStyle = cols[i % 4];
      G.poly(c, [[bx, by], [bx + w * 0.07, by], [bx + w * 0.035, by + h * 0.075]], cols[i % 4]);
    }
  };

  /* Reed boat with pole, letters dry under a reed hood. */
  G.boat = function (c, x, y, s, flip) {
    c.save(); c.translate(x, y); c.scale((flip ? -1 : 1) * s, s);
    G.shadow(c, -30, 16, 130, 14, 0.25);
    c.fillStyle = '#7a4c2a';
    c.beginPath();
    c.moveTo(-62, 0); c.quadraticCurveTo(0, 26, 66, -6);
    c.lineTo(52, 8); c.quadraticCurveTo(0, 34, -48, 12);
    c.closePath(); c.fill();
    c.strokeStyle = '#4a2c18'; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.55)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-56, 2); c.quadraticCurveTo(0, 24, 58, -3); c.stroke();
    /* reed hood + letters */
    c.fillStyle = '#a9a24b';
    c.beginPath();
    c.moveTo(-26, 2); c.quadraticCurveTo(2, -34, 30, 0); c.closePath(); c.fill();
    c.strokeStyle = '#6d7a33'; c.lineWidth = 1.6;
    for (var i = -2; i < 3; i++) {
      c.beginPath(); c.moveTo(i * 11, 0);
      c.quadraticCurveTo(i * 8, -20, 2 + i * 4, -30 + Math.abs(i) * 5); c.stroke();
    }
    c.fillStyle = '#fff8e8';
    c.save(); c.translate(40, -8); c.rotate(-0.18);
    c.fillRect(-13, -8, 26, 16);
    c.strokeStyle = '#b03a2e'; c.lineWidth = 1.6; c.strokeRect(-13, -8, 26, 16);
    c.beginPath(); c.moveTo(-13, -8); c.lineTo(0, 2); c.lineTo(13, -8); c.stroke();
    c.restore();
    c.restore();
  };
})();
