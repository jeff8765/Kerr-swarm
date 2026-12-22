// Ochre, Pigment Row: a steady drum of holdings, fitted, that grinds colours for half the raft and keeps the back crews who
// send its heat out to the panels. Its design is content/drums/ochre.md; the ids the builders after the first use are in
// KEYS.md beside this file. Everything here is data.
import { BASE } from './looks.js';
import { REGIONS } from './regions.js';
import { PEOPLE, STATION, HOLLOW, SOUND } from './setting.js';
import { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES } from './content_city.js';
import { BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS } from './content_boards.js';
import { WORLD } from './content_world.js';
import { CHATTER } from './content_chatter.js';

export const profile = {
  id: 'ochre', name: 'Ochre', row: 'Pigment Row', kind: 'a steady drum of holdings', motto: 'Sign for the dose.',
  title: { kicker: 'A steady drum on Pigment Row', sub: 'Three nights in Ochre' },
  titleSpawn: ['home', 1, 12.6],
  words: {
    centre: 'mill room', theCentre: 'the mill room', centres: 'mill rooms',
    centreBoast: 'the Mill table, free to all', centreToday: 'Today', centrePrompt: 'Ask at the hatch',
    guest: 'guest', station: 'Station Ring Two', stationSub: 'the glide platform, the Back, the guest desk',
  },
  // Ochre keeps lids (everything under a lid; lids lent and brought back, and Madder takes them home in its pockets). It has
  // no long table to a block (its blocks eat at a free Mill table where robots cook and the regulars run the room), no Margin
  // (a guest lodges with a household, signed for), no Ledger and no Count (its board shows the heat going out) and no Long
  // Flight: the shared lines about those are not true here.
  customs: ['lids'],
  // The first Tuesday of the month (limewash day) to Friday; the player steps off the glide at 10:40 on the Tuesday. Lamps up
  // at 05:30, an hour before most of Merrow, fading at 22:00; the sunline's day shifted an hour early: dawn 05:00 to 08:00,
  // six hours of full noon, dusk 14:00 to 17:00. The crews' shifts change at 06:00, 14:00 and 22:00.
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], after: 'another day', start: [1, 10.667], festive: 0, quiet: 0,
    lampsUp: 5.5, lampsDown: 22, dawn: [5, 8], dusk: [14, 17], sun: 1 },
  look: BASE,
  regions: REGIONS,
  pinned: [
    { at: [0, 0, 3], region: 'foster', name: 'Second Kitchen' },        // the home block's quarter (§8)
    { at: [0, 0, 8], region: 'grounds', name: 'Grindstone' },           // over the Wet Floors, Ring Five (§6.1, canon)
    { at: [1, 0, 16], region: 'heat', name: 'Panel Yard' },             // near the back end's lift cores (§3.2, canon)
    { at: [35, 0, 6], region: 'painted', name: 'Brushfall' },           // deck 236, Ring Four: the league hall (§6.4)
    { at: [56, 0, 16], region: 'heat', name: 'Backhithe' },             // deck 366, Ring Nine: Crew Street and the baths (§6.6)
    { at: [17, 0, 3], region: 'limewash', name: 'Serif Row' },          // decks 121 to 126: Plumbsett, Ama's home (§9)
    { at: [17, 6, 3], region: 'undercoat', name: 'Madderside' },        // walked through on the way to Serif Row (§9)
    { at: [4, 12, 6], region: 'undercoat', name: 'Undertone' },         // decks 40 to 45: the Drab, on deck 44 (docs/merrow-rows.md)
  ],
  named: [
    { at: [4, 12, 6], name: 'Low Yellow', xl: 'drab' },                 // deck 44: the Drab (docs/merrow-rows.md)
    { at: [0, 0, 3], name: 'Settleford', avenue: 'Cone Brae', street: 'Sieve Level', middle: 'leavingboard', centre: 'millroom',
      hall: 'Settleford Mill Room', cook: 'Dilys Okonjo',
      dish: ['red-roast mycelium', 'Roasted dark, the colour of burnt earth. The keeper says so every time.'] },
    { at: [17, 0, 3], name: 'Plumbsett', middle: 'namestones', centre: 'millroom' },
    { at: [56, 0, 16], name: 'Night Seat', street: 'Crew Street', centre: 'crewhall', hall: 'Crew Street Crew Hall', cook: 'Halvor Mazur',
      dish: ['soup for forty', 'In from the night? Soup first. Then tell me. There is always a guest, so there is always a forty-first bowl.'] },
    { at: [1, 0, 16], name: 'Back Shift', centre: 'crewhall', hall: 'Panel Yard Crew Hall', cook: 'Brigid Tembo',
      dish: ['sled tins', 'What the crews eat out there: rice, protein dumplings and pickles in a lidded tin that does not spill at no weight.'] },
  ],
  centreNames: ['{block} Mill Room', 'The {street} Mill Room', 'The Mill Room on {avenue}'],
  mix: {
    rooms: [['clinic', 'CLINIC', 'walk in · sign the book'], ['office', 'BLOCK OFFICE', 'the block court · the block\'s book'], ['laundry', 'LAUNDRY', 'the night price from one'],
      ['letters', 'LETTER ROOM', 'letters home at 08:00 and 16:00'], ['choir', 'CHOIR ROOM', 'a week behind Madder']],
    xl: [['school', 3], ['baths', 2], ['playhall', 1], ['workshops', 1]],
    l: [['stillroom', 1], ['naming', 1], ['betroom', 1]],
    court: [['garden', 2], ['games', 2], ['tables', 2]],
    centre: 'millroom', xlChance: 0.7,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 5] },
  chapters: [
    ['arrival', 'Arrival', 'Station Ring Two, Tuesday morning', 'start', 1, 10.667],
    ['home', 'Settleford', 'a foster block in Second Kitchen: free to wander', 'home', 1, 12.5],
    ['hollow', 'The Hollow at noon', 'the works and the pigment gardens: free to wander', 'hollow', 1, 11.5],
  ],
  ending: {
    stayed: ['You stayed.', 'Hester gave you a peg, a rota and a bedtime. You were on lids.', 'Pell wrote back, and asked what colour the sky was.'],
    left: ['The glide, and the slow line after.', 'A few hours out, Ochre was one lit drum among thousands, its quay lights a yellow-brown.', 'In Spelt, Pell asked what colour you had picked.'],
    stayedSub: 'A short fosterling, for as long as you like', leftSub: 'The first glide is at 05:52. Somebody signed for you.',
  },
  thanks: 'To every household that signs for a stranger',
  people: PEOPLE, station: STATION, hollow: HOLLOW, sound: SOUND,
  content: Object.assign({ BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES,
    BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS }, WORLD, { CHATTER }),
};
