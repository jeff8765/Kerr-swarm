// Rue: how its people dress, its station ring, its Hollow and how it sounds (content/drums/rue.md §2, §6.1, §7, §8).

// §2 Dress. Mended plain cloth in grey, oat and navy, and one thing in Rue flower: a scarf, a hat band, a lining.
export const PEOPLE = {
  tops: ['#6f7378', '#6f7378', '#2f3b52', '#2f3b52', '#cbbf9f', '#cbbf9f', '#e9e2d0', '#7c988e', '#4f6b8a', '#2b2b2e', '#8b8476', '#5c6570'],
  linings: ['#d6c247', '#d6c247', '#d6c247', '#e9e2d0', '#7c988e', '#cbbf9f'],
  bottoms: ['#3a3a40', '#2f3b52', '#4a4a4e', '#2b2b2e', '#5c6570', '#4f6b8a', '#6a5e4a', '#3e3a34'],
  shoes: ['#2a2622', '#3a342e', '#24221f', '#4a3e32', '#5c6570', '#2f3b52', '#6a5a48'],
  patches: ['#d6c247', '#7c988e', '#cbbf9f', '#6f7378', '#3e574f', '#b99a92'],
  aprons: ['#eef0e8', '#e9e2d0', '#3e574f', '#cbbf9f'],
  bags: ['#6a5a48', '#4a3e32', '#8c6b4c', '#5c6570', '#3e574f'],
  hats: ['#2f3b52', '#6f7378', '#d6c247', '#cbbf9f', '#2b2b2e'],
  hairDyed: ['#d6c247', '#6e2c5a', '#7c988e', '#4f6b8a'],
  patch: 0.45, sash: 0.3, kerchief: 0.14, hat: 0.08, satchel: 0.12, dyed: 0.12, height: 1.71,
  garment: { short: 0.36, long: 0.22, skirt: 0.16, none: 0.26 },
};

