// Words for special.feltmill (content/drums/sloe.md, section 5, "feltmill"; sections 3 and 10 for the mill quarters).
// Every line a player reads in every mill has at least four versions; a region's own lines sit under its id.

export const MILL_NAMES = ['MILL ELEVEN', 'MILL FOUR', 'MILL NINETEEN', 'MILL TWO', 'MILL SEVEN', 'MILL THIRTY', 'MILL SIX', 'MILL FOURTEEN', 'MILL TWENTY-ONE', 'MILL EIGHT'];
export const MILL_SUBS = {
  mill: ['carding · needling · pressing · two shifts', 'vat fibre, never wool · two shifts', 'felt by the square metre · ear wool by the door', 'first shift 06:00 · second 18:00'],
  woodtable: ['felt for the halls · one shift', 'vat fibre, never wool · days only', 'carding · needling · offcuts free to schools', 'a small mill · days only'],
};

// The orders board on the end wall: four lines, chosen by seed (section 5).
export function ordersLines(seed, deckCm) {
  const sets = [
    ['ORDERS THIS WEEK: FELT 4,100 M²', 'HUSH ARCADE REHANG 600 M²', 'BAFFLES FOR THE DIN 80 M², PAINTED BY THEM AFTERWARDS', 'TRAYS SET ' + deckCm + ' CM ANTI. DO NOT MOVE.'],
    ['ORDERS THIS WEEK: FELT 3,850 M²', 'SCHOOL FELT, FREE: 120 M²', 'TALKROOM DOORS, TWO LEAVES EACH: 46', 'RETURNED FOR WASHING: 2,300 M²', 'RETURNED BECAUSE IT RANG: 0'],
    ['ORDERS THIS WEEK: FELT 4,400 M²', 'THE TALKHOUSE IN NATTER LEES WANTS A FOURTH LAYER. GIVE IT ONE.', 'HALL CEILINGS, YEWBANK: 900 M²', 'SOLES, FELT, BY THE SHEET: 60'],
    ['ORDERS THIS WEEK: FELT 4,100 M²', 'DAY-DARK DOORS, LAMPNIGHT: 24 LEAVES', 'BAFFLES FOR THE DIN 80 M². THEY WILL CUT HOLES IN THEM.', 'SOMEBODY OUT THERE IS VERY QUIET.'],
  ];
  return sets[(seed >>> 0) % sets.length];
}

// The foreman, by region (said aloud: the mill is loud, and its hands talk all shift).
export const FOREMAN = {
  mill: [
    'Gong. Ear wool in. Looms on. That is the whole of the morning.',
    'We make the quiet. We have not got time for it.',
    'They come down from the High to watch us card, write NICE on a slate, and go home. You are welcome to do the same.',
    'Line two is threaded. Throw the lever if you like. Everyone wants to, once.',
    'The needle loom on three was off since Tuesday. You can hear the difference. So could I.',
    'Six hundred metres for Hush\'s arcade this week. They will never thank us out loud. They write it on the board.',
  ],
  woodtable: [
    'One shift here. We go home at six and the children ask what we made. Felt, every time.',
    'Half the street works here or has an aunt who does. The press is my aunt\'s.',
    'The quiet end of every hall in this quarter is hung in our felt. The loud end too, for that matter.',
    'Line two is threaded. Throw the lever if you like. The school comes on Fridays to do the same.',
    'Offcuts go in the box by the door. Free to schools. The children make yews out of them.',
    'Small mill, small orders. We did the nursery\'s mats last month. Nobody heard a thing, which was the point.',
  ],
};
export const FOREMAN_SHUT = [
  'Locked off for the night. The key is on my belt and my belt is going home.',
  'The line is cold. Come back after six in the morning and you can throw the lever.',
  'Nothing turns at night here. One shift, then the felt dries on its own.',
  'Shut. The drying loft works through the night without anybody. Felt is patient.',
];
export const CHANGE = [
  'Shift change. Every machine is stopped for the gong. Wait for the second gong.',
  'Gong twice, then the next shift starts the looms. Do not ask why twice.',
  'Everything stops at the change. You can hear the felt drip in the loft.',
  'The change. Aprons off the hooks, aprons on the hooks. Two minutes.',
];

// The start lever: the toast when the line spins up, and when it is stopped.
export const START = [
  'You throw the lever. The cylinder takes the belt, the doffer follows, and the line comes up to a roar you feel in your teeth.',
  'The lever goes over with a clunk. Three machines wind up together and the web starts to come off the doffers like breath on glass.',
  'Somebody shouts "line two" and you throw the lever. The carding line comes up to speed in four seconds and stays there.',
  'The lever, a clunk, and the whole bay starts to turn. A carder gives you a nod and does not stop talking.',
];
export const STOP = [
  'You pull the lever back. The line runs down over half a minute, the cylinders still turning when you can already hear the looms again.',
  'The line coasts down. The web stops coming. A carder chalks the metres on the frame.',
  'Back goes the lever. The roar falls off the bay and leaves the needle looms, which are loud enough.',
  'The carding line slows and stops. Somebody says "thank you" in a way that means "that will do".',
];

