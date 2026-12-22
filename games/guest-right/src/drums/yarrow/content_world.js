// Yarrow's people, places and things (shapes as in ARCHITECTURE.md "Content data"), from content/drums/yarrow.md.
// CAST is section 9's six, the dawn painter, the Visitors' Bench keeper and the home block's rack cook. PLACES are the
// kinds of place every block has, said Yarrow's way, plus a record for each region's centre, each new lot kind and court
// middle, the station, the Hollow and the six landmarks with their smaller places, so later builders have their ids
// (KEYS.md). Lines in capitals are slates and plates. Discoveries, customs, items and tips are in content_journal.js.

export const CAST = {
  tamsin: {
    name: 'Tamsin', short: 'Tamsin', age: 15, role: 'apprentice joiner at the school of Tag End',
    line: 'Apprentice joiner at the school of Tag End, lent to the Kite loft to teach guests on the ticket because her first try was a kite. Her second, a chair, sells on Thursday.',
    look: { build: 'slight', height: 1.58, skin: '#c68a62', hair: '#2a1a12', hairStyle: 'tied', top: '#2f6fb5', lining: '#e8402a', bottom: '#2b2f33', apron: '#b08552', accent: 'apron' },
    voice: { pitch: 1.18, speed: 1.1, timbre: 'bright' },
    home: null, from: "a turner's household on Pencil Lane", work: 'yarrow-firsts-kiteloft',
  },
  hesper: {
    name: 'Hesper Quaye', short: 'Hesper', age: 64, role: 'warden of the Idle Court',
    line: 'Warden of the Idle Court, and tired of hearing about making. Her father turned and her mother wove seats. She became the warden: best day of her life.',
    look: { build: 'broad', height: 1.8, skin: '#6b4630', hair: '#c9c4bd', hairStyle: 'cropped', top: '#7c8a4a', lining: '#e9e6dc', bottom: '#2b2f33', accent: 'spectacles', garment: 'long' },
    voice: { pitch: 0.86, speed: 0.86, timbre: 'low' },
    home: null, from: 'Long Afternoon, three stairs from the court', work: 'yarrow-idle-desk',
  },
  bettany: {
    name: 'Bettany Oyelaran', short: 'Bettany', age: 47, role: 'floor-master of the Knock-down Hall',
    line: 'Floor-master of the Knock-down Hall. Has taken apart about forty thousand chairs and made none, and has never flown a kite or lain in a hammock.',
    look: { build: 'slight', height: 1.7, skin: '#4a2e22', hair: '#1b1410', hairStyle: 'tied', top: '#8d9196', lining: '#c98a2b', bottom: '#8d9196', accent: 'kerchief' },
    voice: { pitch: 0.98, speed: 1.08, timbre: 'warm' },
    home: null, from: 'Pin Drift, in the Knock-down', work: 'yarrow-knockdown',
  },
  casimir: {
    name: 'Casimir Ilunga', short: 'Casimir', age: 58, role: "Nine's flavourist",
    line: "Nine's flavourist, who thinks Yarrow is a kitchen with some benches in it. Wears a single bottle on a cord round his neck. His first try was a broth, and it was drunk.",
    look: { build: 'broad', height: 1.74, skin: '#3b2418', hair: '#6e6a66', hairStyle: 'bald', top: '#f6fbff', lining: '#5c4029', bottom: '#2b2f33', apron: '#5c4029', accent: 'apron' },
    voice: { pitch: 0.84, speed: 0.95, timbre: 'low' },
    home: null, from: 'the School Quarter', work: 'yarrow-nine',
  },
  noor: {
    name: 'Noor Halloran', short: 'Noor', age: 34, role: 'keeper of the Lending in Bare Wall',
    line: 'Keeps the Lending in Bare Wall and mends the best cane seats in the quarter, which the Yards find very hard. Lost forty-three to fifty-five last Booking Day, and calls that nearly.',
    look: { build: 'medium', height: 1.66, skin: '#a8714f', hair: '#3a2418', hairStyle: 'scarf', top: '#e9e6dc', lining: '#55636b', bottom: '#55636b', garment: 'long' },
    voice: { pitch: 1.05, speed: 1.05, timbre: 'bright' },
    home: null, from: 'Bare Wall', work: 'yarrow-lending-barewall',
  },
  aurelie: {
    name: 'Aurelie Banda', short: 'Aurelie', age: 86, role: 'master joiner on the Old Benches',
    line: 'Master joiner on Taught Rise, fifty-two years a teacher and not stopping. Her first try, "Leans left. So do I now.", has hung on rail 9 for seventy-one years. Tamsin is her last apprentice.',
    look: { build: 'elder', height: 1.52, skin: '#2e1f17', hair: '#e8e4dc', hairStyle: 'bun', top: '#f6fbff', lining: '#d7a6a0', bottom: '#5c4029', apron: '#5c4029', accent: 'cane', garment: 'long' },
    voice: { pitch: 1.02, speed: 0.84, timbre: 'elder' },
    home: 'yarrow-aurelie-bench', from: 'Taught Rise, on the Old Benches', work: 'yarrow-aurelie-bench',
  },
  ulla: {
    name: 'Ulla Nieminen', short: 'Ulla', age: 19, role: 'apprentice lamp-painter',
    line: "Apprentice of the lamp-painting school. This month's first-try dawn is hers: pewter, apricot, and green at twenty past seven where it was meant to be gold. Very good with violet. Too good.",
    look: { build: 'slight', height: 1.69, skin: '#e0b49a', hair: '#c9a66b', hairStyle: 'long', top: '#2b2f33', lining: '#7b4fc9', bottom: '#2b2f33', accent: 'satchel' },
    voice: { pitch: 1.1, speed: 1.0, timbre: 'bright' },
    home: null, from: 'the School Quarter', work: 'yarrow-dawnrail-desk',
  },
  orrin: {
    name: 'Orrin Haugland', short: 'Orrin', age: 71, role: "keeper of the Visitors' Bench",
    line: "Keeps the Visitors' Bench at the station ring, a desk of second tries signed underneath. Hands every guest a ticket on a string and a first-try spoon, and tells them to start at the other end of making.",
    look: { build: 'medium', height: 1.76, skin: '#d8a888', hair: '#bdb6aa', hairStyle: 'short', top: '#c9b98f', lining: '#2f6fb5', bottom: '#55636b', apron: '#c9b98f', accent: 'apron' },
    voice: { pitch: 0.94, speed: 0.92, timbre: 'warm' },
    home: null, from: 'Hollyshaw', work: 'yarrow-bench',
  },
  zainab: {
    name: 'Zainab Gyamfi', short: 'Zainab', age: 52, role: 'cook of the Kerfholt rack',
    line: 'Cooks the Kerfholt rack, facing the counter. Pulls noodles at the pass and will not say what she does to the vinegar. Today it is the long bowl.',
    look: { build: 'medium', height: 1.64, skin: '#5a3828', hair: '#1e1512', hairStyle: 'scarf', top: '#7c8a4a', lining: '#d7a6a0', bottom: '#2b2f33', apron: '#e9e6dc', accent: 'apron' },
    voice: { pitch: 1.0, speed: 1.0, timbre: 'warm' },
    home: null, from: 'Kerfholt', work: 'yarrow-kerfholt-rack',
  },
};

