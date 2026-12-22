// Sloe's Hollow, the silent wood (content/drums/sloe.md section 7, and section 6 "The silent wood"): one long dim wood
// of yews and birches on paths of packed bark; six birch-lined rides along the axis and three round the drum with
// blackthorn hedges outside their birches; glades where rides cross; one long lake on the middle round ride with a yew
// island, crossed by two causeways; the residents' shore round it. Fields as in src/drums/README.md "The Hollow".

const C = 9425;                                 // the floor round (m); x runs -C/2..C/2, spinward positive
const AXIAL = 1571;                             // the axial rides stand at x = 785 + 1571k: ±785, ±2356, ±3927
const ROUND = [1050, 1875, 2700];               // the round rides
const RIDE = 24, ROW = 7, HEDGE = 7;            // a ride's meadow; a band one tree cell wide for its birches; the hedge

// a round ride at z: meadow, a row of birches each side, and the hedge outside the birches
function roundRide(z) {
  const h = RIDE / 2;
  return [
    { kind: 'hedge', z: [z - h - ROW - HEDGE, z - h - ROW] }, { kind: 'hedge', z: [z + h + ROW, z + h + ROW + HEDGE] },
    { kind: 'riderow', z: [z - h - ROW, z - h] }, { kind: 'riderow', z: [z + h, z + h + ROW] },
    { kind: 'ride', z: [z - h, z + h] },
  ];
}
// the glades: a circle of meadow 70 m across at each crossing of the rides (the two on the lake are its causeways)
const GLADES = [];
for (let k = 0; k < 6; k++) {
  let x = 785 + AXIAL * k; if (x > C / 2) x -= C;
  for (const z of ROUND) {
    if (z === 1875 && Math.abs(x) < 1300) continue;
    GLADES.push({ x, z, r: 35, kind: 'glade', flatten: 1.5, margin: 0, name: 'a glade', place: 'sloe-wood-glade' });
  }
}

