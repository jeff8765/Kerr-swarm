// special.lotshall: what the Lots Hall says (content/drums/lovage.md, sections 3, 5 and 10). Data and small sums only;
// the room is lots_special_lotshall.js. No line here assumes where the player came from.
import { Rng } from '../../core/util.js';

// The hall's names over the door, by region (the fascia), and what the door says under them.
export const HALL_NAMES = {
  lots: [['LOTS HALL', 'the evening sales'], ['THE HALL', 'Hollow plots · seats · rails · places'], ['LOTS HALL', 'tonight at the fall of the gong'], ['THE SALEROOM', 'felt three deep'], ['LOTS HALL', 'clerks do not bid']],
  middling: [['LOTS HALL', 'weddings, birthdays, seats'], ['THE BRIGHT HALL', 'evening sales'], ['LOTS HALL', 'a seat at a cousin\'s wedding'], ['SALEROOM', 'plots for the week']],
};

// The price of a plot's hour (design: dawn 3, first noon 9, last noon 12, dusk 4; last noon by the lake 14).
export const HOUR_PRICE = { dawn: 3, first: 9, last: 12, dusk: 4 };
export const HOUR_NAME = { dawn: 'dawn', first: 'first noon', last: 'last noon', dusk: 'dusk' };
const DAYS = ['Saturday', 'Sunday', 'Friday', 'Monday', 'Thursday', 'Saturday'];

