// story_hush.js: the case against, and the count (content/drums/sloe.md section 9, steps 6 and 9). Yrsa Salonen at
// breakfast in Hush, by slate, then out loud behind two felt doors; and on Saturday at three, the Long Slate, where Dilys
// and Yrsa write at opposite ends of the Counts. Their spots are the landmark builders'; the count is a scene story.js runs.
import { NARR, YOURS, YRSAS, F, has, hr, byTime } from './story_kit.js';

const zp = (g) => (g.zone && g.zone.place) || '';
const inHall = (g) => zp(g) === 'sloe-hush-hall';
const inTalkroom = (g) => zp(g) === 'sloe-hush-talkroom';
const inHush = (g) => /^sloe-hush/.test(zp(g));
const onSlate = (g) => /^sloe-slate/.test(zp(g)) || !!(g.player && g.player.frame && g.player.frame.id === 'sloe-slate');
const DILYS_SLATE = "Dilys's slate";

// ---------------------------------------------------------------------------------------------------- Yrsa
const YRSA_HALL = [
  { s: NARR, t: 'A long pale woman with a white-blonde braid sits down across the table from you, grit dust on her smock to the elbow. She has been raking since six. She props a slate against her bowl, in a birch frame she plainly made herself, and writes in the most beautiful hand you have ever seen.' },
  { s: YRSAS, t: (g) => (F(g)['sloe.dilys'] ? 'YOU ARE THE ONE WITH DILYS\'S QUESTIONS. EAT FIRST.' : 'YOU ARE THE WANDERER. EAT FIRST.') },
  { choice: [
    { t: 'Write on your slate: YES. AND AFTER?', go: 'yes', need: (g) => has(g, 'sloe-lent-slate') },
    { t: 'Nod, and eat.', go: 'eat' },
    { t: 'Whisper: yes.', go: 'said' },
  ] },
  { label: 'said' },
  { s: NARR, t: 'The spoons nearest you stop. Heads do not turn, quite. Yrsa closes her eyes for a moment, the way you would at a dropped plate, and writes.' },
  { s: YRSAS, t: 'TALKROOM AFTER. I WILL SAY IT ALL OUT LOUD. I PROMISE.' },
  { s: NARR, t: 'The spoons start again.' },
  { set: 'sloe.wrongonce' }, { go: 'x' },
  { label: 'yes' },
  { s: YOURS, t: 'YES. AND AFTER?' },
  { s: YRSAS, t: 'TALKROOM AFTER. I WILL SAY IT ALL OUT LOUD. I PROMISE.' },
  { go: 'x' },
  { label: 'eat' },
  { s: NARR, t: 'You eat. The jook is very good. She watches you look for the chili crisp, and writes.' },
  { s: YRSAS, t: 'THE CRISP IS ON YOUR LEFT. HE WILL ASK.' },
  { s: NARR, t: 'She tips her head at a boy two places down, who is already chalking something.' },
  { s: YRSAS, t: 'TALKROOM AFTER. I WILL SAY IT ALL OUT LOUD. I PROMISE.' },
  { label: 'x' },
  { meet: 'yrsa' }, { set: 'sloe.yrsaHall' }, { thread: 'sloe-ride', start: true }, { thread: 'sloe-ride', step: 1 }, { custom: 'A held slate' },
];
const YRSA_ROOM = [
  { s: NARR, t: 'Two felt doors with a small lock between. She shuts the first, then the second, turns round, and speaks. Her voice is soft and exact, every word set down on its own, like someone who writes more than she says.' },
  { s: 'yrsa', t: 'There. Doors shut. I am not a monk; I am a raker, and I talk all evening.' },
  { s: 'yrsa', t: 'The wood is the only place in the drum where two hundred million people agreed on something without a word. A third of it never signed anything else.' },
  { s: 'yrsa', t: 'Sound on that lake runs straight to the far bank. Three kilometres of water and air. One talking ride is a talking Hollow, at three in the afternoon, every afternoon.' },
  { choice: [
    { t: 'But Pim is four.', go: 'pim' },
    { t: 'A third of the drum signed nothing. Why should the wood be silent for them?', go: 'third' },
    { t: 'Dilys says you think she is a vandal.', go: 'vandal' },
  ] },
  { label: 'pim' },
  { s: 'yrsa', t: 'Dilys is right about Pim. I know Pim. I would carry him to the talk hut myself.' },
  { s: 'yrsa', t: 'There are eighteen talk huts in that wood. They are not enough. Build more, not louder.' },
  { go: 'end' },
  { label: 'third' },
  { s: 'yrsa', t: 'The figures say a third of the drum signed nothing. Fine. The wood is not the third\'s or the other two thirds\'. It is everyone\'s or no one\'s.' },
  { go: 'end' },
  { label: 'vandal' },
  { s: 'yrsa', t: 'I wrote it once, on the Long Slate, in red. I was wrong, and I rubbed it out myself before the washers came. She frames the slates I write on. Every one.' },
  { label: 'end' },
  { s: 'yrsa', t: 'Every visitor thinks we are the drum. Go to the Din. Go to a felt mill. We are a few woods and some breakfasts, and we would like to keep them.' },
  { s: 'yrsa', t: 'I rake a different pattern every morning. Nobody asks to see it. It is still there.' },
  { choice: [
    { t: 'Could I see this morning\'s?', go: 'see' },
    { t: 'Thank you for saying it out loud.', go: 'thanks' },
  ] },
  { label: 'see' },
  { s: 'yrsa', t: 'Nobody has asked that in four years.' },
  { s: 'yrsa', t: 'Round the yew outside the hall\'s spinward door. Circles, then one line straight through them, then circles again. Do not tell me what you think of it. Write it on the Long Slate on Saturday, if you must.' },
  { set: 'sloe.pattern' }, { go: 'done' },
  { label: 'thanks' },
  { s: 'yrsa', t: 'Out loud is easy. It is the writing down that costs.' },
  { label: 'done' },
  { set: 'sloe.yrsa' }, { meet: 'yrsa' }, { thread: 'sloe-ride', start: true }, { thread: 'sloe-ride', step: 1 }, { thread: 'sloe-ride', step: 2 },
];
const YRSA_HUSHED = ['RAKING AGAIN AT NINE TONIGHT. KEEP TO THE BARK.', 'SMALLER CIRCLES. THE YEW IS NOT IN A HURRY.', 'NOT HERE. TALKROOM.'];
const YRSA_ALOUD = [
  'Out here I can talk. I warned you: all evening.',
  'Dilys is right about Pim. I keep saying so. She keeps not listening, out loud.',
  'The ride will go to the assembly and lose, and I will be sorry for her, and glad.',
];
export const TALK_YRSA = {
  yrsa: [
    { id: 'yrsa-room', priority: 80, when: (g) => (inTalkroom(g) || (inHush(g) && !inHall(g) && !/wood|arcade/.test(zp(g)))) && (F(g)['sloe.yrsaHall'] || F(g)['sloe.breakfast']) && !F(g)['sloe.yrsa'], script: YRSA_ROOM },
    { id: 'yrsa-hall', priority: 70, when: (g) => inHall(g) && !F(g)['sloe.yrsaHall'] && !F(g)['sloe.yrsa'], script: YRSA_HALL },
    { id: 'yrsa-slate', priority: 60, when: (g) => onSlate(g), script: [
      { s: YRSAS, t: (g) => (F(g)['sloe.count'] ? 'IF IT GOES TO BOOKING DAY I WILL VOTE AGAINST. I WILL BRING HIM A SLATE ANYWAY.' : 'AT THREE. THEY CHALK IT AT THREE.') },
    ] },
    { id: 'yrsa-hushed', priority: 20, when: (g) => inHush(g) && !inTalkroom(g), script: [{ s: YRSAS, t: (g) => byTime(g, YRSA_HUSHED) }] },
    { id: 'yrsa-any', priority: 1, script: [{ s: 'yrsa', t: (g) => byTime(g, YRSA_ALOUD) }] },
  ],
};

