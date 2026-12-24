/* v3.7 mass: the salt caravan fills the empty brown left/mid ground —
   slim keepers (narrow shoulder/waist), salt carts, sack stacks and
   thousand-stroke salt-grass, all with long shadows to the right.
   Placed to never cover tags, panels, the melt trail or Mara. */
(function () {
  var G = window.SL3;
  var V = window.__v37 = window.__v37 || { houses: {}, grass: {}, bbox: {}, path: {}, hills: 3 };
  var COATS = ['#1f6f6b', '#a34a2e', '#5d3a6e', '#c07a24', '#2e5d8a', '#7a3b4f', '#3f7a3a'];

  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function shadow(c, x, y, len, wid) {
    c.save(); c.globalAlpha = 0.26; c.fillStyle = '#4a2f1c';
    c.beginPath(); c.ellipse(x + len / 2, y + 2, len / 2, wid, -0.06, 0, 6.283); c.fill();
    c.restore();
  }
  function sack(c, x, y, w, h, tone) {
    c.save();
    var sg = c.createLinearGradient(x - w/2, y - h/2, x + w/2, y + h/2); sg.addColorStop(0, tone || '#f4ead2'); sg.addColorStop(1, '#cbb488'); c.fillStyle = sg;
    c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(140,110,72,0.75)'; c.lineWidth = 1.4; c.stroke();
    c.strokeStyle = 'rgba(140,110,72,0.5)';
    c.beginPath(); c.moveTo(x - w * 0.32, y - h * 0.18);
    c.quadraticCurveTo(x, y + h * 0.05, x + w * 0.32, y - h * 0.18); c.stroke();
    c.fillStyle = 'rgba(120,90,55,0.35)';
    c.beginPath(); c.ellipse(x, y + h * 0.3, w * 0.42, h * 0.2, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#d9c69c';
    c.beginPath(); c.moveTo(x - w * 0.09, y - h * 0.42); c.lineTo(x, y - h * 0.62);
    c.lineTo(x + w * 0.09, y - h * 0.42); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(140,110,72,0.8)'; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(x - w * 0.13, y - h * 0.4); c.lineTo(x + w * 0.13, y - h * 0.4); c.stroke();
    c.fillStyle = 'rgba(255,255,250,0.55)';
    c.beginPath(); c.ellipse(x - w * 0.16, y - h * 0.2, w * 0.2, h * 0.16, -0.4, 0, 6.283); c.fill();
    c.restore();
  }
  function keeper(c, x, y, s, coat, pose) {
    /* slim body: narrow shoulders, pinched waist, flared coat skirt */
    shadow(c, x, y, 74 * s, 7 * s);
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
    var step = pose % 2 ? 7 : -7;
    c.strokeStyle = '#3a2c22'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-3, -34); c.lineTo(-3 + step, -2); c.stroke();
    c.beginPath(); c.moveTo(4, -34); c.lineTo(4 - step, -2); c.stroke();
    c.fillStyle = '#2c2018';
    c.fillRect(-7 + step, -5, 11, 5); c.fillRect(0 - step, -5, 11, 5);
    var gr = c.createLinearGradient(-13, -96, 13, -30);
    gr.addColorStop(0, coat); gr.addColorStop(1, '#22303a');
    c.fillStyle = gr;
    c.beginPath();
    c.moveTo(-10, -94);                       /* narrow shoulder */
    c.quadraticCurveTo(-7, -68, -6.5, -58);   /* pinched waist */
    c.quadraticCurveTo(-13, -40, -14, -30);   /* skirt flare */
    c.lineTo(14, -30);
    c.quadraticCurveTo(13, -40, 6.5, -58);
    c.quadraticCurveTo(7, -68, 10, -94);
    c.quadraticCurveTo(0, -100, -10, -94);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,240,200,0.28)';
    c.beginPath(); c.moveTo(-10, -94); c.quadraticCurveTo(-7, -68, -6.5, -58);
    c.quadraticCurveTo(-11, -42, -12, -30); c.lineTo(-6, -30);
    c.quadraticCurveTo(-5, -60, -4, -94); c.closePath(); c.fill();
    c.fillStyle = '#f2b63c'; c.fillRect(-7, -60, 14, 4.5);   /* belt */
    /* arms: hauling / staff / carrying */
    c.strokeStyle = coat; c.lineWidth = 6.5;
    if (pose % 3 === 0) {
      c.beginPath(); c.moveTo(-8, -90); c.lineTo(-24, -62); c.stroke();
      c.beginPath(); c.moveTo(8, -90); c.lineTo(22, -66); c.stroke();
    } else if (pose % 3 === 1) {
      c.beginPath(); c.moveTo(8, -90); c.lineTo(18, -58); c.stroke();
      c.strokeStyle = '#6d4f33'; c.lineWidth = 3.4;
      c.beginPath(); c.moveTo(19, -104); c.lineTo(21, -2); c.stroke();
      c.strokeStyle = coat; c.lineWidth = 6.5;
      c.beginPath(); c.moveTo(-8, -90); c.lineTo(-16, -64); c.stroke();
    } else {
      c.beginPath(); c.moveTo(-8, -90); c.lineTo(-15, -70); c.stroke();
      c.beginPath(); c.moveTo(8, -90); c.lineTo(15, -70); c.stroke();
      sack(c, 0, -66, 30, 24, '#f7efda');
    }
    /* head, scarf, wide salt hat */
    c.fillStyle = '#e8b48c'; c.beginPath(); c.arc(0, -106, 9.5, 0, 6.283); c.fill();
    c.fillStyle = '#a34a2e'; c.fillRect(-8, -99, 16, 6);
    c.fillStyle = '#e9d9ae';
    c.beginPath(); c.ellipse(0, -113, 17, 4.6, -0.05, 0, 6.283); c.fill();
    c.beginPath(); c.ellipse(0, -117, 9.5, 6.5, 0, Math.PI, 0); c.fill();
    c.strokeStyle = 'rgba(140,110,72,0.8)'; c.lineWidth = 1.4;
    c.beginPath(); c.ellipse(0, -113, 17, 4.6, -0.05, 0, 6.283); c.stroke();
    c.restore();
  }
  function cart(c, x, y, s, seed) {
    shadow(c, x, y, 150 * s, 10 * s);
    c.save(); c.translate(x, y); c.scale(s, s);
    var R = rng(seed);
    /* handles + bed with plank texture */
    c.strokeStyle = '#6d4f33'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-52, -42); c.lineTo(-86, -26); c.stroke();
    c.beginPath(); c.moveTo(52, -42); c.lineTo(84, -30); c.stroke();
    var gr = c.createLinearGradient(0, -62, 0, -34);
    gr.addColorStop(0, '#9a6c42'); gr.addColorStop(1, '#6d4a2c');
    c.fillStyle = gr; c.fillRect(-56, -62, 112, 28);
    c.strokeStyle = 'rgba(50,32,16,0.55)'; c.lineWidth = 1.6;
    for (var i = 1; i < 4; i++) { c.beginPath(); c.moveTo(-56, -62 + i * 7); c.lineTo(56, -62 + i * 7); c.stroke(); }
    for (var j = 0; j <= 6; j++) { c.beginPath(); c.moveTo(-56 + j * 18.6, -62); c.lineTo(-56 + j * 18.6, -34); c.stroke(); }
    c.fillStyle = 'rgba(255,240,200,0.35)'; c.fillRect(-56, -62, 112, 3.5);
    /* heaped salt sacks */
    var rows = [[-36, -70], [0, -74], [36, -70], [-18, -92], [18, -92], [0, -110]];
    rows.forEach(function (p, k) {
      sack(c, p[0] + (R() - 0.5) * 5, p[1], 40, 32, k % 2 ? '#efe2c4' : '#f7efda');
    });
    /* big spoked wheels */
    [-34, 34].forEach(function (wx) {
      c.strokeStyle = '#4a3421'; c.lineWidth = 5;
      c.beginPath(); c.arc(wx, -20, 20, 0, 6.283); c.stroke();
      c.lineWidth = 2.6;
      for (var sp = 0; sp < 6; sp++) {
        var a = sp * Math.PI / 3 + 0.4;
        c.beginPath(); c.moveTo(wx, -20);
        c.lineTo(wx + Math.cos(a) * 19, -20 + Math.sin(a) * 19); c.stroke();
      }
      c.fillStyle = '#f2b63c'; c.beginPath(); c.arc(wx, -20, 4.4, 0, 6.283); c.fill();
    });
    /* little route flag */
    c.strokeStyle = '#6d4f33'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(50, -62); c.lineTo(50, -104); c.stroke();
    c.fillStyle = '#c0392b';
    c.beginPath(); c.moveTo(50, -104); c.lineTo(72, -97); c.lineTo(50, -90); c.closePath(); c.fill();
    c.restore();
  }
  function sackStack(c, x, y, s) {
    shadow(c, x, y, 110 * s, 8 * s);
    sack(c, x - 30 * s, y - 14 * s, 52 * s, 34 * s);
    sack(c, x + 26 * s, y - 14 * s, 52 * s, 34 * s, '#efe2c4');
    sack(c, x - 2 * s, y - 42 * s, 50 * s, 33 * s);
    sack(c, x + 2 * s, y - 68 * s, 44 * s, 30 * s, '#f7efda');
  }

  function saltGrass(c, scene, zones, seed) {
    /* thousand-stroke salt-grass: every blade counted */
    var R = rng(seed), blades = 0;
    var cols = ['#4d8a4a', '#6fae56', '#2e7a6e', '#8fbf6a', '#c9b458', '#3f7a3a'];
    c.save(); c.lineCap = 'round';
    zones.forEach(function (z) {
      var tufts = Math.round(z[2] * z[3] / 980);
      for (var i = 0; i < tufts; i++) {
        var bx = z[0] + R() * z[2], by = z[1] + R() * z[3];
        var depth = 0.45 + (by - 260) / 420;         /* nearer = taller */
        var n = 9 + Math.floor(R() * 7);
        for (var b = 0; b < n; b++) {
          var lean = (R() - 0.38) * 22 * depth;
          var hgt = (13 + R() * 21) * depth;
          c.strokeStyle = cols[Math.floor(R() * cols.length)];
          c.globalAlpha = 0.55 + R() * 0.45;
          c.lineWidth = 1.3 + R() * 1.5;
          c.beginPath(); c.moveTo(bx + (R() - 0.5) * 9, by);
          c.quadraticCurveTo(bx + lean * 0.4, by - hgt * 0.62, bx + lean, by - hgt);
          c.stroke(); blades++;
        }
        if (R() < 0.3) {                              /* salt sparkle head */
          c.globalAlpha = 0.9; c.fillStyle = '#fff8e2';
          c.beginPath(); c.arc(bx + (R() - 0.5) * 14, by - 26 * depth, 1.7, 0, 6.283); c.fill();
        }
      }
    });
    c.restore();
    V.grass[scene] = (V.grass[scene] || 0) + blades;
    return blades;
  }
  function label(c, x, y, text) {
    c.save();
    c.font = '700 13px Georgia, serif';
    var w = c.measureText(text).width + 22;
    c.fillStyle = 'rgba(20,43,61,0.92)';
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, 24, 8); else c.rect(x, y, w, 24);
    c.fill();
    c.strokeStyle = 'rgba(242,182,60,0.85)'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#fff3d6'; c.textBaseline = 'middle';
    c.fillText(text, x + 11, y + 12.5);
    c.restore();
    return w;
  }
  function track(scene, x0, y0, x1, y1) {
    var b = V.bbox[scene] || (V.bbox[scene] = [1e9, 1e9, -1e9, -1e9]);
    b[0] = Math.min(b[0], x0); b[1] = Math.min(b[1], y0);
    b[2] = Math.max(b[2], x1); b[3] = Math.max(b[3], y1);
  }

  /* placements: [kind, x, y, scale] — tuned to the empty brown zones */
  var PLAN = {
    climax: {
      items: [
        ['cart', 478, 366, 0.6], ['keeper', 398, 356, 0.6], ['keeper', 578, 352, 0.56],
        ['stack', 645, 366, 0.6], ['keeper', 688, 432, 0.55],
        ['cart', 128, 548, 0.95], ['keeper', 52, 540, 0.92], ['keeper', 222, 532, 0.88],
        ['stack', 292, 556, 0.9], ['keeper', 282, 512, 0.62], ['cart', 196, 468, 0.72],
        ['keeper', 96, 462, 0.68], ['stack', 36, 486, 0.72]
      ],
      grass: [[0, 400, 330, 190], [400, 340, 290, 70]],
      label: [24, 356, 'Brinewick salt caravan · hauling out'],
      seed: 3701
    },
    gate: {
      items: [
        ['cart', 150, 452, 0.88], ['keeper', 58, 446, 0.86], ['keeper', 230, 442, 0.78],
        ['stack', 332, 488, 0.72], ['cart', 96, 372, 0.66], ['keeper', 196, 368, 0.64],
        ['keeper', 252, 350, 0.58], ['stack', 36, 396, 0.7], ['keeper', 348, 508, 0.6]
      ],
      grass: [[0, 330, 370, 150], [0, 562, 440, 68]],
      label: [24, 300, 'Saltgate queue · carts waiting on the tide'],
      seed: 3703
    },
    cover: {
      items: [
        ['keeper', 512, 306, 0.42], ['cart', 576, 310, 0.44], ['keeper', 648, 304, 0.4],
        ['stack', 700, 312, 0.46]
      ],
      grass: [[450, 282, 300, 42]],
      label: null, seed: 3705
    },
    trophy: {
      items: [
        ['cart', 132, 540, 0.92], ['keeper', 48, 532, 0.9], ['keeper', 232, 526, 0.86],
        ['stack', 300, 548, 0.88], ['keeper', 96, 452, 0.7], ['cart', 210, 458, 0.7],
        ['stack', 40, 478, 0.72], ['keeper', 318, 502, 0.62]
      ],
      grass: [[0, 415, 350, 172]],
      label: [24, 368, 'Postmere home caravan · salt brought in'],
      seed: 3707
    }
  };

  function drawMass(c, scene) {
    var plan = PLAN[scene]; if (!plan) return;
    V.bbox[scene] = [1e9, 1e9, -1e9, -1e9];
    /* ground hatching under the mass so the brown reads as worked salt */
    var R = rng(plan.seed + 99);
    c.save(); c.lineCap = 'round';
    plan.grass.forEach(function (z) {
      for (var i = 0; i < 130; i++) {
        var x = z[0] + R() * z[2], y = z[1] + R() * z[3];
        c.strokeStyle = R() < 0.5 ? 'rgba(255,240,205,0.20)' : 'rgba(110,72,40,0.20)';
        c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14 + R() * 22, y + (R() - 0.5) * 5); c.stroke();
      }
    });
    c.restore();
    saltGrass(c, scene, plan.grass, plan.seed);
    plan.grass.forEach(function (z) { track(scene, z[0], z[1], z[0] + z[2], z[1] + z[3]); });
    plan.items.forEach(function (it, i) {
      var kind = it[0], x = it[1], y = it[2], s = it[3];
      if (kind === 'keeper') { keeper(c, x, y, s, COATS[i % COATS.length], i); track(scene, x - 26 * s, y - 124 * s, x + 80 * s, y); }
      if (kind === 'cart') { cart(c, x, y, s, plan.seed + i * 17); track(scene, x - 92 * s, y - 132 * s, x + 150 * s, y); }
      if (kind === 'stack') { sackStack(c, x, y, s); track(scene, x - 60 * s, y - 86 * s, x + 110 * s, y); }
    });
    /* a second, nearer grass fringe in front of the caravan feet */
    saltGrass(c, scene, plan.grass.filter(function (z) { return z[1] + z[3] <= 602; }).map(function (z) {
      return [z[0], z[1] + z[3] - 22, z[2], 24];
    }), plan.seed + 7);
    if (plan.label) label(c, plan.label[0], plan.label[1], plan.label[2]);
  }

  var NAMES = { sceneCover: 'cover', sceneClimax: 'climax', sceneGate: 'gate', sceneTrophy: 'trophy' };
  Object.keys(NAMES).forEach(function (name) {
    var orig = G[name]; if (!orig) return;
    G[name] = function (c, state) {
      var scene = NAMES[name];
      G.__v37scene = scene;
      V.houses[scene] = 0; V.grass[scene] = 0;
      var r = orig(c, state);
      drawMass(c, scene);
      return r;
    };
  });
})();