// A night's sale: a title, a line under it, and fourteen lots { n, what, short, kind, reserve, hammer, unit }.
// kind is 'dawn' for a plot the wanderer may have at three. hammer: what it would fetch without the wanderer.
export function catalogue(seed, reg, band, late) {
  const r = new Rng((seed ^ 0x51ed27) >>> 0), base = 100 + r.i(1, 8) * 37 + r.i(0, 30);
  const lots = [];
  const plot = (place, day, hour, extra) => {
    let res = HOUR_PRICE[hour], ham = res;
    if (place === 'lake' && hour === 'last') ham = 14;
    else if (place === 'lake') ham = res + r.i(0, 2);
    else if (place === 'squares' && hour === 'first') { res = 7; ham = 7 + r.i(0, 2); }
    else if (place === 'back' && hour === 'dusk') ham = 4 + r.i(0, 1);
    else if (hour !== 'dawn') ham = res + r.i(0, 3);
    if (hour === 'dawn' && place !== 'lake') ham = 3;
    const where = place === 'lake' ? 'Lake' : place === 'lawn' ? 'Plot Lawn, row ' + r.i(12, 48) : place === 'squares' ? 'Squares, row ' + ['one', 'two', 'three'][r.i(0, 2)] : place === 'back' ? 'Back squares' : 'Lamp Squares';
    lots.push({ what: where + ', ' + day + ', ' + HOUR_NAME[hour] + (extra || ''), short: where.split(',')[0].toLowerCase() + ', ' + HOUR_NAME[hour], kind: hour === 'dawn' ? 'dawn' : 'plot', reserve: res, hammer: ham, unit: '' });
  };
  let title, sub;
  const kindOf = reg === 'middling' ? r.pick(['week', 'seats', 'week']) : band === 'high' && r.chance(0.5) ? 'flats' : r.pick(['lake', 'lake', 'week', 'rooms']);
  if (kindOf === 'lake') {
    title = 'Tonight. Lake plots, Saturday.'; sub = 'Dawn 3 · First noon 9 · Last noon 12 · Dusk 4|Reserve shown';
    for (const h of ['dawn', 'dawn', 'first', 'first', 'first', 'last', 'last', 'last', 'last', 'dusk', 'dusk']) plot('lake', 'Saturday', h);
    plot('lawn', 'Saturday', 'dawn'); plot('lawn', 'Saturday', 'last'); plot('squares', 'Saturday', 'first');
  } else if (kindOf === 'week') {
    title = 'Tonight. Hollow plots, the next seven days.'; sub = 'Dawn 3 · First noon 9 · Last noon 12 · Dusk 4|Reserve shown';
    const places = ['lawn', 'lawn', 'squares', 'back', 'lake', 'lawn', 'squares'];
    for (let k = 0; k < 14; k++) { const pl = places[(k + r.i(0, 6)) % places.length], hr = ['dawn', 'first', 'last', 'dusk'][(k + r.i(0, 3)) % 4]; plot(pl === 'back' && hr !== 'dusk' ? 'lawn' : pl, DAYS[k % DAYS.length], hr); }
  } else if (kindOf === 'seats') {
    title = 'Tonight. Seats, rails and plots for the week.'; sub = 'Wedding parties may bid jointly|Reserve shown';
    const rails = [3, 5, 7, 8, 2, 6];
    for (let k = 0; k < 3; k++) { const res = 2; lots.push({ what: 'A seat on the Third\'s terrace, ' + DAYS[k] + ' at six', short: 'a seat on the Third', kind: 'seat', reserve: res, hammer: res + r.i(0, 2), unit: '' }); }
    for (let k = 0; k < 2; k++) { const res = 40; lots.push({ what: 'Rail ' + rails[r.i(0, 5)] + ', the Third, ' + DAYS[k + 1] + ' at ' + (17 + k) + ':00', short: 'a wedding rail', kind: 'rail', reserve: res, hammer: res + r.i(2, 26), unit: '' }); }
    lots.push({ what: 'Noon, the Third, a table for six, Friday', short: 'a table at Noon', kind: 'table', reserve: 24, hammer: 24 + r.i(1, 9), unit: '' });
    for (let k = 0; k < 8; k++) plot(['lawn', 'squares', 'lawn', 'back', 'lake'][k % 5], DAYS[(k + 2) % DAYS.length], ['dawn', 'first', 'last', 'dusk'][(k + 1) % 4], k === 3 ? ', a birthday' : '');
  } else if (kindOf === 'rooms') {
    title = 'Tonight. Back rooms, decks 211 to 220.'; sub = 'One terrace bench · plots to follow|Reserve nothing';
    for (let k = 0; k < 7; k++) { const deck = 211 + r.i(0, 9), m2 = 8 + r.i(0, 6), ham = Math.round((m2 * 0.1 + r.f(-0.1, 0.25)) * 10) / 10; lots.push({ what: 'Back room, deck ' + deck + ', ' + m2 + ' m², let for life', short: 'a back room on deck ' + deck, kind: 'room', reserve: 0, hammer: ham, unit: ' a day' }); }
    lots.push({ what: 'A terrace bench, Thursdays, a year', short: 'a terrace bench', kind: 'bench', reserve: 0, hammer: 5 + r.i(0, 4), unit: '' });
    for (const h of ['dawn', 'first', 'last', 'dusk', 'dawn', 'last']) plot(r.chance(0.5) ? 'lawn' : 'squares', 'Saturday', h);
  } else {
    title = 'Tonight. High-deck flats, as they fall free.'; sub = 'Let for life at the rent it fetches|Reserve nothing';
    for (let k = 0; k < 8; k++) { const deck = 300 + r.i(8, 50), m2 = 26 + r.i(0, 22), ham = Math.round((m2 * 0.1 + r.f(0.3, 1.4)) * 10) / 10; lots.push({ what: 'Deck ' + deck + ', ' + (r.chance(0.4) ? 'corner, ' : '') + m2 + ' m², garden door', short: 'a flat on deck ' + deck, kind: 'flat', reserve: 0, hammer: ham, unit: ' a day' }); }
    for (const h of ['dawn', 'first', 'last', 'dusk', 'dawn', 'last']) plot(r.chance(0.6) ? 'lake' : 'lawn', 'Sunday', h);
  }
  // late in the night there are fewer hands up: what is left goes nearer the reserve
  lots.length = 14;
  lots.forEach((l, i) => { l.n = base + i; if (late && i > 9 && l.hammer > l.reserve) l.hammer = Math.max(l.reserve, l.hammer - 1); });
  return { title, sub, kind: kindOf, lots };
}
export function priceText(v, unit) { if (!v) return 'nothing'; const c = Math.round(v * 100); return (c % 100 === 0 ? String(c / 100) : c % 10 === 0 ? (c / 100).toFixed(1) : (c / 100).toFixed(2)) + (unit || ''); }

// Who a lot goes to (the caller's "to ..."), by seed.
export const BUYERS = ['the lady with the hat', 'the wedding party, all of them', 'the proxy desk', 'the gentleman on the aisle', 'number forty', 'Fair Turn, jointly', 'the couple at the back',
  'the elder by the door', 'the green scarf', 'the wedding party, eventually', 'the proxy desk, for an aunt', 'row three', 'the Rota block, as one', 'the young man who has not breathed', 'the lady with the cane', 'the far bench'];
