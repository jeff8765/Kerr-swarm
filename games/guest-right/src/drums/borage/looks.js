// Borage's looks: the drum's base colours and each region's, from the design's palette (content/drums/borage.md, section 2).
// Mist #dcdfe8, starflower #4a63b5, Received ink #1d2233, Received blue #4f5f99, Received rose #e9a6c2, pale #fff4fb,
// bulb gold #ffc470, hairleaf #8e9b8a, bud pink #b9708f, chain steel #6b7178, shop indigo #2e3a6b, even green #6f9a4e,
// shade lilac #9a93ad, terrazzo grey #b8b6b0; kitchen white #f4f1ec (dress). No warm plaster, teal, brick, ochre or dark wood.
// Data only: shapes as in src/world/look.js.

// the drum's own base: the Weekday quarters' mist and hairleaf, for anything built by hand
export const BASE_LOOK = {
  fin: [
    { mat: 'plaster', tint: '#dcdfe8', dado: { h: 1.0, mat: 'paint', tint: '#8e9b8a' }, trim: '#1d2233', door: '#4a63b5', curtain: '#fff4fb' },
    { mat: 'paint', tint: '#d2d6e0', dado: { h: 1.1, mat: 'tile', tint: '#4f5f99' }, trim: '#fff4fb', door: '#8e9b8a', curtain: '#dcdfe8' },
  ],
  felt: ['#4f5f99', '#8e9b8a', '#9a93ad', '#1d2233'],
  street: { beam: '#1d2233', rivet: '#2e3a6b', ceiling: '#fff4fb', stringer: '#b8b6b0', border: '#4f5f99', brass: '#c9b48a', cord: '#dcdfe8', shade: '#4f5f99', K: 3200, power: 15, glowSky: '#eef0f8', glowGround: '#9a9aa8', glow: 0.17 },
  lamp: { K: 100, power: 1 },
};

// Lantern quarters: mist and starflower, rose cloth, gold after dark; 2,800 K at 80%, a string of lanterns over every street end.
export const LANTERN = {
  fin: [
    { mat: 'plaster', tint: '#dcdfe8', dado: { h: 1.1, mat: 'paint', tint: '#4a63b5' }, trim: '#1d2233', door: '#4a63b5', curtain: '#e9a6c2' },
    { mat: 'paint', tint: '#e4e6ee', dado: { h: 1.0, mat: 'tile', tint: '#1d2233' }, trim: '#4a63b5', door: '#e9a6c2', curtain: '#ffc470' },
    { mat: 'plaster', tint: '#cfd4e2', dado: { h: 1.2, mat: 'pattern', tint: '#4f5f99' }, trim: '#fff4fb', door: '#1d2233', curtain: '#e9a6c2' },
    { mat: 'paint', tint: '#4a63b5', dado: { h: 0.95, mat: 'paint', tint: '#1d2233' }, trim: '#dcdfe8', door: '#ffc470', curtain: '#fff4fb' },
    { mat: 'plaster', tint: '#e8e2ec', dado: { h: 1.05, mat: 'motif', tint: '#e9a6c2' }, trim: '#1d2233', door: '#4a63b5', curtain: '#4f5f99' },
  ],
  shop: [
    { wall: '#e4e6ee', dado: '#4a63b5', floor: ['terrazzo', '#b8b6b0'], frame: '#1d2233', plinth: '#4a63b5', awning: ['#e9a6c2', '#fff4fb'], sign: ['#1d2233', '#e9a6c2', '#ffc470'] },
    { wall: '#dcdfe8', dado: '#1d2233', floor: ['planks', '#a89c8c'], frame: '#4a63b5', plinth: '#1d2233', awning: ['#4a63b5', '#ffc470'], sign: ['#1d2233', '#ffc470', '#e9a6c2'] },
    { wall: '#f0e8f0', dado: '#e9a6c2', floor: ['terrazzo', '#c4c0bc'], frame: '#1d2233', plinth: '#4f5f99', awning: ['#e9a6c2', '#4a63b5'], sign: ['#4a63b5', '#fff4fb', '#ffc470'] },
  ],
  court: [
    { field: '#b8b6b0', band: '#4a63b5', runner: '#e9a6c2', slab: '#dcdfe8', rail: '#1d2233', ceilA: '#f6f2fa', ceilB: '#e8e0f2', sky: '#f2eef8', ground: '#a8a8b0', stall: '#e9a6c2' },
    { field: '#c4c2bc', band: '#1d2233', runner: '#4a63b5', slab: '#e4e6ee', rail: '#4a63b5', ceilA: '#fff4fb', ceilB: '#ece4f4', sky: '#f6f0fa', ground: '#b0aeb4', stall: '#4a63b5' },
  ],
  felt: ['#4a63b5', '#e9a6c2', '#1d2233', '#4f5f99'],
  lantern: ['#e9a6c2', '#7f95e0', '#fff4fb', '#ffc470'],
  cloth: ['#e9a6c2', '#4a63b5', '#ffc470', '#fff4fb'],
  flags: ['#e9a6c2', '#4a63b5', '#ffc470', '#fff4fb', '#4f5f99'],
  street: { floor: 'terrazzo', runnerMat: 'pattern', courtFloor: 'mosaic', surf: 'tile', beam: '#1d2233', rivet: '#4a63b5', ceiling: '#e8e6f0', stringer: '#4f5f99', border: '#4a63b5', brass: '#ffc470', cord: '#e9a6c2', shade: '#4a63b5', K: 2800, power: 12, glowSky: '#ffe0d8', glowGround: '#a88a98', glow: 0.2,
    field: ['#b8b6b0', '#aeaca8'], runner: ['#4a63b5', '#e9a6c2'], band: '#1d2233', baffles: false, bunting: true, cloth: true, festive: true, lanterns: true },
  lamp: { K: -300, power: 0.85 },
};

