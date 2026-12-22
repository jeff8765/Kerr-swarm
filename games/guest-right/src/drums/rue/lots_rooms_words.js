// Words for Rue's rota rooms and day rooms (content/drums/rue.md: section 5 Rooms, section 3.2 the Lodgings, 3.4 the
// Shifts, section 10). "{x}" is filled in by the builder.

// ---------------------------------------------------------------------------------------------------------------
// The rota room
// ---------------------------------------------------------------------------------------------------------------
// The three thirds of a bed's day (the bed slate in section 5)
export const THIRDS = [[7, 15], [15.5, 23.5], [0, 6.5]];
// The design's own bed, always on the wall; others are made by seed from the drum's names
export const BED_6_2 = { room: 6, bed: 2, who: ['Ama', 'Corin', 'Nnamdi'], pillow: 'The middle pillow is Ama\'s.' };
export const PILLOWS = ['The middle pillow is {a}\'s.', 'Window side is {b}\'s, whatever {c} says.', 'Blanket stays folded at the foot. {c}.', '{a} has the hot-water bottle. {b} has opinions about it.', 'No eating in the bed. This means you, {b}.', 'Lamp off by 07:05. {c} is asleep by 07:06.'];
export const SWAPS = [
  'Swap: my Thursday 00:00 for your Saturday 15:30. I snore less on Saturdays.',
  'Swap: Room 9 Bed 1, my 07:00 Friday for anybody\'s 15:30 Friday. Market night. Please.',
  'Wanted: a 00:00 third for a fortnight. Starting a night line. Will leave the pillow as found.',
  'Swap done: {a} and {b}, Tuesday for Wednesday. Rubbed out by the keeper, chalked back by {a}.',
  'Swap: my laundry Thursday 18:00 for your Monday 09:00. Mine has the good mangle.',
  'Swap offered: bath at 06:20 for bath at 22:40. Mine is hotter. I am not asking why.',
  'Swap: one 15:30 third for two pies and a promise. Room 3.',
];
// What the keeper says (section 5), then the region's
export const KEEPER = [
  'Three to a bed is two too many and one too few, my nan says.',
  'Swaps on the board, not in the stairwell.',
  'If you are a guest, you have the best bed in the quarter. It used to be a desk.',
  'Every bed in this quarter sleeps three, one after another, and none of them has ever been cold.',
  'Rub your own name out. Never somebody else\'s. That is the whole law.',
  'The slate is right. The clock is right. If you disagree with both, come and see me.',
];
export const KEEPER_REGION = {
  lodgings: ['A bed is a third of a day. A room is three thirds of six people. The sums are on the wall.', 'Thursday everyone cooks for their bunk-mate at the book kitchen. The slate says who cooks.', 'Shares freed this month: thirty-one. We had a party for each, on the slate.'],
  kitchens: ['Six to a griddle, two kilowatts, twenty minutes a slot. That\'s the kitchen slate. Nobody argues with the kitchen slate.', 'Fryers start from the 65 degree loop. Order together and we fry once. The fry slate says when together is.', 'Market night stalls are by the slate too. 0.6 a stall, Fridays, first chalked first served.'],
  shifts: ['Day beds by the slate, lines by the slate, wake-ups by the slate. Morning, love. It\'s night.', 'Line Five at 22:00. Sort Hall at 23:00. Library watch at 01:00. The slate never sleeps, so I do.', 'Who wakes whom: it\'s on the far slate. Nobody here wakes to a bell.'],
};
export const PIGEON = ['Ama, Corin and Nnamdi · one hole · be fair', '{a}, {b} and {c} · one hole · be fair', 'Room {r}, all of it · one hole · do not post food', '{a} and {b} · and {c} when back · be fair'];
export const PIGEON_IN = [
  'In the hole: three letters to three names, a pie wrapped in paper, and a note: "Whose pie. Not mine. Yaw".',
  'In the hole: a draw card, yellow, with a name crossed out and another written in.',
  'In the hole: a key on a string and a card that says "for whoever is 15:30 this week".',
  'In the hole: a folded sock, a lid, and a list of who owes whom a toastie.',
  'In the hole: one letter, opened, read by three people, and put back in its envelope with care.',
];
export const KEYS_LINE = ['Keys on hooks, numbered: a key gone means a third asleep. {n} of {m} hooks are empty.', 'The key board. A tag under one hook says "GUEST", and the key is there, waiting.', 'Keys with coloured tags: yellow for 07:00, pink for 15:30, green for 00:00.'];
// The other slates by region: [title, how it reads now]
export const SLATE_KINDS = {
  lodgings: ['beds', 'laundry', 'baths', 'rooms', 'swaps'],
  kitchens: ['beds', 'griddle', 'fryers', 'stalls', 'swaps'],
  shifts: ['daybeds', 'lines', 'wakes', 'baths', 'swaps'],
};
export const ROTA_AIRS = ['Changeover. The keeper turns the sheets and calls the next name up the stair.', 'Half an hour of nobody\'s: sheets turned, the window open, the pillow plumped for whoever is next.'];

