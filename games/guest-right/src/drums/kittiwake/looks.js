// Kittiwake's looks: the drum's base and each region's (src/world/look.js for the shape of a look).
// Grey outside, colour inside: walls in pale wing and gull mist, small hard colours from the Pattern Book on doors,
// awnings and linings, pale ash wood. Palette from content/drums/kittiwake.md, section 2.
//   wingtip #1e2328 · slate wing #5e6b78 · pale wing #d6dde6 · underwing #fbfdff · gull mist #b9c2cc
//   kingfisher #1d6fa5 · goldfinch #e3b52e · robin #c65a32 · jay fawn #b49283 · jay bar #3f6fc0
//   greenfinch #6f8f3a · bullfinch rose #c47a8a · net cord #e8e2d0 · red tape #e8563a · shuttle ash #c9b896

// Common quarters: pale wing walls, doors in any one lining colour, washing between the terraces, 3,200 K at 0.85.
export const COMMON = {
  fin: [
    { mat: 'plaster', tint: '#d6dde6', dado: { h: 1.0, mat: 'panel', tint: '#5e6b78' }, trim: '#fbfdff', door: '#1d6fa5', curtain: '#e8e2d0' },
    { mat: 'paint', tint: '#dfe5ec', dado: { h: 0.9, mat: 'wood', tint: '#c9b896' }, trim: '#5e6b78', door: '#e3b52e', curtain: '#fbfdff' },
    { mat: 'plaster', tint: '#cfd7e0', dado: { h: 1.1, mat: 'tile', tint: '#1e2328' }, trim: '#fbfdff', door: '#c65a32', curtain: '#e3b52e' },
    { mat: 'block', tint: '#d6dde6', dado: null, trim: '#1e2328', door: '#6f8f3a', curtain: '#e8e2d0' },
    { mat: 'paint', tint: '#e4e9ef', dado: { h: 1.0, mat: 'panel', tint: '#b9c2cc' }, trim: '#3f6fc0', door: '#3f6fc0', curtain: '#c47a8a' },
  ],
  shop: [
    { wall: '#e4e9ef', dado: '#5e6b78', floor: ['planks', '#c9b896'], frame: '#1e2328', plinth: '#5e6b78', awning: ['#e3b52e', '#fbfdff'], sign: ['#1e2328', '#fbfdff', '#e3b52e'] },
    { wall: '#d6dde6', dado: '#1d6fa5', floor: ['terrazzo', '#c8ced6'], frame: '#2b3138', plinth: '#1d6fa5', awning: ['#1d6fa5', '#e8e2d0'], sign: ['#1e2328', '#e3b52e', '#1d6fa5'] },
    { wall: '#eef0ee', dado: '#6f8f3a', floor: ['planks', '#d2c3a2'], frame: '#5e6b78', plinth: '#6f8f3a', awning: ['#6f8f3a', '#fbfdff'], sign: ['#6f8f3a', '#fbfdff', '#e3b52e'] },
    { wall: '#dde3ea', dado: '#c65a32', floor: ['tile', '#c9cfd6'], frame: '#1e2328', plinth: '#5e6b78', awning: ['#c65a32', '#fbfdff'], sign: ['#1e2328', '#fbfdff', '#c65a32'] },
  ],
  court: [
    { field: '#c8ced6', band: '#5e6b78', runner: '#e3b52e', slab: '#e4e9ef', rail: '#1e2328', ceilA: '#fbfdff', ceilB: '#e2ecf6', sky: '#f4f8fc', ground: '#c9cfd6', stall: '#1d6fa5' },
    { field: '#d0d4d8', band: '#1d6fa5', runner: '#c65a32', slab: '#eef0ee', rail: '#2b3138', ceilA: '#fbfdff', ceilB: '#f0f0e8', sky: '#f6f8fa', ground: '#c8ccd0', stall: '#e3b52e' },
  ],
  felt: ['#5e6b78', '#b9c2cc', '#1d6fa5', '#e3b52e'],
  lantern: ['#fbfdff', '#e3b52e', '#1d6fa5'],
  cloth: ['#eef0ee', '#e8e2d0', '#1d6fa5', '#e3b52e', '#c65a32', '#b9c2cc'],
  flags: ['#e3b52e', '#1d6fa5', '#fbfdff', '#c65a32'],
  street: { beam: '#1e2328', rivet: '#2b3138', ceiling: '#e4e9ef', stringer: '#b9c2cc', border: '#5e6b78', brass: '#9aa6b2', cord: '#e8e2d0', shade: '#5e6b78',
    K: 3200, power: 13.5, glowSky: '#eef2f8', glowGround: '#aab2bc', bunting: false, cloth: true, lanterns: false },
  lamp: { K: 300, power: 1.0 },
};

