// Kittiwake's six kinds of neighbourhood (content/drums/kittiwake.md, section 3), with their looks, word lists, mixes,
// courts, people and sound. Ids are the design's: common, shed, league, loft, night, terrace.
// Lot keys a mix names that nobody has built yet fall back to the plain shop, room, special or hall (see KEYS.md):
//   centre.bench, centre.loft; special.cordhall, special.spinhall, special.netloft, special.patternroom, special.floorroom;
//   room.turndesk, room.shoes; shop.bulbs, shop.cobbler, shop.seconds; middles hoops, drop, lines.
import { COMMON, SHED, LEAGUE, LOFT, NIGHT, TERRACE } from './looks.js';
import { NOTICES_COMMON, NOTICES_LEAGUE, NOTICES_LOFT, NOTICES_NIGHT, NOTICES_SHED, NOTICES_TERRACE, STAIRS_COMMON, STAIRS_LEAGUE, STAIRS_LOFT, STAIRS_NIGHT, STAIRS_SHED, STAIRS_TERRACE } from './content_regions.js';
import { DISHES_SHED, DISHES_LEAGUE, DISHES_NIGHT, DISHES_TERRACE, DISHES_LOFT } from './content_city.js';

// rooms a block keeps: [use, sign, sub]
const R = {
  clinic: ['clinic', 'CLINIC', 'bones day Wednesday · walk in'],
  office: ['office', 'BLOCK OFFICE', 'the court clerk · Thursday at seven'],
  laundry: ['laundry', 'LAUNDRY', 'night rate from one · the second drum sticks'],
  nursery: ['nursery', 'NURSERY', 'day nursery · the net is for toys'],
  choir: ['choir', 'CHOIR ROOM', 'we have won nothing · come anyway'],
  shoes: ['shoes', 'SHOE LIBRARY', 'children\'s shoes lent by size'],
  turndesk: ['turndesk', 'TURN DESK', 'Hollow turns · swaps · both columns'],
  notes: ['notes', 'NOTE ROOM', 'the yearly notes come in here'],
  letters: ['letters', 'LETTER ROOM', 'read aloud, once'],
  tea: ['tea', 'TEA DANCE', 'Thursdays · half a g'],
  worlds: ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'],
  clinicNight: ['clinic', 'CLINIC', 'nights · walk in'],
  laundryNight: ['laundry', 'LAUNDRY', 'open all night · the night rate is our lunch'],
};

// Common quarters: most of Kittiwake. Families, aunts, clerks, bench keepers; flying is a birthday thing.
const common = {
  id: 'common', name: 'the common quarters', map: '#aab4c0',
  blurb: 'Most of Kittiwake: washing between the terraces, doors in one lining colour, the laundry rota and the bench soup.',
  share: { low: 28, middle: 44, high: 14 },
  quarters: ['Commonside', 'Middlefield', 'Laundry Row', 'School End', 'Clinic Row', 'Doorstep', 'Plain Row', 'Allotment End', 'Hundred Doors',
    'Odd Numbers', 'Even Numbers', 'Long Corridor', 'Second Left', 'Midway', 'Halfdeck', 'Coatpeg', 'Peg Row', 'Washline', 'Rinse End',
    'Spin Cycle', 'Folding', 'Fourteen Stairs'],
  tags: ['ordinary', 'washing'],
  look: COMMON,
  names: { centreNames: ['{block} Bench', '{block} Bench', "{first}'s Bench", 'The {street} Bench'], NOTICES: NOTICES_COMMON, STAIR_LINES: STAIRS_COMMON },
  mix: {
    rooms: [R.clinic, R.office, R.laundry, R.nursery, R.choir, R.shoes, R.turndesk],
    xl: [['school', 3], ['baths', 2], ['playhall', 2], ['market', 2], ['cordhall', 4], ['spinhall', 1]],
    l: [['patternroom', 5], ['floorroom', 6], ['square', 7], ['naming', 6], ['cradle', 6]],
    trades: ['baker', 'greens', 'larder', 'herbs', 'noodles', 'tea', 'mender', 'tailor', 'laundry', 'toys', 'books', 'second', 'bulbs', 'bulbs', 'cobbler', 'seconds'],
    court: [['garden', 1], ['market', 1], ['games', 1], ['tables', 1], ['drop', 1], ['hoops', 1]],
    centre: 'bench', xlChance: 0.5,
  },
  plan: { courtHalf: [20, 24, 26], courtBack: [14, 18], decks: [3, 6] },
  people: { kerchief: 0.24, satchel: 0.12 },
  sound: {
    kids: 1.25, surface: { stone: 'wood' },
    add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'cup'], perSecond: 0.08, near: 5, far: 22 }],
  },
};

