// Sloe's people, places and sayings (shapes as in ARCHITECTURE.md "Content data"), from content/drums/sloe.md.
// CAST is section 9's six and the home block's cook; PLACES are the kinds of place every block has, in Sloe's voice,
// plus a record for each region's centre, each new lot kind, the station, the Hollow and the five landmarks, so later
// builders have their ids (KEYS.md). Lines in capitals are slates.

export const CAST = {
  aud: {
    name: 'Aud Brennan', short: 'Aud', age: 90, role: 'woodwarden',
    line: 'Keeps the oldest yews in the silent wood, sixty years without a word there. Turned brass in the Din for twelve years before that, and talks all morning at home.',
    look: { build: 'elder', height: 1.8, skin: '#8a6a52', hair: '#eeeee6', hairStyle: 'cropped', top: '#8a9a84', lining: '#2f3d36', bottom: '#3a4640', accent: 'satchel' },
    voice: { pitch: 0.9, speed: 0.82, timbre: 'warm' },
    home: 'sloe-audflat', work: 'sloe-wood-yews',
  },
  femke: {
    name: 'Femke Adjei', short: 'Femke', age: 44, role: 'keeper of the guest desk',
    line: 'Keeps the guest desk at the station ring: a lent slate, a stick of chalk, a key on a cord. Her block never signed anything; her sister\'s signed everything.',
    look: { build: 'broad', height: 1.58, skin: '#6b4a34', hair: '#1f1a17', hairStyle: 'tied', top: '#4a4f6b', lining: '#b0463a', bottom: '#2e3438', accent: 'spectacles' },
    voice: { pitch: 1.08, speed: 1.12, timbre: 'bright' },
    home: null, from: 'a block that never signed, by the station', work: 'station',
  },
  nkosi: {
    name: 'Nkosi Bellamy', short: 'Nkosi', age: 63, role: "conductor of the Din's band",
    line: "Conducts the forty horns of the Din every Friday from a box. CONDUCTOR 4 on the scores for eleven years. Thinks the Din is half of Sloe, not a hole in it.",
    look: { build: 'broad', height: 1.86, skin: '#4a3226', hair: '#9a9a92', hairStyle: 'bald', top: '#cf452c', lining: '#b8913a', bottom: '#1f2230', accent: 'kerchief' },
    voice: { pitch: 0.82, speed: 1.0, timbre: 'gravel' },
    home: null, from: 'Bellowside, by the Din', work: 'sloe-horns',
  },
  dilys: {
    name: 'Dilys Moyo', short: 'Dilys', age: 34, role: 'slate-framer, who started the petition',
    line: 'Frames slates in Linden Lees and started the petition for one talking ride. Her mother rakes; her father played trombone in the Din.',
    look: { build: 'slight', height: 1.62, skin: '#b08868', hair: '#4a4f6b', hairStyle: 'cropped', top: '#6b5a4b', lining: '#4a4f6b', bottom: '#3a3a34', apron: '#5f5044', accent: 'apron' },
    voice: { pitch: 1.04, speed: 0.92, timbre: 'clear' },
    home: null, from: 'Linden Lees', work: null,
  },
  pim: {
    name: 'Pim Moyo', short: 'Pim', age: 4, role: "Dilys's son",
    line: 'Four, and cannot write yet. In the Hollow he is in trouble for being four.',
    look: { build: 'child', height: 1.02, skin: '#b08868', hair: '#3a2a20', hairStyle: 'short', top: '#4a4f6b', lining: '#c9a23e', bottom: '#55624c' },
    voice: { pitch: 1.5, speed: 1.15, timbre: 'bright' },
    home: null, from: 'Linden Lees', work: null,
  },
  goran: {
    name: 'Goran Takeda', short: 'Goran', age: 58, role: 'pump-keeper',
    line: 'Keeps the night crew in the Pump Hall in the Keel: forty-eight pumps, and thirty-one years without a late gap. Nobody upstairs has ever thanked the water.',
    look: { build: 'broad', height: 1.74, skin: '#c49a78', hair: '#8f8a80', hairStyle: 'bald', top: '#2e3438', lining: '#b8913a', bottom: '#2e3438' },
    voice: { pitch: 0.78, speed: 0.9, timbre: 'gravel' },
    home: null, from: 'Pumpward, a night quarter', work: 'sloe-pumps',
  },
  yrsa: {
    name: 'Yrsa Salonen', short: 'Yrsa', age: 27, role: 'grit-raker of Hush',
    line: 'Rakes the grit in the wood at Hush, a different pattern every morning, and has the most beautiful hand in the block. Talks all evening.',
    look: { build: 'slight', height: 1.78, skin: '#e8cdb8', hair: '#e6dcc0', hairStyle: 'long', top: '#c9c4b4', lining: '#55624c', bottom: '#55624c' },
    voice: { pitch: 1.0, speed: 0.86, timbre: 'soft' },
    home: null, from: 'Hush', work: 'sloe-hush-wood',
  },
  carys: {
    name: 'Carys Oyama', short: 'Carys', age: 51, role: 'cook of the Rowanfall table',
    line: 'Cooks the Rowanfall table, a hall with a quiet end and a loud end. Same pie both ends, she says. Do not believe the other end.',
    look: { build: 'medium', height: 1.66, skin: '#a8754f', hair: '#2a1c14', hairStyle: 'bun', top: '#55624c', lining: '#4a4f6b', bottom: '#3a3a34', apron: '#cfc6b0', accent: 'apron' },
    voice: { pitch: 1.0, speed: 1.0, timbre: 'warm' },
    home: null, from: 'Rowanfall', work: 'sloe-rowanfall-table',
  },
};

