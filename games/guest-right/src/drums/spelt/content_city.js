// Spelt's word lists for the generated city (shapes as in src/content/city.js), from content/drums/spelt.md section 4.
// Spelt names things the way a farm, a bakehouse and a printing shop would: grains, field work, the bench and the oven's
// tools, the press, the early hour. None of Chervil's kitchen and cloth words as a block name (no Oven, Flour, Loaf,
// Leaven, Crumb, Bread, Bun, Crock, Lamp or Kettle), no herb names, none of Tansy's copying words.
//
// The generator's rules (src/city/city.js):
//   - city.js always joins a FIRST to a random LAST and cannot skip a join, so the design's rules (skip a join whose two
//     letters meet, Heellands; skip a join that is already a quarter name, Proofwell) are applied here: BLOCK_FIRST holds
//     every good join already made whole, and BLOCK_LAST is [''].
//   - BLOCK_FIRST is stepped through by address (i * 7 + j * 13 + L * 11), so it is shuffled with a fixed seed (no two
//     neighbouring entries tend to share a first half) and trimmed until its length is not a multiple of 7 or 13.
//   - BLOCK_WHOLE is 37 long, a prime.
//   - the given names leave out the named people of section 9 and Pell; their family names stay, being common.

// a small seeded generator, so the shuffle is the same on every load
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// the design's 40 first halves and 20 second halves (section 4)
const FIRST_HALVES = [
  'Emmer', 'Einkorn', 'Durum', 'Rye', 'Barley', 'Oat', 'Teff', 'Awn', 'Chaff', 'Sheaf', 'Stook', 'Swath', 'Tilth', 'Glean', 'Thresh', 'Winnow',
  'Flail', 'Sickle', 'Peel', 'Couche', 'Lame', 'Proof', 'Scald', 'Rack', 'Knead', 'Score', 'Bloom', 'Galley', 'Forme', 'Platen', 'Kern', 'Deckle',
  'Laid', 'Wove', 'Lark', 'Early', 'Spoon', 'Heel', 'Starter', 'Mother',
];
const SECOND_HALVES = ['stead', 'garth', 'field', 'bury', 'croft', 'acre', 'lea', 'sett', 'stow', 'ford', 'well', 'fold', 'bourne', 'hythe', 'ridge', 'hope', 'shaw', 'low', 'lands', 'gate'];

// every quarter name in section 3, so a generated block never takes a quarter's name
const QUARTER_NAMES = [
  'Ovenside', 'Peelstone', 'Soleworth', 'Couchend', 'Lame Row', 'Firstbake', "Two O'Clock", 'Hatchgate', 'Rackby', 'Proofwell', 'Doorsshut', 'Bannetton',
  'Scaldmark', 'Coolrack', 'Sixteen Ovens', 'Crustholm', 'Knockunder', 'Long Proof', 'Earlyset', 'Traybridge', 'Loadside', 'Ninthbake',
  'Settlebury', 'Longbench', 'Stoolhurst', 'Hearthless', 'Sillworth', 'Mantelcote', 'Kettlefold', 'Washday', 'Pegmoor', 'Doorstep End', 'Satchelby',
  'Ninebells', 'Shoeholm', 'Littlebench', 'Tuesday Green', 'Slatehurst', "Aunts' End", 'Coatpeg', 'Breakfast Rise', 'Lidbury', 'Crocksill', 'Homefold',
  'Galleyhurst', 'Formeby', 'Platen Row', 'Kernside', 'Leading Yard', 'Signature End', 'Sortswell', 'Quireholt', 'Deckle', 'Mouldworth', 'Laidmark',
  'Wovebury', 'Pulp Ings', 'Proofside', 'Spinebridge', 'Endpaper', 'Gutterhurst', 'Inkwell End', 'Long Run', 'Errata Yard', 'Colophon', 'Reissue',
  'Halfpastseven', 'Lateby', 'Slow Morning', 'Lamplate', 'Owlhours', 'Second Breakfast', 'Lie-in', 'Snooze End', 'Midnight Row', 'Afterhours',
  'Overslept', 'Lantern Lane', 'Lingermore', 'Elevenses', 'Dawdle', 'Supperlate', 'Notyetup', 'Clockback', 'Duskside Row', 'Very Late', 'Twelveholm',
  'Stookfield', 'Sheafhurst', 'Gleanings', 'Headland', 'Furrow End', 'Tilthby', 'Swathe', 'Stubblemoor', 'Balkside', 'Drillworth', 'Emmerholt',
  'Einkorn Rise', 'Ryeburn', 'Durum Yard', 'Awnbury', 'Chaffside', 'Threshold', 'Fallowmere', 'Seedlip', 'Stake Row', 'Sicklebend',
  'Second Draw', 'Declined', 'Turned Down', 'Not Yet Thank You', 'Upstairs', 'Handed On', 'Spare Key Rise', 'Fifty-Ninth', 'Halfweight', 'Gentle Stair',
  'Shawlby', 'Lettinghurst', 'Slowcote', 'Late Lift', 'Warm Seat', 'Kindly Rise', 'Afternoon End', 'Pillowmere', 'Saidno', 'Offered Twice', 'Stillhere',
];

// the design's 30 whole names, then 7 more in the same idiom (37, a prime)
export const BLOCK_WHOLE = [
  'Since Two', 'Shut Door', 'Fed Today', 'Heel End', 'Both Heels', 'Knocked Hollow', 'Cooling Rack', 'First Load', 'Last Load', 'Early Turn',
  'Lamps Up', 'Quarter Past', 'Twelve Spoons', 'Kept Crock', 'Sour Side', 'Long Fold', 'Sixteen Doors', 'Home Again', 'Road Boots', 'Spoon Left',
  'Fallow Year', 'Good Harvest', 'Thin Year', 'Laid Paper', 'Fourth Edition', 'Clean Proof', 'Late Lamps', 'Second Sowing', 'Stake Ninety', 'Upstairs',
  'Cloth On', 'One Bell', 'Twenty Rows', 'Hollow Knock', 'Last Sheaf', 'Under Cloth', 'Fold and Turn',
];

