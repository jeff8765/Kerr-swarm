// special.spinball: what is read and said at the spinball court (content/drums/carillon.md, sections 3, 5, 9, 10).
// Lending (school teams, the league table of ring four), ringside (shift teams, a night league), hands (games in signs,
// a lamp for a score). Four or more of everything a player reads in every block.

export const NAMES = ['Spinball', 'The Court', 'Spinball Court', 'The Long Court', 'Court Pitch', 'The Spinball'];
export const TEAMS = ['Second Verse', 'Handstroke', 'Wash Night', 'Pram Hill', 'Schoolside', 'Washday', 'Up and Down', 'Tail End', 'Pepperpot', 'the Landing', 'Ninety Doors', 'Whole Pull', 'Plain Hunt', 'Tuesday Steps', 'Call Change'];
export const NIGHT_TEAMS = ['Freight Hall', 'Carding Floor', 'the Gate', 'Platform Six', 'Night Stew', 'Berth Four', 'Last Train', 'the Canteen'];

// the league table on the wall, by region (a chalk board: a title and four lines)
export function leagueBoard(region, block, k, r) {
  const T = TEAMS.filter((t) => t !== block), a = r.shuffle(T.slice());
  if (region === 'ringside') {
    const N = r.shuffle(NIGHT_TEAMS.slice());
    return [['NIGHT LEAGUE', N[0] + ' 12 · ' + N[1] + ' 11', N[2] + ' 9 · us 4', 'Court lit at 02:00.'],
      ['AFTER THE SHIFT', N[0] + ' 14 · ' + N[1] + ' 10', 'us 6 · ' + N[2] + ' 5', 'First throw 02:00.'],
      ['NIGHT LEAGUE', N[1] + ' 9 · us 8', N[2] + ' 8 · ' + N[3] + ' 3', 'Plugs on. It echoes.'],
      ['LAMP-NIGHT LEAGUE', N[0] + ' 15 · us 13', N[3] + ' 7', 'Thursday as well, 19:00.']][k];
  }
  if (region === 'hands') {
    return [['HAND LEAGUE', a[0] + ' 20 · ' + a[1] + ' 17', 'us 9 · ' + a[2] + ' 6', 'No whistle. Watch the lamp.'],
      ['LEAGUE', a[0] + ' 15 · us 12', a[1] + ' 11 · ' + a[2] + ' 4', 'A score is a lamp.'],
      ['HAND LEAGUE', a[1] + ' 18 · ' + a[0] + ' 16', 'us 14', 'Thursday 19:00. Eyes up.'],
      ['LEAGUE', 'us 19 · ' + a[0] + ' 18', a[1] + ' 9', 'S P I N B A L L. Spelled.']][k];
  }
  return [['SCHOOL LEAGUE, RING FOUR', 'Schoolside 7 · Pram Hill 6', 'Washday 6 · Us 2', 'We are building.'],
    ['SPINBALL LEAGUE', '1 ' + a[0] + ' 31 · 2 ' + a[1] + ' 29', '9 ' + block + ' 18', 'Ninth is a place.'],
    ['SCHOOL LEAGUE', a[0] + ' 8 · ' + a[1] + ' 7', 'Us 3', 'Half past three. Anti throwers wanted.'],
    ['DECK LEAGUE', '1 ' + a[0] + ' 27 · 2 ' + a[2] + ' 25', '9 ' + block + ' 14', 'Thursday: ' + block + ' v ' + a[3] + ', 19:00.']][k];
}
// what the board says when read out (longer)
export function leagueRead(region, block, board) {
  const tail = region === 'lending' ? ['"Ninth is a place." Somebody has underlined it twice.', 'Chalked under it: "Anti throwers wanted, which is everyone under ten."', 'Chalked under it: "We were ninth when I was your age."', 'Chalked under it, in a child’s hand: "We are building. Slowly."']
    : region === 'ringside' ? ['Chalked under it: "Morning." And under that: "It is half past two." "It is my morning."', 'Chalked under it: "Plugs in. The court rings like a pot."', 'Chalked under it: "Freight Hall again. Freight Hall are very good."', 'Chalked under it: "Come off the shift, eat, throw, sleep. In that order."']
    : ['Chalked under it: a drawn hand, flat, flashing. The lamp.', 'Chalked under it: "There isn’t a sign for it. We spell it. That’s why it takes ages."', 'Chalked under it: "No whistle. Nobody hears a whistle and everybody sees a lamp."', 'Chalked under it: "Hearing guests: watch the lamp, not the ball."'];
  return [board.slice(1).join(' · '), tail];
}

