// Dulse's looks: the drum's base and each region's (src/world/look.js for the shape of a look).
// Flour white, broth gold and kettle dark, with the sea-green of tank glass and the gold of the cutters' oilskin.
// No teal, brick red, ochre or warm plaster (Chervil's), no bronze or violet (Carillon), no harbour blue (Squall).
// Palette from content/drums/dulse.md, section 2:
//   flour #ECE4D2 · strand #F4E8C8 · broth gold #E7C27A · steep #7A5A2C · kettle #211A10 · fold navy #262E46
//   tank green #2F5D4E · kelp noodle #D2D8A8 · oilskin #C99A2E · apron blue #4A6D8C · claret #8A2A30
//   peg ash #A98458 · salt #B9B4A8 · window glow #FFD9A0 · salt grey #9C978C

// The drum's own base: flour, kettle and broth gold, for anything built by hand (the station, the cab lobbies).
export const BASE_LOOK = {
  fin: [
    { mat: 'plaster', tint: '#ECE4D2', dado: { h: 1.0, mat: 'paint', tint: '#7A5A2C' }, trim: '#211A10', door: '#7A5A2C', curtain: '#F4E8C8' },
    { mat: 'paint', tint: '#F4E8C8', dado: { h: 1.1, mat: 'tile', tint: '#211A10' }, trim: '#E7C27A', door: '#211A10', curtain: '#ECE4D2' },
    { mat: 'plaster', tint: '#E6DECB', dado: null, trim: '#7A5A2C', door: '#262E46', curtain: '#E7C27A' },
    { mat: 'block', tint: '#ECE4D2', dado: { h: 1.0, mat: 'wood', tint: '#A98458' }, trim: '#211A10', door: '#8A2A30', curtain: '#F4E8C8' },
  ],
  shop: [
    { wall: '#ECE4D2', dado: '#7A5A2C', floor: ['terrazzo', '#B9B4A8'], frame: '#211A10', plinth: '#7A5A2C', awning: ['#D2D8A8', '#F4E8C8'], sign: ['#211A10', '#E7C27A', '#F4E8C8'] },
    { wall: '#F4E8C8', dado: '#211A10', floor: ['speckle', '#B9B4A8'], frame: '#211A10', plinth: '#211A10', awning: ['#E7C27A', '#F4E8C8'], sign: ['#211A10', '#F4E8C8', '#E7C27A'] },
    { wall: '#E6DECB', dado: '#262E46', floor: ['planks', '#A98458'], frame: '#262E46', plinth: '#262E46', awning: ['#262E46', '#F4E8C8'], sign: ['#262E46', '#F4E8C8', '#E7C27A'] },
  ],
  court: [
    { field: '#B9B4A8', band: '#7A5A2C', runner: '#E7C27A', slab: '#ECE4D2', rail: '#211A10', ceilA: '#FFF6DF', ceilB: '#F6EBD0', sky: '#FFF4E0', ground: '#B9B4A8', stall: '#7A5A2C' },
    { field: '#C4BFB2', band: '#211A10', runner: '#7A5A2C', slab: '#F4E8C8', rail: '#211A10', ceilA: '#FFF8EC', ceilB: '#FFEACC', sky: '#FFF6E8', ground: '#BCB6A8', stall: '#211A10' },
  ],
  felt: ['#7A5A2C', '#211A10', '#E7C27A', '#9C978C'],
  lantern: ['#E7C27A', '#FFD9A0', '#F4E8C8'],
  cloth: ['#F4E8C8', '#ECE4D2', '#D2D8A8', '#E7C27A', '#4A6D8C', '#8A2A30'],
  flags: ['#E7C27A', '#F4E8C8', '#211A10', '#8A2A30'],
  street: { floor: 'terrazzo', runnerMat: 'stripe', courtFloor: 'terrazzo', surf: 'stone',
    beam: '#211A10', rivet: '#14100A', ceiling: '#E6DECB', stringer: '#A98458', border: '#7A5A2C', brass: '#E7C27A', cord: '#F4E8C8', shade: '#211A10',
    K: 3200, power: 14, glowSky: '#FFF0D4', glowGround: '#B0A488', field: ['#B9B4A8', '#C4BFB2'], runner: ['#7A5A2C', '#E7C27A'], band: '#211A10',
    baffles: false, bunting: false, cloth: true, lanterns: false, festive: false },
  lamp: { K: 0, power: 1.0 },
};

