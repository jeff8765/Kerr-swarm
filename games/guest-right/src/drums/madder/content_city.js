// Madder: the word lists the city generator draws on (shapes as in src/content/city.js), from content/drums/madder.md §4.
// Madder names things the way a dyer labels a vat: plants that give colour, the mordants and baths, the colours
// themselves, and the water everything is rinsed in. None of Chervil's kitchen and cloth words, no drum's name, none of
// the dye words Chervil already uses (Woad, Indigo, Russet, Garnet, Umber, Chalk), nothing that comes from an animal.
//
// Rules for the name lists (src/city/city.js):
//   - BLOCK_FIRST (103) and BLOCK_WHOLE (61) are stepped through by address, so their lengths must not be 1 to 7, 10, 13
//     or 20; both are prime.
//   - Every FIRST is joined straight on to every LAST. The design says to skip a join where the first half ends in the
//     letter the second begins with (no Alummere, Dipdene). The generator cannot skip one join, so the lists keep the
//     rule themselves: the LASTs begin only with l, m, h, d, b, s, f and w (tarn, pool, ridge, rigg and gill are left
//     out), and no FIRST ends in one of those letters. So the design's Alum, Weld, Logwood, Swatch, Blush, Copperas, Tub
//     and Mull are street words here and not block halves.
//   - A few joins still spell one of the design's quarters (Vatmere, Steepholme, Liquorlea, Rosebank, Rinsehythe, Tintlea,
//     Hueshaw, Quernholme): the generator cannot skip a single join, so they stay, and are rare.
//   - Given and family names leave out the six people of the design's story, the canon names of the wash house rota
//     (Okafor, Brannagh, Liu) and the home cook's family (KEYS.md). None overlaps Chervil's lists.

