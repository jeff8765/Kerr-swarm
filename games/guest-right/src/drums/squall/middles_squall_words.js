// Squall's court middles: what is said and chalked at the ripple tank, the tally board and the cold plunge
// (content/drums/squall.md, section 5). {braces} are filled by the builder.

// ---- the ripple tank
export const RIPPLE_LOOK = [
  'A round tank six metres across, knee-high at the rim, with a paddle on a crank at one side and a chalk line across the floor.',
  'The ripple tank. Children crank the paddle and run the crests round the rim, and lose, and crank again.',
  'Water a hand deep in a round tank, a crank at one side, a sand ring round it for falling on.',
  'The tank, the crank, the chalk line, and a warden in a coral chair who has seen every race there is.',
];
export const RIPPLE_WARDEN = [
  'One crank at a time. The ripple goes the same speed whoever turns it.',
  'You will not beat it to the line. Nobody beats it. That is why they keep trying.',
  'On the lake a crest goes faster than you can run. In here it goes slower than you can walk. Same water.',
  'Mind the rim. The sand is for falling on, not for throwing.',
];
export const RIPPLE_RACE = [
  'You crank. Three crests leave the paddle in a row, half a metre apart, and spread across the tank at {v} metres a second.',
  'The paddle dips three times and the crests go out in rings. A child runs the rim beside them and beats them easily, and says so.',
  'Three ripples, the width of a hand apart. You could walk beside them. On the lake the same water would leave you standing.',
  'The crests cross to the chalk line in about {t} seconds. A small boy times it on his fingers and gets it right.',
];
// the race slate: the block's own fastest and slowest, by seed
export const RACE_NAMES = ['Aino', 'Bram', 'Odile', 'Pell', 'Ysolde', 'Juno', 'Rasa', 'Teodor', 'Senna', 'Ines', 'Kofi', 'Tamsin', 'Lorcan', 'Mette'];
export const RACE_NOTES = ['fell in, counted anyway', 'ran backwards, still won', 'ran with a cup of broth, did not spill it', 'beat the ripple, then the warden', 'tied with her brother, disputed'];

// ---- the tally board
export const LEAGUE = [
  ['Long Walk Eleven', 'Hawser Lane', 'Cord Fairway', 'The Splices', 'Fetch Row', 'Gaff Twitten'],
  ['Laver Steps', 'Ballast Quay', 'The Capstans', 'Hitch Ope', 'Neap Lane', 'Slack Water'],
  ['The Rope Third', 'Groyne Close', 'Marram Steps', 'Jetty Lane', 'The Fids', 'Wet Hands'],
];
export const BOARD_LOOK = [
  'The tally board, four metres of lit figures on a plinth of slates. It has shown a figure every day for 401 years.',
  'A lit board on stacked slates, the figures in white on deep water. People stand under it with cups and argue about what it means.',
  'The tally board. One figure changes while you watch, with a clunk, and somebody under it claps.',
  'Figures, lit from inside, over a plinth of slates. A ladder hooks on the back for the chalk ones.',
];
export const CUPS_LINES = ['LETTUCE CUT 5.6 T · CUPS POURED SO FAR 2,214,000, rising while you watch.', 'The night crews read it on the way to the Mill. Somebody says: that is a lot of cups. Somebody else says: it always is.'];
// the vote, last year, by region: [keep, flat]
export const VOTE = { shore: [88, 12], calms: [39, 61], walks: [70, 30], rows: [72, 28], quays: [69, 31], plots: [48, 52] };
export const VOTE_NOTE = {
  shore: 'Keep, of course. The twelve are mostly on the top terraces.',
  calms: 'Flat. They swim more than anybody; they would like one calm hour.',
  walks: 'Keep, out of habit. No swell talk before the gong.',
  rows: 'Keep, mildly. Turnout 97. Number 14 forgot.',
  quays: 'Keep. Turnout 91, the lowest in the drum, again. Polls open at eight, on the way home.',
  plots: 'Flat, just. Not against the water: against the hour.',
};

// ---- the cold plunge
export const PLUNGE_LOOK = [
  'A pool four metres by eight and a little over a metre deep, kept cold from the moat supply. Steps, a rail, a bench of robes.',
  'The cold plunge. The water is so clear it looks shallower than it is, and colder than that.',
  'A cold pool with a rail down the steps and a thermometer on a tall lamp. The bench beside it is all robes.',
  'The plunge: eight metres of cold water, and elders going in and out of it as if it were nothing.',
];
export const PLUNGE_ELDER = [
  "The plunge is cold. It's meant to be. That's the whole selling point.",
  'Thirty seconds is plenty. I do ninety. I am showing off, and I am eighty-one.',
  'In, count, out, robe. Then broth. In that order, or you will be sorry.',
  'Breathe out going in. Everybody breathes in. Everybody learns.',
];
export const PLUNGE_COUNT = { 10: 'Ten seconds. Your breath has come back.', 20: 'Twenty. Your hands have gone somewhere else.', 30: 'Thirty seconds. That is plenty.', 60: 'A minute. Somebody on the bench claps, slowly.', 90: 'Ninety seconds. You are showing off.' };
export const PLUNGE_OUT = [
  'Out at the steps, and the air feels warm for the first time today.',
  'You climb out. An elder hands you a robe without a word.',
  'Out. Your skin is singing. Somebody laughs, kindly.',
  'Up the steps, holding the rail. Stand up slowly; the cold makes you forget.',
];
