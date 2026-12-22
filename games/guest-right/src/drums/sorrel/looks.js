// Sorrel's looks: the drum's base and each region's (src/world/look.js for the shape of a look).
// The herb's own colours on a plain ground: pale grey-green plaster, the leaf's hard green, the red of the vein, and a
// great deal of pewter, because every dish has a lid. No warm plaster, teal walls, brick or dark polished wood (that is
// Chervil), no cream-and-grey ramp or grey-blue leaf (that is Rue). Palette from content/drums/sorrel.md, section 2:
//   leaf plaster #d3d6bb · sorrel leaf #56702f · red vein #7b2236 · lid pewter #8a8f93 · felt moss #5e6650
//   night loaf #3f3127 · terrazzo stone #b4aa98 · slate board #33393d · lamp white #fbf5e8 · plain dawn #e8c99a
//   algae blue #2c5d8f · pear #b9ae55 · gin glass #cfe0dc · garden glow #f3e2a2 (emissive only)
// Hour colours go on rails, bands, banners and cloth, never on a wall: Wolf crimson #b23444 and slate #5c6672 in the
// Crew Rows, the others here and there in cloth and flags.
// Street floors (README, Regions, "Floors differ too"): floor, runnerMat, courtFloor, surf.

// The Arcades: leaf plaster, leaf doors, terrazzo and pewter rails; a spinward arcade at 2,900 K, the standard level.
export const ARCADES = {
  fin: [
    { mat: 'plaster', tint: '#d3d6bb', dado: { h: 1.0, mat: 'panel', tint: '#56702f' }, trim: '#8a8f93', door: '#56702f', curtain: '#fbf5e8' },
    { mat: 'paint', tint: '#d9dcc4', dado: { h: 0.9, mat: 'tile', tint: '#5e6650' }, trim: '#fbf5e8', door: '#56702f', curtain: '#e8c99a' },
    { mat: 'plaster', tint: '#cdd1b4', dado: { h: 1.1, mat: 'wood', tint: '#3f3127' }, trim: '#7b2236', door: '#4a6228', curtain: '#cfe0dc' },
    { mat: 'paint', tint: '#dfe1cc', dado: null, trim: '#56702f', door: '#7b2236', curtain: '#fbf5e8' },
    { mat: 'plaster', tint: '#d3d6bb', dado: { h: 1.0, mat: 'panel', tint: '#8a8f93' }, trim: '#3f3127', door: '#56702f', curtain: '#2c5d8f' },
  ],
  shop: [
    { wall: '#dfe1cc', dado: '#56702f', floor: ['terrazzo', '#b4aa98'], frame: '#3f3127', plinth: '#56702f', awning: ['#56702f', '#fbf5e8'], sign: ['#56702f', '#fbf5e8', '#7b2236'] },
    { wall: '#d3d6bb', dado: '#8a8f93', floor: ['terrazzo', '#bfb6a4'], frame: '#8a8f93', plinth: '#3f3127', awning: ['#fbf5e8', '#56702f'], sign: ['#33393d', '#fbf5e8', '#e8c99a'] },
    { wall: '#e4e5d3', dado: '#7b2236', floor: ['tile', '#c4bcaa'], frame: '#3f3127', plinth: '#7b2236', awning: ['#7b2236', '#e8c99a'], sign: ['#e8c99a', '#3f3127', '#7b2236'] },
    { wall: '#d9dcc4', dado: '#5e6650', floor: ['terrazzo', '#aea490'], frame: '#56702f', plinth: '#5e6650', awning: ['#5e6650', '#d3d6bb'], sign: ['#56702f', '#fbf5e8', '#8a8f93'] },
  ],
  court: [
    { field: '#b4aa98', band: '#56702f', runner: '#7b2236', slab: '#d3d6bb', rail: '#8a8f93', ceilA: '#fbf5e8', ceilB: '#eef0e0', sky: '#f6f6ec', ground: '#b9b09c', stall: '#56702f' },
    { field: '#bfb6a4', band: '#8a8f93', runner: '#56702f', slab: '#dfe1cc', rail: '#3f3127', ceilA: '#fbf5e8', ceilB: '#f3ead6', sky: '#f8f5ea', ground: '#b4aa98', stall: '#7b2236' },
  ],
  felt: ['#5e6650', '#56702f', '#8a8f93', '#3f3127'],
  lantern: ['#e8c99a', '#fbf5e8', '#f3e2a2'],
  cloth: ['#fbf5e8', '#cdbf9e', '#56702f', '#2c5d8f', '#5e6650', '#d3d6bb'],
  flags: ['#56702f', '#fbf5e8', '#7b2236', '#8a8f93'],
  street: { beam: '#3f3127', rivet: '#2a211a', ceiling: '#dfe1cc', stringer: '#b4aa98', border: '#56702f', brass: '#8a8f93', cord: '#cdbf9e', shade: '#8a8f93',
    K: 2900, power: 13, glowSky: '#f6f0dc', glowGround: '#b4aa98', field: ['#b4aa98', '#bfb6a4', '#aea490'], runner: ['#56702f', '#7b2236', '#5e6650'], band: '#8a8f93',
    floor: 'terrazzo', surf: 'stone', courtFloor: 'terrazzo', bunting: false, cloth: false, lanterns: false, festive: false },
  lamp: { K: 0, power: 1.0 },
};

