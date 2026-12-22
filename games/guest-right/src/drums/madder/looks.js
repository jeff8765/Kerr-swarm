// Madder: the looks of its six kinds of quarter (src/world/look.js), from the design's palette (content/drums/madder.md §2).
// A rinsed length: the pink every white goes after its first wash here, the reds off the vats, the grey of the root dust,
// and against them the blue of the people who will not wear red. No warm plaster, no teal, no brick, no ochre, no dark wood.
// The Vatcourts are madder red, crimson and vat steel on rinse pink, cold-lit and bright; the Rootyards dust grey and root
// brown with rose seams, dim; the Pegs rinse pink and rose with oxblood dados; the Waits rinse pink gone softer with leaf
// purple doors, warm and turned down at night; the Blues woad and indigo on unbleached with almost no red anywhere; the
// Swatches unbleached with every colour in small amounts, swatch cards along the walls like tiles, brightest of all.
//
// Rinse pink #f2ddd6 · Unbleached #ebe4d6 · Madder red #9a1c18 · Rose #d76a74 · Crimson #7c0822 · Oxblood #3a080e
// Root brown #4a2a22 · Dust grey #8c8580 · Weld #d9bd48 · Woad #5878b0 · Indigo #283a66 · Vat steel #8e9496
// Rate green #4a8a5c · Leaf purple #4a2a44 · Oat #cdbb9a

const OFF = { bunting: false, cloth: false, festive: false, lanterns: false };

export const VATS = {
  fin: [
    { mat: 'plaster', tint: '#f2ddd6', dado: { h: 1.0, mat: 'tile', tint: '#7c0822' }, trim: '#8e9496', door: '#9a1c18', curtain: '#ebe4d6' },
    { mat: 'paint', tint: '#eed4cc', dado: { h: 1.1, mat: 'paint', tint: '#3a080e' }, trim: '#f2ddd6', door: '#9a1c18', curtain: '#d76a74' },
    { mat: 'plaster', tint: '#f0d8d0', dado: { h: 0.9, mat: 'brushed', tint: '#8e9496' }, trim: '#7c0822', door: '#7c0822', curtain: '#f2ddd6' },
    { mat: 'tile', tint: '#f2e2dc', dado: { h: 1.2, mat: 'tile', tint: '#9a1c18' }, trim: '#8e9496', door: '#3a080e', curtain: '#ebe4d6' },
    { mat: 'paint', tint: '#ecd0c8', dado: null, trim: '#9a1c18', door: '#9a1c18', curtain: '#d76a74' },
  ],
  shop: [
    { wall: '#f2ddd6', dado: '#7c0822', floor: ['deckplate', '#8e9496'], frame: '#9a1c18', plinth: '#3a080e', awning: ['#9a1c18', '#f2ddd6'], sign: ['#7c0822', '#f2ddd6', '#d9bd48'] },
    { wall: '#efd6ce', dado: '#3a080e', floor: ['tile', '#c9b2ac'], frame: '#8e9496', plinth: '#7c0822', awning: ['#7c0822', '#ebe4d6'], sign: ['#7c0822', '#ebe4d6', '#d76a74'] },
    { wall: '#f4e4de', dado: '#9a1c18', floor: ['deckplate', '#7e8486'], frame: '#3a080e', plinth: '#8e9496', awning: ['#d76a74', '#f2ddd6'], sign: ['#3a080e', '#f2ddd6', '#9a1c18'] },
    { wall: '#ead0c8', dado: '#8e9496', floor: ['tile', '#b89a94'], frame: '#7c0822', plinth: '#3a080e', awning: ['#9a1c18', '#d76a74'], sign: ['#7c0822', '#d9bd48', '#f2ddd6'] },
  ],
  court: [
    { field: '#b4a6a4', band: '#7c0822', runner: '#9a1c18', slab: '#e8d2cc', rail: '#8e9496', ceilA: '#fbf4f2', ceilB: '#f0e2e0', sky: '#f8f0ee', ground: '#b0a4a2', stall: '#9a1c18' },
    { field: '#aca2a2', band: '#9a1c18', runner: '#7c0822', slab: '#f2ddd6', rail: '#6e7476', ceilA: '#fcf6f4', ceilB: '#eedcda', sky: '#f8f2f0', ground: '#aaa09e', stall: '#7c0822' },
  ],
  felt: ['#9a1c18', '#7c0822', '#d76a74', '#3a080e', '#8e9496'], lantern: ['#fff4ee', '#f2ddd6'],
  // wet lengths hung on rails over the avenue to finish dripping: the street's cloth
  cloth: ['#9a1c18', '#7c0822', '#d76a74', '#3a080e', '#9a1c18', '#b8303a'], flags: ['#9a1c18', '#7c0822', '#d76a74'],
  street: Object.assign({}, OFF, { beam: '#8e9496', rivet: '#5e6466', ceiling: '#e6d2cc', stringer: '#a6aaac', border: '#7c0822', brass: '#8e9496', cord: '#ebe4d6', shade: '#8e9496',
    K: 3800, power: 19, glowSky: '#fff2ee', glowGround: '#a88a88', glow: 0.2, field: ['#a8a0a0', '#b2a8a6'], runner: ['#9a1c18', '#7c0822'], band: '#3a080e',
    baffles: false, cloth: true, floor: 'deckplate', runnerMat: 'stripe', courtFloor: 'deckplate', surf: 'metal' }),
  lamp: { K: 700, power: 1.15 },
};

