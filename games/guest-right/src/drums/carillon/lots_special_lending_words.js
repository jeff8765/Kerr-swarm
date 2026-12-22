// special.lending: what is written and said in a lending house that stands on its own (content/drums/carillon.md,
// section 5, "Four more"). Felt quarters lend blankets, readers' lamps and door felts; the listening decks lend ear
// trumpets, canes and step stools, and the keeper is old; ringside lends work lamps, big pots and cots, and stays open
// late. New mass is ~25 kWh a kilogram, so a household borrows what it needs twice a year.

// Things on the shelves: id, name, weight in kg, where it sits (band: 'top' light, 'mid', 'low' heavy, 'floor').
export const THINGS = {
  ladder: { name: 'a ladder', kg: 6, band: 'floor', tag: ['No. 0412 · Ladder, 6 kg · Lent 311 times · Mended at the third rung', 'No. 0077 · Ladder · Lent since before the keeper · Rungs replaced 9', 'No. 1150 · Step ladder, 6 kg · Back by Sunday, every Sunday', 'No. 0260 · Ladder · Last out: a naming, fourth terrace'] },
  pot: { name: 'a big pot', kg: 4, band: 'low', tag: ['No. 0631 · Big pot, 40 portions · Lid numbered to match', 'No. 0632 · Big pot · Out every Friday · Somebody has a very long naming', 'No. 0188 · Stockpot · Dented, and it holds', 'No. 0904 · Big pot with lid · Wash before you bring it back'] },
  lamp: { name: 'a hand lamp', kg: 0.6, band: 'top', tag: ['No. 1420 · Hand lamp · For Gap evenings and the stair when the lamps are down', 'No. 1433 · Hand lamp · New cell last year', 'No. 1407 · Hand lamp · Lent 88 times · Back at dawn', 'No. 1461 · Hand lamp · The handle is mended in felt'] },
  blanket: { name: 'a felt blanket', kg: 1.5, band: 'mid', tag: ['No. 2210 · Blanket, felt, 1.5 kg · Washed between every lending', 'No. 2234 · Blanket · Made from forty door felts', 'No. 2201 · Blanket, grey · For guests, for babies, for the cold deck', 'No. 2290 · Blanket · Mended at one corner in primrose'] },
  trumpet: { name: 'an ear trumpet', kg: 0.4, band: 'top', tag: ['No. 3010 · Ear trumpet, brass · Bring it back when you hear again', 'No. 3022 · Ear trumpet · For the bowl on Friday', 'No. 3005 · Ear trumpet · Lent to the same man for six years. He brings it back every Sunday and takes it out again on Monday.', 'No. 3031 · Ear trumpet · The small one, for children who want to hear their grandmother'] },
  table: { name: 'a folding table', kg: 9, band: 'floor', tag: ['No. 0501 · Folding table, seats eight · For namings', 'No. 0503 · Folding table · One leg is shorter. It knows.', 'No. 0518 · Naming table · Out 41 times last year', 'No. 0522 · Folding table · Return it folded, please. All the way.'] },
  sewing: { name: 'a sewing machine', kg: 7, band: 'low', tag: ['No. 0711 · Sewing machine, treadle-free · Bring your own thread', 'No. 0714 · Sewing machine · Hems, sashes, curtains · Oiled monthly', 'No. 0702 · Sewing machine · Older than the keeper', 'No. 0730 · Sewing machine · Needles in the drawer. Count them back.'] },
  net: { name: 'a spinball net', kg: 0.8, band: 'mid', tag: ['No. 4101 · Spinball net and ball · For the court. Keep it off the corridor', 'No. 4105 · Spinball net · Ninth is a place', 'No. 4112 · Spinball and bag · Mended twice, lost once, found', 'No. 4120 · Spinball net · Back after the match, win or ninth'] },
  readlamp: { name: 'a reader’s lamp', kg: 1.2, band: 'mid', tag: ['No. 1610 · Reader’s lamp · Low, warm, does not hum', 'No. 1622 · Reader’s lamp · For long letters', 'No. 1605 · Reader’s lamp, felt-shaded · Quiet enough for a quiet house', 'No. 1640 · Reader’s lamp · Returned by post, once, wrapped in a shawl'] },
  doorfelt: { name: 'a door felt', kg: 1.6, band: 'mid', tag: ['No. 5003 · Door felt, double door · Lent while yours is at the mill', 'No. 5010 · Door felt, 1.6 kg · New, this one would be forty kays', 'No. 5021 · Door felt · Back when yours comes home from the mill', 'No. 5002 · Door felt, charcoal · Remade four times'] },
  cane: { name: 'a cane', kg: 0.5, band: 'floor', tag: ['No. 6011 · Cane, bronze ferrule · Adjusts to half a g', 'No. 6020 · Cane · For a bad week, or a long walk', 'No. 6003 · Cane, ash · Lent to a soprano for sixty years', 'No. 6015 · Cane · The ferrule is new, the cane is not'] },
  glass: { name: 'a magnifier', kg: 0.2, band: 'top', tag: ['No. 6210 · Magnifier · For programmes, menus and sums', 'No. 6214 · Magnifier on a cord · Do not wear it to the bowl', 'No. 6203 · Magnifier · Read the copy-house sheets with it', 'No. 6222 · Magnifier · Mind the edge'] },
  stool: { name: 'a step stool', kg: 3, band: 'low', tag: ['No. 0820 · Step stool · For the top shelf at home', 'No. 0812 · Step stool · Rubber feet, for half a g', 'No. 0833 · Step stool · Doubles as a seat at the long table', 'No. 0801 · Step stool · Lent 504 times'] },
  cot: { name: 'a folding cot', kg: 8, band: 'floor', tag: ['No. 0910 · Folding cot · For a guest, or a long shift', 'No. 0922 · Folding cot · Out to an inn, three weeks running', 'No. 0905 · Folding cot · Squeaks on the left', 'No. 0931 · Folding cot · Felt top, washed'] },
  worklamp: { name: 'a work lamp', kg: 1.5, band: 'mid', tag: ['No. 1710 · Work lamp, caged · For the Keel and the stair', 'No. 1722 · Work lamp · Bright, and it means it', 'No. 1705 · Work lamp · Lent to a freight sorter every lamp-night', 'No. 1730 · Work lamp · Hook on the back'] },
  chair: { name: 'a folding chair', kg: 3, band: 'floor', tag: ['No. 0610 · Folding chair · For the court on bowl nights', 'No. 0622 · Folding chair, cane seat · Twelve of these out every Friday', 'No. 0605 · Folding chair · Sits a little to the left', 'No. 0641 · Folding chair · For the elders’ choir, sopranos first'] },
};
// What each region keeps most of (the borrowable six come from the front of the list).
export const STOCK = {
  felt: ['blanket', 'readlamp', 'doorfelt', 'ladder', 'lamp', 'pot', 'sewing', 'table', 'net', 'stool'],
  listening: ['trumpet', 'cane', 'chair', 'glass', 'stool', 'blanket', 'ladder', 'readlamp', 'pot', 'sewing'],
  ringside: ['worklamp', 'pot', 'cot', 'ladder', 'lamp', 'table', 'sewing', 'blanket', 'net', 'stool'],
};

