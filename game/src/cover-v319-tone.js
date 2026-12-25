/* v3.19 gate depth + one-world tone: Anselma's robe gains three-tone
   folds, a lit rim, grain and a cast shadow; the empty pale sky at the
   gate's top-left gains a named salt-flag line; every frame shares the
   same low left sun, warm salt and hand grain. Panel, price tags,
   headline and top bar are never painted over. */
(function () {
  var G = window.SL3;
  if (!G || !G.sceneGate) return;
  var prev = {
    cover: G.sceneCover, climax: G.sceneClimax,
    gate: G.sceneGate, trophy: G.sceneTrophy
  };
  var seed = 90210;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  function ell(c, x, y, rx, ry, fill) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  }
  function curve(c, pts, stroke, w) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i + 1 < pts.length; i += 2)
      c.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  function limb(c, pts, stroke, w) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.strokeStyle = stroke; c.lineWidth = w; c.lineJoin = 'round';
    c.lineCap = 'round'; c.stroke();
  }
  function poly(c, pts, fill) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function grainIn(c, x, y, w, h, n, alpha) {
    seed = 4242;
    for (var i = 0; i < n; i++) {
      c.fillStyle = rnd() > 0.5 ? 'rgba(255,244,214,' + alpha + ')'
                                : 'rgba(60,34,16,' + alpha + ')';
      c.fillRect(x + rnd() * w, y + rnd() * h, 1.6, 1.6);
    }
  }

  /* Fold bands clipped to the robe areas the letter and tag B do not
     cover: left fall, shoulders above the letter, right edge strip. */
  function robeFolds(c) {
    var zones = [
      [[394, 296], [456, 296], [450, 616], [376, 616]],
      [[384, 290], [632, 290], [634, 388], [382, 388]],
      [[638, 312], [652, 322], [656, 616], [642, 616]]
    ];
    for (var z = 0; z < zones.length; z++) {
      c.save();
      c.beginPath();
      c.moveTo(zones[z][0][0], zones[z][0][1]);
      for (var p = 1; p < 4; p++) c.lineTo(zones[z][p][0], zones[z][p][1]);
      c.closePath(); c.clip();
      for (var i = 0; i < 9; i++) {
        var fx = 378 + i * 34;
        curve(c, [[fx, 292], [fx - 8 + i * 2, 452], [fx - 14 + i * 3, 616]],
          i % 2 ? 'rgba(28,10,48,0.22)' : 'rgba(255,222,182,0.14)', 11);
      }
      var wash = c.createLinearGradient(362, 0, 668, 0);
      wash.addColorStop(0, 'rgba(255,196,120,0.15)');
      wash.addColorStop(0.45, 'rgba(255,196,120,0)');
      wash.addColorStop(1, 'rgba(24,8,44,0.18)');
      c.fillStyle = wash; c.fillRect(360, 286, 312, 334);
      grainIn(c, 364, 290, 300, 326, 420, 0.10);
      c.restore();
    }
    curve(c, [[374, 300], [366, 452], [364, 612]],
      'rgba(255,214,140,0.95)', 4.5);              /* lit left rim */
    curve(c, [[386, 306], [380, 452], [380, 606]],
      'rgba(255,240,205,0.45)', 3);
    curve(c, [[420, 330], [500, 372], [610, 398]],
      'rgba(255,226,170,0.55)', 5);                /* sash light */
    ell(c, 690, 638, 118, 11, 'rgba(70,38,16,0.18)');  /* cast shadow */
    ell(c, 640, 632, 76, 9, 'rgba(52,26,10,0.22)');
  }

  /* The salt-flag line: two poles, one sagging string of turmeric, teal
     and rose flags, hanging lanterns and morning birds, filling the
     gate's pale top-left sky with a named thing of this world. */
  function flagLine(c) {
    var sky = c.createRadialGradient(60, 60, 20, 60, 60, 460);
    sky.addColorStop(0, 'rgba(255,196,110,0.30)');
    sky.addColorStop(0.6, 'rgba(255,196,110,0.10)');
    sky.addColorStop(1, 'rgba(255,196,110,0)');
    c.fillStyle = sky; c.fillRect(0, 44, 470, 300);
    limb(c, [[40, 76], [40, 302]], '#6b4423', 7);
    limb(c, [[356, 140], [356, 290]], '#6b4423', 7);
    ell(c, 40, 306, 30, 9, 'rgba(252,240,210,0.8)');
    ell(c, 356, 294, 28, 8, 'rgba(252,240,210,0.8)');
    ell(c, 40, 72, 8, 10, '#d9a441');
    ell(c, 356, 136, 8, 10, '#d9a441');
    function sag(t) {
      var x = 40 + (356 - 40) * t;
      var y = 80 + (144 - 80) * t + Math.sin(t * Math.PI) * 34;
      return [x, y];
    }
    c.beginPath();
    for (var s = 0; s <= 24; s++) {
      var pt = sag(s / 24);
      if (s === 0) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]);
    }
    c.strokeStyle = 'rgba(74,46,24,0.85)'; c.lineWidth = 2.6; c.stroke();
    var cols = ['#e0a83c', '#1d8593', '#c94a5e', '#e0a83c', '#2e7d86', '#d95f43'];
    for (var i = 0; i < 11; i++) {
      var t = 0.045 + i * 0.091;
      var a = sag(t), b = sag(t + 0.052);
      var drop = 30 + (i % 3) * 5;
      poly(c, [a, b, [(a[0] + b[0]) / 2 + 3, Math.max(a[1], b[1]) + drop]],
        cols[i % cols.length]);
      poly(c, [a, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + drop * 0.55],
               [(a[0] + b[0]) / 2 + 3, Math.max(a[1], b[1]) + drop]],
        'rgba(255,240,205,0.35)');
    }
    var lamps = [0.18, 0.5, 0.82];
    for (var l = 0; l < lamps.length; l++) {
      var lp = sag(lamps[l]);
      limb(c, [lp, [lp[0], lp[1] + 20]], 'rgba(74,46,24,0.9)', 2.4);
      ell(c, lp[0], lp[1] + 32, 11, 14, '#f2c14e');
      ell(c, lp[0] - 4, lp[1] + 27, 6, 8, 'rgba(255,246,214,0.9)');
      c.beginPath(); c.ellipse(lp[0], lp[1] + 32, 11, 14, 0, 0, Math.PI * 2);
      c.strokeStyle = '#8a5a1e'; c.lineWidth = 2; c.stroke();
    }
    var birds = [[120, 66], [176, 54], [238, 72], [292, 58], [150, 96]];
    for (var bd = 0; bd < birds.length; bd++) {
      var bx = birds[bd][0], by = birds[bd][1];
      curve(c, [[bx - 13, by], [bx - 5, by - 7], [bx, by]], 'rgba(58,44,34,0.85)', 2.6);
      curve(c, [[bx, by], [bx + 5, by - 7], [bx + 13, by]], 'rgba(58,44,34,0.85)', 2.6);
    }
    c.font = 'bold 15px Georgia, serif';
    var label = 'salt-flag line';
    var w = c.measureText(label).width + 26;
    c.beginPath();
    if (c.roundRect) c.roundRect(52, 176, w, 27, 8); else c.rect(52, 176, w, 27);
    c.fillStyle = '#12303e'; c.fill();
    c.strokeStyle = '#d9a441'; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = '#f3e5c3'; c.textBaseline = 'middle';
    c.fillText(label, 65, 190);
  }

  /* One world, four frames: the same warm left sun and hand grain over
     the scene area only. Price tags, banners, panel, headline and top
     bar are cut out of the wash so every number stays untouched. */
  var KEEP_CLEAR = [
    [532, 308, 168, 78], [690, 300, 242, 86], [14, 396, 150, 72],
    [658, 236, 300, 92], [20, 228, 338, 92],
    [686, 436, 178, 98], [442, 532, 242, 92], [14, 396, 208, 92],
    [88, 258, 328, 92]
  ];
  function clearOf(x, y) {
    for (var i = 0; i < KEEP_CLEAR.length; i++) {
      var r = KEEP_CLEAR[i];
      if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3])
        return false;
    }
    return true;
  }
  function tone(c) {
    c.save();
    c.beginPath();
    c.rect(0, 46, 944, 598);
    for (var i = 0; i < KEEP_CLEAR.length; i++)
      c.rect(KEEP_CLEAR[i][0], KEEP_CLEAR[i][1], KEEP_CLEAR[i][2], KEEP_CLEAR[i][3]);
    c.clip('evenodd');
    var sun = c.createRadialGradient(30, 110, 30, 30, 110, 980);
    sun.addColorStop(0, 'rgba(255,198,112,0.14)');
    sun.addColorStop(0.55, 'rgba(255,198,112,0.07)');
    sun.addColorStop(1, 'rgba(255,198,112,0)');
    c.fillStyle = sun; c.fillRect(0, 46, 944, 598);
    var shade = c.createLinearGradient(620, 0, 944, 0);
    shade.addColorStop(0, 'rgba(38,64,84,0)');
    shade.addColorStop(0.62, 'rgba(38,64,84,0.05)');
    shade.addColorStop(1, 'rgba(38,64,84,0)');
    c.fillStyle = shade; c.fillRect(620, 46, 324, 598);
    var groundWarm = c.createRadialGradient(300, 650, 60, 300, 650, 760);
    groundWarm.addColorStop(0, 'rgba(255,176,92,0.14)');
    groundWarm.addColorStop(1, 'rgba(255,176,92,0)');
    c.fillStyle = groundWarm; c.fillRect(0, 430, 944, 214);
    seed = 319319;
    for (var g = 0; g < 900; g++) {
      var gx = rnd() * 944, gy = 46 + rnd() * 598;
      if (!clearOf(gx, gy)) continue;
      c.fillStyle = rnd() > 0.5 ? 'rgba(255,244,214,0.055)'
                                : 'rgba(60,34,16,0.055)';
      c.fillRect(gx, gy, 1.6, 1.6);
    }
    c.restore();
  }

  /* Soft contact shadows so climax and trophy figures sit in the same
     light instead of floating over the salt. */
  function contactShadows(c, scene) {
    if (scene === 'climax') {
      ell(c, 620, 638, 170, 15, 'rgba(70,38,16,0.22)');
      ell(c, 830, 636, 110, 13, 'rgba(70,38,16,0.22)');
      ell(c, 210, 612, 150, 14, 'rgba(70,38,16,0.18)');
    } else if (scene === 'trophy') {
      ell(c, 300, 622, 210, 15, 'rgba(70,38,16,0.20)');
      ell(c, 620, 560, 90, 11, 'rgba(70,38,16,0.20)');
      ell(c, 760, 620, 120, 12, 'rgba(70,38,16,0.16)');
    }
  }

  G.sceneCover = function (c, state) {
    var out = prev.cover(c, state); tone(c); return out;
  };
  G.sceneClimax = function (c) {
    var out = prev.climax(c);
    contactShadows(c, 'climax'); tone(c);
    return out;
  };
  G.sceneGate = function (c, state) {
    var out = prev.gate(c, state);
    robeFolds(c); flagLine(c); tone(c);
    return out;
  };
  G.sceneTrophy = function (c) {
    var out = prev.trophy(c);
    contactShadows(c, 'trophy'); tone(c);
    return out;
  };
  window.__v319 = {
    version: '3.19', anchorRound: 35119755,
    cover: window.__v319cover || null,
    gate: 'robe 3-tone folds + lit rim + grain + cast shadow; salt-flag line',
    tone: 'left warm sun + grain, tags/panel/headline cut out'
  };
})();
