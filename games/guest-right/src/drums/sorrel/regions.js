// Sorrel's seven kinds of quarter (content/drums/sorrel.md, section 3), with their looks, word lists, mixes, courts,
// people and sound. Ids are the design's: arcades, bonedecks, doorsteps, crewrows, benches, hazels, ups.
// Shares are the design's by band, tilted by Ring and Hour as its table says (weight(q), README "A region's share
// tilted"). A quarter spans three Rings, so a Ring's factor counts for the part of the quarter's Rings it is: a
// quarter touching Ring Seven among three is half as thick again for a third of it. Hours count whole (the quarter's
// middle). Each region also has its own notices (content_notices.js).
// Lot keys a mix names that nobody has built yet fall back to the plain shop, room, special or hall (KEYS.md):
//   centre.lidhall; special.ballhall, special.guestinn, special.remakeyard, special.clubroom, special.warmfloor;
//   room.hourboard, room.knotlarder, room.wheelroom; shop.gincellar, shop.lidsmith, shop.hourdish; middles pearwall,
//   dimwood, spinpitch.
import { ARCADES, BONEDECKS, DOORSTEPS, CREWROWS, BENCHES, HAZELS, UPS } from './looks.js';
import { NOTICES_ARCADES, NOTICES_BONEDECKS, NOTICES_DOORSTEPS, NOTICES_CREWROWS, NOTICES_BENCHES, NOTICES_HAZELS, NOTICES_UPS } from './content_notices.js';
import { HAZEL_FIRST, HAZEL_LAST, DISHES_BONEDECKS, DISHES_DOORSTEPS, DISHES_CREWROWS, DISHES_BENCHES, DISHES_HAZELS, DISHES_UPS } from './content_city.js';

// A Ring tilt for a quarter: factor f over the part of its Rings that are in the set, 1 over the rest.
const ringTilt = (q, set, f) => { const n = q.rings.length; let k = 0; for (const r of q.rings) if (set.indexOf(r) >= 0) k++; return n ? 1 + (f - 1) * k / n : 1; };
const inHours = (q, names, f) => (names.indexOf(q.hourName) >= 0 ? f : 1);

// rooms a block keeps: [use, sign, sub]
const R = {
  clinic: ['clinic', 'CLINIC', 'walk in · lids on the cups'],
  clinicBone: ['clinic', 'CLINIC', 'the measuring wall · bone days Thursday'],
  clinicDose: ['clinic', 'CLINIC', 'dose and bone · crews first on Mondays'],
  clinicUps: ['clinic', 'CLINIC', 'knees, eyes and bone · walk in slowly'],
  office: ['office', 'BLOCK OFFICE', 'the court clerk · the light vote'],
  laundry: ['laundry', 'LAUNDRY', 'night price from one · machine 4 walks'],
  laundryDye: ['laundry', 'LAUNDRY', 'dye-safe · night price from one'],
  choir: ['choir', 'CHOIR ROOM', 'Tuesdays and Fridays · one tenor, sometimes'],
  choirQuiet: ['choir', 'CHOIR ROOM', 'the quiet choir · we sing under our breath'],
  choirElders: ['choir', 'ELDERS’ CHOIR', 'Wednesdays · we do not hurry'],
  nursery: ['nursery', 'NURSERY', 'day nursery · socks on'],
  hourboard: ['hourboard', 'TURN BOARD', 'Hollow turns · swaps · hours given'],
  hourboardUps: ['hourboard', 'HOUR BOARD', 'hours given · to whoever stayed late'],
  knotlarder: ['knotlarder', 'KNOTLARDER', 'fifty-five days · spare days for anybody'],
  wheelroom: ['wheelroom', 'WHEEL ROOM', 'wheels not buttons · drill first Monday'],
  letters: ['letters', 'LETTER ROOM', 'letters written and read · any drum'],
  worlds: ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'],
  notes: ['notes', 'NOTE ROOM', 'the yearly notes come in here'],
  tea: ['tea', 'TEA DANCE', 'Thursdays · half a g'],
};

