// Tansy's seven kinds of quarter (content/drums/tansy.md §3). Shares are of each band's quarters and add to 100 a band.
// Each says who lives there, what it thinks of the vats and the strawberries, how it looks and sounds, what its blocks
// keep. Lot kinds that do not exist yet (KEYS.md) fall back to plain ones in the region's colours.
import { LINES, HOLDINGS, STACKS, HOUSES, STAYERS, FAIRCOPY, PACKING } from './looks.js';
import { SHIFT_TABLE, SUPPERS, FAIR_TABLE, GATE_TABLE } from './content_city.js';

// rooms a block keeps: [use, sign, sub] (built by 'room.<use>'; bunks, swaps and sequencer are Tansy's own)
export const R = {
  clinic: ['clinic', 'CLINIC', 'walk in · bring the blue copy'],
  clinicHigh: ['clinic', 'CLINIC', 'bone days · bring the blue copy'],
  office: ['office', 'BLOCK OFFICE', 'draw entries · the second copies'],
  laundry: ['laundry', 'LAUNDRY', 'the night price from one'],
  laundryWhites: ['laundry', 'LAUNDRY', 'line whites · back by the shift'],
  laundryHouse: ['laundry', 'LAUNDRY', 'house linen · guest sheets first'],
  choir: ['choir', 'CHOIR ROOM', 'Tuesdays · we are nine'],
  choirLine: ['choir', 'CHOIR ROOM', 'a line company · after the bell'],
  choirOld: ['choir', 'CHOIR ROOM', 'mornings · slowly'],
  nursery: ['nursery', 'THE WARM FLOOR', 'day nursery · pegs labelled twice'],
  toys: ['toys', 'TOY LIBRARY', '9,300 out · 9,299 back'],
  letters: ['letters', 'LETTER ROOM', 'read aloud · copied once'],
  worlds: ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'],
  notes: ['notes', 'NOTE ROOM', 'notes in two hands'],
  tea: ['tea', 'TEA DANCE', 'Fridays · lifts for the High decks'],
  bunks: ['bunks', 'LINE-YEAR BUNKS', 'somebody is always asleep'],
  swaps: ['swaps', 'SWAP ROOM', 'turns for turns · not for kays'],
  sequencer: ['sequencer', 'SEQUENCER', 'bring it lidded · back within the hour'],
};

const LINES_R = {
  id: 'lines', name: 'the Line Quarters', map: '#8a9397',
  blurb: 'The hands of the vat lines and the racks, and their companies. Loud at ten to six, ten to two and ten to ten.',
  share: { low: 24, middle: 8, high: 0 },
  quarters: ['Coopside', 'Runnerfield', 'Gantryham', 'Valvecote', 'Jacket Ings', 'Shiftmark', 'Three Bells', 'Linesby', 'Nave End', 'Rankworth', 'Riserdale',
    'Sixty-Five', 'Loopmore', 'Mask Nook', 'Whitelight', 'Greenboard', 'Crane Ings', 'Hookdale', 'Pump Hurst', 'Firstshift', 'Late Turn', 'Wellmouth'],
  tags: ['line', 'shift'],
  look: LINES,
  centreNames: ['{block} Boardhall', 'The {avenue} Boardhall', 'The Boardhall on {street}', '{block} Shift Hall'],
  names: { HALL_DISHES: SHIFT_TABLE },
  mix: {
    rooms: [R.bunks, R.bunks, R.clinic, R.laundryWhites, R.choirLine, R.office],
    xl: [['company', 8], ['baths', 4], ['playhall', 1], ['workshops', 1], ['house', 1], ['packhall', 1]],
    l: [['copyroom', 5], ['studio', 1], ['stillroom', 1]],
    trades: ['noodles', 'tea', 'laundry', 'laundry', 'mender', 'boots', 'baker', 'runners', 'labels', 'second', 'noodles'],
    court: [['games', 3], ['bandstand', 2], ['runnerbed', 3]],
    centre: 'boardhall', xlChance: 0.75,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [2, 4] },
  people: {
    tops: ['#e9ece8', '#e9ece8', '#e9ece8', '#e9ece8', '#5b6266', '#8796b8', '#cdbb9a', '#b5313c', '#9ba4a8'],
    linings: ['#b5313c', '#b5313c', '#b5313c', '#5b6266', '#e9ece8'],
    bottoms: ['#e9ece8', '#5b6266', '#3e4447', '#4a4f52', '#2f3438'],
    satchel: 0.1, kerchief: 0.1, apron: 0.03, plainBottom: 0.9, garment: { short: 0.46, long: 0.1, skirt: 0.1, none: 0.34 },
    hairStyles: { short: 0.24, tied: 0.18, long: 0.08, bun: 0.06, cropped: 0.24, bald: 0.06, cap: 0.1, scarf: 0.04 },
  },
  sound: {
    crowd: 1.25, bright: 0.15, reverb: { felt: 'ring', room: 'ring' },
    add: [{ kind: 'sfx', names: ['laugh', 'door'], perSecond: 0.1, near: 6, far: 28 }, { kind: 'steps', surface: 'metal', near: 4, far: 20, level: 0.6 }],
    at: [
      // the shift bell, three strokes, and the loudest ten minutes on the deck
      { hours: [5.83, 6.05], crowd: 1.8, add: [{ kind: 'sfx', names: ['bell'], every: 1.4, near: 10, far: 40, gain: 0.7 }] },
      { hours: [13.83, 14.05], crowd: 1.8, add: [{ kind: 'sfx', names: ['bell'], every: 1.4, near: 10, far: 40, gain: 0.7 }] },
      { hours: [21.83, 22.05], crowd: 1.8, add: [{ kind: 'sfx', names: ['bell'], every: 1.4, near: 10, far: 40, gain: 0.7 }] },
      { hours: [22.2, 23.5], add: [{ kind: 'music', cue: 'reel', level: 0.5, duty: 0.75 }] },
      { hours: [16, 18], add: [{ kind: 'sfx', names: ['pluck'], perSecond: 0.2, near: 10, far: 34 }] },
      { hours: [9, 13], crowd: 0.75, kids: 0.3 },
    ],
  },
};

const HOLDINGS_R = {
  id: 'holdings', name: 'the Holdings', map: '#a9b89c',
  blurb: 'Most of Tansy: every flat a place, held, passed whole to one heir and read out in the hall when it does. Dad did his line year.',
  share: { low: 38, middle: 36, high: 0 },
  quarters: ['Copythorpe', 'Kinmark', 'Heirsdale', 'Cradle Ings', 'Twofold', 'Nameworth', 'Tablemore', 'Chairmark', 'Keystock', 'Schoolby', 'Lettercote',
    'Stairworth', 'Pegloft', 'Satchel Ings', 'Pramdale', 'Washmark', 'Doorkeep', 'Parlour Hurst', 'Slatecote', 'Mendcote', 'Middlemark', 'Homeby'],
  tags: ['holding', 'heirs'],
  look: HOLDINGS,
  mix: {
    rooms: [R.clinic, R.nursery, R.office, R.laundry, R.toys, R.letters, R.swaps, R.swaps, R.sequencer],
    xl: [['school', 9], ['baths', 2], ['playhall', 2], ['theatre', 1], ['house', 2], ['company', 1]],
    l: [['copyroom', 3], ['naming', 2], ['cradle', 2], ['dryhands', 1]],
    trades: ['baker', 'greens', 'larder', 'mender', 'tailor', 'toys', 'second', 'laundry', 'tea', 'runners', 'labels', 'vintages', 'baker'],
    court: [['garden', 3], ['games', 2], ['turndial', 2], ['runnerbed', 3]],
    centre: 'registerhall', xlChance: 0.85,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 5] },
  people: {
    tops: ['#3f6b3a', '#3f6b3a', '#8796b8', '#8796b8', '#cdbb9a', '#f2ead9', '#e9ece8', '#34466e', '#8796b8'],
    linings: ['#f2a08c', '#e7b22b', '#f2ead9', '#3f6b3a'],
    aprons: ['#f2ead9', '#cdbb9a', '#8796b8', '#3f6b3a'], apron: 0.16, satchel: 0.2,
    garment: { short: 0.3, long: 0.32, skirt: 0.22, none: 0.16 },
  },
  sound: {
    crowd: 1.0, kids: 1.5,
    add: [{ kind: 'chalk', level: 0.4 }, { kind: 'sfx', names: ['paper', 'lid-up', 'lid-down'], perSecond: 0.1, near: 6, far: 26 }],
    at: [
      { hours: [8.75, 15], kids: 0.6 },
      { days: ['Tuesday'], hours: [19, 21], add: [{ kind: 'music', cue: 'choir', level: 0.35, duty: 0.6 }] },
      { hours: [18, 18.4], crowd: 0.4, beds: { hall: { crowd: 0.2, crockery: 0.2 } } },
    ],
  },
};

const STACKS_R = {
  id: 'stacks', name: 'the Stacks', map: '#5a6a92',
  blurb: 'The keeping trades: the strain library, the Register, the copy rooms. Carbon blue, cold rooms and quiet before ten.',
  share: { low: 10, middle: 12, high: 6 },
  quarters: ['Strainhouse', 'Vialmore', 'Folio Ings', 'Quireham', 'Codexdale', 'Indexby', 'Register Hurst', 'Carbon Nook', 'Coldkeep', 'Frostmark', 'Phialcote',
    'Rubricton', 'Cardworth', 'Errata', 'Marginby', 'Footnote End', 'Vellumdale', 'Spare Shelf', 'Cold Chain', 'Sampleby', 'Long Shelf', 'Stencilham'],
  tags: ['keeper', 'quiet'],
  look: STACKS,
  centreNames: ['{block} Register Hall', 'The {street} Register Hall', 'The Reading Hall on {avenue}'],
  mix: {
    rooms: [R.sequencer, R.sequencer, R.letters, R.worlds, R.clinic, R.office, R.notes],
    xl: [['reading', 4], ['house', 3], ['school', 2], ['baths', 2]],
    l: [['copyroom', 8], ['stillroom', 1], ['dryhands', 1]],
    trades: ['labels', 'labels', 'books', 'tea', 'vintages', 'mender', 'larder', 'felt', 'labels'],
    court: [['garden', 3], ['tables', 2], ['readingsteps', 3]],
    centre: 'registerhall', xlChance: 0.6,
  },
  plan: { courtHalf: [20, 22], courtBack: [12, 16], decks: [4, 6] },
  people: {
    tops: ['#34466e', '#34466e', '#34466e', '#26304d', '#8796b8', '#f2ead9', '#cdbb9a'],
    linings: ['#e7b22b', '#f2ead9', '#8796b8'], bottoms: ['#26304d', '#34466e', '#3a3a40', '#2a1d1e'],
    satchel: 0.24, patch: 0.15, plainBottom: 0.92, garment: { short: 0.16, long: 0.56, skirt: 0.16, none: 0.12 },
    hairStyles: { short: 0.26, tied: 0.16, long: 0.12, bun: 0.16, cropped: 0.14, bald: 0.08, cap: 0.02, scarf: 0.06 },
  },
  sound: {
    crowd: 0.45, kids: 0.25, tunes: 0.3, bright: -0.15, reverb: 'felt', voice: { talk: 0.35, range: 0.8 },
    add: [{ kind: 'sfx', names: ['paper', 'book', 'scissors'], perSecond: 0.12, near: 5, far: 22 }, { kind: 'machine', machine: 'fan', level: 0.25, lp: 700 }],
    beds: { court: { as: 'quiet', add: [{ kind: 'chalk', level: 0.3 }] } },
    at: [
      { hours: [6.5, 10], crowd: 0.15, kids: 0.05, beds: { arcade: 'quiet' } },
      { days: ['Friday'], hours: [19, 21], beds: { court: { as: 'court', crowd: 0.6, tunes: 0 } } },
      { hours: [19.5, 22], add: [{ kind: 'music', cue: 'busker', level: 0.3, duty: 0.5 }] },
    ],
  },
};

const HOUSES_R = {
  id: 'houses', name: 'the Houses', map: '#8c4a4f',
  blurb: 'Five or six houses a block, their halls and their guest rooms. The drum\'s guests sleep here. They never entered the draw.',
  share: { low: 12, middle: 12, high: 10 },
  quarters: ['Clock Nook', 'Fellowmark', 'Houseworth', 'Refound', 'Hall Ings', 'Keptseat', 'Benchworth', 'Lifehold', 'Supperton', 'Cookby', 'Guestham', 'Lodgecote',
    'Roomsby', 'Sevenfold', 'Gallerydale', 'Badgeham', 'Cordmark', 'Ordinal End', 'Fortyplaces', 'Kindred Hurst', 'Openhand', 'Spareroom'],
  tags: ['house', 'guests'],
  look: HOUSES,
  centreNames: ['{block} House', '{block} House', 'Old {block} House', 'The {street} House', 'Cord House', 'Quill House', 'Lamp House', 'Ribbon House',
    'Gauge House', 'Nib House', 'Platen House', 'Twine House', 'Stencil House', 'Lantern House', 'Bellrope House', 'Kept House'],
  names: { HALL_DISHES: SUPPERS },
  mix: {
    rooms: [R.letters, R.clinic, R.laundryHouse, R.laundryHouse, R.laundryHouse, R.choir, R.tea, R.swaps, R.sequencer],
    xl: [['house', 10], ['baths', 1], ['theatre', 1], ['market', 1]],
    l: [['stillroom', 2], ['copyroom', 2], ['lamprow', 2]],
    trades: ['tea', 'noodles', 'larder', 'herbs', 'crocks', 'mender', 'second', 'labels', 'books', 'tea'],
    court: [['tables', 3], ['bandstand', 2], ['readingsteps', 3]],
    centre: 'househall', xlChance: 0.92,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [16, 20], decks: [2, 4] },
  people: {
    tops: ['#cdbb9a', '#f2ead9', '#8796b8', '#8c4a4f', '#34466e', '#e1d2b6', '#cdbb9a'],
    linings: ['#8c4a4f', '#8c4a4f', '#e7b22b', '#e7b22b', '#f2ead9'],
    aprons: ['#cdbb9a', '#f2ead9', '#8c4a4f'], apron: 0.12, kerchief: 0.24, shawl: 0.2, shawlElder: 0.45, height: 1.69,
    garment: { short: 0.22, long: 0.4, skirt: 0.24, none: 0.14 },
  },
  sound: {
    crowd: 1.0, kids: 0.4, crockery: 1.3, reverb: { ring: 'felt', room: 'felt' },
    add: [{ kind: 'sfx', names: ['laugh', 'cup', 'door'], perSecond: 0.1, near: 6, far: 26 }],
    beds: { hall: { as: 'hall', crockery: 1.6 } },
    at: [{ hours: [18.25, 21], beds: { hall: { as: 'feast' } }, add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'laugh'], perSecond: 0.2, near: 6, far: 24 }] }],
  },
};

const STAYERS_R = {
  id: 'stayers', name: 'the Stayers', map: '#c4b496',
  blurb: 'The Dry Hands: people who never served, grown old on the Middle decks with three generations to a place. Armchairs at the doors, a petition on the table.',
  share: { low: 0, middle: 30, high: 14 },
  // "Lamp hour, stayers' blocks: dimmed at 21:30, not 22:00. The elders voted." (§10 notices)
  lamps: [{ from: 21.5, to: 6.5, level: 0.22 }],
  quarters: ['Drywell', 'Stayfast', 'Waitmore', 'Agesby', 'Elderdale', 'Greycote', 'Downstair', 'Middlehurst', 'Sitworth', 'Notyet', 'Undertier', 'Shelvedale',
    'Petition End', 'Dryhands Ings', 'Teacherton', 'Clerksby', 'Ribbon Hurst', 'Comfort Nook', 'Below Stairs', 'Twiceasked', 'Armchair Ings', 'Byage'],
  tags: ['dryhands', 'petition'],
  look: STAYERS,
  centreNames: ['{block} Register Hall', 'The {avenue} Register Hall', 'The Register Hall on {street}'],
  mix: {
    rooms: [R.clinic, R.clinic, R.tea, R.choirOld, R.letters, R.office, R.swaps],
    xl: [['baths', 2], ['reading', 2], ['theatre', 1], ['dancehall', 3], ['house', 1]],
    l: [['dryhands', 7], ['stillroom', 1], ['lamprow', 1]],
    trades: ['tea', 'larder', 'books', 'tailor', 'mender', 'chairs', 'vintages', 'herbs', 'greens', 'chairs'],
    court: [['garden', 3], ['tables', 3], ['fountain', 2], ['turndial', 1]],
    centre: 'registerhall', xlChance: 0.6,
  },
  plan: { courtHalf: [22, 24, 26], courtBack: [14, 20], decks: [3, 5] },
  people: {
    tops: ['#e1d2b6', '#e1d2b6', '#26392b', '#3f6b3a', '#cdbb9a', '#8796b8', '#f2ead9'],
    linings: ['#e7b22b', '#e7b22b', '#26392b', '#e1d2b6'], hats: ['#26392b', '#e1d2b6', '#cdbb9a'],
    hat: 0.14, shawl: 0.3, shawlElder: 0.6, sash: 0.5, height: 1.68, garment: { short: 0.18, long: 0.42, skirt: 0.28, none: 0.12 },
  },
  sound: {
    crowd: 1.05, kids: 0.9, steps: 0.8,
    add: [{ kind: 'sfx', names: ['cup', 'paper', 'laugh'], perSecond: 0.1, near: 6, far: 26 }],
    at: [
      { hours: [14, 17], add: [{ kind: 'sfx', names: ['paper', 'chalk'], perSecond: 0.15, near: 5, far: 20 }] },
      { days: ['Friday'], hours: [15, 19], add: [{ kind: 'music', cue: 'court-evening', level: 0.4, duty: 0.8 }] },
      { hours: [21.5, 23], crowd: 0.35, kids: 0.1 },
    ],
  },
};

const FAIRCOPY_R = {
  id: 'faircopy', name: 'the Fair Copy', map: '#e8a59a',
  blurb: 'The High decks, gone up by service: old line hands who read the drum\'s second copies aloud in pairs. A caller reads, a hand writes.',
  share: { low: 0, middle: 0, high: 70 },
  quarters: ['Cuffmark', 'Upline', 'Barsdale', 'Callers\' Rise', 'Oldshift', 'Last Turn', 'Collate End', 'Fairhand', 'Penrest', 'Gantry Top', 'Highrank',
    'Valvesby', 'Fortieth Year', 'Margin Hurst', 'Proofby', 'Nibworth', 'Upfield', 'Handover', 'Halfweight', 'Cardigan Nook', 'Longrank', 'Twicewrit'],
  tags: ['caller', 'old'],
  look: FAIRCOPY,
  centreNames: ['{block} Fair Hall', 'The {avenue} Fair Hall', 'The Fair Hall on {street}'],
  names: { HALL_DISHES: FAIR_TABLE },
  mix: {
    rooms: [R.clinicHigh, R.clinicHigh, R.tea, R.notes, R.choirOld, R.letters],
    xl: [['baths', 3], ['dancehall', 2], ['reading', 2], ['company', 2]],
    l: [['lamprow', 3], ['stillroom', 2], ['copyroom', 2]],
    trades: ['tea', 'herbs', 'mender', 'tailor', 'books', 'labels', 'nibs', 'chairs', 'nibs'],
    court: [['garden', 3], ['fountain', 2], ['readingsteps', 3]],
    centre: 'fairhall', xlChance: 0.55,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [16, 20], decks: [2, 4] },
  people: {
    tops: ['#efe6d2', '#efe6d2', '#efe6d2', '#e1d2b6', '#a8505a', '#d58a84', '#8796b8', '#cdbb9a'],
    linings: ['#d58a84', '#b5313c', '#5a6a92', '#efe6d2'], bottoms: ['#5a6a92', '#4a4a50', '#8a7a68', '#3a3a40'],
    shawl: 0.3, shawlElder: 0.55, satchel: 0.08, hat: 0.12, height: 1.67,
    garment: { short: 0.36, long: 0.36, skirt: 0.16, none: 0.12 },
    hairStyles: { short: 0.28, tied: 0.08, long: 0.04, bun: 0.18, cropped: 0.16, bald: 0.14, cap: 0.08, scarf: 0.04 },
  },
  sound: {
    crowd: 0.7, kids: 0.2, steps: 0.6, voice: { talk: 0.8, pitch: 0.96, range: 0.85 },
    add: [{ kind: 'sfx', names: ['paper', 'book'], perSecond: 0.1, near: 5, far: 22 }],
    beds: { hall: { as: 'hall', crowd: 0.8, crockery: 0.5, add: [{ kind: 'talk', n: 40, level: 0.4, lp: 1800 }, { kind: 'sfx', names: ['paper'], perSecond: 0.4, near: 4, far: 18 }] } },
    at: [{ hours: [7, 9], add: [{ kind: 'music', cue: 'busker', level: 0.25, duty: 0.4 }] }],
  },
};

const PACKING_R = {
  id: 'packing', name: 'the Packing Rows', map: '#b8956a',
  blurb: 'Crates, punnets, nets and seals for the Gate, and the first glide at 05:12. Young, two jobs, half of them with cousins in Sorrel.',
  share: { low: 16, middle: 2, high: 0 },
  quarters: ['Cratemark', 'Punnet Ings', 'Sealdale', 'Ladingby', 'Manifest End', 'Tagworth', 'Staveham', 'Hoopcote', 'Gatehurst', 'Outbound', 'Tarecote', 'Netmore',
    'Glide End', 'Firstglide', 'Spotcheck', 'Fiftieth', 'Waxlid', 'Sealed Ings', 'Boxmark', 'Weighdale', 'Lockside', 'Crate Nook'],
  tags: ['packer', 'gate'],
  look: PACKING,
  centreNames: ['{block} Boardhall', 'The Gate Boardhall on {street}', 'The {avenue} Boardhall'],
  names: { HALL_DISHES: GATE_TABLE },
  mix: {
    rooms: [R.clinic, R.bunks, R.laundry, R.laundry, R.worlds, R.letters],
    xl: [['packhall', 7], ['inn', 2], ['market', 2], ['baths', 2]],
    l: [['copyroom', 4], ['cradle', 1], ['square', 1]],
    trades: ['noodles', 'noodles', 'noodles', 'tea', 'laundry', 'mender', 'second', 'crocks', 'labels', 'baker', 'runners'],
    court: [['market', 3], ['games', 2], ['tables', 2], ['runnerbed', 1]],
    centre: 'boardhall', xlChance: 0.8,
  },
  plan: { courtHalf: [20, 24, 26], courtBack: [12, 16], decks: [2, 3] },
  people: {
    tops: ['#b8956a', '#e9ece8', '#5b6266', '#b5313c', '#cdbb9a', '#8796b8', '#9ba4a8', '#34466e'],
    linings: ['#b5313c', '#b5313c', '#e9ece8', '#b8956a'], aprons: ['#b8956a', '#a8875e', '#c8a87e'], apron: 0.42,
    kerchief: 0.26, patch: 0.5, dyed: 0.16, hairDyed: ['#b5313c', '#f2a08c', '#8796b8'],
    garment: { short: 0.42, long: 0.12, skirt: 0.12, none: 0.34 },
  },
  sound: {
    crowd: 1.3, bright: 0.2, reverb: { felt: 'ring', room: 'ring' },
    add: [{ kind: 'machine', machine: 'press', level: 0.3 }, { kind: 'sfx', names: ['shutter', 'scissors', 'clunk'], perSecond: 0.15, near: 6, far: 30 }],
    at: [{ hours: [4.5, 5.4], crowd: 1.6, add: [{ kind: 'sfx', names: ['cab-go', 'clunk'], perSecond: 0.12, near: 10, far: 40 }] }],
  },
};

export const REGIONS = [LINES_R, HOLDINGS_R, STACKS_R, HOUSES_R, STAYERS_R, FAIRCOPY_R, PACKING_R];
