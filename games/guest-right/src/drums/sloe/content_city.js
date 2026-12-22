// Sloe's word lists for the generated city (shapes as in src/content/city.js), from content/drums/sloe.md section 4.
// Names are woods and hedges, bark and grit, slate and listening. None is copied from Chervil's lists, none is an animal,
// a fire word, a weather word or another drum's name.
//
// The generator's rules (src/city/city.js):
//   - BLOCK_FIRST (101) and BLOCK_WHOLE (61) are prime, so neighbours never share a name;
//   - every LAST begins with f, h, s, d, l, m, t, g, b or w (the design's letters), and no FIRST ends in any of them or in 'ck';
//   - no FIRST ends in a LAST's own word: the design's 'thorn' and 'den' are left out of BLOCK_LAST, since the generator
//     cannot skip Hawthorn + thorn or Linden + den, and 'hope', 'mead' and four others make the list up to 25.
//   - the given names leave out the named people of section 9 (their family names stay: Takeda is a common name).

// the design's 41 first halves, then 60 more in the same idiom
export const BLOCK_FIRST = [
  'Alder', 'Rowan', 'Holly', 'Elder', 'Linden', 'Aspen', 'Bracken', 'Fern', 'Lichen', 'Hawthorn', 'Cedar', 'Maple', 'Ivy', 'Briar', 'Osier', 'Lime',
  'Box', 'Myrtle', 'Bark', 'Slate', 'Rake', 'Pumice', 'Linen', 'Cork', 'Cane', 'Pine', 'Cone', 'Acorn', 'Copse', 'Spinney', 'Coppice', 'Dapple',
  'Murmur', 'Echo', 'Pause', 'Moor', 'Heather', 'Clover', 'Teak', 'Oaken', 'Silver',
  'Oak', 'Lilac', 'Poplar', 'Lavender', 'Bay', 'Fir', 'Guelder', 'Medlar', 'Cherry', 'Hollin', 'Bryony', 'Primrose', 'Campion', 'Celandine', 'Anemone', 'Pebble',
  'Shale', 'Calico', 'Ink', 'Ledge', 'Plank', 'Rafter', 'Whisper', 'Hearken', 'Muffle', 'Shade', 'Glimmer', 'Pale', 'Grey', 'Dun', 'Withy', 'Wicker',
  'Rattan', 'Ilex', 'Olive', 'Sycamore', 'Plane', 'Burr', 'Gorse', 'Furze', 'Bilberry', 'Damask', 'Mistletoe', 'Woodbine', 'Hop', 'Vine', 'Sap', 'Resin',
  'Grain', 'Drove', 'Cloister', 'Lantern', 'Shutter', 'Curtain', 'Baffle', 'Hessian', 'Jute', 'Hemp', 'Spruce', 'Sere',
];
export const BLOCK_LAST = [
  'fall', 'fen', 'holt', 'hedge', 'shaw', 'stead', 'dim', 'ley', 'lees', 'mere', 'moss', 'tree', 'grove', 'glade', 'bank', 'brake', 'wood', 'hurst',
  'field', 'heath', 'dell', 'wold', 'hay', 'hope', 'mead',
];
// the design's 31 whole names, then 30 more
export const BLOCK_WHOLE = [
  'Long Ride', 'Glade End', 'Soft Soles', 'the Raked Ring', 'Grey Grit', 'Two Slates', 'Under Yew', 'Birchlight', 'the Pale Stand', 'Low Canopy', 'Moss Step',
  'the Listening', 'Half Hush', 'Spoons Only', 'Seven Birches', 'Old Stem', 'Thirty Yews', 'Bark and Grit', 'the Rides', 'Dim Reach', 'Fernbed', 'Stump End',
  'Leaf Litter', 'Pale Bark', 'Ringwood', 'the Clearing', 'Heartwood', 'Sapling', 'Knot Garden', 'Last Birch', 'Wild Garlic',
  'Felt Doors', "Rakers' Rest", 'Nine Yews', 'the Bark Path', 'Grit Circle', 'Needle Beds', 'Slate Hooks', 'Chalk Tins', 'the Long Listen', 'Two Benches',
  'Low Bough', 'Pale Stems', 'the Copse', 'Fallen Birch', 'Spoon and Slate', 'the Quiet End', 'Mushroom Logs', 'Sap Run', 'Hedge End', 'Haw Hedge',
  'Fern Steps', 'Seventeen Rings', 'the Stakes', 'Bench by the Yew', 'Slate Ledge', 'Ramsons', 'Green Dim', 'the Shade', 'the Kept Wood', 'Lichen Wall',
];
// An avenue (spinward) is FIRST + AVENUE word, a street (along the axis) FIRST + STREET word.
export const AVENUE_LAST = ['Ride', 'Drove', 'Chase', 'Aisle', 'Cloister', 'Sweep', 'Track', 'Causeway', 'Mile', 'Furlong'];
export const STREET_LAST = ['Path', 'Twitten', 'Snicket', 'Vennel', 'Loke', 'Trod', 'Byway', 'Footway', 'Mews', 'Shut'];
// The design's first words without Brass, Pump, Hush and Still, which only some regions use (profile.js gives those
// regions their own lists); then more of the wood, the hedge and the workbench.
export const STREET_FIRST = [
  'Yew', 'Birch', 'Alder', 'Hazel', 'Rowan', 'Holly', 'Moss', 'Fern', 'Bark', 'Grit', 'Slate', 'Rake', 'Soft', 'Sole', 'Cork', 'Linen',
  'Canopy', 'Glade', 'Stem', 'Root', 'Leaf', 'Lichen', 'Ring', 'Tally', 'Echo', 'Pale',
  'Aspen', 'Linden', 'Elder', 'Maple', 'Briar', 'Osier', 'Cedar', 'Pine', 'Larch', 'Spruce', 'Beech', 'Oak', 'Ivy', 'Hawthorn', 'Blackthorn', 'Haw',
  'Bryony', 'Woodbine', 'Bracken', 'Heather', 'Gorse', 'Clover', 'Ramson', 'Sap', 'Resin', 'Cone', 'Acorn', 'Litter', 'Loam', 'Stump', 'Bough', 'Twig',
  'Branch', 'Trunk', 'Copse', 'Spinney', 'Thicket', 'Coppice', 'Hedge', 'Shade', 'Dapple', 'Dim', 'Whisper', 'Murmur', 'Listen', 'Pause', 'Muffle', 'Baffle',
  'Drape', 'Shutter', 'Wadding', 'Mallet', 'Rasp', 'Bowl', 'Hook', 'Peg', 'Rope', 'Hemp', 'Jute', 'Hessian', 'Calico', 'Grain', 'Burl', 'Burr',
  'Shale', 'Pebble', 'Clay', 'Pewter', 'Ink', 'Spine', 'Noon', 'Cup', 'Spade', 'Trowel', 'Warden', 'Gnarl',
  'Willow', 'Poplar', 'Rush', 'Mallow', 'Primrose', 'Campion', 'Violet', 'Bluebell', 'Celandine', 'Anemone', 'Bilberry', 'Medlar', 'Cherry', 'Lilac', 'Laurel', 'Myrtle',
];
export const STREET_FIRST_HUSHED = STREET_FIRST.concat(['Hush', 'Still', 'Lull', 'Vesper']);
export const STREET_FIRST_NIGHT = STREET_FIRST.concat(['Hush', 'Still', 'Brass', 'Pump', 'Lull', 'Late']);
export const STREET_FIRST_UNSIGNED = STREET_FIRST.concat(['Brass', 'Pump', 'Horn', 'Tuba', 'Bellow', 'Trestle', 'Banner', 'Lining']);
export const STREET_FIRST_MILL = STREET_FIRST.concat(['Brass', 'Pump', 'Card', 'Bale', 'Press', 'Steam', 'Offcut', 'Gong']);

