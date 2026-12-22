// The pattern room's words (content/drums/kittiwake.md, section 5, `patternroom`; the regions in section 3; customs and
// discoveries in section 10). The plates are the founders' Pattern Book: 412 of them, of which a room hangs twelve.
// Every plate has a number, a name, the colours it is drawn in and the cloth the Long Shed weaves to match it.

// A plate: [number, NAME, shape, colours { back, belly, wing, head, tip, beak }, cloth name, weave, line]
// shape: perch (small, upright), wader (long legs and bill), gull (long wings folded past the tail), crest, fork (forked tail)
// weave: plain, shot, bar, chevron, graded, speck, tip, twill
export const PLATES = [
  [41, 'KINGFISHER', 'perch', { back: '#1d6fa5', back2: '#1f9a8a', belly: '#c06a3a', wing: '#1a5f8f', head: '#1d6fa5', tip: '#16405e', beak: '#1e2328' }, 'kingfisher shot', 'shot', 'KINGFISHER. The back shot blue into green; the breast a robin\'s orange, browner. Nobody here has seen one. Neither had the founders.'],
  [112, 'KITTIWAKE', 'gull', { back: '#b9c2cc', belly: '#fbfdff', wing: '#a9b3be', head: '#fbfdff', tip: '#1e2328', beak: '#e3c02e' }, 'kittiwake plain', 'tip', 'KITTIWAKE. White and grey, the wingtips black, as if dipped. We are named for the plainest page in the book.'],
  [7, 'GOLDFINCH', 'perch', { back: '#b49283', belly: '#efe4d6', wing: '#1e2328', head: '#c8352e', tip: '#e3b52e', beak: '#e8d8c0' }, 'goldfinch chevron', 'chevron', 'GOLDFINCH. A red face, a fawn back, and a bar of gold across black wings. The chevron cloth takes the bar and folds it.'],
  [63, 'ROBIN', 'perch', { back: '#7d6e52', belly: '#c65a32', wing: '#6e604a', head: '#7d6e52', tip: '#5a4e3a', beak: '#2b3138' }, 'robin graded to brown', 'graded', 'ROBIN. Orange at the breast, going brown by the shoulder. The Long Shed grades the cloth the same way, a hand\'s width at a time.'],
  [88, 'JAY', 'perch', { back: '#b49283', belly: '#d8c0b0', wing: '#3f6fc0', head: '#c9b0a0', tip: '#1e2328', beak: '#2b3138' }, 'jay bar', 'bar', 'JAY. Fawn all over, and on the wing a patch barred blue, black and white, no wider than a thumb. The drum\'s notices are written in that blue.'],
  [150, 'BULLFINCH', 'perch', { back: '#7e8a96', belly: '#c47a8a', wing: '#2b3138', head: '#1e2328', tip: '#fbfdff', beak: '#1e2328' }, 'bullfinch rose', 'plain', 'BULLFINCH. A black cap, a grey back and a breast of rose. The day-sleepers tie it on their doors.'],
  [152, 'GREENFINCH', 'perch', { back: '#6f8f3a', belly: '#9cb052', wing: '#56702e', head: '#6f8f3a', tip: '#e3c02e', beak: '#d8c8b0' }, 'greenfinch twill', 'twill', 'GREENFINCH. Green going yellow at the wing\'s edge. The League quarters paint their doors from this page.'],
  [3, 'DOVE', 'perch', { back: '#a8a6b0', belly: '#c8bcc4', wing: '#9a98a2', head: '#a8a6b0', tip: '#5e6b78', beak: '#c47a8a' }, 'dove grey', 'plain', 'DOVE. Grey with a rose bloom at the neck. The cloth is the one grey anybody asks for by name.'],
  [22, 'SWALLOW', 'fork', { back: '#1e2a5a', belly: '#efe4d0', wing: '#18224a', head: '#1e2a5a', tip: '#101830', beak: '#8a2a22' }, 'swallow blue', 'shot', 'SWALLOW. A blue so dark it reads black from the door, a red throat, and the tail cut into two long points.'],
  [166, 'BUNTING', 'perch', { back: '#9a7a4a', belly: '#e0c040', wing: '#8a6a3e', head: '#e3c43a', tip: '#5a4428', beak: '#a89878' }, 'bunting yellow', 'speck', 'BUNTING. Yellow at the head, streaked brown down the back. The cloth is flecked to match and forgives a stain.'],
  [179, 'SHRIKE', 'perch', { back: '#8e98a2', belly: '#ecd8d4', wing: '#2b3138', head: '#a8b0b8', tip: '#1e2328', beak: '#1e2328' }, 'shrike mask', 'tip', 'SHRIKE. Grey above, the palest rose below, and a black band through the eye like a mask.'],
  [194, 'TWITE', 'perch', { back: '#8a7258', belly: '#d8c4a8', wing: '#6e5a44', head: '#8a7258', tip: '#c47a8a', beak: '#d8c050' }, 'twite fleck', 'speck', 'TWITE. Brown and streaked, with one patch of pink at the rump. The plate was copied wrong twice and is right again.'],
  [201, 'STARLING', 'perch', { back: '#2b3138', back2: '#3a5a4a', belly: '#2b3138', wing: '#262c34', head: '#3a3048', tip: '#d8d0b8', beak: '#e3c02e' }, 'starling speck', 'speck', 'STARLING. Black, and in the black a green and a purple, and white points all over like chalk dust.'],
  [233, 'WAXWING', 'crest', { back: '#c09a84', belly: '#d8b8a0', wing: '#5e5650', head: '#c09a84', tip: '#e3c02e', beak: '#1e2328' }, 'waxwing tip', 'tip', 'WAXWING. Fawn with a crest, the wingtips dipped in yellow and red. The cloth\'s ends are dyed the same and cost a little more.'],
  [246, 'REDWING', 'perch', { back: '#7a6a52', belly: '#ece0cc', wing: '#6e5e48', head: '#7a6a52', tip: '#b8452e', beak: '#d8c050' }, 'redwing flank', 'bar', 'REDWING. Brown, spotted below, and a flash of red under the wing that shows only when the wing is up.'],
  [270, 'LAPWING', 'crest', { back: '#2f4a3a', back2: '#4a3a5a', belly: '#fbfdff', wing: '#283e32', head: '#1e2328', tip: '#c87a3a', beak: '#1e2328' }, 'lapwing sheen', 'shot', 'LAPWING. Dark green with a purple sheen, white below, and a thin crest that curls forward.'],
  [288, 'CURLEW', 'wader', { back: '#9a7a5a', belly: '#d8c4a4', wing: '#8a6a4c', head: '#9a7a5a', tip: '#5a4430', beak: '#3a3028' }, 'curlew streak', 'speck', 'CURLEW. Streaked brown, with a bill as long as its back that bends down at the end.'],
  [301, 'GOLDENEYE', 'perch', { back: '#1e2328', belly: '#fbfdff', wing: '#fbfdff', head: '#20403a', tip: '#1e2328', beak: '#1e2328' }, 'goldeneye check', 'bar', 'GOLDENEYE. Black and white in plain blocks, a green-black head, and one gold eye. Children choose it for the eye.'],
  [317, 'HOOPOE', 'crest', { back: '#d29a6a', belly: '#e0b08a', wing: '#1e2328', head: '#d29a6a', tip: '#fbfdff', beak: '#3a3028' }, 'hoopoe bar', 'bar', 'HOOPOE. Pinkish fawn, a fan of crest tipped black, and wings barred black and white like a crossing.'],
  [342, 'GREBE', 'wader', { back: '#5e5a54', belly: '#efe4d8', wing: '#4e4a44', head: '#c8702e', tip: '#8a3a22', beak: '#2b3138' }, 'grebe chestnut', 'graded', 'GREBE. A chestnut ruff at the neck going grey down the back. The graded cloth runs from one to the other in a metre.'],
  [359, 'OSPREY', 'perch', { back: '#5a4a3a', belly: '#fbfdff', wing: '#4a3c2e', head: '#fbfdff', tip: '#2b2420', beak: '#1e2328' }, 'osprey', 'tip', 'OSPREY. Dark brown above, white below, a dark stripe through the eye. The loft quarters line their harness belts with it.'],
  [376, 'RUFF', 'wader', { back: '#8a6a4a', belly: '#e0d0b8', wing: '#7a5c40', head: '#c8702e', tip: '#3a2c20', beak: '#c87a3a' }, 'ruff chevron', 'chevron', 'RUFF. A collar of orange feathers standing out round the neck. The founders drew it three times and kept the boldest.'],
  [390, 'SKUA', 'gull', { back: '#5a4a3e', belly: '#8a7a6a', wing: '#4a3c32', head: '#4a3c32', tip: '#e8e2d0', beak: '#1e2328' }, 'skua brown', 'plain', 'SKUA. Brown all over, with a white flash in each wing. A plain brown that sells to people who want no colour and a little.'],
  [405, 'HOBBY', 'perch', { back: '#4e5864', belly: '#e8dcc8', wing: '#3e4854', head: '#2b3138', tip: '#b8452e', beak: '#e3c02e' }, 'hobby', 'bar', 'HOBBY. Slate above, streaked below, and red at the legs as if it had walked through dye.'],
];


