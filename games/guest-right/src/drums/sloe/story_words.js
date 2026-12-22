// story_words.js: the words of Sloe's three nights that are data, not conversation (content/drums/sloe.md sections 8
// and 9): the journal's threads, the day's nudges, the Slate at the station ring by edition, the card home's lines and
// the ending. The conversations are in story_station.js, story_home.js, story_aud.js, story_down.js, story_hush.js.

// ---- the threads. A step is done by something the player does (story.js says which flag or place does each).
export const THREADS = [
  { id: 'sloe-mouthpiece', title: "The Bellow's mouthpiece",
    text: 'A felt bag left at the guest desk for anyone going up to the wood: a cracked mouthpiece from the street that never signed, and a slate for the woman who keeps the hush.',
    steps: [
      'Sign in at the guest desk under the Slate',
      'Take the felt bag up to the silent wood. Aud Brennan keeps the old yews, six till six, not Saturdays',
      "Take Aud's slate to a hornwright. The nearest to Rowanfall is in Fallen Birch, in the Rollers mill quarter; the unsigned blocks round the Din have two each",
      "Be in the Pump Hall's gallery before six in the morning, and ask Goran for bronze",
      'Give the hornwright the bronze bush',
      'Fetch the new mouthpiece from the hornwright, after four',
      'Friday night in the Din: three doors, a turned coat, and Nkosi on his box',
      'The Bellow, at ten on Friday',
      'Saturday at ten: Old Rakes, 352·9. Come and be talked at',
    ],
    later: [5, 7, 8] },
  { id: 'sloe-ride', title: 'A ride argued both ways',
    text: 'One ride in the Hollow open to voices from three till six, for children too small to write. Dilys Moyo started the petition. Guests cannot sign it, so she wants you to hear the other side properly.',
    steps: [
      'Lunch at the Rowanfall table. Sit at either end',
      'Breakfast at Hush, deck 121, seven till nine. Find the raker with the beautiful hand',
      "Yrsa's case against, out loud, behind two felt doors",
      'Aud at home in Old Rakes, on Saturday morning',
      'The count on the Long Slate, Saturday at three',
      "The naming in Rowanfall's court, Saturday at five",
    ],
    later: [1, 3, 4, 5] },
  { id: 'sloe-loud', title: 'The rest of us',
    text: 'Femke says the hush is a few hundred woods and a lot of breakfasts, and the rest of Sloe is making felt and arguing about rent. Go and hear the rest of it.',
    steps: [
      'A felt mill, where they make the quiet and talk all shift',
      'Low Pressure, the pump crews\' canteen in the Keel',
      'Tea in the talking High, where the old rakers took their names off',
      'A loud table, or the Din itself',
      'A night quarter at breakfast, which is at eight in the evening',
    ] },
  { id: 'sloe-lodging', title: 'Deck twenty, flat seven',
    text: 'Femke has given you a key on a cord. Rowanfall is straight up from the station: a court with a grove at one end and a hall with two ends.',
    steps: ['Up to Rowanfall, and the stair from its lobby to deck twenty, flat seven'] },
  { id: 'sloe-card', title: 'A card home',
    text: 'The fourth morning. The block office has left a card under your door.',
    steps: ['Write a card home'] },
];

