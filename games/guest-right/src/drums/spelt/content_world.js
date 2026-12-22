// Spelt's people, places and sayings (shapes as in ARCHITECTURE.md "Content data"), from content/drums/spelt.md.
// Spelt is the one drum the player is not a guest in: they are home. CAST is section 9's six, the aunts and readers the
// design names, and the keeper of Larkgarth's crock hall. PLACES are the kinds of place every block has, in Spelt's
// voice, plus a record for the station, the home block, each centre, each new lot kind and court middle, the Hollow and
// the five landmarks, so later builders have their ids (KEYS.md). Lines in capitals are slates and boards.

export const CAST = {
  pell: {
    name: 'Pell', short: 'Pell', age: 72, role: 'baker of the raft loaf',
    line: 'Bakes sixty raft loaves a night against three thousand of the other, keeps the Crock Room and the mother, and has turned down a High-deck flat forty-one times. Low-deck born, enormous, floury.',
    look: { build: 'broad', height: 1.94, skin: '#8a5a3c', hair: '#e8e4dc', hairStyle: 'cropped', top: '#efece4', lining: '#d9b86a', bottom: '#231a10', apron: '#231a10', accent: 'apron' },
    voice: { pitch: 0.78, speed: 0.92, timbre: 'warm' },
    home: null, from: 'over the bakehouse, deck 18', work: 'spelt-crockroom',
  },
  halla: {
    name: 'Halla', short: 'Halla', age: 49, role: 'your mother, a nurse at the Larkgarth clinic',
    line: 'Works the day shift at the Larkgarth clinic, 05:00 to 13:00, and holds her grandmother\'s place, flat 4-11. Pinned every card you sent, one at a time.',
    look: { build: 'medium', height: 1.64, skin: '#c08a62', hair: '#3b2a20', hairStyle: 'bun', top: '#8f9a6a', lining: '#2e3a4f', bottom: '#2e3a4f', accent: 'spectacles' },
    voice: { pitch: 1.02, speed: 0.96, timbre: 'warm' },
    home: 'spelt-flat', from: 'Larkgarth, deck 43', work: 'spelt-flat',
  },
  brisa: {
    name: 'Brisa Achterberg', short: 'Brisa', age: 61, role: 'your aunt, a compositor at the Long Press',
    line: 'Stood at your naming. Has set type at the Long Press for forty-three years and never went wandering, because somebody had to set the type. Tired of bread.',
    look: { build: 'slight', height: 1.70, skin: '#e2b48e', hair: '#b8b2aa', hairStyle: 'short', top: '#6f8fb3', lining: '#5e3b45', bottom: '#1c1d22', apron: '#1c1d22', accent: 'apron' },
    voice: { pitch: 1.0, speed: 1.08, timbre: 'clear' },
    home: null, from: 'Galleyhurst, a Press quarter', work: 'spelt-press-types',
  },
  dov: {
    name: 'Dov Nwosu', short: 'Dov', age: 21, role: 'apprentice baker at Pell\'s, oven 9',
    line: 'Went to Washday School with you and meant to go wandering the year after. Then Pell said the bench was free. Two years at oven 9.',
    look: { build: 'medium', height: 1.78, skin: '#5a3a28', hair: '#151010', hairStyle: 'cap', top: '#efece4', lining: '#7d5630', bottom: '#d6cfc0', apron: '#efece4', accent: 'apron' },
    voice: { pitch: 0.94, speed: 0.9, timbre: 'soft' },
    home: null, from: 'Couchebury, next to Larkgarth, deck 41', work: 'spelt-bakehouse-ovens',
  },
  wenonah: {
    name: 'Wenonah Szabo', short: 'Wenonah', age: 97, role: 'stake clerk and seed steward',
    line: 'Taught every Washday School class of eights to sow for forty years, yours among them. Keeps the stake clerk\'s table at the threshing yard and a shelf of the Seed Stair.',
    look: { build: 'elder', height: 1.55, skin: '#4a3020', hair: '#efe9e0', hairStyle: 'tied', top: '#8f9a6a', lining: '#d9b86a', bottom: '#5e5640', accent: 'shawl' },
    voice: { pitch: 0.96, speed: 0.82, timbre: 'gravel' },
    home: null, from: 'Stookfield, a Seed Rows quarter, deck 344', work: 'spelt-loaf-yard',
  },
  isaura: {
    name: 'Isaura Fonoti', short: 'Isaura', age: 44, role: 'flute teacher and band leader at the late hall',
    line: 'Came from Sorrel at twenty-four to marry and stayed. Taught you flute on Saturday mornings when you were eight, and thinks Spelt\'s hour is a punishment someone forgot to lift.',
    look: { build: 'medium', height: 1.72, skin: '#7a4e36', hair: '#2a1a14', hairStyle: 'long', top: '#2e3a4f', lining: '#d9b86a', bottom: '#5e3b45', accent: 'kerchief' },
    voice: { pitch: 1.04, speed: 1.0, timbre: 'bright' },
    home: null, from: 'Lamplate, a Late Clock quarter, deck 47', work: 'spelt-latehall-lamplate',
  },
  corin: {
    name: 'Corin Lomas', short: 'Corin', age: 70, role: 'your aunt, of Lomas\'s hatch',
    line: 'One of the aunts at your naming. Her family keeps the hatch on the corner of Larkgarth, and she has handed you a loaf through it since you could reach the sill.',
    look: { build: 'broad', height: 1.6, skin: '#a8754f', hair: '#d8d2c8', hairStyle: 'bun', top: '#d6cfc0', lining: '#7d5630', bottom: '#2e3a4f', apron: '#efece4', accent: 'apron' },
    voice: { pitch: 0.98, speed: 1.04, timbre: 'warm' },
    home: null, from: 'Larkgarth', work: 'spelt-lomas-hatch',
  },
  edda: {
    name: 'Edda Wanjiru', short: 'Edda', age: 58, role: 'your aunt, a teacher at Washday School',
    line: 'One of the aunts at your naming, who teaches at Washday School and reads every card from the road aloud at the card room, whether or not it was sent to her.',
    look: { build: 'medium', height: 1.68, skin: '#5e3e2c', hair: '#2a201a', hairStyle: 'scarf', top: '#8f9a6a', lining: '#d9b86a', bottom: '#2e3a4f', accent: 'satchel' },
    voice: { pitch: 1.06, speed: 1.06, timbre: 'clear' },
    home: null, from: 'Washday', work: 'spelt-cardroom',
  },
  ulla: {
    name: 'Ulla Prakash', short: 'Ulla', age: 66, role: 'crock keeper at Pell\'s',
    line: 'Feeds the shelves of the Crock Room from ten till one, a spoon of flour and a spoon of water to every crock, and knows which drum each card says and which it is.',
    look: { build: 'slight', height: 1.6, skin: '#9a6a48', hair: '#8a8178', hairStyle: 'tied', top: '#efece4', lining: '#e9b979', bottom: '#7d5630', apron: '#231a10', accent: 'apron' },
    voice: { pitch: 1.0, speed: 0.86, timbre: 'soft' },
    home: null, from: 'Ovenside', work: 'spelt-crockroom',
  },
  femke: {
    name: 'Femke Uribe', short: 'Femke', age: 52, role: 'reader at the Spoon Bench',
    line: 'Reads the spoons at the Spoon Bench in the Keel, two days each, three if they are interesting. Everything that comes through the Gate alive comes past her bench.',
    look: { build: 'medium', height: 1.7, skin: '#d4a684', hair: '#5a4a3c', hairStyle: 'short', top: '#efece4', lining: '#6f8fb3', bottom: '#2e3a4f', accent: 'spectacles' },
    voice: { pitch: 1.0, speed: 0.9, timbre: 'clear' },
    home: null, from: 'the Settles', work: 'spelt-spoonbench',
  },
  tobin: {
    name: 'Tobin Quaye', short: 'Tobin', age: 23, role: 'young reader at the Spoon Bench',
    line: 'Came home from his own wander year in the spring and took a stool at the Spoon Bench. Still wears his road boots on Fridays.',
    look: { build: 'slight', height: 1.82, skin: '#6a442e', hair: '#1a1410', hairStyle: 'short', top: '#d6cfc0', lining: '#d9b86a', bottom: '#2e3a4f', accent: 'satchel' },
    voice: { pitch: 0.96, speed: 1.1, timbre: 'bright' },
    home: null, from: 'Kettlefold, a Settles quarter', work: 'spelt-spoonbench',
  },
  xochi: {
    name: 'Xochi Lomas', short: 'Xochi', age: 8, role: 'a child of Washday School, who sowed row 7 this year',
    line: 'Eight this year, and sowed row 7 under stake 41,066, straighter than you did. Corin\'s great-niece.',
    look: { build: 'child', height: 1.26, skin: '#a8754f', hair: '#2a1c14', hairStyle: 'tied', top: '#d9b86a', lining: '#8f9a6a', bottom: '#8f9a6a' },
    voice: { pitch: 1.5, speed: 1.15, timbre: 'bright' },
    home: null, from: 'Larkgarth', work: null,
  },
  ysolde: {
    name: 'Ysolde Kalnins', short: 'Ysolde', age: 63, role: 'keeper of the Larkgarth crock hall',
    line: 'Keeps the Larkgarth crock hall: the free Mill table, the bread board, and 1,012 crocks on the wall. Has watched you feed yours on the way to school.',
    look: { build: 'broad', height: 1.66, skin: '#e0b896', hair: '#8a8178', hairStyle: 'bun', top: '#d6cfc0', lining: '#8f9a6a', bottom: '#2e3a4f', apron: '#b9a58a', accent: 'apron' },
    voice: { pitch: 0.98, speed: 1.0, timbre: 'warm' },
    home: null, from: 'Larkgarth', work: 'spelt-larkgarth-hall',
  },
};