export const BLOCK_FIRST = [
  'Alkanet', 'Fustic', 'Sumac', 'Safflower', 'Rhizome', 'Lye', 'Vat', 'Dip', 'Steep', 'Rinse', 'Scour', 'Hank', 'Wring', 'Tint', 'Rose', 'Crimson',
  'Scarlet', 'Brick', 'Rust', 'Cinnabar', 'Ruby', 'Rouge', 'Cerise', 'Tannin', 'Liquor', 'Hoist', 'Drip', 'Root', 'Quern', 'Sift', 'Hue', 'Dyer',
  'Saffron', 'Henna', 'Annatto', 'Turmeric', 'Walnut', 'Cudbear', 'Kamala', 'Myrobalan', 'Pomegranate', 'Onionskin', 'Sappan', 'Catechu', 'Quercitron', 'Persimmon',
  'Barberry', 'Pokeberry', 'Bilberry', 'Dock', 'Agrimony', 'Mahonia', 'Chamomile', 'Dahlia', 'Chrome', 'Lime', 'Soda', 'Mordant', 'Lake', 'Vermilion',
  'Claret', 'Cherry', 'Flame', 'Wine', 'Poppy', 'Magenta', 'Fuchsia', 'Carnation', 'Damask', 'Alizarin', 'Purpurin', 'Mauve', 'Sienna', 'Sinopia',
  'Realgar', 'Orpiment', 'Smalt', 'Viridian', 'Celadon', 'Spring', 'Soak', 'Dunk', 'Lather', 'Spin', 'Soap', 'Salt', 'Tank', 'Sample',
  'Shade', 'Strike', 'Fade', 'Powder', 'Paste', 'Grain', 'Tag', 'Fast', 'Pink', 'Berry', 'Rubia', 'Lichen', 'Lilac', 'Jade', 'Douse',
];
export const BLOCK_LAST = ['lea', 'mere', 'holme', 'dene', 'bury', 'stead', 'bank', 'hythe', 'fleet', 'leat', 'beck', 'ford', 'shaw', 'wash', 'ley'];
// The design's thirty, and thirty-one more in the same manner. The home block, Twice Dipped, is named in the profile.
export const BLOCK_WHOLE = [
  'Fast Colour', 'Wet Lengths', 'Seventh Rinse', 'First Dip', 'Washfast', 'Hand Wrung', 'Night Rate', 'Spinward of the Hoist', 'Pink Shirts', 'Whites at Risk',
  'Second Shade', 'Odd Lot', 'Mordanted', 'Overdyed', 'Steeped Overnight', 'The Difference', 'Rinsed Clear', 'Three Reds', 'Weld Once', 'Hung to Dry',
  'Wrung Out', 'Dip and Air', 'Last Rinse', 'Ran in the Wash', 'Shade Off', 'Rosewater', 'Half a Kay', 'Good Liquor', 'Six Rails', 'Long Drip',
  'Colourfast', 'Second Dip', 'Cold Rinse', 'Third Rinse', 'Dyed in the Grain', 'Cut Lengths', 'Pegged Out', 'Folded Square', 'Spun Dry', 'The Wrong Red',
  'Brick by Mistake', 'Near Enough Rose', 'Stained Elbows', 'Red to the Wrist', 'Root and Alum', 'Sixty-Five', 'Under Seventy', 'Faded Seams', 'Night Wash', 'Lost Peg',
  'Ten Lengths', 'Twenty Metres', 'Drip Tray', 'Sand Tray', 'Pink Again', 'Wash at One', 'Snapped Square', 'Paper Twist', 'Pinch of Root', 'Hand Dipped',
  'Green Lamp',
];
// Avenues run spinward, where the washing lines run and the floor climbs ahead; streets run along the axis, where every
// machine's axle lies and a dropped peg lands where it should.
export const AVENUE_LAST = ['Hang', 'Length', 'Sweep', 'Course', 'Draw', 'Lap', 'Round', 'Lead', 'Pull', 'Drape'];
export const STREET_LAST = ['Race', 'Leat', 'Sluice', 'Runnel', 'Flume', 'Rinse', 'Channel', 'Spout', 'Drain', 'Lade'];
// First words of both: the design's thirty and more. No Rinse (no Rinse Rinse). Grinders' Arcade is canon and Rootyard's
// alone, so it is not here.
export const STREET_FIRST = [
  'Alum', 'Weld', 'Root', 'Lye', 'Vat', 'Dip', 'Steep', 'Hank', 'Wring', 'Swatch', 'Tint', 'Rose', 'Crimson', 'Scarlet', 'Brick', 'Rust',
  'Blush', 'Cinnabar', 'Tannin', 'Sumac', 'Alkanet', 'Fustic', 'Safflower', 'Quern', 'Hoist', 'Peg', 'Prop', 'Airing', 'Rate', 'Sample',
  'Logwood', 'Copperas', 'Mull', 'Tub', 'Drip', 'Sift', 'Hue', 'Dyer', 'Liquor', 'Scour', 'Cerise', 'Ruby', 'Rouge', 'Saffron', 'Henna', 'Annatto',
  'Turmeric', 'Walnut', 'Cudbear', 'Kamala', 'Myrobalan', 'Pomegranate', 'Onionskin', 'Sappan', 'Catechu', 'Persimmon', 'Barberry', 'Bilberry', 'Dock', 'Agrimony',
  'Chamomile', 'Dahlia', 'Chrome', 'Lime', 'Soda', 'Potash', 'Mordant', 'Lake', 'Vermilion', 'Claret', 'Cherry', 'Flame', 'Poppy', 'Magenta', 'Fuchsia', 'Carnation',
  'Damask', 'Alizarin', 'Purpurin', 'Mauve', 'Sienna', 'Realgar', 'Orpiment', 'Smalt', 'Viridian', 'Celadon', 'Soak', 'Lather', 'Spin', 'Soap', 'Salt', 'Tank',
  'Shade', 'Strike', 'Fade', 'Powder', 'Paste', 'Grain', 'Tag', 'Fast', 'Pink', 'Lichen', 'Lilac', 'Jade', 'Wash', 'Sheet', 'Sock', 'Hamper',
  'Iron', 'Press', 'Fold', 'Rail', 'Hook', 'Rack', 'Mat', 'Sack', 'Chute', 'Pram', 'Cot', 'Quoit', 'Tack', 'Pole', 'Line', 'Bale',
];
// Family names for door plates, letter flaps and hall keepers: the design's forty (less the home cook's family) and more.
export const FAMILY = [
  'Etxeberria', 'Gashi', 'Hakobyan', 'Kasprzak', 'Quintero', 'Wojcik', 'Ekstrom', 'Gutierrez', 'Juhasz', 'Okeke', 'Sabatini', 'Vidal', 'Afolayan', 'Coker', 'Daramola', 'Gallardo',
  'Hernes', 'Jallow', 'Lazar', 'Nkemelu', 'Pellegrino', 'Arriola', 'Cisse', 'Duda', 'Fofanah', 'Grimaldi', 'Ibekwe', 'Jensby', 'Kaczmarek', 'Maalouf', 'Pakkala', 'Valdivia',
  'Yalcin', 'Oduro', 'Rossetti', 'Wilmot', 'Birnbaum', 'Cavallo', 'Dimas',
  'Achterberg', 'Adamczyk', 'Aho', 'Akerlund', 'Alcaraz', 'Altuntas', 'Amadi', 'Andrade', 'Apostol', 'Atwood', 'Babic',
  'Bakker', 'Barzani', 'Basaran', 'Beaumont', 'Belanger', 'Benali', 'Berisha', 'Blomqvist', 'Bocanegra', 'Bogdan', 'Bonsu', 'Botha', 'Brodsky',
  'Bulut', 'Calloway', 'Camara', 'Carvalho', 'Castaneda', 'Chanda', 'Chua', 'Cifuentes', 'Corvino', 'Cristea', 'Czajka', 'Danso', 'Dembele',
  'Doherty', 'Dominguez', 'Dvorak', 'Ebner', 'Echeverria', 'Emecheta', 'Engstrom', 'Erdogan', 'Fairweather', 'Fashola', 'Fenwick', 'Ferraz',
  'Fink', 'Flores', 'Frankel', 'Gaspar', 'Gerber', 'Ghani', 'Gorski', 'Grech', 'Guerin', 'Gyamfi', 'Halloran', 'Hanssen', 'Harutyunyan',
  'Haugen', 'Holm', 'Ikeda', 'Iwu', 'Jablonski', 'Kalu', 'Kasongo', 'Kemal', 'Kilic',
  'Kowalczyk', 'Krol', 'Lacroix', 'Lange', 'Larbi', 'Lemos', 'Lindgren', 'Lombardi', 'Lucero', 'Lunde', 'Macias', 'Malinowski', 'Manzano', 'Marchetti', 'Mikkelsen',
  'Mirza', 'Montero', 'Morales', 'Mwangi', 'Nagy', 'Nakamura', 'Nasser', 'Ndiaye', 'Nieminen', 'Nowak', 'Ochoa', 'Okonkwo', 
  'Onyango', 'Orlov', 'Osei', 'Papadakis', 'Paz', 'Peralta', 'Petrovic', 'Prieto', 'Quaresma', 'Quist', 'Radu', 
  'Rautio', 'Renner', 'Ribeiro', 'Rios', 'Rusu', 'Sadik', 'Salazar', 'Santangelo', 'Schmid', 'Sepulveda', 'Skov', 'Sokol', 'Soria', 
  'Suleiman', 'Svoboda', 'Tamayo', 'Toth', 'Turan', 'Uzoma', 'Velez', 'Villalobos', 'Vukovic', 'Winther', 
  'Yusuf', 
];
// Given names: the design's forty (less the home cook) and more.
export const GIVEN = [
  'Cleo', 'Eluned', 'Yannick', 'Amos', 'Dmitri', 'Esperanza', 'Florian', 'Grainne', 'Hamish', 'Ilona', 'Kerensa', 'Noemi', 'Sefton', 'Wynne', 'Clement', 'Desmond',
  'Ebele', 'Ferdinand', 'Honora', 'Ignatius', 'Juno', 'Lucasta', 'Osric', 'Philippa', 'Thaddeus', 'Ursula', 'Valentin', 'Aurek', 'Benedetta', 'Faustina', 'Hyacinth', 'Jacinta',
  'Wilfred', 'Ottokar', 'Bronwen', 'Damaris', 'Evander', 'Imelda', 'Pascale',
  'Agnieszka', 'Alaric', 'Albertine', 'Ambrose', 'Apolline', 'Ariadne', 'Arwel', 'Augustin', 'Aurelie', 'Azubuike', 'Barnaby', 'Bartholomew', 'Beatrix', 'Berenike',
  'Blessing', 'Bogdana', 'Caradoc', 'Casimir', 'Catalina', 'Cedric', 'Celestine', 'Chiamaka', 'Cillian', 'Clemence', 'Constance', 'Cosmo', 'Cressida', 'Cyprian', 'Dagny', 'Demetrio',
  'Dorothea', 'Dulcie', 'Edwina', 'Eleonora', 'Elspeth', 'Ennis', 'Eudora', 'Eulalia', 'Fenella', 'Fergal', 'Fiorella', 'Genevieve',
  'Godfrey', 'Gwenllian', 'Hartmut', 'Hedwig', 'Hesper', 'Hilario', 'Idris', 'Inigo', 'Isolde', 'Ivor', 'Jago', 'Jolanta', 'Josephine', 'Kasimir', 
  'Lavinia', 'Leocadia', 'Leopold', 'Lorcan', 'Ludovic', 'Mabyn', 'Malachy', 'Marguerite', 'Maximilian', 'Melisende', 'Mercy', 'Mirabel', 'Morwenna', 'Nkechi', 'Nnenna', 'Octavia',
  'Odalys', 'Olwen', 'Oswin', 'Perpetua', 'Peregrine', 'Petronella', 'Quentin', 'Radomir', 'Reinhold', 'Rhiannon', 'Romilly', 'Rosamund', 'Rufus', 'Sabela', 'Seraphina',
  'Severin', 'Sidonie', 'Tancredi', 'Temperance', 'Theodora', 'Ulrike', 'Urban', 'Vivienne', 'Winifred', 'Xanthe', 'Yevgenia', 'Ysolde', 'Zenobia',
  'Zygmunt', 'Kwabena', 'Obinna', 'Yaa', 'Ngozi', 'Rutendo', 'Farida', 'Mei', 'Dariusz', 'Bartosz', 'Halina',
  'Jorge', 'Teodoro', 'Remedios', 'Consuelo', 'Amparo', 'Socorro', 'Ximena',
];

