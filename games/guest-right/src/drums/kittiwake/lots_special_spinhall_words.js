// The spinball hall's words (content/drums/kittiwake.md, section 5, `spinhall`; League quarters in section 3).

export const SPIN_NAMES = {
  league: [['SPINBALL', 'the heavy stand · home side spinward'], ['THE HALL', 'axis flies true · spin sinks'], ['SPINBALL HALL', 'training Tuesday and Thursday'], ['THE PITCH', 'bring a scarf']],
  common: [['SPINBALL', 'schools by day · clubs after six'], ['THE HALL', 'break-time games · balls lent'], ['SPINBALL HALL', 'parents on the heavy side'], ['THE PITCH', 'under-twelves first']],
  shed: [['SPINBALL', 'the Long Shed Eleven trains here'], ['THE HALL', 'at the changes · scarves on'], ['SPINBALL HALL', 'we make it, they fly it, we play'], ['THE PITCH', 'boots only · no sleeves']],
};

// the block's eleven: a name and two colours
export const ELEVENS = {
  league: ['Heavyside', 'Breakside', 'Dive Row', 'Throwline', 'Anti End', 'Truefield', 'Pitchside', 'Captain\'s Row', 'Whistle Row', 'Sinkside', 'Floatside'],
  common: ['Middlefield', 'School End', 'Laundry Row', 'Odd Numbers', 'Even Numbers', 'Coatpeg', 'Halfdeck', 'Peg Row'],
  shed: ['Long Shed Eleven', 'Spool Row', 'Pirnfield', 'Warp End', 'Tackle Row', 'Clatter'],
};
export const RIVALS = ['Heavyside', 'Long Shed Eleven', 'Breakside', 'Spool Row', 'Dive Row', 'the Day Shift'];

export const RULE = ['AXIS FLIES TRUE · SPIN SINKS · ANTI FLOATS', 'That is the whole rule.', 'The rest is practice.'];
export const STANDS = ['HOME: HEAVY SIDE', 'AWAY: ANTI', 'NEUTRALS: STAND AT THE END', 'AND SAY NOTHING'];

// the Low Decks League after round 22, with the block's own eleven put in where it belongs
export function tableLines(home, seed) {
  const base = [['Heavyside', 41], ['Long Shed Eleven', 38], ['Breakside', 36], ['Spool Row', 33], ['Dive Row', 30], ['the Day Shift', 12]];
  if (!base.find((e) => e[0] === home)) { base.splice(2 + (seed % 3), 0, [home, 31 + (seed % 7)]); base.sort((a, b) => b[1] - a[1]); base.length = 6; if (!base.find((e) => e[0] === home)) base[5] = [home, 12 + (seed % 9)]; }
  return base.map((e) => e[0] + '|' + e[1]);
}

// the throw, worked out for this deck: V the floor's speed, u the throw, g
export function throwLines(V, u, g, d) {
  const hv = Math.pow(1 + u / V, 2), lt = Math.pow(1 - u / V, 2), t = d / u, dy = 0.5 * g * (hv - 1) * t * t;
  return [
    'Along the axis: in. Spinward: it dives under. Anti: it sails over. The coach writes something on her slate.',
    'Here the floor goes round at ' + Math.round(V) + ' m/s. Thrown spinward at ' + u + ' m/s the ball weighs ' + hv.toFixed(2) + ' of itself; thrown anti, ' + lt.toFixed(2) + '. Over ' + d + ' m that is ' + Math.round(dy * 100) + ' cm low, or high.',
  ];
}
export const COACH = {
  league: ['"Lob it anti. Anti. You\'re throwing like it\'s the axis."', '"Long throws down the pitch, short ones across. The across ones break, and you want them to."', '"In my day we threw along the axis and were grateful," says an old man on the bench, to nobody.', '"Heavy side, louder. You\'re home."'],
  common: ['"Break-time rules: everyone throws, nobody keeps score." Two children are keeping score.', '"Across the pitch it breaks. Down the pitch it doesn\'t. That\'s the lesson. Now go and get the ball."', '"Parents on the heavy side, please. Grandparents on the light side, for their knees."', '"Under-twelves, ten more minutes. Then the Middlefield mothers have the hall."'],
  shed: ['"Same as a shuttle," says the captain, who is a tackler. "Along the axis it goes where you send it."', '"Spinward and it drops two hands. Anti and it lifts two. You\'ve all watched a loom; act like it."', '"Change at four. Then the night shift has the hall, and they throw harder."', '"Long Shed Eleven, final Sunday. Practise the anti lob or don\'t come crying."'],
};
export const KIT = [
  'A card on the kit room door: "Balls stitched Tuesdays. Bring the ball, not the bits."',
  'Inside: balls in string nets on pegs, a stitching bench with a last shaped like a ball, and boots in pairs with tags tied on.',
  'A card on the shelf: "Lent: 31 balls. Back: 29. One is in the court netting. One is in somebody\'s cupboard and they know."',
  'The kit room smells of polish. A chalked list of who took which bib, crossed out when it comes back.',
];
export const OLD_MEN = [
  'Two old men at the end of the stand, keeping score of nothing. "Fourteen," says one. "Fifteen," says the other. Neither says of what.',
  'An old man at the end of the stand: "Neutrals stand at the end and say nothing." He has said this four times.',
  'Two old men on the end bench. "Heavyside by three, I\'d say." "You\'d say that at any score."',
  'At the end of the stand, an old woman with a slate: she has kept every score in this hall for forty years, she says, in a box under her bed.',
];
export const RALLY_END = [
  'Through the hoop. The heavy stand stands up and sits down again.',
  'Off the rim and out. The anti stand makes a noise like a kettle.',
  'In, from across the pitch, on the anti lob. The coach writes it down twice.',
  'Short and under, spinward, the way it always goes for this eleven.',
];
// the slate by the stands where the league table would be: the league in League and Shed quarters, the schools'
// fixtures in Common quarters (title, lines)
export function slateOf(reg, home, seed) {
  if (reg === 'common') {
    const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'], o = ELEVENS.common.filter((e) => e !== home);
    const a = o[seed % o.length], b = o[(seed + 3) % o.length];
    return ['SCHOOL SPINBALL', [home.toUpperCase() + ' v ' + a.toUpperCase() + ', ' + days[seed % 5], 'Under-twelves v ' + b + ', ' + days[(seed + 2) % 5], 'Parents on the heavy side, please.', 'Grandparents on the light side, for their knees.']];
  }
  const t = tableLines(home, seed).map((l) => { const x = l.split('|'); return x[0] + '  ' + x[1]; });
  return ['LOW DECKS LEAGUE · ROUND 22', reg === 'shed' ? t.slice(0, 5).concat(['Training at the changes, 04:00 and 22:00']) : t];
}

