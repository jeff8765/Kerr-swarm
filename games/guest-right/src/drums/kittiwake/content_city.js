// Kittiwake's word lists for the generated city (shapes as in src/content/city.js). From content/drums/kittiwake.md,
// sections 3, 4 and 10; where a list had to be longer than the design gives, the rest is written in its idiom: the
// colours of birds out of the founders' Pattern Book (nobody here has seen a bird), rigging, falling and landing, the
// parts of a loom. None of Chervil's lists is reused.
//
// Rules kept from Chervil's lists:
//   - BLOCK_FIRST (103) and BLOCK_WHOLE (61) are primes, so the generator can step through them by address.
//   - Every BLOCK_FIRST ends in a, e, f, g, o, w or y, and every BLOCK_LAST begins with d, h, l, m, n, p, r, s or t, so
//     no join doubles a letter (Grebesill, Tideholm, Waxwingroost).
//   - The given and family names leave out the six named people of the three nights (section 9).

// Block names, first halves: the design's 41, then sixty-two more.
export const BLOCK_FIRST = [
  'Shrike', 'Swallow', 'Dove', 'Sparrow', 'Willow', 'Hobby', 'Skua', 'Twite', 'Bunting', 'Starling', 'Grebe', 'Ruff', 'Curlew', 'Osprey',
  'Lapwing', 'Redwing', 'Waxwing', 'Goldeneye', 'Glide', 'Eddy', 'Plume', 'Vane', 'Lee', 'Tumble', 'Grey', 'Pale', 'Slate', 'Echo', 'Tally',
  'Buckle', 'Toggle', 'Gyre', 'Crag', 'Scree', 'Cove', 'Shingle', 'Spray', 'Tide', 'Wing', 'Hoopoe', 'Ivy',
  'Smew', 'Fledge', 'Snipe', 'Crake', 'Sora', 'Brambling', 'Fieldfare', 'Sanderling', 'Turnstone', 'Garganey', 'Crane', 'Partridge', 'Grouse',
  'Oriole', 'Magpie', 'Jackdaw', 'Crow', 'Vireo', 'Junco', 'Towhee', 'Drongo', 'Myna', 'Eagle', 'Peregrine', 'Phalarope', 'Macaw', 'Turaco',
  'Alula', 'Sway', 'Swing', 'Flurry', 'Stay', 'Bowline', 'Splice', 'Shackle', 'Pulley', 'Tackle', 'Webbing', 'Marline', 'Sley', 'Temple',
  'Lease', 'Raddle', 'Lingo', 'Dobby', 'Picking', 'Serge', 'Settle', 'Slope', 'Bounce', 'Buff', 'Rose', 'Sepia', 'Sable', 'Smoke', 'Olive',
  'Azure', 'Tawny', 'Dapple', 'Mottle', 'Kea', 'Weka',
];
// Second halves: the design's 20 and five more.
export const BLOCK_LAST = [
  'loft', 'rail', 'ledge', 'ness', 'sill', 'holm', 'scar', 'rigg', 'spar', 'drop', 'ring', 'rise', 'lea', 'mere', 'pike', 'roost', 'tack',
  'line', 'nook', 'pitch', 'stead', 'hope', 'mast', 'lift', 'tor',
];
// Whole names: the design's 31, then thirty more.
export const BLOCK_WHOLE = [
  'Odd Shoes', 'Left Shoe', 'Shoe Wall', 'Hoop End', 'Red Tape', 'Grey Outside', 'Bright Lining', 'Two Rails', 'the Turn', 'Slow Fall',
  'Soft Landing', 'Ninth Lane', 'Plumb Bob', 'Black Tip', 'Hand Width', 'Big Aunt', 'Little Drift', 'Wrist to Hip', 'Seventy Wide',
  'Kingfisher Shot', 'Jay Bar', 'Robin Grade', 'Goldfinch Chevron', 'Pattern Book', 'Under Net', 'the Rigging', 'Doffers', 'Both Feet',
  'Tea at Four', 'Broken Pick', 'Last Bulb',
  'Lids On', 'Big Aunts', 'Over and Back', 'Tag Half', 'Blue Underneath', 'Plate Forty-One', 'Two Columns', 'Hire Rail', 'Short Cords',
  'Toy Net', 'Thin Eight', 'Grey on Grey', 'Cuffs Turned', 'Feather Grey', 'Anti of Plumb', 'Chalk Ring', 'Supper Tins', 'Blue Lid',
  'the Change', 'Night Rate', 'Second Drum', 'Bones Day', 'Spare Stool', 'Whole Pick', 'Turned Lining', 'Soft Ball', 'Fourth Landing',
  'Ribbon Door', 'Bulb Rack', 'Gin After',
];
// Avenues run spinward and streets along the axis, where a throw flies true. An avenue is STREET_FIRST + AVENUE_LAST.
export const AVENUE_LAST = ['Sweep', 'Course', 'Pass', 'Swing', 'Flight', 'Rake', 'Span', 'Curve', 'Lap', 'Round'];
export const STREET_LAST = ['Line', 'Rope', 'Rail', 'Shot', 'Track', 'Lead', 'Draw', 'Strand', 'Spur', 'Trace'];
// First words: the design's 30 (Tally Sweep, Bulb Line, Drift Pass, Plumb Shot), then more of the same.
export const STREET_FIRST = [
  'Hoop', 'Cord', 'Net', 'Harness', 'Shoe', 'Lining', 'Pirn', 'Warp', 'Doffer', 'Tackler', 'Splice', 'Plumb', 'Drift', 'Spin', 'Wide',
  'Sock', 'Gyre', 'Pulley', 'Turn', 'Tag', 'Bulb', 'Wrist', 'Kingfisher', 'Goldfinch', 'Jay', 'Robin', 'Lapwing', 'Landing', 'Ladder', 'Tally',
  'Rigging', 'Shroud', 'Halyard', 'Stay', 'Bowline', 'Hitch', 'Shackle', 'Cleat', 'Toggle', 'Buckle', 'Lanyard', 'Webbing', 'Swivel', 'Hook',
  'Pinion', 'Quill', 'Feather', 'Plume', 'Vane', 'Glide', 'Swoop', 'Hover', 'Soar', 'Eddy', 'Lift', 'Draught', 'Tumble', 'Bounce', 'Fall',
  'Catch', 'Sway', 'Arc', 'Figure', 'Cross', 'Mark', 'Pole', 'Post', 'Frame', 'Jetty', 'Rung', 'Perch', 'Roost', 'Wren', 'Finch', 'Linnet',
  'Swallow', 'Martin', 'Swift', 'Tern', 'Gull', 'Petrel', 'Plover', 'Heron', 'Crane', 'Kestrel', 'Falcon', 'Lark', 'Thrush', 'Starling',
  'Siskin', 'Sley', 'Temple', 'Picker', 'Beam', 'Lease', 'Raddle', 'Bolt', 'Pick', 'Shed', 'Float', 'Mordant', 'Swatch', 'Plate', 'Grey',
  'Slate', 'Dove', 'Smoke', 'Sable', 'Tawny', 'Buff', 'Rose', 'Ribbon', 'Shutter', 'Urn', 'Gong', 'Rota', 'Hire', 'Sole', 'Heel', 'Peg',
  'Ball', 'Whistle', 'Scarf', 'Cane', 'Shawl', 'Rush',
];
// Family names for door plates, letter flaps and cooks: the design's 40, then more from everywhere, worn smooth.
export const FAMILY = [
  'Brannigan', 'Kaminski', 'Haugen', 'Quayle', 'Tiwari', 'Ekwe', 'Moreno', 'Dubois', 'Chikwa', 'Soderberg', 'Rydberg', 'Pellerin', 'Ng',
  'Vasilakis', 'Mabuza', 'Petersen', 'Coulibaly', 'Eriksen', 'Fagerlund', 'Gatti', 'Holmgren', 'Jaramillo', 'Kovacs', 'Nakata', 'Pakarinen',
  'Salonen', 'Tshabalala', 'Uchida', 'Westergaard', 'Yeboah', 'Zapata', 'Rinaldi', 'Lindahl', 'Inoue', 'Drummond', 'Adjei', 'Bosch',
  'Carrasco', 'Fenwick', 'Gyamfi',
  'Abbasi', 'Adebayo', 'Aguilar', 'Akerman', 'Albrecht', 'Almeida', 'Amundsen', 'Aranda', 'Arnesen', 'Atwood', 'Avila', 'Azoulay', 'Bakker',
  'Barbosa', 'Bauer', 'Bekele', 'Benitez', 'Bergman', 'Boateng', 'Bondarenko', 'Brandao', 'Brennan', 'Bui', 'Cardoso', 'Cespedes', 'Chandra',
  'Chowdhury', 'Cisse', 'Costa', 'Dalgaard', 'Danso', 'Deng', 'Diallo', 'Diop', 'Dlamini', 'Dobrev', 'Domingo', 'Ebrahim', 'Echeverria',
  'Engstrom', 'Espinoza', 'Farah', 'Ferrante', 'Figueroa', 'Forsberg', 'Fujita', 'Gallagher', 'Gashi', 'Ghosh', 'Gomes', 'Grahn', 'Gruber',
  'Guerrero', 'Hakala', 'Halim', 'Hansen', 'Hayashi', 'Hedlund', 'Heikkinen', 'Hidalgo', 'Hirano', 'Huynh', 'Ilunga', 'Ivarsson', 'Jakobsen',
  'Jensen', 'Jimenez', 'Johansen', 'Kalinowski', 'Kang', 'Kariuki', 'Kato', 'Keita', 'Khumalo', 'Kinnunen', 'Koskinen', 'Kozak', 'Kristensen',
  'Lagos', 'Laine', 'Ledesma', 'Lindberg', 'Lopes', 'Madsen', 'Magnusson', 'Mansour', 'Matsuda', 'Medina', 'Meyer', 'Molina', 'Moyo',
  'Mwangi', 'Nair', 'Navarro', 'Nieminen', 'Njoroge', 'Nkosi', 'Nordin', 'Ochieng', 'Ogawa', 'Oliveira', 'Onyango', 'Osei', 'Ostby',
  'Pacheco', 'Paredes', 'Paulsen', 'Perera', 'Pinto', 'Quist', 'Rahman', 'Rasmussen', 'Reyes', 'Rocha', 'Rojas', 'Saarinen', 'Sakai',
  'Salazar', 'Sandberg', 'Serrano', 'Shimizu', 'Sibanda', 'Simonsen', 'Solberg', 'Sousa', 'Sundqvist', 'Tadesse', 'Takeda', 'Teixeira',
  'Torres', 'Tran', 'Ueno', 'Uzor', 'Vidal', 'Vogel', 'Wallin', 'Wanjiku', 'Xiong', 'Yadav', 'Yamamoto', 'Zeller', 'Zhou',
];
// Given names for the people the generator needs a name for (a bench's cook, a shop's keeper): the design's 40, then more.
export const GIVEN = [
  'Dilnoza', 'Hiske', 'Nanami', 'Sibu', 'Ximena', 'Yanis', 'Adaku', 'Cosmo', 'Jiro', 'Kerstin', 'Tope', 'Unni', 'Zinnia', 'Rune', 'Thilo',
  'Gry', 'Iolo', 'Quinn', 'Solvi', 'Wendel', 'Yoshiro', 'Zahra', 'Brede', 'Caio', 'Dafni', 'Eilif', 'Fiifi', 'Gaute', 'Jovan', 'Mads',
  'Pernille', 'Saku', 'Wangari', 'Zuzana', 'Birgit', 'Elsa', 'Gudrun', 'Juhani', 'Kofo', 'Lamin',
  'Abena', 'Adel', 'Afua', 'Ailsa', 'Akin', 'Alba', 'Alexei', 'Amaru', 'Ambrose', 'Anders', 'Anwen', 'Arash', 'Arvid', 'Asha', 'Aster',
  'Ayo', 'Bastian', 'Bea', 'Benedikt', 'Berit', 'Bilal', 'Bronwen', 'Camila', 'Carys', 'Cecilie', 'Chiamaka', 'Clio', 'Dag', 'Dario',
  'Delphine', 'Dina', 'Dorota', 'Eben', 'Edda', 'Edvard', 'Eira', 'Elin', 'Emre', 'Enzo', 'Erlend', 'Esi', 'Eskil', 'Fatou', 'Femke',
  'Filip', 'Gaia', 'Galen', 'Greer', 'Gwilym', 'Hakon', 'Halima', 'Hedda', 'Hilde', 'Hugo', 'Imani', 'Inge', 'Isra', 'Ivo', 'Jaana',
  'Jarle', 'Jonas', 'Jorunn', 'Kalani', 'Kamau', 'Karin', 'Kasimir', 'Kemal', 'Kirsi', 'Kwame', 'Leander', 'Lidia', 'Linnea', 'Liv',
  'Lorcan', 'Maali', 'Magnus', 'Maia', 'Mattias', 'Meseret', 'Milo', 'Mosi', 'Nell', 'Nnamdi', 'Noor', 'Ola', 'Petter', 'Pilar', 'Ragna',
  'Ramon', 'Ronja', 'Sabine', 'Sami', 'Sander', 'Selma', 'Sindre', 'Stellan', 'Sunita', 'Tahmina', 'Teodor', 'Thea', 'Tiago', 'Tora',
  'Torvald', 'Ulf', 'Una', 'Valter', 'Vida', 'Viveka', 'Wiebke', 'Xavi', 'Yrsa', 'Zara', 'Zeynep', 'Zola', 'Ines', 'Oswin', 'Priya', 'Rafa',
];