// area: 'station', 'city', 'hollow', or a landmark's region id (so its talk can be tagged by it). kind as the people sim reads it.
export const PLACES = {
  // ---- the kinds of place every generated block has (src/content/base.js ids, said Yarrow's way)
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Yarrow · runs spinward',
    blurb: "A block's avenue, running spinward and curving up ahead of you. In the Yards the shutters fold up and the benches stand half in the street; in the Schools it rings at half past twelve.",
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Yarrow · runs along the axis',
    blurb: "A block's street, running along the axis, level as far as you can see. A chair upside down on a trestle with clamps on it, a flute hung in a doorway to settle, a mark burnt into a board by the bell.",
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Yarrow',
    blurb: "Where a block's avenue and street cross, open through its decks and lit like an overcast day from six to six. In a school block one side is a wall of first tries; elsewhere a kite track, boules sand or a bandstand.",
  },
  'city-hall': {
    name: 'a rack', sign: '', area: 'city', kind: 'hall', sub: 'Yarrow · facing the cook · guests eat free',
    blurb: "The block's free Mill table, cooked by a person: a counter the length of the room, stools on the court side, cooks working under warm pass lamps, and behind them the rack of numbered flavour bottles. You sit where you can see.",
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Yarrow',
    blurb: "One of a block's shops, kept by somebody who lives within a hundred metres of it. Many sell things made in the block, signed underneath.",
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Yarrow',
    blurb: 'One of the rooms a block keeps for itself: a clinic, a block office, a laundry, and in most blocks a mark room where the Mark Register is kept.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Yarrow · cabs and stairs',
    blurb: "A lift core's lobby, one every hundred metres, with the block's oldest chair in it for anyone. A cab from any of them goes to any other, and the stair handrails were all turned in the block.",
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Yarrow',
    blurb: 'The large room a block is known for: a craft school, a stock house, a slack room of hammocks, a front room of inherited chairs, a bath house.',
  },

  // ---- the station ring (section 8)
  station: {
    name: 'the glide platform', sign: 'STATION RING TWO', area: 'station', kind: 'platform', sub: 'Yarrow · deck 1 · the rim',
    blurb: 'The rim deck at a full g, where the glide cars come in along Herb Row. The counter and the desk are made of second tries, every panel signed underneath.',
  },
  'station-lobby': {
    name: 'the cab lobby', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'the station ring · cab berths',
    blurb: 'The cab berths behind the platform. Kerfholt is straight up, in Hollyshaw. The cab knows all of it. Say where.',
  },
  'yarrow-board': {
    name: 'the Ledger and the Mark Board', sign: 'YARROW · MAKE IT TWICE', area: 'station', kind: 'hall', sub: 'the station ring',
    blurb: 'The Ledger, and under it the Mark Board: FIRST TRIES HUNG TODAY 7,930 · SECOND TRIES SIGNED TODAY 7,412 · NEW MARKS TODAY 1,870 · TEST DAY TOMORROW, SCHOOL LAWNS.',
  },
  'yarrow-bench': {
    name: "the Visitors' Bench", sign: "VISITORS' BENCH", area: 'station', kind: 'desk', sub: 'the station ring · the guest desk', keeper: 'orrin',
    blurb: "Yarrow's guest desk, a bench of second tries signed underneath. Three nights, a Margin flat in Hollyshaw, the rack in your block, an hour on the floor a day, and a ticket on a string.",
  },
  'yarrow-counter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'counter', sub: 'the station ring · the inbound platform',
    blurb: "Broth made to Nine's recipe, which it isn't, under a lid, with a Mill rice ball and a first-try spoon to keep. Read the handle.",
  },

  // ---- the home block (section 8)
  'yarrow-kerfholt-rack': {
    name: 'the Kerfholt rack', sign: 'THE KERFHOLT RACK', area: 'city', kind: 'hall', sub: 'Kerfholt · Holly Camber · on the court floor', keeper: 'zainab',
    blurb: 'A counter the length of the room facing four cook\'s stations, ninety stools, the rack of numbered bottles behind, and the back table for people who would rather not watch. Today it is the long bowl.',
  },
  'yarrow-flat': {
    name: 'your flat, Kerfholt', sign: '4-21', area: 'city', kind: 'flat', sub: 'Kerfholt · deck 21 · a Margin flat on the inner face',
    blurb: 'A bed, a table, two chairs, a lamp and a shelf. Both chairs are second tries, signed underneath. WHAT IS WRONG WITH THESE CHAIRS? GUESTS HAVE FOUND 212 FAULTS. THE MAKERS KNEW OF 180.',
  },
  'yarrow-kerfholt-frontroom': {
    name: 'the Kerfholt front room', sign: 'FRONT ROOM', area: 'city', kind: 'room', sub: 'Kerfholt · across the court',
    blurb: 'A hundred and sixty inherited chairs with brass plates, a tea urn, a card table at the courting end. Sit down and somebody will pour you tea without asking who you are.',
  },

  // ---- each region's centre (section 5)
  'yarrow-rack': {
    name: 'a rack', sign: 'THE RACK', area: 'city', kind: 'hall', sub: 'facing the cook · free · lids back face down',
    blurb: 'The block\'s free Mill table, cooked by a person. A counter the room\'s length, a cook\'s station every twelve metres under its own pass lamp, a wall of flavour bottles with a sliding ladder, the bell, and the back table facing away.',
  },
  'yarrow-rack-early': {
    name: 'an early rack', sign: 'THE RACK · BREAKFAST 06:00', area: 'city', kind: 'hall', sub: 'a Knock-down block · breakfast 06:00, lunch 11:00, shut at 14:30',
    blurb: 'A rack on the Knock-down\'s hours: porridge at six, lunch at eleven, lids stacked and the cook gone home by half past two. We have finished. So has the cook.',
  },
  'yarrow-crit': {
    name: 'a crit hall', sign: 'THIS FRIDAY · SPEAK TO THE WORK', area: 'city', kind: 'hall', sub: 'a school block · crits Fridays 15:00',
    blurb: 'A long room of numbered trestles under raking lamps, so every fault casts a shadow, a low platform with three chairs, benches three deep, a tag table, and at the court end a short rack counter where the apprentices eat.',
  },
  'yarrow-lending': {
    name: 'a lending hall', sign: 'THE LENDING', area: 'city', kind: 'hall', sub: 'a Bare block · a day for nothing, a week for a mend',
    blurb: 'Chairs hung by their top rails in numbered rows, tables on edge, ladders, a wall of pans, wedding coats under covers, a cot corner, a mending bench, and at the court end a small rack serving the Mill table, free.',
  },
  'yarrow-lending-barewall': {
    name: 'the Lending, Bare Wall', sign: 'THE LENDING · BARE WALL', area: 'city', kind: 'hall', sub: 'Bare Wall · a Bare quarter', keeper: 'noor',
    blurb: 'The lending hall Noor Halloran keeps: OUT TODAY · CHAIRS 212 OF 240 · LADDERS 6 OF 6 · THE VERY LARGE SPOON (WE KNOW WHO). Its door is always propped open.',
  },

  // ---- the new lot kinds (section 5): zones a later builder gives these place ids
  'yarrow-craftschool': {
    name: 'a craft school', sign: 'CRAFT SCHOOL', area: 'city', kind: 'room', sub: 'five trades · one teacher to eight',
    blurb: 'A middle hall seven metres tall with a hoist beam and its own first-try rail, five open workshops round it, a tool board with every outline painted on, a fabricator in a glass case, and the proving corner.',
  },
  'yarrow-proving': {
    name: 'the proving corner', sign: 'PROVED TODAY', area: 'city', kind: 'room', sub: 'a craft school',
    blurb: 'Where a second try must pass before it can be signed and sold: a drop rig with a chalk cross under the hook and a second cross five centimetres anti of it, a sitting machine, and a kite whirl.',
  },
  'yarrow-stockhouse': {
    name: 'a stock house', sign: 'ALLOWANCE · 8 KG A HEAD A YEAR', area: 'city', kind: 'room', sub: 'the allowance weighed out against chits',
    blurb: 'A weigh-out counter with three big round dials, aisles of bins six metres tall with rolling ladders, a cutting bay, a cord bay, a bay of sound board back from the knock-down at half the chit, and the returns scale.',
  },
  'yarrow-slack': {
    name: 'a slack room', sign: 'SLACK ROOM · NO MAKING', area: 'city', kind: 'room', sub: 'twelve hammocks · late afternoon all day',
    blurb: 'A block\'s own small Idle Court: two rows of six hammocks over a padded floor, lamps held at late afternoon, a warden\'s chair and a shelf of things handed in. No making. No mending. No improving. Whittling counts.',
  },
  'yarrow-frontroom': {
    name: 'a front room', sign: 'FRONT ROOM', area: 'city', kind: 'room', sub: "a Sitters' block's parlour",
    blurb: 'Rush mats on planks, rose walls, mismatched chairs with brass plates naming their households, a tea urn on the sideboard, and a card table under the lamp at the courting end.',
  },
  'yarrow-markroom': {
    name: 'a mark room', sign: 'MARK ROOM', area: 'city', kind: 'room', sub: 'the Mark Register · the Taught Roll',
    blurb: 'A counter, a wall of shallow drawers with a card to every mark, a reading table with a magnifier lamp, and the Taught Roll in the end drawer. Look up the mark under a chair.',
  },
  'yarrow-offcuts': {
    name: 'an offcut room', sign: 'OFFCUTS · FREE BY WEIGHT', area: 'city', kind: 'room', sub: 'nothing in it is new mass',
    blurb: 'Bins round the walls sorted by kind and colour, a small scale, a cutting bench and a low table for children. ASH, SHORT · CHERRY, ODD · CANE, ENDS · CLOTH, BLUES.',
  },
  'yarrow-secondtry': {
    name: 'a seconds shop', sign: 'SIGNED UNDERNEATH', area: 'city', kind: 'shop', sub: 'seconds · signed underneath · a chair 125',
    blurb: "Apprentices' seconds, proved and signed, at the price of their mass: chair 125, stool 60, flute 30, kite 9. At a first sale the bell fetches the maker to sign it underneath with you.",
  },
  'yarrow-edge': {
    name: 'an edge shop', sign: 'EDGES WHILE YOU WAIT', area: 'city', kind: 'shop', sub: 'edges ground and honed while you wait',
    blurb: 'A water-cooled wheel, stones on a bench, a strop, a rack of tools waiting with tickets and a paper test board. Sharp is safe. Blunt slips.',
  },
  'yarrow-cord': {
    name: 'a cord shop', sign: 'LINE BY THE METRE', area: 'city', kind: 'shop', sub: 'new from the Keel, or back from the knock-down',
    blurb: 'Drums of line on spindles, a two-metre brass rule set into the counter, hanks hung from the ceiling and a splicing bench. Half the kites on test day fly on line somebody once slept on.',
  },
  'yarrow-oldtools': {
    name: 'an old tool shop', sign: 'OLD TOOLS', area: 'city', kind: 'shop', sub: 'the Old Benches · bought, sold and argued over',
    blurb: 'Planes on shelves by length, chisels in rolls, a tray of marking gauges older than the Taught Roll, and two masters arguing over a spokeshave neither will sell.',
  },
  'yarrow-parts': {
    name: 'a parts shop', sign: 'PARTS · A FIFTH OF NEW', area: 'city', kind: 'shop', sub: 'out of the knock-down',
    blurb: 'Hinges, pegs, castors and lamp fittings out of the knock-down, sorted into small drawers, at a fifth of new. Every brass one has its passport.',
  },

  // ---- court middles (section 5)
  'yarrow-firstwall': {
    name: 'a wall of first tries', sign: 'FIRST TRIES', area: 'city', kind: 'atrium', sub: 'a year and a day on the wall',
    blurb: 'Thirty metres of peg rails two terraces high under raking lamps, a tag on every piece, a rolling ladder. STAND SPINWARD OF THE LADDER.',
  },
  'yarrow-kitetrack': {
    name: 'a kite track', sign: 'COURT KITES · ONE LAP EACH', area: 'city', kind: 'atrium', sub: 'a walking loop round the court',
    blurb: 'A loop two and a half metres wide worn into the grass, where children fly light court kites by walking. The kites fly lower on the spinward side.',
  },
  'yarrow-hammockgrove': {
    name: 'a hammock grove', sign: 'FREE JUST NOW', area: 'city', kind: 'atrium', sub: 'under the lowest terrace',
    blurb: 'Hammocks slung under the lowest terrace round the court, out of the light, with a slate of names. HAMMOCK 6: DAGNY, 104, TUESDAYS. PLEASE DON\'T.',
  },
  'yarrow-benchcourt': {
    name: 'a bench court', sign: 'BENCHES FOR ANYONE', area: 'city', kind: 'atrium', sub: 'the Old Benches · under the glass roof',
    blurb: 'Benches set round the court under a glass roof and bench light, for anyone. The masters crit hard and without being asked.',
  },
  'yarrow-boules': {
    name: 'the court sand', sign: 'BOULES', area: 'city', kind: 'atrium', sub: 'boules from four',
    blurb: 'A rectangle of sand in the court, raked flat, with a chalked score board and a bench for whoever is next.',
  },
};

// ---- the Hollow and the landmarks (sections 6 and 7)
Object.assign(PLACES, {
  hollow: {
    name: 'the school lawns', sign: 'THE HOLLOW · THE SCHOOL LAWNS', area: 'hollow', kind: 'hollow', sub: 'the Hollow · an hour on the floor a day',
    blurb: 'More than two kilometres of lawns hedged into eighty flying fields, twenty poplar walks along the axis, a canal right round the middle, workshop pavilions in two rows, and a wood under each end wall.',
  },
  'yarrow-hollow-frontwood': {
    name: 'the front wood', sign: 'FRONT WOOD · COPPICE', area: 'hollow', kind: 'hollow', sub: 'the Hollow · under the front wall',
    blurb: 'Hornbeam and beech coppiced in seven-year cants. Cut poles season in the coppice yard as spar stock for the schools. The wall-lift house stands at its foot.',
  },
  'yarrow-hollow-backwood': {
    name: 'the back wood', sign: 'BACK WOOD', area: 'hollow', kind: 'hollow', sub: 'the Hollow · under the back wall',
    blurb: 'Ash and cherry high wood, never coppiced, and the stair house at its foot: the quietest place in the Hollow. Nobody makes anything in a wood. Except the trees.',
  },
  'yarrow-hollow-orchard': {
    name: 'the orchards', sign: 'ORCHARD · PEAR AND QUINCE', area: 'hollow', kind: 'hollow', sub: 'the Hollow · between the woods and the pavilions',
    blurb: 'Pear and quince in rows six metres apart with grass between, and two dipping pools in each for watering. The quinces are always early.',
  },
  'yarrow-hollow-canal': {
    name: 'the canal', sign: 'THE CANAL', area: 'hollow', kind: 'hollow', sub: 'the Hollow · right round the middle',
    blurb: 'Twenty metres wide and a metre and a half deep, edged in stone, still. A bridge wherever a poplar walk crosses. Children push floats along it; there is no current to push them.',
  },
  'yarrow-hollow-walks': {
    name: 'a poplar walk', sign: 'POPLAR WALK', area: 'hollow', kind: 'hollow', sub: 'the Hollow · along the axis',
    blurb: 'Eight metres of gravel with a row of poplars each side, from wood to wood. Walk along the axis and your weight never changes.',
  },
  'yarrow-kites': {
    name: 'the kite lawns', sign: 'TEST DAY · SCHOOL LAWNS', area: 'yarrow-kites', kind: 'hollow', sub: 'the Hollow · eighty flying fields',
    blurb: 'Lawns going away two kilometres to the other row of pavilions and curving up on both sides, every field full of people walking long loops with kites behind them, and the same again overhead.',
  },
  'yarrow-kites-pavilion': {
    name: 'pavilion 57', sign: 'PAVILION 57 · KITES · THE SCHOOL OF TAG END', area: 'yarrow-kites', kind: 'room', sub: 'the front row · spars weighed twice',
    blurb: 'A sawtooth roof glazed toward the middle, kite benches, bolts of cloth, a tool board, its own little wall of first tries, and a door wide enough for a box kite.',
  },
  'yarrow-kites-ring': {
    name: 'the Ring', sign: 'THE RING · DO NOT CROSS THE CIRCLE', area: 'yarrow-kites', kind: 'hollow', sub: 'field 31 · 32 m across',
    blurb: 'A ring kite thirty-two metres across, kept up by twelve runners going round under it. Runners change every ten minutes, the heavy side first.',
  },
  'yarrow-kites-judges': {
    name: "the judges' stands", sign: 'WHITE · RED · BLUE', area: 'yarrow-kites', kind: 'hollow', sub: 'the kite lawns',
    blurb: 'White: flew. Red: came down. Blue: flew, and came down where it meant to.',
  },
  'yarrow-firsts': {
    name: 'the court of first tries', sign: 'THE COURT · FIRST TRIES GO ON THE WALL', area: 'yarrow-firsts', kind: 'atrium', sub: 'Apprentice Street · deck 58',
    blurb: 'Three sheer walls of chairs, stools, kites, flutes and lamps going up twenty-four metres under raking lamps, each with a buff tag turning on its string. Second tries are for sale.',
  },
  'yarrow-firsts-street': {
    name: 'Apprentice Street', sign: 'APPRENTICE STREET', area: 'yarrow-firsts', kind: 'street', sub: 'the School Quarter',
    blurb: 'A street no higher than a room, with open workshops: turners, legs and rungs while you wait; chair menders; offcuts sorted by wood and by colour; a flute maker; and Nine\'s board.',
  },
  'yarrow-firsts-tower': {
    name: 'the rolling tower', sign: 'STAND SPINWARD', area: 'yarrow-firsts', kind: 'atrium', sub: 'the court of first tries',
    blurb: 'A winch that hauls at walking pace to the top rail. What falls from the top lands two metres anti; the catch net is on that side only.',
  },
  'yarrow-firsts-signing': {
    name: 'the signing bench', sign: 'SIGNED UNDERNEATH', area: 'yarrow-firsts', kind: 'atrium', sub: 'the court of first tries',
    blurb: 'An ink pot, a marking iron and a crowd. At a first sale the maker and the buyer sign the underside together.',
  },
  'yarrow-firsts-kiteloft': {
    name: 'the Kite loft', sign: 'KITES · WEIGH THE SPAR. THEN WEIGH IT AGAIN.', area: 'yarrow-firsts', kind: 'room', sub: 'the top terrace', keeper: 'tamsin',
    blurb: 'The top terrace of open workshops, where guests on the ticket build a first kite from offcuts: weigh the spars, cut the cloth, sew, bridle.',
  },
  'yarrow-firsts-rail9': {
    name: 'rail 9, peg 112', sign: 'LEANS LEFT. SO DO I NOW. A.B.', area: 'yarrow-firsts', kind: 'atrium', sub: 'the court of first tries · up 71 years',
    blurb: 'A chair hung askew by its top rail, its back leaning left. A small brass date on the tag: UP 71 YEARS.',
  },
  'yarrow-nine': {
    name: 'Nine', sign: "DON'T BROWN YOUR LYSINE.", area: 'yarrow-nine', kind: 'hall', sub: 'the head of Apprentice Street · deck 61', keeper: 'casimir',
    blurb: 'Twelve courses from the Mill at a pass counter of twenty-four stools, five cooks working toward you in step, and behind them the rack: 1,412 numbered bottles under strip lamps.',
  },
  'yarrow-nine-stool': {
    name: 'the guest stool', sign: 'ONE STOOL A SITTING FOR GUEST-RIGHT', area: 'yarrow-nine', kind: 'hall', sub: 'Nine · the last stool',
    blurb: 'Kept each sitting for a guest on guest-right, who pays what it cost, 1.36, and dries the lids after.',
  },
  'yarrow-nine-rack': {
    name: "the flavourist's rack", sign: '1 TO 9: THE NINE, UNMASKED', area: 'yarrow-nine', kind: 'hall', sub: 'Nine',
    blurb: 'A wall of bottles nine metres long and three tall, with a ladder. Nobody asks for the top row. Taste one if you must.',
  },
  'yarrow-knockdown': {
    name: 'the Knock-down Hall', sign: 'EVERYTHING MADE COMES HOME', area: 'yarrow-knockdown', kind: 'hall', sub: 'line deck 63 · Ring Two', keeper: 'bettany',
    blurb: 'Two hundred and forty metres of hall: the Last Wall of six thousand returned things hanging by their backs, twenty-four benches under steam hoods, and the chute floor where every part drops to its bin.',
  },
  'yarrow-knockdown-wall': {
    name: 'the Last Wall', sign: 'ON THE WALL 6,140 · IN TODAY 838', area: 'yarrow-knockdown', kind: 'hall', sub: 'the Knock-down Hall',
    blurb: 'Racks to the ceiling, sorted by the quarter each thing was made in, every one with a buff intake card. The hands call it the court of last tries.',
  },
  'yarrow-knockdown-markdesk': {
    name: 'the Mark Desk', sign: 'EVERY MARK READ · EVERY MAKER TOLD', area: 'yarrow-knockdown', kind: 'desk', sub: 'the Knock-down Hall',
    blurb: 'Where every mark under every returned thing is read and its maker sent a homecoming card. Beside it, a wall of cards that found nobody.',
  },
  'yarrow-knockdown-chutes': {
    name: 'the chute floor', sign: 'LET GO FROM THE LIP · IT LANDS 9 CM ANTI', area: 'yarrow-knockdown', kind: 'hall', sub: 'the Knock-down Hall',
    blurb: 'A lip at each bench\'s end over a row of bins on the deck below: ASH, SOUND · CHERRY · CANE · PEGS (KEEP THEM) · BRASS · GLUE CRUMB · TAGS AND STRING.',
  },
  'yarrow-knockdown-assay': {
    name: 'the assay table', sign: 'MISSING 0 G. KEEP IT SO.', area: 'yarrow-knockdown', kind: 'hall', sub: 'the Knock-down Hall',
    blurb: 'Where every gram of metal is weighed against its passport.',
  },
  'yarrow-idle': {
    name: 'the Idle Court', sign: 'MAKE IT TWICE. ELSEWHERE.', area: 'yarrow-idle', kind: 'atrium', sub: 'Long Afternoon · decks 180 to 185',
    blurb: 'Two hundred hammocks crossing at eight heights over a net, in a light kept at late afternoon by vote, and in the clear well the Lazy Clock drawing a slow oval on nothing.',
  },
  'yarrow-idle-desk': {
    name: "the warden's desk", sign: 'HAMMOCKS: 200 · FREE JUST NOW: 3', area: 'yarrow-idle', kind: 'desk', sub: 'the Idle Court', keeper: 'hesper',
    blurb: 'A desk, a tag for anything you could make anything with, and the shelf of what was handed in: KNITTING. A VISITOR FROM CHERVIL.',
  },
  'yarrow-idle-clock': {
    name: 'the Lazy Clock', sign: 'NOBODY IS TO PUSH IT', area: 'yarrow-idle', kind: 'atrium', sub: 'the Idle Court',
    blurb: 'A lamp on twenty metres of chain that swings a line, opens to an oval, a circle and back, and takes thirty-nine minutes to say what it has to say.',
  },
  'yarrow-idle-door': {
    name: 'the round door', sign: 'BACK TO WORK', area: 'yarrow-idle', kind: 'atrium', sub: 'the Idle Court · the top terrace',
    blurb: 'The way out, where your things are waiting in a basket. Don\'t improve the basket.',
  },
  'yarrow-dawnrail': {
    name: 'the dawn rail', sign: "THE DAWN RAIL · THE FRONT WALL'S THIRD", area: 'yarrow-dawnrail', kind: 'terrace', sub: 'a third of a g · first tries on the first Wednesday',
    blurb: 'A terrace six metres deep with a rail and benches over the dark Hollow, where an apprentice\'s first-try dawn comes up the sunline and the rail claps at the tag.',
  },
  'yarrow-dawnrail-slate': {
    name: 'the Tag Slate', sign: 'FIRST TRY · SECOND TRY', area: 'yarrow-dawnrail', kind: 'terrace', sub: 'the dawn rail',
    blurb: 'Six metres of slate where after each dawn the painter chalks its fault in her own hand. Beside it, the book of dawn tags in a case.',
  },
  'yarrow-dawnrail-desk': {
    name: "the painter's desk", sign: 'CUE SHEET', area: 'yarrow-dawnrail', kind: 'terrace', sub: 'the dawn rail', keeper: 'ulla',
    blurb: 'A desk with a cue sheet and a cup of coffee going cold. Ask whose dawn it is. She is the one not drinking hers.',
  },
  'yarrow-dawnrail-cart': {
    name: 'the Rail Cart', sign: 'COFFEE 0.15 · STARCH BUN 0.20', area: 'yarrow-dawnrail', kind: 'counter', sub: 'the dawn rail',
    blurb: 'Coffee and buns along the rail. A CUP LET GO AT THE RAIL LANDS THREE CENTIMETRES ANTI. PLEASE DO NOT PROVE IT WITH COFFEE.',
  },
  'yarrow-aurelie-bench': {
    name: "Aurelie's bench", sign: 'AT THE BENCH · KNOCK TWICE', area: 'city', kind: 'room', sub: 'Taught Rise · the Old Benches', keeper: 'aurelie',
    blurb: 'A bench under the window with a cloth over it, a framed tag of her own first try, a cane rack, and the tools Tamsin does not yet know she will inherit.',
  },
});
