// Kittiwake's centres: what is said and read at a bench and at a loft (content/drums/kittiwake.md, sections 3, 4, 5, 10).
// {braces} are filled by the builders: {first} the cook or keeper, {block}, {hall}, {dish}, {Dish}, {line}, {name} somebody of
// the block, {g}, {kg}, {kays}, {n}. Every list a player meets in every block has four or more lines.

// ---- the counter: a guest's first bowl, by region
export const ASK = {
  common: [
    'You\'re the guest. Lid on until it reaches you. Today it\'s {dish}.',
    'Guest-right: no charge here, nor at any bench in the drum. {Dish}, and the lid stays on till you sit.',
    'Sit where there\'s a slate free. It\'s {dish} today. {line}',
    'First time at {hall}? Bowl, lid, spoon. {Dish}. Somebody will tell you what\'s in it, and nobody will agree.',
  ],
  shed: [
    'You\'ve come at the change, which is the only time to come. {Dish}. Lid on; the shed\'s draught takes the heat.',
    'Guest-right, no charge. {Dish}, and if you want a tin for later, write your name on the tape.',
    'Tea\'s at the change and so is supper. {Dish}. Sit by the tins, the night shift won\'t mind.',
    'You don\'t weave? Nor did I, for forty years. I cooked for those who did. {Dish}.',
  ],
  league: [
    'Guest? Then you eat first and argue later. {Dish}. Which side do you stand on? You\'ll learn.',
    'No charge on guest-right. {Dish}. If there\'s a match tonight it goes quick after six.',
    '{Dish}, lid on. The kit room\'s at the back if you hear shouting; it\'s about a ball.',
    'Sit anywhere but the end table. The end table is the eleven\'s, and they are very superstitious about it.',
  ],
  night: [
    'Morning. It\'s our morning, anyway. {Dish}, and keep your voice down at the far end; somebody\'s on the day bed.',
    'Guest-right. No charge, any hour we\'re open. {Dish}. Supper and breakfast are the same pot, colder.',
    '{Dish}. You\'ll want it hot: the crews come off the net at seven and there\'s none left by half past.',
    'You\'re up at a strange hour for a guest. So are we. {Dish}, lid on.',
  ],
  terrace: [
    'Tea first, from the urn. Then {dish}, if you can manage it. Guests always can.',
    'The urn is a hundred and twelve years old. Please do not ask whether it is new. Tea, and {dish}.',
    'Guest-right, and half a g, so the cup weighs nothing. {Dish} with it. Sit where your knees like.',
    'Somebody\'s granddaughter was a guest once, in Sorrel. They gave her tea. So, tea. And {dish}.',
  ],
};
// coming back for another bowl
export const AGAIN = [
  'Back again. Same pot, same lid. Help yourself.',
  'You know where the bowls are now. Bring the lid back.',
  'Second helpings of the green one are free. Of everything else, ask nicely.',
  'Another? Sit by the window to the court, then. People like to see a guest eat.',
];
// a toast when the lid comes off
export const LID = [
  'You lift the lid. The heat comes up into your face, all at once, the way it does in this air.',
  'Under the lid: {dish}, and a spoon laid across it so it would not slide in a leaning cab.',
  'The bowl is pale glaze with a kingfisher rim, chipped once and mended in gold.',
  'You lift the lid at {hall}. A child at the next table watches to see if you like it.',
];
// the counter when it is shut (the shed out of the changes, the day-sleepers between meals)
export const SHUT = {
  shed: [
    'The counter opens at the changes, 04:00 and 22:00. The broth on the loop is anybody\'s meanwhile. Lid on.',
    'Shut till the change. A card: "Supper tins on the left shelf. Labelled tins only. Broth on the loop for anyone."',
    'Nobody at the counter: it is between changes. The one pot left on the loop says HELP YOURSELF on its lid.',
    'The counter keeps the shed\'s hours: 04:00 and 22:00, with the gong. Take a bulb from the loop and sign nothing.',
  ],
  night: [
    'Breakfast 16:00 to 18:00, supper 06:00 to 08:00. Between, the broth on the loop is for whoever is awake.',
    'The counter is dark. A card in red: "Asleep. The broth is not. Help yourself, quietly."',
    'Between meals. The urn is on and a pot of jook is on the loop for anyone, with a ladle and a lid.',
    'Not open till sixteen hundred. The bench\'s one lamp is over the loop, so you can find the broth.',
  ],
};

