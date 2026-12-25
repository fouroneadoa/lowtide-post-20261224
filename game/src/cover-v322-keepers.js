/* v3.22 — break the keeper template, melt the brown slabs into the
   salt terrain, and print a scope-proof whose every factor is counted
   live from SL data (never typed twice). Overlay only: wraps the four
   scene functions after v3.21, repaints people/ground, never touches
   panels, price tags, sums or headlines. Light from the left in every
   frame; long shadows fall to the right. */
(function () {
  var G = window.SL3, SL = window.SL;
  if (!G || !G.sceneCover || !SL) return;
  var prev = { cover: G.sceneCover, climax: G.sceneClimax,
    gate: G.sceneGate, trophy: G.sceneTrophy };

  /* ---- scope-proof, generated from the real data ---- */
  var tideSigns = [];                 /* one sign at each end of a route */
  SL.ROUTES.forEach(function (r) {
    tideSigns.push({ route: r.id, end: r.fromName, type: r.type });
    tideSigns.push({ route: r.id, end: r.toName, type: r.type });
  });
  var byType = { causeway: 0, mudcut: 0, boat: 0 };
  SL.ROUTES.forEach(function (r) { byType[r.type] += 1; });
  var letters = SL.TASKS.filter(function (t) { return t.kind === 'letter'; }).length;
  var parcels = SL.TASKS.filter(function (t) { return t.kind === 'parcel'; }).length;
  var SCOPE = {
    districts: SL.DISTRICTS.length, landmarks: SL.LANDMARKS.length,
    keepers: SL.KEEPERS.length, routes: SL.ROUTES.length,
    tasks: SL.TASKS.length, tideSigns: tideSigns.length,
    causeway: byType.causeway, mudcut: byType.mudcut, boat: byType.boat,
    letters: letters, parcels: parcels, km2: SL.WORLD.km2
  };
  window.__v322scope = SCOPE;
  window.__v322tideSigns = tideSigns;

  /* ---- small drawing helpers (own code, seeded grain) ---- */
  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function poly(c, pts, fill) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function ell(c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832);
    c.fillStyle = fill; c.fill();
  }
  function limb(c, x1, y1, x2, y2, w, col) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  function curve(c, pts, w, col) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function grain(c, x, y, w, h, n, seed, cols) {
    var r = rng(seed);
    for (var i = 0; i < n; i++) {
      c.globalAlpha = 0.10 + r() * 0.22;
      ell(c, x + r() * w, y + r() * h, 1 + r() * 2.6, 0.8 + r() * 1.6,
        cols[(r() * cols.length) | 0]);
    }
    c.globalAlpha = 1;
  }
  /* tapered shoe: pointed toe, low heel — never a box */
  function shoe(c, x, y, dir, col) {
    c.beginPath();
    c.moveTo(x - 13 * dir, y - 9);
    c.quadraticCurveTo(x + 2 * dir, y - 13, x + 17 * dir, y - 4);
    c.quadraticCurveTo(x + 24 * dir, y - 1, x + 20 * dir, y + 2);
    c.lineTo(x - 6 * dir, y + 2); c.lineTo(x - 8 * dir, y + 6);
    c.lineTo(x - 14 * dir, y + 6); c.closePath();
    c.fillStyle = col; c.fill();
    ell(c, x + 4 * dir, y - 7, 9, 3, 'rgba(255,240,210,0.35)', -0.15 * dir);
  }
  /* hand with four fingers + thumb, gripping angle a */
  function hand(c, x, y, a, skin, s) {
    s = s || 1;
    ell(c, x, y, 9 * s, 8 * s, skin, a);
    for (var i = 0; i < 4; i++) {
      var t = a + (i - 1.5) * 0.34;
      limb(c, x + Math.cos(t) * 6 * s, y + Math.sin(t) * 6 * s,
        x + Math.cos(t) * 15 * s, y + Math.sin(t) * 15 * s, 3.6 * s, skin);
    }
    limb(c, x, y, x + Math.cos(a + 1.9) * 12 * s,
      y + Math.sin(a + 1.9) * 12 * s, 3.8 * s, skin);
  }
  function shadow(c, x, y, len, w) {   /* one light, left: shadow right */
    ell(c, x + len / 2, y, len / 2, w, 'rgba(90,58,30,0.28)');
    ell(c, x + len / 3, y, len / 3, w * 0.7, 'rgba(90,58,30,0.22)');
  }

  /* ---- melt a brown slab into cover-palette salt terrain ---- */
  function meltGround(c, cx, cy, rx, ry, seed) {
    var g = c.createRadialGradient(cx - rx * 0.25, cy - ry * 0.3, 30,
      cx, cy, rx);
    g.addColorStop(0, 'rgba(246,227,190,0.88)');
    g.addColorStop(0.55, 'rgba(240,214,164,0.72)');
    g.addColorStop(0.85, 'rgba(232,198,146,0.38)');
    g.addColorStop(1, 'rgba(232,198,146,0)');
    c.save();
    c.translate(cx, cy); c.scale(1, ry / rx); c.translate(-cx, -cy);
    c.beginPath(); c.arc(cx, cy, rx, 0, 6.2832); c.fillStyle = g; c.fill();
    c.restore();
    /* continuous tone bands + turquoise water tongues, hand grain */
    var r = rng(seed);
    for (var i = 0; i < 7; i++) {
      var yy = cy - ry + (i + 0.5) * (2 * ry / 7) + (r() - 0.5) * 10;
      curve(c, [[cx - rx * 0.92, yy], [cx, yy + 14], [cx + rx * 0.92, yy - 6]],
        5 + r() * 7, i % 2 ? 'rgba(217,180,122,0.35)' : 'rgba(250,236,200,0.4)');
    }
    for (var j = 0; j < 6; j++) {
      var wx = cx - rx * 0.8 + r() * rx * 1.6, wy = cy + ry * (0.25 + r() * 0.6);
      ell(c, wx, wy, 34 + r() * 46, 5 + r() * 4,
        j % 2 ? 'rgba(94,178,176,0.5)' : 'rgba(140,205,200,0.55)');
      ell(c, wx - 8, wy - 2, 20 + r() * 26, 2.6, 'rgba(230,250,246,0.6)');
    }
    grain(c, cx - rx, cy - ry, rx * 2, ry * 2, 420, seed + 7,
      ['#c9a468', '#fff3da', '#a97f46', '#7fb8b2']);
  }
  /* ---- faces: every keeper gets their own ---- */
  function face(c, x, y, r, skin, kind) {
    ell(c, x, y, r * 0.92, r, skin);
    ell(c, x - r * 0.34, y - r * 0.1, r * 0.5, r * 0.78, 'rgba(255,238,210,0.35)');
    ell(c, x + r * 0.55, y + r * 0.15, r * 0.42, r * 0.72, 'rgba(120,70,40,0.20)');
    var ex = r * 0.34, ey = y - r * 0.08;
    ell(c, x - ex, ey, r * 0.09, r * 0.12, '#2c1c12');
    ell(c, x + ex, ey, r * 0.09, r * 0.12, '#2c1c12');
    curve(c, [[x - ex - r * 0.16, ey - r * 0.3], [x - ex, ey - r * 0.38],
      [x - ex + r * 0.16, ey - r * 0.3]], 2.6, 'rgba(60,36,20,0.8)');
    curve(c, [[x + ex - r * 0.16, ey - r * 0.3], [x + ex, ey - r * 0.38],
      [x + ex + r * 0.16, ey - r * 0.3]], 2.6, 'rgba(60,36,20,0.8)');
    curve(c, [[x + r * 0.04, ey + r * 0.1], [x - r * 0.08, y + r * 0.34],
      [x + r * 0.1, y + r * 0.42]], 2.4, 'rgba(140,84,50,0.75)');
    if (kind === 'smile')
      curve(c, [[x - r * 0.3, y + r * 0.52], [x, y + r * 0.78],
        [x + r * 0.34, y + r * 0.5]], 3, '#7a3b2a');
    else if (kind === 'grin') {
      ell(c, x + r * 0.03, y + r * 0.6, r * 0.3, r * 0.17, '#6e3324');
      ell(c, x + r * 0.03, y + r * 0.55, r * 0.26, r * 0.09, '#fff6e6');
    } else
      curve(c, [[x - r * 0.24, y + r * 0.62], [x + r * 0.02, y + r * 0.7],
        [x + r * 0.28, y + r * 0.58]], 3, '#7a3b2a');
    ell(c, x - r * 0.58, y + r * 0.34, r * 0.2, r * 0.13, 'rgba(214,120,90,0.4)');
    ell(c, x + r * 0.6, y + r * 0.34, r * 0.2, r * 0.13, 'rgba(214,120,90,0.32)');
  }
  function glasses(c, x, y, r, col) {
    c.strokeStyle = col; c.lineWidth = 2.6;
    [-1, 1].forEach(function (d) {
      c.beginPath(); c.arc(x + d * r * 0.36, y - r * 0.06, r * 0.3, 0, 6.2832);
      c.stroke();
    });
    limb(c, x - r * 0.08, y - r * 0.1, x + r * 0.08, y - r * 0.1, 2.6, col);
  }
  function lantern(c, x, y, s) {
    limb(c, x, y - 26 * s, x, y - 12 * s, 3, '#4a3421');
    poly(c, [[x - 13 * s, y - 12 * s], [x + 13 * s, y - 12 * s],
      [x + 9 * s, y - 20 * s], [x - 9 * s, y - 20 * s]], '#5a3a22');
    rr(c, x - 12 * s, y - 12 * s, 24 * s, 30 * s, 5 * s);
    c.fillStyle = '#ffd977'; c.fill();
    c.strokeStyle = '#5a3a22'; c.lineWidth = 3; c.stroke();
    ell(c, x, y + 3 * s, 6 * s, 9 * s, '#fff3c0');
    limb(c, x - 12 * s, y + 18 * s, x + 12 * s, y + 18 * s, 4, '#5a3a22');
    ell(c, x, y + 3 * s, 26 * s, 24 * s, 'rgba(255,205,90,0.18)');
  }
  function keys(c, x, y, s) {
    c.strokeStyle = '#8a6a2e'; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, 8 * s, 0, 6.2832); c.stroke();
    [[-7, 16, '#c9a24d'], [0, 20, '#a87f34'], [7, 15, '#d9b45e']]
      .forEach(function (k) {
        limb(c, x + k[0] * s * 0.6, y + 7 * s, x + k[0] * s, y + k[1] * s, 3.4, k[2]);
        limb(c, x + k[0] * s, y + k[1] * s, x + (k[0] + 5) * s, y + k[1] * s, 3, k[2]);
      });
  }

  /* AN — tall & thin, long teal coat, red scarf, bun, lantern */
  function keeperAn(c, x, feet) {
    shadow(c, x - 16, feet + 4, 120, 10);
    limb(c, x - 9, feet - 92, x - 13, feet - 8, 15, '#33424e');   /* legs */
    limb(c, x + 11, feet - 92, x + 16, feet - 8, 15, '#2a3842');
    shoe(c, x - 13, feet - 2, 1, '#4a2e1c'); shoe(c, x + 17, feet - 2, 1, '#54341f');
    poly(c, [[x - 26, feet - 196], [x + 24, feet - 196], [x + 30, feet - 78],
      [x + 12, feet - 66], [x - 2, feet - 84], [x - 18, feet - 64],
      [x - 32, feet - 80]], '#17616b');                            /* long coat */
    poly(c, [[x + 8, feet - 196], [x + 24, feet - 196], [x + 30, feet - 78],
      [x + 12, feet - 66], [x + 4, feet - 120]], 'rgba(8,44,52,0.45)');
    poly(c, [[x - 26, feet - 196], [x - 6, feet - 196], [x - 12, feet - 90],
      [x - 30, feet - 82]], 'rgba(140,220,205,0.28)');
    limb(c, x + 2, feet - 190, x + 4, feet - 84, 3, '#0e454e');   /* placket */
    [-168, -140, -112].forEach(function (dy) {
      ell(c, x + 3, feet + dy, 3.4, 3.4, '#e8c96a'); });
    limb(c, x - 24, feet - 188, x - 44, feet - 118, 17, '#14555f'); /* arms */
    limb(c, x + 23, feet - 188, x + 46, feet - 132, 17, '#0f4a53');
    ell(c, x - 45, feet - 112, 10, 8, '#e8dcc0');                  /* cuffs */
    ell(c, x + 47, feet - 126, 10, 8, '#e8dcc0');
    hand(c, x - 48, feet - 102, 1.2, '#eebd94', 0.95);
    hand(c, x + 50, feet - 118, 0.9, '#eebd94', 0.95);
    lantern(c, x - 52, feet - 76, 1.0);
    poly(c, [[x - 20, feet - 190], [x + 18, feet - 206], [x + 26, feet - 182],
      [x - 2, feet - 168], [x - 28, feet - 184]], '#b83a2e');      /* scarf */
    poly(c, [[x + 8, feet - 184], [x + 24, feet - 178], [x + 20, feet - 128],
      [x + 4, feet - 140]], '#9c2f24');
    limb(c, x + 12, feet - 132, x + 12, feet - 118, 3, '#e8c96a');
    limb(c, x + 18, feet - 130, x + 18, feet - 116, 3, '#e8c96a');
    face(c, x, feet - 206, 25, '#f0c49a', 'smile');
    c.beginPath(); c.arc(x, feet - 216, 25, 3.35, 6.05);           /* hair */
    c.lineTo(x + 20, feet - 202); c.quadraticCurveTo(x, feet - 222, x - 22, feet - 200);
    c.closePath(); c.fillStyle = '#2e2019'; c.fill();
    ell(c, x + 16, feet - 232, 11, 10, '#2e2019');                 /* bun */
    limb(c, x + 6, feet - 238, x + 28, feet - 226, 3, '#c9a24d');  /* pin */
  }
  /* BAO — short & round, indigo shirt, cream apron, keys + ledger, glasses */
  function keeperBao(c, x, feet, haul) {
    shadow(c, x - 20, feet + 4, 135, 11);
    limb(c, x - 18, feet - 62, x - 22, feet - 8, 19, '#4a3a2c');
    limb(c, x + 18, feet - 62, x + 24, feet - 8, 19, '#403126');
    shoe(c, x - 22, feet - 2, 1, '#3c2817'); shoe(c, x + 25, feet - 2, 1, '#46301b');
    ell(c, x, feet - 112, 52, 58, '#274b73');                      /* round body */
    ell(c, x - 20, feet - 132, 30, 40, 'rgba(150,195,235,0.30)');
    ell(c, x + 30, feet - 104, 26, 46, 'rgba(10,28,52,0.42)');
    poly(c, [[x - 34, feet - 150], [x + 34, feet - 150], [x + 42, feet - 58],
      [x - 42, feet - 58]], '#f0e2c2');                            /* apron */
    poly(c, [[x + 14, feet - 150], [x + 34, feet - 150], [x + 42, feet - 58],
      [x + 18, feet - 58]], 'rgba(178,150,104,0.45)');
    limb(c, x - 34, feet - 150, x - 14, feet - 176, 7, '#e2d0a8'); /* straps */
    limb(c, x + 34, feet - 150, x + 14, feet - 176, 7, '#e2d0a8');
    rr(c, x - 26, feet - 96, 52, 34, 6);                           /* pocket */
    c.strokeStyle = '#b89a68'; c.lineWidth = 2.6; c.stroke();
    limb(c, x - 40, feet - 118, x + 40, feet - 118, 4, '#c9a86a'); /* waist tie */
    limb(c, x - 30, feet - 146, x - 34, feet - 62, 2.4, '#cbb083'); /* stitch */
    limb(c, x + 30, feet - 146, x + 34, feet - 62, 2.4, '#cbb083');
    ell(c, x - 14, feet - 132, 13, 8, 'rgba(201,168,106,0.4)');    /* salt stains */
    ell(c, x + 16, feet - 74, 15, 9, 'rgba(201,168,106,0.35)');
    ell(c, x - 4, feet - 104, 9, 6, 'rgba(255,252,240,0.7)');
    c.fillStyle = '#8a6a42'; c.font = 'bold 13px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('SALT', x, feet - 138);
    keys(c, x + 44, feet - 104, 1.0);
    if (haul) {
      limb(c, x - 44, feet - 146, x - 92, feet - 116, 21, '#21456b');
      limb(c, x - 40, feet - 124, x - 86, feet - 100, 21, '#1c3d60');
      hand(c, x - 98, feet - 114, 3.0, '#e3aa7d', 1.05);
      hand(c, x - 92, feet - 97, 3.1, '#e3aa7d', 1.05);
    } else {
      limb(c, x - 46, feet - 144, x - 62, feet - 92, 21, '#21456b');
      hand(c, x - 64, feet - 84, 1.3, '#e3aa7d', 1.0);
      limb(c, x + 46, feet - 144, x + 60, feet - 104, 21, '#1c3d60');
      poly(c, [[x + 48, feet - 128], [x + 84, feet - 120], [x + 82, feet - 84],
        [x + 46, feet - 90]], '#7a4a2a');                          /* ledger */
      poly(c, [[x + 52, feet - 124], [x + 80, feet - 117], [x + 78, feet - 88],
        [x + 50, feet - 93]], '#f7ecd2');
      limb(c, x + 56, feet - 112, x + 74, feet - 108, 2.6, '#8a6a42');
      limb(c, x + 56, feet - 102, x + 70, feet - 99, 2.6, '#8a6a42');
      hand(c, x + 58, feet - 92, -0.4, '#e3aa7d', 1.0);
    }
    face(c, x, feet - 188, 31, '#e8b184', 'grin');
    c.beginPath(); c.arc(x, feet - 196, 31, 3.5, 5.9);            /* thinning hair */
    c.quadraticCurveTo(x, feet - 214, x - 28, feet - 192);
    c.closePath(); c.fillStyle = '#4a3826'; c.fill();
    ell(c, x, feet - 158, 17, 9, '#5a4630');                       /* short beard */
    glasses(c, x, feet - 188, 31, '#3a2a1a');
  }
  /* CUONG — hunched elder, wide hat, long white beard, staff, rolled sleeves */
  function keeperCuong(c, x, feet) {
    shadow(c, x - 18, feet + 4, 125, 10);
    limb(c, x + 44, feet - 196, x + 52, feet - 2, 7, '#6a4a2a');   /* staff */
    ell(c, x + 43, feet - 200, 8, 7, '#8a6238');
    limb(c, x - 12, feet - 70, x - 16, feet - 8, 16, '#5c4a34');
    limb(c, x + 14, feet - 70, x + 20, feet - 8, 16, '#50402c');
    shoe(c, x - 17, feet - 2, 1, '#4a3421'); shoe(c, x + 21, feet - 2, 1, '#543c24');
    poly(c, [[x - 34, feet - 158], [x + 8, feet - 178], [x + 38, feet - 150],
      [x + 34, feet - 62], [x - 30, feet - 58], [x - 42, feet - 110]],
      '#8a5a30');                                                  /* bent torso */
    poly(c, [[x + 10, feet - 172], [x + 38, feet - 150], [x + 34, feet - 62],
      [x + 8, feet - 60]], 'rgba(70,42,18,0.45)');
    poly(c, [[x - 34, feet - 158], [x - 14, feet - 168], [x - 18, feet - 66],
      [x - 36, feet - 70]], 'rgba(255,214,150,0.30)');
    limb(c, x - 32, feet - 96, x + 34, feet - 92, 9, '#5f3c20');   /* rope belt */
    ell(c, x - 2, feet - 92, 7, 6, '#c9a24d');
    limb(c, x - 34, feet - 148, x - 54, feet - 104, 19, '#7d5028');/* sleeves */
    limb(c, x - 54, feet - 104, x - 50, feet - 66, 13, '#d99e6e'); /* bare forearm */
    hand(c, x - 49, feet - 58, 1.4, '#d99e6e', 0.95);
    limb(c, x + 30, feet - 150, x + 44, feet - 116, 19, '#744a24');
    limb(c, x + 44, feet - 116, x + 45, feet - 96, 13, '#d99e6e');
    hand(c, x + 45, feet - 92, 1.5, '#d99e6e', 1.0);               /* grips staff */
    face(c, x - 6, feet - 196, 26, '#dda26f', 'calm');
    poly(c, [[x - 26, feet - 184], [x + 14, feet - 184], [x + 6, feet - 128],
      [x - 6, feet - 112], [x - 20, feet - 132]], '#e8e2d4');      /* long beard */
    curve(c, [[x - 16, feet - 176], [x - 10, feet - 142], [x - 6, feet - 120]],
      2.4, 'rgba(150,140,120,0.8)');
    curve(c, [[x + 2, feet - 178], [x + 0, feet - 144], [x - 4, feet - 122]],
      2.4, 'rgba(150,140,120,0.8)');
    ell(c, x - 6, feet - 218, 46, 11, '#c9a24d');                  /* wide hat */
    ell(c, x - 6, feet - 222, 47, 11, '#d9b45e');
    poly(c, [[x - 30, feet - 220], [x + 18, feet - 220], [x + 10, feet - 244],
      [x - 20, feet - 244]], '#b98f3e');
    limb(c, x - 28, feet - 222, x + 16, feet - 222, 6, '#7a4a2a');
  }
  window.__v322 = { prev: prev, SCOPE: SCOPE, rr: rr, poly: poly,
    ell: ell, limb: limb, curve: curve, shoe: shoe, hand: hand,
    shadow: shadow, meltGround: meltGround, face: face,
    glasses: glasses, lantern: lantern, keys: keys,
    keeperAn: keeperAn, keeperBao: keeperBao, keeperCuong: keeperCuong };
})();
