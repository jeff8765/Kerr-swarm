// Tansy: the looks of its seven kinds of quarter (src/world/look.js), from the design's palette (content/drums/tansy.md §2).
// Paper and carbon: cream labels, the blue of a carbon copy, the strawberry's red and the tansy flower's gold, and steel
// from the lines. No warm plaster, no teal, no brick, no ochre, no dark wood. Each region varies it: the Line Quarters
// steel, gantry grey and runner red; the Holdings cream, calyx green and copy blue; the Stacks carbon blue and cream with
// gold letters, cool and dim; the Houses rose and cream, warm; the Stayers vellum and fern with gold; the Fair Copy faded
// (cream gone vellum, red gone pink) and bright for reading; the Packing Rows crate pine and runner red, bright and cold.
//
// Label cream #f2ead9 · Vellum #e1d2b6 · Carbon blue #34466e · Copy blue #8796b8 · Runner red #b5313c · Berry pink #f2a08c
// Calyx green #3f6b3a · Fern dark #26392b · Button gold #e7b22b · Line steel #9ba4a8 · Gantry grey #5b6266
// Crate pine #b8956a · House rose #8c4a4f · Ink plum #2a1d1e

const OFF = { bunting: false, cloth: false, festive: false, lanterns: false };

// steel and gantry grey, red shutters, deckplate underfoot; 3,500 K at the standard level
export const LINES = {
  fin: [
    { mat: 'panel', tint: '#9ba4a8', dado: { h: 1.1, mat: 'panel', tint: '#5b6266' }, trim: '#e9ece8', door: '#b5313c', curtain: '#e9ece8' },
    { mat: 'paint', tint: '#b9c0c2', dado: { h: 1.0, mat: 'tile', tint: '#5b6266' }, trim: '#5b6266', door: '#5b6266', curtain: '#b5313c' },
    { mat: 'plaster', tint: '#a7afb2', dado: null, trim: '#e9ece8', door: '#b5313c', curtain: '#cfd4d4' },
    { mat: 'panel', tint: '#8a9397', dado: { h: 1.2, mat: 'panel', tint: '#3e4447' }, trim: '#b5313c', door: '#e9ece8', curtain: '#5b6266' },
    { mat: 'paint', tint: '#c6cbcb', dado: { h: 1.0, mat: 'paint', tint: '#b5313c' }, trim: '#5b6266', door: '#5b6266', curtain: '#e9ece8' },
  ],
  shop: [
    { wall: '#c3c9ca', dado: '#5b6266', floor: ['deckplate', '#7d8588'], frame: '#5b6266', plinth: '#3e4447', awning: ['#b5313c', '#e9ece8'], sign: ['#5b6266', '#e9ece8', '#b5313c'] },
    { wall: '#b4bbbd', dado: '#b5313c', floor: ['deckplate', '#6c7477'], frame: '#b5313c', plinth: '#5b6266', awning: ['#5b6266', '#b5313c'], sign: ['#b5313c', '#f2ead9', '#e9ece8'] },
    { wall: '#d0d4d3', dado: '#3e4447', floor: ['tile', '#9ba4a8'], frame: '#3e4447', plinth: '#5b6266', awning: ['#b5313c', '#9ba4a8'], sign: ['#2a1d1e', '#e9ece8', '#b5313c'] },
  ],
  court: [
    { field: '#7d8588', band: '#b5313c', runner: '#5b6266', slab: '#a7afb2', rail: '#3e4447', ceilA: '#f0f2f2', ceilB: '#e2e6e8', sky: '#eceff0', ground: '#868e91', stall: '#b5313c' },
    { field: '#8a9295', band: '#5b6266', runner: '#b5313c', slab: '#b4bbbd', rail: '#b5313c', ceilA: '#f2f2ee', ceilB: '#e6e4de', sky: '#eeeeea', ground: '#90979a', stall: '#5b6266' },
  ],
  felt: ['#5b6266', '#b5313c', '#9ba4a8', '#3e4447'], lantern: ['#ffffff', '#e9ece8'],
  cloth: ['#b5313c', '#e9ece8'], flags: ['#b5313c', '#e9ece8', '#5b6266'],
  street: Object.assign({ beam: '#5b6266', rivet: '#3e4447', ceiling: '#a7afb2', stringer: '#7d8588', border: '#b5313c', brass: '#9ba4a8', cord: '#e9ece8', shade: '#b5313c',
    K: 3500, power: 15, glowSky: '#eef0f0', glowGround: '#7d8588', glow: 0.16, floor: 'deckplate', runnerMat: 'concrete', courtFloor: 'concrete', surf: 'metal', field: ['#8a9295', '#7d8588'], runner: ['#b5313c', '#5b6266'], band: '#3e4447', baffles: false }, OFF),
  lamp: { K: 500, power: 1.0 },
};

