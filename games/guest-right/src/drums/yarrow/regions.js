// Yarrow's six regions (content/drums/yarrow.md section 3): ids exactly as the design gives them. Looks in looks.js, the
// word lists in content_city.js; new lot kinds and court middles are named here by their ids (KEYS.md) and fall back
// to the generic lot until a later builder registers them.
import { YARDS, SCHOOLS, KNOCKDOWN, SITTERS, BARE, OLDBENCH, PEOPLE_BY_REGION } from './looks.js';
import { REGION_HALVES, BLOCK_WHOLE, BLOCK_WHOLE_SCHOOLS, BLOCK_WHOLE_YARDS, PRIDE_OF } from './content_city.js';

const RACK_NAMES = ['The {block} Rack', 'The {avenue} Rack', '{first}\'s Rack', 'The Rack, {block}'];
// each region's own halves (content_city.js: every pair checked against the design's rules) and its lobby boasts
const names = (id, whole, centreNames) => ({ BLOCK_FIRST: REGION_HALVES[id].first, BLOCK_LAST: REGION_HALVES[id].last, BLOCK_WHOLE: whole,
  BLOCK_PRIDE: PRIDE_OF(id), centreNames });

export const yards = {
  id: 'yards', name: 'the Yards', blurb: 'the trade households: benches half in the street, a chair in clamps at every door',
  share: { low: 24, middle: 22, high: 2 }, map: '#c9a46a',
  quarters: ['Lathe Yard', 'Burr Yard', 'Cleft Yard', 'Froe Yard', 'Drawbore', 'Holdfast', 'Dovetail Row', 'Hornbeam Yard', "Wainwright's", 'Trestle End',
    'Spline Yard', 'Cherry Yard', 'Walnut Cross', 'Sash Yard', 'Rive Yard', 'Steambend', 'Mallet Yard', 'Gauge Yard', 'Through Peg', 'Wedge End',
    'Scarf Joint', 'Bridle Yard', 'Lap End'],
  tags: ['trade', 'workshop', 'makers'],
  look: YARDS, people: PEOPLE_BY_REGION.yards,
  names: names('yards', BLOCK_WHOLE_YARDS, RACK_NAMES),
  mix: {
    rooms: [['markroom', 'MARK ROOM', 'the Mark Register · look up the mark under a chair'], ['clinic', 'CLINIC', 'splinters by the door · walk in'],
      ['office', 'BLOCK OFFICE', 'the block court · bench noise after ten'], ['laundry', 'LAUNDRY', 'aprons by the kilo · the night price'],
      ['choir', 'CHOIR ROOM', 'Wednesdays · bring a voice, leave the mallet']],
    xl: [['craftschool', 3], ['workshops', 4], ['baths', 2], ['stockhouse', 1]],
    l: [['slack', 1], ['square', 2]],
    trades: ['secondtry', 'secondtry', 'edge', 'cord', 'chairs', 'chairs', 'flutes', 'lamps', 'kites', 'mender', 'tailor', 'tea', 'baker', 'greens', 'larder', 'herbs'],
    court: [['firstwall', 3], ['market', 2], ['garden', 2], ['tables', 2]],
    centre: 'rack', xlChance: 0.6,
  },
  plan: { courtHalf: [20, 24, 26], courtBack: [14, 20], decks: [2, 5] },
  sound: {
    crowd: 0.95, bright: 0.1,
    add: [{ kind: 'sfx', names: ['brush', 'brush', 'drum-tap', 'pluck', 'chalk'], perSecond: 0.22, near: 6, far: 28, hours: [7, 19] },
      { kind: 'sfx', names: ['flute-note'], every: 14, near: 10, far: 30, hours: [17, 22] },
      { kind: 'music', cue: 'busker', level: 0.4, duty: 0.5, lp: 2600, hours: [18, 22] }],
    beds: { shop: { crowd: 1.1 }, hall: { crowd: 1.1, crockery: 1.2 } },
    voice: { talk: 0.9, range: 1 },
  },
};

