// Tansy: how its people dress, its station ring, its Hollow and how it sounds (content/drums/tansy.md §2, §7, §8).

// §2 Dress. Mended plain cloth in oat, copy blue and cream, a slip book with a carbon sheet in the top pocket; line whites
// with the line's number in red on the collar; carbon-blue coats in the Stacks; house badges on gold cords.
export const PEOPLE = {
  tops: ['#cdbb9a', '#cdbb9a', '#cdbb9a', '#8796b8', '#8796b8', '#8796b8', '#f2ead9', '#f2ead9', '#e9ece8', '#34466e', '#3f6b3a', '#e1d2b6', '#5b6266', '#8c4a4f'],
  linings: ['#8796b8', '#8796b8', '#b5313c', '#e7b22b', '#f2ead9', '#3f6b3a'],
  bottoms: ['#3a3a40', '#34466e', '#4a4a4e', '#5b6266', '#6a5e4a', '#2f3438', '#cdbb9a', '#26304d'],
  shoes: ['#2a1d1e', '#3a342e', '#24221f', '#4a3e32', '#5b6266', '#34466e', '#6a5a48'],
  patches: ['#8796b8', '#b5313c', '#cdbb9a', '#3f6b3a', '#e7b22b', '#f2a08c'],
  aprons: ['#f2ead9', '#cdbb9a', '#b8956a', '#8796b8'],
  bags: ['#6a5a48', '#4a3e32', '#b8956a', '#34466e', '#5b6266'],
  hats: ['#34466e', '#cdbb9a', '#5b6266', '#8796b8', '#e9ece8'],
  hairDyed: ['#b5313c', '#f2a08c', '#8796b8', '#e7b22b'],
  patch: 0.4, sash: 0.28, kerchief: 0.14, hat: 0.07, satchel: 0.18, dyed: 0.08, height: 1.71,
  garment: { short: 0.34, long: 0.26, skirt: 0.18, none: 0.22 },
};

