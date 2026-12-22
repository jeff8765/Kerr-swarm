// Spelt's Hollow, the trial plots (content/drums/spelt.md section 7, and 6.4 "The trial plots at harvest"): a field, not a
// park. Thousands of small plots in strips, each its own stand (wheat, barley, oats, spelt, rye, a few blue-green lines,
// fallow), in blocks between lamplit gravel walks, thirty-two round and ten along; the lake park in the middle with
// its orchard; a threshing yard among the plots; woods in both Dim Ends; paved aprons at the walls. Harvest week: the
// reaping has gone round most of the drum, so most blocks show stubble and stooks, and the rest stand.
// The design's x runs 0..9425 from the seam with the lake at 4712; the engine's runs -4712..4712 with the middle at 0, so
// every design x here has 4712 taken off it (the lake is at x = 0). Fields as in src/drums/README.md "The Hollow".

const RX = 294.5, AZ = 275, Z0 = 500;                // walks round the drum every 294.5 m (x), along it every 275 m from z = 500
const PARK = { x0: -883.5, x1: 883.5, z0: 1325, z1: 2425 };       // plot blocks 13 to 18 round, 3 to 6 along

// crops by share of plots (section 7, "What grows"), as repeated tints: the land picks one tint per 10 m by 20 m plot
const WHEAT = [255, 212, 118], BARLEY = [255, 238, 186], OATS = [176, 214, 128], SPELT = [214, 140, 92], RYE = [170, 190, 146],
  BLUE = [140, 196, 176], FALLOW = [206, 236, 178];
const CROPS = [WHEAT, WHEAT, WHEAT, WHEAT, WHEAT, WHEAT, BARLEY, BARLEY, BARLEY, BARLEY, BARLEY, OATS, OATS, OATS, SPELT, SPELT, SPELT,
  RYE, RYE, RYE, BLUE, BLUE, FALLOW, FALLOW, FALLOW];
const CROP_TEX = CROPS.map((c) => (c === OATS || c === RYE || c === BLUE || c === FALLOW ? 'grass' : 'sand'));
// reaped plots: stubble in straw shades, with the fallow ones still green
const STRAW = [236, 214, 160], STRAW2 = [222, 196, 140], STRAW3 = [244, 226, 182];
const STUBBLE = [STRAW, STRAW, STRAW2, STRAW2, STRAW3, STRAW3, STRAW, FALLOW];
const STUBBLE_TEX = STUBBLE.map((c) => (c === FALLOW ? 'grass' : 'sand'));
const PLOTS = { w: 10, along: 'z', len: 20, gap: 1, gapTint: [168, 200, 126] };      // 1 m grass paths between plots