// The Bone Decks: warmer, pear doors, planks with chalk on every floor, a little brighter round the schools, 3,200 K.
export const BONEDECKS = {
  fin: [
    { mat: 'plaster', tint: '#dcdcbf', dado: { h: 1.1, mat: 'wood', tint: '#b9ae55' }, trim: '#fbf5e8', door: '#b9ae55', curtain: '#e8c99a' },
    { mat: 'paint', tint: '#e2e0c6', dado: { h: 1.0, mat: 'tile', tint: '#56702f' }, trim: '#3f3127', door: '#a89c48', curtain: '#fbf5e8' },
    { mat: 'plaster', tint: '#d6d6b8', dado: { h: 1.2, mat: 'planks', tint: '#a8916c' }, trim: '#56702f', door: '#b9ae55', curtain: '#2c5d8f' },
    { mat: 'paint', tint: '#e6e2c8', dado: null, trim: '#b9ae55', door: '#56702f', curtain: '#b9ae55' },
    { mat: 'plaster', tint: '#dad8bc', dado: { h: 1.0, mat: 'panel', tint: '#7b2236' }, trim: '#fbf5e8', door: '#c4b860', curtain: '#cfe0dc' },
  ],
  shop: [
    { wall: '#e6e2c8', dado: '#b9ae55', floor: ['planks', '#b89e78'], frame: '#3f3127', plinth: '#b9ae55', awning: ['#b9ae55', '#fbf5e8'], sign: ['#b9ae55', '#3f3127', '#7b2236'] },
    { wall: '#dcdcbf', dado: '#56702f', floor: ['planks', '#c2a984'], frame: '#56702f', plinth: '#3f3127', awning: ['#56702f', '#b9ae55'], sign: ['#56702f', '#fbf5e8', '#b9ae55'] },
    { wall: '#ecead6', dado: '#2c5d8f', floor: ['tile', '#c8c0aa'], frame: '#3f3127', plinth: '#2c5d8f', awning: ['#fbf5e8', '#2c5d8f'], sign: ['#2c5d8f', '#fbf5e8', '#e8c99a'] },
  ],
  court: [
    { field: '#c2a984', band: '#b9ae55', runner: '#56702f', slab: '#e2e0c6', rail: '#3f3127', ceilA: '#fffaec', ceilB: '#f6ecd0', sky: '#fbf7ea', ground: '#bfa882', stall: '#b9ae55' },
    { field: '#b89e78', band: '#56702f', runner: '#b9ae55', slab: '#dcdcbf', rail: '#56702f', ceilA: '#fffaf0', ceilB: '#efe8d0', sky: '#faf6ea', ground: '#b49c76', stall: '#7b2236' },
  ],
  felt: ['#b9ae55', '#56702f', '#5e6650', '#e8c99a'],
  lantern: ['#f3e2a2', '#e8c99a', '#fbf5e8'],
  cloth: ['#b9ae55', '#56702f', '#fbf5e8', '#2c5d8f', '#e8c99a', '#7b2236'],
  flags: ['#b9ae55', '#56702f', '#fbf5e8', '#2c5d8f'],
  street: { beam: '#3f3127', rivet: '#2a211a', ceiling: '#ecead6', stringer: '#c2a984', border: '#56702f', brass: '#a09878', cord: '#e8c99a', shade: '#b9ae55',
    K: 3200, power: 14.5, glowSky: '#fbf3dc', glowGround: '#c2a984', field: ['#c2a984', '#b89e78', '#cbb28c'], runner: ['#b9ae55', '#56702f', '#2c5d8f'], band: '#b9ae55',
    floor: 'planks', surf: 'wood', courtFloor: 'planks', bunting: true, cloth: true, lanterns: false, festive: false },
  lamp: { K: 200, power: 1.1 },
};

