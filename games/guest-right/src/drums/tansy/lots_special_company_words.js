// special.company: what a line company's hall says (content/drums/tansy.md, sections 3.1, 3.6 and 5). Every line a
// player reads in every block has at least four alternatives, picked by the lot's seed; region lines differ by where
// the hall stands (the Line Quarters, the Holdings' one in ten, the Fair Copy's old hands).

// The plays of a season (section 5). Weather is Line Four's alone.
export const PLAYS = ['The Lamp Clock', 'Two Keys', 'A Wedding on the Third', 'The Glide Comes In', 'Mild Year', 'Ninety-Four for Supper'];
export const WEATHER = 'Weather';
// The play about the vats that is on every vote board in a Line quarter, and always loses.
export const VAT_PLAYS = ['Inside Vat Nine', 'Green and White: a play of the lines', 'The Gasket', 'Regrowing', 'Three Days for Flour', 'The Night Shift on Line Forty'];

// The second cloth on the fly bar, by play: what is painted on it. The first is always a street.
export const CLOTH_OF = {
  'The Lamp Clock': 'clock', 'Two Keys': 'door', 'A Wedding on the Third': 'table', 'The Glide Comes In': 'platform',
  'Mild Year': 'beds', 'Ninety-Four for Supper': 'table', 'Weather': 'street2',
};
export const CLOTH_WORDS = {
  street: 'a street: shop fronts, an awning, a lamp post, a door with a number',
  street2: 'a second street, in the rain: the same lamp post, the door numbered 14',
  clock: 'a lamp clock as tall as two players, its hands at ten to six',
  door: 'a carbon-blue door with two keyholes, larger than life',
  table: 'a long table and chairs, painted in a row, no two alike',
  platform: 'a station platform with a glide car drawn in',
  beds: 'runner beds under lamps, rows going away to a painted vanishing point',
};

// The director's lines (section 5), and more by region. At least four everywhere.
export const DIRECTOR = {
  lines: [
    'No vats. We do vats forty hours a week.',
    'Again, from the knock. You\'re late on the knock.',
    'Line Six has a choir now. Let them.',
    'You can watch if you\'re quiet. Heliox carries a whisper to the back row.',
    'Wash first. Don\'t come straight off shift. The stage smells of you otherwise.',
    'The nights lot rehearse at eleven. They are better at it. Don\'t tell them.',
  ],
  holdings: [
    'You can watch if you\'re quiet. Heliox carries a whisper to the back row.',
    'Again, from the knock. You\'re late on the knock.',
    'Children at the back may stay if they don\'t help.',
    'Your father did this part in his line year. He was worse. Again.',
    'No vats. Your grandmother did vats. We are doing a wedding.',
  ],
  faircopy: [
    'Read it back to me. Slower. We have the morning.',
    'Again, from the knock. Forty years on a line and you can\'t come in on a knock.',
    'No vats. We did vats forty years. We\'re doing supper.',
    'You can watch if you\'re quiet. Half of us can\'t hear you anyway.',
    'Cushion under the cane, please. The stage remembers.',
  ],
};
// when there is no rehearsal: what the hall is doing
export const IDLE = [
  'The stage is bare but for the cloth. A stage hand coils a line on the pin rail and says the next call is on the notice.',
  'Rows of folding seats, most of them folded. Somebody has left a cup on the stage\'s lip with a name on it, twice.',
  'The hall is between calls. A player sits on the edge of the stage reading her part with her lips moving.',
  'Chairs, a cloth, a fly bar, and nobody. The tea hatch is shut and has a slate on it: "back for the four o\'clock".',
];
export const SHUT = [
  'Dark but for the lamp by the door. The cloth hangs where they left it, a street with nobody in it.',
  'The seats are folded up, every one. The stage is swept. On the prompt desk a script lies open at the last scene.',
  'A night lamp, the cloth, the fly line tied off on its pin. A card on the pin: "do not touch. we know who you are."',
  'Shut. The ghost lamp stands on the stage, one bare bulb on a stand, as it does in every company\'s hall.',
];

