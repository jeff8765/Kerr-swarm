// The day-dark rooms' words (content/drums/sloe.md, section 5, `daydark`). Every list has four or more. Rooms let by
// the afternoon to night workers, to anyone ill, and to parents of a new baby who need four hours somewhere else.
import { pick } from './lots_special_kit.js';

export const DARK_SUBS = {
  night: ['Day-dark rooms', 'Sleep by day', 'An afternoon 0.20', 'Soft doors, red lamps', 'The keeper knocks'],
  mill: ['Day-dark rooms, second shift', 'Sleep between shifts', 'An afternoon 0.20', 'Quiet for the night shift', 'The keeper knocks'],
};

export const RULES = [
  'SHOES OFF. DOORS SHUT. NO ALARMS: THE KEEPER KNOCKS.',
  'SNORING IS PERMITTED. IT IS NOT ADMIRED.',
  'IF YOUR DOOR SLATE SAYS \'DO NOT KNOCK\' WE WILL NOT, AND YOU WILL BE LATE.',
  'RED LAMP ON: ASLEEP. RED LAMP OFF: ALSO PROBABLY ASLEEP.',
];
export const KNOCKS = ['3: KNOCK AT 16:30', '7: KNOCK AT 15:00, AND AGAIN', '9: DO NOT KNOCK, BABY AT HOME', '11: KNOCK SOFTLY, SHE IS NINETY'];
export const PRICES = 'AN AFTERNOON 0.20 · A WHOLE DAY 0.30 · ILL: FREE';
export function priceWhy(seed, k) {
  return pick(seed + k, 31, [
    'The dark costs nothing. What the room saves is a home\'s 200 lux while its sleeper is out: about 0.06 kWh a day, and the block gives it to its wood.',
    'Twelve square metres at about 0.05 a square metre a day is 0.6 a day, so an afternoon is 0.20.',
    'Nobody pays for the dark. You pay for the twelve square metres round it, by the afternoon.',
    'The rent is the floor. The quiet and the dark are free, and so is the knock.',
  ]);
}

export const REST = [
  'An hour later the keeper knocks twice, softly, and you are not sure where you are.',
  'Dark, felt, the jug, the hook. Then two soft knocks, an hour gone, and the red lamp clicks off.',
  'You sleep at once, the way you never do at home. Two knocks. An hour. Somebody in the next room is snoring, permitted, not admired.',
  'The door closes with a hand on its edge. You wake to two knocks and the smell of somebody\'s tea in the corridor.',
];
export const REST_ILL = ['"Ill? No charge. Lie down. I will knock in an hour."', '"Free for the ill. Shoes off. I will knock."', '"Lie down. Nobody pays to be poorly here."', '"Number one is warm and nearest. In you go."'];

export const LAMPS = [
  'Red lamp on: asleep. The felt door does not quite meet the floor, and nothing comes through it at all.',
  'A small red lamp over the door, and on the door slate in chalk: BACK TO WORK AT EIGHT.',
  'The red lamp is off. Also probably asleep.',
  'Red lamps down the corridor, most of them lit, a row of small red dots going away into the dark.',
];

export const KEEPER = {
  night: [
    'Good afternoon. Or good evening: here we say good morning at eight at night. You will get used to it.',
    'Twelve rooms, eleven asleep. Number nine has a baby at home and must not be knocked for anything.',
    'I knock twice, softly. If that does not work I knock twice again, slower. Nobody has ever needed a third.',
    'They work the night. Their flats face the avenue, and the avenue is loud by day, so they come here.',
    'Shoes off at the mat. The floor is felt and it remembers shoes.',
  ],
  mill: [
    'Second shift sleeps here between the gongs. Six to two, mostly, then home to eat.',
    'The mill is next door and you cannot hear it. That is the whole of my job, and the felt does it.',
    'Aprons on the hooks, ear wool in the jug. Some of them sleep in the wool.',
    'Half full by day. The first shift sleeps at home like ordinary people.',
    'I knock at the change of shift. They do not need the gong. They have me.',
  ],
};
export const KEEPER_OFF = ['A slate on the desk: KEEPER BACK AT SEVEN. KNOCKS ARE ON THE LIST.', 'Nobody at the desk. The knock list hangs by it, every slate wiped for tomorrow.', 'The keeper\'s chair is pushed in and the lamp is low. The rooms are empty at this hour.', 'A slate: AT NIGHT THE ROOMS ARE DARK AND FREE TO THE ILL. LIE DOWN.'];
export function nightMorning(h) { return h >= 19.5 && h < 21 ? 'Good morning, the keeper says, and means it: it is eight in the evening, and here that is the start of the day.' : null; }