// Arrivals: pale and ink, with tile and steam; 3,500 K, standard.
export const ARRIVALS = {
  fin: [
    { mat: 'tile', tint: '#fff4fb', dado: { h: 1.2, mat: 'tile', tint: '#1d2233' }, trim: '#1d2233', door: '#1d2233', curtain: '#f4f1ec' },
    { mat: 'plaster', tint: '#f4f1ec', dado: { h: 1.0, mat: 'paint', tint: '#4f5f99' }, trim: '#1d2233', door: '#4f5f99', curtain: '#fff4fb' },
    { mat: 'paint', tint: '#eceef4', dado: { h: 1.1, mat: 'pattern', tint: '#1d2233' }, trim: '#4f5f99', door: '#1d2233', curtain: '#e9a6c2' },
    { mat: 'tile', tint: '#e6e8f0', dado: { h: 1.0, mat: 'paint', tint: '#1d2233' }, trim: '#fff4fb', door: '#4a63b5', curtain: '#dcdfe8' },
    { mat: 'plaster', tint: '#fff4fb', dado: { h: 1.15, mat: 'hex', tint: '#4f5f99' }, trim: '#1d2233', door: '#1d2233', curtain: '#f4f1ec' },
  ],
  shop: [
    { wall: '#fff4fb', dado: '#1d2233', floor: ['tile', '#d8d6d2'], frame: '#1d2233', plinth: '#1d2233', awning: ['#1d2233', '#f4f1ec'], sign: ['#1d2233', '#fff4fb', '#ffc470'] },
    { wall: '#f4f1ec', dado: '#4f5f99', floor: ['terrazzo', '#c8c6c0'], frame: '#4f5f99', plinth: '#1d2233', awning: ['#4f5f99', '#fff4fb'], sign: ['#4f5f99', '#fff4fb', '#e9a6c2'] },
    { wall: '#eceef4', dado: '#1d2233', floor: ['hex', '#d0ccc6'], frame: '#1d2233', plinth: '#4f5f99', awning: ['#f4f1ec', '#1d2233'], sign: ['#1d2233', '#ffc470', '#fff4fb'] },
  ],
  court: [
    { field: '#c8c6c0', band: '#1d2233', runner: '#4f5f99', slab: '#fff4fb', rail: '#1d2233', ceilA: '#fbf8f6', ceilB: '#eef0f6', sky: '#f6f4f2', ground: '#b4b2ae', stall: '#1d2233' },
    { field: '#d0ccc6', band: '#4f5f99', runner: '#1d2233', slab: '#f4f1ec', rail: '#4f5f99', ceilA: '#fffaf6', ceilB: '#f0f0f4', sky: '#faf6f2', ground: '#bab6b0', stall: '#4f5f99' },
  ],
  felt: ['#1d2233', '#4f5f99', '#f4f1ec'],
  lantern: ['#fff4fb', '#ffe2b8'],
  cloth: ['#f4f1ec', '#1d2233', '#4f5f99'],
  flags: ['#1d2233', '#fff4fb', '#4f5f99'],
  street: { floor: 'tile', runnerMat: 'stripe', courtFloor: 'tile', surf: 'tile', beam: '#1d2233', rivet: '#1d2233', ceiling: '#f4f1ec', stringer: '#b8b6b0', border: '#1d2233', brass: '#a8acb8', cord: '#fff4fb', shade: '#1d2233', K: 3500, power: 15, glowSky: '#f6f2ee', glowGround: '#a8a4a0', glow: 0.24,
    field: ['#d0ccc6', '#c8c4be'], runner: ['#1d2233', '#4f5f99'], band: '#1d2233', baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 400, power: 1.0 },
};