// Shed quarters: gull mist plaster and concrete, robin doors, dye strips overhead, warm and lowish at 3,000 K, and the
// blue night lamps of the shed lanes (the lanterns here are blue).
export const SHED = {
  fin: [
    { mat: 'plaster', tint: '#b9c2cc', dado: { h: 1.1, mat: 'concrete', tint: '#5e6b78' }, trim: '#e8e2d0', door: '#c65a32', curtain: '#e8e2d0' },
    { mat: 'block', tint: '#aeb7c1', dado: { h: 1.0, mat: 'panel', tint: '#2b3138' }, trim: '#d6dde6', door: '#c65a32', curtain: '#c9b896' },
    { mat: 'concrete', tint: '#c2c9d0', dado: null, trim: '#1e2328', door: '#a84a2a', curtain: '#e3b52e' },
    { mat: 'plaster', tint: '#a9b2bc', dado: { h: 0.9, mat: 'wood', tint: '#8f7f60' }, trim: '#e8e2d0', door: '#c65a32', curtain: '#1d6fa5' },
    { mat: 'block', tint: '#b9c2cc', dado: { h: 1.2, mat: 'tile', tint: '#c65a32' }, trim: '#2b3138', door: '#2b3138', curtain: '#e8e2d0' },
  ],
  shop: [
    { wall: '#c2c9d0', dado: '#c65a32', floor: ['concrete', '#a9b0b8'], frame: '#2b3138', plinth: '#5e6b78', awning: ['#c65a32', '#e8e2d0'], sign: ['#2b3138', '#e8e2d0', '#c65a32'] },
    { wall: '#b9c2cc', dado: '#2b3138', floor: ['deckplate', '#8f99a3'], frame: '#1e2328', plinth: '#2b3138', awning: ['#5e6b78', '#e8e2d0'], sign: ['#1e2328', '#e3b52e', '#c65a32'] },
    { wall: '#d0d4d0', dado: '#5e6b78', floor: ['planks', '#b5a582'], frame: '#5e6b78', plinth: '#c65a32', awning: ['#c65a32', '#5e6b78'], sign: ['#c65a32', '#fbfdff', '#2b3138'] },
  ],
  court: [
    { field: '#a9b0b8', band: '#c65a32', runner: '#5e6b78', slab: '#c2c9d0', rail: '#2b3138', ceilA: '#f2f4f6', ceilB: '#d8dde2', sky: '#e8ecf0', ground: '#a9b0b8', stall: '#c65a32' },
    { field: '#b4b8b8', band: '#2b3138', runner: '#c65a32', slab: '#cfd4d8', rail: '#1e2328', ceilA: '#eef0f2', ceilB: '#e6ddd0', sky: '#ecece8', ground: '#b0b4b8', stall: '#5e6b78' },
  ],
  felt: ['#5e6b78', '#2b3138', '#c65a32', '#b9c2cc'],
  lantern: ['#6f9cf0', '#9ab8f4', '#4f7ad8'],
  cloth: ['#1d6fa5', '#e3b52e', '#c65a32', '#6f8f3a', '#3f6fc0', '#b9c2cc'],
  flags: ['#c65a32', '#e8e2d0', '#5e6b78'],
  street: { floor: 'deckplate', runnerMat: 'stripe', courtFloor: 'concrete', surf: 'metal', beam: '#2b3138', rivet: '#1e2328', ceiling: '#aeb5bd', stringer: '#5e6b78', border: '#2b3138', brass: '#7f8a94', cord: '#e8e2d0', shade: '#c65a32',
    K: 3000, power: 11, glowSky: '#d8dee6', glowGround: '#8a8f94', bunting: false, cloth: true, lanterns: true },
  lamp: { K: 100, power: 0.85 },
};

