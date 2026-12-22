// Borage's Hollow (content/drums/borage.md section 7, and 6.3 "The fountains"): six canals the length of the floor, with
// lit quays, avenues of trees, lawns, groves and gardens of blue borage between, and on every canal a fountain square every
// 320 m. Fields as in src/drums/README.md "The Hollow".
//
// Coordinates. The engine's Hollow x runs round the floor (spinward positive, wrapping at about +-4712) and z along the
// axis (0 at the front wall). The design's x along the axis is z here, and its theta is x / 26.2 m a degree. Canal A is
// set at x = 785 (not 0) so that no canal lies on the seam at +-4712: the canals A to F stand at x = 785, 2356, 3927,
// -3927, -2356, -785 (1,571 m apart, spinward in that order), and the Middle Walks halfway between them at x = 0, +-1571,
// +-3142 and 4712. The Great Fountain is on canal A at z = 2660 (KEYS.md).

const C = 9425, GAP = C / 6;                                   // the floor round; canals 1,571 m apart
export const CANALS = [785, 2356, 3927, -3927, -2356, -785];   // A to F
const Z0 = 300, Z1 = 3450;                                     // the canals run from the Lamp Grove to the Apron
export const SQUARE_Z = [];                                    // squares at z = 420 + 320 j, j = 0 to 9
for (let j = 0; j < 10; j++) SQUARE_Z.push(420 + 320 * j);
export const GREAT = { x: 785, z: 2660 };                      // the Great Fountain, canal A
export const DANCE_A = { x: 785, z: 2020 };                    // canal A's dancing square, whatever the rule says

// the kind of square j on canal c: 0 a ring, 1 a long basin, 2 a dancing square; canal A's two exceptions
export function squareKind(c, j) {
  if (c === 0 && SQUARE_Z[j] === GREAT.z) return 'great';
  if (c === 0 && SQUARE_Z[j] === DANCE_A.z) return 'dance';
  return ['ring', 'long', 'dance'][(j + c) % 3];
}

const greens = [], pools = [], reserve = [];
CANALS.forEach((x, c) => {
  SQUARE_Z.forEach((z, j) => {
    const k = squareKind(c, j);
    const named = true;                                        // every square is a zone of its own (the land's spatial index makes sixty cheap)
    if (k === 'great') {
      greens.push({ x, z, rx: 210, rz: 190, shape: 'rect', kind: 'square', flatten: 2.5, margin: 0, name: 'the Great Fountain', place: 'borage-fountains-great' });
      pools.push({ kind: 'pool', name: 'the Great Fountain', disc: [x, z, 125], edge: 'stone' });
      reserve.push({ x, z, r: 230, name: 'the Great Fountain' });
    } else if (k === 'ring') {
      if (named) greens.push({ x, z, rx: 100, rz: 90, shape: 'rect', kind: 'square', flatten: 2, margin: 0, name: 'a ring fountain', place: 'borage-fountains' });
      pools.push({ kind: 'pool', name: 'the ring fountain', disc: [x, z, 44], edge: 'stone' });
      reserve.push({ x, z, r: 110, name: 'a fountain square' });
    } else if (k === 'long') {
      if (named) greens.push({ x, z, rx: 80, rz: 112, shape: 'rect', kind: 'square', flatten: 2, margin: 0, name: 'a long basin', place: 'borage-fountains' });
      // the basin lies along the axis on the square's spinward side, clear of the canal
      pools.push({ kind: 'pool', name: 'the long basin', rect: [x + 30, z - 97.5, x + 63, z + 97.5], corner: 4, edge: 'stone' });
      reserve.push({ x, z, r: 120, name: 'a fountain square' });
    } else {
      if (named) greens.push({ x, z, rx: 104, rz: 96, shape: 'rect', kind: 'square', flatten: 2, margin: 0, name: 'a dancing square', place: 'borage-fountains-dancing' });
      reserve.push({ x, z, r: 110, name: 'a fountain square' });
    }
  });
});
// the round pools 40 m across that end every canal
for (const x of CANALS) for (const z of [Z0, Z1]) pools.push({ kind: 'pool', name: 'the canal pool', disc: [x, z, 20], edge: 'stone' });

