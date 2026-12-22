// The words of Sloe's shops: slates, soles, the hornwright, the two haircuts (content/drums/sloe.md, sections 3, 5, 10).
// Lines in capitals are slates. Region keys: hushed, woodtable, unsigned, mill, night, talking.

// ---- slates and chalk
export const SLATE_KEEPER = [
  'A slate lasts four hundred years if nobody sits on it.',
  'Red is for shouting. People buy more red than they admit.',
  'Write small. Think large. That is the whole craft.',
  'You want one on a cord. You will put it down somewhere and walk off otherwise.',
  'Third slate this month. I am not asking.',
  'Wipe with the felt, not your sleeve. Your sleeve will remember.',
];
export const SLATE_REGION = {
  hushed: ['There are two of us on this street and we do not compete. She does door slates. I do everything else, quietly.', 'Most of what I sell is chalk. A household here goes through a stick a week, and more in the week of a court.',
    'Felt on the counter so the slates do not click. You would be surprised what people hear.', 'The hush stops at the door, they say. Then they buy a slate for the kitchen anyway. One house in ten.'],
  woodtable: ['The children chalk on everything. I sell the chalk and their parents take the sleeves to the mender.', 'A slate is for the wood. At home they shout like anybody, and so do I.',
    'Small slates for small hands. They draw on them and call it writing. It is writing.', 'Hopscotch chalk is half price on Saturdays. The court is full of it by noon.'],
  unsigned: ['That card has been up since my grandmother kept the shop. HALF PRICE. Nobody here wants one.', 'I sell slates to people going up to the wood, and score slates to the Din. The Din buys more.',
    'Red chalk goes. The old women at the scores use nothing else.', 'Nobody here needs a slate. Everybody here has a cousin who signed, and the cousin has a birthday.'],
  mill: ['Seconds. A chip in the corner writes the same as a whole one.', 'These come out of the press two streets away. Some days they are still warm.',
    'Cheap because they are ours. The hushed quarters pay full price for the same slate in a better frame.', 'My customers want one for the stair and one for the clinic. Nobody reads a slate on the mill floor. You cannot see it for dust.'],
  night: ['Door slates sell best. ASLEEP TILL 5. ASLEEP TILL 6. BAKER, ASLEEP TILL 1.', 'Good morning. Yes, it is evening. We open when the quarter wakes up.',
    'I sell small red lamps too, to hang over a door slate. You can read it without waking anybody.', 'Day sleepers write the kindest slates. They have all afternoon lying awake to think of them.'],
  talking: ['Most of what comes in here now is slates handed back. They are not for sale. They are for keeping.', 'They talk all day up here. I mend the frames of slates nobody writes on.',
    'Chalk, a little. Spectacles, a great deal. I keep a drawer of other people\'s.', 'They took their names off. They did not throw the slates away.'],
};
// the counter card, by region (the design's prices; the unsigned halve their slates, the mills sell seconds)
export const SLATE_CARD = {
  base: 'SLATE, REFRAMED 0.40 · NEW 15 · CHALK, RE-PRESSED 0.01 A STICK · NEW 0.25 · RED CHALK, FOR SHOUTING, THE SAME',
  unsigned: 'HALF PRICE. Nobody here wants one. · SLATE, REFRAMED 0.20 · NEW 7.50 · CHALK, RE-PRESSED 0.01 · NEW 0.25 · RED, THE SAME',
  mill: 'SECONDS · A SLATE WITH A CHIP 9 · REFRAMED 0.40 · CHALK BY THE STICK 0.01, BY THE TIN 0.10 · RED, THE SAME',
};
export const SLATE_SUM = 'A door slate weighs about six hundred grams. New, at twenty-five kilowatt-hours a kilogram, it is 15. Reframed, it is the keeper\'s time and a strip of birch: 0.40. A stick of chalk is ten grams: 0.25 new, 0.01 pressed again from swept dust.';
export const SLATE_BORROW = ['Lent free to guests. Wipe it before you give it back, unless what is on it is nice.', 'A guest\'s slate. There is a G in the corner so it comes home. Keep it on the cord.',
  'Here. Lent, not given. Any slate shop or guest desk will take it back.', 'Take this one. It has written a great deal of THANK YOU in its time. It knows how.'];
