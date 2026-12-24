// world-data.js - the named world of THE SALT LEDGER.
// 9 districts, 27 landmarks, 18 keepers, 54 routes, 12 tide bells, 6 letters.
// Every name here is drawn in the game: on signs, the minimap, the big map
// and the HUD. Coordinates are world units on a 2600 x 1700 salt flat.

export const WORLD = { w: 2600, h: 1700, horizon: 300 };

export const DISTRICTS = [
  { id: 'saltgate',     name: 'Saltgate',     x: 330,  y: 1180, roof: '#b4482f', note: 'the toll gate' },
  { id: 'brine-row',    name: 'Brine Row',    x: 760,  y: 1320, roof: '#a03d2a', note: 'salt boilers' },
  { id: 'gull-steps',   name: 'Gull Steps',   x: 1180, y: 1240, roof: '#c05a34', note: 'white stairs' },
  { id: 'mirror-flats', name: 'Mirror Flats', x: 1620, y: 1330, roof: '#9c4a30', note: 'sky in the mud' },
  { id: 'reed-market',  name: 'Reed Market',  x: 2050, y: 1200, roof: '#b85c2e', note: 'boat stalls' },
  { id: 'bell-causeway',name: 'Bell Causeway',x: 880,  y: 820,  roof: '#a8442c', note: 'the high road' },
  { id: 'widows-bend',  name: "Widow's Bend", x: 1400, y: 760,  roof: '#93402e', note: 'black flags' },
  { id: 'kiln-shore',   name: 'Kiln Shore',   x: 1960, y: 800,  roof: '#bd5a30', note: 'tile kilns' },
  { id: 'post-house',   name: 'Post House',   x: 1300, y: 430,  roof: '#8f3a26', note: 'last dry door' },
];

export const districtById = (id) => DISTRICTS.find((d) => d.id === id);

// Three named landmarks per district, 27 in all. Each pays +35 once.
const LANDMARK_NAMES = {
  'saltgate':     ['Toll Arch', 'First Salt Post', 'Ansel Gatehouse'],
  'brine-row':    ['Boiler Chimney', 'Brine Ladder', 'White Crust Well'],
  'gull-steps':   ['Gull Stair', 'Feather Shrine', 'Lookout Post'],
  'mirror-flats': ['Mirror Pool', 'Sky Stone', 'Drowned Signpost'],
  'reed-market':  ['Reed Jetty', 'Boatwright Yard', 'Turmeric Stall'],
  'bell-causeway':['Great Tide Bell', 'Causeway Arch', 'Lamp Row'],
  'widows-bend':  ['Widow Flagpole', 'Bend Chapel', 'Rope Bridge'],
  'kiln-shore':   ['Red Kiln', 'Tile Stacks', 'Ash Garden'],
  'post-house':   ['Post House Door', 'Letter Wall', 'Dawn Belfry'],
};
const LANDMARK_KINDS = ['arch', 'post', 'tower'];

export const LANDMARKS = [];
for (const d of DISTRICTS) {
  LANDMARK_NAMES[d.id].forEach((name, i) => {
    const angle = (i / 3) * Math.PI * 2 + d.x * 0.001;
    LANDMARKS.push({
      id: d.id + '-' + i,
      name,
      district: d.id,
      kind: LANDMARK_KINDS[i],
      x: Math.round(d.x + Math.cos(angle) * (150 + i * 46)),
      y: Math.round(d.y + Math.sin(angle) * (96 + i * 30)),
      pay: 35,
    });
  });
}

// Two named keepers per district, 18 in all. They stand, are labelled,
// and speak when Mara comes close.
const KEEPER_NAMES = {
  'saltgate':     [['Keeper Ansel', 'gate toll keeper'], ['Tomas Rye', 'salt weigher']],
  'brine-row':    [['Marta Brine', 'boiler widow'], ['Ivo Salt', 'crust cutter']],
  'gull-steps':   [['Sister Gull', 'stair sweeper'], ['Pell Amo', 'feather seller']],
  'mirror-flats': [['Old Mirror', 'pool reader'], ['Nia Venn', 'mud walker']],
  'reed-market':  [['Boatman Rusk', 'reed ferryman'], ['Aunt Turmeric', 'spice keeper']],
  'bell-causeway':[['Bell Keeper Odo', 'bell ringer'], ['Lena Lamp', 'lamp lighter']],
  'widows-bend':  [['Widow Sarr', 'flag keeper'], ['Brother Rope', 'bridge mender']],
  'kiln-shore':   [['Kiln Master Ada', 'tile burner'], ['Fenn Ash', 'ash gardener']],
  'post-house':   [['Postmistress Ilse', 'keeper of letters'], ['Young Bram', 'stamp boy']],
};
const KEEPER_LINES = [
  'Mind the low road, Mara.',
  'The bell counts the water.',
  'Salt on your boots again.',
  'Letter first, tea after.',
  'The flats keep what they take.',
  'Run the causeway home.',
];

export const KEEPERS = [];
for (const d of DISTRICTS) {
  KEEPER_NAMES[d.id].forEach(([name, job], i) => {
    KEEPERS.push({
      id: d.id + '-k' + i,
      name,
      job,
      district: d.id,
      x: d.x + (i === 0 ? -84 : 92),
      y: d.y + (i === 0 ? 54 : 66),
      coat: ['#7a4a8c', '#2e6f6a', '#a03d2a', '#31597f', '#6b7a2a', '#8c5a2a'][(d.x + i * 3) % 6],
      line: KEEPER_LINES[(d.x + i * 2) % KEEPER_LINES.length],
    });
  });
}
export const keeperByName = (name) => KEEPERS.find((k) => k.name === name);

