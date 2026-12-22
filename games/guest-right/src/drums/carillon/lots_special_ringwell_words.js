// special.ringwell: the words (content/drums/carillon.md, section 5 `special.ringwell`; sections 3, 9 and 10).
// Every line a player reads in every block has at least four alternatives; numbers are worked from the block's deck.

// The name over the door and its small line, by the number of bells.
export function names(nb) {
  const w = nb === 8 ? 'eight bells' : 'six bells';
  return [
    ['RINGWELL', w + ' · half-muffled'],
    ['PRACTICE TOWER', w + ' · learners from ten'],
    ['THE BELL WELL', w + ' · hung fore and aft'],
    ['RINGING ROOM', w + ' · Thursdays, 7 to 10'],
    [nb === 8 ? 'EIGHT BELLS' : 'SIX BELLS', 'practice tower · half-muffled'],
  ];
}

// The rule by the door (finds `fore-and-aft`). u: the tenor's speed at the bottom of its swing, V: the floor's speed.
export function ruleLines(u, V, pct) {
  return [
    'Cut into a bronze plate by the inner door: "Hung fore and aft. Do not ask us to turn them."',
    [
      'Every wheel turns along the axis. A bell swung round the drum would go with the floor on one stroke and against it on the next: the tenor passes the bottom at about ' + u.toFixed(1) + ' m/s, the floor here runs at ' + Math.round(V) + ' m/s, and 2 × ' + u.toFixed(1) + ' ÷ ' + Math.round(V) + ' is ' + pct.toFixed(1) + '% of its weight, gained and lost every stroke.',
      'Swung spinward, a bell would weigh ' + pct.toFixed(1) + '% more on one stroke and ' + pct.toFixed(1) + '% less on the other. The ringer would feel it in the rope and the band would hear it in the striking. So the frame runs fore and aft, and nothing changes.',
      'Along the axis a bell weighs the same both ways. Round the drum it would gain 2u ÷ V of its weight one way and lose it the other: here ' + pct.toFixed(1) + '%, with the tenor at ' + u.toFixed(1) + ' m/s and the floor going round at ' + Math.round(V) + ' m/s. Every frame in Carillon is hung this way.',
      'A bell going round with the drum is heavier than a bell going against it, by ' + pct.toFixed(1) + '% at this deck. Fore and aft it is the same bell both strokes, which is the whole of the rule.',
    ],
    [
      'Under it, in pencil: "We asked once. Grandad was eight. He is still embarrassed."',
      'Somebody has chalked under it: "Turn them and you ring a different bell every stroke. Ask the Belfry."',
      'A newer card beside it: "Visitors from Sorrel: yes, we know. No, we will not."',
      'Underneath, in a child\'s hand: "fore is the front. aft is the back. I asked."',
    ],
  ];
}
export const RULE_PLATE = ['HUNG FORE AND AFT', 'Do not ask us to turn them.'];

// The thank-you board by the door, and the replies chalked under it (the custom Sing it back).
export function thanksBoard(seed) {
  const heads = [
    ['TO THE DECKS ABOVE', 'Practice Thursdays, 7 to 10.', 'Half-muffled: felt on the clappers.', 'Thank you for your patience.'],
    ['THANK YOU', 'To the decks above: practice Thursdays,', 'half-muffled, 7 to 10.', 'Thank you for your patience.'],
    ['TO OUR NEIGHBOURS', 'Thursdays, 7 to 10, half-muffled.', 'The last touch ends by five to ten.', 'Thank you for your patience.'],
    ['TO THE DECKS ABOVE', 'Six bells, half-muffled, Thursdays only.', 'Namings by arrangement.', 'Thank you for your patience.'],
  ];
  return heads[seed % heads.length];
}
export const THANKS_REPLIES = [
  'Chalked under it: "We like the Thursdays. Flat 6." And under that: "Flat 6 is my mother."',
  'Chalked under it: "Patience costs us nothing. The tenor costs us sleep. Flat 9."',
  'Under it, in three hands: "The treble was early again." / "We could tell." / "So could the treble."',
  'Chalked under it: "The half-muffle is lovely. The other half less so. Fourth terrace."',
  'Under it: "The baby sleeps through the tenor and wakes for the treble. Explain that. Flat 12."',
  'Chalked under it: "Nine o\'clock would be patient too." And under that, in another hand: "Ten o\'clock stands. A cup is coming."',
];