// The Gantries: chain steel and indigo, block walls, deckplate; 4,000 K, bright work light.
export const GANTRY = {
  fin: [
    { mat: 'block', tint: '#9aa0a8', dado: { h: 1.2, mat: 'deckplate', tint: '#6b7178' }, trim: '#2e3a6b', door: '#2e3a6b', curtain: '#dcdfe8' },
    { mat: 'panel', tint: '#6b7178', dado: { h: 1.0, mat: 'panel', tint: '#2e3a6b' }, trim: '#dcdfe8', door: '#1d2233', curtain: '#b8b6b0' },
    { mat: 'block', tint: '#b0b4bc', dado: { h: 1.1, mat: 'brushed', tint: '#6b7178' }, trim: '#1d2233', door: '#2e3a6b', curtain: '#8e9b8a' },
    { mat: 'panel', tint: '#2e3a6b', dado: { h: 0.95, mat: 'deckplate', tint: '#4a4e56' }, trim: '#b8b6b0', door: '#6b7178', curtain: '#dcdfe8' },
    { mat: 'block', tint: '#c4c6cc', dado: { h: 1.0, mat: 'panel', tint: '#2e3a6b' }, trim: '#6b7178', door: '#1d2233', curtain: '#4f5f99' },
  ],
  shop: [
    { wall: '#b0b4bc', dado: '#2e3a6b', floor: ['deckplate', '#7a7e86'], frame: '#1d2233', plinth: '#2e3a6b', awning: ['#2e3a6b', '#b8b6b0'], sign: ['#2e3a6b', '#dcdfe8', '#ffc470'] },
    { wall: '#c4c6cc', dado: '#6b7178', floor: ['speckle', '#5e626a'], frame: '#2e3a6b', plinth: '#6b7178', awning: ['#6b7178', '#dcdfe8'], sign: ['#1d2233', '#dcdfe8', '#e9a6c2'] },
    { wall: '#a8acb4', dado: '#1d2233', floor: ['concrete', '#8a8c90'], frame: '#6b7178', plinth: '#1d2233', awning: ['#1d2233', '#6b7178'], sign: ['#2e3a6b', '#ffc470', '#dcdfe8'] },
  ],
  court: [
    { field: '#9a9ea4', band: '#2e3a6b', runner: '#6b7178', slab: '#b8b6b0', rail: '#1d2233', ceilA: '#eef4fc', ceilB: '#dce6f4', sky: '#e4ecf6', ground: '#86898e', stall: '#2e3a6b' },
    { field: '#a4a6aa', band: '#6b7178', runner: '#2e3a6b', slab: '#c4c6cc', rail: '#2e3a6b', ceilA: '#f0f6fc', ceilB: '#d8e2f0', sky: '#e0e8f4', ground: '#8a8c90', stall: '#6b7178' },
  ],
  felt: ['#2e3a6b', '#6b7178', '#4f5f99'],
  lantern: ['#e8f0ff', '#d8e4f8'],
  cloth: ['#2e3a6b', '#6b7178'],
  flags: ['#2e3a6b', '#6b7178', '#dcdfe8'],
  street: { floor: 'deckplate', runnerMat: 'hex', courtFloor: 'concrete', surf: 'metal', beam: '#2e3a6b', rivet: '#1d2233', ceiling: '#a8acb4', stringer: '#6b7178', border: '#4a4e56', brass: '#8a929c', cord: '#b8b6b0', shade: '#2e3a6b', K: 4000, power: 21, glowSky: '#e2ecfa', glowGround: '#80889a', glow: 0.21,
    field: ['#7a7e86', '#72767e'], runner: ['#2e3a6b', '#6b7178'], band: '#1d2233', baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 900, power: 1.15 },
};

