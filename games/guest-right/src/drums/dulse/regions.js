// Dulse's six kinds of quarter (content/drums/dulse.md, section 3), with their looks, word lists, mixes, courts,
// people, light and sound. Ids are the design's: windows, wallside, ownpot, tanks, landings, longtable.
// Lot keys a mix names that nobody has built yet fall back to the plain shop, room, special or hall (see KEYS.md):
//   centre.kettlehall, centre.pullroom, centre.potroom; special.strandhall, special.lidworks, special.lastdrum,
//   special.tally, special.dryroom; room.homework, room.screen; shop.toast, shop.kelp; middles stall, pegs, tanks.
// The kettle hall has four variants (section 5): each region that uses it says which in `hall` (LOOK.region.hall
// while a block is being built), with the hall's length and sittings.
import { WINDOWS, WALLSIDE, OWNPOT, TANKS, LANDINGS, LONGTABLE } from './looks.js';
import { DISHES_WALLSIDE, DISHES_OWNPOT, DISHES_TANKS, DISHES_LANDINGS, REGION_NOTICES } from './content_city.js';

// rooms a block keeps: [use, sign, sub]
const R = {
  homework: ['homework', 'HOMEWORK ROOM', 'tutors Monday to Thursday, five to seven · 0.4 a child'],
  screen: ['screen', 'SCREEN ROOM', 'a table out of sight, by the hour · nobody asks why'],
  laundry: ['laundry', 'LAUNDRY', 'the night price after ten · 0.2 a load'],
  clinic: ['clinic', 'CLINIC', 'walk in'],
  clinicWrist: ['clinic', 'CLINIC', 'the wrist nurse Tuesdays and Fridays · walk in'],
  nursery: ['nursery', 'NURSERY', 'day nursery · lids on the cups'],
  office: ['office', 'BLOCK OFFICE', 'the court clerk · breakfast chits and Hollow swaps'],
  officePot: ['office', 'BLOCK OFFICE', 'the court clerk · the hall fund figures on the door'],
  officeCert: ['office', 'BLOCK OFFICE', 'the certificate desk · renew by light'],
  letters: ['letters', 'LETTER ROOM', 'long letters read aloud on Sundays'],
  worlds: ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag home'],
  choir: ['choir', 'CHOIR ROOM', 'Wednesdays · not very good, very loud'],
  tea: ['tea', 'TEA DANCE', 'Thursdays after the third sitting'],
};

