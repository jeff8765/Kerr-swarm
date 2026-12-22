// Squall's places, people, finds, customs, things and loading-screen lines (shapes as in src/content/places.js,
// cast.js, discoveries.js, customs.js, items.js, tips.js). From content/drums/squall.md, sections 1 to 10: where the
// design gives a line it is copied, and the rest is written in its voice. The chatter is in content_chatter.js.
// The design puts Squall's station under Ring Five; the engine puts every drum's station under Ring Two, so it is
// Ring Two here, and the Lodge is "the Lodge" where the design says "Ring Five Lodge".

// area: chatter heard in a place includes lines tagged with its area. Landmarks take the area of the frame they stand in.
export const PLACES = {
  // ---- arriving
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'platform',
    sub: 'Squall · the Keel · deck 1 · the rim',
    blurb: "The Glide platform at a full g, under quay lights of pale sea-glass. The Day Board hangs down the middle, the ring counter pours broth with sea lettuce, and the Lodge desk keeps 212 hooks.",
    keeper: 'ilari',
  },
  'station-lobby': {
    name: 'the Ring Two lift lobby', sign: 'CAB BERTHS', area: 'station', kind: 'lobby',
    sub: 'Station Ring Two · deck 4',
    blurb: "Cab berths off the lift core. Saltings and the Lodge are straight overhead; the lake is one long lean of a cab ride further up.",
  },
  hollow: {
    name: "Squall's Hollow", sign: '', area: 'hollow', kind: 'lawn',
    sub: 'Squall · half a g',
    blurb: "A lake 2.6 kilometres round, flat all morning and crested from noon to three, with sand and huts along both banks. Overhead hang the Hollow Plots, with somebody bent over their beans.",
  },

  // ---- the kinds of place every generated block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue',
    sub: 'Squall · runs spinward',
    blurb: "A block's avenue, named for a shore word or a rope word nobody here has seen the thing of. Every one runs spinward and curves up ahead of you.",
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street',
    sub: 'Squall · runs along the axis',
    blurb: "A block's street, along the axis, where the floor stays level as far as you can see. Squall lays its rope walks and its lanes the same way.",
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium',
    sub: 'Squall',
    blurb: "The atrium where a block's avenue and street cross, lit like an overcast day from seven to seven, with a tally board, a fountain or a ripple tank somewhere in it.",
  },
  'city-hall': {
    name: "the block's centre", sign: '', area: 'city', kind: 'hall',
    sub: 'Squall · a Mill Room, or in the Calms a Long Bath',
    blurb: "The room at the front of a block's court. Most blocks keep a Mill Room there, with a wall of lids by the door; in the Calms it is a Long Bath, and the Mill table moves out into the court.",
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop',
    sub: 'Squall',
    blurb: "One of a block's shops: a chandler, a cress shop, a board mender, a tea shop, kept by somebody who lives within a hundred metres of it.",
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room',
    sub: 'Squall',
    blurb: 'One of the rooms a block keeps for itself: a clinic, a laundry, a choir room, a score room where every figure is chalked.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby',
    sub: 'Squall · cabs and stairs',
    blurb: "A lift core's lobby, with the days since the lifts last stopped chalked small, the school count, and a cab to anywhere in the drum.",
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room',
    sub: 'Squall',
    blurb: 'The large room a block is known for: a rope walk, the Open Water, a board works, a lamp allotment, the baths.',
  },

  // ---- the centres
  'squall-millroom': {
    name: 'the Mill Room', sign: 'MILL ROOM', area: 'city', kind: 'hall',
    sub: "Squall · the block's free table",
    blurb: "Two long tables, robots cooking behind glass and regulars running the room. By the door hangs the lid wall: a lid for everyone in the block, each with a name scratched inside.",
  },
  'squall-longbath': {
    name: 'the Long Bath', sign: 'LONG BATH', area: 'city', kind: 'baths',
    sub: "Squall · the Calms · the block's bath",
    blurb: "A bath six metres wide and 1.4 deep down the court's front, sea-glass tile under the water and fog tile over it. Lengths before work, float hour at six, the old at all hours.",
  },

  // ---- Squall's own lots (section 5)
  'squall-blockwalk': {
    name: 'a rope walk', sign: 'ROPE WALK', area: 'city', kind: 'workshop',
    sub: "Squall · the block's walk",
    blurb: "A lane four metres wide down whichever side of the lot runs along the axis, a jack at the front end, stakes every four metres, and walkers going slowly backwards paying out fibre.",
  },
  'squall-openwater': {
    name: 'the Open Water', sign: 'OPEN WATER', area: 'city', kind: 'baths',
    sub: "Squall · the block's pool",
    blurb: "Four lanes laid along the axis, fifty metres where the lot allows, felt baffles in a seven metre ceiling, and lane four kept for floaters.",
  },
  'squall-boardworks': {
    name: 'a board works', sign: 'BOARD WORKS', area: 'city', kind: 'workshop',
    sub: 'Squall · boards stripped and remade',
    blurb: "One tall bay with boards hung from the ceiling in six rows, names on their decks, two shaping bays under hoods and a long shelf of ledgers: the board register.",
  },
  'squall-turnroom': {
    name: 'the Turn Board room', sign: 'TURN BOARD', area: 'city', kind: 'civic',
    sub: 'Squall · Hollow turns and swaps',
    blurb: "About 330 decks in columns against the next 55 days, lit squares for turns, a swap counter with a bell, and a pinboard of SWAPS WANTED and SWAPS OFFERED.",
  },
  'squall-lamplot': {
    name: 'a lamp allotment', sign: 'LAMP ALLOTMENT', area: 'city', kind: 'garden',
    sub: 'Squall · twelve plots, one lamp',
    blurb: "Twelve raised beds of four square metres under one bank of lamps, bright as an overcast day while the room round them is dim. A tomato sits under a cloche on the best bed.",
    keeper: 'wenna',
  },
  'squall-scoreroom': {
    name: 'the score room', sign: 'SCORE ROOM', area: 'city', kind: 'room',
    sub: "Squall · the block's tallies",
    blurb: "Walls of slate boards: the vote by year, the league, Draw Day entries and wins, the lengths, the marrow and the lift. Write it down and it happened.",
  },
  'squall-dayroom': {
    name: 'the day room', sign: 'SLEEPING 08 TO 16', area: 'city', kind: 'room',
    sub: 'Squall · where the night crews sleep',
    blurb: "Bunks two high behind curtains, three layers of felt on the walls, a kettle on the 65 degree tap and one dim red lamp at the door. Walk softly.",
  },
  'squall-chandler': {
    name: 'the chandler', sign: 'CHANDLER', area: 'city', kind: 'shop',
    sub: 'Squall · cord by the metre',
    blurb: "Forty reels on spindles, coils on hooks, wax and leashes, and a brass measuring rail set in the counter's edge. Everyone needs a washing line.",
  },
  'squall-cress': {
    name: 'the cress shop', sign: 'CRESS', area: 'city', kind: 'shop',
    sub: 'Squall · cress and miso',
    blurb: "A lamp shelf of trays five high, crocks of miso behind the counter, and a stack of lent trays with names chalked on the rims. The drum's sandwich is made here, either way round.",
  },
  'squall-dings': {
    name: 'the board mender', sign: 'DINGS AND FINS', area: 'city', kind: 'shop',
    sub: 'Squall · open to the street',
    blurb: "Boards on trestles on the paving, a resin bench with a drip tray, and a cabinet of lost fins labelled by year. Dings and fins while you swim.",
  },
  'squall-lodge': {
    name: 'the Lodge', sign: 'THE LODGE · GUESTS', area: 'city', kind: 'hall',
    sub: 'Saltings · Staithe · on the court',
    blurb: "The drum's inn for guests, over the station: a front desk, a stair where every guest chalks a home drum, and three terraces of small rooms looking onto the court.",
    keeper: 'ilari',
  },

  // ---- the six landmarks (section 6)
  'squall-swell': {
    name: 'the lake, Paddle Square', sign: 'PADDLE SQUARE', area: 'hollow', kind: 'baths',
    sub: "Squall's Hollow · the paddle works · half a g",
    blurb: "Forty-two paddles at the lake's anti end make crests twenty metres apart from noon to three, and nine thousand boards go out to fall off them. The racks lend yellow boards to anyone.",
    keeper: 'pilar',
  },
  'squall-under': {
    name: 'Swell Street', sign: 'SWELL STREET', area: 'city', kind: 'street',
    sub: 'Paddleside · just under the Hollow floor',
    blurb: "A street under the lake's back shelf, its last 120 metres roofed with glass and two and a half metres of water. In swell hour bars of light cross the paving with every crest.",
  },
  'squall-march': {
    name: 'Tern Avenue', sign: 'TERN AVENUE', area: 'city', kind: 'avenue',
    sub: 'Breakwater · deck 150 · the Calms',
    blurb: "A Calms avenue two decks tall, with galleries both sides and a court at its anti end under the count board. Once a year Flat Water marches down it, and loses, and cheers the number.",
  },
  'squall-lettuce': {
    name: 'the Lettuce Tanks', sign: 'THE LETTUCE TANKS', area: 'keel', kind: 'works',
    sub: 'Squall · the Keel · decks 6 to 8',
    blurb: "A hall 140 metres long of shallow green tanks in three tiers, every tank rocked by a small paddle so the sea lettuce tumbles. The paddles are older than the lake's.",
    keeper: 'kofi',
  },
  'squall-ropewalk': {
    name: 'the Long Walk', sign: 'THE LONG WALK', area: 'city', kind: 'workshop',
    sub: 'Long Walk · deck 60 · the Walks',
    blurb: "Four hundred metres of rope walk laid along the axis, stakes in a line to a point and walkers going slowly backwards. The longest flat view in the drum.",
    keeper: 'rasa',
  },
  'squall-tenth': {
    name: 'the Tenth Pool', sign: 'THE TENTH POOL', area: 'walls', kind: 'baths',
    sub: 'Squall · the front wall · a tenth of a g',
    blurb: "The calmest water in Squall, kept by the Still Club on a terrace of the front wall, with the Hollow 1,200 metres below. Anyone may swim. Nobody may make waves.",
  },

  // ---- the Hollow's grounds (section 7)
  'squall-paddle-square': {
    name: 'Paddle Square', sign: 'PADDLE SQUARE', area: 'hollow', kind: 'square',
    sub: "Squall's Hollow · behind the paddle works",
    blurb: "Paving behind the paddle works, with the great racks of sixty thousand yellow boards four high, the robe house, the broth counter and a pavilion. The Set Call is played from the racks' roof at a quarter to twelve.",
  },
  'squall-beach': {
    name: 'the beach', sign: '', area: 'hollow', kind: 'beach',
    sub: "Squall's Hollow · the lake's spinward end",
    blurb: "Sand at the spinward end of the lake, where the crests break into low white water and die. People picnic on the Beach Lawns behind it and watch.",
  },
  'squall-still-pools': {
    name: 'the still pools', sign: 'THE STILL POOLS', area: 'hollow', kind: 'baths',
    sub: "Squall's Hollow · among the orchards",
    blurb: "Four pools of fifty metres by twenty, two deep, open by turn and never waved. The Calms call them the consolation.",
  },
  'squall-glass': {
    name: 'the Glass', sign: 'THE GLASS', area: 'hollow', kind: 'garden',
    sub: "Squall's Hollow · the formal gardens",
    blurb: "A round pond sixty metres across among clipped hedges, kept mirror-still. On a still hour you can see the far bank in it.",
  },
  'squall-grounds': {
    name: 'the Grounds', sign: 'THE GROUNDS', area: 'hollow', kind: 'sport',
    sub: "Squall's Hollow · anti of the lake",
    blurb: "Sixteen spinball pitches, a half-g track and a pavilion with the Low Decks League's board, which Ninety-one has topped for nine years.",
  },
  'squall-kite-field': {
    name: 'the kite field', sign: '', area: 'hollow', kind: 'lawn',
    sub: "Squall's Hollow · the back lawns",
    blurb: "Open lawn behind the lake's back bank where kites go up on Walks line, by turn. Walk backwards and aim at the far bank.",
  },
  'squall-hollow-plots': {
    name: 'the Hollow Plots', sign: 'HOLLOW PLOTS', area: 'hollow', kind: 'garden',
    sub: "Squall's Hollow · the far side from the lake",
    blurb: "About six square kilometres of ten metre allotments held by deck, on the far side of the floor. From here the lake hangs overhead, and in swell hour its crests climb it like rungs.",
  },
  'squall-lee-wood': {
    name: 'the Lee Wood', sign: 'THE LEE WOOD', area: 'hollow', kind: 'wood',
    sub: "Squall's Hollow · the front end",
    blurb: "Yew, birch and fern in the dim end under the front wall, with fern gardens by the pavilions. The quietest place on the floor, and it would like to stay that way.",
  },
};