// The Doorsteps: leaf plaster gone grey, speckle floors, ringing stairwells; every drum's colours on lent curtains and
// luggage straps; 3,500 K, bright, and on all night near the platforms.
export const DOORSTEPS = {
  fin: [
    { mat: 'plaster', tint: '#c4c6b2', dado: { h: 1.0, mat: 'tile', tint: '#33393d' }, trim: '#8a8f93', door: '#56702f', curtain: '#c9552e' },
    { mat: 'paint', tint: '#cbccba', dado: { h: 1.1, mat: 'panel', tint: '#8a8f93' }, trim: '#fbf5e8', door: '#2f6f8f', curtain: '#e0a040' },
    { mat: 'plaster', tint: '#bfc1ad', dado: null, trim: '#33393d', door: '#7b2236', curtain: '#6c9a4c' },
    { mat: 'paint', tint: '#d0d1c0', dado: { h: 0.9, mat: 'wood', tint: '#5a4a3a' }, trim: '#7b2236', door: '#b5653a', curtain: '#4f86ad' },
    { mat: 'plaster', tint: '#c8c9b6', dado: { h: 1.0, mat: 'tile', tint: '#5e6650' }, trim: '#fbf5e8', door: '#33393d', curtain: '#d4878a' },
    { mat: 'block', tint: '#c2c4b0', dado: { h: 1.2, mat: 'tile', tint: '#56702f' }, trim: '#8a8f93', door: '#56702f', curtain: '#f0d070' },
  ],
  shop: [
    { wall: '#cbccba', dado: '#33393d', floor: ['tile', '#7c8076'], frame: '#33393d', plinth: '#8a8f93', awning: ['#2f6f8f', '#fbf5e8'], sign: ['#33393d', '#fbf5e8', '#e0a040'] },
    { wall: '#d0d1c0', dado: '#7b2236', floor: ['tile', '#6e6a62'], frame: '#56702f', plinth: '#33393d', awning: ['#c9552e', '#e8c99a'], sign: ['#7b2236', '#fbf5e8', '#cfe0dc'] },
    { wall: '#c4c6b2', dado: '#56702f', floor: ['tile', '#a8a898'], frame: '#33393d', plinth: '#56702f', awning: ['#e0a040', '#33393d'], sign: ['#56702f', '#fbf5e8', '#c9552e'] },
    { wall: '#d6d6c6', dado: '#2c5d8f', floor: ['tile', '#5e6650'], frame: '#8a8f93', plinth: '#2c5d8f', awning: ['#6c9a4c', '#fbf5e8'], sign: ['#2c5d8f', '#e8c99a', '#fbf5e8'] },
  ],
  court: [
    { field: '#8a8c80', band: '#33393d', runner: '#c9552e', slab: '#c8c9b6', rail: '#33393d', ceilA: '#f6f8f8', ceilB: '#e6ecee', sky: '#f2f4f2', ground: '#8e9084', stall: '#2f6f8f' },
    { field: '#7c8076', band: '#7b2236', runner: '#e0a040', slab: '#d0d1c0', rail: '#56702f', ceilA: '#f8f8f2', ceilB: '#eef0e6', sky: '#f4f4ee', ground: '#80847a', stall: '#c9552e' },
  ],
  felt: ['#33393d', '#8a8f93', '#2f6f8f', '#c9552e', '#56702f'],
  lantern: ['#fbf5e8', '#e0a040', '#4f86ad', '#c9552e'],
  cloth: ['#c9552e', '#2f6f8f', '#e0a040', '#6c9a4c', '#d4878a', '#4f86ad', '#f0d070', '#56702f'],
  flags: ['#c9552e', '#2f6f8f', '#e0a040', '#6c9a4c', '#4f86ad', '#fbf5e8'],
  street: { beam: '#33393d', rivet: '#1e2224', ceiling: '#d6d6c6', stringer: '#8a8f93', border: '#33393d', brass: '#9a9fa2', cord: '#e8c99a', shade: '#33393d',
    K: 3500, power: 16, glowSky: '#eef2f2', glowGround: '#8a8c80', field: ['#7c8076', '#8a8c80', '#6e6a62'], runner: ['#c9552e', '#2f6f8f', '#e0a040', '#6c9a4c'], band: '#33393d',
    floor: 'tile', surf: 'tile', courtFloor: 'terrazzo', bunting: true, cloth: false, lanterns: true, festive: false },
  lamp: { K: 500, power: 1.1 },
};

