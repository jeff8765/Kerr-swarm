// Sloe, Hedge Row: an open wood drum. "Listen." Everything here is data, from the design content/drums/sloe.md (the
// ids the builders after this one use are in KEYS.md beside this file). Looks are in looks.js, the word lists in
// content_city.js, people, places and sayings in content_world.js and content_chatter.js.
import { BASE_LOOK, HUSHED, WOODTABLE, UNSIGNED, MILL, NIGHT, TALKING, PEOPLE, PEOPLE_BY_REGION } from './looks.js';
import {
  BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, STREET_FIRST_HUSHED, STREET_FIRST_NIGHT, STREET_FIRST_UNSIGNED, STREET_FIRST_MILL,
  FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, REGION_NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
} from './content_city.js';
import { CAST, PLACES, DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_world.js';
import { CHATTER } from './content_chatter.js';
import { HOLLOW } from './hollow.js';

// ---- the regions (section 3): ids exactly as the design gives them
const hushed = {
  id: 'hushed', name: 'the hushed quarters', blurb: 'signed in full: felt arcades, silent halls, a small dim wood in every court',
  share: { low: 8, middle: 34, high: 40 }, map: '#7f8f7a',
  quarters: ['Hush', 'Yewfall', 'Twelve Yews', 'Long Rake', 'Paleholt', 'Slatehurst', 'Underbough', 'Birchdim', 'Lichen Lees', 'Soft Ride', 'Greyshaw',
    'Mossbank', 'Needlebed', 'Grit Rings', 'Whitestem', 'Darkleaf', 'Pale Ride', 'Sapwood', 'Stemfield', 'Yewbank', 'Hushing Lees', 'Old Stems'],
  tags: ['hush', 'quiet', 'wood'],
  look: HUSHED, people: PEOPLE_BY_REGION.hushed,
  names: { STREET_FIRST: STREET_FIRST_HUSHED, NOTICES: REGION_NOTICES.hushed,
    centreNames: ['The {block} Hall', 'The Silent Hall, {block}', 'The {avenue} Hall', 'Spoons Only, {block}'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'children may talk in the clinic · so may you'], ['office', 'BLOCK OFFICE', 'the court clerk · the minutes, in chalk'],
      ['talkroom', 'THE SPEAKING ROOM', 'two doors · shut both · then talk'], ['laundry', 'LAUNDRY', 'the night price from one · the drums have not signed'],
      ['letters', 'READING ROOM', 'read in silence · letters read aloud next door'], ['nursery', 'THE WARM FLOOR', 'day nursery · we have not signed']],
    xl: { low: [['school', 3], ['baths', 2], ['reading', 3]], middle: [['school', 2], ['baths', 2], ['reading', 3]], high: [['reading', 3], ['baths', 2], ['talkhouse', 0.3]] },
    l: [['dimwood', 4], ['listening', 3], ['stillroom', 2]],
    trades: ['slates', 'slates', 'soles', 'tea', 'herbs', 'baker', 'larder', 'greens', 'mender', 'books', 'second', 'felt', 'haircut'],
    court: [['grove', 7], ['slateboard', 2], ['garden', 1]],
    centre: 'hushhall', xlChance: 0.5,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [18, 24], decks: [3, 6] },
  sound: {
    crowd: 0.12, talk: 0.06, kids: 0.25, tunes: 0, bright: -0.3, reverb: 'felt', surface: 'felt',
    add: [{ kind: 'chalk', level: 0.8 }, { kind: 'sfx', names: ['brush'], every: 5, hours: [6, 7] }, { kind: 'sfx', names: ['brush'], every: 5, hours: [21, 23] },
      { kind: 'sfx', names: ['lid-down', 'cup'], every: 9, near: 6, far: 25 }],
    beds: { hall: { crowd: 0.2, talk: 0 }, court: { as: 'quiet' } },
    voice: { talk: 0.08, range: 0.7 },
  },
};
const woodtable = {
  id: 'woodtable', name: 'the wood-and-table quarters', blurb: 'signed for the wood only: families, prams, a hall with a quiet end and a loud end',
  share: { low: 38, middle: 30, high: 15 }, map: '#8a8fb0',
  quarters: ['Barkwalk', 'Linden Lees', 'Alderbank', 'Hollytree', 'Fernhurst', 'Brackendale', 'Two Tables', 'Halfway Wood', 'Copsewell', 'Maplestead', 'Ivydene',
    'Acorn Shaw', "Wood's Edge", 'Rowan Ride', 'Hazelton', 'Elderbank', 'Briarfield', 'Pinewood Steps', 'Aspen Lees', 'Clover Shaw', 'Coppice Green', 'Lime Lees'],
  tags: ['families', 'table', 'wood'],
  look: WOODTABLE, people: PEOPLE_BY_REGION.woodtable,
  names: { NOTICES: REGION_NOTICES.woodtable, centreNames: ['The {block} Table', "{first}'s Two Ends", 'The {avenue} Table', 'The Two Ends, {block}'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'walk in · prams in the berth'], ['nursery', 'THE WARM FLOOR', 'day nursery · we tried signing, for a morning'],
      ['choir', 'CHOIR ROOM', 'Tuesdays and Thursdays · eleven voices'], ['laundry', 'LAUNDRY', 'odd socks in the basket'],
      ['toys', 'TOYS ON LOAN', 'felt pieces · chalk · pram wheels'], ['office', 'BLOCK OFFICE', 'the court clerk · sits out loud'],
      ['talkroom', 'THE QUIET ROOM', 'two doors · for being quiet somewhere else']],
    xl: { low: [['school', 4], ['playhall', 2], ['baths', 2], ['market', 2], ['feltmill', 1], ['bandhall', 0.5]], middle: [['school', 3], ['playhall', 2], ['baths', 2], ['market', 2]], high: [['school', 2], ['baths', 2], ['market', 2]] },
    l: [['cradle', 2], ['naming', 2], ['dimwood', 3], ['listening', 1]],
    trades: ['baker', 'greens', 'noodles', 'tea', 'larder', 'mender', 'tailor', 'toys', 'second', 'crocks', 'laundry', 'soles', 'slates'],
    sometimes: [{ chance: 0.1, trade: 'hornwright' }],
    court: [['grove', 3], ['games', 2], ['slateboard', 1]],
    centre: 'halfhall', xlChance: 0.6,
  },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [3, 6] },
  sound: {
    crowd: 0.8, kids: 1.4, reverb: { ring: 'room' },
    beds: { arcade: { level: 0.6 }, hall: { crowd: 0.9 } },
    at: [{ hours: [19.5, 21], days: ['Thursday'], add: [{ kind: 'music', cue: 'choir', level: 0.55, lp: 1800 }] }],
  },
};
const unsigned = {
  id: 'unsigned', name: 'the unsigned quarters', blurb: 'never signed: round the Din and the stations, brass and vermilion, band night every Friday',
  share: { low: 24, middle: 5, high: 0 }, map: '#c06a4e',
  quarters: ['Brassgate', 'Trestles', 'Bellowside', 'Slide End', 'Hornfield', 'Loud End', 'Open Doors', 'Tubaside', 'Vermilion', 'Fanfare', 'Quayward',
    'Clatter', 'Never Signed', 'Earlies', 'Drumhead', 'Gallery Steps', 'Painted Ceiling', 'Banner Yard', 'Lining Lane', 'Coats Out', 'Scoreboard', 'Platform Nine'],
  tags: ['loud', 'horns', 'din'],
  look: UNSIGNED, people: PEOPLE_BY_REGION.unsigned,
  names: { STREET_FIRST: STREET_FIRST_UNSIGNED, NOTICES: REGION_NOTICES.unsigned, centreNames: ['The Loud Table, {block}', "{first}'s Loud Table", 'The {avenue} Table'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'walk in · talk as loud as you like'], ['office', 'BLOCK OFFICE', 'the court sits out loud'], ['laundry', 'LAUNDRY', 'the night price after eleven'],
      ['choir', 'CHOIR ROOM', 'every evening · horns welcome'], ['nursery', 'THE WARM FLOOR', 'day nursery · never signed'], ['worlds', 'WORLD ROOM', 'slow worlds · loud ones too']],
    xl: [['bandhall', 6], ['theatre', 2], ['inn', 2], ['playhall', 1]],
    l: [['square', 3], ['naming', 1], ['lamprow', 2]],
    trades: ['noodles', 'tea', 'hornwright', 'hornwright', 'baker', 'greens', 'second', 'laundry', 'mender', 'barber', 'slates'],
    court: [['bandstand', 3], ['hornstand', 2], ['market', 1]],
    centre: 'loudtable', xlChance: 0.7,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [2, 4] },
  sound: {
    crowd: 1.4, bright: 0.2, own: true, reverb: { felt: 'ring' }, surface: { felt: 'wood' },
    add: [{ kind: 'music', cue: 'court-evening', level: 0.7, duty: 0.6, hours: [17, 23] }, { kind: 'sfx', names: ['applause', 'laugh', 'shutter'], perSecond: 0.12, near: 6, far: 30 }],
    beds: { court: { as: 'feast' } },
    at: [{ days: ['Friday'], hours: [20, 1], add: ['horns', { kind: 'sfx', names: ['drum-tap', 'cheer'], perSecond: 0.2 }] }],
    voice: { talk: 1, range: 1.15 },
  },
};
const mill = {
  id: 'mill', name: 'the mill quarters', blurb: 'signed for the wood only: where the felt, the slates and the chalk are made, loudly',
  share: { low: 18, middle: 14, high: 0 }, map: '#8e949a',
  quarters: ['Feltmill', 'Carding', 'Needlepunch', 'Slate Press', 'Chalkworks', 'Bale End', 'Fibre Lees', 'the Pressings', 'Lime Pans', 'Batting', 'Wadding',
    'Baffle Yard', 'Matting', 'Corkworks', 'Soleworks', 'Framers', 'Letterers', 'Rollers', 'Steam Lane', 'Drying Lofts', 'Offcut Yard', 'Second Shift'],
  tags: ['works', 'felt', 'loud'],
  look: MILL, people: PEOPLE_BY_REGION.mill,
  names: { STREET_FIRST: STREET_FIRST_MILL, NOTICES: REGION_NOTICES.mill, centreNames: ['{block} Canteen', 'The {street} Canteen', 'All Hours, {block}'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'ears and hands · tests on Thursday'], ['office', 'BLOCK OFFICE', 'orders · shifts · the court'], ['laundry', 'LAUNDRY', 'aprons by the kilo'],
      ['nursery', 'THE WARM FLOOR', 'day nursery · by shift'], ['dayroom', 'DAY ROOM', "second shift's children, quietly"]],
    xl: [['feltmill', 8], ['workshops', 2], ['baths', 1], ['school', 1]],
    l: [['daydark', 5], ['studio', 4]],
    trades: ['noodles', 'tea', 'baker', 'laundry', 'mender', 'soles', 'slates', 'larder', 'second'],
    sometimes: [{ chance: 0.33, trade: 'hornwright' }],
    court: [['market', 3], ['tables', 2], ['slateboard', 1]],
    centre: 'halfhall', xlChance: 0.75,
  },
  plan: { courtHalf: [18, 20, 22], courtBack: [12, 16], decks: [2, 3] },
  sound: {
    crowd: 1.0, reverb: { ring: 'hall', felt: 'hall' }, surface: { felt: 'stone' },
    add: [{ kind: 'machine', machine: 'loom', count: 6, level: 0.7 }, { kind: 'sfx', names: ['gong'], every: 4, hours: [6, 6.1] }, { kind: 'sfx', names: ['gong'], every: 4, hours: [18, 18.1] },
      { kind: 'sfx', names: ['shutter', 'brush', 'scissors'], perSecond: 0.15 }],
    beds: { shop: { crowd: 1.4 } },
  },
};
const night = {
  id: 'night', name: 'the night quarters', blurb: 'signed in full, for the sleep: shutters by day, breakfast at eight at night',
  share: { low: 12, middle: 12, high: 5 }, map: '#3e4a52',
  quarters: ['Lampnight', 'Shutterside', 'Day Dark', 'Late Table', 'Changeover', 'Dimlight', 'Turnabout', 'Backshift', 'Last Train', 'First Train', 'Nightwater',
    'Pumpward', 'Blinds', 'Lull', 'Low Lamps', 'Hush by Day', 'Drawn Curtains', 'Sleepwell', 'Doorshut', 'Overnight', 'Eight at Night', 'Quarter Past'],
  tags: ['nightshift', 'sleep', 'quiet'],
  look: NIGHT, people: PEOPLE_BY_REGION.night,
  // half the lamps off by day while the quarter sleeps; fully up from 20:00, its morning, until 08:00 (sections 2 and 3)
  lamps: [{ from: 8, to: 20, level: 0.35 }, { from: 20, to: 8, level: 1 }],
  names: { STREET_FIRST: STREET_FIRST_NIGHT, NOTICES: REGION_NOTICES.night, centreNames: ['The {block} Night Hall', 'The Late Table, {block}', 'The {avenue} Hall'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'night bell answered from 4·2'], ['dayroom', 'DAY ROOM', 'children minded 15:00 to 17:00'], ['laundry', 'LAUNDRY', 'awake at the night price'],
      ['office', 'BLOCK OFFICE', 'opens at 18:00'], ['talkroom', 'THE SPEAKING ROOM', 'two doors · the sleepers are above']],
    xl: [['baths', 3], ['school', 2]],
    l: [['daydark', 8], ['stillroom', 2]],
    trades: ['tea', 'baker', 'noodles', 'laundry', 'larder', 'mender', 'slates', 'soles'],
    court: [['grove', 4], ['garden', 1]],
    centre: 'hushhall', xlChance: 0.45,
  },
  plan: { courtHalf: [20, 24], courtBack: [14, 20], decks: [2, 4] },
  sound: {
    reverb: 'felt', surface: 'felt', tunes: 0,
    at: [{ hours: [8, 20], crowd: 0.08, kids: 0.1, beds: { arcade: 'quiet', court: 'flat' } },
      { hours: [20, 8], crowd: 0.45, add: [{ kind: 'sfx', names: ['cup', 'lid-down', 'pour'], every: 6, near: 5, far: 20 }] }],
    voice: { talk: 0.5, range: 0.8 },
  },
};
const talking = {
  id: 'talking', name: 'the talking High', blurb: 'signed once, then took their names off: elders, lemon trees, tea all afternoon',
  share: { low: 0, middle: 5, high: 40 }, map: '#b8a4c8',
  quarters: ['Long Tea', 'Chatterbank', 'Natter Lees', 'Twice Told', 'Long Story', 'A Full Answer', 'Small Talk', 'Last Word', 'Say So', 'Out Loud', 'Sixty Years',
    'Telling', 'Late Voices', 'Old Rakes', 'Retold', 'Afterwards', 'Talkback', 'Aloud', 'Overheard', 'Hearsay', 'Good Morning', 'Bright Corner'],
  tags: ['elders', 'talk', 'tea'],
  look: TALKING, people: PEOPLE_BY_REGION.talking,
  names: { NOTICES: REGION_NOTICES.talking, centreNames: ['The Long Tea, {block}', "{first}'s Long Tea", 'The {avenue} Tea Table'] },
  mix: {
    rooms: [['clinic', 'CLINIC', 'bone days monthly · hearing tests on asking'], ['tea', 'TEA DANCE', 'Thursday at four · half a g'], ['letters', 'LETTER ROOM', 'read aloud, at length'],
      ['notes', 'NOTE ROOM', 'the yearly notes come in here'], ['worlds', 'WORLD ROOM', 'slow worlds · the grandchildren call'], ['office', 'BLOCK OFFICE', 'the High lot · decade tickets']],
    xl: [['talkhouse', 7], ['dancehall', 2], ['reading', 2], ['baths', 1]],
    l: [['lamprow', 2], ['square', 3], ['studio', 1]],
    trades: ['tea', 'tea', 'baker', 'herbs', 'books', 'lamps', 'mender', 'chairs', 'second', 'greens'],
    court: [['garden', 3], ['tables', 2], ['fountain', 1]],
    centre: 'longtea', xlChance: 0.75,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 22], decks: [4, 6] },
  sound: {
    crowd: 1.3, talk: 1.4, crockery: 1.3, reverb: { ring: 'room' },
    add: [{ kind: 'music', cue: 'busker', level: 0.35, duty: 0.5, hours: [17, 19] }],
    beds: { court: { as: 'terrace' }, hall: { crowd: 1.3 } },
    voice: { talk: 1, range: 1.1, pitch: 0.97 },
  },
};

