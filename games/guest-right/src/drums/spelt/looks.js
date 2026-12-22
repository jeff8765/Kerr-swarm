// Spelt's looks: the drum's base colours and each region's, from the design's palette (content/drums/spelt.md, section 2).
// Sack linen #d6cfc0, before-dawn #2e3a4f, dark crust #231a10, crust #7d5630, bloom #e9b979, crumb #fff5e3, grain gold
// #d9b86a, peel ash #b9a58a, oven steel #8d949a, press black #1c1d22, proof blue #6f8fb3, rye dusk #5e3b45, oat green
// #8f9a6a, lamp-up amber #ffcf8a (glow only). No warm plaster, no teal, no brick red, no ochre, no dark wood.
// Data only: shapes as in src/world/look.js.

// the drum's own base: the Settles' sack linen, oat green and before-dawn, for anything built by hand
export const BASE_LOOK = {
  fin: [
    { mat: 'plaster', tint: '#d6cfc0', dado: { h: 1.0, mat: 'paint', tint: '#2e3a4f' }, trim: '#2e3a4f', door: '#8f9a6a', curtain: '#e6dfcf' },
    { mat: 'paint', tint: '#cfc8b8', dado: { h: 1.1, mat: 'tile', tint: '#b9a58a' }, trim: '#fff5e3', door: '#2e3a4f', curtain: '#d9b86a' },
  ],
  felt: ['#2e3a4f', '#8f9a6a', '#b9a58a', '#7d5630'],
  lantern: ['#ffcf8a', '#fff5e3'],
  street: { beam: '#2e3a4f', rivet: '#1c1d22', ceiling: '#e8e2d4', stringer: '#b9a58a', border: '#2e3a4f', brass: '#8d949a', cord: '#d6cfc0', shade: '#2e3a4f', K: 3300, power: 13, glowSky: '#fff0d8', glowGround: '#9a8a70', glow: 0.16 },
  lamp: { K: 0, power: 1 },
};

// Ovenside: the bakers' quarters. Dark crust boards with bloom lettering, crust doors, oven steel hoods, sack linen walls,
// speckle floors with flour in the joints. 3,000 K at full from 01:30; every second front a bakery.
export const OVENSIDE = {
  fin: [
    { mat: 'plaster', tint: '#d6cfc0', dado: { h: 1.1, mat: 'tile', tint: '#7d5630' }, trim: '#231a10', door: '#7d5630', curtain: '#231a10' },
    { mat: 'paint', tint: '#ddd6c6', dado: { h: 1.0, mat: 'brushed', tint: '#8d949a' }, trim: '#7d5630', door: '#231a10', curtain: '#2e2418' },
    { mat: 'plaster', tint: '#cbc3b2', dado: { h: 1.2, mat: 'wood', tint: '#7d5630' }, trim: '#e9b979', door: '#5a3c22', curtain: '#231a10' },
    { mat: 'tile', tint: '#e2dccd', dado: { h: 0.9, mat: 'cast', tint: '#8d949a' }, trim: '#231a10', door: '#7d5630', curtain: '#3a2c1c' },
    { mat: 'paint', tint: '#c8bfae', dado: { h: 1.05, mat: 'tile', tint: '#231a10' }, trim: '#d6cfc0', door: '#7d5630', curtain: '#231a10' },
  ],
  shop: [
    { wall: '#e2dccd', dado: '#7d5630', floor: ['planks', '#b9a58a'], frame: '#231a10', plinth: '#7d5630', awning: ['#e9b979', '#231a10'], sign: ['#231a10', '#e9b979', '#ffcf8a'] },
    { wall: '#d6cfc0', dado: '#231a10', floor: ['planks', '#a8947a'], frame: '#7d5630', plinth: '#231a10', awning: ['#7d5630', '#e9b979'], sign: ['#231a10', '#fff5e3', '#e9b979'] },
    { wall: '#ddd6c6', dado: '#8d949a', floor: ['speckle', '#8a8072'], frame: '#8d949a', plinth: '#7d5630', awning: ['#231a10', '#d6cfc0'], sign: ['#7d5630', '#fff5e3', '#231a10'] },
  ],
  court: [
    { field: '#c4baa6', band: '#7d5630', runner: '#231a10', slab: '#d6cfc0', rail: '#8d949a', ceilA: '#fff2dc', ceilB: '#f4dcb4', sky: '#f0e2c8', ground: '#a8987c', stall: '#7d5630' },
    { field: '#bdb3a0', band: '#231a10', runner: '#7d5630', slab: '#ddd6c6', rail: '#231a10', ceilA: '#fff0d6', ceilB: '#ecd6ae', sky: '#eadcc0', ground: '#a09074', stall: '#231a10' },
  ],
  felt: ['#7d5630', '#231a10', '#b9a58a'],
  lantern: ['#ffcf8a', '#ffd9a0'],
  cloth: ['#231a10', '#2e2418', '#7d5630'],
  flags: ['#7d5630', '#e9b979', '#d6cfc0'],
  street: { beam: '#231a10', rivet: '#8d949a', ceiling: '#d8d0bf', stringer: '#8d949a', border: '#7d5630', brass: '#8d949a', cord: '#e9b979', shade: '#231a10', K: 3000, power: 15, glowSky: '#ffe2b8', glowGround: '#9a8264', glow: 0.17,
    field: ['#8a8072', '#827868'], runner: ['#7d5630', '#5e4024'], band: '#231a10', baffles: false, bunting: false, cloth: true, festive: false, lanterns: false,
    floor: 'speckle', runnerMat: 'tile', courtFloor: 'stone', surf: 'tile' },
  lamp: { K: -100, power: 1.05 },
};

