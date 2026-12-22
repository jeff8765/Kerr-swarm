// Lovage's court middles: the words (content/drums/lovage.md, sections 3, 5 and 10). Read by middles_lovage.js.
// Every list a player reads in every block has four or more entries, picked by the block's seed.

// ------------------------------------------------------------------------------------------------ the lit tub
// The kinds of tree: what the slate calls the week's fruit, and how the tree is drawn.
export const TREES = {
  lemon: { name: 'lemon tree', fruit: 'lemon', fruits: 'lemons', col: '#f2d23c', col2: '#d8c040', leaf: 'leafA', tint: '#cfe3a6', n: 34, fr: [0.05, 0.065] },
  kumquat: { name: 'kumquat', fruit: 'kumquats', fruits: 'kumquats', col: '#f08a24', col2: '#e8a030', leaf: 'leafA', tint: '#c2dc98', n: 56, fr: [0.034, 0.04] },
  olive: { name: 'olive tree', fruit: 'olives', fruits: 'olives', col: '#4a4a2a', col2: '#6b7a3a', leaf: 'leafB', tint: '#d8e2c4', n: 60, fr: [0.022, 0.028] },
  bay: { name: 'bay tree', fruit: 'bay leaves', fruits: 'berries', col: '#2a2230', col2: '#3a2c3a', leaf: 'leafA', tint: '#9fbf86', n: 14, fr: [0.02, 0.022] },
};

// The plate on the tub's lectern (section 5, the sum): {fruit} is the week's fruit.
export const PLATE_LINES = [
  'Lit by the Meter Room’s pool. This week’s {fruit}: by draw.',
  '18.1 m² of overcast light at 0.48 kWh a square metre a day is 8.7 kWh a day.',
  'That is a tenth of Farthing Walk’s full noon, which is 87.',
];
// What the plate adds, by the block (who saved the light).
export const PLATE_MORE = [
  'Under the plate, smaller: "Saved by the households who keep to two hundred lux. Thank you, all {n} of you."',
  'Somebody has polished the plate so hard the 8 is nearly a 3. Nobody minds. It is still a tree.',
  'Scratched by the tub’s foot: "We have a tree." Somebody has added, very small: "So have they."',
  'A card tucked behind the plate: "Pool counted at the Meter Room on Mondays. Lamps down, tree up."',
  'Under the plate, in chalk: "Eight point seven a day. Cheaper than a sofa. Better than a sofa."',
];
// The slate's last line, below the names.
export const SLATE_FOOT = ['Draw: Tuesdays at eight', 'Catchers: a hand anti', 'Names stay on the slate', 'Picker: the tallest', 'Ask at the Meter Room'];
// Reading the slate: the custom, and a line by region.
export const SLATE_MORE = {
  middling: [
    'Names stay on the slate when people move away. Two of these have gone up and nobody rubs them off.',
    'A child has drawn a lemon beside the list with a face on it. The face looks pleased with itself.',
    'The draw is Tuesday at eight. The whole court comes down for it, and pretends it came down for something else.',
    'One name has been on the slate for six years. She moved to the Rise. They keep her fruit for her and send it up.',
  ],
  dims: [
    'Two hundred lux in every flat, and this is what the saving buys. Nobody here calls it dim. They call it the tree.',
    'The chalk is worn where people touch the names on the way past. Nobody says why. Everybody does it.',
    'Under the list: "Fruit goes to the name. The peel goes to the Common. The pips go to whoever asks first."',
    'A name crossed out and written again higher up. A note: "She came back down. She gets her turn."',
  ],
  gilt: [
    'The olives are cured by the subscription and handed out in small jars. Each jar has the name of its deck on it.',
    'The slate is framed in brass and polished daily, which the chalk does not like.',
    'Under the list, in a neat hand: "One jar a household. The committee knows who."',
    'A card: "The tree is everyone’s. The light is the pool’s. The polish is ours."',
  ],
  rota: [
    'The draw is kept by the rota like everything else here. Oldest first if two names come out together.',
    'The court votes the light down at eight. The tree is the one thing nobody votes about.',
    'Under the list: "Swaps at the court. No swapping your leaves for anyone’s dawn plot. We tried that."',
    'A note in three hands: "Bay for the Common’s broth." "And the Friday dish." "And my mother."',
  ],
};
// Putting your name in the draw (a tag goes on the slate's frame and stays for the visit).
export const DRAW_PUT = [
  'You write your name on a tag and tie it to the slate’s frame. A guest’s name goes in the draw like anyone’s.',
  'Your name goes on a tag on the frame, under the regulars. Somebody on the bench says "Good luck" and means it.',
  'You tie your tag to the frame. A child reads it out loud, badly, and adds you to the list in her head.',
  'Tag tied. The draw is Tuesday. If you are gone by then, they say, your fruit goes to the Common in your name.',
];
export const DRAW_AGAIN = [
  'Your tag is already on the frame. Once is the rule.',
  'Your name is in. Twice would be greedy, and the slate would know.',
  'The tag is still there, a little curled. You are in the draw.',
  'You are in. A woman on the bench says you can only win once a year anyway.',
];

