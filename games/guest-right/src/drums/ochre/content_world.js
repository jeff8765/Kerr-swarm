// Ochre: places, people, finds, customs, things and loading lines (shapes as in ARCHITECTURE.md "Content data" and
// src/content/*.js), from content/drums/ochre.md §3 to §10. Ids of Ochre's own places are prefixed ochre-; the city-* ids
// are the kinds of place every generated block has, said Ochre's way. KEYS.md lists every id and who builds what.
//
// Ochre has no Margin, no Ledger and no long table to a block: a guest lodges with a household, signed for, and blocks eat
// at a free Mill table in the mill room, where robots cook and the regulars run the room.

export const PLACES = {
  // ---- the kinds of place every block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Ochre · runs spinward',
    blurb: 'A block\'s avenue, running spinward, so the floor climbs ahead of you and behind. Somebody\'s shifts are chalked on a slate by every few doors.',
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Ochre · runs along the axis',
    blurb: 'A block\'s street, along the axis, where the floor stays level and a poured line runs true.',
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Ochre',
    blurb: 'The atrium where a block\'s avenue and street cross, lit like an overcast day from half past five to half past five, with a settling pan, a mural, a leaving board or a garden of namestones somewhere in it.',
  },
  'city-hall': {
    name: 'a mill room', sign: '', area: 'city', kind: 'hall', sub: 'Ochre · the Mill table',
    blurb: 'The block\'s free Mill table, three meals a day under lids, run by a paid keeper and the regulars. By the door, on a chain, the block\'s book, where Ochre signs for things.',
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Ochre',
    blurb: 'One of a block\'s shops, kept by somebody who lives within a hundred metres of it, with a slate by the door and a book on the counter to sign.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Ochre',
    blurb: 'One of the rooms a block keeps for itself: a clinic, a block office, a laundry, a foster room, a lime room, a satchel room.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Ochre · cabs and stairs',
    blurb: 'A lift core\'s lobby, every hundred metres, with a stair beside the cab berths and a slate of somebody\'s shifts on every landing.',
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Ochre',
    blurb: 'The large room a block is known for: a wet shop, a pump shop, a kitchen school, a drying loft, a bet room, a school, the baths.',
  },

  // ---- the centres a block's court may have at its front (§5)
  'ochre-millroom': {
    name: 'a mill room', sign: 'MILL ROOM', area: 'city', kind: 'hall', sub: 'Ochre · the Mill table · the block\'s book',
    blurb: 'Bays of two tables of twelve, a hatch with lid racks either side, the block board in umber with straw letters, and the block\'s book on a chain by the door. A wash bay in the works form, a glide clock in the family form, low tables in the foster form, a painted wall in the mural form, slate tables in the plain form.',
  },
  'ochre-crewhall': {
    name: 'a crew hall', sign: 'CREW HALL', area: 'city', kind: 'hall', sub: 'Ochre · the Heat Yards · soup first',
    blurb: 'A crew\'s own hall, where its hands eat before and after each shift and the neighbours eat with them. A long bench under the dose board, the crew\'s page of the Book, a tea urn that has not been cold in anyone\'s memory, and one hook marked GUEST with a cup on it.',
  },

  // ---- the new kinds of lot (§5): the zone each one's builder gives it
  'ochre-wetshop': {
    name: 'a wet shop', sign: 'WET SHOP', area: 'city', kind: 'room', sub: 'Ochre · wash, settle, pour off, mull',
    blurb: 'A block\'s small colour works: twelve settling tanks along the back wall in two tiers, washing troughs and sieve racks, muller benches with glass slabs, a pour clock, and a half door to the street that children hang over.',
  },
  'ochre-pumpshop': {
    name: 'a pump shop', sign: 'PUMP SHOP', area: 'city', kind: 'room', sub: 'Ochre · the Heat Yards · most of us have never been out',
    blurb: 'Four long benches with pump casings open on them, a parts wall, a clear test column six metres tall with a gauge at its foot, a shelf of returned pumps each with its note tied on, and the Floor Club\'s slate.',
  },
  'ochre-kitchenschool': {
    name: 'a kitchen school', sign: 'KITCHEN SCHOOL', area: 'city', kind: 'room', sub: 'Ochre · the second kitchen',
    blurb: 'Eight stations of four on the 65 °C loop, a long pass, a lid wall and trolleys to the mill room. Fosterlings from ten to thirteen cook the block\'s supper twice a week, and each writes one dish from home into the book.',
  },
  'ochre-dryingloft': {
    name: 'a drying loft', sign: 'DRYING LOFT', area: 'city', kind: 'room', sub: 'Ochre · warm, not bright',
    blurb: 'Racks of four hundred trays of settled paste over the food plant\'s 65 °C loop, a dim lamp, louvres high on one wall, and one door with a spring on it. Shut it. The loop is free. The corridor is not.',
  },
  'ochre-betroom': {
    name: 'a bet room', sign: 'THE BOOK', area: 'city', kind: 'room', sub: 'Ochre · stakes 0.1 · crews may not bet',
    blurb: 'A chalk wall of the River drawn from memory by a retired hand, with the crews\' names for its stars; the slate of the week\'s occultations with odds; benches; a tea urn. Nobody here has seen it. Everybody here has an opinion.',
  },
  'ochre-fosterroom': {
    name: 'a foster room', sign: 'FOSTER ROOM', area: 'city', kind: 'room', sub: 'Ochre · homework · letters home',
    blurb: 'Tables, a reading corner, a letter box with two collection times, and the pegboard: a peg for each fosterling with a card saying where home is and how long till they go.',
  },
  'ochre-limeroom': {
    name: 'a lime room', sign: 'LIME ROOM', area: 'city', kind: 'room', sub: 'Ochre · the Limewash · putty kept for years',
    blurb: 'Three lidded pits in the floor, each dated, a rack of wide brushes, buckets for the first Tuesday, and a sign-up slate. Older putty spreads better.',
  },
  'ochre-satchelroom': {
    name: 'a satchel room', sign: 'SATCHEL ROOM', area: 'city', kind: 'room', sub: 'Ochre · the Undercoat · the glide board',
    blurb: 'Satchel lockers along both walls, a bench, the glide board to Madder, a swap board for Hollow turns, a shelf of things left on glides, and a tea urn lit at 05:40 with a plate on it about lids.',
  },
  'ochre-matcher': {
    name: 'a matcher\'s', sign: 'MATCHER', area: 'city', kind: 'shop', sub: 'Ochre · ten minutes · 0.52',
    blurb: 'A counter under a diffuser lit to a standard white, a glass slab and muller, jars of the twelve chart pigments with white and black, a chip book, a certificate, and the customer\'s chair, which faces away. Describe it. Do not point.',
  },
  'ochre-jars': {
    name: 'a jars shop', sign: 'JARS', area: 'city', kind: 'shop', sub: 'Ochre · pigment by the jar',
    blurb: 'Shelves of jars in chart order round three walls, deep at the foot and pale at the top, as on the wall; a scale; the deposit slate. Jar back, deposit back. Jar back with colour in it: thank you.',
  },
  'ochre-cutter': {
    name: 'a cutter\'s', sign: 'CUTTER', area: 'city', kind: 'shop', sub: 'Ochre · door plates in slate',
    blurb: 'A bench by the window to the street, slates on edge, chisels in a rack, a ladder for lintels, and a tray of offcuts for children. Everybody\'s first R is wrong.',
  },

  // ---- court middles (§5)
  'ochre-settlingpan': {
    name: 'the settling pan', sign: '', area: 'city', kind: 'atrium', sub: 'Ochre · clear at the time on the clock',
    blurb: 'A round pan six metres across and thirty centimetres deep under a glass lid, with this week\'s colour settling in it and a clock on a post. Children watch the colour sink.',
  },
  'ochre-leavingboard': {
    name: 'the leaving board', sign: '', area: 'city', kind: 'atrium', sub: 'Ochre · the Fosterage',
    blurb: 'A long board on a stand under its own lamp, covered in painted chips, one for every fosterling who went home from the block in the last ten years, each with a name, a year and the colour\'s name in the child\'s hand.',
  },
  'ochre-namestones': {
    name: 'the namestones', sign: '', area: 'city', kind: 'atrium', sub: 'Ochre · the Limewash · no paint',
    blurb: 'A low garden of white stone blocks, each cut with the names of every child born in the block that year, about twenty-four a stone, and a bench. A new stone goes in on the first Tuesday after Booking Day.',
  },

  // ---- the station (§8)
  'station': {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'station', sub: 'Ochre · decks 1 to 4 · 1.00 g',
    blurb: 'The glide platform: berths behind glass, three galleries of cab doors, and down the middle of the platform the Back, which shows the drum\'s heat going out and the crews who send it.',
  },
  'station-lobby': {
    name: 'the cab lobby', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'Station Ring Two · cabs to every block',
    blurb: 'Behind the back wall, the cab doors to every block of Ochre by its decks and its Ring.',
  },
  'ochre-guestdesk': {
    name: 'the guest desk', sign: 'GUEST DESK', area: 'station', kind: 'shop', sub: 'Station Ring Two · three nights, signed for',
    blurb: 'A long umber counter, two clerks and a signing book the size of a tray. Your host has signed for you here; you are handed a pencil on a string and told to keep it.',
  },
  'ochre-ringcounter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'shop', sub: 'Station Ring Two · broth, a rice ball, the chip of the day',
    blurb: 'A free cup of Mill broth, earthy, with toasted barley that is really starch, a sticky rice ball, and a card with one painted chip and its name.',
  },
  'ochre-back': {
    name: 'the Back', sign: 'OCHRE · THE BACK', area: 'station', kind: 'station', sub: 'Station Ring Two · the platform',
    blurb: 'The drum\'s board: heat going out, panels in service, sleds out, hands on shift, the board dose of the last shift and the guest seats tonight. Beside it the Book, slate and chalk.',
  },

  // ---- landmarks (§6): each builder may add records with the same prefix
  'ochre-wetfloors': {
    name: 'the Wet Floors', sign: 'THE WET FLOORS', area: 'city', kind: 'room', sub: 'the Keel · Ring Five · decks 5 to 9',
    blurb: 'Where Ochre makes its colour by the tonne: ninety-six edge-runners in four ranks, wash channels of every colour climbing away round the drum, the Levels, Roasting Row, and a guest bench where you wash your own.',
  },
  'ochre-pans': {
    name: 'the Pans at Settle Water', sign: 'THE PANS', area: 'hollow', kind: 'lawn', sub: 'the Hollow · Settle Water\'s front shore',
    blurb: 'The old works: 240 settling pans in twelve rows, drying floors of warm stone, four grinding pavilions under terracotta roofs, the pigment gardens, and the keepers\' hut with a clock for every pan in use.',
  },
  'ochre-chart': {
    name: 'the chart wall', sign: 'THE CHART WALL', area: 'hollow', kind: 'lawn', sub: 'the front end wall · thirty terraces',
    blurb: 'Every house on the thirty terraces of the front wall painted as one swatch of a twelve-hue chart, deep at the foot and pale at the axis, with the grinders\' yards along its foot and the Spindle lift up the vermilion spoke.',
  },
  'ochre-tenminutes': {
    name: 'Ten Minutes', sign: 'TEN MINUTES', area: 'hollow', kind: 'shop', sub: 'the chart wall · a grinders\' yard on the vermilion spoke',
    blurb: 'Anand Kovach\'s yard: slabs and mullers, a small edge-runner, cones of pure pigment on trays, the master chips, and a chair that faces the wrong way. Any colour you can describe.',
  },
  'ochre-derby': {
    name: 'the league hall', sign: 'PIGMENT ROW', area: 'city', kind: 'hall', sub: 'Brushfall · deck 236 · 0.69 g',
    blurb: 'Pigment Row\'s spinball hall, with stands for ten thousand named Grindstone and Panel Yard, hoops at the spinward and anti ends, and a ball that carries a lamp so the whole hall can watch it break.',
  },
  'ochre-signing': {
    name: 'the Signing Room', sign: 'THE SIGNING ROOM', area: 'hollow', kind: 'room', sub: 'the foot of the back wall · 0.5 g',
    blurb: 'The dose clinic at the foot of the white wall: felt-hung, a counter, the dose cards and the badges. Sign twice for about a tenth of a millisievert and ride a shift behind the radiators.',
  },
  'ochre-backcrew': {
    name: 'behind the radiators', sign: 'THE DOCK', area: 'outside', kind: 'room', sub: 'the back axle · the dock · Sled 31',
    blurb: 'The dock at the back axle, twelve berths for closed sleds, the Windows in a red-lit ring round it, and out on the panel rows the lamps of the sleds crawling along their tracks under the River.',
  },
  'ochre-baths': {
    name: 'the crews\' baths', sign: 'THE BATHS', area: 'city', kind: 'room', sub: 'Crew Street · deck 366 · 0.51 g',
    blurb: 'The retired crews\' pool under a barrel vault tiled with the River from memory, a tile for every shift worked by Crew Street\'s retired hands: 831,660 set, 57,615 to go. The far end is still bare, with the drawing pinned up and a scaffold under it.',
  },
  'hollow': {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'lawn', sub: 'Ochre · the works, the pigment gardens and Settle Water',
    blurb: 'Lawns with the grinders\' works scattered over them, rinse channels running each works\' colour to the lakes, pigment gardens in bands, the Umber Wood under the chart wall and the Pale Wood under the white one.',
  },

  'ochre-drab': {
    name: 'the Drab', sign: 'THE DRAB', area: 'city', kind: 'room', sub: 'Undertone · deck 44 · 0.94 g',
    blurb: 'A billiard hall under old sodium lamps, where every colour is a shade of the same drab. One minute of white to learn twelve balls by, and then they are potted round the colour wheel from memory, each called aloud.',
  },

  // ---- the home block and the story's rooms (§8, §9)
  'ochre-settleford': {
    name: 'Settleford Mill Room', sign: 'MILL ROOM', area: 'city', kind: 'hall', sub: 'Settleford · Second Kitchen · decks 16 to 21',
    blurb: 'Settleford\'s mill room in the foster form: low tables for the under-elevens, a peg for each fosterling, and "Not at the table" painted over the hatch. Hester is at the long table with too many children.',
  },
  'ochre-hesterroom': {
    name: 'Hester\'s back room', sign: '3-07', area: 'city', kind: 'flat', sub: 'Settleford · flat 3-07 · the third terrace',
    blurb: 'A fosterling\'s room between fosterlings: a narrow bed with a mended quilt, a pegboard with one empty peg, a jar shelf of eleven small jars each holding a thumb\'s smear of a colour, a herb pot, and a card on the pillow.',
  },
  'ochre-plumbsett': {
    name: 'Ilka Restrepo\'s', sign: '', area: 'city', kind: 'flat', sub: 'Plumbsett · Serif Row · the Limewash',
    blurb: 'A white door on a white street, and inside, a bedroom door that a girl going home may paint any colour she likes.',
  },
};

