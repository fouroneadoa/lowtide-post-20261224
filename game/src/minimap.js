/* THE SALT LEDGER — the map.
   The minimap is LARGE and readable: twelve district cells in their flag
   colours, live routes as threads, dissolved routes as red breaks,
   landmarks as dots, Mara as a red arrow, the next letter as a seal.
   The M key opens the same map full-screen with every name printed. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  var D = SL.draw;

  function mapBase(ctx, x, y, w, h) {
    /* Parchment card with a stitched border. */
    ctx.fillStyle = 'rgba(43,29,18,0.5)';
    D.rr(ctx, x + 4, y + 5, w, h, 12); ctx.fill();
    var g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#fdf3dc'); g.addColorStop(1, '#f0dcb4');
    ctx.fillStyle = g;
    D.rr(ctx, x, y, w, h, 12); ctx.fill();
    ctx.strokeStyle = '#9a6b14'; ctx.lineWidth = 2.4;
    D.rr(ctx, x + 3, y + 3, w - 6, h - 6, 10); ctx.stroke();
  }

  function project(x, y, w, h, wx, wy) {
    return [x + (wx / SL.WORLD.w) * w, y + (wy / SL.WORLD.h) * h];
  }

  /* drawMinimap(ctx, x, y, w, state) — state: {px, py, targetName, title} */
  D.minimap = function (ctx, x, y, w, state) {
    var h = w * 0.75 + 34;
    mapBase(ctx, x, y, w, h);
    var title = state.title || 'THE FLATS — live routes';
    var tSize = Math.max(13, w * 0.052);
    ctx.font = '800 ' + tSize + 'px Georgia, serif';
    while (ctx.measureText(title).width > w - 18 && tSize > 11) {
      tSize -= 0.5;
      ctx.font = '800 ' + tSize + 'px Georgia, serif';
    }
    D.text(ctx, title, x + w / 2, y + 17, tSize, '#5f3c1f', 'center', '800');
    var mx = x + 10, my = y + 30, mw = w - 20, mh = h - 40;
    /* District cells. */
    SL.DISTRICTS.forEach(function (d) {
      var cx = mx + d.col * mw / 4, cy = my + d.row * mh / 3;
      ctx.fillStyle = d.ground;
      ctx.fillRect(cx, cy, mw / 4, mh / 3);
      ctx.fillStyle = d.hue;
      ctx.globalAlpha = 0.20;
      ctx.fillRect(cx, cy, mw / 4, mh / 3);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(122,78,42,0.55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx, cy, mw / 4, mh / 3);
      if (w >= 300) {
        D.text(ctx, d.name, cx + mw / 8, cy + 11, 11.5, 'rgba(95,60,31,0.9)', 'center', '700');
      }
    });
    /* Turquoise channels. */
    ctx.strokeStyle = 'rgba(26,145,138,0.65)';
    ctx.lineWidth = Math.max(2, w * 0.008);
    for (var c = 0; c < 4; c++) {
      ctx.beginPath();
      for (var s = 0; s <= 20; s++) {
        var wx = (s / 20) * SL.WORLD.w;
        var wy = 500 + c * 820 + Math.sin(wx / 640 + c * 1.7) * 190;
        var pt = project(mx, my, mw, mh, wx, wy);
        if (s === 0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
      }
      ctx.stroke();
    }
    /* Routes: live threads, dissolved red breaks. */
    SL.ROUTES.forEach(function (r) {
      var a = SL.LANDMARKS.filter(function (lm) { return lm.id === r.from; })[0];
      var b = SL.LANDMARKS.filter(function (lm) { return lm.id === r.to; })[0];
      var pa = project(mx, my, mw, mh, a.x, a.y);
      var pb = project(mx, my, mw, mh, b.x, b.y);
      if (r.dissolved) {
        ctx.strokeStyle = 'rgba(201,79,54,0.85)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
      } else {
        ctx.strokeStyle = SL.ROUTE_TYPES[r.type].colour;
        ctx.globalAlpha = r.named ? 0.95 : 0.45;
        ctx.lineWidth = r.named ? 2.6 : 1.2;
        ctx.setLineDash([]);
      }
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    });
    /* Landmarks. */
    SL.LANDMARKS.forEach(function (lm) {
      var pt = project(mx, my, mw, mh, lm.x, lm.y);
      ctx.fillStyle = lm.sighted ? '#e8b64c' : '#7a4e2a';
      ctx.beginPath(); ctx.arc(pt[0], pt[1], lm.sighted ? 3.4 : 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(pt[0], pt[1], lm.sighted ? 3.4 : 2.4, 0, Math.PI * 2); ctx.stroke();
    });
    /* Next letter target: red seal. */
    if (state.targetName) {
      var lm = SL.landmarkByName(state.targetName);
      if (lm) {
        var tp = project(mx, my, mw, mh, lm.x, lm.y);
        ctx.fillStyle = '#c94f36';
        ctx.beginPath(); ctx.arc(tp[0], tp[1], 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(tp[0], tp[1], 8, 0, Math.PI * 2); ctx.stroke();
        D.text(ctx, '✉', tp[0], tp[1] + 0.5, 11, '#fff6e0', 'center', '800');
      }
    }
    /* Mara: red arrow with white ring. */
    var mp = project(mx, my, mw, mh, state.px, state.py);
    ctx.fillStyle = '#b83a2e';
    ctx.beginPath();
    ctx.moveTo(mp[0] + 9, mp[1]);
    ctx.lineTo(mp[0] - 6, mp[1] - 6);
    ctx.lineTo(mp[0] - 3, mp[1]);
    ctx.lineTo(mp[0] - 6, mp[1] + 6);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(mp[0], mp[1], 10, 0, Math.PI * 2); ctx.stroke();
    return { x: x, y: y, w: w, h: h };
  };

  /* Map legend: route colours, the dissolved dash, seals and stamps. */
  D.mapLegend = function (ctx, x, y) {
    var rows = [
      ['#e8b64c', 'Causeway — pay salt, dry and certain'],
      ['#c94f36', 'Mudcut — pay stamina, letter may wet −60'],
      ['#1a918a', 'Reed Boat — pay salt, carries parcels'],
      ['#c94f36', 'red dash — road already dissolved behind you'],
      ['#b83a2e', 'red arrow — Mara Venn, letter in the satchel'],
      ['#e8b64c', 'gold dot — landmark sighted (+35 banked)']
    ];
    D.card(ctx, x, y, 430, 44 + rows.length * 26, '#fff6e0');
    D.text(ctx, 'HOW TO READ THE LEDGER MAP', x + 215, y + 22, 15, '#7e2a1a', 'center', '800');
    rows.forEach(function (row, i) {
      var ry = y + 52 + i * 26;
      ctx.strokeStyle = row[0];
      ctx.lineWidth = 5;
      ctx.setLineDash(i === 3 ? [7, 6] : []);
      ctx.beginPath(); ctx.moveTo(x + 18, ry); ctx.lineTo(x + 58, ry); ctx.stroke();
      ctx.setLineDash([]);
      D.text(ctx, row[1], x + 70, ry + 1, 14.5, '#2b1d12', 'left', '700');
    });
    return { x: x, y: y, w: 430, h: 44 + rows.length * 26 };
  };

  /* Full-screen map (M): every district and landmark named. */
  D.bigMap = function (ctx, W, H, state) {
    ctx.fillStyle = 'rgba(12,63,67,0.88)';
    ctx.fillRect(0, 0, W, H);
    D.textShadow(ctx, 'THE SALT LEDGER — MAP OF THE FLATS', W / 2, 44, 34, '#fff6e0', 'center');
    D.text(ctx, SL.footerScope() + '   ·   red dashes = roads already dissolved   ·   M to close',
      W / 2, 78, 16, '#f0dcb4', 'center', '700');
    var box = D.minimap(ctx, 140, 100, 1000, {
      px: state.px, py: state.py, targetName: state.targetName,
      title: '12 districts · 48 landmarks · ' + SL.liveRouteCount() + ' of 144 routes still stand'
    });
    /* Landmark names over the big map. */
    var mx = 150, my = 130, mw = 980, mh = box.h - 40;
    ctx.font = '700 11px Georgia, serif';
    SL.LANDMARKS.forEach(function (lm) {
      var pt = project(mx, my, mw, mh, lm.x, lm.y);
      ctx.fillStyle = 'rgba(253,243,220,0.85)';
      var tw = ctx.measureText(lm.name).width;
      ctx.fillRect(pt[0] + 5, pt[1] - 7, tw + 6, 14);
      D.text(ctx, lm.name, pt[0] + 8, pt[1] + 0.5, 11, '#5f3c1f', 'left', '700');
    });
  };
})();