// cream walls, calyx green doors, copy blue shutters and awnings, terrazzo; 3,000 K, berry pink for the children
export const HOLDINGS = {
  fin: [
    { mat: 'plaster', tint: '#f2ead9', dado: { h: 1.0, mat: 'paint', tint: '#3f6b3a' }, trim: '#ffffff', door: '#3f6b3a', curtain: '#8796b8' },
    { mat: 'paint', tint: '#ece3cf', dado: { h: 0.9, mat: 'paint', tint: '#8796b8' }, trim: '#f2ead9', door: '#3f6b3a', curtain: '#f2a08c' },
    { mat: 'plaster', tint: '#f4eee2', dado: null, trim: '#8796b8', door: '#3f6b3a', curtain: '#f2ead9' },
    { mat: 'paint', tint: '#e8dfca', dado: { h: 1.1, mat: 'paint', tint: '#26392b' }, trim: '#f2ead9', door: '#8796b8', curtain: '#cbd3e3' },
    { mat: 'plaster', tint: '#efe6d3', dado: { h: 1.0, mat: 'terrazzo', tint: '#c9c0aa' }, trim: '#3f6b3a', door: '#3f6b3a', curtain: '#f2a08c' },
  ],
  shop: [
    { wall: '#f2ead9', dado: '#3f6b3a', floor: ['terrazzo', '#d8cfba'], frame: '#3f6b3a', plinth: '#26392b', awning: ['#8796b8', '#f2ead9'], sign: ['#3f6b3a', '#f2ead9', '#e7b22b'] },
    { wall: '#ece3cf', dado: '#8796b8', floor: ['terrazzo', '#cfc6b0'], frame: '#8796b8', plinth: '#3f6b3a', awning: ['#3f6b3a', '#f2ead9'], sign: ['#34466e', '#f2ead9', '#f2a08c'] },
    { wall: '#f4eee2', dado: '#26392b', floor: ['terrazzo', '#e0d8c4'], frame: '#26392b', plinth: '#3f6b3a', awning: ['#8796b8', '#cbd3e3'], sign: ['#2a1d1e', '#f2ead9', '#3f6b3a'] },
  ],
  court: [
    { field: '#d8cfba', band: '#3f6b3a', runner: '#8796b8', slab: '#f2ead9', rail: '#3f6b3a', ceilA: '#fff8ee', ceilB: '#f2ecdc', sky: '#fbf6ec', ground: '#d4cbb5', stall: '#8796b8' },
    { field: '#cfc6b0', band: '#8796b8', runner: '#3f6b3a', slab: '#ece3cf', rail: '#26392b', ceilA: '#fdf6ea', ceilB: '#f0eadc', sky: '#f9f4ea', ground: '#cdc4ae', stall: '#f2a08c' },
  ],
  felt: ['#3f6b3a', '#8796b8', '#f2ead9', '#f2a08c'], lantern: ['#fff2e0', '#f2a08c'],
  cloth: ['#8796b8', '#f2a08c', '#f2ead9'], flags: ['#f2a08c', '#8796b8', '#3f6b3a', '#f2ead9'],
  street: Object.assign({}, OFF, { beam: '#3f6b3a', rivet: '#26392b', ceiling: '#e8dfca', stringer: '#c9c0aa', border: '#3f6b3a', brass: '#b8a77a', cord: '#f2ead9', shade: '#8796b8',
    K: 3000, power: 15, glowSky: '#fbf2e2', glowGround: '#c9b896', glow: 0.17, floor: 'terrazzo', runnerMat: 'pattern', courtFloor: 'terrazzo', surf: 'tile', field: ['#d8cfba', '#e0d8c4'], runner: ['#8796b8', '#3f6b3a'], band: '#3f6b3a', bunting: true }),
  lamp: { K: 0, power: 1.0 },
};

