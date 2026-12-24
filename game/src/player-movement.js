/* THE SALT LEDGER — movement.
   WASD/arrows walk the flats; E mounts or leaves the salt cart (faster,
   carries parcels, but the crust notices wheels); Shift runs on
   stamina. Wet ground slows Mara; deep channels stop her unless she
   is on a boat route. The camera follows with a soft lag. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};

  SL.newPlayer = function () {
    var post = SL.landmarkByName('Post House');
    return {
      x: post.x + 60, y: post.y + 90,
      vx: 0, vy: 0, facing: 1, walkPhase: 0,
      onCart: false, cartX: post.x + 150, cartY: post.y + 120,
      speed: 0, moving: false
    };
  };

  SL.updatePlayer = function (state, keys, dt) {
    var p = state.player;
    if (state.travelling || state.paused || state.over) { p.moving = false; return; }
    var dx = 0, dy = 0;
    if (keys.left) dx -= 1;
    if (keys.right) dx += 1;
    if (keys.up) dy -= 1;
    if (keys.down) dy += 1;
    var len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    var running = keys.run && state.stamina > 0 && (dx || dy);
    var base = p.onCart ? 330 : 215;
    if (running) {
      base *= 1.65;
      state.stamina = Math.max(0, state.stamina - dt * 6);
    } else if (state.stamina < 100) {
      state.stamina = Math.min(100, state.stamina + dt * (p.onCart ? 1.2 : 2.4));
    }
    /* Wet ground drags; the cart drags more. */
    var depth = SL.waterDepth(p.x, p.y, state.minutes);
    var drag = 1 - Math.min(0.55, depth * (p.onCart ? 0.9 : 0.6));
    p.vx = dx * base * drag;
    p.vy = dy * base * drag * 0.82;
    p.x = Math.max(40, Math.min(SL.WORLD.w - 40, p.x + p.vx * dt));
    p.y = Math.max(40, Math.min(SL.WORLD.h - 40, p.y + p.vy * dt));
    p.moving = !!(dx || dy);
    p.speed = Math.hypot(p.vx, p.vy);
    if (dx) p.facing = dx > 0 ? 1 : -1;
    if (p.moving) {
      p.walkPhase += dt * (running ? 11 : 7.5);
      state.minutes += dt * 0.55; /* walking spends ledger time */
      if (Math.floor(p.walkPhase * 2) !== Math.floor((p.walkPhase - dt * 8) * 2)) {
        SL.audio.step();
      }
    }
    if (p.onCart) {
      p.cartX = p.x - p.facing * 8;
      p.cartY = p.y + 26;
    } else {
      /* The parked cart waits where she left it. */
      var d = Math.hypot(p.cartX - p.x, p.cartY - p.y);
      if (d > 900) { p.cartX = p.x - 90; p.cartY = p.y + 40; }
    }
    /* Camera: soft follow, clamped to the world. */
    var cam = state.camera;
    cam.x += (p.x - cam.x) * Math.min(1, dt * 3.2);
    cam.y += (p.y - cam.y) * Math.min(1, dt * 3.2);
  };

  SL.toggleCart = function (state) {
    var p = state.player;
    var d = Math.hypot(p.cartX - p.x, p.cartY - p.y);
    if (!p.onCart && d > 190) {
      SL.toast(state, 'Mara Venn', 'The cart is too far. Walk back to it — if the road still stands.');
      return false;
    }
    p.onCart = !p.onCart;
    SL.audio.cart();
    SL.toast(state, 'Mara Venn', p.onCart
      ? 'On the cart. Faster, and the crust can hear the wheels.'
      : 'Off the cart. Slower, lighter, kinder to the crust.');
    return true;
  };

  /* Footprints and wheel ruts: Mara's trail in the salt, fading as the
     tide wets it. Her own dissolving road, drawn where she has been. */
  SL.TRAIL = [];
  SL.recordTrail = function (state) {
    var p = state.player;
    var last = SL.TRAIL[SL.TRAIL.length - 1];
    if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 46) {
      SL.TRAIL.push({ x: p.x, y: p.y, cart: p.onCart, at: state.minutes });
      if (SL.TRAIL.length > 420) SL.TRAIL.shift();
    }
  };
  SL.drawTrail = function (ctx, state, project) {
    SL.TRAIL.forEach(function (pt) {
      var age = state.minutes - pt.at;
      var alpha = Math.max(0, 0.5 - age / 160);
      if (alpha <= 0.02) return;
      var s = project(pt.x, pt.y);
      if (s[0] < -30 || s[0] > 1310 || s[1] < 120 || s[1] > 750) return;
      ctx.fillStyle = 'rgba(122,78,42,' + alpha + ')';
      if (pt.cart) {
        ctx.fillRect(s[0] - 16, s[1] + 18, 32, 3);
        ctx.fillRect(s[0] - 16, s[1] + 26, 32, 3);
      } else {
        ctx.beginPath();
        ctx.ellipse(s[0] - 5, s[1] + 22, 4.5, 2.4, 0.4, 0, Math.PI * 2);
        ctx.ellipse(s[0] + 5, s[1] + 28, 4.5, 2.4, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  };
  /* Ground truth under Mara's boots, for toasts and drag. */
  SL.groundUnder = function (state) {
    var p = state.player;
    var depth = SL.waterDepth(p.x, p.y, state.minutes);
    var district = SL.districtAt(p.x, p.y);
    if (depth > 0.55) return { kind: 'channel', label: 'deep channel water in ' + district.name };
    if (depth > 0.25) return { kind: 'wet', label: 'wet crust in ' + district.name };
    return { kind: 'dry', label: 'dry salt in ' + district.name };
  };

  SL.nearestLandmark = function (x, y, maxDist) {
    var best = null, bestD = maxDist || 1e9;
    SL.LANDMARKS.forEach(function (lm) {
      var d = Math.hypot(lm.x - x, lm.y - y);
      if (d < bestD) { bestD = d; best = lm; }
    });
    return best ? { landmark: best, dist: bestD } : null;
  };
})();
