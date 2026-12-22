// Gloaming's six regions (content/drums/gloaming.md section 3), ids exactly as the design gives them. Shares are each
// band's quarters; quarters, mixes, plans, lamp hours and sound come from each region's part of section 3, section 2's
// light and sound, and section 5's lot kinds (KEYS.md lists every key a later builder registers).
// Region tags never use 'morning', 'midday', 'evening' or 'night': the chatter reads those as the hour.
import { SUPPERS, MORNINGS, FAIRYARDS, STUDIOS, RAILSIDE, BALLROOMS, PEOPLE_BY_REGION } from './looks.js';
import { REGION_NOTICES } from './content_city.js';

const RETURN = ['returndesk', 'RETURN DESK', 'the evening draw · the Return · follow or plain'];
const LAMPS = ['lamplibrary', 'LAMP LIBRARY', 'hand lamps lent free · back by midnight'];
const NURSERY = ['dusknursery', 'DUSK NURSERY', '16:00 to 23:30 · label the child'];

// 3.1 the Suppers: plainly ordinary. The dusk is on at supper, bath and bed.
export const suppers = {
  id: 'suppers', name: 'the Suppers', blurb: 'families and the people who keep their days going: three sittings, bath at seven, washing on the rails',
  share: { low: 44, middle: 28, high: 4 }, map: '#c9a2a8',
  quarters: ['Settlemere', 'Bathwater', 'Pinafore', 'Towelmere', 'Washdown', 'Slipperlea', 'Lullingdene', 'Nightlight', 'Cot End', 'Second Sitting', 'Laid Table',
    'Warm Plate', 'Kettlemead', 'Homework', 'Teacup Rise', 'Hall Bell', 'Dryrack', 'Clean Sheets', 'Six Sharp', 'Fernlow', 'Brookless', 'Thornbank'],
  tags: ['families', 'supper', 'washing'],
  look: SUPPERS, people: PEOPLE_BY_REGION.suppers,
  names: { NOTICES: REGION_NOTICES.suppers, centreNames: ['The {block} Supper Hall', "{first}'s Supper Hall", 'Three Sittings, {block}', 'The {avenue} Supper Hall'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'walk in · the kettle is on'], ['nursery', 'THE WARM FLOOR', 'day nursery · label the child'], ['laundry', 'LAUNDRY', 'cheapest from one · machine 4 eats socks'],
      ['office', 'BLOCK OFFICE', 'the court clerk · the minutes'], RETURN, ['choir', 'CHOIR ROOM', 'Mondays at 19:00 · truly all welcome']],
    xl: [['school', 5], ['baths', 2], ['playhall', 2], ['theatre', 1], ['firstlight', 1]],
    l: [['cradle', 3], ['square', 3], ['naming', 2], ['sugarroom', 0.5]],
    trades: ['baker', 'greens', 'toaster', 'toaster', 'mender', 'laundry', 'laundry', 'toys', 'tailor', 'second', 'tea', 'blinds'],
    court: [['roundabout', 3], ['garden', 2], ['tables', 2], ['fountain', 1], ['dancefloor', 0.3]],
    centre: 'supperhall', xlChance: 0.6,
  },
  plan: { courtHalf: [22, 24, 26], courtBack: [16, 20], decks: [4, 5] },
  // loud at 07:30 and 15:30 (school), loud again at 18:30 (baths), quiet by 20:30
  sound: {
    crowd: 1.0, kids: 1.5, crockery: 1.2,
    add: [{ kind: 'sfx', names: ['chime'], every: 40, near: 10, far: 40, hours: [8, 22] }, { kind: 'sfx', names: ['shutter'], every: 14, near: 6, far: 25, hours: [7, 20] }],
    at: [{ hours: [18, 20], kids: 1.8, add: [{ kind: 'water', water: 'drip', level: 0.4 }] },
      { hours: [20.5, 7], crowd: 0.3, kids: 0.05, tunes: 0.3 },
      { hours: [19, 20.5], add: [{ kind: 'music', cue: 'choir', level: 0.35, lp: 1600, duty: 0.5 }] }],
  },
};

