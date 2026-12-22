// Sloe's looks: the drum's base colours and each region's, from the design's palette (content/drums/sloe.md, section 2).
// Birch #dcdccf, lichen #8a9a84, yew #2f3d36, slate #2e3438, chalk #eceae0, red chalk #b0463a (lettering only), sloe bloom
// #4a4f6b, sloe black #1f2230, bark #5f5044, grit #c9c4b4, moss #55624c, night #14191a, brass #b8913a, vermilion #cf452c.
// Data only: shapes as in src/world/look.js.

// the drum's own base: the wood-and-table quarters' plain birch and bark, for anything built by hand
// Floors by region (section 2, Materials): felt where it is quiet, bark planks for the families, tile and stripes where
// they dance, concrete and deckplate in the mills, grit terrazzo for courts, rush mats and slate in the High and the night.
export const BASE_LOOK = {
  fin: [
    { mat: 'plaster', tint: '#dcdccf', dado: { h: 1.0, mat: 'wood', tint: '#5f5044' }, trim: '#2f3d36', door: '#4a4f6b', curtain: '#cfc6b0' },
    { mat: 'paint', tint: '#8a9a84', dado: { h: 1.1, mat: 'slate', tint: '#2e3438' }, trim: '#dcdccf', door: '#2f3d36', curtain: '#eceae0' },
  ],
  felt: ['#2f3d36', '#4a4f6b', '#8a9a84', '#55624c'],
  street: { beam: '#2f3d36', rivet: '#1f2230', ceiling: '#cfcfc2', stringer: '#8a9a84', border: '#2e3438', brass: '#7a7a6a', cord: '#dcdccf', shade: '#2f3d36', K: 3100, power: 11, glowSky: '#e6e4d2', glowGround: '#8a8270', glow: 0.15 },
  lamp: { K: 0, power: 0.9 },
};

// Hushed quarters: signed in full. Birch, lichen, yew, slate and chalk; felt at every arcade bay; 3,000 K at about 40 lux.
export const HUSHED = {
  fin: [
    { mat: 'plaster', tint: '#dcdccf', dado: { h: 1.1, mat: 'slate', tint: '#2e3438' }, trim: '#2f3d36', door: '#2f3d36', curtain: '#8a9a84' },
    { mat: 'paint', tint: '#8a9a84', dado: { h: 1.0, mat: 'felt', tint: '#2f3d36' }, trim: '#dcdccf', door: '#2f3d36', curtain: '#cfd2c4' },
    { mat: 'plaster', tint: '#c9cbbd', dado: { h: 1.2, mat: 'wood', tint: '#2f3d36' }, trim: '#eceae0', door: '#3a4640', curtain: '#9aa894' },
    { mat: 'paint', tint: '#e4e2d6', dado: { h: 0.9, mat: 'slate', tint: '#2e3438' }, trim: '#55624c', door: '#2e3438', curtain: '#b8c0ae' },
    { mat: 'plaster', tint: '#a9b4a2', dado: { h: 1.05, mat: 'felt', tint: '#3a4a40' }, trim: '#e6e4d8', door: '#2f3d36', curtain: '#dcdccf' },
  ],
  shop: [
    { wall: '#dcdccf', dado: '#2e3438', floor: ['planks', '#8a7a68'], frame: '#2f3d36', plinth: '#2e3438', awning: ['#8a9a84', '#dcdccf'], sign: ['#2e3438', '#eceae0', '#8a9a84'] },
    { wall: '#cfd3c4', dado: '#2f3d36', floor: ['rush', '#b0a68c'], frame: '#2e3438', plinth: '#2f3d36', awning: ['#2f3d36', '#c9cbbd'], sign: ['#2e3438', '#eceae0', '#b0463a'] },
    { wall: '#e4e2d6', dado: '#55624c', floor: ['terrazzo', '#c9c4b4'], frame: '#2f3d36', plinth: '#3a4640', awning: ['#55624c', '#e4e2d6'], sign: ['#2e3438', '#eceae0', '#cfd2c4'] },
  ],
  court: [
    { field: '#c9c4b4', band: '#2f3d36', runner: '#5f5044', slab: '#dcdccf', rail: '#2f3d36', ceilA: '#cdd6c6', ceilB: '#aab8a6', sky: '#8e9b8a', ground: '#5a6454', stall: '#2f3d36' },
    { field: '#bdb8a6', band: '#2e3438', runner: '#55624c', slab: '#dcdccf', rail: '#1f2230', ceilA: '#d2d8c8', ceilB: '#b4c0b0', sky: '#94a092', ground: '#5e6658', stall: '#55624c' },
  ],
  felt: ['#2f3d36', '#8a9a84', '#55624c', '#3a4640'],
  lantern: ['#f6e4c4', '#e8dcc0'],
  cloth: ['#8a9a84', '#2f3d36'],
  flags: ['#8a9a84', '#dcdccf', '#2f3d36'],
  street: { floor: 'felt', runnerMat: 'rush', courtFloor: 'terrazzo', surf: 'felt', beam: '#2f3d36', rivet: '#1f2230', ceiling: '#c4c7b8', stringer: '#8a9a84', border: '#2e3438', brass: '#6b7466', cord: '#cfd2c4', shade: '#2f3d36', K: 3000, power: 7, glowSky: '#d4dac8', glowGround: '#6e7664', glow: 0.11,
    field: ['#7c8676', '#717b6b'], runner: ['#55624c', '#2f3d36'], band: '#2e3438', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: -150, power: 0.72 },
};