// The ear wool by the door (section 5; the custom Free wool).
export const WOOL_IN = [
  'The card on the tin says TAKE SOME. PAY THE TIN. 0.02, and under it, smaller, GUESTS AND CHILDREN FREE. You twist two plugs. The mill goes from roaring to a long way off.',
  'Ear wool from the box, free to guests. You push it in and the mill becomes a large room some distance away.',
  'Two twists of vat-fibre wool. The looms go dull, the voices go to murmurs, and you can hear your own breathing.',
  'You take some wool, guest\'s rights, and put it in. The roar folds up into a low far rumble, as if the mill were a deck down.',
];
export const WOOL_OUT = [
  'You take the wool out. The mill comes back all at once.',
  'Out comes the wool, and the roar with it.',
  'You pull the wool out and the room is loud again, close and bright.',
  'Wool out. Every loom is right next to you again.',
];

// A finished roll (section 5), and the drip (section 5 and the discovery drip-trays).
export const ROLL = [
  'Three layers of this between you and a tuba, and the tuba is a rumour.',
  'Dense, dry, a little warm from the press. You knock on it and hear nothing at all.',
  'The roll is tagged for a hall in a hushed quarter. Your hand sinks in a finger\'s width and stops.',
  'A label on the core: VAT FIBRE · NEVER WOOL · 3 LAYERS · 41 M². It weighs about what you do.',
];
export function dripLine(cm, deck) {
  return 'A drip lets go of the clamp bar six metres up and falls. It lands in the tray a hand\'s width anti of where it left the felt. The fitter chalked the offset on the tray: ' + cm + ' CM. That is right for deck ' + deck + '.';
}
export const DRIP_MORE = [
  'Every tray in the loft is set the same way. Nobody moves the trays.',
  'On the High decks the same drip lands further off. The trays there are set further anti.',
  'If the trays were under the rails the floor would be wet on one side and the trays dry.',
  'The fitter says twenty-eight centimetres in every mill she has worked in. She means this one.',
];

// The tea trolley's tally (section 5).
export function trolleyTally(seed) {
  const thanked = 18 + ((seed >>> 3) % 27), stayed = 1 + ((seed >>> 7) % 4);
  return 'THANKED BY VISITORS THIS MONTH: ' + thanked + ' · VISITORS WHO STAYED FOR THE CARDING: ' + stayed + ' · TEA 0.05';
}
export const TEA = [
  'Tea from the trolley, strong, in a cup with a felt sleeve. The trolley-hand chalks you onto the tally as a visitor who stayed.',
  'A cup of tea, 0.05. It is the loudest tea you have ever drunk and somehow the best.',
  'The trolley-hand pours, says "you stayed", and adds a stroke to the tally.',
  'Tea in a felted cup. The steam leans a little spinward as it rises. Nobody here notices any more.',
];

// The board by the door, by region (the region's boards, section 3).
export const DOOR = {
  mill: [
    'SHIFT CHANGE AT 06:00 AND 18:00. GONG TWICE. DO NOT ASK WHY TWICE.',
    'EARS: THE CLINIC TESTS ON THURSDAY. WEAR THE WOOL. WE MEAN IT.',
    'WE MAKE THE QUIET. WE DO NOT HAVE TO LISTEN TO IT.',
    'LOST: AN APRON WITH A CARD IN THE POCKET. THE CARD IS FOR YOU, BERIT. IT IS YOUR BIRTHDAY.',
    'SKITTLES FRIDAY: MILL ELEVEN v. CARDING ROOM',
    'OFFCUTS: FELT BY THE KILO. FREE TO SCHOOLS, 0.5 TO EVERYONE ELSE.',
  ],
  woodtable: [
    'ONE SHIFT, 06:00 TO 18:00. THEN HOME.',
    'OFFCUTS IN THE BOX. FREE TO SCHOOLS. CHILDREN, ONE HANDFUL EACH.',
    'SCHOOL VISITS FRIDAYS. THE LEVER IS THROWN BY WHOEVER IS QUIETEST.',
    'THE FELT SHAPES ON THE WALL WERE MADE BY THE NURSERY. ADULTS MAY ADMIRE.',
    'CHOIR TUESDAY 19:30. THE PRESS-HANDS SING BASS.',
    'EARS: THE CLINIC TESTS ON THURSDAY. WEAR THE WOOL.',
  ],
};
export const OFFCUTS = [
  'A box of felt offcuts in every colour the mill makes. A card: FREE TO SCHOOLS. Somebody has made a small yew out of three pieces and left it on top.',
  'Offcuts by the kilo, free to schools. A child\'s slate on the box reads THANK YOU FOR THE BLUE.',
  'Felt scraps sorted by colour into four tubs. The night colour is nearly gone. The children like it best.',
  'A box of offcuts and a pair of blunt scissors on a string. The card says ONE HANDFUL EACH. SCHOOLS, TWO.',
];
export const APRONS = [
  'Aprons on hooks, each with a name stitched in a bright thread, and a roll of ear wool tied to every hook.',
  'Thirty aprons, thirty names. The second shift\'s hang on the right. One hook says VISITOR and is empty.',
  'Aprons, gloves, ear wool. A notice: WASHED AT THE NIGHT PRICE. COLLECT YOUR OWN.',
  'A row of aprons and one with a card in the pocket. The card says BERIT.',
];