// The Settles: plainly ordinary, most of Spelt and the kind the player grew up in. Sack linen, oat green doors,
// before-dawn dados and rails, terrazzo. 3,300 K, standard.
export const SETTLES = {
  fin: [
    { mat: 'plaster', tint: '#d6cfc0', dado: { h: 1.0, mat: 'paint', tint: '#2e3a4f' }, trim: '#2e3a4f', door: '#8f9a6a', curtain: '#e6dfcf' },
    { mat: 'paint', tint: '#cfc8b8', dado: { h: 1.1, mat: 'tile', tint: '#2e3a4f' }, trim: '#fff5e3', door: '#8f9a6a', curtain: '#d9b86a' },
    { mat: 'plaster', tint: '#dcd5c6', dado: { h: 0.95, mat: 'wood', tint: '#b9a58a' }, trim: '#2e3a4f', door: '#6f7a4e', curtain: '#8f9a6a' },
    { mat: 'block', tint: '#d2cbbb', dado: { h: 1.0, mat: 'pattern', tint: '#2e3a4f' }, trim: '#8f9a6a', door: '#2e3a4f', curtain: '#e9e2d2' },
    { mat: 'paint', tint: '#8f9a6a', dado: { h: 1.0, mat: 'paint', tint: '#2e3a4f' }, trim: '#d6cfc0', door: '#2e3a4f', curtain: '#fff5e3' },
  ],
  shop: [
    { wall: '#e2dccd', dado: '#2e3a4f', floor: ['terrazzo', '#cfc6b4'], frame: '#2e3a4f', plinth: '#2e3a4f', awning: ['#8f9a6a', '#d6cfc0'], sign: ['#2e3a4f', '#fff5e3', '#d9b86a'] },
    { wall: '#d6cfc0', dado: '#8f9a6a', floor: ['planks', '#b9a58a'], frame: '#8f9a6a', plinth: '#2e3a4f', awning: ['#2e3a4f', '#e2dccd'], sign: ['#8f9a6a', '#fff5e3', '#2e3a4f'] },
    { wall: '#ddd6c8', dado: '#b9a58a', floor: ['tile', '#c8bfae'], frame: '#2e3a4f', plinth: '#b9a58a', awning: ['#d9b86a', '#2e3a4f'], sign: ['#2e3a4f', '#fff5e3', '#8f9a6a'] },
  ],
  court: [
    { field: '#cfc6b4', band: '#2e3a4f', runner: '#8f9a6a', slab: '#e2dccd', rail: '#2e3a4f', ceilA: '#fff8ea', ceilB: '#eef0e0', sky: '#f2eedf', ground: '#aaa48c', stall: '#8f9a6a' },
    { field: '#d6cfc0', band: '#8f9a6a', runner: '#2e3a4f', slab: '#e8e2d4', rail: '#2e3a4f', ceilA: '#fffaf0', ceilB: '#e8ecdc', sky: '#efebdc', ground: '#a6a088', stall: '#2e3a4f' },
  ],
  felt: ['#2e3a4f', '#8f9a6a', '#b9a58a', '#d9b86a'],
  lantern: ['#ffe0b0', '#fff5e3'],
  cloth: ['#8f9a6a', '#d6cfc0', '#2e3a4f', '#d9b86a'],
  flags: ['#d9b86a', '#8f9a6a', '#d6cfc0', '#2e3a4f'],
  street: { beam: '#2e3a4f', rivet: '#1c1d22', ceiling: '#e8e2d4', stringer: '#b9a58a', border: '#2e3a4f', brass: '#8d949a', cord: '#d6cfc0', shade: '#2e3a4f', K: 3300, power: 13, glowSky: '#fff0d8', glowGround: '#9a8a70', glow: 0.16,
    field: ['#c8bfae', '#bfb6a4'], runner: ['#8f9a6a', '#2e3a4f'], band: '#2e3a4f', baffles: true, bunting: true, cloth: false, festive: false, lanterns: false,
    floor: 'terrazzo', runnerMat: 'pattern', courtFloor: 'terrazzo', surf: 'tile' },
  lamp: { K: 0, power: 1 },
};

