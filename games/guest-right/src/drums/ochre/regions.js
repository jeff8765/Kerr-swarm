// Ochre's six kinds of quarter (content/drums/ochre.md §3). Shares are of each band's quarters and add to 100 a band.
// Each says who lives there, what it thinks of the crews and the colours, how it looks, sounds and dresses, and what its
// blocks keep. Lot kinds nobody has built yet (KEYS.md) fall back to plain ones in the region's colours.
import { GROUNDS, HEAT, UNDERCOAT, FOSTER, PAINTED, LIMEWASH } from './looks.js';
import { WORKS_TABLE, CREW_TABLE, FOSTER_TABLE, MURAL_TABLE, PLAIN_TABLE } from './content_city.js';

// rooms a block keeps: [use, sign, sub] (built by 'room.<use>'; fosterroom, limeroom and satchelroom are Ochre's own)
export const R = {
  clinic: ['clinic', 'CLINIC', 'walk in · sign the book'],
  clinicEyes: ['clinic', 'CLINIC', 'eyes and chests · walk in'],
  clinicDose: ['clinic', 'CLINIC', 'shift books read · badges back'],
  laundry: ['laundry', 'LAUNDRY', 'the night price from one'],
  laundryAprons: ['laundry', 'LAUNDRY', 'aprons · nothing dyed by accident'],
  laundryFoster: ['laundry', 'LAUNDRY', 'small clothes · names sewn in'],
  office: ['office', 'BLOCK OFFICE', 'the block court · the block\'s book'],
  officeSacks: ['office', 'BLOCK OFFICE', 'the block court · sacks signed for'],
  nursery: ['nursery', 'THE WARM FLOOR', 'day nursery · hands washed at the door'],
  choir: ['choir', 'CHOIR ROOM', 'Wednesdays · a week behind Madder'],
  choirBay: ['choir', 'CHOIR ROOM', 'Mondays · we sing in the wash bay'],
  choirFoster: ['choir', 'CHOIR ROOM', 'fosterlings, Fridays · bring patience'],
  letters: ['letters', 'LETTER ROOM', 'letters home at 08:00 and 16:00'],
  notes: ['notes', 'NOTE ROOM', 'quiet · pencils lent'],
  toys: ['toys', 'TOY LIBRARY', '8,200 out · 8,199 back'],
  tea: ['tea', 'TEA DANCE', 'Saturdays · ask before you lift'],
  foster: ['fosterroom', 'FOSTER ROOM', 'homework · letters home · an aunt on duty'],
  lime: ['limeroom', 'LIME ROOM', 'putty pits · buckets for the first Tuesday'],
  satchel: ['satchelroom', 'SATCHEL ROOM', 'lockers · the glide board · urn lit at 05:40'],
};