export const ROOTYARDS = {
  fin: [
    { mat: 'block', tint: '#8c8580', dado: { h: 1.0, mat: 'block', tint: '#4a2a22' }, trim: '#d76a74', door: '#4a2a22', curtain: '#a8a09a' },
    { mat: 'block', tint: '#9a938e', dado: null, trim: '#4a2a22', door: '#5a3a30', curtain: '#d76a74' },
    { mat: 'block', tint: '#7e7874', dado: { h: 1.2, mat: 'panel', tint: '#4a2a22' }, trim: '#b8a8a0', door: '#4a2a22', curtain: '#8c8580' },
    { mat: 'paint', tint: '#a29a94', dado: { h: 0.9, mat: 'block', tint: '#5e5652' }, trim: '#d76a74', door: '#6a4a3e', curtain: '#cdbb9a' },
    { mat: 'block', tint: '#8a827c', dado: { h: 1.0, mat: 'rush', tint: '#6a5a48' }, trim: '#4a2a22', door: '#8c8580', curtain: '#4a2a22' },
  ],
  shop: [
    { wall: '#a29a94', dado: '#4a2a22', floor: ['rush', '#8a7a64'], frame: '#4a2a22', plinth: '#5e5652', awning: ['#8c8580', '#d76a74'], sign: ['#4a2a22', '#ebe4d6', '#d76a74'] },
    { wall: '#9a938e', dado: '#5e5652', floor: ['deckplate', '#6e6864'], frame: '#5e5652', plinth: '#4a2a22', awning: ['#4a2a22', '#a8a09a'], sign: ['#5e5652', '#ebe4d6', '#cdbb9a'] },
    { wall: '#b0a8a2', dado: '#4a2a22', floor: ['concrete', '#8a8480'], frame: '#4a2a22', plinth: '#3a2a24', awning: ['#a8a09a', '#d76a74'], sign: ['#4a2a22', '#cdbb9a', '#d76a74'] },
  ],
  court: [
    { field: '#7e7874', band: '#5e5652', runner: '#a8a09a', slab: '#9a938e', rail: '#4a2a22', ceilA: '#eeeae6', ceilB: '#e0d8d4', sky: '#ebe6e2', ground: '#827c78', stall: '#4a2a22' },
    { field: '#868079', band: '#5e5652', runner: '#6e6864', slab: '#a29a94', rail: '#3a2a24', ceilA: '#ece8e4', ceilB: '#dcd4ce', sky: '#e8e4e0', ground: '#8a847e', stall: '#8c8580' },
  ],
  felt: ['#8c8580', '#4a2a22', '#5e5652', '#d76a74'], lantern: ['#ffe6d0', '#ebe4d6'],
  cloth: ['#8c8580', '#cdbb9a', '#d76a74'], flags: ['#8c8580', '#d76a74', '#4a2a22'],
  // a little dim, bare walls that ring, the dust in the light
  street: Object.assign({}, OFF, { beam: '#4a2a22', rivet: '#2a1a16', ceiling: '#8a847e', stringer: '#6e6864', border: '#4a2a22', brass: '#7a706a', cord: '#a8a09a', shade: '#4a2a22',
    K: 3200, power: 11, glowSky: '#e6d8cc', glowGround: '#6a5a50', glow: 0.13, field: ['#7a7470', '#837d78'], runner: ['#5e5652', '#a8a09a'], band: '#4a2a22',
    baffles: false, floor: 'deckplate', runnerMat: 'rush', courtFloor: 'block', surf: 'metal' }),
  lamp: { K: 200, power: 0.85 },
};

