// Rue: the looks of its seven kinds of quarter (src/world/look.js), from the design's palette (content/drums/rue.md §2).
// The plain ramp of greys and creams, cut with the herb's grey-blue leaf and small greenish-yellow flower. No warm
// plaster, no teal, no brick, no ochre. Each region varies it: the Fallows cream and leaf with fallow wood; the Lodgings
// every colour at once on borrowed curtains; the Kitchens tile and Rue deep; the Shifts slate and plum, dim by day; the
// Middlings cream and grey with nothing to say; Stillwater lilac and white, dim and felted; the Handsels rose and cream.
//
// Count cream #dcd5c4 · Ramp white #f6f2e8 · Ramp grey #8b8476 · Count black #24221f · Rue leaf #7c988e · Rue deep #3e574f
// Rue flower #d6c247 · Slate #5c6570 · Fallow #8c6b4c · Kitchen tile #e2e7da · Roundhouse plum #6e2c5a · Waltz pink #d9579b
// Still lilac #b4aec0 · Handsel rose #b99a92

const OFF = { bunting: false, cloth: false, festive: false, lanterns: false };

export const FALLOWS = {
  fin: [
    { mat: 'plaster', tint: '#dcd5c4', dado: { h: 1.0, mat: 'wood', tint: '#8c6b4c' }, trim: '#f6f2e8', door: '#7c988e', curtain: '#e9e2d0' },
    { mat: 'paint', tint: '#e4dece', dado: { h: 0.9, mat: 'paint', tint: '#7c988e' }, trim: '#f6f2e8', door: '#3e574f', curtain: '#d6c247' },
    { mat: 'plaster', tint: '#d2cab6', dado: null, trim: '#8c6b4c', door: '#7c988e', curtain: '#f6f2e8' },
    { mat: 'paint', tint: '#dcd5c4', dado: { h: 1.1, mat: 'wood', tint: '#7a5d42' }, trim: '#7c988e', door: '#8c6b4c', curtain: '#cbbf9f' },
    { mat: 'plaster', tint: '#cdd3c6', dado: { h: 1.0, mat: 'paint', tint: '#8b8476' }, trim: '#f6f2e8', door: '#7c988e', curtain: '#e9e2d0' },
  ],
  shop: [
    { wall: '#e6e0d2', dado: '#8c6b4c', floor: ['planks', '#a88a68'], frame: '#3e574f', plinth: '#8c6b4c', awning: ['#7c988e', '#f6f2e8'], sign: ['#3e574f', '#f6f2e8', '#d6c247'] },
    { wall: '#dcd5c4', dado: '#7c988e', floor: ['planks', '#9c7f60'], frame: '#8c6b4c', plinth: '#5a4634', awning: ['#3e574f', '#e9e2d0'], sign: ['#8c6b4c', '#f6f2e8', '#d6c247'] },
    { wall: '#ece6d8', dado: '#3e574f', floor: ['planks', '#b39470'], frame: '#3e574f', plinth: '#3e574f', awning: ['#7c988e', '#dcd5c4'], sign: ['#24221f', '#dcd5c4', '#7c988e'] },
  ],
  court: [
    { field: '#c4bca4', band: '#7c988e', runner: '#8c6b4c', slab: '#e2dccb', rail: '#3e574f', ceilA: '#eff0ea', ceilB: '#dfe3d6', sky: '#eceee6', ground: '#c8c0a8', stall: '#7c988e' },
    { field: '#bdb59c', band: '#8c6b4c', runner: '#7c988e', slab: '#dcd5c4', rail: '#5a4634', ceilA: '#f1f0e8', ceilB: '#e4e2d0', sky: '#eeede4', ground: '#c2b99e', stall: '#3e574f' },
  ],
  felt: ['#7c988e', '#dcd5c4', '#3e574f', '#8c6b4c'], lantern: ['#f6f2e8', '#e9e2d0', '#d6c247'],
  cloth: ['#7c988e', '#dcd5c4', '#d6c247'], flags: ['#7c988e', '#f6f2e8', '#d6c247'],
  street: Object.assign({ floor: 'planks', runnerMat: 'weave', courtFloor: 'stone', surf: 'wood',  beam: '#8c6b4c', rivet: '#5a4634', ceiling: '#d6d0c0', stringer: '#a8a090', border: '#7c988e', brass: '#8b8476', cord: '#e9e2d0', shade: '#7c988e',
    K: 3000, power: 14, glowSky: '#f1ead8', glowGround: '#a88a68', glow: 0.16, field: ['#cfc8b6', '#d6cfbd'], runner: ['#7c988e', '#8c6b4c'], band: '#3e574f' }, OFF),
  lamp: { K: 150, power: 0.95 },
};

