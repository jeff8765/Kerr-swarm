import { CHART } from './looks.js';
// Ochre: how its people dress, its station ring, its Hollow and how it sounds (content/drums/ochre.md §2, §7, §8).

// §2 Dress. Mended plain cloth in oat, bone and umber, the colour in the lining (fashion lives in linings), a short pencil
// for signing. Regions lay their own over this: stained aprons in the Grounds, panel black in the Heat Yards, cobalt
// jackets in the Undercoat, green earth in the Fosterage, everything in the Painted Courts, undyed in the Limewash.
export const PEOPLE = {
  tops: ['#cdbfa0', '#cdbfa0', '#cdbfa0', '#d9d1bf', '#d9d1bf', '#3a2b20', '#3a2b20', '#9e968a', '#1c1d20', '#38448e', '#3a78b0', '#5f7a52', '#e6d48a'],
  linings: ['#d4a034', '#d4a034', '#b8362c', '#38448e', '#3a78b0', '#5f7a52', '#6c4a6a', '#e6d48a'],
  bottoms: ['#3a2b20', '#3a2b20', '#5a4e40', '#9e968a', '#555a60', '#1c1d20', '#4a4238', '#cdbfa0'],
  shoes: ['#2a1e16', '#3a2b20', '#24221f', '#4a3e32', '#555a60', '#1c1d20'],
  patches: ['#d4a034', '#b8362c', '#5f7a52', '#38448e', '#6c4a6a', '#9e968a'],
  aprons: ['#cdbfa0', '#d9d1bf', '#9e968a', '#3a2b20'],
  bags: ['#3a2b20', '#5a4e40', '#9e968a', '#38448e', '#1c1d20'],
  hats: ['#3a2b20', '#cdbfa0', '#555a60', '#b8362c', '#5f7a52'],
  hairDyed: ['#b8362c', '#d4a034', '#38448e', '#6c4a6a'],
  patch: 0.38, sash: 0.24, kerchief: 0.15, hat: 0.06, satchel: 0.2, dyed: 0.07, height: 1.71,
  garment: { short: 0.34, long: 0.26, skirt: 0.2, none: 0.2 },
};