// The peal boards. M(changes) gives minutes at this deck. given/family for names.
export function boardLines(o) {
  const { nb, M, who, g, kind } = o;
  const q = nb === 8 ? 1280 : 1260, method = nb === 8 ? 'plain bob major' : 'plain bob minor';
  const hm = (m) => Math.floor(m / 60) + ' hours ' + (m % 60) + ' minutes';
  const all = [
    'Quarter peal, ' + q.toLocaleString('en-GB') + ' changes, ' + M(q) + ' minutes. Rung for the naming of ' + who[0] + '.',
    'Quarter peal of ' + method + ', ' + q.toLocaleString('en-GB') + ' changes, ' + M(q) + ' minutes. Rung half-muffled for ' + who[1] + ', who rang here for sixty years.',
    'The first quarter peal by a band of learners, all under fifteen. ' + q.toLocaleString('en-GB') + ' changes, ' + M(q) + ' minutes, and one of them was late on every backstroke.',
    'A peal, 5,040 changes, ' + hm(M(5040)) + '. Rung in the week of Selkie\'s Passing, and answered.',
    'Quarter peal, ' + q.toLocaleString('en-GB') + ' changes, ' + M(q) + ' minutes. Rung for the naming of ' + who[2] + ', with the dead\'s family on the benches.',
    'Quarter peal, ' + q.toLocaleString('en-GB') + ' changes, ' + M(q) + ' minutes. Rung for the Thursday the block court voted Ten o\'clock, and every neighbour sent a cup.',
  ];
  const lead = all[kind % 2 === 0 ? 0 : 4];
  const rest = all.filter((l) => l !== lead);
  const slow = 'Every minute on these boards is longer than it would be in old air: at ' + g.toFixed(2) + ' of a g a bell swings 1 ÷ √' + g.toFixed(2) + ' = ' + (1 / Math.sqrt(g)).toFixed(2) + ' times as slowly, because a bell is a pendulum. The same ' + q.toLocaleString('en-GB') + ' changes at a full g would take ' + M(q, 1) + ' minutes.';
  return [lead, rest[kind % rest.length], rest[(kind + 2) % rest.length], slow];
}

// The calls slate (carillon_peal.js).
export const CALLS_SLATE = ['Rounds', '2 to 3', '4 to 5', '3 to 2', '5 to 4', 'Stand'];

