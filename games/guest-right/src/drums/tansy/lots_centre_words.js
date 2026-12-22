// Tansy's centres: every line the player reads in them (content/drums/tansy.md, sections 3, 4, 5 and 10). {block}, {hall},
// {cook}, {first}, {dish}, {line}, {avenue}, {street} are filled from the block; other braces by the builder.

// ---- the register hall (§5): the hatch keeper, the board, the lectern, the paper copy, the reading
export const REG_FIRST = [
  ['Eat first. Read the board after.', 'Today it is {dish}. {line}', 'The table\'s free. It\'s the Mill\'s, and the Mill is everybody\'s.'],
  ['Bowl, lid, spoon. Today it is {dish}.', '{line}', 'Readings at six. If there\'s one tonight, hold your spoon still.'],
  ['A guest? Then this is the Mill table, and the Mill table is anybody\'s. Today it is {dish}.', '{line}', 'Sit wherever there\'s a lid nobody\'s guarding.'],
  ['Two copies of the board, and the second one\'s the one we trust. Today it is {dish}.', '{line}', 'Lids back on the rack after, rim down.'],
  ['You\'ve found {block} at a good hour. Today it is {dish}.', '{line}', 'Eat. The board will still be there, and so will the paper copy of it.'],
];
export const REG_AGAIN = [
  'Eat first. Read the board after.', 'The table\'s free. It\'s the Mill\'s, and the Mill is everybody\'s.',
  'Readings at six. If there\'s one tonight, hold your spoon still.', 'Two copies of the board. The second one\'s the one we trust.',
  'Seconds on the trolley. Lids back on the rack, rim down, please.', 'If you wipe a table, wipe the one next to it. That\'s the rule in {block}.',
  'Born twenty-odd, died twenty-odd, every year. We\'re never one down for long. Somebody comes.',
];
export const REG_SHUT = [
  ['The shutter is down. A card on it: BREAKFAST AT SEVEN. THE TABLE IS FREE. THE KEEPER IS ASLEEP.'],
  ['Shutter down, lids racked, chairs pushed in square. A slate: BACK AT SEVEN. WRITE IT DOWN IF IT CANNOT WAIT. KEEP A COPY.'],
  ['The hatch is shut. Somebody has left a lidded bowl on the counter with a slip on it: FOR WHOEVER IS LATE. THE BLUE COPY IS UNDER THE BOWL.'],
  ['Shut. The trolley is wiped and parked, and the lid racks are full, every peg.'],
];
export const LECTERN = [
  ['A card on the lectern: "Readings at 18:00. The family stands. Everyone else stays seated and stops eating. Lids on while a name is read."'],
  ['The lectern card: "Readings at 18:00. The family stands on the carpet. Everyone else stays seated, stops eating, and puts their lid on while a name is read."', 'Under it, in pencil: "Please do not ask the clerk to read your name early. You are not dead."'],
  ['"Readings at six. The family stands. The hall sits, stops eating and lids on." The carpet in front of the lectern is worn in two places, where a family\'s feet go.'],
  ['"Readings at 18:00. Lids on while a name is read." A second card, older, says the same thing in smaller writing, because somebody kept the first.'],
];
export const PAPER = [
  'Every line on the board is on this sheet. The sheet goes to the Register. The Register keeps one and sends one to the Spare.',
  'A week to a sheet, in a careful hand, a carbon under each. The sheets go down to the Register on Mondays, and the Register sends its copy up to the Spare.',
  'The paper copy of the board. If the board and the sheet ever disagree, a slip says, neither is to be changed until somebody finds out why.',
  'A shelf of sheets, one for every week, tied in years with tape. Every line on the board is on a sheet, and every sheet has a twin at the Register.',
];
export const BORN_WHERE = ['in Gran\'s chair', 'at the clinic, quickly', 'in the small hours, as is usual', 'on the stair between two decks, by accident', 'at home, in two hours', 'at the clinic on deck {d}', 'during the night price, so the laundry was quiet'];
export const DIED_AFTER = ['who did her line year on line forty and never stopped talking about it', 'who mended every chair in this hall at least once', 'a teacher, sixty-one years', 'who kept the Hollow swap slate', 'who sang in the choir, loudly', 'a keeper at the vaults, forty years', 'who had a punnet every birthday and gave half away', 'who swapped every Hollow turn he was given'];
export const READ_CLOSE = ['Lids off.', 'The clerk closes the book, and the hall picks up its spoons all at once.', 'Somebody at the back says "Welcome," and the lids come off down the room.', 'The family sits. The hall breathes out. Lids off.'];

