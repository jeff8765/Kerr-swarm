// Ochre: the word lists the city generator draws on (shapes as in src/content/city.js), from content/drums/ochre.md §4.
// Ochre names things the way a works labels a sack and a crew labels a header: earths and grinding, lime and plaster,
// heat and panels, and the words for colour. None of Chervil's kitchen and cloth words, none of Tansy's paper words, no
// herb names.
//
// Block names. The design gives forty first halves and twenty second halves, joined straight on, and says to skip a join
// where the first half ends in the letter the second begins with (no Slabbank, Plumbbank, Gritthwaite, Earthhaugh) and any
// join that is already a quarter's name. The generator (src/city/city.js) cannot skip a join: it adds a random BLOCK_LAST to
// a BLOCK_FIRST it steps to by address. So the joins are made here, the skipped ones left out, shuffled once with a fixed
// seed, and given as whole first names with one empty last: a prime number of them, so the address stepping never repeats
// a name next door. Settleford (the home block) and Plumbsett (Serif Row) are named blocks, so they are left out too.

const HALF_FIRST = ['Muller', 'Slab', 'Sieve', 'Pestle', 'Mortar', 'Cone', 'Sack', 'Settle', 'Slurry', 'Fines', 'Grit', 'Flint', 'Marl', 'Clay', 'Talc',
  'Mica', 'Gypsum', 'Lime', 'Slake', 'Putty', 'Render', 'Oxide', 'Rust', 'Roast', 'Tint', 'Hue', 'Tone', 'Glaze', 'Swatch', 'Chip', 'Dose',
  'Sled', 'Panel', 'Header', 'Trunk', 'Spoke', 'Axle', 'Bruise', 'Plumb'];
const HALF_LAST = ['stead', 'holm', 'heath', 'low', 'mere', 'bank', 'ridge', 'brook', 'shaw', 'ford', 'lea', 'hope', 'thwaite', 'hithe', 'ley', 'fall',
  'cliffe', 'haugh', 'moss', 'sett'];
