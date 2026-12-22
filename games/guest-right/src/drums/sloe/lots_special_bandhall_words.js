// The band hall's words (content/drums/sloe.md, section 5, `bandhall`). Every list has four or more, so no two blocks
// read alike. Lengths are the design's: every tube 1.8 times its old length, because sound runs 1.8 times as fast.
import { pick } from './lots_special_kit.js';

export const HALL_SUBS = {
  unsigned: ['Rehearsal 16:00 to 22:00', 'Horns kept, horns lent', 'Brass by the metre', 'Players wanted, any lungs', 'Band practice nightly'],
  woodtable: ['The children\'s band', 'Slides run after school', 'Small players, long horns', 'Band 15:30 to 18:30', 'Learners welcome, rods lent'],
};

// The board (every-row's title): the design's lines, and a last line of this hall's own.
export function whyLines(seed, longest) {
  return [
    'Sound runs 1.8 times as fast in our air, so a note needs 1.8 times the tube.',
    'Trombone: 2.7 m in old air, 4.9 here. Tuba: 5.5, 9.9. Long horn: 3.7, 6.6.',
    'The drums are the size they are anywhere.',
    pick(seed, 41, [
      'Our longest on the rack tonight: ' + longest + ' m, coiled. It is played sitting down.',
      'A slide in seventh stands 2.4 m out. An arm reaches 0.7. Hence the rod.',
      'The street outside is 7 m tall. The rack wall holds ' + longest + ' m of one horn.',
      'Nobody here is taller than their trombone. Nobody has been since the first fill.',
    ]),
  ];
}

export const HIRE = ['HORNS HIRED BY THE METRE. TUBAS BY THE COIL.', 'BRING IT BACK IN ONE PIECE. BRING IT BACK IN THE SAME NUMBER OF PIECES.', 'MOUTHPIECES ARE YOURS. TUBES ARE OURS.', '0.05 A METRE AN EVENING.'];
export function hireLine(seed, k) { return HIRE[(seed + k) % HIRE.length]; }

// The scores slate: merrow-rows.md's form, the figures by block.
export function scoreLines(seed) {
  const n = (s, a, b) => a + ((seed >>> s) % (b - a + 1));
  return [
    pick(seed, 43, ['LAST NIGHT\'S MARKS', 'MARKS, OUT OF TEN', 'HOW WE DID', 'THE CONDUCTOR\'S MARKS']),
    'TROMBONES ' + n(1, 5, 9) + ' · TUBAS ' + n(4, 6, 10) + ' · HERALDS ' + n(7, 4, 8) + ' · CONDUCTOR ' + n(10, 2, 6),
    pick(seed, 44, ['TUBAS: STOP WINNING', 'HERALDS: TOGETHER THIS TIME', 'CONDUCTOR MARKED BY THE BAND', 'DRUM: FINE, AS EVER']),
  ];
}

export const COMPLAINTS = [
  'The complaints box is nailed shut. The nails are newer than the box.',
  'A slot, and behind it the sound of a great many slates. Nobody has opened it in living memory.',
  'Somebody has chalked a tally on the lid. It has run out of lid.',
  'The box is nailed shut, and under the nails, in smaller letters: WE KNOW.',
  'You give it a shake. It is full, and heavy, and the band is not sorry.',
];

// The rank of six heralds by the door, graded like pipes. Semitones above the longest, which is the design's 6.6 m.
export const RANK = [0, 2, 4, 7, 9, 12];
const NAMES = ['F', 'F#', 'G', 'G#', 'A', 'Bb', 'B', 'C', 'C#', 'D', 'Eb', 'E'];
export function noteName(st) { return NAMES[((st % 12) + 12) % 12]; }
export function rankLen(k) { return Math.round(6.6 / Math.pow(2, RANK[k] / 12) * 100) / 100; }
export function oldLen(k) { return Math.round(rankLen(k) / 1.8 * 100) / 100; }