// ---- the register hall by region
export const QUIET_NOTE = [
  ['QUIET BEFORE TEN. Night keepers sleep on decks 30 to 33. Write it down instead. Keep a copy.'],
  ['QUIET BEFORE TEN. If you must say something before ten, say it on a slip, and keep the blue.'],
  ['The reading bay: "Quiet before ten and after it. Felt on the walls is not a dare."'],
  ['"Reading tables: one book, one lamp, one person. Whispering is speaking. Write it down instead."'],
];
export const CHOIR_NOTE = [
  ['Choir, Tuesdays at 19:00. We are nine and we are working on it. The Line Six Singers are not welcome to come and help.'],
  ['Choir, Tuesdays at seven, the far bay. Holdings voices wanted. Line voices also wanted, but they will be asleep.'],
  ['Choir: nine voices, three namings this year, one complaint. Tuesdays at seven. The complaint is welcome too.'],
  ['Choir practice, Tuesdays. Music on the stands. Please do not take the stands home. They are the choir\'s and the choir is short of stands.'],
];
export const PETITION_DAY = {
  Tuesday: 'PETITION · That the High decks go by age, as they do next door · 8,598,316 names · needed for the ballot 8,500,000 · counted Thursday noon',
  Wednesday: 'PETITION · That the High decks go by age, as they do next door · 8,607,011 names · needed for the ballot 8,500,000 · counted Thursday noon',
  Thursday: 'PETITION · That the High decks go by age · 8,612,904 names · needed 8,500,000 · counted Thursday noon',
  after: 'PETITION · counted Thursday noon · 8,612,904 names, more than the 8,500,000 needed · to the ballot on Booking Day',
};
export const PETITION_UNDER = [
  'Chalked under it: Next door is Sorrel. Sorrel also says lids on. We do not take all our advice from Sorrel.',
  'Chalked under it: We are not bitter. We are counting.',
  'Chalked under it: Thank you. Next table Thursday, after the count, with cake.',
  'Chalked under it: To the person who signed as "Line Six": we know. You are counted once.',
];
export const PEN = [
  ['"Sign it, love." She looks at you again. "You\'re a guest, you can\'t. Then hold the pen for me."', 'You hold the pen on its string while she signs, slowly, in two copies.'],
  ['"Guests can\'t sign. Guests can hold the pen. My hands aren\'t what they were." She signs twice, once on the white and once, harder, through to the blue.'],
  ['"Sixty years I taught. A boy I taught to spell does one year on a line and goes up before me." She signs. "Hold that steady. Thank you."'],
  ['"I\'m not against the vats. I eat from the vats. I\'m against the queue." You hold the pen. She signs both copies and ties a gold ribbon on the ledger\'s string.'],
];
export const STAYER_TALK = [
  'Thirty-nine in a hundred last time. In a drum this size that\'s sixty-six million people who\'d like a lift.',
  'Grandmother, mother, me and the baby, all in one place. The heir\'s forty-four and still waiting. She\'s very patient. She has to be.',
  'I\'ve never been in a vat hall. Ninety-eight years. They give tours. I never liked to ask.',
  'We\'ll lose. We\'ll lose politely. And have cake.',
  'Sixty-one years teaching, and they tell me to queue behind a boy who did one on the racks. He\'s a nice boy. I taught him.',
];
export const HARTSEASE_NOTE = ['Third chair at Hartsease: Brynja Quaresma, by leave. Welcome, Brynja. The block has 8 now. We counted.'];

