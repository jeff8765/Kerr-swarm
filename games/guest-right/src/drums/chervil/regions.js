// Chervil's seven kinds of neighbourhood (content/drums/chervil.md, section 3), with their looks, word lists, mixes,
// courts, lamp hours, people and sound. Ids are the design's: ringside, sittings, lidworks, smalltables, lent,
// lamplough, aprons. The ids of everything the mixes name are in KEYS.md beside this file.
//
// Ringside is Chervil as first built. It has no look and no word lists of its own, and on the Low decks its mix is
// exactly the engine's own tables in the same order (src/city/plan.js ROOMS, SPECIAL_XL, SPECIAL_L, and every trade of
// src/content/city.js in order), so Candlewick and every block near it come out as they always have, name for name and
// lot for lot. Its Middle-deck quarters, which no hand-built place touches, take the design's Ringside mix, the seat
// desk among it.
//
// Lot keys a mix names that nobody has built yet fall back to the plain shop, room, special or hall:
//   centre.cookhouse; special.lidfloor; shop.standing; room.seats; middles modelhollow and settles.
import { TRADES } from '../../content/city.js';
import { SITTINGS, LIDWORKS, SMALLTABLES, LENT, LAMPLOUGH, APRONS } from './looks.js';
import { SITTINGS_NAMES, LIDWORKS_NAMES, SMALLTABLES_NAMES, LENT_NAMES, LAMPLOUGH_NAMES, APRONS_NAMES } from './content_regions.js';

// The engine's own tables (src/city/plan.js), copied in their order: Ringside's Low decks must draw exactly as before.
const DRAWS = 'the court clerk · the draws';
const ROOMS0 = {
  low: [['clinic', 'CLINIC', 'walk in'], ['choir', 'CHOIR ROOM', 'Tuesdays and Thursdays'], ['office', 'BLOCK OFFICE', DRAWS], ['laundry', 'LAUNDRY', 'the night price after eleven'], ['nursery', 'THE WARM FLOOR', 'day nursery'], ['toys', 'TOYS ON LOAN', 'mended between borrowers']],
  high: [['clinic', 'CLINIC', 'bone days · walk in'], ['choir', 'ELDERS’ CHOIR', 'afternoons'], ['office', 'BLOCK OFFICE', 'the court clerk · the hour desk'], ['laundry', 'LAUNDRY', 'the night price after eleven'], ['tea', 'TEA DANCE', 'Thursdays · half a g'], ['notes', 'NOTE ROOM', 'the yearly notes come in here']],
};
const XL0 = { low: [['school', 3], ['baths', 2], ['playhall', 2], ['inn', 1], ['market', 1]], high: [['garden', 3], ['baths', 2], ['reading', 2], ['dancehall', 2]] };
const L0 = { low: [['dimwood', 2], ['square', 2], ['naming', 1], ['cradle', 1]], high: [['dimwood', 2], ['square', 1], ['lamprow', 3], ['stillroom', 1]] };

// rooms a block keeps: [use, sign, sub]
const R = {
  clinic: ['clinic', 'CLINIC', 'walk in'],
  clinicBone: ['clinic', 'CLINIC', 'bone days · the Tuesday cab down'],
  office: ['office', 'BLOCK OFFICE', DRAWS],
  officeSit: ['office', 'BLOCK OFFICE', 'the court clerk · the sittings board'],
  laundry: ['laundry', 'LAUNDRY', 'the night price after eleven'],
  nursery: ['nursery', 'THE WARM FLOOR', 'day nursery'],
  toys: ['toys', 'TOYS ON LOAN', 'mended between borrowers'],
  choir: ['choir', 'CHOIR ROOM', 'Tuesdays and Thursdays'],
  choirSit: ['choir', 'CHOIR ROOM', 'Tuesdays after the second sitting · altos wanted'],
  choirLid: ['choir', 'CHOIR ROOM', 'after the late table'],
  choirCook: ['choir', 'CHOIR ROOM', 'Fridays, after the wash-up'],
  choirElders: ['choir', 'ELDERS’ CHOIR', 'at three · better than the Sittings’'],
  worlds: ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'],
  letters: ['letters', 'LETTER ROOM', 'read aloud, once'],
  tea: ['tea', 'TEA DANCE', 'Thursdays · half a g'],
  notes: ['notes', 'NOTE ROOM', 'the yearly notes come in here'],
  seats: ['seats', 'SEAT DESK', 'four hundred pegs · guests on guest-right free'],
};

