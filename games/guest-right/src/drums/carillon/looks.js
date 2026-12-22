// Carillon's looks: the drum's base colours and each region's, from the design's palette (content/drums/carillon.md,
// section 2). Cool stone, felt and dark bronze, with paper and one clear violet; no teal, brick red, ochre or warm plaster.
// Bell bronze #b07a3e, umber stone #6e5a48, sheet cream #e8dfcb, charcoal felt #3a393f, oatmeal felt #bcb2a1, plum door
// #4a2b4e, glove violet #8e7ac6, sally indigo #2f3b68, primrose #e2ce6d, slate blue #50627a, pewter #9ba2a7, dusk rose
// #c79891, lamp gold #e0ac6c, ink #2b1838. Data only: shapes as in src/world/look.js.

// Peal quarters: umber, plum, bronze, cream. Umber dados, cream walls, plum doors, bronze handles; 3,000 K, ~180 lux.
export const PEAL = {
  fin: [
    { mat: 'plaster', tint: '#e8dfcb', dado: { h: 1.1, mat: 'wood', tint: '#6e5a48' }, trim: '#b07a3e', door: '#4a2b4e', curtain: '#3a393f' },
    { mat: 'paint', tint: '#d8ccb4', dado: { h: 1.0, mat: 'stone', tint: '#6e5a48' }, trim: '#4a2b4e', door: '#4a2b4e', curtain: '#bcb2a1' },
    { mat: 'plaster', tint: '#e4d9c2', dado: { h: 1.0, mat: 'felt', tint: '#3a393f' }, trim: '#6e5a48', door: '#4a2b4e', curtain: '#bcb2a1' },
    { mat: 'paint', tint: '#4a2b4e', dado: { h: 1.1, mat: 'stone', tint: '#6e5a48' }, trim: '#e0ac6c', door: '#2b1838', curtain: '#e8dfcb' },
    { mat: 'block', tint: '#cdbfa6', dado: { h: 1.05, mat: 'tile', tint: '#6e5a48' }, trim: '#b07a3e', door: '#4a2b4e', curtain: '#c79891' },
  ],
  shop: [
    { wall: '#e8dfcb', dado: '#6e5a48', floor: ['terrazzo', '#c8bca6'], frame: '#4a2b4e', plinth: '#6e5a48', awning: ['#4a2b4e', '#e8dfcb'], sign: ['#4a2b4e', '#e0ac6c', '#b07a3e'] },
    { wall: '#d8ccb4', dado: '#4a2b4e', floor: ['planks', '#7a5a40'], frame: '#6e5a48', plinth: '#3a2a22', awning: ['#6e5a48', '#e8dfcb'], sign: ['#2b1838', '#e0ac6c', '#b07a3e'] },
    { wall: '#e8dfcb', dado: '#3a393f', floor: ['tile', '#b8a88e'], frame: '#b07a3e', plinth: '#4a2b4e', awning: ['#4a2b4e', '#b07a3e'], sign: ['#e8dfcb', '#2b1838', '#4a2b4e'] },
  ],
  court: [
    { field: '#b8a88e', band: '#6e5a48', runner: '#4a2b4e', slab: '#e8dfcb', rail: '#b07a3e', ceilA: '#fff1dc', ceilB: '#f0d8b0', sky: '#efe2c8', ground: '#8a7660', stall: '#4a2b4e' },
    { field: '#a89880', band: '#4a2b4e', runner: '#b07a3e', slab: '#e8dfcb', rail: '#6e5a48', ceilA: '#fff4e2', ceilB: '#e8d4b4', sky: '#e8dcc4', ground: '#7a6650', stall: '#6e5a48' },
  ],
  felt: ['#3a393f', '#4a2b4e', '#bcb2a1', '#6e5a48'],
  lantern: ['#e0ac6c', '#f2d8a8'],
  cloth: ['#4a2b4e', '#e8dfcb', '#2f3b68'],
  flags: ['#4a2b4e', '#e8dfcb', '#b07a3e'],
  street: { beam: '#6e5a48', rivet: '#3a2a22', ceiling: '#bcb2a1', stringer: '#8a7660', border: '#6e5a48', brass: '#b07a3e', cord: '#e8dfcb', shade: '#4a2b4e', K: 3000, power: 15, glowSky: '#ffe2b8', glowGround: '#8a7058', glow: 0.16,
    field: ['#c8bca6', '#bfb29a'], runner: ['#4a2b4e', '#6e5a48'], band: '#6e5a48', baffles: true, bunting: false, cloth: true, festive: false, lanterns: false },
  lamp: { K: 0, power: 1 },
};

