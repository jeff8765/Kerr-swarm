// Yarrow's word lists for the generated city (shapes as in src/content/city.js), from content/drums/yarrow.md section 4.
// Names are timbers, the figure in wood, the marks a maker leaves and the finer edge tools. None is Chervil's (not its
// Lathe, Mortise, Tenon, Shavings, Spokeshave or Glue Pot, nor its kitchen-and-cloth words), none is a herb (several herbs
// are drums), none is another drum's name.
//
// The generator (src/city/city.js) joins a first half to a last half with no rules of its own. The design's rules (no
// join that doubles a letter, "end" written as two words, no name that is a quarter) are kept by giving each region its
// own halves: every pair a region can make was checked against all three, and against the home block's name, Kerfholt.
// Each region's first list is 37 or 31 long (prime, so neighbours never share a first half). The drum-wide lists below
// are the design's own, for anything that reads them outside a region.

// ---- the design's 40 first halves, then 61 more in the same idiom (101, as Chervil)
export const BLOCK_FIRST = [
  'Ash', 'Beech', 'Hornbeam', 'Box', 'Holly', 'Maple', 'Cherry', 'Walnut', 'Larch', 'Spruce', 'Aspen', 'Elm', 'Cedar', 'Poplar', 'Plane', 'Hickory',
  'Burr', 'Spalt', 'Heart', 'Sap', 'Grain', 'Cleft', 'Kerf', 'Rebate', 'Dowel', 'Peg', 'Wedge', 'Scarf', 'Bevel', 'Chamfer', 'Gauge', 'Scribe',
  'Awl', 'Adze', 'Froe', 'Rasp', 'Gouge', 'Mallet', 'Chisel', 'Arris',
  'Sycamore', 'Chestnut', 'Hazel', 'Oak', 'Pine', 'Fir', 'Olive', 'Tulip', 'Satin', 'Ebon', 'Burl', 'Ripple', 'Curl', 'Flame', 'Fiddle', 'Fleck',
  'Feather', 'Brace', 'Auger', 'Clamp', 'Cramp', 'Mitre', 'Spline', 'Dado', 'Jig', 'Strop', 'Hone', 'Square', 'Vice', 'Bodge', 'Hammer', 'Joiner',
  'Turner', 'Fillet', 'Ovolo', 'Cove', 'Ogee', 'Veneer', 'Inlay', 'Fret', 'Gilt', 'Patina', 'Loupe', 'Lacquer', 'Tag', 'Pencil', 'Satchel', 'Bridle',
  'Spindle', 'Easel', 'Tally', 'Pin', 'Drift', 'Bale', 'Cord', 'Hinge', 'Deal', 'Lintel', 'Purlin', 'Settle', 'Rocker',
];
export const BLOCK_LAST = [
  'mark', 'shaw', 'hurst', 'holt', 'set', ' End', 'sill', 'loft', 'knap', 'heath', 'wright', 'cote', 'thwaite', 'worth', 'combe', 'nook', 'hay', 'ings', 'wold', 'brow',
  'dale', 'ridge', 'thorpe', 'bury', 'stoke',
];

// ---- each region's halves (profile.js gives them to the regions as names.BLOCK_FIRST and names.BLOCK_LAST)
export const REGION_HALVES = {
  // the Yards: the tools and joints of the trade households, and the timbers they work
  yards: {
    first: ['Adze', 'Gouge', 'Froe', 'Peg', 'Scarf', 'Kerf', 'Rebate', 'Gauge', 'Scribe', 'Plane', 'Brace', 'Clamp', 'Cramp', 'Mitre', 'Spline', 'Rip',
      'Bodge', 'Dado', 'Jig', 'Hone', 'Square', 'Elm', 'Hammer', 'Sycamore', 'Beech', 'Holly', 'Maple', 'Hornbeam', 'Burr', 'Chamfer', 'Poplar', 'Auger',
      'Rasp', 'Vice', 'Drawknife', 'Joiner', 'Turner'],
    last: ['wright', 'set', 'loft', 'knap', 'thwaite', 'thorpe', 'cote', 'combe', 'worth', 'wold', 'brow', 'bury', 'dale', ' End'],
  },
  // the Schools: what an apprentice carries and learns on
  schools: {
    first: ['Tag', 'Prentice', 'Pencil', 'Satchel', 'Bridle', 'Kite', 'Cane', 'Rule', 'Peg', 'Dowel', 'Gauge', 'Scribe', 'Awl', 'Lacing', 'Fipple', 'Tail',
      'Whistle', 'Shade', 'Maple', 'Box', 'Spruce', 'Holly', 'Plane', 'Twice', 'Easel', 'Pupil', 'Tally', 'Glue', 'Trestle', 'Hoop', 'Fiddle', 'Spindle',
      'Sapling', 'Practice', 'Bevel', 'Chisel', 'Gouge'],
    last: ['mark', 'holt', 'heath', 'nook', 'worth', 'cote', 'brow', 'dale', 'ridge', 'stoke', 'set', 'combe'],
  },
  // the Knock-down: the stock houses, the bins and the tools of unmaking
  knockdown: {
    first: ['Pin', 'Drift', 'Peg', 'Wedge', 'Bale', 'Board', 'Rod', 'Cane', 'Cord', 'Bin', 'Tally', 'Chit', 'Crate', 'Hinge', 'Steam', 'Strip',
      'Scale', 'Dial', 'Tine', 'Rasp', 'Awl', 'Froe', 'Cleft', 'Spruce', 'Pine', 'Fir', 'Deal', 'Elm', 'Nail', 'Pallet', 'Tare', 'Hamper',
      'Cart', 'Trolley', 'Lever', 'Brad', 'Shovel'],
    last: ['shaw', 'set', 'sill', 'stoke', 'hurst', 'holt', 'hay', 'heath', 'worth', 'wold', 'cote', 'combe', 'brow', 'bury', 'knap'],
  },
  // Sitters' quarters: the timbers of the drum's chairs, the figure in them, and the chairs themselves
  sitters: {
    first: ['Walnut', 'Spruce', 'Poplar', 'Plane', 'Hickory', 'Heart', 'Hazel', 'Chestnut', 'Sycamore', 'Fir', 'Pine', 'Oak', 'Olive', 'Apple', 'Burl', 'Ripple',
      'Curl', 'Flame', 'Fiddle', 'Cane', 'Peg', 'Dowel', 'Velvet', 'Feather', 'Fleck', 'Alder', 'Elder', 'Settle', 'Rocker', 'Stool', 'Chair', 'Wicker',
      'Myrtle', 'Lime', 'Medlar', 'Tulip', 'Brocade'],
    last: ['holt', 'heath', 'hay', 'nook', 'brow', 'mark', 'cote', 'combe', 'dale', 'bury', 'stoke', 'worth', 'wold', 'shaw'],
  },
  // Bare quarters: plain timber and the few things a household keeps
  bare: {
    first: ['Deal', 'Pine', 'Plank', 'Lintel', 'Beam', 'Purlin', 'Plain', 'Spare', 'Common', 'Elm', 'Grain', 'Peg', 'Awl', 'Rasp', 'Froe', 'Cane',
      'Bowl', 'Cup', 'Jug', 'Shelf', 'Hook', 'Stool', 'Rug', 'Pan', 'Basin', 'Towel', 'Broom', 'Lamp', 'Soap', 'Single', 'Simple'],
    last: ['set', 'holt', 'hay', 'wold', 'worth', 'brow', 'bury', 'combe', 'stoke', 'thorpe', 'ridge', 'dale', ' End'],
  },
  // the Old Benches: fine timbers, mouldings, finishes and the edge tools of the slowest work
  oldbench: {
    first: ['Burr', 'Spalt', 'Heart', 'Walnut', 'Cherry', 'Ebon', 'Satin', 'Tulip', 'Rose', 'Lace', 'Olive', 'Maple', 'Sycamore', 'Fillet', 'Ovolo', 'Cove',
      'Ogee', 'Veneer', 'Inlay', 'Fret', 'Scribe', 'Chamfer', 'Bevel', 'Gouge', 'Chisel', 'Strop', 'Hone', 'Gauge', 'Spline', 'Gilt', 'Wax', 'Patina',
      'Loupe', 'Lacquer', 'Silver', 'Cuff', 'Shawl'],
    last: ['holt', 'hurst', 'heath', 'combe', 'knap', 'wold', 'brow', 'worth', 'mark', 'set', 'shaw', ' End', 'dale', 'bury', 'wright'],
  },
};