export const LODGINGS = {
  fin: [
    { mat: 'plaster', tint: '#d9d2c2', dado: null, trim: '#8b8476', door: '#6e2c5a', curtain: '#d6c247' },
    { mat: 'plaster', tint: '#cfc8b8', dado: { h: 1.0, mat: 'paint', tint: '#4f6b8a' }, trim: '#f6f2e8', door: '#7c988e', curtain: '#b99a92' },
    { mat: 'paint', tint: '#e2dccd', dado: { h: 1.0, mat: 'paint', tint: '#6f7378' }, trim: '#d6c247', door: '#4f6b8a', curtain: '#6e2c5a' },
    { mat: 'plaster', tint: '#d4cbb9', dado: { h: 0.9, mat: 'tile', tint: '#5c6570' }, trim: '#f6f2e8', door: '#d6c247', curtain: '#4f6b8a' },
    { mat: 'block', tint: '#cbc4b4', dado: null, trim: '#24221f', door: '#b99a92', curtain: '#7c988e' },
    { mat: 'plaster', tint: '#ddd6c6', dado: { h: 1.0, mat: 'paint', tint: '#b99a92' }, trim: '#4f6b8a', door: '#3e574f', curtain: '#cbbf9f' },
  ],
  shop: [
    { wall: '#e0d9c9', dado: '#4f6b8a', floor: ['speckle', '#6f7378'], frame: '#24221f', plinth: '#4f6b8a', awning: ['#d6c247', '#24221f'], sign: ['#24221f', '#f6f2e8', '#d6c247'] },
    { wall: '#d9d2c2', dado: '#6e2c5a', floor: ['speckle', '#5c6570'], frame: '#6e2c5a', plinth: '#24221f', awning: ['#b99a92', '#f6f2e8'], sign: ['#6e2c5a', '#f6f2e8', '#b99a92'] },
    { wall: '#e6e0d2', dado: '#7c988e', floor: ['speckle', '#8b8476'], frame: '#3e574f', plinth: '#5c6570', awning: ['#4f6b8a', '#e9e2d0'], sign: ['#4f6b8a', '#f6f2e8', '#d6c247'] },
  ],
  court: [
    { field: '#a9a497', band: '#4f6b8a', runner: '#d6c247', slab: '#d4cdbd', rail: '#24221f', ceilA: '#f4f4f0', ceilB: '#e2e6ea', sky: '#f2f3f0', ground: '#b8b2a4', stall: '#6e2c5a' },
    { field: '#b2ab9c', band: '#6e2c5a', runner: '#7c988e', slab: '#dcd5c4', rail: '#4f6b8a', ceilA: '#f6f4ee', ceilB: '#ebe2e0', sky: '#f4f1ec', ground: '#bdb5a6', stall: '#d6c247' },
  ],
  felt: ['#4f6b8a', '#6e2c5a', '#d6c247', '#b99a92', '#7c988e'], lantern: ['#f6f2e8', '#d6c247'],
  cloth: ['#d6c247', '#4f6b8a', '#b99a92', '#6e2c5a', '#7c988e', '#cbbf9f'], flags: ['#d6c247', '#4f6b8a', '#b99a92', '#7c988e'],
  // bare plaster, no baffles, so the stairwells ring; borrowed curtains hung across the street
  street: Object.assign({ floor: 'terrazzo', runnerMat: 'stripe', courtFloor: 'hex', surf: 'tile', }, OFF, { beam: '#5c6570', rivet: '#24221f', ceiling: '#cfc8b8', stringer: '#8b8476', border: '#4f6b8a', brass: '#8b8476', cord: '#d6c247', shade: '#24221f',
    K: 3500, power: 16.5, glowSky: '#f2efe6', glowGround: '#8b8476', glow: 0.2, field: ['#b9b3a6', '#c2bcae'], runner: ['#d6c247', '#4f6b8a', '#6e2c5a', '#b99a92'], band: '#24221f',
    baffles: false, cloth: true }),
  lamp: { K: 650, power: 1.1 },
};