// Trades for the small shops: every trade the design's regions list. id and kind are fixed (lot modules register by
// them: shop.<id>); names go on the fascia, sub under it. bulbs, cobbler and seconds are Kittiwake's own (section 5).
export const TRADES = [
  { id: 'baker', kind: 'food', names: ['First Tray', 'Long Tin', 'Shift Bread', 'Overbaked', 'Crews First', 'The Five O\'Clock Loaf', 'Holes and All', 'Half a Loaf'], sub: 'steamed cake · shift bread in long tins' },
  { id: 'greens', kind: 'food', names: ['Under the Grow Lamp', 'Leaf and Stalk', 'One Each', 'Weighed Twice', 'The Lit Shelf', 'Greens by the Gram', 'Tub to Table', 'Fourteen Tomatoes'], sub: 'lamp-grown · weighed to the gram' },
  { id: 'larder', kind: 'food', names: ['Supper Tins', 'The Cool Shelf', 'Crock and Lid', 'Labelled Tins Only', 'Sour Things', 'Keeps a Week', 'The Back Room', 'Left Shelf'], sub: 'ferments · vat curd · supper tins filled' },
  { id: 'herbs', kind: 'food', names: ['Sill Tubs', 'Landing Five', 'The Weighed Leaf', 'Herbs by the Leaf', 'Cutting and Pot', 'Every Leaf Counted', 'Tub Garden', 'Green Sprig'], sub: 'tub-grown · cuttings swapped' },
  { id: 'noodles', kind: 'food', names: ['Cut Not Pulled', 'The Noodle Bench', 'Bowl of the Nine', 'Glass Noodles', 'Broth and Strand', 'Black Vinegar', 'Lid On, Noodles In', 'The Cold Bowl'], sub: 'cut this morning · glass noodles cold' },
  { id: 'tea', kind: 'food', names: ['Milk Tea', 'The Second Pot', 'Tea at the Change', 'In a Bulb', 'Strong and Lidded', 'The Old Urn', 'Ask Quietly', 'Tea Before Flying'], sub: 'milk tea 0.15 · in a bulb if you are going somewhere' },
  { id: 'bulbs', kind: 'food', names: ['Lid On', 'Four Times as Fast', 'The Gate Bulb', 'Salt and Steam', 'The Returns Rack', 'Walking Broth', 'Three Taps', 'Bulbs Back'], sub: 'broth in a bulb 0.12 · lids on · bulbs back, please' },
  { id: 'mender', kind: 'craft', names: ['Thread Showing', 'So the Next One Knows', 'Elbow Patch', 'Darned on Purpose', 'Mending Hour', 'The Patch That Shows', 'Cuff and Collar', 'Second Life'], sub: 'mends that show · a lamp and a needle lent' },
  { id: 'tailor', kind: 'craft', names: ['Linings Turned', 'Let Out While You Wait', 'Taken In', 'Turned Cuffs', 'Grey Outside', 'A Hand Folded In', 'Team Colours', 'Collar Back'], sub: 'linings turned 5 · let out 2' },
  { id: 'laundry', kind: 'service', names: ['Night Rate', 'The Second Drum', 'Washline', 'Wash at One', 'Never Lost a Sock', 'Rinse and Fold', 'Spin Cycle', 'Kick It on the Left'], sub: 'night rate from one · the second drum sticks' },
  { id: 'toys', kind: 'craft', names: ['Toy Net', 'Lent and Back', 'Soft Balls', 'The Top Peg', 'Borrowed Twice', 'Nature Not Stated', 'Mended Between', 'One Shoe, Many Toys'], sub: 'toys lent · mended between borrowers' },
  { id: 'books', kind: 'craft', names: ['Read Aloud', 'Last Chapter Torn', 'The Lending Shelf', 'Plates and Pages', 'Read Once', 'Long Letters', 'Turned Corners', 'Quiet Room'], sub: 'books lent · letters read aloud' },
  { id: 'second', kind: 'craft', names: ['Second Owner', 'With Its Card', 'Handed On', 'Go Here First', 'Before New', 'Its Own Story', 'Had Before', 'Older and Lighter'], sub: 'second-hand · go here before you buy new' },
  { id: 'cobbler', kind: 'craft', names: ['Both Feet', 'Left and Right', 'The Last', 'Sole Again', 'Deposit Shoes', 'Second Soles', 'Studs and Soles', 'Tag Sewn On'], sub: 'resole 4.5 · heel 1.8 · laces 0.2 · tags 0.1' },
  { id: 'seconds', kind: 'craft', names: ['Broken Pick', 'Second Best', 'The Fault Card', 'Inside a Coat', 'Off the Loom', 'Float and Fault', 'Shade Off', 'By the Metre'], sub: 'Long Shed seconds · 2.5 a metre' },
  { id: 'dyer', kind: 'craft', names: ['Plate Forty-One', 'Colour Weighs Nothing', 'The Matching Box', 'Kingfisher Shot', 'Robin Graded', 'Goldfinch Again', 'Dipped and Dried', 'A Tenth of a Kay'], sub: 're-dyed for a tenth of a kay · matched to the plate' },
  { id: 'kites', kind: 'craft', names: ['Walked Up', 'Tail and Line', 'Straight Line Kites', 'Long Lawn', 'No Wind Needed', 'Spar and Paper', 'Walk It Up', 'Patched Kites'], sub: 'kites flown by walking · line by the metre' },
  { id: 'sleeves', kind: 'craft', names: ['Wrist to Hip', 'Grey Side Out', 'Lining In', 'Big Aunt Sizes', 'First Pair', 'Remade', 'Seventy Wide', 'Hems by Eye'], sub: 'remade sleeves from 18 · hire 0.5 a turn · shoes the deposit' },
  { id: 'chairs', kind: 'craft', names: ['New Rungs', 'Sat In', 'Old Seat', 'Four Legs Again', 'The Glue Pot', 'Rung and Back', 'Kept Chairs', 'Remade Seats'], sub: 'chairs remade · rungs turned at the bench' },
  { id: 'lamps', kind: 'craft', names: ['Mended Never Replaced', 'Light Under the Door', 'Stair Lamps', 'Grow Lamps', 'Strip and Shade', 'Warm then White', 'The Fourth Landing', 'Bench Lamps'], sub: 'lamps mended · grow lamps for bright gardens' },
];

