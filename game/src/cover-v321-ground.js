/* v3.21 ground: the climax + trophy foreground slabs dissolve into
   the salt terrain. Every slab edge is re-cut as an irregular wavy
   polygon in the surrounding palette, with water streaks, salt grass
   and hand grain crossing the old straight border, and shadows cast
   to the right (low sun from the left). Runs before the v3.21 people
   layer, so figures stand back on top of the blended ground.
   Panels, tags, headlines and the top bar are never painted. */
(function () {
  var G = window.SL3;
  if (!G || !G.sceneClimax || !G.sceneTrophy) return;
  var prevClimax = G.sceneClimax, prevTrophy = G.sceneTrophy;

  function poly(c, pts, fill) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function ell(c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832);
    c.fillStyle = fill; c.fill();
  }
  function curve(c, pts, w, col) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
  }
  /* deterministic hand grain, solid flecks */
  function grain(c, x, y, w, h, n, seed) {
    var s = seed;
    for (var i = 0; i < n; i++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      var gx = x + (s % 1000) / 1000 * w;
      s = (s * 1103515245 + 12345) % 2147483648;
      var gy = y + (s % 1000) / 1000 * h;
      c.fillStyle = i % 3 ? '#a97c48' : '#f4e3ba';
      c.fillRect(gx, gy, 2.4, 2.4);
    }
  }
  /* a wavy vertical bank: three nested irregular bands, pale outside
     (matching the flats) deepening into the slab's mud inside */
  function bankV(c, xEdge, y0, y1, dir, seed, reach) {
    reach = reach || 34;
    var tones = ['#e8cb96', '#dcb87e', '#c99f60'];
    for (var b = 0; b < 3; b++) {
      var pts = [], steps = 14, i, t, wob;
      for (i = 0; i <= steps; i++) {
        t = i / steps;
        wob = Math.sin(seed + i * 1.7 + b) * 13 + Math.sin(seed * 2 + i * 0.9) * 8;
        pts.push([xEdge + dir * (reach - b * reach / 2 + wob * reach / 34), y0 + t * (y1 - y0)]);
      }
      for (i = steps; i >= 0; i--) {           /* wavy inner edge too */
        t = i / steps;
        wob = Math.sin(seed + 4 + i * 1.4 + b) * 12;
        pts.push([xEdge - dir * (46 - b * 10 + wob), y0 + t * (y1 - y0)]);
      }
      poly(c, pts, tones[b]);
    }
    /* shadow thrown right of the bank lip */
    for (var s2 = 0; s2 < 9; s2++) {
      var sy = y0 + 18 + s2 * (y1 - y0 - 30) / 8;
      ell(c, xEdge + dir * 6 + 16, sy, 30, 7, 'rgba(110,70,35,0.28)');
    }
  }
  /* a wavy horizontal bank along a top or bottom edge */
  function bankH(c, x0, x1, yEdge, dir, seed, tones) {
    for (var b = 0; b < 3; b++) {
      var pts = [], steps = 16, i, t, wob;
      for (i = 0; i <= steps; i++) {
        t = i / steps;
        wob = Math.sin(seed + i * 1.9 + b * 1.3) * 6 + Math.sin(seed + i * 0.8) * 4;
        pts.push([x0 + t * (x1 - x0), yEdge + dir * (17 - b * 8 + wob)]);
      }
      for (i = steps; i >= 0; i--) {           /* wavy inner edge too */
        t = i / steps;
        wob = Math.sin(seed + 6 + i * 1.5 + b) * 10;
        pts.push([x0 + t * (x1 - x0), yEdge - dir * (30 - b * 7 + wob)]);
      }
      poly(c, pts, tones[b]);
    }
  }
  /* salt-grass tufts + water streaks crossing a border line */
  function crossGrass(c, x0, x1, y, n, seed) {
    for (var i = 0; i < n; i++) {
      var gx = x0 + (x1 - x0) * ((i * 37 + seed) % 100) / 100;
      var gy = y + ((i * 53 + seed) % 41) - 20;
      for (var k = -1; k <= 1; k++)
        curve(c, [[gx, gy + 16], [gx + k * 5, gy - 6],
          [gx + k * 11, gy - 24 - (i % 4) * 5]], 3,
          (i + k) % 3 ? '#5d7a3a' : '#87a04e');
    }
  }
  function crossWater(c, x, y0, y1, n, seed, dir) {
    dir = dir || 1;
    for (var i = 0; i < n; i++) {
      var wy = y0 + (y1 - y0) * ((i * 41 + seed) % 100) / 100;
      var xa = dir > 0 ? x - 52 : x - 58, xb = dir > 0 ? x + 58 : x + 2;
      curve(c, [[xa, wy], [(xa + xb) / 2, wy + 7], [xb, wy - 3]], 5, '#8fb4bc');
      curve(c, [[xa + 12, wy - 3], [(xa + xb) / 2, wy + 3], [xb - 12, wy - 5]], 2.4, '#cfe4e2');
    }
  }
  function cracks(c, x, y, w, n, seed) {
    for (var i = 0; i < n; i++) {
      var cx = x + ((i * 67 + seed) % 100) / 100 * w;
      var cy = y + ((i * 43 + seed) % 90);
      curve(c, [[cx, cy], [cx + 26, cy + 9], [cx + 56, cy + 3]], 2.2, '#f7ecc8');
      curve(c, [[cx + 8, cy + 12], [cx + 30, cy + 18], [cx + 48, cy + 14]], 1.8, '#9a6c3a');
    }
  }

  /* foreground lip: wavy top edge, base flush with the headline band */
  function bottomLip(c, x0, x1, seed, tones) {
    for (var b = 0; b < 3; b++) {
      var pts = [], steps = 18, i, t, wob;
      for (i = 0; i <= steps; i++) {
        t = i / steps;
        wob = Math.sin(seed + i * 1.8 + b * 1.2) * 12 + Math.sin(seed + i * 0.7) * 7;
        pts.push([x0 + t * (x1 - x0), 648 - (52 - b * 16 + wob)]);
      }
      pts.push([x1, 648]); pts.push([x0, 648]);
      poly(c, pts, tones[b]);
    }
  }
  /* ---- CLIMAX slab (was rect x398-942, y345-648) ---- */
  function climaxGround(c) {
    bankV(c, 398, 348, 646, -1, 3);            /* left edge into the flats */
    bankV(c, 942, 352, 644, 1, 7, 3);             /* right edge, clear of panel */
    bankH(c, 392, 638, 345, -1, 5,
      ['#ecd2a0', '#dfbc82', '#cda468']);      /* top bank, left of the pills */
    bankH(c, 864, 946, 345, -1, 11,
      ['#ecd2a0', '#dfbc82', '#cda468']);      /* top bank, right of the pills */
    bottomLip(c, 388, 948, 9, ['#a87c48', '#8f6535', '#7d5527']);
    /* interior breaks: no flat field left to read as a slab */
    cracks(c, 420, 392, 480, 16, 21);
    cracks(c, 430, 500, 460, 12, 47);
    crossWater(c, 398, 400, 620, 6, 13);       /* water crossing left border */
    crossWater(c, 942, 430, 610, 4, 29, -1);       /* and the right border */
    crossGrass(c, 372, 452, 430, 9, 17);
    crossGrass(c, 380, 470, 596, 8, 31);
    crossGrass(c, 872, 944, 560, 7, 41);
    crossGrass(c, 430, 900, 612, 12, 53);      /* grass along the foreground lip */
    for (var i = 0; i < 8; i++)                /* puddle tongues over the lip */
      ell(c, 470 + i * 58, 636 + (i % 3) * 5, 34, 8, i % 2 ? '#8fb4bc' : '#a9c8cc');
    grain(c, 356, 316, 592, 332, 520, 32101);
  }

  /* ---- TROPHY slab (was rect x395-878, y350-648) ---- */
  function trophyGround(c) {
    bankV(c, 395, 352, 646, -1, 13);
    bankV(c, 878, 356, 644, 1, 17, 2);            /* right edge, clear of panel */
    bankH(c, 390, 574, 350, -1, 19,
      ['#f0d6a4', '#e4c288', '#d3ac6e']);      /* top bank left of the house */
    bankH(c, 756, 882, 350, -1, 23,
      ['#f0d6a4', '#e4c288', '#d3ac6e']);      /* top bank right of the house */
    bottomLip(c, 386, 882, 27, ['#b08850', '#97703c', '#86602f']);
    c.fillStyle = '#ecd9b4'; c.fillRect(578, 352, 172, 128);
    c.fillStyle = '#dfc69c'; c.fillRect(700, 352, 50, 128);
    poly(c, [[640, 480], [640, 408], [664, 388], [688, 408], [688, 480]], '#6a4526');
    ell(c, 680, 440, 4, 4, '#d9a83c');
    c.fillStyle = '#f7d98a'; c.fillRect(596, 388, 34, 42);
    c.strokeStyle = '#6a4526'; c.lineWidth = 3; c.strokeRect(596, 388, 34, 42);
    curve(c, [[596, 409], [613, 409], [630, 409]], 3, '#6a4526');
    for (var st = 0; st < 7; st++)
      ell(c, 590 + st * 24, 486, 13, 8, st % 2 ? '#c9b48c' : '#b89a6c');
    cracks(c, 418, 410, 420, 14, 33);
    cracks(c, 428, 512, 400, 11, 59);
    crossWater(c, 395, 430, 615, 5, 37);
    crossWater(c, 878, 460, 600, 4, 43, -1);
    crossGrass(c, 368, 448, 452, 8, 61);
    crossGrass(c, 376, 462, 600, 8, 67);
    crossGrass(c, 812, 880, 540, 7, 71);
    crossGrass(c, 430, 840, 614, 11, 73);
    for (var i = 0; i < 7; i++)
      ell(c, 478 + i * 56, 638 + (i % 3) * 4, 32, 8, i % 2 ? '#a9c8cc' : '#8fb4bc');
    grain(c, 354, 320, 528, 328, 480, 32102);
  }

  G.sceneClimax = function (c) { prevClimax(c); climaxGround(c); };
  G.sceneTrophy = function (c) { prevTrophy(c); trophyGround(c); };
})();