// 12 tide bells. Each rings when its nearest route drowns.
export const TIDE_BELLS = DISTRICTS.map((d, i) => ({
  id: 'bell-' + i, name: d.name + ' Bell', x: d.x + 40, y: d.y - 130, district: d.id,
})).concat([
  { id: 'bell-9',  name: 'Mudcut Bell',   x: 1080, y: 1020, district: 'gull-steps' },
  { id: 'bell-10', name: 'Reedwater Bell',x: 1760, y: 1010, district: 'reed-market' },
  { id: 'bell-11', name: 'Last Bell',     x: 1300, y: 300,  district: 'post-house' },
]);

// 54 routes: 18 district roads + 27 landmark paths + 9 keeper lanes.
// kind: causeway (high, safe), mudcut (low, floods early), boat (reed water).
// drownAt is the game minute the tide takes that route (fixed schedule).
const DISTRICT_ROADS = [
  ['saltgate', 'brine-row', 'causeway', 'Saltgate Causeway'],
  ['brine-row', 'gull-steps', 'mudcut', 'Mudcut'],
  ['gull-steps', 'mirror-flats', 'mudcut', 'Mirror Mudcut'],
  ['mirror-flats', 'reed-market', 'boat', 'Reedwater Ferry'],
  ['saltgate', 'bell-causeway', 'causeway', 'Bell Causeway Road'],
  ['brine-row', 'bell-causeway', 'causeway', 'Boiler Rise'],
  ['gull-steps', 'widows-bend', 'mudcut', 'Widow Mudcut'],
  ['mirror-flats', 'widows-bend', 'causeway', 'Bend Causeway'],
  ['reed-market', 'kiln-shore', 'boat', 'Kiln Ferry'],
  ['bell-causeway', 'widows-bend', 'causeway', 'Lamp Row Road'],
  ['widows-bend', 'kiln-shore', 'causeway', 'Tile Causeway'],
  ['bell-causeway', 'post-house', 'causeway', 'Post House Rise'],
  ['widows-bend', 'post-house', 'mudcut', 'Bend Mudcut'],
  ['kiln-shore', 'post-house', 'boat', 'Ashwater Ferry'],
  ['saltgate', 'gull-steps', 'boat', 'Gullwater Ferry'],
  ['brine-row', 'mirror-flats', 'mudcut', 'Brine Mudcut'],
  ['reed-market', 'widows-bend', 'boat', 'Market Ferry'],
  ['kiln-shore', 'mirror-flats', 'mudcut', 'Kiln Mudcut'],
];

export const ROUTES = [];
DISTRICT_ROADS.forEach(([a, b, kind, name], i) => {
  ROUTES.push({
    id: 'road-' + i, name, kind, from: a, to: b,
    x1: districtById(a).x, y1: districtById(a).y,
    x2: districtById(b).x, y2: districtById(b).y,
    drownAt: name === 'Mudcut' ? 7 : kind === 'mudcut' ? 6 + (i % 6) : kind === 'boat' ? 14 + (i % 4) : 17,
  });
});
LANDMARKS.forEach((lm, i) => {
  const d = districtById(lm.district);
  ROUTES.push({
    id: 'path-' + i, name: lm.name + ' Path', kind: i % 3 === 1 ? 'mudcut' : 'causeway',
    from: lm.district, to: lm.district, x1: d.x, y1: d.y, x2: lm.x, y2: lm.y,
    drownAt: i % 3 === 1 ? 6 + (i % 7) : 16,
  });
});
DISTRICTS.forEach((d, i) => {
  ROUTES.push({
    id: 'lane-' + i, name: d.name + ' Keeper Lane', kind: 'causeway',
    from: d.id, to: d.id, x1: d.x - 84, y1: d.y + 54, x2: d.x + 92, y2: d.y + 66,
    drownAt: 18,
  });
});

// The 6 letters, in delivery order, each to a named keeper.
export const LETTERS = [
  { n: 1, to: 'Marta Brine',       district: 'brine-row',    seal: '#b4482f' },
  { n: 2, to: 'Sister Gull',       district: 'gull-steps',   seal: '#31597f' },
  { n: 3, to: 'Boatman Rusk',      district: 'reed-market',  seal: '#2e6f6a' },
  { n: 4, to: 'Bell Keeper Odo',   district: 'bell-causeway',seal: '#d99a1f' },
  { n: 5, to: 'Widow Sarr',        district: 'widows-bend',  seal: '#3d2417' },
  { n: 6, to: 'Postmistress Ilse', district: 'post-house',   seal: '#7a2a3a' },
];

export const SCOPE_LINE =
  '9 districts | 27 landmarks | 54 routes | 18 keepers | 12 tide bells | 6 letters';

export function scopeCounts() {
  return {
    districts: DISTRICTS.length, landmarks: LANDMARKS.length,
    routes: ROUTES.length, keepers: KEEPERS.length,
    bells: TIDE_BELLS.length, letters: LETTERS.length,
  };
}

// Seeded RNG (mulberry32) so every render and screenshot is reproducible.
export function seededRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
