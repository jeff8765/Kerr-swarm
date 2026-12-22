// special.answers: the words (content/drums/carillon.md, section 5 `special.answers`; sections 1, 3, 6 and 10).
// Every line a player reads in every block has at least four alternatives. Regions: peal, listening, hands, ringside
// (any other region reads as peal). Canon kept word for word: the board, the written wall's week one, the oldest
// drawer, the visitors' book, the ringside notice, the glove house's tally (week 31), listening's overheard line 42.

export const REG = (rid) => (rid === 'listening' || rid === 'hands' || rid === 'ringside' ? rid : 'peal');

// the name over the door, and the zone's small line
export const NAMES = ['ANSWER ROOM', 'THE ANSWER ROOM', 'ANSWERS KEPT', 'ANSWERS'];
export const PLATE = [['ANSWER ROOM', 'Played on request. Ask the keeper.'], ['ANSWERS KEPT', 'Every Passing. Ask at the desk.'], ['ANSWER ROOM', 'Booths free. Speak softly.'], ['ANSWER ROOM', 'Sent and answered, kept here.']];

// The answers the keeper offers (the menu). wall: the written wall's words. subs: shown while it plays. secs: how
// long it plays; pitch and param go to the choir loop (none: no sound at all, only the lamp). era: 'passing' (the
// thirty-three minutes), 'long' (the 7 h 47 min), 'thole' (an old Passing).
export const ANSWERS = [
  { id: 'one', label: 'Answer, week one', sub: 'the first thing Selkie ever sent us', era: 'passing', secs: 20, pitch: 1.12, param: 0.35, vol: 0.55,
    wall: 'Answer, week one: We hear you. You are higher than we are. Here is ours.',
    subs: ['(A pause, a breath, then many voices together, thinner than ours and very bright.)', '"We hear you."', '"You are higher than we are."', '"Here is ours." (And a song of theirs, slow, that none of us knew.)'] },
  { id: 'two', label: 'Week two, the round sung back against itself', sub: 'our own round, Sing It Back, sung back to us', era: 'passing', secs: 28, pitch: 1.0, param: 0.6, vol: 0.6,
    wall: 'Answer, week two: our round, Sing It Back, sung back to us against itself, four parts, each a bar behind the last. No words of their own. At the end, one voice: "Again?"',
    subs: ['(Our round. The first part alone, in voices a little different from ours.)', '(A bar later the second part comes in under it, then the third.)', '(Four parts at once, the same tune chasing itself round the booth.)', '(The parts drop out one by one. Then a single voice:) "Again?"'] },
  { id: 'hands', label: 'Week thirty-one, the page of drawn hands', sub: 'answered in hands: no sound at all', era: 'hands', secs: 18, pitch: 0, param: 0, vol: 0,
    wall: 'Answer, week thirty-one, to the glove choir: no sound. A page of forty drawn hands in four rows, sent by light as a picture. Read along the rows it is a round in hands, each row a bar behind.',
    subs: ['(No sound comes from the speaker. The booth lamp comes up and stays up.)', '(On the card in the booth: forty small drawn hands, four rows of ten.)', '(Read across, the first row begins a shape; the second row begins it a hand later.)', '(The last hands in every row are open, palms out, held up. Hold.)'] },
  { id: 'long', label: 'The Long Answer, last Saturday', sub: 'answer seventy-two, came in at 03:04', era: 'long', secs: 30, pitch: 0.96, param: 0.45, vol: 0.55,
    wall: 'The Long Answer, answer seventy-two: came in at 03:04 on Saturday. Seven parts, slow. At the end, their words: "Still here. Further. Keep sending."',
    subs: ['(Faint at first, under a hiss like rain on felt. Then voices, a long way off.)', '(A slow piece, part after part, each one lower than the last.)', '(Under the hiss, a round of ours comes back in it, just for a bar.)', '"Still here. Further. Keep sending."'] },
  { id: 'thole', label: 'Thole, sixty-one years ago', sub: 'the oldest drawer: the third answer', era: 'thole', secs: 14, pitch: 0.9, param: 0.2, vol: 0.22,
    wall: 'A raft called Thole. Sixty-one years ago. Three answers, then too far. The third, as the copyist wrote it: "Goodnight, goodnight." Under that: the rest was under the noise.',
    subs: ['(Almost nothing. A hiss, and somewhere under it, singing.)', '(Two words come through, or the copyist hoped they did.)', '"Goodnight, goodnight."', '(Then only the hiss, and then not even that.)'] },
];

