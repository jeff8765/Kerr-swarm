// Madder's six kinds of quarter (content/drums/madder.md §3). Shares are of each band's quarters and add to 100 a band.
// Each says what it makes of the reds and of the Count coming down, and shows it: who lives there, how it looks and
// sounds, what its blocks keep. Lot kinds Madder adds (KEYS.md) fall back to plain ones until their builders register them.
import { VATS, ROOTYARDS, PEGS, WAITS, BLUES, SWATCHES } from './looks.js';
import { FOLD_TABLE, NIGHT_TABLE, BLUE_TABLE } from './content_city.js';

// rooms a block keeps: [use, sign, sub] (built by 'room.<use>'; rateroom and whites are Madder's own, in every region)
export const R = {
  rate: ['rateroom', 'RATE ROOM', 'night rate from one till five · the wash slots'],
  whites: ['whites', 'WHITES', 'nothing coloured past this line'],
  clinic: ['clinic', 'CLINIC', 'walk in · no number needed'],
  clinicLong: ['clinic', 'CLINIC', '07:00 to 22:00 · couples with a place, walk in'],
  clinicTwo: ['clinic', 'SECOND CLINIC', 'walk in · we like writing it'],
  clinicHigh: ['clinic', 'CLINIC', 'bone days · walk in'],
  office: ['office', 'BLOCK OFFICE', 'the block court · the wash rota'],
  officeLots: ['office', 'BLOCK OFFICE', 'the court · lots signed for the Quaysides'],
  choir: ['choir', 'CHOIR ROOM', 'any voices · old voices also wanted'],
  laundry: ['laundry', 'LAUNDRY', 'the night rate from one'],
  laundryNight: ['laundry', 'LAUNDRY', 'busiest at one in the morning'],
  nursery: ['nursery', 'NURSERY', 'aunts wanted · grandparents especially'],
  nurseryTwo: ['nursery', 'NURSERY TWO', 'quiet please · they have only just gone down'],
  toys: ['toys', 'TOY LIBRARY', 'three thousand toys · borrow something'],
  letters: ['letters', 'LETTER ROOM', 'cards from the wanderers, read aloud'],
  lettersBlue: ['letters', 'LETTER ROOM', 'Mondays: letters from Selkie'],
  notes: ['notes', 'NOTE ROOM', 'the yearly notes come in here'],
  tea: ['tea', 'TEA DANCE', 'Fridays at 15:00 · partners lifted on request'],
  worlds: ['worlds', 'WORLD ROOM', 'buyers\' worlds · a lamp for the lag'],
};

const VATS_R = {
  id: 'vats', name: 'the Vatcourts', map: '#9a1c18',
  blurb: 'Where the reds are made: the dyers and vat hands, steel vats in the courts, wet lengths over the avenue and a tally of which red that nobody agrees with.',
  share: { low: 18, middle: 22, high: 6 },
  quarters: ['Mordant Hythe', 'Liquor Rise', 'Hoist End', 'Crimson Leat', 'Steepholme', 'Dipwater', 'Twelve Vats', 'Rail Gallery', 'Lengthways', 'Hank Bridge',
    'Vatmere', 'Long Dip', 'Rosebank', 'Second Rinse', 'Drip Shaw', 'Alumgate', 'Copperas Bank', 'Brickwater', 'Liquorlea', 'Spinward Hoists', 'Oxblood Steps'],
  tags: ['vatcourt', 'dyers'],
  look: VATS,
  centreNames: ['{block} Fold Room', 'The Fold Room on {street}', 'The {avenue} Fold Room', '{block} Folding Tables'],
  names: { HALL_DISHES: FOLD_TABLE },
  mix: {
    rooms: [R.clinic, R.rate, R.whites, R.office, R.choir],
    xl: [['washhouse', 4], ['school', 2], ['baths', 1], ['workshops', 1], ['rootshed', 1], ['swatchhall', 1]],
    l: [['steeproom', 6], ['studio', 1]],
    trades: ['dyer', 'dyer', 'rootstall', 'matcher', 'beetbroth', 'noodles', 'tea', 'mender', 'tailor', 'laundry'],
    court: [['dyevats', 6], ['rinsepool', 2], ['tables', 1]],
    centre: 'foldroom', xlChance: 0.7,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [18, 22], decks: [3, 6] },
  people: {
    tops: ['#d76a74', '#9a1c18', '#7c0822', '#f2ddd6', '#d76a74', '#ebe4d6', '#8c8580', '#b8303a', '#cdbb9a', '#9a1c18'],
    linings: ['#9a1c18', '#7c0822', '#d9bd48', '#f2ddd6'],
    aprons: ['#3a080e', '#3a080e', '#4a1218', '#5a1a20'], apron: 0.42, kerchief: 0.18,
    patches: ['#d76a74', '#7c0822', '#f2ddd6'], patch: 0.4,
    garment: { short: 0.4, long: 0.2, skirt: 0.14, none: 0.26 },
  },
  sound: {
    crowd: 1.15, water: 1.6, bright: 0.15,
    add: [{ kind: 'water', water: 'drip', level: 0.7 }, { kind: 'water', water: 'stream', level: 0.25, lp: 1400 },
      { kind: 'sfx', names: ['splash', 'clunk', 'pour'], perSecond: 0.16, near: 6, far: 30 }, { kind: 'sfx', names: ['scissors', 'chalk'], perSecond: 0.06, near: 5, far: 22 }],
    // the reel when the hoists go up together at the end of a shift
    at: [{ hours: [14.9, 15.3], add: [{ kind: 'music', cue: 'reel', level: 0.6 }] }, { hours: [22.9, 23.3], add: [{ kind: 'music', cue: 'reel', level: 0.45 }] }],
  },
};

