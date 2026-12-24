/* v3.7 depth: atmospheric far hills + curved leading path.
   Drawn right after G.ground so houses, Mara, tags and panels
   paint over it: true far/mid/near layering, nothing covered. */
(function () {
  var G = window.SL3;
  var V = window.__v37 = window.__v37 || { houses: {}, grass: {}, bbox: {}, path: {}, hills: 3 };
  var drawn = false;

  function hillLayer(c, baseY, amp, seed, col, alpha) {
    c.save(); c.globalAlpha = alpha; c.fillStyle = col;
    c.beginPath(); c.moveTo(-20, baseY + 60);
    for (var x = -20; x <= 1300; x += 40) {
      var y = baseY
        - Math.abs(Math.sin((x + seed * 137) * 0.0042)) * amp
        - Math.sin((x + seed * 61) * 0.011) * amp * 0.35;
      c.lineTo(x, y);
    }
    c.lineTo(1300, baseY + 60); c.closePath(); c.fill();
    /* pale crest light, sun from the left */
    c.globalAlpha = alpha * 0.55; c.strokeStyle = '#fff6da'; c.lineWidth = 2;
    c.beginPath();
    for (var x2 = -20; x2 <= 1300; x2 += 40) {
      var y2 = baseY - Math.abs(Math.sin((x2 + seed * 137) * 0.0042)) * amp
        - Math.sin((x2 + seed * 61) * 0.011) * amp * 0.35;
      if (x2 === -20) c.moveTo(x2, y2); else c.lineTo(x2, y2);
    }
    c.stroke(); c.restore();
  }

  function farHills(c) {
    /* 3 atmospheric layers, smaller + paler toward the horizon */
    hillLayer(c, 252, 46, 3, '#a8c8cc', 0.30);
    hillLayer(c, 266, 34, 7, '#84aca4', 0.40);
    hillLayer(c, 282, 22, 11, '#6f9a7e', 0.46);
    /* haze band where hills meet the flats */
    var gr = c.createLinearGradient(0, 250, 0, 300);
    gr.addColorStop(0, 'rgba(255,244,214,0)');
    gr.addColorStop(0.55, 'rgba(255,244,214,0.28)');
    gr.addColorStop(1, 'rgba(255,244,214,0)');
    c.save(); c.fillStyle = gr; c.fillRect(0, 250, 1280, 50); c.restore();
  }

  function qp(p0, p1, p2, t) {
    var u = 1 - t;
    return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
            u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
  }

  function curvedPath(c, scene) {
    /* one salt path curving from the near foreground to the horizon,
       narrowing with distance, aimed at Mara / the destination */
    var ends = {
      cover:  [[120, 650], [300, 470], [640, 292]],
      climax: [[70, 650], [250, 480], [600, 290]],
      gate:   [[90, 650], [270, 475], [585, 288]],
      trophy: [[80, 650], [260, 478], [560, 292]]
    };
    var p = ends[scene] || ends.cover;
    var N = 26, i, t, a, b, w;
    /* soft shadow side (right, away from the left sun) */
    c.save(); c.lineCap = 'round';
    for (i = 0; i < N; i++) {
      t = i / N; a = qp(p[0], p[1], p[2], t); b = qp(p[0], p[1], p[2], (i + 1) / N);
      w = 64 * (1 - t) + 7;
      c.strokeStyle = 'rgba(90,58,32,0.20)'; c.lineWidth = w;
      c.beginPath(); c.moveTo(a[0] + w * 0.22, a[1] + 3); c.lineTo(b[0] + w * 0.22, b[1] + 3); c.stroke();
    }
    for (i = 0; i < N; i++) {
      t = i / N; a = qp(p[0], p[1], p[2], t); b = qp(p[0], p[1], p[2], (i + 1) / N);
      w = 58 * (1 - t) + 6;
      c.strokeStyle = t < 0.5 ? 'rgba(246,228,182,0.88)' : 'rgba(240,220,170,0.78)';
      c.lineWidth = w;
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    }
    /* trodden centre line + footprints shrinking to the horizon */
    c.strokeStyle = 'rgba(150,104,58,0.55)'; c.setLineDash([7, 9]); c.lineWidth = 2;
    c.beginPath();
    for (i = 0; i <= N; i++) { a = qp(p[0], p[1], p[2], i / N); if (i === 0) c.moveTo(a[0], a[1]); else c.lineTo(a[0], a[1]); }
    c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(120,80,44,0.5)';
    for (i = 1; i < 16; i++) {
      t = i / 16; a = qp(p[0], p[1], p[2], t);
      var s = 5.5 * (1 - t) + 1.2, side = (i % 2 ? 1 : -1) * s * 1.6;
      c.beginPath(); c.ellipse(a[0] + side, a[1], s * 0.55, s, 0.4, 0, 6.283); c.fill();
    }
    c.restore();
    V.path[scene] = true;
  }

  G.__v37path = curvedPath;
  /* hook: after the ground paints, before everything else in the scene */
  var ground0 = G.ground;
  G.ground = function (c, seed, flood) {
    ground0(c, seed, flood);
    if (!drawn) {
      drawn = true;
      farHills(c);
      curvedPath(c, G.__v37scene || 'cover');
    }
  };

  /* reset the once-per-frame guard at each scene start */
  ['sceneCover', 'sceneClimax', 'sceneGate', 'sceneTrophy'].forEach(function (name) {
    var orig = G[name];
    if (!orig) return;
    G[name] = function (c, state) { drawn = false; return orig(c, state); };
  });
})();
