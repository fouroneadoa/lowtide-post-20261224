/* v3.22 part 2 — Mara, Ysolde, Anselma layers, Ilya, scene wraps.
   Helpers and the three cover keepers live in cover-v322-keepers.js. */
(function () {
  var G = window.SL3, H = window.__v322;
  if (!G || !H) return;
  var prev = H.prev, SCOPE = H.SCOPE, rr = H.rr, poly = H.poly,
    ell = H.ell, limb = H.limb, curve = H.curve, shoe = H.shoe,
    hand = H.hand, shadow = H.shadow, meltGround = H.meltGround,
    face = H.face, glasses = H.glasses, lantern = H.lantern,
    keys = H.keys, keeperAn = H.keeperAn, keeperBao = H.keeperBao,
    keeperCuong = H.keeperCuong;
  /* MARA — red coat, gold scarf, satchel; pose: haul | offer */
  function mara(c, x, feet, pose) {
    shadow(c, x - 18, feet + 4, 130, 11);
    limb(c, x - 14, feet - 84, x - 20, feet - 8, 18, '#2e6a72');
    limb(c, x + 16, feet - 84, x + 24, feet - 8, 18, '#265a62');
    shoe(c, x - 21, feet - 2, 1, '#4a2e1c'); shoe(c, x + 25, feet - 2, 1, '#54341f');
    poly(c, [[x - 38, feet - 190], [x + 36, feet - 190], [x + 44, feet - 76],
      [x - 44, feet - 76]], '#b83a2e');
    poly(c, [[x + 12, feet - 190], [x + 36, feet - 190], [x + 44, feet - 76],
      [x + 14, feet - 76]], 'rgba(110,26,20,0.45)');
    poly(c, [[x - 38, feet - 190], [x - 16, feet - 190], [x - 20, feet - 80],
      [x - 42, feet - 78]], 'rgba(255,170,130,0.30)');
    limb(c, x - 36, feet - 186, x + 34, feet - 96, 11, '#8a5a34'); /* strap */
    rr(c, x - 6, feet - 112, 62, 48, 8); c.fillStyle = '#6b4226'; c.fill();
    rr(c, x - 6, feet - 112, 62, 18, 8); c.fillStyle = '#7d4f2e'; c.fill();
    ell(c, x + 25, feet - 88, 11, 11, '#b03a2e');
    c.fillStyle = '#fff3da'; c.font = 'bold 13px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(pose === 'haul' ? '5' : '6', x + 25, feet - 87);
    if (pose === 'haul') {
      limb(c, x + 34, feet - 178, x + 88, feet - 128, 20, '#a83228');
      limb(c, x + 30, feet - 152, x + 82, feet - 110, 20, '#9c2f24');
      hand(c, x + 94, feet - 126, 0.1, '#eebd94', 1.05);
      hand(c, x + 88, feet - 108, 0.2, '#eebd94', 1.05);
      limb(c, x - 36, feet - 178, x - 58, feet - 116, 20, '#a83228');
      hand(c, x - 60, feet - 108, 1.3, '#eebd94', 1.0);
    } else {
      limb(c, x - 36, feet - 178, x - 60, feet - 112, 20, '#a83228');
      hand(c, x - 62, feet - 104, 1.3, '#eebd94', 1.0);
      limb(c, x + 34, feet - 176, x + 96, feet - 150, 20, '#9c2f24');
      poly(c, [[x + 96, feet - 186], [x + 140, feet - 186],
        [x + 130, feet - 154], [x + 106, feet - 154]], '#d9a83c'); /* salt cup */
      poly(c, [[x + 96, feet - 186], [x + 112, feet - 186],
        [x + 112, feet - 154], [x + 106, feet - 154]], '#f0c85e');
      ell(c, x + 118, feet - 188, 21, 8, '#fffaf0');
      ell(c, x + 112, feet - 194, 12, 7, '#ffffff');
      limb(c, x + 118, feet - 154, x + 118, feet - 140, 7, '#b8862e');
      ell(c, x + 118, feet - 137, 18, 5, '#b8862e');
      hand(c, x + 112, feet - 146, -1.1, '#eebd94', 1.05);
    }
    poly(c, [[x - 24, feet - 198], [x + 22, feet - 198], [x + 30, feet - 174],
      [x - 30, feet - 176]], '#e8b64c');                           /* scarf */
    poly(c, [[x - 26, feet - 180], [x - 8, feet - 176], [x - 16, feet - 128],
      [x - 34, feet - 138]], '#d9a83c');
    face(c, x, feet - 224, 29, '#f0c49a', pose === 'haul' ? 'calm' : 'smile');
    c.beginPath(); c.arc(x, feet - 234, 29, 3.3, 6.1);            /* hair + band */
    c.quadraticCurveTo(x, feet - 252, x - 27, feet - 228);
    c.closePath(); c.fillStyle = '#4a2c1a'; c.fill();
    limb(c, x - 27, feet - 240, x + 27, feet - 244, 9, '#e8b64c');
    poly(c, [[x + 22, feet - 238], [x + 40, feet - 206], [x + 30, feet - 168],
      [x + 18, feet - 200]], '#4a2c1a');                           /* braid */
  }
  /* YSOLDE (climax background) — tall, violet shawl over cream dress, lantern */
  function ysolde(c, x, feet) {
    shadow(c, x - 10, feet + 3, 84, 7);
    poly(c, [[x - 16, feet - 128], [x + 16, feet - 128], [x + 30, feet - 6],
      [x - 30, feet - 6]], '#efe0bc');
    poly(c, [[x + 4, feet - 128], [x + 16, feet - 128], [x + 30, feet - 6],
      [x + 8, feet - 6]], 'rgba(178,150,104,0.5)');
    poly(c, [[x - 24, feet - 142], [x + 22, feet - 142], [x + 34, feet - 74],
      [x + 6, feet - 88], [x - 12, feet - 70], [x - 34, feet - 84]],
      '#6a3d8c');                                                  /* shawl */
    poly(c, [[x + 8, feet - 140], [x + 22, feet - 142], [x + 34, feet - 74],
      [x + 10, feet - 86]], 'rgba(40,18,66,0.45)');
    curve(c, [[x - 26, feet - 92], [x, feet - 78], [x + 30, feet - 82]],
      4, '#e8c96a');                                               /* shawl fringe line */
    limb(c, x + 20, feet - 132, x + 42, feet - 96, 14, '#5c3480');
    hand(c, x + 45, feet - 90, 1.0, '#c98a5e', 0.85);
    lantern(c, x + 49, feet - 64, 0.8);
    limb(c, x - 22, feet - 132, x - 38, feet - 92, 14, '#633a86');
    hand(c, x - 40, feet - 86, 1.3, '#c98a5e', 0.85);
    shoe(c, x - 14, feet - 1, 1, '#4a2e1c'); shoe(c, x + 15, feet - 1, 1, '#4a2e1c');
    face(c, x, feet - 162, 21, '#d99e6e', 'smile');
    c.beginPath(); c.arc(x, feet - 170, 21, 3.2, 6.2);
    c.quadraticCurveTo(x, feet - 188, x - 20, feet - 164);
    c.closePath(); c.fillStyle = '#1e1410'; c.fill();
    poly(c, [[x - 20, feet - 168], [x - 28, feet - 118], [x - 16, feet - 104],
      [x - 12, feet - 150]], '#1e1410');                           /* long hair */
    ell(c, x + 14, feet - 182, 7, 6, '#c94f36');                   /* flower */
  }
  /* small companion — flat cap, green coat, walking pole */
  function companion(c, x, feet) {
    shadow(c, x - 8, feet + 3, 74, 7);
    limb(c, x + 30, feet - 128, x + 38, feet - 2, 5, '#6a4a2a');
    limb(c, x - 10, feet - 54, x - 13, feet - 6, 13, '#3c4a3a');
    limb(c, x + 11, feet - 54, x + 15, feet - 6, 13, '#33402f');
    shoe(c, x - 14, feet - 1, 1, '#3c2817'); shoe(c, x + 16, feet - 1, 1, '#3c2817');
    poly(c, [[x - 24, feet - 124], [x + 24, feet - 124], [x + 28, feet - 48],
      [x - 28, feet - 48]], '#3f6b4a');
    poly(c, [[x + 8, feet - 124], [x + 24, feet - 124], [x + 28, feet - 48],
      [x + 10, feet - 48]], 'rgba(18,44,26,0.45)');
    limb(c, x - 22, feet - 116, x - 36, feet - 74, 15, '#37603f');
    hand(c, x - 38, feet - 68, 1.3, '#eebd94', 0.85);
    limb(c, x + 22, feet - 116, x + 32, feet - 88, 15, '#2f5438');
    hand(c, x + 32, feet - 84, 1.5, '#eebd94', 0.9);
    face(c, x, feet - 146, 20, '#f0c49a', 'grin');
    ell(c, x, feet - 162, 23, 9, '#7a4a2a');                       /* flat cap */
    poly(c, [[x - 18, feet - 162], [x + 18, feet - 162], [x + 12, feet - 176],
      [x - 12, feet - 176]], '#8a5a34');
    ell(c, x + 20, feet - 160, 12, 4, '#6a4026');
  }
  /* ANSELMA (gate) — layers over the flat violet: shawl, trim, folds, keys */
  function anselmaLayers(c) {
    poly(c, [[392, 268], [452, 252], [470, 330], [430, 420], [384, 430],
      [368, 340]], '#3f7a72');                                      /* teal shawl */
    poly(c, [[430, 262], [452, 252], [470, 330], [446, 410], [428, 340]],
      'rgba(14,52,48,0.45)');
    poly(c, [[392, 268], [414, 260], [404, 420], [384, 430], [368, 340]],
      'rgba(170,230,215,0.30)');
    curve(c, [[376, 416], [410, 436], [442, 414]], 5, '#e8c96a');  /* fringe */
    [-18, 0, 18].forEach(function (dx) {
      limb(c, 408 + dx, 428, 408 + dx, 446, 3, '#e8c96a'); });
    ell(c, 436, 292, 13, 13, '#c9a24d');                           /* brooch */
    ell(c, 436, 292, 8, 8, '#8c2f4a');
    ell(c, 433, 289, 3, 3, '#f7d98a');
    poly(c, [[402, 272], [482, 272], [496, 298], [442, 318], [390, 296]],
      '#f0e2c2');                                                  /* lace collar */
    curve(c, [[396, 294], [442, 314], [490, 296]], 4, '#c9a86a');
    /* cloth folds + side shading on the visible violet skirt */
    [[384, 'rgba(30,14,60,0.5)'], [402, 'rgba(190,150,240,0.35)'],
     [416, 'rgba(30,14,60,0.4)']]
      .forEach(function (f) {
        curve(c, [[f[0], 440], [f[0] - 8, 540], [f[0] - 4, 640]], 7, f[1]);
      });
    poly(c, [[368, 560], [424, 560], [428, 640], [364, 640]],
      'rgba(24,10,52,0.35)');                                      /* hem shadow */
    limb(c, 366, 632, 428, 632, 6, '#c9a24d');                     /* hem trim */
    rr(c, 370, 470, 40, 44, 7);                                    /* pocket */
    c.fillStyle = '#5c3480'; c.fill();
    c.strokeStyle = '#c9a24d'; c.lineWidth = 2.6; c.stroke();
    keys(c, 390, 522, 0.9);
    /* gold ring on the stamping hand */
    ell(c, 646, 404, 5, 5, '#e8c96a');
  }
  /* ILYA (trophy) — tall, long indigo coat, grey beard, glasses, ledger */
  function ilya(c, x, feet) {
    shadow(c, x - 20, feet + 4, 140, 11);
    limb(c, x + 78, feet - 210, x + 92, feet - 2, 6, '#6a4a2a');   /* staff */
    limb(c, x - 16, feet - 80, x - 20, feet - 8, 17, '#26343e');
    limb(c, x + 18, feet - 80, x + 24, feet - 8, 17, '#1f2c34');
    shoe(c, x - 21, feet - 2, 1, '#3c2817'); shoe(c, x + 25, feet - 2, 1, '#46301b');
    poly(c, [[x - 42, feet - 196], [x + 42, feet - 196], [x + 52, feet - 66],
      [x + 20, feet - 54], [x, feet - 72], [x - 24, feet - 54],
      [x - 52, feet - 68]], '#1d4e63');                            /* long coat */
    poly(c, [[x + 16, feet - 196], [x + 42, feet - 196], [x + 52, feet - 66],
      [x + 20, feet - 54], [x + 12, feet - 130]], 'rgba(6,30,44,0.5)');
    poly(c, [[x - 42, feet - 196], [x - 20, feet - 196], [x - 26, feet - 70],
      [x - 50, feet - 70]], 'rgba(150,220,225,0.26)');
    limb(c, x - 40, feet - 186, x - 78, feet - 118, 20, '#1a4559');
    limb(c, x + 40, feet - 186, x + 76, feet - 122, 20, '#173e50');
    poly(c, [[x - 96, feet - 142], [x, feet - 156], [x, feet - 58],
      [x - 96, feet - 46]], '#f7ecd2');                            /* open ledger */
    poly(c, [[x, feet - 156], [x + 96, feet - 142], [x + 96, feet - 46],
      [x, feet - 58]], '#efe0bc');
    c.strokeStyle = '#8a6a42'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 96, feet - 142); c.lineTo(x, feet - 156);
    c.lineTo(x + 96, feet - 142); c.lineTo(x + 96, feet - 46);
    c.lineTo(x, feet - 58); c.lineTo(x - 96, feet - 46); c.closePath(); c.stroke();
    limb(c, x, feet - 156, x, feet - 58, 3, '#b08a5a');
    c.fillStyle = '#5a4028'; c.font = 'bold 17px Georgia,serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('THE SALT', x - 62, feet - 124);
    c.fillText('LEDGER', x - 62, feet - 102);
    c.font = 'italic 14px Georgia,serif';
    c.fillText('final page', x - 62, feet - 78);
    for (var ln = 0; ln < 4; ln++)
      limb(c, x + 16, feet - 124 + ln * 18, x + 82 - (ln % 2) * 22,
        feet - 120 + ln * 18, 3, '#8a6a42');
    ell(c, x + 66, feet - 68, 14, 14, '#b03a2e');
    c.fillStyle = '#fff3da'; c.font = 'bold 14px Georgia,serif';
    c.textAlign = 'center'; c.fillText('6', x + 66, feet - 67);
    hand(c, x - 92, feet - 96, 0.15, '#e3aa7d', 1.05);
    hand(c, x + 92, feet - 98, 3.0, '#e3aa7d', 1.05);
    poly(c, [[x - 26, feet - 204], [x + 26, feet - 204], [x + 34, feet - 180],
      [x - 34, feet - 182]], '#8c2f4a');                           /* scarf */
    face(c, x, feet - 232, 30, '#e8b184', 'smile');
    poly(c, [[x - 24, feet - 216], [x + 24, feet - 216], [x + 14, feet - 168],
      [x, feet - 156], [x - 16, feet - 170]], '#cfc8ba');          /* grey beard */
    curve(c, [[x - 12, feet - 208], [x - 8, feet - 182], [x - 2, feet - 164]],
      2.4, 'rgba(130,122,106,0.85)');
    curve(c, [[x + 10, feet - 208], [x + 8, feet - 184], [x + 2, feet - 166]],
      2.4, 'rgba(130,122,106,0.85)');
    glasses(c, x, feet - 232, 30, '#2c1c12');
    ell(c, x, feet - 258, 34, 10, '#33424e');                      /* flat cap */
    poly(c, [[x - 26, feet - 258], [x + 26, feet - 258], [x + 18, feet - 276],
      [x - 18, feet - 276]], '#3e5060');
    ell(c, x + 30, feet - 256, 14, 4, '#26343e');
  }
  /* scope-proof strip: same footer band, factors counted from data */
  function scopeStrip(c) {
    /* footer scope line sits under an earlier layer's clip (y>684 is
       cut), so the proof prints in the headline band's right corner */
    var s = SCOPE;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over'; c.shadowBlur = 0;
    c.fillStyle = '#f7ecd2'; c.font = 'bold 13px Georgia,serif';
    c.textAlign = 'right'; c.textBaseline = 'middle';
    c.fillText(s.districts + ' districts x4 = ' + s.landmarks +
      ' landmarks - ' + s.districts + 'x2 = ' + s.keepers + ' keepers',
      1262, 656);
    c.fillText(s.routes + ' routes x2 ends = ' + s.tideSigns +
      ' tide-signs - ' + s.letters + '+' + s.parcels + ' = ' + s.tasks +
      ' tasks - ' + s.km2 + ' km2', 1262, 674);
    c.restore();
  }
  function labelPill(c, x, y, w, text) {
    rr(c, x, y, w, 34, 10); c.fillStyle = '#17303e'; c.fill();
    c.strokeStyle = '#c9a24d'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f7ecd2'; c.font = 'bold 16px Georgia,serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, x + w / 2, y + 18);
  }
  /* opaque salt-terrain base with scalloped, feathered edges */
  function terrainBase(c, x, y, w, h, seed) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#f4e2bc'); g.addColorStop(0.55, '#eed6a8');
    g.addColorStop(1, '#e0bf86');
    c.save(); c.beginPath(); c.rect(x - 26, y - 20, w + 26, h + 20); c.clip();
    c.fillStyle = g; c.fillRect(x, y, w, h);
    var r = 14, i;
    for (i = 0; i * 34 < w; i++)              /* scallop top edge */
      ell(c, x + 17 + i * 34, y + ((i * 37 + seed) % 13) - 6, 24, r,
        i % 2 ? '#f4e2bc' : '#efdcb2');
    for (i = 0; i * 34 < h; i++)              /* scallop left edge */
      ell(c, x + ((i * 29 + seed) % 11) - 5, y + 17 + i * 34, r, 24,
        i % 2 ? '#f0dab0' : '#e9d09e');
    meltGround(c, x + w / 2, y + h * 0.62, w * 0.58, h * 0.52, seed);
    meltGround(c, x + w * 0.24, y + h * 0.4, w * 0.34, h * 0.4, seed + 3);
    c.restore();
  }
  function cover(c) {
    /* repaint the keeper ground in cover terrain, erasing the old
       block bodies, then stand three unmistakably different keepers */
    terrainBase(c, 644, 420, 304, 228, 32201);
    keeperAn(c, 668, 642);
    keeperBao(c, 784, 642, false);
    keeperCuong(c, 888, 642);
    labelPill(c, 822, 578, 128, 'Keeper Cuong');
    labelPill(c, 492, 406, 158, 'Keeper An - ledger');
    scopeStrip(c);
  }
  function climax(c) {
    terrainBase(c, 428, 338, 517, 310, 32202);  /* old figures + slab gone */
    terrainBase(c, 0, 528, 945, 120, 32203);    /* foreground salt band */
    meltGround(c, 170, 500, 240, 90, 32204);
    companion(c, 258, 566);
    ysolde(c, 332, 562);
    mara(c, 518, 642, 'haul');
    keeperBao(c, 806, 642, true);
    /* haul rope, taut, over both pairs of hands */
    curve(c, [[612, 516], [662, 500], [708, 526]], 5, '#8a6a42');
    curve(c, [[606, 534], [658, 522], [714, 545]], 5, '#75572f');
    hand(c, 612, 516, 0.1, '#eebd94', 1.05);
    hand(c, 606, 534, 0.2, '#eebd94', 1.05);
    hand(c, 708, 526, 3.0, '#e3aa7d', 1.05);
    hand(c, 714, 545, 3.1, '#e3aa7d', 1.05);
    labelPill(c, 656, 314, 200, 'Keeper Ysolde haul-out!');
    labelPill(c, 792, 354, 150, 'Keeper Bao hauls');
    labelPill(c, 14, 600, 252, 'THE TIDE TOOK HER ROAD');
    scopeStrip(c);
  }
  function gate(c) {
    anselmaLayers(c);
    scopeStrip(c);
  }
  function trophy(c) {
    terrainBase(c, 326, 382, 559, 266, 32205);  /* old figures + slab gone */
    terrainBase(c, 0, 540, 885, 108, 32206);
    /* house facade back over the terrain, under the people */
    c.fillStyle = '#f2e3c2'; c.fillRect(548, 392, 216, 118);
    c.fillStyle = '#e2cda2'; c.fillRect(700, 392, 64, 118);
    poly(c, [[632, 510], [632, 438], [656, 418], [680, 438], [680, 510]],
      '#6a4526');
    ell(c, 670, 472, 4, 4, '#d9a83c');
    c.fillStyle = '#f7d98a'; c.fillRect(574, 420, 36, 44);
    c.strokeStyle = '#6a4526'; c.lineWidth = 3; c.strokeRect(574, 420, 36, 44);
    limb(c, 574, 442, 610, 442, 3, '#6a4526');
    c.fillStyle = '#bfe0e2'; c.fillRect(706, 420, 34, 42);
    c.strokeRect(706, 420, 34, 42); limb(c, 723, 420, 723, 462, 3, '#6a4526');
    mara(c, 508, 642, 'offer');
    ilya(c, 778, 642);
    labelPill(c, 330, 390, 262, 'Mara Venn, 17 - 6 of 6 delivered');
    labelPill(c, 14, 600, 228, 'NO ROAD BACK: ALL GONE');
    scopeStrip(c);
  }
  G.sceneCover = function (c, s) { prev.cover(c, s); cover(c); };
  G.sceneClimax = function (c) { prev.climax(c); climax(c); };
  G.sceneGate = function (c, s) { prev.gate(c, s); gate(c); };
  G.sceneTrophy = function (c) { prev.trophy(c); trophy(c); };
})();