// The Crew Rows: block walls and deckplate, Wolf's crimson and slate on every rail, doors in sixes; 4,000 K, the
// whitest light in the drum, like the still side.
export const CREWROWS = {
  fin: [
    { mat: 'block', tint: '#c9cbbf', dado: { h: 1.1, mat: 'panel', tint: '#5c6672' }, trim: '#b23444', door: '#5c6672', curtain: '#fbf5e8' },
    { mat: 'block', tint: '#bfc2b8', dado: { h: 1.0, mat: 'deckplate', tint: '#8a8f93' }, trim: '#33393d', door: '#b23444', curtain: '#5c6672' },
    { mat: 'concrete', tint: '#c4c6bc', dado: null, trim: '#b23444', door: '#33393d', curtain: '#cdbf9e' },
    { mat: 'block', tint: '#d0d2c6', dado: { h: 1.2, mat: 'tile', tint: '#5c6672' }, trim: '#fbf5e8', door: '#8e2a37', curtain: '#b23444' },
    { mat: 'paint', tint: '#c2c6be', dado: { h: 1.0, mat: 'panel', tint: '#33393d' }, trim: '#b23444', door: '#5c6672', curtain: '#d3d6bb' },
  ],
  shop: [
    { wall: '#d0d2c6', dado: '#5c6672', floor: ['deckplate', '#8a8f93'], frame: '#33393d', plinth: '#b23444', awning: ['#b23444', '#5c6672'], sign: ['#33393d', '#fbf5e8', '#b23444'] },
    { wall: '#c4c6bc', dado: '#b23444', floor: ['concrete', '#a4a69c'], frame: '#5c6672', plinth: '#33393d', awning: ['#5c6672', '#fbf5e8'], sign: ['#b23444', '#fbf5e8', '#5c6672'] },
    { wall: '#c9cbbf', dado: '#33393d', floor: ['deckplate', '#7a7f84'], frame: '#33393d', plinth: '#5c6672', awning: ['#33393d', '#b23444'], sign: ['#5c6672', '#fbf5e8', '#b23444'] },
  ],
  court: [
    { field: '#9a9e98', band: '#b23444', runner: '#5c6672', slab: '#c9cbbf', rail: '#b23444', ceilA: '#f4f8fc', ceilB: '#e4eaf2', sky: '#eef2f6', ground: '#969a94', stall: '#b23444' },
    { field: '#8e9290', band: '#5c6672', runner: '#b23444', slab: '#d0d2c6', rail: '#33393d', ceilA: '#f2f6fa', ceilB: '#e8ecf0', sky: '#eef0f2', ground: '#8a8e8c', stall: '#5c6672' },
  ],
  felt: ['#5c6672', '#b23444', '#33393d', '#8a8f93'],
  lantern: ['#fbf5e8', '#b23444'],
  cloth: ['#b23444', '#5c6672', '#fbf5e8'],
  flags: ['#b23444', '#5c6672', '#b23444', '#fbf5e8'],
  street: { beam: '#33393d', rivet: '#1e2224', ceiling: '#d6d8d0', stringer: '#8a8f93', border: '#b23444', brass: '#a2a8ac', cord: '#5c6672', shade: '#5c6672',
    K: 4000, power: 15, glowSky: '#eef4fa', glowGround: '#8e9290', field: ['#8a8f93', '#7a7f84', '#969a94'], runner: ['#b23444', '#5c6672'], band: '#b23444',
    floor: 'deckplate', runnerMat: 'stripe', surf: 'metal', courtFloor: 'concrete', bunting: true, cloth: false, lanterns: false, festive: false },
  lamp: { K: 900, power: 1.05 },
};