// A rehearsal: a scene played, the director's note, the scene again. By play; four plays share the general set.
export const SCENES = {
  'The Lamp Clock': [['"It is ten to six. It has been ten to six all week."', '"Then the clock is right twice a day and wrong in between, like you."'], ['"Who set it."', '"Nobody sets a lamp clock. You wait for it."']],
  'Two Keys': [['"This is my second key. Keep it."', '"I can\'t keep a key. I keep copies."', '"Then keep the key and I\'ll keep the copy."'], ['"You gave him your second key."', '"I gave him a key. Which one is second is up to him."']],
  'A Wedding on the Third': [['"One punnet between forty, and the bride gets two."', '"Two berries. Not two punnets. Read the card."'], ['"Who has the rings."', '"The rings are in the blue copy. The blue copy is in the other coat."']],
  'The Glide Comes In': [['"Five twelve. If you\'re on it you\'re on it."', '"And if I\'m not?"', '"Five thirteen. The same, and somehow worse."'], ['"She\'s on the glide from Sorrel."', '"Everybody\'s on the glide from Sorrel. That\'s what the glide is."']],
  'Mild Year': [['"A good year. Mild. Nobody talks about a mild year."', '"That is what makes it good."'], ['"Which year was the orange."', '"Ask your grandmother where she was. She\'ll tell you the year."']],
  'Ninety-Four for Supper': [['"Ninety-four of us and a guest on a stool."', '"Sit closer."', '"I\'m as close as a chair goes."'], ['"That chair is kept."', '"For whom?"', '"For as long as it takes."']],
  'Weather': [['"Will it come again tomorrow?"', '"It always comes again."'], ['"An umbrella is a small roof you carry."', '"And it folds up?"', '"And people leave them on glides."']],
};
export const NOTES = [
  'The director stops them with one hand: "Late on the knock. From the knock."',
  'The director: "Louder. No. Clearer. In this air louder is just shouting." They go again.',
  'The director makes a mark in the script, then another in the blue copy under it. "Again."',
  'A pause. The director: "Better. Now do it as if your feet hurt." They do it again, and it is better.',
];
export const AGAIN = [
  'They play it again. This time the knock comes in on time, and the band corner taps a foot.',
  'Again. Somebody at the back, a child, says the last line before the player does, and is hushed.',
  'Again, and the stage hand at the pin rail mouths every word.',
  'Again. It is nearly the same. The director nods, which is a great deal.',
];

// The notice wall (section 5: the season card) and the tea hatch.
export const HATCH = [
  'Bring your cup. Bring your cup back.',
  'Tea at the bell. Cups with names on them, twice: once on the cup, once on the hook.',
  'The urn is the company\'s. The tea is the company\'s. The cup is yours, so bring it.',
  'No vat talk at the hatch. The hatch keeper will pour it over your head.',
];
export const HATCH_DO = [
  'The hatch keeper pours you a cup into a borrowed mug with somebody\'s name on it twice. "Bring it back," she says, and means it.',
  'Tea, in a cup marked SPARE in two hands. You are to bring it back to the hook marked SPARE.',
  'A cup of tea and a look: the look says the cup goes back on its hook, not on the stage.',
  'Tea from the urn, very hot, in a mug with a line number on the handle. Not yours. Bring it back.',
];

// The fly bar's plate (section 5): the block's own figure goes in.
export const FLY_SAY = [
  'The stage hand: "Everything flown comes down a little anti. So we hang it spinward of the mark and it lands on it."',
  'The stage hand: "Let a cloth go and it lands off its mark. That far. Every time. You learn the number for your deck."',
  'The stage hand: "On the rim you\'d hang it further. Up the decks, less. Here, that."',
  'The stage hand: "Two marks on the boards. White is where it stands. Red is where we hang it. Don\'t move either."',
];
export const FLY_DOWN = [
  'You take the line with the stage hand. The other cloth rolls up onto the bar and the street comes down, swinging a hand\'s width anti, and settles on its mark.',
  'You haul. The cloth goes up in a long roll and the street comes down its whole height. The stage hand ties off and writes it in the fly book, twice.',
  'Hand over hand. The other goes up; the street comes down and swings, and stops where the red mark said it would.',
  'You pull, the stage hand pulls. One cloth up, the street down. "Now it\'s in the fly book. Somebody will ask who did that."',
];
export const FLY_DO = [
  'You take the line with the stage hand. The street rolls up onto the bar and the other cloth comes down, swinging a hand\'s width anti, and settles on its mark.',
  'You haul. The cloth goes up in a long roll and the second one comes down its whole height. The stage hand ties off and writes it in the fly book, twice.',
  'Hand over hand. The street goes up; the other comes down and swings, and stops where the red mark said it would.',
  'You pull, the stage hand pulls. One cloth up, one down. "Now it\'s in the fly book," she says, "so it stays like that till the call."',
];
export const FLY_AGAIN = [
  'The fly book has your line in it, white, in the stage hand\'s writing: a guest changed the cloth. It stays till the next call.',
  'The cloth is where you left it. The fly book says so. The stage hand says leave it.',
  'Your line in the fly book, and under it in another hand: "fine. leave it."',
  'The line is tied off on its pin with a card: "flown by a guest. keep it."',
];