// Family names: the design's 40, then more from everywhere, worn smooth.
export const FAMILY = [
  'Aaltonen', 'Abubakar', 'Adjei', 'Akerman', 'Albescu', 'Amadi', 'Arnaud', 'Avila', 'Bajwa', 'Barzani', 'Bellamy', 'Boateng', 'Brodsky', 'Caruana', 'Chikwanha', 'Dalgaard',
  'Dvorak', 'Eriksen', 'Ferrante', 'Gathoni', 'Gruber', 'Hallstrom', 'Jaramillo', 'Kaminski', 'Kariuki', 'Lucero', 'Moyo', 'Navarro', 'Ndiaye', 'Oyama', 'Petersen', 'Quaye',
  'Rasku', 'Salonen', 'Takeda', 'Tiwari', 'Umeh', 'Whitlock', 'Xiong', 'Yeboah',
  'Abarca', 'Achterberg', 'Adebayo', 'Agarwal', 'Ahlberg', 'Akande', 'Alanis', 'Albrecht', 'Almeida', 'Altun', 'Anand', 'Andrade', 'Aoki', 'Appiah', 'Aquino', 'Arce',
  'Aronsen', 'Ashworth', 'Atwood', 'Ayodele', 'Bachmann', 'Bakker', 'Baldwin', 'Barbosa', 'Bartos', 'Beckett', 'Benali', 'Berglund', 'Bhatt', 'Birkeland', 'Bjork', 'Bondarenko',
  'Borg', 'Brandt', 'Bui', 'Burak', 'Cardenas', 'Carlsen', 'Cerny', 'Chakraborty', 'Chanda', 'Cisse', 'Coelho', 'Costa', 'Dang', 'Danjuma', 'Dasgupta', 'Deacon',
  'Dekker', 'Diallo', 'Dogan', 'Duff', 'Ekwueme', 'Elias', 'Engstrom', 'Erdem', 'Estrada', 'Farah', 'Fagerlund', 'Fischer', 'Forde', 'Fujita', 'Galindo', 'Garnier',
  'Ghosh', 'Gill', 'Grahn', 'Hagen', 'Hamid', 'Hanssen', 'Hartmann', 'Hedlund', 'Hidalgo', 'Honda', 'Hughes', 'Ilunga', 'Imai', 'Iqbal', 'Jensen', 'Jimenez',
  'Joshi', 'Juarez', 'Kadiri', 'Kalnins', 'Kang', 'Karimi', 'Kask', 'Kato', 'Keller', 'Khumalo', 'Kinnunen', 'Kozak', 'Lambert', 'Laine', 'Lindqvist', 'Liu',
  'Lopes', 'Luoma', 'Madsen', 'Magnusson', 'Maina', 'Mbeki', 'Medina', 'Meyer', 'Mishra', 'Molina', 'Mwangi', 'Nair', 'Nieminen', 'Nkemelu', 'Noor', 'Nunes',
  'Obuya', 'Ogunleye', 'Okeke', 'Olander', 'Onyango', 'Orlov', 'Paredes', 'Patel', 'Peralta', 'Pinto', 'Pires', 'Quist', 'Rautio', 'Reyes', 'Rinaldi', 'Rocha',
  'Sandberg', 'Sato', 'Schmidt', 'Serrano', 'Sibanda', 'Soto', 'Svensson', 'Tanaka', 'Teixeira', 'Tran', 'Uchida', 'Udeh', 'Vance', 'Vidal', 'Voss', 'Wang',
  'Weber', 'Wiik', 'Yadav', 'Yamamoto', 'Zapata', 'Zhou', 'Zulu',
];
// Given names: the design's 40 less the six named people and the home block's cook, then more.
export const GIVEN = [
  'Aino', 'Bjorn', 'Dunya', 'Eilif', 'Fia', 'Iben', 'Jasna', 'Kalle', 'Liv', 'Mattias', 'Nnamdi', 'Pernille', 'Rasmus', 'Sakura', 'Tuva', 'Unni',
  'Veda', 'Ximena', 'Zoltan', 'Anneke', 'Brigid', 'Cosmin', 'Ennis', 'Gunnar', 'Hiba', 'Kanoa', 'Ludo', 'Mirabel', 'Oriel', 'Rhian', 'Sabine', 'Teodora', 'Wynn',
  'Aada', 'Abel', 'Adele', 'Adisa', 'Agneta', 'Ailsa', 'Akira', 'Alba', 'Albin', 'Alvar', 'Amina', 'Anders', 'Annika', 'Ansel', 'Ara', 'Arne',
  'Asa', 'Aurora', 'Ayo', 'Barnaby', 'Basia', 'Benedikt', 'Berit', 'Bodil', 'Brann', 'Britt', 'Calum', 'Camille', 'Ceri', 'Clara', 'Dag', 'Darya',
  'Delphine', 'Dorit', 'Edda', 'Eira', 'Elin', 'Eliska', 'Emil', 'Enya', 'Erland', 'Eska', 'Ewa', 'Fabian', 'Faye', 'Fergus', 'Flora', 'Frida',
  'Gerda', 'Gideon', 'Greer', 'Gwyn', 'Hakon', 'Halla', 'Hedda', 'Helmi', 'Hugo', 'Idris', 'Ilona', 'Inge', 'Ione', 'Irja', 'Isla', 'Ivo',
  'Jarl', 'Jens', 'Joakim', 'Jorun', 'Kaia', 'Karin', 'Katla', 'Kelda', 'Kirsi', 'Koa', 'Lajos', 'Lene', 'Linnea', 'Lorcan', 'Lotte', 'Lumi',
  'Maj', 'Mats', 'Mei', 'Mikkel', 'Milla', 'Mona', 'Nadim', 'Nell', 'Nessa', 'Niamh', 'Odd', 'Ola', 'Olwen', 'Onni', 'Otto', 'Paola',
  'Peder', 'Pia', 'Quinn', 'Ragna', 'Remi', 'Rina', 'Rune', 'Saga', 'Selma', 'Sigurd', 'Silje', 'Sindre', 'Siv', 'Sten', 'Svea', 'Tahir',
  'Tarja', 'Tilde', 'Toivo', 'Tove', 'Ulf', 'Una', 'Valter', 'Vera', 'Vidar', 'Vilja', 'Wilma', 'Yngve', 'Ylva', 'Zara', 'Abena', 'Ekow',
  'Kwame', 'Nia', 'Taiwo', 'Thabo', 'Lerato', 'Zanele', 'Chiamaka', 'Obinna', 'Rafael', 'Ines', 'Joao', 'Marisol', 'Paloma', 'Ren', 'Sora', 'Haruki',
  'Mio', 'Kenta', 'Yuna', 'Minh', 'Linh', 'Arash', 'Leyla', 'Omid', 'Shirin', 'Devi', 'Priya', 'Rohan', 'Anil', 'Kaveh',
];