const ROOTYARDS_R = {
  id: 'rootyards', name: 'the Rootyards', map: '#8c8580',
  blurb: 'Where the root is lifted, dried and ground: grey block, dust coats with rose seams, root sheds breathing out a sweet earth smell, and everyone at the wash house at one in the morning.',
  share: { low: 26, middle: 6, high: 0 },
  quarters: ["Grinders' End", 'Quernholme', 'Siftings', 'Rhizome Bank', 'Lifting Lea', 'Root Mats', 'Powder Hythe', 'Washbeck', 'Rinsewater', 'Tuberlea',
    'Matting Shaw', 'Dryrack', 'Pounding Ley', 'Settle End', 'Red Dust', 'One Till Five', 'Nightrate Bank', 'Stained Hands', 'Lye Shaw', 'Spadework', 'Lifted Bank'],
  tags: ['rootyard', 'nightside'],
  look: ROOTYARDS,
  // a little dim by day; lit again from half past midnight for the wash house crowd
  lamps: [{ from: 0.5, to: 2.75, level: 0.8 }],
  centreNames: ['{block} Board Room', 'The Night Board Room on {street}', 'The {avenue} Board Room'],
  names: { HALL_DISHES: NIGHT_TABLE },
  mix: {
    rooms: [R.rate, R.whites, R.clinic, R.laundryNight, R.office],
    xl: [['rootshed', 5], ['washhouse', 5], ['baths', 1], ['market', 1]],
    l: [['steeproom', 1]],
    trades: ['rootstall', 'rootstall', 'noodles', 'tea', 'beetbroth', 'mender', 'second', 'laundry', 'baker'],
    court: [['rinsepool', 3], ['games', 2], ['market', 2]],
    centre: 'boardroom', xlChance: 0.92,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [2, 4] },
  people: {
    tops: ['#8c8580', '#8c8580', '#8c8580', '#7e7874', '#9a938e', '#a8a09a', '#cdbb9a', '#5e5652'],
    linings: ['#d76a74', '#d76a74', '#d76a74', '#cdbb9a'],
    bottoms: ['#5e5652', '#4a4440', '#6e6864', '#3e3834', '#4a2a22'],
    patches: ['#d76a74', '#a8a09a', '#4a2a22'], patch: 0.5, kerchief: 0.42, hat: 0.04, plainBottom: 0.94,
    // "Up at four, lift till ten, sleep till three, wash at one": six in ten live six hours behind the drum, so the
    // courts are thin from ten till three and full at one in the morning, with the lamps (above) and the sound (below)
    shift: -6, shiftShare: 0.6,
    garment: { short: 0.26, long: 0.5, skirt: 0.06, none: 0.18 },
    hairStyles: { short: 0.2, tied: 0.16, long: 0.06, bun: 0.12, cropped: 0.16, bald: 0.06, cap: 0.08, scarf: 0.16 },
  },
  sound: {
    crowd: 0.8, kids: 0.5, reverb: { felt: 'ring', room: 'ring' },
    add: [{ kind: 'machine', machine: 'grind', level: 0.35, lp: 900 }, { kind: 'sfx', names: ['shutter', 'clunk'], perSecond: 0.07, near: 8, far: 34 }],
    at: [
      { hours: [0.5, 3], crowd: 1.35, add: [{ kind: 'machine', machine: 'fan', level: 0.4 }, { kind: 'sfx', names: ['laugh', 'cup', 'door'], perSecond: 0.15, near: 6, far: 28 }] },
      { hours: [0.95, 1.05], add: [{ kind: 'sfx', names: ['bell'], every: 20, near: 10, far: 40 }] },
      { hours: [9, 15], crowd: 0.55 },
    ],
  },
};