// ---- the boardhall (§5): the Board copy, the urn's rule, the hatch, the lifers, the slip, the lamp
export const BOARD_KEEPER = [
  ['Shift tables at the front. Everybody else at the back. Lids on: the hands eat fast.', 'Today it is {dish}. {line}'],
  ['Going shift or coming? Neither. Then a guest. Back tables, and welcome. Today it is {dish}.', '{line}'],
  ['Today it is {dish}. {line}', 'If the bell goes while you\'re eating, keep eating. It\'s not your shift.'],
  ['Breakfast, supper, it depends which end of a shift you\'re at. Today it is {dish}.', '{line}', 'Back tables. The front ones are for people with a bell to catch.'],
];
export const BOARD_AGAIN = [
  'Shift tables at the front. Everybody else at the back.', 'Lids on, the hands eat fast.', 'Thirty in, thirty out, five minutes. Stand by the urn if you want to watch.',
  'No vat talk after the bell. You\'ll hear it anyway.', 'The tea\'s from the loop. It\'s hot enough to argue with.', 'Read the Board before you ask me about it. Everybody does.',
];
export const LIFERS = [
  'White\'s not bad. White\'s a line doing what it should, growing back from the library\'s copy.',
  'Three days for protein flour. A week for the fungi. Line {w0}\'s been white since Monday.',
  'I can tell you which pump is going by the sound of the breakfast.',
  'Read the Board, eat your breakfast, go to work. That\'s forty years.',
  '"Six white." "Same six as yesterday?" "Five of them." Line {w1} is new today.',
  'Line {w2} went white at the change. Somebody\'s gone to the library with a cold box, and the library will want it back.',
  'Thirty-one years on four. My knees are on four. The rest of me is in the play.',
];
export const URN_RULE = [
  ['Painted over the urn: NO VAT TALK AFTER THE BELL.', 'Under it, in another hand: Unless it\'s line six.'],
  ['NO VAT TALK AFTER THE BELL. Signed, the hall.', 'Underneath: Not even good vat talk. Underneath that: There is no good vat talk.'],
  ['NO VAT TALK AFTER THE BELL, in red, on cream, the paint chipped where people lean.', 'Somebody has added, small: "How was the shift?" "Vats." "Right. How was the rest of it?"'],
  ['NO VAT TALK AFTER THE BELL.', 'Chalked beside it, and rubbed out, and chalked again: LINE SIX.'],
];
export const BOOTS = [
  'Work boots in pairs on the racks, the line number chalked on each heel: 4, 4, 11, 40, 6. Somebody has chalked LINE SIX on a pair that is plainly line two\'s.',
  'Boots by the door, heels out, numbers in chalk. A mask in a net bag hangs on the end of the rack. Masks are never worn in the street.',
  'The boot racks: two shelves, pairs in rows, a number chalked on every heel so the hands can find theirs at a run at ten to six.',
  'A pair of new boots among the old, the chalk on the heel still neat: a line-year hand, first week, line {w0}.',
];
export const SLIP = [
  'The keeper tears a slip off along the perforation: BREAKFAST · ONE · GUEST. The white goes on the spike. The blue is yours.',
  'A slip from the book: SUPPER · ONE · GUEST · {block}. The white on the spike with the others; the blue copy handed over the hatch.',
  'One slip, torn twice: once for the spike, once for you. The keeper does not look up. "Everybody gets a slip. The Mill likes to know."',
  'MEAL · ONE · A GUEST · NO LINE. The keeper spikes the white and hands you the blue. "Keep it. Everyone will ask."',
];
export const LAMP_NOTE = ['Board copy in this hall: lamp {n} has gone. It is not a white line. It is a lamp. Mender called.', 'Board copy: lamp {n} is dark. That is the lamp, not the line. Somebody write the mender a slip.'];
export const LAMP_MENDED = ['Lamp {n} mended. Thank you to the guest who wrote it twice.', 'Lamp {n} is new. The mender says the old one was older than the line.'];
export const GATE_NOTE = [
  'THE GATE · out today 931,400 punnets · back 6,200 crates · held 2 (seal broken, we are looking) · spot checks 1 in 50 · first glide 05:12',
  'To Sorrel\'s Gate: yes, we know you check one in fifty. We check every one. Sorrel may check them twice if it likes.',
  'Seconds this morning: punnets too light to certify, twelve berries a table. The twelfth person complains. It is tradition.',
  'First glide\'s five twelve. If you\'re on it you\'re on it. If you\'re not, it\'s the five thirteen, which is the same and somehow worse.',
];
export const BAND_NOTE = ['Reels after the late shift. The Line Two Band plays every night. Nobody counts.', 'The band, after the bell, if they are awake. Requests to the fiddle. Not to the drum.', 'Company band: Fridays the reel, Tuesdays the slow ones. No vat songs. Line six has some. Line six may keep them.'];