// a band each side of every canal, repeated every 1,571 m round the floor: d0..d1 metres round from the canal's centreline
const band = (kind, d0, d1, extra) => [
  Object.assign({ kind, x: [CANALS[0] + d0, CANALS[0] + d1], z: [Z0 - 40, Z1 + 40], every: [GAP, 0] }, extra),
  Object.assign({ kind, x: [CANALS[0] - d1, CANALS[0] - d0], z: [Z0 - 40, Z1 + 40], every: [GAP, 0] }, extra),
];

export const HOLLOW = {
  seed: 31, relief: 0.35, base: 'lawn',
  kinds: {
    // d 55 to 330: lawn, mown, worn in the strips nearest the squares
    lawn: { tex: 'grass', tint: [196, 222, 160], tree: 0.003, trees: [['park', 1]] },
    // d 11 to 19: the quays, stone paving under a lamp every 20 m
    quay: { tex: 'stone', tint: [214, 216, 224], tree: 0, surf: 'stone', noPath: true },
    // d 19 to 55: the avenues, two rows of trees along the axis and a gravel walk between
    avrow: { tex: 'grass', tint: [190, 214, 156], tree: 1, rows: true, trees: [['park', 1]], size: [1.0, 0.15] },
    avwalk: { tex: 'gravel', tint: [214, 212, 206], tree: 0, surf: 'gravel' },
    // d 330 to 560: groves, clumps 30 to 80 m across with blossom in about a third
    grove: { tex: 'grass', tint: [170, 196, 140], tree: [0.3, 0.4], clump: [0.45, 0.9], trees: [['park', 0.66], ['blossom', 0.34]], size: [0.9, 0.5], canopy: [0.05, 0.09, 0.05] },
    // d 560 to 785: gardens and meadow, long grass with beds of blue borage in it
    meadow: { tex: 'grass', tints: [[206, 220, 168], [140, 156, 214], [196, 214, 160]], texs: ['grass', 'grass', 'grass'], strips: { patch: 26 }, tree: 0.006, trees: [['blossom', 1]] },
    midwalk: { tex: 'gravel', tint: [220, 218, 210], tree: 0, surf: 'gravel' },
    // the fountain squares: mist paving
    square: { like: 'paved', tex: 'terrazzo', tint: [222, 224, 234], tree: 0, surf: 'stone', noPath: true, glow: 40 },
    // the same paving under the show's lights, rose in Received light, only on the festival night
    showlit: { like: 'paved', tex: 'terrazzo', tint: [246, 214, 232], tree: 0, surf: 'stone', noPath: true, glow: 160 },
    // the front: the Lamp Grove, close-planted, where the light falls toward the wall's foot
    lampgrove: { tex: 'bark', tint: [170, 164, 150], tree: [0.7, 0.25], trees: [['park', 0.75], ['birch', 0.25]], canopy: [0.03, 0.06, 0.035], glow: 40 },
    // the back: the Apron, lawn terraces stepping up toward the back wall
    apron: { tex: 'grass', tint: [200, 224, 166], tree: 0.01, trees: [['blossom', 1]], steps: 2.4 },
  },
  trees: {
    blossom: { like: 'apple', crown: '#e9c4d8', leaf: '#f4dce8', far: '#d8b4c8', fruit: null, h: 1.1, w: 1.05 },
    park: { crown: '#4f7a3e', far: '#4a6e3c' },
  },
  ends: [{ kind: 'lampgrove', depth: 300, wobble: 24, at: 'front' }, { kind: 'apron', depth: 300, wobble: 0, at: 'back' }],
  patchwork: null,
  areas: [
    ...band('grove', 330, 560),
    { kind: 'meadow', x: [CANALS[0] + 560, CANALS[0] + GAP - 560], z: [Z0 - 40, Z1 + 40], every: [GAP, 0] },
    { kind: 'midwalk', x: [CANALS[0] + GAP / 2 - 3, CANALS[0] + GAP / 2 + 3], z: [Z0 - 40, Z1 + 40], every: [GAP, 0] },
    ...band('avrow', 22, 28), ...band('avrow', 46, 52),
    ...band('avwalk', 28, 46),
    ...band('quay', 11, 19),
    // the show (section 7, sunline): on Sundays, the festival night, the jets' lights come up in Received light at the blue
    // hour and the squares stay lit till 01:00; other nights a square is dark but for its lit basin. Laid on day 3 only,
    // on all sixty squares (timed ground costs nothing to build).
    { kind: 'showlit', x: [CANALS[0] - 100, CANALS[0] + 100], z: [SQUARE_Z[0] - 90, SQUARE_Z[0] + 90], every: [GAP, 320],
      z0: SQUARE_Z[0] - 1, z1: SQUARE_Z[9] + 1, at: { from: 19.33, to: 1, days: [3] } },
  ],
  water: [
    ...CANALS.map((x, c) => ({ kind: 'canal', name: 'canal ' + 'ABCDEF'[c], x, width: 22, z0: Z0, z1: Z1, edge: 'stone' })),
    ...pools,
  ],
  waterLook: { body: [0.1, 0.16, 0.26], shallow: [0.3, 0.4, 0.52], deep: [0.05, 0.08, 0.16] },
  greens,
  wall: { kind: 'quay', depth: 24 },
  // the eight round paths on the ring lines, 5 m of gravel; the walks along the axis are the quays, avenues and Middle Walks
  paths: { step: [GAP, 3750 / 9], z0: 3750 / 9, wander: 0, skip: 0, width: 5, tex: 'gravel', tint: [214, 212, 206], lamps: 0.5, axis: false, round: true, surf: 'gravel' },
  light: {
    kNoon: 5800, kLow: 2700, tint: '#f8f4fc',
    glowSky: [0.5, 0.54, 0.62], glowGround: [0.14, 0.15, 0.13],
    haze: { color: '#cdd2e4', dist: 4200, amount: 0.22, lift: 0.2 },
    far: { tint: '#dcdfe8', mix: 0.08 },
  },
  zone: { name: 'The Hollow', sub: 'Borage · six canals · a fountain every 320 metres', place: 'hollow' },
  reserve,
  // The end walls (sections 6.6, 7): the front over the Lamp Grove, pale limewash and planted; the back in mist render
  // with the Seat Stair cut into it at the Third (about 500 m up), twelve raked rows of ink seats with a rose guest rail,
  // facing down the Hollow above canal A.
  walls: {
    front: { material: 'limewash', tint: '#dcdfe8', green: 1.2, windows: 0.9 },
    back: { material: 'render', color: '#dcdfe8', green: 0.6, windows: 0.8,
      bands: [
        { from: 470, to: 530, color: '#1d2233', x: [CANALS[0] - 320, CANALS[0] + 320] },
        { from: 530, to: 542, color: '#e9a6c2', x: [CANALS[0] - 320, CANALS[0] + 320] },
        { from: 458, to: 470, color: '#4a63b5', x: [CANALS[0] - 320, CANALS[0] + 320] },
      ] },
  },
  pavilion: { tints: ['#4a63b5', '#1d2233', '#e9a6c2', '#4f5f99'], stone: '#dcdfe8', roof: '#1d2233' },
  // round the Great Fountain: benches and lamps on its paving
  features: [
    { kind: 'benches', x: GREAT.x, z: GREAT.z, n: 16, r: 140 },
    { kind: 'lamps', x: GREAT.x, z: GREAT.z, n: 16, r: 150, K: 2800, power: 0.8 },
  ],
};
