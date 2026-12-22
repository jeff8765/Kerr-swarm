// Lovage: the looks of its six kinds of neighbourhood (content/drums/lovage.md, sections 2 and 3). Data only.
// Palette: lit ivory #F6F2E6, limewash #E4DAC2, lovage green #4F6B3F, ink lacquer #1E2A2B, polished brass #C9A24A,
// gilt #E8C35A, enamel black #15191C, celadon #9DBFA6, terrazzo pale #D9D2C2, signal vermilion #D9502E,
// chalk slate #2F3A3D, worn umber #6E5034, lamp white #FFF6E0. Lamps: Middlings 3,500 K, Gilt 4,000 K (brightest),
// Lot Streets 3,200 K hard from above, Rota 3,000 K even, Dims 2,700 K at living-room level, Shift Rows 3,000 K never off.

// The drum's own base look: what anything built by hand (and the station) starts from.
export const BASE_LOOK = {
  fin: [
    { mat: 'plaster', tint: '#F6F2E6', dado: { h: 1.1, mat: 'tile', tint: '#4F6B3F' }, trim: '#C9A24A', door: '#1E2A2B', curtain: '#9DBFA6' },
    { mat: 'paint', tint: '#efe9d8', dado: { h: 1.0, mat: 'tile', tint: '#9DBFA6' }, trim: '#4F6B3F', door: '#4F6B3F', curtain: '#F6F2E6' },
    { mat: 'plaster', tint: '#E4DAC2', dado: { h: 1.05, mat: 'paint', tint: '#4F6B3F' }, trim: '#F6F2E6', door: '#1E2A2B', curtain: '#E8644A' },
    { mat: 'paint', tint: '#e2e9dd', dado: { h: 1.1, mat: 'tile', tint: '#F6F2E6' }, trim: '#1E2A2B', door: '#3C8FD6', curtain: '#F6F2E6' },
  ],
  shop: [
    { wall: '#F6F2E6', dado: '#4F6B3F', floor: ['terrazzo', '#D9D2C2'], frame: '#1E2A2B', plinth: '#4F6B3F', awning: ['#9DBFA6', '#F6F2E6'], sign: ['#15191C', '#E8C35A', '#9DBFA6'] },
    { wall: '#efe9d8', dado: '#9DBFA6', floor: ['tile', '#e6e0d0'], frame: '#4F6B3F', plinth: '#1E2A2B', awning: ['#4F6B3F', '#F6F2E6'], sign: ['#4F6B3F', '#F6F2E6', '#E8C35A'] },
    { wall: '#F6F2E6', dado: '#1E2A2B', floor: ['terrazzo', '#d4cdbb'], frame: '#C9A24A', plinth: '#1E2A2B', awning: ['#9DBFA6', '#F6F2E6'], sign: ['#9DBFA6', '#1E2A2B', '#C9A24A'] },
  ],
  court: [
    { field: '#D9D2C2', band: '#4F6B3F', runner: '#9DBFA6', slab: '#F6F2E6', rail: '#C9A24A', ceilA: '#FFF6E0', ceilB: '#fffbf0', sky: '#fffaf0', ground: '#ddd6c6', stall: '#9DBFA6' },
    { field: '#e2dccd', band: '#1E2A2B', runner: '#4F6B3F', slab: '#F6F2E6', rail: '#1E2A2B', ceilA: '#FFF6E0', ceilB: '#f2f6ea', sky: '#fbfaf2', ground: '#d9d2c2', stall: '#4F6B3F' },
  ],
  felt: ['#9DBFA6', '#4F6B3F', '#d8d0b8', '#7d9a86'], lantern: ['#FFF6E0', '#fff0c8', '#e8f4e0'], cloth: ['#9DBFA6', '#F6F2E6', '#4F6B3F'], flags: ['#9DBFA6', '#F6F2E6', '#E8C35A', '#4F6B3F'],
  street: { floor: 'terrazzo', runnerMat: 'pattern', courtFloor: 'terrazzo', surf: 'tile', beam: '#4F6B3F', rivet: '#2f4226', ceiling: '#ece6d6', stringer: '#c8c0aa', border: '#4F6B3F', brass: '#C9A24A', cord: '#F6F2E6', shade: '#4F6B3F',
    K: 3500, power: 19, range: 7.5, glowSky: '#fff4e0', glowGround: '#d8cfb8', glow: 0.24, field: ['#D9D2C2', '#ddd6c6'], runner: ['#9DBFA6'], band: '#4F6B3F',
    baffles: true, cloth: false, bunting: false, festive: false, lanterns: false },
  lamp: { K: 500, power: 1.15 },
};

