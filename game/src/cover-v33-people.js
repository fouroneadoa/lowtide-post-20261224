/* THE SALT LEDGER v3.3 — keeper mass with natural proportions.
   Head diameter is about one sixth of the figure height, the coat
   carries a lit side and a shadow side from the same upper-left
   sun as the hills, and tag B is pinned on the mudcut curve clear
   of the caravan mass. */
(function () {
  'use strict';
  var G = window.SL3;

  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.min(255, ((n >> 16) & 255) * f) | 0;
    var g = Math.min(255, ((n >> 8) & 255) * f) | 0;
    var b = Math.min(255, (n & 255) * f) | 0;
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  /* Keeper: feet at (x, y), height about 112*s, head 17*s across. */
  G.keeper = function (c, x, y, s, coat, wave, ledger) {
    var H = 112 * s, hipY = y - H * 0.42, shY = y - H * 0.8;
    var headR = H / 13.2, headY = y - H + headR + 3 * s;
    /* cast shadow to the right, same sun as the terrain */
    c.save(); c.globalAlpha = 0.32; c.fillStyle = '#3a1e34';
    c.shadowColor = '#3a1e34'; c.shadowBlur = 12 * s;
    c.beginPath();
    c.ellipse(x + 30 * s, y + 3 * s, 42 * s, 8 * s, 0.06, 0, 6.284);
    c.fill(); c.restore();
    /* legs and boots */
    c.strokeStyle = '#2c2430'; c.lineCap = 'round';
    c.lineWidth = 9 * s;
    c.beginPath(); c.moveTo(x - 7 * s, hipY); c.lineTo(x - 11 * s, y - 4 * s);
    c.moveTo(x + 8 * s, hipY); c.lineTo(x + 15 * s, y - 4 * s); c.stroke();
    c.fillStyle = '#1e1a24';
    c.beginPath(); c.ellipse(x - 8 * s, y - 2 * s, 11 * s, 4.5 * s, 0, 0, 6.284);
    c.ellipse(x + 19 * s, y - 2 * s, 11 * s, 4.5 * s, 0, 0, 6.284); c.fill();
    /* long coat: lit left, shadow right, flared hem */
    var g = c.createLinearGradient(x - 26 * s, 0, x + 28 * s, 0);
    g.addColorStop(0, shade(coat, 1.28)); g.addColorStop(0.55, coat);
    g.addColorStop(1, shade(coat, 0.55));
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - 15 * s, shY);
    c.quadraticCurveTo(x - 24 * s, hipY, x - 29 * s, y - H * 0.16);
    c.quadraticCurveTo(x, y - H * 0.1, x + 30 * s, y - H * 0.16);
    c.quadraticCurveTo(x + 24 * s, hipY, x + 16 * s, shY);
    c.quadraticCurveTo(x, shY - 8 * s, x - 15 * s, shY);
    c.closePath(); c.fill();
    /* coat fold lines and belt */
    c.strokeStyle = 'rgba(20,16,28,0.35)'; c.lineWidth = 2 * s;
    c.beginPath();
    c.moveTo(x - 6 * s, shY + 12 * s); c.lineTo(x - 12 * s, y - H * 0.18);
    c.moveTo(x + 9 * s, shY + 12 * s); c.lineTo(x + 15 * s, y - H * 0.18);
    c.stroke();
    c.fillStyle = '#e8a83c';
    c.fillRect(x - 19 * s, hipY - 3 * s, 39 * s, 6 * s);
    c.fillStyle = '#7a4a1e';
    c.fillRect(x - 4 * s, hipY - 4 * s, 9 * s, 8 * s);
    /* arms: waving, holding the ledger, or hauling */
    c.strokeStyle = shade(coat, 0.82); c.lineWidth = 10 * s;
    c.beginPath();
    if (wave) {
      c.moveTo(x + 14 * s, shY + 6 * s);
      c.quadraticCurveTo(x + 34 * s, shY - 14 * s, x + 38 * s, shY - 34 * s);
    } else {
      c.moveTo(x + 15 * s, shY + 6 * s);
      c.quadraticCurveTo(x + 32 * s, hipY - 8 * s, x + 27 * s, hipY + 8 * s);
    }
    c.moveTo(x - 14 * s, shY + 6 * s);
    c.quadraticCurveTo(x - 30 * s, hipY - 10 * s,
      x - (ledger ? 12 : 26) * s, hipY + (ledger ? -2 : 10) * s);
    c.stroke();
    c.fillStyle = '#e8b088';
    var hx = wave ? x + 38 * s : x + 27 * s;
    var hy = wave ? shY - 36 * s : hipY + 10 * s;
    c.beginPath(); c.arc(hx, hy, 5.5 * s, 0, 6.284); c.fill();
    if (ledger) {
      c.save(); c.translate(x - 4 * s, hipY - 4 * s); c.rotate(-0.12);
      c.fillStyle = '#fdf6e0'; c.fillRect(-17 * s, -12 * s, 34 * s, 24 * s);
      c.strokeStyle = '#8a5a2a'; c.lineWidth = 2 * s;
      c.strokeRect(-17 * s, -12 * s, 34 * s, 24 * s);
      c.beginPath(); c.moveTo(0, -12 * s); c.lineTo(0, 12 * s); c.stroke();
      c.strokeStyle = 'rgba(90,60,40,0.7)'; c.lineWidth = 1.4 * s;
      var i;
      for (i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(-14 * s, (-6 + i * 6) * s); c.lineTo(-3 * s, (-6 + i * 6) * s);
        c.moveTo(3 * s, (-6 + i * 6) * s); c.lineTo(14 * s, (-6 + i * 6) * s);
        c.stroke();
      }
      c.restore();
    }
    /* neck, small natural head, hat with shadow side */
    c.fillStyle = '#d99a72';
    c.fillRect(x - 4 * s, headY + headR - 2 * s, 8 * s, 9 * s);
    var hg = c.createRadialGradient(
      x - headR * 0.4, headY - headR * 0.4, 2, x, headY, headR * 1.5);
    hg.addColorStop(0, '#f4c49a'); hg.addColorStop(1, '#c9855a');
    c.fillStyle = hg;
    c.beginPath(); c.arc(x, headY, headR, 0, 6.284); c.fill();
    c.fillStyle = '#2c2430';
    c.beginPath();
    c.arc(x - headR * 0.34, headY, 1.5 * s, 0, 6.284);
    c.arc(x + headR * 0.36, headY, 1.5 * s, 0, 6.284); c.fill();
    c.strokeStyle = 'rgba(120,60,40,0.8)'; c.lineWidth = 1.5 * s;
    c.beginPath(); c.arc(x, headY + headR * 0.32, headR * 0.34, 0.3, 2.8);
    c.stroke();
    c.fillStyle = shade(coat, 0.7);
    c.beginPath();
    c.ellipse(x, headY - headR * 0.72, headR * 1.45, headR * 0.36, -0.05, 0, 6.284);
    c.fill();
    var cg = c.createLinearGradient(x - headR, 0, x + headR, 0);
    cg.addColorStop(0, shade(coat, 1.2)); cg.addColorStop(1, shade(coat, 0.5));
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(x - headR * 1.05, headY - headR * 0.72);
    c.quadraticCurveTo(x - headR * 0.9, headY - headR * 2.1, x, headY - headR * 2.15);
    c.quadraticCurveTo(x + headR * 0.9, headY - headR * 2.1,
      x + headR * 1.05, headY - headR * 0.72);
    c.closePath(); c.fill();
    c.fillStyle = '#e8a83c';
    c.fillRect(x - headR * 1.02, headY - headR * 1.02, headR * 2.04, 3.4 * s);
    /* scarf knot */
    c.fillStyle = '#f2b63c';
    c.beginPath(); c.arc(x - 3 * s, shY - 2 * s, 5 * s, 0, 6.284); c.fill();
  };

  /* Salt cart, bigger than v3.2 so the mass holds its frame share
     with slimmer keepers: nine named sacks, spoked wheels, shadow. */
  function saltCart(c, x, y) {
    c.save(); c.globalAlpha = 0.3; c.fillStyle = '#3a1e34';
    c.shadowColor = '#3a1e34'; c.shadowBlur = 16;
    c.beginPath(); c.ellipse(x + 46, y + 96, 150, 15, 0.05, 0, 6.284);
    c.fill(); c.restore();
    var rows = [[-78, -46], [-26, -52], [28, -52], [80, -46],
      [-52, -92], [2, -98], [56, -92], [-24, -134], [30, -134]], i;
    for (i = 0; i < rows.length; i++) {
      var sx = x + rows[i][0], sy = y + rows[i][1];
      var g = c.createLinearGradient(sx - 27, sy, sx + 27, sy);
      g.addColorStop(0, '#fff6dc'); g.addColorStop(0.6, '#f0dcb0');
      g.addColorStop(1, '#c9a86e');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(sx - 27, sy + 24);
      c.quadraticCurveTo(sx - 30, sy - 16, sx - 8, sy - 24);
      c.lineTo(sx + 8, sy - 24);
      c.quadraticCurveTo(sx + 30, sy - 16, sx + 27, sy + 24);
      c.quadraticCurveTo(sx, sy + 31, sx - 27, sy + 24);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(138,90,42,0.55)'; c.lineWidth = 1.8; c.stroke();
      G.text(c, 'S', sx, sy + 8, 22, '#8a5a2a', 'center', 800);
    }
    c.fillStyle = '#6e4426';
    c.beginPath();
    c.moveTo(x - 118, y - 18); c.lineTo(x + 122, y - 18);
    c.lineTo(x + 104, y + 34); c.lineTo(x - 100, y + 34);
    c.closePath(); c.fill();
    c.fillStyle = '#8a5a34'; c.fillRect(x - 118, y - 18, 240, 13);
    c.strokeStyle = 'rgba(40,24,16,0.5)'; c.lineWidth = 2;
    for (i = -3; i <= 3; i++) {
      c.beginPath(); c.moveTo(x + i * 32, y - 4); c.lineTo(x + i * 29, y + 32);
      c.stroke();
    }
    [-78, 82].forEach(function (dx) {
      c.strokeStyle = '#3a2a1e'; c.lineWidth = 6;
      c.beginPath(); c.arc(x + dx, y + 66, 31, 0, 6.284); c.stroke();
      c.lineWidth = 3.4;
      for (i = 0; i < 6; i++) {
        var a = i * 1.047;
        c.beginPath(); c.moveTo(x + dx, y + 66);
        c.lineTo(x + dx + Math.cos(a) * 29, y + 66 + Math.sin(a) * 29);
        c.stroke();
      }
      c.fillStyle = '#e8a83c';
      c.beginPath(); c.arc(x + dx, y + 66, 7, 0, 6.284); c.fill();
    });
    c.strokeStyle = '#5a3a22'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 112, y + 8); c.lineTo(x - 168, y + 44);
    c.moveTo(x + 116, y + 8); c.lineTo(x + 162, y + 40); c.stroke();
  }

  /* Caravan mass: four named keepers + cart, bbox x 455..948,
     y 398..646 = 13.2% of the frame. Heads stay clear of tag B. */
  G.v32Caravan = function (c) {
    G.reeds(c, 928, 646, 3.1, 301, '#6d7f2e');
    G.reeds(c, 896, 646, 2.5, 302, '#93a03c');
    G.keeper(c, 540, 592, 1.12, '#7a2e4a', true, false);
    saltCart(c, 800, 548);
    G.keeper(c, 682, 606, 1.52, '#a63d2c', false, false);
    G.keeper(c, 590, 614, 1.6, '#14606b', false, true);
    G.keeper(c, 914, 610, 1.48, '#7a2e4a', false, false);
    G.pill(c, 516, 438, 'Keeper An', 'ledger', 13, 'center');
    G.pill(c, 668, 414, 'Keeper Bao', 'hauls', 13, 'center');
    G.pill(c, 800, 540, 'Salt cart', '9 sacks', 13, 'center');
    G.reeds(c, 938, 646, 2.8, 304, '#6d7f2e');
    G.reeds(c, 546, 646, 1.9, 305, '#93a03c');
    G.pill(c, 878, 628, 'Keeper Cuong', '', 13, 'center');
  };

  /* Labels: A/B/C pinned on their curved roads. Tag B sits on the
     mudcut curve at (838, 342), wholly above the caravan mass
     (mass top y=398, tag bottom y=372) — no overlap. */
  G.v32Labels = function (c) {
    G.pill(c, 655, 104, 'Bell Causeway', '2.7 km', 18, 'center');
    G.pill(c, 388, 214, 'Marsh Chapel', '1.9 km', 16, 'center');
    G.pill(c, 788, 180, 'Causeway End', '4.2 km', 15, 'center');
    G.pill(c, 892, 212, 'Saltgate', '5.6 km', 14, 'center');
    G.pill(c, 112, 274, 'Post House', 'gone', 15, 'center');
    G.routeTag(c, 618, 352, 'A', '+120', '2.7 km · 14 min', '#b07a1e', 21);
    G.routeTag(c, 838, 342, 'B', '+150 −60', 'LETTER WET · 9 min', '#a63d2c', 20);
    G.routeTag(c, 218, 452, 'C', '+135', '3.1 km · 17 min', '#14606b', 20);
    G.pill(c, 352, 482, 'LETTER WET', '−60', 14, 'center');
    G.pill(c, 372, 392, 'Mara Venn, 17', 'letter 5 of 6', 16, 'center');
  };
})();