// The Benches: bare leaf plaster, rush in the doorways, bench lamps in every window, 3,800 K, and wet cloth drying over
// your head in algae blue, moss and the season's colours.
export const BENCHES = {
  fin: [
    { mat: 'plaster', tint: '#d0d3b6', dado: { h: 1.0, mat: 'rush', tint: '#b8a878' }, trim: '#56702f', door: '#2c5d8f', curtain: '#fbf5e8' },
    { mat: 'plaster', tint: '#c8cbae', dado: null, trim: '#3f3127', door: '#56702f', curtain: '#2c5d8f' },
    { mat: 'paint', tint: '#d6d8c0', dado: { h: 1.1, mat: 'wood', tint: '#6a5644' }, trim: '#2c5d8f', door: '#3f3127', curtain: '#5e6650' },
    { mat: 'plaster', tint: '#cdd0b2', dado: { h: 0.9, mat: 'panel', tint: '#8a8f93' }, trim: '#fbf5e8', door: '#2c5d8f', curtain: '#b9ae55' },
    { mat: 'plaster', tint: '#d3d6bb', dado: { h: 1.0, mat: 'tile', tint: '#2c5d8f' }, trim: '#3f3127', door: '#5e6650', curtain: '#cfe0dc' },
  ],
  shop: [
    { wall: '#d6d8c0', dado: '#2c5d8f', floor: ['rush', '#b8a878'], frame: '#3f3127', plinth: '#2c5d8f', awning: ['#2c5d8f', '#fbf5e8'], sign: ['#2c5d8f', '#fbf5e8', '#e8c99a'] },
    { wall: '#d0d3b6', dado: '#3f3127', floor: ['planks', '#a89068'], frame: '#56702f', plinth: '#3f3127', awning: ['#56702f', '#d3d6bb'], sign: ['#3f3127', '#e8c99a', '#56702f'] },
    { wall: '#dcdec8', dado: '#5e6650', floor: ['rush', '#a8986a'], frame: '#8a8f93', plinth: '#5e6650', awning: ['#5e6650', '#2c5d8f'], sign: ['#56702f', '#fbf5e8', '#2c5d8f'] },
  ],
  court: [
    { field: '#b0a27a', band: '#2c5d8f', runner: '#56702f', slab: '#d6d8c0', rail: '#3f3127', ceilA: '#f6f8f8', ceilB: '#e6eef2', sky: '#f2f6f4', ground: '#aa9c74', stall: '#2c5d8f' },
    { field: '#a8986a', band: '#3f3127', runner: '#2c5d8f', slab: '#d0d3b6', rail: '#56702f', ceilA: '#f8f8f2', ceilB: '#ecefe6', sky: '#f4f4ec', ground: '#a29264', stall: '#56702f' },
  ],
  felt: ['#2c5d8f', '#5e6650', '#3f3127', '#b9ae55'],
  lantern: ['#fbf5e8', '#cfe0dc'],
  cloth: ['#2c5d8f', '#2c5d8f', '#5e6650', '#2c5d8f', '#b9ae55', '#7b2236', '#56702f', '#3a6fa0'],
  flags: ['#2c5d8f', '#5e6650', '#fbf5e8'],
  street: { beam: '#3f3127', rivet: '#2a211a', ceiling: '#dcdec8', stringer: '#b0a27a', border: '#2c5d8f', brass: '#8a8f93', cord: '#b8a878', shade: '#3f3127',
    K: 3800, power: 14, glowSky: '#eef4f4', glowGround: '#b0a27a', field: ['#b8a878', '#a8986a', '#b0a27a'], runner: ['#2c5d8f', '#5e6650', '#3f3127'], band: '#2c5d8f',
    floor: 'rush', runnerMat: 'weave', surf: 'wood', courtFloor: 'planks', bunting: false, cloth: true, lanterns: false, festive: false },
  lamp: { K: 800, power: 1.15 },
};

