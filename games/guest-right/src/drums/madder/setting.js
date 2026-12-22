// Madder: how its people dress, its station ring, its Hollow and how it sounds (content/drums/madder.md §2, §7, §8).

// §2 Dress. Mended cloth dyed more than once: red at the seams and rose in the middle where a hundred washes have been
// at it. One person in three has something red on; everyone's whites are a little pink. Regions lay their own over this.
export const PEOPLE = {
  tops: ['#d76a74', '#9a1c18', '#7c0822', '#b8505a', '#f2ddd6', '#ebe4d6', '#8c8580', '#cdbb9a', '#5878b0', '#283a66', '#4a2a44', '#e8d2c8'],
  linings: ['#d76a74', '#d76a74', '#9a1c18', '#f2ddd6', '#cdbb9a', '#d9bd48'],
  bottoms: ['#3a3036', '#4a4044', '#283a66', '#5e5652', '#3a080e', '#6a5a50', '#4a2a44', '#8c8580'],
  shoes: ['#2a2224', '#3a2a2a', '#3a080e', '#4a3e36', '#5e5652', '#283a66'],
  patches: ['#d76a74', '#f2ddd6', '#9a1c18', '#cdbb9a', '#8c8580'],
  aprons: ['#3a080e', '#ebe4d6', '#f2ddd6', '#8c8580'],
  bags: ['#4a2a22', '#6a5a50', '#8c8580', '#cdbb9a', '#3a080e'],
  hats: ['#d76a74', '#8c8580', '#283a66', '#cdbb9a', '#9a1c18'],
  hairDyed: ['#d76a74', '#9a1c18', '#5878b0', '#d9bd48'],
  patch: 0.5, sash: 0.3, kerchief: 0.16, hat: 0.06, satchel: 0.12, dyed: 0.12, height: 1.71,
  garment: { short: 0.36, long: 0.24, skirt: 0.18, none: 0.22 },
};

// §8 The arrival station. Home and the arrival station are Ring Two in every drum, so the design's Station Ring 4 is
// Station Ring Two here, and every line that sends people to "Ring 4" for Board Day says Ring Two. Built like every
// drum's ring: the platform, glide berths behind glass, galleries of cab doors. Down the middle, the Ledger that went up a
// year ago in place of the Count, and beside it an empty frame on two brass hooks, waiting. A later builder may hand-dress
// it (the names scrolling under the figures, DAYS SINCE climbing, the rail for the lengths): see KEYS.md.
const LEDGER = {
  kind: 'board', title: 'MADDER · KEEP THE DIFFERENCE.',
  lines: ['SHARES 200,000,000', 'PEOPLE 196,412,000', 'MARGIN 3,800,000', 'PLACES 90,000,000 · HELD BY THE DRUM 1,690,000', 'BORN THIS YEAR 1,874,000 · DIED 1,662,000',
    'GUESTS TONIGHT 41,600', 'GONE WANDERING THIS YEAR 212,000 · HOME 0', 'DAYS SINCE THE COUNT CAME DOWN 363'],
  palette: ['#7c0822', '#ebe4d6', '#d9bd48'],
};
const FRAME = {
  kind: 'board', title: 'THE OLD BOARD',
  lines: ['comes home on Wednesday', '18:00', 'Bring a length.'],
  palette: ['#3a080e', '#ebe4d6', '#8e9496'],
};

// The First-Year Desk's welcome (§8). Which drum the player slept in last is asked of game.travel, never assumed.
function deskLines(gm) {
  const t = gm.travel, from = t && t.cameFrom ? t.cameFrom : null, name = from && t.nameOf ? t.nameOf(from) : null;
  const out = ['Welcome to Madder. You\'re a guest. We\'ve had guests for a year and we\'re very proud of it, so be patient with us.'];
  if (from === 'ochre') out.push('You slept in Ochre last? Then they matched something for you in ten minutes and you\'re still annoyed.');
  else if (name && from !== 'madder') out.push('You slept in ' + name + ' last? Then you\'ve been a guest before. We\'ve only been hosts for a year.');
  out.push('Three nights, a first-year flat, and the Mill table\'s free in every block. Some blocks have a cook now; if yours does, sit where you\'re put. You\'ve an hour a day on the Hollow floor: here\'s the token.');
  out.push('And this. Every guest gets a length of white. Nobody in Madder can stand white. Bring it back on Wednesday, any colour you like, and tie it on the rail under the old board with everybody else\'s.');
  out.push('Twice Dipped, in Clothes Prop, straight up from here. Decks 16 to 21. Cab from gallery two. Their hall\'s on trial, night two hundred and something, and the cook is good.');
  out.push('If you want to know what to do with the white, ask at the Dye House. Everybody will tell you. They\'ll all tell you something different.');
  return out;
}
async function deskSay(gm) {
  if (!gm.ui) return;
  gm.busy++;
  try { await gm.ui.say('The First-Year Desk', deskLines(gm)); } finally { gm.busy--; }
}