const flat = (s) => s.toLowerCase().replace(/[^a-z]/g, '');
const TAKEN = new Set(QUARTER_NAMES.concat(BLOCK_WHOLE).map(flat));

// every good join, shuffled with a fixed seed, trimmed off any multiple of 7 or 13
export const BLOCK_FIRST = (() => {
  const out = [];
  for (const a of FIRST_HALVES) {
    for (const b of SECOND_HALVES) {
      if (a[a.length - 1].toLowerCase() === b[0]) continue;      // Heellands, Awnwell: the letters meet
      const name = a + b;
      if (TAKEN.has(flat(name))) continue;                       // Proofwell, Stookfield: already a quarter
      if (name === 'Awnwell') continue;                          // the design names it as one to skip
      out.push(name);
    }
  }
  const rnd = mulberry32(0x5e17);
  for (let i = out.length - 1; i > 0; i--) { const k = Math.floor(rnd() * (i + 1)); const t = out[i]; out[i] = out[k]; out[k] = t; }
  while (out.length % 7 === 0 || out.length % 13 === 0) out.pop();
  return out;
})();
// names are whole in BLOCK_FIRST; the generator joins on nothing
export const BLOCK_LAST = [''];

// An avenue (spinward, where the floor climbs ahead) is FIRST + AVENUE word; a street (along the axis, level) FIRST + STREET word.
// The Baker's Arcade is canon and Ovenside's own: it is kept out of the generator.
export const AVENUE_LAST = ['Rise', 'Brae', 'Bank', 'Pitch', 'Mount', 'Slope', 'Steep', 'Lift', 'Hill', 'Climb'];
export const STREET_LAST = ['Furrow', 'Drill', 'Strip', 'Level', 'Rule', 'Balk', 'Course', 'Flat', 'Measure', 'Spread'];
// the design's 30 first words, then 32 more of grain, field, bench, press and the early hour
export const STREET_FIRST = [
  'Emmer', 'Einkorn', 'Durum', 'Rye', 'Barley', 'Oat', 'Awn', 'Sheaf', 'Stook', 'Glean', 'Thresh', 'Winnow', 'Flail', 'Sickle', 'Peel',
  'Couche', 'Lame', 'Proof', 'Scald', 'Knead', 'Score', 'Galley', 'Forme', 'Platen', 'Kern', 'Deckle', 'Lark', 'Early', 'Spoon', 'Heel',
  'Teff', 'Millet', 'Sorghum', 'Bran', 'Stubble', 'Tilth', 'Swath', 'Fallow', 'Headland', 'Seedlip', 'Stake', 'Sheave', 'Riddle', 'Sieve',
  'Banneton', 'Tray', 'Rack', 'Bench', 'Slate', 'Hatch', 'Cloth', 'Quire', 'Ream', 'Folio', 'Serif', 'Pica', 'Leading', 'Dawn', 'Waking',
  'Firstlight', 'Daybreak', 'Morrow',
];

// Family names: the design's 40, then more from everywhere, worn smooth.
export const FAMILY = [
  'Abiodun', 'Achterberg', 'Bakare', 'Bergamo', 'Castellanos', 'Dimitriou', 'Dlamini', 'Eklof', 'Esterhazy', 'Fonoti', 'Gathii', 'Gurung', 'Hakobyan', 'Halloway', 'Imbert', 'Jovic',
  'Kalnins', 'Kovalenko', 'Lindgren', 'Lomas', 'Marangu', 'Nakagawa', 'Nwosu', 'Ortiz', 'Oyelowo', 'Pacheco', 'Prakash', 'Quaye', 'Rasmussen', 'Sandoval', 'Szabo', 'Tembo',
  'Uribe', 'Valdivia', 'Wanjiru', 'Xiong', 'Yamada', 'Zubiri', 'Teague', 'Adeyemi-Lund',
  'Aalto', 'Abera', 'Acosta', 'Adomako', 'Ahlgren', 'Akinola', 'Alcott', 'Amadou', 'Andersson', 'Aranda', 'Arkwright', 'Asamoah', 'Aune', 'Babatunde', 'Bajrami', 'Balcerzak',
  'Banda', 'Barlow', 'Bekele', 'Benes', 'Bharadwaj', 'Birch-Okoye', 'Blanco', 'Bonsu', 'Brekke', 'Brennan', 'Caballero', 'Campbell', 'Carvalho', 'Chiweshe', 'Christensen', 'Cordova',
  'Croft', 'Dabrowski', 'Dahlberg', 'Darko', 'Delgado', 'Diop', 'Dragomir', 'Dubois', 'Ebner', 'Edvardsen', 'Ekwall', 'Emecheta', 'Engel', 'Espinoza', 'Fagerberg', 'Falconer',
  'Feher', 'Figueroa', 'Fiskaa', 'Fofanah', 'Gallagher', 'Garang', 'Gebre', 'Gilchrist', 'Grabowski', 'Gutierrez', 'Haglund', 'Hamada', 'Hargreaves', 'Hasegawa', 'Heikkinen', 'Holmberg',
  'Huerta', 'Ikeda', 'Inoue', 'Isaksen', 'Jablonski', 'Jakobsen', 'Jansen', 'Juhasz', 'Kagame', 'Kamau', 'Karlsen', 'Kawasaki', 'Kemp', 'Kiplimo', 'Koroma', 'Kristiansen',
  'Lagerlof', 'Lanza', 'Ledesma', 'Lehtonen', 'Lindahl', 'Lukic', 'Macharia', 'Madueke', 'Maldonado', 'Mattsson', 'Mbatha', 'Mendoza', 'Mikkelsen', 'Mokoena', 'Moller', 'Mutua',
  'Nagy', 'Nakamura', 'Ndegwa', 'Nordby', 'Nyambura', 'Obiora', 'Ochieng', 'Ogundipe', 'Okonkwo', 'Olafsson', 'Orozco', 'Osei', 'Pajari', 'Pedersen', 'Pellegrini', 'Pokorny',
  'Quintero', 'Rajan', 'Ramsey', 'Rantanen', 'Rojas', 'Rydberg', 'Salazar', 'Sarpong', 'Sekyere', 'Sjoberg', 'Soderlund', 'Solberg', 'Stanek', 'Tadesse', 'Takeuchi', 'Tamura',
  'Thorvald', 'Toivonen', 'Tsegaye', 'Ugwu', 'Valente', 'Varela', 'Vikander', 'Wachira', 'Waweru', 'Wikstrom', 'Yeo', 'Yildiz', 'Zelenko', 'Zuniga',
];
// Given names: the design's 40 less the named people of section 9, Pell and Ingo, then more from everywhere.
export const GIVEN = [
  'Anwen', 'Bastien', 'Bethan', 'Cormac', 'Delphine', 'Eluned', 'Greer', 'Hamid', 'Jessa', 'Jiro', 'Kalani', 'Lowen', 'Maelle', 'Niamh', 'Odalys', 'Perrin',
  'Rhian', 'Vashti', 'Yannick', 'Zuri', 'Aurek', 'Fitz', 'Benedek', 'Tamsin', 'Ade', 'Selby',
  'Abeni', 'Adaku', 'Agathe', 'Aksel', 'Alfie', 'Amaru', 'Ambrose', 'Anahi', 'Annelie', 'Arvid', 'Asha', 'Aster', 'Aurelie', 'Bao', 'Bea', 'Birgit',
  'Bosede', 'Cai', 'Caradoc', 'Ceinwen', 'Chioma', 'Cillian', 'Dafydd', 'Dagny', 'Deniz', 'Dilnoza', 'Ebba', 'Efe', 'Eirik', 'Elodie', 'Emrys', 'Esi',
  'Ffion', 'Finnian', 'Gaia', 'Gethin', 'Gulnara', 'Hallie', 'Hanne', 'Heddwyn', 'Hira', 'Ilse', 'Imani', 'Ines', 'Iolo', 'Ivar', 'Jaro', 'Jonas',
  'Kaito', 'Kerensa', 'Kesi', 'Klara', 'Kofi', 'Lark', 'Leocadia', 'Lior', 'Lisbet', 'Lucan', 'Maaike', 'Madoc', 'Mairead', 'Malia', 'Maren', 'Mathis',
  'Mehdi', 'Merryn', 'Mihai', 'Mirela', 'Naoki', 'Nerys', 'Nilufar', 'Noor', 'Oisin', 'Olamide', 'Orsolya', 'Osric', 'Petronella', 'Piran', 'Rafe', 'Ragnhild',
  'Rohana', 'Ronja', 'Rowenna', 'Sanne', 'Senna', 'Seraphine', 'Siddharth', 'Sigrid', 'Sunniva', 'Taavi', 'Talia', 'Tegan', 'Thea', 'Tiago', 'Tomasz', 'Ula',
  'Valeska', 'Veikko', 'Wendeline', 'Wilhelmina', 'Yaw', 'Yerlan', 'Ysolt', 'Zainab', 'Zelda', 'Zoltan', 'Emeka', 'Folasade', 'Hiroko', 'Kwesi', 'Leilani', 'Mosi',
];

// Trades for the small shops (section 3's mixes, section 5's three new shops). id and kind are what lot modules register by:
// the shared builders take greens, larder, herbs, noodles, tea, mender, tailor, dyer, chairs, flutes, books, toys, second,
// crocks and laundry; hatch, paperworks and stakes are Spelt's own (KEYS.md). Spelt's bread is sold at the hatch, so there
// is no baker here.
export const TRADES = [
  { id: 'hatch', kind: 'food', names: ['Lamp Lit', 'One Bell', 'Since Two', 'Under Cloth', 'Knocked Hollow', 'The Corner Hatch', 'Half Past Four', 'First Load Out'], sub: 'night loaf 1.00 · sour 1.10 · bun 0.25 · heels at the back door after ten' },
  { id: 'greens', kind: 'food', names: ['Lit Racks', 'Leaf and Lid', 'Half a Tomato', 'Under the Lamp', 'Greens for Broth', 'The Green Shelf', 'Weighed at Five', 'Racks and Rows'], sub: 'lamp-grown · open at half past four with the hatch' },
  { id: 'larder', kind: 'food', names: ['Seven Crocks', 'Sour and Kept', 'The Cool Back', 'Pickles for Pockets', 'Black Garlic', 'Five Weeks Down', 'Soft Cheese', 'Crock and Rind'], sub: 'vat cheese · pickles · garlic aged on the loop' },
  { id: 'tea', kind: 'food', names: ['Before the Lamps', 'Second Pot', 'The Early Cup', 'Steeped Since Four', 'Crust and Cup', 'The Long Pour', 'Lids On', 'Tea for the Crews'], sub: 'tea · vat coffee 0.15 · a crust to dip' },
  { id: 'herbs', kind: 'food', names: ['A Sprig for the Table', 'Pot and Cutting', 'Green for Broth', 'The Lamp Shelf', 'Herbs on Toast', 'Tied for a Host', 'Bitter Nine', 'Three Hundredths'], sub: 'sprigs tied for a host · 0.03' },
  { id: 'noodles', kind: 'food', names: ['Pulled at Nine', 'Same Gluten', 'Clear Broth', 'The Noodle Bench', 'Several a Bowl', 'Cold at Ten', 'Broth and Strand', 'Lid On'], sub: 'pulled from the night loaf\'s gluten · cold noodles after ten' },
  { id: 'mender', kind: 'craft', names: ['Road Mends', 'Read the Mends', 'Elbow and Knee', 'Whites Patched', 'Shown Gladly', 'Darned at Two', 'Nine Different Ways', 'Sleeves Rolled'], sub: 'mending that shows · road clothes read and kept' },
  { id: 'tailor', kind: 'craft', names: ['Whites Made', 'Hem Weights', 'Let Out', 'Knees Doubled', 'Caps in Crust', 'Taken In', 'Aprons Cut', 'For Half a G'], sub: 'bakers\' whites · press aprons · hems weighted for the High decks' },
  { id: 'dyer', kind: 'craft', names: ['Rye Dusk', 'Grain Gold', 'Before Dawn', 'Dipped Twice', 'Oat and Linen', 'Second Colour', 'The Warm Vat', 'Proof Blue'], sub: 're-dyed for a tenth of a kay' },
  { id: 'chairs', kind: 'craft', names: ['Sat In', 'Rush Again', 'Peel Ash', 'Four Legs Again', 'The Glue Pot', 'Armchairs Up', 'Second Seat', 'Rungs and Rails'], sub: 'chairs remade · armchairs carried up to the High decks' },
  { id: 'flutes', kind: 'craft', names: ['One Metre Twenty', 'Late Notes', 'Tuned at Ten', 'The Long Bore', 'In This Air', 'Bore and Key', 'Lessons Saturday', 'Ten Sharp'], sub: 'heliox flutes · tuned in this air · opens at ten' },
  { id: 'books', kind: 'craft', names: ['Printed Here', 'Four Books Before', 'Lent a Month', 'The Book Room', 'Spine and Thread', 'Read Aloud', 'Colophon', 'Back to the Vat'], sub: 'books printed in Spelt · lent, never sold' },
  { id: 'toys', kind: 'craft', names: ['Lent and Back', 'The Toy Library', 'Spinballs', 'Mind the Wheels', 'Scuffed and Mended', 'Borrowed Twice', 'Top Shelf', 'Back by Slow Line'], sub: 'toys lent · mended between borrowers' },
  { id: 'second', kind: 'craft', names: ['Handed On', 'With Its Card', 'Third Owner', 'From a Wander Year', 'Still Good', 'Had Before', 'The Odd Shelf', 'Kept Going'], sub: 'second-hand · every thing with its card' },
  { id: 'crocks', kind: 'craft', names: ['Lidded', 'A Crock at Eight', 'Glaze and Lid', 'Leave a Spoon', 'Lids Matched', 'Reglazed', 'The Kiln Shelf', 'Odd Lids'], sub: 'crocks for starters · a lidded crock for a child of eight' },
  { id: 'paperworks', kind: 'craft', names: ['Five Books Before', 'Laid and Wove', 'Card Home', 'Stubs Free', 'The Drawer Shop', 'Remade Today', 'Something to Say', 'String and Stamp'], sub: 'remade paper · cards home 0.03 · pencil stubs free' },
  { id: 'stakes', kind: 'craft', names: ['Sleeve On', 'Edges Set', 'Stakes for Eights', 'Pads and Pouches', 'Cut Low', 'The Lending Wall', 'Grain Gold Stakes', 'Flail and Sieve'], sub: 'sickles lent with a sleeve · stakes cut for this year\'s eights' },
  { id: 'laundry', kind: 'service', names: ['The Night Price', 'Whites at Three', 'Folded by Lamps', 'Odd Socks', 'Round Doors', 'Bag Four', 'Wash at One', 'The Warm Rail'], sub: 'the night price from 01:00 · bakers\' whites at 15:00' },
];

// What a block's centre offers today: [name, line] (section 4). In a crock hall the hall keeper says "Today it is <name>.
// <line>"; in an oven hall the night's baker does. The Mill table is free; the bread on it is the block's hatch's.
export const HALL_DISHES = [
  ['night loaf and broth', 'Mill broth, malty, with a loaf to tear. What the crews eat at half past four.'],
  ['jook with toast soldiers', 'Mill rice porridge and a night loaf cut into strips. Children dip. So does everyone.'],
  ['sour loaf and soft cheese', "The vats' soft cheese and a sour loaf. Dulse's Spelt bay serves the same and says so."],
  ['heel soup', "Yesterday's heels in a broth with greens. Spelt wastes nothing and least of all crust."],
  ['steamed buns, plain', 'Soft as a pillow. Lidded, because they go cold in a breath.'],
  ['bread pudding', "Yesterday's loaves, vat egg, sugar, held overnight on the loop. A slice each and a fight for the corner."],
  ['flatbreads off the stone', 'Seared once, for everybody. Searing costs power, so the hall does it all at once.'],
  ['toast and black garlic', 'Garlic aged on the loop five weeks till it is sweet. On toast. On more toast.'],
  ['noodles in clear broth', 'Pulled from the same gluten as the night loaf. Not one noodle a bowl. Several.'],
  ['mycelium stew and a cottage loaf', "The stew is from the Keel's steak halls. The loaf has a hat on it."],
  ['cheese puffs', 'Sour-starch cheese bread. They go in a basket and come out of it fast.'],
  ['crackers and pickles', "Hard bread for the night shift's pockets, and seven pickles from seven crocks."],
  ['barley-style starch soup', 'Cut like grain, which it is not. The Seed Rows will tell you so.'],
  ['harvest porridge', 'One spoon each of real grain on top, from the plots, for harvest week only. Chew it. That is the point.'],
  ['sugar buns', 'For a birthday in the block. One each. Under a cloth.'],
  ['pea-style soup and a sour loaf', 'Green, thick, honest. The peas are a starch made to behave.'],
  ['dumplings, pan-seared on one side', "The hall's one sear of the day, shared out."],
  ['the crust plate', "Every crust left in the block's hatches at ten, toasted with oil and herbs. Better than it sounds."],
  ['sweet rice with gold syrup', 'Coloured gold for harvest week. Not with anything that grows.'],
  ['tomato toast', 'Half a tomato each on a slice. The hall saves for it all month.'],
  ['green broth and rye-style rolls', 'The rolls are dark and dense and named for a grain the Seed Rows grow in plot block 90.'],
  ['homecoming breakfast', 'For a wanderer home this week: everything above, a little of each, and the table stands while they eat.'],
  ['cold noodles', "Late Clock style, eaten at ten in the morning with yesterday's crust."],
  ['as the keeper likes', 'No slate. "Bread, broth and whatever I felt like. Lids on."'],
];

// One line on each lobby board (section 4's twenty, then ten more, each with a number).
export const BLOCK_PRIDE = [
  'Its hatch has opened at 04:30 on 41,000 mornings running and been late twice, both times for a birth.',
  'Its crock hall holds 1,012 household crocks, every one registered, and lost 0 to a blight in 300 years.',
  '31 of its wanderers came home this year, and its table went to the ring with hand lamps for every one.',
  'Its children have sown 2,400 rows in the plots since the stake register began, and 2,399 came up.',
  "Its laundry ran 6,100 loads at the night price and shrank one baker's whites, which have been forgiven.",
  "Its oldest resident is 114, took the guild's High-deck flat at 109, and still goes down at two.",
  'Its choir has 11 voices, sang at 4 homecomings this year, and was on time for 1.',
  'Its block court finished before nine on 49 Wednesdays of 52.',
  'Its proving room has proved 1.2 million loaves and let 3 go flat, all on one night that nobody mentions.',
  'Its book room has lent 22,000 books printed in Spelt, on paper that has been, on average, 4 books before.',
  'Its stair has 26 flights and the same handrail, mended in 140 places by people who were up early anyway.',
  'Its toy library lent 8,800 toys and had 8,800 back, one of them by slow line from Kelp Row.',
  'Its spinball side beat Sixteen Ovens 14 to 2 at 14:00, and Sixteen Ovens says it was asleep, which is true.',
  'It gave its 1 third by leave this year, out loud, in 6 minutes.',
  'It keeps 3 spare beds made for wanderers who are on their way home, and lends them to nobody.',
  'Its card room received 640 cards home this year, from 9 rows, and read every one aloud on the evening it came.',
  'Its hatch sold 365,000 loaves this year, 1,000 a morning, 1 for every 3 people.',
  'Its oldest crock is 268 years old and has been fed every day, on 3 different decks, by 7 households.',
  'Its court plot grew 4 kg of barley this year from 12 m² and gave the first ear to the youngest child.',
  'Its late-clock vote has gone the same way 9 years running, 211 to 96 the first time.',
  'Its commons ovens were booked 340 nights this year, and 41 of the loaves were somebody\'s first.',
  'Its 6 hand lamps for homecomings have been signed out 212 times and come back every time by breakfast.',
  'Its hatch bell rings once at 04:30 and has rung three times on 8 mornings, every one a birth.',
  'Its eights sowed 20 rows under stake 53,301 this year, and all 20 children could find their own.',
  'Its card room map has 14 threads out at once, and the longest goes round Kelp Row the long way.',
  'Its proving room door has been left open 0 times since the apprentice of last Tuesday.',
  'Its homecoming breakfasts this year ran to 31, and the table stood through every one of them.',
  'Its crock keeper has kept the feeding ledger for 38 years and missed 2 days, both written down.',
  'Its stair lamps fade at 21:00 and its children know the exact minute, and are in bed for 1 of them.',
  'Its wanderers have brought 46 spoons home to Pell this year, and Pell wrote 46 cards that say home.',
];

