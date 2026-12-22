// Squall's looks: the colours and light of each kind of quarter, from content/drums/squall.md section 2 (the palette
// table and "Regions lean"). Shapes as in src/world/look.js. Data only; profile.js lays each over the drum's base look.
//
// Salt white #eef1ec · Fog #c9d0cf · Slate #4a5a63 · Shingle #a39e93 · Sea-glass #9fd0d6 · Harbour #2d5f70
// Deep water #13212a · Zinc #8f9a9c · Rope #c8a878 · Hut coral #d9643f · Kelp olive #5b5a3a · Keep blue #2f72b3
// Signal yellow #f2c21b · Flat black #1f1f1d
const SALT = '#eef1ec', FOG = '#c9d0cf', SLATE = '#4a5a63', SHINGLE = '#a39e93', GLASS = '#9fd0d6', HARBOUR = '#2d5f70';
const DEEP = '#13212a', ZINC = '#8f9a9c', ROPE = '#c8a878', CORAL = '#d9643f', KELP = '#5b5a3a', KEEP = '#2f72b3';
const YELLOW = '#f2c21b', BLACK = '#1f1f1d';

// The Shore: salt white tiled to the dado in sea-glass, coral awnings striped with white, sea-glass doors, sand in the
// joints of the terrazzo; bright 4,000 K lamps on wet tile, a bare ringing arcade.
const SHORE = {
  fin: [
    { mat: 'plaster', tint: SALT, dado: { h: 1.1, mat: 'tile', tint: GLASS }, trim: SALT, door: GLASS, curtain: CORAL },
    { mat: 'paint', tint: '#f4f5ef', dado: { h: 1.05, mat: 'tile', tint: '#86c2c9' }, trim: CORAL, door: GLASS, curtain: SALT },
    { mat: 'tile', tint: '#e8eeea', dado: { h: 1.1, mat: 'mosaic', tint: GLASS }, trim: DEEP, door: CORAL, curtain: GLASS },
    { mat: 'plaster', tint: '#f1ede3', dado: { h: 1.0, mat: 'tile', tint: HARBOUR }, trim: SALT, door: GLASS, curtain: YELLOW },
    { mat: 'paint', tint: '#e2ebe8', dado: { h: 1.1, mat: 'tile', tint: GLASS }, trim: CORAL, door: CORAL, curtain: SALT },
  ],
  shop: [
    { wall: '#f1f3ee', dado: GLASS, floor: ['terrazzo', '#d3ccbb'], frame: SALT, plinth: '#7fbcc4', awning: [CORAL, SALT], sign: [GLASS, DEEP, CORAL] },
    { wall: '#e7efed', dado: '#7fbcc4', floor: ['tile', '#dfe7e4'], frame: CORAL, plinth: DEEP, awning: [CORAL, '#f6efe4'], sign: [SALT, DEEP, CORAL] },
    { wall: '#f4efe5', dado: HARBOUR, floor: ['terrazzo', '#cfc6b2'], frame: DEEP, plinth: HARBOUR, awning: [GLASS, SALT], sign: [CORAL, SALT, GLASS] },
  ],
  court: [
    { field: '#ddd3bd', band: GLASS, runner: CORAL, slab: SALT, rail: ZINC, ceilA: '#f6fcff', ceilB: '#d8f0f3', sky: '#ecf8fa', ground: '#e4dac2', stall: CORAL },
    { field: '#d6cfbf', band: CORAL, runner: GLASS, slab: '#f2f2ec', rail: DEEP, ceilA: '#f4fbff', ceilB: '#cfeaf0', sky: '#e8f6f9', ground: '#ddd2bb', stall: GLASS },
  ],
  felt: [GLASS, CORAL, SALT, HARBOUR], lantern: [SALT, '#dff4f6'], cloth: [CORAL, SALT], flags: [CORAL, SALT, GLASS, YELLOW],
  street: { beam: '#dde5e2', rivet: ZINC, ceiling: '#eef1ec', stringer: '#c3cdcb', border: GLASS, brass: ZINC, cord: SALT, shade: '#5fa7b2',
    K: 4000, power: 18, range: 7.5, glowSky: '#e9f7f9', glowGround: '#d2c7b0', glow: 0.2, field: ['#d3ccbb', '#dcd5c4'], runner: [GLASS], band: CORAL,
    baffles: false, cloth: false, bunting: false, festive: false, lanterns: false,
    floor: 'terrazzo', runnerMat: 'mosaic', courtFloor: 'terrazzo', surf: 'tile' },
  lamp: { K: 1100, power: 1.12 },
};

