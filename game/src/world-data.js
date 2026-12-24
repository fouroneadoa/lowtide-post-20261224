/* THE SALT LEDGER — world data.
   One morning after rain on the low-tide salt flats. Mara Venn, 17, carries
   the post across twelve districts. Every road she uses dissolves behind
   her wheels, so the ledger below is the whole map: 12 districts,
   48 named landmarks, 24 named keepers. Routes and tasks live in their
   own files and are counted from this data, never typed twice. */
(function () {
  'use strict';
  var SL = window.SL = window.SL || {};

  SL.WORLD = { w: 4800, h: 3600, km2: 17.3, name: 'The Venn Salt Flats' };
  SL.HERO = {
    name: 'Mara Venn', age: 17, job: 'post rider of the Low Tide Post',
    coat: '#b83a2e', scarf: '#e8b64c', satchel: '#6b4226'
  };

  /* District grid: 4 columns x 3 rows, each cell 1200 x 1200 world units.
     hue = the district's flag colour, ground = its salt tint. */
  SL.DISTRICTS = [
    { id: 'brinewick', name: 'Brinewick', col: 0, row: 0, hue: '#c94f36', ground: '#f2dfba',
      note: 'Home of the Post House; the tide clock starts here.' },
    { id: 'saltgate', name: 'Saltgate', col: 1, row: 0, hue: '#e8b64c', ground: '#f5e3c0',
      note: 'The toll gate every rider must price before passing.' },
    { id: 'bellmarsh', name: 'Bellmarsh', col: 2, row: 0, hue: '#1f7a72', ground: '#eed9b4',
      note: 'Bell Causeway rings when the crust is about to give.' },
    { id: 'ochre', name: 'Ochre Flats', col: 3, row: 0, hue: '#d97b2f', ground: '#f0d3a4',
      note: 'Pigment pans; the mud here stains boots for a year.' },
    { id: 'reedhaven', name: 'Reedhaven', col: 0, row: 1, hue: '#5d8a3c', ground: '#eee0bc',
      note: 'Reed boats pole the shallow channels at first light.' },
    { id: 'kilnshore', name: 'Kilnshore', col: 1, row: 1, hue: '#a03d2d', ground: '#f2dcb6',
      note: 'Brick kilns fire the red tiles of every roof on the flats.' },
    { id: 'gullmarket', name: 'Gullmarket', col: 2, row: 1, hue: '#2e6da4', ground: '#f4e4c2',
      note: 'A market that exists only while the tide is out.' },
    { id: 'tidemill', name: 'Tidemill', col: 3, row: 1, hue: '#7a4a8c', ground: '#ecd8ae',
      note: 'The mill wheel turns twice a day, once each way.' },
    { id: 'amberpan', name: 'Amber Pan', col: 0, row: 2, hue: '#c98a1b', ground: '#f6e0b0',
      note: 'The widest white pan; mirages of post houses shimmer here.' },
    { id: 'cinderford', name: 'Cinderford', col: 1, row: 2, hue: '#5a4a42', ground: '#e8d2ac',
      note: 'A black-sand ford where old causeways go to die.' },
    { id: 'lowchapel', name: 'Lowchapel', col: 2, row: 2, hue: '#8c2f4a', ground: '#f0dcba',
      note: 'The chapel bell is rung by hand when a rider is overdue.' },
    { id: 'postmere', name: 'Postmere', col: 3, row: 2, hue: '#14666b', ground: '#eedeB8',
      note: 'The far mere; the last letter always ends here.' }
  ];

  /* 48 landmarks, four per district, in district order. kind drives the
     drawing: house, bell, gate, kiln, boat, mill, chapel, market, pan,
     ford, tower, well. dx/dy are offsets inside the district cell. */
  var L = [
    ['Post House', 'house', 300, 640, 'Where Mara collects the six sealed letters.'],
    ['Brinewick Well', 'well', 760, 420, 'Sweet water under a salt crust.'],
    ['First Flag Post', 'tower', 980, 820, 'The first yellow flag of the morning run.'],
    ['Old Salt Barn', 'house', 520, 980, 'Sacks of ledger salt, weighed and stamped.'],
    ['Saltgate Arch', 'gate', 600, 600, 'Pay salt, stamina or time — never nothing.'],
    ['Toll Bell', 'bell', 880, 380, 'Rings once for every rider who pays honestly.'],
    ['Stamp Wall', 'tower', 320, 860, 'Twelve district stamps, one for every crossing.'],
    ['Gatekeeper Hut', 'house', 940, 900, 'Tea, dry socks, and the price board.'],
    ['Bell Causeway', 'bell', 620, 560, 'A raised salt road that sings under wheels.'],
    ['Marsh Chapel', 'chapel', 300, 380, 'Candles for riders the tide kept.'],
    ['Causeway End Post', 'tower', 960, 760, 'The far bell answers the near one.'],
    ['Eel Trap Rows', 'boat', 520, 1000, 'Wicker traps in the green channels.'],
    ['Ochre Kiln', 'kiln', 560, 520, 'Pigment fired to a deep rust red.'],
    ['Pigment Pans', 'pan', 920, 860, 'Squares of ochre, umber and rose.'],
    ['Dyer\'s Cottage', 'house', 300, 900, 'Flags are dyed turmeric yellow here.'],
    ['Mudcut Crossing', 'ford', 780, 340, 'Fast, soft, and gone behind you.'],
    ['Reed Boat Jetty', 'boat', 420, 700, 'Pole boats for hire, priced by the letter.'],
    ['Reedhaven Hall', 'house', 840, 420, 'Boatmen argue about the tide over soup.'],
    ['Channel Marker', 'tower', 1000, 940, 'A striped pole where the channel turns.'],
    ['Heron Rookery', 'pan', 280, 300, 'Grey herons judge every rider silently.'],
    ['Great Kiln', 'kiln', 620, 620, 'Three storeys of brick-red heat.'],
    ['Tile Yard', 'pan', 960, 380, 'Roof tiles stacked like dominoes.'],
    ['Kilnshore Chapel', 'chapel', 320, 940, 'Its bell is cracked; it rings anyway.'],
    ['Clay Pit Bridge', 'ford', 880, 980, 'Planks over pink clay water.'],
    ['Gullmarket Stalls', 'market', 600, 640, 'Salt, rope, dried fish, gossip.'],
    ['Market Bell', 'bell', 900, 360, 'Opens the market, closes the tide window.'],
    ['Gull Rock', 'tower', 300, 420, 'White with gulls, loud as a harbour.'],
    ['Fish Smokehouse', 'house', 940, 920, 'Smoke that smells of dinner and money.'],
    ['Tidemill Wheel', 'mill', 640, 600, 'Turns with the flood, rests with the ebb.'],
    ['Mill Pond Gate', 'gate', 320, 880, 'Sluice gates priced in salt like everything.'],
    ['Miller\'s House', 'house', 940, 340, 'Flour dust on a salt-white roof.'],
    ['Far Channel Light', 'tower', 980, 980, 'A lamp for the last boat home.'],
    ['Amber Pan Centre', 'pan', 620, 620, 'The whitest square kilometre on the flats.'],
    ['Mirage Post', 'tower', 300, 340, 'A signpost to a house that is not there.'],
    ['Amber Well', 'well', 920, 900, 'Water the colour of weak tea.'],
    ['Pan Keeper Hut', 'house', 360, 980, 'Shade, a bench, a ledger of crossings.'],
    ['Cinderford Crossing', 'ford', 600, 580, 'Black sand, white water, no second chance.'],
    ['Burnt Causeway', 'ford', 940, 860, 'Charred posts where the old road sank.'],
    ['Cinder Chapel', 'chapel', 300, 920, 'Soot on the bell, salt on the step.'],
    ['Ash Kiln', 'kiln', 880, 340, 'Fires once a month, smokes for a week.'],
    ['Lowchapel Bell', 'bell', 620, 520, 'Rung by hand for overdue riders.'],
    ['Chapel of the Ebb', 'chapel', 340, 860, 'Pews face the water, not the altar.'],
    ['Votive Flag Row', 'tower', 960, 760, 'A flag for every letter that arrived dry.'],
    ['Widow\'s Cottage', 'house', 900, 340, 'The fifth letter is always for her.'],
    ['Postmere Light', 'tower', 640, 560, 'The last light on the far mere.'],
    ['Mere Jetty', 'boat', 320, 900, 'Where the reed boats tie up at dusk.'],
    ['Last Post Box', 'house', 940, 880, 'Painted turmeric, emptied once a tide.'],
    ['Mere Keeper House', 'house', 960, 360, 'The sixth letter ends its journey here.']
  ];

  SL.LANDMARKS = L.map(function (row, i) {
    var d = SL.DISTRICTS[Math.floor(i / 4)];
    return {
      id: 'lm' + i, name: row[0], kind: row[1],
      district: d.id, districtName: d.name,
      x: d.col * 1200 + row[2], y: d.row * 1200 + row[3],
      note: row[4], sighted: false
    };
  });

  /* 24 keepers, two per district. The six letter keepers are marked;
     every keeper can be met in the world and speaks one true line. */
  var K = [
    ['Old Tomas Brine', 'brinewick', 'Postmaster', 'Six letters, Mara. The tide does not read.'],
    ['Pell Brine', 'brinewick', 'Well keeper', 'Drink now. The pan gives nothing back.'],
    ['Sister Anselma', 'saltgate', 'Gate keeper', 'Salt, sweat or minutes. Choose like you mean it.'],
    ['Bram Toll', 'saltgate', 'Bell ringer', 'I ring for honest payers. Mostly.'],
    ['Keeper Ysolde', 'bellmarsh', 'Causeway keeper', 'If the road sings low, get off it.'],
    ['Fen Marlow', 'bellmarsh', 'Eel fisher', 'Mudcut is fast until it is a bath.'],
    ['Dyer Maud', 'ochre', 'Flag dyer', 'Turmeric yellow. Visible in any weather.'],
    ['Kip Ochre', 'ochre', 'Pigment boy', 'Mind the pink mud. It keeps your boots.'],
    ['Boatman Ruel', 'reedhaven', 'Reed boatman', 'My boat carries letters dry. Pride is extra.'],
    ['Nessa Reed', 'reedhaven', 'Hall keeper', 'Soup first, tide tables after.'],
    ['Kilnmaster Aldo', 'kilnshore', 'Kiln master', 'Red tiles, white salt, blue water. Home.'],
    ['Sella Kiln', 'kilnshore', 'Tile stacker', 'Every roof here remembers my hands.'],
    ['Market Mother Ivo', 'gullmarket', 'Market keeper', 'Buy rope. You will thank me at Cinderford.'],
    ['Gull-boy Tam', 'gullmarket', 'Gull feeder', 'The gulls know the tide before the bell does.'],
    ['Miller Petter', 'tidemill', 'Miller', 'The wheel turns both ways. So does luck.'],
    ['Lina Mill', 'tidemill', 'Sluice keeper', 'Pay the gate in salt and keep your strength.'],
    ['Pan Keeper Wren', 'amberpan', 'Pan keeper', 'Cross the white pan early or not at all.'],
    ['Old Mirage', 'amberpan', 'Sign painter', 'That post house? Never existed. Lovely, though.'],
    ['Ferryman Cole', 'cinderford', 'Ford keeper', 'Black sand holds one crossing. One.'],
    ['Ash Widow Rhea', 'cinderford', 'Kiln widow', 'I keep the ash bell for the overdue.'],
    ['Widow Sabel', 'lowchapel', 'Letter keeper', 'You came over the dissolving road for me?'],
    ['Chaplain Noor', 'lowchapel', 'Chaplain', 'We pray facing the water. It listens.'],
    ['Mere Keeper Ilya', 'postmere', 'Mere keeper', 'The last letter. Read it to me, Mara.'],
    ['Jetty Girl Uma', 'postmere', 'Jetty keeper', 'Tie up here. The mere keeps what it catches.']
  ];

  SL.KEEPERS = K.map(function (row, i) {
    var d = SL.DISTRICTS.filter(function (x) { return x.id === row[1]; })[0];
    var home = SL.LANDMARKS.filter(function (lm) { return lm.district === row[1]; })[i % 4];
    return {
      id: 'kp' + i, name: row[0], district: row[1], districtName: d.name,
      role: row[2], line: row[3],
      x: home.x + (i % 2 === 0 ? 90 : -90), y: home.y + 70,
      hue: d.hue, met: false
    };
  });

  /* District lore for the big map and keeper small-talk: what each
     district makes, fears, and charges for. */
  SL.DISTRICT_LORE = {
    brinewick: { makes: 'sealed letters and tide tables', fears: 'a late flood bell', toll: 'none — home' },
    saltgate: { makes: 'stamps and honest prices', fears: 'riders who pay nothing', toll: 'salt, stamina or time' },
    bellmarsh: { makes: 'singing causeways', fears: 'the low note', toll: 'listen before you ride' },
    ochre: { makes: 'pigment and turmeric flags', fears: 'pink mud in the pans', toll: 'boots, usually' },
    reedhaven: { makes: 'reed boats and soup', fears: 'a moved channel', toll: 'one salt a letter' },
    kilnshore: { makes: 'red roof tiles', fears: 'a cold kiln', toll: 'a tile for luck' },
    gullmarket: { makes: 'a market from nothing, twice a day', fears: 'quiet gulls', toll: 'rope money' },
    tidemill: { makes: 'flour from flood water', fears: 'the wheel turning wrong', toll: 'salt at the sluice' },
    amberpan: { makes: 'the whitest salt', fears: 'mirages with boats', toll: 'cross early or never' },
    cinderford: { makes: 'one crossing, once', fears: 'black sand soup', toll: 'your return road' },
    lowchapel: { makes: 'prayers facing the water', fears: 'an overdue rider', toll: 'a candle' },
    postmere: { makes: 'the last page of the ledger', fears: 'an unsigned page', toll: 'read it aloud' }
  };
  SL.districtLore = function (districtId) {
    return SL.DISTRICT_LORE[districtId] || null;
  };
  /* Compass bearing between two points, for signposts and toasts. */
  SL.bearing = function (ax, ay, bx, by) {
    var names = ['east', 'south-east', 'south', 'south-west',
      'west', 'north-west', 'north', 'north-east'];
    var a = Math.atan2(by - ay, bx - ax);
    var idx = Math.round(((a * 180 / Math.PI) + 360) / 45) % 8;
    return names[idx];
  };

  SL.districtAt = function (x, y) {
    var col = Math.max(0, Math.min(3, Math.floor(x / 1200)));
    var row = Math.max(0, Math.min(2, Math.floor(y / 1200)));
    return SL.DISTRICTS[row * 4 + col];
  };
  SL.landmarkByName = function (name) {
    return SL.LANDMARKS.filter(function (lm) { return lm.name === name; })[0] || null;
  };
  SL.keeperByName = function (name) {
    return SL.KEEPERS.filter(function (k) { return k.name === name; })[0] || null;
  };
  SL.kmBetween = function (ax, ay, bx, by) {
    var dx = (bx - ax) / 1000, dy = (by - ay) / 1000;
    return Math.sqrt(dx * dx + dy * dy) * 2.4; /* 1 world unit = 2.4 m */
  };
  SL.scopeCounts = function () {
    return {
      districts: SL.DISTRICTS.length,
      landmarks: SL.LANDMARKS.length,
      keepers: SL.KEEPERS.length,
      routes: SL.ROUTES ? SL.ROUTES.length : 0,
      tasks: SL.TASKS ? SL.TASKS.length : 0,
      km2: SL.WORLD.km2
    };
  };
  SL.footerScope = function () {
    var c = SL.scopeCounts();
    return c.districts + ' districts · ' + c.landmarks + ' landmarks · ' +
      c.routes + ' priced routes · ' + c.tasks + ' tasks · ' +
      c.keepers + ' keepers · ' + c.km2 + ' km² of dissolving salt';
  };
})();