export const KITCHENS = {
  fin: [
    { mat: 'tile', tint: '#e2e7da', dado: { h: 1.1, mat: 'tile', tint: '#3e574f' }, trim: '#f6f2e8', door: '#3e574f', curtain: '#eef0e8' },
    { mat: 'tile', tint: '#e8ebe0', dado: { h: 1.0, mat: 'tile', tint: '#7c988e' }, trim: '#3e574f', door: '#24221f', curtain: '#d6c247' },
    { mat: 'paint', tint: '#dfe4d6', dado: { h: 1.2, mat: 'tile', tint: '#24221f' }, trim: '#f6f2e8', door: '#3e574f', curtain: '#e2e7da' },
    { mat: 'tile', tint: '#d8ddcf', dado: null, trim: '#3e574f', door: '#7c988e', curtain: '#eef0e8' },
    { mat: 'plaster', tint: '#e2e7da', dado: { h: 1.0, mat: 'tile', tint: '#5c6570' }, trim: '#d6c247', door: '#3e574f', curtain: '#f6f2e8' },
  ],
  shop: [
    { wall: '#e2e7da', dado: '#3e574f', floor: ['tile', '#c8cfc2'], frame: '#3e574f', plinth: '#24221f', awning: ['#3e574f', '#e2e7da'], sign: ['#3e574f', '#f6f2e8', '#d6c247'] },
    { wall: '#eef0e8', dado: '#24221f', floor: ['tile', '#b9c0b4'], frame: '#24221f', plinth: '#3e574f', awning: ['#7c988e', '#eef0e8'], sign: ['#3e574f', '#d6c247', '#f6f2e8'] },
    { wall: '#e8ebe0', dado: '#7c988e', floor: ['tile', '#d0d5c8'], frame: '#3e574f', plinth: '#5c6570', awning: ['#3e574f', '#d6c247'], sign: ['#24221f', '#e2e7da', '#d6c247'] },
  ],
  court: [
    { field: '#c9cfc2', band: '#3e574f', runner: '#d6c247', slab: '#e2e7da', rail: '#24221f', ceilA: '#fbf6ea', ceilB: '#f0e6cc', sky: '#f8f3e6', ground: '#cbd0c4', stall: '#3e574f' },
    { field: '#c2c9bb', band: '#7c988e', runner: '#3e574f', slab: '#eef0e8', rail: '#3e574f', ceilA: '#fff6e6', ceilB: '#f2e2c0', sky: '#fbf3e2', ground: '#c6ccbe', stall: '#24221f' },
  ],
  felt: ['#3e574f', '#e2e7da', '#24221f'], lantern: ['#fff2d8', '#f6f2e8'],
  cloth: ['#3e574f', '#eef0e8', '#d6c247'], flags: ['#3e574f', '#d6c247', '#eef0e8'],
  street: Object.assign({ floor: 'tile', runnerMat: 'hex', courtFloor: 'tile', surf: 'tile',  beam: '#3e574f', rivet: '#24221f', ceiling: '#dfe4d6', stringer: '#9aa596', border: '#3e574f', brass: '#8b8476', cord: '#eef0e8', shade: '#3e574f',
    K: 2900, power: 18, glowSky: '#fff0d8', glowGround: '#b8b8a4', glow: 0.22, field: ['#d0d6ca', '#c8cfc2'], runner: ['#3e574f', '#24221f'], band: '#d6c247' }, OFF),
  lamp: { K: 50, power: 1.15 },
};