// Ringside (3.1): the postcard. Every trade of Chervil's own list, in its order (the standing counter added to the
// drum's trades after them is not one of Ringside's).
const ringside = {
  id: 'ringside', name: 'Ringside', map: '#c45a36',
  blurb: 'The blocks over the station rings: the Chervil of the guidebooks, famous halls, a third of the guests, and festival cloth hung more often than anywhere.',
  share: { low: 20, middle: 6, high: 0 },
  quarters: ['Ringside', 'Ledgerside', 'Quayhead', 'Glide End', 'Platform Rise', 'Guestgate', 'Broth Hatch', 'Counterside', 'Three Nights', 'Keyhooks',
    'Spoonleave', 'Sprigside', 'Homecoming', 'Lamp-dawn', 'Capsule Cross', 'Gateside', 'Berths', 'Long Seat', 'Draw Board', 'Pinned Thread',
    'Galley Steps', 'Ledger Steps'],
  tags: ['guests'],
  mix: {
    rooms: { low: ROOMS0.low, middle: [R.seats, R.clinic, R.office, R.laundry, R.letters, R.nursery], high: ROOMS0.high },
    xl: { low: XL0.low, middle: [['inn', 3], ['school', 2], ['baths', 2], ['market', 2], ['playhall', 1]], high: XL0.high },
    l: { low: L0.low, middle: [['naming', 2], ['square', 2], ['cradle', 1], ['dimwood', 1]], high: L0.high },
    trades: TRADES.map((t) => t.id),
  },
};

// The Sittings (3.2): plainly ordinary. Two sittings, half past five and half past seven.
const sittings = {
  id: 'sittings', name: 'the Sittings', map: '#8fa889',
  blurb: 'Most of Chervil: two sittings a night by flat number, school shoes in pairs at the doors, the spinball league and the laundry\'s night price.',
  share: { low: 26, middle: 36, high: 4 },
  quarters: ['Long Table', 'Second Bell', 'Halfpast Green', 'Seven Sharp', 'Rota Hill', 'Towel Green', 'School Steps', 'Spinball Rise', 'Tuesday Wash', 'Clean Plate',
    'Pegline', 'Two Sittings', 'Lunchbox', 'Homework Hill', 'Bath Night', 'Stair Nine', 'Common Cups', 'Rinsewater', 'The Yeses', 'Satchel Cross',
    'Plain Lids', 'Midweek'],
  tags: ['ordinary'],
  look: SITTINGS,
  names: SITTINGS_NAMES,
  mix: {
    rooms: { low: [R.clinic, R.nursery, R.officeSit, R.laundry, R.toys, R.choirSit], middle: [R.clinic, R.nursery, R.officeSit, R.laundry, R.worlds, R.letters, R.choirSit], high: [R.clinicBone, R.choirElders, R.officeSit, R.laundry, R.tea, R.notes] },
    xl: { low: [['school', 4], ['baths', 2], ['playhall', 2], ['market', 1]], middle: [['school', 4], ['baths', 2], ['playhall', 2], ['market', 1], ['workshops', 1]], high: [['garden', 2], ['baths', 2], ['reading', 2], ['school', 1]] },
    l: [['square', 2], ['dimwood', 2], ['cradle', 2], ['naming', 1]],
    trades: ['baker', 'baker', 'greens', 'larder', 'herbs', 'noodles', 'tea', 'mender', 'tailor', 'toys', 'toys', 'second', 'crocks', 'laundry', 'laundry'],
    // the settles in one High-deck Sittings court in twenty
    court: { low: [['games', 3], ['garden', 2], ['tables', 2], ['fountain', 1]], middle: [['games', 3], ['garden', 2], ['tables', 2], ['fountain', 1]], high: [['games', 3], ['garden', 2], ['tables', 2], ['fountain', 1], ['settles', 0.42]] },
    xlChance: 0.6,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [3, 5] },
  people: {
    tops: ['#b8743f', '#7f9a86', '#4a5e7a', '#d9c3a0', '#8a2f3c', '#e0b04a', '#5f7f9a', '#a6866a'],
    apron: 0.1, satchel: 0.2, kerchief: 0.1, patch: 0.4,
    garment: { short: 0.4, long: 0.2, skirt: 0.2, none: 0.2 },
  },
  sound: {
    kids: 1.25,
    add: [
      { kind: 'chalk', level: 0.3 },
      { kind: 'sfx', names: ['ball-bounce', 'ball-catch'], perSecond: 0.05, near: 10, far: 40, hours: [8, 20] },
      { kind: 'music', cue: 'choir', level: 0.3, duty: 0.4, lp: 2000, hours: [19.25, 20.75] },
    ],
    at: [
      { hours: [17.25, 18.6], kids: 1.7, crowd: 1.15, crockery: 1.3 },
      { hours: [20.25, 23.5], kids: 0.3, crowd: 0.8 },
    ],
  },
};

