// Gloaming's looks: the drum's base colours and each region's, from the design's palette (content/drums/gloaming.md,
// section 2). Dusk plaster #c8bcc6, blue hour #2a3452, sea-green #8fd3b6, green end #1d554e, late gold #e8c46a (lettering
// and stripes only), cold white #eef3f1, rose #d48a8f, violet #5e4775, night ink #121a24, pewter #868c94, toast #b88a5c,
// tent vermilion #d1473b (fair tents and the Fairyards only), morning grey #dfe5e8, lilac #b3a3c8, dusk grey #9a90a0.
// No brick, no ochre, no dark wood. Data only: shapes as in src/world/look.js.
//
// Floors by region (section 2, Materials): planks in the Suppers, speckle in the Mornings, deckplate in the Fairyards,
// slate in the Studios, terrazzo in Railside and the Ballrooms' corridors, with plank courts in the Ballrooms (the
// dance floors). Lamps by region (section 2, Light): Suppers 3,000 K standard; Mornings 4,000 K and bright; Fairyards
// 2,700 K with strings of small lamps; Studios 3,500 K and low; Railside 3,200 K standard; Ballrooms 2,800 K standard.

// the drum's own base: dusk plaster and blue hour, for anything built by hand
export const BASE_LOOK = {
  fin: [
    { mat: 'plaster', tint: '#c8bcc6', dado: { h: 1.0, mat: 'paint', tint: '#2a3452' }, trim: '#2a3452', door: '#2a3452', curtain: '#eef3f1' },
    { mat: 'paint', tint: '#d2c8d0', dado: { h: 1.1, mat: 'wood', tint: '#b88a5c' }, trim: '#eef3f1', door: '#1d554e', curtain: '#b3a3c8' },
  ],
  felt: ['#2a3452', '#9a90a0', '#b3a3c8', '#1d554e'],
  street: { beam: '#2a3452', rivet: '#121a24', ceiling: '#cfc6cc', stringer: '#9a90a0', border: '#2a3452', brass: '#c8a860', cord: '#eef3f1', shade: '#2a3452', K: 3000, power: 15, glowSky: '#f2e4e4', glowGround: '#a0909a', glow: 0.17 },
  lamp: { K: 0, power: 1 },
};

// The Suppers: plainly ordinary. Dusk plaster, rose doors, lilac shutters, planks underfoot, washing on the rails; 3,000 K.
export const SUPPERS = {
  fin: [
    { mat: 'plaster', tint: '#c8bcc6', dado: { h: 1.0, mat: 'paint', tint: '#2a3452' }, trim: '#2a3452', door: '#d48a8f', curtain: '#b3a3c8' },
    { mat: 'paint', tint: '#d2c8d0', dado: { h: 1.1, mat: 'wood', tint: '#b88a5c' }, trim: '#eef3f1', door: '#d48a8f', curtain: '#eef3f1' },
    { mat: 'plaster', tint: '#bfb2bd', dado: { h: 0.95, mat: 'tile', tint: '#b3a3c8' }, trim: '#2a3452', door: '#2a3452', curtain: '#d48a8f' },
    { mat: 'paint', tint: '#dad0d6', dado: { h: 1.0, mat: 'paint', tint: '#9a90a0' }, trim: '#d48a8f', door: '#b3a3c8', curtain: '#e8d8dc' },
    { mat: 'plaster', tint: '#c4b6c2', dado: { h: 1.05, mat: 'pattern', tint: '#d48a8f' }, trim: '#eef3f1', door: '#d48a8f', curtain: '#b3a3c8' },
  ],
  shop: [
    { wall: '#dad0d6', dado: '#2a3452', floor: ['planks', '#b88a5c'], frame: '#2a3452', plinth: '#2a3452', awning: ['#d48a8f', '#eef3f1'], sign: ['#2a3452', '#e8c46a', '#d48a8f'] },
    { wall: '#e4dce0', dado: '#d48a8f', floor: ['planks', '#a87c52'], frame: '#9a90a0', plinth: '#2a3452', awning: ['#b3a3c8', '#eef3f1'], sign: ['#1d554e', '#e8c46a', '#eef3f1'] },
    { wall: '#d4c8d0', dado: '#b3a3c8', floor: ['tile', '#c8bcc6'], frame: '#2a3452', plinth: '#9a90a0', awning: ['#d48a8f', '#b3a3c8'], sign: ['#2a3452', '#eef3f1', '#d48a8f'] },
  ],
  court: [
    { field: '#cabca8', band: '#2a3452', runner: '#d48a8f', slab: '#dad0d6', rail: '#2a3452', ceilA: '#fff6ee', ceilB: '#f4ece8', sky: '#f8f0ea', ground: '#b8a898', stall: '#d48a8f' },
    { field: '#c4b8b0', band: '#9a90a0', runner: '#b3a3c8', slab: '#e4dce0', rail: '#2a3452', ceilA: '#fdf4f0', ceilB: '#f0eaee', sky: '#f6f0ee', ground: '#b0a49a', stall: '#b3a3c8' },
  ],
  felt: ['#d48a8f', '#b3a3c8', '#2a3452', '#9a90a0'],
  lantern: ['#ffe0c4', '#f8e6d0'],
  cloth: ['#eef3f1', '#d48a8f', '#b3a3c8', '#9a90a0'],
  flags: ['#d48a8f', '#b3a3c8', '#eef3f1'],
  street: { floor: 'planks', runnerMat: 'weave', courtFloor: 'stone', surf: 'wood', beam: '#2a3452', rivet: '#121a24', ceiling: '#d2c8d0', stringer: '#9a90a0', border: '#2a3452', brass: '#c8a860', cord: '#eef3f1', shade: '#d48a8f', K: 3000, power: 15, glowSky: '#ffe6dc', glowGround: '#a8908c', glow: 0.17,
    field: ['#b88a5c', '#a87c52'], runner: ['#d48a8f', '#b3a3c8'], band: '#2a3452', baffles: true, bunting: false, cloth: true, festive: false, lanterns: false },
  lamp: { K: 0, power: 1 },
};

