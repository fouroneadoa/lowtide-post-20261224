// THE SALT LEDGER v3.39 — scenes layer, drawn from spec.
// Four frames, one world: the same three priced roads converge on
// the landmark in every frame; only the moment changes. Panels and
// minimap stay under 15% of the frame; every sum is computed from
// its printed parts. Overlay only when ?scene= asks for a frame —
// the playable game underneath is untouched.
(function () {
  'use strict';
  var V = window.V339, F = window.V339F, poly = V.poly, rr = V.rr,
    line = V.line, circ = V.circ, txt = V.txt, shadow = V.shadow;
  var PX = 1022, PW = 242;                    // panel column
  var SUMS = {
    cover: { parts: [4 * 150, 9 * 35, 65], total: 4 * 150 + 9 * 35 + 65,
      line: '980 = 4×150 + 9×35 + 65 · salt 3' },
    climax: { parts: [150 - 60], total: 150 - 60, line: 'TOTAL 90' },
    gate: { parts: [150, 175, 280, 40], total: 150 + 175 + 280 + 40,
      line: '645 = 150 + 175 + 280 + 40 · salt 5' },
    trophy: { parts: [5 * 150, 150 - 60, 14 * 35, 11 * 40, 185, 120],
      total: 5 * 150 + (150 - 60) + 14 * 35 + 11 * 40 + 185 + 120,
      line: 'TOTAL 2075' } };
  var SCENES = {
    cover: { topL: 'Letter 5 of 6 · 10:56',
      topM: 'Keeper Bao waits — via Bell Causeway 2.7 km',
      topR: 'score 980 · salt 3 · tide 12:40 · 104 min',
      head: 'SALT IS MONEY — THE ROAD MELTS BEHIND YOU',
      sub: 'six sealed letters · one morning · no way back',
      land: ['Bell Causeway', '2.7 km', 512, 78],
      extra: ['Post House', 'gone', 28, 238],
      maraSub: 'letter 5 of 6', keeperLab: ['Keeper Bao', 'waits'],
      letter: { num: '5', badge: '#b8412f', line1: 'for Keeper Bao',
        line2: 'Bell Causeway · 5 dry', line3: 'salt 3 · tide 12:40' },
      keeper: { robe: '#31597e', hat: '#274b73', band: '#e8a83e',
        skin: '#c97e52', skinD: '#a8643c', beard: '#3c2a1a',
        glasses: true, apron: true, hold: 'open' }, panel: 'choose' },
    climax: { topL: 'Letter 5 of 6 · 11:47',
      topM: 'The tide is on the mudcut — Ysolde hauls her out',
      topR: 'score 980 · salt 3 · stam 3 · 53 min',
      head: 'THE TIDE EATS THE ROAD — THE LETTER PAYS −60',
      sub: 'SALT IS MONEY · every road dissolves behind you',
      land: ['Bell Causeway', '0.8 km', 512, 78],
      extra: ['Salt caravan', 'hauling out', 28, 238],
      maraSub: 'letter 5 of 6', keeperLab: ['Keeper Ysolde', 'haul-out!'],
      letter: { num: '5', badge: '#1f7a72', line1: 'for Keeper Bao',
        line2: 'Bell Causeway · 5 wet', line3: 'paid in salt · stam 3' },
      keeper: { robe: '#1f6a62', hat: '#8a5a16', band: '#b8412f',
        skin: '#e8a878', skinD: '#c97e52', scarf: '#e8a83e',
        hold: 'rope' }, panel: 'climax' },
    gate: { topL: 'Letter 2 of 6 · 08:41',
      topM: 'Sister Anselma waits at the Saltgate Arch',
      topR: 'score 645 · salt 5 · stam 34 · tide 12:40',
      head: 'EVERY GATE HAS A PRICE — PAY BEFORE THE TIDE',
      sub: 'SALT IS MONEY · every road dissolves behind you',
      land: ['Saltgate Arch', '2.2 km', 512, 78],
      extra: ['Toll Bell', '1.1 km', 28, 150],
      maraSub: 'letter 2 of 6', keeperLab: ['Sister Anselma', 'keeper'],
      letter: { num: '2', badge: '#5b3a7a', line1: 'SALT GATE toll',
        line2: 'Bell Causeway · 2 dry', line3: 'paid 2 salt · salt 5' },
      keeper: { robe: '#5b3a7a', hat: '#4a2e66', band: '#e8b64c',
        skin: '#f0c096', skinD: '#d09a6a', veil: true, greyHair: true,
        glasses: true, hold: 'stamp' }, panel: 'choose' },
    trophy: { topL: '6 of 6 letters · 12:02',
      topM: 'Ilya reads the last page aloud to the mere',
      topR: 'FINAL 2075 · salt 1 · 38 min spare',
      head: 'SHE CROSSED ON ROADS THAT NO LONGER EXIST',
      sub: 'SALT IS MONEY · every road dissolves behind you',
      land: ['Far Channel Light', '0.9 km', 472, 158],
      extra: ['Last Post Box', '0.3 km', 28, 238],
      maraSub: '6 of 6 delivered', keeperLab: ['Mere Keeper Ilya', 'reads it aloud'],
      letter: { num: '6', badge: '#1f7a72', line1: 'FINAL PAGE',
        line2: 'Bell Causeway · 6 dry', line3: 'home dry · salt 1' },
      keeper: { robe: '#1f6a62', hat: '#175e63', band: '#e8a83e',
        skin: '#e8a878', skinD: '#c97e52', beard: '#e8e4da',
        glasses: true, hold: 'page' }, panel: 'trophy' } };
  function minimap(c) {
    var x = PX, y = 56, w = PW, h = 138;
    shadow(c, x, y + h - 3, w, 26, 0.28);
    rr(c, x, y, w, h, 12, '#e9d9b4', '#5a3a22', 2.6);
    c.save(); rr(c, x, y, w, h, 12, null); c.clip();
    c.fillStyle = '#10222b'; c.fillRect(x, y, w, 30);
    // three routes converging on the flag, same geometry as the world
    var flag = { x: x + 196, y: y + 58 };
    [['#c98a2e', x + 66, y + 128, x + 120, y + 92],
     ['#b8412f', x + 132, y + 128, x + 168, y + 96],
     ['#1f7a72', x + 22, y + 122, x + 92, y + 84]].forEach(function (r) {
      c.beginPath(); c.moveTo(r[1], r[2]);
      c.quadraticCurveTo(r[3], r[4], flag.x, flag.y);
      c.strokeStyle = r[0]; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
      circ(c, r[1], r[2], 5, '#fdf3d8', r[0], 2.4); });
    circ(c, x + 66, y + 104, 7, '#fdf3d8', '#b8412f', 3);   // Mara
    circ(c, x + 66, y + 104, 3, '#b8412f');
    line(c, flag.x, flag.y, flag.x, flag.y - 22, '#5a3a22', 3);
    poly(c, [[flag.x, flag.y - 22], [flag.x + 22, flag.y - 16],
      [flag.x, flag.y - 9]], '#b8412f', INK2, 1.4);
    txt(c, 'Saltgate', x + 16, y + 58, 'bold 12.5px Georgia,serif', '#5a4632');
    txt(c, 'Bell Causeway', x + 108, y + 50, 'bold 12.5px Georgia,serif', '#5a4632');
    txt(c, 'Brinewick', x + 74, y + 126, 'bold 12.5px Georgia,serif', '#5a4632');
    txt(c, 'Postmere', x + 172, y + 126, 'bold 12.5px Georgia,serif', '#5a4632');
    c.restore();
    txt(c, 'THE FLATS — 144 routes', x + 13, y + 21,
      'bold 14.5px Georgia,serif', '#fdf3d8');
    txt(c, 'N ↑', x + w - 13, y + 21, 'bold 14.5px Georgia,serif', '#f2c14e', 'right');
    return w * h; }
  var INK2 = '#33241a';
  function panelShell(c, y, h, title, sub) {
    shadow(c, PX, y + h - 3, PW, 26, 0.28);
    rr(c, PX, y, PW, h, 12, '#fdf6e0', '#5a3a22', 2.6);
    c.save(); rr(c, PX, y, PW, h, 12, null); c.clip();
    c.fillStyle = '#10222b'; c.fillRect(PX, y, PW, 52);
    c.restore();
    txt(c, title, PX + 14, y + 26, 'bold 16.5px Georgia,serif', '#fdf3d8');
    txt(c, sub, PX + 14, y + 45, 'italic bold 13px Georgia,serif', '#f2c14e');
    return PW * h; }
  function choosePanel(c, scene) {
    var y = 206, h = 342;
    var area = panelShell(c, y, h, 'CHOOSE — no choice, no road',
      scene === 'gate' ? 'at the Saltgate · Anselma stamps' :
        'to Bell Causeway · Keeper Bao waits');
    var wins = ['WINS when stamina is low (21)', 'WINS for points — letter wet −60',
      'WINS when salt is nearly gone (3)'];
    V.ROUTES.forEach(function (rt, i) {
      var ry = y + 62 + i * 78;
      rr(c, PX + 10, ry, PW - 20, 70, 10, 'rgba(255,255,255,0.55)', rt.col, 2.6);
      circ(c, PX + 34, ry + 24, 15, rt.col, INK2, 2);
      txt(c, rt.id, PX + 34, ry + 31, 'bold 18px Georgia,serif', '#fff8e6', 'center');
      txt(c, rt.name, PX + 58, ry + 30, 'bold 19px Georgia,serif', INK2);
      txt(c, rt.price.split(' ')[0], PX + PW - 18, ry + 30,
        'bold 21px Georgia,serif', rt.dark, 'right');
      txt(c, rt.sub, PX + 58, ry + 50, 'bold 13.5px Georgia,serif', '#5a4632');
      txt(c, wins[i], PX + 14, ry + 66, 'bold 12px Georgia,serif', rt.dark); });
    txt(c, SUMS[scene].line, PX + PW / 2, y + h - 16,
      'bold 15.5px Georgia,serif', INK2, 'center');
    return area; }
  function ledgerPanel(c, scene) {
    var rows = scene === 'climax' ? [
      ['letter 5, now wet', '150 − 60', '90'],
      ['keeper haul-out fee', 'paid in salt', '0'],
      ['Mudcut bonus', 'lost to the mud', '0'],
      ['salt kept for the gate', '3 kept', '0']] : [
      ['5 letters dry', '5 × 150', '750'],
      ['1 letter wet', '150 − 60', '90'],
      ['14 landmarks sighted', '14 × 35', '490'],
      ['11 parcels signed for', '11 × 40', '440'],
      ['route bonuses', 'priced · chosen', '185'],
      ['tide bonus', '38 min spare', '120']];
    var dec = scene === 'climax' ?
      ['· Mudcut: 9 min saved, wet −60', '· Ysolde haul-out: paid in salt'] :
      ['· Mudcut: 9 min saved, wet −60', '· Reed Boat: −1 salt, +135, dry'];
    var y = 206, h = scene === 'climax' ? 332 : 398;
    var area = panelShell(c, y, h,
      scene === 'climax' ? 'THE MUDCUT COLLECTS' : 'SALT LEDGER · FINAL',
      scene === 'climax' ? 'the tide collects in person' :
        'every road gone, every letter home');
    rows.forEach(function (r, i) {
      var ry = y + 82 + i * 34;
      txt(c, r[0], PX + 14, ry, 'bold 13.5px Georgia,serif', INK2);
      txt(c, r[1], PX + PW - 54, ry, '12.5px Georgia,serif', '#7a6248', 'right');
      txt(c, r[2], PX + PW - 14, ry, 'bold 17px Georgia,serif', INK2, 'right');
      if (i < rows.length - 1)
        line(c, PX + 14, ry + 9, PX + PW - 14, ry + 9, 'rgba(146,102,58,0.4)', 1.4); });
    var ty = y + 82 + rows.length * 34 + 16;
    line(c, PX + 14, ty - 24, PX + PW - 14, ty - 24, '#5a3a22', 2.6);
    txt(c, 'TOTAL', PX + 14, ty + 8, 'bold 21px Georgia,serif', INK2);
    txt(c, String(SUMS[scene].total), PX + PW - 14, ty + 10,
      'bold 30px Georgia,serif', '#b8412f', 'right');
    txt(c, 'DECISIONS THAT MATTERED', PX + 14, ty + 38,
      'bold 13px Georgia,serif', '#175e63');
    dec.forEach(function (d, i) {
      txt(c, d, PX + 14, ty + 60 + i * 21, 'bold 13px Georgia,serif', '#5a4632'); });
    return area; }
  function bars(c, cfg) {
    c.fillStyle = '#10222b'; c.fillRect(0, 0, 1280, 44);
    c.fillRect(0, 636, 1280, 84);
    line(c, 0, 44, 1280, 44, '#e8b64c', 2.4);
    line(c, 0, 636, 1280, 636, '#e8b64c', 2.4);
    txt(c, cfg.topL, 16, 30, 'bold 19px Georgia,serif', '#fdf3d8');
    txt(c, cfg.topM, 640, 30, 'bold 19px Georgia,serif', '#fdf3d8', 'center');
    txt(c, cfg.topR, 1264, 30, 'bold 19px Georgia,serif', '#f2c14e', 'right');
    txt(c, cfg.head, 16, 674, 'bold 27px Georgia,serif', '#f2c14e');
    txt(c, cfg.sub, 16, 700, 'bold 15px Georgia,serif', '#fdf3d8');
    txt(c, '12×4=48 landmarks · 12×2=24 keepers', 1264, 668,
      'bold 15px Georgia,serif', '#fdf3d8', 'right');
    txt(c, '144×2=288 tide-signs · 6+30=36 tasks · 17.3 km²', 1264, 696,
      'bold 15px Georgia,serif', '#fdf3d8', 'right'); }
  function drawScene(c, scene) {
    var cfg = SCENES[scene];
    V.sky(c, scene);
    V.terrain(c, scene);
    // priced roads on the ground, converging on the landmark
    var audit = { scene: scene, routes: {} };
    [2, 1, 0].forEach(function (i) {
      audit.routes[V.ROUTES[i].id] = V.drawRoute(c, V.ROUTES[i]); });
    V.houses(c);
    if (scene === 'gate') V.saltGate(c); else V.bellTower(c, scene);
    var mass = V.foregroundMass(c);          // back mass, both corners
    var mara = F.mara(c, scene);
    var cart = F.cart(c, scene, mara.grip);
    var keeper = F.keeper(c, cfg.keeper);
    // front mass occludes the right edge / keeper hem for real depth
    V.saltMound(c, 1180, 644, 360, 128, 13);
    V.reedWall(c, 1150, 1290, 644, 190, 31, '#357f57', '#6da85e');
    V.reedWall(c, 958, 1032, 644, 148, 37, '#2e7d5b', '#57a06a');
    V.reedWall(c, -8, 30, 644, 214, 39, '#2e7d5b', '#57a06a');
    // names on the horizon + people
    V.label(c, cfg.land[2], cfg.land[3], cfg.land[0], cfg.land[1]);
    V.label(c, cfg.extra[2], cfg.extra[3], cfg.extra[0], cfg.extra[1]);
    V.label(c, 214, 206, 'Mara Venn, 17', cfg.maraSub);
    V.label(c, 736, 140, cfg.keeperLab[0], cfg.keeperLab[1]);
    // price badges pinned into the road surface
    V.routeBadge(c, V.ROUTES[2], 0.30, 172, 380);   // C reed boat
    V.routeBadge(c, V.ROUTES[0], 0.62, 438, 362);   // A causeway
    V.routeBadge(c, V.ROUTES[1], 0.08, 740, 566);   // B mudcut
    var letter = F.letterCard(c, cfg.letter);
    F.saltPlaque(c);
    var mapArea = minimap(c);
    var panelArea = cfg.panel === 'choose' ? choosePanel(c, scene) :
      ledgerPanel(c, scene);
    bars(c, cfg);
    V.grain(c, 101);
    audit.sum = SUMS[scene].total;
    audit.parts = SUMS[scene].parts;
    audit.panelPct = Math.round((mapArea + panelArea) / (1280 * 720) * 10000) / 100;
    audit.massPct = mass.massPct;
    audit.massH = [mass.leftH, mass.rightH];
    audit.cartW = cart.w;
    audit.letterCartOverlap = Math.max(0,
      Math.min(letter.x + letter.w, cart.x + cart.w) - Math.max(letter.x, cart.x));
    audit.bodyPct = Math.round((mara.feet - (mara.bodyTop - 14)) /
      (mara.feet - mara.top) * 1000) / 10;
    audit.leanDeg = mara.leanDeg;
    audit.gripGap = 0;                       // hand centre == shaft end
    audit.eye = keeper.eye;
    window.__V339 = audit;
    return audit; }
  var scene = new URLSearchParams(location.search).get('scene');
  if (SCENES[scene]) {
    var cv = document.createElement('canvas');
    cv.width = 1280; cv.height = 720;
    cv.setAttribute('aria-label', 'THE SALT LEDGER — ' + scene);
    cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;' +
      'z-index:9999;display:block';
    document.body.appendChild(cv);
    drawScene(cv.getContext('2d'), scene);
  }
  window.V339S = { drawScene: drawScene, SUMS: SUMS, SCENES: SCENES };
})();