// The Lidworks (3.3): the back of house. The hall serves at eleven and at half past ten at night, so the streets come up
// before the drum's, go dim and quiet at six, and come up again for the late table.
const lidworks = {
  id: 'lidworks', name: 'the Lidworks', map: '#b06a3b',
  blurb: 'The trades that keep the halls in lids, crocks and tables: deckplate streets lit for close work, loud six to six, quiet, then loud again at half past ten.',
  share: { low: 18, middle: 8, high: 0 },
  quarters: ["Spinners' Reach", 'Kilnhead', 'Slipwater', 'Clayside', 'Trestle Yard', 'Linen Lofts', 'Pass Hill', "Carriers' Cut", 'Freight Rise', "Rimmer's End",
    'Dentwell', 'Glostside', 'Pugmills', 'Saggar Cross', 'Lathe End', 'Board Cross', 'Damask Steps', 'Late Table', "Eleven O'Clock", 'Burnish Steps',
    'Flange Hill', "Cooks' School"],
  tags: ['makers'],
  look: LIDWORKS,
  lamps: [{ from: 5.75, to: 6.5, level: 1 }, { from: 18.25, to: 22.25, level: 0.55 }, { from: 22.25, to: 0.5, level: 1 }],
  names: LIDWORKS_NAMES,
  mix: {
    rooms: { low: [R.clinic, R.office, R.laundry, R.choirLid, R.nursery], middle: [R.clinic, R.office, R.laundry, R.choirLid, R.letters], high: [R.clinic, R.office, R.laundry, R.choirLid, R.letters] },
    // the lid floor in about one Lidworks block in six (section 5: ~60 halls to a floor)
    xl: [['lidfloor', 0.8], ['workshops', 3], ['baths', 2], ['market', 2]],
    l: [['studio', 1], ['square', 1], ['stillroom', 1]],
    trades: ['standing', 'standing', 'noodles', 'noodles', 'baker', 'crocks', 'crocks', 'felt', 'chairs', 'mender', 'second', 'laundry', 'tea'],
    court: [['market', 3], ['tables', 2], ['games', 1]],
    xlChance: 0.75,
  },
  plan: { courtHalf: [20, 22], courtBack: [14, 16], decks: [2, 4] },
  people: {
    tops: ['#b06a3b', '#a7aaa4', '#4f7f6a', '#5b4636', '#d6d2c8', '#2f4f44', '#c9a46a'],
    aprons: ['#5b4636', '#7a5a40', '#3e4a44'], apron: 0.45, hat: 0.18, kerchief: 0.2, sash: 0.2, patch: 0.5,
    garment: { short: 3, none: 2, long: 1 },
    // work starts at six and the floor eats at eleven: two hours ahead of the drum, for seven in ten (the rest are
    // carriers and hall cooks, on the drum's hours and the late table)
    shift: 2, shiftShare: 0.7,
    hairStyles: { short: 0.18, tied: 0.24, long: 0.05, bun: 0.06, cropped: 0.26, bald: 0.05, cap: 0.22, scarf: 0.06 },
  },
  sound: {
    crowd: 0.95, bright: 0.15, reverb: { felt: 'ring' }, surface: { tile: 'metal', stone: 'metal' },
    add: [
      { kind: 'sfx', names: ['brush', 'scissors'], perSecond: 0.22, near: 6, far: 30, hours: [6, 18] },
      { kind: 'sfx', names: ['lid-down', 'lid-up', 'clunk'], perSecond: 0.16, near: 6, far: 34, hours: [6, 18] },
      { kind: 'machine', machine: 'fan', level: 0.35, lp: 1200 },
      { kind: 'music', cue: 'reel', level: 0.6, duty: 0.75, lp: 2600, hours: [22.75, 0.75] },
    ],
    at: [{ hours: [18.25, 22.25], crowd: 0.45, tunes: 0.3, level: 0.85 }],
  },
};