export const SLATE_DUST = {
  base: 'A brass ring in the floor and a drawer under it, half full of grey-white dust. "Chalk dust is swept up and pressed again. The chalk in this drum is older than its oldest yew."',
  mill: 'A brass ring in the floor and a drawer under it, full to the lip. "The dust goes back to the chalkworks in a sack on Fridays. It comes back as sticks on Mondays. Some of it has done the trip a thousand times."',
  unsigned: 'A brass ring in the floor and a drawer under it, nearly empty. "Not much dust in this street. What there is goes to the chalkworks with the rest. The scores make most of it."',
};
// the lesson: how a guest asks for anything
export const SLATE_LESSON = [
  ['Here. Hold it at your chest, not over your face. Write it small and turn it round.', 'Then wait. A slate held up is read before anybody answers. That is the one rule, and it holds even in the Din.'],
  ['Write the thing you want, not the whole of your reasons. Nobody reads paragraphs.', 'Hold it still. Look at the person, not the slate. They will read it and nod, or write back underneath.'],
  ['Chalk on, then up to your chest, and count three. Somebody always reads it.', 'If they write back, read it. Do not talk over a slate. Children learn that before they learn to wipe one.'],
  ['Short words. Capitals. A slate held up is a question, and a question is read before it is answered.', 'Wipe it when you are done. A slate left with yesterday on it is how quarrels start.'],
];
export const SLATE_ASK = [
  { label: 'WHERE IS THE HALL', reply: 'The keeper takes your chalk and draws an arrow under it, then: BY THE COURT. FOLLOW THE SPOONS.' },
  { label: 'MORE TEA, PLEASE', reply: 'The keeper pours an imaginary cup and nods. "That one works in any hall in the drum. Hold up the cup with it."' },
  { label: 'I AM A GUEST. WHAT IS THE RULE', reply: 'The keeper wipes the second half and writes underneath: THERE IS ONLY ONE. READ FIRST.' },
  { label: 'THANK YOU', reply: '"Everyone learns that one first. Write it bigger than the rest. You will use it more."' },
  { label: 'SORRY', reply: '"In red, if you mean it." The keeper pushes the tin of red chalk across the counter.' },
  { label: 'MAY I SIT HERE', reply: '"Nobody will say no. They will move their slate along the ledge, and that is yes."' },
];
export const SLATE_CLOSED = {
  base: ['The counter is bare and the racks are in shadow. A slate on the door: BACK AT EIGHT. CHALK IN THE TIN OUTSIDE IF YOU MUST.', 'Shut. A slate hangs on the door handle: SHUT. KNOCK IF IT IS A WEDDING.'],
  night: ['Shut, and the blind half down. A slate on the door: ASLEEP TILL 5. OPEN WHEN THE QUARTER WAKES.', 'The shop is dark and the red lamp is off. A door slate: ASLEEP. THE CHALK CAN WAIT.'],
  mill: ['Shut after second shift came on. A slate on the door: OPEN 05:30 FOR THE FIRST SHIFT.', 'Dark, and white dust on the step. A slate: SHUT. SECONDS IN THE MORNING.'],
};

// ---- soft soles
export const SOLE_CARD = 'RESOLE, FELT OR CORK 0.70 · HEEL ONLY 0.30 · NEW SOLES FROM SHEET 3';
export const SOLE_JAR = [
  'NAILS, 14, TAKEN FROM ONE PAIR OF GUEST\'S SHOES. RETURNED ON LEAVING, IF ASKED.',
  'NAILS, 9. A TROMBONIST\'S. HE SAYS HE NEEDS THEM TO STAND UP STRAIGHT. RETURNED ON LEAVING, IF ASKED.',
  'NAILS, 31, FROM A FAMILY OF FIVE OFF THE GLIDE. RETURNED ON LEAVING, IF ASKED.',
  'NAILS FROM THE DIN\'S SHOES THIS MONTH: 212. THEY COME IN FOR THEM ON FRIDAY AFTERNOONS.',
];
export const SOLER = [
  'Ten minutes. Sit.', 'These have walked the wood a good deal. You can tell from the bark in the stitching.', 'Cork for the mills, felt for the halls, nails for the Din.',
  'I do the Din\'s shoes too. They come in quietly, for once.', 'Felt or cork. Felt is quieter, cork is cheaper in the end. Everyone says felt.',
];
export const SOLE_REGION = {
  hushed: ['In the arcade the floor is felt as well. You could walk it in nails and nobody would hear. They would see.', 'Felt soles past the mat, the sign says. It means past the mat. Not past the door.'],
  woodtable: ['Children\'s soles go in a month. Hopscotch and the stair. Mostly the stair.', 'Pram wheels too, if they are rubber. Somebody has to.'],
  mill: ['Cork for the mills. The press side of the floor is wet with steam, and felt would drink it.', 'The corkworks sends offcuts. I make soles of them and send soles back. Nobody counts.'],
  night: ['Day sleepers wear theirs through on the stair, creeping round at noon. I resole the stair foot first.', 'Good evening. Yes, I know it is morning to you.'],
  unsigned: ['Nails mostly, round here. I keep them in a jar for the visitors who go up to the wood.', 'Felt for the ones who are going up. Nails for the ones coming back.'],
  talking: ['At half a g the soles last three times as long and the old wear them out anyway, walking round to talk.', 'Soft soles for the tea dance. They spin better.'],
};
export const SOLE_SIT = [
  'You sit on the bench in your socks. The soler works without looking up: the old sole off, felt cut round the last, glue from the warm pot, ten taps. Ten minutes.',
  'You wait in your socks with somebody else in theirs. Neither of you says anything about it. The hammer taps, softly, on the last.',
  'The soler takes your shoes, turns them over, sighs at them, and goes to work. The glue smells of warm starch. Ten minutes, then the shoes come back quieter.',
];