// ---------------------------------------------------------------------------------------------------------------
// The day room
// ---------------------------------------------------------------------------------------------------------------
export const DAY_HOURS = [7, 15];
export const DAY_CARD = 'DAY ROOM · 0.12 the half day · ear plugs 0.02 · do not knock, do not whisper, do not hum';
export const DAY_KEEPER = ['Bunk four\'s free till three.', 'The lamps come up over twenty minutes. Nobody here wakes to a bell.', 'We air them at three. You can smell three o\'clock.', 'Shoes at the foot. Socks on. Nobody hears socks.', 'Twenty a side, two high. Every one taken by nine.', 'If you snore, I move you to the end. The end snores too.'];
export const DAY_KEEPER_REGION = {
  shifts: ['The whole street sleeps by day. This is the street\'s spare room.', 'Line Five come in at seven in white boots. Boots off at the door. Feet first into the bunk.', 'Midnight is our noon. Noon is our midnight. Keep up.'],
  lodgings: ['The Thirds use the day room when their third falls short. Two hours here and they\'re a person again.', 'Night porters, night cooks, the library watch. Thirds who drew the night.', 'Their beds upstairs are someone else\'s by day. So they come here.'],
};
export const DAY_NIGHT = ['The day room at night: every bunk made, the curtains tied back, the wake lamps dark. The keeper is airing the felt.', 'Empty. Blankets squared, pillows plumped, the lockers open and empty. It fills again at seven.', 'Nobody here. The felt hangs still. Beds made, twenty a side.', 'The room is aired and empty. A slate by the door: OPEN 07:00. BEDS AIRED 15:00.'];
export const WAKE = [['9', 14.67, 'gently'], ['4', 15, 'not before'], ['12', 14.5, 'tea'], ['2', 14.83, 'by name, softly'], ['17', 15, 'twice'], ['6', 14.75, 'gently'], ['21', 14.5, 'a hand on the foot'], ['11', 15, 'leave her']];
export const DAY_BUNK = [
  'A bunk with the curtain drawn. A pair of shoes at the foot, a name chalked on the frame: {a}. Breathing, slow.',
  'The curtain is drawn. From behind it, the smallest snore. On the floor, white boots, Line Five wash at the toes.',
  'A drawn curtain, a hand-lettered card pinned to it: "Night porter. Back at 23:00. Do not wake for anything less than a hull alarm, and the hull is fine."',
  'Behind the curtain, someone turns over. The wake lamp at the head is a dull orange square.',
  'A bunk with its curtain drawn and a book on the floor, open, face down.',
];
export const DAY_SUM = 'The wake lamp: twenty minutes at 2,500 lux at 15:00, for about 0.01 kWh. A card on the frame says so, in very small writing.';
export const SHH = '(from three bunks at once) Shh.';