// The Small Tables (3.4): the never-joined. Kitchens in every flat, and the block's centre is a cookhouse.
const smalltables = {
  id: 'smalltables', name: 'the Small Tables', map: '#5d7fa3',
  blurb: 'Blocks that kept their kitchens: a cookhouse where the hall would be, a different colour on every door, and the windows doing the lighting after six.',
  share: { low: 14, middle: 14, high: 10 },
  quarters: ['Own Doors', 'Kitchen Hill', 'Potside', 'Drawn Curtains', 'Hob End', 'Simmering', 'Saucepan Green', 'Four Chairs', 'Homeplate', 'Supperside',
    'Ladle Home', 'Stockpot Rise', 'Family Cross', 'Window Lamps', 'The Cookhouses', 'Doorstep', 'Lidded Pots', 'Little Table', 'Back Kitchens', "Six O'Clock",
    'Own Bread', 'Washing-Up'],
  tags: ['kitchens'],
  look: SMALLTABLES,
  names: SMALLTABLES_NAMES,
  mix: {
    rooms: { low: [R.clinic, R.office, R.laundry, R.nursery, R.choirCook, R.letters], middle: [R.clinic, R.office, R.laundry, R.nursery, R.choirCook, R.letters], high: [R.clinic, R.office, R.laundry, R.choirCook, R.tea, R.notes] },
    xl: { low: [['school', 3], ['baths', 2], ['market', 2], ['reading', 1]], middle: [['baths', 2], ['market', 2], ['reading', 1], ['school', 1]], high: [['garden', 2], ['baths', 2], ['market', 2], ['reading', 1]] },
    l: { low: [['dimwood', 3], ['naming', 2], ['square', 1], ['cradle', 1]], middle: [['dimwood', 3], ['naming', 2], ['square', 1]], high: [['dimwood', 3], ['naming', 2], ['square', 1]] },
    trades: ['greens', 'greens', 'larder', 'larder', 'herbs', 'herbs', 'baker', 'crocks', 'tea', 'mender', 'tailor', 'chairs', 'toys', 'second'],
    court: [['garden', 3], ['tables', 1], ['fountain', 1], ['games', 1]],
    centre: 'cookhouse', xlChance: 0.5,
  },
  plan: { courtHalf: [20, 22], courtBack: [14, 16], decks: [4, 6] },
  people: {
    tops: ['#5d7fa3', '#6d7f4a', '#e6c35c', '#7a4a5c', '#ece4d4', '#9ab3cc', '#b0684a', '#3e3a34'],
    aprons: ['#e6c35c', '#9ab3cc', '#f2efe8'], apron: 0.22, shawl: 0.14, shawlElder: 0.4, kerchief: 0.16, patch: 0.3,
    garment: { long: 0.3, skirt: 0.28, short: 0.22, none: 0.2 },
  },
  sound: {
    crowd: 0.75, tunes: 0.6,
    add: [
      { kind: 'sfx', names: ['pour', 'cup', 'lid-down', 'lid-up', 'chop'], perSecond: 0.12, near: 6, far: 22 },
      { kind: 'sfx', names: ['flute-note'], every: 35, near: 14, far: 40, hours: [19, 22] },
    ],
    beds: { hall: { crowd: 0.6, reverb: 'felt' } },
    at: [{ hours: [17.5, 19.5], crockery: 1.6 }],
  },
};

