// The net loft's words (content/drums/kittiwake.md, section 5, `netloft`; Day-sleeper and Shed quarters in section 3;
// the net's numbers in section 1 and 10). Functions take the numbers the room works out from its own deck, so every
// line a player reads is true where it is read.
import { n0, f1, f2 } from './lots_special_kit.js';

export const NET_NAMES = {
  night: [['NET LOFT', 'the night net · panel by panel'], ['THE NET LOFT', 'front wall and back wall crews'], ['MENDING LOFT', 'panels down at dawn · up at dusk'], ['NET LOFT', 'quiet by day · knock on the table']],
  shed: [['NET LOFT', 'lane nets and hoist nets mended'], ['THE NET ROOM', 'open at the changes'], ['MENDING LOFT', 'the Long Shed\'s nets · tested here'], ['NET LOFT', 'drop tested · tea at the change']],
};

// The plate on the frame (section 5): the design's words, then this hoist's numbers.
export function plateLines(v, h, g, t, deck) {
  return [
    'A plate on the front post: "A flyer who stops flying reaches the net at 6 to 7 m/s. From this hoist, at this deck, the bag arrives at the same speed."',
    'Stamped under it: "DECK ' + deck + ' · ' + f2(g / 9.81) + ' g · DROP ' + f2(h) + ' m · ' + f1(v) + ' m/s AT THE NET · ' + f2(t) + ' s FALLING · BAG 72 kg."',
    'Chalked beside it in another hand: "h = v squared over 2g. For 6.7 m/s: 2.35 m on deck 20, 3.4 m on deck 250, 4.2 m on deck 340."',
  ];
}

// A panel's tag (section 5 and discovery 14): the panel's number, its wall and sector, what was found and done.
const FOUND = [
  'one hole the size of a child (no child)',
  'two strands chafed where the 75 m line rubs',
  'a tear a hand long where a shoe caught',
  'nothing found; tested anyway',
  'a bulb lid in the mesh, returned to the bench',
  'one corner lashing frayed, renewed',
  'six knots slipped in a row, retied',
];
export function tagLines(n, wall, sector, splices, found, kg) {
  return [
    'A robin card tied to the panel: "Panel ' + n0(n) + ' · ' + wall + ' wall · sector ' + sector + ' · ' + (splices === 1 ? 'one splice' : ['no', 'one', 'two', 'three', 'four', 'five'][splices] + ' splices') + ' · ' + FOUND[found] + ' · mended."',
    'On the back, the crew lead\'s sum: "50 m by 20 m, 1,000 square metres, ' + kg + ' kg. The whole net is 3.9 square kilometres and 120 to 190 tonnes: 31 to 49 g a square metre, about 3,900 panels."',
  ];
}
export function tagShort(n, wall, sector) { return 'PANEL ' + n0(n) + ' · ' + wall.toUpperCase() + ' · S' + sector; }

// The rota slate (section 3 and notice 17), and the shed's shift board.
export function rotaLines(reg, day, wall) {
  if (reg === 'shed') return ['SHIFTS: 04:00 · 10:00 · 16:00 · 22:00', 'TEA AT THE CHANGE', 'LANE NETS MONDAY · HOIST NETS THURSDAY', 'TODAY: ' + day.toUpperCase()];
  return ['FRONT WALL: MON THU SAT', 'BACK WALL: TUE FRI SUN', 'WEDNESDAY: SLEEP', 'TODAY: ' + day.toUpperCase() + ' · ' + wall.toUpperCase()];
}
export const ROTA_MORE = {
  night: [
    'Under the rota, in chalk: "Band shuts at 06:25, net in by 06:50. Panels down to the loft by 07:30. Bed."',
    'Under the rota: "Class Nights would mean more of us on the net till 21:00. We have signed against. We have also signed up for the extra shifts. Count both."',
    'Under the rota: "Swaps in the book, not on the slate. Ulrike reads the book."',
    'Under the rota: "Quiet hour in this loft: 09:00 to 15:00. All of it."',
  ],
  shed: [
    'Under the board: "Lane nets back to the cord halls by Friday. Tag them with the hall, not with your name."',
    'Under the board: "Supper tins on the left shelf, labelled. The urn is not a shelf."',
    'Under the board: "Panels sent down from the night lofts get done first. They have to sleep."',
    'Under the board: "Quiet on the stair 05:00 to 13:00. Night shift asleep behind the curtain."',
  ],
};

// The curtain and the day beds (section 5): "Knock on the table, not the curtain."
export function curtainCard(n) { return 'A card pinned to the curtain: "Day beds. Asleep behind here: ' + n + '. Knock on the table, not the curtain."'; }
export const KNOCK = [
  'You knock on the table. From behind the curtain, a voice: "Not me. Try the urn."',
  'You knock softly on the table. Nothing, then a cot creaks, then nothing again.',
  'You knock. A hand comes out under the curtain, finds a shoe with a rose ribbon on it, and takes it back in.',
  'You knock on the table, as the card says. Somebody behind the curtain says "thank you" without waking up.',
];
export const NOBODY = [
  'Nobody asleep. The curtain is drawn back and the beds are made, blankets folded square, a red lamp on each hook.',
  'The beds are empty and made. A card on the rail: "Back at seven."',
  'All the beds are made. One has a book left open on the pillow, face down, at the place.',
  'Empty beds, folded blankets, and on the shelf a row of lidded bulbs with names on.',
];