// 3.2 the Mornings: the other side of the day. Up at five, in bed by nine; their own first light from 05:00.
export const mornings = {
  id: 'mornings', name: 'the Mornings', blurb: 'up at five, in bed by nine: bakers, early shifts, first light at five and quiet streets after nine',
  share: { low: 16, middle: 20, high: 8 }, map: '#c4ccd2',
  quarters: ['Plain Dawn', 'Half Five', 'Early Rise', 'Grey Hour', 'Cold Tap', 'Dewbank', 'Crust End', 'Long Breakfast', 'First Kettle', 'Bedby Nine', 'Shutterlow',
    'Brightwash', 'Six Thirty', 'Uplamp', 'Quietmere', 'Paledene', 'Clearwater', 'Morrowfield', 'Earlybank', 'Chalkdown', 'Pale Rails', 'Sevens'],
  tags: ['earlies', 'bakers', 'quiet'],
  look: MORNINGS, people: PEOPLE_BY_REGION.mornings,
  // 4,000 K and bright from 05:00, at half from 20:00 and a quarter from 21:00: "Earlies asleep" (section 2)
  lamps: [{ from: 5, to: 7, level: 1 }, { from: 20, to: 21, level: 0.5 }, { from: 21, to: 5, level: 0.25 }],
  names: { NOTICES: REGION_NOTICES.mornings, centreNames: ['The {block} Breakfast Hall', 'First Bowl, {block}', "{first}'s Early Hall", 'The {avenue} Breakfast Hall'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'early list from 05:30 · the kettle first'], ['office', 'BLOCK OFFICE', 'open from six · shut at eight'], ['laundry', 'LAUNDRY', 'drums from five · quiet after nine'],
      RETURN, ['letters', 'LETTER ROOM', 'read aloud, before nine'], ['choir', 'CHOIR ROOM', 'the dawn choir · 06:00 · softly']],
    xl: [['firstlight', 6], ['baths', 2], ['school', 2], ['reading', 2]],
    l: [['stillroom', 2], ['square', 3], ['dimwood', 2]],
    trades: ['baker', 'baker', 'toaster', 'greens', 'blinds', 'blinds', 'mender', 'tea', 'herbs', 'books'],
    court: [['garden', 3], ['fountain', 2], ['tables', 2]],
    centre: 'supperhall', xlChance: 0.65,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 20], decks: [4, 6] },
  // the noisiest hour is 05:30, and it is not very noisy; felt in the streets; asleep from nine
  sound: {
    crowd: 0.55, talk: 0.7, reverb: 'felt', surface: 'felt',
    at: [{ hours: [5, 7], crowd: 0.8, crockery: 1.6, add: [{ kind: 'sfx', names: ['cup', 'pour', 'lid-down'], every: 5, near: 5, far: 20 }] },
      { hours: [6, 6.6], add: [{ kind: 'music', cue: 'choir', level: 0.3, lp: 1400 }] },
      { hours: [21, 5], crowd: 0.04, kids: 0, tunes: 0, beds: { arcade: 'quiet', court: 'flat' } }],
    voice: { talk: 0.6, range: 0.85 },
  },
};