// carbon blue and label cream, button gold letters, speckle floors, panel fronts; 4,000 K and a little dim, cool for the cold rooms
export const STACKS = {
  fin: [
    { mat: 'panel', tint: '#34466e', dado: { h: 1.0, mat: 'panel', tint: '#26304d' }, trim: '#e7b22b', door: '#f2ead9', curtain: '#f2ead9' },
    { mat: 'plaster', tint: '#ebe4d4', dado: { h: 1.1, mat: 'panel', tint: '#34466e' }, trim: '#34466e', door: '#34466e', curtain: '#e7b22b' },
    { mat: 'panel', tint: '#43567f', dado: null, trim: '#f2ead9', door: '#e7b22b', curtain: '#8796b8' },
    { mat: 'paint', tint: '#e4ddcc', dado: { h: 1.0, mat: 'paint', tint: '#26392b' }, trim: '#34466e', door: '#34466e', curtain: '#f2ead9' },
    { mat: 'panel', tint: '#2e3d61', dado: { h: 1.2, mat: 'panel', tint: '#1f2942' }, trim: '#8796b8', door: '#f2ead9', curtain: '#34466e' },
  ],
  shop: [
    { wall: '#ebe4d4', dado: '#34466e', floor: ['speckle', '#4a5672'], frame: '#34466e', plinth: '#26304d', awning: ['#34466e', '#f2ead9'], sign: ['#34466e', '#e7b22b', '#f2ead9'] },
    { wall: '#dcd6c8', dado: '#26304d', floor: ['speckle', '#3d4862'], frame: '#26304d', plinth: '#34466e', awning: ['#26304d', '#8796b8'], sign: ['#26304d', '#f2ead9', '#e7b22b'] },
    { wall: '#e4ddcc', dado: '#8796b8', floor: ['speckle', '#5a6680'], frame: '#34466e', plinth: '#26392b', awning: ['#8796b8', '#34466e'], sign: ['#2a1d1e', '#f2ead9', '#e7b22b'] },
  ],
  court: [
    { field: '#6b7488', band: '#34466e', runner: '#e7b22b', slab: '#c9c6bc', rail: '#26304d', ceilA: '#dfe6ee', ceilB: '#cfd8e4', sky: '#d8e0ea', ground: '#727a8c', stall: '#34466e' },
    { field: '#757d8e', band: '#26392b', runner: '#34466e', slab: '#d4d0c4', rail: '#34466e', ceilA: '#e2e8ee', ceilB: '#d2dae2', sky: '#dce2ea', ground: '#7a8292', stall: '#26304d' },
  ],
  felt: ['#34466e', '#26304d', '#8796b8', '#e7b22b'], lantern: ['#e8eeff', '#f2ead9'],
  cloth: ['#34466e', '#f2ead9'], flags: ['#34466e', '#e7b22b', '#f2ead9'],
  // felt baffles so nothing rings before ten; cold light and less of it
  street: Object.assign({ beam: '#26304d', rivet: '#1a2135', ceiling: '#c9c6bc', stringer: '#6b7488', border: '#34466e', brass: '#e7b22b', cord: '#f2ead9', shade: '#34466e',
    K: 4000, power: 10.5, glowSky: '#dbe4f2', glowGround: '#5a6680', glow: 0.12, floor: 'concrete', runnerMat: 'tile', courtFloor: 'slate', surf: 'stone', field: ['#6b7488', '#757d8e'], runner: ['#34466e', '#e7b22b'], band: '#26304d', baffles: true }, OFF),
  lamp: { K: 1000, power: 0.85 },
};