const PEGS_R = {
  id: 'pegs', name: 'the Pegs', map: '#d76a74',
  blurb: 'Most of Madder, plainly ordinary: rinse pink and rose, washing on every court, a school half empty, and red worn because it was what the shop had.',
  share: { low: 30, middle: 32, high: 28 },
  quarters: ['Drying Green', 'Airing Bank', 'Clothes Prop', 'Washday', 'Pegwater', 'Wring Lea', 'Rinse Hythe', 'Line Shaw', 'Pole End', 'Spare Pegs', 'Sheetmere',
    'Hamper Bank', 'Mondays', 'Soapwort Lea', 'Pressing Ley', 'Iron Hythe', 'Pinksheets', 'Sockgill', 'Lavender Bank', 'Tuesday Wash', 'Laundry Leat', 'Peg Ridge'],
  tags: ['pegs', 'ordinary'],
  look: PEGS,
  mix: {
    rooms: [R.rate, R.whites, R.clinic, R.office, R.nursery, R.choir, R.toys],
    xl: [['school', 3], ['washhouse', 3], ['baths', 2], ['playhall', 1], ['theatre', 0.5]],
    l: [['naming', 2], ['square', 2], ['steeproom', 1], ['pramhouse', 0.5]],
    trades: ['baker', 'greens', 'larder', 'tea', 'noodles', 'mender', 'tailor', 'dyer', 'toys', 'second', 'books', 'herbs', 'laundry', 'beetbroth'],
    court: [['pegging', 6], ['garden', 1], ['fountain', 1], ['bandstand', 1], ['games', 1]],
    centre: [['boardroom', 5], ['trialhall', 1]], xlChance: 0.6,   // one block in six is trying a cook (§5)
  },
  plan: { courtHalf: [20, 24, 26], courtBack: [14, 20], decks: [3, 5] },
  sound: {
    crowd: 1.0, kids: 0.45,
    add: [{ kind: 'sfx', names: ['sleeve-flap'], perSecond: 0.08, near: 5, far: 24, gain: 0.7 }, { kind: 'sfx', names: ['lid-up', 'lid-down', 'cup'], perSecond: 0.08, near: 6, far: 26 }],
    at: [{ days: ['Tuesday'], hours: [19, 21.5], add: [{ kind: 'music', cue: 'choir', level: 0.4, duty: 0.7 }] }],
  },
};

