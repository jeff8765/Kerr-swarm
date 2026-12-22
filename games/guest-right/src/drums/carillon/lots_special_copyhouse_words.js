// special.copyhouse: the words (content/drums/carillon.md, section 5 "special.copyhouse", the peal and lending notices
// of section 3, Hollis Lindqvist's lines in section 9, discovery 21 and customs 10 and 12 of section 10). At least four
// of everything a player reads in every block; region ('peal' or 'lending') where the two differ.

export const FASCIA = ['THE COPY HOUSE', 'COPY HOUSE', 'COPIED AND LENT', 'PARTS AND SHEETS', 'THE COPY HOUSE', 'SHEETS LENT HERE'];
export const ZONE_SUB = {
  peal: ['parts copied by hand and lent', 'the block choir\'s parts, copied and lent', 'copied twice, lent once at a time', 'parts, peal boards, breath marks'],
  lending: ['parts copied by hand and lent', 'sheets out, sheets home', 'parts for every choir in the block, and the fixtures', 'copied by hand, lent by the sheet'],
};

// Pieces in the drawers, by region (the naming round is in every copy house).
export const PIECES = {
  peal: ['Sing It Back', 'Four Parts', 'Long Hold', 'Close Harmony', 'The Descant', 'Breath Mark', 'The Answering Round', 'Thirty-Three Minutes', 'Lowest Note', 'Choir Street', 'Whole Pull', 'Second Verse', 'Da Capo', 'The Unison'],
  lending: ['Sing It Back', 'Wash Night', 'Ninth Is a Place', 'Tuesday Steps', 'Lid On', 'Upbeat', 'Satchel Lane', 'The Repeat', 'Second Verse', 'Warm Room', 'Half Term', 'The Big Table', 'Due Back', 'Close Harmony'],
};
export const VOICES = ['TREBLE', 'ALTO', 'TENOR', 'BASS'];
export const voiceWord = (v) => v.charAt(0) + v.slice(1).toLowerCase();