// The Arcades: the middle of Sorrel, doing the washing. Spinward arcades with slow trolleys, pear walls in the courts.
const arcades = {
  id: 'arcades', name: 'the Arcades', map: '#a7b08a',
  blurb: 'The middle of Sorrel, doing the washing: leaf doors on long arcades, a slow trolley, pears on the court wall and a vote about the light.',
  share: { low: 20, middle: 38, high: 10 },
  quarters: ['Ashgrove', 'Larchmere', 'Netherby', 'the Saltings', 'Pear Street', 'Ashby', 'Hornbeam Hill', 'Linden Green', 'Medlar End', 'Whitebeam',
    'Beechcombe', 'Elmhurst', 'Hollyshaw', 'Maplewood', 'Wychley', 'Fernings', 'Cedarby', 'Long Trolley', 'Lids On', 'Warm Then White',
    'the Sixty-Five', 'Second Lid', 'Pewterings'],
  tags: ['ordinary', 'washing'],
  look: ARCADES,
  names: { NOTICES: NOTICES_ARCADES, centreNames: ['{block} Mill Hall', '{block} Mill Hall', 'The {avenue} Mill Hall'] },
  mix: {
    rooms: [R.clinic, R.office, R.laundry, R.choir, R.nursery, R.hourboard, R.knotlarder, R.knotlarder, R.wheelroom],
    xl: [['school', 3], ['baths', 2], ['ballhall', 1.4], ['reading', 1.5], ['playhall', 1.2], ['remakeyard', 0.6]],
    l: [['clubroom', 3], ['warmfloor', 3], ['naming', 1.5], ['stillroom', 1], ['square', 1.5]],
    trades: ['greens', 'baker', 'mender', 'larder', 'herbs', 'tea', 'laundry', 'chairs', 'books', 'toys', 'second', 'gincellar', 'gincellar', 'lidsmith', 'hourdish', 'hourdish'],
    court: [['pearwall', 5], ['garden', 1], ['fountain', 1], ['bandstand', 1], ['tables', 1]],
    centre: 'lidhall', xlChance: 0.5,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 20], decks: [3, 6] },
  people: { kerchief: 0.18, satchel: 0.14, apron: 0.06 },
  sound: {
    crowd: 1, surface: { tile: 'stone' },
    add: [
      { kind: 'sfx', names: ['lid-up', 'lid-down', 'cup'], perSecond: 0.1, near: 5, far: 22 },
      { kind: 'bells', pattern: 'random', every: 40, notes: [79], level: 0.35, lp: 3000 },
      { kind: 'music', cue: 'busker', level: 0.35, duty: 0.4, lp: 2400, hours: [17, 21] },
    ],
  },
};