// League quarters: greenfinch doors, goldfinch awnings, scarves of every eleven strung across, bright 3,500 K.
export const LEAGUE = {
  fin: [
    { mat: 'paint', tint: '#dfe5ec', dado: { h: 1.1, mat: 'panel', tint: '#6f8f3a' }, trim: '#fbfdff', door: '#6f8f3a', curtain: '#e3b52e' },
    { mat: 'plaster', tint: '#d6dde6', dado: { h: 1.0, mat: 'tile', tint: '#e3b52e' }, trim: '#1e2328', door: '#5a7a2c', curtain: '#fbfdff' },
    { mat: 'block', tint: '#e4e9ef', dado: { h: 1.2, mat: 'concrete', tint: '#5e6b78' }, trim: '#6f8f3a', door: '#e3b52e', curtain: '#6f8f3a' },
    { mat: 'paint', tint: '#cfd7c8', dado: null, trim: '#1e2328', door: '#6f8f3a', curtain: '#c65a32' },
    { mat: 'plaster', tint: '#e8ebe4', dado: { h: 1.0, mat: 'wood', tint: '#c9b896' }, trim: '#3f6fc0', door: '#3f6fc0', curtain: '#e3b52e' },
  ],
  shop: [
    { wall: '#e4e9e0', dado: '#6f8f3a', floor: ['speckle', '#8f9f7a'], frame: '#2b3138', plinth: '#6f8f3a', awning: ['#e3b52e', '#6f8f3a'], sign: ['#6f8f3a', '#fbfdff', '#e3b52e'] },
    { wall: '#dde3ea', dado: '#e3b52e', floor: ['planks', '#c9b896'], frame: '#1e2328', plinth: '#5e6b78', awning: ['#e3b52e', '#fbfdff'], sign: ['#1e2328', '#e3b52e', '#6f8f3a'] },
    { wall: '#eef0ee', dado: '#3f6fc0', floor: ['terrazzo', '#c8ccc0'], frame: '#3f6fc0', plinth: '#2b3138', awning: ['#e3b52e', '#3f6fc0'], sign: ['#3f6fc0', '#fbfdff', '#e3b52e'] },
  ],
  court: [
    { field: '#b8c4a8', band: '#6f8f3a', runner: '#e3b52e', slab: '#e4e9e0', rail: '#2b3138', ceilA: '#fbfdff', ceilB: '#eef6e0', sky: '#f6faf0', ground: '#b8c0a8', stall: '#6f8f3a' },
    { field: '#c8ccc0', band: '#e3b52e', runner: '#6f8f3a', slab: '#eef0ea', rail: '#1e2328', ceilA: '#fbfdff', ceilB: '#fff4d0', sky: '#fafaf0', ground: '#c0c4b8', stall: '#e3b52e' },
  ],
  felt: ['#6f8f3a', '#e3b52e', '#5e6b78'],
  lantern: ['#e3b52e', '#fbfdff'],
  cloth: ['#6f8f3a', '#e3b52e', '#c65a32', '#1d6fa5', '#5e6b78', '#3f6fc0', '#e8563a', '#fbfdff'],
  flags: ['#6f8f3a', '#e3b52e', '#c65a32', '#1d6fa5', '#5e6b78', '#3f6fc0', '#fbfdff'],
  street: { beam: '#1e2328', rivet: '#2b3138', ceiling: '#eef0ea', stringer: '#b9c2cc', border: '#6f8f3a', brass: '#b8a050', cord: '#e8e2d0', shade: '#6f8f3a',
    K: 3500, power: 16.5, glowSky: '#f4f8ec', glowGround: '#a8b098', bunting: true, cloth: true, lanterns: false },
  lamp: { K: 500, power: 1.1 },
};

