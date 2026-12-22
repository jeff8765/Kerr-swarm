// Lovage: its station, its Hollow and its sound (content/drums/lovage.md, sections 2, 7 and 8). Data only; profile.js
// lays these into the profile. See src/drums/README.md "The station", "The Hollow" and "Sound" for every field.

// ---- Station Ring Two (section 8): white quay lights, three galleries of cab doors, the Rents Board down the middle.
const RENTS_READ = [
  'THE RENTS · LOVAGE · YESTERDAY, IN KAYS. Enamel with gilt figures that turn at six each morning.',
  'IN. Hollow plots 9,500,000 · Hollow strips 1,500,000 · High-deck flats 27,000,000 · Places, Low and Middle decks 20,350,000 · Seats, rails and tables 1,650,000 · 60,000,000.',
  'OUT. The noon, hours seven to twelve 43,200,000 · Courts and squares, lit longer 10,800,000 · The Friday dish 4,800,000 · Guest rooms 524,000 · School hours in the Hollow 176,000 · Kept for the year 500,000 · 60,000,000.',
  'EACH OF US, ON AVERAGE: paid 0.30 · had back 0.30 · BRIGHTER FOR IT. Guests tonight 262,000 · Rights sold this week 1,790 · last price 26,400.',
  'Chalked on the pier under it: "Had back 0.30 in light. Would have liked it in sleep."',
];
export const STATION = {
  plan: 'gallery', decks: 3, length: 72, width: 22,
  name: 'Station Ring Two', sub: 'Station Ring Two · deck 1 · the rim · 1 g',
  pal: { main: '#1E2A2B', wall: '#F6F2E6', dado: '#4F6B3F', brass: '#C9A24A', yellow: '#E8C35A', floor: '#D9D2C2', border: '#4F6B3F', edge: '#2F3A3D',
    wood: '#4F6B3F', col: '#efe9d8', gallery: '#2F3A3D', letters: '#C9A24A', desk: '#4F6B3F', sky: '#fffaf0', glowSky: '#fff8ec', glowGround: '#d9d2c2' },
  walls: { mat: 'paint', tint: '#F6F2E6', dado: { h: 1.25, mat: 'tile', tint: '#4F6B3F' } },
  floor: { mat: 'terrazzo', tint: '#D9D2C2', edge: '#2F3A3D', border: '#4F6B3F' },
  ceiling: { mat: 'diffuser', tint: '#FFF6E0' },
  lamp: { K: 4300, power: 1.2, kind: 'globe' }, glow: 1.25,
  plants: ['broad', 'fine'],
  sign: { text: 'Lovage · Station Ring Two', sub: 'Glide platforms · cabs · the Rents Board' },
  board: {
    title: 'The Rents · Glide departures', from: 'from Lovage',
    lines: ['Yesterday in 60,000,000 · out 60,000,000', 'Each of us paid 0.30 · had back 0.30', 'Brighter for it'],
    palette: { ground: '#15191C', ink: '#E8C35A', dim: '#a8946a', accent: '#F6F2E6', here: '#E8C35A', frame: '#C9A24A' },
    prompt: 'Read the Rents Board', read: RENTS_READ,
  },
  capsule: { body: '#F6F2E6', band: '#4F6B3F', number: 'CAR 2114', interior: true },
  berths: { screen: 'glass', pal: { main: '#1E2A2B', dark: '#15191C', brass: '#C9A24A', yellow: '#F6F2E6' } },
  desk: {
    name: 'Guest Rooms', sign: 'Guest Rooms', signSub: 'beds from the rents · a dawn plot on the drum', prompt: 'Ask at the Guest Rooms desk',
    lines: [
      'A clerk in lovage green under a brass lamp: "Welcome to Lovage. Where did you sleep last. Never mind; we light it better."',
      '"We haven\'t halls here. We have the Common in every block, and it\'s free, and on Fridays it\'s good. Your room is on the house, from the rents."',
      '"The Hollow is at auction, like everything, but here\'s a dawn plot on the drum for your third morning. Lie on it till eight. Don\'t buy spirit from anyone with a bag."',
      'Room key on a brass tag, a Common card, the dawn-plot chit, a methanol card and a paper map, with the Crock circled. "Weighpost, by the Ring Two lifts. Past the Crock."',
    ],
  },
  counter: {
    name: 'The ring counter', sign: 'Ring counter', signSub: 'sweet broth · rice balls · free', prompt: 'Take a cup at the counter',
    lines: [
      'A lidded cup of Mill broth with a spoon of sugar syrup at the bottom, and a sticky rice ball. Free; 0.30 to make.',
      'The hatch\'s slate: "Sweet. Sorrel\'s is peppery. Chervil\'s comes with a sprig. Ours is best. Drink it on the platform."',
    ],
  },
  notices: [
    { kind: 'poster', text: 'METHANOL KILLS', sub: "spirit cut with the food plant's feedstock blinds before it kills · licensed cellars only · four dead last year" },
    { kind: 'notice', text: 'Visitors from Sorrel: two bottles of gin each, duty free. We are not looking forward to it at all.' },
    { kind: 'board', title: 'At the Gate', lines: ['Anything alive in a bag is looked at', 'Starters sampled and handed back', 'Two bottles duty free, declared', '"Lovely" is not a verdict. It is manners.'] },
    { kind: 'poster', text: 'Hollow hours at auction tonight', sub: 'Ring Two hall · wedding parties may bid jointly' },
    { kind: 'notice', text: 'Guest Rooms by the Ring Two lifts. The Common is free in every block.' },
    { kind: 'poster', text: 'Brighter for it', sub: 'noon eight to eight · paid for by the rents' },
  ],
  lobby: { name: 'The Ring Two lifts', lines: ['Cabs from these berths go anywhere in Lovage. Guests: Weighpost is straight up, the Guest Rooms over its court.', 'The Crock is at the top of the lift, on Crate Steps. You will smell it before the doors open.'] },
  stop: { sub: 'the Glide, the Rents Board, the guest desk' },
};