// ------------------------------------------------------------------------------------------------ the boules lane
export const BOULES_MORE = {
  dims: [
    'Ends lost to the floor. Put it down. The floor had a good night.',
    'Old slates are kept on a nail behind this one. On every one of them, spin is crossed out.',
    'Somebody has chalked a small arrow on the slate pointing spinward, labelled "where it goes".',
    'A note: "Thursday at seven. Bring your own boule. Bring your own patience."',
  ],
  middling: [
    'A school team plays here on Fridays. Their slate keeps its own column: "Lost to the floor, but we learnt something."',
    'Somebody has chalked the sum in the corner, then rubbed it out, then chalked it again neater.',
    'A note: "Lane raked at six. Please do not rake it again at five past. It is raked."',
    'Under the tallies: "Play along the axis. Across it the floor takes your end and laughs."',
  ],
};
export const LOB = [
  '{cm} cm spinward on deck {deck}: the floor took it.',
  'It lands {cm} cm spinward of the line. Deck {deck}. Somebody on the bench chalks "the floor".',
  '{cm} cm spinward. On deck {deck} the floor takes that much of a nine metre lob, every time.',
  'Past the jack and {cm} cm spinward. "The floor," says a watcher. "Not you. Mostly not you."',
];
export const LOB_SLATE = 'The higher you play, the more the floor takes.';

