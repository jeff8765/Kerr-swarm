// special.bellshelf: what is read and said at the bell shelf (content/drums/carillon.md, sections 5, 9 and 10).
// Four or more of everything a player reads in every block; peal and lending have their own.

export const NAMES = ['The Bell Shelf', 'Hand Bells', 'The Naming Shelf', 'Two Names', 'The Shelf', 'Bells Kept'];

// the keeper, by region, when the room is open
export const KEEPER = {
  peal: [
    'Every bell on these walls was given at a naming by the family of the one who died. The child owns it. We only dust it.',
    'Two thousand and some. I know most of them by the dent. The cards I have to read, like anyone.',
    'Saturday mornings the team rings from them. The rest of the week they sit and wait to be asked.',
    'Most of the children take theirs home when they are grown. A good many leave it here for life. It is a good shelf.',
  ],
  lending: [
    'We are newer than the peal blocks. Half the cubbies are waiting. A block of families fills them quickly.',
    'The drawings are the children’s. They draw their own bell. They are always bigger in the drawing.',
    'Saturday mornings the school team rings. They are ten, and loud, and they keep time better than the grown ones.',
    'The naming table is from the hall counter. Somebody always needs it on a Friday. It goes back on Sunday.',
  ],
};
export const SHUT = [
  'The shelf is shut. The bells are asleep on their cards until eight.',
  'Shut for the night. The cubbies are dusted, the felt is brushed and the register is closed.',
  'Nobody in. The keeper sweeps at nine and goes home. The bells do not mind the dark.',
  'Shut. A lamp is left on over the oldest bell. It has been left on for longer than anyone here has been alive.',
];
export const THURSDAY = [
  'Not on a Thursday evening. The tower has the evening. Two rings at once and nobody hears either.',
  'Thursday is the ringers’ night upstairs. The hand bells keep quiet and listen to their big sisters.',
  'Ask me any evening but this one. The tower is going until ten and the hand bells would only argue with it.',
  'Thursday evenings we polish. Ringing can wait for Saturday.',
];

// the register by the door
export const REG_TITLE = 'The register';
export const REG_ASK = 'Find a bell by either name.';
export const REG_OPEN = [
  'The register is two books chained to the stand: one by the name of the dead, one by the child’s. Each line gives the wall, the column and the row.',
  'Every naming in ninety years, written twice, once under each name, in a copyist’s hand that changes every twenty years or so.',
  'A heavy book on a slanted stand, its edges grey with thumbs. The lines go in pairs: the one who died, and the one named for them.',
  'The register: the names of the dead down one column, the names of the children down the other, and a cubby number between them.',
];
export const REG_FOUND = [
  'The keeper follows the line with a finger, climbs, and lifts the bell out a little so you can see it.',
  'There. The ladder runs along the rail to it and the keeper turns the card to face you.',
  'Found. The bell is lifted and set forward on its shelf, with its card propped against it.',
  'The keeper reads the cubby number aloud, goes to it without looking, and lifts the bell clear.',
];
export const REG_SELF = [
  'You find the line, then the cubby. The bell sits forward when you touch the card.',
  'The register gives the wall, the column and the row. You count along and find it.',
  'You run a finger down the names until both are under it, then go and look.',
  'Column and row, written small. The bell is where the book says it is.',
];

// a card of two names, read off the shelf (the discovery)
export const CARD_MORE = [
  'The family of the one who died brought the bell to the naming, and it was rung once, and then it was the child’s.',
  'One share went out and the same share came back in, named for the one who held it. The bell says so in bronze.',
  'Named for the dead, as every child here is. The card is written by the dead’s family, so it is always in their hand.',
  'A child carries the share of somebody who died and is named for them. The bell is how the dead’s family says it.',
];

