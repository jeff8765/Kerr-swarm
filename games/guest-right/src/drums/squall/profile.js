// Squall, Weather Row: a steady drum of drawn holdings, famous for the swell on its Hollow lake. Its design is
// content/drums/squall.md; the ids it fixes for later builders are in KEYS.md beside this file. Everything here is data.
import { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, REGION_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS } from './content_city.js';
import { PLACES, CAST, DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_world.js';
import { CHATTER } from './content_chatter.js';
import { LOOKS, BASE_LOOK } from './looks.js';

// ---- where the regions lie. Shares are by band (section 3); what the design places by address is pinned here:
// the Quays are 60% of the quarters of decks 16 to 32 and 40% of decks 33 to 51 (the design: 60% of decks 16 to 45),
// and the Shore 80% of the High-deck quarters under the lake or within 400 m of it, and most of decks 272 to 312 under
// it. [L, i, j, region], one block of each pinned quarter (worked out from src/city/regions.js's quarter grid).
const PINS = [
  [1, 0, 7, 'quays'], [1, 0, 11, 'quays'], [1, 6, 15, 'quays'], [1, 12, 3, 'quays'], [1, 12, 7, 'quays'], [1, 12, 11, 'quays'], [1, 12, 15, 'quays'], [1, 17, 7, 'quays'],
  [1, 23, 7, 'quays'], [1, 29, 15, 'quays'], [1, 35, 3, 'quays'], [1, 35, 11, 'quays'], [1, 35, 15, 'quays'], [1, 41, 11, 'quays'], [1, 41, 15, 'quays'], [1, 46, 7, 'quays'],
  [1, 46, 11, 'quays'], [1, 46, 15, 'quays'], [1, 52, 7, 'quays'], [1, 52, 11, 'quays'], [1, 52, 15, 'quays'], [1, 58, 7, 'quays'], [1, 58, 11, 'quays'], [1, 58, 15, 'quays'],
  [1, 70, 3, 'quays'], [1, 70, 7, 'quays'], [1, 75, 3, 'quays'], [1, 75, 7, 'quays'], [1, 81, 7, 'quays'], [1, 81, 11, 'quays'], [1, 81, 15, 'quays'], [4, 6, 7, 'quays'],
  [4, 12, 7, 'quays'], [4, 12, 11, 'quays'], [4, 18, 15, 'quays'], [4, 24, 3, 'quays'], [4, 24, 15, 'quays'], [4, 30, 11, 'quays'], [4, 36, 3, 'quays'], [4, 36, 11, 'quays'],
  [4, 43, 7, 'quays'], [4, 43, 15, 'quays'], [4, 49, 7, 'quays'], [4, 49, 11, 'quays'], [4, 49, 15, 'quays'], [4, 55, 7, 'quays'], [4, 67, 3, 'quays'], [4, 73, 3, 'quays'],
  [4, 79, 7, 'quays'], [4, 79, 11, 'quays'], [4, 79, 15, 'quays'], [43, 0, 7, 'shore'], [43, 0, 11, 'shore'], [43, 6, 11, 'shore'], [43, 50, 7, 'shore'], [43, 50, 11, 'shore'],
  [46, 0, 7, 'shore'], [46, 0, 11, 'shore'], [46, 6, 7, 'shore'], [46, 6, 11, 'shore'], [46, 48, 7, 'shore'], [46, 48, 11, 'shore'], [49, 0, 7, 'shore'], [49, 0, 11, 'shore'],
  [49, 6, 7, 'shore'], [49, 45, 7, 'shore'], [49, 45, 11, 'shore'], [52, 0, 7, 'shore'], [52, 6, 7, 'shore'], [52, 6, 11, 'shore'], [52, 43, 7, 'shore'], [52, 43, 11, 'shore'],
  [55, 0, 7, 'shore'], [55, 0, 11, 'shore'], [55, 6, 11, 'shore'], [55, 41, 11, 'shore'], [57, 0, 7, 'shore'], [57, 6, 7, 'shore'], [57, 6, 11, 'shore'], [57, 39, 11, 'shore'],
];
// quarters the design names at an address (these come last, so they win over a pin of the same quarter)
const NAMED_QUARTERS = [
  { at: [0, 0, 3], region: 'quays', name: 'Staithe' },            // Saltings, the home block, over the station
  { at: [57, -6, 9], region: 'shore', name: 'Paddleside' },        // under the paddle works: Swell Street (6.2)
  { at: [21, 0, 13], region: 'calms', name: 'Tern' },              // deck 150, Ring Seven: Tern Avenue (6.3)
  { at: [21, 12, 13], region: 'calms', name: 'Breakwater' },       // deck 150: Haakon's quarter and its Long Bath
  { at: [7, 0, 3], region: 'walks', name: 'Long Walk' },           // deck 60, Ring Two: the Long Walk (6.5)
  { at: [50, 25, 9], region: 'plots', name: 'Lampfield' },         // deck 330: Wenna's lamp allotment (9, step 6)
];

// ---- how each kind of quarter dresses (src/drums/README.md, "People"; the design's section 2, Dress)
const C = { salt: '#eef1ec', fog: '#c9d0cf', slate: '#4a5a63', shingle: '#a39e93', glass: '#9fd0d6', harbour: '#2d5f70', deep: '#13212a',
  zinc: '#8f9a9c', rope: '#c8a878', coral: '#d9643f', kelp: '#5b5a3a', keep: '#2f72b3', yellow: '#f2c21b', black: '#1f1f1d' };
const PEOPLE = {
  // short coats with deep pockets and mends at the cuffs, loose trousers rolled, light shoes; salt, fog, slate, harbour
  tops: [C.salt, C.fog, C.slate, C.harbour, C.glass, C.rope, '#dfe3dc', '#6d7e86', '#3c6f80', '#b9c2c0', C.kelp, '#e6dcc6', C.coral, '#8aa8ae'],
  linings: [C.glass, C.coral, C.salt, C.rope, C.harbour, C.fog, '#f2e6c8', C.kelp],
  bottoms: [C.slate, C.harbour, C.deep, '#5f6e74', C.shingle, '#3a464c', '#2a3a42', '#6e6a5e', '#4f5a52'],
  shoes: ['#2a2e30', '#4a5a63', '#c9d0cf', '#5c4a36', '#2d5f70', '#8f9a9c', '#e6e2d8'],
  aprons: [C.rope, C.kelp, C.shingle, '#e6dcc6', C.slate],
  bags: ['#8a7350', '#5c4a36', C.slate, '#a08a64', C.harbour],
  hats: [C.rope, C.fog, C.slate, '#d8c49a'],
  patches: [C.coral, C.yellow, C.glass, C.salt, C.rope],
  apron: 0.07, hat: 0.05, kerchief: 0.12, satchel: 0.2, shawl: 0.06, shawlElder: 0.3, sash: 0.18, patch: 0.4,
  plainBottom: 0.88, dyed: 0.05, height: 1.74,
  garment: { short: 0.46, long: 0.22, skirt: 0.12, none: 0.2 },
  hairStyles: { short: 0.26, tied: 0.2, long: 0.1, bun: 0.08, cropped: 0.18, bald: 0.06, cap: 0.06, scarf: 0.06 },
};
const REGION_PEOPLE = {
  // robes in coral and white after three, a towel at the neck; wax-stained shorts on the young
  shore: { tops: [C.salt, C.coral, C.glass, '#f4ede2', '#e8f2f2', C.harbour, '#f0b49c'], linings: [C.coral, C.salt, C.glass, C.yellow],
    bottoms: ['#c9b48a', C.slate, C.harbour, '#d8d0bc', C.deep], garment: { short: 2, long: 4, none: 2, skirt: 1 }, kerchief: 0.18, satchel: 0.1, hairStyles: { long: 3, tied: 3, short: 2, cropped: 1, bun: 1, scarf: 0.5 } },
  // kerchiefs over wet hair, fog and slate, more elders, shawls and canes
  calms: { tops: [C.fog, C.slate, C.harbour, '#b8c2c3', C.salt, '#7e8e94', C.glass], linings: [C.yellow, C.harbour, C.salt, C.glass],
    kerchief: 0.38, shawl: 0.14, shawlElder: 0.5, satchel: 0.14, garment: { short: 3, long: 3, skirt: 2, none: 1 }, hairStyles: { scarf: 2, short: 2, bun: 2, cropped: 2, tied: 1, bald: 1 } },
  // aprons and arm guards, rope and shingle and zinc
  walks: { tops: [C.shingle, C.rope, '#b3ab9c', C.zinc, '#d8ccb2', C.slate], aprons: [C.rope, '#a08a64', C.shingle, '#8a7350'], apron: 0.5,
    linings: [C.zinc, C.rope, C.harbour, C.salt], garment: { short: 4, none: 3, long: 1, skirt: 1 }, hairStyles: { tied: 3, cropped: 3, short: 3, cap: 2, bald: 1 } },
  // most of Squall: middling, families, satchels for slates
  rows: { satchel: 0.3, patch: 0.45, garment: { short: 3, skirt: 2, long: 2, none: 2 } },
  // the night crews' dark overalls, a scarf over the face to sleep by day. Half of them work the lamp-night shift (22:00 to 06:00)
  // and sleep 08:00 to 16:00 behind the day rooms' felt: their clock runs nine hours behind the drum's
  quays: { tops: [C.deep, C.slate, '#2a3438', '#3e4a50', C.harbour, C.zinc, C.coral], bottoms: [C.deep, '#2a3438', C.slate, '#3a464c'],
    linings: [C.coral, C.glass, C.zinc, C.salt], kerchief: 0.3, satchel: 0.1, shift: -9, shiftShare: 0.5, garment: { none: 4, short: 4, long: 1, skirt: 0.5 }, hairStyles: { cropped: 3, short: 3, cap: 2, tied: 2, scarf: 1, bald: 1 } },
  // knee pads, aprons and wide-brimmed hats against the allotment lamps
  plots: { tops: [C.salt, C.kelp, '#e8e8dc', C.rope, '#8a8a62', C.fog], aprons: [C.kelp, '#6e6c48', C.rope], apron: 0.45, hats: [C.rope, '#d8c49a', '#b89868'], hat: 0.4,
    shawlElder: 0.4, garment: { short: 3, skirt: 2, none: 2, long: 1 } },
};

// ---- sound (src/drums/README.md, "Sound"; the design's section 2, Sound). Heliox voices bright, terrazzo underfoot.
const SET_CALL = { kind: 'sfx', names: ['flute-note'], every: 24, runs: [8, 8], gap: 0.75, near: 40, far: 160, hours: [11.75, 12] };
const SOUND = {
  crowd: 1, bright: 0.1,
  voice: { talk: 0.9, pitch: 1.0, range: 1.0 },
  music: {
    tonic: 'A', mode: 'mixolydian', tempo: [0.92, 1.0],
    mix: { flute: 1.3, pluck: 0.9, drum: 0.75, bell: 0.5, choir: 1.15, drone: 0.7 }, timbre: { flute: 'soft' },
    // the Set Call: one phrase eight times, and the banks hum the eighth
    theme: [[69, 1], [71, 0.5], [73, 0.5], [76, 1], [73, 1], [69, 1], [71, 0.5], [73, 0.5], [76, 1], [73, 1],
      [69, 1], [71, 0.5], [73, 0.5], [76, 1], [78, 1], [76, 1], [73, 1], [71, 2],
      [69, 1], [71, 0.5], [73, 0.5], [76, 1], [73, 1], [69, 1], [71, 0.5], [73, 0.5], [76, 1], [73, 1],
      [69, 1], [71, 0.5], [73, 0.5], [76, 1], [78, 1], [76, 1], [74, 1], [73, 1], [69, 1]],
    themeChords: ['Dm', 'Dm', 'C', 'Dm', 'Dm', 'Dm', 'C', 'Dm'],
  },
  // the Hollow: the lake laps all day; in swell hour the paddles knock every 5.1 s, the banks clap a full set
  beds: { 'hollow-day': { water: 1.4, add: [{ kind: 'water', water: 'lap', level: 0.8 }] } },
  at: [
    { hours: [12, 15], beds: { 'hollow-day': { crowd: 1.5, water: 1.6, add: [
      { kind: 'water', water: 'swell', level: 1.3 },
      { kind: 'sfx', names: ['drum-tap'], every: 5.1, near: 120, far: 300, gain: 0.6 },
      { kind: 'sfx', names: ['splash', 'laugh'], perSecond: 0.18, near: 20, far: 120 },
      { kind: 'sfx', names: ['applause', 'cheer'], perSecond: 0.04, near: 40, far: 220 },
    ] } } },
    { hours: [11.75, 12], beds: { 'hollow-day': { add: [SET_CALL] } } },
  ],
};
const REGION_SOUND = {
  // the bare ringing arcade, drips from robes after three, boards knocked on rails, a flute at the racks at 11:45
  shore: { crowd: 1.1, bright: 0.2, water: 1.2, reverb: { felt: 'ring', room: 'tile' }, surface: { stone: 'tile' },
    add: [{ kind: 'water', water: 'drip', level: 0.6, hours: [15, 21] }, { kind: 'sfx', names: ['knock', 'clunk'], perSecond: 0.06, near: 4, far: 24, hours: [10.5, 16] },
      { kind: 'sfx', names: ['laugh', 'splash'], perSecond: 0.05, near: 6, far: 30, hours: [14.5, 19] }, SET_CALL] },
  // tile reverb through the bath doors, pours, low voices, a choir practising behind a door
  calms: { crowd: 0.7, bright: -0.05, water: 1.3, reverb: { felt: 'tile', ring: 'tile' }, voice: { talk: 0.7, range: 0.8 },
    add: [{ kind: 'water', water: 'swell', level: 0.3, lp: 900 }, { kind: 'sfx', names: ['pour', 'splash'], perSecond: 0.05, near: 4, far: 22 },
      { kind: 'music', cue: 'choir', level: 0.45, duty: 0.4, hours: [17, 21] }] },
  // plucks (cord tested by thumb), brushes (hemp combed), shutters at six and four, a gong at the change
  walks: { crowd: 0.9, reverb: { felt: 'room' },
    add: [{ kind: 'sfx', names: ['pluck', 'brush'], perSecond: 0.2, near: 3, far: 20 }, { kind: 'sfx', names: ['shutter'], every: 5, hours: [6, 6.25] },
      { kind: 'sfx', names: ['shutter'], every: 5, hours: [16, 16.25] }, { kind: 'sfx', names: ['gong'], every: 40, near: 20, far: 80, hours: [6, 6.1] },
      { kind: 'sfx', names: ['gong'], every: 40, near: 20, far: 80, hours: [16, 16.1] }] },
  // children, the school bell, lids, laughter, a ball against a wall
  rows: { crowd: 1.15, kids: 1.4, crockery: 1.2, reverb: { ring: 'room', felt: 'room' },
    add: [{ kind: 'sfx', names: ['ball-bounce', 'laugh'], perSecond: 0.07, near: 5, far: 30 }, { kind: 'sfx', names: ['bell'], every: 60, near: 30, far: 90, hours: [8.9, 9.0] },
      { kind: 'sfx', names: ['bell'], every: 60, near: 30, far: 90, hours: [15.5, 15.6] }] },
  // the station tone through the floor, carts, a gong at 06:00 and 22:00, a noodle bench that never closes; day rooms felted
  quays: { crowd: 0.8, hum: 1.5, reverb: 'felt',
    add: [{ kind: 'hum', level: 0.7 }, { kind: 'machine', machine: 'fan', level: 0.25, lp: 600 }, { kind: 'sfx', names: ['clunk', 'cup', 'shutter'], perSecond: 0.08, near: 5, far: 30 },
      { kind: 'sfx', names: ['gong'], every: 40, near: 20, far: 80, hours: [6, 6.1] }, { kind: 'sfx', names: ['gong'], every: 40, near: 20, far: 80, hours: [22, 22.1] }],
    at: [{ hours: [8, 16], crowd: 0.35, talk: 0.5 }] },
  // quiet: brushes, pours, chalk on seed slates
  plots: { crowd: 0.5, bright: -0.15, voice: { talk: 0.6 },
    add: [{ kind: 'sfx', names: ['brush', 'pour'], perSecond: 0.08, near: 3, far: 18 }, { kind: 'chalk', level: 0.45 }],
    beds: { court: { crowd: 0.45 } } },
};

// ---- the six kinds of quarter (section 3). Rooms are [use, sign, sub]; lot kinds not yet built fall back to plain ones.
const R = {
  clinic: ['clinic', 'CLINIC', 'walk in'], laundry: ['laundry', 'LAUNDRY', 'cheapest from one in the morning'],
  score: ['scoreroom', 'SCORE ROOM', 'write it down and it happened'], letters: ['letters', 'LETTER ROOM', 'read aloud, once'],
  choir: ['choir', 'CHOIR ROOM', 'Thursdays · tenors wanted, any'], notes: ['notes', 'NOTE ROOM', 'the yearly notes come in here'],
  office: ['office', 'BLOCK OFFICE', 'the Register desk · draw entries'], nursery: ['nursery', 'THE WARM FLOOR', 'day nursery'],
  toys: ['toys', 'TOYS ON LOAN', 'mended between borrowers'], day: ['dayroom', 'DAY ROOM', 'sleeping 08 to 16 · knock after four'],
};
const REGIONS = [
  { id: 'shore', name: 'the Shore', map: '#d9643f',
    blurb: "The swell's own quarters, under the lake: boards in wall racks, robes on hooks, rooms let by the hour at noon.",
    share: { low: 0, middle: 0, high: 25 },
    quarters: ['Paddleside', 'Combers', 'Rollers', 'Spindrift', 'Swash', 'Backwash', 'the Lineup', 'Setside', 'Spume', 'Crestfall', 'the Lip',
      'Shorebreak', 'Whitewater', 'Wavecut', 'Glassy', 'Peak', 'Groundswell', 'Rackside', 'Robe End', 'Waxworks', 'Fin Row', 'Eleventh'],
    tags: ['swell', 'wet', 'boards'], look: LOOKS.shore, people: REGION_PEOPLE.shore, sound: REGION_SOUND.shore,
    names: { BLOCK_PRIDE: REGION_PRIDE.shore.concat(BLOCK_PRIDE) },
    mix: { rooms: [['clinic', 'CLINIC', 'sprains and ears'], ['laundry', 'LAUNDRY', 'towels · cheapest from one in the morning'], R.score, R.letters],
      xl: [['boardworks', 3], ['baths', 2]], l: [['turnroom', 3], ['square', 1]],
      trades: ['dings', 'dings', 'laundry', 'tea', 'noodles', 'chandler', 'second', 'baker'],
      court: [['ripple', 5], ['fountain', 2], ['games', 2]], centre: 'millroom', xlChance: 0.5 },
    plan: { courtHalf: [24, 28], courtBack: [16, 20], decks: [3, 6] } },
  { id: 'calms', name: 'the Calms', map: '#7fa3b0',
    blurb: 'Swimmers and floaters, bath keepers and elders, a Long Bath at every court, and flat water on the vote.',
    share: { low: 15, middle: 22, high: 16 },
    quarters: ['Breakwater', 'Tern', 'Slack Water', 'Millpond', 'Lull', 'Mirror', 'Neap', 'the Pond', 'Glass Water', 'Calmside', 'Dead Water',
      'Leeward', 'Harbour', 'Inner Harbour', 'Haven', 'Floaters', 'Pool End', 'Becalm', 'Doldrum', 'Still End', 'Smooth', 'Even Keel'],
    tags: ['flat', 'baths', 'quiet'], look: LOOKS.calms, people: REGION_PEOPLE.calms, sound: REGION_SOUND.calms,
    names: { BLOCK_PRIDE: REGION_PRIDE.calms.concat(BLOCK_PRIDE), centreNames: ['The {block} Long Bath', 'The Long Bath', 'The {avenue} Bath'] },
    mix: { rooms: [R.clinic, R.choir, R.notes, R.laundry, R.score],
      xl: [['openwater', 5], ['baths', 2], ['reading', 2]], l: [['stillroom', 2], ['naming', 2], ['turnroom', 2]],
      trades: ['tea', 'herbs', 'larder', 'felt', 'books', 'crocks', 'sleeves', 'mender', 'cress'],
      court: [['plunge', 6], ['tables', 3], ['garden', 2]], centre: 'longbath', xlChance: 0.5 },
    plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 4] } },
  { id: 'walks', name: 'the Walks', map: '#c8a878',
    blurb: 'Rope walks along the axis, cord and nets for half the row, and no swell talk before the gong.',
    share: { low: 35, middle: 8, high: 0 },
    quarters: ['Ropewalk', 'Twistings', 'Laid Line', 'Hawser', 'Netloft', 'Braid', 'Splice', 'Whipping', 'Lanyard Yard', 'Halyard', 'Cordage',
      'Strand End', 'Bight', 'Hitch', 'Fid', 'Serving', 'Marline', 'Ratline', 'Reeve', 'Becket', 'Clew', 'the Jack', 'Long Walk'],
    tags: ['rope', 'works', 'gong'], look: LOOKS.walks, people: REGION_PEOPLE.walks, sound: REGION_SOUND.walks,
    names: { BLOCK_PRIDE: REGION_PRIDE.walks.concat(BLOCK_PRIDE) },
    mix: { rooms: [['clinic', 'CLINIC · HANDS', 'cord burns seen at once'], R.laundry, R.nursery, R.score, R.toys, R.day],
      xl: [['ropewalk', 7], ['workshops', 2], ['school', 2]], l: [['lamplot', 2], ['square', 3]],
      trades: ['chandler', 'chandler', 'mender', 'tailor', 'noodles', 'baker', 'felt', 'kites'],
      court: [['market', 3], ['games', 3], ['tallyboard', 3]], centre: 'millroom', xlChance: 0.6 },
    plan: { courtHalf: [20, 24], courtBack: [14, 20], decks: [2, 4] } },
  { id: 'rows', name: 'the Rows', map: '#b9c4c4',
    blurb: 'Most of Squall: families, schools and laundry crews, mildly for the swell and talking about Draw Day.',
    share: { low: 30, middle: 50, high: 11 },
    quarters: ['Fairweather', 'Settled', 'Upper Settled', 'Lower Settled', 'Mildmay', 'Bright Spells', 'Clearings', 'Glass Rising', 'Fine End',
      'Dewpoint', 'Mizzle', 'Haar', 'Close', 'Overcast', 'Mild Spell', 'Long Middle', 'Twelve Rows', 'Standfast', 'Halfway', 'Plumbline', 'Commonside', 'Steadings'],
    tags: ['families', 'draw', 'school'], look: LOOKS.rows, people: REGION_PEOPLE.rows, sound: REGION_SOUND.rows,
    names: { BLOCK_PRIDE: REGION_PRIDE.rows.concat(BLOCK_PRIDE) },
    mix: { rooms: [R.clinic, R.choir, R.office, R.laundry, R.nursery, R.toys, R.score],
      xl: [['school', 3], ['baths', 2], ['playhall', 2], ['openwater', 1], ['ropewalk', 0.4]], l: [['turnroom', 3], ['lamplot', 2.5], ['naming', 1.5]],
      trades: ['baker', 'greens', 'tea', 'noodles', 'mender', 'toys', 'second', 'books', 'cress'],
      court: [['fountain', 2], ['bandstand', 2], ['garden', 2], ['market', 2], ['games', 2], ['tables', 2], ['tallyboard', 3], ['ripple', 1]], centre: 'millroom', xlChance: 0.55 },
    plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 6] } },
  { id: 'quays', name: 'the Quays', map: '#56666e',
    blurb: "The Lodges, the market and the night crews, on the other side of the day: breakfast at half past four in the afternoon.",
    share: { low: 4, middle: 0, high: 0 },
    quarters: ['Staithe', 'Hithe', 'Wharf', 'Landing', 'Bollards', 'Capstan', 'Ballast', 'Lading', 'Quayhead', 'Slipway', 'Pierhead', 'Weighbridge',
      'Manifest', 'Tally End', 'First Watch', 'Middle Watch', 'Morning Watch', 'Late Lamps', 'Night Sort', 'Cratefield', 'Lodge Row', 'Gateside'],
    // the Quays' streets never go below half at night (the design's lamp hours): the drum's own night level is 0.22
    lamps: [{ from: 23, to: 6.5, level: 0.5 }],
    tags: ['night', 'lodges', 'crews'], look: LOOKS.quays, people: REGION_PEOPLE.quays, sound: REGION_SOUND.quays,
    names: { BLOCK_PRIDE: REGION_PRIDE.quays.concat(BLOCK_PRIDE) },
    mix: { rooms: [R.day, ['laundry', 'LAUNDRY', 'from one in the morning · the night crews were here first'], R.clinic, R.letters, R.score],
      xl: [['inn', 2], ['market', 3], ['baths', 2]], l: [['square', 2], ['dimwood', 1]],
      trades: ['noodles', 'noodles', 'tea', 'laundry', 'baker', 'second', 'lamps', 'crocks'],
      court: [['market', 4], ['tables', 2], ['tallyboard', 3]], centre: 'millroom', xlChance: 0.5 },
    plan: { courtHalf: [20, 24], courtBack: [14, 20], decks: [2, 5] } },
  { id: 'plots', name: 'the Plots', map: '#7d7a4c',
    blurb: 'Growers under pooled light, the dimmest streets in the drum, against the hour and not the water.',
    share: { low: 0, middle: 15, high: 48 },
    quarters: ['Cress Beds', 'Bean Row', 'Runner Row', 'Cloche', 'Cold Frame', 'Dibber', 'Trug', 'Seedtray', 'Pricking Out', 'Hardening Off', 'Lampfield',
      'Potting', 'Netting', 'Thinnings', 'Leek Trench', 'Sweetpea', 'Forcing', 'Sallow', 'Twine Garden', 'Allotment End', 'Plotland', 'Long Bed'],
    tags: ['growers', 'lamps', 'dusk'], look: LOOKS.plots, people: REGION_PEOPLE.plots, sound: REGION_SOUND.plots,
    names: { BLOCK_PRIDE: REGION_PRIDE.plots.concat(BLOCK_PRIDE) },
    mix: { rooms: [R.clinic, R.letters, R.notes, R.score, R.toys],
      xl: [['garden', 4], ['reading', 2], ['lamplot', 2]], l: [['lamplot', 5], ['stillroom', 2]],
      trades: ['greens', 'herbs', 'cress', 'cress', 'larder', 'crocks', 'chairs', 'books'],
      court: [['garden', 4], ['tables', 2], ['fountain', 2]], centre: 'millroom', xlChance: 0.6 },
    plan: { courtHalf: [20, 24], courtBack: [14, 20], decks: [2, 4] } },
];

