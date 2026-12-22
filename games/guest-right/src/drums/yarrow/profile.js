// Yarrow, Herb Row: an open drum of the maker kind. "Make it twice." Everything here is data, from the design
// content/drums/yarrow.md (the ids the builders after this one use are in KEYS.md beside this file). Regions are in
// regions.js, looks in looks.js, the Hollow in hollow.js, word lists in content_city.js, people and places in
// content_world.js, the journal in content_journal.js, overheard talk in content_chatter.js.
import { BASE_LOOK, PEOPLE } from './looks.js';
import { REGIONS } from './regions.js';
import {
  BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES,
  BAND_LINES, STAIR_LINES, COURT_CARDS,
} from './content_city.js';
import { CAST, PLACES } from './content_world.js';
import { DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_journal.js';
import { CHATTER } from './content_chatter.js';
import { HOLLOW } from './hollow.js';

export const profile = {
  id: 'yarrow', name: 'Yarrow', row: 'Herb Row', kind: 'an open drum of the maker kind', motto: 'Make it twice.',
  title: { kicker: 'An open maker drum on Herb Row', sub: 'Three nights in Yarrow' },
  titleSpawn: ['home', 1, 13],
  words: {
    centre: 'rack', theCentre: 'the rack', centres: 'racks', centreBoast: 'facing the cook · guests eat free', centreToday: 'On the slate today',
    centrePrompt: 'Read the slate over the pass', guest: 'guest',
    // The engine puts every drum's glide platform under the home block, which is Ring Two (the design says Ring Seven,
    // under Kerfholt: KEYS.md). Ring Two is what the player's block cards say, so the station is that.
    station: 'Station Ring Two', stationSub: "the glide platform, the Ledger, the Visitors' Bench",
  },
  customs: ['guestRight', 'ledger', 'lids'],
  // section 9's calendar; the sunline at the standard Hollow level (section 7): lamps up 06:00 and fade 23:00 (section 2),
  // dawn 06:00 to 09:00, dusk 15:00 to 18:00. Off the glide at 09:50 on Tuesday.
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'the fourth morning'], after: 'another day', start: [1, 9 + 50 / 60], festive: 0, quiet: 0,
    lampsUp: 6, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },
  look: BASE_LOOK,
  people: PEOPLE,
  regions: REGIONS,
  // The home block's quarter, and the quarters the landmarks and section 9 send the player to (decks from the design:
  // layer = the deck's band of five or six; j = 2 x the ring, less one). Long Afternoon is the Idle Court's quarter.
  pinned: [
    { at: [0, 0, 3], region: 'sitters', name: 'Hollyshaw' },            // Kerfholt, decks 16 to 21
    { at: [7, 0, 6], region: 'schools', name: 'the School Quarter' },    // the court of first tries, deck 58; Nine, deck 61
    { at: [7, 7, 6], region: 'schools', name: 'Pencil Lane' },           // Tamsin's household, a quarter spinward
    { at: [4, 0, 3], region: 'yards', name: 'Lathe Yard' },              // the Yards nearest home
    { at: [1, 12, 3], region: 'bare', name: 'Bare Wall' },               // the Lending, Noor's hall
    { at: [1, -12, 3], region: 'knockdown', name: 'Pin Drift' },         // Bettany's quarter, next to line deck 63's hall
    { at: [26, 0, 6], region: 'sitters', name: 'Long Afternoon' },       // the Idle Court, decks 180 to 185
    { at: [51, 0, 3], region: 'oldbench', name: 'Taught Rise' },         // Aurelie's bench
  ],
  named: [
    { at: [0, 0, 3], name: 'Kerfholt', avenue: 'Holly Camber', street: 'Kerf Grain', hall: 'The Kerfholt Rack', cook: 'Zainab Gyamfi', centre: 'rack',
      dish: ['the long bowl', 'Twelve small things from the rack in one bowl. The block\'s own Nine, and it costs what the Mill table costs, which is nothing.'] },
  ],
  centreNames: ['The {block} Rack', 'The {avenue} Rack'],
  mix: { xlChance: 0.6 },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 6] },
  chapters: [
    ['arrival', 'Arrival', 'Station Ring Two, Tuesday morning', 'start', 1, 9 + 50 / 60],
    ['home', 'Kerfholt', "a Sitters' block in Hollyshaw: free to wander", 'home', 1, 13],
    ['hollow', 'The school lawns', 'the Hollow on test day', 'hollow', 2, 11],
  ],

  // ---- the station ring (section 8): a timber nave, gesso walls and a plank floor; the counter and the desk made of
  // second tries, every panel signed underneath; the Ledger and the Mark Board glowing over the platform
  station: {
    plan: 'nave',
    pal: { main: '#b08552', dark: '#5c4029', wall: '#e9e6dc', dado: '#55636b', vault: '#f6fbff', brass: '#c98a2b', floor: '#c9a46a', border: '#2f6fb5',
      edge: '#e8d9b0', wood: '#b08552', col: '#5c4029', gallery: '#5c4029', letters: '#f6fbff', desk: '#b08552', sky: '#f2f6fa', glowSky: '#eef3f8', glowGround: '#b8a07c' },
    walls: { mat: 'plaster', tint: '#e9e6dc', dado: { h: 1.2, mat: 'wood', tint: '#b08552' } },
    floor: { mat: 'planks', tint: '#c9a46a', edge: '#e8d9b0', border: '#2f6fb5' },
    ceiling: { mat: 'plaster', tint: '#f6fbff' },
    lamp: { K: 4000, power: 1.05, kind: 'globe' },
    plants: ['fine', 'fern'],
    sign: { text: 'Station Ring Two', sub: 'Yarrow · the glide platform · the Ledger · cabs' },
    notices: [
      { kind: 'board', title: 'The Mark Board', lines: ['YARROW · MAKE IT TWICE', 'First tries hung today 7,930', 'Second tries signed today 7,412', 'New marks today 1,870',
        'Test day tomorrow, school lawns'] },
      { kind: 'board', title: 'Guest-right in Yarrow', lines: ['Three nights', 'The rack in every block', 'An hour on the floor a day', 'Make it twice'] },
      'NEXT APPRENTICE DAWN: WEDNESDAY, THE FRONT WALL\'S THIRD',
      'THE COUNTER AND THE BENCH ARE SECOND TRIES · LOOK UNDERNEATH',
      'KNOCK-DOWN HALL: LINE DECK 63 · THE COURT OF FIRST TRIES: DECK 58',
    ],
    board: { title: 'Glide departures', from: 'from Yarrow', lines: ['Herb Row and beyond', 'Borage · Lovage · Tansy'],
      read: ['The Ledger, and under it the Mark Board in chalk-line blue: FIRST TRIES HUNG TODAY 7,930 · SECOND TRIES SIGNED TODAY 7,412 · NEW MARKS TODAY 1,870.'] },
    capsule: { body: '#2f6fb5', band: '#e9e6dc', number: 'CAR 3112' },
    berths: { screen: 'glass' },
    desk: { who: 'orrin', name: "The Visitors' Bench", sign: "Visitors' Bench", signSub: 'the ticket · the spoon · the Margin',
      lines: ['"Welcome to Yarrow. You\'re a guest: three nights, a Margin flat in Hollyshaw, the rack in your block, an hour on the floor a day. And this." A buff card on a string: THE GUEST\'S TICKET · ONE KITE\'S WORTH OF OFFCUTS · A BENCH IN PAVILION 57 · A PEG ON THE COURT OF FIRST TRIES, RAIL 22 · MAKE IT TWICE.',
        '"Everyone who visits makes something. Nobody makes you. Most people do."',
        '"Start at the Knock-down Hall, line deck 63. They have line to spare, and you should see where things end before you make one. Then the court on Apprentice Street. Then wherever you like."',
        '"If you\'d rather not make anything, the Idle Court on deck 180 will take the ticket off you and give you a hammock."',
        '"The cab knows all of it. Say where."'] },
    counter: { name: 'The ring counter', sign: 'Ring counter', signSub: 'broth · a rice ball · a first-try spoon',
      lines: ['The counter\'s card: BROTH, MADE TO NINE\'S RECIPE, WHICH IT ISN\'T · FREE · UNDER A LID · A FIRST-TRY SPOON WITH EVERY CUP',
        'The counter hand: "Keep the spoon. Read the handle." The handle\'s tag: SPOON · FIRST TRY · EFE, 14 · BOWL IS NOT IN THE MIDDLE.',
        'Another spoon in the jar: SPOON · FIRST TRY · DAGNY, 15 · TOO DEEP, SO IT IS A LADLE NOW.',
        'And another: SPOON · FIRST TRY · IOLO, 16 · LEFT-HANDED, AND I AM NOT.'] },
    stop: { sub: "the glide platform, the Ledger, the Visitors' Bench" },
  },

  // ---- the Hollow (src/drums/README.md "The Hollow", from section 7): the school lawns, in hollow.js
  hollow: HOLLOW,

  // ---- sound (src/drums/README.md "Sound", from section 2): work done carefully at the next door, voices bright in
  // heliox, bare workshops ringing. Region beds are on each region (regions.js).
  sound: {
    crowd: 0.9, bright: 0.12,
    reverb: { ring: 'room' },
    voice: { talk: 0.85, range: 1 },
    add: [{ kind: 'sfx', names: ['brush', 'drum-tap', 'pluck'], perSecond: 0.06, near: 8, far: 30, hours: [7, 21] }],
    // A in mixolydian, one flute up front; the theme is a phrase with a fault in its fourth bar, then the same phrase made
    // again and right: make it twice
    music: { tonic: 'A', mode: 'mixolydian', tempo: [0.9, 1], mix: { flute: 1.3, bell: 0.8, drum: 0.7 }, timbre: { flute: 'flute' }, wander: true,
      theme: [[69, 1], [71, 1], [73, 1], [76, 1], [74, 2], [73, 1], [71, 1], [69, 1], [71, 1], [73, 1], [72, 1], [71, 2], [null, 2],
        [69, 1], [71, 1], [73, 1], [76, 1], [74, 2], [73, 1], [71, 1], [69, 1], [71, 1], [73, 1], [74, 1], [76, 1], [73, 1], [69, 2]],
      themeChords: ['Dm', 'G', 'Dm', 'Am', 'Dm', 'G', 'C', 'Dm'] },
    layers: {
      kites: { kind: 'wind', character: 'breeze', level: 0.35, lp: 1600 },
      lawnplay: { kind: 'sfx', names: ['kite-snap', 'cheer', 'ball-throw', 'laugh'], perSecond: 0.12, near: 20, far: 80 },
    },
    beds: {
      // the Hollow: kites, children, a judge's whistle far off on test day
      'hollow-day': { kids: 1.3, add: ['kites', 'lawnplay'] },
      'hollow-dusk': { kids: 0.6, add: ['kites'] },
      'hollow-night': { kids: 0, talk: 0.2 },
      station: { crowd: 1, talk: 1 },
    },
  },

  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
