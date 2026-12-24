/* THE SALT LEDGER — the 36 tasks.
   Six sealed letters, delivered in order, each to a named keeper.
   Thirty parcels ride along for points. A dry letter pays 150, a wet
   letter pays 90 (the -60 the flats take for a slow Mudcut), a parcel
   pays 40, a sighted landmark pays 35. Every number on every frame is
   built from these prices. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};
  SL.PRICES = { letterDry: 150, letterWet: 90, wetPenalty: 60, parcel: 40, landmark: 35 };

  /* The six sealed letters, in delivery order. */
  var LETTERS = [
    { to: 'Sister Anselma', at: 'Saltgate Arch', title: 'The Toll Waiver',
      body: 'A waiver for one honest rider, sealed in yellow wax.',
      thanks: 'Anselma stamps it twice. "Then the gate owes you, Mara."' },
    { to: 'Keeper Ysolde', at: 'Bell Causeway', title: 'The Low Note Warning',
      body: 'The causeway sang low at dawn. Ysolde must hear it first.',
      thanks: 'Ysolde listens to the road, then nods. "You heard it too."' },
    { to: 'Boatman Ruel', at: 'Reed Boat Jetty', title: 'The Channel Chart',
      body: 'Last night\'s rain moved the channel. The chart is new.',
      thanks: 'Ruel poles a test circle. "Dry letters, dry pride."' },
    { to: 'Market Mother Ivo', at: 'Gullmarket Stalls', title: 'The Market Licence',
      body: 'Without this seal the market cannot open at low tide.',
      thanks: 'Ivo rings the market bell herself. "Now we can trade."' },
    { to: 'Widow Sabel', at: 'Widow\'s Cottage', title: 'The Letter From the Fleet',
      body: 'Her husband\'s hand, three years after the storm.',
      thanks: 'Sabel holds it dry-eyed. "The road dissolved. You did not."' },
    { to: 'Mere Keeper Ilya', at: 'Mere Keeper House', title: 'The Last Ledger Page',
      body: 'The final page of the salt ledger, signed by all twelve districts.',
      thanks: 'Ilya reads it aloud to the mere. The tide applauds, quietly.' }
  ];

  /* Thirty parcels: sender, keeper, thing, destination landmark. */
  var PARCELS = [
    ['Pell Brine', 'Bram Toll', 'a jar of well water', 'Toll Bell'],
    ['Bram Toll', 'Dyer Maud', 'three blank flags', 'Dyer\'s Cottage'],
    ['Dyer Maud', 'Boatman Ruel', 'turmeric dye, sealed', 'Reed Boat Jetty'],
    ['Nessa Reed', 'Kilnmaster Aldo', 'reed mats for the kiln', 'Great Kiln'],
    ['Sella Kiln', 'Market Mother Ivo', 'six red roof tiles', 'Gullmarket Stalls'],
    ['Gull-boy Tam', 'Miller Petter', 'a bag of gull feathers', 'Tidemill Wheel'],
    ['Lina Mill', 'Pan Keeper Wren', 'milled salt flour', 'Pan Keeper Hut'],
    ['Old Mirage', 'Ferryman Cole', 'a painted sign: NO RETURN', 'Cinderford Crossing'],
    ['Ash Widow Rhea', 'Chaplain Noor', 'ash for the chapel step', 'Chapel of the Ebb'],
    ['Jetty Girl Uma', 'Old Tomas Brine', 'a coil of mere rope', 'Post House'],
    ['Fen Marlow', 'Kip Ochre', 'smoked eels, wrapped', 'Pigment Pans'],
    ['Kip Ochre', 'Fen Marlow', 'ochre pigment, one sack', 'Eel Trap Rows'],
    ['Sister Anselma', 'Keeper Ysolde', 'a spare gate stamp', 'Bell Causeway'],
    ['Keeper Ysolde', 'Sister Anselma', 'a tuning fork for the bell', 'Saltgate Arch'],
    ['Boatman Ruel', 'Nessa Reed', 'a dry pair of socks', 'Reedhaven Hall'],
    ['Kilnmaster Aldo', 'Sella Kiln', 'a kiln thermometer', 'Tile Yard'],
    ['Market Mother Ivo', 'Gull-boy Tam', 'yesterday\'s fish heads', 'Gull Rock'],
    ['Miller Petter', 'Lina Mill', 'a sluice wrench', 'Mill Pond Gate'],
    ['Pan Keeper Wren', 'Old Mirage', 'a mirage-proof compass', 'Mirage Post'],
    ['Ferryman Cole', 'Ash Widow Rhea', 'black sand, one jar', 'Ash Kiln'],
    ['Chaplain Noor', 'Widow Sabel', 'a candle for the fleet', 'Widow\'s Cottage'],
    ['Mere Keeper Ilya', 'Jetty Girl Uma', 'the jetty ledger', 'Mere Jetty'],
    ['Old Tomas Brine', 'Pell Brine', 'a new well rope', 'Brinewick Well'],
    ['Pell Brine', 'Old Tomas Brine', 'the morning tide note', 'Post House'],
    ['Bram Toll', 'Sister Anselma', 'bell oil, one flask', 'Gatekeeper Hut'],
    ['Dyer Maud', 'Kip Ochre', 'a flag for the pigment pans', 'Ochre Kiln'],
    ['Nessa Reed', 'Boatman Ruel', 'soup, still warm', 'Channel Marker'],
    ['Sella Kiln', 'Kilnmaster Aldo', 'a cracked tile, for luck', 'Kilnshore Chapel'],
    ['Gull-boy Tam', 'Market Mother Ivo', 'a gull-count tally', 'Market Bell'],
    ['Lina Mill', 'Miller Petter', 'the flood timetable', 'Miller\'s House']
  ];

  SL.TASKS = [];
  LETTERS.forEach(function (l, i) {
    SL.TASKS.push({
      id: 'letter' + (i + 1), kind: 'letter', order: i + 1,
      title: l.title, to: l.to, at: l.at, body: l.body, thanks: l.thanks,
      pay: SL.PRICES.letterDry, done: false, wet: false
    });
  });
  PARCELS.forEach(function (p, i) {
    SL.TASKS.push({
      id: 'parcel' + (i + 1), kind: 'parcel', order: i + 1,
      title: 'Parcel: ' + p[2], from: p[0], to: p[1], at: p[3],
      body: p[0] + ' sends ' + p[2] + ' to ' + p[1] + '.',
      thanks: p[1] + ' signs the ledger for ' + p[2] + '.',
      pay: SL.PRICES.parcel, done: false, wet: false
    });
  });

  /* The ledger arithmetic shown on the four frames. One source of truth:
     the renderer prints these lines and the audit script re-adds them. */
  SL.LEDGER = {
    cover: {
      title: 'LEDGER SO FAR — letter 5 of 6 in the satchel',
      lines: [
        ['4 sealed letters delivered dry', '4 × 150', 600],
        ['9 landmarks sighted', '9 × 35', 315],
        ['route bonuses banked', 'causeway + boat', 65]
      ],
      total: 980
    },
    climax: {
      title: 'THE MUDCUT TAKES ITS PRICE',
      lines: [
        ['letter 5, now wet', '150 − 60', 90],
        ['keeper haul-out fee', 'paid in salt', -0],
        ['Mudcut route bonus', 'lost to the mud', 0]
      ],
      total: 90
    },
    gate: {
      title: 'LEDGER AT THE SALTGATE — letter 2 of 6',
      lines: [
        ['1 sealed letter delivered dry', '1 × 150', 150],
        ['5 landmarks sighted', '5 × 35', 175],
        ['7 parcels signed for', '7 × 40', 280],
        ['route bonuses banked', 'well road', 40]
      ],
      total: 645
    },
    trophy: {
      title: 'THE SALT LEDGER — FINAL PAGE',
      lines: [
        ['5 sealed letters delivered dry', '5 × 150', 750],
        ['1 sealed letter delivered wet', '150 − 60', 90],
        ['14 landmarks sighted', '14 × 35', 490],
        ['11 parcels signed for', '11 × 40', 440],
        ['route bonuses banked', 'priced · chosen · gone', 185],
        ['tide bonus, home early', '38 min spare', 120]
      ],
      total: 2075
    }
  };

  /* Decisions that mattered, printed on the trophy frame. Numbers match
     the cover price cards and the climax consequence. */
  SL.DECISIONS = [
    'Bellmarsh Mudcut: 9 min saved, letter wet −60 — the road dissolved anyway',
    'Reed Boat to Lowchapel: −1 salt, +135, letter stayed dry behind the reeds',
    'Saltgate toll paid in stamina: −14, kept 2 salt for the far mere',
    'Causeway home at salt 1: −2 salt would have stranded her; she walked'
  ];

  /* Letter lore: what Mara knows about each sealed letter, shown when
     it becomes the current objective. She never opens them. */
  SL.LETTER_LORE = [
    'Yellow wax, Anselma\'s seal already half-pressed into it.',
    'It hums faintly when the causeway sings. Or Mara imagines it.',
    'Ink still wet from Ruel\'s own chart table this morning.',
    'Heavy for paper: the market seal is brass, inside the fold.',
    'Three years in a fleet mailbag. It smells of tar and salt.',
    'Every district signed it. The last signature is Mara\'s to earn.'
  ];
  SL.letterLore = function (order) {
    return SL.LETTER_LORE[order - 1] || '';
  };
  /* Parcel urgency: parcels near the flood order pay the same, but the
     ledger notes which ones the tide will take first. */
  SL.parcelUrgency = function (task, minutesUsed) {
    var lm = SL.landmarkByName(task.at);
    if (!lm) return 'unknown';
    var risk = SL.districtFloodRisk ? SL.districtFloodRisk(lm.district, minutesUsed) : 'dry';
    if (risk === 'flooding') return 'the tide is taking ' + lm.name + ' — sign it now or lose it';
    if (risk === 'wet') return lm.name + ' is wetting; the parcel road may dissolve';
    return 'dry road to ' + lm.name;
  };
  SL.taskCounts = function (tasks) {
    return {
      letters: tasks.filter(function (t) { return t.kind === 'letter'; }).length,
      parcels: tasks.filter(function (t) { return t.kind === 'parcel'; }).length,
      done: tasks.filter(function (t) { return t.done; }).length,
      total: tasks.length
    };
  };

  SL.ledgerSum = function (key) {
    return SL.LEDGER[key].lines.reduce(function (n, l) { return n + l[2]; }, 0);
  };
  SL.nextLetter = function (tasks) {
    return tasks.filter(function (t) { return t.kind === 'letter' && !t.done; })[0] || null;
  };
  SL.taskAt = function (tasks, landmarkName) {
    return tasks.filter(function (t) { return !t.done && t.at === landmarkName; });
  };
})();
