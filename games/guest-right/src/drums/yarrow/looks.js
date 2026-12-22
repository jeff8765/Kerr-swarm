// Yarrow's looks: the drum's base colours and each region's, from the design's palette (content/drums/yarrow.md,
// section 2). Wood and white: gesso #e9e6dc, workshop white #f6fbff, graphite #2b2f33, bench slate #55636b, shaving
// #e2c690, oiled ash #b08552, walnut #5c4029, chalk-line blue #2f6fb5, tag buff #e8d9b0, marking red #b3372b, rush green
// #7c8a4a, glue amber #c98a2b, stock grey #8d9196, afternoon rose #d7a6a0. The school colours go two to a school.
// Light by region (section 2): Yards 4,000 K bright, Schools 4,000 K the brightest, Knock-down 3,200 K yellowish and a
// little dim, Sitters 3,000 K standard, Bare 3,500 K dim, Old Benches 5,000 K "bench light", even and shadowless.
// Data only: shapes as in src/world/look.js.

// the drum's own base, for anything built by hand: gesso and oiled ash with a chalk-line blue
export const BASE_LOOK = {
  fin: [
    { mat: 'plaster', tint: '#e9e6dc', dado: { h: 1.0, mat: 'wood', tint: '#b08552' }, trim: '#2f6fb5', door: '#b08552', curtain: '#e8d9b0' },
    { mat: 'paint', tint: '#efe9da', dado: { h: 1.1, mat: 'slate', tint: '#2b2f33' }, trim: '#b08552', door: '#2f6fb5', curtain: '#e9e6dc' },
  ],
  felt: ['#2f6fb5', '#b08552', '#55636b', '#7c8a4a'],
  street: { beam: '#b08552', rivet: '#5c4029', ceiling: '#efe9da', stringer: '#c9a46a', border: '#2f6fb5', brass: '#c98a2b', cord: '#e8d9b0', shade: '#2f6fb5',
    K: 3600, power: 15, glowSky: '#f2f4f2', glowGround: '#b8a07c', glow: 0.18 },
  lamp: { K: 400, power: 1 },
};

// The Yards: shaving planks, oiled ash doors, chalk-line blue awnings; 4,000 K, bright, so a joint can be seen across a street.
export const YARDS = {
  fin: [
    { mat: 'planks', tint: '#e2c690', dado: { h: 1.0, mat: 'wood', tint: '#b08552' }, trim: '#5c4029', door: '#b08552', curtain: '#2f6fb5' },
    { mat: 'plaster', tint: '#e9e6dc', dado: { h: 1.1, mat: 'planks', tint: '#b08552' }, trim: '#2f6fb5', door: '#b08552', curtain: '#e8d9b0' },
    { mat: 'wood', tint: '#d8b97e', dado: { h: 0.9, mat: 'wood', tint: '#5c4029' }, trim: '#e9e6dc', door: '#2f6fb5', curtain: '#e9e6dc' },
    { mat: 'paint', tint: '#efe8d6', dado: { h: 1.0, mat: 'slate', tint: '#2b2f33' }, trim: '#b08552', door: '#5c4029', curtain: '#e2c690' },
    { mat: 'planks', tint: '#caa66a', dado: null, trim: '#2b2f33', door: '#b08552', curtain: '#2f6fb5' },
  ],
  shop: [
    { wall: '#efe6cf', dado: '#b08552', floor: ['planks', '#c9a46a'], frame: '#b08552', plinth: '#5c4029', awning: ['#2f6fb5', '#f6fbff'], sign: ['#2b2f33', '#f6fbff', '#c98a2b'] },
    { wall: '#e2c690', dado: '#5c4029', floor: ['wood', '#a8824e'], frame: '#5c4029', plinth: '#2b2f33', awning: ['#2f6fb5', '#e2c690'], sign: ['#b08552', '#f6fbff', '#2b2f33'] },
    { wall: '#e9e6dc', dado: '#2f6fb5', floor: ['planks', '#b8925a'], frame: '#2b2f33', plinth: '#b08552', awning: ['#f6fbff', '#2f6fb5'], sign: ['#2f6fb5', '#f6fbff', '#e2c690'] },
  ],
  court: [
    { field: '#d9c08e', band: '#2f6fb5', runner: '#b08552', slab: '#e9e6dc', rail: '#5c4029', ceilA: '#f6fbff', ceilB: '#e6eef6', sky: '#eef3f8', ground: '#c8ae7c', stall: '#2f6fb5' },
    { field: '#cdb586', band: '#b08552', runner: '#2f6fb5', slab: '#efe8d6', rail: '#2b2f33', ceilA: '#f8fbff', ceilB: '#e2ebf4', sky: '#ecf2f8', ground: '#bfa676', stall: '#b08552' },
  ],
  felt: ['#2f6fb5', '#b08552', '#5c4029', '#e2c690'],
  lantern: ['#f6fbff', '#eef4fa'],
  cloth: ['#2f6fb5', '#e2c690', '#b08552'],
  flags: ['#2f6fb5', '#f6fbff', '#b08552'],
  street: { floor: 'planks', runnerMat: 'stripe', courtFloor: 'planks', surf: 'wood', beam: '#b08552', rivet: '#5c4029', ceiling: '#efe8d6', stringer: '#c9a46a', border: '#2f6fb5', brass: '#c98a2b', cord: '#e2c690', shade: '#2f6fb5', K: 4000, power: 17,
    glowSky: '#f2f6fa', glowGround: '#c8a878', glow: 0.2, field: ['#c9a46a', '#bc9860'], runner: ['#2f6fb5', '#b08552'], band: '#5c4029',
    baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 900, power: 1.05 },
};

