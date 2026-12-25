/* v3.35 cover overlay: faceted salt piles in the foreground, a diagonal
   Bell Causeway converging to the bell tower between the two figures,
   and Keeper Bao redrawn in profile (one eye) receiving the letter.
   Loaded after the v3.34 scenes; wraps sceneCover only. All grain is
   seeded so repeated renders are byte-identical. Light comes from the
   left in every element below; shadows fall to the right. */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G || !G.sceneCover) return;
  var prevCover = G.sceneCover;

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function poly(c, pts, fill) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  }
  function line(c, x1, y1, x2, y2, col, w) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  function ell(c, x, y, rx, ry, rot, fill) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  }
  function rr(c, x, y, w, h, r, fill) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function grain(c, seed, x, y, w, h, n, cols, rMax) {
    var rnd = rng(seed);
    for (var i = 0; i < n; i++) {
      var gx = x + rnd() * w, gy = y + rnd() * h;
      c.globalAlpha = 0.10 + rnd() * 0.22;
      ell(c, gx, gy, 0.8 + rnd() * rMax, 0.6 + rnd() * rMax * 0.7,
          rnd() * 3, cols[Math.floor(rnd() * cols.length)]);
    }
    c.globalAlpha = 1;
  }

  /* ---- diagonal causeway: foreground (340..700 @ y652) converging to
         the tower base (640..688 @ y388). Centreline runs 301px. ---- */
  function causeway(c) {
    // cast shadow on the salt to the right of the embankment
    poly(c, [[700, 652], [742, 652], [700, 392], [688, 388]],
         'rgba(120,84,50,0.35)');
    // embankment side face (left, in shade)
    poly(c, [[340, 652], [372, 652], [652, 388], [640, 388]], '#8a5a34');
    // road surface: warm packed salt-earth, lighter toward the light
    var g = c.createLinearGradient(340, 652, 700, 388);
    g.addColorStop(0, '#c98d54'); g.addColorStop(0.55, '#bd7f47');
    g.addColorStop(1, '#a96f3c');
    poly(c, [[372, 652], [700, 652], [688, 388], [652, 388]], g);
    // sunlit centre band
    poly(c, [[452, 652], [612, 652], [678, 388], [662, 388]],
         'rgba(240,205,150,0.45)');
    // wheel ruts converging with the road
    line(c, 452, 652, 660, 392, 'rgba(105,64,32,0.55)', 7);
    line(c, 612, 652, 680, 392, 'rgba(105,64,32,0.55)', 7);
    line(c, 452, 652, 660, 392, 'rgba(250,225,175,0.35)', 2);
    line(c, 612, 652, 680, 392, 'rgba(250,225,175,0.35)', 2);
    // pale salt crust creeping in from both verges
    poly(c, [[372, 652], [420, 652], [656, 388], [652, 388]],
         'rgba(255,248,232,0.55)');
    poly(c, [[700, 652], [664, 652], [684, 388], [688, 388]],
         'rgba(255,248,232,0.40)');
    // melting: brine puddles + cracks on the foreground stretch
    ell(c, 520, 618, 62, 13, -0.06, 'rgba(190,224,228,0.85)');
    ell(c, 505, 614, 34, 7, -0.06, 'rgba(240,252,252,0.9)');
    ell(c, 600, 556, 34, 8, -0.05, 'rgba(190,224,228,0.8)');
    ell(c, 588, 553, 18, 4, -0.05, 'rgba(240,252,252,0.9)');
    ell(c, 632, 486, 17, 4.5, -0.04, 'rgba(195,226,230,0.75)');
    line(c, 430, 640, 492, 606, 'rgba(90,54,26,0.6)', 2.5);
    line(c, 492, 606, 478, 584, 'rgba(90,54,26,0.5)', 2);
    line(c, 640, 628, 596, 592, 'rgba(90,54,26,0.55)', 2.5);
    // edge posts diminishing toward the tower, one red flag
    var posts = [[386, 640, 46], [468, 566, 36], [540, 504, 27],
                 [596, 456, 20], [634, 420, 14]];
    posts.forEach(function (p, i) {
      line(c, p[0], p[1], p[0] - 3, p[1] - p[2], '#6d4423', Math.max(3, p[2] / 7));
      ell(c, p[0] - 3, p[1] - p[2], Math.max(2.5, p[2] / 9),
          Math.max(2.5, p[2] / 9), 0, '#f3e3c2');
      if (i === 1) poly(c, [[p[0] - 3, p[1] - p[2]], [p[0] + 26, p[1] - p[2] + 7],
                            [p[0] - 3, p[1] - p[2] + 15]], '#c23b2a');
    });
    var rposts = [[688, 636, 42], [686, 556, 31], [685, 490, 23],
                  [684, 440, 16]];
    rposts.forEach(function (p) {
      line(c, p[0], p[1], p[0] + 3, p[1] - p[2], '#6d4423', Math.max(3, p[2] / 7));
      ell(c, p[0] + 3, p[1] - p[2], Math.max(2.5, p[2] / 9),
          Math.max(2.5, p[2] / 9), 0, '#f3e3c2');
    });
    line(c, 372, 652, 652, 388, 'rgba(90,54,26,0.65)', 3.5);
    line(c, 700, 652, 688, 388, 'rgba(90,54,26,0.6)', 3.5);
    line(c, 420, 600, 696, 600, 'rgba(105,64,32,0.35)', 3);
    line(c, 478, 540, 694, 540, 'rgba(105,64,32,0.3)', 2.5);
    line(c, 534, 484, 692, 484, 'rgba(105,64,32,0.28)', 2);
    grain(c, 33501, 380, 400, 310, 245, 260,
          ['#8a5a34', '#e8c491', '#fff4dc'], 2.2);
  }

  /* ---- faceted salt pile: flat light/shade faces, hand grain ---- */
  function saltPile(c, apexX, apexY, baseL, baseR, baseY, seed) {
    // shadow thrown right, same light as the road
    ell(c, (baseL + baseR) / 2 + 26, baseY - 4, (baseR - baseL) / 2,
        13, 0, 'rgba(120,84,50,0.35)');
    var midL = baseL + (baseR - baseL) * 0.34;
    var midR = baseL + (baseR - baseL) * 0.68;
    // left face catches the morning light, right face in shade
    poly(c, [[apexX, apexY], [baseL, baseY], [midL, baseY]], '#fffaf0');
    poly(c, [[apexX, apexY], [midL, baseY], [midR, baseY]], '#f6ead2');
    poly(c, [[apexX, apexY], [midR, baseY], [baseR, baseY]], '#e2cfa9');
    // secondary facet notches so it reads cut, not conical-smooth
    poly(c, [[apexX, apexY], [baseL + (apexX - baseL) * 0.45,
             apexY + (baseY - apexY) * 0.55], [midL, baseY]], '#fdf3de');
    poly(c, [[apexX, apexY], [midR, baseY],
             [apexX + (baseR - apexX) * 0.5,
              apexY + (baseY - apexY) * 0.5]], '#d8c096');
    // facet edges
    line(c, apexX, apexY, midL, baseY, 'rgba(160,128,84,0.65)', 2);
    line(c, apexX, apexY, midR, baseY, 'rgba(160,128,84,0.65)', 2);
    line(c, apexX, apexY, baseL, baseY, 'rgba(160,128,84,0.5)', 2);
    line(c, apexX, apexY, baseR, baseY, 'rgba(140,110,70,0.55)', 2);
    // spilled salt at the foot + sparkle grain, clipped to the pile
    c.save();
    c.beginPath();
    c.moveTo(apexX, apexY); c.lineTo(baseR, baseY); c.lineTo(baseL, baseY);
    c.closePath(); c.clip();
    grain(c, seed, baseL, apexY, baseR - baseL, baseY - apexY, 340,
          ['#ffffff', '#e8d9ba', '#c9ae7e'], 2.4);
    var rnd = rng(seed + 7);
    for (var i = 0; i < 12; i++) {
      var sx = baseL + rnd() * (baseR - baseL);
      var sy = apexY + rnd() * (baseY - apexY);
      line(c, sx - 3, sy, sx + 3, sy, 'rgba(255,255,255,0.8)', 1.4);
      line(c, sx, sy - 3, sx, sy + 3, 'rgba(255,255,255,0.8)', 1.4);
    }
    c.restore();
    ell(c, baseL + 14, baseY - 2, 30, 6, 0, 'rgba(255,250,238,0.9)');
    ell(c, baseR - 10, baseY - 2, 26, 5, 0, 'rgba(246,234,210,0.9)');
  }

  /* ---- repaint the strip behind the old frontal hat/face so the
         profile head sits in the same village, not on a blank ---- */
  function backdropPatch(c) {
    // ground strip where the old face's right edge used to be
    var g2 = c.createLinearGradient(0, 330, 0, 470);
    g2.addColorStop(0, '#dec08e'); g2.addColorStop(1, '#cfa96e');
    c.fillStyle = g2; c.fillRect(866, 330, 50, 140);
    poly(c, [[866, 374], [916, 348], [916, 374]], '#a8502f');
    c.fillStyle = '#e6d2a8'; c.fillRect(874, 374, 36, 32);
    grain(c, 33543, 866, 330, 50, 140, 90, ['#b98f56', '#f4e2ba'], 1.8);
  }

  /* ---- Keeper Bao in profile, facing left toward Mara and the letter.
         Face forehead (y308) to chin (y436) = 128px, exactly one eye. ---- */
  function keeperProfile(c) {
    // torso: profile chest, coat lit from the left
    var g = c.createLinearGradient(720, 440, 990, 652);
    g.addColorStop(0, '#3d6396'); g.addColorStop(0.5, '#2f4f7d');
    g.addColorStop(1, '#243f66');
    c.beginPath();
    c.moveTo(748, 462);
    c.quadraticCurveTo(726, 540, 734, 652);
    c.lineTo(992, 652);
    c.quadraticCurveTo(986, 520, 946, 466);
    c.quadraticCurveTo(880, 432, 806, 440);
    c.quadraticCurveTo(768, 444, 748, 462);
    c.closePath(); c.fillStyle = g; c.fill();
    // coat folds + buttons + sash
    line(c, 800, 486, 792, 640, 'rgba(18,34,58,0.55)', 3);
    line(c, 884, 478, 896, 640, 'rgba(18,34,58,0.45)', 3);
    line(c, 758, 500, 748, 620, 'rgba(150,185,225,0.5)', 3);
    [512, 556, 600].forEach(function (y) {
      ell(c, 822, y, 6, 6, 0, '#e8c877');
      ell(c, 820, y - 2, 2.2, 2.2, 0, '#fff2cf');
    });
    poly(c, [[734, 606], [990, 586], [992, 618], [736, 640]], '#7a3b2a');
    grain(c, 33511, 735, 445, 250, 200, 150,
          ['#1d3557', '#4a74a8'], 2);
    // neck + collar
    poly(c, [[792, 424], [848, 424], [856, 478], [798, 478]], '#d99a6c');
    poly(c, [[776, 452], [830, 486], [884, 450], [868, 430],
             [826, 458], [792, 432]], '#f0e2c4');
    // head silhouette: brow, nose, lips, chin, jaw — one profile line
    var skin = c.createLinearGradient(720, 300, 880, 450);
    skin.addColorStop(0, '#f0bc8e'); skin.addColorStop(0.6, '#e2a878');
    skin.addColorStop(1, '#c98a5c');
    c.beginPath();
    c.moveTo(772, 306);                       // forehead top
    c.quadraticCurveTo(750, 326, 746, 346);   // brow
    c.quadraticCurveTo(743, 358, 740, 364);   // nose bridge
    c.quadraticCurveTo(716, 388, 714, 394);                       // nose tip
    c.quadraticCurveTo(712, 402, 730, 402);   // under nose
    c.quadraticCurveTo(740, 404, 738, 410);   // upper lip
    c.quadraticCurveTo(746, 414, 740, 420);   // mouth / lower lip
    c.quadraticCurveTo(736, 432, 746, 438);   // chin
    c.quadraticCurveTo(782, 456, 816, 448);   // jaw
    c.quadraticCurveTo(858, 438, 870, 398);   // back jaw
    c.quadraticCurveTo(878, 344, 852, 312);   // back of skull
    c.quadraticCurveTo(816, 292, 772, 306);   // crown
    c.closePath(); c.fillStyle = skin; c.fill();
    // cheek shade + nose shadow (light from left)
    ell(c, 796, 398, 30, 22, 0.3, 'rgba(190,120,72,0.35)');
    line(c, 742, 366, 724, 390, 'rgba(255,226,190,0.8)', 3);
    // grey-streaked hair over crown and back, hairline clear of the face
    c.beginPath();
    c.moveTo(772, 306);
    c.quadraticCurveTo(816, 290, 852, 312);
    c.quadraticCurveTo(880, 346, 872, 402);
    c.quadraticCurveTo(866, 438, 842, 452);
    c.quadraticCurveTo(848, 408, 836, 372);
    c.quadraticCurveTo(824, 332, 792, 318);
    c.quadraticCurveTo(778, 312, 772, 306);
    c.closePath(); c.fillStyle = '#5a4630'; c.fill();
    line(c, 800, 306, 842, 352, 'rgba(200,190,175,0.75)', 3);
    line(c, 818, 300, 856, 360, 'rgba(200,190,175,0.55)', 2.5);
    line(c, 788, 312, 824, 348, 'rgba(200,190,175,0.5)', 2.5);
    // ear
    ell(c, 830, 394, 11, 15, 0.1, '#dfa26f');
    ell(c, 830, 394, 5, 8, 0.1, '#c07f4e');
    // ONE eye, looking left-down at the letter; brow above it
    line(c, 748, 350, 782, 344, '#4a3826', 6);
    c.beginPath();
    c.moveTo(750, 368);
    c.quadraticCurveTo(764, 358, 780, 367);
    c.quadraticCurveTo(765, 376, 750, 368);
    c.closePath(); c.fillStyle = '#fff8ee'; c.fill();
    ell(c, 758, 368, 5.5, 6.5, 0, '#2b1c10');
    ell(c, 756, 365, 1.8, 1.8, 0, '#ffffff');
    line(c, 750, 368, 780, 367, '#5a3d22', 2.5);
    // grey beard along the jaw, chin point clear of the collar
    c.beginPath();
    c.moveTo(742, 428);
    c.quadraticCurveTo(786, 460, 826, 452);
    c.quadraticCurveTo(852, 446, 862, 420);
    c.quadraticCurveTo(830, 438, 796, 440);
    c.quadraticCurveTo(764, 442, 742, 428);
    c.closePath(); c.fillStyle = '#7d6c56'; c.fill();
    line(c, 762, 442, 800, 450, 'rgba(230,222,205,0.8)', 2.5);
    line(c, 800, 446, 838, 436, 'rgba(230,222,205,0.7)', 2.5);
    // nostril + mouth line + chin crease
    ell(c, 734, 396, 3, 2.2, 0.4, '#a96a3e');
    line(c, 738, 414, 752, 415, '#9c5f38', 2.5);
    line(c, 748, 430, 760, 432, 'rgba(156,95,56,0.6)', 2);
    // hat: crown + long brim reaching toward Mara
    var hat = c.createLinearGradient(640, 250, 970, 320);
    hat.addColorStop(0, '#33507e'); hat.addColorStop(1, '#22395e');
    c.beginPath();
    c.moveTo(742, 304);
    c.quadraticCurveTo(750, 244, 806, 240);
    c.quadraticCurveTo(896, 250, 902, 304);
    c.closePath(); c.fillStyle = hat; c.fill();
    poly(c, [[742, 292], [902, 292], [902, 306], [742, 306]], '#7a3b2a');
    ell(c, 802, 308, 164, 19, -0.05, hat);
    ell(c, 802, 304, 164, 17, -0.05, '#3a5a8c');
    line(c, 640, 300, 968, 292, 'rgba(160,195,235,0.55)', 2.5);
  }

  /* ---- the letter changing hands over the causeway ---- */
  function letterHandover(c) {
    // Mara's sleeve reaching in from the left
    poly(c, [[516, 548], [598, 518], [610, 544], [534, 584]], '#9c4a34');
    poly(c, [[516, 548], [598, 518], [603, 531], [526, 566]], '#b05a3e');
    poly(c, [[588, 520], [610, 544], [598, 552], [578, 530]], '#f0e2c4');
    // envelope, whole and unobscured, red star seal
    c.save();
    c.translate(673, 505); c.rotate(-0.03);
    rr(c, -78, -44, 156, 88, 6, '#f7ecd4');
    c.strokeStyle = '#b08d57'; c.lineWidth = 2.5;
    c.strokeRect(-78, -44, 156, 88);
    poly(c, [[-78, -44], [78, -44], [0, 8]], '#efe0c0');
    line(c, -78, 44, -6, 2, 'rgba(176,141,87,0.7)', 2);
    line(c, 78, 44, 6, 2, 'rgba(176,141,87,0.7)', 2);
    ell(c, 0, 6, 17, 17, 0, '#c23b2a');
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? 11 : 4.6;
      var px = Math.cos(a) * rad, py = 6 + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fillStyle = '#f6d67c'; c.fill();
    c.restore();
    // Mara's hand under the left edge, Bao's hand taking the right edge
    ell(c, 600, 532, 17, 11, -0.4, '#e8b184');
    line(c, 588, 526, 606, 520, '#c98a5c', 3);
    line(c, 590, 536, 608, 532, '#c98a5c', 3);
    poly(c, [[752, 528], [806, 552], [796, 582], [744, 556]], '#2f4f7d');
    ell(c, 744, 542, 21, 14, 0.4, '#e8b184');
    line(c, 734, 532, 752, 526, '#c98a5c', 3);
    line(c, 736, 544, 754, 540, '#c98a5c', 3);
  }

  /* ---- priced tags planted in the world: A on the causeway itself ---- */
  function tag(c, x, y, w, letter, big, small, bg, ring) {
    rr(c, x, y, w, 50, 10, bg);
    c.strokeStyle = 'rgba(255,244,214,0.85)'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + 10, y); c.arcTo(x + w, y, x + w, y + 50, 10);
    c.arcTo(x + w, y + 50, x, y + 50, 10);
    c.arcTo(x, y + 50, x, y, 10); c.arcTo(x, y, x + 148, y, 10);
    c.closePath(); c.stroke();
    ell(c, x + 24, y + 25, 15, 15, 0, ring);
    c.fillStyle = '#fff8ec'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = 'bold 17px Georgia, serif';
    c.fillText(letter, x + 24, y + 26);
    c.textAlign = 'left';
    c.font = 'bold 21px Georgia, serif';
    c.fillText(big, x + 46, y + 17);
    c.font = 'bold 13.5px Georgia, serif';
    c.fillStyle = '#ffe9bd';
    c.fillText(small, x + 46, y + 38);
  }
  function tags(c) {
    // A: signpost stuck into the causeway, tag on the road surface line
    line(c, 616, 400, 612, 478, '#6d4423', 6);
    tag(c, 540, 350, 152, 'A', '+120', '2.7 km · 14 min', '#9a6a1e', '#c9973a');
    // B: beside the letter it wets, numbers unchanged
    tag(c, 752, 448, 178, 'B', '+150 −60', 'LETTER WET · 9 min', '#8e2f22', '#c2503a');
  }

  G.sceneCover = function (c, state) {
    prevCover(c, state);
    backdropPatch(c);
    causeway(c);
    keeperProfile(c);
    saltPile(c, 886, 498, 766, 1002, 652, 33521);  // main foreground pile
    saltPile(c, 306, 588, 244, 374, 652, 33531);   // verge pile, left
    letterHandover(c);
    tags(c);
  };
})();