// ---- the house hall (§5, §3.4, Pilar in §9)
export const COOK_FIRST = [
  ['Sit. Closer. {Members} of us and you.', 'Tonight it is {dish}. {line}'],
  ['{where}', 'Tonight it is {dish}. {line}'],
  ['That chair\'s kept. Don\'t. It\'s not superstition, it\'s manners. Take a stool.', 'Tonight it is {dish}.', 'Lids off when it reaches you. Not before.'],
  ['A stool by the door, a plate, a lid. Tonight it is {dish}.', '{line}', 'Pass it down. It comes back up.'],
];
export const COOK_AGAIN = [
  'Sit. Closer. {Members} of us and you.', 'That chair\'s kept. Don\'t. It\'s not superstition, it\'s manners.', 'Lids off when it reaches you. Not before.',
  'Two copies of the supper slate. One for the door. One for me, so I know what I said I\'d cook.', 'Elected at thirty. I\'ve had the same chair since, and I\'d fight you for it, if we did that here.',
  'Draw Day? We cook. Somebody has to feed the rail.', 'My brother has two children and a place. I have ninety-four people and a hall. We each think the other got the better deal.',
];
export const PILAR = [
  'Room seven. The lamp\'s turned all the way down. They always do that. Turn it up.',
  'Don\'t ask me about strawberries. I\'m a cook. I\'ve cooked with eleven in nineteen years.',
  'Vats, strawberries, the draw. That\'s all anybody from outside wants to talk about. Ask me about the crumble.',
  'Ninety-four members, two kept seats and you on a stool. Closer. Nobody bites in a house.',
  'Two copies of the supper slate. One for the door. One for me, so I know what I said I\'d cook.',
];
export const KEPT_WHY = ['away, married late', 'away, nursing a sister in Coopside', 'away, a season in Sorrel', 'away, at the clinic', 'away, gone up to see a grandson', 'away, on a long visit to Chervil', 'away, and writing every week', 'away, nine years'];
export const KEPT_SEE = [
  'A plate, a napkin folded on the seat, and nobody in it. The pendant over it is not lit.',
  'The napkin has been folded the same way so long the fold is pressed in. The lamp above it is dark until its keeper comes home.',
  'Somebody has set a lidded bowl at the kept place anyway, covered, for manners.',
  'Two members either side of it have left exactly a chair\'s room, and talk across it as if it were full.',
];
export const HOUSE_SHUT = [
  ['The hall is swept and the table is bare to the wood. Ninety-odd chairs pushed in, every plate on its chair back. A slate: SUPPER AT HALF PAST SIX.'],
  ['Dark but for the kitchen\'s night lamp. The supper slate is wiped, and the morning\'s already written on the cook\'s copy.'],
  ['The house is asleep. The kept seats have their napkins on them still.'],
];
export const BADGES = [
  'A shelf of house badges on hooks, brass discs on gold cords, for members who have gone out without theirs. A card: TAKE YOURS. NOT HIS.',
  'House badges on a shelf by the door. "It\'s how the hall knows you\'ve come home," says a member, taking one that is not hers. "That\'s mine. Yours is on the hook."',
  'A shelf of spare badges and one lost-and-found card: "Lost: a house badge, brass, cord frayed. Without it I am a woman in a corridor."',
  'Badges on hooks. One cord is new and the disc is old: a mend, and a name scratched twice on the back.',
];
export const STOOLS = ['A rack of guests\' stools by the door, the seats worn pale.', 'Stools for guests, stacked. There are always more stools than guests, and always one guest more than expected.', 'The guests\' stools, each with a luggage label tied on: where the last guest who sat on it was from.'];
export const HOUSE_SEAT_PRICE = 0.5;