// ------------------------------------------------------------------------------------------------ the answering board
// Each set: two notices and a reply (section 3 and 10, and replies in the same voice). {quarter}, {block}, {deck}.
export const BOARD_SETS = {
  middling: [
    ['Lost: one blue mitten, child’s, left hand. It is with the right hand at number 40 and they miss each other.', 'Choir: Wednesdays at seven. We are not good. We are loud, which is nearly the same in this air.', 'Chalked under the choir: "Loud is not nearly the same. Number 38."'],
    ['To whoever runs a 2,000 lux reading lamp in the court after 22:00: some of us are asleep.', 'Laundry: the night price runs one till five. Please do not start a drum at five to one and complain.', 'Chalked under the lamp notice: "Read faster."'],
    ['Lost: a brass spinning top, child’s, in {block} Court. Last seen going anti.', 'Front for sale: 9.5 m on Tallyrow, a baker’s for 61 years. Ovens stay. Offers to the block office.', 'Pinned under the top: "Found, outside the laundry on deck {deck}. It went further than you would think."'],
    ['Clinic: the fitting, for this year’s fourteens. Third week, mornings. Bring a grown-up and a book.', 'League, under-twelves spinball: Pennyrise 14, Shinemere 9. Shinemere throws spin. Somebody tell them.', 'Chalked beside the league: "Shinemere has been told. Shinemere says it was the floor."'],
    ['Twelve Hours. Brighter for it. Keep the noon as it is. 2,644,000 names.', 'School concert, Friday at the Common. Recorders. Please bring patience and something soft for the ears.', 'Chalked under Twelve Hours: "Sign both. Confuse them."'],
    ['To whoever leaves their bicycle wheel against the board: we have read the board. We would like to again.', 'Thank you to whoever mended the court bench. It no longer bites.', 'Chalked under the wheel: "Sorry. Moved it. The wheel."'],
  ],
  lots: [
    ['A clerk does not bid. Not by a cousin, not by a friend, not in a joke. The Clerks’ Rule, kept 900 years.', 'Callers’ school, Tuesdays: breath, pace and the fall. Bring a glass of water and somebody patient.', 'Under tonight’s lots: "Please do not ask the chalker what she would buy. She has been asked."'],
    ['Tea at the Second Call is open till the clerks go home. Lidded cups. Chalk-dust extra, no charge.', 'Wanted: someone to sit with Nan on Thursday nights. She likes cards and she cheats. 3 kays the hour.', 'Chalked beside Nan: "She does cheat. Take the job anyway. A neighbour."'],
    ['Board painter retiring after 52 years. Every gilt figure on Auction Walk is his. Party Friday. No bidding.', 'Choir of the Clerks: we sing in numbers. Thursdays. Applause at the fall only.', 'Chalked under the party: "Going once. Going twice. Gone to Friday."'],
    ['Lost: a reading glass on a brass chain, between the hall and the noodles. Reward: a lidded broth.', 'After the 21:00 sale, please say your goodbyes quietly. The Dims voted their lamps down; they would like to vote your voices down too.', 'Chalked beside the glass: "Found, on the chalker. She was wearing it."'],
  ],
  rota: [
    ['Joint bid tonight for twelve lake plots, Saturday noon. Pledges to the block office by six. Oldest first after.', 'Choir, Wednesday. We are not very good. We are very many. Altos especially wanted, or anyone low.', 'Chalked under the choir: "Anyone low. That is most of us after the rota."'],
    ['Ladder: sign out, sign in. It has been to deck 140 and back without us. It is not a pilgrim.', 'Kettle on the second shelf is everyone’s. The descaler is also everyone’s. Use it, everyone.', 'Chalked beside the kettle: "Everyone used it. Everyone, please refill it."'],
    ['Swap: my turn descaling the kettle for anybody’s turn watering the garden. I am a hundred and four and I would like to sit down.', 'Thank you, everybody, for the birthday. Ninety-nine lids returned of a hundred. Whose has the hundredth.', 'Chalked under the swap: "Done. I water, you sit. Deck {deck}."'],
    ['{quarter}’s dawn plots this week: Plot Lawn rows 40 to 44, by age. Bring a cloth. The block bid as one; nobody pays.', 'Choir league, Ring Three. {quarter}: 9th of 9, again. Practice Tuesdays. Sopranos especially.', 'Chalked under the dawn plots: "Dawn again."'],
  ],
  shift: [
    ['Day sleepers on this corridor. Lamps low nine till four. Doors shut softly. Boots off at the bend.', 'Noodle bench open till the first train. Broth after three is the broth from before three, kept hot.', 'Under the petition: "I work at noon and fly at night. I want both. Put me down as cross."'],
    ['Night nursery: in at nine, out at six, fed twice, read to once. Bring the star-shaped pillow, they ask for it.', 'Lost at Berth 14: a crew kerchief, vermilion, with a darn shaped like a door. Ask at the counter.', 'Chalked beside the kerchief: "Found. The darn is a window. The counter has it."'],
    ['Spar crew wanted: sunline fitting, nights, 22:30 to 05:30. You will not see the noon. You will see the line close up.', 'Crew Lane spinball: Night Shift 11, Day Shift 11. Replay when anyone can stay awake.', 'Chalked under the spinball: "Replay Tuesday at four in the morning. Day Shift says no."'],
    ['METHANOL KILLS. Spirit cut with the food plant’s feedstock blinds before it kills. Buy from licensed cellars only. Four dead last year.', 'Clinic, night hours 22:00 to 06:00 for the Shift Rows. Day hours for everyone else. Toothache at any hour, sadly.', 'Chalked under the petition: "Sign it, don’t sign it, but pass the salt."'],
  ],
  // the home block: the board's own rules, the lost top and the found one, the tally about the tree
  home: [
    ['Weighpost answering board rules. Pin your notice. Answer in chalk. No answering an answer more than twice. Tallies in the margin, honestly.', 'Lost: a brass spinning top, child’s, in Weighpost Court. Last seen going anti. Deck 18, room 9.', 'Pinned under it: "Found: a brass top, outside deck 18’s laundry. It went further than you would think. Deck 20."'],
    ['Weighpost answering board rules. Pin your notice. Answer in chalk. No answering an answer more than twice. Tallies in the margin, honestly.', 'Weighpost tally. Should the court’s tub tree be a plum. Yes 211 · No 198 · A pear 64.', 'Chalked in the margin: "We have no tub tree." Under that: "That is why we are voting."'],
    ['Weighpost answering board rules. Pin your notice. Answer in chalk. No answering an answer more than twice. Tallies in the margin, honestly.', 'Weighpost court lamps. Proposed: 20 W less a home, the saving to a lemon tree. Yes 402 · No 517 · Spoiled 3 ("a plum").', 'Chalked beside it: "Weighpost court sits Monday. Item: the tub tree. Item: the plum. Item: whoever keeps writing a plum."'],
    ['Weighpost answering board rules. Pin your notice. Answer in chalk. No answering an answer more than twice. Tallies in the margin, honestly.', 'Laundry, Weighpost. Machines 06:00 to 23:00. Sunday mornings are the Shift Rows’. Day sleepers thank you.', 'Chalked under the laundry: "Thank you back. We hear the drums anyway. We like the drums."'],
  ],
};
// Chalking an answer: what you write (a mark appears on the slate and stays for the visit).
export const CHALK = [
  'You chalk "Seen" beside the first notice and draw a line under it, which is how a Lovage answer ends.',
  'You chalk a tally in the margin, honestly, as the rules ask. Somebody will count it.',
  'You chalk "A guest agrees" under the reply. It will be answered by morning, probably twice.',
  'You chalk a small lamp beside the notice. Nobody will know what it means, which is how the board likes it.',
];
export const CHALK_AGAIN = ['Your chalk is still there. The rules say no answering an answer more than twice.', 'You have had your say. The board will answer you, in time.', 'Your mark is on the slate. Leave room for the court.', 'Somebody has already ticked your mark. That is a reply, here.'];