// The Lent Decks (3.5): the unsuited and the resting, where the Margin is thickest. Dim and cool by vote.
const lent = {
  id: 'lent', name: 'the Lent Decks', map: '#5f9e8f',
  blurb: 'Where the Margin is thickest: couples on five-year loans, refuge families in their first flats, paper lamps in the doorways and a hall that cooks four nights.',
  share: { low: 22, middle: 12, high: 0 },
  quarters: ['Count End', 'Fiveyears', 'Lentside', 'The Loans', 'Boxrooms', 'Dimside', 'Spare Keys', 'Kettle Light', 'First Rooms', 'Sofa Hill',
    'Sublets', "Lodger's Cross", 'Refuge Steps', 'Long Wait', 'Till-a-Place', 'Second Key', 'Paper Lamps', 'Night Toast', 'Moving Day', 'Margin Green',
    'Two Mugs', 'Lamp Swap'],
  tags: ['margin'],
  look: LENT,
  names: LENT_NAMES,
  mix: {
    rooms: [R.laundry, R.office, R.clinic, R.worlds, R.letters, R.choir],
    xl: { low: [['market', 3], ['workshops', 2], ['baths', 2], ['playhall', 1]], middle: [['market', 3], ['workshops', 2], ['baths', 2], ['theatre', 1], ['playhall', 1]], high: [['market', 3], ['workshops', 2], ['baths', 2], ['theatre', 1]] },
    l: [['studio', 2], ['dimwood', 2], ['stillroom', 1], ['square', 1]],
    trades: ['standing', 'standing', 'noodles', 'noodles', 'tea', 'tea', 'second', 'second', 'laundry', 'laundry', 'mender', 'lamps', 'books', 'baker'],
    court: [['games', 2], ['bandstand', 2], ['tables', 1], ['garden', 1]],
    xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 4] },
  people: {
    tops: ['#3e5470', '#5f9e8f', '#c9a23a', '#4a3550', '#8d8f96', '#e8a07a', '#2f3a48', '#d8d4cc'],
    apron: 0.03, hat: 0.1, satchel: 0.22, shawl: 0.06, patch: 0.45, dyed: 0.22,
    garment: { short: 0.38, none: 0.32, long: 0.16, skirt: 0.14 },
    hairStyles: { short: 0.3, tied: 0.2, long: 0.1, bun: 0.05, cropped: 0.25, bald: 0.02, cap: 0.05, scarf: 0.03 },
  },
  sound: {
    crowd: 0.8, kids: 0.45, bright: -0.1, reverb: { ring: 'room', felt: 'room' },
    add: [
      { kind: 'sfx', names: ['pluck'], every: 14, near: 8, far: 30, hours: [19, 2] },
      { kind: 'music', cue: 'busker', level: 0.45, duty: 0.55, lp: 2200, hours: [18, 22] },
      { kind: 'sfx', names: ['pour', 'cup', 'laugh'], perSecond: 0.05, near: 6, far: 24, hours: [22, 2] },
    ],
    at: [{ hours: [7.5, 16.5], crowd: 0.6 }],
  },
};