export const SHIFTS = {
  fin: [
    { mat: 'block', tint: '#8a919a', dado: { h: 1.0, mat: 'panel', tint: '#5c6570' }, trim: '#24221f', door: '#6e2c5a', curtain: '#2f3b52' },
    { mat: 'block', tint: '#9aa0a6', dado: null, trim: '#5c6570', door: '#6e2c5a', curtain: '#6e2c5a' },
    { mat: 'block', tint: '#7d848c', dado: { h: 1.2, mat: 'panel', tint: '#2f3b52' }, trim: '#b4aec0', door: '#5c6570', curtain: '#24221f' },
    { mat: 'paint', tint: '#a3a8ac', dado: { h: 1.0, mat: 'block', tint: '#5c6570' }, trim: '#6e2c5a', door: '#2f3b52', curtain: '#6e2c5a' },
    { mat: 'block', tint: '#8e8a94', dado: { h: 0.9, mat: 'panel', tint: '#24221f' }, trim: '#d6c247', door: '#6e2c5a', curtain: '#2f3b52' },
  ],
  shop: [
    { wall: '#a3a8ac', dado: '#5c6570', floor: ['deckplate', '#6f7378'], frame: '#24221f', plinth: '#5c6570', awning: ['#6e2c5a', '#24221f'], sign: ['#24221f', '#d9579b', '#6e2c5a'] },
    { wall: '#9aa0a6', dado: '#6e2c5a', floor: ['deckplate', '#5c6570'], frame: '#6e2c5a', plinth: '#24221f', awning: ['#5c6570', '#2f3b52'], sign: ['#6e2c5a', '#f6f2e8', '#d9579b'] },
    { wall: '#b0b4b8', dado: '#2f3b52', floor: ['deckplate', '#7a828c'], frame: '#2f3b52', plinth: '#5c6570', awning: ['#2f3b52', '#8b8476'], sign: ['#2f3b52', '#f6f2e8', '#d6c247'] },
  ],
  court: [
    { field: '#7a828c', band: '#6e2c5a', runner: '#d9579b', slab: '#9aa0a6', rail: '#24221f', ceilA: '#e6e8ee', ceilB: '#d8d0e0', sky: '#e2e4ea', ground: '#8a9098', stall: '#6e2c5a' },
    { field: '#868c94', band: '#5c6570', runner: '#6e2c5a', slab: '#a3a8ac', rail: '#2f3b52', ceilA: '#e4e6ec', ceilB: '#dcd2e2', sky: '#e0e2e8', ground: '#8e949a', stall: '#2f3b52' },
  ],
  felt: ['#2f3b52', '#5c6570', '#6e2c5a', '#24221f'], lantern: ['#d9579b', '#e88ac0', '#6e2c5a'],
  cloth: ['#6e2c5a', '#2f3b52'], flags: ['#6e2c5a', '#d9579b', '#5c6570'],
  // felt baffles, low lamps (the street sleeps from eight till three), a plum and pink cast to the bounce light
  street: Object.assign({ floor: 'deckplate', runnerMat: 'felt', courtFloor: 'slate', surf: 'metal',  beam: '#24221f', rivet: '#111111', ceiling: '#7d848c', stringer: '#5c6570', border: '#6e2c5a', brass: '#5c6570', cord: '#6e2c5a', shade: '#6e2c5a',
    K: 3000, power: 14, glowSky: '#c9a0c0', glowGround: '#5a4a5a', glow: 0.14, field: ['#7a828c', '#848a92'], runner: ['#6e2c5a', '#2f3b52'], band: '#d9579b', baffles: true }, OFF, { festive: true, lanterns: true }),   // festive here only hangs the lanterns; bunting and cloth stay off
  lamp: { K: 0, power: 0.78 },
};

