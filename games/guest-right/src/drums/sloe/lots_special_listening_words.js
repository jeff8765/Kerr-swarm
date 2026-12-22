// The listening room's words (content/drums/sloe.md, section 5, `listening`). Every list has four or more. The keeper
// is a listener, a calling: they note any change in the drum's sound and report it.
import { pick } from './lots_special_kit.js';

export const ROOM_SUBS = {
  hushed: ['The listeners', 'Sit and listen', 'Listening, all hours', 'Hear the drum', 'Quiet, please, and then quieter'],
  woodtable: ['Listening hour', 'Sit and listen', 'Parents\' hour at seven', 'Hear the drum', 'Children welcome, quietly'],
};

// One thing at a time, while the player sits: the design's four toasts and the card's other sounds, in order.
export const STEPS = [
  { key: 'all', lines: ['Under everything: fans, pumps, water. You have lived inside this sound your whole life.', 'At first, nothing. Then everything at once, very far away: fans, pumps, water.', 'The room is so quiet that the drum comes up through it like a floor.', 'Under the quiet, the whole drum, low and steady, the way it always has been.'] },
  { key: 'pumps', lines: ['The pumps. Somewhere a long way down, the pumps.', 'Under the fans, slower, the pumps in the Keel, turning.', 'The pumps, felt more than heard, a long way below your feet.', 'Pumps: a deep note with a slow pulse in it, once every few seconds.'] },
  { key: 'water', lines: ['Water moving in the pipe behind the wall, a thin steady run.', 'A pipe somewhere in the wall, full and running, very softly.', 'Water in the pipe. It has been running all along. You only now hear it.', 'The water main breathes behind the plaster: a run, a pause, a run.'] },
  { key: 'cab', lines: ['A cab goes past in the core, a long soft rush, and then nothing.', 'Behind the grille a light slides up the shaft, a cab, and the rush follows it away.', 'A cab in the core: a whisper rising, a light through the grille, gone.', 'Something passes in the shaft behind the grille. A cab. Then the quiet closes up again.'] },
  { key: 'breath', lines: ['Someone on the next bench breathes in, and out, and in.', 'Your own blood, in your ears. Somebody near you breathes out, slowly.', 'The person next to you breathes. You would rather not mention it, and nor would they.', 'Breath, yours and theirs. The drum underneath, going round.'] },
];
export const DONE = [
  'You open your eyes. It is still dark. Everybody is still listening.',
  'You stand up very quietly. The listener at the desk nods without looking up.',
  'Half an hour has gone, or two minutes. The room does not say which.',
  'You get up. The bench creaks, and three people wince in the dark.',
];

export const CARD = 'WHAT YOU CAN HEAR: FANS · PUMPS · WATER IN THE PIPE BEHIND THE FRONT WALL · A CAB IN THE CORE · YOUR OWN BLOOD · THE PERSON NEXT TO YOU, WHO WOULD RATHER YOU DID NOT MENTION IT.';
export const CARD_PENCIL = ['Added in pencil: THE LIFTS AT SIX, WHEN THE SHIFT CHANGES.', 'Added in pencil: A CHILD, SOMETIMES, DECK ABOVE.', 'Added in pencil: NOTHING, IF YOU ARE LUCKY. THAT IS ALSO THE DRUM.', 'Added in pencil, small: THE TEA URN NEXT DOOR. SORRY. WE HAVE ASKED.'];

export const FAULTS = [
  'HEARD: A WHINE IN CORE CHANNEL 3. REPORTED. MENDED IN 2 DAYS.',
  'HEARD: A FAN BEARING. REPORTED. THE METER AGREED 9 DAYS LATER.',
  'HEARD: NOTHING NEW. GOOD.',
  'HEARD: A CHILD SINGING, DECK ABOVE. NOT A FAULT.',
  'HEARD: A TICK IN THE PUMP NOTE, ONCE A TURN. GORAN SAYS IT IS FINE. NOTED ANYWAY.',
  'HEARD: THE WATER MAIN HESITATE AT 03:10. REPORTED. A VALVE, CHANGED BY NOON.',
];
export function faultLines(seed, n) {
  const a = FAULTS[(seed + n) % FAULTS.length], b = FAULTS[(seed + n + 3) % FAULTS.length];
  return [a, b, pick(seed, 30 + n, ['Inside the cover, in another hand: THE LISTENERS HAVE CAUGHT MORE BEARINGS THAN THE METERS. KEEP WRITING.', 'Forty-one years of these, in ninety books, on the shelf behind the desk.', 'Every entry is signed and timed to the minute. Some are timed to the second.', 'The last page is ruled ready for tonight.'])];
}

export const SLAB = [
  'Through your back, very faint, the floor is going round. It takes a hundred and ten seconds and you will never feel it.',
  'You lie on the slab. The springs give a little. Somewhere under you, the drum turns once every hundred and ten seconds.',
  'Flat on the slab, eyes shut. The pumps come up through the springs, and the turning does not, though it is there.',
  'The slab sways a hair as you settle. The drum goes round under you in a hundred and ten seconds, and you will never feel it.',
];

export const LISTENER = {
  hushed: [
    'Twenty-two years. I could tell you which fan, by deck, with my eyes shut. I usually have them shut.',
    'We write down anything new. Most nights there is nothing new. That is the best kind of night.',
    'The meters are very good. We are slower, and we hear things they were not built to listen for.',
    'Sit wherever you like. If you hear something odd, come and whisper it to me.',
    'It is a calling, like warden or raker. Nobody claps. That suits us.',
  ],
  woodtable: [
    'Parents come at seven, after the children are down. Some of them fall asleep. That is allowed.',
    'The children are better at it than we are. They hear the cabs first.',
    'We write down anything new. A child once heard a bearing nine days before the meter. She keeps the page.',
    'Sit anywhere. If the child next to you whispers what they hear, let them.',
    'The tables next door eat at six. By seven it is quiet enough.',
  ],
};
export const NIGHT_DESK = ['The listener is on the slab with their eyes shut, still on duty. The book is open on the desk.', 'A slate on the desk: ON THE BENCHES. WHISPER IF IT IS URGENT.', 'The desk lamp is turned down to a thread. The book is open at tonight, empty so far.', 'Nobody at the desk. The pencil is on the open book, sharpened at both ends.'];
