// The Long Slate's words (content/drums/sloe.md, section 6, "The Long Slate"). Capitals are what is chalked or cast; the
// rest is what the player is told.

export const S_RULE = 'ONE LINE EACH. SIGN IT OR DO NOT. WASHED AT FIVE.';
export const S_COUNTS_THU = ['TALKING RIDE', 'FOR 8,402,118', 'AGAINST 8,377,640', 'NEEDED 8,500,000', 'CLOSES SATURDAY NOON'];
export const S_COUNTS_FRI = ['TALKING RIDE', 'FOR 8,497,305', 'AGAINST 8,488,912', 'NEEDED 8,500,000', 'CLOSES SATURDAY NOON'];
export const S_COUNTS_SAT = ['TALKING RIDE', 'FOR 8,611,240', 'AGAINST 8,603,977', 'NEEDED 8,500,000', 'IT GOES TO THE ASSEMBLY, WITH ITS ANSWER'];
export const S_ANSWERS = [
  'FOR, BECAUSE SHE IS FOUR', 'AGAINST, BECAUSE THE FAR BANK HEARS', 'FOR, BECAUSE I WAS FOUR ONCE', 'AGAINST, BECAUSE I AM NINETY AND HAVE EARNED IT',
  'FOR, ONE RIDE OF NINE', 'AGAINST, THE WOOD IS THE WOOD', 'FOR, SO MY SON CAN ASK WHY', 'AGAINST, BUT NICELY', 'FOR', 'AGAINST',
  'FOR, MY HANDS ARE TIRED', 'AGAINST, I CAME HERE TO HEAR NOTHING', 'FOR, LET THE BIRDS ARGUE BACK', 'AGAINST, THEY WILL SING ON IT',
  'FOR, TUESDAYS ONLY', 'AGAINST, EVEN TUESDAYS', 'FOR, FOR GRAN', 'AGAINST, FOR GRAN', 'FOR, I CANNOT SIGN FAST', 'AGAINST, ASK THE YEWS',
];
export const S_DILYS = 'IT WILL LOSE ON BOOKING DAY. THEN WE WILL KNOW BY HOW MUCH.';
export const S_YRSA = 'IF IT GOES TO BOOKING DAY I WILL VOTE AGAINST. I WILL BRING HIM A SLATE ANYWAY.';
export const S_LINES = [
  'MY GRANDMOTHER RAKED GRIT FOR SIXTY YEARS. SHE SAYS LET THEM TALK.', 'MINE SAYS NOT ON HER RIDE.',
  'HAPPY BIRTHDAY GORAN, 58, FROM THE PUMP HALL',
  'SLOES RIPE ON THE FRONT ROUND RIDE. PICKING WEEK FROM THE 14TH.',
  'WE MARRIED ON THE QUARTER. NOBODY HEARD US SAY YES. EVERYBODY SAW.',
  'WHOEVER LEFT A TROMBONE SLIDE IN CAB BERTH 3: IT IS AT THE DIN',
  'LINDEN LEES CHOIR: STILL ELEVEN. STILL TWO IN TUNE.',
  'MILL ELEVEN 3, CARDING ROOM 1. LUCK, APPARENTLY.',
  'THANK YOU TO THE STRANGER WHO CARRIED MY SHOPPING UP SIX DECKS. I COULD NOT SAY IT AT THE TIME.',
  'BRASSGATE TUBAS TOP OF THE TABLE. YOU KNOW WHO WROTE THIS.',
  'NINE DAYS SINCE ANYONE SPOKE IN HUSH. THEN I DID. SORRY.',
];
// the small hands that fill the rest of the face (not to be read one by one: there are 31,400 of them)
export const S_FILL = [
  'THANK YOU', 'BACK ON THURSDAY', 'LOST: ONE GREY MITTEN', 'FOUND: ONE GREY MITTEN', 'HAPPY BIRTHDAY', 'BANNS: TWO NAMES',
  'THE 22 CAB IS LATE AGAIN', 'SORRY ABOUT THE HEDGE', 'SOUP AT ROWANFALL', 'PICKING WEEK', 'WELL DONE BRASSGATE',
  'NOT ON THE RIDE', 'LET THEM TALK', 'I SAW YOU WAVE', 'TEA FOR SIX', 'FELT MILL 2 IS HIRING', 'WE MISS YOU', 'YES',
  'NO', 'BOTH', 'HELLO FROM DECK 40', 'SHE SAID YES', 'TEN YEARS TODAY', 'WHO TOOK THE LADDER', 'CHOIR: TUESDAYS',
  'NINE IN TUNE', 'MIND THE STEP', 'A KEPT LINE', 'GOODBYE, AND THANK YOU', 'THE WOOD WAS LOVELY',
];
export const S_TROUGH = 'CHALK DROPPED FROM THE 20 METRE LINE LANDS HERE, 5.3 METRES ANTI. DO NOT STAND UNDER YOUR OWN WRITING. STAND UNDER SOMEBODY ELSE\'S.';
export const S_LEARNERS = 'AT A TENTH OF A G A SOFT KICK TAKES YOU TWO METRES UP FOR FOUR SECONDS AND PUTS YOU DOWN TWO THIRDS OF A METRE SPINWARD. WRITE ANTI TO STAY WHERE YOU ARE.';
export const S_WASHERS = 'WASHED THIS MORNING: 31,400 LINES. KEPT: THE COUNTS, AND ONE LINE A CHILD WROTE ABOUT HER AUNT, BY VOTE OF THE WASHERS.';
export const S_KEPT = 'MY AUNT CAN WIGGLE HER EARS AND SHE IS THE BEST AT IT IN SLOE';
export const S_VIEW = 'THE HOLLOW FROM THE TENTH · THE LAKE 2.2 KM OFF · THE FAR WALL 3.75 KM · NOBODY WILL HEAR YOU POINT.';
export const S_VIEW_LOOK = [
  'Turn your back on the slate and there is the whole Hollow, from 1,200 metres up the end wall, looking along the axis.',
  'The dark wood rises on both sides into a tube and closes overhead. The pale rides run away from you as lines and rings, the lake lies round the middle ride as a long grey band, and 3.75 km off the far wall stands in its terraces.',
  'Behind you, 240 metres of handwriting, and not a word said.',
];
export const S_SILENT = [
  'Down the side of the Counts, in small figures, a standing panel the washers never touch:',
  'EAT BREAKFAST WITHOUT A WORD ON AN ORDINARY MORNING: ABOUT 44 MILLION · CARRY A SLATE: ABOUT 120 MILLION · MAKE THE FELT, THE SLATES AND THE CHALK, AND TALK ALL SHIFT: ABOUT 1.9 MILLION.',
];
export const S_LINES_READ = (n) => [
  'Lines in every size of hand, as far as you can see both ways, all in chalk and none of it said aloud. Some of them, near you:',
  ...S_LINES.slice(n % 3, n % 3 + 5),
];