// The Calms: fog walls, harbour door frames, slate dados, notices on signal yellow card; 3,000 K and a little dim.
const CALMS = {
  fin: [
    { mat: 'plaster', tint: '#b3bebf', dado: { h: 1.1, mat: 'tile', tint: SLATE }, trim: HARBOUR, door: HARBOUR, curtain: SALT },
    { mat: 'paint', tint: '#a9b5b7', dado: { h: 1.0, mat: 'tile', tint: '#56666e' }, trim: SALT, door: HARBOUR, curtain: GLASS },
    { mat: 'tile', tint: '#bcc5c4', dado: { h: 1.15, mat: 'tile', tint: HARBOUR }, trim: SLATE, door: '#24505e', curtain: FOG },
    { mat: 'plaster', tint: '#a2afb2', dado: { h: 1.0, mat: 'paint', tint: SLATE }, trim: HARBOUR, door: SLATE, curtain: YELLOW },
    { mat: 'paint', tint: '#b0babb', dado: null, trim: SLATE, door: DEEP, curtain: YELLOW },
  ],
  shop: [
    { wall: '#cdd3d1', dado: SLATE, floor: ['tile', '#aab3b3'], frame: HARBOUR, plinth: SLATE, awning: [HARBOUR, FOG], sign: [YELLOW, DEEP, HARBOUR] },
    { wall: '#c3cbcb', dado: HARBOUR, floor: ['terrazzo', '#a8aea8'], frame: SLATE, plinth: DEEP, awning: [SLATE, '#dfe3e0'], sign: [HARBOUR, SALT, YELLOW] },
    { wall: '#d6dad7', dado: '#3b4b53', floor: ['tile', '#b7bebd'], frame: DEEP, plinth: HARBOUR, awning: [HARBOUR, GLASS], sign: [FOG, DEEP, HARBOUR] },
  ],
  court: [
    { field: '#a7b1b2', band: SLATE, runner: HARBOUR, slab: FOG, rail: DEEP, ceilA: '#e2eaf0', ceilB: '#c2d2dc', sky: '#d9e4ea', ground: '#a9b3b3', stall: HARBOUR },
    { field: '#aeb7b7', band: HARBOUR, runner: '#7e8e94', slab: '#d6dbd9', rail: SLATE, ceilA: '#e6ecf0', ceilB: '#c8d6de', sky: '#dde6ea', ground: '#b2bab9', stall: SLATE },
  ],
  felt: [HARBOUR, SLATE, FOG, '#3b4b53'], lantern: ['#f2ead8', '#e6e0d0'], cloth: [HARBOUR, FOG], flags: [HARBOUR, YELLOW, FOG],
  street: { beam: SLATE, rivet: DEEP, ceiling: '#c4cbca', stringer: '#98a2a4', border: SLATE, brass: ZINC, cord: FOG, shade: HARBOUR,
    K: 3000, power: 11.5, range: 6.5, glowSky: '#d6e0e6', glowGround: '#87918f', glow: 0.14, field: ['#aab3b3', '#b4bbba'], runner: [HARBOUR], band: SLATE,
    baffles: false, cloth: false, bunting: false, festive: false, lanterns: false,
    floor: 'tile', runnerMat: 'pattern', courtFloor: 'tile', surf: 'tile' },
  lamp: { K: 100, power: 0.84 },
};