// the oldest bell (design text, then four ways of telling it)
export const OLD_CARD = 'Given 389 years ago. Cracked, kept, not rung.';
export const OLD_MORE = [
  'The crack runs up from the lip. Whoever it was named for is not on the card any more: the ink went long ago.',
  'Its clapper is tied with a felt band. The keeper dusts it first every morning, before any of the others.',
  'It was recast once, the register says, and cracked again, and after that nobody tried.',
  'Nobody knows the two names. The block keeps it for the ones nobody remembers.',
];

// the rule on the table's end, and the sum
export const RULE = 'Ring along the table, never across it.';
export function ruleSum(V, deck, pct) {
  return [
    'A hand bell swung round the drum at 3 m/s gains 2 × 3 ÷ ' + Math.round(V) + ' of its weight one way and loses it the other: ' + pct.toFixed(1) + '% here, at deck ' + deck + '. The clapper strikes early on the heavy side. Along the axis nothing changes.',
    ['So the table runs along the axis, and so do the ringers’ arms.',
      'A row rung across the table limps. A row rung along it walks.',
      'Children who ring across it are not told off. They are told to listen to themselves.',
      'The tower bells hang fore and aft for the same reason. The hand bells only learnt it later.'],
  ];
}

// swinging a bell yourself
export const SWING_ASK = 'Which way do you swing it';
export const SWING_ALONG = [
  'Along the table. Handstroke, backstroke, the same weight both ways, the same gap between.',
  'Down the length of the felt. Two strokes, even as a clock.',
  'Along the axis. It sounds the same going and coming back.',
  'You swing it the way the table runs. The two strokes match.',
];
export const SWING_ACROSS = [
  'Across the table. The bell is heavier going one way and lighter coming back, and the second stroke comes early.',
  'Round the drum. One stroke drags, the next one jumps the gap. You can hear it limp.',
  'Across. The keeper does not say anything. The bell has said it.',
  'You swing it across. It strikes a shade early on the spinward swing, and the row would fall apart.',
];

// the team's round
export const ASK_ROUND = [
  'Ask for a round', 'Hear the bells rung',
];
export const ROUNDS = [
  { id: 'r20', label: 'Rounds on twenty', sub: 'all ten ringers, two bells each, down the scale and back' },
  { id: 'h12', label: 'Plain hunt on twelve', sub: 'six ringers, every bell working its way down and up the row' },
  { id: 'h10', label: 'Plain hunt on ten', sub: 'five ringers, the back ten bells' },
];
export const ROUND_IN = [
  'The team lifts the bells off the felt, all together, the way you lift a full cup.',
  'Bells up. Handles in fists, mouths to the ceiling, and a nod down the table.',
  'They take their pairs off the felt and hold them up. Somebody says "Look to", quietly.',
  'Ten ringers, twenty bells, one long table, and the treble’s nod.',
];
export const ROUND_DONE = [
  'Bells down on the felt. Somebody says "Sing it back", and nobody does, because it was rung back.',
  'They set the bells down mouth first. The felt takes the last of the ring.',
  'Stand. The bells go down in a line, and the room is very quiet for a moment.',
  'Done. The treble’s ringer looks down the table and nods, which is the whole of the praise.',
];
export const ROUND_KEEPER = [
  'The team is not all in. Those who are will ring for you; the bells that have no ringer, I ring.',
  'Of course. That is what they are for, in between namings.',
  'A round for the guest. Mind the table: along it, never across it.',
  'Sit on the bench and watch the bells, not the hands. The bells tell you more.',
];
export const BUSY = [
  'They are ringing. Listen to the row go down the table and back.',
  'A round is going. Every bell lifts as it strikes, along the axis, never across it.',
  'Wait for them to set the bells down. It will not be long.',
  'Listen. The treble first, the tenor last, every row.',
];
export const SATURDAY = [
  'Saturday morning: the team is ringing rounds and plain hunt from the shelf’s own bells.',
  'Saturday. The team rings from whatever bells are asked for, and the children whose bells they are come to listen.',
  'The Saturday team is in. They will ring until noon, with a cup between touches.',
  'Saturday morning. Ten ringers, twenty bells borrowed off the walls for the morning.',
];