// Window courts: plainly ordinary. The young, the single, the just married, supper in full view.
const windows = {
  id: 'windows', name: 'the window courts', map: '#5a6890',
  blurb: 'Plainly ordinary: first rooms four metres by seven, sixty windows round a narrow court, nobody\'s curtain drawn at supper.',
  share: { low: 46, middle: 20, high: 6 },
  quarters: ['Fold', 'Sixty Lights', 'Undrawn', 'Facing', 'Over the Way', 'Supper Side', 'Lampwall', 'Clear Pane', 'Cross Court', 'the Galleries',
    'Two Doors Down', 'Gallery Five', 'Tea Towel', 'Kitchen Light', 'Busy Wall', 'Borrowed Chair', 'Open Sash', 'Plate Rack', 'Window Seat',
    'Steam Glass', 'Sill End', 'Party Wall'],
  tags: ['window', 'young', 'supper'],
  look: WINDOWS,
  hall: { variant: 'narrow', length: 56, sittings: 1, note: 'one sitting at noon; at supper the court eats at its windows and the kettle wall does most of the work' },
  notices: REGION_NOTICES.windows,
  names: { centreNames: ['{block} Kettle Hall', 'The {avenue} Kettles', "{first}'s Kettle Hall", '{block} Kettle Hall'] },
  mix: {
    rooms: [R.homework, R.screen, R.laundry, R.clinic, R.nursery, R.office],
    xl: [['school', 2], ['baths', 2], ['lidworks', 1], ['playhall', 1]],
    l: [['tally', 3], ['square', 1]],
    trades: ['toast', 'toast', 'baker', 'greens', 'noodles', 'second', 'mender', 'tea', 'laundry', 'toys', 'kelp'],
    court: [['stall', 5], ['tables', 2], ['garden', 2], ['tanks', 1]],
    centre: 'kettlehall', xlChance: 0.5,
  },
  // the narrow tall court: 24 to 30 m by 44 to 56 m, six decks (the generator's narrowest and deepest: see KEYS.md)
  plan: { courtHalf: [18], courtBack: [26], decks: [5, 6] },
  // the court lamps go down at seven so that the windows show
  lamps: [{ from: 19, to: 23, level: 0.55 }],
  people: {
    tops: ['#262E46', '#262E46', '#ECE4D2', '#ECE4D2', '#4A6D8C', '#8A2A30', '#F4E8C8', '#1E2438', '#9C978C', '#D2D8A8', '#E7C27A', '#5A6890'],
    bottoms: ['#262E46', '#211A10', '#3A3A44', '#9C978C', '#1E2438', '#4A4038'],
    apron: 0.14, satchel: 0.3, kerchief: 0.08, patch: 0.4, dyed: 0.14,
    garment: { short: 0.42, long: 0.18, skirt: 0.2, none: 0.2 },
  },
  sound: {
    crowd: 1.25, crockery: 1.5, kids: 1.15,
    add: [
      { kind: 'sfx', names: ['lid-up', 'lid-down', 'cup', 'plate', 'laugh', 'cutlery'], perSecond: 0.22, near: 5, far: 28, hours: [17.5, 21.5] },
      // the trombone, six to seven, somewhere round the court: a low brass call now and then
      { kind: 'calls', notes: [46, 50, 53, 58], every: 3, count: 1, length: 1.6, wave: 'saw', level: 0.45, lp: 1200, hours: [18, 19] },
      // and at seven it stops, and the court applauds, partly in thanks
      { kind: 'sfx', names: ['applause'], every: 5, near: 10, far: 30, hours: [19, 19.08] },
    ],
    at: [{ days: ['Friday'], hours: [19, 22], add: [{ kind: 'music', cue: 'court-evening', level: 0.7, duty: 0.7 }] }],
  },
};