// the first lining colours on the slate: [id, chalked name, plate index]
export const LINING_CHOICES = [['goldfinch', 'goldfinch', 2], ['kingfisher', 'kingfisher', 0], ['robin', 'robin', 3], ['jay', 'jay bar', 4], ['bullfinch', 'bullfinch rose', 5], ['greenfinch', 'greenfinch', 6], ['swallow', 'swallow blue', 8], ['waxwing', 'waxwing', 13]];

// the fascia: [name, sub], by region
export const NAMES = {
  common: [['THE PATTERN BOOK', 'plates lent · first linings chosen'], ['PATTERN ROOM', 'the founders\' plates · turn them gently'], ['THE PLATES', 'a copy of the book · open to anyone'], ['PATTERN BOOK', 'choose a lining · held for a year']],
  loft: [['PATTERN ROOM', 'linings drawn for sleeves'], ['THE PATTERN BOOK', 'plates and cloth · cutters welcome'], ['THE PLATES', 'sleeves designed here'], ['PATTERN BOOK', 'linings for the hall']],
  shed: [['PATTERN ROOM', 'the loom cards · dyers\' bench'], ['THE PATTERN BOOK', 'matching at the changes'], ['THE PLATES', 'cards kept · shades matched'], ['PATTERN BOOK', 'dyers use it · so may you']],
};
// what the slate is counting, by region
export const SLATE_TITLE = {
  common: ['FIRST LININGS CHOSEN THIS MONTH', 'FIRST LININGS, THIS MONTH', 'CHOSEN THIS MONTH', 'FIRST LININGS SO FAR'],
  loft: ['SLEEVE LININGS DRAWN THIS MONTH', 'LININGS FOR SLEEVES, THIS MONTH', 'DRAWN FOR THE HALL', 'SLEEVES ON THE TABLE'],
  shed: ['MATCHED THIS WEEK', 'SHADES MATCHED, THIS WEEK', 'MATCHED FOR THE SHED', 'CARDS OUT THIS WEEK'],
};

