// Rue, Herb Row: a counted drum, nine years into a birth stop. Its design is content/drums/rue.md; the ids the builders
// after the first use are in KEYS.md beside this file. Everything here is data.
import { BASE } from './looks.js';
import { R, REGIONS } from './regions.js';
import { PEOPLE, STATION, HOLLOW, SOUND } from './setting.js';
import { CITY } from './content_city.js';
import { WORLD } from './content_world.js';

export const profile = {
  id: 'rue', name: 'Rue', row: 'Herb Row', kind: 'a counted drum', motto: 'Yes, we know.',
  title: { kicker: 'A counted drum on Herb Row', sub: 'Three nights in Rue' },
  titleSpawn: ['start', 1, 7.7],
  words: {
    centre: 'Mill hall', theCentre: 'the Mill hall', centres: 'Mill halls',
    centreBoast: 'the Mill table, free to all', centreToday: 'Today', centrePrompt: 'Ask at the hatch',
    guest: 'guest', station: 'Station Ring Two', stationSub: 'the glide platform, the Count, the Visitors’ Desk',
  },
  // Rue keeps lids (lent, stacked in towers, brought back). It has no long table, no Margin, no Ledger and no Long Flight,
  // and its guest-right is a school bed, not a Margin flat: the shared lines about those are not true here.
  customs: ['lids'],
  // day one is a Tuesday (choir night in the Fallows); Wednesday is the draw; Thursday the schools' pick and, at four the
  // next morning, the Roundhouse's vote. The day starts with the 07:40 glide in (the car is from Sorrel, as colour only).
  clock: { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], after: 'another day', start: [1, 7.683], festive: 0, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },
  look: BASE,
  regions: REGIONS,
  pinned: [
    { at: [0, 0, 3], region: 'fallows', name: 'Fallowgate' },        // the home block's quarter (canon)
    { at: [0, 0, 5], region: 'shifts', name: 'Light Side' },         // over Station Ring Three, by the Roundhouse
    { at: [26, 0, 8], region: 'middlings', name: 'Registry Walk' },  // deck 177, Ring Five: the Count Office's street (canon)
    { at: [46, 0, 6], region: 'handsels', name: 'Handsel Rise' },    // deck 302, Ring Four: the Up Desk
  ],
  named: [
    { at: [0, 0, 3], name: 'Tallymead', avenue: 'Tithe Round', street: 'Docket Straight', hall: 'Tallymead Mill Hall', cook: 'Gita Farouk',
      centre: 'millhall', middle: 'slateboard',   // the Mill hall holds the draw night (§9 day two); the slate board is the Fallows' middle (§5)
      dish: ['jook with the Nine', 'Mill rice porridge, black vinegar and a spoon of the Nine for anyone who looks peaky.'] },
  ],
  centreNames: ['{block} Mill Hall', 'The {block} Mill Hall', '{avenue} Mill Hall', 'The Mill Hall on {street}'],
  mix: {
    rooms: [R.clinic, R.office, R.laundry, R.choir, R.worlds, R.letters],
    xl: { low: [['firstschool', 3], ['baths', 2], ['playhall', 1]], middle: [['upperschool', 3], ['baths', 2], ['reading', 2], ['workshops', 2]], high: [['dancehall', 2], ['baths', 2], ['reading', 2]] },
    l: { low: [['cotstore', 2], ['parbook', 1], ['square', 1]], middle: [['parbook', 1], ['square', 2], ['studio', 1]], high: [['lamprow', 2], ['stillroom', 1], ['parbook', 1]] },
    court: [['garden', 2], ['tables', 2], ['slateboard', 1]],
    centre: 'millhall', xlChance: 0.6,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [3, 5] },
  people: PEOPLE, station: STATION, hollow: HOLLOW, sound: SOUND,
  content: Object.assign({}, CITY, WORLD),
};
