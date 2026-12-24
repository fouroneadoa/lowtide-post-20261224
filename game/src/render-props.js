/* THE SALT LEDGER — landmarks as buildings.
   Every named place on the horizon is drawn from its kind: bell towers,
   the Saltgate arch, brick kilns, the tidemill wheel, chapels, market
   stalls. Red tile roofs, white walls lit from the left, long shadows
   to the right — the same light as Mara, at every depth. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  var D = SL.draw;
  function walls(ctx, x, y, w, h) {
    var g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, D.PAL.wall); g.addColorStop(0.7, D.PAL.wallShade);
    g.addColorStop(1, '#dcc096'); ctx.fillStyle = g;
    ctx.fillRect(x - w / 2, y - h, w, h);
    /* Salt tide-line stain at the base. */
    ctx.fillStyle = 'rgba(168,95,74,0.5)'; ctx.fillRect(x - w / 2, y - h * 0.16, w, h * 0.16);
  }
  function roof(ctx, x, y, w, h) {
    var g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#d2543f'); g.addColorStop(0.6, D.PAL.roof);
    g.addColorStop(1, D.PAL.roofDark); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x - w / 2 - w * 0.08, y);
    ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2 + w * 0.08, y);
    ctx.closePath(); ctx.fill();
    /* Tile rows. */
    ctx.strokeStyle = 'rgba(90,26,18,0.45)'; ctx.lineWidth = Math.max(1, w * 0.012);
    for (var i = 1; i < 4; i++) {
      var t = i / 4; ctx.beginPath();
      ctx.moveTo(x - (w / 2 + w * 0.08) * (1 - t), y - h * t); ctx.lineTo(x + (w / 2 + w * 0.08) * (1 - t), y - h * t);
      ctx.stroke();
    }
  }
  function doorWindow(ctx, x, y, w, h) {
    ctx.fillStyle = '#5f3c1f';
    D.rr(ctx, x - w * 0.09, y - h * 0.52, w * 0.18, h * 0.52, w * 0.06); ctx.fill();
    ctx.fillStyle = '#ffe89a';
    ctx.fillRect(x - w * 0.36, y - h * 0.72, w * 0.16, h * 0.22);
    ctx.fillRect(x + w * 0.20, y - h * 0.72, w * 0.16, h * 0.22);
    ctx.strokeStyle = '#6b4226';
    ctx.lineWidth = Math.max(1, w * 0.014);
    ctx.strokeRect(x - w * 0.36, y - h * 0.72, w * 0.16, h * 0.22);
    ctx.strokeRect(x + w * 0.20, y - h * 0.72, w * 0.16, h * 0.22);
  }
  /* One landmark building, base centre (x,y), width w. */
  D.building = function (ctx, kind, x, y, w, hue) {
    var h = w * 0.72;
    D.longShadow(ctx, x, y, w * 0.95, w * 0.10, 0.30);
    if (kind === 'bell' || kind === 'tower') {
      var tw = w * 0.42, th = w * 1.55;
      walls(ctx, x, y, tw, th);
      /* Bell opening with the bell itself. */
      ctx.fillStyle = '#3a2a1c';
      D.rr(ctx, x - tw * 0.30, y - th + tw * 0.18, tw * 0.60, tw * 0.78, tw * 0.28); ctx.fill();
      var bg = ctx.createLinearGradient(x - tw * 0.2, 0, x + tw * 0.2, 0);
      bg.addColorStop(0, '#f2cd72'); bg.addColorStop(1, '#b8862a');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(x - tw * 0.20, y - th + tw * 0.78);
      ctx.quadraticCurveTo(x - tw * 0.16, y - th + tw * 0.30, x, y - th + tw * 0.26);
      ctx.quadraticCurveTo(x + tw * 0.16, y - th + tw * 0.30, x + tw * 0.20, y - th + tw * 0.78);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6b4226';
      ctx.beginPath(); ctx.arc(x, y - th + tw * 0.84, tw * 0.07, 0, Math.PI * 2); ctx.fill();
      roof(ctx, x, y - th, tw * 1.25, w * 0.42);
      D.flagPole(ctx, x, y - th - w * 0.40, w * 0.34, hue || D.PAL.flag);
      doorWindow(ctx, x, y, tw * 1.4, th * 0.55);
    } else if (kind === 'gate') {
      /* Twin towers and the arch between them. */
      [-0.36, 0.36].forEach(function (off) {
        walls(ctx, x + off * w, y, w * 0.30, w * 1.05);
        roof(ctx, x + off * w, y - w * 1.05, w * 0.38, w * 0.34);
      });
      walls(ctx, x, y - w * 0.52, w * 0.78, w * 0.40);
      /* Arch opening: sky and road through it. */
      ctx.fillStyle = '#bfe0d8';
      ctx.beginPath();
      ctx.moveTo(x - w * 0.17, y);
      ctx.lineTo(x - w * 0.17, y - w * 0.42);
      ctx.quadraticCurveTo(x, y - w * 0.66, x + w * 0.17, y - w * 0.42);
      ctx.lineTo(x + w * 0.17, y);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e8d2a4';
      ctx.beginPath();
      ctx.moveTo(x - w * 0.17, y); ctx.lineTo(x - w * 0.05, y - w * 0.30);
      ctx.lineTo(x + w * 0.05, y - w * 0.30); ctx.lineTo(x + w * 0.17, y);
      ctx.closePath(); ctx.fill();
      /* Stamp medallion over the arch. */
      ctx.fillStyle = '#e8b64c';
      ctx.beginPath(); ctx.arc(x, y - w * 0.78, w * 0.11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#9a6b14'; ctx.lineWidth = Math.max(1.5, w * 0.016);
      ctx.beginPath(); ctx.arc(x, y - w * 0.78, w * 0.085, 0, Math.PI * 2); ctx.stroke();
      D.text(ctx, 'S', x, y - w * 0.775, w * 0.11, '#7e2a1a', 'center', '800');
      D.flagPole(ctx, x - w * 0.36, y - w * 1.36, w * 0.30, hue || D.PAL.flag);
      D.flagPole(ctx, x + w * 0.36, y - w * 1.36, w * 0.30, hue || D.PAL.flag);
    } else if (kind === 'kiln') {
      /* Bottle kiln: brick cone with a smoking top. */
      var kg = ctx.createLinearGradient(x - w * 0.4, 0, x + w * 0.4, 0);
      kg.addColorStop(0, '#c2543f'); kg.addColorStop(1, '#7e2a1a');
      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.42, y);
      ctx.quadraticCurveTo(x - w * 0.40, y - w * 0.85, x - w * 0.13, y - w * 1.18);
      ctx.lineTo(x + w * 0.13, y - w * 1.18);
      ctx.quadraticCurveTo(x + w * 0.40, y - w * 0.85, x + w * 0.42, y);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(70,20,12,0.5)';
      ctx.lineWidth = Math.max(1, w * 0.013);
      for (var i = 1; i < 6; i++) {
        var t = i / 6, yy = y - w * 1.12 * t, ww = w * (0.42 - 0.27 * t);
        ctx.beginPath(); ctx.moveTo(x - ww, yy); ctx.lineTo(x + ww, yy); ctx.stroke();
      }
      ctx.fillStyle = '#3a2a1c';
      D.rr(ctx, x - w * 0.11, y - w * 0.34, w * 0.22, w * 0.34, w * 0.09); ctx.fill();
      ctx.fillStyle = 'rgba(255,160,60,0.9)';
      ctx.beginPath(); ctx.ellipse(x, y - w * 0.10, w * 0.07, w * 0.09, 0, 0, Math.PI * 2); ctx.fill();
      /* Smoke drifting right. */
      ctx.fillStyle = 'rgba(240,238,232,0.75)';
      for (var s = 0; s < 4; s++) {
        ctx.beginPath();
        ctx.ellipse(x + s * w * 0.16, y - w * 1.28 - s * w * 0.13,
          w * (0.10 + s * 0.045), w * (0.06 + s * 0.025), 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (kind === 'mill') {
      walls(ctx, x, y, w * 0.78, h);
      roof(ctx, x, y - h, w * 0.9, w * 0.36);
      doorWindow(ctx, x, y, w * 0.78, h);
      /* The great wheel, half in the channel. */
      var wx = x + w * 0.52, wy = y - w * 0.30, wr = w * 0.34;
      ctx.strokeStyle = '#6b4226';
      ctx.lineWidth = w * 0.045;
      ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = w * 0.028;
      for (var sp = 0; sp < 8; sp++) {
        var a = (sp / 8) * Math.PI * 2 + 0.3;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr);
        ctx.stroke();
        ctx.fillStyle = '#8a5a33';
        ctx.save();
        ctx.translate(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillRect(-w * 0.07, -w * 0.025, w * 0.14, w * 0.05);
        ctx.restore();
      }
      D.pool(ctx, wx + w * 0.1, y + w * 0.03, w * 0.85, w * 0.13);
    } else if (kind === 'chapel') {
      walls(ctx, x, y, w * 0.92, h * 0.92);
      roof(ctx, x, y - h * 0.92, w * 1.02, w * 0.44);
      /* Small bell cote and cross. */
      walls(ctx, x, y - h * 0.92 - w * 0.30, w * 0.20, w * 0.34);
      roof(ctx, x, y - h * 0.92 - w * 0.30, w * 0.28, w * 0.20);
      ctx.strokeStyle = '#6b4226'; ctx.lineWidth = Math.max(2, w * 0.022);
      var cy = y - h * 0.92 - w * 0.62;
      ctx.beginPath();
      ctx.moveTo(x, cy - w * 0.10); ctx.lineTo(x, cy + w * 0.08);
      ctx.moveTo(x - w * 0.055, cy - w * 0.04); ctx.lineTo(x + w * 0.055, cy - w * 0.04);
      ctx.stroke();
      /* Arched window, lamplit. */
      ctx.fillStyle = '#ffe89a';
      D.rr(ctx, x - w * 0.10, y - h * 0.78, w * 0.20, h * 0.42, w * 0.10); ctx.fill();
      ctx.strokeStyle = '#6b4226'; ctx.lineWidth = Math.max(1, w * 0.014);
      ctx.beginPath(); ctx.moveTo(x, y - h * 0.78); ctx.lineTo(x, y - h * 0.36); ctx.stroke();
    } else if (kind === 'market') {
      /* Striped stalls. */
      [-0.34, 0, 0.34].forEach(function (off, i) {
        var sx = x + off * w, sw = w * 0.34, sh = w * 0.52;
        ctx.fillStyle = '#8a5a33';
        ctx.fillRect(sx - sw / 2, y - sh * 0.55, sw, sh * 0.55);
        for (var st = 0; st < 5; st++) {
          ctx.fillStyle = st % 2 ? '#fff6e0' : (i % 2 ? '#1f8a80' : '#c94f36');
          ctx.beginPath();
          var x0 = sx - sw * 0.62 + (st / 5) * sw * 1.24;
          var x1 = sx - sw * 0.62 + ((st + 1) / 5) * sw * 1.24;
          ctx.moveTo(x0, y - sh * 0.55);
          ctx.lineTo((x0 + x1) / 2, y - sh * 1.02);
          ctx.lineTo(x1, y - sh * 0.55);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = ['#e8b64c', '#c94f36', '#1f8a80'][i];
        for (var gI = 0; gI < 4; gI++) {
          ctx.beginPath();
          ctx.arc(sx - sw * 0.32 + gI * sw * 0.21, y - sh * 0.60, sw * 0.085, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    } else if (kind === 'well') {
      ctx.fillStyle = '#b8a888';
      ctx.beginPath(); ctx.ellipse(x, y - w * 0.10, w * 0.34, w * 0.30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = D.PAL.waterDeep;
      ctx.beginPath(); ctx.ellipse(x, y - w * 0.26, w * 0.27, w * 0.13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,243,196,0.8)';
      ctx.beginPath(); ctx.ellipse(x - w * 0.10, y - w * 0.29, w * 0.11, w * 0.04, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#6b4226'; ctx.lineWidth = w * 0.04;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.30, y - w * 0.12); ctx.lineTo(x - w * 0.30, y - w * 0.78);
      ctx.moveTo(x + w * 0.30, y - w * 0.12); ctx.lineTo(x + w * 0.30, y - w * 0.78);
      ctx.stroke();
      roof(ctx, x, y - w * 0.78, w * 0.82, w * 0.30);
    } else if (kind === 'pan' || kind === 'ford' || kind === 'boat') {
      /* Open places: flag, signpost, channel or planks. */
      if (kind === 'boat') D.boat(ctx, x, y - w * 0.10, w * 1.15);
      if (kind === 'ford') {
        D.pool(ctx, x, y - w * 0.05, w * 1.5, w * 0.30);
        ctx.fillStyle = '#8a5a33';
        for (var pl = 0; pl < 5; pl++) {
          ctx.save();
          ctx.translate(x - w * 0.5 + pl * w * 0.25, y - w * 0.10 - (pl % 2) * w * 0.03);
          ctx.rotate((pl % 2 ? -1 : 1) * 0.05);
          ctx.fillRect(-w * 0.13, -w * 0.035, w * 0.26, w * 0.07);
          ctx.restore();
        }
      }
      if (kind === 'pan') {
        ctx.strokeStyle = 'rgba(201,160,105,0.8)';
        ctx.lineWidth = Math.max(1.5, w * 0.018);
        for (var sq = 0; sq < 3; sq++) {
          ctx.strokeRect(x - w * (0.55 - sq * 0.16), y - w * (0.30 - sq * 0.09),
            w * (1.1 - sq * 0.32), w * (0.30 - sq * 0.09));
        }
      }
      D.flagPole(ctx, x + w * 0.42, y, w * 0.85, hue || D.PAL.flag);
    } else { /* house */
      walls(ctx, x, y, w, h);
      roof(ctx, x, y - h, w * 1.08, w * 0.44);
      doorWindow(ctx, x, y, w, h);
      /* Chimney with morning smoke. */
      ctx.fillStyle = '#a85f4a';
      ctx.fillRect(x + w * 0.24, y - h - w * 0.30, w * 0.13, w * 0.32);
      ctx.fillStyle = 'rgba(240,238,232,0.7)';
      for (var sm = 0; sm < 3; sm++) {
        ctx.beginPath();
        ctx.ellipse(x + w * 0.30 + sm * w * 0.13, y - h - w * 0.40 - sm * w * 0.11,
          w * (0.07 + sm * 0.03), w * 0.045, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      D.flagPole(ctx, x - w * 0.58, y, w * 0.72, hue || D.PAL.flag);
    }
  };
  /* A wooden name sign on the horizon: landmark name + distance, the
     label a rider actually navigates by. */
  D.nameSign = function (ctx, x, y, name, km, scale) {
    scale = scale || 1;
    ctx.font = '800 ' + Math.round(17 * scale) + 'px Georgia, serif';
    var label = name + '  ' + km;
    var tw = ctx.measureText(label).width + 22 * scale;
    var th = 30 * scale;
    ctx.fillStyle = 'rgba(43,29,18,0.45)';
    D.rr(ctx, x - tw / 2 + 3, y - th / 2 + 4, tw, th, 7 * scale); ctx.fill();
    var g = ctx.createLinearGradient(x - tw / 2, 0, x + tw / 2, 0);
    g.addColorStop(0, '#7a4e2a'); g.addColorStop(1, '#5f3c1f');
    ctx.fillStyle = g;
    D.rr(ctx, x - tw / 2, y - th / 2, tw, th, 7 * scale); ctx.fill();
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 1.6 * scale;
    D.rr(ctx, x - tw / 2 + 2, y - th / 2 + 2, tw - 4, th - 4, 6 * scale); ctx.stroke();
    D.text(ctx, label, x, y + 1, 17 * scale, '#fff6e0', 'center', '800');
    /* Post down to the ground. */
    ctx.fillStyle = '#5f3c1f';
    ctx.fillRect(x - 2.5 * scale, y + th / 2, 5 * scale, 26 * scale);
  };
  /* Route label painted on the ground ribbon itself: km + minutes. */
  D.routeLabel = function (ctx, x, y, text, colour, size) {
    ctx.font = '800 ' + size + 'px Georgia, serif';
    var tw = ctx.measureText(text).width + size * 1.1;
    var th = size * 1.55;
    ctx.fillStyle = 'rgba(43,29,18,0.55)';
    D.rr(ctx, x - tw / 2 + 2, y - th / 2 + 3, tw, th, th / 2); ctx.fill();
    ctx.fillStyle = colour;
    D.rr(ctx, x - tw / 2, y - th / 2, tw, th, th / 2); ctx.fill();
    D.text(ctx, text, x, y + 1, size, '#fff6e0', 'center', '800');
  };
  /* Salt pile: a white cone with a stamped flag, foreground dressing. */
  D.saltPile = function (ctx, x, y, w) {
    D.longShadow(ctx, x, y, w * 0.9, w * 0.11, 0.30);
    var g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#fffdf4'); g.addColorStop(0.65, '#f7e7c4'); g.addColorStop(1, '#e0c48f');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.quadraticCurveTo(x - w * 0.18, y - w * 0.52, x, y - w * 0.58);
    ctx.quadraticCurveTo(x + w * 0.22, y - w * 0.50, x + w / 2, y);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(201,160,105,0.55)';
    ctx.lineWidth = Math.max(1, w * 0.012);
    for (var i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(x, y - w * 0.58 * (1 - i / 4) * 0.9, w * 0.5 * i / 4, w * 0.07 * i / 4, 0, 0, Math.PI);
      ctx.stroke();
    }
    D.flagPole(ctx, x, y - w * 0.54, w * 0.42, D.PAL.flag);
  };
  /* A row of district flags strung on a rope, for the gate frame. */
  D.flagBunting = function (ctx, x0, y0, x1, y1, colours) {
    ctx.strokeStyle = 'rgba(90,58,40,0.8)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 46, x1, y1);
    ctx.stroke();
    var n = colours.length;
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n;
      var px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      var py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + 46) + t * t * y1;
      ctx.fillStyle = colours[i];
      ctx.beginPath();
      ctx.moveTo(px - 15, py);
      ctx.lineTo(px + 15, py);
      ctx.lineTo(px, py + 34);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.beginPath();
      ctx.moveTo(px, py); ctx.lineTo(px + 15, py); ctx.lineTo(px, py + 34);
      ctx.closePath(); ctx.fill();
    }
  };
  /* FOREGROUND layer: huge soft salt posts and sea-grass blades at the
     bottom corners, out of focus against the sharp mid-ground — the
     third depth layer, hand-drawn grain over everything. */
  D.foreground = function (ctx, W, H, seed) {
    var rnd = D.rng(seed || 777);
    [[18, 1], [W - 30, -1]].forEach(function (corner) {
      var cx = corner[0], dir = corner[1];
      for (var i = 0; i < 3; i++) {
        var px = cx + dir * i * 30, ph = (dir > 0 ? 150 : 210) - i * 38, pw = 26 - i * 5;
        ctx.fillStyle = 'rgba(70,38,20,0.35)';
        ctx.beginPath(); ctx.ellipse(px + 60, H - 6, 74, 13, 0, 0, Math.PI * 2); ctx.fill();
        var g = ctx.createLinearGradient(px - pw / 2, 0, px + pw / 2, 0);
        g.addColorStop(0, 'rgba(253,240,210,0.96)');
        g.addColorStop(0.6, 'rgba(216,178,120,0.96)');
        g.addColorStop(1, 'rgba(146,102,58,0.96)');
        ctx.fillStyle = g;
        D.rr(ctx, px - pw / 2, H - ph, pw, ph, pw / 2); ctx.fill();
        ctx.fillStyle = 'rgba(160,51,39,0.92)';
        ctx.fillRect(px - pw / 2, H - ph + 26, pw, 15);
        ctx.fillStyle = 'rgba(255,246,224,0.9)';
        D.text(ctx, 'S', px, H - ph + 34, 13, '#fff6e0', 'center', '800');
      }
      for (var b = 0; b < 16; b++) {
        var bx = cx + dir * rnd() * (dir > 0 ? 95 : 150), bh = (dir > 0 ? 55 : 90) + rnd() * (dir > 0 ? 95 : 170);
        ctx.strokeStyle = b % 3 ? 'rgba(46,94,52,0.88)' : 'rgba(94,138,60,0.88)';
        ctx.lineWidth = 5 + rnd() * 6; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx, H + 6);
        ctx.quadraticCurveTo(bx + dir * 22, H - bh * 0.6, bx + dir * (36 + rnd() * 44), H - bh);
        ctx.stroke();
      }
    });
    /* Coarse salt grain across the near ground. */
    for (var n = 0; n < 520; n++) {
      var gy = H - Math.pow(rnd(), 1.6) * 190, gx = rnd() * W;
      ctx.fillStyle = rnd() > 0.45 ? 'rgba(255,248,230,0.75)' : 'rgba(94,52,24,0.5)';
      ctx.fillRect(gx, gy, 2.4 + rnd() * 4.4, 1.6 + rnd() * 2.4);
    }
  };
  /* Journey relics for the trophy frame: six sealed envelopes in a row,
     the tide bell, and a stamped salt sack — things with names. */
  D.journeyProps = function (ctx, x, y) {
    D.longShadow(ctx, x + 130, y + 26, 210, 17, 0.34);
    for (var i = 0; i < 6; i++) {
      ctx.save();
      ctx.translate(x + i * 47, y + Math.sin(i * 1.4) * 5);
      ctx.rotate(-0.14 + i * 0.055);
      ctx.fillStyle = i === 2 ? '#d8c9a8' : '#fff6e0';
      D.rr(ctx, -21, -15, 42, 30, 3); ctx.fill();
      ctx.strokeStyle = 'rgba(94,52,24,0.65)'; ctx.lineWidth = 1.6;
      D.rr(ctx, -21, -15, 42, 30, 3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-21, -15); ctx.lineTo(0, 2); ctx.lineTo(21, -15); ctx.stroke();
      if (i === 2) { ctx.fillStyle = 'rgba(15,133,120,0.55)';
        ctx.beginPath(); ctx.ellipse(0, 9, 17, 6, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#b83a2e';
      ctx.beginPath(); ctx.arc(0, 3, 6, 0, Math.PI * 2); ctx.fill();
      D.text(ctx, 'S', 0, 3.5, 8, '#fff6e0', 'center', '800');
      ctx.restore();
    }
    /* Tide bell on its post, dark-outlined so it reads on ochre pans. */
    D.flagPole(ctx, x + 322, y + 34, 118, '#14666b');
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.moveTo(x + 300, y - 44);
    ctx.quadraticCurveTo(x + 322, y - 78, x + 344, y - 44);
    ctx.lineTo(x + 350, y - 28); ctx.lineTo(x + 294, y - 28);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5e3418'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#8a5f10';
    ctx.beginPath(); ctx.arc(x + 322, y - 23, 6, 0, Math.PI * 2); ctx.fill();
    D.routeLabel(ctx, x + 322, y + 48, 'tide bell', '#14666b', 13);
    /* Stamped salt sack. */
    var sg = ctx.createLinearGradient(x + 352, 0, x + 404, 0);
    sg.addColorStop(0, '#fdf3dc'); sg.addColorStop(1, '#dfc491');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.ellipse(x + 378, y + 8, 27, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f8a80';
    ctx.beginPath(); ctx.arc(x + 378, y + 8, 9, 0, Math.PI * 2); ctx.fill();
    D.text(ctx, 'S', x + 378, y + 9, 12, '#fff6e0', 'center', '800');
  };
})();