// ---- the fair hall (§5, §3.6)
export const FAIR_KEEPER = [
  'Box 14\'s from the Spare. Ink\'s gone brown. Write it out fresh.', 'A disagreement isn\'t a mistake. It\'s a question. We pin it up.',
  'Nobody changes a copy to match the other one. That\'s how you lose both.', 'Sit, if you like. You\'ve a clear voice. Most guests mumble.',
  'Callers wanted, Tuesday mornings. Clear voice. No need to have served.', 'No reading ahead. If you are reading ahead you are not reading.',
];
export const FAIR_HATCH = [
  ['The Mill table\'s at this end. Callers eat first; their voices need it. Today it is {dish}.', '{line}'],
  ['Today it is {dish}. {line}', 'Eat here, read there. No soup on the desks.'],
  ['Partners wait here while the pairs finish a box. Today it is {dish}.', '{line}'],
  ['A bowl for you. Today it is {dish}.', '{line}', 'If you hear a pair stop reading, a disagreement\'s been found. Then the whole hall stops.'],
];
export const DESK_CARD = [
  'Caller reads. Hand writes. Hand reads back. Both agree, then the next line. No reading ahead.',
  'The desk card: "Caller reads. Hand writes. Hand reads back. Both agree, then the next line." Somebody has underlined "both".',
  '"Caller reads, hand writes, hand reads back. Both agree, then the next line. No reading ahead." Under it, in a shaky hand: "And no singing the minutes."',
];
// a line a hand is waiting to have called: [what it is, the first copy's line]
export const CALL_LINES = [
  ['a will, Szekely family', '"Two keys to the door, one for Teodor."'],
  ['the minutes of line two, the forty-first year', '"Pump three stopped at ten past four and was going again by twenty past."'],
  ['a letter, from a lodger to her mother', '"The room is small and the hall is large and nobody here has ever asked me to be quiet."'],
  ['a recipe for rack crumble', '"Starch, sugar, fat, and every berry too small for a punnet. Count them in."'],
  ['a school register, Agesby First School', '"Femi Adjei, aged six, present, and asked twice when it was lunch."'],
  ['a swap book, Copythorpe', '"Swap 41,206: Oduya, dawn, Tuesday, for Quist, noon, Saturday. Witnessed."'],
  ['a programme, the Line Six Singers\' first night', '"Seven voices and a stool for the conductor, who will not sit on it."'],
  ['a letter from Dulse, by light', '"The tide came up under the mill again, and we let it, and it went."'],
];
export const CALL_AFTER = [
  'She writes it, slowly, and reads it back to you exactly. "Agreed," she says. "Next line." Then, kinder: "That\'ll do. My caller\'s back at eleven."',
  '"Read it back," you say, because the card says so. She does. "Agreed." Two old hands at the next desk nod without looking up.',
  'She reads it back and stops at a comma you did not say. You say it again with the comma. "Agreed."',
  '"Agreed. Clear voice. You\'d be welcome on a Tuesday." She blots the line and turns the sheet.',
];
// disagreements pinned up in both versions: [paper, first copy, Spare copy]
export const DISAGREE = [
  ['Recipe for green broth, Afolabi family', 'a pinch of salt', 'a punch of salt'],
  ['A letter, unsigned', 'Dear Brynja', 'Dearest'],
  ['A will, Rosales family', 'the chair to Mina', 'the chairs to Mina'],
  ['Minutes of line two', 'pump three stopped', 'pump eight stopped'],
  ['A naming card, Copythorpe', 'Mette, seven pounds', 'Mette, seven'],
  ['A recipe for rack crumble, Hovland', 'a cup of starch', 'a cut of starch'],
  ['Letters from Dulse, a reading', '37 light-seconds old', '73 light-seconds old'],
  ['Swap book, decks 52 to 54', 'dawn, Tuesday', 'dawn, Thursday'],
  ['A school form, Agesby', 'bring both cards', 'bring both copies'],
  ['A song of the Line Six Singers', 'eleven voices', 'seven voices'],
];
export const DIS_SEE = [
  'Neither copy may be changed until somebody finds out. The cards stay up, side by side, as long as it takes.',
  'Under the board, a box of cards marked FOUND OUT, tied with string. Most of them are about salt, or a comma.',
  'A card at the top: "If you know the family, they will know. Neither copy may be changed until somebody finds out."',
  'One card has been up so long the pin has rusted. Somebody has written "still open" under it, and the date, twice.',
];