// Wood-and-table quarters: signed for the wood only. Birch walls under sloe-bloom awnings, bark-brown planks, 3,200 K, ~70 lux.
export const WOODTABLE = {
  fin: [
    { mat: 'plaster', tint: '#dcdccf', dado: { h: 1.0, mat: 'wood', tint: '#5f5044' }, trim: '#4a4f6b', door: '#4a4f6b', curtain: '#cfc6b0' },
    { mat: 'paint', tint: '#cfc6b0', dado: { h: 1.1, mat: 'slate', tint: '#2e3438' }, trim: '#dcdccf', door: '#5f5044', curtain: '#8a9a84' },
    { mat: 'plaster', tint: '#e6e2d2', dado: { h: 0.95, mat: 'tile', tint: '#4a4f6b' }, trim: '#5f5044', door: '#2f3d36', curtain: '#b8c0ae' },
    { mat: 'paint', tint: '#8a9a84', dado: { h: 1.0, mat: 'wood', tint: '#5f5044' }, trim: '#eceae0', door: '#4a4f6b', curtain: '#eceae0' },
    { mat: 'block', tint: '#d4cfbf', dado: { h: 1.0, mat: 'pattern', tint: '#4a4f6b' }, trim: '#2f3d36', door: '#5f5044', curtain: '#cfc6b0' },
  ],
  shop: [
    { wall: '#e6e2d2', dado: '#5f5044', floor: ['planks', '#8a6e54'], frame: '#4a4f6b', plinth: '#5f5044', awning: ['#4a4f6b', '#dcdccf'], sign: ['#2e3438', '#eceae0', '#c9a66b'] },
    { wall: '#dcdccf', dado: '#4a4f6b', floor: ['planks', '#7a6048'], frame: '#2f3d36', plinth: '#4a4f6b', awning: ['#4a4f6b', '#cfc6b0'], sign: ['#4a4f6b', '#eceae0', '#dcdccf'] },
    { wall: '#d8d4c2', dado: '#55624c', floor: ['tile', '#b8ae98'], frame: '#5f5044', plinth: '#55624c', awning: ['#55624c', '#e6e2d2'], sign: ['#2e3438', '#eceae0', '#b0463a'] },
  ],
  court: [
    { field: '#c9c4b4', band: '#4a4f6b', runner: '#5f5044', slab: '#e6e2d2', rail: '#2f3d36', ceilA: '#fff2dc', ceilB: '#e6ecd6', sky: '#e2dec8', ground: '#a49c84', stall: '#4a4f6b' },
    { field: '#cfc6b0', band: '#55624c', runner: '#4a4f6b', slab: '#eceae0', rail: '#5f5044', ceilA: '#fbf4e0', ceilB: '#dfe6cc', sky: '#dcd8c2', ground: '#9e9880', stall: '#55624c' },
  ],
  felt: ['#4a4f6b', '#8a9a84', '#5f5044', '#55624c'],
  lantern: ['#ffd9a8', '#f2e2b8'],
  cloth: ['#4a4f6b', '#cfc6b0', '#8a9a84', '#dcdccf'],
  flags: ['#4a4f6b', '#dcdccf', '#55624c', '#cfc6b0'],
  street: { floor: 'planks', runnerMat: 'carpet', courtFloor: 'terrazzo', surf: 'wood', beam: '#4a4f6b', rivet: '#1f2230', ceiling: '#d4d0c0', stringer: '#8a8270', border: '#5f5044', brass: '#9a8a6a', cord: '#dcdccf', shade: '#4a4f6b', K: 3200, power: 12, glowSky: '#ffe6c4', glowGround: '#a08a6c', glow: 0.16,
    field: ['#7a6048', '#6e5644'], runner: ['#4a4f6b', '#55624c'], band: '#5f5044', baffles: true, bunting: false, cloth: true, festive: false, lanterns: false },
  lamp: { K: 0, power: 0.9 },
};