export const PEGS = {
  fin: [
    { mat: 'plaster', tint: '#f2ddd6', dado: { h: 1.0, mat: 'paint', tint: '#3a080e' }, trim: '#ebe4d6', door: '#d76a74', curtain: '#ebe4d6' },
    { mat: 'paint', tint: '#f0d6ce', dado: { h: 0.9, mat: 'paint', tint: '#3a080e' }, trim: '#d76a74', door: '#9a1c18', curtain: '#f2ddd6' },
    { mat: 'plaster', tint: '#f4e2dc', dado: { h: 1.1, mat: 'terrazzo', tint: '#5a2a2e' }, trim: '#ebe4d6', door: '#3a080e', curtain: '#d76a74' },
    { mat: 'paint', tint: '#eccec6', dado: null, trim: '#3a080e', door: '#d76a74', curtain: '#ebe4d6' },
    { mat: 'plaster', tint: '#f2dad2', dado: { h: 1.0, mat: 'paint', tint: '#4a1a1e' }, trim: '#ebe4d6', door: '#8a5a8a', curtain: '#cdbb9a' },
    { mat: 'paint', tint: '#efdcd6', dado: { h: 0.95, mat: 'tile', tint: '#3a080e' }, trim: '#f2ddd6', door: '#5878b0', curtain: '#d76a74' },
  ],
  shop: [
    { wall: '#f2ddd6', dado: '#3a080e', floor: ['terrazzo', '#cdb6ae'], frame: '#3a080e', plinth: '#3a080e', awning: ['#d76a74', '#f2ddd6'], sign: ['#3a080e', '#f2ddd6', '#d76a74'] },
    { wall: '#f4e4de', dado: '#d76a74', floor: ['terrazzo', '#c4aaa2'], frame: '#9a1c18', plinth: '#3a080e', awning: ['#f2ddd6', '#d76a74'], sign: ['#9a1c18', '#ebe4d6', '#d9bd48'] },
    { wall: '#eed6ce', dado: '#3a080e', floor: ['tile', '#d6c0b8'], frame: '#4a2a22', plinth: '#3a080e', awning: ['#d76a74', '#ebe4d6'], sign: ['#4a2a22', '#f2ddd6', '#d76a74'] },
    { wall: '#f0dcd4', dado: '#5878b0', floor: ['terrazzo', '#c8b2aa'], frame: '#3a080e', plinth: '#4a2a22', awning: ['#b85a66', '#f2ddd6'], sign: ['#3a080e', '#ebe4d6', '#4a8a5c'] },
  ],
  court: [
    { field: '#8aa070', band: '#3a080e', runner: '#d76a74', slab: '#f2ddd6', rail: '#3a080e', ceilA: '#fff6f2', ceilB: '#f6e4de', sky: '#fcf2ee', ground: '#a6b48c', stall: '#d76a74' },
    { field: '#92a678', band: '#d76a74', runner: '#3a080e', slab: '#ebe4d6', rail: '#4a2a22', ceilA: '#fff4f0', ceilB: '#f2e0dc', sky: '#fbf0ec', ground: '#aab890', stall: '#9a1c18' },
    { field: '#86996e', band: '#9a1c18', runner: '#ebe4d6', slab: '#f4e4de', rail: '#3a080e', ceilA: '#fff7f4', ceilB: '#f4e6e0', sky: '#fcf4f0', ground: '#a2b088', stall: '#5878b0' },
  ],
  felt: ['#d76a74', '#f2ddd6', '#3a080e', '#ebe4d6'], lantern: ['#fff0ea', '#f2ddd6', '#d76a74'],
  cloth: ['#d76a74', '#f2ddd6', '#ebe4d6', '#9a1c18'], flags: ['#d76a74', '#f2ddd6', '#ebe4d6'],
  street: Object.assign({}, OFF, { beam: '#3a080e', rivet: '#2a0408', ceiling: '#ecd6ce', stringer: '#b8a29a', border: '#d76a74', brass: '#9a8a80', cord: '#ebe4d6', shade: '#d76a74',
    K: 3000, power: 15, glowSky: '#ffe8e2', glowGround: '#b89088', glow: 0.17, field: ['#d8c2ba', '#e0cac2'], runner: ['#d76a74', '#3a080e'], band: '#3a080e',
    floor: 'terrazzo', runnerMat: 'stripe', courtFloor: 'grass', surf: 'tile' }),
  lamp: { K: 100, power: 1 },
};

