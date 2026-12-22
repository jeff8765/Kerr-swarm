// What the upper school says (content/drums/rue.md §5 upperschool, §3, §10). Every pupil from a three-child year, so
// two sittings, every locker shared. Loud, cheerful, crowded; nobody makes a speech about why.
export const US_NAMES = ['{n} Upper School', '{n} Upper', 'The Upper School, {n}', '{n} Upper School · Two Sittings'];
export const US_SUBS = ['ages ten to seventeen · two sittings', 'morning 07:30 · afternoon 13:00', 'two sittings · changeover 12:45', 'ages ten to seventeen · lockers shared'];

// first names for locker cards (morning, afternoon), the design's pair first
export const PAIRS = [['Kemi', 'Yaw'], ['Ines', 'Tobiah'], ['Marit', 'Sol'], ['Femi', 'Ottilie'], ['Rahel', 'Jun'], ['Bram', 'Asha'], ['Lio', 'Petra'], ['Noor', 'Caspar'], ['Ada', 'Kwame'], ['Ilse', 'Teo'], ['Zara', 'Malin'], ['Oskar', 'Wren']];
export const TINS = ['the biscuit tin is disputed', 'the umbrella is shared', 'the bottom hook is Yaw\'s on Tuesdays', 'please stop eating my apples', 'the spinball is in the bag, the bag is mine', 'whoever has the blue pencil, it is mine, and it is fine'];
export function lockerLine(pair, tin, evening) {
  return '"Morning: ' + pair[0] + ' · Afternoon: ' + pair[1] + (evening ? ' · Evening: ' + evening : '') + ' · Top shelf ' + pair[0] + '\'s, bottom shelf ' + pair[1] + '\'s, ' + tin + '."';
}
export const EVENING = ['Moss (clinicians\' course)', 'Hal (evening sums)', 'Tilde (Thirds\' reading)', 'Aron (fitters, year two)'];

export function changeover(pct) {
  return ['"12:45. Morning out by the spinward door, afternoon in by the anti door. Going spinward you are two parts in a hundred heavier. You will notice by Friday."', 'Pencilled under it: 2 × 1.4 m/s ÷ V. On this deck that is ' + pct + '%.'];
}
export const RULE = 'Axis flies true. Spin sinks. Anti floats.';
export const RULE_MORE = ['Spinball, over the hall door, in letters a hand high.', 'Under it, chalked: "And the referee is always right, even when spinning."', 'Under it, in pencil: "Anti floats, but it also drifts. Mind the wall."', 'Under it: "Both sittings play on Fridays. One team each. It is very crowded."'];

export const TEACHER = [
  'Two sittings for eight years. When the little ones come up there\'ll be one sitting and half of it empty.',
  'I teach the same lesson twice a day. The afternoon one is better. I\'ve rehearsed.',
  'Every year a three-child year. The rooms were built for half of them. We built the timetable instead.',
  'At a quarter to one the corridor is two schools passing. Stand by the wall and it goes round you.',
  'The morning lot leave notes in the desks for the afternoon lot. I am not supposed to read them. I read them.',
  'They are lovely and there are a great many of them. Both things at once, all day.',
];
export const KEEPER = ['I keep the timetable. The timetable keeps the school. It is on a slate because it changes.', 'Changeover at 12:45. I ring the bell, both halves move, nobody is trampled. Usually.', 'Two of everything: two registers, two dinner sittings, two of me if I could manage it.', 'The lockers have three names in the Lodgings. Evening classes. The lockers do not complain.'];
export const KEEPER_SHUT = ['Both sittings are home. The bell is on its hook. The corridor is resting.', 'Shut. The lockers are full of two people\'s things, and nobody to argue about them.', 'Back at half seven for the morning, one for the afternoon.', 'The evening class has the room by the door. Otherwise we are shut.'];
export const RING_DONE = ['You ring it. Both halves of the school move at once: doors open, the corridor fills, and every card on every locker turns over to the other name.', 'The bell goes. The morning pours out spinward, the afternoon pours in anti, and the lockers change hands without a word.', 'Clang. The corridor is a crowd for one minute and then two different classes are sitting in the same rooms.', 'You ring the changeover. A teacher nods at you, steps into the corridor and is carried away.'];
export const RING_EARLY = ['The keeper takes the bell back gently. "Not yet. It is not a quarter to one."', 'The keeper shakes their head. "The bell is for 12:45. Ring it now and I have two schools in the corridor and no reason."', '"Changeover is 12:45," says the keeper. "You may hold the bell. You may not ring it."', 'Not now. The bell rings once a day, at a quarter to one, and both sittings know the sound.'];