// 3.3 the Fairyards: the people who make the fairs. Loft work 10:00 to 15:00, empty till midnight, crews home hungry.
export const fairyards = {
  id: 'fairyards', name: 'the Fairyards', blurb: 'tent lofts, sugar rooms and fair crews: busy till three, empty till midnight, supper at half eleven',
  share: { low: 28, middle: 8, high: 0 }, map: '#c8705e',
  quarters: ['Tentfield', 'Guyrope', 'Canvas Row', 'Swingbank', 'Peg End', 'Stripemere', 'Sugarbank', 'Curlside', 'Toasting', 'Ridewrights', 'Lamp String',
    'Stallholders', 'Pavilion End', 'Ringmere', "Riggers' Down", 'Gimcrack', 'Netmakers', 'Packdown', 'Long Pole', 'Spun Sugar', 'Quayfair', 'Hoopla'],
  tags: ['fairhands', 'tents', 'loud'],
  look: FAIRYARDS, people: PEOPLE_BY_REGION.fairyards,
  // the crews come home at midnight hungry: the avenue's strings stay up till one
  lamps: [{ from: 23.5, to: 1, level: 0.85 }],
  names: { NOTICES: REGION_NOTICES.fairyards, centreNames: ['The {block} Late Hall', "{first}'s Late Supper", 'Half Eleven, {block}', 'The {avenue} Late Hall'] },
  mix: {
    rooms: [NURSERY, NURSERY, ['clinic', 'CLINIC', 'burns from sugar · rope hands · walk in'], ['laundry', 'LAUNDRY', 'aprons by the kilo'], ['office', 'BLOCK OFFICE', 'court Thursdays at 11:00'], RETURN, LAMPS],
    xl: [['tentloft', 6], ['workshops', 2], ['playhall', 1], ['baths', 1]],
    l: [['sugarroom', 4], ['lamprow', 1], ['studio', 1]],
    trades: ['toaster', 'toaster', 'slides', 'felt', 'tailor', 'dyer', 'lamps', 'lamps', 'mender', 'noodles', 'second', 'crocks', 'laundry'],
    court: [['roundabout', 3], ['market', 2], ['games', 2]],
    centre: 'supperhall', xlChance: 0.72,
  },
  plan: { courtHalf: [26, 28], courtBack: [18, 20], decks: [2, 3] },
  sound: {
    crowd: 1.1, talk: 1.2, bright: 0.1, reverb: { ring: 'hall' },
    add: [{ kind: 'music', cue: 'reel', level: 0.3, lp: 900, duty: 0.6, hours: [17, 23] }],
    at: [{ hours: [10, 15], add: [{ kind: 'sfx', names: ['scissors', 'clunk', 'shutter', 'laugh'], perSecond: 0.18, near: 6, far: 30 }] },
      { hours: [15.5, 23.4], crowd: 0.3, kids: 0.6 },
      { hours: [23.4, 1.5], crowd: 1.3, crockery: 1.5 }],
    voice: { talk: 1, range: 1.15 },
  },
};

// 3.4 the Studios: the people who make the dusk, and argue about it. Dim streets and lit proofs; the court at three-quarters.
export const studios = {
  id: 'studios', name: 'the Studios', blurb: 'lamp-painters and everyone who lives among them: lit proofs in every window, dim streets, studios known by number',
  share: { low: 4, middle: 14, high: 6 }, map: '#3e6a64',
  quarters: ['Duskside', 'Gel Yard', 'Hueside', 'Proofmere', 'Score Rail', 'Slantboard', 'Hood Lamp', 'Colour Card', 'Fadeup', 'Crossfade', 'Rehearsal End',
    'Ninth Run', 'Gantry', 'Swatchlow', 'Fresh Eye', 'Long Proof', 'Drags Here', 'Sixty Times', 'Cue Bank', 'Studio Two', 'Blue Hour', 'Lightbox'],
  tags: ['painters', 'proofs', 'colour'],
  look: STUDIOS, people: PEOPLE_BY_REGION.studios,
  // painters want dim streets to see colour in, and a court held at three-quarters so a proof can be read under it
  lamps: [{ from: 7, to: 23.5, level: 0.78 }],
  names: { NOTICES: REGION_NOTICES.studios, centreNames: ['The {block} Supper Hall', 'The Long Wall, {block}', "{first}'s Hall", 'The {avenue} Hall'] },
  mix: {
    rooms: [LAMPS, ['letters', 'LETTER ROOM', 'read aloud, once'], ['worlds', 'WORLD ROOM', 'slow worlds · twenty-eight seconds to the row'], ['notes', 'NOTE ROOM', 'the yearly notes come in here'],
      ['office', 'BLOCK OFFICE', 'run rooms booked here'], RETURN],
    xl: [['proofhall', 6], ['reading', 2], ['theatre', 1], ['workshops', 1]],
    l: [['scoreroom', 2], ['studio', 2], ['stillroom', 1]],
    trades: ['slides', 'slides', 'lamps', 'dyer', 'books', 'tea', 'toaster', 'felt', 'chairs', 'greens', 'baker'],
    court: [['lamptree', 2], ['garden', 2], ['tables', 2], ['bandstand', 1]],
    centre: 'supperhall', xlChance: 0.7,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [5, 6] },
  sound: {
    crowd: 0.65, talk: 0.8, tunes: 0.4, reverb: { ring: 'ring', felt: 'room' },
    add: [{ kind: 'sfx', names: ['brush', 'paper', 'chime'], every: 6, near: 5, far: 25 }, { kind: 'chalk', level: 0.5 }],
    at: [{ hours: [19, 22], add: [{ kind: 'music', cue: 'choir', level: 0.25, lp: 1200, duty: 0.4 }] }],
    voice: { talk: 0.9, range: 0.95 },
  },
};