// area: 'station', 'city', 'hollow', or a landmark's region id (so its talk can be tagged by it). kind as the people sim reads it.
export const PLACES = {
  // ---- the kinds of place every generated block has (src/content/base.js ids, said Sloe's way)
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Sloe · runs spinward',
    blurb: "A block's avenue, running spinward and curving up ahead of you. In a hushed quarter it is hung in felt and lit low; round the Din it is hung with bulbs.",
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Sloe · runs along the axis',
    blurb: "A block's street, running along the axis, level as far as you can see. Soft soles in pairs by the doors, a slate propped against a frame.",
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Sloe',
    blurb: "Where a block's avenue and street cross, open through its decks. In a hushed block it is a small dim wood of birches and raked grit; elsewhere tables, a bandstand, or the mill's orders board.",
  },
  'city-hall': {
    name: 'a hall', sign: '', area: 'city', kind: 'hall', sub: 'Sloe · guests eat free',
    blurb: "The hall at the front of a block's court, where any guest eats free. In a hushed block nobody says a word at it; in most others a felt drape gives it a quiet end and a talking end.",
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Sloe',
    blurb: "One of a block's shops, kept by somebody who lives within a hundred metres of it. In a hushed arcade it is hung in felt and you point.",
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Sloe',
    blurb: 'One of the rooms a block keeps for itself: a clinic, an office, a laundry, and in a hushed block a speaking room with two doors.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Sloe · cabs and stairs',
    blurb: "A lift core's lobby, one every hundred metres. A cab from any of them goes to any other, and the stair is not the wood: you may talk on it.",
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Sloe',
    blurb: 'The large room a block is known for: a school, a bath house, a small wood, a felt mill, a band hall, the catching-up rooms of the High.',
  },

  // ---- the station ring (section 8)
  station: {
    name: 'the glide platform', sign: 'STATION RING TWO', area: 'station', kind: 'platform', sub: 'Sloe · deck 1 · the rim',
    blurb: 'The rim deck at a full g, where the glide cars come in. The station is in no quarter and has signed nothing: it is as loud as any station.',
  },
  'station-lobby': {
    name: 'the cab lobby', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'the station ring · cab berths',
    blurb: 'The cab berths behind the platform. Rowanfall is straight up: deck twenty, flat seven.',
  },
  'sloe-theslate': {
    name: 'the Slate', sign: 'THE SLATE', area: 'station', kind: 'hall', sub: 'the station ring · deck 2',
    blurb: "Sloe's numbers on a slate wall thirty metres long, chalked by hand at 06:30 and 18:00. Its notice panel is the back of the old Count board, turned to face the wall.",
  },
  'sloe-guestdesk': {
    name: 'the guest desk', sign: 'GUEST DESK', area: 'station', kind: 'desk', sub: 'the station ring · under the Slate', keeper: 'femke',
    blurb: 'A long slate counter with flat keys on cords and a rack of lent slates, each with a small G in its corner. "Yes, we talk. You are hearing me do it."',
  },
  'sloe-counter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'counter', sub: 'the station ring · the inbound platform',
    blurb: 'A cup of Mill broth, barely seasoned on purpose, a sticky rice ball and a stick of chalk, free to every arrival.',
  },

  // ---- the home block (section 8)
  'sloe-rowanfall-table': {
    name: 'the Rowanfall table', sign: 'THE ROWANFALL TABLE', area: 'city', kind: 'hall', sub: 'Rowanfall · Moss Drove · a half hall', keeper: 'carys',
    blurb: 'A long table with a felt drape across the middle: the quiet end by the grove, the talking end by the door. Carys Oyama cooks for both.',
  },
  'sloe-flat': {
    name: 'flat 20·7, Rowanfall', sign: '20·7', area: 'city', kind: 'flat', sub: 'Rowanfall · deck 20 · a Margin flat',
    blurb: 'One room on the deck 20 terrace with a window on the grove, a bed, a table with a slate on it, a herb shelf, hooks for soles. WELCOME. THE HUSH STOPS AT YOUR DOOR, AND SO DOES THE NOISE.',
  },

  // ---- each region's centre (section 5; the mill canteen is the half hall's mill dress)
  'sloe-hushhall': {
    name: 'a silent hall', sign: 'NO SOUND BUT SPOONS', area: 'city', kind: 'hall', sub: 'a hushed block · three meals without a word',
    blurb: 'Five long tables, a felt ceiling, warm lamps over the tables only. Three meals a day eaten without a word, and guests eat free. Your own spoon sounds enormous.',
  },
  'sloe-halfhall': {
    name: 'a half hall', sign: 'QUIET THIS SIDE', area: 'city', kind: 'hall', sub: 'a wood-and-table block · a quiet end and a talking end',
    blurb: 'One long table with a felt drape across it. The end by the grove is silent; the end by the avenue talks. Same pie both ends.',
  },
  'sloe-canteen': {
    name: 'a mill canteen', sign: 'CANTEEN · ALL HOURS', area: 'city', kind: 'hall', sub: 'a mill block · never shuts',
    blurb: 'A half hall that never shuts, the talking end twice the length of the quiet one, a noodle bench at the pass. Everyone eats at midnight.',
  },
  'sloe-loudtable': {
    name: 'a loud table', sign: 'THE LOUD TABLE', area: 'city', kind: 'hall', sub: 'an unsigned block · dishes shouted from the pass',
    blurb: 'A hall with a stage at one end and a horn rack on the wall, where the dishes are shouted from the pass and the guests are expected to shout back.',
  },
  'sloe-longtea': {
    name: 'a long tea', sign: 'THE LONG TEA', area: 'city', kind: 'hall', sub: 'the talking High · tea from 14:00 to 18:00',
    blurb: 'One long table where the elders of the talking High take tea all afternoon and supper after, talking throughout.',
  },

  // ---- the new lot kinds (section 5): zones a later builder gives these place ids
  'sloe-feltmill': {
    name: 'a felt mill', sign: 'FELT MILL', area: 'city', kind: 'room', sub: 'a mill block · vat fibre, never wool',
    blurb: 'Six bays from bale store to roll racks: carding lines, needle looms, the drying loft with its trays set a little anti. It is loud, and its hands talk all shift.',
  },
  'sloe-bandhall': {
    name: 'a band hall', sign: 'BAND HALL', area: 'city', kind: 'room', sub: 'an unsigned block · two felt doors',
    blurb: 'Horn racks the length of one wall, trombones of 4.9 metres and tubas of 9.9 coiled twice round, chairs in arcs and children working slides with rods.',
  },
  'sloe-talkhouse': {
    name: 'the catching-up rooms', sign: 'TALKHOUSE', area: 'city', kind: 'room', sub: 'the talking High · felt three layers deep',
    blurb: 'Armchairs in rings of six, a long tea counter and a story chair with a hand bell, where the elders of the talking High spend the afternoon talking.',
  },
  'sloe-listening': {
    name: 'a listening room', sign: 'LISTENING ROOM', area: 'city', kind: 'room', sub: 'a felt lock · five lux',
    blurb: 'Benches in the dark facing a grille onto the lift core, where you sit and hear the drum: fans, pumps, water. The listener at the desk notes any change.',
  },
  'sloe-daydark': {
    name: 'day-dark rooms', sign: 'DAY-DARK ROOMS', area: 'city', kind: 'room', sub: 'a night block · an afternoon 0.20',
    blurb: 'Twelve cubicles each side of a corridor, each with a felt door, a bed and a small red lamp, let by the afternoon to anyone who must sleep by day.',
  },
  'sloe-talkroom': {
    name: 'a speaking room', sign: 'THE SPEAKING ROOM', area: 'city', kind: 'room', sub: 'two felt doors · shut both',
    blurb: 'A felt room behind two doors for talking with the door shut: birthdays, arguments, music lessons, a child who has to shout. THE KETTLE DOES NOT WHISTLE.',
  },
  'sloe-dayroom': {
    name: 'a day room', sign: 'DAY ROOM', area: 'city', kind: 'room', sub: 'a night block · children minded quietly',
    blurb: "Nap mats, felt games and slates, where night workers' children are minded between school and five, quietly, because their parents are asleep above.",
  },
  'sloe-slates': {
    name: 'a slate shop', sign: 'SLATES', area: 'city', kind: 'shop', sub: 'slates reframed · chalk re-pressed · red for shouting',
    blurb: 'Racks of slates by size, tins of white chalk and red, cords and felt wipers, and a framing bench with birch strips. A slate lasts four hundred years if nobody sits on it.',
  },
  'sloe-soles': {
    name: 'a soler', sign: 'SOFT SOLES', area: 'city', kind: 'shop', sub: 'FELT. CORK. NO NAILS.',
    blurb: 'A last bench under a lamp, sheets of felt and cork, a glue pot on the warm plate and a bench for waiting in socks. Ten minutes. Sit.',
  },
  'sloe-hornwright': {
    name: 'a hornwright', sign: 'HORNS BY THE METRE', area: 'city', kind: 'shop', sub: 'horns hired by the metre · mouthpieces turned',
    blurb: 'Brass tube on pegs the length of one wall, a coil frame, a mandrel bench and a small lathe for mouthpieces. The mouthpiece is the only part that is the player\'s own.',
  },
  'sloe-haircut': {
    name: 'a haircut, no conversation', sign: 'NO CONVERSATION', area: 'city', kind: 'shop', sub: 'a hushed arcade',
    blurb: 'A chair, a mirror and a book of pictures to point at. The scissors are the only voice in the room.',
  },
  'sloe-barber': {
    name: 'a haircut, with conversation', sign: 'WE TALK THE WHOLE TIME', area: 'city', kind: 'shop', sub: 'an unsigned street',
    blurb: 'Two chairs, two mirrors and a barber who has an opinion on everything you will say before you say it.',
  },

  // ---- court middles (section 5)
  'sloe-grove': {
    name: 'a court grove', sign: '', area: 'city', kind: 'atrium', sub: 'a small wood at a seventh of the light',
    blurb: 'Birches and an old yew or two in rings of raked grit, bark paths crossing in an X, and slate stakes: WHISPERING IS TALKING.',
  },
  'sloe-slateboard': {
    name: 'a slate board', sign: 'MATTER · FOR · AGAINST · DONE', area: 'city', kind: 'atrium', sub: 'where the block court writes',
    blurb: 'A slate wall in two leaves, twelve metres long, where a hushed block court sits round and writes. Guests may read. Only the block chalks.',
  },
  'sloe-hornstand': {
    name: 'a horn stand', sign: '', area: 'city', kind: 'atrium', sub: 'an unsigned court',
    blurb: 'A long horn of ten metres on trestles under a canvas canopy, chairs round it and a players\' rota. LONGER THAN ITS PLAYER. THEY ALL ARE.',
  },

  // ---- the Hollow and the landmarks (sections 6 and 7)
  hollow: {
    name: 'the silent wood', sign: 'WALK IT SILENT', area: 'hollow', kind: 'hollow', sub: 'the Hollow · 07:00 to 23:00',
    blurb: 'One long dim wood of yews and birches with paths of packed bark, rides lined with birches and a long lake with a yew island. Anyone may walk it who walks it silent.',
  },
  'sloe-wood': {
    name: 'the silent wood', sign: 'THE BIG WOOD · WALK IT SILENT', area: 'sloe-wood', kind: 'hollow', sub: 'the Hollow · 07:00 to 23:00',
    blurb: 'One long dim wood of yews and birches with paths of packed bark. Anyone may walk it who walks it silent; the lake shore is for residents.',
  },
  'sloe-wood-glade': {
    name: 'the glade', sign: 'GLADE', area: 'sloe-wood', kind: 'hollow', sub: 'the silent wood · where rides cross',
    blurb: 'A circle of meadow seventy metres across where two rides cross, with a lift pavilion in the middle and a talk hut on its anti edge.',
  },
  'sloe-wood-talkhut': {
    name: 'a talk hut', sign: 'TALK HERE. SHUT THE DOOR. BOTH.', area: 'sloe-wood', kind: 'room', sub: 'the silent wood · a glade',
    blurb: 'Felt walls, two doors, four chairs and a slate log. USED TODAY: 41 TIMES. FOR CRYING: 3. FOR LAUGHING: MOST.',
  },
  'sloe-wood-yews': {
    name: "Aud's yews", sign: '', area: 'sloe-wood', kind: 'hollow', sub: 'the silent wood · 300 m from the shore', keeper: 'aud',
    blurb: 'The oldest stand of yews in the drum, on the axial ride three hundred metres from the lake, each in a ring of raked grit. Kept by A. Brennan for sixty years.',
  },
  'sloe-wood-hedges': {
    name: 'the sloe hedges', sign: '', area: 'sloe-wood', kind: 'hollow', sub: 'the silent wood · the round rides',
    blurb: 'Blackthorn two metres tall and three thick along both sides of the round rides. PICK ONLY IN THE PICKING WEEKS.',
  },
  'sloe-wood-shore': {
    name: "the residents' shore", sign: "RESIDENTS' SHORE", area: 'sloe-wood', kind: 'hollow', sub: 'the long lake · residents only',
    blurb: "A strip sixty metres wide round the long lake, staked with slates. A block's turn comes round about every three and a half years. You are not a resident. You are welcome.",
  },
  'sloe-wood-lodge': {
    name: 'the Front Lodge', sign: 'FRONT LODGE', area: 'sloe-wood', kind: 'room', sub: 'the foot of the front wall',
    blurb: "The woodwardens' house, low and felt-roofed, where Aud Brennan keeps her rakes and her slates.",
  },
  'sloe-wood-saphouse': {
    name: 'the Sap House', sign: 'SAP HOUSE', area: 'sloe-wood', kind: 'room', sub: 'the foot of the back wall',
    blurb: 'Where birch sap is reduced to syrup on the 65 degree loop: forty litres of sap to one of syrup. A spoon is 0.35.',
  },
  'sloe-wood-sheds': {
    name: 'the Picking Sheds', sign: 'PICKING SHEDS', area: 'sloe-wood', kind: 'room', sub: 'the foot of the back wall',
    blurb: 'Where sloes and mushrooms are sorted and weighed, and the pickers argue about whose basket is whose.',
  },
  'sloe-pumps': {
    name: 'the Pump Hall', sign: 'THE PUMP HALL', area: 'sloe-pumps', kind: 'hall', sub: 'the Keel · Ring Six · deck 5',
    blurb: 'Forty-eight pumps in two rows under a single main as wide as a room, every one turning, the whole hall one deep note. Every litre you drink was lifted from here.',
  },
  'sloe-pumps-gallery': {
    name: 'the Listening Gallery', sign: 'LISTENING GALLERY', area: 'sloe-pumps', kind: 'hall', sub: 'the Pump Hall · twenty metres up',
    blurb: 'A felt-railed gallery with three rows of benches and a waiting list. YOU CANNOT HEAR THESE FROM THE NEXT DRUM. THERE IS NO AIR BETWEEN.',
  },
  'sloe-pumps-desk': {
    name: 'the Change Desk', sign: 'CHANGE DESK', area: 'sloe-pumps', kind: 'desk', sub: 'the Pump Hall · the front end', keeper: 'goran',
    blurb: 'A raised desk with the duty board, a clock and a hand bell. LAST LATE GAP: NONE IN 31 YEARS.',
  },
  'sloe-pumps-casing': {
    name: 'the Casing Room', sign: 'CASING ROOM', area: 'sloe-pumps', kind: 'room', sub: 'the Pump Hall',
    blurb: 'Retired pump parts on racks and the bronze drawer, every piece with its passport.',
  },
  'sloe-pumps-lowpressure': {
    name: 'Low Pressure', sign: 'LOW PRESSURE', area: 'sloe-pumps', kind: 'hall', sub: "the Pump Hall · the crews' canteen",
    blurb: 'The crews\' canteen, where everyone talks loudly because they have to. NOODLES 0.96 · BROTH FREE.',
  },
  'sloe-horns': {
    name: 'the Din', sign: 'NEVER SIGNED THE HUSH', area: 'sloe-horns', kind: 'street', sub: 'Bellowside · deck 44 · Ring Three',
    blurb: 'One street four decks tall under painted felt baffles, brass and vermilion, and on Fridays forty horns in the middle of a dancing crowd. QUIET IS A CHOICE. SO IS THIS.',
  },
  'sloe-horns-doors': {
    name: 'the three doors', sign: 'LAST QUIET STEP', area: 'sloe-horns', kind: 'street', sub: 'the Din · the quiet side',
    blurb: 'A felt corridor, a slate in the floor that says LAST QUIET STEP, then doors 12, 26 and 46 centimetres thick with a lock between each pair. SHUT ALL THREE DOORS.',
  },
  'sloe-horns-stalls': {
    name: 'the stalls', sign: 'TONIGHT', area: 'sloe-horns', kind: 'shop', sub: "the Din · the galleries' foot",
    blurb: 'Buns, noodles, haircuts with conversation, slates at half price and gin by the jug, never by the glass.',
  },
  'sloe-horns-scores': {
    name: 'the score chairs', sign: 'SCORES', area: 'sloe-horns', kind: 'street', sub: 'the Din',
    blurb: 'Where old women keep score. TROMBONES 7 · TUBAS 9 · HERALDS 6 · CONDUCTOR 4.',
  },
  'sloe-horns-gantry': {
    name: "the Bellow's gantry", sign: 'THE BELLOW', area: 'sloe-horns', kind: 'street', sub: 'the Din · the far end',
    blurb: 'Twenty metres of tube on trestles: the Bellow, longer than the street is tall, played at ten on Fridays.',
  },
  'sloe-hush': {
    name: 'Hush', sign: 'HUSH', area: 'sloe-hush', kind: 'atrium', sub: 'a hushed block · deck 121 · Ring Five',
    blurb: 'A block with a wood in place of a court, two hundred metres of dim birch and yew in rings of pale grit, and at the far end the warm lamps of the hall. DIM IS NOT BROKEN.',
  },
  'sloe-hush-arcade': {
    name: 'the Quiet Arcade', sign: 'THE QUIET ARCADE', area: 'sloe-hush', kind: 'street', sub: 'Hush · hung in felt',
    blurb: 'Slates and chalk, soft soles, haircuts with no conversation, and a tea shop whose kettle does not whistle.',
  },
  'sloe-hush-wood': {
    name: 'the wood at Hush', sign: 'WHISPERING IS TALKING', area: 'sloe-hush', kind: 'atrium', sub: 'Hush · 11,200 m² at 1,000 lux',
    blurb: 'Birches and yews in raked grit, a bark path climbing ahead with the floor, the rakers\' shed at the anti end. NINE DAYS SINCE ANYONE SPOKE.',
  },
  'sloe-hush-hall': {
    name: 'the hall at Hush', sign: 'NO SOUND BUT SPOONS', area: 'sloe-hush', kind: 'hall', sub: 'Hush · five tables of eighty',
    blurb: 'The famous breakfast: four hundred people, jook, chili crisp, sour puffs and milk tea, and not one word.',
  },
  'sloe-hush-talkroom': {
    name: "the Arcade's speaking room", sign: 'THE SPEAKING ROOM', area: 'sloe-hush', kind: 'room', sub: 'Hush · two doors',
    blurb: 'Felt walls, two doors and a ring of mismatched chairs. Shut both doors. Then talk.',
  },
  'sloe-hush-galleries': {
    name: 'the galleries', sign: '', area: 'sloe-hush', kind: 'street', sub: 'Hush · three decks of flats',
    blurb: 'Galleries faced in felt, with pale windows looking in on the wood.',
  },
  'sloe-slate': {
    name: 'the Long Slate', sign: 'ONE LINE EACH', area: 'sloe-slate', kind: 'terrace', sub: 'the front wall · the Tenth',
    blurb: 'Where Sloe argues: one face of slate 47.5 metres tall and 240 long, a line each, washed at five every morning except the counts. Behind you, the whole Hollow.',
  },
  'sloe-slate-terrace': {
    name: 'the foot terrace', sign: '', area: 'sloe-slate', kind: 'terrace', sub: 'the Long Slate',
    blurb: 'The terrace at the foot of the slate, with chalk troughs set 5.3 metres anti of the panels they serve.',
  },
  'sloe-slate-lanes': {
    name: 'the bound lanes', sign: 'TAKE A ROPE', area: 'sloe-slate', kind: 'terrace', sub: 'the Long Slate · a tenth of a g',
    blurb: 'Guide ropes hung from the top every six metres. A soft kick takes you two metres up for four seconds.',
  },
  'sloe-slate-chair': {
    name: "the washers' chair", sign: '', area: 'sloe-slate', kind: 'terrace', sub: 'the Long Slate',
    blurb: 'A gantry seat that winches up the face to any line, for the washers at five and for anybody writing high.',
  },
  'sloe-slate-counts': {
    name: 'the Counts', sign: 'THE COUNTS', area: 'sloe-slate', kind: 'terrace', sub: 'the Long Slate',
    blurb: 'A panel thirty metres wide where petitions are tallied in figures three metres tall, and a hundred small answers are chalked underneath.',
  },
  'sloe-audflat': {
    name: "Aud's flat", sign: '352·9', area: 'city', kind: 'flat', sub: 'Old Rakes · deck 352 · the talking High', keeper: 'aud',
    blurb: 'Tea, a chair with opinions, and Aud Brennan talking all morning on her rest day.',
  },
};

