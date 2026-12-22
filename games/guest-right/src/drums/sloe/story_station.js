// story_station.js: the arrival at Station Ring Two (content/drums/sloe.md section 8, and section 9 step 1). Femke Adjei
// at the guest desk, the keeper of the ring counter, and the Slate: thirty metres of hand-chalked numbers on deck 2,
// built here (it changes at 06:30 and 18:00, so it is drawn again when its edition changes).
import { sign } from '../../world/signs.js';
import { NARR, F, has, day, byTime, cameFrom } from './story_kit.js';
import { slateEdition, slatePanels, slateRead } from './story_words.js';

const COUNTER = 'The counter keeper';

// ---------------------------------------------------------------------------------------------------- Femke
const FEMKE_SIGNIN = [
  { s: NARR, t: 'A long slate counter under the Slate. A wall of flat keys on cords behind it, a rack of lent slates, each with a small G chalked in its corner. The woman behind it has red chalk behind one ear.' },
  { t: 'Welcome to Sloe. Yes, we talk. You are hearing me do it.' },
  { s: NARR, t: 'She waits, pen up. Name, drum, nights.' },
  { choice: [
    { t: '(Lean in, and whisper) Spelt. Three nights, on guest-right.', go: 'whisper', set: 'sloe.whispered' },
    { t: 'Spelt. Three nights, on guest-right.', go: 'aloud' },
  ] },
  { label: 'whisper' },
  { t: 'You can whisper at me if you like. I will answer at a normal volume.' },
  { t: 'Eight hundred people through this desk a day and every one of them leans in like we are in a library. This is a station. It has signed nothing.' },
  { go: 'book' },
  { label: 'aloud' },
  { t: 'Spelt, three nights. At a normal volume, too. You are ahead of most of them.' },
  { label: 'book' },
  { t: (g) => { const c = cameFrom(g); return c ? 'Off the car from ' + c + '? Then you know what a station sounds like. Ours is the same, with chalk.' : 'Guests chalk SPELT so carefully. Like it might be graded. I just write it.'; } },
  { t: 'Slate, chalk, key. The slate is lent. The chalk is yours. The key is ours.' },
  { give: 'sloe-lent-slate' }, { give: 'sloe-key' },
  { call: (g) => { if (!has(g, 'sloe-chalk')) g.inv.give('sloe-chalk'); } },
  { s: NARR, t: 'A card goes on top: WHERE YOU MAY TALK: EVERYWHERE, EXCEPT THE HOLLOW, THE HUSHED HALLS AT MEALS, THE HUSHED WOODS AND ARCADES, AND THE DAY-DARK ROOMS. EVERYWHERE ELSE, AS LOUD AS YOU LIKE.' },
  { s: NARR, t: 'On the back: THE WOOD IS OPEN 07:00 TO 23:00 TO ANYONE WHO WALKS IT SILENT. THE SHORE IS FOR RESIDENTS. YOU ARE NOT A RESIDENT. YOU ARE WELCOME.' },
  { custom: 'Guest-right' }, { custom: 'The hush' }, { set: ['sloe.signed', 'signed_in'] }, { thread: 'sloe-mouthpiece', step: 0 },
  { s: NARR, t: 'She bends, and comes up with a felt bag, and weighs it in one hand.' },
  { t: 'Nkosi left this bag. He said anyone going up to the wood. You look like you are going up to the wood.' },
  { choice: [
    { t: 'What is in it?', go: 'what' },
    { t: 'Then I will take it up.', go: 'take' },
  ] },
  { label: 'what' },
  { t: 'A mouthpiece with a crack in it, and a slate. Nkosi conducts the Din, the street that plays forty horns on a Friday and never signed the hush.' },
  { t: 'The slate is for Aud Brennan. She keeps the old yews in the wood and she has not said a word in there for sixty years. You cannot send her a message. You can walk up to her.' },
  { label: 'take' },
  { give: 'sloe-felt-bag' }, { set: 'sloe.bag' },
  { s: NARR, t: 'Tucked in the bag beside something small and heavy, a slate, in a big round hand: FOR AUD BRENNAN, WOODWARDEN. SHE KNOWS THE BORE. N. BELLAMY, THE DIN.' },
  { t: 'Straight up. Rowanfall, deck twenty, flat seven. The hall there has a quiet end and a loud end. Sit where you like.' },
  { thread: 'sloe-lodging', start: true },
  { choice: [
    { t: 'Is it true half of you never speak?', go: 'hush' },
    { t: 'Up to deck twenty, then. Thank you.', go: 'bye' },
  ] },
  { label: 'hush' },
  { t: 'The hush is a few hundred woods and a lot of breakfasts. The rest of us are making felt and arguing about rent.' },
  { t: 'My block never signed anything. My sister\'s signed everything. We have Sunday lunch at mine.' },
  { label: 'bye' },
  { t: 'If you hear shouting it is the loud end of the hall. If you hear nothing it is the quiet end. Both are dinner.' },
];

const FEMKE_LINES = [
  'Eight hundred people through this desk a day and every one of them leans in like we are in a library.',
  'The hush is a few hundred woods and a lot of breakfasts. The rest of us are making felt and arguing about rent.',
  'Guests chalk SPELT so carefully. Like it might be graded.',
  'You can whisper at me if you like. I will answer at a normal volume.',
  'My block never signed anything. My sister\'s signed everything. We have Sunday lunch at mine.',
];

export const TALK_FEMKE = {
  femke: [
    { id: 'femke-signin', once: true, priority: 90, when: (g) => !F(g)['sloe.signed'], script: FEMKE_SIGNIN },
    { id: 'femke-friday', once: true, priority: 30, when: (g) => F(g)['sloe.signed'] && day(g) === 2, script: [
      { t: 'Still here. Good. Come back on Saturday, or go up and see the Long Slate. It is full on a Saturday, and it is the noisiest silent thing in the drum.' },
      { t: 'My daughter and I go up after lunch. She chalks her name very small in the corner. The washers leave it, which they are not supposed to do.' },
    ] },
    { id: 'femke-day', priority: 5, when: (g) => F(g)['sloe.signed'], script: [
      { t: (g) => byTime(g, FEMKE_LINES) },
      { choice: [
        { t: 'Did you sign the petition?', go: 'pet', need: (g) => !F(g)['sloe.askedFemke'] },
        { t: 'What is the Margin for, here?', go: 'margin', need: (g) => !F(g)['sloe.askedMargin'] },
        { t: 'Where does a person go to be loud?', go: 'loud' },
        { t: 'Nothing. Just saying hello.', end: true },
      ] },
      { end: true },
      { label: 'pet' },
      { t: 'The petition. I signed it. My mother wrote AGAINST on the Long Slate underneath my name, in red. We are fine.' },
      { set: 'sloe.askedFemke' }, { custom: 'The talking ride' }, { end: true },
      { label: 'margin' },
      { t: 'No, the Margin is not a reason to sign. It is a reason to be kind to the person who did.' },
      { t: 'Five million places nobody holds, so there is always a bed for you and a flat for a couple who are waiting. It is on the Slate, to the last one.' },
      { set: 'sloe.askedMargin' }, { custom: 'The Margin' }, { end: true },
      { label: 'loud' },
      { t: 'A felt mill at shift change. Low Pressure, down in the Keel, where the pump crews eat. The Din on a Friday. Any long tea in the High after two, where the old rakers have taken their names off and cannot stop.' },
      { thread: 'sloe-loud', start: true },
    ] },
  ],
};

// ---------------------------------------------------------------------------------------------------- the ring counter
export const COUNTER_FIRST = [
  { s: NARR, t: 'A cup of Mill broth, barely seasoned, a sticky rice ball in a twist of paper, and beside them on the slate counter a stick of chalk.' },
  { s: COUNTER, t: 'Broth, a ball, and your chalk. Free. It costs the drum about thirty hundredths a time and the drum says it is worth it.' },
  { choice: [
    { t: '(Whisper) Thank you.', go: 'w', set: 'sloe.whispered' },
    { t: 'Thank you.', go: 'a' },
  ] },
  { label: 'w' },
  { s: COUNTER, t: 'You can talk here. It\'s a station. Have a rice ball.' },
  { s: NARR, t: 'He says it at the volume of a man who sells broth on a platform, which is what he is. Nobody turns round.' },
  { go: 'x' },
  { label: 'a' },
  { s: COUNTER, t: 'There. Somebody who talks. Half of them come off the glide whispering, like the platform is a wood.' },
  { label: 'x' },
  { call: (g) => { if (!has(g, 'sloe-chalk')) g.inv.give('sloe-chalk'); } },
  { s: NARR, t: 'The broth is very nearly nothing, on purpose. The rice ball is warm. The chalk is about ten grams and smells of nothing at all.' },
  { set: 'sloe.counter' },
];
const COUNTER_AGAIN = [
  'The counter\'s slate: BROTH · FREE · BARELY SEASONED, ON PURPOSE · A STICK OF CHALK WITH EVERY CUP · TALK IF YOU LIKE, THIS IS A STATION',
  'Another cup? It is still free, and still barely seasoned. People come back for it and say they do not know why.',
  'Chalk goes quicker than you think. Write small. That is what the slate shops say and they sell chalk.',
];
export async function counter(g) {
  if (!g.story) return;
  if (!F(g)['sloe.counter']) { await g.story.scene(COUNTER_FIRST, 'you'); return; }
  await g.story.scene([{ s: COUNTER, t: byTime(g, COUNTER_AGAIN) }], 'you');
}

