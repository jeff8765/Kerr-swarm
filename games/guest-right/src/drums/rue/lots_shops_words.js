// Words for Rue's blight bars and skate menders (content/drums/rue.md: §5 Shops, §3 the regions' notices and talk, §4
// the dishes, §10). Every line read in every block has at least four alternatives; each region has its own.
// "{x}" is filled in by the builder.

// ---------------------------------------------------------------------------------------------------------------
// The blight bar
// ---------------------------------------------------------------------------------------------------------------
// When a bar is open, by region (the Kitchens till one, as the Blight Kitchen's queue; the Shifts by night)
export const BAR_HOURS = { kitchens: [7, 1], shifts: [21, 9], lodgings: [6, 2], fallows: [7, 21], middlings: [7, 22], stillwater: [8, 20], handsels: [8, 19] };

// The menu (§5 and eating-out.md); the region's own extra after it
export const MENU = [
  { id: 'toastie', name: 'Blight-cheese toastie', price: 0.45, desc: 'Yesterday\'s bread, fat and the smell of cheese, griddled till it blisters.' },
  { id: 'crackling', name: 'Crackling "steak"', price: 0.35, desc: 'Puffed starch under chilli and black vinegar.' },
  { id: 'pie', name: 'Mock apple pie', price: 0.30, desc: 'Crackers, sugar, cream of tartar, cinnamon. From under the bell.' },
  { id: 'broth', name: 'Thin broth, very hot', price: 0.20, desc: 'With a crackle of puffed starch on top.' },
];
export const EXTRA = {
  kitchens: { id: 'seconds', name: 'Puffed starch, seconds', price: 0.05, desc: 'A bag. They crackle. They are not steak. Nothing is.', board: 'Starch seconds, a bag|0.05' },
  shifts: { id: 'riceball', name: 'Broth and a rice ball', price: 0.30, desc: 'Thin and very hot, and a sticky rice ball in a paper twist. Lids on, even at four.', board: 'Broth and a rice ball|0.30' },
  lodgings: { id: 'forward', name: 'A toastie on the slate', price: 0.45, desc: 'Paid now, eaten later by whoever is short this week. Your mark goes on the slate.', board: 'One on the slate|0.45' },
  fallows: { id: 'small', name: 'A small plate of pie', price: 0.15, desc: 'Half a slice on a small plate, for small people and the people with them.', board: 'Small plate of pie|0.15' },
  middlings: { id: 'usual', name: 'The usual', price: 0.45, desc: 'Whatever you had last time. Here, that is a toastie.', board: 'The usual|0.45' },
  stillwater: { id: 'tea', name: 'Tea, a pot', price: 0.02, desc: 'A small pot, to drink quietly.', board: 'Tea, a pot|0.02' },
  handsels: { id: 'soft', name: 'Pie, soft crust', price: 0.30, desc: 'The same pie with the crust left off. Ask, and nobody will say a thing.', board: 'Soft crust|ask' },
};