// Wallside quarters: the famous thing in full. Pullers and their households, flour on everything.
const wallside = {
  id: 'wallside', name: 'the wallside quarters', map: '#d8c8a0',
  blurb: 'The famous thing in full: pullers and their households, flour to the elbow, strands on pegs, lengths called down the corridors.',
  share: { low: 4, middle: 12, high: 46 },
  // the pullers live near the walls they work: Rings One, Two, Eight and Nine (section 3)
  only: { rings: [1, 2, 8, 9] },
  quarters: ['Swing', 'Railside', 'Pegrow', 'Long Hank', 'Upwall', 'Fourteen Metres', 'Front Hang', 'Back Hang', 'Flourside', 'Ropewalk Hill',
    'Drawstring', 'Loopside', 'Strandgate', 'Wristwork', 'Benchend', 'Hookside', 'the Racks', 'Second Fold', 'Hangfast', 'Tallpeg', 'Wall Foot',
    'Nine Folds'],
  tags: ['pullers', 'noodle', 'flour'],
  look: WALLSIDE,
  notices: REGION_NOTICES.wallside,
  names: { HALL_DISHES: DISHES_WALLSIDE, centreNames: ['{block} Pullroom', 'The {street} Pullroom', "{first}'s Benches", '{block} Pullroom'] },
  mix: {
    rooms: [R.clinicWrist, R.laundry, R.office, R.homework],
    xl: [['strandhall', 3], ['baths', 2], ['inn', 1], ['lastdrum', 0.3]],
    l: [['dryroom', 3], ['stillroom', 1]],
    trades: ['noodles', 'noodles', 'kelp', 'herbs', 'mender', 'tailor', 'tea', 'greens', 'crocks'],
    court: [['pegs', 6], ['stall', 2], ['tables', 2]],
    centre: 'pullroom', xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 20], decks: [3, 6] },
  // pullers are on the walls by five and eat lunch at eleven; the lift is full of aprons at half past four (section 3)
  lamps: [{ from: 4.5, to: 6.5, level: 1 }],
  people: {
    tops: ['#F4E8C8', '#F4E8C8', '#ECE4D2', '#ECE4D2', '#7A5A2C', '#A98458', '#5E4420', '#E6DEC9', '#9C978C'],
    bottoms: ['#7A5A2C', '#5E4420', '#211A10', '#A98458', '#3A2E1C', '#9C978C'],
    aprons: ['#F4E8C8', '#ECE4D2', '#E6DEC9', '#F2EDE2'],
    shoes: ['#E6DEC9', '#D8D0BE', '#7A5A2C', '#211A10', '#5E4420'],
    apron: 0.55, kerchief: 0.42, satchel: 0.08, patch: 0.35, sash: 0.2, shift: 1.5, shiftShare: 0.5,
    garment: { short: 3, long: 1, skirt: 0.6, none: 1.2 },
    hairStyles: { short: 0.2, tied: 0.2, long: 0.06, bun: 0.14, cropped: 0.2, bald: 0.06, cap: 0.04, scarf: 0.2 },
  },
  sound: {
    crowd: 1.0, crockery: 1.1, bright: 0.1,
    add: [
      // dough slapped on a bench every few seconds from somewhere: low, dry, irregular
      { kind: 'sfx', names: ['drum-tap'], perSecond: 0.3, near: 6, far: 30, pitch: 0.7, lp: 900, gain: 0.8 },
      { kind: 'sfx', names: ['clunk', 'knock'], perSecond: 0.06, near: 8, far: 30, pitch: 0.8 },
      { kind: 'sfx', names: ['chime'], perSecond: 0.04, near: 20, far: 60 },
    ],
  },
};

// Own-pot quarters: the never-joined. Blocks that gave up their halls and cook at home.
const ownpot = {
  id: 'ownpot', name: 'the own-pot quarters', map: '#a0484e',
  blurb: 'The never-joined: blocks that voted their halls out for a kitchen in every flat. A slate on every door saying what is cooking.',
  share: { low: 6, middle: 24, high: 24 },
  quarters: ['Own Pot', 'Small Table', 'Kept Kitchen', 'Lidded Door', 'Closed Hob', 'Family Board', 'Four Chairs', 'the Larders', 'Our Supper',
    'Stock Hill', 'Housepot', 'Slow Cook', 'Simmerside', 'Crockery Yard', 'Hob End', "Grandmother's Pot", 'Steam Door', 'Supper Bell', 'Shut Lid',
    'One Kitchen', 'Potstead', 'the Spice Rows', 'Long Simmer'],
  tags: ['ownpot', 'homecooks'],
  look: OWNPOT,
  notices: REGION_NOTICES.ownpot,
  names: { HALL_DISHES: DISHES_OWNPOT, centreNames: ['{block} Pot Room', 'The {avenue} Pot Library', '{block} Lid Market', '{block} Pot Room'] },
  mix: {
    rooms: [R.clinic, R.laundry, R.nursery, R.officePot, R.letters],
    xl: [['school', 2], ['workshops', 2], ['reading', 1], ['baths', 1], ['lastdrum', 0.3]],
    l: [['tally', 2], ['dimwood', 1], ['square', 1]],
    trades: ['larder', 'larder', 'greens', 'greens', 'herbs', 'crocks', 'kelp', 'baker', 'tea', 'mender'],
    court: [['garden', 4], ['tables', 3], ['games', 3]],
    centre: 'potroom', xlChance: 0.5,
  },
  plan: { courtHalf: [20, 22], courtBack: [14, 18], decks: [2, 4] },
  // nothing through walls after ten, and the streets dim with it
  lamps: [{ from: 22, to: 23, level: 0.6 }],
  people: {
    tops: ['#8A2A30', '#8A2A30', '#9C978C', '#9C978C', '#B9B4A8', '#7A5A2C', '#6E2026', '#C4BFB2', '#5A4020'],
    bottoms: ['#5A4020', '#3A3430', '#9C978C', '#6E2026', '#211A10'],
    aprons: ['#8A2A30', '#9C978C', '#B9B4A8', '#7A5A2C'],
    apron: 0.3, satchel: 0.1, shawl: 0.16, shawlElder: 0.42, kerchief: 0.1,
    garment: { short: 0.3, long: 0.32, skirt: 0.22, none: 0.16 },
  },
  sound: {
    crowd: 0.7, talk: 0.75, crockery: 1.4,
    add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'chop', 'ladle', 'door'], perSecond: 0.14, near: 5, far: 22, lp: 2200 }],
    at: [{ hours: [22, 6], crowd: 0.25, beds: { arcade: 'quiet' } }],
  },
};