// ---- the allowance slate (section 5): the votes a block has had this year, by region; [item, kg, verdict]
export const VOTES = {
  any: [['a cot', 9, 'yes, 1,204 to 77'], ['a stair rail', 6, 'yes'], ['a second lathe', 31, 'no, 690 to 655, and a recount was asked for and refused'],
    ['a cradle mended', 0.4, 'yes, without a vote'], ['new rungs for twenty chairs', 3, 'yes'], ['a laundry drum bearing', 2.2, 'yes, 1,388 to 12'], ['a pram wheel', 0.8, 'yes']],
  shed: [['a shelf for supper tins', 4, 'yes, nobody against'], ['tub garden trays', 7, 'yes'], ['a tea trolley wheel', 1.1, 'yes, and about time']],
  league: [['a ball press for the kit room', 12, 'yes, 1,612 to 388'], ['new nets for the hoops', 5, 'yes'], ['a scoring slate', 3, 'no: the old one is fine, said the old one\'s keepers']],
  night: [['blinds for the day beds', 2.5, 'yes'], ['a quieter hinge for the stair door', 0.3, 'yes, by a show of hands, quietly'], ['red lamp clips', 0.6, 'yes']],
  terrace: [['magnifier lamps for the remaking benches', 2, 'yes'], ['a rail for the tea counter', 4, 'yes, 902 to 3'], ['a new urn', 18, 'no, by a great many, at length']],
};
// ---- the fabricator's queue (section 4, 21): [thing, kg]
export const FAB = {
  any: [['a stair-rail bracket', 0.6], ['a cradle hinge', 0.2], ['a toy, nature not stated', 0.1], ['a laundry drum paddle', 0.9], ['a lamp bracket for the fourth landing', 0.3], ['a pram brake', 0.25], ['a door handle', 0.15]],
  shed: [['a shuttle tip', 0.05], ['a tin lid', 0.08], ['a pirn holder', 0.4]],
  league: [['a hoop bracket', 0.7], ['a ball valve', 0.03], ['a whistle', 0.02]],
  night: [['a red lamp clip', 0.04], ['a net fid', 0.12], ['a shutter catch', 0.1]],
  terrace: [['a cane ferrule', 0.03], ['a spectacle hinge', 0.005], ['a chair rung socket', 0.06]],
};
export const FAB_WATCH = [
  'The head moves over the bed in short dry strokes. {Thing}, {kg} kg: {kays} kays of the block\'s new mass, about {dinners} Vat-table dinners.',
  'You watch {thing} grow a tenth of a millimetre at a time. {kg} kg of new. On the slate it is {kays} kays, and the vote was yes.',
  '{Thing}. The card on the case says {kg} kg, {kays} kays, and "Do not open the case to look. It looks fine."',
  'The case warms and the head starts on {thing}. It will take till the evening. {kays} kays of new, voted for at the court.',
];
// ---- mending hour, the lost box, the lathe, the children's table
export const MEND = [
  'Somebody shows you a darn with the thread left showing on purpose. "So the next one knows where it went."',
  'An elder hands you a needle already threaded. "Grey on grey is for people who do not want to be looked at. Use the robin."',
  'You sit an hour with a sleeve on your knee. The patch you put on shows. Everybody says that is the point.',
  '"Hand\'s width folded in at every seam," says the woman beside you, "so it can be let out when they grow." She lets one out while she says it.',
];
export const LOST = [
  ['One glove, grey, robin lining. One shuttle, wooden, very old. One pair of spectacles, mended twice.', 'A note: "Whoever took the good scissors, I know."'],
  ['A child\'s left shoe, blue: it was the deposit for something. A hire tag, half of one. A lid with no bulb.', 'A note: "The lid is not lost. It is waiting."'],
  ['Three spoons, one of them from another block. A coat with a goldfinch lining, very nice.', 'A note: "Collect it before somebody decides it is theirs."'],
  ['A wooden pirn, a red lamp clip, one sleeve (one), and a book of chess problems with every answer pencilled in.', 'A note: "The sleeve\'s pair is in Fin Yard. We have written."'],
];
export const LATHE = [
  ['"Free after two on the bench\'s allowance, for anything under a kilogram. Sign the slate."', 'In the chuck: a chair rung, half turned. The name on the slate is {name}.'],
  ['The lathe\'s card: "Rungs, legs, handles, knobs. Nothing over a kilogram. Sweep up after."', 'This year it has turned rungs for two hundred chairs and made no new chair.'],
  ['"Lathe key on the hook. Return it to the hook. The hook is not the pocket."', 'Somebody has turned a spinning top and left it on the bed for whoever finds it.'],
  ['A slate by the lathe: "{name}: a cane, 0.3 kg, Thursday. Under a kilo: free. Over: court."', 'The motor is warm. Whoever was here has gone for soup.'],
];
export const KIDS = [
  ['Homework on slates: "Axis flies true. Spin sinks. Anti floats." Somebody has added "ME TOO" under floats.', 'A sum, half rubbed out: the round of deck {deck}, two pi r.'],
  ['A slate: "If I drop my spoon it lands a little anti." A drawing of a spoon, landing a little anti.', 'Another: a list of who has been up this year. Two names, and a lot of question marks.'],
  ['Spelling on a slate: KINGFISHER, GOLDFINCH, KITTIWAKE. Kittiwake has been spelt three ways.', 'A child explains that the kittiwake is the plainest page in the book, and that this is not a bad thing.'],
  ['A slate of sums about the green soup. The answer to every one is "the green one".', 'Somebody\'s little brother has drawn a hoop, and himself going through it, very wide.'],
];
// ---- the region's own corner of the bench
export const EXTRA = {
  common: [
    ['A cake under a lid on the end table, and a card: "Happy birthday, {kid}, 7 today. One slice each, he says, and he is counting."'],
    ['The block court\'s tea things on a tray, ready for Thursday at seven. "Free. The court takes as long as the tea."'],
    ['A rota for the laundry\'s second drum, pinned here because the laundry has no wall left. Three names are crossed out and put back.'],
    ['A pram parked by the coat rail with a card on it: "Not lost. Asleep. Back at four."'],
  ],
  shed: [
    ['The supper tins on the left shelf, every one labelled on tape: names, ranks, a blue lid, a blue lid, a blue lid.', '"Who\'s got the tin with the blue lid?" "Everyone\'s got the tin with the blue lid."'],
    ['A tin labelled RANK 12 has a note on it: "By four. Again. You know what you did."'],
    ['Breakfast tins on the right, supper tins on the left. Nobody is honest about which is which.'],
    ['A tin with no label, and a card on it in red: "Labelled tins only. This means you, whoever you are."'],
  ],
  league: [
    ['The kit room: balls in string nets, a stitching bench with an awl and a reel of strong thread. "Balls stitched on Tuesdays. Bring the ball. Not the bits."'],
    ['A ball on the stitching bench, open along one seam, with a card: "Heavyside\'s. Do not mend it well."'],
    ['A league table chalked on the kit room door, with this block\'s eleven third. Underneath: "Third is a place. Third has a slate."'],
    ['Scarves on pegs in the eleven\'s colours, and one in Heavyside\'s colours, turned to the wall.'],
  ],
  night: [
    ['A card on the far bench: "Quiet end. Lathe off till 16:00. {n} of the crew live over this ceiling and they are asleep."'],
    ['The net crew rota: "Front wall: Mon Thu Sat. Back wall: Tue Fri Sun. Wednesday: sleep."'],
    ['A row of red lamps on clips, charging on a shelf, each with a name on tape.'],
    ['A rose ribbon tied to the handle of the far door. Two ribbons, in fact. Asleep, and cross.'],
  ],
  terrace: [
    ['The remaking benches under magnifier lamps: "Remaking for the hire counters: 22 pairs this week. Linings by Gunnhild, hems by anyone with good eyes."'],
    ['A pair of sleeves pinned out on a remaking bench, a patch on the elbow in jay bar that is meant to show.'],
    ['A card by the magnifiers: "Thread the needle standing. At half a g you can."'],
    ['A tray of remade cuffs, each with a tag: the hire counter, the date, and who hemmed it, in very small writing.'],
  ],
};
// ---- the block's board: the rota, and both columns of the petition
export const ROTA = ['counter', 'the pass', 'the lathe key', 'sweeping', 'the lost box', 'the fabricator queue'];
export const PETITION = [
  'CLASS NIGHTS. For: {for}. Against: {against}. Both counts posted, as they must be. Most of this block has not signed.',
  'Class Nights, this block: for {for}, against {against}. A card under it: "Sign for, sign against, or do not sign."',
  'Two columns for Class Nights, facing pages, pinned side by side: {for} for, {against} against. Somebody has signed both.',
  'CLASS NIGHTS: FOR {for} · AGAINST {against}. "Ten million puts it on the Booking Day card. Count both, please."',
];

