// Ochre: the looks of its six kinds of quarter (src/world/look.js), from the design's palette (content/drums/ochre.md §2).
// Bare grey earth, lime white and umber, the twelve pigments of the chart wall as accents and the panel black of the crews.
// Its own yellow ochre is an accent, never a wall. No warm plaster, no teal, no brick red, no dark wood. The two ends of the
// drum's look are the Painted Courts (every hue, strip by strip, louder the older the court) and the Limewash (lime white and
// slate and nothing else on the street side of a door: cut letters, bare wood doors).
//
// Lime white #eeebe2 · Bone #d9d1bf · Mull grey #9e968a · Umber #3a2b20 · Gold ochre #d4a034 · Vermilion #b8362c
// Ultramarine #38448e · Cobalt #3a78b0 · Green earth #5f7a52 · Bruise #6c4a6a · Panel black #1c1d20 · Pipe copper #a06a45
// Slate #555a60 · Straw #e6d48a · Oat #cdbfa0
// The chart's twelve: vermilion #b8362c, madder #9a2642, violet #6c3a6c, ultramarine #38448e, cobalt #3a78b0, viridian #2f8a84,
// green earth #4a7a4e, olive #7c873c, straw #d6c04c, gold ochre #d4a034, brown ochre #c27a2e, burnt ochre #a24a2a.

export const CHART = ['#b8362c', '#9a2642', '#6c3a6c', '#38448e', '#3a78b0', '#2f8a84', '#4a7a4e', '#7c873c', '#d6c04c', '#d4a034', '#c27a2e', '#a24a2a'];
const OFF = { bunting: false, cloth: false, festive: false, lanterns: false };

// The Grounds: mull grey walls, stained, with a tide-line of colour at shoulder height where people brush past; bare grey
// doors (colour is stock, and nobody takes it home); speckle and concrete underfoot; 4,000 K and bright, for seeing colour
// on cuffs. The only colour is what rubs off.
export const GROUNDS = {
  fin: [
    { mat: 'plaster', tint: '#9e968a', dado: { h: 1.45, mat: 'plaster', tint: '#b8a064' }, trim: '#6e675c', door: '#6e675c', curtain: '#cdbfa0' },
    { mat: 'block', tint: '#a39b8f', dado: { h: 1.4, mat: 'plaster', tint: '#a07058' }, trim: '#3a2b20', door: '#7a7368', curtain: '#d9d1bf' },
    { mat: 'plaster', tint: '#948c80', dado: { h: 1.5, mat: 'plaster', tint: '#7d8a6c' }, trim: '#6e675c', door: '#5a544a', curtain: '#cdbfa0' },
    { mat: 'concrete', tint: '#a8a194', dado: { h: 1.4, mat: 'plaster', tint: '#b08850' }, trim: '#3a2b20', door: '#6e675c', curtain: '#9e968a' },
    { mat: 'plaster', tint: '#9a9286', dado: { h: 1.45, mat: 'block', tint: '#857d70' }, trim: '#5a544a', door: '#3a2b20', curtain: '#d9d1bf' },
  ],
  shop: [
    { wall: '#aaa296', dado: '#7a7368', floor: ['speckle', '#8c8477'], frame: '#3a2b20', plinth: '#5a544a', awning: ['#cdbfa0', '#9e968a'], sign: ['#3a2b20', '#e6d48a', '#d4a034'] },
    { wall: '#9e968a', dado: '#5a544a', floor: ['concrete', '#958d80'], frame: '#5a544a', plinth: '#3a2b20', awning: ['#9e968a', '#cdbfa0'], sign: ['#3a2b20', '#d9d1bf', '#b8a064'] },
    { wall: '#b2ab9f', dado: '#3a2b20', floor: ['tile', '#a8a194'], frame: '#3a2b20', plinth: '#5a544a', awning: ['#cdbfa0', '#857d70'], sign: ['#5a544a', '#e6d48a', '#a07058'] },
  ],
  court: [
    { field: '#8f877b', band: '#3a2b20', runner: '#b8a064', slab: '#a8a194', rail: '#3a2b20', ceilA: '#f4f4f0', ceilB: '#e8e6e0', sky: '#f2f1ec', ground: '#8a8276', stall: '#cdbfa0' },
    { field: '#968e82', band: '#5a544a', runner: '#a07058', slab: '#b2ab9f', rail: '#5a544a', ceilA: '#f6f5f1', ceilB: '#ebe9e3', sky: '#f3f2ee', ground: '#8e867a', stall: '#9e968a' },
  ],
  felt: ['#9e968a', '#5a544a', '#cdbfa0', '#3a2b20'], lantern: ['#ffffff', '#f4f2ec'],
  cloth: ['#cdbfa0', '#9e968a'], flags: ['#3a2b20', '#cdbfa0', '#9e968a'],
  street: Object.assign({ beam: '#5a544a', rivet: '#3a2b20', ceiling: '#a8a194', stringer: '#857d70', border: '#3a2b20', brass: '#857d70', cord: '#cdbfa0', shade: '#5a544a',
    K: 4000, power: 19, glowSky: '#f2f2ee', glowGround: '#8c8477', glow: 0.2, field: ['#958d80', '#8c8477'], runner: ['#b8a064', '#a07058'], band: '#3a2b20', baffles: false,
    floor: 'terrazzo', runnerMat: 'concrete', courtFloor: 'concrete', surf: 'stone' }, OFF),
  lamp: { K: 900, power: 1.1 },
};

