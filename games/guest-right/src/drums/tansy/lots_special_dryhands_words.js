// special.dryhands: what the Dry Hands' room says (content/drums/tansy.md, sections 3.5 and 5; section 10 for the
// discoveries). Every line a player reads in every block has at least four alternatives, picked by the lot's seed;
// region lines differ by where the room stands (the Stayers, the Holdings' one in eight, the Stacks' one in ten).

// The petition (section 5): the drum's figures are the design's; the block's count varies by block.
export const DRUM_NAMES = 8612904;
export const NEEDED = 8500000;
export const PETITION_SAY = [
  'Five in a hundred of about a hundred and seventy million adults is eight and a half million names. That puts a question on the Booking Day ballot.',
  'Last time it went to the ballot it lost, fifty-eight to thirty-nine, three blank. Thirty-nine in a hundred is sixty-six million people who would like a lift.',
  'The drum figure is phoned down from the Register every Thursday and chalked by whoever is nearest. This week it was over the line.',
  'Two ledgers on the table, one white and one blue. Every name goes in both. The blue goes to the Register; the white stays here.',
];
// The members' trades on the back wall (section 5). The counts come from the seed.
export const TRADES = ['teacher', 'nurse', 'mender', 'cook', 'clerk', 'chair remaker', 'never asked'];
export const TRADES_LINE = 'Sixty-one years of teaching between three of us at table four. Line years: none.';
export const TRADES_SAY = [
  'Every trade in the drum but one. The one is on the Board.',
  'Somebody has added "shop keeper" in pencil at the bottom, and somebody else has written "(retired)" after it.',
  'Under "never asked", in a careful hand: "and never minded, until the lists came out."',
  'A teacher, a nurse and a cook make up table four. They have played together for thirty years and still argue about the rules.',
];
// The rule over the urn (section 5), and the tea and the cake.
export const URN_RULE = ['No line talk, unless you are explaining it to us.', 'Explain it slowly.'];
export const CAKES = ['rack crumble, the berries too small for a punnet', 'plain sponge, two kinds, one of them the other one', 'sweet rice with gold syrup', 'algae biscuits, better than they look',
  'register cake, for a birth on deck six', 'oat slab, cut in squares and counted', 'a strawberry sponge: one berry, sliced very thin, across the whole top'];
export const TEA = [
  'Tea from the urn, and a slice of the cake on the slate. Nobody asks for anything. A member\'s daughter cuts it and writes the slice in the cake book, twice.',
  'A cup, a slice, a chair offered. "You\'re a guest. Guests get the corner piece."',
  'Tea in a cup with a gold ribbon painted round it. "Petition cups," says the woman pouring. "We had a hundred made. Forty are left."',
  'Tea, and the cake, and a look at your hands. "Dry," she says, approving. "Sit down."',
];

