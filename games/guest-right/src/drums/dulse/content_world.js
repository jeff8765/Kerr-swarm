// Dulse's places, finds, customs, things, loading-screen lines and named people (shapes as in src/content/places.js,
// discoveries.js, customs.js, items.js, tips.js, cast.js). From content/drums/dulse.md, sections 1 to 10.
// Place ids of Dulse's own lots, centres and landmarks are prefixed 'dulse-' (see KEYS.md beside this file).

// area: chatter heard in a place includes lines tagged with its area. Landmarks take the area of the region they stand
// in, so Fold Court hears the window courts' talk and the Long Shelf the own-pot quarters'.
export const PLACES = {
  // ---- the kinds of place every generated block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue',
    sub: 'Dulse · runs spinward',
    blurb: 'A block\'s avenue, named for something off the shore or out of the kitchen. Every one runs spinward and curves up ahead of you, and the far end climbs.',
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street',
    sub: 'Dulse · runs along the axis',
    blurb: 'A block\'s street, along the axis, where the floor stays level as far as you can see. Dulse lays its long tables the same way, so nothing slides off.',
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium',
    sub: 'Dulse',
    blurb: 'The atrium where a block\'s avenue and street cross, lit like an overcast day from half past six. In the middle, as likely as not, a one-noodle stall, a row of drying pegs or three tanks of kelp.',
  },
  'city-hall': {
    name: 'a kettle hall', sign: '', area: 'city', kind: 'hall',
    sub: 'Dulse · the block\'s hall',
    blurb: 'A hall drum keeps a cooked hall to every block: a paid cook, volunteers, one long table, and a kettle wall of broth held at sixty all day for anyone with a cup. Guests eat free.',
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop',
    sub: 'Dulse',
    blurb: 'One of a block\'s shops, kept by somebody who lives within a hundred metres of it, with a crock of something on the counter under a lid.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room',
    sub: 'Dulse',
    blurb: 'One of the rooms a block keeps: a clinic, a laundry at the night price, a homework room with a tutor five evenings a week.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby',
    sub: 'Dulse · cabs and stairs',
    blurb: 'A lift core\'s lobby, with flour on the stair rail, a board of which kitchens are short tomorrow and a cab to anywhere in the drum, the wall lifts included.',
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room',
    sub: 'Dulse',
    blurb: 'The large room a block is known for: a strand hall, a lidworks, a Last-Drum kitchen, a tally room, the baths.',
  },

  // ---- arriving
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'platform',
    sub: 'Dulse · the Keel · deck 1',
    blurb: 'The rim deck at a full g, where glide cars come in along Kelp Row under broth-gold quay lights. A Ledger down the middle, a guest desk faced in apron blue, and a free cup of kelp broth with one noodle in it.',
  },
  'dulse-ringcounter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'counter',
    sub: 'Station Ring Two',
    blurb: 'A hatch in the platform wall: a free cup of deep kelp broth from the Stacks with one noodle coiled in it, from somebody\'s apprentice, and a sticky rice ball. Lid on; it is cold in four minutes in this air.',
  },
  'dulse-guestdesk': {
    name: 'the guest desk', sign: 'GUEST-RIGHT', area: 'station', kind: 'desk',
    sub: 'Station Ring Two',
    blurb: 'A long counter faced in apron blue under a broth-gold lamp. A blue key tag, a cook\'s card with nine boxes for stamps, a breakfast chit for the Third and a day ticket for the Hollow.',
  },
  'dulse-flat': {
    name: 'Guest flat 3-11', sign: '3-11', area: 'windows', kind: 'flat',
    sub: 'Slokehythe · the window wall, third gallery',
    blurb: 'A Margin flat four metres by seven: a bed with a mended quilt, a table at the window, two chairs, a kettle on the loop tap, a crock somebody left, and a curtain rolled up and tied with string. Nobody draws it.',
  },
  hollow: {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'lawn',
    sub: 'Dulse · half a g · by lottery',
    blurb: 'Lawns and the halls\' long picnic tables either side of a straight lake nearly wall to wall, herb beds under lamps at both walls, and above them the kitchen terraces hung with pale strands, longer on the lighter tiers. Open by lottery, a day for a household and four.',
  },

  // ---- the centres (section 5)
  'dulse-kettlehall': {
    name: 'a kettle hall', sign: 'KETTLE HALL', area: 'city', kind: 'hall',
    sub: 'Dulse · the block\'s hall',
    blurb: 'One table 0.9 m wide down the hall\'s length, four hundred seats, the pass in the middle with a broth-gold lamp, the lid wall at one end and the kettle wall at the other: six 200-litre kettles held at sixty on the loop, a tap on each, for anyone at any hour.',
  },
  'dulse-kettlehall-narrow': {
    name: 'a narrow kettle hall', sign: 'KETTLE HALL', area: 'windows', kind: 'hall',
    sub: 'a window court · one sitting',
    blurb: 'Fifty-six metres and one sitting at noon. At supper the hall is half empty because the court eats at its windows, and the kettle wall does most of the work.',
  },
  'dulse-kettlehall-early': {
    name: 'an early kettle hall', sign: 'KETTLE HALL', area: 'tanks', kind: 'hall',
    sub: 'a tank quarter · breakfast from half past three',
    blurb: 'The kitchen opens at half past three with jook and broth for the Keel\'s first crews and shuts at half past seven. Supper is at five.',
  },
  'dulse-kettlehall-manypots': {
    name: 'a many-pots hall', sign: 'KETTLE HALL', area: 'landings', kind: 'hall',
    sub: 'the Landings · bays of twenty',
    blurb: 'The long table split into bays of twenty, each bay\'s dish from a different drum, chalked at the bay\'s end: "Bay 4 · Squall · sea lettuce broth".',
  },
  'dulse-kettlehall-long': {
    name: 'a long hall', sign: 'KETTLE HALL', area: 'longtable', kind: 'hall',
    sub: 'a long-table quarter · three sittings',
    blurb: 'Eighty-four metres, three sittings, and a volunteers\' rota board: "Pass, Tuesday: Aunt Edda, Aunt Bertil, the new boy." The third sitting is the best. The cook sits with you.',
  },
  'dulse-pullroom': {
    name: 'a pullroom', sign: 'PULLROOM', area: 'wallside', kind: 'hall',
    sub: 'a wallside block · benches and a short table',
    blurb: 'A pullers\' block keeps a table of a hundred and twenty and gives the rest of its hall to practice: floured benches, a peg rail and a hanging bar at 3.2 m, a measuring strip painted up the wall in half metres.',
  },
  'dulse-potroom': {
    name: 'a pot room', sign: 'POT ROOM', area: 'ownpot', kind: 'shop',
    sub: 'an own-pot block · the pot library and the lid market',
    blurb: 'Blocks with no hall keep their centre for what households cooking for themselves need from each other: big pots lent by the tag, a lid market shelf warm on the loop, and a table of forty for anybody whose oven has broken.',
  },

  // ---- the new lots (section 5)
  'dulse-strandhall': {
    name: 'a strand hall', sign: 'STRAND HALL', area: 'wallside', kind: 'school',
    sub: 'a school for pulling · 7 m inside',
    blurb: 'Tall enough to hang a strand: a gantry of twenty hooks at 6.6 m over a wall marked every half metre, two rows of benches, a trough of flour to catch what falls, and the wall of old wrist straps, each with a name and years.',
  },
  'dulse-lidworks': {
    name: 'a lidworks', sign: 'LIDWORKS', area: 'tanks', kind: 'works',
    sub: 'bowls thrown, mended and matched',
    blurb: 'Six wheels under lamps, two electric kilns, a long mending bench and a wall of odd lids floor to ceiling. Most of the work is mending: a crack filled with a line of broth-gold glaze and sent back. Mend 0.1, new 8.75.',
  },
  'dulse-lastdrum': {
    name: 'a Last-Drum kitchen', sign: 'LAST-DRUM KITCHEN', area: 'landings', kind: 'kitchen',
    sub: 'nothing from Dulse but the cooks\' hours',
    blurb: 'Twelve cooking bays round three walls, each with a slate naming a drum, its row and the light delay home; a long table down the middle; a crock shelf, one crock a drum, under a card: "Take a spoon, leave a spoon."',
  },
  'dulse-tally': {
    name: 'a tally room', sign: 'TALLY ROOM', area: 'city', kind: 'room',
    sub: 'every game chalked · nobody rubs out',
    blurb: 'Twelve small tables, shelves of games, and slates floor to ceiling in columns by year. Couples, neighbours and old school friends keep tallies for decades. The oldest: "Her 211, Him 209."',
  },
  'dulse-dryroom': {
    name: 'a drying room', sign: 'DRYING ROOM', area: 'city', kind: 'room',
    sub: 'warm air from the loop',
    blurb: 'Rows of racks 2.4 m high, warm air in low on one wall and out high on the other, drip trays set a few centimetres anti of every rack. Hanks of spare noodles and sheets of kelp, tagged "back Friday".',
  },
  'dulse-homework': {
    name: 'a homework room', sign: 'HOMEWORK ROOM', area: 'city', kind: 'room',
    sub: 'tutors Monday to Thursday, five to seven',
    blurb: 'A window-court flat has no room for a child to spread out a book, so the block pools hours for a tutor five evenings a week: 0.4 a child. Grown-ups may stay if they are quiet. Most are not.',
  },
  'dulse-screen': {
    name: 'a screen room', sign: 'SCREEN ROOM', area: 'windows', kind: 'room',
    sub: 'a table out of sight, by the hour',
    blurb: 'In a court where nobody draws a curtain at supper, anyone who wants to eat out of sight takes a table here, behind a fold-navy screen. Proposals, quarrels, bad news, elbows out. Nobody asks why. 0.1 a sitting.',
  },
  'dulse-toast': {
    name: 'a toast counter', sign: 'TOAST', area: 'city', kind: 'shop',
    sub: 'no chairs, by rule',
    blurb: 'A counter at elbow height, a shelf round the walls, four toasters on a rail and lidded crocks of spreads. Open half past five to ten. Toast 0.1, with vat cheese 0.2. If you need to sit down, you need a hall.',
  },
  'dulse-kelpshop': {
    name: 'a kelp shop', sign: 'KELP', area: 'tanks', kind: 'shop',
    sub: 'kelp from the Keel\'s halls',
    blurb: 'Fronds laid on wet slate, dried sheets on pegs, hanks of kelp noodles (cut, not pulled), broth bricks, and a tank in the window with one frond growing in it. Please do not tap the glass, it does not hear you.',
  },
  // ---- the court middles
  'dulse-stall': {
    name: 'a one-noodle stall', sign: 'ONE NOODLE', area: 'city', kind: 'cart',
    sub: 'two kays · five to eight in the evening',
    blurb: 'A cart under a kelp-noodle-and-strand awning, a kettle on the loop, claret bowls and lids. The keeper pulls one strand a bowl, a bowl at a time. It is the only one-noodle bowl most of Dulse ever buys. Bowls back to the stall, please.',
  },
  'dulse-pegs': {
    name: 'the drying pegs', sign: '', area: 'wallside', kind: 'green',
    sub: 'hang what you pulled',
    blurb: 'Two rows of tall peg-ash posts in a gravel bed, cross-pegs at the top. Apprentices hang practice strands here in the evening; old pullers sit on the bench at the end and say what is wrong with them. If it falls, it was soup.',
  },
  'dulse-tanks': {
    name: 'the court tanks', sign: '', area: 'tanks', kind: 'green',
    sub: 'our water, our kelp',
    blurb: 'Three glass tanks four metres tall with kelp growing in them under lamps, green light on the court floor, a bench round each. The water changed every day for longer than most children here have been alive. Please do not climb the tanks.',
  },

  // ---- the landmarks (section 6); built by later builders, named here
  'dulse-noodle': {
    name: 'The Third, front wall', sign: 'BREAKFAST IS AT SIX.', area: 'wallside', kind: 'terrace',
    sub: 'tier 10 · 0.34 g',
    blurb: 'The front end wall\'s tenth tier, a terrace eighteen metres deep all the way round the wall. Pulling bays out over the rail, long breakfast tables, tall racks, kettles against the houses, and at the end of bay 9, alone, Abelone\'s counter with the pegs beside it.',
  },
  'dulse-kelp': {
    name: 'The Kelp Stacks', sign: 'THE KELP STACKS', area: 'tanks', kind: 'works',
    sub: 'the Keel · deck 8',
    blurb: 'A nave five decks tall and three hundred metres long between two ranks of forty glass tanks, kelp standing in them eighteen metres tall under lamps. The bins under the gantry are not crooked. The drum turns.',
  },
  'dulse-windows': {
    name: 'Fold Court', sign: 'FOLD COURT', area: 'windows', kind: 'atrium',
    sub: 'decks 90 to 95 · the window courts',
    blurb: 'The window court every other is measured against: sixty one-room flats in five rows of twelve, all lit at supper, nobody\'s curtain drawn. A found bed along the spin side, troughs on the anti rails, a stall, and a trombone six to seven.',
  },
  'dulse-shelf': {
    name: 'The Long Shelf', sign: 'THE LONG SHELF', area: 'ownpot', kind: 'library',
    sub: 'decks 199 to 201 · the pot library',
    blurb: 'A hall 160 m long shelved floor to ceiling with pots and steamers and stacked lids, by size, the naming pots at the top. The drum-wide pot library, kept by the own-pot quarters and lent to anybody. Bring a spoonful of what it made.',
  },
  'dulse-beds': {
    name: 'The Wall Beds', sign: '', area: 'hollow', kind: 'green',
    sub: 'the Hollow floor · the front wall\'s foot',
    blurb: 'Herb beds twelve metres deep round the foot of the front wall, under their own lamps from four in the morning: coriander, chives, spring onion, perilla, mint, and a long bed of ginger. Above them the wall rises straight up, every rail hung with pale strands.',
  },
};

