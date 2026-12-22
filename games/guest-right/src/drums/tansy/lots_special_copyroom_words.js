// special.copyroom: the words of a copy room (content/drums/tansy.md, section 5, and sections 2 and 3 for each region's
// form). Cards, the keeper, the key cutter, what is on the copying table in each region, the notices, the subtitles.

export const COUNTER_CARD = 'Two copies free. A third, 0.11. Bring old sheets back and the third is free too.';
export const COUNTER_SUM = 'A sheet is 4.5 g of new mass at 25 kWh a kilogram: 0.0045 × 25 = 0.11 kays. So copies are written small, on both sides, and sheets come back.';
export const KEY_CARD = 'Two keys to every door. One for you, one for whoever you trust. Cut while you wait, 0.02.';
export const BIN_CARD = 'Old sheets back here';
export const PIGEON_FIXED = ['Amadi (2)', 'Szekely (2)', 'Line Four Company (35)'];

// the keeper: the design's four, and a line for the hour
export const KEEPER = ['Blue copy\'s yours. White goes in the hole.', 'Write small. Both sides. Paper\'s mass.', 'Somebody brought in a shopping list yesterday. Two copies. We don\'t ask.',
  'The Spare cart comes Monday. If you want it kept at both ends, leave it by Sunday.'];
export const KEEPER_HOUR = {
  quiet: ['Before ten we copy by hand. The press waits. So do the night keepers, asleep on thirty to thirty three.', 'Whisper it and I\'ll write it.', 'You can have two copies now and the thump at ten.', 'Quiet hours. The pencils are allowed.'],
  open: ['Bring it here, face up. Two copies, your name on both.', 'One sheet, both sides, two copies. That\'s what most people need.', 'If it\'s a will, read it to me first. If it\'s a recipe, I\'ll copy it twice and want some.', 'The press does forty a minute and I do four. Both are copies.'],
  busy: ['Queue at the long table, copy your own if you can\'t wait. Pencils are free.', 'After school it\'s forms. Every child in the block needs two of everything.', 'Shift\'s just changed. Everybody wants their letter copied before they sleep.', 'Busy hour. Write small and I\'ll be quick.'],
  down: ['Press is down for a new platen. Copies by hand till Thursday. Two hands, if you have them.', 'By hand this week. It\'s slower and nobody minds.', 'The platen cracked on a play. Thirty five copies of the second act. It was a good act.', 'Sit at the long table and copy it yourself. I\'ll sign both.'],
};
export const KEEPER_REGION = {
  stacks: 'In the Stacks we copy the Register\'s slips for the night keepers and leave them in bundles, tied with string.',
  holdings: 'School forms, mostly, and family recipes. The children write a careful hand. The parents don\'t.',
  lines: 'The companies copy their scripts here. Line Four took thirty five of a new play. Every part twice.',
  packing: 'Manifests and tag books. Before the glide the packhalls send their carbons down to be copied fair.',
  houses: 'Election pages. Every house prints its candidates\' pages here, two copies each, one to the house hall.',
  faircopy: 'Papers come back from the Spare in grey boxes, ink gone brown. We copy them fresh, and the desks read them.',
};

// what lies on the copying table, by region (one picked by the seed and a second line by the hour)
export const TABLE = {
  stacks: ['Slips from the Register, tied in bundles of fifty, a carbon between each pair.', 'A strain card copied in a hand so small it needs the magnifier.', 'A night keeper\'s list of what is in drawer 14 and what should be.', 'Two copies of a lending slip from the vaults: one vial out, one vial back.'],
  holdings: ['A school form: name, deck, family, who to call. In a child\'s careful hand, twice.', 'A recipe for two-copy soup, with a note in the margin: "less sour".', 'A family tree with three branches added this year.', 'A nursery list: who is collected at four, and by whom.'],
  lines: ['Parts for a play: the first act in thirty five copies, every part twice.', 'A shift swap, signed by both, two copies.', 'The words of a song the line sings at the change, copied for a new hand.', 'A letter to Sorrel, from a presser to her cousin.'],
  packing: ['A tag book\'s carbons, copied fair for the Gate.', 'A manifest: crates, seals, the stamp numbers in a column.', 'A crate mender\'s count of slats, twice.', 'A note from Sorrel that came back in a crate, copied for the hall\'s board.'],
  houses: ['Election pages: a candidate\'s face drawn in pencil and four lines of what she will do.', 'A house\'s list of members, by door.', 'Minutes of a house meeting, which nobody will read and everyone keeps.', 'A play bill for the house theatre.'],
  faircopy: ['A sheet from the Spare, its ink gone brown, waiting to be written out fresh.', 'Two copies of a letter that disagree on one word.', 'A grey box of papers lodged in the year the keeper was born.', 'A will, read aloud to the keeper before it was copied. Both copies signed.'],
};