// The six people of the thread (section 9). Colours are the design's; where it gives none, a colour from its palette.
export const CAST = {
  ilari: {
    name: 'Ilari Ndiaye', short: 'Ilari', age: 52, role: 'keeper of the Lodge',
    line: "Keeps the Lodge desk at Station Ring Two in the mornings and the Lodge in Saltings after noon. Votes keep, for the guests, and has not been in the lake for thirty years.",
    look: { build: 'medium', height: 1.78, skin: '#6b4a35', hair: '#3b3632', hairStyle: 'cropped', top: '#4a5a63', lining: '#eef1ec', bottom: '#13212a', accent: 'spectacles' },
    voice: { pitch: 1.0, speed: 1.05, timbre: 'warm' },
    home: null, work: 'station',
    idle: "Morning. Have you been in yet? You will.",
  },
  pilar: {
    name: 'Pilar Sato', short: 'Pilar', age: 23, role: 'lake warden',
    line: "A lake warden at Paddle Square who keeps a book of how many tries guests take. Her grandfather asks her to walk with him every year, and every year she says no, kindly.",
    look: { build: 'slight', height: 1.66, skin: '#c79a74', hair: '#1c1a1a', hairStyle: 'tied', top: '#d9643f', lining: '#9fd0d6', bottom: '#9fd0d6', accent: 'kerchief' },
    voice: { pitch: 1.15, speed: 1.1, timbre: 'bright' },
    home: null, work: 'squall-swell',
    idle: "Leash on the back foot. The back one.",
  },
  haakon: {
    name: 'Haakon Adewale', short: 'Haakon', age: 86, role: 'retired teacher, Breakwater',
    line: "A retired teacher in Breakwater who has marched for flat water sixty-one times. He stood up on the ninth try seventy years ago and has not wanted to since.",
    look: { build: 'broad', height: 1.83, skin: '#5a3b2a', hair: '#e8e4dc', hairStyle: 'cropped', top: '#c9d0cf', lining: '#f2c21b', bottom: '#2d5f70', accent: 'cane' },
    voice: { pitch: 0.82, speed: 0.88, timbre: 'dry' },
    home: null, work: 'squall-longbath',
    idle: "Sixty-one marches. This is sixty-two. I'd miss losing.",
  },
  rasa: {
    name: 'Rasa Delmonte', short: 'Rasa', age: 41, role: 'rope walker',
    line: "Walks the morning at the Long Walk and makes four thousand leashes a quarter for the Lake Office. She was twelve the one time she went in, and she is tired of being asked.",
    look: { build: 'medium', height: 1.70, skin: '#d9ab86', hair: '#6a3b26', hairStyle: 'tied', top: '#a39e93', lining: '#8f9a9c', bottom: '#4a5a63', apron: '#c8a878', accent: 'apron' },
    voice: { pitch: 1.0, speed: 1.0, timbre: 'dry' },
    home: null, work: 'squall-ropewalk',
    idle: "Count the turns, not the minutes.",
  },
  wenna: {
    name: 'Wenna Iqbal', short: 'Wenna', age: 67, role: 'cress grower, Lampfield',
    line: "Holds a lamp allotment in Lampfield and keeps a cress shop that feeds both sides of the march. She votes flat for the sake of the noon light, and her petition has two million names.",
    look: { build: 'slight', height: 1.58, skin: '#8d5a3b', hair: '#b8b2a8', hairStyle: 'short', top: '#eef1ec', lining: '#c8a878', bottom: '#a39e93', apron: '#5b5a3a', accent: 'hat' },
    voice: { pitch: 1.1, speed: 1.05, timbre: 'clear' },
    home: null, work: 'squall-lamplot',
    idle: "Mind the trays. Mind the lamp. Mind your elbows generally.",
  },
  kofi: {
    name: 'Kofi Brandvold', short: 'Kofi', age: 35, role: 'night crew, the Lettuce Tanks',
    line: "Works the night crew at the Lettuce Tanks and eats his dinner at half past six in the morning. He has seen swell hour twice, and will not say how he votes.",
    look: { build: 'broad', height: 1.86, skin: '#3d2a20', hair: '#121010', hairStyle: 'short', top: '#13212a', lining: '#4a5a63', bottom: '#13212a', accent: 'kerchief' },
    voice: { pitch: 0.85, speed: 0.95, timbre: 'soft' },
    home: null, work: 'squall-lettuce',
    idle: "Evening. It's my morning. Don't worry about it.",
  },
};