// Trades for the small shops (§3, §5). id and kind are fixed (lot modules register 'shop.<id>'); names go on the fascia.
// rootstall, matcher and beetbroth are Madder's own (KEYS.md); there are no wing-sleeves, kites, chairs, lamps or felt
// shops here.
export const TRADES = [
  { id: 'dyer', kind: 'craft', names: ['Dipped Again', 'One More Shade', 'Over the Old', 'Second Colour', 'Seams Darker', 'The Home Vat', 'A Tenth of a Kay', 'Colour for the Year'], sub: 're-dyed for a tenth of a kay · birthday colours' },
  { id: 'rootstall', kind: 'craft', names: ['Root and Alum', 'By the Twist', 'Third-Year Root', 'Paper Twists', 'The Powder Shelf', 'Ask for Weld', 'Dry and Dark', 'A Pinch for Luck'], sub: 'root powder 0.05 a twist · alum 0.02 · weld, ask' },
  { id: 'matcher', kind: 'craft', names: ['Twenty Minutes', 'Hold Still', 'Thread to Match', 'The Bright Booth', 'Sleeve and Hank', 'Near as Makes No Odds', 'Bring the Thing', 'Matched While You Wait'], sub: 'a thread matched · 1.0 · reds in twenty minutes' },
  { id: 'beetbroth', kind: 'food', names: ['The Sour Cup', 'Red Broth', 'Lid On', 'Hotter Than It Looks', "The One O'Clock Cup", 'Beet and Leaf', 'Second Cup', 'Broth from Five'], sub: 'cup of broth 0.25 · with dumplings 0.60' },
  { id: 'noodles', kind: 'food', names: ['The Noodle Bench', 'Pink Noodles', 'Cut at Six', 'Bench and Bowl', 'Clear Broth', 'Long Pull', 'Standing Room', 'Bowls Back'], sub: 'a noodle bench · eat standing · bowls back' },
  { id: 'tea', kind: 'food', names: ['The Urn', 'Strong at Four', 'Cup and Lid', 'Steeped', 'Leaf Grey', 'Pot on the Loop', 'Two Sugars', 'The Late Cup'], sub: 'tea 0.10 · strong for the lifters · lids back' },
  { id: 'mender', kind: 'craft', names: ['Red at the Seams', 'Patched in Rose', 'Elbows Done', 'Darned Pink', 'A Hundred Washes', 'Holds Together', 'Stitch and Turn', 'Good for Another'], sub: 'mends that show · the patch matched, nearly' },
  { id: 'tailor', kind: 'craft', names: ['Taken In', 'Let Down', 'Cut for the Grandchild', 'The Long Mirror', 'Collars Turned', 'Hems Up', 'Second Fitting', 'Pinned and Chalked'], sub: 'taking in · letting down · cut for the young' },
  { id: 'laundry', kind: 'service', names: ['Wash at One', 'Machine Nine', 'Night Rate', 'Folded by Six', 'Whites Separate', 'Thumb on the Button', 'The Green Light', 'Spun and Folded'], sub: 'night rate from one · whites done apart' },
  { id: 'second', kind: 'craft', names: ['Dyed Before', 'Third Colour', "Last Owner's Name", 'Handed Down', 'Was Red', 'Good as Kept', "Somebody's Coat", 'Previously Pink'], sub: 'second-hand · every coat its colours listed' },
  { id: 'baker', kind: 'food', names: ['Beet Buns', 'Naming Buns', 'The Early Shelf', 'Under a Cloth', 'Warm by Seven', 'Pink Crust', 'Half a Loaf', 'Day-Old at Five'], sub: 'loaves under a cloth · naming buns to order' },
  { id: 'greens', kind: 'food', names: ['The Rack Shelf', 'Radish and Leaf', 'Red Cabbage', 'Lamp Greens', 'Counted Leaves', 'Shiso by the Bunch', 'Beet Tops', "This Morning's Rack"], sub: 'lamp-grown · shiso from the court beds' },
  { id: 'larder', kind: 'food', names: ['The Crock by the Door', 'Pickled Red', 'The Sour Shelf', 'Brine and Lid', 'Kept Cool', 'Whose Crock', 'Vat Cheese', 'The Cold Room'], sub: 'pickles · vat cheese · crocks lent' },
  { id: 'toys', kind: 'craft', names: ['Three Thousand Toys', 'Borrow Two', 'Back by Friday', 'The Toy Library', 'Wheels Mended', 'Two Hundred Children', 'Please Borrow', 'All Back'], sub: 'toy library · borrow two · borrow three' },
  { id: 'books', kind: 'craft', names: ['The Book Room', 'Read Aloud', 'Slow Pages', 'Letters from Selkie', 'Lent a Month', 'The Blue Shelf', 'Corners Kept', 'One More Chapter'], sub: 'books lent · readings on Mondays and Thursdays' },
  { id: 'herbs', kind: 'food', names: ['The Window Pot', 'Shiso Leaf', 'Cutting and Pot', 'A Sprig for the Host', 'Bitter Herbs', 'Mint by the Bunch', 'Tied in Red Thread', 'Pot Herbs'], sub: 'sprigs tied in red thread · 0.03' },
  { id: 'crocks', kind: 'craft', names: ['Lid and Crock', 'Glazed Again', 'The Jar Shelf', 'Odd Lids', 'Pickling Crocks', 'Fired Red', 'Crock Lent', 'The Kiln Corner'], sub: 'crocks lent · lids matched' },
  { id: 'flutes', kind: 'craft', names: ['One Flute', 'Tuned Here', 'The Dip Song', 'Long Bore', 'Blue Reed', 'Four Holes Sharp', "Grandmother's Flute", 'Pipe and Key'], sub: 'heliox flutes · lessons for new grandparents' },
];