// The Bone Decks: families raising children near full weight. Chalk on every floor, forms on the landings, the Morning.
const bonedecks = {
  id: 'bonedecks', name: 'the Bone Decks', map: '#c8b860',
  blurb: 'Families raising children near full weight: pear doors, chalk on every floor, outgrown shoes on the landings and the Morning\'s slate in every lobby.',
  share: { low: 34, middle: 6, high: 0 },
  weight: (q) => inHours(q, ['Hare', 'Lark'], 1.3),                                   // design: ×1.3 in Hare and Lark
  quarters: ['Full Weight Row', 'Bone Day', 'Hazelby', 'Birchgreen', 'Ashcote', 'Larchley', 'Yewhill', 'Poplar End', 'Aspen Over', 'Crabgill',
    'Walnutworth', 'Cherryings', 'Hand\'s Width', 'Let Out Twice', 'the Fold', 'Second Seam', 'Outgrown', 'Little Heavy', 'Scooter Hill', 'Sugar Bun',
    'Comb Toffee', 'School Gate'],
  tags: ['children', 'school'],
  look: BONEDECKS,
  names: { HALL_DISHES: DISHES_BONEDECKS, NOTICES: NOTICES_BONEDECKS, centreNames: ['{block} Mill Hall', 'The {street} Mill Hall'] },
  mix: {
    rooms: [R.nursery, R.nursery, R.clinicBone, R.office, R.laundry, R.hourboard, R.hourboard, R.knotlarder],
    xl: [['school', 5], ['ballhall', 3], ['playhall', 1.2], ['baths', 1]],
    l: [['warmfloor', 8], ['cradle', 2], ['naming', 1.5], ['clubroom', 1]],
    trades: ['baker', 'baker', 'greens', 'mender', 'tailor', 'tailor', 'toys', 'second', 'laundry', 'hourdish', 'lidsmith'],
    court: [['spinpitch', 6], ['games', 2], ['garden', 1]],
    centre: 'lidhall', xlChance: 0.7,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [16, 20], decks: [2, 4] },
  people: {
    satchel: 0.34, patch: 0.5, patches: ['#b9ae55', '#56702f', '#b9ae55', '#2c5d8f', '#7b2236'], kerchief: 0.12,
    tops: ['#cdbf9e', '#4a5157', '#5e6650', '#b9ae55', '#56702f', '#cdbf9e', '#2c5d8f', '#f3eee2', '#7b2236', '#b0834f', '#4f86ad', '#3d9455'],
    garment: { short: 3, long: 0.8, skirt: 1.2, none: 1.6 },
  },
  sound: {
    crowd: 1.15, kids: 1.7, talk: 1.1, bright: 0.1,
    add: [
      { kind: 'sfx', names: ['ball-bounce', 'ball-throw', 'ball-catch'], perSecond: 0.28, near: 8, far: 40 },
      { kind: 'chalk', level: 0.45 },
      { kind: 'crowd', crowd: 'game', level: 0.35, hours: [15.5, 19] },
    ],
    at: [{ hours: [13, 14.5], kids: 0.6, crowd: 0.8 }],
  },
};

