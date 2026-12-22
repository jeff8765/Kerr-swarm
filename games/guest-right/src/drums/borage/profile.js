// Borage, Herb Row: an open drum of the fair kind. "What arrives, we cook." Everything here is data, from the design
// content/drums/borage.md (the ids the builders after this one use are in KEYS.md beside this file). Regions are in
// regions.js, looks and dress in looks.js, sound in sound.js, the Hollow in hollow.js, the word lists in content_city.js,
// people, places and sayings in content_world.js and content_chatter.js.
import { BASE_LOOK, PEOPLE } from './looks.js';
import { REGIONS } from './regions.js';
import { SOUND } from './sound.js';
import { HOLLOW } from './hollow.js';
import {
  BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
} from './content_city.js';
import { CAST, PLACES, DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_world.js';
import { CHATTER } from './content_chatter.js';

// The Arrivals Board (section 8), both faces, as the station's notices show them.
const BOARD_IN = ['WHAT · FROM · LIGHT · IN', 'SOUR DUMPLINGS · SELKIE, GOING BY · 17 MIN · TUE', 'COLD SESAME NOODLES · A RAFT 11 LIGHT-HOURS · 11 HRS · WED',
  'GREEN BROTH · A RAFT 3 LIGHT-HOURS · 3 HRS · WED', 'A YELLOW DAWN · A RAFT ACROSS THE SHADE · 19 YRS · THU',
  'AN ANSWER · THE SEVEN-YEAR RAFT · 7 YRS · THU', 'to a recipe sent from Lightfall 14 years ago by A. Oduya'];
const BOARD_COUNT = ['PEOPLE 195,612,407 · SHARES 200,000,000', 'MARGIN 4,387,593', 'GUESTS TONIGHT 402,100', 'THE RETURN THIS WEEK 2.17 A HEAD', 'SELKIE WEEK · GUESTS ONE HOUR FREE'];

export const profile = {
  id: 'borage', name: 'Borage', row: 'Herb Row', kind: 'an open drum of the fair kind', motto: 'What arrives, we cook.',
  title: { kicker: 'A fair drum on Herb Row', sub: 'Three nights in Borage' },
  titleSpawn: ['home', 1, 20.6],
  words: {
    centre: 'tasting hall', theCentre: 'the tasting hall', centres: 'tasting halls',
    centreSign: 'TASTING HALL', centreBoast: 'the arrival, free on guest-right', centreToday: "Today's arrival", centrePrompt: 'Read the card on the lid', guest: 'wanderer',
    // The engine puts every drum's glide platform under the home block, which is Ring Two (the design says Ring Three:
    // KEYS.md). Ring Two is what the player's block cards say, so the station is that.
    station: 'Station Ring Two', stationSub: 'the glide platform, the Arrivals Board, the Arrivals Desk',
  },
  // guest-right outright (section 1). Borage hangs no Ledger and no Count, sits in rounds rather than at one long table,
  // and keeps no Long Flight; its lids are its own (the tasting halls), not the lent cups of Chervil's custom.
  customs: ['guestRight'],
  // section 9's calendar; the sunline (section 1): lamps up 06:30, dawn 06:00 to 09:00, noon for eight hours, dusk 17:00 to
  // 20:00, home lamps fade at 23:00. Sunday is festival hours on the floor.
  clock: { days: ['Friday', 'Saturday', 'Sunday', 'the fourth morning'], after: 'another day', start: [1, 9 + 52 / 60], festive: 3, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [17, 20], sun: 1 },
  look: BASE_LOOK,
  people: PEOPLE,
  regions: REGIONS,
  // The home block's quarter, and the quarters the design names (their decks from the design; layer 0 is decks 16 to 21).
  pinned: [
    { at: [0, 0, 3], region: 'weekday', name: 'Glintholt' },          // Gleamhurst, the player's block
    { at: [0, 0, 5], region: 'lantern', name: 'Lanternfold' },        // the fair, deck 16, Ring Three: up the stair from the station
    { at: [0, 6, 3], region: 'arrivals', name: 'Arrivals' },          // the receiving trades round the station ring
    { at: [0, -6, 3], region: 'early', name: 'Grey Hour' },           // Ottoline Barre's quarter
    { at: [4, 0, 7], region: 'gantry', name: 'Cablegate' },           // the Ride Shop, decks 41 to 44, Ring Four
    { at: [28, 0, 11], region: 'evens', name: 'Evenholme' },          // Evenholme Court, decks 190 to 195, Ring Six
    { at: [54, 0, 3], region: 'lease', name: 'Fountain Crest' },      // the High decks' leases
  ],
  named: [
    { at: [0, 0, 3], name: 'Gleamhurst', avenue: 'Cobalt Crescent', street: 'Relay True', hall: 'The Gleamhurst Tasting Hall', cook: 'Maren Jaspers',
      middle: 'leanjets', centre: 'tasting',
      dish: ['sour dumplings', 'From Selkie, going by. The light was seventeen minutes old when it came in on Tuesday. Folded this morning.'] },
  ],
  centreNames: ['The {block} Tasting Hall', "{first}'s Rounds", 'The {avenue} Tasting Hall'],
  mix: { xlChance: 0.55 },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 6] },

  // ---- the station ring (section 8): a long hall with the Arrivals Board down the middle, ink and gold, blue quay lights
  station: {
    plan: 'nave', length: 96, width: 16, height: 11.5,
    pal: { main: '#1d2233', dark: '#141826', wall: '#dcdfe8', dado: '#4f5f99', vault: '#fff4fb', brass: '#ffc470', yellow: '#ffc470', floor: '#b8b6b0', border: '#4a63b5',
      edge: '#fff4fb', wood: '#4f5f99', col: '#1d2233', letters: '#ffc470', desk: '#1d2233', sky: '#eef0f8', glowSky: '#e8ecf8', glowGround: '#8a8c98' },
    walls: { mat: 'plaster', tint: '#dcdfe8', dado: { h: 1.2, mat: 'tile', tint: '#4f5f99' } },
    floor: { mat: 'terrazzo', tint: '#b8b6b0', edge: '#fff4fb', border: '#4a63b5' },
    lamp: { K: 3500, power: 1, kind: 'globe' },
    plants: ['fine', 'flower'],
    sign: { text: 'Station Ring Two', sub: 'Borage · arrived by light · the glide platform · cabs' },
    notices: [
      { kind: 'board', title: 'BORAGE · ARRIVED BY LIGHT', lines: BOARD_IN },
      { kind: 'board', title: 'BORAGE', lines: BOARD_COUNT },
      { kind: 'board', title: 'The Sale', lines: ['Hollow hours, seats and leases, weekly', 'Lamp-night floor, 01:00 to 06:00: free', 'Guests do not bid.', 'Guests get an hour.'] },
      'WHAT ARRIVES, WE COOK · LIGHTFALL, UP THE STAIR',
      'GUESTS: ONE HOUR ON THE FLOOR OR THE TERRACES, FREE, SELKIE WEEK',
      'THE RETURN IS UNDER THE DOOR ON MONDAYS',
    ],
    board: { title: 'Glide departures', from: 'from Borage', lines: ['Herb Row and beyond', 'The quay lights are the blue of the flower'],
      read: ['Split-flap, ink and gold, turning between two faces. Under it a card: "PEOPLE goes up one about every 19.5 seconds, and down one about as often."'] },
    capsule: { body: '#2e3a6b', band: '#e9a6c2', number: 'CAR 1952' },
    berths: { screen: 'glass' },
    desk: { name: 'The Arrivals Desk', sign: 'Arrivals', signSub: 'people too',
      lines: ['"Welcome to Borage. Guest-right, three nights. You get a Margin flat, any table that\'ll have you, and because it\'s Selkie week, one hour on the floor or the terraces, free. Everything else is kays. Here\'s your card."',
        '"Arrived: a wanderer. By glide. Guest hour: unused." The clerk fills it in by hand with a rose pen, the way Lightfall logs a dish. "And a lantern. Back when you go. The lender is the desk."',
        '"Gleamhurst, in Glintholt. Straight up from here, cab from the lobby. And if you\'re hungry, Lightfall\'s up the stair. Everyone goes once."',
        '"The fair? Lanternfold, every night, up the stair from here. Or don\'t. Most of us don\'t, most nights."'] },
    counter: { name: 'The Ring Counter', sign: 'Ring counter', signSub: 'counter broth · a rice ball · the card',
      lines: ['The card: COUNTER BROTH · LIGHT LEFT 23 YEARS AGO · WE HAVE BEEN COOKING IT SINCE.',
        'The keeper: "Broth and a rice ball. Drink it before it goes cold, which is now. Keep the card. Everybody keeps the first one."'] },
    stop: { sub: 'the glide platform, the Arrivals Board, the Arrivals Desk' },
  },

  // ---- the Hollow (section 7): six canals and their fountains, in hollow.js
  hollow: HOLLOW,

  // ---- sound (section 2): water and paper; the fair organ's waltz. Region beds are in sound.js.
  sound: SOUND,

  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