// the keeper, by region: what they say first (an old volunteer, as often as not)
export const HELLO = {
  peal: ['Sit anywhere. Ask for anything. Week two goes out most, and comes back least, because somebody keeps taking it home.', 'The choir\'s pieces are on the shelves, theirs are in the drawers. I play both. Which?', 'Saturday mornings the whole block comes in sashes. Today you have me to yourself.', 'I sang in week two. Bass, back row. You cannot hear me on it, but I know where I am.'],
  listening: ['Speak up, dear, I have it turned up for the booths. What would you like to hear?', 'We play them louder up here. Nobody minds. Half of us cannot hear the other half.', 'I have played week two nine hundred times. I still sit down for it.', 'The written wall is for those of us whose ears have retired. The booths are for the rest.'],
  hands: [signedT('Hello. You want an answer? Sound or the wall, or both. Both is best.'), signedT('The lamps show you when it starts and when it stops. Watch the lamp.'), signedT('Every word they sent is on the wall. Sound is the half of it you can hear.'), signedT('Week thirty-one is ours. They answered the glove choir in hands. Ask for it.')],
  ringside: ['Open all night. The shift comes in at three for the Long Answer, live. The rest of the drum gets it at noon.', 'I keep the lamp-night desk. Sit down before your knees give, you look like a freight sorter.', 'We hear it first here. The bowl hates that. Which one do you want?', 'Plugs out in here, please. You will want to hear the quiet after.'],
};
function signedT(t) { return '✋ ' + t; }
export const ASK = ['Which answer?', 'Which one shall I put on?', 'Pick one. I will find you a booth.', 'Which would you like to hear?'];
export const BOOTH_UP = (n) => [
  'Booth ' + n + '. The lamp is up. Sit if you like; you will hear it from here.',
  'In booth ' + n + '. Watch the lamp.',
  'Booth ' + n + ' is free. I will put it on there. Mind the felt, it is older than me.',
  'Booth ' + n + '. When it finishes, stay put. The quiet after is part of it.',
];
// after the sound stops: the room is built for this
export const SILENCE = [
  '(The speaker stops. Nobody in the room moves. The felt takes the last of it.)',
  '(Silence. Somewhere a bench creaks and is still again.)',
  '(The booth goes quiet. In the next booth someone breathes out.)',
  '(Nothing. The lamp stays up a while, for the quiet.)',
];
// the keeper, after the silence, by era (finds thirty-three, or gap-grows)
export const AFTER = {
  passing: ['In the Passing we waited thirty-three minutes for every one of those. Sixteen and a half there, sixteen and a half back. In the dark, in the bowl.', 'Selkie was two AU off then. Light takes sixteen and a half minutes over that, so you sang, then you waited thirty-three minutes. Nobody talked.', 'Thirty-three minutes, every evening for thirty-one evenings. That is what this room is shaped like. The quiet.', 'We sang at half past seven and the answer started at three minutes past eight. Thirty-three minutes, light there and back. I timed it on my fingers.'],
  long: ['Seven hours and forty-seven minutes now, there and back. Next week it is thirteen minutes more.', 'It took seven hours forty-seven to come. It will take longer every week, and they keep answering.', 'Light there and back: seven hours and forty-seven minutes. Last week it was thirteen minutes less. Count it.', 'Thirteen minutes later every week. One day it will come in at breakfast, and then at supper.'],
  hands: ['The glove choir sent a round in hands that Friday. Six and a half hours later this came back, as a picture. They had been watching all along.', 'Answered in hands: once. The glove house has the page framed. We have the copy, and the lamp.', 'Nothing to hear, and the whole room goes quiet for it anyway. Every time.', 'The glove choir has sent nine pieces in hands since the Passing began. Once, in week thirty-one, they signed back. It is on the wall at Rounds.'],
  thole: ['Three answers, then too far. My mother sang the second one. She said the third was the saddest thing she ever heard and she did not hear most of it.', 'Sixty-one years. Thole went away faster than Selkie, and smaller. Three answers.', 'It is in the oldest drawer because nobody would throw it away, and nobody can hear it.', 'When I was small you could still hear more of it, they say. That is not true. People just wanted to.'],
};
export const HEARD = ['Answers you have heard in Carillon: ', 'Answers heard in Carillon so far: ', 'You have sat through this many answers here: ', 'Answers heard: '];