export const NAME = { felt: ['LENDING', 'LENDING HOUSE', 'THE LENDING', 'LENDING'], listening: ['LENDING', 'LENDING HOUSE', 'LENT HERE', 'LENDING'], ringside: ['LENDING · OPEN LATE', 'LENDING', 'LENDING HOUSE', 'LENDING · OPEN LATE'] };
export const PLATE = {
  felt: ['LENDING HOUSE', 'Card, please · Back by Sunday · Quietly'],
  listening: ['LENDING HOUSE', 'Ten till five · Sit while we fetch it'],
  ringside: ['LENDING HOUSE', 'Seven till three · Big pots to the inns'],
};

export function boardLines(o) {
  return ['Out ' + o.out + ' · Late ' + o.late + ' · Lost ' + o.lost + ', named on the back.',
    ['Out today: ' + o.today + '. Back today: ' + o.back + '.', 'Due Sunday: ' + o.due + '. It is always Sunday somewhere.', 'Most borrowed this week: ' + o.most + '.', 'Ladders out: ' + o.ladders + ' of ' + (o.ladders + 1) + '. Ask the keeper about the other one.'][o.k]];
}
export function backLines(o) {
  return ['On the back of the board, in neat capitals: ' + o.lost1 + '. ' + o.lost2 + '.',
    ['Under them, in pencil: "Bring them home and we rub your name out. We will be glad."', 'Under them, in pencil: "Being named here lasts until the thing comes back. No longer."', 'Under them, in chalk, in another hand: "Found the ladle. Wrong ladle. Still looking."', 'Under them: "Named with love. Come home, ladder."'][o.k]];
}
export const LOST = [
  ['one ladder, ', ', fourth terrace'], ['one big pot, ', ', the court stair'], ['one hand lamp, ', ', after the Gap evening'], ['one ear trumpet, ', ', who says she put it down for a minute'],
  ['one blanket, ', ', who has a new baby and is forgiven'], ['one spinball net, ', ', who says it is the team’s'], ['one cane, ', ', who no longer needs it and has not said'], ['one door felt, ', ', whose own came home in June'],
];