// The Press: the makers of the other thing. Press black sign grounds with crumb lettering, proof blue shutters and
// awnings on a whiter linen wall, peel ash planks, panel fronts. 4,000 K, bright, for reading proofs.
export const PRESS = {
  fin: [
    { mat: 'panel', tint: '#e8e4da', dado: { h: 1.1, mat: 'panel', tint: '#1c1d22' }, trim: '#1c1d22', door: '#6f8fb3', curtain: '#f2efe6' },
    { mat: 'paint', tint: '#ece8de', dado: { h: 1.0, mat: 'wood', tint: '#b9a58a' }, trim: '#6f8fb3', door: '#1c1d22', curtain: '#6f8fb3' },
    { mat: 'plaster', tint: '#e2ddd2', dado: { h: 1.2, mat: 'paint', tint: '#6f8fb3' }, trim: '#1c1d22', door: '#2e3a4f', curtain: '#ece8de' },
    { mat: 'flute', tint: '#dedad0', dado: null, trim: '#1c1d22', door: '#6f8fb3', curtain: '#d6cfc0' },
    { mat: 'paint', tint: '#6f8fb3', dado: { h: 1.0, mat: 'panel', tint: '#1c1d22' }, trim: '#ece8de', door: '#1c1d22', curtain: '#fff5e3' },
  ],
  shop: [
    { wall: '#ece8de', dado: '#1c1d22', floor: ['planks', '#b9a58a'], frame: '#1c1d22', plinth: '#1c1d22', awning: ['#6f8fb3', '#ece8de'], sign: ['#1c1d22', '#fff5e3', '#6f8fb3'] },
    { wall: '#e6e2d8', dado: '#6f8fb3', floor: ['planks', '#a8967c'], frame: '#6f8fb3', plinth: '#1c1d22', awning: ['#1c1d22', '#6f8fb3'], sign: ['#1c1d22', '#fff5e3', '#e9b979'] },
    { wall: '#f0ece2', dado: '#b9a58a', floor: ['tile', '#d8d2c4'], frame: '#1c1d22', plinth: '#6f8fb3', awning: ['#6f8fb3', '#1c1d22'], sign: ['#6f8fb3', '#fff5e3', '#1c1d22'] },
  ],
  court: [
    { field: '#d8d2c4', band: '#1c1d22', runner: '#6f8fb3', slab: '#ece8de', rail: '#1c1d22', ceilA: '#f6faff', ceilB: '#e2ecf6', sky: '#eef2f6', ground: '#a6a8a4', stall: '#6f8fb3' },
    { field: '#cfc9bb', band: '#6f8fb3', runner: '#1c1d22', slab: '#e6e2d8', rail: '#1c1d22', ceilA: '#f8fbff', ceilB: '#dde8f4', sky: '#ecf0f4', ground: '#a0a4a2', stall: '#1c1d22' },
  ],
  felt: ['#1c1d22', '#6f8fb3', '#b9a58a'],
  lantern: ['#eef4ff', '#fff5e3'],
  cloth: ['#6f8fb3', '#1c1d22'],
  flags: ['#6f8fb3', '#ece8de', '#1c1d22'],
  street: { beam: '#1c1d22', rivet: '#1c1d22', ceiling: '#eeeae2', stringer: '#6f8fb3', border: '#1c1d22', brass: '#8d949a', cord: '#ece8de', shade: '#1c1d22', K: 4000, power: 20, glowSky: '#eef4fa', glowGround: '#9aa0a2', glow: 0.2,
    field: ['#b9a58a', '#ae9a80'], runner: ['#1c1d22', '#6f8fb3'], band: '#1c1d22', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false,
    floor: 'planks', runnerMat: 'tile', courtFloor: 'planks', surf: 'wood' },
  lamp: { K: 700, power: 1.15 },
};

