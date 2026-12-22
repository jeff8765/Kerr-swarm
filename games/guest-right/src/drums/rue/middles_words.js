// What the court middles say (content/drums/rue.md, sections 3, 5 and 10).

// the slate board's petitions: [question, for, against]; counts are seeded per block, and the player may add one
export const PETITIONS = {
  any: [
    ['Felt for the stair', 'yes, felt', 'no, it rings nicely'],
    ['Mill hall breakfast from half six', 'half six', 'seven, as ever'],
    ['Choir moves to Wednesdays', 'move it', 'leave it be'],
    ['A second urn for the hall', 'two urns', 'one is plenty'],
    ['Lamps at half level after midnight', 'half', 'full, we read'],
    ['Paint the court door Rue leaf again', 'leaf', 'leave it grey'],
  ],
  fallows: [['Lend the cots to the Lodgings', 'lend them', 'keep them, just in case'], ['Shut Room 5 at the first school and make it a bed', 'yes, a bed', 'no, a room']],
  middlings: [['Tidemark to be relegated', 'relegate', 'they are rebuilding'], ['Block meeting in eight minutes, not ten', 'eight', 'ten, it is twelve anyway']],
  lodgings: [['Rink time after one in the morning', 'yes, skate', 'no, sleep'], ['Laundry rota by bunk, not by bed', 'by bunk', 'by bed']],
  shifts: [['Roundhouse: stay till the second train', 'stay', 'close at the first, we have work'], ['Children whisper through to school', 'whisper', 'they do already, bless them']],
};
export const ROTAS = [
  'Stair sweep: flat 4 Mon, flat 9 Tue, flat 12 "will do it Thursday"',
  'Urn: whoever is up first. That means you, Gita',
  'Court plants: the third floor. The third floor says the second floor',
  'Lids back to the hall by Friday. Yes, all of them',
  'Laundry Tue: 6 to 8 the Ostrowskis, 8 to 10 everyone else',
];
export const BIRTHDAYS = ['Happy birthday Pim, 9 today', 'Old Teodor, 101 on Friday, tea at the hall', 'Ama 30, who does not want it mentioned', 'Bisi 8, the last of her year in the block', 'Linnea 6, ask her about her tooth'];
export const SLATE_LOOK = [
  ['Somebody is writing a long sum in the corner in very small chalk. Somebody else is wiping the other corner. They are not speaking.'],
  ['The par guesses are in three hands, and one of them has been rubbed out and put back twice.'],
  ['A child has drawn a Mill hall bowl with a lid on it in the margin, and added steam.'],
  ['Under the draw news, in chalk: "Yes, we know." Under that, smaller: "Then stop reading it."'],
];

// the still pool
export const POOL_RULE = 'Nothing thrown, floated or dipped.';
export const POOL_LOOK = [
  'The court\'s lamps are doubled in it, and the balconies above, and a face that turns out to be yours.',
  'The water is still enough that the reflection of the far kerb looks sharper than the kerb.',
  'A leaf from the court planters has landed on it. A keeper is looking at the leaf, and the leaf is not moving, and the keeper approves.',
  'Two old men on the bench opposite have been watching it for an hour. One says "settled". The other says "nearly".',
];

// the skate oval
export const SKATE_LOOK = [
  'Thirds go round in the lane in twos and threes, faster on the heavy side than they mean to be.',
  'A child goes round the inside of the lane on one skate, holding a grown-up\'s sleeve, very seriously.',
  'Somebody falls on the heavy side and says it was on purpose. Everyone agrees, kindly.',
  '"Waltz after four." "No marches." "Who asked for a march?"',
];