// The Middlings: plainly ordinary. Lit ivory, celadon awnings striped with ivory, terrazzo, brass plates, 3,500 K high and even.
export const MIDDLING = {
  fin: BASE_LOOK.fin.concat([
    { mat: 'tile', tint: '#F6F2E6', dado: { h: 1.2, mat: 'tile', tint: '#4F6B3F' }, trim: '#C9A24A', door: '#D9476E', curtain: '#9DBFA6' },
    { mat: 'plaster', tint: '#f2ecdc', dado: { h: 1.0, mat: 'tile', tint: '#9DBFA6' }, trim: '#C9A24A', door: '#2AA596', curtain: '#E8C35A' },
  ]),
  shop: BASE_LOOK.shop.concat([
    { wall: '#e9efe6', dado: '#4F6B3F', floor: ['terrazzo', '#D9D2C2'], frame: '#1E2A2B', plinth: '#4F6B3F', awning: ['#E8644A', '#F6F2E6'], sign: ['#15191C', '#F6F2E6', '#E8644A'] },
  ]),
  court: BASE_LOOK.court,
  felt: BASE_LOOK.felt, lantern: BASE_LOOK.lantern, cloth: BASE_LOOK.cloth, flags: BASE_LOOK.flags,
  street: Object.assign({}, BASE_LOOK.street, { floor: 'terrazzo', runnerMat: 'tile', courtFloor: 'terrazzo', surf: 'tile' }),
  lamp: { K: 500, power: 1.15 },
};

// The Dims: the flats nobody bid for. Limewash and worn umber, old tile chipped to the plaster, washing across the
// street on lines from door to door, patched ceilings, 2,700 K at living-room level, which Lovage calls dim.
export const DIMS = {
  fin: [
    { mat: 'plaster', tint: '#E4DAC2', dado: { h: 1.1, mat: 'tile', tint: '#5f7650' }, trim: '#6E5034', door: '#6E5034', curtain: '#c8a878' },
    { mat: 'plaster', tint: '#d8ccb0', dado: { h: 1.0, mat: 'planks', tint: '#6E5034' }, trim: '#8a7458', door: '#3d5a7a', curtain: '#E4DAC2' },
    { mat: 'paint', tint: '#c9b89a', dado: { h: 1.1, mat: 'tile', tint: '#E4DAC2' }, trim: '#4F6B3F', door: '#4F6B3F', curtain: '#a8806a' },
    { mat: 'plaster', tint: '#E4DAC2', dado: { h: 0.9, mat: 'paint', tint: '#6E5034' }, trim: '#E4DAC2', door: '#7a3a2a', curtain: '#4F6B3F' },
    { mat: 'block', tint: '#d6cbb2', dado: null, trim: '#6E5034', door: '#2f4a5a', curtain: '#d9b884' },
  ],
  shop: [
    { wall: '#E4DAC2', dado: '#6E5034', floor: ['planks', '#8a6a48'], frame: '#6E5034', plinth: '#4a3826', awning: ['#4F6B3F', '#E4DAC2'], sign: ['#6E5034', '#E4DAC2', '#c8a060'] },
    { wall: '#d8ccb0', dado: '#4F6B3F', floor: ['tile', '#b8ab90'], frame: '#3d5a7a', plinth: '#3a3026', awning: ['#3d5a7a', '#E4DAC2'], sign: ['#2F3A3D', '#E4DAC2', '#a8806a'] },
    { wall: '#e0d4b8', dado: '#7a3a2a', floor: ['planks', '#9a7a58'], frame: '#4a3826', plinth: '#6E5034', awning: ['#6E5034', '#d8ccb0'], sign: ['#4a3826', '#f0e4c8', '#4F6B3F'] },
  ],
  court: [
    { field: '#bfb49e', band: '#4F6B3F', runner: '#8a7458', slab: '#d8ccb0', rail: '#6E5034', ceilA: '#f6e4c0', ceilB: '#e8cfa0', sky: '#f4e2c0', ground: '#c4b498', stall: '#6E5034' },
    { field: '#c8bca4', band: '#6E5034', runner: '#3d5a7a', slab: '#E4DAC2', rail: '#4a3826', ceilA: '#f2e0bc', ceilB: '#ddc49a', sky: '#efdcb8', ground: '#bcae94', stall: '#4F6B3F' },
  ],
  felt: ['#6E5034', '#4F6B3F', '#8a7458', '#3d5a7a'], lantern: ['#ffd8a0', '#ffc880'],
  cloth: ['#E4DAC2', '#6E5034', '#4F6B3F', '#3d5a7a', '#c8a878', '#F6F2E6', '#a8806a'], flags: ['#6E5034', '#4F6B3F', '#E4DAC2'],
  street: { floor: 'tile', runnerMat: 'rush', courtFloor: 'block', surf: 'tile', beam: '#5a4632', rivet: '#3a2c20', ceiling: '#bdb098', stringer: '#8a7c66', border: '#4F6B3F', brass: '#9a8250', cord: '#c8bca4', shade: '#6E5034',
    K: 2700, power: 9.5, range: 6.5, glowSky: '#f0d8b0', glowGround: '#8a7458', glow: 0.11, field: ['#bfb49e', '#b8ac94', '#c6baa0'], runner: ['#8a7458', '#7a6a50'], band: '#4F6B3F',
    baffles: true, cloth: true, bunting: false, festive: false, lanterns: false },
  lamp: { K: -250, power: 0.8 },
};

