// Sloe's centres: what the player reads and hears in them (content/drums/sloe.md, sections 3, 4, 5 and 10). Every line
// read in every block has at least four versions. {braces} are filled from the block: {block} {hall} {cook} {first}
// {dish} {Dish} {DISH} {line} {from} {FROM}.

// ---- the silent hall (hushhall)
export const HUSH_RAIL = [
  ['NO SOUND BUT SPOONS', 'TODAY: {DISH}', 'LIDS ON'],
  ['TODAY: {DISH}', 'LIDS ON. SPOONS QUIET.', 'GUESTS EAT FREE'],
  ['SECONDS', 'HOLD UP YOUR BOWL', 'TODAY: {DISH}'],
  ['GUESTS EAT FREE', 'CHALK YOUR DRUM BY THE DOOR', 'TODAY: {DISH}'],
];
export const NIGHT_RAIL = [
  ['GOOD MORNING', 'BREAKFAST 20:00 · DINNER 07:30', 'TODAY: {DISH}'],
  ['NO SOUND BUT SPOONS', 'THE SLEEPERS ARE ABOVE', 'TODAY: {DISH}'],
  ['BREAKFAST AT 20:00', 'THE COOK KNOWS WHICH IS WHICH', 'TODAY: {DISH}'],
  ['TODAY: {DISH}', 'LIDS ON. SPOONS QUIET.', 'GUESTS EAT FREE'],
];
// holding up your bowl at the pass: the cook does not speak, the slate does
export const HUSH_PASS = [
  ['The cook looks at you, then at your empty hands, and chalks on the slate by the pass: WANDERER? SIT. IT IS FREE.', 'A volunteer sets a lidded bowl in front of an empty place on the bench and points at it with the ladle.'],
  ['{first} wipes the pass slate with a sleeve and writes, in a good round hand: {DISH}. GUESTS EAT FREE.', 'A bowl comes across the pass with its lid on. Somebody on the nearest bench moves up without looking round.'],
  ['Nobody says anything. {first} holds up a bowl, raises an eyebrow, and you nod.', 'The slate on the pass already says it: TODAY {DISH}. LIDS ON. A volunteer walks you to a seat by the elbow.'],
  ['The cook chalks one word, SIT, and underlines it twice.', 'Then, smaller: {DISH}. {FROM}? The volunteer with the pot reads it over your shoulder and smiles.'],
];
export const HUSH_AGAIN = [
  ['{first} sees you, and holds up the ladle. It means the same as it did the first time.'],
  ['The slate on the pass already says SECONDS: HOLD UP YOUR BOWL. You hold it up. It is filled.'],
  ['A volunteer refills your bowl without a word and taps the lid twice, which means it is hot.'],
  ['The cook chalks AGAIN? and, under it, GOOD.'],
];
export const HUSH_SHUT = [
  ['The pass is shuttered. A slate hangs on the shutter: BREAKFAST AT SEVEN. NO SOUND BUT SPOONS, EVEN THEN.'],
  ['Shut. The tables are wiped and the lids are all on their hooks, every one. The slate on the shutter says SEVEN.'],
  ['The hall is swept and dim. A slate on the pass: KITCHEN ASLEEP. SO SHOULD YOU BE.'],
  ['Nobody at the pass. Chalked on the shutter: BACK AT SEVEN. THE KETTLE IS COLD. THE COOK IS NOT.'],
];
export const NIGHT_SHUT = [
  ['The pass is shuttered, and so is the hall: the night quarters are asleep. A slate on the shutter: BREAKFAST AT 20:00.'],
  ['Swept, dim, every lid on its hook. Chalked on the shutter: ASLEEP UNTIL FIVE. BREAKFAST AT EIGHT. AT NIGHT.'],
  ['The hall is dark at its midday. A slate: WE EAT AT 20:00 AND 07:30. THE COOK KNOWS WHICH IS WHICH.'],
  ['A shutter, and on it: DINNER WAS AT HALF PAST SEVEN THIS MORNING. YOU MISSED IT. COME TO BREAKFAST, TONIGHT.'],
];
// sitting and eating (section 5)
export const HUSH_EAT = [
  'You eat. Nobody says anything. Somewhere down the table a lid goes back on its hook, and you hear it.',
  'The {dish} is very good. You find you are tasting it.',
  'Four hundred spoons and not one word. Your own spoon sounds enormous.',
  'Across the table somebody writes MORE TEA and the pot arrives.',
];
export const LID_LEAN = [
  'The steam goes up and leans spinward as it goes. It always does.',
  "Steam off the {dish}. A hand's width up it has already leaned spinward, as if somebody at the next table had breathed on it.",
  'You lift the lid. The steam climbs and bends spinward, and nobody else at the table looks, because it always does.',
  'Steam, leaning spinward. Somebody has chalked on the ledge, with an arrow: 15 CM IN 3 SECONDS. ASK THE SCHOOL.',
];
// the slates propped by the bowls: four are shown in a block (every-row sloe_hush, merrow-rows, the design)
export const BOWL_SLATES = ['YOUR SPOON IS LOUD', 'HAPPY BIRTHDAY, GRAN', 'SAVE ME A SEAT', 'MORE TEA', 'NOT BEFORE TEA', 'SHE SAID YES', 'TO WHAT', 'PASS THE CRISP', 'IS THAT THE WANDERER', 'SECONDS, PLEASE', 'THE JOOK IS BETTER ON TUESDAYS. DO NOT TELL THE COOK.'];
export const NIGHT_SLATES = ['GOOD MORNING', 'TOAST AND JOOK. THE TOAST IS FOR HIM. HE IS NEW.', 'IT IS DINNER. I AM SLEEPY. BOTH.', 'GAP WAS CLEAN', 'QUIET WARD. NOBODY BORN, NOBODY DIED.', 'MORE TEA', 'SAVE ME A SEAT', 'IS THAT THE WANDERER'];
// the lid hooks (the custom: the cook counts the room by the empty hooks)
export const HOOKS = [
  '{n} hooks, numbered in brass, and {e} of them empty: {e} pots are out on the tables. The cook counts the room by the empty hooks.',
  'Lids on numbered hooks. A slate over them: LID BACK ON ITS OWN HOOK. {e} OUT. {first} WILL KNOW.',
  'The lids hang by number. Hook {k} has a chalk mark under it, the one that went home in somebody\'s bag last spring and came back.',
  '{e} of {n} hooks empty. Somebody once took a lid home. The cook still knows who, and has never written it down.',
];
// the wanderers' board
export const WB_TITLE = ['Wanderers', 'Guests, this month', 'Chalk your drum', 'From the row and further'];
export const WB_TOAST = [
  'You write {FROM} under the others. Somebody at the nearest table reads it and nods.',
  'You chalk {FROM}. An old man at the end of the bench reads it, nods, and goes back to his bowl.',
  'You write {FROM} at the bottom. A child at the nearest table writes it again on her own slate, to practise.',
  '{FROM}, in your hand, under the others. The nearest table nods, all of it, at once.',
];
export const DRUM_NAMES = ['Chervil', 'Sorrel', 'Rue', 'Lovage', 'Tansy', 'Yarrow', 'Borage', 'Kittiwake', 'Gloaming', 'Squall', 'Carillon', 'Dulse', 'Madder', 'Ochre', 'Spelt'];
// night morning: the right greeting gets a second cup
export const NIGHT_GREET = {
  right: ['The cook reads your slate, and smiles, and writes under it: GOOD MORNING. A second cup comes across the pass.', 'Right first time. A volunteer pours you a second cup without being asked, which here is a speech.'],
  wrong: ['The cook reads it, rubs out the second word with a thumb, and writes the right one. Then, kindly, a cup anyway.', 'A child at the nearest table holds up a slate: NOT YET. Everybody near enough to read it laughs, silently.'],
};