// Trades for the small shops (section 3's mixes, section 5's three new shops). id and kind are what lot modules register
// by: the shared builders take baker, greens, larder, herbs, noodles, tea, mender, tailor, chairs, lamps, felt, books,
// toys, second, crocks and laundry; slates, soles, hornwright, haircut and barber are Sloe's own (KEYS.md).
export const TRADES = [
  { id: 'baker', kind: 'food', names: ['Bark Loaf', 'Dark Crust', 'Under the Cloth', 'Risen Quiet', 'Two Ovens', 'The Grey Loaf', 'Heels at Six', 'Five in the Morning'], sub: 'Mill loaves · bark loaf at six · heels free at close' },
  { id: 'greens', kind: 'food', names: ['Rack and Leaf', 'Leek and Fern', 'The Green Shelf', 'Weighed Quietly', "Wood's Edge", 'Log Mushrooms', 'Picked at Eleven', 'Garlic in Season'], sub: "lamp-grown greens · log mushrooms in the wardens' week" },
  { id: 'larder', kind: 'food', names: ['Sour Crocks', 'A Month Down', 'The Pickle Shelf', 'Crock Row', 'The Cool Back', 'Sloe Jelly', 'Kept Dark', 'Hedge and Crock'], sub: 'pickled mushrooms · sloe jelly · crocks lent' },
  { id: 'herbs', kind: 'food', names: ['A Sprig for the Host', 'The Nine', 'Garlic and Fern', 'Pot Herbs', 'Green Bundle', 'Under the Yews', 'Bitter and Sweet', 'Tied in Bark'], sub: 'sprigs tied for a host · the bitter Nine' },
  { id: 'noodles', kind: 'food', names: ['Wild Garlic Bench', 'Cut Wide', 'Grey Noodles', 'Two Bowls', 'Broth on the Loop', 'Lid On', 'Slurp Allowed', 'Midnight Bowls'], sub: 'cut this morning · wild garlic in season' },
  { id: 'tea', kind: 'food', names: ['Black and Milk', 'Milk Tea', 'The Quiet Pot', 'Steeped Long', 'The Kettle Shelf', 'Tea and Slate', 'Leaf Under Lid', 'The Low Table'], sub: 'milk tea · black tea · 0.15 a pot' },
  { id: 'mender', kind: 'craft', names: ['Elbow and Heel', 'Patched in Moss', 'Darned Again', 'Mended Twice', 'Seam Kept', 'Grey on Grey', 'Shown Gently', 'Aprons Mended'], sub: 'mending · aprons and gloves for the mills' },
  { id: 'tailor', kind: 'craft', names: ['Turned Coats', 'Lining Out', 'Cut to Last', 'The Long Coat', 'Hem and Hood', 'Shawls Made', 'Let Down', 'Coat and Lining'], sub: 'coats turned · linings in any colour' },
  { id: 'chairs', kind: 'craft', names: ['Cane Again', 'Reseated', 'Opinions Included', 'Four Legs', 'The Cane Bench', 'Sat Soft', 'Armchairs Remade', 'Old Seat'], sub: 'chairs remade · cane and upholstery' },
  { id: 'lamps', kind: 'craft', names: ['Warm Over Tables', 'Dim on Purpose', 'Twenty-Seven Hundred', 'The Low Lamp', 'Shade and Shield', 'A Lamp Above', 'Lit from Above', 'Glow Not Glare'], sub: 'lamps for halls and slates · lit from above, never behind' },
  { id: 'felt', kind: 'craft', names: ['Hung in Felt', 'Baffle and Drape', 'The Quiet Wall', 'Vat Fibre', 'Felt by the Metre', 'Soft Ceilings', 'No Ring', 'Rolls in Moss'], sub: 'felt hung · vat fibre, never wool' },
  { id: 'books', kind: 'craft', names: ['Read in Silence', 'The Reading Shelf', 'Long Story', 'Spine Out', 'Lent and Returned', 'A Full Answer', 'Margins Chalked', 'Quiet Pages'], sub: 'books lent · read here without a word' },
  { id: 'toys', kind: 'craft', names: ['Soft Blocks', 'Felt Shapes', 'Chalk for Children', 'The Toy Shelf', 'Played Gently', 'Scuffed and Loved', 'Hopscotch Chalk', 'Pram Wheels'], sub: 'toys lent · felt pieces · chalk for the pavement' },
  { id: 'second', kind: 'craft', names: ['Handed Down', 'With Its Slate', 'Previous Owners', 'Still Good', 'Third Life', 'Bark and Bric-a-Brac', 'The Odd Shelf', 'From the Stair Cupboard'], sub: 'second-hand · every thing with its slate' },
  { id: 'crocks', kind: 'craft', names: ['Crock and Lid', 'Glazed Grey', 'Lids Matched', 'Kiln Grey', 'Pots for Pickles', 'Odd Crocks', 'Sound and Uncracked', 'Stoneware'], sub: 'crocks lent · lids matched to their crocks' },
  { id: 'laundry', kind: 'service', names: ['Washed at Night', 'The Drums Never Signed', 'Soft Rinse', 'Folded Quiet', 'Odd Socks Basket', 'Warm Rails', 'One in the Morning', 'Felt Washed Monthly'], sub: 'washed at the night price · the drums are loud' },
  // Sloe's own (section 5)
  { id: 'slates', kind: 'craft', names: ['Wiped Clean', 'Two Sticks', 'The Long Hand', 'Red for Shouting', 'Framed in Birch', 'Say It Once', 'Second Slate', 'Write Small'], sub: 'slates reframed · chalk re-pressed · red for shouting' },
  { id: 'soles', kind: 'craft', names: ['Felt Cork No Nails', 'Soft Going', 'Underfoot', 'The Quiet Heel', 'Pad and Sole', 'Step Lightly', 'Worn Through', 'Ten Minutes, Sit'], sub: 'FELT. CORK. NO NAILS.' },
  { id: 'hornwright', kind: 'craft', names: ['By the Metre', 'Brass and Bore', 'The Long Tube', 'Coil and Bell', 'Tuned in This Air', 'Mouthpieces Turned', 'Trestle and Slide', 'Nine Point Nine'], sub: 'horns hired by the metre · mouthpieces turned' },
  // haircuts: in the hushed quarters NO CONVERSATION, round the Din WE TALK THE WHOLE TIME (merrow-rows.md)
  { id: 'haircut', kind: 'service', names: ['No Conversation', 'Cut in Silence', 'Scissors Only', 'The Quiet Chair', 'Short and Said Nothing', 'Comb and Mirror', 'Point at the Picture', 'A Trim, Unspoken'], sub: 'haircuts · NO CONVERSATION' },
  { id: 'barber', kind: 'service', names: ['We Talk the Whole Time', 'Cut and Chat', 'The Loud Chair', 'Short Back and Stories', 'Gossip and Trim', 'Bring News', 'The Long Story Short', 'Chair and Chatter'], sub: 'haircuts · WE TALK THE WHOLE TIME' },
];

