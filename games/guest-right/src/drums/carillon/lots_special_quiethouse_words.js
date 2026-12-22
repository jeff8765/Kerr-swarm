// special.quiethouse: what is written and said in a quiet house (content/drums/carillon.md, sections 3, 5 and 10).
// Felt quarters keep it for readers, new parents and peal people on practice night; ringside keeps it for day
// sleepers, eight till four. At least four of everything a player reads in every block.

export const QUARTERS_PEAL = ['Peal Court', 'Tenor Rise', 'Sallygate', 'Headstocks', 'Clapperside', 'Ropeloft', 'Bobwork', 'Twelve Bells'];
export const QUARTERS_FELT = ['Baffle Hill', 'Soft Doors', 'Lowlamp', 'the Muffles', 'Thickwall', 'Plughall', 'Long Rest', 'Pillowside'];
export const QUARTERS_RING = ['Night Shift', 'First Train', 'Overnight', 'Shift Change', 'Freight Hill', 'Keelward', 'Deckplate', 'Broth Hatch'];

// the plate by the street door (one small sign)
export const PLATE = {
  felt: ['QUIET HOUSE', 'Rooms by the hour · Felt three layers deep · Bring nothing that ticks.'],
  ringside: ['QUIET · DAY SLEEPERS', 'Eight till four · Knock with your knuckles, not the bell.'],
};
export const FRONT_NAME = { felt: ['QUIET HOUSE', 'QUIET HOUSE', 'THE QUIET HOUSE', 'QUIET ROOMS'], ringside: ['QUIET · DAY SLEEPERS', 'QUIET HOUSE', 'QUIET · DAY SLEEPERS', 'DAY SLEEPERS'] };

// the rules card by the desk
export const RULES = 'No ticking, humming, tapping or whistling. Shoes off. Doors closed slowly.';
export const RULES_UNDER = {
  felt: [
    'Under it, in pencil: "This includes knitting needles. Margit, room four."',
    'Under it, very small: "And sighing. Please. Somebody in nine sighs."',
    'Under it, in another hand: "Whistling includes the kettle. Lift it off before it sings."',
    'Under it, in pencil: "Babies are allowed to do all of these. Their parents are not."',
  ],
  ringside: [
    'Under it, in chalk: "Boots off at the line. Not at the door. The line."',
    'Under it, in pencil: "Whoever has the alarm that ticks: we know it is you."',
    'Under it, in another hand: "Day sleepers have right of way in the corridor. Walk on the runner."',
    'Under it, in chalk: "The trains are not our fault. Plugs are at the desk."',
  ],
};

// the keeper
export const KEEPER_HI = {
  felt: [
    'A room. Two hours is the usual. Point three an hour, the keeper\'s time pooled by the block. Felt three layers deep, and nothing in there ticks.',
    'Come for a rest. Everybody does, sooner or later. Thursdays I turn away half of Peal Court.',
    'Quietly, please. You\'re welcome. Rooms by the hour; the board says what\'s free.',
    'You look like somebody who hasn\'t slept since the last Booking Day. Sit, or sleep. Sleep is better.',
  ],
  ringside: [
    'Day sleepers mostly. You\'re not on the lamp-night shift, so it\'s point three an hour. They sleep free.',
    'Room for two hours. Boots by the door of it, so the corridor knows. Eight till four we\'re full of the Keel.',
    'Off a train. Plenty are. Two hours and you\'ll be a person again.',
    'Quiet house. The trains run till one and start at five, and in here you won\'t hear either.',
  ],
};
export const KEEPER_SEVEN = [
  'Somebody always asks for seven. "Seven doesn\'t tick," they say. None of them tick.',
  'Seven is the one everybody wants. It is exactly like the others. Don\'t tell them.',
  'People ask for seven. Two hours, please, room seven if it\'s free. I think it is the number they like.',
  'Seven was full all of last Thursday. The others were just as quiet. Nobody believes me.',
];
export const KEEPER_FULL = [
  'Every room is full. That happens. The reading room has chairs, and nobody minds a doze.',
  'Full, I\'m afraid. Try in an hour, or sit in the reading room. Shoes off either way.',
  'No rooms just now. Shoes outside every door. Try the reading room; the chairs are deep.',
  'Full. It is practice night somewhere, so it is full here. Ask again at ten.',
];
export const KEEPER_SHORT = [
  'Short. Then sleep in the reading room chair. Nobody will send you a bill for a doze.',
  'No kays on you. The reading room is free, and the chairs are better than they look.',
  'Never mind. Sit in the reading room until you have it. Nobody counts.',
  'Short by a little. Go and sit with the readers; it is nearly as quiet.',
];
export const KEEPER_GIVE = {
  felt: [
    'Room <n>. Down the corridor, <side>. Plugs with the key: everybody gets them. Shoes outside the door, so we know.',
    'Here: the key to <n>, and plugs. Take your shoes off at the door and leave them out. It means asleep.',
    'Number <n>. Shoes outside, door closed slowly, lamp down when you lie down. Plugs with the key.',
    '<n> is yours for two hours. Plugs. Shoes outside the door. Wake when you wake.',
  ],
  ringside: [
    'Room <n>, <side>. Plugs with the key. Boots outside the door, the card on the handle if you like.',
    'Key to <n>. Plugs. Leave your shoes out; the corridor walks on its toes past shoes.',
    'Number <n>. Plugs in before you lie down; the platform comes up through the floor at six.',
    '<n>. Plugs with the key. Shoes out, card on the handle, door closed slowly.',
  ],
};
export const KEEPER_AGAIN = [
  'Room <n> is yours. Down the corridor, <side>.',
  'You have <n>. Go on, before somebody from Peal Court has it.',
  'Your key is to <n>. Shoes outside the door.',
  'Still <n>. It hasn\'t moved.',
];
export const PLUGS_LINE = 'Ear plugs with the key, in a twist of paper. To refuse them is allowed, and remembered.';
export const NO_KEY = [
  'The keeper has the key to this one. Ask at the desk.',
  'A good bed. The key is at the desk, with the plugs.',
  'Not yours, yet. The desk lets the rooms.',
  'Rooms are let at the desk, by the hour.',
];