// the board by the door (finds gap-grows; the chalk under it, Sing it back)
export const BOARD = ['This week', 'Sent Friday 19:30', 'Answer due Saturday 03:17', 'The gap grows by 13 minutes a week.'];
export const BOARD_SUM = 'Selkie is going away at about 42 AU a year, and light takes about 499 seconds over an AU, so the round trip grows by 2 × 42 × 499 seconds, 11.6 hours a year: 13.4 minutes a week. Eight months after the Passing, at about 28 AU, it is 7 hours 47 minutes.';
export const BOARD_LAST = ['Below it, last week\'s card, not yet taken down: "Came in at 03:04."', 'Pinned under it: "Last week, 03:04. The week before, 02:51."', 'In the corner: "Last Saturday, 03:04. Compare."', 'Last week\'s line is crossed through but legible: "due 03:04".'];
export const BOARD_CHALK = ['Chalked under it: "Then we sing slower." Under that: "No."', 'Chalked under it: "Thirteen minutes. I can stay up thirteen more minutes."', 'Chalked under it: "Still answering. Good." Under that, in another hand: "Good."', 'Chalked under it: "Who is counting?" Under that: "The ringside shift. Every week."'];
export const RINGSIDE_NOTICE = '"The Long Answer · came in at 03:04 on Saturday. · Heard it: the lamp-night shift, eleven inn guests and a man from the Gate. · Played again at noon for the rest of you."';

// the written wall
export const WALL_HEAD = {
  peal: ['The written wall: every answer printed out, for the deaf and the hard of hearing, and for anyone who wants to read along.', 'Panels of print down the whole wall, one to an answer, a small lamp over each.', 'The words of every answer, in print you can read from the aisle. Some panels are thumbed soft at the edges.', 'Print on cream board, a panel to each answer, the oldest at the end in an older type.'],
  listening: ['The written wall, in big print. Most of the room reads it now instead of listening, and says so.', 'Large print, lamps bright. A magnifier hangs on a cord at the end.', 'Every answer printed out large. Somebody has pencilled "louder" under week one, which is the elders\' joke.', 'The words of every answer, printed for those whose ears have retired.'],
  hands: ['The written wall runs the whole length of the room. In here it is the main thing, and the booths are the extra.', 'Every answer printed out, the whole wall, lit bright and even so it can be read from anywhere.', 'Panels the length of the room, each with its lamp. When an answer plays, its lamp comes up.', 'The written wall: every word Selkie sent, and a note of what the music did, for those who read it.'],
  ringside: ['The written wall. The lamp-night shift reads it on their breaks; the panels by the bench are smudged with broth.', 'Every answer printed out. The Long Answers are pinned up the morning after, still warm from the copy house.', 'Print on cream board. The newest panel was put up at four this morning.', 'The words of every answer, printed for the deaf and the hard of hearing, and for anyone who missed it asleep.'],
};
export const WALL_PASSING = ['A card at the top of the wall: "Selkie\'s Passing. Thirty-one evenings, a piece every evening, an answer every evening, thirty-three minutes after."', 'At the head of the wall: "Selkie\'s Passing: sent from the bowl at 19:30, answered at 20:03. Thirty-one evenings."', 'The first panel is headed: "Selkie\'s Passing. What they sent, as near as we can write it."', 'Over the wall, in lamp gold: "Selkie\'s Passing. Every answer, every word."'];
export const WALL_TALLY = 'Near the end: "Answered in hands: once. A page of drawn hands, week 31." A copy of the page is pinned beside it; the glove house has the framed one.';