// What the player can find, read or work out (section 10). Eight are about the famous thing.
export const DISCOVERIES = {
  'apron-found-where': {
    title: 'Found where',
    text: 'The Stacks\' apron room keeps a slate of every visitor\'s apron ever lost, with a column headed "Found where". One says: "Tier 10, bay 9. On a peg. Folded."',
    where: 'the Kelp Stacks', place: 'dulse-kelp', hint: 'Losing an apron costs twelve kays. Somebody writes down where they turn up.',
  },
  'first-game': {
    title: 'Her 1, Him 0',
    text: 'In a tally room, a slate with a game abandoned at "Her 1, Him 0", dated sixty-one years ago. Under it: "First game. He asked her after."',
    where: 'a tally room', place: 'dulse-tally', hint: 'Nobody rubs out. Look at the oldest column.',
  },
  'unclaimed-ring': {
    title: 'Eleven years',
    text: 'The found bed in Fold Court keeps a box of unclaimed things. At the bottom, a ring with a tag: "Eleven years. Still here if you want it."',
    where: 'Fold Court', place: 'dulse-windows', hint: 'Whatever goes over a rail lands out from the wall.',
  },
  'abelone-at-nine': {
    title: 'Abelone, aged nine',
    text: 'A wallside pullroom\'s measuring strip has a pencil line at 3.6 m, labelled "Abelone, aged nine, at the rim."',
    where: 'a pullroom', place: 'dulse-pullroom', hint: 'Read the measuring strip, all the way up.',
  },
  'kept-the-year': {
    title: 'We kept the year',
    text: 'A plate in the Long Shelf\'s mending bay: "Pots dented in the Dry Year are not straightened. We kept the year."',
    where: 'the Long Shelf', place: 'dulse-shelf', hint: 'Not every dent is mended.',
  },
  'tap-numbers': {
    title: 'Tap number one',
    text: 'Every kettle hall\'s broth tap has a small brass number. The numbers run in order across the drum, and the oldest hall\'s is 1.',
    where: 'a kettle hall', place: 'dulse-kettlehall', hint: 'Take a cup from the kettle wall and look at the tap.',
  },
  'forty-one-slates': {
    title: 'Forty-one slates',
    text: 'In the Landings, a door with forty-one slates by it, one for each drum its household\'s members have come from. The oldest is worn smooth.',
    where: 'the Landings', place: 'city-street', hint: 'The slates by the doors say where home is, and how far by light.',
  },
  'quiet-trombone': {
    title: 'A quiet trombone',
    text: 'The room-to-let notice that says "No horns" has been up a year. Somebody has added: "Will take a quiet trombone."',
    where: 'Fold Court', place: 'dulse-windows', hint: 'Read the room to let twice.',
  },
  'she-said-yes': {
    title: 'Leave the screen up',
    text: 'A screen room\'s booking slate, rubbed out but readable: "Table 2, Sunday, two. She said yes. Leave the screen up anyway."',
    where: 'a screen room', place: 'dulse-screen', hint: 'The bookings are chalked. Chalk never quite goes.',
  },
  'forty-three-knots': {
    title: 'Forty-three knots',
    text: 'In the Wall Beds, one lamp pole has a ring of strands knotted round it, one a year, from the kitchen straight above: forty-three knots.',
    where: 'the Wall Beds', place: 'dulse-beds', hint: 'Look at the lamp poles, not the herbs.',
  },
  'one-day': {
    title: 'One day',
    text: 'The lidworks\' odd-lid wall has a lid with no cup that has hung there 140 years. Its tag says "One day."',
    where: 'a lidworks', place: 'dulse-lidworks', hint: 'Every lid on the wall fits something. Almost every lid.',
  },
  'hall-oven': {
    title: 'Saturday: Hall. Oven.',
    text: 'An own-pot street\'s slates, read in order, tell a family\'s week of suppers. Saturday\'s says "Hall. Oven."',
    where: 'an own-pot street', place: 'city-street', hint: 'Every door says what is cooking. Read a week of them.',
  },
  'heads-of-bay-nine': {
    title: 'Eleven heads of bay 9',
    text: 'On the Third, the kettle row\'s back wall has the names of every head of bay 9 painted small, eleven of them. Abelone\'s is the last.',
    where: 'the Third, front wall', place: 'dulse-noodle', hint: 'Look behind the kettles.',
  },
  'childs-frond': {
    title: 'A frond with a name',
    text: 'A tank quarter court tank holds one frond tagged with a child\'s name. It is cut every third day, and the child keeps the cuttings in a jar.',
    where: 'the court tanks', place: 'dulse-tanks', hint: 'One frond in the tanks is somebody\'s.',
  },
  'nine-days': {
    title: 'They stayed nine days',
    text: 'The station\'s 36.9 plate has a second, smaller plate under it: "Somebody came the whole way for one bowl. They stayed nine days."',
    where: 'Station Ring Two', place: 'station', hint: 'Read the far side\'s plate, and then look lower.',
  },
  'far-side-crock': {
    title: 'The crock from the far side',
    text: 'Behind Abelone\'s counter, the crock from the far side, with a paper tag in a strange hand: "Fed daily. Her name is the far side\'s business."',
    where: 'the Third, front wall', place: 'dulse-noodle', hint: 'Abelone\'s kitchen keeps something a cook left.',
  },
  'first-volunteers': {
    title: 'The new boy',
    text: 'In a long-table hall, a volunteers\' book open at the first page, 312 years old: "Pass, Tuesday: Aunt Hester, Aunt Nell, the new boy."',
    where: 'a long-table hall', place: 'dulse-kettlehall-long', hint: 'The rota board has a book behind it.',
  },
  'first-plumb': {
    title: 'Hung crooked on purpose',
    text: 'In the Kelp Stacks, a plumb cord with a brass bob much older than the others, labelled "The first one. Hung crooked on purpose."',
    where: 'the Kelp Stacks', place: 'dulse-kelp', hint: 'One of the plumb cords is older than the rest.',
  },
  'broken-lengths': {
    title: 'The longest break',
    text: 'A pullroom has a wall of broken-strand lengths, each chalked with an apprentice\'s name and age. The longest is a fourteen-year-old\'s.',
    where: 'a pullroom', place: 'dulse-pullroom', hint: 'Pullrooms keep what broke, and how far it got.',
  },
  'hall-out-vote': {
    title: 'Yes 1,210, No 1,190',
    text: 'An own-pot block\'s Booking Day board from 290 years ago, kept under glass: "Hall out, kitchens in: Yes 1,210, No 1,190."',
    where: 'a pot room', place: 'dulse-potroom', hint: 'Ask an own-pot block how close it was.',
  },
  'left-for-ifan': {
    title: 'Left for Ifan',
    text: 'In a window court\'s homework room, a slate of sums nobody has rubbed out for thirty years, with a note: "Left for Ifan, who\'ll be back."',
    where: 'a homework room', place: 'dulse-homework', hint: 'One slate in the homework room is never wiped.',
  },
  'pie-for-once': {
    title: 'Pie, for once',
    text: 'The Hollow\'s boathouse lends forty boats. One is named "Pie, for once".',
    where: 'the Hollow', place: 'hollow', hint: 'Read the boats\' names at the boathouse on the spin shore.',
  },
  'whoever-home-first': {
    title: 'Whoever\'s home first',
    text: 'In an own-pot street, a door slate with the week\'s suppers in five handwritings, one for each of the household, and a sixth line: "Whoever\'s home first."',
    where: 'an own-pot street', place: 'city-street', hint: 'Count the handwritings on a door slate.',
  },
  'bunk-kept': {
    title: 'Bunk kept for another',
    text: 'In the Third\'s cooks\' loft, a bunk with a card on it: "Far side. Nine nights. Good hands. Bunk kept for another." Nobody has slept in it since.',
    where: 'the Third, front wall', place: 'dulse-noodle', hint: 'The cooks\' lofts are over bays 2, 9 and 11.',
  },
};