// Eating: what each dish is like, in two beats (§4 and §5; the blight told in the eating)
export const EAT = {
  toastie: [
    ['Yesterday\'s bread, fat and the smell of cheese, griddled till it blisters. The first bite is too hot and you breathe out round it.', 'Steam, salt, a crust that cracks. You go back for a second bite before the first is finished.', 'It comes on a lidded plate. Lid off: the smell of cheese fills your end of the counter.'],
    ['There is no cheese in it. There never was. The smell comes in a bottle from the flavour rack, and the rest is starch and fat. It is good anyway.', 'You look for the cheese and there is none: starch, fat, and the smell, which comes in a bottle. Nobody at the counter finds this strange.'],
  ],
  crackling: [
    ['Puffed starch under chilli and black vinegar. It shatters when you bite, loud enough that the next stool looks round.', 'A heap of crisp pale shards, dark with vinegar at the edges. The crackle is louder than you expected, and you are not the only one making it.'],
    ['There is no meat in it, and no vat protein either. It is called steak after what it stood in for.', 'It tastes of chilli, vinegar and crunch. Whatever the name promises, the crunch is what you are paying for.'],
  ],
  pie: [
    ['Crackers, sugar, cream of tartar, cinnamon. Soft, sharp, a little gritty, warm from under the bell.', 'A wedge cut from under the glass. Sweet, then sour at the back of the tongue, then cinnamon.'],
    ['It tastes of something you cannot place, and neither can anyone at the counter. It is meant to taste of an apple none of them has eaten.', 'It is very nearly like something. Nobody here can tell you what, because nobody here has had what it is like.'],
  ],
  broth: [
    ['Thin and very hot, with a crackle of puffed starch on top. You drink it before it stops being very hot, which in this air is quickly.', 'Mill stock, a little salt, the crackle going soft as you drink.'],
    ['It is what the Ring Counter gives everyone off the glide, and what the night shift has at four.', 'Thin, yes. Hot, very. The crackle on top is there so that it feels like something.'],
  ],
  seconds: [['A paper bag of broken puffed starch. It crackles in the bag before you open it.'], ['They are seconds because they broke. They taste exactly like firsts.']],
  riceball: [['The broth first, very hot. Then the rice ball, which stays warm longer than the broth does.'], ['Lid on, even at four, the cook says. You keep it on.']],
  small: [['Half a slice on a small plate with a painted rim.'], ['It is the same pie. It feels like a present.']],
  usual: [['The cook has the toastie on the griddle before you finish saying it.'], ['There is no cheese in it. There never was. The smell comes in a bottle.']],
  tea: [['A small pot and a cup with a lid. You pour as quietly as you can.'], ['Everyone else at the counter is pouring quietly too.']],
  soft: [['The pie with its crust left off, in a bowl, with a spoon.'], ['It tastes of an apple none of them has eaten, more so without the crust.']],
};

// The cook, as you eat: the hard year in pieces, one piece to a dish (people.md: a Fusarium blight took two vat lines)
export const COOK_TELLS = {
  toastie: ['When the lines went there was starch and sugar and fat, and nothing else for months. So we made the starch smell of what we missed.', 'The smell is the cheese. My nan said that the whole blight year, and she was right, and she still says it.'],
  crackling: ['A mould got into the vats. Line Two and Line Five, both gone in a week. A fifth of the protein on the Low decks. This is what we fried instead.', 'No protein for a hundred and forty days on two lines. You can\'t fry what isn\'t there. You can fry starch till it sounds like something.'],
  pie: ['Nobody had an apple then and nobody has one now. We had crackers and cream of tartar. It\'s like describing a colour to a lamp.', 'Pie was for the children, that year. Something sweet that wasn\'t rationed. Now it\'s for everybody.'],
  broth: ['Thin broth was the whole menu, the first month. We put the crackle on top so it would feel like more.', 'That year the broth was thinner than this. We don\'t make it that thin now. We make it this thin to remember.'],
};
export const ATE_ALL = 'Toastie, crackling, pie: the whole blight menu, eaten. The hard year\'s cooking, kept in a good one.';

// What a regular says, beside you, after you have eaten (§3.3 and §10)
export const REGULAR_SAYS = [
  ['My nan fried the first crackling the week the lines went. She still won\'t eat it.'],
  ['Line Five came back on the hundred and fortieth day. We\'d got used to this by then. We kept it.'],
  ['Sixty years we\'ve been cooking this.', '(the cook) Ten, Gran.', 'Felt like sixty.'],
  ['Lovage sent a critic. He had four toasties and wrote "adequate".'],
  ['Herb Row comes here to eat, then goes home and says it\'s sad here. With crumbs down its front.'],
  ['I was eleven the year the lines went. Starch for breakfast, starch for tea. Then somebody put vinegar on it, and that was the first good day.'],
  ['Everyone upstairs thinks the Count is about babies. The menu remembers it was about this.'],
  ['Cinnamon. Then more cinnamon. Then stop.', 'That\'s not a recipe.', 'That\'s the recipe.'],
];