// the bench
export const BENCH = {
  quiet: [
    'You sit. Two thousand bells look back from their cubbies, each with its card, and the room is very still.',
    'A bench by the shelves. The cards are close enough to read from here, if you lean.',
    'You sit a while. Somebody comes in, finds a cubby without looking, touches a bell and goes out again.',
    'The felt on the table is worn pale down the middle, where the bells are set down.',
  ],
  ringing: [
    'You sit and watch the bells, not the hands. Each lifts as it strikes and falls back as the next one comes.',
    'The row goes down the table like water down a step, and comes back up.',
    'From the bench the bells rise and fall in a line along the felt, like the stitches of a seam being pulled.',
    'You count the row. Twenty strikes, a breath, twenty more.',
  ],
};

// a parent showing a child their bell (the overheard line is the design's, line 17)
export const CHILD = [
  '"Mine’s the dented one. Dented is lucky. Ask anyone."',
  '"That one is mine. The card says the other name first because she was first."',
  '"Grandad’s name is on mine. I never met him. He gave me a bell anyway."',
  '"When I am grown I am taking it home. Or I am leaving it here. I have not decided."',
];

// lending: the naming table borrowed and due back, the drawings, the bell with no card (notice 28)
export const TABLE_TAG = [
  'Naming table. Lent from the hall counter. Out Friday, back Sunday. Wipe it.',
  'From the lending counter: one naming table, folding. Due back Sunday. It has been to 212 namings.',
  'Lent: naming table, the good one. Back by Sunday or the Dabrowskis cannot have theirs.',
  'Hall counter, loan 1,140. Naming table, folding, felt top. Back Sunday, all of it.',
];
export const DRAWINGS = [
  'Children’s drawings pinned along the shelf ends: their own bells, very large, with both names written very carefully.',
  'A row of drawings: a bell with a face, a bell with legs, a bell bigger than the drum. Each one signed twice.',
  'Drawings of bells, and under one, in a grown hand: "She drew her great-aunt’s face on it. That is right."',
  'A drawing of the whole shelf, with one cubby coloured in. The colouring has gone over the lines on purpose.',
];
export const NO_CARD = [
  'Bell shelf: to the family who left a bell with no card. We will keep it safe. Come and give it a name.',
  'A bell with no card, on a felt square of its own. A note: "We will keep it safe. Come and give it a name."',
  'No card on this one. The keeper has put a blank card beside it, and a pencil.',
  'Somebody left this bell without a card. The block will wait. It is good at waiting.',
];

// the glass case beside the table
export const CASE = {
  peal: [
    'Under glass: five bells from this month’s namings, still with their ribbons, waiting for their cubbies to be dusted.',
    'The case holds the bells of children who have just come of age and not yet decided: take it home, or leave it here for life.',
    'Five old bells, very dark, lent back from families for the block’s anniversary. Each card has a third name added in pencil.',
    'The case: bells being re-handled. The new felt grips are pinned beside them, plum and cream.',
  ],
  lending: [
    'Under glass: bells waiting for namings this month. The cards are written already. The bells are polished and patient.',
    'The case holds the bells the shelf has been given for children not yet born. The families are early. The keeper does not mind.',
    'Five new bells, bright as spoons, each with a primrose ribbon and a card in a grandparent’s hand.',
    'Bells brought back from a naming in another block, waiting for a cubby here. A note: "Moved in on Tuesday. So did the bell."',
  ],
};

// the board by the door: how many, by region
export function boardLines(region, n, waiting, pride, yrs) {
  const a = region === 'lending'
    ? ['Bells on the shelf: ' + n + '. Cubbies waiting: ' + waiting + '.', 'This shelf was put up ' + yrs + ' years ago, when the block filled with families.']
    : ['Bells on the shelf: ' + n + '. Cubbies empty: ' + waiting + ', for now.', 'The oldest card is 389 years old. The newest is this week’s.'];
  if (pride) a.push(pride);
  return a;
}