// ---- the day's moments: a quiet toast or banner, once each, while the window is open. `when` reads game.flags.
export const NUDGES = [
  { id: 'th-desk', day: 1, at: 10, to: 12, text: 'Guests sign in at the guest desk, under the Slate. Lent slates, keys, the Margin.', when: (F) => !F['sloe.bag'] },
  { id: 'th-lunch', day: 1, at: 12.4, to: 14.5, banner: ['The Rowanfall table', 'Lunch: wild garlic noodles, at either end'], when: (F) => F['sloe.bag'] && !F['sloe.dilys'] },
  { id: 'th-wood', day: 1, at: 15, to: 17.5, text: 'The wood is open to anyone who walks it silent. Aud Brennan is among her yews until six.', when: (F) => F['sloe.bag'] && !F['sloe.aud'] },
  { id: 'th-tune', day: 1, at: 18.8, to: 19.6, text: 'The Din\'s band tunes from seven on Thursdays. The hornwrights are open till late.', when: (F) => F['sloe.aud'] && !F['sloe.hornwright'] },
  { id: 'th-choir', day: 1, at: 19.3, to: 20.2, text: 'The Linden Lees choir practises at half past seven. Eleven voices, two in tune.' },
  { id: 'th-bed', day: 1, at: 22, to: 23.5, text: 'Your flat is up the stair from the Rowanfall lobby: deck twenty, flat seven.', when: (F) => F['sloe.hornwright'] && !F['sloe.bronze'] },
  { id: 'fr-gap', day: 2, at: 4.6, to: 5.8, banner: ['The Pump Hall', 'The change is at six. Be in the gallery before it.'], when: (F) => F['sloe.hornwright'] && !F['sloe.bronze'] },
  { id: 'fr-hush', day: 2, at: 6.6, to: 8.5, text: 'Breakfast at Hush, deck 121, until nine. Nobody says a word.', when: (F) => F['sloe.dilys'] && !F['sloe.yrsa'] },
  { id: 'fr-four', day: 2, at: 15.8, to: 18, text: 'The hornwright said four o\'clock.', when: (F) => F['sloe.turning'] && !F['sloe.mouthpiece'] },
  { id: 'fr-din', day: 2, at: 19.5, to: 21.5, banner: ['Band night', 'The Din, from eight. The Bellow at ten.'] },
  { id: 'sa-aud', day: 3, at: 9.3, to: 11, text: 'Old Rakes, 352·9, at ten. A cab will take you to any block there is.', when: (F) => F['sloe.bellow'] && !F['sloe.flat'] },
  { id: 'sa-noon', day: 3, at: 11.7, to: 12.3, text: 'The petition for the talking ride closes at noon.' },
  { id: 'sa-count', day: 3, at: 14.3, to: 15.5, banner: ['The Long Slate', 'The counters chalk the final figures at three'], when: (F) => !F['sloe.count'] },
  { id: 'sa-naming', day: 3, at: 16.4, to: 17.4, text: "A naming in Rowanfall's court at five. The aunts will stand.", when: (F) => !F['sloe.naming'] },
  { id: 'su-card', day: 4, at: 6.5, to: 14, text: 'The block office in Rowanfall has left a card for you.', when: (F) => !F['sloe.card'] },
];