// The Schools: workshop white and graphite, the school colours on lockers, doors and sashes; 4,000 K at 1.1, the brightest
// streets in the drum. The only quarters strung with colour: the schools' flags over the arcades.
export const SCHOOLS = {
  fin: [
    { mat: 'panel', tint: '#f6fbff', dado: { h: 1.1, mat: 'slate', tint: '#2b2f33' }, trim: '#2b2f33', door: '#e8402a', curtain: '#f6fbff' },
    { mat: 'paint', tint: '#eef3f6', dado: { h: 1.0, mat: 'paint', tint: '#1f6fd1' }, trim: '#2b2f33', door: '#f5b800', curtain: '#1f2326' },
    { mat: 'plaster', tint: '#f2f4f2', dado: { h: 1.2, mat: 'slate', tint: '#2b2f33' }, trim: '#18a37a', door: '#18a37a', curtain: '#f5d84a' },
    { mat: 'panel', tint: '#e6ecf0', dado: { h: 1.0, mat: 'wood', tint: '#2b2f33' }, trim: '#f6fbff', door: '#d03a8c', curtain: '#f6efe0' },
    { mat: 'paint', tint: '#2b2f33', dado: { h: 1.0, mat: 'paint', tint: '#f6fbff' }, trim: '#ff7a1a', door: '#16808a', curtain: '#ff7a1a' },
    { mat: 'plaster', tint: '#f6fbff', dado: { h: 1.1, mat: 'tile', tint: '#24306e' }, trim: '#5bc8e8', door: '#7b4fc9', curtain: '#f5b800' },
  ],
  shop: [
    { wall: '#f6fbff', dado: '#2b2f33', floor: ['planks', '#c9a46a'], frame: '#2b2f33', plinth: '#2b2f33', awning: ['#2f6fb5', '#f6fbff'], sign: ['#2b2f33', '#f6fbff', '#e8402a'] },
    { wall: '#eef3f6', dado: '#1f6fd1', floor: ['wood', '#b8925a'], frame: '#1f2326', plinth: '#1f6fd1', awning: ['#f5b800', '#1f2326'], sign: ['#1f2326', '#f5b800', '#f6fbff'] },
    { wall: '#f2f4f2', dado: '#18a37a', floor: ['speckle', '#55636b'], frame: '#2b2f33', plinth: '#18a37a', awning: ['#18a37a', '#f5d84a'], sign: ['#2b2f33', '#f6fbff', '#18a37a'] },
    { wall: '#f6fbff', dado: '#d03a8c', floor: ['planks', '#c09a64'], frame: '#2b2f33', plinth: '#2b2f33', awning: ['#d03a8c', '#f6efe0'], sign: ['#2b2f33', '#f6efe0', '#d03a8c'] },
  ],
  court: [
    { field: '#cfd6da', band: '#2b2f33', runner: '#2f6fb5', slab: '#f6fbff', rail: '#2b2f33', ceilA: '#ffffff', ceilB: '#eaf2fa', sky: '#f4f8fc', ground: '#b8c2c8', stall: '#e8402a' },
    { field: '#d8dcd8', band: '#1f6fd1', runner: '#2b2f33', slab: '#eef3f6', rail: '#1f2326', ceilA: '#fdfeff', ceilB: '#e6eef8', sky: '#f2f6fa', ground: '#bcc4c6', stall: '#f5b800' },
  ],
  felt: ['#2f6fb5', '#2b2f33', '#e8402a', '#18a37a'],
  lantern: ['#f6fbff', '#e8f2ff'],
  cloth: ['#e8402a', '#f5b800', '#1f6fd1', '#18a37a', '#ff7a1a', '#d03a8c', '#5bc8e8', '#7b4fc9'],
  flags: ['#e8402a', '#f6fbff', '#f5b800', '#1f6fd1', '#18a37a', '#f5d84a', '#ff7a1a', '#16808a', '#d03a8c', '#5bc8e8', '#24306e', '#7b4fc9'],
  street: { floor: 'planks', runnerMat: 'stripe', courtFloor: 'block', surf: 'wood', beam: '#2b2f33', rivet: '#1f2326', ceiling: '#f6fbff', stringer: '#55636b', border: '#2f6fb5', brass: '#9aa4aa', cord: '#f6fbff', shade: '#2b2f33', K: 4000, power: 21,
    glowSky: '#f4f8ff', glowGround: '#9aa6b0', glow: 0.24, field: ['#d4d8da', '#c8cdd0'], runner: ['#2f6fb5', '#2b2f33'], band: '#2b2f33',
    baffles: false, bunting: true, cloth: false, festive: true, lanterns: false },
  lamp: { K: 1000, power: 1.15 },
};