// The petition (Shift Rows): the count on each day of the visit, and the count at the close.
export const PETITION = 'A Longer Night. Ten hours of noon, not twelve, and the Spindle open two hours more. Sign here.';
export const PETITION_COUNT = [1612040, 1712880, 1811560, 1912400];
export const PETITION_SIGN = [
  'You sign under the last name. The tally at the foot goes up by one: {n}.',
  'You sign. The crewman next to you nods and goes back to his broth. {n}.',
  'Your name goes on the sheet in the borrowed pen. {n} so far, the sheet says now.',
  'You sign. "That’s the night side’s guest," somebody says. {n}.',
];
export const PETITION_AGAIN = ['Your name is on the sheet already. Once each, it says at the top.', 'You have signed. The count is {n}.', 'Signed once. They will count it at the close.', 'You look for your name. There it is, between a baker and a spar crew. {n}.'];
export const NIGHT_MORE = [
  'The Spindle’s middle opens only while the line is dim: 22:35 to 05:25 in Lovage, under seven hours. A six hour drum flies for thirteen.',
  'Ten hours of noon would give the night side two more hours of open Spindle. Two million names are needed. Twelve Hours has more.',
  'A note pinned beside the sheet: "I fit the sunline. I have never stood in the noon. Put me down twice. I mean once."',
  'Under the sheet, chalked: "Signed it on day one. Signing it every day in my head."',
];

// The Allotment Question (Rota): the lobby slate's line, exactly.
export const QUESTION = 'Last time: allot 34, auction 59, blank 7. Nine years to the next. We are counting.';
export const QUESTION_MORE = [
  'Every twelve years Lovage votes on allotting the High decks by age, as Sorrel does. The Rota blocks vote allot every time, and lose, and say so.',
  'Under it, in chalk: "Thirty-four in a hundred. It is not nothing. It is a third of a drum."',
  'Somebody has started a tally of days in the margin. It runs to the bottom of the slate and starts again.',
  'Under it: "Allot by age and I would have a High flat at ninety. Auction and I would have it never. The stairs are the same."',
];

// The Lot Streets: tonight's lots on the board, and pledging to a joint bid.
export const LOTS_FOOT = ['Bidding at the Lot Room, 19:00. Wedding parties may bid jointly.', 'Sealed bids by the rail. Joint bids welcome.', 'Called at seven. Families and wedding parties may bid jointly.', 'Lot Room at seven. Nobody asks who put in what.'];
export const PLEDGE = [
  'You chalk a stroke under the joint bid for the light. Nobody asks what you put in. Nobody ever does.',
  'You add your mark to the joint bid. A retired clerk on the bench says, "There. Now you have bid," as if that settled something.',
  'One more stroke on the pledges. A pledge is a promise, and the block keeps the promises.',
  'Your stroke goes on the joint bid with eleven others. The block will bid as one tonight.',
];
export const PLEDGE_AGAIN = ['Your stroke is on the joint bid. Once is enough; the block will call on you if it wins.', 'You have pledged. Nobody asks who put in what.', 'Your mark is there, a little smudged by a cuff.', 'Pledged. A clerk may not bid, but she may count.'];

// What anyone at the board says (by region) when you read it.
export const BOARD_HEAD = {
  middling: ['The answering board', 'Notices pinned, answers chalked, tallies in the margins.'],
  lots: ['The answering board', 'Tonight’s lots of the block, chalked up by a retired clerk.'],
  rota: ['The answering board', 'The rota for the month, and the Question slate.'],
  shift: ['The answering board', 'The petition table’s sheet, pinned up for the day sleepers.'],
};