export const schools = {
  id: 'schools', name: 'the Schools', blurb: 'apprentices fourteen to twenty-two: first tries on the court walls, sashes at the changeover',
  share: { low: 26, middle: 8, high: 0 }, map: '#2f6fb5',
  quarters: ['the School Quarter', 'First Peg', 'Two Tries', 'Tag End', 'Crit Hall', 'Prentice Row', 'Hiring Fair', 'Bench Year', 'Taking-On', 'Hanging Day',
    'Test Day', 'Third Coat', 'Glasspaper', 'Square Again', 'Pencil Lane', 'Off the Peg', 'Signed Underneath', 'Second Peg', 'Measured Twice', 'Dry Fit',
    'Chalk Line', 'Practice Joint', 'Spare Rung'],
  tags: ['apprentices', 'school', 'makers'],
  look: SCHOOLS, people: PEOPLE_BY_REGION.schools,
  names: names('schools', BLOCK_WHOLE_SCHOOLS, ['The {block} Crit Hall', 'The Crit, {block}', 'The {avenue} Crit Hall', '{block} Crit']),
  mix: {
    rooms: [['offcuts', 'OFFCUTS', 'free by weight · children first, then menders'], ['markroom', 'MARK ROOM', 'register your mark at your first sale'],
      ['clinic', 'CLINIC', 'cuts, burns, homesickness · walk in'], ['letters', 'LETTER ROOM', 'post home · post from home, eventually'],
      ['worlds', 'WORLD ROOM', 'pictures of other drums · mostly of chairs']],
    xl: [['craftschool', 9], ['playhall', 2], ['baths', 1], ['stockhouse', 1]],
    l: [['square', 3], ['naming', 0.4]],
    trades: ['noodles', 'noodles', 'tea', 'cord', 'edge', 'secondtry', 'kites', 'second', 'books', 'laundry', 'laundry'],
    court: [['firstwall', 6], ['kitetrack', 2], ['games', 2]],
    centre: 'crit', xlChance: 0.8,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 22], decks: [2, 5] },
  sound: {
    crowd: 1.35, kids: 1.6, bright: 0.25, reverb: { felt: 'ring' },
    add: [{ kind: 'chalk', level: 0.7 }, { kind: 'sfx', names: ['brush', 'drum-tap', 'scissors', 'flute-note'], perSecond: 0.18, near: 6, far: 26, hours: [8, 18] }],
    at: [{ hours: [12.4, 13.1], crowd: 1.8, beds: { arcade: { kids: 2, talk: 1.6 } } },
      { hours: [15, 17], days: ['Friday'], add: [{ kind: 'sfx', names: ['applause', 'laugh'], perSecond: 0.1, near: 8, far: 30 }] }],
    beds: { court: { kids: 1.5 }, hall: { crowd: 1.3 } },
    voice: { talk: 1, range: 1.15, pitch: 1.04 },
  },
};

export const knockdown = {
  id: 'knockdown', name: 'the Knock-down', blurb: 'the other end of making: every made thing comes back here to be taken apart',
  share: { low: 22, middle: 10, high: 0 }, map: '#8d9196',
  quarters: ['Takeback', 'Sortside', 'Offcuts', 'Board Store', 'Rod Rack', 'Cane Store', 'Twine Hall', 'Glue House', 'Weigh-Out', 'Bale End', 'Assay',
    'Passport Row', 'Bin Nine', 'Gross Weight', 'Unpicked', 'Loose Joint', 'Knock Out', 'Pin Drift', 'Strip Down', 'Parts Bin', 'Back Again', 'Homecoming'],
  tags: ['takeback', 'afternoons'],
  look: KNOCKDOWN, people: PEOPLE_BY_REGION.knockdown,
  // a day trade, 07:00 to 15:00, breakfast at the rack at 06:00: its stair lamps come up at half past five and go down at half past nine
  lamps: [{ from: 5.5, to: 6, level: 1 }, { from: 21.5, to: 5.5, level: 0.22 }],
  names: names('knockdown', BLOCK_WHOLE, ['The {block} Rack', 'The Early Rack, {block}', 'The {avenue} Rack']),
  mix: {
    rooms: [['offcuts', 'OFFCUTS', 'free by weight · nothing in it is new mass'], ['clinic', 'CLINIC', 'hands and backs · 07:00 to 15:00'],
      ['office', 'BLOCK OFFICE', 'the shift board · the block court'], ['laundry', 'LAUNDRY', 'overalls by the kilo · machine 3 does not walk'],
      ['letters', 'LETTER ROOM', 'homecoming cards out · thank-yous in']],
    xl: [['stockhouse', 7], ['baths', 3], ['playhall', 1]],
    l: [['slack', 3], ['square', 2]],
    trades: ['tea', 'noodles', 'laundry', 'cord', 'edge', 'mender', 'parts', 'parts'],
    court: [['tables', 3], ['games', 2], ['boules', 3], ['garden', 1]],
    centre: 'rack', xlChance: 0.7,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [2, 4] },
  sound: {
    crowd: 0.9, reverb: { ring: 'hall' },
    add: [{ kind: 'sfx', names: ['gong'], every: 4, hours: [7, 7.1] }, { kind: 'sfx', names: ['gong'], every: 4, hours: [15, 15.1] },
      { kind: 'sfx', names: ['drum-tap', 'clunk', 'brush'], perSecond: 0.16, near: 8, far: 30, hours: [7, 15] },
      { kind: 'sfx', names: ['ball-bounce', 'cheer'], perSecond: 0.08, near: 10, far: 30, hours: [16, 19] }],
    at: [{ hours: [15, 20], crowd: 1.15, beds: { baths: { crowd: 1.5 } } }],
    beds: { shop: { crowd: 1.2 } },
  },
};