// The dumb bell: the teacher's opening, the three pulls, what follows each, and the line the design gives.
export const DUMB_OPEN = [
  'The dumb bell. Same wheel, same rope, the clapper tied, so nobody upstairs has to hear you learn. Three pulls.',
  'This one is tied. You can get it wrong as often as you like and the decks above will never know. Three pulls, then we talk.',
  'Everyone starts here, even the ones who ring the tenor now. Hands on the sally. Three pulls.',
  'Gloves on: felt palms, so the rope does not burn. The clapper is tied. Three pulls.',
];
export const PULLS = [
  { prompt: 'Handstroke: the sally comes down to you', opts: ['Pull as it reaches your chest', 'Wait for it to stop, then pull'] },
  { prompt: 'Backstroke: the tail end drops into your hands', opts: ['Pull at once', 'Let it rise a moment, then pull'] },
  { prompt: 'Handstroke again: the sally rises and falls', opts: ['Catch it and pull', 'Wait until it stops, then pull'] },
];
export const PULL_EARLY = [
  'You pull. For a long moment nothing answers, then the wheel goes over and the sally leaps out of your hands.',
  'You pull as you would in old air, and the bell is still on its way. The rope goes slack, then snatches.',
  'You take it and pull, and the bell has not got there yet. It arrives, heavily, a moment after you.',
  'The rope is in your hands before the bell is ready for it. You both arrive, eventually.',
];
export const PULL_WAIT = [
  'You wait, and pull, and the bell answers you almost at once. The teacher\'s eyebrows go up.',
  'You let it come, then pull. The wheel goes over cleanly and the sally rises straight.',
  'You wait a breath longer than feels right, and pull, and it is right.',
  'You hold off, then pull. The bell swings up to the balance and sits there as if it meant to.',
];
// the line itself, then the deck's numbers in the teacher's voice, by band
export const LATE = 'Late. Everyone is late at first. The bell is slower here than you think.';
export function lateMore(band, g, pct, deck) {
  const G = g.toFixed(2), P = Math.round(pct);
  if (band === 'low') return [
    'At ' + G + ' of a g it is only ' + P + '% slower than in old air. Down here you are nearly right, which is the hardest kind of wrong.',
    'Deck ' + deck + ', ' + G + ' of a g: every swing ' + P + '% longer. Ringers from the High decks come down here and ring like rushing children.',
    P + '% slower, at ' + G + ' g. Not much. Enough to hear.',
    'Here it is ' + P + '% slower than the old world. Up the drum it is worse. Be glad you started low.',
  ];
  if (band === 'high') return [
    'Up here, at ' + G + ' of a g, every swing takes ' + P + '% longer. Ringers who move up from the Low decks ring like learners for a month.',
    G + ' g. A bell is a pendulum, so it swings 1 ÷ √' + G + ' slower: ' + P + '% longer every stroke. You have to wait for it. Wait more.',
    'Deck ' + deck + '. ' + P + '% slower than in old air. You will learn to breathe between strokes. Everyone up here does.',
    'At ' + G + ' of a g the bell takes its time, ' + P + '% more of it than the books say. The books were written at the rim of a planet.',
  ];
  return [
    'At ' + G + ' of a g a bell swings ' + P + '% slower than in old air, because a bell is a pendulum. Your hands learnt somewhere else.',
    'Deck ' + deck + ', ' + G + ' g: each swing ' + P + '% longer. Count one more than you want to, then pull.',
    P + '% slower, at this deck. You heard it go over and you still pulled. Everyone does.',
    'A swing here is 1 ÷ √' + G + ' of the old one: ' + P + '% longer. Give it the time.',
  ];
}
export const NOT_LATE = [
  'Not late. Nobody is not late. Again, so I know it was not luck.',
  'On time. I will tell nobody, or they will want you on Thursday.',
  'Right, all three. Where did you learn to wait like that?',
  'Not late at all. Either you have rung before or you are very patient. Both are useful here.',
];

// The keeper by day, the captain on practice night, the teacher in class hours, the room at night.
export const KEEPER = [
  'The bells are up, set at handstroke, and they stay up. Feel free to look. Do not pull anything with a stripe on it.',
  'I sweep, I splice, I let the learners in. On Thursday I sit on the bench like everybody else and pretend not to count.',
  'We are a practice tower: six bells, half-muffled, so the decks above hear a soft ring and not a peal. The Belfry is for showing off.',
  'Thursday, seven till ten. Come back then. Bring a cup; the benches are free.',
];
export const KEEPER8 = 'Eight bells here, two more than most. The block voted for the extra two, then complained about them for a century.';
export const CAPTAIN = [
  'Look to. Treble\'s going. She\'s gone.',
  'Look to. Treble\'s going. Gone.',
  'Hands on. Look to. Treble\'s going, she\'s gone.',
  'Catch hold. Look to. Treble\'s going. She\'s gone.',
];
export const STAND_CALL = ['That\'s all. Stand.', 'Stand next.', 'Rounds, and stand.', 'Stand. Treble first. Listen to it go quiet.'];
export const PRACTICE_SAY = [
  'Practice night. Sit on the bench, hold your cup, and do not stand behind a ringer. That is all the rules.',
  'Half-muffled tonight, as always. Upstairs they hear the handstroke and only a thump of the backstroke. They thank us for it.',
  'Plain bob next, if the second can stay awake. Then rounds and call changes for the learners.',
  'We stop at five to ten. The court says ten, and we would rather be thanked than counted.',
];
export const CLASS_SAY = [
  'Learners\' hour. The dumb bell is free if you want a go. Gloves are on the hook.',
  'They start at ten years old, on a box at the treble. By fourteen they ring the tenor and pretend they always could.',
  'Handstroke, backstroke, again. That is the whole lesson. It takes a year.',
  'Mind the ropes. A sally going up does not stop for a guest.',
];
export const NIGHT_SAY = [
  'The bells are down for the night, mouths hanging, ropes tied up. The decks above voted for the quiet, and they have it.',
  'Lamps low. The bells hang mouth down and still. On a hook by the door, the keeper\'s gloves, drying.',
  'Nobody rings after ten. The court said so, by twenty-four votes, and the ringers say so too, more quietly.',
  'Dark and still. In the frame overhead the bells hang mouth down, and you can hear the drum turning round them.',
];
export const NO_RING_NIGHT = [
  'Not at this hour. The decks above are asleep, and they voted for it.',
  'After ten? The ringers would sooner ring for the court. Come back on Thursday at seven.',
  'The bells are down for the night. Raising them would wake four decks.',
  'Nobody rings now. That is the arrangement, and it is a good one.',
];