// What a block's centre offers today, [name, line]. Most centres are benches: a soup counter and a workroom. The cook says
// "Today it is <name>. <line>". Eighteen dishes and six of what the bench has going (section 4).
export const HALL_DISHES = [
  ['broth in a bulb', 'Light and salty, lid on, 0.12. Drink it walking; it does not spill on a stair.'],
  ['lining cake', "Nine steamed layers, one for each colour on the Pattern Book's first plate. 0.48."],
  ['jook with chili crisp', '0.96, as anywhere. The bench adds whatever the herb tubs gave this morning.'],
  ['cold glass noodles', 'Chili oil, black vinegar, sesame paste, a bowl of the Nine. 1.05.'],
  ['sour puffs', 'Six to a paper, warm, and they squeak. 0.2.'],
  ['rolled crepes', 'Tapioca crepes round soft curd and greens, two under a lid. 0.6. You can eat one with the other hand busy.'],
  ['mycelium steak', '0.84, sliced thin. Seared, so the bench pays for the heat: one each.'],
  ['noodles in broth', '0.96. Cut, not pulled. We leave pulling to Dulse.'],
  ['starch jelly', 'Cold cubes in sesame and vinegar. 0.4.'],
  ['swallow and red stew', "The drum's supper, 1.50, and the swallow is stretchy enough to argue with."],
  ['curd in red oil', 'Protein-flour curd, soft. 0.7.'],
  ['sesame curd', 'Set in a tin and cut in squares. 0.45.'],
  ['milk tea', 'Strong, with Mill creamer, 0.15. In a bulb if you are going somewhere.'],
  ['the Vat-table dinner', 'Mycelium steak, frites, green sauce and a caramel custard. 2.48.'],
  ['steamed cake', 'Yeast-raised, pale and full of holes. 0.30.'],
  ['the green soup', 'Nobody knows which green. 0.3, and second helpings are free.'],
  ['shift bread', 'A soft loaf baked in a long tin, sliced for supper tins. 0.4 a half.'],
  ['gin', '0.18. Not before flying, and the bench will ask.'],
  ['the lathe', "Free after two on the bench's allowance, for anything under a kilogram. Sign the slate."],
  ['mending hour', 'Bring a coat. The bench lends a needle, a lamp and somebody who knows.'],
  ["the fabricator's queue", 'Today: a cradle hinge, 0.2 kg; a stair-rail bracket, 0.6 kg; a toy, 0.1 kg, nature not stated.'],
  ['cloth by the metre', 'Long Shed seconds on the end shelf, 2.5 a metre.'],
  ['a pair resoled', 'The cobbler sits at the bench on Thursdays. 4.5 a pair, sole and all.'],
  ['block court tea', 'Thursday at seven, free. The court takes as long as the tea.'],
];
const dish = (name) => HALL_DISHES.find((d) => d[0] === name);
// What each region's centres offer (a region's names.HALL_DISHES): the bench's variants, and the loft's broth counter.
export const DISHES_SHED = ['shift bread', 'swallow and red stew', 'broth in a bulb', 'the green soup', 'noodles in broth', 'curd in red oil', 'jook with chili crisp', 'sesame curd', 'cloth by the metre', 'the lathe', 'mending hour', "the fabricator's queue"].map(dish).concat([
  ['supper tins', 'Filled at the change, 04:00 and 22:00, and left on the left shelf. Labelled tins only.'],
  ['tea at the change', 'Free at the change, from the trolley. The biscuits are whoever brought them.'],
]);
export const DISHES_LEAGUE = ['broth in a bulb', 'sour puffs', 'swallow and red stew', 'the Vat-table dinner', 'noodles in broth', 'mycelium steak', 'rolled crepes', 'jook with chili crisp', 'milk tea', 'a pair resoled', 'block court tea'].map(dish).concat([
  ['a ball stitched', 'The kit room stitches balls on Tuesdays. Bring the ball, not the bits.'],
  ['the match-night stew', 'Red stew for two elevens and whoever watched, 1.50, held on the loop till the whistle.'],
]);
export const DISHES_NIGHT = ['jook with chili crisp', 'sour puffs', 'milk tea', 'broth in a bulb', 'steamed cake', 'rolled crepes', 'noodles in broth', 'shift bread', 'mending hour'].map(dish).concat([
  ['breakfast at four', 'Jook 0.96, sour puffs and milk tea, from 16:00 to 18:00. Supper at 06:00 is the same, colder.'],
  ['a bulb for the wall', 'Broth, two, lids on, for the long walk to the front wall. 0.12 each, and the bulbs come back in the morning.'],
]);
export const DISHES_TERRACE = ['milk tea', 'steamed cake', 'lining cake', 'sesame curd', 'starch jelly', 'the green soup', 'broth in a bulb', 'mending hour', 'block court tea'].map(dish).concat([
  ['tea from the urn', 'The urn is a hundred and twelve and makes tea like it. Free, and the cups are lent.'],
  ['remaking for the hire counters', 'Twenty-two pairs this week: linings by whoever has the colour, hems by anyone with good eyes.'],
]);
export const DISHES_LOFT = ['broth in a bulb', 'cold glass noodles', 'lining cake', 'rolled crepes', 'sour puffs', 'milk tea', 'gin'].map(dish).concat([
  ['linings turned', 'Five kays, back by Thursday. Let out while you wait; taken in while you complain.'],
  ['the hire rail', 'Forty pairs hung by the wrists, grey side out, a tag on each. A gap means a busy evening in the Spindle.'],
  ['first sleeves', "A child's first pair, measured lying down, wrist to hip. Bring your own lining and we do the rest for the hours."],
]);