// the oldest drawer
export const DRAWER = 'A raft called Thole. Sixty-one years ago. Three answers, then too far.';
export const DRAWER_MORE = ['Inside, three discs in felt sleeves and a card in a careful hand. The third sleeve is marked "very faint".', 'The drawer sticks. Inside: three discs, a programme from the bowl sixty-one years ago, and a dried flower nobody has the heart to move.', 'Three sleeves, the first worn grey with handling, the third almost new. The keeper says hardly anyone asks for the third.', 'Three discs and a list of who sang, in pencil. Two of the names have been underlined since, by somebody else.'];

// the visitors' book (the count stays up for the visit)
export const BOOK = 'Came to hear it again. Cried again. Fine.';
export const BOOK_MORE = ['Above it: "Week two. Fourth time this month. My husband says that is enough. It is not."', 'Below it: "Brought my grandson. He fell asleep in booth three. Best place for it."', 'Above it: "Heard the Long Answer at three with the shift. Nobody said anything for ten minutes. I liked them all."', 'Below it: "Deaf. Read the wall, watched the lamp. Same as you, near enough."'];
export const BOOK_YOURS = [
  { label: 'Came a long way to hear this.', value: 'a' },
  { label: 'Heard it. Will tell them at home.', value: 'b' },
  { label: 'Stayed for the quiet after.', value: 'c' },
  { label: 'Sing it back.', value: 'd' },
];
export const BOOK_DONE = ['You write your line under the last one. The keeper reads it upside down and nods.', 'Your line goes in. The pen is chained to the stand, and the chain is felt-wrapped so it does not clink.', 'You write it small, the way everyone else has. The page is nearly full.', 'Written. The keeper blots it with a sheet of felt.'];

// a listener asleep in a booth
export const ASLEEP = ['Someone is asleep in booth {n}, a programme on their chest, the speaker still faintly going. Nobody wakes them.', 'In booth {n} an old man has gone to sleep sitting up. The keeper says he comes every day for week two and has heard about half of it.', 'Booth {n}: asleep, hat over the eyes. "Leave her," says the keeper. "She was up for the Long Answer."', 'Asleep in booth {n}, a cup still in one hand, lid on. The felt is very forgiving.'];

// the region's own thing
export const PEAL_SHELF = ['The block choir\'s own pieces, in boxes in the choir\'s two colours: what they sent in the Passing, week by week, every part.', 'Shelves of the choir\'s copies: "Week 7, tenor." "Week 12, all parts." A box marked "week two, ours" is empty. Somebody has taken it home again.', 'The pieces the block sent, boxed and labelled. A card: "Answer room: week two is on the shelf again. Somebody has been taking it home."', 'The choir\'s sheets for every week they sent, lent back here for keeping. The sashes on the hooks are for Saturday mornings.'];
export const LISTEN_TRUMPET = ['Ear trumpets on hooks, bronze and horn-shaped, lent free. Each has a felt cuff and a name tag for whoever had it last.', 'A rack of ear trumpets: "Lent free. Back on the hook. The big one is for week two."', 'Trumpets on hooks, the brass worn bright at the mouthpiece. A card: "Speakers turned up. Trumpets for the rest."', 'Ear trumpets and a basket of plugs side by side, which the keeper says is a joke the room makes about itself.'];
export const HANDS_LAMP = ['Every booth has a lamp over the speaker that pulses with the answer, the beat and the bar, so you can follow it with your eyes.', 'A violet lamp in each booth. When the answer plays it pulses; when it stops, the lamp holds steady for the quiet.', 'The lamp in each booth beats with the music. The card beside it: "Watch the lamp. Read the wall. Feel the bench."', 'Lamps not sound, mostly. The benches are hollow wood, so the bass comes up through them.'];
export const SHIFT_LINE = ['The lamp-night shift drifts in at three, in work clothes, plugs on cords round their necks, and takes the booths without a word.', 'A card on the desk: "Night stew next door from midnight. Bring your cup back."', 'Boots under the benches, cups on the floor. The shift sits with the speakers right down and listens anyway.', 'The desk keeps a list: "Long Answers heard live in this room: 41." Under it: "The bowl: 0."'];

