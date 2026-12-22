// Kittiwake's places, finds, customs, things and loading-screen lines (shapes as in src/content/places.js,
// discoveries.js, customs.js, items.js, tips.js). From content/drums/kittiwake.md, sections 1 to 10.
// Place ids of Kittiwake's own lots, centres and landmarks are prefixed 'kittiwake-' (see KEYS.md beside this file).

// area: chatter heard in a place includes lines tagged with its area. Landmarks take the area of the region they stand in,
// so the Long Shed hears the shed quarters' talk and the League Hall the league quarters'.
export const PLACES = {
  // ---- the kinds of place every generated block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue',
    sub: 'Kittiwake · runs spinward',
    blurb: 'A block\'s avenue, named for something on the cords. Every one runs spinward and curves up ahead of you, and a ball thrown down it dives.',
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street',
    sub: 'Kittiwake · runs along the axis',
    blurb: 'A block\'s street, along the axis, where the floor stays level and a throw flies true. Kittiwake lays its looms and its pitches the same way.',
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium',
    sub: 'Kittiwake',
    blurb: 'The atrium where a block\'s avenue and street cross, lit like an overcast day from seven to seven, with washing or a net or a chalk ring somewhere in it.',
  },
  'city-hall': {
    name: 'a bench', sign: '', area: 'city', kind: 'hall',
    sub: 'Kittiwake · the block\'s bench',
    blurb: 'A maker drum keeps a workroom at a block\'s heart: a soup counter at the court end, workbenches, a lathe, a small fabricator and the allowance slate. Guests eat free.',
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop',
    sub: 'Kittiwake',
    blurb: 'One of a block\'s shops, cheap, because a maker drum spends its choices on benches and allowances rather than on each other\'s time.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room',
    sub: 'Kittiwake',
    blurb: 'One of the rooms a block keeps: a clinic, a laundry, a turn desk with both columns open, a shoe library.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby',
    sub: 'Kittiwake · cabs and stairs',
    blurb: 'A lift core\'s lobby, with a pram berth, a shift board, a league table chalked by somebody and a cab to anywhere in the drum.',
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room',
    sub: 'Kittiwake',
    blurb: 'The large room a block is known for: a cord hall, a spinball hall, a net loft, a school, the baths.',
  },

  // ---- arriving
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'platform',
    sub: 'Kittiwake · the Keel · deck 1',
    blurb: 'The rim deck at a full g, where glide cars come in from along Gull Row. The quay lights are cold white with every tenth lamp red.',
  },
  'kittiwake-ledger': {
    name: 'the Ledger and the Turn Board', sign: 'THE LEDGER', area: 'station', kind: 'hall',
    sub: 'Station Ring Two',
    blurb: 'Kittiwake posts its numbers as open drums do, and under them the Turn Board: turns hired since Booking Day, who is in the halls now, and both counts of Class Nights.',
  },
  'kittiwake-counter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'counter',
    sub: 'Station Ring Two',
    blurb: 'A hatch with a free bulb of broth and a sticky rice ball, and round the bulb\'s neck a strip of whatever lining the Long Shed cut today.',
  },
  'kittiwake-guestdesk': {
    name: 'the guest desk', sign: 'GUEST-RIGHT · THREE NIGHTS · ASK', area: 'station', kind: 'desk',
    sub: 'Station Ring Two',
    blurb: 'Where guest-right is signed: three nights in a Margin flat, the Mill table, your block\'s bench and the halls by booking. Beside it, the carry board.',
  },
  hollow: {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'park',
    sub: 'Kittiwake · half a g',
    blurb: 'Falling lawns marked with white, training lawns of hoops, thirty drying greens striped with cloth at noon, nine sleeve-makers\' yards and a long lake down the middle.',
  },

  // ---- the centres (section 5): the bench in five regions, the loft in the sixth
  'kittiwake-bench': {
    name: 'the bench', sign: 'BENCH', area: 'city', kind: 'hall',
    sub: 'Kittiwake · soup counter and workroom',
    blurb: 'A soup counter, tables open to the court, then workbenches, a lathe, a fabricator in a glass case, a sewing table and the allowance slate, floor to ceiling.',
  },
  'kittiwake-bench-shed': {
    name: 'the bench', sign: 'BENCH', area: 'city', kind: 'hall',
    sub: 'Kittiwake · the shed quarters',
    blurb: 'A Shed quarters bench, its counter open at the changes, 04:00 and 22:00, and a shelf of labelled supper tins by the pass.',
  },
  'kittiwake-bench-league': {
    name: 'the bench', sign: 'BENCH', area: 'city', kind: 'hall',
    sub: 'Kittiwake · the league quarters',
    blurb: 'A League quarters bench, whose back end is a kit room: balls in string nets and a stitching bench for Tuesdays.',
  },
  'kittiwake-bench-night': {
    name: 'the bench', sign: 'BENCH', area: 'city', kind: 'hall',
    sub: 'Kittiwake · the day-sleeper quarters',
    blurb: 'A Day-sleeper bench: breakfast from 16:00 to 18:00, supper from 06:00 to 08:00, and by day only the counter end lit.',
  },
  'kittiwake-bench-terrace': {
    name: 'the tea bench', sign: 'TEA BENCH', area: 'city', kind: 'hall',
    sub: 'Kittiwake · the terrace quarters',
    blurb: 'A Terrace quarters bench: remaking benches down one side under magnifier lamps, and at the end a tea counter with an urn a hundred and twelve years old.',
  },
  'kittiwake-loft': {
    name: 'the loft', sign: 'LOFT', area: 'city', kind: 'hall',
    sub: 'Kittiwake · the loft quarters',
    blurb: 'Where sleeves are cut, fitted and remade: a broth counter, three cutting tables under strip lamps, a padded fitting frame, and a rail of hire sleeves hung by the wrists, grey side out.',
  },

  // ---- Kittiwake's own lots (section 5)
  'kittiwake-cordhall': {
    name: 'a cord hall', sign: 'CORD HALL', area: 'city', kind: 'room',
    sub: 'Kittiwake · the block\'s swing room',
    blurb: 'Two lanes of harnesses on short cords over a net, and one lane crosswise, where children of six to twelve learn the stroke. The teacher is often eleven.',
  },
  'kittiwake-spinhall': {
    name: 'a spinball hall', sign: 'SPINBALL', area: 'city', kind: 'room',
    sub: 'Kittiwake · the block\'s spinball hall',
    blurb: 'A pitch laid along the axis with a hoop at each end and low stands down both sides: the heavy stand spinward for the home side, the anti stand for visitors.',
  },
  'kittiwake-netloft': {
    name: 'a net loft', sign: 'NET LOFT', area: 'city', kind: 'room',
    sub: 'Kittiwake · where the night net is mended',
    blurb: 'Long tables with a panel of the Spindle\'s night net laid across them in folds, a drop frame with a bag on a hoist, and day beds behind a curtain.',
  },
  'kittiwake-patternroom': {
    name: 'a pattern room', sign: 'THE PATTERN BOOK', area: 'city', kind: 'room',
    sub: 'Kittiwake · a copy of the founders\' book',
    blurb: 'A copy of the founders\' book of birds on a slope, plates framed along the walls with the cloth that matches each, and a dyer\'s lit matching box.',
  },
  'kittiwake-floorroom': {
    name: 'a Floor Room', sign: 'WALKING CLUB', area: 'city', kind: 'room',
    sub: 'Kittiwake · we walk, on the floor',
    blurb: 'A Walking Club\'s room: the deck right round on one wall in coloured tape, a tally of kilometres, a shoe bench, tea, and one tub of beans under the only bright lamp.',
  },
  'kittiwake-turndesk': {
    name: 'a turn desk', sign: 'TURN DESK', area: 'city', kind: 'room',
    sub: 'Kittiwake · turns, swaps, both columns',
    blurb: 'Where a block keeps its turns: its Hollow turn, its Spindle evenings, the swap board, and the petition book with for and against on facing pages.',
  },
  'kittiwake-shoes': {
    name: 'a shoe library', sign: 'SHOE LIBRARY', area: 'city', kind: 'room',
    sub: 'Kittiwake · children\'s shoes lent by size',
    blurb: 'Pegs of children\'s shoes by size, each pair tied by its laces. Shoes are the deposit for anything hired, so children lose them two ways at once.',
  },
  'kittiwake-bulbs': {
    name: 'a bulb shop', sign: 'BROTH IN BULBS', area: 'city', kind: 'shop',
    sub: 'Kittiwake · lids on',
    blurb: 'Broth, light and salty, in lidded bulbs on the warm rack: drunk on stairs, in cabs and at looms, and at the flying-hall gate.',
  },
  'kittiwake-cobbler': {
    name: 'a cobbler', sign: 'COBBLER', area: 'city', kind: 'shop',
    sub: 'Kittiwake · resoling, tags',
    blurb: 'Resoling, heels and laces, and the hire tags that tie to a left shoe. Every shoe in Kittiwake has been left on a shelf somewhere.',
  },
  'kittiwake-seconds': {
    name: 'a seconds shop', sign: 'LONG SHED SECONDS', area: 'city', kind: 'shop',
    sub: 'Kittiwake · cloth with a fault',
    blurb: 'Bolts with a broken pick or a shade off, which a loft will not cut, sold by the metre for linings, cuffs and patches.',
  },
  // ---- court middles
  'kittiwake-hoops': { name: 'the hoops', sign: '', area: 'city', kind: 'atrium', sub: 'Kittiwake · a block court', blurb: 'Three hoops on posts from a chalk mark: one spinward, one anti, one along the axis. In, under, over.' },
  'kittiwake-drop': { name: 'the drop', sign: '', area: 'city', kind: 'atrium', sub: 'Kittiwake · a block court', blurb: 'A plumb line from the top terrace rail to a brass stud, and a chalk ring anti of it where a dropped bag lands.' },
  'kittiwake-lines': { name: 'the drying lines', sign: '', area: 'city', kind: 'atrium', sub: 'Kittiwake · a block court', blurb: 'Lines strung across the court from terrace to terrace, hung with lining cloth from the dyers, the drip trays set off centre, anti.' },

  // ---- landmarks (section 6)
  'kittiwake-looms': {
    name: 'the Long Shed', sign: 'THE LONG SHED', area: 'shed', kind: 'works',
    sub: 'Low decks · deck 27 · Ring Two',
    blurb: 'A thousand and fourteen shuttle looms in sixty-four ranks, every one throwing along the axis under its own strip lamp, the aisles left in blue night lamps.',
  },
  'kittiwake-draught': {
    name: 'the Draught', sign: 'THE DRAUGHT', area: 'lines', kind: 'works',
    sub: 'line deck 38 · Ring Two',
    blurb: 'A closed loop of tunnel where every bolt of sleeve cloth is sampled and blown before a loft will cut it. The Draught has never flown anybody.',
  },
  'kittiwake-league': {
    name: 'the League Hall', sign: 'THE LEAGUE HALL', area: 'league', kind: 'hall',
    sub: 'Low decks · deck 58 · Ring Six',
    blurb: 'The Low Decks League\'s hall: a pitch along the axis, the heavy stand spinward for 1,400 and the anti stand for 1,000, and the Shield in its case.',
  },
  'kittiwake-fin-yard': {
    name: 'Fin Yard', sign: 'FIN YARD', area: 'loft', kind: 'yard',
    sub: 'Middle and High · deck 300 · Ring Four',
    blurb: 'The swing school, seven decks tall, lined with lofts, classes swinging slowly on twenty-metre cords over Sleeve Street and its net.',
  },
  'kittiwake-crosswise': {
    name: 'the front flying hall', sign: 'THE FRONT HALL', area: 'spindle', kind: 'hall',
    sub: 'the Spindle · front wall',
    blurb: 'The Spindle\'s quiet end, netted off: lengthwise laps at seven for the over-nineties, crosswise lessons by the booked hour after nine, and the hoops across the hall.',
  },
  'kittiwake-lawns': {
    name: 'the falling lawns', sign: '', area: 'hollow', kind: 'park',
    sub: 'the Hollow · Ring Three',
    blurb: 'Falling frames and white rings where children practise falling slowly, the Third Yard\'s awnings and Green 3 striped with cloth at full sun.',
  },
};