// Something each block is quietly proud of: one line on its lobby board. The design's twenty, then more in its voice.
export const BLOCK_PRIDE = [
  'This block has sent 41 wanderers out since its oldest resident was born, and 40 came back.',
  "Our laundry's second drum is 86 years old and has never once lost a sock.",
  'Nine of our children teach in the front hall. Their aunts are unbearable about it.',
  "Our bench turned 212 chairs' worth of new rungs last year and made no new chairs.",
  'Our block court has met every Thursday for 1,140 years. Twice it ran past ten minutes.',
  'Our choir has won nothing in 60 years and has sung every week of them.',
  'Fourteen tomatoes from one bright garden on deck 344 this year. Fourteen people had one each.',
  'Every door in this block has been painted the same kingfisher for 300 years. Nobody voted for it. Nobody will vote against it.',
  "This block's eleven has come third in the Low Decks League 9 years running.",
  'Our clinic caught 31 babies last year at 0.97 g.',
  "The shoe library has lent 1,004 pairs of children's shoes and lost 6.",
  'Our oldest resident is 114 and has been up 6,000 times. She now prefers tea.',
  'Our tub gardens gave the bench 2.6 kg of herbs this year, every leaf weighed.',
  'Fifty-two weavers live in this block. Four of them have been up, and they do not go on about it.',
  'Our Walking Club has walked its own deck round 400 times, about 7,300 km.',
  'The drop in our court lands 2.1 metres anti of plumb, and every child here can find the ring with their eyes shut.',
  'Our block court once settled a two-year argument about a trombone in 6 minutes.',
  'We have had the same baker for 71 years. She still overbakes the first tray.',
  'Our net over the court has caught 3,100 toys, one shoe and no children.',
  'The lamp on our fourth landing has been mended 23 times and replaced never.',
  'Our bench spent 588 kg of its 600 last year and gave the last twelve to the block next door.',
  'Our bulb rack lent 2,400 bulbs this year. 2,391 came back, and we know where the other nine are.',
  'Our turn desk has kept both columns of every petition for 400 years, on facing pages.',
  'Our cord hall has taught eleven thousand children the stroke. Most of them have not flown since, and are fine.',
  "The tea urn at our bench is older than anyone who drinks from it, and it says so on a card.",
  'Our lost box holds 212 single gloves. We are sure the pairs are somewhere.',
  'We voted for brighter courts 1,612 to 388, and now the court is lit till ten.',
  'Every coat in this block is lined from the seconds bin, and nobody says so.',
  'Our children have chalked the same hoop marks in the court for ninety years.',
  'Our pattern room has a copy of the Book with only one plate missing, and we know who borrowed it.',
  'Our cobbler has resoled one pair of boots eleven times. The owner says they are nearly broken in.',
  'We hold the stair record for our core: forty decks in eight minutes, by a doffer of sixty.',
  'This block gave its Hollow turn to the night crews twice last year, so they could have it in daylight.',
  'Our choir sings at namings, wakes and the laundry, in that order of skill.',
  'We tie a strip of lining to every cot in the block. The clinic keeps a spare roll.',
  'Our fabricator has never made the same thing twice, except brackets.',
  'We have voted on the second lathe eleven times. It has lost by less every time.',
];