const WAITS_R = {
  id: 'waits', name: 'the Waits', map: '#8a6a84',
  blurb: 'Couples who waited fourteen years for a number and are having their firsts now: leaf purple doors, borrowed prams, and the lamps turned down a third after eight.',
  share: { low: 10, middle: 26, high: 6 },
  quarters: ['Long Wait', 'Number Lea', 'Pram Bank', 'Lullay Shaw', 'At Last', 'Overdue', 'Ninth Year', 'Thirteenth Year', 'Late Lea', 'Drawn Bank', 'Lot Hythe',
    'Hope Ridge', 'Nursery Leat', 'Swaddle Bank', 'Bib Shaw', 'Cot Mere', 'Rattle Hythe', 'First Tooth', 'Soft Shoes', 'Two By Right', 'Napmere'],
  tags: ['waits', 'babies'],
  look: WAITS,
  // standard by day; down a third after 20:00 by every block's vote, for the babies
  lamps: [{ from: 20, to: 23, level: 0.67 }],
  mix: {
    rooms: [R.clinicLong, R.clinicTwo, R.nursery, R.nurseryTwo, R.toys, R.office, R.rate, R.whites],
    xl: [['school', 3], ['baths', 2], ['playhall', 2], ['washhouse', 2]],
    l: [['pramhouse', 5], ['cradle', 2], ['naming', 2], ['steeproom', 1]],
    trades: ['baker', 'greens', 'larder', 'tea', 'toys', 'second', 'tailor', 'mender', 'beetbroth', 'crocks'],
    court: [['pegging', 3], ['garden', 2], ['tables', 2], ['fountain', 1]],
    centre: [['boardroom', 2], ['trialhall', 1]], xlChance: 0.6,   // one block in three (§5)
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [2, 4] },
  people: {
    tops: ['#cdbb9a', '#cdbb9a', '#d76a74', '#f2ddd6', '#ebe4d6', '#cdbb9a', '#8a6a84', '#4a2a44', '#e8c8c0'],
    linings: ['#d76a74', '#cdbb9a', '#f2ddd6', '#4a2a44'],
    shawl: 0.36, shawlElder: 0.5, satchel: 0.3, patch: 0.3,
    // babies' hours: most households are up and abed two hours before the drum, which is why the lamps go down at eight
    shift: 2, shiftShare: 0.7,
    garment: { short: 0.3, long: 0.34, skirt: 0.2, none: 0.16 },
  },
  sound: {
    crowd: 0.75, kids: 0.7, voice: { talk: 0.7 }, reverb: { ring: 'felt', room: 'felt' },
    add: [{ kind: 'sfx', names: ['laugh', 'door'], perSecond: 0.05, near: 6, far: 24 }],
    at: [{ hours: [20, 6.5], crowd: 0.3, kids: 0.25, tunes: 0.2, level: 0.85, voice: { talk: 0.3 } }],
  },
};

const BLUES_R = {
  id: 'blues', name: 'the Blues', map: '#5878b0',
  blurb: 'High-deck terraces that dye woad and indigo and wear no red: old blue families, elders, and the Asides behind their indigo doors. Very quiet, except for slow stirring.',
  share: { low: 0, middle: 4, high: 52 },
  quarters: ['Blue Doors', 'Standing Aside', 'Flower Vat', 'Airing Rails', 'Greenturn', 'Sugar Vat', 'Lime Hythe', 'Woadmere', 'Dipstair', 'Third Dip',
    'Cold Blue', 'Pale Bank', 'Lidded Vats', 'Upper Woad', 'Copper Flower', 'Stillvat', 'Half Weight', 'Thanks Bank', 'Quiet Doors', 'Long Airing', 'Kept Doors'],
  tags: ['blue', 'aside'],
  look: BLUES,
  centreNames: ['{block} Board Room', 'The Quiet Room on {avenue}', 'The {street} Board Room'],
  names: { HALL_DISHES: BLUE_TABLE },
  mix: {
    rooms: [R.clinicHigh, R.lettersBlue, R.notes, R.tea, R.rate, R.whites],
    xl: [['reading', 3], ['baths', 2], ['dancehall', 2], ['workshops', 1]],
    l: [['stillroom', 2], ['studio', 2], ['steeproom', 2]],
    trades: ['tea', 'books', 'larder', 'mender', 'tailor', 'flutes', 'herbs', 'dyer', 'matcher'],
    court: [['garden', 2], ['tables', 2], ['dyevats', 2]],
    centre: 'boardroom', xlChance: 0.5,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [18, 22], decks: [2, 4] },
  // indigo and woad and nothing red: every list is replaced, so no red can come from the drum's palette
  people: {
    tops: ['#283a66', '#283a66', '#5878b0', '#5878b0', '#3a5288', '#7a94c0', '#ebe4d6', '#cdd6e4', '#1e2c52'],
    linings: ['#5878b0', '#ebe4d6', '#7a94c0', '#cdbb9a'],
    bottoms: ['#283a66', '#1e2c52', '#3a3e46', '#4a4e58', '#cdbb9a'],
    patches: ['#5878b0', '#7a94c0', '#ebe4d6'], aprons: ['#283a66', '#3a5288'], bags: ['#283a66', '#6a5a48', '#4a4e58'],
    hats: ['#283a66', '#5878b0', '#ebe4d6'], hairDyed: ['#5878b0', '#3a5288'],
    apron: 0.12, hat: 0.2, shawl: 0.3, shawlElder: 0.6, height: 1.69, patch: 0.22,
    garment: { short: 0.2, long: 0.42, skirt: 0.26, none: 0.12 },
  },
  sound: {
    crowd: 0.35, kids: 0.1, tunes: 0.3, bright: -0.1, reverb: 'felt', voice: { talk: 0.25, range: 0.8 },
    add: [{ kind: 'water', water: 'swell', level: 0.18, lp: 700 }, { kind: 'water', water: 'drip', level: 0.2 }],
    beds: { court: { as: 'quiet' } },
  },
};

