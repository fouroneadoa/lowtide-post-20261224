/* THE SALT LEDGER v3.25 — Keeper Bao's apron gets a WAIST and WIND.
   Round 12: deep folds on a barrel silhouette still read as a big
   cream slab at full size. So the silhouette itself changes: narrow
   bib, a cinched waist band tied in a side knot, then a skirt that
   flares and lifts at one corner where the tide-wind catches it —
   asymmetric hem, body shadow falling across the cloth, pocket set
   off-centre. SALT stays big and clear on the bib. Applied wherever
   Bao stands: cover and climax. No label is touched. */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G || G.__v325apron) return;
  G.__v325apron = true;

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* cx = body centre, topY = bib top, w/h = full apron box.
     lift = which hem corner the wind raises (+1 right, -1 left). */
  function apron(c, cx, topY, w, h, lift, seed) {
    var r = rng(seed);
    var waistY = topY + h * 0.40;
    var hemY = topY + h;
    var bibHalf = w * 0.36;          /* narrow bib, not a slab */
    var waistHalf = w * 0.335;       /* cinched in at the waist */
    var skirtHalf = w * 0.52;        /* flare below the tie */
    var liftPx = h * 0.13;

    /* apron silhouette as a reusable path: bib -> pinched waist ->
       flared skirt, hem swept sideways, one corner kicked up.
       scale>1 draws the shirt-tone underlay that swallows the old
       barrel apron so no cream edge peeks out as a second shape. */
    function silhouette(scale) {
      var b = bibHalf * scale, wst = waistHalf * scale, sk = skirtHalf * scale;
      var top = topY - (scale - 1) * h * 0.5, hem = hemY + (scale - 1) * h * 0.35;
      c.beginPath();
      c.moveTo(cx - b, top);
      c.quadraticCurveTo(cx, top - h * 0.035, cx + b, top);
      c.bezierCurveTo(cx + b * 0.92, top + h * 0.22,
        cx + wst, waistY - h * 0.06, cx + wst, waistY);
      c.bezierCurveTo(cx + wst * 1.25, waistY + h * 0.20,
        cx + sk, hem - h * 0.30, cx + lift * sk, hem - liftPx);
      c.bezierCurveTo(cx + lift * sk * 0.35, hem - liftPx * 0.25,
        cx - lift * sk * 0.45, hem + h * 0.015, cx - lift * sk, hem - h * 0.02);
      c.bezierCurveTo(cx - sk, hem - h * 0.32,
        cx - wst * 1.22, waistY + h * 0.20, cx - wst, waistY);
      c.bezierCurveTo(cx - wst, waistY - h * 0.06,
        cx - b * 0.92, top + h * 0.22, cx - b, top);
      c.closePath();
    }
    /* torso underlay: robe-coloured body wider than the old barrel
       apron at the chest, tapering into the skirt so no old cream
       edge survives beside the narrow bib */
    var torsoHalf = w * 0.47;
    c.beginPath();
    c.moveTo(cx - torsoHalf * 0.80, topY - 8);
    c.quadraticCurveTo(cx, topY - h * 0.07, cx + torsoHalf * 0.80, topY - 8);
    c.bezierCurveTo(cx + torsoHalf, topY + h * 0.18, cx + torsoHalf, waistY,
      cx + skirtHalf * 0.98, hemY - h * 0.06);
    c.quadraticCurveTo(cx, hemY + h * 0.03, cx - skirtHalf * 0.98, hemY - h * 0.06);
    c.bezierCurveTo(cx - torsoHalf, waistY, cx - torsoHalf, topY + h * 0.18,
      cx - torsoHalf * 0.80, topY - 8);
    c.closePath();
    c.fillStyle = '#66536e'; c.fill();
    var cloth = c.createLinearGradient(cx - skirtHalf, topY, cx + skirtHalf, hemY);
    cloth.addColorStop(0, '#fbf3dc');
    cloth.addColorStop(0.45, '#f1e2bc');
    cloth.addColorStop(1, '#dec493');
    silhouette(1);
    c.fillStyle = cloth; c.fill();
    c.strokeStyle = 'rgba(112,82,42,0.65)'; c.lineWidth = 2; c.stroke();

    c.save(); c.clip();
    /* body shadow: Bao's own torso shade falls diagonally (light left),
       breaking the flat cream field into lit and shaded cloth */
    var shade = c.createLinearGradient(cx - skirtHalf, topY, cx + skirtHalf, hemY);
    shade.addColorStop(0, 'rgba(255,252,240,0.35)');
    shade.addColorStop(0.42, 'rgba(255,252,240,0)');
    shade.addColorStop(0.72, 'rgba(101,72,38,0.30)');
    shade.addColorStop(1, 'rgba(101,72,38,0.48)');
    c.fillStyle = shade;
    c.fillRect(cx - skirtHalf - 4, topY - 6, w + 16, h + 16);
    /* folds radiate from the waist tie, deeper toward the hem */
    for (var i = 0; i < 7; i++) {
      var f = i / 6 - 0.5;
      var fx = cx + f * waistHalf * 1.5;
      var hx = cx + f * skirtHalf * 1.85 + lift * h * 0.05;
      c.strokeStyle = 'rgba(128,94,48,' + (0.34 + Math.abs(f) * 0.3) + ')';
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(fx, waistY + 3);
      c.bezierCurveTo(fx + f * 10, waistY + h * 0.22,
        hx - f * 8, hemY - h * 0.24, hx, hemY - (f * lift > 0 ? liftPx * 0.7 : 2));
      c.stroke();
      c.strokeStyle = 'rgba(255,250,230,0.5)'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(fx + 4, waistY + 3);
      c.bezierCurveTo(fx + f * 10 + 4, waistY + h * 0.22,
        hx - f * 8 + 4, hemY - h * 0.24, hx + 4, hemY - 4);
      c.stroke();
    }
    /* bib folds: two short creases under the chest */
    c.strokeStyle = 'rgba(128,94,48,0.4)'; c.lineWidth = 2;
    [-0.45, 0.45].forEach(function (f) {
      c.beginPath();
      c.moveTo(cx + f * bibHalf, topY + h * 0.10);
      c.quadraticCurveTo(cx + f * waistHalf, topY + h * 0.26, cx + f * waistHalf * 0.8, waistY - 4);
      c.stroke();
    });
    /* hand grain */
    for (var j = 0; j < 260; j++) {
      var gx = cx - skirtHalf + r() * w * 1.05;
      var gy = topY + r() * h;
      c.fillStyle = r() > 0.5 ? 'rgba(120,92,52,0.13)' : 'rgba(255,250,232,0.13)';
      c.fillRect(gx, gy, 1.6, 1.6);
    }
    /* salt dusting along the hem */
    for (var k = 0; k < 46; k++) {
      var sx = cx - skirtHalf + r() * skirtHalf * 2;
      var sy = hemY - r() * h * 0.10;
      c.fillStyle = 'rgba(255,255,250,0.8)';
      c.fillRect(sx, sy, 2, 2);
    }
    c.restore();

    /* waist tie: band pinching the cloth, knot + two tails at one side */
    var band = c.createLinearGradient(0, waistY - 9, 0, waistY + 11);
    band.addColorStop(0, '#a03d2c');
    band.addColorStop(0.5, '#8c3224');
    band.addColorStop(1, '#6e2719');
    c.beginPath();
    c.moveTo(cx - waistHalf - 3, waistY - 8);
    c.quadraticCurveTo(cx, waistY - 2, cx + waistHalf + 3, waistY - 8);
    c.lineTo(cx + waistHalf + 3, waistY + 9);
    c.quadraticCurveTo(cx, waistY + 15, cx - waistHalf - 3, waistY + 9);
    c.closePath();
    c.fillStyle = band; c.fill();
    c.strokeStyle = 'rgba(70,26,16,0.7)'; c.lineWidth = 1.6; c.stroke();
    /* shadow the band throws on the skirt below it */
    c.fillStyle = 'rgba(101,72,38,0.30)';
    c.beginPath();
    c.moveTo(cx - waistHalf, waistY + 10);
    c.quadraticCurveTo(cx, waistY + 17, cx + waistHalf, waistY + 10);
    c.lineTo(cx + waistHalf * 1.06, waistY + 24);
    c.quadraticCurveTo(cx, waistY + 31, cx - waistHalf * 1.06, waistY + 24);
    c.closePath(); c.fill();
    /* knot + flying tails on the wind side */
    var kx = cx + lift * (waistHalf + 4);
    c.fillStyle = '#8c3224';
    c.beginPath(); c.ellipse(kx, waistY + 1, 9, 7.5, lift * 0.4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(70,26,16,0.7)'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#9c3a29';
    [0, 1].forEach(function (t) {
      var sway = lift * (16 + t * 13);
      c.beginPath();
      c.moveTo(kx, waistY + 4);
      c.quadraticCurveTo(kx + sway, waistY + 22 + t * 10, kx + sway * 0.7, waistY + 44 + t * 16);
      c.lineTo(kx + sway * 0.7 - lift * 9, waistY + 40 + t * 16);
      c.quadraticCurveTo(kx + sway * 0.45, waistY + 20 + t * 8, kx - lift * 5, waistY + 6);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(70,26,16,0.55)'; c.lineWidth = 1.2; c.stroke();
    });

    /* neck strap over the shoulders */
    c.strokeStyle = '#8c3224'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - bibHalf * 0.78, topY + 3);
    c.quadraticCurveTo(cx, topY - h * 0.13, cx + bibHalf * 0.78, topY + 3);
    c.stroke();

    /* off-centre pocket, tilted by the wind, salt scoop peeking out */
    var px = cx - lift * skirtHalf * 0.34, py = waistY + h * 0.30;
    c.save(); c.translate(px, py); c.rotate(-lift * 0.07);
    c.fillStyle = '#e9d6ab';
    c.beginPath();
    c.moveTo(-w * 0.13, -h * 0.07); c.lineTo(w * 0.13, -h * 0.07);
    c.lineTo(w * 0.105, h * 0.085); c.lineTo(-w * 0.105, h * 0.085);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(112,82,42,0.7)'; c.lineWidth = 1.8; c.stroke();
    c.setLineDash([4, 3]);
    c.strokeStyle = 'rgba(104,72,34,0.8)'; c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(-w * 0.115, -h * 0.05); c.lineTo(w * 0.115, -h * 0.05);
    c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fffdf4';
    c.beginPath();
    c.ellipse(0, -h * 0.072, w * 0.10, h * 0.028, 0, Math.PI, Math.PI * 2);
    c.fill();
    c.restore();

    /* SALT on the bib, big, spaced, dark on lit cloth */
    c.fillStyle = '#4a3421';
    c.font = '700 ' + Math.round(w * 0.17) + 'px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('S A L T', cx + w * 0.14, topY + h * 0.27);
  }

  function cover(c) {
    /* Bao stands centre-right, body centre x=766; label "Keeper Bao"
       ends above y=412, bib starts at 452 — untouched. */
    apron(c, 766, 452, 124, 174, 1, 32551);
  }
  function climax(c) {
    /* Bao hauls right of centre, body centre x=800; label ends above
       y=412, bib at 492. Apron first, then the shoulder-sack strap
       back over the cloth. */
    apron(c, 800, 492, 150, 156, 1, 32571);
    c.strokeStyle = '#7a5a30'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(762, 490);
    c.quadraticCurveTo(824, 516, 868, 514);
    c.stroke();
    c.strokeStyle = 'rgba(255,240,205,0.5)'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(760, 488);
    c.quadraticCurveTo(822, 514, 866, 512);
    c.stroke();
  }

  /* Paint after the v3.24 overlay and after the v3.25 sacks, so the
     apron and strap land on top. Screenshot scenes only. */
  /* cover is the live animated scene: wrap it so the apron is redrawn
     every frame, not painted once and overwritten by the loop */
  var prevCover = G.sceneCover;
  if (prevCover) G.sceneCover = function (c, s) { prevCover(c, s); cover(c); };

  /* Snapshot the apron region before first paint and restore it before
     every repaint: repainting stays idempotent (no alpha build-up)
     and always lands over any v3.24 repaint of the old barrel apron. */
  var snap = null;
  function paint() {
    var scene = new URLSearchParams(location.search).get('scene');
    if (scene !== 'cover' && scene !== 'climax') return;
    var cv = document.getElementById('game');
    if (!cv) return;
    var c = cv.getContext('2d');
    var box = scene === 'cover' ? [688, 438, 168, 204] : [700, 478, 204, 184];
    if (!snap) snap = c.getImageData(box[0], box[1], box[2], box[3]);
    else c.putImageData(snap, box[0], box[1]);
    if (scene === 'cover') cover(c); else climax(c);
  }
  window.addEventListener('load', function () {
    var frame = 0;
    (function loop() {
      frame++;
      if (frame >= 5) paint();
      requestAnimationFrame(loop);
    })();
  });
  /* timers as well: headless capture can starve rAF, and the v3.24
     repaint timer must never be the last thing on the canvas */
  [160, 320, 640, 1200, 2400].forEach(function (ms) {
    setTimeout(paint, ms);
  });
})();
