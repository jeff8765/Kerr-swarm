// Yarrow's Hollow, the school lawns (content/drums/yarrow.md section 7): a coppiced wood under the front wall and a high
// wood under the back, orchards of pear and quince inside them, the pavilion bands with herb beds, a paved walk at each
// edge of the lawns, more than two kilometres of lawns cut into eighty flying fields by twenty poplar walks along the
// axis and two cross walks round it, and a canal right round the middle. Fields as in src/drums/README.md "The Hollow".
// The engine sets the lift pavilions on its own 170 m grid; their colours are the design's.

const C = 9425;                      // the floor round (m)
const WALK = C / 20;                 // 471.25: twenty poplar walks, every 18 degrees, the first at x = 0
const ROW = 8;                       // a row of poplars each side of a walk's 8 m of gravel (wide enough to hold one of the 7 m tree rows)
const HEDGE = 2;                     // the beech hedge between fields, along the walks outside the poplars

// the flying fields: 1 to 20 the long front fields, 21 to 40 the short front fields by the canal, 41 to 60 the short back
// fields, 61 to 80 the long back fields; field n's middle round the floor is between walks k and k + 1
function fieldMiddle(n) {
  const k = (n - 1) % 20, band = Math.floor((n - 1) / 20);
  let x = WALK * (k + 0.5); if (x > C / 2) x -= C;
  const z = [1156, 1692, 2058, 2594][band];
  return { x, z };
}
const RING = fieldMiddle(31);

export const HOLLOW = {
  seed: 31, relief: 0.35, base: 'lawn',
  kinds: {
    // the school lawns: mown, no trees; strips of two greens where the mowers turned
    lawn: { tex: 'grass', tint: [244, 252, 226], tints: [[244, 252, 226], [230, 246, 210]], texs: ['grass', 'grass'], strips: { w: 18, along: 'z', len: 120, gap: 0 }, tree: 0, clump: [2, 0], surf: 'grass' },
    // the front wood: hornbeam and beech coppiced in seven-year cants, so it is low and patchy
    coppice: { like: 'wood', tex: 'grass', tint: [214, 226, 184], tree: [0.45, 0.35], trees: [['hornbeam', 0.55], ['beech', 0.45]], size: [0.7, 0.45], cover: 1.0, canopy: [0.05, 0.09, 0.03] },
    // the back wood: ash and cherry high wood, never coppiced
    highwood: { like: 'wood', tex: 'bark', tint: [214, 214, 190], tree: [0.62, 0.25], trees: [['ash', 0.6], ['cherry', 0.4]], size: [1.1, 0.4], cover: 1.3, canopy: [0.035, 0.07, 0.025] },
    // pear and quince in rows, grass between
    orchard: { tex: 'grass', tint: [220, 238, 206], tree: 0.9, rows: true, trees: [['pear', 0.55], ['quince', 0.45]], size: [0.85, 0.2] },
    // the herb beds between the pavilions
    herbs: { like: 'garden', tex: 'soil', tint: [236, 226, 200], tints: [[236, 226, 200], [214, 238, 190], [236, 246, 206]], texs: ['soil', 'grass', 'grass'], strips: { w: 3, along: 'x', len: 12, gap: 0.8, gapTint: [214, 200, 176] }, tree: 0, noPath: true },
    // the paved walks at the lawns' edges
    walk: { like: 'paved', tex: 'stone', tint: [236, 230, 216], tree: 0, surf: 'stone' },
    // a poplar walk's rows, and the hedge outside them
    poplarrow: { tex: 'grass', tint: [236, 246, 218], tree: 1, rows: true, trees: [['poplar', 1]], size: [1.0, 0.15] },
    hedge: { tex: 'soil', tint: [214, 204, 180], tree: 1, trees: [['beechhedge', 1]], size: [0.7, 0.1], cover: 0.8 },
    // the canal's grass banks and towpaths
    bank: { tex: 'grass', tint: [240, 250, 224], tree: 0, clump: [2, 0], surf: 'grass' },
  },
  trees: {
    hornbeam: { like: 'park', crown: '#9cbc80', leaf: '#e6f2d2', far: '#a2c086', h: 0.8, w: 0.9 },
    beech: { like: 'park', crown: '#94b474', leaf: '#e2f0cc', far: '#9ab87c', h: 1.0, w: 1.0 },
    ash: { like: 'park', crown: '#a8c88c', leaf: '#eef6dc', far: '#acc890', h: 1.25, w: 1.0 },
    cherry: { like: 'apple', crown: '#b0c48c', leaf: '#ffffff', far: '#b4c890', fruit: null, h: 1.15, w: 0.9 },
    pear: { like: 'apple', crown: '#c2d896', leaf: '#ffffff', far: '#c4daa0', fruit: '#d6be3c', h: 1.0, w: 0.8 },
    quince: { like: 'apple', crown: '#c8d690', leaf: '#ffffff', far: '#cad89a', fruit: '#e2c23a', h: 0.8, w: 0.8 },
    beechhedge: { like: 'shrub', crown: '#8ca870', leaf: '#d8e8c0', bark: '#6b5a48', far: '#94ae78', h: 0.55, w: 0.9 },
  },
  ends: [
    { kind: 'coppice', depth: 400, wobble: 30, at: 'front' },
    { kind: 'highwood', depth: 400, wobble: 30, at: 'back' },
    { kind: 'orchard', depth: 740, wobble: 0 },
  ],
  patchwork: null,
  areas: [
    // the pavilion bands, herb beds between the pavilions
    { kind: 'herbs', z: [740, 772] }, { kind: 'herbs', z: [2978, 3010] },
    // the paved walks, 20 m each
    { kind: 'walk', z: [772, 792] }, { kind: 'walk', z: [2958, 2978] },
    // the twenty poplar walks along the axis: a row of poplars each side, beech hedges outside them
    { kind: 'hedge', x: [-4 - ROW - HEDGE, -4 - ROW], z: [792, 2958], every: [WALK, 0] },
    { kind: 'hedge', x: [4 + ROW, 4 + ROW + HEDGE], z: [792, 2958], every: [WALK, 0] },
    { kind: 'poplarrow', x: [-4 - ROW, -4], z: [400, 3350], every: [WALK, 0] },
    { kind: 'poplarrow', x: [4, 4 + ROW], z: [400, 3350], every: [WALK, 0] },
    // the canal's banks and towpaths, 3 m of grass and a towpath each side
    { kind: 'bank', z: [1857, 1893] },
  ],
  water: [{ kind: 'canal', z: 1875, width: 20, edge: 'stone', name: 'the canal' }],
  waterLook: { body: [0.06, 0.1, 0.11], shallow: [0.16, 0.22, 0.2], deep: [0.03, 0.05, 0.06] },
  // the Ring on field 31, 32 m across, a green of its own
  greens: [{ x: RING.x, z: RING.z, r: 30, kind: 'green', flatten: 1, margin: 0, name: 'the Ring, field 31', place: 'yarrow-kites-ring' }],
  wall: { kind: 'walk', depth: 18 },
  // the poplar walks every 471 m round (x0 = 0), and the cross walks round the floor at z = 1,520 and 2,230 (z0 + 710k)
  paths: { step: [WALK, 710], x0: 0, z0: 100, wander: 0, skip: 0, width: 8, tex: 'gravel', tint: [232, 222, 200], lamps: 0.5, axis: true, round: true, surf: 'gravel' },
  light: {
    kNoon: 5800, kLow: 2700, tint: '#f6f8f4',
    glowSky: [0.5, 0.56, 0.6], glowGround: [0.12, 0.14, 0.09],
    haze: { color: '#cfd8dc', dist: 4200, amount: 0.25, lift: 0.25 },
  },
  zone: { name: 'The Hollow', sub: 'Yarrow · the school lawns · an hour on the floor a day', place: 'hollow' },
  // you arrive on the front towpath just spinward of poplar walk 0 and its bridge, looking anti along the canal as it curves up
  // and round until it stands overhead (section 7, "The far bank")
  spawn: { x: 28, z: 1852, yaw: -1.95 },
  reserve: [{ x: RING.x, z: RING.z, r: 60, name: 'the Ring, field 31' }],
  pavilion: { tints: ['#b08552', '#2f6fb5', '#7c8a4a', '#c98a2b'], stone: '#e9e6dc', roof: '#f6fbff' },
};