// ---- the half hall and the canteen (halfhall)
export const DRAPE_SIGN = ['QUIET THIS SIDE. NOT THIS SIDE.', 'SPOONS ONLY PAST THE CURTAIN.', 'TALKING THIS END. WHISPERING IS STILL TALKING AT THE OTHER.', 'QUIET END: BY THE TREES. LOUD END: BY THE DOOR. CHILDREN: WHEREVER THEY LIKE, FOR NOW.'];
export const DRAPE_LABEL = [
  'FELT, VAT FIBRE, THREE LAYERS. WASHED AT THE NIGHT PRICE ON THE FIRST OF THE MONTH.',
  'FELT, VAT FIBRE, THREE LAYERS. THE MIDDLE ONE IS SLOE BLOOM. NOBODY SEES IT. WE KNOW.',
  'FELT, VAT FIBRE, THREE LAYERS. IF YOU CAN HEAR THE LOUD END THROUGH IT, TELL THE BLOCK OFFICE. THEY WILL NOT BELIEVE YOU.',
  'FELT, VAT FIBRE, THREE LAYERS, FROM THE MILLS. RETURNED BECAUSE IT RANG: NEVER.',
];
export const HALF_COOK = ['Same pie both ends. Do not believe the other end.', 'The quiet end eats faster. I have timed it.', 'If you want seconds at the quiet end, hold up the bowl. At this end, shout.', 'I cook for both. I listen to one.'];
export const HALF_ASK = [
  ['Where have you slept? Never mind. Have you eaten?', 'Then sit. Either end. Today it is {dish}. {line}'],
  ['A wanderer. Good. Quiet end or loud end?', 'It is {dish} at both. {line}'],
  ['Sit anywhere there is a gap. The gap at the loud end has a child in it, mind.', 'Today: {dish}. {line}'],
  ['Guests eat free. That is the rule, and I like it.', 'Today it is {dish}. {line}'],
];
export const QUIET_END = ['GOOD MORNING. THAT IS ALL. GOOD MORNING.', 'PASS THE GARLIC. PLEASE. I WROTE PLEASE.', 'SHE IS AT THE LOUD END WITH THE TWINS. I AM HERE WITH A BOOK. WE ARE BOTH HAPPY.', 'THE PIE IS THE SAME. THE PEACE IS NOT.', 'SECONDS? HOLD UP THE BOWL.'];
export const LOUD_END = [
  'Breakfast at the quiet end, supper at the loud end. That is the whole of our politics.',
  'The cook says the pie is the same at both ends. It is better at the loud end, because you can say so.',
  'Eat the noodles. No, not on a slate. Use your mouth.',
  '{block} four, Alderbank four. I was hoarse, which down here is allowed.',
  'Two prams in the berth and a third in the stair. Somebody is visiting, and I know who.',
  'I signed. Your father did not. We are still married. Eat up.',
];
export const CHOIR = [
  ['CHOIR', 'TUESDAYS AND THURSDAYS', 'ELEVEN VOICES, TWO IN TUNE', 'ALL WELCOME, ESPECIALLY IN TUNE'],
  ['CHOIR', 'THURSDAY 19:30, STILL ELEVEN', 'BASSES: PLEASE COME', 'TENORS: PLEASE STAY'],
  ['CHOIR', 'TUESDAYS AT 19:30', 'A NAMING ON SATURDAY', 'LEARN THE BIRCH SONG'],
  ['CHOIR', 'THURSDAYS, AFTER SUPPER', 'AT THE LOUD END, OBVIOUSLY', 'TWO IN TUNE, NINE IN SPIRIT'],
];
export const CHALK_WALL = [
  ['The children\'s chalk wall: a yew taller than the hall, nine aunts in a row, a pram with eleven wheels.', 'In a corner, in an adult hand: CHILDREN\'S CHALK WALL. ADULTS MAY ADMIRE.'],
  ['A birch drawn stem by stem by somebody small and patient. Under it: THIS IS THE ONE BY THE STAIR.', 'Somebody else has drawn the cook, with a ladle as big as she is.'],
  ['Hopscotch squares climbing the wall, which is a joke here: at this weight you could nearly do it.', 'BIRTHDAY: ESKA, 7. NO SLATES AS PRESENTS. SHE HAS NINE.'],
  ['A map of the block in chalk, every flat with a face in it. The hall is a long box with a wavy line across the middle: the drape.', 'The quiet end is drawn very small.'],
];
export const MILL_BOARD = [
  ['CANTEEN · ALL HOURS', 'FIRST SHIFT EATS AT 05:30', 'SECOND AT 17:30', 'EVERYONE EATS AT MIDNIGHT'],
  ['CANTEEN · NEVER SHUT', 'GONG AT 06:00 AND 18:00', 'EAR WOOL ON THE HOOKS', 'NOODLES AT THE BENCH'],
  ['CANTEEN · ALL HOURS', 'SKITTLES FRIDAY', 'MILL ELEVEN v. CARDING ROOM', 'THE CARDING ROOM HAS NEVER WON'],
  ['CANTEEN · ALL HOURS', 'ORDERS THIS WEEK: FELT 4,100 M²', 'SOMEBODY OUT THERE IS VERY QUIET', 'QUIET END: THE SHORT ONE'],
];
export const MILL_COOK = ['Noodles for breakfast, noodles for supper, noodles at midnight. Mill hands are simple people. So am I.', 'Second shift says my noodles are better. Second shift is right. I am awake for them.', 'Everybody eats at midnight. It is the only rule I like.', 'The quiet end is for the letterers. They talk all shift and want ten minutes of nothing.'];
export const MILL_ASK = [
  ['Canteen never shuts. Sit down. Ear wool off, if you like: it is only us in here.', 'Today: {dish}. And noodles. There are always noodles.'],
  ['First shift or second? Neither? A wanderer, then. Same bowl.', '{Dish}. {line}'],
  ['You came in by the loud door. Everyone does.', 'Today it is {dish}, and the noodle bench is hot.'],
  ['Guests eat free. Hands eat free too, mind: it is a canteen.', 'Today: {dish}. {line}'],
];
export const EAR_HOOKS = [
  ['Ear wool on hooks by the door, each tuft on a peg with a name chalked over it. One peg says GUEST.', 'Free to children and guests at any loud door. Everyone else pays the tin.'],
  ['Hooks of ear wool, grey with use. A slate: TAKE YOUR OWN BACK OFF YOUR NECK BEFORE YOU EAT.', 'It is quieter in here than in the mill, which is not saying much.'],
  ['A row of ear wool on pegs, and a tin for two hundredths. The tin is nearly full and nobody is watching it.', 'Under it: WE MAKE THE QUIET. WE DO NOT HAVE TO LISTEN TO IT.'],
  ['Ear wool, by the peg. The apron hooks beside it are full: the first shift is in.', 'Somebody has chalked over the pegs: WOOL WORKS. ASK MY EARS.'],
];
export const MILL_LOUD = [
  'Nine tonnes of chalk this week, and the clinic says my ears are the best on the shift. Wool works.',
  'Ear wool in. Now say it again, louder.',
  'The needle loom on three has been off since Tuesday. You can hear the difference, and so can the foreman.',
  'My daughter letters slates for the hushed halls. Beautiful hand. She talks the whole time she does it.',
  "Second shift's noodles are better. The cook is awake.",
  'Noodles for breakfast. I am a mill hand now.',
  'Skittles Friday. Mill Eleven against the carding room. The carding room has never won.',
  'They come down from the High to watch us card, write NICE on a slate, and go home.',
];
export const HALF_SHUT = [
  ['Shut. The drape is drawn right back to the wall, and the tables are wiped. Chalked on the shutter: BREAKFAST AT SEVEN, BOTH ENDS.'],
  ['The pass is shuttered. A slate on it: BACK AT SEVEN. QUIET END FIRST, AS USUAL.'],
  ['Nobody here. The chairs at the loud end are up on the tables; the benches at the quiet end were never moved. BREAKFAST 07:00.'],
  ['Shut, and dim. The children\'s chalk wall has been wiped for tomorrow, except for one cat nobody had the heart to rub out.'],
];
export const CHOOSE_END = ['Quiet end or talking end?', 'Which end?', 'Sit where you like. Which end?', 'Either end. Which?'];

