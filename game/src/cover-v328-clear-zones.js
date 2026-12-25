/* THE SALT LEDGER v3.28 — clear zones.
   v3.27 lesson: overlay mass with no forbidden zones ate the text
   layer (gate panel C ring + sum 645 + PAID seal covered, HER ROAD
   label truncated, trophy decisions + final-page line covered,
   beige backdrop showing behind climax labels, Petter sleeves the
   same tone as his body). This layer fixes z-order and tone only:
   every panel/tag/label/seal is repainted whole, opaque, on TOP of
   the mass, and every new mass object is declared with a bbox and
   audited against the forbidden zones of its frame (padding 12px).
   No number, price, name or panel size changes. */
(function () {
  'use strict';
  var W = 1280, H = 720, PAD = 12;
  var NAVY = '#17324a', NAVY2 = '#1d425f', CREAM = '#f7ecd2',
      PAPER = '#fdf6e0', INK = '#2c2118', GOLD = '#c98a1e',
      RED = '#a52a1e', TEAL = '#17616b';

  /* Forbidden zones: bbox of every text-layer object per frame.
     New mass must stay PAD px clear of every zone in its frame. */
  var ZONES = {
    cover: [
      { n: 'panel', x: 946, y: 242, w: 320, h: 400 },
      { n: 'tagA', x: 540, y: 312, w: 152, h: 64 },
      { n: 'tagB', x: 698, y: 306, w: 228, h: 70 },
      { n: 'tagC', x: 22, y: 402, w: 136, h: 62 },
      { n: 'law', x: 12, y: 642, w: 760, h: 42 }
    ],
    climax: [
      { n: 'panel', x: 946, y: 244, w: 320, h: 196 },
      { n: 'tagB', x: 664, y: 242, w: 264, h: 70 },
      { n: 'wetBanner', x: 22, y: 240, w: 368, h: 68 },
      { n: 'maraLabel', x: 388, y: 252, w: 240, h: 36 },
      { n: 'petterLabel', x: 338, y: 310, w: 224, h: 46 },
      { n: 'ysoldeLabel', x: 638, y: 324, w: 232, h: 36 },
      { n: 'baoLabel', x: 752, y: 368, w: 176, h: 36 },
      { n: 'tidePill', x: 948, y: 544, w: 318, h: 34 }
    ],
    gate: [
      { n: 'panel', x: 946, y: 244, w: 320, h: 398 },
      { n: 'tagA', x: 662, y: 434, w: 152, h: 68 },
      { n: 'tagB', x: 425, y: 564, w: 220, h: 82 },
      { n: 'tagC', x: 22, y: 382, w: 150, h: 64 },
      { n: 'herRoadLabel', x: 172, y: 604, w: 268, h: 38 },
      { n: 'paidSeal', x: 560, y: 388, w: 80, h: 80 },
      { n: 'letter', x: 432, y: 392, w: 206, h: 176 }
    ],
    trophy: [
      { n: 'panel', x: 878, y: 244, w: 388, h: 402 },
      { n: 'ledgerBook', x: 688, y: 496, w: 166, h: 140 },
      { n: 'maraLabel', x: 348, y: 394, w: 238, h: 38 },
      { n: 'tomasLabel', x: 304, y: 554, w: 206, h: 38 }
    ]
  };
  /* New mass painted by this layer, declared before painting. */
  var MASS = {
    cover: [],
    climax: [
      { n: 'terrainStripWest', x: 332, y: 368, w: 282, h: 14 },
      { n: 'terrainStripEast', x: 638, y: 372, w: 102, h: 12 },
      { n: 'terrainGap', x: 574, y: 310, w: 52, h: 46 },
      { n: 'petterSleeves', x: 438, y: 424, w: 168, h: 124 }
    ],
    gate: [],
    trophy: []
  };
  var LABELS = []; /* {frame,text,x,y,w,h,tw} filled while painting */

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function txt(c, s, x, y, font, color, align) {
    c.font = font; c.fillStyle = color;
    c.textAlign = align || 'left'; c.textBaseline = 'alphabetic';
    c.fillText(s, x, y);
    return c.measureText(s).width;
  }
  var SERIF = "Georgia,'Times New Roman',serif";
  function pill(c, frame, x, y, w, h, s, size) {
    rr(c, x, y, w, h, 9);
    c.fillStyle = NAVY; c.fill();
    c.lineWidth = 2; c.strokeStyle = '#d9b96a'; c.stroke();
    var tw = txt(c, s, x + w / 2, y + h / 2 + size * 0.36,
      'bold ' + size + 'px ' + SERIF, CREAM, 'center');
    LABELS.push({ frame: frame, text: s, x: x, y: y, w: w, h: h, tw: tw });
  }
  function panelShell(c, x, y, w, h, title, sub, titleSize) {
    rr(c, x, y, w, h, 12);
    c.fillStyle = PAPER; c.fill();
    c.lineWidth = 3; c.strokeStyle = NAVY; c.stroke();
    c.save(); rr(c, x, y, w, h, 12); c.clip();
    c.fillStyle = NAVY; c.fillRect(x, y, w, sub ? 56 : 44);
    c.restore();
    txt(c, title, x + 16, y + (sub ? 30 : 30),
      'bold ' + titleSize + 'px ' + SERIF, CREAM);
    if (sub) txt(c, sub, x + 16, y + 49,
      'italic 14px ' + SERIF, '#e8d9ae');
  }
  function routeCard(c, x, y, w, letter, name, price, meta, wins, note, col) {
    rr(c, x, y, w, 96, 10);
    c.fillStyle = '#fffaf0'; c.fill();
    c.lineWidth = 2; c.strokeStyle = col; c.stroke();
    c.beginPath(); c.arc(x + 26, y + 28, 17, 0, 6.2832);
    c.fillStyle = col; c.fill();
    txt(c, letter, x + 26, y + 35, 'bold 19px ' + SERIF, '#fff', 'center');
    txt(c, name, x + 54, y + 35, 'bold 21px ' + SERIF, INK);
    txt(c, price, x + w - 14, y + 35, 'bold 21px ' + SERIF, GOLD, 'right');
    txt(c, meta, x + 54, y + 56, '14px ' + SERIF, '#4a3a28');
    txt(c, wins, x + 14, y + 76, 'bold 13px ' + SERIF, col);
    txt(c, note, x + 14, y + 91, '13px ' + SERIF, '#4a3a28');
  }
  /* Gate panel repainted whole over the sacks: ring C, every card
     line and the sum 645 sit on opaque paper, nothing crosses. */
  function gatePanel(c) {
    var x = 946, y = 244, w = 320;
    panelShell(c, x, y, w, 398, 'THE SALTGATE TOLL',
      'Sister Anselma stamps, or the tide does', 21);
    routeCard(c, x + 10, y + 62, w - 20, 'A', 'CAUSEWAY', '+120',
      '2.7 km · 14 min · −2 salt', 'WINS when stamina is low (21 left)',
      'Raised salt. Slow, dry, certain.', '#9a6a14');
    routeCard(c, x + 10, y + 164, w - 20, 'B', 'MUDCUT', '+150',
      '1.8 km · 9 min · −18 stamina', 'WINS when you need points and dare',
      '+150 dry, letter wets −60 if crust gives.', RED);
    routeCard(c, x + 10, y + 266, w - 20, 'C', 'REED BOAT', '+135',
      '3.1 km · 17 min · −1 salt', 'WINS when salt is nearly gone (3 left)',
      'Poled channel. Parcel free, letter dry.', TEAL);
    txt(c, '645 = 150+175+280+40 - salt 5', x + w / 2, y + 382,
      'bold 16px ' + SERIF, INK, 'center');
  }
  /* Trophy panel repainted whole: every ledger row and all four
     decision lines, Saltgate toll included, on opaque paper. */
  function trophyPanel(c) {
    var x = 878, y = 244, w = 388;
    panelShell(c, x, y, w, 402, 'THE SALT LEDGER — FINAL PAGE', null, 20);
    var rows = [
      ['5 sealed letters delivered dry', '5 × 150', '750'],
      ['1 sealed letter delivered wet', '150 − 60', '90'],
      ['14 landmarks sighted', '14 × 35', '490'],
      ['11 parcels signed for', '11 × 40', '440'],
      ['route bonuses banked', 'priced · chosen · gone', '185'],
      ['tide bonus, home early', '38 min spare', '120']
    ], i, ry;
    for (i = 0; i < rows.length; i++) {
      ry = y + 76 + i * 27;
      if (i % 2 === 0) { c.fillStyle = '#f3e5c4'; c.fillRect(x + 8, ry - 19, w - 16, 25); }
      txt(c, rows[i][0], x + 16, ry, 'bold 15px ' + SERIF, INK);
      txt(c, rows[i][1], x + w - 62, ry, '13px ' + SERIF, '#6a5638', 'right');
      txt(c, rows[i][2], x + w - 16, ry, 'bold 16px ' + SERIF, INK, 'right');
    }
    ry = y + 76 + 6 * 27 + 8;
    c.strokeStyle = INK; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 14, ry - 24); c.lineTo(x + w - 14, ry - 24); c.stroke();
    txt(c, 'TOTAL', x + 16, ry + 6, 'bold 22px ' + SERIF, INK);
    txt(c, '2075', x + w - 16, ry + 6, 'bold 30px ' + SERIF, RED, 'right');
    txt(c, 'DECISIONS THAT MATTERED', x + 16, ry + 38,
      'bold 15px ' + SERIF, TEAL);
    var dec = [
      '· Bellmarsh Mudcut: 9 min saved, letter wet −60',
      '· Reed Boat: −1 salt, +135, letter stayed dry',
      '· Saltgate toll in stamina −14, kept 2 salt',
      '· Causeway home at salt 1: she walked'
    ];
    for (i = 0; i < dec.length; i++)
      txt(c, dec[i], x + 16, ry + 62 + i * 24, '14.5px ' + SERIF, INK);
  }
  /* Climax price panel repainted whole (Mudcut row was blobbed). */
  function climaxPanel(c) {
    var x = 946, y = 244, w = 320;
    panelShell(c, x, y, w, 196, 'THE MUDCUT TAKES ITS PRICE', null, 17);
    var rows = [
      ['letter 5, now wet', '150 − 60', '90'],
      ['keeper haul-out fee', 'paid in salt', '0'],
      ['Mudcut route bonus', 'lost to the mud', '0']
    ], i, ry;
    for (i = 0; i < rows.length; i++) {
      ry = y + 86 + i * 26;
      if (i % 2 === 0) { c.fillStyle = '#f3e5c4'; c.fillRect(x + 8, ry - 18, w - 16, 24); }
      txt(c, rows[i][0], x + 16, ry, 'bold 15px ' + SERIF, INK);
      txt(c, rows[i][1], x + w - 58, ry, '13px ' + SERIF, '#6a5638', 'right');
      txt(c, rows[i][2], x + w - 16, ry, 'bold 16px ' + SERIF, INK, 'right');
    }
    ry = y + 86 + 3 * 26 + 6;
    c.strokeStyle = INK; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 14, ry - 22); c.lineTo(x + w - 14, ry - 22); c.stroke();
    txt(c, 'TOTAL', x + 16, ry + 4, 'bold 20px ' + SERIF, INK);
    txt(c, '90', x + w - 16, ry + 4, 'bold 28px ' + SERIF, RED, 'right');
  }

  /* Terrain strip with a scalloped, grass-crossed edge: same ochre
     salt-grass tone as the ground it joins, no straight slab edge,
     no beige left showing. Deterministic jitter, opaque paint. */
  function terrainStrip(c, x, y, w, h, seed) {
    var i, px, py;
    c.beginPath();
    c.moveTo(x, y + h);
    for (i = 0; i <= 10; i++) {
      px = x + (w * i) / 10;
      py = y + ((seed * (i + 3) * 7) % 9);
      c.lineTo(px, py);
    }
    c.lineTo(x + w, y + h);
    c.closePath();
    var g = c.createLinearGradient(0, y, 0, y + h + 26);
    g.addColorStop(0, '#d8bd85'); g.addColorStop(1, '#b0824e');
    c.fillStyle = g; c.fill();
    c.lineWidth = 2;
    for (i = 0; i < 46; i++) {
      px = x + ((seed * 37 + i * 53) % w);
      py = y + 7 + ((seed * 11 + i * 7) % h);
      c.strokeStyle = i % 3 ? '#8a6a34' : '#e9d9a8';
      c.beginPath(); c.moveTo(px, py + 6);
      c.quadraticCurveTo(px + 3, py, px + ((i % 5) - 2) * 3, py - 6);
      c.stroke();
    }
    c.fillStyle = '#fff6dc';
    for (i = 0; i < 22; i++) {
      px = x + ((seed * 61 + i * 41) % w);
      py = y + 4 + ((seed * 13 + i * 5) % h);
      c.fillRect(px, py, 3, 2);
    }
  }
  /* Petter's sleeves: pale oat cloth with teal cuffs against the
     plum body — clear tone split, light still from the left. */
  function petterSleeves(c) {
    var arms = [
      [470, 444, 492, 488, 536, 494],
      [458, 474, 478, 516, 520, 524]
    ], i, a;
    c.lineCap = 'round';
    for (i = 0; i < arms.length; i++) {
      a = arms[i];
      c.strokeStyle = '#3a2c20'; c.lineWidth = 22;
      c.beginPath(); c.moveTo(a[0], a[1]);
      c.quadraticCurveTo(a[2], a[3], a[4], a[5]); c.stroke();
      c.strokeStyle = i ? '#d9be8a' : '#e6cf9f'; c.lineWidth = 16;
      c.beginPath(); c.moveTo(a[0], a[1]);
      c.quadraticCurveTo(a[2], a[3], a[4], a[5]); c.stroke();
      c.strokeStyle = '#fff3d0'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(a[0] - 4, a[1] - 6);
      c.quadraticCurveTo(a[2] - 4, a[3] - 7, a[4] - 8, a[5] - 6); c.stroke();
      c.strokeStyle = TEAL; c.lineWidth = 10;
      c.beginPath();
      c.moveTo(a[4] - 16, a[5] - 9); c.lineTo(a[4] - 4, a[5] - 2); c.stroke();
      c.strokeStyle = '#b89a5e'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(a[2] - 7, a[3] - 8);
      c.lineTo(a[2] + 5, a[3] + 7); c.stroke();
      c.beginPath(); c.moveTo(a[0] + 16, a[1] + 4);
      c.lineTo(a[0] + 26, a[1] + 17); c.stroke();
      c.beginPath(); c.arc(a[4] + 4, a[5] + 2, 10, 0, 6.2832);
      c.fillStyle = '#e8b48c'; c.fill();
      c.lineWidth = 2; c.strokeStyle = '#3a2c20'; c.stroke();
    }
    /* haul rope from both hands down to the sack, over the sleeves */
    c.strokeStyle = '#6a4a26'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(540, 496); c.lineTo(592, 562); c.stroke();
    c.beginPath(); c.moveTo(524, 526); c.lineTo(586, 572); c.stroke();
  }
  /* PAID seal stamped whole on the letter corner, above the sacks. */
  function paidSeal(c) {
    rr(c, 620, 394, 40, 72, 6);
    c.fillStyle = '#f8ecd0'; c.fill();
    c.lineWidth = 2; c.strokeStyle = '#c9a86a'; c.stroke();
    c.save();
    c.translate(585, 425); c.rotate(-0.16);
    c.beginPath(); c.arc(0, 0, 37, 0, 6.2832);
    c.fillStyle = '#fdf3da'; c.fill();
    c.lineWidth = 4; c.strokeStyle = RED; c.stroke();
    c.beginPath(); c.arc(0, 0, 29, 0, 6.2832);
    c.lineWidth = 2; c.stroke();
    txt(c, 'PAID', 0, 2, 'bold 19px ' + SERIF, RED, 'center');
    txt(c, '2 SALT', 0, 19, 'bold 11px ' + SERIF, RED, 'center');
    c.restore();
  }
  /* Ledger book page repainted whole: final-page line complete. */
  function ledgerBook(c) {
    c.beginPath();
    c.moveTo(694, 506); c.lineTo(848, 496); c.lineTo(854, 630);
    c.lineTo(700, 636); c.closePath();
    c.fillStyle = '#f8ecd0'; c.fill();
    c.lineWidth = 3; c.strokeStyle = '#6a4a26'; c.stroke();
    c.beginPath(); c.moveTo(712, 508); c.lineTo(718, 632);
    c.lineWidth = 2; c.strokeStyle = '#c9a86a'; c.stroke();
    txt(c, 'THE SALT', 732, 540, 'bold 21px ' + SERIF, INK);
    txt(c, 'LEDGER', 732, 566, 'bold 21px ' + SERIF, INK);
    txt(c, 'final page · 6 of 6', 732, 592, 'italic 14px ' + SERIF, '#6a5638');
    txt(c, 'home dry', 732, 614, 'italic 14px ' + SERIF, '#6a5638');
    c.beginPath(); c.arc(824, 620, 14, 0, 6.2832);
    c.fillStyle = RED; c.fill();
    txt(c, '6', 824, 626, 'bold 16px ' + SERIF, '#fff', 'center');
  }

  function repairClimax(c) {
    terrainStrip(c, 332, 368, 282, 14, 3);
    terrainStrip(c, 638, 372, 102, 12, 5);
    terrainStrip(c, 574, 310, 52, 46, 7);
    petterSleeves(c);
    climaxPanel(c);
    pill(c, 'climax', 388, 252, 240, 36, 'Mara Venn, 17 · letter 5 of 6', 17);
    pill(c, 'climax', 338, 310, 224, 46, 'Petter hauls salt', 19);
    pill(c, 'climax', 638, 324, 232, 36, 'Keeper Ysolde haul-out!', 17);
    pill(c, 'climax', 752, 368, 176, 36, 'Keeper Bao hauls', 17);
  }
  function repairGate(c) {
    gatePanel(c);
    paidSeal(c);
    pill(c, 'gate', 172, 604, 268, 38, 'HER ROAD IS MINE TO PRICE', 16);
    /* B tag repainted whole above the label edge it overlaps */
    rr(c, 425, 564, 220, 82, 12); c.fillStyle = RED; c.fill();
    c.lineWidth = 2; c.strokeStyle = '#7c1d14'; c.stroke();
    c.beginPath(); c.arc(457, 609, 19, 0, 6.2832);
    c.fillStyle = '#fdf3da'; c.fill();
    txt(c, 'B', 457, 616, 'bold 20px ' + SERIF, RED, 'center');
    txt(c, '+150 -60', 486, 606, 'bold 27px ' + SERIF, '#fff');
txt(c, 'slip the mud-cut', 486, 628, 'italic bold 16px ' + SERIF, '#ffffff');
  }
  function repairTrophy(c) {
    trophyPanel(c);
    ledgerBook(c);
  }
  var REPAIR = { climax: repairClimax, gate: repairGate, trophy: repairTrophy };

  /* Audit: new mass vs forbidden zones (+PAD), label padding/edges. */
  function audit() {
    var overlaps = [], bad = [], f, i, j, m, z, L;
    for (f in MASS) for (i = 0; i < MASS[f].length; i++) {
      m = MASS[f][i];
      for (j = 0; j < ZONES[f].length; j++) {
        z = ZONES[f][j];
        if (m.x < z.x + z.w + PAD && m.x + m.w > z.x - PAD &&
            m.y < z.y + z.h + PAD && m.y + m.h > z.y - PAD)
          overlaps.push(f + ':' + m.n + 'x' + z.n);
      }
    }
    var seen = {};
    for (i = 0; i < LABELS.length; i++) {
      L = LABELS[i];
      if (seen[L.frame + L.text]) continue;
      seen[L.frame + L.text] = 1;
      if (L.w - L.tw < 24 || L.x < 12 || L.x + L.w > W - 12 ||
          L.y < 12 || L.y + L.h > H - 20)
        bad.push(L.frame + ':' + L.text);
    }
    return { overlaps: overlaps, badLabels: bad, zones: ZONES, mass: MASS };
  }

  /* Wrap the scene painters: original world first, then the text
     layer repainted whole above the mass. Idempotent opaque paint
     plus a slow re-apply keeps the repair above any older repaint
     loop on screenshot scenes. */
  var G = window.G || (window.G = {});
  var scene = new URLSearchParams(location.search).get('scene');
  [['sceneClimax', 'climax'], ['sceneGate', 'gate'],
   ['sceneTrophy', 'trophy']].forEach(function (pair) {
    var orig = G[pair[0]];
    if (typeof orig !== 'function') return;
    G[pair[0]] = function (c) {
      var r = orig.apply(this, arguments);
      REPAIR[pair[1]](c);
      window.__V328_AUDIT = audit();
      return r;
    };
  });
  if (REPAIR[scene]) {
    /* Re-apply every frame: older repaint loops must never end a
       frame with mass over the text layer, at any screenshot time. */
    /* Own overlay canvas above every older overlay: the text
       layer is physically the topmost paint in the frame. */
    var top = document.createElement('canvas');
    top.id = 'v328-clearzones'; top.width = W; top.height = H;
    top.style.cssText = 'position:fixed;left:0;top:0;width:1280px;' +
      'height:720px;pointer-events:none;z-index:6';
    document.body.appendChild(top);
    var tick = function () {
      var c = top.getContext('2d');
      c.clearRect(0, 0, W, H);
      REPAIR[scene](c);
      window.__V328_AUDIT = audit();
      if (!top.dataset.audited) {
        top.dataset.audited = '1';
        var d = document.createElement('div');
        d.id = 'v328-audit'; d.style.display = 'none';
        d.textContent = JSON.stringify(window.__V328_AUDIT);
        document.body.appendChild(d);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  window.__V328_AUDIT = audit();
})();
