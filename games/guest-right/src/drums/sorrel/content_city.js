// Sorrel's word lists for the generated city (shapes as in src/content/city.js). From content/drums/sorrel.md,
// sections 3, 4 and 10; where a list had to be longer than the design gives, the rest is written in its idiom: trees
// nobody living has seen grow outside a drum, and the plain things of the drum (lids, salt, pewter, turns). None of
// Chervil's kitchen-and-cloth words, none of Rue's field-and-water words, no herbs (several herbs are drums) and no Hour
// names (the Hours are wedges, not blocks). The family and given names are in content_names.js.
//
// Rules kept from the generator (src/city/city.js joins FIRST + LAST straight on):
//   - BLOCK_FIRST (103) and BLOCK_WHOLE (61) are primes, so the generator steps through them by address and no block
//     shares a name with a neighbour. The Hazels' own first halves are 101.
//   - "End", "Green", "Hill" and "Over" are written with their space (Fern End, Box Hill); "dim" is only in the Hazels.
//   - Ash is left out of the first halves so the generator never makes a second Ashgrove (canon), and Hazel is left out
//     of the Hazels' so it never makes a second Hazeldim. A few joins still double a letter (Yewwood); the design's rule
//     to skip them cannot be kept by a generator that draws the halves separately.
//   - Tide Steps, the home block, is kept out of the whole names.

// Block names, first halves: the design's forty without Ash, then sixty-four more trees and things of the drum.
export const BLOCK_FIRST = [
  'Larch', 'Hazel', 'Birch', 'Yew', 'Hornbeam', 'Willow', 'Linden', 'Medlar', 'Holly', 'Box', 'Aspen', 'Poplar', 'Beech', 'Oak', 'Elm', 'Maple',
  'Cherry', 'Crab', 'Whitebeam', 'Hawthorn', 'Wych', 'Plane', 'Walnut', 'Chestnut', 'Cedar', 'Fir', 'Pine', 'Lime', 'Bay', 'Myrtle', 'Laurel',
  'Olive', 'Fig', 'Mulberry', 'Spruce', 'Salt', 'Pewter', 'Nether', 'Fern',
  'Alder', 'Rowan', 'Sycamore', 'Hickory', 'Hemlock', 'Tamarack', 'Osier', 'Service', 'Guelder', 'Buckthorn', 'Blackthorn', 'Privet', 'Quickbeam',
  'Sweetgum', 'Tupelo', 'Ginkgo', 'Catalpa', 'Acacia', 'Banyan', 'Tamarind', 'Loquat', 'Persimmon', 'Pomelo', 'Citron', 'Almond', 'Pistachio',
  'Teak', 'Ebony', 'Cork', 'Sumac', 'Sequoia', 'Hackberry', 'Wattle', 'Redbud', 'Jacaranda', 'Kauri', 'Totara', 'Jarrah', 'Mopane', 'Marula',
  'Neem', 'Sallow', 'Tide', 'Gauge', 'Valve', 'Wheel', 'Bronze', 'Kerb', 'Ladder', 'Robe', 'Jetty', 'Tally', 'Rota', 'Trolley', 'Register',
  'Orchard', 'Graft', 'Brush', 'Urn', 'Sill', 'Rail', 'Gin', 'Kay', 'Knot',
];
// Second halves: the design's twenty without "dim" (the Hazels have it), then five more.
export const BLOCK_LAST = [
  'grove', 'by', 'hurst', 'ings', 'wood', 'ley', 'thorpe', 'shaw', 'combe', ' End', ' Green', ' Hill', 'den', ' Over', 'worth', 'ham', 'cote',
  'gill', 'lees', 'mere', 'field', 'dale', 'stead', 'thwaite',
];
// The Hazels' own: dim woods everywhere, and no second Hazeldim.
export const HAZEL_FIRST = BLOCK_FIRST.filter((x) => x !== 'Hazel' && x !== 'Kerb');
export const HAZEL_LAST = ['dim', 'dim', 'dim', 'dim', 'wood', 'shaw', 'grove', 'combe', ' End', 'ley', 'hurst', 'lees', 'den', 'mere', 'dale'];
// Whole names: the design's thirty without Tide Steps, then thirty-two more.
export const BLOCK_WHOLE = [
  'the Saltings', 'Netherby', 'Larchmere', 'Lids On', 'Plain Dawn', 'Warm Then White', 'the Sixty-Five', 'Second Lid', 'Bone Day', "Hand's Width",
  'Black Thread', 'Night Loaf', 'Comb Toffee', 'Still Broth', 'Peppery', 'Lid Rack', 'Wheels Not Buttons', 'Three Faces', 'Oldest Chair',
  'Brass Stud', 'Pear Lottery', 'Fourth Glass', 'Robe Hook', 'Half Past Four', 'Bench End', 'Gone Up', 'Older and Better', 'the Graft',
  'Trolley Bell',
  'Spare Lid', 'Lid Back', 'Face Down', 'Knob and Rim', 'Turn Board', 'Dawn Turn', 'Bright Half', 'Lamp Turn', 'Swap Board', 'Given Hours',
  'Hand Wheel', 'Fifty-Five Days', 'Spare Days', 'Knotnight', 'Crock Shelf', 'Herb Shelf', 'Measuring Wall', 'Letting Out', 'Folded Seam',
  'Sugar Bun', 'Near Cost', 'Slow Trolley', 'Pewter Rail', 'Up and In', 'Six to a Pot', 'Plain Broth', 'Rice Ball', 'Still Minute', 'the Lip',
  'Chalk Lines', 'Socks On', 'Overhead',
];
// Avenues run spinward, where you are heavier and the floor rises ahead; streets run along the axis, where "your weight
// stays the same whichever way you walk". An avenue is STREET_FIRST + AVENUE_LAST (Tide Cloister, Pewter Trolleyway),
// a street STREET_FIRST + STREET_LAST (Gift Vennel, Gin Snicket). Steady is only ever a last word.
export const AVENUE_LAST = ['Vault', 'Pentice', 'Cloister', 'Circuit', 'Ringway', 'Ambit', 'Spinway', 'Brow', 'Trolleyway', 'Mall'];
export const STREET_LAST = ['Vennel', 'Chare', 'Twitten', 'Snicket', 'Loke', 'Jitty', 'Backs', 'True', 'Steady', 'Mews'];
// First words: the design's thirty, then trees and the things of the drum.
export const STREET_FIRST = [
  'Pewter', 'Salt', 'Tide', 'Wheel', 'Valve', 'Gauge', 'Bronze', 'Gin', 'Kay', 'Rota', 'Turn', 'Swap', 'Gift', 'Plain', 'Warm', 'White',
  'Heavy', 'Light', 'Anti', 'Spin', 'Even', 'Graft', 'Brush', 'Ladder', 'Robe', 'Jetty', 'Trolley', 'Tally', 'Orchard', 'Register',
  'Larch', 'Birch', 'Yew', 'Linden', 'Medlar', 'Holly', 'Aspen', 'Poplar', 'Beech', 'Oak', 'Elm', 'Maple', 'Cherry', 'Rowan', 'Alder',
  'Hawthorn', 'Walnut', 'Chestnut', 'Cedar', 'Fir', 'Pine', 'Lime', 'Bay', 'Myrtle', 'Laurel', 'Olive', 'Fig', 'Mulberry', 'Spruce',
  'Hornbeam', 'Willow', 'Whitebeam', 'Box', 'Sycamore', 'Hazel',
  'Knob', 'Rim', 'Lip', 'Rack', 'Crock', 'Urn', 'Slate', 'Chalk', 'Pear', 'Apple', 'Tent', 'Blossom', 'Bench', 'Kerb', 'Sill', 'Rail',
  'Stair', 'Landing', 'Lobby', 'Core', 'Cab', 'Channel', 'Berth', 'Platoon', 'Loop', 'Moat', 'Sled', 'Panel', 'Dose', 'Crew', 'Choir',
  'Organ', 'Pipe', 'Flute', 'Lamp', 'Dawn', 'Dusk', 'Noon', 'Brass', 'Stud', 'Plate', 'Note', 'Share', 'Pool', 'Bell', 'Window', 'Seam',
  'Cuff', 'Hem', 'Lining', 'Nine', 'Broth', 'Jook', 'Toffee', 'Bun', 'Larder', 'Knot',
];