// Things found (section 10). place is the id a builder zones; where is its name.
export const DISCOVERIES = {
  'sloe-needle-beds': { title: 'Needle beds', text: 'Under every yew the needles lie about a metre anti of the trunk: from twelve metres up at half a g a needle falls 2.2 seconds and lands 1.0 m behind. The wardens rake them back.', where: 'any yew in the silent wood', place: 'sloe-wood', hint: 'Look at the ground, not the tree.' },
  'sloe-drip-trays': { title: 'The drip trays', text: "A felt mill's drip trays sit 26 cm anti of the drying felt on deck 16 and 33 cm on deck 301, because a drip from the foot of a six-metre sheet lands that far behind.", where: 'the drying loft of a felt mill', place: 'sloe-feltmill', hint: 'Watch a drip fall.' },
  'sloe-gap': { title: 'The gap', text: 'At 06:00 one set of pumps hands the main to the other, and for 1.4 seconds no pump in the Pump Hall is turning. It has not run late in 31 years.', where: 'the Listening Gallery', place: 'sloe-pumps-gallery', hint: 'Be in the Keel before six.' },
  'sloe-far-bank': { title: 'The far bank answers', text: "A warden's staff knocked on a causeway rail comes back off the far bank 9.7 seconds later: three kilometres up and three back at 617 metres a second. Wardens set their watches by it.", where: 'the lake causeways', place: 'sloe-wood', hint: 'Ask a warden to knock.' },
  'sloe-lake-share': { title: "The lake's share", text: 'The long lake is 0.60 km² and two metres deep, 1.2 million tonnes: a twentieth of the water the drum keeps inside.', where: 'the causeway plate', place: 'sloe-wood', hint: 'Read the causeway.' },
  'sloe-steam-leans': { title: 'Steam leans', text: 'Steam rising from a lidded bowl at 0.3 m a second is pushed spinward at 0.034 m/s², so in three seconds it has leaned 15 cm.', where: 'a silent hall', place: 'sloe-hushhall', hint: 'Lift the lid.' },
  'sloe-chalk-falls': { title: 'Chalk falls behind', text: 'Chalk dropped from the 20 metre line on the Long Slate falls for 6.7 seconds and lands 5.3 m anti, so the troughs are not under the panels they serve.', where: "the Long Slate's foot", place: 'sloe-slate-terrace', hint: 'Look where the troughs are.' },
  'sloe-bound': { title: 'Bound and write', text: 'At a tenth of a g a kick of 2.0 m a second lifts you 2.0 m, keeps you up 4.1 seconds and sets you down 0.63 m spinward. Writers aim anti.', where: 'the bound lanes', place: 'sloe-slate-lanes', hint: 'Take a rope.' },
  'sloe-longer-than-tall': { title: 'Longer than the street is tall', text: 'Sound runs 1.8 times as fast in heliox, so every horn is 1.8 times its old length: trombone 4.9 m, tuba 9.9 m, and the Bellow 19.8 m. The Din is sixteen metres tall.', where: 'the Din, or any band hall', place: 'sloe-bandhall', hint: 'Read why the horns are long.' },
  'sloe-old-chalk': { title: 'Old chalk', text: "Chalk dust is swept up and pressed again for 0.01 a stick against 0.25 new, so the drum's chalk has been round more times than its oldest yew has had needles.", where: 'a slate shop', place: 'sloe-slates', hint: 'Open the dust drawer.' },
  'sloe-decade-tickets': { title: 'Tickets by the decade', text: 'The High decks go by lot, with one ticket for every ten years a person has kept a calling: a raker of sixty years holds six.', where: 'a block office in the talking High', place: 'city-room', hint: 'Read the lot board.' },
  'sloe-shore-turn': { title: 'Every three and a half years', text: "The residents' shore takes about 37,000 at a time, four turns a day, 148,000 a day: a block's turn comes round about every three and a half years. Rowanfall's next is in 2 years and 5 months.", where: "Rowanfall's lobby, the shore stakes", place: 'city-lobby', hint: 'Read the lobby board.' },
  'sloe-sloe-each': { title: 'A sloe each, nearly', text: 'About 56 km of blackthorn along the round rides gives about 56 tonnes of sloes, eleven million of them, one for every eighteen people, at 0.11 each.', where: 'the hedge slates', place: 'sloe-wood-hedges', hint: 'Read the hedge.' },
  'sloe-gin-price': { title: 'The price of a sloe gin', text: 'A sloe gin is 0.46 a glass: 0.18 for the gin and 0.28 for 12.5 g of sloes. By the glass, never in the wood.', where: "Hush's gin counter", place: 'sloe-hush-arcade', hint: 'Ask why it costs more.' },
  'sloe-water-lifted': { title: 'Water is lifted', text: 'Lifting a tonne of water from the rim to deck 121 takes 1.2 kWh, and to the Hollow 3.1. What goes up comes down through the turbines and pays most of it back.', where: "the Pump Hall's lift board", place: 'sloe-pumps', hint: 'Read the board by the gallery.' },
  'sloe-slide-reach': { title: 'A slide past reach', text: "A trombone's slide stands 2.4 m out in seventh position, past an arm's 0.7 m reach, so a slide-runner works it with a rod.", where: 'a band hall, or the Din', place: 'sloe-bandhall', hint: 'Take the rod.' },
  'sloe-dancers-drift': { title: 'The dancers drift', text: 'A 0.4 m jump on deck 44 lands 1.8 cm spinward of where it left, so the chalk ring in the Din is worn on its spinward side.', where: "the Din's dance ring", place: 'sloe-horns', hint: "Look at the ring's edge." },
  'sloe-grove-light': { title: "A grove's light", text: 'A court grove of 1,488 m² at 1,000 lux costs about 3 kW, about 1 W a head for a block of three thousand.', where: 'a court grove', place: 'sloe-grove', hint: 'Read the stake by the yew.' },
  'sloe-silent-counts': { title: 'Who eats in silence', text: 'On an ordinary morning about 44 million eat breakfast without a word; about 120 million carry a slate; about 1.9 million make the felt, slates and chalk, and talk all shift.', where: "the Long Slate's Counts", place: 'sloe-slate-counts', hint: 'Read the side of the Counts.' },
  'sloe-listeners': { title: 'The listeners caught it first', text: 'A fan bearing heard by a listener was confirmed by the meters nine days later. Listening is a calling, and the listeners have caught more failing bearings than the meters have.', where: 'a listening room', place: 'sloe-listening', hint: 'Read the faults book.' },
  'sloe-talk-huts': { title: 'Talk huts', text: "A glade's talk hut was used 41 times today: three for crying, most for laughing. There are eighteen, one at every crossing of the rides.", where: 'any glade', place: 'sloe-wood-talkhut', hint: 'Read the log inside.' },
  'sloe-record': { title: 'The record', text: "The longest run without a word in Hush's wood was 211 days. It was ended by a newborn, who was right.", where: 'the stake at Hush', place: 'sloe-hush-wood', hint: 'Read the small chalk.' },
  'sloe-turned-board': { title: 'The turned board', text: "The Slate's notice panel is the back of Sloe's old Count board, turned to the wall about five hundred years ago, after a Count stopped births for 3.2 years too long.", where: 'the station ring, behind the Slate', place: 'sloe-theslate', hint: 'Walk round the Slate.' },
  'sloe-sap-syrup': { title: 'Sap to syrup', text: 'Forty litres of birch sap make one of syrup on the 65 degree loop, so a spoon is 0.35.', where: 'the Sap House', place: 'sloe-wood-saphouse', hint: 'Go to the back wall.' },
};

