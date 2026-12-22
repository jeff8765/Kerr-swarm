// Chervil's region looks (src/world/look.js for the shape of a look), from content/drums/chervil.md, sections 2 and 3.
// Ringside has none: it is Chervil as first built (the base tables in src/places/street_parts.js, src/city/court.js and
// src/city/lots.js), so Candlewick and every block near it look exactly as they always have. Chervil keeps no drum-wide
// look either, for the same reason: every region below is laid over Chervil's own first tables.

// The Sittings: Chervil faded by use. Biscuit plaster, sage where the teal was, softer clay, an even white overcast in
// the courts and nobody painting it. 3,000 K at 14.
export const SITTINGS = {
  fin: [
    { mat: 'plaster', tint: '#d9c3a0', dado: { h: 1.0, mat: 'tile', tint: '#7f9a86' }, trim: '#efe6d2', door: '#4a5e7a', curtain: '#efe6d2' },
    { mat: 'paint', tint: '#e4d8c2', dado: { h: 0.95, mat: 'tile', tint: '#7f9a86' }, trim: '#4a5e7a', door: '#b0684a', curtain: '#d9c3a0' },
    { mat: 'plaster', tint: '#d2bc98', dado: { h: 1.1, mat: 'wood', tint: '#8a6a50' }, trim: '#efe6d2', door: '#4a5e7a', curtain: '#b8743f' },
    { mat: 'paint', tint: '#ddd0b6', dado: null, trim: '#3c4a5e', door: '#b0684a', curtain: '#efe6d2' },
    { mat: 'plaster', tint: '#e0cfb0', dado: { h: 1.0, mat: 'tile', tint: '#9aae9c' }, trim: '#efe6d2', door: '#5f7f9a', curtain: '#e0b04a' },
  ],
  shop: [
    { wall: '#efe6d2', dado: '#7f9a86', floor: ['terrazzo', '#cbbfa8'], frame: '#3c4a5e', plinth: '#4a5e7a', awning: ['#b8743f', '#f1e6cf'], sign: ['#3c4a5e', '#f1e6cf', '#b8743f'] },
    { wall: '#e4d8c2', dado: '#4a5e7a', floor: ['speckle', '#bdb4a4'], frame: '#3c4a5e', plinth: '#7f9a86', awning: ['#7f9a86', '#f1e6cf'], sign: ['#3c4a5e', '#f1e6cf', '#e0b04a'] },
    { wall: '#f1e6cf', dado: '#b0684a', floor: ['terrazzo', '#c4b8a0'], frame: '#4a3a30', plinth: '#b0684a', awning: ['#b8743f', '#efe6d2'], sign: ['#3c4a5e', '#efe6d2', '#b0684a'] },
  ],
  court: [
    { field: '#cfc3a8', band: '#7f9a86', runner: '#b8743f', slab: '#e8dfcc', rail: '#3c4a5e', ceilA: '#f6f2ea', ceilB: '#e8eef2', sky: '#f4f2ec', ground: '#cdc3ac', stall: '#4a5e7a' },
    { field: '#d4c9b0', band: '#4a5e7a', runner: '#7f9a86', slab: '#ece4d2', rail: '#3c4a5e', ceilA: '#f4f2ee', ceilB: '#eaeef0', sky: '#f2f2ee', ground: '#d0c6b0', stall: '#b0684a' },
  ],
  felt: ['#7f9a86', '#4a5e7a', '#b8743f', '#d9c3a0'],
  lantern: ['#efe6d2', '#e0b04a', '#7f9a86'],
  cloth: ['#7f9a86', '#b8743f', '#4a5e7a', '#e0b04a', '#efe6d2', '#8a2f3c'],
  flags: ['#b8743f', '#7f9a86', '#efe6d2', '#4a5e7a'],
  street: { floor: 'terrazzo', runnerMat: 'speckle', courtFloor: 'terrazzo', surf: 'tile',
    beam: '#8a5a44', rivet: '#6a4434', ceiling: '#c4b9a4', stringer: '#9a9080', border: '#7f9a86', brass: '#a8915a', cord: '#e4d8c2', shade: '#4a5e66',
    K: 3000, power: 14, glowSky: '#fbebd2', glowGround: '#b8a488', bunting: false, cloth: true, lanterns: false, festive: false },
  lamp: { K: 150, power: 1.0 },
};

