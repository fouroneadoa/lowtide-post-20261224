/* THE SALT LEDGER v3.6 — slender keepers, one human moment.
   Bodies are drawn as a single tapered silhouette: narrow
   shoulders, a pinched waist under the belt, hips and coat hem
   flaring gently out. Head height is 1/7.3 of the figure.
   Hair in a bun under a headscarf band, gold shoulder cloth,
   dawn light from the left on every coat. */
(function () {
  'use strict';
  var G = window.SL3;

  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.min(255, Math.round(((n >> 16) & 255) * f));
    var g = Math.min(255, Math.round(((n >> 8) & 255) * f));
    var b = Math.min(255, Math.round((n & 255) * f));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  /* head with bun + scarf band; r = head radius (diameter is
     total-height / 7.3 at the call sites) */
  function head(c, x, y, r, scarf) {
    /* long shadow-side hair mass behind */
    c.fillStyle = '#4a2c20';
    c.beginPath();
    c.ellipse(x + r * 0.18, y + r * 0.25, r * 0.92, r * 1.12, 0, 0, Math.PI * 2);
    c.fill();
    /* face, dawn-lit from the left */
    var fg = c.createLinearGradient(x - r, y, x + r, y);
    fg.addColorStop(0, '#f6c491');
    fg.addColorStop(0.6, '#eaa873');
    fg.addColorStop(1, '#c97e4e');
    c.fillStyle = fg;
    c.beginPath();
    c.ellipse(x, y, r * 0.82, r, 0, 0, Math.PI * 2);
    c.fill();
    /* bun on top, offset to the shadow side */
    c.fillStyle = '#54301f';
    c.beginPath();
    c.arc(x + r * 0.42, y - r * 1.02, r * 0.46, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255,220,170,0.5)';
    c.beginPath();
    c.arc(x + r * 0.26, y - r * 1.16, r * 0.18, 0, Math.PI * 2);
    c.fill();
    /* headscarf band across the crown, knot at the side */
    c.strokeStyle = scarf;
    c.lineWidth = r * 0.42;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(x, y - r * 0.08, r * 0.84, Math.PI * 1.08, Math.PI * 1.94);
    c.stroke();
    c.fillStyle = scarf;
    c.beginPath();
    c.ellipse(x + r * 0.88, y - r * 0.42, r * 0.3, r * 0.42, 0.5, 0, Math.PI * 2);
    c.fill();
    /* eyes + mouth: small, calm, readable */
    c.fillStyle = '#33231c';
    c.beginPath(); c.arc(x - r * 0.3, y + r * 0.05, r * 0.09, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x + r * 0.3, y + r * 0.05, r * 0.09, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(120,60,40,0.8)';
    c.lineWidth = Math.max(1, r * 0.09);
    c.beginPath();
    c.arc(x, y + r * 0.42, r * 0.3, Math.PI * 0.15, Math.PI * 0.85);
    c.stroke();
    /* cheek warmth */
    c.fillStyle = 'rgba(214,110,80,0.35)';
    c.beginPath(); c.arc(x - r * 0.48, y + r * 0.34, r * 0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x + r * 0.48, y + r * 0.34, r * 0.2, 0, Math.PI * 2); c.fill();
  }

  /* tapered arm: one curved stroke, sleeve colour, skin hand */
  function arm(c, x0, y0, x1, y1, x2, y2, coat, w) {
    c.strokeStyle = coat;
    c.lineWidth = w;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(x1, y1, x2, y2);
    c.stroke();
    c.fillStyle = '#eaa873';
    c.beginPath();
    c.arc(x2, y2, w * 0.42, 0, Math.PI * 2);
    c.fill();
  }

  /* G.keeper(c, x, y, s, coat, wave, ledger) — feet at (x, y).
     Figure height 132*s, head diameter 18*s (1/7.3). Shoulders
     30 wide, waist 18, hem 36: a person, not a plank. */
  G.keeper = function (c, x, y, s, coat, wave, ledger) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    /* long dawn shadow stretching right */
    var sg = c.createRadialGradient(16, -2, 2, 16, -2, 52);
    sg.addColorStop(0, 'rgba(70,38,26,0.34)');
    sg.addColorStop(1, 'rgba(70,38,26,0)');
    c.save(); c.scale(1.8, 0.3); c.fillStyle = sg;
    c.beginPath(); c.arc(10, -4, 46, 0, Math.PI * 2); c.fill(); c.restore();

    /* legs below the hem, one stepping forward */
    c.strokeStyle = '#3d2c2a';
    c.lineWidth = 8.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-6, -34); c.quadraticCurveTo(-8, -18, -9, -4); c.stroke();
    c.beginPath(); c.moveTo(6, -34); c.quadraticCurveTo(10, -18, 13, -4); c.stroke();
    /* boots */
    c.fillStyle = '#2c1e1a';
    c.beginPath(); c.ellipse(-8, -2.5, 8, 3.6, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(15, -2.5, 8, 3.6, 0, 0, Math.PI * 2); c.fill();

    /* far arm first (behind the body) */
    if (wave) arm(c, 13, -104, 26, -118, 30, -136, shade(coat, 0.82), 8);
    else arm(c, 13, -104, 20, -84, 18, -64, shade(coat, 0.82), 8);

    /* the coat silhouette: neck -> narrow shoulder -> pinched
       waist -> hip -> gently flared hem, one continuous curve */
    var cg = c.createLinearGradient(-18, -112, 18, -30);
    cg.addColorStop(0, shade(coat, 1.28));
    cg.addColorStop(0.45, coat);
    cg.addColorStop(1, shade(coat, 0.62));
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(-5, -112);                                   /* neck left */
    c.bezierCurveTo(-13, -110, -16, -106, -15.5, -98);    /* shoulder */
    c.bezierCurveTo(-14.5, -88, -10.5, -80, -9, -72);     /* into waist */
    c.bezierCurveTo(-8.2, -64, -11, -56, -14, -46);       /* hip out */
    c.bezierCurveTo(-16.5, -38, -18, -33, -18, -29);      /* hem left */
    c.quadraticCurveTo(0, -24.5, 18, -29);                /* hem curve */
    c.bezierCurveTo(18, -33, 16.5, -38, 14, -46);
    c.bezierCurveTo(11, -56, 8.2, -64, 9, -72);           /* waist right */
    c.bezierCurveTo(10.5, -80, 14.5, -88, 15.5, -98);
    c.bezierCurveTo(16, -106, 13, -110, 5, -112);         /* shoulder R */
    c.quadraticCurveTo(0, -109, -5, -112);
    c.closePath();
    c.fill();
    /* sun rim down the left edge of the silhouette */
    c.strokeStyle = 'rgba(255,226,170,0.55)';
    c.lineWidth = 2.2; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-14.5, -102);
    c.bezierCurveTo(-13.5, -88, -9.8, -79, -8.4, -71);
    c.bezierCurveTo(-7.6, -63, -10.5, -55, -13.6, -45);
    c.stroke();
    /* coat folds falling from the waist, hand-drawn curves */
    c.strokeStyle = 'rgba(0,0,0,0.18)';
    c.lineWidth = 1.6;
    [-8, -2.5, 4, 10].forEach(function (fx) {
      c.beginPath();
      c.moveTo(fx * 0.55, -70);
      c.quadraticCurveTo(fx * 0.85, -50, fx * 1.25, -31);
      c.stroke();
    });

    /* gold shoulder cloth: a soft triangle over the chest */
    var gg = c.createLinearGradient(-14, -112, 14, -84);
    gg.addColorStop(0, '#f7c65c'); gg.addColorStop(1, '#d98f26');
    c.fillStyle = gg;
    c.beginPath();
    c.moveTo(-13.5, -106);
    c.quadraticCurveTo(0, -99, 13.5, -106);
    c.quadraticCurveTo(8, -90, 0, -83);
    c.quadraticCurveTo(-8, -90, -13.5, -106);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(146,84,20,0.6)'; c.lineWidth = 1.4; c.stroke();

    /* belt pinching the waist, brass buckle */
    c.fillStyle = '#4a2c1c';
    c.beginPath();
    c.moveTo(-9.6, -74); c.quadraticCurveTo(0, -71.5, 9.6, -74);
    c.lineTo(9.2, -67.5); c.quadraticCurveTo(0, -65, -9.2, -67.5);
    c.closePath(); c.fill();
    c.fillStyle = '#f2b63c';
    c.fillRect(-3.4, -73.4, 6.8, 5.6);

    /* near arm: down at her side, or holding the ledger out */
    if (ledger) {
      arm(c, -13, -104, -22, -86, -13, -72, shade(coat, 1.05), 8.5);
      /* the ledger itself, cream pages, red seal */
      c.save(); c.translate(-13, -76); c.rotate(-0.1);
      c.fillStyle = '#7a2e2e'; c.fillRect(-11, -13, 22, 27);
      c.fillStyle = '#fdf3d8'; c.fillRect(-8.5, -10.5, 17, 22);
      c.strokeStyle = 'rgba(90,60,40,0.55)'; c.lineWidth = 1;
      for (var i = 0; i < 4; i++) {
        c.beginPath(); c.moveTo(-6, -6 + i * 5); c.lineTo(6, -6 + i * 5); c.stroke();
      }
      c.fillStyle = '#b03a2e';
      c.beginPath(); c.arc(4.5, 8, 3, 0, Math.PI * 2); c.fill();
      c.restore();
    } else {
      arm(c, -13, -104, -21, -84, -18, -62, shade(coat, 1.05), 8.5);
    }

    /* neck + head (diameter 18 of 132 height = 1/7.3) */
    c.fillStyle = '#e0a06c';
    c.fillRect(-3.6, -116, 7.2, 8);
    head(c, 0, -123, 9, '#c8432b');
    c.restore();
  };

  /* salt sack with a stencilled S, softly shaded */
  function sack(c, x, y, r) {
    var g = c.createRadialGradient(x - r * 0.4, y - r * 0.45, 2, x, y, r * 1.15);
    g.addColorStop(0, '#fff8e2');
    g.addColorStop(0.65, '#f3e2ba');
    g.addColorStop(1, '#d9b87e');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, y, r, r * 0.86, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(150,110,60,0.55)';
    c.lineWidth = 1.6; c.stroke();
    c.fillStyle = '#14606b';
    c.font = '800 ' + Math.round(r * 0.95) + 'px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('S', x, y + 1);
  }

  function wheel(c, x, y, r, phase) {
    c.strokeStyle = '#2c3438'; c.lineWidth = 4.4;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(70,60,50,0.75)'; c.lineWidth = 1.7;
    for (var i = 0; i < 6; i++) {
      var a = phase + i * Math.PI / 3;
      c.beginPath(); c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.stroke();
    }
    c.fillStyle = '#b03a2e';
    c.beginPath(); c.arc(x, y, 4.4, 0, Math.PI * 2); c.fill();
  }

  /* G.maraCart(c, x, y, s, phase, opts) — Mara riding right,
     wheels on y. Slender leaning figure: narrow shoulder, waist
     pinched by her belt, coat tail flaring behind the saddle,
     bun + scarf, letter satchel at her hip. */
  G.maraCart = function (c, x, y, s, phase, opts) {
    opts = opts || {};
    phase = phase || 0;
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    /* long shadow to the right */
    var sg = c.createRadialGradient(22, -3, 2, 22, -3, 86);
    sg.addColorStop(0, 'rgba(70,38,26,0.32)');
    sg.addColorStop(1, 'rgba(70,38,26,0)');
    c.save(); c.scale(1.7, 0.26); c.fillStyle = sg;
    c.beginPath(); c.arc(14, -6, 74, 0, Math.PI * 2); c.fill(); c.restore();

    var wy = -27, rearX = -44, frontX = 48;
    wheel(c, rearX, wy, 27, phase);
    wheel(c, frontX, wy, 27, phase * 1.1);

    /* frame: teal tubes, red fork, curved top tube */
    c.lineCap = 'round';
    c.strokeStyle = '#14606b'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(rearX, wy);
    c.quadraticCurveTo(-12, -58, 8, -34); c.stroke();
    c.beginPath(); c.moveTo(-14, -76);
    c.quadraticCurveTo(14, -70, 38, -72); c.stroke();
    c.beginPath(); c.moveTo(-14, -76); c.lineTo(6, -34); c.stroke();
    c.strokeStyle = '#b03a2e'; c.lineWidth = 4.6;
    c.beginPath(); c.moveTo(38, -72); c.lineTo(frontX, wy); c.stroke();
    /* handlebar + saddle */
    c.strokeStyle = '#2c3438'; c.lineWidth = 3.6;
    c.beginPath(); c.moveTo(38, -72);
    c.quadraticCurveTo(42, -84, 50, -84); c.stroke();
    c.fillStyle = '#4a2c1c';
    c.beginPath(); c.ellipse(-15, -78, 11, 4, -0.08, 0, Math.PI * 2); c.fill();
    /* front basket with the sealed letter, red seal showing */
    c.fillStyle = '#a9743c';
    c.beginPath();
    c.moveTo(40, -68); c.lineTo(66, -68); c.lineTo(62, -44); c.lineTo(44, -44);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(80,50,24,0.6)'; c.lineWidth = 1.4;
    for (var bi = 0; bi < 3; bi++) {
      c.beginPath(); c.moveTo(41 + bi, -60 + bi * 7);
      c.lineTo(65 - bi, -60 + bi * 7); c.stroke();
    }
    c.save(); c.translate(53, -72); c.rotate(-0.06);
    c.fillStyle = '#fdf6e0'; c.fillRect(-11, -8, 22, 15);
    c.fillStyle = '#b03a2e';
    c.beginPath(); c.arc(0, 0, 3.4, 0, Math.PI * 2); c.fill();
    c.restore();

    /* salt sacks piled over the rear wheel */
    sack(c, -52, -62, 17);
    sack(c, -30, -68, 15);
    sack(c, -42, -84, 14);
    if (!opts.noFlag) {
      c.strokeStyle = '#4a3524'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(-58, -70); c.lineTo(-58, -112); c.stroke();
      c.fillStyle = '#f2b63c';
      c.beginPath();
      c.moveTo(-58, -112);
      c.quadraticCurveTo(-44, -108, -34, -110);
      c.quadraticCurveTo(-44, -102, -58, -100);
      c.closePath(); c.fill();
    }

    /* pedalling legs, phase-driven, trousers + boots */
    var px = 6 + Math.cos(phase) * 13, py = -34 + Math.sin(phase) * 11;
    var qx = 6 - Math.cos(phase) * 13, qy = -34 - Math.sin(phase) * 11;
    c.strokeStyle = '#37424a'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(-8, -80);
    c.quadraticCurveTo(10, -62, qx, qy); c.stroke();
    c.strokeStyle = '#46545e';
    c.beginPath(); c.moveTo(-6, -82);
    c.quadraticCurveTo(14, -66, px, py); c.stroke();
    c.fillStyle = '#2c1e1a';
    c.beginPath(); c.ellipse(px + 3, py + 2, 7.5, 3.4, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(qx + 3, qy + 2, 7.5, 3.4, 0, 0, Math.PI * 2); c.fill();

    /* torso: one tapered silhouette leaning into the ride —
       hip at the saddle, waist pinched, shoulder narrow and
       forward, coat tail streaming behind her */
    var cg = c.createLinearGradient(-22, -128, 30, -72);
    cg.addColorStop(0, '#c24a34');
    cg.addColorStop(0.5, '#a63d2c');
    cg.addColorStop(1, '#6e281c');
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(-30, -74);                                    /* coat tail tip */
    c.bezierCurveTo(-20, -84, -14, -88, -10, -94);         /* hip back */
    c.bezierCurveTo(-6, -104, -1, -110, 6, -116);          /* waist in */
    c.bezierCurveTo(12, -121, 18, -124, 24, -124);         /* shoulder */
    c.bezierCurveTo(29, -118, 28, -110, 23, -103);         /* chest */
    c.bezierCurveTo(17, -95, 10, -89, 4, -84);             /* belly to waist */
    c.bezierCurveTo(-2, -78, -8, -74, -16, -71);           /* hip front */
    c.quadraticCurveTo(-24, -70, -30, -74);
    c.closePath(); c.fill();
    /* sun rim along her back */
    c.strokeStyle = 'rgba(255,226,170,0.6)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-12, -92);
    c.bezierCurveTo(-6, -104, 2, -114, 14, -121);
    c.stroke();
    /* belt at the pinched waist */
    c.strokeStyle = '#4a2c1c'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(-4, -97); c.quadraticCurveTo(6, -94, 14, -100); c.stroke();
    c.fillStyle = '#f2b63c'; c.fillRect(3, -99, 6, 5);

    /* letter satchel swinging at her hip */
    c.save(); c.translate(-16, -84); c.rotate(0.12);
    c.fillStyle = '#14606b'; c.fillRect(-11, -9, 22, 18);
    c.fillStyle = '#0e4a54'; c.fillRect(-11, -9, 22, 7);
    c.fillStyle = '#fdf6e0'; c.fillRect(-6, -5, 12, 8);
    c.fillStyle = '#b03a2e';
    c.beginPath(); c.arc(0, -1, 2.6, 0, Math.PI * 2); c.fill();
    c.restore();

    /* arms reaching to the handlebar, tapered sleeves */
    arm(c, 20, -118, 36, -106, 48, -85, '#8f3424', 7.5);
    arm(c, 16, -114, 30, -100, 44, -83, '#a63d2c', 8);

    /* scarf streaming behind, then head with bun (1/7.3) */
    c.fillStyle = '#f2b63c';
    c.beginPath();
    c.moveTo(24, -128);
    c.bezierCurveTo(8, -134, -8, -130, -22, -120);
    c.bezierCurveTo(-8, -120, 8, -120, 22, -120);
    c.closePath(); c.fill();
    head(c, 30, -133, 9.2, '#14606b');
    c.restore();
  };
})();