// ---- whole names: the design's 30, then 31 more (61, as Chervil). Where a whole name is also a quarter, the region that
// has the quarter takes a list with that name swapped out (below).
export const BLOCK_WHOLE = [
  'Second Try', 'Leans Left', 'Fourth Leg', 'Measured Twice', 'Sat In Once', 'Off the Peg', 'Under the Seat', 'Signed Underneath', 'Hung Square', 'Third Coat',
  'Clamped', 'Dry Fit', 'Green Wood', 'End Grain', 'Quarter Sawn', 'Heartwood', 'Through Peg', 'Third Time', 'Kite Field', 'Test Day', 'Snapped Line',
  'Pencil Mark', 'Spare Rung', 'Odd Leg', 'Two Tries', 'Still Wet', 'Not Yet', 'Hammock Rest', 'Tag End', 'Prentice Row',
  'Glued Up', 'Square Enough', 'Back Rail', 'Sound Joint', 'Three Coats', 'Long Bench', 'Rocks a Bit', 'Lids Down', 'the Back Table', 'Two Chairs',
  'Borrowed Ladder', 'Cane Seat', 'Bench Hook', 'Four Clamps', 'Shooting Board', 'Winding Sticks', 'Rung and Rail', 'Jook Corner', 'Seconds Market',
  'Half a Kite', 'Spar and Cloth', 'the Long Bowl', 'Afternoon Off', 'First Sale', 'Mark Under', 'Steam Hood', 'Settled Flute', 'Peg and Wedge',
  'the Proving Corner', 'Whittling Counts', 'Eight Kilos',
];
const swap = (list, out, inn) => list.map((n) => { const k = out.indexOf(n); return k < 0 ? n : inn[k]; });
// the Schools hold the quarters Measured Twice, Off the Peg, Signed Underneath, Third Coat, Dry Fit, Test Day, Spare Rung,
// Two Tries, Tag End and Prentice Row; the Yards hold Through Peg
export const BLOCK_WHOLE_SCHOOLS = swap(BLOCK_WHOLE,
  ['Measured Twice', 'Off the Peg', 'Signed Underneath', 'Third Coat', 'Dry Fit', 'Test Day', 'Spare Rung', 'Two Tries', 'Tag End', 'Prentice Row'],
  ['Sash Hook', 'Name the Fault', 'Year and a Day', 'Kite Loft', 'Hanging Rail', 'Raking Lamp', 'Card and String', 'Noodle Bench', 'Friday Crit', 'Clap for the Brave']);
export const BLOCK_WHOLE_YARDS = swap(BLOCK_WHOLE, ['Through Peg'], ['Housing Joint']);

// An avenue (spinward, where the floor climbs ahead) ends in a word of curves; a street (along the axis, where a throw
// flies true) in a word of straight things. Apprentice Street (canon) is a landmark's own and kept as it is.
export const AVENUE_LAST = ['Bow', 'Arc', 'Bend', 'Hoop', 'Camber', 'Compass', 'Crescent', 'Felloe', 'Coil', 'Wheel'];
export const STREET_LAST = ['Grain', 'Line', 'Edge', 'Rip', 'True', 'Rail', 'Arris', 'Spline', 'Lath', 'Fence'];

// First words of avenues and streets: the design's 30, then 84 more of the bench, the timber store and the school
// (114, as Chervil). None is a last word of either list, so no street is called Rail Rail.
export const STREET_FIRST = [
  'Ash', 'Beech', 'Hornbeam', 'Box', 'Holly', 'Maple', 'Cherry', 'Walnut', 'Larch', 'Aspen', 'Poplar', 'Cedar', 'Burr', 'Spalt', 'Kerf', 'Dowel',
  'Wedge', 'Bevel', 'Gauge', 'Scribe', 'Awl', 'Adze', 'Froe', 'Gouge', 'Mallet', 'Chisel', 'Tag', 'Peg', 'Prentice', 'Twice',
  'Elm', 'Spruce', 'Plane', 'Hickory', 'Sycamore', 'Chestnut', 'Hazel', 'Oak', 'Pine', 'Fir', 'Yew', 'Olive', 'Satin', 'Tulip', 'Ebon', 'Heart',
  'Sap', 'Cleft', 'Rebate', 'Scarf', 'Chamfer', 'Rasp', 'Brace', 'Auger', 'Clamp', 'Cramp', 'Mitre', 'Dado', 'Jig', 'Strop', 'Hone', 'Square',
  'Plumb', 'Rule', 'Level', 'Trestle', 'Vice', 'Bodge', 'Turner', 'Joiner', 'Cooper', 'Pencil', 'Sash', 'Satchel', 'Spar', 'Bridle', 'Cane', 'Rush',
  'Cord', 'Hank', 'Splice', 'Tally', 'Chit', 'Scale', 'Pin', 'Drift', 'Punch', 'Board', 'Rod', 'Bale', 'Crate', 'Hinge', 'Rack', 'Hook',
  'Stool', 'Rocker', 'Settle', 'Rung', 'Seat', 'Ladder', 'Hammock', 'Mark', 'Gesso', 'Shellac', 'Veneer', 'Inlay', 'Fret', 'Bead', 'Fillet', 'Quirk',
  'Cove', 'Ogee', 'Loupe', 'Wax',
];