// The Heat Yards: slate walls, panel-black doors, pipe-copper rails, brushed metal fronts, deckplate; 3,500 K standard, a
// bruise lamp over each crew hall door. Quiet: somebody is always asleep. The arcades ring.
export const HEAT = {
  fin: [
    { mat: 'panel', tint: '#555a60', dado: { h: 1.0, mat: 'brushed', tint: '#7b7f84' }, trim: '#a06a45', door: '#1c1d20', curtain: '#6c4a6a' },
    { mat: 'brushed', tint: '#6a6f74', dado: { h: 1.1, mat: 'panel', tint: '#1c1d20' }, trim: '#a06a45', door: '#1c1d20', curtain: '#555a60' },
    { mat: 'plaster', tint: '#5e6268', dado: { h: 0.9, mat: 'deckplate', tint: '#3e4246' }, trim: '#1c1d20', door: '#1c1d20', curtain: '#9a8098' },
    { mat: 'panel', tint: '#4a4e54', dado: { h: 1.2, mat: 'cast', tint: '#a06a45' }, trim: '#7b7f84', door: '#2a2b2f', curtain: '#6c4a6a' },
    { mat: 'paint', tint: '#70757a', dado: { h: 1.0, mat: 'panel', tint: '#3e4246' }, trim: '#a06a45', door: '#1c1d20', curtain: '#cdbfa0' },
  ],
  shop: [
    { wall: '#6a6f74', dado: '#1c1d20', floor: ['deckplate', '#5a5e63'], frame: '#1c1d20', plinth: '#3e4246', awning: ['#1c1d20', '#a06a45'], sign: ['#1c1d20', '#e6d48a', '#6c4a6a'] },
    { wall: '#7b7f84', dado: '#3e4246', floor: ['deckplate', '#4e5257'], frame: '#a06a45', plinth: '#1c1d20', awning: ['#555a60', '#1c1d20'], sign: ['#3e4246', '#e6d48a', '#a06a45'] },
    { wall: '#5e6268', dado: '#a06a45', floor: ['slate', '#555a60'], frame: '#1c1d20', plinth: '#1c1d20', awning: ['#6c4a6a', '#1c1d20'], sign: ['#1c1d20', '#d9d1bf', '#6c4a6a'] },
  ],
  court: [
    { field: '#5a5e63', band: '#a06a45', runner: '#1c1d20', slab: '#6a6f74', rail: '#a06a45', ceilA: '#e8eaec', ceilB: '#dcdfe2', sky: '#e6e8ea', ground: '#5e6267', stall: '#1c1d20' },
    { field: '#62666b', band: '#1c1d20', runner: '#6c4a6a', slab: '#70757a', rail: '#1c1d20', ceilA: '#eaecee', ceilB: '#dee0e4', sky: '#e8eaec', ground: '#64686d', stall: '#6c4a6a' },
  ],
  felt: ['#555a60', '#1c1d20', '#6c4a6a', '#a06a45'], lantern: ['#b48ab0', '#8a6088'],
  cloth: ['#1c1d20', '#555a60'], flags: ['#1c1d20', '#a06a45', '#6c4a6a'],
  street: Object.assign({}, OFF, { beam: '#1c1d20', rivet: '#3e4246', ceiling: '#6a6f74', stringer: '#4a4e54', border: '#a06a45', brass: '#a06a45', cord: '#555a60', shade: '#6c4a6a',
    K: 3500, power: 15, glowSky: '#e4e6ea', glowGround: '#4e5257', glow: 0.15, field: ['#5a5e63', '#62666b'], runner: ['#1c1d20', '#a06a45'], band: '#a06a45', baffles: false, lanterns: true,
    floor: 'deckplate', runnerMat: 'deckplate', courtFloor: 'slate', surf: 'metal' }),
  lamp: { K: 500, power: 1.0 },
};

