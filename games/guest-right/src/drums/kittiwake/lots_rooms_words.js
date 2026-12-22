// Words for Kittiwake's shoe library (room.shoes) and turn desk (room.turndesk) (content/drums/kittiwake.md, section 5).

// ---- the shoe library ----
export const SHOES_HOURS = { common: [8, 18.5], league: [7.5, 19], loft: [8.5, 18], shed: [5, 15], night: [15, 22], terrace: [9, 17] };
export const SHOES_CARD = 'A child goes through about eleven pairs between three and fourteen. New, that is 220 kays. Here it is a thank you.';
export const SHOES_SUM = '0.8 kg of new shoe at about 25 kays a kilo is 20 kays a pair. Eleven pairs is 220.';
// [lent, back, back with a story]; the first is the design's
export const SHOES_TALLY = [[1004, 998, 41], [812, 807, 33], [1131, 1124, 52], [946, 941, 38], [1077, 1070, 46]];
export const SHOES_KEEPER = [
  ['Sit, sit. Socks off is fine. Everybody\'s feet are the same in here.', 'Every shoe in this drum is somebody\'s deposit at some point. A child\'s are a deposit twice: for the sleeves, and for the shoes.'],
  ['Eleven pairs from three to fourteen. I have fitted some of these children nine times already.', 'The ones that come back with a story, I write the story down. Forty this year. One went to the axis and back.'],
  ['We mend between borrowers. New soles, new laces in the child\'s colour. They choose from the Pattern Book, like linings.', 'Then they are held to it for a year. You would be surprised how many robin laces I sell in spring.'],
  ['Thank you is the price. Some say it, some send a cake, some come back at forty and mend for us.', 'That one at the bench? Borrowed size 24 off that peg in her day. Same peg.'],
  ['Guests? Grown-ups? Your size is on the pegs at the far end. We call those the big aunts\' pegs.', 'Nobody has taken them this year. I dust them on Thursdays.'],
];
export const SHOES_REGION = {
  common: ['The school round the corner sends a list in the first week of term: sizes, names, who has grown. We have the pairs out by Monday.', 'Prams, mostly, in the mornings. Then the school at four. Then quiet, and the mending.', 'Size 31 is out. Every size 31 child in the block, please grow.', 'Somebody\'s grandmother brings the laces. She dyes them on her stove, a different bird every week.'],
  league: ['Boots on the far wall: studs for the league, a pair a season, children half. The heavy side wears out first, always.', 'Bones day before the final: every child in the block comes in to have the studs looked at. We open at half past seven.', 'The boots come back muddy and proud. We do not wash the pride off.', 'If a child plays for Heavyside they borrow from the spinward pegs. That is not a rule. Everybody does it.'],
  loft: ['Hire shoes come through here too, the hall\'s: the tag goes on the left one, and the left one sits on a shelf in the hall while you fly.', 'Half the children in this block fly before they can tie a lace. We tie them in a double knot and hope.', 'The lost shelf is all left shoes. A left shoe is a deposit. The hall keeps it, the child forgets it, and here it comes.', 'Before a lesson they come in for shoes that grip the ladder. After, they come in to tell me about the hoop.'],
  shed: ['Shift children come in at five with their parents and fall asleep on the fitting stool.', 'Toe caps on the small boots, for the treadle room on visiting days.', 'The Shed lends shoes for the loom floor too. Ours are for the stair and the school.'],
  night: ['We open late for the crews\' children: shoes for tomorrow, fitted while the parents sleep upstairs.', 'Rose ribbon on a pair means the child goes home to a sleeping flat. Soft soles for those.', 'Quiet in here after four. The stair is still asleep.'],
  terrace: ['Great-grandchildren, mostly. The elders bring them, and stay for the tea.', 'I have kept this library forty years. I fitted the woman who now sends me her granddaughter.', 'Mending is most of it here. The elders do it and talk about who wore what.'],
};
export const SHOES_LOST = [
  'Left, yellow, child\'s. It was the deposit. The other one is in Fin Yard.',
  'Left, robin laces, size 26. A hire tag still tied on: 3,118. The hall sent it back with a note: "Child flew, shoe stayed."',
  'Left, a boot, studs worn flat on one side. A card: "Heavyside. Ask at the league hall."',
  'Left, grey, size 30. Under it, a drawing of a hoop and the word THANKS in a child\'s capitals.',
  'Left, kingfisher, size 22. The card says it has waited since the spring. Somebody dusts it.',
];
export const SHOES_MEASURE = [
  'Your size is on the pegs at the far end. The keeper says those are for big aunts.',
  'The brass slide meets your toe at 41. The keeper whistles. "Big aunts\' pegs, far end. Nobody has borrowed those in years."',
  'The measure runs out at 38. You are past it. "Adults buy their own," says the keeper, "or hire against them, which comes to the same."',
  'You stand on the measure in your socks. It has two scales: size, and how many pairs till fourteen. Yours says "none left".',
];
export const SHOES_CLOSED = ['Shut. The pegs are full and the stool is turned up on the bench.', 'A card on the door: "Back at the bench in the morning. Shoes to the slot."', 'Shut. A pair waits in the slot by the door, tied by its laces, with a note.', 'The keeper has gone home. The measure is chained to its peg.'];

// ---- the turn desk ----
export const TURN_HOURS = { common: [8, 20], shed: [5, 17], loft: [8, 21], night: [15, 3], terrace: [9, 18], league: [8, 20] };
// a block's Hollow turn: [day, from, to]; by block. Grebesill's is the design's
export const TURN_DAYS = [['Sunday', 9, 15], ['Tuesday', 3, 9], ['Thursday', 15, 21], ['Monday', 9, 15], ['Saturday', 21, 27], ['Wednesday', 9, 15], ['Friday', 15, 21], ['Sunday', 15, 21]];
export const SLATE_SUM = 'A six-hour turn every eight weeks: 360 minutes over eight is 45 minutes a week, a resident\'s share of a Hollow that holds about 1.4 million at once.';
export const SWAPS = [
  'Two Hollow hours for an hour of ironing.',
  'One Spindle evening for a Hollow morning. Will not take ironing.',
  'Anything for a quiet Tuesday.',
  'Our Thursday Spindle hour for help moving a loom bench. Strong backs only.',
  'Hollow afternoon, whole family of five, for two mornings. Children nap.',
  'Will take any Spindle hour after 21:00. Night person.',
  'An hour of crosswise teaching for a Hollow hour. I am patient. Ask anyone.',
  'Swap: two Hollow hours, our Tuesday turn, for one hour of somebody else\'s ironing.',
  'Spindle evening wanted, the 14th, birthday. Will give a Hollow morning and a cake.',
  'Hollow hours, three, going spare. Ask flat 211. Free to a child teacher.',
];
export const SWAPS_REGION = {
  common: ['Laundry rota: our Sunday slot for your Wednesday. The washing waits for no one.', 'Hollow morning for an hour minding twins. They are good. Mostly.'],
  shed: ['Night shift: will swap Spindle hours for any turn after 06:00.', 'Works outing to the Hollow, week 6: shift turns pooled, sign the sheet.'],
  loft: ['Class Nights: sign at the lectern. Both columns. Then come and swing.', 'Hall hour for a hem. I hem straight.'],
  night: ['Crew hours: our Spindle evening for any morning turn. We are asleep at seven.', 'Rose ribbon flat: swap us a quiet stair for anything.'],
  terrace: ['Reading aloud, an hour, for a Hollow hour. I read slowly and do the voices.', 'Hollow hours for company on the falling lawns. I like to watch the children.'],
  league: ['Spindle hour for two final tickets, home end. Not anti.', 'Hollow morning for a lift with the kit bags on Sunday.'],
};
export const CLERK = [
  (d) => ['You\'re a guest. Your turns are your block\'s. ' + d + ', then. Take a hat; it is bright at noon.'],
  (d) => ['Turn cards are by flat, behind me. A guest flat has a card too, the Margin\'s: the same as anybody\'s.', 'This block\'s turn is ' + d + '. If you want another day, find somebody on the swap board.'],
  (d) => ['Three kays an hour, this job. A block job. I do mornings; my neighbour does evenings; we argue about the stamp.', 'Your block\'s Hollow is ' + d + '. Write it on your hand.'],
  (d) => ['The petition? Both columns, facing pages. I do not tell people which to sign. I tell them where the pencil is.', d + ' is your turn. Bring water; the Hollow is dry.'],
  (d) => ['Swaps are honoured if both sign the board. If only one signs, it is a wish, not a swap.', 'Your turn: ' + d + '. Do you know the way to the gate? Everybody follows the bulbs.'],
];
export const CLERK_LAST_YEAR = [
  ['Last year\'s? Here. Up in a hall at least once: 37 in a hundred. Not up: 61. The other two would not say.', 'Famous for flying, and most of us did not fly last year. We like it known. It keeps us honest.'],
  ['The year book. "Kittiwake: 37 per cent in the air at least once, 61 per cent not." Underneath, somebody has written "yet".', 'The rest would not answer. Kittiwake counts the ones who will not answer, too.'],
  ['Last year: 37 up, 61 not, out of every hundred. This block was a little over: the school does it.', 'The halls hold only so many at once. The rest of us watch, and we are good at watching.'],
  ['Thirty-seven in a hundred up last year; sixty-one not. Two in a hundred said it was none of the clerk\'s business, and I wrote that down too.'],
];
export const CLERK_CLOSED = ['The hatch is down. A card: "Turns and swaps from eight. The petition book is on the lectern; it does not close."', 'Shut. The slate is still up behind the glass.', 'The clerk has gone home. The stamp is in the drawer, and the drawer is locked.', 'Shut. A child\'s swap card has been pushed under the hatch.'];
export const PETITION_FOOT = [
  'The clerk keeps them on facing pages so nobody can say they could not find their side.',
  'One pencil for both columns, on one string. Somebody tied it to the spine exactly in the middle.',
  'A card on the lectern: "Sign one, or the other, or neither. Neither is not counted. It is respected."',
  'The left page is FOR, the right AGAINST. Every morning the clerk swaps which is on top of the pile.',
];