// Loft quarters: pale wing and kingfisher, linings bright in the windows, the brightest and coldest streets at 3,800 K.
export const LOFT = {
  fin: [
    { mat: 'paint', tint: '#d6dde6', dado: { h: 1.0, mat: 'panel', tint: '#1d6fa5' }, trim: '#fbfdff', door: '#1d6fa5', curtain: '#e3b52e' },
    { mat: 'plaster', tint: '#e4e9ef', dado: { h: 0.9, mat: 'wood', tint: '#c9b896' }, trim: '#1d6fa5', door: '#1d6fa5', curtain: '#c65a32' },
    { mat: 'paint', tint: '#cdd6e0', dado: null, trim: '#1e2328', door: '#175a88', curtain: '#1d6fa5' },
    { mat: 'flute', tint: '#dfe6ee', dado: { h: 1.1, mat: 'tile', tint: '#1e2328' }, trim: '#fbfdff', door: '#1d6fa5', curtain: '#3f6fc0' },
    { mat: 'plaster', tint: '#d6dde6', dado: { h: 1.0, mat: 'panel', tint: '#5e6b78' }, trim: '#e3b52e', door: '#e8563a', curtain: '#6f8f3a' },
    { mat: 'paint', tint: '#eef2f6', dado: { h: 1.0, mat: 'wood', tint: '#c9b896' }, trim: '#5e6b78', door: '#1d6fa5', curtain: '#c47a8a' },
  ],
  shop: [
    { wall: '#eef2f6', dado: '#1d6fa5', floor: ['planks', '#d2c3a2'], frame: '#1e2328', plinth: '#1d6fa5', awning: ['#1d6fa5', '#fbfdff'], sign: ['#1d6fa5', '#fbfdff', '#e3b52e'] },
    { wall: '#d6dde6', dado: '#5e6b78', floor: ['planks', '#c9b896'], frame: '#5e6b78', plinth: '#1e2328', awning: ['#5e6b78', '#1d6fa5'], sign: ['#1e2328', '#fbfdff', '#1d6fa5'] },
    { wall: '#e4e9ef', dado: '#e8563a', floor: ['terrazzo', '#d0d6dc'], frame: '#1e2328', plinth: '#5e6b78', awning: ['#fbfdff', '#1d6fa5'], sign: ['#1e2328', '#e8563a', '#fbfdff'] },
  ],
  court: [
    { field: '#d0d6dc', band: '#1d6fa5', runner: '#e8563a', slab: '#eef2f6', rail: '#1e2328', ceilA: '#ffffff', ceilB: '#dceaf8', sky: '#f4f9ff', ground: '#cfd6de', stall: '#1d6fa5' },
    { field: '#c8d0d8', band: '#1e2328', runner: '#1d6fa5', slab: '#e4eaf0', rail: '#5e6b78', ceilA: '#fbfdff', ceilB: '#e8f0fa', sky: '#f8fbff', ground: '#c8d0d8', stall: '#e3b52e' },
  ],
  felt: ['#1d6fa5', '#5e6b78', '#d6dde6'],
  lantern: ['#fbfdff', '#1d6fa5'],
  cloth: ['#1d6fa5', '#e3b52e', '#c65a32', '#3f6fc0', '#6f8f3a', '#c47a8a'],
  flags: ['#1d6fa5', '#fbfdff', '#e8563a'],
  street: { runnerMat: 'weave', beam: '#1e2328', rivet: '#1e2328', ceiling: '#f2f5f8', stringer: '#d6dde6', border: '#1d6fa5', brass: '#c0c8d0', cord: '#e8e2d0', shade: '#1d6fa5',
    K: 3800, power: 18, glowSky: '#f0f6ff', glowGround: '#b0bccc', bunting: false, cloth: true, lanterns: false },
  lamp: { K: 800, power: 1.15 },
};

// Day-sleeper quarters: wingtip and bullfinch rose, shutters down, the wardens' red lamps, dim on purpose at 2,700 K.
export const NIGHT = {
  fin: [
    { mat: 'paint', tint: '#3a4048', dado: { h: 1.0, mat: 'panel', tint: '#1e2328' }, trim: '#c47a8a', door: '#1e2328', curtain: '#c47a8a' },
    { mat: 'plaster', tint: '#5e6b78', dado: { h: 1.1, mat: 'tile', tint: '#2b3138' }, trim: '#e8e2d0', door: '#c47a8a', curtain: '#2b3138' },
    { mat: 'block', tint: '#4a525c', dado: null, trim: '#c47a8a', door: '#2b3138', curtain: '#8a5a66' },
    { mat: 'paint', tint: '#6a7480', dado: { h: 0.9, mat: 'wood', tint: '#5a4a40' }, trim: '#1e2328', door: '#a8606e', curtain: '#3a4048' },
    { mat: 'panel', tint: '#3f4650', dado: { h: 1.0, mat: 'felt', tint: '#c47a8a' }, trim: '#b9c2cc', door: '#1e2328', curtain: '#c47a8a' },
  ],
  shop: [
    { wall: '#4a525c', dado: '#c47a8a', floor: ['planks', '#7a6a58'], frame: '#1e2328', plinth: '#2b3138', awning: ['#2b3138', '#c47a8a'], sign: ['#1e2328', '#e8e2d0', '#c47a8a'] },
    { wall: '#5e6b78', dado: '#1e2328', floor: ['tile', '#4a525c'], frame: '#2b3138', plinth: '#1e2328', awning: ['#c47a8a', '#2b3138'], sign: ['#2b3138', '#c47a8a', '#e8563a'] },
    { wall: '#6a7480', dado: '#2b3138', floor: ['speckle', '#4a4048'], frame: '#1e2328', plinth: '#c47a8a', awning: ['#1e2328', '#5e6b78'], sign: ['#c47a8a', '#1e2328', '#e8e2d0'] },
  ],
  court: [
    { field: '#5a626c', band: '#c47a8a', runner: '#2b3138', slab: '#6a7480', rail: '#1e2328', ceilA: '#c8ccd8', ceilB: '#d8b8c0', sky: '#9aa0b0', ground: '#5a626c', stall: '#c47a8a' },
    { field: '#4f5660', band: '#1e2328', runner: '#c47a8a', slab: '#646c76', rail: '#2b3138', ceilA: '#b8bcc8', ceilB: '#c8b0b8', sky: '#9098a8', ground: '#50565e', stall: '#2b3138' },
  ],
  felt: ['#2b3138', '#c47a8a', '#1e2328'],
  lantern: ['#e8563a', '#c47a8a', '#d04a30'],
  cloth: ['#c47a8a', '#e8e2d0', '#2b3138'],
  flags: ['#c47a8a', '#2b3138'],
  street: { floor: 'slate', runnerMat: 'felt', surf: 'felt', beam: '#1e2328', rivet: '#14181c', ceiling: '#4a525c', stringer: '#2b3138', border: '#1e2328', brass: '#7a6a70', cord: '#c47a8a', shade: '#2b3138',
    K: 2700, power: 9.5, range: 7, glowSky: '#8a8090', glowGround: '#4a4048', glow: 0.08, bunting: false, cloth: false, lanterns: true },
  lamp: { K: -300, power: 0.75 },
};

