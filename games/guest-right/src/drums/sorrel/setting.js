// Sorrel's station, Hollow, people and sound (src/drums/README.md: "The station", "The Hollow", "People", "Sound").
// From content/drums/sorrel.md, sections 2, 7 and 8, with docs/sorrel.md winning where they differ (see KEYS.md).

// ---- Station Ring Two (section 8; docs/sorrel.md, The Keel: "the station for Chervil and Rue, busiest on Thursday
// evenings"). The arrival station is Ring Two in every drum, so the design's Station Ring Seven (the freight station,
// the Last Table) stays where the docs put it and this one is the canon Ring Two. The kit's concourse plan: low, wide,
// pewter columns, lamp-lit like a living room. A later builder may dress it by hand (station: { own: true }).
const TURNS_BOARD = ['SORREL · LIDS ON.', 'HOLLOW TURNS TODAY', '06:00 TO 12:00  DECK 140', '09:00 TO 15:00  DECK 84', '12:00 TO 18:00  DECK 141',
  '16:00 TO 22:00  DECKS 205, 206', 'LAKE  ELDERS 06:00 TO 09:00', 'GUEST TIERS AT DUSK  15:00 TO 18:00', 'GONE UP SINCE SUNDAY  15,080'];
export const STATION = {
  plan: 'concourse', length: 76, width: 28, height: 5.4,
  name: 'Station Ring Two', sub: 'the glide platform · the Turns Board · the ring counter · the inn desk',
  pal: { main: '#8a8f93', dark: '#33393d', wall: '#d3d6bb', dado: '#56702f', vault: '#fbf5e8', brass: '#8a8f93', yellow: '#e8c99a',
    floor: '#b4aa98', border: '#56702f', edge: '#e8c99a', wood: '#3f3127', col: '#8a8f93', gallery: '#5e6650', sky: '#fbf5e8',
    letters: '#7b2236', desk: '#56702f', glowSky: '#f6ecd6', glowGround: '#b4aa98' },
  walls: { mat: 'plaster', tint: '#d3d6bb', dado: { h: 1.1, mat: 'panel', tint: '#56702f' } },
  floor: { mat: 'terrazzo', tint: '#b4aa98', edge: '#e8c99a', border: '#56702f' },
  ceiling: { mat: 'plaster', tint: '#fbf5e8' },
  lamp: { K: 2900, power: 0.9, kind: 'globe' },
  glow: 0.95,
  plants: ['fine', 'fern'],
  sign: { text: 'Sorrel · Station Ring Two', sub: 'Glide platforms for Chervil and Rue · cabs · lids on' },
  notices: [
    { kind: 'board', title: 'THE TURNS BOARD', lines: TURNS_BOARD },
    { kind: 'notice', text: 'Lids on.' },
    { kind: 'board', title: 'Platform', lines: ['Behind the line', 'Cups back to the counter, lid on', 'Up is in. Down is out', 'Last glide 01:00 · first 05:00'] },
    { kind: 'board', title: 'The Landing Room', lines: ['New to Sorrel? Ring Four, deck 19', 'Lids on. Up is in, down is out', 'Gone up is retired. Gone down is dead', 'Broth on Tuesdays'] },
    { kind: 'board', title: 'The Morning', lines: ['One lamp-dawn in eight', 'for the Low decks\' children', 'Names 24,310,000 · sign here'] },
    { kind: 'board', title: 'Leave the Bench', lines: ['The lake stays the elders\'', 'Names 19,880,000 · sign here'] },
  ],
  board: {
    title: 'Glide departures', from: 'from Sorrel, Ring Two', lines: ['Chervil and Rue from this ring', 'Lovage and Tansy from One, Three, Seven, Nine', 'Last glide 01:00 · first 05:00'],
    palette: { ground: '#33393d', ink: '#fbf5e8', dim: '#8a8f93', accent: '#e8c99a', here: '#7b2236', frame: '#8a8f93' },
    read: (game) => {
      const t = game && game.travel, from = t && t.cameFrom, name = from && t.nameOf ? t.nameOf(from) : null;
      const lines = ['Slate grey tiles and lamp-white letters, with a band of each Hour\'s colour down the left. Chervil and Rue from this ring; Lovage and Tansy from the odd ones.'];
      if (name) lines.push('Your car is already on the board again, going back to ' + name + '. Cars here go back the way they came, with somebody else in them.');
      return lines;
    },
  },
  capsule: { body: '#56702f', band: '#fbf5e8', number: 'CAR 7412' },
  berths: { screen: 'rail', dest: ['TO CHERVIL', 'TO RUE', 'ARRIVALS', 'TO CHERVIL', 'TO RUE'], pal: { main: '#8a8f93', dark: '#33393d', brass: '#8a8f93', yellow: '#e8c99a' } },
  desk: {
    name: 'The inn desk', sign: 'GUESTS · THREE NIGHTS · INNS', signSub: 'a bed · the Mill table · the Guest Tiers at dusk',
    lines: [
      'A desk under a plate, "Guests · three nights · inns", kept by a clerk in a felt-moss jacket.',
      '"Welcome to Sorrel. Three nights, guest-right. Bed in an inn, the Mill table in any block, the Guest Tiers at dusk. No Hollow turn: turns are given, never sold, and nobody\'s given you one. Yet. Lids on."',
      '"The Tables Inn, above the platform, in Tide Steps. It\'s the one with the stair you write on. Chalk\'s in the tin."',
      'A printed card: "SORREL IN FOUR WORDS · Lids on. Up is in. Gone down is gone. Gone up is retired."',
      '"The lake? Six till nine, the elders. If one of them gives you an hour, go. Most don\'t. The ones who do, you\'ll remember."',
    ],
  },
  counter: {
    name: 'The ring counter', sign: 'RING COUNTER', signSub: 'peppery broth · a rice ball · free · lid back here',
    lines: [
      'A booth by the first pier. The free cup is Sorrel\'s peppery Mill broth, with a sticky rice ball in a paper twist, and the cup comes with a pewter-coloured lid.',
      '"Peppery. We\'re the peppery drum. Lid on till you\'re on the platform, then lid back here. We count them. We\'ve lost four this year, all to Lovage."',
    ],
  },
  lobby: { name: 'The cab lobby', lines: ['Cabs to any block of Sorrel. Say deck, Ring and Hour, in that order, and the cab will know.', 'Riding up and down by cab is just travel. Gone up and gone down are something else.'] },
  stop: { sub: 'the glide platform · the Turns Board · the inn desk' },
};
// ---- The Hollow (section 7). The floor's Rings and Hours are the drum's: Ring = floor(z / 417) + 1, and the Hours are
// 30-degree wedges counted spinward from Hare. x here is metres spinward from the home meridian, which stands in the
// middle of Heron (theta 45), beside Station Ring Two (Heron in docs/sorrel.md): x = (theta - 45) x 26.18, wrapped at
// about 4712. So the lake (Fox to Stag) lies at x 1963 to 4320, the orchards (Heron to Bee) at -393 to 1963, the
// grounds (Wolf to Hare) at -2749 to -393, and the lawns (Swift to Moth) run across the wrap.
const TH = (theta) => { let x = (theta - 45) * 26.18; if (x > 4712) x -= 9425; if (x < -4712) x += 9425; return Math.round(x); };
// Bench Island (theta 176, z 1720) and the end of its jetty, 80 m past the island toward the Robe House (theta 186, z 1232)
const ISLAND = [TH(176), 1720];
const JETTY = (() => { const dx = TH(186) - ISLAND[0], dz = 1232 - ISLAND[1], d = Math.hypot(dx, dz), k = (30 + 80) / d; return [Math.round(ISLAND[0] + dx * k), Math.round(ISLAND[1] + dz * k)]; })();
const pitches = [];
// the Spinball Fields: twelve pitches in Wolf, Ring Four (docs/sorrel.md), 48 m along the axis by 30 m round
for (let k = 0; k < 6; k++) for (const cx of [TH(310), TH(322)]) pitches.push({ kind: 'pitch', x: [cx - 15, cx + 15], z: [1265 + k * 68, 1313 + k * 68], flatten: 1.2, tree: 0 });