// The Gilt: where money went up. Lit ivory and gilt, ink lacquer, carpet, brass polished daily, 4,000 K and brightest of all.
export const GILT = {
  fin: [
    { mat: 'paint', tint: '#F6F2E6', dado: { h: 1.0, mat: 'wood', tint: '#1E2A2B' }, trim: '#E8C35A', door: '#1E2A2B', curtain: '#F6F2E6' },
    { mat: 'plaster', tint: '#faf6ec', dado: { h: 1.1, mat: 'paint', tint: '#1E2A2B' }, trim: '#C9A24A', door: '#1E2A2B', curtain: '#D9502E' },
    { mat: 'paint', tint: '#f0e8d4', dado: { h: 0.9, mat: 'wood', tint: '#2a3436' }, trim: '#E8C35A', door: '#4F6B3F', curtain: '#E8C35A' },
    { mat: 'tile', tint: '#F6F2E6', dado: { h: 1.2, mat: 'terrazzo', tint: '#d9d2c2' }, trim: '#1E2A2B', door: '#15191C', curtain: '#9DBFA6' },
    { mat: 'paint', tint: '#e9e2cf', dado: { h: 1.0, mat: 'wood', tint: '#1E2A2B' }, trim: '#E8C35A', door: '#D9502E', curtain: '#F6F2E6' },
  ],
  shop: [
    { wall: '#F6F2E6', dado: '#1E2A2B', floor: ['carpet', '#2c3a3b'], frame: '#1E2A2B', plinth: '#15191C', awning: ['#1E2A2B', '#E8C35A'], sign: ['#15191C', '#E8C35A', '#F6F2E6'] },
    { wall: '#faf6ec', dado: '#C9A24A', floor: ['terrazzo', '#e4ddcc'], frame: '#C9A24A', plinth: '#1E2A2B', awning: ['#F6F2E6', '#E8C35A'], sign: ['#1E2A2B', '#F6F2E6', '#E8C35A'] },
    { wall: '#efe7d2', dado: '#D9502E', floor: ['carpet', '#7a2a22'], frame: '#1E2A2B', plinth: '#1E2A2B', awning: ['#D9502E', '#F6F2E6'], sign: ['#15191C', '#E8C35A', '#D9502E'] },
  ],
  court: [
    { field: '#e8e2d4', band: '#E8C35A', runner: '#1E2A2B', slab: '#faf6ec', rail: '#C9A24A', ceilA: '#ffffff', ceilB: '#f4f8ff', sky: '#fbfdff', ground: '#e2dccd', stall: '#1E2A2B' },
    { field: '#ece6d8', band: '#1E2A2B', runner: '#D9502E', slab: '#F6F2E6', rail: '#E8C35A', ceilA: '#FFF6E0', ceilB: '#f8f4ea', sky: '#fffdf6', ground: '#e6e0d0', stall: '#C9A24A' },
  ],
  felt: ['#1E2A2B', '#F6F2E6', '#9DBFA6', '#D9502E'], lantern: ['#fff8ea', '#ffffff'], cloth: ['#F6F2E6', '#E8C35A'], flags: ['#E8C35A', '#F6F2E6', '#1E2A2B'],
  street: { floor: 'stone', runnerMat: 'carpet', courtFloor: 'stone', surf: 'stone', beam: '#1E2A2B', rivet: '#C9A24A', ceiling: '#f4efe2', stringer: '#d8cfb8', border: '#1E2A2B', brass: '#E8C35A', cord: '#E8C35A', shade: '#1E2A2B',
    K: 4000, power: 22, range: 7.5, glowSky: '#fdfaf2', glowGround: '#e8dcc0', glow: 0.28, field: ['#ece6d8', '#e8e2d4'], runner: ['#2c3a3b', '#7a2a22'], band: '#E8C35A',
    baffles: false, cloth: false, bunting: false, festive: false, lanterns: false },
  lamp: { K: 1000, power: 1.25 },
};

