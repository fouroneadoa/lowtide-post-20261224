/* THE SALT LEDGER — people and the salt cart.
   Mara Venn, 17: brick-red coat, turmeric scarf flying right with the
   morning wind, braid, leather satchel with the sealed letters. She is
   drawn LARGE in the foreground of every frame — the human moment at
   the centre, never a HUD number. Keepers share her figure language
   with their district colours. Sun from the left, shadows to the right. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  var D = SL.draw;

  /* Mara standing/walking, feet at (x,y), height h. pose: 'stand' |
     'pull' (hauling the cart) | 'push' | 'wave' | 'read'. */
  D.mara = function (ctx, x, y, h, pose) {
    pose = pose || 'stand';
    var u = h / 100;
    D.longShadow(ctx, x, y, h * 0.62, h * 0.075, 0.32);
    var lean = pose === 'pull' ? 0.16 : pose === 'push' ? -0.10 : 0.03;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(lean * 0.35);
    /* Boots and legs, mid-stride. */
    ctx.strokeStyle = '#4a3220';
    ctx.lineWidth = 7 * u;
    ctx.lineCap = 'round';
    var stride = pose === 'stand' || pose === 'read' ? 4 : 13;
    ctx.beginPath();
    ctx.moveTo(-3 * u, -34 * u); ctx.lineTo(-stride * u, -14 * u); ctx.lineTo(-(stride + 3) * u, -1 * u);
    ctx.moveTo(3 * u, -34 * u); ctx.lineTo(stride * 0.8 * u, -16 * u); ctx.lineTo((stride + 6) * u, -2 * u);
    ctx.stroke();
    /* Boots, mud-caked pink. */
    ctx.fillStyle = '#5a3a28';
    [[-(stride + 3), -3], [stride + 6, -4]].forEach(function (b) {
      ctx.beginPath();
      ctx.ellipse(b[0] * u + 3 * u, b[1] * u, 7 * u, 3.4 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c98a6d';
      ctx.beginPath();
      ctx.ellipse(b[0] * u + 5 * u, b[1] * u - 1.6 * u, 4.4 * u, 1.8 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5a3a28';
    });
    /* Coat: brick red, flared skirt, lit left edge, shaded right. */
    var coat = ctx.createLinearGradient(-16 * u, 0, 16 * u, 0);
    coat.addColorStop(0, '#d2543f');
    coat.addColorStop(0.55, '#b83a2e');
    coat.addColorStop(1, '#8c2a20');
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(-9 * u, -78 * u);
    ctx.quadraticCurveTo(-15 * u, -52 * u, -17 * u, -30 * u);
    ctx.quadraticCurveTo(0, -24 * u, 17 * u, -30 * u);
    ctx.quadraticCurveTo(14 * u, -54 * u, 9 * u, -78 * u);
    ctx.quadraticCurveTo(0, -83 * u, -9 * u, -78 * u);
    ctx.closePath(); ctx.fill();
    /* Coat hem salt dust. */
    ctx.fillStyle = 'rgba(253,240,210,0.75)';
    ctx.beginPath();
    ctx.ellipse(0, -28 * u, 16 * u, 3.2 * u, 0, 0, Math.PI);
    ctx.fill();
    /* Belt and brass buckle. */
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(-11 * u, -56 * u, 22 * u, 5 * u);
    ctx.fillStyle = '#e8b64c';
    ctx.fillRect(-3 * u, -55.4 * u, 6 * u, 3.8 * u);
    /* Satchel with letter corners poking out. */
    ctx.save();
    ctx.translate(13 * u, -50 * u);
    ctx.rotate(0.10);
    ctx.fillStyle = '#fff6e0';
    ctx.fillRect(-6 * u, -13 * u, 9 * u, 8 * u);
    ctx.fillRect(1 * u, -14 * u, 8 * u, 8 * u);
    ctx.fillStyle = '#c94f36';
    ctx.beginPath(); ctx.arc(5 * u, -10 * u, 2 * u, 0, Math.PI * 2); ctx.fill();
    var sat = ctx.createLinearGradient(-9 * u, 0, 9 * u, 0);
    sat.addColorStop(0, '#8a5a33'); sat.addColorStop(1, '#5f3c1f');
    ctx.fillStyle = sat;
    D.rr(ctx, -9 * u, -8 * u, 18 * u, 17 * u, 3 * u); ctx.fill();
    ctx.fillStyle = '#6b4226';
    D.rr(ctx, -9 * u, -8 * u, 18 * u, 7 * u, 3 * u); ctx.fill();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.arc(0, -1 * u, 2.2 * u, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    /* Satchel strap across the coat. */
    ctx.strokeStyle = '#5f3c1f';
    ctx.lineWidth = 3.4 * u;
    ctx.beginPath();
    ctx.moveTo(-8 * u, -76 * u); ctx.lineTo(12 * u, -52 * u);
    ctx.stroke();
    /* Arms by pose. */
    ctx.strokeStyle = '#a33327';
    ctx.lineWidth = 6.4 * u;
    if (pose === 'pull') {
      ctx.beginPath();
      ctx.moveTo(-8 * u, -74 * u); ctx.lineTo(-20 * u, -58 * u); ctx.lineTo(-30 * u, -46 * u);
      ctx.moveTo(8 * u, -74 * u); ctx.lineTo(-6 * u, -56 * u); ctx.lineTo(-28 * u, -44 * u);
      ctx.stroke();
    } else if (pose === 'wave') {
      ctx.beginPath();
      ctx.moveTo(-8 * u, -74 * u); ctx.lineTo(-16 * u, -56 * u);
      ctx.moveTo(8 * u, -74 * u); ctx.lineTo(20 * u, -92 * u);
      ctx.stroke();
    } else if (pose === 'read') {
      ctx.beginPath();
      ctx.moveTo(-8 * u, -74 * u); ctx.lineTo(-7 * u, -58 * u);
      ctx.moveTo(8 * u, -74 * u); ctx.lineTo(9 * u, -58 * u);
      ctx.stroke();
      /* The letter, held open. */
      ctx.fillStyle = '#fff6e0';
      ctx.save();
      ctx.translate(1 * u, -62 * u); ctx.rotate(-0.06);
      ctx.fillRect(-11 * u, -8 * u, 22 * u, 15 * u);
      ctx.strokeStyle = 'rgba(43,29,18,0.5)'; ctx.lineWidth = 1 * u;
      for (var i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(-8 * u, -4 * u + i * 3.4 * u);
        ctx.lineTo(8 * u, -4 * u + i * 3.4 * u);
        ctx.stroke();
      }
      ctx.fillStyle = '#c94f36';
      ctx.beginPath(); ctx.arc(7 * u, 4 * u, 2.4 * u, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.moveTo(-8 * u, -74 * u); ctx.lineTo(-17 * u, -54 * u);
      ctx.moveTo(8 * u, -74 * u); ctx.lineTo(15 * u, -56 * u);
      ctx.stroke();
    }
    /* Hands. */
    ctx.fillStyle = '#e8b08a';
    [[-17, -54], [15, -56]].forEach(function (hd) {
      if (pose !== 'stand') return;
      ctx.beginPath(); ctx.arc(hd[0] * u, hd[1] * u, 3.2 * u, 0, Math.PI * 2); ctx.fill();
    });
    /* BRICK-RED scarf wrapped round neck and shoulders, tail down the
       back — drawn BEFORE the head so it can never read as a beard. */
    ctx.fillStyle = '#8c2a20';
    ctx.beginPath();
    ctx.moveTo(-10 * u, -78 * u);
    ctx.quadraticCurveTo(-16 * u, -62 * u, -13 * u, -48 * u);
    ctx.quadraticCurveTo(-7 * u, -52 * u, -6 * u, -70 * u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a33327';
    ctx.beginPath(); ctx.ellipse(0, -77 * u, 10.5 * u, 4.6 * u, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c94f36';
    ctx.beginPath(); ctx.ellipse(-2 * u, -78.6 * u, 8 * u, 2.6 * u, -0.08, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(70,20,14,0.65)'; ctx.lineWidth = 1.3 * u;
    ctx.beginPath(); ctx.ellipse(0, -76.4 * u, 10 * u, 4 * u, 0, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
    /* Neck, then a clear young face: bright skin, chin above the scarf. */
    ctx.fillStyle = '#e8a87c'; ctx.fillRect(-2.6 * u, -82 * u, 5.2 * u, 6 * u);
    var skin = ctx.createLinearGradient(-9 * u, 0, 9 * u, 0);
    skin.addColorStop(0, '#ffd9b0'); skin.addColorStop(0.6, '#f2c49b'); skin.addColorStop(1, '#e0a173');
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.ellipse(0, -89 * u, 8.6 * u, 9.6 * u, 0, 0, Math.PI * 2); ctx.fill();
    /* BLACK hair: high bun + swept fringe + side locks framing the face. */
    ctx.fillStyle = '#1e120a';
    ctx.beginPath(); ctx.arc(-1 * u, -100.5 * u, 5.2 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c94f36';
    ctx.beginPath(); ctx.arc(-1 * u, -100.5 * u, 1.9 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e120a';
    ctx.beginPath();
    ctx.ellipse(0, -94.5 * u, 9 * u, 6.4 * u, 0, Math.PI, Math.PI * 2);
    ctx.quadraticCurveTo(6 * u, -90.5 * u, 2 * u, -92.5 * u);
    ctx.quadraticCurveTo(-4 * u, -90 * u, -9 * u, -93 * u);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-8.4 * u, -87 * u, 2.5 * u, 7.5 * u, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8.4 * u, -87.5 * u, 2.3 * u, 6.8 * u, -0.1, 0, Math.PI * 2); ctx.fill();
    /* Face: big eyes with lashes, nose, small mouth — a 17-year-old girl. */
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(3.2 * u, -88.4 * u, 1.9 * u, 2.3 * u, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7.4 * u, -88.4 * u, 1.7 * u, 2.1 * u, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241407';
    ctx.beginPath(); ctx.arc(3.8 * u, -88.2 * u, 1.25 * u, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(7.9 * u, -88.2 * u, 1.15 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(4.2 * u, -88.9 * u, 0.42 * u, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8.3 * u, -88.9 * u, 0.38 * u, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#241407'; ctx.lineWidth = 1.25 * u; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(1.2 * u, -90.2 * u); ctx.quadraticCurveTo(3.4 * u, -91.4 * u, 5.4 * u, -90.2 * u);
    ctx.moveTo(5.8 * u, -90.2 * u); ctx.quadraticCurveTo(7.6 * u, -91.3 * u, 9.2 * u, -90.1 * u);
    ctx.moveTo(1.4 * u, -92.6 * u); ctx.lineTo(5.2 * u, -93.2 * u);
    ctx.moveTo(6 * u, -93.2 * u); ctx.lineTo(9.2 * u, -92.6 * u);
    ctx.stroke();
    ctx.strokeStyle = '#c97e52'; ctx.lineWidth = 1.15 * u;
    ctx.beginPath();
    ctx.moveTo(5.8 * u, -87.6 * u); ctx.lineTo(5 * u, -84.9 * u); ctx.lineTo(6.4 * u, -84.6 * u);
    ctx.stroke();
    ctx.strokeStyle = '#b23a2e'; ctx.lineWidth = 1.6 * u;
    ctx.beginPath(); ctx.arc(5 * u, -83.4 * u, 2.3 * u, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
    ctx.fillStyle = 'rgba(232,110,90,0.55)';
    ctx.beginPath(); ctx.ellipse(-2.6 * u, -84.8 * u, 3.1 * u, 2 * u, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8.6 * u, -84.8 * u, 2.2 * u, 1.7 * u, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  /* The salt cart: two big wheels, sacks of ledger salt, letter box,
     turmeric flag. Centre of the cart bed at (x,y), width w. */
  D.cart = function (ctx, x, y, w, opts) {
    opts = opts || {};
    var u = w / 100;
    D.longShadow(ctx, x, y + 26 * u, w * 0.72, w * 0.09, 0.34);
    /* Wheels with spokes, mud on the rims. */
    [-32, 32].forEach(function (off) {
      var wx = x + off * u, wy = y + 16 * u, wr = 17 * u;
      ctx.strokeStyle = '#5f3c1f';
      ctx.lineWidth = 4.4 * u;
      ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(201,138,109,0.9)';
      ctx.lineWidth = 2.6 * u;
      ctx.beginPath(); ctx.arc(wx, wy, wr, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
      ctx.strokeStyle = '#8a5a33';
      ctx.lineWidth = 2.4 * u;
      for (var s = 0; s < 6; s++) {
        var a = (s / 6) * Math.PI * 2 + (opts.wheelAngle || 0.4);
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr);
        ctx.stroke();
      }
      ctx.fillStyle = '#e8b64c';
      ctx.beginPath(); ctx.arc(wx, wy, 3.6 * u, 0, Math.PI * 2); ctx.fill();
    });
    /* Axle and shafts reaching left toward Mara's hands. */
    ctx.strokeStyle = '#6b4226';
    ctx.lineWidth = 4 * u;
    ctx.beginPath(); ctx.moveTo(x - 32 * u, y + 16 * u); ctx.lineTo(x + 32 * u, y + 16 * u); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 30 * u, y + 8 * u); ctx.lineTo(x - 78 * u, y - 8 * u);
    ctx.moveTo(x - 30 * u, y + 14 * u); ctx.lineTo(x - 76 * u, y - 2 * u);
    ctx.stroke();
    /* Bed: planks lit left, shaded right. */
    var bed = ctx.createLinearGradient(x - 46 * u, 0, x + 46 * u, 0);
    bed.addColorStop(0, '#a06a3a'); bed.addColorStop(1, '#6f4525');
    ctx.fillStyle = bed;
    D.rr(ctx, x - 46 * u, y - 16 * u, 92 * u, 26 * u, 4 * u); ctx.fill();
    ctx.strokeStyle = 'rgba(43,29,18,0.45)';
    ctx.lineWidth = 1.6 * u;
    for (var p = 1; p < 4; p++) {
      ctx.beginPath();
      ctx.moveTo(x - 46 * u, y - 16 * u + p * 6.5 * u);
      ctx.lineTo(x + 46 * u, y - 16 * u + p * 6.5 * u);
      ctx.stroke();
    }
    /* Salt sacks, stamped. */
    [[-26, -27, 27], [2, -30, 30], [28, -25, 23]].forEach(function (sack, i) {
      var sg = ctx.createLinearGradient(x + (sack[0] - 14) * u, 0, x + (sack[0] + 14) * u, 0);
      sg.addColorStop(0, '#fdf3dc'); sg.addColorStop(1, '#e3cfa5');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(x + sack[0] * u, y + sack[1] * u, sack[2] * 0.52 * u, sack[2] * 0.40 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = i % 2 ? '#1f8a80' : '#c94f36';
      ctx.beginPath();
      ctx.arc(x + sack[0] * u, y + sack[1] * u, 4.6 * u, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff6e0';
      D.text(ctx, 'S', x + sack[0] * u, y + sack[1] * u + 0.5 * u, 7 * u, '#fff6e0', 'center', '800');
    });
    /* Letter box, turmeric, with the sealed letter visible. */
    ctx.fillStyle = '#e8b64c';
    D.rr(ctx, x + 30 * u, y - 46 * u, 20 * u, 24 * u, 3 * u); ctx.fill();
    ctx.fillStyle = '#c98a1b';
    ctx.fillRect(x + 30 * u, y - 46 * u, 20 * u, 6 * u);
    ctx.fillStyle = '#2b1d12';
    ctx.fillRect(x + 34 * u, y - 36 * u, 12 * u, 2.6 * u);
    if (opts.wetLetter) {
      ctx.save();
      ctx.translate(x + 40 * u, y - 52 * u);
      ctx.rotate(0.18);
      ctx.fillStyle = '#d8c9a8';
      ctx.fillRect(-11 * u, -8 * u, 22 * u, 15 * u);
      ctx.fillStyle = 'rgba(31,138,128,0.55)';
      ctx.beginPath();
      ctx.ellipse(0, 3 * u, 10 * u, 4.4 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8c2a20';
      ctx.beginPath(); ctx.arc(6 * u, 3 * u, 2.6 * u, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    /* Flag on the cart corner. */
    D.flagPole(ctx, x + 44 * u, y - 14 * u, 52 * u, '#e8b64c');
  };

  /* A keeper figure in district colours, feet at (x,y), height h. */
  D.keeper = function (ctx, x, y, h, colour, pose) {
    var u = h / 100;
    D.longShadow(ctx, x, y, h * 0.55, h * 0.07, 0.30);
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#4a3220';
    ctx.lineWidth = 6.6 * u; ctx.lineCap = 'round';
    var stride = pose === 'haul' ? 14 : 5;
    ctx.beginPath();
    ctx.moveTo(-3 * u, -32 * u); ctx.lineTo(-stride * u, -2 * u);
    ctx.moveTo(3 * u, -32 * u); ctx.lineTo(stride * u, -2 * u);
    ctx.stroke();
    var coat = ctx.createLinearGradient(-15 * u, 0, 15 * u, 0);
    coat.addColorStop(0, colour); coat.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(-9 * u, -76 * u);
    ctx.quadraticCurveTo(-16 * u, -50 * u, -15 * u, -28 * u);
    ctx.quadraticCurveTo(0, -23 * u, 15 * u, -28 * u);
    ctx.quadraticCurveTo(14 * u, -52 * u, 9 * u, -76 * u);
    ctx.quadraticCurveTo(0, -81 * u, -9 * u, -76 * u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.moveTo(4 * u, -78 * u);
    ctx.quadraticCurveTo(14 * u, -52 * u, 15 * u, -28 * u);
    ctx.quadraticCurveTo(8 * u, -25 * u, 4 * u, -26 * u);
    ctx.closePath(); ctx.fill();
    /* Apron. */
    ctx.fillStyle = 'rgba(253,243,220,0.92)';
    ctx.beginPath();
    ctx.moveTo(-7 * u, -58 * u); ctx.lineTo(7 * u, -58 * u);
    ctx.lineTo(9 * u, -30 * u); ctx.lineTo(-9 * u, -30 * u);
    ctx.closePath(); ctx.fill();
    /* Arms: hauling a rope, or open in welcome. */
    ctx.strokeStyle = colour;
    ctx.lineWidth = 6 * u;
    if (pose === 'haul') {
      ctx.beginPath();
      ctx.moveTo(-8 * u, -72 * u); ctx.lineTo(16 * u, -58 * u);
      ctx.moveTo(8 * u, -72 * u); ctx.lineTo(26 * u, -52 * u);
      ctx.stroke();
      ctx.strokeStyle = '#8a5a33';
      ctx.lineWidth = 3 * u;
      ctx.beginPath();
      ctx.moveTo(26 * u, -52 * u); ctx.lineTo(64 * u, -38 * u);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-8 * u, -72 * u); ctx.lineTo(-19 * u, -60 * u);
      ctx.moveTo(8 * u, -72 * u); ctx.lineTo(19 * u, -62 * u);
      ctx.stroke();
    }
    /* Head with keeper's cap. */
    ctx.fillStyle = '#e8b08a';
    ctx.beginPath(); ctx.arc(0, -86 * u, 9 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a2417';
    ctx.beginPath(); ctx.arc(-1 * u, -89 * u, 9.2 * u, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b64c';
    ctx.fillRect(-10 * u, -94.5 * u, 20 * u, 3.2 * u);
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath(); ctx.arc(3 * u, -86 * u, 1.1 * u, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(7 * u, -86 * u, 1.1 * u, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  /* Reed boat with boatman poling, centre at (x,y), length w. */
  D.boat = function (ctx, x, y, w) {
    var u = w / 100;
    ctx.fillStyle = 'rgba(15,110,107,0.45)';
    ctx.beginPath();
    ctx.ellipse(x + 8 * u, y + 12 * u, w * 0.58, w * 0.10, 0, 0, Math.PI * 2);
    ctx.fill();
    /* Hull: woven reeds, upturned bow. */
    var hull = ctx.createLinearGradient(x - 50 * u, 0, x + 50 * u, 0);
    hull.addColorStop(0, '#c9a24d'); hull.addColorStop(1, '#8a6b2a');
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(x - 52 * u, y - 16 * u);
    ctx.quadraticCurveTo(x - 40 * u, y + 10 * u, x, y + 13 * u);
    ctx.quadraticCurveTo(x + 42 * u, y + 10 * u, x + 54 * u, y - 22 * u);
    ctx.quadraticCurveTo(x + 30 * u, y - 8 * u, x, y - 7 * u);
    ctx.quadraticCurveTo(x - 32 * u, y - 8 * u, x - 52 * u, y - 16 * u);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(90,64,24,0.6)';
    ctx.lineWidth = 1.8 * u;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(x - 46 * u + i * 4 * u, y - 8 * u + i * 4.6 * u);
      ctx.quadraticCurveTo(x, y + 2 * u + i * 3.4 * u, x + 48 * u - i * 5 * u, y - 12 * u + i * 4.6 * u);
      ctx.stroke();
    }
    /* Parcels and the letter box aboard. */
    ctx.fillStyle = '#fdf3dc';
    D.rr(ctx, x - 30 * u, y - 22 * u, 22 * u, 15 * u, 3 * u); ctx.fill();
    ctx.fillStyle = '#e8b64c';
    D.rr(ctx, x - 4 * u, y - 26 * u, 17 * u, 19 * u, 3 * u); ctx.fill();
    ctx.fillStyle = '#2b1d12';
    ctx.fillRect(x, y - 19 * u, 9 * u, 2.2 * u);
    /* Boatman standing, pole in the water. */
    D.keeper(ctx, x + 30 * u, y - 6 * u, 62 * u, '#1f7a72', 'haul');
    ctx.strokeStyle = '#6b4226';
    ctx.lineWidth = 3.4 * u;
    ctx.beginPath();
    ctx.moveTo(x + 44 * u, y - 44 * u);
    ctx.lineTo(x + 62 * u, y + 16 * u);
    ctx.stroke();
    D.flagPole(ctx, x - 48 * u, y - 12 * u, 44 * u, '#1f8a80');
  };
})();