// What a player can find (game.journal.find). The design's twenty-four (section 10); eight are about flying.
export const DISCOVERIES = {
  'shuttle-axis': {
    title: 'The shuttle and the axis',
    text: 'Every loom in the Long Shed throws along the axis. Thrown round the drum at 12 m/s a shuttle would weigh 1.15 of itself one way and 0.86 the other, and miss its box by about 2 cm.',
    where: 'the Long Shed', place: 'kittiwake-looms', hint: 'The cloth is laid out like a street.',
  },
  'two-hundred-twelve': {
    title: 'Two hundred and twelve',
    text: 'Of the Long Shed\'s 2,160 weavers, 212 have ever been up, 1,946 are not bothered and 2 will not say. Nine went up once and came straight back down.',
    where: 'the Long Shed', place: 'kittiwake-looms', hint: 'The shed counts everything.',
  },
  'five-in-six': {
    title: 'Five metres in six',
    text: 'Most of what the Long Shed weaves goes into coat linings, not sleeves. A drum of 195 million wears out more coats than wings.',
    where: 'the Long Shed', place: 'kittiwake-looms', hint: 'Read the week, not the tally.',
  },
  'bench-allowance': {
    title: 'The bench allowance',
    text: 'A block here spends its fabrication allowance by vote: about 600 kg of new mass a year, 15,000 kWh. A 0.6 kg stair-rail bracket costs 15.',
    where: 'a bench', place: 'kittiwake-bench', hint: 'Look where the lathe is.',
  },
  'colour-weighs-nothing': {
    title: 'Colour weighs nothing',
    text: 'Re-dyeing a coat costs about a tenth of a kWh; a new shirt costs five. So Kittiwake keeps its colour inside, in linings, and its outside grey.',
    where: 'a pattern room', place: 'kittiwake-patternroom', hint: 'Ask a dyer.',
  },
  'pattern-book': {
    title: 'The Pattern Book',
    text: 'The founders brought a book of 412 plates of birds, and the drum\'s colours are named from it. Nobody here has seen a bird; the kittiwake is the plainest page.',
    where: 'a pattern room', place: 'kittiwake-patternroom', hint: 'Find the plate the drum is named for.',
  },
  'home-lighter': {
    title: 'Home lighter',
    text: 'Walking spinward at 1.35 m/s on deck 20 you weigh 1.6% more; walking home anti, 1.6% less.',
    where: 'a Floor Room', place: 'kittiwake-floorroom', hint: 'We walk. On the floor.',
  },
  'drop-ring': {
    title: 'The drop ring',
    text: 'A bag dropped 24 m on deck 50 lands 2.1 m anti of plumb. Every court\'s ring is drawn for its own height and deck.',
    where: 'a court with a drop', place: 'kittiwake-drop', hint: 'Plumb is a line.',
  },
  'hoops-every-deck': {
    title: 'The same on every deck',
    text: 'A ball thrown 12 m at 10 m/s spinward comes in 0.82 m low, and anti 0.82 m high, at the Keel or at deck 340 alike.',
    where: 'a court with hoops', place: 'kittiwake-hoops', hint: 'Throw three.',
  },
  'heavy-side': {
    title: 'Heavy side',
    text: 'A spinball thrown spinward at 13 m/s weighs a sixth more and sinks. The home stand is the spinward one, where the ball falls.',
    where: 'a spinball hall', place: 'kittiwake-spinhall', hint: 'Ask why it is called heavy.',
  },
  'drips-anti': {
    title: 'Drips land anti',
    text: 'A drip from a line 6 m up lands 26 cm anti, so the trays under Kittiwake\'s drying lines are set off centre.',
    where: 'a court with drying lines', place: 'kittiwake-lines', hint: 'Do not move the trays.',
  },
  'four-times-fast': {
    title: 'Four times as fast',
    text: 'Food cools about four times faster in heliox, so Kittiwake drinks its broth from lidded bulbs, on stairs and in cabs as well as at the hall gate.',
    where: 'a bulb shop', place: 'kittiwake-bulbs', hint: 'Lid on.',
  },
  'shoes-deposit': {
    title: 'Shoes as the deposit',
    text: 'Everything hired in Kittiwake is hired against your shoes, so children\'s shoes are lent from libraries: about eleven pairs between three and fourteen.',
    where: 'a shoe library', place: 'kittiwake-shoes', hint: 'Count the pegs.',
  },
  'net-weight': {
    title: 'The net\'s weight',
    text: 'The night net is 3.9 square kilometres and 120 to 190 tonnes: 31 to 49 g a square metre, about 3,900 panels of 1,000 square metres.',
    where: 'a net loft', place: 'kittiwake-netloft', hint: 'Read a panel\'s tag.',
  },
  'class-nights': {
    title: 'Class Nights',
    text: 'A petition to give the Spindle\'s core to children\'s classes two evenings a week. At ten million names it goes on the Booking Day card, and both counts are kept on facing pages.',
    where: 'a turn desk', place: 'kittiwake-turndesk', hint: 'Read both columns.',
  },
  'wanderers-home': {
    title: 'Wanderers home',
    text: 'Of the 41 wanderers one block has sent out in a lifetime, 40 came back.',
    where: 'a lobby board', place: 'city-lobby', hint: 'Ask the bench.',
  },
  'an-eighth': {
    title: 'An eighth',
    text: 'At Fin Yard, swinging crosswise on a 20 m cord, you weigh an eighth more going spinward and an eighth less coming back.',
    where: 'Fin Yard', place: 'kittiwake-fin-yard', hint: 'Take a turn of the yard.',
  },
  'black-cross': {
    title: 'The black cross',
    text: 'A teacher letting go 8 m up in Fin Yard falls for 1.65 s and lands half a metre anti of plumb, on the black cross.',
    where: 'Fin Yard', place: 'kittiwake-fin-yard', hint: 'Watch a teacher let go.',
  },
  'seventy-wide': {
    title: 'Seventy wide',
    text: 'From the rail 68 m out you already move 3.9 m/s with the hall, and the hall turns 82 degrees while you cross. So you aim about seventy degrees wide of the hoop.',
    where: 'the front flying hall', place: 'kittiwake-crosswise', hint: 'Aim wide.',
  },
  'thirty-sixth': {
    title: 'A thirty-sixth',
    text: 'In the Draught at 8 m/s a pair of sleeves lifts 18 N: a thirty-sixth of you on line deck 38, and all of you at the Spindle\'s edge.',
    where: 'the Draught', place: 'kittiwake-draught', hint: 'Hang in the throat.',
  },
  eighteen: {
    title: 'Eighteen',
    text: 'Remade sleeves cost 18 kWh: 0.3 kg of new cloth at 25 a kilo, and three and a half hours of a cutter at about 3.',
    where: 'a loft', place: 'kittiwake-loft', hint: 'Ask the cutter.',
  },
  'one-in-three': {
    title: 'One in three',
    text: 'About 37% of Kittiwake has been up this year and 61% has not. The drum is famous for something most of it did not do this year.',
    where: 'the Ledger, and any turn desk', place: 'kittiwake-ledger', hint: 'Ask the clerk for last year\'s.',
  },
  'half-g-fall': {
    title: 'Two metres at half a g',
    text: 'On the falling lawns a 2 m fall lands like 1 m on the decks, after 0.9 s, and 7 cm anti.',
    where: 'the falling lawns', place: 'kittiwake-lawns', hint: 'Jump from the middle platform.',
  },
  'short-cords': {
    title: 'Short cords',
    text: 'On a 4.5 m cord crosswise you weigh only 4 in 100 more going spinward, too little to feel. That is why Fin Yard\'s cords are twenty metres.',
    where: 'a cord hall', place: 'kittiwake-cordhall', hint: 'Read the crosswise lane.',
  },
};