// Customs (section 10), and Dulse's words for the shared ones (the base's Guest-right and Lids are said Dulse's way).
export const CUSTOMS = [
  { term: 'Breakfast at six', text: 'Every terrace kitchen serves at six and not a minute before; a bowl brought out early goes back.' },
  { term: 'The breakfast chit', text: 'Every block gives each resident two breakfast chits a year for the walls, for a birthday and Booking Day, and most are swapped.' },
  { term: 'The Thursday swing', text: 'At seven on Thursdays both walls swing their evening loops out over the rails at once, and the whole Hollow floor looks up.' },
  { term: 'Rice on Thursdays', text: 'Every kettle hall serves rice on Thursdays, for the Dry Year, when the gluten lines failed and Dulse ate rice for five weeks.' },
  { term: 'Curtains open at supper', text: 'In window courts nobody draws a curtain at supper; anyone who wants not to be seen takes a screen room table and nobody asks.' },
  { term: 'The black thread', text: 'A household in mourning ties a black thread on its door handle and leaves its window dark; neighbours leave soup on the step and do not knock.' },
  { term: 'Find the end', text: 'You do not bite a one-noodle bowl. You find the end and eat it from there.' },
  { term: 'Lids home', text: 'Every lid goes back to its hall\'s peg after supper; a hall that counts all its lids home on a Sunday rings its pass bell twice.' },
  { term: 'A spoonful back', text: 'Whatever you borrow a pot for, you bring back a spoonful of what it made.' },
  { term: 'Gold in the crack', text: 'A mended bowl is mended in broth-gold glaze and given back to the household it came from, never a new one.' },
  { term: 'Wave once', text: 'In a window court you wave back at a waving window, once, and then get on with your supper.' },
  { term: 'Keys', text: 'Dulse says "keys" for kays and corrects nobody. By the third day most guests say it too.' },
  { term: 'One noodle', text: 'The drum\'s motto, painted on court boards. It is said to mean "do one thing properly", usually to someone doing three things badly.' },
  { term: 'The cook\'s card', text: 'The guest desk gives every guest a card in apron blue with nine boxes. A kitchen\'s head stamps it for each breakfast shift worked, and each stamp is one more night.' },
  { term: 'The kettle wall', text: 'Every kettle hall holds broth all day on the 65-degree loop at sixty, and anyone may take a cup from a tap at any hour. "The pot that does not go cold" is how Dulse describes a good block.' },
  { term: 'The far side', text: 'Dulse calls Herb Row the far side, 36.9 light-seconds away, and a plate at every station ring says so. Herb Row says the same of Dulse.' },
  { term: 'Hollow by lottery', text: 'The Hollow floor goes by lottery: a day for a household and four, about every eighty-eight days a head. The terraces are the kitchens\'; you go up the wall to eat or to cook.' },
  { term: 'Guest-right', text: 'Any traveller from a drum that grants the same may stay three nights in a Margin flat and eat at the halls. Dulse lets visiting cooks stay past three nights as long as they cook.' },
  { term: 'The Margin', text: 'The 3.6% of Dulse\'s shares kept unused on purpose, 7,200,000 of them, with 3,243,000 places held by the drum as guest flats, refuge and cooks\' lofts.' },
  { term: 'The Dry Year', text: 'About 480 years ago a blight took Dulse\'s gluten lines and two vat halls; nobody could pull a noodle for five weeks. Dulse counted, ran its stop, voted to keep the gap, and still eats rice on Thursdays.' },
  { term: 'The price of an hour', text: 'Dulse spends about 38% of its wallets on each other\'s time, so an hour costs about 5.6 kWh. A hall meal is about 2.65, free on guest-right.' },
  { term: 'Aunts', text: 'The volunteers who keep the halls running, most of them over sixty, are called aunt whatever their sex.' },
  { term: 'Lids', text: 'Heliox pulls heat out of food about four times faster than air, so everything in Dulse comes under a lid, and every lid has a hall and a peg.' },
];