// The Undercoat: bone walls, ultramarine doors, cobalt awnings, terrazzo; 3,000 K standard. Plainly ordinary: satchels on
// hooks, a pram under a cover, a slate of glide times.
export const UNDERCOAT = {
  fin: [
    { mat: 'plaster', tint: '#d9d1bf', dado: { h: 1.0, mat: 'paint', tint: '#38448e' }, trim: '#eeebe2', door: '#38448e', curtain: '#3a78b0' },
    { mat: 'paint', tint: '#d2cab6', dado: { h: 0.9, mat: 'terrazzo', tint: '#b4ab98' }, trim: '#38448e', door: '#38448e', curtain: '#cdbfa0' },
    { mat: 'plaster', tint: '#ddd6c6', dado: null, trim: '#3a78b0', door: '#38448e', curtain: '#eeebe2' },
    { mat: 'paint', tint: '#cfc6b2', dado: { h: 1.1, mat: 'paint', tint: '#3a2b20' }, trim: '#eeebe2', door: '#3a78b0', curtain: '#a9b8d6' },
    { mat: 'plaster', tint: '#d6cebb', dado: { h: 1.0, mat: 'paint', tint: '#3a78b0' }, trim: '#d9d1bf', door: '#38448e', curtain: '#d4a034' },
  ],
  shop: [
    { wall: '#ddd6c6', dado: '#38448e', floor: ['terrazzo', '#c4bba8'], frame: '#38448e', plinth: '#2a3268', awning: ['#3a78b0', '#d9d1bf'], sign: ['#38448e', '#eeebe2', '#d4a034'] },
    { wall: '#d2cab6', dado: '#3a78b0', floor: ['terrazzo', '#bcb3a0'], frame: '#3a78b0', plinth: '#38448e', awning: ['#38448e', '#d9d1bf'], sign: ['#3a2b20', '#e6d48a', '#3a78b0'] },
    { wall: '#e2dccd', dado: '#3a2b20', floor: ['planks', '#b49e7e'], frame: '#3a2b20', plinth: '#38448e', awning: ['#3a78b0', '#a9b8d6'], sign: ['#3a78b0', '#eeebe2', '#38448e'] },
  ],
  court: [
    { field: '#c4bba8', band: '#38448e', runner: '#3a78b0', slab: '#d9d1bf', rail: '#38448e', ceilA: '#fbf8f0', ceilB: '#efebe0', sky: '#f8f5ee', ground: '#bfb6a2', stall: '#3a78b0' },
    { field: '#bcb3a0', band: '#3a78b0', runner: '#38448e', slab: '#d2cab6', rail: '#3a2b20', ceilA: '#f9f6ee', ceilB: '#edeae0', sky: '#f6f4ec', ground: '#b8af9b', stall: '#38448e' },
  ],
  felt: ['#38448e', '#3a78b0', '#d9d1bf', '#3a2b20'], lantern: ['#fff2e0', '#e6d48a'],
  cloth: ['#3a78b0', '#d9d1bf'], flags: ['#38448e', '#3a78b0', '#d9d1bf', '#d4a034'],
  street: Object.assign({}, OFF, { beam: '#38448e', rivet: '#2a3268', ceiling: '#d2cab6', stringer: '#b4ab98', border: '#38448e', brass: '#b89a5a', cord: '#d9d1bf', shade: '#3a78b0',
    K: 3000, power: 15, glowSky: '#f8f0e2', glowGround: '#b4a890', glow: 0.17, field: ['#c4bba8', '#bcb3a0'], runner: ['#3a78b0', '#38448e'], band: '#38448e', baffles: true,
    floor: 'terrazzo', surf: 'tile' }),
  lamp: { K: 0, power: 1.0 },
};