// area: 'station', 'city', 'hollow', or a landmark's region id (so its talk can be tagged by it). kind as the people sim reads it.
export const PLACES = {
  // ---- the kinds of place every generated block has (src/content/base.js ids, said Spelt's way)
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Spelt · runs spinward',
    blurb: "A block's avenue, running spinward and climbing ahead of you. In Ovenside it is lit at full from half past one for the bakers, and every second front is a hatch.",
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Spelt · runs along the axis',
    blurb: "A block's street, running along the axis, level as far as you can see. A bread bag on a hook by a door, a slate with the household's week, road boots with somebody else's mending.",
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Spelt',
    blurb: "Where a block's avenue and street cross, open through its decks and lit like an overcast day from half past four. A court plot of barley, a warm stone bench, or a clock with two faces.",
  },
  'city-hall': {
    name: 'a crock hall', sign: '', area: 'city', kind: 'hall', sub: 'Spelt · the Mill table is free',
    blurb: "The block's free Mill table, three meals a day under lids, and along the back wall the crock wall: a shelf for every household's starter, carded, fed and registered. Bread you buy from the hatch.",
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Spelt',
    blurb: "One of a block's shops, kept by somebody who lives within a hundred metres of it. If it is the hatch, the lamp over it says whether there is bread.",
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Spelt',
    blurb: 'One of the rooms a block keeps for itself: a clinic, an office, a laundry at the night price, a card room where the cards from the road are read aloud at seven.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Spelt · cabs and stairs',
    blurb: "A lift core's lobby, one every hundred metres. Up to the plots or down to the ovens, and at half past four it is both.",
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Spelt',
    blurb: 'The large room a block is known for: a bakery of ten ovens, a printworks, a proving room, a late hall, a seed room, a school.',
  },

  // ---- the station ring (section 8; the design's Station Ring Five, which this game puts at Ring Two)
  station: {
    name: 'the glide platform', sign: 'STATION RING TWO', area: 'station', kind: 'platform', sub: 'Spelt · deck 1 · the rim',
    blurb: "The rim deck at a full g, where the glide cars and the slow line's capsules come in. Spelt's quay lights are grain gold, and before half past four the ring is lit low.",
  },
  'station-lobby': {
    name: 'the cab lobby', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'the station ring · cab berths',
    blurb: 'The cab berths behind the platform. Larkgarth is straight up: Lark Brae, deck 43, flat 4-11.',
  },
  'spelt-sincetwo': {
    name: 'the Since Two Board', sign: 'SPELT · LEAVE A SPOON.', area: 'station', kind: 'hall', sub: 'the station ring · down the middle of the platform',
    blurb: "Black slate in before-dawn frames with crumb lettering, after Pell's slate. SINCE TWO climbs all morning, and HOME TODAY ticks up by one whenever somebody signs the home book.",
  },
  'spelt-spoondesk': {
    name: 'the Spoon Desk', sign: 'SPOON DESK', area: 'station', kind: 'desk', sub: 'the station ring · two windows',
    blurb: 'A long counter under a crust-coloured board. One window gives guests three nights and a map with Pell\'s on it; the other, under a card that says HOME, gives a home book to sign.',
  },
  'spelt-counter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'counter', sub: 'the station ring · the first pier',
    blurb: "A booth in crust and peel ash. Malty Mill broth, free, with a crust of yesterday's night loaf to dip. You dip it. Everybody from here knows you dip it.",
  },
  'spelt-gate': {
    name: 'the Gate', sign: 'THE GATE', area: 'station', kind: 'room', sub: 'the station ring · off the inbound platform',
    blurb: 'A long room of clean benches and a sequencer bay. Anything alive that comes into Spelt is read here first: every spoon, every crock. Through the Gate first. Then the library. Then the mother.',
  },

  // ---- the home block (section 8): Larkgarth, a Settles block in Washday
  'spelt-larkgarth-hall': {
    name: 'the Larkgarth crock hall', sign: 'LARKGARTH CROCK HALL', area: 'city', kind: 'hall', sub: 'Larkgarth · Lark Brae · the Mill table is free', keeper: 'ysolde',
    blurb: "Two tables of fourteen to a bay, the bread board stocked from Lomas's hatch, and 1,012 crocks on the wall. Flat 4-11's is on the third shelf: line 7,402,118, begun 212 years ago on deck 61, fed today.",
  },
  'spelt-flat': {
    name: 'flat 4-11, Larkgarth', sign: '4-11', area: 'city', kind: 'flat', sub: 'Larkgarth · deck 43 · home', keeper: 'halla',
    blurb: "Halla's place, which was her grandmother's: 78 square metres, three rooms and a kitchen, no windows, a kettle that has been on since you were born, more or less.",
  },
  'spelt-room': {
    name: 'your room', sign: '', area: 'city', kind: 'flat', sub: 'flat 4-11 · nine square metres',
    blurb: 'Your bed, made. Halla\'s loom under a cloth at the foot of it. The small glazed crock you were given at eight, washed. A stake card in a child\'s hand, "41,066 · row 7 · emmer · mine". A map of the rows with a thread round all of Merrow and back. Your school jumper, folded, too small. On the door: "Room of a wanderer. Kept. Mostly."',
  },
  'spelt-lomas-hatch': {
    name: "Lomas's hatch", sign: "LOMAS'S", area: 'city', kind: 'shop', sub: 'Larkgarth · the corner · bread from 04:30', keeper: 'corin',
    blurb: 'The hatch on the corner of Lark Brae and Couche Drill, with its lamp lit while there is bread. Night loaf 1.00, sour 1.10, bun 0.25, and yesterday\'s heels at the back door after ten.',
  },

  // ---- the centres (section 5)
  'spelt-crockhall': {
    name: 'a crock hall', sign: 'CROCK HALL', area: 'city', kind: 'hall', sub: 'the Mill table is free · bread from the hatch',
    blurb: "The block's free Mill table under lids, a bread board with the morning's loaves cut to order, and the crock wall: peel ash shelves five high, a glazed crock every 25 cm, each with its card. Children feed theirs at half past seven.",
  },
  'spelt-ovenhall': {
    name: 'an oven hall', sign: 'OVEN HALL', area: 'city', kind: 'hall', sub: 'Ovenside · the Mill table from 04:00 · the commons ovens',
    blurb: 'The Mill table from four for the bakers coming off and the crews coming home, and at one end six commons ovens anyone in the block may book for a night. Half of Spelt has never baked at home; this is where the other half does it.',
  },

  // ---- the new lot kinds (section 5): zones a later builder gives these place ids
  'spelt-nightbake': {
    name: 'a bakery', sign: 'SINCE TWO', area: 'city', kind: 'room', sub: 'the block\'s night bake · 02:00 to 09:00',
    blurb: "Sacks marked Mill starch and Vat gluten, four shaping benches, and a bank of ten deck ovens against a tile wall. About a thousand loaves a night, out through the hatch at half past four. Most bakeries are this, not Pell's.",
  },
  'spelt-printworks': {
    name: 'a printworks', sign: 'PRESS', area: 'city', kind: 'room', sub: 'a Press block · every sheet remade',
    blurb: 'A paper line the length of the room, always along the axis: pulp vat, wire, presses, felts, reel. Type cases, a binding bench, a proof table under bright lamps, and bundles of returned books by the door for the vat.',
  },
  'spelt-latehall': {
    name: 'a late hall', sign: 'LATE HALL', area: 'city', kind: 'hall', sub: 'a Late Clock block · supper 21:00 and 22:30',
    blurb: 'Felt-hung in rye dusk, a small stage on the long side, tables on one half and planks on the other. Late supper, a band from ten, dancing on Saturdays till the lamps go down at midnight, ours.',
  },
  'spelt-proving': {
    name: 'a proving room', sign: 'PROVING', area: 'city', kind: 'room', sub: '27 degrees · keep both doors shut',
    blurb: "A dim warm room between two doors, racks of shaped loaves under cloth along the axis, the loop's pipes ticking under a grille. Households leave their own tins with a ticket by eight.",
  },
  'spelt-seedroom': {
    name: 'a seed room', sign: 'SEED ROOM', area: 'city', kind: 'room', sub: 'a Seed Rows block · count twice, write once',
    blurb: 'A long cool room of jars under stake numbers, a germination bench of trays, a hundred seeds to a tray, brass scales and a winnowing sieve on the wall.',
  },
  'spelt-cardroom': {
    name: 'a card room', sign: 'CARD ROOM', area: 'city', kind: 'room', sub: 'cards from the road · read aloud at 19:00',
    blurb: "A long wall of cork with a strip for every wanderer out, a painted map of the rows with a thread to each of them, a lectern, and a box of hand lamps for homecomings.",
  },
  'spelt-dayrest': {
    name: 'a day rest', sign: 'DAY REST', area: 'city', kind: 'room', sub: 'twelve bunks · whisper',
    blurb: 'A dark felt room of bunks with curtains, where bakers and night crews sleep through the afternoon when home is too loud. Free; book on the door.',
  },
  'spelt-hatch': {
    name: 'a hatch', sign: 'HATCH', area: 'city', kind: 'shop', sub: 'bread while the lamp is lit',
    blurb: "The block's bread shop: a hatch in the front with a lamp over it, racks of loaves under cloth behind, a slate of prices and a bell rung once at half past four.",
  },
  'spelt-paperworks': {
    name: 'a paperworks', sign: 'PAPERWORKS', area: 'city', kind: 'shop', sub: 'remade paper · cards for the road',
    blurb: "Drawers of paper by weight and by how many books it has been, a rack of printed cards of Spelt for a card home, pencil stubs free, and a whole pencil for people with something to say.",
  },
  'spelt-stakes': {
    name: 'a stake shop', sign: 'STAKES', area: 'city', kind: 'shop', sub: 'sickles lent · stakes for the eights',
    blurb: "Sickles in canvas sleeves on pegs, a bench where the keeper sets edges, a basket of knee pads, and a rack of stakes painted grain gold with an oat green band, numbered on the bottom.",
  },

  'spelt-bootroom': {
    name: 'the Boot Room', sign: 'THE BOOT ROOM', area: 'city', kind: 'room', sub: 'Latchgate · deck 118 · 0.84 g',
    blurb: 'A house for people who did not go. The Short Road is a wander year that never leaves the drum: three nights in a block where you know nobody, then on to another. A map with a pin for every block, 1,206 spoons, and no bread.',
  },

  // ---- court middles (section 5)
  'spelt-stakeplot': {
    name: 'a court plot', sign: 'COURT PLOT', area: 'city', kind: 'atrium', sub: 'barley · first ear to the youngest child',
    blurb: 'A raised bed three metres by four on stone legs, sown with barley, under a lamp on a brass arm that brings the court up to full noon for six hours. Each row has a small stake with a child\'s number.',
  },
  'spelt-ovenstone': {
    name: 'an oven stone', sign: 'WARM FROM THE LOOP. FREE. SIT.', area: 'city', kind: 'atrium', sub: 'bakers before ten · everyone after',
    blurb: "A long stone bench with the loop's return pipe running through it, warm all day for nothing. Bakers sit on it at nine before bed; the elders at every other hour.",
  },
  'spelt-lateclock': {
    name: 'a late clock', sign: 'YOUR FACE IS ON THIS SIDE', area: 'city', kind: 'atrium', sub: 'two faces · three hours apart',
    blurb: "A clock on a pillar with two faces back to back: the drum's hours, with 04:30 in amber, and the block's, with 07:30 in rye dusk.",
  },
  'spelt-lampup': {
    name: 'a lamp-up board', sign: '04:30', area: 'city', kind: 'atrium', sub: 'lit when the lamps come up',
    blurb: 'A plain amber board over the court that reads 04:30 and lights when the lamps come up, so that anyone awake knows the day has started, and anyone asleep can go on being asleep.',
  },

  // ---- the Hollow and the landmarks (sections 6 and 7)
  hollow: {
    name: 'the trial plots', sign: 'PLOT TURN', area: 'hollow', kind: 'hollow', sub: 'the Hollow · under the sunline · harvest',
    blurb: 'Thousands of small plots in strips and squares between lamplit walks, each its own stand of wheat, barley, oats, spelt or rye under a numbered stake, with a lake and its orchard in the middle. A field, and the lawn petition keeps losing.',
  },
  'spelt-bakehouse': {
    name: "Pell's", sign: "PELL'S", area: 'spelt-bakehouse', kind: 'hall', sub: "the Baker's Arcade · Ovenside · deck 17 · Ring Five", keeper: 'pell',
    blurb: 'A bakehouse sixteen metres wide and forty deep: a dozen benches, sixteen deck ovens of three decks each, and through an arch at the far end the Crock Room. Over the arch: LEAVE A SPOON.',
  },
  'spelt-bakehouse-arcade': {
    name: "the Baker's Arcade", sign: "THE BAKER'S ARCADE", area: 'spelt-bakehouse', kind: 'street', sub: 'Ovenside · deck 17',
    blurb: 'Every second front a bakery with its door open from half past four, and over the street a plain amber board that reads 04:30. The night crews walk home down it the other way, anti, with loaves under their arms.',
  },
  'spelt-bakehouse-hatch': {
    name: "Pell's hatch", sign: 'HATCH', area: 'spelt-bakehouse', kind: 'shop', sub: "Pell's · the front",
    blurb: 'The hatch in Pell\'s front, where a baker hands loaves to the night crews under cloths. Night loaf 1.00 · Sour loaf 1.10 · Bun 0.25.',
  },
  'spelt-bakehouse-ovens': {
    name: 'the bakehouse', sign: 'SINCE TWO', area: 'spelt-bakehouse', kind: 'room', sub: "Pell's · sixteen ovens", keeper: 'dov',
    blurb: 'Sixteen ovens glowing behind their doors, sacks of Mill starch and vat gluten, and the slate: Night loaf 2,400 · Sour loaf 900 · Raft loaf 60. Doors shut between loads. Heat is kays.',
  },
  'spelt-crockroom': {
    name: 'the Crock Room', sign: 'LEAVE A SPOON.', area: 'spelt-bakehouse', kind: 'hall', sub: "Pell's · two decks tall", keeper: 'ulla',
    blurb: "Three walls of crocks rising two decks in every glaze, each under a card with its drum and its row, and in the middle the year's mother in a crock the size of a barrel, with its tally slate. A table For the Gate, and a table Back from the library.",
  },
  'spelt-blend': {
    name: 'the Blend', sign: 'THE BLEND', area: 'spelt-blend', kind: 'hall', sub: 'the Keel · decks 5 to 9 · Ring Five',
    blurb: 'Forty white blending towers in four rows, twenty metres tall, going away round the curve, the starch and gluten lines on gantries at their heads and the night\'s carts filling white below. Every chute is set a little off plumb.',
  },
  'spelt-blend-gantry': {
    name: 'the gantry', sign: 'GANTRY · 01:00 AND 15:00', area: 'spelt-blend', kind: 'hall', sub: 'the Blend · tower row one',
    blurb: 'A walk over the heads of the towers, where a starch valve opens and a column of flour drops twenty metres into the dark and lands a metre and a half anti.',
  },
  'spelt-blend-carts': {
    name: 'the cart floor', sign: 'CART FLOOR', area: 'spelt-blend', kind: 'hall', sub: 'the Blend · 400 kg carts',
    blurb: 'Where the flour goes into carts of 400 kilograms, sealed and rolled into cab berths, every bakery in Spelt filled by half past one.',
  },
  'spelt-blend-board': {
    name: 'the Board corner', sign: 'TONIGHT', area: 'spelt-blend', kind: 'hall', sub: 'the Blend',
    blurb: 'A wall of lights, one for every bakery\'s order tonight. TONIGHT · orders 69,840 bakeries · flour 34,600 t · carts 86,500 · up by 01:30 · late 0.',
  },
  'spelt-spoonbench': {
    name: 'the Spoon Bench', sign: 'SPOONS', area: 'spelt-blend', kind: 'room', sub: 'the Keel · 06:00 to 14:00 · the strain library', keeper: 'femke',
    blurb: "The strain library's reading room for starters, glazed into the Blend: clean benches, a sequencer bay, a cold cabinet of spoons in numbered vials, and a slow printer that types each read on a card. Half the spoons are lies. We read the half.",
  },
  'spelt-press': {
    name: 'the Long Press', sign: 'THE LONG PRESS', area: 'spelt-press', kind: 'hall', sub: 'Galleyhurst · decks 120 to 122 · Ring Four',
    blurb: "Spelt's oldest press: one hall 140 metres along the axis, a white web running dead level the whole length of it, presses thumping in turn, and four thousand sheets hanging from the gallery lines like washing.",
  },
  'spelt-press-vat': {
    name: 'the pulp vat', sign: 'PULP', area: 'spelt-press', kind: 'room', sub: 'the Long Press · the pulp end',
    blurb: 'Where returned books are slit, soaked and beaten, and the papermaker lifts a new sheet on a mould every few seconds. Every sheet in the hall has been a book before.',
  },
  'spelt-press-gallery': {
    name: 'the drying gallery', sign: 'DO NOT DROP A SHEET', area: 'spelt-press', kind: 'hall', sub: 'the Long Press · six metres up',
    blurb: 'A plank walk among the hanging sheets. A sheet dropped from here falls six metres and lands 28 centimetres anti, on somebody\'s wet proof.',
  },
  'spelt-press-types': {
    name: 'the type room', sign: 'TYPE ROOM', area: 'spelt-press', kind: 'room', sub: 'the Long Press · the back end', keeper: 'brisa',
    blurb: "Type cases to the ceiling and compositors at the frames, setting this year's mother list for Pell at cost, with three blank lines at the bottom because he always finds three more.",
  },
  'spelt-press-return': {
    name: 'the Return Room', sign: 'RETURN ROOM', area: 'spelt-press', kind: 'room', sub: 'the Long Press · the front end',
    blurb: 'Shelves of books back from every row, waiting for the vat. Any of them may be taken home by whoever first reads its first page aloud to the room. Otherwise it goes to the vat on Friday.',
  },
  'spelt-loaf': {
    name: 'the trial plots at harvest', sign: 'HARVEST', area: 'spelt-loaf', kind: 'hollow', sub: 'the Hollow floor · 0.5 g',
    blurb: 'The plots in strips and squares running away along the axis, each its own stand under a numbered stake, and overhead the same quilt wrapped right round in every shade of crust, the reaping nearly done on one side and hardly begun on the other.',
  },
  'spelt-loaf-yard': {
    name: 'the threshing yard', sign: 'THRESHING YARD', area: 'spelt-loaf', kind: 'hollow', sub: 'the trial plots · plot block 13', keeper: 'wenonah',
    blurb: 'Forty metres square and paved, with a roofed threshing floor, a shed of sickles, the stake clerk\'s table, and two winnowers letting the chaff fall slowly away.',
  },
  'spelt-loaf-line': {
    name: 'the reaping line', sign: '', area: 'spelt-loaf', kind: 'hollow', sub: 'the trial plots · 05:00 to 12:00',
    blurb: 'About sixty reapers across a plot block, sickles going, binders tying sheaves behind them, stooks in rows, and somebody singing low. Sleeve on, cut low, lay it in your arm, pass it back.',
  },
  'spelt-loaf-bakehouse': {
    name: 'the bakehouse by the lake', sign: 'SPOONS IN · HEELS OUT', area: 'spelt-loaf', kind: 'hall', sub: 'the lake park · the front shore',
    blurb: "A long bakehouse with five doors on the lake side, each on a bank of ovens, racks of raft-loaf heels, and a queue of wanderers with spoons. The crates go down to the Crock Room at noon, through the Gate.",
  },
  'spelt-loaf-orchard': {
    name: 'the lake orchard', sign: '', area: 'spelt-loaf', kind: 'hollow', sub: 'the lake park',
    blurb: 'Apples and pears in rows round the lake, hand-pollinated with brushes, and a bench under the first apple tree. The apples are for weddings. Rest anyway.',
  },
  'spelt-seeds': {
    name: 'the Seed Stair', sign: 'THE SEED STAIR', area: 'spelt-seeds', kind: 'terrace', sub: 'the front wall · the Quarter · 0.25 g',
    blurb: 'A gallery cut into a terrace of the front wall, 160 metres round its curve, its open side a rail over the whole Hollow, and behind it three jar halls of seed going back into the wall.',
  },
  'spelt-seeds-rail': {
    name: 'the rail', sign: 'THE PLOTS', area: 'spelt-seeds', kind: 'terrace', sub: 'the Seed Stair',
    blurb: 'Benches and a long brass plan of the plot blocks. Below, the near floor 750 metres down; across, the far floor 750 metres up; ahead along the axis, the sunline.',
  },
  'spelt-seeds-jars': {
    name: 'the stake jars', sign: 'STAKE JARS', area: 'spelt-seeds', kind: 'room', sub: 'the Seed Stair · the jar halls',
    blurb: 'Every stake\'s seed for the last twelve years, 1.07 million small jars by year and number. Give the steward a number and a jar comes back with twenty children on its card.',
  },
  'spelt-seeds-lines': {
    name: 'the line walls', sign: 'LINES OF GRAIN', area: 'spelt-seeds', kind: 'room', sub: 'the Seed Stair · the jar halls',
    blurb: 'Every grain line Spelt keeps, about 9,400 of them, three jars each: one here, one in the strain library, one sent along the row.',
  },
  'spelt-seeds-terrace': {
    name: 'the germination terrace', sign: '', area: 'spelt-seeds', kind: 'terrace', sub: 'the Seed Stair · outside',
    blurb: "Trays of seed under the Quarter's light, and children on a school visit learning to stop: walk, walk, plant both feet, lean back. Again.",
  },
  'spelt-latehall-lamplate': {
    name: 'the late hall, Lamplate', sign: 'LATE HALL', area: 'city', kind: 'hall', sub: 'Lamplate · a Late Clock quarter · band from 22:00', keeper: 'isaura',
    blurb: 'The late hall where Isaura Fonoti\'s band plays from ten, supper is yesterday\'s loaf toasted, and the cloakroom slate reads: Asleep till 07:30? So are we.',
  },
};