export const MIDDLINGS = {
  fin: [
    { mat: 'plaster', tint: '#dcd5c4', dado: { h: 1.0, mat: 'paint', tint: '#8b8476' }, trim: '#f6f2e8', door: '#8b8476', curtain: '#e9e2d0' },
    { mat: 'paint', tint: '#d6d0c2', dado: { h: 1.0, mat: 'tile', tint: '#8b8476' }, trim: '#f6f2e8', door: '#5c6570', curtain: '#cbbf9f' },
    { mat: 'plaster', tint: '#e2dccd', dado: null, trim: '#8b8476', door: '#7c988e', curtain: '#f6f2e8' },
    { mat: 'paint', tint: '#cfc9bb', dado: { h: 1.1, mat: 'paint', tint: '#6f7378' }, trim: '#dcd5c4', door: '#24221f', curtain: '#e9e2d0' },
    { mat: 'plaster', tint: '#d9d3c5', dado: { h: 0.95, mat: 'terrazzo', tint: '#a8a294' }, trim: '#f6f2e8', door: '#8b8476', curtain: '#d6c247' },
  ],
  shop: [
    { wall: '#e4dfd2', dado: '#8b8476', floor: ['terrazzo', '#c9c2b0'], frame: '#5c6570', plinth: '#8b8476', awning: ['#8b8476', '#f6f2e8'], sign: ['#5c6570', '#f6f2e8', '#d6c247'] },
    { wall: '#dcd5c4', dado: '#5c6570', floor: ['terrazzo', '#bdb6a4'], frame: '#24221f', plinth: '#5c6570', awning: ['#5c6570', '#dcd5c4'], sign: ['#24221f', '#f6f2e8', '#8b8476'] },
    { wall: '#ece7da', dado: '#7c988e', floor: ['terrazzo', '#d0c9b8'], frame: '#3e574f', plinth: '#8b8476', awning: ['#dcd5c4', '#8b8476'], sign: ['#3e574f', '#f6f2e8', '#d6c247'] },
    { wall: '#e0dacb', dado: '#6f7378', floor: ['tile', '#c4bdac'], frame: '#6f7378', plinth: '#24221f', awning: ['#6f7378', '#ece7da'], sign: ['#6f7378', '#f6f2e8', '#dcd5c4'] },
  ],
  court: [
    { field: '#cbc4b2', band: '#8b8476', runner: '#5c6570', slab: '#e4dfd2', rail: '#5c6570', ceilA: '#f2f2ee', ceilB: '#e2e4e2', sky: '#efefea', ground: '#cbc5b6', stall: '#8b8476' },
    { field: '#c4bdab', band: '#5c6570', runner: '#8b8476', slab: '#dcd5c4', rail: '#24221f', ceilA: '#f4f3ee', ceilB: '#e6e4dc', sky: '#f0efe8', ground: '#c6bfae', stall: '#5c6570' },
    { field: '#cfc8b6', band: '#7c988e', runner: '#8b8476', slab: '#e8e3d6', rail: '#3e574f', ceilA: '#f2f2ec', ceilB: '#e2e6dc', sky: '#eef0e8', ground: '#ccc6b4', stall: '#7c988e' },
  ],
  felt: ['#8b8476', '#dcd5c4', '#5c6570'], lantern: ['#f6f2e8'], cloth: ['#8b8476', '#dcd5c4'], flags: ['#8b8476', '#f6f2e8'],
  street: Object.assign({ floor: 'terrazzo', runnerMat: 'pattern', courtFloor: 'terrazzo', surf: 'stone',  beam: '#6f7378', rivet: '#3a3a40', ceiling: '#d6d0c2', stringer: '#a8a294', border: '#8b8476', brass: '#8b8476', cord: '#dcd5c4', shade: '#5c6570',
    K: 3500, power: 14, glowSky: '#f0eee6', glowGround: '#a8a294', glow: 0.16, field: ['#cbc4b2', '#d2cbb9'], runner: ['#8b8476', '#5c6570'], band: '#5c6570' }, OFF),
  lamp: { K: 600, power: 1 },
};