// The things found (section 10's twenty-four first, then the design's sums). place is a place id above or a city-* id.
export const DISCOVERIES = {
  'squall-wave-lid': {
    title: 'A lid with no name',
    text: "One lid on the wall has no name scratched inside it, only a drawing of a wave. The minder says it's been on the wall sixty years and nobody's taken it down.",
    where: 'a Paddleside Mill Room, the lid wall', place: 'squall-millroom',
    hint: 'Read the lid wall by the door of a Mill Room in the Shore.',
  },
  'squall-two-to-three': {
    title: 'The year it went to three',
    text: "The vote board for 58 years ago reads Keep 58, flat 42: the year swell hour went from two hours to three. It has been three hours ever since, and kept its name.",
    where: 'a Calms score room, the vote board', place: 'squall-scoreroom',
    hint: 'Look back along the vote board in a score room in the Calms.',
  },
  'squall-school-count': {
    title: 'The school count',
    text: "Under the real count somebody has chalked the school's: Children 74, swell; children 26, flat; and in small letters, ONE CHILD: BOTH. The school count does not count, and the school is very proud of it.",
    where: 'a Rows lobby, the school count', place: 'city-lobby',
    hint: 'Read the boards in a lift lobby in the Rows.',
  },
  'squall-board-41-112': {
    title: 'Board 41-112',
    text: "Built 214 years ago, eleven riders, nine decks, remade six times, and against the last name a pencil note: still learning.",
    where: 'a board works, the register', place: 'squall-boardworks',
    hint: 'Ask to see the register at a board works.',
  },
  'squall-the-stake': {
    title: 'The stake',
    text: "One stake on the walk has a dent worn into it at knee height. Everyone minds the stake once.",
    where: 'a Walks rope walk, a stake', place: 'squall-blockwalk',
    hint: 'Walk the length of a block rope walk and look low.',
  },
  'squall-bay-seven': {
    title: 'Bay seven',
    text: "Bay seven's curtain is embroidered NOT YOURS in sea-glass thread.",
    where: "a day room, bay seven's curtain", place: 'squall-dayroom',
    hint: 'Walk softly through a day room in the Quays.',
  },
  'squall-not-yet': {
    title: 'Not yet',
    text: "The card on the tomato's cloche says NOT YET, in five hands, dated across three weeks.",
    where: 'a Plots lamp allotment, a cloche with a card', place: 'squall-lamplot',
    hint: 'Look at the best bed in a lamp allotment.',
  },
  'squall-still-pools-plaque': {
    title: 'A bench by the still pools',
    text: "A bench plaque: For Maren, who swam here every lamp-up for sixty years and never once went near the lake.",
    where: "the Hollow's still pools, a bench plaque", place: 'squall-still-pools',
    hint: 'Sit on the benches by the still pools among the orchards.',
  },
  'squall-the-rest': {
    title: 'The rest',
    text: "On the back of the chandler's knot card is a child's drawing of a bowline, labelled THE REST.",
    where: "a Shore chandler, the knot card's back", place: 'squall-chandler',
    hint: 'Turn over the knot card in a chandler.',
  },
  'squall-cups-poured': {
    title: 'Cups poured so far',
    text: "At ten to five in the morning the court's tally board reads LETTUCE CUT 5.6 T · CUPS POURED SO FAR 2,214,000, rising while you watch.",
    where: 'a Quays court, the tally board at 04:50', place: 'city-court',
    hint: 'Stand under a Quays tally board before five in the morning.',
  },
  'squall-quietest': {
    title: 'The quietest place on the floor',
    text: "A slate in a fern garden: THE QUIETEST PLACE ON THE FLOOR. PLEASE KEEP IT THAT WAY. Under it, smaller: we mean you, Breakwater choir.",
    where: 'the Lee Wood, a fern garden by a pavilion', place: 'squall-lee-wood',
    hint: 'Walk into the Lee Wood at the front end of the Hollow.',
  },
  'squall-hut-nine': {
    title: 'Hut 9',
    text: "Hut 9 on the front bank is painted half signal yellow and half keep blue: two sisters, one hut.",
    where: "the lake's front bank, hut 9", place: 'squall-swell',
    hint: 'Walk the front bank from the paddle works and count the huts.',
  },
  'squall-swap-card': {
    title: 'A swap offered',
    text: "On the pinboard: Offered: one turn, any. Wanted: one afternoon of my brother not talking about the vote.",
    where: 'a turn room pinboard', place: 'squall-turnroom',
    hint: 'Read the SWAPS OFFERED cards in a Turn Board room.',
  },
  'squall-tray-ledger': {
    title: 'Twelve trays',
    text: "The tray ledger reads: lent for the march 9,300, back 9,288, and against the twelve, a list of names in pencil.",
    where: 'a cress shop counter, the tray ledger', place: 'squall-cress',
    hint: 'Look at the ledger on a cress shop counter.',
  },
  'squall-ninety-one': {
    title: 'Ninety-one, in advance',
    text: "Ninety-one has won the Low Decks League nine years running. Somebody has added a tenth, faintly, in advance.",
    where: 'the Grounds, the League board', place: 'squall-grounds',
    hint: "Read the League board at the Grounds' pavilion.",
  },
  'squall-sisters-leash': {
    title: 'A leash never used',
    text: "On the leash bench lies a leash with a tag: FOR RASA, FROM HER SISTER. NEVER USED. KEEP IT ANYWAY.",
    where: 'the Long Walk, the leash bench', place: 'squall-ropewalk',
    hint: 'Look along the leash bench at the Long Walk.',
  },
  'squall-light-one-back': {
    title: 'And the light one back',
    text: "Under the HEAVY LENGTH plate someone has scratched: AND THE LIGHT ONE BACK, THANK GOODNESS.",
    where: 'a Calms Long Bath, the HEAVY LENGTH plate', place: 'squall-longbath',
    hint: 'Find a Long Bath that runs round the drum and read the plate at its end.',
  },
  'squall-brass-ring': {
    title: "The founder's hand",
    text: "A brass ring is set in the view rail, worn smooth: where the Still Club's founder rested her hand.",
    where: "the Tenth Pool's view rail", place: 'squall-tenth',
    hint: 'Stand at the view rail of the Tenth Pool.',
  },
  'squall-race-all-time': {
    title: 'Raced, all-time',
    text: "In the corner of the race tally: Raced, all-time: the crest 1,894,322. Us 0. And a chalk mark for a draw that was rubbed out.",
    where: "Swell Street, the race tally's corner", place: 'squall-under',
    hint: 'Read the whole race tally in Swell Street, not only today.',
  },
  'squall-marrow-board': {
    title: 'The marrow board',
    text: "Two metres eleven, this block, a record; under it, a sketch of the marrow with spectacles.",
    where: 'a Rows score room, the marrow board', place: 'squall-scoreroom',
    hint: 'The marrow is on the right. People look at the marrow.',
  },
  'squall-noon-beans': {
    title: 'Noon beans',
    text: "One seed drawer is labelled NOON BEANS, which is a joke at the Lake Office's expense, and the beans are real.",
    where: 'a Plots Mill Room, the seed library drawers', place: 'squall-millroom',
    hint: 'Open the seed library drawers on the back wall of a Mill Room in the Plots.',
  },
  'squall-wherever': {
    title: 'The Lodge stair',
    text: "Two hundred and twelve drums are chalked on the risers, and one that just says HOME, crossed out, and WHEREVER written under it.",
    where: 'the Lodge over Station Ring Two, the stair', place: 'squall-lodge',
    hint: 'Climb the Lodge stair where the guests chalk their drums.',
  },
  'squall-crank-handle': {
    title: 'A bright place on the crank',
    text: "A crank handle in the paddle room is worn bright in one place, at the height of a child's hand.",
    where: 'the Lettuce Tanks, the paddle room', place: 'squall-lettuce',
    hint: 'Walk through the paddle room at the Lettuce Tanks.',
  },
  'squall-still-here': {
    title: 'Still here',
    text: "Somebody has laid out white stones on their plot in letters ten metres tall: STILL HERE. You read it from the lake, overhead.",
    where: 'the Hollow Plots, overhead from the lake', place: 'squall-hollow-plots',
    hint: 'Look straight up from the lake at the far bank.',
  },

  // ---- the design's sums
  'squall-heavy-length': {
    title: 'The heavy length',
    text: "Swimming round the drum at 1.5 metres a second you weigh 2.2% more going spinward at deck 150, and 3.2% more at deck 340. The water's lift does not change, so you sit a little lower one way and a little higher coming back; along the axis the lanes are fair.",
    where: 'a Long Bath that runs round the drum', place: 'squall-longbath',
    hint: 'Swim a length spinward and come back.',
  },
  'squall-dive-line': {
    title: 'The line in the tiles',
    text: "A drop of a metre off the board lands about 1.9 cm anti of where you aimed at deck 150. So a thin line is set in the tiles two centimetres anti of the board's centre, and you go in on the line.",
    where: 'the Open Water, the board', place: 'squall-openwater',
    hint: 'Look at the tiles under the board at the Open Water.',
  },
  'squall-walk-axis': {
    title: 'Why the walk runs along the axis',
    text: "Laid round the drum, a straight strand rises clear of the curving floor at its middle: 15 cm for 58 metres at deck 51, and 7.2 metres for the Long Walk's 400, through two ceilings. Along the axis the floor is straight, so every walk runs that way, even where that makes it short.",
    where: 'a rope walk, the plate', place: 'squall-blockwalk',
    hint: 'Read the plate that says the walk is short because the drum is round.',
  },
  'squall-lid-wall': {
    title: 'The lid wall',
    text: "A block's Mill Room keeps a lid for every resident, each with a name scratched inside, and six that say GUEST. When somebody dies their lid stays a year, then goes to the next child born in the block.",
    where: 'a Mill Room, the lid wall', place: 'squall-millroom',
    hint: 'Ask the minder why some lids are older than the names in them.',
  },
  'squall-heliox-lids': {
    title: 'Why everything has a lid',
    text: "Heliox pulls heat from food about four times as fast as air, so a bowl that stays hot ten minutes in air is cold in about two and a half. Everything in a Mill Room travels under a lid.",
    where: 'a Mill Room, the pass', place: 'squall-millroom',
    hint: 'Talk to the minder of a Mill Room.',
  },
  'squall-fifty-five': {
    title: 'Fifty-five days',
    text: "About 330 decks share the Hollow in two six-hour turns a day, three decks a turn, so each deck's turn comes round every 55 days. A guest has no deck, and swell hour, noon to three, is everybody's.",
    where: 'a Turn Board room, the board', place: 'squall-turnroom',
    hint: 'Find your deck on the Turn Board, if you had one.',
  },
  'squall-board-price': {
    title: 'Nobody has a new board',
    text: "A new board is 12.4 kilograms of new mass at 25 a kilogram: 310. Remade, it takes 1.2 kilograms of new skin and three hours of somebody's time, about 40 in all, so boards are inherited like chairs.",
    where: 'a board works, the price card', place: 'squall-boardworks',
    hint: 'Read the price card at a board works.',
  },
  'squall-tank-ripple': {
    title: 'Slower at half a g',
    text: "A one metre ripple crosses a lettuce tank at 1.24 metres a second, at nearly a full g. The same ripple on the Hollow lake would go 0.88: everything on water is about 1.4 times slower at half a g.",
    where: 'the Lettuce Tanks, the gantry plate', place: 'squall-lettuce',
    hint: 'Read why the tanks are rocked, on the harvest gantry.',
  },
  'squall-tenth-dive': {
    title: 'Two and a half seconds of falling',
    text: "At a tenth of a g a dive off the Tenth Pool's three metre board takes about two and a half seconds, and lands 28 cm anti of where you aimed. A ripple crosses your hand at 0.4 metres a second.",
    where: 'the Tenth Pool, the board', place: 'squall-tenth',
    hint: 'Read the card on the Tenth Pool board before you go in.',
  },
  'squall-swell-cost': {
    title: 'What the swell costs',
    text: "The forty-two paddles draw about 0.7 MW for three hours, 2.1 MWh a day. Spread over two hundred million people that is about a hundred thousandth of a kay a head. Flat Water put the figure on a placard so people would stop telling them.",
    where: 'the paddle works, the gallery plate', place: 'squall-swell',
    hint: 'Climb to the roof gallery of the paddle works.',
  },
  'squall-crest-speed': {
    title: 'The longest ride',
    text: "In the Deep Lane a crest runs 3.9 metres a second, 5.1 seconds behind the last. Its set of eight travels at half that, so a crest crosses its set in about 82 seconds: the longest ride on the lake.",
    where: 'the lake, the gallery plate', place: 'squall-swell',
    hint: 'Watch a full set go through from the gallery.',
  },
  'squall-tray-light': {
    title: 'The dear part of cress',
    text: "A tray of cress under the lamp shelf uses about 0.12 kWh of light a day, and sells at 0.1. The keeper says the lamp is the dear part and you should eat it.",
    where: 'a cress shop, the lamp shelf', place: 'squall-cress',
    hint: 'Ask the keeper of a cress shop what a tray costs her.',
  },
  'squall-light-pool': {
    title: 'One lamp, twelve plots',
    text: "A plot of four square metres lit like an overcast day for twelve hours costs 1.9 kWh a day, so twelve plots cost 22.8: about one wallet between twelve households. That is why everybody watches plot seven.",
    where: 'a lamp allotment, the light pool slate', place: 'squall-lamplot',
    hint: 'Read the rota slate on a lamp allotment wall.',
  },

  // ---- the shared lots' ids, in Squall's way
  'flat-draw': {
    title: 'Draw Day',
    text: "Squall is a drawn holdings drum: a place passes whole to one heir, and nobody draws for a flat. What goes by lot is the room for third children, read out at noon on Draw Day at every station ring, about 5,060 permits a ring.",
    where: 'a block office', place: 'city-room',
    hint: 'Read the Draw Day board in a block office.',
  },
  'blocks-leave': {
    title: 'A third by naming or by the draw',
    text: "A couple has two children by right and a third by naming, when somebody heirless names them, or by the draw on Draw Day. Couples who have entered for twenty-five years and never won are a known kind of person, and so are the ones who stop entering.",
    where: 'a block office', place: 'city-room',
    hint: "Ask at a block office who is entered in this year's draw.",
  },
};