// lines when shut (lamp-night, except ringside)
export const SHUT = ['Shut for the night. A card on the desk: "Open at nine. The Long Answer is played again at noon on Saturday."', 'The booths are dark, the curtains drawn. "Shut. Ringside\'s answer room keeps the lamp-night; this one sleeps."', 'Nobody at the desk. A card: "Gone to bed. Answers in the morning."', 'Dark and swept. The written wall\'s lamps are off; you can just make out week one in the light from the door.'];

// what the listeners say when spoken to (listening has line 42)
export const LISTENER = {
  peal: ['"Week two. Again. Do not tell my choir."', '"I sang in this one. Back row. You can hear me if you know."', '"Saturday morning. The whole block in sashes. You picked a quiet hour."', '"Shh. This is the bit."'],
  listening: ['"Play week two again. The one against itself." / "That\'s the fourth time tonight." / "Then it\'s the fifth."', '"Louder. No, louder. Thank you."', '"I liked Selkie. I am tired of hearing about Selkie. Both of those are true."', '"When I was twenty a raft came by and we sang to it. It answered. I remember that."'],
  hands: [signedT('Watch the lamp. There, the bar starts. There.'), signedT('I read it first and then I feel it in the bench.'), signedT('They answered us in hands. Week thirty-one. Ask her for it.'), signedT('The hearing cry at the music. We cry at the wall. Same thing.')],
  ringside: ['"I have heard Selkie answer more times than the bowl has. It comes in at three. I am up."', '"Night shift. I hear it live and sleep through noon."', '"I heard last night\'s answer at the broth hatch." / "Tell the bowl. They will hate that."', '"Choirs I can take or leave. This, I stay for."'],
};

// the group bench: Saturday noon (everywhere), and ringside's 03:17 live
export const NOON = ['Saturday noon: the Long Answer played again for the rest of you. The bench is full and the booths are empty.', 'Noon, Saturday. "Played again at noon for the rest of you." The whole bench leans forward.', 'The keeper puts the Long Answer on the big speakers, as every Saturday at noon.', 'Noon. Last night\'s answer, again, for the people who sleep at night.'];
export const LIVE = ['03:17. The lamp over the bench comes up. It is in.', 'Seventeen past three. The shift goes quiet. Here it comes.', '03:17 on the clock over the desk. The hiss first, then the voices.', 'Seventeen past three, to the minute. Somebody at the back puts down a cup very slowly.'];
export const LIVE_WAIT = ['You sit with the shift. Nobody talks. The clock over the desk goes round.', 'You wait with the lamp-night shift. Somebody hands you a lidded cup without looking.', 'The shift makes room on the bench. You wait.', 'You wait. The keeper turns the bench lamp down to nothing, for the start.'];
export const SIT = ['You sit in the booth. The felt shuts out the room; the speaker in front of you is quiet. You stay for a while.', 'The bench is worn smooth. With the curtain half drawn, the room is gone.', 'You sit and listen to the felt. It is not quite silence; it is the room holding its breath.', 'You sit for a while in the booth. When you come out, the room sounds very loud.'];
export const GROUP_SIT = ['You sit on the long bench at the end, facing the big speakers. Nobody is playing anything. It is still a good bench.', 'The group bench, long enough for a choir. Somebody has left a programme on it from last Saturday.', 'You sit at the far end. From here the booths are a row of lamps and the written wall a row of lamps.', 'The long bench. A brass plate on its back: "For playing to a group. Hush, the group."'];