// house rose and cream, carbon blue house doors with a brass badge and a lamp over each, planks, felt in the doorways; 2,800 K
export const HOUSES = {
  fin: [
    { mat: 'plaster', tint: '#8c4a4f', dado: { h: 1.0, mat: 'felt', tint: '#5e2f33' }, trim: '#f2ead9', door: '#34466e', curtain: '#f2ead9' },
    { mat: 'paint', tint: '#f2ead9', dado: { h: 1.1, mat: 'paint', tint: '#8c4a4f' }, trim: '#8c4a4f', door: '#34466e', curtain: '#e7b22b' },
    { mat: 'plaster', tint: '#9c5a5e', dado: null, trim: '#e7b22b', door: '#34466e', curtain: '#f2ead9' },
    { mat: 'paint', tint: '#ece0d0', dado: { h: 1.0, mat: 'felt', tint: '#8c4a4f' }, trim: '#34466e', door: '#8c4a4f', curtain: '#c98f8a' },
    { mat: 'plaster', tint: '#7a3f44', dado: { h: 1.2, mat: 'paint', tint: '#2a1d1e' }, trim: '#f2ead9', door: '#34466e', curtain: '#e7b22b' },
  ],
  shop: [
    { wall: '#f2ead9', dado: '#8c4a4f', floor: ['planks', '#b8956a'], frame: '#8c4a4f', plinth: '#5e2f33', awning: ['#8c4a4f', '#f2ead9'], sign: ['#34466e', '#e7b22b', '#f2ead9'] },
    { wall: '#ece0d0', dado: '#34466e', floor: ['planks', '#a8875e'], frame: '#34466e', plinth: '#8c4a4f', awning: ['#f2ead9', '#8c4a4f'], sign: ['#8c4a4f', '#f2ead9', '#e7b22b'] },
    { wall: '#f4ece0', dado: '#5e2f33', floor: ['planks', '#c2a07a'], frame: '#2a1d1e', plinth: '#5e2f33', awning: ['#8c4a4f', '#e7b22b'], sign: ['#2a1d1e', '#f2ead9', '#8c4a4f'] },
  ],
  court: [
    { field: '#c9ab8c', band: '#8c4a4f', runner: '#34466e', slab: '#f2ead9', rail: '#8c4a4f', ceilA: '#fff0e0', ceilB: '#f8dcc8', sky: '#fdeee0', ground: '#c4a586', stall: '#8c4a4f' },
    { field: '#c2a284', band: '#34466e', runner: '#8c4a4f', slab: '#ece0d0', rail: '#5e2f33', ceilA: '#ffeedc', ceilB: '#f4dcc4', sky: '#fcecdc', ground: '#bc9c7e', stall: '#34466e' },
  ],
  felt: ['#8c4a4f', '#5e2f33', '#f2ead9', '#34466e'], lantern: ['#ffd9a0', '#e7b22b', '#ffcf8a'],
  cloth: ['#8c4a4f', '#f2ead9'], flags: ['#8c4a4f', '#e7b22b', '#f2ead9'],
  // warm, felt-hung, a lamp over every house door
  street: Object.assign({}, OFF, { beam: '#5e2f33', rivet: '#2a1d1e', ceiling: '#e6d8c6', stringer: '#b8956a', border: '#8c4a4f', brass: '#c9a14a', cord: '#f2ead9', shade: '#8c4a4f',
    K: 2800, power: 14, glowSky: '#ffe2c4', glowGround: '#a8806a', glow: 0.18, floor: 'planks', runnerMat: 'felt', courtFloor: 'block', surf: 'wood', field: ['#c9ab8c', '#c2a284'], runner: ['#8c4a4f', '#34466e'], band: '#5e2f33', baffles: true, lanterns: true }),
  lamp: { K: -300, power: 1.0 },
};

