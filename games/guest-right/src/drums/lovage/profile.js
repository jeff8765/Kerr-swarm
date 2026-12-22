// Lovage, Herb Row: a steady drum, a pool with a market. "Brighter for it." Its design is content/drums/lovage.md; the ids
// the builders after use are in KEYS.md beside this file. Everything here is data: the regions and their looks are in
// regions.js and looks.js, the words in content_city.js, content_world.js and content_talk.js.
import { BASE_LOOK } from './looks.js';
import { REGIONS } from './regions.js';
import { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS } from './content_city.js';
import { PLACES, DISCOVERIES, CUSTOMS, TIPS, ITEMS, CAST } from './content_world.js';
import { CHATTER } from './content_talk.js';
import { STATION, HOLLOW, SOUND } from './profile_world.js';

export const profile = {
  id: 'lovage', name: 'Lovage', row: 'Herb Row', kind: 'a steady drum, a pool with a market', motto: 'Brighter for it.',
  title: { kicker: 'A steady drum on Herb Row', sub: 'Three nights in Lovage' },
  titleSpawn: ['home', 1, 12.5],
  words: {
    centre: 'Common', theCentre: 'the Common', centres: 'Commons',
    centreBoast: 'the free table · lit tables · the Friday dish', centreToday: 'Today', centrePrompt: 'Lift a lid',
    guest: 'wanderer', station: 'Station Ring Two', stationSub: 'the Glide, the Rents Board, the guest desk',
  },
  // Lovage joins guest-right but keeps no Margin and no halls, Ledger or Long Flight; lidded cups go back to any shop.
  customs: ['lids'],
  // Tuesday to Thursday (section 9). Home lamps up at six; the sunline dawns 05:00 to 08:00, holds full noon eight to
  // eight, and dusks 20:00 to 23:00 (section 1). No festival days, and no day without devices (Lovage keeps no Windows).
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'the fourth morning'], after: 'another day', start: [1, 10], festive: 0, quiet: 0,
    lampsUp: 6, lampsDown: 23, dawn: [5, 8], dusk: [20, 23], sun: 1 },
  look: BASE_LOOK,
  regions: REGIONS,
  pinned: [
    { at: [0, 0, 3], region: 'shift', name: 'Weighpost Quarter' },           // the home block, straight over the station
    { at: [0, -6, 3], region: 'shift', name: 'Cratefall' },
    { at: [0, 6, 3], region: 'middling', name: 'the Bright Arcade' },        // a Middlings quarter next door, for the walk
    { at: [2, 40, 3], region: 'dims', name: 'Lowlamp' },                     // Farthing Walk is a street in Lowlamp (deck 31, Ring Two)
    { at: [32, 20, 9], region: 'lots', name: 'Coin Yard' },                  // over line deck 213 and the Fifth Clearing (Ring Five)
    { at: [32, 26, 9], region: 'lots', name: 'Auction Walk' },
    { at: [45, 30, 7], region: 'middling', name: 'Lamplight Rise' },         // the foot of the Rise, deck 296 (Ring Four)
    { at: [45, 36, 7], region: 'gilt', name: 'Highmarket' },
    { at: [48, 30, 7], region: 'gilt', name: 'Gilding' },                    // off the top of the Rise
  ],
  named: [
    { at: [0, 0, 3], name: 'Weighpost', avenue: 'Quay Concourse', street: 'Crate Steps', hall: 'The Weighpost Common', cook: 'Orla Paget', middle: 'board', centre: 'common',
      dish: ['the night table', 'Open all hours. The night keeper takes the pass at ten, and the jook is better after two, or it is the hour.'] },
  ],
  centreNames: ['The {block} Common', 'The Common at {block}'],
  mix: REGIONS[0].mix, plan: REGIONS[0].plan,
  station: STATION,
  hollow: HOLLOW,
  sound: SOUND,
  people: {
    tops: ['#F6F2E6', '#E8C35A', '#E8644A', '#D9476E', '#3C8FD6', '#2AA596', '#7D5BD0', '#4F6B3F', '#1E2A2B', '#D9502E', '#9DBFA6', '#f0d080', '#5aa0e0', '#F6F2E6'],
    linings: ['#E8C35A', '#D9502E', '#E8644A', '#3C8FD6', '#F6F2E6', '#9DBFA6', '#7D5BD0'],
    bottoms: ['#1E2A2B', '#2F3A3D', '#3a3a44', '#4F6B3F', '#6E5034', '#d8d0c0', '#2a3a5a', '#F6F2E6'],
    patch: 0.12, dyed: 0.16, sash: 0.25, satchel: 0.16, hat: 0.05,
  },
  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
