// The kinds of ground a Hollow can be made of, and the kinds of tree that grow there. Chervil's are the first eleven
// kinds and the first four trees, with the values its land always had; the rest are for the other drums. A drum's
// profile (PROFILE.hollow.kinds, .trees) changes any of them or adds its own: see src/drums/README.md, "The Hollow".
//
// A kind:  tex      ground texture (any material: grass, soil, sand, gravel, stone, bark, concrete, terrazzo ...)
//          tint     [r, g, b] bytes (or '#hex') laid over the texture
//          tints    several tints: the kind is drawn in strips or patches of them (fields, dye gardens); see strips
//          texs     a texture for each of the tints (else every strip has tex): young crop on grass, stubble on sand
//          strips   { w: metres, along: 'x' | 'z', gap: metres of bare soil between strips, gapTint } or { patch: metres }
//          tree     tree density 0..1, or [base, amount]: base + amount x a slow noise (0..1)
//          clump    [threshold, density]: where the slow noise is above threshold the density is this (clumps on a lawn)
//          trees    [[tree name, weight], ...]: which trees grow there
//          size     [base, amount]: a tree's scale is base + amount x (0..1)
//          rows     true: trees stand in straight rows on the 7 m tree grid (orchards)
//          cover    how much of the ground the canopy hides from afar per unit of density (0.8)
//          canopy   [r, g, b] linear: the trees' colour from afar (else made from the trees' own colours)
//          surf     what feet sound on: grass, gravel, sand, stone, wood, water
//          noPath   true: the walks do not cross it (water, paving)
//          steps    metres: the ground is cut into level terraces this tall (terraced fields)
//          glow     0..255: night lights on it from afar (the plaza at the foot of a wall)
export const BIOME = { LAWN: 0, ORCHARD: 1, WOOD: 2, LAKE: 3, BEACH: 4, PATH: 5, MEADOW: 6, GREEN: 7, PLAZA: 8, GROUND: 9, GARDEN: 10,
  HEATH: 11, FIELD: 12, MOSS: 13, ROCK: 14, SAND: 15, PAVED: 16, QUAY: 17, SCRUB: 18, BOG: 19, WATER: 3 };

// the canopy of Chervil's park trees and of its dim woods, from afar (linear)
export const CANOPY = [0.045, 0.125, 0.028], CANOPY_WOOD = [0.03, 0.085, 0.028];

export const KIND_DEFAULTS = {
  lawn:    { id: 0, tex: 'grass', tint: [255, 255, 255], tree: 0.015, clump: [0.72, 0.25], trees: [['park', 1]], size: [0.9, 0.7] },
  orchard: { id: 1, tex: 'grass', tint: [205, 232, 200], tree: 1, rows: true, trees: [['apple', 1]], size: [0.85, 0.3], cover: 0.62 },
  wood:    { id: 2, tex: 'soil', tint: [200, 215, 170], tree: [0.55, 0.35], trees: [['bamboo', 0.3], ['birch', 0.7]], size: [0.8, 0.6], canopy: CANOPY_WOOD },
  lake:    { id: 3, tex: 'sand', tint: [200, 200, 180], surf: 'water', noPath: true },
  beach:   { id: 4, tex: 'sand', tint: [255, 255, 255], surf: 'sand' },
  path:    { id: 5, tex: 'gravel', tint: [235, 222, 200], surf: 'gravel' },
  meadow:  { id: 6, tex: 'grass', tint: [255, 240, 190], tree: 0.03, trees: [['park', 1]] },
  green:   { id: 7, tex: 'grass', tint: [235, 255, 215] },
  plaza:   { id: 8, tex: 'stone', tint: [214, 204, 188], surf: 'stone', noPath: true, glow: 200 },
  ground:  { id: 9, tex: 'soil', tint: [255, 255, 255] },
  garden:  { id: 10, tex: 'grass', tint: [220, 240, 200], tree: 0.04, trees: [['shrub', 0.7], ['poplar', 0.3]], size: [0.8, 0.4] },
  heath:   { id: 11, tex: 'grass', tint: [205, 150, 140], tree: 0.02, clump: [0.75, 0.12], trees: [['shrub', 0.75], ['bare', 0.25]], size: [0.7, 0.6] },
  field:   { id: 12, tex: 'grass', tints: [[205, 240, 150], [255, 236, 160], [250, 214, 140], [225, 200, 160], [180, 225, 130]], texs: ['grass', 'grass', 'sand', 'soil', 'grass'], strips: { w: 14, along: 'x', len: 60, gap: 1.4, gapTint: [150, 120, 95] }, tree: 0 },
  moss:    { id: 13, tex: 'grass', tint: [150, 175, 120], tree: 0.01, trees: [['bare', 1]] },
  rock:    { id: 14, tex: 'stone', tint: [150, 144, 138], surf: 'stone', tree: 0.004, trees: [['shrub', 1]] },
  sand:    { id: 15, tex: 'sand', tint: [255, 248, 230], surf: 'sand', tree: 0.004, trees: [['palm', 1]] },
  paved:   { id: 16, tex: 'stone', tint: [222, 214, 198], surf: 'stone', noPath: true, glow: 120 },
  quay:    { id: 17, tex: 'stone', tint: [200, 190, 172], surf: 'stone', noPath: true, glow: 160 },
  scrub:   { id: 18, tex: 'soil', tint: [235, 225, 190], tree: 0.12, trees: [['shrub', 0.8], ['conifer', 0.2]], size: [0.6, 0.7] },
  bog:     { id: 19, tex: 'soil', tint: [150, 160, 120], tree: 0.01, trees: [['bare', 1]] },
};