// Tank quarters: the makers. Keel crews, kelp cutters, bowl throwers; green light through the court tanks.
const tanks = {
  id: 'tanks', name: 'the tank quarters', map: '#4f8a72',
  blurb: 'The makers, near the Keel: kelp cutters, broth crews and bowl throwers, green light from the court tanks, boots in pairs by every door.',
  share: { low: 24, middle: 0, high: 0 },
  // near the Keel, decks 16 to 45 (section 3)
  only: { decks: [16, 45] },
  quarters: ['Lowglass', 'Greenwater', 'Fronds', 'Holdfast', 'Tankside', 'Stipe Row', "Cutters' End", 'the Gantries', "Four O'Clock", 'Oilskin',
    'Saltwash', 'Long Glass', 'Kelpgate', 'Dripside', 'Wet Floor', 'Bundle Yard', 'Plumb Line', 'Green Lamps', 'Cord and Bob', 'Under the Stacks',
    'Steeping Rows'],
  tags: ['keel', 'kelp', 'cutters'],
  look: TANKS,
  hall: { variant: 'early', length: 70, sittings: 2, opens: 3.5, supper: 17, shuts: 19.5, note: 'the kitchen opens at half past three with jook and broth for the Keel\'s first crews; supper at five' },
  notices: REGION_NOTICES.tanks,
  names: { HALL_DISHES: DISHES_TANKS, centreNames: ['{block} Kettle Hall', 'The {avenue} Early Hall', "{first}'s Kettles", '{block} Kettle Hall'] },
  mix: {
    rooms: [R.clinic, R.laundry, R.nursery, R.homework, R.office],
    xl: [['lidworks', 2], ['baths', 2], ['school', 1], ['lastdrum', 0.3]],
    l: [['dryroom', 2], ['square', 1]],
    trades: ['kelp', 'kelp', 'toast', 'baker', 'mender', 'laundry', 'tea', 'second', 'toys'],
    court: [['tanks', 6], ['tables', 2], ['fountain', 2]],
    centre: 'kettlehall', xlChance: 0.5,
  },
  plan: { courtHalf: [20, 24, 26], courtBack: [14, 18], decks: [3, 5] },
  // the cutters' hours: corridors asleep eight till three, the early hall open from half past three (section 3)
  lamps: [{ from: 20, to: 3, level: 0.3 }, { from: 3, to: 6.5, level: 1 }],
  people: {
    tops: ['#2F5D4E', '#2F5D4E', '#24493D', '#C99A2E', '#D2D8A8', '#D2D8A8', '#ECE4D2', '#9FB0A0', '#4A6D8C'],
    bottoms: ['#24493D', '#211A10', '#3A4A40', '#5A5A4A', '#2F5D4E'],
    aprons: ['#C99A2E', '#C99A2E', '#B8892A', '#2F5D4E'],
    shoes: ['#211A10', '#3A2A20', '#C99A2E', '#24493D'],
    hats: ['#2F5D4E', '#24493D', '#C99A2E'],
    apron: 0.42, hat: 0.18, satchel: 0.12, kerchief: 0.1, shift: 3.5, shiftShare: 0.7,
    garment: { short: 0.5, long: 0.14, skirt: 0.14, none: 0.22 },
  },
  sound: {
    crowd: 1.05, kids: 1.4, water: 1.4,
    add: [
      { kind: 'machine', machine: 'pump', level: 0.45, lp: 600 },
      { kind: 'water', water: 'drip', level: 0.6 },
      { kind: 'sfx', names: ['pour', 'splash', 'scissors'], perSecond: 0.07, near: 5, far: 22, gain: 0.7 },
    ],
    // the cutters' corridors go quiet at eight; boots in the corridors before four
    at: [{ hours: [20, 3.5], crowd: 0.35, kids: 0.2 }, { hours: [3.5, 4.5], add: [{ kind: 'steps', surface: 'stone', near: 3, far: 14 }] }],
  },
};

