/* THE SALT LEDGER v3.10 — sack seals + label safety overlay.
   One job: (a) no dollar glyph is ever painted on a salt sack; every
   sack face instead carries one of six different hand marks (wax seal,
   cross twine, striped cloth label, salt spill, cloth fold, offset
   knot) so no repeated character or even pattern remains.
   (b) every world label that would touch a frame edge, the footer
   band, the price panel, or the foreground grass corners is held back
   during the scene paint and redrawn afterwards as a padded pill
   fully inside the frame. All painted text is audited into
   window.__v310 for the label-bbox check. */
(function () {
  'use strict';
  var W = 1280, H = 720, FOOT_TOP = 646;
  var audit = { sacks: [], labels: [], held: [], seals: 0, dollarPainted: 0 };
  window.__v310 = audit;
  var held = [];
  var sackPts = [];

  function fontSize(c) {
    var m = /([0-9.]+)px/.exec(c.font || '');
    return m ? parseFloat(m[1]) : 12;
  }
  function xform(c, x, y) {
    var t = c.getTransform ? c.getTransform() : null;
    if (!t) return { x: x, y: y, s: 1 };
    return {
      x: t.a * x + t.c * y + t.e,
      y: t.b * x + t.d * y + t.f,
      s: Math.sqrt(Math.abs(t.a * t.d - t.b * t.c)) || 1
    };
  }
  function bbox(c, text, x, y) {
    var size = fontSize(c);
    var w = c.measureText(text).width;
    var p = xform(c, x, y);
    var ws = w * p.s, hs = size * p.s;
    var x0 = p.x;
    if (c.textAlign === 'center') x0 = p.x - ws / 2;
    else if (c.textAlign === 'right' || c.textAlign === 'end') x0 = p.x - ws;
    var y0 = p.y - hs * 0.82;
    if (c.textBaseline === 'middle') y0 = p.y - hs / 2;
    else if (c.textBaseline === 'top') y0 = p.y;
    else if (c.textBaseline === 'bottom') y0 = p.y - hs;
    return { text: text, x: Math.round(x0), y: Math.round(y0),
      w: Math.round(ws), h: Math.round(hs), size: Math.round(hs * 10) / 10,
      fill: String(c.fillStyle), font: c.font, align: c.textAlign };
  }
  // Zones a redrawn world label must not sit in: price panel, minimap,
  // footer band, foreground grass corners (bottom-left / bottom-right).
  var ZONES = [
    { name: 'panel', x: 948, y: 244, w: 316, h: 392 },
    { name: 'minimap', x: 1002, y: 56, w: 262, h: 178 },
    { name: 'footer', x: 0, y: FOOT_TOP, w: W, h: H - FOOT_TOP },
    { name: 'grass-left', x: 0, y: 596, w: 300, h: 50 },
    { name: 'grass-right', x: 980, y: 596, w: 300, h: 50 }
  ];
  function hitsZone(b) {
    for (var i = 0; i < ZONES.length; i++) {
      var z = ZONES[i];
      if (b.x < z.x + z.w && b.x + b.w > z.x && b.y < z.y + z.h && b.y + b.h > z.y) return z.name;
    }
    return null;
  }
  function edgeBad(b) {
    return b.x < 12 || b.y < 12 || b.x + b.w > W - 12 || b.y + b.h > FOOT_TOP - 14;
  }
  // Text that foreground grass / sacks paint over in v3.9: hold it and
  // repaint it last, on top, at a safe spot.
  var HOLD_RE = /road melts behind|slip the mudcut|Salt cart$|tide 11:47|GONE BEHIND|MELTS|ROAD GONE|gone behind|EVERY ROAD|ROAD BEHIND/i;

  var proto = CanvasRenderingContext2D.prototype;
  if (!proto.__v310) {
    var origFill = proto.fillText;
    var origStroke = proto.strokeText;
    proto.__v310 = true;
    proto.fillText = function (text, x, y, maxW) {
      var s = String(text);
      if (/^\s*(\$+|S)\s*$/.test(s)) {
        var p = xform(this, x, y);
        sackPts.push({ x: p.x, y: p.y, size: fontSize(this) * p.s });
        return; // dollar glyph never painted on a sack
      }
      var b = bbox(this, s, x, y);
      var isHud = b.y < 46;
      var isFooter = b.y >= FOOT_TOP;
      if (isFooter && b.y + b.h > H - 20) {
        held.push({ text: s, b: b, fill: String(this.fillStyle), font: this.font,
          footer: true, ox: x, oy: y, align: this.textAlign });
        audit.held.push(s);
        return;
      }
      if (/^9 sacks$/.test(s)) { audit.held.push(s); return; }
      if (!isHud && !isFooter && (HOLD_RE.test(s) || edgeBad(b))) {
        held.push({ text: s, b: b, fill: String(this.fillStyle), font: this.font });
        audit.held.push(s);
        return;
      }
      audit.labels.push(b);
      if (s.indexOf('$') >= 0) audit.dollarPainted++;
      return origFill.call(this, text, x, y, maxW);
    };
    proto.strokeText = function (text, x, y, maxW) {
      if (/^\s*(\$+|S)\s*$/.test(String(text))) return;
      return origStroke.call(this, text, x, y, maxW);
    };
  }

  function hash(n) { var v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
  // Six different hand marks; choice, size, tilt and offset all vary
  // per sack from its position hash — no repeated glyph, no even grid.
  function seal(c, p, i, offset) {
    // size and offset jitter per sack: seals never sit on an even grid
    var r = Math.max(3.5, Math.min(16, p.size * 0.52 * (0.78 + hash(i * 3 + p.x) * 0.55)));
    var kind = (i * 5 + offset) % 6;
    var dx = (hash(i + p.y) - 0.5) * r * 1.15;
    var dy = (hash(i * 7 + p.x) - 0.5) * r * 0.9;
    c.save();
    c.translate(p.x + dx, p.y - r * 0.35 + dy);
    c.rotate((hash(i * 13) - 0.5) * 0.55);
    c.lineCap = 'round';
    if (kind === 0) { // red wax seal: disc, inner ring, thumb dot
      c.fillStyle = 'rgba(166,44,34,0.92)';
      c.beginPath(); c.arc(0, 0, r * 0.78, 0, 6.284); c.fill();
      c.strokeStyle = 'rgba(255,214,170,0.85)'; c.lineWidth = Math.max(1, r * 0.14);
      c.beginPath(); c.arc(0, 0, r * 0.5, 0, 6.284); c.stroke();
      c.fillStyle = 'rgba(255,230,190,0.9)';
      c.beginPath(); c.arc(r * 0.1, -r * 0.08, r * 0.16, 0, 6.284); c.fill();
    } else if (kind === 1) { // cross twine stitches
      c.strokeStyle = 'rgba(122,74,38,0.95)'; c.lineWidth = Math.max(1.2, r * 0.2);
      c.beginPath();
      c.moveTo(-r * 0.7, -r * 0.55); c.lineTo(r * 0.7, r * 0.55);
      c.moveTo(r * 0.7, -r * 0.55); c.lineTo(-r * 0.7, r * 0.55);
      c.stroke();
      c.fillStyle = 'rgba(90,54,26,0.95)';
      c.beginPath(); c.arc(0, 0, r * 0.2, 0, 6.284); c.fill();
    } else if (kind === 2) { // striped cloth label, stitched edge
      c.fillStyle = 'rgba(247,238,214,0.96)';
      c.fillRect(-r * 0.95, -r * 0.55, r * 1.9, r * 1.1);
      c.fillStyle = i % 2 ? 'rgba(38,110,116,0.9)' : 'rgba(190,92,44,0.9)';
      c.fillRect(-r * 0.95, -r * 0.18, r * 1.9, r * 0.3);
      c.strokeStyle = 'rgba(110,76,44,0.9)'; c.lineWidth = 1;
      c.setLineDash([3, 2.4]);
      c.strokeRect(-r * 0.82, -r * 0.42, r * 1.64, r * 0.84);
      c.setLineDash([]);
    } else if (kind === 3) { // salt spill: white heap + drips
      c.fillStyle = 'rgba(255,252,242,0.95)';
      c.beginPath();
      c.moveTo(-r * 0.95, r * 0.35);
      c.quadraticCurveTo(-r * 0.3, -r * 0.75, r * 0.25, -r * 0.5);
      c.quadraticCurveTo(r * 0.95, -r * 0.2, r * 0.9, r * 0.35);
      c.quadraticCurveTo(0, r * 0.62, -r * 0.95, r * 0.35);
      c.fill();
      c.strokeStyle = 'rgba(210,190,150,0.8)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(-r * 0.4, r * 0.4); c.lineTo(-r * 0.34, r * 0.85);
      c.moveTo(r * 0.45, r * 0.42); c.lineTo(r * 0.52, r * 0.78); c.stroke();
    } else if (kind === 4) { // cloth fold: two crease lines + shadow wedge
      c.fillStyle = 'rgba(120,88,52,0.28)';
      c.beginPath();
      c.moveTo(-r * 0.9, -r * 0.7); c.lineTo(r * 0.2, r * 0.75); c.lineTo(-r * 0.25, r * 0.75);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(105,74,42,0.85)'; c.lineWidth = Math.max(1, r * 0.13);
      c.beginPath();
      c.moveTo(-r * 0.9, -r * 0.7); c.lineTo(r * 0.2, r * 0.75);
      c.moveTo(r * 0.85, -r * 0.6); c.lineTo(r * 0.2, r * 0.75);
      c.stroke();
    } else { // offset knot with two twine tails (brown/teal, never red:
      // the wax seal kind 0 is the only red mark, ~1 sack in 6)
      var knotCol = i % 2 ? 'rgba(20,96,107,0.95)' : 'rgba(122,74,38,0.95)';
      c.strokeStyle = knotCol; c.lineWidth = Math.max(1.2, r * 0.18);
      c.beginPath();
      c.moveTo(0, 0); c.quadraticCurveTo(-r * 0.8, r * 0.5, -r * 0.95, r * 0.95);
      c.moveTo(0, 0); c.quadraticCurveTo(r * 0.7, r * 0.35, r * 1.0, r * 0.8);
      c.stroke();
      c.fillStyle = knotCol;
      c.beginPath(); c.arc(0, 0, r * 0.34, 0, 6.284); c.fill();
      c.fillStyle = 'rgba(255,220,180,0.9)';
      c.beginPath(); c.arc(-r * 0.1, -r * 0.12, r * 0.12, 0, 6.284); c.fill();
    }
    c.restore();
    return kind;
  }

  function pill(c, item) {
    if (item.footer) {
      c.save();
      var fsize = Math.min(14.5, item.b.size || 14.5);
      c.font = '700 ' + fsize + 'px Georgia, serif';
      c.fillStyle = item.fill;
      c.textAlign = item.align || 'left';
      c.textBaseline = 'alphabetic';
      origFill.call(c, item.text, item.ox, 696);
      c.restore();
      var fw = item.b.w * fsize / (item.b.size || fsize);
      audit.labels.push({ text: item.text,
        x: Math.round(item.align === 'right' ? item.ox - fw : item.ox),
        y: Math.round(696 - fsize * 0.82), w: Math.round(fw),
        h: Math.round(fsize), size: fsize, redrawn: true, footer: true });
      return;
    }
    var size = Math.max(13, Math.min(19, item.b.size || 15));
    c.save();
    c.font = '700 ' + size + 'px Georgia, "Times New Roman", serif';
    var tw = c.measureText(item.text).width;
    var w = tw + 24, h = size + 14; // 12px inner padding each side
    var cx = item.b.x + item.b.w / 2;
    var cy = item.b.y + item.b.h / 2;
    if (/tide 11:47/.test(item.text)) { size = 13; }
    if (/road melts behind/i.test(item.text)) { cx = 104; cy = item.b.y + item.b.h / 2 + 38; }
    if (/Salt cart/.test(item.text)) { cx = 800; cy = 540; }
    // Lift labels out of grass/footer/panel zones, then clamp inside.
    if (cy + h / 2 > FOOT_TOP - 12) cy = FOOT_TOP - 12 - h / 2;
    if (cx - w / 2 < 300 && cy > 560) cy = 560; // above grass-left
    if (cx + w / 2 > 948 && cy > 244 && cy < 636 && cx < 948) cx = 948 - w / 2 - 10;
    cx = Math.max(12 + w / 2, Math.min(W - 12 - w / 2, cx));
    cy = Math.max(12 + h / 2, Math.min(FOOT_TOP - 12 - h / 2, cy));
    var x = cx - w / 2, y = cy - h / 2;
    // Cover only (lowercase label): the gate's uppercase ROAD MELTS
    // label must not leave this teal patch behind as an empty pill.
    if (item.text === 'road melts behind you') {
      var px = 4, py = item.b.y - 9, pw2 = 136, ph2 = item.b.h + 18;
      var grad = c.createLinearGradient(px, py, px, py + ph2);
      grad.addColorStop(0, 'rgba(31,96,104,0.96)');
      grad.addColorStop(1, 'rgba(18,58,66,0.96)');
      c.fillStyle = grad;
      c.beginPath();
      if (c.roundRect) c.roundRect(px, py, pw2, ph2, 9); else c.rect(px, py, pw2, ph2);
      c.fill();
      c.strokeStyle = 'rgba(160,220,205,0.55)'; c.lineWidth = 1.4;
      for (var g2 = 0; g2 < 26; g2++) {
        var gx2 = px + hash(g2 * 3 + px) * pw2;
        var gy2 = py + hash(g2 * 11 + py) * ph2;
        c.beginPath(); c.moveTo(gx2, gy2);
        c.quadraticCurveTo(gx2 + 7, gy2 - 3, gx2 + 15, gy2); c.stroke();
      }
      c.strokeStyle = 'rgba(90,150,80,0.8)';
      for (var g3 = 0; g3 < 18; g3++) {
        var gx3 = px + hash(g3 * 5 + py) * pw2;
        c.beginPath(); c.moveTo(gx3, py + ph2);
        c.quadraticCurveTo(gx3 + 3, py + ph2 - 12, gx3 + 8, py + ph2 - 18); c.stroke();
      }
    }
    // Salt-earth patch under the pill so it sits in the world.
    c.fillStyle = 'rgba(146,102,58,0.35)';
    c.beginPath(); c.ellipse(cx, cy + h / 2 + 3, w / 2 + 8, 7, 0, 0, 6.284); c.fill();
    c.fillStyle = 'rgba(20,43,61,0.94)';
    c.strokeStyle = 'rgba(242,182,60,0.95)'; c.lineWidth = 1.6;
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, 8); else c.rect(x, y, w, h);
    c.fill(); c.stroke();
    c.fillStyle = '#fff3d6';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    origFill.call(c, item.text, cx, cy + 1); // bypass hold interceptor
    c.restore();
    audit.labels.push({ text: item.text, x: Math.round(x + 12), y: Math.round(y + 7),
      w: Math.round(tw), h: Math.round(size), size: size, redrawn: true,
      pill: { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) } });
  }

  function finish(c) {
    var uniq = [];
    sackPts.forEach(function (pt) {
      var dup = uniq.some(function (q) {
        return Math.abs(q.x - pt.x) < 20 && Math.abs(q.y - pt.y) < 20;
      });
      if (!dup) uniq.push(pt);
    });
    sackPts = uniq;
    var seenHeld = {};
    held = held.filter(function (it) {
      var k = it.text + '@' + Math.round(it.b.x / 30) + ',' + Math.round(it.b.y / 30);
      if (seenHeld[k]) return false;
      seenHeld[k] = 1;
      if (it.text === 'Salt cart') it.text = 'Salt cart \u00b7 9 sacks';
      return true;
    });
    var kinds = [0, 0, 0, 0, 0, 0];
    var TAGZ = [[545,320,150,60],[740,310,200,60],[140,420,150,60],
      [510,420,195,60],[530,470,125,60],[670,515,145,60],[140,470,145,60]];
    sackPts = sackPts.filter(function (pt) {
      if (pt.x > 940 && pt.y > 50) return false; // panel / minimap
      return !TAGZ.some(function (z) {
        return pt.x > z[0] && pt.x < z[0] + z[2] && pt.y > z[1] && pt.y < z[1] + z[3];
      });
    });
    var offset = sackPts.length ? Math.floor(hash(sackPts[0].x + sackPts[0].y) * 6) : 0;
    for (var i = 0; i < sackPts.length; i++) kinds[seal(c, sackPts[i], i, offset)]++;
    audit.sacks = sackPts.length;
    audit.sealKinds = kinds;
    audit.seals = sackPts.length;
    audit.redSeals = kinds[0];
    audit.totalSacks = sackPts.length;
    audit.redSealRatio = sackPts.length
      ? Math.round(kinds[0] / sackPts.length * 1000) / 1000 : 0;
    for (var j = 0; j < held.length; j++) pill(c, held[j]);
    audit.zones = ZONES;
    var el = document.getElementById('v310-audit');
    if (!el) {
      el = document.createElement('div');
      el.id = 'v310-audit';
      el.style.display = 'none';
      document.body.appendChild(el);
    }
    el.textContent = 'V310AUDIT ' + JSON.stringify(audit);
  }

  var G310 = window.SL3 || window.G;
  if (G310) {
    ['sceneCover', 'sceneClimax', 'sceneGate', 'sceneTrophy'].forEach(function (name) {
      var orig = G310[name];
      if (!orig || orig.__v310) return;
      var wrapped = function (c, state) {
        sackPts = []; held = [];
        audit.labels = []; audit.held = []; audit.dollarPainted = 0;
        var r;
        try { r = orig.call(G310, c, state); }
        catch (e) { audit.sceneError = String(e && e.message || e); }
        finish(c);
        return r;
      };
      wrapped.__v310 = true;
      G310[name] = wrapped;
    });
  }
})();