// ---------------------------------------------------------------------------------------------------- Dilys and Pim
// Dilys is in the story at the Rowanfall table (story_home.js), at the Counts on Saturday, and at the naming. Pim talks.
export const TALK_DILYS = {
  dilys: [
    { id: 'dilys-slate', priority: 60, when: (g) => onSlate(g), script: [
      { s: DILYS_SLATE, t: (g) => (F(g)['sloe.count'] ? 'IT WILL LOSE ON BOOKING DAY. THEN WE WILL KNOW BY HOW MUCH.' : 'AT THREE. COME AND STAND AT OUR END.') },
      { s: NARR, t: 'Pim, on her shoulders, holds up his own slate too. It is a drawing of a yew, again.' },
    ] },
    { id: 'dilys-any', priority: 1, script: [
      { s: 'dilys', t: (g) => byTime(g, ['Sloe is not a quiet drum. It is a drum with a quiet place in it, and the place has grown.', 'If it goes to the assembly it will lose on Booking Day. Fine. Then they will have to say no out loud, which is all I wanted.', 'Pim, that is a yew. Pim, not so loud. Pim, all right, as loud as that.']) },
    ] },
  ],
  pim: [
    { id: 'pim-any', priority: 1, script: [{ s: 'pim', t: (g) => byTime(g, ['Is that a yew.', 'I can hold a fork.', 'Mum says the wood is for being quiet in. I am quiet in it. Mostly.']) }] },
  ],
};

