// Kittiwake's Hollow (content/drums/kittiwake.md, section 7; src/drums/README.md, "The Hollow").
// x is metres spinward from the station meridian (the design's s, wrapped at about 4712); z from the front wall.
// Falling lawns with white rings, training lawns with throwing marks, nine sleeve-makers' yards in clumps of wood, thirty
// drying greens in three rings (cloth laid out from 09:00 to 15:00), the Long Lake on the axis with its jetty and shore
// path, the Long Lawn with eight spinball pitches, a Dim End wood at each wall, and the two flying halls' gates marked
// on the end walls' top terraces.
const W = (s) => (s > 4712 ? s - 9425 : s);

// the nine yards: a paved yard 60 by 40 in a clump of wood 200 m across (z 1,250 to 1,400)
const yards = [];
for (let k = 0; k < 9; k++) {
  const x = W(524 + 1047 * k);
  yards.push({ kind: 'wood', disc: [x, 1325, 100], wobble: 22, tree: 0.55 });
  yards.push({ kind: 'paved', x: [x - 30, x + 30], z: [1305, 1345], flatten: 1.5, tree: 0 });
}
// the thirty drying greens (200 m round by 110 m along, rings at z 1,520, 1,875 and 2,230): bare meadow, and from 09:00
// to 15:00 three bands of dyed cloth across each, a colour to a band, the colours turned round from green to green. Timed
// ground takes one tint to a kind, so each colour is a kind of its own. Each green is also a named green (a zone of its
// own, 'Green 1' to 'Green 30', numbered spinward from the meridian ring by ring).
const CLOTH = [[29, 111, 165], [227, 181, 46], [198, 90, 50], [63, 111, 192], [111, 143, 58], [196, 122, 138], [232, 226, 210]];
const clothKinds = {}, cloth = [], greens = [];
CLOTH.forEach((t, c) => { clothKinds['cloth' + c] = { like: 'green', tex: 'sand', tint: t, tree: 0, noPath: true }; });
[1520, 1875, 2230].forEach((z, ring) => {
  for (let k = 0; k < 10; k++) {
    const x = W(471 + 942 * k);
    greens.push({ x, z, rx: 100, rz: 55, shape: 'rect', kind: 'meadow', flatten: 1.2, margin: 0, name: 'Green ' + (ring * 10 + k + 1) });
    // three bands of cloth across the green, each 28 m wide, 6 m of grass between (timed ground does not repeat with
    // `every` yet, so each band is its own shape)
    for (let b = 0; b < 3; b++) {
      const z0 = z - 48 + b * 34;
      cloth.push({ kind: 'cloth' + ((b + k * 3 + ring * 2) % CLOTH.length), x: [x - 94, x + 94], z: [z0, z0 + 28], at: { from: 9, to: 15 } });
    }
  }
});
// the eight spinball pitches on the Long Lawn, 70 by 40, along the axis at z 2,700
const pitches = [];
for (let k = 0; k < 8; k++) { const x = W(1180 + 1180 * k); pitches.push({ kind: 'pitch', x: [x - 20, x + 20], z: [2665, 2735], flatten: 1.5, tree: 0 }); }

// the falling lawns' rings: 12 m across, a metre of chalk, on a 40 m grid (x 600 to 4,700, z 650 to 1,250)
const RING = { every: [40, 40], x0: 600, x1: 4700, z0: 650, z1: 1250 };