// ---- the loud table (unsigned quarters): a stage, a horn rack, the dishes shouted from the pass
export const SHOUTS = [
  '{DISH}. TWO MORE AT THE STAGE END. WHO HAS THE LADLE?',
  '{DISH}, HOT, MIND THE AUNTS.',
  'SECONDS AT THE PASS FOR ANYONE WHO CAN HEAR THIS.',
  'TABLE THREE, YOUR {DISH} IS GOING COLD AND SO IS MY PATIENCE.',
  'WHO ORDERED THE TUBA PLAYER A BOWL? HE IS NOT HUNGRY, HE IS A TUBA PLAYER.',
  'LAST OF THE {DISH}. LAST. I MEAN IT THIS TIME.',
];
export const LOUD_ASK = [
  ['A WANDERER. SIT ANYWHERE. SHOUT IF YOU WANT MORE.', 'Today it is {dish}. {line}'],
  ['You came from the quiet side? Welcome back to the noise. Guests eat free.', '{Dish}. Shout for seconds; we do.'],
  ['Sit by the stage if you like it loud. Sit by the door if you like it very loud.', 'Today: {dish}.'],
  ['From {from}? Then you can shout. Everybody can, here.', 'It is {dish} today, and there is plenty.'],
];
export const LOUD_COOK = [
  'They can hear me in Yewbank. Yewbank sends a slate about it every month. I pin it up.',
  'I shout the dishes because the pass is forty metres from the stage end and I am one cook.',
  'Quiet is a choice. So is this.',
  'Band night is Friday. I cook twice as much and they eat three times as much.',
];
export const LOUD_RAIL = [
  ['TODAY: {DISH}', 'SHOUTED FROM THE PASS', 'GUESTS EAT FREE'],
  ['{DISH}', 'SECONDS: SHOUT', 'BAND NIGHT FRIDAY'],
  ['QUIET IS A CHOICE', 'SO IS THIS', 'TODAY: {DISH}'],
  ['TODAY: {DISH}', 'IF YOU CANNOT HEAR ME, SIT NEARER', 'GUESTS EAT FREE'],
];
export const SCORES = [
  ['LEAGUE TABLE', 'BRASSGATE TUBAS 31', 'SLIDE END 29', 'TRESTLES 22', 'HORNFIELD 9 (A BAD YEAR)'],
  ['LEAGUE TABLE', 'BRASSGATE TUBAS, TWO POINTS CLEAR', 'THE TUBAS WOULD LIKE YOU TO KNOW', 'BELLOWSIDE: NEXT FRIDAY'],
  ['SKITTLES', 'THIS BLOCK 6 · PLATFORM NINE 6', 'REPLAY THURSDAY', 'BRING YOUR OWN SHOUTING'],
  ['LEAGUE TABLE', 'FANFARE 27 · CLATTER 26', 'VERMILION 26 · OPEN DOORS 3', 'OPEN DOORS: WE BELIEVE IN YOU'],
];
export const HORN_RACK = [
  ['Horns on pegs down the wall, brass gone the colour of butter where hands go. Over them: HORNS HIRED BY THE METRE. TUBAS BY THE COIL.', 'The longest is three metres and has a name chalked on the bell: GRANDAD.'],
  ['A rack of horns, every one with a luggage label: whose it is, who borrowed it, when it is due back. Most are overdue.', 'Chalked beside them: TAKE ONE DOWN, PUT IT BACK IN TUNE.'],
  ['Nine horns and a slide on the wall pegs, the slide in a felt sleeve somebody from the hushed side knitted for it, as a joke, and it stuck.', 'BAND NIGHT: FRIDAYS, SINCE ANYONE REMEMBERS.'],
  ['Horns, racked by length, the shortest by the door so children can reach. A slate: CHILDREN MAY BLOW. ADULTS MAY BLOW AFTER SUPPER.', 'Somebody has written under it: OR BEFORE.'],
];
export const STAGE = [
  ['The stage is a platform of old freight boards, waist high, with chairs and stands left out for Friday. A tuba sits on one chair like a guest.'],
  ['Stands, chairs, a drum with a felt beater, and a banner behind: BAND NIGHT. Somebody has chalked on the stage edge: MIND THE TUBAS. THEY ARE PROUD.'],
  ['The stage, swept. Five chairs, a tuba, the drum. Chalked on the riser: THE QUIET ROOMS AT THE INN ARE AT THE BACK. FOR THE CURIOUS.'],
  ['A low stage at the far end, and on it the band\'s chairs in their usual crescent. A slate on the first stand: FRIDAY, 20:00 TO ONE. EARLIES MAY LEAVE AT ELEVEN WITHOUT SHAME.'],
];
export const LOUD_OVER = [
  "Earlies tomorrow. I'll be in bed by the Bellow, or under it.",
  'My cousin signed the hush. We still have dinner. She writes, I talk, and the food is the same.',
  'Platform nine is three minutes behind and nobody has chalked it up.',
  'Two points clear. The tubas are unbearable about it.',
  'Turn your coat for Friday. Lining out, or you came for the wrong street.',
  'They are not against us and we are not against them. We are the other half, and the other half is louder.',
];
export const LOUD_SHUT = [
  ['The pass is shuttered. Chalked on it, large: BACK AT SEVEN. DO NOT KNOCK, WE WILL HEAR YOU ANYWAY.'],
  ['Shut. The chairs are up on the tables and the horns are on their pegs. A slate: BREAKFAST AT SEVEN, LOUDLY.'],
  ['Nobody at the pass. On the shutter: GONE TO THE DIN. FOOD AT SEVEN.'],
  ['Shut, and for once quiet. Somebody has chalked on the shutter: ENJOY IT. IT WILL NOT LAST.'],
];