// §8 Station Ring Two, decks 1 to 4: the platform, glide berths behind glass, three galleries of cab doors, and down the
// middle of the platform, where Chervil hangs its Ledger, the Line Board. A later builder may hand-dress it (the Gate's
// sequencer bay, the live board whose LAID TODAY climbs through the morning): see KEYS.md.
const LINE_BOARD = {
  kind: 'board', title: 'TANSY · KEEP A COPY.',
  lines: ['LINES 412 · RUNNING 406 · REGROWING 6', 'RACK BAYS 96 · RUNNING 96', 'STRAINS IN THE LIBRARY 201,884 · COPIES 403,768',
    'THROUGH THE GATE TODAY · PUNNETS 931,400 · HELD 2', 'LAID TODAY 26 · ON THE LINES TODAY 1,204,000', 'GUESTS TONIGHT 404,000 · DRAW DAY IN 196 DAYS'],
  palette: ['#34466e', '#f2ead9', '#3f6b3a'],
};
export const STATION = {
  plan: 'gallery', decks: 3, length: 84, width: 20,
  name: 'Station Ring Two', sub: 'Tansy · deck 1 · the Line Board',
  pal: { main: '#34466e', dark: '#26304d', wall: '#f2ead9', dado: '#8796b8', vault: '#f2ead9', brass: '#e7b22b', yellow: '#e7b22b', floor: '#7d8588', border: '#26304d',
    edge: '#b5313c', wood: '#b8956a', col: '#5b6266', gallery: '#34466e', sky: '#f4f0ea', letters: '#f2ead9', desk: '#8c4a4f', glowSky: '#f6eee8', glowGround: '#8796b8' },
  walls: { mat: 'plaster', tint: '#f2ead9', dado: { h: 1.2, mat: 'panel', tint: '#34466e' } },
  floor: { mat: 'deckplate', tint: '#7d8588', edge: '#b5313c', border: '#26304d' },
  ceiling: { mat: 'panel', tint: '#e1d2b6' },
  // the quay lights are a pale strawberry red, seen from the glide; the hall itself is lit to read slips by
  lamp: { K: 3600, power: 1.05, kind: 'panel' }, glow: 1.0, plants: ['fern', 'broad'],
  sign: { text: 'Station Ring Two', sub: 'Tansy · glide platforms · cabs · the Gate' },
  stop: { sub: 'the glide platform, the Line Board, the Houses\' Desk' },
  board: {
    title: 'Glide departures', from: 'from Tansy',
    lines: ['Sorrel · one glide · on the turn', 'Chervil · two glides, by Sorrel', 'First glide 05:12 · last car 01:00'],
    palette: { ground: '#34466e', ink: '#f2ead9', dim: '#8796b8', accent: '#e7b22b', here: '#f2a08c', frame: '#26304d' },
    read: ['Cream on carbon blue, like the Line Board down the middle of the platform. Somebody has chalked on the pier under it: "Two copies of everything and still nobody knows where my bag went."'],
  },
  capsule: { body: '#8796b8', band: '#b5313c', number: 'CAR 0938' },
  berths: { screen: 'glass', dest: ['TO SORREL', 'TO SORREL', 'FROM SORREL', 'TO SORREL', 'TO SORREL'] },
  desk: {
    name: 'The Houses\' Desk', sign: 'THE HOUSES\' DESK', signSub: 'guests of a house · three nights', prompt: 'Ask at the Houses\' Desk',
    lines: [
      'Welcome to Tansy. Where did you sleep last? We ask everybody. Wherever it was, you\'ll eat properly tonight.',
      'You\'re on guest-right, three nights. We\'ve no spare places, so you\'re a guest of a house: a room, and supper in its hall, where somebody cooks. Breakfast at any Mill table.',
      'You\'ve an hour a day in the Hollow; the card\'s your ticket. Keep the blue copies. Everyone will ask.',
      'Here: a house token, CLOCK HOUSE, ROOM 7. Your guest card, in two copies. A slip book with a carbon sheet. And the map, with the Henhouse marked.',
      'Clock House, in Quiremore, Clock Nook. Cab from the gallery, or the stair if you like your knees. Pilar cooks. She doesn\'t like being asked about strawberries.',
      'And if you want to see an egg, the Henhouse is on deck 16 at Coopside, and it sells out by ten.',
    ],
  },
  counter: {
    name: 'The Ring Counter', sign: 'RING COUNTER', signSub: 'broth and a rice ball · free', prompt: 'Ask at the Ring Counter',
    lines: [
      'Broth and a rice ball. The leaf\'s for looking at. It\'s a strawberry\'s. You can eat it, it tastes of a leaf.',
      'Clear Mill broth with one strawberry leaf floating on it, and a sticky rice ball in a paper twist. The booth is crate pine and runner red, and the keeper writes every cup on a slip.',
    ],
  },
  notices: [
    { kind: 'notice', title: 'The Gate', lines: ['Anything alive in a bag is read:', 'a starter, a cutting, a crock.', 'Lid on. Back within the minute.'] },
    { kind: 'chalk', text: 'Keep a copy.' },
    { kind: 'notice', title: 'Guests', lines: ['Three nights on guest-right.', 'A room in a house, supper in its hall.', 'The Houses\' Desk, by the first pier.'] },
    { kind: 'notice', title: 'The Henhouse', lines: ['Deck 16, Coopside. Queue from 07:00.', 'Eggs sell out by about ten.', 'Laid today: see the board.'] },
    { kind: 'notice', title: 'The Line Board', lines: ['Green, it runs.', 'White, it is growing back', 'from the library\'s copy.'] },
    { kind: 'notice', title: 'First glide', lines: ['05:12 to Sorrel, every day.', 'If you are not on it, the 05:13', 'is the same and somehow worse.'] },
  ],
  signs: [
    { spec: LINE_BOARD, x: -24, y: 6.2, z: 8.6, face: 'z', w: 5.2, h: 3.0, glow: 0.6, double: true },
    { spec: LINE_BOARD, x: 0, y: 6.2, z: 8.6, face: 'z', w: 5.2, h: 3.0, glow: 0.6, double: true },
    { spec: LINE_BOARD, x: 24, y: 6.2, z: 8.6, face: 'z', w: 5.2, h: 3.0, glow: 0.6, double: true },
  ],
};