// What a block's hall offers today: [name, line] (section 4). The cook, or in a hushed hall the slate over the pass, says it.
export const HALL_DISHES = [
  ['jook with chili crisp', 'Rice porridge from the Mill and a spoon of crisp. In a hushed hall the crisp is the loudest thing on the table.'],
  ['sour puffs and milk tea', 'Puffs of soured starch and tea with vat milk: with the jook, 0.96.'],
  ['log mushrooms on rice', "Grown on birch prunings in the wood's dim and picked in the wardens' week. Seared once, for everybody."],
  ['wild garlic noodles', 'The garlic grows under the yews in the Hollow. Cut wide, tossed hot, lidded at once.'],
  ['Mill porridge with birch syrup', "The syrup is from the Hollow's birches, a spoon each, counted."],
  ['sloe jelly and steamed buns', 'Sloes are too sour to eat and perfect to set. A bun, a spoon of jelly, a lid.'],
  ['grey stew', 'Mill starch, vat protein and mushrooms. Grey, honest, held on the loop since noon.'],
  ['fern tips and black vinegar', "Steamed, never fried. The tips come from the wood's edge and are gone by eleven."],
  ['dark broth with dumplings', "Broth from the Keel's cool-room mushrooms, dumplings folded by whoever sat down first."],
  ['sloe-glazed mycelium steak', 'Seared once, glazed, sliced thin. The glaze cost more than the steak.'],
  ['pickled mushrooms and hot rice', 'A month in the larder crocks. Sour enough that nobody at the quiet end keeps a straight face.'],
  ['bark loaf and garlic butter', 'A dark Mill loaf the colour of the paths, and vat butter beaten with wild garlic.'],
  ['elderflower custard', 'Vat egg set on the 65 degree loop with flowers from the hedges. It wobbles without a sound.'],
  ['cold grey noodles', 'Mill starch made to taste of a grain nobody here has grown, in a sharp cold broth. The night quarters eat it at half past seven in the morning.'],
  ['evening rice', 'Rice, greens and vat egg, served at 20:00 to people for whom it is breakfast.'],
  ['mushroom pancakes', "Thin, folded, cut under one lid. The pancake is the Mill's and the mushrooms are the wood's."],
  ['leek broth with toast', "Leeks from the racks and yesterday's toast, which goes in at the table under the lid."],
  ['tea-steeped tofu', 'Vat tofu left overnight in black tea from the racks. It tastes of the second cup.'],
  ['grit cake', 'A sponge the colour of the grit in the woods, and about as dense. The children ask for it by name.'],
  ['sour cabbage dumplings', 'Cabbage soured in the larder crocks, folded in Mill dough, steamed on the loop.'],
  ['hedge compote', 'Sloes, elderberries and the last of the haws, stewed sour and sweetened at the table by whoever is braver.'],
  ['birch-sap rice', 'Mill rice cooked in birch sap, which is mostly water and a little sweet. The old swear by it.'],
  ['birch-leaf biscuits', 'Mill biscuits cut like birch leaves, for a naming. The cutter hangs on a nail by the pass.'],
  ['green broth with the Nine', 'The bitter Nine stirred into a broth of greens. Good for anyone peaky, and by Thursday everyone is.'],
];

