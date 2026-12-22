// Borage's word lists for the generated city (shapes as in src/content/city.js), from content/drums/borage.md section 4.
// Light, glass, fairs, receiving and the blue of the flower: none of Chervil's kitchen-and-cloth words, none of Rue's
// field words, no herb names (several herbs are drums).
//
// Block names. The design's rule for joins (skip a join where the first half ends in the letter the second begins with,
// and skip any join that is already a quarter name) cannot be kept by the generator, which picks the two halves apart.
// So the joins are made here: BLOCK_FIRST holds every allowed join of the design's 40 first halves and 20 second halves,
// in a fixed shuffled order, cut to a prime length (so the address steps through it and neighbours never repeat), and
// BLOCK_LAST is one empty string. BLOCK_WHOLE is 61 long (prime).

const FIRST_HALVES = ['Glim', 'Gleam', 'Prism', 'Halo', 'Glint', 'Lumen', 'Glow', 'Sheen', 'Lustre', 'Facet', 'Bead', 'Spangle', 'Sequin', 'Tinsel', 'Bauble',
  'Bunting', 'Pennant', 'Streamer', 'Garland', 'Banner', 'Token', 'Ticket', 'Hoopla', 'Whirl', 'Swing', 'Tilt', 'Booth', 'Opal', 'Beryl', 'Lapis', 'Azure',
  'Cobalt', 'Smalt', 'Signal', 'Relay', 'Carrier', 'Cipher', 'Packet', 'Strand', 'Gloss'];
const SECOND_HALVES = ['arch', 'ring', 'round', 'glass', 'green', 'end', 'mount', 'haven', 'pool', 'port', 'spire', 'holt', 'brook', 'moor', 'crest', 'ness', 'hurst',
  'combe', 'tor', 'wold'];
// every quarter name of section 3 that a join could make, and the home block's own name
const TAKEN = new Set(['Lanternfold', 'Spangle Ring', 'Hoopla Green', 'Bunting End', 'Whirlmount', 'Tinselport', 'Swingcombe', 'Baubleholt', 'Pennant Crest', 'Booth Haven',
  'Streamer Pool', 'Garland Arch', 'Token Round', 'Ticket Wold', 'Sequin Tor', 'Shy Ness', 'Glimhurst', 'Halo Spire', 'Tilting Ring', 'Relay End', 'Signal Haven',
  'Packetmount', 'Carrier Arch', 'Cipher Holt', 'Cablegate', 'Chainmount', 'Hingeholt', 'Gelport', 'Evenholme', 'Leafmount', 'Greenhurst', 'Glintholt', 'Opalcombe',
  'Beryl Brook', 'Lapis Haven', 'Azure Moor', 'Cobaltport', 'Smalt End', 'Facet Green', 'Sheenhurst', 'Lustre Pool', 'Beadwold', 'Shutterhurst', 'Blindcombe',
  'Yawnmount', 'Gleamhurst'].map((n) => n.replace(/ /g, '').toLowerCase()));
function joins() {
  const out = [];
  for (const f of FIRST_HALVES) for (const s of SECOND_HALVES) {
    if (f.slice(-1).toLowerCase() === s[0]) continue;
    const n = f + s; if (TAKEN.has(n.toLowerCase())) continue;
    out.push(n);
  }
  // a fixed shuffle, so that blocks side by side do not share a first half
  let x = 20261208;
  for (let k = out.length - 1; k > 0; k--) { x = (x * 1103515245 + 12345) % 2147483648; const q = x % (k + 1); const t = out[k]; out[k] = out[q]; out[q] = t; }
  const prime = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 20; };
  let len = out.length; while (!prime(len)) len--;
  return out.slice(0, len);
}
export const BLOCK_FIRST = joins();
export const BLOCK_LAST = [''];
// the design's 30 whole names, then 31 more in the same manner
export const BLOCK_WHOLE = [
  'Blue Lean', "Hand's Width", 'Thrown True', 'Shared Back', 'Even Tenth', 'Plain Plate', 'Last Lantern', 'First Taste', 'Read Twice', 'Kept Name', 'Carried Now',
  'Ask Here', 'A Bay a Day', 'Rose Hat', 'Shoes Kept', 'Low Shelf', 'High Shelf', 'Yeast Day Six', 'Lid and Card', 'Weekday', 'Thirty-One Hundredths',
  'Slip in the Box', 'Lantern Back', 'Nothing Spare', 'Seventeen Minutes', 'Card Under', 'Spin Sinks', 'Anti Floats', 'Pale Gold', 'Quarter to One',
  'Lit Twice', 'Monday Slip', 'Eleven Fifty-Nine', 'Two Leaves', 'Back by One', 'The Long Light', 'Lid On', 'Stand Spinward', 'Pale for a Naming',
  'Going By', 'Nine Years Good', 'Light Left', 'Round Tables', 'Leaning Right', 'Morning Seats', 'The Tenth', 'Twice the Light', 'Kept Card',
  'Ribbon Hour', 'Sealed Bid', 'Washing at One', 'Shoe Box', 'Gold Lettering', 'One Dish', 'Tray at Four', 'Read Aloud', 'Lent Twice', 'Blue Door',
  'The Arrival', 'Selkie Week', 'Home or the Loop',
];
// An avenue (spinward, where every jet leans) is FIRST + AVENUE word, a street (along the axis, where a throw flies true)
// FIRST + STREET word.
export const AVENUE_LAST = ['Esplanade', 'Concourse', 'Mall', 'Circus', 'Wheel', 'Turn', 'Lean', 'Swing', 'Crescent', 'Spinway'];
export const STREET_LAST = ['Aisle', 'True', 'Strand', 'Throw', 'Gangway', 'Mews', 'Track', 'Boardwalk', 'Spar', 'Line'];
// the design's 30 first words, then more of light, glass, the fair and receiving
export const STREET_FIRST = [
  'Glim', 'Prism', 'Halo', 'Glint', 'Lumen', 'Sheen', 'Facet', 'Spangle', 'Sequin', 'Tinsel', 'Bauble', 'Bunting', 'Pennant', 'Streamer', 'Garland', 'Token',
  'Ticket', 'Hoopla', 'Whirl', 'Shy', 'Booth', 'Opal', 'Beryl', 'Lapis', 'Azure', 'Cobalt', 'Signal', 'Relay', 'Gloss', 'Arrival',
  'Gleam', 'Glow', 'Lustre', 'Bead', 'Banner', 'Swing', 'Tilt', 'Smalt', 'Carrier', 'Cipher', 'Packet', 'Strand', 'Lantern', 'Filament', 'Bulb', 'Lens',
  'Mirror', 'Crystal', 'Pane', 'Glaze', 'Enamel', 'Mica', 'Quartz', 'Pearl', 'Nacre', 'Indigo', 'Sapphire', 'Topaz', 'Garnet', 'Amber', 'Jasper', 'Agate',
  'Spinel', 'Zircon', 'Iolite', 'Starlight', 'Starflower', 'Rose', 'Pale', 'Ink', 'Gold', 'Dawn', 'Dusk', 'Noon', 'Blue', 'Gilt', 'Shimmer', 'Flicker',
  'Sparkle', 'Glitter', 'Twinkle', 'Beacon', 'Flare', 'Ray', 'Gleaner', 'Pendant', 'Tassel', 'Ribbon', 'Rosette', 'Pompom', 'Medal', 'Coin', 'Counter',
  'Clicker', 'Tally', 'Turnstile', 'Carousel', 'Roundabout', 'Organ', 'Waltz', 'Reel', 'Calliope', 'Chain', 'Crown', 'Hinge', 'Nozzle', 'Jet',
  'Basin', 'Spout', 'Plume', 'Spray', 'Quay', 'Canal', 'Wharf', 'Parcel', 'Letter', 'File', 'Card', 'Slip', 'Answer', 'Reader',
  'Cradle', 'Kettle', 'Trolley', 'Crock', 'Lid', 'Ladle', 'Hatch',
];