// The Knock-down: stock grey block walls, deckplate, glue amber doors, sorted heaps behind grilles; 3,200 K at 0.9,
// yellowish, so metal and wood can be told apart at a glance.
export const KNOCKDOWN = {
  fin: [
    { mat: 'block', tint: '#8d9196', dado: { h: 1.2, mat: 'deckplate', tint: '#55636b' }, trim: '#c98a2b', door: '#c98a2b', curtain: '#e8d9b0' },
    { mat: 'concrete', tint: '#a2a6aa', dado: { h: 1.0, mat: 'panel', tint: '#55636b' }, trim: '#2b2f33', door: '#c98a2b', curtain: '#8d9196' },
    { mat: 'block', tint: '#b4b6b4', dado: { h: 1.1, mat: 'concrete', tint: '#6e7276' }, trim: '#c98a2b', door: '#2b2f33', curtain: '#c98a2b' },
    { mat: 'panel', tint: '#7a7e82', dado: { h: 0.9, mat: 'deckplate', tint: '#4a4e52' }, trim: '#e8d9b0', door: '#c98a2b', curtain: '#e8d9b0' },
    { mat: 'concrete', tint: '#9a9c98', dado: { h: 1.0, mat: 'brushed', tint: '#6e7276' }, trim: '#c98a2b', door: '#b3372b', curtain: '#8d9196' },
  ],
  shop: [
    { wall: '#b4b6b4', dado: '#55636b', floor: ['deckplate', '#7a7e82'], frame: '#2b2f33', plinth: '#55636b', awning: ['#c98a2b', '#8d9196'], sign: ['#2b2f33', '#e8d9b0', '#c98a2b'] },
    { wall: '#a2a6aa', dado: '#c98a2b', floor: ['concrete', '#8d9196'], frame: '#55636b', plinth: '#c98a2b', awning: ['#8d9196', '#c98a2b'], sign: ['#c98a2b', '#2b2f33', '#e8d9b0'] },
    { wall: '#c4c6c2', dado: '#2b2f33', floor: ['speckle', '#6e7276'], frame: '#c98a2b', plinth: '#2b2f33', awning: ['#55636b', '#e8d9b0'], sign: ['#2b2f33', '#f6fbff', '#b3372b'] },
  ],
  court: [
    { field: '#9a9c98', band: '#c98a2b', runner: '#55636b', slab: '#b4b6b4', rail: '#2b2f33', ceilA: '#fff2dc', ceilB: '#f4e2c0', sky: '#f6ead6', ground: '#8a8a84', stall: '#c98a2b' },
    { field: '#a8a6a0', band: '#55636b', runner: '#c98a2b', slab: '#c4c6c2', rail: '#4a4e52', ceilA: '#fff0d8', ceilB: '#f0dcb8', sky: '#f4e8d4', ground: '#86847e', stall: '#8d9196' },
  ],
  felt: ['#8d9196', '#c98a2b', '#55636b'],
  lantern: ['#ffd9a0', '#ffcf88'],
  cloth: ['#c98a2b', '#8d9196'],
  flags: ['#c98a2b', '#8d9196', '#e8d9b0'],
  street: { floor: 'deckplate', runnerMat: 'stripe', courtFloor: 'concrete', surf: 'metal', beam: '#4a4e52', rivet: '#2b2f33', ceiling: '#a2a6aa', stringer: '#6e7276', border: '#c98a2b', brass: '#c98a2b', cord: '#e8d9b0', shade: '#55636b', K: 3200, power: 13,
    glowSky: '#f6e2c0', glowGround: '#8a8070', glow: 0.16, field: ['#8d9196', '#84888c'], runner: ['#c98a2b', '#55636b'], band: '#4a4e52',
    baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 300, power: 0.95 },
};