// The Lot Streets: the people who make the auction and may not bid. Chalk-slate fronts with gilt numerals, lovage-green
// doors, felt on the hall doors, boards lit hard from above at 3,200 K: bright pools and dark between.
export const LOTS = {
  fin: [
    { mat: 'slate', tint: '#2F3A3D', dado: { h: 1.0, mat: 'wood', tint: '#4F6B3F' }, trim: '#E8C35A', door: '#4F6B3F', curtain: '#E8C35A' },
    { mat: 'panel', tint: '#2F3A3D', dado: { h: 1.1, mat: 'paint', tint: '#15191C' }, trim: '#C9A24A', door: '#4F6B3F', curtain: '#F6F2E6' },
    { mat: 'plaster', tint: '#E4DAC2', dado: { h: 1.2, mat: 'slate', tint: '#2F3A3D' }, trim: '#4F6B3F', door: '#4F6B3F', curtain: '#9DBFA6' },
    { mat: 'paint', tint: '#3a4a44', dado: { h: 1.0, mat: 'felt', tint: '#4F6B3F' }, trim: '#E8C35A', door: '#1E2A2B', curtain: '#E8C35A' },
    { mat: 'slate', tint: '#384548', dado: null, trim: '#F6F2E6', door: '#4F6B3F', curtain: '#E4DAC2' },
  ],
  shop: [
    { wall: '#E4DAC2', dado: '#2F3A3D', floor: ['terrazzo', '#b8b2a2'], frame: '#2F3A3D', plinth: '#15191C', awning: ['#4F6B3F', '#E4DAC2'], sign: ['#2F3A3D', '#E8C35A', '#F6F2E6'] },
    { wall: '#d9d2c2', dado: '#4F6B3F', floor: ['planks', '#7a6a52'], frame: '#15191C', plinth: '#2F3A3D', awning: ['#2F3A3D', '#E8C35A'], sign: ['#15191C', '#F6F2E6', '#E8C35A'] },
    { wall: '#e8e0cc', dado: '#15191C', floor: ['tile', '#a8a294'], frame: '#4F6B3F', plinth: '#2F3A3D', awning: ['#4F6B3F', '#2F3A3D'], sign: ['#4F6B3F', '#E8C35A', '#F6F2E6'] },
  ],
  court: [
    { field: '#a8a294', band: '#2F3A3D', runner: '#4F6B3F', slab: '#d9d2c2', rail: '#15191C', ceilA: '#fff0d0', ceilB: '#e8dcc0', sky: '#f4ead4', ground: '#b0aa9c', stall: '#2F3A3D' },
    { field: '#b0aa9c', band: '#E8C35A', runner: '#2F3A3D', slab: '#E4DAC2', rail: '#4F6B3F', ceilA: '#fff2d8', ceilB: '#efe0c0', sky: '#f8eedc', ground: '#a8a294', stall: '#4F6B3F' },
  ],
  felt: ['#4F6B3F', '#2F3A3D', '#1E2A2B', '#6b7f5a'], lantern: ['#ffe8b8', '#fff0d0'], cloth: ['#2F3A3D', '#4F6B3F'], flags: ['#E8C35A', '#2F3A3D', '#4F6B3F'],
  street: { floor: 'slate', runnerMat: 'stripe', courtFloor: 'slate', surf: 'stone', beam: '#2F3A3D', rivet: '#15191C', ceiling: '#5a6466', stringer: '#3a4446', border: '#2F3A3D', brass: '#C9A24A', cord: '#E4DAC2', shade: '#15191C',
    K: 3200, power: 20, range: 5.5, glowSky: '#d8cfb8', glowGround: '#6a6458', glow: 0.09, field: ['#b0aa9c', '#a8a294'], runner: ['#2F3A3D'], band: '#E8C35A',
    baffles: true, cloth: false, bunting: false, festive: false, lanterns: false },
  lamp: { K: 200, power: 1.1 },
};