// the bound and the chair
export const S_ROPE_PROMPT = 'Take a rope';
export const S_WHAT = 'What will you write at the top?';
export const S_CHOICES = ['SPELT WAS HERE, ON GUEST-RIGHT', 'THANK YOU FOR THE SLATE', 'BOTH OF YOU ARE RIGHT'];
export const S_CHOICE_SAT = 'I CANNOT SIGN. I LISTENED TO BOTH.';
export const S_KICK = 'You clip the rope to your belt, bend your knees, and kick off softly.';
export const S_WRITE = 'Write.';
export function boundSum(up, secs, drift) {
  return 'Up ' + up.toFixed(1) + ' m, ' + secs.toFixed(1) + ' s off the ground, and down ' + Math.abs(drift).toFixed(2) + ' m ' + (drift >= 0 ? 'spinward' : 'anti') + ' of where you kicked. You let go of the rope and step back to look: your line slopes a little up toward spinward, like everybody\'s.';
}
export const S_CHAIR_PROMPT = 'Sit in the washers\' chair';
export const S_CHAIR_UP = 'The winch takes up the slack and the chair climbs the face, past line after line, to the 20 metre mark.';
export const S_CHAIR_TOP = 'Twenty metres up. The terrace is a long pale strip below you, and the troughs are not under the panels they serve.';
export const S_DROP = 'Drop the chalk';
export function dropSum(secs, drift) {
  return 'The chalk took ' + secs.toFixed(1) + ' s to fall and landed ' + Math.abs(drift).toFixed(1) + ' m ' + (drift < 0 ? 'anti' : 'spinward') + ' of where you let it go, in the trough. A small puff of white.';
}
export const S_CHAIR_DOWN = 'Wind me down';
export const S_WASH_DAWN = 'The washers are on the face in their chairs, brushing from the top down, and the slate goes dark and wet behind them.';
