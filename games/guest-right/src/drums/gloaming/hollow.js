// Gloaming's Hollow (content/drums/gloaming.md section 7): "the floor is laid out for watching a dusk go out from both
// ends toward the middle". Four long water mirrors along the axis, a quarter of the way round from each other, each in
// two reaches running into a round basin at mid-floor, the basin in a bowl of lawn steps; flower stripes beside every
// reach; twenty fairgrounds; eight paved promenades along the axis and four gravel ring walks round it; orchards and
// then Dim End woods at both ends. Fields as in src/drums/README.md "The Hollow".
//
// The design's coordinates: x along the axis from the front wall (here z), theta round the floor from the station
// meridian, spinward (here x = theta x 26.18 m). Mirrors at theta 0, 90, 180, 270: x = 0, 2356, 4712 (the seam), -2356.

const Q = 9425 / 4;                              // a quarter of the way round: one mirror to the next
const MIRRORS = [0, Q, 2 * Q, -Q];
const NAMES = ['First', 'Second', 'Third', 'Fourth'];
const BASIN_Z = 1875, BASIN_R = 96, RING_R = 120, BOWL_R = 264;
const REACHES = [[820, 1580], [2170, 2930]];
const HW = 34;                                   // a reach is 68 m wide
const THETA = 9425 / 360;                        // metres in a degree round

// every mirror's water: two reaches, two channels through the bowl's steps, and the basin
const WATER = [];
MIRRORS.forEach((x, k) => {
  const nm = 'the ' + NAMES[k] + ' Mirror';
  for (const [z0, z1] of REACHES) WATER.push({ kind: 'mirror', name: nm, rect: [x - HW, z0, x + HW, z1], corner: 3, edge: 'stone' });
  WATER.push({ kind: 'mirror', name: nm, rect: [x - 6, 1580, x + 6, BASIN_Z - BASIN_R + 4], corner: 0, edge: 'stone' });
  WATER.push({ kind: 'mirror', name: nm, rect: [x - 6, BASIN_Z + BASIN_R - 4, x + 6, 2170], corner: 0, edge: 'stone' });
  WATER.push({ kind: 'pool', name: 'the ' + NAMES[k] + ' Bowl', disc: [x, BASIN_Z, BASIN_R], edge: 'stone' });
});

// the fairgrounds: four small fairs a mirror (15 degrees either side, at x 1,200 and 2,550 along the axis) and one great
// fair 20 degrees spinward of each bowl, 214 m in radius round its pavilion
const SMALL = [], GREAT = [];
for (const x of MIRRORS) {
  for (const s of [-1, 1]) for (const z of [1200, 2550]) SMALL.push([x + s * 15 * THETA, z]);
  GREAT.push([x + 20 * THETA, BASIN_Z]);
}

// the evening draw's crowd: from half past four the bowls' steps and the lawns beside every reach fill with rugs and
// people (1.25 million of them), and empty again after the roar. Timed ground takes one tint to a kind and does not
// repeat with `every`, so each shape is written out.
const CROWD = [];
MIRRORS.forEach((x) => {
  CROWD.push({ kind: 'crowd', disc: [x, BASIN_Z, BOWL_R - 4], at: { from: 16.5, to: 20.75 } });
  for (const [z0, z1] of REACHES) for (const s of [-1, 1]) {
    CROWD.push({ kind: 'crowd', x: s > 0 ? [x + HW + 22, x + 300] : [x - 300, x - HW - 22], z: [z0 + 10, z1 - 10], at: { from: 16.5, to: 20.75 } });
  }
});
// the end walls: tiers every ~47.5 m up. The front wall's Third (tier 10) to the Quarter (tier 16) are raked rows of
// seats, "a rake of tiny grey teeth" from the far end of the floor; the back wall's tier 2 is the guests' rail, a ring of
// sea-green cords 95 m up.
const TIER = 47.5;
const SEATS = [10, 11, 12, 13, 14, 15, 16].map((n) => ({ from: n * TIER - 16, to: n * TIER - 2, color: '#6e7480' }));

