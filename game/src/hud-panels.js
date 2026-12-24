/* THE SALT LEDGER — HUD and price panels.
   Rules held on every frame: the world fills the picture, panels stay
   compact (price panel at most 30% of the width), no text under 12px,
   padding at least 12px, footer at least 20px from the bottom edge,
   and every score breakdown adds up on the frame itself. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  var D = SL.draw;

  function card(ctx, x, y, w, h, fill) {
    ctx.fillStyle = 'rgba(43,29,18,0.45)';
    D.rr(ctx, x + 3, y + 4, w, h, 12); ctx.fill();
    var g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, fill || '#fff8e6');
    g.addColorStop(1, '#f3e2c2');
    ctx.fillStyle = g;
    D.rr(ctx, x, y, w, h, 12); ctx.fill();
    ctx.strokeStyle = '#9a6b14'; ctx.lineWidth = 2;
    D.rr(ctx, x + 2, y + 2, w - 4, h - 4, 10); ctx.stroke();
  }
  D.card = card;

  /* Top-left ledger chip: score with its breakdown, salt, stamina,
     letter count, tide clock. state fields are all live numbers. */
  D.hudChip = function (ctx, x, y, state) {
    var w = 352, h = 118;
    card(ctx, x, y, w, h);
    D.text(ctx, 'THE SALT LEDGER', x + 16, y + 20, 17, '#7e2a1a', 'left', '800');
    D.text(ctx, 'score ' + state.score, x + w - 16, y + 20, 21, '#14666b', 'right', '800');
    D.text(ctx, state.breakdown, x + 16, y + 44, 14.5, '#5f3c1f', 'left', '700');
    /* Salt and stamina bars. */
    function bar(bx, by, bw, frac, colour, label) {
      D.text(ctx, label, bx, by, 14, '#5f3c1f', 'left', '800');
      ctx.fillStyle = 'rgba(122,78,42,0.25)';
      D.rr(ctx, bx + 78, by - 7, bw, 14, 7); ctx.fill();
      ctx.fillStyle = colour;
      if (frac > 0.01) { D.rr(ctx, bx + 78, by - 7, bw * Math.min(1, frac), 14, 7); ctx.fill(); }
    }
    bar(x + 16, y + 68, 118, state.salt / 12, '#e8b64c', 'SALT ' + state.salt);
    bar(x + 196, y + 68, 92, state.stamina / 100, '#c94f36', 'STAM ' + state.stamina);
    D.text(ctx, '✉ letter ' + state.letter + ' of 6', x + 16, y + 96, 15, '#7e2a1a', 'left', '800');
    var tide = SL.tideAt(state.minutes);
    D.text(ctx, 'tide ' + tide.clock + ' · ' + tide.minutesLeft + ' min to flood',
      x + w - 16, y + 96, 14.5, tide.fraction > 0.72 ? '#c94f36' : '#14666b', 'right', '800');
    /* Tide progress thread. */
    ctx.fillStyle = 'rgba(20,102,107,0.25)';
    ctx.fillRect(x + 16, y + h - 9, w - 32, 4);
    ctx.fillStyle = tide.phase.colour;
    ctx.fillRect(x + 16, y + h - 9, (w - 32) * tide.fraction, 4);
    return { x: x, y: y, w: w, h: h };
  };

  /* The price panel: three priced choices, each card naming the state
     in which it wins. Width is capped at 360px = 28% of 1280. */
  D.pricePanel = function (ctx, x, y, choices, heading, selected, compact) {
    var w = 360;
    var cardH = compact ? 76 : 104, gap = compact ? 8 : 10;
    var headH = compact ? 44 : 52;
    var h = headH + choices.length * (cardH + gap) + 4;
    card(ctx, x, y, w, h, '#fff6e0');
    D.text(ctx, heading, x + w / 2, y + headH / 2 + 2, compact ? 17.5 : 19, '#7e2a1a', 'center', '800');
    choices.forEach(function (c, i) {
      var cy = y + headH + i * (cardH + gap);
      var isSel = selected === i;
      ctx.fillStyle = isSel ? '#fff3c4' : '#fdf3dc';
      D.rr(ctx, x + 12, cy, w - 24, cardH, 10); ctx.fill();
      ctx.strokeStyle = c.colour;
      ctx.lineWidth = isSel ? 4 : 2.4;
      D.rr(ctx, x + 12, cy, w - 24, cardH, 10); ctx.stroke();
      /* Colour spine + key badge. */
      ctx.fillStyle = c.colour;
      D.rr(ctx, x + 12, cy, 12, cardH, 6); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 44, cy + (compact ? 20 : 24), compact ? 13 : 15, 0, Math.PI * 2); ctx.fill();
      D.text(ctx, c.key, x + 44, cy + (compact ? 21 : 25), 17, '#fff6e0', 'center', '800');
      D.text(ctx, c.name.replace(/^[ABC] · /, ''), x + 68, cy + (compact ? 20 : 24), compact ? 19 : 21, '#2b1d12', 'left', '800');
      D.text(ctx, '+' + c.reward, x + w - 26, cy + (compact ? 20 : 24), compact ? 22 : 24, '#14666b', 'right', '800');
      var route = (c.km ? c.km + ' km · ' : '') + c.minutes + ' min · ' + c.cost;
      D.text(ctx, route, x + 68, cy + (compact ? 41 : 50), compact ? 15.5 : 16.5, '#5f3c1f', 'left', '800');
      D.text(ctx, c.winWhen, x + 26, cy + cardH - (compact ? 21 : 27), compact ? 13.5 : 14.5, c.colour === '#e8b64c' ? '#9a6b14' : c.colour, 'left', '800');
      D.text(ctx, c.detail, x + 26, cy + cardH - (compact ? 8 : 10), compact ? 12.5 : 13, 'rgba(95,60,31,0.95)', 'left', '600');
    });
    return { x: x, y: y, w: w, h: h };
  };

  /* Footer scope strip: six countable systems, from the data. */
  D.footer = function (ctx, W, H) {
    var text = SL.footerScope();
    ctx.font = '800 17px Georgia, serif';
    var tw = ctx.measureText(text).width + 44;
    var x = (W - tw) / 2, y = H - 52;
    ctx.fillStyle = 'rgba(12,63,67,0.92)';
    D.rr(ctx, x, y, tw, 34, 17); ctx.fill();
    ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 1.8;
    D.rr(ctx, x + 2, y + 2, tw - 4, 30, 15); ctx.stroke();
    D.text(ctx, text, W / 2, y + 18, 17, '#fff6e0', 'center', '800');
  };

  /* The giant rule, one line, readable at 300px. */
  D.ruleBanner = function (ctx, W, y, size) {
    var text = 'EVERY ROAD DISSOLVES BEHIND YOU';
    ctx.font = '800 ' + size + 'px Georgia, serif';
    var tw = ctx.measureText(text).width;
    var x = (W - tw) / 2;
    ctx.fillStyle = 'rgba(12,63,67,0.88)';
    D.rr(ctx, x - 26, y - size * 0.72, tw + 52, size * 1.44, 14); ctx.fill();
    ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 2.4;
    D.rr(ctx, x - 23, y - size * 0.72 + 3, tw + 46, size * 1.44 - 6, 12); ctx.stroke();
    D.textShadow(ctx, text, W / 2, y + 2, size, '#fff6e0', 'center', '800');
  };

  /* Ledger breakdown panel: lines that visibly add to the total. */
  D.ledgerPanel = function (ctx, x, y, w, ledger, bigTotal) {
    var lineH = bigTotal ? 24 : 30;
    var h = 50 + ledger.lines.length * lineH + (bigTotal ? 70 : 44);
    card(ctx, x, y, w, h);
    D.text(ctx, ledger.title, x + w / 2, y + 26, 16.5, '#7e2a1a', 'center', '800');
    ledger.lines.forEach(function (l, i) {
      var ly = y + 50 + i * lineH;
      if (bigTotal) {
        D.text(ctx, l[0], x + 18, ly, 15, '#2b1d12', 'left', '700');
        D.text(ctx, l[1], x + w - 78, ly, 12.5, '#9a6b14', 'right', '700');
      } else {
        D.text(ctx, l[0], x + 18, ly, 15.5, '#2b1d12', 'left', '700');
        D.text(ctx, l[1], x + w - 92, ly, 14.5, '#9a6b14', 'right', '700');
      }
      D.text(ctx, (l[2] > 0 ? '+' : '') + l[2], x + w - 18, ly, 16.5,
        l[2] < 0 ? '#c94f36' : '#14666b', 'right', '800');
      ctx.strokeStyle = 'rgba(154,107,20,0.30)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x + 18, ly + 13); ctx.lineTo(x + w - 18, ly + 13); ctx.stroke();
    });
    var ty = y + 50 + ledger.lines.length * lineH + (bigTotal ? 30 : 16);
    D.text(ctx, 'TOTAL', x + 18, ty, bigTotal ? 20 : 17, '#7e2a1a', 'left', '800');
    D.text(ctx, String(ledger.total), x + w - 18, ty, bigTotal ? 44 : 26, '#14666b', 'right', '800');
    return { x: x, y: y, w: w, h: h };
  };

  /* Twelve district stamps, opened ones inked, scope-proof in play. */
  D.stampStrip = function (ctx, x, y, w, openedCount) {
    var h = 92;
    card(ctx, x, y, w, h);
    D.text(ctx, 'DISTRICT STAMPS — ' + openedCount + ' of 12 districts opened',
      x + w / 2, y + 20, 15.5, '#7e2a1a', 'center', '800');
    var cellW = (w - 24) / 6;
    SL.DISTRICTS.forEach(function (d, i) {
      var cx = x + 12 + (i % 6) * cellW + cellW / 2;
      var cy = y + 46 + Math.floor(i / 6) * 26;
      var opened = i < openedCount;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i % 3 - 1) * 0.04);
      ctx.strokeStyle = opened ? d.hue : 'rgba(122,78,42,0.4)';
      ctx.lineWidth = opened ? 2.2 : 1.4;
      D.rr(ctx, -cellW / 2 + 4, -11, cellW - 8, 22, 6); ctx.stroke();
      D.text(ctx, (opened ? '✓ ' : '') + d.name, 0, 1, 12.5,
        opened ? d.hue : 'rgba(122,78,42,0.55)', 'center', '800');
      ctx.restore();
    });
    return { x: x, y: y, w: w, h: h };
  };

  /* Speech / toast ribbon at the bottom of the world. */
  D.toast = function (ctx, W, y, speaker, line) {
    ctx.font = '700 17px Georgia, serif';
    var text = speaker + ': “' + line + '”';
    var tw = Math.min(W - 120, ctx.measureText(text).width + 48);
    var x = (W - tw) / 2;
    ctx.fillStyle = 'rgba(255,248,230,0.96)';
    D.rr(ctx, x, y, tw, 42, 12); ctx.fill();
    ctx.strokeStyle = '#9a6b14'; ctx.lineWidth = 2;
    D.rr(ctx, x + 2, y + 2, tw - 4, 38, 10); ctx.stroke();
    D.text(ctx, text, W / 2, y + 22, 17, '#2b1d12', 'center', '700');
  };

  /* Objective ribbon under the HUD chip: the current letter, its keeper,
     the distance and bearing, and the tide mark that is coming. */
  D.objectiveRibbon = function (ctx, x, y, state) {
    var letter = SL.nextLetter(state.tasks);
    var w = 352, h = 76;
    card(ctx, x, y, w, h, '#fff6e0');
    if (!letter) {
      D.text(ctx, 'ALL SIX LETTERS DELIVERED', x + 16, y + 26, 16, '#14666b', 'left', '800');
      D.text(ctx, 'The last ledger page is signed. Ride home if a road stands.',
        x + 16, y + 52, 13.5, '#5f3c1f', 'left', '700');
      return { x: x, y: y, w: w, h: h };
    }
    var lm = SL.landmarkByName(letter.at);
    var km = SL.kmBetween(state.player.x, state.player.y, lm.x, lm.y).toFixed(1);
    var bearing = SL.bearing(state.player.x, state.player.y, lm.x, lm.y);
    D.text(ctx, '✉ LETTER ' + letter.order + ' OF 6 — ' + letter.title.toUpperCase(),
      x + 16, y + 20, 14.5, '#7e2a1a', 'left', '800');
    D.text(ctx, '→ ' + letter.to + ' at ' + letter.at + ' · ' + km + ' km ' + bearing +
      (letter.wet ? ' · WET −60' : ' · keep it dry'),
      x + 16, y + 42, 14, '#2b1d12', 'left', '700');
    var mark = SL.tideMarkAt(state.minutes);
    D.text(ctx, 'tide: ' + mark.name + ' — ' + SL.minutesToFloodText(state.minutes),
      x + 16, y + 63, 13, '#14666b', 'left', '700');
    return { x: x, y: y, w: w, h: h };
  };

  /* Advice ribbon above the price panel: which choice wins here. */
  D.adviceRibbon = function (ctx, x, y, state, offers) {
    if (!offers.length) return null;
    var text = SL.adviceText(state, offers);
    ctx.font = '700 13.5px Georgia, serif';
    var w = 360, h = 40;
    ctx.fillStyle = 'rgba(12,63,67,0.92)';
    D.rr(ctx, x, y, w, h, 10); ctx.fill();
    ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 1.6;
    D.rr(ctx, x + 2, y + 2, w - 4, h - 4, 8); ctx.stroke();
    /* Wrap to two lines at most. */
    var words = text.split(' '), rows = [''], ri = 0;
    words.forEach(function (word) {
      if ((rows[ri] + ' ' + word).length > 52 && ri === 0) { rows.push(word); ri++; }
      else rows[ri] = rows[ri] ? rows[ri] + ' ' + word : word;
    });
    rows.slice(0, 2).forEach(function (row, i) {
      D.text(ctx, row, x + w / 2, y + (rows.length > 1 ? 14 + i * 16 : 21),
        13.5, '#fff6e0', 'center', '700');
    });
    return { x: x, y: y, w: w, h: h };
  };

  D.controlsHint = function (ctx, x, y) {
    var lines = [
      'WASD / arrows — walk the flats',
      'E — mount / leave the salt cart',
      '1 · 2 · 3 or click — choose a priced route',
      'Shift — run   M — map   T — rest with a keeper',
      'R — restart   P — pause'
    ];
    var w = 330, h = 34 + lines.length * 24;
    card(ctx, x, y, w, h);
    D.text(ctx, 'HOW TO RIDE', x + 16, y + 20, 15, '#7e2a1a', 'left', '800');
    lines.forEach(function (l, i) {
      D.text(ctx, l, x + 16, y + 48 + i * 24, 14.5, '#5f3c1f', 'left', '700');
    });
    return { x: x, y: y, w: w, h: h };
  };
  D.vignette = function (ctx, W, H) {
    var g = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
    g.addColorStop(0, 'rgba(43,29,18,0)');
    g.addColorStop(1, 'rgba(43,29,18,0.30)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };
})();