// The Landings: the people who came for it and stayed, and got tired of it.
const landings = {
  id: 'landings', name: 'the Landings', map: '#c98a3e',
  blurb: 'The people who came for three nights and stayed: door cloths from a dozen drums, slates saying how far away home is by light.',
  share: { low: 8, middle: 6, high: 4 },
  quarters: ['First Night', 'Fourth Night', 'Stayed On', "Cook's Card", 'Long Way Round', 'Thirty-Seven Seconds', 'Off the Line', 'Capsule Yard',
    'Every Drum', 'New Pot', 'Last Drum', 'Kept Name', 'Two Certificates', 'Many Doors', 'Odd Spoons', 'the Crock Shelf', 'Second Language',
    'Far Side', 'Unpacked', 'Glide Hill', 'Swapside'],
  tags: ['incomers', 'manydrums'],
  look: LANDINGS,
  hall: { variant: 'manypots', length: 70, sittings: 2, bays: 20, note: 'the table split into bays of twenty, each bay\'s dish from a different drum, chalked at its end' },
  notices: REGION_NOTICES.landings,
  names: { HALL_DISHES: DISHES_LANDINGS, centreNames: ['{block} Many Pots', 'The {avenue} Kettle Hall', "{first}'s Bays", '{block} Many Pots'] },
  mix: {
    rooms: [R.letters, R.worlds, R.clinic, R.laundry, R.officeCert, R.homework],
    xl: [['lastdrum', 3], ['inn', 1], ['school', 1], ['strandhall', 1]],
    l: [['naming', 1], ['tally', 1]],
    trades: ['baker', 'tea', 'noodles', 'toast', 'second', 'tailor', 'dyer', 'crocks', 'herbs', 'kelp', 'books'],
    court: [['market', 4], ['tables', 3], ['bandstand', 3]],
    centre: 'kettlehall', xlChance: 0.6,
  },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 5] },
  people: {
    tops: ['#8A2A30', '#4A6D8C', '#262E46', '#D9B86A', '#2F5D4E', '#B0606A', '#F4E8C8', '#ECE4D2', '#C99A2E', '#D2D8A8', '#7A5A2C', '#9C978C'],
    linings: ['#D9B86A', '#B0606A', '#4A6D8C', '#8A2A30', '#2F5D4E', '#E7C27A', '#D2D8A8'],
    patches: ['#D9B86A', '#B0606A', '#4A6D8C', '#2F5D4E', '#E7C27A', '#8A2A30'],
    // one thing from home on every person: a scarf in a drum's colours, a pattern nobody here weaves
    sash: 0.6, shawl: 0.22, patch: 0.5, hat: 0.14, apron: 0.18, satchel: 0.2, dyed: 0.1,
    garment: { short: 0.3, long: 0.3, skirt: 0.24, none: 0.16 },
  },
  sound: {
    crowd: 1.15, talk: 1.2, tunes: 1.3,
    add: [
      { kind: 'music', cue: 'busker', level: 0.6, duty: 0.6 },
      { kind: 'sfx', names: ['lid-up', 'lid-down', 'laugh', 'chop'], perSecond: 0.1, near: 5, far: 24 },
    ],
    at: [{ hours: [18.5, 22.5], crowd: 1.4, add: [{ kind: 'sfx', names: ['knock', 'clunk'], perSecond: 0.05, near: 6, far: 20 }] }],
  },
};