// What the player may be given or carry (game.inv.give). Ids for the builders of the three nights (see KEYS.md).
export const ITEMS = {
  'lidded-cup': {
    name: 'A lidded cup', icon: 'cup',
    desc: 'A broth cup with a lid. Heliox pulls the heat out of a drink about four times faster than air, so the lid stays on. Back to any kettle wall\'s rack.',
  },
  'dulse-cooks-card': {
    name: 'A cook\'s card', icon: 'card',
    desc: 'A card in apron blue with nine boxes for stamps. A kitchen\'s head stamps it for each breakfast shift worked, and each stamp is one more night. "You can stay as long as you cook."',
  },
  'dulse-chit': {
    name: 'A breakfast chit', icon: 'chit',
    desc: 'Front wall · tier 10 · any bay · six o\'clock. Residents get two a year and swap most of them.',
  },
  'dulse-key': {
    name: 'A blue key tag', icon: 'key',
    desc: 'Slokehythe, flat 3-11, the window wall\'s third gallery. Three nights, or as long as you cook. Bowls back to the stall.',
  },
  'dulse-ticket': {
    name: 'A Hollow day ticket', icon: 'slip',
    desc: 'Dulse Hollow · lottery · one day, this ticket holder and four · Thursday · not the terraces, which are the kitchens\'.',
  },
  'dulse-map': {
    name: 'A card map', icon: 'card',
    desc: 'The decks above Station Ring Two, the wall lifts at both ends, and a small noodle drawn beside Dulse\'s name.',
  },
  'dulse-rice-ball': {
    name: 'A rice ball', icon: 'riceball',
    desc: 'Sticky, from the ring counter, with the cup of kelp broth. Eat it before the broth goes cold, which is four minutes.',
  },
  'dulse-apron': {
    name: 'A visitor\'s apron', icon: 'cloth',
    desc: 'Blue, with a tag that says "Visitor". The cutters\' are gold oilskin. Lose it: twelve kays. They say keys.',
  },
  'dulse-coriander': {
    name: 'A bunch of coriander', icon: 'sprig',
    desc: 'Cut at five from the Wall Beds for a kitchen two kilometres up. Basket tag: "Tier 10 · bay 9".',
  },
  'dulse-steamer': {
    name: 'A fourteen-tier steamer', icon: 'lid',
    desc: 'Dulse Long Shelf · 60 cm · fourteen tiers · back by Sunday. Feed someone with it and bring Wim a spoonful.',
  },
  'dulse-dough': {
    name: 'A ball of rested dough', icon: 'bread',
    desc: 'Rest the dough. Rest yourself. In that order.',
  },
  'dulse-crock-note': {
    name: 'A note for the far side', icon: 'slip',
    desc: '"Tell the far side the crock\'s well." Abelone did not write it down. You did.',
  },
};