// ---- the hornwright
export const HORN_CARD = 'HIRED BY THE METRE: 0.05 A METRE AN EVENING · TUBAS BY THE COIL · BELLS EXTRA';
export const HORN_TUNE = 'TUNED IN THIS AIR. IN OLD AIR IT WOULD PLAY TEN NOTES FLAT.';
export const HORN_PASSPORT = 'EVERY GRAM WITH ITS PASSPORT. NO PASSPORT, NO BRASS.';
export const HORNWRIGHT = [
  'A mouthpiece is the only part that is the player\'s own. The rest is the drum\'s.', 'Nine metres of tuba and it is the mouthpiece that cracks.',
  'Brass is dear. I turn from old bronze when I can get it, with its papers.', 'Bring me the bore and I\'ll turn it by tomorrow.',
  'Brass tube is four hundred grams a metre. Ten kilowatt-hours a metre, new. A trombone is forty-nine of them. Hence hire.',
  'Sound runs nearly twice as fast in our air, so a note wants nearly twice the tube. Every horn here is longer than its player.',
];
export const HORN_HOUR = {
  tuning: 'Thursday. The band tunes from seven. Everything on that wall is out of tune by six and in tune by nine.',
  friday: 'The shop is shut. A slate on the door: AT THE DIN. BACK WHEN THE BELLOW HAS FINISHED. PROBABLY TOMORROW.',
  closed: 'Shut. A slate on the door: BACK AT NINE. NO HORNS BEFORE FOUR ANYWAY. OUR RULE.',
};
export const HORN_HIRE = ['Bring it back in one piece. Bring it back in the same number of pieces.', 'Mouthpieces are yours. Tubes are ours.', 'The runners carry it to the Din for you. Nobody carries a tuba alone.', 'Chalked on the hire slate. Back by midnight, or by the Bellow on Fridays.'];
export const HORN_TRY = {
  trombone: 'You walk the slide out on its rod, past where your arm would reach, and blow. The note comes out a long way from your face.',
  long: 'Six and a half metres of horn on its trestle. The note fills the shop and the tubes on the wall answer it, very faintly.',
  tuba: 'The hornwright helps you sit inside the coil. The note is lower than the floor. The jars on the shelf hum.',
};

