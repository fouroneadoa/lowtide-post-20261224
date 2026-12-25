/* THE SALT LEDGER v3.29 — repaint the flat sack mass in all four
   frames as deep perspective blocks, then redraw every label/tag
   that stood in the repainted zone on top of the mass, with at
   least 14px of padding. Panels, minimap, HUD and footer (with
   the scope-proof) are never touched: painting clips at x=944,
   left of every panel, and stops at the footer line y=646. */
(function () {
  'use strict';
  var G = window.SL3, D = window.__SL329;
  var INK = '#17303a';

  function label(c, x, y, name, km, size, minW) {
    c = window.__SL329Text || c;
    size = size || 16;
    c.font = '700 ' + size + 'px Georgia, serif';
    var w1 = c.measureText(name).width;
    c.font = '800 ' + size + 'px Georgia, serif';
    var w2 = km ? c.measureText(' ' + km).width : 0;
    var w = Math.max(w1 + w2 + 28, minW || 0), h = size + 20;
    c.save();
    c.shadowColor = 'rgba(255,244,214,0.95)'; c.shadowBlur = 4;
    rr(c, x - w / 2, y - h / 2, w, h, 8);
    c.fillStyle = 'rgba(18,42,56,0.95)'; c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = 'rgba(242,182,60,0.9)'; c.lineWidth = 1.5; c.stroke();
    c.textBaseline = 'middle'; c.textAlign = 'left';
    c.font = '700 ' + size + 'px Georgia, serif';
    c.fillStyle = '#fff8e8'; c.fillText(name, x - (w1 + w2) / 2, y + 1);
    if (km) {
      c.font = '800 ' + size + 'px Georgia, serif';
      c.fillStyle = G.GOLD; c.fillText(' ' + km, x - (w1 + w2) / 2 + w1, y + 1);
    }
    c.restore();
    return w;
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function txt(c, str, x, y, size, col, align, weight) {
    c = window.__SL329Text || c;
    c.save();
    c.font = (weight || 700) + ' ' + size + 'px Georgia, serif';
    c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'middle';
    c.fillText(str, x, y);
    c.restore();
  }
  /* Own route tag: earlier layers hook the shared tag/text helpers
     and repaint their mass when called, so this layer never calls
     them — it draws its tags itself, last, on top of the mass. */
  function routeTag(c, x, y, letter, price, sub, col, size) {
    c = window.__SL329Text || c;
    size = size || 21;
    c.font = '800 ' + size + 'px Georgia, serif';
    var w = c.measureText(letter + '  ' + price).width + 40;
    c.font = '700 ' + (size - 4) + 'px Georgia, serif';
    w = Math.max(w, c.measureText(sub).width + 32);
    var h = size + 32;
    c.save();
    c.shadowColor = 'rgba(255,244,214,0.98)'; c.shadowBlur = 5;
    rr(c, x - w / 2, y - h / 2, w, h, 9);
    c.fillStyle = col; c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = '#fff8e8'; c.lineWidth = 2.2; c.stroke();
    c.fillStyle = '#fff8e8';
    c.beginPath(); c.arc(x - w / 2 + 21, y - 9, 13, 0, Math.PI * 2); c.fill();
    txt(c, letter, x - w / 2 + 21, y - 8, 17, col, 'center', 800);
    txt(c, price, x - w / 2 + 42, y - 9, size, '#fff8e8', 'left', 800);
    txt(c, sub, x, y + size * 0.72, size - 4, '#ffe9b8', 'center', 700);
    c.restore();
  }
  function ribbon(c, p0, p1, p2, w0, w1, fill, edge) {
    var L = [], R = [], i, t, x, y, dx, dy, m, w;
    for (i = 0; i <= 24; i++) {
      t = i / 24;
      x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0];
      y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];
      dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
      dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
      m = Math.hypot(dx, dy) || 1;
      w = (w0 + (w1 - w0) * t) / 2;
      L.push([x - dy / m * w, y + dx / m * w]);
      R.push([x + dy / m * w, y - dx / m * w]);
    }
    D.poly(c, L.concat(R.reverse()), fill, edge, 2);
  }
  function clipWorld(c, right) {
    c.save(); c.beginPath(); c.rect(0, 46, right || 944, 600); c.clip();
  }
  /* Shade the right face of a house/tower already standing in the
     far layer, so old flat fronts join the one-sun system. */
  function faceShade(c, pts, alpha) {
    D.poly(c, pts, 'rgba(96,54,44,' + alpha + ')');
  }

  function paintCover(c) {
    clipWorld(c);
    faceShade(c, [[404, 252], [446, 288], [446, 342], [404, 342]], 0.26);
    faceShade(c, [[664, 178], [702, 222], [702, 326], [664, 326]], 0.20);
    faceShade(c, [[138, 300], [174, 330], [174, 374], [138, 374]], 0.24);
    D.groundPatch(c, [[452, 392], [600, 376], [780, 388], [944, 378],
                      [944, 646], [452, 646]], 329);
    /* mid layer: the salt store, three faces, behind the sacks */
    D.house3(c, 884, 478, 92, 78, '#14606b', '#fdf0d4');
    /* varied sack mass, right of the letter — one plaque only */
    D.sack(c, 668, 548, 104, 92, -0.05, 'tied', '#14606b', false, 11);
    D.sack(c, 862, 556, 118, 96, 0.06, 'stitched', null, false, 12);
    D.sack(c, 884, 644, 138, 116, -0.03, 'open', '#a63d2c', true, 13);
    D.sack(c, 618, 646, 196, 58, 0.01, 'step', null, false, 14);
    /* Keeper Bao stands clear of the letter, apron folded */
    D.keeper3(c, 762, 642, 0.94, '#31556e', '#f3e3bc', '#8a5a34', true);
    /* the letter, fully exposed — nobody over its words */
    D.letter3(c, 388, 438, 285, 178,
              ['LETTER', 'for Keeper Bao', 'via Bell Causeway',
               'letter 5 of 6 - dry'], '5');
    /* long shadow under Mara's cart, same sun */
    D.poly(c, [[150, 640], [448, 640], [560, 646], [250, 646]], 'rgba(74,44,52,0.30)');
    c.restore();
    label(c, 518, 420, 'Keeper An', '- ledger', 16, 210);
    label(c, 762, 396, 'Keeper Bao', '', 16, 170);
    label(c, 890, 402, 'Salt store', '', 14, 108);
    routeTag(c, 616, 338, 'A', '+120', '2.7 km - 14 min', '#b07a1e', 23);
    routeTag(c, 802, 330, 'B', '+150 -60', 'LETTER WET - 9 min', '#a63d2c', 23);
    routeTag(c, 88, 432, 'C', '+135', '3.1 km - 17 min', '#14606b', 21);
  };

  function paintClimax(c) {
    clipWorld(c);
    faceShade(c, [[664, 160], [706, 208], [706, 334], [664, 334]], 0.20);
    D.groundPatch(c, [[0, 372], [260, 356], [560, 368], [944, 360],
                      [944, 646], [0, 646]], 331,
                  ['#e8c491', '#dda26e', '#c47f52']);
    /* the mudcut and the channel keep their ribbons in the new ground */
    ribbon(c, [470, 646], [580, 520], [650, 392], 74, 18, '#5d3226', 'rgba(52,26,22,0.85)');
    ribbon(c, [470, 640], [576, 516], [648, 394], 42, 9, '#7d4630');
    ribbon(c, [120, 646], [250, 540], [400, 420], 46, 12, '#2a9db0', 'rgba(18,92,110,0.8)');
    /* caravan sacks: every one a different job, one plaque */
    D.sack(c, 196, 528, 108, 124, -0.07, 'tied', '#b07a1e', false, 21);
    D.sack(c, 368, 552, 178, 66, 0.02, 'step', null, false, 22);
    D.sack(c, 118, 644, 196, 152, 0.03, 'open', '#a63d2c', true, 23);
    D.sack(c, 306, 632, 152, 116, -0.08, 'stitched', '#14606b', false, 24);
    D.sack(c, 452, 644, 138, 104, 0.05, 'spilled', null, false, 25);
    D.sack(c, 636, 640, 128, 100, -0.04, 'stitched', null, false, 26);
    /* Petter hauls: a sack on his shoulder, rope to the spilled one */
    D.sack(c, 512, 500, 92, 74, -0.32, 'tied', null, false, 27);
    D.keeper3(c, 556, 634, 1.0, '#4a3a6e', null, '#5d4030', false);
    c.strokeStyle = '#6d4a30'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(512, 540); c.quadraticCurveTo(478, 580, 466, 606); c.stroke();
    /* Keeper Bao: folded apron, ties, pocket letter — no rectangle */
    D.keeper3(c, 806, 642, 0.97, '#31556e', '#f3e3bc', '#8a5a34', true);
    /* tide water creeping over the foreground sack feet */
    c.fillStyle = 'rgba(42,157,176,0.38)';
    c.beginPath(); c.moveTo(0, 646); c.lineTo(0, 624);
    for (var x = 0; x <= 700; x += 70) c.lineTo(x, 620 + Math.sin(x * 0.03) * 5);
    c.lineTo(700, 646); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,252,240,0.8)'; c.lineWidth = 2.6;
    c.beginPath();
    for (var x2 = 0; x2 <= 700; x2 += 70) {
      var yy = 620 + Math.sin(x2 * 0.03) * 5;
      x2 ? c.lineTo(x2, yy) : c.moveTo(x2, yy);
    }
    c.stroke();
    c.restore();
    label(c, 206, 342, 'Brinewick salt caravan', '- hauling out', 16, 384);
    label(c, 450, 336, 'Petter hauls salt', '', 16, 254);
    label(c, 752, 340, 'Keeper Ysolde', 'haul-out!', 16, 274);
    label(c, 806, 386, 'Keeper Bao hauls', '', 16, 214);
    routeTag(c, 802, 282, 'B', '+150 -60', 'LETTER WET - 9 min', '#a63d2c', 24);
  };

  function paintGate(c) {
    clipWorld(c);
    D.groundPatch(c, [[418, 372], [640, 356], [944, 366], [944, 646],
                      [418, 646]], 337);
    /* Sister Anselma's dress gains folds and a shaded right side */
    D.poly(c, [[398, 330], [472, 392], [458, 612], [404, 612]], 'rgba(52,26,66,0.30)');
    c.strokeStyle = 'rgba(40,20,56,0.45)'; c.lineWidth = 4;
    [424, 442].forEach(function (fx) {
      c.beginPath(); c.moveTo(fx, 400);
      c.quadraticCurveTo(fx - 8, 500, fx + 4, 606); c.stroke();
    });
    c.strokeStyle = 'rgba(255,240,220,0.35)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(414, 400);
    c.quadraticCurveTo(406, 500, 418, 606); c.stroke();
    /* gatekeeper hut as a three-face block behind the toll sacks */
    D.house3(c, 856, 466, 96, 82, '#a63d2c', '#fff3d8');
    D.sack(c, 848, 552, 108, 88, 0.07, 'stitched', '#14606b', false, 31);
    D.sack(c, 704, 572, 122, 96, -0.05, 'spilled', null, false, 32);
    D.sack(c, 796, 644, 152, 122, 0.02, 'open', '#b07a1e', true, 33);
    D.sack(c, 566, 646, 190, 56, -0.01, 'step', null, false, 34);
    /* the toll letter, fully exposed */
    D.letter3(c, 430, 400, 285, 180,
              ['LETTER', 'SALTGATE', 'for the keeper', 'paid 2 salt - dry'], '2');
    c.restore();
    label(c, 856, 330, 'Gatekeeper Hut', '0.4 km', 15, 196);
    routeTag(c, 736, 458, 'A', '+120', 'pay 2 salt', '#b07a1e', 21);
    routeTag(c, 500, 612, 'B', '+150 -60', 'slip the mudcut', '#a63d2c', 20);
    routeTag(c, 98, 428, 'C', '+135', 'reed boat under', '#14606b', 26);
    label(c, 222, 620, 'HER ROAD IS MINE TO PRICE', '', 15, 344);
  };

  function paintTrophy(c) {
    clipWorld(c, 872);
    /* roof planes of the Mere Keeper House: lit left, dark right */
    D.groundPatch(c, [[0, 396], [200, 382], [332, 430], [432, 472],
                      [432, 646], [0, 646]], 341);
    /* home caravan sacks, varied, one plaque */
    D.sack(c, 168, 524, 104, 126, 0.06, 'tied', '#14606b', false, 41);
    D.sack(c, 342, 560, 116, 92, -0.06, 'spilled', null, false, 42);
    D.sack(c, 108, 644, 178, 138, -0.02, 'open', '#a63d2c', true, 43);
    D.sack(c, 272, 634, 144, 112, 0.07, 'stitched', null, false, 44);
    D.sack(c, 64, 650, 196, 54, 0.01, 'step', null, false, 45);
    c.restore();
    label(c, 216, 374, 'Postmere home caravan', '- salt brought in', 16, 404);
    label(c, 302, 520, 'Widow Sabel', '', 16, 204);
    label(c, 398, 570, 'Tomas the reed-man', '', 16, 234);
    /* Compact final ledger: 352x392 = 14.97% of frame (was 16.5%).
       Background strips cover the old wider panel's edges. */
    c.fillStyle = '#e9cd9c'; c.fillRect(868, 238, 44, 408);
    c.fillStyle = '#ddb47e'; c.fillRect(868, 636, 404, 10);
    var px = 912, py = 246, pw = 352, ph = 392;
    rr(c, px, py, pw, ph, 14);
    c.fillStyle = 'rgba(253,246,224,0.98)'; c.fill();
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2.6; c.stroke();
    c.fillStyle = '#142b3d';
    rr(c, px, py, pw, 46, 14); c.fill();
    c.fillRect(px, py + 30, pw, 16);
    txt(c, 'THE SALT LEDGER - FINAL PAGE', px + 16, py + 24, 16.5, '#fff8e8', 'left', 800);
    var lines = [['5 sealed letters delivered dry', '5 x 150', '750'],
                 ['1 sealed letter delivered wet', '150 - 60', '90'],
                 ['14 landmarks sighted', '14 x 35', '490'],
                 ['11 parcels signed for', '11 x 40', '440'],
                 ['route bonuses banked', 'priced - chosen', '185'],
                 ['tide bonus, home early', '38 min spare', '120']];
    lines.forEach(function (l, i) {
      var ly = py + 72 + i * 27;
      if (i % 2 === 0) { c.fillStyle = 'rgba(242,182,60,0.16)'; c.fillRect(px + 8, ly - 12, pw - 16, 24); }
      txt(c, l[0], px + 16, ly, 14.5, INK, 'left', 700);
      txt(c, l[1], px + pw - 62, ly, 13, '#8a6a44', 'right', 700);
      txt(c, l[2], px + pw - 16, ly, 16, INK, 'right', 800);
    });
    var ty = py + 72 + 6 * 27 + 6;
    c.strokeStyle = '#7a4c2a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(px + 14, ty - 14); c.lineTo(px + pw - 14, ty - 14); c.stroke();
    txt(c, 'TOTAL', px + 16, ty + 8, 19, INK, 'left', 800);
    txt(c, '2075', px + pw - 16, ty + 8, 26, '#a63d2c', 'right', 800);
    txt(c, 'DECISIONS THAT MATTERED', px + 16, ty + 42, 14.5, '#14606b', 'left', 800);
    ['Bellmarsh Mudcut: 9 min saved, letter wet -60',
     'Reed Boat: -1 salt, +135, letter stayed dry',
     'Saltgate toll in stamina -14, kept 2 salt',
     'Causeway home at salt 1: she walked'].forEach(function (d, i) {
      txt(c, '- ' + d, px + 16, ty + 66 + i * 23, 13.5, '#4a3828', 'left', 700);
    });
  }
  /* Earlier layers paint their mass asynchronously after the scene
     returns, so this layer registers two frames late and repaints
     on top every frame. Screenshot scenes only (?scene=...); the
     playable game keeps its own loop untouched. */
  var scene = new URLSearchParams(location.search).get('scene');
  var painters = { cover: paintCover, climax: paintClimax,
                   gate: paintGate, trophy: paintTrophy };
  if (painters[scene]) {
    var ctx = document.getElementById('game').getContext('2d');
    /* Earlier layers repaint their mass whenever text is drawn on
       the main canvas, so all lettering is rendered to an offscreen
       canvas first, the mass painted second, and the lettering
       composited last with drawImage — no fillText after mass. */
    var off = document.createElement('canvas');
    off.width = 1280; off.height = 720;
    var tctx = off.getContext('2d');
    var noop = new Proxy({}, {
      get: function (o, k) {
        if (k === 'measureText') return function (str) { return { width: str.length * 9 }; };
        if (k === 'createLinearGradient' || k === 'createRadialGradient') {
          return function () { return { addColorStop: function () {} }; };
        }
        return function () {};
      },
      set: function () { return true; }
    });
    var paints = 0, painting = false;
    var overlay = document.createElement('canvas');
    overlay.width = 1280; overlay.height = 720;
    overlay.style.cssText = 'position:fixed;left:0;top:0;width:100vw;' +
      'height:100vh;pointer-events:none;z-index:9999;';
    document.body.appendChild(overlay);
    var octx = overlay.getContext('2d');
    var cache = document.createElement('canvas');
    cache.width = 1280; cache.height = 720;
    var cctx = cache.getContext('2d'), built = false;
    function paintAll() {
      if (painting) return;
      painting = true;
      if (!built) {
        built = true;
        tctx.clearRect(0, 0, 1280, 720);
        window.__SL329Text = tctx;
        painters[scene](noop);
        window.__SL329Text = noop;
        painters[scene](cctx);
        window.__SL329Text = null;
        cctx.drawImage(off, 0, 0);
      }
      octx.clearRect(0, 0, 1280, 720);
      octx.drawImage(cache, 0, 0);
      painting = false;
    }
    /* Earlier layers repaint their mass in their own animation /
       timer callbacks, always after a plain repaint. This script
       loads before play.js starts those loops, so wrap the three
       schedulers: after any earlier-layer callback runs, repaint
       this layer on top. Scene mode only. */
    ['requestAnimationFrame', 'setTimeout', 'setInterval', 'requestIdleCallback', 'queueMicrotask'].forEach(function (name) {
      var orig = window[name].bind(window);
      window[name] = function (cb, ms) {
        if (typeof cb !== 'function') return orig(cb, ms);
        return orig(function () {
          var r = cb.apply(null, arguments);
          paintAll();
          return r;
        }, ms);
      };
    });
    var audit = document.createElement('div');
    audit.id = 'v329-audit'; audit.style.display = 'none';
    document.body.appendChild(audit);
    window.addEventListener('error', function (e) { audit.textContent += 'ERR:' + e.message + ';'; });
    var origThen = Promise.prototype.then;
    Promise.prototype.then = function (onF, onR) {
      return origThen.call(this, function (v) {
        var r = onF ? onF(v) : v; paintAll(); return r;
      }, function (e) {
        var r = onR ? onR(e) : undefined; paintAll(); return r;
      });
    };
    window.addEventListener('load', paintAll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(paintAll);
    var frame = function () {
      paintAll();
      audit.textContent = 'paints=' + paints;
      if (++paints < 6) requestAnimationFrame(frame);
    };
    requestAnimationFrame(function () { requestAnimationFrame(frame); });
    [60, 180, 360, 600].forEach(function (ms) {
      setTimeout(frame, ms);
    });
  }
})();
