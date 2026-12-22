// The talkhouse's words (content/drums/sloe.md, section 5, `talkhouse`, and the talking High in section 3). Every
// list has four or more. The elders here kept the hush for sixty years; now they would like to talk, and do.
import { pick } from './lots_special_kit.js';

export const HOUSE_SUBS = {
  talking: ['Talk all afternoon', 'Tea 0.15, the pot is bottomless', 'Rings of six, all welcome', 'The floor at three', 'Elders and visitors'],
  hushed: ['Kept for the talking High', 'Visitors\' talkhouse', 'Talk here, hush outside', 'Guests from the High, tea on us', 'A room for speaking'],
};

// The day's board: the design's four afternoons, by seed and day. Each has the hour the floor is taken.
export const AFTERNOONS = [
  { title: '15:00 SIXTY YEARS OF GRIT, BY ONE WHO RAKED IT', at: 15, key: 'grit' },
  { title: '15:00 WHY THE HUSH WAS RIGHT, AND WHY IT IS ENOUGH', at: 15, key: 'hush' },
  { title: '16:30 THE TALKING RIDE: FOR AND AGAINST. BRING TEA. BRING STAMINA.', at: 16.5, key: 'ride' },
  { title: '15:00 MY HUSBAND\'S SLATES, READ ALOUD, ALL OF THEM, IN ORDER', at: 15, key: 'slates' },
];
export function boardLines(seed, aft, hushed) {
  return [
    aft.title,
    'TEA 0.15, THE POT IS BOTTOMLESS, THE TALK IS NOT',
    hushed ? pick(seed, 51, ['VISITORS FROM THE TALKING HIGH: TALK HERE, NOT ON THE STAIR', 'THE HUSH RESUMES AT THE DOOR. THANK YOU.', 'GUESTS FROM THE HIGH: THE TEA IS ON THE BLOCK', 'SPEAK AS LOUD AS YOU LIKE. THE FELT IS THREE DEEP.'])
      : pick(seed, 52, ['ONE AT A TIME ON THE STORY CHAIR. EVERYWHERE ELSE, ALL AT ONCE.', 'THE BELL IS FOR THE TELLER. YOU KNOW WHO YOU ARE.', 'GRANDCHILDREN FREE. THEY MUST LISTEN TO ONE STORY.', 'THE PETITION IS AT THE COUNTER. SO IS THE CAKE.']),
  ];
}

// What the teller says when the floor is taken, by the afternoon's subject.
export const STORY = {
  grit: [
    ['Sixty years of grit, and I will tell you every pattern.', 'The rake goes so, and the grit lies so, and in the morning a child has walked across it. That is the first pattern.', 'The second is the same, after the child.'],
    ['I raked the Ring for sixty years and nobody ever said thank you aloud. They wrote it.', 'I have every slate. I have brought six.', 'I will now read all six.'],
    ['Sand is a beach thing. Grit is ours.', 'At a full g it lies flat. Up here it lies how it likes.', 'I liked it up here.'],
    ['A pattern lasts a day if you are lucky and an hour if there are children.', 'I preferred the children.', 'Do not write that down.'],
  ],
  hush: [
    ['We kept the hush for sixty years, and it was right then.', 'It was right because people needed it to sleep, and to think, and to hear the pumps.', 'And now we would like to talk. That is also right.'],
    ['The hush was a kindness that everyone agreed to.', 'We agreed to it for sixty years.', 'We have stopped agreeing to it at our age, that is all.'],
    ['I have a question for the room, and I would like it answered in silence.', 'Nobody can do it.', 'There. That is my whole argument.'],
    ['Enough is a good word. The hush was enough.', 'It is still enough, down there.', 'Up here we have earned a little more than enough.'],
  ],
  ride: [
    ['The ride is for children.', 'The ride is for children and grandmothers who never got to say look.', 'The motion is carried, by noise.'],
    ['For: a talking ride through the wood, one only, for the young. Against: the wood.', 'The wood has not been asked.', 'Somebody says the wood would not answer anyway, which is the point.'],
    ['I am for it. I am also for the hush. I contain multitudes, and tea.', 'Pass the pot.', 'Thank you. Now, the second half of my opinion.'],
    ['The petition closes at noon on Saturday.', 'There are four hundred names on it and two hundred of them are ours.', 'The other two hundred are also ours. We have long names.'],
  ],
  slates: [
    ['"NOT NOW." That is the first one. He wrote it on our wedding morning.', '"LATER." That is the second.', 'He was very funny on a slate. He was quieter out loud.'],
    ['"WHO TOOK MY CHALK." That one was always on the hook.', 'I took his chalk. Sixty years. He never found out.', 'Well. He knows now. You all heard me.'],
    ['"I LOVE YOU. PASS THE SALT." Both at once. That was him all over.', 'There are nine hundred of these.', 'We will be here until the lamps go down.'],
    ['He wrote everything. Shopping, apologies, the score at the court games.', '"SORRY ABOUT THE LID." I never found out which lid.', 'I am still looking.'],
  ],
};