// Short notices for a block's boards and pillars: [title, line, line], each line about 38 characters. {block} is the next
// block spinward, {avenue} this block's avenue. These are true in any quarter of Spelt; each region's own boards
// (section 3 and 10) are in REGION_NOTICES below, for when the court and street boards read a region's list.
export const NOTICES = [
  ['Lamps', 'Up at 04:30. Down at 21:00.', 'Yes, 04:30. We know.'],
  ['Mill table', 'Free. Broth from 04:30.', 'Bread you buy, at the hatch.'],
  ['Spoons', 'Through the Gate first.', 'Then the library. Then the mother.'],
  ['Leave a spoon.', 'Pell\'s, deck 17, the Baker\'s Arcade.', 'Follow the wanderers.'],
  ['Guests', 'Three nights. Hollow, an hour a day.', 'Bread at 04:30. Yes, 04:30.'],
  ['Crock hall', 'Feed before school.', 'One spoon of flour, one of water.'],
  ['Crocks', 'Nothing unlabelled after Friday.', 'Cards on every crock, please.'],
  ['Card room', 'Cards from the road read aloud', 'at 19:00, the evening they land.'],
  ['Home this week', 'Hand lamps at the ring, 04:30.', 'Sign them out the night before.'],
  ['Hand lamps', 'Twenty-four in the box.', 'Back by breakfast. Charged.'],
  ['Homecoming', 'Breakfast at the crock hall, 08:00.', 'The table stands. Eat slowly.'],
  ['Block court', 'Wednesday, 19:00, in the court.', 'Out loud. Done before nine.'],
  ['Leave asked', 'A third, by leave, next Wednesday.', 'Both families. Cake from both.'],
  ['Laundry', 'The night price from 01:00.', 'Whites in bag 4.'],
  ['Baths', "Bakers' hour, 10:00 to 14:00.", 'The steam is theirs till two.'],
  ['Second draw', 'High-deck flats the guild gave back.', 'Anyone over ninety. Cake.'],
  ['Cloth on every loaf', 'The air takes the heat.', 'A bare loaf says something.'],
  ['One bell', 'The hatch rings once at 04:30.', 'Three bells is a birth. Forgive it.'],
  ['Quiet please', 'A baker asleep on {avenue}.', 'Close doors with a hand on the edge.'],
  ['Lost', 'A child\'s crock, blue glaze, lidded.', 'Fed. At the block office.'],
  ['Found', 'One road boot, four mends on it.', 'Its owner is home. Ask at the desk.'],
  ['Plot turn', 'This week\'s turns are on the board.', 'Knee pads at the pavilion box.'],
  ['Eights', 'This year\'s stakes are in.', 'Come and watch them sow, Thursday.'],
  ['Commons ovens', 'Book a deck at the oven hall.', 'Doors shut between loads.'],
  ['Lent', 'Our long peel, to {block}.', 'Back before two, please.'],
  ['Thank you', 'To {block}, for the loan of a rack.', 'It is coming back with buns on it.'],
  ['Spare bed', 'Made for a wanderer due home.', 'Do not borrow it. We know.'],
  ['Choir', 'Wednesdays, 20:00.', 'Eleven voices. One of them keen.'],
  ['Hours wanted', 'Two hours a week, reading aloud.', 'Not in a baker\'s voice.'],
  ['Spinball', 'Low decks league, 14:00.', 'Before the bakers\' bedtime.'],
  ['The stair', 'Stair lamps fade at nine.', 'Hand lamps hang by every door.'],
  ['Clinic', 'Day shift 05:00 to 13:00.', 'Burns first, then everyone.'],
  ['Booking Day', 'The late clock petition again.', 'Bring a pencil. Bring a band.'],
  ['Wanted', 'A pair of hands at the hatch, 04:30.', 'Paid in loaves and an hour.'],
  ['Gin', 'Cellars shut at 20:00.', 'Everyone is in bed by nine.'],
  ['Harvest', 'Reapers wanted, 05:00, any block.', 'Sign at a pavilion. Bring a hat.'],
  ['The Press', 'Books back to the book room.', 'Your book is somebody\'s next paper.'],
  ['What will you do now', 'Asked of every wanderer home.', 'Answer it differently each time.'],
  ['Swap', 'Our plot turn Tuesday for yours', 'on Thursday. We have a naming.'],
  ['The other heel', 'A wanderer home leaves a spoon', 'and is given the other heel.'],
];
// Each region's boards (sections 3 and 10), in the same shape.
export const REGION_NOTICES = {
  ovenside: [
    ['Hatch times', 'Bread from 04:30. Gone by 09:00.', 'Knock quietly. We are asleep upstairs.'],
    ['Quiet street', '09:00 to 17:00. This arcade sleeps.', 'Carts on rubber.'],
    ['Oven 7 is down', 'Its loaves are in 6 and 8 tonight,', 'which is why 6 and 8 are cross.'],
    ['Proving room', '300 loaves went flat on Tuesday.', 'We are not angry. We are measuring.'],
    ['Guild draw', '41 High-deck flats offered. Taken 4.', 'Declined 37. Good luck upstairs.'],
    ['Lost', 'One peel, ash, PEELSTONE 3 burnt in.', 'Found peels to the guild hook.'],
    ['Spinball, 14:00', 'Couchend 11 · Lame Row 9 · Firstbake 9', 'Sixteen Ovens 2 (asleep).'],
    ['Prices', 'Night loaf 1.00 · Sour 1.10 · Bun 0.25', 'The heel is not the raft loaf.'],
    ['Night crews', 'Walk anti on the left.', "Bakers' carts on the right."],
    ['Block court', 'Moved to 13:00.', 'Most of us will be awake by then.'],
  ],
  settles: [
    ['Block court', 'Wednesday 19:00 · noise · heat', 'a third by leave · home this week: 3'],
    ['Home this week', "The Adeyemi-Lunds' eldest, Monday.", 'Hand lamps at the ring, 04:30.'],
    ['Choir', 'Wednesdays 20:00. We are eleven.', 'Bring cough sweets for Ingo.'],
    ['Laundry rota', 'Night price from 01:00.', 'Ovenside sets theirs at 15:00. Enough.'],
    ['Found on the stair', "A child's crock, blue glaze. Fed.", 'In the block office.'],
    ['School gate', "The eights' stakes are in. Block 17.", 'Watch them sow, Thursday 09:00.'],
    ['Spare bed, 5-14', "A wanderer's, kept made.", 'Do not borrow it. We know.'],
    ['Tea dance', 'Cancelled. The urn is being mended.', 'So is Morwenna.'],
    ['Crock hall', 'Feed before school.', 'Nothing unlabelled after Friday.'],
    ['Card room', 'Cards read aloud at 19:00.', 'Bring a chair.'],
  ],
  press: [
    ['Press tally', 'Laid 412,000 · bound 1,960', 'Back for pulping 2,110. As it should be.'],
    ['Proof readers wanted', 'Mornings. Read slowly.', 'Do not read the end first.'],
    ['Colophon', 'Says four books before. It was five.', 'The fifth was cookery. It stays.'],
    ['To the hatch opposite', 'Your 04:30 bell is a lovely sound.', 'We hear it at 04:30.'],
    ['Lost', 'A composing stick, PLATEN ROW 9.', 'The line in it is a love letter.'],
    ['Petition', 'Lamps at 06:00. 3,104 names.', 'Below it: 18 names, all in flour.'],
    ['Return room', 'Read the first page aloud', "and it's yours. To the vat on Friday."],
    ['Out this week', 'Herb Row 6 · Grain Row 11', 'Kelp Row 1, slow line.'],
    ['Type sorting', 'After school. Paid in buns.', 'No eating the type.'],
    ['Proof table', 'Pencil only.', "'No' is not a correction."],
  ],
  late: [
    ['The late clock', 'Lamps up 07:30. Down 00:00.', 'Voted 211 to 96, and every year since.'],
    ['To the corner hatch', 'One bell, please. One.', 'The baby heard all three.'],
    ["Yesterday's heels", 'Back door of Crustholm, 10:00.', 'Half price. Better. We have decided.'],
    ['Petition', 'Lamps at 06:00. 31,400,000 names.', 'Lost 38 to 59. See you next year.'],
    ['Late supper', '21:00. Second sitting 22:30', 'for the Keel. Nobody eats alone.'],
    ['Flute', "Thursdays 22:00, the hall's back room.", 'Early-block children: go to bed.'],
    ['Lost', 'One alarm, brass, very loud, unused.', 'Probably thrown.'],
    ['Dance', 'Saturday, 23:00 till lamps down.', 'The band is from Ovenside. Clap.'],
    ['Quiet before 07:30', 'We know the hatch has a bell.', 'We have asked.'],
  ],
  seedrows: [
    ['Plot turn', 'Blocks 112 to 115 · harvest', '06:00 at pavilion 41 · bring a hat'],
    ['Seed tally', 'Threshed 4.1 t · kept 0.41 t', 'To the Gate 3.66 t · to Pell, 1 sack'],
    ['The bread', 'Has no grain in it. With love.', 'The raft loaf has a handful.'],
    ['Lawn petition', '36 in 100 last time. To the 36:', 'the lawns are in Sorrel.'],
    ['Lost', 'A sickle sleeve, STOOKFIELD 9.', 'It keeps the blade off your hip.'],
    ['Stake register', 'A stake fallen over? Do not push it.', 'Bring it to the clerk.'],
    ['Tea dance', 'After harvest, Friday, at 0.57 g.', 'Lift your partner. They are stiff.'],
    ['Seed room', 'Germination counts at 10:00.', 'Count twice, write once.'],
    ['Stakes', 'Sickles lent, sleeves on.', 'Return by 12:00.'],
  ],
  givenback: [
    ['Second draw', 'Flats given back 37 · drawn 37', 'Bring your card and your patience.'],
    ['To the four bakers', 'We hear the lift at two.', 'We do not mind. We are ninety-five.'],
    ['The stair lamps', 'Who keeps them, block or plots?', 'Block court, Thursday. Again.'],
    ['Choir', 'Mondays 15:00. Twenty voices.', 'The reapers\' song, a tone lower.'],
    ['Spare room, 9-21', 'Two hours a week, reading aloud.', 'Not in a baker\'s voice.'],
    ['Found', 'A grain gold shawl, an ear of barley.', 'Somebody\'s harvest. At the desk.'],
    ['Hollow, our hour', 'Tuesdays 05:00.', 'The plots at dawn. We are up anyway.'],
    ['Bread cart', 'From Ovenside, 06:00.', 'Late on Thursdays. Pell.'],
    ['Garden lamps', 'Two square metres at plot light.', '4 kays a day. Ask at the desk.'],
    ['Tea dance', 'Sunday 15:00 · half a g', 'Lifts encouraged.'],
  ],
};

// What people say about living at their weight, in Spelt. The Low decks have the ovens and the stations, the Middle decks
// the Press and most of the Settles, the High decks the Given-Back and the Seed Rows over the plots.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here, and the ovens. The arcade is lit from half past one, and it is the only street that is.',
    'Four hundred metres to the ring. The bakers sell to the crews coming off the platforms, and the crews walk home anti with a loaf each.',
    'Children on the Low decks learn to whisper after three in the afternoon. Every second door is a baker asleep.',
    'A loaf weighs what it weighs down here. So does a rack of forty, and the hands say so at two in the morning.',
    'Flour dropped off a bench lands a centimetre and a half anti. Less than a baker\'s thumb. Nobody here notices.',
    'You can smell the first load at the stair head by a quarter past four. The lamps come up after the smell does.',
    'Down here the night crews and the bakers pass each other at half past four, one going to bed and one getting up.',
    'A spinball thrown spinward on the Low decks dives like it means it. The bakers\' league plays at two in the afternoon, before bed.',
    'Families take the Low decks for the schools and the hatches. Then the children grow up and move up, and come down for bread.',
    'The capsules from the slow line come in under our feet. When somebody\'s table goes down with hand lamps, the whole stair knows.',
    'My knees say ninety-seven hundredths of a g. My knees were up at two.',
    'Heavy decks, heavy peels. The bakers lift with their knees and their grandmothers\' advice.',
    'The guild offers the old bakers a flat up top, and down here they say no, and go down to the ovens at two.',
    'Ovenside sets its laundry at three in the afternoon. The rest of the Low decks set theirs at one in the morning, and we argue.',
  ],
  middle: [
    'Most of Spelt lives on the Middle decks: the Settles, the Press, the Late Clock. The Low and High decks are the ends of us.',
    'Two and a half minutes to the plots from here. We go at our turn and come back with chaff in our collars.',
    'The presses thump through the walls from eight to six. The Settles call it the drum\'s heartbeat. The Press calls it work.',
    'Our hatch has three loaves left by half past eight. On the Middle decks you buy early or you buy yesterday\'s.',
    'Lowest dose in the drum on these decks. Everybody above and below us is the shielding, bakers included.',
    'Seven-tenths of a g is a good weight for a press. A forme of type stays where you put it.',
    'A cab from here to Pell\'s is about four minutes. Every wanderer on the far side has asked us the way.',
    'The Late Clock blocks are mostly on these decks. You can walk from 04:30 into 07:30 by crossing an avenue.',
    'Paper dries well at this weight. The sheets hang straight in the galleries and drift a little anti.',
    'You walk a little slower up here, about a metre and a sixth a second. The Settles walk at whatever the school bell says.',
    'Our children go down for spinball and up for the plots, and come home to the middle to argue about both.',
    'Halfway between the ovens and the plots, and a couple of minutes from either. That is the whole argument for the Middle decks.',
    'Most of the drum\'s card rooms are on these decks. Most of the threads on the maps start here.',
  ],
  high: [
    'Half a g is kind to old knees. That is why the Given-Back live up here, in the flats the bakers turned down.',
    'Four decks of stair to the plots. Rails both sides, a bench at every turn, and somebody arguing about who keeps the lamps on.',
    'The bread cart comes up from Ovenside at six. If it is late, the baker was talking to Pell.',
    'The guild offered this flat to a baker of ninety-three. He thought about it for four minutes, between loads.',
    'Full noon at seven up here, under the plots. The Seed Rows know what time it is by their knees.',
    'The flats up here are the brightest in the drum. The bakers said no to the light, and we said thank you.',
    'A jar knocked off a shelf at half a g takes its time. You can catch it, at ninety, if you were looking.',
    'Grandchildren come up for the light and the plots, and go back down for the noise and the hatches.',
    'We walk about a metre a second up here. It is not slowness. The floor simply arrives later.',
    'Half the deck is over ninety and won a draw to be here. The other half is visiting, or reaping.',
    'At half a g I can lift my grandson. I could not lift him at the rim when he was two.',
    'Four old bakers on every stair, and the lift goes at two in the morning. We hear it. We are up as well.',
    'The elders\' hour in the Hollow is at five on Tuesdays. The plots at dawn cost nothing but getting up.',
    'Tea poured from a height bends spinward up here. Seventy years of pouring, and I still watch it.',
  ],
};
// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'Chalked on a landing: QUIET AFTER 15:00 · BAKERS ASLEEP.',
  'A hand lamp on a hook, with a tag: FOR HOMECOMINGS. SIGN ME OUT. BACK BY BREAKFAST.',
  'Pinned to the rail: the stair lamps fade at nine. So should you.',
  'Chalked low down, at a child\'s height: KNOCK THE BOTTOM. Under it, in another hand: NOT ON DOORS.',
  'A card from the crock hall: FEED YOUR CROCK ON THE WAY DOWN. IT IS ON THE WAY.',
  'A chalk tally by the door, in fives, under the words UP AT TWO AND WALKED IT.',
  'Pencilled on the wall: stair race, Tuesday, twenty-six flights in six minutes, by a baker going down at two.',
  'Chalked arrow: BREAD CARTS USE THE CAB. THE STAIR IS FOR PEOPLE AWAKE ENOUGH.',
  'A coat on a hook, road-mended in four ways, with a card: FOUND ON THIS LANDING. SOMEBODY IS HOME.',
  'Chalked: 04:30. Under it, in another hand: WHY. Under that, in flour: BECAUSE.',
  'A clinic card: one deck is four metres of climb. Three a day, it says, and breakfast first.',
  'Pinned by the door: a bread bag on a hook, a name on the flap. MINE. HANDS OFF. IT HAS A LOAF IN IT.',
];
// Cards found on a table or a board in a block's court.
export const COURT_CARDS = [
  'Block court, Wednesday 19:00. Matters: noise from the Press next door; deck 4 too warm since the new oven; a third by leave.',
  'Leave asked: a third child. The court hears it next Wednesday, out loud. Both families say they will bring cake.',
  'Court plot: barley, sown 61 days ago. First ear to the youngest child, by custom.',
  'Home this week: three of ours. Hand lamps at the ring, 04:30. Their tables ask for six more of us.',
  'Choir, Wednesdays at 20:00. Eleven voices. Altos wanted. Tenors wanted. Basses: we have Ingo.',
  'Found in the court: one small lidded crock, a name on the lid in the clinic\'s pen. Fed this morning. At the office.',
  'Last week the court sat forty minutes. Matters: four. Done: four. Home by nine.',
  'The late clock vote is next Booking Day. This block keeps the drum\'s hours. Your face is on the early side.',
  'To whoever left a sheaf hung head down on the court rail: it is lovely. It is also dropping seed on the bench.',
  'Spare bed in 5-14, kept made for a wanderer due home in nine days. Please stop borrowing it.',
  'Swap wanted: our plot turn on Tuesday for any turn on Thursday. We have a naming.',
  'Sit on the ovenstone. It is the loop. It is warm. It is free. Bakers before ten.',
  'The card room reads tonight at 19:00: a card from Kite Row, eleven seconds old. Bring a chair.',
  'The homecoming breakfast is Tuesday at 08:00. The table stands while they eat. Practise standing.',
  'Crocks on the wall: 1,012. Fed this morning: 1,011. The ledger knows which.',
  'Lost: a bread bag with a lid flap and yesterday\'s loaf in it. The loaf can stay lost. The bag cannot.',
  'The commons ovens: deck four free tonight. Book it on the slate. Do not open the door to look.',
  'This year\'s eights sow on Thursday at 09:00. Plot block 17. Come and watch, in your turn.',
  'Tea in the court after the sitting. Cups lent, cups back, lids on.',
  'Somebody left a basket of yesterday\'s heels on this table. It is a gift. The Late Clock has been told.',
  'Noise: the spinball after 15:00. Ovenside asks again. The court asks the spinball to stop at three, when the bakers do.',
  'To the wanderer home this week who answered "what will you do now" eleven different ways: well done.',
];