// One line on the lobby board, each with a number (section 4, then ten more).
export const BLOCK_PRIDE = [
  'Its wood has 212 birches, and its rakers know each one by the lean of its stem.',
  'Its hall has served 41 years of breakfasts without a word, and one with a sneeze, which is recorded on this board.',
  'Its court once sat for 3 minutes. The matter was the felt. The felt stayed.',
  'Its choir has 11 voices and has sung at 300 namings, in tune at several of them.',
  "Its mushrooms won the deck's log show 6 years running. In the seventh it lent its logs out.",
  'Its oldest yew is 140 years old and has never said a word.',
  'It gave its shore turn to blocks with more children 9 times in a row, and mentions it here.',
  'Its slates are framed in birch from its own wood, pruned and dried for 3 years.',
  'Its Low Decks League side has lost 14 matches in a row and 30 people still turn out to watch.',
  'It rehung its own felt in 26 days, and the arcade never rang once.',
  'Its talkroom is booked 19 hours a day, mostly by people who want to be quiet somewhere other than home.',
  'Its court has given leave for a third, in chalk, 7 years running, in under a minute each time.',
  'Its night hall has served breakfast at 20:00 for 211 years.',
  'It keeps 6 tubas of 9.9 metres in the stair cupboard, and the stair cupboard is now the tuba cupboard.',
  'It sends 40 hands to the felt mill and has 40 rolls of felt back every year, by custom.',
  'Its elders reckon they have said 4,000 years of good mornings between them since they took their names off.',
  'Its court hedge gave 11 kilograms of sloes this year, every one counted into the gin.',
  'Its school has 4 children who can write backwards on a slate, for reading across a table.',
  "Its clinic's night bell has been answered inside 2 minutes for 30 years.",
  'It has kept the same raker for 52 years. She would like it known that she is 80, and not tired.',
  'Its stair lamps fade at half past eleven, and its children know the exact minute.',
  'Its rakers have raked a different pattern every morning for 19 years, and somebody checks.',
  'Its kettle in the speaking room has not whistled once in 30 years. It was bought that way.',
  'Its lobby keeps 160 pairs of soft soles by the door for guests, in every size but yours.',
  'Its hall has 412 lids on 412 numbered hooks, and the cook counts the room by the empty ones.',
  'Its children chalked a hopscotch 41 metres long down the avenue, and the block court voted to keep it.',
  'It sent 12 rolls of felt to the Din this year. The Din painted them and wrote to say thank you, in red.',
  "Its wanderers' board has 63 drums chalked on it, Spelt among them 9 times.",
  'Its listener heard a fan bearing go 9 days before the meters did, and it is on this board.',
  'Its day-dark rooms have been let every afternoon for 14 years, and nobody has heard a thing.',
];