export const ANSWER = {
  band: [
    'The heralds answer down the rank, one by one, each on its own length, and the chord holds until the conductor closes a fist.',
    'The band stops mid-bar. The rank answers you, five horns in turn, and somebody in the tubas laughs into the mouthpiece.',
    'Five heralds take up your note and hand it along. The conductor writes something on a slate and shows it to you: AGAIN.',
    'The rank answers, and the tubas come in underneath without being asked. For a moment the whole hall is your fault.',
  ],
  practice: [
    'A player at the far chairs lifts a horn and answers you a fifth up, and goes back to practising.',
    'Somebody at the rack answers on a trombone, slow, without looking round.',
    'One answer, from the gallery, a long way above you, and then the practice carries on.',
    'The librarian answers on the horn at the end of the rank, then writes down which horn you used.',
  ],
  night: [
    'Nothing answers. The felt takes the note and keeps it.',
    'The hall is empty. The note goes up into the baffles and does not come down.',
    'No answer. On the complaints box, in chalk: QUIET HOUR 3 TO 4 A.M. (TRY IT).',
    'The rank stands silent round you. Somewhere above, a long horn on the gallery hums for a second.',
  ],
  children: [
    'Six children answer on six slides, each a little sharp, and argue about whose fault it was.',
    'The children\'s band answers in a heap, almost together. The teacher counts them back in.',
    'A child answers on a slide twice their height and is delighted with it.',
    'The rank answers, roughly. A small player at the back holds the note far longer than anyone asked.',
  ],
};

export const ROD = [
  'You walk the slide out 2.4 metres for the low note and back for the high one. The player nods at about the fourth try.',
  'Out to seventh: the crook is 2.4 m from the player\'s mouth and well past any arm. Back to first, 1.35. The player nods.',
  'You run the rod out along the rail and the note falls; you bring it home and it climbs. The player taps the bell: good.',
  'The rod is light and the slide is long. Seventh position is a long walk. The player plays the note you arrive at.',
];
export const ROD_CHILD = 'Slide out. Slide in. My arms are too short for this instrument.';

export const LIBRARIAN = {
  unsigned: [
    'Parts for forty, and thirty-one of them are tubas. The composer was a tuba.',
    'Mouthpieces are left by name. That one on the shelf was left to a girl who has never played. It is still hers.',
    'We tune to the Bellow on Fridays. The rest of the week we tune to each other, which is worse.',
    'If you hire a horn, bring it back in the same number of pieces. You would be surprised.',
    'The neighbours had the second door put in. We had the felt put in. We are all still friends.',
  ],
  woodtable: [
    'They start on the rod. Running a slide teaches you more than blowing one.',
    'The tubas are older than the children, and the children are older than they look.',
    'Fifteen thirty, after school. Twenty learners, eight horns, one patient conductor.',
    'A mouthpiece is left by name to a child. Most of them keep it in a drawer and never play. That is allowed.',
    'The felt is doubled here. The tables next door eat at six.',
  ],
};
export const FRIDAY = [
  'Friday: the band is at the Din. Back on Saturday, deaf and pleased.',
  'Friday is band night at the Din. The chairs are empty because everyone is there.',
  'They have all gone to the Din to hear the Bellow at ten. I keep the horns.',
  'Not tonight. Tonight it is the Din, and the whole band stands at the back of it.',
];
export const NIGHT = [
  'Rehearsal is over. The horns are on their pegs, counted.',
  'The hall is shut for the night but the door is not. Nobody steals a 9.9 m tuba.',
  'Quiet hour is three to four. The band has never managed it.',
  'Everyone has gone home. The felt is still listening.',
];

export const TUBA = [
  'You sit inside a tuba. The coil goes round you twice at your waist: 9.9 m of tube, and the bell stands over your shoulder.',
  'The chair is set in the middle of the coil. To play it you would have to be in it already, and you are.',
  'Two turns of tube round the chair, and a bell the width of a table over your head. It smells of brass polish.',
  'You sit in the tuba chair. From here the conductor\'s box is very far away and the bell is very close.',
];
export const DRUM = [
  'The drum is an ordinary drum, the size it would be anywhere. It is the only thing in the hall that is.',
  'A drum, a stick, and a drummer who says the drums are the one instrument the air left alone.',
  'You tap the drum. It sounds exactly like a drum. Everyone in the hall seems to find that restful.',
  'An ordinary drum among the long horns. The drummer has the shortest commute in the band.',
];