// Felt quarters: charcoal and oatmeal felt, a little bronze, almost no colour. Baffles every 12 m; 2,700 K, ~110 lux.
export const FELT = {
  fin: [
    { mat: 'plaster', tint: '#bcb2a1', dado: { h: 1.2, mat: 'felt', tint: '#3a393f' }, trim: '#3a393f', door: '#3a393f', curtain: '#bcb2a1' },
    { mat: 'paint', tint: '#a8a090', dado: { h: 1.1, mat: 'felt', tint: '#4a494f' }, trim: '#bcb2a1', door: '#2e2d33', curtain: '#8a8478' },
    { mat: 'plaster', tint: '#c8c0b0', dado: { h: 1.0, mat: 'wood', tint: '#3a393f' }, trim: '#6e6a62', door: '#3a393f', curtain: '#3a393f' },
    { mat: 'paint', tint: '#7a7670', dado: { h: 1.2, mat: 'felt', tint: '#2e2d33' }, trim: '#bcb2a1', door: '#4a494f', curtain: '#bcb2a1' },
    { mat: 'block', tint: '#b4ab9a', dado: { h: 1.1, mat: 'felt', tint: '#3a393f' }, trim: '#9a7a52', door: '#3a393f', curtain: '#a8a090' },
  ],
  shop: [
    { wall: '#bcb2a1', dado: '#3a393f', floor: ['felt', '#5a5850'], frame: '#3a393f', plinth: '#2e2d33', awning: ['#3a393f', '#bcb2a1'], sign: ['#3a393f', '#d8d0c0', '#9a7a52'] },
    { wall: '#a8a090', dado: '#4a494f', floor: ['rush', '#9a9282'], frame: '#4a494f', plinth: '#3a393f', awning: ['#5a5850', '#a8a090'], sign: ['#2e2d33', '#bcb2a1', '#bcb2a1'] },
    { wall: '#c8c0b0', dado: '#3a393f', floor: ['carpet', '#5a5850'], frame: '#6e6a62', plinth: '#3a393f', awning: ['#3a393f', '#3a393f'], sign: ['#bcb2a1', '#3a393f', '#9a7a52'] },
  ],
  court: [
    { field: '#8a8478', band: '#3a393f', runner: '#5a5850', slab: '#bcb2a1', rail: '#3a393f', ceilA: '#e8e0d0', ceilB: '#c8c0b0', sky: '#bdb5a5', ground: '#5a5850', stall: '#3a393f' },
    { field: '#9a9282', band: '#4a494f', runner: '#3a393f', slab: '#c8c0b0', rail: '#2e2d33', ceilA: '#ece4d4', ceilB: '#d0c8b8', sky: '#c0b8a8', ground: '#605c54', stall: '#4a494f' },
  ],
  felt: ['#3a393f', '#bcb2a1', '#4a494f', '#8a8478'],
  lantern: ['#e8c890'],
  cloth: ['#3a393f', '#bcb2a1'],
  flags: ['#3a393f', '#bcb2a1'],
  street: { floor: 'terrazzo', runnerMat: 'felt', courtFloor: 'terrazzo', surf: 'felt', beam: '#3a393f', rivet: '#2e2d33', ceiling: '#bcb2a1', stringer: '#5a5850', border: '#3a393f', brass: '#8a6a46', cord: '#bcb2a1', shade: '#3a393f', K: 2700, power: 9, glowSky: '#e8d4b4', glowGround: '#5a5048', glow: 0.11,
    field: ['#a8a090', '#9a9282'], runner: ['#3a393f', '#4a494f'], band: '#3a393f', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: -250, power: 0.78 },
};