export const HOLLOW = {
  seed: 41, relief: 0.7, base: 'meadow',
  kinds: {
    meadow: { tint: [246, 240, 200], tree: 0.008, clump: [0.8, 0.12], trees: [['birch', 0.6], ['hornbeam', 0.4]] },
    orchard: { tint: [205, 232, 196], trees: [['apple', 1]] },
    pears: { like: 'orchard', trees: [['pear', 1]] },
    brush: { like: 'orchard', tint: [222, 240, 210], trees: [['blossom', 1]] },
    graft: { like: 'orchard', tint: [200, 220, 180], trees: [['russet', 1]] },
    tent: { like: 'paved', tex: 'stone', tint: [248, 248, 244], tree: 0, noPath: true, glow: 40 },
    // the lawns, mown in bands
    mown: { like: 'lawn', tex: 'grass', tints: [[226, 248, 204], [240, 255, 220]], strips: { w: 24, along: 'z', len: 3000, gap: 0 }, tree: 0.003, trees: [['hornbeam', 1]] },
    kite: { like: 'meadow', tint: [255, 236, 176], tree: 0 },
    grounds: { like: 'lawn', tint: [232, 246, 204], tree: 0.004, trees: [['hornbeam', 1]] },
    pitch: { like: 'green', tex: 'grass', tints: [[212, 242, 186], [228, 252, 204]], strips: { w: 6, along: 'z', len: 60, gap: 0 }, tree: 0, noPath: true },
    track: { like: 'ground', tex: 'concrete', tint: [196, 120, 92], surf: 'gravel', tree: 0, noPath: true },
    frontwood: { like: 'wood', tree: [0.5, 0.3], trees: [['yew', 0.35], ['hornbeam', 0.3], ['birch', 0.2], ['hazel', 0.15]], canopy: [0.025, 0.07, 0.025] },
    backwood: { like: 'wood', tree: [0.5, 0.3], trees: [['birch', 0.6], ['bamboo', 0.4]] },
    ferns: { like: 'garden', tint: [160, 200, 130], tree: 0.08, trees: [['hazel', 0.4], ['shrub', 0.6]] },
    lampwalk: { like: 'path', tint: [222, 212, 192], glow: 220, tree: 0 },
  },
  trees: {
    pear: { like: 'apple', crown: '#cfe0b0', fruit: '#c8b84a' },
    blossom: { like: 'apple', crown: '#f2e6e8', leaf: '#ffffff', far: '#f0e4e6', fruit: null },
    russet: { like: 'apple', crown: '#a8c088', fruit: '#9a5a2a' },
    hornbeam: { like: 'park', crown: '#8fb070', leaf: '#dcefc4', h: 0.9, w: 0.85 },
    hazel: { like: 'shrub', crown: '#86a860', h: 1.6, w: 1.2 },
  },
  ends: [{ kind: 'frontwood', depth: 417, wobble: 40, at: 'front' }, { kind: 'backwood', depth: 414, wobble: 40, at: 'back' }],
  patchwork: null,
  areas: [
    { kind: 'orchard', x: [TH(30), TH(120)], z: [834, 2919] },
    { kind: 'grounds', x: [TH(300), TH(30)], z: [834, 2919] },
    { kind: 'mown', x: [TH(210), 4712], z: [417, 3336] },
    { kind: 'mown', x: [-4712, TH(300)], z: [417, 3336] },
    { kind: 'kite', x: [TH(255) - 300, TH(255) + 300], z: [1676, 2076] },
    { kind: 'pears', disc: [TH(105), 1020, 45] },
    { kind: 'tent', x: [TH(45) - 200, TH(45) + 200], z: [1300, 1600] },
    { kind: 'brush', x: [TH(93), TH(118)], z: [2200, 2495] },
    { kind: 'graft', x: [TH(62), TH(88)], z: [2510, 2900] },
    { kind: 'ferns', x: [TH(30), TH(60)], z: [0, 120] },
    { kind: 'lampwalk', z: [3517, 3523] },
    { kind: 'track', ellipse: [TH(345), 1876, 150, 75], flatten: 1.5 },
    { kind: 'grounds', ellipse: [TH(345), 1876, 128, 53], flatten: 1.5 },
    ...pitches,
  ],
  greens: [
    { x: TH(345), z: 2300, r: 30, kind: 'green', flatten: 1.2, margin: 0.2, edge: 'grounds', name: 'the Bandstand' },
    { x: TH(255), z: 3100, r: 60, kind: 'paved', flatten: 1.5, margin: 0, name: 'the Changeover' },
  ],
  wall: { kind: 'plaza', depth: 20 },
  // the lake: a rounded rectangle, Fox to Stag, Rings Four to Six, with a pewter-grey stone kerb (section 7). Bench
  // Island is "a round pavilion 60 m across ... standing up through the lake bed", no beach and no causeway, so it is a
  // stone island 60 m across with a crisp edge, 0.8 m out of the water. The jetty runs 80 m from it toward the Robe
  // House, 6 m wide so it reaches its full height (a narrower causeway is a low ridge). The round pavilion itself, the
  // Last Stair and the dive stand are the sorrel-lake landmark's to build.
  water: [{ kind: 'pool', name: 'the lake', rect: [TH(120), 1251, TH(210), 2502], corner: 300, edge: 'stone',
    islands: [{ x: ISLAND[0], z: ISLAND[1], r: 30, kind: 'quay', shore: 'stone', top: 0.8 }],
    causeways: [{ from: ISLAND, to: JETTY, width: 6, kind: 'quay', top: 0.6 }] }],
  waterLook: { body: [0.05, 0.11, 0.12], shallow: [0.16, 0.26, 0.24], deep: [0.03, 0.07, 0.09] },
  paths: { step: [785, 417], x0: 393, z0: 417, wander: 0, skip: 0.06, width: 4, tex: 'gravel', tint: [226, 220, 204], lamps: 0.3, axis: true, round: true },
  // plain dawn: warm, then white. Nothing painted
  light: { kNoon: 5000, kLow: 2700, env: { saturation: 0.98 } },
  zone: { name: 'The Hollow', sub: 'Sorrel · half a g · six hours every eight weeks', place: 'hollow' },
  // arrive on the lake's front kerb, beside the Robe House, looking across the water to Bench Island
  spawn: { x: TH(180), z: 1236, look: ISLAND },
  // the pavilions' grid as the design gives it: every 170 m from theta 0, z 85
  pavilions: { every: 170, x0: TH(0), z0: 85 },
  // thirty tiers of terraces with windows, the flats in their risers allotted to the oldest (docs/sorrel.md, the end
  // walls). Front: the quieter wall, leaf plaster, planted, the Dawn Rail's tier (Stag) and the Wedding Terrace on the
  // Third (Heron, about 500 m up) a little paler. Back: the heat end and the busier wall, pewter stone, more windows lit,
  // the Guest Tiers (Lark, the lower tiers) and the Waiting Terrace (Otter) pale above the floor.
  walls: {
    front: { material: 'render', color: '#d3d6bb', green: 1.2, windows: 1, lit: 0.9,
      bands: [{ from: 40, to: 60, color: '#fbf5e8', x: [TH(180), TH(210)] }, { from: 485, to: 515, color: '#fbf5e8', x: [TH(30), TH(60)] }] },
    back: { material: 'stone', color: '#b4b6ae', green: 0.6, windows: 1.1, lit: 1.3,
      bands: [{ from: 20, to: 150, color: '#e8e2d0', x: [TH(330), TH(360)] }, { from: 30, to: 55, color: '#e8e2d0', x: [TH(150), TH(180)] }] },
  },
  reserve: [
    { x: ISLAND[0], z: ISLAND[1], r: 70, name: 'Bench Island' },
    { x: TH(186), z: 1232, r: 90, name: 'the Robe House' },
  ],
  pavilion: { tints: ['#56702f', '#8a8f93', '#7b2236', '#3f3127'], stone: '#d3d6bb', roof: '#fbf5e8' },
  features: [
    // the Elders' Bench along the island's back-wall side, oldest at the anti end
    { kind: 'benches', along: [[ISLAND[0] - 22, ISLAND[1] + 24], [ISLAND[0] + 22, ISLAND[1] + 24]], n: 9 },
    { kind: 'lamps', along: [ISLAND, JETTY], n: 5, K: 2700 },
    { kind: 'benches', along: [[TH(176), 1192], [TH(194), 1192]], n: 8 },
    { kind: 'lamps', along: [[TH(172), 1184], [TH(198), 1184]], n: 8, K: 2700 },
  ],
};