// Things found (section 10). place is the id a builder zones; where is its name.
export const DISCOVERIES = {
  'spelt-under-two': { title: 'Under two per cent', text: 'Pell bakes sixty raft loaves a night against 2,400 night loaves and 900 sour: 1.8% of the night. The famous loaf is a small part of one bakery\'s work.', where: "Pell's slate", place: 'spelt-bakehouse-ovens', hint: "Read the slate at Pell's, after two." },
  'spelt-lamps-430': { title: 'Lamps at half past four', text: "Spelt's lamps come up at 04:30, two hours before Sorrel's, over twenty minutes, warm and then white. Grain Row says Spelt's day starts so early it meets the last one coming home.", where: "the Baker's Arcade at 04:30", place: 'spelt-bakehouse-arcade', hint: 'Be on the Arcade when the sign lights.' },
  'spelt-no-grain': { title: 'The bread has no grain in it', text: 'A night loaf is Mill starch and vat gluten, like bread anywhere in the Shade. Grain is kept for ritual, and Spelt grows it in its Hollow.', where: "a sack at Pell's or the Blend", place: 'spelt-blend', hint: 'Read a sack.' },
  'spelt-loaf-heat': { title: "A loaf's heat", text: "Baking a 0.8 kg loaf takes about 0.1 kWh of heat, and about 0.2 with the oven's losses. The whole drum's night of baking is a third of one percent of the hull's heat.", where: 'the commons ovens of an oven hall', place: 'spelt-ovenhall', hint: 'Read the chalk under the oven rule.' },
  'spelt-heat-kays': { title: 'Heat is kays', text: 'Every oven door left open lets out heat the drum pays for twice: once to make it and once to carry it to the radiators.', where: "Pell's oven notice", place: 'spelt-bakehouse-ovens', hint: 'Doors shut between loads.' },
  'spelt-chutes-lean': { title: 'The chutes lean', text: 'Flour let go 20 m up a blending tower lands 1.55 m anti, so every chute is set 1.55 m spinward of its cart.', where: 'the Blend', place: 'spelt-blend-gantry', hint: 'Walk the gantry.' },
  'spelt-carts-core': { title: 'Seventeen carts a core', text: "The night's flour is about 34,600 tonnes, in 86,500 carts, up the lift cores between 22:00 and 01:30: about seventeen carts for every core in the drum.", where: "the Blend's Board corner", place: 'spelt-blend-board', hint: 'Read the Board.' },
  'spelt-gate-first': { title: 'Through the Gate first', text: 'Every spoon goes through the Gate, then the strain library, then the mother, because in a drum a phage is a famine.', where: "the arch at Pell's", place: 'spelt-crockroom', hint: 'Read the notice at the arch.' },
  'spelt-half-lies': { title: 'Half the spoons are lies', text: "Pell says half the spoons wanderers leave are not from the drum they say. Marit Vell's was Lovage's, called Chervil. He took it.", where: 'the Crock Room', place: 'spelt-crockroom', hint: 'Find the card that says Chervil.' },
  'spelt-two-heels': { title: 'Two heels', text: 'A loaf has two heels. Spelt gives one to a wanderer leaving and the other to one coming home.', where: "Pell's door card", place: 'spelt-bakehouse', hint: 'Read the second card under the first.' },
  'spelt-crock-wall': { title: 'The crock wall', text: "Most households keep their starter in the block's crock hall, registered with the strain library, so a lost line can be found again one block away. A starter is an heirloom and a file.", where: 'a crock hall', place: 'spelt-crockhall', hint: "Read a crock's card." },
  'spelt-paper-line': { title: 'The paper line', text: 'The Press runs its paper along the axis. Run round the drum at 3 m/s, the web would weigh 4.2% more one way than the other.', where: 'the Long Press', place: 'spelt-press', hint: "Read the line's plate." },
  'spelt-five-books': { title: 'Five books before', text: "A book of 200 g is 5 kWh of new mass, so Spelt's books are lent and their paper remade. The average sheet has been four books.", where: 'the Long Press', place: 'spelt-press-vat', hint: 'Read a colophon.' },
  'spelt-reprieved': { title: 'Reprieved', text: 'Any book in the Return Room may be taken home by whoever reads its first page aloud to the room.', where: 'the Return Room', place: 'spelt-press-return', hint: 'Read to the room.' },
  'spelt-late-clock': { title: 'The late clock', text: 'A sixth of Spelt has voted, block by block, to bring its lamps up at 07:30. It costs three more hours of street lamps, about a hundredth of a kay a head.', where: 'a late clock in a court', place: 'spelt-lateclock', hint: 'Look at both faces.' },
  'spelt-yesterday': { title: "Yesterday's bread", text: "The Late Clock is asleep when the hatches open and buys yesterday's heels at ten for 0.05, and says it prefers them.", where: "a hatch's back door", place: 'spelt-hatch', hint: 'Knock at ten.' },
  'spelt-row-each': { title: 'A row each', text: "Every child of eight in Spelt sows one row in the Hollow's plots: twenty rows to a stake, 1,776,000 rows a year.", where: "the stake at any plot's corner", place: 'spelt-loaf', hint: 'Count down the rows.' },
  'spelt-296-blocks': { title: '296 blocks', text: 'The plots are 296 blocks of 300 plots each between lamplit walks, 32 round and 10 along, with the lake park in the middle.', where: 'the brass plan, the Seed Stair', place: 'spelt-seeds-rail', hint: 'Read the plan.' },
  'spelt-grain-falls': { title: 'Grain falls, chaff floats', text: 'Grain dropped 1.2 m from a sieve at half a g takes 0.7 s and lands 3 cm anti. Winnowing in the Hollow gives the chaff time to float off.', where: 'the threshing yard', place: 'spelt-loaf-yard', hint: 'Watch the winnowers.' },
  'spelt-wedding-handful': { title: 'A handful at a wedding', text: 'Spelt sends about four tonnes of grain a harvest out through the Gate to drums that ask for it, a handful at a time, for namings, weddings and Knotnight.', where: 'the seed tally', place: 'spelt-seedroom', hint: "Read the Seed Rows' tally." },
  'spelt-nine-thousand': { title: 'Nine thousand lines', text: 'The Seed Stair keeps about 9,400 lines of grain, three jars each: one there, one in the strain library, one sent along the row.', where: 'the line wall', place: 'spelt-seeds-lines', hint: 'Read the card on the wall.' },
  'spelt-quarter-g': { title: 'A quarter of a g', text: 'On the Seed Stair a jar knocked off a 1.5 m shelf takes over a second to fall and lands 6 cm anti. A jump of 2.4 m/s rises 1.17 m and comes down 17.5 cm spinward.', where: 'the Seed Stair', place: 'spelt-seeds', hint: 'Do not jump. Or do.' },
  'spelt-given-back': { title: 'Given back', text: "The guild offers High-deck flats first to bakers over ninety, and about nine in ten say no. The second draw gives them to anyone over ninety.", where: 'a Given-Back notice', place: 'city-court', hint: "Read the second draw's board." },
  'spelt-home-today': { title: 'Home today', text: "About 970,000 of Spelt's young go wandering each year, and about 2,658 come home on an ordinary day, each met at the ring by their table.", where: 'the Since Two Board', place: 'spelt-sincetwo', hint: 'Watch HOME TODAY when you sign.' },
};