// Terms for the journal (section 10's twelve customs, and the words a visitor needs). Two sentences at most.
export const CUSTOMS = [
  { term: 'The hush', text: 'A compact a block signs: in full, no voice in its wood or at its hall\'s meals, felt in its arcade, no music in its court before lamp-night, and a slate held up is read. A block may sign for the wood only, or not at all; the Hollow is silent by the drum\'s rule whatever a block has signed.' },
  { term: 'A held slate', text: 'A slate held up to you is read before you answer, even in a loud place. Talking over one is the rudest thing a Sloe child can do.' },
  { term: 'Lids on hooks', text: "In every hall a pot's lid goes back on its numbered hook. The cook counts the room by the empty hooks." },
  { term: 'Turning the coat', text: "In the Din's second lock you turn your coat to show its lining. It says you came for the noise, and it stays turned until you are home." },
  { term: 'The aunts', text: "At a naming the block's childless adults stand up with the parents, whatever they are to the child. There are birch-leaf biscuits, and the child is carried once round the court's grove." },
  { term: 'Shore turn', text: "A block's turn at the lake comes round about every three and a half years, and the whole block goes down at once. Each flat carries one lidded pot, and the block eats on the sand in silence and laughs all the way back up." },
  { term: 'A kept line', text: 'The washers of the Long Slate keep one line past five if it is asked for, by slate, the day before. Most kept lines are birthdays.' },
  { term: 'Night morning', text: 'Night halls say good morning at 20:00 and good night at 07:30. A visitor who gets it right is given a second cup.' },
  { term: "The wanderers' board", text: 'A guest chalks their drum on the board by the hall door. Somebody at the nearest table always nods.' },
  { term: 'Late thanks', text: 'Thanks you could not say at the time go up on the Long Slate. Sloe reads them on its way to work.' },
  { term: 'Decade tickets', text: 'Callings are counted in decades, and each ten years is a ticket in the High-deck lot. The tenth year is marked with a cake and the eleventh with nothing at all.' },
  { term: 'Free wool', text: 'Ear wool is free to children and guests at any loud door. Everyone else pays the tin, two hundredths.' },
  { term: 'The mouthpiece', text: "A player owns only the mouthpiece; the tube is the drum's. A mouthpiece is left by name to a child, who may never play." },
  { term: 'The Slate', text: "Sloe's numbers at every station ring, on a slate wall thirty metres long chalked by hand at 06:30 and 18:00. Nothing on it moves." },
  { term: 'The Margin', text: "The 2.6% of Sloe's shares kept unused since a Count about five hundred years ago stopped births three years too long. Its places are guest flats, refuge and homes lent out." },
  { term: 'The talking ride', text: "This week's petition: the front round ride open to voices from 15:00 to 18:00, for families with children too small to write. It needs one adult in twenty to go before the assembly." },
  { term: 'Guest-right', text: 'Sloe lodges a stranger outright: three nights in a Margin flat, a seat at any hall, and the wood if they walk it silent. A guest cannot sign a petition, vote, or take a shore turn.' },
  { term: 'Callings', text: 'Kept work held in honour: woodwardens, rakers, letterers, listeners, the night nurses. Most are kept by people with no children, and about one couple in fourteen has none.' },
];