// The Shift Rows: the other side of the day. Limewash with vermilion stripes and berth numbers, deckplate floors,
// crew grey, 3,000 K lamps that never go off.
export const SHIFT = {
  fin: [
    { mat: 'block', tint: '#E4DAC2', dado: { h: 1.0, mat: 'panel', tint: '#D9502E' }, trim: '#3A4A52', door: '#3A4A52', curtain: '#262a2e' },
    { mat: 'plaster', tint: '#dcd2bc', dado: { h: 1.1, mat: 'panel', tint: '#3A4A52' }, trim: '#D9502E', door: '#D9502E', curtain: '#1E2A2B' },
    { mat: 'panel', tint: '#c8c4b8', dado: { h: 0.4, mat: 'paint', tint: '#D9502E' }, trim: '#3A4A52', door: '#2f3a42', curtain: '#3A4A52' },
    { mat: 'block', tint: '#d6d0c0', dado: { h: 1.0, mat: 'paint', tint: '#5a6670' }, trim: '#F6F2E6', door: '#3A4A52', curtain: '#262a2e' },
    { mat: 'plaster', tint: '#E4DAC2', dado: { h: 1.2, mat: 'tile', tint: '#3A4A52' }, trim: '#D9502E', door: '#15191C', curtain: '#D9502E' },
  ],
  shop: [
    { wall: '#E4DAC2', dado: '#D9502E', floor: ['deckplate', '#8c8e88'], frame: '#3A4A52', plinth: '#2f3a42', awning: ['#D9502E', '#E4DAC2'], sign: ['#15191C', '#F6F2E6', '#D9502E'] },
    { wall: '#d8d2c2', dado: '#3A4A52', floor: ['concrete', '#9a9890'], frame: '#15191C', plinth: '#3A4A52', awning: ['#3A4A52', '#E4DAC2'], sign: ['#3A4A52', '#F6F2E6', '#D9502E'] },
    { wall: '#e0dacb', dado: '#5a6670', floor: ['speckle', '#7a7c78'], frame: '#D9502E', plinth: '#2f3a42', awning: ['#D9502E', '#3A4A52'], sign: ['#D9502E', '#F6F2E6', '#15191C'] },
  ],
  court: [
    { field: '#9a9890', band: '#D9502E', runner: '#3A4A52', slab: '#c8c4b8', rail: '#3A4A52', ceilA: '#f4f0e4', ceilB: '#e4e6e4', sky: '#f0eee6', ground: '#a4a29a', stall: '#D9502E' },
    { field: '#8c8e88', band: '#3A4A52', runner: '#D9502E', slab: '#d6d0c0', rail: '#D9502E', ceilA: '#f2ece0', ceilB: '#dfe2e2', sky: '#eeece4', ground: '#9a9890', stall: '#3A4A52' },
  ],
  felt: ['#3A4A52', '#5a6670', '#D9502E', '#2f3a42'], lantern: ['#fff0d8'], cloth: ['#262a2e', '#3A4A52'], flags: ['#D9502E', '#E4DAC2', '#3A4A52'],
  street: { floor: 'concrete', runnerMat: 'deckplate', courtFloor: 'concrete', surf: 'metal', beam: '#3A4A52', rivet: '#232c32', ceiling: '#a8a8a0', stringer: '#7a7c78', border: '#D9502E', brass: '#8a9096', cord: '#c8c4b8', shade: '#D9502E',
    K: 3000, power: 16, range: 7, glowSky: '#f0ece0', glowGround: '#7a7c78', glow: 0.15, field: ['#9a9890', '#8c8e88'], runner: ['#D9502E'], band: '#D9502E',
    baffles: false, cloth: false, bunting: false, festive: false, lanterns: false },
  lamp: { K: 100, power: 1.0 },
};