// Hand quarters: cream, pewter, violet, bright and plain. No patterned awnings (a hand reads badly against stripes);
// 4,000 K, ~400 lux, even and shadowless.
export const HANDS = {
  fin: [
    { mat: 'plaster', tint: '#ece4d2', dado: null, trim: '#9ba2a7', door: '#9ba2a7', curtain: '#e8dfcb' },
    { mat: 'paint', tint: '#e8dfcb', dado: { h: 0.9, mat: 'paint', tint: '#c8c6c0' }, trim: '#8e7ac6', door: '#50627a', curtain: '#f4f1ea' },
    { mat: 'plaster', tint: '#f4f1ea', dado: null, trim: '#9ba2a7', door: '#8e7ac6', curtain: '#e8dfcb' },
    { mat: 'paint', tint: '#dcd6c8', dado: { h: 1.0, mat: 'brushed', tint: '#9ba2a7' }, trim: '#f4f1ea', door: '#9ba2a7', curtain: '#ece4d2' },
    { mat: 'block', tint: '#e4ded0', dado: null, trim: '#8e7ac6', door: '#6a7a8a', curtain: '#f4f1ea' },
  ],
  shop: [
    { wall: '#f0ead8', dado: '#9ba2a7', floor: ['terrazzo', '#d8d4cc'], frame: '#9ba2a7', plinth: '#8a9298', awning: ['#e8dfcb', '#e8dfcb'], sign: ['#f4f1ea', '#2b1838', '#8e7ac6'] },
    { wall: '#e8dfcb', dado: '#c8c6c0', floor: ['speckle', '#c8c6c0'], frame: '#8e7ac6', plinth: '#9ba2a7', awning: ['#9ba2a7', '#9ba2a7'], sign: ['#8e7ac6', '#f4f1ea', '#f4f1ea'] },
    { wall: '#f4f1ea', dado: '#50627a', floor: ['tile', '#dcd8d0'], frame: '#50627a', plinth: '#9ba2a7', awning: ['#d8d4cc', '#d8d4cc'], sign: ['#50627a', '#f4f1ea', '#8e7ac6'] },
  ],
  court: [
    { field: '#d8d4cc', band: '#9ba2a7', runner: '#c8c6c0', slab: '#f0ead8', rail: '#9ba2a7', ceilA: '#f8f8ff', ceilB: '#eceef8', sky: '#f2f2f8', ground: '#c8c6c0', stall: '#9ba2a7' },
    { field: '#e0dccf', band: '#8e7ac6', runner: '#d0ccc4', slab: '#f4f1ea', rail: '#8a9298', ceilA: '#ffffff', ceilB: '#ecebf6', sky: '#f0f0f6', ground: '#bcbab4', stall: '#8e7ac6' },
  ],
  felt: ['#9ba2a7', '#e8dfcb', '#c8c6c0'],
  lantern: ['#c8b8f0', '#e8e4ff'],
  cloth: ['#e8dfcb', '#9ba2a7'],
  flags: ['#8e7ac6', '#f4f1ea'],
  street: { beam: '#9ba2a7', rivet: '#7a8288', ceiling: '#e8e4da', stringer: '#b8bcc0', border: '#9ba2a7', brass: '#9ba2a7', cord: '#f4f1ea', shade: '#8e7ac6', K: 4000, power: 24, range: 8, glowSky: '#f4f4ff', glowGround: '#c8c6c0', glow: 0.26,
    field: ['#dcd8d0', '#d4d0c8'], runner: ['#c8c6c0', '#d0ccc4'], band: '#9ba2a7', baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 1000, power: 1.2 },
};

