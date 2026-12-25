/* v3.30 — TRUE one-point perspective salt world (engine).
   Mechanism copied, content ours: a salt causeway trapezoid converges to
   ONE vanishing point; slabs, posts, figures and houses shrink with depth;
   far things pale into blue-grey air; one left sun throws every shadow
   long to the right. Bright salt world, hand grain, named human moment. */
(function () {
  'use strict';
  var W = 1280, H = 720;
  var VP = { x: 515, y: 398 };          /* vanishing point, 55% of frame */
  var ROAD_BOT = 648, ROAD_HW = 368;    /* causeway half-width at bottom */
  var seed = 33030;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function rr(a, b) { return a + rnd() * (b - a); }
  /* depth f: 0 = foreground bottom, 1 = horizon. Rows bunch near horizon. */
  function depthY(f) { return ROAD_BOT - (ROAD_BOT - VP.y) * Math.pow(f, 0.55); }
  function roadHW(y) {
    var t = (ROAD_BOT - y) / (ROAD_BOT - VP.y);
    return ROAD_HW + (20 - ROAD_HW) * t;
  }
  function roadX(y, side) { return VP.x + side * roadHW(y); }
  /* point on a line converging to the VP: bx = x at bottom, f = depth */
  function conv(bx, f) {
    var y = depthY(f);
    return { x: bx + (VP.x - bx) * Math.pow(f, 0.55), y: y };
  }
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.5; c.stroke(); }
  }
  function mix(a, b, t) { /* hex lerp, for atmospheric paling */
    function ch(s, i) { return parseInt(s.substr(i, 2), 16); }
    var r = Math.round(ch(a, 1) + (ch(b, 1) - ch(a, 1)) * t);
    var g = Math.round(ch(a, 3) + (ch(b, 3) - ch(a, 3)) * t);
    var bl = Math.round(ch(a, 5) + (ch(b, 5) - ch(a, 5)) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }
  var AIR = '#b9c9c9'; /* far air colour everything pales toward */
  function sky(c, warm) {
    var g = c.createLinearGradient(0, 44, 0, VP.y + 30);
    g.addColorStop(0, warm ? '#eec98f' : '#8fb8c4');
    g.addColorStop(0.55, '#f6e7c4');
    g.addColorStop(1, '#fbf0d2');
    c.fillStyle = g; c.fillRect(0, 44, W, VP.y - 44 + 30);
    /* left sun + glow: the one light source for the whole world */
    var sg = c.createRadialGradient(150, 150, 10, 150, 150, 260);
    sg.addColorStop(0, 'rgba(255,214,130,0.85)');
    sg.addColorStop(1, 'rgba(255,214,130,0)');
    c.fillStyle = sg; c.fillRect(0, 44, 560, 380);
    c.fillStyle = '#ffd98c';
    c.beginPath(); c.arc(150, 150, 42, 0, 7); c.fill();
    c.strokeStyle = 'rgba(190,130,60,0.55)'; c.lineWidth = 2; c.stroke();
    /* clouds: flat-bottomed puffs, paler with height */
    seed = 771;
    for (var i = 0; i < 9; i++) {
      var cx = rr(60, 920), cy = rr(84, 300), s = rr(0.55, 1.25);
      c.fillStyle = 'rgba(255,250,238,' + (0.5 + 0.3 * s) + ')';
      [[0, 0, 58], [-46, 8, 40], [48, 9, 44], [4, -20, 42]].forEach(function (p) {
        c.beginPath();
        c.ellipse(cx + p[0] * s, cy + p[1] * s, p[2] * s, p[2] * 0.42 * s, 0, 0, 7);
        c.fill();
      });
    }
    /* birds */
    c.strokeStyle = 'rgba(70,80,90,0.7)'; c.lineWidth = 2;
    [[700, 130], [748, 112], [330, 104]].forEach(function (b) {
      c.beginPath();
      c.moveTo(b[0] - 11, b[1]); c.quadraticCurveTo(b[0] - 3, b[1] - 7, b[0], b[1]);
      c.quadraticCurveTo(b[0] + 4, b[1] - 7, b[0] + 12, b[1]); c.stroke();
    });
    /* distant hills on the horizon, blue-grey air */
    poly(c, [[0, VP.y], [0, 352], [180, 322], [340, 356], [470, 338], [VP.x, VP.y]], 'rgba(140,165,168,0.55)');
    poly(c, [[VP.x, VP.y], [640, 340], [800, 366], [960, 336], [W, 368], [W, VP.y]], 'rgba(155,175,172,0.5)');
  }
  /* Salt pans: facet quads whose rows and columns all converge to the VP.
     Left facets catch the sun, right facets sit in shade — one light. */
  function pans(c, wet) {
    var rows = [0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.83, 0.93, 1];
    var colsL = [-420, -160, 60, 250];       /* bottom x of converging lines */
    var colsR = [800, 1010, 1240, 1520];
    seed = wet ? 991 : 555;
    function band(cols, left) {
      for (var r = 0; r < rows.length - 1; r++) {
        for (var k = 0; k < cols.length - 1; k++) {
          var a = conv(cols[k], rows[r]), b = conv(cols[k + 1], rows[r]);
          var d = conv(cols[k + 1], rows[r + 1]), e = conv(cols[k], rows[r + 1]);
          var far = rows[r + 1];
          var base = left
            ? ((r + k) % 2 ? '#e6c48c' : '#d2a868')
            : ((r + k) % 2 ? '#cfa66e' : '#b98a52');
          if (wet && (r + k) % 3 === 0) base = '#b98d5f';
          var col = mix(base.length === 7 ? base : '#d8b98a', AIR, far * 0.55);
          poly(c, [[a.x, a.y], [b.x, b.y], [d.x, d.y], [e.x, e.y]], col, 'rgba(150,110,64,0.35)', 1.2);
        }
      }
    }
    band(colsL, true); band(colsR, false);
    /* brine channels hugging both road edges, narrowing to the VP */ [-1, 1].forEach(function (side) {
      var pts1 = [], pts2 = [];
      for (var i = 0; i <= 8; i++) {
        var f = i / 8, y = depthY(f);
        pts1.push([roadX(y, side) + side * 6, y]);
        pts2.unshift([roadX(y, side) + side * (6 + 30 * (1 - f)), y]);
      }
      poly(c, pts1.concat(pts2), wet ? 'rgba(52,118,132,0.85)' : 'rgba(72,140,148,0.7)');
    });
  }
  /* The causeway itself: trapezoid to the VP, 8 slab rows shrinking with
     depth (measurable scale steps), centre seam, cracks, edge stones. */
  function causeway(c, wet) {
    poly(c, [[roadX(ROAD_BOT, -1), ROAD_BOT], [roadX(ROAD_BOT, 1), ROAD_BOT], [VP.x + 20, VP.y], [VP.x - 20, VP.y]],
      wet ? '#dcc096' : '#f3e2b8');
    var rows = [0, 0.13, 0.27, 0.41, 0.55, 0.69, 0.82, 0.93, 1];
    seed = 4242;
    for (var r = 0; r < rows.length - 1; r++) {
      var y0 = depthY(rows[r]), y1 = depthY(rows[r + 1]);
      var far = rows[r + 1];
      [-1, 1].forEach(function (side) {
        var x0a = side < 0 ? roadX(y0, -1) : VP.x, x0b = side < 0 ? VP.x : roadX(y0, 1);
        var x1a = side < 0 ? roadX(y1, -1) : VP.x, x1b = side < 0 ? VP.x : roadX(y1, 1);
        var base = (r % 2 === 0) === (side < 0) ? '#f8ecc8' : '#d9ae72';
        if (wet && r < 3) base = '#c8a06c';
        poly(c, [[x0a, y0], [x0b, y0], [x1b, y1], [x1a, y1]],
          mix(base, AIR, far * 0.45), 'rgba(122,84,40,0.75)', 2.2);
      });
      /* cracks + salt sparkle on near slabs */
      if (r < 5) for (var k = 0; k < 5; k++) {
        var cx = rr(roadX(y0, -1) + 30, roadX(y0, 1) - 30);
        c.strokeStyle = 'rgba(150,110,64,0.4)'; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(cx, y0 - 4);
        c.lineTo(cx + rr(-26, 26), (y0 + y1) / 2); c.stroke();
      }
    }
    /* converging edge lines, drawn last so they read at 300px */ [-1, 1].forEach(function (side) {
      c.strokeStyle = '#7c5228'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(roadX(ROAD_BOT, side), ROAD_BOT);
      c.lineTo(VP.x + side * 20, VP.y); c.stroke();
      c.strokeStyle = 'rgba(255,252,240,0.8)'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(roadX(ROAD_BOT, side) - side * 7, ROAD_BOT);
      c.lineTo(VP.x + side * 15, VP.y); c.stroke();
    });
    /* marker posts down both edges, shrinking to the VP, long shadows */ [0.06, 0.3, 0.52, 0.72, 0.88].forEach(function (f) {
      [-1, 1].forEach(function (side) {
        var y = depthY(f), x = roadX(y, side) + side * 16 * (1 - f);
        var h = 64 * (1 - f) + 7;
        shadow(c, x, y, h);
        c.fillStyle = mix('#8a5a34', AIR, f * 0.6);
        c.fillRect(x - h * 0.05, y - h, h * 0.1, h);
        c.fillStyle = mix('#c8452c', AIR, f * 0.6);
        c.beginPath(); c.arc(x, y - h, h * 0.11, 0, 7); c.fill();
      });
    });
  }
  /* One sun, left: every shadow falls right-down, ~1.5x object height. */
  function shadow(c, x, y, h) {
    poly(c, [[x - h * 0.16, y], [x + h * 0.16, y], [x + h * 1.5, y + h * 0.34], [x + h * 1.18, y + h * 0.34]], 'rgba(80,50,26,0.38)');
  }
  /* House with three faces: lit front, shaded side toward the VP, roof
     planes. pale = atmospheric distance 0..1. */
  function house(c, x, y, s, pale, roof, wall) {
    var w = 120 * s, h = 78 * s, dx = 34 * s, dy = -20 * s;
    shadow(c, x + w / 2, y, h * 1.15);
    poly(c, [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y - h + dy], [x + w, y - h]],
      mix('#cbb086', AIR, pale));                                   /* side */
    poly(c, [[x, y], [x + w, y], [x + w, y - h], [x, y - h]],
      mix(wall || '#f4e6c6', AIR, pale), 'rgba(120,84,44,0.6)', 1.6); /* front */
    poly(c, [[x - 8 * s, y - h], [x + w / 2, y - h - 44 * s], [x + w + 8 * s, y - h]],
      mix(roof || '#b5502f', AIR, pale), 'rgba(90,50,30,0.6)', 1.6);  /* roof lit */
    poly(c, [[x + w + 8 * s, y - h], [x + w / 2, y - h - 44 * s], [x + w / 2 + dx, y - h - 44 * s + dy], [x + w + dx + 8 * s, y - h + dy]],
      mix('#8a3d24', AIR, pale));                                   /* roof shade */
    c.fillStyle = mix('#5d3d22', AIR, pale);
    c.fillRect(x + w * 0.42, y - h * 0.62, w * 0.18, h * 0.62);     /* door */
    c.fillStyle = mix('#ffe9a8', AIR, pale);
    c.fillRect(x + w * 0.12, y - h * 0.72, w * 0.16, h * 0.24);     /* windows */
    c.fillRect(x + w * 0.7, y - h * 0.72, w * 0.16, h * 0.24);
    c.strokeStyle = 'rgba(120,84,44,0.7)'; c.lineWidth = 1.4;
    c.strokeRect(x + w * 0.12, y - h * 0.72, w * 0.16, h * 0.24);
    c.strokeRect(x + w * 0.7, y - h * 0.72, w * 0.16, h * 0.24);
  }
  function chapel(c, x, y, s, pale) {
    house(c, x, y, s, pale, '#7d8b96', '#eef0e4');
    var tx = x + 44 * s;
    poly(c, [[tx, y - 118 * s], [tx + 32 * s, y - 118 * s], [tx + 32 * s, y - 196 * s], [tx, y - 196 * s]], mix('#e8ead9', AIR, pale));
    poly(c, [[tx - 5 * s, y - 196 * s], [tx + 16 * s, y - 248 * s], [tx + 37 * s, y - 196 * s]], mix('#5f707c', AIR, pale));
    c.strokeStyle = mix('#5f707c', AIR, pale); c.lineWidth = 3 * s + 1;
    c.beginPath();
    c.moveTo(tx + 16 * s, y - 248 * s); c.lineTo(tx + 16 * s, y - 268 * s);
    c.moveTo(tx + 8 * s, y - 260 * s); c.lineTo(tx + 24 * s, y - 260 * s); c.stroke();
  }
  function windmill(c, x, y, s, pale) {
    shadow(c, x, y, 150 * s);
    poly(c, [[x - 26 * s, y], [x + 26 * s, y], [x + 13 * s, y - 130 * s], [x - 13 * s, y - 130 * s]], mix('#e9dcbc', AIR, pale), 'rgba(120,84,44,0.5)', 1.4);
    poly(c, [[x, y], [x + 26 * s, y], [x + 13 * s, y - 130 * s], [x, y - 130 * s]],
      mix('#c9ab7c', AIR, pale));
    poly(c, [[x - 18 * s, y - 130 * s], [x, y - 168 * s], [x + 18 * s, y - 130 * s]],
      mix('#9a5a36', AIR, pale));
    c.strokeStyle = mix('#7a4c2a', AIR, pale); c.lineWidth = 4 * s + 1;
    for (var i = 0; i < 4; i++) {
      var a = i * Math.PI / 2 + 0.6;
      c.beginPath(); c.moveTo(x, y - 138 * s);
      c.lineTo(x + Math.cos(a) * 74 * s, y - 138 * s + Math.sin(a) * 74 * s); c.stroke();
      var ex = x + Math.cos(a) * 74 * s, ey = y - 138 * s + Math.sin(a) * 74 * s;
      poly(c, [[x, y - 138 * s], [ex, ey], [ex + Math.cos(a + 1.57) * 20 * s, ey + Math.sin(a + 1.57) * 20 * s]],
        mix('#faf4e0', AIR, pale));
    }
  }
  /* Salt sack: top face, lit front, shaded side, fold lines. Plaque only
     when asked — exactly one SALT plaque per frame. */
  function sack(c, x, y, s, plaque) {
    var w = 104 * s, h = 92 * s;
    shadow(c, x, y, h);
    poly(c, [[x - w / 2, y], [x + w * 0.18, y], [x + w * 0.3, y - h * 0.82], [x - w * 0.34, y - h * 0.82]], '#f1e2c2', 'rgba(130,95,55,0.65)', 1.8);
    poly(c, [[x + w * 0.18, y], [x + w / 2, y - h * 0.1], [x + w * 0.42, y - h * 0.74], [x + w * 0.3, y - h * 0.82]], '#d9bd8d', 'rgba(130,95,55,0.65)', 1.8);
    c.fillStyle = '#fbf3da';
    c.beginPath(); c.ellipse(x, y - h * 0.84, w * 0.36, h * 0.13, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(130,95,55,0.7)'; c.lineWidth = 1.8; c.stroke();
    c.strokeStyle = 'rgba(160,120,70,0.55)'; c.lineWidth = 1.4;
    [-0.26, -0.05, 0.14].forEach(function (o) {
      c.beginPath(); c.moveTo(x + w * o, y - h * 0.78);
      c.quadraticCurveTo(x + w * (o - 0.04), y - h * 0.4, x + w * o, y - 4); c.stroke();
    });
    c.strokeStyle = '#a97c46'; c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(x - w * 0.36, y - h * 0.66);
    c.quadraticCurveTo(x, y - h * 0.58, x + w * 0.44, y - h * 0.64); c.stroke();
    if (plaque) {
      c.fillStyle = '#fdf6e0';
      c.fillRect(x - 30 * s, y - h * 0.48, 60 * s, 30 * s);
      c.strokeStyle = '#8a5a34'; c.lineWidth = 1.6;
      c.setLineDash([4, 3]); c.strokeRect(x - 30 * s, y - h * 0.48, 60 * s, 30 * s);
      c.setLineDash([]);
      c.fillStyle = '#6b4423'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = 'bold ' + Math.round(19 * s) + 'px Georgia, serif';
      c.fillText('SALT', x, y - h * 0.48 + 16 * s);
    }
  }
  /* Figure with volume: shaded side face on torso and skirt/legs, lit
     front, hat with crown side, arms as tapered limbs. pose: 'give' arm
     out with letter, 'haul' both arms forward-down, 'raise', 'stand'. */
  function person(c, x, y, h, o) {
    o = o || {};
    var coat = o.coat || '#a63d2a', dark = o.dark || '#7c2a1c';
    var skin = o.skin || '#e8b48c', hat = o.hat || '#5d3d22';
    shadow(c, x, y, h * 0.92);
    var hipY = y - h * 0.46, shY = y - h * 0.78, headR = h * 0.085;
    var headY = shY - headR * 1.25;
    /* legs / skirt */
    if (o.skirt) {
      poly(c, [[x - h * 0.17, y], [x + h * 0.02, y], [x + h * 0.05, hipY], [x - h * 0.1, hipY]], coat, 'rgba(60,30,20,0.5)', 1.6);
      poly(c, [[x + h * 0.02, y], [x + h * 0.19, y], [x + h * 0.11, hipY], [x + h * 0.05, hipY]], dark, 'rgba(60,30,20,0.5)', 1.6);
      if (o.apron) poly(c, [[x - h * 0.11, y - h * 0.03], [x + h * 0.06, y - h * 0.03], [x + h * 0.04, hipY + h * 0.05], [x - h * 0.08, hipY + h * 0.05]], '#f6ecd4');
    } else {
      poly(c, [[x - h * 0.13, y], [x - h * 0.02, y], [x - h * 0.01, hipY], [x - h * 0.1, hipY]], dark);
      poly(c, [[x + h * 0.03, y], [x + h * 0.15, y], [x + h * 0.1, hipY], [x + h * 0.02, hipY]], coat);
    }
    c.fillStyle = '#3d2a1a';
    c.fillRect(x - h * 0.15, y - h * 0.025, h * 0.13, h * 0.03);
    c.fillRect(x + h * 0.03, y - h * 0.025, h * 0.14, h * 0.03);
    /* torso: lit front + shaded side + shoulder top */
    poly(c, [[x - h * 0.13, hipY], [x + h * 0.05, hipY], [x + h * 0.06, shY], [x - h * 0.12, shY]], coat, 'rgba(60,30,20,0.5)', 1.6);
    poly(c, [[x + h * 0.05, hipY], [x + h * 0.16, hipY - h * 0.02], [x + h * 0.15, shY + h * 0.01], [x + h * 0.06, shY]], dark, 'rgba(60,30,20,0.5)', 1.6);
    poly(c, [[x - h * 0.12, shY], [x + h * 0.15, shY + h * 0.01], [x + h * 0.1, shY - h * 0.035], [x - h * 0.07, shY - h * 0.035]],
      o.top || coat);
    if (o.scarf) {
      poly(c, [[x - h * 0.09, shY - h * 0.01], [x + h * 0.1, shY], [x + h * 0.06, shY + h * 0.13], [x - h * 0.05, shY + h * 0.12]],
        o.scarf);
    }
    /* arms */
    function arm(sx, sy, ex, ey, col) {
      var wdt = h * 0.045;
      var dx = ex - sx, dy = ey - sy, L = Math.hypot(dx, dy) || 1;
      var nx = -dy / L * wdt, ny = dx / L * wdt;
      poly(c, [[sx + nx, sy + ny], [sx - nx, sy - ny], [ex - nx * 0.7, ey - ny * 0.7], [ex + nx * 0.7, ey + ny * 0.7]], col, 'rgba(60,30,20,0.45)', 1.3);
      c.fillStyle = skin;
      c.beginPath(); c.arc(ex, ey, h * 0.032, 0, 7); c.fill();
    }
    var dir = o.dir || 1;
    if (o.pose === 'give') {
      arm(x + dir * h * 0.1, shY + h * 0.04, x + dir * h * 0.34, shY + h * 0.16, coat);
      arm(x - dir * h * 0.1, shY + h * 0.04, x - dir * h * 0.2, hipY + h * 0.06, dark);
      /* the letter in her hand */
      c.save();
      c.translate(x + dir * h * 0.4, shY + h * 0.15); c.rotate(dir * -0.12);
      c.fillStyle = '#fdf6e0'; c.fillRect(-h * 0.09, -h * 0.06, h * 0.18, h * 0.12);
      c.strokeStyle = '#8a5a34'; c.lineWidth = 1.6;
      c.strokeRect(-h * 0.09, -h * 0.06, h * 0.18, h * 0.12);
      c.fillStyle = '#b03a2a';
      c.beginPath(); c.arc(0, h * 0.01, h * 0.028, 0, 7); c.fill();
      c.restore();
    } else if (o.pose === 'haul') {
      arm(x + h * 0.1, shY + h * 0.04, x + h * 0.3, hipY + h * 0.1, coat);
      arm(x - h * 0.1, shY + h * 0.04, x + h * 0.22, hipY + h * 0.16, dark);
    } else if (o.pose === 'raise') {
      arm(x + h * 0.1, shY + h * 0.03, x + h * 0.3, shY - h * 0.24, coat);
      arm(x - h * 0.1, shY + h * 0.04, x - h * 0.22, hipY, dark);
      c.save();
      c.translate(x + h * 0.35, shY - h * 0.3); c.rotate(-0.18);
      c.fillStyle = '#fdf6e0'; c.fillRect(-h * 0.09, -h * 0.06, h * 0.18, h * 0.12);
      c.strokeStyle = '#8a5a34'; c.strokeRect(-h * 0.09, -h * 0.06, h * 0.18, h * 0.12);
      c.fillStyle = '#b03a2a';
      c.beginPath(); c.arc(0, 0, h * 0.028, 0, 7); c.fill();
      c.restore();
    } else {
      arm(x + h * 0.11, shY + h * 0.04, x + h * 0.19, hipY + h * 0.05, dark);
      arm(x - h * 0.11, shY + h * 0.04, x - h * 0.19, hipY + h * 0.05, coat);
    }
    /* head: lit circle + shaded crescent + hair/hat */
    c.fillStyle = skin;
    c.beginPath(); c.arc(x, headY, headR, 0, 7); c.fill();
    c.fillStyle = 'rgba(160,90,50,0.35)';
    c.beginPath(); c.arc(x + headR * 0.38, headY, headR * 0.82, -1.1, 1.1); c.fill();
    c.fillStyle = '#3a2a1c';
    c.beginPath(); c.arc(x - headR * 0.34, headY - headR * 0.08, headR * 0.12, 0, 7); c.fill();
    c.beginPath(); c.arc(x + headR * 0.3, headY - headR * 0.08, headR * 0.12, 0, 7); c.fill();
    c.strokeStyle = '#7c4a2a'; c.lineWidth = Math.max(1.4, h * 0.008);
    c.beginPath(); c.arc(x, headY + headR * 0.28, headR * 0.34, 0.25, 2.9); c.stroke();
    if (o.glasses) {
      c.strokeStyle = '#333'; c.lineWidth = 1.8;
      [-0.36, 0.32].forEach(function (o2) {
        c.beginPath(); c.arc(x + headR * o2, headY - headR * 0.08, headR * 0.3, 0, 7);
        c.stroke();
      });
    }
    if (o.beard) {
      poly(c, [[x - headR * 0.8, headY + headR * 0.3], [x + headR * 0.8, headY + headR * 0.3], [x + headR * 0.3, headY + headR * 2.1], [x - headR * 0.3, headY + headR * 2.1]], '#e8e2d4');
    }
    if (o.hair) { /* Mara's dark bob + red band */
      c.fillStyle = '#2e2018';
      c.beginPath(); c.arc(x, headY - headR * 0.18, headR * 1.06, Math.PI * 0.95, Math.PI * 2.05);
      c.fill();
      c.fillRect(x - headR * 1.06, headY - headR * 0.2, headR * 0.34, headR * 1.15);
      c.fillStyle = '#c8452c';
      c.fillRect(x - headR * 1.02, headY - headR * 0.72, headR * 2.04, headR * 0.3);
    } else {
      c.fillStyle = hat;
      c.beginPath();
      c.ellipse(x, headY - headR * 0.62, headR * 1.55, headR * 0.34, 0, 0, 7); c.fill();
      poly(c, [[x - headR * 0.85, headY - headR * 0.66], [x + headR * 0.4, headY - headR * 0.66], [x + headR * 0.3, headY - headR * 1.6], [x - headR * 0.66, headY - headR * 1.6]], hat);
      poly(c, [[x + headR * 0.4, headY - headR * 0.66], [x + headR * 0.85, headY - headR * 0.66], [x + headR * 0.66, headY - headR * 1.6], [x + headR * 0.3, headR * 0 + headY - headR * 1.6]], 'rgba(0,0,0,0.28)');
    }
  }
  /* Hand cart with sacks, seen three-quarter, shrinking with depth. */
  function cart(c, x, y, s, pale, plaque) {
    var w = 170 * s, bedY = y - 62 * s;
    shadow(c, x, y, 96 * s);
    c.fillStyle = mix('#6b4423', AIR, pale);
    [-0.32, 0.3].forEach(function (o) {
      c.beginPath(); c.arc(x + w * o, y - 30 * s, 30 * s, 0, 7); c.fill();
      c.fillStyle = mix('#e9d9b4', AIR, pale);
      c.beginPath(); c.arc(x + w * o, y - 30 * s, 11 * s, 0, 7); c.fill();
      c.fillStyle = mix('#6b4423', AIR, pale);
    });
    poly(c, [[x - w / 2, bedY], [x + w / 2, bedY], [x + w / 2 - 12 * s, bedY + 30 * s], [x - w / 2 + 12 * s, bedY + 30 * s]], mix('#a9743f', AIR, pale), 'rgba(80,50,25,0.6)', 1.6);
    poly(c, [[x + w / 2, bedY], [x + w / 2 + 26 * s, bedY - 16 * s], [x + w / 2 + 16 * s, bedY + 16 * s], [x + w / 2 - 12 * s, bedY + 30 * s]],
      mix('#7c5228', AIR, pale));
    sack(c, x - w * 0.24, bedY + 4 * s, 0.82 * s, plaque);
    sack(c, x + w * 0.22, bedY + 2 * s, 0.72 * s, false);
    c.strokeStyle = mix('#6b4423', AIR, pale); c.lineWidth = 6 * s;
    c.beginPath(); c.moveTo(x + w / 2, bedY + 12 * s);
    c.lineTo(x + w / 2 + 74 * s, bedY + 44 * s); c.stroke();
  }
  /* Reeds at pan edges, smaller and paler with depth. */
  function reeds(c, x, y, s, pale) {
    seed = Math.floor(x * 7 + y);
    c.strokeStyle = mix('#7d8f4e', AIR, pale); c.lineWidth = 2.4 * s;
    for (var i = 0; i < 7; i++) {
      var ox = rr(-16, 16) * s, hh = rr(38, 66) * s;
      c.beginPath(); c.moveTo(x + ox, y);
      c.quadraticCurveTo(x + ox + 6 * s, y - hh * 0.6, x + ox + rr(-8, 14) * s, y - hh);
      c.stroke();
      c.fillStyle = mix('#8a5a34', AIR, pale);
      c.beginPath(); c.ellipse(x + ox, y - hh, 3.4 * s, 9 * s, 0.2, 0, 7); c.fill();
    }
  }
  /* Hand grain over the world only (never over text panels). */
  function grain(c) {
    seed = 20261225;
    for (var i = 0; i < 1100; i++) {
      c.fillStyle = rnd() > 0.5 ? 'rgba(120,84,44,0.06)' : 'rgba(255,252,240,0.07)';
      c.fillRect(rr(0, 945), rr(48, 645), rr(1, 2.6), rr(1, 2.2));
    }
  }
  window.SALT330 = {
    W: W, H: H, VP: VP, depthY: depthY, roadX: roadX, poly: poly, mix: mix,
    sky: sky, pans: pans, causeway: causeway, shadow: shadow, house: house,
    chapel: chapel, windmill: windmill, sack: sack, person: person,
    cart: cart, reeds: reeds, grain: grain
  };
})();