// Lamplough (3.6): the sun side. Up at half past four for the dawn and in bed by ten, so the streets light early
// and dim early.
const lamplough = {
  id: 'lamplough', name: 'Lamplough', map: '#e3925f',
  blurb: 'The quarters nearest the Hollow, where the painters live: streets coloured like a dawn, gel-tinted courts, a model Hollow, breakfast at a quarter past nine.',
  share: { low: 0, middle: 22, high: 30 },
  quarters: ['Lamplough', 'Gelside', 'Far Bank', 'Firstlight', 'Rose Hill', 'Bruise End', 'Goldwater', 'Sunside', 'Orchard Stair', 'Graft Hill',
    'Brushcrew', 'Kite Rise', 'Sleevewell', 'Terrace Foot', 'Dawnwatch', 'Another Hour', 'Twenty Minutes', 'Model Green', 'Wire Sun', 'Espalier',
    'Early Rise', 'Upper Lamps'],
  tags: ['painters'],
  look: LAMPLOUGH,
  lamps: [{ from: 4.5, to: 6.5, level: 1 }, { from: 21.75, to: 23, level: 0.4 }],
  names: LAMPLOUGH_NAMES,
  mix: {
    rooms: { low: [R.clinic, R.office, R.laundry, R.choir, R.letters], middle: [R.clinic, R.office, R.laundry, R.choir, R.letters], high: [R.clinic, R.office, R.laundry, R.choir, R.letters, R.tea, R.notes] },
    xl: { low: [['garden', 3], ['reading', 2], ['theatre', 1], ['baths', 1]], middle: [['garden', 3], ['reading', 2], ['theatre', 1], ['baths', 1]], high: [['garden', 3], ['reading', 2], ['baths', 1], ['dancehall', 1]] },
    l: [['studio', 4], ['lamprow', 3], ['square', 2], ['stillroom', 1]],
    trades: ['lamps', 'lamps', 'dyer', 'dyer', 'kites', 'sleeves', 'greens', 'baker', 'tea', 'herbs', 'books', 'mender'],
    court: [['modelhollow', 3], ['garden', 3], ['fountain', 1]],
    xlChance: 0.6,
  },
  plan: { courtHalf: [24, 28], courtBack: [16, 20], decks: [4, 6] },
  people: {
    tops: ['#8a4f6a', '#e3925f', '#f3e2b8', '#3d2a3f', '#e4b0a0', '#6b8f4e', '#c9a46a', '#fff1d0'],
    hat: 0.16, shawl: 0.18, satchel: 0.2, kerchief: 0.1, patch: 0.3, dyed: 0.18,
    garment: { long: 0.34, short: 0.26, skirt: 0.2, none: 0.2 },
    // up at half past four for the dawn and in bed by ten: three hours ahead, for eight in ten
    shift: 3, shiftShare: 0.8,
  },
  sound: {
    bright: 0.15,
    add: [
      { kind: 'sfx', names: ['chime'], every: 30, near: 10, far: 40, hours: [5.25, 7] },
      { kind: 'sfx', names: ['chime'], every: 30, near: 10, far: 40, hours: [17.5, 19] },
      { kind: 'sfx', names: ['flute-note'], every: 22, near: 14, far: 44, hours: [17.5, 19.5] },
    ],
    at: [
      { hours: [4.5, 6.25], crowd: 0.15, kids: 0, tunes: 0, level: 0.6, voice: { talk: 0.3 } },
      { hours: [21.75, 4.5], crowd: 0.3, tunes: 0.2, level: 0.75 },
    ],
  },
};