// vellum walls, fern dados, gold letters, carpet runners in the arcades; 3,200 K, standard
export const STAYERS = {
  fin: [
    { mat: 'plaster', tint: '#e1d2b6', dado: { h: 1.0, mat: 'paint', tint: '#26392b' }, trim: '#e7b22b', door: '#26392b', curtain: '#f2ead9' },
    { mat: 'paint', tint: '#d8c8aa', dado: { h: 1.1, mat: 'wood', tint: '#3a4a3a' }, trim: '#f2ead9', door: '#3f6b3a', curtain: '#e7b22b' },
    { mat: 'plaster', tint: '#e6d9c0', dado: null, trim: '#26392b', door: '#26392b', curtain: '#e1d2b6' },
    { mat: 'paint', tint: '#dccdb0', dado: { h: 0.95, mat: 'carpet', tint: '#26392b' }, trim: '#e7b22b', door: '#e7b22b', curtain: '#3f6b3a' },
    { mat: 'plaster', tint: '#d4c4a4', dado: { h: 1.0, mat: 'paint', tint: '#3f6b3a' }, trim: '#f2ead9', door: '#26392b', curtain: '#f2ead9' },
  ],
  shop: [
    { wall: '#e6d9c0', dado: '#26392b', floor: ['carpet', '#3f5a40'], frame: '#26392b', plinth: '#26392b', awning: ['#26392b', '#e1d2b6'], sign: ['#26392b', '#e7b22b', '#f2ead9'] },
    { wall: '#e1d2b6', dado: '#3f6b3a', floor: ['carpet', '#5a4a3a'], frame: '#3f6b3a', plinth: '#26392b', awning: ['#e1d2b6', '#26392b'], sign: ['#3f6b3a', '#f2ead9', '#e7b22b'] },
    { wall: '#ece2cc', dado: '#e7b22b', floor: ['planks', '#b8956a'], frame: '#2a1d1e', plinth: '#26392b', awning: ['#26392b', '#e7b22b'], sign: ['#2a1d1e', '#e1d2b6', '#e7b22b'] },
  ],
  court: [
    { field: '#c4b496', band: '#26392b', runner: '#e7b22b', slab: '#e1d2b6', rail: '#26392b', ceilA: '#fbf4e4', ceilB: '#efe6cf', sky: '#f8f1e2', ground: '#bfae90', stall: '#26392b' },
    { field: '#bcad90', band: '#3f6b3a', runner: '#26392b', slab: '#e6d9c0', rail: '#3f6b3a', ceilA: '#f9f4e6', ceilB: '#ece6d2', sky: '#f6f2e4', ground: '#b8a98c', stall: '#e7b22b' },
  ],
  felt: ['#26392b', '#3f6b3a', '#e1d2b6', '#e7b22b'], lantern: ['#fff0d4', '#e7b22b'],
  cloth: ['#26392b', '#e7b22b'], flags: ['#e7b22b', '#26392b', '#e1d2b6'],
  street: Object.assign({ beam: '#26392b', rivet: '#1a2a1e', ceiling: '#dccdb0', stringer: '#a8987a', border: '#26392b', brass: '#e7b22b', cord: '#e1d2b6', shade: '#26392b',
    K: 3200, power: 14, glowSky: '#f8eed8', glowGround: '#a8987a', glow: 0.16, floor: 'tile', runnerMat: 'carpet', courtFloor: 'stone', surf: 'carpet', field: ['#c4b496', '#bcad90'], runner: ['#26392b', '#e7b22b'], band: '#3f6b3a', baffles: true }, OFF),
  lamp: { K: 100, power: 1.0 },
};