// Trades for the small shops: every trade the design's regions list (section 3) and its three new shops (section 5:
// gincellar, lidsmith, hourdish). id and kind are fixed (lot modules register by them: shop.<id>); names go on the
// fascia, sub under it.
export const TRADES = [
  { id: 'greens', kind: 'food', names: ['The Glass Case', 'Half a Kay', 'Tomatoes Under Glass', 'From the Red Racks', 'Leaf and Root', 'The Lit Shelf', 'Weighed Out', 'The Jeweller\'s'], sub: 'tomatoes in a glass case · 0.50 · herbs 0.03 the bunch' },
  { id: 'baker', kind: 'food', names: ['Under Linen', 'The Sugar Bun', 'Lidded Loaves', 'School Gate', 'Out at Four', 'The Warm Board', 'Crust and Crumb', 'Second Rise'], sub: 'loaves under linen · a sugar bun costs less than a tomato' },
  { id: 'larder', kind: 'food', names: ['Fifty-Five Days', 'Crock and Lid', 'Keeps Well', 'The Long Shelf', 'Knotnight Stores', 'Hard Bread', 'Sour and Salt', 'The Spare Days'], sub: 'things that keep · crocks lent · lids matched' },
  { id: 'herbs', kind: 'food', names: ['The Herb Shelf', 'First Cuttings', 'Last to Go Dark', 'Pot and Box', 'Three Hundredths', 'The Green Box', 'Cut This Morning', 'Shelf by the Door'], sub: 'cuttings · boxes for the door · 0.03 a bunch' },
  { id: 'tea', kind: 'food', names: ['The Urn', 'Lid On, Then Talk', 'Two Leaves and a Bud', 'Still Minute', 'The Second Cup', 'Steep', 'Kettle and Lid', 'The Slow Pour'], sub: 'tea · 0.05 the cup · cups lent with lids' },
  { id: 'noodles', kind: 'food', names: ['The Noodle Bench', 'Glass Noodles', 'Peppery', 'Still Broth', 'The Long Bowl', 'After One', 'Lids on the Bowls', 'Platform Noodles'], sub: 'noodles in broth · under a lid · till the last glide' },
  { id: 'gincellar', kind: 'food', names: ['Fortified', 'Near Cost', 'The Fifth Glass', 'Sugar-Glass', 'Two Bottles', 'Like Our Salt', 'Lids Off', 'Down Three Steps'], sub: 'gin near cost · fortified · we stop at five' },
  { id: 'hourdish', kind: 'food', names: ['Our Dish', 'The Hour Pot', 'The Hour\'s Own', 'Our Hour\'s', 'The Wedge Pot', 'The Banner Pot', 'Same as Gran\'s', 'The Hour Counter'], sub: 'the Hour\'s own dish · the menu is the Hour\'s, never the cook\'s' },
  { id: 'lidsmith', kind: 'craft', names: ['The Dent', 'Lids On', 'Beaten Out', 'Second Lid', 'Knob and Rim', 'Under Cover', 'Your Number', 'Lent for a Party'], sub: 'lids mended, numbered and lent' },
  { id: 'mender', kind: 'craft', names: ['Relined', 'This Season\'s Blue', 'Knees and Elbows', 'Seen To', 'Mended Plain', 'Patch and Darn', 'Three Kays an Hour', 'Good as Old'], sub: 'relining · letting out · about 3 kays an hour' },
  { id: 'tailor', kind: 'craft', names: ['A Hand\'s Width', 'Let Out', 'Taken In', 'Folded Seam', 'Hem Weights', 'Collar and Cuff', 'Linings Only', 'Let Out Twice'], sub: 'letting out below · taking in above · the spare folded in' },
  { id: 'dyer', kind: 'craft', names: ['Hard Blue', 'Last Season\'s Moss', 'The Dye Line', 'Algae Blue', 'Dipped and Hung', 'Your Grandfather\'s Colour', 'Drip Dry', 'Over Your Head'], sub: 'dyed in the season\'s colours · hung over the street' },
  { id: 'flutes', kind: 'craft', names: ['One Metre Twenty', 'Measured First', 'Tuned in This Air', 'The Long Bore', 'Beginners\' Stool', 'Flute Row', 'The Low Note', 'Keys and Pads'], sub: 'heliox flutes · beginners measured first' },
  { id: 'chairs', kind: 'craft', names: ['Re-sprung', 'Third Back', 'The Oldest Seat', 'Webbing and Tacks', 'Sat Well', 'Rank in the Room', 'Spring and Cover', 'The Chair Ward'], sub: 'chairs re-sprung · the oldest seat is the best one' },
  { id: 'lamps', kind: 'craft', names: ['A Week on the Wall', 'The Test Wall', 'Warm Then White', 'Low Lamps', 'Lamp and Shade', 'Bench Lamps', 'Rewired', 'Lit Plain'], sub: 'every lamp run a week on the test wall' },
  { id: 'sleeves', kind: 'craft', names: ['Wrist to Hip', 'Wing-Sleeves', 'Lamp-Struck', 'Fins Remade', 'Moth Sleeves', 'Hired by the Turn', 'Seam and Fin', 'Night Flying'], sub: 'wing-sleeves made and mended' },
  { id: 'felt', kind: 'craft', names: ['Hung Quiet', 'Three Layers Deep', 'No Ring', 'Moss Felt', 'The Baffle', 'Soft Stair', 'Felt by the Metre', 'Hush'], sub: 'felt for rooms that should not ring' },
  { id: 'crocks', kind: 'craft', names: ['Lid and Crock', 'Reglazed', 'Odd Lids Matched', 'The Kiln Shelf', 'Crocks Back', 'Knotnight Crocks', 'Glaze and Lid', 'Seven Kinds'], sub: 'crocks glazed · every crock with its lid' },
  { id: 'books', kind: 'craft', names: ['Read Aloud', 'The Long Book', 'The Short Book', 'Pencil in the Margin', 'Letters Out', 'Lent a Month', 'Spine First', 'Corners Turned'], sub: 'books lent · letters written and read' },
  { id: 'toys', kind: 'craft', names: ['Mended Between', 'Nine Thousand Toys', 'Back by Friday', 'The Ball Rack', 'Borrowed Twice', 'Scooters', 'The Lent Shelf', 'Mind the Wheels'], sub: 'toys lent · mended between borrowers' },
  { id: 'second', kind: 'craft', names: ['With Its Card', 'Three Owners', 'Had Before', 'Older Is Dearer', 'The Turnover', 'Its History', 'Handed Down', 'Kept Going'], sub: 'second-hand · everything with its history on a card' },
  { id: 'kites', kind: 'craft', names: ['Aimed at Owl', 'Walk It Up', 'Long Line', 'Kite Field', 'Tail and Spar', 'Overhead', 'Lamp Kites', 'Patched and Flown'], sub: 'kites flown by walking · lines · patches' },
  { id: 'shoes', kind: 'craft', names: ['Heeled', 'Soled Again', 'Both Boots', 'Sled Boots', 'Laces and Last', 'The Last', 'Stitched', 'Step Back'], sub: 'shoes and sled boots soled · while you wait' },
  { id: 'laundry', kind: 'service', names: ['The Night Price', 'From One', 'Machine Four', 'Folded by Morning', 'Stand Clear at the Spin', 'Odd Socks', 'The Warm Rail', 'Dye-Safe'], sub: 'washed at the night price from one' },
];
// What the block's Mill hall offers today, [name, line]. The regular at the hatch says "Today it's <name>. <line>".
// The Mill table is free, from the commons: starch, sugar, fat and amino acids with the herb pot's cuttings, everything
// under a lid. No animals. The design's twenty-four (section 4), then twenty more.
export const HALL_DISHES = [
  ['lamp-dawn jook', 'Mill jasmine rice in a sweet stock that tastes faintly of scallop, with chili crisp and sour-starch puffs. Milk tea on the side.'],
  ['the night stew', 'Red, palm-style, with fried jelly cubes that drink it up and a stretchy starch swallow to eat it with.'],
  ['the bowl of the Nine', 'Bitter. Regulars work it into a paste with chili oil and black vinegar, to a ratio nobody else knows.'],
  ['cold glass noodles', 'With jelly cubes in chili oil and black vinegar, and the Nine shaken over the top. The noon dish since before the Count.'],
  ['starch jellies in salt and vinegar', 'Cut in cubes, eaten with a toothpick, lid back on between cubes.'],
  ['peppery broth', 'The ring counters\' broth, in a bowl instead of a cup. Sorrel\'s is peppery. The Row argues about it.'],
  ['rice under a lid', 'Plain, hot, and the lid stays on till you sit. It is the lid that people remember.'],
  ['crystal dumplings', 'Starch wrappers round seasoned starch and this morning\'s herb cuttings. Twenty to a tray.'],
  ['herb-cut soup', 'Whatever the herb pot gave first, in clear broth. The hall gets the cuttings before anyone.'],
  ['chili crisp rice', 'Yesterday\'s rice, fried once for the whole hall. Searing costs power, so it is once.'],
  ['sugar-glass crackers', 'Thin, sweet, they shatter. Children are given two and told to share them, and do not.'],
  ['puffed starch and black vinegar', 'Loud to eat. The deaf end of the table is the noisy end.'],
  ['starch sheets with vinegar', 'Cut with scissors at the table, rolled round a leaf of whatever the cuttings were.'],
  ['Mill lager', 'On tap at the end of the bay, from the commons, one glass with supper.'],
  ['sweet rice cake, steamed', 'On the loop at sixty-five all afternoon. It comes out soft and goes hard by morning, so it is eaten by morning.'],
  ['knotnight pickles', 'From the block\'s own crocks, put up at Knotnight. Seven kinds; nobody likes all seven.'],
  ['hot sugar water with ginger-style syrup', 'For children on bone days and adults on any day that felt like one.'],
  ['fried jelly cubes', 'Seconds of the night stew\'s cubes, fried hard, salted. Not on the menu. Always there.'],
  ['noodles in still broth', 'Broth held below a simmer since yesterday, Heron\'s way. It has never boiled. It never will.'],
  ['chili oil noodles, cold', 'For warm decks and people who have been to the baths.'],
  ['sour-starch puffs', 'The jook\'s puffs, on their own, in a paper twist. For walking with.'],
  ['the stew under a crust', 'Last night\'s stew, this noon\'s pie. Nobody asks. It is the best thing on the slate.'],
  ['plain broth and a rice ball', 'The ring counter\'s free cup, for anybody who looks as if they have come a long way.'],
  ['jook with the Nine', 'For anyone who looks peaky. Have some Nine. That is what Sorrel says.'],
  ['sticky rice balls', 'Pressed by the regulars at six, a dozen to a lid. Take two. Take one for whoever is not up yet.'],
  ['starch noodles, hand-cut', 'Cut thick by the regular on the rota, who cuts them thicker every year and will not be told.'],
  ['sesame paste rice', 'Sesame from the oil lines, pounded at the hatch. It sticks to the lid, and the children are allowed the lid.'],
  ['black vinegar broth', 'Sharp, clear and hot. It wakes you up, and the old say it keeps you up.'],
  ['rice with cuttings', 'This morning\'s cuttings chopped through plain rice. Coriander again. You will have coriander whether you like it or not.'],
  ['sweet starch dumplings', 'In warm syrup, three to a bowl. The fourth is the regular\'s and she will not share it.'],
  ['chili crisp and steamed bread', 'Mill bread steamed on the loop, torn at the table, the crisp from the block\'s own jar.'],
  ['milk tea and a sugar bun', 'For the afternoon, under a cloth. The milk is the commons\' and so is the bun.'],
  ['congee with fried starch', 'The thin jook, with strips of fried starch dough to dip. Breakfast at any hour.'],
  ['glass noodle soup', 'Clear broth, glass noodles, the Nine on the side. It is what the hall makes when the regulars are tired.'],
  ['rice porridge, sweet', 'For the children\'s sitting, with a spoon of sugar each and an argument about the second spoon.'],
  ['starch cakes, griddled', 'Griddled once at noon for the whole hall. Searing is dear, so it is all at once and you queue.'],
  ['jelly in ginger syrup', 'Cold, wobbling, under a glass lid. The lid is the best part, the children say, and lift it to see.'],
  ['pickled cuttings and rice', 'The cuttings nobody wanted fresh, pickled a week. Better than fresh, the regulars say, every week.'],
  ['peppery noodles', 'The broth from the ring counters with noodles in it. If you came by glide this is what you smelt on the platform.'],
  ['rice crusts and vinegar', 'The crust off the bottom of the rice pot, broken up and dressed. The old fight for it politely.'],
  ['starch swallow and red sauce', 'Pull a piece off, roll it, dip it. Your hand will learn. Nobody here uses a spoon for this.'],
  ['tea eggs from the Dairy', 'Vat egg white set in a cup and steeped in tea. It is not an egg. It is a very good not-egg.'],
  ['the Friday pot', 'Whatever is left at the end of the week, under one big lid. Nobody is told what is in it, and nobody asks twice.'],
  ['cold rice and the Nine', 'For the night shift coming in. Lid on since midnight. It is still good, they say, and it is.'],
];
const dish = (name) => HALL_DISHES.find((d) => d[0] === name);
const pick = (names, more) => names.map(dish).filter(Boolean).concat(more || []);
// What each form of Mill hall offers (a region's names.HALL_DISHES), from section 5 ("Forms").
// Bone Decks (day form, two children's sittings at noon)
export const DISHES_BONEDECKS = pick(['rice under a lid', 'sugar-glass crackers', 'hot sugar water with ginger-style syrup', 'rice porridge, sweet', 'sweet starch dumplings', 'sticky rice balls', 'jelly in ginger syrup', 'lamp-dawn jook', 'cold glass noodles', 'milk tea and a sugar bun'], [
  ['the children\'s sitting', 'Two sittings at noon, the little ones first, every bowl lidded so a spill stays a spill. Then the grown-ups, who get what is left.'],
  ['bone-day broth', 'Hot, sweet and salty, for children back from the rim at a full g. They will sleep tonight. So will you.'],
]);
// Doorsteps form: strangers seated together by the regular at the door
export const DISHES_DOORSTEPS = pick(['peppery broth', 'peppery noodles', 'plain broth and a rice ball', 'noodles in still broth', 'chili oil noodles, cold', 'the night stew', 'starch swallow and red sauce', 'congee with fried starch', 'Mill lager', 'cold rice and the Nine'], [
  ['strangers\' table', 'Sit there. That\'s Chervil manners, and we\'ve caught them. Today it is whatever the Landing Room had left, and it is good.'],
]);
// Crew form: tables of six, each a crew's own; the crew pot on Fridays; choir after supper
export const DISHES_CREWROWS = pick(['the night stew', 'the Friday pot', 'black vinegar broth', 'starch noodles, hand-cut', 'chili crisp rice', 'fried jelly cubes', 'Mill lager', 'rice crusts and vinegar', 'the stew under a crust'], [
  ['the crew pot', 'Six bowls, six spoons, one pot. If you\'re seven, somebody\'s on the lid. Friday, and the sled\'s home.'],
  ['welcome-home broth', 'For a crew back from the panels: hot, peppery and a great deal of it. The baths are theirs till noon.'],
]);
// Canteen form: every regular's own dented lid on a hook
export const DISHES_BENCHES = pick(['cold glass noodles', 'starch noodles, hand-cut', 'chili crisp and steamed bread', 'starch cakes, griddled', 'the stew under a crust', 'glass noodle soup', 'pickled cuttings and rice', 'sesame paste rice', 'peppery broth', 'Mill lager'], [
  ['lunch off your own lid', 'Take your lid off its hook. The dent tells you whose it is. Rice under it, the Nine over it, back on the hook after.'],
]);
// Quiet form: felt, no music, reading tables in the far bay
export const DISHES_HAZELS = pick(['noodles in still broth', 'herb-cut soup', 'rice with cuttings', 'starch jellies in salt and vinegar', 'crystal dumplings', 'black vinegar broth', 'jelly in ginger syrup', 'sweet rice cake, steamed', 'knotnight pickles'], [
  ['the quiet supper', 'Lids lifted softly. The reading tables are in the far bay. You may turn a page; turn it softer.'],
]);
// Tea form: an urn, cake under a glass lid, the dance music through the wall on Thursdays
export const DISHES_UPS = pick(['milk tea and a sugar bun', 'sweet rice cake, steamed', 'jelly in ginger syrup', 'congee with fried starch', 'rice porridge, sweet', 'herb-cut soup', 'tea eggs from the Dairy', 'jook with the Nine', 'plain broth and a rice ball'], [
  ['cake under a glass lid', 'The urn is on and the cake is under its glass lid. One slice each, and a second for anyone over a hundred and ten.'],
  ['tea from the urn', 'An urn older than most of us. Thursday the dance comes through the wall. Lid on your cup.'],
]);
// What this block is proud of: one line on each lobby board. The design's twenty (section 4), then more in its voice.
export const BLOCK_PRIDE = [
  'Its court has voted the light to the pears 7 times running, and in those 26 years the pears have given 8,412 pears, every one by lottery but the first two each year.',
  'Its Mill hall has 1,188 lids on its racks, every one numbered, and has lost 4 this year, all found.',
  'Its stair has been walked top to bottom by device light alone on 74 Dark Stair days running.',
  'Its Hour\'s under-tens beat the Hour overhead 6 to 2 at the Barrel last season and hung the score upside down so they could read it.',
  'Its oldest chair is 712 years old and has been re-sprung 9 times, each time in Ring Seven.',
  'Its choir sang 41 weddings on the front wall\'s Third last year and was asked back for 40.',
  'Its wheel drill took 14 minutes last month, the best on the deck: every valve shut by hand, lamps off.',
  'Its knotlarder holds 55 days of food for every flat, and 3 spare days for whoever turns up.',
  'It has given away 212 Hollow turns this year to blocks with more children than it has.',
  'Its form has had 31 babies sleep in it since it was last relined.',
  'Its oldest resident is 118 and sits 6th from the anti end of the Elders\' Bench, which she says is wrong by one.',
  'Its laundry has run 9,040 loads at the night price this year and dyed 1 shirt blue, on purpose.',
  '3 of its children were taken to the Window last week by grandparents who used to work the back crews.',
  'Its gin cellar has cut 2,206 people off at the fifth glass this year and brought every one of them jook.',
  'Its flute ensemble has 12 players and 1 flute 1.2 metres long that all of them learned on.',
  'It has carried 640 yearly notes up to the Note Room by hand, and lost none.',
  'Its turn board has swapped 1,077 turns this year without one argument that went past the stair.',
  'It brought 26 cakes to the refuge desk on the date, which is 4 more than its great-grandparents did.',
  'Its Hour\'s banner has hung upside down on the court rail for 90 years, so the Hour overhead can read it.',
  'Its herb shelves, laid end to end, would run 1,330 metres, one metre a household, and every one is lit.',
  'Its lid rack has a lip on the anti side of every shelf, and no lid has reached the floor in 41 years.',
  'Its regulars have run the Mill hatch on a rota for 380 years without once running out of rice.',
  'It has lent its 9 party lids 212 times this year, and 212 times they came back by Thursday.',
  'Its terraces have turned out for the light vote once in 30 years, and lost.',
  'Its children have re-chalked the spinball lines 300 times this year, mostly straight.',
  'It has 1,331 households and 1,331 lids at the hall, and 4 households who say the numbers are wrong.',
  'Its baths are the warmest room in the block, heated free by the loop, and 14 of its elders were born in them.',
  'Its larder roll shows 1,206 households of 1,331 so far this year, and the rest have until Knotnight.',
  'It has sent 11 grandparents up to the High decks this year, and all 11 came down for the cake.',
  'Its Mill hall\'s oldest lid is numbered 1 and dented by a child during the Eleven Days.',
  'Its tomato case on the arcade has held a tomato every day for 61 years.',
  'Its stair rail is in its Hour\'s two colours and has been repainted 9 times, always in the same two.',
  'It holds the deck\'s record for the axis mile, 4 minutes 31 seconds, and keeps the spinward one too, out of politeness.',
  'Its letting-out rail has let out 2,940 pairs of trousers this year, each a hand\'s width.',
  'It has 3 forms going round its landings at once and a waiting list for a 4th.',
  'Its regulars have served 3,280,000 free meals at the Mill table since the hall was relined.',
  'Its elders gave 41 lamp-dawns to whoever stayed late for them this year, and 9 went to children.',
  'Its tea urn is 112 years old and has never once been allowed to boil dry.',
  'It has sent its wheel drill warden to the deck final 3 years running. She says it is not a competition.',
  'Its pear basket stands a hand\'s width anti of the wall, and has caught every pear for 26 years.',
  'Its chalk tin by the lobby has been refilled 400 times and the board has never been blank.',
  'It has not had an uncovered dish at a block supper in living memory, and its oldest memory is 118.',
  'Its court\'s bench under the pears has been sat on, by the plate\'s count, by 9 people over a hundred at once.',
  'It has swapped its dusk turn to a Bone Decks block 17 times so their children could see the far bank go dark.',
  'Its Up Hall day had 42 going up, and the whole block lined the core to wave them into the cab.',
  'It has kept the same 6 crews on its Crew Row doors for 11 years: out together, back together.',
  'Its book room has lent the long book 88 times and the short book 3 times, and has no idea why.',
  'Its gin slate has said 0.18 the glass for 40 years, because the assembly set it and nobody here argues with the assembly.',
  'Its light studio pooled 40 households\' light into one bright room, and 3 of its potters have work on the Story Shelves.',
  'Its dim wood has 212 birches, 40 hazels and 9 yews, and nobody has spoken past the second birch since it was planted.',
  'It has signed 1,412 names to the Morning and 388 to Leave the Bench, and still eats at one table.',
  'Its youngest is 3 days old and has already been given the first pear, which her mother ate.',
  'Its stair has a bench on every landing, and the 9th landing\'s is 600 years old and the best seat in the block.',
  'Its lids are stamped by its own lidsmith, and every number is still legible but one, which everyone knows.',
];