// The Mornings: the other side of the day. Morning grey and cold white with pewter, felt along the bedroom streets,
// speckle floors; the palest streets in the drum, 4,000 K and bright.
export const MORNINGS = {
  fin: [
    { mat: 'plaster', tint: '#dfe5e8', dado: { h: 1.1, mat: 'tile', tint: '#eef3f1' }, trim: '#868c94', door: '#868c94', curtain: '#eef3f1' },
    { mat: 'paint', tint: '#e8ecee', dado: { h: 1.0, mat: 'felt', tint: '#868c94' }, trim: '#2a3452', door: '#9aa0a8', curtain: '#dfe5e8' },
    { mat: 'tile', tint: '#eef3f1', dado: { h: 1.0, mat: 'paint', tint: '#868c94' }, trim: '#868c94', door: '#2a3452', curtain: '#c8d0d4' },
    { mat: 'plaster', tint: '#d4dadd', dado: { h: 1.2, mat: 'paint', tint: '#eef3f1' }, trim: '#eef3f1', door: '#868c94', curtain: '#b8c0c6' },
    { mat: 'paint', tint: '#e4e9eb', dado: null, trim: '#868c94', door: '#5e6670', curtain: '#eef3f1' },
  ],
  shop: [
    { wall: '#eef3f1', dado: '#868c94', floor: ['speckle', '#9aa0a6'], frame: '#868c94', plinth: '#5e6670', awning: ['#868c94', '#eef3f1'], sign: ['#2a3452', '#eef3f1', '#868c94'] },
    { wall: '#e4e9eb', dado: '#dfe5e8', floor: ['tile', '#dfe5e8'], frame: '#5e6670', plinth: '#868c94', awning: ['#dfe5e8', '#868c94'], sign: ['#868c94', '#eef3f1', '#2a3452'] },
    { wall: '#dfe5e8', dado: '#2a3452', floor: ['speckle', '#b0b6bc'], frame: '#2a3452', plinth: '#868c94', awning: ['#2a3452', '#dfe5e8'], sign: ['#eef3f1', '#2a3452', '#868c94'] },
  ],
  court: [
    { field: '#d8dcd8', band: '#868c94', runner: '#9aa0a8', slab: '#eef3f1', rail: '#868c94', ceilA: '#ffffff', ceilB: '#f2f8fa', sky: '#f6fbfd', ground: '#c4ccc4', stall: '#868c94' },
    { field: '#dfe2de', band: '#2a3452', runner: '#b0b6bc', slab: '#f4f8f8', rail: '#5e6670', ceilA: '#fbfdff', ceilB: '#eef5f8', sky: '#f2f8fa', ground: '#c0c8c2', stall: '#2a3452' },
  ],
  felt: ['#868c94', '#dfe5e8', '#5e6670', '#b0b6bc'],
  lantern: ['#f4f8ff', '#e6eef8'],
  cloth: ['#dfe5e8', '#868c94'],
  flags: ['#dfe5e8', '#868c94', '#eef3f1'],
  street: { floor: 'speckle', runnerMat: 'felt', courtFloor: 'tile', surf: 'felt', beam: '#868c94', rivet: '#5e6670', ceiling: '#eef3f1', stringer: '#b0b6bc', border: '#868c94', brass: '#9aa0a8', cord: '#eef3f1', shade: '#868c94', K: 4000, power: 19, glowSky: '#eef6ff', glowGround: '#a0a8b0', glow: 0.21,
    field: ['#a8aeb4', '#9ea4aa'], runner: ['#868c94', '#b0b6bc'], band: '#5e6670', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 700, power: 1.05 },
};

