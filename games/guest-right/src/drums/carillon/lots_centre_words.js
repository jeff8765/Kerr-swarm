// Carillon's centres: the words (content/drums/carillon.md, sections 3, 4, 5 and 10). {dish} {line} {Dish} {first}
// {block} {hall} {weekday} {colours} {n} and the like are filled by the builders. No dashes as punctuation.

// The answer slates: one side chalks a line, the other answers, all evening (section 5, the facing hall).
export const SLATES = {
  any: [
    ['Who took the big ladle', 'Nobody. It took itself.'],
    ['Ninth in the league', 'Ninth is a place.'],
    ['Basses short again', 'Bring a friend with a chest.'],
    ['Lid 212 is missing', 'Found under the step. It was sulking.'],
    ['Who sang flat on Tuesday', 'All of us, together. That is what a choir is for.'],
    ['More pepper', 'There is no more pepper. There is more broth.'],
    ['The stair lamp flickers', 'So does the fourth terrace.'],
    ['Thank you for the round', 'Sing it back next week, then.'],
    ['Whose shoe is this', 'Somebody small with a primrose coat. It is by the lid wall.'],
    ['Is the far stall warmer', 'The far stall has the court. The court is warmer.'],
    ['Who left the gloves', 'A ringer. Felt palms. Back for them on Thursday.'],
    ['The trolley squeaks', 'The trolley has opinions. The oil is on the shelf.'],
    ['Somebody hum the bass line', 'Somebody always does. Nobody asked.'],
    ['Answer due at seventeen past three', 'I will hear it in the morning like a sensible person.'],
    ['Ringers in', 'Everyone else, a stall down. They eat for twelve.'],
    ['Who is cutting the custard tart', 'Whoever has the steadiest hands and the least shame.'],
  ],
  felt: [
    ['Quiet hall', 'Talk to your bay.'],
    ['Who is asleep on four', 'Night shift. Night shift is always on four.'],
    ['Bay three is loud', 'Bay three is two people laughing. Let them.'],
    ['Nine o’clock', 'Thirty-nine in a hundred is most of a deck.'],
    ['Lost: one ear plug, left, grey', 'The right one misses it.'],
    ['Lower, please', 'This is lower.'],
    ['Reading aloud on Thursday', 'Softly. That is the whole point.'],
    ['Felt down for washing on the twelfth', 'Two loud days. We are sorry in advance.'],
  ],
  ringside: [
    ['Night stew from midnight', 'Free to the shift, free to guests, one fifty to the rest of you.'],
    ['Who heard the answer', 'The lamp-night shift, eleven inn guests and a man from the Gate.'],
    ['Morning', 'It is half past two. It is still my morning.'],
    ['Cab berth four', 'Mended again. It was the latch. It is always the latch.'],
    ['Choirs', 'Never once been awake for one.'],
    ['Pot left on the counter again', 'Washed it nine times. It is ours now.'],
  ],
  lending: [
    ['The big pot is out till Friday', 'It is always out till Friday. Somebody is having a very long naming.'],
    ['Spinball at half past three', 'Anti throwers wanted, which is everyone under ten.'],
    ['Our choir is not very good', 'Nobody’s choir is very good on a Tuesday.'],
    ['Ladder back, please', 'Which ladder. There are four and they are all out.'],
    ['Wash night', 'Sing on wash night. Nobody hears you over the drums.'],
    ['Who did the sums in the lost satchel', 'Somebody who needs the satchel back. And the sums.'],
  ],
};