// The Doorsteps: people who came from elsewhere, or go elsewhere every day. Thickest over the station rings.
const doorsteps = {
  id: 'doorsteps', name: 'the Doorsteps', map: '#8f969a',
  blurb: 'Swappers, commuters, lodgers and innkeepers over the station rings: luggage on the steps, every drum\'s colours on lent curtains, lamps on all night.',
  share: { low: 20, middle: 6, high: 0 },
  weight: (q) => (q.band === 'low' ? ringTilt(q, [2, 4, 6, 8], 2) : 1) * inHours(q, ['Fox'], 1.5),   // ×2 in the even Rings on the Low decks; ×1.5 in Fox
  quarters: ['the Doorstep', 'the Swap', 'the Early', 'the Tables', 'Chalk Stair', 'Three to a Cab', 'Landing', 'Kettle On', 'Refuge Cake', 'First Glide',
    'Last Glide', 'Platform Five', 'Both Ways', 'Luggage Row', 'Firby', 'Spruceley', 'Saltcote', 'Poplarings', 'Mulberry Over', 'Figgill',
    'Oliveworth', 'Two Bottles'],
  tags: ['strangers', 'glide'],
  look: DOORSTEPS,
  // lit all night near the platforms (section 2): the lamps hold most of their level through the lamp-night
  lamps: [{ from: 23, to: 6.5, level: 0.7 }],
  names: { HALL_DISHES: DISHES_DOORSTEPS, NOTICES: NOTICES_DOORSTEPS, centreNames: ['{block} Mill Hall', 'The {avenue} Mill Hall', '{block} Mill Hall'] },
  mix: {
    rooms: [R.letters, R.worlds, R.clinic, R.laundry, R.laundry, R.hourboard, R.wheelroom],
    xl: [['guestinn', 3], ['market', 2], ['baths', 2], ['workshops', 1.5], ['ballhall', 0.8], ['remakeyard', 0.5]],
    l: [['stillroom', 3], ['clubroom', 0.6], ['warmfloor', 1], ['square', 1.5]],
    trades: ['noodles', 'noodles', 'tea', 'laundry', 'laundry', 'second', 'mender', 'books', 'gincellar', 'gincellar', 'hourdish', 'hourdish', 'kites'],
    court: [['market', 3], ['tables', 2], ['games', 2], ['spinpitch', 1]],
    centre: 'lidhall', xlChance: 0.6,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 16], decks: [2, 4] },
  people: {
    tops: ['#c9552e', '#2f6f8f', '#e0a040', '#6c9a4c', '#d4878a', '#4f86ad', '#cdbf9e', '#4a5157', '#f0d070', '#5e6650', '#b5653a', '#3a8a8a', '#e9e2d0'],
    bags: ['#6b4a2f', '#4a3020', '#2f6f8f', '#c9552e', '#5e6650', '#8a6240'], satchel: 0.4, hat: 0.1, sash: 0.3,
    // commuters home on the last glides and lodgers on other drums' clocks: four in ten keep hours two late, which
    // agrees with the lamps held up all night
    shift: -2, shiftShare: 0.4,
    garment: { short: 2, long: 2, skirt: 1, none: 1 },
  },
  sound: {
    crowd: 1.25, talk: 1.2, bright: 0.15, reverb: { felt: 'ring', room: 'ring' },
    voice: { range: 1.15 },
    add: [
      { kind: 'sfx', names: ['door', 'clunk', 'chime', 'laugh'], perSecond: 0.12, near: 6, far: 30 },
      { kind: 'sfx', names: ['lid-up', 'lid-down', 'cup', 'pour'], perSecond: 0.08, near: 5, far: 20 },
      { kind: 'hum', level: 0.5 },
    ],
  },
};
// The Crew Rows: the families of the crews who work outside the turning drum, in sixes and in weeks. Wolf on every rail.
const crewrows = {
  id: 'crewrows', name: 'the Crew Rows', map: '#b05060',
  blurb: 'The back crews\' families: doors in sixes, a sled boot on the step for out and both for home, Wolf\'s crimson on every rail, the loudest choirs.',
  share: { low: 14, middle: 12, high: 6 },
  weight: (q) => inHours(q, ['Wolf'], 2),                                             // ×2 in Wolf
  quarters: ['Sixes', 'Still Side', 'Dose Board', 'Crew Pot', 'Six to a Pot', 'Long Sled', 'Panel End', 'Jacket Row', 'Moat Steps', 'Howl', 'the Bruise',
    'Wolfhurst', 'Fir Combe', 'Pineworth', 'Spruce End', 'Crabgill', 'Hornbeam Hill', 'Elmcote', 'Boxley', 'Bronze Six', 'Turnover', 'Seven Weeks Out'],
  tags: ['crews', 'sixes'],
  look: CREWROWS,
  // the whitest light in the drum, and some of it kept up through the night for the crews on sled-watch time
  lamps: [{ from: 23, to: 6.5, level: 0.45 }],
  names: { HALL_DISHES: DISHES_CREWROWS, NOTICES: NOTICES_CREWROWS, centreNames: ['{block} Mill Hall', 'The {avenue} Mill Hall'] },
  mix: {
    rooms: [R.wheelroom, R.wheelroom, R.clinicDose, R.hourboard, R.letters, R.laundry, R.knotlarder],
    xl: [['baths', 3], ['workshops', 2], ['remakeyard', 1.5], ['school', 1]],
    l: [['clubroom', 3], ['stillroom', 3], ['square', 1]],
    trades: ['hourdish', 'hourdish', 'tea', 'noodles', 'laundry', 'mender', 'shoes', 'shoes', 'gincellar', 'lidsmith', 'larder'],
    court: [['tables', 3], ['games', 2], ['bandstand', 2]],
    centre: 'lidhall', xlChance: 0.5,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 4] },
  people: {
    tops: ['#b23444', '#5c6672', '#b23444', '#5c6672', '#4a5157', '#33393d', '#cdbf9e', '#8a8f93'],
    linings: ['#b23444', '#5c6672', '#fbf5e8'], bottoms: ['#33393d', '#4a5157', '#2e3036', '#5c6672'],
    kerchief: 0.42, sash: 0.2, satchel: 0.06, hat: 0.1, height: 1.74,
    // "nobody keeps ordinary hours for long": a week out in the sleds and five in, so about three in ten are still on
    // sled-watch time, up through the small hours and asleep in the afternoon (the eight hours are this builder's guess)
    shift: 8, shiftShare: 0.3,
    garment: { short: 4, long: 1, skirt: 0.4, none: 1 },
  },
  sound: {
    crowd: 0.95, bright: 0.05, reverb: { felt: 'ring' }, surface: { tile: 'metal', stone: 'metal' },
    add: [
      { kind: 'music', cue: 'choir', level: 0.6, duty: 0.75, lp: 2400, hours: [19, 22] },
      { kind: 'sfx', names: ['clunk', 'door', 'lid-down'], perSecond: 0.08, near: 6, far: 28 },
    ],
    at: [
      { days: ['Friday'], hours: [18, 22], crockery: 1.5, talk: 1.3 },
      // the sled-watch crews about in the small hours: cups, lids and doors
      { hours: [0, 5], add: [{ kind: 'sfx', names: ['cup', 'lid-down', 'door'], perSecond: 0.06, near: 6, far: 24 }] },
    ],
  },
};