// joins that are already quarters (regions.js), spaced or not, and the named blocks
const TAKEN = ['Rustmere', 'Limestead', 'Limelea', 'Puttybank', 'Glazebrook', 'Slurrybrook', 'Dosebank', 'Settleford', 'Plumbsett'];
const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
function joins() {
  const out = [];
  for (const f of HALF_FIRST) for (const l of HALF_LAST) {
    const n = f + l;
    if (f.charAt(f.length - 1).toLowerCase() === l.charAt(0) || TAKEN.indexOf(n) >= 0) continue;
    out.push(n);
  }
  let s = 20261208;
  for (let k = out.length - 1; k > 0; k--) { s = (s * 1103515245 + 12345) % 2147483648; const q = s % (k + 1); const t = out[k]; out[k] = out[q]; out[q] = t; }
  let m = out.length; while (m > 2 && !isPrime(m)) m--;
  return out.slice(0, m);
}
export const BLOCK_FIRST = joins();
export const BLOCK_LAST = [''];
// Whole names: the design's thirty less the five that are also quarter names (Bare Wall, Quarter To, Seen It, Second
// Kitchen, Fourteen), and more in the same hand. 61, a prime.
export const BLOCK_WHOLE = [
  'Ten Minutes', 'Never Wrong', 'Both Shifts', 'First Wash', 'Last Pour', 'Fine Cut', 'Wet Floor', 'Dry Floor', 'Twelve Hues', 'Pale Tier', 'Deep Tier',
  'White Coat', 'Day Shift', 'Out and Back', 'Dose Book', 'Guest Hook', 'Short Fosterling', 'Old Orange', 'The Lid', 'Shelf Light', 'Grain of Rust',
  'Hand Paste', 'Pan Nine', 'Mull Twice', 'Earth Ramp',
  'Lid First', 'Tank Seven', 'Night Rate', 'Sacks Back', 'Clear by Four', 'Pale Tint', 'Burnt Earth', 'Signed Twice', 'Long Ladder', 'Chip Book',
  'Master Chip', 'Tide Line', 'Cuffs Rolled', 'Seal Weeps', 'Nine Forty', 'Fourth Letters', 'Warm Loft', 'Slow Pour', 'Patient Earth', 'Back Seat',
  'Day Seat', 'Kept Jar', 'Small Shoes', 'Two Blankets', 'Bed by Ten', 'Letters Home', 'Wet Strip', 'Thursday Queue', 'Cut Name', 'White Broth',
  'Putty Pit', 'Wide Brush', 'Rarely Quick', 'Pump Casing', 'Shift Book', 'Tea Hatch',
];
// Avenues run spinward, where the floor climbs ahead; streets run along the axis, where a poured line runs true.
export const AVENUE_LAST = ['Slope', 'Brae', 'Heave', 'Haul', 'Pull', 'Ascent', 'Ride', 'Mount', 'Scarp', 'Lean'];
export const STREET_LAST = ['Level', 'Flat', 'True', 'Straight', 'Rule', 'Race', 'Leat', 'Course', 'Lode', 'Strake'];
// The design's thirty first words and more from the same works, yards and walls. Crew is left out: Crew Street is canon
// and belongs to the crews' baths. 113, a prime.
export const STREET_FIRST = [
  'Muller', 'Slab', 'Sieve', 'Pestle', 'Cone', 'Sack', 'Settle', 'Slurry', 'Grit', 'Flint', 'Marl', 'Clay', 'Talc', 'Mica', 'Lime', 'Putty', 'Oxide',
  'Rust', 'Tint', 'Glaze', 'Swatch', 'Chip', 'Dose', 'Sled', 'Panel', 'Header', 'Spoke', 'Bruise', 'Shelf',
  'Mortar', 'Fines', 'Gypsum', 'Slake', 'Render', 'Roast', 'Hue', 'Tone', 'Trunk', 'Axle', 'Plumb', 'Umber', 'Cinnabar', 'Verdigris', 'Smalt', 'Woad',
  'Weld', 'Gesso', 'Size', 'Whiting', 'Kaolin', 'Bole', 'Lampblack', 'Ember', 'Kiln', 'Oven', 'Paddle', 'Tray', 'Trough', 'Tap', 'Sluice', 'Hopper',
  'Runner', 'Edge', 'Valve', 'Gasket', 'Seal', 'Flange', 'Loop', 'Pump', 'Riser', 'Coil', 'Vane', 'Port', 'Berth', 'Dock', 'Badge', 'Cuff', 'Spanner',
  'Rivet', 'Bolt', 'Trowel', 'Float', 'Hawk', 'Arris', 'Cornice', 'Plinth', 'Lintel', 'Chisel', 'Serif', 'Sett', 'Pencil', 'Card', 'Wash', 'Scumble',
  'Stipple', 'Easel', 'Brush', 'Palette', 'Varnish', 'Linseed', 'Gum', 'Binder', 'Peg', 'Satchel', 'Slate', 'Cot', 'Jar', 'Hatch', 'Urn', 'Lid',
  'Sinter', 'Ash',
];
// Family names for door plates, slates and keepers: the design's forty, and more from everywhere. Kept out: the families
// of the three nights (Restrepo, Oyelaran, Kovach, Saarinen) and Madder's canon names (Okafor, Brannagh, Liu).
export const FAMILY = [
  'Venn', 'Okonjo', 'Ferreira', 'Ishikawa', 'Lindahl', 'Nkemelu', 'Ostrowski', 'Quintero', 'Rautio', 'Sandoval', 'Takeda', 'Umeh', 'Wojcik', 'Yamada',
  'Zubiri', 'Adeyemi', 'Cardenas', 'Dlamini', 'Ekdahl', 'Gathoni', 'Hakimi', 'Inoue', 'Jovanovic', 'Karlsson', 'Lemaire', 'Mazur', 'Nakashima', 'Ochoa',
  'Pereira', 'Qureshi', 'Rasku', 'Tembo', 'Uchenna', 'Valdivia', 'Wekesa', 'Xiong', 'Bekele', 'Coutinho', 'Delahaye', 'Engstrom',
  'Abara', 'Achebe', 'Aguirre', 'Ahonen', 'Alanis', 'Amoah', 'Andersen', 'Arce', 'Asamoah', 'Aune', 'Bachmann', 'Baptiste', 'Barzani', 'Bello',
  'Bergstrom', 'Bianchi', 'Boateng', 'Borg', 'Brandt', 'Bui', 'Calderon', 'Carvalho', 'Castro', 'Cervantes', 'Chikwanha', 'Cisse', 'Costa', 'Dabrowski',
  'Dalca', 'Darko', 'Desai', 'Diallo', 'Dimitrov', 'Durand', 'Edvardsen', 'Ejiofor', 'Erikson', 'Esteves', 'Fagerlund', 'Fernando', 'Fiala', 'Fonseca',
  'Fraser', 'Gallagher', 'Garza', 'Ghosh', 'Giordano', 'Goldberg', 'Gomes', 'Grenier', 'Gudmundsson', 'Haddad', 'Halonen', 'Hansen', 'Herrera', 'Hlongwane',
  'Holm', 'Horvath', 'Ibekwe', 'Iglesias', 'Ito', 'Jansen', 'Jaramillo', 'Jensen', 'Juarez', 'Kahale', 'Kariuki', 'Keller', 'Kiplagat', 'Koenig',
  'Korhonen', 'Kumar', 'Lacroix', 'Lagos', 'Laine', 'Larsen', 'Lehtonen', 'Lima', 'Lund', 'Machado', 'Maddox', 'Magnusson', 'Maina', 'Marquez',
  'Mattila', 'Medina', 'Meyer', 'Moreau', 'Mutua', 'Nadeau', 'Navarro', 'Ngata', 'Nilsen', 'Nwachukwu', 'Obi', 'Ogunleye', 'Okeke', 'Olabode', 'Oliveira',
  'Ortiz', 'Otieno', 'Pajunen', 'Pedersen', 'Pellegrini', 'Pham', 'Pinto', 'Quaye', 'Ramirez', 'Rantala', 'Rocha', 'Rojas', 'Sahlberg', 'Salonen',
  'Sanchez', 'Santos', 'Sabatini', 'Schmidt', 'Sithole', 'Soto', 'Suarez', 'Svensson', 'Tamm', 'Tavares', 'Teixeira', 'Thapa', 'Toure', 'Tran', 'Uusitalo',
  'Vasquez', 'Vega', 'Vieira', 'Wagner', 'Waweru', 'Yeboah', 'Zamora', 'Zulu',
];
// Given names: the design's forty, and more. Kept out: the people of the three nights (Hester, Ama, Tilde, Anand, Wim, Ilka).
export const GIVEN = [
  'Bram', 'Dov', 'Esme', 'Fiifi', 'Gwen', 'Halvor', 'Imre', 'Jessa', 'Kofi', 'Linnea', 'Marisol', 'Nnamdi', 'Orla', 'Piet', 'Rosalind', 'Sunniva',
  'Tuva', 'Vesna', 'Wanjiru', 'Yara', 'Zeno', 'Abebe', 'Brigid', 'Cato', 'Dilys', 'Emeka', 'Fen', 'Gaspard', 'Hana', 'Isak', 'Jovan', 'Kalinda',
  'Lorcan', 'Mehmet', 'Nia', 'Osei', 'Priya', 'Ruben', 'Signe', 'Taavi',
  'Adaora', 'Agnete', 'Aiko', 'Alba', 'Alvaro', 'Amara', 'Anselm', 'Arne', 'Astrid', 'Aurora', 'Baptiste', 'Beatrix', 'Bjorn', 'Bodhi', 'Caius',
  'Calixte', 'Celeste', 'Chidera', 'Clio', 'Dagmar', 'Damaris', 'Darius', 'Delphine', 'Edda', 'Eliska', 'Elodie', 'Emil', 'Enzo', 'Eszter', 'Ezra',
  'Farida', 'Felix', 'Filippa', 'Gideon', 'Greer', 'Gudrun', 'Hamid', 'Henrike', 'Hiro', 'Idris', 'Ines', 'Ingrid', 'Ivo', 'Jakob', 'Joaquin',
  'Juno', 'Kai', 'Karin', 'Kasimir', 'Keiko', 'Kenji', 'Kirra', 'Lars', 'Leda', 'Leontine', 'Lio', 'Lucia', 'Ludo', 'Mabli', 'Malak', 'Mateo',
  'Mathilde', 'Meret', 'Milo', 'Mirja', 'Nadir', 'Naoko', 'Nikolai', 'Noa', 'Odile', 'Ola', 'Oskar', 'Paloma', 'Pavel', 'Quilla', 'Rafaela',
  'Rasmus', 'Rhea', 'Rune', 'Sabine', 'Salome', 'Santiago', 'Selma', 'Seren', 'Silas', 'Solveig', 'Stellan', 'Tamsin', 'Teo', 'Thea', 'Tobias',
  'Ugo', 'Una', 'Valentin', 'Veronika', 'Vidar', 'Willa', 'Xander', 'Yusuf', 'Zainab', 'Zora', 'Ayo', 'Chiamaka', 'Folasade', 'Kwabena', 'Mbali',
  'Nkiru', 'Thabo', 'Annick', 'Liesl',
];