export const STATION = {
  plan: 'gallery', decks: 3, length: 84, width: 20,
  name: 'Station Ring Two', sub: 'Madder · deck 1 · the Keel · under the Ledger',
  pal: { main: '#7c0822', dark: '#3a080e', wall: '#f2ddd6', dado: '#3a080e', vault: '#f8ece8', brass: '#8e9496', yellow: '#d9bd48', floor: '#8c8580', border: '#3a080e',
    edge: '#d9bd48', wood: '#8e9496', col: '#8e9496', gallery: '#7c0822', sky: '#fbf2f0', letters: '#f2ddd6', desk: '#7c0822', glowSky: '#fff0ec', glowGround: '#a08a88' },
  walls: { mat: 'plaster', tint: '#f2ddd6', dado: { h: 1.2, mat: 'tile', tint: '#3a080e' } },
  floor: { mat: 'deckplate', tint: '#8c8580', edge: '#d9bd48', border: '#3a080e' },
  // the quay lights are rose, seen from the glide; inside, a warm white with a little rose in it
  lamp: { K: 3400, color: '#ffe6e0', power: 1, kind: 'globe' }, glow: 1, plants: ['fern', 'flower'],
  sign: { text: 'Station Ring Two', sub: 'Madder · glide platforms · cabs · the Quaysides' },
  stop: { sub: 'the glide platform, the Ledger, the First-Year Desk' },
  board: {
    title: 'Glide departures', from: 'from Madder',
    lines: ['Ochre · one glide · in at 09:41', 'Pigment Row · lot day Tuesday, the Quaysides', 'Slow line · Kelp Row · Thimble Row'],
    palette: { ground: '#3a080e', ink: '#f2ddd6', dim: '#a08a88', accent: '#d9bd48', here: '#d76a74', frame: '#7c0822' },
    read: ['Weld on crimson, the same as every rate board in the drum. At one in the morning, the board says, the whole drum goes green.'],
  },
  capsule: { body: '#7c0822', band: '#f2ddd6', number: 'CAR 0941' },
  berths: { screen: 'glass', dest: ['TO OCHRE', 'QUAYSIDES', 'FROM OCHRE', 'TO OCHRE', 'QUAYSIDES'] },
  desk: {
    name: 'The First-Year Desk', sign: 'GUESTS', signSub: 'we are new at this', prompt: 'Ask at the First-Year Desk', onUse: deskSay,
  },
  counter: {
    name: 'The Ring Counter', sign: 'RING COUNTER', signSub: 'broth and a rice ball · free', prompt: 'Ask at the Ring Counter',
    lines: [
      'Broth and a rice ball. It\'s red. Everything\'s red.',
      'The broth is red with beet and a little sour. The rice ball is wrapped in a shiso leaf from the court beds. You can eat it. It tastes like a leaf that\'s pleased with itself.',
    ],
  },
  notices: [
    { kind: 'board', title: 'Board Day', lines: ['Wednesday, 18:00, here.', 'The old board comes home', 'beside the Ledger.', 'Bring a length.'] },
    { kind: 'chalk', text: 'Cried here. Will again.' },
    { kind: 'notice', title: 'Guests', lines: ['You are very welcome.', 'You are also our first.', 'If we do something wrong,', 'tell the desk.'] },
    { kind: 'notice', title: 'The rate', lines: ['A load 0.24 by day.', '0.16 from one till five.', 'The Count came down.', 'The price board stays up.'] },
    { kind: 'notice', title: 'Lot day', lines: ['Tuesday, 08:00 to 14:00,', 'on the Quaysides.', 'Buyers from along the row.'] },
    { kind: 'board', title: 'The Settling Hall', lines: ['Along the Keel, next door.', 'Tours Sundays at ten.', 'Nothing leaves Madder coloured but cloth.'] },
  ],
  signs: [
    { spec: LEDGER, x: -7, y: 6.0, z: 8.6, face: 'z', w: 5.2, h: 3.4, glow: 0.6, double: true },
    { spec: FRAME, x: 7, y: 6.0, z: 8.6, face: 'z', w: 4.2, h: 2.6, glow: 0.2, double: true },
  ],
};