// the copy on the slope: its flyleaf (copy is the copy this one was made from; made, the year it was made)
export function flyleaf(made, by, turned) {
  return [
    'The flyleaf, in a careful hand: "The Pattern Book. 412 plates. Copied 31 times. This is copy 30. Copy 31 is better and lives in the Long Shed."',
    'Under it, smaller: "Made over from copy 30 in this block in the year ' + made + ', by ' + by + '. Turn by the corner. Plates ' + turned + ' are loose; they are meant to be."',
  ];
}
export const FLY_MORE = [
  'A slip of card in the gutter: "If a plate looks wrong it is probably the founders. If it looks very wrong it is probably copy 19."',
  'Pencilled on the endpaper: "Plate 112 is the one visitors want. It is grey. They are always surprised."',
  'A ribbon marks plate 1, the nine colours in squares, each square named. The lining cake at the bench has nine layers because of it.',
  'The corners of the first forty plates are soft as cloth. After plate 300 they are still sharp. Nobody gets that far in an afternoon.',
];
// turning to a plate in the copy: n, name, line
export function turnLine(pl) { return 'Plate ' + pl[0] + '. ' + pl[6]; }

// the matching box: the plate on it, and what a dyer has chalked inside the lid
export const BOX = [
  'A card on the lid: "Colour weighs nothing. Re-dyeing a coat costs about a tenth of a kay; a new shirt costs five."',
  'Inside the box, two lamps, one cool and one warm, so a shade can be matched for the street and for indoors. A balance stands between them.',
];
export const BOX_MORE = [
  'Chalked on the lid\'s underside: "That is why the coats are grey outside. The colour is the cheap part. The cloth is the dear part."',
  'Chalked on the lid\'s underside: "0.2 kg of new shirt, 5 kays. A dip of dye for a whole coat, 0.1. Turn the lining, keep the coat."',
  'A dyer\'s note in the box: "Weighed every swatch in the drawer this morning. Same to the milligram, grey or goldfinch."',
  'Chalked on the lid\'s underside: "The balance is for visitors. Dyers know already. Visitors like to see it."',
];
// the balance has settled
export const LEVEL = [
  'The beam settles level. The grey and the colour weigh the same; the dye is too little to find.',
  'Level. A swatch of plain grey against the same cloth dyed, and the balance cannot tell them apart.',
  'The pans stop. Level again. "Colour weighs nothing," says the card, and the balance agrees.',
  'The beam rocks, slows and stops level. You could dye the coat every season and never carry a gram more.',
];