export const sitters = {
  id: 'sitters', name: "the Sitters' quarters", blurb: 'everyone not in the trades: front rooms, prams, the rack and a choir that is not very good',
  share: { low: 20, middle: 40, high: 14 }, map: '#7c8a4a',
  quarters: ['Beechmark', 'Ashworth', 'Maplehay', 'Cedarcombe', 'Aspen Brow', 'Larchset', 'Elm Nook', 'Hornbeam Heath', 'Poplar Ings', 'Boxwold', 'Hollyshaw',
    'Cherrycote', 'Walnut Sill', 'Spruce End', 'Hickory Knap', 'Plane Hurst', 'Sapworth', 'Graincote', 'Heartsill', 'Grain Nook', 'Long Afternoon'],
  tags: ['frontroom', 'families'],
  look: SITTERS, people: PEOPLE_BY_REGION.sitters,
  names: names('sitters', BLOCK_WHOLE, RACK_NAMES),
  mix: {
    rooms: [['clinic', 'CLINIC', 'knees on Tuesdays · walk in'], ['choir', 'CHOIR ROOM', 'Tuesdays · fourteen sopranos, two tenors and Ivo'],
      ['office', 'BLOCK OFFICE', 'the block court · Mondays, ten minutes'], ['laundry', 'LAUNDRY', 'a drying room · it does not judge'],
      ['nursery', 'NURSERY', 'forty cots · thirty-nine borrowed'], ['worlds', 'WORLD ROOM', 'the canal, and a lot of babies'],
      ['letters', 'LETTER ROOM', 'post from Borage at ten and four'], ['markroom', 'MARK ROOM', 'look up the mark under your chair']],
    xl: [['school', 3], ['baths', 2], ['playhall', 2], ['theatre', 1]],
    l: [['frontroom', 8], ['square', 1], ['naming', 1], ['slack', 2]],
    trades: ['baker', 'greens', 'larder', 'noodles', 'tea', 'laundry', 'toys', 'books', 'mender', 'tailor', 'second', 'herbs', 'secondtry', 'cord'],
    court: [['fountain', 2], ['bandstand', 2], ['garden', 2], ['games', 2], ['tables', 1], ['boules', 1], ['kitetrack', 2]],
    centre: 'rack', xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [3, 6] },
  sound: {
    crowd: 0.9, kids: 1.25, reverb: { ring: 'room' },
    beds: { hall: { crowd: 1, crockery: 1.2 }, flat: { crowd: 0.8 } },
    at: [{ hours: [19.5, 21.5], days: ['Tuesday'], add: [{ kind: 'music', cue: 'choir', level: 0.55, lp: 1800 }] }],
  },
};