// §8 The station. The design puts it at Station Ring Six; the Glide comes in at Ring Two in every drum, so it is Station Ring
// Two here and keeps the rest. A platform, glide trains in berths behind glass, three galleries of cab doors, a ring counter,
// a guest desk, and down the middle of the platform the drum's board: Ochre is steady, so no Ledger and no Count. Its
// board, the Back, shows the drum's heat going out and the crews who send it. Beside it the Book, slate and chalk.
const BACK = {
  kind: 'board', title: 'OCHRE · THE BACK · STATION RING TWO',
  lines: ['Heat going out 401 GW', 'Panels in service 99.7%', 'Sleds out 117 of 120 · in the shop 3', 'Hands on shift 1,071',
    'Board dose, last shift: 0.09 mSv a hand', 'Guest seats tonight: day full · back full · night 41 free', 'Signed for the dose today: 344'],
  palette: ['#3a2b20', '#e6d48a', '#d4a034'],
};
const BOOK = {
  kind: 'board', title: 'THE BOOK',
  lines: ['OLD ORANGE BEHIND THE LID · THURSDAY', 'favourite 02:41 · the crews say 02:44', 'the matchers say 02:41 and will not be moved', 'stakes 0.1 at any counter'],
  palette: ['#555a60', '#eeebe2', '#e6d48a'],
};
export const STATION = {
  plan: 'gallery', decks: 3, length: 84, width: 20,
  name: 'Station Ring Two', sub: 'Ochre · deck 1 · the Back',
  pal: { main: '#3a2b20', dark: '#2a1e16', wall: '#eeebe2', dado: '#9e968a', vault: '#eeebe2', brass: '#a06a45', yellow: '#d4a034', floor: '#555a60', border: '#3a2b20',
    edge: '#d4a034', wood: '#b9a588', col: '#3a2b20', gallery: '#3a2b20', sky: '#f4f2ec', letters: '#e6d48a', desk: '#3a2b20', glowSky: '#f6f0e4', glowGround: '#9e968a' },
  walls: { mat: 'plaster', tint: '#eeebe2', dado: { h: 1.2, mat: 'plaster', tint: '#9e968a' } },
  floor: { mat: 'slate', tint: '#555a60', edge: '#d4a034', border: '#3a2b20' },
  ceiling: { mat: 'plaster', tint: '#eeebe2' },
  // the quay lights seen from the car are a yellow-brown; inside, the hall is lit warm on lime white
  lamp: { K: 3200, power: 1.0, kind: 'globe', tint: '#c9a46a' }, glow: 1.0, plants: ['fine', 'fern'],
  sign: { text: 'Station Ring Two', sub: 'Ochre · glide platforms · cabs · the Back' },
  stop: { sub: 'the glide platform, the Back, the guest desk' },
  board: {
    title: 'Glide departures', from: 'from Ochre',
    lines: ['Madder · one glide · every four minutes', 'First glide 05:52 · last back 23:40', 'Derby night: Madder\'s crowd on the 21:12'],
    palette: { ground: '#3a2b20', ink: '#e6d48a', dim: '#9e968a', accent: '#d4a034', here: '#b8362c', frame: '#2a1e16' },
    read: ['Straw letters on umber, like the Back down the middle of the platform. Somebody has chalked on the pier under it: "Sign for the glide."'],
  },
  capsule: { body: '#3a2b20', band: '#d4a034', number: 'CAR 1040' },
  berths: { screen: 'glass', dest: ['TO MADDER', 'TO MADDER', 'ARRIVALS', 'TO MADDER', 'TO MADDER'] },
  desk: {
    name: 'The guest desk', sign: 'GUEST DESK', signSub: 'three nights with a household · signed for', prompt: 'Ask at the guest desk',
    lines: [
      'Welcome to Ochre. Three nights with a household, a seat at its table, and an hour on the Hollow floor a day.',
      'Your host has signed for you: Hester Oyelaran, Settleford, Second Kitchen. She fosters. You will be the short fosterling. She will tell you about it.',
      'You can sign for the dose and ride a shift. Day and back seats are gone till next month. The night seat is free tonight. Sign at the Signing Room by half past eight. Nobody minds if you don\'t.',
      'Here: a host card, signed. A brass Hollow token, good for an hour a day. A clinic slip for the night seat. A card map of the decks. And a pencil on a string. You\'ll sign for things here. Keep it.',
      'Straight up. Settleford, decks 16 to 21. The mill room serves at half twelve. Hester will be at the long table with too many children. That\'s her.',
    ],
  },
  counter: {
    name: 'The ring counter', sign: 'RING COUNTER', signSub: 'broth, a rice ball and the chip of the day · free', prompt: 'Ask at the ring counter',
    lines: [
      'Toasted barley broth · a rice ball · today\'s chip: Brown ochre, terrace 6.',
      'Drink it here. The barley\'s starch. Nobody\'s had real barley. It\'s a ritual grain.',
      'On the back of the chip: "Matched to: the lid of this counter\'s first urn, which is older than the counter."',
    ],
  },
  notices: [
    { kind: 'chalk', text: 'Sign for the dose.' },
    { kind: 'notice', title: 'Guests', lines: ['Three nights with a household.', 'Your host signs for you at the desk.', 'Be in by ten. It is the rule.'] },
    { kind: 'notice', title: 'The night seat', lines: ['One guest seat a sled a shift.', 'Sign at the Signing Room by 20:30,', 'the foot of the white wall.'] },
    { kind: 'notice', title: 'Hollow token', lines: ['An hour a day on the floor,', 'anywhere, the guest pans included.', 'The token is brass. Keep it.'] },
    { kind: 'notice', title: 'Derby, Wednesday', lines: ['Ochre against Madder, 19:00,', 'the league hall, Brushfall.', 'Madder home on the 21:12. Let them.'] },
    { kind: 'notice', title: 'Lids', lines: ['Lid on before the glide.', 'For a hundred and forty seconds', 'nothing in your cup weighs anything.'] },
  ],
  signs: [
    { spec: BACK, x: -24, y: 6.2, z: 8.6, face: 'z', w: 5.2, h: 3.2, glow: 0.6, double: true },
    { spec: BACK, x: 0, y: 6.2, z: 8.6, face: 'z', w: 5.2, h: 3.2, glow: 0.6, double: true },
    { spec: BACK, x: 24, y: 6.2, z: 8.6, face: 'z', w: 5.2, h: 3.2, glow: 0.6, double: true },
    { spec: BOOK, x: -12, y: 5.6, z: 8.6, face: 'z', w: 3.4, h: 2.0, glow: 0.2, double: true },
    { spec: BOOK, x: 12, y: 5.6, z: 8.6, face: 'z', w: 3.4, h: 2.0, glow: 0.2, double: true },
  ],
};

// §7 The Hollow: lawns with the grinders' works scattered over them, two lakes ringed with pigment gardens, a wood under
// each end wall. The design's s runs 0 to 9,425 m spinward from the front lift's vermilion spoke; here x = s - 4,712.5, so
// Settle Water (s 3,960) is near the middle of the floor and the spoke is at the seam (x = ±4,712). z is the design's z.
const S = (s) => s - 4712.5;

// §6.3 The chart wall: every house on the thirty terraces one swatch of a twelve-hue chart. The hue goes once round the
// wall, starting with vermilion on the lift's spoke (s 0) and going spinward, each hue 785 m round the foot, with the
// hue walks on the boundaries (s = 393 + 785k); deep at the foot and a step paler on each terrace (47.5 m up) to the
// top terrace at r 75 m. Pale pilasters between the houses (about 40 m apart) and a pale lip on each terrace, like the
// borders between chips on a card. Painted at 0.8, so the windows and lips still show close to.
const PALE = [240, 234, 220];
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, f) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',') + ')';
function paintChart(ctx, w) {
  const HUE = 9425 / 12, TER = 47.5, R = 1500;
  ctx.globalAlpha = 0.8;
  for (let k = 0; k < 12; k++) {
    const c = hex(CHART[k]), x0 = S(HUE * k - HUE / 2), x1 = S(HUE * k + HUE / 2);
    for (let t = 0; t < 30; t++) w.band(t * TER, (t + 1) * TER, mix(c, PALE, 0.72 * (t / 29) ** 1.1), [x0, x1]);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgb(232,226,212)';
  for (let t = 1; t < 30; t++) w.band(t * TER - 1.5, t * TER + 1.5, 'rgb(232,226,212)');
  // pilasters: one between each pair of houses, ~40 m apart on every terrace, wider at the hue boundaries
  for (let t = 0; t < 30; t++) {
    const r = R - (t + 0.5) * TER, dx = 40 * R / r;
    for (let x = -4712.5; x < 4712.5; x += dx) { w.frame(x); ctx.fillRect(-1.2, -(t + 1) * TER, 2.4, TER); }
  }
  for (let k = 0; k < 12; k++) { w.frame(S(HUE * k + HUE / 2)); ctx.fillRect(-4, -1425, 8, 1425); }
}
// a row of works (pans and drying floors, ~60 by 40 m) every `dx` round the floor at z
const worksRow = (z, dx, off) => ({ kind: 'works', x: [S(off) - 30, S(off) + 30], z: [z - 20, z + 20], every: [dx, 0] });
export const HOLLOW = {
  seed: 41, relief: 0.7, base: 'lawn',
  kinds: {
    lawn: { tint: [236, 244, 214], tree: 0.006, clump: [0.82, 0.12], trees: [['park', 1]] },
    // beds of flowers grown for colour, in rows along the yard walk
    garden: { tex: 'sand', tints: [[236, 190, 70], [200, 80, 60], [110, 140, 200], [244, 236, 220], [130, 160, 90]], strips: { w: 12, along: 'x', len: 40, gap: 1.2, gapTint: [150, 128, 100] }, tree: 0 },
    // a works: pans of colour on a stone floor, each its own colour, with walks between
    works: { like: 'paved', tex: 'stone', tints: [[214, 170, 70], [190, 96, 64], [120, 140, 100], [200, 132, 64], [222, 210, 190], [170, 84, 56], [214, 170, 70]],
      strips: { w: 10, along: 'x', len: 10, gap: 1.4, gapTint: [176, 168, 154] }, noPath: true, surf: 'stone' },
    // the Pans at Settle Water (§6.2): twelve rows of pans, finer, for the landmark's builder to build on
    pans: { like: 'paved', tex: 'stone', tints: [[214, 170, 70], [186, 90, 60], [96, 122, 82], [194, 122, 46], [214, 192, 76], [162, 74, 42], [58, 120, 176], [47, 138, 132]],
      strips: { w: 8, along: 'x', len: 8, gap: 1.2, gapTint: [196, 188, 172] }, noPath: true, surf: 'stone' },
    // pigment gardens in bands of yellow, blue-green, red and grey-green round both lakes
    pigment: { tex: 'sand', tints: [[240, 196, 70], [90, 170, 150], [214, 96, 70], [150, 176, 120]], strips: { w: 24, along: 'x', len: 400, gap: 0 }, tree: 0.002, trees: [['park', 1]] },
    // the Umber Wood under the chart wall: round-headed trees with brown-red leaves
    wood: { tex: 'bark', tint: [214, 196, 176], tree: [0.7, 0.25], trees: [['umber', 0.8], ['park', 0.2]], size: [0.9, 0.4], canopy: [0.09, 0.04, 0.025] },
    // the Pale Wood under the white wall: birches, the light falling grey-white off the wall behind
    pale: { like: 'wood', tex: 'bark', tint: [226, 222, 212], tree: [0.6, 0.25], trees: [['birch', 1]], canopy: [0.11, 0.12, 0.09] },
    meadow: { tint: [244, 238, 196], tree: 0.003, trees: [['birch', 1]] },
    // the Pans' drying floors with the day's trays of paste set out on them (laid 08:00 to 17:00 only)
    trays: { like: 'paved', tex: 'stone', tints: [[176, 70, 46], [200, 150, 60], [150, 60, 40], [214, 186, 120]],
      strips: { w: 3, along: 'x', len: 2, gap: 0.8, gapTint: [210, 202, 186] }, noPath: true, surf: 'stone' },
  },
  trees: { umber: { like: 'park', crown: '#8a4a2c', leaf: '#7a3e24', far: '#6e3a22', canopy: [0.1, 0.04, 0.02] } },
  ends: [
    { kind: 'paved', depth: 60, wobble: 0, at: 'front' }, { kind: 'wood', depth: 300, wobble: 50, at: 'front' }, { kind: 'garden', depth: 240, wobble: 20, at: 'front' },
    { kind: 'paved', depth: 60, wobble: 0, at: 'back' }, { kind: 'pale', depth: 300, wobble: 50, at: 'back' }, { kind: 'meadow', depth: 290, wobble: 30, at: 'back' },
  ],
  patchwork: null,
  areas: [
    { kind: 'pigment', ellipse: [S(3960), 1900, 660, 430] },                // round Settle Water
    { kind: 'pigment', ellipse: [S(760), 1260, 490, 280] },                 // round the Rinse
    { kind: 'pigment', z: [880, 960] }, { kind: 'pigment', z: [2950, 3050] },   // two bands right round
    worksRow(760, 470, 120), worksRow(1060, 470, 360), worksRow(2420, 470, 200), worksRow(2760, 470, 420), worksRow(3020, 470, 80),
    // thickest within 1,200 m of the spoke: two more rows there
    { kind: 'works', x: [S(9425 - 1200), S(9425 - 60)], z: [1460, 1500], every: [190, 0] },
    { kind: 'works', x: [S(9425 - 1200), S(9425 - 60)], z: [2160, 2200], every: [230, 0] },
    { kind: 'pans', x: [S(3760), S(4160)], z: [1350, 1600], flatten: 1 },
    { kind: 'paved', x: [S(3760), S(4160)], z: [1300, 1350], flatten: 1 },             // the drying floors
    { kind: 'trays', x: [S(3780), S(4140)], z: [1306, 1344], at: { from: 8, to: 17 } },             // the Pans' site
  ],
  water: [
    { kind: 'lake', name: 'Settle Water', x: S(3960), z: 1900, rx: 520, rz: 300, wobble: 0.12, edge: 'stone' },
    { kind: 'pond', name: 'the Rinse', x: S(760), z: 1260, rx: 360, rz: 150, wobble: 0.15, edge: 'bank' },
    // rinse channels from the works to the nearer lake
    { kind: 'canal', name: 'a rinse channel', from: [S(3960), 1100], to: [S(3960), 1600], width: 1.6, edge: 'stone' },
    { kind: 'canal', name: 'a rinse channel', from: [S(3300), 2420], to: [S(3700), 2150], width: 1.6, edge: 'stone' },
    { kind: 'canal', name: 'a rinse channel', from: [S(4700), 2760], to: [S(4300), 2170], width: 1.6, edge: 'stone' },
    { kind: 'canal', name: 'a rinse channel', from: [S(760), 760], to: [S(760), 1110], width: 1.6, edge: 'stone' },
  ],
  greens: [0, 1, 2, 3].map((k) => ({ x: S(1500 + k * 2200), z: 3245, rx: 30, rz: 45, shape: 'rect', kind: 'green', flatten: 1, margin: 0.2, name: 'the Back Lawns pitches' })),
  wall: null,
  // twelve wide walks along the axis on the chart's hue boundaries (s = 393 + 785k), five round the floor
  paths: { step: [9425 / 12, 650], wander: 0, skip: 0, width: 4, tex: 'gravel', tint: [222, 210, 186], lamps: 0.6, axis: true, round: true, x0: S(393), z0: 600, edge: { w: 0.6, tint: [180, 150, 110] } },
  light: { kNoon: 5500, kLow: 2300, tint: '#fff4e2' },
  spawn: { x: -505, z: 1560, yaw: -1.9 },   // by the pavilion at the Pans, looking over them to Settle Water
  zone: { name: 'The Hollow', sub: 'Ochre · the works, the pigment gardens and Settle Water', place: 'hollow' },
  // the chart wall at the front; at the back the white wall, thirty terraces limewashed by a drum vote of 61 to 39, bare
  // and barely lit at night (the sunline at dusk turns it brown, then grey, then nothing)
  walls: {
    front: { material: 'render', green: 0.15, windows: 0.7, lit: 0.8, paint: paintChart },
    back: { material: 'limewash', color: '#eeebe2', green: 0, windows: 0.5, lit: 0.2 },
  },
  pavilion: { tints: ['#b8362c', '#38448e', '#2f8a84', '#d4a034', '#4a7a4e', '#a24a2a'], stone: '#eeebe2', roof: '#b86a44' },
  reserve: [{ x: S(3960), z: 1475, r: 210, name: 'the Pans' }],
  features: [
    { kind: 'benches', along: [[S(3760), 1640], [S(4160), 1640]], n: 8 },
    { kind: 'lamps', along: [[S(3760), 1630], [S(4160), 1630]], n: 10 },
    { kind: 'benches', x: S(760), z: 1060, r: 14, n: 6, ground: 'paved', groundR: 12 },
    { kind: 'lamps', x: S(760), z: 1060, r: 20, n: 6 },
  ],
};

// §2 Sound: an Ochre street sounds of grinding and water. Regions lay their own over this (regions.js). The score moves into
// a plain earthy mode; the Painted Courts' bandstands, the derby's reel and the Limewash's one flute are the regions' and
// the landmarks' own.
export const SOUND = {
  crowd: 1.0, kids: 0.9, bright: 0.05,
  voice: { talk: 0.85, pitch: 1.0, range: 1.0 },
  add: [{ kind: 'sfx', names: ['pour', 'lid-up', 'lid-down'], perSecond: 0.06, near: 5, far: 24 }, { kind: 'sfx', names: ['shutter'], every: 45, near: 8, far: 30, gain: 0.4 }],
  beds: {
    station: { add: [{ kind: 'sfx', names: ['cup', 'chalk'], perSecond: 0.12, near: 8, far: 30 }, { kind: 'music', cue: 'busker', level: 0.4, duty: 0.6, hours: [16, 23] }] },
    'hollow-day': { kids: 0.6, add: [{ kind: 'sfx', names: ['pour', 'splash', 'brush'], perSecond: 0.1, near: 8, far: 40 }, { kind: 'water', water: 'stream', level: 0.3 }] },
    'hollow-dusk': { add: [{ kind: 'sfx', names: ['brush'], perSecond: 0.06, near: 8, far: 40 }] },
    'hollow-night': { talk: 0.4 },
  },
  music: { tonic: 'C', mode: 'dorian', tempo: [0.94, 1.0], mix: { pluck: 1.2, flute: 0.9, drum: 0.8, bell: 0.6, choir: 0.9 }, timbre: { flute: 'soft' } },
};