// Family names: the design's 40, then 120 more from everywhere (160, as Chervil).
export const FAMILY = [
  'Achterberg', 'Aboagye', 'Bergmann', 'Castellanos', 'Chikwanha', 'Dragomir', 'Eriksdottir', 'Fairbairn', 'Gyamfi', 'Haugland', 'Ilunga', 'Jankowski',
  'Kalnins', 'Laforge', 'Mbatha', 'Nwosu', 'Oyelaran', 'Paredes', 'Quaye', 'Rasmussen', 'Sorensen', 'Takeda', 'Umarov', 'Vukovic', 'Waweru', 'Yildiz',
  'Zapata', 'Banda', 'Halloran', 'Ferreira', 'Gunnarsson', 'Hamadi', 'Ikeda', 'Kovalenko', 'Morales', 'Nieminen', 'Okpara', 'Petrescu', 'Rahman', 'Tiwari',
  'Abebe', 'Adeyemi', 'Agbaje', 'Ahlgren', 'Alcantara', 'Amankwah', 'Andersen', 'Arslan', 'Asante', 'Auclair', 'Azevedo', 'Babic', 'Bakshi', 'Balogun',
  'Barros', 'Bekele', 'Bertrand', 'Bianchi', 'Bjornsson', 'Bogdan', 'Brennan', 'Brunner', 'Cabrera', 'Calloway', 'Carvalho', 'Chaudhry', 'Ciobanu', 'Corbett',
  'Cruz', 'Dahl', 'Danso', 'Delacroix', 'Demir', 'Dimitrov', 'Doherty', 'Dube', 'Ekstrom', 'Emenike', 'Eze', 'Falk', 'Fofana', 'Fontaine',
  'Fraser', 'Gallagher', 'Garza', 'Gebre', 'Gomes', 'Grigoryan', 'Gustafsson', 'Hakimi', 'Hansen', 'Hartley', 'Hosseini', 'Huang', 'Ibekwe', 'Ishikawa',
  'Iyer', 'Jablonski', 'Jovanovic', 'Kamau', 'Kapoor', 'Karlsson', 'Kaya', 'Kiplagat', 'Koroma', 'Kowalczyk', 'Kruger', 'Lachance', 'Larsen', 'Lebedev',
  'Lindgren', 'Lungu', 'Macharia', 'Mahlangu', 'Marchetti', 'Mendes', 'Moreau', 'Mukherjee', 'Murray', 'Nakamura', 'Ndlovu', 'Nilsson', 'Nkosi', 'Novak',
  'Nyambura', 'Obi', 'Odhiambo', 'Okafor', 'Olsen', 'Osei', 'Ozturk', 'Palmer', 'Pellegrini', 'Perera', 'Popescu', 'Quintero', 'Rao', 'Reinholt',
  'Rossi', 'Saarinen', 'Salazar', 'Santos', 'Schulz', 'Sesay', 'Shrestha', 'Silva', 'Sokolov', 'Strand', 'Suzuki', 'Tembo', 'Thorsen', 'Toure',
  'Varga', 'Vasquez', 'Wanjala', 'Yamada', 'Zielinski', 'Achebe', 'Lund', 'Ferraro',
];

// Given names: the design's 40 less the six whose stories are told (Tamsin, Hesper, Bettany, Casimir, Noor, Aurelie),
// then 110 more (144, as Chervil). Every-row's tag names (Bryn, Linnet, Odile ...) stay on the tags.
export const GIVEN = [
  'Anwen', 'Bram', 'Cato', 'Dagny', 'Efe', 'Folake', 'Gideon', 'Hana', 'Iolo', 'Jarrah', 'Kofi', 'Leocadia', 'Mihail', 'Nesrin', 'Orrin', 'Perpetua',
  'Halvard', 'Saoirse', 'Tobiah', 'Ulla', 'Viggo', 'Wanjiru', 'Xiomara', 'Yusuf', 'Zainab', 'Agathe', 'Benedek', 'Chiamaka', 'Dorit', 'Emeka', 'Fiorella',
  'Gaspard', 'Ismay', 'Odalys',
  'Adaeze', 'Ailbhe', 'Alfie', 'Amara', 'Anselm', 'Arvid', 'Astrid', 'Ayesha', 'Bastian', 'Beatrix', 'Birgit', 'Caius', 'Celeste', 'Clem', 'Constance',
  'Dalia', 'Dmitri', 'Edda', 'Eilidh', 'Elio', 'Esme', 'Ezra', 'Femi', 'Fenna', 'Florin', 'Gwen', 'Hamza', 'Hedvig', 'Ignatius', 'Imogen', 'Isak',
  'Jonah', 'Josefa', 'Juno', 'Kalinda', 'Kasimir', 'Keziah', 'Kwesi', 'Lark', 'Lazlo', 'Liesel', 'Lorna', 'Lucan', 'Mabel', 'Magnus', 'Malin',
  'Margit', 'Matthias', 'Mireille', 'Nadia', 'Nils', 'Nkem', 'Oona', 'Oskar', 'Petra', 'Philippa', 'Quentin', 'Rafaela', 'Reuben', 'Rosalind', 'Rufus',
  'Sanna', 'Seren', 'Signe', 'Silas', 'Solveig', 'Stellan', 'Sunniva', 'Tahmina', 'Tavi', 'Thea', 'Torvald', 'Ursula', 'Valentin', 'Verity', 'Wendeline',
  'Wilhelmina', 'Xander', 'Yara', 'Yorick', 'Zelda', 'Zofia', 'Abiodun', 'Bisi', 'Chidi', 'Dunni', 'Ekene', 'Ifeoma', 'Jabari', 'Kemi', 'Lindiwe',
  'Mosi', 'Nomvula', 'Obafemi', 'Sipho', 'Themba', 'Ama', 'Ivo', 'Aksel', 'Bryony', 'Cosima', 'Delphine',
  'Ebba', 'Gunhild', 'Ilse', 'Jory', 'Kit', 'Lowri', 'Noemi', 'Rhys', 'Tuuli',
];

// Trades for the small shops (section 3's mixes; section 5's three new shops; the Old Benches' old tools and the
// Knock-down's parts shop). id and kind are what lot modules register by: the shared builders take baker, greens,
// larder, herbs, noodles, tea, laundry, mender, tailor, chairs, lamps, flutes, kites, books, toys and second;
// secondtry, edge, cord, oldtools and parts are Yarrow's own (KEYS.md).
export const TRADES = [
  { id: 'baker', kind: 'food', names: ['Pressed at Six', 'The Starch Oven', 'Bun and Crust', 'Proved Twice', 'Second Batch', 'The Warm Board', 'Crumb End', 'Out by Seven'], sub: 'Mill loaves · starch buns 0.20 · heels free at close' },
  { id: 'greens', kind: 'food', names: ['Off the Racks', 'Leaf and Root', 'The Green Board', 'Weighed Fair', 'Terrace Greens', 'Picked This Morning', 'The Lamp Garden', 'Pod Counted'], sub: 'lamp-grown greens · real beans when the terrace gives' },
  { id: 'larder', kind: 'food', names: ['Sour and Kept', 'The Cool Shelf', 'Crock and Jar', 'A Month Under', 'Pickled Plain', 'The Back Shelf', 'Vinegar Row', 'Kept Cold'], sub: 'black vinegar · pickles · ferments by the jar' },
  { id: 'herbs', kind: 'food', names: ['A Sprig for the Bowl', 'Terrace Cuttings', 'Green Oil', 'The Bunch', 'Tied with Cord', 'Bitter and Bright', 'The Herb Board', 'Under the Lamp'], sub: 'terrace herbs · green oil · a sprig for the rack' },
  { id: 'noodles', kind: 'food', names: ['Pulled at the Pass', 'The Noodle Bench', 'Two Bowls', 'Hand-Pulled', 'Glass and Starch', 'Third Bowl Cheaper', 'Long Strands', 'Slurp at the Counter'], sub: 'a bowl 0.3 · a second 0.2 · a third, because you are growing, 0.1' },
  { id: 'tea', kind: 'food', names: ['Stewed on Purpose', 'The Long Pot', 'Tea at the Bench', 'Two Sugars', 'The Kettle Board', 'Strong and Brown', 'A Pot Between Four', 'Leaves Under Lid'], sub: 'tea 0.15 a pot · stewed is the house style' },
  { id: 'laundry', kind: 'service', names: ['Machine Three Walks Not', 'The Drying Room', 'Washed at Night', 'Aprons by the Kilo', 'Warm Rails', 'Folded Square', 'Odd Socks Kept', 'Sawdust Shaken Out'], sub: 'washed at the night price · the drying room does not judge' },
  { id: 'mender', kind: 'craft', names: ['Shown Mend', 'Patched Proper', 'Elbows Again', 'Darned and Signed', 'The Visible Stitch', 'Overalls Mended', 'Cuff and Knee', 'Sound Again'], sub: 'mending · one mend that shows, at least' },
  { id: 'tailor', kind: 'craft', names: ['Aprons Cut', 'Pencil Pocket', 'Sleeve and Garter', 'The Long Apron', 'Sash and Satchel', 'Let Out at the Waist', 'Canvas by the Metre', 'Turned and Pressed'], sub: 'aprons with a pencil pocket · sashes in school colours' },
  { id: 'chairs', kind: 'craft', names: ['Remade', 'Cane Again', 'Back on Four Legs', 'The Loose Rung', 'Reseated', 'Pegs Drawn and Driven', 'Steady Now', 'Second Life'], sub: 'chairs remade · cane reseated · rockers stopped' },
  { id: 'lamps', kind: 'craft', names: ['Glue Amber', 'The Warm Shade', 'Lit to Work By', 'Shade and Fitting', 'Raking Lamps', 'Pass Lamps', 'Four Thousand Kelvin', 'Low and Warm'], sub: 'lamps made · amber shades · fittings from the fabricator' },
  { id: 'flutes', kind: 'craft', names: ['Settling', 'Tuned in This Air', 'The Long Pipe', 'One Point Two Metres', 'Do Not Blow', 'Bore and Voice', 'Flute Seven', 'The Pipe Wall'], sub: 'flutes made · tuned in the room you will play in' },
  { id: 'kites', kind: 'craft', names: ['Spars Weighed Twice', 'Cloth and Bridle', 'The Kite Loft', 'Walk It Up', 'Light at the Rim', 'Tail and Patches', 'Box and Delta', 'Comes Up at a Jog'], sub: 'kites made · patches and tails · court kites built light' },
  { id: 'books', kind: 'craft', names: ['The Book Room', 'Spine Out', 'Read at the Bench', 'Lent for a Week', 'The Shelf of Faults', 'Pattern Books', 'Margins Pencilled', 'Quiet Pages'], sub: 'books lent · pattern books for every trade' },
  { id: 'toys', kind: 'craft', names: ['The Toy Library', 'Slightly Too Big', 'Aunts Made These', 'Tops and Hoops', 'Borrowed Blocks', 'The Rocking Horse', 'First Tries Welcome', 'Played Hard'], sub: 'toys lent · made by aunts · slightly too big on purpose' },
  { id: 'second', kind: 'craft', names: ['Third Owner', 'Still Sound', 'From the Stair Cupboard', 'Somebody Else\'s Chair', 'Handed On', 'Marks Inside', 'The Odd Shelf', 'Was Loved'], sub: 'second-hand · look under it for the mark' },
  // Yarrow's own (section 5; section 3's lists)
  { id: 'secondtry', kind: 'craft', names: ['Signed Underneath', 'Second Peg', 'Two Tries', 'The Better One', 'Passed Proving', 'Not the First'], sub: 'seconds · signed underneath · a chair 125' },
  { id: 'edge', kind: 'service', names: ['Keen', 'The Wheel', 'Fine Edge', 'Honed', 'Back to Sharp', 'Burr Off'], sub: 'edges ground and honed while you wait' },
  { id: 'cord', kind: 'craft', names: ['By the Metre', 'Hank and Coil', 'Back on the Reel', 'Three Strands', 'Line Again'], sub: 'line by the metre · new from the Keel, or back from the knock-down' },
  { id: 'oldtools', kind: 'craft', names: ['Old Irons', 'Handed Down Warm', 'The Tool Chest', 'Bought, Sold and Argued Over', 'Worn to the Hand', 'Ninety Years Sharp', 'Last Owner', 'The Plane Shelf'], sub: 'old tools bought, sold and argued over' },
  { id: 'parts', kind: 'craft', names: ['Parts Bin', 'Hinges and Pegs', 'Back Again', 'A Fifth of New', 'Out of the Knock-down', 'Fittings by the Box', 'Sound Spares', 'Sorted Small'], sub: 'hinges, pegs and fittings out of the knock-down at a fifth of new' },
];

// What the rack offers today: [dish, line] (section 4's twenty-four, then twenty more in the same voice). All from the
// Mill: starch, sugar, fat, amino acids, ferments and the flavour rack, with a sprig from the court terrace now and then.
// Free, under a lid. No animals. The cook says "Today it is <dish>. <line>"; the slate over the pass says it in chalk.
export const HALL_DISHES = [
  ['glass noodles in black vinegar', 'Cold, with chilli oil. She has done something to the vinegar and will not say what.'],
  ['fried starch jellies', 'Cubed, fried once for everybody, and they crackle for about a minute in this air. Eat them in that minute.'],
  ['jook with crumbs', 'Mill rice porridge, fried starch crumbs on top, the Nine at your elbow.'],
  ['the Nine, worked', 'A bowl of the Nine, chilli oil and black vinegar, worked to a paste at the counter to your own ratio. Nobody tells theirs.'],
  ['warm sesame-style tofu', 'Starch-set, not curd, with a glycine glaze. Nine does it better and charges for it.'],
  ['jelly dumplings', 'Starch skins round a sweet-sour jelly and a little fat. Folded by whoever turned up first.'],
  ['ten-layer kuih', "A spice a layer. Nine's has forty. Ours has ten and a queue."],
  ['noodles in brown butter', 'The butter is Mill fat and bottle 31 off the rack. It browns. The lysine does not, because there is none.'],
  ['clear broth and green oil', 'Glutamate, salt and the Nine, with oil from the terrace herbs. Drink it before it cools, which is fast here.'],
  ['sugar glass on cold jelly', 'Cracked at the counter with the back of a spoon. Listen for it.'],
  ['puffed crackers and a lactic sour', 'The sour comes in a cup and the crackers in a heap.'],
  ['griddled starch cakes', 'Pressed in the morning, griddled once at noon, for the whole counter at the same time.'],
  ['hand-pulled starch noodles', 'Pulled at the pass. The cook pulls; you watch; that is the custom.'],
  ['caramel starch pudding', 'We brown the sugar. Not the lysine. The sign at Nine is right.'],
  ['savoury jelly', 'Set broth, cut in squares, a drop of the Nine on each. Better than it sounds and worse than it looks.'],
  ['cold sesame-style noodles', 'For the warm decks. Lid off, eat fast.'],
  ['starch lace', 'A lattice fried in one piece the size of the plate. Break it with your neighbour.'],
  ['sweet rice-style balls in ginger-style syrup', 'From the flavour rack, bottle 7. Three each. Four if you ask kindly.'],
  ["the apprentice's plate", 'Today the trainee cooked. It is a first try. Tell her what is wrong with it, kindly.'],
  ['starch ribbons, folded twelve times', 'Cut with scissors at the counter into whatever length you like.'],
  ['vinegar broth with dumplings', 'Black vinegar, white pepper from the rack, eight dumplings.'],
  ['fat-fried bread-style sticks', 'Mill starch and fat, twisted, fried once. Dip them in the broth.'],
  ['the long bowl', "Twelve small things from the rack in one bowl. The block's own Nine, and it costs what the Mill table costs, which is nothing."],
  ['whatever the cook felt like', 'She did not write it on the slate. Sit down. You will like it.'],
  ['starch cakes with green oil', 'Pressed flat, griddled, painted with the terrace oil at the pass. Hold the lid down till it reaches you.'],
  ['rice-style porridge, savoury', 'Slow on the loop since five, salt and glutamate and a drop of bottle 44. The Knock-down eat it at six and call it lunch.'],
  ['crisp starch noodles in broth', 'Fried in a nest, dropped in the broth at the counter. They hiss for a second, then they are soup.'],
  ['sour jelly and hot crackers', 'The jelly is cold and the crackers are hot and you eat them together. Your mouth will not know what happened.'],
  ['dumplings, pleated nine times', 'Nine pleats each, by the apprentice cook, who is being watched. Count them. She will.'],
  ['the soft bowl', 'Porridge, jelly and broth, all soft. For the Old Benches, and for anyone who has just had a tooth seen to.'],
  ['black vinegar noodles, hot', 'The same vinegar as the cold ones, warmed on the loop. She says it is a different dish. It is.'],
  ['sweet starch rolls', 'Rolled round a sugar paste and steamed. Cut at the counter with a cord, the way the cord shops cut line.'],
  ['glazed starch squares', 'Set in a tray at dawn, glazed with glycine at noon, cut in squares the size of a joint you could be proud of.'],
  ['broth with torn bread-style', "Yesterday's sticks torn into today's broth under the lid. Waste nothing; the Bare quarters are watching."],
  ['pickled jelly ribbons', 'A month in the larder vinegar, then cut thin with the scissors. Sharp enough to make the back table turn round.'],
  ['bottle 113 on rice', 'The one we use instead of 112. Nobody remembers what 112 was for. It is on the top row, alone.'],
  ['caramel crackers', 'Puffed crackers in browned sugar, broken at the counter. Lysine stays where it is.'],
  ['twelve-dumpling broth', 'Twelve dumplings, twelve folds, one bowl. Three are a fault on purpose: find them.'],
  ['cold starch noodles with herbs', 'A handful from the court terrace, torn over the bowl. Eat it before the herbs notice the air.'],
  ['the guest bowl', 'Whatever is best today, served first to whoever is newest at the counter. That is you. Sit where you can see.'],
  ['fried rice-style with crumbs', 'Mill rice, fried once in a wide pan, crumbs on top. The pan is older than the cook.'],
  ['ginger-style jelly', 'Bottle 7 set in a jelly and cut in cubes. Ginger with no ginger. The label says so.'],
  ['starch pancakes, folded', 'Thin, folded in four at the pass, a spoon of black vinegar in the fold.'],
  ['the second bowl', "Yesterday's dish, made again. The cook says it is better. The counter is deciding."],
];

// One line on the lobby board, each with a number. Section 4's twenty, sorted by where they are true, then more.
// PRIDE_ANY is true of any block; each region's own are for its blocks only (profile.js: names.BLOCK_PRIDE).
const PRIDE_ANY = [
  'Its rack cook has pulled noodles at the pass for 41 years and broken a strand in public twice.',
  'It sent 6 keepers to other drums\' draws in a century, and all 6 came home and complained about the food.',
  'Its choir has 14 sopranos and 2 tenors and has not been asked to sing outside the block since year 9.',
  'Its stair has 21 flights and every handrail was turned in the block, no two alike.',
  'Its oldest chair is 290 years old, has had 7 owners and 23 mends, and sits in the lobby for anyone.',
  'Its block court has given leave for 1 third this year, out loud, and the whole court stood up.',
  'It grew 3 kilograms of real beans on its court terrace this year, under its own lamps, every pod counted.',
  'Its spinball side has won the Low Decks Second League 3 times and lost the final 11.',
  'It has never once run out of jook at the rack, in 140 years of keeping the count.',
  'Its laundry has run 5,880 loads at the night price this year and walked one machine into the next.',
  'Its rack has 412 lids, and the cook counts the room by how many lie face down.',
  'Its lobby clock was made in the block 160 years ago and is 4 minutes fast on purpose, so nobody is late for the rack.',
  'Its letter room sent 3,100 homecoming cards back to their makers last year with a note of thanks pinned to each.',
  'Its stair lamps go up at 06:00, half an hour before Chervil\'s, and its children know it.',
  'Its back table at the rack has had the same four people at it for 22 years. Nobody asks why.',
  'Its court terrace grows enough herbs for a sprig in every bowl on 300 days of the year.',
  'Its noticeboard has held the same lost thermos card for 9 years, and the thermos has not come back.',
  'It has 61 households who make something most weeks, and 1,170 who are glad they do not have to.',
  'Its baths run on the waste-heat loop and have not been cold for a single morning in 70 years.',
  'Its rack bell has rung for food 51,000 times and once for a wedding, which nobody has forgotten.',
];
export const REGION_PRIDE = {
  yards: [
    'Its seconds market sold 1,140 seconds last year, and 9 of them came back with a fault the maker had missed.',
    'It took 14 apprentices into its households this hiring and found every one a bed.',
    'Its first-try wall holds 312 tries and the oldest has been up for 68 years. Its tag says "Rocks. Not a rocker."',
    'Its slack room has 12 hammocks and a list of 61 people who would like one.',
    'Its marks are burnt into 214 boards beside 214 doorbells, and no two are the same.',
    'It sold 6 chairs to Lovage for one wedding last year and lived on the story all winter.',
    'Its flute makers hang a flute in a doorway to settle every week, and nobody has blown one before it was ready in 30 years.',
    'Its free shavings heap by the stair has filled 9,000 bags, and one of them was a wedding present.',
  ],
  schools: [
    'Its crit hall has heard 1,906 crits since the last refit and nobody has cried for more than 4 minutes.',
    'Its first-try wall holds 312 tries and the oldest has been up for 68 years. Its tag says "Rocks. Not a rocker."',
    'Its court kite track has been walked 2.6 million times round, counted by a slate and a great deal of chalk.',
    'Its craft school proved 2,400 seconds last year and failed 310, and every failure went back to the bench.',
    'Its noodle bench has fed 4 generations of apprentices, at 0.1 for a third bowl, because they are growing.',
    'Its Once Club table has 31 members, and 4 of them have since made the second, and are still allowed to sit.',
    'It has hung 9 tries this year by apprentices who went on to be clinic nurses, and is just as proud.',
    'Its spinball side beat Dry Fit 4 times this term and is accused of cheating by them every time.',
  ],
  knockdown: [
    'Its households have unpicked 61,000 chairs between them this year, and kept every peg.',
    'Its assayers have matched 41 tonnes of metal to its passports since the refit and lost no gram.',
    'Its rack serves breakfast at 06:00 and lunch at 11:00, and the cook has gone home by 14:30 for 33 years.',
    'Its baths from 15:30 have been the Knock-down shift\'s by custom for 140 years, and nobody has argued.',
    'Its court sand has held a boules game every afternoon since year 12, and the score is close.',
    'Its stock house weighed out 22.7 tonnes of allowance last year and took back 3.4 of offcuts at half credit.',
    'Its slack room has 12 hammocks, and from 15:00 they are full of people who have earned them.',
    'Its letter room sent 1,800 homecoming cards this year, and not one maker wrote back cross.',
  ],
  sitters: [
    'Its front room has 160 chairs from 1,231 households, and every one has been sat in at a wake and a birthday.',
    'Its choir sings on Tuesdays in the court, and has never once been asked to stop, only to practise.',
    'Its slack room has 12 hammocks and a list of 61 people who would like one.',
    'Its households have sat 2,400 sitting days at the schools\' proving corners and fidgeted through 300 of them.',
    'Its court kite track has been walked 2.6 million times round, counted by a slate and a great deal of chalk.',
    'Its nursery has 40 cots, 39 of them borrowed, and the fortieth is the one everybody wants.',
    'Its front room\'s courting end has seen 212 couples since the lamp was hung, and 140 weddings.',
    'Its residents bought 3 hand-made chairs last year, all for weddings, and sat on plant-made ones the rest of the time.',
  ],
  bare: [
    'Its lending hall\'s ladder has been out 361 days of the last 365. The other 4 it was being mended.',
    'It gave back 9.4 tonnes of allowance last year and has heard about it from the Yards ever since.',
    'Its lending hall keeps 240 chairs for 2,835 people, which leaves about 3,730 chairs unmade.',
    'Its offcut room took in 412 kilograms last month and gave out 398. The difference is in somebody\'s spoon.',
    'Its menders reseated 900 cane chairs for the Yards last year, which the Yards would rather you did not mention.',
    'Its hall\'s cot has had 12 babies in it, and their names are all under the rail.',
    'Its hall\'s wedding coats have been to 40 weddings and have never once been the bride.',
    'Its petition for the allowance has 14,206 names this year, and it is going to be 14,207 if you sign.',
  ],
  oldbench: [
    'Two of its residents took on last apprentices on the same day, aged 104 and 109, and both apprentices turned up late.',
    'It has 47 residents over a hundred, and 44 of them have opinions about the stair rail.',
    'Its glass roof was reglazed by the residents themselves 30 years ago, and the Sitters below still call it the greenhouse.',
    'Its masters have taught 19,000 apprentices between them, by their own count, which is generous.',
    'Its quartet has played at lamp-fade every week for 41 years on instruments it made, and improved once.',
    'Its clinic sees hands on Mondays and eyes on Tuesdays and has never been told to rest by a resident.',
    'Its tea dance floor is a little over half a g, and 3 of its dancers are older than the floor.',
    'Its benches have been handed on warm 212 times, and not one master laid their tools down first.',
  ],
};
export const BLOCK_PRIDE = PRIDE_ANY.concat(...Object.values(REGION_PRIDE).map((l) => l.filter((x) => !PRIDE_ANY.includes(x))))
  .filter((x, i, a) => a.indexOf(x) === i);
export const PRIDE_OF = (id) => PRIDE_ANY.concat(REGION_PRIDE[id] || []);

// Short notices for a block's boards and pillars: [title, line, line], each line about 38 characters. {block} is the next
// block spinward, {avenue} this block's avenue. Section 10's forty, cut to board size, then four more; all true in any
// quarter of Yarrow. Each region's own boards (section 3) are in REGION_NOTICES below, for the lots that read them.
export const NOTICES = [
  ['Quiet hours', '23:00 to 06:00. Planes by arrangement.', 'Mallets never.'],
  ['Lifts', 'Lift 2 is slow because it is careful.', 'Lift 3 is slow because it is lift 3.'],
  ['Lost', 'A reading lamp, brass, bent arm.', 'The bent arm is the point. Flat 6-40.'],
  ['Found', "A child's shoe, left, small, on the", 'canal bridge at walk 11. At the rack.'],
  ['Thank you', 'To whoever mended the stair rail.', 'It was fine. It is better. Who are you?'],
  ['Lid rota', 'Monday Kofi. Tuesday Ulla. Wednesday,', 'whoever ate the last dumpling.'],
  ['First League', 'Graincote 21 · Through Peg 19 ·', 'Tag End 18 · Bare Wall 4 (borrowed ball)'],
  ['Complaint', 'The court fountain is too loud.', 'Reply: forty decibels. At three, a fall.'],
  ['Baths', '15:30 to 17:00: the Knock-down first.', 'Everyone else may wait in the warm.'],
  ['This month', 'Born in the quarter: 41. Died: 40.', 'The block court thanks you. Close.'],
  ['Leave given', 'A third, at Monday\'s block court, out', 'loud. The whole court stood up.'],
  ['Choir concert', 'Saturday, the bandstand: Songs of the', 'Low Decks. Ivo has a solo. Be brave.'],
  ['World room', 'New: a picture of the Keel, lent by a', 'Keel hand. Mostly pipes. She is proud.'],
  ['Clinic', 'The visiting dentist is Thursday.', 'Please brush before, not during.'],
  ['Nursery outing', 'To the orchard on our floor turn.', 'Counted at the lift. And again.'],
  ['Tea dance', 'Tonight: the quartet\'s grandchildren', 'on borrowed instruments. Ask in writing.'],
  ['Herb shop', 'Whoever takes the last bunch of', "shiso-style leaf: there is a list."],
  ['Book room', 'Hours change on Monday. Nobody will', 'notice. Please notice.'],
  ['Lost on test day', 'One kite, blue. Line broke over', 'field 30. Most things come down.'],
  ['Laundry', 'Machine 6 is turned along the axis.', 'It no longer walks. We miss it.'],
  ['Our Hollow turn', 'The 19th. The lawns are the schools\'', 'till 15:00. We get the orchard.'],
  ['From the commons', 'Cab 7-4 is out for a seat refit.', 'Seats older than its driver, who is 90.'],
  ["Apprentice's plate", 'At the rack this Thursday: dumplings', 'by Efe, 17. Tell her kindly.'],
  ['Booking Day, the 28th', 'The allowance again. Read both sides', 'before you read either side\'s slate.'],
  ['Stair lamps', 'On 14 to 17 they flicker. Reported', 'three times. A fourth, with feeling.'],
  ['Hiring week', 'Taken on: 412. Masters who said yes:', '388. Who said "just one more": 24.'],
  ['Seconds market', 'Last month 1,140 sold, 9 brought back.', 'The 9 are mended and for sale as thirds.'],
  ['Thanks', 'For the cot from the lending hall.', 'It had eleven names under it. Now twelve.'],
  ['Court bench', 'Three designs, four makers, no bench.', 'Sit on the steps until further notice.'],
  ['Noodle bench', 'Closed Monday: a granddaughter\'s', 'naming. Come Tuesday, or pull your own.'],
  ['Petition board', '"I signed both by mistake. Count me', 'as undecided." Under it: "Counted."'],
  ['Lost', 'My temper, at the block court.', 'Found by Friday. Sorry, stair committee.'],
  ['Theatre, Friday', 'The Long Afternoon, a comedy in', 'three acts. Act two is a hammock.'],
  ['Swaps', 'A Kittiwake household wants a year', 'here. They promise not to make anything.'],
  ['Court garden', 'Beans 3 kg this year, by the pod.', 'Please stop counting. They are counted.'],
  ['Pram park full', 'Fold yours, or carry the baby.', 'Either is fine.'],
  ['In memory', "Of Matthias Okpara's flute, cracked", 'after 61 years. A concert, Saturday.'],
  ['Games court', 'No ball through the lobby.', 'No ball through the lobby on purpose.'],
  ['Lent, not back', 'One pan. You know who you are.', 'The pan knows too.'],
  ['Letter room', 'Post from Borage at 10:00 and 16:00.', 'The 16:00 is usually late, like Borage.'],
  ['The rack', 'Lids back face down.', 'Face up means you are coming back.'],
  ['Wanted', 'Two hands at the rack, ten till two.', 'An hour paid at 3.6, and lunch.'],
  ['Lent', 'Our long ladder, to {block}.', 'It is never in. That is its nature.'],
  ['Quiet please', 'A new baby on {avenue}.', 'Mallets in the court, not the stair.'],
];
// Each region's boards (section 3), in the same shape.
export const REGION_NOTICES = {
  yards: [
    ['Room to let', 'Burr Yard, two beds, south stair.', 'Good light, bad stair, very good rack.'],
    ['Apprentice wanted', 'From Booking Day. Seat weaving. Must', 'not mind cane under the nails. No. 14.'],
    ['Burr Yard rack', 'The cook is at a naming Thursday. The', 'apprentice cooks. Be kind, and hungry.'],
    ['To whoever', 'Has left jook on my step every morning', 'since spring: thank you. I know. Wanjiru.'],
    ['Flute 7', 'In the window, settling. Do not blow', 'it. It is not ready and neither are you.'],
    ['Block court Thursday', 'Bench noise after ten: planes yes,', 'mallets no. Or mallets yes, court no.'],
    ['Seconds market', 'Saturdays, in the court. A stall 0.5.', 'Seconds only. Firsts are for the wall.'],
    ['Second League', 'Through Peg 3, Holdfast 2.', 'We were robbed by the axis.'],
  ],
  schools: [
    ['Hanging Day', 'Wednesday. Bring your first try,', 'its tag, and somebody to clap.'],
    ['Tags', 'In your own hand. Name the fault, not', "the feeling. 'I was tired' is not a fault."],
    ['Lost', 'A satchel, Tag End colours, with a', 'lunch. Keep the lunch. It is three days old.'],
    ['Two bunks', "With a turner's household, Pencil Lane.", 'The turner snores. So do apprentices.'],
    ['The Once Club', 'Fridays, the noodle bench on Tag End.', 'First try up, no second. Members: 412.'],
    ["Schools' dance", 'Saturday, the play hall. Two aunts and', 'a clinic nurse. Home by eleven, all of you.'],
    ['Spinball cup', 'Tag End 4, Dry Fit 4. Replay Tuesday.', 'The good ball, not the first-try ball.'],
    ['Noodle bench', 'A bowl 0.3 · a second 0.2 · a third,', 'because you are growing, 0.1'],
  ],
  knockdown: [
    ['Takeback tally', 'Chairs 1,402 · stools 655 · lamps 310 ·', "one door with a note: 'Sorry'."],
    ['To the Yards', 'Your chair from year 40 came back. Every', 'peg still tight. Well done. Offcuts now.'],
    ['Rack hours', 'Breakfast 06:00, lunch 11:00, nothing', 'after 14:30. We have finished. So has she.'],
    ['Baths', 'From 15:30 they are ours. Everyone else', 'may have them at any other time.'],
    ['Boules, Thursdays', 'Pin Drift against Loose Joint. Bring', 'your own. Not from the knock-down.'],
    ['Laundry', 'Machine 3 is set along the axis and', 'does not walk. Machine 6 does.'],
    ["Children's class", '15:30, the play hall. Parents would', 'like to help. The teacher would not.'],
    ['Lost', 'One thermos, grey, dented. Full when', 'lost. Probably not now.'],
  ],
  sitters: [
    ['Choir, Tuesdays', 'Fourteen sopranos, two tenors and Ivo.', 'New voices welcome. Ivo, we love you.'],
    ['Second League', 'Hollyshaw 15 · Beechmark 13 · Sapworth', '13 · Elm Nook 9 · Graincote 2 (young)'],
    ['Born this week', 'Two: Odalys and Bram, for a great-aunt', 'and a great-uncle. Gifts at the rack.'],
    ['Front room', 'Cards on Fridays. Courting couples: the', 'end by the lamp after ten. Others: cards.'],
    ['Test day', 'On the lawns Wednesday. Our turn is the', '19th. Adults may look as if with a school.'],
    ['Sitting day', 'Thursday, Glasspaper: two hours each at', '0.3 an hour. Bring a book. Fidgeting counts.'],
    ['To the household', 'Drying washing on the court rails: the', 'laundry has a drying room. It does not judge.'],
    ['Block court Monday', 'Stair lamps · front room rota · a third', 'for the Hauglands. Ten minutes.'],
  ],
  bare: [
    ['Chairs in Yarrow', 'About 1.4 for every person.', 'People: 1 each. We have done the sum.'],
    ['Petition', 'The allowance again, eight kilos to five.', 'Names 14,206. The Yards, against: 15,880.'],
    ['Petition two', 'Lend out the great court\'s first tries.', "'You would fall off.' 'That is the point.'"],
    ['The Lending', 'Chairs, ladders, pans, wedding coats, a', 'cot, a very large spoon. A day for nothing.'],
    ['To the Yards', 'With love: we do not hate your chairs.', 'We sit on them. Borrowed.'],
    ['Baths', 'Towels from the hall, soap from the hall,', 'patience your own.'],
    ['Wanted', 'Anyone who can mend a cane seat. We will', 'lend you what we have. Not much.'],
    ['Lost', 'Nothing.', 'We checked.'],
  ],
  oldbench: [
    ['Taken on this month', 'Last apprentices: a joiner of 86, a flute', 'maker of 104, a kite maker of 97.'],
    ['Clinic', 'Hands Monday, eyes Tuesday, the rest', 'Wednesday. Bring your loupe. Not the chisel.'],
    ['To flat 9', 'The long flute after ten: we hear it.', 'Some of us like it. The rest are a hundred.'],
    ['Tea dance', 'Mondays, Thursdays. Over half a g.', 'Lifts allowed. Do not improve the band.'],
    ['Lift 4', "The grandchildren's lift on Sundays.", 'Elders may use it if they will be climbed on.'],
    ['Quartet tonight', 'At lamp-fade, the bench court. Four', 'instruments they made. Earplugs at the rack.'],
    ['Lamp row walk', 'Fridays at four. Slow pace.', 'Slower than that.'],
    ['This month', 'Died on the rise: 14. Born to the stair\'s', 'grandchildren: 9. Thank you for the soup.'],
  ],
};