// Shed quarters: the cloth trades of the Low decks, near the rings. Four shifts; "We make it. They fly it."
const shed = {
  id: 'shed', name: 'the shed quarters', map: '#c87a58',
  blurb: 'The cloth trades near the rings: four shifts, a loom\'s beat through the walls, supper tins on the sills and the Walking Club.',
  share: { low: 22, middle: 8, high: 4 },
  quarters: ['Shedside', 'Spool Row', 'Pirnfield', 'Warp End', 'the Doffings', 'Tackle Row', 'Reedside', 'Sleyfield', 'Beam Row', 'Clatter',
    'the Ranks', 'Hoist End', 'Bolt Yard', 'Lineshaft', 'Beltside', 'Mordant', 'Pattern Card', 'Four Shifts', 'Tub Gardens', 'Sweepings',
    'Cloth Hoist', 'Greyfield'],
  tags: ['cloth', 'shifts'],
  look: SHED,
  names: { HALL_DISHES: DISHES_SHED, centreNames: ['{block} Bench', "{first}'s Bench", 'The {avenue} Bench'], NOTICES: NOTICES_SHED, STAIR_LINES: STAIRS_SHED },
  mix: {
    rooms: [R.clinic, R.laundry, R.choir, R.turndesk, R.notes],
    xl: [['workshops', 4], ['baths', 2], ['market', 2], ['school', 2], ['netloft', 0.4], ['cordhall', 1], ['spinhall', 1]],
    l: [['floorroom', 6], ['stillroom', 4.5], ['patternroom', 1.5]],
    trades: ['seconds', 'seconds', 'bulbs', 'cobbler', 'mender', 'dyer', 'tailor', 'larder', 'noodles', 'tea', 'laundry'],
    court: [['lines', 3], ['tables', 2], ['garden', 1]],
    centre: 'bench', xlChance: 0.45,
  },
  plan: { courtHalf: [20, 22], courtBack: [14, 16], decks: [2, 4] },
  // the night shift (22:00 to 04:00) sleeps 05:00 to 13:00: three in ten live six hours later than the drum
  people: { shift: -6, shiftShare: 0.3, apron: 0.42, aprons: ['#b9c2cc', '#aab3bd', '#c2c9d0', '#5e6b78'], garment: { short: 3, long: 1, skirt: 0.6, none: 1.2 }, kerchief: 0.18, satchel: 0.05 },
  sound: {
    crowd: 0.85, bright: -0.05,
    add: [
      { kind: 'machine', machine: 'loom', count: 4, level: 0.55, lp: 900 },
      { kind: 'sfx', names: ['gong'], every: 4, hours: [21.98, 22.08] },
      { kind: 'sfx', names: ['gong'], every: 4, hours: [3.98, 4.08] },
      { kind: 'sfx', names: ['scissors', 'brush', 'door'], perSecond: 0.1, near: 6, far: 28 },
    ],
  },
};

// League quarters: Low-deck families at 0.9 g and more, the Low Decks League, a ball on a wall somewhere, always.
const league = {
  id: 'league', name: 'the league quarters', map: '#7f9a4c',
  blurb: 'Spinball country on the Low decks: scarves from the terraces, league tables chalked at every lobby, and a ball on a wall somewhere.',
  share: { low: 34, middle: 10, high: 0 },
  quarters: ['Heavyside', 'Throwline', 'Anti End', 'Breakside', 'Dive Row', 'Long Throw', 'Floatside', 'Sinkside', 'Truefield', 'Pitchside',
    'Elevenside', 'the Stands', 'League Row', 'Fixture Row', 'Half Time', 'Low Table', 'Cup Row', 'Pools End', 'Benchside', "Captain's Row",
    'Whistle Row'],
  tags: ['spinball', 'heavy'],
  look: LEAGUE,
  names: { HALL_DISHES: DISHES_LEAGUE, centreNames: ['{block} Bench', "{first}'s Bench", 'The {avenue} Bench'], NOTICES: NOTICES_LEAGUE, STAIR_LINES: STAIRS_LEAGUE },
  mix: {
    rooms: [R.clinic, R.nursery, R.shoes, R.turndesk, R.office, R.laundry],
    xl: [['spinhall', 4], ['school', 3], ['baths', 2], ['playhall', 2], ['cordhall', 1]],
    l: [['square', 5], ['cradle', 2], ['floorroom', 0.5]],
    trades: ['cobbler', 'cobbler', 'bulbs', 'noodles', 'baker', 'tea', 'mender', 'tailor', 'second', 'toys'],
    court: [['games', 2], ['hoops', 4], ['bandstand', 1]],
    centre: 'bench', xlChance: 0.6,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [16, 20], decks: [2, 5] },
  people: { sash: 0.6, satchel: 0.1, garment: { short: 3, long: 0.6, skirt: 1, none: 2 }, hat: 0.1 },
  sound: {
    crowd: 1.15, kids: 1.35, talk: 1.15, bright: 0.15,
    add: [
      { kind: 'sfx', names: ['ball-bounce', 'ball-throw', 'ball-catch'], perSecond: 0.3, near: 8, far: 40 },
      { kind: 'sfx', names: ['cheer', 'laugh'], perSecond: 0.03, near: 20, far: 60 },
      { kind: 'crowd', crowd: 'game', level: 0.45, hours: [18, 22] },
    ],
  },
};

