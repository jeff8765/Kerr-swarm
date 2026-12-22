// Spelt, Grain Row: a maker drum, and the player's home. "Leave a spoon." Everything here is data, from the design
// content/drums/spelt.md (the ids the builders after this one use are in KEYS.md beside this file). Looks and dress are
// in looks.js, the word lists in content_city.js, people, places and sayings in content_world.js and content_chatter.js,
// the Hollow in hollow.js. The player is not a guest here: every line must read as a homecoming, and read as well for a
// player who opens Spelt first (game.travel.been() is empty then).
import { BASE_LOOK, OVENSIDE, SETTLES, PRESS, LATE, SEEDROWS, GIVENBACK, PEOPLE, PEOPLE_BY_REGION } from './looks.js';
import {
  BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE,
  NOTICES, REGION_NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
} from './content_city.js';
import { CAST, PLACES, DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_world.js';
import { CHATTER } from './content_chatter.js';
import { HOLLOW } from './hollow.js';

// ---- the regions (section 3): ids exactly as the design gives them
const ovenside = {
  id: 'ovenside', name: 'Ovenside', blurb: 'the bakers: every second front a bakery, ovens at two, hatches at half past four, asleep by three',
  share: { low: 30, middle: 10, high: 0 }, map: '#7d5630',
  quarters: ['Ovenside', 'Peelstone', 'Soleworth', 'Couchend', 'Lame Row', 'Firstbake', 'Two O\'Clock', 'Hatchgate', 'Rackby', 'Proofwell', 'Doorsshut',
    'Bannetton', 'Scaldmark', 'Coolrack', 'Sixteen Ovens', 'Crustholm', 'Knockunder', 'Long Proof', 'Earlyset', 'Traybridge', 'Loadside', 'Ninthbake'],
  tags: ['bakers', 'early', 'ovens'],
  look: OVENSIDE, people: PEOPLE_BY_REGION.ovenside,
  // the arcade is the only lit street at two in the morning: full from 01:30, two hours before the drum's lamps
  lamps: [{ from: 1.5, to: 4.5, level: 1 }],
  names: { NOTICES: REGION_NOTICES.ovenside, centreNames: ['{block} Oven Hall', 'The Commons Ovens, {block}', "{first}'s Oven Hall", 'The {avenue} Oven Hall'] },
  mix: {
    rooms: [['dayrest', 'DAY REST', '12 bunks · whisper · book on the door'], ['dayrest', 'DAY REST', 'bakers and night crews · free'], ['clinic', 'CLINIC', 'burns first · then everyone'],
      ['laundry', 'LAUNDRY', "bakers' whites at 15:00"], ['office', 'BLOCK OFFICE', 'block court at 13:00 · most of us are awake'], ['nursery', 'THE WARM FLOOR', 'day nursery · quiet after 15:00']],
    xl: [['nightbake', 9], ['baths', 2], ['school', 1], ['workshops', 1]],
    l: [['proving', 8], ['stillroom', 1]],
    trades: ['hatch', 'hatch', 'hatch', 'greens', 'larder', 'tea', 'mender', 'tailor', 'laundry', 'laundry', 'crocks', 'second'],
    court: [['ovenstone', 4], ['tables', 3], ['lampup', 3]],
    centre: 'ovenhall', xlChance: 0.88,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [2, 4] },
  // 04:30: oven doors, peels on stone, trays, the hatch bell once, loaves knocked on the bottom, the crews' feet going the
  // other way, almost no talk. By 13:00 the same street is silent: everyone is asleep.
  sound: {
    crowd: 0.55, talk: 0.3, kids: 0.35, events: 1.3, reverb: { felt: 'ring' },
    add: ['ovens', 'hatchbell', { kind: 'steps', surface: 'stone', level: 0.7, hours: [4.3, 5.7] }],
    at: [{ hours: [13, 1.5], crowd: 0.06, kids: 0.03, tunes: 0, events: 0.25, beds: { arcade: 'quiet', court: 'quiet', shop: { crowd: 0.2 } } }],
    voice: { talk: 0.35, range: 0.8 },
  },
};
const settles = {
  id: 'settles', name: 'the Settles', blurb: 'plainly ordinary: bread is breakfast, school, the laundry rota, whose turn the plots are, who has come home',
  share: { low: 34, middle: 40, high: 0 }, map: '#8f9a6a',
  quarters: ['Settlebury', 'Longbench', 'Stoolhurst', 'Hearthless', 'Sillworth', 'Mantelcote', 'Kettlefold', 'Washday', 'Pegmoor', 'Doorstep End', 'Satchelby',
    'Ninebells', 'Shoeholm', 'Littlebench', 'Tuesday Green', 'Slatehurst', "Aunts' End", 'Coatpeg', 'Breakfast Rise', 'Lidbury', 'Crocksill', 'Homefold'],
  tags: ['families', 'ordinary', 'home'],
  look: SETTLES, people: PEOPLE_BY_REGION.settles,
  names: { NOTICES: REGION_NOTICES.settles },
  mix: {
    rooms: [['cardroom', 'CARD ROOM', 'cards from the road read aloud at 19:00'], ['cardroom', 'CARD ROOM', 'hand lamps for homecomings · sign the book'],
      ['clinic', 'CLINIC', 'day shift 05:00 to 13:00 · burns first'], ['nursery', 'THE WARM FLOOR', 'day nursery'], ['office', 'BLOCK OFFICE', 'block court Wednesday 19:00'],
      ['laundry', 'LAUNDRY', 'night price from 01:00 · whites in bag 4'], ['toys', 'TOY LIBRARY', 'lent and mended · one came back from Kelp Row'], ['choir', 'CHOIR ROOM', 'Wednesdays 20:00 · bring cough sweets']],
    xl: { low: [['school', 5], ['baths', 2], ['playhall', 2], ['market', 1], ['nightbake', 1.2], ['printworks', 0.3]],
      middle: [['school', 4], ['baths', 2], ['playhall', 2], ['market', 2], ['nightbake', 1], ['printworks', 0.3]] },
    l: [['naming', 2], ['cradle', 2], ['proving', 2], ['stillroom', 1]],
    trades: ['hatch', 'greens', 'larder', 'tea', 'mender', 'tailor', 'toys', 'second', 'laundry', 'crocks', 'books', 'paperworks', 'herbs'],
    court: [['stakeplot', 3], ['garden', 2], ['games', 2], ['fountain', 1]],
    centre: 'crockhall', xlChance: 0.6,
  },
  plan: { courtHalf: [20, 24, 26], courtBack: [14, 20], decks: [3, 5] },
  // a school bell, a laundry, a choir that is not very good on Wednesdays
  sound: {
    crowd: 1.0, kids: 1.35,
    add: [{ kind: 'sfx', names: ['bell'], every: 2, hours: [8.45, 8.5] }, { kind: 'sfx', names: ['bell'], every: 2, hours: [12.95, 13] }],
    at: [{ days: ['Wednesday'], hours: [20, 21], add: [{ kind: 'music', cue: 'choir', level: 0.5, lp: 1800 }] }],
  },
};
const press = {
  id: 'press', name: 'the Press', blurb: "the makers of the other thing: Spelt's books, on paper remade from books, and tired of being asked about bread",
  share: { low: 14, middle: 20, high: 4 }, map: '#6f8fb3',
  quarters: ['Galleyhurst', 'Formeby', 'Platen Row', 'Kernside', 'Leading Yard', 'Signature End', 'Sortswell', 'Quireholt', 'Deckle', 'Mouldworth', 'Laidmark',
    'Wovebury', 'Pulp Ings', 'Proofside', 'Spinebridge', 'Endpaper', 'Gutterhurst', 'Inkwell End', 'Long Run', 'Errata Yard', 'Colophon', 'Reissue'],
  tags: ['printers', 'books', 'paper'],
  look: PRESS, people: PEOPLE_BY_REGION.press,
  names: { NOTICES: REGION_NOTICES.press, centreNames: ['{block} Crock Hall', 'The Proof Table, {block}', 'The {street} Crock Hall'] },
  mix: {
    rooms: [['cardroom', 'CARD ROOM', 'cards read aloud at 19:00 · proofed first'], ['letters', 'LETTER ROOM', 'long letters read aloud'], ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'],
      ['clinic', 'CLINIC', 'ink out of cuts · walk in'], ['office', 'BLOCK OFFICE', 'the court clerk · in pencil'], ['notes', 'NOTE ROOM', 'the yearly notes come in here']],
    xl: [['printworks', 7], ['reading', 2], ['school', 1], ['baths', 1], ['nightbake', 0.6], ['latehall', 0.5]],
    l: [['stillroom', 2], ['studio', 3], ['square', 1]],
    trades: ['paperworks', 'paperworks', 'books', 'books', 'tea', 'mender', 'tailor', 'hatch', 'larder', 'second'],
    court: [['tables', 3], ['garden', 2], ['lateclock', 1.5]],
    centre: 'crockhall', xlChance: 0.72,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 5] },
  // the presses' thump through the walls from 08:00 to 18:00, paper, scissors, a reader reading a proof aloud
  sound: {
    crowd: 0.85, reverb: { ring: 'hall', felt: 'hall' }, surface: { tile: 'wood' },
    add: ['presses', { kind: 'sfx', names: ['paper', 'brush', 'scissors', 'book'], perSecond: 0.16, near: 5, far: 25 }],
    beds: { shop: { crowd: 1.1 } },
  },
};
const late = {
  id: 'late', name: 'the Late Clock', blurb: 'the other side of the day: lamps up at 07:30 by block vote, down at midnight, and yesterday\'s bread',
  share: { low: 22, middle: 16, high: 6 }, map: '#5e3b45',
  quarters: ['Halfpastseven', 'Lateby', 'Slow Morning', 'Lamplate', 'Owlhours', 'Second Breakfast', 'Lie-in', 'Snooze End', 'Midnight Row', 'Afterhours', 'Overslept',
    'Lantern Lane', 'Lingermore', 'Elevenses', 'Dawdle', 'Supperlate', 'Notyetup', 'Clockback', 'Duskside Row', 'Very Late', 'Twelveholm'],
  tags: ['lateclock', 'music', 'yesterday'],
  look: LATE, people: PEOPLE_BY_REGION.late,
  // lamps up at 07:30 and down at midnight by block vote: dark while the drum's lamps are up before 07:30, lit after 21:00
  lamps: [{ from: 4.5, to: 7.5, level: 0.22 }, { from: 21, to: 24, level: 1 }],
  names: { NOTICES: REGION_NOTICES.late, centreNames: ['{block} Crock Hall', 'The Late Table, {block}', 'Breakfast at Half Seven, {block}', 'The {avenue} Crock Hall'] },
  mix: {
    rooms: [['tea', 'TEA DANCE', 'Saturdays at 23:00 · lamps down at midnight, ours'], ['choir', 'CHOIR ROOM', 'late voices · from 22:00'], ['clinic', 'CLINIC', 'the late clinic · open till midnight'],
      ['laundry', 'LAUNDRY', 'night price from 01:00 · we are still up'], ['letters', 'LETTER ROOM', 'read aloud after supper'], ['dayrest', 'NIGHT REST', 'for the Keel\'s evening shift'], ['cardroom', 'CARD ROOM', 'cards read at 21:00, our 19:00']],
    xl: [['latehall', 7], ['theatre', 2], ['baths', 1], ['dancehall', 2]],
    l: [['stillroom', 2], ['lamprow', 2], ['studio', 2]],
    trades: ['tea', 'tea', 'noodles', 'larder', 'flutes', 'tailor', 'dyer', 'second', 'hatch'],
    court: [['bandstand', 3], ['tables', 2], ['lateclock', 3]],
    centre: 'crockhall', xlChance: 0.72,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 20], decks: [2, 5] },
  // dark and silent until 07:30; at 23:00 a small band, laughter, cups, one flute
  sound: {
    reverb: 'felt', surface: 'felt',
    at: [{ hours: [0.5, 7.5], crowd: 0.06, kids: 0, tunes: 0, beds: { arcade: 'quiet', court: 'flat' } },
      { hours: [21, 0.5], crowd: 1.2, add: [{ kind: 'music', cue: 'court-evening', level: 0.7, duty: 0.7 }, { kind: 'sfx', names: ['laugh', 'cup', 'flute-note'], perSecond: 0.12, near: 6, far: 28 }] }],
    voice: { talk: 1, range: 1.1 },
  },
};
const seedrows = {
  id: 'seedrows', name: 'the Seed Rows', blurb: 'the people of the trial plots, under the Hollow: they grow the grain and say, often, that the bread has none in it',
  share: { low: 0, middle: 14, high: 30 }, map: '#d9b86a',
  quarters: ['Stookfield', 'Sheafhurst', 'Gleanings', 'Headland', 'Furrow End', 'Tilthby', 'Swathe', 'Stubblemoor', 'Balkside', 'Drillworth', 'Emmerholt',
    'Einkorn Rise', 'Ryeburn', 'Durum Yard', 'Awnbury', 'Chaffside', 'Threshold', 'Fallowmere', 'Seedlip', 'Stake Row', 'Sicklebend'],
  tags: ['plots', 'grain', 'harvest'],
  look: SEEDROWS, people: PEOPLE_BY_REGION.seedrows,
  names: { NOTICES: REGION_NOTICES.seedrows, centreNames: ['{block} Crock Hall', 'The Seed Board, {block}', 'The {avenue} Crock Hall'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'knees · backs · walk in'], ['laundry', 'LAUNDRY', 'harvest week · two drums running'], ['laundry', 'LAUNDRY', 'knee pads washed free'], ['office', 'BLOCK OFFICE', 'the stake register'],
      ['cardroom', 'CARD ROOM', 'cards read aloud at 19:00'], ['tea', 'TEA DANCE', 'after harvest, Friday · lift your partner']],
    xl: [['baths', 3], ['reading', 2], ['workshops', 3], ['dancehall', 2]],
    l: [['seedroom', 7], ['lamprow', 2], ['stillroom', 1]],
    trades: ['stakes', 'stakes', 'greens', 'tea', 'mender', 'tailor', 'herbs', 'hatch', 'books'],
    court: [['stakeplot', 6], ['garden', 2], ['fountain', 1]],
    centre: 'crockhall', xlChance: 0.55,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 22], decks: [3, 6] },
  sound: {
    crowd: 0.8, kids: 0.8,
    add: [{ kind: 'sfx', names: ['brush'], perSecond: 0.05, near: 6, far: 24 }, { kind: 'chalk', level: 0.3 }],
  },
};
const givenback = {
  id: 'givenback', name: 'the Given-Back', blurb: 'the High-deck flats the bakers turned down, won in the second draw by people over ninety who never baked',
  share: { low: 0, middle: 0, high: 60 }, map: '#d6cfc0',
  quarters: ['Second Draw', 'Declined', 'Turned Down', 'Not Yet Thank You', 'Upstairs', 'Handed On', 'Spare Key Rise', 'Fifty-Ninth', 'Halfweight', 'Gentle Stair', 'Shawlby',
    'Lettinghurst', 'Slowcote', 'Late Lift', 'Warm Seat', 'Kindly Rise', 'Afternoon End', 'Pillowmere', 'Saidno', 'Offered Twice', 'Stillhere'],
  tags: ['upstairs', 'seconddraw', 'old'],
  look: GIVENBACK, people: PEOPLE_BY_REGION.givenback,
  names: { NOTICES: REGION_NOTICES.givenback, centreNames: ['{block} Crock Hall', 'The Quiet Bay, {block}', 'The {avenue} Crock Hall'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'bone days monthly · walk in'], ['clinic', 'CLINIC', 'the second clinic · knees and hearts'], ['tea', 'TEA DANCE', 'Sunday 15:00 · half a g · lifts encouraged'],
      ['notes', 'NOTE ROOM', 'the yearly notes come in here'], ['letters', 'LETTER ROOM', 'read aloud, not in a baker\'s voice'], ['choir', 'CHOIR ROOM', 'Mondays 15:00 · a tone lower, for our knees']],
    xl: [['baths', 3], ['dancehall', 3], ['reading', 3]],
    l: [['lamprow', 4], ['stillroom', 1], ['seedroom', 0.5]],
    trades: ['tea', 'herbs', 'mender', 'tailor', 'books', 'hatch', 'chairs', 'greens'],
    court: [['garden', 3], ['fountain', 2], ['ovenstone', 3]],
    centre: 'crockhall', xlChance: 0.7,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 22], decks: [4, 6] },
  sound: {
    crowd: 0.7, talk: 1.15, kids: 0.45, crockery: 1.2, reverb: { ring: 'room' },
    beds: { court: { as: 'terrace' } },
    voice: { pitch: 0.96, range: 1.05 },
  },
};