// What people say about living at their weight, in Yarrow: the Low decks hold the Schools, the Yards and the Knock-down;
// the Middle decks most of the Sitters and the Idle Court; the High decks the Old Benches and the Taught Roll.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here, and most of the noise: the schools, the Yards, and the Knock-down by the freight cabs.',
    'Apprentices fourteen to twenty-two are most of the racket on the Low decks. Sashes everywhere at half past twelve.',
    'A chair weighs what it weighs down here. The Knock-down hands say so every time they lift one off the wall.',
    'The Yards are on the Low decks because board is heavy and the freight comes up from the Keel this way.',
    'Everything you let go lands a little anti. Down here only a little. The tower plate at the great court says two metres.',
    'Two minutes to a platform. Half the deck works the stock houses and is home by half past three.',
    'Children go up to the Hollow lawns at half a g, run a kite up, and come back down hoarse.',
    'My knees say ninety-seven hundredths of a g. My knees have been at a bench for sixty years.',
    'Families take the Low decks for the schools. Then the children are apprenticed three blocks away and miss home from there.',
    'A dropped chisel falls fast down here. Every bench in this block has a dent the shape of one.',
    'The court of first tries is on deck fifty-eight, at the end of Apprentice Street. You can hear the clapping from the lift on Wednesdays.',
    'Down here the rack opens at six, the bench at seven, and the baths are the Knock-down\'s at half past three.',
  ],
  middle: [
    'Most of the Sitters live on the Middle decks. Front rooms, prams, the rack and the choir. Nobody here has sold a chair.',
    'Three-quarters of a g is a good weight for a front room. You can sit in a rocker all evening and not feel it.',
    'The Idle Court is on deck one hundred and eighty. Two hundred hammocks, and nobody in them making anything.',
    'Half the deck has a first try on a wall somewhere and no wish to make a second. They are perfectly happy.',
    'Two and a half minutes to the Hollow floor. We go on our turn, every eight weeks, and count the sleeps.',
    'Most of the drum lives on the Middle decks, and most of last Booking Day\'s forty-three were from up here and the Bare blocks.',
    'You walk a little slower up here, and the front room\'s kettle is always on, and both of those are the point.',
    'Some masters came up to the Middle decks because they could not wait for a High flat. Their benches came too.',
    'Our children go down for the schools and come back with sashes, opinions and a tag on the satchel strap.',
    'Halfway between the schools and the Old Benches. You can hear an apprentice crit from one and an old master\'s crit from the other.',
    'The Middle decks keep the drum\'s nurses, clerks and Keel hands. Somebody has to be useful, the Old Benches say.',
    'Sitting days are on the Middle decks too: two hours in a chair at a proving corner, reading, 0.3 an hour.',
  ],
  high: [
    'Half a g is kind to old hands, and the old up here are nearly all still at a bench. Ask when they will stop and they say no.',
    'Seven in ten of the High flats go to the Taught Roll. Teach a year and you are on it, and so is your spouse.',
    'A plane weighs a little over half what it did in Lathe Yard. An arm held out to a joint tires half as fast.',
    'The glass roofs over the bench courts are lit at five thousand kelvin. The Sitters below call them the greenhouses.',
    'Fourteen seconds by cab to the Hollow floor. The masters go down to judge the dawns on the first Wednesday.',
    'Grandchildren come up on Sundays, use lift 4, and climb on whoever is in it.',
    'Up here a hammock rocks slower. Two seconds a swing at the rim, nearly three on deck three hundred and forty.',
    'Half the deck is over ninety, and every one of them has a last apprentice coming up on Saturdays.',
    'The tea up here is always stewed. It is the house style.',
    'The clinic up here sees hands on Mondays and eyes on Tuesdays. Nobody has ever been told to rest by a resident.',
    'At half a g the tea dance is half the work. My partner is a hundred and two and lifts me with one hand.',
    'Benches are handed on warm up here. Nobody lays their tools down first.',
  ],
};

// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'Chalked on a landing at a child\'s height: FOUR METRES A DECK. TWICE IF YOU FORGOT SOMETHING.',
  'A buff tag tied to the handrail: FIRST TRY AT A HANDRAIL · WOBBLES AT THE TOP · LEFT IT UP SO YOU WOULD HOLD ON.',
  'The handrail itself, turned in the block, a different pattern every flight. Somebody has signed under this one.',
  'A slate on a nail: LADDER OUT TO 4-11. PAN IN. PATIENCE LOW.',
  'Chalked arrow: THE RACK IS DOWN. THE SLACK ROOM IS UP. CHOOSE.',
  'A heap of shavings in a box on the landing, with a card: FREE · BRING A BAG · NOT FOR THE STAIR.',
  'Pinned: QUIET HOURS 23:00 TO 06:00. PLANES BY ARRANGEMENT. MALLETS NEVER.',
  'A tally in fives under STAIRS NOT CABS, and under it in another hand: WHITTLING ON THE STAIR COUNTS.',
  'A chair upside down on the landing with clamps on it and a card: GLUING · DO NOT SIT · THURSDAY.',
  'Chalked by the door: FIRST TRIES ON THE WALL. SECONDS FOR SALE. STAIRS FOR CLIMBING.',
  'A household slate: TUE CHOIR · WED AMA\'S TOOTH · THU SITTING DAY, BRING A BOOK.',
  'A pencil on a string by the door, for writing on the stair notices. It has been sharpened very well.',
];

// Cards and slates found on a table or a board in a block's court.
export const COURT_CARDS = [
  'THE STAIR LAMP · FOR 12 · AGAINST 12 · NEXT WEEK. Under it: SOMEBODY KEEPS VOTING AGAINST LIGHT.',
  'A tag on string, tied to the bench: BENCH, FIRST TRY · LEANS · SIT ON THE OTHER END.',
  'A THIRD, ASKED BY 9-4 · LEAVE GIVEN, OUT LOUD · THE COURT STOOD UP',
  'Seconds market Saturday. A stall is 0.5. Seconds only. Firsts are for the wall.',
  'Lids back face down. Face up means you are coming back. The cook can see.',
  'Boules on the court sand at four. Bring your own boules, not ones from the knock-down.',
  'Court kite to borrow: on the hook by the stair. One lap, then the next child.',
  'Found: a pencil, very sharp. On the rail by the stair. It is somebody\'s favourite.',
  'Sitting day Thursday. Four sitters wanted. Bring a book. Fidgeting is a test.',
  'Lost: one tag, says ROCKS. NOT A ROCKER. It belongs on the wall. Please hang it back.',
  'BOOKING DAY · THE ALLOWANCE · 8 KG OR 5 · READ BOTH SIDES · Under it: WE READ BOTH. WE STILL DISAGREE.',
  'Somebody left a stool on this table with a card: SECOND TRY · FOR THE COURT · SIT ON IT.',
  'Choir in the court on Tuesday. Fourteen sopranos, two tenors, Ivo. Bring a cushion.',
  'The bench by the fountain is a first try. It is the most sat-on bench in the block.',
  'Herbs on the terrace are for the rack. A sprig for your bowl is fine. A bunch is a conversation.',
  'Front room rota: chair day is the first Monday. The Yildizes\' rocker bites. You have been told.',
  'Test day on the lawns Wednesday. The lawns are the schools\' till 15:00. Then they are everyone\'s.',
  'A chalked tally of the court kite track: 2,601,402 laps. Under it: 2,601,403. I WALKED ONE.',
  'Whittling counts. Even here. Especially here.',
  'The rack bell rings when food is up. It does not ring for anything else. It rang once for a wedding.',
  'Lost: one thermos, grey, dented. If found, drink it. Then bring back the thermos.',
];
