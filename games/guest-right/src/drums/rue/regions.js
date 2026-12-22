// Rue's seven kinds of quarter (content/drums/rue.md §3). Shares are of each band's quarters and add to 100 a band.
// Each says what it leaves the Count out of, and how: who lives there, how it looks and sounds, what its blocks keep.
import { FALLOWS, LODGINGS, KITCHENS, SHIFTS, MIDDLINGS, STILLWATER, HANDSELS } from './looks.js';
import { POTS, FRY_BOARD, NIGHT_COUNTER, TEA_TABLE } from './content_city.js';

// rooms a block keeps: [use, sign, sub] (built by 'room.<use>'; rotaroom and dayroom are Rue's own)
export const R = {
  clinic: ['clinic', 'CLINIC', 'walk in · Rue trains its own'],
  clinicHigh: ['clinic', 'CLINIC', 'bone days · walk in'],
  office: ['office', 'BLOCK OFFICE', 'the block board · the minutes'],
  laundry: ['laundry', 'LAUNDRY', 'the night price from one'],
  laundryNight: ['laundry', 'LAUNDRY', 'busiest at one in the morning'],
  laundryAprons: ['laundry', 'LAUNDRY', 'aprons by the dozen'],
  choir: ['choir', 'CHOIR ROOM', 'eleven altos · basses wanted'],
  choirQuiet: ['choir', 'CHOIR ROOM', 'the quiet choir · Wednesdays'],
  choirSlow: ['choir', 'SLOW CHOIR', 'Wednesdays · we do not hurry'],
  notes: ['notes', 'NOTE ROOM', 'the yearly notes come in here'],
  nursery: ['nursery', 'THE WARM FLOOR', 'shut most days · mending on Wednesdays'],
  worlds: ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'],
  letters: ['letters', 'LETTER ROOM', 'read aloud, once'],
  tea: ['tea', 'TEA DANCE', 'Mondays and Thursdays · four to seven'],
  rota: ['rotaroom', 'ROTA ROOM', 'beds, baths and laundry by the slate'],
  day: ['dayroom', 'DAY ROOM', 'felt-hung · 0.12 the half day'],
};

const FALLOWS_R = {
  id: 'fallows', name: 'the Fallows', map: '#a9b89c',
  blurb: 'Where the draw lives: households with a place, a yellow card in every other top pocket, and very few children.',
  share: { low: 34, middle: 8, high: 0 },
  quarters: ['Fallowgate', 'Furrowmead', 'Glebeholm', 'Stook Lea', 'Seedtime', 'Harrowdene', 'Tilthbank', 'Loamfield', 'Sheafwater', 'Cradle End', 'Second Sowing',
    'Lying Fallow', 'Patience Mead', 'Gleanings', 'Rowan Toft', 'Alderstead', 'Marlbank', 'Withyford', 'Ploughlea', 'Sickle Bank', 'Quernmere', 'Thrift Hythe', 'Tallymead Cross'],
  tags: ['fallow', 'draw'],
  look: FALLOWS,
  mix: {
    rooms: [R.clinic, R.office, R.laundry, R.choir, R.notes, R.nursery],
    xl: [['firstschool', 8], ['upperschool', 3], ['baths', 1], ['playhall', 1]],
    l: [['cotstore', 5], ['parbook', 2], ['naming', 1], ['square', 1]],
    trades: ['baker', 'greens', 'larder', 'mender', 'tailor', 'toys', 'second', 'laundry', 'tea', 'blightbar', 'baker', 'mender'],
    court: [['garden', 3], ['tables', 2], ['slateboard', 3]],
    centre: 'millhall', xlChance: 0.92,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 5] },
  people: {
    tops: ['#e9e2d0', '#dcd5c4', '#7c988e', '#7c988e', '#cbbf9f', '#6f7378', '#2f3b52', '#8c6b4c'],
    linings: ['#d6c247', '#d6c247', '#e9e2d0', '#7c988e'],
    satchel: 0.22, garment: { short: 0.26, long: 0.4, skirt: 0.18, none: 0.16 },
  },
  sound: {
    crowd: 0.9, kids: 0.3,
    add: [{ kind: 'chalk', level: 0.55 }, { kind: 'sfx', names: ['lid-up', 'lid-down', 'cup'], perSecond: 0.1, near: 6, far: 26 }],
    at: [{ hours: [8.5, 15.5], kids: 0.15, crowd: 0.7 }, { days: ['Tuesday'], hours: [20, 22], add: [{ kind: 'music', cue: 'choir', level: 0.35, duty: 0.7 }] }],
  },
};