// The Lidworks: copper, tin and clay, the street a workshop's. Deckplate underfoot, glaze green dados, the brightest
// and coldest streets in the drum for close work. 3,600 K at 18.
export const LIDWORKS = {
  fin: [
    { mat: 'block', tint: '#a7aaa4', dado: { h: 1.1, mat: 'tile', tint: '#4f7f6a' }, trim: '#e2d6c0', door: '#b06a3b', curtain: '#d6d2c8' },
    { mat: 'brushed', tint: '#c2b8a8', dado: null, trim: '#2f4f44', door: '#9a5f45', curtain: '#e2d6c0' },
    { mat: 'panel', tint: '#b4b0a6', dado: { h: 1.0, mat: 'tile', tint: '#4f7f6a' }, trim: '#e2d6c0', door: '#b06a3b', curtain: '#c9a46a' },
    { mat: 'block', tint: '#9ea19b', dado: { h: 0.9, mat: 'wood', tint: '#5b4636' }, trim: '#e2d6c0', door: '#9a5f45', curtain: '#d6d2c8' },
    { mat: 'brushed', tint: '#c9c0b0', dado: { h: 1.2, mat: 'tile', tint: '#2f4f44' }, trim: '#b06a3b', door: '#2f4f44', curtain: '#e0a46a' },
  ],
  shop: [
    { wall: '#d6d2c8', dado: '#4f7f6a', floor: ['deckplate', '#6f6a62'], frame: '#2f4f44', plinth: '#5b4636', awning: ['#b06a3b', '#d6d2c8'], sign: ['#2f4f44', '#e0a46a', '#b06a3b'] },
    { wall: '#c2b8a8', dado: '#b06a3b', floor: ['concrete', '#9c968c'], frame: '#5b4636', plinth: '#4f7f6a', awning: ['#d6d2c8', '#b06a3b'], sign: ['#2f4f44', '#e2d6c0', '#e0a46a'] },
    { wall: '#e2d6c0', dado: '#9a5f45', floor: ['tile', '#a8a296'], frame: '#3e4a44', plinth: '#9a5f45', awning: ['#b06a3b', '#d6d2c8'], sign: ['#5b4636', '#e0a46a', '#4f7f6a'] },
  ],
  court: [
    { field: '#bdb6a8', band: '#4f7f6a', runner: '#b06a3b', slab: '#d6d2c8', rail: '#5b4636', ceilA: '#f8f6f0', ceilB: '#eef0ea', sky: '#f4f4f0', ground: '#b4aea0', stall: '#b06a3b' },
    { field: '#b4aea2', band: '#b06a3b', runner: '#4f7f6a', slab: '#cdc8bc', rail: '#3e4a44', ceilA: '#f6f6f2', ceilB: '#f0eee4', sky: '#f2f2ec', ground: '#aca69a', stall: '#2f4f44' },
  ],
  felt: ['#4f7f6a', '#5b4636', '#b06a3b', '#a7aaa4'],
  lantern: ['#f8f6f0', '#e0a46a'],
  cloth: ['#b06a3b', '#d6d2c8', '#4f7f6a', '#9a5f45'],
  flags: ['#b06a3b', '#d6d2c8', '#2f4f44'],
  street: { floor: 'deckplate', runnerMat: 'concrete', courtFloor: 'concrete', surf: 'metal',
    beam: '#5b4636', rivet: '#3e3028', ceiling: '#c8c4ba', stringer: '#8a867c', border: '#4f7f6a', brass: '#b06a3b', cord: '#d6d2c8', shade: '#3e4a44',
    K: 3600, power: 18, glowSky: '#f2f2ec', glowGround: '#9c968c', bunting: false, cloth: false, lanterns: false, festive: false },
  lamp: { K: 600, power: 1.1 },
};