// resting
export const SLEEP = 'You sleep. Nobody sings.';
export const SLEEP_MORE = {
  felt: [
    'Two hours. Somewhere a choir started at seven and you never knew. The lamp is down to a coal.',
    'Two hours. You wake once, to nothing at all, and go back down. Your shoes are where you left them.',
    'Two hours, and the felt took every sound the block made. The first thing you hear is your own breath.',
    'Two hours. When you open the door the corridor is exactly as dim, and somebody new has left a pram outside six.',
  ],
  ringside: [
    'Two hours. A train came in under you and you slept through it. Next door, a pair of work boots has gone.',
    'Two hours. The platform\'s six o\'clock bell did not reach you. Your boots are outside, toes to the wall.',
    'Two hours. You wake to the corridor lamp, low, and a card on the next handle: "Day sleeper".',
    'Two hours. Out there the lamp-night shift came off and went to bed. In here it was always four in the morning.',
  ],
};
export const RESTS = (n) => 'Hours slept in Carillon\'s quiet houses: ' + (n * 2) + '.';

// the board of rooms
export function boardLines(o) {
  return [
    'Nights full last year: ' + o.nights + '. Rooms free now: ' + o.free + '.',
    ['This week · Rooms booked ' + o.booked + ' · Shoes left behind ' + o.shoes + ' · Collect them at the desk.',
      'Under the keys, in chalk: "Thursdays fill by half past six. Come at six."',
      'A card pinned beside it: "Free to the lamp-night shift. Show your card. We will not ask twice."',
      'Under the keys, in pencil: "' + o.full + ' of ' + o.rooms + ' full at four this morning. A record for a Wednesday."'][o.k],
  ];
}

// the book by the desk: the design's line and others in the same hand
export function bookLines(r, names) {
  const [a, b, c, d] = names;
  return [
    ['Slept four hours. First time since the Passing week. Thank you. ' + a + ', ' + r.peal + '.',
      'Two hours before my test. I passed. I think the felt did most of it. ' + b + ', ' + r.felt + '.',
      'Our first night of six hours since she was born. She slept too. ' + c + ' and ' + d + ', ' + r.felt + '.',
      'Thursday. The tenor stopped at ten and I didn\'t hear it stop. ' + a + ', ' + r.peal + '.'],
    ['Lamp-night shift, carding floor. Slept like a bolt of felt. ' + b + ', ' + r.ring + '.',
      'Came in from a cab at five. Room three. Asleep before the door closed. ' + c + ', ' + r.ring + '.',
      'I sing bass in the Peal Court choir. I came here to get away from the basses. Sorry, basses. ' + d + ', ' + r.peal + '.',
      'Read a whole book in the reading room and nobody tapped once. ' + a + ', ' + r.felt + '.'],
  ];
}
export const BOOK_SIGN = [
  'You write the date and "Thank you" under the last entry, small, the way the others do.',
  'You add a line: "A guest. Slept. Thank you." It looks right among the others.',
  'You sign it with your name and "a wanderer", and the keeper nods without looking up.',
  'You write one line. The pen is felt-tipped. Of course it is.',
];

