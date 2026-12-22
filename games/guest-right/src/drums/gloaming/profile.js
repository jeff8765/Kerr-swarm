// Gloaming, a fair drum on Weather Row (content/drums/gloaming.md). A drum that paints its dusk: from five to eight
// every evening three hours of colour are played once on the sunline, and nine people in ten are somewhere else.
// Fields as in src/drums/README.md. Regions are in regions.js, the Hollow in hollow.js, the painted dusk in sunline.js.
import { BASE_LOOK, PEOPLE } from './looks.js';
import {
  BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST,
  FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
} from './content_city.js';
import { CAST, PLACES, DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_world.js';
import { CHATTER } from './content_chatter.js';
import { HOLLOW } from './hollow.js';
import { REGIONS } from './regions.js';

// The Dusk Board's text, exactly as section 8 gives it, by day (and on day four before seven, last night's line).
const PEOPLE_LINE = 'PEOPLE 195,200,000 · MARGIN 4,800,000 · GUESTS TONIGHT 401,340';
function duskBoard(day, hours) {
  if (day === 4 && hours < 7) return ["TONIGHT'S DUSK", 'LAST NIGHT · SEFA · FIRST DUSK', 'ENDED ON PLAIN', 'SILENCE 7:40 (THE SCOREBOOK)', 'RETURNED THIS YEAR SO FAR: 2.34 A HEAD', PEOPLE_LINE];
  if (hours < 12 && day > 1) return ["TONIGHT'S DUSK", 'THE NAME GOES UP BY NOON', 'LAWNS: BY THE EVENING DRAW', 'GUESTS: THE BACK WALL RAIL, TIER 2, FREE', PEOPLE_LINE];
  const rows = {
    1: ['HESK', 'FROM FIVE. ENDS ON GREEN.', 'SEATS: SOLD. TOP BID 41.00', '2.31'],
    2: ['UDE', 'FROM FIVE. ENDS ON GOLD.', 'SEATS: SOLD. TOP BID 18.50', '2.32'],
    3: ['SEFA · FIRST DUSK', 'FROM FIVE. ENDS ON PLAIN.', 'SEATS FROM 0.40', '2.33'],
  }[day] || ['ILUNGA', 'FROM FIVE. ENDS ON ROSE.', 'SEATS: SOLD', '2.34'];
  return ["TONIGHT'S DUSK", rows[0], rows[1], rows[2], 'LAWNS: BY THE EVENING DRAW', 'GUESTS: THE BACK WALL RAIL, TIER 2, FREE',
    'RETURNED THIS YEAR SO FAR: ' + rows[3] + ' A HEAD', PEOPLE_LINE];
}

export const profile = {
  id: 'gloaming', name: 'Gloaming', row: 'Weather Row', kind: 'a fair drum', motto: 'Earn the dusk.',
  title: { kicker: 'A fair drum on Weather Row', sub: 'Three nights in Gloaming' },
  // the title stands on the First Mirror at a quarter past six on the first evening: Hesk's dusk at its cold white
  titleSpawn: ['hollow', 1, 18.25],
  words: {
    centre: 'supper hall', theCentre: 'the supper hall', centres: 'supper halls', centreBoast: 'the Mill table is free',
    centreToday: 'On the Mill table today', centrePrompt: 'Read the card at the hatch', guest: 'guest',
    station: 'Station Ring Two', stationSub: 'the glide platform, the Dusk Board, the Guest Rail',
  },
  // the Dusk Board stands in for the Ledger (section 8); halls here are open to all, and say so on their own cards
  customs: ['guestRight'],
  // four days, Tuesday to Friday (section 9). Noon from ten till five, an hour longer than the row (section 2): plain
  // dawn 07:00 to 10:00, the painted dusk 17:00 to 20:00, lamp-night from eight; the lamps fade to night at half eleven
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], after: 'another day', start: [1, 9.333], festive: 0, quiet: 0,
    lampsUp: 7, lampsDown: 23.5, dawn: [7, 10], dusk: [17, 20], sun: 1 },
  look: BASE_LOOK,
  people: PEOPLE,
  regions: REGIONS,
  // the blocks the story and the landmarks need, by [L, i, j] (the design says Ring Five; the station is Ring Two here)
  pinned: [
    { at: [0, 0, 3], region: 'suppers', name: 'Settlemere' },       // Hollylea, decks 16 to 21, over the station ring
    { at: [3, -8, 3], region: 'mornings', name: 'Early Rise' },     // Bram Teague's block, a few decks up and anti
    { at: [1, 14, 4], region: 'fairyards', name: 'Gimcrack' },      // Kofi Mendel's tent loft
    { at: [31, 9, 5], region: 'railside', name: 'Terrace Hill' },   // a box room near the front wall's tiers
    { at: [44, 0, 10], region: 'studios', name: 'Duskside' },       // the rehearsal drum, decks 290 to 294, Ring Six
    { at: [54, 0, 6], region: 'ballrooms', name: 'Sticks and Frames' }, // the Gilt Room, deck 355, Ring Four
  ],
  named: [
    { at: [0, 0, 3], name: 'Hollylea', avenue: 'Kettle Sweep', street: 'Supper Mews', hall: 'The Hollylea Supper Hall', cook: 'Rosalind Coelho',
      middle: 'roundabout', centre: 'supperhall',
      dish: ['Dumplings, second sitting', "Folded by the first sitting's grandparents while they waited for the children to finish."] },
  ],
  centreNames: ['The {block} Supper Hall', 'The {avenue} Supper Hall'],
  mix: { xlChance: 0.55 },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 6] },
  chapters: [
    ['arrival', 'Arrival', 'Station Ring Two, Tuesday, 09:20', 'start', 1, 9.333],
    ['home', 'Hollylea', 'a Suppers block, its court plain this week', 'home', 1, 13],
    ['hollow', 'Plain dawn', 'the Hollow at seven on Wednesday: the floor empty, a flute', 'hollow', 2, 7.4],
  ],

  // ---- the station ring (section 8): the glide platform under a tall barrel vault in blue hour and dusk plaster, the
  // Dusk Board down the middle, the Guest Rail by the second pier and the ring counter by the first
  station: {
    plan: 'nave', length: 96, width: 18, height: 12,
    pal: { main: '#2a3452', dark: '#121a24', wall: '#c8bcc6', dado: '#2a3452', vault: '#d8ccd4', brass: '#b88a5c', floor: '#868c94', border: '#1d554e',
      edge: '#dfe5e8', wood: '#6e5444', col: '#2a3452', gallery: '#2a3452', letters: '#e8c46a', desk: '#1d554e', sky: '#e8e0ea', glowSky: '#e4dce8', glowGround: '#8c8494' },
    walls: { mat: 'plaster', tint: '#c8bcc6', dado: { h: 1.2, mat: 'panel', tint: '#2a3452' } },
    floor: { mat: 'terrazzo', tint: '#868c94', edge: '#dfe5e8', border: '#1d554e' },
    lamp: { K: 3000, power: 1, kind: 'globe' },
    plants: ['flower', 'fine'],
    sign: { text: 'Station Ring Two', sub: 'Gloaming · the glide platform · the Dusk Board · cabs' },
    notices: [
      { kind: 'board', title: "Tonight's dusk", lines: ['From five, on the sunline', 'Seats: the front wall, by bid', 'Lawns: by the evening draw', "Guests: the back wall rail, free", 'The painter\'s name goes up by noon'] },
      { kind: 'board', title: 'Guest-right', lines: ['Three nights in a Margin flat', 'The Mill table, any block, free', 'A cord for the guests\' rail', 'Ask at the Guest Rail'] },
      'LIFT YOUR LAMP WHEN THE LINE HAS GONE · NOT BEFORE',
      'GLIDE TO SQUALL · THE CURLS ARE FOR YOU, NOT FOR SQUALL',
      'THE SLOW LINE · CAPSULES IN THE PIERS',
    ],
    board: { title: 'Glide departures', from: 'from Gloaming', lines: ['To Squall and Weather Row', 'The Dusk Board hangs every 40 m'],
      palette: { ground: '#1d554e', ink: '#e8c46a', dim: '#8fd3b6', accent: '#e8b04a', here: '#eef3f1', frame: '#121a24' },
      prompt: 'Read the Dusk Board',
      read: (game) => duskBoard(game.clock.day, game.clock.hours) },
    capsule: { body: '#2a3452', band: '#8fd3b6', number: 'CAR 1704' },
    berths: { screen: 'glass' },
    desk: { who: 'liesl', name: 'The Guest Rail', sign: 'GUESTS · THREE NIGHTS', signSub: 'a cord · a flat · a lamp chit · the fresh eye',
      lines: ['"Welcome to Gloaming. Guest-right, three nights: a Margin flat and the Mill table in any block. This is your cord. It gets you to the guests\' rail on the back wall at dusk, free, no draw."',
        '"Have you seen a painted dusk? Ever? Anywhere? Then there\'s someone who\'d like to meet you."',
        '"Hollylea, in Settlemere. Straight up, deck eighteen. Cab from gallery two. But go down and see Sefa first, she\'s under your feet."',
        '"I can\'t tell you. You\'ve got the card on. Nobody will tell you anything for two days. It\'s the nicest thing that\'ll happen to you here."'] },
    counter: { name: 'The ring counter', sign: 'RING COUNTER', signSub: 'broth with a curl · a rice ball · free',
      lines: ['The keeper: "Broth and a ball. The curl\'s for eating, not decoration. In this air it\'s soft in a minute, so be quick about it."',
        'The card on the booth: BROTH · A CURL · A RICE BALL · FREE · CURLS FOR THE ROAD, ASK'] },
    stop: { sub: 'the glide platform, the Dusk Board, the Guest Rail' },
  },

  // ---- the Hollow (section 7): four mirrors, four bowls, twenty fairs, in hollow.js; its painted dusk is sunline.js
  hollow: HOLLOW,

  // ---- sound (section 2): cups and lids, toaster trays, laundry chimes, and at evening a fairground band a long way
  // off; from five a single chime in a following court. In the Hollow, the dusk's silence and then the roar.
  sound: {
    crowd: 0.9,
    voice: { talk: 0.8, range: 1.0 },
    add: [{ kind: 'sfx', names: ['cup', 'lid-down', 'lid-up'], every: 8, near: 6, far: 26 },
      { kind: 'sfx', names: ['shutter', 'chime'], every: 14, near: 10, far: 40 },
      { kind: 'music', cue: 'reel', level: 0.22, lp: 900, duty: 0.6, hours: [17, 23] }],
    layers: {
      firstnote: { kind: 'bells', pattern: 'toll', notes: [77], every: 600, hours: [17, 17.02], level: 0.5 },
      roar: { kind: 'crowd', crowd: 'game', level: 1.2 },
      dawnflute: { kind: 'music', cue: 'dawn', level: 0.4, duty: 0.5 },
    },
    music: { tonic: 'F', mode: 'lydian', tempo: [0.85, 0.95], mix: { bell: 1.2, drum: 0.4, flute: 1.1 }, timbre: { flute: 'soft' },
      // the drum's tune, in F lydian: eight bars of four beats, a falling phrase that ends low and warm
      theme: [[72, 2], [71, 1], [69, 1], [67, 3], [null, 1], [69, 1], [71, 1], [72, 1], [74, 1], [76, 3], [null, 1], [74, 2], [72, 2], [71, 2], [67, 2], [69, 2], [65, 2], [65, 4]],
      themeChords: ['Dm', 'Am', 'G', 'C', 'F', 'G', 'Em', 'Dm'] },
    beds: {
      // by day: the lawns by rotation, children, the fairs being put up
      'hollow-day': { talk: 0.8, kids: 1.1, tunes: 0.3 },
      // at dusk: a million and a quarter people, quiet; the far reel stops
      'hollow-dusk': { talk: 0.25, kids: 0.3, tunes: 0, own: true, add: [] },
      'hollow-night': { talk: 1.1, tunes: 1.2, add: [{ kind: 'music', cue: 'reel', level: 0.5, duty: 0.8, hours: [20.2, 23] }] },
      station: { crowd: 1.1, talk: 1 },
    },
    at: [
      // the first note, at five, in every following court
      { hours: [17, 17.05], add: ['firstnote'] },
      // the silence from the last of the line to the first voice (the Scorebook's minutes), then the roar
      { hours: [19.33, 19.98], beds: { 'hollow-dusk': { talk: 0, kids: 0, crowd: 0, events: 0 } } },
      { hours: [19.98, 20.1], beds: { 'hollow-dusk': { add: ['roar'] }, 'hollow-night': { add: ['roar'] } } },
      // plain dawn: the whole floor empty, the basin flat, a flute
      { hours: [7, 10], beds: { 'hollow-day': { talk: 0.15, kids: 0.1, add: ['dawnflute'] } } },
    ],
  },

  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