// The Fairyards: the people who make the fairs. Dusk plaster gone grubby, tent-vermilion awnings with late-gold stripes,
// deckplate, block walls in the lofts; 2,700 K, warm, with strings of small lamps over the avenues.
export const FAIRYARDS = {
  fin: [
    { mat: 'plaster', tint: '#b4a8ae', dado: { h: 1.1, mat: 'deckplate', tint: '#868c94' }, trim: '#d1473b', door: '#d1473b', curtain: '#e8c46a' },
    { mat: 'block', tint: '#bdb0b2', dado: { h: 1.0, mat: 'stripe', tint: '#d1473b' }, trim: '#e8c46a', door: '#2a3452', curtain: '#d1473b' },
    { mat: 'plaster', tint: '#a89ca4', dado: { h: 1.2, mat: 'paint', tint: '#121a24' }, trim: '#e8c46a', door: '#b88a5c', curtain: '#d1473b' },
    { mat: 'block', tint: '#c4b8ba', dado: { h: 1.0, mat: 'wood', tint: '#b88a5c' }, trim: '#d1473b', door: '#d1473b', curtain: '#eef3f1' },
    { mat: 'paint', tint: '#d1473b', dado: { h: 1.0, mat: 'deckplate', tint: '#5e6670' }, trim: '#e8c46a', door: '#121a24', curtain: '#e8c46a' },
  ],
  shop: [
    { wall: '#c4b8ba', dado: '#d1473b', floor: ['deckplate', '#868c94'], frame: '#121a24', plinth: '#d1473b', awning: ['#d1473b', '#e8c46a'], sign: ['#121a24', '#e8c46a', '#d1473b'] },
    { wall: '#bdb0b2', dado: '#121a24', floor: ['planks', '#b88a5c'], frame: '#d1473b', plinth: '#121a24', awning: ['#e8c46a', '#d1473b'], sign: ['#d1473b', '#eef3f1', '#e8c46a'] },
    { wall: '#b4a8ae', dado: '#b88a5c', floor: ['deckplate', '#7e848c'], frame: '#2a3452', plinth: '#b88a5c', awning: ['#d1473b', '#eef3f1'], sign: ['#2a3452', '#e8c46a', '#d1473b'] },
  ],
  court: [
    { field: '#aaa298', band: '#d1473b', runner: '#e8c46a', slab: '#c4b8ba', rail: '#121a24', ceilA: '#fff2e4', ceilB: '#ffe4cc', sky: '#fff0e0', ground: '#a89880', stall: '#d1473b' },
    { field: '#a49c94', band: '#e8c46a', runner: '#d1473b', slab: '#bdb0b2', rail: '#2a3452', ceilA: '#fff4e8', ceilB: '#ffe8d0', sky: '#fff2e4', ground: '#a0927c', stall: '#e8c46a' },
  ],
  felt: ['#d1473b', '#e8c46a', '#2a3452', '#b88a5c'],
  lantern: ['#ffcf80', '#ffb860', '#fff0c0', '#ffd8a0'],
  cloth: ['#d1473b', '#e8c46a', '#eef3f1'],
  flags: ['#d1473b', '#e8c46a', '#eef3f1', '#2a3452'],
  street: { floor: 'deckplate', runnerMat: 'stripe', courtFloor: 'block', surf: 'metal', beam: '#121a24', rivet: '#d1473b', ceiling: '#b4a8ae', stringer: '#868c94', border: '#d1473b', brass: '#e8c46a', cord: '#e8c46a', shade: '#d1473b', K: 2700, power: 17, glowSky: '#ffd4a8', glowGround: '#b07a5a', glow: 0.2,
    field: ['#868c94', '#7e848c'], runner: ['#d1473b', '#e8c46a'], band: '#121a24', baffles: false, bunting: true, cloth: false, festive: true, lanterns: true },
  lamp: { K: -250, power: 1.05 },
};