// 3.5 Railside: where the dusk is the national sport. The Scorebook, seat pools, a lamp tree in every court.
export const railside = {
  id: 'railside', name: 'Railside', blurb: 'where the dusk is the national sport: seat pools, the Scorebook, cushions on hooks and hand lamps on the sill',
  share: { low: 8, middle: 26, high: 22 }, map: '#4a6a9a',
  quarters: ['Terrace Hill', 'Railhead', 'Four Deep', 'Benchmere', 'Rakeside', 'Greenend', 'Goldrail', 'Last Light', 'Cushion Row', 'Seat Eleven', 'Long Silence',
    'Roarbank', 'Bidwell', 'Lamplift', 'Scorebook', 'Inkfall', 'Mirror End', 'Bowl Rise', 'Hand Lamp', 'Tier Ten', 'Upper Rake', 'Evening Draw'],
  tags: ['scorers', 'seats', 'regulars'],
  look: RAILSIDE, people: PEOPLE_BY_REGION.railside,
  // held low from 17:00 to 20:00, because the streets are half empty (section 2)
  lamps: [{ from: 17, to: 20, level: 0.45 }],
  names: { NOTICES: REGION_NOTICES.railside, centreNames: ['The {block} Box Room', 'Box Room, {avenue}', "{first}'s Boxes", 'The {street} Box Room'] },
  mix: {
    rooms: [LAMPS, NURSERY, RETURN, ['clinic', 'CLINIC', 'eye tests for the far bank, and for reading'], ['office', 'BLOCK OFFICE', 'the seat pool slate is next door'], ['choir', 'CHOIR ROOM', 'Thursdays · after the dusk']],
    xl: { low: [['school', 3], ['baths', 2], ['theatre', 1], ['proofhall', 0.8]], middle: [['baths', 2], ['theatre', 2], ['school', 2], ['reading', 2], ['garden', 1], ['proofhall', 0.8]],
      high: [['reading', 3], ['baths', 2], ['theatre', 2], ['garden', 2], ['proofhall', 0.8]] },
    l: { low: [['scoreroom', 6], ['square', 1], ['lamprow', 1]], middle: [['scoreroom', 6], ['square', 1], ['lamprow', 1]], high: [['scoreroom', 6], ['square', 1], ['lamprow', 1], ['cardroom', 0.6]] },
    trades: ['tea', 'tea', 'baker', 'larder', 'greens', 'toaster', 'slides', 'mender', 'tailor', 'books', 'lamps', 'herbs'],
    court: [['lamptree', 3], ['bandstand', 2], ['fountain', 1]],
    centre: 'boxroom', xlChance: 0.6,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [18, 20], decks: [6, 6] },
  // loud about it at breakfast; the streets half empty through the dusk; full and loud again when the scorers come down
  sound: {
    crowd: 1.0, talk: 1.3, add: [{ kind: 'chalk', level: 0.6 }],
    at: [{ hours: [16, 17], crowd: 1.2, add: [{ kind: 'sfx', names: ['lid-down', 'lid-up', 'chime'], every: 8, near: 6, far: 25 }] },
      { hours: [17, 20.2], crowd: 0.3, kids: 0.5 },
      { hours: [20.4, 22.5], crowd: 1.3, talk: 1.5, add: [{ kind: 'sfx', names: ['applause', 'laugh'], every: 12, near: 8, far: 30 }] }],
    voice: { talk: 1, range: 1.1 },
  },
};