// The Evens: mist and even green under a high even light; 3,800 K at the full standard, no lanterns, no bright doors.
export const EVENS = {
  fin: [
    { mat: 'plaster', tint: '#dcdfe8', dado: { h: 1.0, mat: 'paint', tint: '#6f9a4e' }, trim: '#dcdfe8', door: '#6f9a4e', curtain: '#f4f1ec' },
    { mat: 'paint', tint: '#e4e6ea', dado: { h: 1.1, mat: 'tile', tint: '#6f9a4e' }, trim: '#8e9b8a', door: '#6f9a4e', curtain: '#dcdfe8' },
    { mat: 'plaster', tint: '#d4d8de', dado: { h: 1.0, mat: 'paint', tint: '#8e9b8a' }, trim: '#f4f1ec', door: '#5e8642', curtain: '#e8ece4' },
    { mat: 'paint', tint: '#e8eaee', dado: { h: 0.9, mat: 'paint', tint: '#b8b6b0' }, trim: '#6f9a4e', door: '#8e9b8a', curtain: '#f4f1ec' },
    { mat: 'plaster', tint: '#dde2dc', dado: { h: 1.05, mat: 'tile', tint: '#8e9b8a' }, trim: '#dcdfe8', door: '#6f9a4e', curtain: '#dcdfe8' },
  ],
  shop: [
    { wall: '#e4e6ea', dado: '#6f9a4e', floor: ['terrazzo', '#c4c2bc'], frame: '#6f9a4e', plinth: '#8e9b8a', awning: ['#6f9a4e', '#dcdfe8'], sign: ['#1d2233', '#dcdfe8', '#6f9a4e'] },
    { wall: '#dcdfe8', dado: '#8e9b8a', floor: ['terrazzo', '#b8b6b0'], frame: '#5e8642', plinth: '#6f9a4e', awning: ['#dcdfe8', '#6f9a4e'], sign: ['#6f9a4e', '#f4f1ec', '#dcdfe8'] },
    { wall: '#e8ece4', dado: '#6f9a4e', floor: ['tile', '#c8c8c2'], frame: '#8e9b8a', plinth: '#5e8642', awning: ['#8e9b8a', '#e8ece4'], sign: ['#1d2233', '#e8ece4', '#8e9b8a'] },
  ],
  court: [
    { field: '#c4c2bc', band: '#6f9a4e', runner: '#8e9b8a', slab: '#e4e6ea', rail: '#6f9a4e', ceilA: '#ffffff', ceilB: '#f6faff', sky: '#ffffff', ground: '#b8bab0', stall: '#6f9a4e' },
    { field: '#c8c8c2', band: '#8e9b8a', runner: '#6f9a4e', slab: '#dcdfe8', rail: '#5e8642', ceilA: '#fdfeff', ceilB: '#f2f8fc', sky: '#fcfdff', ground: '#b4b8ac', stall: '#8e9b8a' },
  ],
  felt: ['#6f9a4e', '#8e9b8a', '#dcdfe8'],
  lantern: ['#f4f8ff', '#ffffff'],
  cloth: ['#6f9a4e', '#dcdfe8'],
  flags: ['#6f9a4e', '#dcdfe8', '#8e9b8a'],
  street: { floor: 'stone', runnerMat: 'block', courtFloor: 'slate', surf: 'stone', beam: '#8e9b8a', rivet: '#5e8642', ceiling: '#eef0f2', stringer: '#c4c2bc', border: '#6f9a4e', brass: '#b8bcb4', cord: '#dcdfe8', shade: '#6f9a4e', K: 3800, power: 17, range: 9, glowSky: '#f4f8fc', glowGround: '#b8bcb4', glow: 0.27,
    field: ['#c4c2bc', '#bcbab4'], runner: ['#6f9a4e', '#8e9b8a'], band: '#8e9b8a', baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 700, power: 1.1 },
};