// Unsigned quarters: never signed. Whitewashed birch, vermilion banners, brass, 2,700 K at ~120 lux, strings of bulbs.
export const UNSIGNED = {
  fin: [
    { mat: 'plaster', tint: '#f0eee4', dado: { h: 1.1, mat: 'tile', tint: '#cf452c' }, trim: '#b8913a', door: '#cf452c', curtain: '#e8c25a' },
    { mat: 'paint', tint: '#e8e4d8', dado: { h: 1.0, mat: 'pattern', tint: '#2e3438' }, trim: '#cf452c', door: '#2f3d36', curtain: '#cf452c' },
    { mat: 'plaster', tint: '#cf452c', dado: { h: 1.0, mat: 'wood', tint: '#3a2a20' }, trim: '#f0eee4', door: '#b8913a', curtain: '#f0d070' },
    { mat: 'block', tint: '#f2efe6', dado: { h: 1.2, mat: 'mosaic', tint: '#b8913a' }, trim: '#1f2230', door: '#4a4f6b', curtain: '#e0607a' },
    { mat: 'paint', tint: '#4a4f6b', dado: { h: 0.95, mat: 'tile', tint: '#e8e4d8' }, trim: '#c9a23e', door: '#cf452c', curtain: '#f0d070' },
  ],
  shop: [
    { wall: '#f0eee4', dado: '#cf452c', floor: ['tile', '#c9b89a'], frame: '#1f2230', plinth: '#cf452c', awning: ['#cf452c', '#f0eee4'], sign: ['#1f2230', '#f3e6c8', '#c9a23e'] },
    { wall: '#ece6d6', dado: '#b8913a', floor: ['planks', '#8a6040'], frame: '#3a2a20', plinth: '#b8913a', awning: ['#c9a23e', '#cf452c'], sign: ['#cf452c', '#f6eedc', '#1f2230'] },
    { wall: '#e8e4d8', dado: '#2e3438', floor: ['terrazzo', '#d8c8a8'], frame: '#cf452c', plinth: '#2e3438', awning: ['#4a4f6b', '#c9a23e'], sign: ['#2e3438', '#f3e6c8', '#cf452c'] },
  ],
  court: [
    { field: '#d8ccb0', band: '#cf452c', runner: '#b8913a', slab: '#f0eee4', rail: '#1f2230', ceilA: '#fff4e2', ceilB: '#ffd8b8', sky: '#fff2de', ground: '#d8c09c', stall: '#cf452c' },
    { field: '#e0d6c0', band: '#b8913a', runner: '#cf452c', slab: '#f6f2e8', rail: '#3a2a20', ceilA: '#fff2dc', ceilB: '#ffe0a0', sky: '#ffeed6', ground: '#d4bc98', stall: '#c9a23e' },
  ],
  felt: ['#cf452c', '#c9a23e', '#4a4f6b', '#e8e4d8'],
  lantern: ['#ffb050', '#ffd070', '#ff8a40', '#f6e2b0'],
  cloth: ['#cf452c', '#c9a23e', '#4a4f6b'],
  flags: ['#cf452c', '#c9a23e', '#f0eee4', '#4a4f6b'],
  street: { floor: 'tile', runnerMat: 'stripe', courtFloor: 'block', surf: 'tile', beam: '#1f2230', rivet: '#b8913a', ceiling: '#e6e0d0', stringer: '#b8913a', border: '#cf452c', brass: '#c9a23e', cord: '#f0d070', shade: '#cf452c', K: 2700, power: 19, glowSky: '#ffd4a4', glowGround: '#c08a5a', glow: 0.22,
    field: ['#c9b89a', '#bfae90'], runner: ['#cf452c', '#b8913a'], band: '#1f2230', baffles: true, bunting: true, cloth: false, festive: true, lanterns: true },
  lamp: { K: -300, power: 1.1 },
};