// ---- the long tea (talking quarters): tea at the long table from 14:00 to 18:00, supper after, talking throughout
export const TEA_RAIL = [
  ['TEA 14:00 TO 18:00', 'THEN SUPPER: {DISH}', 'TALK UNTIL WE ARE ASKED TO STOP'],
  ['TEA ALL AFTERNOON', 'A POT: 0.15', 'GUESTS: THE FIRST POT IS OURS'],
  ['TODAY AT SUPPER', '{DISH}', 'TEA UNTIL SIX, TALK UNTIL LATER'],
  ['TEA', 'MILK, SLOE, OR STRONG', 'SUPPER AT SIX: {DISH}'],
];
export const TEA_ASK = [
  ['Sit down, sit down. A guest. Somebody move the cushions. Tea first, then you tell us everything.', 'Supper later is {dish}. {line}'],
  ['You are from {from}? Say something in your own voice. Go on. We like voices here.', 'The first pot is ours. Supper is {dish}.'],
  ['Tea or talk? Both. Sit.', 'At six it is {dish}. {line}'],
  ['We were all wardens and rakers once. Now we talk. Sit down and be talked at.', 'Supper: {dish}.'],
];
export const TEA_COOK = [
  'Tea at two, supper at six, and the talking never stops. I do the tea. Somebody else does the stopping.',
  'Forty pots an afternoon. More on Thursdays, for the dance.',
  'They whispered for sixty years. I let them talk as loud as they like.',
  'Milk, sloe, or strong. The strong is for the ones who still have something to say.',
];
export const TEA_OVER = [
  'Sixty-two years I raked grit in Twelve Yews and never once said good morning. Good morning. Good morning.',
  'At the tea dance my husband lifted me with one hand. He is ninety-eight. At half a g, so am I, nearly.',
  'She talks all day now. She was the quietest warden on her deck.',
  'The lemon tree has fourteen lemons and I have named every one of them out loud.',
  'My granddaughter married on the Long Slate\'s terrace. Everybody wrote. Then we all came back here and ate.',
  'The young ones ask what it was like. It was quiet, dear. That was what it was like.',
  'Forty years in the wood and never a word. Now look at me. I cannot stop.',
  '"The ride is for children." "The ride is for children and grandmothers who never got to say look."',
];
export const SLATE_BOX = [
  ['A box of old slates by the door, rubbed grey. Some still hold what was last written: MORE TEA. I LOVE YOU. WHERE ARE MY GLASSES.', 'A card on the box: TAKE ONE IF YOU MISS IT. NOBODY HAS.'],
  ['Old slates in a crate, frames worn smooth by forty years of thumbs. One says, very small: I WANTED TO SAY THIS OUT LOUD. Under it, in a newer hand: NOW YOU CAN.'],
  ['A crate of slates nobody uses any more, kept anyway. The top one: GOOD MORNING, in a hand so practised it looks printed.', 'A card: FOR THE VISITORS WHO ASK.'],
  ['Slates in a box, the chalk long gone to dust in the corners. One has a list: TEA. LEMONS. TELL HER. The last word is underlined twice.'],
];
export const TEA_SHUT = [
  ['The pass is shuttered. On the shutter: TEA FROM TWO. WE WILL BE TALKING BEFORE THAT, BUT WITHOUT TEA.'],
  ['Shut. The armchairs are pushed back and the teapots are upside down on the drainer. A slate: TOMORROW, FROM TWO.'],
  ['Nobody here. On the shutter: GONE TO BED. EVEN WE STOP EVENTUALLY.'],
  ['Shut. A slate on the long table, propped against a teapot: SAVE ME THE CHAIR BY THE WINDOW. Signed by nine people.'],
];