// Family names: the design's 40, then more from everywhere, worn smooth.
export const FAMILY = [
  'Oyelaran', 'Brannagh', 'Castellanos', 'Dufresne', 'Ekwueme', 'Fairbairn', 'Gerritsen', 'Hadzic', 'Iwu', 'Jaspers', 'Kalnins', 'Lindahl', 'Moyo', 'Nordahl',
  'Obradovic', 'Palmqvist', 'Quaye', 'Rasku', 'Sahlberg', 'Tamura', 'Uchenna', 'Vlasic', 'Wendt', 'Yamamura', 'Zaragoza', 'Ambrose', 'Bekele', 'Coelho', 'Danjuma',
  'Erskine', 'Fiorentino', 'Gyamfi', 'Haugland', 'Ilunga', 'Jorgensen', 'Kuroda', 'Lopes', 'Mwangi', 'Teague', 'Fell',
  'Abiodun', 'Adeyemi', 'Ahlgren', 'Alcantara', 'Amundsen', 'Antonelli', 'Arkwright', 'Asante', 'Aubert', 'Azikiwe', 'Bannerman', 'Bartholdi', 'Becquerel',
  'Bergqvist', 'Bianchi', 'Boateng', 'Bramwell', 'Brennan', 'Brunsvold', 'Calloway', 'Carvalho', 'Castillo', 'Chaudhry', 'Cho', 'Cormac', 'Dahlberg', 'Dalca',
  'Desai', 'Dimitrov', 'Dlamini', 'Doherty', 'Eberhardt', 'Edvardsen', 'Eklund', 'Emenike', 'Esposito', 'Falk', 'Faraday', 'Ferreira', 'Folau', 'Fonseca',
  'Galloway', 'Gathii', 'Giordano', 'Gustafsson', 'Halvorsen', 'Hamada', 'Hartigan', 'Hayashi', 'Holmqvist', 'Hosseini', 'Ibarra', 'Ishikawa', 'Ivanova',
  'Jablonski', 'Jaramillo', 'Jovanovic', 'Kagame', 'Kamara', 'Karlsson', 'Kaur', 'Keane', 'Kimura', 'Kowalczyk', 'Kristiansen', 'Lachance', 'Laurent',
  'Lehtonen', 'Lindgren', 'Lombardi', 'Lundqvist', 'Macharia', 'Malek', 'Marchetti', 'Matsuda', 'Mensah', 'Mirza', 'Montoya', 'Mukherjee', 'Nakagawa',
  'Nasser', 'Nilsen', 'Nwosu', 'Odhiambo', 'Okafor', 'Olsen', 'Omondi', 'Ortega', 'Osei', 'Ostrowski', 'Pacheco', 'Pellegrini', 'Pereira', 'Petrov',
  'Quintero', 'Rahman', 'Ramsay', 'Rasmussen', 'Renaud', 'Rios', 'Rossi', 'Saarinen', 'Sakamoto', 'Salazar', 'Santos', 'Sarr', 'Sekibo', 'Silva', 'Sorensen',
  'Strand', 'Suzuki', 'Takahashi', 'Thorsen', 'Toure', 'Tveit', 'Ueda', 'Valdez', 'Varga', 'Vasquez', 'Virtanen', 'Waweru', 'Westergaard', 'Wiklund',
  'Yildiz', 'Yoshida', 'Zeller', 'Zielinski',
];
// Given names: the design's 40 less the named people of section 9, then more.
export const GIVEN = [
  'Solveig', 'Bram', 'Ife', 'Tove', 'Remi', 'Saoirse', 'Kwame', 'Ayo', 'Elif', 'Farid', 'Greta', 'Hamid', 'Inka', 'Kalinda', 'Leif',
  'Maren', 'Niamh', 'Rasmus', 'Sefa', 'Tariq', 'Ulla', 'Vida', 'Wim', 'Zuri', 'Anouk', 'Bettina', 'Cyril', 'Dagny', 'Emeka', 'Fen', 'Odile', 'Tobin',
  'Abena', 'Adaeze', 'Agnes', 'Aiko', 'Alba', 'Alma', 'Amara', 'Anders', 'Annika', 'Arvid', 'Asha', 'Astrid', 'Aurelio', 'Bao', 'Beatrix', 'Bodil', 'Brigid',
  'Calla', 'Casimir', 'Celeste', 'Chidi', 'Clem', 'Dalia', 'Darius', 'Delphine', 'Dmitri', 'Edda', 'Efua', 'Elio', 'Elke', 'Emil', 'Esme', 'Eun', 'Ewa',
  'Fabian', 'Femi', 'Flora', 'Freya', 'Gideon', 'Gwen', 'Halvard', 'Hana', 'Hugo', 'Ida', 'Ilse', 'Imani', 'Ines', 'Isak', 'Ivo', 'Jasna', 'Jonah', 'Juno',
  'Kai', 'Kaja', 'Kofi', 'Lark', 'Leila', 'Lenka', 'Linus', 'Lior', 'Lotte', 'Luca', 'Lumi', 'Mabel', 'Magnus', 'Malak', 'Mateo', 'Mei', 'Milo', 'Nadia',
  'Nils', 'Noor', 'Obi', 'Olek', 'Opal', 'Orla', 'Otto', 'Paz', 'Petra', 'Pia', 'Quill', 'Rafe', 'Ragna', 'Rhea', 'Rosa', 'Rune', 'Sabine', 'Sami', 'Selma',
  'Signe', 'Silas', 'Sunniva', 'Tamsin', 'Teo', 'Thea', 'Theo', 'Tilda', 'Uma', 'Valter', 'Vesna', 'Viggo', 'Wren', 'Xan', 'Yara', 'Yusuf', 'Zainab',
  'Zelda', 'Zofia', 'Ama', 'Kojo', 'Lerato', 'Sipho', 'Haruto', 'Rin', 'Minh', 'Arjun', 'Kiran', 'Shirin', 'Omid', 'Lucia', 'Joaquin',
];