// Mill quarters: signed for the wood only. Concrete and deckplate, cool lamps at 4,000 K, ~150 lux at the mill doors.
export const MILL = {
  fin: [
    { mat: 'concrete', tint: '#a8aaa4', dado: { h: 1.2, mat: 'deckplate', tint: '#4a4e52' }, trim: '#4a4f6b', door: '#2e3438', curtain: '#55624c' },
    { mat: 'block', tint: '#b8bab2', dado: { h: 1.0, mat: 'panel', tint: '#55624c' }, trim: '#dcdccf', door: '#4a4f6b', curtain: '#c9c4b4' },
    { mat: 'panel', tint: '#8e928c', dado: { h: 1.1, mat: 'concrete', tint: '#5a5e5a' }, trim: '#eceae0', door: '#55624c', curtain: '#dcdccf' },
    { mat: 'concrete', tint: '#c4c4bc', dado: { h: 0.9, mat: 'brushed', tint: '#6a6e70' }, trim: '#2e3438', door: '#1f2230', curtain: '#4a4f6b' },
    { mat: 'block', tint: '#9ea69a', dado: { h: 1.0, mat: 'deckplate', tint: '#3a3e40' }, trim: '#c9c4b4', door: '#4a4f6b', curtain: '#8a9a84' },
  ],
  shop: [
    { wall: '#c4c4bc', dado: '#4a4e52', floor: ['concrete', '#8e8e88'], frame: '#2e3438', plinth: '#4a4e52', awning: ['#55624c', '#c9c4b4'], sign: ['#2e3438', '#eceae0', '#c9c4b4'] },
    { wall: '#b8bab2', dado: '#4a4f6b', floor: ['speckle', '#6a6a66'], frame: '#1f2230', plinth: '#4a4f6b', awning: ['#4a4f6b', '#b8bab2'], sign: ['#4a4f6b', '#eceae0', '#dcdccf'] },
    { wall: '#d0d0c8', dado: '#55624c', floor: ['deckplate', '#7a7e80'], frame: '#3a3e40', plinth: '#55624c', awning: ['#3a3e40', '#d0d0c8'], sign: ['#1f2230', '#eceae0', '#b0463a'] },
  ],
  court: [
    { field: '#a8aaa4', band: '#4a4f6b', runner: '#55624c', slab: '#c4c4bc', rail: '#2e3438', ceilA: '#eef4f8', ceilB: '#d8e4ee', sky: '#dce6ee', ground: '#8e9294', stall: '#4a4f6b' },
    { field: '#b4b4ac', band: '#55624c', runner: '#2e3438', slab: '#cfcfc6', rail: '#3a3e40', ceilA: '#f0f6fa', ceilB: '#d0dde8', sky: '#d6e0ea', ground: '#8a8e8c', stall: '#55624c' },
  ],
  felt: ['#4a4f6b', '#55624c', '#8e928c'],
  lantern: ['#e8f0ff', '#d0e0f0'],
  cloth: ['#4a4f6b', '#55624c'],
  flags: ['#4a4f6b', '#55624c', '#c9c4b4'],
  street: { floor: 'concrete', runnerMat: 'deckplate', courtFloor: 'concrete', surf: 'stone', beam: '#3a3e40', rivet: '#1f2230', ceiling: '#9a9c96', stringer: '#6a6e70', border: '#4a4e52', brass: '#8a9096', cord: '#c9c4b4', shade: '#4a4f6b', K: 4000, power: 20, glowSky: '#e0ecf8', glowGround: '#80909a', glow: 0.2,
    field: ['#8e8e88', '#84847e'], runner: ['#4a4e52', '#55624c'], band: '#3a3e40', baffles: false, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 800, power: 1.1 },
};