// The Aprons (3.7): the old of the High decks, who run the halls. Carpeted, bright, slow, and down by cab at three.
const aprons = {
  id: 'aprons', name: 'the Aprons', map: '#2e4a6b',
  blurb: 'The elders of the High decks who cook in the drum\'s halls: rails at hand height, settles every forty metres, the Apron board in every lobby, supper at five.',
  share: { low: 0, middle: 2, high: 56 },
  quarters: ['Apron Hill', 'Nine Over Seventy', 'Hundred Board', 'Cast Lids', 'The Settles', 'Early Supper', 'Monday Breakfast', 'Shawl End', "Aunts' Rise", 'Namings',
    'Old Hands', 'Slow Stair', 'Teatime', 'Half-g Green', 'Rota Board', 'Five Sharp', 'Darned Elbows', 'Long Memory', 'Sit Down', 'Cab Down',
    'Hemweights', 'Good Chairs'],
  tags: ['volunteers'],
  look: APRONS,
  names: APRONS_NAMES,
  mix: {
    rooms: [R.clinicBone, R.choirElders, R.office, R.laundry, R.tea, R.notes],
    xl: [['garden', 3], ['baths', 3], ['dancehall', 2], ['reading', 2]],
    l: [['lamprow', 3], ['stillroom', 2], ['dimwood', 1], ['square', 1]],
    trades: ['tea', 'tea', 'chairs', 'chairs', 'tailor', 'mender', 'herbs', 'baker', 'larder', 'books', 'lamps', 'laundry'],
    court: [['settles', 4], ['garden', 2], ['bandstand', 1]],
    xlChance: 0.6,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 4] },
  people: {
    tops: ['#2e4a6b', '#6a3b4f', '#efeae0', '#5a6e5a', '#c9b48a', '#8c8c86', '#a8794f', '#7a4a4a'],
    aprons: ['#efeae0', '#2e4a6b', '#d8c8a8'], apron: 0.38, shawl: 0.3, shawlElder: 0.55, hat: 0.12, patch: 0.5, dyed: 0.05,
    garment: { long: 0.42, skirt: 0.22, short: 0.2, none: 0.16 },
    // down by cab at three to cook, supper at five, early to bed: an hour and a half ahead, for seven in ten
    shift: 1.5, shiftShare: 0.7,
    hairStyles: { short: 0.24, tied: 0.06, long: 0.04, bun: 0.24, cropped: 0.06, bald: 0.15, cap: 0.04, scarf: 0.17 },
  },
  sound: {
    crowd: 0.7, kids: 0.35, steps: 0.6, reverb: 'felt', surface: { tile: 'felt', stone: 'felt', wood: 'felt' },
    voice: { range: 0.85, pitch: 0.95 },
    add: [
      { kind: 'music', cue: 'choir', level: 0.5, duty: 0.75, lp: 2400, hours: [15, 16.5] },
      { kind: 'sfx', names: ['clunk', 'lid-down', 'cup'], perSecond: 0.06, near: 5, far: 20 },
      { kind: 'bells', pattern: 'hours', notes: [69], level: 0.25 },
      { kind: 'music', cue: 'court-evening', level: 0.4, duty: 0.6, lp: 2400, hours: [19, 21.5], days: ['Thursday'] },
    ],
  },
};

export const REGIONS = [ringside, sittings, lidworks, smalltables, lent, lamplough, aprons];

// The quarter round Candlewick, and the quarters of the eight blocks round it that Chervil's signs name: all one
// quarter today, pinned to Ringside each, so they stay Chervil as it stands whatever the shares draw.
const AUNTS = "Aunts' Court";
export const PINNED = [
  { at: [0, 0, 3], region: 'ringside', name: AUNTS },
  { at: [0, 1, 3], region: 'ringside', name: AUNTS }, { at: [0, -1, 3], region: 'ringside', name: AUNTS },
  { at: [0, 0, 2], region: 'ringside', name: AUNTS }, { at: [0, 0, 4], region: 'ringside', name: AUNTS },
  { at: [1, 0, 3], region: 'ringside', name: AUNTS }, { at: [1, 1, 3], region: 'ringside', name: AUNTS },
  { at: [0, 2, 3], region: 'ringside', name: AUNTS }, { at: [0, -2, 3], region: 'ringside', name: AUNTS },
];

// The standing counter (section 5, shop.standing): the one trade the regions use that Chervil's list lacks. It is
// added after Chervil's own, and only the Lidworks and the Lent Decks name it.
export const TRADE_STANDING = {
  id: 'standing', kind: 'food',
  names: ['Upright', 'Elbows', 'Two Minutes', 'On Your Feet', 'The Rail', 'Toast Standing', 'No Stools', 'The Foot Rail'],
  sub: 'toast 0.04 · broth 0.10 · the Nine, free · no stools',
};