export const HOLLOW = {
  seed: 41, relief: 0.35, base: 'field',
  kinds: {
    field: { tex: 'sand', tint: WHEAT, tints: CROPS, texs: CROP_TEX, strips: PLOTS, tree: 0, steps: 0 },
    // behind the reaping line: stubble, and the stooks standing in rows
    stubble: { like: 'field', tex: 'sand', tint: STRAW, tints: STUBBLE, texs: STUBBLE_TEX, strips: PLOTS, tree: 0.22, rows: true, trees: [['stook', 1]], size: [0.9, 0.3], cover: 0.25 },
    orchard: { tint: [200, 226, 176], trees: [['apple', 0.55], ['pear', 0.45]], rows: true, tree: 1 },
    lawn: { tint: [226, 246, 196], tree: 0 },
    wood: { tex: 'soil', tint: [190, 200, 160], tree: [0.55, 0.3], trees: [['park', 0.55], ['birch', 0.3], ['conifer', 0.15]], size: [0.85, 0.5] },
    oldwood: { like: 'wood', tex: 'bark', tint: [150, 150, 120], tree: [0.68, 0.25], trees: [['park', 0.45], ['yew', 0.35], ['conifer', 0.2]], size: [1.0, 0.6] },
    paved: { tint: [214, 207, 192] },
    beach: { tint: [250, 236, 206] },
  },
  trees: {
    pear: { like: 'apple', fruit: '#d6be3c', crown: '#c2d896' },
    stook: { like: 'shrub', crown: '#d9b86a', leaf: '#efdca8', bark: '#b9a58a', barkFar: '#d9b86a', far: '#d9b86a', fruit: null, h: 0.24, w: 0.42, canopy: [0.62, 0.48, 0.22] },
  },
  // the aprons (paving, 150 m) and the Dim Ends' woods (to 500 m): the front wood mixed, the back wood closer and older
  ends: [{ kind: 'paved', depth: 150, wobble: 0 }, { kind: 'wood', depth: 500, wobble: 40, at: 'front' }, { kind: 'oldwood', depth: 500, wobble: 40, at: 'back' }],
  patchwork: null,
  areas: [
    // reaped: most of the drum round (design blocks 19 to 31 and 0 to 6), and blocks 13 to 18 in front of the line
    { kind: 'stubble', x: [883.5, 4712.5], z: [500, 3250] },
    { kind: 'stubble', x: [-4712.5, -2650.5], z: [500, 3250] },
    { kind: 'stubble', x: [-883.5, 883.5], z: [500, 1050] },
    // the lake park: orchard round the lake, a lawn 60 m wide on the back shore, a strip of sand on the spinward shore
    { kind: 'orchard', x: [PARK.x0, PARK.x1], z: [PARK.z0, PARK.z1], flatten: 0.6 },
    { kind: 'lawn', ellipse: [0, 1900, 660, 360], flatten: 0.8 },
    { kind: 'beach', x: [560, 660], z: [1740, 2010], flatten: 0.8 },
  ],
  water: [
    { kind: 'lake', name: 'the lake', x: 0, z: 1875, rx: 600, rz: 320, wobble: 0.04, fine: 0.02, edge: 'stone' },
    // the stone rill along the axis from the lake's back shore to the back wood: ears of grain float dead straight on it
    { kind: 'canal', name: 'the rill', x: 0, z0: 2195, z1: 3250, width: 1.6 },
  ],
  waterLook: { body: [0.07, 0.08, 0.085], shallow: [0.18, 0.18, 0.16], deep: [0.03, 0.04, 0.05] },
  greens: [
    { x: -592, z: 1200, rx: 20, rz: 20, shape: 'rect', kind: 'paved', flatten: 2, margin: 0, name: 'the threshing yard', place: 'spelt-loaf-yard' },
    { x: 0, z: 1480, rx: 46, rz: 14, shape: 'rect', kind: 'paved', flatten: 2, margin: 0, name: 'the bakehouse by the lake', place: 'spelt-loaf-bakehouse' },
  ],
  wall: null,
  // walks: gravel, 9 m, every one kept (a field's walks are a grid), a lamp at every crossing
  paths: { step: [RX, AZ], x0: 0, z0: Z0, wander: 0, skip: 0, width: 9, tex: 'gravel', tint: [226, 216, 196], lamps: 1, axis: true, round: true, surf: 'gravel' },
  light: {
    // a baker's dawn: Crust (#231a10, #7d5630, #e9b979, #fff5e3), full noon from 07:00
    kNoon: 5400, kLow: 2300, tint: '#fff5e3',
    glowSky: [0.56, 0.52, 0.44], glowGround: [0.2, 0.16, 0.1],
    haze: { color: '#e9d8b4', dist: 3400, amount: 0.22, lift: 0.2 },
    far: { tint: '#e9b979', mix: 0.08 },
  },
  zone: { name: 'The Hollow', sub: 'Spelt · the trial plots · harvest', place: 'hollow' },
  // you arrive at the edge of the threshing yard in the stubble, looking spinward along the plots to the orchard and the
  // lake, with the quilt of crust colours climbing ahead until it stands overhead (section 6.4, the big view)
  spawn: { x: -560, z: 1172, yaw: Math.PI / 2 },
  reserve: [{ x: -592, z: 1200, r: 34, name: 'the threshing yard' }, { x: 0, z: 1480, r: 52, name: 'the bakehouse by the lake' }],
  pavilion: { tints: ['#7d5630', '#8f9a6a', '#2e3a4f'], stone: '#d6cfc0', roof: '#231a10' },
  features: [
    { kind: 'lamps', x: -592, z: 1200, n: 8, r: 24, K: 3000, power: 0.8 },
    { kind: 'benches', x: -592, z: 1200, r: 16, n: 6 },
    // the bench plate under the first apple: reapers rest here
    { kind: 'benches', along: [[-860, 1345], [-820, 1345]], n: 2 },
    { kind: 'benches', along: [[-300, 2230], [300, 2230]], n: 8 },
  ],
};