const GROUNDS_R = {
  id: 'grounds', name: 'the Grounds', map: '#9e968a',
  blurb: 'The colour trades: washers, grinders, carriers and sweepers over the Keel\'s works. Grey walls, coloured cuffs. Colour is stock.',
  share: { low: 26, middle: 10, high: 0 },
  quarters: ['Grindstone', 'Mullbank', 'Slabsend', 'Pestle Row', 'Mortar End', 'Firstwash', 'Lastwash', 'Fines', 'Siftings', 'Edgerun', 'Conehill',
    'Pourgate', 'Tailings', 'Gritmoor', 'Rustmere', 'Washford', 'Jarside', 'Drying Lofts', 'Sackhurst', 'Slurrybrook', 'Roasting Row', 'Levels'],
  tags: ['works', 'colour'],
  look: GROUNDS,
  names: { HALL_DISHES: WORKS_TABLE },
  centreNames: ['{block} Mill Room', 'The {avenue} Mill Room', 'The Works Mill Room on {street}'],
  mix: {
    rooms: [R.clinicEyes, R.laundryAprons, R.laundryAprons, R.officeSacks, R.nursery, R.choirBay],
    xl: [['wetshop', 8], ['baths', 4], ['school', 2], ['workshops', 2]],
    l: [['dryingloft', 7], ['stillroom', 1]],
    trades: ['noodles', 'noodles', 'tea', 'laundry', 'laundry', 'mender', 'baker', 'second', 'jars', 'matcher'],
    court: [['settlingpan', 4], ['market', 2], ['games', 2]],
    centre: 'millroom', xlChance: 0.82,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [2, 4] },
  people: {
    tops: ['#9e968a', '#9e968a', '#cdbfa0', '#cdbfa0', '#3a2b20', '#d9d1bf', '#857d70', '#6e675c'],
    linings: ['#d4a034', '#a24a2a', '#4a7a4e', '#c27a2e', '#d6c04c'],
    bottoms: ['#5a544a', '#3a2b20', '#6e675c', '#857d70', '#4a4238'],
    aprons: ['#cdbfa0', '#b8a064', '#a07058', '#7d8a6c', '#c8a050', '#9e968a'], apron: 0.46,
    kerchief: 0.2, satchel: 0.06, patch: 0.45, plainBottom: 0.92,
    garment: { short: 0.46, long: 0.1, skirt: 0.1, none: 0.34 },
    hairStyles: { short: 0.24, tied: 0.2, long: 0.06, bun: 0.08, cropped: 0.2, bald: 0.06, cap: 0.08, scarf: 0.08 },
  },
  sound: {
    crowd: 1.1, bright: 0.1, reverb: { felt: 'ring' },
    add: [{ kind: 'machine', machine: 'grind', level: 0.35, lp: 1400 }, { kind: 'sfx', names: ['shutter', 'pour', 'splash'], perSecond: 0.16, near: 6, far: 28 }],
    beds: { shop: { crowd: 1.3, add: [{ kind: 'sfx', names: ['pour', 'splash', 'brush'], perSecond: 0.3, near: 4, far: 18 }] } },
    at: [
      { hours: [5.8, 6.3], crowd: 1.7, add: [{ kind: 'sfx', names: ['door', 'clunk'], perSecond: 0.3, near: 6, far: 30 }] },
      { hours: [13.8, 14.3], crowd: 1.7, add: [{ kind: 'sfx', names: ['door', 'clunk'], perSecond: 0.3, near: 6, far: 30 }] },
      { hours: [20, 5.5], crowd: 0.35, kids: 0.1 },
    ],
  },
};