export const HOLLOW = {
  seed: 31, relief: 0.6, base: 'lawn',
  kinds: {
    // the lawns the evening draw gives out: mown, open, a blossom tree here and there
    lawn: { tex: 'grass', tint: [176, 200, 140], tree: 0.004, trees: [['blossom', 0.7], ['park', 0.3]], size: [0.9, 0.3] },
    // the Dim End woods: birch and larch, close planted, on bark; the back wood younger
    wood: { tex: 'bark', tint: [150, 140, 120], tints: [[150, 140, 120], [132, 150, 104]], texs: ['bark', 'grass'], strips: { patch: 10 }, tree: [0.66, 0.24],
      trees: [['birch', 0.55], ['larch', 0.45]], size: [0.95, 0.4], cover: 1.2, canopy: [0.05, 0.08, 0.05] },
    youngwood: { like: 'wood', tree: [0.6, 0.25], size: [0.7, 0.3] },
    // apples and plums in rows along the axis, 6 m apart; the plums go to jam
    orchard: { tex: 'grass', tint: [170, 192, 128], tree: 0.9, rows: true, trees: [['apple', 0.55], ['plum', 0.45]], size: [0.9, 0.25] },
    // the bowls: twelve lawn steps mown short round each basin, numbered on stone markers
    bowl: { tex: 'grass', tint: [196, 222, 150], tree: 0, noPath: true },
    // the flower stripes beside every reach, planted so the dusk has colour to fall on
    flowers: { tex: 'grass', tint: [232, 196, 106], tints: [[232, 196, 106], [212, 138, 143], [238, 243, 241], [179, 163, 200], [94, 71, 117]],
      texs: ['grass', 'grass', 'grass', 'grass', 'grass'], strips: { w: 4, along: 'z' }, tree: 0, noPath: true },
    // trampled lawn inside a fair's ring; lit from far off at night (twenty small wreaths of light overhead)
    fair: { tex: 'grass', tint: [196, 180, 132], tree: 0, glow: 160, noPath: true },
    tents: { tex: 'sand', tint: [209, 71, 59], tints: [[209, 71, 59], [238, 230, 210], [232, 196, 106], [238, 230, 210], [42, 52, 82]],
      texs: ['sand', 'sand', 'sand', 'sand', 'sand'], strips: { w: 5, along: 'z' }, tree: 0, glow: 230, noPath: true },
    // the paved promenades, lamps every 30 m; from the far bank at night, eight lit lines
    promenade: { tex: 'stone', tint: [214, 206, 212], surf: 'stone', tree: 0, glow: 150, noPath: true },
    ringwalk: { tex: 'gravel', tint: [222, 212, 200], surf: 'gravel', tree: 0, glow: 90, noPath: true },
    crowd: { tex: 'sand', tint: [128, 112, 122], tree: 0, noPath: true },
    basinring: { tex: 'stone', tint: [200, 192, 200], surf: 'stone', tree: 0, glow: 120, noPath: true },
  },
  trees: {
    larch: { like: 'conifer', crown: '#7c9c5c', leaf: '#a8c47c', far: '#6e8a52', h: 1.2, w: 0.8 },
    plum: { like: 'apple', crown: '#6a8a4c', fruit: '#5e3a6a', far: '#5e7a44' },
    blossom: { like: 'apple', crown: '#e6c4cc', leaf: '#f2dce0', fruit: null, far: '#d8b4bc', h: 1.05 },
  },
  // nearest the wall first: the paved foot (the wall band), the wood to 600 m, the orchards to 820 m
  ends: [
    { kind: 'wood', depth: 600, wobble: 40, at: 'front' }, { kind: 'youngwood', depth: 600, wobble: 40, at: 'back' },
    { kind: 'orchard', depth: 820, wobble: 0 },
  ],
  patchwork: null,
  wall: { kind: 'plaza', depth: 50 },
  areas: [
    // the bowls, their paved rings, the flower stripes and the fairs, once for each mirror (every quarter of the way round)
    { kind: 'bowl', disc: [0, BASIN_Z, BOWL_R], flatten: 1.2, every: [Q, 0] },
    { kind: 'basinring', disc: [0, BASIN_Z, RING_R], flatten: 2, every: [Q, 0] },
    ...REACHES.flatMap(([z0, z1]) => [
      { kind: 'flowers', x: [HW, HW + 20], z: [z0, z1], flatten: 1, every: [Q, 0] },
      { kind: 'flowers', x: [-HW - 20, -HW], z: [z0, z1], flatten: 1, every: [Q, 0] },
    ]),
    // each fair a ring of striped tents round trampled lawn: from the far bank, twenty rings of colour
    ...SMALL.map(([x, z]) => ({ kind: 'tents', disc: [x, z, 72], flatten: 1 })),
    ...SMALL.map(([x, z]) => ({ kind: 'fair', disc: [x, z, 56], flatten: 1 })),
    ...GREAT.map(([x, z]) => ({ kind: 'tents', disc: [x, z, 214], flatten: 1 })),
    ...GREAT.map(([x, z]) => ({ kind: 'fair', disc: [x, z, 186], flatten: 1 })),
    // eight promenades along the axis at theta 30 and 60 past every mirror, 8 m wide, through the woods as lit rides
    { kind: 'promenade', x: [30 * THETA - 4, 30 * THETA + 4], z: [50, 3700], every: [Q, 0] },
    { kind: 'promenade', x: [60 * THETA - 4, 60 * THETA + 4], z: [50, 3700], every: [Q, 0] },
    // four ring walks right round the floor
    ...[700, 1450, 2300, 3050].map((z) => ({ kind: 'ringwalk', z: [z - 3, z + 3] })),
    ...CROWD,
  ],
  water: WATER,
  // kept still over a black floor so they hold the far bank and the line
  waterLook: { body: [0.018, 0.022, 0.03], shallow: [0.04, 0.048, 0.06], deep: [0.008, 0.01, 0.016] },
  bedShallow: [36, 36, 42], bedDeep: [18, 18, 24],
  greens: [],
  paths: { step: 170, wander: 80, wscale: 240, skip: 0.62, width: 2.2, tex: 'gravel', tint: [226, 216, 204], lamps: 0.08, axis: true, round: true },
  light: {
    // plain dawn is white and ramps as the docs' dawn does; the painted dusk is sunline.js's (game.hollow.sunTint)
    kNoon: 5800, kLow: 4200, tint: '#fbf8fa',
    haze: { color: '#a89cac', dist: 3400, amount: 0.22, lift: 0.2 },
    far: { tint: '#c8bcc6', mix: 0.06 },
  },
  zone: { name: 'The Hollow', sub: 'Gloaming · four mirrors, four bowls, twenty fairs', place: 'hollow' },
  // you arrive on the First Bowl's paved ring, on the station meridian, beside the channel, looking down the front reach
  // of the First Mirror toward the front wall and its tiers of seats
  spawn: { x: 16, z: 1700, yaw: 0 },
  reserve: MIRRORS.map((x, k) => ({ x, z: BASIN_Z, r: RING_R + 6, name: 'the ' + NAMES[k] + ' Bowl' })),
  walls: {
    front: { material: 'render', color: '#c8bcc6', green: 0.7, windows: 1, bands: SEATS },
    back: { material: 'limewash', tint: '#dcd4dc', green: 0.9, windows: 1, lit: 1.2,
      bands: [{ from: 2 * TIER - 8, to: 2 * TIER + 4, color: '#8fd3b6' }] },
  },
  pavilion: { tints: ['#1d554e', '#2a3452', '#5e4775'], stone: '#c8bcc6', roof: '#121a24' },
  features: [
    // the great fairs' lamp promenades round their pavilions, and the small fairs' rings of lamps
    ...GREAT.map(([x, z]) => ({ kind: 'lamps', x, z, n: 10, r: 40, K: 2700, power: 1.1 })),
    ...SMALL.map(([x, z]) => ({ kind: 'lamps', x, z, n: 5, r: 26, K: 2700, power: 1 })),
    // benches round every basin's paved ring
    ...MIRRORS.map((x) => ({ kind: 'benches', x, z: BASIN_Z, n: 12, r: 110 })),
  ],
};