// The vote board: a guest may chalk a mark under "guests", which is not counted and is kept.
export const VOTE_SAY = [
  'Thirty-one hands in the company, give or take, and every one of them has voted against the vats.',
  'The losing play gets its four every year. Nobody knows who the four are. Everybody knows.',
  'The vote is Friday. The board is chalked as the votes come in, and copied onto blue when it closes.',
  'Under the board, in a child\'s hand: "can we do the one with the clock again."',
];
export const VOTE_DO = [
  'You chalk a mark in the guests\' column, under the play you would see. It is not counted. It is kept.',
  'One mark, in the guests\' column. The hatch keeper copies it onto the blue sheet without being asked.',
  'You chalk a stroke under the play you would come back for. "Guests aren\'t counted," says a player. "They\'re kept, though."',
  'A mark for the guests. A player reads it, nods, and writes it again on the blue copy, smaller.',
];

// What each region posts on the notice wall beside the season card.
export const REGION_NOTE = {
  lines: [
    ['NO VAT TALK AFTER THE BELL', 'Signed, the company.', 'Underneath: not even good vat talk.', 'Underneath that: there is no good vat talk.'],
    ['COMPANY TALLIES, THIS SEASON', 'Line Four Players: 41 nights, 19,800 in.', 'Line Six Singers: 33 nights, 6,100 in.', 'Line Two Band: every night, nobody counts.'],
    ['SPINBALL, THURSDAY', 'Line Four against Line Eleven.', 'Last time 9 to 2.', 'Line Eleven say the floor favoured us. It is the same floor.'],
  ],
  holdings: [
    ['CHILDREN\'S NIGHT, SATURDAY 15:00', 'One grown-up to three children.', 'Prams at the back.', 'Lids on the snacks.'],
    ['PARTS FOR CHILDREN', 'A wedding needs bridesmaids.', 'A glide needs passengers.', 'Names to the hatch. Two copies.'],
  ],
  faircopy: [
    ['WEATHER, READ ALOUD', 'The first production, 52 years ago.', 'Read in the hall on Sunday.', 'Eight of the first cast. One umbrella.'],
    ['OLD HANDS\' COMPANY', 'Parts read seated. Cushions provided.', 'Callers welcome for the lines.', 'No reading ahead.'],
  ],
};
// The painted line high on the hall's back wall, by region.
export const HALL_LINE = { lines: 'NO VAT TALK AFTER THE BELL', holdings: 'EVERY LINE KEEPS A COMPANY', faircopy: 'READ IT BACK, THEN PLAY IT' };
// the HUD line, by part of the day
export const SUBS = {
  rehearsal: 'rehearsal · watch if you are quiet',
  show: 'tonight · two hundred seats',
  band: 'the band after the late shift',
  idle: 'between calls',
  shut: 'shut · the ghost lamp on',
};
// the old hands' and the families' companies: what the stage is set for
export const STAGE_LOOK = {
  lines: 'Players in line whites with the collar numbers taped over, so they are only players.',
  holdings: 'Players in their own clothes and a cardigan each for the parts, and three children in berry pink being a crowd.',
  faircopy: 'A row of chairs on the stage with a reading stand at each, and canes hooked on the chair backs.',
};
