// Squall's centres: what is said, chalked and pinned in the Mill Room and the Long Bath (content/drums/squall.md,
// sections 3, 4, 5 and 10). Lines read in every block come in fours or more, chosen by the lot's seed. {braces} are filled
// by the builder: {dish} {Dish} {line} {minder} {first} {block} {avenue} {n} {name} {age} and the rest.

// ---------------------------------------------------------------------------------------------------------------
// The Mill Room
// ---------------------------------------------------------------------------------------------------------------
export const MINDER = [
  "Sit anywhere. It's the Mill. Nobody's keeping places.",
  'Lids on. Heliox takes the heat out of a bowl four times as fast as air.',
  "The robots cook. I tell them when they're wrong.",
  "You're the guest from the Lodge. Have some Nine, you look peaky.",
];
// what the minder adds, by region: four each
export const MINDER_REGION = {
  shore: [
    "Second sitting's at quarter past three, for the ones back from the lake. They come in warm and they eat cold.",
    "Sand stays at the door. There's a tray for it. The tray is always full.",
    "Hang the robe on the rail, not on the bench. The bench smells of the lake for a week.",
    'Have you been in yet? You will. Eat first.',
  ],
  walks: [
    'Breakfast from half past five. The walk starts at six, and nobody walks backwards on an empty stomach.',
    'Chalk your order on a slate and leave it face up. The robots read slates better than faces.',
    'No swell talk before the gong. That goes for the Mill as well as the walk.',
    'Arm guards off at the table, please. The benches have had enough of cord.',
  ],
  rows: [
    "The children's table is by the hatch, so the hatch gets the noise.",
    'Draw Day in forty-one days. Every table in this room has an entry in.',
    'High chairs are lent. Bring it back with the tray still on it.',
    'Eat your Nine. I say it forty times a meal and I mean it every time.',
  ],
  quays: [
    "Dinner's at half past six in the morning and breakfast is at half past four in the afternoon. Please stop asking which is which.",
    "Rice balls by the door, wrapped for the cab. Take two, the night's long.",
    'Half this block is asleep upstairs at noon. Put the lids down quietly.',
    'Morning. Or evening. Whichever it is for you.',
  ],
  plots: [
    "The seed library's on the back wall. Stamp your card. The stamp is under the trowel.",
    'Cress off the trays on the tables, as much as you like. It grows back once.',
    "The marrow in the jar was eleven point four kilograms. Its grower will tell you so himself.",
    'We keep the lamps low in here. The Plots pool their light for the beds.',
  ],
};
// sitting down after lifting a lid: nothing is made of it
export const SAT = [
  'The woman next to you moves her elbow without looking up from her bowl.',
  'A man across the table passes the Nine and goes back to what he was saying.',
  'Nobody asks who you are. Somebody pushes the jug your way.',
  'A child at the end of the bench watches you lift your lid, then lifts hers.',
  'Two people shuffle up the bench. One of them is still telling a story about a lift.',
];
export const LID_WALL = [
  'A lid for everyone in the block, each with a name scratched inside. Six say GUEST. Take one of those.',
  'A hook for every resident, in rows to the height of a tall arm, and a name scratched inside every lid.',
  'Rows of lids on brass hooks, glazed in whatever colour was in the kiln that week. Every one has a name inside.',
  'The lid wall: one lid a resident, a name scratched in each. Six at the end say GUEST in capitals.',
];
export const LID_WALL_MORE = [
  'When somebody dies their lid stays on the wall a year, then goes to the next child born in the block. Some of the lids are older than the names in them.',
  'The oldest lids have three names scratched in them, two of them crossed through. The minder says that is what a lid is for.',
  'A lid stays a year after its owner has gone, then goes to the next baby. The minder keeps the list in chalk on the end of the rack.',
  'Lids go round: a year on the wall after a death, then to the next child born. Nobody minds an old lid. Everybody minds a missing one.',
];
export const WAVE_LID = 'One lid has no name in it at all, only a drawing of a wave. The minder says it has been on the wall sixty years and nobody has taken it down.';
export const SHUT = [
  'The pass is shut. The robots are folded down behind the glass, and every lid is back on its hook.',
  'Shut for the night. The tables are wiped, the benches are square and there is a jug of water left on the end of each table.',
  'The Mill is dark but for one strip over the pass. A card on the glass says what time it opens.',
  'Nobody here. The lid washer is ticking as it cools. The wall is full.',
];
export const JUG = [
  'Water from the jug, cold enough. The cups are lidded too, out of habit.',
  'You pour a cup. Somebody holds out theirs without looking round, and you fill that as well.',
  'The jug is enamel, chipped at the lip, with a number painted on the base: 31. There are thirty-four jugs.',
  'Water, and a cup with a lid on a string, which keeps it from walking off.',
];
export const HATCH = [
  'The hatch to the court: laver buns go out of it two at a time, mostly to children, who are told two each and then ask.',
  'A shelf through the wall to the court. Bowls go out under lids and come back without them, which is how lids get lost.',
  'The hatch, with a ledge low enough for the under-tens. Somebody has chalked HATCH QUEUE: SMALLEST FIRST.',
  'Through the hatch you can see the court and the court can see the pass. A child is waiting with both hands out.',
];
export const ROBOTS = [
  'Two robot arms over the hotplates, behind the glass. One stirs; the other lifts lids and sets them down again, checking. A lid washer chunters beside them.',
  'The kitchen behind the glass is two arms, eight hotplates, a lid washer and a person with a cloth who is the minder. The arms do not look up.',
  'The robots cook on the 65 degree loop and sear on one plate at a time, because one side is all the power the block will spend.',
  'An arm turns from the plate to the pass, sets a lidded bowl down exactly, and turns back. It has done it since before anybody here was born.',
];
// the slate title and its small lines by region; {first}, {dish} filled in
export const SLATE = {
  shore: { title: 'Today', lines: ['{dish}', 'second sitting 15:15', 'dry hands at the door', 'guests: sit anywhere'] },
  walks: { title: 'From 05:30', lines: ['{dish}', 'orders on the slates', 'no swell talk before the gong', 'guests: sit anywhere'] },
  rows: { title: 'Today', lines: ['{dish}', 'children at the hatch first', 'eat your Nine', 'guests: sit anywhere'] },
  quays: { title: 'Two sittings', lines: ['{dish}', 'dinner 06:30 · breakfast 16:30', 'rice balls for the cab', 'guests: sit anywhere'] },
  plots: { title: 'Today', lines: ['{dish}', 'cress on the tables', 'seed swap Sunday', 'guests: sit anywhere'] },
};
// read the slate: the dish and one line more, by region
export const SLATE_READ = {
  shore: ['SECOND LUNCH 15:15 · cold green noodles, laver buns, the Nine · dry hands at the door.', 'First sitting at noon for the ones not going up, second at quarter past three for the ones coming down.', 'Under the dish somebody has chalked: SAND STAYS AT THE DOOR. Under that: WE KNOW.', 'Swell hour noon to three. The second sitting is cold on purpose: they come in warm from the lake.'],
  walks: ['Breakfast from 05:30. The gong at six. Orders on the slates, face up.', 'Under the dish: LONG WALK ELEVEN V. HAWSER LANE, THURSDAY. BRING A CUSHION.', 'Tea on from five. Nobody walks backwards on an empty stomach.', 'NO SWELL TALK BEFORE THE GONG. Under it: what about after. Under that: no.'],
  rows: ['Under the dish: TEODOR IS NINE TODAY. Birthday apple at his table, so everybody sees the star.', 'Children at the hatch first. Then the rest of us. Then the minder.', 'DRAW DAY IN 41 DAYS. Entries at the Register desk. Good luck to the Ferros, twenty-fourth year.', 'School concert Wednesday 18:30. The Mill shuts at the interval, because everyone is there.'],
  quays: ['Breakfast at half past four in the afternoon, as always. Dinner at six in the morning, as always.', 'Rice balls and cucumber pickle for the cab, by the door, wrapped. Take two.', 'Night crew first at half past six. Day crew please let them sit.', 'Market in the court 06:00 to 11:00. Sea lettuce, laver, Gloaming\'s toasted starch, Kittiwake cord ends.'],
  plots: ['Tomato day Thursday: one lamp tomato cut in eight for each table, a gift from the plots, with a card to sign.', 'Seed swap at the Mill, Sunday. Bring seed. Take seed. Do not take the seed librarian.', 'Cress for the march: 4,000 sandwiches, both sides. Trays back by Wednesday, washed.', 'Lamps low after eight. The light is in the beds where it belongs.'],
};
// the region's own thing at the door or the far wall
export const BOARDS = ['THE SLOW ONE', "AINO'S", 'NINTH TRY', 'GRAN', 'NOT YOURS', 'ELEVEN', 'THE PLANK', 'DEEP END', 'SETSIDE', 'STILL LEARNING', 'YELLOW', 'BORROWED'];
export const RACK = [
  'Boards stood in the rack by the door, names painted on the decks: {names}. A card: SAND STAYS AT THE DOOR.',
  'The rack by the door holds the boards of people eating: {names}. Each has its owner\'s robe on the hook above.',
  'Boards in the wall rack, still dripping a little: {names}. A towel rail, a tray for sandy shoes.',
  'A rack of boards by the door, decks out so the names show: {names}. One has a ding taped over with a note: BACK BY THREE.',
];
export const OLD_BOARD = [
  'High on the wall, the block\'s oldest board: 214 years old, eleven riders, four decks. It is not ridden now. It is dusted.',
  'Over the pass hangs a board with four decks laid one over another. A plate: ELEVEN RIDERS · OURS.',
  'A board on two brackets above the rack. Its plate gives its age, 214, and the names of its eleven riders, the last in fresh paint.',
  'The block keeps its oldest board on the wall. Children are lifted to touch the tail. Nobody says why.',
];
export const ORDERS = [
  'A slate on the table: JOOK · NO LAVER · BAY 3. Face up, as the minder asks.',
  'An order slate: TWO BUNS · ONE NINE · FOR RASA\'S APPRENTICE WHO FORGOT. Underlined twice.',
  'A slate, chalked: BROTH, THEN TEA, THEN THE WALK. Another, face down, is somebody\'s private business.',
  'An order slate with the turns counted down the side in fours: somebody counting while they waited.',
];
export const GONG_PLATE = [
  'NO SWELL TALK BEFORE THE GONG. Signed, the Walk. Under it: What about after. Under that: No.',
  'A plate by the gong: STRUCK AT SIX AND AT FOUR. NOT BY CHILDREN. NOT BY GUESTS. NOT BY THE MINDER, EITHER.',
  'The gong is the walk\'s, lent to the Mill for breakfast. It has a dent from the year somebody struck it with a fid.',
  'NO SWELL TALK BEFORE THE GONG. Somebody has chalked a small wave under it and somebody else has rubbed it out.',
];
export const DRAW = [
  'DRAW DAY IN {draw} DAYS. Entries close at the Register desk. Good luck to the Ferros, twenty-fourth year.',
  'The draw board: this block\'s households have entered 5,140 times between them and won 61, and every win is on the wall.',
  'DRAW DAY IN {draw} DAYS. Under it, smaller: Next year\'s draw is what we call losing. We say it kindly.',
  'Draw Day counted down in chalk, a stroke a day, and a list of names who entered and the years: twenty-four, nineteen, eleven, one.',
];
export const CARDS = [
  'School cards pinned in a row: a lake with too many crests, a board, a marrow with spectacles.',
  'A card in crayon: THE MILL BY INES, 8. The robots have faces in it. They do not, in life.',
  'Children\'s cards for the school count, which does not count: SWELL, SWELL, FLAT, SWELL, BOTH.',
  'A card: I WENT IN AT MY FIRST SET AND IT WAS COLD. Under it, a drawing of a very large wave and a very small person.',
];
export const CLOCK = [
  'A big clock over the pass with two sittings marked in coral: half past six and half past four. Nobody here uses morning or evening.',
  'The sittings clock: two coral marks at 06:30 and 16:30. A card beneath: HOW WAS YOUR DAY IS GOOD MANNERS AT EITHER.',
  'The clock has two hands and two coral marks, and somebody has written DINNER by the one at half past six.',
  'Two sittings: dinner at 06:30 for the night crews coming off, breakfast at 16:30 for the night crews going on.',
];
export const RICE = [
  'Rice balls and cucumber pickle, wrapped for the cab. You take one. It is still warm under the wrap.',
  'A basket by the door: rice balls for the night crews to eat on the way. A card: TWO EACH. THE NIGHT IS LONG.',
  'You take a rice ball. A woman in deep blue overalls takes three and says one is for Kofi, who forgot.',
  'Wrapped rice balls for the cab, and a sign that nobody has to pay for them, because it is the Mill.',
];
export const SEEDS = [
  'Drawers floor to ceiling, each with a hand-lettered label: RUNNER, BROAD, SWEET PEA, CRESS (FAST), CRESS (SLOW), NOON BEANS.',
  'The seed library: two hundred drawers, a stamp under the trowel, a card for each household. Runner beans are out, sweet peas are in.',
  'Seed drawers labelled in five hands over a hundred years. One reads NOON BEANS, and the beans in it are real.',
  'You open a drawer. Paper twists of seed, each with a plot number and a date. A card on top says STAMP YOUR CARD.',
];
export const MARROW = [
  'A marrow in a jar of brine on the shelf: 11.4 kilograms when it was cut. A label gives the grower and says AGAIN.',
  'The block\'s marrow, kept in a jar in the hall. It has been weighed twice and the grower is unbearable.',
  'A great jar with a pale marrow folded inside. The label says PLOTS LEAGUE · BIGGEST · 11.4 KG.',
  'The marrow in the jar. Someone has drawn spectacles on the glass at the height of its top end.',
];