const LODGINGS_R = {
  id: 'lodgings', name: 'the Lodgings', map: '#c8b45a',
  blurb: 'The Thirds, eighteen to forty, renting beds by the half day. No place, so no draw. Loud, young and short of floor.',
  share: { low: 22, middle: 18, high: 4 },
  quarters: ['Thirdsfield', 'Overbank', 'Chaff End', 'Branholm', 'Gristmere', 'Docket Lea', 'Notchbank', 'Scorefield', 'Rickstead', 'Malt Hythe', 'Sixes', 'Late Key',
    'Shared Stair', 'Hot Plate', 'Two Keys', 'Bunk Toft', 'Lodgemere', 'Halfshift', 'Elbow Room', 'Long Landing', 'Rota Lock', 'Narrowfield'],
  tags: ['thirds', 'rink'],
  look: LODGINGS,
  centreNames: ['{block} Book Kitchen', 'The {block} Hotplates', 'The {avenue} Hotplates', 'The Book Kitchen on {street}'],
  names: { HALL_DISHES: POTS },
  mix: {
    rooms: [R.rota, R.rota, R.laundry, R.laundry, R.worlds, R.letters, R.clinic, R.day],
    xl: [['skatehall', 4], ['market', 2], ['workshops', 2], ['baths', 1], ['firstschool', 1], ['upperschool', 1]],
    l: [['parbook', 3], ['square', 1]],
    trades: ['noodles', 'tea', 'laundry', 'laundry', 'second', 'mender', 'felt', 'blightbar', 'noodles'],
    sometimes: [{ chance: 0.5, trade: 'skates' }],
    court: [['games', 2], ['market', 2], ['skateoval', 3]],
    centre: 'bookkitchen', xlChance: 0.65,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [4, 6] },
  people: {
    tops: ['#d6c247', '#4f6b8a', '#6e2c5a', '#b99a92', '#7c988e', '#2f3b52', '#cbbf9f', '#6f7378', '#e9e2d0', '#3e574f', '#2b2b2e'],
    linings: ['#d6c247', '#d6c247', '#b99a92', '#4f6b8a', '#6e2c5a'],
    kerchief: 0.32, patch: 0.55, sash: 0.45, dyed: 0.24, hat: 0.1,
    garment: { short: 0.46, long: 0.14, skirt: 0.14, none: 0.26 },
    hairStyles: { short: 0.2, tied: 0.18, long: 0.14, bun: 0.06, cropped: 0.2, bald: 0.02, cap: 0.08, scarf: 0.12 },
  },
  sound: {
    crowd: 1.45, bright: 0.25, reverb: { felt: 'ring', room: 'ring' },
    add: [{ kind: 'sfx', names: ['laugh'], perSecond: 0.1, near: 6, far: 30 }, { kind: 'sfx', names: ['pour', 'lid-down', 'door'], perSecond: 0.1, near: 5, far: 24 }],
  },
};