// The Fosterage: bone walls, green-earth doors, vermilion lettering on the children's notices, plank floors, rush mats at
// the doors; 2,800 K, bright till 19:30 and then down by a third for bedtimes (the region's lamp hours). Bunting, because
// nearly three people in ten here are under fourteen.
export const FOSTER = {
  fin: [
    { mat: 'plaster', tint: '#d9d1bf', dado: { h: 1.0, mat: 'planks', tint: '#a88e6a' }, trim: '#eeebe2', door: '#5f7a52', curtain: '#e6d48a' },
    { mat: 'paint', tint: '#d4ccb8', dado: { h: 0.9, mat: 'paint', tint: '#5f7a52' }, trim: '#d9d1bf', door: '#5f7a52', curtain: '#b8362c' },
    { mat: 'plaster', tint: '#ded7c6', dado: null, trim: '#5f7a52', door: '#4a6442', curtain: '#eeebe2' },
    { mat: 'paint', tint: '#d0c8b2', dado: { h: 1.1, mat: 'rush', tint: '#b8a47a' }, trim: '#b8362c', door: '#5f7a52', curtain: '#cdbfa0' },
    { mat: 'plaster', tint: '#d7cfbb', dado: { h: 1.0, mat: 'knit', tint: '#7d9470' }, trim: '#eeebe2', door: '#5f7a52', curtain: '#e6d48a' },
  ],
  shop: [
    { wall: '#ded7c6', dado: '#5f7a52', floor: ['planks', '#a88e6a'], frame: '#5f7a52', plinth: '#3e5236', awning: ['#5f7a52', '#e6d48a'], sign: ['#d9d1bf', '#b8362c', '#5f7a52'] },
    { wall: '#d4ccb8', dado: '#b8362c', floor: ['rush', '#b8a47a'], frame: '#5f7a52', plinth: '#5f7a52', awning: ['#e6d48a', '#5f7a52'], sign: ['#5f7a52', '#e6d48a', '#b8362c'] },
    { wall: '#e2dbcc', dado: '#4a6442', floor: ['carpet', '#7d9470'], frame: '#3a2b20', plinth: '#4a6442', awning: ['#b8362c', '#d9d1bf'], sign: ['#3a2b20', '#e6d48a', '#b8362c'] },
  ],
  court: [
    { field: '#b49c78', band: '#5f7a52', runner: '#b8362c', slab: '#d9d1bf', rail: '#5f7a52', ceilA: '#fff8ea', ceilB: '#f6eedc', sky: '#fcf6ea', ground: '#ae9672', stall: '#e6d48a' },
    { field: '#ab9470', band: '#b8362c', runner: '#5f7a52', slab: '#d4ccb8', rail: '#4a6442', ceilA: '#fff6e8', ceilB: '#f4ecda', sky: '#fbf4e6', ground: '#a68e6a', stall: '#5f7a52' },
  ],
  felt: ['#5f7a52', '#e6d48a', '#b8362c', '#d9d1bf'], lantern: ['#ffe8c4', '#e6d48a'],
  cloth: ['#e6d48a', '#5f7a52', '#b8362c'], flags: ['#e6d48a', '#5f7a52', '#b8362c', '#d9d1bf'],
  street: Object.assign({}, OFF, { beam: '#4a6442', rivet: '#3e5236', ceiling: '#d4ccb8', stringer: '#a88e6a', border: '#5f7a52', brass: '#b8964e', cord: '#e6d48a', shade: '#5f7a52',
    K: 2800, power: 16, glowSky: '#fff0d8', glowGround: '#a88e6a', glow: 0.19, field: ['#b49c78', '#ab9470'], runner: ['#b8362c', '#5f7a52'], band: '#5f7a52', baffles: true, bunting: true,
    floor: 'planks', runnerMat: 'rush', courtFloor: 'planks', surf: 'wood' }),
  lamp: { K: -200, power: 1.0 },
};