// The journal's glossary: the design's twelve customs first, then the general terms in Squall's way. Two sentences at most.
export const CUSTOMS = [
  { term: 'Stand up slowly', text: "Said on parting, on lifting something heavy, and to anyone standing up from a bench. It means mind how you go." },
  { term: 'Have you been in yet?', text: "Asked of every guest, by everyone. The polite answer is \"not yet\"; the Squall answer to that is \"you will\"." },
  { term: 'The lid wall', text: "Every resident's lid hangs by the Mill Room door with a name scratched inside. When somebody dies, their lid stays a year, then goes to the next child born in the block." },
  { term: 'Chalk it and it happened', text: "Any figure can go on a score room board; a disputed one is chalked twice until the keeper rules. Calling someone \"a figure on the left\" means they are all vote and no marrow." },
  { term: 'Draw Day', text: "Each ring reads out its placings at noon, 28 to a ring; the drawn walk home through their block's court and are clapped by people they do not know. Losing is called \"next year's draw\"." },
  { term: 'Swapping turns', text: "A Hollow turn is the drum's classic gift. Swapping one for help (reading to somebody's mother, a week's laundry) is common and a little sentimental." },
  { term: 'Sandwiches for both sides', text: "On vote day the cress shops feed the march and the watchers alike. Anyone handing a sandwich across the rope says \"both ways round\"." },
  { term: 'The Calm Swim', text: "The morning after the count, 06:00 to 09:00, the lake belongs to whoever marched. Wardens open the gates and keep out of the water, and the Lodges send broth." },
  { term: 'Ears under', text: "At the Long Baths and the Tenth Pool, float hour is silent. \"Ears under\" is what you say to anyone talking." },
  { term: 'Two sittings', text: "The Quays eat dinner at 06:30 and breakfast at 16:30, and the Mill Rooms keep both. Asking a night worker \"how was your day\" is good manners at either." },
  { term: 'Lift days', text: "Each block chalks the days since its lifts last stopped, and nobody says the figure aloud. When it goes back to nought the block stands the lift crew a round of gin in the cellar, since the Mill table is free and a free dinner is no thanks." },
  { term: 'The Set Call', text: "At 11:45 a flute on the racks' roof plays one phrase eight times, and people on the banks hum the eighth. Children call any eightfold repetition \"a set\"." },

  { term: 'Guest-right', text: "Squall joins guest-right but keeps no Margin, so a guest gets a bed in a Lodge over the station ring for three nights, free, with a key, a towel chit and a turn card. You eat at the Mill table like everybody." },
  { term: 'Lids', text: "Heliox pulls heat out of food about four times faster than air, so every dish in a Mill Room comes covered. Lift the lid when you sit." },
  { term: 'The waste-heat loop', text: "The food plant's 65 degree loop runs through every kitchen and bath, so holding, brewing and the night stew are free, and so is the Long Bath's warmth. Searing and frying are what cost power." },
  { term: 'Drawn holdings', text: "A place passes whole to one heir, the heirless name an heir, and a couple has two children by right and a third by naming or by the draw. There is no flat lottery in Squall." },
  { term: 'The Lodges', text: "Inns the drum keeps over its station rings, where guests sleep three nights free and chalk their home drum on the stair. Behind the Lodge desk hang 212 hooks, one for every drum that has sent a guest." },
  { term: 'Hollow turns', text: "The Hollow goes by deck: two six-hour turns a day, 06:00 to 12:00 and 15:00 to 21:00, three decks a turn, so each deck's turn comes round every 55 days. The Turn Board shows whose it is." },
  { term: 'Swell hour', text: "Noon to three, when forty-two paddles make crests on the lake and the whole Hollow floor is open to anyone, guests included. It was an hour once; the name stayed." },
  { term: 'The swell vote', text: "Every year Squall votes on whether to keep the paddles, and every year it comes out about 71 to 29 to keep. The losers march down Tern Avenue, and both sides eat the same sandwiches." },
  { term: 'Kays', text: "What people call kWh, the only money: a claim on the raft's beam, booked a year ahead. A wallet is 21.6 kays a day." },
  { term: 'The price of an hour', text: "Paying someone for their time moves claims and spends no energy. Squallers spend about a quarter of their wallets on each other's time, so an hour costs about 3 kWh." },
  { term: 'New mass', text: "New things cost about 25 kWh a kilogram, so a new board is 310 and a remade one about 40. Things are mended, remade and inherited, boards included." },
  { term: 'The Mill', text: "The first food tier: chemistry that makes starch, sugar, fat and amino acids without a living cell. In Squall the Mill table is free in every block, robots cook, and the regulars run the room." },
  { term: 'The Nine', text: "A seasoning of the nine essential amino acids, set on every Mill table, bitter under its salt. Have some Nine is what people say to anyone who looks peaky." },
  { term: 'The Glide', text: "Free travel between neighbouring drums: a car let go from one rim falls 140 seconds in a straight line and is caught by the next drum's rim at exactly its speed. Squall's next drum is Gloaming, every two minutes, the last at one." },
  { term: 'A cab', text: "A six-seat car, one party each, that runs door to door in the lift cores and on the line decks with no changes. Its cabin hangs on a gimbal and leans against the drum's sideways push." },
  { term: 'Spinward and anti', text: "The two ways round the drum. Going spinward makes you a little heavier and going anti a little lighter; along the axis nothing changes, which is why rope walks and lanes run that way." },
  { term: 'Out and up', text: "Out is down, toward the rim and full weight; up is in, toward the axis and the Hollow. The lake is always up." },
  { term: 'Decks and Rings', text: "A Squall address is a deck and a Ring: deck numbers count up from the rim, four metres apart, and nine Rings run along the axis. Saltings, over the station, is decks 16 to 21." },
];

