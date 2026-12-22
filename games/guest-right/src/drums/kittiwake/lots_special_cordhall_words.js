// The cord hall's words (content/drums/kittiwake.md, section 5, `cordhall`; the regions in section 3). Functions take
// the numbers the room works out from its own deck, so every line a player reads is true where it is read.

export const CORD_NAMES = {
  common: [['CORD HALL', 'schools by the hour · grown-ups after five'], ['THE SWING ROOM', 'short cords · ages six to twelve'], ['CORDS', 'over and back · birthdays booked'], ['THE LOW CORDS', 'lanes one to three · nets tied off']],
  loft: [['CORD HALL', 'ready for the hall, nearly'], ['THE CORDS', 'lanes one to three · child teachers'], ['SWING SCHOOL', 'short cords before Fin Yard'], ['UPCORD HALL', 'over and back · aim wide']],
  shed: [['CORD HALL', 'open at the changes'], ['THE SWING ROOM', 'works children · after school'], ['CORDS', 'spliced by the tacklers'], ['SHORT CORDS', 'over and back · tea at the change']],
  league: [['CORD HALL', 'balance work · Tuesdays the eleven'], ['THE SWING ROOM', 'schools by the hour'], ['CORDS', 'over and back · scarves off'], ['SHORT CORDS', 'lanes one to three']],
};

// the slate, worked out for this hall: [title, lines]
export function slateLines(L, T, deck) {
  const t = T.toFixed(1);
  return ['THIS HALL: ' + L.toFixed(1) + ' m CORDS', t + ' SECONDS OVER AND BACK', 'DECK ' + deck + '|AT FIN YARD: 20 m, 12 s', 'AT THE HALL: NO CORDS AT ALL'];
}
export function slateRead(L, T, deck, g) {
  return [
    'Chalked large: "THIS HALL: ' + L.toFixed(1) + ' m CORDS, ' + T.toFixed(1) + ' SECONDS OVER AND BACK. AT FIN YARD: 20 m, 12 SECONDS. AT THE HALL: NO CORDS AT ALL."',
    'Under it, smaller, in a teacher\'s hand: "Deck ' + deck + ', ' + g.toFixed(2) + ' of a g. The higher the deck the slower the cord. A cord this long on deck 300 takes ' + (2 * Math.PI * Math.sqrt(L / 5.9)).toFixed(1) + '."',
  ];
}

// the lanes' state, for the slate and for the teacher
export const SHUT = [
  'Lane two is roped off: SHUT FOR SPLICING, and a stepladder under its rail.',
  'Lane two\'s harnesses are hauled up and tied to the rail. A card on the rope says: "Splicing. Back Thursday."',
  'Lane two has its cords down on a sheet on the floor, every splice tagged with a date.',
  'Lane two is shut. Somebody has written on the rope tag: "New cords. Do not try them before the tackler does."',
];

// taking a cord: what the turn was like (T, L, the deck's g)
export function rideLines(T, L, g, crosswise) {
  if (crosswise) return [
    'Over spinward and back anti, ' + T.toFixed(1) + ' seconds a swing. You are told you weigh 4 in 100 more going spinward. You feel nothing of it, which is the lesson.',
    'Crosswise, over and back. On a cord of ' + L.toFixed(1) + ' m the drum cannot reach you. "That\'s why Fin Yard\'s are twenty metres," says the teacher, unhooking you.',
    'You swing round the drum and back. Going spinward the floor under you is already moving at a speed you cannot feel; adding three metres a second to it changes almost nothing.',
    'Crosswise, three times over. It feels exactly like lengthwise. The teacher nods as if you have proved something.',
  ];
  return [
    'Over and back, over and back: ' + T.toFixed(1) + ' seconds a swing at ' + g.toFixed(2) + ' of a g. The net goes by under you. The teacher counts and nobody else speaks.',
    'Along the axis it is a straight line, as the slate says. Lying face down with your arms out, you learn what the children learn first: to keep still and let the cord do it.',
    'Three swings. At the top of each one you hang for a moment and the hall is very quiet. "Big aunt," says a child on the bench, kindly.',
    'You swing over and back. "Arms wide, not up," says the teacher, who is eleven, and writes your name on the slate under the six-year-olds.',
  ];
}