// The Studios: the people who make the dusk. Night ink and green end, slate floors, panel walls, every window a lit proof
// (the curtains are the proofs' colours); low 3,500 K lamps, because painters want dim streets to see colour in.
export const STUDIOS = {
  fin: [
    { mat: 'panel', tint: '#1d554e', dado: { h: 1.1, mat: 'slate', tint: '#121a24' }, trim: '#e8c46a', door: '#121a24', curtain: '#e8b04a' },
    { mat: 'paint', tint: '#2c3844', dado: { h: 1.0, mat: 'slate', tint: '#121a24' }, trim: '#8fd3b6', door: '#1d554e', curtain: '#d48a8f' },
    { mat: 'panel', tint: '#34424e', dado: { h: 1.2, mat: 'paint', tint: '#1d554e' }, trim: '#eef3f1', door: '#121a24', curtain: '#6fc9a8' },
    { mat: 'plaster', tint: '#44545a', dado: { h: 1.0, mat: 'slate', tint: '#121a24' }, trim: '#e8c46a', door: '#1d554e', curtain: '#b3a3c8' },
    { mat: 'paint', tint: '#1d554e', dado: null, trim: '#eef3f1', door: '#121a24', curtain: '#f0c870' },
  ],
  shop: [
    { wall: '#34424e', dado: '#121a24', floor: ['slate', '#3a4048'], frame: '#121a24', plinth: '#1d554e', awning: ['#1d554e', '#e8c46a'], sign: ['#121a24', '#e8c46a', '#8fd3b6'] },
    { wall: '#2c3844', dado: '#1d554e', floor: ['panel', '#4a525a'], frame: '#1d554e', plinth: '#121a24', awning: ['#121a24', '#8fd3b6'], sign: ['#1d554e', '#eef3f1', '#e8c46a'] },
    { wall: '#44545a', dado: '#121a24', floor: ['slate', '#2e343c'], frame: '#121a24', plinth: '#34424e', awning: ['#1d554e', '#eef3f1'], sign: ['#121a24', '#eef3f1', '#d48a8f'] },
  ],
  court: [
    { field: '#4a5258', band: '#1d554e', runner: '#121a24', slab: '#5a646a', rail: '#121a24', ceilA: '#eef2ee', ceilB: '#d8e2de', sky: '#dee8e4', ground: '#3e4a44', stall: '#1d554e' },
    { field: '#525a60', band: '#121a24', runner: '#1d554e', slab: '#646e74', rail: '#121a24', ceilA: '#f0f2ec', ceilB: '#dce4dc', sky: '#e2eae4', ground: '#424c46', stall: '#121a24' },
  ],
  felt: ['#1d554e', '#121a24', '#34424e', '#8fd3b6'],
  lantern: ['#e8b04a', '#d48a8f', '#6fc9a8', '#b3a3c8'],
  cloth: ['#1d554e', '#121a24', '#e8c46a'],
  flags: ['#1d554e', '#e8c46a', '#121a24'],
  street: { floor: 'slate', runnerMat: 'felt', courtFloor: 'slate', surf: 'stone', beam: '#121a24', rivet: '#0a0e14', ceiling: '#34424e', stringer: '#1d554e', border: '#121a24', brass: '#e8c46a', cord: '#8fd3b6', shade: '#1d554e', K: 3500, power: 9, glowSky: '#d8e4e0', glowGround: '#2e3a3a', glow: 0.12,
    field: ['#3a4048', '#343a42'], runner: ['#1d554e', '#24303c'], band: '#121a24', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 400, power: 0.85 },
};