// ---- the Hollow (section 7). Design x runs 0 to 9,425 spinward; here x wraps at about ±4,712, so x above 4,712 is
// given as x - 9,425. Formal and bright: rented strips at the front, three rows of paved squares with gilded domes, the
// lake with its rotunda in a lawn of plots, two more rows of squares and the Lamp Squares at the back. No wood at all.
const SQ = 235.625;                       // 40 squares to a row
export const HOLLOW = {
  seed: 31, relief: 0.25, base: 'lawn',
  kinds: {
    lawn: { tint: [225, 250, 205], tree: 0.003, clump: [0.85, 0.05], trees: [['lime', 1]] },
    orchard: { tint: [205, 232, 190], trees: [['apple', 0.35], ['pear', 0.25], ['lemon', 0.2], ['cherry', 0.2]] },
    meadow: { tint: [255, 236, 170], tree: 0.004, trees: [['shrub', 1]] },
    glasshouse: { like: 'field', tints: [[246, 248, 244], [232, 238, 230]], texs: ['concrete', 'concrete'], strips: { w: 16, along: 'z', len: 104, gap: 6, gapTint: [150, 176, 120] }, tree: 0, glow: 50 },
    herbs: { like: 'field', tints: [[150, 205, 110], [182, 222, 132], [124, 176, 98], [204, 232, 150]], strips: { w: 6, along: 'z', len: 640, gap: 1.2, gapTint: [150, 120, 92] }, tree: 0 },
    trial: { like: 'garden', tint: [215, 238, 190], tree: 0.03 },
    square: { like: 'paved', tex: 'terrazzo', tint: [228, 218, 198], glow: 90 },
    lampsquare: { like: 'paved', tex: 'terrazzo', tint: [226, 220, 204], glow: 220 },
    walk: { like: 'paved', tint: [222, 214, 198] },
    limes: { like: 'lawn', tree: 1, rows: true, trees: [['lime', 1]], size: [1, 0.2] },
    allee: { like: 'lawn', tree: 0.8, rows: true, trees: [['lime', 0.6], ['park', 0.4]], size: [0.95, 0.3] },
    plots: { like: 'lawn', tints: [[226, 248, 206], [212, 238, 194]], texs: ['grass', 'grass'], strips: { patch: 12 }, tree: 0 },
    garden: { tint: [220, 240, 200], tree: 0.06, trees: [['shrub', 0.6], ['lemon', 0.2], ['poplar', 0.2]] },
  },
  trees: {
    pear: { like: 'apple', fruit: '#d6be3c', crown: '#c2d896' },
    lemon: { like: 'apple', fruit: '#f0d840', crown: '#7fa868', far: '#8ab874' },
    cherry: { like: 'apple', fruit: '#a01828', crown: '#c8dca8' },
    lime: { like: 'park', crown: '#a8c878', far: '#b4d498', h: 1.2, w: 0.9 },
  },
  ends: [], patchwork: null,
  areas: [
    // the Rented Strips, z 140 to 800: 48 strips of about 196 m; a pattern of eight repeated six times round
    { kind: 'orchard', z: [140, 800] },
    { kind: 'glasshouse', x: [0, 190], z: [146, 794], every: [SQ * 6.6666667, 0] },
    { kind: 'glasshouse', x: [589, 779], z: [146, 794], every: [SQ * 6.6666667, 0] },
    { kind: 'herbs', x: [196, 386], z: [146, 794], every: [SQ * 6.6666667, 0] },
    { kind: 'herbs', x: [982, 1172], z: [146, 794], every: [SQ * 6.6666667, 0] },
    { kind: 'trial', x: [1374, 1564], z: [146, 794], every: [SQ * 6.6666667, 0] },
    { kind: 'glasshouse', x: [1824, 2176], z: [146, 794] },                       // the Glasshouse's two strips
    { kind: 'meadow', x: [-2357, -2161], z: [140, 800], wobble: 6 },              // strip 37, the Unsold Strip
    // Front Avenue, a single row of limes
    { kind: 'walk', z: [800, 850] }, { kind: 'limes', z: [821, 829] },
    // the three rows of squares, with tree avenues between the rows and clipped lawn between the squares
    { kind: 'allee', z: [1040, 1105] }, { kind: 'allee', z: [1295, 1360] },
    { kind: 'square', x: [-90, 90], z: [850, 1040], every: [SQ, 0] },
    { kind: 'square', x: [-90, 90], z: [1105, 1295], every: [SQ, 0] },
    { kind: 'square', x: [-90, 90], z: [1360, 1550], every: [SQ, 0] },
    // the Plot Lawn round the lake, its ring of gardens, the beach on the back shore
    { kind: 'plots', z: [1640, 2560] },
    { kind: 'garden', ellipse: [2240, 2080, 670, 460] },
    { kind: 'walk', z: [1550, 1640] },                                            // Middle Avenue and the plot stands
    { kind: 'beach', x: [1990, 2490], z: [2440, 2525] },
    { kind: 'walk', z: [2560, 2700] },                                            // Back Avenue
    { kind: 'allee', z: [2900, 2980] }, { kind: 'allee', z: [3180, 3250] },
    { kind: 'square', x: [-90, 90], z: [2700, 2900], every: [SQ, 0] },
    { kind: 'square', x: [-90, 90], z: [2980, 3180], every: [SQ, 0] },
    { kind: 'lampsquare', x: [-90, 90], z: [3250, 3585], every: [SQ, 0] },       // the Lamp Squares, open till one
  ],
  greens: [
    { x: -2259, z: 470, rx: 98, rz: 330, shape: 'rect', kind: 'meadow', name: 'the Unsold Strip', place: 'hollow', flatten: 0, margin: 0 },
  ],
  wall: { kind: 'walk', depth: 140 },
  paths: { step: [170, 850], wander: 0, skip: 0.06, width: 3, tex: 'stone', tint: [222, 214, 198], lamps: 0.5, axis: true, round: true, z0: 825, edge: { w: 0.4, tint: [201, 162, 74] } },
  water: [
    { kind: 'lake', name: 'the lake', x: 2240, z: 2080, rx: 610, rz: 410, wobble: 0.06, fine: 0.02, edge: 'stone', islands: [{ x: 2105, z: 2185, r: 45 }] },
  ],
  light: { kNoon: 5900, kLow: 2300 },
  zone: { name: 'The Hollow', sub: 'Lovage · noon eight to eight', place: 'hollow' },
  spawn: { x: 2210, z: 1590, yaw: Math.PI, px: 2210, pz: 1580 },
  reserve: [{ x: 2105, z: 2185, r: 70, name: 'the rotunda' }],
  pavilion: { tints: ['#E8C35A', '#C9A24A', '#4F6B3F'], stone: '#F6F2E6', roof: '#E8C35A', columns: '#F6F2E6', lantern: '#FFF6E0' },
  features: [
    { kind: 'basin', x: SQ * 9, z: 1455, r: 12 }, { kind: 'benches', x: SQ * 9, z: 1455, r: 19, n: 8 }, { kind: 'lamps', x: SQ * 9, z: 1455, r: 30, n: 8, K: 3500 },
    { kind: 'basin', x: SQ * 10, z: 1455, r: 12 }, { kind: 'benches', x: SQ * 10, z: 1455, r: 19, n: 8 }, { kind: 'lamps', x: SQ * 10, z: 1455, r: 30, n: 8, K: 3500 },
    { kind: 'benches', along: [[2120, 1620], [2300, 1620]], n: 6 },
  ],
};

// ---- the sound (section 2): shop bells, carts, chalk, a caller through a door, laughter that sounds about to happen.
// Brighter than Chervil, and in a bright mode. The regions' own beds are in regions.js.
export const SOUND = {
  crowd: 1.1, bright: 0.25,
  voice: { talk: 1, pitch: 1.03, range: 1.2 },
  music: { tonic: 'G', mode: 'lydian', tempo: [1.0, 1.08], mix: { bell: 1.2, flute: 1.1 }, wander: true },
  add: [{ kind: 'sfx', names: ['laugh'], perSecond: 0.04, near: 8, far: 30 }],
  beds: { 'hollow-day': { talk: 1.2 }, 'hollow-night': { crowd: 0.5 } },
};
