/* THE SALT LEDGER — drawing the flats. Identity held across all four
   frames: morning after rain, sun low LEFT, shadows long to the RIGHT,
   saturated salt/turquoise/mud/roof-red/flag-yellow, three depth
   layers with atmospheric perspective, seeded hand-drawn grain. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  var D = SL.draw = SL.draw || {};
  D.PAL = {
    skyTop: '#7fc4d8', skyMid: '#cfe8dd', skyLow: '#f7dfae', sun: '#fff3c4', sunCore: '#ffe89a',
    farShore: '#8fb4bd', farRoof: '#b06a5e', saltFar: '#d9a75e', saltMid: '#df9f4e', saltNear: '#e8a94f',
    saltShadow: '#b97a35', crust: '#fff3d0', waterDeep: '#0a5c58', water: '#0f8578', waterLight: '#2fbfa8',
    mud: '#9c4a30', mudDark: '#6e2f1e', mudPink: '#c96a4a',
    roof: '#b83a2e', roofDark: '#8c2a20', wall: '#fdf3dc', wallShade: '#ecd9b4',
    flag: '#e8b64c', flagDark: '#c98a1b', ink: '#2b1d12',
    teal: '#14666b', tealDark: '#0c3f43', cream: '#fff6e0'
  };
  /* Deterministic grain: same flats every frame, no flicker. */
  D.rng = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  D.rr = function (ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2); ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  D.text = function (ctx, str, x, y, size, colour, align, weight, font) {
    ctx.font = (weight || '700') + ' ' + size + 'px ' + (font || 'Georgia, serif');
    ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = colour; ctx.fillText(str, x, y);
  };
  D.textShadow = function (ctx, str, x, y, size, colour, align, weight) {
    ctx.font = (weight || '800') + ' ' + size + 'px Georgia, serif';
    ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(43,29,18,0.55)'; ctx.fillText(str, x + 2, y + 3);
    ctx.fillStyle = colour; ctx.fillText(str, x, y);
  };
  /* Long shadow to the right, from the low left sun. */
  D.longShadow = function (ctx, x, y, w, h, alpha) {
    ctx.save(); ctx.fillStyle = 'rgba(90,58,40,' + (alpha || 0.28) + ')';
    ctx.beginPath();
    ctx.ellipse(x + w * 0.85, y + h * 0.12, w, h, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  D.sky = function (ctx, W, horizon) {
    var g = ctx.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, D.PAL.skyTop);
    g.addColorStop(0.55, D.PAL.skyMid);
    g.addColorStop(1, D.PAL.skyLow);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, horizon + 2);
    /* Sun low on the left, with a warm halo. */
    var sx = W * 0.13, sy = horizon - 118;
    var halo = ctx.createRadialGradient(sx, sy, 8, sx, sy, 240);
    halo.addColorStop(0, 'rgba(255,243,196,0.95)');
    halo.addColorStop(0.25, 'rgba(255,232,154,0.55)');
    halo.addColorStop(1, 'rgba(255,232,154,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(sx - 260, sy - 260, 520, 520);
    ctx.fillStyle = D.PAL.sun;
    ctx.beginPath(); ctx.arc(sx, sy, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = D.PAL.sunCore;
    ctx.beginPath(); ctx.arc(sx, sy, 34, 0, Math.PI * 2); ctx.fill();
    /* Rain-washed clouds, lit from the left. */
    var rnd = D.rng(41);
    for (var i = 0; i < 9; i++) {
      var cx = 120 + rnd() * (W - 200), cy = 26 + rnd() * (horizon - 150);
      var cw = 90 + rnd() * 190;
      ctx.fillStyle = 'rgba(255,252,244,0.88)';
      for (var j = 0; j < 5; j++) {
        ctx.beginPath();
        ctx.ellipse(cx + (j - 2) * cw * 0.22, cy + Math.sin(j * 1.7) * 7,
          cw * (0.30 - Math.abs(j - 2) * 0.045), 15 + rnd() * 9, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(190,170,150,0.35)';
      ctx.beginPath();
      ctx.ellipse(cx + 14, cy + 15, cw * 0.42, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    /* Gulls. */
    ctx.strokeStyle = 'rgba(43,29,18,0.65)';
    ctx.lineWidth = 2;
    for (var k = 0; k < 7; k++) {
      var gx = 300 + rnd() * 820, gy = 44 + rnd() * 110, s = 7 + rnd() * 6;
      ctx.beginPath();
      ctx.moveTo(gx - s, gy); ctx.quadraticCurveTo(gx - s / 2, gy - s * 0.7, gx, gy);
      ctx.quadraticCurveTo(gx + s / 2, gy - s * 0.7, gx + s, gy);
      ctx.stroke();
    }
  };
  /* Far shore: pale blue ridge, tiny red roofs, atmospheric perspective. */
  D.farShore = function (ctx, W, horizon, seed) {
    var rnd = D.rng(seed || 7);
    ctx.fillStyle = D.PAL.farShore;
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    for (var x = 0; x <= W; x += 64) {
      ctx.lineTo(x, horizon - 16 - Math.sin(x / 230 + 1.2) * 13 - rnd() * 8);
    }
    ctx.lineTo(W, horizon);
    ctx.closePath(); ctx.fill();
    for (var i = 0; i < 26; i++) {
      var hx = rnd() * W, hy = horizon - 14 - rnd() * 16, hw = 14 + rnd() * 22;
      ctx.fillStyle = 'rgba(253,243,220,0.85)';
      ctx.fillRect(hx, hy, hw, 9);
      ctx.fillStyle = D.PAL.farRoof;
      ctx.beginPath();
      ctx.moveTo(hx - 2, hy); ctx.lineTo(hx + hw / 2, hy - 8); ctx.lineTo(hx + hw + 2, hy);
      ctx.closePath(); ctx.fill();
    }
  };
  /* The salt ground from horizon to the bottom edge, in perspective bands
     with wobbling pool channels of deep turquoise and rose mud banks. */
  D.ground = function (ctx, W, H, horizon, seed) {
    var g = ctx.createLinearGradient(0, horizon, 0, H);
    g.addColorStop(0, D.PAL.saltFar);
    g.addColorStop(0.45, D.PAL.saltMid);
    g.addColorStop(1, D.PAL.saltNear);
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, W, H - horizon);
    var rnd = D.rng(seed || 99);
    /* SATURATED PATCHWORK PANS cover most of the ground: big irregular
       turquoise / rose-mud / deep-ochre fields in perspective rows,
       each with a dark wet rim and a lit left edge (sun low left). */
    var panCols = ['#0f8578', '#c96a4a', '#d98a2e', '#0a6e66', '#b85438', '#e0a83c'];
    for (var row = 0; row < 7; row++) {
      var rt = row / 7, ry = horizon + (H - horizon) * Math.pow(rt, 1.55);
      var rh = (H - horizon) * (Math.pow((row + 1) / 7, 1.55) - Math.pow(rt, 1.55)) + 26;
      var cols = 5 - Math.floor(row / 3);
      for (var cI = 0; cI < cols; cI++) {
        var cw2 = W / cols, cx2 = cI * cw2 + (rnd() - 0.5) * 60;
        ctx.fillStyle = panCols[(row * 2 + cI * 3 + Math.floor(rnd() * 2)) % 6];
        ctx.globalAlpha = 0.82;
        ctx.beginPath();
        ctx.moveTo(cx2 - 14, ry + rnd() * 12);
        ctx.lineTo(cx2 + cw2 * 0.55, ry - 8 + rnd() * 14);
        ctx.lineTo(cx2 + cw2 + 18, ry + rh * 0.35);
        ctx.lineTo(cx2 + cw2 * 0.72, ry + rh + 14);
        ctx.lineTo(cx2 - 24, ry + rh * 0.8);
        ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 0.5; ctx.strokeStyle = '#5e3418'; ctx.lineWidth = 2 + rt * 4;
        ctx.stroke(); ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(255,243,196,0.75)'; ctx.lineWidth = 2 + rt * 3;
        ctx.beginPath(); ctx.moveTo(cx2 - 10, ry + 6); ctx.lineTo(cx2 + cw2 * 0.5, ry - 4); ctx.stroke();
      }
    }
    /* Faint crust seams only — no pale grid. */
    ctx.strokeStyle = 'rgba(94,52,24,0.13)';
    for (var i = 1; i < 8; i++) {
      var t = i / 8, y = horizon + (H - horizon) * t * t;
      ctx.lineWidth = 1 + t * 2;
      ctx.beginPath();
      for (var x = 0; x <= W; x += 64) {
        var yy = y + Math.sin(x / 170 + i * 2.1) * (2 + t * 6);
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    /* Turquoise shallows: elongated pools with lit left edges. */
    for (var p = 0; p < 26; p++) {
      var pt = 0.08 + rnd() * 0.9;
      var py = horizon + (H - horizon) * pt * pt + 14;
      var px = rnd() * W;
      var pw = (70 + rnd() * 220) * (0.35 + pt);
      D.pool(ctx, px, py, pw, pw * 0.17, rnd);
    }
    /* Rose-brown mud banks, opaque and wide. */
    for (var m = 0; m < 16; m++) {
      var mt = 0.15 + rnd() * 0.85;
      var my = horizon + (H - horizon) * mt * mt + 20;
      var mx = rnd() * W, mw = (110 + rnd() * 260) * (0.3 + mt);
      ctx.fillStyle = m % 2 ? D.PAL.mudPink : D.PAL.mud;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.ellipse(mx, my, mw / 2, mw * 0.085, 0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    /* Salt grain, denser and bigger in the foreground. */
    for (var n = 0; n < 900; n++) {
      var gt = Math.pow(rnd(), 0.6);
      var gy2 = horizon + (H - horizon) * gt;
      var gx2 = rnd() * W;
      var gs = 0.8 + gt * 2.6;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,248,230,0.8)' : 'rgba(211,175,120,0.55)';
      ctx.fillRect(gx2, gy2, gs * 1.8, gs);
    }
    /* Wet sheen streaks catching the left sun. */
    ctx.fillStyle = 'rgba(255,243,196,0.20)';
    for (var wI = 0; wI < 12; wI++) {
      var wt = 0.2 + rnd() * 0.8;
      var wy = horizon + (H - horizon) * wt;
      ctx.beginPath();
      ctx.ellipse(rnd() * W * 0.7, wy, 60 + rnd() * 130, 4 + wt * 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  D.pool = function (ctx, x, y, w, h, rnd) {
    rnd = rnd || D.rng(5);
    var g = ctx.createLinearGradient(x, y - h, x, y + h);
    g.addColorStop(0, D.PAL.waterLight);
    g.addColorStop(0.45, D.PAL.water);
    g.addColorStop(1, D.PAL.waterDeep);
    ctx.fillStyle = g;
    ctx.beginPath();
    var steps = 14;
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      var wob = 1 + Math.sin(a * 3 + x) * 0.10;
      var px = x + Math.cos(a) * w * 0.5 * wob;
      var py = y + Math.sin(a) * h * 0.5 * wob;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    /* Sun glitter on the left rim. */
    ctx.strokeStyle = 'rgba(255,243,196,0.85)';
    ctx.lineWidth = Math.max(1.5, h * 0.10);
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.47, h * 0.44, 0, Math.PI * 0.75, Math.PI * 1.45);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (var j = 0; j < 5; j++) {
      ctx.fillRect(x - w * 0.4 + rnd() * w * 0.5, y - h * 0.25 + rnd() * h * 0.4,
        6 + rnd() * 16, 1.6);
    }
  };
  /* A road painted ON the ground: a perspective ribbon through points,
     width growing toward the viewer, with edge stones and wheel ruts. */
  D.groundRoad = function (ctx, pts, colour, dark, opts) {
    opts = opts || {};
    var i, p;
    function ribbon(dx, dy, grow) {
      ctx.beginPath();
      for (i = 0; i < pts.length; i++) { p = pts[i];
        if (i === 0) ctx.moveTo(p.x - p.w / 2 - grow + dx, p.y + dy);
        else ctx.lineTo(p.x - p.w / 2 - grow + dx, p.y + dy); }
      for (i = pts.length - 1; i >= 0; i--) { p = pts[i];
        ctx.lineTo(p.x + p.w / 2 + grow + dx, p.y + dy); }
      ctx.closePath();
    }
    /* Long cast shadow to the RIGHT, same sun as every object. */
    ctx.fillStyle = 'rgba(70,38,20,0.38)'; ribbon(18, 9, 3); ctx.fill();
    /* Dark packed-earth bed under the coloured trail. */
    ctx.fillStyle = dark; ribbon(0, 0, 7); ctx.fill();
    /* Trail body, saturated, near-opaque. */
    ctx.fillStyle = colour;
    ctx.globalAlpha = opts.alpha == null ? 0.96 : opts.alpha;
    ribbon(0, 0, 0); ctx.fill(); ctx.globalAlpha = 1;
    /* Twin dark wheel ruts + pale worn centre line. */
    [-0.27, 0.27].forEach(function (off) {
      ctx.strokeStyle = 'rgba(43,24,12,0.78)';
      ctx.beginPath();
      pts.forEach(function (q, j) { var x = q.x + off * q.w;
        if (j === 0) ctx.moveTo(x, q.y); else ctx.lineTo(x, q.y); });
      ctx.lineWidth = Math.max(2.5, pts[0].w * 0.055); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,246,224,0.55)';
      ctx.beginPath();
      pts.forEach(function (q, j) { var x = q.x + off * q.w + 3;
        if (j === 0) ctx.moveTo(x, q.y - 2); else ctx.lineTo(x, q.y - 2); });
      ctx.lineWidth = Math.max(1.2, pts[0].w * 0.02); ctx.stroke();
    });
    /* Bold dark edges both sides — a trail, not a ribbon. */
    [-0.5, 0.5].forEach(function (off) {
      ctx.strokeStyle = dark; ctx.beginPath();
      pts.forEach(function (q, j) { var x = q.x + off * q.w;
        if (j === 0) ctx.moveTo(x, q.y); else ctx.lineTo(x, q.y); });
      ctx.lineWidth = Math.max(3, pts[0].w * 0.06); ctx.stroke();
    });
    /* Marker posts with route-colour flags + edge stones. */
    var rnd = D.rng(opts.seed || 31);
    for (i = 0; i < pts.length; i++) {
      p = pts[i];
      if (i === 1 && p.w > 34) D.flagPole(ctx, p.x - p.w * 0.66, p.y, Math.max(24, p.w * 0.5), colour);
      [-1, 1].forEach(function (side) {
        var sx = p.x + side * p.w * 0.55, sy = p.y + (rnd() - 0.5) * 8;
        var ss = Math.max(3, p.w * 0.085);
        ctx.fillStyle = 'rgba(70,38,20,0.45)';
        ctx.beginPath(); ctx.ellipse(sx + ss * 1.4, sy + ss * 0.4, ss, ss * 0.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff3d0';
        ctx.beginPath(); ctx.ellipse(sx, sy, ss, ss * 0.62, 0, 0, Math.PI * 2); ctx.fill();
      });
    }
  };
  /* The dissolving road behind the wheels: cracks, bubbling brine,
     collapsed slabs, red warning flags, water swallowing the ribbon. */
  D.dissolvingRoad = function (ctx, pts, t) {
    t = t == null ? 0.6 : t;
    D.groundRoad(ctx, pts, '#d9c9a3', '#8a6b45', { alpha: 0.95, seed: 77 });
    var rnd = D.rng(1234);
    var i, p;
    /* Collapsed slabs, dropped and tilted into brine, offset sideways. */
    for (i = 0; i < pts.length; i++) {
      p = pts[i];
      var f = i / Math.max(1, pts.length - 1);
      if (f < 0.15) continue;
      for (var sI = 0; sI < 2; sI++) {
        ctx.save();
        ctx.translate(p.x + (rnd() - 0.5) * p.w * 0.75, p.y + (rnd() - 0.5) * 22 + 6);
        ctx.rotate((rnd() - 0.5) * 0.85);
        ctx.fillStyle = 'rgba(70,38,20,0.5)';
        var sw = p.w * (0.4 + rnd() * 0.34), sh = p.w * 0.19;
        ctx.fillRect(-sw / 2 + 7, -sh / 2 + 6, sw, sh);
        ctx.fillStyle = i % 2 ? '#f7e7bd' : '#e8c98d';
        ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
        ctx.strokeStyle = '#2b1a0e'; ctx.lineWidth = 2.4;
        ctx.strokeRect(-sw / 2, -sh / 2, sw, sh);
        ctx.fillStyle = 'rgba(10,92,88,0.9)';
        ctx.fillRect(-sw / 2, sh * 0.12, sw, sh * 0.38);
        ctx.restore();
      }
    }
    /* BLACK cracks radiating across the dead road. */
    ctx.strokeStyle = '#1c1008';
    for (i = 0; i < 44; i++) {
      var seg = pts[Math.floor(rnd() * pts.length)];
      var cx = seg.x + (rnd() - 0.5) * seg.w * 0.85, cy = seg.y + (rnd() - 0.5) * 30;
      var len = 22 + rnd() * seg.w * 0.65;
      ctx.lineWidth = 2.6 + rnd() * 3.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      var ang = rnd() * Math.PI * 2;
      for (var j = 0; j < 4; j++) {
        ang += (rnd() - 0.5) * 1.1;
        cx += Math.cos(ang) * len / 4;
        cy += Math.sin(ang) * len / 9;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }
    /* Bubbling brine pools eating the road: white foam rings + fizz. */
    for (i = 0; i < 16; i++) {
      var bp = pts[Math.floor(rnd() * pts.length)];
      var bx = bp.x + (rnd() - 0.5) * bp.w * 0.7;
      var by = bp.y + (rnd() - 0.5) * 32;
      D.pool(ctx, bx, by, bp.w * (0.5 + rnd() * 0.55), bp.w * 0.16, rnd);
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(bx, by, bp.w * 0.3, bp.w * 0.065, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      for (var b = 0; b < 12; b++) {
        ctx.beginPath();
        ctx.arc(bx + (rnd() - 0.5) * bp.w * 0.55, by + (rnd() - 0.5) * 12 - rnd() * 7,
          2 + rnd() * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    /* Red warning flags along the dead road. */
    for (i = 1; i < pts.length; i += 2) {
      p = pts[i];
      D.flagPole(ctx, p.x - p.w * 0.62, p.y, Math.max(16, p.w * 0.55), '#c94f36');
    }
  };
  D.flagPole = function (ctx, x, y, h, colour) {
    D.longShadow(ctx, x, y, h * 0.55, h * 0.07, 0.30);
    ctx.strokeStyle = '#6b4226';
    ctx.lineWidth = Math.max(2, h * 0.045);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
    var fw = h * 0.62, fh = h * 0.30;
    ctx.fillStyle = colour || D.PAL.flag;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.quadraticCurveTo(x + fw * 0.55, y - h + fh * 0.18, x + fw, y - h + fh * 0.42);
    ctx.quadraticCurveTo(x + fw * 0.5, y - h + fh * 0.72, x, y - h + fh);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath();
    ctx.moveTo(x + fw * 0.45, y - h + fh * 0.10);
    ctx.quadraticCurveTo(x + fw * 0.75, y - h + fh * 0.30, x + fw, y - h + fh * 0.42);
    ctx.quadraticCurveTo(x + fw * 0.7, y - h + fh * 0.62, x + fw * 0.45, y - h + fh * 0.8);
    ctx.closePath(); ctx.fill();
  };
  D.reeds = function (ctx, x, y, h, seed) {
    var rnd = D.rng(seed || 55);
    for (var i = 0; i < 14; i++) {
      var rx = x + (rnd() - 0.5) * h * 0.9;
      var rh = h * (0.65 + rnd() * 0.5);
      var lean = (rnd() - 0.3) * h * 0.16;
      ctx.strokeStyle = i % 3 ? '#5d8a3c' : '#7fa653';
      ctx.lineWidth = Math.max(1.6, h * 0.028);
      ctx.beginPath();
      ctx.moveTo(rx, y);
      ctx.quadraticCurveTo(rx + lean * 0.4, y - rh * 0.6, rx + lean, y - rh);
      ctx.stroke();
      if (i % 4 === 0) {
        ctx.fillStyle = '#6b4226';
        ctx.beginPath();
        ctx.ellipse(rx + lean, y - rh, h * 0.035, h * 0.11, lean / h, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
})();