// Railside: where the dusk is the national sport. Blue hour and sea-green with late-gold lettering, terrazzo, striped
// cushion runners; 3,200 K at the standard level (held low from 17:00 to 20:00 by the region's lamp hours).
export const RAILSIDE = {
  fin: [
    { mat: 'paint', tint: '#2a3452', dado: { h: 1.0, mat: 'tile', tint: '#8fd3b6' }, trim: '#e8c46a', door: '#8fd3b6', curtain: '#eef3f1' },
    { mat: 'plaster', tint: '#c8bcc6', dado: { h: 1.1, mat: 'paint', tint: '#2a3452' }, trim: '#2a3452', door: '#8fd3b6', curtain: '#8fd3b6' },
    { mat: 'paint', tint: '#36426a', dado: { h: 1.0, mat: 'wood', tint: '#121a24' }, trim: '#8fd3b6', door: '#e8c46a', curtain: '#eef3f1' },
    { mat: 'plaster', tint: '#dcd4dc', dado: { h: 1.2, mat: 'tile', tint: '#2a3452' }, trim: '#e8c46a', door: '#2a3452', curtain: '#8fd3b6' },
    { mat: 'paint', tint: '#8fd3b6', dado: { h: 1.0, mat: 'paint', tint: '#2a3452' }, trim: '#eef3f1', door: '#2a3452', curtain: '#e8c46a' },
  ],
  shop: [
    { wall: '#dcd4dc', dado: '#2a3452', floor: ['terrazzo', '#c8c4c8'], frame: '#2a3452', plinth: '#2a3452', awning: ['#2a3452', '#8fd3b6'], sign: ['#2a3452', '#e8c46a', '#8fd3b6'] },
    { wall: '#c8bcc6', dado: '#8fd3b6', floor: ['terrazzo', '#b8b4ba'], frame: '#121a24', plinth: '#8fd3b6', awning: ['#8fd3b6', '#eef3f1'], sign: ['#1d554e', '#e8c46a', '#eef3f1'] },
    { wall: '#e4dee4', dado: '#2a3452', floor: ['tile', '#2a3452'], frame: '#8fd3b6', plinth: '#121a24', awning: ['#2a3452', '#e8c46a'], sign: ['#2a3452', '#eef3f1', '#e8c46a'] },
  ],
  court: [
    { field: '#c8c4c4', band: '#2a3452', runner: '#8fd3b6', slab: '#dcd4dc', rail: '#2a3452', ceilA: '#f6fbff', ceilB: '#e8f4f0', sky: '#f0f6f8', ground: '#9ab0a8', stall: '#2a3452' },
    { field: '#bcbcc0', band: '#8fd3b6', runner: '#2a3452', slab: '#e4dee4', rail: '#121a24', ceilA: '#f4faff', ceilB: '#e4f2ee', sky: '#eef6f6', ground: '#94aaa2', stall: '#8fd3b6' },
  ],
  felt: ['#2a3452', '#8fd3b6', '#1d554e', '#9a90a0'],
  lantern: ['#fff0d0', '#e8f8f0'],
  cloth: ['#2a3452', '#8fd3b6', '#e8c46a'],
  flags: ['#2a3452', '#8fd3b6', '#e8c46a', '#eef3f1'],
  street: { floor: 'terrazzo', runnerMat: 'stripe', courtFloor: 'terrazzo', surf: 'tile', beam: '#2a3452', rivet: '#121a24', ceiling: '#c8c4cc', stringer: '#8fd3b6', border: '#2a3452', brass: '#e8c46a', cord: '#8fd3b6', shade: '#2a3452', K: 3200, power: 15, glowSky: '#f0ecf4', glowGround: '#7a8a98', glow: 0.17,
    field: ['#c8c4c8', '#bcb8bc'], runner: ['#2a3452', '#8fd3b6'], band: '#2a3452', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: 100, power: 1 },
};