export const bare = {
  id: 'bare', name: 'the Bare quarters', blurb: 'against it: own as little as you can, borrow the rest from the lending hall',
  share: { low: 8, middle: 14, high: 6 }, map: '#b9b6ad',
  quarters: ['Bare Wall', 'Enough', 'One Bowl', 'Borrowed', 'Lent Out', 'Empty Shelf', 'Nothing Spare', 'Four Walls', 'Floor Space', 'Clear Room', 'Light Load',
    'One Chair', 'Sit Anywhere', 'Common Stock', 'Pass It On', 'Unbought', 'Room To Spare', 'Owned Once', 'Bare Boards', 'the Lending', 'Half a Cupboard'],
  tags: ['lending', 'enough'],
  look: BARE, people: PEOPLE_BY_REGION.bare,
  names: names('bare', BLOCK_WHOLE, ['The Lending, {block}', 'The {block} Lending', 'The {avenue} Lending Hall']),
  mix: {
    rooms: [['offcuts', 'OFFCUTS', 'no new mass · free by weight'], ['clinic', 'CLINIC', 'walk in · bring nothing'],
      ['letters', 'LETTER ROOM', 'paper lent · ink lent'], ['office', 'BLOCK OFFICE', 'petitions signed here'], ['notes', 'NOTE ROOM', 'the yearly notes · read, not kept']],
    xl: [['baths', 3], ['reading', 3], ['playhall', 1]],
    l: [['stillroom', 2], ['dimwood', 1], ['slack', 1], ['frontroom', 1]],
    trades: ['tea', 'noodles', 'mender', 'mender', 'second', 'laundry', 'books', 'herbs'],
    court: [['games', 2], ['garden', 2], ['tables', 2], ['fountain', 1], ['hammockgrove', 1]],
    centre: 'lending', xlChance: 0.45,
  },
  plan: { courtHalf: [18, 22, 24], courtBack: [12, 18], decks: [2, 4] },
  sound: {
    crowd: 0.6, tunes: 0.3, reverb: { ring: 'ring', felt: 'room' },
    add: [{ kind: 'sfx', names: ['drum-tap', 'door', 'chalk'], perSecond: 0.06, near: 6, far: 22 }],
    voice: { talk: 0.8, range: 0.9 },
  },
};

export const oldbench = {
  id: 'oldbench', name: 'the Old Benches', blurb: 'the old who never stopped: the finest, slowest work in the drum, under bench light',
  share: { low: 0, middle: 6, high: 78 }, map: '#5c4029',
  quarters: ['Taught Rise', 'Last Apprentice', 'Fine Work', 'Bench Light', 'Glass Roof', 'Loupe Row', 'Hair Line', 'Inlay', 'Fret Saw', 'True Edge',
    'Slow Glue', 'Voicing', 'Long Plane', "Masters' Rise", 'Thousandth', 'Feather Joint', 'Shellac', 'Steady Hand', 'Ninety Coats', 'Old Peg', 'Last Board'],
  tags: ['masters', 'taughtroll'],
  look: OLDBENCH, people: PEOPLE_BY_REGION.oldbench,
  names: names('oldbench', BLOCK_WHOLE, RACK_NAMES),
  mix: {
    rooms: [['clinic', 'CLINIC', 'hands on Mondays · eyes on Tuesdays'], ['tea', 'TEA DANCE', 'Mondays and Thursdays · lifts allowed'],
      ['letters', 'LETTER ROOM', 'letters from last apprentices'], ['choir', 'CHOIR ROOM', 'the quartet rehearses here, alas'],
      ['markroom', 'MARK ROOM', 'the Taught Roll · end drawer']],
    xl: [['workshops', 4], ['dancehall', 2], ['baths', 1], ['reading', 2]],
    l: [['lamprow', 2], ['stillroom', 1], ['square', 2]],
    trades: ['tea', 'tea', 'herbs', 'books', 'oldtools', 'oldtools', 'edge', 'larder', 'tailor', 'greens', 'secondtry'],
    court: [['benchcourt', 5], ['garden', 2], ['bandstand', 1], ['fountain', 1]],
    centre: 'rack', xlChance: 0.65,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 22], decks: [3, 6] },
  sound: {
    crowd: 0.7, kids: 0.4, talk: 1.1, crockery: 1.2, reverb: { ring: 'room' },
    add: [{ kind: 'sfx', names: ['brush', 'chalk', 'pluck'], perSecond: 0.07, near: 6, far: 22, hours: [8, 18] },
      { kind: 'music', cue: 'busker', level: 0.3, duty: 0.6, lp: 2200, hours: [22.5, 23.2] }],
    beds: { court: { as: 'terrace' } },
    voice: { talk: 1, range: 1.05, pitch: 0.96 },
  },
};

export const REGIONS = [yards, schools, knockdown, sitters, bare, oldbench];