// The people of the three nights (section 9). Each stands in the landmark that is their work once that landmark is
// built (people.js puts a named person in the first frame holding their work or home place); until then they are not
// met. `idle` is what they say when nothing in the story is due.
export const CAST = {
  abelone: {
    name: 'Abelone', short: 'Abelone', age: 78, role: 'head of bay 9, front wall, tier 10',
    line: 'The one-noodle cook of the Third, 52 years at her counter at the end of bay 9. Small and wiry, cloth wrist straps on both wrists mended in broth gold. Home in Swing by nine.',
    look: { build: 'slight', height: 1.56, skin: '#8D5A3B', hair: '#E8E4DC', hairStyle: 'cropped', top: '#F4E8C8', lining: '#E7C27A', bottom: '#7A5A2C', apron: '#7A5A2C' },
    voice: { pitch: 1.08, speed: 0.92, timbre: 'dry' },
    home: null, work: 'dulse-noodle', from: 'Swing',
    idle: 'Breakfast is at six. You know that. Everybody knows that.',
  },
  mags: {
    name: 'Mags Oduya', short: 'Mags', age: 46, role: 'kelp cutter, the Kelp Stacks',
    line: 'A cutter at the Stacks for 24 years, in gold oilskin over tank green, with a brass plumb bob on a cord round her neck. Lives in Greenwater. Toast at a quarter past twelve, bed at eight. Has never been up.',
    look: { build: 'broad', height: 1.74, skin: '#5A3A28', hair: '#1A1410', hairStyle: 'cap', top: '#2F5D4E', lining: '#C99A2E', bottom: '#24493D', apron: '#C99A2E' },
    voice: { pitch: 0.95, speed: 1.05, timbre: 'gravel' },
    home: null, work: 'dulse-kelp', from: 'Greenwater',
    idle: 'You want the noodle, it\'s two kilometres up. You want the broth, it\'s here.',
  },
  pascale: {
    name: 'Pascale Nwankwo', short: 'Pascale', age: 63, role: 'teaches evening stretch; keeps a plot in the Wall Beds',
    line: 'Came from Spelt for three nights at twenty and stayed 43 years. Teaches evening stretch at the strand hall in First Night, and keeps a plot in the Wall Beds. Claret, with a scarf in Spelt\'s grain gold.',
    look: { build: 'slight', height: 1.82, skin: '#3E2A1F', hair: '#9A948C', hairStyle: 'cropped', top: '#8A2A30', lining: '#D9B86A', bottom: '#5A2026', accent: 'kerchief' },
    voice: { pitch: 0.98, speed: 0.9, timbre: 'warm' },
    home: null, work: 'dulse-beds', from: 'First Night',
    idle: 'Herbs don\'t care about one noodle. Herbs want water.',
  },
  wim: {
    name: 'Wim Castellanos', short: 'Wim', age: 52, role: 'keeper of the Long Shelf',
    line: 'Keeper of the Long Shelf for 19 years. Lives in Long Simmer with his mother, his husband and two children, and has never eaten a meal in a hall. A ring of pot tags on his belt that rattles.',
    look: { build: 'broad', height: 1.70, skin: '#C49A74', hair: '#3B2A1E', hairStyle: 'short', top: '#9C978C', lining: '#8A2A30', bottom: '#5A4A3A', apron: '#8A2A30' },
    voice: { pitch: 0.92, speed: 1.0, timbre: 'warm' },
    home: null, work: 'dulse-shelf', from: 'Long Simmer',
    idle: 'Tag it, sign it, bring it back. Bring a spoonful of what it made.',
  },
  lio: {
    name: 'Lio Haraldsen', short: 'Lio', age: 24, role: 'laundry hand and trombonist, flat 4-07',
    line: 'A laundry hand by day and the trombone in 4-07 from six to seven exactly. A borrowed fold-navy jacket over strand, a mute in the pocket. The room to let downstairs says no horns, and that is about him.',
    look: { build: 'slight', height: 1.79, skin: '#F0D2BC', hair: '#C9A46A', hairStyle: 'tied', top: '#262E46', lining: '#F4E8C8', bottom: '#211A10' },
    voice: { pitch: 1.0, speed: 1.1, timbre: 'bright' },
    home: 'dulse-windows', work: 'dulse-windows',
    idle: 'Gallery four\'s waving at you. Wave back, it\'s quicker.',
  },
  tove: {
    name: 'Tove Castellanos', short: 'Tove', age: 27, role: 'cooks for half the gallery, flat 4-09',
    line: 'Wim\'s daughter, in 4-09 on Fold Court\'s fourth gallery, who cooks for seven in a room for two, mostly dumplings from her father\'s steamer.',
    look: { build: 'medium', height: 1.68, skin: '#C49A74', hair: '#2E2018', hairStyle: 'bun', top: '#ECE4D2', lining: '#8A2A30', bottom: '#262E46', apron: '#8A2A30' },
    voice: { pitch: 1.06, speed: 1.05, timbre: 'clear' },
    home: 'dulse-windows', work: null,
    idle: 'Sit anywhere. The bed counts.',
  },
};

// Loading-screen lines: the design's twelve, then the keys.
export const TIPS = [
  'About nine suppers in a hundred in Dulse have noodles in them.',
  'A strand that hangs four metres at the rim hangs twelve at the Third.',
  'Breakfast is at six.',
  'Sixty windows. Three votes for curtains.',
  'The bins are not crooked. The drum turns.',
  'Kays. They say keys.',
  'Rice on Thursdays.',
  'The Long Shelf lends nine thousand pots. Four have never come back.',
  'Every lid goes home.',
  'Herb Row is 36.9 light-seconds away. Dulse calls it the far side.',
  'You can stay as long as you cook.',
  'A crack mended in gold is a better bowl.',
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'Space to jump. On the Third, at a third of a g, you will jump higher than you meant to.',
  'E to use things and talk to people. Everyone has a theory about why one noodle, and will tell you.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'P takes a photo. The best card home has a picture on the front.',
  'Esc opens the menu.',
];