// Short notices for a block's boards and pillars: [title, line, line]. {block} is the next block spinward, {avenue}
// this block's avenue. About 38 characters a line. From the design's notices (sections 3 and 10), made short.
export const NOTICES = [
  ['The court\'s light', 'Vote Thursday, in the court.', 'Last six times: the court.'],
  ['Chalked under it', 'The terraces have windows.', 'The court has pears. We know.'],
  ['Laundry', 'Night price from one. Machine 4', 'walks. Stand clear at the spin.'],
  ['Choir', 'Tuesdays and Fridays. Twenty-two', 'sopranos and one tenor, sometimes.'],
  ['Found on the trolley', 'One lid, numbered 211, dented.', 'The Mill hall says not theirs.'],
  ['A hundred today', 'Cake at four in the court.', 'She goes up on Monday.'],
  ['Room to let', '11 m², terrace side, 1.1 a day', 'or eight hours of help a week.'],
  ['The cellar', 'Gin 0.18 the glass. At your fifth', 'we stop and bring you jook.'],
  ['The Morning', 'One lamp-dawn in eight for the', 'Low decks\' children. Sign here.'],
  ['Leave the Bench', 'The lake stays the elders\'.', 'Sign here, if you like.'],
  ['Bone day', 'Full Weight, Ring Four, Thursday.', 'Bring the card. They will sleep.'],
  ['Outgrown', 'Shoes on the shelf. Take a pair,', 'leave a pair, leave a note.'],
  ['The form', 'Lent from flat 2-40. Back in a', 'year, please, with a card.'],
  ['Letting out', '0.9 a pair, while you wait.', 'Every seam has a hand in it.'],
  ['Quiet, please', '13:00 to 14:30. The nursery is', 'asleep and so are its keepers.'],
  ['Landing Room', 'New to Sorrel? Come in. Up is in,', 'down is out. Broth on Tuesdays.'],
  ['Swap wanted', 'A place of 78 m² here, for', 'anything near Ring Two.'],
  ['Refuge cake', 'Ring Eight desk, on the date.', 'Bring one. The kettle is on.'],
  ['To the chalker', 'There are no prices on the turn', 'board. That is the point. Love, us.'],
  ['Six to a pot', 'Crew pot Friday. Bring your five,', 'or we will find you five.'],
  ['Out this week', 'Sled 4. Back Thursday.', 'Their doors are watered.'],
  ['Dose cards', 'In the frame by the door, please,', 'not on the table at supper.'],
  ['Wheel drill', 'First Monday, 19:00. Lamps off,', 'wheels on. Beat seventeen minutes.'],
  ['Welcome home, Sled 9', 'Seven weeks out. The baths', 'are yours till noon.'],
  ['Last Table', 'Ring Seven freight. Menders\' first', 'claim, 05:00 to 07:00.'],
  ['Relining', 'This season\'s blue, 5 for the', 'cloth and two hours at 3.'],
  ['Test wall', 'These lamps have run four days.', 'Three more. Yes, even you, Moth.'],
  ['Seniority', 'Seniority is for chairs.', 'Signed, this bench.'],
  ['The wood', 'Voted again: wood 2,116, bright', 'court 391. We like it like this.'],
  ['Turns to give', 'A dusk on the 18th, a bright half', 'on the 31st. Bone Decks first.'],
  ['Past the second birch', 'Nobody speaks. Children may', 'whisper. Elders may sigh.'],
  ['Light studio', 'Forty of us, one bright room.', '1.4 a session. Bring clay.'],
  ['Stair rota', 'This week: the Haralds. Next:', 'everybody who said next week.'],
  ['Lake', 'Elders 06:00 to 09:00. The Last', 'Stair from 05:45. Robes and broth.'],
  ['Hours to give', '41 lamp-dawns, 12 bright halves.', 'Grandchildren first. Sign here.'],
  ['Tea dance', 'Thursdays, 16:00. Partners may', 'be lifted. The band may not.'],
  ['Elders\' choir', 'Wednesdays. Average age 108.', 'We do not hurry or stop.'],
  ['Gone down this week', 'Alder Mott, 117, a lampwright.', 'The Note Room has her address.'],
  ['Lent', 'The long ladder, to {block}.', 'Back by Knotnight, please.'],
  ['Lids', 'Lids back face down on your', 'number. The lip is on the anti side.'],
  ['The Nine', 'Bitter on purpose.', 'Shake, don\'t spoon.'],
  ['Guests', 'Guests eat free at the Mill', 'table. So does everyone.'],
  ['Lid on the step', 'Flat 3-16 has a lid out. A covered', 'dish, please, and take the lid.'],
  ['Felt rehang', 'The {avenue} baffles come down', 'for washing. A loud week.'],
  ['Knotnight', 'Lamps down at eight. Bring your', 'crock to the larder and be counted.'],
  ['The pears', 'First two: our oldest and our', 'newest. The rest by lottery.'],
  ['Wanted', 'Someone who can tell a Swift', 'channel from a Stag one by ear.'],
  ['Spinball', 'Under-tens Wednesday at four.', 'We need a goalkeeper who throws anti.'],
];
// What people say about living at their weight. The Low decks have the Bone Decks, the Doorsteps over the station rings
// and most of the schools; the Middle decks most of Sorrel; the High decks are the allotment, the old at half a g.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here. Children\'s bones grow best near full weight, or so every parent in Sorrel believes.',
    'Eighty decks below the lake, and our children get it for six hours every eight weeks.',
    'Two minutes to a platform. Half the deck works in Chervil and comes home three to a cab.',
    'Bone days at the rim every few months. Then home to point nine six and the measuring wall.',
    'Chalk on every floor. A ball rolls true along the axis, and the children know it before they can spell it.',
    'We have the schools, so we have the noise, and the forms going round the landings.',
    'Shoes outgrown on every landing shelf. Take a pair, leave a pair.',
    'Down here a lid that falls off the rack lands five centimetres anti. The lip is eight. We are fine.',
    'The inns are down here, by the rings. Guests chalk their drums on the stairs.',
    'Heavy enough that a pram wants pushing. Light enough that nobody minds.',
    'Two dividends a child till fourteen, and every one of them eats at the Mill table anyway.',
    'The refuge families settled down here, two hundred years ago. We still bring the cake.',
    'The grandparents come down on Sundays with their spare hours in their pockets.',
    'Spin sinks, anti floats, axis flies true. Every child on the Low decks can tell you before breakfast.',
  ],
  middle: [
    'Most of Sorrel lives up here, between the schools and the old, doing the washing.',
    'Point eight of a g. You carry the shopping up and you do not think about it.',
    'The Benches are up here: chairs waiting with tickets on their arms, cloth drying over your head.',
    'Our turn comes every eight weeks. In between we have the court, and the vote about its light.',
    'A room rented from the old couple next door, at a tenth of a kay a square metre a day.',
    'Ring Seven if it is broken. Everybody up here knows somebody on the Benches.',
    'We will be old. That is the whole of our opinion, and we say it while doing something else.',
    'The Moth Organ is up here, and on recital nights the lamps go down at nine.',
    'Halfway up, halfway down. Close enough to the rim for the children, close enough to the top for the parents.',
    'The dim woods are thicker up here. A whole block can vote for a cloudy evening and keep it.',
    'Every block keeps its turn board, and up here the swaps column is the long one.',
    'The Round runs past us on deck 201 once a year. Every stride spinward a tenth heavier.',
    'Lids on up here as much as anywhere. The heat goes four times as fast in this air, whatever the deck.',
  ],
  high: [
    'Half a g up here. I can lift the kettle again, and him, if he behaves.',
    'The allotment: a flat at about a hundred, given at the Up Hall, and the lake every morning.',
    'Under some doors, a garden\'s glow. A bright home up here is what someone decided to go without.',
    'Benches every thirty metres and rails both sides. Nobody up here is in a hurry.',
    'The Last Stair is up here, and the six lobbies that open onto the island at lamp-dawn.',
    'We let our spare rooms for hours, not kays: shopping on Tuesdays, reading on Thursdays.',
    'Couples go up together. The widowed go up alone and find the floor full of the widowed.',
    'The back crews go up early, on their years. They are the youngest on the deck and the loudest.',
    'One in twenty asks for another year below. We call them the awkward ones, kindly.',
    'Gone up means retired. Gone down means the other thing. Nobody up here mixes them twice.',
    'The Hour Desk is up here, where we sign our spare hours to whoever stayed late for us.',
    'At half a g the tea dance floor lets you lift your partner. The band may not be lifted.',
    'The light here is low and plain, warm then white, and the floor lit brighter than the walls.',
    'Thirty million of us up here, and none of us special. Only early to the Bench.',
  ],
};

// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'Chalked on a landing: UP IS IN. DOWN IS OUT. KEEP GOING.',
  'Pinned to the rail: who walked the whole core by device light on Dark Stair day, and how long it took.',
  'A chalk tally by the door, in fives, under the words STAIRS NOT CABS.',
  'Felt on the treads from here up. A card: "Thank you for walking softly."',
  'Chalked on the riser: DOSE QUEUE. Rubbed out. Chalked again. Rubbed out.',
  'A card on the landing bench: "The oldest seat on this stair. Sit if you are older than it. Nobody is."',
  'The stair diagram: "In a Dark the cabs crawl. Walk. Up costs, down is free. Don\'t run."',
  'Pinned by the door: a lid, upside down, with a name on a card. Someone on this landing is ill.',
  'Chalked low on the wall, in a child\'s hand: SPIN SINKS.',
  'The rail is in the Hour\'s two colours, worn pale where every hand takes the turn.',
  'A note on the landing: "To whoever carried my shopping up on Tuesday: I have signed you a lamp-dawn. M."',
  'A board of glide times, chalked, and under it: LAST GLIDE 01:00. FIRST 05:00. FREIGHT BETWEEN.',
];

// Cards found on a table or a board in a block's court.
export const COURT_CARDS = [
  'Lost: a hall lid, number 112, dented on the rim. Found: the same lid, on the choir stand.',
  'Item for the court: the light vote, Thursday. The terraces are reminded that they have windows.',
  'Swap wanted: one dawn turn on the 4th, for any dusk. We want to see the far bank go dark.',
  'The pears: first two to our oldest and our newest. The rest by lottery. Basket a hand\'s width anti.',
  'A card on the bench under the pears: "Brushes back on the hooks. Do not shake the trees."',
  'The Morning: names in this block 1,412. Leave the Bench, 388. Chalked under it: "I signed both."',
  'Choir in the court Friday, after supper. We sing loud because the sleds are quiet.',
  'Found in the court: a reading lamp, a glove (left, soft), and a page torn from something good. At the hall.',
  'To the family on the spinward terrace: we can hear your flute. It is getting better. Keep going.',
  'Item for the court: noise from the anti terrace after eleven. It was the elders. They know.',
  'Spinball after school. Balls back in the rack by name. Kit, that means you.',
  'A hundred today on the third terrace. Cake at four, on the floor of the court, under a lid.',
  'Hours given: 2 lamp-dawns, from flat 6-12, to anyone who stays late at the court clean on Sunday.',
  'The court is lit 07:00 to 19:00 like an overcast day, and the terraces a quarter of that. As voted.',
  'Knotnight: the court lamps go down at eight. Bring your crock and be counted at the larder.',
  'Lid on the step at 4-22. A covered dish, please, and take the lid away with you.',
  'Item for the court: whether the bandstand may play past ten on Fridays. It may. It will anyway.',
  'Wanted: a ladder for the pears, by blossom week. Ours has been lent to {block} and not come back.',
  'Our Hour\'s banner on the court rail hangs upside down, for the Hour overhead. Please do not right it.',
  'From the court clerk: the vote was 1,318 to 1,104. The court has the light again. Spoilt, 9.',
  'Swap offered: our bright half on the 31st, for a lamp turn. We work days. Of course we do.',
  'The herb boxes are lit by the court\'s own share. Please do not move them into your flat. We count them.',
];