export const WAITS = {
  fin: [
    { mat: 'plaster', tint: '#f4e6e2', dado: { h: 1.0, mat: 'paint', tint: '#cdbb9a' }, trim: '#ebe4d6', door: '#4a2a44', curtain: '#f2ddd6' },
    { mat: 'paint', tint: '#f2e2de', dado: null, trim: '#4a2a44', door: '#4a2a44', curtain: '#d76a74' },
    { mat: 'plaster', tint: '#f0dcd8', dado: { h: 0.9, mat: 'felt', tint: '#8a6a84' }, trim: '#ebe4d6', door: '#5c3a56', curtain: '#cdbb9a' },
    { mat: 'paint', tint: '#f6eae6', dado: { h: 1.1, mat: 'paint', tint: '#4a2a44' }, trim: '#f2ddd6', door: '#4a2a44', curtain: '#ebe4d6' },
    { mat: 'plaster', tint: '#efe0da', dado: { h: 1.0, mat: 'paint', tint: '#d76a74' }, trim: '#ebe4d6', door: '#6a4a64', curtain: '#f2ddd6' },
  ],
  shop: [
    { wall: '#f4e6e2', dado: '#4a2a44', floor: ['terrazzo', '#d2c2bc'], frame: '#4a2a44', plinth: '#4a2a44', awning: ['#d76a74', '#f4e6e2'], sign: ['#4a2a44', '#f4e6e2', '#d76a74'] },
    { wall: '#f0e0dc', dado: '#cdbb9a', floor: ['carpet', '#a88a96'], frame: '#5c3a56', plinth: '#4a2a44', awning: ['#cdbb9a', '#f2ddd6'], sign: ['#5c3a56', '#ebe4d6', '#cdbb9a'] },
    { wall: '#f6ece8', dado: '#d76a74', floor: ['terrazzo', '#c8b8b2'], frame: '#4a2a44', plinth: '#6a4a64', awning: ['#f2ddd6', '#4a2a44'], sign: ['#4a2a44', '#f2ddd6', '#d9bd48'] },
  ],
  court: [
    { field: '#b8a8a2', band: '#4a2a44', runner: '#cdbb9a', slab: '#f4e6e2', rail: '#4a2a44', ceilA: '#fff6ee', ceilB: '#f8e8e0', sky: '#fdf2ea', ground: '#9aa480', stall: '#4a2a44' },
    { field: '#bcaca4', band: '#d76a74', runner: '#4a2a44', slab: '#f0e0dc', rail: '#5c3a56', ceilA: '#fff4ec', ceilB: '#f6e4de', sky: '#fcf0e8', ground: '#a0a886', stall: '#d76a74' },
  ],
  felt: ['#4a2a44', '#cdbb9a', '#f2ddd6', '#8a6a84'], lantern: ['#ffe8d6', '#f4e6e2'],
  cloth: ['#d76a74', '#cdbb9a', '#f2ddd6'], flags: ['#d76a74', '#cdbb9a', '#4a2a44'],
  // softer, warm, felt in the arcades for the babies; the lamps go down a third after eight (regions.js)
  street: Object.assign({}, OFF, { beam: '#4a2a44', rivet: '#2a1a28', ceiling: '#eee0dc', stringer: '#b8a4a8', border: '#4a2a44', brass: '#a08a80', cord: '#f2ddd6', shade: '#4a2a44',
    K: 2900, power: 14, glowSky: '#ffe8dc', glowGround: '#b8968e', glow: 0.16, field: ['#ddcdc6', '#e4d4ce'], runner: ['#4a2a44', '#cdbb9a'], band: '#cdbb9a',
    baffles: true, floor: 'terrazzo', runnerMat: 'felt', courtFloor: 'terrazzo', surf: 'felt' }),
  lamp: { K: -150, power: 0.92 },
};