// Window courts: flour walls, fold-navy doors and gallery rails, claret in a few doors, washing across the corners.
// 2,900 K at about 170 lux: the windows at supper light the court more than the lamps do.
export const WINDOWS = {
  fin: [
    { mat: 'plaster', tint: '#ECE4D2', dado: { h: 1.0, mat: 'paint', tint: '#262E46' }, trim: '#262E46', door: '#262E46', curtain: '#F4E8C8' },
    { mat: 'paint', tint: '#E6DEC9', dado: { h: 0.9, mat: 'tile', tint: '#262E46' }, trim: '#F4E8C8', door: '#8A2A30', curtain: '#FFD9A0' },
    { mat: 'plaster', tint: '#F0E9D8', dado: null, trim: '#262E46', door: '#262E46', curtain: '#ECE4D2' },
    { mat: 'block', tint: '#E2DACA', dado: { h: 1.1, mat: 'panel', tint: '#2E3752' }, trim: '#ECE4D2', door: '#1E2438', curtain: '#E7C27A' },
    { mat: 'paint', tint: '#ECE4D2', dado: { h: 1.0, mat: 'wood', tint: '#A98458' }, trim: '#262E46', door: '#4A6D8C', curtain: '#F4E8C8' },
  ],
  shop: [
    { wall: '#ECE4D2', dado: '#262E46', floor: ['terrazzo', '#B9B4A8'], frame: '#262E46', plinth: '#262E46', awning: ['#262E46', '#F4E8C8'], sign: ['#262E46', '#F4E8C8', '#E7C27A'] },
    { wall: '#F0E9D8', dado: '#8A2A30', floor: ['speckle', '#B9B4A8'], frame: '#1E2438', plinth: '#262E46', awning: ['#D2D8A8', '#F4E8C8'], sign: ['#211A10', '#E7C27A', '#8A2A30'] },
    { wall: '#E6DEC9', dado: '#262E46', floor: ['planks', '#A98458'], frame: '#262E46', plinth: '#8A2A30', awning: ['#F4E8C8', '#262E46'], sign: ['#262E46', '#FFD9A0', '#F4E8C8'] },
    { wall: '#ECE4D2', dado: '#4A6D8C', floor: ['terrazzo', '#C4BFB2'], frame: '#262E46', plinth: '#4A6D8C', awning: ['#4A6D8C', '#F4E8C8'], sign: ['#211A10', '#F4E8C8', '#4A6D8C'] },
  ],
  court: [
    { field: '#B9B4A8', band: '#262E46', runner: '#8A2A30', slab: '#ECE4D2', rail: '#262E46', ceilA: '#FFF6DF', ceilB: '#FFE6BC', sky: '#FFF2D8', ground: '#B9B4A8', stall: '#262E46' },
    { field: '#C4BFB2', band: '#1E2438', runner: '#262E46', slab: '#F0E9D8', rail: '#262E46', ceilA: '#FFF8E8', ceilB: '#FFDDA8', sky: '#FFF0D0', ground: '#BCB6A8', stall: '#8A2A30' },
  ],
  felt: ['#262E46', '#ECE4D2', '#8A2A30', '#4A6D8C'],
  lantern: ['#FFD9A0', '#E7C27A', '#F4E8C8'],
  cloth: ['#F4E8C8', '#ECE4D2', '#FFFFFF', '#4A6D8C', '#262E46', '#8A2A30', '#D2D8A8', '#E7C27A'],
  flags: ['#262E46', '#F4E8C8', '#8A2A30'],
  street: { floor: 'terrazzo', runnerMat: 'stripe', courtFloor: 'tile', surf: 'tile',
    beam: '#262E46', rivet: '#1A2033', ceiling: '#E2DACA', stringer: '#9C978C', border: '#262E46', brass: '#E7C27A', cord: '#F4E8C8', shade: '#262E46',
    K: 2900, power: 13, glowSky: '#FFE2B0', glowGround: '#9C8E78', field: ['#B9B4A8', '#C4BFB2'], runner: ['#262E46', '#8A2A30'], band: '#262E46',
    baffles: false, bunting: false, cloth: true, lanterns: false, festive: false },
  lamp: { K: -150, power: 1.0 },
};