// §7 The Hollow. The design's s (metres round the floor, spinward from the home meridian, 0 to 9,425) is x here, with
// s above half the floor written as s - 9,425. A lake right round the drum; dye gardens in a patchwork two thirds of the
// way round, centred on the home meridian; drying grounds of crimson and rose between the beds and the water; woods of
// dark purple-leaved trees in the dim ends; and a common a third of the way round where nothing is dyed.
const C = 9425;
const sx = (s) => (s > C / 2 ? s - C : s);
const YARDS = [524, 1571, 2618, 6807, 7854, 8901].map(sx);
const yard = (x, z) => ({ kind: 'paved', x: [x - 40, x + 40], z: [z - 30, z + 30] });
export const HOLLOW = {
  seed: 22, relief: 0.6, base: 'lawn',
  kinds: {
    lawn: { tint: [240, 255, 225], tree: 0.012, clump: [0.75, 0.2], trees: [['park', 0.6], ['plumtree', 0.4]] },
    // beds 60 by 40 m with 4 m lanes: madder green 45 in 100, weld yellow 20, woad blue-green 15, indigo darker 10, safflower and alkanet 10
    dyebeds: { like: 'field', tex: 'grass',
      tints: [[190, 240, 160], [190, 240, 160], [200, 245, 165], [185, 235, 155], [190, 240, 160], [195, 238, 158], [190, 240, 160], [188, 236, 162], [190, 240, 160],
        [255, 228, 96], [255, 222, 90], [250, 230, 104], [255, 226, 96], [150, 225, 225], [140, 215, 220], [150, 220, 230], [100, 140, 175], [96, 136, 170], [255, 172, 88], [170, 180, 120]],
      texs: ['grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'sand', 'sand', 'sand', 'sand', 'grass', 'grass', 'grass', 'grass', 'grass', 'sand', 'grass'],
      strips: { w: 40, along: 'x', len: 60, gap: 4, gapTint: [176, 138, 120] }, tree: 0 },
    // lines of crimson, rose, weld and indigo lengths on frames, seen from afar as strips of colour
    drying: { like: 'field', tex: 'sand',
      tints: [[176, 40, 46], [230, 120, 130], [176, 40, 46], [240, 214, 96], [70, 92, 150], [230, 120, 130], [140, 30, 50]],
      strips: { w: 3, along: 'x', len: 20, gap: 4, gapTint: [200, 230, 170] }, tree: 0, surf: 'grass' },
    wood: { tex: 'soil', tint: [180, 170, 170], tree: [0.62, 0.25], trees: [['purpleleaf', 0.85], ['plumtree', 0.15]], size: [0.85, 0.5], canopy: [0.045, 0.018, 0.04] },
    fernwalk: { like: 'moss', tex: 'grass', tint: [150, 190, 130], tree: 0.07, clump: [0.7, 0.2], trees: [['purpleleaf', 1]], size: [0.7, 0.5] },
    allot: { like: 'garden', tints: [[220, 245, 190], [190, 220, 150], [240, 230, 180], [175, 205, 140]], strips: { patch: 9 }, tree: 0.01, trees: [['shrub', 1]] },
    orchard: { tint: [205, 232, 200], trees: [['plumtree', 0.5], ['peartree', 0.5]], rows: true },
    reeds: { like: 'bog', tex: 'grass', tint: [200, 175, 170], tree: 0 },
  },
  trees: {
    purpleleaf: { like: 'park', crown: '#5a3050', leaf: '#c8a0c0', bark: '#5a4a4a', far: '#4a2a44', canopy: [0.05, 0.02, 0.045] },
    plumtree: { like: 'apple', crown: '#9a7a96', leaf: '#f0d8ec', far: '#8a6a86', fruit: '#4a2a44' },
    peartree: { like: 'apple', crown: '#b8d4a0', leaf: '#ffffff', far: '#c0d8a8', fruit: '#c8c060' },
  },
  ends: [{ kind: 'wood', depth: 450, wobble: 40 }, { kind: 'fernwalk', depth: 300, wobble: 30 }],
  patchwork: null,
  areas: [
    // the dye gardens, two thirds of the way round, both lengths of the drum
    { kind: 'dyebeds', x: [-3140, 3140], z: [750, 1700] },
    { kind: 'dyebeds', x: [-3140, 3140], z: [2050, 3000] },
    // drying grounds between the beds and the water
    { kind: 'drying', x: [-3140, 3140], z: [1700, 1775] },
    { kind: 'drying', x: [-3140, 3140], z: [1975, 2050] },
    // the twelve works yards, six on each length
    ...YARDS.map((x) => yard(x, 1100)), ...YARDS.map((x) => yard(x, 2650)),
    // the settling ponds' reed beds on the works yards' meridians
    ...YARDS.map((x) => ({ kind: 'reeds', x: [x - 10, x + 10], z: [1775, 1815] })), ...YARDS.map((x) => ({ kind: 'reeds', x: [x - 10, x + 10], z: [1935, 1975] })),
    // the common: orchard, allotments, quoits greens, the kite lawn, the bathing shore
    { kind: 'orchard', x: [3600, 4400], z: [2200, 2800] },
    { kind: 'allot', x: [3300, 3900], z: [900, 1600] },
    { kind: 'green', x: [sx(5000), sx(5900)], z: [1000, 1500] },
    { kind: 'meadow', x: [4600, C / 2], z: [2300, 2900] }, { kind: 'meadow', x: [-C / 2, sx(5600)], z: [2300, 2900] },
    { kind: 'beach', x: [4200, C / 2], z: [1935, 1990] }, { kind: 'beach', x: [-C / 2, sx(5200)], z: [1935, 1990] },
  ],
  water: [
    { kind: 'canal', z: 1875, width: 120, name: 'the lake', edge: 'bank' },
    ...YARDS.map((x) => ({ kind: 'canal', from: [x, 1132], to: [x, 1778], width: 2.2, name: 'a rinse channel', edge: 'stone' })),
    ...YARDS.map((x) => ({ kind: 'canal', from: [x, 2618], to: [x, 1972], width: 2.2, name: 'a rinse channel', edge: 'stone' })),
  ],
  greens: [{ x: 40, z: 1740, rx: 40, rz: 40, shape: 'rect', kind: 'paved', name: 'the Ledger square', place: 'madder-gardens', flatten: 2, margin: 0 }],
  wall: { kind: 'paved', depth: 24 },
  // nine axial paths at s = 524 + k x 1,047, and the two ring paths at z 750 and z 3,000
  paths: { step: [C / 9, 2250], wander: 0, skip: 0, width: 4, tex: 'gravel', tint: [226, 214, 206], lamps: 0.6, axis: true, round: true, x0: 524, z0: 750 },
  features: [
    { kind: 'benches', x: 40, z: 1740, r: 26, n: 8 },
    { kind: 'lamps', x: 40, z: 1740, r: 38, n: 12, K: 2700 },
  ],
  light: { kNoon: 5600, kLow: 2300, tint: '#fff4f2' },
  zone: { name: 'The Hollow', sub: 'Madder · the dye gardens, the lake and the common', place: 'hollow' },
  pavilion: { tints: ['#d76a74', '#7c0822', '#5878b0', '#8e9496'], stone: '#f2ddd6', roof: '#ebe4d6' },
};

// §2 Sound: water and machines. Drains running in channels under grilles, a hoist's ratchet, a drip on a tray, washing
// machines through louvres, a pram's wheel that wants oil. Voices bright in heliox; bare arcades ring. At 00:59 a bell in
// every wash house, and two at 01:00. Regions lay their own over this (regions.js).
export const SOUND = {
  crowd: 1.0, water: 1.3, bright: 0.15,
  voice: { talk: 0.95, pitch: 1.04, range: 1.1 },
  add: [
    { kind: 'water', water: 'drip', level: 0.3 },
    { kind: 'water', water: 'stream', level: 0.16, lp: 1100 },
    { kind: 'sfx', names: ['clunk'], every: 40, near: 10, far: 40, gain: 0.5 },
  ],
  at: [{ hours: [0.97, 1.04], add: [{ kind: 'sfx', names: ['bell'], every: 12, near: 14, far: 50, gain: 0.55 }] }],
  beds: {
    station: { add: [{ kind: 'machine', machine: 'pump', level: 0.3, lp: 500 }, { kind: 'music', cue: 'busker', level: 0.4, duty: 0.6, hours: [16, 22] }] },
    'hollow-day': { kids: 0.35, add: [{ kind: 'sfx', names: ['sleeve-flap'], perSecond: 0.05, near: 8, far: 30 }, { kind: 'water', water: 'stream', level: 0.3 }] },
    'hollow-night': { talk: 0.6 },
    baths: { add: [{ kind: 'machine', machine: 'fan', level: 0.25 }] },
  },
  music: { tonic: 'A', mode: 'mixolydian', tempo: [0.95, 1.05], mix: { choir: 1.3, flute: 0.8, drum: 0.9, bell: 0.7 }, timbre: { flute: 'reed' } },
};