// The journal's terms (game.journal.custom). The design's twelve (section 10), then the drum's own wording of the shared
// ones and the words a guest meets first.
export const CUSTOMS = [
  { term: 'Big aunt', text: 'Any grown-up who cannot fly yet, of any sex, as child teachers call them. It is affectionate, and it lasts until the hoop.' },
  { term: 'Shoes as the deposit', text: 'Anything hired in Kittiwake, sleeves, a cord, a court\'s ball, is hired against your left shoe and a torn tag. Lose your half of the tag and you go home in house shoes.' },
  { term: 'The clap at the hoop', text: 'The front hall claps every grown-up who comes out at the hoop on a crosswise lesson. It means nothing, and everybody remembers theirs.' },
  { term: 'Paid in turns', text: 'Child teachers are paid in hall turns, not kWh, and save them. Some save them for decades and spend them all at a hundred.' },
  { term: 'Aim wide', text: 'The drum\'s motto, said to mean "give room": to a neighbour in a quarrel, to a cab on a bend, to a child learning anything. Said on parting, too.' },
  { term: 'The carry board', text: 'Things that want carrying across the drum are pinned at station guest desks for a guest going that way. It is how guests meet people, and residents know it.' },
  { term: 'A strip at a naming', text: 'A newborn\'s family ties a strip of lining from the Long Shed\'s cut that day to the cot, and the strip goes in the child\'s first coat.' },
  { term: 'The Walking Club', text: 'Clubs of people who prefer the floor, keeping kilometres on a tally. Nobody walks with a flyer in the clubroom and nobody minds.' },
  { term: 'Both counts posted', text: 'A petition here keeps its for and against on facing pages, and every board shows both. A count that shows only one side is taken down.' },
  { term: 'The heavy stand', text: 'At spinball the home side sits spinward, where the ball sinks, and visitors anti. Neutrals stand at the end and say nothing.' },
  { term: 'Rose ribbon', text: 'A bullfinch-rose ribbon on a door or a shoe means the wearer sleeps by day. You lower your voice on that stair and talk about the final tomorrow.' },
  { term: 'Pattern Book names', text: 'Colours are called after plates in the founders\' book: kingfisher, jay, goldfinch, robin. Children choose their first lining colour from it and are held to the choice for a year.' },
  { term: 'Guest-right', text: 'A compact among open drums: a traveller is given three nights in a Margin flat. In Kittiwake that is the Mill table, the soup counter of your block\'s bench, and the flying halls by booking like anyone.' },
  { term: 'The bench', text: 'A maker drum\'s block keeps a workroom at its heart, not a cooked hall: a soup counter, workbenches, a lathe and a small fabricator, and the block\'s fabrication allowance on a slate.' },
  { term: 'The Margin', text: 'The 2.4% of Kittiwake\'s shares kept unused on purpose, with the places that go with them held by the drum as guest flats, refuge and homes lent out. The High decks go by lottery from it.' },
  { term: 'The Turn Board', text: 'The board under the Ledger at every station ring that counts the drum\'s famous thing: turns hired since Booking Day, who is in the halls now, and the crosswise hours booked today.' },
  { term: 'Hollow turns', text: 'Kittiwake gives its Hollow by rotation: each block has a six-hour turn about every eight weeks, which is a resident\'s 45 minutes a week. The flying halls go to anyone, by booking.' },
  { term: 'The price of an hour', text: 'Kittiwake spends its choices on craft schools and fabrication allowances rather than on each other\'s time, so an hour costs about 3 kWh, half Chervil\'s price.' },
  { term: 'Crosswise and lengthwise', text: 'Lengthwise you fly along the axis and nothing pushes you. Crosswise the hall turns under you while you cross, so you aim wide of where you want to arrive.' },
  { term: 'Spinball', text: 'The school game built on the drum\'s turn: axis flies true, spin sinks, anti floats. In Kittiwake it is the other passion, and the Low Decks League is its pride.' },
  { term: 'Lids', text: 'Heliox pulls heat out of food about four times faster than air, so everything comes covered. Kittiwake drinks from lidded bulbs, and brings them back to the rack.' },
];