// What a block's centre offers today: [name, line]. In a board room the hatch keeper says "Today the Mill table has
// <name>. <line>"; in a trial hall the cook says "Tonight it's <name>"; in a fold room the folder at the urn says it. No
// animals: Mill starch and sugar, Vat protein, Garden produce, all under a lid. The first twenty-four are the design's.
export const HALL_DISHES = [
  ['ring broth', 'Red with beet and a little sour, and a rice ball in a red leaf. The same as at the ring. Nobody minds.'],
  ['beet dumplings', 'Folded by whoever came in first, in the sour broth. Pink to the elbow, the folder.'],
  ['red jook', 'Mill rice porridge with grated beet and a spoon of the Nine. It looks like a vat. It is not a vat.'],
  ['night stew', 'Held on the loop since yesterday and eaten at one in the morning at the wash house. Here it is at noon, for once.'],
  ['mycelium steak, red sauce', 'The sauce is wine and beet and a long time. The steak is a steak.'],
  ['pickled red cabbage and flatbread', 'Lamp-grown cabbage from the block\'s own rack, pickled in the crock by the door. Ask whose.'],
  ['pink noodles', 'Beet in the dough, a clear broth, greens on top. Children eat these. So does everyone else.'],
  ['stewed rhubarb and vat custard', 'Garden rhubarb, which is dear. A spoon each. The spoon is generous.'],
  ['shiso rice balls', 'Rolled in red shiso from the court bed, which has done very well this year.'],
  ['radish and vat cheese', 'Sliced thin, salted, the radishes as red as anything in the drum.'],
  ['rinse soup', 'Clear broth with three colours of vegetable, named after the thing it looks like and tastes nothing like.'],
  ['Count stew', 'Starch, protein, a spoon of fat, cooked the way the lean years taught. Served on Board Day so nobody forgets.'],
  ['plum dumplings', 'Garden plums in sweet dough. Two each. Counted.'],
  ['vat-egg omelette, red pepper', 'Yellow and red. The red is a pepper.'],
  ['naming buns', 'Sugar buns coloured with beet for a naming this week. Take one for the family. Take one for yourself.'],
  ['tomato and beet salad', 'A tomato is half a kay. There are six in this. Look at them before you eat them.'],
  ['fold-table noodles', 'Eaten standing at the folding tables between orders, with the lengths pushed to one end.'],
  ['dark greens and tofu, red oil', 'Vat tofu, rack greens, chilli oil from somebody\'s crock. Hot. Lids on.'],
  ['mushroom stew', 'From the Keel\'s cool rooms, held overnight at sixty-five, the same temperature as a madder vat.'],
  ['root-shed breakfast', 'Jook, a vat egg and a cup of strong tea, served from four for the lifters and from seven for everyone.'],
  ['beet crisps and a gin', 'After six only, at a trial hall, where somebody is cooking. Gin near cost.'],
  ['blue rice', 'A Blues dish: Mill rice tinted with the flower of a blue pea from the Garden. It tastes of rice. That is the point.'],
  ['weld cake', 'Sponge coloured yellow with something that is not weld, which is bitter. For anyone who voted weld, which is nearly nobody.'],
  ['supper as the cook likes', 'No slate. The cook decides. In a trial hall the cook is on trial, so it is usually good.'],
  ['sour broth with a vat egg', 'The ring broth with an egg dropped in at the hatch. Watch it go pink.'],
  ['red rice and greens', 'Mill rice cooked in beet water, rack greens on top. The rice comes out the colour of the rinse pool.'],
  ['noodles in clear broth', 'For once nothing in it is red. People ask what is wrong.'],
  ['pickled radish and rice', 'Radishes from the court bed, pickled pink in a week. Rice, a lid, a spoon.'],
  ['mushroom dumplings', 'Keel mushrooms folded in plain dough, steamed on the loop. Eight to a lid.'],
  ['beet and bean stew', 'Garden beans and beet, held on the loop all morning. It stains the spoon.'],
  ['vat protein, sour glaze', 'Seared once for the whole room at the evening price, glazed with the broth boiled down.'],
  ['steamed greens and tofu', 'Rack greens and vat tofu with a spoon of the Nine. Green, for a change.'],
  ['cold beet noodles', 'For the warm decks. Pink, sour, and the lid off for the length of one sentence.'],
  ['sweet potato from the Garden', 'One each, roasted on the loop all night. Orange inside, which is restful.'],
  ['flatbread and red pepper paste', 'The paste is from somebody\'s crock and nobody will say whose.'],
  ['rice balls in red leaf', 'The same as at the ring. Two each, and a third if you are a guest.'],
  ['plum-sauce noodles', 'Garden plums boiled down with vinegar and sugar, over wide noodles. Purple, which makes a change.'],
  ['soft tofu in beet broth', 'Vat tofu in the sour broth. It wobbles. It is allowed to.'],
  ['egg-fried rice, once', 'One pan, one minute, fried once for everybody. Searing is dear.'],
  ['cabbage rolls', 'Red cabbage leaves round seasoned rice, held on the loop. Lids on until the board is read.'],
  ['blue-pea custard', 'A Blues pudding: vat custard tinted with the blue pea flower. The children hold it up to the light.'],
  ['radish-top soup', 'The tops of the court radishes, which used to go in the bin. Peppery. Free.'],
  ['starch noodles, black vinegar', 'Cut wide, tossed hot, lidded before they reach the table. Nothing red in it but the chopsticks.'],
  ['jook and pickles', 'Plain Mill jook and seven pickles from seven crocks along the terrace. Name all seven and have an eighth.'],
];
const dish = (name) => HALL_DISHES.find((d) => d[0] === name);
const pick = (names) => names.map(dish).filter(Boolean);
// The Vatcourts eat at the clear end of the folding tables: loud food, red food, food you can eat standing.
export const FOLD_TABLE = pick(['fold-table noodles', 'red jook', 'ring broth', 'beet dumplings', 'mycelium steak, red sauce', 'pickled red cabbage and flatbread', 'pink noodles',
  'vat-egg omelette, red pepper', 'cold beet noodles', 'red rice and greens', 'beet and bean stew', 'dark greens and tofu, red oil', 'vat protein, sour glaze', 'Count stew', 'mushroom stew', 'weld cake']);