// The Painted Courts: everything. Plaster under motif and pattern, mosaic thresholds, glazed tile, stripe awnings in all
// twelve hues over bone, the louder the older the court; 3,200 K and bright, with lanterns along the court walls. Every
// house front is a different hue, so a street reads strip by strip like the chart wall turned on its side.
export const PAINTED = {
  fin: [
    { mat: 'plaster', tint: '#b8362c', dado: { h: 1.1, mat: 'mosaic', tint: '#d4a034' }, trim: '#38448e', door: '#2f8a84', curtain: '#e6d48a' },
    { mat: 'motif', tint: '#3a78b0', dado: { h: 1.0, mat: 'tile', tint: '#b8362c' }, trim: '#d6c04c', door: '#9a2642', curtain: '#eeebe2' },
    { mat: 'plaster', tint: '#d6c04c', dado: { h: 1.2, mat: 'pattern', tint: '#6c3a6c' }, trim: '#b8362c', door: '#38448e', curtain: '#3a78b0' },
    { mat: 'motif', tint: '#2f8a84', dado: { h: 1.0, mat: 'mosaic', tint: '#c27a2e' }, trim: '#eeebe2', door: '#d4a034', curtain: '#b8362c' },
    { mat: 'plaster', tint: '#9a2642', dado: { h: 1.1, mat: 'tile', tint: '#7c873c' }, trim: '#e6d48a', door: '#e6d48a', curtain: '#2f8a84' },
    { mat: 'pattern', tint: '#c27a2e', dado: { h: 1.0, mat: 'glaze', tint: '#38448e' }, trim: '#4a7a4e', door: '#6c3a6c', curtain: '#d6c04c' },
  ],
  shop: [
    { wall: '#e8c060', dado: '#b8362c', floor: ['mosaic', '#c27a2e'], frame: '#38448e', plinth: '#9a2642', awning: ['#b8362c', '#d6c04c'], sign: ['#38448e', '#e6d48a', '#b8362c'] },
    { wall: '#5e9ccc', dado: '#38448e', floor: ['pattern', '#4a7a4e'], frame: '#d4a034', plinth: '#38448e', awning: ['#2f8a84', '#eeebe2'], sign: ['#38448e', '#e6d48a', '#2f8a84'] },
    { wall: '#c0606a', dado: '#6c3a6c', floor: ['mosaic', '#38448e'], frame: '#e6d48a', plinth: '#6c3a6c', awning: ['#6c3a6c', '#d4a034'], sign: ['#38448e', '#eeebe2', '#d4a034'] },
    { wall: '#9cad5e', dado: '#a24a2a', floor: ['tile', '#d6c04c'], frame: '#a24a2a', plinth: '#4a7a4e', awning: ['#7c873c', '#b8362c'], sign: ['#38448e', '#e6d48a', '#7c873c'] },
  ],
  court: [
    { field: '#c27a2e', band: '#38448e', runner: '#b8362c', slab: '#e6d48a', rail: '#2f8a84', ceilA: '#fff6e6', ceilB: '#f4e6d4', sky: '#fdf2e4', ground: '#b87230', stall: '#9a2642' },
    { field: '#3a78b0', band: '#d4a034', runner: '#9a2642', slab: '#d9d1bf', rail: '#b8362c', ceilA: '#fff4ea', ceilB: '#f2e8de', sky: '#fcf0e6', ground: '#3a70a4', stall: '#d6c04c' },
    { field: '#4a7a4e', band: '#b8362c', runner: '#d6c04c', slab: '#d9d1bf', rail: '#6c3a6c', ceilA: '#fff6ea', ceilB: '#f2e8dc', sky: '#fcf2e6', ground: '#467248', stall: '#38448e' },
  ],
  felt: CHART.slice(0, 8), lantern: ['#ffd9a0', '#e6d48a', '#ffb8a0', '#c8e0ff'],
  cloth: CHART, flags: CHART,
  street: { beam: '#38448e', rivet: '#2a3268', ceiling: '#e6d48a', stringer: '#c27a2e', border: '#b8362c', brass: '#d4a034', cord: '#eeebe2', shade: '#9a2642',
    K: 3200, power: 19, glowSky: '#fff0dc', glowGround: '#c27a2e', glow: 0.22, field: ['#d6c04c', '#3a78b0', '#c27a2e'], runner: ['#b8362c', '#38448e', '#2f8a84'], band: '#6c3a6c', baffles: false,
    bunting: true, cloth: true, festive: false, lanterns: true, floor: 'pattern', runnerMat: 'mosaic', courtFloor: 'mosaic', surf: 'tile' },
  lamp: { K: 200, power: 1.15 },
};