// ---- haircuts: the same trade in two regions
export const CUT_PRICE = 'A CUT 1.20 · A TRIM 0.60 · CHILDREN 0.60';
export const QUIET_WINDOW = ['NO CONVERSATION', 'NO CONVERSATION · POINT AT THE PICTURE', 'NO CONVERSATION · SLATES READ', 'NO CONVERSATION · NOT EVEN ABOUT THE WEATHER, WHICH WE DO NOT HAVE'];
export const QUIET_WHY = [
  'SOME PEOPLE COME HERE FOR TWENTY MINUTES WHERE NOBODY WILL ASK THEM ANYTHING. TALK AFTER, OUTSIDE, AS MUCH AS YOU LIKE.',
  'YOU WILL NOT BE ASKED WHERE YOU ARE GOING ON YOUR REST DAY. YOU WILL NOT BE ASKED ANYTHING.',
  'POINT AT THE PICTURE. NOD AT THE MIRROR. THAT IS ALL WE NEED, AND ALL WE OFFER.',
  'THE BARBER HAS NOT SPOKEN IN THIS ROOM IN NINETEEN YEARS. SHE TALKS A GREAT DEAL AT HOME.',
];
export const PICTURES = [
  { label: 'SHORT ALL OVER', toast: 'You point at SHORT ALL OVER. The barber looks at you, looks at the picture, and nods as if you had chosen well.' },
  { label: 'AS IT IS, BUT LESS', toast: 'You point at AS IT IS, BUT LESS. The barber holds up a thumb and finger a little apart. You nod.' },
  { label: 'THE RAKER', toast: 'You point at THE RAKER, a plait down the back and nothing round the ears. The barber raises an eyebrow and starts.' },
  { label: 'THE WARDEN\'S CROP', toast: 'You point at THE WARDEN\'S CROP. The barber nods once, slowly, the way you would nod at somebody joining a calling.' },
];
export const QUIET_CUT = [
  'The scissors are the only voice in the room. Twenty minutes later the barber holds up the hand mirror and raises one eyebrow. You nod.',
  'A cloth, a comb, the scissors. In the next chair somebody breathes in through the nose and out through the mouth, the whole time, contentedly.',
  'Hair falls on the felt floor without a sound. At the end the barber chalks the price on the slate by the mirror and turns it round. That is the bill and the whole of the conversation.',
  'You shut your eyes. Snip, comb, snip. You do not have to think of anything to say. You had not realised how often you do.',
];
export const QUIET_SLATES = ['SIT', 'SHORTER', 'THERE', 'DONE', 'SAME AS LAST TIME', 'MIND THE EARS'];
export const QUIET_HELD = [
  'You write A TRIM, PLEASE on the lent slate and hold it at your chest. The barber reads it, nods, and writes on her own: GUEST. GOOD HAND.',
  'You hold up the lent slate: SHORTER, PLEASE. The barber reads it, wipes her own slate, and writes: HOW SHORT. You hold your fingers apart. She nods.',
  'The lent slate, held up: A CUT. The barber reads it, smiles with one side of her mouth, and pats the chair.',
];
export const LOUD_WINDOW = ['WE TALK THE WHOLE TIME', 'WE TALK THE WHOLE TIME · YOU MAY ALSO TALK', 'WE TALK THE WHOLE TIME · SLATES HELD UP WILL BE READ ALOUD', 'WE TALK THE WHOLE TIME · NEVER SIGNED'];
export const LOUD_TALK = [
  ['So I said to her, a slate is a door you close politely.', 'She did not like that. She wrote it down, though. I saw her.', 'Head down a little. There.'],
  ['Brassgate tubas, two points clear. Two. The tubas are unbearable about it.', 'My gran keeps score at the Din. She gave them a nine. She hates the tubas.', 'Chin up. No, up. That is down.'],
  ['My cousin signed the hush. We still have dinner. She writes, I talk, and the food is the same.', 'Her block took two hours to agree to the felt. In silence. Imagine.', 'Do you want the ears out or in? Out. Everybody wants them out.'],
  ['Platform nine is three minutes behind and nobody has chalked it up. Nobody chalks anything here.', 'Earlies tomorrow. I will be in bed by the Bellow, or under it.', 'Sideburns. Yes or no. I will decide.'],
  ['The petition. I signed it. My aunt signed against. We argued for an hour in that chair you are in.', 'They are not against us and we are not against them. We are the other half, and the other half is louder.', 'Nearly done. Do not move your face.'],
  ['You have been up to the wood, I can tell. People come back down with their shoulders up round their ears.', 'Up there they cut hair without a word. Twenty minutes of nothing. I would go spare.', 'Look at that. Handsome. Say thank you to the mirror.'],
];
export const LOUD_NEWS = [
  ['THE NEWS, CHALKED', 'TUBAS TWO POINTS CLEAR', 'PLATFORM NINE: LATE AGAIN', 'BAND NIGHT FRIDAY'],
  ['THIS WEEK', 'A NEW COOK AT THE LOUD TABLE', 'SHE SALTS LIKE A STATION', 'WE APPROVE'],
  ['OVERHEARD IN THIS CHAIR', 'SECRETS: NONE', 'OPINIONS: ALL OF THEM', 'HAIR: SOME'],
  ['LEAGUE', 'BRASSGATE TUBAS TOP', 'TRESTLES SECOND', 'THE BARBER: UNDECIDED'],
];
export const LOUD_HELD = [
  'You hold up the lent slate. The barber reads it out to the whole shop: "A TRIM, PLEASE. Lovely hand." The bench says good morning to you, all together.',
  'The barber reads your slate aloud, then turns it to the bench. "Look, a guest who has been up to the wood." Somebody claps. You get your trim.',
  'The barber laughs at the slate, kindly. "You can talk here, love. We never signed. But I will read it out anyway." He does, twice.',
];
export const LOUD_CUT = [
  'Twenty minutes, and the barber does not stop once: the tubas, the trestles, his aunt, your hair, his aunt\'s hair. You come out lighter by a good deal of hair and some opinions.',
  'Snip, and a story. Snip, and the end of a different story. By the time he holds up the mirror you know the names of everyone on the bench.',
  'The barber talks the whole time, which the window promised. You find you have told him where you are sleeping and what you ate. He approves of both.',
];
export const CUT_CLOSED = {
  hushed: 'Shut. The chair is under a cloth. A slate on the door: SHUT. WE WILL NOT SAY WHEN WE OPEN. EIGHT.',
  unsigned: 'Shut. Chairs up, mirror dark. A slate on the door: BACK AT NINE. GONE TO HEAR SOMETHING. WILL TELL YOU ALL ABOUT IT.',
};