// Trades for the small shops (section 3's mixes, section 5's three new shops). The shared builders take baker, greens,
// larder, herbs, noodles, tea, laundry, mender, tailor, chairs, lamps, felt, books, toys, second, kites and crocks;
// lightstall, shades and phials are Borage's own (KEYS.md).
export const TRADES = [
  { id: 'baker', kind: 'food', names: ['Warm at Ten Past Four', 'The Registered Starter', 'Second Rise', 'Pale Crust', 'The Early Loaf', 'Ninety-Six Years', 'Heel and Seed', 'Under the Lid'], sub: 'Mill loaves · seed flatbread · heels free at close' },
  { id: 'greens', kind: 'food', names: ['Rack and Leaf', 'Chard, Mostly', 'The Green Crate', 'Two Leaves', 'Picked at Six', 'Leaf by Weight', 'The Nine', 'Broad Leaves'], sub: 'lamp-grown greens · the Nine · chard, a great deal of chard' },
  { id: 'larder', kind: 'food', names: ['Sour Crock', 'Day Four', 'The Pickle Shelf', 'Crock Row', 'Kept Cold', 'Thirty-One Years', 'The Cold Back', 'Dated Labels'], sub: 'pickled stems · sour paste · every crock dated' },
  { id: 'herbs', kind: 'food', names: ['A Sprig for the Host', 'The Flavour Rack', 'Parts per Million', 'Green Bundle', 'Seven Spices', 'Leaf and Seed', 'Bitter and Sweet', 'Tied in Blue'], sub: 'sprigs tied for a host · the flavour rack by the gram' },
  { id: 'noodles', kind: 'food', names: ['Cut to the File', 'Long Noodles', 'Lid Off by Permission', 'The Noodle Bench', 'Broth on the Loop', 'Hand-Cut', 'Two Bowls', 'Shut at Six'], sub: 'cut to the length the file gave · lid on until seated' },
  { id: 'tea', kind: 'food', names: ['Salt Tea', 'The Quiet Pot', 'Steeped Long', 'Tea and the Card', 'Two Cups', 'The Urn', 'Cups Lent', 'The Low Table'], sub: 'salt tea · black tea · 0.15 a pot' },
  { id: 'laundry', kind: 'service', names: ['Washing at One', 'The Rose Hook', 'Round Doors', 'Folded by Two', 'One Pink Shirt', 'Washday', 'Pegged Out', 'Warm Rails'], sub: 'washed at the night price · round doors for washing only' },
  { id: 'mender', kind: 'craft', names: ['Mended in Blue', 'Both Elbows', 'Darned Again', 'Mended Twice', 'Seam Kept', 'Patch on Purpose', 'Shown Gently', 'Overalls Mended'], sub: 'mending · a blue patch if you ask' },
  { id: 'tailor', kind: 'craft', names: ['Weighted Hems', 'Cut to Last', 'The Long Coat', 'Pale Coats', 'Let Down', 'Shawls Made', 'Hem and Hood', 'Waistcoats Striped'], sub: 'coats and shawls · hems weighted for the light decks' },
  { id: 'chairs', kind: 'craft', names: ['Reseated', 'Four Legs', 'Sat Again', 'The Cane Bench', 'Armchairs Remade', 'Old Seat', 'Stools for Rounds', 'Opinions Included'], sub: 'chairs remade · stools for the rounds' },
  { id: 'lamps', kind: 'craft', names: ['Two Hundred Lux', 'The Test Hook', 'A Week on the Wall', 'Filament and Shade', 'Lit Through', 'Pale Gold', 'Lamps Mended', 'The Low Lamp'], sub: 'home lamps · every lamp a week on the test wall first' },
  { id: 'felt', kind: 'craft', names: ['Felt Ceilings', 'Draught-Stoppers', 'Soft Doors', 'Felt by the Metre', 'Slippers Made', 'Quiet by Ten', 'Lilac Felt', 'Sleep Through'], sub: 'felt for ceilings and doors · slippers to order' },
  { id: 'books', kind: 'craft', names: ['Read Twice', 'The Reading Shelf', 'Bound Years', 'Spine Out', 'Lent and Returned', 'Arrival Cards Bound', 'Quiet Pages', 'Seven Years Late'], sub: 'books lent · bound years of arrival cards' },
  { id: 'toys', kind: 'craft', names: ['The Toy Library', 'One Spinning Top', 'Mended Sixty-One Times', 'Lent and Back', 'Overdue Since Ever', 'Shelf of Tops', 'Played Gently', 'Spinball Kit'], sub: 'toys lent · mended between borrowers' },
  { id: 'second', kind: 'craft', names: ['Third Life', 'Handed Down', 'Still Good', 'Spare Shoes', 'The Odd Shelf', 'Previous Owners', 'From the Stair Cupboard', 'Left Ones'], sub: 'second-hand · spare shoes, mind the left ones' },
  { id: 'kites', kind: 'craft', names: ['Line and Spar', 'Up at Half a g', 'Rose Tails', 'Kites Mended', 'The Long String', 'Thrown True', 'Spinward Tails', 'Kite and Reel'], sub: 'kites for the Hollow · flown along the axis' },
  { id: 'crocks', kind: 'craft', names: ['Crock and Lid', 'Culture Crocks', 'Lids Matched', 'Dated Crocks', 'Grandad, Do Not Open', 'Odd Crocks', 'Sound and Uncracked', 'Stoneware'], sub: 'crocks for cultures · lids matched · labels dated' },
  // Borage's own (section 5)
  { id: 'lightstall', kind: 'food', names: ['Eleven Light-Hours', 'Seventeen Minutes', 'One Dish', 'Light Stall', 'Today Only', 'Stall Nine', 'Dated by Light', 'The Counter Card'], sub: 'one received dish · dated by its light · eaten standing' },
  { id: 'shades', kind: 'craft', names: ['Colour Weighs Nothing', 'Skins and Gels', 'Rose by Evening', 'Three Colours at Least', 'The Test Lamp', 'Re-dyed', 'Same Skin, New Evening', 'Shades'], sub: 'lamp shades · lantern skins · gels · re-dyed 0.1' },
  { id: 'phials', kind: 'craft', names: ['Stands and Cases', 'Spelling Checked Twice', 'The Engraver', 'Glass Mended', 'Name Copied', 'Little Shelves', 'Forty Grams', 'Home After the Year'], sub: 'stands for a phial come home · engraving 0.2 · glass mended' },
];