// The people of the three nights (§9). Looks are the design's. offstage until a story builder places them (home and work
// are null; `from` says where they live).
const C = (o) => Object.assign({ home: null, work: null, offstage: true }, o);
export const CAST = {
  hester: C({
    name: 'Hester Oyelaran', short: 'Hester', age: 68, role: 'foster aunt, Settleford 3-07',
    line: 'Eleven fosterlings in forty years. Signs for the guests as well, who are short fosterlings. "Not at the table." Goes to the derby for the pies.',
    look: { build: 'broad', height: 1.62, skin: '#6b4430', hair: '#c9c4bc', hairStyle: 'short', top: '#cdbfa0', lining: '#5f7a52', bottom: '#5f7a52', apron: '#d9d1bf', accent: 'spectacles' },
    voice: { pitch: 0.96, speed: 0.95, timbre: 'warm' }, from: 'Settleford 3-07, Second Kitchen',
  }),
  ama: C({
    name: 'Ama Restrepo', short: 'Ama', age: 13, role: 'fosterling, going home on Thursday',
    line: 'Seven years with Hester, home to Serif Row on Thursday. Has to grind her leaving jar and has not picked the colour. Everyone else\'s is the River.',
    look: { build: 'child', height: 1.58, skin: '#a0704e', hair: '#2a1e18', hairStyle: 'tied', top: '#e6d48a', lining: '#b8362c', bottom: '#5f7a52', accent: 'satchel' },
    voice: { pitch: 1.25, speed: 1.1, timbre: 'child' }, from: 'Settleford 3-07; home is Plumbsett, Serif Row',
  }),
  tilde: C({
    name: 'Tilde', short: 'Tilde', age: 54, role: 'back-crew hand, Sled 31, nights',
    line: 'Thirty-one years on the crews, 744 mSv on the board. Swears at pumps and sends them home with a note. Not allowed to bet on Old Orange. Knows the minute.',
    look: { build: 'medium', height: 1.71, skin: '#d9b49a', hair: '#8a6e5a', hairStyle: 'cropped', top: '#1c1d20', lining: '#6c4a6a', bottom: '#1c1d20', accent: 'kerchief' },
    voice: { pitch: 0.92, speed: 1.05, timbre: 'low' }, from: 'the Heat Yards; Sled 31 at night',
  }),
  anand: C({
    name: 'Anand Kovach', short: 'Anand', age: 66, role: 'matcher, Ten Minutes',
    line: 'Keeps the yard called Ten Minutes on the vermilion spoke. Has never once been wrong, which Madder says as a complaint. Matched a cook\'s bruise on her wander year once.',
    look: { build: 'slight', height: 1.74, skin: '#8c5a3c', hair: '#e8e4dc', hairStyle: 'short', top: '#3a78b0', lining: '#3a78b0', bottom: '#3a2b20', apron: '#3a2b20', accent: 'apron' },
    voice: { pitch: 1.0, speed: 0.9, timbre: 'warm' }, from: 'Ten Minutes, the grinders\' yards at the foot of the chart wall',
  }),
  wim: C({
    name: 'Wim Saarinen', short: 'Wim', age: 97, role: 'retired back-crew hand; the setter at the baths',
    line: 'Thirty-eight years on the crews, up at seventy-one. Sets the River in tile on the baths\' vault, a tile a shift. Says the Shelf is right. One vote on the tally is his.',
    look: { build: 'elder', height: 1.8, skin: '#f0d8c8', hair: '#f4f1ea', hairStyle: 'long', top: '#d9d1bf', lining: '#6c4a6a', bottom: '#d9d1bf', accent: 'cane' },
    voice: { pitch: 0.86, speed: 0.82, timbre: 'elder' }, from: 'Crew Street, deck 366',
  }),
  ilka: C({
    name: 'Ilka Restrepo', short: 'Ilka', age: 47, role: 'letter-cutter, Serif Row; Ama\'s mother',
    line: 'Cuts door plates and namestones on Serif Row. Signed the petition against the guest seats and would sign again. Her door is white. Inside is another matter.',
    look: { build: 'medium', height: 1.68, skin: '#8e5e40', hair: '#1e1a16', hairStyle: 'cropped', top: '#cdbfa0', lining: '#555a60', bottom: '#555a60', apron: '#eeebe2', accent: 'kerchief' },
    voice: { pitch: 1.02, speed: 0.95, timbre: 'bright' }, from: 'Plumbsett, Serif Row',
  }),
};

