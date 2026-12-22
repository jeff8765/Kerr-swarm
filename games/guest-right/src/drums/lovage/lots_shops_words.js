// shop.hours: the words (content/drums/lovage.md, section 5, "Hours, Bought and Sold"). Resold Hollow plots; the broker
// takes a tenth; ribboned gift slips for birthdays and weddings. The four slate prices, the map line and the two asks
// are the design's own and are never changed.

export const HOURS_NAMES = {
  middling: [['HOURS, BOUGHT AND SOLD', 'Hollow plots resold'], ['THE HOUR SHOP', 'plots for presents'], ['SPARE HOURS', 'bought, sold and ribboned']],
  gilt: [['HOURS', 'by the lake, by the hour'], ['HOURS, BOUGHT AND SOLD', 'resold plots · gift slips'], ['THE GIFT OF AN HOUR', 'Hollow plots, ribboned']],
  lots: [['HOURS, BOUGHT AND SOLD', 'last night\'s plots, resold'], ['SECOND HOURS', 'plots from the halls'], ['HOURS', 'a tenth to the broker']],
  shift: [['NIGHT HOURS', 'plots for day sleepers'], ['HOURS, BOUGHT AND SOLD', 'open while the crews are off']],
  dims: [['HOURS', 'plots near the hour, cheap'], ['SPARE HOURS', 'bought and sold']],
};

// When the shop is open, by region: [from, to) in clock hours; to > 24 runs past midnight
export const HOURS_OPEN = { middling: [9, 18], gilt: [10, 17], lots: [14, 23], shift: [20, 28], dims: [9, 19], rota: [9, 18] };

// The slate: the design's four lines, always, in this order.
export const SLATE_FIXED = [['Lake, Saturday, last noon', 14], ['Squares, row two, first noon', 7], ['Plot Lawn, dawn', 3], ['Back squares, dusk', 4]];
// The Hollow's hours as the shops count them (Lovage's dawn is 05:00 to 08:00, dusk 20:00 to 23:00)
export const SLOT = { dawn: [5, 8], 'first noon': [8, 14], 'last noon': [14, 20], dusk: [20, 23] };
export const SLOT_PRICE = { dawn: 3, 'first noon': 9, 'last noon': 12, dusk: 4 };
// Today's spares, chalked under the four: a place and an hour; the price comes from the hour and the place.
export const SPARE_PLACES = [['Lake rail', 1.15], ['Rotunda steps', 1.0], ['Plot Lawn, row four', 0.9], ['Squares, row three', 1.0], ['Back squares', 0.75], ['Lake, by the boathouse', 1.25], ['Squares, row one', 1.1], ['Plot Lawn, by the path', 0.85]];
export const REGION_PRICE = { middling: 1.0, gilt: 1.2, lots: 0.85, shift: 0.8, dims: 0.7, rota: 1.0 };

export const MAP_LINES = ['A plot is twelve metres square. Six at a squeeze.',
  'Twelve by twelve is 144 square metres; at a crowded beach\'s 27 a head, five or six people.',
  'The Hollow\'s 35 square kilometres is about 245,000 plots\' worth. About 101,000 of them are sold by the hour.'];
export const ASK_LINES = [['A plot\'s a present. You give somebody an hour with nothing to do in the best light in the Row. People cry.'], ['I don\'t go myself. I\'ve seen enough plots.']];
export const TENTH = 'I take a tenth. Of everything. Of the presents too, which some people think is unkind.';

// The broker, by seed: three ways of minding the counter.
export const BROKER = [
  { kind: 'brisk', hello: ['Plots by the hour, slips by the ribbon. Which.', 'Board\'s up to date. I chalked it at the turn of the hour.'], spare: 'Going spare: ', none: 'Nothing spare this side of the hour. Come back at the turn.' },
  { kind: 'fond', hello: ['Somebody\'s birthday. It\'s always somebody\'s birthday.', 'Wedding or birthday. I can tell by how people stand.'], spare: 'I have one going begging: ', none: 'Everything\'s spoken for this hour. They do come back, plots. People change their minds.' },
  { kind: 'dry', hello: ['The lake goes first. Then the squares. Then the dawns, to people who mean it.', 'Last night\'s plots, this morning\'s prices.'], spare: 'Spare, if you are quick: ', none: 'None spare. Lovage has never in its history had a spare last noon.' },
];

// A couple choosing a birthday plot: alternatives by seed.
export const COUPLE = [
  ['"Dawn. She likes dawn."', '"She likes the idea of dawn. She likes last noon."', '"Then dawn, and a flask, and I carry her there."'],
  ['"The lake. It has to be the lake. It\'s his fortieth."', '"The lake is fourteen."', '"It\'s his fortieth."'],
  ['"Two plots side by side, so the cousins have somewhere to sit."', '"The cousins can stand."', '"You say that every year."'],
  ['"Is the ribbon extra."', '"The ribbon is never extra, the broker says. The ribbon is the point."'],
  ['"A wedding rail is too much. A plot by the rail is not."', '"Everything is too much with you."', '"That\'s why you married me."'],
];

// The resident regulars by region (a line overheard).
export const REGULARS = {
  middling: ['Fourteen for last noon by the lake. Somebody\'s in love, or showing off. Usually both.', 'I give my mother a dawn every year. She never goes. She keeps the slips in a tin.'],
  gilt: ['We sell the lake back at a profit every spring. My aunt calls it gardening.', 'Last noon, the lake, a Saturday. You know where you are with a Saturday.'],
  lots: ['Bought it at the hall last night, sold it here this morning. The broker\'s tenth is cheaper than a quarrel.', 'You see the same plot three times a week if you watch the halls. Like a coin.'],
  shift: ['A dawn plot for after the shift. Best sleep in the drum, on the grass with the sunline coming up.', 'Night crews buy dusk and sleep through it. It\'s still a present.'],
  dims: ['Back squares at dusk, four kays. My grandmother calls it the poor man\'s lake.', 'You buy near the hour here. Cheap, and you have to run.'],
  rota: ['We buy a block\'s worth of plots and draw lots for them. Everyone wins something.'],
};

export const SHUT_CARD = (from) => ['Back at ' + from + '. Gift slips by arrangement.', 'Shut. The slate is last night\'s.'];
export const SLIP_LINES = (what, price, ribbon) => ['The broker writes it on a slip of card, ' + what + ', and ties it with a ' + ribbon + ' ribbon. ' + price + ' kays.', 'It is a present. It goes in a pocket. Somebody will cry, the broker says.'];
export const SELL_LINES = (price, got) => ['A plot from the hall. I\'ll have it at ' + price + ' and give you ' + got + '. The tenth is mine.', 'There. Somebody will want it more than you by tonight.'];
export const RIBBON_NAMES = ['celadon', 'gilt', 'coral', 'rose', 'cobalt', 'sea green', 'violet', 'vermilion'];

// Thank-you cards pinned by the door: what people write back after an hour given.
export const THANKS = [
  ['"She cried. Thank you. Lake, last noon, the Saturday."', '"We sat till the sunline went gold and nobody said a thing. Best present in years."'],
  ['"My father slept the whole dawn. He says it was the best sleep since he was a boy."', '"Thank you for the ribbon. We kept the ribbon."'],
  ['"Six of us on twelve metres. We counted. Thank you."', '"Back squares, dusk. Cheap and perfect. The broker was right."'],
  ['"For my wife\'s birthday. She bought me one for mine. Same hour, next week. We are very romantic or very lazy."', '"Our daughter asked for a plot instead of a party. She is eight."'],
];