// Terms for the journal (section 10's twelve customs, and the words a visitor or a wanderer home needs). Two sentences at most.
export const CUSTOMS = [
  { term: 'Leave a spoon', text: "Spelt's motto. A wanderer leaves a spoon of starter in Pell's Crock Room, and it goes into the year's mother after the Gate and the library." },
  { term: 'The heel for the road', text: 'Every wanderer leaving Pell\'s is given a heel of the raft loaf. A Spelt wanderer starts a crock from it on the first night out and feeds it in every drum.' },
  { term: 'The other heel', text: "A loaf has two heels. A Spelt wanderer coming home leaves a spoon of their year's crock in the mother, and is given the other heel." },
  { term: 'Hand lamps at lamp-dawn', text: "A wanderer coming home is met at the ring by their table and block with hand lamps. In Spelt lamp-dawn is 04:30, so the lamps are lit in the dark and switched off one by one as the drum's lamps come up." },
  { term: 'The homecoming breakfast', text: "On a wanderer's first morning home the block's crock hall serves a little of everything, and their table stands while they eat. It is meant kindly and is very hard to sit through." },
  { term: 'A crock at eight', text: "A child of eight is given a small glazed crock of the household's line, with the motto on the lid, and feeds it at the crock hall on the way to school." },
  { term: 'A row at eight', text: "Each child of eight sows one row in the Hollow's plots under a numbered stake, and the stake register keeps the number for life." },
  { term: 'Knock the bottom', text: 'A loaf is done when it sounds hollow under a knuckle. Spelt children knock on doors the same way and are told off for it.' },
  { term: 'Cloth on every loaf', text: 'Bread goes out of every hatch under a cloth, because the air takes its heat four times as fast. A bare loaf in the street says something about your upbringing.' },
  { term: 'One bell', text: 'A hatch rings its bell once at 04:30. Three bells is for a birth in the bakery\'s family, and the Late Clock forgives it.' },
  { term: 'The second draw', text: "High-deck flats the bakers' guild turns down are drawn again among everyone over ninety. Winners are given a cake by the guild, usually at two in the morning." },
  { term: 'What will you do now', text: 'Everyone asks a wanderer home this question, and it is polite to answer it differently to each of them.' },
  { term: 'The Since Two Board', text: "Spelt's numbers at every station ring, black slate after Pell's slate: loaves since two, people, the Margin, wanderers out and home today. SINCE TWO climbs all morning." },
  { term: 'The Margin', text: "The 2.5% of Spelt's shares, 5,000,000 of them, kept unused since a stop long ago ran past par and was kept. Its places are guest flats, refuge and homes lent out." },
  { term: 'Guest-right', text: 'Spelt lodges a stranger outright: three nights in a Margin flat, the Mill table free in any block, bread you buy, and an hour a day in the Hollow. A wanderer home counts as a guest in the Hollow for their first week, so they can see the plots whenever they like.' },
  { term: 'The late clock', text: 'A sixth of Spelt\'s blocks have voted to keep their lamps from 07:30 to midnight. They lose the petition to move the drum\'s lamps to 06:00 every Booking Day, and bring a band.' },
  { term: 'Plot turns', text: 'Each plot block in the Hollow is worked by the blocks of the decks under it in turn, 05:00 to 12:00. At harvest anyone may sign at a pavilion and take a turn.' },
  { term: 'The crock wall', text: "Three households in four keep their starter on their block's crock wall, carded and fed and registered with the strain library. If the library ever loses a line, it comes to the wall first." },
];