// Wallside quarters: flour on everything, steep dados, strand on pegs at the doors, peg-ash rails.
// The brightest and coldest streets in the drum, 3,800 K at about 260 lux: a strand has to be seen to be pulled.
export const WALLSIDE = {
  fin: [
    { mat: 'plaster', tint: '#EEE8DA', dado: { h: 1.1, mat: 'wood', tint: '#7A5A2C' }, trim: '#A98458', door: '#7A5A2C', curtain: '#F4E8C8' },
    { mat: 'plaster', tint: '#F2EDE2', dado: { h: 1.0, mat: 'paint', tint: '#7A5A2C' }, trim: '#F4E8C8', door: '#5E4420', curtain: '#ECE4D2' },
    { mat: 'block', tint: '#E8E1D0', dado: { h: 1.2, mat: 'tile', tint: '#A98458' }, trim: '#7A5A2C', door: '#A98458', curtain: '#F4E8C8' },
    { mat: 'paint', tint: '#F4E8C8', dado: { h: 1.0, mat: 'wood', tint: '#5E4420' }, trim: '#211A10', door: '#7A5A2C', curtain: '#E7C27A' },
    { mat: 'plaster', tint: '#ECE4D2', dado: null, trim: '#A98458', door: '#211A10', curtain: '#F4E8C8' },
  ],
  shop: [
    { wall: '#F2EDE2', dado: '#7A5A2C', floor: ['planks', '#C8AE84'], frame: '#5E4420', plinth: '#7A5A2C', awning: ['#F4E8C8', '#A98458'], sign: ['#211A10', '#F4E8C8', '#E7C27A'] },
    { wall: '#EEE8DA', dado: '#A98458', floor: ['terrazzo', '#D0C8B6'], frame: '#7A5A2C', plinth: '#5E4420', awning: ['#A98458', '#ECE4D2'], sign: ['#7A5A2C', '#F4E8C8', '#211A10'] },
    { wall: '#F4E8C8', dado: '#211A10', floor: ['planks', '#A98458'], frame: '#211A10', plinth: '#7A5A2C', awning: ['#ECE4D2', '#7A5A2C'], sign: ['#211A10', '#E7C27A', '#A98458'] },
  ],
  court: [
    { field: '#D8D0BE', band: '#7A5A2C', runner: '#A98458', slab: '#F2EDE2', rail: '#5E4420', ceilA: '#FFFFFF', ceilB: '#F4F2EA', sky: '#F8F6F0', ground: '#CFC7B4', stall: '#7A5A2C' },
    { field: '#E0D8C6', band: '#A98458', runner: '#7A5A2C', slab: '#EEE8DA', rail: '#211A10', ceilA: '#FFFFFF', ceilB: '#EEF0EC', sky: '#F6F6F2', ground: '#D4CCBA', stall: '#A98458' },
  ],
  felt: ['#7A5A2C', '#A98458', '#ECE4D2'],
  lantern: ['#F4F2EA', '#F4E8C8'],
  cloth: ['#F4E8C8', '#ECE4D2', '#A98458', '#7A5A2C'],
  flags: ['#F4E8C8', '#7A5A2C', '#A98458'],
  street: { floor: 'concrete', runnerMat: 'block', courtFloor: 'stone', surf: 'stone',
    beam: '#5E4420', rivet: '#3A2A14', ceiling: '#F2EDE2', stringer: '#A98458', border: '#7A5A2C', brass: '#C8B48A', cord: '#F4E8C8', shade: '#7A5A2C',
    K: 3800, power: 20, glowSky: '#F6F4EE', glowGround: '#C8BCA0', field: ['#D8D0BE', '#CFC7B4'], runner: ['#A98458', '#7A5A2C'], band: '#5E4420',
    baffles: false, bunting: false, cloth: false, lanterns: false, festive: false },
  lamp: { K: 600, power: 1.15 },
};