// The Small Tables: domestic, a different colour on every door, curtains, planks and rush, and a low warm lamp so that
// the windows do most of the lighting after six. 2,700 K at 11.
export const SMALLTABLES = {
  fin: [
    { mat: 'plaster', tint: '#ece4d4', dado: { h: 1.0, mat: 'tile', tint: '#5d7fa3' }, trim: '#3e3a34', door: '#5d7fa3', curtain: '#e6c35c' },
    { mat: 'wood', tint: '#c9a87c', dado: null, trim: '#3e3a34', door: '#6d7f4a', curtain: '#9ab3cc' },
    { mat: 'plaster', tint: '#e6dcc8', dado: { h: 1.0, mat: 'tile', tint: '#5d7fa3' }, trim: '#3e3a34', door: '#e6c35c', curtain: '#9ab3cc' },
    { mat: 'plaster', tint: '#ece4d4', dado: { h: 0.9, mat: 'wood', tint: '#8a6a48' }, trim: '#3e3a34', door: '#7a4a5c', curtain: '#e6c35c' },
    { mat: 'wood', tint: '#bf9c70', dado: { h: 1.0, mat: 'tile', tint: '#9ab3cc' }, trim: '#f2efe8', door: '#f2efe8', curtain: '#e6c35c' },
  ],
  shop: [
    { wall: '#f4ecd8', dado: '#5d7fa3', floor: ['planks', '#b08a5e'], frame: '#3e3a34', plinth: '#5d7fa3', awning: ['#5d7fa3', '#ece4d4'], sign: ['#4d5f34', '#f4ecd8', '#e6c35c'] },
    { wall: '#ece4d4', dado: '#6d7f4a', floor: ['rush', '#c8b48a'], frame: '#3e3a34', plinth: '#6d7f4a', awning: ['#5d7fa3', '#ece4d4'], sign: ['#4d5f34', '#f4ecd8', '#9ab3cc'] },
    { wall: '#efe6d4', dado: '#7a4a5c', floor: ['planks', '#a87e54'], frame: '#4a3a30', plinth: '#7a4a5c', awning: ['#e6c35c', '#f2efe8'], sign: ['#3e3a34', '#f4ecd8', '#e6c35c'] },
  ],
  court: [
    { field: '#d4c8ae', band: '#5d7fa3', runner: '#e6c35c', slab: '#ece4d4', rail: '#3e3a34', ceilA: '#fff2dc', ceilB: '#ffe6c0', sky: '#fff0d8', ground: '#cdbfa4', stall: '#6d7f4a' },
    { field: '#cfc2a6', band: '#6d7f4a', runner: '#5d7fa3', slab: '#e6dcc8', rail: '#3e3a34', ceilA: '#fff0d4', ceilB: '#ffe2b8', sky: '#ffecd0', ground: '#c8baa0', stall: '#7a4a5c' },
  ],
  felt: ['#5d7fa3', '#e6c35c', '#6d7f4a', '#7a4a5c'],
  lantern: ['#ffe0a8', '#e6c35c', '#9ab3cc'],
  cloth: ['#e6c35c', '#9ab3cc', '#5d7fa3', '#f2efe8', '#6d7f4a'],
  flags: ['#5d7fa3', '#e6c35c', '#f2efe8'],
  street: { floor: 'planks', runnerMat: 'rush', courtFloor: 'planks', surf: 'wood',
    beam: '#6d5440', rivet: '#4a382a', ceiling: '#d2c6ae', stringer: '#a89880', border: '#5d7fa3', brass: '#b89a5a', cord: '#ece4d4', shade: '#3e5068',
    K: 2700, power: 11, glowSky: '#ffe2b8', glowGround: '#a88a64', glow: 0.2, bunting: false, cloth: true, lanterns: false, festive: false },
  lamp: { K: -150, power: 0.95 },
};

