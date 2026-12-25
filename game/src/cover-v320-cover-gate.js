/* v3.20 cover + gate contact fixes: Mara's fingers grip the letter's
   edge, her bicycle has two round wheels and clear handlebars with her
   hand on the grip, keeper shoes show above the headline, and
   Anselma's robe folds are fully opaque cloth. Panels, price tags,
   headlines and the top bar are never painted over. */
(function () {
  var G = window.SL3;
  if (!G || !G.sceneCover || !G.sceneGate) return;
  var prevCover = G.sceneCover, prevGate = G.sceneGate;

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
  function grain(c, x, y, w, h, n, seed) {
    var s = seed;
    for (var i = 0; i < n; i++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      var gx = x + (s % 1000) / 1000 * w;
      s = (s * 1103515245 + 12345) % 2147483648;
      var gy = y + (s % 1000) / 1000 * h;
      c.fillStyle = i % 3 ? 'rgba(90,55,25,0.15)' : 'rgba(255,246,220,0.18)';
      c.fillRect(gx, gy, 2, 2);
    }
  }
  /* fingers that overlap the edge of what they hold */
  function gripHand(c, x, y, ang, skin, s) {
    var dx = Math.cos(ang), dy = Math.sin(ang), px = -dy, py = dx, i;
    for (i = 0; i < 4; i++) {
      var off = (i - 1.5) * 9 * s;
      var fx = x + px * off, fy = y + py * off;
      var len = (26 - Math.abs(i - 1.5) * 4) * s;
      limb(c, fx, fy, fx + dx * len, fy + dy * len, 9.5 * s, '#7a4a2c');
      limb(c, fx, fy, fx + dx * len, fy + dy * len, 7.5 * s, skin);
      ell(c, fx + dx * len, fy + dy * len, 3.4 * s, 3.4 * s, skin);
    }
    ell(c, x - dx * 8 * s, y - dy * 8 * s, 15 * s, 13 * s, skin, ang);
    limb(c, x - px * 12 * s, y - py * 12 * s,
      x - px * 12 * s + dx * 16 * s - px * 6 * s,
      y - py * 12 * s + dy * 16 * s - py * 6 * s, 7 * s, skin); /* thumb */
  }
  function wheel(c, cx, cy, r) {
    ell(c, cx + r * 0.5, cy + r + 4, r * 0.95, 8, 'rgba(80,45,20,0.30)');
    c.beginPath(); c.arc(cx, cy, r, 0, 6.2832);
    c.strokeStyle = '#2c3840'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(cx, cy, r - 6, 0, 6.2832);
    c.strokeStyle = 'rgba(240,232,210,0.85)'; c.lineWidth = 2; c.stroke();
    for (var i = 0; i < 8; i++) {
      var a = i * 0.785 + 0.3;
      limb(c, cx, cy, cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5),
        2, 'rgba(235,228,205,0.9)');
    }
    ell(c, cx, cy, 7, 7, '#8a6a42');
    c.beginPath(); c.arc(cx, cy, r, 2.6, 4.2); /* lit rim, sun from left */
    c.strokeStyle = 'rgba(255,214,150,0.95)'; c.lineWidth = 3.5; c.stroke();
  }

  /* ---- COVER: hand on letter, whole bicycle, keeper shoes ---- */
  function cover(c) {
    /* salt ground + trousers painted over the old floating arm */
    poly(c, [[392, 520], [660, 520], [660, 650], [392, 650]], '#d9b078');
    poly(c, [[392, 520], [660, 520], [660, 560], [392, 575]], '#e2c08a');
    poly(c, [[300, 520], [368, 528], [392, 640], [318, 640]], '#2e6a72'); /* her legs */
    poly(c, [[372, 530], [428, 522], [478, 636], [420, 642]], '#25606a');
    poly(c, [[312, 640], [396, 640], [390, 618], [322, 620]], '#4a3421'); /* shoes */
    poly(c, [[416, 642], [486, 636], [476, 614], [424, 618]], '#4a3421');
    for (var e = 0; e < 5; e++) /* feather the ground patch edges */
      ell(c, 394, 535 + e * 28, 22, 15, 'rgba(217,176,120,0.55)');
    for (var cr = 0; cr < 6; cr++)
      curve(c, [[410 + cr * 40, 612 + (cr % 2) * 18], [432 + cr * 40, 620 + (cr % 2) * 18],
        [458 + cr * 40, 614 + (cr % 2) * 18]], 2, 'rgba(255,244,214,0.5)');
    grain(c, 392, 520, 268, 130, 160, 5150);
    /* the bicycle, whole: two round wheels, frame, clear handlebars */
    wheel(c, 172, 598, 46);
    wheel(c, 360, 598, 46);
    limb(c, 172, 598, 258, 514, 6, '#2e6a72'); /* seat stay */
    limb(c, 258, 514, 268, 592, 6, '#2e6a72');
    limb(c, 268, 592, 345, 522, 7, '#25606a'); /* down tube */
    limb(c, 258, 514, 345, 522, 6, '#2e6a72'); /* top tube */
    limb(c, 345, 522, 360, 598, 6, '#33424a'); /* fork */
    limb(c, 172, 598, 268, 592, 5, '#25606a');
    ell(c, 268, 592, 11, 11, '#8a6a42'); /* crank */
    limb(c, 268, 592, 244, 616, 5, '#33424a');
    poly(c, [[232, 506], [282, 506], [272, 520], [240, 520]], '#5f3c20'); /* saddle */
    limb(c, 345, 522, 332, 488, 7, '#33424a'); /* stem */
    curve(c, [[298, 478], [330, 466], [362, 480]], 7, '#33424a'); /* handlebars */
    limb(c, 298, 478, 292, 492, 9, '#5f3c20'); /* grips */
    limb(c, 362, 480, 368, 494, 9, '#5f3c20');
    /* satchel low on the rear rack, clear of the bars */
    limb(c, 150, 540, 196, 528, 5, '#5f3c20');
    rr(c, 104, 536, 82, 72, 10); c.fillStyle = '#175263'; c.fill();
    c.strokeStyle = '#0f3d4a'; c.lineWidth = 3; c.stroke();
    rr(c, 104, 536, 82, 24, 10); c.fillStyle = '#1f6a7d'; c.fill();
    ell(c, 145, 578, 12, 12, '#d9a83c');
    /* her left forearm reaches the grip: hand ON the handlebar */
    limb(c, 252, 468, 300, 486, 24, '#b03a2e');
    gripHand(c, 296, 490, 0.5, '#eebd94', 0.85);
    /* the letter, redrawn opaque so her hand can grip its edge */
    c.save();
    rr(c, 398, 440, 244, 168, 10);
    c.fillStyle = '#f7ecd2'; c.fill();
    c.strokeStyle = '#8a6a42'; c.lineWidth = 3; c.stroke();
    c.clip();
    poly(c, [[398, 440], [642, 440], [520, 536]], '#efe0bc'); /* flap */
    c.beginPath(); c.moveTo(398, 440); c.lineTo(520, 536); c.lineTo(642, 440);
    c.strokeStyle = '#b08a5a'; c.lineWidth = 2.5; c.stroke();
    poly(c, [[398, 608], [398, 500], [470, 560]], 'rgba(200,165,110,0.35)');
    poly(c, [[642, 608], [642, 500], [570, 560]], 'rgba(200,165,110,0.35)');
    c.fillStyle = '#5a4028'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = 'bold 40px Georgia,serif'; c.fillText('LETTER', 448, 492);
    c.font = 'italic bold 27px Georgia,serif'; c.fillStyle = '#8e2c22';
    c.fillText('for Keeper Bao', 448, 532);
    c.font = 'italic 20px Georgia,serif'; c.fillStyle = '#5a4028';
    c.fillText('via Bell Causeway', 448, 562);
    c.font = '18px Georgia,serif';
    c.fillText('letter 5 of 6 - keep dry', 448, 590);
    ell(c, 618, 586, 18, 18, '#b03a2e');
    c.fillStyle = '#fff3da'; c.font = 'bold 26px Georgia,serif';
    c.textAlign = 'center'; c.fillText('5', 618, 588);
    c.restore();
    /* her right sleeve + fingers overlapping the letter's left edge */
    limb(c, 352, 452, 404, 508, 34, '#b03a2e');
    poly(c, [[382, 484], [410, 512], [396, 528], [368, 500]], '#8e2c22'); /* cuff */
    gripHand(c, 402, 516, 0.12, '#eebd94', 1.15);
    /* keeper hems and shoes above the headline */
    var keepers = [[662, '#175263'], [752, '#1c4a56'], [852, '#4a2a72']];
    keepers.forEach(function (k) {
      poly(c, [[k[0], 598], [k[0] + 72, 598], [k[0] + 78, 632], [k[0] - 6, 632]], k[1]);
      poly(c, [[k[0] + 30, 598], [k[0] + 44, 598], [k[0] + 48, 632], [k[0] + 32, 632]],
        'rgba(0,0,0,0.22)');
      poly(c, [[k[0] + 2, 646], [k[0] + 34, 646], [k[0] + 30, 632], [k[0] + 6, 632]], '#3a2818');
      poly(c, [[k[0] + 42, 646], [k[0] + 74, 646], [k[0] + 68, 632], [k[0] + 46, 632]], '#3a2818');
    });
    /* Keeper Cuong's name pill back on top of his hem */
    rr(c, 824, 600, 132, 32, 9); c.fillStyle = '#17303e'; c.fill();
    c.strokeStyle = '#c9a24d'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f7ecd2'; c.font = 'bold 16px Georgia,serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('Keeper Cuong', 838, 617);
    grain(c, 120, 460, 560, 180, 200, 6060);
  }

  /* ---- GATE: Anselma's robe in fully opaque cloth ---- */
  function gate(c) {
    /* robe body: solid purple, no translucent wash anywhere */
    poly(c, [[398, 288], [548, 288], [592, 612], [352, 612]], '#5e2f8c');
    poly(c, [[398, 288], [446, 288], [430, 612], [352, 612]], '#6d3a9e'); /* lit left */
    poly(c, [[500, 288], [548, 288], [592, 612], [528, 612]], '#4a2170'); /* shade right */
    /* opaque fold wedges with hard edges, alternating tones */
    var folds = [
      [[420, 330], [448, 326], [440, 612], [402, 612], '#4a2170'],
      [[462, 340], [486, 336], [492, 612], [458, 612], '#7d47ad'],
      [[512, 330], [536, 334], [556, 612], [520, 612], '#552a80'],
      [[380, 360], [402, 352], [388, 612], [360, 612], '#7d47ad']
    ];
    folds.forEach(function (f) { poly(c, f.slice(0, 4), f[4]); });
    curve(c, [[404, 300], [380, 450], [366, 606]], 6, 'rgba(255,214,150,0.95)'); /* rim */
    /* gold sash, opaque, over the robe */
    poly(c, [[404, 292], [452, 292], [580, 430], [540, 462]], '#c9a24d');
    poly(c, [[404, 292], [428, 292], [552, 446], [540, 462]], '#e0bc66');
    poly(c, [[452, 292], [466, 300], [580, 430], [566, 442]], '#a8842e');
    /* collar */
    c.beginPath(); c.ellipse(472, 292, 52, 20, 0, 0.15, 3.0);
    c.fillStyle = '#175263'; c.fill();
    /* her stamping arm: solid sleeve to the cuff */
    poly(c, [[520, 306], [566, 330], [652, 428], [612, 462]], '#5e2f8c');
    poly(c, [[520, 306], [544, 318], [630, 442], [612, 462]], '#6d3a9e');
    poly(c, [[566, 330], [652, 428], [634, 448], [548, 352]], '#4a2170');
    limb(c, 618, 452, 646, 424, 10, '#c9a24d'); /* cuff band */
    ell(c, 408, 294, 40, 17, '#6d3a9e'); /* rounded shoulders */
    ell(c, 538, 294, 40, 17, '#552a80');
    c.fillStyle = '#e8d9b8'; c.fillRect(646, 352, 60, 118); /* hut wall over old ghost hand */
    limb(c, 666, 352, 666, 470, 3, 'rgba(150,120,80,0.6)');
    limb(c, 688, 352, 688, 470, 3, 'rgba(150,120,80,0.6)');
    /* the letter, redrawn opaque above the robe, clear of tag B */
    c.save();
    rr(c, 428, 392, 216, 152, 8);
    c.fillStyle = '#f7ecd2'; c.fill();
    c.strokeStyle = '#8a6a42'; c.lineWidth = 3; c.stroke();
    c.clip();
    poly(c, [[428, 544], [428, 470], [500, 520]], 'rgba(200,165,110,0.35)');
    c.fillStyle = '#5a4028'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = 'bold 37px Georgia,serif'; c.fillText('LETTER', 452, 428);
    c.font = 'bold 30px Georgia,serif'; c.fillText('SALTGATE', 452, 466);
    c.font = 'italic 21px Georgia,serif';
    c.fillText('for the keeper', 452, 498);
    limb(c, 452, 522, 560, 522, 2.5, 'rgba(110,80,50,0.7)');
    ell(c, 606, 506, 23, 23, '#c44a3a');
    c.fillStyle = '#fff3da'; c.font = 'bold 22px Georgia,serif';
    c.textAlign = 'center'; c.fillText('2', 606, 508);
    c.restore();
    /* PAID seal + her hand gripping the stamp above it */
    ell(c, 642, 442, 27, 27, '#b03a2e');
    ell(c, 642, 442, 21, 21, '#c44a3a');
    c.fillStyle = '#fff3da'; c.font = 'bold 15px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('PAID', 642, 443);
    poly(c, [[630, 416], [654, 416], [648, 392], [636, 392]], '#5f3c20'); /* stamp */
    ell(c, 642, 388, 13, 11, '#8a5a34');
    gripHand(c, 640, 396, 1.25, '#e3aa7d', 0.95);
    /* her other hand holds the letter's lower-left edge */
    limb(c, 420, 520, 438, 556, 26, '#5e2f8c');
    gripHand(c, 440, 552, -0.35, '#e3aa7d', 1.0);
    /* price tag B back on top of the robe hem, text unchanged */
    rr(c, 450, 532, 202, 78, 12); c.fillStyle = '#a52a24'; c.fill();
    c.strokeStyle = '#f7ecd2'; c.lineWidth = 2.5; c.stroke();
    ell(c, 486, 571, 24, 24, '#f7ecd2');
    c.fillStyle = '#a52a24'; c.font = 'bold 26px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('B', 486, 573);
    c.fillStyle = '#fff3da'; c.font = 'bold 31px Georgia,serif'; c.textAlign = 'left';
    c.fillText('+150 -60', 522, 561);
    c.font = '16px Georgia,serif'; c.fillText('slip the mud-cut', 522, 591);
    grain(c, 360, 300, 240, 300, 240, 7070);
  }

  G.sceneCover = function (c, state) { prevCover(c, state); cover(c); };
  G.sceneGate = function (c, state) { prevGate(c, state); gate(c); };
})();