// The cook's own lines (§5, four or more by seed), then the region's
export const COOK_LINES = [
  'Griddled till it blisters. Mind the roof of your mouth.',
  'We learned it in a hard year and kept it in a good one.',
  'Nobody on this deck has eaten an apple. Everybody on this deck has an opinion about apple.',
  'Crackle first, then talk.',
  'Lid on. Walk it to your stool. Then lid off.',
  'The crackle is the point. The steak was never the point.',
  'We keep this menu at par. Which means it\'s fine. Which means it\'s always fine.',
  'Fry once, for everybody. It\'s the only way the kays come out.',
  'A toastie\'s three minutes on a griddle I share with six. That\'s nearly nothing in kays. You\'re paying for the smell, and for me.',
];
export const COOK_REGION = {
  kitchens: ['Herb Row comes here to eat, then goes home and says it\'s sad here. With crumbs down its front.', 'Kitchen Row tally this week: toasties sixty-one thousand and change, complaints three. One of them was about the stools.', 'Visitors keep the lid on till it reaches them. Good. Somebody\'s friend didn\'t, last week.', 'Lovage sent a critic. He had four toasties and wrote "adequate". Four.'],
  shifts: ['Morning. Or night. Same thing, love.', 'Broth all night, thin and very hot. Lids on, even at four.', 'Line Five come in at half five in white boots and eat standing up. I fry for them first.', 'Whisper going out. The street\'s asleep and very fond of you.'],
  lodgings: ['Two Thirds, one toastie, cut with a ruler. Every night. They measure.', 'Chervil pays six an hour. Chervil also charges you more for this.', 'Seconds after nine at half price. The Thirds know the clock better than I do.', 'Toasties on the slate for whoever\'s short. Somebody always is, and somebody always pays one on.'],
  fallows: ['Draw night\'s Wednesday. I stay open till the last name, for the ones who don\'t want the hall.', 'Licence last week, the fourth floor. They had two crackling and cried on the second. Good crying.', 'The small plates are for the small ones. There aren\'t many. They get the painted rims.', 'I\'m not asking when. I\'m asking whether you\'ve eaten.'],
  middlings: ['Same order for eleven years, some of them. I start the toastie when the door opens.', 'Tidemark lost again. Tidemark\'s rebuilding.', 'The Count\'s a number. The toastie is a fact.', 'Choir night they come in hoarse and order broth. Except the one who can hold a note. She has the crackling.'],
  stillwater: ['Quietly, please. They can hear crackling in the reading hall.', 'Swapped-in couples order the pie and ask what\'s in it. Then they join the stair rota.', 'Nobody here asks when. Nobody here asks anything. They point.', 'I don\'t fry after eight. The pool gets ripples, they tell me. I don\'t believe them, but I don\'t fry.'],
  handsels: ['Soft crust if you ask. Nobody asks. They\'d rather lose a tooth.', 'They had three each, my regulars. I hear about all the grandchildren on Tuesdays.', 'At half a g the crackling comes off the plate if you laugh. They laugh.', 'Some of them were cooking this the first week. They tell me I fry it wrong. I fry it the way they taught me.'],
};