// The members (section 5), and more by region. At least four everywhere.
export const MEMBERS = {
  stayers: [
    'We\'re not against the vats. We\'re against the queue.',
    'Sorrel goes by age. Sorrel is next door. It\'s not a strange idea.',
    'A boy I taught to read does a year on the lines and goes up before me. I\'m proud of him. I\'m counting.',
    'I\'d go and look at a vat. Nobody ever asked me.',
    'Sixty years I taught. Three generations in one place and one bathroom. The rota has a rota.',
  ],
  holdings: [
    'We\'re not against the vats. We\'re against the queue.',
    'My son did his line year. He\'ll go up before me. He came to tell me, and then he signed.',
    'The Holdings do not have many of us. We meet here because the chairs are good.',
    'I\'d go and look at a vat. Nobody ever asked me.',
  ],
  stacks: [
    'A vault year counts for half. Mine was forty. That is twenty, they say. I say it was cold.',
    'We\'re not against the vats. We\'re against the queue.',
    'Keepers sign twice, as a rule. We sign this once. It is only allowed once.',
    'Sorrel goes by age. Sorrel is next door. It\'s not a strange idea.',
  ],
};
// Why they meet: the order, not a door (discovery `by-service`).
export const WHY = [
  'The High decks go by years served on the lines, then by age. A lifer goes up at eighty. Someone with one line year at about a hundred. Us, when a flat is left over.',
  'It\'s an order, not a door. Everybody gets there in the end, unless the end comes first. We\'d like the order to be our ages.',
  'A teacher of sixty years waits below a nineteen-year-old\'s one line year. We have said so at every Booking Day for longer than most of us have been alive.',
  'Cards on Tuesdays, cards on Thursdays, and the petition in between. The cards are the excuse. The petition is the reason.',
];
// Hold the pen (section 3.5: "Sign it, love. You're a guest, you can't. Then hold the pen for me.")
export const PEN_ASK = ['"Sign it, love." You say you\'re a guest. "Then you can\'t. Hold the pen for me."', '"Are you signing? No, you\'re a guest, you can\'t. Hold the pen, then. My hands shake."', '"You can\'t sign, you hold nothing here and can\'t vote. You can hold the pen."', '"Hold the pen for me, would you. The string\'s too short and my arm\'s too old."'];
export const PEN_DO = [
  'You hold the pen steady while an old woman writes her name, twice, once in the white ledger and once through the carbon into the blue. The slate goes up by one.',
  'You hold it. He signs in a teacher\'s hand, very straight, and blots both copies. The keeper chalks one more on the slate and ties a gold ribbon to your button.',
  'She signs. "Two thousand and something and one," says the keeper, and changes the slate. The ribbon tray is one ribbon lighter.',
  'The pen on its string, your hand under it. A name in white, the same name in blue. "Thank you, love. That\'s me counted."',
];
export const PEN_AGAIN = ['Her name is in both ledgers, the white one here, open at the page, and the blue gone to the Register. Your hand was under the pen.', 'The slate still has the one you helped with. The keeper points at it with the chalk.', 'The ledger is open at a name in a teacher\'s hand, blotted twice.', 'One more on the slate, and a ribbon missing from the tray.'];
// A hand at table four (section 5: six card tables). The game is the club's own.
export const GAMES = ['Queue', 'Lifts', 'Two Copies', 'Long Rank'];
export const HAND = [
  'They deal you in. The game is {game}: four hands, and the lowest card goes up a deck. You lose, politely, and the score slate gets a line for the guest.',
  'A hand of {game} at table four. A retired nurse tells you which card to play and then plays the other one. The slate says: guest, one hand, lost, kept.',
  'You sit in for a hand. {game} is played in silence and argued about afterwards. You come third of four. It is written down twice.',
  'Table four deals you in for one hand of {game}. Somebody wins on a card that is called "the flat left over". Your line goes on the slate.',
];
export const HAND_AGAIN = ['The score slate still has your line: guest, one hand, lost, kept.', 'Your hand is on the slate at table four, between a teacher\'s and a cook\'s. They have not rubbed it out.', 'Table four nods at you. The slate says "guest" in the margin, in chalk, twice.', 'Your line on the slate, and under it somebody has written "came back".'];
// the grandchild at the end table
export const HOMEWORK = [
  'A grandchild with a slip book doing sums: "Line years in this room: 0. Teaching years: 412. Gran says to show my working."',
  'Homework at the end table: "The High decks by service. Write two sides. Keep a copy." The child has written one side and copied it.',
  'A child drawing the Board, all green, with one white light. "That\'s line forty. My cousin\'s on it."',
  'Spelling, on a slate: "petition, ribbon, service, queue". The last word has been rubbed out and written again, larger.',
];
// shut, and Thursday's count
export const SHUT = [
  'Chairs up on the card tables, legs in the air. The armchairs under sheets. The ledgers covered. One lamp by the door.',
  'Shut. The green lamps are dark and the slate has today\'s count on it, chalked and left.',
  'The room is swept. A gold ribbon lies on the floor by the petition table. Somebody will pick it up on Tuesday.',
  'Dark but for the lamp by the door. Through the glass: six tables, chairs up, and the slate.',
];
export const COUNT = [
  'The keeper reads the count from the slate, out loud, standing: "Eight million, six hundred and twelve thousand, nine hundred and four." Nobody claps. Somebody says "over".',
  'Thursday noon. The figure comes down from the Register on a slip, and the room is quiet while it is chalked.',
  'They read the count. Over the line, again. "Now it goes on the ballot," says someone, "and we lose fifty-eight to thirty-nine." "Thirty-nine is a lot of people," says someone else.',
  'The count is read. A man in an armchair writes it in his own slip book, twice, and puts the blue one in his pocket.',
];

// what each region posts by the door (pairs), and the painted line
export const REGION_NOTE = {
  stayers: [['DRY HANDS', 'Tuesdays and Thursdays, 14:00.', 'Cards, tea, the petition.', 'No line talk unless you are explaining it to us.'], ['FOUND', 'A cane, carved, with a strawberry on the handle.', 'It has been at the desk a week.', 'Somebody is limping without it.']],
  holdings: [['DRY HANDS, THIS BLOCK', 'Tuesdays and Thursdays, 14:00.', 'Grandchildren welcome at the end table.', 'Homework, quietly.'], ['THE PETITION', 'Grown-ups only, in the ledger.', 'Children may hold the pen.', 'Guests may hold it too.']],
  stacks: [['QUIET BEFORE TEN', 'Night keepers sleep above.', 'Cards from 14:00, quietly.', 'Keep a copy.'], ['PETITION', 'That a year in the vaults count as a whole year of service. 2,880 names.', 'Below it: That it does not,', 'because nobody in the vaults has ever been hot. 412 names.']],
};
export const WALL_LINE = { stayers: 'AGAINST THE QUEUE, NOT THE VATS', holdings: 'BY AGE, AS THEY DO NEXT DOOR', stacks: 'A YEAR IS A YEAR' };
export const SUBS = { club: 'cards, tea, the petition', count: 'Thursday noon · the count is read', open: 'the petition table is open', shut: 'shut · the slate left up' };