// Weekday quarters: mist and hairleaf, a starflower door here and there, speckle floors; 3,200 K, standard.
export const WEEKDAY = {
  fin: [
    { mat: 'plaster', tint: '#dcdfe8', dado: { h: 1.0, mat: 'paint', tint: '#8e9b8a' }, trim: '#1d2233', door: '#8e9b8a', curtain: '#f4f1ec' },
    { mat: 'paint', tint: '#d6d9e2', dado: { h: 1.1, mat: 'tile', tint: '#8e9b8a' }, trim: '#f4f1ec', door: '#4a63b5', curtain: '#dcdfe8' },
    { mat: 'plaster', tint: '#e2e4ea', dado: { h: 0.95, mat: 'paint', tint: '#4f5f99' }, trim: '#8e9b8a', door: '#1d2233', curtain: '#e9a6c2' },
    { mat: 'paint', tint: '#8e9b8a', dado: { h: 1.0, mat: 'paint', tint: '#1d2233' }, trim: '#dcdfe8', door: '#dcdfe8', curtain: '#fff4fb' },
    { mat: 'block', tint: '#d0d4dc', dado: { h: 1.05, mat: 'pattern', tint: '#8e9b8a' }, trim: '#1d2233', door: '#8e9b8a', curtain: '#dcdfe8' },
  ],
  shop: [
    { wall: '#e2e4ea', dado: '#8e9b8a', floor: ['speckle', '#8a8c94'], frame: '#1d2233', plinth: '#8e9b8a', awning: ['#8e9b8a', '#dcdfe8'], sign: ['#1d2233', '#dcdfe8', '#ffc470'] },
    { wall: '#dcdfe8', dado: '#4f5f99', floor: ['terrazzo', '#b8b6b0'], frame: '#4f5f99', plinth: '#1d2233', awning: ['#4a63b5', '#dcdfe8'], sign: ['#4f5f99', '#f4f1ec', '#e9a6c2'] },
    { wall: '#e6e6e8', dado: '#1d2233', floor: ['speckle', '#7a7e86'], frame: '#8e9b8a', plinth: '#4f5f99', awning: ['#dcdfe8', '#8e9b8a'], sign: ['#1d2233', '#f4f1ec', '#8e9b8a'] },
  ],
  court: [
    { field: '#b8b6b0', band: '#8e9b8a', runner: '#4f5f99', slab: '#dcdfe8', rail: '#1d2233', ceilA: '#f6f6f8', ceilB: '#e8ecf2', sky: '#f2f2f4', ground: '#a8aaa6', stall: '#8e9b8a' },
    { field: '#c0beb8', band: '#4f5f99', runner: '#8e9b8a', slab: '#e2e4ea', rail: '#4f5f99', ceilA: '#f8f6f6', ceilB: '#eceef2', sky: '#f4f2f2', ground: '#acaca8', stall: '#4a63b5' },
  ],
  felt: ['#8e9b8a', '#4f5f99', '#1d2233', '#dcdfe8'],
  lantern: ['#ffe2c0', '#e9a6c2'],
  cloth: ['#8e9b8a', '#dcdfe8', '#4f5f99'],
  flags: ['#8e9b8a', '#dcdfe8', '#4a63b5'],
  street: { floor: 'terrazzo', runnerMat: 'stripe', courtFloor: 'block', surf: 'stone', beam: '#1d2233', rivet: '#4f5f99', ceiling: '#e6e6ea', stringer: '#b8b6b0', border: '#8e9b8a', brass: '#b0aca0', cord: '#dcdfe8', shade: '#4f5f99', K: 3200, power: 15, glowSky: '#f2eee8', glowGround: '#a0a09c', glow: 0.17,
    field: ['#8a8c94', '#82848c'], runner: ['#8e9b8a', '#4f5f99'], band: '#1d2233', baffles: true, bunting: false, cloth: true, festive: null, lanterns: null },
  lamp: { K: 0, power: 1.0 },
};