// Short notices for a block's boards and pillars: [title, line, line]. {block} is the next block spinward, {avenue}
// this block's avenue. About 38 characters a line.
export const NOTICES = [
  ['Block court', 'Thursday 19:00. The laundry drum.', 'Then whose pram is in berth 4.'],
  ['Lost', 'A grey coat with a robin lining.', 'Collect it before somebody else does.'],
  ['School spinball', 'Tuesday, against {block}.', 'Grandparents on the light side.'],
  ['Bench allowance', 'This year 600 kg. Spent 412.', 'Asked for: a cot, a rail, a cradle.'],
  ['Class Nights', 'Sign for, sign against, or do not.', 'Most of this block has not.'],
  ['Lost', 'One left shoe, child, blue.', 'It was the deposit. Return to 14.'],
  ['Clinic', 'Wednesday is bones day.', 'Under-tens ten minutes on the scale.'],
  ['The change', 'Tea at 22:00 and 04:00.', 'Labelled supper tins only.'],
  ['Walking Club', 'Sunday: the deck right round.', 'We walk. On the floor.'],
  ['Seconds', 'Kingfisher shot, a broken pick a metre.', '2.5 a metre. It will never show.'],
  ['Sweepstake', "Guess the shed's metres. One kay.", 'Last week, rank 12, by four.'],
  ['Quiet on the stair', '05:00 to 13:00. Night shift asleep.', 'This means you.'],
  ['Kit room', 'Balls stitched on Tuesdays.', 'Bring the ball. Not the bits.'],
  ['Sleeves are not boots', 'Please do not play in sleeves.', 'Not even in the court.'],
  ['Ready for the hall', 'Lane 1: all five. Lane 4: two.', 'Big aunts: see us.'],
  ['Linings turned', 'Five kays. Let out while you wait.', 'Taken in while you complain.'],
  ['Nursery', 'The net over the court is for toys.', 'It is not for children.'],
  ['Lost', 'Hire tag, robin, number 2,206.', 'Somebody cannot get their shoes back.'],
  ['Swap', 'Two Hollow hours, our Tuesday turn,', 'for one hour of somebody\'s ironing.'],
  ['Dim on purpose', 'People are asleep.', 'Lamps up at 16:00.'],
  ['Rose ribbon', 'One ribbon on the handle: asleep.', 'Two ribbons: asleep and cross.'],
  ['Net crew rota', 'Front wall Mon Thu Sat.', 'Back wall Tue Fri Sun. Wed: sleep.'],
  ['Laundry', 'The night rate starts at one.', 'So does our lunch.'],
  ['Remaking', 'Twenty-two pairs for the hire counters.', 'Hems by anyone with good eyes.'],
  ['Spare room', 'For hours, not kays.', 'Two hours a week reading aloud.'],
  ['Morning flying', 'Front hall, 07:00, over-nineties.', 'Lengthwise only. Tea after.'],
  ['The urn', 'The tea urn is 112 years old.', 'Please stop asking if it is new.'],
  ['Chess by slate', 'Board 3: your move.', 'Since Tuesday.'],
  ['Bench rule', 'The lathe is for under a kilogram.', 'A second lathe is not.'],
  ['Allowance vote', 'A new soup pot, 4 kg. Thursday.', 'The old pot is 140 and has a view.'],
  ['Laundry', 'The second drum sticks.', 'Kick it gently, on the left.'],
  ['Complaint', 'The green soup is not green on Tuesdays.', 'Reply: a different green on Tuesdays.'],
  ['Choir', 'We have won nothing in 60 years.', 'Rehearsal Thursday. Bring nothing.'],
  ['Shoe library', 'Size 31 is out.', 'Every size 31 child, please grow.'],
  ['Tub gardens', 'Landing four\'s herbs are the bench\'s.', 'Landing five\'s are not. Ask.'],
  ['Petition', 'Brighter Low-deck courts, round two.', 'Last time we won 54 to 46.'],
  ['Cobbler away Thursday', 'Leave shoes in the rack with a tag.', 'Put your name on it, not "me".'],
  ['Pattern room', 'Plate 41 is back from copying.', 'Please do not breathe on it.'],
  ['Bulbs back', 'To the rack, please. 26 missing.', 'You know who you are. So do we.'],
  ['Wanted', 'A clock and an old lady to deck 344.', 'The clock is heavy.'],
  ['Quiet hour', 'Exams, 18:00 to 20:00, all week.', 'Spinball in the court after 20:00.'],
  ['No flying talk', 'At this table, until the second pot.', 'By order of the table.'],
  ['Cord hall shut', 'Wednesday: lanes up for splicing.', 'Swing in the court, carefully.'],
  ['Long Flight', 'Next Booking Day, by flat number.', 'Odds at the front wall, evens back.'],
  ['Thank you', 'To {block}, for the loan of a lathe.', 'It is coming back oiled.'],
  ['Lent', 'Our big pot, to {block}, for a wake.', 'Back cleaner, they say.'],
];