// Own-pot quarters: claret doors, steep handles, salt floors, almost no strand; a steam hood over every door.
// Dim and warm, 2,800 K at about 150 lux, with a line of light under each door. Felt in the streets: nothing through
// walls after ten.
export const OWNPOT = {
  fin: [
    { mat: 'plaster', tint: '#B9B4A8', dado: { h: 1.0, mat: 'tile', tint: '#7A5A2C' }, trim: '#8A2A30', door: '#8A2A30', curtain: '#9C978C' },
    { mat: 'paint', tint: '#C4BFB2', dado: { h: 1.1, mat: 'wood', tint: '#5A4020' }, trim: '#7A5A2C', door: '#8A2A30', curtain: '#B9B4A8' },
    { mat: 'block', tint: '#ADA89C', dado: null, trim: '#7A5A2C', door: '#6E2026', curtain: '#8A2A30' },
    { mat: 'plaster', tint: '#C9C3B6', dado: { h: 0.9, mat: 'panel', tint: '#8A2A30' }, trim: '#9C978C', door: '#7A5A2C', curtain: '#9C978C' },
    { mat: 'paint', tint: '#B4AEA2', dado: { h: 1.0, mat: 'tile', tint: '#9C978C' }, trim: '#8A2A30', door: '#8A2A30', curtain: '#C4BFB2' },
  ],
  shop: [
    { wall: '#C4BFB2', dado: '#8A2A30', floor: ['terrazzo', '#9C978C'], frame: '#5A2026', plinth: '#8A2A30', awning: ['#8A2A30', '#B9B4A8'], sign: ['#5A2026', '#E7C27A', '#B9B4A8'] },
    { wall: '#B9B4A8', dado: '#7A5A2C', floor: ['tile', '#9C978C'], frame: '#211A10', plinth: '#7A5A2C', awning: ['#9C978C', '#8A2A30'], sign: ['#211A10', '#C4BFB2', '#8A2A30'] },
    { wall: '#C9C3B6', dado: '#5A4020', floor: ['planks', '#7A5A2C'], frame: '#5A4020', plinth: '#8A2A30', awning: ['#7A5A2C', '#C4BFB2'], sign: ['#8A2A30', '#ECE4D2', '#211A10'] },
  ],
  court: [
    { field: '#9C978C', band: '#8A2A30', runner: '#7A5A2C', slab: '#B9B4A8', rail: '#5A4020', ceilA: '#F4EEE4', ceilB: '#E8D8C8', sky: '#EDE6DA', ground: '#A6A196', stall: '#8A2A30' },
    { field: '#A6A196', band: '#7A5A2C', runner: '#8A2A30', slab: '#C4BFB2', rail: '#211A10', ceilA: '#F2ECE0', ceilB: '#E4D4C4', sky: '#EAE2D6', ground: '#9C978C', stall: '#7A5A2C' },
  ],
  felt: ['#8A2A30', '#9C978C', '#7A5A2C', '#5A2026'],
  lantern: ['#FFD9A0', '#E7C27A'],
  cloth: ['#8A2A30', '#9C978C', '#B9B4A8', '#7A5A2C'],
  flags: ['#8A2A30', '#B9B4A8'],
  street: { floor: 'terrazzo', runnerMat: 'tile', courtFloor: 'stone', surf: 'stone',
    beam: '#5A2026', rivet: '#3A1418', ceiling: '#B4AEA2', stringer: '#9C978C', border: '#8A2A30', brass: '#A98458', cord: '#B9B4A8', shade: '#8A2A30',
    K: 2800, power: 11.5, glowSky: '#F0D8B8', glowGround: '#8A7A6A', field: ['#9C978C', '#A6A196'], runner: ['#8A2A30', '#7A5A2C'], band: '#5A2026',
    baffles: true, bunting: false, cloth: false, lanterns: false, festive: false },
  lamp: { K: -200, power: 0.9 },
};