// Short notices for a block's boards and pillars: [title, line, line], each line about 38 characters. {block} is the next
// block spinward, {avenue} this block's avenue. These are true in any quarter of Sloe; each region's own boards
// (section 3) are in REGION_NOTICES below, for when the court and street boards read a region's list.
export const NOTICES = [
  ['The wood', 'Open 07:00 to 23:00.', 'Walk it silent.'],
  ['The Slate', 'Chalked at 06:30 and 18:00.', 'Read it on your way to work.'],
  ['Talking ride', 'Counts on the Long Slate.', 'Guests may read. Guests may not sign.'],
  ['Petition', 'One talking ride, 15:00 to 18:00.', 'Closes Saturday at noon.'],
  ['Guests', 'Lent slates at every guest desk.', 'Wipe it before you give it back.'],
  ['Lost', 'A slate. It says MINE.', 'It is not yours.'],
  ['Found', 'One cork sole, right.', 'Meet in the lobby, left foot.'],
  ['Shore turn', 'The list is on the board inside.', 'About every three and a half years.'],
  ['Wanted', 'A pram wheel, any size.', 'For a pram of any size.'],
  ['Laundry', 'The night price from one.', 'The drums are loud. They have not signed.'],
  ['Clinic', 'Bone days this week.', 'Children may talk in the clinic.'],
  ['Swap', 'Our shore turn in three years', 'for yours in four. We have a wedding.'],
  ['Raking', 'Tonight, 21:00 to 23:00.', 'Keep to the bark.'],
  ['Ear wool', 'Free to children and guests.', 'Everyone else: pay the tin, 0.02.'],
  ['The hall', 'Lids back on their numbered hooks.', 'The cook counts the empty ones.'],
  ['Wanderers', 'Chalk your drum by the hall door.', 'Somebody will nod.'],
  ['A naming', 'In the court, on the ninth, at five.', 'Aunts, stand up. Biscuits after.'],
  ['Late thanks', 'Could not say it at the time?', 'The Long Slate. One line each.'],
  ['Block court', 'Thursday at 19:00.', 'Bring chalk. Last week, 9 minutes.'],
  ['Mushrooms', "Log mushrooms, wardens' week.", 'Twenty a handful at the greengrocer.'],
  ['Sloes', 'Picking weeks from the 14th.', 'The front round ride. Pickers only.'],
  ['Felt rehang', 'The {avenue} baffles come down.', 'Expect a ringing week. Sorry.'],
  ['Soft soles', 'Felt or cork, resoled in ten minutes.', 'No nails past this point.'],
  ['Lent', 'Our long ladder, to {block}.', 'Back before the raking, please.'],
  ['Thank you', 'To {block}, for the loan of a pot.', 'It is coming back with jelly in it.'],
  ['Quiet please', 'A new baby on {avenue}.', 'Sing in the court, not the stair.'],
  ['Day sleepers', 'Some of your neighbours sleep by day.', 'Close a door with a hand on its edge.'],
  ['Choir', 'Thursdays at 19:30.', 'Eleven voices. All welcome.'],
  ['Hours wanted', 'Two hours a week, reading aloud.', 'To an elder of the High decks.'],
  ['Wanted', "A slate-framer's apprentice.", 'Steady hands. Talking allowed.'],
  ['Decade tickets', 'Ten years at a calling?', 'Your High lot ticket is at the office.'],
  ['Cab berth', 'Berth three is being mended.', 'The trombone slide is at the Din.'],
  ['Lending shelf', 'Slates, kettles, one ladder.', 'Bring the ladder back especially.'],
  ['Wild garlic', 'From the hedges, in season.', 'Thank the wardens.'],
  ['A held slate', 'Is read before it is answered.', 'Even here. Even in a hurry.'],
  ['Birch syrup', 'From the Sap House, 0.35 a spoon.', 'A spoon each. Counted.'],
  ['Skittles', 'Friday, in the mills.', 'Mill Eleven v. the carding room.'],
  ['Band night', 'Friday in the Din, from 20:00.', 'Three doors. Shut all three.'],
  ['Lost', 'My spectacles.', 'Found: my other spectacles.'],
  ['Spare', 'A pram, three wheels, very fast.', 'Ask at the block office.'],
  ['The stair', 'The stair lamps fade at half eleven.', 'Hand lamps hang by every door.'],
];
// Each region's boards (section 3), in the same shape.
export const REGION_NOTICES = {
  hushed: [
    ['Block court', 'Thursday, 19:00, in the wood.', 'Bring chalk. Matters 4. Last week 9 min.'],
    ['Leave given', 'In chalk: a third, to 7·12.', 'It was not close.'],
    ['Laundry', 'The night price from one.', 'The drums are loud. They have not signed.'],
    ['Clinic', 'Bone days. Children may talk here.', 'So may you.'],
    ['Lost and found', 'Lost: one cork sole, left.', 'Found: one, right. Meet in the lobby.'],
    ['Raking tonight', '21:00 to 23:00.', 'Keep to the bark.'],
    ['To whoever sang', 'In the stair at 02:00. It was good.', 'It was also 02:00.'],
    ['Swap', 'Our shore turn in three years', 'for yours in four. We have a wedding.'],
    ['No voice in the wood', 'Felt soles past this point.', 'Book the speaking room on its door.'],
  ],
  woodtable: [
    ['Choir', 'Tuesdays and Thursdays. Eleven voices,', 'two in tune. All welcome, esp. in tune.'],
    ['The hall', 'The quiet end is the end by the wood.', 'The other end is the other end.'],
    ['Low Decks League', 'Rowanfall 4, Alderbank 4.', 'A draw, and a good one.'],
    ['Talking ride', 'Sign for at the block office.', 'Sign against at the same desk. Fair.'],
    ['Wanted', 'A pram wheel, any size,', 'for a pram of any size.'],
    ['Birthday', 'Eska, 7, on the ninth. Cake in court.', 'No slates as presents. She has nine.'],
    ['Laundry', 'Odd socks in the basket.', 'Take two that do not match.'],
    ['Nursery', 'We have not signed.', 'We tried, for a morning.'],
    ['Shore turn', 'In 2 years 5 months.', 'Start a pot.'],
  ],
  unsigned: [
    ['Band night', 'Fridays,', 'since anyone remembers.'],
    ['Hire', 'Horns hired by the metre.', 'Tubas by the coil.'],
    ['Inn', 'Beds for train crews by the hour.', 'Quiet rooms at the back, for the curious.'],
    ['League table', 'Brassgate Tubas top, two points clear.', 'The tubas would like you to know.'],
    ['Block court', 'Tonight, out loud:', 'the trestles on the avenue, again.'],
    ['To Yewbank', 'We got your complaint.', 'We could not hear it, but we read it.'],
    ['Quayside market', 'Mushrooms from the wood, sloes from', 'the hedges, noodles from us.'],
    ['Wanted', 'Anyone with arms, for a trombone', 'slide on Fridays. Paid in noodles.'],
    ['Our rule', 'No horns before 16:00.', 'Not the hush. Ours.'],
  ],
  mill: [
    ['Shift change', 'At 06:00 and 18:00. Gong twice.', 'Do not ask why twice.'],
    ['Orders this week', 'Felt 4,100 m². Slates 22,000. Chalk 9 t.', 'Somebody out there is very quiet.'],
    ['Ears', 'The clinic tests on Thursday.', 'Wear the wool. We mean it.'],
    ['Mill Eleven', 'Top of the Low Decks skittles, third', 'year. Carding room: it was not luck.'],
    ['Offcuts', 'Felt by the kilo. Free to schools,', '0.5 to everyone else.'],
    ['We make the quiet', 'We do not have to', 'listen to it.'],
    ['Lost', 'An apron with a card in the pocket.', 'The card is for you, Berit. Birthday.'],
    ['The chalkworks door', 'Is white because it is always white.', 'Nobody painted it.'],
    ['Ear wool', 'By the door. Pay the tin.', 'Everyone eats at midnight.'],
  ],
  night: [
    ['Asleep until five', 'This means you, carts.', 'Soft doors, please.'],
    ['The hall', 'Breakfast at 20:00. Dinner at 07:30.', 'The cook knows which is which.'],
    ['Day room', 'Children minded 15:00 to 17:00,', 'and all day in the holidays.'],
    ['Laundry', 'We are awake at the night price', 'and nobody else is. Come late.'],
    ['Thank you', 'To the block across the core, for', 'moving your choir to six. Lovely.'],
    ['Pump Hall crew', 'Duty changes at 06:00.', 'Goran says listen for the gap.'],
    ['The wood', 'Is shut when we are up. We wrote to', 'the assembly. It wrote back. Kindly.'],
    ['Clinic', 'Night bell answered from 4·2.', 'Day bell from 4·2, more slowly.'],
    ['Day sleepers above', 'Soft doors.', 'Knock list at the desk.'],
  ],
  talking: [
    ['Tea', 'All afternoon. Talk until we are', 'asked to stop.'],
    ['Tea dance', 'Thursday at four. Half a g.', 'Lift your partner gently.'],
    ['Talking ride', 'For, 61 of us. Against, 44.', 'We argued for three hours. Wonderful.'],
    ['Clinic', 'Bone days monthly. Hearing tests', 'on asking. Nobody has asked.'],
    ['To swap', 'A lemon tree in a pot, small,', 'for a bay tree in a pot, smaller.'],
    ['The bench', 'By the lemon tree: first come.', 'At our age that is still a race.'],
    ['Birthday', 'Abena, 104. She will speak for an', 'hour at five. Chairs provided.'],
    ['Lost', 'My spectacles. Found: my other', 'spectacles. Still looking.'],
    ['Slate box', 'Handed in when we took our names off.', 'Read one. They are very funny.'],
  ],
};