const SWATCHES_R = {
  id: 'swatches', name: 'the Swatches', map: '#d9bd48',
  blurb: 'The colour exchange round the station rings: unbleached walls lined with swatch cards, matching booths at 4,000 K, buyers from along the row, and the guests.',
  share: { low: 16, middle: 10, high: 8 },
  quarters: ['Sample Row', 'Shade Card', 'Swatch Hythe', 'Matchgate', 'Book Bank', 'Trade Leat', 'Glideside', 'Bale Shaw', "Buyers' Bank", 'Twelve Reds', 'Colour Hythe',
    'Tint Lea', 'Hue Shaw', 'Fadefast', 'Exchange End', 'Pigment Steps', 'Pinch Lea', 'Sample Mere', 'Dye Lots', 'Lightfast', 'Strike-Off', 'Guest Stair'],
  tags: ['swatch', 'trade'],
  look: SWATCHES,
  centreNames: ['{block} Board Room', 'The Lots Room on {street}', 'The {avenue} Board Room'],
  mix: {
    rooms: [R.rate, R.whites, R.officeLots, R.worlds, R.letters, R.clinic],
    xl: [['swatchhall', 5], ['inn', 2], ['washhouse', 2], ['market', 1]],
    l: [['square', 2], ['studio', 2]],
    trades: ['matcher', 'matcher', 'tea', 'noodles', 'beetbroth', 'second', 'books', 'dyer', 'tailor', 'crocks', 'rootstall'],
    court: [['market', 3], ['bandstand', 2], ['rinsepool', 2]],
    centre: [['boardroom', 4], ['trialhall', 1]], xlChance: 0.75,   // one block in five (§5)
  },
  plan: { courtHalf: [22, 24, 26], courtBack: [14, 20], decks: [3, 6] },
  people: {
    tops: ['#ebe4d6', '#ebe4d6', '#ebe4d6', '#e4ddd0', '#cdbb9a', '#5878b0', '#d76a74', '#4a8a5c', '#283a66', '#9a1c18'],
    linings: ['#d9bd48', '#5878b0', '#4a8a5c', '#d76a74', '#4a2a44', '#c86a3a'],
    satchel: 0.34, sash: 0.5, dyed: 0.16, hairDyed: ['#5878b0', '#4a8a5c', '#d9bd48', '#d76a74'],
    garment: { short: 0.42, long: 0.24, skirt: 0.16, none: 0.18 },
  },
  sound: {
    crowd: 1.35, kids: 0.5, bright: 0.2, talk: 1.2,
    add: [{ kind: 'sfx', names: ['paper', 'cup', 'coin'], perSecond: 0.14, near: 5, far: 26 }, { kind: 'music', cue: 'busker', level: 0.45, duty: 0.6, hours: [10, 20] }],
    voice: { talk: 1, range: 1.2 },
  },
};

export const REGIONS = [VATS_R, ROOTYARDS_R, PEGS_R, WAITS_R, BLUES_R, SWATCHES_R];