// Tank quarters: tank-green doors and dados, kelp-noodle awnings, gold oilskin hung by the doors, the court tanks
// throwing green light down the avenue. 3,400 K at about 200 lux, and green-gold lanterns.
export const TANKS = {
  fin: [
    { mat: 'plaster', tint: '#D2D8A8', dado: { h: 1.1, mat: 'tile', tint: '#2F5D4E' }, trim: '#2F5D4E', door: '#2F5D4E', curtain: '#C99A2E' },
    { mat: 'paint', tint: '#DCE0BC', dado: { h: 1.0, mat: 'panel', tint: '#2F5D4E' }, trim: '#C99A2E', door: '#24493D', curtain: '#D2D8A8' },
    { mat: 'concrete', tint: '#C8CCB0', dado: { h: 1.2, mat: 'tile', tint: '#C99A2E' }, trim: '#2F5D4E', door: '#2F5D4E', curtain: '#ECE4D2' },
    { mat: 'block', tint: '#D8DCC0', dado: null, trim: '#2F5D4E', door: '#C99A2E', curtain: '#2F5D4E' },
    { mat: 'plaster', tint: '#CDD3A6', dado: { h: 1.0, mat: 'paint', tint: '#24493D' }, trim: '#ECE4D2', door: '#2F5D4E', curtain: '#C99A2E' },
  ],
  shop: [
    { wall: '#D2D8A8', dado: '#2F5D4E', floor: ['tile', '#A8B4A4'], frame: '#24493D', plinth: '#2F5D4E', awning: ['#D2D8A8', '#F4E8C8'], sign: ['#2F5D4E', '#F4E8C8', '#C99A2E'] },
    { wall: '#DCE0BC', dado: '#C99A2E', floor: ['deckplate', '#8E9A8A'], frame: '#211A10', plinth: '#2F5D4E', awning: ['#C99A2E', '#D2D8A8'], sign: ['#211A10', '#E7C27A', '#2F5D4E'] },
    { wall: '#C8CCB0', dado: '#24493D', floor: ['speckle', '#9FB0A0'], frame: '#2F5D4E', plinth: '#C99A2E', awning: ['#2F5D4E', '#D2D8A8'], sign: ['#2F5D4E', '#D2D8A8', '#F4E8C8'] },
  ],
  court: [
    { field: '#9FB0A0', band: '#2F5D4E', runner: '#C99A2E', slab: '#D2D8A8', rail: '#24493D', ceilA: '#F0FFF4', ceilB: '#D8F0D8', sky: '#E8F6E8', ground: '#A8B4A4', stall: '#2F5D4E' },
    { field: '#A8B4A4', band: '#C99A2E', runner: '#2F5D4E', slab: '#DCE0BC', rail: '#2F5D4E', ceilA: '#F4FFF0', ceilB: '#E4F4D0', sky: '#EEF8E6', ground: '#A0AC9C', stall: '#C99A2E' },
  ],
  felt: ['#2F5D4E', '#C99A2E', '#D2D8A8'],
  lantern: ['#9FE0B0', '#D2E8A0', '#C99A2E'],
  cloth: ['#D2D8A8', '#F4E8C8', '#C99A2E', '#2F5D4E'],
  flags: ['#2F5D4E', '#C99A2E', '#D2D8A8'],
  street: { floor: 'tile', runnerMat: 'deckplate', courtFloor: 'slate', surf: 'tile',
    beam: '#24493D', rivet: '#163028', ceiling: '#D2D8A8', stringer: '#9FB0A0', border: '#2F5D4E', brass: '#C99A2E', cord: '#D2D8A8', shade: '#2F5D4E',
    K: 3400, power: 15.5, glowSky: '#E0F4DC', glowGround: '#7A9A80', field: ['#9FB0A0', '#A8B4A4'], runner: ['#2F5D4E', '#C99A2E'], band: '#24493D',
    baffles: false, bunting: false, cloth: true, lanterns: true, festive: false },
  lamp: { K: 300, power: 1.0 },
};

