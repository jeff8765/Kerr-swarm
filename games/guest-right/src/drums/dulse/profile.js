// Dulse, Kelp Row: a hall drum on the far side of Merrow, known along its row for noodles pulled on its end-wall
// terraces at a third of a g, and for Abelone's bowls of one noodle each. Most of it is having supper.
// The design is content/drums/dulse.md; the ids every later builder uses are in KEYS.md beside this file.
// Data only: the looks, regions, words and settings are in the modules imported here.
import { BASE_LOOK } from './looks.js';
import { REGIONS } from './regions.js';
import { STATION, HOLLOW, PEOPLE, SOUND } from './setting.js';
import { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS } from './content_city.js';
import { PLACES, DISCOVERIES, CUSTOMS, ITEMS, TIPS, CAST } from './content_world.js';
import { CHATTER } from './content_chatter.js';

export const profile = {
  id: 'dulse', name: 'Dulse', row: 'Kelp Row', kind: 'a hall drum', motto: 'One noodle.',
  title: { kicker: 'A hall drum on Kelp Row', sub: 'Three nights in Dulse' },
  titleSpawn: ['home', 1, 18.7],
  words: {
    centre: 'kettle hall', theCentre: 'the kettle hall', centres: 'kettle halls',
    centreBoast: 'one long table and a kettle wall', centreToday: 'Today', centrePrompt: 'Ask at the pass',
    guest: 'guest', station: 'Station Ring Two', stationSub: 'the glide platform, the Ledger, the guest desk and the ring counter',
  },
  // A hall drum is an open drum: a cooked hall to a block, guest-right outright (and past three nights as long as you
  // cook), the Ledger and the Margin, lids lent and brought home. No Long Flight in the design.
  customs: ['halls', 'guestRight', 'ledger', 'lids'],
  // Tuesday to Friday (section 9); the player arrives at 13:00 on Day 1. Lamps up at 06:30, fade at 23:00. The sunline
  // dawns 06:30 to 09:30 and dusks 15:30 to 18:30, a plain ramp the colour of a good broth: Dulse does not paint its dawns.
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], after: 'another day', start: [1, 13], festive: 0, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6.5, 9.5], dusk: [15.5, 18.5], sun: 1 },
  look: BASE_LOOK,
  regions: REGIONS,
  pinned: [
    { at: [0, 0, 3], region: 'windows', name: 'Undrawn' },          // Slokehythe, the home block (section 8)
    { at: [0, 15, 3], region: 'wallside', name: 'Swing' },          // Abelone's quarter, with Noodle Street, near the station
    { at: [0, -15, 3], region: 'landings', name: 'First Night' },   // Pascale's strand hall (section 9, step 3)
    { at: [3, 0, 3], region: 'tanks', name: 'Greenwater' },         // Mags's quarter, decks 30 to 35 (layer 3 is decks 33 to 37)
    { at: [12, 0, 8], region: 'windows', name: 'Fold' },            // Fold Court, decks 90 to 95, Ring Five (section 6)
    { at: [29, 0, 10], region: 'ownpot', name: 'Long Simmer' },     // the Long Shelf, decks 199 to 201, Ring Six; Wim's quarter
    { at: [31, 0, 5], region: 'longtable', name: 'Stretch' },       // Stretch Hall, the hall league's decks 210 to 215
  ],
  named: [
    { at: [0, 0, 3], name: 'Slokehythe', avenue: 'Peg Loop', street: 'Drip Haul', hall: 'Slokehythe Kettle Hall', cook: 'Brigid Amadi',
      middle: 'stall', centre: 'kettlehall',
      dish: ['mycelium stew with dumplings', 'Held on the loop since six this morning. The dumplings went in at noon and have been getting fatter since.'] },
  ],
  centreNames: ['{block} Kettle Hall', 'The {avenue} Kettles', "{first}'s Kettle Hall", '{block} Kettle Hall'],
  mix: REGIONS[5].mix,
  plan: REGIONS[5].plan,
  station: STATION,
  hollow: HOLLOW,
  people: PEOPLE,
  sound: SOUND,
  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