// Things the player carries or is given. icon is one of the keys src/content/items.js uses; from is a cast id.
export const ITEMS = {
  'lodge-key': {
    name: 'Lodge key',
    desc: "A key on a sea-glass tag stamped 3.14: a bunk on the Lodge's third terrace, with a window onto the court. Hang it on your home drum's hook when you go.",
    icon: 'key', from: 'ilari',
  },
  'towel-chit': {
    name: 'Towel chit',
    desc: "Good for a robe and a towel, free, at any robe house for three days. Bring them back wet.",
    icon: 'chit', from: 'ilari',
  },
  'turn-card': {
    name: 'Turn card',
    desc: "GUEST · NO DECK · SWELL HOUR IS YOURS · FOR THE REST, ANY DECK THAT IS UP MAY TAKE YOU IN. Ilari says that is arithmetic.",
    icon: 'card', from: 'ilari',
  },
  'pilar-slate': {
    name: "Pilar's slate",
    desc: "Chalked in a warden's quick hand: \"No, Grandad. Kindly. On the jetty at two, working, same as every year. P.\" Try not to smudge it.",
    icon: 'card', from: 'pilar',
  },
  'banner-cord': {
    name: 'Banner cord',
    desc: "Sixty metres off the morning's laying at the Long Walk, coiled and tagged BREAKWATER. At 0.3 a metre it is the march's dearest thing.",
    icon: 'thread', from: 'rasa',
  },
  'cress-trays': {
    name: 'A crate of cress trays',
    desc: "Trays of cress from Lampfield for the march's sandwiches, both sides. Trays back by Wednesday, washed.",
    icon: 'sprig', from: 'wenna',
  },
  'crate-chit': {
    name: 'Crate chit',
    desc: "THE LODGE · 1 crate · signed ______. One crate of sea lettuce from the night's cut, for the broth at the Calm Swim.",
    icon: 'chit', from: 'kofi',
  },
  'tally-card': {
    name: "Haakon's tally card",
    desc: "A card worn soft at the corners with sixty-two marks on it, one for every march. He says he'll start another.",
    icon: 'card', from: 'haakon',
  },
};