// Early quarters: shade lilac and felt; 3,000 K, and by vote the lamps drop to 30% at 20:00 (the street is kept dim).
export const EARLY = {
  fin: [
    { mat: 'plaster', tint: '#9a93ad', dado: { h: 1.1, mat: 'felt', tint: '#6e6884' }, trim: '#dcdfe8', door: '#4f5f99', curtain: '#6e6884' },
    { mat: 'paint', tint: '#b2acc2', dado: { h: 1.0, mat: 'felt', tint: '#9a93ad' }, trim: '#1d2233', door: '#6e6884', curtain: '#dcdfe8' },
    { mat: 'plaster', tint: '#c4c0d0', dado: { h: 1.2, mat: 'paint', tint: '#6e6884' }, trim: '#4f5f99', door: '#1d2233', curtain: '#9a93ad' },
    { mat: 'felt', tint: '#8a84a0', dado: null, trim: '#dcdfe8', door: '#4f5f99', curtain: '#4f5f99' },
    { mat: 'paint', tint: '#dcdfe8', dado: { h: 1.0, mat: 'felt', tint: '#9a93ad' }, trim: '#6e6884', door: '#9a93ad', curtain: '#6e6884' },
  ],
  shop: [
    { wall: '#c4c0d0', dado: '#6e6884', floor: ['carpet', '#7a7490'], frame: '#4f5f99', plinth: '#6e6884', awning: ['#9a93ad', '#dcdfe8'], sign: ['#1d2233', '#dcdfe8', '#e9a6c2'] },
    { wall: '#b8b2c6', dado: '#4f5f99', floor: ['terrazzo', '#a8a4ac'], frame: '#1d2233', plinth: '#4f5f99', awning: ['#6e6884', '#c4c0d0'], sign: ['#4f5f99', '#dcdfe8', '#9a93ad'] },
    { wall: '#d4d0dc', dado: '#9a93ad', floor: ['rush', '#9a9488'], frame: '#6e6884', plinth: '#9a93ad', awning: ['#4f5f99', '#9a93ad'], sign: ['#1d2233', '#d4d0dc', '#ffc470'] },
  ],
  court: [
    { field: '#a8a4ac', band: '#6e6884', runner: '#9a93ad', slab: '#c4c0d0', rail: '#4f5f99', ceilA: '#e8e4f0', ceilB: '#d4cee2', sky: '#ddd8e8', ground: '#8a8494', stall: '#6e6884' },
    { field: '#b0acb4', band: '#4f5f99', runner: '#6e6884', slab: '#d4d0dc', rail: '#1d2233', ceilA: '#ece8f2', ceilB: '#d8d2e4', sky: '#e2deec', ground: '#8e8898', stall: '#9a93ad' },
  ],
  felt: ['#9a93ad', '#6e6884', '#4f5f99', '#c4c0d0'],
  lantern: ['#ffd8b0', '#e8d0e0'],
  cloth: ['#9a93ad', '#6e6884'],
  flags: ['#9a93ad', '#dcdfe8', '#6e6884'],
  street: { floor: 'rush', runnerMat: 'felt', courtFloor: 'weave', surf: 'felt', beam: '#4f5f99', rivet: '#1d2233', ceiling: '#b8b2c6', stringer: '#9a93ad', border: '#6e6884', brass: '#9a94a8', cord: '#c4c0d0', shade: '#6e6884', K: 3000, power: 12, glowSky: '#e6dce8', glowGround: '#7a7488', glow: 0.11,
    field: ['#7a7490', '#726c88'], runner: ['#9a93ad', '#6e6884'], band: '#4f5f99', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: -150, power: 0.7 },
};