// A cook's habit, by seed: [what the board or a regular says of it, what the cook says]
export const HABITS = [
  ['taps the spatula twice on the griddle before every toastie', 'Two taps. My nan did two. I do two.'],
  ['cuts the crackling with scissors, never a knife', 'Scissors. A knife crushes it. Scissors let it crackle.'],
  ['keeps a pie under the bell ten minutes before it may be cut', 'Ten minutes under the glass. The cinnamon settles. Don\'t ask me how.'],
  ['chalks every order on the slate in five-bar gates', 'Gates of five. I can see the whole day from here.'],
  ['will not drop the basket till three orders are waiting', 'Three in the basket or none. Fry once.'],
  ['counts every lid back in, out loud', 'Forty-one out, forty back. Somebody has a lid in their bag.'],
  ['gives the first toastie of the day to whoever swept the street', 'First one\'s for the broom. Always has been.'],
  ['puts the vinegar on by eye and says they have never been wrong', 'By eye. Measuring is for people who are wrong.'],
];
// Regulars, by seed ({n}: a name from the drum's lists)
export const REGULARS = [
  '{n}, from the flat above, who has had the crackling at the end stool every day for six years',
  '{n}, a board hand off the night shift, who eats with their eyes shut',
  'two Thirds sharing one toastie, cutting it with a ruler',
  '{n}, ninety-odd, who orders the pie and eats the crust first',
  '{n}, who sends nothing back and compliments everything in chalk',
  'a couple with yellow draw cards in their top pockets, splitting a broth',
  '{n}, who comes in for the smell and stays for the broth',
  '{n}, a cook from the next bar, eating someone else\'s crackling to check',
];
// The pie card (§5), four and more
export const PIE_CARD = 'Mock apple pie. Crackers, sugar, cream of tartar, cinnamon. If you have eaten a real apple, tell us how close.';
// and under it, by seed, what people have written back
export const PIE_REPLIES = [
  'Under it, in pencil: "Closer than you\'d think. A visitor, Herb Row." Under that: "He was being kind."',
  'Under it, in three hands: "more sour" "less sour" "it\'s perfect, leave it alone".',
  'Under it, in a child\'s hand: "what is an apple".',
  'Under it: "Ten minutes under the glass before it is cut. The cinnamon settles."',
  'Under it, in green ink: "Nobody who has eaten one has ever come in. We keep asking."',
  'Under it, crossed out several times: an argument about whether it needs more sour.',
];
// When the bar is shut
export const BAR_SHUT = [
  'The shutter is half down. Chalked on it: OPEN AT {open}. CRACKLE FIRST.',
  'Stools up on the counter, the griddle black and cold. A slate in the window: back at {open}.',
  'Shut. The bell is empty and the fryer has its lid on. Open at {open}.',
  'Dark behind the counter, the lids stacked, the floor swept. Chalked on the glass: {open}, and not a minute before.',
];
export const BAR_SHUT_SHIFTS = ['Shut by day. The cook is asleep upstairs. Chalked on the shutter: 21:00. Knock and I will remember your face.', 'ASLEEP · 07:00 TO 15:00 · OPEN 21:00. The griddle is cold. The whole street is asleep.'];

// The notice on the side wall, by region (§3 notices, the bar's own)
export const BAR_NOTICE = {
  kitchens: [['BLIGHT MENU', 'we keep this menu at par'], ['Visitors', 'the lid stays on', 'until it reaches you', 'we know you know'], ['Wanted', 'a cook who has eaten an apple', 'for reference only'], ['No Count talk', 'at this counter', 'it is on every platform'], ['Market night Fridays', 'stalls 0.6', 'bring a lid back']],
  shifts: [['Broth all night', 'thin and very hot 0.20', 'with a rice ball 0.30', 'lids on, even at four'], ['Tonight', 'Line Five 22:00', 'Sort Hall 23:00', 'Library watch 01:00'], ['Waltz night', 'the rink, after four', 'crackling after that']],
  lodgings: [['Seconds after nine', 'half price', 'while they last'], ['On the slate', 'toasties paid on', 'for whoever is short'], ['Glide to Chervil 06:40', 'Chervil pays six', 'Chervil charges more']],
  fallows: [['Draw night Wednesday', 'open till the last name'], ['Small plates', 'for small people', 'and the people with them'], ['Choir Tuesdays', 'eleven altos', 'broth after, for the throats']],
  middlings: [['Middle League', 'Sluicegate 14 · Plumbline 12', 'Even Keel 12 · Tidemark 3', '(rebuilding)'], ['Choir Thursdays', 'toasties after', 'for whoever held the note'], ['Same as usual', 'just nod']],
  stillwater: [['Quietly', 'the reading hall is next door', 'crackle with your mouth shut'], ['Tea, a pot 0.02', 'at the door'], ['No fry after 20:00', 'the pool, they say']],
  handsels: [['Soft crust', 'ask, and nobody', 'will say a thing'], ['Tea dance', 'Mondays and Thursdays', 'pie after, four to seven'], ['Benches', 'for those who would', 'rather not climb a stool']],
};
// The bar's tally slate (a regular's figures, by seed), read as a list
export const TALLY_LINES = ['The bar\'s own tally slate, in {hand}: toasties {t}, crackling {c}, pies {p}, complaints {x}, compliments chalked {k}.', 'Chalked on the end of the counter: today so far, {t} toasties and {p} pies. Lids out {l}, back {b}.'];