// The things found (§10). place is a place id; where is its name.
const D = (title, text, where, place, hint) => ({ title, text, where, place, hint });
export const DISCOVERIES = {
  'sign-for-the-dose': D('Sign for the dose', 'Ochre\'s motto. A guest may ride one shift behind the radiators if they sign twice for about a tenth of a millisievert; people say it of any choice made with open eyes.', 'the Signing Room', 'ochre-signing', 'The foot of the white wall.'),
  'four-hundred-gw': D('Four hundred gigawatts', 'Everything the drum\'s two hundred million people use, about 2 kW each, ends as heat that the back crews keep flowing out to the panels.', 'Station Ring Two', 'ochre-back', 'The Back, the second line.'),
  'eight-visits': D('Eight Window visits', 'A shift in a sled is about 0.1 mSv; an 80-minute Window visit is about 12 µSv. One shift is eight visits.', 'the Signing Room', 'ochre-signing', 'Read the dose card before you sign it.'),
  'forty-two-years': D('Forty-two years', 'At 24 mSv a year a hand reaches the career cap of 1 Sv in about forty-two years of shifts. Tilde has 744 mSv on the board.', 'a crew hall', 'ochre-crewhall', 'The Heat Yards.'),
  'up-at-seventy': D('Up at seventy', 'Crews go up to the High decks first, at about seventy; everybody else by age, at about a hundred. It fills about one flat in two thousand.', 'the crews\' baths', 'ochre-baths', 'Ask Wim how he came to live on Crew Street.'),
  'weight-grinds': D('Weight grinds', 'A 3 t runner presses 29.3 kN in the Keel and half that in the Hollow. Another 3 t to make up the difference would cost 75,000 kWh of new mass, so earth goes down to the runners.', 'the Wet Floors', 'ochre-wetfloors', 'Runner B-14\'s plate.'),
  'made-earth': D('Made earth', 'Ochre\'s yellows come from iron the recyclers take out of worn things, settled out as yellow, washed and ground. Roasted at about three hundred degrees, yellow turns red and never goes back.', 'the Wet Floors', 'ochre-wetfloors', 'Roasting Row runs at the night rate.'),
  'every-grain-falls': D('Every grain falls', 'A grain of earth four microns across settles 13.2 cm an hour at the rim and half that in the Hollow.', 'a wet shop', 'ochre-wetshop', 'The pour clock, in the Grounds.'),
  'twice-as-forgiving': D('Twice as forgiving', 'At half a g a pan clears in three hours, not one and a half, so a pour that must be on the minute in the Keel can be two minutes late at the Pans.', 'the Pans at Settle Water', 'ochre-pans', 'Ask a keeper.'),
  'true-colour': D('The true colour', 'Heliox has no haze, so a pan on the far bank three kilometres overhead shows its true colour.', 'the Pans at Settle Water', 'ochre-pans', 'Look up, at lamps-up.'),
  'thirty-terraces': D('Thirty terraces of chips', 'Every house on the front wall is one swatch of a twelve-hue chart, deep at the foot and pale at the axis. Each hue spans 785 m at the foot and 39 m at the top.', 'the chart wall', 'ochre-chart', 'Cobalt, terrace 11.'),
  'down-sideways': D('Down goes sideways', 'Climbing at 12 m/s, the Spindle lift\'s sideways push equals the spin\'s pull above the twenty-second terrace, so the cab leans.', 'the chart wall', 'ochre-chart', 'The lift station on the vermilion spoke.'),
  'back-to-the-counter': D('Back to the counter', 'A matcher\'s customer sits facing away, so they describe a colour and cannot point at it. A match costs 0.52, ten minutes of an hour.', 'a matcher\'s', 'ochre-matcher', 'Any matcher\'s chair; the Painted Courts have most.'),
  'anti-floats': D('Anti floats', 'The derby was won by a throw going 25 of its 27.5 m/s against the spin, so the ball weighed 0.62 of itself and flew about 120 m.', 'the league hall', 'ochre-derby', 'Wednesday, Brushfall.'),
  'thirteen-seconds': D('Thirteen seconds across', 'A ripple takes thirteen seconds to cross the crews\' pool at half a g; at the rim it would take 9.3.', 'the crews\' baths', 'ochre-baths', 'The board over the door, Crew Street.'),
  'tile-a-shift': D('A tile a shift', 'The baths\' vault has a tile for every shift the crews of Crew Street worked: 831,660 set, 57,615 to go, about ninety-three careers.', 'the crews\' baths', 'ochre-baths', 'Bring a shift book.'),
  'white-wall': D('The white wall', 'The back end wall was limewashed white by a drum vote of 61 to 39, 212 years ago, and stays white because it is washed every first Tuesday.', 'the Hollow', 'hollow', 'The Pale Wood, and the wall behind it.'),
  'two-thirds-light': D('Two-thirds the light', 'Limewash gives back about 0.80 of the light against 0.53 for plain plaster, so a Limewash street is as bright as any on two-thirds of the lamp power.', 'a lime room', 'ochre-limeroom', 'Serif Row.'),
  'short-fosterling': D('The short fosterling', 'Ochre has no Margin. A guest lodges with a household, mostly a foster one; the host signs for them and is paid 4 kWh a night.', 'the guest desk', 'ochre-guestdesk', 'Ask who signed for you.'),
  'seven-to-fourteen': D('Seven to fourteen', 'Two in five Ochre children are fostered from seven to fourteen, about 4.7 million, and go home on the Thursday before their birthday with a jar they ground themselves.', 'a leaving board', 'ochre-leavingboard', 'The Fosterage.'),
  'the-book': D('The Book', 'Ochre bets 0.1 kWh at a time on when a named star in the River will go behind a raft\'s edge. Crews may not bet on a star they will be watching.', 'a bet room', 'ochre-betroom', 'Old Orange, Thursday.'),
  'starch-barley': D('Starch barley', 'The counter\'s toasted barley broth is made with pearls of Mill starch: real barley is a ritual grain.', 'the ring counter', 'ochre-ringcounter', 'Ask the counter hand.'),
  'lids-at-the-glide': D('Lids at the glide', 'The glide falls free for 140 s, and unlidded tea leaves the cup as a ball.', 'a satchel room', 'ochre-satchelroom', 'The Undercoat.'),
  'inside-is-your-own': D('Inside is your own', 'In the Limewash the outside of every door is white and everybody\'s; the inside is painted by whoever sleeps behind it.', 'Serif Row', 'ochre-plumbsett', 'Plumbsett, Thursday evening.'),
};