// The Lent Decks: lent grey and loan blue, Margin green doors, paper lamps the couples hang themselves, speckle and
// concrete underfoot; dim and cool by vote, for cheapness. 3,400 K at 10, the courts at about half.
export const LENT = {
  fin: [
    { mat: 'paint', tint: '#8d8f96', dado: { h: 1.0, mat: 'tile', tint: '#3e5470' }, trim: '#d8d4cc', door: '#5f9e8f', curtain: '#f2d9a0' },
    { mat: 'block', tint: '#a3a19a', dado: null, trim: '#3a2a40', door: '#4a3550', curtain: '#e8a07a' },
    { mat: 'paint', tint: '#969aa0', dado: { h: 1.1, mat: 'panel', tint: '#3e5470' }, trim: '#d8d4cc', door: '#c9a23a', curtain: '#a8d0c8' },
    { mat: 'block', tint: '#9a9890', dado: { h: 0.9, mat: 'tile', tint: '#5f9e8f' }, trim: '#d8d4cc', door: '#4a3550', curtain: '#f2d9a0' },
    { mat: 'paint', tint: '#84868e', dado: { h: 1.0, mat: 'wood', tint: '#4a4650' }, trim: '#c9a23a', door: '#5f9e8f', curtain: '#e8a07a' },
  ],
  shop: [
    { wall: '#cfcbc4', dado: '#3e5470', floor: ['speckle', '#8f8a84'], frame: '#3a2a40', plinth: '#3e5470', awning: ['#3e5470', '#cfcbc4'], sign: ['#3a2a40', '#efe6d8', '#5f9e8f'] },
    { wall: '#bdbab2', dado: '#5f9e8f', floor: ['concrete', '#9a958c'], frame: '#2f3a48', plinth: '#4a3550', awning: ['#3e5470', '#cfcbc4'], sign: ['#3a2a40', '#efe6d8', '#c9a23a'] },
    { wall: '#d8d4cc', dado: '#4a3550', floor: ['carpet', '#5a4a5a'], frame: '#3a2a40', plinth: '#c9a23a', awning: ['#5f9e8f', '#cfcbc4'], sign: ['#3e5470', '#efe6d8', '#e8a07a'] },
  ],
  court: [
    { field: '#a9a69c', band: '#5f9e8f', runner: '#c9a23a', slab: '#bdbab2', rail: '#3a2a40', ceilA: '#c8ccd2', ceilB: '#b8c2cc', sky: '#b4b8c0', ground: '#9e9b92', stall: '#5f9e8f' },
    { field: '#a29f96', band: '#3e5470', runner: '#e8a07a', slab: '#b6b3ac', rail: '#3a2a40', ceilA: '#c4c8d0', ceilB: '#bcc6d0', sky: '#b0b6be', ground: '#98958c', stall: '#4a3550' },
  ],
  felt: ['#3e5470', '#4a3550', '#5f9e8f', '#c9a23a'],
  lantern: ['#f2d9a0', '#e8a07a', '#a8d0c8'],
  cloth: ['#3e5470', '#5f9e8f', '#c9a23a', '#4a3550', '#e8a07a'],
  flags: ['#5f9e8f', '#c9a23a', '#4a3550', '#d8d4cc'],
  street: { floor: 'concrete', runnerMat: 'speckle', courtFloor: 'concrete', surf: 'stone',
    beam: '#4a4650', rivet: '#2f2c34', ceiling: '#8a8a8e', stringer: '#5a5862', border: '#3e5470', brass: '#9a8a62', cord: '#d8d4cc', shade: '#2f3a48',
    K: 3400, power: 10, glowSky: '#d4d8e0', glowGround: '#7a7870', glow: 0.12, bunting: false, cloth: false, lanterns: true, festive: false },
  lamp: { K: 400, power: 0.85 },
};