// The Hazels: felt moss and night loaf, slate underfoot, felt in the arcades so nothing rings; 2,700 K at about half the
// standard level.
export const HAZELS = {
  fin: [
    { mat: 'felt', tint: '#5e6650', dado: { h: 1.0, mat: 'wood', tint: '#3f3127' }, trim: '#3f3127', door: '#3f3127', curtain: '#e8c99a' },
    { mat: 'plaster', tint: '#8a8e76', dado: { h: 1.1, mat: 'felt', tint: '#3f3127' }, trim: '#5e6650', door: '#4a3a2e', curtain: '#5e6650' },
    { mat: 'paint', tint: '#747a64', dado: null, trim: '#3f3127', door: '#56702f', curtain: '#d3d6bb' },
    { mat: 'wood', tint: '#5a4838', dado: { h: 0.9, mat: 'felt', tint: '#5e6650' }, trim: '#8a8f93', door: '#3f3127', curtain: '#e8c99a' },
    { mat: 'plaster', tint: '#80846c', dado: { h: 1.0, mat: 'slate', tint: '#33393d' }, trim: '#3f3127', door: '#5e6650', curtain: '#7b2236' },
  ],
  shop: [
    { wall: '#80846c', dado: '#3f3127', floor: ['slate', '#4a4f50'], frame: '#3f3127', plinth: '#3f3127', awning: ['#5e6650', '#3f3127'], sign: ['#3f3127', '#e8c99a', '#5e6650'] },
    { wall: '#747a64', dado: '#5e6650', floor: ['carpet', '#4e5442'], frame: '#3f3127', plinth: '#5e6650', awning: ['#3f3127', '#8a8e76'], sign: ['#5e6650', '#e8c99a', '#3f3127'] },
    { wall: '#8a8e76', dado: '#33393d', floor: ['slate', '#3e4446'], frame: '#5a4838', plinth: '#33393d', awning: ['#5e6650', '#e8c99a'], sign: ['#33393d', '#e8c99a', '#7b2236'] },
  ],
  court: [
    { field: '#5a5a48', band: '#3f3127', runner: '#5e6650', slab: '#747a64', rail: '#3f3127', ceilA: '#c8c6b0', ceilB: '#a8a890', sky: '#a6a894', ground: '#5a5a48', stall: '#3f3127' },
    { field: '#4e5040', band: '#5e6650', runner: '#3f3127', slab: '#6a705a', rail: '#2e241c', ceilA: '#bcbca6', ceilB: '#a0a28a', sky: '#9ea08c', ground: '#505242', stall: '#5e6650' },
  ],
  felt: ['#5e6650', '#3f3127', '#4a4f40', '#2e241c'],
  lantern: ['#e8c99a', '#d8b07a'],
  cloth: ['#5e6650', '#3f3127'],
  flags: ['#5e6650', '#3f3127'],
  street: { beam: '#2e241c', rivet: '#1e1812', ceiling: '#6a705a', stringer: '#3f3127', border: '#3f3127', brass: '#6e6a5a', cord: '#5e6650', shade: '#3f3127',
    K: 2700, power: 7.5, range: 6, glowSky: '#a89c80', glowGround: '#4a4a3a', glow: 0.09, field: ['#4a4f50', '#3e4446', '#52575a'], runner: ['#5e6650', '#3f3127'], band: '#3f3127',
    floor: 'slate', runnerMat: 'felt', surf: 'felt', courtFloor: 'slate', bunting: false, cloth: false, lanterns: false, festive: false },
  lamp: { K: -300, power: 0.7 },
};