// Lending quarters: cream, primrose, slate. Slate doors, primrose awnings, washing out; 3,000 K, ~170 lux.
export const LENDING = {
  fin: [
    { mat: 'plaster', tint: '#e8dfcb', dado: { h: 1.0, mat: 'tile', tint: '#50627a' }, trim: '#e2ce6d', door: '#50627a', curtain: '#e2ce6d' },
    { mat: 'paint', tint: '#eadb94', dado: { h: 1.0, mat: 'wood', tint: '#6e5a48' }, trim: '#50627a', door: '#50627a', curtain: '#e8dfcb' },
    { mat: 'plaster', tint: '#ddd3bc', dado: { h: 1.1, mat: 'paint', tint: '#50627a' }, trim: '#e8dfcb', door: '#e2ce6d', curtain: '#9ba2a7' },
    { mat: 'paint', tint: '#d8dce0', dado: { h: 0.9, mat: 'tile', tint: '#e2ce6d' }, trim: '#50627a', door: '#2f3b68', curtain: '#e8dfcb' },
    { mat: 'block', tint: '#e4dccb', dado: { h: 1.0, mat: 'pattern', tint: '#50627a' }, trim: '#c79891', door: '#50627a', curtain: '#e2ce6d' },
  ],
  shop: [
    { wall: '#e8dfcb', dado: '#50627a', floor: ['terrazzo', '#cfc6b0'], frame: '#50627a', plinth: '#3a4658', awning: ['#e2ce6d', '#e8dfcb'], sign: ['#50627a', '#f4f1ea', '#e2ce6d'] },
    { wall: '#ece4cf', dado: '#e2ce6d', floor: ['planks', '#9a7a58'], frame: '#2f3b68', plinth: '#50627a', awning: ['#e2ce6d', '#50627a'], sign: ['#2f3b68', '#e2ce6d', '#e8dfcb'] },
    { wall: '#ddd3bc', dado: '#6e5a48', floor: ['speckle', '#b8b0a0'], frame: '#6e5a48', plinth: '#50627a', awning: ['#50627a', '#e8dfcb'], sign: ['#e8dfcb', '#2b1838', '#e2ce6d'] },
    { wall: '#e8dfcb', dado: '#c79891', floor: ['tile', '#cfc6b0'], frame: '#50627a', plinth: '#6e5a48', awning: ['#c79891', '#e8dfcb'], sign: ['#e2ce6d', '#2b1838', '#50627a'] },
  ],
  court: [
    { field: '#cfc6b0', band: '#50627a', runner: '#e2ce6d', slab: '#e8dfcb', rail: '#50627a', ceilA: '#fff6e0', ceilB: '#f2e8c8', sky: '#f4ecd4', ground: '#a89c84', stall: '#e2ce6d' },
    { field: '#c4bca8', band: '#e2ce6d', runner: '#50627a', slab: '#ece4cf', rail: '#2f3b68', ceilA: '#fffae8', ceilB: '#ecf0f4', sky: '#f0ecdc', ground: '#9a9280', stall: '#50627a' },
  ],
  felt: ['#50627a', '#e2ce6d', '#bcb2a1', '#c79891'],
  lantern: ['#f2d890', '#ffe8b8'],
  cloth: ['#e2ce6d', '#50627a', '#e8dfcb'],
  flags: ['#e2ce6d', '#50627a', '#e8dfcb', '#c79891'],
  street: { beam: '#50627a', rivet: '#2f3b68', ceiling: '#d4cbb4', stringer: '#8a8270', border: '#50627a', brass: '#b07a3e', cord: '#e8dfcb', shade: '#50627a', K: 3000, power: 14, glowSky: '#fff0c8', glowGround: '#a08c68', glow: 0.17,
    field: ['#cfc6b0', '#c6bca4'], runner: ['#e2ce6d', '#50627a'], band: '#50627a', baffles: true, bunting: true, cloth: true, festive: false, lanterns: false },
  lamp: { K: 0, power: 1 },
};