// ---- the station (README "The station"; the design's section 8). Built like every drum's ring, with three galleries
// of cab doors round a tall well; instead of a Ledger the Day Board, instead of a guest desk the Lodge desk. The engine
// puts every drum's platform under Ring Two (frame `station`, z 625), so this is Station Ring Two, not the design's Five.
const DAY_BOARD = {
  1: ['SQUALL · STATION RING TWO · MONDAY', 'HOLLOW TURNS · 06 TO 12: DECKS 41 · 198 · 333 · 15 TO 21: DECKS 72 · 226 · 347',
    'SWELL HOUR · 12 TO 3 · OPEN TO ANYONE · CRESTS 1.6 M · SETS OF EIGHT', 'THE SWELL VOTE TOMORROW · POLLS 8 TILL 8 · THE COUNT AT 9 · LAST YEAR: KEEP 71 · FLAT 29',
    'DRAW DAY IN 41 DAYS · ABOUT 5,060 PERMITS AT THIS RING',
    'It turns to its second face: GUESTS AT THIS RING TONIGHT 36,410 · BEDS 41,000 · GLIDE TO GLOAMING EVERY 2 MINUTES · LAST AT 1 · BORN TODAY IN SQUALL 4,566 · DIED 4,563 · STAND UP SLOWLY.'],
  2: ['SQUALL · STATION RING TWO · TUESDAY', 'THE SWELL VOTE · TODAY · POLLS OPEN · CAST SO FAR: the figure turns while you read it.',
    'SWELL HOUR · 12 TO 3 · OPEN TO ANYONE', 'DRAW DAY IN 40 DAYS', 'Second face: GLIDE TO GLOAMING EVERY 2 MINUTES · STAND UP SLOWLY.'],
  3: ['SQUALL · STATION RING TWO · WEDNESDAY', 'THE SWELL VOTE · THIS YEAR: KEEP 71 · FLAT 29 · FLAT UP 692,512 · THE LAKE IS THE MARCHERS\' TILL 9',
    'SWELL HOUR · 12 TO 3 · OPEN TO ANYONE', 'DRAW DAY IN 39 DAYS', 'Second face: GLIDE TO GLOAMING EVERY 2 MINUTES · STAND UP SLOWLY.'],
};
const STATION = {
  plan: 'gallery', decks: 3, length: 70, width: 22, name: 'Station Ring Two', sub: 'Squall · the Glide platform · the Day Board',
  pal: { main: '#2d5f70', dark: '#13212a', wall: '#eef1ec', dado: '#4a5a63', vault: '#c9d0cf', brass: '#8f9a9c', yellow: '#f2c21b', floor: '#a39e93',
    border: '#4a5a63', edge: '#f2c21b', wood: '#c8a878', col: '#c9d0cf', gallery: '#2d5f70', sky: '#e6f4f6', letters: '#13212a', desk: '#c8a878',
    glowSky: '#dff2f4', glowGround: '#a39e93' },
  walls: { mat: 'tile', tint: '#eef1ec', dado: { h: 1.2, mat: 'tile', tint: '#9fd0d6' } }, floor: { mat: 'terrazzo', tint: '#b8b2a6', edge: '#f2c21b', border: '#4a5a63' },
  ceiling: { mat: 'diffuser', tint: '#e6f4f6' },
  lamp: { K: 4300, color: '#dff4f2', power: 1.0, kind: 'panel' }, glow: 1.05, plants: ['fern', 'fine'],
  sign: { text: 'Squall · Station Ring Two', sub: 'Glide platforms · the Lodge desk · cabs · stand up slowly' },
  notices: [
    'STAND UP SLOWLY.',
    { kind: 'board', title: 'The Lodge', lines: ['Three nights, a bunk, a key', 'A towel chit for any robe house', 'A turn card: swell hour is yours', 'Chalk your drum on the stair'] },
    'GUESTS: THE MILL TABLE IS YOURS AS WELL. SIT ANYWHERE.',
    { kind: 'board', title: 'The swell vote', lines: ['Polls 8 till 8 at every lobby', 'The count at 9, Tern Avenue', 'Last year: Keep 71 · Flat 29', 'Guests may carry a pole'] },
    'DRAW DAY IN 41 DAYS · ENTRIES AT THE RING BY THE 30TH · GOOD LUCK, OR NEXT YEAR\'S.',
    { kind: 'poster', text: 'Swell hour · noon to three', sub: 'open to anyone · the racks open at eleven' },
  ],
  board: {
    title: 'The Day Board', from: 'Squall · Station Ring Two', prompt: 'Read the Day Board',
    lines: ['SWELL HOUR 12 TO 3 · OPEN TO ANYONE', 'THE SWELL VOTE · POLLS 8 TILL 8 · THE COUNT AT 9', 'DRAW DAY IN 41 DAYS'],
    palette: { ground: '#13212a', ink: '#eef1ec', dim: '#6d8a94', accent: '#9fd0d6', here: '#f2c21b', frame: '#2d5f70' },
    read: (game) => DAY_BOARD[Math.max(1, Math.min(3, (game && game.clock && game.clock.day) || 1))],
  },
  capsule: { body: '#9fd0d6', band: '#13212a', number: 'CAR 4566', interior: true },
  berths: { n: 5, kinds: ['shut', 'loop', 'arrive', 'car', 'shut'], screen: 'glass', dest: ['SHUT', 'TO GLOAMING', 'FROM GLOAMING', 'TO GLOAMING', 'SHUT'],
    pal: { main: '#2d5f70', dark: '#13212a', brass: '#8f9a9c', yellow: '#f2c21b' } },
  desk: { who: 'ilari', name: 'The Lodge desk', sign: 'Ring Two Lodge · Guests', signSub: 'keys · towel chits · turn cards', body: '#2d5f70', top: '#c8a878',
    lines: ["Morning. Have you been in yet? No, you've only just got off the glide. You will.",
      "Three nights, a bed at the Lodge, and the Mill table's free to everyone anyway. You've no deck, so here's what you do have.",
      'A key, room 3.14. A towel chit: a robe and a towel free at any robe house for three days. And your turn card. GUEST · NO DECK · SWELL HOUR IS YOURS · FOR THE REST, ANY DECK THAT IS UP MAY TAKE YOU IN.',
      "Up the lift to Saltings, straight overhead. The Mill Room for whatever is under the lid. And at noon, a cab to the lake, because everybody does once, and you might as well get it over with."] },
  counter: { name: 'The ring counter', sign: 'Ring counter', signSub: 'broth with sea lettuce · free',
    lines: ['A cup of broth with sea lettuce from the strain library and a salted rice ball, free, handed through the hatch under a lid.',
      'The chalk: Today: sea lettuce. Tomorrow: sea lettuce. Vote day: sea lettuce, and yellow rice for both sides.'] },
  lobby: { name: 'The Ring Two cab lobby', posters: ['Saltings, straight overhead', 'The lake, Paddle Square: noon'] },
  stop: { sub: 'the Glide platform, the Day Board, the Lodge desk' },
};