// The Late Clock: the other side of the day. Rye dusk doors and hangings, before-dawn rails, felt in the doorways,
// carpet in the arcades. 2,700 K and a little dim; dark until 07:30, lit until midnight.
export const LATE = {
  fin: [
    { mat: 'plaster', tint: '#cdc3b6', dado: { h: 1.1, mat: 'felt', tint: '#5e3b45' }, trim: '#2e3a4f', door: '#5e3b45', curtain: '#5e3b45' },
    { mat: 'paint', tint: '#5e3b45', dado: { h: 1.0, mat: 'wood', tint: '#2e3a4f' }, trim: '#e9b979', door: '#2e3a4f', curtain: '#d9b86a' },
    { mat: 'plaster', tint: '#c4bab0', dado: { h: 1.2, mat: 'felt', tint: '#2e3a4f' }, trim: '#5e3b45', door: '#4a2e38', curtain: '#8a5a68' },
    { mat: 'paint', tint: '#2e3a4f', dado: { h: 1.0, mat: 'felt', tint: '#5e3b45' }, trim: '#d6cfc0', door: '#5e3b45', curtain: '#e9b979' },
    { mat: 'block', tint: '#bfb4ac', dado: { h: 1.0, mat: 'pattern', tint: '#5e3b45' }, trim: '#2e3a4f', door: '#5e3b45', curtain: '#2e3a4f' },
  ],
  shop: [
    { wall: '#d2c8bc', dado: '#5e3b45', floor: ['carpet', '#5e3b45'], frame: '#2e3a4f', plinth: '#5e3b45', awning: ['#5e3b45', '#e9b979'], sign: ['#2e3a4f', '#e9b979', '#5e3b45'] },
    { wall: '#c8bdb2', dado: '#2e3a4f', floor: ['planks', '#8a6e5a'], frame: '#5e3b45', plinth: '#2e3a4f', awning: ['#2e3a4f', '#5e3b45'], sign: ['#5e3b45', '#fff5e3', '#d9b86a'] },
    { wall: '#d6ccc0', dado: '#5e3b45', floor: ['carpet', '#2e3a4f'], frame: '#2e3a4f', plinth: '#4a2e38', awning: ['#e9b979', '#5e3b45'], sign: ['#2e3a4f', '#fff5e3', '#8a5a68'] },
  ],
  court: [
    { field: '#a89a92', band: '#5e3b45', runner: '#2e3a4f', slab: '#c8bdb2', rail: '#2e3a4f', ceilA: '#ffe8cc', ceilB: '#f0c8a8', sky: '#e8d2c0', ground: '#7a6660', stall: '#5e3b45' },
    { field: '#9e928c', band: '#2e3a4f', runner: '#5e3b45', slab: '#bfb4ac', rail: '#5e3b45', ceilA: '#ffe4c4', ceilB: '#ecc4a4', sky: '#e2ccbc', ground: '#74625c', stall: '#2e3a4f' },
  ],
  felt: ['#5e3b45', '#2e3a4f', '#4a2e38', '#8a5a68'],
  lantern: ['#ffb870', '#ffcf8a', '#ffa860'],
  cloth: ['#5e3b45', '#2e3a4f', '#8a5a68'],
  flags: ['#5e3b45', '#e9b979', '#2e3a4f'],
  street: { beam: '#2e3a4f', rivet: '#1c1d22', ceiling: '#9a8c88', stringer: '#5e3b45', border: '#5e3b45', brass: '#a08a5a', cord: '#e9b979', shade: '#5e3b45', K: 2700, power: 8, glowSky: '#e8b890', glowGround: '#5a4440', glow: 0.1,
    field: ['#5e3b45', '#523440'], runner: ['#2e3a4f', '#5e3b45'], band: '#2e3a4f', baffles: true, bunting: false, cloth: true, festive: false, lanterns: true,
    floor: 'carpet', runnerMat: 'felt', courtFloor: 'planks', surf: 'felt' },
  lamp: { K: -300, power: 0.8 },
};