// faded: cream gone vellum, red gone pink, ink blue at the desks, carpet, handrails; 2,900 K and a little bright, for reading
export const FAIRCOPY = {
  fin: [
    { mat: 'plaster', tint: '#ebdfc8', dado: { h: 1.0, mat: 'paint', tint: '#d58a84' }, trim: '#f6efe2', door: '#5a6a92', curtain: '#f6efe2' },
    { mat: 'paint', tint: '#e4d6bc', dado: { h: 0.9, mat: 'carpet', tint: '#c97872' }, trim: '#f6efe2', door: '#d58a84', curtain: '#e8c0b4' },
    { mat: 'plaster', tint: '#efe5d2', dado: null, trim: '#5a6a92', door: '#5a6a92', curtain: '#efe5d2' },
    { mat: 'paint', tint: '#e8dcc4', dado: { h: 1.1, mat: 'paint', tint: '#a9b4cc' }, trim: '#d58a84', door: '#8796b8', curtain: '#f2a08c' },
    { mat: 'plaster', tint: '#e1d2b6', dado: { h: 1.0, mat: 'paint', tint: '#5a6a92' }, trim: '#f6efe2', door: '#d58a84', curtain: '#f6efe2' },
  ],
  shop: [
    { wall: '#efe5d2', dado: '#d58a84', floor: ['carpet', '#a86e6a'], frame: '#5a6a92', plinth: '#8a5a58', awning: ['#e8a59a', '#f6efe2'], sign: ['#5a6a92', '#f6efe2', '#f2a08c'] },
    { wall: '#e8dcc4', dado: '#5a6a92', floor: ['carpet', '#7a8098'], frame: '#d58a84', plinth: '#5a6a92', awning: ['#f6efe2', '#d58a84'], sign: ['#d58a84', '#f6efe2', '#5a6a92'] },
    { wall: '#f2ead9', dado: '#a9b4cc', floor: ['planks', '#c8ad88'], frame: '#2a1d1e', plinth: '#8a5a58', awning: ['#a9b4cc', '#efe5d2'], sign: ['#2a1d1e', '#efe5d2', '#d58a84'] },
  ],
  court: [
    { field: '#d6c8ae', band: '#d58a84', runner: '#5a6a92', slab: '#efe5d2', rail: '#5a6a92', ceilA: '#fffaf2', ceilB: '#fbeee4', sky: '#fff8f0', ground: '#d2c4a8', stall: '#d58a84' },
    { field: '#cfc0a4', band: '#5a6a92', runner: '#e8a59a', slab: '#e8dcc4', rail: '#8a5a58', ceilA: '#fffaf0', ceilB: '#f6ecdc', sky: '#fff6ec', ground: '#cbbca0', stall: '#5a6a92' },
  ],
  felt: ['#d58a84', '#5a6a92', '#efe5d2', '#a9b4cc'], lantern: ['#fff4e6', '#f2a08c'],
  cloth: ['#e8a59a', '#efe5d2'], flags: ['#f2a08c', '#a9b4cc', '#efe5d2'],
  street: Object.assign({ beam: '#8a5a58', rivet: '#5a3a38', ceiling: '#e8dcc4', stringer: '#c8b89c', border: '#d58a84', brass: '#c9a86a', cord: '#efe5d2', shade: '#5a6a92',
    K: 2900, power: 18, glowSky: '#fff2e4', glowGround: '#c8a890', glow: 0.2, floor: 'stone', runnerMat: 'carpet', courtFloor: 'mosaic', surf: 'carpet', field: ['#d6c8ae', '#cfc0a4'], runner: ['#d58a84', '#5a6a92'], band: '#a9b4cc', baffles: true }, OFF),
  lamp: { K: -100, power: 1.15 },
};