// What people say about living at their weight, in Sloe: the Low decks hold the families, the stations, the mills and the
// Din; the Middle decks most of the hushed quarters; the High decks the hushed elders and the talking High.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here, and most of the noise. The mills, the stations, the Din, and every school in the drum.',
    'The hushed quarters are mostly up the decks. Down here we signed for the wood and kept breakfast for talking.',
    'Two minutes to a platform. Half the deck works the stations and is home for dinner, loudly.',
    'A pram weighs what it weighs down here. That is why every lobby keeps a pram berth, and a slate for complaints about it.',
    'The felt mills are on the Low decks because felt is heavy and the hands like to live near their work.',
    'You can hear the Din three blocks off on a Friday. The block court has written about it, kindly, in chalk.',
    'Children go up to the Hollow at half a g, keep quiet for an hour, and come back down shouting.',
    'My knees say ninety-seven hundredths of a g. My knees have not signed anything.',
    'Families take the Low decks for the schools. Then the children grow up, sign for the wood, and move up.',
    'A dropped slate falls fast down here. Every slate in this block has a corner chipped from it.',
    'The night quarters are half on the Low decks, near the Keel and the freight. Walk softly past them by day.',
    'Down here a tuba in a stair cupboard is not a story. It is a cupboard.',
  ],
  middle: [
    'Most of the hushed quarters are on the Middle decks. The wood is two and a half minutes up, and so is the quiet.',
    'Lowest dose in the drum, and the quietest arcades. We like both, and say so on a slate.',
    'Seven-tenths of a g is a good weight for raking. You can lean on a rake all morning and not feel it.',
    'Half the deck carries a slate and half the deck forgets it at home. Nobody minds which half you are.',
    'The halls up here are silent at breakfast and only a little less at supper. You hear the spoons from the stair.',
    'Two and a half minutes to the Hollow floor. We go at lunch, walk it silent, and talk all the way back down.',
    'Most of the drum lives on the Middle decks. Most of its petitions are argued here, and most of them in chalk.',
    'You walk a little slower up here, about a metre and a sixth a second, and on felt soles you hardly hear yourself.',
    'Our children go down for skittles and the Din and come back up with their voices hoarse and their slates blank.',
    'Halfway between the stations and the wood, and a couple of minutes from either. That is the whole argument.',
    'The callings live here: rakers, wardens, letterers, felt-hangers. Half of them have no children and all of them have aunts to be.',
    'The mills send the felt up and we hang it. Then we write to say thank you, which they find very funny.',
  ],
  high: [
    'Half a g is kind to old knees, and the old up here have opinions about everything. Out loud, these days.',
    'Fourteen seconds by cab to the Hollow floor. I go every morning, walk it silent, and talk all afternoon.',
    'The talking High took its names off the hush one block at a time. Every vote took all afternoon.',
    'A fall at half a g is a slow thing. You have time to choose where to land, and to say something about it.',
    'The flats up here are the brightest in the drum. The old have the light saved up, and the callings carry tickets.',
    'Grandchildren come up for the lemon trees and the stories, and go back down for the noise.',
    'We walk about a metre a second up here. It is not slowness. We are talking.',
    'Half the deck is over ninety and kept a calling of silence for sixty years. The other half is listening, politely.',
    'Tea poured from a height bends spinward up here. Seventy years of pouring, and I still say so every time.',
    'The clinic up here has bone days every month, and hearing tests on asking. Nobody has asked.',
    'Some blocks up here still keep the hush in full. They are lovely. We visit and do not say a word, for an hour.',
    'At half a g the tea dance is half the work. My partner is ninety-eight and lifts me with one hand.',
  ],
};

// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'Chalked on a landing, at a child\'s height: THE STAIR IS NOT THE WOOD. GRAN SAYS.',
  'A slate on a hook: TO WHOEVER SANG IN THE STAIR AT 02:00. IT WAS GOOD. IT WAS ALSO 02:00.',
  'A tally in fives under STAIRS NOT CABS, the last few in red chalk, which here means somebody was shouting about it.',
  'A pair of felt soles on the landing, with a slate: LEFT FOR THE NEXT GUEST. YOUR NAILS ARE LOUD.',
  'A cupboard door, with a slate: TUBA CUPBOARD. FORMERLY STAIR CUPBOARD.',
  'Chalked: FOUR METRES A DECK. Under it in another hand: AND BACK DOWN IS FREE.',
  'A slate on a nail: LOST: A SLATE. IT SAYS MINE.',
  'A felt runner up the middle of every tread, worn grey where everybody walks.',
  'Chalked by the door: THE HUSH STOPS AT THE DOOR. THE STAIR IS A DOOR, MOSTLY.',
  'A hand lamp on a hook, with a tag: FOR THE STAIR AFTER HALF ELEVEN. PUT ME BACK.',
  'A slate propped on a step: ASLEEP TILL 5. Under it, smaller: SO WALK SOFTLY.',
  'Chalked arrow: PRAMS USE THE CAB. THE STAIR IS FOR SHOWING OFF.',
];

// Cards and slates found on a table or a board in a block's court.
export const COURT_CARDS = [
  'THE STAIR LAMP · FOR 12 · AGAINST 12 · NEXT WEEK. Under it: SOMEBODY KEEPS VOTING AGAINST LIGHT.',
  "SOMEBODY'S HERB SHELF IN THE STAIR · MOVE IT · DONE, MOVED, ASKED NICELY",
  'A THIRD, ASKED BY 9·4 · LEAVE · DONE',
  'THE FELT ON THE ANTI SIDE: REHANG · FOR 41 · AGAINST 3 · DONE',
  'In red and white chalk, in one corner: I AM NOT SHOUTING. Under it: YOU ARE.',
  'SWAP: OUR SHORE TURN IN THREE YEARS FOR YOURS IN FOUR. WE HAVE A WEDDING THEN.',
  'TALKING RIDE: SIGN FOR AT THE BLOCK OFFICE. SIGN AGAINST AT THE SAME DESK. WE ARE FAIR.',
  'Lost: one cork sole, left. Found: one cork sole, right. Meet in the lobby.',
  'A naming in the court on the ninth at five. Aunts stand up. Birch-leaf biscuits after.',
  'Last week the court sat 9 minutes. Matters: 3. One of them the pram berth, again.',
  'The raker was here at six. So was the pattern. Please keep to the bark.',
  'Log mushrooms ready on the court logs. Wardens\' week. Take a handful, chalk your flat.',
  'Skittles in the mills Friday. Coming? Chalk YES or NO. Somebody has chalked LOUDLY.',
  'Wanted: two hands at the hall on Thursday, ten till two. An hour paid, and lunch.',
  'Found: one small slate, scrawled all over with a yew. It is on the rail by the stair.',
  'The fern by the bench is not dying. It is resting. Please do not water it.',
  'GOOD MORNING. THAT IS ALL. GOOD MORNING.',
  'Tea in the court after the sitting. Cups lent, lids counted.',
  'The court lamps go down at lamp-night. Your own lamp, if you are staying out.',
  'Somebody left a pot of sloe jelly on this bench. It is still here, and so are the spoons.',
  'Shore turn: 2 years and 5 months. Start a pot. Start a list of who carries it.',
];