// The Rootyards' board rooms open again at half past midnight for the wash house crowd.
export const NIGHT_TABLE = pick(['night stew', 'root-shed breakfast', 'ring broth', 'sour broth with a vat egg', 'beet dumplings', 'red jook', 'radish and vat cheese', 'mushroom stew',
  'jook and pickles', 'steamed greens and tofu', 'flatbread and red pepper paste', 'egg-fried rice, once', 'radish-top soup', 'Count stew']);
// The Blues' quiet board rooms: blue rice, green things and nothing that shouts.
export const BLUE_TABLE = pick(['blue rice', 'blue-pea custard', 'noodles in clear broth', 'steamed greens and tofu', 'shiso rice balls', 'plum dumplings', 'mushroom stew', 'rinse soup',
  'radish-top soup', 'sweet potato from the Garden', 'starch noodles, black vinegar', 'stewed rhubarb and vat custard', 'plum-sauce noodles', 'weld cake']);

// What this block is proud of, one on each lobby board. The design's twenty, then more; reds and the Count are kept to
// under a third, as in what is overheard.
export const BLOCK_PRIDE = [
  'Its wash house has started its machines at one in the morning 11,000 nights running and never once tripped the lights.',
  'It dyed 212 lengths of cradle cloth this year and every one of them was a different red.',
  'Its school has 300 desks and lent 190 of them to the Waits.',
  'It took in its first 9 guests this year and fed every one of them twice.',
  'Its oldest resident is 114 and has cried at all three boards.',
  'Its quoits side has lost to the block across the avenue 31 times in a row and beat it once, which is the one we talk about.',
  'Its steep room has held 60,000 baths at sixty-five on the loop and paid for the heat of none of them.',
  '61 babies have been born to it since the board came down, against 24 in a year at par.',
  'It keeps 3 whites rooms and has had 0 pink shirts out of them.',
  'Its root shed lifted 410 t of third-year root this year and sent 300 t of it through the Quaysides.',
  'Its choir has 14 voices and sings in the laundry, where the tiles make it sound like 20.',
  'Its block court has never run over 15 minutes except the night of the trial hall, which ran 41.',
  '4 of its couples stood aside in the stop, and their 4 blue doors are on the same terrace.',
  'Its toy library lent 3,100 toys this year to 200 children and had all 3,100 back.',
  'Its pram house has 46 prams from 9 drums, each with a card naming the last child who rode in it.',
  'Its board room has served the Mill table three times a day for 900 years and run out of lids 0 times.',
  'Its trial hall cook has served 9,400 suppers and been voted to stay 3 times.',
  'Its rinse pool has been 412 colours this year, and the children have named 40 of them.',
  'Its rate board has changed from day rate to night rate 36,500 times and always at one.',
  'Its petition on when the night rate should start has been up 6 years and has 1,904 names on it, both sides counted.',
  'Its washing lines carried 9,000 sheets this year and lost 4 pegs, which it is still looking for.',
  'Its lift core stair has carried the same chalked joke since before anyone can remember, and nobody has wiped it.',
  'Its oldest wash house machine is 212 years old and on its fourth drum.',
  'Its block court once sat for 9 minutes, and the clerk framed the minutes.',
  'It has had the same tea urn since the block was built, and the same argument about who descales it.',
  'Its noodle bench has served a bowl to every one of its guests, standing.',
  'It grows shiso in its court bed and sends the ring counter a basket a week.',
  'Its lamp keeper has not let a court lamp fail in 30 years.',
  'It keeps the longest drying line on the avenue, 84 metres, and it runs true because it runs along the axis.',
  'Its block office has kept the minutes of every block court for 412 years, in one hand after another.',
  'Its birthday slate has had somebody over a hundred on it every week for 60 years.',
  'Its baths are on the loop and have been warm every morning for 300 years.',
  'Its children painted the nursery corridor, and the paint nearly matches.',
  'Its night crew has carried a crock of stew to the root shed at four every morning for 20 years.',
  'Its letter room reads every card from its wanderers aloud on Sunday, even the dull ones.',
  'Its quoits rings are older than anyone who throws them.',
  'Its rate board has never once been wrong about the time, which is more than the clock can say.',
  'It has lent a flute to every new grandparent who asked, and 19 have asked.',
  'It mends its own prams, and they go back up the row better than they came.',
  'Its court lamps were rewired by three generations of one family, each of whom complains about the last.',
  'Its whites room regulars have not spoken a word in it since the room was opened, by agreement.',
  'Its matching booth matched a thread for a buyer from Kittiwake in 11 minutes, which it mentions whenever Ochre comes up.',
  'Its rinse pool children named a colour "Tuesday", and it has stuck.',
  'A woman of 103 walked its stair top to bottom last year, and wants it known that she stopped for tea.',
  'Its herb pots came through on rinse water and are the better for it.',
  'Its folding pairs can square a 20 metre length in 9 seconds, and will show you.',
  'Its quiet hours start at eight and it has had one complaint in a year, about a trombone.',
  'Its book room has read the same long book about the Glide aloud for three years and is nearly at the end.',
  'Its cab doors have opened 2 million times since the last repair, and squeak in the same place.',
  'Its school class of eleven knows every name in the block office, and the block office knows all eleven.',
  'Its board room keeper has learned the name of every guest, and spells them all wrong on the slate.',
  'Its allotment on the Hollow common grew beans, and will not say how.',
  'Its stair rail has been polished by hands for 900 years and is now a different colour from the wall.',
  'It voted on whether to try a cook for a year, and has voted every month since on whether it should have voted.',
];