export const BLUES = {
  fin: [
    { mat: 'plaster', tint: '#5878b0', dado: { h: 1.0, mat: 'paint', tint: '#283a66' }, trim: '#ebe4d6', door: '#283a66', curtain: '#ebe4d6' },
    { mat: 'paint', tint: '#6a88bc', dado: null, trim: '#ebe4d6', door: '#283a66', curtain: '#cdd6e4' },
    { mat: 'plaster', tint: '#ebe4d6', dado: { h: 1.1, mat: 'paint', tint: '#5878b0' }, trim: '#283a66', door: '#283a66', curtain: '#5878b0' },
    { mat: 'paint', tint: '#4e6ea6', dado: { h: 0.9, mat: 'planks', tint: '#283a66' }, trim: '#ebe4d6', door: '#1e2c52', curtain: '#ebe4d6' },
    { mat: 'plaster', tint: '#7a94c0', dado: { h: 1.0, mat: 'paint', tint: '#283a66' }, trim: '#ebe4d6', door: '#3a5288', curtain: '#d8dce4' },
  ],
  shop: [
    { wall: '#ebe4d6', dado: '#283a66', floor: ['planks', '#9a8e7a'], frame: '#283a66', plinth: '#283a66', awning: ['#5878b0', '#ebe4d6'], sign: ['#283a66', '#ebe4d6', '#5878b0'] },
    { wall: '#dde0e4', dado: '#5878b0', floor: ['planks', '#8a806e'], frame: '#5878b0', plinth: '#283a66', awning: ['#283a66', '#ebe4d6'], sign: ['#283a66', '#ebe4d6', '#d9bd48'] },
    { wall: '#ebe4d6', dado: '#3a5288', floor: ['planks', '#a49880'], frame: '#283a66', plinth: '#3a5288', awning: ['#ebe4d6', '#5878b0'], sign: ['#5878b0', '#ebe4d6', '#283a66'] },
  ],
  court: [
    { field: '#9aa2ae', band: '#283a66', runner: '#5878b0', slab: '#ebe4d6', rail: '#283a66', ceilA: '#f2f4f8', ceilB: '#e2e8f0', sky: '#eef1f6', ground: '#a4aab4', stall: '#283a66' },
    { field: '#a2a8b2', band: '#5878b0', runner: '#283a66', slab: '#e2e4e6', rail: '#3a5288', ceilA: '#f4f5f8', ceilB: '#e4e8f0', sky: '#f0f2f6', ground: '#a8adb6', stall: '#5878b0' },
  ],
  felt: ['#283a66', '#5878b0', '#ebe4d6', '#3a5288'], lantern: ['#eef2ff', '#ebe4d6'],
  cloth: ['#5878b0', '#283a66', '#7a94c0'], flags: ['#5878b0', '#283a66', '#ebe4d6'],
  // short blue lengths airing on rails by the doors; very quiet; planks underfoot; no red anywhere
  street: Object.assign({}, OFF, { beam: '#283a66', rivet: '#141e38', ceiling: '#e2e2e0', stringer: '#9aa2ae', border: '#283a66', brass: '#8e9496', cord: '#ebe4d6', shade: '#283a66',
    K: 3500, power: 14, glowSky: '#eef0f8', glowGround: '#7a8498', glow: 0.15, field: ['#b4b0a4', '#bcb8ac'], runner: ['#283a66', '#5878b0'], band: '#ebe4d6',
    baffles: true, cloth: true, floor: 'planks', runnerMat: 'weave', courtFloor: 'planks', surf: 'wood' }),
  lamp: { K: 400, power: 0.95 },
};

