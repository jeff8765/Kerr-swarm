// What the cot store says (content/drums/rue.md §5 cotstore, §3, §10). The cots are lent free; nobody makes a speech.
export const CS_SUBS = ['cots, prams, high chairs · lent free with a licence', 'cots and prams · mended and lent along the row', 'cots, prams and small clothes · ask at the desk', 'cots for anyone with a licence · bring them back'];
export const CS_NAMES = ['{n} Cot Store', 'The {n} Cots', '{n} Cot Room', 'Cots and Prams, {n}'];

// the wall card (the design's sum, word for word, then the arithmetic)
export const WALL_CARD = [
  'A cot is 12 kg: 300 kays new. This room holds 59. That is 17,700 kays of cot, and every one has been slept in.',
  'Pencilled under it: births fell from about 2.49 million a year to 0.45 million, and a cot serves about two years. (2.49 − 0.45) × 2 ≈ 4.1 million cots spare, ÷ 69,000 blocks ≈ 59.',
];

// labels: a cot's journey, newest last. Built from these pieces so every block reads differently.
export const PLACES = ['Rue', 'Rue', 'Rue', 'Chervil', 'Rue', 'Sorrel', 'Rue', 'Chervil'];
export const OUT_NOW = ['out now to Sorrel, Ring Four', 'out now to Chervil, the Ring 2 hall', 'back from Sorrel, clean', 'back from Chervil, with a cake tin in it', 'out now to flat 4-112, upstairs', 'here, made up, ready'];
export const DRAWN = ['drawn, year four', 'drawn, year nine', 'drawn, year eleven', 'drawn, year two', 'drawn, year fifteen'];
export function cotLabel(r, region) {
  const n = 4 + r.i(0, 3), parts = [];
  for (let k = 0; k < n; k++) parts.push(PLACES[r.i(0, PLACES.length - 1)]);
  parts[r.i(1, n - 1)] = 'Rue (' + DRAWN[r.i(0, DRAWN.length - 1)] + ')';
  const out = OUT_NOW[r.i(0, OUT_NOW.length - 1)];
  if (region === 'handsels') return '"This cot · three names in faded ink: ' + THIRDS[r.i(0, THIRDS.length - 1)] + ' · then ' + parts.slice(1).join(' · ') + ' · ' + out + '"';
  return '"This cot · ' + parts.join(' · ') + ' · ' + out + '"';
}
// Handsels: the third-by-right cots, three children to a cot, all of them grown and gone up or down the drum
export const THIRDS = ['Aldo, Bea, Cass', 'Vered, Ilan, Noa', 'Ottar, Sif, Runa', 'Imre, Juno, Kit', 'Mags, Tam, Effie', 'Oren, Pell, Dov'];

// the keeper (the design's three, and more)
export const KEEPER = [
  'Take the green one. It has had six babies and no complaints.',
  'Back when, we had a waiting list for cots. Now the cots have a waiting list for babies.',
  'Sorrel returns them clean. Chervil returns them with a cake.',
  'Every cot here has a label, and every label is a list of where it has been. Some of the lists go round the back.',
  'Three hundred and twelve lent since the stop. Three hundred and nine back. The other three we know about.',
  'Mattresses aired on Mondays. Wheels on Thursdays, if we have a volunteer. We usually have a volunteer.',
];
export const KEEPER_BY = {
  fallows: ['The couple on the bench have their letter on Thursday. I said they could wait here. It is warm, and the cots do not ask questions.', 'Two out this week. That is a busy week now.'],
  middlings: ['Half the racks are under sheets. The sheets are washed too. Somebody has to.', 'Quiet this year. I mend things that are not broken, for practice.'],
  handsels: ['These are the old cots. Three children to a label, most of them. We all had three. Then the blight, and then the Count.', 'At half a g you can lift a cot with one hand. I still use two. Habit.'],
};
export const KEEPER_SHUT = ['Shut. The cots are asleep. Knock on the side door if it is a cot you need tonight.', 'Back in the morning. If it cannot wait, the key is with the block office.', 'Closed. The ledger is locked. The cots are not going anywhere.', 'We open at nine. A cot has never been needed so fast it could not wait till nine.'];

// the dispatch crates
export const CRATES = [
  'To Chervil, the Ring 2 hall, for a naming. Bring the crate back.',
  'To Sorrel, Ring Four, flat 9-201: one cot, one mattress, one mobile with fish on it.',
  'To Chervil, the Lantern Row clinic: two prams, both trued. Bring the crate back.',
  'To Sorrel, the Clock Court nursery: a high chair and three sleeping bags. With love from Rue.',
  'To Chervil, Ring 1: a cot for twins, which is two cots tied together. Bring both back.',
];
// the ledger
export const LEDGER = ['The lending ledger: a column for the cot\'s number, one for where it went, one for the date back. The date-back column is very neat.', 'In the ledger, this week: one cot to Sorrel, one pram to flat 4-112, one high chair back from Chervil "with a cake".', 'The ledger goes back to before the stop. The early pages are crowded, in four hands. The recent ones have room for drawings in the margin.', 'The ledger\'s last line: "Cot 31 · to the naming at the Ring 2 hall, Chervil · back when they are done with it."'];

// truing a pram wheel (the volunteer's job, and the guest's if they like)
export const TRUE_ASK = ['Hold it there. Spin it. Watch the rim against the pointer. Now a quarter turn on that spoke.', 'Wheels want truing on Thursdays. It is Thursday somewhere. Spin it and watch.', 'A wobble in the wheel is a wobble in the pram is a baby awake at three. Spin it.', 'That pram has been to Chervil and back three times. Its wheel would like a word with you.'];
export const TRUE_DONE = ['The wobble settles. The rim runs past the pointer without touching. Another stroke on the slate.', 'True. The volunteer chalks a stroke on the slate and does not say well done, which is how you know.', 'It runs clean. The keeper looks up from the ledger and nods once.', 'The wheel spins on by itself for a long time. Somebody in Sorrel will never know your name.'];
// the one waiting (Fallows, and some others): a parent with a licence letter coming, or a couple waiting to hear
export const WAIT = [
  ['They are sitting on the bench by the window with a pram that has nothing in it yet.', '"Our letter comes Thursday," one of them says. "We came to look at the cots. In case."'],
  ['Somebody on the bench with a folded blanket on their knee.', '"I\'m not collecting," they say. "I\'m just looking. They let you look."'],
  ['A parent at the desk, signing for a cot, with a small sleeping bundle in a sling.', '"Licence came last month," they say, and nothing else, and the keeper finds the green one.'],
  ['Two of them on the bench. One is reading the wall card for the fourth time.', '"We heard yesterday," one says. "Not this year." They stay a while anyway.'],
];
export const WAIT_SHORT = ['They nod to you and go back to looking at the cots.', 'They are still there, holding the label of the green one.', 'They have moved the pram a little nearer the door.', 'One of them is asleep against the other.'];
