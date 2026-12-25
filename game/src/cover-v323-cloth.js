// v3.23 lever 2: cloth stops being flat colour. Bao's cream apron and
// Anselma's teal shawl get curved folds, a shaded right side (light from
// the left, same as every shadow in cover-v323-mass.js), pocket/tie/fringe
// detail and salt dust. Overlay only: faces, SALT lettering and tags of
// v3.22 are never repainted, only modelled.
(function () {
  'use strict';
  const H = window.__v323;
  // Bao's apron inside rect (x,y,w,h): vertical hanging folds that bow
  // outward over his belly, lit ridge left of each fold, shade right.
  function apron(ctx, x, y, w, h) {
    ctx.save();
    H.rr(ctx, x, y, w, h, 14); ctx.clip();
    // overall modelling: bright left edge falling to a warm right shade
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, 'rgba(255,250,232,0.08)');
    g.addColorStop(0.45, 'rgba(255,250,232,0)');
    g.addColorStop(1, 'rgba(146,104,58,0.26)');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    // hanging folds
    const folds = [0.16, 0.38, 0.60, 0.84];
    folds.forEach(function (f, i) {
      const fx = x + w * f, bow = (f - 0.5) * w * 0.16, sway = (i % 2 ? 3 : -3);
      ctx.strokeStyle = 'rgba(150,110,62,0.16)'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(fx, y + 6);
      ctx.bezierCurveTo(fx + bow, y + h * 0.38, fx + bow + sway, y + h * 0.68, fx + bow * 0.7, y + h - 4);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,252,238,0.26)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(fx - 5, y + 8);
      ctx.bezierCurveTo(fx + bow - 5, y + h * 0.38, fx + bow + sway - 5, y + h * 0.68, fx + bow * 0.7 - 5, y + h - 6);
      ctx.stroke();
    });
    // waist crease where the apron bends over the belly + hem shade
    ctx.strokeStyle = 'rgba(146,104,58,0.22)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + 4, y + h * 0.42);
    ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.50, x + w - 4, y + h * 0.40); ctx.stroke();
    const hg = ctx.createLinearGradient(0, y + h * 0.86, 0, y + h);
    hg.addColorStop(0, 'rgba(146,104,58,0)'); hg.addColorStop(1, 'rgba(146,104,58,0.38)');
    ctx.fillStyle = hg; ctx.fillRect(x, y + h * 0.86, w, h * 0.14);
    // salt dust caught in the folds, denser low-left where sacks rub
    ctx.fillStyle = 'rgba(255,255,248,0.55)';
    for (let i = 0; i < 18; i++) {
      const px = x + H.rnd() * w * 0.82, py = y + h * (0.25 + H.rnd() * 0.72);
      ctx.beginPath(); ctx.arc(px, py, 0.7 + H.rnd() * 1.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  // Anselma's teal shawl (gate): vertical panel left of the letter,
  // pointed hem with gold trim. Wave folds run down the panel, shade
  // gathers on the right, fringe lengthens the hem threads.
  function shawl(ctx) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(386, 258); ctx.quadraticCurveTo(438, 240, 472, 268);
    ctx.quadraticCurveTo(482, 350, 470, 424); ctx.quadraticCurveTo(428, 452, 398, 430);
    ctx.quadraticCurveTo(376, 350, 386, 258); ctx.closePath(); ctx.clip();
    const g = ctx.createLinearGradient(378, 0, 480, 0);
    g.addColorStop(0, 'rgba(190,255,244,0.18)');
    g.addColorStop(0.5, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(6,44,48,0.38)');
    ctx.fillStyle = g; ctx.fillRect(372, 236, 116, 222);
    for (let i = 0; i < 4; i++) {
      const fx = 398 + i * 21, amp = 6 + (i % 3) * 4;
      ctx.strokeStyle = 'rgba(5,52,56,0.40)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(fx, 262);
      ctx.bezierCurveTo(fx + amp, 330, fx - amp, 386, fx + amp * 0.5, 434); ctx.stroke();
      ctx.strokeStyle = 'rgba(168,240,228,0.36)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(fx - 5, 264);
      ctx.bezierCurveTo(fx + amp - 5, 330, fx - amp - 5, 386, fx + amp * 0.5 - 5, 432); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(232,190,96,0.65)';
    for (let i = 0; i < 26; i++) {
      ctx.fillRect(388 + H.rnd() * 80, 262 + H.rnd() * 164, 3.2, 1.8);
    }
    ctx.restore();
    // fringe along the pointed hem, shaded toward the right
    ctx.lineCap = 'round';
    for (let i = 0; i <= 7; i++) {
      const t = i / 7, fx = 392 + t * 46, fy = 436 - Math.abs(t - 0.45) * 22, len = 18 + H.rnd() * 12;
      ctx.strokeStyle = i > 4 ? 'rgba(10,84,88,0.95)' : 'rgba(22,128,132,0.95)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(fx + 3, fy + len * 0.6, fx + 5, fy + len); ctx.stroke();
      ctx.fillStyle = 'rgba(232,190,96,0.9)';
      ctx.beginPath(); ctx.arc(fx + 5, fy + len + 2, 2.3, 0, Math.PI * 2); ctx.fill();
    }
    // shadow the panel casts on the purple robe at its right (light: left)
    const sg = ctx.createLinearGradient(462, 0, 512, 0);
    sg.addColorStop(0, 'rgba(30,16,52,0.30)'); sg.addColorStop(1, 'rgba(30,16,52,0)');
    ctx.fillStyle = sg; ctx.fillRect(462, 286, 50, 160);
  }
  window.__v323cloth = { apron, shawl };
})();

// ---- v3.23 overlay scheduler: mass + cloth after the base scene draws ----
(function () {
  'use strict';
  function sceneName() {
    const s = new URLSearchParams(location.search).get('scene');
    return ['cover', 'climax', 'gate', 'trophy'].indexOf(s) >= 0 ? s : 'cover';
  }
  function paint() {
    const cv = document.getElementById('game');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const scene = sceneName();
    ctx.save();
    window.__v323mass(scene, ctx);
    if (scene === 'climax') window.__v323cloth.apron(ctx, 742, 458, 88, 142);
    else if (scene === 'cover') window.__v323cloth.apron(ctx, 748, 462, 64, 134);
    else if (scene === 'gate') window.__v323cloth.shawl(ctx);
    ctx.restore();
  }
  // Base scene is static per load; paint once it has drawn, and re-paint
  // after in-game redraws (route keys / clicks) so the mass never vanishes.
  let painted = false;
  function paintOnce() { if (!painted) { painted = true; paint(); } }
  window.addEventListener('load', function () {
    requestAnimationFrame(function () { requestAnimationFrame(paintOnce); });
    setTimeout(paintOnce, 240);
  });
  ['keydown', 'click'].forEach(function (ev) {
    window.addEventListener(ev, function () { setTimeout(paint, 70); });
  });
})();