// What people say about living at their weight. The Low decks (16 to 113) have the League quarters, the sheds and the
// station rings; the Middle decks most homes; where the Middle meets the High, Fin Yard and the lofts; the High decks
// (302 to 375) the old, fourteen seconds from the Hollow and the Spindle lifts.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here. That is why the elevens train on the Low decks: a spin throw dives like it means it.',
    'Two minutes to the rings. Half the sheds walk to work, and the other half take a short cab and say they walked.',
    'Children are raised heavy down here. They go up to the Hollow and come back tripping on the doorstep.',
    'The Long Shed is on deck 27. On a quiet night you can hear a thousand looms through the floor, or you think you can.',
    'Four shifts on these decks, so the stair is never quite asleep. Somebody is always coming home.',
    'A pram weighs what it weighs down here. Every lobby keeps a berth for them, numbered, and argued over.',
    'We voted for brighter courts and got them. Now the children play till ten and the clinic says their bones thank us.',
    'Spinball is our flying. You keep your feet on something and the ball does the falling.',
    'My knees say ninety-six hundredths of a g. They have said it every morning for forty years.',
    'Down here a dropped bulb hits the floor before you think of catching it. That is what the lid is for.',
    'The night crews come home on these decks at seven, when the rest of us are going out. We hold the door for each other.',
    'The Low decks take a little more of the dose. A millisievert a year at most, and the clinic posts it.',
  ],
  middle: [
    'Most of Kittiwake lives on the Middle decks and most of it was doing the washing last Thursday. That is the drum.',
    'Lowest dose in the drum up here. Everybody above and below us is the shielding, and we bake for them at Booking Day.',
    'Seven-tenths of a g is good for a bench. You can hold a chisel at arm\'s length all afternoon.',
    'Two and a half minutes to the Hollow on your turn, if your turn ever comes round. Every eight weeks, about.',
    'Where the Middle decks meet the High is Fin Yard, and the lofts round it. They fly there. We hear about it.',
    'The cord halls are busy on these decks: the children learn the stroke here before anyone lets them near the hall.',
    'You walk a little slower up here, about a metre and a sixth a second. Nobody here is late for anything that matters.',
    'A cab to anywhere in the drum is about six minutes from here. Less than it takes to find the other shoe.',
    'Our children go down for matches and up for the Hollow, and come home to the middle for supper.',
    'Chairs last longer at this weight. Our benches turn more rungs than they do new legs.',
    'Halfway between the rings and the Spindle lifts. That is the whole argument for the Middle decks.',
  ],
  high: [
    'Half a g is kind to old knees. I get out of a chair in one go up here. Down there it took two.',
    'Fourteen seconds by lift to the Hollow. The stair we do not talk about.',
    'At half a g I can thread a needle standing. Half this corridor remakes sleeves for the hire counters.',
    'Morning flying in the front hall at seven, for the over-nineties. Lengthwise, slowly, and tea after.',
    'The flats up here are the brightest in the drum. You can tell who keeps a bright garden by the light under the door.',
    'A fall at half a g is a slow thing. The children on the falling lawns know it before they can spell it.',
    'We flew sixty years, some of us eighty. Now we hem, and the young ones go round us like water.',
    'Grandchildren come up for the light and the tea and go back down for the noise.',
    'Tea poured from a height bends spinward up here. A hundred years of pouring, and I still watch it.',
    'The clinic up here has bones days every month. They weigh you, give you a sticker and ask about your flying.',
    'The young get the Low decks and the leagues. The old get the High decks and the dawns. It evens out.',
    'Every door on this deck has a cane stand beside it, and most of the canes are for pointing.',
  ],
};
// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'Chalked on a landing: FOUR METRES A DECK. AIM WIDE ON THE BENDS.',
  'Pinned to the rail: who walked the whole core last year, top to bottom, and how long it took. Under it: "We walk. On the floor."',
  'A chalk tally by the door, in fives, under the words STAIRS NOT CABS.',
  'A card from the bench: WALKING COSTS FOOD. EAT FIRST. SOUP FROM SEVEN.',
  'Chalked low down, at a child\'s height: ANTI IS LIGHTER.',
  'A bulb on the step, lid on. Somebody has chalked an arrow at it and the words STILL ON THE STAIR.',
  'A rose ribbon tied to the rail: QUIET ON THIS FLIGHT 08:00 TO 16:00.',
  'Pencilled on the wall: stair race, Tuesday, forty decks in eight minutes. Under it, in another hand: by a doffer, of sixty.',
  'A shoe on a hook, child\'s, left, yellow, with a card: FOUND ON THIS LANDING. IT WAS THE DEPOSIT.',
  'Chalked arrow: PRAMS USE THE CAB. THE STAIR IS FOR SHOWING OFF.',
  'A shift board on the landing: CHANGE AT 22:00 AND 04:00. TINS ON THE LEFT.',
];
// Cards found on a table or a board in a block's court.
export const COURT_CARDS = [
  'Lost: a bulb, numbered 1,880, dented on the lid. Found: the same bulb, on the drop\'s brass stud.',
  'Item for the court: spinball against the spinward terrace after ten.',
  'Swap wanted: one Hollow morning, our turn, for any hour of a Spindle evening.',
  'Leave asked: a third child. The court hears it next Thursday, out loud.',
  'Heat: the anti end of the top terrace runs cold. A pump is on order. So is a blanket.',
  'Room offered: one, by the hour, to anyone who will read aloud to the fourth landing.',
  'To whoever mended the bench by the herb tubs with the thread showing: we noticed, and the next one knows where it went.',
  'Choir needs low voices. In heliox everyone thinks they are not one.',
  'Hoops, court against court, Saturday. Bring a soft ball and your own aim.',
  'The court ceiling is being relit on the fourth. Expect a strange colour for a day.',
  'Bulbs out: forty. Bulbs back: thirty-four. You know who you are.',
  'Wanted: a pair of hands at the bench on Thursday, ten till two. An hour paid at three kays, and soup.',
  'A naming in the court on the ninth. Bring a strip of lining for the cot. The Long Shed sends one too.',
  'Found: one small shoe, left foot. It is on the rail by the stair, tied to itself.',
  'The tub by the stair is not dying. It is resting. Please do not water it.',
  'Last week the court sat nine minutes. Somebody brought a clock.',
  'The net over the court comes down for mending on Monday. Toys will fall straight to the floor. We are sorry.',
  'Class Nights: both columns are at the turn desk, on facing pages. Neither is on this card.',
  'Somebody left a full tin of supper on this table with no label. It is still here, and so are we.',
  'Drop the bag from the third terrace and it lands in the ring. Drop it from the sixth and it lands further anti. That is the court, not you.',
  'Tea in the court after the sitting. Cups lent, cups back, lids on.',
];