// crate pine and runner red, line steel, block walls, deckplate; 3,800 K, bright
export const PACKING = {
  fin: [
    { mat: 'block', tint: '#c8a87e', dado: { h: 1.0, mat: 'wood', tint: '#8a6a44' }, trim: '#b5313c', door: '#b5313c', curtain: '#e9ece8' },
    { mat: 'block', tint: '#d6c2a0', dado: { h: 1.1, mat: 'panel', tint: '#9ba4a8' }, trim: '#5b6266', door: '#5b6266', curtain: '#b5313c' },
    { mat: 'wood', tint: '#b8956a', dado: null, trim: '#e9ece8', door: '#b5313c', curtain: '#d6c2a0' },
    { mat: 'block', tint: '#bfa27a', dado: { h: 1.2, mat: 'paint', tint: '#b5313c' }, trim: '#e9ece8', door: '#9ba4a8', curtain: '#e9ece8' },
    { mat: 'block', tint: '#ddcaa8', dado: { h: 1.0, mat: 'deckplate', tint: '#7d8588' }, trim: '#b5313c', door: '#b8956a', curtain: '#b5313c' },
  ],
  shop: [
    { wall: '#d6c2a0', dado: '#b5313c', floor: ['deckplate', '#7d8588'], frame: '#b5313c', plinth: '#5b6266', awning: ['#b5313c', '#d6c2a0'], sign: ['#b5313c', '#f2ead9', '#e9ece8'] },
    { wall: '#ccb48e', dado: '#5b6266', floor: ['deckplate', '#6c7477'], frame: '#5b6266', plinth: '#8a6a44', awning: ['#b8956a', '#b5313c'], sign: ['#5b6266', '#f2ead9', '#b5313c'] },
    { wall: '#e0d0b2', dado: '#8a6a44', floor: ['planks', '#b8956a'], frame: '#8a6a44', plinth: '#5b6266', awning: ['#b5313c', '#9ba4a8'], sign: ['#2a1d1e', '#e0d0b2', '#b5313c'] },
  ],
  court: [
    { field: '#a99472', band: '#b5313c', runner: '#9ba4a8', slab: '#d6c2a0', rail: '#5b6266', ceilA: '#f6f6f4', ceilB: '#ececea', sky: '#f4f4f2', ground: '#a48e6c', stall: '#b5313c' },
    { field: '#9c8868', band: '#5b6266', runner: '#b5313c', slab: '#ccb48e', rail: '#b5313c', ceilA: '#f8f6f2', ceilB: '#eeebe4', sky: '#f6f4f0', ground: '#988464', stall: '#b8956a' },
  ],
  felt: ['#b5313c', '#b8956a', '#5b6266'], lantern: ['#ffffff', '#f6f2ea'],
  cloth: ['#b5313c', '#b8956a'], flags: ['#b5313c', '#e9ece8', '#b8956a'],
  // bare block, no baffles: the arcades ring; cold and bright for the night shift
  street: Object.assign({ beam: '#5b6266', rivet: '#3e4447', ceiling: '#d6c2a0', stringer: '#9ba4a8', border: '#b5313c', brass: '#9ba4a8', cord: '#e9ece8', shade: '#b5313c',
    K: 3800, power: 19, glowSky: '#f4f4f2', glowGround: '#a48e6c', glow: 0.22, floor: 'deckplate', runnerMat: 'block', courtFloor: 'block', surf: 'metal', field: ['#a99472', '#9c8868'], runner: ['#b5313c', '#9ba4a8'], band: '#5b6266', baffles: false }, OFF),
  lamp: { K: 800, power: 1.15 },
};

// The drum's own base look: label cream and carbon blue, for whatever is built by hand.
export const BASE = {
  fin: HOLDINGS.fin, shop: HOLDINGS.shop, court: HOLDINGS.court, felt: ['#34466e', '#8796b8', '#f2ead9', '#b5313c'],
  lantern: ['#fff2e0', '#f2a08c'], cloth: ['#8796b8', '#f2ead9'], flags: ['#b5313c', '#f2ead9', '#34466e'],
  street: Object.assign({}, HOLDINGS.street, { beam: '#34466e', border: '#34466e', shade: '#34466e', K: 3200, power: 15, bunting: false }),
  lamp: { K: 200, power: 1 },
};