// Lease quarters: pale and bud pink, carpet; 2,900 K and soft, slow lifts.
export const LEASE = {
  fin: [
    { mat: 'plaster', tint: '#fff4fb', dado: { h: 1.0, mat: 'paint', tint: '#b9708f' }, trim: '#1d2233', door: '#b9708f', curtain: '#e9a6c2' },
    { mat: 'paint', tint: '#f4e8ee', dado: { h: 1.1, mat: 'pattern', tint: '#b9708f' }, trim: '#fff4fb', door: '#1d2233', curtain: '#fff4fb' },
    { mat: 'flute', tint: '#f6eef2', dado: null, trim: '#b9708f', door: '#b9708f', curtain: '#f4f1ec' },
    { mat: 'plaster', tint: '#ecdfe6', dado: { h: 0.95, mat: 'paint', tint: '#1d2233' }, trim: '#e9a6c2', door: '#4f5f99', curtain: '#e9a6c2' },
    { mat: 'paint', tint: '#b9708f', dado: { h: 1.0, mat: 'paint', tint: '#7e4a62' }, trim: '#fff4fb', door: '#fff4fb', curtain: '#fff4fb' },
  ],
  shop: [
    { wall: '#fff4fb', dado: '#b9708f', floor: ['carpet', '#b9708f'], frame: '#1d2233', plinth: '#b9708f', awning: ['#b9708f', '#fff4fb'], sign: ['#1d2233', '#fff4fb', '#e9a6c2'] },
    { wall: '#f4e8ee', dado: '#1d2233', floor: ['carpet', '#8a5a74'], frame: '#b9708f', plinth: '#1d2233', awning: ['#fff4fb', '#b9708f'], sign: ['#b9708f', '#fff4fb', '#ffc470'] },
    { wall: '#f6eef2', dado: '#e9a6c2', floor: ['terrazzo', '#d0c8cc'], frame: '#1d2233', plinth: '#b9708f', awning: ['#e9a6c2', '#1d2233'], sign: ['#1d2233', '#e9a6c2', '#fff4fb'] },
  ],
  court: [
    { field: '#d0c8cc', band: '#b9708f', runner: '#e9a6c2', slab: '#fff4fb', rail: '#1d2233', ceilA: '#fff6fa', ceilB: '#fbe8f0', sky: '#fff4f8', ground: '#c4b4bc', stall: '#b9708f' },
    { field: '#d8d0d2', band: '#1d2233', runner: '#b9708f', slab: '#f4e8ee', rail: '#b9708f', ceilA: '#fff8fa', ceilB: '#f6e6f0', sky: '#fff6f8', ground: '#c8bcc0', stall: '#e9a6c2' },
  ],
  felt: ['#b9708f', '#e9a6c2', '#fff4fb', '#1d2233'],
  lantern: ['#ffe4ec', '#ffd6b8'],
  cloth: ['#b9708f', '#e9a6c2', '#fff4fb'],
  flags: ['#b9708f', '#fff4fb', '#e9a6c2'],
  street: { floor: 'stone', runnerMat: 'carpet', courtFloor: 'terrazzo', surf: 'carpet', beam: '#1d2233', rivet: '#7e4a62', ceiling: '#f6eef2', stringer: '#d0c8cc', border: '#b9708f', brass: '#c8a888', cord: '#fff4fb', shade: '#b9708f', K: 2900, power: 12, glowSky: '#ffe8ee', glowGround: '#b89aa8', glow: 0.19,
    field: ['#b9708f', '#a8667f'], runner: ['#e9a6c2', '#fff4fb'], band: '#1d2233', baffles: true, bunting: false, cloth: true, festive: false, lanterns: null },
  lamp: { K: -200, power: 0.9 },
};

