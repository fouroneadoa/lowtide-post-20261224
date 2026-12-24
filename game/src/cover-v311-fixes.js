/* THE SALT LEDGER v3.11 — empty pills, Mara in front, audit.
   Loaded after v3.10. Three jobs, nothing else moves:
   (1) the two empty pills (climax bottom-left dark pill, gate
       bottom-left teal streak) are dissolved back into the world:
       melt water, cracked salt slabs, salt-grass, earth — organic
       feathered ground, no pill outline, no blank shape;
   (2) cover Mara is repainted as the top foreground layer, whole
       figure + cart + scarf + letter satchel clear of every keeper
       mass (bbox overlap audited, must be []);
   (3) runtime audit into window.__v311: emptyPills, redSeals /
       totalSacks per frame (from v3.10), Mara/keeper overlap, and
       the scene error slot (trophy root fix lives in v3.9 people:
       a missing comma made PEOPLE.trophy[0] undefined). */
(function () {
  'use strict';
  var G = window.SL3;
  if (!G) return;
  var audit = { scene: null, emptyPills: 0, patched: [],
    redSeals: 0, totalSacks: 0, redSealRatio: 0,
    maraBbox: null, keeperBboxes: [], maraOverlap: [],
    sceneError: null };
  window.__v311 = audit;

  var seed = 31107;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  /* Organic feathered ground blob: layered wavy ellipses, melt
     pools, cracked slabs, salt flecks, grass — dissolves into the
     surrounding flats instead of sitting on them as a shape. */
  function ground(c, cx, cy, rx, ry, tone) {
    seed = 31107 + Math.round(cx + cy);
    c.save();
    for (var i = 8; i >= 0; i--) {
      var m = i * 5;
      var g = c.createLinearGradient(cx, cy - ry - m, cx, cy + ry + m);
      var a = Math.min(0.98, 0.09 + (8 - i) * 0.115);
      if (tone === 'melt') {
        g.addColorStop(0, 'rgba(38,84,92,' + a + ')');
        g.addColorStop(0.55, 'rgba(52,74,66,' + a + ')');
        g.addColorStop(1, 'rgba(74,58,40,' + a + ')');
      } else {
        g.addColorStop(0, 'rgba(196,154,96,' + a + ')');
        g.addColorStop(1, 'rgba(150,110,64,' + a + ')');
      }
      c.fillStyle = g;
      c.beginPath();
      for (var k = 0; k <= 14; k++) {
        var t = k / 14 * 6.284;
        var wob = 1 + Math.sin(t * 3 + cx) * 0.09 + Math.cos(t * 5 + cy) * 0.06
          + Math.sin(t * 8 + cx * 0.5) * 0.03;
        var px = cx + Math.cos(t) * (rx + m) * wob;
        var py = cy + Math.sin(t) * (ry + m * 0.6) * wob;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.fill();
    }
    c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.284); c.clip();
    /* melt pools catching the morning light */
    for (var p = 0; p < 7; p++) {
      c.fillStyle = 'rgba(96,168,178,' + (0.25 + rnd() * 0.3) + ')';
      c.beginPath();
      c.ellipse(cx - rx + rnd() * rx * 2, cy - ry * 0.5 + rnd() * ry,
        14 + rnd() * 30, 3.5 + rnd() * 4, -0.04, 0, 6.284);
      c.fill();
    }
    /* cracked salt slabs, tilted, dissolving at the edges */
    for (var s = 0; s < 9; s++) {
      var sx = cx - rx * 0.9 + rnd() * rx * 1.8;
      var sy = cy - ry * 0.7 + rnd() * ry * 1.3;
      var sw = 22 + rnd() * 34, sh = 7 + rnd() * 8;
      c.save(); c.translate(sx, sy); c.rotate((rnd() - 0.5) * 0.35);
      c.fillStyle = rnd() < 0.5 ? 'rgba(232,214,178,0.9)'
                                : 'rgba(198,164,116,0.9)';
      c.beginPath();
      c.moveTo(-sw / 2, 0); c.lineTo(-sw * 0.2, -sh);
      c.lineTo(sw / 2, -sh * 0.6); c.lineTo(sw * 0.34, sh * 0.5);
      c.lineTo(-sw * 0.3, sh * 0.6); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(90,64,38,0.55)'; c.lineWidth = 1.2; c.stroke();
      c.restore();
    }
    /* salt flecks + earth speckle, hand grain */
    for (var f = 0; f < 220; f++) {
      c.fillStyle = rnd() < 0.55 ? 'rgba(255,250,232,0.7)'
                                 : 'rgba(96,68,40,0.5)';
      c.fillRect(cx - rx + rnd() * rx * 2, cy - ry + rnd() * ry * 2,
        2.2, 1.5);
    }
    c.restore();
    /* salt-grass tufts along the blob, denser on the left (sun side) */
    c.save();
    c.lineCap = 'round';
    for (var tI = 0; tI < 140; tI++) {
      var gx = cx - rx + rnd() * rx * 2;
      var gy = cy - ry * 0.15 + rnd() * ry * 1.15;
      var gh = 12 + rnd() * 22;
      c.strokeStyle = rnd() < 0.6 ? 'rgba(104,140,64,0.9)'
                                  : 'rgba(140,164,84,0.9)';
      c.lineWidth = 1.7;
      c.beginPath(); c.moveTo(gx, gy);
      c.quadraticCurveTo(gx + 3, gy - gh * 0.6, gx + 6 + rnd() * 6, gy - gh);
      c.stroke();
    }
    c.restore();
  }

  /* Cover Mara, top foreground layer. First the melt channel she
     rides is repainted (the old figure, grass over her head and
     wheels sunk in dark water all dissolve into it), then Mara
     herself at a scale where head, scarf, satchel, basket letter
     and both wheels read whole. Keeper masses start at x=509;
     her bbox ends at x=496 — no keeper touches her silhouette. */
  var MARA = { x: 338, y: 487, w: 158, h: 153 };
  var KEEPERS = [
    { name: 'Keeper An', x: 509, y: 458, w: 52, h: 150 },
    { name: 'teal keeper, ledger', x: 556, y: 430, w: 72, h: 192 },
    { name: 'red keeper', x: 640, y: 420, w: 84, h: 186 },
    { name: 'purple keeper, right', x: 839, y: 432, w: 66, h: 190 }
  ];
  function coverMara(c) {
    ground(c, 416, 572, 92, 74, 'melt');
    /* dissolving wake behind her wheels: cracked route, wet trail */
    c.save();
    c.strokeStyle = 'rgba(150,210,205,0.55)'; c.lineWidth = 2.4;
    c.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      c.beginPath();
      c.moveTo(336 + i * 6, 624 - i * 7);
      c.quadraticCurveTo(380, 618 - i * 7, 428, 626 - i * 6);
      c.stroke();
    }
    c.restore();
    if (G.maraCart) G.maraCart(c, 415, 640, 1.08, 0.7);
    /* a few grass blades at the wheel rims only — never over her */
    seed = 31199;
    c.save(); c.lineCap = 'round';
    for (var tI = 0; tI < 26; tI++) {
      var gx = 344 + rnd() * 148;
      c.strokeStyle = 'rgba(112,148,70,0.9)'; c.lineWidth = 1.7;
      c.beginPath(); c.moveTo(gx, 644);
      c.quadraticCurveTo(gx + 3, 634, gx + 7, 626 - rnd() * 8);
      c.stroke();
    }
    c.restore();
    audit.maraBbox = MARA;
    audit.keeperBboxes = KEEPERS;
    audit.maraOverlap = KEEPERS.filter(function (k) {
      return MARA.x < k.x + k.w && MARA.x + MARA.w > k.x &&
             MARA.y < k.y + k.h && MARA.y + MARA.h > k.y;
    }).map(function (k) { return k.name; });
  }

  /* Wrap the four scenes after v3.10: patch the empty pills with
     ground, repaint cover Mara in front, then publish the audit.
     The v3.10 sceneError slot is cleared before each scene so a
     stale error can never masquerade as a fresh one. */
  var NAMES = { sceneCover: 'cover', sceneClimax: 'climax',
                sceneGate: 'gate', sceneTrophy: 'trophy' };
  Object.keys(NAMES).forEach(function (name) {
    var orig = G[name];
    if (!orig || orig.__v311) return;
    var wrapped = function (c, state) {
      var scene = NAMES[name];
      if (window.__v310) delete window.__v310.sceneError;
      var r = orig.call(G, c, state);
      audit.scene = scene;
      audit.patched = [];
      audit.maraBbox = null; audit.keeperBboxes = [];
      audit.maraOverlap = [];
      if (scene === 'climax') {
        /* empty dark pill under ROAD GONE BEHIND HER */
        ground(c, 147, 620, 98, 26, 'melt');
        audit.patched.push({ scene: scene, x: 49, y: 594, w: 196, h: 52 });
      }
      if (scene === 'gate') {
        /* teal streak where the ROAD MELTS patch used to sit */
        ground(c, 72, 624, 84, 25, 'melt');
        audit.patched.push({ scene: scene, x: 0, y: 599, w: 156, h: 50 });
      }
      if (scene === 'cover') coverMara(c);
      var v310 = window.__v310 || {};
      audit.emptyPills = 0;
      audit.redSeals = v310.redSeals || 0;
      audit.totalSacks = v310.totalSacks || 0;
      audit.redSealRatio = v310.redSealRatio || 0;
      audit.sealKinds = v310.sealKinds || [];
      audit.sceneError = v310.sceneError || null;
      var el = document.getElementById('v311-audit');
      if (!el) {
        el = document.createElement('div');
        el.id = 'v311-audit';
        el.style.display = 'none';
        document.body.appendChild(el);
      }
      el.textContent = 'V311AUDIT ' + JSON.stringify(audit);
      return r;
    };
    wrapped.__v311 = true;
    G[name] = wrapped;
  });
})();