const KITCHENS_R = {
  id: 'kitchens', name: 'the Kitchens', map: '#6f9a8a',
  blurb: 'Tile, steam and chalk menus: the blight menu cooked to order, and Herb Row comes over to eat it.',
  share: { low: 12, middle: 6, high: 4 },
  quarters: ['Kitchen Row', 'Griddle End', 'Crackling', 'Black Vinegar', 'Cream of Tartar', 'Blight End', 'Blister Lea', 'Starch Hythe', 'Chilli Bank', 'Mock Orchard', 'Lidmarsh',
    "Fryer's Field", 'Thin Broth', 'Ladlestead', 'Saltpan', 'Cinnamon Ford', 'Tartar Lock', 'Panmere', 'Blistermead', 'Crust Toft', 'Vinegar Knoll'],
  tags: ['blight', 'cooks'],
  look: KITCHENS,
  centreNames: ["{first}'s Cookhouse", 'The {street} Cookhouse', '{block} Cookhouse', 'The Cookhouse on {avenue}'],
  names: { HALL_DISHES: FRY_BOARD },
  mix: {
    rooms: [R.clinic, R.office, R.laundryAprons, R.letters, R.rota],
    xl: [['baths', 2], ['workshops', 2], ['inn', 2], ['market', 2], ['skatehall', 1]],
    l: [['parbook', 4], ['stillroom', 3]],
    trades: ['blightbar', 'blightbar', 'blightbar', 'noodles', 'greens', 'herbs', 'larder', 'baker', 'tea', 'crocks', 'laundry', 'blightbar'],
    sometimes: [{ chance: 0.2, trade: 'skates' }],
    court: [['market', 3], ['tables', 2]],
    centre: 'cookhouse', xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 4] },
  people: {
    tops: ['#eef0e8', '#eef0e8', '#e2e7da', '#e9e2d0', '#3e574f', '#6f7378', '#cbbf9f'],
    aprons: ['#3e574f', '#eef0e8', '#cbbf9f', '#24221f'], apron: 0.46, kerchief: 0.36,
    hairStyles: { short: 0.2, tied: 0.16, long: 0.06, bun: 0.1, cropped: 0.16, bald: 0.04, cap: 0.16, scarf: 0.12 },
  },
  sound: {
    crowd: 1.3, crockery: 1.8, reverb: { felt: 'tile', room: 'tile', ring: 'tile' },
    add: [{ kind: 'sfx', names: ['scissors', 'lid-up', 'lid-down', 'pour', 'ladle'], perSecond: 0.25, near: 5, far: 24 }],
    at: [{ days: ['Friday'], hours: [18, 23], beds: { court: { as: 'feast' } } }],
  },
};

const SHIFTS_R = {
  id: 'shifts', name: 'the Shifts', map: '#7a4a6e',
  blurb: 'The night hands of the Keel and the rings, asleep from eight till three behind slate shutters. Rinks open after dark.',
  share: { low: 18, middle: 4, high: 0 },
  quarters: ['First Train', 'Second Train', 'Last Train', 'Night Rate', 'Half Past Four', 'Changeover', 'Shutters', 'Waltz Time', 'Light Side', 'Fall Light', 'Heavy Side',
    'Platform End', 'Freightholm', 'Vatbank', 'Steam Lock', 'Linemere', 'Strainfield', 'Sortdene', 'Keelgate', 'Rimside', 'Lamplow'],
  tags: ['nightside', 'rink'],
  look: SHIFTS,
  // §2: half level from 07:00 to 15:00 for the day sleepers, full at night when the Shifts are awake
  lamps: [{ from: 7, to: 15, level: 0.5 }, { from: 23, to: 6.5, level: 1 }],
  centreNames: ['The {block} Night Cookhouse', "{first}'s Night Counter", 'The {street} Cookhouse'],
  names: { HALL_DISHES: NIGHT_COUNTER },
  mix: {
    rooms: [R.day, R.day, R.clinic, R.laundryNight, R.office, R.rota],
    xl: [['skatehall', 5], ['baths', 3], ['playhall', 1]],
    l: [['stillroom', 2], ['dimwood', 2]],
    trades: ['tea', 'noodles', 'laundry', 'skates', 'mender', 'blightbar', 'lamps', 'felt', 'noodles'],
    court: [['skateoval', 3], ['games', 1], ['tables', 2]],
    centre: 'cookhouse', xlChance: 0.7,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [2, 4] },
  people: {
    tops: ['#5c6570', '#5c6570', '#2f3b52', '#2f3b52', '#2b2b2e', '#6f7378'],
    bottoms: ['#5c6570', '#2f3b52', '#2b2b2e', '#3a3e46'], linings: ['#6e2c5a', '#6e2c5a', '#d6c247'],
    kerchief: 0.22, plainBottom: 0.95, garment: { short: 0.4, long: 0.08, skirt: 0.04, none: 0.48 },
    // asleep from eight till three (§3.4): at 08:00 they feel it is 23:00, so -9; eight in ten are night hands. Agrees with
    // the region's lamps and sound (quiet and half lamps 07:00 to 15:00).
    shift: -9, shiftShare: 0.8,
  },
  sound: {
    reverb: 'felt',
    at: [
      { hours: [7, 15], crowd: 0.15, kids: 0.05, tunes: 0, beds: { arcade: 'quiet', court: 'flat' } },
      { hours: [4, 6.5], add: [{ kind: 'music', cue: 'court-evening', level: 0.55, duty: 0.8 }] },
    ],
  },
};

