// Madder, Pigment Row: a counted drum, newly open, a year after the week its Count came down. Its design is
// content/drums/madder.md; the ids the builders after the first use are in KEYS.md beside this file. Everything here is data.
import { BASE } from './looks.js';
import { R, REGIONS } from './regions.js';
import { PEOPLE, STATION, HOLLOW, SOUND } from './setting.js';
import { CITY } from './content_city.js';
import { WORLD } from './content_world.js';

export const profile = {
  id: 'madder', name: 'Madder', row: 'Pigment Row', kind: 'a counted drum, newly open', motto: 'Keep the difference.',
  title: { kicker: 'A counted drum, newly open, on Pigment Row', sub: 'Three nights in Madder' },
  titleSpawn: ['start', 1, 9.75],
  words: {
    centre: 'board room', theCentre: 'the board room', centres: 'board rooms',
    centreBoast: 'the Mill table, free · the block board', centreToday: 'Today', centrePrompt: 'Ask at the hatch',
    guest: 'guest', station: 'Station Ring Two', stationSub: 'the glide platform, the Ledger, the First-Year Desk',
  },
  // Madder keeps guest-right outright since the week the Count came down (three nights in a first-year flat, a place the
  // drum holds in its Margin), the Ledger at the station ring with the Margin under it, and lids. It has no long table
  // to a block (one block in eight is trying a cook for a year), no hall meal on Thursdays and no Long Flight.
  customs: ['guestRight', 'ledger', 'lids'],
  // day one is a Monday; Tuesday is lot day on the Quaysides; Wednesday is Board Day, a year since the Count came down.
  // The day starts with the 09:41 glide in (the car is from Ochre, as colour only). The lamps are up at 06:30 and fade at 23:00.
  clock: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], after: 'another day', start: [1, 9.683], festive: 0, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },
  look: BASE,
  regions: REGIONS,
  pinned: [
    { at: [0, 0, 3], region: 'pegs', name: 'Clothes Prop' },         // the home block's quarter (§8)
    { at: [0, 0, 6], region: 'swatches', name: 'Glideside' },        // the Swatches stand round the station rings (§3.6)
    { at: [1, 6, 4], region: 'rootyards', name: 'Rootyard' },        // deck 22, Ring Three: the Rootyard Wash House (§6.2)
    { at: [21, 0, 10], region: 'vats', name: 'Dye House' },          // deck 150, Ring Six: the Dye House (§6.3)
    { at: [31, 0, 3], region: 'pegs', name: 'Airing Bank' },         // deck 210: Olek Varnier's quarter (§9)
    { at: [52, 0, 12], region: 'blues', name: 'Woad Ridge' },        // deck 340, Ring Seven: the Blue House (§6.4)
  ],
  named: [
    { at: [0, 0, 3], name: 'Twice Dipped', avenue: 'Blush Sweep', street: 'Alum Leat', hall: 'the Twice Dipped trial hall', cook: 'Gwilym Sarpong',
      centre: 'trialhall', middle: 'pegging',   // a trial hall on night 212 of 365, and the block's washing on its green (§8)
      dish: ['beet dumplings', 'Folded by whoever came in first, in the sour broth. Night two hundred and twelve, and Gwilym is still on trial.'] },
  ],
  centreNames: ['{block} Board Room', 'The Board Room on {avenue}', 'The {street} Board Room', 'The {block} Mill Table'],
  mix: {
    rooms: [R.rate, R.whites, R.clinic, R.office, R.choir, R.laundry],
    xl: { low: [['washhouse', 4], ['school', 2], ['baths', 2], ['rootshed', 1]], middle: [['washhouse', 3], ['school', 2], ['baths', 2], ['workshops', 1]], high: [['washhouse', 2], ['reading', 2], ['baths', 2], ['dancehall', 1]] },
    l: [['steeproom', 3], ['square', 1], ['naming', 1]],
    court: [['pegging', 2], ['rinsepool', 1], ['garden', 1], ['tables', 1]],
    centre: 'boardroom', xlChance: 0.65,
  },
  plan: { courtHalf: [20, 24, 26], courtBack: [14, 20], decks: [3, 5] },
  people: PEOPLE, station: STATION, hollow: HOLLOW, sound: SOUND,
  content: Object.assign({}, CITY, WORLD),
};