// §7 The Hollow: "racks of strawberries under glass at the floor's edge, an orchard, and a small lake". A working park:
// one edge of it is a crop, and the rest is kept for the turns. The design's x runs 0 to 9,425 from the Ring paths' seam;
// here x = design x - 4,712.5, so the lake (design x 4,712) is in the middle of the floor and the axis paths every 30
// degrees fall at x = 0, ±785 and so on. z is the design's z.
const GH = 9425 / 36;                      // a glasshouse every 261.8 m round the floor
export const HOLLOW = {
  seed: 23, relief: 0.6, base: 'lawn',
  kinds: {
    // mown in stripes along the axis
    lawn: { tints: [[255, 255, 255], [222, 238, 206]], strips: { w: 18, along: 'z' }, tree: 0.008, clump: [0.8, 0.14], trees: [['park', 1]] },
    orchard: { tint: [206, 232, 196], tree: 1, rows: true, trees: [['apple', 0.55], ['pear', 0.45]], size: [0.85, 0.25] },
    meadow: { tint: [250, 236, 196], tree: 0.004, trees: [['park', 1]] },
    wood: { tex: 'bark', tint: [220, 210, 190], tree: [0.7, 0.25], trees: [['park', 0.4], ['birch', 0.3], ['yew', 0.3]], size: [0.85, 0.5] },
    // the Runner Rows' glasshouses: white gutters under glass, seen from the far bank as a white ring; red lamps at night
    glass: { like: 'paved', tex: 'tile', tint: [238, 242, 238], noPath: true, glow: 150, surf: 'stone' },
  },
  trees: { pear: { like: 'apple', fruit: '#d6be3c', crown: '#c2d896' } },
  ends: [{ kind: 'paved', depth: 150, wobble: 0, at: 'front' }, { kind: 'paved', depth: 120, wobble: 0, at: 'back' }, { kind: 'wood', depth: 750, wobble: 40, at: 'back' }],
  patchwork: null,
  areas: [
    { kind: 'orchard', z: [650, 1450] },                                             // the Orchard, rows along the axis
    { kind: 'meadow', ellipse: [0, 1950, 750, 400], wobble: 8 },                     // a ring of meadow round the lake
    { kind: 'sand', ellipse: [-312, 1625, 200, 45], wobble: 10 },                     // the paddling strip
    { kind: 'glass', x: [GH / 2 - 60, GH / 2 + 60], z: [175, 575], every: [GH, 0] }, // thirty-six glasshouses
    { kind: 'path', z: [619, 631] },                                                 // Front Walk
    { kind: 'path', z: [1469, 1481] },                                               // Middle Walk
  ],
  water: [
    { kind: 'lake', name: 'the lake', x: 0, z: 1950, rx: 700, rz: 350, wobble: 0.08, edge: 'stone', islands: [{ x: -640, z: 1950, r: 20 }] },
    { kind: 'canal', name: 'the Long Water', x: 0, z0: 2300, z1: 3000, width: 6, edge: 'stone' },
  ],
  greens: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => ({ x: -4400 + k * 1178, z: 2700, rx: 30, rz: 45, shape: 'rect', kind: 'green', flatten: 1, margin: 0.2, name: 'the spinball pitches' })),
  wall: null,
  paths: { step: [9425 / 12, 850], wander: 0, skip: 0, width: 4, tex: 'gravel', tint: [226, 216, 196], lamps: 0.6, axis: true, round: true, x0: 0, z0: 625 },
  light: { kNoon: 5600, kLow: 2500, tint: '#fff6f2' },
  zone: { name: 'The Hollow', sub: 'Tansy · the Runner Rows, the orchard and the small lake', place: 'hollow' },
  pavilion: { tints: ['#34466e', '#3f6b3a', '#8c4a4f', '#b5313c'], stone: '#f2ead9', roof: '#e1d2b6' },
  features: [
    // the Grounds' bandstand round (the bandstand itself is a later builder's: KEYS.md), its benches and lamps
    { kind: 'benches', x: 392, z: 2650, r: 14, n: 8, ground: 'paved', groundR: 12 },
    { kind: 'lamps', x: 392, z: 2650, r: 20, n: 8 },
    { kind: 'benches', along: [[14, 2340], [14, 2960]], n: 10 },
    { kind: 'benches', along: [[700, 1880], [700, 2020]], n: 4 },
  ],
};

// §2 Sound: a Tansy street sounds of paper: slips torn off along a perforation, a hand press thumping in the copy room,
// pencils, two people reading the same notice aloud to each other. Lids, cups, pours. Regions lay their own over this.
export const SOUND = {
  crowd: 1.0, kids: 0.8, bright: 0.1,
  voice: { talk: 0.85, pitch: 1.02, range: 1.0 },
  add: [{ kind: 'chalk', level: 0.35 }, { kind: 'sfx', names: ['paper', 'scissors'], perSecond: 0.08, near: 5, far: 24 }, { kind: 'sfx', names: ['shutter'], every: 40, near: 8, far: 30, gain: 0.45 }],
  beds: {
    station: { add: [{ kind: 'music', cue: 'busker', level: 0.5, duty: 0.7, hours: [16, 23] }, { kind: 'sfx', names: ['paper', 'cup'], perSecond: 0.15, near: 8, far: 30 }] },
    'hollow-day': { kids: 0.5, add: [{ kind: 'sfx', names: ['brush'], perSecond: 0.12, near: 8, far: 40 }] },
    'hollow-night': { talk: 0.6, add: [{ kind: 'music', cue: 'reel', level: 0.3, duty: 0.5, days: ['Sunday'], hours: [18, 22] }] },
  },
  music: { tonic: 'A', mode: 'mixolydian', tempo: [1.0, 1.06], mix: { pluck: 1.3, flute: 1.0, drum: 0.6, choir: 0.8, bell: 0.7 }, timbre: { flute: 'soft' } },
};