// What a block's centre offers today: [name, line] (section 4, then sixteen more). In a tasting hall the cook says "Today's
// arrival is <name>. <line>" and the card on the lid says where its light came from; in a breakfast or bright hall it is
// chalked as today's plate. Every recipe crossed by light; every dish was grown and cooked here.
export const HALL_DISHES = [
  ['seven-year soup', 'A sour fish-sauce-style broth from a raft across the Shade. Its light left seven years ago, and it tastes as though it took the long way.'],
  ['sour dumplings', 'From Selkie, going by. The light was seventeen minutes old when it came in on Tuesday. Folded this morning.'],
  ['a cheese nobody on Merrow has tasted', 'Regrown from a file whose light left nine years ago. Sliced thin, because it is still new to us.'],
  ['cold sesame noodles', 'From a raft eleven light-hours off, which sends a noodle a week. Eaten fast, lid off, by permission.'],
  ['pickled stems', 'The file\'s light left thirty-one years ago. The crock it went into is twenty-nine. Both are fine.'],
  ['cold custard', 'Light left forty years ago. The raft asked for it cold, so it is cold, under a lid anyway.'],
  ['salt tea', 'A raft five light-days off drinks this with everything. We drink it with this.'],
  ['seed flatbread', 'The seeds are sesame from the oil lines. The file said any seed. It did not know what seeds cost here.'],
  ['green broth', 'Every leaf the racks had spare, the way a raft three light-hours off makes it.'],
  ['hand-cut noodles', 'Cut to the length the file gave, in their units, which turned out to be long.'],
  ['fried buns', 'Fried once for the whole hall. The raft fries them twice. We are not that rich.'],
  ['sesame brittle', 'Light left six days ago. Mill sugar set on a cold tray. It shatters loudly in this air.'],
  ['sour soup with greens', 'Light left two days ago. Sour from the larder crock, greens from the racks, the method from somebody we will never meet.'],
  ['leaf-wrapped buns', 'Steamed on the loop in a broad leaf the racks grow for nothing else.'],
  ['seven-spice rice', 'Seven spices from the flavour rack, measured in parts per million, as the file asked.'],
  ['bitter greens, sweet dressing', 'A raft across the Shade eats its Nine like this. Light left fifteen years ago. We have improved on nothing.'],
  ['vat steak in a dark glaze', 'The glaze is received. The steak is ours, seared once for everybody at the evening price.'],
  ['Mill porridge, received', 'The same Mill rice as everywhere, with a sour pickle a raft eight light-hours off swears by.'],
  ['red bean-style soup', 'Starch and sugar coloured honestly, from a sweet a raft sent with an apology about the beans.'],
  ['noodles in counter broth', 'The ring counter\'s sour broth as a meal. Light left twenty-three years ago.'],
  ['mushroom dumplings', 'Mushrooms from the Keel\'s cool rooms, folded the way a raft\'s cooks fold them, left-handed. So do ours this week.'],
  ['tofu, sweet and sour', 'Light left nine hours ago. The cook read it at five and it was on the hotplate by ten.'],
  ['leftover arrivals', 'Whatever the week\'s arrivals left, under one lid. It has no light. It is ours.'],
  ['plain rice and the Nine', 'For anyone who has had enough arriving for one week.'],
  ['sour paste dumplings', 'A raft with no plums makes its sour from a pod. Light left seven years ago. So do we, now.'],
  ['steamed egg, received', 'Vat egg set on the 65 degree loop, the way a raft four light-hours off likes it: wobbling, and salted twice.'],
  ['black vinegar greens', 'Light left twelve years ago. The vinegar mother came back from its file in a week, and it is strong.'],
  ['rice cakes in a sweet broth', 'A raft across the Shade eats these at its namings. Light left twenty years ago. We eat them on Thursdays.'],
  ['cold buckwheat-style noodles', 'There is no buckwheat. There is Mill starch, a file, and a cook who would not give up.'],
  ['sour cabbage pancakes', 'Light left three days ago. Cabbage from the racks, soured in the crock, fried once for the hall.'],
  ['bean curd in chilli oil', 'The chilli is the flavour rack\'s. The method left its raft eighteen years ago, and it is hot.'],
  ['sweet potato-style dumplings', 'Starch from the Mill made to taste of a root nobody here has dug. The file was very sure.'],
  ['fermented rice drink', 'From the culture house, day seven. Light left nine years ago. Children get the version with no fizz.'],
  ['pickled greens and porridge', 'For the first shift: held on the loop all night, pickled by the larder, eaten fast.'],
  ['dumplings in a clear broth', 'Light left an hour ago. The raft going by sent it at breakfast. We had it by lunch.'],
  ['grilled mushrooms, received glaze', 'Mushrooms from the Keel, a glaze from a raft six light-days off. Seared once for everybody.'],
  ['sesame custard', 'Light left thirty years ago. Grey, smooth and under a lid. The children call it the slate.'],
  ['crisp rice in broth', 'The broth is poured at the table and the rice sings. In this air it sings higher.'],
  ['bitter melon-style stew', 'A raft eleven years off swears by it. The racks grow something close. It is very bitter. It is meant to be.'],
  ['the answer soup', 'A raft answered our sour soup after fourteen years with theirs. We cook both on Fridays.'],
];