// Notices pinned in a lobby: [title, line, smaller line]. {block} and {avenue} are filled in. Many are the design's (§3, §10).
export const NOTICES = [
  ['Quoits', 'This year\'s wins: Pegs 31 · Swatches 29 · Rootyards 22 · Vatcourts 20 · Waits 14 · Blues 8.', 'The Blues say they were not trying.'],
  ['Choir', 'Tuesdays. All voices.', 'Some voices more than others.'],
  ['Lost', 'One glove, rose, left. Found: one glove, rose, left.', 'Are you the same person.'],
  ['Steep room', 'Closed Thursday for the baths to be scraped.', 'You know what you did.'],
  ['Petition', 'That the trial hall\'s tables be made to match. FOR 211 · AGAINST 409.', 'Reply: The not matching is the point.'],
  ['Allotments', 'Allotment 14 has beans.', 'Allotment 15 would like to know how.'],
  ['Thanks', 'To whoever mended the pram with the squeak.', 'It now has a different squeak.'],
  ['Wanted', 'Quern hands, for the root sheds in the Rootyards.', 'Slow hands preferred.'],
  ['Whites room', 'No dyeing in the whites room.', 'This includes "just a rinse".'],
  ['Board Day', 'Shops shut at five. Count stew at seven.', 'Bring a length.'],
  ['Cots', 'The nursery needs twenty more cots. The school has two hundred spare desks.', 'The joiner says she can do something. Desks to her on Saturday.'],
  ['Flute lessons', 'For new grandparents. Ask at the clinic.', 'Please, ask at the clinic.'],
  ['Settling Hall', 'Night crew: jook at two.', 'Day crew: you had breakfast at home.'],
  ['The tally', 'Whoever keeps writing Weld on the slate in yellow chalk: we can all see it is you.', 'It is still a vote.'],
  ['Sheets', 'To the person who dyed the block\'s sheets: they are very nice.', 'They were white. We wanted them white.'],
  ['Lift today', 'Hollow beds 41 to 48, third-year. Gloves on the post.', 'Barrows by the pavilion.'],
  ['Woad terraces', 'Walk, look, do not pick. The Blues.', 'Reply, in red: We were not going to pick it. It is woad.'],
  ['Kite lawn', 'No kites. There is no wind.', 'It is a lawn for lying on and saying "kite lawn".'],
  ['Wash house', 'Machine 44: out of order.', 'Machine 45: in order, but sulking.'],
  ['Quiz night', 'The Swatches against Ochre, colour round.', 'Ochre are favourites. Ochre are always favourites.'],
  ['The pram house', 'Thanks to Ochre and the rest of the row for the loan.', 'Prams home this year: 212.'],
  ['Quoits greens', 'Rings left out go to the pavilion.', 'Rings left in the lake are the lake\'s.'],
  ['Petition', 'That Board Day be a holiday every year. FOR 1,212 · AGAINST 4.', 'The four would like it known they will come anyway.'],
  ['Rinse pool', 'Today\'s colour: rose, and a bit of weld. Out by five.', 'Children: bathers, not dyers.'],
  ['Reading group', 'This month, a long book about the Glide.', 'Nobody has finished it. Come anyway.'],
  ['Cards', 'At the wash house, at the night rate.', 'Okafor is not allowed to deal. Okafor has never been allowed to deal.'],
  ['Settling Hall tours', 'Sundays at ten. See your washing go clear.', 'Children love it. Adults pretend not to.'],
  ['Lids', 'The Mill table in {block} has run out of lids.', 'Bring yours back. You know who you are.'],
  ['Gone wandering', 'Teale, Hamish, to Kittiwake.', 'Back, he says, when the night rate starts at midnight.'],
  ['Clinic hours', 'Walk in. Seriously, walk in.', 'You do not need to knock.'],
  ['Lent', 'The long drip tray, to {block} next door.', 'Back before Board Day, please.'],
  ['Wash slots', 'This week\'s are on the rate board.', 'If your slot is 01:00, be there at 01:00.'],
  ['Choir', 'Thursday, in the laundry. The tiles help.', 'Not as much as practice would.'],
  ['Birthday', 'Saturday: a hundred, flat 4-22. Cake at four.', 'She says no fuss. Bring fuss.'],
  ['Felt rehang', 'The {avenue} felt comes down for washing.', 'Expect a loud week, and a pink one.'],
  ['Room offered', 'One, by the hour, to anyone who will help fold.', 'Corners matter.'],
  ['Quiet please', 'Night crew asleep on this stair from ten till three.', 'Shoes off is kind. Shoes on is noticed.'],
  ['The derby', 'Madder 9, Ochre 8.', 'We will take this notice down when it stops being true, which is never.'],
  ['Toy library', 'Three thousand toys, two hundred children.', 'Borrow two. Borrow three. Please borrow something.'],
  ['Found on the green', 'One peg bag, rose, with forty pegs and a letter in it.', 'The pegs are at the office. The letter we have not read.'],
  ['Stair walk', 'Saturday, top to bottom. Tea halfway.', 'Prams take the cab.'],
  ['Swap', 'One Hollow hour, Sunday at five, for anything on a Thursday.', 'Ask at flat 6-30. Do not knock after eight.'],
  ['Wanted', 'Somebody who can reglaze a jar for the Settling Hall\'s jar wall.', 'It is week 9,114. It matters to somebody.'],
  ['Found', 'One sock, grey, on the drying room line.', 'It has been there six weeks. It is the block\'s now.'],
  ['Night rate', 'Petition: that it begin at midnight. 60 marks.', 'AGAINST: 41. We are asleep at midnight. That is the point of midnight.'],
  ['Quoits', 'Saturday on the court, {block} against the block across the avenue.', 'Last time 11 to 4. They say the drift favoured us. It is the same drift.'],
  ['Wanted', 'Aunts for the nursery. Patient, awake, not minding singing.', 'Grandparents especially welcome.'],
];

