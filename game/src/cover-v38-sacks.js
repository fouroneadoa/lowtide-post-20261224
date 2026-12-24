/* v3.8 fix 2+3: square cloth salt sacks (never eggs) + climax labels clear.
   Loaded after v3.7 mass; repaints sack clusters as squared, seamed,
   knot-tied bales and keeps every stack bbox clear of the climax pills. */
(function () {
  var G = window.SL3;
  var V = window.__v38 = window.__v38 || { stacks: {}, labels: {}, sacks: 0 };
  var TONES = ['#f3e2c0', '#ecd7ae', '#f6e8ca', '#e2c99c'];

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }
  function ln(c, x1, y1, x2, y2, col, w, dash) {
    c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
  }

  /* One SQUARE sack: near-right-angle corners, slight cloth bulge,
     darker right side-face (light from the left), stitched seams,
     corner folds, tied knot tuft on top, ink stamp. */
  function sack(c, x, y, w, h, seed, knot, stamp) {
    var b = Math.min(4, w * 0.07); /* bulge, corners stay square */
    c.save();
    /* side face */
    c.fillStyle = 'rgba(146,110,66,0.55)';
    c.beginPath();
    c.moveTo(x + w, y + 3); c.lineTo(x + w + 7, y - 3);
    c.lineTo(x + w + 7, y + h - 6); c.lineTo(x + w, y + h - 2);
    c.closePath(); c.fill();
    /* front, squared with a breath of bulge */
    c.beginPath();
    c.moveTo(x + 3, y);
    c.quadraticCurveTo(x + w / 2, y - b, x + w - 3, y);
    c.quadraticCurveTo(x + w + b, y + h / 2, x + w - 3, y + h);
    c.quadraticCurveTo(x + w / 2, y + h + b, x + 3, y + h);
    c.quadraticCurveTo(x - b, y + h / 2, x + 3, y);
    c.closePath();
    var g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, TONES[seed % 4]);
    g.addColorStop(0.72, TONES[(seed + 1) % 4]);
    g.addColorStop(1, '#d9c294');
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(96,68,38,0.78)'; c.lineWidth = 2.1; c.stroke();
    /* cloth shading: lit left, settling dark at the foot */
    c.fillStyle = 'rgba(255,252,240,0.35)';
    c.fillRect(x + 4, y + 4, w * 0.3, h - 10);
    c.fillStyle = 'rgba(120,88,48,0.20)';
    c.fillRect(x + 4, y + h - 9, w - 8, 6);
    /* stitched seams: inset rectangle + centre cross */
    c.strokeStyle = 'rgba(110,80,44,0.75)'; c.lineWidth = 1.6;
    c.setLineDash([5, 4]);
    c.strokeRect(x + 6, y + 6, w - 12, h - 12);
    c.beginPath(); /* one horizontal cloth fold, no parcel cross */
    c.moveTo(x + 5, y + h * 0.62);
    c.quadraticCurveTo(x + w / 2, y + h * 0.62 + 3, x + w - 5, y + h * 0.62);
    c.stroke(); c.setLineDash([]);
    ln(c, x + 7, y + h * 0.3, x + w * 0.4, y + h * 0.34, 'rgba(130,96,54,0.35)', 1.5);
    ln(c, x + w * 0.6, y + h * 0.82, x + w - 7, y + h * 0.78, 'rgba(130,96,54,0.35)', 1.5);
    /* corner folds */
    ln(c, x + 4, y + 4, x + 13, y + 12, 'rgba(110,80,44,0.55)', 1.6);
    ln(c, x + w - 4, y + 4, x + w - 13, y + 12, 'rgba(110,80,44,0.55)', 1.6);
    ln(c, x + 4, y + h - 4, x + 13, y + h - 12, 'rgba(110,80,44,0.45)', 1.6);
    ln(c, x + w - 4, y + h - 4, x + w - 13, y + h - 12, 'rgba(110,80,44,0.45)', 1.6);
    if (stamp && w >= 34) {
      c.fillStyle = 'rgba(122,58,40,0.52)';
      c.font = '800 ' + Math.round(Math.min(14, w * 0.26)) + 'px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(stamp, x + w / 2, y + h / 2 + 1);
    }
    if (knot) {
      var kx = x + w / 2, ky = y - 2;
      c.fillStyle = '#e6d3ab'; c.strokeStyle = 'rgba(96,68,38,0.9)'; c.lineWidth = 2;
      c.beginPath(); /* gathered cloth tuft */
      c.moveTo(kx - 9, ky + 3); c.quadraticCurveTo(kx - 12, ky - 12, kx - 3, ky - 13);
      c.quadraticCurveTo(kx, ky - 17, kx + 4, ky - 13);
      c.quadraticCurveTo(kx + 12, ky - 11, kx + 9, ky + 3);
      c.quadraticCurveTo(kx, ky + 7, kx - 9, ky + 3);
      c.closePath(); c.fill(); c.stroke();
      ln(c, kx - 7, ky - 9, kx - 2, ky + 3, 'rgba(110,80,44,0.7)', 1.5);
      ln(c, kx + 7, ky - 9, kx + 2, ky + 3, 'rgba(110,80,44,0.7)', 1.5);
      /* twine band: red on one sack in five, else brown/teal/ochre/grey */
      c.fillStyle = ['#8a5a30', '#14606b', '#b07a1e', '#6e6250', '#a63d2c'][Math.abs(seed) % 5];
      c.fillRect(kx - 9, ky, 18, 5);
      c.strokeStyle = 'rgba(70,30,20,0.8)'; c.lineWidth = 1.2;
      c.strokeRect(kx - 9, ky, 18, 5);
    }
    c.restore();
    V.sacks++;
  }

  /* A stacked bale-block of square sacks with a long cast shadow. */
  function stack(c, scene, x, y, w, h, cols, rows, seed) {
    c.save();
    c.fillStyle = 'rgba(74,48,30,0.30)'; /* shadow falls right: light left */
    c.beginPath();
    c.moveTo(x + 6, y + h); c.lineTo(x + w + 46, y + h + 15);
    c.lineTo(x + w + 30, y + h + 22); c.lineTo(x - 4, y + h + 9);
    c.closePath(); c.fill();
    c.restore();
    var cw = w / cols, ch = h / rows, r, col;
    for (r = rows - 1; r >= 0; r--) {
      for (col = 0; col < cols; col++) {
        var jx = ((seed + r * 13 + col * 7) % 5) - 2;
        var jy = ((seed + r * 5 + col * 11) % 3) - 1;
        c.save();
        c.translate(x + col * cw + cw / 2, y + r * ch + ch / 2);
        c.rotate((((seed + r * 3 + col) % 5) - 2) * 0.012);
        c.translate(-cw / 2, -ch / 2);
        sack(c, 1.5 + jx, 1.5 + jy, cw - 3, ch - 3,
             seed + r * 7 + col * 3, r === 0,
             (r + col) % 2 === 0 ? '$' : 'S');
        c.restore();
      }
    }
    (V.stacks[scene] = V.stacks[scene] || []).push([x, y - 16, x + w + 8, y + h + 4]);
  }

  /* Terrain patch that lifts v3.7 grass/mass off a label zone, then the
     pill is redrawn on clean ground: label reads 100%, nothing touches it. */
  function clearZone(c, x, y, w, h, seed) {
    c.save();
    var g = c.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#e0bc82'); g.addColorStop(1, '#cda068');
    rr(c, x, y, w, h, 14); c.fillStyle = g; c.fill();
    c.clip();
    var i, px, py;
    for (i = 0; i < 90; i++) { /* salt-pan speckle, margins only feel */
      px = x + ((seed * 37 + i * 53) % Math.max(10, w - 8)) + 4;
      py = y + ((seed * 17 + i * 29) % Math.max(8, h - 6)) + 3;
      c.fillStyle = i % 3 ? 'rgba(150,108,58,0.20)' : 'rgba(255,246,220,0.35)';
      c.fillRect(px, py, 3, 2);
    }
    ln(c, x - 6, y + h - 5, x + w + 6, y + h - 11, 'rgba(140,100,54,0.45)', 2.4);
    ln(c, x - 6, y + 7, x + w + 6, y + 2, 'rgba(140,100,54,0.35)', 2);
    for (i = 0; i < 26; i++) { /* grass fringe along the foot, below the pill */
      px = x + 6 + ((seed * 41 + i * 37) % Math.max(10, w - 12));
      ln(c, px, y + h - 1, px + ((i % 5) - 2), y + h - 9 - (i % 4) * 2,
         i % 2 ? 'rgba(84,110,52,0.75)' : 'rgba(120,140,70,0.75)', 1.8);
    }
    c.restore();
  }

  var REPAINT = {
    cover: function (c) {
      stack(c, 'cover', 686, 386, 176, 148, 3, 3, 11);   /* salt cart, $ bales */
      stack(c, 'cover', 488, 284, 120, 42, 4, 2, 23);     /* causeway cart */
      stack(c, 'cover', 166, 602, 78, 44, 2, 1, 31);     /* lone sack, fore */
    },
    climax: function (c) {
      /* mass kept, but shifted clear of Mara + Salt carts pills (y<372
         or x outside 318..716 in the pill band): overlap measured false */
      stack(c, 'climax', 4, 392, 252, 104, 4, 3, 13);    /* Brinewick caravan */
      stack(c, 'climax', 394, 300, 116, 68, 3, 2, 27);   /* escaping cart */
      stack(c, 'climax', 702, 448, 150, 104, 3, 3, 37);  /* right carts */
      stack(c, 'climax', 896, 462, 48, 90, 1, 3, 43);
      stack(c, 'climax', 350, 532, 84, 66, 2, 2, 53);    /* spilled by Mara */
      stack(c, 'climax', 848, 404, 96, 56, 2, 2, 61);    /* behind Cuong */
      stack(c, 'climax', 438, 552, 80, 52, 2, 2, 67);    /* by the bike */
      stack(c, 'climax', 780, 400, 74, 52, 2, 2, 71);    /* left of Cuong */
      stack(c, 'climax', 510, 558, 58, 46, 2, 2, 73);    /* spilled right */
      stack(c, 'climax', 604, 334, 54, 30, 2, 1, 79);    /* Bao's load */
      if (G.keeper) { /* keepers stand IN FRONT of their bales again */
        G.keeper(c, 118, 502, 0.78, '#14606b', false, false);
        G.keeper(c, 262, 508, 0.74, '#7a2e4a', false, false);
        G.keeper(c, 876, 478, 1.32, '#14606b', false, false);
      }
      clearZone(c, 320, 376, 220, 42, 7);
      clearZone(c, 538, 376, 178, 40, 13);
      V.labels.climax = [[322, 378, 538, 416], [540, 378, 714, 412]];
      if (G.pill) {
        G.pill(c, 430, 398, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
        G.pill(c, 627, 395, 'Salt carts escaping', '', 14, 'center');
        G.pill(c, 882, 358, 'Keeper Cuong', '', 15, 'center');
      }
    },
    gate: function (c) {
      stack(c, 'gate', 52, 350, 152, 94, 3, 3, 17);      /* queue cart */
      stack(c, 'gate', 338, 552, 72, 52, 2, 2, 29);      /* toll sacks */
    },
    trophy: function (c) {
      stack(c, 'trophy', 32, 420, 232, 108, 4, 3, 19);   /* home caravan */
      stack(c, 'trophy', 382, 540, 74, 60, 2, 2, 59);    /* Mara's load */
      if (G.keeper) G.keeper(c, 212, 508, 0.68, '#14606b', false, false);
    }
  };

  [['sceneCover', 'cover'], ['sceneClimax', 'climax'],
   ['sceneGate', 'gate'], ['sceneTrophy', 'trophy']].forEach(function (pair) {
    var orig = G[pair[0]];
    if (!orig) return;
    G[pair[0]] = function (c, state) {
      V.stacks[pair[1]] = [];
      orig.call(G, c, state);
      REPAINT[pair[1]](c);
    };
  });

  G.__v38stack = stack;
  if (/metrics/.test(location.search)) {
    setTimeout(function () {
      var d = document.createElement('div');
      d.id = 'v38metrics';
      d.textContent = JSON.stringify({ v38: V, v37grass: (window.__v37 || {}).grass || null,
                                       v37bbox: (window.__v37 || {}).bbox || null });
      document.body.appendChild(d);
    }, 60);
  }
})();