// The Ballrooms: the old, who dance through it. Violet doors, cold white walls, a little late gold; terrazzo corridors,
// carpet runners, plank courts (every court is a dance floor); 2,800 K at the standard level, a bench every 30 m.
export const BALLROOMS = {
  fin: [
    { mat: 'plaster', tint: '#eef3f1', dado: { h: 1.0, mat: 'paint', tint: '#5e4775' }, trim: '#e8c46a', door: '#5e4775', curtain: '#b3a3c8' },
    { mat: 'paint', tint: '#e6e2ea', dado: { h: 1.1, mat: 'wood', tint: '#5e4775' }, trim: '#5e4775', door: '#5e4775', curtain: '#eef3f1' },
    { mat: 'flute', tint: '#eceaf0', dado: null, trim: '#e8c46a', door: '#4a3860', curtain: '#d48a8f' },
    { mat: 'plaster', tint: '#5e4775', dado: { h: 1.0, mat: 'tile', tint: '#eef3f1' }, trim: '#eef3f1', door: '#e8c46a', curtain: '#eef3f1' },
    { mat: 'paint', tint: '#f2f0f4', dado: { h: 1.2, mat: 'carpet', tint: '#5e4775' }, trim: '#121a24', door: '#5e4775', curtain: '#e8c46a' },
  ],
  shop: [
    { wall: '#eef3f1', dado: '#5e4775', floor: ['carpet', '#5e4775'], frame: '#5e4775', plinth: '#4a3860', awning: ['#5e4775', '#eef3f1'], sign: ['#5e4775', '#e8c46a', '#eef3f1'] },
    { wall: '#e6e2ea', dado: '#b3a3c8', floor: ['planks', '#b88a5c'], frame: '#121a24', plinth: '#5e4775', awning: ['#eef3f1', '#5e4775'], sign: ['#121a24', '#e8c46a', '#b3a3c8'] },
    { wall: '#f2f0f4', dado: '#5e4775', floor: ['terrazzo', '#dcd6de'], frame: '#e8c46a', plinth: '#5e4775', awning: ['#b3a3c8', '#eef3f1'], sign: ['#5e4775', '#eef3f1', '#e8c46a'] },
  ],
  court: [
    { field: '#c8a882', band: '#5e4775', runner: '#e8c46a', slab: '#eef3f1', rail: '#5e4775', ceilA: '#fffaf4', ceilB: '#f6f0fa', sky: '#fbf6f8', ground: '#c8bcc8', stall: '#5e4775' },
    { field: '#bc9c78', band: '#e8c46a', runner: '#5e4775', slab: '#f2f0f4', rail: '#4a3860', ceilA: '#fff8f2', ceilB: '#f2ecf6', sky: '#f9f4f6', ground: '#c0b4c0', stall: '#b3a3c8' },
  ],
  felt: ['#5e4775', '#b3a3c8', '#eef3f1', '#4a3860'],
  lantern: ['#ffe4c8', '#fff0dc'],
  cloth: ['#5e4775', '#eef3f1', '#e8c46a'],
  flags: ['#5e4775', '#eef3f1', '#e8c46a'],
  street: { floor: 'terrazzo', runnerMat: 'carpet', courtFloor: 'planks', surf: 'tile', beam: '#5e4775', rivet: '#2a2038', ceiling: '#e6e2ea', stringer: '#b3a3c8', border: '#5e4775', brass: '#e8c46a', cord: '#eef3f1', shade: '#5e4775', K: 2800, power: 14, glowSky: '#ffe8d8', glowGround: '#a08c98', glow: 0.17,
    field: ['#dcd6de', '#d0cad4'], runner: ['#5e4775', '#4a3860'], band: '#5e4775', baffles: true, bunting: false, cloth: false, festive: false, lanterns: false },
  lamp: { K: -150, power: 1 },
};