export const KEEPER = {
  felt: [
    'New mass is twenty-five kays a kilo. Borrow the ladder.',
    'A felt for your door while yours is at the mill. Six tenths remade, forty new. Nobody buys new.',
    'Blankets, lamps, door felts. Quietly, please; the house next door sleeps by day.',
    'Card, please. Back by Sunday. We don’t charge; we count.',
  ],
  listening: [
    'New mass is twenty-five kays a kilo. Borrow the ladder. Or the trumpet. I lent myself one in eighty-nine and still have it.',
    'Sit, sit. I’ll fetch it. I am ninety-six and I still fetch.',
    'Canes, trumpets, a step stool for the top shelf at home. At half a g a step stool is a small adventure.',
    'Card, please. Back by Sunday. I know everybody’s card, so do not try it on.',
  ],
  ringside: [
    'New mass is twenty-five kays a kilo. Borrow the ladder.',
    'Big pots for the inns, cots for the lodgers, work lamps for the Keel. Open till three; the shift needs things at odd hours.',
    'Card, please. Back by Sunday, or back by the next lamp-night, whichever you see first.',
    'Off a train and need a cot. Everybody is, round here.',
  ],
};
export const SUM = [
  'A 6 kg ladder new is 6 × 25 = 150 kWh. Four hundred households, four ladders: 400 × 150 − 4 × 150 = 59,400 kWh not spent. About 150 a household.',
  'One ladder new: 150 kWh. One ladder for every household on a block of four hundred: 60,000 kWh. Four ladders, shared: 600. The other 59,400 stay in four hundred wallets.',
  'The sum on the card by the ladders: 400 × 150 − 4 × 150 = 59,400 kWh. Somebody has written under it: "and nobody stores a ladder".',
  'New mass, 25 kays a kilo. A ladder is 6 kg, so 150 kays. Shared four ways among four hundred households, each household saves about 150.',
];
export const BORROWED = (name, kg, kwh) => name.charAt(0).toUpperCase() + name.slice(1) + ', ' + kg + ' kg: ' + kwh + ' kWh new. Lent for nothing. Back by Sunday.';
export const STAMP = ['Card, please. There. Back by Sunday.', 'Stamped. Sunday. If it is late we put your name on the back of the board, with love.', 'There you are. Bring it back clean, or bring it back dirty, but bring it back.', 'Card. Stamp. Sunday. That is the whole of it.'];
export const RETURNED = ['Back on its shelf, in its gap. The keeper rubs your line off the card.', 'Home. The keeper checks the tag, nods, and puts it back where the gap was.', 'Returned. "Lent things come back," the keeper says, as if you might not have known.', 'Back. The keeper stamps the card again, the other way up, which means home.'];
export const SHUT = {
  felt: ['Shut. The felt curtain is drawn across the counter. Returns through the slot in the door.', 'Shut until nine. A card on the curtain: "Returns through the slot. Quietly."', 'Shut for the night. The shelves are dim; you can make out the ladders.', 'Shut. A note: "If it is urgent, it is a ladder, and the quiet house has one."'],
  listening: ['Shut. The keeper keeps the afternoon hours. Returns through the slot.', 'Shut until ten. A card: "Sit on the bench outside if you are waiting. I will be along."', 'Shut. The chair behind the counter has a shawl folded on it.', 'Shut. "Back at ten. Old, and on my way."'],
  ringside: ['Shut, three till seven. Returns through the slot; the shift drops pots in it all night.', 'Shut for four hours. A card: "Cots back by seven, please. The inns need them for the day sleepers."', 'Shut. The slot in the door has a bell-less flap.', 'Shut. "Open at seven. Try the inn for a pot."'],
};
export const CARD = [
  'A borrower’s card, full: thirty lines, thirty stamps out and thirty stamps home. A ladder, mostly.',
  'A card from the drawer: "Big pot, Friday. Big pot, Friday. Big pot, Friday." Somebody has a very long naming.',
  'An old card with two stamps out and none home, then, years later, a stamp home. Somebody kept a lamp for eleven years.',
  'A child’s card: spinball net, spinball net, a blanket, spinball net.',
];
export const RETURNS_SLOT = 'A slot in the door with a felt flap, so a returned thing lands without a sound. "Returns, any hour."';
