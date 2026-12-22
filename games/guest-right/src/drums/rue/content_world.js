// Rue: places, overheard talk, finds, customs, things and loading lines (shapes as in ARCHITECTURE.md "Content data" and
// src/content/*.js), from content/drums/rue.md §3 to §10. Ids of Rue's own places are prefixed rue-; the city-* ids are
// the kinds of place every generated block has, said Rue's way. KEYS.md lists every id.
//
// Rue has no Margin, no Ledger and no long table; guests sleep in school beds and eat at the Mill table; and Rue does
// not talk about the Count. Nothing here states how the drum Sorrel runs its Hollow turns.

export const PLACES = {
  // ---- the kinds of place every block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Rue · runs spinward',
    blurb: 'A block\'s avenue, running spinward, so the floor rises ahead of you and behind. Chalk on every slate you pass.',
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Rue · runs along the axis',
    blurb: 'A block\'s street, along the axis, where a thrown ball flies true and your weight stays the same however far you walk.',
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Rue',
    blurb: 'The atrium where a block\'s avenue and street cross, lit like an overcast day for twelve hours, about a twelfth dimmer than Rue\'s neighbours, because Rue has more people on the same shares.',
  },
  'city-hall': {
    name: 'a Mill hall', sign: '', area: 'city', kind: 'hall', sub: 'Rue · the Mill table',
    blurb: 'The block\'s free Mill table: three hot meals a day under lids, at short tables of sixteen, and the block board on the end wall. Guests eat here like anyone.',
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Rue',
    blurb: 'One of a block\'s shops, kept by somebody who lives within a hundred metres of it, with a chalk slate by the door.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Rue',
    blurb: 'One of the rooms a block keeps for itself: a clinic, a block office, a laundry, a choir room, a rota room.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Rue · cabs and stairs',
    blurb: 'A lift core\'s lobby, every hundred metres, with a stair beside the cab berths and somebody\'s chalk on the stair.',
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Rue',
    blurb: 'The large room a block is known for: a half-empty first school, an upper school on two sittings, a rink, the baths.',
  },

  // ---- the centres a block's court may have at its front (§5)
  'rue-millhall': {
    name: 'a Mill hall', sign: 'MILL HALL', area: 'city', kind: 'hall', sub: 'Rue · the Mill table · the block board',
    blurb: 'Bays of short tables set across the room, a serving hatch with lid racks either side, and the block board on the end wall: people, places, licences drawn, born, due, died.',
  },
  'rue-cookhouse': {
    name: 'a cookhouse', sign: 'COOKHOUSE', area: 'city', kind: 'hall', sub: 'Rue · the blight menu · we fry once',
    blurb: 'Two lines of griddles and fryers under one hood, a chalked fry board and stools. The blight menu cooked to order, and the fryers start warm from the loop.',
  },
  'rue-bookkitchen': {
    name: 'a book kitchen', sign: 'BOOK KITCHEN', area: 'city', kind: 'hall', sub: 'Rue · hotplates by the half hour',
    blurb: 'Lodgers\' rooms have no kitchens, so a block of Thirds cooks here, at hotplates booked on a slate by the half hour, with the pot at the far end for anyone who did not book.',
  },

  // ---- the new kinds of lot (§5): the zone each one's builder gives it
  'rue-firstschool': {
    name: 'a first school', sign: 'FIRST SCHOOL', area: 'city', kind: 'school', sub: 'Rue · ages four to nine',
    blurb: 'A hall seven metres tall and six classrooms round it. Year nine is crammed into its room; years four to six share one; two or three rooms are shut, and one of them is a school bed.',
  },
  'rue-upperschool': {
    name: 'an upper school', sign: 'UPPER SCHOOL', area: 'city', kind: 'school', sub: 'Rue · two sittings',
    blurb: 'Every pupil here is from a three-child year, so it teaches in two sittings, 07:30 to 12:30 and 13:00 to 18:00, with every locker shared between a morning and an afternoon.',
  },
  'rue-skatehall': {
    name: 'a rink', sign: 'RINK', area: 'city', kind: 'hall', sub: 'Rue · anticlockwise only',
    blurb: 'A plank oval inside a barrier lettered HEAVY down the side where skaters go spinward and LIGHT down the side where they go anti. Thirds in the evening, night hands after work.',
  },
  'rue-parbook': {
    name: 'a par book', sign: 'PAR BOOK', area: 'city', kind: 'room', sub: 'Rue · the quarter\'s copy',
    blurb: 'A wall of slate ruled into years and days, where the quarter chalks its guess at the date the Count reaches par, with initials and a stake.',
  },
  'rue-cotstore': {
    name: 'a cot store', sign: 'COT STORE', area: 'city', kind: 'room', sub: 'Rue · lent free to the licensed',
    blurb: 'Cots racked three high, prams down the middle with luggage labels, a mending bench, and crates stencilled for other drums. Far more than Rue needs now.',
  },
  'rue-rotaroom': {
    name: 'a rota room', sign: 'ROTA ROOM', area: 'city', kind: 'room', sub: 'Rue · beds by the slate',
    blurb: 'Where the Lodgings book their beds, rooms, laundry and baths, and swap shifts. A wall of slates, a row a bed, many beds slept in on three shifts.',
  },
  'rue-dayroom': {
    name: 'a day room', sign: 'DAY ROOM', area: 'city', kind: 'room', sub: 'Rue · felt-hung · do not hum',
    blurb: 'A felt-hung dormitory for night hands whose bed is somebody else\'s by day: curtained bunks, wake lamps, an ear-plug tin.',
  },
  'rue-blightbar': {
    name: 'a blight bar', sign: '', area: 'city', kind: 'shop', sub: 'Rue · blight menu · at par',
    blurb: 'A counter, a griddle, a small fryer and a pie under a glass bell: toastie 0.45, crackling 0.35, mock apple pie 0.30, thin broth 0.20.',
  },
  'rue-skates': {
    name: 'a skate mender', sign: '', area: 'city', kind: 'shop', sub: 'Rue · wheels by the set',
    blurb: 'A wheel press, trays of wheels sorted by wear, and a rack of old boots with four names inside, three of them crossed out.',
  },

  // ---- the station ring (§6.1, §8)
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'platform', sub: 'Rue · deck 1 · the rim · under the Count',
    blurb: 'Where the glide comes in. Four decks open as one hall, glide cars behind glass on one side and galleries of cab doors on the other, and the Count hung every 26 metres down the middle of the platform.',
  },
  'station-lobby': {
    name: 'the cab galleries', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'Station Ring Two · cab doors',
    blurb: 'Cab berths off the lift core behind the platform, where one party at a time is carried up into the drum in a small room that leans.',
  },
  'rue-visitors': {
    name: 'the Visitors\' Desk', sign: 'VISITORS', area: 'station', kind: 'desk', sub: 'Station Ring Two · by the second pier',
    blurb: 'What Rue has in place of a guest desk: three nights on guest-right, a school bed in a classroom that is shut for the year, and a yellow card with GUEST stamped across it.',
  },
  'rue-ringcounter': {
    name: 'the Ring Counter', sign: 'RING COUNTER', area: 'station', kind: 'counter', sub: 'Station Ring Two · against the first pier',
    blurb: 'A booth in Rue deep and cream that gives every arrival the Mill broth, thin and very hot with a crackle of puffed starch on top, and a sticky rice ball in a paper twist.',
  },
  'rue-blightkitchen': {
    name: 'the Blight Kitchen', sign: 'THE BLIGHT KITCHEN', area: 'station', kind: 'shop', sub: 'Station Ring One · the platform arcade',
    blurb: 'An open counter on the platform arcade, cooked by young cooks from the hard year\'s recipes: toastie 0.45, crackling "steak" 0.35, mock apple pie 0.30. Its slate is the par book itself.',
  },

  // ---- the six landmarks (§6): the design's ids, for their builders
  'rue-count': {
    name: 'Station Ring One, under the Count', sign: 'THE COUNT', area: 'station', kind: 'platform', sub: 'decks 1 to 4 · Ring One · 1.00 g · the Keel',
    blurb: 'The same board with the same figures every 26 metres, as far up the curve as the eye can follow, and every minute or so the last tile on every one of them turns at once.',
  },
  'rue-rink': {
    name: 'the Roundhouse', sign: 'THE ROUNDHOUSE', area: 'shifts', kind: 'hall', sub: 'decks 17 and 18 · over Station Ring Three · 0.98 g',
    blurb: 'A round floor 45 metres across under a mirror ball, open from ten at night till the first train. Three hundred skaters leaning up the HEAVY side and floating down the LIGHT.',
  },
  'rue-registry': {
    name: 'the Count Office', sign: 'THE COUNT OFFICE', area: 'middlings', kind: 'hall', sub: 'Registry Walk · decks 177 to 180 · Ring Five · 0.77 g',
    blurb: 'The Draw Room, a vault four decks tall: a glass tube in a ring on the floor, ten numbered balls in a hopper, keepers from other drums at a long table, and a wall of 8,624 slots that fills within the hour.',
  },
  'rue-tileroom': {
    name: 'the Tile Room', sign: 'TILE ROOM', area: 'middlings', kind: 'room', sub: 'the Count Office · round the clock',
    blurb: 'Where the Count boards\' tiles are mended and repainted, three shifts a day. The last tile on a board turns 2.1 million times a year and lasts about nine.',
  },
  'rue-lines': {
    name: 'Lines Two and Five', sign: 'LINES TWO AND FIVE', area: 'keel', kind: 'hall', sub: 'Keel decks 6 to 10 · Ring Six · 0.99 g',
    blurb: 'The two mycelium vat lines the blight took, sixty tall steel vats to a hall, and beside them Rue\'s strain library, which keeps the genomes of the drum\'s household starters.',
  },
  'rue-library': {
    name: 'Rue\'s library', sign: 'STRAIN LIBRARY', area: 'keel', kind: 'room', sub: 'Lines Two and Five · the reading counter',
    blurb: 'Anyone can register a starter here: bread, crock, vinegar mother, yogurt, sourdough. The library keeps its genome and two frozen vials, and grows a lost one back in a week.',
  },
  'rue-updesk': {
    name: 'the Up Desk', sign: 'THE UP DESK', area: 'handsels', kind: 'hall', sub: 'Handsel Rise · decks 302 to 305 · Ring Four · 0.60 g',
    blurb: 'Where elders hand their places down early and take a flat up here first. Along one wall, the Key Wall: the spare keys of handed-down places on rose ribbons, moving a little in the air.',
  },
  'rue-orchard': {
    name: 'the Schools\' Orchard', sign: 'THE SCHOOLS\' ORCHARD', area: 'hollow', kind: 'orchard', sub: 'the Hollow · 0.5 g',
    blurb: 'Apple trees in rows along the axis, tended by Rue\'s schools since the first planting. This year the first schools sent six children, and the Handsels and the Thirds came to make up the hands.',
  },
  'rue-pickers': {
    name: 'the pickers\' hall', sign: 'PICKERS', area: 'hollow', kind: 'hall', sub: 'the Schools\' Orchard · the Ring Two path',
    blurb: 'A hall at the orchard\'s Ring Two path, with a slate of today\'s pickers, crates of eight, and a table where you may cut your one apple crosswise.',
  },
  hollow: {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'lawn', sub: 'Rue · the lawns, the lake and the orchard',
    blurb: 'A careful, ordinary park, worn by more feet than it was laid for and mended every night: striped lawns, a small lake with an island, the Schools\' Orchard, and turn posts at every crossing.',
  },

  // ---- the home block (§8)
  'rue-tallymead-school': {
    name: 'Tallymead First School', sign: 'TALLYMEAD FIRST SCHOOL', area: 'city', kind: 'school', sub: 'Tallymead · Fallowgate · deck 16',
    blurb: 'Six children in years four to six, thirty-seven in year nine, and two rooms shut for the year. One of them is your bed.',
  },
  'rue-room4': {
    name: 'Room 4', sign: 'ROOM 4', area: 'city', kind: 'flat', sub: 'Tallymead First School · a school bed',
    blurb: 'A classroom shut for the year: two beds, one made, a lamp, a hook, a chair, a basin, a folded towel, and the desks stacked under a sheet. Year nine drew you on the door.',
  },
};

// Overheard lines (§3 and §10). Tags: a region's id is heard anywhere in a block of that region; a rue-* place id only in
// that place (a later builder's zone); 'station', 'hollow', 'city' by area; times, 'kids' and 'elders' as in chatter.js.
// A line is a string; an exchange is [first speaker, second speaker]. Where the design's exchange has three turns, it is
// given as two exchanges that overlap, or the third turn as a line of its own.
export const CHATTER = [
  // ---- the Fallows
  { tags: ['fallows'], lines: [
    ['Four years in the draw. We did the sums. It should be about now.', 'The sums don\'t know that.'],
    'She\'s drawn, you know. Born in year two. Very calm baby.',
    'I\'m not asking when. I\'m asking whether you\'ve eaten.',
    'The hopscotch is Pim\'s. There\'s only Pim.',
    'My brother had a Lovage birth. We don\'t say it at the table, and we all know.',
    'Room four\'s got a wanderer in it. From Spelt. I asked.',
  ] },
  { tags: ['fallows', 'morning', 'kids'], lines: [['Why\'s there a grown-up in room four?', 'It\'s a guest. A wanderer. Don\'t poke it.']] },
  { tags: ['fallows', 'evening'], lines: [['Choir\'s at eight.', 'Eleven altos. And a guest, if we can talk them into it.']] },
  { tags: ['fallows', 'night'], lines: [['Who\'s mended the runner?', 'Ottar. In green. Again.'], ['Machine six is walking again.', 'It\'s set crosswise. It always walks.']] },
  { tags: ['rue-millhall', 'midday'], lines: [['Jook again.', 'Jook\'s good for you.'], 'Everything\'s good for you if you eat it at a table of sixteen.'] },
  { tags: ['rue-millhall', 'evening'], lines: [['Six this year, the board says.', 'Fourth floor. Cake\'s on Kasim.'], 'Nobody need sit alone with a card. Pass the urn.'] },
  { tags: ['rue-firstschool', 'midday', 'kids'], lines: ['We\'re the whole of years four, five and six. Pim\'s the whole of year four.'] },
  { tags: ['rue-cotstore', 'elders'], lines: ['That pram\'s been to Chervil and back three times. It\'s seen more drums than I have.'] },

  // ---- the Lodgings
  { tags: ['lodgings'], lines: [
    'No place, no draw. I\'ve got time. I\'ve got a bunk till three.',
    'My great-gran\'s a hundred and six. I love her. I\'ve also seen her flat.',
    ['Chervil pays six. Two days there is five days here.', 'Chervil makes you eat with strangers.'],
    ['Chervil makes you eat with strangers.', 'I\'m a stranger in my own bunk.'],
    'Thirds, all of us. Mum says we were the best idea anyone ever voted for.',
    ['Mum says we were the best idea anyone ever voted for.', 'Mum would.'],
    'Got my share. Gran\'s sister. I never met her. I\'m going to find out what she liked.',
    ['Who has the middle pillow?', 'Ama. Always Ama.'],
  ] },
  { tags: ['lodgings', 'night'], lines: [['The stair rings.', 'Felt\'s on the rota.']] },
  { tags: ['rue-rotaroom', 'morning'], lines: [['Who had the middle pillow?', 'Ama. Every time.']] },
  { tags: ['rue-bookkitchen'], lines: ['Half an hour means half an hour, Corin.', ['The pot\'s the day before yesterday\'s.', 'Better.']] },
  { tags: ['rue-skatehall', 'night'], lines: [['Light side, then jump.', 'I jumped on the heavy side once.'], ['I jumped on the heavy side once.', 'We know. We saw.']] },

  // ---- the Kitchens
  { tags: ['kitchens'], lines: [
    ['Cinnamon. Then more cinnamon. Then stop.', 'That\'s not a recipe.'],
    ['That\'s not a recipe.', 'That\'s the recipe.'],
    'My nan fried the first crackling the week the lines went. She still won\'t eat it.',
    'Lovage sent a critic. He had four toasties and wrote "adequate".',
    ['Sixty years we\'ve been cooking this.', 'Ten, Gran.'],
    ['Ten, Gran.', 'Felt like sixty.'],
    'Fry once, for everybody. It\'s the only way the kays come out.',
    'Herb Row comes here to eat, then goes home and says it\'s sad here. With crumbs down its front.',
  ] },
  { tags: ['kitchens', 'morning'], lines: [['Two leaves of real greens each. Counted.', 'I can count leaves.']] },
  { tags: ['kitchens', 'evening'], lines: [['I always bring the lid back.', 'You brought a different lid back.']] },
  { tags: ['kitchens', 'midday'], lines: [['Sorrel lot at the next table. Lids on till it reached them.', 'Very polite. Very hungry.']] },
  { tags: ['rue-cookhouse', 'midday'], lines: ['Fry at 12:40 or wait for 13:10. We fry once.'] },

  // ---- the Shifts
  { tags: ['shifts'], lines: [
    ['Morning.', 'Night.'],
    ['Night.', 'Same thing, love.'],
    'I don\'t look at the Count. I look at the first train.',
    'Four minutes. They want four more minutes. I\'ve got a line to start at half five.',
    'Bed at eight, up at three, and the sunline\'s easing off already. I\'ve not seen noon in a year.',
    ['I fell on the heavy side. Don\'t.', 'Everyone says that afterwards.'],
    'Line Five came back on the hundred and fortieth day. I was there. Nobody cheered. We had tea.',
  ] },
  { tags: ['shifts', 'night'], lines: ['One in the morning and the laundry\'s full. It\'s our noon.'] },
  { tags: ['shifts', 'morning'], lines: ['Six in the morning is the best bath in Rue. Nobody else is awake to want it.'] },
  { tags: ['shifts', 'midday', 'kids'], lines: [['Whisper. The whole street\'s asleep.', 'Even the doors?']] },
  { tags: ['rue-dayroom'], lines: ['Shh.'] },
  { tags: ['rue-cookhouse', 'night'], lines: ['Broth, very hot. And a rice ball. And a chair.'] },
  { tags: ['rue-skatehall', 'nightside', 'night'], lines: [['Waltz after four.', 'No marches.'], ['Who asked for a march?', 'Line Five.']] },

  // ---- the Middlings
  { tags: ['middlings'], lines: [
    ['Did you see the table? Tidemark lost again.', 'Tidemark\'s rebuilding.'],
    'Ten minutes, the meeting. It went to twelve. The fern.',
    'I work on the boards. People ask me what it\'ll say next year. I tell them tiles.',
    ['Washing at one, bed by two, up at half six. That\'s the whole secret of a long life.', 'And the choir.'],
    ['And the choir.', 'Not the choir.'],
    'She wanted no fuss, so we only brought one cake. A big one.',
    'The Count\'s a number. My knee is a fact.',
  ] },
  { tags: ['middlings', 'evening'], lines: [['Who can hold a note?', 'Della could.'], ['Della\'s a hundred.', 'She still can.']] },
  { tags: ['rue-upperschool', 'midday', 'kids'], lines: [['My biscuit tin.', 'Bottom shelf\'s mine.'], ['The tin\'s on the top shelf.', 'The tin\'s disputed.']] },
  { tags: ['rue-registry'], lines: ['Seven balls. One a stroke. Clap for whoever it is.'] },
  { tags: ['rue-tileroom'], lines: [['Tile seven on board two-fourteen sticks.', 'Don\'t tap it.'], ['I didn\'t tap it.', 'You looked at it.']] },

  // ---- Stillwater
  { tags: ['stillwater'], lines: [
    'We swapped in for the quiet. I\'ll be honest. Then I felt bad. Then I joined the stair rota.',
    'Nobody asks here when we\'re having them. It\'s the best thing about the place.',
    'It took me a month to stop wanting to throw something in that pool.',
    'My sister\'s in the draw, in Fallowgate. I don\'t talk about the quiet when I visit.',
    ['A Margin. Another two years of it, for a cushion.', 'Chervil has one.'],
    ['Chervil has one.', 'Chervil has a lot of things.'],
    ['Shh.', 'I didn\'t say anything.'],
    ['I didn\'t say anything.', 'You were about to.'],
    'Two kays for the light. Pooled. Cheaper than a garden and nothing dies.',
  ] },
  { tags: ['stillwater', 'evening'], lines: [['Nobody asks here when we\'re having them.', 'That\'s why we came.'], ['That\'s why we came.', 'Don\'t say it so loud.']] },
  { tags: ['stillwater', 'night'], lines: [['We joined the stair rota.', 'Good. You\'re on Tuesdays.']] },

  // ---- the Handsels
  { tags: ['handsels'], lines: [
    'I voted for thirds. I\'d vote for them again. I\'d also have built more flats.',
    'Handed my place to my great-grandson. He cried. Then he measured it for a cot.',
    'Year twenty-two, day three hundred. Every week. One week I\'ll be right.',
    'Our lot had three each. You couldn\'t move on a Low deck for prams.',
    'Up here the lemons are lit like noon and the knees are lit like evening.',
    ['Down the spokes you get heavier.', 'I\'ve been getting heavier for ninety years.'],
  ] },
  { tags: ['handsels', 'elders'], lines: [
    ['At half a g I can still lift her.', 'At the rim you couldn\'t lift the kettle.'],
    ['A hundred and fifteen, and the doctor\'s twenty-six and calls me young lady.', 'Well.'],
    ['Year twenty-two, day three hundred.', 'Aldo, every week.'],
  ] },
  { tags: ['handsels', 'evening'], lines: [['Slow choir\'s at seven.', 'We\'re always at seven. We just arrive at half past.']] },
  { tags: ['rue-updesk', 'morning'], lines: ['Two days on that bench, she sat. Then she hung her key and went to the tea dance.'] },

  // ---- the station ring
  { tags: ['station', 'morning'], lines: [
    'Visitors look up at the board. We look at the train.',
    ['Down three, up one.', 'You\'re watching it.'],
    'I\'m waiting for a train. It\'s what\'s in front of me.',
    ['Glide to Chervil at 06:40. Six an hour, and you eat with strangers.', 'I eat with strangers here. In my bunk.'],
  ] },
  { tags: ['station'], lines: [
    'Ring Counter\'s by the first pier. Broth first, then the desk.',
    'Visitors\' Desk is by the second pier. Follow the bags.',
    ['Toastie or pie?', 'Both. It\'s a long cab.'],
    'Sorrel is one glide. Chervil is two, and you change at Sorrel.',
  ] },
  { tags: ['station', 'night'], lines: [['Four minutes. They want four more minutes.', 'I want four more minutes of bed.']] },

  // ---- the Roundhouse
  { tags: ['rue-rink', 'night'], lines: [['Some of us have nowhere else.', 'Some of us have work.'], ['Some of us have work.', 'Some of us have both.']] },

  // ---- the Hollow
  { tags: ['rue-orchard', 'kids'], lines: [['Twist, don\'t pull.', 'It\'s not an argument.']] },
  { tags: ['hollow', 'midday'], lines: [['Resting. Walk round.', 'It\'s grass.'], ['It\'s grass.', 'It\'s tired grass.'], 'Throw along the path. Across it, it lands wrong.'] },
  { tags: ['hollow', 'midday', 'kids'], lines: [['You can paddle at this end.', 'Why only this end?'], ['It\'s the anti end.', 'Same thing.']] },
  { tags: ['hollow', 'night'], lines: ['Night lawns. No turn, no deck, no block listening.'] },

  // ---- anywhere in the city
  { tags: ['city'], lines: [
    'Have you eaten? The Mill table\'s free.',
    'What are you skating on Thursday?',
    ['How\'s your knee?', 'At par.'],
    'Four minutes. The whole drum is arguing about four minutes of rink time.',
    ['Lid back on the rack, face down.', 'The lids remember.'],
  ] },
  { tags: ['any', 'evening'], lines: [['Going to the fitting cake?', 'It\'s not a fitting cake.'], ['What is it, then?', 'Cake.']] },
];

// The things found (§10). place is a place id; where is its name.
export const DISCOVERIES = {
  'the-count': {
    title: 'The Count',
    text: 'About 217 million people on 200 million shares, 8.5% over. Rue licenses 450,000 births a year against about 1.66 million deaths, so it reaches par in about fourteen years.',
    where: 'Station Ring One', place: 'rue-count', hint: 'Stand under a board for a minute.',
  },
  'warm-tap': {
    title: 'The warm tap',
    text: 'A litre boiled from the 65 degree tap costs 0.045 kWh, against 0.093 from cold, so the Lodgings book their hotplates and fill from the warm tap.',
    where: 'a book kitchen', place: 'rue-bookkitchen', hint: 'Read the tap card.',
  },
  'the-thirds': {
    title: 'The Thirds',
    text: 'Rue once gave every household a third child by right, about one and a half times a normal year\'s births. Those children are now its crowded, shareless young.',
    where: 'the Lodgings', place: 'rue-rotaroom', hint: 'Ask anyone under fifty what they are.',
  },
  'half-empty': {
    title: 'Half-empty schools',
    text: 'Five of a first school\'s six years are stop children, at about a quarter of a normal year; the sixth is the last big one. (5 × 0.27 + 1.5) ÷ 6 = 47.5%.',
    where: 'Tallymead First School', place: 'rue-firstschool', hint: 'Count the pegs.',
  },
  'two-sittings': {
    title: 'Two sittings',
    text: 'The upper schools hold eight big years in rooms built for normal ones, at 150%, so they teach every lesson twice.',
    where: 'an upper school', place: 'rue-upperschool', hint: 'Read a locker.',
  },
  'school-bed': {
    title: 'The school bed',
    text: 'Rue has no spare places, so it lodges guests on guest-right in classrooms its schools have shut.',
    where: 'Room 4', place: 'rue-room4', hint: 'Your own bed.',
  },
  'blight-kitchen': {
    title: 'The Blight Kitchen',
    text: 'Blight-cheese toastie 0.45, crackling "steak" 0.35, mock apple pie 0.30, cooked by young cooks from the hard year\'s recipes.',
    where: 'Station Ring One', place: 'rue-blightkitchen', hint: 'Lunch.',
  },
  'fry-once': {
    title: 'Fry once',
    text: 'Oil warmed from the 65 degree loop costs 0.064 kWh a kilo to bring to frying, against 0.088 from cold, so Rue\'s cookhouses fry in batches.',
    where: 'a cookhouse', place: 'rue-cookhouse', hint: 'Read the fry board.',
  },
  'lines-went': {
    title: 'The lines that went',
    text: 'A Fusarium blight took two vat lines; thin households went short for some months, and the Count came out of that year.',
    where: 'Lines Two and Five', place: 'rue-lines', hint: 'The blight board.',
  },
  'rue-library': {
    title: 'Rue\'s library',
    text: 'Rue\'s strain library keeps the genomes of household starters and can grow a lost one back in a week.',
    where: 'Lines Two and Five', place: 'rue-library', hint: 'Carry a jar.',
  },
  'heavy-light': {
    title: 'Heavy and light',
    text: 'At 8 m/s on the Roundhouse floor a skater weighs 1.098 of their weight going spinward and 0.907 going anti.',
    where: 'the Roundhouse', place: 'rue-rink', hint: 'Read the barrier.',
  },
  'fall-light': {
    title: 'Fall light',
    text: 'Falls tonight: heavy side 12, light side 29. People fall where they show off.',
    where: 'the Roundhouse', place: 'rue-rink', hint: 'The falls board.',
  },
  'four-minutes': {
    title: 'Four minutes',
    text: 'The second train leaves four minutes after the first, and 412 people signed to keep the rink open for it, against 380.',
    where: 'the Roundhouse', place: 'rue-rink', hint: 'Read both petitions, and both chalk lines.',
  },
  'worn-tube': {
    title: 'The worn tube',
    text: 'A ball dropped 2.6 m at deck 177 lands 8 cm anti, so the draw tube wears on its anti side and is turned a quarter every Booking Day.',
    where: 'the Count Office', place: 'rue-registry', hint: 'The tube\'s plate.',
  },
  'keepers-outside': {
    title: 'Keepers from outside',
    text: 'The draw is kept by people hired from other drums for four years, who neither enter it nor bet on it.',
    where: 'the Count Office', place: 'rue-registry', hint: 'Ask a keeper what they think.',
  },
  handsel: {
    title: 'The handsel',
    text: 'An elder may hand their place to their heir early and take a High-deck flat first. The heir owes a room\'s worth of help and a meal a week.',
    where: 'the Up Desk', place: 'rue-updesk', hint: 'The Key Wall.',
  },
  'lighter-boxes': {
    title: 'Lighter boxes',
    text: 'At deck 302 the floor weighs 0.6 g, so a box that weighed 19.6 kg on deck 17 weighs 12.',
    where: 'the Up Desk', place: 'rue-updesk', hint: 'Carry something up.',
  },
  'thinner-commons': {
    title: 'A thinner commons',
    text: 'Beam follows shares, so Rue\'s 217 million share 200 million heads\' worth: 1.84 kWe and 49 W of park light each, and courts lit at about 9,200 lux.',
    where: 'any court', place: 'city-court', hint: 'It is a little dimmer than you are used to.',
  },
  'every-61': {
    title: 'Every 61 days',
    text: 'Rue has more people on the same decks than it was built for, so a deck\'s Hollow turn comes round every 61 days. The turn posts at every path crossing say whose turn it is.',
    where: 'any turn post', place: 'hollow', hint: 'Read the decks.',
  },
  'night-lawns': {
    title: 'The night lawns',
    text: 'In lamp-night the Hollow is open to anyone, turn or no turn.',
    where: 'the Hollow, after 18:00', place: 'hollow', hint: 'Go up after supper.',
  },
  'along-row': {
    title: 'Along the row',
    text: 'On the Hollow floor V is 85.8 m/s; an apple thrown across the rows at 5 m/s drops 0.82 m more going spinward than anti over 1.2 s. Along the row it flies true.',
    where: 'the Schools\' Orchard', place: 'rue-orchard', hint: 'Throw two.',
  },
  'star-seeds': {
    title: 'A star of seeds',
    text: 'An apple cut crosswise shows a five-pointed star, the only star many people in the drums ever see.',
    where: 'the orchard, or the Blight Kitchen', place: 'rue-pickers', hint: 'Ask for a knife.',
  },
  'cots-row': {
    title: 'Cots along the row',
    text: 'Births fell by about two million a year, which leaves about 59 spare cots a block. Rue lends them to Chervil and Sorrel.',
    where: 'any cot store', place: 'rue-cotstore', hint: 'Read a cot\'s label.',
  },
  'the-fitting': {
    title: 'The fitting',
    text: 'Every fourteen-year-old on the Row is fitted at the Deck 40 clinic in their birthday week, and there is cake after.',
    where: 'Station Ring Two\'s notice', place: 'station', hint: 'Go to the cake.',
  },
};

// Short glossary entries (§10, and Rue's way of saying the shared ones).
export const CUSTOMS = [
  { term: 'Guest-right', text: 'A compact among open drums, which most steady drums also join: three nights and somewhere to sleep. Rue has no Margin and no spare place, so its Visitors\' Desk lends a classroom its half-empty schools have shut, and guests eat at the Mill table like anyone.' },
  { term: 'The Count', text: 'The board a counted drum posts while births are licensed: people against shares. Rue\'s hangs every 26 metres down every station platform, and most of Rue walks under it without looking up.' },
  { term: 'Drawn', text: 'A child born on a licence is "drawn", and says so the way others say where they were born. "She\'s drawn, year two" is a whole biography.' },
  { term: 'A Third', text: 'Anyone born in the third-by-right years. It is said with a grin by the Thirds and with a sigh by the people who share a stair with them.' },
  { term: 'At par', text: 'Rue\'s word for fine. "How\'s your knee?" "At par." It does not mean anything about the Count, and everybody knows exactly what it means.' },
  { term: 'Yes, we know', text: 'Chalked under any copy of the Count that a visitor has stared at too long. It is always chalk, never paint, and it is wiped and rewritten for ever.' },
  { term: 'The handsel', text: 'An elder hands their place to their heir early and goes up to a High-deck flat first. The heir owes a room\'s worth of help and a meal a week, and the Up Desk writes down which day.' },
  { term: 'The handsel key', text: 'The spare key of the handed-down place, hung on a rose ribbon on the elder\'s new door with the date. Visiting heirs touch it on the way in.' },
  { term: 'Fall light', text: 'On a rink, fall on the light side if you must fall. It means: if you are going to get it wrong, get it wrong where it costs least.' },
  { term: 'School beds', text: 'Guests on guest-right sleep in shut classrooms. The children of the school draw a picture of the guest and pin it to the door before they arrive.' },
  { term: 'The night lawns', text: 'In lamp-night the Hollow is open to everybody, turn or no turn. Proposals, apologies and arguments that need no block listening happen there.' },
  { term: 'The fitting cake', text: 'Every fourteen-year-old on the Row is fitted at the Deck 40 clinic, with cake after. In Rue nobody calls it a fitting cake; it is just a cake.' },
  { term: 'Fry once', text: 'A cookhouse fries in batches, and you join the next fry or wait for the one after. Rue says "fry once" for any job done together to save the kays.' },
  { term: 'Clap for every name', text: 'At the draw the room claps politely for every drawn name anyone finds, whoever\'s it is. It is the rule, and it is the hardest one in Rue.' },
  { term: 'The par book', text: 'Where Rue bets the date its Count reaches par: the Blight Kitchen\'s slate, copied in every quarter. The plain sum says year 23, day 18; the favourite is day 150, because the extra people are young.' },
  { term: 'The block board', text: 'Cream tiles on Count black on the end wall of every Mill hall: the block\'s people and places, the licences drawn to it this year, born, due, and died.' },
  { term: 'The price of an hour', text: 'Paying someone for their time moves claims, not energy. Rue spends about a quarter of its wallets on each other\'s hours, and its young sell a great many, so an hour costs about 2.6 kWh. In Chervil it is about 6.' },
];

// Things the player may carry (for the story's builders; KEYS.md says who gives each).
export const ITEMS = {
  'guest-card': {
    name: 'Yellow guest card',
    desc: 'The colour of a draw card, with GUEST stamped across it so nobody in the Mill hall asks if you are in the draw. On the back: Tallymead First School, Room 4.',
    icon: 'card',
  },
  'nan-vinegar': {
    name: 'A jar of black vinegar',
    desc: 'Wenna\'s nan\'s vinegar mother, in a jar with a cloth lid. She made the first crackling with it the week the lines went. It is on its last legs.',
    icon: 'crock',
  },
  'library-slip': {
    name: 'Library slip',
    desc: 'A slip from Rue\'s strain library with a starter\'s number on it: two vials frozen, genome kept. If the jar dies, they will grow it back in a week.',
    icon: 'slip',
  },
  'pickers-chit': {
    name: 'Pickers\' chit',
    desc: 'Written at the Up Desk for the schools\' pick in the Orchard, and stamped. Now it is official, and nobody will ever look at it.',
    icon: 'chit',
  },
  'one-apple': {
    name: 'One apple',
    desc: 'Picked from the Schools\' Orchard. Each picker takes one home. One. They count.',
    icon: 'apple',
  },
  'shoe-ticket': {
    name: 'Shoe ticket',
    desc: 'Ticket for your shoes; shoes for your skates. Shoes back at the first train. They do not open early for shoes.',
    icon: 'token',
  },
};