// The Landings: every colour, worst-matched and best-mended. Claret banners, apron blue, navy, door cloths in a dozen
// drums' patterns, small lamps strung across the avenue for festivals nobody else keeps. 3,000 K at about 190 lux.
export const LANDINGS = {
  fin: [
    { mat: 'plaster', tint: '#E6DCC6', dado: { h: 1.0, mat: 'pattern', tint: '#8A2A30' }, trim: '#4A6D8C', door: '#8A2A30', curtain: '#E7C27A' },
    { mat: 'paint', tint: '#DCD2BC', dado: { h: 1.1, mat: 'motif', tint: '#4A6D8C' }, trim: '#F4E8C8', door: '#4A6D8C', curtain: '#8A2A30' },
    { mat: 'plaster', tint: '#EDE3CE', dado: { h: 0.9, mat: 'tile', tint: '#262E46' }, trim: '#C99A2E', door: '#262E46', curtain: '#D2D8A8' },
    { mat: 'block', tint: '#D8CDB6', dado: null, trim: '#8A2A30', door: '#2F5D4E', curtain: '#4A6D8C' },
    { mat: 'paint', tint: '#E2D6BE', dado: { h: 1.0, mat: 'pattern', tint: '#C99A2E' }, trim: '#262E46', door: '#B0606A', curtain: '#F4E8C8' },
    { mat: 'plaster', tint: '#EAE0CA', dado: { h: 1.0, mat: 'motif', tint: '#7A5A2C' }, trim: '#4A6D8C', door: '#D9B86A', curtain: '#8A2A30' },
  ],
  shop: [
    { wall: '#E6DCC6', dado: '#8A2A30', floor: ['pattern', '#C4B8A0'], frame: '#262E46', plinth: '#8A2A30', awning: ['#8A2A30', '#E7C27A'], sign: ['#8A2A30', '#F4E8C8', '#E7C27A'] },
    { wall: '#DCD2BC', dado: '#4A6D8C', floor: ['planks', '#A98458'], frame: '#211A10', plinth: '#4A6D8C', awning: ['#4A6D8C', '#F4E8C8'], sign: ['#211A10', '#E7C27A', '#4A6D8C'] },
    { wall: '#EDE3CE', dado: '#2F5D4E', floor: ['mosaic', '#B9B4A8'], frame: '#262E46', plinth: '#C99A2E', awning: ['#D9B86A', '#262E46'], sign: ['#262E46', '#F4E8C8', '#B0606A'] },
    { wall: '#E2D6BE', dado: '#B0606A', floor: ['terrazzo', '#C4BFB2'], frame: '#8A2A30', plinth: '#262E46', awning: ['#B0606A', '#D2D8A8'], sign: ['#8A2A30', '#D2D8A8', '#F4E8C8'] },
  ],
  court: [
    { field: '#B9B4A8', band: '#8A2A30', runner: '#4A6D8C', slab: '#E6DCC6', rail: '#262E46', ceilA: '#FFF6E6', ceilB: '#FFE6CC', sky: '#FFF0DC', ground: '#B4AC9C', stall: '#8A2A30' },
    { field: '#C4BCA8', band: '#4A6D8C', runner: '#C99A2E', slab: '#EDE3CE', rail: '#8A2A30', ceilA: '#FFF8EA', ceilB: '#FFE0C0', sky: '#FFF2E0', ground: '#BCB2A0', stall: '#4A6D8C' },
  ],
  felt: ['#8A2A30', '#4A6D8C', '#262E46', '#C99A2E', '#B0606A'],
  lantern: ['#E7C27A', '#8A2A30', '#4A6D8C', '#D2D8A8', '#FFD9A0', '#D9B86A', '#B0606A'],
  cloth: ['#8A2A30', '#4A6D8C', '#D9B86A', '#2F5D4E', '#B0606A', '#262E46', '#E7C27A', '#D2D8A8'],
  flags: ['#8A2A30', '#4A6D8C', '#E7C27A', '#2F5D4E', '#D9B86A', '#B0606A', '#F4E8C8'],
  street: { floor: 'terrazzo', runnerMat: 'pattern', courtFloor: 'block', surf: 'stone',
    beam: '#262E46', rivet: '#1A2033', ceiling: '#DCD2BC', stringer: '#A98458', border: '#8A2A30', brass: '#E7C27A', cord: '#F4E8C8', shade: '#8A2A30',
    K: 3000, power: 14.5, glowSky: '#FFE0B8', glowGround: '#A08870', field: ['#B9B4A8', '#C4BCA8'], runner: ['#8A2A30', '#4A6D8C', '#C99A2E'], band: '#262E46',
    baffles: false, bunting: true, cloth: true, lanterns: true, festive: false },
  lamp: { K: -50, power: 1.0 },
};