// Night quarters: signed in full, for the sleep. Yew doors, night-coloured shutters, 2,700 K at ~25 lux, half the lamps off by day.
export const NIGHT = {
  fin: [
    { mat: 'plaster', tint: '#3a4640', dado: { h: 1.1, mat: 'wood', tint: '#14191a' }, trim: '#8a9a84', door: '#14191a', curtain: '#14191a' },
    { mat: 'paint', tint: '#2f3d36', dado: { h: 1.0, mat: 'felt', tint: '#14191a' }, trim: '#c9c4b4', door: '#1f2230', curtain: '#2e3438' },
    { mat: 'plaster', tint: '#5a6658', dado: { h: 1.2, mat: 'slate', tint: '#14191a' }, trim: '#2f3d36', door: '#2f3d36', curtain: '#1f2230' },
    { mat: 'wood', tint: '#3a3a34', dado: null, trim: '#8a9a84', door: '#14191a', curtain: '#2f3d36' },
    { mat: 'paint', tint: '#4a5650', dado: { h: 1.0, mat: 'wood', tint: '#1f2230' }, trim: '#dcdccf', door: '#4a4f6b', curtain: '#14191a' },
  ],
  shop: [
    { wall: '#8a9284', dado: '#14191a', floor: ['planks', '#4a3e34'], frame: '#14191a', plinth: '#1f2230', awning: ['#2f3d36', '#14191a'], sign: ['#14191a', '#e8dcc0', '#c9a23e'] },
    { wall: '#7a8478', dado: '#2f3d36', floor: ['rush', '#6a604c'], frame: '#1f2230', plinth: '#2f3d36', awning: ['#1f2230', '#4a5650'], sign: ['#1f2230', '#eceae0', '#8a9a84'] },
    { wall: '#9aa294', dado: '#1f2230', floor: ['speckle', '#3a3a34'], frame: '#2f3d36', plinth: '#14191a', awning: ['#14191a', '#2f3d36'], sign: ['#2e3438', '#eceae0', '#b0463a'] },
  ],
  court: [
    { field: '#7a7e70', band: '#14191a', runner: '#2f3d36', slab: '#8a9284', rail: '#14191a', ceilA: '#a8b0a0', ceilB: '#8a947e', sky: '#6c7668', ground: '#3a4038', stall: '#2f3d36' },
    { field: '#6e7468', band: '#1f2230', runner: '#4a4f6b', slab: '#80887a', rail: '#14191a', ceilA: '#9aa494', ceilB: '#7e8a76', sky: '#646e62', ground: '#363c34', stall: '#1f2230' },
  ],
  felt: ['#14191a', '#2f3d36', '#1f2230'],
  lantern: ['#ffb870', '#ffcf90'],
  cloth: ['#2f3d36', '#14191a'],
  flags: ['#2f3d36', '#4a4f6b'],
  street: { floor: 'felt', runnerMat: 'carpet', courtFloor: 'slate', surf: 'felt', beam: '#14191a', rivet: '#0e1010', ceiling: '#4a5248', stringer: '#2f3d36', border: '#14191a', brass: '#5a5a4a', cord: '#6a7466', shade: '#14191a', K: 2700, power: 5, glowSky: '#d8a878', glowGround: '#4a3c2c', glow: 0.08,
    field: ['#3a3a34', '#34342e'], runner: ['#2f3d36', '#1f2230'], band: '#14191a', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: -300, power: 0.6 },
};