// Things the player is given or carries (section 9's thread; ids for the story's builder).
export const ITEMS = {
  'spelt-crock': { name: 'Your year', desc: "A small crock begun from Pell's heel on your first night out and fed in every drum since, a spoon of flour and a spoon of water. Through the Gate first. Then the library. Then the mother.", icon: 'crock' },
  'spelt-home-card': { name: 'A home card', desc: "Printed at the Press and given at the Spoon Desk's second window: HOME · twelve legs · the Hollow, any hour, seven days · leave a spoon at Pell's on the third night.", icon: 'card' },
  'spelt-loaf': { name: 'A night loaf', desc: "1.00 at a hatch, under a cloth, in your bread bag. It's lost half its warmth by the time you're round the corner. The air takes it.", icon: 'token' },
  'spelt-read-card': { name: 'A read card', desc: "Typed by the slow printer at the Spoon Bench: what your crock said it was, and what the readers found in it. It goes to Pell, who reads everyone everything.", icon: 'slip' },
  'spelt-reprieve': { name: 'A reprieved book', desc: 'Read aloud, first page, to the Return Room, and stamped REPRIEVED. It was going to the vat on Friday. Its paper has been several books already.', icon: 'book' },
  'spelt-row': { name: 'A pinch of emmer', desc: 'A pinch of emmer from your row of twelve years ago. No use to a starter. Wenonah says that is not what it is for.', icon: 'sprig' },
  'spelt-heel': { name: 'The other heel', desc: "Pell cut the last raft loaf of the night at both ends. One for the road, one for home, and you had the first. It tastes of here.", icon: 'token' },
  'spelt-paper-card': { name: 'A card from the paperworks', desc: 'A remade card, 0.03, for the card home. Fronts: the Crock Room, the trial plots at harvest, the lamp at 04:30, the Since Two Board. Write on it well; it was a grammar once.', icon: 'card' },
};

// Loading-screen lines (section 10's twelve, then how to play).
export const TIPS = [
  "Spelt's lamps come up at half past four. The night crews meet them on the way home.",
  "A night loaf is 1.00. A heel of yesterday's is 0.05 at the back door after ten.",
  'Through the Gate first. Then the strain library. Then the mother.',
  'Sixty raft loaves a night, against 3,300 others. Under two per cent.',
  'A loaf cools four times faster in heliox. Bread goes out under a cloth.',
  'Flour dropped from a bench at deck 17 lands a centimetre and a half anti. Bakers do not notice.',
  'A sixth of Spelt keeps the late clock, and loses the vote every year, and brings a band.',
  'Every child of eight sows one row in the Hollow. Twenty rows to a stake.',
  'The Press remakes every sheet. The average page you read here has been four books.',
  'The High decks are offered to bakers first. Nine in ten say no and go down at two.',
  'Grain is kept for ritual. The bread has none in it. The raft loaf has a handful.',
  'Where have you slept. Have you eaten. And now: what will you do now.',
  'W A S D to walk, Shift to run. E to use things and talk to people.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'Out is down. The middle is up.',
];