// Sitters' quarters: gesso walls, rush green doors and awnings, terrazzo, rose in the front rooms; 3,000 K at the standard level.
export const SITTERS = {
  fin: [
    { mat: 'plaster', tint: '#e9e6dc', dado: { h: 1.0, mat: 'tile', tint: '#7c8a4a' }, trim: '#7c8a4a', door: '#7c8a4a', curtain: '#d7a6a0' },
    { mat: 'paint', tint: '#efe9da', dado: { h: 1.1, mat: 'wood', tint: '#5c4029' }, trim: '#2f6fb5', door: '#7c8a4a', curtain: '#e8d9b0' },
    { mat: 'plaster', tint: '#e2dccb', dado: { h: 0.95, mat: 'pattern', tint: '#7c8a4a' }, trim: '#e9e6dc', door: '#2f6fb5', curtain: '#d7a6a0' },
    { mat: 'paint', tint: '#ece3d4', dado: { h: 1.0, mat: 'wood', tint: '#5c4029' }, trim: '#d7a6a0', door: '#7c8a4a', curtain: '#d7a6a0' },
    { mat: 'block', tint: '#e6e0d0', dado: { h: 1.0, mat: 'tile', tint: '#55636b' }, trim: '#7c8a4a', door: '#b08552', curtain: '#a99bbd' },
    { mat: 'plaster', tint: '#a9b48a', dado: { h: 1.0, mat: 'wood', tint: '#5c4029' }, trim: '#efe9da', door: '#e9e6dc', curtain: '#d7a6a0' },
  ],
  shop: [
    { wall: '#efe9da', dado: '#7c8a4a', floor: ['terrazzo', '#d6cfbf'], frame: '#7c8a4a', plinth: '#5c4029', awning: ['#7c8a4a', '#efe9da'], sign: ['#2b2f33', '#efe9da', '#7c8a4a'] },
    { wall: '#e9e6dc', dado: '#2f6fb5', floor: ['terrazzo', '#cfc8b6'], frame: '#2f6fb5', plinth: '#55636b', awning: ['#2f6fb5', '#e9e6dc'], sign: ['#2f6fb5', '#f6fbff', '#e8d9b0'] },
    { wall: '#f0e6dc', dado: '#d7a6a0', floor: ['tile', '#c9bfae'], frame: '#5c4029', plinth: '#7c8a4a', awning: ['#d7a6a0', '#efe9da'], sign: ['#5c4029', '#f3ecdc', '#d7a6a0'] },
  ],
  court: [
    { field: '#d6cfbf', band: '#7c8a4a', runner: '#d7a6a0', slab: '#efe9da', rail: '#5c4029', ceilA: '#fff6e8', ceilB: '#f2ecd8', sky: '#f8f2e4', ground: '#c4bca6', stall: '#7c8a4a' },
    { field: '#cfc8b6', band: '#2f6fb5', runner: '#7c8a4a', slab: '#e9e6dc', rail: '#55636b', ceilA: '#fbf4e6', ceilB: '#eae8d4', sky: '#f4f0e2', ground: '#bcb49e', stall: '#d7a6a0' },
  ],
  felt: ['#7c8a4a', '#d7a6a0', '#2f6fb5', '#a99bbd'],
  lantern: ['#ffd9b0', '#ffe6c8'],
  cloth: ['#7c8a4a', '#d7a6a0', '#e9e6dc'],
  flags: ['#7c8a4a', '#efe9da', '#d7a6a0', '#2f6fb5'],
  street: { floor: 'terrazzo', runnerMat: 'rush', courtFloor: 'terrazzo', surf: 'tile', beam: '#5c4029', rivet: '#3a2a1c', ceiling: '#e6e0d0', stringer: '#a8a08a', border: '#7c8a4a', brass: '#b08552', cord: '#e9e6dc', shade: '#7c8a4a', K: 3000, power: 15,
    glowSky: '#fff0d8', glowGround: '#b0a080', glow: 0.18, field: ['#d6cfbf', '#ccc4b2'], runner: ['#7c8a4a', '#d7a6a0'], band: '#5c4029',
    baffles: true, bunting: false, cloth: true, festive: null, lanterns: false },
  lamp: { K: 0, power: 1 },
};