// Terrace quarters: underwing walls, jay fawn doors, rush mats, warm and gentle at 2,900 K, light under the doors.
export const TERRACE = {
  fin: [
    { mat: 'plaster', tint: '#fbfdff', dado: { h: 0.9, mat: 'wood', tint: '#b49283' }, trim: '#b49283', door: '#b49283', curtain: '#e8e2d0' },
    { mat: 'paint', tint: '#eef0ee', dado: { h: 1.0, mat: 'rush', tint: '#c9b896' }, trim: '#5e6b78', door: '#9a7a6a', curtain: '#3f6fc0' },
    { mat: 'plaster', tint: '#f2efe8', dado: null, trim: '#b49283', door: '#b49283', curtain: '#6f8f3a' },
    { mat: 'wood', tint: '#d8ccb8', dado: { h: 1.1, mat: 'tile', tint: '#b49283' }, trim: '#fbfdff', door: '#5e6b78', curtain: '#e3b52e' },
    { mat: 'paint', tint: '#f6f4ee', dado: { h: 1.0, mat: 'wood', tint: '#c9b896' }, trim: '#b49283', door: '#3f6fc0', curtain: '#c47a8a' },
  ],
  shop: [
    { wall: '#f6f4ee', dado: '#b49283', floor: ['rush', '#c9b896'], frame: '#5e4a40', plinth: '#b49283', awning: ['#b49283', '#fbfdff'], sign: ['#5e4a40', '#fbfdff', '#b49283'] },
    { wall: '#eef0ee', dado: '#3f6fc0', floor: ['planks', '#c9b896'], frame: '#2b3138', plinth: '#5e6b78', awning: ['#fbfdff', '#b49283'], sign: ['#2b3138', '#e8e2d0', '#3f6fc0'] },
    { wall: '#f2efe8', dado: '#6f8f3a', floor: ['carpet', '#a08070'], frame: '#5e4a40', plinth: '#6f8f3a', awning: ['#6f8f3a', '#f2efe8'], sign: ['#6f8f3a', '#fbfdff', '#e3b52e'] },
  ],
  court: [
    { field: '#d8d0c0', band: '#b49283', runner: '#6f8f3a', slab: '#f2efe8', rail: '#5e4a40', ceilA: '#fff8ec', ceilB: '#ffe8cc', sky: '#fff6e8', ground: '#d0c8b8', stall: '#b49283' },
    { field: '#ccc6b8', band: '#5e6b78', runner: '#b49283', slab: '#eeeae0', rail: '#2b3138', ceilA: '#fdf8f0', ceilB: '#f0e8f0', sky: '#fbf6ee', ground: '#c8c2b4', stall: '#3f6fc0' },
  ],
  felt: ['#b49283', '#e8e2d0', '#5e6b78'],
  lantern: ['#ffe0b0', '#e3b52e'],
  cloth: ['#b49283', '#3f6fc0', '#e8e2d0', '#6f8f3a'],
  flags: ['#b49283', '#fbfdff', '#3f6fc0'],
  street: { floor: 'rush', runnerMat: 'felt', courtFloor: 'terrazzo', surf: 'felt', beam: '#5e4a40', rivet: '#3a2e28', ceiling: '#f2efe8', stringer: '#c9b896', border: '#b49283', brass: '#b8a070', cord: '#e8e2d0', shade: '#b49283',
    K: 2900, power: 10.5, glowSky: '#fff0dc', glowGround: '#b8a890', bunting: false, cloth: false, lanterns: false },
  lamp: { K: -200, power: 0.85 },
};

// The drum's own look (anything built by hand that does not set a region's): the common quarters' tables.
export const BASE_LOOK = COMMON;