// 3.6 the Ballrooms: the old, who dance through it. The tea dance from four to seven, at the hour of the dusk.
export const ballrooms = {
  id: 'ballrooms', name: 'the Ballrooms', blurb: 'elders of ninety and more on the High decks: a ballroom in every block, the tea dance from four to seven',
  share: { low: 0, middle: 4, high: 60 }, map: '#8a6aa8',
  quarters: ['Waltzmere', 'Leaping', 'Give It Back', 'Eighth Bar', "Callers' Rest", 'Tea Urn', 'Dance Card', 'Quickstep', 'Sprung Floor', 'Last Waltz', 'Whist End',
    'Partners', 'Turnabout', 'Halfweight', 'Lift High', 'Cloakroom', 'Sticks and Frames', 'Slow Time', 'Three Four', 'Ballroom Down', 'Hundred Up', 'Seven Million'],
  tags: ['dancers', 'elderly', 'teadance'],
  look: BALLROOMS, people: PEOPLE_BY_REGION.ballrooms,
  // quiet in the morning, music from 16:00 to 19:00, quiet again by ten: the corridor lamps come down at ten
  lamps: [{ from: 22, to: 7, level: 0.3 }],
  names: { NOTICES: REGION_NOTICES.ballrooms, centreNames: ['The {block} Ballroom', 'The {avenue} Ballroom', "{first}'s Ballroom", 'The Tea Dance, {block}'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'hips Tuesday · eyes Wednesday · hearts Thursday'], ['notes', 'NOTE ROOM', 'the yearly notes come in here'], ['letters', 'LETTER ROOM', 'read aloud, slowly'],
      RETURN, ['choir', 'ELDERS’ CHOIR', 'afternoons, before the dance'], ['office', 'BLOCK OFFICE', 'the riser flat auction · the hour desk']],
    xl: [['dancehall', 4], ['baths', 2], ['reading', 2], ['market', 2]],
    l: [['cardroom', 6], ['stillroom', 1], ['lamprow', 1], ['naming', 1]],
    trades: ['tea', 'tea', 'baker', 'larder', 'mender', 'tailor', 'chairs', 'herbs', 'toaster', 'books', 'second', 'felt'],
    court: [['dancefloor', 3], ['garden', 2], ['tables', 1], ['fountain', 1]],
    centre: 'ballroom', xlChance: 0.7,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 4] },
  sound: {
    crowd: 0.7, kids: 0.25, crockery: 1.3, reverb: { ring: 'room' },
    at: [{ hours: [7, 12], crowd: 0.4 },
      { hours: [16, 19], crowd: 1.1, add: [{ kind: 'music', cue: 'court-evening', level: 0.7, duty: 0.85 }, { kind: 'sfx', names: ['applause', 'cup'], every: 9, near: 8, far: 30 }] },
      { hours: [22, 7], crowd: 0.12, tunes: 0, beds: { arcade: 'quiet' } }],
    voice: { talk: 0.9, pitch: 0.96, range: 1.05 },
  },
};

export const REGIONS = [suppers, mornings, fairyards, studios, railside, ballrooms];