// The talking High: signed once, then took their names off. Pale birch, sloe bloom and moss, polished sloe-black rails, 3,500 K, ~90 lux.
export const TALKING = {
  fin: [
    { mat: 'plaster', tint: '#eceae0', dado: { h: 1.0, mat: 'wood', tint: '#55624c' }, trim: '#1f2230', door: '#4a4f6b', curtain: '#e8dcb0' },
    { mat: 'paint', tint: '#dcdccf', dado: { h: 1.1, mat: 'tile', tint: '#4a4f6b' }, trim: '#55624c', door: '#55624c', curtain: '#f0e4c0' },
    { mat: 'plaster', tint: '#e6e0cc', dado: { h: 0.95, mat: 'pattern', tint: '#55624c' }, trim: '#4a4f6b', door: '#1f2230', curtain: '#d8c88a' },
    { mat: 'flute', tint: '#d8d6c6', dado: null, trim: '#1f2230', door: '#4a4f6b', curtain: '#eceae0' },
    { mat: 'paint', tint: '#4a4f6b', dado: { h: 1.0, mat: 'wood', tint: '#5f5044' }, trim: '#eceae0', door: '#dcdccf', curtain: '#e8d898' },
  ],
  shop: [
    { wall: '#eceae0', dado: '#4a4f6b', floor: ['carpet', '#55624c'], frame: '#1f2230', plinth: '#4a4f6b', awning: ['#4a4f6b', '#eceae0'], sign: ['#1f2230', '#f3ecd6', '#d8c070'] },
    { wall: '#e6e2d2', dado: '#55624c', floor: ['planks', '#9a8064'], frame: '#55624c', plinth: '#1f2230', awning: ['#55624c', '#e6e2d2'], sign: ['#4a4f6b', '#f3ecd6', '#e6e2d2'] },
    { wall: '#f0ece0', dado: '#5f5044', floor: ['terrazzo', '#d6d0bc'], frame: '#1f2230', plinth: '#5f5044', awning: ['#cfc6b0', '#4a4f6b'], sign: ['#2e3438', '#f3ecd6', '#c9a23e'] },
  ],
  court: [
    { field: '#e0dcc8', band: '#4a4f6b', runner: '#55624c', slab: '#f0ece0', rail: '#1f2230', ceilA: '#fffaf0', ceilB: '#fff0c8', sky: '#fff8ea', ground: '#d8d0b0', stall: '#4a4f6b' },
    { field: '#d8d6c4', band: '#55624c', runner: '#4a4f6b', slab: '#eceae0', rail: '#1f2230', ceilA: '#fdf8ec', ceilB: '#f0f4d0', sky: '#fbf6e6', ground: '#d0ccb0', stall: '#55624c' },
  ],
  felt: ['#4a4f6b', '#55624c', '#cfc6b0', '#8a9a84'],
  lantern: ['#ffe0b0', '#fff0d0'],
  cloth: ['#4a4f6b', '#55624c', '#cfc6b0'],
  flags: ['#4a4f6b', '#eceae0', '#55624c'],
  street: { floor: 'terrazzo', runnerMat: 'rush', courtFloor: 'stone', surf: 'tile', beam: '#1f2230', rivet: '#14191a', ceiling: '#e6e2d4', stringer: '#9a9a8a', border: '#55624c', brass: '#2a2e3c', cord: '#eceae0', shade: '#4a4f6b', K: 3500, power: 14, glowSky: '#fff2dc', glowGround: '#b0a488', glow: 0.18,
    field: ['#d6d0bc', '#ccc6b2'], runner: ['#4a4f6b', '#55624c'], band: '#1f2230', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 300, power: 1.0 },
};