// the rule by the court, and the sum
export const RULE = 'Along the axis to score.';
export function passSum(v, dy, T, kind) {
  const a = (2 * 0.0572 * v).toFixed(1);
  if (kind === 'q') return 'Thrown along the axis, at ' + v + ' m/s. Nothing pushes a ball that flies along the axis: it goes where you threw it.';
  const dir = kind === 'spin' ? 'down toward the floor' : 'up, away from the floor';
  return 'Thrown round the drum at ' + v + ' m/s, it is pushed 2 × 0.0572 × ' + v + ' = ' + a + ' m/s² ' + dir + '. Over ' + T.toFixed(1) + ' s that is ' + Math.abs(dy).toFixed(1) + ' m off the line you meant.';
}
export const THROW_ASK = 'Which pass';
export const THROWS = [
  { id: 'q', label: 'Along the axis, at the hoop', sub: 'the way the court runs' },
  { id: 'spin', label: 'Spinward, across to the catcher', sub: 'round the drum, with the floor' },
  { id: 'anti', label: 'Anti, across to the catcher', sub: 'round the drum, against the floor' },
  { id: 'spinHigh', label: 'Spinward, aimed high, the way they do here', sub: 'allowing for the push' },
];
export const SCORED = [
  'Through the hoop. It went exactly where you threw it, which on this court is a sort of miracle that happens every time.',
  'In. Along the axis the drum leaves a ball alone.',
  'Through. Somebody on the terrace claps twice, slowly.',
  'Score. The catcher nods: of course it went in, you threw it along the court.',
];
export const MISSED_Q = [
  'Off the rim. That was your arm, not the drum.',
  'Short. The axis did nothing to it. You did.',
  'Wide of the hoop, and the drum is not to blame.',
  'It hits the backboard and drops out. Along the axis, nobody can say it was the spin.',
];
export const DIPPED = [
  'It dives at her knees and bounces off the boards. Spinward, the floor pulls it down.',
  'Low. It skids under the catcher’s hands. "Throw it spinward and hope," she says.',
  'It drops like it was heavier, because it was. She scoops it off the floor.',
  'Into the boards a metre short. A child on the terrace says, kindly, "Everyone does that."',
];
export const FLOATED = [
  'It sails over his head. Anti, the ball gets lighter and floats.',
  'Too high. It goes over the catcher and on into the far terrace, where somebody catches it with their broth.',
  'It rises as it goes, over the hands, over the head. "Anti thrower," says the catcher. "We need those."',
  'Over. It floats as if it had changed its mind. The children cheer, because anti throwers are wanted.',
];
export const CAUGHT = [
  'Caught. You aimed above her head and the floor brought it down into her hands. That is how they play here.',
  'Clean into the hands. You threw it high and spinward and the drum did the rest.',
  'Caught, chest high. "You allowed for it," she says, surprised. "Most guests take a week."',
  'Into the hands. The best players throw round the drum on purpose, and now so have you.',
];