// Loft quarters: where Kittiwake flies. Cutters, lining turners, hire keepers, swing teachers; round Fin Yard.
const loft = {
  id: 'loft', name: 'the loft quarters', map: '#3f7fb5',
  blurb: 'Where Kittiwake flies: sleeves hung by the wrists in bright windows, nets under every court ceiling, and the Class Nights boards.',
  share: { low: 4, middle: 20, high: 22 },
  quarters: ['Netside', 'Fin Yard', 'Cordside', 'Hoopfield', 'the Lofts', 'High Rigging', 'Plumbline', 'Sock End', 'Upcord', 'Swingside',
    'the Nine Lanes', 'Red Eight', 'Harness Yard', 'Gyre Rise', 'Lining Lofts', 'Tag Yard', 'Hireside', 'Crosswise', 'Aimside', 'Black Cross',
    'Long Cord', 'Wingfold'],
  tags: ['flying', 'sleeves'],
  look: LOFT,
  names: { centreSign: 'THE LOFT', centre: 'loft', HALL_DISHES: DISHES_LOFT, centreNames: ['{block} Loft', '{block} Loft', "{first}'s Loft", 'The {street} Loft'], NOTICES: NOTICES_LOFT, STAIR_LINES: STAIRS_LOFT },
  mix: {
    rooms: [R.turndesk, R.shoes, R.clinic, R.nursery, R.choir],
    xl: [['cordhall', 8], ['school', 2], ['baths', 1], ['workshops', 1]],
    l: [['patternroom', 5], ['studio', 4], ['square', 2], ['dimwood', 1], ['floorroom', 0.3]],
    trades: ['sleeves', 'sleeves', 'sleeves', 'bulbs', 'cobbler', 'seconds', 'tailor', 'kites', 'tea', 'noodles', 'baker'],
    court: [['hoops', 2], ['drop', 2], ['garden', 1]],
    centre: 'loft', xlChance: 0.6,
  },
  plan: { courtHalf: [24, 28], courtBack: [18, 22], decks: [4, 6] },
  people: { satchel: 0.45, linings: ['#1d6fa5', '#1d6fa5', '#e3b52e', '#c65a32', '#3f6fc0', '#6f8f3a', '#e8563a'], height: 1.7 },
  sound: {
    crowd: 1, bright: 0.25, surface: { stone: 'wood' },
    add: [
      { kind: 'sfx', names: ['scissors', 'chalk', 'sleeve-flap'], perSecond: 0.14, near: 5, far: 26 },
      { kind: 'chalk', level: 0.4 },
      { kind: 'music', cue: 'busker', level: 0.45, duty: 0.55, lp: 2600, hours: [18, 22] },
    ],
  },
};