// the rota of regulars who run the room (the block board of the Mill)
export const ROTA = ['lids', 'jugs', 'wiping', 'the hatch', 'benches', 'the Nine'];

// ---------------------------------------------------------------------------------------------------------------
// The Long Bath
// ---------------------------------------------------------------------------------------------------------------
export const KEEPER = [
  'Ears under. You can hear the pumps.',
  'A degree cold at the anti end. It always has been.',
  'Two hundred lengths is a good morning. Two is a good morning too.',
  'Robe on before the broth, please.',
];
export const KEEPER_MORE = [
  "The Mill table's out in the court here, served from the hatch. Lift a lid out there, then come and swim it off.",
  'Children at four. Floats on the left, parents on the bench, nerves anywhere you like.',
  'Float hour is six to seven. No lengths, no talking, ears under.',
  "Stand up slowly when you get out. Your legs will think they're still in the water.",
  "We don't hate the waves. We'd like one hour when the lake lies still. Here it always does.",
];
export const CLUBS = ['{BLOCK} SWIMMING CLUB', '{AVENUE} LENGTHS', '{BLOCK} OPEN WATER', 'THE {BLOCK} FLOATERS AND SWIMMERS'];
export const FLOAT_CARD = 'FLOAT HOUR 06:00 TO 07:00 · no lengths · no talking · ears under.';
export const LENGTHS_READ = [
  'Lengths this week, chalked by the club counter: {name}, {age}, {n}. Club total {total}.',
  'The lengths slate: most this week {name}, {age}, with {n}. The club {total}, and every one counted.',
  'LENGTHS THIS WEEK · {name}, {age}, {n} · club total {total}. Under it: the trick is not counting.',
  'Most lengths: {name}, {age}, {n}. Club total {total}. A dispute in small chalk: I MAKE IT ONE MORE.',
];
export const PLATE_ROUND = 'HEAVY LENGTH →';
export const PLATE_ROUND_READ = [
  'HEAVY LENGTH, and an arrow pointing spinward. A swimmer going that way round the drum weighs {pct}% more at a length\'s pace on this deck.',
  'The plate points spinward: the heavy length. Swim the other way and you are {pct}% lighter, near enough. The water lifts you the same both ways.',
  'HEAVY LENGTH →. Somebody has scratched the sum under it in small figures: 2u over V, {pct} in a hundred.',
  'HEAVY LENGTH, spinward. The bath runs round the drum here, so one length is uphill for your weight and the other is down.',
];
export const PLATE_AXIS = 'BOTH WAYS FAIR';
export const PLATE_AXIS_READ = [
  'BOTH WAYS FAIR · this bath runs along the axis. A Long Bath that runs round the drum has a heavy length, and a plate to say so.',
  'BOTH WAYS FAIR. The lanes run front to back, so neither end weighs more. The club swims here when it wants an honest time.',
  'A plate: ALONG THE AXIS · THE LANES ARE FAIR. Someone has added: unlike the lake.',
  'BOTH WAYS FAIR. In a bath that runs round the drum you would sit lower going spinward. Not here.',
];
export const SWIM_ROUND = [
  'Going spinward you sit a little lower in the water. Coming back, a little higher. The plate says by how much: {pct} in a hundred, at a length\'s pace.',
  'Spinward, the water seems to hold you less: you are {pct}% heavier going that way round. Anti, you ride up. Your arms notice before you do.',
  'The heavy length out, the light one back. It is {pct} in a hundred at this deck, which is enough to feel and not enough to complain about.',
  'You count the tiles going spinward and they pass more slowly. The light length back is easier. Nobody says so, but everybody swims it faster.',
];
export const SWIM_AXIS = [
  'Front to back and back again: the lanes run along the axis, and both ways are the same. Fair lengths, the club calls them.',
  'Along the axis there is no heavy length. You swim it up and back and it is only your arms that tire.',
  'The far wall, the near wall, and the slow count of tiles between. Fair both ways.',
  'Lengths along the axis. Somebody in the next lane is counting aloud, and loses count, and starts again.',
];
export const OUT = [
  'Stand up slowly. Your legs think they are still in the water.',
  'You climb out at the steps and stand up slowly, the way everybody here does.',
  'Out at the steps. The keeper says stand up slowly without looking round, as she says to everyone.',
  'Your weight comes back all at once on the steps. Stand up slowly, as they say.',
];
export const FLOAT = [
  'Ears under. The talk goes, the splashes go, and what is left is the pumps, a long way off, and your own breathing.',
  'You lie back in the warm shallow water behind the low wall. Ears under. The ceiling is very still.',
  'Floating, ears under: the room goes quiet as a held breath. Somewhere under the floor the pumps turn over.',
  'The float bay is a metre deep and dim. Ears under, and the drum goes away for a while.',
];
export const ROBES = [
  'A robe and a towel from the robe bay, free with the towel chit from the Lodge desk.',
  'Robes on pegs in four sizes, towels folded on a slatted shelf. The keeper looks at your chit and nods.',
  'You take a robe, fog grey, mended at the cuff in sea-glass thread, and a towel that has been washed a thousand times.',
  'Robes and towels. A card: BRING THEM BACK WET. NOT DAMP. WET.',
];
export const ROBES_PAY = 'Robes 0.2 and towels 0.1, or free with a towel chit from the Lodge. You pay for both.';
export const BROTH = [
  "A cup of broth with sea lettuce, under a lid, from the Mill table's pot in the court. Free, like the table.",
  'Broth through the hatch, green and salty. The keeper of the hatch says robe on first, and means it.',
  'A lidded cup of broth. Two old swimmers on the bench raise theirs at you, which is as much as anybody says.',
  'The hatch pours you broth from the court\'s pot. It is gone by one, they say, but here it lasts till the lessons.',
];
export const SHUT_BATH = [
  'The bath is shut. The water lies flat under one lamp, and the keeper\'s long hook is back on its brackets.',
  'Closed for the night. The lane ropes are coiled on the deck and the water does not move at all.',
  'Nobody in. The surface is so still you can read the lane lines on the bottom.',
  'Shut. A card on the robe bay: FLOAT HOUR 06:00. The pumps are still turning.',
];
