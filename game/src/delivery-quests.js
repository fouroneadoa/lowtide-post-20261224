/* THE SALT LEDGER — deliveries and priced route travel.
   Standing at a landmark opens its priced routes (keys 1/2/3 or click):
   no choice, no road. Riding a route dissolves it behind the wheels.
   Mudcuts can wet the current letter for -60. Letters deliver in
   order at their keeper's landmark; parcels pay whenever signed. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};

  SL.resetTasks = function () {
    SL.TASKS.forEach(function (t) { t.done = false; t.wet = false; });
    SL.LANDMARKS.forEach(function (lm) { lm.sighted = false; });
    SL.ROUTES.forEach(function (r) { r.dissolved = false; r.ridden = false; });
  };

  SL.toast = function (state, speaker, line) {
    state.toast = { speaker: speaker, line: line, until: performance.now() + 5200 };
  };

  /* Sight landmarks (+35) and deliver tasks at the player's landmark. */
  SL.updateQuests = function (state) {
    var p = state.player;
    SL.LANDMARKS.forEach(function (lm) {
      if (!lm.sighted && Math.hypot(lm.x - p.x, lm.y - p.y) < 300) {
        lm.sighted = true;
        state.landmarksSighted++;
        state.score += SL.PRICES.landmark;
        state.routeBonusLog.push(lm.name + ' sighted +35');
        SL.toast(state, 'Ledger', lm.name + ' sighted. +35. ' + lm.note);
        SL.audio.districtBell(lm.district);
      }
    });
    var near = SL.nearestLandmark(p.x, p.y, 170);
    state.atLandmark = near ? near.landmark : null;
    if (!near || state.travelling) return;
    var letter = SL.nextLetter(state.tasks);
    SL.taskAt(state.tasks, near.landmark.name).forEach(function (task) {
      if (task.kind === 'letter' && task !== letter) return;
      task.done = true;
      if (task.kind === 'letter') {
        var pay = task.wet ? SL.PRICES.letterWet : SL.PRICES.letterDry;
        state.score += pay;
        state.lettersDone++;
        state.salt = Math.min(14, state.salt + 1);
        SL.toast(state, task.to, task.thanks + ' (+' + pay + (task.wet ? ', wet −60' : ', dry') + ')');
        SL.audio.letter();
        if (state.lettersDone >= 6) SL.finishRun(state, true);
      } else {
        state.score += SL.PRICES.parcel;
        state.parcelsDone++;
        SL.toast(state, task.to, task.thanks + ' (+40)');
        SL.audio.coin();
      }
    });
  };

  /* The three priced choices offered at the current landmark: the best
     live routes toward the next letter, priced like the cover cards. */
  SL.offeredRoutes = function (state) {
    if (!state.atLandmark || state.travelling) return [];
    var letter = SL.nextLetter(state.tasks);
    var target = letter ? SL.landmarkByName(letter.at) : null;
    var routes = SL.routesFrom(state.atLandmark.id);
    routes.sort(function (a, b) {
      var ao = SL.routeOtherEnd(a, state.atLandmark.id);
      var bo = SL.routeOtherEnd(b, state.atLandmark.id);
      var da = target ? Math.hypot(ao.x - target.x, ao.y - target.y) : 0;
      var db = target ? Math.hypot(bo.x - target.x, bo.y - target.y) : 0;
      return da - db;
    });
    return routes.slice(0, 3).map(function (r, i) {
      var other = SL.routeOtherEnd(r, state.atLandmark.id);
      return {
        route: r, key: 'ABC'[i], type: r.type,
        name: 'ABC'[i] + ' · ' + SL.ROUTE_TYPES[r.type].name.toUpperCase() + ' → ' + other.name,
        km: r.km, minutes: r.minutes, reward: r.reward,
        colour: SL.ROUTE_TYPES[r.type].colour,
        cost: r.salt ? '−' + r.salt + ' salt' : '−' + r.stamina + ' stamina',
        winWhen: r.type === 'causeway' ? 'WINS when stamina is low'
          : r.type === 'mudcut' ? 'WINS when you need points and dare'
          : 'WINS when salt is nearly gone',
        detail: r.risk + ' · dissolves behind you'
      };
    });
  };

  /* Ride a chosen route: pay, travel, dissolve it, maybe wet the letter. */
  SL.chooseRoute = function (state, choice) {
    if (!choice || state.travelling || state.over) return false;
    var r = choice.route;
    if (r.salt && state.salt < r.salt) {
      SL.toast(state, 'Ledger', 'Not enough salt for the ' + SL.ROUTE_TYPES[r.type].name +
        '. Earn salt by delivering, or price another road.');
      return false;
    }
    if (r.stamina && state.stamina < Math.min(r.stamina, 8)) {
      SL.toast(state, 'Ledger', 'Too spent for the Mudcut. Rest by a keeper, or pay salt instead.');
      return false;
    }
    var from = state.atLandmark;
    var to = SL.routeOtherEnd(r, from.id);
    state.salt = Math.max(0, state.salt - r.salt);
    state.stamina = Math.max(0, state.stamina - r.stamina);
    state.minutes += r.minutes;
    state.travelling = {
      route: r, fromX: state.player.x, fromY: state.player.y,
      toX: to.x + 40, toY: to.y + 90, t: 0,
      dur: Math.max(1.1, r.minutes * 0.16), toName: to.name
    };
    SL.dissolveRoute(r); /* gone behind her, from this moment */
    state.routesRidden++;
    SL.audio[r.type === 'boat' ? 'splash' : 'cart']();
    SL.toast(state, 'Ledger', (r.named ? r.named + ' — ' : '') +
      SL.ROUTE_TYPES[r.type].name + ' to ' + to.name + ': ' + r.km + ' km, ' +
      r.minutes + ' min. The road dissolves behind you.');
    return true;
  };

  SL.updateTravel = function (state, dt) {
    var tr = state.travelling;
    if (!tr) return;
    tr.t += dt / tr.dur;
    var t = Math.min(1, tr.t);
    var ease = t * t * (3 - 2 * t);
    var p = state.player;
    p.x = tr.fromX + (tr.toX - tr.fromX) * ease;
    p.y = tr.fromY + (tr.toY - tr.fromY) * ease +
      Math.sin(ease * Math.PI) * -60;
    p.facing = tr.toX >= tr.fromX ? 1 : -1;
    p.walkPhase += dt * 9;
    p.cartX = p.x - p.facing * 70;
    p.cartY = p.y + 30;
    state.camera.x += (p.x - state.camera.x) * Math.min(1, dt * 4);
    state.camera.y += (p.y - state.camera.y) * Math.min(1, dt * 4);
    if (t < 1) return;
    var r = tr.route;
    state.travelling = null;
    state.score += Math.round(r.reward / 4);
    state.routeBonus += Math.round(r.reward / 4);
    /* The Mudcut gamble: slow crust wets the current letter. */
    var letter = SL.nextLetter(state.tasks);
    if (r.type === 'mudcut' && letter && !letter.wet &&
        (state.stamina < 18 || Math.random() < 0.35)) {
      letter.wet = true;
      SL.audio.wet();
      SL.toast(state, 'Ledger', 'The crust gave under the wheels. Letter ' +
        letter.order + ' is wet: −60 when delivered. The road is gone either way.');
    } else {
      SL.audio.bell(true);
      SL.toast(state, 'Ledger', 'Arrived at ' + tr.toName + '. +' +
        Math.round(r.reward / 4) + ' route bonus. No road back.');
    }
    SL.audio.dissolve();
  };

  /* The run log: every priced decision, kept for the trophy page and
     shown on the end overlay. Numbers come from the routes ridden. */
  SL.runSummary = function (state) {
    var letters = state.tasks.filter(function (t) { return t.kind === 'letter'; });
    return {
      score: state.score,
      lettersDry: letters.filter(function (t) { return t.done && !t.wet; }).length,
      lettersWet: letters.filter(function (t) { return t.done && t.wet; }).length,
      parcels: state.parcelsDone,
      landmarks: state.landmarksSighted,
      keepersMet: state.keepersMet,
      routesRidden: state.routesRidden,
      routesStanding: SL.liveRouteCount(),
      saltLeft: state.salt,
      staminaLeft: Math.round(state.stamina),
      minutesUsed: Math.round(state.minutes),
      minutesToFlood: Math.max(0, Math.round(SL.TIDE.totalMinutes - state.minutes))
    };
  };
  SL.runSummaryText = function (state) {
    var s = SL.runSummary(state);
    return 'score ' + s.score + ' · letters ' + s.lettersDry + ' dry' +
      (s.lettersWet ? ' + ' + s.lettersWet + ' wet' : '') +
      ' · parcels ' + s.parcels + '/30 · landmarks ' + s.landmarks + '/48' +
      ' · keepers met ' + s.keepersMet + '/24 · routes ridden ' + s.routesRidden +
      ' (' + s.routesStanding + ' of 144 still stand) · salt ' + s.saltLeft +
      ' · stamina ' + s.staminaLeft + ' left';
  };
  /* Next objective line for the HUD toast when a letter lands. */
  SL.nextObjective = function (state) {
    var letter = SL.nextLetter(state.tasks);
    if (!letter) return 'All six letters delivered. The ledger page is signed.';
    return 'Letter ' + letter.order + ' of 6: ' + letter.title + ' → ' +
      letter.to + ' at ' + letter.at + (letter.wet ? ' (wet, −60)' : ' (keep it dry)');
  };

  SL.finishRun = function (state, won) {
    if (state.over) return;
    state.over = true;
    state.won = won;
    if (won) {
      var bonus = SL.tideBonus(SL.TIDE.totalMinutes - state.minutes);
      state.score += bonus;
      state.tideBonus = bonus;
      SL.audio.win();
    } else {
      SL.audio.lose();
    }
  };
})();
