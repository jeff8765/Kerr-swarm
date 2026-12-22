// Hush's words (content/drums/sloe.md, section 6, "Hush"; merrow-rows.md's signs unless marked). Nothing here is loud,
// and nothing is said that a slate could say instead.

export const SUB = 'a hushed block · deck 121 · Ring Five';

export const STAKES = {
  whisper: 'WHISPERING IS TALKING',
  tree: 'IF A TREE FALLS HERE EVERYONE HEARS IT',
  days: 'NINE DAYS SINCE ANYONE SPOKE',
  record: 'RECORD: 211 DAYS. ENDED BY A NEWBORN, WHO WAS RIGHT.',
  dim: 'DIM IS NOT BROKEN',
  light: ['THIS WOOD', '11,200 M² AT 1,000 LUX', '7.5 W OF YOUR 53 W', 'OF PARK LIGHT.', 'THE REST LIGHTS OTHER WOODS.'],
  shed: ['RAKERS', 'RAKES 14', 'PATTERNS: ONE A DAY,', 'NEVER THE SAME', 'SOMEBODY CHECKS.'],
  bench: 'NOT ASLEEP. LISTENING.',
};

export const ARCADE = {
  name: 'THE QUIET ARCADE',
  shops: [
    { key: 'slates', name: 'SLATES AND CHALK', sub: 'RED CHALK FOR SHOUTING.', col: '#4a4f6b' },
    { key: 'soles', name: 'SOFT SOLES', sub: 'FELT. CORK. NO NAILS.', col: '#55624c' },
    { key: 'haircut', name: 'HAIRCUTS', sub: 'NO CONVERSATION', col: '#5f5044' },
    { key: 'tea', name: 'TEA', sub: 'THE KETTLE DOES NOT WHISTLE.', col: '#6b7466' },
    { key: 'gin', name: 'SLOE GIN', sub: 'GIN BY THE GLASS. NOT IN THE WOOD.', col: '#4a2a3a' },
    { key: 'felt', name: 'FELT BY THE METRE', sub: 'DOOR FELT · FLOOR FELT · EAR WOOL', col: '#4a4f6b' },
    { key: 'books', name: 'BOOKS', sub: 'READ HERE. TURN PAGES SLOWLY.', col: '#2f3d36' },
    { key: 'talk', name: 'THE SPEAKING ROOM', sub: 'TWO DOORS · SHUT BOTH · THEN TALK', col: '#8a9a84' },
  ],
  shout: 'I AM NOT SHOUTING',
  answer: 'YOU ARE',
  gin: ['SLOE GIN 0.46', 'by the glass', 'gin 0.18 · sloes 0.28'],
  hanging: 'Through the hanging',
};

export const SHOP_SLATES = {
  slates: { who: 'The slate shop', lines: ['The keeper turns a slate round on the counter so you can read it: NEW 15 · SECOND 6 · CHALK 0.01 OLD, 0.25 NEW.', 'Under it, in red: RED CHALK FOR SHOUTING. SOLD BY THE STICK. NOBODY HAS EVER ASKED FOR TWO.'] },
  soles: { who: 'The sole maker', lines: ['A row of felt and cork soles on the counter, each pair tied with a thread. The maker holds up a slate: TRY A PAIR. WALK THE ARCADE. COME BACK IF YOU HEARD YOURSELF.'] },
  haircut: { who: 'The barber', lines: ['Two chairs and a mirror. The barber points at the chair with a comb and at a slate: SIT. NOD FOR SHORTER. SHAKE FOR STOP.', 'You can hear the scissors. That is the whole conversation.'] },
  tea: { who: 'The tea shop', lines: ['The kettle sits on a felt pad and does not whistle. When it boils the keeper sees the lid lift and that is all.', 'TEA 0.12. A slate by the pot: POUR SLOWLY. THE CUP WILL WAIT.'] },
  felt: { who: 'The felt shop', lines: ['Rolls of felt in sloe bloom, lichen and yew, by the metre. A slate: DOOR FELT 26 CM. FLOOR FELT 2 CM. EAR WOOL FREE IF YOU ARE GOING DOWN TO THE DIN.'] },
  books: { who: 'The bookshop', lines: ['Shelves, a chair, a lamp. The keeper is reading and does not look up. A slate on the counter: TAKE ONE. LEAVE ONE. TELL NOBODY THE ENDING.'] },
};