export const STILLWATER = {
  fin: [
    { mat: 'plaster', tint: '#b4aec0', dado: { h: 1.0, mat: 'paint', tint: '#8b8496' }, trim: '#f6f2e8', door: '#5c6570', curtain: '#f6f2e8' },
    { mat: 'paint', tint: '#c2bccc', dado: null, trim: '#f6f2e8', door: '#6e6880', curtain: '#e8e4ee' },
    { mat: 'plaster', tint: '#aaa4b6', dado: { h: 1.1, mat: 'felt', tint: '#7c7690' }, trim: '#e8e4ee', door: '#f6f2e8', curtain: '#b4aec0' },
    { mat: 'paint', tint: '#cbc6d4', dado: { h: 0.9, mat: 'paint', tint: '#5c6570' }, trim: '#f6f2e8', door: '#7c988e', curtain: '#f6f2e8' },
  ],
  shop: [
    { wall: '#d2cdda', dado: '#8b8496', floor: ['stone', '#6a6e78'], frame: '#5c6570', plinth: '#6e6880', awning: ['#b4aec0', '#f6f2e8'], sign: ['#5c6570', '#f6f2e8', '#b4aec0'] },
    { wall: '#e2dee8', dado: '#5c6570', floor: ['stone', '#7a7e88'], frame: '#6e6880', plinth: '#5c6570', awning: ['#f6f2e8', '#b4aec0'], sign: ['#6e6880', '#f6f2e8', '#d6c247'] },
    { wall: '#c8c2d2', dado: '#f6f2e8', floor: ['stone', '#62666f'], frame: '#24221f', plinth: '#5c6570', awning: ['#8b8496', '#e8e4ee'], sign: ['#24221f', '#e8e4ee', '#b4aec0'] },
  ],
  court: [
    { field: '#a9a6b0', band: '#8b8496', runner: '#b4aec0', slab: '#d2cdda', rail: '#5c6570', ceilA: '#eef0f6', ceilB: '#dcdcea', sky: '#eceef4', ground: '#aeaab6', stall: '#6e6880' },
    { field: '#b2afb8', band: '#5c6570', runner: '#d2cdda', slab: '#e2dee8', rail: '#6e6880', ceilA: '#f0f2f6', ceilB: '#e0dcea', sky: '#eef0f4', ground: '#b4b0bc', stall: '#5c6570' },
  ],
  felt: ['#b4aec0', '#8b8496', '#6e6880', '#e2dee8'], lantern: ['#e8eaff', '#f6f2e8'], cloth: ['#b4aec0', '#f6f2e8'], flags: ['#b4aec0', '#f6f2e8'],
  // cold and a little dim, felt in the arcades so nothing rings
  street: Object.assign({ floor: 'slate', runnerMat: 'felt', courtFloor: 'stone', surf: 'stone',  beam: '#6e6880', rivet: '#3a3644', ceiling: '#cfcad8', stringer: '#9a96a6', border: '#8b8496', brass: '#9a96a6', cord: '#e2dee8', shade: '#6e6880',
    K: 4000, power: 11, glowSky: '#e6e8f4', glowGround: '#8a8696', glow: 0.13, field: ['#a9a6b0', '#b0adb8'], runner: ['#b4aec0', '#6e6880'], band: '#5c6570', baffles: true }, OFF),
  lamp: { K: 1100, power: 0.85 },
};