// ---- People (section 2, Dress): plain mended cloth in oat, slate and moss, fashion in linings and cuffs (this season
// half the linings are hard algae blue), an Hour's colour in a scarf, a cuff or a hat band.
const HOURS = ['#b0834f', '#4f86ad', '#7c5596', '#d2a21e', '#b9552c', '#1f8a8e', '#748328', '#4a47a6', '#45423f', '#b56f98', '#b23444', '#3d9455'];
export const PEOPLE = {
  tops: ['#cdbf9e', '#cdbf9e', '#4a5157', '#4a5157', '#5e6650', '#5e6650', '#3f3127', '#56702f', '#2c5d8f', '#7b2236', '#f3eee2', '#8a8f93', '#b9ae55'],
  linings: ['#2c5d8f', '#2c5d8f', '#2c5d8f', '#2c5d8f', '#2c5d8f', '#56702f', '#7b2236', '#b9ae55', '#f3eee2', '#5e6650'],
  bottoms: ['#4a5157', '#3f3127', '#5e6650', '#33393d', '#4a4038', '#cdbf9e', '#2e3036'],
  shoes: ['#3f3127', '#2a1e18', '#4a5157', '#5a3a22', '#33393d', '#5e6650'],
  aprons: ['#cdbf9e', '#5e6650', '#8a8f93', '#f3eee2'],
  bags: ['#3f3127', '#5e6650', '#cdbf9e', '#4a5157', '#6b4a2f'],
  hats: HOURS,
  patches: ['#b9ae55', '#56702f', '#2c5d8f', '#7b2236', '#cdbf9e'].concat(HOURS.slice(0, 4)),
  hairDyed: ['#2c5d8f', '#7b2236', '#56702f'],
  kerchief: 0.3, satchel: 0.14, apron: 0.07, shawl: 0.1, shawlElder: 0.4, sash: 0.12, patch: 0.4, dyed: 0.04, plainBottom: 0.88, hat: 0.1,
  garment: { short: 0.4, long: 0.32, skirt: 0.16, none: 0.12 },
};