// The cook, first time: "Today it is <dish>. <line>" (section 4), in each region's voice.
export const ASK = {
  peal: [
    'Guest. Good. Sit on the far side, it looks into the court. Today it is {dish}. {line}',
    'You will be asked what part you sing. "None" is an answer. Today it is {dish}. {line}',
    'Ringers first on a Thursday, guests any day of the week. Today it is {dish}. {line}',
    'Find a space on the step side; somebody will pass you a lid. Today it is {dish}. {line}',
  ],
  felt: [
    'Softly, please. There are day sleepers over the court. Today it is {dish}. {line}',
    'Take any bay with a space in it. Today it is {dish}. {line}',
    'We do not do the round in here. We do supper. Today it is {dish}. {line}',
    'Sit in a bay of twelve and you will know eleven people by the pudding. Today it is {dish}. {line}',
  ],
  ringside: [
    'Sit at the counter or in the stalls, whichever is awake. Today it is {dish}. {line}',
    'On shift or off, it is all one to me: you are a guest. Today it is {dish}. {line}',
    'Stools at the counter, all hours. Today it is {dish}. {line}',
    'Plugs on the hook by the door if you are sleeping after. Today it is {dish}. {line}',
  ],
  lending: [
    'Lids to the left hatch, loans to the right, and you to a seat. Today it is {dish}. {line}',
    'Guest. Sit in the far stall, it gets the court. Today it is {dish}. {line}',
    'Mind the man with the ladder. Today it is {dish}. {line}',
    'Supper first, borrowing after. Today it is {dish}. {line}',
  ],
};
export const GUEST = [
  'Free on guest-right. The lid stays on until it reaches you.',
  'A guest eats free at any hall in the drum. Lid on: in this air it is cold before you have said thank you.',
  'Free on guest-right. The lid goes back on its peg after, the number is on the rim.',
  'Guests eat free. Everybody else pays one fifty, and nobody minds.',
];
export const AGAIN = [
  'Back again. Sit where you like. The slates will find you.',
  'Seconds are free to guests and to anyone who pushed a trolley.',
  'Still hungry? Good. Lid on.',
  'You came back. The hall noticed.',
];
// ringside, from midnight to six
export const STEW = [
  'Night stew, barley and pepper. Free to the shift, free on guest-right, one fifty to anyone else who is up.',
  'Night stew. You are a guest, so it is free, and you are up, so you are nearly the shift.',
  'Stew from midnight. The day sleepers get it at six as breakfast and call it supper.',
  'Pull up a stool. Night stew is the only thing on, and it is enough.',
];
export const STEW_SHUT = ['The counter is open all hours. The stalls are not. Come round to the counter.'];

// The block's choir: its two colours (registered at the block office; no two on a deck match).
export const COLOURS = [
  ['plum and cream', '#4a2b4e', '#e8dfcb'], ['indigo and bronze', '#2f3b68', '#b07a3e'], ['charcoal and primrose', '#3a393f', '#e2ce6d'],
  ['slate and rose', '#50627a', '#c79891'], ['violet and pewter', '#8e7ac6', '#9ba2a7'], ['umber and gold', '#6e5a48', '#e0ac6c'],
  ['cream and ink', '#e8dfcb', '#2b1838'], ['rose and charcoal', '#c79891', '#3a393f'], ['primrose and slate', '#e2ce6d', '#50627a'],
];
export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const STEP = [
  'Choir night: {weekday}, 18:30. Lids stay on until the round ends.',
  'The {block} choir, {n} voices, in {colours}. Sashes on the hooks by the step on {weekday}s.',
];
export const STEP_OFF = [
  'Tonight is not the choir’s night. {weekday} is. The step is for children until then.',
  'The step is empty but for a music stand and a child lying on it reading. The choir is {weekday}s at half past six.',
  'Sashes on their hooks, {colours}, waiting for {weekday}. Somebody has mended one in the wrong colour and owned up on the slate.',
];
export const ROUND = [
  'The singers split across both stalls. One side sings "Here is your name", and a bar later the other side sings it back, and then both, and then the round goes round the hall three times and stops on a held chord.',
  'Lids stay on. The round goes across the middle and back. On the last line the whole hall holds the note, and then the lids come off together, like applause.',
];

// The menu board: "<Day> · <dish> <price> · Whatever the aunts made 0.5 · Gin, after six 0.18 · Free on guest-right"
export const MEAL = 1.5, GIN = 0.18, AUNTS = 0.5, STEW_PRICE = 1.5;

// The lid wall (the `carillon-lids` find, `Lids home`).
export const LIDS = [
  'Lids home after supper. {pegs} pegs. Count them if you like.',
  'Every lid has a number on its rim and a peg with the same number. {home} are home. The missing are chalked up by number until they come back.',
];

// The block board: who is on the rota, what is posted, the petition.
export const ROTA = ['cook', 'trolleys', 'lids', 'slates', 'washing up', 'the step'];
export const PETITION = {
  peal: ['Petition to the block court: practice to end at nine. For {for}, against {against}. The court sits Thursday at a quarter past ten, after the bells.'],
  felt: ['Nine O’Clock: we ask again next Booking Day. Last time 39, the time before 36. Sign at the quiet house.', 'Chalked under it: "We like you. Ten o’clock. 61."'],
  ringside: ['Shift lists: lamp-night, {for} on the Felt Mill and {against} on the freight hall. Day sleepers on the corridor eight till four: knock with your knuckles.'],
  lending: ['The block court, Thursday at eight: prams on the stair, the stair lamps, and a third child for the {family}s. Out loud, in minutes.'],
  hands: ['Brighter streets, vote for the year: for {for}, against {against}. Thank you, the {against}, for coming.'],
};