// Trades for the small shops (§3, §5). id and kind are fixed (lot modules register 'shop.<id>'); names go on the fascia.
// jars, matcher and cutter are Ochre's own new lots (KEYS.md); the rest are the plain trades every drum has.
export const TRADES = [
  { id: 'noodles', kind: 'food', names: ['The Standing Bench', 'Apron On', 'Cold and Quick', 'Between Pours', 'The Works Bowl', 'Fourteen Hundred', 'Slurp and Go', 'Second Shift'], sub: 'cold noodles works style · eaten standing up' },
  { id: 'tea', kind: 'food', names: ['The Urn', 'Never Cold', 'Cup on the Hook', 'Rinse Your Cup', 'The Long Pour', 'After the Shift', 'Brew and Sign', 'Second Pot'], sub: 'tea 0.05 · lids lent · rinse your cup' },
  { id: 'laundry', kind: 'service', names: ['The Night Price', 'Aprons by Morning', 'Nothing Dyed', 'Wash at One', 'Folded and Signed', 'Cuffs Soaked', 'Grey Again', 'The Warm Rail'], sub: 'aprons back by the shift · the night price from one' },
  { id: 'mender', kind: 'craft', names: ['Mended in Oat', 'Elbow and Knee', 'Lining Turned', 'The Patch Drawer', 'Good as Before', 'Seam by Seam', 'Third Owner', 'Kept Going'], sub: 'mending that shows · the colour goes in the lining' },
  { id: 'baker', kind: 'food', names: ['Half Five Loaves', 'The Plain Loaf', 'Before the Shift', 'Heel and Crust', 'Under a Cloth', 'Day-Old', 'Griddle and Oven', 'Two Loaves'], sub: 'loaves from half past five · day-old at half' },
  { id: 'second', kind: 'craft', names: ['Signed Over', 'Previously', 'Handed Down', 'Still Going', 'Somebody\'s Once', 'Its Card Attached', 'Third Hands', 'Kept and Passed'], sub: 'second-hand · signed over at the counter' },
  { id: 'jars', kind: 'craft', names: ['Jar Back, Deposit Back', 'Chart Order', 'Deep at the Foot', 'Thirty Grams', 'The Reclaimed', 'Twelve and White', 'Pale at the Top', 'Lent by the Jar'], sub: 'pigment by the jar · 0.30 and 0.10 on the jar' },
  { id: 'matcher', kind: 'craft', names: ['Ten Minutes', 'Back to the Counter', 'Describe It', 'Never Once', 'The Chair Faces Away', 'Nine Forty', 'The Chip Book', 'Under the Diffuser'], sub: 'a match 0.52 · ten minutes · do not point' },
  { id: 'greens', kind: 'food', names: ['What the Rack Sent', 'By the Leaf', 'Weighed Out', 'The Green Counter', 'Rack and Lamp', 'Two Leaves Each', 'Morning Greens', 'The Lit Case'], sub: 'rack greens · weighed to the gram' },
  { id: 'larder', kind: 'food', names: ['Seven Crocks', 'The Cool Shelf', 'Crock and Brine', 'Oldest Crock', 'Sour First', 'Long Keeping', 'Pickle and Lid', 'Kept Since'], sub: 'pickles · vat cheese · ask which crock is oldest' },
  { id: 'tailor', kind: 'craft', names: ['Linings Bright', 'Taken In', 'Let Out', 'Turned Collars', 'The Wedding Coat', 'Second Fit', 'Thigh Pockets', 'Cut Down'], sub: 'linings in any colour · pockets for a pencil' },
  { id: 'toys', kind: 'craft', names: ['Eight Thousand Out', 'Lent and Signed', 'The Toy Library', 'Bench Sleds', 'Back Mended', 'Chip Games', 'Mind the Wheels', 'One in Madder'], sub: 'toy library · signed out, signed back' },
  { id: 'books', kind: 'craft', names: ['Read Twice', 'Lent a Month', 'Corners Turned', 'The Book Room', 'Spine and Thread', 'Signed Out', 'Pencil in the Margin', 'Quiet Shelf'], sub: 'books lent · sign the card' },
  { id: 'dyer', kind: 'craft', names: ['Re-dyed for the Derby', 'A Tenth a Coat', 'Festival Colours', 'Dip and Dry', 'Any of Twelve', 'The Vat Room', 'Wore It Once', 'Twice Dyed'], sub: 'coats re-dyed · about 0.1 a coat' },
  { id: 'lamps', kind: 'craft', names: ['Mural Lamps', 'Shade and Bulb', 'The Lamp Row', 'Warm or White', 'Lit Strip', 'Glow and Hood', 'Lamp Mended', 'Two Hundred Kelvin'], sub: 'lamps and shades · mended while you wait' },
  { id: 'crocks', kind: 'craft', names: ['Glaze and Lid', 'Odd Lids', 'Reglazed', 'Crocks Back', 'The Kiln Shelf', 'Clay Is Dear', 'Twelve Glazes', 'Lid and Crock'], sub: 'crocks lent · glazed in the chart\'s colours' },
  { id: 'herbs', kind: 'food', names: ['Grey Leaf', 'White Pot', 'The Plain Sprig', 'By the Gram', 'Pot and Cutting', 'Sage and Stone', 'The Window Pot', 'Green and Grey'], sub: 'grey-leaved herbs in white pots · 0.03' },
  { id: 'chairs', kind: 'craft', names: ['Four Legs Again', 'Sat In', 'Rungs and Rails', 'The Glue Pot', 'Older Than You', 'Bare Wood', 'Kept Chair', 'Remade'], sub: 'chairs remade in bare wood · sign it out' },
  { id: 'felt', kind: 'craft', names: ['Quiet Corners', 'By the Metre', 'Three Layers', 'Soft Landing', 'Undyed', 'Hush', 'The Felt Rack', 'No Ring'], sub: 'undyed felt for reading rooms and night sleepers' },
  { id: 'cutter', kind: 'craft', names: ['A Name Cut', 'Spell It Twice', 'Slate and Chisel', 'Shallower in Time', 'First R Wrong', 'Door Plates', 'The Offcut Tray', 'Three Hundred Years'], sub: 'door plates in slate · a plate of twelve letters 3.1' },
];