// The Benches: the makers and menders. Chairs waiting with tickets, cloth drying overhead, bench lamps in every window.
const benches = {
  id: 'benches', name: 'the Benches', map: '#4f7ab0',
  blurb: 'The makers and menders: chairs waiting with tickets on their arms, algae blue cloth drying over your head, a lamp in every bench window.',
  share: { low: 6, middle: 20, high: 4 },
  weight: (q) => ringTilt(q, [7], 1.5) * inHours(q, ['Moth', 'Lark'], 1.5),          // ×1.5 in Ring Seven, Moth and Lark
  quarters: ['Blue Street', 'Cuff Lane', 'Flute Row', 'Lampwrights\' Arcade', 'Liftwrights\' Row', 'the Chair Hospital', 'Last Table', 'Crates', 'Test Wall',
    'Offcut', 'Webbing', 'Re-sprung', 'Hem Weight', 'Lining', 'Seconds Bench', 'Elmworth', 'Ashworth', 'Boxhurst', 'Walnut Den', 'Mapleings',
    'Hornbeam Gill', 'Old Casing'],
  tags: ['makers', 'menders'],
  look: BENCHES,
  names: { HALL_DISHES: DISHES_BENCHES, NOTICES: NOTICES_BENCHES, centreNames: ['{block} Mill Hall', 'The {street} Mill Hall', '{block} Lid Wall'] },
  mix: {
    rooms: [R.office, R.laundryDye, R.clinic, R.wheelroom, R.wheelroom, R.hourboard, R.knotlarder],
    xl: [['remakeyard', 5], ['workshops', 3], ['market', 2]],
    l: [['studio', 4], ['stillroom', 1], ['square', 1]],
    trades: ['mender', 'tailor', 'dyer', 'dyer', 'flutes', 'chairs', 'chairs', 'lamps', 'sleeves', 'felt', 'lidsmith', 'gincellar', 'hourdish'],
    court: [['market', 3], ['tables', 2], ['games', 1]],
    centre: 'lidhall', xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 5] },
  people: {
    apron: 0.45, aprons: ['#8a8f93', '#5e6650', '#cdbf9e', '#2c5d8f', '#3f3127'],
    tops: ['#cdbf9e', '#4a5157', '#5e6650', '#2c5d8f', '#2c5d8f', '#3f3127', '#f3eee2', '#b9ae55'],
    linings: ['#2c5d8f', '#2c5d8f', '#2c5d8f', '#5e6650', '#7b2236'], kerchief: 0.16, satchel: 0.08, patch: 0.45,
  },
  sound: {
    crowd: 0.9, surface: { stone: 'wood', tile: 'wood' },
    add: [
      { kind: 'sfx', names: ['scissors', 'brush', 'drum-tap', 'paper'], perSecond: 0.16, near: 5, far: 26 },
      { kind: 'sfx', names: ['flute-note'], perSecond: 0.05, near: 10, far: 40, hours: [9, 21] },
      { kind: 'sfx', names: ['lid-up', 'lid-down'], perSecond: 0.05, near: 5, far: 20 },
    ],
  },
};