// The Rota blocks: the blocks that bid together and share by turn. Plain grey-green and chalk on limewash, an even
// 3,000 K, rota cards on doors.
export const ROTA = {
  fin: [
    { mat: 'block', tint: '#E4DAC2', dado: { h: 1.0, mat: 'paint', tint: '#6f7d6a' }, trim: '#F6F2E6', door: '#5f6e5c', curtain: '#d4d2c0' },
    { mat: 'plaster', tint: '#d4d2c0', dado: { h: 1.1, mat: 'tile', tint: '#8a9a84' }, trim: '#2F3A3D', door: '#2F3A3D', curtain: '#E4DAC2' },
    { mat: 'paint', tint: '#c8cbbd', dado: { h: 1.0, mat: 'slate', tint: '#2F3A3D' }, trim: '#E4DAC2', door: '#6f7d6a', curtain: '#9DBFA6' },
    { mat: 'plaster', tint: '#E4DAC2', dado: null, trim: '#6f7d6a', door: '#4a5a50', curtain: '#c8cbbd' },
  ],
  shop: [
    { wall: '#E4DAC2', dado: '#6f7d6a', floor: ['terrazzo', '#c4c2b2'], frame: '#2F3A3D', plinth: '#5f6e5c', awning: ['#8a9a84', '#E4DAC2'], sign: ['#2F3A3D', '#E4DAC2', '#9DBFA6'] },
    { wall: '#d8d6c6', dado: '#2F3A3D', floor: ['tile', '#bcbaa8'], frame: '#6f7d6a', plinth: '#2F3A3D', awning: ['#6f7d6a', '#d8d6c6'], sign: ['#6f7d6a', '#F6F2E6', '#2F3A3D'] },
    { wall: '#e2e0d0', dado: '#8a9a84', floor: ['terrazzo', '#c8c6b6'], frame: '#4a5a50', plinth: '#4a5a50', awning: ['#2F3A3D', '#E4DAC2'], sign: ['#2F3A3D', '#F6F2E6', '#8a9a84'] },
  ],
  court: [
    { field: '#c4c2b2', band: '#6f7d6a', runner: '#8a9a84', slab: '#E4DAC2', rail: '#2F3A3D', ceilA: '#f6f4e8', ceilB: '#e8ecdf', sky: '#f4f4ea', ground: '#c8c6b6', stall: '#6f7d6a' },
    { field: '#bcbaa8', band: '#2F3A3D', runner: '#6f7d6a', slab: '#d8d6c6', rail: '#6f7d6a', ceilA: '#f4f2e6', ceilB: '#e4e8da', sky: '#f2f2e8', ground: '#c0beae', stall: '#2F3A3D' },
  ],
  felt: ['#6f7d6a', '#8a9a84', '#2F3A3D', '#a8ac98'], lantern: ['#fff2dc'], cloth: ['#8a9a84', '#E4DAC2'], flags: ['#6f7d6a', '#E4DAC2', '#2F3A3D'],
  street: { floor: 'block', runnerMat: 'tile', courtFloor: 'block', surf: 'stone', beam: '#6f7d6a', rivet: '#4a5448', ceiling: '#cfd1c4', stringer: '#a8ac9c', border: '#6f7d6a', brass: '#a8a48a', cord: '#E4DAC2', shade: '#6f7d6a',
    K: 3000, power: 15, range: 8.5, glowSky: '#f4f2e6', glowGround: '#a8ac9c', glow: 0.21, field: ['#c4c2b2', '#c8c6b6'], runner: ['#8a9a84'], band: '#6f7d6a',
    baffles: true, cloth: false, bunting: false, festive: false, lanterns: false },
  lamp: { K: 100, power: 1.0 },
};