// What the player may be given or carry (game.inv.give). Ids for the builders of the three nights (see KEYS.md).
export const ITEMS = {
  'lidded-cup': {
    name: 'A lidded bulb', icon: 'cup',
    desc: 'A broth bulb with a click lid. Heliox pulls the heat out of a drink about four times faster than air, so the lid stays on. Back to any rack in the block.',
  },
  'kw-strip': {
    name: 'A strip of jay bar', icon: 'thread',
    desc: 'A strip of lining tied round the neck of the ring counter\'s free bulb, whatever the Long Shed cut today. People tie them on their bags.',
  },
  'kw-flat-card': {
    name: 'Flat card', icon: 'key',
    desc: 'A Margin flat\'s card: Grebesill, deck 18, the third terrace, flat 31. On the back, your guest tag number, 4,412, which the hire counters take in place of your shoes for the first turn.',
  },
  'kw-hour-slip': {
    name: 'A booked hour', icon: 'slip',
    desc: 'A slip from the guest desk: the front hall, Sunday at ten. Teacher: T. Kwarteng.',
  },
  'kw-map': {
    name: 'A map of Ring Two', icon: 'card',
    desc: 'A folded map of Ring Two\'s decks, with the lift cores marked and the benches circled in pencil.',
  },
  'kw-carry-note': {
    name: 'The carry note', icon: 'slip',
    desc: '"To a guest booked at the front hall on Sunday. I have a length of lining for my granddaughter\'s first sleeves. I am on nights at the Long Shed, rank 50, from ten. I will give you tea. B. Kwarteng."',
  },
  'kw-lining': {
    name: 'Two metres of kingfisher shot', icon: 'cloth',
    desc: 'A length of lining folded in paper, woven in a weaver\'s breaks for a month, with a card: "T. Kwarteng · wrist to hip 61 · first sleeves · her own."',
  },
  'kw-sleeves': {
    name: 'A child\'s sleeves', icon: 'sleeves',
    desc: 'A pair of first sleeves, grey outside and kingfisher inside, cut at Fin Yard and hemmed on the High decks. Held to a lamp, they are blue.',
  },
  'kw-hire-tag': {
    name: 'Half a hire tag', icon: 'token',
    desc: 'The left half of a torn hire tag. The other half is tied to your shoes on a shelf. Do not lose your half.',
  },
};