// ---- the loft (section 5, loft)
export const LOFT_ASK = [
  'Broth, lid on, 0.12, and none for you to pay: guest-right. Mind the bolts.',
  'Guest? Then the broth is yours. The cutters drink it standing; you may sit.',
  'A bulb of broth. Light and salty. Drink it walking, it doesn\'t spill on a stair or in a cab.',
  'Broth in a bulb, guest-right. If you want sleeves, that\'s the cutters, and that\'s eighteen.',
];
export const LOFT_PRICES = ['Remade sleeves from 18 · Linings turned 5 · Let out or taken in 2 · Hire by the turn 0.5 · Your shoes are the deposit.'];
export const FRAME_CARD = [
  '"Wrist to hip, arms out, lying down. That is how you will wear them."',
  '"Wrist to hip, arms out, lying down. Children grow two a year; come back after Booking Day."',
  '"Lie face down. Arms out. Do not hold your breath; nobody flies holding their breath."',
  '"Wrist to hip, measured lying down, because standing up you are a different shape."',
];
export const FRAME_SAY = [
  '"You\'ll want a big aunt\'s pair," says the cutter, not unkindly.',
  '"That\'s a hire size. We\'ve got three of those on the rail and one of them is clean."',
  '"Long in the arm. You\'d fly well, if you flew. Most people don\'t, you know."',
  '"Good. Wrist to hip doesn\'t lie. Hips do, a bit, after supper."',
];
export const HIRE = [
  ['Tag {t1}: kingfisher shot.', 'Tag {t2}: jay bar.', 'Tag {t3}: grey on grey, "for people who do not want to be looked at".'],
  ['Tag {t1}: goldfinch chevron.', 'Tag {t2}: robin graded to brown.', 'Tag {t3}: a child\'s pair, bullfinch rose, mended at both elbows.'],
  ['Tag {t1}: kingfisher, a big aunt\'s.', 'Tag {t2}: greenfinch, back from Fin Yard with a net burn.', 'Tag {t3}: jay fawn, "Gunnhild\'s hems".'],
  ['Tag {t1}: red tape lining, very loud.', 'Tag {t2}: grey and goldfinch.', 'Tag {t3}: kingfisher, tagged "do not hire to Iolo".'],
];
export const RETURNS = [
  ['The returns counter: turned linings, folded, each with a tag. "Linings turned, 5 kays. Let out while you wait. Taken in while you complain."'],
  ['A pile of linings come back from the turners: the grey worn side now inside, the bright side out. "The robin never wears. Nobody sees it."'],
  ['A card on the counter: "Colour weighs nothing. Turning a lining is five kays of time and no new mass at all."'],
  ['A tag on a folded lining: "Turned, let out a hand\'s width, back by Thursday. She\'s grown two since Booking Day."'],
];
export const CUTTER = [
  'A child of ten is doing hems at the end of the table after school. "I\'m paid in turns," she says. "I\'m saving them."',
  'The cutter chalks round a pattern without looking at it. "Thirty years. The chalk knows."',
  '"Is it the cutter\'s day off?" "It\'s her day off and she\'s cutting anyway."',
  'Two cutters argue about a seam allowance with great politeness and no movement on either side.',
];
export const CLASS_BOARD = [
  'CLASS NIGHTS: the Spindle\'s core for children\'s classes two nights a week, 18:30 to 21:00. {total} signed. Ten million puts it on the Booking Day card.',
  'This loft: for {for}, against {against}. "We know the rest of the drum finds us a bit much. We have signed anyway."',
  '"Have you signed?" "Twice. Once for me, once for my daughter, who is six and very clear about it." Both counts posted.',
  'Class Nights, both columns: for {for}, against {against}. Under them, in a child\'s hand: "AIM WIDE".',
];
// the coat rail at the end of a bench, and the linings on a loft's shelves
export const COATS = [
  ['Grey coats, every one, and every lining a bird: kingfisher, goldfinch, robin, jay. The outside is for the corridor. The inside is for you.', 'Shoes in tied pairs under the rail: somebody has hired something, and left these as the deposit.'],
  ['A child\'s coat with the hem let down twice; you can see both old lines. The lining is robin, faded to brown at the cuffs.', 'Under the rail, two pairs of shoes tied together and a card: "Gone to Fin Yard. Back by six. These are the deposit."'],
  ['A coat inside out on its hook, so the goldfinch shows. Somebody is airing it, or showing off.', 'A row of shoes in pairs, each pair a deposit for something: a ladder, a pram, a pair of hire sleeves.'],
  ['Twelve grey coats and one with no lining at all, which everybody has noticed and nobody has mentioned.', 'Shoes under the rail, tied by the laces, a name tape on each pair.'],
];
export const LININGS_SAY = [
  ['Folded by colour, one colour to a shelf: kingfisher, goldfinch, robin, jay, greenfinch, bullfinch rose.', 'Every grey coat in the quarters has one of these inside it. Colour weighs nothing; nobody sees it but you.'],
  ['A shelf of jay bar, a shelf of goldfinch chevron, a shelf of grey on grey "for people who do not want to be looked at".', 'Turning a lining costs five kays and no new mass at all.'],
  ['The kingfisher shelf is nearly empty. The robin shelf is full. "Robin comes back," says a cutter. "Kingfisher goes up."'],
  ['Linings come in folded with tags: who wore them, how many turns, which elbow went first.', 'The oldest tag on the shelf says the lining has been turned four times. It is still bright inside.'],
];