// Numbers as a caller says them.
const SAY = ['nothing', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export function said(v) { if (Math.abs(v - Math.round(v)) > 0.01) { const w = Math.floor(v), f = Math.round((v - w) * 10); return (w ? SAY[w] || String(w) : 'nought') + ' point ' + (SAY[f] || String(f)); } const n = Math.round(v); if (n <= 20) return SAY[n]; const t = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'][Math.floor(n / 10)]; return n < 100 ? t + (n % 10 ? ' ' + SAY[n % 10] : '') : String(n); }

// The caller's count for one lot, as a list of [line, beats] (beats: seconds of the lot's 24 the line takes).
export function countFor(lot, seed, idx) {
  const r = new Rng((seed + idx * 977) >>> 0), out = [], step = lot.unit ? 0.1 : 1;
  const name = 'Lot ' + lot.n + '. ' + lot.what + '.';
  out.push([name, 3]);
  out.push([lot.reserve ? 'Reserve ' + said(lot.reserve) + '. Who will give me ' + said(lot.reserve) + '.' : 'Reserve nothing. Who will open.', 2.5]);
  let v = lot.reserve || Math.max(step, Math.round(lot.hammer * 0.5 / step) * step);
  const hands = ['at the front', 'on the aisle', 'the wedding party', 'at the back', 'the proxy desk', 'row two', 'by the door', 'the far bench'];
  out.push([cap1(said(v)) + ' I have. ' + cap1(said(v)) + ', ' + r.pick(hands) + '.', 2.5]);
  let k = 0;
  while (v < lot.hammer - 1e-6 && k < 6) { v = Math.min(lot.hammer, Math.round((v + step * (lot.unit ? r.i(1, 3) : 1)) / step) * step); out.push([cap1(said(v)) + ', ' + r.pick(hands) + '. ' + cap1(said(v)) + '.', 2]); k++; }
  out.push(['Going at ' + said(v) + '. Going.', 2.5]);
  out.push(['...', 1.6]);
  return { lines: out, price: v };
}
function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
export const GONE_TO = (who) => 'Gone, to ' + who + '.';

// The board, read aloud.
export function boardRead(cat, idx, sold) {
  const l = cat.lots, out = [cat.title + ' ' + cat.sub.replace('|', '. ') + '. Wedding parties may bid jointly.'];
  const pickLots = [0, 4, 8, 12].filter((i) => i < l.length);
  out.push(pickLots.map((i) => 'Lot ' + l[i].n + ': ' + l[i].what.toLowerCase() + ', reserve ' + priceText(l[i].reserve, l[i].unit)).join('. ') + '.');
  if (idx >= 0 && idx < l.length) out.push('The brass hand points at lot ' + l[idx].n + ', ' + l[idx].short + '. ' + (sold ? sold + ' lots chalked as gone tonight.' : 'Nothing chalked as gone yet.'));
  return out;
}

// The plate by the door, and asking a clerk.
export const PLATE = 'Clerks do not bid. Ask a clerk anything else.';
export const CLERK = [
  'We clear it all again tonight, by hand, at the Clearing. The halls are right. We check anyway.',
  'Every sale in this room is cleared by the data halls in under a second. Then a clerk at the Clearing reads the slip against the record, and initials it.',
  'Proxy, paddle or joint bid, it is the same slip. A wedding party is one bidder with twenty opinions.',
  'Thirty-one years a clerk. I have never bought an hour of the Hollow and I have sold about a million.',
  'Home at six past the bakers, chalk on my cuffs. The baker thinks I\'m a teacher. I let her.',
  'Don\'t wave. Last time a cousin waved at a friend in here, the family had a back room on deck 214 for a year.',
];
export const CLERK_BUY = ['A night\'s sleep.', 'A Tuesday off. Not an hour of noon.', 'A night\'s sleep. Ask me again and I\'ll say two.', 'Nothing. That\'s the rule, and it turns out it suits me.'];
export const CLERK_RULE = 'A clerk does not bid. Not by a cousin, not by a friend, not in a joke. The Clerks\' Rule, kept 900 years.';

// The proxy desk.
export const PROXY = [
  'Proxies to the desk by six. Write the lot and your limit, sign it, and the clerk bids for you, a kay at a time, never past the line.',
  'A proxy slip: "Lot 117, dawn, to 3. Not a kay more. I am ninety-four and I will know." The clerk has underlined the last sentence.',
  'The proxy clerk keeps the slips in a felt-lined box by lot. Tonight\'s box is thick at the lake and thin at dawn.',
  'A proxy is a promise written down. The clerk reads it out at the lot, raises a hand for you, and nobody in the room knows whose hand it is.',
];
// The wedding party bidding jointly with one paddle.
export const PARTY = [
  'Twenty-two of us and one paddle. We voted on who holds it. It took longer than the sale will.',
  'Fourteen for last noon by the lake. Her side says thirteen. His side says the lake. The paddle says nothing until we agree.',
  'Don\'t wave. Last time my cousin waved at a friend and we had a back room on deck 214 for a year.',
  'We bid jointly. Nobody asks who put in what. Everybody knows roughly.',
  'It\'s a present. Six of us on a plot by the lake at last noon, the day after. You lie down. That\'s what it\'s for.',
  'Felt on the doors so the count doesn\'t carry. It carries. Everything carries in this air.',
];
// The felt, and the echo it stops, for this hall's length.
export function feltRead(len) {
  const t = (2 * len / 617).toFixed(2);
  return ['Felt three layers deep, hung a hand apart from the wall and each other, ' + ['lovage green over slate over ink', 'the region\'s colours, faded by the lamps where the board light falls', 'stitched to battens with brass tacks, renewed a layer at a time'][Math.round(len) % 3] + '.',
    'Sound runs about 1.8 times as fast in heliox, about 617 m/s. This hall is ' + Math.round(len) + ' m long, so bare it would send the caller\'s gone back in ' + t + ' s, on top of the next word. Three layers of felt are why the bidding can be heard.'];
}

// When the hall is not selling: what you find, by the hour and the day.
export const SHUT = {
  swept: ['The benches are swept and the board is wiped to a grey ghost of last night\'s figures. The felt drinks every step.', 'Shut. A cleaner works along row six with a soft broom, and the hall is so quiet you can hear the chalk dust settle.', 'The lots were cleared at the Clearing overnight. Here there is nothing but benches, felt and a wiped board.', 'A work lamp over the rostrum and the rest in the dark. The gong has a cloth over it.'],
  school: ['Callers\' school, Tuesdays: breath, pace and the fall. A student calls lots to empty benches while the teacher counts her breaths on his fingers.', '"Again. You rushed the gone. The room has to hear the breath before it, or it doesn\'t believe you."', '"Four hundred lots without a sip, she called once. They stood up for her at the end. Water, please, and from the top."'],
  painter: ['The board painter is on the ladder, regilding a 7. Every gilt figure on the board is his, and he says so to the 7.', 'A board painter with a pot of size and a book of gilt leaf, touching up the lot numbers where the chalkers\' sleeves have worn them.', 'Gilt leaf, a soft brush, and a man who has painted these figures for fifty-two years. "Party Friday," he says. "No bidding."'],
  viewing: ['Viewing. Tonight\'s lots are chalked up and lit, the proxy desk is open, and people stand three deep reading the board.', 'The chalkers have the night\'s lots up. A queue at the proxy desk, and an elder reading every line with a finger.', 'Viewing hours. Catalogues on the desk, the gong uncovered, a caller warming up her voice in the corner on the numbers one to twenty.'],
  after: ['The sale is over. Clerks at the side tables sort the night\'s slips by lot for the Clearing; the benches empty row by row.', 'After the sale: the gong covered, the chalkers sponging the board, a clerk counting slips aloud under her breath.', 'Every lot is chalked as gone. "Say your goodbyes quietly," the doorkeeper says. "The Dims voted their lamps down."'],
};
export const CHOIR = 'Choir of the Clerks: we sing in numbers. Thursdays. Applause at the fall only.';

// The Middlings' hall: smaller, a visiting caller, weddings and birthdays.
export const MIDDLING_LINES = ['A Middlings hall: a visiting caller from the Lot Streets, two chalkers, and a room full of families bidding for a birthday plot and a seat at a cousin\'s wedding.', 'Most of the room bids twice a year. Tonight is one of the twice.', 'The caller is borrowed from Coin Yard on Tuesdays and Thursdays. The rest of the week this hall is a school concert or a tea dance.'];

// What the caller says when the wanderer bids.
export const WIN_DAWN = ['Three. Going. Gone, to the wanderer at the back. Welcome to Lovage.', 'Three, the wanderer. Going. Gone, to the wanderer at the back. Welcome to Lovage.'];
export function winLine(price, unit) { return 'Going at ' + said(price) + '. Going. Gone, to the wanderer at the back. Welcome to Lovage.' + (unit ? '' : ''); }
export function loseLine(price, who) { return 'Going at ' + said(price) + '. Going. Gone, to ' + who + '. The wanderer did well to try.'; }
export const SHORT = 'The wanderer\'s purse has spoken. Gone, to the wedding party.';
export const NOT_NOW = ['The sale is at the hall\'s hour. Leave a proxy at the desk, or come back when the gong is uncovered.', 'No sale on now. The proxy desk will take a limit for tonight\'s dawn plot.'];
export const PROXY_LEFT = (n, price) => 'The clerk writes it: "Lot ' + n + ', dawn, to ' + said(price) + '. The wanderer." It goes in the felt-lined box.';