// Loading-screen lines: how to play, then the design's twelve (four about flying), then a few more.
export const TIPS = [
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'Space to jump. In the Hollow, at half a g, you will jump higher than you meant to.',
  'E to use things and talk to people. They will ask whether you have flown, and then about the laundry.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'P takes a photo. The best card home has a picture on the front.',
  'Esc opens the menu.',
  'Kittiwake weaves along the axis: a shuttle thrown round the drum would miss its box by two centimetres.',
  'Food cools four times faster in heliox. Keep the lid on your bulb.',
  'A dropped bag lands anti of plumb. How far depends on your deck and your height, and every court has drawn its ring.',
  'Everything hired here is hired against your shoes.',
  'Walk home anti and you arrive a little lighter.',
  'In spinball the axis flies true, spin sinks and anti floats.',
  'Rose ribbon on a door: somebody is asleep in there.',
  'Five metres of the Long Shed\'s cloth in six go into coats.',
  'In the front hall, aim about seventy degrees wide of the hoop. The hall turns while you cross.',
  'Most of Kittiwake did not go up this year. It is still the flying drum.',
  'Swinging crosswise at Fin Yard, you weigh an eighth more going spinward.',
  'If you stop flying, the net is 150 metres out. Everybody reaches it slowly.',
  'On guest-right your block\'s bench feeds you free. The soup is the green one.',
  'An hour of somebody\'s time costs about three kays in Kittiwake, half Chervil\'s price.',
  'Aim wide means give room. It is said to anyone setting out to do anything.',
];