// the petition (felt quarters: the Nine O'Clock side)
export const PETITION = {
  title: 'NINE O’CLOCK',
  lines: ['We ask again next Booking Day.', 'Last time 39. The time before, 36.', 'Sign at the quiet house.'],
};
export const PETITION_UNDER = [
  'Chalked under it: "We like you. Ten o\'clock. 61."',
  'Chalked under it: "We like you. Ten o\'clock. 61." Under that, smaller: "We like you too. Nine."',
  'Chalked under it, then rubbed half out: "Ten o\'clock. 61."',
  'Chalked under it: "We like you. Ten o\'clock. 61." And under that, in pencil: "Noted."',
];
export const PETITION_SIGNED = [
  'You sign under the others. The keeper says, without looking: "Thank you. They\'ll still say no. We\'ll still ask."',
  'You add your name. "A guest\'s name counts on paper and not in the vote," the keeper says. "It is still nice."',
  'You sign. Somebody has written their name in very small letters above yours, as if not to wake anyone.',
  'Your name goes on the sheet. "Thirty-nine in a hundred is most of a deck," the keeper says.',
];
export const PETITION_RING = [
  'The ringside sheet is half empty. Under the heading somebody has written: "Asleep at nine either way."',
  'Few names. Under them, in chalk: "Ringside sleeps through the bells. Ringside sleeps through everything."',
  'A dozen names, and under them: "We work through the choirs. Sign if you like."',
  'Under the heading, in pencil: "Nine, ten, what is the difference. We are on lamp-night."',
];

// the felt off the wall (the discovery)
export function knockLines(k) {
  return [
    'You knock. The felt gives, swings back, and your knuckles never find the stone. Reach in at the edge: the wall is an arm\'s length away.',
    'You knock and hear nothing much. The felt hangs on battens 0.62 m off the stone, the gap stuffed loose.',
    'Knock, and the felt eats it. Felt soaks a note best a quarter of a wavelength off the wall. In heliox a 250 Hz note is 617 ÷ 250 = 2.47 m long, so the felt hangs 0.62 m out.',
    'You reach behind the felt and find the stone at the end of your arm. In old air the same felt would hang 0.34 m off.',
  ][k];
}
export const KNOCK_MORE = [
  'So every quiet room is 1.2 m narrower inside than out, each way: nearly twice what the same felt would take in old air.',
  'Two walls, 0.62 m each: a quiet room gives up 1.2 m of floor each way to the gap. In old air it would give up 0.68.',
  'The rooms are three by four inside and more than four by five outside. The difference is air, and it is the point.',
  'A quarter wave is 0.62 m in this air and 0.34 in old air. That is why the corridor is narrower than the house.',
];
export const FLAP = [
  'A flap of felt is folded back on a hook so you can see: battens on the stone, loose stuffing, and the felt hung 0.62 m out. A card: "Do not stuff it tight. Loose is the point."',
  'The keeper has pinned one flap back. Behind it, a batten frame, grey stuffing like cloud, and the stone a long arm away. A card: "Quarter wave. 0.62 m. Ask."',
  'Behind the folded flap: stone, battens, stuffing, and a chalk mark on the batten: "62". A card: "Heliox. In old air this would be 34."',
  'One panel is hooked open. The gap behind it is deeper than a chair. A card: "This is where the quiet lives. Close it after you."',
];

// shoes outside a door
export const SHOES = {
  felt: [
    'Soft shoes outside the door, side by side. Someone is asleep. You find you are walking on your toes.',
    'A pair of house shoes, mended at the heel, and a book on top of them. Asleep.',
    'Two pairs, a big one and a very small one, and a folded blanket. A parent and a baby, asleep at last.',
    'Shoes outside, toes to the wall. You walk past the way children are taught to.',
  ],
  ringside: [
    'Work boots, felt-lined, toes to the wall. A card on the handle: "Day sleeper". Lamp-night shift, off at eight.',
    'Boots with mill fluff still on them. The card on the handle says "Day sleeper · till four".',
    'A pair of boots and a cab ticket tucked in one of them. Asleep.',
    'Boots outside. Somebody from the Keel, asleep since the shift came off.',
  ],
};
export const YOUR_SHOES = 'Your own shoes, outside your door. The corridor walks past them on its toes.';

// the reading room
export const READING_CARD = [
  'Chairs and no tables. Tables invite tapping.',
  'No tables in here. A table is a drum with legs.',
  'Chairs, lamps, books. No tables: somebody always taps.',
  'Read as long as you like. Turn pages slowly. There are no tables, on purpose.',
];
export const READ_SIT = {
  felt: [
    'Half an hour. A woman across from you turns a page every four minutes, and you start to wait for it.',
    'Half an hour in a deep chair. Somebody reads aloud two bays off, too softly for words. It is very good.',
    'Half an hour. You nearly sleep. The lamp beside you hums a little, and somebody has wrapped its stand in felt.',
    'Half an hour. Nobody taps. You notice that nobody taps.',
  ],
  ringside: [
    'Half an hour. Two men in work clothes are reading the same timetable, one on each side of the room.',
    'Half an hour. Someone off the lamp-night shift snores very gently in the next chair. Nobody minds.',
    'Half an hour. The room smells of felt and broth from the hatch next door.',
    'Half an hour. A girl from the freight hall reads with her plugs in, out of habit.',
  ],
};
export const BOOKSHELF = [
  'Books lent by the house: long novels, mostly, and one shelf of very boring ones for people who need to sleep.',
  'A shelf labelled "Read aloud on Thursdays". Another labelled "Never read aloud".',
  'The shelves are by thickness. The thickest are by the chairs nearest the lamps.',
  'A card on the shelf: "Lent things come back. Even the boring ones."',
];