// ---------------------------------------------------------------------------------------------------------------
// The skate mender
// ---------------------------------------------------------------------------------------------------------------
export const SKATE_HOURS = { shifts: [15, 4], lodgings: [16, 23], middlings: [9, 18], kitchens: [10, 20] };
export const SKATE_MENU = [
  { id: 'wheels', name: 'Wheels, a set', price: 1.2, desc: 'Four wheels, pressed on while you wait, bearings oiled.' },
  { id: 'reline', name: 'Relining, an hour', price: 2.6, desc: 'New lining in an old boot, at the price of an hour.' },
  { id: 'hire', name: 'Hire by the week', price: 1.5, desc: 'A pair from the rack, your size, back next week.' },
  { id: 'socks', name: 'Socks', price: 0.05, desc: 'A pair, darned at the heel already.' },
];
export const SKATE_BOOT = [
  'Inside: four names, three of them crossed out, all in different hands.',
  'Inside the tongue: {a}, {b}, crossed out; {c}, crossed out; {d}, in fresh ink.',
  'Inside: "{a}, Waltz Time rink, year two". Under it, smaller: "{b}, who is having them now".',
  'Inside, three names and a date for each, and a fourth line left blank for whoever is next.',
  'Inside: "Left wheels worn first. That is how you know it went round the right way."',
];
export const SKATE_LINES = [
  'Every rink in Rue goes the same way round. The left wheels know it.',
  'Fall light and you\'ll keep your skates longer.',
  'These were my aunt\'s. She skated the Roundhouse when it shut at the first train and nobody asked for four more minutes.',
  'Anticlockwise only. So the left wheels go first. Swap them over at a month and you get a second month.',
  'A boot lasts four owners if they\'re kind to it. Most aren\'t. They are kind to the next one.',
  'Heavy side wears the wheels. Light side wears the boots, from the landings.',
];
export const SKATE_REGION = {
  shifts: ['Straight off the line at six, they bring me a wheel and go to bed. I\'ve it done by three.', 'Waltzes after four. No marches. A march on skates is how you end up on the falls board.', 'Four minutes. That\'s the whole fight at the Roundhouse. I\'d stay open the four minutes, me. I\'ve no line to start.'],
  lodgings: ['Thirds hire by the week, every week, for years. Cheaper to buy. They don\'t have a cupboard.', 'Skates on hooks outside every door in this quarter. Mine are the ones that roll.', 'Whoever skated in their sleep in flat 9-40: I have your wheels. They were worn on one side only.'],
  middlings: ['Children\'s hour at four on the block rink. Six regulars. I size their boots on the stool there.', 'Middlings skate in the evening and fall in the morning, getting out of bed.', 'I mend for the clubs. Registry Walk wear their toes out. Nobody knows why.'],
  kitchens: ['Cooks skate after the late shift. They come in smelling of vinegar and leave smelling of oil.', 'Kitchen Row has a rink in every other block and an opinion on every one.'],
};
export const SKATE_SHUT = ['Shut. The press is wrapped in a cloth. A slate on the door: back at {open}.', 'The wheels are in their trays and the stool is on the bench. Open at {open}.', 'Dark. One boot on the counter with a ticket in it, waiting for somebody.', 'A card in the glass: "Out at the rink. Back at {open}. Leave wheels in the box."'];
// The falls board of the block's rink, in the window (by seed)
export const FALLS = ['Falls this week, the block rink · heavy side {h} · light side {l} · nobody hurt', 'Block rink, this week · falls {f}, of them on the light side {l}, where the jumps are · wheels pressed here {w}'];