// What people say about living at this weight: the bands of decks.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here. A wet length hangs heavy and drips fast, and the dyers say the red takes better for it. The dyers say a lot of things.',
    'The Low decks have the big vats and the root sheds. The High decks say it smells of root down here. It does. It is a good smell.',
    'Two minutes to the station ring and the Quaysides. Half the deck packs crates for the glide and is home for supper.',
    'A drip from a rail lands a little anti. Down here it lands less anti than upstairs, and the old dyers can tell you by how much.',
    'The schools are down here, and the schools are half empty. You can hear one child running the length of a corridor.',
    'Root comes up the Keel lifts to the sheds on these decks. If you see a barrow, step spinward.',
    'You walk faster at this weight, about a metre and a third a second. The prams come down for the doctors and go up again for the light.',
    'A dropped peg falls fast enough down here that nobody tries to catch it. Upstairs they try, and miss.',
    'Three hundred to a wash house at one in the morning, and most of them live on the Low decks.',
    'The trains are under our feet and the vats are over our heads. The Low decks are the middle of everything that matters, the Low decks say.',
    'My knees say ninety-seven hundredths of a g. My knees lifted root for forty years. They have opinions.',
    'Rinse water goes down to the Keel from here. You can hear it in the walls at the end of a shift.',
    'Grey coats down here. Red dust on a red coat is a red coat you cannot clean.',
    'A quern turns easier at full weight. Ask any quern hand and they will say it does not, and keep turning.',
  ],
  middle: [
    'Most of Madder lives on the Middle decks, and most of Madder wears red because the shop had it.',
    'Lowest dose in the drum up here: everyone above and below us is shielding. We are grateful in a general way.',
    'The Dye House is on deck 150. On a still evening you can hear the hoists go up together through three blocks.',
    'Eight tenths of a g is a good weight for a folding table. A length lies flat and stays where you put it.',
    'Two and a half minutes to the Hollow floor. We go on our lottery hour and come back with root dust on our shoes.',
    'The Waits are mostly on the Middle decks. If the stair is quiet after eight, that is why. Whisper.',
    'A cab from the middle of the drum to anywhere in it is about six minutes. Less time than it takes to choose a red.',
    'You walk a little slower up here, about a metre and a sixth a second. With a pram, slower again.',
    'The steep rooms run warm on the loop all day. On the Middle decks you book a bath by the hour and wait a week.',
    'Washing dries well at this weight. Not too fast, not too slow. The Middle decks are like that about most things.',
    'Halfway between the vats and the woad. The Middle decks wear both and argue about neither.',
    'Most homes in the drum are on these decks. Most choirs too, and most of them sing in laundries.',
    'Quoits thrown spinward here break harder than you would think. The good throwers aim a hand\'s width off.',
    'The schools up here have reopened one room a year since the board came down. You can tell which: the new paint.',
  ],
  high: [
    'Half a g up here. One person can draw a wet length up a rail by hand. That is why the blue families stayed.',
    'Reds are for the Low decks, people up here say. Then they look round to see who heard.',
    'Fourteen seconds by cab to the Hollow floor. The woad terraces at the back wall are ours by old right. Walk them. Do not pick.',
    'A fall at half a g is a slow thing. You have time to choose where to land, and to apologise to the vat.',
    'The flats up here are the brightest in the drum. Some of them were given for standing aside, and say so on the door.',
    'A drip from an airing rail lands half a metre anti up here. Stand spinward. Yes, up here too.',
    'The Waits are under some of these floors. You hear their babies at three in the morning and you are glad for them, quietly.',
    'We walk about a metre a second up here. The floor arrives later. Nobody is in a hurry to go down.',
    'Tea poured from a height bends spinward. Indigo poured from a height does too, and stains.',
    'Half the deck is over ninety and the other half is dyeing something blue.',
    'Indigo comes out green and turns blue in the air. Up here we have the air for it, and the time.',
    'The clinic up here has bone days every month, and now an afternoon for the few who are trying, at fifty.',
    'Every door on this deck has a rail beside it, and every rail is polished by blue hands.',
    'Washing dries fastest up here, and whites stay white longest. It is the High decks\' one boast that is true.',
  ],
};

// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'Chalked on a landing: FOUR METRES A DECK. STAND SPINWARD OF ANYONE CARRYING A WET LENGTH.',
  'A wash bag on every second step, and a card on the rail: NOT BEFORE 00:30. THE STAIR IS A STAIR.',
  'A chalk tally by the door, in fives, under the words WHICH RED. Somebody has added a column for weld. It has one mark.',
  'Pinned to the rail: WALKING COSTS FOOD. THE BEET BROTH IS ON THE CORNER.',
  'Chalked low down, at a child\'s height: A DRIP LANDS ANTI.',
  'A slate hung on a nail: QUIET AFTER EIGHT. THERE ARE BABIES ON THIS STAIR.',
  'Somebody has drawn the rate board on the wall in green chalk, with both hands at one.',
  'A card from the clinic: one deck is four metres of climb. Three a day, it says, and carry your own washing.',
  'A peg clipped to the handrail, and another, and another, all the way up. Nobody knows whose.',
  'Chalked on a riser: ONE SOCK. GREY. IF FOUND, KEEP IT. I HAVE GIVEN UP.',
  'A notice in rose ink: STAIR WALK, SATURDAY. TOP TO BOTTOM. TEA HALFWAY.',
  'Pinned beside the cab door: PRAMS FIRST. THEN EVERYONE.',
  'Pink handprints on the wall at the first landing, at the height of a child who has been in the rinse pool.',
  'A long chalk arrow up the wall, labelled THE WAY TO THE WOAD, and under it, smaller, A LONG WAY.',
];

// Cards on the block court's table: what the block has been asked to settle this week.
export const COURT_CARDS = [
  'Item for the court: the steep room on Friday, booked by the choir for robes, again.',
  'Lost: a peg bag, rose. Found: the same peg bag, on the choir stand.',
  'Swap wanted: one wash slot, Tuesday at one, machine nine, for anything on a Thursday.',
  'Item: the night rate. Should the block put its name to the midnight petition? Both sides have brought biscuits.',
  'Heat: the anti end of the top terrace runs cold. A pump for the loop is on order.',
  'Room offered: one, by the hour, to anyone who will hold a baby while somebody sleeps.',
  'Item: the trial hall\'s year is up in forty nights. Keep the cook, or not. Mark the board.',
  'Complaint: a red length on the drying line over the whites room door. It drips.',
  'Item: the rinse pool. The children have asked to vote on its colour. The court says they may name it, not choose it.',
  'Leave asked: to keep a crock of pickling cabbage on the second terrace. The smell to be discussed.',
  'Thanks: to whoever oiled the cab door. It now opens before you ask.',
  'Item: quoits on the court after ten. Yes, says the court, quietly, and no shouting at the drift.',
  'Found: a brass door plate, "Stood aside · year 3". Returned to its door.',
  'Item: the desks the school lent to the Waits. Does the block want them back? The school says no. The Waits say thank you.',
  'Item: who scrubs the dyers\' rank this Friday. Answer, as always: whoever spilt the weld.',
  'Swap: one hour on the Hollow floor, Sunday at five, for one on Thursday at ten.',
  'Complaint: the choir in the laundry. Reply: the choir is in the laundry because of the complaint about the choir in the court.',
  'Item: a guest asked for a white towel. The office has found one. It is nearly white.',
  'Leave asked: a pram berth by the cab door. Granted, and a second one.',
  'Item: the block board\'s empty hooks. Take them down, or keep them? Held over another year.',
  'Heat: the steep room ran over seventy on Tuesday and the lengths came out brick. The keeper apologises to the lengths.',
  'Noise: the wash house at one in the morning. Reply: yes.',
  'Item: a cook. One block in eight has one now. Does this block want to try? Ask again in a year, says the card underneath.',
];

export const CITY = { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS };
