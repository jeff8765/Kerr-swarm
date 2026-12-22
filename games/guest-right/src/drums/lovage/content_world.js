// Lovage: places, finds, customs, things, loading lines and named people (shapes as in ARCHITECTURE.md, "Content data").
// From content/drums/lovage.md, sections 5 to 10. Overheard talk is in content_talk.js.

// ---- places. The city-* ids are the kinds of place every generated block has, said Lovage's way; then a record for each
// region's centre and each new lot kind's zone (for the builders of those lots), the station, the Hollow and the landmarks.
export const PLACES = {
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Lovage · runs spinward',
    blurb: "A block's avenue, lit brighter than any on the Row, curving up ahead of you and behind you with a brass deck plate at every corner.",
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Lovage · runs along the axis',
    blurb: "A block's street along the axis, where the floor stays level and the shop signs say the year each front was bought.",
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Lovage',
    blurb: "Where a block's avenue and street cross, open through its decks under a ceiling the rents keep lit longer than any drum's.",
  },
  'city-hall': {
    name: 'a Common', sign: '', area: 'city', kind: 'hall', sub: 'Lovage · the Common',
    blurb: "The block's free table and living room at the front of its court: the Mill table three times a day, lit tables, the noticeboard wall, and on Fridays the rents' dish.",
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Lovage · front bought outright',
    blurb: 'One of a block’s shops. Lovage sells its shopfronts outright, so the sign says how long the family has had it.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Lovage',
    blurb: 'One of the rooms a block keeps for itself: a clinic, a block office, a laundry, a meter room for the lamps.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Lovage · cabs and stairs',
    blurb: "A lift core's lobby, one every hundred metres, with a brass plate of the deck and its weight. Elders go down by cab and up by stair.",
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Lovage',
    blurb: 'The large room a block is known for: a school, a bath house, a Noon Room, a Lots Hall, a Showing Room.',
  },

  // the region's centres (centre.common, centre.lotroom, centre.gardenhall)
  'lovage-common': {
    name: 'the Common', sign: 'THE COMMON', area: 'city', kind: 'hall', sub: 'a block of Lovage · the free table',
    blurb: "The block's free table: the Mill three times a day, the rents' Friday dish, lit tables at overcast light, and a noticeboard to the ceiling. Nobody under thirty admits to eating here by choice, and most of them do.",
  },
  'lovage-turnroom': {
    name: 'the Turn Room', sign: 'THE TURN ROOM', area: 'city', kind: 'hall', sub: 'a Rota block · the Common, with the rota board',
    blurb: "A Rota block's Common, with the rota board across its head wall: slates by deck and hour for plots, flats and the washing up.",
  },
  'lovage-nighttable': {
    name: 'the night table', sign: 'THE COMMON · OPEN ALL HOURS', area: 'city', kind: 'hall', sub: 'a Shift Rows block · the Common, all hours',
    blurb: 'A Shift Rows Common, open all hours, with a night keeper at the pass from ten. Breakfast is at noon here for half the room.',
  },
  'lovage-lotroom': {
    name: 'the Lot Room', sign: 'THE LOT ROOM', area: 'city', kind: 'hall', sub: 'a Lot Streets block · the block’s own small sale',
    blurb: "The block's own sale, called by retired clerks: rooms to let, turns of the court's light, things from houses that have gone. Sealed bids are wooden balls dropped from the rail.",
  },
  'lovage-gardenhall': {
    name: 'the Garden Hall', sign: 'THE GARDEN HALL', area: 'city', kind: 'hall', sub: 'a Gilt block · one garden for twenty households',
    blurb: 'A planted bed of lemon, bay and tomatoes lit at overcast light down the middle of a hall, kept by subscription by households who keep no garden of their own. Anyone may walk through.',
  },
  // the new lots (section 5)
  'lovage-lotshall': {
    name: 'a Lots Hall', sign: 'LOTS HALL', area: 'city', kind: 'hall', sub: 'Lovage · the evening sales',
    blurb: "Where Hollow plots, seats, wedding rails and High-deck flats are sold each evening, under a slate board twelve metres wide, in a hall hung with three layers of felt so the caller's gone can be heard.",
  },
  'lovage-noonroom': {
    name: 'a Noon Room', sign: 'NOON ROOM', area: 'city', kind: 'room', sub: 'Lovage · overcast light by the hour',
    blurb: 'A room lit like the Hollow on a dull afternoon, a seat an hour for 0.40. Shift crews come at the end of a night to set their clocks.',
  },
  'lovage-keeping': {
    name: 'a Keeping House', sign: 'KEEPING HOUSE', area: 'city', kind: 'room', sub: 'Lovage · kept by the kilo and the week',
    blurb: 'Racks two storeys high of chairs, clocks and sofas lodged for safe keeping, or against half their new price, with no interest. Keeping is a hundredth of a kay a kilo a week.',
  },
  'lovage-evenroom': {
    name: 'an Even Room', sign: 'EVEN ROOM', area: 'city', kind: 'room', sub: 'Lovage · nothing here is for sale',
    blurb: 'Shelves of pots, clothes, books and tools to swap without a price. Bring something, take something, or take something and owe the room.',
  },
  'lovage-showing': {
    name: 'a Showing Room', sign: 'SHOWING ROOM', area: 'city', kind: 'room', sub: 'Lovage · a week of wedding gifts',
    blurb: 'For a week after a wedding the gifts stand here with their cards: the sofa, the framed slips of Hollow hours, the old chair remade. You read the cards and say it is lovely.',
  },
  'lovage-meter': {
    name: 'a Meter Room', sign: 'METER ROOM', area: 'city', kind: 'room', sub: 'Lovage · the block’s lamps',
    blurb: "The block's light office. A household that keeps its lamps at 200 lux pools the saving toward something lit in common: a tub tree, a lit table, a garden hall.",
  },
  'lovage-duty': {
    name: 'a Duty Room', sign: 'DUTY ROOM', area: 'city', kind: 'room', sub: 'Lovage · spirit tested free',
    blurb: "Where any spirit is tested for methanol, free and at once, and a visitor's two duty-free bottles are stamped. Nobody is asked where a bottle came from.",
  },
  'lovage-cellar': {
    name: 'a Licensed Cellar', sign: 'LICENSED CELLAR', area: 'city', kind: 'shop', sub: 'Lovage · the only lawful spirit',
    blurb: 'Gin at 19.80 a bottle and 1.30 a glass, every bottle stamped. About what a new pair of shoes costs, which is the point.',
  },
  'lovage-hours': {
    name: 'an hours shop', sign: 'HOURS, BOUGHT AND SOLD', area: 'city', kind: 'shop', sub: 'Lovage · Hollow plots resold',
    blurb: 'Hollow plots bought at the sale and wanted by somebody else more, and ribboned gift slips for birthdays and weddings. The broker takes a tenth.',
  },

  // arriving, and the Hollow
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'platform', sub: 'Lovage · deck 1 · the rim · 1 g',
    blurb: 'The front station, under white quay lights, with the Rents Board hanging down the middle of the platform: what the auctions took yesterday and what they paid for.',
  },
  'station-lobby': {
    name: 'the Ring Two lifts', sign: 'CAB BERTHS', area: 'station', kind: 'lobby', sub: 'Station Ring Two · cab berths',
    blurb: 'The cab berths behind the platform, where guests go up to the Shift Rows past the Crock.',
  },
  hollow: {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'hollow', sub: 'Lovage · noon eight to eight',
    blurb: 'Three rows of bright squares with gilded domes, a lake with a rotunda, and a lawn marked in plots sold by the hour, under a noon that lasts twelve hours.',
  },

  // the landmarks (section 6), for the builders after: their region ids are their areas
  'lovage-rise': {
    name: 'Lamplight Rise', sign: 'LAMPLIGHT RISE', area: 'lovage-rise', kind: 'stair', sub: 'Lovage · decks 296 to 307 · Ring Four',
    blurb: 'A public stair of 264 steps round a well twelve decks tall, each gallery brighter and better finished than the one below: worn tile, then brass, then gilt. Money lives up.',
  },
  'lovage-lemon': {
    name: 'Farthing Walk', sign: 'FARTHING WALK', area: 'lovage-lemon', kind: 'street', sub: 'Lowlamp · deck 31 · Ring Two',
    blurb: 'A Low-deck street that has never bid for anything, with one lemon tree in an old tub under a disc of full noon, and the whole street round it on its own chairs at 200 lux.',
  },
  'lovage-noon': {
    name: 'the Third at noon', sign: 'THE THIRD', area: 'lovage-noon', kind: 'terrace', sub: 'the back wall · a third of a g',
    blurb: 'The back wall terrace at a third of a g, where weddings stand at gilded rails over the whole Hollow at full noon, and Noon serves seven courses to forty seats bought at auction.',
  },
  'lovage-clearing': {
    name: 'the Fifth Clearing', sign: 'THE FIFTH CLEARING', area: 'lovage-clearing', kind: 'hall', sub: 'line deck 213 · Ring Five',
    blurb: 'Where every lot the Ring sold yesterday is checked again by hand overnight, round a map of the Hollow at one to a hundred laid in brass and enamel on the floor.',
  },
  'lovage-plots': {
    name: 'the Plot Lawn', sign: 'THE PLOT LAWN', area: 'hollow', kind: 'lawn', sub: 'the Hollow · plots twelve metres square',
    blurb: 'The lawn round the lake in plots twelve metres square, each with a numbered brass post, sold by the hour: dawn 3, first noon 9, last noon 12, dusk 4.',
  },
  'lovage-rotunda': {
    name: 'the Rotunda', sign: 'THE ROTUNDA', area: 'hollow', kind: 'pavilion', sub: 'the Hollow · the island in the lake',
    blurb: 'A round pavilion under a gilded dome on its island, with a tea counter. Free to stand in for ten minutes, the clerk says.',
  },
  // the home block and the places of the story (section 8)
  'lovage-guestrooms': {
    name: 'the Guest Rooms', sign: 'GUEST ROOMS', area: 'city', kind: 'inn', sub: 'Weighpost · two terraces over the court',
    blurb: 'The inn the drum keeps near the rings, paid from the rents: two terraces of rooms over Weighpost Court. Yours is deck 18, room 14.',
  },
  'lovage-crock': {
    name: 'the Crock', sign: 'THE CROCK', area: 'city', kind: 'shop', sub: 'Crate Steps · by the Ring Two lifts',
    blurb: 'The bakery at the lift lobby whose four-century starter is registered with the strain library. Shift crews eat the country loaf standing at the counter.',
  },
};

// ---- the things found (section 10). place is a place id above.
export const DISCOVERIES = {
  'money-lives-up': { title: 'Money lives up', text: 'Lovage auctions its High decks, so the lobbies get grander as you climb. Up is small: about 30 million of 200 million live on the High decks.', where: 'Lamplight Rise', place: 'lovage-rise', hint: 'Climb all twelve decks.' },
  'spirit-tax': { title: 'Why spirit is taxed', text: 'The food plants run on methanol, about 0.8 kg a head a day, a dozen lethal doses each, so spirit can be cut with feedstock that blinds. Lovage taxes gin 17.00 a bottle and licenses every cellar.', where: 'a Duty Room', place: 'lovage-duty', hint: 'Read the card the guest desk gave you.' },
  'short-night': { title: 'A short night', text: "The Spindle's middle opens only while the line is dim: 22:35 to 05:25 in Lovage, under seven hours, against thirteen in a six-hour drum.", where: 'the petition table', place: 'city-court', hint: 'Sign or don’t.' },
  'fall-line': { title: 'The fall line', text: 'A crumb let go 44 m up at the top of Lamplight Rise falls 3.85 s and lands 6.6 m anti.', where: "the Rise's brass line", place: 'lovage-rise', hint: 'Drop something from the top.' },
  'hand-anti': { title: 'A hand anti', text: "The week's lemon on Farthing Walk falls 0.84 s from the pole and lands 10.5 cm anti, so the catcher stands a hand anti.", where: 'Farthing Walk on a Tuesday', place: 'lovage-lemon', hint: 'Hold the basket.' },
  'tree-87': { title: 'Eighty-seven kays on a tree', text: 'About 360 people keep their homes at 200 lux and spend the 0.24 kays a head a day it saves on one lemon tree lit like noon.', where: 'Farthing Walk', place: 'lovage-lemon', hint: 'Ask the man at the passage.' },
  'reel-walks': { title: 'The reel walks', text: 'A leap of 2.3 m/s at a third of a g rises 0.8 m, stays up 1.4 s and lands 8.7 cm spinward, so the reel goes round the terrace.', where: 'the Third', place: 'lovage-noon', hint: 'Dance a dozen leaps.' },
  'apple-star': { title: 'The only star', text: 'Lovage keeps no Windows. At a wedding the officiant cuts an apple crosswise, and its star of seeds is the only star most of Lovage will see.', where: 'the Third at six', place: 'lovage-noon', hint: 'Clap when it is cut.' },
  'shoe-a-bottle': { title: 'A shoe a bottle', text: 'Gin costs 2.80 a bottle in Sorrel and 19.80 here; four people died last year of spirit cut with methanol.', where: 'a Licensed Cellar or a Duty Room', place: 'lovage-cellar', hint: 'Read the slate.' },
  'clerk-rule': { title: 'A clerk does not bid', text: "The ~214,000 clerks, callers and chalkers who run Lovage's auctions may not bid at any of them while in post.", where: 'the Fifth Clearing', place: 'lovage-clearing', hint: 'Ask a clerk what they would buy.' },
  'rights-for-sale': { title: 'Rights for sale', text: 'A third child in Lovage is a bought birth right; about 1,790 change hands a week, last at 26,400 kays.', where: 'the Rents Board', place: 'station', hint: 'Read the bottom line.' },
  'plumb-not-true': { title: 'Plumb but not true', text: "The chain of globes down Lamplight Rise hangs straight down the well, yet a crumb let go beside it at the top lands 6.6 m anti of the chain's foot: the crumb keeps the slower speed of the top while the floor beneath runs faster.", where: 'Lamplight Rise', place: 'lovage-rise', hint: 'Compare the chain with the fall line.' },
  'off-the-list': { title: 'Off the list', text: 'A flat nobody bids for goes at the reserve, which is nothing, to whoever has waited longest. Most dim Low-deck flats came that way.', where: 'the Dims', place: 'lovage-lemon', hint: 'Ask anyone on Farthing Walk how they got their door.' },
  'map-curves': { title: 'The map that curves', text: 'The Hollow at one to a hundred, laid 94 m spinward on line deck 213, stands 2.1 m up at its far end.', where: 'the Fifth Clearing', place: 'lovage-clearing', hint: 'Stand on the rotunda and look along it.' },
  'floor-takes-more': { title: 'The floor takes more up high', text: 'A 9 m lob along the axis lands about 21 cm spinward on deck 31, 27 on deck 200, 31 on deck 340.', where: 'any boules lane', place: 'city-court', hint: 'Read the slate.' },
  'kept-not-lent': { title: 'Kept, not lent', text: 'A Keeping House lends half the new price of whatever you leave with it, charges no interest, and asks a hundredth of a kay a kilo a week for the shelf.', where: 'a Keeping House', place: 'lovage-keeping', hint: "Read the counter's slate." },
  'sweet-broth': { title: 'Sweet broth', text: "Every station counter on Herb Row keeps a free cup of broth: Sorrel's peppery, Chervil's with a sprig, Lovage's sweet.", where: 'Station Ring Two', place: 'station', hint: 'Drink it on the platform.' },
  'crock-starter': { title: 'Four centuries of starter', text: "The Crock's sourdough, which Chervil's halls serve and say they make, is registered with the strain library: an heirloom and a file.", where: 'the Crock', place: 'lovage-crock', hint: 'Eat standing.' },
  'the-question': { title: 'The Question', text: 'Every twelve years Lovage votes on allotting the High decks by age as Sorrel does. Last time: auction 59, allot 34, blank 7.', where: 'any Rota block', place: 'lovage-turnroom', hint: 'Read the lobby slate.' },
  'rents-in-out': { title: 'Rents in, rents out', text: "Yesterday the auctions took 60,000,000 kays and spent the same, 0.30 a head each way; 0.22 of it bought the noon's extra six hours, about 33 W a head of sunline against about 24 W for a six-hour noon.", where: 'the Rents Board', place: 'station', hint: 'It turns at six.' },
  'birthday-cucumber': { title: 'A cucumber on your birthday', text: 'The Glasshouse, which rents its strips of the Hollow, gives every Low-deck child a cucumber on their birthday, so a birthday table at a Low-deck Common has a cucumber at every place.', where: 'any Common on a birthday', place: 'lovage-common', hint: 'Sing.' },
  'unsold-strip': { title: 'The Unsold Strip', text: 'One strip of the Hollow has failed to meet its reserve for 31 years and gone to meadow. It is the one place on the floor nobody pays for.', where: 'strip 37, at the front edge', place: 'hollow', hint: 'Look for long grass among the glasshouses.' },
  'hollow-drop': { title: 'A drop in the Hollow', text: 'A cup let go 1 m up at half a g falls 0.64 s and lands 2.4 cm anti; at the rim, 0.45 s and 1.7 cm.', where: "the rotunda's rail", place: 'lovage-rotunda', hint: 'Let go of your cup.' },
  'sofa-seen': { title: 'A sofa meant to be seen', text: 'A new sofa is 40 kg and 1,000 kays; 22 relatives pooling for a year give 45.5 each, and it stands a week in the Showing Room.', where: 'a Showing Room', place: 'lovage-showing', hint: 'Read the card.' },
};

// ---- customs for the journal (section 10, and Lovage's own way of the shared ones)
export const CUSTOMS = [
  { term: 'Guest-right', text: 'Lovage keeps the compact but has no Margin, so guests sleep in inns the drum keeps near the station rings, paid from the rents, and eat free at any block’s Common. The Hollow is at auction like everything, but a guest gets one dawn plot on the house.' },
  { term: 'Bid jointly', text: 'Wedding parties and families may pool one bid for a Hollow hour, and the clerk’s slate always says so. It is the commonest gift in Lovage, and nobody asks who put in what.' },
  { term: 'An hour for a present', text: 'A Hollow plot given for a birthday or a wedding, the post-tag in an envelope. The holder spends it lying down, which is what it is for.' },
  { term: 'Off the list', text: 'A flat or place nobody bids for goes at the reserve, which is nothing, to whoever has waited longest. Most of the dim Low-deck flats came that way, and the people in them say so without a blush, mostly.' },
  { term: "The Clerks' Rule", text: 'Nobody who runs an auction may bid at one while in post, nor through a cousin, nor in a joke. The clerks have kept it for 900 years and keep it themselves.' },
  { term: 'The apple star', text: 'At a wedding the officiant cuts an orchard apple crosswise at full noon and holds up the star of seeds. Everyone claps; it is the only star most of Lovage will see.' },
  { term: 'The Showing', text: 'A big gift, usually a sofa bought by twenty-odd relatives pooling for a year, stands for a week in a Showing Room with a card naming the side it came from. You say it is lovely, and you do not sit on it.' },
  { term: 'Gone up', text: 'Lovage for having done well, because money lives up the decks. It is said kindly of other people and never of yourself.' },
  { term: 'Two bottles', text: 'A visitor may bring two bottles of spirit duty free. Sorrelers bring gin and are greeted with mock dread at the Gate.' },
  { term: 'The lemon draw', text: 'A Low-deck street with a lit tree draws each week for whose the ripe fruit is, and names stay on the slate when people move away. The picker hooks it down and somebody stands a hand anti with the basket.' },
  { term: 'Lost to the floor', text: 'Boules is played along the axis, because a lob across it drifts spinward. An end lost to drift is chalked "lost to the floor", never to spin, and old slates show "spin" crossed out.' },
  { term: 'The kept chair', text: 'A street keeps a neighbour’s chair at its evening gatherings after they move up or die, and only the person the street chooses sits in it. Farthing Walk keeps three.' },
  { term: 'Lovely', text: 'What the Gate says about anything alive in a bag, and what you say at a Showing. It is the one word in Lovage that never starts an argument.' },
  { term: 'The rents', text: 'Lovage auctions its Hollow, its High decks and its places, and spends the rents on a bigger commons instead of returning them: the long noon, longer-lit courts, the Friday dish, the guest inns. The Rents Board at every station ring shows yesterday’s in and out.' },
  { term: 'The Allotment Question', text: 'Every twelve years Lovage votes on whether to allot the High decks and the Hollow by age, as Sorrel does. Last time, nine years ago: auction 59, allot 34, blank 7.' },
  { term: 'Eight to eight', text: 'The Hollow holds full noon for twelve hours, from eight to eight, about 33 W a head of sunline against 24 for a six-hour noon. The price is a short night: the Spindle opens for under seven hours.' },
];

// ---- loading-screen lines (section 10, and how to play)
export const TIPS = [
  'In Lovage money lives up, and up is small: about thirty million people of two hundred.',
  'Stand a hand anti of anything falling.',
  'The Common is free in every block. On Fridays it is good.',
  'The Rents Board turns at six. Read it on your way out.',
  'Two bottles duty free. Declare them at the Gate.',
  'The broth on Herb Row comes peppery, with a sprig, or sweet. You are in sweet.',
  'Boules goes along the axis. Across it, the floor takes your end.',
  'Clap when the apple is cut.',
  'If it smells sweet and you did not buy it from a cellar, pour it away.',
  'Nobody in Lovage asks what you paid. Everybody knows roughly.',
  'Shift crews eat breakfast at noon. Do not tell them about the noon.',
  'A Hollow plot is twelve metres square: six at a squeeze, and off by the hour.',
  'Home lamps come up at six and fade at eleven. The Hollow holds full noon from eight to eight.',
  'Lovage lights its homes at three hundred lux. Two hundred, it calls dim.',
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'E to use things and talk to people. Somebody will tell you what they paid for their plot.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'Out is down. The middle is up.',
  'An hour of somebody’s time costs about three kays in Lovage, Sorrel’s price, and people here work longer for it.',
  'New things cost about 25 kays a kilogram. A new sofa is a thousand, which is why twenty-two relatives buy it.',
];

// ---- things the player is given (section 8 and the story)
export const ITEMS = {
  'lovage-key': { name: 'Room key', desc: 'A brass tag stamped Guest Rooms · Weighpost · 18 · 14, polished by a great many guests.', icon: 'key' },
  'common-card': { name: 'Common card', desc: '"Guest. Any block. Sit anywhere." Shown at a Common, it gets you a seat and a lidded bowl, which you would have got anyway.', icon: 'chit' },
  'dawn-chit': { name: 'Dawn-plot chit', desc: 'On the drum: the Plot Lawn, row 31, plot 12, the third morning, 05:00 to 08:00. "Lie on it till eight."', icon: 'chit' },
  'methanol-card': { name: 'Methanol card', desc: 'METHANOL KILLS. If it smells sweet and you did not buy it from a licensed cellar, pour it away. Test strips free at any Duty Room.', icon: 'chit' },
  'lovage-map': { name: 'Paper map of Lovage', desc: "Lamplight Rise, Farthing Walk and the Third marked by the guest desk, and the Crock's counter circled twice.", icon: 'map' },
  'country-loaf': { name: "The Crock's country loaf", desc: 'A loaf from a four-century starter, 1.10 at the counter. Eat it standing.', icon: 'bread' },
  'walk-lemon': { name: "Farthing Walk's lemon", desc: "This week's lemon from the lit tree, drawn for Halima, deck 307. Caught a hand anti, still warm from the lamps.", icon: 'lemon' },
  'rail-token': { name: 'Rail seven token', desc: 'A brass token for rail 7 on the Third: Vass and Achterberg, six o’clock. "If anyone asks, you\'re the Walk\'s."', icon: 'token' },
  'gift-slip': { name: 'A ribboned plot slip', desc: 'A Hollow hour in an envelope tied with celadon ribbon. A plot is a present.', icon: 'chit' },
};

// ---- the named people (section 9). home and work are place ids above; they appear only where those places are built
// (the landmarks and the home block), and the story's builder gives their hours in the profile's castDays.
export const CAST = {
  mags: {
    name: 'Mags Okonjo', short: 'Mags', age: 74, role: 'keeps the slate on Farthing Walk',
    line: 'Keeps the lemon draw and the boules slate on Farthing Walk. Has never bid for anything, is for the lamp and against the petition.',
    look: { build: 'broad', height: 1.62, skin: '#8D5A3B', hair: '#D8D4CC', hairStyle: 'cropped', top: '#6E5034', lining: '#c8a878', bottom: '#4F6B3F', garment: 'skirt', accent: 'spectacles' },
    voice: { pitch: 0.95, speed: 0.95, timbre: 'warm' },
    home: 'lovage-lemon', work: 'lovage-lemon',
    idle: 'Two hundred lux. Lovage calls it dim. We call it Tuesday.',
  },
  corin: {
    name: 'Corin Vass', short: 'Corin', age: 47, role: 'night clerk at the Fifth Clearing',
    line: 'Thirty-one years a clerk, and never once bought an hour of the Hollow. His daughter Lys marries on the Third tonight, and by his trade his side can give her nothing from the sale.',
    look: { build: 'medium', height: 1.80, skin: '#E3C3A8', hair: '#3B2A20', hairStyle: 'tied', top: '#4F6B3F', lining: '#C9A24A', bottom: '#1E2A2B', garment: 'long', accent: 'satchel' },
    voice: { pitch: 0.92, speed: 1.0, timbre: 'dry' },
    home: null, work: 'lovage-clearing', from: 'Coin Yard',
    idle: 'A clerk does not bid. Not by a cousin, not by a friend, not in a joke.',
  },
  halima: {
    name: 'Halima Oyelaran', short: 'Halima', age: 88, role: 'lives behind the dark garden door',
    line: 'Born at number nine, Farthing Walk; made lamps for sixty years and went up. Four years ago she turned her garden off for a three-kay dawn plot every morning.',
    look: { build: 'elder', height: 1.55, skin: '#5C3A28', hair: '#F2F0EA', hairStyle: 'bun', top: '#F6F2E6', lining: '#D9502E', bottom: '#1E2A2B', garment: 'long', accent: 'cane' },
    voice: { pitch: 1.08, speed: 0.9, timbre: 'clear' },
    home: 'lovage-rise', work: 'lovage-plots',
    idle: 'Money lives up, they say. Mostly it lives on the stair, out of breath.',
  },
  sefa: {
    name: 'Sefa Lindqvist', short: 'Sefa', age: 33, role: 'spar fitter on the sunline',
    line: 'Fits the sunline at the axis every night and has never stood in the noon. Sleeps by day in the room next to yours, and keeps the Longer Night petition table in Weighpost Court.',
    look: { build: 'medium', height: 1.70, skin: '#C68E64', hair: '#1C1A18', hairStyle: 'short', top: '#3A4A52', lining: '#D9502E', bottom: '#3A4A52', garment: 'none', accent: 'kerchief' },
    voice: { pitch: 1.0, speed: 1.08, timbre: 'gravel' },
    home: 'lovage-guestrooms', work: 'lovage-crock',
    idle: "I'm not against the noon. I'm against hearing about it at breakfast. My breakfast's at noon.",
  },
  perry: {
    name: 'Perry Achterberg', short: 'Perry', age: 36, role: 'keeps Hours, Bought and Sold',
    line: 'Resells Hollow plots from his shop on Highmarket, off the Rise. For the auction, cheerfully; the groom is his cousin, and the sofa is from his side.',
    look: { build: 'medium', height: 1.84, skin: '#F1D5BE', hair: '#D7B56D', hairStyle: 'short', top: '#1E2A2B', lining: '#E8C35A', bottom: '#FAF8F2', garment: 'long', accent: 'kerchief' },
    voice: { pitch: 1.02, speed: 1.1, timbre: 'bright' },
    home: null, work: 'lovage-rise', from: 'Highmarket',
    idle: "A plot's a present. You give someone an hour with nothing to do in the best light on the Row.",
  },
};