// The lending board (section 5): figures vary by block; the pride line's block keeps the design's own.
export function boardLines(out, lost) {
  return ['Out ' + out, 'Lost ' + lost, 'The ' + numWord(lost) + ' are named', 'on the back of this board'];
}
export function numWord(n) { return ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen'][n] || String(n); }
export const BOARD_SAY = [
  'Every sheet this house has ever lent is on that figure. Nobody has ever rubbed a figure out.',
  'The figure goes up by one at every loan and never comes down. Home is counted on Monday, on the chalk underneath.',
  'Lent, not given. The board says so in the only way a board can: by counting.',
  'The keepers argue about whether a sheet lent twice counts twice. It does. That is the whole point of lending it.',
];
export const BACK_OPEN = [
  'On the back, in a careful hand, the lost: a name, a piece, a voice, a sheet, and how long it has been.',
  'Turned to the wall, so it is not shouted at anybody: the names of the lost, each with its sheet.',
  'The back of the board. Small capitals, ruled lines, and nobody has ever crossed a name out.',
  'Round the back, where you have to go and look on purpose: the twelve, or however many it is here.',
];
export const BACK_CLOSE = [
  'Being named on the back is a mild shame. It lasts until the sheet comes home.',
  'A pencilled note under the last name: "Found it in a coat. Coming Sunday." It has been there some time.',
  'Two names have been rubbed out and written in again, smaller. Somebody brought a sheet back and then lost it a second time.',
  'At the foot, in another hand: "One of these is mine. I am still looking. We do not give up on a sheet."',
];

// The notice by the door (section 3 and section 10's forty), with the chalk under it (custom 1: Sing it back).
export function doorNotice(region, k, a, b) {
  const P = [
    ['Sheets back by Sunday', 'The copy house is counting.', a + ' out, ' + b + ' home.'],
    ['Copy house', 'Sing It Back, all parts, back in stock.', '418 copies. Every one is wanted on Sunday.'],
    ['The copyists ask', 'Please do not mark your breaths in ink.', 'The next person breathes differently.'],
    ['Thursday', 'Parts for practice from four.', 'Bring back last week\'s on the way in.'],
  ];
  const Ln = [
    ['Sheets back by Sunday', 'The copy house is counting.', a + ' out, ' + b + ' home.'],
    ['School choir parts', 'Back by Friday, please.', 'Satchels are not drawers.'],
    ['The copyists ask', 'Please do not mark your breaths in ink.', 'The next person breathes differently.'],
    ['Homework desks', 'At the end, after school.', 'Copy your sums. Not each other\'s.'],
  ];
  return (region === 'peal' ? P : Ln)[k % 4];
}
export const DOOR_CHALK = {
  peal: ['Chalked under it: "Counting is fine. Counting out loud on a Thursday is not."', 'Chalked under it: "171 and one in my coat. 172 by tonight."', 'Chalked under it: "Pencil. We heard you. We are using pencil."', 'Chalked under it: "We were counting first. The Ringers."'],
  lending: ['Chalked under it: "Mine is under the bed. It is home in spirit."', 'Chalked under it, in a child\'s hand: "Ours is a satchel AND a drawer."', 'Chalked under it: "Pencil. Sorry. That was the altos."', 'Chalked under it: "Not each other\'s. Got it. Signed, the back desk."'],
};

// The counter: the librarian, the loans, the long letter.
export const LIB_HELLO = {
  peal: ['A part? We lend the block choir\'s, the elders\' and anybody else\'s who asks nicely. Card, please.', 'Thursday is the busy day. Today you have me to yourself. What will it be?', 'Choir parts, peal boards copied for anyone who wants their own, and the round. What can I lend you?', 'Every sheet in those drawers was copied by somebody in this block. Which one would you like?'],
  lending: ['A sheet, is it? The school choir\'s, the block choir\'s, or the spinball fixtures? We lend the lot.', 'Card, please. Or no card: guests are on the house book. What will it be?', 'Late, early or on time? Guests are always on time. What would you like?', 'We lend parts and we lend the fixtures, which are more popular. Which?'],
};
export const LENT = [
  (pc, v, n) => pc + ', ' + v + ', sheet ' + n + '. Back by Sunday.',
  (pc, v, n) => pc + ', ' + v + ', sheet ' + n + '. Stamped. Back by Sunday, please.',
  (pc, v, n) => 'There. ' + pc + ', ' + v + ', sheet ' + n + '. Back by Sunday, and mind the breaths: they are pencil.',
  (pc, v, n) => pc + ', ' + v + ', number ' + n + ' of sixty. Back by Sunday. The board goes up by one; it likes that.',
];
export const LENT_MORE = [
  'The figure on the board went up by one just now. It will not come down; home is counted underneath.',
  'Sheet out, card stamped, figure up. Bring it home and the chalk underneath goes up too.',
  'There is a pencil tick at bar nine. Somebody breathed there. You may breathe there too, or not.',
  'It is soft at the corners. Six hundred people have learned the alto line from that sheet. You are six hundred and one.',
];
export const BACK_HOME = [
  'Home before Sunday. Into the basket; it is counted on Monday with the rest.',
  'Back. You would be surprised how much that pleases everybody. Into the basket.',
  'Home. The chalk underneath goes up by one. Nobody will name you on the back.',
  'Thank you. In the basket it goes, and back in its drawer tomorrow, between thirty and thirty-two.',
];
export const LETTER = [
  'A letter? No. We copy parts, peal boards, minutes and recipes. Not letters.',
  'Not a letter. A letter is written once and read once, by the person it is for. Then it is kept, or it goes back for pulp.',
  'Copying a letter is the worst thing a copyist can do. Worse than ink on a breath. We would sooner copy a petition, and we hate petitions.',
  'Take it up to the Letter Arbour on the Tenth if you want to write one. Write it once, in pencil. Then let it go.',
];
export const LETTER_ASK = ['Ask for a letter copied', 'a long one, for a friend'];
export const SHUT_COUNTER = [
  'The counter is shut. The basket takes returns all night: drop a sheet in and it is counted on Monday.',
  'Nobody at the counter. A card on the basket: "Returns here. Thank you. We will count you in the morning."',
  'Shut. The drawers are closed and the stamp is in its box. The basket is open, as it always is.',
  'The librarian has gone home. The basket has not; it never does.',
];
export const LATE_COUNTER = [
  'The counter is shut for the night. One lamp is still on down the row: somebody finishing a part.',
  'Gone nine: no loans until the morning. The basket by the counter takes returns.',
  'The librarian left at nine. The basket is still here, and so is one copyist.',
  'No lending after nine. Returns in the basket, any hour.',
];

// Watching a copyist (section 5's line; Hollis's breath tick, section 9 line 14).
export const WATCH_OPEN = [
  (n) => n + ' looks up, nods you round to the good side of the lamp, and goes back to the rule.',
  (n) => n + ' moves the ink pot so you can see. "Stand there. Do not breathe on it. You may breathe near it."',
  (n) => '"Watching? Good. Nobody watches. Stand at my shoulder." ' + n + ' slides a fresh sheet under the clip.',
  (n) => n + ' does not look up. "A new sheet. You can watch the whole thing. It takes as long as it takes."',
];
export const WATCH_RULE = ['Five lines, four staves. A rule and a steady elbow.', 'Ruling first. If the lines are wrong the notes are wrong, and nobody notices until a Thursday.', 'Staves ruled with a pen on a rule. The rule has a notch in it from my mother\'s pen.', 'I rule all four first. Then I am committed.'];
export const WATCH_COPY = {
  bass: ['I copy the bass line and I cannot sing a note of it. I can hear it on the paper. That is enough.', 'One copyist in five has never sung in a choir. I am one of the five. The basses do not mind; I spell their notes right.', 'My mother copied the bass parts for forty years and never sang one. She said they sounded better on paper.', 'Bass. Low on the stave, slow, holding everyone else up. I like them best and I cannot sing them.'],
  any: ['A sheet copied by hand is a sheet somebody has read. A machine reads nothing.', 'Machines could print this. Carillon pays for a person, because a person marks the breaths.', 'I copy what is there and nothing else. The breaths are the one place I am allowed an opinion.', 'Bar by bar. Look at the master, look at the sheet, never at both at once.'],
};
export const WATCH_BREATH = ['Breathe here. Not there. Here.', 'BREATHE: a flat hand down the chest. We mark it on the sheet as a tick. Singers ignore it as a tick.', 'A tick over the stave. That is where you breathe. Pencil, so the next person can disagree.', 'Here, after the name. Never in the middle of a word. Some singers have to be told.'];
export const WATCH_DONE = [
  (pc, v, n) => 'There. ' + pc + ', ' + v + ', sheet ' + n + '. Somebody will breathe where I told them, or they will not.',
  (pc, v, n) => 'Done. Now I check it against the master, all of it, again. We are copyists. We do everything twice.',
  (pc, v, n) => pc + ', ' + v + ', sheet ' + n + '. It goes in the drawer tonight and out on Thursday, and back, I hope.',
  (pc, v, n) => 'Sheet ' + n + '. Sixty of these and the ' + v + 's are all on the same page, for once.',
];
export const WATCH_LATE = ['Last sheet of the night. Watch if you like. Quietly; the sweeper is asleep on his feet.', 'One lamp, one sheet, one copyist. I like the house best now.', 'They are wanted tomorrow. So I am here tonight. Stand on the lamp side.', 'Everyone else went at nine. The ink did not.'];
export const WATCH_SHUT = ['Nobody at the desks. The sheets are under their covers and the lamps are out.', 'The desks are shut, the lamps out, the chairs pushed in. Come in the morning: the copyists start at eight.', 'Dark down the row. A sheet left on a desk has a cloth over it, like a cage.', 'The copy house is asleep. So, mostly, are the copyists.'];

// Copying a line yourself at the free desk: the round (sound.js: "Here is your name. / Here it is again. / Hold it, and sing it back.").
export const FREE_OPEN = [
  (n) => n + ', at the next desk: "The free desk. Anybody may sit. There is the master; copy what you see. Rule first."',
  (n) => '"Sitting with us? Good." ' + n + ' passes you a rule and a pen. "The round. Everybody starts with the round."',
  (n) => n + ' clips a clean sheet to the slope for you. "One line of the round. If it is good, it goes in a drawer."',
  (n) => '"The guest desk. It has a wobble. So did the last guest." ' + n + ' sets the master beside your sheet.',
];
export const FREE_STEPS = [
  { prompt: 'The master is clipped beside your sheet.', label: 'Rule the staves', sub: 'four, five lines each', say: ['Elbow down. Draw the rule, not the pen.', 'Good. Slightly uphill. Everyone rules slightly uphill.', 'Four staves. You may now call yourself a beginner.', 'Lines. Most people stop there and frame them.'] },
  { prompt: 'First line of the round.', label: 'Here is your name.', sub: 'F, A, C, and down', say: ['The name. A child hears it five times at once at a naming, a bar apart.', 'Up to C and hold. That is the name being held up for everyone.', 'Good heads. Round, not square. Notes are round.', 'That line has been sung at every naming in Carillon for longer than this house has stood.'] },
  { prompt: 'Second line.', label: 'Here it is again.', sub: 'the same shape, higher', say: ['Again. Up to the top F this time. The name is braver the second time.', 'Watch the leap. Copyists slip on leaps.', 'Again, higher. Every round says the thing twice. So do copyists.', 'Neat. Bar four, your stem is going the wrong way. Turn it. There.'] },
  { prompt: 'Last line.', label: 'Hold it, and sing it back.', sub: 'down to the long F', say: ['Hold it: four beats on the last F. In this air you can hold it longer than you think.', 'Down and home. A semibreve at the end: an empty note, held.', 'Sing it back. That is the motto of the drum, copied by you, slightly uphill.', 'Last bar. The long note. Leave it hollow; it fills when sung.'] },
];
export const BREATH_ASK = 'Where will you mark the breath? (Pencil.)';
export const BREATH_OPTS = [
  { label: 'After "name"', sub: 'end of the first line', value: 'right' },
  { label: 'In the middle of "again"', sub: 'bar four', value: 'mid' },
  { label: 'Nowhere', sub: 'singers know when to breathe', value: 'none' },
];
export const BREATH_SAY = {
  right: ['Breathe there. Good. You have the knack, or you guessed.', 'After the name. That is where everyone breathes, and nobody thanks you for it.', 'Right. A tick over the stave, in pencil. The next copyist will leave it alone.', 'Good. You may now ignore your own tick, like a singer.'],
  mid: ['Not there. Here.', 'In the middle of a word? No. Rub it out. Breathe here. Not there. Here.', 'They would gasp halfway through "again". Pencil: rub it out. After the name.', 'Not in a word. Never in a word. Here.'],
  none: ['They do not. Mark it.', 'Singers know nothing of the kind. Tick it, after the name.', 'Nowhere is where singers breathe when nobody tells them: in the middle of everything. Here.', 'Every sheet gets its breaths. That is what a person is for.'],
};
export const SIGN_SAY = ['Sign the foot. Every copyist does. Small, in the corner.', 'Your name at the bottom, small. If it is wrong, they will know whom to thank.', 'Sign it. A sheet with no name is a sheet nobody read.', 'Initials, in the corner. That is how we know whose breaths they are.'];
export const FREE_END_ASK = 'Your sheet of the round.';
export const FREE_LEAVE = ['Leave it for the lending', 'it goes in a drawer, and on the board for the week'];
export const FREE_KEEP = ['Keep it', 'new paper: 0.13'];
export const FREE_LEFT = [
  'Into the drawer it goes, between sheet sixty and nothing: sheet sixty-one. And on the board, for the week, "copied by a guest".',
  'Pinned on the board under the figures: one sheet of the round, slightly uphill. It will be lent by Thursday.',
  'It stays on the desk to dry, then goes in the drawer. The board gets a new line in chalk: "One, by a guest."',
  'The neighbour pins it to the board. "Somebody will learn the round from yours. They will rule slightly uphill for life."',
];
export const FREE_KEPT = [
  'A sheet of new paper is about 5 g, at about 25 kWh a kilogram: 0.13. Folded once, in your coat.',
  'Yours, then. Five grams of new paper, an eighth of a kay. The house will copy another for the drawer.',
  'Paid for, folded, kept. Nobody here keeps their own; everybody understands why a guest might.',
  'Kept. "Frame it," says the neighbour. "Everybody frames their first. Nobody can read it after."',
];
export const FREE_POOR = ['You have not the eighth of a kay. Leave it for the lending: it is better in a drawer anyway.', 'Short by a little. It goes in the drawer, then. Somebody will learn from it.', 'Not enough in your wallet for new paper. Lend it instead.', 'The paper is 0.13 and you are short. Into the lending it goes.'];
export const FREE_BUSY = ['Your sheet of the round is still drying on this desk.', 'Your sheet is on the slope, signed in the corner. Leave it to dry.', 'The free desk has your round on it. Somebody else may sit tomorrow.', 'Your line of the round, slightly uphill, drying under the lamp.'];
export const FREE_SHUT = ['The free desk is for the daytime. The lamp is out.', 'Nobody to give you a rule and a pen now. Come back after eight.', 'The free desk has a cloth over it for the night.', 'Shut. The master is in its drawer.'];

// A copyist's margin (section 5; notice 27), and Hollis.
export const MARGIN = [
  ['In the margin, in pencil: "Breathe here. Not there. Here."', 'An arrow from the second "here" to a small tick over the stave.'],
  ['In the margin: "Bar nine. The basses always come in early. Written in, twice."', 'Under it, in another hand: "They will still come in early."'],
  ['In the margin: "A tick over the stave is a breath. A tick under it is the copyist being pleased with herself."', 'There is a tick under it.'],
  ['In the margin, faint: "Rubbed out: somebody\'s breath, in ink. Please. Pencil. The next person breathes differently."', 'The ghost of the ink tick is still there.'],
  ['In the margin: "Copied twice, checked against the master. We are copyists. We do everything twice."', 'Initialled twice.'],
];
export const HOLLIS = ['A card over the master desk, framed: "BREATHE. A flat hand down the chest. Copyists mark it on a sheet as a tick. Singers ignore it as a tick." Under it: "Hollis Lindqvist, who taught us the tick."', 'Pinned over the master desk: "We are patient. We are copyists. We do everything twice." It is signed H. L., in a hand older than the house.'];

// The pulp crate (section 5) and the sum.
export const CRATE = ['Too tired to lend. Thank you for your service.', 'Too tired to lend. Thank you for your service.', 'Too tired to lend. Thank you for your service.', 'Too tired to lend. Thank you for your service.'];
export const CRATE_MORE = [
  (n) => n + ' sheets soft as cloth, the notes gone to a rumour. They go down to the Keel for pulp and come back as paper.',
  (n) => n + ' in the crate this month. Each was lent about forty times. The corners went first, then the breaths.',
  (n) => n + ' sheets, tied with tape, a card on top in the librarian\'s hand: "Sing It Back, tenor, 1 to 12. Loved flat."',
  (n) => n + ' tired sheets waiting for the Keel. Somebody has pencilled "thank you" on the top one, under the notes.',
];
export const SUM = [
  'A sheet weighs about 5 g. New paper is about 25 kWh a kilogram: 0.125 kWh a sheet.',
  'A choir of fifty learning twenty pieces a year on new paper would spend 125 kWh. On lent sheets it spends almost nothing.',
  'So every sheet comes back.',
];

// The drawers: piece, then voice (section 5: "SING IT BACK · ALTO · 1 to 60").
export const DRAWER_OPEN = [
  'You slide one out an inch. Sheets lie flat in it, sixty of one voice, each with a pencil tick somewhere.',
  'The drawer runs out on felt and stops itself. Inside, a voice\'s worth of one piece, soft at the corners.',
  'A drawer, shallow as a tray. The sheets in it smell of pencil and of other people\'s coats.',
  'Out an inch, and back. A card in the front: who copied them, and when, and "checked".',
];
export const DRAWER_MORE = {
  peal: ['Down the far end, a drawer is labelled PEAL BOARDS · DRAFTS. The ringers ask for copies of their own boards. The copyists oblige, twice.', 'The block choir\'s drawers are worn pale at the pulls. The elders\' choir\'s are not: they keep their sheets.', 'Thursday\'s pieces are in the waist-high row, where they are quickest to reach at four o\'clock.', 'One drawer is labelled THE TENOR\'S ROPE · NOT MUSIC. Inside, a drawing of a rope with a dip in it.'],
  lending: ['Low drawers for the school choir, where children can reach them, and a sign: one sheet each, not one sheet each AND your friend\'s.', 'A drawer labelled FIXTURES · RING FOUR, emptier than the rest. The spinball sheets are lent more than any part.', 'The bottom row is all Sing It Back: every naming in the block borrows the round, all four parts.', 'One drawer is labelled LOST AND FOUND · NOT OURS. A recipe, a drawing of a horse, and a spinball rule nobody agrees with.'],
};

// The binding bench and, by region, the drafting table (peal) or the fixtures and the homework desks (lending).
export const BINDING = {
  peal: ['Sets sewn in sixes for the block choir, card covers dyed plum and the second colour of its sash. "Thursday\'s," says the card.', 'A peal-board copy in a card folder, for a ringer who wanted his own. Bound twice; the first time the thread was the wrong colour.', 'The elders\' choir, sewn in large print. Every sheet copied with a broader pen, at their asking.', 'A needle, a bone folder, waxed thread, and sixty basses waiting to be one book.'],
  lending: ['The school choir\'s sets, sewn in fours with primrose card. Each has a name in it, and a second name crossed out.', 'The block choir\'s Tuesday piece, bound in slate card. The cover says "Not very good. Come anyway."', 'Spinball fixtures sewn into the back of a part. Nobody here sees anything wrong with that.', 'Waxed thread, a bone folder, a stack of returned sets with their spines gone soft. Mending is half the bench.'],
};
export const DRAFT = ['On the slope, a peal board drafted in pencil to be cut in gilt: "Quarter peal, 1,260 changes, ', 'Drafted for the ringwell, letter by letter: "Quarter peal, 1,260 changes, ', 'A ringer\'s board in pencil, the gilt still to come: "Quarter peal, 1,260 changes, ', 'Squared paper, a rule, and a board in draft: "Quarter peal, 1,260 changes, '];
export const FIXTURES = [
  'The spinball fixtures, ring four, copied fair: "Thursday: Treacleloft v Wash Night, court pitch, 19:00." Fourteen copies wanted by Friday.',
  'The league table, copied for the lending: "1 Second Verse 31 · 2 Handstroke 29 · ... · 9 us." The copyist has written "a strong year for the deck" in the margin.',
  'Fixtures for the school league, a copy for every satchel. The copyist rules the columns as carefully as a stave.',
  'The lending board copied for the block office: "Out tonight: 4 ladders, 11 big pots." Even the board gets a fair copy.',
];
export const HOMEWORK = [
  'Satchels, lunch tins, and a sum: "Two times a hundred and twenty-three is two hundred and forty-six. I did it in my head."',
  'Somebody\'s school choir part with the treble line coloured in, and a spinball drawn in the margin, flying.',
  'A child\'s fair copy of the forty signs, with a drawing for each. BROTH is not one of the forty. It is drawn anyway.',
  'Homework, half done, and a note to a friend: "after this, spinball". Copied, of course, twice.',
];
export const KIDS_LATE = [['It is late.', 'It is home. Home is the main thing. In the basket.'], ['Sorry, it was under the bed.', 'Then the bed is the one to say sorry. In the basket.'], ['It has a spinball print on it.', 'So do half our sheets. In the basket.'], ['My brother had it.', 'Your brother is on the back of the board. Not you. In the basket.']];

// Overheard while you are inside (section 3: peal and lending).
export const OVERHEARD = {
  peal: ['"My mother copied the bass parts for forty years and never sang one. She said they sounded better on paper."', '"Thursday at four the queue is out of the door. Every alto in the block has lost the same page."', '"I copied the old captain\'s boards for thirty years." / "And?" / "He never once spelled his own name right on the draft."', '"You thank the neighbours every Thursday." / "And the copyists?" / "Nobody thanks the copyists. That is how we like it."'],
  lending: ['"The counter says the round is out till Friday." / "It is always out till Friday. Somebody is having a very long naming."', '"Spinball fixtures again?" / "They are lent more than the round." / "Do not tell the choir."', '"Our choir is Tuesdays." / "Is it any good?" / "It is copied very well."', '"She is eight and she has borrowed every treble part in the drawer." / "Does she sing?" / "No. She likes the drawings."'],
};

// The twelve on the back of the board (or however many): who, what, how long.
export function lostLine(name, pc, v, n, yrs) { return name + ': ' + pc + ', ' + v + ', sheet ' + n + '. ' + yrs + (yrs === 1 ? ' year.' : ' years.'); }