// Lamplough: the colours of a dawn painted on purpose (Oona's River dawn: bruise, rose, apricot, far-bank gold), gel-
// tinted ceilings and the brightest courts in the drum. 2,900 K at 13 in the street.
export const LAMPLOUGH = {
  fin: [
    { mat: 'plaster', tint: '#f3e2b8', dado: { h: 1.0, mat: 'tile', tint: '#3d2a3f' }, trim: '#fff1d0', door: '#8a4f6a', curtain: '#e3925f' },
    { mat: 'paint', tint: '#e4b0a0', dado: { h: 1.1, mat: 'mosaic', tint: '#8a4f6a' }, trim: '#fff1d0', door: '#3d2a3f', curtain: '#fff1d0' },
    { mat: 'plaster', tint: '#e8b48a', dado: { h: 1.0, mat: 'tile', tint: '#3d2a3f' }, trim: '#fff1d0', door: '#e3925f', curtain: '#f6d68a' },
    { mat: 'paint', tint: '#f0d0b0', dado: { h: 0.9, mat: 'mosaic', tint: '#8a4f6a' }, trim: '#3d2a3f', door: '#8a4f6a', curtain: '#fff1d0' },
    { mat: 'plaster', tint: '#ecc6a8', dado: null, trim: '#5a3a48', door: '#e3925f', curtain: '#e4b0a0' },
  ],
  shop: [
    { wall: '#fff1d0', dado: '#8a4f6a', floor: ['terrazzo', '#e2d2b8'], frame: '#3d2a3f', plinth: '#8a4f6a', awning: ['#e3925f', '#fff1d0'], sign: ['#3d2a3f', '#f6d68a', '#e3925f'] },
    { wall: '#f3e2b8', dado: '#3d2a3f', floor: ['glaze', '#c98a6a'], frame: '#5a3a48', plinth: '#3d2a3f', awning: ['#e3925f', '#fff1d0'], sign: ['#3d2a3f', '#fff1d0', '#e4b0a0'] },
    { wall: '#f6e4cc', dado: '#e3925f', floor: ['terrazzo', '#e8d6bc'], frame: '#4a2f40', plinth: '#e3925f', awning: ['#8a4f6a', '#fff1d0'], sign: ['#8a4f6a', '#f6d68a', '#fff1d0'] },
  ],
  court: [
    { field: '#e6d6b4', band: '#8a4f6a', runner: '#e3925f', slab: '#f3e2b8', rail: '#3d2a3f', ceilA: '#fff1d0', ceilB: '#ffd0b0', sky: '#fff4e0', ground: '#e2d0b0', stall: '#8a4f6a' },
    { field: '#ead8bc', band: '#e3925f', runner: '#8a4f6a', slab: '#f6e8cc', rail: '#5a3a48', ceilA: '#fff6e0', ceilB: '#ffc4a8', sky: '#fff0dc', ground: '#e6d2b4', stall: '#3d2a3f' },
    { field: '#e4d2b8', band: '#3d2a3f', runner: '#e4b0a0', slab: '#f0dcc4', rail: '#3d2a3f', ceilA: '#fff0d8', ceilB: '#f4c0c8', sky: '#ffeee0', ground: '#e0ccb4', stall: '#e3925f' },
  ],
  felt: ['#8a4f6a', '#3d2a3f', '#e3925f', '#f3e2b8'],
  lantern: ['#fff1d0', '#e3925f', '#f6d68a'],
  cloth: ['#e3925f', '#8a4f6a', '#f6d68a', '#3d2a3f', '#e4b0a0', '#6b8f4e'],
  flags: ['#3d2a3f', '#8a4f6a', '#e3925f', '#f6d68a', '#fff1d0'],
  street: { floor: 'terrazzo', runnerMat: 'glaze', courtFloor: 'terrazzo', surf: 'tile',
    beam: '#5a3a48', rivet: '#3d2a3f', ceiling: '#e8d0b8', stringer: '#b89880', border: '#8a4f6a', brass: '#d4a85a', cord: '#fff1d0', shade: '#4a2f40',
    K: 2900, power: 13, glowSky: '#ffd8b8', glowGround: '#c89878', bunting: false, cloth: true, lanterns: false, festive: false },
  lamp: { K: 50, power: 1.05 },
};

