// Sorrel, Herb Row: a steady drum, which gives its scarce things by age and puts a lid on everything.
// The design is content/drums/sorrel.md, the canon docs/sorrel.md; the ids every later builder uses are in KEYS.md
// beside this file. Data only: the looks, regions, words and settings are in the modules imported here.
import { BASE_LOOK, HOURS, hourLook } from './looks.js';
import { REGIONS } from './regions.js';
import { STATION, HOLLOW, PEOPLE, SOUND } from './setting.js';
import { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS } from './content_city.js';
import { FAMILY, GIVEN } from './content_names.js';
import { PLACES } from './content_world.js';
import { DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_finds.js';
import { CHATTER } from './content_chatter.js';

export const profile = {
  id: 'sorrel', name: 'Sorrel', row: 'Herb Row', kind: 'a steady drum', motto: 'Lids on.',
  title: { kicker: 'A steady drum on Herb Row', sub: 'Three nights in Sorrel' },
  titleSpawn: ['home', 1, 18.6],
  words: {
    centre: 'Mill hall', theCentre: 'the Mill hall', centres: 'Mill halls',
    centreBoast: 'the Mill table, free, under lids', centreToday: 'Today', centrePrompt: 'Ask at the hatch',
    guest: 'guest', station: 'Station Ring Two', stationSub: 'the glide platform, the Turns Board, the ring counter, the inn desk',
  },
  // Lidded cups lent and brought back. No Margin (guests sleep in inns) and no paid cooks (the Mill hall is free and run
  // by its regulars), so neither guestRight nor halls.
  customs: ['lids'],
  // Wednesday to Friday (section 9); arrival at 08:12; lamps up at 06:30, fade at 23:00; plain dawns, warm then white.
  clock: { days: ['Wednesday', 'Thursday', 'Friday'], after: 'another day', start: [1, 8.2], festive: 0, quiet: 0,
    lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },
  look: BASE_LOOK,
  regions: REGIONS,
  // the twelve Hours, spinward from Hare, which begins 45 degrees anti of round 0; each block shows its Hour on the court
  // rail and the street bands (looks.js, hourLook)
  hours: HOURS,
  blockLook: hourLook,
  // Cells are [layer, round, along]; round 0 is the home meridian, the middle of Heron (theta 45), and Rings are
  // along / 2 + 1. See KEYS.md for the decks and Hours.
  pinned: [
    { at: [0, 0, 3], region: 'doorsteps', name: 'the Tables' },        // Tide Steps, the home block, over Station Ring Two
    { at: [0, 81, 12], region: 'doorsteps', name: 'Chalk Stair' },     // the Chalk Stair Inn, deck 18, Ring Seven, Hare
    { at: [9, 14, 5], region: 'arcades', name: 'Ashgrove' },           // the Court at Ashgrove, decks 73 to 78, Ring Three, Bee
    { at: [2, 0, 8], region: 'bonedecks', name: 'Bone Day' },          // the Barrel, decks 31 and 32, Ring Five, Heron
    { at: [34, 42, 12], region: 'benches', name: 'Flute Row' },        // the Moth Organ, decks 225 to 229, Ring Seven, Moth
    { at: [55, 16, 8], region: 'ups', name: 'Robe Hook' },             // Emeric Laird's block, deck 361, Ring Five, Otter
  ],
  named: [
    { at: [0, 0, 3], name: 'Tide Steps', avenue: 'Tally Ringway', street: 'Gin Snicket', hall: 'Tide Steps Mill Hall', cook: 'Tamsin Ardley', middle: 'tables', centre: 'lidhall',
      dish: ['peppery broth', 'The ring counters\' broth, in a bowl instead of a cup. Sorrel\'s is peppery. The Row argues about it.'] },
  ],
  centreNames: ['{block} Mill Hall', '{block} Mill Hall', 'The {avenue} Mill Hall'],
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
