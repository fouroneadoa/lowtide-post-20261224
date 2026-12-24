/* THE SALT LEDGER — 144 priced routes, and the dissolving rule.
   The graph is generated deterministically from the landmark data:
     48 intra-district ring roads   (4 per district x 12)
     24 intra-district diagonals    (2 per district x 12)
     68 inter-district crossings    (17 neighbouring district pairs x 4)
      4 named hero routes           (the letter road itself)
   = 144 priced routes. Every route has a price in minutes and in salt
   or stamina, and a payoff. Riding a route dissolves it: it leaves the
   graph forever. No choice, no road. That is the whole game. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};

  SL.ROUTE_TYPES = {
    causeway: { name: 'Causeway', colour: '#e8b64c', dark: '#9a6b14',
      blurb: 'Raised salt. Slow, safe, paid in salt.' },
    mudcut: { name: 'Mudcut', colour: '#c94f36', dark: '#7e2a1a',
      blurb: 'Fast pink mud. Paid in stamina; slow means wet letters.' },
    boat: { name: 'Reed Boat', colour: '#1f8a80', dark: '#0f4f49',
      blurb: 'Poled through channels. Paid in salt, carries parcels.' }
  };

  function price(a, b, type, seed) {
    var km = Math.max(0.4, SL.kmBetween(a.x, a.y, b.x, b.y));
    var minutes, salt = 0, stamina = 0, reward, risk = '';
    if (type === 'causeway') {
      minutes = Math.round(6 + km * 5.2);
      salt = 1 + (seed % 2);
      reward = 90 + (seed % 5) * 10;
      risk = 'safe in any tide';
    } else if (type === 'mudcut') {
      minutes = Math.round(4 + km * 3.1);
      stamina = 8 + (seed % 4) * 4;
      reward = 110 + (seed % 5) * 10;
      risk = 'letter wet −60 if the crust gives';
    } else {
      minutes = Math.round(8 + km * 6.0);
      salt = 1;
      reward = 105 + (seed % 4) * 10;
      risk = 'carries +1 parcel free';
    }
    return { km: Math.round(km * 10) / 10, minutes: minutes,
      salt: salt, stamina: stamina, reward: reward, risk: risk };
  }

  var routes = [];
  function addRoute(a, b, type, named) {
    var seed = routes.length * 7 + a.name.length + b.name.length;
    var p = price(a, b, type, seed);
    routes.push({
      id: 'rt' + routes.length, from: a.id, to: b.id,
      fromName: a.name, toName: b.name, type: type,
      named: named || null, dissolved: false, ridden: false,
      km: p.km, minutes: p.minutes, salt: p.salt,
      stamina: p.stamina, reward: p.reward, risk: p.risk
    });
  }

  var types = ['causeway', 'mudcut', 'boat'];
  var byDistrict = {};
  SL.LANDMARKS.forEach(function (lm) {
    (byDistrict[lm.district] = byDistrict[lm.district] || []).push(lm);
  });

  /* 48 ring roads + 24 diagonals inside each district. */
  SL.DISTRICTS.forEach(function (d, di) {
    var lms = byDistrict[d.id];
    for (var i = 0; i < 4; i++) {
      addRoute(lms[i], lms[(i + 1) % 4], types[(di + i) % 3]);
    }
    addRoute(lms[0], lms[2], types[(di + 1) % 3]);
    addRoute(lms[1], lms[3], types[(di + 2) % 3]);
  });

  /* 68 crossings between neighbouring districts (17 pairs x 4). */
  SL.DISTRICTS.forEach(function (d) {
    [[1, 0], [0, 1]].forEach(function (step) {
      var nc = d.col + step[0], nr = d.row + step[1];
      if (nc > 3 || nr > 2) return;
      var other = SL.DISTRICTS[nr * 4 + nc];
      for (var i = 0; i < 4; i++) {
        addRoute(byDistrict[d.id][i], byDistrict[other.id][i],
          types[(d.col + d.row + i) % 3]);
      }
    });
  });

  /* The 4 named hero routes of the letter road. */
  addRoute(SL.landmarkByName('Post House'), SL.landmarkByName('Saltgate Arch'),
    'causeway', 'The Morning Causeway');
  addRoute(SL.landmarkByName('Saltgate Arch'), SL.landmarkByName('Bell Causeway'),
    'causeway', 'The Singing Road');
  addRoute(SL.landmarkByName('Reed Boat Jetty'), SL.landmarkByName('Widow\'s Cottage'),
    'boat', 'The Widow\'s Channel');
  addRoute(SL.landmarkByName('Widow\'s Cottage'), SL.landmarkByName('Mere Keeper House'),
    'mudcut', 'The Last Mudcut');

  SL.ROUTES = routes;

  /* The three priced choices on the cover, at the Bellmarsh fork.
     Each card wins in one named state; the state is printed on the card. */
  SL.COVER_CHOICES = [
    { key: 'A', type: 'causeway', name: 'A · CAUSEWAY', km: 2.7, minutes: 14,
      cost: '−2 salt', reward: 120, colour: '#e8b64c',
      winWhen: 'WINS when stamina is low (21 left)',
      detail: 'Raised salt to Bell Causeway. Slow, dry, certain.' },
    { key: 'B', type: 'mudcut', name: 'B · MUDCUT', km: 1.8, minutes: 9,
      cost: '−18 stamina', reward: 150, colour: '#c94f36',
      winWhen: 'WINS when you need points and dare',
      detail: '+150 dry — but the letter wets for −60 if the crust gives.' },
    { key: 'C', type: 'boat', name: 'C · REED BOAT', km: 3.1, minutes: 17,
      cost: '−1 salt', reward: 135, colour: '#1f8a80',
      winWhen: 'WINS when salt is nearly gone (3 left)',
      detail: 'Poled channel, carries the parcel free, letter dry.' }
  ];

  /* The three priced choices at the Saltgate (frame 3). */
  SL.GATE_CHOICES = [
    { key: 'A', type: 'causeway', name: 'A · PAY SALT', minutes: 4,
      cost: '−2 salt', reward: 90, colour: '#e8b64c',
      winWhen: 'WINS when salt is plentiful',
      detail: 'The gate stamp, the bell, the dry road east.' },
    { key: 'B', type: 'mudcut', name: 'B · HAUL THE GATE', minutes: 7,
      cost: '−14 stamina', reward: 130, colour: '#c94f36',
      winWhen: 'WINS when salt must be saved',
      detail: 'Crank the sluice yourself. Anselma pretends not to watch.' },
    { key: 'C', type: 'boat', name: 'C · CHANNEL TOLL', minutes: 11,
      cost: '−1 salt · −6 min', reward: 110, colour: '#1f8a80',
      winWhen: 'WINS when stamina is gone',
      detail: 'Under the arch by boat, stamp and all.' }
  ];

  SL.routesFrom = function (landmarkId) {
    return SL.ROUTES.filter(function (r) {
      return !r.dissolved && (r.from === landmarkId || r.to === landmarkId);
    });
  };
  SL.routeOtherEnd = function (route, landmarkId) {
    var id = route.from === landmarkId ? route.to : route.from;
    return SL.LANDMARKS.filter(function (lm) { return lm.id === id; })[0];
  };
  /* Riding a route removes it from the graph. There is no way back. */
  SL.dissolveRoute = function (route) {
    route.dissolved = true;
    route.ridden = true;
    return route;
  };
  SL.liveRouteCount = function () {
    return SL.ROUTES.filter(function (r) { return !r.dissolved; }).length;
  };
  /* Route advice: which of three priced choices wins in this state.
     The same logic the cover cards print, applied to live numbers. */
  SL.adviseChoice = function (state, choices) {
    var scored = choices.map(function (c, i) {
      var value = c.reward - c.minutes * 2;
      if (c.cost.indexOf('salt') >= 0) value -= state.salt <= 3 ? 46 : 12;
      if (c.cost.indexOf('stamina') >= 0) value -= state.stamina <= 25 ? 52 : 10;
      if (c.type === 'mudcut' && state.stamina < 18) value -= 60; /* wet letter */
      if (c.type === 'boat' && state.salt <= 3) value += 18;
      if (c.type === 'causeway' && state.stamina <= 25) value += 16;
      return { index: i, value: value, choice: c };
    });
    scored.sort(function (a, b) { return b.value - a.value; });
    return scored[0];
  };
  SL.adviceText = function (state, choices) {
    var best = SL.adviseChoice(state, choices);
    if (!best) return '';
    var c = best.choice;
    return 'Ledger advice: ' + c.name + ' wins here — ' + c.winWhen.toLowerCase() +
      ' (salt ' + state.salt + ', stamina ' + Math.round(state.stamina) + ').';
  };
  /* Cheapest live path cost estimate between landmarks (Dijkstra over
     the dissolving graph), for the map's "roads home" readout. */
  SL.cheapestPath = function (fromId, toId) {
    var dist = {}, prev = {}, open = {};
    SL.LANDMARKS.forEach(function (lm) { dist[lm.id] = Infinity; });
    dist[fromId] = 0;
    open[fromId] = true;
    while (Object.keys(open).length) {
      var cur = null, bestD = Infinity;
      Object.keys(open).forEach(function (id) {
        if (dist[id] < bestD) { bestD = dist[id]; cur = id; }
      });
      if (cur === null || cur === toId) break;
      delete open[cur];
      SL.routesFrom(cur).forEach(function (r) {
        var other = SL.routeOtherEnd(r, cur).id;
        var nd = dist[cur] + r.minutes;
        if (nd < dist[other]) { dist[other] = nd; prev[other] = cur; open[other] = true; }
      });
    }
    if (!isFinite(dist[toId])) return null;
    var path = [toId], at = toId;
    while (at !== fromId) { at = prev[at]; if (!at) return null; path.unshift(at); }
    return { minutes: dist[toId], hops: path.length - 1, path: path };
  };

  SL.canAfford = function (state, choice) {
    if (choice.cost.indexOf('salt') >= 0 && state.salt < 1) return false;
    if (choice.cost.indexOf('stamina') >= 0 && state.stamina < 5) return false;
    return true;
  };
  SL.applyChoiceCost = function (state, choice) {
    var m;
    if ((m = choice.cost.match(/−(\d+) salt/))) state.salt = Math.max(0, state.salt - +m[1]);
    if ((m = choice.cost.match(/−(\d+) stamina/))) state.stamina = Math.max(0, state.stamina - +m[1]);
    state.minutes += choice.minutes;
    return state;
  };
})();