// The Seed Rows: the people of the trial plots, on the decks under the Hollow. Grain gold doors and trim, oat green
// planters, peel ash benches, sack linen faded by the brighter High-deck lamps. 3,500 K standard.
export const SEEDROWS = {
  fin: [
    { mat: 'plaster', tint: '#e0dacb', dado: { h: 1.0, mat: 'wood', tint: '#b9a58a' }, trim: '#d9b86a', door: '#d9b86a', curtain: '#8f9a6a' },
    { mat: 'paint', tint: '#d9d2c2', dado: { h: 1.1, mat: 'tile', tint: '#8f9a6a' }, trim: '#8f9a6a', door: '#c9a656', curtain: '#e9e2d0' },
    { mat: 'plaster', tint: '#e6e0d2', dado: { h: 0.95, mat: 'rush', tint: '#b9a58a' }, trim: '#d9b86a', door: '#8f9a6a', curtain: '#d9b86a' },
    { mat: 'paint', tint: '#d9b86a', dado: { h: 1.0, mat: 'wood', tint: '#7d5630' }, trim: '#e6e0d2', door: '#8f9a6a', curtain: '#fff5e3' },
    { mat: 'block', tint: '#dcd5c4', dado: { h: 1.05, mat: 'paint', tint: '#8f9a6a' }, trim: '#b9a58a', door: '#d9b86a', curtain: '#8f9a6a' },
  ],
  shop: [
    { wall: '#e6e0d2', dado: '#8f9a6a', floor: ['stone', '#c8bca4'], frame: '#8f9a6a', plinth: '#b9a58a', awning: ['#d9b86a', '#8f9a6a'], sign: ['#8f9a6a', '#fff5e3', '#d9b86a'] },
    { wall: '#e0dacb', dado: '#b9a58a', floor: ['planks', '#b9a58a'], frame: '#b9a58a', plinth: '#8f9a6a', awning: ['#8f9a6a', '#e6e0d2'], sign: ['#7d5630', '#fff5e3', '#d9b86a'] },
    { wall: '#ebe5d6', dado: '#d9b86a', floor: ['rush', '#c4b48e'], frame: '#8f9a6a', plinth: '#d9b86a', awning: ['#e9d7a0', '#8f9a6a'], sign: ['#8f9a6a', '#fff5e3', '#7d5630'] },
  ],
  court: [
    { field: '#d8cfb8', band: '#8f9a6a', runner: '#d9b86a', slab: '#e6e0d2', rail: '#8f9a6a', ceilA: '#fffbe8', ceilB: '#f6f2cc', sky: '#fbf6e0', ground: '#b4a87e', stall: '#8f9a6a' },
    { field: '#d2c8ae', band: '#d9b86a', runner: '#8f9a6a', slab: '#ebe5d6', rail: '#b9a58a', ceilA: '#fffae4', ceilB: '#f0f2d0', sky: '#f8f4dc', ground: '#aea47a', stall: '#d9b86a' },
  ],
  felt: ['#8f9a6a', '#d9b86a', '#b9a58a'],
  lantern: ['#fff0c8', '#ffe0a0'],
  cloth: ['#d9b86a', '#8f9a6a', '#e9e2d0'],
  flags: ['#d9b86a', '#8f9a6a', '#fff5e3'],
  street: { beam: '#8f9a6a', rivet: '#5a6040', ceiling: '#ece6d6', stringer: '#d9b86a', border: '#8f9a6a', brass: '#b8a060', cord: '#d9b86a', shade: '#8f9a6a', K: 3500, power: 14, glowSky: '#fff6dc', glowGround: '#a8a07a', glow: 0.17,
    field: ['#c8bca4', '#bfb296'], runner: ['#d9b86a', '#8f9a6a'], band: '#8f9a6a', baffles: true, bunting: true, cloth: false, festive: false, lanterns: false,
    floor: 'stone', runnerMat: 'rush', courtFloor: 'stone', surf: 'stone' },
  lamp: { K: 200, power: 1.05 },
};