// Long-table quarters: the against. Proud of the halls, who voted to give the walls to the old.
const longtable = {
  id: 'longtable', name: 'the long-table quarters', map: '#e0c070',
  blurb: 'The against: proud of the halls, four hundred at one long table, aunts at the pass, who voted to give the walls to the old.',
  share: { low: 12, middle: 32, high: 20 },
  quarters: ['Stretch', 'Long Room', 'Full Table', 'Four Hundred', 'Pass Lamp', 'Volunteers', 'Second Sitting', 'Lids Home', 'the Benches',
    'Tablecloth', 'Elbows In', 'Shared Bench', 'Laid Table', 'Pot Never Cold', "Cook's Hours", 'Long Bench', 'Table End', 'Three Sittings',
    'Ninety Volunteers', 'Cloth and Board', 'Sunday Table', 'Hall Steps'],
  tags: ['halls', 'aunts', 'against'],
  look: LONGTABLE,
  hall: { variant: 'long', length: 84, sittings: 3, note: 'three sittings and a volunteers\' rota board; the third sitting is the best, the cook sits with you' },
  notices: REGION_NOTICES.longtable,
  names: { centreNames: ['{block} Hall', 'The {avenue} Long Table', "{cook}'s Hall", '{block} Hall'] },
  mix: {
    rooms: [R.choir, R.tea, R.clinic, R.laundry, R.office, R.nursery, R.homework],
    xl: [['school', 2], ['baths', 2], ['theatre', 1], ['dancehall', 1], ['lidworks', 1], ['strandhall', 1]],
    l: [['tally', 2], ['naming', 1], ['stillroom', 1]],
    trades: ['baker', 'greens', 'mender', 'chairs', 'lamps', 'tea', 'toast', 'laundry'],
    court: [['tables', 4], ['fountain', 2], ['bandstand', 2], ['garden', 2]],
    centre: 'kettlehall', xlChance: 0.55,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 20], decks: [3, 6] },
  people: {
    tops: ['#F4E8C8', '#F4E8C8', '#ECE4D2', '#F4E8C8', '#211A10', '#E7C27A', '#B9B4A8', '#7A5A2C'],
    bottoms: ['#211A10', '#211A10', '#3A2E1C', '#5A4A38', '#9C978C'],
    aprons: ['#F4E8C8', '#ECE4D2', '#E7C27A', '#211A10'],
    apron: 0.38, satchel: 0.12, shawl: 0.12, shawlElder: 0.4, kerchief: 0.12,
    garment: { short: 0.34, long: 0.3, skirt: 0.2, none: 0.16 },
  },
  sound: {
    crowd: 1.1, crockery: 1.4,
    add: [{ kind: 'crowd', crowd: 'hall', n: 60, level: 0.45 }, { kind: 'sfx', names: ['bell', 'lid-down', 'plate'], perSecond: 0.06, near: 8, far: 28, gain: 0.6 }],
    at: [
      { days: ['Wednesday'], hours: [19, 21.5], add: [{ kind: 'music', cue: 'choir', level: 0.75, duty: 0.8 }] },
      { days: ['Sunday'], hours: [12, 14], beds: { hall: { as: 'feast' } } },
    ],
  },
};

export const REGIONS = [windows, wallside, ownpot, tanks, landings, longtable];