// Felt variant
export const BAY = [
  'A felt screen as high as your shoulder, hung three layers deep, and twelve places inside it. The bay talks among itself and the next bay is a murmur.',
  'Twelve to a bay. You can hear the cups in yours and almost nothing from the next. A card on the screen: "Your bay is your table. Talk to it."',
  'The screen between bays is old felt remade, charcoal on one face and oatmeal on the other. Somebody has stitched a name into the hem.',
];
// Ringside variant: the counter
export const COUNTER = [
  'Sixty stools round a counter that has not been shut in living memory. A card: "Open all hours. Night stew from midnight."',
  'The counter is worn pale where elbows go. Two people asleep at it with their plugs in, upright, and a third reading a timetable like a novel.',
  'Three pots on the loop inside the ring: stew, broth and the night loaf in a warm drawer. Nobody here sings and everybody eats.',
];

// The arc hall (hands): (signed) lines are shown as text, not voiced.
export const ARC_BOARD = 'Sit where you can see the far end. Wave to be served. Do not stand in the middle.';
export const ARC_SLATE = 'Hello. I am deaf. Write, or point, or learn one sign: THANK YOU (a flat hand from the chin).';
export const ARC_CARD = 'The interpreter: Tuesdays, 18:30. Free. Sit by me.';
export const ARC_ASK = [
  'Sit on the outside, facing in. Wave when you want feeding. Today it is {dish}. {line}',
  'Guest. Sit where you can see the far end. Today it is {dish}. {line}',
  'You are a hearing guest. Good. Look at people while they talk; it takes a day. Today it is {dish}. {line}',
  'The lamp by the pass flashes when it is up. Watch the lamp. Today it is {dish}. {line}',
];
export const ARC_SIGNED = [
  'Stop standing in the middle. Sit down or go round.',
  'Your hands are shouting. Calm your elbows.',
  'I argued with my brother all through supper. I won. My wrists lost.',
  'Thursday again. Feel that. The tenor is in the floor.',
  'Your hands are tired. Eat with them instead.',
];
export const ARC_SAID = [
  'In here you look at people while they talk. It takes guests a day. Then they miss it when they leave.',
  'Patterned shirts are a little rude here. Not very. Just enough that you notice.',
  'My parents are deaf, so I grew up with two languages and a talent for catching eyes across a hall.',
];

// The lending hall
export const LEND_BOARD = 'Out {out} · Due today {due} · Late {late} · Lids home {lids} of 400';
export const LEND_RULE = 'Lids to the left hatch, loans to the right. Pots count as loans until they are washed.';
export const FORTY = 'The forty hands, copied by hand. Every child learns them at school. Guests get this. Bring it back when it is in your hands instead.';
export const LATE = ['Overdue, and named with love: one {thing}, {who}, {terrace} terrace.', 'Back by Sunday, all of it. The board is counting.'];
export const LOANS = [
  ['hand-lamp', 'A hand lamp', 'For the stair, the Hollow or a Gap evening.'],
  ['ladder', 'A step ladder', 'Six kilograms. New, it would be a hundred and fifty kays. Borrowed, nothing.'],
  ['pot', 'The big pot', 'Forty bowls. Out till Friday, as usual, but this one is back.'],
  ['table', 'A folding table', 'Seats ten at a naming.'],
  ['blanket', 'A blanket', 'Mended in four places and warm in all of them.'],
  ['sewing', 'A sewing machine', 'Treadle. Bring your own thread.'],
  ['trumpet', 'An ear trumpet', 'For a grandparent. Or for you. Nobody asks.'],
];
export const LENT = [
  'Card, please. Back by Sunday.',
  'Stamped. Back by Sunday, or your name goes on the back of the board, and nobody wants that.',
  'There. It is yours until Sunday and the block’s again after.',
];
export const THINGS = ['ladder', 'big pot', 'naming table', 'sewing machine', 'spinball net', 'hand lamp', 'folding table'];
export const TERRACES = ['first', 'second', 'third', 'fourth', 'fifth'];
export const COPY = [
  'Six slanted desks under lamps. The block’s copyist is ruling staves for the alto part, and two children are doing sums on the next desk because the light is good.',
  'A sheet half copied: "SING IT BACK · ALTO · 31". In the margin, in pencil: "Breathe here. Not there. Here."',
  'Anyone may sit and copy. A card: "Pencil only. The next person breathes differently."',
];
