// story_aud.js: Aud Brennan, woodwarden (content/drums/sloe.md section 9, steps 3, 7 and 8). In the wood she speaks only
// by slate; in the Din's second lock on Friday night, by slate; at home in Old Rakes on Saturday she talks all morning.
// The wood and the lock are the landmark builders' (their spots call game.story.talk('aud')); her flat is staged here.
import { NARR, YOURS, AUDS, F, has, day, byTime, beenNames } from './story_kit.js';

const inWood = (g) => !!(g.player && g.player.frame && g.player.frame.id === 'hollow') || /^sloe-wood/.test((g.zone && g.zone.place) || '');
const inDin = (g) => /^sloe-horns/.test((g.zone && g.zone.place) || '') || !!(g.regions && g.regions.ofFrame && g.player && g.player.frame && g.regions.ofFrame(g.player.frame.id) === 'sloe-horns');

// ---------------------------------------------------------------------------------------------------- the wood
const AUD_BAG = [
  { s: NARR, t: 'Among the yews, in a ring of raked grit, a tall old woman in a lichen-green coat is raking needles back toward a trunk. She does not look round. She has heard you coming for some time.' },
  { choice: [
    { t: 'Say it: Aud Brennan? I have a bag for you.', go: 'spoke' },
    { t: 'Hold out the felt bag.', go: 'held' },
    { t: 'Write on your slate: FROM NKOSI. FOR YOU.', go: 'wrote', need: (g) => has(g, 'sloe-lent-slate') },
  ] },
  { label: 'spoke' },
  { s: NARR, t: 'Your voice goes out between the trunks a great deal further than you meant it to.' },
  { s: NARR, t: 'She straightens, unhooks the slate on its birch cord, and writes without hurrying.' },
  { s: AUDS, t: 'WHISPERING IS TALKING. SO IS THAT.' },
  { s: NARR, t: 'She wipes it with the heel of her hand and writes again, smaller, and turns it so you can see her mouth not quite smiling.' },
  { s: AUDS, t: 'NOBODY HEARD BUT ME. AND THE FAR BANK, IN TEN SECONDS.' },
  { set: 'sloe.wrongonce' }, { go: 'give' },
  { label: 'held' },
  { s: NARR, t: 'She looks at the bag, and then at you, and nods once, as if you had said something sensible.' },
  { go: 'give' },
  { label: 'wrote' },
  { s: YOURS, t: 'FROM NKOSI. FOR YOU.' },
  { s: NARR, t: 'She reads it and looks at your capitals for a moment longer than she needs to. They are not bad capitals.' },
  { label: 'give' },
  { take: 'sloe-felt-bag' },
  { s: NARR, t: 'She reads Nkosi\'s slate twice. Then she takes out the mouthpiece and turns it in her long fingers, up into what light comes down through the yews, and runs a thumbnail along the crack.' },
  { s: AUDS, t: 'NKOSI STILL HOLDS THE BELL TOO HIGH. TELL HIM I SAID.' },
  { s: NARR, t: 'She wipes the slate on her sleeve and writes again, slowly, in a small square hand, and checks it against the mouthpiece twice.' },
  { s: AUDS, t: 'BORE 9.2 · CUP 41 · THROAT 8.6 · BRONZE, NOT BRASS · TURN IT SLOW' },
  { s: NARR, t: 'She hands you that slate, and the cracked mouthpiece with it, in a twist of felt cut from the bag.' },
  { give: 'sloe-bore-slate' }, { give: 'sloe-cracked-mouthpiece' },
  { s: NARR, t: 'Then she takes another slate out of a deep pocket, writes one word on it, holds it up long enough for you to be sure, and walks off between the yews without looking back.' },
  { s: AUDS, t: 'LISTEN' },
  { s: NARR, t: 'Her footsteps on the bark, and then not.' },
  { meet: 'aud' }, { set: 'sloe.aud' }, { thread: 'sloe-mouthpiece', step: 1 }, { custom: 'A held slate' },
];
export const AUD_WOOD = ['THE YEWS WERE HERE BEFORE ME. I ONLY KEEP THEM.', 'NEEDLES FALL ANTI. EVERYTHING DOES. RAKE UPHILL.', 'LISTEN'];

// ---------------------------------------------------------------------------------------------------- the second lock, Friday night
const AUD_LOCK = [
  { s: NARR, t: 'In the second lock, the third door open a hand\'s width: a white-haired woman with ear wool in both ears and a slate on a birch cord. The Din comes through the gap like weather.' },
  { s: NARR, t: (g) => (F(g)['sloe.mouthpiece'] ? 'She has been here since before ten. She does not say how long. She writes, and holds it up a long time, so you can be sure.' : 'The buzz of the cracked cup is still in the air. She writes, and holds it up.') },
  { s: AUDS, t: (g) => (F(g)['sloe.mouthpiece'] ? 'BETTER' : 'IT BUZZED. IT HAS BUZZED FOR A YEAR. NEXT FRIDAY, THEN.') },
  { s: NARR, t: 'Then she wipes it, writes again, and gives you the slate.' },
  { s: AUDS, t: 'SATURDAY. TEN. OLD RAKES, 352·9. COME AND BE TALKED AT.' },
  { give: 'sloe-invite-slate' }, { set: 'sloe.invited' }, { meet: 'aud' },
  { s: NARR, t: 'She turns back to the gap in the door, and the street, and the horns.' },
];

export const TALK_AUD = {
  aud: [
    { id: 'aud-bag', priority: 80, when: (g) => has(g, 'sloe-felt-bag') && !F(g)['sloe.aud'] && !inDin(g), script: AUD_BAG },
    { id: 'aud-lock', priority: 70, when: (g) => inDin(g) && F(g)['sloe.bellow'] && !F(g)['sloe.invited'], script: AUD_LOCK },
    { id: 'aud-lock-wait', priority: 60, when: (g) => inDin(g) && !F(g)['sloe.bellow'], script: [
      { s: NARR, t: 'She is standing where the third door opens, a hand\'s width of the Din coming through. She sees you, and writes.' },
      { s: AUDS, t: (g) => (day(g) === 2 && g.clock.hours < 22 ? 'AT TEN. HOLD ON TO SOMETHING.' : 'LISTEN') },
    ] },
    { id: 'aud-lock-after', priority: 50, when: (g) => inDin(g), script: [
      { s: AUDS, t: (g) => (F(g)['sloe.mouthpiece'] ? 'BETTER. STILL BETTER.' : 'NEXT FRIDAY.') },
    ] },
    { id: 'aud-wood', priority: 20, when: (g) => inWood(g), script: [
      { s: NARR, t: 'She stops raking long enough to write.' },
      { s: AUDS, t: (g) => byTime(g, AUD_WOOD) },
    ] },
    { id: 'aud-any', priority: 1, script: [{ s: AUDS, t: 'LISTEN' }] },
  ],
};

// ---------------------------------------------------------------------------------------------------- at home, Saturday
// Staged by story.js from the lobby of Old Rakes (54:0:3): "Knock at 352·9".
const asked = (k) => (g) => !F(g)['sloe.aud.' + k];
export const AUD_FLAT = [
  { s: NARR, t: 'Deck 352, half a g. Pale birch, polished rails both sides of the avenue, doors left open in the morning. Outside 352·9, a lemon in a bowl, and a slate on a hook that says NOT NOW in chalk gone grey, from thirty years ago.' },
  { s: NARR, t: 'You knock. A voice inside, the first time you have heard it:' },
  { s: 'aud', t: 'Come in. Sit. No, that chair has opinions. The other.' },
  { s: NARR, t: 'It is slow and full, every word finished, the last of each sentence set down like a slate on a table. There is a great deal of it.' },
  { s: 'aud', t: 'Here I talk all morning. That is the bargain: I am silent where it is worth it and I chatter everywhere else.' },
  { s: 'aud', t: (g) => { const b = beenNames(g); return b.length ? 'You have come by way of ' + b[b.length - 1] + '. Is it loud there? Tell me it is loud. Everywhere is loud to me after the wood, and I like it.' : 'Is Sloe the first drum you have stopped in? Then everywhere will sound loud to you for a week, and then it will not.'; } },
  { label: 'menu' },
  { choice: [
    { t: 'Why the wood, after twelve years in the Din?', go: 'din', need: asked('din') },
    { t: 'What do you think of the talking ride?', go: 'ride', need: asked('ride') },
    { t: 'Is the hush the point of Sloe?', go: 'point', need: asked('point') },
    { t: 'Did Nkosi know you were in the lock?', go: 'lock', need: (g) => asked('lock')(g) && F(g)['sloe.invited'] },
    { t: 'I should let you have your rest day.', go: 'bye' },
  ] },
  { label: 'din' },
  { s: 'aud', t: 'I turned brass in the Din for twelve years. Then I wanted to hear what I had been drowning, so I went up to the wood.' },
  { s: 'aud', t: 'Sixty years without a word in the wood and I have never once been bored. People think silence is empty. It is the fullest thing there is.' },
  { set: 'sloe.aud.din' }, { go: 'menu' },
  { label: 'ride' },
  { s: 'aud', t: 'The ride. I would vote to keep the Hollow silent and I would do it with my whole heart, and I would not take a child\'s afternoon to win.' },
  { s: 'aud', t: 'Dilys is right that a four-year-old cannot write. Yrsa is right that a voice on the lake carries to the far bank. They are both right, which is what an argument is.' },
  { set: ['sloe.aud.ride', 'sloe.audRide'] }, { go: 'menu' },
  { label: 'point' },
  { s: 'aud', t: 'Everyone thinks we are a drum of monks. Go to a felt mill at shift change. Go to Low Pressure. Then tell me about our silence.' },
  { s: 'aud', t: 'The Din is not the opposite of the wood. It is the same people deciding what to listen to.' },
  { set: 'sloe.aud.point' }, { thread: 'sloe-loud', start: true }, { go: 'menu' },
  { label: 'lock' },
  { s: 'aud', t: 'Nkosi knows I come to the Din. He keeps the second lock clear for me. We have never discussed it.' },
  { s: 'aud', t: 'Thirty-one years. If either of us mentioned it, one of us would have to stop.' },
  { set: 'sloe.aud.lock' }, { go: 'menu' },
  { label: 'bye' },
  { s: 'aud', t: (g) => (F(g)['sloe.bronze'] ? 'Goran says the bush is good? Of course it is. Four hundred years in a pump teaches bronze to behave.' : 'Bronze, not brass. Somebody will find some. Somebody always goes down to Goran in the end.') },
  { s: 'aud', t: 'Go up to the Long Slate at three. Watch them count. Do not sign anything; you cannot, and it would be rude to try.' },
  { set: 'sloe.flat' }, { meet: 'aud' },
  { thread: 'sloe-mouthpiece', step: 8 }, { thread: 'sloe-mouthpiece', done: true },
  { thread: 'sloe-ride', start: true }, { thread: 'sloe-ride', step: 3 },
];
// later on Saturday, a second knock
export const AUD_FLAT_AGAIN = [
  { s: 'aud', t: 'Back again. Sit. Not that one.' },
  { s: 'aud', t: 'Everyone thinks we are a drum of monks. I have been talking since you left, to the lemon tree. It has fourteen lemons and I have named every one of them out loud.' },
];
