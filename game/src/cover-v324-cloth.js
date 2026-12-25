// THE SALT LEDGER v3.24 — Keeper Bao's apron with deep cloth folds,
// and the climax name labels repainted last, solid and sharp, above
// every reed and grain overlay that used to blur them.
// Paint order inside this file is the point: sacks, then apron, then
// labels on the very top. Light stays from the left, as everywhere.
(function () {
  'use strict';
  var audit = window.__v324 = window.__v324 || { sacks: [], labels: [], folds: 0 };

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  // Bao's cream SALT apron. (x, y, w, h) = the visible apron body:
  // bib at the top, waist tie, pocket low, curved hem. Six deep
  // vertical folds bow with the round belly: a brown/ochre shadow
  // line with a cream lit lip on its left, the same left-hand light
  // as the salt sacks. Pocket, SALT lettering and (climax) the brass
  // key at his right hip are redrawn on top of the folds.
  function apron(c, x, y, w, h, withKey, straps) {
    var cx = x + w / 2;
    var waistY = y + h * 0.34;
    // soft shadow the apron throws to the right on the ground
    c.save();
    c.fillStyle = 'rgba(94,58,26,0.22)';
    c.beginPath();
    c.ellipse(cx + w * 0.22, y + h + 5, w * 0.58, 7, 0, 0, 7);
    c.fill();
    c.restore();

    // body silhouette: narrow bib, belly swell, curved hem
    function bodyPath() {
      c.beginPath();
      c.moveTo(x + w * 0.14, y);
      c.quadraticCurveTo(cx, y - h * 0.03, x + w * 0.86, y);
      c.bezierCurveTo(x + w * 0.99, y + h * 0.30, x + w * 1.0, y + h * 0.62,
        x + w * 0.97, y + h * 0.94);
      c.quadraticCurveTo(cx + w * 0.10, y + h * 1.03, cx, y + h * 0.99);
      c.quadraticCurveTo(cx - w * 0.12, y + h * 1.04, x + w * 0.03, y + h * 0.94);
      c.bezierCurveTo(x - w * 0.01, y + h * 0.62, x + w * 0.01, y + h * 0.30,
        x + w * 0.14, y);
      c.closePath();
    }
    var g = c.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#fdf6e0');
    g.addColorStop(0.32, '#f3e5c2');
    g.addColorStop(0.64, '#e0c491');
    g.addColorStop(0.88, '#c39a5e');
    g.addColorStop(1, '#a67c44');
    bodyPath();
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(96,62,30,0.6)'; c.lineWidth = 1.8; c.stroke();

    c.save();
    bodyPath(); c.clip();
    // six deep folds, bowing outward with the belly
    var foldT = [0.10, 0.27, 0.44, 0.61, 0.78, 0.92];
    audit.folds = foldT.length;
    foldT.forEach(function (t, i) {
      var fx = x + w * t;
      var bow = (t - 0.5) * w * 0.22;
      var depth = 0.20 + 0.11 * Math.sin(t * Math.PI); // deepest mid-belly
      // shadow trough of the fold
      c.strokeStyle = 'rgba(122,80,36,' + depth.toFixed(2) + ')';
      c.lineWidth = 3.9 - Math.abs(t - 0.5) * 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(fx + bow * 0.25, y + h * 0.10);
      c.bezierCurveTo(fx + bow, y + h * 0.38, fx + bow * 0.9, y + h * 0.66,
        fx + bow * 0.45, y + h * 0.97);
      c.stroke();
      // lit lip just left of the trough
      c.strokeStyle = 'rgba(255,252,238,0.55)';
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(fx + bow * 0.25 - 4.6, y + h * 0.10);
      c.bezierCurveTo(fx + bow - 4.6, y + h * 0.38, fx + bow * 0.9 - 4.6, y + h * 0.66,
        fx + bow * 0.45 - 4.6, y + h * 0.97);
      c.stroke();
      // a short crease branching off every other fold
      if (i % 2 === 0) {
        c.strokeStyle = 'rgba(122,80,36,0.28)'; c.lineWidth = 2;
        c.beginPath();
        c.moveTo(fx + bow * 0.8, y + h * 0.52);
        c.quadraticCurveTo(fx + bow * 0.8 + w * 0.07, y + h * 0.60,
          fx + bow * 0.7 + w * 0.11, y + h * 0.72);
        c.stroke();
      }
    });
    // shadow under the waist tie, and a hem shade band
    var wg = c.createLinearGradient(0, waistY, 0, waistY + h * 0.16);
    wg.addColorStop(0, 'rgba(110,70,32,0.30)');
    wg.addColorStop(1, 'rgba(110,70,32,0)');
    c.fillStyle = wg;
    c.fillRect(x - 4, waistY, w + 8, h * 0.16);
    var hg = c.createLinearGradient(0, y + h * 0.84, 0, y + h);
    hg.addColorStop(0, 'rgba(110,70,32,0)');
    hg.addColorStop(1, 'rgba(110,70,32,0.34)');
    c.fillStyle = hg;
    c.fillRect(x - 4, y + h * 0.84, w + 8, h * 0.18);
    // cloth grain, short uneven strokes
    var seed = 1234567;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    c.lineWidth = 1;
    for (var k = 0; k < 60; k++) {
      var gx = x + rnd() * w, gy = y + rnd() * h;
      c.strokeStyle = gx < cx ? 'rgba(255,252,240,0.4)' : 'rgba(122,84,40,0.22)';
      c.beginPath(); c.moveTo(gx, gy);
      c.lineTo(gx + 3 + rnd() * 5, gy + (rnd() - 0.5) * 2); c.stroke();
    }
    c.restore();

    // neck straps rising from the bib corners
    if (straps) {
    c.strokeStyle = '#c9a566'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x + w * 0.16, y + 2);
    c.quadraticCurveTo(x + w * 0.19, y - h * 0.07, x + w * 0.30, y - h * 0.10);
    c.stroke();
    c.beginPath();
    c.moveTo(x + w * 0.84, y + 2);
    c.quadraticCurveTo(x + w * 0.81, y - h * 0.07, x + w * 0.70, y - h * 0.10);
    c.stroke();
    }
    // waist tie: band, knot at the right, two hanging ends
    c.strokeStyle = '#a67c44'; c.lineWidth = 4.4;
    c.beginPath();
    c.moveTo(x + w * 0.02, waistY);
    c.quadraticCurveTo(cx, waistY + h * 0.045, x + w * 0.98, waistY);
    c.stroke();
    c.strokeStyle = 'rgba(255,246,220,0.7)'; c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(x + w * 0.02, waistY - 2.6);
    c.quadraticCurveTo(cx, waistY + h * 0.045 - 2.6, x + w * 0.98, waistY - 2.6);
    c.stroke();
    c.fillStyle = '#8a6535';
    c.beginPath();
    c.ellipse(x + w * 0.93, waistY + 2, 5.5, 4.4, 0.4, 0, 7);
    c.fill();
    c.strokeStyle = '#a67c44'; c.lineWidth = 3.4;
    c.beginPath();
    c.moveTo(x + w * 0.93, waistY + 4);
    c.quadraticCurveTo(x + w * 1.0, waistY + h * 0.14, x + w * 0.96, waistY + h * 0.24);
    c.stroke();

    // SALT lettering, crisp over the folds, on the bib
    c.fillStyle = '#6d4a22';
    c.font = 'bold ' + Math.round(w * 0.17) + 'px Georgia, "Times New Roman", serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('S A L T', cx, y + h * 0.185);

    // pocket with flap shadow and stitching, low centre
    var px = x + w * 0.21, py = y + h * 0.56, pw = w * 0.58, ph = h * 0.32;
    c.fillStyle = 'rgba(110,70,32,0.30)';
    rr(c, px + 3, py + 5, pw, ph, 6); c.fill();
    var pg = c.createLinearGradient(px, 0, px + pw, 0);
    pg.addColorStop(0, '#f8ecd0'); pg.addColorStop(0.6, '#e6cf9e');
    pg.addColorStop(1, '#bd945a');
    c.fillStyle = pg;
    rr(c, px, py, pw, ph, 6); c.fill();
    c.strokeStyle = 'rgba(96,62,30,0.65)'; c.lineWidth = 1.6;
    rr(c, px, py, pw, ph, 6); c.stroke();
    c.strokeStyle = 'rgba(122,84,40,0.55)'; c.lineWidth = 1.2;
    c.setLineDash([4, 3]);
    rr(c, px + 5, py + 5, pw - 10, ph - 10, 4); c.stroke();
    c.setLineDash([]);
    c.fillStyle = 'rgba(110,70,32,0.30)';
    c.fillRect(px + 2, py + 2, pw - 4, 5);
    // one fold shadow crossing the pocket, so it sits in the cloth
    c.strokeStyle = 'rgba(122,80,36,0.30)'; c.lineWidth = 3.6;
    c.beginPath();
    c.moveTo(px + pw * 0.38, py);
    c.quadraticCurveTo(px + pw * 0.44, py + ph * 0.5, px + pw * 0.40, py + ph);
    c.stroke();

    // brass key on a ring at the right hip (climax)
    if (withKey) {
      var kx = x + w * 1.04, ky = waistY + h * 0.10;
      c.strokeStyle = '#8a6535'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(kx, ky, 7.5, 0, 7); c.stroke();
      c.strokeStyle = '#c9973f'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(kx + 2, ky + 7);
      c.lineTo(kx + 2, ky + 30);
      c.stroke();
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(kx + 2, ky + 22); c.lineTo(kx + 10, ky + 22);
      c.moveTo(kx + 2, ky + 29); c.lineTo(kx + 9, ky + 29);
      c.stroke();
      c.strokeStyle = 'rgba(255,240,200,0.8)'; c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(kx + 0.6, ky + 8); c.lineTo(kx + 0.6, ky + 29);
      c.stroke();
    }
  }

  // One solid name label: opaque navy, gold rim, cream lettering,
  // >= 15px padding each side. Drawn after everything else, so no
  // reed, grain or wash can cross the words.
  function label(c, text, cx, topY, size, pad) {
    pad = pad || 15;
    c.font = 'bold ' + size + 'px Georgia, "Times New Roman", serif';
    var w = Math.ceil(c.measureText(text).width) + pad * 2;
    var h = 36, x = Math.round(cx - w / 2);
    c.save();
    c.fillStyle = 'rgba(60,40,20,0.35)';
    rr(c, x + 2, topY + 3, w, h, 9); c.fill();
    c.fillStyle = '#122a3c';
    rr(c, x, topY, w, h, 9); c.fill();
    c.strokeStyle = '#d9a441'; c.lineWidth = 1.6;
    rr(c, x, topY, w, h, 9); c.stroke();
    c.strokeStyle = 'rgba(255,243,214,0.28)'; c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x + 10, topY + 3.5); c.lineTo(x + w - 10, topY + 3.5);
    c.stroke();
    c.fillStyle = '#fff3d6';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, cx, topY + h / 2 + 1);
    c.restore();
    audit.labels.push({ text: text, x: x, y: topY, w: w, h: h, pad: pad });
    return { x: x, y: topY, w: w, h: h };
  }

  // Climax labels, repainted on the very top. The old Marsh Chapel
  // label sat half behind the LETTER WET sign; its visible remains
  // are patched back to sky first, and the sign's top rim redrawn.
  function climaxLabels(c) {
    var sky = c.createLinearGradient(0, 218, 0, 260);
    sky.addColorStop(0, '#f6e3b4');
    sky.addColorStop(0.55, '#e7e2c2');
    sky.addColorStop(1, '#d3e0d2');
    c.save();
    c.globalAlpha = 0.97;
    c.fillStyle = sky;
    rr(c, 390, 222, 94, 35, 8); c.fill();
    c.beginPath();
    c.ellipse(340, 237, 52, 13, -0.06, 0, 7); c.fill();
    c.globalAlpha = 0.35;
    c.fillStyle = '#fffaf0';
    c.beginPath();
    c.ellipse(438, 238, 44, 12, 0, 0, 7); c.fill();
    c.beginPath();
    c.ellipse(408, 230, 26, 9, 0, 0, 7); c.fill();
    c.restore();
    c.save();
    c.strokeStyle = '#9c3a2c'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(296, 243); c.lineTo(392, 236);
    c.stroke();
    c.restore();

    // patch the old, reed-blurred Bao label back to sandy ground
    var gnd = c.createLinearGradient(0, 348, 0, 398);
    gnd.addColorStop(0, '#e3c691');
    gnd.addColorStop(1, '#d3af72');
    c.save();
    c.fillStyle = gnd;
    rr(c, 786, 350, 158, 46, 8); c.fill();
    var seed2 = 987654;
    function rnd2() { seed2 = (seed2 * 1103515245 + 12345) & 0x7fffffff; return seed2 / 0x7fffffff; }
    for (var ri = 0; ri < 16; ri++) {
      var rx = 792 + rnd2() * 146, rh = 24 + rnd2() * 34;
      c.strokeStyle = ri % 3 ? 'rgba(96,122,58,0.55)' : 'rgba(140,150,80,0.55)';
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(rx, 397);
      c.quadraticCurveTo(rx + (rnd2() - 0.5) * 8, 397 - rh * 0.6, rx + (rnd2() - 0.5) * 12, 397 - rh);
      c.stroke();
    }
    c.restore();

    label(c, 'Marsh Chapel gone', 418, 196, 17);
    label(c, 'Brinewick salt caravan · hauling out', 182, 345, 17, 32);
    label(c, 'Petter hauls salt', 462, 316, 17);
    label(c, 'Keeper Ysolde haul-out!', 758, 326, 18);
    label(c, 'Keeper Bao hauls', 842, 376, 17);
  }

  function paint() {
    var scene = new URLSearchParams(location.search).get('scene');
    if (!scene) return; // live play keeps the base rendering untouched
    var cv = document.getElementById('game');
    if (!cv) return;
    var c = cv.getContext('2d');
    audit.sacks = []; audit.labels = [];
    if (window.__v324paintSacks) window.__v324paintSacks(scene, c);
    if (scene === 'climax') {
      apron(c, 732, 486, 116, 116, true, true);
      climaxLabels(c); // labels last: nothing may cross them
    } else if (scene === 'cover') {
      apron(c, 724, 492, 88, 108, false);
    }
  }

  var painted = false;
  function paintOnce() { if (!painted) { painted = true; paint(); } }
  window.addEventListener('load', function () {
    requestAnimationFrame(function () { requestAnimationFrame(paintOnce); });
  });
  ['keydown', 'click'].forEach(function (ev) {
    window.addEventListener(ev, function () { setTimeout(paint, 90); });
  });
})();