// One line on each lobby board, each with a number (section 4's twenty, then twenty more).
export const BLOCK_PRIDE = [
  'Its court jets have leaned the same way for 211 years, and nobody has asked them to stop.',
  'Its choir has 19 sopranos and a bass who comes when he can.',
  'Its toy library has lent the same spinning top 1,400 times and mended it 61.',
  'Its tasting hall has served 2,206 arrivals and kept the card for every one.',
  'It lent 14 lanterns for namings this year and had 14 back, one with a new skin.',
  'Its laundry ran 5,880 loads this year with one pink shirt, which was the shirt\'s fault.',
  'It sent 61 recipes out from its recipe desk this year. The oldest card in its box is 84 years old.',
  'Its oldest resident is 114 and has ridden a swing ride on every birthday since she was 6.',
  'Its block court has not run over 11 minutes since the lamp-down vote, which took 40.',
  'Its Return slips have gone under the right doors 52 weeks running.',
  'Its kept room holds 23 names this year, and 23 cards in the families\' own hands.',
  'Its nursery has 31 children and 31 coat pegs, which it says is the first time.',
  'It grew 9 kilograms of chard on one terrace and has given away 9 kilograms of chard.',
  'Its spinball side has won 7, lost 7 and drawn 1, the one that went in the jets.',
  'Its fair court\'s gate counted 104,000 through last year, and found one lost shoe a week.',
  'Its stair has 22 flights, and a lantern hook on every landing that nobody has ever used.',
  'One household has bid for the same blue-hour seat for 38 years and got it 37 times.',
  'Its baker has kept the same starter for 96 years, registered, with two vials in the library.',
  'It took in 312 guests on guest-right last year, and 40 of them wrote.',
  'It lost the courts vote by 13 points and has a cake ready for the year it does not.',
  'Its washing lines on the court terraces add up to 3.1 kilometres, and every peg is somebody\'s.',
  'Its bids have gone in at eleven fifty-nine for 19 years, and none has ever been late.',
  'Its tasting hall\'s rounds seat 240, ten to a table, so that everyone can see the card.',
  'Its children have read 1,900 arrival cards aloud this year, and kept 300 of them.',
  'Its clinic has fitted 36 fourteen-year-olds this year, with cake from the hall after each.',
  'Its stair lamps were mended 4 times this year, twice by the same neighbour, who would like that known.',
  'Its recipe desk has had 9 answers this year. Five said "we had none of that".',
  'It keeps 160 spare shoes by the fair hall door, and 61 of them are left ones.',
  'Its lantern room has lent 9,000 lanterns and been owed one since a naming in the spring.',
  'Its breakfast trays have reached the right doors by 04:00 on 300 mornings running.',
  'Its Return this week was two point one seven a head, and it has said so on 2,861 slips.',
  'Its aunts outnumber its children 4 to 3, and every child knows which aunts are whose.',
  'Its culture house grew back 12 starters this year, one called Gran, who is doing well.',
  'Its court\'s bench 4 has been moved 3 times to get out of the jets, and is dry at last.',
  'Its petition for an arrival at 17:45 was carried by 14 votes and a cake.',
  'Its choir has sung at 41 namings this year, in tune at several of them.',
  'Its terraces grew 41 tomatoes this year, and there are 41 names on the list.',
  'It has had a wanderer from every drum on Herb Row, and two from Spelt in one week.',
  'Its block office has filed 2,300 bid slips this year and lost one, which was found under a mat.',
  'Its kept room\'s booth 2 has played the same song for 6 years, by request.',
];

// Short notices for a block's boards and pillars: [title, line, line], each line about 38 characters. {block} is the next
// block spinward, {avenue} this block's avenue. These are section 10's forty, true in any quarter of Borage; each region's
// own boards (section 3) are in REGION_NOTICES below.
export const NOTICES = [
  ['Laundry', 'Rose hats on the rose hook.', 'All rose hats. Yes, yours.'],
  ['Choir', 'Tuesday 19:00. New voices welcome.', 'Good voices also welcome, in theory.'],
  ['League table', 'Axis ball: Cobalt Crescent 22,', 'Prism Mall 19, Gleamhurst 18.'],
  ['Under it', 'Gleamhurst have a game in hand.', 'Gleamhurst always have a game in hand.'],
  ['Clinic', 'Knees Tuesday, children Wednesday,', 'everybody else whenever.'],
  ['Lost', 'One pale lantern, tag 2,211.', 'It knows its way home, but help it.'],
  ['Found', 'A left shoe from the swing ride\'s box.', 'The right one is still in the box.'],
  ['School', 'Jet sums on Thursday.', 'Bring a pencil and something to be wet in.'],
  ['Thanks', 'To whoever mended the stair lamp on 24.', 'It was me, says a second hand. Thanks.'],
  ['Petition', 'Arrival at 18:00, not 17:30: 312.', 'Stay: 298. It moves to 17:45. Love, the cook.'],
  ['Complaint', 'The court jets lean onto bench 4.', 'All jets lean. Bench 4 has moved.'],
  ['Nursery', 'Lent lanterns are not toys.', 'Reply, from the children: they are now.'],
  ['Recipe desk', 'Answers in this week: 2.', '"We had no onions" count this year: 41.'],
  ['Return desk', 'Slips under doors by 07:00 Monday.', 'If yours is missing, it is under the mat.'],
  ['Tasting hall', 'Lids on until seated.', 'It is cold in a minute in this air.'],
  ['Birthday', 'Odile, 7, Saturday, fair hall 14:00.', 'Rose lanterns. Everyone.'],
  ['Naming', 'Tobin Haugland, 3 weeks, carries', 'Maren Haugland. Pale. Sunday 11:00.'],
  ['Kept room', 'Booth 1 is mended.', 'It reads the shopping list again.'],
  ['Bids', 'Sunday blue-hour seats cleared at 3.4,', 'Monday dawn seats at 0.02. Come at dawn.'],
  ['Lease office', 'Leases ending this year on the board.', 'Bids close at noon. We know about 11:59.'],
  ['Stair', 'Left going up, right going down.', 'Run anti if you must.'],
  ['Workshop', 'The bench trough is set 20 cm spinward.', 'Do not move it "straight".'],
  ['Fair hall', 'The swing is for under-twelves.', 'Parents, we can see you.'],
  ['Lantern room', 'Out tonight 214, in 198.', 'We wait up.'],
  ['Culture house', 'Your crock is ready. It smells correct.', 'Collect before it smells more correct.'],
  ['Early quarter', 'Thank you for the quiet.', 'Signed, everyone on 7 who is up at four.'],
  ['Evens', 'The vote is in four years.', 'The cake is in the cupboard. Do not touch.'],
  ['Breakfast', 'Trays at doors by 04:00.', 'If you hear a tray, it\'s yours. Sleep.'],
  ['Court', 'The court is lit at nine-tenths.', 'The other tenth is in the Hollow, Sundays.'],
  ['Reply under it', 'The price comes back on Monday.', 'Not all of it. All of it, for everyone.'],
  ['Sale post', 'This square, this hour: block 2-77, 0.11.', 'They are not using it. Sit down.'],
  ['Library', 'Bound arrival cards on shelf 9.', 'Please do not eat the cards.'],
  ['Phials', 'Engraving takes three days.', 'Spellings checked twice. Bring the plate.'],
  ['Shies', 'Three balls 0.05. Prizes: a sweet,', 'a bigger sweet, or a lantern for a week.'],
  ['Organ', 'Quiet waltz from 22:00 on weeknights,', 'by vote, 1,212 to 1,188. Love, the fair.'],
  ['Hall of Names', 'Thank you, Lanternfold.', 'Love, the hall.'],
  ['Guests', 'The Mill table is free to you.', 'No long table. We sit in rounds.'],
  ['Lovage guests', 'Yes, we also sell the light.', 'No, we don\'t keep it. It comes back Monday.'],
  ['Lost', 'A sour starter called Gran,', 'in a blue crock. Reward: a jar of Gran.'],
  ['Spare shoes', 'By the door of the fair hall.', 'Take a pair, leave a pair. Mind the lefts.'],
  ['The Return', 'Two point one seven a head this week.', 'Under your door on Monday.'],
  ['Guests', 'Guest-right, three nights.', 'Chalk your drum on the stair.'],
  ['Wanted', 'Kitchen hands, three days, Selkie week.', '4 an hour and the tasting.'],
  ['Lent', 'Our long ladder, to {block}.', 'Back before the fair, please.'],
  ['Thank you', 'To {block}, for the loan of a crock.', 'It is coming back with pickle in it.'],
  ['Quiet please', 'A new baby on {avenue}.', 'Sing in the court, not the stair.'],
];
// Each region's boards (section 3), in the same shape.
export const REGION_NOTICES = {
  lantern: [
    ['Fair tonight', 'Gate 18:00. Swing 0.10. Shies 3 balls 0.05.', 'Lantern back by 01:00 or the lender comes.'],
    ['Lantern Tally', 'This court, last Friday: 2,214 through.', '61 asked us about the noise.'],
    ['Lost on the swing', 'One shoe, left, blue. We keep shoes', 'for the ride. We do not keep one.'],
    ['Choir', 'Wednesday, in the fair hall, the only', 'room with felt. Sorry about the brittle.'],
    ['To the 22:50 rider', 'Same book every night. The hands have', 'a bet on what it is. Please hold it up.'],
    ['Block court', 'Saturday 19:00. The hall asks again', 'about the ride\'s music at ten. Come.'],
    ['Stall 6 to let', 'At the Sale. Brittle stall, with the pan,', 'the crock and Mrs Danjuma\'s opinions.'],
    ['Rose on fair nights', 'So we can find them. Yours is in', 'the toy library. Rose hat. Fine.'],
  ],
  arrivals: [
    ['Today in', 'Sour dumplings. Selkie, going by.', 'Light 17 minutes. Came in Tuesday.'],
    ['Readers wanted', 'Must know a cup from a cupful.', 'Selkie\'s "spoon" is 21 ml. Ask at the desk.'],
    ['The yeast', 'For the cold noodles, up Thursday.', 'It is day four. Do not ask on day five.'],
    ['Guest rooms', 'At the inn: 14 tonight. Three nights.', 'Wanderers: chalk your drum on the stair.'],
    ['Kitchen hands', 'Three days, Selkie week.', '4 an hour and the tasting.'],
    ['In the cold room', 'A crock: "Grandad, do not open".', 'We have not opened it. Please collect.'],
    ['Light stall league', 'Stall 9, 211 dishes. Stall 2, 208.', 'Stall 4: "we stopped counting".'],
    ['Recipe card box', 'Emptied Mondays. One goes out for every', 'one we cook. Write clearly. It goes far.'],
  ],
  gantry: [
    ['Test wall', 'This week: 1,840 lanterns. Failed 23.', 'Failed and argued: 4.'],
    ['Crown 3 free', 'Thursday. Bring your own bags.', 'The good bags.'],
    ['Choir', 'Tuesday, after the shift. Bring ear', 'plugs out of politeness, not need.'],
    ['Lost', 'Tuning card, Kestrel Court, 6.2 s.', 'No use to you unless you are a ride.'],
    ['Clinic', 'The hand clinic runs Mondays.', 'Bring your hands. Both.'],
    ['The canteen', 'The arrival at noon is a soup. Nobody', 'is to say it is like the Lanternfold one.'],
    ['Rode a ride this year', '41 of this block\'s 212 makers.', 'Well done the 41. No shame, the rest.'],
    ['Chalked under it', 'There is a little.', ''],
  ],
  evens: [
    ['The Tenth', 'Courts against noon: 31, 33, 35, 37,', '38, 40, 41. About twenty years. Cake.'],
    ['This court', 'Lit to 10,000 lux, 07:00 to 19:00,', 'by its own Return. Sit down.'],
    ['Tomatoes', 'This week: 41, one each for the 41', 'names on the list. You know who you are.'],
    ['Even Light Society', 'Thursday. The vote; the cake;', 'whether the cake is too much.'],
    ['To be clear', 'We do not object to the fair. We', 'object every Booking Day. Different.'],
    ['Chard', 'Take it.', 'There is a great deal of chard.'],
    ['School', 'Even light lessons are in the court.', 'Bring a hat. It is bright.'],
    ['Petition', 'Keep a third of the Return pooled: 2,104.', 'Have it back: 611. Pooled it stays.'],
  ],
  weekday: [
    ['Choir', 'Tuesday, 19:30.', 'We are not very good. We are very regular.'],
    ['Laundry', 'The round doors are for washing,', 'not children. Asked for the third time.'],
    ['Birthday', 'Ife, 7, court, Saturday, 15:00. Bring', 'nothing. Ife would like you to bring something.'],
    ['Clinic', 'The fitting: fourteen-year-olds and', 'families, birthday week. Cake after.'],
    ['Return slips', 'Under your door on Monday. If not,', 'under your neighbour\'s. Knock.'],
    ['Lost', 'One grey cardigan, both elbows mended', 'in blue. The blue was its owner\'s idea.'],
    ['Spinball, under-twelves', 'Glintholt 4, Beryl Brook 4. The ball', 'went in the jets twice. Both claim it.'],
    ['Toy library', '3,112 on loan, 9 overdue, 1 overdue', 'since before the lender was born.'],
  ],
  early: [
    ['Lamp-down 20:00', 'On this deck. Voted 2,204 to 61.', 'The 61 have been given lamps of their own.'],
    ['Fair music', 'Lanternfold\'s organ, 21:40 to 01:00.', 'We wrote. They wrote back. We have felt.'],
    ['Baker opens 04:00', 'Bread is warm at 04:10. Do not knock', 'at 03:50. He knows you are there.'],
    ['Nursery from 04:45', 'Bring them asleep.', 'We will keep them asleep.'],
    ['Birthday', 'Odile, 9, at 14:00, which is evening here.', 'Bring a lantern only if it is off.'],
    ['Quiet please', 'On the stair after 20:00.', 'Footsteps in this air carry.'],
    ['Morning hours', 'In the Hollow last week: 06:00 0.08,', '07:00 0.12, 08:00 0.21. Go early. Ours.'],
    ['Petition to Lanternfold', 'Music off at ten: 3,911.', 'Chalked under: No. Love, the fair.'],
  ],
  lease: [
    ['Lease 341-12', 'Held to Booking Day, year 7.', 'Bid again, or let it go to the Sale.'],
    ['Seat Stair', 'Sunday blue hour: 214 bids from here,', 'cleared at 3.4. Your seat, Mr Haugland.'],
    ['Tea dance', 'Thursday. At 0.55 g a lift is easy.', 'Ask first anyway.'],
    ['Kept room', 'Sefa Lindahl\'s voice is in booth 2', 'from Monday. She chose the song.'],
    ['Clinic', 'Bone clinic Tuesday. Bring the stick', 'you are pretending not to need.'],
    ['Return slip', 'For 341-30 went to 314-30 again.', 'Mrs Coelho has it. She would like a visit.'],
    ['To 343-04', 'Who bid against eleven elders and won:', 'welcome. They are cross. Bring cake.'],
    ['Under it', 'Lemon cake.', ''],
  ],
};