// Loading-screen lines: how to play, then true things about Squall.
export const TIPS = [
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'Space to jump. In the Hollow, at half a g, you will jump higher than you meant to.',
  'E to use things and talk to people. They will ask whether you have been in yet.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'In the map, V changes the view: the block you are in, your decks all the way round the drum, and the whole drum in section.',
  'P takes a photo. The best card home has a picture on the front.',
  'Esc opens the menu.',
  // the design's loading lines
  'Squall: two hundred million people, and on any afternoon about 146,000 of them are at the lake.',
  'Stand up slowly. It means mind how you go.',
  "The Lettuce Tanks' paddles have run for 211 years without a stop.",
  'Swell hour is noon to three. It used to be an hour. The name stayed.',
  'A Hollow turn comes round every fifty-five days. People give them as presents.',
  'The Long Walk runs four hundred metres along the axis, the longest flat view in the drum.',
  'Every block keeps a score room. Write it down and it happened.',
  'Flat water loses every year, about seventy-one to twenty-nine, and cheers the number.',
  'In the Calms, a block\'s centre is a bath, and the Mill table moves into the court.',
  "Squall's night crews eat dinner at half past six in the morning.",
  'Twelve plots, one lamp: 22.8 kWh a day, about one wallet between twelve households.',
  'A ripple on the Tenth Pool takes two and a half seconds to cross your hand.',
  // Squall's own
  'Swell hour is open to anyone, guests included. The racks lend yellow boards.',
  'Everyone falls off. At half a g a fall from standing takes nearly a second.',
  'The swell vote is the day after you arrive: polls 8 till 8 at every lobby, the count at nine.',
  'Guests sleep in the Lodge over the station, three nights free, and eat at the Mill table like everybody.',
  'Every dish comes under a lid. The Nine is in the bowl with the chipped rim.',
  "An hour of someone's time costs about 3 kays in Squall.",
  'A robe is 0.2, a towel 0.1, a ding mended 0.6. Bring the robe back wet.',
  'Home lamps come up at half past six and fade at eleven.',
  'The sunline dawns from six to nine, holds full until three, and dusks until six. Squall\'s dusks are plain.',
  'You have no deck, so the Hollow is yours at swell hour, and on any deck\'s turn that will take you in.',
  'No swell talk on the rope walks before the gong.',
  'Both sides eat the same sandwich: cress and miso, or miso and cress.',
  'A fid dropped from two metres at the Long Walk lands about five centimetres anti of where it left your hand.',
  'The Quays never go below half light. Somebody is always on shift.',
  'Sound runs 1.8 times faster in heliox. Shout down the Long Walk and it comes back in 1.3 seconds.',
  'A tomato costs half a kay. An orchard apple, 4.4. A new board, 310.',
  'Glide to Gloaming every two minutes. The last is at one.',
  'Some things only happen on one of the three days. Your journal keeps what you find.',
  'On the fourth morning, write your card home at the Lodge desk. The light is better there.',
];