// The Limewash: lime white walls, slate floors, stone benches, cut slate name plates, grey-leaved herbs in white pots; doors
// bare wood or white; nothing painted that can be seen from the street. 3,000 K at two-thirds of the standard power, because
// limewash gives back 0.80 of the light against 0.53 for plain plaster: the quietest streets, and the best lit for their power.
export const LIMEWASH = {
  fin: [
    { mat: 'plaster', tint: '#eeebe2', dado: null, trim: '#eeebe2', door: '#b9a588', curtain: '#eeebe2' },
    { mat: 'plaster', tint: '#f1eee6', dado: { h: 0.35, mat: 'stone', tint: '#d0ccc2' }, trim: '#e4e0d6', door: '#eeebe2', curtain: '#e8e5dc' },
    { mat: 'plaster', tint: '#e9e6dc', dado: { h: 1.0, mat: 'plaster', tint: '#e0dcd1' }, trim: '#555a60', door: '#b9a588', curtain: '#eeebe2' },
    { mat: 'paint', tint: '#f3f1ea', dado: { h: 0.3, mat: 'slate', tint: '#555a60' }, trim: '#eeebe2', door: '#c8b89c', curtain: '#d9d6cc' },
    { mat: 'plaster', tint: '#ece8de', dado: { h: 0.4, mat: 'stone', tint: '#c9c5bb' }, trim: '#d0ccc2', door: '#eeebe2', curtain: '#eeebe2' },
  ],
  shop: [
    { wall: '#eeebe2', dado: '#d0ccc2', floor: ['slate', '#6a6f74'], frame: '#555a60', plinth: '#555a60', awning: ['#eeebe2', '#dedad0'], sign: ['#555a60', '#eeebe2', '#9e968a'] },
    { wall: '#f1eee6', dado: '#555a60', floor: ['stone', '#c9c5bb'], frame: '#b9a588', plinth: '#555a60', awning: ['#e4e0d6', '#eeebe2'], sign: ['#555a60', '#f1eee6', '#b9a588'] },
    { wall: '#e9e6dc', dado: '#c9c5bb', floor: ['slate', '#5e6368'], frame: '#555a60', plinth: '#9e968a', awning: ['#eeebe2', '#d0ccc2'], sign: ['#3e4246', '#eeebe2', '#d0ccc2'] },
  ],
  court: [
    { field: '#d8d5cd', band: '#555a60', runner: '#e2ded3', slab: '#eeebe2', rail: '#555a60', ceilA: '#ffffff', ceilB: '#f4f4f0', sky: '#f8f8f5', ground: '#c4c1b9', stall: '#eeebe2' },
    { field: '#dddad2', band: '#9e968a', runner: '#555a60', slab: '#f1eee6', rail: '#9e968a', ceilA: '#ffffff', ceilB: '#f2f2ee', sky: '#f7f7f4', ground: '#cbc8c0', stall: '#d9d6cc' },
  ],
  felt: ['#d9d6cc', '#9e968a', '#555a60', '#eeebe2'], lantern: ['#ffffff', '#f6f4ee'],
  cloth: ['#eeebe2', '#d9d6cc'], flags: ['#eeebe2', '#d9d6cc'],
  street: Object.assign({ beam: '#d0ccc2', rivet: '#9e968a', ceiling: '#f1eee6', stringer: '#d0ccc2', border: '#555a60', brass: '#9e968a', cord: '#eeebe2', shade: '#eeebe2',
    K: 3000, power: 10, glowSky: '#fbfaf6', glowGround: '#d8d4ca', glow: 0.24, field: ['#d8d5cd', '#dddad2'], runner: ['#e2ded3', '#555a60'], band: '#555a60', baffles: false,
    floor: 'slate', runnerMat: 'stone', courtFloor: 'stone', surf: 'stone' }, OFF),
  lamp: { K: 0, power: 0.8 },
};

// The drum's own base look, for whatever is built by hand: lime and bone, umber frames, straw letters, gold ochre accents.
export const BASE = {
  fin: UNDERCOAT.fin, shop: UNDERCOAT.shop, court: UNDERCOAT.court, felt: ['#3a2b20', '#9e968a', '#d9d1bf', '#d4a034'],
  lantern: ['#fff2e0', '#e6d48a'], cloth: ['#d9d1bf', '#cdbfa0'], flags: ['#d4a034', '#3a2b20', '#eeebe2'],
  street: Object.assign({}, UNDERCOAT.street, { beam: '#3a2b20', rivet: '#2a1e16', border: '#3a2b20', brass: '#a06a45', shade: '#3a2b20', K: 3100, power: 15 }),
  lamp: { K: 100, power: 1 },
};