// §6.1 and §8: the arrival station, under the Count. Home and the arrival station are Ring Two in every drum, so this is
// Station Ring Two; the design's Station Ring One stays a landmark (rue-count) for a later builder. Four decks open as one hall, the glide berths behind glass, galleries of
// cab doors on the back, and the Count hung every 26 m down the middle of the platform. A later builder may hand-dress it
// (the live board, the Blight Kitchen, the Quaysides' fronts): see KEYS.md.
const COUNT = {
  kind: 'board', title: 'THE COUNT',
  lines: ['RUE, YEAR NINE', 'PEOPLE 217,004,318', 'SHARES 200,000,000', 'OVER 17,004,318 · 8.5%', 'LICENCES THIS YEAR 450,000', 'PAR IN ABOUT 14 YEARS'],
  palette: ['#24221f', '#dcd5c4', '#d6c247'],
};
export const STATION = {
  plan: 'gallery', decks: 3, length: 80, width: 20,
  name: 'Station Ring Two', sub: 'Rue · deck 1 · under the Count',
  pal: { main: '#3e574f', dark: '#24221f', wall: '#dcd5c4', dado: '#8b8476', vault: '#f6f2e8', brass: '#8b8476', yellow: '#d6c247', floor: '#7a828c', border: '#24221f',
    edge: '#d6c247', wood: '#8c6b4c', col: '#5c6570', gallery: '#8c6b4c', sky: '#eef0ea', letters: '#f6f2e8', desk: '#3e574f', glowSky: '#eef0ea', glowGround: '#8b8476' },
  walls: { mat: 'plaster', tint: '#dcd5c4', dado: { h: 1.2, mat: 'tile', tint: '#8b8476' } },
  floor: { mat: 'deckplate', tint: '#7a828c', edge: '#d6c247', border: '#24221f' },
  lamp: { K: 3500, power: 1, kind: 'panel' }, glow: 0.95, plants: ['fern', 'fine'],
  sign: { text: 'Station Ring Two', sub: 'Rue · glide platforms · cabs · the slow line' },
  stop: { sub: 'the glide platform, the Count, the Visitors’ Desk' },
  board: {
    title: 'Glide departures', from: 'from Rue',
    lines: ['Sorrel · one glide · 140 seconds', 'Chervil · two glides, by Sorrel', 'Last car 01:00 · first car 05:00'],
    palette: { ground: '#24221f', ink: '#dcd5c4', dim: '#8b8476', accent: '#d6c247', here: '#7c988e', frame: '#5c6570' },
    read: ['Cream tiles on Count black, the same as the board in the middle of the platform. Visitors look up at the Count. Rue looks at this one.'],
  },
  capsule: { body: '#5c6570', band: '#d6c247', number: 'CAR 0740' },
  berths: { screen: 'glass', dest: ['TO SORREL', 'TO SORREL', 'FROM SORREL', 'TO SORREL', 'TO SORREL'] },
  desk: {
    name: 'The Visitors’ Desk', sign: 'VISITORS', signSub: 'three nights · the desk by the second pier', prompt: 'Ask at the Visitors’ Desk',
    lines: [
      'Welcome to Rue. You’re on guest-right, three nights. We’ve no spare places, so you’ll sleep in a school bed.',
      'Don’t look like that: it’s warm, the school is half-empty, and the children will be thrilled. The Mill table’s free in any block. Anything else is kays.',
      'Here is your card. It’s yellow, like a draw card, with GUEST across it, so nobody in the Mill hall asks if you’re in the draw.',
      'Tallymead, in Fallowgate. Ring Two, deck 16. Cab from gallery two. The school keeper’s expecting you.',
      'The Count? It’s on every pier. You’ll stop seeing it by tomorrow. Everyone does.',
    ],
  },
  counter: {
    name: 'The Ring Counter', sign: 'RING COUNTER', signSub: 'broth and a rice ball · free', prompt: 'Ask at the Ring Counter',
    lines: [
      'Broth and a rice ball. Drink it on the platform.',
      'Mill broth, thin and very hot, with a crackle of puffed starch on top. It goes cold fast in this air, and the rice ball doesn’t, so eat that second.',
    ],
  },
  notices: [
    { kind: 'notice', title: 'The fitting', lines: ['Fourteen-year-olds and families', 'to the Deck 40 clinic', 'in the birthday week. Cake after.'] },
    { kind: 'chalk', text: 'Yes, we know.' },
    { kind: 'notice', title: 'Visitors', lines: ['Three nights on guest-right.', 'The desk by the second pier.', 'A school bed, the Mill table, a card.'] },
    { kind: 'notice', title: 'Board hands', lines: ['TILE 7 ON BOARD 214 STICKS.', 'REPORTED. DO NOT TAP IT.'] },
    { kind: 'notice', title: 'The Count', lines: ['A death about every 19 seconds.', 'A licensed birth about every 70.', 'The board keeps both.'] },
    { kind: 'notice', title: 'Glide to Chervil', lines: ['Ring Two, 06:40. Kitchen work at 6.', 'Six to a cab. One seat left.'] },
  ],
  signs: [
    { spec: COUNT, x: -26, y: 6.2, z: 8.6, face: 'z', w: 4.4, h: 2.9, glow: 0.6, double: true },
    { spec: COUNT, x: 0, y: 6.2, z: 8.6, face: 'z', w: 4.4, h: 2.9, glow: 0.6, double: true },
    { spec: COUNT, x: 26, y: 6.2, z: 8.6, face: 'z', w: 4.4, h: 2.9, glow: 0.6, double: true },
  ],
};

