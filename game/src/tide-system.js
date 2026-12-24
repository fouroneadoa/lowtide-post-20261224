/* THE SALT LEDGER — the tide, the second clock.
   Low tide at 06:10, flood covers the Post House step at 12:40.
   Mara has 390 ledger-minutes. The tide also eats routes: as the water
   rises, low mudcuts dissolve on their own, so a road saved for later
   may not be there later. Deliver all six letters before the flood. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};

  SL.TIDE = {
    startMinute: 370,          /* 06:10 */
    floodMinute: 760,          /* 12:40, Post House step under water */
    totalMinutes: 390,
    phases: [
      { until: 0.25, name: 'Low water — every road open', colour: '#1f8a80' },
      { until: 0.5, name: 'First channels filling', colour: '#2e9e8f' },
      { until: 0.72, name: 'Mudcuts dissolving on their own', colour: '#d97b2f' },
      { until: 0.9, name: 'Causeways only — choose now', colour: '#c94f36' },
      { until: 1.01, name: 'The flood takes the Post House', colour: '#7e2a1a' }
    ]
  };

  SL.tideAt = function (minutesUsed) {
    var f = Math.max(0, Math.min(1, minutesUsed / SL.TIDE.totalMinutes));
    var phase = SL.TIDE.phases.filter(function (p) { return f < p.until; })[0] ||
      SL.TIDE.phases[SL.TIDE.phases.length - 1];
    var clock = SL.TIDE.startMinute + minutesUsed;
    var hh = Math.floor(clock / 60), mm = Math.floor(clock % 60);
    return {
      fraction: f, phase: phase,
      minutesLeft: Math.max(0, SL.TIDE.totalMinutes - minutesUsed),
      clock: (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm,
      flooded: minutesUsed >= SL.TIDE.totalMinutes
    };
  };

  /* Water height in world units at a point: channels fill first. */
  SL.waterDepth = function (x, y, minutesUsed) {
    var f = minutesUsed / SL.TIDE.totalMinutes;
    var channel = 0.5 + 0.5 * Math.sin(x / 640 + Math.sin(y / 520) * 1.7);
    return Math.max(0, f * 1.35 - 0.25 - channel * 0.35);
  };

  /* As the tide passes each threshold, the lowest live mudcuts dissolve
     by themselves — the graph shrinks even while Mara stands still. */
  SL.tideEatsRoutes = function (minutesUsed, alreadyEaten) {
    var f = minutesUsed / SL.TIDE.totalMinutes;
    var shouldEat = f < 0.5 ? 0 : f < 0.72 ? 6 : f < 0.9 ? 16 : 30;
    var eaten = [];
    if (shouldEat <= alreadyEaten) return eaten;
    var mudcuts = SL.ROUTES.filter(function (r) {
      return !r.dissolved && r.type === 'mudcut' && !r.named;
    }).sort(function (a, b) { return a.km - b.km; });
    for (var i = 0; i < Math.min(shouldEat - alreadyEaten, mudcuts.length); i++) {
      mudcuts[i].dissolved = true;
      eaten.push(mudcuts[i]);
    }
    return eaten;
  };

  /* Named tide marks the keepers quote; shown on the big map legend. */
  SL.TIDE_MARKS = [
    { at: 0, name: 'Ebb slack', note: 'Every crust road stands. Price them all.' },
    { at: 60, name: 'First channel', note: 'Reed boats start poling the green water.' },
    { at: 120, name: 'Market bell', note: 'Gullmarket opens; the licence letter matters now.' },
    { at: 195, name: 'Mudcut warning', note: 'Low mudcuts begin dissolving on their own.' },
    { at: 260, name: 'Causeway hour', note: 'Only raised salt and boats are trustworthy.' },
    { at: 320, name: 'Chapel bell', note: 'Lowchapel rings for any rider still out.' },
    { at: 360, name: 'Last light road', note: 'The Postmere light is lit for the final letter.' },
    { at: 390, name: 'Flood', note: 'Water over the Post House step. The ledger closes.' }
  ];
  SL.tideMarkAt = function (minutesUsed) {
    var mark = SL.TIDE_MARKS[0];
    SL.TIDE_MARKS.forEach(function (m) { if (minutesUsed >= m.at) mark = m; });
    return mark;
  };
  SL.minutesToFloodText = function (minutesUsed) {
    var left = Math.max(0, SL.TIDE.totalMinutes - minutesUsed);
    if (left >= 120) return Math.floor(left / 60) + ' h ' + Math.floor(left % 60) + ' min to flood';
    if (left >= 30) return Math.floor(left) + ' min to flood — price the long roads now';
    if (left > 0) return Math.floor(left) + ' min to flood — causeways only';
    return 'the flood has taken the Post House';
  };
  /* Which districts flood first, for the map legend and keeper warnings. */
  SL.FLOOD_ORDER = [
    'postmere', 'lowchapel', 'cinderford', 'amberpan',
    'tidemill', 'gullmarket', 'kilnshore', 'reedhaven',
    'ochre', 'bellmarsh', 'saltgate', 'brinewick'
  ];
  SL.districtFloodRisk = function (districtId, minutesUsed) {
    var rank = SL.FLOOD_ORDER.indexOf(districtId);
    var f = minutesUsed / SL.TIDE.totalMinutes;
    var threshold = 0.45 + (rank / SL.FLOOD_ORDER.length) * 0.55;
    if (f >= threshold) return 'flooding';
    if (f >= threshold - 0.15) return 'wet';
    return 'dry';
  };

  /* Flood readout for the end overlay: which districts went under, in
     order, and how many routes the tide itself dissolved. */
  SL.floodReport = function (state) {
    var under = SL.FLOOD_ORDER.filter(function (id) {
      return SL.districtFloodRisk(id, state.minutes) === 'flooding';
    }).map(function (id) {
      return SL.DISTRICTS.filter(function (d) { return d.id === id; })[0].name;
    });
    return {
      districtsUnder: under,
      tideDissolved: state.tideEaten || 0,
      riddenDissolved: state.routesRidden || 0,
      stillStanding: SL.liveRouteCount()
    };
  };
  SL.floodReportText = function (state) {
    var r = SL.floodReport(state);
    return 'roads dissolved: ' + r.riddenDissolved + ' by Mara, ' +
      r.tideDissolved + ' by the tide, ' + r.stillStanding +
      ' of 144 still stand' +
      (r.districtsUnder.length
        ? '; under water: ' + r.districtsUnder.join(', ')
        : '; no district under water yet');
  };

  SL.tideBonus = function (minutesLeft) {
    if (minutesLeft <= 0) return 0;
    if (minutesLeft >= 60) return 160;
    if (minutesLeft >= 30) return 120;
    if (minutesLeft >= 10) return 70;
    return 30;
  };
})();