// Ringside: slate, pewter, indigo, deckplate near the rings; 3,500 K, ~250 lux all night.
export const RINGSIDE = {
  fin: [
    { mat: 'panel', tint: '#50627a', dado: { h: 1.0, mat: 'deckplate', tint: '#5a6068' }, trim: '#9ba2a7', door: '#2f3b68', curtain: '#9ba2a7' },
    { mat: 'paint', tint: '#6a7a8e', dado: { h: 1.1, mat: 'brushed', tint: '#9ba2a7' }, trim: '#2f3b68', door: '#9ba2a7', curtain: '#bcb2a1' },
    { mat: 'block', tint: '#8a96a4', dado: { h: 1.0, mat: 'tile', tint: '#2f3b68' }, trim: '#e8dfcb', door: '#2f3b68', curtain: '#50627a' },
    { mat: 'panel', tint: '#9ba2a7', dado: { h: 1.0, mat: 'deckplate', tint: '#50627a' }, trim: '#2f3b68', door: '#50627a', curtain: '#e8dfcb' },
    { mat: 'plaster', tint: '#b8bcc0', dado: { h: 1.0, mat: 'tile', tint: '#50627a' }, trim: '#b07a3e', door: '#2f3b68', curtain: '#9ba2a7' },
  ],
  shop: [
    { wall: '#9ba2a7', dado: '#2f3b68', floor: ['deckplate', '#7a8088'], frame: '#2f3b68', plinth: '#3a4048', awning: ['#2f3b68', '#9ba2a7'], sign: ['#2f3b68', '#e8dfcb', '#e0ac6c'] },
    { wall: '#b8bcc0', dado: '#50627a', floor: ['terrazzo', '#9aa0a6'], frame: '#50627a', plinth: '#2f3b68', awning: ['#2f3b68', '#2f3b68'], sign: ['#2f3b68', '#9ba2a7', '#e8dfcb'] },
    { wall: '#8a96a4', dado: '#3a4048', floor: ['speckle', '#5a6068'], frame: '#9ba2a7', plinth: '#3a4048', awning: ['#50627a', '#e8dfcb'], sign: ['#e8dfcb', '#2f3b68', '#b07a3e'] },
  ],
  court: [
    { field: '#8a9098', band: '#2f3b68', runner: '#50627a', slab: '#b8bcc0', rail: '#2f3b68', ceilA: '#f2f4f8', ceilB: '#d8e0ea', sky: '#e4e8ee', ground: '#6a7078', stall: '#2f3b68' },
    { field: '#7a8088', band: '#50627a', runner: '#9ba2a7', slab: '#a8aeb4', rail: '#3a4048', ceilA: '#eef0f4', ceilB: '#d0d8e4', sky: '#dce2ea', ground: '#5a6068', stall: '#50627a' },
  ],
  felt: ['#2f3b68', '#50627a', '#9ba2a7'],
  lantern: ['#f0e0c0'],
  cloth: ['#2f3b68', '#9ba2a7'],
  flags: ['#2f3b68', '#e8dfcb'],
  street: { floor: 'terrazzo', runnerMat: 'deckplate', surf: 'metal', beam: '#2f3b68', rivet: '#1e2440', ceiling: '#8a96a4', stringer: '#5a6068', border: '#2f3b68', brass: '#9ba2a7', cord: '#b8bcc0', shade: '#2f3b68', K: 3500, power: 18, glowSky: '#e8eef8', glowGround: '#6a7078', glow: 0.18,
    field: ['#7a8088', '#8a9098'], runner: ['#50627a', '#2f3b68'], band: '#2f3b68', baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 500, power: 1.05 },
};