export const HOLLOW = {
  seed: 27, relief: 0.8, base: 'lawn',
  kinds: {
    lawn: { tint: [236, 250, 214], tree: 0.008, clump: [0.78, 0.18], trees: [['rowan', 0.5], ['birch', 0.5]] },
    meadow: { tint: [246, 244, 196], tree: 0.01, trees: [['rowan', 1]] },
    wood: { tree: [0.5, 0.3], trees: [['birch', 0.6], ['rowan', 0.4]], canopy: [0.03, 0.08, 0.03] },
    // the falling lawns: close-mown, no trees
    falling: { like: 'lawn', tint: [226, 250, 204], tree: 0 },
    chalk: { like: 'lawn', tex: 'sand', tint: [255, 255, 250], tree: 0 },
    // the training lawns: a white throwing mark every 30 m
    training: { like: 'lawn', tex: 'grass', tints: [[224, 246, 200], [236, 252, 214]], strips: { w: 30, along: 'x', len: 400, gap: 1.2, gapTint: [255, 255, 250] }, tree: 0 },
    ...clothKinds,
    pitch: { like: 'green', tex: 'grass', tints: [[214, 244, 190], [230, 252, 206]], strips: { w: 6, along: 'z', len: 80, gap: 0 }, tree: 0, noPath: true },
  },
  trees: { rowan: { like: 'park', crown: '#5f8a44', leaf: '#6f9a4c', fruit: '#c8402a', h: 0.8, w: 0.75 } },
  ends: [{ kind: 'wood', depth: 650, wobble: 70 }],
  patchwork: null,
  areas: [
    { kind: 'meadow', z: [1250, 2350] },
    { kind: 'training', z: [650, 1250] },
    { kind: 'falling', x: [600, 4700], z: [650, 1250] },
    { kind: 'chalk', disc: [620, 670, 6], ...RING },
    { kind: 'falling', disc: [620, 670, 5], ...RING },
    ...yards,
    ...pitches,
    // ring paths at z 650, 1,250 and 3,100, and at 2,350 either side of the lake; a shore path 20 m out round the lake
    { kind: 'path', z: [648, 652] }, { kind: 'path', z: [1248, 1252] }, { kind: 'path', z: [3098, 3102] },
    { kind: 'path', x: [190, 4712], z: [2348, 2352] }, { kind: 'path', x: [-4712, -190], z: [2348, 2352] },
    { kind: 'path', ellipse: [0, 1875, 174, 624] }, { kind: 'lawn', ellipse: [0, 1875, 170, 620], tree: 0 },
    ...cloth,
  ],
  greens: [{ x: 0, z: 62, rx: 300, rz: 58, shape: 'rect', kind: 'lawn', flatten: 1.5, margin: 0, name: 'the Waiting Lawn' }, ...greens],
  wall: { kind: 'plaza', depth: 18 },
  water: [{ kind: 'lake', name: 'the Long Lake', x: 0, z: 1875, rx: 150, rz: 600, wobble: 0.12, fine: 0.05, edge: 'beach',
    // the swimming jetty on the spinward shore
    causeways: [{ from: [172, 1875], to: [112, 1875], width: 8, kind: 'quay', top: 0.6 }] }],
  // twelve lengthwise paths at s = 393 + 785k (the ring paths are areas above)
  paths: { step: [785, 600], x0: 393, z0: 650, wander: 0, skip: 0, width: 4, tex: 'gravel', tint: [232, 226, 210], lamps: 0.5, round: false, axis: true },
  // the end walls: grey outside, as the coats are; a ring of colour at the top terrace marks each flying hall's gate
  walls: {
    front: { material: 'render', color: '#d6dde6', green: 0.5, windows: 1, lit: 0.8,
      bands: [{ from: 1340, to: 1440, color: '#e3b52e' }, { from: 1318, to: 1336, color: '#1e2328' }] },
    back: { material: 'limewash', color: '#b9c2cc', green: 0.6, windows: 1, lit: 0.6,
      bands: [{ from: 1340, to: 1440, color: '#1d6fa5' }, { from: 1318, to: 1336, color: '#1e2328' }] },
  },
  light: { kNoon: 5800, kLow: 2700, env: { saturation: 1.02 } },
  zone: { name: 'The Hollow', sub: 'Kittiwake · half a g', place: 'hollow' },
  pavilion: { tints: ['#1e2328', '#1d6fa5', '#c65a32', '#5e6b78'], stone: '#d6dde6', roof: '#fbfdff' },
  // arrive at the anti end of Green 3 (the landmark's green), looking spinward down its cloth and up the floor to Green 4
  spawn: { x: 2232, z: 1514, look: [3297, 1514] },
  features: [
    { kind: 'benches', along: [[-240, 96], [240, 96]], n: 10 },
    { kind: 'lamps', along: [[-280, 112], [280, 112]], n: 10, K: 2700 },
  ],
};