// The Given-Back: the High decks the bakers turned down. Sack linen faded pale, before-dawn rails and handrails on
// both sides, crumb lettering, terrazzo with a carpet runner, a bench every twenty metres. 3,000 K, a little bright.
export const GIVENBACK = {
  fin: [
    { mat: 'plaster', tint: '#e8e3d8', dado: { h: 1.0, mat: 'wood', tint: '#2e3a4f' }, trim: '#2e3a4f', door: '#b9a58a', curtain: '#fff5e3' },
    { mat: 'paint', tint: '#e2ddd2', dado: { h: 1.1, mat: 'paint', tint: '#2e3a4f' }, trim: '#fff5e3', door: '#2e3a4f', curtain: '#d9b86a' },
    { mat: 'plaster', tint: '#ece8de', dado: { h: 0.95, mat: 'tile', tint: '#8f9a6a' }, trim: '#2e3a4f', door: '#8f9a6a', curtain: '#e6dfcf' },
    { mat: 'paint', tint: '#dcd6ca', dado: { h: 1.0, mat: 'carpet', tint: '#2e3a4f' }, trim: '#b9a58a', door: '#2e3a4f', curtain: '#fff5e3' },
    { mat: 'block', tint: '#e6e1d6', dado: { h: 1.05, mat: 'wood', tint: '#b9a58a' }, trim: '#2e3a4f', door: '#5e3b45', curtain: '#efe9dc' },
  ],
  shop: [
    { wall: '#f0ebe0', dado: '#2e3a4f', floor: ['carpet', '#8f9a6a'], frame: '#2e3a4f', plinth: '#2e3a4f', awning: ['#2e3a4f', '#fff5e3'], sign: ['#2e3a4f', '#fff5e3', '#d9b86a'] },
    { wall: '#e8e3d8', dado: '#b9a58a', floor: ['terrazzo', '#ddd6c8'], frame: '#b9a58a', plinth: '#2e3a4f', awning: ['#b9a58a', '#f0ebe0'], sign: ['#2e3a4f', '#fff5e3', '#b9a58a'] },
    { wall: '#ece7dc', dado: '#8f9a6a', floor: ['planks', '#c4b49a'], frame: '#2e3a4f', plinth: '#8f9a6a', awning: ['#8f9a6a', '#ece7dc'], sign: ['#8f9a6a', '#fff5e3', '#2e3a4f'] },
  ],
  court: [
    { field: '#e2dccf', band: '#2e3a4f', runner: '#b9a58a', slab: '#f0ebe0', rail: '#2e3a4f', ceilA: '#fffcf4', ceilB: '#fff2d8', sky: '#fff9ee', ground: '#cfc6ae', stall: '#2e3a4f' },
    { field: '#ddd6c8', band: '#b9a58a', runner: '#2e3a4f', slab: '#ece7dc', rail: '#2e3a4f', ceilA: '#fffbf0', ceilB: '#f6f2dc', sky: '#fcf8ec', ground: '#c8c0a8', stall: '#8f9a6a' },
  ],
  felt: ['#2e3a4f', '#b9a58a', '#8f9a6a', '#d9b86a'],
  lantern: ['#fff0d0', '#ffe4b8'],
  cloth: ['#2e3a4f', '#e8e3d8', '#d9b86a'],
  flags: ['#2e3a4f', '#fff5e3', '#d9b86a'],
  street: { beam: '#2e3a4f', rivet: '#1c1d22', ceiling: '#f0ece2', stringer: '#b9a58a', border: '#2e3a4f', brass: '#a8a08a', cord: '#fff5e3', shade: '#2e3a4f', K: 3000, power: 17, glowSky: '#fff2dc', glowGround: '#b0a48c', glow: 0.19,
    field: ['#ddd6c8', '#d4ccbc'], runner: ['#2e3a4f', '#5e3b45'], band: '#2e3a4f', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false,
    floor: 'terrazzo', runnerMat: 'carpet', courtFloor: 'terrazzo', surf: 'felt' },
  lamp: { K: -100, power: 1.1 },
};