// the dyer, by region (open)
export const DYER = {
  common: [
    '"Families bring a coat and a plate number. I bring the coat back with the lining that matches. A tenth of a kay of dye and an afternoon."',
    '"The children choose from the plates and I dye from the cloth. The cloth is what the plate looks like after three hundred years of being looked at."',
    '"Re-dye, do not replace. A new shirt is five kays and two hundred grams the drum has to make. A colour is a tenth and weighs nothing."',
    '"I match by the box, never by the window. The window lies twice a day."',
  ],
  loft: [
    '"Sleeve linings fade on the inside first, where the light gets in at the wrist. We dye them back in an afternoon."',
    '"A flyer wants the lining bright enough to see from the rail. The cloth on the wall is what we aim at."',
    '"Re-dyeing a lining costs a tenth of a kay. A new pair of sleeves is eighteen. Nobody here buys a colour twice."',
    '"Match it under both lamps. The hall is lit cool, the loft is lit warm, and a lining has to live in both."',
  ],
  shed: [
    '"Match it to plate 41." / "Plate 41 is a drawing of a bird. I\'m matching it to the cloth that matches the drawing."',
    '"Five metres in six go into coat linings. Every one of them gets matched in a room like this before it goes on a loom."',
    '"The card sets live in the drawers under the plates. Lose a card and the cloth comes out with a stripe nobody asked for."',
    '"Dye is the cheapest thing in the shed. A tenth of a kay for a coat. The cloth is the dear part, and the weaver."',
  ],
};
export const DYER_SHUT = [
  'The dyer\'s stool is pushed in. Swatches lie squared up on the bench under a cloth, and the matching box is switched off at the wall.',
  'Nobody at the dyer\'s bench. A note: "Back at the next change. Do not match anything without me, it will go wrong."',
  'The bench is cleared. The dye jars are lidded in a row, darkest at the left, and a sponge dries on the rim of the sink.',
  'A card on the dyer\'s bench: "Matching tomorrow from nine. Bring the coat, not a description of the coat."',
];