// ---- how people dress (src/sim/people_rig.js; src/drums/README.md "People"): section 2, Dress
// Grey-greens, birch, bark and oatmeal, a slate on a cord at the hip (the satchel), soft soles of felt or cork.
export const PEOPLE = {
  tops: ['#4a4f6b', '#2f3d36', '#8a9a84', '#dcdccf', '#2e3438', '#6b5a4b', '#55624c', '#cfc6b0', '#5f6e5a', '#3a4640', '#9aa48e', '#b8b8a8', '#43485e', '#6e7a68', '#c9c4b4'],
  linings: ['#4a4f6b', '#cf452c', '#c9a23e', '#8a9a84', '#dcdccf', '#b0463a', '#55624c'],
  bottoms: ['#2f3d36', '#2e3438', '#3a3a34', '#4a4f6b', '#5f5044', '#55624c', '#1f2230', '#3a4640', '#6b5a4b'],
  shoes: ['#5f5044', '#3a3a34', '#2e3438', '#8a7a62', '#a08c6c', '#1f2230', '#6b5a4b'],
  aprons: ['#cfc6b0', '#dcdccf', '#5f5044', '#55624c'],
  bags: ['#2e3438', '#5f5044', '#6b5a4b', '#3a3a34'],
  hats: ['#2f3d36', '#4a4f6b', '#8a9a84', '#cfc6b0'],
  patches: ['#4a4f6b', '#8a9a84', '#cfc6b0', '#b0463a'],
  hairDyed: ['#4a4f6b', '#5b5a7a', '#6c4a7a'],
  apron: 0.05, hat: 0.05, kerchief: 0.08, satchel: 0.3, shawl: 0.12, shawlElder: 0.4, sash: 0.12, patch: 0.12, plainBottom: 0.86, dyed: 0.06,
  garment: { short: 0.36, long: 0.34, skirt: 0.16, none: 0.14 },
  hairStyles: { short: 0.24, tied: 0.16, long: 0.12, bun: 0.12, cropped: 0.18, bald: 0.06, cap: 0.04, scarf: 0.08 },
};
export const PEOPLE_BY_REGION = {
  // grey-greens with one sloe-bloom thing
  hushed: { tops: ['#8a9a84', '#2f3d36', '#dcdccf', '#55624c', '#6e7a68', '#c9c4b4', '#4a4f6b', '#9aa48e', '#3a4640'], linings: ['#4a4f6b', '#8a9a84', '#2f3d36'],
    patch: 0.04, sash: 0.05, kerchief: 0.05, satchel: 0.45, dyed: 0.02 },
  // families wear what they have; the children chalk on everything, including their sleeves
  woodtable: { tops: ['#4a4f6b', '#cfc6b0', '#8a9a84', '#6b5a4b', '#55624c', '#dcdccf', '#b0463a', '#c9a66b', '#5f6e5a', '#3d5a80', '#d4878a'], patch: 0.32, patches: ['#eceae0', '#4a4f6b', '#b0463a', '#c9a66b'], satchel: 0.3 },
  // grey coats turned to show the lining on Fridays
  unsigned: { tops: ['#6a6e70', '#5a5e60', '#7a7c78', '#4a4e52', '#8a8c88', '#cf452c', '#3a3e40'], linings: ['#cf452c', '#c9a23e', '#e0607a', '#3fa7a3', '#f0d070', '#d05a3a', '#6c4a7a'],
    sash: 0.3, hat: 0.1, satchel: 0.06, dyed: 0.14, hairDyed: ['#cf452c', '#c9a23e', '#3fa7a3', '#c94f6d'], garment: { short: 0.2, long: 0.5, skirt: 0.15, none: 0.15 } },
  // aprons and ear wool, no slate
  mill: { tops: ['#6a6e70', '#4a4f6b', '#55624c', '#8e928c', '#3a3e40', '#c9c4b4'], aprons: ['#cfc6b0', '#5f5044', '#55624c', '#4a4f6b'], apron: 0.45, satchel: 0.04,
    garment: { short: 3, long: 1, skirt: 0.5, none: 2 }, hairStyles: { short: 0.24, tied: 0.18, long: 0.06, bun: 0.1, cropped: 0.2, bald: 0.06, cap: 0.2, scarf: 0.1 } },
  // dark, with eye-shades pushed up on the forehead
  night: { tops: ['#14191a', '#1f2230', '#2f3d36', '#2e3438', '#3a3a34', '#4a4f6b'], bottoms: ['#14191a', '#1f2230', '#2e3438', '#2f3d36'], hats: ['#14191a', '#2f3d36'], hat: 0.12, satchel: 0.3,
    // breakfast at 20:00, dinner at 07:30 (section 3): twelve hours off the drum, matching the region's lamps and sound
    shift: 12, shiftShare: 0.8 },
  // sloe-bloom shawls and spectacles; the slates are in drawers
  talking: { tops: ['#4a4f6b', '#dcdccf', '#55624c', '#eceae0', '#cfc6b0', '#8a9a84', '#43485e'], shawl: 0.38, shawlElder: 0.7, satchel: 0.05, patch: 0.08 },
};