// ---- Sound (section 2): a street sounds of lids; under that a trolley's bell, a cab channel's hum through the lobby
// wall, and voices bright and thin-edged in heliox. One flute behind a Mill hall; Wolf's choirs; a slow many-voiced
// piece for the elders; a small band at the Hollow's bandstand. Sorrel has no feast cue of its own.
export const SOUND = {
  crockery: 1.3, bright: 0.12,
  voice: { pitch: 1.05, range: 1.05 },
  music: { tonic: 'Bb', mode: 'aeolian', tempo: [0.86, 0.94], mix: { flute: 1.3, choir: 1.2, drum: 0.45, bell: 0.7, pad: 1.1 }, timbre: { flute: 'flute', pad: 'warm' } },
  add: [{ kind: 'sfx', names: ['lid-up', 'lid-down'], perSecond: 0.06, near: 4, far: 18 }],
  beds: {
    hall: { crockery: 1.6, add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'cup', 'pour'], perSecond: 0.25, near: 4, far: 16 }] },
    station: { add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'cup', 'chime'], perSecond: 0.08, near: 6, far: 30 }] },
    'hollow-day': { add: [{ kind: 'sfx', names: ['brush', 'laugh'], perSecond: 0.03, near: 30, far: 90 }, { kind: 'water', water: 'swell', level: 0.35 }] },
    'hollow-dusk': { add: [{ kind: 'music', cue: 'court-evening', level: 0.4, duty: 0.6, lp: 1800 }] },
  },
  at: [{ days: ['Thursday'], hours: [17, 21], beds: { station: { crowd: 1.5 } } }],
};
