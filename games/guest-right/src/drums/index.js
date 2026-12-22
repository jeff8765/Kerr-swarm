// The sixteen drums of Merrow that the Glide can take you to, as a traveller's board would list them: enough to
// choose by. Everything else about a drum is in its own folder (src/drums/<id>/), loaded only when you are there.
// From docs/merrow-rows.md (The road, The drums at a glance). `far` is the journey as the board gives it.
export const DRUMS = [
  { id: 'chervil', name: 'Chervil', row: 'Herb Row', kind: 'an open hall drum', motto: 'Nobody eats alone after six.', lamps: '06:30',
    known: 'Cooked halls, one long table to a block, and the Ledger at every station ring.', says: 'Sorrel thinks it lovely and a little pleased with itself. Lovage thinks it dim and charming.' },
  { id: 'sorrel', name: 'Sorrel', row: 'Herb Row', kind: 'a steady drum', motto: 'Lids on.', lamps: '06:30',
    known: 'Its fixed goods go by age: the old have the High decks and the lake at lamp-dawn.', says: 'Lovage finds it dim and a little drunk.' },
  { id: 'rue', name: 'Rue', row: 'Herb Row', kind: 'a counted drum, nine years in', motto: 'Yes, we know.', lamps: '06:30',
    known: 'Its Count, on every wall, and the kitchens Herb Row crosses over to eat in.', says: 'Herb Row is quietly glad Rue counts rather than collapses, and goes there to eat.' },
  { id: 'lovage', name: 'Lovage', row: 'Herb Row', kind: 'a steady drum that auctions and sells', motto: 'Brighter for it.', lamps: '06:00',
    known: 'Auctions. Light and height go to whoever bids, and the rents buy a bigger commons.', says: 'Sorrel finds it dazzling and a little vulgar.' },
  { id: 'tansy', name: 'Tansy', row: 'Herb Row', kind: 'a steady drum of drawn holdings', motto: 'Keep a copy.', lamps: '06:30',
    known: 'Vats, strawberries, and a copy kept of everything that ever came through the Gate.', says: 'Sorrel says Tansy would sequence its own grandmother if she came through the Gate.' },
  { id: 'yarrow', name: 'Yarrow', row: 'Herb Row', kind: 'a maker drum', motto: 'Make it twice.', lamps: '06:00',
    known: 'Making things, and the craft schools where it is taught.', says: 'Herb Row says Yarrow could make a meal out of the Nine alone, and has.' },
  { id: 'borage', name: 'Borage', row: 'Herb Row', kind: 'a fair drum', motto: 'What arrives, we cook.', lamps: '06:30',
    known: 'Light, and fairs under it. The seats go at auction and the rents come back to everyone.', says: 'Herb Row says Borage would light a dish if it could, and serves the light separately.' },
  { id: 'sloe', name: 'Sloe', row: 'Hedge Row', kind: 'a wood drum', motto: 'Listen.', lamps: '07:00',
    known: 'A silent wood, slates in place of talk, and a hall that serves in silence.', says: 'Hedge Row says you can hear Sloe’s pumps from the next drum, because nobody in Sloe is talking.' },
  { id: 'kittiwake', name: 'Kittiwake', row: 'Gull Row', kind: 'a maker drum', motto: 'Aim wide.', lamps: '06:30',
    known: 'Wing-sleeves, and flying. Its children are said to learn crosswise before they can read.', says: 'Gull Row says Kittiwake children can’t walk straight, only fly it.' },
  { id: 'gloaming', name: 'Gloaming', row: 'Weather Row', kind: 'a fair drum', motto: 'Earn the dusk.', lamps: '07:00',
    known: 'Painted dusks, watched from auctioned seats on its end walls.', says: 'Weather Row says Gloaming would charge for the dark if it could. It returns the money, though.' },
  { id: 'squall', name: 'Squall', row: 'Weather Row', kind: 'a steady drum', motto: 'Stand up slowly.', lamps: '06:30',
    known: 'The swell: paddles at the end of its lake, and waves for an hour a day.', says: 'Gloaming says Squall would paddle the sunline if it could.' },
  { id: 'carillon', name: 'Carillon', row: 'Bell Row', kind: 'a hall drum', motto: 'Sing it back.', lamps: '07:00',
    known: 'Choirs, and bells hung fore and aft.', says: 'Bell Row says you can’t buy a quiet flat in Carillon at any price.' },
  { id: 'dulse', name: 'Dulse', row: 'Kelp Row', kind: 'a hall drum, on the far side', motto: 'One noodle.', lamps: '06:30',
    known: 'One noodle to a bowl, pulled as long as the table.', says: 'Kelp Row says Dulse would feed a passing raft if the noodle would reach.' },
  { id: 'madder', name: 'Madder', row: 'Pigment Row', kind: 'a counted drum, newly open', motto: 'Keep the difference.', lamps: '06:30',
    known: 'Its reds, and the week its Count came down.', says: 'Pigment Row says Madder has cried at a board twice this year and is planning a third.' },
  { id: 'ochre', name: 'Ochre', row: 'Pigment Row', kind: 'a steady drum', motto: 'Sign for the dose.', lamps: '05:30',
    known: 'Back crews and grinders: the people who go outside, and the pigments they bring in.', says: 'Madder says Ochre’s grinders have never once been wrong, and it’s insufferable.' },
  { id: 'spelt', name: 'Spelt', row: 'Grain Row', kind: 'a maker drum', motto: 'Leave a spoon.', lamps: '04:30',
    known: 'The raft loaf, and the crock room where wanderers leave a spoon of starter. Your own drum.', says: 'Grain Row says Spelt’s day starts so early it meets the last one coming home.' },
];
export const ROWS = ['Herb Row', 'Hedge Row', 'Gull Row', 'Weather Row', 'Bell Row', 'Kelp Row', 'Pigment Row', 'Grain Row'];
export function drumCard(id) { for (const d of DRUMS) if (d.id === id) return d; return DRUMS[0]; }