// Short glossary entries: the design's twelve (§10), Ochre's way of saying the shared Guest-right and Lids, and the words a
// visitor needs on the first morning.
export const CUSTOMS = [
  { term: 'Guest-right', text: 'A compact among open drums, which most steady drums also keep: three nights and somewhere to sleep. Ochre has no Margin, so it lodges a guest the way it fosters a child: with a household, in a spare room, at its table. The host signs for you and is paid 4 kWh a night from the guest fund.' },
  { term: 'Lids', text: 'Everything under a lid, because heliox takes the heat out of a bowl four times as fast. Lids are lent at every hatch and counter and brought back. Madder takes them home in its pockets.' },
  { term: 'Sign for it', text: 'Ochre signs for things: a chair taken out, a ladder borrowed, a guest, a dose. The block\'s book hangs by the mill room door, and people say "sign for it" for any choice they mean.' },
  { term: 'The night seat', text: 'Every sled carries a guest seat on every shift. The night seat is nearly always free, and nobody in Ochre thinks less of a guest who leaves it empty.' },
  { term: 'No sky talk till the soup\'s done', text: 'In a crew hall nobody asks a hand about the shift until they have eaten. After the soup they will tell you more than you asked.' },
  { term: 'The leaving jar', text: 'A fosterling going home grinds a jar of colour from raw earth in a colour of their own choosing. The chip goes on the block\'s leaving board; the jar goes home.' },
  { term: 'Short fosterling', text: 'A guest is lodged and fed like a fosterling for as long as they stay, with a peg, a rota and a bedtime. They say it fondly, and they mean the bedtime.' },
  { term: 'Not at the table', text: 'In a foster house nobody talks about home at meals; letters, the foster room and the walk to school are for that. It keeps a table of children from different blocks a table.' },
  { term: 'Limewash day', text: 'On the first Tuesday of the month every Limewash street is washed white by its own people between six and noon. Anyone may help; nobody comes back clean.' },
  { term: 'Paint what you have seen', text: 'The Painted Courts\' rule for murals. There are no skies on any court wall except where a crew hand has painted one.' },
  { term: 'Back to the counter', text: 'You describe a colour to a matcher with your back to them. Showing is thought slightly rude, as if you did not trust your words.' },
  { term: 'Birthday lamps-up', text: 'On a child\'s birthday a grown-up takes them to the Hollow for the first hour of dawn, outside the turns.' },
  { term: 'A tile a shift', text: 'A retired hand takes their shift book to the baths, and a tile is set for each shift in it. Nobody checks the books.' },
  { term: 'Out of the book', text: 'Crews may not bet on a star they will be watching, and they tell you the minute anyway.' },
  { term: 'Colour is stock', text: 'The works\' old rule: colour belongs to the works, and nobody takes it home. The Grounds\' own walls are bare grey, and a child who paints a door is sent to say sorry. Chalk is not stock.' },
  { term: 'The Floor Club', text: 'For heat hands who have never been aft and say so. About 212,000 members. Out and back: 0.' },
  { term: 'Holdings', text: 'Ochre is a steady drum of holdings. A place passes whole to one heir, everyone is fitted at fourteen, and a household has two children by right and a third by leave. The rest of each block\'s room is drawn in the block on Booking Day.' },
  { term: 'The Back', text: 'Ochre\'s board at every station ring. It shows the drum\'s heat going out, about 400 GW, and the crews who send it: no Ledger and no Count.' },
  { term: 'The price of an hour', text: 'About 3.1 kWh. A matcher\'s ten minutes is 0.52. Back-crew hands are paid the same rate from the levy, and their years count toward the High decks instead.' },
];