// Things the player is given or carries (section 9's thread; ids for the story's builder).
export const ITEMS = {
  'sloe-lent-slate': { name: 'A lent slate', desc: 'A hand slate on a cord with a small G chalked in its corner. Lent free to guests. Wipe it before you give it back, unless what is on it is nice.', icon: 'slip' },
  'sloe-chalk': { name: 'A stick of chalk', desc: 'About ten grams, given with the broth at the ring counter. Re-pressed from swept dust, so it is older than it looks.', icon: 'chit' },
  'sloe-key': { name: 'The key to 20·7', desc: 'A flat key on a cord: Rowanfall, deck twenty, flat seven, a Margin flat over the grove.', icon: 'key' },
  'sloe-felt-bag': { name: 'A felt bag', desc: 'Left at the guest desk "for anyone going up to the wood". Inside, a cracked mouthpiece and a slate: FOR AUD BRENNAN, WOODWARDEN. SHE KNOWS THE BORE. N. BELLAMY, THE DIN.', icon: 'cloth' },
  'sloe-cracked-mouthpiece': { name: "The Bellow's mouthpiece", desc: 'A brass mouthpiece with a hairline crack across the cup. Twenty metres of tube and it is the mouthpiece that cracks.', icon: 'token' },
  'sloe-bore-slate': { name: "Aud's slate", desc: 'BORE 9.2 · CUP 41 · THROAT 8.6 · BRONZE, NOT BRASS · TURN IT SLOW', icon: 'slip' },
  'sloe-bronze-bush': { name: 'A bronze bush', desc: 'BUSH, BRONZE, 140 G · FROM PUMP 31 · IN SERVICE 412 YEARS · PASSPORT 6-31-412. Bring back the shavings.', icon: 'token' },
  'sloe-mouthpiece': { name: 'A new mouthpiece', desc: 'Turned slow in bronze, 120 grams, to the bore on Aud\'s slate. The shavings go back to the Pump Hall with the passport.', icon: 'token' },
  'sloe-invite-slate': { name: 'A slate from the second lock', desc: 'SATURDAY. TEN. OLD RAKES, 352·9. COME AND BE TALKED AT.', icon: 'slip' },
  'sloe-ear-wool': { name: 'Ear wool', desc: 'A twist of vat-fibre wool from a box by a loud door. Free to children and guests; everyone else pays the tin, 0.02.', icon: 'twist' },
  'sloe-soles': { name: 'Felt soles', desc: 'Soft soles cut from sheet felt, quieter than cork and soon worn through. The soler says everyone chooses felt and comes back for cork.', icon: 'patch' },
};

// Loading-screen lines (section 10's twelve, then how to play).
export const TIPS = [
  'Sloe has a silent wood, a street that never signed, and a wall where it argues in chalk.',
  'In heliox a horn must be 1.8 times as long. The drums are the size they are anywhere.',
  'A slate held up is read.',
  'The quiet end and the loud end of the hall serve the same pie.',
  'Every litre you drink was lifted from the rim by the Pump Hall.',
  'Felt, cork, no nails.',
  'Dim is not broken. The sunline runs at a third.',
  'Night blocks eat breakfast at eight at night.',
  'Yew needles fall a metre anti of the trunk.',
  'Chalk is swept up and pressed again for a hundredth of a kilowatt-hour.',
  'The Long Slate is washed at five every morning, except the counts.',
  'Ear wool, two hundredths. Pay the tin.',
  'The wood is open from seven in the morning to eleven at night, to anyone who walks it silent.',
  'Everywhere else in Sloe you may talk: in its shops, on its platforms, in its mills, and at home.',
  'W A S D to walk, Shift to run. E to use things and talk to people.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'Out is down. The middle is up.',
];