// the pigeonhole names the seed adds after the design's three: households, companies, keepers
export const PIGEON_MORE = ['Library House (6)', 'School, Hall Two (48)', 'Night keepers (12)', 'The Board copy (7)', 'Kitchen, deck 24 (2)', 'Choir (20)', 'Block office (9)', 'Clinic (4)'];

// the key cutter
export const KEYCUT = ['Two keys. One for you, one for whoever you trust. Who\'s that, then?', 'Hold still. There. Feel the teeth. Both the same.', 'A door with one key is a door you\'ll stand outside one day.', 'Most people give the second to a neighbour. Some give it to the copy room. We keep it in the hole.'];
export const KEY_DONE = 'Two keys on a ring, warm from the file. A tag in two copies on the ring: one for you, the blue for whoever you trust.';

// the press, running and down
export const PRESS_RUN = ['The press thumps. A sheet comes off the bed, damp, and goes on the line to dry.', 'The keeper inks the slab, rolls, lays the sheet, pulls. Thump.', 'Forty a minute, the card says. Not today. Today it\'s a will, and wills are slow.', 'The platen is new and pale. A chalk mark on it: "Thursday".'];
export const PRESS_DOWN = 'PRESS DOWN · new platen, Thursday · copies by hand till then · two hands, if you have them';
export const PRESS_UP = 'New platen, fitted Thursday. Thank you for your hands.';

// the Spare cart, and the bin
export const SPARE = ['THE SPARE · the cart comes Monday · leave it by Sunday to have it kept at both ends', 'Each paper in two copies: one stays in the hole, one goes up to the Spare.', 'A box at a time. The cart hand signs for each.'];
export const BIN_SAY = ['You put an old sheet in the bin. The keeper nods. That\'s a third copy free, when you want one.', 'Into the bin. It will be pulped, pressed and sold back at the counter as a sheet again.', 'The bin is half full of sheets written on both sides, small.'];

// notices by the door, four from the seed
export const NOTICES = [
  ['TWO COPIES FREE', 'your name on both', 'blue copy yours · white in the hole', 'the third 0.11'],
  ['QUIET BEFORE TEN', 'night keepers sleep on decks 30 to 33', 'write it down instead', 'keep a copy'],
  ['THE SPARE CART · MONDAY', 'leave papers by Sunday', 'two copies, your name on both', 'receipt with a carbon'],
  ['KEYS CUT WHILE YOU WAIT', 'two to every door', '0.02', 'bring the old one'],
];

// the waiting man and the child at the long table
export const OLDMAN = ['I wrote it twice already. Now I want two copies of each. You can\'t be too careful with a letter.', 'It\'s to my sister on deck 40. She keeps everything. So do I.', 'They do it better than I can. My hand shakes now. The press doesn\'t.', 'Wait with me, if you like. It\'s warm here.'];
export const CHILD = ['I have to do it twice. The school keeps one and we keep one.', 'Is that a careful hand? Mum says careful.', 'Deck, family, who to call. That\'s the whole form.', 'I\'m on the blue one now.'];

export const SHUT = ['Covers on the presses, chairs up on the long table, the pigeonholes full in the dark.', 'The counter flap is down, the ink is under its lid, the bin waits for morning.', 'Shut. A card on the counter: "Back at the hour. Keep a copy."', 'One lamp by the door, for the pigeonholes. People collect in the night, if they have the slip.'];

export const SUBS = { quiet: 'quiet before ten · copies by hand', open: 'two copies free · keys cut', busy: 'a queue at the counter', down: 'press down · copies by hand', shut: 'shut · the pigeonholes lit' };
