/* ---- people: Mara in motion, keepers (appended second half) ---- */
(function () {
  'use strict';
  var G = window.SL3;

  function wheel(c, x, y, r, phase) {
    c.save(); c.translate(x, y);
    /* motion blur arc */
    c.strokeStyle = 'rgba(70,44,34,0.30)'; c.lineWidth = r * 0.16; c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, r * 0.92, phase + 2.4, phase + 4.4); c.stroke();
    c.strokeStyle = '#3d2a20'; c.lineWidth = Math.max(3, r * 0.11);
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,0.85)'; c.lineWidth = Math.max(1.6, r * 0.045);
    c.beginPath(); c.arc(0, 0, r * 0.88, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#6d4a2f'; c.lineWidth = Math.max(2, r * 0.055);
    for (var i = 0; i < 8; i++) {
      var a = phase + i * Math.PI / 4;
      c.beginPath(); c.moveTo(0, 0);
      c.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92); c.stroke();
    }
    c.fillStyle = G.GOLD;
    c.beginPath(); c.arc(0, 0, r * 0.16, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7a4c10'; c.lineWidth = 1.6; c.stroke();
    c.restore();
  }
  G.wheel = wheel;

  function letter(c, x, y, w, rot, seal) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    c.fillStyle = '#fff8e8'; c.fillRect(-w / 2, -w * 0.32, w, w * 0.64);
    c.strokeStyle = '#a63d2c'; c.lineWidth = 1.8; c.strokeRect(-w / 2, -w * 0.32, w, w * 0.64);
    c.beginPath();
    c.moveTo(-w / 2, -w * 0.32); c.lineTo(0, w * 0.06); c.lineTo(w / 2, -w * 0.32);
    c.stroke();
    c.fillStyle = seal || '#c0392b';
    c.beginPath(); c.arc(0, w * 0.10, w * 0.11, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  G.letter = letter;

  /* Mara Venn pedalling the salt cart, facing right, mid-stride.
     (x,y) = ground under the cart centre; s=1 -> ~215px tall.
     phase drives wheels, pedals, scarf and dust: she is MOVING. */
  G.maraCart = function (c, x, y, s, phase, opts) {
    opts = opts || {};
    phase = phase == null ? 0.7 : phase;
    c.save(); c.translate(x, y); c.scale(s, s);
    var bob = Math.sin(phase * 2) * 2.2;
    /* long shadow right */
    G.shadow(c, -120, 2, 330, 30, 0.34);
    /* salt dust kicked up behind the rear wheel */
    var r = G.rng(31);
    for (var i = 0; i < 16; i++) {
      var dx = -128 - r() * 92, dy = -6 - r() * 44;
      var dr = 7 + r() * 17;
      c.save(); c.globalAlpha = 0.16 + r() * 0.30;
      c.fillStyle = r() > 0.4 ? '#fff0cd' : '#e8b58c';
      c.beginPath(); c.ellipse(dx, dy, dr * 1.35, dr * 0.72, -0.2, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    /* speed lines */
    c.strokeStyle = 'rgba(255,248,230,0.65)'; c.lineWidth = 3; c.lineCap = 'round';
    [[-196, -118, 58], [-178, -84, 44], [-206, -52, 66]].forEach(function (l) {
      c.beginPath(); c.moveTo(l[0], l[1] + bob); c.lineTo(l[0] + l[2], l[1] + bob); c.stroke();
    });

    wheel(c, -96, -47, 47, phase);
    wheel(c, 108, -47, 47, phase + 0.55);
    /* frame + bed */
    c.strokeStyle = '#14606b'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-96, -47); c.lineTo(-18, -96); c.lineTo(66, -92); c.lineTo(108, -47);
    c.moveTo(66, -92); c.lineTo(18, -52); c.lineTo(-96, -47);
    c.moveTo(18, -52); c.lineTo(-6, -104);
    c.stroke();
    c.strokeStyle = 'rgba(255,240,210,0.7)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-92, -50); c.lineTo(-18, -99); c.stroke();
    /* wooden bed planks */
    c.fillStyle = '#8a5a33';
    G.rr(c, -128, -104, 92, 15, 4); c.fill();
    c.strokeStyle = '#5d3b26'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(60,36,20,0.55)'; c.lineWidth = 1.4;
    [-104, -80, -56].forEach(function (px) {
      c.beginPath(); c.moveTo(px, -104); c.lineTo(px, -89); c.stroke();
    });
    /* salt sacks on the bed, stamped S */
    [[-104, -122, 30], [-66, -120, 27], [-86, -146, 25]].forEach(function (sk) {
      var g = c.createLinearGradient(sk[0] - sk[2], 0, sk[0] + sk[2], 0);
      g.addColorStop(0, '#fff6dd'); g.addColorStop(1, '#d9b285');
      c.fillStyle = g;
      c.beginPath(); c.ellipse(sk[0], sk[1], sk[2], sk[2] * 0.78, -0.08, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(122,76,44,0.75)'; c.lineWidth = 1.8; c.stroke();
      c.fillStyle = '#14606b';
      c.font = '800 ' + (sk[2] * 0.72) + 'px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('S', sk[0], sk[1] + 1);
    });
    /* front basket with sealed letters */
    c.fillStyle = '#a9743f';
    G.poly(c, [[72, -118], [132, -118], [124, -76], [80, -76]], '#a9743f', '#5d3b26', 2.2);
    c.strokeStyle = 'rgba(70,42,22,0.6)'; c.lineWidth = 1.6;
    [88, 102, 116].forEach(function (px) {
      c.beginPath(); c.moveTo(px, -118); c.lineTo(px - 3, -76); c.stroke();
    });
    c.beginPath(); c.moveTo(74, -98); c.lineTo(130, -98); c.stroke();
    letter(c, 92, -128, 40, -0.22);
    letter(c, 116, -124, 36, 0.16, '#14606b');
    if (!opts.noFlag) {
      c.strokeStyle = '#5d3b26'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-124, -104); c.lineTo(-124, -168); c.stroke();
      c.fillStyle = G.GOLD;
      c.beginPath();
      c.moveTo(-124, -168);
      c.quadraticCurveTo(-100, -164 + Math.sin(phase * 3) * 3, -82, -156);
      c.quadraticCurveTo(-102, -150, -124, -148);
      c.closePath(); c.fill();
    }

    /* ---- Mara ---- */
    c.save(); c.translate(0, bob);
    var hip = [-2, -122], shoulder = [24, -168], head = [38, -192];
    /* scarf ribbons flying left */
    c.fillStyle = '#d94f6a';
    c.beginPath();
    c.moveTo(26, -176);
    c.quadraticCurveTo(-24, -188 + Math.sin(phase * 3.1) * 7, -80, -178 + Math.sin(phase * 3.1 + 1) * 10);
    c.quadraticCurveTo(-28, -168, 22, -164);
    c.closePath(); c.fill();
    c.fillStyle = '#f2b63c';
    c.beginPath();
    c.moveTo(24, -164);
    c.quadraticCurveTo(-18, -166 + Math.cos(phase * 2.7) * 6, -58, -146 + Math.cos(phase * 2.7 + 1) * 8);
    c.quadraticCurveTo(-14, -148, 20, -150);
    c.closePath(); c.fill();
    /* coat skirt streaming */
    var cg = c.createLinearGradient(-40, -170, 60, -90);
    cg.addColorStop(0, '#d94f35'); cg.addColorStop(0.6, '#b53424'); cg.addColorStop(1, '#7e2418');
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(hip[0] - 6, hip[1] - 44);
    c.quadraticCurveTo(shoulder[0] + 16, shoulder[1] + 6, shoulder[0] + 20, shoulder[1] + 34);
    c.quadraticCurveTo(34, -104, 22, -84);
    c.quadraticCurveTo(-14, -92, -44, -76 + Math.sin(phase * 2.4) * 5);
    c.quadraticCurveTo(-38, -116, hip[0] - 6, hip[1] - 44);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,26,18,0.65)'; c.lineWidth = 2; c.stroke();
    /* coat light edge (sun left) */
    c.strokeStyle = 'rgba(255,196,120,0.85)'; c.lineWidth = 3.4;
    c.beginPath();
    c.moveTo(hip[0] - 8, hip[1] - 42);
    c.quadraticCurveTo(-30, -118, -42, -80 + Math.sin(phase * 2.4) * 5);
    c.stroke();
    /* belt + satchel with the letter */
    c.strokeStyle = '#5d3b26'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-14, -118); c.lineTo(30, -112); c.stroke();
    c.fillStyle = '#7a4c2a';
    G.rr(c, -34, -112, 34, 30, 5); c.fill();
    c.strokeStyle = '#4a2c18'; c.lineWidth = 2; c.stroke();
    letter(c, -17, -116, 30, -0.1);
    /* pedalling legs: crank at (16,-54) */
    var crank = [16, -54];
    [0, Math.PI].forEach(function (off, li) {
      var a = phase * 1.6 + off;
      var foot = [crank[0] + Math.cos(a) * 21, crank[1] + Math.sin(a) * 21];
      var knee = [(hip[0] + foot[0]) / 2 + 17, (hip[1] + foot[1]) / 2 - 4];
      c.strokeStyle = li ? '#274b5c' : '#315f73';
      c.lineWidth = 13; c.lineCap = 'round';
      c.beginPath(); c.moveTo(hip[0] + 4, hip[1] + 4); c.lineTo(knee[0], knee[1]); c.stroke();
      c.lineWidth = 10;
      c.beginPath(); c.moveTo(knee[0], knee[1]); c.lineTo(foot[0], foot[1]); c.stroke();
      /* boot */
      c.fillStyle = '#3d2a20';
      c.save(); c.translate(foot[0], foot[1]); c.rotate(0.12);
      G.rr(c, -6, -5, 24, 10, 4); c.fill();
      c.restore();
    });
    c.strokeStyle = '#3d2a20'; c.lineWidth = 3.4;
    c.beginPath(); c.arc(crank[0], crank[1], 21, 0, Math.PI * 2); c.stroke();
    /* arm to handlebar */
    var hand = [76, -126];
    c.strokeStyle = '#b53424'; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.moveTo(shoulder[0] + 8, shoulder[1] + 16);
    c.quadraticCurveTo(56, -138, hand[0], hand[1]); c.stroke();
    c.fillStyle = '#f0b98a';
    c.beginPath(); c.arc(hand[0], hand[1], 7.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#3d2a20'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(66, -118); c.quadraticCurveTo(78, -132, 90, -124); c.stroke();
    /* head in profile, looking ahead (right) */
    c.fillStyle = '#f0b98a';
    c.beginPath(); c.arc(head[0], head[1], 20, 0, Math.PI * 2); c.fill();
    /* nose + chin */
    c.beginPath();
    c.moveTo(head[0] + 16, head[1] - 2); c.lineTo(head[0] + 24, head[1] + 3);
    c.lineTo(head[0] + 15, head[1] + 6); c.closePath(); c.fill();
    /* hair: dark sweep + bun, turmeric band */
    c.fillStyle = '#2b1c16';
    c.beginPath(); c.arc(head[0] - 3, head[1] - 5, 20.5, Math.PI * 0.95, Math.PI * 2.02); c.fill();
    c.beginPath(); c.arc(head[0] - 19, head[1] - 13, 10.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = G.GOLD; c.lineWidth = 5;
    c.beginPath(); c.arc(head[0] - 2, head[1] - 4, 20, Math.PI * 1.18, Math.PI * 1.72); c.stroke();
    /* eye + brow + cheek */
    c.fillStyle = '#241611';
    c.beginPath(); c.arc(head[0] + 11, head[1] - 2, 2.6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#241611'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(head[0] + 6, head[1] - 9); c.lineTo(head[0] + 15, head[1] - 8); c.stroke();
    c.save(); c.globalAlpha = 0.5; c.fillStyle = '#e86a5a';
    c.beginPath(); c.ellipse(head[0] + 7, head[1] + 7, 6, 3.6, 0, 0, Math.PI * 2); c.fill();
    c.restore();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2;
    c.beginPath(); c.arc(head[0] + 12, head[1] + 8, 5, 0.15, 1.5); c.stroke();
    c.restore(); /* bob */
    c.restore();
  };

  /* Standing keeper, waving / holding a ledger. s=1 -> ~120px. */
  G.keeper = function (c, x, y, s, coat, wave, ledger) {
    c.save(); c.translate(x, y); c.scale(s, s);
    G.shadow(c, -16, 2, 92, 13, 0.30);
    /* robe */
    var g = c.createLinearGradient(-24, 0, 24, 0);
    g.addColorStop(0, coat); g.addColorStop(1, '#3a2430');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-13, -86); c.quadraticCurveTo(0, -94, 13, -86);
    c.quadraticCurveTo(22, -40, 26, 0); c.lineTo(-26, 0);
    c.quadraticCurveTo(-22, -40, -13, -86);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,20,24,0.6)'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(255,226,170,0.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-13, -84); c.quadraticCurveTo(-21, -40, -24, -2); c.stroke();
    /* sash */
    c.strokeStyle = G.GOLD; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-15, -58); c.lineTo(17, -50); c.stroke();
    /* arms */
    c.strokeStyle = coat; c.lineWidth = 10; c.lineCap = 'round';
    if (wave) {
      c.beginPath(); c.moveTo(11, -80); c.quadraticCurveTo(30, -96, 34, -118); c.stroke();
      c.fillStyle = '#f0b98a';
      c.beginPath(); c.arc(35, -122, 6.5, 0, Math.PI * 2); c.fill();
    } else {
      c.beginPath(); c.moveTo(11, -80); c.quadraticCurveTo(26, -62, 22, -44); c.stroke();
    }
    c.beginPath(); c.moveTo(-11, -80); c.quadraticCurveTo(-26, -64, -20, -46); c.stroke();
    if (ledger) {
      c.save(); c.translate(-22, -40); c.rotate(-0.14);
      c.fillStyle = '#fdf6e0'; c.fillRect(-15, -11, 30, 22);
      c.strokeStyle = '#8a5a33'; c.lineWidth = 2; c.strokeRect(-15, -11, 30, 22);
      c.strokeStyle = 'rgba(23,48,58,0.7)'; c.lineWidth = 1.4;
      [-5, 0, 5].forEach(function (ly) {
        c.beginPath(); c.moveTo(-11, ly); c.lineTo(11, ly); c.stroke();
      });
      c.restore();
    }
    /* head + hat */
    c.fillStyle = '#e8a87c';
    c.beginPath(); c.arc(0, -102, 15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#241611';
    c.beginPath(); c.arc(-4.5, -103, 2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(5.5, -103, 2, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8a4a34'; c.lineWidth = 2;
    c.beginPath(); c.arc(0, -95, 5, 0.2, Math.PI - 0.2); c.stroke();
    c.fillStyle = '#f2e3c2';
    c.beginPath(); c.ellipse(0, -113, 27, 6.5, -0.05, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(122,76,44,0.7)'; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = coat;
    c.beginPath(); c.ellipse(0, -118, 15, 9, 0, Math.PI, Math.PI * 2); c.fill();
    c.restore();
  };
})();