// §7 The Hollow: "lawns kept carefully, a small lake, and an orchard that the schools tend". A careful, ordinary park,
// worn by more feet than it was laid for. The design's θ (degrees round from the Ring paths' seam) is x = θ × 26.18 here;
// its x along the axis is z here. Plain ramp, no colour: Rue paints no dawns until par.
const C = 9424, TH = C / 360;
const PITCH_THETA = [50, 95, 140, 220, 265, 310, 340, 20];
export const HOLLOW = {
  seed: 9, relief: 0.55, base: 'lawn',
  kinds: {
    // mown in stripes 20 m wide along the axis, alternate stripes cut the other way: a fine green comb from the far bank
    lawn: { tints: [[255, 255, 255], [214, 232, 200]], strips: { w: 20, along: 'z' }, tree: 0.01, clump: [0.78, 0.18], trees: [['park', 1]] },
    orchard: { tint: [200, 226, 190], trees: [['apple', 1]], rows: true },
    meadow: { tint: [244, 236, 186], tree: 0.006, trees: [['park', 1]] },
    garden: { tints: [[220, 238, 200], [196, 204, 160], [232, 226, 192], [180, 196, 150]], strips: { patch: 10 }, tree: 0.02, trees: [['shrub', 1]] },
    wood: { tree: [0.72, 0.2], trees: [['park', 0.45], ['birch', 0.3], ['yew', 0.25]], size: [0.85, 0.5] },
  },
  ends: [{ kind: 'garden', depth: 100, wobble: 0, at: 'front' }, { kind: 'paved', depth: 50, wobble: 0, at: 'back' }, { kind: 'wood', depth: 450, wobble: 40, at: 'back' }],
  patchwork: null,
  areas: [
    { kind: 'orchard', x: [0, 400], z: [100, 1300] },                              // the Schools' Orchard
    { kind: 'meadow', ellipse: [C / 2, 1875, 660, 210], wobble: 10 },              // a ring left long round the lake
  ],
  water: [{ kind: 'lake', name: 'the lake', x: C / 2, z: 1875, rx: 600, rz: 150, wobble: 0.08, edge: 'stone',
    islands: [{ x: C / 2 + 470 - C, z: 1875, rx: 34, rz: 24 }] }],
  greens: PITCH_THETA.map((t) => ({ x: (t > 180 ? t - 360 : t) * TH, z: 2450, rx: 30, rz: 45, shape: 'rect', kind: 'green', flatten: 1, margin: 0.2, name: 'the spinball pitches' })),
  wall: null,
  paths: { step: [C / 12, 417], wander: 0, skip: 0, width: 4, tex: 'gravel', tint: [214, 208, 192], lamps: 1, axis: true, round: true, x0: 0, z0: 417 },
  light: { kNoon: 5600, kLow: 3900 },
  zone: { name: 'The Hollow', sub: 'Rue · the lawns, the lake and the Schools’ Orchard', place: 'hollow' },
  reserve: [{ x: 7 * TH, z: 834, r: 45, name: 'the pickers’ hall' }],
  pavilion: { tints: ['#7c988e', '#3e574f', '#8b8476', '#b99a92'], stone: '#dcd5c4', roof: '#f6f2e8' },
};

// §2 Sound: a Rue street sounds of chalk, slates written and wiped, a block board's tiles clacking over, lids and cups.
// Voices bright in heliox, bare arcades that ring. Waltzes, never marches. Regions lay their own over this (regions.js).
export const SOUND = {
  crowd: 1.1, kids: 0.45, bright: 0.15,
  voice: { talk: 0.9, pitch: 1.03, range: 1.1 },
  add: [{ kind: 'chalk', level: 0.45 }, { kind: 'sfx', names: ['shutter'], every: 45, near: 8, far: 30, gain: 0.5 }],
  beds: {
    station: { add: [{ kind: 'music', cue: 'busker', level: 0.55, duty: 0.8, hours: [16, 23] }, { kind: 'sfx', names: ['shutter'], every: 19, near: 10, far: 40, gain: 0.6 }] },
    'hollow-day': { kids: 0.4, add: [{ kind: 'sfx', names: ['brush'], perSecond: 0.12, near: 8, far: 40 }] },
    'hollow-night': { talk: 0.7 },
  },
  music: { tonic: 'C', mode: 'ionian', tempo: [0.9, 1.0], mix: { drum: 0.35, flute: 1.2, bell: 0.8 }, timbre: { flute: 'soft' } },
};
