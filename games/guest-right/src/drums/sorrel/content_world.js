// Sorrel's places (shapes as in src/content/places.js). From content/drums/sorrel.md, sections 3, 5, 6, 7 and 8, with
// docs/sorrel.md winning where they differ. Place ids of Sorrel's own lots, centres and landmarks are prefixed 'sorrel-'
// (see KEYS.md beside this file). Discoveries, customs, items and tips are in content_finds.js.

// area: chatter heard in a place includes lines tagged with its area. Landmarks take the area of the region they stand
// in, so the Barrel hears the Bone Decks' talk and the Moth Organ the Benches'.
export const PLACES = {
  // ---- the kinds of place every generated block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue',
    sub: 'Sorrel · runs spinward',
    blurb: 'A block\'s avenue, an arcade no higher than a room, running spinward and curving up ahead of you. Walk it spinward and you are a little heavier; the trolley is slower than you that way.',
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street',
    sub: 'Sorrel · runs along the axis',
    blurb: 'A block\'s street, along the axis, where the floor stays level and a lid slid down a table runs true. The Mill hall\'s long tables are laid the same way.',
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium',
    sub: 'Sorrel',
    blurb: 'The court where a block\'s avenue and street cross, lit like an overcast day from seven to seven, or not, as the block has voted. Pears on the bright wall, a pitch, a market, or a dim wood.',
  },
  'city-hall': {
    name: 'a Mill hall', sign: '', area: 'city', kind: 'hall',
    sub: 'Sorrel · the block\'s Mill hall',
    blurb: 'A block\'s free Mill table: three meals a day, hot under lids at long tables. Robots cook and the regulars run the room. Nobody under thirty admits to eating here by choice, though most of them do.',
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop',
    sub: 'Sorrel',
    blurb: 'One of a block\'s shops, at about three kays an hour of somebody\'s time, with something under a lid on the counter.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room',
    sub: 'Sorrel',
    blurb: 'One of the rooms a block keeps: a clinic, a laundry, a choir room, the turn board, the knotlarder, the wheel room.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby',
    sub: 'Sorrel · cabs and stairs',
    blurb: 'A lift core\'s lobby: a cab to anywhere in the drum, the stair beside it, a copy of the block\'s turn board, and the Morning\'s slate or Leave the Bench\'s, depending on the deck.',
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room',
    sub: 'Sorrel',
    blurb: 'The large room a block is known for: a spinball hall, a guest inn, a remaking yard, a Warm Floor nursery, a club room for the Round, the baths.',
  },

  // ---- arriving (section 8; docs/sorrel.md: Station Ring Two is the station for Chervil and Rue)
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'platform',
    sub: 'Sorrel · the Keel · deck 1',
    blurb: 'The rim deck at a full g, where glide cars come in from Chervil and Rue. Low and wide, pewter columns, lamp-lit like a living room, and busiest on Thursday evenings.',
  },
  'sorrel-turnsboard': {
    name: 'the Turns Board', sign: 'THE TURNS BOARD', area: 'station', kind: 'hall',
    sub: 'Station Ring Two',
    blurb: 'Slate grey tiles and lamp-white letters, a band of each Hour\'s colour down the left: today\'s Hollow turns by deck, the lake\'s hours, and GONE UP SINCE SUNDAY, ticking up one every nineteen seconds.',
  },
  'sorrel-counter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'counter',
    sub: 'Station Ring Two',
    blurb: 'A booth by the first pier. The free cup is Sorrel\'s peppery Mill broth with a sticky rice ball in a paper twist, and the cup comes with a pewter-coloured lid that they want back.',
  },
  'sorrel-inndesk': {
    name: 'the inn desk', sign: 'GUESTS · THREE NIGHTS · INNS', area: 'station', kind: 'desk',
    sub: 'Station Ring Two',
    blurb: 'Sorrel keeps no Margin, so guests sleep in inns near the station rings. A clerk in a felt-moss jacket gives out inn chits, chalk for the stair and a cab list in the Hours\' colours.',
  },
  hollow: {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'park',
    sub: 'Sorrel · half a g',
    blurb: 'Lawns mown in bands an Hour wide, orchards on the Hour and Ring lines, a lake of three square kilometres with Bench Island in it, and the pavilions every 170 m. Lit plain: warm, then white.',
  },

  // ---- the centre (section 5, lidhall): one key, six forms by region
  'sorrel-lidhall': {
    name: 'the Mill hall', sign: 'MILL HALL', area: 'city', kind: 'hall',
    sub: 'Sorrel · the Mill table, free, under lids',
    blurb: 'Long tables along the axis, the hatch in the middle bay with the herb pot\'s cuttings on the sill, and either side of it the lid racks: pewter lids on numbered pegs, a lip along the anti side of every shelf.',
  },
  'sorrel-lidhall-day': {
    name: 'the Mill hall', sign: 'MILL HALL', area: 'bonedecks', kind: 'hall',
    sub: 'Sorrel · the Bone Decks · two children\'s sittings at noon',
    blurb: 'A day hall with two children\'s sittings at noon, the little ones first, every bowl lidded so a spill stays a spill, and a rack of small lids at a child\'s height.',
  },
  'sorrel-lidhall-doorsteps': {
    name: 'the Mill hall', sign: 'MILL HALL', area: 'doorsteps', kind: 'hall',
    sub: 'Sorrel · the Doorsteps · strangers seated together',
    blurb: 'The regular at the door seats strangers together, as at Ring Two. "Sit there. That\'s Chervil manners, and we\'ve caught them." Luggage under half the benches.',
  },
  'sorrel-lidhall-crew': {
    name: 'the Mill hall', sign: 'MILL HALL', area: 'crewrows', kind: 'hall',
    sub: 'Sorrel · the Crew Rows · tables of six',
    blurb: 'Tables of six, each a crew\'s own, with the crew\'s number on a plate. The crew pot on Fridays, and the choir after supper, loud, for whoever is out on the panels.',
  },
  'sorrel-lidhall-canteen': {
    name: 'the Mill hall', sign: 'MILL HALL', area: 'benches', kind: 'hall',
    sub: 'Sorrel · the Benches · every regular\'s own lid',
    blurb: 'A canteen: along one wall every regular\'s own dented lid hangs on a hook, after the Lid Wall. Aprons on, sawdust on the cuffs, lunch at half twelve sharp.',
  },
  'sorrel-lidhall-quiet': {
    name: 'the Mill hall', sign: 'MILL HALL', area: 'hazels', kind: 'hall',
    sub: 'Sorrel · the Hazels · felt, no music',
    blurb: 'Felt on the walls and under the tables, no music, and reading tables in the far bay. Lids are lifted softly here, and set down softer.',
  },
  'sorrel-lidhall-tea': {
    name: 'the tea hall', sign: 'MILL HALL', area: 'ups', kind: 'hall',
    sub: 'Sorrel · the Ups · the urn and the glass lid',
    blurb: 'An urn older than most of the regulars, a cake under a glass lid, a bench every few tables, and on Thursdays the tea dance coming through the wall.',
  },
  // ---- Sorrel's own lots (section 5)
  'sorrel-ballhall': {
    name: 'a spinball hall', sign: 'SPINBALL', area: 'city', kind: 'room',
    sub: 'Sorrel · axis flies true · spin sinks · anti floats',
    blurb: 'A court 32 by 20 m along the axis, a hoop at each axis end, SPIN painted down the spinward side and ANTI down the other, a gallery of parents and a measuring wall by the bench.',
  },
  'sorrel-guestinn': {
    name: 'a guest inn', sign: 'INN', area: 'city', kind: 'room',
    sub: 'Sorrel · three nights on guest-right',
    blurb: 'A desk with a key board and a slate of glide times, and the chalk stair rising seven metres to a gallery of rooms, its risers chalked with every drum\'s name in a hundred hands.',
  },
  'sorrel-remakeyard': {
    name: 'a remaking yard', sign: 'REMAKING YARD', area: 'city', kind: 'works',
    sub: 'Sorrel · take it apart together',
    blurb: 'Rows of benches with vices and lamps, a frame jig for sofas, webbing sorted by colour, a weighing platform, chairs hung from hooks overhead waiting their turn, and the sums table, new against remade, in chalk.',
  },
  'sorrel-clubroom': {
    name: 'a club room', sign: 'CLUB ROOM', area: 'city', kind: 'room',
    sub: 'Sorrel · the Hour\'s club for the Round',
    blurb: 'The Hour\'s banner on the end wall and beside it the overhead Hour\'s banner, upside down. A records board in three columns, AXIS, SPIN, ANTI, and a treadle track along the axis wall.',
  },
  'sorrel-shoes': {
    name: 'a shoe mender', sign: 'SHOES', area: 'city', kind: 'shop',
    sub: 'Sorrel · soled while you wait, in your socks',
    blurb: 'A wall of wooden lasts, a pair for every household that asks, and a shelf of soled shoes with tickets. In the Crew Rows the sled boots stand in sixes, crimson underneath.',
  },
  'sorrel-warmfloor': {
    name: 'a Warm Floor', sign: 'WARM FLOOR', area: 'city', kind: 'room',
    sub: 'Sorrel · shoes off, socks on',
    blurb: 'A day nursery on pale planks over the loop\'s pipes, thirty degrees and free. Babies crawl from warm patch to warm patch; one of the cots along the back wall is a form, with its card.',
  },
  'sorrel-hourboard': {
    name: 'the turn board', sign: 'TURN BOARD', area: 'city', kind: 'room',
    sub: 'Sorrel · swapped or given, never sold',
    blurb: 'One long wall of slate in three panels: NEXT TURN, SWAPS and GIVEN, where elders sign their spare lamp-dawn hours to whoever stayed late for them.',
  },
  'sorrel-knotlarder': {
    name: 'the knotlarder', sign: 'KNOTLARDER', area: 'city', kind: 'room',
    sub: 'Sorrel · fifty-five days',
    blurb: 'Crocks floor to ceiling, each under a household\'s lid and number, a long table for Knotnight, a shelf of spare days for anybody, and the roll: who has shown their larder this year.',
  },
  'sorrel-wheelroom': {
    name: 'the wheel room', sign: 'WHEEL ROOM', area: 'city', kind: 'room',
    sub: 'Sorrel · wheels not buttons',
    blurb: 'Three valve wheels on the back wall, painted red vein, under plates: AIR, WATER IN, WATER BACK. A hand pump, device lamps on charge, the stair diagram and the drill board.',
  },
  'sorrel-gincellar': {
    name: 'a gin cellar', sign: 'GIN', area: 'city', kind: 'shop',
    sub: 'Sorrel · gin near cost · fortified · we stop at five',
    blurb: 'Down three steps: a counter of gin-glass, four small tables and a shelf of jook bowls with lids. At your fifth glass they stop, politely, and bring you a bowl. Free.',
  },
  'sorrel-lidsmith': {
    name: 'a lidsmith', sign: 'LIDSMITH', area: 'city', kind: 'shop',
    sub: 'Sorrel · lids mended, numbered and lent',
    blurb: 'A small anvil and round-faced hammers, a wall of lids in sizes, a number press and a lending rack. Dents beaten out, knobs replaced, lids lent for a party, free, back by Thursday.',
  },
  'sorrel-hourdish': {
    name: 'the Hour\'s dish', sign: 'OUR DISH', area: 'city', kind: 'shop',
    sub: 'Sorrel · the Hour decides, never the cook',
    blurb: 'A counter in the Hour\'s colours and a pot under a lid: Heron\'s still broth, Bee\'s comb toffee, Stag pudding, Wolf\'s crew pot sold only to six.',
  },
  // ---- court middles
  'sorrel-pearwall': { name: 'the pears', sign: '', area: 'city', kind: 'atrium', sub: 'Sorrel · a block court', blurb: 'Espaliered pears on the court\'s bright wall, sheer for two decks while the terraces step back. Brushes on hooks, a folded winter tent, and the basket a hand\'s width anti of the wall.' },
  'sorrel-dimwood': { name: 'the dim wood', sign: '', area: 'hazels', kind: 'atrium', sub: 'Sorrel · a block court', blurb: 'The court planted as a wood of birch, hazel and yew on bark, ferns under, benches facing nowhere in particular, lit like a cloudy evening. Past the second birch, voices down.' },
  'sorrel-spinpitch': { name: 'the pitch', sign: '', area: 'city', kind: 'atrium', sub: 'Sorrel · a block court', blurb: 'A pitch painted on the court floor along the axis, a hoop on a post at each end, SPIN and ANTI down the sides, and a bench of balls with children\'s names on them.' },

  // ---- the home block and the inns (section 8; docs/sorrel.md for the Chalk Stair Inn)
  'sorrel-tablesinn': {
    name: 'the Tables Inn', sign: 'THE TABLES INN', area: 'doorsteps', kind: 'room',
    sub: 'Tide Steps · above the platform · Ring Two',
    blurb: 'Tide Steps\' guest inn, a stair\'s climb above Station Ring Two: a desk with a key board, a chalk stair to the gallery, Room 14 with a lidded jug of water, and supper at seven under a lid.',
  },
  'sorrel-tidesteps-hall': {
    name: 'Tide Steps Mill Hall', sign: 'MILL HALL', area: 'doorsteps', kind: 'hall',
    sub: 'Tide Steps · the Tables · Ring Two',
    blurb: 'The home block\'s Mill hall, Doorsteps form: strangers seated together, peppery broth from the ring counters\' pot, and the Last Glide\'s commuters at the far tables after one.',
  },
  'sorrel-chalkstair': {
    name: 'the Chalk Stair Inn', sign: 'THE CHALK STAIR INN', area: 'doorsteps', kind: 'room',
    sub: 'Doorsteps · deck 18 · Ring Seven · Hare',
    blurb: 'Sorrel\'s best-known guest inn, near Station Ring Seven: every traveller chalks their home drum on its stair. The riser by the desk says SPELT, and spells it wrong.',
  },

  // ---- landmarks (section 6)
  'sorrel-sleepers': {
    name: 'the Sleepers', sign: 'THE SLEEPERS', area: 'sleepers', kind: 'works',
    sub: 'line deck 138 · Ring Nine · Otter',
    blurb: 'One hall 470 m spinward and two decks high, cut into 23 aisles of racks: 10,120 cab berths, a green lamp on each. At half past four they wake from the far end.',
  },
  'sorrel-ashgrove': {
    name: 'the Court at Ashgrove', sign: 'THE COURT AT ASHGROVE', area: 'arcades', kind: 'yard',
    sub: 'Low decks · decks 73 to 78 · Ring Three · Bee',
    blurb: 'A court 90 by 60 m and six decks tall under planted terraces, two bridges across it, and on the sheer bright wall three pear trees older than anyone, voted the light again.',
  },
  'sorrel-organ': {
    name: 'the Moth Organ', sign: 'THE MOTH ORGAN', area: 'benches', kind: 'hall',
    sub: 'Middle decks · decks 225 to 229 · Ring Seven · Moth',
    blurb: 'A court five decks tall whose front wall is pipes, pewter and night loaf, the biggest 17.6 m, and one tower in Otter\'s teal and white that came from the Pipe Court.',
  },
  'sorrel-barrel': {
    name: 'the Barrel', sign: 'THE BARREL', area: 'bonedecks', kind: 'hall',
    sub: 'Low decks · decks 31 and 32 · Ring Five · Heron',
    blurb: 'Sorrel\'s great spinball hall, two decks tall under a long vault: a pitch along the axis, the Heavy Stand spinward and the Light Stand anti, and twelve Hours\' banners overhead.',
  },
  'sorrel-lake': {
    name: 'the lake at lamp-dawn', sign: '', area: 'hollow', kind: 'park',
    sub: 'the Hollow · Fox to Stag · Rings Four to Six',
    blurb: 'Bench Island and the Elders\' Bench, the Last Stair coming up through the island\'s pavilion, and from six a slow stream of the old swimming 540 m to the Robe House in the plain dawn.',
  },
  'sorrel-frontwall': {
    name: 'the Dawn Rail and the Third', sign: '', area: 'frontwall', kind: 'park',
    sub: 'the front wall · Ring One',
    blurb: 'Terraces round the front wall above the Front Wood: the Dawn Rail for elders who would rather watch, the Quarter where children learn to stop, and the Third, where Sorrel marries at dusk.',
  },
  'sorrel-robehouse': {
    name: 'the Robe House', sign: 'ROBE HOUSE', area: 'hollow', kind: 'room',
    sub: 'the Hollow · the lake\'s front shore',
    blurb: 'A long low house on the shore: a wet queue along a rope for robes, and lidded cups from the broth urns. Robe, then broth, then talk.',
  },
};