// ---- how people dress (src/sim/people_rig.js; src/drums/README.md "People"): section 2, Dress
// Mended plain cloth in linen, oat and before-dawn, and a bread bag of weave with a lid flap (the satchel).
export const PEOPLE = {
  tops: ['#d6cfc0', '#8f9a6a', '#2e3a4f', '#efece4', '#b9a58a', '#c8c0ae', '#6f7a4e', '#3e4a5e', '#a89a80', '#7d5630', '#dcd5c4', '#5a6648', '#8a8272', '#e2dccd', '#4a5266'],
  linings: ['#d9b86a', '#e9b979', '#8f9a6a', '#2e3a4f', '#6f8fb3', '#5e3b45', '#efece4'],
  bottoms: ['#2e3a4f', '#5a5246', '#3e4a5e', '#6f6656', '#7d5630', '#4a4a3e', '#1c1d22', '#8a8272'],
  shoes: ['#7d5630', '#231a10', '#4a4038', '#8d949a', '#a08a6a', '#2e3a4f'],
  aprons: ['#efece4', '#d6cfc0', '#b9a58a', '#1c1d22'],
  bags: ['#c8bca0', '#b9a58a', '#a89878', '#d6cfc0'],
  hats: ['#7d5630', '#d6cfc0', '#2e3a4f', '#8f9a6a'],
  patches: ['#d9b86a', '#6f8fb3', '#5e3b45', '#8f9a6a', '#e9b979', '#2e3a4f'],
  hairDyed: ['#d9b86a', '#5e3b45', '#6f8fb3'],
  apron: 0.08, hat: 0.07, kerchief: 0.1, satchel: 0.38, shawl: 0.1, shawlElder: 0.36, sash: 0.08, patch: 0.4, plainBottom: 0.86, dyed: 0.05,
  garment: { short: 0.36, long: 0.26, skirt: 0.2, none: 0.18 },
  hairStyles: { short: 0.24, tied: 0.16, long: 0.12, bun: 0.12, cropped: 0.16, bald: 0.06, cap: 0.06, scarf: 0.08 },
};
export const PEOPLE_BY_REGION = {
  // flour white, sleeves rolled, a bread cloth over one shoulder, a crust-coloured cap
  // bakers keep a baker's clock: ten hours early for three in four of them (the engine's night, 23:12 to 06:24, falls
  // at 13:12 to 20:24 for them), so the arcade is busy from before the ovens at two and the courts thin by one in the
  // afternoon; the other quarter keep the drum's hours
  ovenside: { shift: 10, shiftShare: 0.75, tops: ['#efece4', '#efece4', '#e6e2d8', '#d6cfc0', '#7d5630', '#2e3a4f', '#b9a58a'], aprons: ['#efece4', '#e6e2d8', '#7d5630'], apron: 0.42,
    hats: ['#7d5630', '#efece4'], hat: 0.26, bottoms: ['#d6cfc0', '#5a5246', '#2e3a4f', '#7d5630'], satchel: 0.3,
    hairStyles: { short: 0.22, tied: 0.18, long: 0.04, bun: 0.12, cropped: 0.22, bald: 0.06, cap: 0.24, scarf: 0.06 } },
  // the drum's own linen, oat and before-dawn; children's crocks; road boots with other drums' mends
  settles: { patch: 0.45, satchel: 0.42 },
  // press black aprons, proof blue sleeves, ink on the second finger
  press: { tops: ['#6f8fb3', '#1c1d22', '#e6e2d8', '#5a7aa0', '#2e3a4f', '#d6cfc0'], linings: ['#6f8fb3', '#e9b979', '#efece4'], aprons: ['#1c1d22', '#2a2b32'], apron: 0.38,
    bottoms: ['#1c1d22', '#2e3a4f', '#3e4a5e'], satchel: 0.3, garment: { short: 0.4, long: 0.3, skirt: 0.15, none: 0.15 } },
  // rye dusk and before-dawn, the best-dressed people in Spelt, never seen before eight
  // the Late Clock lives an hour and a half behind the drum's clock: abed from about 00:40 to 07:50, up as its lamps
  // come up at 07:30, about until its lamps go down at midnight (most of it; some keep the drum's hours for work)
  late: { shift: -1.5, shiftShare: 0.85, tops: ['#5e3b45', '#2e3a4f', '#4a2e38', '#8a5a68', '#1c1d22', '#e9b979'], linings: ['#e9b979', '#d9b86a', '#5e3b45', '#6f8fb3'], bottoms: ['#2e3a4f', '#1c1d22', '#4a2e38'],
    sash: 0.3, dyed: 0.14, hairDyed: ['#5e3b45', '#8a5a68', '#d9b86a'], patch: 0.12, satchel: 0.2, garment: { short: 0.2, long: 0.45, skirt: 0.25, none: 0.1 } },
  // grain gold scarves, oat green, knee pads, a seed pouch on a cord
  seedrows: { tops: ['#8f9a6a', '#6f7a4e', '#d6cfc0', '#b9a58a', '#d9b86a', '#5a6648'], linings: ['#d9b86a', '#8f9a6a'], kerchief: 0.34, satchel: 0.45,
    bottoms: ['#5a5246', '#6f6656', '#4a4a3e', '#2e3a4f'], hairStyles: { short: 0.2, tied: 0.18, long: 0.1, bun: 0.12, cropped: 0.16, bald: 0.06, cap: 0.06, scarf: 0.12 } },
  // good old linen, shawls, canes, a pressed ear of grain in a buttonhole
  givenback: { tops: ['#e2dccd', '#d6cfc0', '#efece4', '#b9a58a', '#2e3a4f', '#8f9a6a'], shawl: 0.3, shawlElder: 0.68, patch: 0.3, satchel: 0.25 },
};