// ---- the Hollow (README "The Hollow"; the design's section 7). x round the floor from the home meridian, z along.
// The lake lies along the drum's round from the paddle works (x -1,300) to the beach (x 1,300), z 1,600 to 2,150, with
// straight banked sides behind a stone kerb. The swell, the paddle works, Paddle Square's racks and the shaped bed
// belong to the landmark squall-swell; here is the plain floor they stand on.
const HOLLOW = {
  seed: 42, relief: 0.55, base: 'lawn',
  kinds: {
    lawn: { tree: 0.012, clump: [0.78, 0.25], trees: [['park', 0.7], ['birch', 0.3]] },
    wood: { tree: [0.5, 0.3], trees: [['yew', 0.45], ['birch', 0.4], ['park', 0.15]] },
    backwood: { like: 'wood', tree: [0.45, 0.3], trees: [['park', 0.5], ['birch', 0.25], ['conifer', 0.25]] },
    plots: { like: 'field', tints: [[112, 128, 66], [150, 118, 84], [92, 118, 62], [176, 164, 110], [124, 98, 72], [136, 150, 88]], strips: { patch: 10 }, tree: 0, steps: 0 },
    sand: { tint: [232, 220, 192], noPath: true },
    grounds: { like: 'green', tint: [150, 196, 120] },
  },
  ends: [{ kind: 'wood', depth: 750, wobble: 110, at: 'front' }, { kind: 'backwood', depth: 750, wobble: 130, at: 'back' }],
  patchwork: { scale: 520, kinds: [{ kind: 'meadow', below: 0.3 }] },
  areas: [
    { kind: 'orchard', x: [1700, 3400], z: [750, 3000] },
    { kind: 'garden', x: [-3300, -2400], z: [750, 3000] },
    { kind: 'grounds', x: [-2400, -1600], z: [1000, 2750], flatten: 0.8 },
    { kind: 'plots', x: [3400, 4712], z: [750, 3000] }, { kind: 'plots', x: [-4712, -3300], z: [750, 3000] },
    // the shore band each side (the design's ground): 15 m of sand at the water, a strip of lawn for the huts and racks, and the 8 m lit promenade
    { kind: 'paved', x: [-1300, 1300], z: [1556, 1564] }, { kind: 'sand', x: [-1300, 1300], z: [1585, 1600] },
    { kind: 'sand', x: [-1300, 1300], z: [2150, 2165] }, { kind: 'paved', x: [-1300, 1300], z: [2186, 2194] },
    // the beach at the spinward end, and its lawns
    { kind: 'sand', x: [1300, 1420], z: [1560, 2190] },
  ],
  greens: [
    { x: -1380, z: 1875, rx: 40, rz: 315, shape: 'rect', kind: 'paved', name: 'Paddle Square', place: 'squall-paddle-square', flatten: 2.5, margin: 0 },
    { x: 1360, z: 1875, rx: 60, rz: 315, shape: 'rect', kind: 'sand', name: 'the beach', place: 'squall-beach', flatten: 1.5, margin: 0 },
    { x: 400, z: 2650, rx: 400, rz: 250, shape: 'rect', kind: 'meadow', name: 'the kite field', place: 'squall-kite-field', flatten: 1, margin: 0 },
    { x: -2000, z: 1875, rx: 390, rz: 860, shape: 'rect', kind: 'grounds', name: 'the Grounds', place: 'squall-grounds', flatten: 1.5, margin: 0 },
    { x: 1870, z: 1875, rx: 110, rz: 60, shape: 'rect', kind: 'paved', name: 'the still pools', place: 'squall-still-pools', flatten: 2, margin: 0 },
    { x: -2850, z: 1875, rx: 60, rz: 60, kind: 'paved', name: 'the Glass', place: 'squall-glass', flatten: 2, margin: 0.2 },
  ],
  wall: { kind: 'paved', depth: 26 },
  paths: { step: [260, 380], z0: 750, wander: 0, skip: 0.35, width: 4, tex: 'terrazzo', tint: [226, 224, 214], lamps: 0.45, axis: true, round: true, edge: { w: 0.5, tint: [74, 90, 99] } },
  water: [
    { kind: 'pool', name: 'the lake', rect: [-1300, 1600, 1300, 2150], corner: 8, edge: 'stone' },
    { kind: 'pool', name: 'the still pools', rect: [1790, 1840, 1840, 1860], edge: 'stone' }, { kind: 'pool', name: 'the still pools', rect: [1900, 1840, 1950, 1860], edge: 'stone' },
    { kind: 'pool', name: 'the still pools', rect: [1790, 1890, 1840, 1910], edge: 'stone' }, { kind: 'pool', name: 'the still pools', rect: [1900, 1890, 1950, 1910], edge: 'stone' },
    { kind: 'mirror', name: 'the Glass', disc: [-2850, 1875, 30] },
  ],
  waterLook: { body: [0.02, 0.075, 0.085], shallow: [0.16, 0.38, 0.4], deep: [0.012, 0.07, 0.12], bedShallow: [214, 206, 182], bedDeep: [58, 98, 104] },
  // Squall's dawns and dusks are plain white ramps: it goes to Gloaming when it wants a painted dusk
  light: { kNoon: 5800, kLow: 4300 },
  zone: { name: 'The Hollow', sub: 'Squall · the lake and the swell', place: 'hollow' },
  // on the back promenade by the paddle works, looking spinward down the lake as it climbs round the drum
  spawn: { x: -1236, z: 2200, yaw: 1.3 },
  pavilion: { tints: ['#9fd0d6', '#2d5f70', '#d9643f', '#eef1ec'], stone: '#eef1ec', roof: '#4a5a63' },
  features: [
    { kind: 'benches', along: [[-1210, 2184], [-620, 2184]], n: 14 },
    { kind: 'benches', along: [[-1210, 1566], [-620, 1566]], n: 14 },
    { kind: 'lamps', along: [[-1260, 2176], [-660, 2176]], n: 6, K: 4000, power: 1.1 },
  ],
};