// ---------------------------------------------------------------------------------------------------- the count, Saturday at three
export const COUNT = [
  { s: NARR, t: (g) => (F(g)['sloe.counts'] ? 'The counters swing down from the Counts in the washers\' chairs, cloths over their shoulders. Nobody on the terrace says a word: the Tenth is in the Hollow\'s air.' : 'The Counts were chalked at three, the last figures three metres tall, and the terrace is still full of people reading them. Nobody says a word: the Tenth is in the Hollow\'s air.') },
  { s: NARR, t: 'TALKING RIDE · FOR 8,611,240 · AGAINST 8,603,977 · NEEDED 8,500,000 · IT GOES TO THE ASSEMBLY, WITH ITS ANSWER' },
  { s: NARR, t: 'Seven thousand two hundred and sixty-three in it. A thousand people read it at once, and the sound of a thousand people reading is a sort of breath.' },
  { s: NARR, t: 'At one end of the Counts, Dilys, with Pim on her shoulders. At the other, Yrsa, in her raker\'s smock. Both writing.' },
  { s: DILYS_SLATE, t: 'IT WILL LOSE ON BOOKING DAY. THEN WE WILL KNOW BY HOW MUCH.' },
  { s: YRSAS, t: 'IF IT GOES TO BOOKING DAY I WILL VOTE AGAINST. I WILL BRING HIM A SLATE ANYWAY.' },
  { s: NARR, t: 'Pim reads neither, and claps, once, loudly. Two thousand eyes go to him. He claps again, much more quietly, and is forgiven by all of them.' },
  { s: NARR, t: (g) => (F(g)['sloe.slate'] ? 'Your own line is up there somewhere along the face, among thirty thousand others.' : 'Along the foot of the face the bound lanes hang from the top, a rope every six metres. Anyone may chalk one line.') },
  { set: 'sloe.count' }, { thread: 'sloe-ride', start: true }, { thread: 'sloe-ride', step: 4 }, { custom: 'The talking ride' },
];
export const countReady = (g) => onSlate(g) && g.clock && g.clock.day === 3 && hr(g) >= 15 && !F(g)['sloe.count'];