// The Hazels: blocks that spent their park light on a dim wood, generations ago, and voted to keep it every time since.
const hazels = {
  id: 'hazels', name: 'the Hazels', map: '#5e6650',
  blurb: 'Blocks that gave their light to a dim wood and their Hollow turns away: felt in the arcades, slate underfoot, lit like a cloudy evening.',
  share: { low: 6, middle: 18, high: 16 },
  weight: (q) => ringTilt(q, [1], 1.5) * inHours(q, ['Heron', 'Badger'], 1.5),       // ×1.5 in Ring One, Heron and Badger
  quarters: ['Hazeldim', 'Stillwood', 'Birchdim', 'Yewdim', 'Larchdim', 'Hollydim', 'Aspendim', 'Beechdim', 'Pinedim', 'Cedardim', 'Firdim', 'Fernshaw',
    'Cloudy Evening', 'Second Birch', 'Low Light', 'Owl\'s Hush', 'River Room', 'Felt Hung', 'the Shady Front', 'Early to Bed', 'Lovage Was Right',
    'Nobody Speaks'],
  tags: ['dim', 'quiet'],
  look: HAZELS,
  // early to bed: the lamps come halfway down at eight, when the woods go dark
  lamps: [{ from: 20, to: 23, level: 0.55 }],
  names: { BLOCK_FIRST: HAZEL_FIRST, BLOCK_LAST: HAZEL_LAST, HALL_DISHES: DISHES_HAZELS, NOTICES: NOTICES_HAZELS, centreNames: ['{block} Mill Hall', 'The {street} Mill Hall'] },
  mix: {
    rooms: [R.notes, R.letters, R.clinic, R.choirQuiet, R.hourboard, R.knotlarder, R.knotlarder],
    xl: [['reading', 3], ['baths', 1.5], ['garden', 1.5], ['theatre', 1.5]],
    l: [['stillroom', 3], ['studio', 2], ['dimwood', 3]],
    trades: ['books', 'books', 'tea', 'felt', 'lamps', 'herbs', 'crocks', 'chairs', 'larder'],
    court: [['dimwood', 1]],
    centre: 'lidhall', xlChance: 0.45,
  },
  plan: { courtHalf: [26, 28], courtBack: [20, 24], decks: [3, 6] },
  people: {
    tops: ['#5e6650', '#5e6650', '#3f3127', '#3f3127', '#4a5157', '#cdbf9e', '#4a4f40'],
    linings: ['#5e6650', '#e8c99a', '#7b2236', '#2c5d8f'], bottoms: ['#3f3127', '#2e241c', '#4a4038', '#33393d'],
    shoes: ['#3f3127', '#5e6650', '#4a4038', '#2e241c'], satchel: 0.2, shawl: 0.16, hat: 0.05,
    // "quiet, shady, early to bed": seven in ten up and to bed two hours early, as the lamps come down at eight
    shift: 2, shiftShare: 0.7,
  },
  sound: {
    crowd: 0.35, kids: 0.4, steps: 0.5, tunes: 0, bright: -0.3, reverb: 'felt', surface: 'felt',
    voice: { talk: 0.45, range: 0.85 },
    add: [{ kind: 'sfx', names: ['paper', 'book', 'cup'], perSecond: 0.05, near: 4, far: 16 }],
    beds: { court: { as: 'quiet' }, arcade: { crowd: 0.25 } },
  },
};

