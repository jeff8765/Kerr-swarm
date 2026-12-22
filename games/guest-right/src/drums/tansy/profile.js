// Tansy, Herb Row: a steady drum of drawn holdings, fitted, keeping two copies of everything. Its design is
// content/drums/tansy.md; the ids the builders after the first use are in KEYS.md beside this file. Everything here is data.
import { BASE } from './looks.js';
import { REGIONS } from './regions.js';
import { PEOPLE, STATION, HOLLOW, SOUND } from './setting.js';
import { CITY } from './content_city.js';
import { WORLD } from './content_world.js';
import { CHATTER } from './content_chatter.js';

export const profile = {
  id: 'tansy', name: 'Tansy', row: 'Herb Row', kind: 'a steady drum of drawn holdings', motto: 'Keep a copy.',
  title: { kicker: 'A steady drum on Herb Row', sub: 'Three nights in Tansy' },
  titleSpawn: ['start', 1, 9.65],
  words: {
    centre: 'hall', theCentre: 'the hall', centres: 'halls',
    centreBoast: 'the Mill table, free to all', centreToday: 'Today', centrePrompt: 'Ask at the hatch',
    guest: 'guest', station: 'Station Ring Two', stationSub: 'the glide platform, the Line Board, the Houses\' Desk',
  },
  // Tansy keeps lids (everything under a lid, lent and brought back). It has no long table to a block (its blocks eat at a
  // free Mill table; only the Houses cook), no Margin (guests sleep in the houses), no Ledger (it has the Register and the
  // draw) and no Long Flight: the shared lines about those are not true here.
  customs: ['lids'],
  // Day one is a Tuesday (Weather at 19:30, choir night in the Holdings); Wednesday is stew night at Library House;
  // Thursday the first picking in the Runner Rows and the petition count. The player steps off the 09:38 from Sorrel.
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], after: 'another day', start: [1, 9.633], festive: 0, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },
  look: BASE,
  regions: REGIONS,
  pinned: [
    { at: [0, 0, 3], region: 'houses', name: 'Clock Nook' },           // the home block's quarter (§8)
    { at: [0, 12, 3], region: 'lines', name: 'Coopside' },             // deck 16, Ring Two: the Henhouse (canon)
    { at: [0, 18, 3], region: 'lines', name: 'Runnerfield' },          // the racks under it (canon)
    { at: [2, 0, 6], region: 'stacks', name: 'Strainhouse' },          // deck 30, Ring Four: Library Walk, Library House (canon)
    { at: [6, 0, 8], region: 'holdings', name: 'Copythorpe' },         // decks 52 to 63, Ring Five: Hartsease and the playhouse (canon)
    { at: [52, 0, 8], region: 'faircopy', name: 'Cuffmark' },          // deck 341: the Cuffmark fair hall (§9)
  ],
  named: [
    // §8: Quiremore Court has reading steps in the middle and Clock House's househall for a centre
    { at: [0, 0, 3], name: 'Quiremore', avenue: 'Ribbon Climb', street: 'Stencil Spine', hall: 'Clock House', cook: 'Pilar Hovland',
      middle: 'readingsteps', centre: 'househall',
      dish: ['braised mycelium, greens and a crumble', 'Pilar has been cooking it since ten this morning. Lids off when it reaches you.'] },
    // Hartsease, decks 52 to 57, Ring Five (canon): a Holdings block, its register hall and the third chairs read there (§10)
    { at: [6, 0, 8], name: 'Hartsease', middle: 'runnerbed', centre: 'registerhall' },
  ],
  centreNames: ['{block} Register Hall', 'The {street} Register Hall', 'The Register Hall on {avenue}'],
  mix: {
    rooms: [['clinic', 'CLINIC', 'walk in · bring the blue copy'], ['office', 'BLOCK OFFICE', 'draw entries · the second copies'], ['laundry', 'LAUNDRY', 'the night price from one'],
      ['letters', 'LETTER ROOM', 'read aloud · copied once'], ['swaps', 'SWAP ROOM', 'turns for turns · not for kays'], ['choir', 'CHOIR ROOM', 'Tuesdays · we are nine']],
    xl: [['school', 3], ['baths', 2], ['house', 2], ['company', 1], ['reading', 1]],
    l: [['copyroom', 3], ['stillroom', 1], ['naming', 1]],
    court: [['garden', 2], ['tables', 2], ['runnerbed', 1]],
    centre: 'registerhall', xlChance: 0.65,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 5] },
  people: PEOPLE, station: STATION, hollow: HOLLOW, sound: SOUND,
  content: Object.assign({}, CITY, WORLD, { CHATTER }),
};