export const HANDSELS = {
  fin: [
    { mat: 'plaster', tint: '#e2d8cc', dado: { h: 1.0, mat: 'wood', tint: '#8c6b4c' }, trim: '#f6f2e8', door: '#b99a92', curtain: '#e9e2d0' },
    { mat: 'paint', tint: '#dcd5c4', dado: { h: 0.95, mat: 'paint', tint: '#b99a92' }, trim: '#f6f2e8', door: '#8c6b4c', curtain: '#b99a92' },
    { mat: 'plaster', tint: '#e6dcd2', dado: null, trim: '#b99a92', door: '#b99a92', curtain: '#f6f2e8' },
    { mat: 'paint', tint: '#d8cdc2', dado: { h: 1.1, mat: 'wood', tint: '#6e4e3a' }, trim: '#e9e2d0', door: '#a07a72', curtain: '#cbbf9f' },
    { mat: 'plaster', tint: '#e9e2d0', dado: { h: 1.0, mat: 'paint', tint: '#a88a84' }, trim: '#f6f2e8', door: '#b99a92', curtain: '#d6c247' },
  ],
  shop: [
    { wall: '#ece2d6', dado: '#b99a92', floor: ['carpet', '#9a7a74'], frame: '#8c6b4c', plinth: '#6e4e3a', awning: ['#b99a92', '#f6f2e8'], sign: ['#8c6b4c', '#f6f2e8', '#b99a92'] },
    { wall: '#e6dcd0', dado: '#8c6b4c', floor: ['planks', '#a88a68'], frame: '#a07a72', plinth: '#8c6b4c', awning: ['#e9e2d0', '#b99a92'], sign: ['#a07a72', '#f6f2e8', '#d6c247'] },
    { wall: '#efe7dc', dado: '#a07a72', floor: ['carpet', '#8a6a64'], frame: '#3e574f', plinth: '#8c6b4c', awning: ['#b99a92', '#dcd5c4'], sign: ['#3e574f', '#f6f2e8', '#b99a92'] },
  ],
  court: [
    { field: '#cdbfae', band: '#b99a92', runner: '#8c6b4c', slab: '#ece2d6', rail: '#8c6b4c', ceilA: '#fff4e8', ceilB: '#f4dcd4', sky: '#fcf0e6', ground: '#d0c2b2', stall: '#b99a92' },
    { field: '#c8bca8', band: '#8c6b4c', runner: '#b99a92', slab: '#e6dcd0', rail: '#6e4e3a', ceilA: '#fff2e2', ceilB: '#f0e0c8', sky: '#fbefe0', ground: '#ccbfac', stall: '#a07a72' },
  ],
  felt: ['#b99a92', '#e9e2d0', '#8c6b4c'], lantern: ['#ffe8d8', '#f6f2e8'], cloth: ['#b99a92', '#e9e2d0'], flags: ['#b99a92', '#f6f2e8'],
  street: Object.assign({ floor: 'carpet', runnerMat: 'weave', courtFloor: 'stone', surf: 'carpet',  beam: '#8c6b4c', rivet: '#5a4634', ceiling: '#e2d8cc', stringer: '#b0a090', border: '#b99a92', brass: '#a08a6a', cord: '#e9e2d0', shade: '#b99a92',
    K: 2800, power: 14, glowSky: '#fde6d6', glowGround: '#b09080', glow: 0.16, field: ['#d4c8b6', '#dccfbe'], runner: ['#b99a92', '#8a6a64'], band: '#8c6b4c' }, OFF),
  lamp: { K: -100, power: 1 },
};

// The drum's own base look: plain cream and grey, for whatever is built by hand.
export const BASE = {
  fin: MIDDLINGS.fin, shop: MIDDLINGS.shop, court: MIDDLINGS.court, felt: MIDDLINGS.felt, lantern: ['#f6f2e8', '#e9e2d0'], cloth: ['#7c988e', '#dcd5c4'], flags: ['#7c988e', '#f6f2e8', '#d6c247'],
  street: Object.assign({}, MIDDLINGS.street, { K: 3300, power: 14 }),
  lamp: { K: 300, power: 1 },
};