// Long-table quarters: strand-cloth awnings, kettle lettering, broth-gold pass lamps over hall doors, salt floors.
// Clean and plain, 3,200 K at about 180 lux, even.
export const LONGTABLE = {
  fin: [
    { mat: 'plaster', tint: '#F4E8C8', dado: { h: 1.0, mat: 'paint', tint: '#211A10' }, trim: '#E7C27A', door: '#211A10', curtain: '#F4E8C8' },
    { mat: 'paint', tint: '#EFE4C8', dado: { h: 1.1, mat: 'tile', tint: '#B9B4A8' }, trim: '#211A10', door: '#3A2E1C', curtain: '#E7C27A' },
    { mat: 'plaster', tint: '#ECE2C6', dado: { h: 0.9, mat: 'wood', tint: '#7A5A2C' }, trim: '#F4E8C8', door: '#211A10', curtain: '#ECE4D2' },
    { mat: 'block', tint: '#F2E8CE', dado: null, trim: '#211A10', door: '#7A5A2C', curtain: '#F4E8C8' },
    { mat: 'paint', tint: '#E8DEC2', dado: { h: 1.0, mat: 'panel', tint: '#211A10' }, trim: '#B9B4A8', door: '#211A10', curtain: '#E7C27A' },
  ],
  shop: [
    { wall: '#F4E8C8', dado: '#211A10', floor: ['terrazzo', '#B9B4A8'], frame: '#211A10', plinth: '#211A10', awning: ['#F4E8C8', '#ECE4D2'], sign: ['#211A10', '#E7C27A', '#F4E8C8'] },
    { wall: '#EFE4C8', dado: '#7A5A2C', floor: ['mosaic', '#C4BFB2'], frame: '#211A10', plinth: '#7A5A2C', awning: ['#F4E8C8', '#E7C27A'], sign: ['#F4E8C8', '#211A10', '#E7C27A'] },
    { wall: '#ECE2C6', dado: '#B9B4A8', floor: ['planks', '#A98458'], frame: '#3A2E1C', plinth: '#211A10', awning: ['#ECE4D2', '#211A10'], sign: ['#211A10', '#F4E8C8', '#B9B4A8'] },
  ],
  court: [
    { field: '#B9B4A8', band: '#211A10', runner: '#E7C27A', slab: '#F4E8C8', rail: '#211A10', ceilA: '#FFFAEE', ceilB: '#FFF0D0', sky: '#FFF6E4', ground: '#B9B4A8', stall: '#211A10' },
    { field: '#C4BFB2', band: '#E7C27A', runner: '#211A10', slab: '#EFE4C8', rail: '#3A2E1C', ceilA: '#FFFCF4', ceilB: '#FFF4DC', sky: '#FFF8EC', ground: '#BCB6A8', stall: '#7A5A2C' },
  ],
  felt: ['#211A10', '#F4E8C8', '#E7C27A'],
  lantern: ['#E7C27A', '#FFD9A0'],
  cloth: ['#F4E8C8', '#ECE4D2', '#F4E8C8', '#E7C27A'],
  flags: ['#F4E8C8', '#211A10', '#E7C27A'],
  street: { floor: 'terrazzo', runnerMat: 'mosaic', courtFloor: 'mosaic', surf: 'tile',
    beam: '#211A10', rivet: '#14100A', ceiling: '#EFE4C8', stringer: '#B9B4A8', border: '#211A10', brass: '#E7C27A', cord: '#F4E8C8', shade: '#211A10',
    K: 3200, power: 14, glowSky: '#FFF0D4', glowGround: '#B0A488', field: ['#B9B4A8', '#C4BFB2'], runner: ['#E7C27A', '#211A10'], band: '#211A10',
    baffles: false, bunting: false, cloth: true, lanterns: true, festive: false },
  lamp: { K: 100, power: 1.0 },
};