// What people say about living at their weight, in Borage: the Low decks hold the Lantern quarters, Arrivals by the
// station rings and the Gantries; the Middle decks the Evens and most of the Weekday quarters; the High decks the leases.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here, and most of the fairs. Lanternfold is over Ring Three, and you can hear it if you try.',
    'Two minutes to a platform. Arrivals is down here because the files and the guests come in at the rings.',
    'The Gantries are on the Low decks because a lantern crate is heavy and a fitter likes to live near the crowns.',
    'My knees say ninety-seven hundredths of a g. My knees have not bid for anything.',
    'Families take the Low decks for the schools and the fair halls. Then the children grow up and move up, and come back down on Fridays.',
    'A ball thrown spinward down here sinks a hand. Every child on the Low decks learns the shies before the alphabet.',
    'A jet in a Low deck court leans half a metre. Up in the Hollow it leans two. Stand spinward to get wet.',
    'The Early quarters are half on the Low decks, near the Keel. Walk softly past them after eight.',
    'Down here a dropped plate breaks properly. Up top it thinks about it first.',
    'Lightfall is one stair up from the station. Everyone goes once. Most of us went once.',
    'The swing ride at Lanternfold turns in six seconds. Up on the light decks they slow it, or so the fitters say.',
    'You can smell the culture houses from the avenue in Arrivals. Day five smells of bread and wet stone. Correct, says the file.',
    'Most of the fair courts are down here. One block in four in the Lantern quarters. One in a hundred anywhere else.',
  ],
  middle: [
    'Most of the drum lives on the Middle decks, and most of it is a weekday block. A fair is for birthdays.',
    'The Evens are up here, with the courts at the full light. You can tell an Even block by the chard.',
    'Seven-tenths of a g is a good weight for washing. A wet sheet is lighter on the line.',
    'Two and a half minutes to the Hollow floor, if you have bought the hour. The lamp-night is free, and so is the dark.',
    'Our children go down for the fairs and come back up with rose hats and no voices.',
    'The Return is the same on every deck. Two point one seven a head. That is the whole of the argument.',
    'Booking Day votes are argued up here, mostly at the six o\'clock water, mostly about the tenth.',
    'You walk a little slower up here, and the jets in the court hang a little longer. Everybody notices on the first day.',
    'Halfway between the fair and the fountains, and a couple of minutes from either. Most nights we go to neither.',
    'Tasting halls up here serve the arrival at half past five. There was a petition. It moved to quarter to six.',
    'A ride cut for the Low decks would lean wrong up here. The fitters slow it, and write "wrong here, right there" on the card.',
    'Middle decks, middle wallets, middle of everything. The washing goes on.',
    'The kept rooms up here are full of chairs. People sit with the plates in the afternoon and nobody asks why.',
  ],
  high: [
    'Half a g is kind to old knees, and the leases up here are mostly held by old knees.',
    'Fourteen seconds by cab to the Hollow floor. We hold most of the standing bids for the blue-hour seats.',
    'A lease up here runs ten years, and ends on a date on the door plate. Most are bid for again by the same people.',
    'At half a g I can still lift my wife. She asks me not to.',
    'The fountains are a short walk up. The fair is a long way down. We have been to thousands of fairs.',
    'A bright private garden is the plainest sign of wealth. You see its light under one door in ten up here.',
    'Grandchildren come up for the tea and the view of the far bank, and go back down for the fair.',
    'The tea urn up here boils fine. At the axis it would not, and that is not our problem.',
    'Hems are weighted on the light decks, or a skirt would think about floating at the tea dance.',
    'The clinic up here has bone days every Tuesday. Bring the stick you are pretending not to need.',
    'A lease costs what it costs. The rent goes into the Return, so in a way I am paying myself, a little.',
    'Some of the Evens are up here too, with courts at the full light. Every Booking Day they nearly win.',
    'We walk anti on the long terraces up here. A twentieth lighter. At our age that is worth having.',
  ],
};

// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'A lantern hook on the landing, empty, as every landing\'s has been since the stair was built.',
  'Chalked at a child\'s height: RUN ANTI. IT\'S LIGHTER. GRAN SAYS.',
  'A card pinned to the rail: QUIET PLEASE AFTER 20:00. FOOTSTEPS IN THIS AIR CARRY.',
  'A tally in fives under STAIRS NOT CABS, the last few in rose chalk.',
  'A pair of spare shoes on a step, with a card: FOR WHOEVER THE SWING RIDE KEPT. LEFT ONE ONLY. SORRY.',
  'Chalked: WANDERERS, CHALK YOUR DRUM HERE. Under it, in many hands: Yarrow, Sorrel, Spelt, Rue, Spelt, Chervil.',
  'A card on a nail: LOST: ONE RETURN SLIP, WEEK 31. IT SAYS 2.17. SO DOES EVERYONE\'S.',
  'Chalked arrow: LIGHTFALL, DOWN AND RING THREE. Under it: EVERYONE GOES ONCE.',
  'A hand lantern on a hook, with a tag: LENT. BACK BY ONE OR THE LENDER COMES ROUND. THE LENDER IS THE STAIR.',
  'A card: STEADY. IT\'S A LONG STAIR AT NINETY. Under it: I\'M NINETY-FOUR. Under that: STEADIER, THEN.',
  'A birthday lantern tied to the rail, rose, unlit, with a name on its tag.',
  'Chalked by the door: WALK ON THE LEFT GOING UP. RIGHT GOING DOWN.',
];

// Cards and notes found on a table or a board in a block's court.
export const COURT_CARDS = [
  'BLOCK COURT · THE STAIR LAMP ON 24 · MENDED · THANKS · 11 MINUTES',
  'A card in a frame by the jets: EVERY JET IN BORAGE LEANS THIS WAY. SO DO WE.',
  'BIDS CLOSE AT NOON ON THE LAST DAY. Under it, in another hand: WE KNOW ABOUT 11:59.',
  'Lost: one rose hat. Found: four rose hats. Collect from the bench.',
  'A naming on Sunday at eleven. Pale lanterns from the lantern room. Aunts, stand up.',
  'Last week the court sat 11 minutes. Matters 3. One of them the jets and bench 4, again.',
  'Return slips are under your doors. If yours says anything but 2.17, come and tell us.',
  'Spinball, Saturday, under-twelves. Throw along the axis. Across it the ball lands wrong.',
  'A birthday card for a child of seven, pinned to the rail, with a rose lantern drawn on it.',
  'Wanted: two hands at the tasting hall on Friday, ten till two. An hour paid at four, and the arrival.',
  'Found: one small hand lantern, pale, tag 1,108. On the rail by the stair.',
  'The jets are off Tuesday morning for the fountain crew. They will lean again by noon.',
  'Washing on the terraces by ten, please. The court is being swept at eleven.',
  'Choir in the court Friday, if the fair hall is busy. It is always busy on Friday.',
  'A card on the bench: SIT. THIS BENCH IS OUT OF THE JETS NOW. WE CHECKED.',
  'A chalked game of shies on the paving: three rings, SPIN SINKS, ANTI FLOATS, AXIS TRUE.',
  'Tea in the court after the sitting. Cups lent, lids counted.',
  'The court lamps go down at lamp-night. Your own lamp, or a lent one, if you are staying out.',
  'Kept room: twenty-three plates this year. Come and sit. Nobody asks why.',
  'Somebody left a crock of pickled stems on this bench. Dated, labelled, still here, and so are the forks.',
  'GUESTS: the tasting hall is yours. The arrival is free on guest-right. Read the card.',
];