// The Walks: rope-coloured fronts, zinc rails, shingle floors, planks inside, long low rooms; work-bright 4,000 K.
const WALKS = {
  fin: [
    { mat: 'planks', tint: ROPE, dado: { h: 0.9, mat: 'wood', tint: '#8a7350' }, trim: ZINC, door: '#7a6a50', curtain: SHINGLE },
    { mat: 'cane', tint: '#cdb184', dado: { h: 1.0, mat: 'planks', tint: '#9c8460' }, trim: '#6d777a', door: ZINC, curtain: '#e6dcc6' },
    { mat: 'plaster', tint: SHINGLE, dado: { h: 1.0, mat: 'planks', tint: ROPE }, trim: ZINC, door: HARBOUR, curtain: ROPE },
    { mat: 'wood', tint: '#b89868', dado: null, trim: DEEP, door: '#5f6a6c', curtain: '#d8ccb2' },
    { mat: 'block', tint: '#b3ab9c', dado: { h: 1.1, mat: 'brushed', tint: ZINC }, trim: ROPE, door: '#8a7350', curtain: SHINGLE },
  ],
  shop: [
    { wall: '#d8c4a0', dado: '#8a7350', floor: ['planks', '#b49a70'], frame: ZINC, plinth: '#5f6a6c', awning: [ROPE, SHINGLE], sign: [ROPE, DEEP, ZINC] },
    { wall: '#c9c0b0', dado: ZINC, floor: ['planks', '#a88e66'], frame: '#6d6a62', plinth: SLATE, awning: [SHINGLE, '#e4d8bf'], sign: [SHINGLE, DEEP, ROPE] },
    { wall: '#ded0b4', dado: '#6d777a', floor: ['terrazzo', '#a39e93'], frame: DEEP, plinth: '#8a7350', awning: [ZINC, ROPE], sign: [ZINC, SALT, ROPE] },
  ],
  court: [
    { field: '#a39e93', band: ZINC, runner: ROPE, slab: '#bdb6aa', rail: ZINC, ceilA: '#f2f5f8', ceilB: '#d6dde3', sky: '#edf1f5', ground: '#a8a296', stall: ROPE },
    { field: '#aca596', band: ROPE, runner: '#6d777a', slab: '#c6bfb0', rail: DEEP, ceilA: '#eef2f6', ceilB: '#d0d8de', sky: '#e8edf2', ground: '#9f9a8e', stall: ZINC },
  ],
  felt: [ROPE, SHINGLE, ZINC, '#8a7350'], lantern: ['#f4f4ee', '#e8ecee'], cloth: [ROPE, SHINGLE], flags: [ROPE, ZINC, SALT],
  street: { beam: ZINC, rivet: '#5f6a6c', ceiling: '#c8c2b4', stringer: '#8f9a9c', border: '#6d6a62', brass: ZINC, cord: ROPE, shade: '#6d777a',
    K: 4000, power: 14, range: 6, glowSky: '#eef2f4', glowGround: '#9a9282', glow: 0.15, field: ['#a39e93', '#aaa59a'], runner: [ROPE], band: ZINC,
    baffles: false, cloth: false, bunting: false, festive: false, lanterns: false,
    floor: 'stone', runnerMat: 'planks', courtFloor: 'stone', surf: 'stone' },
  lamp: { K: 1100, power: 1.0 },
};

// The Rows: salt white walls, harbour doors, slate dados, terrazzo; 3,300 K, plainly ordinary.
const ROWS = {
  fin: [
    { mat: 'plaster', tint: SALT, dado: { h: 1.0, mat: 'paint', tint: SLATE }, trim: SLATE, door: HARBOUR, curtain: SALT },
    { mat: 'paint', tint: '#e9ece6', dado: { h: 1.1, mat: 'tile', tint: SLATE }, trim: HARBOUR, door: HARBOUR, curtain: GLASS },
    { mat: 'block', tint: '#e4e6e0', dado: { h: 0.9, mat: 'paint', tint: '#5a6a72' }, trim: HARBOUR, door: '#24505e', curtain: CORAL },
    { mat: 'plaster', tint: '#f1efe8', dado: null, trim: SLATE, door: HARBOUR, curtain: KELP },
    { mat: 'paint', tint: '#dde3e0', dado: { h: 1.0, mat: 'tile', tint: '#3e4e57' }, trim: SALT, door: '#33697b', curtain: ROPE },
  ],
  shop: [
    { wall: '#eceee9', dado: SLATE, floor: ['terrazzo', '#b8b2a6'], frame: HARBOUR, plinth: SLATE, awning: [HARBOUR, SALT], sign: [GLASS, DEEP, HARBOUR] },
    { wall: '#e2e6e2', dado: HARBOUR, floor: ['terrazzo', '#aea89c'], frame: SLATE, plinth: DEEP, awning: [SLATE, '#e8ebe6'], sign: [HARBOUR, SALT, GLASS] },
    { wall: '#f0eee7', dado: '#3e4e57', floor: ['tile', '#c2c0b8'], frame: DEEP, plinth: HARBOUR, awning: [HARBOUR, GLASS], sign: [SALT, DEEP, CORAL] },
  ],
  court: [
    { field: '#c4c0b4', band: SLATE, runner: HARBOUR, slab: SALT, rail: SLATE, ceilA: '#f2f6fa', ceilB: '#d4e2ec', sky: '#e6eef4', ground: '#bab4a8', stall: HARBOUR },
    { field: '#bdbaae', band: HARBOUR, runner: GLASS, slab: '#e6e8e2', rail: DEEP, ceilA: '#f0f4f8', ceilB: '#d0dee8', sky: '#e2eaf0', ground: '#b4aea2', stall: SLATE },
  ],
  felt: [HARBOUR, SLATE, FOG, SALT], lantern: ['#f6f0e2', '#ece6d8'], cloth: [HARBOUR, SALT], flags: [HARBOUR, SALT, GLASS],
  street: { beam: SLATE, rivet: DEEP, ceiling: '#e4e6e0', stringer: '#b2b6b0', border: SLATE, brass: ZINC, cord: SALT, shade: HARBOUR,
    K: 3300, power: 15, range: 7, glowSky: '#e6eef2', glowGround: '#aaa49a', glow: 0.17, field: ['#b8b2a6', '#c0bbb0'], runner: [HARBOUR], band: SLATE,
    baffles: false, cloth: false, bunting: false, festive: false, lanterns: false,
    floor: 'terrazzo', runnerMat: 'pattern', courtFloor: 'terrazzo', surf: 'tile' },
  lamp: { K: 400, power: 1.0 },
};

// The Quays: slate walls, zinc rails, deckplate in the freight lanes, coral signs lettered in deep water, felt over the
// day rooms; 3,800 K and never below half.
const QUAYS = {
  fin: [
    { mat: 'block', tint: SLATE, dado: { h: 1.1, mat: 'panel', tint: DEEP }, trim: ZINC, door: CORAL, curtain: '#2e3236' },
    { mat: 'panel', tint: '#55656e', dado: null, trim: ZINC, door: DEEP, curtain: SLATE },
    { mat: 'block', tint: '#6a7880', dado: { h: 1.0, mat: 'deckplate', tint: ZINC }, trim: DEEP, door: SLATE, curtain: DEEP },
    { mat: 'concrete', tint: '#7d8a90', dado: { h: 1.2, mat: 'block', tint: '#3a4850' }, trim: ZINC, door: CORAL, curtain: ZINC },
    { mat: 'felt', tint: '#3e4a50', dado: { h: 1.0, mat: 'block', tint: DEEP }, trim: ZINC, door: '#2a3438', curtain: '#3e4a50' },
  ],
  shop: [
    { wall: '#8a969c', dado: DEEP, floor: ['deckplate', ZINC], frame: DEEP, plinth: SLATE, awning: [CORAL, DEEP], sign: [CORAL, DEEP, SALT] },
    { wall: '#7a868c', dado: '#2a3438', floor: ['concrete', '#8a9094'], frame: ZINC, plinth: DEEP, awning: [DEEP, CORAL], sign: [DEEP, CORAL, ZINC] },
    { wall: '#9aa4a8', dado: SLATE, floor: ['speckle', '#6e787c'], frame: CORAL, plinth: '#2a3438', awning: [SLATE, ZINC], sign: [CORAL, DEEP, GLASS] },
  ],
  court: [
    { field: '#7d8a90', band: DEEP, runner: CORAL, slab: '#9aa6ac', rail: ZINC, ceilA: '#e8f0f6', ceilB: '#b6c6d2', sky: '#dce6ee', ground: '#6e7c84', stall: CORAL },
    { field: '#87939a', band: CORAL, runner: DEEP, slab: '#a4aeb2', rail: DEEP, ceilA: '#e4eef4', ceilB: '#b0c2ce', sky: '#d6e2ea', ground: '#76848a', stall: SLATE },
  ],
  felt: ['#3e4a50', DEEP, SLATE, '#2e3236'], lantern: ['#f2f6f8', '#e2eaee'], cloth: [CORAL, DEEP], flags: [CORAL, DEEP, ZINC],
  street: { beam: DEEP, rivet: '#0a1218', ceiling: '#5c6a72', stringer: '#3a4a52', border: DEEP, brass: ZINC, cord: ZINC, shade: CORAL,
    K: 3800, power: 15, range: 7, glowSky: '#cfdeea', glowGround: '#5a6a74', glow: 0.16, field: ['#7d8a90', '#8f9a9c'], runner: [CORAL], band: CORAL,
    baffles: true, cloth: false, bunting: false, festive: false, lanterns: false,
    floor: 'concrete', runnerMat: 'deckplate', courtFloor: 'slate', surf: 'metal' },
  lamp: { K: 900, power: 1.0 },
};

// The Plots: kelp-olive doors, rope benches, salt white walls, seed trays under small lamps; 2,900 K, the dimmest in
// the drum, because the Plots pool their light for the beds.
const PLOTS = {
  fin: [
    { mat: 'plaster', tint: SALT, dado: { h: 1.0, mat: 'planks', tint: ROPE }, trim: KELP, door: KELP, curtain: ROPE },
    { mat: 'paint', tint: '#e8e8dc', dado: { h: 0.9, mat: 'tile', tint: KELP }, trim: ROPE, door: KELP, curtain: SALT },
    { mat: 'plaster', tint: '#ece6d6', dado: null, trim: KELP, door: '#6e6c48', curtain: GLASS },
    { mat: 'block', tint: '#dcdcd0', dado: { h: 1.1, mat: 'wood', tint: '#7a6a48' }, trim: KELP, door: ROPE, curtain: KELP },
    { mat: 'paint', tint: '#e2e4d6', dado: { h: 1.0, mat: 'rush', tint: '#b8a070' }, trim: '#46452c', door: '#4f4e32', curtain: '#e8dcc0' },
  ],
  shop: [
    { wall: '#e6e2d4', dado: KELP, floor: ['planks', '#a08a64'], frame: KELP, plinth: '#46452c', awning: [KELP, SALT], sign: [KELP, SALT, ROPE] },
    { wall: '#ddd8c6', dado: ROPE, floor: ['terrazzo', '#aea690'], frame: '#46452c', plinth: KELP, awning: [ROPE, KELP], sign: [SALT, KELP, ROPE] },
    { wall: '#e8e6da', dado: '#6e6c48', floor: ['rush', '#b8a070'], frame: ROPE, plinth: KELP, awning: [KELP, '#e6dcc0'], sign: [ROPE, DEEP, KELP] },
  ],
  court: [
    { field: '#8a8a62', band: KELP, runner: ROPE, slab: '#d8d4c4', rail: KELP, ceilA: '#dfe3da', ceilB: '#b6c2ae', sky: '#d6dacb', ground: '#7a7a5a', stall: KELP },
    { field: '#94906a', band: ROPE, runner: KELP, slab: '#ccc8b6', rail: '#46452c', ceilA: '#dadfd4', ceilB: '#b0bca8', sky: '#d2d6c6', ground: '#848260', stall: ROPE },
  ],
  felt: [KELP, ROPE, '#6e6c48', SALT], lantern: ['#fffaf0', '#f6efe0'], cloth: [KELP, ROPE], flags: [KELP, ROPE, SALT],
  street: { beam: KELP, rivet: '#3a3a24', ceiling: '#d4d0c0', stringer: '#8a8468', border: KELP, brass: '#b89868', cord: ROPE, shade: KELP,
    K: 2900, power: 10, range: 5.8, glowSky: '#ece0c4', glowGround: '#77704f', glow: 0.12, field: ['#aea690', '#b6ae98'], runner: [ROPE], band: KELP,
    baffles: false, cloth: false, bunting: false, festive: false, lanterns: false,
    floor: 'terrazzo', runnerMat: 'rush', courtFloor: 'stone', surf: 'tile' },
  lamp: { K: -100, power: 0.78 },
};

export const LOOKS = { shore: SHORE, calms: CALMS, walks: WALKS, rows: ROWS, quays: QUAYS, plots: PLOTS };
// The drum's own base look (anything built by hand: the station, the landmarks) is the Rows', the plain ordinary.
export const BASE_LOOK = ROWS;
// the two vote colours, for anyone dressing a vote-day scene
export const VOTE = { keep: KEEP, flat: [YELLOW, BLACK] };