// Things the player may carry (for the story's builders; KEYS.md says who gives each).
export const ITEMS = {
  'host-card': { name: 'Host card', desc: 'Guest of Hester Oyelaran · Settleford 3-07 · three nights · signed. In Ochre that last word matters.', icon: 'book' },
  'hollow-token': { name: 'Hollow token', desc: 'A brass token from the guest desk, good for an hour a day anywhere on the Hollow floor, the Pans\' guest pans included.', icon: 'ring' },
  'clinic-slip': { name: 'Clinic slip', desc: 'For the night seat. Sign at the Signing Room by half past eight. Nobody minds if you don\'t.', icon: 'quill' },
  'ochre-map': { name: 'Card map', desc: 'The decks above Station Ring Two on a card, with Settleford, the Wet Floors, Brushfall and Crew Street marked by a clerk in pencil.', icon: 'map' },
  'pencil': { name: 'A pencil on a string', desc: 'From the guest desk. "You\'ll sign for things here. Keep it."', icon: 'quill' },
  'chip-of-the-day': { name: 'Chip of the day', desc: 'Brown ochre, terrace 6. On the back: "Matched to: the lid of this counter\'s first urn, which is older than the counter."', icon: 'diamond' },
  'dose-card': { name: 'Dose card, signed twice', desc: 'I have been told what a dose is. This shift is about a tenth of a millisievert by the board. A Window visit is about an eighth of that. I am riding by choice. Signed. Witnessed.', icon: 'quill' },
  'guest-badge': { name: 'Guest badge', desc: 'GUEST · read it at the dock when you come back. Dose badges are not jewellery. Hand it back. You may keep the card.', icon: 'target' },
  'guest-can': { name: 'A lidded can of washed earth', desc: 'Guest · yellow, once washed · Tuesday. Take it to a Hollow pan. Half a g\'s slower. Slower\'s what you want.', icon: 'bowl' },
  'paste-tray': { name: 'A tray of paste', desc: 'Settled at the Pans, scraped onto a tray and set on the drying floor. Press a thumb on it. If it takes your print, it is not dry.', icon: 'diamond' },
  'leaving-jar': { name: 'Your jar', desc: 'A jar of colour washed, settled, dried and mulled from raw earth, with a label in your own hand, signed. "Lent earth" if you skipped a step.', icon: 'bowl' },
};