// ---------------------------------------------------------------------------------------------------- the Slate
// Five panels of chalk on the upper back wall, right of the departures board, over the desk and the counter; read from
// the first gallery (deck 2) or from the platform below. Its spinward end stands proud on brackets, and behind it is the
// back of the old Count board.
const PANEL_X = [6.2, 11.8, 17.4, 23.0, 28.6], PANEL_W = 5.3, PANEL_H = 2.3, PANEL_Y = 5.95, WALL_Z = 19.56;
let edNow = null;
export function buildSlate(game) {
  const f = game.world && game.world.frames ? game.world.frames.get('station') : null;
  if (!f || !game.clock) return false;
  const ed = slateEdition(game.clock.day, game.clock.hours);
  if (ed === edNow) return true;
  edNow = ed;
  const s = game.world.scope('sloe-theslate', f);
  // the slate face, one dark band 28 m long with a birch frame, and the brackets at the spinward end
  s.g.mat('slate', '#2e3438'); s.g.box(PANEL_X[0] - PANEL_W / 2 - 0.25, PANEL_Y - PANEL_H / 2 - 0.3, WALL_Z - 0.06, PANEL_X[4] + PANEL_W / 2 + 0.25, PANEL_Y + PANEL_H / 2 + 0.3, WALL_Z + 0.04);
  s.g.mat('wood', '#cfc8b4'); s.g.box(PANEL_X[0] - PANEL_W / 2 - 0.33, PANEL_Y - PANEL_H / 2 - 0.38, WALL_Z - 0.08, PANEL_X[4] + PANEL_W / 2 + 0.33, PANEL_Y - PANEL_H / 2 - 0.3, WALL_Z + 0.06);
  s.g.box(PANEL_X[0] - PANEL_W / 2 - 0.33, PANEL_Y + PANEL_H / 2 + 0.3, WALL_Z - 0.08, PANEL_X[4] + PANEL_W / 2 + 0.33, PANEL_Y + PANEL_H / 2 + 0.38, WALL_Z + 0.06);
  // the chalk ledge, and a rolling ladder parked at the anti end
  s.g.mat('wood', '#5f5044'); s.g.box(PANEL_X[0] - PANEL_W / 2, PANEL_Y - PANEL_H / 2 - 0.46, WALL_Z - 0.2, PANEL_X[4] + PANEL_W / 2, PANEL_Y - PANEL_H / 2 - 0.4, WALL_Z - 0.06);
  for (const lx of [3.2, 3.8]) s.g.box(lx - 0.03, 4.0, WALL_Z - 0.55, lx + 0.03, 7.6, WALL_Z - 0.45);
  for (let k = 0; k < 9; k++) s.g.box(3.2, 4.3 + k * 0.38, WALL_Z - 0.53, 3.8, 4.33 + k * 0.38, WALL_Z - 0.47);
  s.flush({ tier: 's' });
  const panels = slatePanels(ed);
  panels.forEach((p, k) => {
    sign(s, { kind: 'chalk', title: p[0], lines: p[1], palette: ['#2e3438', '#eceae0', '#b0463a'] }, PANEL_X[k], PANEL_Y, WALL_Z - 0.065, { face: 'z', w: PANEL_W, h: PANEL_H, board: false });
  });
  // lit from a small lamp above, never from behind
  s.light({ at: [PANEL_X[0] - 2, PANEL_Y + 1.9, WALL_Z - 0.6], to: [PANEL_X[4] + 2, PANEL_Y + 1.9, WALL_Z - 0.6], type: 'tube', color: '#f3ead6', power: 1.1, range: 4.5, radius: 0.3 });
  const read = (gm) => gm.story && gm.story.scene(slateRead(slateEdition(gm.clock.day, gm.clock.hours)).map((t) => ({ s: 'The Slate', t })), 'you');
  s.interact({ x: 17.4, y: 5.4, z: 17.6, radius: 3.2, wide: true, prompt: 'Read the Slate', onUse: (gm) => { if (gm.journal) gm.journal.custom('The Slate'); return read(gm); } });
  s.interact({ x: 6.2, y: 1.6, z: 18.7, radius: 1.6, prompt: 'Read the Slate, overhead', onUse: (gm) => { if (gm.journal) gm.journal.custom('The Slate'); return read(gm); } });
  s.interact({ x: 30.4, y: 5.2, z: 17.8, radius: 1.5, prompt: 'Look behind the end of the Slate', onUse: async (gm) => {
    if (gm.story) await gm.story.scene([
      { s: NARR, t: 'At the spinward end the slate stands a hand\'s width off the wall on iron brackets. You put your eye to the gap.' },
      { s: NARR, t: 'Behind it is another face: rows of brass figures, stopped, and a word in letters nobody has polished for five hundred years. COUNT.' },
      { s: NARR, t: 'They turned the old board to the wall when the Count came down, three years and a bit too late, and have been chalking on its back ever since.' },
    ], 'you');
    if (gm.journal) gm.journal.find('sloe-turned-board');
  } });
  s.finish();
  return true;
}
// called on the clock: draws the Slate again when it has been chalked again
export function slateTick(game) { if (edNow !== slateEdition(game.clock.day, game.clock.hours)) buildSlate(game); }