export const GIN = {
  ask: 'The keeper turns a slate: SLOE GIN 0.46. BY THE GLASS. NOT IN THE WOOD.',
  why: 'You point at the price and raise your eyebrows. The keeper writes, small: GIN 0.18. SLOES 0.28. 12.5 G OF SLOES A GLASS. COUNTED.',
  drink: 'A small glass, deep red, by the counter. You do not take it into the wood. Nobody would say anything. Everybody would know.',
};

export const TALKROOM = {
  doors: 'Two felt doors and a lock between, like the Din\'s but only two, and thinner. A slate on the first: SHUT BOTH. THEN TALK.',
  inside: 'Inside, people talk out loud. Not loudly: out loud. After the Arcade it sounds like a party.',
  say: 'Say something out loud',
  said: ['You say something out loud. It is the first thing you have said all day and it comes out hoarse. A woman by the window laughs, out loud, and says, "Everyone sounds like that the first time."'],
  rule: ['THE SPEAKING ROOM. BOOK BY THE HALF HOUR ON THE SLATE OUTSIDE.', 'Used today: chalk marks in fives. Most were for laughing. Three were for crying. One, the chalk says, was for a song.'],
};

export const WOOD = {
  whisper: 'Whisper',
  whispered: 'You whisper. Three metres off a raker straightens, holds up a slate without turning round: WHISPERING IS TALKING. Then goes back to raking.',
  bench: 'The person on the bench has their eyes shut and a slate on their knee: NOT ASLEEP. LISTENING. A moment later they write, without opening their eyes: YOU ARE BREATHING THROUGH YOUR MOUTH. THAT IS ALL RIGHT.',
  dim: ['DIM IS NOT BROKEN.', 'Under it, the light board: THIS WOOD: 11,200 M² AT 1,000 LUX. 7.5 W OF YOUR 53 W OF PARK LIGHT. THE REST LIGHTS OTHER WOODS.'],
  court: 'The block court sits on Thursdays at seven in the wood, by slate. Tonight the slates are passed hand to hand round a ring of chairs, and the decisions are chalked on the stake by the path.',
};

export const RAKE = {
  prompt: 'Take a rake',
  shut: 'The shed is shut. RAKES 14. The rakers come at six in the morning and nine at night.',
  intro: 'A raker hands you a rake without a word and points to a ring of grit round a yew. Rake the day\'s pattern. ONE A DAY, NEVER THE SAME.',
  strokes: [
    { label: 'Rings round the trunk', value: 'rings' },
    { label: 'Waves, spinward', value: 'waves' },
    { label: 'A spiral, in from the edge', value: 'spiral' },
    { label: 'Straight lines, across', value: 'lines' },
    { label: 'Leave it', value: null },
  ],
  done: 'You rake until the ring is one pattern edge to edge. The brushes of the other rakers go on round you, slow, like breathing.',
  check: 'Somebody checks. An old raker walks round your ring once and chalks a small tick on the stake. That is a great deal, in Hush.',
  again: 'Somebody checks. An old raker looks at your ring for a long time and chalks on the stake: SAME AS YESTERDAY. Then, under it, smaller: STILL GOOD.',
};

export const HALL = {
  sign: 'NO SOUND BUT SPOONS',
  menu: ['BREAKFAST', 'JOOK', 'CHILI CRISP', 'SOUR PUFFS', 'MILK TEA', '0.96'],
  tables: 'FIVE TABLES OF EIGHTY',
  sit: 'Sit',
  shut: 'The tables are bare and wiped. Breakfast is 07:00 to 09:00, about four hundred, and no sound but spoons.',
  bowl: 'A volunteer sets a lidded bowl in front of you without a sound, and a spoon beside it.',
  lid: 'Lift the lid',
  steam: 'Steam rises from the jook and leans, spinward, as it climbs: in three seconds it has leaned the width of your hand.',
  boy: 'Across the table a boy of about eight chalks on his slate and holds it up: PASS THE CRISP.',
  pass: 'Pass the crisp',
  laugh: 'Laugh',
  thanks: 'He takes the jar, writes THANK YOU, wipes it with his sleeve, and writes WANDERER, with a question in his eyebrows.',
  laughed: 'You laugh. Four hundred heads turn and look at you, as they looked at Marit, and then go back to their jook.',
  gone: 'The boy has gone back to his bowl. The crisp is where you left it.',
};