// Day-sleeper quarters: the drum's other side of the day. Net crews and wardens, night cooks, freight crews.
const night = {
  id: 'night', name: 'the day-sleeper quarters', map: '#b07a86',
  blurb: 'The other side of the day: shutters down at eight, rose ribbons on the doors, breakfast at four in the afternoon. Dim on purpose.',
  share: { low: 12, middle: 16, high: 8 },
  quarters: ['Duskrig', 'Netdown', 'Lampnight', 'Shutters', 'Day Blinds', 'Late Breakfast', "Wardens' Row", 'Red Lamp', 'Rigside', 'Stowage',
    'Unroll', 'Lamp-dawn End', 'Quiet Hours', 'Sleepside', 'Morning Off', 'the Watch', 'Seven Till Seven', 'Dim Row', 'Upside Down',
    'Night Side', 'Net Crew'],
  // 'daysleeper' is how chatter finds these quarters: the id 'night' is read by the chatter as the hour
  tags: ['daysleeper', 'crews', 'dim'],
  look: NIGHT,
  // street lamps dim while the crews sleep, fully up through the night (src/drums/README.md, Regions)
  lamps: [{ from: 8, to: 16, level: 0.3 }, { from: 16, to: 8, level: 1 }],
  names: { HALL_DISHES: DISHES_NIGHT, centreNames: ['{block} Bench', "{first}'s Bench", 'The {avenue} Bench'], NOTICES: NOTICES_NIGHT, STAIR_LINES: STAIRS_NIGHT },
  mix: {
    rooms: [R.clinicNight, R.laundryNight, R.letters, R.notes, R.turndesk],
    xl: [['netloft', 5], ['baths', 3], ['inn', 2]],
    l: [['stillroom', 3], ['dimwood', 3], ['floorroom', 1.5]],
    trades: ['bulbs', 'bulbs', 'baker', 'cobbler', 'tea', 'noodles', 'larder', 'mender', 'laundry'],
    court: [['garden', 2], ['tables', 2], ['lines', 2]],
    centre: 'bench', xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 5] },
  // asleep 08:00 to 16:00 and about all night, with the lamps and the sound: eight in ten live nine hours later
  people: {
    shift: -9, shiftShare: 0.8,
    tops: ['#2b3138', '#1e2328', '#3a4048', '#2b3138', '#4a525c', '#5e6b78'],
    linings: ['#c47a8a', '#c47a8a', '#e8563a', '#b9c2cc'], bottoms: ['#1e2328', '#2b3138', '#3a4048'],
    hat: 0.12, satchel: 0.08, kerchief: 0.06,
  },
  sound: {
    reverb: 'felt', bright: -0.2,
    add: [{ kind: 'sfx', names: ['shutter'], perSecond: 0.25, near: 6, far: 30, hours: [7.85, 8.35] }],
    at: [
      { hours: [8, 16], crowd: 0.12, tunes: 0, kids: 0.1, level: 0.8, beds: { arcade: 'quiet', court: 'quiet', shop: { crowd: 0.2 } }, voice: { talk: 0.25 } },
      { hours: [16, 18.5], crockery: 1.5, crowd: 1.1 },
    ],
  },
};

// Terrace quarters: the old, on the High decks at half a g, fourteen seconds from the Hollow. Remakers and tea.
const terrace = {
  id: 'terrace', name: 'the terrace quarters', map: '#b89a88',
  blurb: 'The High decks at half a g: rush mats, a bench every thirty metres, canes in stands, light under the doors, and remaking for the hire counters.',
  share: { low: 0, middle: 2, high: 52 },
  quarters: ['Stillair', 'Old Wings', 'Hundred Club', 'the Rails', 'Gentle Rise', 'Featherweight', 'Halfweight', 'Light Step', "Remakers' Row",
    'Tea Rail', 'Slow Turn', 'Long Memory', 'Grey Wings', "Elders' Rise", 'Pale Row', 'Quiet Rail', 'Hollowside', 'Topdeck', 'Underfloor',
    'Sixty Years', 'Kept Sleeves'],
  tags: ['elders', 'remaking'],
  look: TERRACE,
  names: { HALL_DISHES: DISHES_TERRACE, centreNames: ['{block} Tea Bench', '{block} Bench', "{first}'s Tea Bench"], NOTICES: NOTICES_TERRACE, STAIR_LINES: STAIRS_TERRACE },
  mix: {
    rooms: [R.clinic, R.tea, R.letters, R.notes, R.worlds, R.turndesk],
    xl: [['reading', 3], ['baths', 2], ['dancehall', 3]],
    l: [['lamprow', 4], ['stillroom', 3], ['dimwood', 1], ['square', 1], ['floorroom', 0.6]],
    trades: ['tea', 'tea', 'herbs', 'books', 'chairs', 'mender', 'sleeves', 'lamps', 'baker', 'bulbs'],
    court: [['garden', 3], ['tables', 2], ['bandstand', 1]],
    centre: 'bench', xlChance: 0.5,
  },
  plan: { courtHalf: [24, 28], courtBack: [16, 20], decks: [3, 6] },
  people: { shawl: 0.3, shawlElder: 0.6, linings: ['#b49283', '#3f6fc0', '#e8e2d0', '#6f8f3a', '#c47a8a'], hat: 0.12, height: 1.66 },
  sound: {
    crowd: 0.6, kids: 0.3, steps: 0.6, bright: -0.1, surface: { stone: 'felt', tile: 'felt' }, reverb: { ring: 'felt' },
    voice: { range: 0.85 },
    add: [
      { kind: 'music', cue: 'choir', level: 0.55, duty: 0.7, lp: 2200, hours: [22.5, 23.6] },
      { kind: 'sfx', names: ['cup', 'lid-down', 'paper'], perSecond: 0.06, near: 5, far: 20 },
    ],
  },
};

export const REGIONS = [common, shed, league, loft, night, terrace];