// What a block's centre offers today: [name, line]. The mill room's keeper says "Today it is <name>. <line>"; in a crew
// hall the cook does. No animals: Mill starch, Vat protein, Garden greens; everything under a lid. The first twenty-four are
// the design's (§4).
export const HALL_DISHES = [
  ['toasted barley broth', 'The counter\'s broth, thicker. The "barley" is Mill starch pearls browned once on the plate. Nobody here has eaten barley.'],
  ['sled tins', 'What the crews eat out there: rice, protein dumplings and pickles in a lidded tin that does not spill at no weight.'],
  ['red-roast mycelium', 'Roasted dark, the colour of burnt earth. The keeper says so every time.'],
  ['jook with brown fat', 'Rice porridge, a spoon of browned vat butter, a pinch of salt.'],
  ['yellow rice', 'Coloured with a garden yellow that is food, not stock. The card says which.'],
  ['griddle bread', 'Mill flatbread, griddled once for the whole room. Searing is dear; once is enough.'],
  ['twelve-hue plate', 'Twelve small things, one for each colour of the chart. The blue one is the hard one.'],
  ['pan stew', 'Held on the loop all day in a pot the size of a settling pan, which is the joke.'],
  ['greens and soft tofu', 'Vat tofu, rack greens, oil from somebody\'s crock.'],
  ['after-shift cake', 'Plain sponge for anyone who signed for something this week. Most weeks that is everybody.'],
  ['cold noodles, works style', 'Eaten fast standing up, with the apron still on.'],
  ['mushroom broth', 'From the Keel\'s cool rooms, held overnight at sixty-five.'],
  ['starch mash with green oil', 'Soft, plain, and what the clinic means when it says eat something.'],
  ['pickled greens and rice', 'Seven pickles from seven crocks. Ask which crock is oldest.'],
  ['Old Orange soup', 'Orange, hot, named for the star the crews bet on. Tastes of carrots, which are garden and dear.'],
  ['vat cheese on griddle bread', 'Grilled once. A slice each.'],
  ['dumplings in clear broth', 'Folded by whoever sat down first.'],
  ['sweet rice with dark syrup', 'The syrup is sugar taken nearly to burnt, which is a colour as well as a taste.'],
  ['algae flatbread', 'Green and better than it looks.'],
  ['Madder soup', 'Beet-red and a little sour, the way Madder makes it. Half the block eats lunch there anyway.'],
  ['fried rice, once', 'One pan, one minute, the whole room.'],
  ['a bowl of the Nine', 'Bitter, free, good for you. Have some Nine.'],
  ['leaving pudding', 'For a fosterling going home: steamed sponge with a jam the colour of their jar.'],
  ['supper as the keeper likes', 'No card. The keeper decides. Nobody argues, out loud.'],
  ['burnt-earth stew', 'Vat protein browned hard and stewed long. The keeper will tell you the colour has a name. It is brown ochre.'],
  ['white broth', 'Mill broth with nothing in it you can see. It is white. That is the point.'],
  ['rice balls in a twist', 'Like the ring counter\'s, made by the regulars before the hatch opens. Some are round.'],
  ['green-earth greens', 'Rack greens wilted in the pan with salt, the colour of a Fosterage door.'],
  ['lidded custard', 'Steamed in its own cup with the lid on. Lift the lid at the table, not before.'],
  ['tofu in dark sauce', 'The sauce is the dark syrup again, cut with salt and vinegar. It goes on everything this week.'],
  ['starch noodles in hot broth', 'For the evening, with the lids stacked high at the hatch. Lid before you lift.'],
  ['mycelium on rice, once seared', 'One sear for the whole room. The keeper does it at half twelve and nobody is late.'],
  ['bean-style stew', 'Vat protein and starch beans, held four hours on the loop. It tastes of more beans than are in it.'],
  ['porridge and dark syrup', 'At half five, for the shifts and the early. The syrup is in a jug on a chain, because people borrow it.'],
  ['two-colour rice', 'Yellow one side, plain the other, with a line down the middle that the children fight about.'],
  ['pumpkin-style mash', 'Garden squash, mashed with starch so it goes round. Orange, like a lot of things here.'],
  ['vat-egg pancake', 'Thin, rolled, a slice each. The eggs are a vat\'s. There are no others.'],
  ['soup of the week\'s ends', 'Whatever the hatch had left, under one lid. It is better than it sounds.'],
  ['sesame greens', 'Rack greens and toasted seeds from the garden decks. The seeds are dear and counted out.'],
  ['dumplings, pan-fried once', 'The same dumplings as yesterday, fried on one side. The regulars prefer them today.'],
  ['spiced lentil-style broth', 'Mill pulses and a pinch of the garden\'s heat. Ochre likes a little warmth after a cold shift.'],
  ['sweet potato rounds', 'Garden roots, sliced and baked on the loop. A round each, and one for the guest.'],
  ['flatbread and seven pickles', 'Bread from the griddle, a pickle from each crock. Name the oldest crock and you get a second.'],
  ['crumb cake with tea', 'For the afternoon, at the urn end. Plain, sweet, gone by four.'],
];
// The Grounds' mill rooms, works form: a wash bay of six basins inside the door, the tally board, fast meals.
export const WORKS_TABLE = [
  ['cold noodles, works style', 'Eaten fast standing up, with the apron still on. Hands to the elbow first.'],
  ['pan stew', 'Held on the loop all day in a pot the size of a settling pan, which is the joke. The pour-keepers say it is not funny any more.'],
  ['toasted barley broth', 'The counter\'s broth, thicker, for the six o\'clock shift. Nobody here has eaten barley, and nobody here minds.'],
  ['red-roast mycelium', 'Roasted dark, the colour of burnt earth. The roasting hands say it is the wrong red.'],
  ['griddle bread', 'Mill flatbread, griddled once for the whole room. Take two; you carried yellow all morning.'],
  ['fried rice, once', 'One pan, one minute, the whole room at the change of shift. Late, and there is broth.'],
  ['burnt-earth stew', 'Browned hard and stewed long, the colour of what the ovens make at the night rate.'],
  ['yellow rice', 'Coloured with a garden yellow that is food, not stock. The card says which, because somebody always asks.'],
  ['starch mash with green oil', 'For the washers off the wet floor, who come in cold to the elbow.'],
  ['dumplings in clear broth', 'Folded by the afternoon shift for the night rate hands, thirty to a tray.'],
];
// The Heat Yards' mill rooms and crew halls: soup first, then talk.
export const CREW_TABLE = [
  ['sled tins', 'What the crews eat out there: rice, protein dumplings and pickles in a lidded tin that does not spill at no weight. The yard eats them here, at weight, to keep them company.'],
  ['soup for forty', 'In from the night? Soup first. Then tell me. There is always a guest, so there is always a forty-first bowl.'],
  ['Old Orange soup', 'Orange, hot, named for the star the crews bet on. Thursday it goes behind the Lid, and the soup is on all week.'],
  ['jook with brown fat', 'For the night hands at twenty past six. Rice porridge, browned vat butter, salt, and nobody asks about the sky.'],
  ['after-shift cake', 'Plain sponge for anyone who signed for something this week. In the Heat Yards that is everybody, twice.'],
  ['mushroom broth', 'From the Keel\'s cool rooms, held overnight at sixty-five, for whoever comes off at five to six.'],
  ['pickled greens and rice', 'Seven pickles from seven crocks. The oldest crock is a pump casing, cleaned. Ask.'],
  ['greens and soft tofu', 'For the pump shop at noon, eaten quietly. The night hands are asleep upstairs.'],
  ['dumplings in clear broth', 'Folded by the retired hands at the corner table, who have been at it since ten.'],
  ['supper as the cook likes', 'No card. The cook decides. Forty years cooking for the crews and never been out; she knows what they want.'],
];
// The Fosterage's mill rooms, foster form: low tables for the under-elevens, a peg for each fosterling.
export const FOSTER_TABLE = [
  ['leaving pudding', 'For a fosterling going home: steamed sponge with a jam the colour of their jar. Somebody is always going home.'],
  ['kitchen school supper', 'Cooked by the ten-to-thirteens under two teachers. Lid, then walk, then lift. Eat what you are given and say it is good.'],
  ['white broth', 'A fosterling\'s own home dish, from the book of second kitchens. It is white. That is the point.'],
  ['yellow rice', 'Coloured with a garden yellow that is food, not stock. The under-elevens check the card.'],
  ['dumplings in clear broth', 'Folded by whoever sat down first, which today was eleven children and an aunt.'],
  ['two-colour rice', 'Yellow one side, plain the other. The line down the middle is not at the table.'],
  ['lidded custard', 'Steamed in its own cup. The small ones lift the lid together, on three.'],
  ['sweet rice with dark syrup', 'For a birthday. Ask whose. Then sing badly, which is the custom here.'],
  ['starch mash with green oil', 'Soft and plain, for the new fosterlings, who mostly do not eat on the first night.'],
  ['greens and soft tofu', 'Green earth on the plate, says the aunt on duty. Eat the green earth.'],
];
// The Painted Courts' mill rooms, mural form: the long wall painted strip by strip, as the court is.
export const MURAL_TABLE = [
  ['twelve-hue plate', 'Twelve small things, one for each colour of the chart. The blue one is the hard one. The painters argue about the violet.'],
  ['Madder soup', 'Beet-red and a little sour, the way Madder makes it. The Painted Courts like it for the colour.'],
  ['two-colour rice', 'Yellow one side, plain the other, plated by somebody who paints for a living. It is very neat.'],
  ['vat cheese on griddle bread', 'Grilled once. A slice each, before the bandstand starts.'],
  ['sesame greens', 'Rack greens and toasted seeds, scattered like a stipple. The keeper says that on purpose.'],
  ['sweet rice with dark syrup', 'The syrup is sugar taken nearly to burnt, which is a colour as well as a taste. Burnt ochre, the dyers say.'],
  ['fried rice, once', 'One pan, one minute, the whole room, and then the evening out.'],
  ['dumplings, pan-fried once', 'Yesterday\'s dumplings, fried on one side, eaten under the strip from the year of the long queue.'],
  ['crumb cake with tea', 'At the urn end, for the scaffold hands painting the strip. Do not lean on the wet bit.'],
  ['supper as the keeper likes', 'No card. The keeper paints the menu on the board instead, and nobody can read it.'],
];
// The Limewash's mill rooms, plain form: white walls, slate tables, cut letters on the board.
export const PLAIN_TABLE = [
  ['white broth', 'Mill broth with nothing in it you can see. It is white. That is the point.'],
  ['toasted barley broth', 'The counter\'s broth, thicker, in white bowls on slate. Nobody here has eaten barley.'],
  ['starch noodles in hot broth', 'Plain, hot, salted. The board says so in cut letters and nothing else.'],
  ['greens and soft tofu', 'Vat tofu, rack greens, oil from a crock older than the keeper.'],
  ['jook with brown fat', 'Rice porridge and a spoon of browned vat butter, for the first Tuesday hands at noon, white to the elbow.'],
  ['lidded custard', 'Steamed in a white cup. The lid is white too.'],
  ['flatbread and seven pickles', 'Seven crocks on the slate. The oldest is labelled in cut letters.'],
  ['mushroom broth', 'From the Keel\'s cool rooms, held overnight at sixty-five, served in silence by preference.'],
  ['porridge and dark syrup', 'The one dark thing on the table. The Limewash allows it, inside the door.'],
  ['supper as the keeper likes', 'No card. The keeper decides, and writes it on the slate in a very good hand.'],
];