const HEAT_R = {
  id: 'heat', name: 'the Heat Yards', map: '#555a60',
  blurb: 'The heat trades: pump shops, panel menders, valve keepers, and the crews\' halls. Panel black and copper; quiet, because somebody is always asleep.',
  share: { low: 12, middle: 6, high: 4 },
  quarters: ['Panel Yard', 'Pumpshaw', 'Headerside', 'Trunkgate', 'Loopholm', 'Sledmoor', 'Coldside', 'Hotside', 'Return Leg', 'Manifold', 'Bleedgate',
    'Flange End', 'Gasket Lea', 'Dosebank', 'Badge Hill', 'Quarter To', 'Backhithe', 'Axle End', 'Spokeside', 'Frostline', 'Blackpanel', 'Weldhope'],
  tags: ['crews', 'pumps'],
  look: HEAT,
  // the night hands come and go at 21:40 and 05:40: the Heat Yards keep a little more light through the night than the drum
  lamps: [{ from: 22.25, to: 5.5, level: 0.4 }],
  names: { HALL_DISHES: CREW_TABLE },
  centreNames: ['{block} Mill Room', 'The {street} Mill Room', 'The Yard Mill Room on {avenue}'],
  mix: {
    rooms: [R.clinicDose, R.laundry, R.office, R.choir, R.letters],
    xl: [['pumpshop', 8], ['wetshop', 1], ['baths', 2], ['workshops', 2], ['playhall', 1]],
    l: [['betroom', 6], ['stillroom', 1]],
    trades: ['tea', 'tea', 'noodles', 'mender', 'baker', 'laundry', 'second', 'jars'],
    court: [['games', 3], ['tables', 3], ['settlingpan', 1]],
    centre: 'millroom', xlChance: 0.78,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [2, 4] },
  people: {
    tops: ['#1c1d20', '#1c1d20', '#1c1d20', '#2a2b2f', '#555a60', '#cdbfa0', '#3a2b20', '#6a6f74'],
    linings: ['#6c4a6a', '#6c4a6a', '#a06a45', '#555a60'],
    bottoms: ['#1c1d20', '#1c1d20', '#2a2b2f', '#3e4246', '#3a2b20'],
    aprons: ['#3a2b20', '#555a60'], apron: 0.06, satchel: 0.05, kerchief: 0.16, sash: 0.18, plainBottom: 0.95, height: 1.72,
    // the night and back shifts' households: asleep about 07:00 to 14:00 (the quiet corridor), about at night, as the lamps' night level
    // and the court's quiet hours say
    shift: -8.5, shiftShare: 0.4,
    garment: { short: 0.5, long: 0.1, skirt: 0.06, none: 0.34 },
    hairStyles: { short: 0.28, tied: 0.14, long: 0.04, bun: 0.06, cropped: 0.3, bald: 0.1, cap: 0.06, scarf: 0.02 },
  },
  sound: {
    crowd: 0.6, kids: 0.4, bright: -0.1, reverb: { felt: 'ring', room: 'ring' }, voice: { talk: 0.6, range: 0.85 },
    add: [{ kind: 'sfx', names: ['drum-tap'], perSecond: 0.08, near: 8, far: 34, gain: 0.7 }, { kind: 'machine', machine: 'pump', level: 0.25, lp: 600 }, { kind: 'steps', surface: 'metal', near: 4, far: 20, level: 0.5 }],
    at: [
      // at a quarter to the shift nothing but doors
      { hours: [5.7, 5.9], crowd: 0.15, add: [{ kind: 'sfx', names: ['door', 'door-slide'], perSecond: 0.4, near: 5, far: 26 }] },
      { hours: [13.7, 13.9], crowd: 0.15, add: [{ kind: 'sfx', names: ['door', 'door-slide'], perSecond: 0.4, near: 5, far: 26 }] },
      { hours: [21.7, 21.9], crowd: 0.15, add: [{ kind: 'sfx', names: ['door', 'door-slide'], perSecond: 0.4, near: 5, far: 26 }] },
      { hours: [7, 14], crowd: 0.4, beds: { arcade: 'quiet' } },
      { hours: [6.3, 7.3], beds: { hall: { as: 'feast' } } },
    ],
  },
};

const UNDERCOAT_R = {
  id: 'undercoat', name: 'the Undercoat', map: '#38448e',
  blurb: 'Plainly ordinary: households with a place, half of them on the glide to Madder each morning. Bone walls, ultramarine doors. They have done neither.',
  share: { low: 32, middle: 30, high: 30 },
  quarters: ['Firstcoat', 'Sizing', 'Gesso End', 'Groundwork', 'Madderside', 'Eight Minutes', 'Homeward', 'Middlecoat', 'School Hill', 'Washday Lea', 'Under Ridge',
    'Plainholm', 'Laundry Bank', 'Prambrook', 'Shoeshaw', 'Coatstead', 'Satchelford', 'Hookside', 'Pegmoor', 'Evenhope', 'Second Glide', 'Kettlemoss'],
  tags: ['glide', 'ordinary'],
  look: UNDERCOAT,
  mix: {
    rooms: [R.clinic, R.nursery, R.office, R.laundry, R.letters, R.satchel, R.satchel, R.choir, R.foster],
    xl: [['school', 5], ['baths', 2], ['playhall', 2], ['theatre', 1], ['kitchenschool', 1]],
    l: [['naming', 2], ['cradle', 2], ['betroom', 1]],
    trades: ['baker', 'greens', 'larder', 'mender', 'tailor', 'laundry', 'tea', 'toys', 'second', 'books', 'jars', 'matcher', 'baker'],
    court: [['garden', 3], ['games', 2], ['fountain', 2], ['tables', 2]],
    centre: 'millroom', xlChance: 0.7,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 5] },
  people: {
    tops: ['#3a78b0', '#3a78b0', '#38448e', '#38448e', '#cdbfa0', '#d9d1bf', '#3a2b20', '#a9b8d6'],
    linings: ['#d4a034', '#3a78b0', '#eeebe2', '#b8362c'],
    bags: ['#3a2b20', '#38448e', '#5a4a3a', '#3a78b0'], satchel: 0.4,
    garment: { short: 0.36, long: 0.3, skirt: 0.2, none: 0.14 },
  },
  sound: {
    crowd: 1.0, kids: 1.0,
    add: [{ kind: 'sfx', names: ['door', 'cup', 'lid-up'], perSecond: 0.08, near: 6, far: 26 }],
    at: [
      { hours: [7.5, 17], crowd: 0.5, kids: 1.3 },
      { hours: [17, 18.25], crowd: 1.6, add: [{ kind: 'sfx', names: ['door', 'laugh'], perSecond: 0.2, near: 6, far: 26 }] },
      { days: ['Wednesday'], hours: [19, 21], add: [{ kind: 'music', cue: 'choir', level: 0.3, duty: 0.6 }] },
    ],
  },
};

const FOSTER_R = {
  id: 'foster', name: 'the Fosterage', map: '#5f7a52',
  blurb: 'Big flats round the schools, where foster aunts raise other people\'s children from seven to fourteen, and most of Ochre\'s guests sleep.',
  share: { low: 16, middle: 14, high: 0 },
  quarters: ['Second Kitchen', 'Auntsford', 'Fosterhope', 'Seven Steps', 'Fourteen', 'Pegside', 'Two Doors', 'Shortbed', 'Bunkholm', 'Letterbank', 'Leavings',
    'Firstnight', 'Cot Lea', 'Mintbrook', 'Smallshoe', 'Keepsake', 'Kinheath', 'Bedtime', 'Jarshelf', 'Sevenyear', 'Guesthope', 'Homeslate'],
  tags: ['aunts', 'children'],
  look: FOSTER,
  // bright till half past seven, then down by a third for bedtimes
  lamps: [{ from: 19.5, to: 22, level: 0.67 }],
  names: { HALL_DISHES: FOSTER_TABLE },
  centreNames: ['{block} Mill Room', 'The {avenue} Mill Room', 'The Mill Room on {street}'],
  mix: {
    rooms: [R.foster, R.foster, R.foster, R.nursery, R.clinic, R.toys, R.letters, R.laundryFoster, R.laundryFoster, R.choirFoster],
    xl: [['kitchenschool', 6], ['school', 5], ['playhall', 2], ['baths', 1]],
    l: [['cradle', 3], ['naming', 2], ['dryingloft', 2]],
    trades: ['tea', 'baker', 'toys', 'mender', 'noodles', 'second', 'books', 'jars', 'baker', 'toys'],
    court: [['games', 3], ['leavingboard', 3], ['garden', 2], ['tables', 2]],
    centre: 'millroom', xlChance: 0.85,
  },
  plan: { courtHalf: [22, 24, 26], courtBack: [14, 18], decks: [3, 5] },
  people: {
    tops: ['#cdbfa0', '#cdbfa0', '#d9d1bf', '#5f7a52', '#5f7a52', '#e6d48a', '#7d9470', '#3a2b20'],
    linings: ['#b8362c', '#e6d48a', '#5f7a52', '#d4a034'],
    aprons: ['#d9d1bf', '#cdbfa0', '#5f7a52'], apron: 0.2, shawl: 0.22, shawlElder: 0.5, satchel: 0.12, height: 1.68,
    shift: 1, shiftShare: 0.7,   // foster houses keep children's hours: in by ten, the court dimmed from half past seven
    hats: ['#b8362c', '#5f7a52', '#e6d48a'], hat: 0.06,
    garment: { short: 0.24, long: 0.34, skirt: 0.28, none: 0.14 },
  },
  sound: {
    crowd: 1.0, kids: 1.8, crockery: 1.2,
    add: [{ kind: 'sfx', names: ['ball-bounce', 'laugh'], perSecond: 0.14, near: 6, far: 28 }, { kind: 'sfx', names: ['bell'], every: 90, near: 14, far: 40, gain: 0.45, hours: [8, 16] }],
    at: [
      { days: ['Friday'], hours: [17, 19], add: [{ kind: 'music', cue: 'choir', level: 0.4, duty: 0.7 }] },
      { hours: [17, 19], add: [{ kind: 'music', cue: 'choir', level: 0.2, duty: 0.4 }] },
      { hours: [20, 5.5], kids: 0.1, crowd: 0.5 },
    ],
  },
};

const PAINTED_R = {
  id: 'painted', name: 'the Painted Courts', map: '#c27a2e',
  blurb: 'The drum\'s evenings out: murals a strip a year, sign-writers, dyers, theatres and bandstands. Colour is for using, and they use all of it.',
  share: { low: 8, middle: 24, high: 26 },
  quarters: ['Brushfall', 'Wetwall', 'Scumble', 'Glazebrook', 'Twelvehues', 'Easel Ridge', 'Signwrights', 'Fat Over Lean', 'Wet in Wet', 'Sgraffito', 'Pounce',
    'Cartoon Yard', 'Squaring', 'Lay-in', 'Mahlstick', 'Varnish End', 'Seen It', 'Strip Hill', 'Ragbank', 'Fresco', 'Linseed', 'Brightwork'],
  tags: ['murals', 'evenings'],
  look: PAINTED,
  names: { HALL_DISHES: MURAL_TABLE },
  centreNames: ['{block} Mill Room', 'The Painted Mill Room on {avenue}', 'The {street} Mill Room'],
  mix: {
    rooms: [R.tea, R.choir, R.letters, R.clinic, R.office],
    xl: [['theatre', 4], ['market', 2], ['dancehall', 3], ['baths', 2]],
    l: [['studio', 3], ['lamprow', 3], ['betroom', 2]],
    trades: ['tea', 'tea', 'dyer', 'tailor', 'jars', 'jars', 'matcher', 'matcher', 'lamps', 'books', 'crocks', 'noodles', 'second', 'cutter'],
    court: [['bandstand', 4], ['tables', 3], ['market', 2]],
    centre: 'millroom', xlChance: 0.75,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [16, 20], decks: [3, 6] },
  people: {
    tops: ['#b8362c', '#3a78b0', '#d6c04c', '#2f8a84', '#9a2642', '#c27a2e', '#6c3a6c', '#7c873c', '#38448e', '#d4a034', '#cdbfa0', '#d9d1bf'],
    linings: ['#b8362c', '#d4a034', '#2f8a84', '#6c3a6c', '#38448e'],
    bottoms: ['#3a2b20', '#38448e', '#4a4238', '#6c3a6c', '#2f5a5a', '#9a2642'],
    shoes: ['#b8362c', '#3a2b20', '#38448e', '#d4a034', '#2a1e16', '#4a7a4e'],
    hairDyed: ['#b8362c', '#d4a034', '#3a78b0', '#6c3a6c', '#2f8a84'], dyed: 0.28,
    patch: 0.2, sash: 0.55, kerchief: 0.22, hat: 0.1, plainBottom: 0.6,
    garment: { short: 0.3, long: 0.3, skirt: 0.26, none: 0.14 },
  },
  sound: {
    crowd: 1.3, bright: 0.2, tunes: 1.4,
    add: [{ kind: 'sfx', names: ['laugh', 'brush', 'cup'], perSecond: 0.14, near: 6, far: 28 }],
    beds: { court: { crowd: 1.4 } },
    at: [
      { hours: [18, 22], add: [{ kind: 'music', cue: 'court-evening', level: 0.7, duty: 0.8 }, { kind: 'sfx', names: ['applause', 'laugh'], perSecond: 0.06, near: 10, far: 34 }] },
      { hours: [22.25, 5.5], crowd: 0.2, tunes: 0.2 },
    ],
  },
};

const LIMEWASH_R = {
  id: 'limewash', name: 'the Limewash', map: '#eeebe2',
  blurb: 'White by vote: plasterers, letter-cutters, reading rooms and petitioners. Nothing painted that can be seen from the street. Inside a door is your own.',
  share: { low: 6, middle: 16, high: 40 },
  quarters: ['Whiteholm', 'Limestead', 'Slakemoor', 'Puttybank', 'Render Ridge', 'Serif Row', 'Chisel End', 'Plumbline', 'Trowelshaw', 'Coldwhite', 'Bare Wall',
    'First Tuesday', 'Plainhope', 'Greyleaf', 'Stonesett', 'Mouldings', 'Undyed', 'Lime Lea', 'Float End', 'Arris', 'Cornice', 'Ashlar'],
  tags: ['white', 'petition'],
  look: LIMEWASH,
  names: { HALL_DISHES: PLAIN_TABLE },
  centreNames: ['{block} Mill Room', 'The {street} Mill Room', 'The Plain Mill Room on {avenue}'],
  mix: {
    rooms: [R.lime, R.lime, R.clinic, R.letters, R.office, R.notes],
    xl: [['reading', 4], ['baths', 2], ['workshops', 2], ['dancehall', 1]],
    l: [['stillroom', 2], ['garden', 2]],
    trades: ['cutter', 'cutter', 'tea', 'mender', 'baker', 'larder', 'herbs', 'books', 'chairs', 'felt'],
    court: [['namestones', 4], ['fountain', 2], ['garden', 2]],
    centre: 'millroom', xlChance: 0.6,
  },
  plan: { courtHalf: [22, 24, 26], courtBack: [14, 20], decks: [2, 4] },
  people: {
    tops: ['#cdbfa0', '#cdbfa0', '#d9d1bf', '#d9d1bf', '#e8e2d2', '#bfb39a', '#555a60'],
    linings: ['#cdbfa0', '#d9d1bf', '#b8362c', '#555a60'],
    bottoms: ['#555a60', '#6a6f74', '#8a7e6a', '#4a4e54'],
    shoes: ['#3e4246', '#555a60', '#5a4e40', '#2a2b2f'],
    aprons: ['#eeebe2', '#e8e5dc'], apron: 0.28, kerchief: 0.3, satchel: 0.1, patch: 0.15, sash: 0.1, dyed: 0, height: 1.69,
    garment: { short: 0.3, long: 0.36, skirt: 0.2, none: 0.14 },
    hairStyles: { short: 0.28, tied: 0.14, long: 0.08, bun: 0.18, cropped: 0.18, bald: 0.08, cap: 0.02, scarf: 0.04 },
  },
  sound: {
    crowd: 0.35, kids: 0.3, tunes: 0.2, bright: -0.1, reverb: 'room', voice: { talk: 0.7, range: 0.8 },
    add: [{ kind: 'sfx', names: ['drum-tap', 'chalk'], perSecond: 0.06, near: 6, far: 26, gain: 0.6 }],
    beds: { court: { as: 'quiet' } },
    at: [
      // the first Tuesday: brushes on the walls from six till noon
      { days: ['Tuesday'], hours: [6, 12], crowd: 0.8, add: [{ kind: 'sfx', names: ['brush', 'splash', 'laugh'], perSecond: 0.35, near: 4, far: 22 }] },
      // one flute at lamp-fade, the same tune each night by vote
      { hours: [21.75, 22.3], add: [{ kind: 'music', cue: 'busker', level: 0.45, duty: 1 }] },
    ],
  },
};

export const REGIONS = [GROUNDS_R, HEAT_R, UNDERCOAT_R, FOSTER_R, PAINTED_R, LIMEWASH_R];