// Loading-screen lines: how to play, then the design's twelve (§10), then the whole drum.
export const TIPS = [
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'Space to jump. In the Hollow, at half a g, you will jump higher than you meant to.',
  'E to use things and talk to people. In Rue they will ask whether you have eaten, and never how long to par.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'In the map, V changes the view: the block you are in, your decks all the way round the drum, and the whole drum in section.',
  'P takes a photo. The best card home has a picture on the front.',
  'Esc opens the menu.',
  'Out is down. The middle is up.',
  'Rue walks under the Count without looking up. You will too, by tomorrow.',
  'Throw along the street. Across it, the ball sinks spinward and floats anti.',
  'A Rue lid stays on until the food reaches you. A Rue stair stays quiet until three.',
  'The Mill table is free in every block, guests included.',
  'Fall light.',
  'An hour here costs about 2.6 kays. In Chervil it is about 6, and the Thirds know it.',
  'Rue has more teenagers than any drum on the Row, and almost no small children.',
  'The rink goes anticlockwise. Jumps on the light side.',
  '"Yes, we know." Always chalk.',
  'Lamps up at 06:30, fading at 23:00. The Shifts keep their own hours.',
  'The Hollow\'s turn comes every 61 days. The night lawns are open every night.',
  'Mock apple pie: crackers, sugar, cream of tartar, cinnamon, and an apple nobody has eaten.',
  'A cab will take you to any block in Rue by its address: its decks and its Ring. Ask at any lift core.',
  'Rue has seven kinds of quarter, from the Fallows, where the draw lives, to the Handsels at half a g. The cab list offers a block of each.',
  'Every lift core has a stair beside the cab berths. A deck is four metres; the stair takes you to the block above or below.',
  'Ask a stranger what they are skating on Thursday, not how long to par.',
  'Rue sits at short tables of sixteen, with its own. A guest is welcome at any of them.',
];

export const WORLD = { PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS };
