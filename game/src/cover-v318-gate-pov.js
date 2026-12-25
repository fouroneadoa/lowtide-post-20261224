/* THE SALT LEDGER v3.18 -- GATE frame rebuilt as a player-POV moment.
   Sister Anselma large in the foreground stamping a big letter, Mara's
   hands on the handlebar at lower left, the Saltgate Arch receding
   diagonally behind them, uneven salt sacks at right. Light from the
   left, long shadows to the right, bright salt-flat world kept.
   Panel (x>=948), minimap, top bar and footer are never painted over:
   everything below is clipped to x<948, 46<=y<648. Numbers, tags,
   scope and headline/footer text are unchanged. */
(function () {
  var G = window.SL3;
  var SL = window.SL || {};
  var audit = { version: 'v3.18', scenes: {}, sceneError: null };
  window.__v318 = audit;
  var SERIF = "Georgia, 'Times New Roman', serif";

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }
  function poly(c, pts, col) {
    c.save(); c.fillStyle = col; c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fill(); c.restore();
  }
  function ell(c, x, y, rx, ry, col, rot) {
    c.save(); c.fillStyle = col; c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
  function curve(c, pts, col, w, alpha) {
    c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.lineJoin = 'round'; if (alpha != null) c.globalAlpha = alpha;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i + 1 < pts.length; i += 2) {
      c.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    }
    if (pts.length % 2 === 0) c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    c.stroke(); c.restore();
  }
  function txt(c, s, x, y, size, col, align, weight) {
    c.save(); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.fillStyle = col;
    c.font = (weight || 'bold') + ' ' + size + 'px ' + SERIF;
    c.textAlign = align || 'left'; c.textBaseline = 'middle';
    c.fillText(s, x, y); c.restore();
  }
  /* deterministic grain: same specks every render */
  function grain(c, n, x0, y0, x1, y1, seed) {
    var i, v;
    for (i = 0; i < n; i++) {
      v = Math.sin(seed + i * 127.1) * 43758.5453; v = v - Math.floor(v);
      var v2 = Math.sin(seed + i * 311.7) * 12543.123; v2 = v2 - Math.floor(v2);
      c.save();
      c.fillStyle = i % 3 ? 'rgba(90,58,28,0.10)' : 'rgba(255,250,230,0.13)';
      c.fillRect(x0 + v * (x1 - x0), y0 + v2 * (y1 - y0), 1.6, 1.6);
      c.restore();
    }
  }
  function longShadow(c, x, y, len, wid) {
    poly(c, [[x - wid * 0.4, y], [x + wid * 0.5, y - 4],
      [x + len, y + wid * 0.55], [x + len * 0.82, y + wid * 0.95],
      [x - wid * 0.2, y + wid * 0.5]], 'rgba(84,50,24,0.30)');
    ell(c, x + wid * 0.25, y + 2, wid * 0.85, wid * 0.17, 'rgba(62,36,16,0.38)');
  }

  /* ---- far layer: sky, sun, hills, haze, flats, channel, road ---- */
  function backdrop(c) {
    var sky = c.createLinearGradient(0, 46, 948, 340);
    sky.addColorStop(0, '#fdf0c0'); sky.addColorStop(0.55, '#f3e3b4');
    sky.addColorStop(1, '#bcd9dc');
    c.fillStyle = sky; c.fillRect(0, 46, 948, 290);
    var sun = c.createRadialGradient(148, 132, 8, 148, 132, 96);
    sun.addColorStop(0, 'rgba(255,240,180,0.95)');
    sun.addColorStop(0.45, 'rgba(255,222,140,0.55)');
    sun.addColorStop(1, 'rgba(255,222,140,0)');
    c.fillStyle = sun; c.fillRect(40, 36, 220, 200);
    ell(c, 148, 132, 38, 38, '#ffedb0');
    var clouds = [[300, 104, 92], [548, 84, 70], [788, 118, 84], [120, 196, 58]];
    clouds.forEach(function (cl) {
      ell(c, cl[0], cl[1], cl[2], cl[2] * 0.20, 'rgba(255,252,240,0.80)');
      ell(c, cl[0] - cl[2] * 0.4, cl[1] + 8, cl[2] * 0.6, cl[2] * 0.15,
        'rgba(255,252,240,0.65)');
      ell(c, cl[0] + cl[2] * 0.35, cl[1] + 10, cl[2] * 0.55, cl[2] * 0.13,
        'rgba(238,230,210,0.55)');
    });
    curve(c, [[238, 150], [248, 142], [258, 150]], '#5a6a72', 2.2);
    curve(c, [[286, 166], [295, 159], [304, 166]], '#5a6a72', 2);
    curve(c, [[560, 140], [569, 133], [578, 140]], '#5a6a72', 2);
    curve(c, [[690, 104], [699, 97], [708, 104]], '#5a6a72', 2);
    /* distant hills, atmospheric and pale */
    poly(c, [[0, 322], [0, 288], [150, 262], [300, 292], [430, 268],
      [580, 298], [720, 272], [948, 300], [948, 322]], 'rgba(158,172,196,0.55)');
    poly(c, [[0, 330], [0, 306], [190, 282], [360, 310], [540, 290],
      [700, 314], [948, 296], [948, 330]], 'rgba(126,150,168,0.50)');
    c.fillStyle = 'rgba(255,248,225,0.38)'; c.fillRect(0, 300, 948, 34);
    /* salt flats ground */
    var gnd = c.createLinearGradient(0, 318, 0, 648);
    gnd.addColorStop(0, '#eccd97'); gnd.addColorStop(0.5, '#ddae6d');
    gnd.addColorStop(1, '#c07f3e');
    c.fillStyle = gnd; c.fillRect(0, 318, 948, 330);
    /* pale salt pans in perspective bands */
    poly(c, [[0, 352], [420, 338], [640, 352], [300, 378], [0, 384]],
      'rgba(250,240,205,0.45)');
    poly(c, [[520, 386], [948, 372], [948, 420], [640, 428]],
      'rgba(250,240,205,0.35)');
    poly(c, [[60, 452], [430, 436], [560, 470], [220, 500], [40, 492]],
      'rgba(246,232,190,0.32)');
    /* cracks converging toward the arch */
    var i;
    for (i = 0; i < 9; i++) {
      curve(c, [[40 + i * 108, 648], [180 + i * 62, 520], [640 + i * 14, 352]],
        'rgba(122,78,38,0.35)', 1.6);
    }
    for (i = 0; i < 5; i++) {
      curve(c, [[0, 392 + i * 52], [330, 378 + i * 46], [948, 366 + i * 40]],
        'rgba(140,92,44,0.28)', 1.4);
    }
    /* reed channel at left, catching the light */
    var wat = c.createLinearGradient(0, 380, 320, 648);
    wat.addColorStop(0, '#7fc4c9'); wat.addColorStop(1, '#2e7d8c');
    poly(c, [[0, 648], [318, 648], [232, 512], [118, 412], [0, 388]],
      '#2e7d8c');
    c.save(); c.fillStyle = wat; c.beginPath();
    c.moveTo(0, 648); c.lineTo(300, 648); c.lineTo(220, 516);
    c.lineTo(112, 416); c.lineTo(0, 394); c.closePath(); c.fill(); c.restore();
    for (i = 0; i < 14; i++) {
      var wy = 430 + i * 15, wx = 18 + (i * 37) % 170;
      curve(c, [[wx, wy], [wx + 26, wy - 3], [wx + 52, wy]],
        'rgba(255,252,235,0.55)', 2);
    }
    /* causeway road running diagonally to the arch */
    poly(c, [[398, 648], [782, 648], [806, 452], [712, 350], [648, 350],
      [540, 486]], '#f0dcb0');
    poly(c, [[640, 648], [782, 648], [806, 452], [712, 350], [688, 350],
      [700, 500]], 'rgba(190,140,80,0.35)');
    curve(c, [[470, 648], [560, 520], [662, 356]], 'rgba(150,104,54,0.55)', 3);
    curve(c, [[706, 648], [742, 512], [716, 356]], 'rgba(150,104,54,0.55)', 3);
    for (i = 0; i < 12; i++) {
      ell(c, 430 + (i * 53) % 330, 470 + (i * 29) % 160, 7, 3.4,
        'rgba(160,112,60,0.5)');
    }
    /* foreground salt crust: big pale plates and dark seams */
    poly(c, [[330, 648], [520, 648], [470, 596], [360, 600]],
      'rgba(250,240,205,0.35)');
    poly(c, [[560, 648], [760, 648], [700, 602], [590, 606]],
      'rgba(246,232,190,0.28)');
    curve(c, [[330, 648], [420, 622], [520, 648]], 'rgba(110,70,34,0.5)', 2.6);
    curve(c, [[470, 596], [520, 622], [590, 606]], 'rgba(110,70,34,0.45)', 2.4);
    curve(c, [[180, 520], [300, 500], [430, 516]], 'rgba(122,78,38,0.4)', 2.2);
    /* reeds along the channel edge */
    for (i = 0; i < 26; i++) {
      var rx = 96 + i * 8.4, ry = 420 + i * 8.6;
      curve(c, [[rx, ry], [rx - 4, ry - 26 - (i % 4) * 5],
        [rx - 9, ry - 40 - (i % 3) * 7]], i % 2 ? '#5d7d3a' : '#7a9448', 2.4);
    }
  }

  /* ---- mid layer: toll tower, queue, arch, hut ---- */
  function towerAndQueue(c) {
    longShadow(c, 122, 392, 90, 34);
    poly(c, [[96, 392], [100, 292], [146, 292], [150, 392]], '#f2e4c4');
    poly(c, [[128, 392], [130, 292], [146, 292], [150, 392]],
      'rgba(170,128,78,0.45)');
    poly(c, [[88, 296], [123, 252], [158, 296]], '#a83c2a');
    poly(c, [[123, 252], [158, 296], [128, 296]], 'rgba(90,30,20,0.45)');
    rr(c, 112, 306, 22, 34, 9); c.fillStyle = '#4a3421'; c.fill();
    ell(c, 123, 322, 7, 9, '#e0a83c');
    rr(c, 114, 352, 18, 40, 3); c.fillStyle = '#6e4a26'; c.fill();
    /* tiny queue figures receding toward the tower */
    var q = [[192, 466, 66, '#7a4a8c'], [240, 452, 56, '#14606e'],
      [276, 440, 46, '#b23a2e'], [304, 430, 38, '#8c6a2a']];
    q.forEach(function (f) {
      longShadow(c, f[0], f[1], f[2] * 0.9, f[2] * 0.34);
      poly(c, [[f[0] - f[2] * 0.30, f[1]], [f[0] - f[2] * 0.16, f[1] - f[2] * 0.72],
        [f[0] + f[2] * 0.16, f[1] - f[2] * 0.72], [f[0] + f[2] * 0.30, f[1]]], f[3]);
      ell(c, f[0], f[1] - f[2] * 0.86, f[2] * 0.17, f[2] * 0.19, '#e0aa7e');
      ell(c, f[0], f[1] - f[2] * 1.0, f[2] * 0.20, f[2] * 0.10, '#5a4632');
      ell(c, f[0] + f[2] * 0.34, f[1] - f[2] * 0.16, f[2] * 0.20, f[2] * 0.24,
        '#efe3c2');
    });
  }

  function archAndHut(c) {
    longShadow(c, 700, 500, 240, 90);
    /* bright opening first, so pillars frame the flats beyond */
    poly(c, [[664, 496], [668, 330], [712, 296], [800, 304], [842, 334],
      [844, 472]], '#f7e7ba');
    poly(c, [[664, 496], [844, 472], [844, 496]], '#e3c184');
    ell(c, 756, 448, 9, 15, '#7a4a8c');
    ell(c, 756, 428, 6, 7, '#e0aa7e');
    /* left pillar, nearer and larger; right pillar smaller, higher */
    poly(c, [[612, 506], [618, 290], [676, 280], [680, 506]], '#e2cb9e');
    poly(c, [[652, 506], [656, 284], [676, 280], [680, 506]],
      'rgba(158,116,66,0.55)');
    poly(c, [[838, 474], [840, 314], [884, 322], [886, 474]], '#dfc69a');
    poly(c, [[868, 474], [868, 318], [884, 322], [886, 474]],
      'rgba(158,116,66,0.55)');
    var i, y;
    for (i = 0; i < 6; i++) {
      y = 344 + i * 28;
      curve(c, [[616, y], [646, y - 3], [678, y - 6]],
        'rgba(140,104,58,0.55)', 2);
      curve(c, [[840, y + 8], [862, y + 6], [884, y + 10]],
        'rgba(140,104,58,0.5)', 1.8);
    }
    curve(c, [[640, 316], [646, 400], [642, 500]], 'rgba(140,104,58,0.4)', 2);
    /* arch band + tiled roof sloping away to the right */
    curve(c, [[618, 304], [716, 266], [848, 318]], '#c8a468', 20);
    curve(c, [[618, 304], [716, 266], [848, 318]], 'rgba(120,84,40,0.5)', 3);
    poly(c, [[592, 280], [646, 224], [906, 250], [922, 292], [664, 266]],
      '#a83c2a');
    poly(c, [[646, 224], [906, 250], [922, 292], [700, 266]],
      'rgba(96,32,22,0.42)');
    for (i = 0; i < 7; i++) {
      curve(c, [[612 + i * 8, 274 - i * 6], [750 + i * 10, 256 - i * 2],
        [916, 286 - i * 5]], 'rgba(80,26,18,0.45)', 2.4);
    }
    curve(c, [[646, 224], [780, 234], [906, 250]], '#7e2c1e', 7);
    ell(c, 646, 222, 8, 8, '#e0a83c');
    /* toll bell hanging in the arch, rope down the right pillar */
    curve(c, [[758, 292], [758, 318], [758, 336]], '#6e4a26', 3.4);
    poly(c, [[736, 368], [743, 336], [773, 336], [780, 368]], '#e0a83c');
    poly(c, [[758, 336], [773, 336], [780, 368], [760, 368]],
      'rgba(150,96,20,0.55)');
    ell(c, 758, 370, 23, 5, '#b97a1e');
    ell(c, 758, 377, 5, 6, '#6e4a26');
    curve(c, [[778, 368], [828, 404], [860, 452]], 'rgba(110,74,38,0.8)', 2.6);
    /* gatekeeper hut, small behind the sacks */
    longShadow(c, 864, 464, 80, 40);
    poly(c, [[806, 464], [808, 394], [920, 394], [922, 464]], '#f4e8ca');
    poly(c, [[884, 464], [886, 394], [920, 394], [922, 464]],
      'rgba(170,128,78,0.45)');
    poly(c, [[794, 398], [864, 356], [934, 398]], '#a83c2a');
    poly(c, [[864, 356], [934, 398], [884, 398]], 'rgba(96,32,22,0.42)');
    rr(c, 824, 412, 26, 30, 3); c.fillStyle = '#ffd977'; c.fill();
    c.strokeStyle = '#6e4a26'; c.lineWidth = 3; c.strokeRect(824, 412, 26, 30);
    curve(c, [[837, 412], [837, 427], [837, 442]], '#6e4a26', 2.4);
    rr(c, 872, 410, 28, 54, 3); c.fillStyle = '#6e4a26'; c.fill();
    ell(c, 894, 438, 3.4, 3.4, '#e0a83c');
  }

  /* ---- salt sacks: uneven sizes, fallen, open and spilling ---- */
  function sack(c, cx, base, w, h, opt) {
    opt = opt || {};
    longShadow(c, cx, base, w * 0.95, w * 0.42);
    c.save(); c.translate(cx, base); c.rotate(opt.rot || 0);
    var top = -h, belly = w * 0.52;
    var body = c.createLinearGradient(-belly, 0, belly, 0);
    body.addColorStop(0, '#f6ecd2'); body.addColorStop(0.55, '#e8d7ae');
    body.addColorStop(1, '#c3a06c');
    c.fillStyle = body; c.beginPath();
    c.moveTo(-w * 0.34, 0);
    c.bezierCurveTo(-belly, -h * 0.28, -belly * 0.92, -h * 0.72, -w * 0.20, top + h * 0.16);
    c.quadraticCurveTo(0, top + h * 0.08, w * 0.22, top + h * 0.16);
    c.bezierCurveTo(belly * 0.94, -h * 0.70, belly, -h * 0.26, w * 0.36, 0);
    c.quadraticCurveTo(0, h * 0.05, -w * 0.34, 0);
    c.fill();
    c.strokeStyle = 'rgba(122,88,46,0.55)'; c.lineWidth = 2; c.stroke();
    /* cloth folds, denser on the shadow side */
    curve(c, [[-w * 0.24, -h * 0.10], [-w * 0.30, -h * 0.45],
      [-w * 0.14, -h * 0.78]], 'rgba(150,116,66,0.5)', 2);
    curve(c, [[w * 0.16, -h * 0.08], [w * 0.26, -h * 0.42],
      [w * 0.12, -h * 0.76]], 'rgba(128,94,50,0.55)', 2.2);
    curve(c, [[w * 0.34, -h * 0.16], [w * 0.38, -h * 0.44],
      [w * 0.26, -h * 0.68]], 'rgba(110,78,40,0.5)', 2);
    if (opt.open) {
      ell(c, w * 0.02, top + h * 0.15, w * 0.24, h * 0.075, '#8a6a3e');
      ell(c, w * 0.02, top + h * 0.13, w * 0.19, h * 0.055, '#fffdf2');
      poly(c, [[w * 0.10, top + h * 0.16], [w * 0.30, -h * 0.42],
        [w * 0.40, -h * 0.06], [w * 0.52, 0], [w * 0.16, 0]],
        'rgba(255,253,242,0.92)');
      ell(c, w * 0.52, 1, w * 0.30, h * 0.07, '#fffdf2');
      ell(c, w * 0.52, -1, w * 0.18, h * 0.05, '#ffffff');
    } else {
      /* gathered neck, tied off-centre */
      poly(c, [[-w * 0.16, top + h * 0.18], [-w * 0.05, top - h * 0.05],
        [w * 0.10, top + h * 0.02], [w * 0.20, top + h * 0.18]],
        '#e2cfa2');
      curve(c, [[-w * 0.18, top + h * 0.17], [0, top + h * 0.12],
        [w * 0.20, top + h * 0.17]], '#8a6a3e', 3.4);
      curve(c, [[w * 0.08, top + h * 0.14], [w * 0.20, top + h * 0.26],
        [w * 0.16, top + h * 0.36]], '#8a6a3e', 2.2);
    }
    if (opt.seal) {
      ell(c, -w * 0.10, -h * 0.52, w * 0.11, w * 0.11, '#b23a2e');
      ell(c, -w * 0.10, -h * 0.52, w * 0.065, w * 0.065, '#cf5a48');
    }
    c.restore();
  }
  function sackField(c, stats) {
    /* mid-left cluster behind the queue, one tipped and open */
    sack(c, 208, 506, 72, 88, { rot: -0.30, open: true });
    sack(c, 268, 518, 48, 58, { seal: true });
    /* right foreground cluster: 152 / 96 / 150-fallen / 62 / 54 wide */
    sack(c, 714, 566, 62, 74, {});
    sack(c, 858, 650, 152, 172, { seal: true });
    sack(c, 760, 650, 96, 112, { open: true });
    sack(c, 930, 650, 54, 64, {});
    /* fallen sack lying on its side, mouth spilling toward the road */
    c.save(); c.translate(702, 618); c.rotate(0.10);
    longShadow(c, 0, 16, 150, 44);
    var fb = c.createLinearGradient(0, -30, 0, 30);
    fb.addColorStop(0, '#f6ecd2'); fb.addColorStop(1, '#c3a06c');
    c.fillStyle = fb; c.beginPath();
    c.ellipse(0, 0, 76, 30, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(122,88,46,0.55)'; c.lineWidth = 2; c.stroke();
    curve(c, [[-52, -20], [-30, 2], [-48, 22]], 'rgba(140,106,58,0.55)', 2.2);
    curve(c, [[8, -27], [22, 0], [6, 26]], 'rgba(128,94,50,0.55)', 2.2);
    ell(c, -74, 2, 13, 17, '#8a6a3e');
    ell(c, -76, 2, 9, 12, '#fffdf2');
    poly(c, [[-80, 8], [-118, 24], [-132, 30], [-70, 26]],
      'rgba(255,253,242,0.95)');
    ell(c, -122, 28, 30, 7, '#fffdf2');
    c.restore();
    stats.sacks = 7; stats.sackMaxW = 152; stats.sackMinW = 48;
    stats.sackRatio = Math.round(100 * 152 / 48) / 100;
    stats.fallenSacks = 2; stats.openSacks = 3;
  }

  window.__v318lib = { rr: rr, poly: poly, ell: ell, curve: curve,
    txt: txt, grain: grain, longShadow: longShadow, backdrop: backdrop,
    towerAndQueue: towerAndQueue, archAndHut: archAndHut,
    sackField: sackField, SERIF: SERIF, G: G, SL: SL, audit: audit };
})();