// The Ups: lamp white and pewter, carpet runners, handrails both sides, a bench every thirty metres, floors lit brighter
// than the walls for old eyes; 3,000 K, standard; garden glow under some doors.
export const UPS = {
  fin: [
    { mat: 'paint', tint: '#fbf5e8', dado: { h: 1.0, mat: 'panel', tint: '#8a8f93' }, trim: '#8a8f93', door: '#8a8f93', curtain: '#f3e2a2' },
    { mat: 'plaster', tint: '#f2eedf', dado: { h: 0.9, mat: 'wood', tint: '#3f3127' }, trim: '#56702f', door: '#56702f', curtain: '#f3e2a2' },
    { mat: 'paint', tint: '#f6f1e4', dado: null, trim: '#8a8f93', door: '#3f3127', curtain: '#fbf5e8' },
    { mat: 'plaster', tint: '#eee9da', dado: { h: 1.1, mat: 'tile', tint: '#8a8f93' }, trim: '#3f3127', door: '#7b2236', curtain: '#f3e2a2' },
    { mat: 'paint', tint: '#fbf5e8', dado: { h: 1.0, mat: 'cane', tint: '#c8b48a' }, trim: '#8a8f93', door: '#5e6650', curtain: '#2c5d8f' },
  ],
  shop: [
    { wall: '#f6f1e4', dado: '#8a8f93', floor: ['carpet', '#7a6a5a'], frame: '#8a8f93', plinth: '#8a8f93', awning: ['#fbf5e8', '#8a8f93'], sign: ['#8a8f93', '#fbf5e8', '#56702f'] },
    { wall: '#fbf5e8', dado: '#3f3127', floor: ['planks', '#b8a07c'], frame: '#3f3127', plinth: '#56702f', awning: ['#56702f', '#fbf5e8'], sign: ['#3f3127', '#fbf5e8', '#f3e2a2'] },
    { wall: '#eee9da', dado: '#56702f', floor: ['carpet', '#5e6650'], frame: '#8a8f93', plinth: '#3f3127', awning: ['#8a8f93', '#e8c99a'], sign: ['#56702f', '#fbf5e8', '#8a8f93'] },
  ],
  court: [
    { field: '#d6cdb8', band: '#8a8f93', runner: '#56702f', slab: '#f6f1e4', rail: '#8a8f93', ceilA: '#fffcf2', ceilB: '#fbf0d8', sky: '#fffaee', ground: '#d0c6b0', stall: '#8a8f93' },
    { field: '#ccc2aa', band: '#56702f', runner: '#8a8f93', slab: '#fbf5e8', rail: '#3f3127', ceilA: '#fffaf0', ceilB: '#f6eedc', sky: '#fcf8ee', ground: '#c8bea6', stall: '#56702f' },
  ],
  felt: ['#8a8f93', '#e8c99a', '#5e6650', '#fbf5e8'],
  lantern: ['#f3e2a2', '#fbf5e8'],
  cloth: ['#fbf5e8', '#8a8f93', '#f3e2a2', '#2c5d8f'],
  flags: ['#8a8f93', '#fbf5e8', '#56702f'],
  street: { beam: '#8a8f93', rivet: '#6a6f73', ceiling: '#fbf5e8', stringer: '#d6cdb8', border: '#8a8f93', brass: '#a8adb0', cord: '#f3e2a2', shade: '#8a8f93',
    K: 3000, power: 13, glowSky: '#fff8ea', glowGround: '#e8dcc0', field: ['#7a6a5a', '#6a5e50', '#5e6650'], runner: ['#56702f', '#8a8f93', '#7b2236'], band: '#8a8f93',
    floor: 'carpet', runnerMat: 'carpet', surf: 'carpet', courtFloor: 'terrazzo', bunting: false, cloth: false, lanterns: false, festive: false },
  lamp: { K: 100, power: 1.0 },
};

// The drum's own look (anything built by hand that does not set a region's): the Arcades' tables.
export const BASE_LOOK = ARCADES;

// The twelve Hours (content/drums/sorrel.md, section 2, "The Hours on top"; Round the Clock's hexes), spinward from
// Hare, whose anti edge is the bronze plate at Station Ring One. Round 0, the home meridian, is the middle of Heron, so
// Hare begins 45 degrees anti of it.
export const HOUR_NAMES = ['Hare', 'Heron', 'Owl', 'Bee', 'Fox', 'Otter', 'Stag', 'Swift', 'Badger', 'Moth', 'Wolf', 'Lark'];
export const HOUR_PAIRS = [
  ['#b0834f', '#f1e3c2'], ['#4f86ad', '#f2f5f4'], ['#7c5596', '#e2c98f'], ['#d2a21e', '#1c1a17'], ['#b9552c', '#f6efe6'], ['#1f8a8e', '#f0f6f3'],
  ['#748328', '#c08f4f'], ['#4a47a6', '#cdd2dc'], ['#45423f', '#ecebe3'], ['#b56f98', '#aaa6ae'], ['#b23444', '#5c6672'], ['#3d9455', '#6f4b2d'],
];
export const HOURS = { count: 12, startDeg: -45, names: HOUR_NAMES };

// A block's Hour on top of its region's look (PROFILE.blockLook): the first colour of the Hour's pair on the mosaic
// bands across the street floor at every bay, and nothing else. The design's rule is "never paint a wall in an Hour
// colour: rails, bands, banners and cloth only"; doors, runners, fronts and shops stay the region's, so a region still
// reads as itself. Not the court rail: the court palettes are among the paint's dyes, so an Hour colour there would be
// spread over the shared lots' frames and awnings. One object per Hour, made once: the engine caches merged looks by
// identity.
const HOUR_LOOKS = HOUR_PAIRS.map(([a]) => ({ street: { band: a } }));
export function hourLook(info) {
  const h = info && info.hour;
  return h >= 1 && h <= 12 ? HOUR_LOOKS[h - 1] : null;
}