export const HOLLOW = {
  seed: 23, relief: 0.8, base: 'wood',
  kinds: {
    // 1,250 to 2,500: needle litter, yew 70%, birch 30%
    wood: { tex: 'bark', tint: [128, 128, 102], tints: [[128, 128, 102], [120, 132, 88], [104, 120, 80]], texs: ['bark', 'grass', 'grass'], strips: { patch: 9 }, tree: [0.62, 0.3], trees: [['yew', 0.7], ['birch', 0.3]], size: [0.85, 0.6], cover: 1.3, canopy: [0.02, 0.05, 0.026] },
    // the Dim Ends, 150 to 750 from each wall: fern and needle litter, yew 80% over holly
    dimend: { like: 'wood', tex: 'bark', tint: [104, 110, 88], tints: [[104, 110, 88], [96, 116, 80]], texs: ['bark', 'grass'], strips: { patch: 9 }, tree: [0.7, 0.25], trees: [['yew', 0.8], ['holly', 0.2]], cover: 1.4, canopy: [0.016, 0.04, 0.022] },
    // 750 to 1,250 and 2,500 to 3,000: moss and fern on grass, birch 70%, yew 30%
    birchwood: { tex: 'grass', tint: [150, 172, 118], tree: [0.5, 0.3], trees: [['birch', 0.7], ['yew', 0.3]], size: [0.85, 0.5], cover: 1.2, canopy: [0.04, 0.085, 0.034] },
    apron: { tex: 'gravel', tint: [210, 206, 192], surf: 'gravel', noPath: true, glow: 90, tree: 0 },
    ride: { tex: 'grass', tint: [232, 240, 196], tree: 0 },
    riderow: { tex: 'grass', tint: [224, 234, 190], tree: 1, rows: true, trees: [['birch', 1]], size: [0.95, 0.3] },
    hedge: { tex: 'soil', tint: [176, 168, 150], tree: 1, trees: [['blackthorn', 1]], size: [0.75, 0.25], cover: 0.9 },
    glade: { tex: 'grass', tint: [238, 242, 204], tree: 0 },
    shore: { tex: 'grass', tint: [214, 228, 178], tree: 0.004, trees: [['birch', 1]], noPath: true },
    yewisle: { tex: 'bark', tint: [110, 104, 90], tree: 0.95, trees: [['yew', 1]], size: [1.3, 0.5], noPath: true, cover: 1.6, canopy: [0.008, 0.02, 0.014] },
    // (the silent wood's builder, lm_wood*.js) the causeways' packed bark, the glade islands where the rides cross the
    // lake, and the needle floor of Aud's yews, cleared of the land's own trees for the old ones built there
    causeway: { tex: 'bark', tint: [158, 136, 110], tree: 0, noPath: true, surf: 'felt' },
    gladeisle: { tex: 'grass', tint: [236, 242, 202], tree: 0, noPath: true },
    yewstand: { tex: 'bark', tint: [72, 58, 46], tree: 0, noPath: true, surf: 'sand', cover: 1.5, canopy: [0.012, 0.03, 0.02] },
  },
  trees: {
    holly: { like: 'shrub', crown: '#2c4230', leaf: '#9fb894', bark: '#5a5048', far: '#34503a', h: 1.4, w: 1.1 },
    blackthorn: { like: 'shrub', crown: '#3d4a3c', leaf: '#d6dacb', bark: '#2a2622', far: '#45523f', fruit: '#4a4f6b', h: 1.1, w: 1.2 },
  },
  ends: [{ kind: 'apron', depth: 150, wobble: 0 }, { kind: 'dimend', depth: 750, wobble: 90 }],
  patchwork: null,
  areas: [
    { kind: 'birchwood', z: [750, 1250], wobble: 70, wscale: 160 },
    { kind: 'birchwood', z: [2500, 3000], wobble: 70, wscale: 160 },
    // the residents' shore: 60 m round the water (the public walks keep outside it)
    { kind: 'shore', ellipse: [0, 1875, 1262, 222] },
    // the six axial rides, 150 to 3,600: meadow 24 m, a row of birches each side
    { kind: 'riderow', x: [785 - RIDE / 2 - ROW, 785 - RIDE / 2], z: [150, 3600], every: [AXIAL, 0] },
    { kind: 'riderow', x: [785 + RIDE / 2, 785 + RIDE / 2 + ROW], z: [150, 3600], every: [AXIAL, 0] },
    ...ROUND.flatMap(roundRide),
    { kind: 'ride', x: [785 - RIDE / 2, 785 + RIDE / 2], z: [150, 3600], every: [AXIAL, 0] },
    // the yew island, Sloe's oldest yews
    { kind: 'yewisle', ellipse: [0, 1875, 110, 45], flatten: 3 },
    // Aud's yews, the oldest stand in the drum, beside the axial ride 300 m from the shore (lm_wood_yews.js builds them)
    { kind: 'yewstand', ellipse: [858, 1448, 54, 58], wobble: 6, wscale: 40, flatten: 0.85 },
  ],
  water: [{
    kind: 'lake', name: 'the long lake', x: 0, z: 1875, rx: 1200, rz: 160, wobble: 0.05, fine: 0.03, edge: 'grass',
    // the yew island; the glades where the rides at x = ±785 cross the lake, islands 70 m across; and the causeways, 8 m
    // of bark on an embankment, from the public walk across the residents' shore, the water and the glade, and on
    islands: [{ x: 0, z: 1875, rx: 110, rz: 45, k: 1.7 }, { x: 785, z: 1875, r: 35, shore: 'none', kind: 'gladeisle', top: 0.7 }, { x: -785, z: 1875, r: 35, shore: 'none', kind: 'gladeisle', top: 0.7 }],
    causeways: [{ from: [785, 1736], to: [785, 2014], width: 8, kind: 'causeway', top: 0.7 }, { from: [-785, 1736], to: [-785, 2014], width: 8, kind: 'causeway', top: 0.7 }],
  }],
  waterLook: { body: [0.05, 0.07, 0.075], shallow: [0.14, 0.17, 0.15], deep: [0.025, 0.035, 0.045] },
  greens: GLADES,
  wall: null,
  paths: { step: 170, wander: 70, wscale: 220, skip: 0.3, width: 2.5, tex: 'bark', tint: [150, 128, 104], lamps: 0.12, axis: true, round: true, surf: 'wood' },
  light: {
    kNoon: 5200, kLow: 2900, tint: '#eef1e6',
    glowSky: [0.42, 0.5, 0.46], glowGround: [0.1, 0.12, 0.09],
    haze: { color: '#8a9a84', dist: 2600, amount: 0.35, lift: 0.2 },
    far: { tint: '#8a9a84', mix: 0.12 },
  },
  zone: { name: 'The Hollow', sub: 'Sloe · the silent wood · walk it silent', place: 'hollow' },
  // you arrive on the west causeway, where the axial ride at x = 785 crosses the lake, looking anti along the water to the
  // yew island, with the round ride climbing beyond it until it stands on end (section 6, the one big view)
  // (the lake glade's pavilion is the silent wood's, lm_wood_glade.js: px, pz is it, and the spawn its anti step)
  spawn: { x: 797.4, z: 1875.4, yaw: -Math.PI / 2, px: 801, pz: 1875 },
  reserve: [{ x: 0, z: 1875, r: 140, name: 'the yew island' }],
  pavilion: { tints: ['#2f3d36', '#4a4f6b', '#5f5044'], stone: '#dcdccf', roof: '#2e3438' },
  // at lamp-night only the glade lamps show: eighteen dim warm points (section 7, "Looking up")
  features: GLADES.map((g) => ({ kind: 'lamps', x: g.x, z: g.z, n: 6, r: 30, K: 2700, power: 0.6 })).concat(
    [785, -785].map((x) => ({ kind: 'lamps', x, z: 1875, n: 6, r: 30, K: 2700, power: 0.6 })),
    // a talk hut on the anti edge of every glade (lm_wood_huts.js); the west lake glade's is the landmark's own
    GLADES.map((g) => ({ kind: 'sloe-talkhut', x: g.x, z: g.z, r: g.r })), [{ kind: 'sloe-talkhut', x: -785, z: 1875, r: 35 }]),
};