export const profile = {
  id: 'squall', name: 'Squall', row: 'Weather Row', kind: 'a steady drum', motto: 'Stand up slowly.',
  title: { kicker: 'A steady drum on Weather Row', sub: 'Three nights in Squall' },
  titleSpawn: ['hollow', 1, 13.5],
  words: {
    centre: 'Mill Room', theCentre: 'the Mill Room', centres: 'Mill Rooms', centreBoast: 'the Mill table, free to all',
    centreToday: 'Under the lid', centrePrompt: 'Lift the lid', guest: 'guest',
    station: 'Station Ring Two', stationSub: 'the Glide platform, the Day Board, the Lodge desk',
  },
  // Squall lends lidded cups like any drum; it keeps no Margin, no Ledger, no hall cooks and no Long Flight
  customs: ['lids'],
  clock: { days: ['Monday', 'Tuesday', 'Wednesday', 'the fourth morning'], after: 'another day', start: [1, 9.667], festive: 0, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },
  look: BASE_LOOK,
  regions: REGIONS,
  pinned: PINS.map((p) => ({ at: [p[0], p[1], p[2]], region: p[3] })).concat(NAMED_QUARTERS),
  named: [
    { at: [0, 0, 3], name: 'Saltings', avenue: 'Ballast Front', street: 'Laver Steps', hall: 'The Saltings Mill Room', cook: 'Mette Kessel', middle: 'market', centre: 'millroom',
      dish: ['broth with sea lettuce', "The ring counters' broth, made at home. Green, salty, and gone by one."] },
  ],
  centreNames: ['The {block} Mill Room', 'The Mill Room', 'The {avenue} Mill'],
  people: PEOPLE,
  sound: SOUND,
  station: STATION,
  hollow: HOLLOW,
  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