// The urn (section 5): "Tea when asked. Ask quietly."
export const URN = [
  'The urn\'s card: "Tea when asked. Ask quietly." A mender pours you one without a word and goes back to the table.',
  'The urn\'s card: "Tea when asked. Ask quietly." You ask quietly. It is milk tea, very strong, in a lidded cup.',
  'The urn is warm. The card says "Tea when asked. Ask quietly", and somebody has added "Or point."',
  'The urn\'s card: "Tea when asked. Ask quietly." The cups are upside down on a cloth, each with a name in pencil on the base.',
];
export const URN_COLD = [
  'The urn is cold and its card turned over: "Tea at the change."',
  'The urn is off. A note: "Kettle on at 03:45. Not before."',
];

// The splicing benches.
export const SPLICE = [
  'Fids in a row by size, a spool of net cord, and a corner of mesh half spliced: three tucks each way, then three more.',
  'A splice tagged "tested to 300 kg". Under it: "Three big aunts, or one bag and a crew lead leaning on it."',
  'Somebody\'s red lamp, clipped to the bench, and a mesh gauge marked in tens of centimetres. Nobody\'s fingers fit it except the gauge.',
  'A knot board: the six knots the crews use, each tied in net cord and labelled. The sixth is labelled "the one Ulrike uses".',
];

// The crew lead, by region and hour.
export const LEAD = {
  night: {
    work: ['"Panel 2,207, one hole the size of a child." "No child." "No child. Write it down."', '"We mend what comes down. What comes down is what got caught. Mostly shoes."', '"Somebody\'s drifting at the 75. Ulrike\'s got them. She\'s got a voice for it." The lead doesn\'t look up.', '"Each panel gets the bag before it goes back up. Every one. Nobody minds at three in the morning."'],
    quiet: ['The duty mender, whispering: "Two asleep. We test by day if we must. The net doesn\'t make a noise. The bag does."', 'A whisper from the table: "Quiet hours. We\'re here for the panels that can\'t wait."', 'The duty mender holds up a finger, finishes a knot, and whispers: "Morning. Well. Theirs is."', '"Most of the crew sleep at home," the duty mender whispers. "These ones live too far up. Or snore."'],
  },
  shed: {
    work: ['"Lane nets from the cord halls, hoist nets from the Long Shed, and whatever the night lofts send down."', '"We make it. They fly over it. Somebody has to mend it."', '"The bag first, then tea. Never the other way round."', '"Night net panel from Netdown. We do theirs first; they have to sleep."'],
    quiet: ['"Between changes," says the one mender here. "Come back at four, or ten, or whenever."', '"Quiet till the change. The bag\'s still yours if you want it."', '"Four shifts and the loft only needs two of them."', '"Lane two at the cord hall is down for splicing. That\'s it, there, on the table."'],
  },
};
export const SHUT = [
  'The loft is shut till the 04:00 change. The bag is tied down in the net and the hoist chained.',
  'Shut. A single lamp over the urn, the tables covered in sheets, a rota chalked for the morning.',
  'The hoist handle is chained to its post. A card: "No drops between changes. You know who you are."',
  'Nobody here till four. The tables are covered and the panels are folded square under the sheets.',
];

// The drop: what the crew lead calls, and the result chalked on the slate.
export const CALLS = { up: ['Bag up.', 'Up she goes.', 'Bag up. Slowly.', 'Lifting.'], clear: ['Clear the net.', 'Hands off the frame.', 'Clear.', 'Net\'s clear.'], drop: ['Drop.', 'Away.', 'Drop it.', 'Go.'] };
export function resultLine(n, v, give, held, t) {
  return held
    ? 'Panel ' + n0(n) + ': ' + f1(v) + ' m/s at the net, after ' + f2(t) + ' s falling. It gave ' + f2(give) + ' m and held. Chalked: HELD.'
    : 'Panel ' + n0(n) + ': ' + f1(v) + ' m/s at the net. It gave ' + f2(give) + ' m, and a corner lashing let go. Chalked: BACK TO THE TABLE.';
}
export const AFTER = [
  'The bag rocks in the net and goes still. A mender writes the number on the panel\'s tag and moves on.',
  'Somebody at the tables says "held" without looking up. Somebody else says "they always hold".',
  'The bag settles, the net sags a little under it, and the hook comes down for it.',
  'Nobody claps. The hook comes back down, and the next panel goes in the frame.',
];

// The board of panels done (a slate: this week's count for each wall), and the notices pinned to it.
export function doneLines(reg, front, back, week) {
  if (reg === 'shed') return ['PANELS THIS WEEK', 'LANE NETS ' + front, 'HOIST NETS ' + back, 'NIGHT NET ' + week];
  return ['PANELS THIS WEEK', 'FRONT WALL ' + front, 'BACK WALL ' + back, 'TOTAL ' + (front + back)];
}
export const BOARD = {
  night: ['"Thank you to whoever mended the stair lamp without turning it on."', '"A rose ribbon on the handle means asleep. Two ribbons mean asleep and cross."', '"Laundry night rate starts at one. So does our lunch."', '"Breakfast 16:00 to 18:00 at the bench: jook 0.96, sour puffs, milk tea."'],
  shed: ['"CHANGE AT 22:00 AND 04:00. Tea at the change. Supper tins on the left shelf."', '"SOME OF US LIKE THE FLOOR." Under it: "Some of us like the net. Most of us like tea."', '"Walking Club, Sunday: deck 27 right round. We walk. On the floor."', '"Sweepstake: guess the panels done this week. Last week rank 12, by four."'],
};