// Overheard in the rings: three lines each, the talking High's own concerns.
export const RINGS = [
  ['I took my name off in the vote. Not off the hush. Off being asked.', 'You were asked very politely.', 'For sixty years. I would like to be told for a change.'],
  ['Forty years in the wood and never a word. Now look at me.', 'We are looking at you.', 'I cannot stop. It is wonderful. Pass the cake.'],
  ['At half a g my knees are twenty again.', 'Your opinions are not.', 'My opinions were never twenty. They were born old.'],
  ['Her slates are in the box by the door. I go and read them.', 'Which one today?', '"WHO TOOK MY CHALK." I laughed so loud the tea keeper came over.'],
  ['I heard a bearing go in core channel three. Thirty years ago.', 'And the meters caught it nine days later.', 'Nine days. I tell everyone. I am telling you again.'],
  ['The lifts are slow on purpose up here.', 'So we can finish a sentence between decks.', 'I have never once finished a sentence between decks.'],
  ['My grandson came up from the Din and said we were loud.', 'From the Din.', 'I have never been so proud.'],
  ['Birch syrup from the sap house, thirty-five a spoon.', 'Do not drink it neat.', 'Everybody drinks it neat.'],
  ['The ride is for children.', 'The ride is for children and grandmothers who never got to say look.', 'Look. There. I said it.'],
  ['We used to write all this down.', 'On slates. In the hall. At meals.', 'And now we say it, and it is gone, and that is lovely.'],
];

export const SLATES = ['NOT NOW', 'LATER', 'I LOVE YOU. PASS THE SALT.', 'WHO TOOK MY CHALK', 'BACK BY SIX. LID ON THE HOOK.', 'THE TEA IS STEWED. I DRANK IT ANYWAY.'];
export function slateLine(seed, k) {
  const s = SLATES[(seed + k) % SLATES.length];
  return pick(seed + k, 53, ['A slate from the box, the chalk gone grey: "' + s + '".', 'The box is full of slates handed in when the names came off. This one says "' + s + '".', 'You lift out a slate worn smooth at the corners. "' + s + '", in a hand that pressed hard.', 'Under the lid, on top: "' + s + '". Somebody has put it back carefully, face up.']);
}

export const TEA = [
  'Second pot, third ring. They are on the petition again.',
  'Fifteen hundredths and the pot is bottomless. The talk is not. I close at nine.',
  'Milk is in the jug and opinions are at every table. Help yourself to both.',
  'They have been on the ride since two. I have made eleven pots.',
  'Sit anywhere. Say anything. Somebody will disagree with you within the minute.',
];
export const TEA_SHUT = [
  'The urn is cold. The cups are upside down on the cloth, counted.',
  'The counter is shut. A slate on the urn: BACK AT TEN. KEEP TALKING.',
  'No tea at this hour. The pots are rinsed and lined up by size.',
  'Shut. The tea keeper has left the lid on the hook, as everyone does.',
];

export function bellLines(n, phase) {
  if (phase === 'story') return ['The teller stops mid-sentence and waits, very politely, for you to say something. You do not.', n + ' heads turn, and the teller says: "Thank you. Where was I." Everybody tells her.', 'The bell rings once. The teller looks at you over her glasses until you put it down.', n + ' heads turn. A grandchild giggles. The teller carries on exactly where she stopped.'];
  if (phase === 'shut') return ['The bell rings in the empty room. The felt takes it before it reaches the door.', 'Nobody turns. Nobody is here. The bell sounds very small.', 'The hand bell, once. The armchairs face each other in silence.', 'The bell rings and nothing at all happens. It is strangely satisfying.'];
  return [n + ' heads turn. Somebody says, kindly, that it is not your turn.', n + ' heads turn. Somebody says, kindly, that it is not your turn, and then tells you whose it is, at length.', n + ' heads turn, and turn back. The talk starts again, a little louder, to make up for it.', n + ' heads turn. A man in the nearest ring says it is three hours until anyone\'s turn, and offers you cake.'];
}
export const STORY_CHAIR = [
  'You sit in the story chair. Nobody looks round: the rings know it is not the hour.',
  'The story chair is deep and high-backed and faces everyone. Nobody faces it back until the hour.',
  'You sit on the dais for a moment. From here the room is a sea of rings, all talking.',
  'The chair is warm. Whoever told yesterday told for a long time.',
];