// the people
export const KEEPER = {
  lending: [
    'Spinball at half past three. Anti throwers wanted, which is everyone under ten.',
    'Our team came ninth of nine on the deck. The cook says it was a strong year for the deck.',
    'Thursday is spinball. We are ninth. Ninth is a place.',
    'Throw along the court to score. Throw across it to learn something about the drum.',
  ],
  ringside: [
    'The night league plays after the lamp-night shift comes off. The court is lit at two.',
    'Freight Hall are top. They throw spinward all night and never miss. They work in a spinning drum, they say. So do we all.',
    'Day sleepers above. We play with the felt down and the cheering kept short.',
    'Come at two in the morning and you will see the best spinball on the ring, played by people who should be asleep.',
  ],
  hands: [
    'No whistle here. Nobody hears a whistle and everybody sees a lamp. A score, the lamp flashes.',
    'There is no sign for spinball. We spell it. It takes ages. That is why nobody plays, they say, and then they all play.',
    'Watch the lamp, not the ball. The terrace stamps. You feel the stamping in your feet.',
    'We talk across the court the whole game. Hands carry farther than a shout in here.',
  ],
};
export const SHUT = [
  'The court is dark. The balls are in their net bags on the hooks, counted.',
  'Shut. The lines are chalked fresh for tomorrow and nobody is on them.',
  'Nobody in. A single lamp over the hatch, and the league table in the half dark.',
  'Shut. The floor has been swept and it smells of chalk.',
];
export const GAME_ON = {
  lending: ['A school game: two teams of seven, primrose and slate, and a great deal of shouting.', 'Thursday fixture. The terrace is full of parents pretending not to mind.', 'After school. Seven a side, and four more who are not on either side but are playing anyway.', 'A league game. The scorer turns the dials by hand and argues with nobody.'],
  ringside: ['The night league: shift teams in indigo and slate, playing hard and quietly.', 'Freight Hall against the Carding Floor. Plugs in on the terrace.', 'A game after the shift. Nobody cheers loudly; the flats above are asleep.', 'A night game. The ball rings on the boards like a struck pot.'],
  hands: ['A game in signs. No whistle, no calls; the players talk across the court with their hands.', 'Thursday fixture. When a hoop goes in, the lamp flashes and the terrace stamps.', 'A game played in silence and argued about in signs, which is louder.', 'After school. The children sign the score to each other faster than the dials can turn.'],
};
export const WATCH = [
  'You watch a pass go along the court, dead straight, and one go across it, curving into the boards.',
  'The best of them throws spinward and high, and the ball comes down into a pair of hands across the court.',
  'Anti passes float. The smallest players throw them, and the tallest catch them.',
  'A long pass down the axis, a catch, a throw at the hoop. The dial turns.',
];
export const BROTH = {
  bought: ['Pepper broth, lidded. Lid on: in this air an open cup goes cold several times faster than you think.', 'A cup of pepper broth with a lid, warm through the bronze. The hatch keeps the pot on the loop.', 'Pepper broth. Before a game, a cup. After a game, two.', 'Lidded, hot, very peppery. The terrace drinks it between halves.'],
  short: ['You are short of the quarter kay for a cup.', 'Not enough in your wallet for a cup, even a quarter.'],
  shut: ['The hatch is shut. The pot is on the loop for the morning.', 'Hatch shut. A card: "Back at three, for the school."'],
};
export const SPELL = [
  '"Teach me the one for SPINBALL." "There isn’t one. We spell it. It takes ages. That’s why nobody plays."',
  'A child spells it for you slowly: S, P, I, N, B, A, L, L. By the second L the game has scored twice.',
  'There is no sign. You spell it. The terrace watches you spell it and claps, silently, when you get to the end.',
  'S P I N B A L L, on the fingers. "Or point at the court," says somebody. "Everyone does."',
];
export const BENCH = [
  'You stand on the terrace with your elbows on the rail. The ball goes along the court like a thrown line.',
  'From the terrace the curve of a cross-court pass is easy to see: it bends as if the air were sloping.',
  'You stand a while. The court smells of chalk and pepper broth.',
  'A child next to you explains the rules, then explains them again, differently.',
];
export const STORE = [
  'Net bags of spinballs on hooks, counted: twenty-four out of twenty-four. Felt pads for the end walls. Chalk.',
  'The store: balls, bags, a box of primrose and slate sashes, a mended net. Everything labelled, most of it lent.',
  'Spare balls in a crate marked "Lent. Back by Sunday." One has a name on it in pen, and a smile.',
  'A rack of sashes, two colours to a team, and a box of plugs for the night league.',
];
export const SCORES_SAY = (a, b, na, nb) => 'The dials: ' + na + ' ' + a + ', ' + nb + ' ' + b + '. The scorer turns them by hand.';