export const SWATCHES = {
  fin: [
    { mat: 'panel', tint: '#ebe4d6', dado: { h: 1.0, mat: 'motif', tint: '#d76a74' }, trim: '#283a66', door: '#4a8a5c', curtain: '#ebe4d6' },
    { mat: 'panel', tint: '#e8e2d6', dado: { h: 1.1, mat: 'mosaic', tint: '#5878b0' }, trim: '#9a1c18', door: '#d9bd48', curtain: '#f2ddd6' },
    { mat: 'panel', tint: '#efe8dc', dado: { h: 0.9, mat: 'tile', tint: '#d9bd48' }, trim: '#4a2a44', door: '#5878b0', curtain: '#ebe4d6' },
    { mat: 'paint', tint: '#ebe4d6', dado: { h: 1.0, mat: 'mosaic', tint: '#4a8a5c' }, trim: '#7c0822', door: '#9a1c18', curtain: '#cdbb9a' },
    { mat: 'panel', tint: '#e4ddd0', dado: { h: 1.2, mat: 'motif', tint: '#8a5a8a' }, trim: '#283a66', door: '#c86a3a', curtain: '#ebe4d6' },
    { mat: 'panel', tint: '#f0eadf', dado: null, trim: '#4a8a5c', door: '#283a66', curtain: '#d76a74' },
  ],
  shop: [
    { wall: '#ebe4d6', dado: '#5878b0', floor: ['speckle', '#b4aca0'], frame: '#283a66', plinth: '#4a8a5c', awning: ['#d9bd48', '#ebe4d6'], sign: ['#283a66', '#ebe4d6', '#d9bd48'] },
    { wall: '#efe8dc', dado: '#d76a74', floor: ['speckle', '#a8a094'], frame: '#4a8a5c', plinth: '#283a66', awning: ['#5878b0', '#ebe4d6'], sign: ['#4a8a5c', '#ebe4d6', '#d76a74'] },
    { wall: '#e8e2d6', dado: '#4a8a5c', floor: ['speckle', '#bcb4a8'], frame: '#9a1c18', plinth: '#4a2a44', awning: ['#d76a74', '#ebe4d6'], sign: ['#9a1c18', '#ebe4d6', '#5878b0'] },
    { wall: '#f2ece2', dado: '#d9bd48', floor: ['speckle', '#aca498'], frame: '#4a2a44', plinth: '#5878b0', awning: ['#4a8a5c', '#d9bd48'], sign: ['#4a2a44', '#ebe4d6', '#4a8a5c'] },
  ],
  court: [
    { field: '#b8b2a8', band: '#5878b0', runner: '#d9bd48', slab: '#ebe4d6', rail: '#283a66', ceilA: '#f8f8f6', ceilB: '#eceef0', sky: '#f6f6f4', ground: '#bab4aa', stall: '#4a8a5c' },
    { field: '#bcb6aa', band: '#d76a74', runner: '#4a8a5c', slab: '#efe8dc', rail: '#4a2a44', ceilA: '#fafaf8', ceilB: '#f0eeea', sky: '#f8f8f4', ground: '#beb8ac', stall: '#d9bd48' },
    { field: '#b4aea4', band: '#4a8a5c', runner: '#5878b0', slab: '#e8e2d6', rail: '#9a1c18', ceilA: '#f8f8f8', ceilB: '#ececee', sky: '#f6f6f6', ground: '#b6b0a6', stall: '#d76a74' },
  ],
  felt: ['#5878b0', '#d9bd48', '#4a8a5c', '#d76a74', '#4a2a44', '#c86a3a'], lantern: ['#ffffff', '#f6f4ee'],
  cloth: ['#d9bd48', '#5878b0', '#4a8a5c', '#d76a74', '#4a2a44', '#c86a3a', '#9a1c18'], flags: ['#d9bd48', '#5878b0', '#4a8a5c', '#d76a74', '#4a2a44'],
  // 4,000 K and bright, for matching; every colour in small amounts; glass fronts and matching booths
  street: Object.assign({}, OFF, { beam: '#283a66', rivet: '#141e38', ceiling: '#f2eee6', stringer: '#c8c2b6', border: '#4a8a5c', brass: '#8e9496', cord: '#ebe4d6', shade: '#ebe4d6',
    K: 4000, power: 20, glowSky: '#f8f8f6', glowGround: '#b4aca0', glow: 0.22, field: ['#cfc8bc', '#d6d0c4'], runner: ['#5878b0', '#d9bd48', '#4a8a5c', '#d76a74'], band: '#283a66',
    baffles: false, floor: 'speckle', runnerMat: 'mosaic', courtFloor: 'speckle', surf: 'stone' }),
  lamp: { K: 900, power: 1.2 },
};

// The drum's own base look, for whatever is built by hand: the Pegs' rinse pink, plainly ordinary.
export const BASE = {
  fin: PEGS.fin, shop: PEGS.shop, court: PEGS.court.slice(0, 2).map((c) => Object.assign({}, c, { field: '#c4b0aa', ground: '#c8b6b0' })),
  felt: PEGS.felt, lantern: PEGS.lantern, cloth: PEGS.cloth, flags: PEGS.flags,
  street: Object.assign({}, PEGS.street, { courtFloor: 'terrazzo' }),
  lamp: { K: 200, power: 1 },
};