// The Ups: Sorrel's old, about a hundred to a hundred and twenty, in flats allotted at the Up Hall. Half a g.
const ups = {
  id: 'ups', name: 'the Ups', map: '#d8d0bc',
  blurb: 'The High decks, allotted by age: lamp white and pewter, carpet runners, a bench every thirty metres and a garden\'s glow under some doors.',
  share: { low: 0, middle: 0, high: 64 },
  quarters: ['the Garden Doors', 'Lamp Row', 'Gone Up', 'Up Hall', 'Another Year', 'Two Kettles', 'Lamp-Dawn', 'Bench Order', 'Robe Hook', 'Last Stair',
    'Spare Room', 'Slow Water', 'Oldest First', 'Garden Glow', 'Taken In', 'Linden Lees', 'Cherry Over', 'Mulberry Shaw', 'Figworth', 'Olive Hill',
    'Bayhurst', 'Myrtle Green'],
  tags: ['elders', 'allotted'],
  look: UPS,
  names: { HALL_DISHES: DISHES_UPS, NOTICES: NOTICES_UPS, centreNames: ['{block} Mill Hall', '{block} Tea Hall', 'The {avenue} Mill Hall'] },
  mix: {
    rooms: [R.clinicUps, R.tea, R.choirElders, R.notes, R.hourboardUps, R.hourboardUps, R.knotlarder],
    xl: [['dancehall', 3], ['baths', 2], ['reading', 2], ['garden', 2]],
    l: [['lamprow', 4], ['stillroom', 2], ['clubroom', 2.5]],
    trades: ['tea', 'tea', 'herbs', 'chairs', 'books', 'crocks', 'larder', 'tailor', 'mender', 'hourdish', 'gincellar', 'lidsmith'],
    court: [['garden', 3], ['bandstand', 1.5], ['tables', 1.5], ['pearwall', 2]],
    centre: 'lidhall', xlChance: 0.5,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 20], decks: [3, 6] },
  people: {
    tops: ['#f3eee2', '#f3eee2', '#8a8f93', '#8a8f93', '#cdbf9e', '#4a5157', '#5e6650', '#b0834f', '#4f86ad', '#7c5596', '#d2a21e', '#b56f98'],
    linings: ['#8a8f93', '#f3eee2', '#2c5d8f', '#b0834f', '#4f86ad', '#7c5596', '#b56f98', '#3d9455'],
    shawl: 0.3, shawlElder: 0.7, hat: 0.12, satchel: 0.06, height: 1.66,
  },
  sound: {
    crowd: 0.6, kids: 0.25, steps: 0.6, bright: -0.1, surface: { stone: 'carpet', tile: 'carpet' }, reverb: { ring: 'felt' },
    voice: { range: 0.85, pitch: 0.98 },
    add: [
      { kind: 'sfx', names: ['cup', 'lid-down', 'paper'], perSecond: 0.07, near: 5, far: 20 },
      { kind: 'music', cue: 'choir', level: 0.45, duty: 0.6, lp: 2000, hours: [14, 17] },
    ],
    at: [{ days: ['Thursday'], hours: [15, 17], tunes: 1.4, add: [{ kind: 'music', cue: 'court-evening', level: 0.5, duty: 0.8, lp: 2200 }] }],
  },
};

export const REGIONS = [arcades, bonedecks, doorsteps, crewrows, benches, hazels, ups];