// Bare quarters: bare gesso, bench slate doors, speckle floors, one colour a block (the lending hall's door) and nothing on
// the walls; 3,500 K at 0.9.
export const BARE = {
  fin: [
    { mat: 'plaster', tint: '#e9e6dc', dado: null, trim: '#55636b', door: '#55636b', curtain: '#e9e6dc' },
    { mat: 'paint', tint: '#e4e1d7', dado: { h: 1.0, mat: 'paint', tint: '#55636b' }, trim: '#e9e6dc', door: '#55636b', curtain: '#e4e1d7' },
    { mat: 'plaster', tint: '#dedbd0', dado: null, trim: '#8d9196', door: '#55636b', curtain: '#e9e6dc' },
    { mat: 'paint', tint: '#ebe8df', dado: { h: 0.9, mat: 'plain', tint: '#8d9196' }, trim: '#55636b', door: '#55636b', curtain: '#ebe8df' },
    { mat: 'plaster', tint: '#e2dfd4', dado: null, trim: '#55636b', door: '#55636b', curtain: '#e2dfd4' },
  ],
  shop: [
    { wall: '#e9e6dc', dado: '#55636b', floor: ['speckle', '#8d9196'], frame: '#55636b', plinth: '#55636b', awning: ['#e9e6dc', '#55636b'], sign: ['#55636b', '#e9e6dc', '#e9e6dc'] },
    { wall: '#e4e1d7', dado: '#8d9196', floor: ['speckle', '#6e7276'], frame: '#55636b', plinth: '#8d9196', awning: ['#55636b', '#e4e1d7'], sign: ['#e9e6dc', '#55636b', '#55636b'] },
    { wall: '#dedbd0', dado: '#55636b', floor: ['concrete', '#a8a8a0'], frame: '#2b2f33', plinth: '#55636b', awning: ['#8d9196', '#e9e6dc'], sign: ['#2b2f33', '#e9e6dc', '#8d9196'] },
  ],
  court: [
    { field: '#c8c6be', band: '#55636b', runner: '#8d9196', slab: '#e2dfd4', rail: '#55636b', ceilA: '#f4f6f6', ceilB: '#e6e8e6', sky: '#eef0ee', ground: '#b0aea6', stall: '#55636b' },
    { field: '#d0cec6', band: '#8d9196', runner: '#55636b', slab: '#e9e6dc', rail: '#2b2f33', ceilA: '#f2f4f2', ceilB: '#e2e4e2', sky: '#ecedea', ground: '#aaa8a0', stall: '#8d9196' },
  ],
  felt: ['#55636b', '#8d9196'],
  lantern: ['#f2ece0'],
  cloth: ['#55636b'],
  flags: ['#55636b', '#e9e6dc'],
  street: { floor: 'concrete', runnerMat: 'pattern', courtFloor: 'concrete', surf: 'stone', beam: '#55636b', rivet: '#2b2f33', ceiling: '#e2dfd4', stringer: '#8d9196', border: '#55636b', brass: '#8d9196', cord: '#e9e6dc', shade: '#55636b', K: 3500, power: 11,
    glowSky: '#eeeeea', glowGround: '#9a988e', glow: 0.12, field: ['#b8b6ae', '#b0aea6'], runner: ['#55636b', '#8d9196'], band: '#55636b',
    baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 500, power: 0.88 },
};

// The Old Benches: workshop white walls, walnut doors, plank floors; glass-roofed courts under bench light, 5,000 K, even
// and shadowless, so an old eye can see a hair's step in a joint. Rose and lavender shawls.
export const OLDBENCH = {
  fin: [
    { mat: 'plaster', tint: '#f6fbff', dado: { h: 1.0, mat: 'wood', tint: '#5c4029' }, trim: '#5c4029', door: '#5c4029', curtain: '#d7a6a0' },
    { mat: 'paint', tint: '#f0f2ee', dado: { h: 1.1, mat: 'wood', tint: '#4a3322' }, trim: '#b08552', door: '#5c4029', curtain: '#a99bbd' },
    { mat: 'flute', tint: '#eceee8', dado: null, trim: '#5c4029', door: '#4a3322', curtain: '#f6fbff' },
    { mat: 'plaster', tint: '#e9e6dc', dado: { h: 0.95, mat: 'planks', tint: '#5c4029' }, trim: '#f6fbff', door: '#5c4029', curtain: '#d7a6a0' },
    { mat: 'paint', tint: '#5c4029', dado: { h: 1.0, mat: 'wood', tint: '#3a2618' }, trim: '#f6fbff', door: '#e2c690', curtain: '#f6fbff' },
  ],
  shop: [
    { wall: '#f6fbff', dado: '#5c4029', floor: ['planks', '#8a6a48'], frame: '#5c4029', plinth: '#4a3322', awning: ['#5c4029', '#f6fbff'], sign: ['#5c4029', '#f6fbff', '#c98a2b'] },
    { wall: '#f0f2ee', dado: '#4a3322', floor: ['wood', '#6e5236'], frame: '#4a3322', plinth: '#5c4029', awning: ['#f6fbff', '#5c4029'], sign: ['#2b2f33', '#f6fbff', '#d7a6a0'] },
    { wall: '#e9e6dc', dado: '#b08552', floor: ['carpet', '#a99bbd'], frame: '#5c4029', plinth: '#b08552', awning: ['#a99bbd', '#f6fbff'], sign: ['#4a3322', '#f3ecdc', '#a99bbd'] },
  ],
  court: [
    { field: '#cdb894', band: '#5c4029', runner: '#d7a6a0', slab: '#f6fbff', rail: '#5c4029', ceilA: '#f4f8ff', ceilB: '#eef4ff', sky: '#f6faff', ground: '#b8a080', stall: '#5c4029' },
    { field: '#c4ae8a', band: '#4a3322', runner: '#a99bbd', slab: '#f0f2ee', rail: '#4a3322', ceilA: '#f2f6ff', ceilB: '#e8f0fc', sky: '#f4f8fe', ground: '#b09878', stall: '#a99bbd' },
  ],
  felt: ['#5c4029', '#d7a6a0', '#a99bbd'],
  lantern: ['#f6fbff', '#eef4ff'],
  cloth: ['#5c4029', '#d7a6a0', '#a99bbd'],
  flags: ['#5c4029', '#f6fbff', '#d7a6a0'],
  street: { floor: 'planks', runnerMat: 'carpet', courtFloor: 'planks', surf: 'wood', beam: '#5c4029', rivet: '#3a2618', ceiling: '#f6fbff', stringer: '#b08552', border: '#5c4029', brass: '#c98a2b', cord: '#f6fbff', shade: '#5c4029', K: 5000, power: 15,
    glowSky: '#f4f8ff', glowGround: '#c0b0a0', glow: 0.3, field: ['#8a6a48', '#7e6040'], runner: ['#5c4029', '#d7a6a0'], band: '#4a3322',
    baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 1800, power: 1.0 },
};

// ---- how people dress (src/sim/people_rig.js; src/drums/README.md "People"): section 2, Dress
// Most working people wear a canvas apron with a pencil pocket, sleeves rolled, and one mend that shows.
export const PEOPLE = {
  tops: ['#c9b98f', '#2b2f33', '#2f6fb5', '#b08552', '#7c8a4a', '#e8d9b0', '#8d9196', '#e9e6dc', '#d7a6a0', '#a99bbd', '#5c4029', '#55636b', '#f6fbff', '#3d5a80', '#b3372b'],
  linings: ['#2f6fb5', '#b3372b', '#c98a2b', '#e8d9b0', '#7c8a4a', '#d7a6a0', '#f6fbff'],
  bottoms: ['#2b2f33', '#55636b', '#5c4029', '#3a3a3e', '#8d9196', '#4a3b2e', '#2f4a6b', '#6e6248'],
  shoes: ['#5c4029', '#2b2f33', '#3a2a20', '#7a5233', '#8d9196', '#4a3b2e'],
  aprons: ['#c9b98f', '#b8a77c', '#d8caa2', '#5c4029', '#55636b'],
  bags: ['#c9b98f', '#5c4029', '#7a5233', '#55636b'],
  hats: ['#2b2f33', '#c9b98f', '#55636b', '#2f6fb5', '#7c8a4a'],
  patches: ['#b3372b', '#2f6fb5', '#c98a2b', '#e8d9b0', '#7c8a4a', '#d7a6a0'],
  hairDyed: ['#2f6fb5', '#b3372b', '#7b4fc9', '#18a37a'],
  apron: 0.3, hat: 0.06, kerchief: 0.08, satchel: 0.2, shawl: 0.1, shawlElder: 0.36, sash: 0.18, patch: 0.45, plainBottom: 0.86, dyed: 0.06,
  garment: { short: 0.4, long: 0.22, skirt: 0.18, none: 0.2 },
  hairStyles: { short: 0.24, tied: 0.16, long: 0.12, bun: 0.12, cropped: 0.16, bald: 0.06, cap: 0.08, scarf: 0.06 },
};
export const PEOPLE_BY_REGION = {
  // aprons dark with oil, a cap, shavings in the turn-ups
  yards: { aprons: ['#8a7a58', '#6e6248', '#a8956a', '#5c4029'], apron: 0.62, hat: 0.24, hats: ['#2b2f33', '#55636b', '#5c4029', '#2f6fb5'], satchel: 0.06, sash: 0.08,
    tops: ['#c9b98f', '#2f6fb5', '#e9e6dc', '#b08552', '#e8d9b0', '#55636b', '#f6fbff', '#7c8a4a'],
    garment: { short: 0.55, long: 0.1, skirt: 0.1, none: 0.25 }, hairStyles: { short: 0.24, tied: 0.18, long: 0.08, bun: 0.12, cropped: 0.16, bald: 0.06, cap: 0.16, scarf: 0.04 } },
  // a school sash in two colours, a canvas satchel with a tag tied to the strap
  schools: { tops: ['#f6fbff', '#2b2f33', '#e8402a', '#f5b800', '#1f6fd1', '#18a37a', '#ff7a1a', '#d03a8c', '#5bc8e8', '#7b4fc9', '#c9b98f', '#e9e6dc'],
    linings: ['#e8402a', '#f5b800', '#1f6fd1', '#18a37a', '#ff7a1a', '#d03a8c', '#5bc8e8', '#7b4fc9', '#f6fbff', '#24306e'],
    sash: 0.7, satchel: 0.62, apron: 0.28, height: 1.66, dyed: 0.12, hairDyed: ['#e8402a', '#1f6fd1', '#18a37a', '#d03a8c', '#7b4fc9'],
    garment: { short: 0.5, long: 0.1, skirt: 0.2, none: 0.2 } },
  // overalls in stock grey, gloves in a back pocket, a kerchief
  // a day trade, 07:00 to 15:00, the rack's breakfast at 06:00: eight in ten live an hour and a half ahead of the drum
  knockdown: { shift: 1.5, shiftShare: 0.8, tops: ['#8d9196', '#7a7e82', '#9a9ea2', '#6e7276', '#a2a6aa', '#c98a2b'], bottoms: ['#8d9196', '#7a7e82', '#6e7276', '#55636b'], plainBottom: 0.95,
    kerchief: 0.55, linings: ['#c98a2b', '#b3372b', '#e8d9b0', '#2f6fb5'], apron: 0.08, satchel: 0.04, sash: 0.04,
    garment: { short: 0.2, long: 0.1, skirt: 0.05, none: 0.65 } },
  // ordinary mended clothes in gesso, green and blue; spectacles; a shopping net
  sitters: { tops: ['#e9e6dc', '#7c8a4a', '#2f6fb5', '#d7a6a0', '#efe9da', '#a99bbd', '#3d5a80', '#9aa86a', '#e8d9b0', '#b08552', '#c96a5a'], apron: 0.06, satchel: 0.12,
    bags: ['#7c8a4a', '#e9e6dc', '#2f6fb5', '#d7a6a0'], sash: 0.06, shawl: 0.16, shawlElder: 0.5, patch: 0.4,
    garment: { short: 0.3, long: 0.25, skirt: 0.3, none: 0.15 } },
  // one good coat, nothing in the pockets, a borrowing chit round the neck
  bare: { tops: ['#55636b', '#e9e6dc', '#2b2f33', '#8d9196', '#4a5258'], linings: ['#55636b', '#e9e6dc', '#2f6fb5'], bottoms: ['#2b2f33', '#55636b', '#3a3a3e'],
    apron: 0.02, hat: 0.02, satchel: 0.02, sash: 0.02, patch: 0.55, patches: ['#e9e6dc', '#8d9196', '#2f6fb5'], dyed: 0.02,
    garment: { short: 0.1, long: 0.6, skirt: 0.15, none: 0.15 }, hairStyles: { short: 0.26, tied: 0.16, long: 0.1, bun: 0.1, cropped: 0.2, bald: 0.06, cap: 0.0, scarf: 0.12 } },
  // long walnut aprons worn to a shine, cuff guards, a loupe on a cord, a shawl in rose or lavender
  oldbench: { aprons: ['#5c4029', '#4a3322', '#6e4e32'], apron: 0.6, tops: ['#f6fbff', '#e9e6dc', '#5c4029', '#d7a6a0', '#a99bbd', '#c9b98f', '#b08552'],
    linings: ['#d7a6a0', '#a99bbd', '#c98a2b'], shawl: 0.3, shawlElder: 0.75, satchel: 0.03, sash: 0.02, height: 1.66,
    garment: { short: 0.2, long: 0.5, skirt: 0.2, none: 0.1 }, hairStyles: { short: 0.22, tied: 0.12, long: 0.08, bun: 0.22, cropped: 0.16, bald: 0.12, cap: 0.04, scarf: 0.04 } },
};