// Listening decks: dusk rose, oatmeal, bronze. Bronze handrails both sides, a bench every 30 m; 2,800 K, ~150 lux.
export const LISTENING = {
  fin: [
    { mat: 'plaster', tint: '#c79891', dado: { h: 1.0, mat: 'wood', tint: '#6e5a48' }, trim: '#b07a3e', door: '#6e5a48', curtain: '#bcb2a1' },
    { mat: 'paint', tint: '#d8b4ac', dado: { h: 1.0, mat: 'felt', tint: '#bcb2a1' }, trim: '#e8dfcb', door: '#8a5a52', curtain: '#e8dfcb' },
    { mat: 'plaster', tint: '#e2cbc2', dado: { h: 1.1, mat: 'wood', tint: '#7a5534' }, trim: '#b07a3e', door: '#c79891', curtain: '#bcb2a1' },
    { mat: 'paint', tint: '#bcb2a1', dado: { h: 1.0, mat: 'tile', tint: '#c79891' }, trim: '#7a5534', door: '#6e5a48', curtain: '#c79891' },
    { mat: 'block', tint: '#d4bcb0', dado: { h: 1.0, mat: 'felt', tint: '#9a8a7a' }, trim: '#e0ac6c', door: '#7a5534', curtain: '#e8dfcb' },
  ],
  shop: [
    { wall: '#e2cbc2', dado: '#7a5534', floor: ['carpet', '#8a6a60'], frame: '#7a5534', plinth: '#6e5a48', awning: ['#c79891', '#bcb2a1'], sign: ['#7a5534', '#e0ac6c', '#c79891'] },
    { wall: '#bcb2a1', dado: '#c79891', floor: ['planks', '#8a6a50'], frame: '#b07a3e', plinth: '#7a5534', awning: ['#bcb2a1', '#c79891'], sign: ['#c79891', '#2b1838', '#b07a3e'] },
    { wall: '#d8b4ac', dado: '#6e5a48', floor: ['rush', '#a89880'], frame: '#6e5a48', plinth: '#5a4a3c', awning: ['#6e5a48', '#e2cbc2'], sign: ['#e8dfcb', '#2b1838', '#c79891'] },
  ],
  court: [
    { field: '#bca898', band: '#c79891', runner: '#7a5534', slab: '#e2cbc2', rail: '#b07a3e', ceilA: '#fff0e4', ceilB: '#f4d8c8', sky: '#f0dcd0', ground: '#9a8070', stall: '#c79891' },
    { field: '#b4a090', band: '#7a5534', runner: '#c79891', slab: '#e8dfcb', rail: '#7a5534', ceilA: '#fff4e8', ceilB: '#ecd4c4', sky: '#ecd8cc', ground: '#8a7464', stall: '#bcb2a1' },
  ],
  felt: ['#c79891', '#bcb2a1', '#7a5534'],
  lantern: ['#f0c8a0', '#ffd8b8'],
  cloth: ['#c79891', '#bcb2a1'],
  flags: ['#c79891', '#e8dfcb', '#b07a3e'],
  street: { beam: '#7a5534', rivet: '#4a3424', ceiling: '#d8c8bc', stringer: '#9a8070', border: '#7a5534', brass: '#b07a3e', cord: '#e8dfcb', shade: '#c79891', K: 2800, power: 11, glowSky: '#ffd8c0', glowGround: '#9a7868', glow: 0.15,
    field: ['#bca898', '#b4a090'], runner: ['#c79891', '#bcb2a1'], band: '#7a5534', baffles: true, bunting: false, cloth: true, festive: false, lanterns: false },
  lamp: { K: -150, power: 0.88 },
};

// The drum's own base, for anything built by hand (the station, landmarks): the peal quarters' bronze and cream.
export const BASE_LOOK = {
  fin: PEAL.fin.slice(0, 3),
  felt: ['#3a393f', '#bcb2a1', '#4a2b4e', '#6e5a48'],
  street: { beam: '#6e5a48', rivet: '#3a2a22', ceiling: '#bcb2a1', stringer: '#8a7660', border: '#50627a', brass: '#b07a3e', cord: '#e8dfcb', shade: '#4a2b4e', K: 3000, power: 14, glowSky: '#ffe2b8', glowGround: '#8a7058', glow: 0.16 },
  lamp: { K: 0, power: 1 },
};
