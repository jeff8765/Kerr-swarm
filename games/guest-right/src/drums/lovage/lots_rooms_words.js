// room.meter: the words (content/drums/lovage.md, section 5, "the Meter Room"). The block's light office: every
// household's lamps metered; Lovage lights homes to ~300 lux, and a household or a street that keeps to 200 may pool
// the saving toward something lit in common. The board, meter and clerk lines are the design's own.

// When the room is open, by region: [from, to) in clock hours; to > 24 runs past midnight
export const METER_OPEN = { middling: [9, 17], dims: [8, 20], lots: [12, 22], shift: [18, 28], gilt: [10, 16], rota: [9, 17] };
// The share of households pooling, by region (the design's Middlings figure is 520 of 1,350)
export const POOL_SHARE = { middling: 0.385, dims: 0.62, lots: 0.3, shift: 0.45, gilt: 0.12, rota: 0.55 };
// What a home is lit to, by region, in lux (Lovage's 300; the Dims voted to keep 200)
export const LUX_HOME = { middling: 290, dims: 200, lots: 310, shift: 260, gilt: 340, rota: 280 };

// The things pooled light buys, kays a day each (a tub tree is 8.7: 18.1 m² at 0.48 kWh a square metre a day; Farthing
// Walk's full noon is 87)
export const TOWARD = [
  ['the tub tree', 8.7], ['the homework bench', 2.4], ['the lit table in the court', 4.2], ['a share of the garden hall', 87], ['the boules lane lamps', 3.6],
  ['the stair lamps on the night decks', 1.9], ['the nursery\'s window wall', 6.1], ['the choir room\'s lamps on Wednesdays', 0.8],
];
export const TREES = ['lemon', 'bay', 'kumquat', 'olive'];

export const CLERK_LINES = ['Keep to two hundred and it saves ten watts a head. Small. Three hundred of you is a tree.',
  'Homes at two hundred lux take about twenty watts a head. Ours at three hundred take thirty. Ten watts is 0.24 kays a day: 1.1 per cent of a wallet.'];
export const LUX_LINE = (lux, reg) => (lux >= 280 ? ['Your room is at ' + lux + '. Lovage says that\'s dim. Your grandmother says it\'s plenty.']
  : lux >= 190 ? ['Your room is at ' + lux + '. ' + (reg === 'dims' ? 'Two hundred, by vote. The Dims kept it and pooled the rest.' : 'Two hundred. Pooling level. A tree\'s worth, if three hundred of you do it.')]
    : ['Your room is at ' + lux + '. The lamps are on their night fade. Nobody pools at night; nobody needs to.']);

// The resident who argues their lamp is older than the meter, by seed.
export const RESIDENT = [
  ['"My lamp is older than your meter."', '"Everything is older than the meter. The meter was fitted the year before last."', '"Then the lamp has seniority."'],
  ['"It was my grandmother\'s lamp. She lit it to three hundred and lived to a hundred and four."', '"And it was metered all that time."', '"Not by you."'],
  ['"The lamp predates the meter, the meter predates you, and I predate both of you, so I win."', '"That is not how pooling works."'],
  ['"I pooled for the tub tree. I have not had a single lemon."', '"The lemons are by draw."', '"Then I demand a draw."'],
];

// The slate, by seed: what the pooled light is buying this year.
export const SLATE_TITLE = ['This year\'s pool', 'Pooled light buys', 'Toward, this year'];

export const SHUT_LINES = (from) => ['A shutter half down and a card: "Meter readings from ' + from + '. Lux meter lent by the hour. Bring it back lit."'];
export const POOL_LINES = (n, of) => ['The clerk takes a brass pin from the tray and pushes it into the board, in the row for the guest rooms.', '"' + n + ' of ' + of + '. One more for the tree. Lovage thanks you, in the small way it does."'];
export const DIMS_VOTE = ['THE VOTE', 'to keep two hundred lux', 'for', '176', 'against', '40', 'carried, and pooled'];
export const WINDOW_CARD = ['Pool your lux', 'keep to two hundred', 'a tree for three hundred of you'];

// Tags on the household lamps waiting on the table to be checked
export const LAMP_TAGS = ['A tag: "Grandmother\'s. Older than the meter. Test gently."', 'A tag: "Flickers at two hundred. Fine at three. Is that the lamp or me."', 'A tag: "Bought at a Showing. Nobody will say which side gave it."',
  'A tag: "Reads three hundred and ten. Neighbour says it is showing off."', 'A tag: "For the guest room. Make it kind."', 'A tag: "Came with the flat, off the list. Works, mostly."'];
