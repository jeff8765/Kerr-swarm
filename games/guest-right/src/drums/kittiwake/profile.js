// Kittiwake, Gull Row: a maker drum, known along the row for wing-sleeves and flying, and mostly doing the washing.
// The design is content/drums/kittiwake.md; the ids every later builder uses are in KEYS.md beside this file.
// Data only: the looks, regions, words and settings are in the modules imported here.
import { BASE_LOOK } from './looks.js';
import { REGIONS } from './regions.js';
import { STATION, PEOPLE, SOUND } from './setting.js';
import { HOLLOW } from './hollow.js';
import { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS } from './content_city.js';
import { PLACES, DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_world.js';
import { CHATTER } from './content_chatter.js';

export const profile = {
  id: 'kittiwake', name: 'Kittiwake', row: 'Gull Row', kind: 'a maker drum', motto: 'Aim wide.',
  title: { kicker: 'A maker drum on Gull Row', sub: 'Three nights in Kittiwake' },
  titleSpawn: ['home', 1, 18.6],
  words: {
    centre: 'bench', theCentre: 'the bench', centres: 'benches', centreSign: 'THE BENCH',
    centreBoast: 'a soup counter and a workroom', centreToday: 'On the counter', centrePrompt: 'Ask at the counter',
    guest: 'guest', station: 'Station Ring Two', stationSub: 'the glide platform, the Ledger and the Turn Board, the guest desk',
  },
  // guest-right outright, the Ledger and the Margin, a Long Flight on Booking night, lidded bulbs lent and brought back.
  // No cooked halls: a block's centre is its bench.
  customs: ['guestRight', 'ledger', 'longFlight', 'lids'],
  // Friday to Monday (section 9); arrival at 09:40; lamps up at 06:30, fade at 23:00; plain dawns.
  clock: { days: ['Friday', 'Saturday', 'Sunday', 'Monday'], after: 'another day', start: [1, 9.667], festive: 0, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },
  look: BASE_LOOK,
  regions: REGIONS,
  pinned: [
    { at: [0, 0, 3], region: 'common', name: 'Laundry Row' },          // Grebesill, the home block (section 8)
    { at: [1, 12, 3], region: 'shed', name: 'Shedside' },              // the Long Shed's quarter, deck 27, Ring Two
    { at: [7, 0, 10], region: 'league', name: 'Heavyside' },           // the League Hall's quarter, decks 58 to 60, Ring Six
    { at: [45, 0, 6], region: 'loft', name: 'Fin Yard' },              // Fin Yard's quarter, decks 300 to 306, Ring Four
    { at: [52, 0, 7], region: 'terrace', name: 'Featherweight' },      // Gunnhild's quarter, deck 344, Ring Four
  ],
  named: [
    { at: [0, 0, 3], name: 'Grebesill', avenue: 'Tally Sweep', street: 'Bulb Line', hall: 'Grebesill Bench', cook: 'Wangari Fenwick', middle: 'drop', centre: 'bench',
      dish: ['the green soup', 'Nobody knows which green. 0.3, and second helpings are free. Fridays it is always the green one.'] },
  ],
  centreNames: ['{block} Bench', '{block} Bench', "{first}'s Bench", 'The {street} Bench'],
  mix: REGIONS[0].mix,
  plan: REGIONS[0].plan,
  station: STATION,
  hollow: HOLLOW,
  people: PEOPLE,
  sound: SOUND,
  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