const MIDDLINGS_R = {
  id: 'middlings', name: 'the Middlings', map: '#a8a294',
  blurb: 'The middle of Rue: teachers, nurses, clerks and board hands. The Count is tiles. The Middle League table is not.',
  share: { low: 10, middle: 44, high: 12 },
  quarters: ['Registry Walk', 'Even Keel', 'Plain Sum', 'Break Even', 'Fair Shares', 'Middlemead', 'Plumbline', 'Tidemark', 'Mattock Ridge', 'Flailbank', 'Thriftfield', 'Common Lock',
    'Washday', 'Laundry Lea', 'Middle Ford', 'Sallowmere', 'Haywardstead', 'Weirbank', 'Sluicegate', 'Withyholm', 'Tithe Toft'],
  tags: ['middle'],
  look: MIDDLINGS,
  mix: {
    rooms: [R.clinic, R.choir, R.office, R.laundry, R.worlds, R.letters],
    xl: [['upperschool', 4], ['firstschool', 2], ['baths', 2], ['reading', 2], ['theatre', 1], ['workshops', 2], ['skatehall', 1]],
    l: [['parbook', 2], ['square', 2], ['studio', 2], ['cotstore', 1]],
    trades: ['baker', 'greens', 'larder', 'herbs', 'noodles', 'tea', 'mender', 'tailor', 'dyer', 'chairs', 'lamps', 'flutes', 'felt', 'books', 'toys', 'second', 'crocks', 'laundry', 'blightbar'],
    sometimes: [{ chance: 0.2, trade: 'skates' }],
    court: [['fountain', 2], ['bandstand', 2], ['garden', 2], ['games', 1], ['slateboard', 2]],
    centre: 'millhall', xlChance: 0.6,
  },
  plan: { courtHalf: [22, 24, 26], courtBack: [14, 20], decks: [3, 6] },
  people: {
    tops: ['#6f7378', '#6f7378', '#cbbf9f', '#cbbf9f', '#8b8476', '#2f3b52', '#e9e2d0', '#7c988e'],
    garment: { short: 0.3, long: 0.34, skirt: 0.2, none: 0.16 },
  },
  sound: {
    crowd: 1.0,
    add: [{ kind: 'sfx', names: ['cup', 'paper'], perSecond: 0.08, near: 6, far: 26 }],
    at: [{ days: ['Thursday'], hours: [19, 21.5], add: [{ kind: 'music', cue: 'choir', level: 0.45, duty: 0.7 }] }],
  },
};