// The rope room: sallies hung in a row. cor: the sideways push on a rope rising at 4 m/s, as % of its weight here.
export function ropeLines(cor, sally) {
  return [
    'Spare ropes hang in a row on pegs, each with its sally: ' + sally + ', woven from vat fibre. A tag on one: "Respliced at the tail. Third time. Still good."',
    'A rope rising at 4 m/s is pushed spinward by 2 × 0.0572 × 4 = 0.46 m/s², which at this deck is ' + cor.toFixed(1) + '% of its weight. So a long rope sways a little sideways, and a ringer learns to allow for it.',
    'On the splicing bench, a rope opened into its three strands, a fid, a tin of wax, and a card: "Tenor. Back by Thursday or there is no Thursday."',
    'Sallies wear out from the hands, not the bells. These are rewoven every few years at the rope shop on the avenue, which mostly sells washing line.',
    'A rope too short to ring with, coiled and tagged: "For the toy library. Skipping." Nothing is thrown away here.',
  ];
}
// The benches, by what the room is doing.
export const BENCH = {
  practice: [
    'You sit with the neighbours. The bells go over, one after another, and the ropes rise and fall through the ring like breathing. Somebody passes you a cup with a lid on.',
    'From the bench you can see every rope at once and none of the bells. Then you look up, and all six are turning over against the lamps.',
    'An old man beside you counts the changes under his breath and is wrong, happily, every time.',
    'A child on the bench in front is conducting with a spoon. The treble is ignoring her.',
  ],
  class: [
    'The learners take turns at the dumb bell. Each pulls three times and looks round to see if anybody saw.',
    'A girl on a box at the treble, a ringer behind her with his hands an inch from hers. "Handstroke. Backstroke. Good."',
    'Parents on the bench, pretending not to watch. Every one of them is watching.',
    'The teacher says "Late" eleven times in twenty minutes. Nobody minds. Late is allowed here.',
  ],
  quiet: [
    'You sit. Overhead the bells are set mouth up, each resting on its stay, waiting for Thursday.',
    'The room is quiet and smells of rope and felt. Up in the well, the six wheels stand still in a row, all facing the same way.',
    'Nobody here but the keeper, sweeping round the ropes. Even the broom is quiet.',
    'You sit a while. A rope moves a few centimetres as the drum turns, and settles again.',
  ],
};
// The broth on the watchers' table.
export const TEA = [
  'Pepper broth in lidded cups on the watchers\' table, held hot on the loop. A card: "Watchers free. Ringers after."',
  'A pot of pepper broth on the loop, cups with lids. "Lid on. In this air an open cup goes cold before the second touch."',
  'Cups on a tray, each lid numbered. "Cups home after practice. We count them, like the halls."',
  'Pepper broth, free to whoever sits on the benches. Singers say it opens the throat. Ringers say it opens the arms.',
];
// The tenor's sally: the weight in your hands. kg: the bell, here: what it weighs at this deck.
export function tenorLines(kg, here, who, yrs, splice) {
  return [
    'The tenor\'s card, tied to its rope: "Tenor · 0.8 m across the mouth · ' + kg + ' kg · rung by ' + who + ' for ' + yrs + ' years · rope respliced ' + splice + ' times."',
    [
      'You put your hands on the sally. Somewhere overhead ' + kg + ' kg of bronze, ' + here + ' kg of weight at this deck, wants very much to be still.',
      'The rope is warm from somebody\'s hands. When you lean on it, the bell up on its stay leans back. It is not going anywhere without a ringer.',
      'You hold the sally. The rope gives a little and comes back: the bell resting on its stay, ' + here + ' kg here, patient.',
      'Hands on the tenor. It feels like holding a door that a crowd is leaning on from the other side.',
    ],
  ];
}
// Asking for a touch (game.audio.peal), and what is rung.
export const TOUCH_ASK = [
  'The keeper looks along the benches, and five people get up without being asked.',
  'The keeper whistles. Two ringers off the bench, three from the rope room, one still holding a cup.',
  '"A touch? For a guest? Go on, then." People appear at the ropes as if they had been waiting.',
  'A nod from the keeper, and the band is there: a cook, two students, a man in a laundry apron, and the keeper\'s aunt.',
];
export const TOUCHES = [
  { id: 'rounds', label: 'Rounds', sub: 'every bell in order, treble to tenor' },
  { id: 'plain-hunt', label: 'Plain hunt', sub: 'every bell works out to the back and down again' },
  { id: 'plain-bob', label: 'Plain bob', sub: 'a plain course: the long one' },
];
export const TOUCH_DONE = [
  'The bells come round into rounds and stand, one after another, and the well goes quiet from the top down.',
  'They stand the bells, treble first. The ropes swing a little and hang still.',
  'Rounds, then "Stand." The last bell settles on its stay and the room breathes out.',
  'The bells come back into rounds as if they had never left them, and stand.',
];
// Taking the treble with the band: the call changes, called by the captain.
export const TREBLE_IN = [
  'The captain hands you the treble\'s sally and stands behind you, close. "Pull when I say. Let it go when it goes."',
  'A ringer steps off the treble and gives you the rope. "Gloves. Feet apart. Look at the rope, not the bell."',
  '"Guest on the treble," the captain says, and the band smiles in the way a band smiles at a guest on the treble.',
  'The child on the treble\'s box climbs down and holds the rope out to you, very seriously.',
];
export const TREBLE_OUT = [
  'You let the sally go, and your arms tell you about it. The captain: "You were late. Everyone is late. You were late in time."',
  'The bells stand. Your hands are warm through the felt. Someone on the bench claps, then stops, embarrassed.',
  'Stood. The captain chalks a small mark on the calls slate beside "Rounds". "That one is yours."',
  'The treble settles on its stay. "Come on Thursday," says the captain, "and bring your arms."',
];
export const CHANGE_SAID = {
  '2 to 3': ['Two to three.', 'Two to three, now.'], '4 to 5': ['Four to five.', 'Four to five, now.'], '3 to 2': ['Three to two.', 'Three to two, now.'],
  '5 to 4': ['Five to four.', 'Five to four, now.'], 'Rounds': ['Rounds next.', 'Rounds.'], 'Stand': ['Stand next.', 'Stand.'],
};
export const CALL_OPEN = [
  'The captain hands you the chalk. "You call. Read it off the slate, or make your own. A call is a bell following another."',
  '"Call the changes, then. Say it loud: the bells are louder." The band looks at you, waiting.',
  '"Rounds first. When you call, the bell you name follows the other one at the next handstroke."',
  'The keeper gives you the slate. "Two to three means the second follows the third. Listen for the order changing."',
];
export function callDone(n, row) {
  return [
    'You called ' + n + (n === 1 ? ' change' : ' changes') + ', and the band stood the bells. The captain rubs your calls off the slate, slowly, so you can see them go.',
    n + (n === 1 ? ' change' : ' changes') + ' called. "Not bad. You called them on the handstroke, which is when they can hear you."',
    'Stood, after ' + n + (n === 1 ? ' change' : ' changes') + '. A watcher on the bench says the last row, ' + row + ', was the best thing she has heard all week, and she lives under the tenor.',
    'The bells stand after ' + n + (n === 1 ? ' call' : ' calls') + '. "Come back on Thursday," says somebody, "and call them at nine minutes to ten, so the court can hear."',
  ];
}
export const GO_CALL = { 'plain-hunt': ['Go plain hunt.', 'Go, plain hunt.'], 'plain-bob': ['Go plain bob.', 'Go, plain bob.'], rounds: ['Rounds. Keep it steady.', 'Rounds. Stay in your places.'] };
export const DUMB_NIGHT = [
  'The dumb bell is tied for the night, and so is the keeper.',
  'A card on the dumb bell\'s rope: "Learners, Wednesdays and Fridays from four. Not at midnight."',
  'Its sally is looped up out of reach for the night. Even a tied bell keeps the hours.',
  'Nobody to teach you at this hour. The rope is hooked up on the frame, out of reach.',
];
export const LOOKUP = [
  'You look straight up: the ropes rising through the guide ring, and over them the frame and the wheels, all turned the same way, fore and aft.',
  'From the middle of the floor every rope leads up to its wheel, and every wheel stands in the same plane, along the axis, like pages of one book.',
  'Up in the well the bells sit mouth up on their stays, waiting, the felt on their clappers pale in the lamplight.',
  'Overhead, peal boards in gilt round the well, and above them the frame, and above that only felt and the decks where people are trying to sleep.',
];
// The old treble on its cradle in the front hall (cracked, retired). who: a name; yr: years she rang.
export function oldBell(who, yr) {
  return [
    'The old treble. She rang for ' + yr + ' years and cracked one winter when ' + who + ' rang her up too fast. A crack through the waist sounds like a cough. Touch her if you like; everyone does.',
    'Retired after ' + yr + ' years. The crack runs from the lip nearly to the shoulder. The tower kept her because the new treble was cast from the same pattern, and a bell likes to see its mother.',
    'She came out of the frame in pieces of rope and argument and has stood here ever since. ' + yr + ' years of Sundays. The children tap her with a knuckle to hear the cough.',
    'The first bell this tower ever hung. ' + yr + ' years, then a crack. ' + who + ' wrote her a farewell in the tower book that is still read out at the dinner every spring.',
  ];
}
// The tower book on its lectern: who came, who rang, what was rung.
export const TOWER_BOOK = [
  'The tower book. Every practice has its line: who came, who rang what, and a column headed "Fell out of rounds" that most nights says "nobody, nearly".',
  'Visitors sign at the back. Ringers from other towers write their own tower and a word about the bells: "heavy", "kind", "the fourth wants oil", "the tenor is a saint".',
  'Page after page of Thursdays. Somebody has drawn a small bell beside every quarter peal, and a smaller one with a crack beside every quarter that came to grief.',
  'Learners write their first rounds in the margin, in large letters. One says only: "Did not let go of the sally. Very pleased."',
];
export const BOOK_SIGNED = [
  'You sign at the back, under a ringer from another tower who wrote "kind bells".',
  'You sign at the back. The keeper will read it out on Thursday; visitors are always read out.',
  'You sign. The ink is the tower\'s own, and smells faintly of the felt it is kept in.',
  'You add your name to the visitors. Someone has left a pressed felt flower between the pages.',
];
// The handbell table in the front hall: rung two to a ringer, on felt.
export const HANDBELL_SIGN = 'HANDBELLS · TWO EACH · PUT THEM DOWN MOUTH UP';
export const HANDBELLS = [
  'You pick up the treble pair and the keeper\'s regulars take the rest. Plain hunt on twelve hands, quick as wrists. Handbells go as fast as you can turn them; it is only the tower bells that wait for the deck.',
  'A course of plain hunt on the handbells, at the table, with the felt to put them down on. The learners practise here first: the order is the same as the tower, without the rope to argue with.',
  'Rounds, then plain hunt, then rounds. The handbells are quick and bright beside the tower bells. On a handbell the whole pendulum is your forearm, and that is short.',
  'You ring the treble pair. Somebody hums the tenor\'s part when its ringer is late. A handbell asks nothing of the deck; your arm is the only weight in it.',
];
export const HANDBELL_BUSY = [
  'Not over the tower bells. The table waits until the band stands.',
  'The keeper shakes her head and points up. One ring at a time in here.',
  'They will not hear a handbell over the tower. Wait for the stand.',
  'The handbells stay on their felt while the band is ringing.',
];
export const CALL_NONE = [
  'Nobody to ring them just now. Read the slate, or come back on Thursday at seven.',
  'The band is not here. The keeper says the slate will still be there on Thursday.',
];
