// What the first school says (content/drums/rue.md §5 firstschool, §3, §8, §10). Plain, kind, and nobody makes a speech
// about the draw. Every list a player reads in every block has four or more lines.

export const FS_SUBS = ['ages four to nine · six rooms', 'ages four to nine · the hall at half past ten', 'six rooms · knock loudly at year nine', 'ages four to nine · school beds by the desk'];

// the keeper (four from the design, more by region)
export const KEEPER = [
  'Next year we shut two more rooms and open two more beds.',
  'Year nine are lovely. There are {n9} of them. Think kindly of their teacher.',
  'The beds were desks. The desks are in the store. Everything in Rue is something else for now.',
  'Children come in at half eight. They will stare at a guest. Let them.',
  'I sweep the shut rooms on Fridays. Somebody has to, and the floors like it.',
  'Six pegs with names, thirty without. I oil all thirty-six.',
];
export const KEEPER_BY = {
  fallows: ['Pim draws the hopscotch and somebody rubs it out. I draw it back after four.', 'There used to be a queue at that door at half eight. Now there is Pim, and his mother, and his mother\'s coffee.'],
  middlings: ['Reading hour on Tuesdays. Six children and three volunteers. The volunteers are very well read by now.', 'The board hands send us their worn tiles for counting games. The children say the numbers are too big.'],
  lodgings: ['The Thirds have room six after six for their books. They leave it tidier than the children do.', 'Half the parents round here were in year nine of the last big school. They remember the room. They say it was smaller.'],
};
export const KEEPER_SHUT = ['School is out. I lock at six. The bed rooms have their own key.', 'They have all gone home. It is very quiet for a building this size. It always was, at this hour.', 'Back at half eight. If you have a school bed here, the door is on the latch and the lamp is on the left.', 'I am only checking the lamps. One in five, along the shut end. The rest is dark on purpose.'];

// the peg wall
export function pegLines(names, empty, home) {
  return [
    'Pegs in two rows. Over six of them, a name card in a teacher\'s hand: ' + names.join(' · ') + '.',
    'Then ' + empty + ' pegs with no names, oiled and empty.' + (home ? ' Pim\'s has a satchel on it bigger than the rest.' : ''),
    'Five of the six years are stop children, about a quarter of a normal year. The sixth is year nine, the last big year. (5 × 0.27 + 1.5) ÷ 6 = 47.5%.',
  ];
}
// the year-nine door
export function nineLines(n9) {
  return [
    'A card on the door: "YEAR 9 · ' + n9 + ' · THE LAST BIG CLASS · Knock loudly. We may not hear you."',
    'Through the glass, desks in rows to the walls, ' + n9 + ' of them in a room built for 24, and a teacher standing on a box at the front.',
  ];
}
export const NINE_IN = ['They are doing fractions. Loudly.', 'They are copying a map of the Hollow off the board. The orchard is very large on it.', 'Somebody at the back is explaining heavy and light with two rubbers and a ruler.', 'The whole room turns to look at you, all at once, and then back to the board.'];
// the small room: years four to six (or four to eight)
export function smallLines(years, n) {
  return ['A room for ' + years + ': ' + n + ' small desks in a horseshoe round one rug, a shelf of books, drawings on every wall at child height.', 'A slate by the door: "' + cap1(years) + ' · ' + n + ' · Ask them their names. They will tell you twice."'];
}
function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

// a shut room's card, and the school bed's
export function shutLines(room, bed, guest) {
  if (!bed) return ['Room ' + room + ' · shut for the year. A grille across the door. Desks stacked to the back wall, chairs upside down on them, a sheet over half.', 'One lamp in five along this end is lit. The rest are kept dark on purpose.'];
  return guest
    ? ['Room ' + room + ' · shut for the year · school bed tonight: one guest, from the 07:40.', 'Inside: two beds, one made, a bag on it. A lamp, a hook, a chair, a basin, a folded towel. The desks are stacked against the back wall under a sheet.']
    : ['Room ' + room + ' · shut for the year · school bed, made up, nobody tonight.', 'Two beds, a lamp on the left, a hook, a chair, a basin, a towel folded square. The desks that were here are under a sheet at the back.'];
}
// the drawing on a guest's door (there is a guest tonight)
export const DOOR_DRAWING = ['A child\'s drawing pinned to the door: somebody tall with a bag, and "WELCOM GEST" in four colours.', 'Pinned to the door: a drawing of a person with very long arms carrying a suitcase, labelled OUR GUEST, and the sunline as a yellow stripe across the top.', 'A drawing on the door: the guest, the school, and all thirty-seven of year nine waving, very small.', 'A drawing on the door of somebody asleep in a bed, and the words SHH WE KNOW.'];

// sitting for the drawing: the children draw the player, and it goes on the bed room's door
export const DRAW_ASK = ['They want to draw you. For the door. Sit on the little chair and keep still. Keeping still is the hard part.', 'You are the guest, so you are the lesson. Sit there. Face the window. Try not to laugh.', 'Every guest gets drawn. It is the rule. The rule was made by Pim.', 'Sit. They have been waiting all morning for somebody new to draw.'];
export const DRAW_DONE = [
  'The drawing goes up on the bed room door: you, very tall, with a bag bigger than you, and "OUR GEST" underneath.',
  'The drawing goes on the door: you with enormous shoes, standing next to the school, which has a face.',
  'Pinned to the door: you, drawn twice, because two of them could not agree, and a cot in the corner nobody asked about.',
  'The drawing goes on the door: you in the middle, six children round you, all holding hands, all exactly the same height.',
];
export const DRAW_AGAIN = ['Your drawing is on the bed room door. Somebody has added a hat.', 'The drawing is still up. One of them has written your name on it, nearly right.', 'Your drawing has been moved to the middle of the door, where it can be seen from the hall.', 'Still there. They have coloured the bag in.'];
export const DRAW_SHUT = ['Nobody to draw you now. Come back between half eight and half three.', 'The small room is dark. The drawings on the wall look at you anyway.', 'School is out. The little chair is up on the desk.', 'Back in the morning. They draw better before lunch.'];

// the timetable on the hall wall
export function timetable(region, smallYears) {
  const t = ['Spinball, 10:30: years 4 to 9 together, which makes one team.', 'Dinner at the Mill hall, 12:00, in a line, holding hands, ' + smallYears + ' at the front.', 'Home at 15:30. Year nine at 15:31, after the noise.'];
  if (region === 'middlings') t.splice(1, 0, 'Reading hour, Tuesdays at 10:30. Six children. Bring a book with a long word in it.');
  if (region === 'lodgings') t.push('Room six after 18:00: the block\'s Thirds, for books and quiet. Not a bunk. Not a bunk.');
  return t;
}
// the desk store
export const STORE = ['The desk store: desks from four rooms stacked to the ceiling, every one with a name scratched inside the lid from twenty years of children.', 'Desks two high and four deep, chalk-numbered for the rooms they came out of. A label on the door: "Back when they are needed. They will be needed."', 'Desks under sheets, a box of inkwells nobody uses, and forty small chairs nested into one another like cups.', 'The store is the old year-eight room. The blackboard is still up, with a sum on it from the year the rooms shut.'];
// the Lodgings' study room
export const STUDY = ['A card on room six: "After 18:00 · the block\'s Thirds, for books and quiet · back by 22:00 · not a bunk."', 'Room six, after hours: four desks out of the store, a kettle, and the Thirds of the Lodgings reading for the clinicians\' course.', 'Room six: "Evening study · Thirds of this block · bring your own cup." Somebody has added: "and wash it."', 'A card on room six: "Quiet room for anyone with a bunk-mate. Which is everyone."'];
// teachers
export const TEACHER = ['Three years in one room. There are {ns} of them. They all want to read the same book.', 'Next door has {n9}. We swap for spinball and then there is a team.', 'When the little ones come back there will be more of me needed. I am ready. I have had practice at ready.', 'Sit at the back if you like. They will turn round every minute to check you are still there.'];
// Middlings reading hour volunteer
export const VOLUNTEER = ['I read on Tuesdays. Six children and one long word a week. This week it is "perpendicular".', 'I taught in this room forty years ago. Thirty-two of them. Now six. They are just as loud.', 'Board hand by night, reader by day. The children say I read like a tile turning.', 'I bring a book with a long word in it. They make me spell it on the board.'];