// ---- the drum
export const profile = {
  id: 'sloe', name: 'Sloe', row: 'Hedge Row', kind: 'an open wood drum', motto: 'Listen.',
  title: { kicker: 'An open wood drum on Hedge Row', sub: 'Three nights in Sloe' },
  titleSpawn: ['home', 1, 12.5],
  words: {
    centre: 'hall', theCentre: 'the hall', centres: 'halls', centreBoast: 'guests eat free', centreToday: 'On the slate today',
    centrePrompt: 'Read the slate at the pass', guest: 'wanderer',
    // The engine puts every drum's glide platform at the same place, under the home block, which is Ring Two (the design
    // says Ring Four, straight under Rowanfall: KEYS.md). Ring Two is what the player's block cards say, so the station is that.
    station: 'Station Ring Two', stationSub: 'the glide platform, the Slate, the guest desk',
  },
  customs: ['halls', 'guestRight', 'ledger'],
  // section 9's calendar; the sunline at a third (section 7): lamps up 07:00, dawn 07:00 to 10:00, dusk 16:00 to 19:00, lamps fade 23:30
  clock: { days: ['Thursday', 'Friday', 'Saturday', 'the fourth morning'], after: 'another day', start: [1, 10], festive: 0, quiet: 0,
    lampsUp: 7, lampsDown: 23.5, dawn: [7, 10], dusk: [16, 19], sun: 0.34 },
  look: BASE_LOOK,
  people: PEOPLE,
  regions: [hushed, woodtable, unsigned, mill, night, talking],
  // The home block's quarter, and the quarters section 9 sends the player to (their decks from the design; i from the
  // landmark's theta where it has one: i = theta / 2pi x the layer's blocks round).
  pinned: [
    { at: [0, 0, 3], region: 'woodtable', name: 'Linden Lees' },       // Rowanfall, decks 16 to 21
    { at: [6, 0, 3], region: 'mill', name: 'Rollers' },                // decks 52 to 57, the nearest hornwright from Rowanfall
    { at: [4, 27, 4], region: 'unsigned', name: 'Bellowside' },        // the Din, deck 44, Ring Three, theta 2.0
    { at: [17, -7, 8], region: 'hushed', name: 'Hush' },               // Hush, deck 121, Ring Five, theta -0.6
    { at: [1, 17, 10], region: 'night', name: 'Pumpward' },            // on the way to the Pump Hall, Ring Six, theta 1.2
    { at: [54, 0, 3], region: 'talking', name: 'Old Rakes' },          // Aud's flat, 352·9
  ],
  named: [
    { at: [0, 0, 3], name: 'Rowanfall', avenue: 'Moss Drove', street: 'Cork Snicket', hall: 'The Rowanfall Table', cook: 'Carys Oyama',
      // section 8: a small grove of birches and a yew at one end of the court, tables at the other; the hall has two ends
      middle: 'grove', centre: 'halfhall',
      dish: ['wild garlic noodles', 'The garlic grows under the yews in the Hollow. Cut wide, tossed hot, lidded at once.'] },
  ],
  centreNames: ['The {block} Table', 'The {block} Hall'],
  mix: { xlChance: 0.55 },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 6] },
  chapters: [
    ['arrival', 'Arrival', 'Station Ring Two, Thursday morning', 'start', 1, 10],
    ['home', 'Rowanfall', 'a wood-and-table block: free to wander', 'home', 1, 14.5],
    ['hollow', 'The silent wood', 'the Hollow at noon: walk it silent', 'hollow', 1, 12],
    ['friday', 'Friday', 'five in the morning: the Pump Hall changes at six, and the Din plays tonight', 'home-lobby', 2, 4.75],
    ['saturday', 'Saturday', 'Old Rakes at ten, the count at three, the naming at five', 'home', 3, 9.25],
    ['fourth', 'The fourth morning', 'a card under the door, and the glide at nine', 'home', 4, 6.6],
  ],
  // the story (story.js): where the cast are on the days that matter, and where everybody else drifts
  castDays: {
    aud: [{ day: 1, from: 6, to: 18, place: 'sloe-wood-yews' }, { day: 2, from: 6, to: 18, place: 'sloe-wood-yews' }, { day: 2, from: 19.8, to: 23.5, place: 'sloe-horns-doors' },
      { day: 3, from: 6, to: 13.5, place: 'sloe-audflat' }, { day: 4, from: 6, to: 18, place: 'sloe-wood-yews' }],
    nkosi: [{ day: 2, from: 19.5, to: 24, place: 'sloe-horns' }],
    goran: [{ day: 1, from: 21.9, to: 24, place: 'sloe-pumps-desk' }, { day: 2, from: 0, to: 6.6, place: 'sloe-pumps-desk' }, { day: 2, from: 21.9, to: 24, place: 'sloe-pumps-desk' }, { day: 3, from: 0, to: 6.6, place: 'sloe-pumps-desk' }],
    yrsa: [{ day: 2, from: 6.8, to: 9.5, place: 'sloe-hush-hall' }, { day: 3, from: 6.8, to: 9.5, place: 'sloe-hush-hall' }, { day: 3, from: 14.5, to: 16.5, place: 'sloe-slate-counts' }],
    dilys: [{ day: 1, from: 12.3, to: 14.6, place: 'sloe-halfhall' }, { day: 3, from: 14.5, to: 16.3, place: 'sloe-slate-counts' }, { day: 3, from: 16.7, to: 18.5, place: 'court' }],
    pim: [{ day: 1, from: 12.3, to: 14.6, place: 'sloe-halfhall' }, { day: 3, from: 14.5, to: 16.3, place: 'sloe-slate-counts' }, { day: 3, from: 16.7, to: 18.5, place: 'court' }],
  },
  magnets: [
    { day: 1, from: 12.4, to: 14.4, place: 'sloe-halfhall', k: 0.4 },
    { day: 2, from: 19.6, to: 23.4, place: 'sloe-horns', k: 0.5 },
    { day: 3, from: 14.4, to: 15.9, place: 'sloe-slate-counts', k: 0.6 },
    { day: 3, from: 16.8, to: 18.1, place: 'court', k: 0.45 },
  ],
  ending: {
    left: [
      'The glide at nine, and the slow line after.',
      'A few hours out, Sloe was one dusty blue quay light among thousands.',
      'Somewhere behind you a woman was raking a pattern nobody would ask to see, and forty horns were asleep in a stair cupboard.',
    ],
    stayed: [
      'You stayed.',
      'Carys put you at the pass, at the loud end first. After a month she let you take the lids down the quiet end, and nobody heard you do it.',
      'On Saturdays you chalk one line on the Long Slate. The washers have kept two of them.',
    ],
    leftSub: 'The glide leaves at nine. Nobody is counting, and nobody says so.',
    stayedSub: 'As long as you cook, at either end',
  },
  thanks: 'To every hall that lends a stranger a slate, and to everyone who reads it',

  // ---- the station ring (section 8): a tall well with cab galleries round it, birch and slate, loud like any station
  station: {
    plan: 'gallery', decks: 2,
    pal: { main: '#2e3438', dark: '#1f2230', wall: '#dcdccf', dado: '#2e3438', vault: '#cfcfc2', brass: '#8a8a7a', floor: '#c9c4b4', border: '#4a4f6b',
      edge: '#eceae0', wood: '#5f5044', col: '#2f3d36', gallery: '#2f3d36', letters: '#eceae0', desk: '#2e3438', sky: '#e6eaee', glowSky: '#dde4ea', glowGround: '#8a8a80' },
    walls: { mat: 'plaster', tint: '#dcdccf', dado: { h: 1.25, mat: 'slate', tint: '#2e3438' } },
    floor: { mat: 'terrazzo', tint: '#c9c4b4', edge: '#eceae0', border: '#4a4f6b' },
    lamp: { K: 3300, power: 1, kind: 'globe' },
    plants: ['fern', 'fine'],
    sign: { text: 'Station Ring Two', sub: 'Sloe · the glide platform · the Slate · cabs' },
    notices: [
      { kind: 'board', title: 'Where you may talk', lines: ['Everywhere, except:', 'the Hollow', 'the hushed halls at meals', 'the hushed woods and arcades', 'the day-dark rooms'] },
      { kind: 'board', title: 'The wood', lines: ['Open 07:00 to 23:00', 'to anyone who walks it silent.', 'The shore is for residents.', 'You are welcome.'] },
      'THE SLATE IS CHALKED AT 06:30 AND 18:00',
      'TALKING RIDE: SEE THE LONG SLATE',
      'GUESTS: LENT SLATES AT EVERY GUEST DESK',
    ],
    board: { title: 'Glide departures', from: 'from Sloe', lines: ['Hedge Row and beyond', 'The quay lights are the blue of the fruit'],
      read: ['A glass board of the whole Glide. Under it somebody has chalked the next three cars on a slate, in case.'] },
    capsule: { body: '#4a4f6b', band: '#dcdccf', number: 'CAR 2207' },
    berths: { screen: 'glass' },
    desk: { who: 'femke', name: 'Guest desk', sign: 'Guest desk', signSub: 'slates lent · keys · the Margin',
      lines: ['"Welcome to Sloe. Yes, we talk. You are hearing me do it."', '"Slate, chalk, key. The slate is lent. The chalk is yours. The key is ours."',
        '"Straight up from here, deck twenty. If you hear shouting it is the loud end of the hall. If you hear nothing it is the quiet end. Both are dinner."'],
      // the sign-in and Femke's talk are story_station.js's (a prompt that is a function is never taken for a shop's own)
      prompt: (g) => (g.flags && g.flags['sloe.signed'] ? 'Talk to Femke at the guest desk' : 'Sign in at the guest desk'),
      onUse: (g) => (g.story && g.story.talk ? g.story.talk('femke') : null) },
    counter: { name: 'The ring counter', sign: 'Ring counter', signSub: 'broth · a rice ball · a stick of chalk',
      lines: ['The counter\'s slate: BROTH · FREE · BARELY SEASONED, ON PURPOSE · A STICK OF CHALK WITH EVERY CUP · TALK IF YOU LIKE, THIS IS A STATION',
        'The keeper, to anyone who whispers: "You can talk here. It\'s a station. Have a rice ball."'],
      prompt: (g) => (g.flags && g.flags['sloe.counter'] ? 'Another cup at the ring counter' : 'A cup of broth at the ring counter'),
      onUse: (g) => (g.story && g.story.sloeCounter ? g.story.sloeCounter(g) : null) },
    stop: { sub: 'the glide platform, the Slate, the guest desk' },
  },

  // ---- the Hollow (src/drums/README.md "The Hollow", from section 7): the silent wood, in hollow.js
  hollow: HOLLOW,

  // ---- sound (src/drums/README.md "Sound", from section 2): a drum that talks at home, in its shops, on its platforms and
  // in its mills; silent in its woods and at some of its breakfasts. Region beds are on each region above.
  sound: {
    crowd: 0.75, bright: -0.1,
    voice: { talk: 0.6, range: 0.85 },
    music: { tonic: 'E', mode: 'aeolian', tempo: [0.8, 0.9], mix: { drum: 0.3, bell: 1.2, flute: 1.1 }, timbre: { flute: 'soft' }, wander: false,
      // the drum's tune, in E aeolian: eight bars of four beats
      theme: [[64, 2], [67, 1], [69, 1], [71, 3], [null, 1], [69, 1], [67, 1], [64, 2], [62, 2], [64, 2], [67, 2], [69, 1], [71, 1], [72, 2], [71, 2], [69, 3], [67, 1], [64, 4]],
      themeChords: ['Dm', 'Dm', 'G', 'C', 'F', 'F', 'G', 'Dm'] },
    layers: {
      pumps: { kind: 'machine', machine: 'pump', level: 0.25, lp: 400 },
      horns: { kind: 'calls', notes: [45, 52, 57, 61], every: 2, count: 8, length: 3 },
    },
    beds: {
      // the Hollow: no voices at all, footsteps on bark, a cup, and very far off the pumps
      'hollow-day': { talk: 0, kids: 0.15, tunes: 0, add: ['pumps'] },
      'hollow-dusk': { talk: 0, kids: 0, tunes: 0, add: ['pumps'] },
      'hollow-night': { talk: 0, kids: 0, tunes: 0, add: ['pumps'] },
      // the station ring signed nothing
      station: { crowd: 1, talk: 1 },
    },
  },

  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