// ---- how people dress (src/sim/people_rig.js; src/drums/README.md "People"): section 2, Dress.
// Mended plain cloth in dusk grey, blue hour and cold white, with the mend shown.
export const PEOPLE = {
  tops: ['#9a90a0', '#2a3452', '#eef3f1', '#8a8094', '#3a4466', '#c8bcc6', '#b88a5c', '#d48a8f', '#8fd3b6', '#5e4775', '#b3a3c8', '#121a24', '#dfe5e8', '#a89aa8', '#6a6478'],
  linings: ['#8fd3b6', '#e8c46a', '#d48a8f', '#b3a3c8', '#d1473b', '#2a3452', '#eef3f1'],
  bottoms: ['#2a3452', '#121a24', '#9a90a0', '#3a3446', '#5a5464', '#868c94', '#b88a5c'],
  shoes: ['#121a24', '#2a3452', '#5a4a40', '#868c94', '#b88a5c', '#3a3446'],
  aprons: ['#eef3f1', '#b88a5c', '#9a90a0'],
  bags: ['#2a3452', '#b88a5c', '#121a24', '#9a90a0'],
  hats: ['#2a3452', '#9a90a0', '#eef3f1', '#8fd3b6'],
  patches: ['#d48a8f', '#8fd3b6', '#e8c46a', '#b3a3c8', '#d1473b'],
  hairDyed: ['#8fd3b6', '#d48a8f', '#b3a3c8', '#5e4775'],
  apron: 0.06, hat: 0.05, kerchief: 0.1, satchel: 0.16, shawl: 0.1, shawlElder: 0.34, sash: 0.18, patch: 0.4, plainBottom: 0.84, dyed: 0.1,
  garment: { short: 0.36, long: 0.28, skirt: 0.2, none: 0.16 },
  hairStyles: { short: 0.24, tied: 0.16, long: 0.14, bun: 0.1, cropped: 0.16, bald: 0.06, cap: 0.04, scarf: 0.1 },
};
export const PEOPLE_BY_REGION = {
  // knitwear in rose and lilac, a towel over a shoulder after six (the shawl)
  suppers: { tops: ['#d48a8f', '#b3a3c8', '#9a90a0', '#eef3f1', '#2a3452', '#c8bcc6', '#e0a8ac', '#a898b8', '#b88a5c'], shawl: 0.22, patch: 0.45,
    garment: { short: 0.4, long: 0.2, skirt: 0.24, none: 0.16 } },
  // morning grey and cold white, cardigans, sleep masks pushed up on the forehead in the afternoon (the hat); up at five
  // and in bed by nine, two and a half hours ahead of the drum
  mornings: { tops: ['#dfe5e8', '#eef3f1', '#868c94', '#c8d0d4', '#b0b6bc', '#2a3452', '#9aa0a8'], bottoms: ['#868c94', '#5e6670', '#2a3452', '#9a90a0'],
    hats: ['#dfe5e8', '#868c94', '#5e6670'], hat: 0.14, shift: 2.5, shiftShare: 0.85, garment: { short: 0.2, long: 0.5, skirt: 0.18, none: 0.12 }, dyed: 0.03 },
  // canvas aprons, vermilion scarves, rope gloves tucked in a belt; shifted seven hours so the courts are busy in the
  // morning and empty from half past three, when the crews go up to the fairs (back for supper at half eleven)
  fairyards: { tops: ['#9a90a0', '#d1473b', '#b88a5c', '#2a3452', '#c8bcc6', '#868c94', '#121a24'], aprons: ['#b88a5c', '#c8a070', '#a07850'], apron: 0.45, shift: 7, shiftShare: 0.65,
    kerchief: 0.45, linings: ['#d1473b', '#e8c46a'], satchel: 0.05, garment: { short: 3, long: 0.6, skirt: 0.8, none: 2 },
    hairStyles: { short: 0.24, tied: 0.2, long: 0.1, bun: 0.08, cropped: 0.18, bald: 0.06, cap: 0.08, scarf: 0.2 } },
  // night ink and green end, smocks with colour on the cuffs, a slate under the arm
  studios: { tops: ['#121a24', '#1d554e', '#24303c', '#34424e', '#9a90a0', '#eef3f1'], linings: ['#e8b04a', '#d48a8f', '#6fc9a8', '#b3a3c8', '#e8c46a', '#8fd3b6'],
    bottoms: ['#121a24', '#1d554e', '#2a3452', '#3a3446'], satchel: 0.4, patch: 0.5, patches: ['#e8b04a', '#6fc9a8', '#d48a8f', '#b3a3c8'], dyed: 0.18,
    garment: { short: 0.3, long: 0.44, skirt: 0.12, none: 0.14 } },
  // blue hour and sea-green, a folded cushion and a hand lamp (the satchel), the tier pin
  railside: { tops: ['#2a3452', '#8fd3b6', '#3a4466', '#eef3f1', '#9a90a0', '#1d554e', '#c8bcc6'], linings: ['#e8c46a', '#8fd3b6'], satchel: 0.34, sash: 0.24, patch: 0.3 },
  // violet and cold white, gloves, dancing shoes in a cloth bag
  ballrooms: { tops: ['#5e4775', '#eef3f1', '#b3a3c8', '#e6e2ea', '#4a3860', '#d48a8f', '#9a90a0'], linings: ['#e8c46a', '#eef3f1', '#5e4775'], shawl: 0.3, shawlElder: 0.62, shift: 1, shiftShare: 0.6,
    satchel: 0.22, bags: ['#5e4775', '#eef3f1', '#b3a3c8'], patch: 0.22, garment: { short: 0.24, long: 0.36, skirt: 0.32, none: 0.08 } },
};