// the keeper, by region (open); at the choosing slate
export const KEEPER = {
  common: [
    '"Children choose their first lining here, and are held to it for a year. Most of them are glad by the spring."',
    '"We lend the plates out to families on a card, one at a time, a week each. Plate 112 never goes out. It is the room\'s."',
    '"The grey on the slate is one boy. He said \'because grey\' and would not be moved. His aunt was very proud."',
    '"Turn by the corner, please. Copy 30 was turned by the middle for a hundred years and look at it."',
  ],
  loft: [
    '"The cutters come in with a sleeve and stand in front of a plate till the lining picks itself."',
    '"Lining is what the hall sees when you spread your arms. Choose it like you will be looked at, because you will."',
    '"Most of the slate is kingfisher. It always is up here. We had a goldfinch year once and people still talk about it."',
    '"Every child teacher in the block chose here. Ask any of them which plate; they will tell you the number first."',
  ],
  shed: [
    '"The shed sends the dyers up with a card and a swatch, and they go back with a match. That is all this room is for, at the change."',
    '"Plate 41 is the one they argue about. The founders drew it blue, copy 12 drew it green, and the shed weaves both and calls it shot."',
    '"The loom cards are kept here because the plates are here. A card set without its plate is just holes."',
    '"Children choose here too, after school. They choose by the cloth, not the plate. Shed children."',
  ],
};
export const KEEPER_EVENING = [
  '"Evenings are families. Bring the child, bring an aunt, and leave enough time; it is never quick."',
  '"After the day\'s work the room fills with people deciding. Nobody minds waiting. They read the plates while they wait."',
  '"Lamps down at eleven. Choose before then, or chalk it yourself and I will read it in the morning."',
  '"This is the busy hour. Turn a plate, wait your turn at the slate, and aim wide."',
];
// the room is shut, or it is the lamp-night
export const SHUT = [
  'The keeper\'s chair is pushed in. The copy is closed on its slope under a felt cover, and only the night lamp is on.',
  'Shut. The plates hang in the half dark, the cloth beside each one gone grey. A card on the desk: "Open at nine. Choosing by appointment."',
  'Nobody is here. The slate has been left as it was, chalk on the ledge, for whoever comes in first tomorrow.',
  'The room is shut for the night, the matching box dark. The plates are still on the walls; they do not go anywhere.',
];
export const NIGHT = [
  'Lamp-night. The room is lit only by one low lamp by the door, and the plates are a row of pale frames in the dark.',
  'After eleven the pattern room keeps one lamp, for the cleaner. The cleaner has been and gone. The plates wait.',
  'The night lamp throws the frames\' shadows up the wall. In this light every lining on the wall is grey.',
  'Lamps down. The copy is shut, the slate wiped of nothing, the chalk lined up on the ledge.',
];