export const BENCH = [
  'A card over the bench: "Parents do not shout \'aim wide\'. The teacher does."',
  'Shoes in pairs under the bench, tied by their laces. "No deposits here," says the card. "We know where you live."',
  'A grown-up on the bench is holding three coats, a bulb of broth with the lid on, and somebody\'s shoes, and has been told not to watch.',
  'A card on the bench back: "Waiting is a lesson too. Sit on your hands."',
];
export const LOST = [
  'The lost shelf: "One shoe, left, yellow, child\'s. It was the deposit for nothing; we do not take deposits."',
  'The lost shelf: a hair tie, a harness buckle, a small grey sleeve with a robin lining, and a note: "Whoever has the other sleeve, you can\'t fly in one."',
  'The lost shelf: one knitted cap, a slate pencil, and a bulb lid with no bulb. Everything has a paper tag with the day it was found.',
  'The lost shelf: a pair of spectacles in a case marked "for the bench, not the cords", and a child\'s left shoe, blue.',
];
export const CROSS = [
  'A brass plate at the head of the crosswise lane: "Crosswise on a short cord you weigh 4 in 100 more going spinward. Nobody can feel that. That is why Fin Yard\'s cords are twenty metres."',
];
export function crossMore(V, u) {
  return 'Worked under it in chalk: the floor here moves at ' + Math.round(V) + ' m/s; add ' + u.toFixed(1) + ' at the bottom of a swing and (1 + ' + u.toFixed(1) + ' / ' + Math.round(V) + ') squared is ' + Math.pow(1 + u / V, 2).toFixed(2) + '.';
}

// the teacher at the box, by region (and the hour: a class, or a grown-ups' evening)
export const TEACH = {
  common: ['"Over. And back. Over. And back." The class swings in time, all eight, and the cords creak together.', '"Arms out flat, like a table, not like a coat stand." A girl of ten is teaching; a grown-up on the bench reads.', '"Feet together. Chin up. Do not look at your mother." The class swings, and somebody\'s mother looks away.', '"Birthday lane, last turn. Then cake." The birthday boy is still, which is the hardest part.'],
  loft: ['"Over. And back." The teacher is eleven and is paid in hall turns. She has, she says, four hundred saved.', '"Lane one, all five ready for the hall. Lane two, two of you, and the rest next week." Nobody complains out loud.', '"Arms wide. Wider. Aim wide." A boy of nine counts the class over in a voice that carries.', '"You\'ll go to Fin Yard next month. Twenty metres. You\'ll hate it and then you won\'t."'],
  shed: ['"Over and back." The teacher came off the 16:00 change and still has her apron on.', '"Gently. The tackler spliced lane two this morning and she\'s watching." She is: from a stool, with tea.', '"Over. And back. You\'ll never need this in the shed, and you\'ll be glad of it anyway."', '"Two more swings and then supper tins." The class swings very well for two more swings.'],
  league: ['"Balance, not flying," says the coach, who has borrowed the hall for the eleven. "Still in the middle, loose at the ends."', '"Over and back. The ball does what you do, only spinward." Nobody quite follows; they swing anyway.', '"Scarves off on the cords. I mean it, Rune."', '"Over. And back. Keepers, this is what your shoulders should feel like in the second half."'],
};
export const EVENING = [
  'Evenings the cords are for grown-ups. Tonight there are three big aunts in lane one, swinging with great concentration.',
  'After five the hall takes grown-ups by the turn. A man of seventy in a borrowed harness is laughing too much to keep still.',
  'Grown-ups\' hour: the teacher is twelve and very patient. "Big aunts, arms out. Out, not up."',
  'A grown-ups\' class of four. One of them keeps saying she flew once, eighty years ago, and the teacher keeps saying "lovely".',
];
export const SHUTNIGHT = [
  'The hall is shut. The harnesses are tied up to the rails in rows, and the net is tied off over nothing.',
  'Shut for the night. A single lamp at the box, the cords hanging still, and a mop bucket by the door.',
  'Nobody here. The slate has been wiped and tomorrow\'s classes chalked in: four schools and a birthday.',
  'Closed. The cords hang dead straight; at this hour even the drum\'s turn does not move them.',
];

// the board by the door, by region: notices that belong here
export const DOOR = {
  common: ['"BIRTHDAY TURNS: a lane for an hour, a teacher, the cake is yours to bring. Book at the turn desk."', '"SCHOOL END LOWER SCHOOL: Tuesdays and Fridays, 10:00. Shoes in pairs. Names in linings."', '"Lost basket at the bench. This shelf is for cords things only."', '"Grown-ups after five. The teacher is in charge whatever her age."'],
  loft: ['"READY FOR THE HALL. Lane 1: all five. Lane 4: two, and the rest next week. Big aunts: see us."', '"Fin Yard places this month: 14. Ask your teacher, not your aunt."', '"Child teachers: turns paid Friday. Write them in the book, not on your arm."', '"Nursery: the net is for toys. It is not for children. It is not for Iolo."'],
  shed: ['"OPEN AT THE CHANGES: 04:00 and 22:00 for the night shift\'s children, and after school."', '"Cords spliced by rank 12\'s tackler. Thank you, rank 12."', '"Works outing to Fin Yard, Saturday. 9 names. Sleeves not needed."', '"Supper tins on the left shelf, labelled. The cords do not want your supper."'],
  league: ['"TUESDAYS 18:00: THE ELEVEN. Balance work. Everyone else, the other lane."', '"Under-twelves: no balls in the cord hall. This means the soft ones too."', '"Flying\'s lovely. Nobody\'s ever won anything at it. Lanes 1 and 2 by the hour."', '"Heavyside v Breakside, Sunday. The cord hall is shut for the match. Of course it is."'],
};
