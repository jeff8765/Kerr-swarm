// Dulse's station, Hollow, people and sound (src/drums/README.md: "The station", "The Hollow", "People", "Sound").
// From content/drums/dulse.md, sections 2, 7 and 8.

// ---- The station ring (section 8). The design puts it in Station Ring One; home and the arrival are in Ring Two in
// every drum, so here it is Station Ring Two. Built like every drum's station ring: glide cars in berths behind glass,
// galleries of cab doors round the hall, a ring counter, a guest desk faced in apron blue, and the Ledger.
// The kit's gallery plan, three decks. A later builder may dress it by hand (station: { own: true } and a station.js).
export const STATION = {
  plan: 'gallery', decks: 3,
  name: 'Station Ring Two', sub: 'the glide platform, the Ledger, the guest desk and the ring counter',
  pal: { main: '#211A10', dark: '#14100A', wall: '#ECE4D2', dado: '#7A5A2C', vault: '#FFF6DF', brass: '#E7C27A', yellow: '#C99A2E',
    floor: '#B9B4A8', border: '#211A10', edge: '#E7C27A', wood: '#A98458', col: '#2A2116', gallery: '#7A5A2C', sky: '#FFF6DF',
    letters: '#211A10', desk: '#4A6D8C', glowSky: '#FFE8C0', glowGround: '#A89878' },
  walls: { mat: 'plaster', tint: '#ECE4D2', dado: { h: 1.1, mat: 'tile', tint: '#7A5A2C' } },
  floor: { mat: 'terrazzo', tint: '#B9B4A8', edge: '#E7C27A', border: '#211A10' },
  lamp: { K: 3000, color: '#FFE2A8', power: 1.0, kind: 'globe' },
  glow: 1.0,
  plants: ['fine', 'fern'],
  sign: { text: 'Dulse · Station Ring Two', sub: 'Glide platforms · the Ledger · cabs to the walls' },
  notices: [
    { kind: 'board', title: 'DULSE · THE LEDGER · STATION RING TWO', lines: ['SHARES 200,000,000', 'PEOPLE 192,803,440', 'MARGIN 7,196,560',
      'PLACES 90,000,000 · HELD BY THE DRUM 3,243,000', 'BORN SINCE BOOKING DAY 1,288,800 · DIED SINCE BOOKING DAY 1,285,360',
      'GUESTS TONIGHT 214,600 · OF THEM COOKING 9,112'] },
    { kind: 'board', title: 'The names', lines: ['Seraphine Kallio, born this morning, carries the share of Seraphine Kallio, 117',
      'Kwabena Iwu, now householder, in the place of Ngozi Iwu, 111'] },
    { kind: 'board', title: 'Chervil, Herb Row · 36.9 light-seconds', lines: ['The far side.', 'If you are from it, welcome.', 'If you are going to it, take a lid.'] },
    { kind: 'notice', text: 'One noodle.' },
    { kind: 'board', title: 'Platform', lines: ['Behind the gold line', 'Doors close on the bell', 'Lid on your cup in the car'] },
    { kind: 'notice', text: 'Breakfast is at six.' },
  ],
  board: {
    title: 'Glide departures', from: 'from Dulse', lines: ['Kelp Row, both ways', 'A car every few seconds', 'Lid on in the car'],
    palette: { ground: '#211A10', ink: '#F4E8C8', dim: '#7A5A2C', accent: '#E7C27A', here: '#C99A2E', frame: '#7A5A2C' },
    read: ['The departures board, strand on kettle. Every drum along the rows, and the next car to each on the turn. Outside, the quay lights are broth gold.'],
  },
  capsule: { body: '#211A10', band: '#E7C27A', number: 'CAR 3690' },
  berths: { screen: 'glass', pal: { main: '#211A10', dark: '#14100A', brass: '#E7C27A', yellow: '#C99A2E' } },
  desk: {
    name: 'The guest desk', sign: 'GUEST-RIGHT · THREE NIGHTS', signSub: 'or as long as you cook', body: '#4A6D8C', top: '#E7C27A',
    lines: [
      '"Welcome to Dulse. Three nights in a Margin flat, a seat at any hall, a day on the Hollow floor. And a breakfast chit for the Third, front wall: breakfast is at six."',
      '"If you cook, you can stay as long as you cook; this card says so." A cook\'s card in apron blue, blank, with nine boxes for stamps.',
      '"Everybody asks why one noodle. Ask them up there. You\'ll get a different answer from every cook and none from Abelone."',
      '"Kays. We say keys. You\'ll pick it up."',
      '"Straight up. Slokehythe, decks 16 to 21. It\'s a window court. Your window\'s on the court. Wave or don\'t; they\'ll wave anyway."',
    ],
  },
  counter: {
    name: 'The ring counter', sign: 'RING COUNTER', signSub: 'Kelp broth from the Stacks · one noodle · a rice ball',
    lines: [
      'The hatch is chalked: "Kelp broth from the Stacks · one noodle, from somebody\'s apprentice · a rice ball." A free cup, deep and salty, with a single noodle coiled in it, and a sticky rice ball.',
      '"Drink it here. Lid on, it\'s cold in four minutes in this air."',
      '"Don\'t bite it. Find the end."',
    ],
  },
  lobby: { name: 'The cab lobby', lines: ['Cabs to any block of Dulse, and to the wall lifts. Lid on your cup; the cab leans on the bends.'] },
  stop: { sub: 'the glide platform · the Ledger · the guest desk' },
};

// ---- The Hollow (section 7). x is metres round the floor (0 on the lake's line, spinward positive, wrapping at about
// 4712), z along the axis from the front wall. A floor of lawns with the halls' long picnic tables either side of a
// straight lake nearly wall to wall; herb beds under lamps at the foot of both walls; lamp lawns at the two ends where
// the sunline does not reach; thirty groves of fruit trees on the far lawns.
const groves = [];
{
  let seed = 185;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let k = 0; k < 30; k++) {
    const side = k % 2 ? 1 : -1, x = side * (1850 + rnd() * 2700), z = 560 + rnd() * 2630, r = 20 + rnd() * 25;
    groves.push({ kind: 'orchard', disc: [Math.round(x), Math.round(z), Math.round(r)], wobble: 6 });
  }
}
const dells = [-2600, -800, 800, 2600].flatMap((x) => [{ kind: 'dell', disc: [x, 455, 40], wobble: 10, flatten: 0.2 }, { kind: 'dell', disc: [x, 3295, 40], wobble: 10, flatten: 0.2 }]);
const steeps = [-3500, -1200, 1200, 3500].map((x) => ({ kind: 'pool', name: 'the Steeps', rect: [x - 20, 192, x + 20, 207], corner: 2, edge: 'stone' }));

export const HOLLOW = {
  seed: 185, relief: 0.5, base: 'lawn',
  kinds: {
    lawn: { tint: [240, 252, 220], tree: 0.006, clump: [0.8, 0.15], trees: [['park', 1]] },
    // the Lamp Ends: lawns mown short under pole lamps, z 12 to 450 and 3,300 to 3,738
    lamplawn: { like: 'lawn', tint: [214, 236, 196], tree: 0.003 },
    // the Long Tables: rows of tables 60 m long along the axis, twelve metres apart, on the lit lawns either side of the lake
    tables: { like: 'lawn', tex: 'grass', tints: [[238, 252, 220], [246, 255, 228]], texs: ['grass', 'grass'],
      strips: { w: 12, along: 'z', len: 2600, gap: 2.4, gapTint: [226, 210, 172] }, tree: 0 },
    orchard: { tint: [214, 236, 196], trees: [['pear', 0.4], ['plum', 0.35], ['fig', 0.25]], rows: true, tree: 0.9 },
    // the gravel shores of the Long Lake
    shore: { like: 'path', tint: [222, 214, 198] },
    // the Wall Beds: herbs in rows round the foot of each wall, under their own lamps
    beds: { like: 'field', tex: 'soil', tints: [[150, 200, 110], [110, 170, 90], [170, 210, 120], [130, 190, 100], [190, 220, 150]],
      texs: ['grass', 'grass', 'grass', 'grass', 'grass'], strips: { w: 2, along: 'x', len: 40, gap: 0.5, gapTint: [100, 80, 62] }, tree: 0, noPath: true, glow: 160 },
    dell: { like: 'garden', tint: [190, 220, 170], tree: 0.08, trees: [['shrub', 1]] },
  },
  trees: {
    pear: { like: 'apple', fruit: '#d6be3c', crown: '#b8d494' },
    plum: { like: 'apple', fruit: '#6a2a4a', crown: '#a8c488' },
    fig: { like: 'park', fruit: null, crown: '#8fb070', h: 0.7, w: 1.1 },
  },
  ends: [{ kind: 'path', depth: 15, wobble: 0 }, { kind: 'lamplawn', depth: 450, wobble: 25 }],
  patchwork: null,
  areas: [
    { kind: 'tables', x: [60, 1500], z: [600, 3150] },
    { kind: 'tables', x: [-1500, -60], z: [600, 3150] },
    { kind: 'shore', x: [-46, 46], z: [36, 3714] },
    { kind: 'sand', x: [-46, 46], z: [12, 46] },
    { kind: 'sand', x: [-46, 46], z: [3704, 3738] },
    ...groves,
    ...dells,
  ],
  greens: [],
  wall: { kind: 'beds', depth: 12 },
  water: [
    { kind: 'canal', name: 'the Long Lake', x: 0, width: 80, z0: 42, z1: 3708, edge: 'bank' },
    ...steeps,
  ],
  // nine round walks over the station rings and twenty-four long walks wall to wall, lit
  paths: { step: [392.7, 416.67], x0: 0, z0: 208.3, wander: 0, skip: 0, width: 3, tex: 'gravel', tint: [226, 216, 196], lamps: 0.6, axis: true, round: true },
  light: { kNoon: 5600, kLow: 2500, tint: '#fff4e2', env: { warmth: 0.08 } },
  zone: { name: 'The Hollow', sub: 'Dulse · half a g · by lottery', place: 'hollow' },
  // arrive on the spin shore's lawn by the middle jetty (z 1,875), looking up the Long Lake toward the back wall
  spawn: { x: -50, z: 1868, yaw: 2.35, px: -62, pz: 1872 },
  pavilion: { tints: ['#211A10', '#7A5A2C', '#2F5D4E', '#8A2A30', '#262E46'], stone: '#ECE4D2', roof: '#F4E8C8' },
  features: [
    { kind: 'benches', along: [[-52, 1780], [-52, 1970]], n: 8 },
    { kind: 'benches', along: [[52, 1780], [52, 1970]], n: 8 },
    { kind: 'lamps', along: [[-56, 1760], [-56, 1990]], n: 8, K: 2800 },
    { kind: 'lamps', along: [[56, 1760], [56, 1990]], n: 8, K: 2800 },
  ],
};

// ---- People (section 2, Dress): plain, mended clothes with the mend shown, and an apron more than anywhere on the
// raft (anyone may be asked to carry a tray); satchels next. The regions lay their own over this.
export const PEOPLE = {
  tops: ['#F4E8C8', '#ECE4D2', '#7A5A2C', '#211A10', '#262E46', '#2F5D4E', '#C99A2E', '#4A6D8C', '#8A2A30', '#D2D8A8', '#9C978C', '#A98458'],
  linings: ['#E7C27A', '#8A2A30', '#4A6D8C', '#2F5D4E', '#D2D8A8', '#C99A2E', '#F4E8C8'],
  bottoms: ['#211A10', '#3A2E1C', '#262E46', '#7A5A2C', '#9C978C', '#2F5D4E', '#4A4038'],
  shoes: ['#211A10', '#3A2A20', '#7A5A2C', '#262E46', '#5E4420', '#2F5D4E'],
  aprons: ['#F4E8C8', '#ECE4D2', '#C99A2E', '#8A2A30', '#E6DEC9', '#9C978C'],
  bags: ['#7A5A2C', '#A98458', '#211A10', '#262E46', '#2F5D4E', '#9C978C'],
  hats: ['#211A10', '#262E46', '#2F5D4E', '#7A5A2C', '#F4E8C8'],
  patches: ['#E7C27A', '#8A2A30', '#4A6D8C', '#2F5D4E', '#C99A2E', '#D2D8A8'],
  hairDyed: ['#8A2A30', '#E7C27A', '#4A6D8C', '#2F5D4E'],
  apron: 0.26, satchel: 0.18, kerchief: 0.14, hat: 0.05, shawl: 0.08, shawlElder: 0.3, sash: 0.18, patch: 0.4, dyed: 0.07, plainBottom: 0.86,
  garment: { short: 0.4, long: 0.24, skirt: 0.18, none: 0.18 },
};

// ---- Sound (section 2): heliox voices, bright and thin; footsteps ringing on terrazzo; lids, always lids. Music in a
// warm mixolydian; the block choirs not very good; the busker's one long flute in the Landings. Regions add their own.
export const SOUND = {
  bright: 0.15, crockery: 1.25,
  voice: { pitch: 1.05, range: 1.05 },
  music: { tonic: 'G', mode: 'mixolydian', tempo: [0.92, 1.0], mix: { flute: 1.15, drum: 0.6, bell: 0.7, choir: 1.15 }, timbre: { flute: 'flute' } },
  add: [{ kind: 'sfx', names: ['lid-up', 'lid-down'], perSecond: 0.07, near: 4, far: 18 }],
  beds: {
    station: { add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'pour', 'chime'], perSecond: 0.1, near: 6, far: 30 }] },
    hall: { crockery: 1.5, add: [{ kind: 'sfx', names: ['bell'], perSecond: 0.02, near: 8, far: 20, gain: 0.4, pitch: 1.6 }] },
    'hollow-day': { kids: 1.3, add: [{ kind: 'sfx', names: ['laugh', 'lid-down', 'plate'], perSecond: 0.03, near: 30, far: 90 }, { kind: 'water', water: 'lap', level: 0.4 }] },
    'hollow-dusk': { add: [{ kind: 'sfx', names: ['chime'], perSecond: 0.01, near: 200, far: 600, gain: 0.5 }] },
  },
};
