/* THE SALT LEDGER — main loop and the playable flats.
   Open index.html and ride: WASD walk, E cart, 1/2/3 priced routes at
   any landmark, M map, Shift run, R restart, P pause. Deliver the six
   sealed letters before the flood covers the Post House step.
   ?scene=cover|climax|gate|trophy renders that frame from this engine. */
(function () {
  'use strict';
  var SL = window.SL;
  var D = SL.draw;
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var W = 1280, H = 720;
  var params = new URLSearchParams(location.search);
  var scene = params.get('scene');

  function newState() {
    SL.resetTasks();
    SL.resetKeepers();
    var player = SL.newPlayer();
    return {
      player: player,
      camera: { x: player.x, y: player.y },
      tasks: SL.TASKS,
      score: 0, salt: 8, stamina: 88, minutes: 0,
      lettersDone: 0, parcelsDone: 0, landmarksSighted: 0,
      keepersMet: 0, routesRidden: 0, routeBonus: 0, tideBonus: 0,
      routeBonusLog: [], atLandmark: null, travelling: null,
      toast: null, paused: false, over: false, won: false,
      showMap: false, tideEaten: 0, started: false, startedAt: performance.now()
    };
  }
  var state = newState();
  var keys = { left: false, right: false, up: false, down: false, run: false };

  SL.toast(state, 'Old Tomas Brine',
    'Six letters, Mara. Every road dissolves behind you — price each one.');

  function breakdownText() {
    return state.score + ' = ' + state.lettersDone + ' letters · ' +
      state.landmarksSighted + '×35 landmarks · ' + state.parcelsDone +
      '×40 parcels · +' + state.routeBonus + ' routes';
  }
  function hudState() {
    return {
      score: state.score, breakdown: breakdownText(),
      salt: state.salt, stamina: Math.round(state.stamina),
      letter: Math.min(6, state.lettersDone + 1), minutes: state.minutes
    };
  }

  /* World -> screen, oblique: y compressed, camera centred. */
  var SCALE = 0.46;
  function project(wx, wy) {
    return [
      W / 2 + (wx - state.camera.x) * SCALE,
      H / 2 + (wy - state.camera.y) * SCALE * 0.82
    ];
  }

  function drawPlayWorld() {
    var horizon = 150;
    D.sky(ctx, W, horizon);
    D.farShore(ctx, W, horizon, 5);
    /* Ground: district tints in camera space. */
    var g = ctx.createLinearGradient(0, horizon, 0, H);
    g.addColorStop(0, D.PAL.saltFar);
    g.addColorStop(1, D.PAL.saltNear);
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, W, H - horizon);
    SL.DISTRICTS.forEach(function (d) {
      var a = project(d.col * 1200, d.row * 1200);
      var b = project((d.col + 1) * 1200, (d.row + 1) * 1200);
      if (b[0] < 0 || a[0] > W || b[1] < horizon || a[1] > H) return;
      ctx.fillStyle = d.ground;
      ctx.globalAlpha = 0.55;
      ctx.fillRect(a[0], Math.max(horizon, a[1]), b[0] - a[0], b[1] - Math.max(horizon, a[1]));
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(122,78,42,0.4)';
      ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      if (a[0] > -100 && a[0] < W && a[1] > horizon && a[1] < H) {
        D.text(ctx, d.name.toUpperCase(), a[0] + 14, a[1] + 20, 15,
          'rgba(95,60,31,0.75)', 'left', '800');
      }
    });
    /* Salt grain + pools in world space (seeded, stable). */
    var rnd = D.rng(2024);
    for (var i = 0; i < 260; i++) {
      var gx = rnd() * SL.WORLD.w, gy = rnd() * SL.WORLD.h;
      var gp = project(gx, gy);
      if (gp[0] < 0 || gp[0] > W || gp[1] < horizon || gp[1] > H) continue;
      ctx.fillStyle = i % 2 ? 'rgba(255,248,230,0.8)' : 'rgba(211,175,120,0.5)';
      ctx.fillRect(gp[0], gp[1], 4, 2);
    }
    for (var pI = 0; pI < 46; pI++) {
      var px = rnd() * SL.WORLD.w, py = rnd() * SL.WORLD.h;
      var pp = project(px, py);
      if (pp[0] < -160 || pp[0] > W + 160 || pp[1] < horizon || pp[1] > H + 40) continue;
      D.pool(ctx, pp[0], pp[1], 90 + rnd() * 170, 16 + rnd() * 22, rnd);
    }
    /* Routes: live threads on the ground, dissolved red breaks. */
    SL.ROUTES.forEach(function (r) {
      var a = SL.LANDMARKS.filter(function (lm) { return lm.id === r.from; })[0];
      var b = SL.LANDMARKS.filter(function (lm) { return lm.id === r.to; })[0];
      var pa = project(a.x, a.y), pb = project(b.x, b.y);
      if ((pa[0] < -80 && pb[0] < -80) || (pa[0] > W + 80 && pb[0] > W + 80)) return;
      ctx.strokeStyle = r.dissolved ? 'rgba(201,79,54,0.8)' : SL.ROUTE_TYPES[r.type].colour;
      ctx.globalAlpha = r.dissolved ? 0.9 : (r.named ? 0.95 : 0.5);
      ctx.lineWidth = r.named ? 7 : 4;
      ctx.setLineDash(r.dissolved ? [9, 8] : []);
      ctx.beginPath();
      ctx.moveTo(pa[0], pa[1] + 16);
      ctx.quadraticCurveTo((pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2 + 30, pb[0], pb[1] + 16);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    });
    /* Landmarks back to front. */
    var sorted = SL.LANDMARKS.slice().sort(function (a, b) { return a.y - b.y; });
    sorted.forEach(function (lm) {
      var pt = project(lm.x, lm.y);
      if (pt[0] < -140 || pt[0] > W + 140 || pt[1] < horizon - 60 || pt[1] > H + 80) return;
      var d = SL.DISTRICTS.filter(function (x) { return x.id === lm.district; })[0];
      D.building(ctx, lm.kind, pt[0], pt[1] + 18, 92, d.hue);
      var letter = SL.nextLetter(state.tasks);
      if (letter && letter.at === lm.name) {
        D.nameSign(ctx, pt[0], pt[1] - 118, lm.name, '✉ letter ' + letter.order, 0.9);
      } else if (Math.hypot(lm.x - state.player.x, lm.y - state.player.y) < 620) {
        D.nameSign(ctx, pt[0], pt[1] - 104, lm.name,
          SL.kmBetween(state.player.x, state.player.y, lm.x, lm.y).toFixed(1) + ' km', 0.8);
      }
    });
    SL.drawTrail(ctx, state, project);
    SL.drawKeepers(ctx, state, project);
    /* Cart, then Mara big in the foreground of her own story. */
    var p = state.player;
    var cp = project(p.cartX, p.cartY);
    D.cart(ctx, cp[0], cp[1] - 30, 150, { wheelAngle: p.walkPhase * 0.4 });
    var mp = project(p.x, p.y);
    var bob = p.moving ? Math.abs(Math.sin(p.walkPhase)) * 7 : 0;
    ctx.save();
    if (p.facing < 0) { ctx.translate(mp[0] * 2, 0); ctx.scale(-1, 1); }
    D.mara(ctx, mp[0], mp[1] + 34 - bob, 168, p.moving ? 'pull' : 'stand');
    ctx.restore();
    D.textShadow(ctx, 'Mara Venn', mp[0], mp[1] + 58, 16, '#fff6e0', 'center');
    /* Rising water tint as the tide comes in. */
    var tide = SL.tideAt(state.minutes);
    if (tide.fraction > 0.45) {
      ctx.fillStyle = 'rgba(26,145,138,' + ((tide.fraction - 0.45) * 0.35) + ')';
      ctx.fillRect(0, horizon, W, H - horizon);
    }
  }

  function drawPlay() {
    drawPlayWorld();
    D.hudChip(ctx, 16, 16, hudState());
    D.objectiveRibbon(ctx, 16, 142, state);
    var letter = SL.nextLetter(state.tasks);
    D.minimap(ctx, 964, 16, 300, {
      px: state.player.x, py: state.player.y,
      targetName: letter ? letter.at : null,
      title: 'THE FLATS — ' + SL.liveRouteCount() + ' routes stand'
    });
    var offers = SL.offeredRoutes(state);
    if (offers.length) {
      D.adviceRibbon(ctx, 904, 322, state, offers);
      D.pricePanel(ctx, 904, 368, offers,
        'AT ' + state.atLandmark.name.toUpperCase() + ' — choose', -1, true);
    } else if (!state.travelling) {
      D.controlsHint(ctx, 16, 452);
    }
    if (state.toast && performance.now() < state.toast.until) {
      D.toast(ctx, W, 612, state.toast.speaker, state.toast.line);
    }
    D.footer(ctx, W, H);
    if (state.showMap) {
      D.bigMap(ctx, W, H, {
        px: state.player.x, py: state.player.y,
        targetName: letter ? letter.at : null
      });
    }
    if (state.paused) overlay('PAUSED', 'The tide waits for no one — except now. P to ride on.');
    if (state.over) {
      overlay(state.won ? 'ALL SIX LETTERS DELIVERED' : 'THE FLOOD TOOK THE POST HOUSE',
        SL.runSummaryText(state) + '. Press R to ride again.');
    }
    D.vignette(ctx, W, H);
  }

  function overlay(title, line) {
    ctx.fillStyle = 'rgba(12,63,67,0.72)';
    ctx.fillRect(0, 0, W, H);
    D.textShadow(ctx, title, W / 2, H / 2 - 44, 46, '#fff6e0', 'center');
    D.text(ctx, line, W / 2, H / 2 + 14, 19, '#f0dcb4', 'center', '700');
    D.text(ctx, 'EVERY ROAD DISSOLVES BEHIND YOU', W / 2, H / 2 + 58, 17, '#e8b64c', 'center', '800');
  }

  /* Input: keyboard + click on price cards. */
  var KEYMAP = {
    KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
    KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down',
    ShiftLeft: 'run', ShiftRight: 'run'
  };
  window.addEventListener('keydown', function (ev) {
    SL.audio.unlock();
    if (!state.started) { state.started = true; SL.audio.morningMotif(); return; }
    if (KEYMAP[ev.code]) { keys[KEYMAP[ev.code]] = true; ev.preventDefault(); }
    if (ev.code === 'KeyE') SL.toggleCart(state);
    if (ev.code === 'KeyT') {
      var nearK = SL.nearestKeeper(state.player.x, state.player.y, 220);
      if (nearK) SL.restWithKeeper(state, nearK.keeper);
      else SL.toast(state, 'Ledger', 'No keeper near. Rest is priced where people live.');
    }
    if (ev.code === 'KeyM') state.showMap = !state.showMap;
    if (ev.code === 'KeyP') state.paused = !state.paused;
    if (ev.code === 'KeyR') { state = newState(); state.started = true; SL.toast(state, 'Old Tomas Brine', 'Again, Mara. Price every road.'); }
    if (ev.code === 'Digit1' || ev.code === 'Digit2' || ev.code === 'Digit3') {
      var offers = SL.offeredRoutes(state);
      SL.chooseRoute(state, offers[+ev.code.slice(-1) - 1]);
    }
  });
  window.addEventListener('keyup', function (ev) {
    if (KEYMAP[ev.code]) keys[KEYMAP[ev.code]] = false;
  });
  canvas.addEventListener('click', function (ev) {
    SL.audio.unlock();
    if (!state.started) { state.started = true; SL.audio.morningMotif(); return; }
    var rect = canvas.getBoundingClientRect();
    var x = (ev.clientX - rect.left) * (W / rect.width);
    var y = (ev.clientY - rect.top) * (H / rect.height);
    var offers = SL.offeredRoutes(state);
    offers.forEach(function (offer, i) {
      var cy = 368 + 44 + i * 84;
      if (x >= 916 && x <= 1252 && y >= cy && y <= cy + 76) SL.chooseRoute(state, offer);
    });
  });

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (scene && D.SCENES[scene]) {
      D.SCENES[scene](ctx, W, H);
      return; /* still frame for screenshots */
    }
    if (!state.started) { D.sceneTitle(ctx, W, H); requestAnimationFrame(frame); return; }
    if (!state.paused && !state.over) {
      SL.updatePlayer(state, keys, dt);
      SL.updateTravel(state, dt);
      SL.updateQuests(state);
      SL.updateKeepers(state);
      SL.recordTrail(state);
      var eaten = SL.tideEatsRoutes(state.minutes, state.tideEaten);
      if (eaten.length) {
        state.tideEaten += eaten.length;
        SL.audio.dissolve();
        SL.toast(state, 'Ledger', 'The tide dissolved ' + eaten.length +
          ' low mudcuts. ' + SL.liveRouteCount() + ' of 144 routes still stand.');
      }
      SL.audio.setTide(SL.tideAt(state.minutes).fraction);
      if (SL.tideAt(state.minutes).flooded) SL.finishRun(state, false);
    }
    drawPlay();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* Exposed for the audit script and curious riders. */
  window.SALT_LEDGER = { state: function () { return state; }, SL: SL };
})();