// A tree:  shape    apple | broad | birch | bamboo (Chervil's four) | conifer | poplar | palm | shrub | bare
//          crown    '#hex' the solid mass of the crown;  leaf  '#hex' the leaf cards round it;  bark  '#hex'
//          far      '#hex' the crown of the simple model drawn far off;  fruit  '#hex' or null (apples and the like)
//          h        height multiplier (1);  w  width of the crown (1)
//          canopy   [r, g, b] linear, its colour from afar (made from crown if left out)
export const TREE_DEFAULTS = {
  apple:   { shape: 'apple', crown: '#b9d6a0', leaf: '#ffffff', bark: '#7a6652', barkFar: '#8a7a68', far: '#c4e0a8', fruit: '#b3261e', canopy: CANOPY },
  park:    { shape: 'broad', crown: '#a9c890', leaf: '#eaf7da', bark: '#ffffff', barkFar: '#8a7a68', far: '#b4d298', canopy: CANOPY },
  birch:   { shape: 'birch', crown: '#cfe0a0', leaf: '#f4ffd0', bark: '#e8e4d8', barkFar: '#e8e4d8', far: '#d6e6a8', canopy: CANOPY },
  bamboo:  { shape: 'bamboo', crown: '#8fa35a', leaf: '#e6f2c0', far: '#a9c07a', canopy: CANOPY },
  conifer: { shape: 'conifer', crown: '#5f7d52', leaf: '#d4e6bc', bark: '#6b5444', far: '#6c8c5c' },
  yew:     { shape: 'conifer', crown: '#3f5a3c', leaf: '#b8cca4', bark: '#5a4436', far: '#4a6646', h: 0.7, w: 1.5 },
  poplar:  { shape: 'poplar', crown: '#a8c48a', leaf: '#e8f5d0', bark: '#d8d2c0', far: '#b4cc98' },
  palm:    { shape: 'palm', crown: '#9cbc70', leaf: '#dcefb4', bark: '#9a8466', far: '#a4c47c' },
  fan:     { shape: 'palm', crown: '#8fb46c', leaf: '#d2e8a8', bark: '#8a7458', far: '#98bc74', fan: true, h: 0.45 },
  shrub:   { shape: 'shrub', crown: '#93ad78', leaf: '#dcecc4', bark: '#6b5a48', far: '#9cb684' },
  bare:    { shape: 'bare', crown: '#6e6458', bark: '#7a6e60', far: '#7a6e60', canopy: [0.05, 0.042, 0.034] },
};

// the average linear colour of each ground texture as the world shader shows it (texture x 1.25); unknown ones: stone's
export const TEX_AVG = { grass: [0.088, 0.18, 0.04], sand: [0.68, 0.62, 0.47], gravel: [0.5, 0.48, 0.43], stone: [0.62, 0.62, 0.62], soil: [0.3, 0.215, 0.155],
  bark: [0.26, 0.18, 0.12], concrete: [0.55, 0.55, 0.53], terrazzo: [0.62, 0.6, 0.57], tile: [0.7, 0.7, 0.68], mosaic: [0.55, 0.55, 0.55], planks: [0.42, 0.3, 0.2], plain: [0.75, 0.75, 0.75] };

// '#rrggbb' or [r, g, b] bytes -> [r, g, b] bytes
export function bytesOf(c, fallback) {
  if (Array.isArray(c)) return c;
  if (typeof c === 'string' && /^#?[0-9a-f]{6}$/i.test(c)) { const n = parseInt(c.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  return fallback;
}
export const linOf = (b) => Math.pow(b / 255, 2.2);
export const linRGB = (c) => { const b = bytesOf(c, [255, 255, 255]); return [linOf(b[0]), linOf(b[1]), linOf(b[2])]; };