// what is said as each throw of a rally lands: kind 0 axis, 1 spinward, 2 anti; aimed: thrown with the deck allowed
// for; cm how far the ball misses (or, aimed, how far it was aimed off)
export function throwCall(kind, aimed, cm, seed) {
  if (kind === 0) return ['Along the axis. In.', 'Down the pitch, along the axis. Straight in.', 'Axis throw. In, clean.', 'Along the axis, and in, as it always is.'][seed % 4];
  if (aimed) return kind === 1 ? 'Spinward, aimed ' + cm + ' cm high. It sinks into the hoop.' : 'Anti, aimed ' + cm + ' cm low. It floats up into the hoop.';
  return kind === 1 ? 'Spinward. It dives under, ' + cm + ' cm low.' : 'Anti. It sails over, ' + cm + ' cm high.';
}
export const AIM_OFF = [
  '"Again," says the coach. "This time aim for the deck. High for spinward, low for anti."',
  '"Now the same three, aimed off," says the coach. "That is all the practice is."',
  '"Once more, and allow for it," says the captain. "You know which way it goes."',
  '"Again, aimed off. The heavy stand wants to see one in from across."',
];
export const NEUTRAL = [
  'You stand at the end of the pitch with the neutrals and say nothing. Somebody nods at you, approvingly.',
  'At the end, between the stands, a man in a grey coat with no scarf. He says nothing, and so do you. It is very companionable.',
  'Neutrals stand at the end and say nothing. A child beside you has been saying nothing very loudly for a minute.',
  'You stand at the end. The heavy stand looks at you to see whose side you are on. You say nothing, which is correct.',
];
export const BALLS_SHUT = [
  'The balls are in their nets and the nets are tied. Nobody throws at this hour.',
  'The hall is shut. One ball has been left in the corner under the anti stand, where somebody will find it in the morning.',
  'Nobody to throw with. The hoops are still.',
  'Shut till the lamps come up. The rack of balls is chained, which seems unfriendly, but there it is.',
];
export const TEA = [
  'Tea at the change, from the urn, into lidded bulbs. A card: "Bulbs back on the trolley. Lids on the bulbs. Players on the pitch."',
  'The trolley keeper pours you a bulb without asking. "Visitors free. Long Shed Eleven, one kay, and you know why."',
  'An urn, six bulbs with blue lids and a tin of biscuits with a note on it: "Counted."',
  'Tea for the night shift before they throw. "They throw harder with tea in them," says the keeper. "It is a known fact."',
];
export const CLOSED = [
  'The hall is dark but for the exit lamps. The balls are in their nets and the score from the last game is still chalked up.',
  'Shut. A sweeper\'s cart is parked in the middle of the pitch, square on the centre spot.',
  'Nobody here at this hour. The hoops are still; the stands smell of polish.',
  'Closed. A notice on the kit room: "Lamps up at half six. So are we."',
];