const STILLWATER_R = {
  id: 'stillwater', name: 'Stillwater', map: '#a49cba',
  blurb: 'The quiet: childfree couples, readers, studios that pool their light. Still pools in the courts, felt in the arcades.',
  share: { low: 4, middle: 20, high: 22 },
  quarters: ['Stillwater', 'Slow Water', 'Stillholm', 'Mirror Mere', 'Glassmere', 'Osierbank', 'Calm Lea', 'Sallow Hythe', 'Spare Room', 'Long Lie', 'Leatmere', 'Weir End',
    'Studio Bank', 'Stillfield', 'Pool Toft', 'Alder Dene', 'Grey Lea', 'Paleford', 'Evenwater', 'Kingcup Bank', 'Reading Toft'],
  tags: ['still'],
  look: STILLWATER,
  mix: {
    rooms: [R.notes, R.letters, R.clinic, R.choirQuiet],
    xl: [['reading', 3], ['baths', 2], ['garden', 2], ['theatre', 1]],
    l: [['studio', 3], ['stillroom', 2], ['dimwood', 2]],
    trades: ['books', 'books', 'tea', 'felt', 'lamps', 'chairs', 'crocks', 'herbs', 'blightbar'],
    court: [['stillpool', 5], ['garden', 1]],
    centre: 'millhall', xlChance: 0.5,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [18, 22], decks: [2, 4] },
  people: {
    tops: ['#b4aec0', '#b4aec0', '#c9c4cf', '#a8a2b4', '#e9e2d0', '#8b8496', '#6f7378'],
    linings: ['#f6f2e8', '#d6c247', '#b4aec0'], patch: 0.2,
    garment: { short: 0.2, long: 0.42, skirt: 0.26, none: 0.12 },
  },
  sound: {
    crowd: 0.35, kids: 0.08, tunes: 0.2, bright: -0.2, reverb: 'felt', voice: { talk: 0.2, range: 0.8 },
    add: [{ kind: 'water', water: 'drip', level: 0.25 }],
    beds: { court: { as: 'quiet' } },
  },
};

const HANDSELS_R = {
  id: 'handsels', name: 'the Handsels', map: '#c4a098',
  blurb: 'Elders who handed their places down early and came up first. Rose doors, handsel keys on ribbons, benches every thirty metres.',
  share: { low: 0, middle: 0, high: 58 },
  quarters: ['Handsel Rise', 'Elderford', 'Elderholm', 'Hand-me-down', 'Early Hand', 'Keys Given', 'Upper Glebe', 'Old Furrow', 'Rowanstead', 'Gone Up', 'Stubble Field',
    'Glebe Land', 'Aftermath', 'Lattermath', 'Rowenfield', 'Second Crop', 'Late Sheaf', 'Thatchmere', 'Granary Knoll', 'Long Memory', 'Elder Lea'],
  tags: ['handsel', 'old'],
  look: HANDSELS,
  centreNames: ['{block} Mill Hall', 'The {block} Tea Hall', 'The Mill Hall on {avenue}'],
  names: { HALL_DISHES: TEA_TABLE },
  mix: {
    rooms: [R.clinicHigh, R.tea, R.notes, R.choirSlow, R.letters],
    xl: [['dancehall', 3], ['baths', 2], ['reading', 2], ['garden', 2]],
    l: [['lamprow', 3], ['stillroom', 2], ['parbook', 2], ['naming', 1], ['cotstore', 1]],
    trades: ['tea', 'herbs', 'chairs', 'books', 'crocks', 'larder', 'mender', 'tailor', 'blightbar', 'tea'],
    court: [['garden', 3], ['bandstand', 2], ['tables', 2], ['stillpool', 1]],
    centre: 'millhall', xlChance: 0.55,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [16, 20], decks: [2, 5] },
  people: {
    tops: ['#b99a92', '#b99a92', '#e9e2d0', '#dcd5c4', '#cbbf9f', '#a88a84', '#2f3b52'],
    hats: ['#b99a92', '#cbbf9f', '#2f3b52', '#6f7378'], hat: 0.3, shawl: 0.45, shawlElder: 0.7, height: 1.67,
    garment: { short: 0.18, long: 0.44, skirt: 0.26, none: 0.12 },
  },
  sound: {
    crowd: 0.7, kids: 0.15, steps: 0.7,
    beds: { hall: { add: [{ kind: 'music', cue: 'choir', level: 0.3, duty: 0.6 }] } },
    at: [{ days: ['Thursday'], hours: [16, 19], add: [{ kind: 'music', cue: 'court-evening', level: 0.4, duty: 0.8 }] }],
  },
};

export const REGIONS = [FALLOWS_R, LODGINGS_R, KITCHENS_R, SHIFTS_R, MIDDLINGS_R, STILLWATER_R, HANDSELS_R];
