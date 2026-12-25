// THE SALT LEDGER v3.24 — salt sacks with real variation.
// Every sack differs: size (max/min >= 2x inside each cluster), tilt
// (-14..+14 deg, neighbours never share an angle), gathered mouth
// (knot left / centre / right), fold seams fanning from the neck,
// one light from the left (cream lit face, ochre/brown shade face),
// a soft ground shadow thrown to the right, a few slumped sacks and
// torn sacks leaking white salt. Red wax seals on <= 1/4 of sacks.
// No currency marks on any sack: salt itself is the money.
(function () {
  'use strict';
  var audit = window.__v324 = window.__v324 || { sacks: [], labels: [], folds: 0 };

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // One sack. (cx, base) = centre of its foot; w/h its size; rot in
  // degrees; knot = -1 left, 0 centre, 1 right gathered mouth.
  function sack(c, cx, base, w, h, rot, knot, opt) {
    opt = opt || {};
    var r = rng(opt.seed || 7);
    var slump = opt.slump || 0;              // 0 upright .. 1 collapsed
    var hh = h * (1 - slump * 0.34);
    var ww = w * (1 + slump * 0.16);
    audit.sacks.push({ w: Math.round(ww), h: Math.round(hh), rot: rot,
      seal: !!opt.seal, torn: !!opt.torn, scene: opt.scene || '' });

    // soft contact shadow, thrown right by the left-hand sun
    c.save();
    c.fillStyle = 'rgba(94,58,26,0.30)';
    c.beginPath();
    c.ellipse(cx + ww * 0.20, base + 3, ww * 0.58, Math.max(4, hh * 0.085), 0, 0, 7);
    c.fill();
    c.fillStyle = 'rgba(94,58,26,0.18)';
    c.beginPath();
    c.ellipse(cx + ww * 0.34, base + 6, ww * 0.62, Math.max(3, hh * 0.06), 0, 0, 7);
    c.fill();
    c.restore();

    c.save();
    c.translate(cx, base);
    c.rotate(rot * Math.PI / 180);
    var hw = ww / 2;
    var neckY = -hh * 0.86;
    var knotX = knot * ww * 0.20;
    var bellyY = -hh * (0.34 + slump * 0.10);

    // body: narrow gathered neck, wide low belly, flattened foot
    function bodyPath() {
      c.beginPath();
      c.moveTo(knotX - ww * 0.22, neckY);
      c.bezierCurveTo(-hw * 0.88, -hh * 0.82, -hw * 1.08, bellyY - hh * 0.08,
        -hw * 1.0, -hh * 0.16);
      c.quadraticCurveTo(-hw * 0.94, -hh * 0.02, -hw * 0.52, 0);
      c.lineTo(hw * 0.56, 0);
      c.quadraticCurveTo(hw * 0.98, -hh * 0.02, hw * 1.02, -hh * 0.18);
      c.bezierCurveTo(hw * 1.08, bellyY - hh * 0.04, hw * 0.86, -hh * 0.80,
        knotX + ww * 0.22, neckY);
      c.quadraticCurveTo(knotX, neckY - hh * 0.045, knotX - ww * 0.22, neckY);
      c.closePath();
    }
    var g = c.createLinearGradient(-hw, 0, hw, 0);
    if (opt.pale) {
      g.addColorStop(0, '#f4e8cb'); g.addColorStop(0.45, '#e7d6ae');
      g.addColorStop(0.78, '#cbb083'); g.addColorStop(1, '#a98a5c');
    } else {
      g.addColorStop(0, '#fbf0d4'); g.addColorStop(0.34, '#efdcb2');
      g.addColorStop(0.66, '#e0c086'); g.addColorStop(0.88, '#c08c4c');
      g.addColorStop(1, '#96683a');
    }
    bodyPath();
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(96,62,30,0.55)'; c.lineWidth = 1.6; c.stroke();

    c.save();
    bodyPath(); c.clip();
    // lit face streak on the left, shade pool low on the right
    var lg = c.createLinearGradient(-hw, 0, hw * 0.25, 0);
    lg.addColorStop(0, 'rgba(255,250,230,0.55)');
    lg.addColorStop(1, 'rgba(255,250,230,0)');
    c.fillStyle = lg; c.fillRect(-hw, -hh, ww * 0.62, hh);
    var sg = c.createRadialGradient(hw * 0.72, -hh * 0.18, 2, hw * 0.72, -hh * 0.18, ww * 0.75);
    sg.addColorStop(0, 'rgba(110,70,32,0.34)');
    sg.addColorStop(1, 'rgba(110,70,32,0)');
    c.fillStyle = sg; c.fillRect(-hw, -hh, ww, hh);
    // fold seams fanning from the gathered neck, each with a lit lip
    var folds = 3 + Math.floor(r() * 2);
    for (var i = 0; i < folds; i++) {
      var t = folds === 1 ? 0.5 : i / (folds - 1);
      var fx = -hw * 0.78 + t * ww * 0.78 + (r() - 0.5) * 5;
      var bow = (fx - knotX) * 0.16 + (r() - 0.5) * 6;
      c.strokeStyle = 'rgba(122,84,40,0.18)'; c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(knotX + (fx - knotX) * 0.18, neckY + 3);
      c.quadraticCurveTo(knotX + (fx - knotX) * 0.55 + bow, -hh * 0.48, fx, -hh * 0.06);
      c.stroke();
      c.strokeStyle = 'rgba(255,246,220,0.35)'; c.lineWidth = 1.0;
      c.beginPath();
      c.moveTo(knotX + (fx - knotX) * 0.18 - 2.4, neckY + 3);
      c.quadraticCurveTo(knotX + (fx - knotX) * 0.55 + bow - 2.4, -hh * 0.48, fx - 2.4, -hh * 0.06);
      c.stroke();
    }
    // horizontal cloth sag lines, uneven
    for (var s2 = 0; s2 < 1; s2++) {
      var sy = -hh * (0.30 + s2 * 0.24 + r() * 0.05);
      c.strokeStyle = 'rgba(122,84,40,0.17)'; c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-hw * 0.94, sy);
      c.quadraticCurveTo((r() - 0.5) * 10, sy + hh * 0.07, hw * 0.96, sy - hh * 0.02);
      c.stroke();
    }
    // hand-drawn grain: short uneven strokes, denser in shade
    c.lineWidth = 1;
    for (var k = 0; k < 30; k++) {
      var gx = -hw + r() * ww, gy = -r() * hh * 0.92;
      c.strokeStyle = gx > 0 ? 'rgba(110,72,34,0.20)' : 'rgba(255,250,232,0.35)';
      c.beginPath(); c.moveTo(gx, gy);
      c.lineTo(gx + 3 + r() * 6, gy + (r() - 0.5) * 2.4); c.stroke();
    }
    // stitched hem near the foot
    c.strokeStyle = 'rgba(96,62,30,0.35)'; c.lineWidth = 1.2;
    c.setLineDash([4, 3.4]);
    c.beginPath();
    c.moveTo(-hw * 0.88, -hh * 0.09);
    c.quadraticCurveTo(0, -hh * 0.045, hw * 0.9, -hh * 0.1);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    // gathered mouth: puckered cloth above the tie, knot bump offset
    var mg = c.createLinearGradient(knotX - ww * 0.16, 0, knotX + ww * 0.16, 0);
    mg.addColorStop(0, '#f7ead0'); mg.addColorStop(0.6, '#dec493');
    mg.addColorStop(1, '#a97e49');
    c.fillStyle = mg;
    c.beginPath();
    c.moveTo(knotX - ww * 0.23, neckY + 2);
    c.quadraticCurveTo(knotX - ww * 0.26, neckY - hh * 0.11, knotX - ww * 0.07, neckY - hh * 0.165);
    c.quadraticCurveTo(knotX + (knot === 0 ? 0 : knot * ww * 0.05), neckY - hh * 0.19,
      knotX + ww * 0.08, neckY - hh * 0.16);
    c.quadraticCurveTo(knotX + ww * 0.26, neckY - hh * 0.10, knotX + ww * 0.23, neckY + 2);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(96,62,30,0.5)'; c.lineWidth = 1.4; c.stroke();
    // pucker creases into the tie
    c.strokeStyle = 'rgba(122,84,40,0.45)'; c.lineWidth = 1.2;
    for (var p = -2; p <= 2; p++) {
      c.beginPath();
      c.moveTo(knotX + p * ww * 0.045, neckY - hh * 0.13);
      c.quadraticCurveTo(knotX + p * ww * 0.06, neckY - hh * 0.06,
        knotX + p * ww * 0.035, neckY + 1);
      c.stroke();
    }
    // rope tie: two wraps + knot lump + one loose end, side varies
    c.strokeStyle = '#7a5326'; c.lineWidth = Math.max(2, ww * 0.032);
    c.beginPath();
    c.moveTo(knotX - ww * 0.235, neckY + 1);
    c.quadraticCurveTo(knotX, neckY + hh * 0.035, knotX + ww * 0.235, neckY + 1);
    c.stroke();
    c.strokeStyle = '#96683a'; c.lineWidth = Math.max(1.4, ww * 0.02);
    c.beginPath();
    c.moveTo(knotX - ww * 0.15, neckY + hh * 0.045);
    c.quadraticCurveTo(knotX, neckY + hh * 0.075, knotX + ww * 0.15, neckY + hh * 0.045);
    c.stroke();
    var lumpX = knotX + (knot === 0 ? ww * 0.10 : knot * ww * 0.13);
    c.fillStyle = '#7a5326';
    c.beginPath();
    c.ellipse(lumpX, neckY + hh * 0.03, ww * 0.045, hh * 0.035, knot * 0.5, 0, 7);
    c.fill();
    c.strokeStyle = '#7a5326'; c.lineWidth = Math.max(1.4, ww * 0.018);
    c.beginPath();
    c.moveTo(lumpX, neckY + hh * 0.04);
    c.quadraticCurveTo(lumpX + (knot >= 0 ? ww * 0.10 : -ww * 0.10), neckY + hh * 0.13,
      lumpX + (knot >= 0 ? ww * 0.07 : -ww * 0.07), neckY + hh * 0.21);
    c.stroke();

    // red wax seal on a short cord — only a few sacks carry one
    if (opt.seal) {
      var sx = -hw * 0.34, sy2 = -hh * 0.52;
      c.strokeStyle = 'rgba(122,60,40,0.8)'; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(knotX - ww * 0.05, neckY + hh * 0.05);
      c.quadraticCurveTo(sx - 4, -hh * 0.68, sx, sy2 - hh * 0.07);
      c.stroke();
      var sr = Math.max(7, ww * 0.085);
      var rg = c.createRadialGradient(sx - sr * 0.35, sy2 - sr * 0.35, 1, sx, sy2, sr);
      rg.addColorStop(0, '#c94f3d'); rg.addColorStop(0.7, '#a83226');
      rg.addColorStop(1, '#7e2118');
      c.fillStyle = rg;
      c.beginPath();
      for (var a = 0; a <= 10; a++) {
        var ang = a / 10 * Math.PI * 2;
        var rad = sr * (0.9 + 0.14 * Math.sin(ang * 3 + (opt.seed || 0)));
        var px = sx + Math.cos(ang) * rad, py = sy2 + Math.sin(ang) * rad;
        if (a === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,220,200,0.65)'; c.lineWidth = 1.2;
      c.beginPath(); c.arc(sx, sy2, sr * 0.58, 0, 7); c.stroke();
      c.fillStyle = 'rgba(255,232,214,0.9)';
      c.font = 'bold ' + Math.round(sr * 0.95) + 'px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('S', sx, sy2 + 0.5);
    }

    // torn sack: dark slit, white salt streaming out, pile at the foot
    if (opt.torn) {
      var tx = hw * 0.30, ty = -hh * 0.40;
      c.fillStyle = '#4a3319';
      c.beginPath();
      c.moveTo(tx - ww * 0.10, ty);
      c.quadraticCurveTo(tx, ty - hh * 0.055, tx + ww * 0.11, ty + hh * 0.01);
      c.quadraticCurveTo(tx + ww * 0.02, ty + hh * 0.06, tx - ww * 0.07, ty + hh * 0.045);
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,252,244,0.35)';
      c.beginPath();
      c.moveTo(tx - ww * 0.04, ty + hh * 0.03);
      c.lineTo(tx + ww * 0.12, ty + hh * 0.03);
      c.lineTo(tx + ww * 0.34, -2);
      c.lineTo(tx + ww * 0.10, -2);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,252,244,0.55)';
      for (var st = 0; st < 3; st++) {
        c.lineWidth = 1.1 - st * 0.2;
        c.beginPath();
        c.moveTo(tx - ww * 0.05 + st * ww * 0.035, ty + hh * 0.03);
        c.quadraticCurveTo(tx + ww * 0.10 + st * 2, ty + hh * 0.22,
          tx + ww * 0.16 + st * ww * 0.045, -2);
        c.stroke();
      }
      c.fillStyle = 'rgba(255,252,244,0.96)';
      c.beginPath();
      c.moveTo(tx - ww * 0.02, 0);
      c.quadraticCurveTo(tx + ww * 0.20, -hh * 0.11, tx + ww * 0.44, 0);
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(214,196,160,0.8)';
      c.beginPath();
      c.ellipse(tx + ww * 0.30, -1.5, ww * 0.16, 2.4, 0, 0, 7);
      c.fill();
    }
    c.restore();
  }

  // a few reed blades in front of a sack foot, to restore depth layering
  function reedFoot(c, x0, x1, base, seed, n) {
    var r = rng(seed);
    for (var i = 0; i < n; i++) {
      var x = x0 + r() * (x1 - x0), hgt = 20 + r() * 30, lean = (r() - 0.35) * 12;
      c.strokeStyle = i % 3 ? 'rgba(84,110,52,0.85)' : 'rgba(122,140,64,0.85)';
      c.lineWidth = 2.1;
      c.beginPath(); c.moveTo(x, base);
      c.quadraticCurveTo(x + lean * 0.4, base - hgt * 0.6, x + lean, base - hgt);
      c.stroke();
      if (r() > 0.55) {
        c.fillStyle = 'rgba(122,84,40,0.9)';
        c.beginPath();
        c.ellipse(x + lean, base - hgt - 4, 2.6, 7, lean * 0.02, 0, 7);
        c.fill();
      }
    }
  }

  function climaxSacks(c) {
    // left caravan cart (bed top y=478): 7 sacks, 106 / 40 = 2.65x
    sack(c, 72, 478, 60, 54, -10, -1, { seed: 11, scene: 'climax' });
    sack(c, 140, 480, 106, 94, 5, 0, { seed: 12, seal: true, scene: 'climax' });
    sack(c, 222, 479, 72, 64, -13, 1, { seed: 13, torn: true, scene: 'climax' });
    sack(c, 272, 478, 40, 38, 11, -1, { seed: 14, scene: 'climax' });
    sack(c, 108, 424, 52, 46, 13, 1, { seed: 15, scene: 'climax' });
    sack(c, 182, 420, 84, 66, -6, -1, { seed: 16, scene: 'climax' });
    sack(c, 252, 428, 46, 40, 8, 0, { seed: 17, slump: 0.8, scene: 'climax' });
    // right cart (bed top y=414), kept clear of the boy and Mara: 96/36
    sack(c, 415, 410, 36, 34, -14, 1, { seed: 21, scene: 'climax' });
    sack(c, 438, 414, 72, 64, 9, -1, { seed: 22, seal: true, scene: 'climax' });
    sack(c, 500, 415, 52, 48, -12, 0, { seed: 23, slump: 0.55, scene: 'climax' });
    sack(c, 472, 362, 96, 78, -5, 1, { seed: 24, scene: 'climax' });
    sack(c, 528, 372, 40, 36, 12, -1, { seed: 25, scene: 'climax' });
    // foreground row at Mara's and Bao's feet: 104 / 44 = 2.36x
    sack(c, 530, 646, 84, 70, -7, 1, { seed: 31, scene: 'climax' });
    sack(c, 598, 648, 54, 48, 10, -1, { seed: 32, scene: 'climax' });
    sack(c, 660, 646, 104, 86, 4, 0, { seed: 33, torn: true, scene: 'climax' });
    sack(c, 728, 648, 44, 40, -12, 1, { seed: 34, slump: 0.7, scene: 'climax' });
    reedFoot(c, 486, 748, 650, 41, 10);
  }

  function trophySacks(c) {
    // home caravan cart (bed top y=474): 100 / 48 = 2.08x, one seal
    sack(c, 128, 474, 64, 56, 8, -1, { seed: 51, scene: 'trophy' });
    sack(c, 196, 476, 100, 88, -5, 0, { seed: 52, seal: true, scene: 'trophy' });
    sack(c, 262, 474, 54, 48, 12, 1, { seed: 53, scene: 'trophy' });
    sack(c, 162, 432, 48, 36, -13, 1, { seed: 54, scene: 'trophy' });
    sack(c, 230, 430, 76, 48, 6, -1, { seed: 55, torn: true, scene: 'trophy' });
    reedFoot(c, 92, 292, 492, 61, 22);
  }

  window.__v324paintSacks = function (scene, c) {
    if (scene === 'climax') climaxSacks(c);
    else if (scene === 'trophy') trophySacks(c);
  };
})();