// ---- the drum
export const profile = {
  id: 'spelt', name: 'Spelt', row: 'Grain Row', kind: 'a maker drum', motto: 'Leave a spoon.',
  // Spelt is home: the title, the journal and the pause line say so, whether or not the player has opened another drum
  title: { kicker: 'Home: a maker drum on Grain Row', sub: 'Three nights at home' },
  titleSpawn: ['home', 1, 7.6],
  words: {
    centre: 'crock hall', theCentre: 'the crock hall', centres: 'crock halls', centreBoast: 'the Mill table free · bread you buy',
    centreToday: 'On the board today', centrePrompt: 'Ask the hall keeper', guest: 'wanderer',
    // The engine puts every drum's arrival under the home block, at Ring Two; the design says Station Ring Five, the tube
    // ring (KEYS.md). Ring Two is what the player's block cards say, so the station is that.
    station: 'Station Ring Two', stationSub: 'the slow line, the Since Two Board, the Spoon Desk',
    playerFrom: 'Spelt', friend: 'Marit Vell, at Chervil',
    leaveNote: 'Spelt will keep turning without you. Your room will be kept. Mostly.',
    somewhere: 'Somewhere at home in Spelt',
  },
  // an open maker drum: guest-right outright, a Margin and a third by the block's leave; no cooked halls (blocks eat at a
  // free Mill table), no Long Flight, no lent lids
  customs: ['guestRight', 'ledger'],
  // section 9's calendar. The whole day is two and a half hours early: lamps up 04:30 (over twenty minutes, warm then
  // white), down 21:00; the sunline's dawn 04:00 to 07:00, full noon to 13:00, dusk to 16:00. The capsule docks at 04:20.
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], after: 'another day', start: [1, 4.34], festive: 0, quiet: 0,
    lampsUp: 4.5, lampsDown: 21, dawn: [4, 7], dusk: [13, 16], sun: 1 },
  look: BASE_LOOK,
  people: PEOPLE,
  regions: [ovenside, settles, press, late, seedrows, givenback],
  // The home block's quarter, and the quarters section 9 sends the player to. Decks give the layer (16 + 6L); Pell's and
  // the Long Press keep the rings their design names (Five: j 8 or 9; Four: j 6 or 7).
  pinned: [
    { at: [0, 0, 3], region: 'settles', name: 'Washday' },             // Larkgarth (the design's decks 40 to 45; home is Ring Two, layer 0)
    { at: [0, 0, 8], region: 'ovenside', name: 'Ovenside' },           // the Baker's Arcade and Pell's, deck 17, Ring Five
    { at: [17, 0, 6], region: 'press', name: 'Galleyhurst' },          // the Long Press, decks 120 to 122, Ring Four
    { at: [5, 0, 3], region: 'late', name: 'Lamplate' },               // the late hall and Isaura's flat, deck 47
    { at: [54, 0, 3], region: 'seedrows', name: 'Stookfield' },        // Wenonah's flat, deck 344
    { at: [51, 0, 3], region: 'givenback', name: 'Second Draw' },      // the nearest Given-Back to home, High decks
    { at: [16, 12, 3], region: 'settles', name: 'Latchgate' },         // decks 115 to 120: the Boot Room, on deck 118 (docs/merrow-rows.md)
  ],
  named: [
    { at: [0, 0, 3], name: 'Larkgarth', avenue: 'Lark Brae', street: 'Couche Drill', hall: 'The Larkgarth Crock Hall', cook: 'Ysolde Kalnins',
      // section 8: Larkgarth Court has a stakeplot in the middle; its centre is a crock hall; its hatch is Lomas's, on the corner
      middle: 'stakeplot', centre: 'crockhall',
      dish: ['homecoming breakfast', 'For a wanderer home this week: a little of everything the hall makes, and the table stands while they eat.'] },
    { at: [16, 12, 3], name: 'Heelbury', xl: 'bootroom' },             // deck 118: the Boot Room (docs/merrow-rows.md)
    { at: [0, 1, 3], name: 'Couchebury' },                             // Dov's parents' block, Larkgarth's neighbour
  ],
  centreNames: ['{block} Crock Hall', 'The {avenue} Crock Hall', "{first}'s Crock Hall", 'The Crock Hall, {block}'],
  mix: { xlChance: 0.6 },
  plan: { courtHalf: [20, 24, 26], courtBack: [14, 20], decks: [2, 5] },
  chapters: [
    ['arrival', 'Home', 'Station Ring Two, Tuesday, twenty past four', 'start', 1, 4.34],
    ['home', 'Larkgarth', 'home: the crock hall, the court, free to wander', 'home', 1, 8],
    ['hollow', 'The trial plots', 'the Hollow at harvest, in your first week home', 'hollow', 1, 7.5],
  ],

  // ---- the station ring (section 8): three galleries of cab doors round a well, sack linen and before-dawn, the Since
  // Two Board where Chervil hangs its Ledger, lit low at 04:20 until the lamps come up
  station: {
    plan: 'gallery', decks: 3,
    pal: { main: '#2e3a4f', dark: '#1c1d22', wall: '#d6cfc0', dado: '#2e3a4f', vault: '#e8e2d4', brass: '#8d949a', yellow: '#d9b86a', floor: '#c8bfae', border: '#7d5630',
      edge: '#fff5e3', wood: '#b9a58a', col: '#2e3a4f', gallery: '#2e3a4f', letters: '#fff5e3', desk: '#7d5630', sky: '#efe8da', glowSky: '#ffe2b8', glowGround: '#8a7a60' },
    walls: { mat: 'plaster', tint: '#d6cfc0', dado: { h: 1.2, mat: 'tile', tint: '#2e3a4f' } },
    floor: { mat: 'terrazzo', tint: '#c8bfae', edge: '#fff5e3', border: '#7d5630' },
    lamp: { K: 3000, power: 0.85, kind: 'globe' },
    plants: ['fine', 'herbs'],
    sign: { text: 'Station Ring Two', sub: 'Spelt · the slow line · the Since Two Board · cabs' },
    notices: [
      { kind: 'board', title: 'SPELT · LEAVE A SPOON.', lines: ['SINCE TWO · LOAVES 22,480,000', 'PEOPLE 195,000,000 · MARGIN 5,000,000', 'BORN LAST YEAR 1,627,000 · DIED 1,625,000',
        'WANDERERS OUT TONIGHT 812,000 · HOME TODAY 2,658', 'GUESTS TONIGHT 398,000', 'DRUMS IN THE MOTHER 207 · PLOTS REAPED 241 OF 296', 'LAMPS UP 04:30'] },
      { kind: 'notice', text: 'Lamps up at 04:30. Yes. We know. Signed, the Late Clock.' },
      { kind: 'board', title: 'SPOONS', lines: ['Through the Gate first.', 'Then the strain library.', 'Then the mother.'] },
      { kind: 'poster', text: "Pell's", sub: 'deck 17 · Ovenside · the Baker\'s Arcade · follow the wanderers' },
      { kind: 'board', title: 'GUESTS', lines: ['Three nights', 'The Mill table is free', 'The Hollow, one hour a day', 'Bread at 04:30. Yes, 04:30.'] },
      { kind: 'notice', text: 'Home this morning? Hand lamps off when the lamps come up.' },
      { kind: 'poster', text: 'Leave a spoon.', sub: 'and take a heel for the road' },
    ],
    board: { title: 'Glide departures', from: 'from Spelt', lines: ['Grain Row and beyond', 'The quay lights are grain gold', 'The slow line: capsules at the tube ring'],
      read: ['A glass board of the whole Glide. On the pier under it, in chalk: LAMPS UP AT 04:30. YES. WE KNOW. SIGNED, THE LATE CLOCK.'] },
    capsule: { body: '#2e3a4f', band: '#d9b86a', number: 'SLOW LINE 12' },
    berths: { screen: 'glass' },
    desk: { name: 'The Spoon Desk', sign: 'Spoon Desk', signSub: 'guests · and a window marked HOME', prompt: 'Read the Spoon Desk',
      lines: ['Two windows under a crust-coloured board. Over one, GUESTS. Over the other, on a card in the clerk\'s hand: HOME.',
        'The HOME window: "Home. Sign the home book. Your table\'s behind you, in case you hadn\'t noticed. Your first week, you count as a guest in the Hollow: go whenever you like. Welcome back."',
        'The guest window, to a stranger off the same capsule: "Welcome to Spelt. Where did you sleep last. Then you\'re on guest-right, three nights in a Margin flat, and the Mill table\'s free in any block. Bread you buy, at half past four."'] },
    counter: { name: 'The ring counter', sign: 'Ring counter', signSub: 'malty broth · a crust to dip',
      lines: ['The counter\'s slate: BROTH · FREE · MALTY · A CRUST OF YESTERDAY\'S NIGHT LOAF TO DIP',
        'The keeper: "Broth and a crust. You dip it. Home, are you. Then you know you dip it."'] },
    lobby: { posters: [{ kind: 'poster', text: 'Spelt', sub: 'Leave a spoon.' }, { kind: 'notice', text: 'Lamps up 04:30 · down 21:00' }] },
    stop: { sub: 'the slow line, the Since Two Board, the Spoon Desk' },
  },

  // ---- the Hollow (src/drums/README.md "The Hollow", from section 7): the trial plots at harvest, in hollow.js
  hollow: HOLLOW,

  // ---- sound (src/drums/README.md "Sound", from section 2): an early drum, in bed by nine. Region beds are above.
  sound: {
    crowd: 0.85,
    voice: { talk: 0.8, range: 0.9 },
    // G mixolydian, a reel's mode: the homecoming breakfast's reel, the Settles' choir, the Late Clock's one flute
    music: { tonic: 'G', mode: 'mixolydian', tempo: [0.95, 1.05], mix: { flute: 1.2, pluck: 1.1, drum: 0.7, choir: 1.1 }, timbre: { flute: 'warm' }, wander: true,
      theme: [[67, 1], [71, 1], [74, 1], [71, 1], [72, 1], [74, 1], [76, 2], [77, 1], [76, 1], [74, 1], [72, 1], [71, 2], [67, 2],
        [69, 1], [71, 1], [72, 1], [74, 1], [76, 1], [74, 1], [72, 1], [71, 1], [69, 1], [67, 1], [65, 1], [69, 1], [67, 4]],
      themeChords: ['Dm', 'G', 'C', 'Dm', 'Em', 'G', 'C', 'Dm'] },
    layers: {
      // a bakery's night: oven doors, trays, loaves knocked on the bottom
      ovens: { kind: 'sfx', names: ['shutter', 'drum-tap', 'clunk', 'hatch'], perSecond: 0.16, near: 5, far: 30, hours: [1.5, 9.5] },
      // the hatch bell, once, at 04:30
      hatchbell: { kind: 'sfx', names: ['bell'], every: 30, hours: [4.5, 4.75] },
      presses: { kind: 'machine', machine: 'press', level: 0.45, lp: 900, hours: [8, 18] },
    },
    beds: {
      // the Hollow at harvest: sickles and stalks, children counting rows, and the reapers' song sung low in the morning
      'hollow-day': { kids: 0.7, add: [{ kind: 'sfx', names: ['scissors', 'brush'], perSecond: 0.22, near: 8, far: 40 }, { kind: 'music', cue: 'choir', level: 0.3, lp: 1400, duty: 0.4, hours: [5, 12] }] },
      'hollow-dusk': { kids: 0.3 },
      station: { crowd: 0.9 },
    },
    // in bed by nine: the drum goes quiet after the lamps go down
    at: [{ hours: [21.5, 4], crowd: 0.35, tunes: 0.3 }],
  },

  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