// ---- how people dress (src/sim/people_rig.js; src/drums/README.md "People"): section 2, Dress
// Most wear mended plain cloth in mist, hairleaf and ink, and on a fair night one thing in rose or gold.
export const PEOPLE = {
  tops: ['#dcdfe8', '#8e9b8a', '#1d2233', '#4f5f99', '#b8b6b0', '#c8ccd6', '#6b7178', '#2e3a6b', '#7a8478', '#a8acb8', '#3a4058', '#9aa49a', '#4a63b5', '#f4f1ec', '#9a93ad'],
  linings: ['#e9a6c2', '#ffc470', '#4a63b5', '#dcdfe8', '#b9708f', '#8e9b8a', '#fff4fb'],
  bottoms: ['#1d2233', '#2e3a6b', '#4f5f99', '#6b7178', '#3a4058', '#5a6070', '#8e9b8a', '#262a3a'],
  shoes: ['#1d2233', '#3a3e48', '#6b7178', '#4f5f99', '#5a5650', '#2e3a6b'],
  aprons: ['#f4f1ec', '#1d2233', '#8e9b8a', '#dcdfe8'],
  bags: ['#1d2233', '#4f5f99', '#6b7178', '#8e9b8a', '#e9a6c2'],
  hats: ['#e9a6c2', '#4a63b5', '#1d2233', '#ffc470', '#dcdfe8'],
  patches: ['#4a63b5', '#e9a6c2', '#ffc470', '#8e9b8a'],
  hairDyed: ['#4a63b5', '#e9a6c2', '#7f95e0', '#b9708f'],
  apron: 0.07, hat: 0.07, kerchief: 0.1, satchel: 0.2, shawl: 0.1, shawlElder: 0.34, sash: 0.18, patch: 0.3, plainBottom: 0.84, dyed: 0.09,
  garment: { short: 0.36, long: 0.26, skirt: 0.2, none: 0.18 },
  hairStyles: { short: 0.24, tied: 0.15, long: 0.13, bun: 0.1, cropped: 0.16, bald: 0.06, cap: 0.06, scarf: 0.1 },
};
export const PEOPLE_BY_REGION = {
  // striped aprons and waistcoats, rose scarves, ticket satchels
  lantern: { shift: -2, shiftShare: 0.5, tops: ['#4a63b5', '#dcdfe8', '#e9a6c2', '#1d2233', '#fff4fb', '#ffc470', '#4f5f99', '#b8b6b0'], linings: ['#e9a6c2', '#ffc470', '#4a63b5'],
    aprons: ['#4a63b5', '#e9a6c2', '#1d2233'], apron: 0.16, satchel: 0.34, sash: 0.36, kerchief: 0.18, hats: ['#e9a6c2', '#ffc470', '#4a63b5'], hat: 0.12, dyed: 0.15 },
  // kitchen white, ink aprons, kerchiefs, spectacles for reading files
  arrivals: { tops: ['#f4f1ec', '#fff4fb', '#1d2233', '#dcdfe8', '#4f5f99', '#f4f1ec', '#b8b6b0'], aprons: ['#1d2233', '#2e3a6b', '#f4f1ec'], apron: 0.38,
    kerchief: 0.3, satchel: 0.12, garment: { short: 0.5, long: 0.2, skirt: 0.12, none: 0.18 } },
  // indigo overalls, chain-steel caps, a rag in the back pocket
  gantry: { tops: ['#2e3a6b', '#2e3a6b', '#6b7178', '#3a4058', '#4f5f99', '#8a9098'], bottoms: ['#2e3a6b', '#1d2233', '#3a4058', '#6b7178'], hats: ['#6b7178', '#2e3a6b'], hat: 0.24,
    apron: 0.2, aprons: ['#2e3a6b', '#6b7178'], satchel: 0.05, patch: 0.4, patches: ['#6b7178', '#4f5f99', '#e9a6c2'],
    garment: { short: 3, long: 1, skirt: 0.4, none: 2 }, hairStyles: { short: 0.24, tied: 0.16, long: 0.06, bun: 0.08, cropped: 0.22, bald: 0.08, cap: 0.22, scarf: 0.06 } },
  // even green cardigans, garden aprons, soil on the knees
  evens: { tops: ['#6f9a4e', '#6f9a4e', '#dcdfe8', '#8e9b8a', '#5e8642', '#f4f1ec', '#b8b6b0'], aprons: ['#8e9b8a', '#6f9a4e', '#5a5650'], apron: 0.3,
    patches: ['#6f9a4e', '#8e9b8a', '#5a5650'], satchel: 0.08, sash: 0.05, dyed: 0.03 },
  // anything, mended, a satchel
  weekday: { patch: 0.36, satchel: 0.3 },
  // lilac and mist, felt slippers, a scarf over the ears after eight
  early: { shift: 3.5, shiftShare: 0.8, tops: ['#9a93ad', '#dcdfe8', '#6e6884', '#c4c0d0', '#4f5f99', '#b2acc2'], shoes: ['#9a93ad', '#6e6884', '#5a5650'], shawl: 0.24, shawlElder: 0.5,
    hairStyles: { short: 0.2, tied: 0.14, long: 0.08, bun: 0.12, cropped: 0.14, bald: 0.06, cap: 0.06, scarf: 0.3 }, sash: 0.06, dyed: 0.04 },
  // bud pink shawls, pale coats, a seat ticket in the hat band
  lease: { tops: ['#fff4fb', '#f4e8ee', '#b9708f', '#dcdfe8', '#e9a6c2', '#1d2233'], linings: ['#b9708f', '#e9a6c2', '#ffc470'], shawl: 0.36, shawlElder: 0.72,
    hats: ['#fff4fb', '#b9708f', '#1d2233'], hat: 0.18, satchel: 0.04, patch: 0.1, garment: { short: 0.2, long: 0.5, skirt: 0.2, none: 0.1 } },
};