// Loading-screen lines: how to play, then the design's twelve (§10), then the whole drum.
export const TIPS = [
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'Space to jump. In the Hollow, at half a g, you will jump higher than you meant to.',
  'E to use things and talk to people. In Ochre they will ask who signed for you.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'P takes a photo. The best card home has a picture on the front.',
  'Esc opens the menu.',
  'Sign for the dose. People here say it about everything.',
  'The back crews keep 400 GW of heat flowing out to the panels. All you will see of them out there is their lamps.',
  'Colour is stock. Nothing leaves in a pocket.',
  'Every grain falls. The small ones take their time.',
  'At half a g a pour is twice as forgiving.',
  'A guest is a short fosterling. Be in by ten.',
  'Sit with your back to the matcher. Describe it. Do not point.',
  'A shift behind the radiators is about eight Window visits.',
  'Lids on cups. Tea climbs at half a g.',
  'The outside of a Limewash door is everybody\'s. The inside is yours.',
  'Madder says Ochre has never once been wrong. Madder means it as a complaint.',
  'Lamps up at half five. Breakfast is at half five because it is Ochre.',
  'Ochre has six kinds of quarter, from the grey Grounds over the Keel\'s works to the white Limewash on the High decks. The cab list offers a block of each.',
  'Nine people in ten in Ochre have never met a back-crew hand.',
  'The Mill table in every mill room is free, guests included. The block\'s book hangs by the door.',
  'A cab will take you to any block in Ochre by its address: its decks and its Ring. Ask at any lift core.',
  'An hour here costs about 3.1 kays. A match costs 0.52. A jar of pigment 0.30, and 0.10 on the jar.',
  'In the Fosterage, do not talk about home at the table. Talk about everything else.',
  'In the Heat Yards, somebody is always asleep. Drop your spanner along the axis.',
  'Throw along the street. Across it, the ball sinks spinward and floats anti.',
];

export const WORLD = { PLACES, CAST, DISCOVERIES, CUSTOMS, ITEMS, TIPS };