// the region's own furniture: common lends, loft draws sleeves, shed keeps the loom cards
export const LEND = [
  'The lending shelf: plates mounted on card, each in a sleeve with a slip. "Out: plate 7, the Uchidas, back Thursday. Out: plate 88, flat 14, back when the child decides."',
  'A box of lending cards. "One plate a week. Bring it back flat. If the child wants to keep it, the child may draw it."',
  'Children\'s drawings of plates are pinned along the shelf\'s end. One kingfisher has six legs. It is labelled "copy 32".',
  'The lending book is open at this week: eleven plates out, nine back, two "being decided about".',
];
export const DRAFT = [
  'The drafting table: a sleeve laid out flat in brown paper, wrist to hip, sixty-one along the edge. The lining is pencilled "plate 41, shot, the bright way up".',
  'Pattern pieces for a child\'s first pair, the lining cut in jay bar, the outside in grey. A note: "Bring your own lining and we do the rest for the hours."',
  'A sleeve on a form, turned half inside out to show the lining against the grey. The tag says "remade, 18, plate 150".',
  'A paper template of a sleeve with the hire tag holes marked, and a list: "Lane 4 class, linings chosen: kingfisher, kingfisher, robin, kingfisher, hoopoe."',
];
export const CARDS = [
  'Loom cards in long chains, laced together, hung on pegs by plate number. The chain for plate 41 is the longest: shot cloth needs more of them.',
  'A drawer of card sets, each tied with a strip of its own cloth. "Plate 112: kittiwake plain, 2,400 cards. Plate 7: goldfinch chevron, 3,120."',
  'A punched card held to the lamp shows a pattern of holes like a small street plan. Somebody has written on it in pencil: "do not drop".',
  'The card rack\'s rule, chalked: "A card goes out with a dyer and comes back with the same dyer. Not with a friend of the dyer."',
];
// the card by the door, by region (one of the room's small signs)
export const DOOR = {
  common: ['Plate 41 is back from being copied. Please do not breathe on the kingfisher.', 'Choosing for under-tens: Tuesday and Thursday after school. Aunts welcome. Aunts may not choose.', 'Lending: one plate a week a family. Plate 112 does not lend.', 'Lost: one lending slip, plate 63. If found, it is the robin.'],
  loft: ['Cutters: linings matched before cutting, not after. You know who you are.', 'Plate 41 is back from being copied. Please do not breathe on the kingfisher.', 'Sleeves on the form are not for trying. They are for looking at.', 'Lane 4\'s class chooses Saturday. Room shut to sleeves till two.'],
  shed: ['Dyers first at the change. Everyone else after the tea.', 'Card sets out and in on the slate. A card not on the slate is lost.', 'Plate 41 is back from being copied. Please do not breathe on the kingfisher.', 'Seconds matched free on Thursdays. Bring the metre.'],
};
// when plate 41 is away being copied
export const AWAY = [
  'An empty frame and a card: "Plate 41 is away being copied. Back soon. Look at the cloth meanwhile; it is nearly as good."',
  'The frame for plate 41 holds only its mount and a card: "Out to the copyists. The kingfisher will return."',
  'Where plate 41 should hang, a card: "Being copied. The cloth beside this frame is the match, so you may imagine the rest."',
  'Plate 41\'s frame is empty. Pinned in it: "Copy 31\'s kingfisher has been borrowed to check ours. Ours was right."',
];
// the plate chests: the four hundred plates that are not on the walls this month
export const CHEST = [
  'Wide shallow drawers, each holding ten plates between tissue. The labels run 1 to 400 down the chest. The drawer marked 300 to 310 sticks, and has a note saying so.',
  'A drawer pulled half out: plates 181 to 190 under tissue, and a card: "Hung in turn, twelve a month. If you want one up, ask. If you want plate 112 down, no."',
  'Loose plates on the chest\'s top for whoever is choosing, each in a card sleeve. Somebody has left plate 233 face down, the yellow tips showing at the edge.',
  'The bottom drawer holds plates that came loose from copy 30 and were never bound back in. The keeper says they are happier loose.',
];
// after a choice is chalked: the colour's name and how many now
export function chose(region, name, n) {
  const N = n === 1 ? 'one' : String(n);
  if (region === 'loft') return [
    'Chalked: "' + name + ', a guest." The cutter nods. "Sleeves in that would show from the rail."',
    'The keeper adds a stroke by ' + name + ' in blue chalk. "Visitors in blue, so we can tell. That is ' + N + ' this visit."',
    '"' + name + ' it is. Pattern Book names are for keeps here; we will hold you to it for a year."',
    'Your stroke goes up beside ' + name + '. A child teacher at the drafting table says "good choice" without looking up.',
  ];
  if (region === 'shed') return [
    'Chalked under the week\'s matches: "' + name + ', a guest, for luck." The dyer says the shed will weave it on Monday anyway.',
    'The keeper adds a blue stroke by ' + name + '. "' + N + ' from visitors. The shed will want to know."',
    '"' + name + '. A good card set, that one. No broken picks in it this year."',
    'A blue stroke beside ' + name + '. "Held to it for a year," says the keeper, "same as the children."',
  ];
  return [
    'Chalked in blue: "' + name + ', a guest." "Held to it for a year," says the keeper. "That is the custom. We will not check."',
    'Your stroke goes up beside ' + name + ' in the visitors\' blue chalk. That makes ' + N + ' this visit.',
    'A child at the slate looks at your choice, then at her own, and keeps hers. "' + name + ' is all right," she says.',
    'The keeper chalks ' + name + ' and steps back to look at it. "A first lining. Aim wide with it."',
  ];
}
export const PICK_PROMPT = ['Which plate for your first lining?', 'Choose a lining from the plates on the walls.', 'Which colour will you be held to for a year?', 'Pick a plate. The keeper will chalk it.'];