// The Aprons: warm, bright, carpeted and slow. Apron white and oak, aunt blue and plum, felt hung in both, and the
// brightest lamps in the drum for old eyes. 2,800 K at 19.
export const APRONS = {
  fin: [
    { mat: 'plaster', tint: '#efeae0', dado: { h: 1.0, mat: 'tile', tint: '#2e4a6b' }, trim: '#d8c8a8', door: '#2e4a6b', curtain: '#c9b48a' },
    { mat: 'wood', tint: '#a8794f', dado: null, trim: '#d8c8a8', door: '#6a3b4f', curtain: '#efe2c6' },
    { mat: 'plaster', tint: '#e8e0d2', dado: { h: 1.1, mat: 'felt', tint: '#6a3b4f' }, trim: '#3a2a24', door: '#5a6e5a', curtain: '#c9b48a' },
    { mat: 'plaster', tint: '#efeae0', dado: { h: 0.9, mat: 'wood', tint: '#a8794f' }, trim: '#2e4a6b', door: '#6a3b4f', curtain: '#d8c8a8' },
    { mat: 'wood', tint: '#b88a5e', dado: { h: 1.0, mat: 'tile', tint: '#2e4a6b' }, trim: '#efeae0', door: '#2e4a6b', curtain: '#c9b48a' },
  ],
  shop: [
    { wall: '#efe2c6', dado: '#2e4a6b', floor: ['carpet', '#7a4a4a'], frame: '#3a2a24', plinth: '#2e4a6b', awning: ['#6a3b4f', '#efe2c6'], sign: ['#2e4a6b', '#f2e6cc', '#8c8c86'] },
    { wall: '#efeae0', dado: '#6a3b4f', floor: ['planks', '#9a7450'], frame: '#5a3a2a', plinth: '#6a3b4f', awning: ['#6a3b4f', '#efe2c6'], sign: ['#2e4a6b', '#f2e6cc', '#c4a060'] },
    { wall: '#e8dcc4', dado: '#5a6e5a', floor: ['carpet', '#6a4a52'], frame: '#3a2a24', plinth: '#5a6e5a', awning: ['#2e4a6b', '#efe2c6'], sign: ['#6a3b4f', '#f2e6cc', '#8c8c86'] },
  ],
  court: [
    { field: '#d6c8ac', band: '#2e4a6b', runner: '#6a3b4f', slab: '#efe2c6', rail: '#3a2a24', ceilA: '#fff4e2', ceilB: '#ffe8c8', sky: '#fff2e0', ground: '#d2c4a8', stall: '#2e4a6b' },
    { field: '#d2c4a6', band: '#6a3b4f', runner: '#2e4a6b', slab: '#ebdcc0', rail: '#3a2a24', ceilA: '#fff2de', ceilB: '#ffe4c0', sky: '#fff0dc', ground: '#cec0a2', stall: '#6a3b4f' },
  ],
  felt: ['#6a3b4f', '#2e4a6b', '#8c8c86', '#c9b48a'],
  lantern: ['#ffe8c0', '#c9b48a'],
  cloth: ['#6a3b4f', '#2e4a6b', '#efe2c6', '#5a6e5a'],
  flags: ['#2e4a6b', '#efe2c6', '#6a3b4f'],
  street: { floor: 'planks', runnerMat: 'carpet', courtFloor: 'planks', surf: 'felt',
    beam: '#5a3a2a', rivet: '#3a2418', ceiling: '#e2d6c0', stringer: '#b8a488', border: '#2e4a6b', brass: '#c4a060', cord: '#efe2c6', shade: '#2e3e50',
    K: 2800, power: 19, glowSky: '#ffecd0', glowGround: '#b89c78', glow: 0.22, bunting: false, cloth: false, lanterns: false, festive: false },
  lamp: { K: -100, power: 1.15 },
};