// ---- the Slate at the station ring: chalked at 06:30 and 18:00 (section 8). An edition is the day and the half of it.
// Births and deaths move about 4,450 a day; the petition as section 9 gives it.
const N = (v) => v.toLocaleString('en-GB');
const ED = {
  '1a': { born: 889412, died: 889077, guests: 401900, f: 8402118, a: 8377640, silent: 41 },
  '1b': { born: 891637, died: 891304, guests: 401900, f: 8431906, a: 8415322, silent: 41 },
  '2a': { born: 893861, died: 893529, guests: 402640, f: 8498560, a: 8491204, silent: 42 },
  '2b': { born: 896085, died: 895756, guests: 402640, f: 8547031, a: 8530118, silent: 42 },
  '3a': { born: 898309, died: 897983, guests: 399815, f: 8590412, a: 8588206, silent: 43 },
  '3b': { born: 900534, died: 900208, guests: 399815, f: 8611240, a: 8603977, silent: 43, closed: true },
};
const SHORE = {
  1: '07:00 ALDERMERE AND 12 · 11:00 HOLLYSHAW AND 12 · 15:00 ROWANBRAKE AND 12 · 19:00 LONG RIDE AND 12',
  2: '07:00 ELDERHOLT AND 12 · 11:00 BIRCHLIGHT AND 12 · 15:00 MAPLELEES AND 12 · 19:00 GREY GRIT AND 12',
  3: '07:00 LINDENFEN AND 12 · 11:00 SEVEN BIRCHES AND 12 · 15:00 OSIERBANK AND 12 · 19:00 HEATHERDEN AND 12',
};
const NAMES = {
  1: 'AINO TAKEDA, FOR AINO RASKU, 117 · LUDO AMADI, FOR LUDO AMADI, 109 · TUVA KARIUKI, FOR BJORN EKELAND, 121',
  2: 'PERNILLE QUAYE, FOR PERNILLE OYAMA, 112 · KANOA ERIKSEN, FOR WYNN ERIKSEN, 98',
  3: 'EILIF CARUANA, FOR EILIF CARUANA, 119 · IN ROWANFALL COURT AT 17:00, THE AUNTS STANDING',
};
// which edition stands now
export function slateEdition(day, h) {
  const d = Math.max(1, Math.min(3, day || 1));
  if (day > 3) return '3b';
  if (h < 6.5) return d > 1 ? (d - 1) + 'b' : '1a';
  return d + (h >= 18 ? 'b' : 'a');
}
// the Slate as panels of chalk: [title, lines]
export function slatePanels(ed) {
  const e = ED[ed] || ED['1a'], d = +ed[0];
  const people = 200000000 - (5199035 - (e.born - e.died));
  const ride = e.closed ? ['CLOSED AT NOON · FOR ' + N(e.f), 'AGAINST ' + N(e.a), 'IT GOES TO THE ASSEMBLY, WITH ITS ANSWER']
    : ['FOR ' + N(e.f) + ' · AGAINST ' + N(e.a), 'NEEDED ' + N(8500000), 'CLOSES SATURDAY NOON'];
  return [
    ['THE SLATE', ['STATION RING TWO · CHALKED ' + (ed[1] === 'a' ? '06:30' : '18:00'), 'SHARES ' + N(200000000), 'PEOPLE ' + N(people)]],
    ['THE MARGIN', [N(200000000 - people) + ' · DOWN ' + (e.born - e.died) + ' SINCE BOOKING DAY', 'PLACES ' + N(90000000) + ' · HELD BY THE DRUM ' + N(2342000), 'BORN ' + N(e.born) + ' · DIED ' + N(e.died)]],
    ['TALKING RIDE', ride],
    ['SHORE TODAY', [SHORE[d], 'GUESTS LAST NIGHT ' + N(e.guests)]],
    ["TODAY'S NAMES", [NAMES[d], 'SILENT DAYS IN THE HOLLOW: ' + e.silent + (d === 1 ? ' (LAST WORD: A CHILD, AT THE LAKE. FORGIVEN.)' : '')]],
  ];
}
// the Slate read aloud, so to speak: what "Read the Slate" says
export function slateRead(ed) {
  const e = ED[ed] || ED['1a'];
  const out = [];
  out.push('Thirty metres of slate, chalked by hand by two chalkers on a rolling ladder. Nothing on it moves. ' + (ed[1] === 'a' ? 'Chalked at half past six this morning.' : 'Chalked again at six this evening.'));
  out.push('PEOPLE ' + N(200000000 - (5199035 - (e.born - e.died))) + '. MARGIN ' + N(5199035 - (e.born - e.died)) + ', DOWN ' + (e.born - e.died) + ' SINCE BOOKING DAY. BORN ' + N(e.born) + ', DIED ' + N(e.died) + '.');
  out.push(e.closed ? 'TALKING RIDE: CLOSED. FOR ' + N(e.f) + ', AGAINST ' + N(e.a) + '. Somebody has drawn a very small line under the FOR, and somebody else a very small line under the AGAINST.'
    : 'TALKING RIDE: FOR ' + N(e.f) + ', AGAINST ' + N(e.a) + ', NEEDED 8,500,000. ' + (e.f >= 8500000 ? 'Over the line since last night. Nobody has written anything next to it, which in Sloe is a great deal of restraint.' : 'Under the FOR, small, in red: NEARLY.'));
  return out;
}

// ---- the card home: the three fronts and the three lines the block office offers (section 9, step 10)
export const CARD_FRONTS = [
  { id: 'wood', t: 'The silent wood: the round ride standing on end, and the lake curving up with it' },
  { id: 'bell', t: "The Bellow's bell at the end of the Din, the floor curving up to it" },
  { id: 'slate', t: 'The Long Slate, two hundred and forty metres of handwriting' },
];
export const CARD_LINES = [
  { id: 'argue', t: 'Sloe is the quiet drum, and some of it plays the horn, and some of it rakes grit before breakfast, and they argue about one ride on a wall a thousand metres up without saying a word.' },
  { id: 'mouthpiece', t: 'I carried a mouthpiece from a street that never signed to a woman who keeps the hush, and back. She stood in the second lock to hear it. She said BETTER.', need: (F) => F['sloe.bellow'] && F['sloe.mouthpiece'] && F['sloe.invited'] },
  { id: 'pumps', t: 'Under everything you can hear the pumps. I met the man who keeps them. He says nobody upstairs has ever thanked the water.', need: (F) => F['sloe.bronze'] || F['sloe.gap'] },
];
// the Long Slate's lines (section 6), for the landmark's set piece to offer and the ending to keep
export const SLATE_LINES = [
  { id: 'spelt', t: 'SPELT WAS HERE, ON GUEST-RIGHT' },
  { id: 'thanks', t: 'THANK YOU FOR THE SLATE' },
  { id: 'both', t: 'BOTH OF YOU ARE RIGHT' },
  { id: 'listened', t: 'I CANNOT SIGN. I LISTENED TO BOTH.', need: (F) => F['sloe.dilys'] && F['sloe.yrsa'] },
];

