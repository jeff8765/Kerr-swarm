// story_home.js: Rowanfall (content/drums/sloe.md section 8, section 9 steps 2 and 10). The first meal at the Rowanfall
// table, where Dilys and Pim sit at the talking end; the flat 20·7 up the stair; the naming in the court on Saturday at
// five; the fourth morning and the card home. story.js decides when each starts.
import { NARR, YOURS, F, has, day, hr, lineText } from './story_kit.js';
import { CARD_FRONTS, CARD_LINES, SLATE_LINES } from './story_words.js';

// ---------------------------------------------------------------------------------------------------- the first meal
// Starts when the player sits at either end of the Rowanfall table. At the quiet end Pim comes under the drape first.
const DILYS_TALK = [
  { label: 'talk' },
  { s: 'dilys', t: 'Sit at our end. Pim cannot hold a fork and a slate at once, so we talk.' },
  { s: 'pim', t: 'I can hold a fork.' },
  { s: NARR, t: 'He holds it up to prove it, and a noodle goes over his shoulder.' },
  { s: 'dilys', t: 'That is a Din bag. Felt, and the lining is vermilion. Somebody is going up to Aud.' },
  { choice: [
    { t: 'You know Aud Brennan?', go: 'aud' },
    { t: 'What is the talking ride, on the Slate?', go: 'ride' },
  ] },
  { label: 'aud' },
  { s: 'dilys', t: 'Everybody knows Aud. My mother rakes. My father played trombone in the Din. I am what you get when they marry, and Aud came to the wedding and wrote on everybody\'s slate.' },
  { label: 'ride' },
  { s: 'dilys', t: 'Pim is four. He cannot write. In the Hollow he is in trouble for being four.' },
  { s: 'dilys', t: 'One ride. Three hours. Fifteen to eighteen. The rest of the Hollow keeps the hush.' },
  { s: 'dilys', t: 'I am not against the hush. I frame slates for a living. I am against a whole country of trees with nowhere to say look.' },
  { s: 'dilys', t: 'Eight and a half million names. One adult in twenty. We are at eight point four.' },
  { choice: [
    { t: 'Where do I sign?', go: 'sign' },
    { t: 'Who is against it?', go: 'against' },
  ] },
  { label: 'sign' },
  { s: 'dilys', t: 'You do not. Guests cannot. Do not be sorry about it; it is a good rule, and I would not want the ride carried by people who are gone on Sunday.' },
  { go: 'hear' },
  { label: 'against' },
  { s: 'dilys', t: 'Most of the High, half of my own family, and the woman with the most beautiful hand in Hush. She thinks I am a vandal.' },
  { label: 'hear' },
  { s: 'dilys', t: 'Do not sign it. Go and hear Yrsa at breakfast. Breakfast in Hush, deck 121. Find the raker with the beautiful hand.' },
  { s: 'dilys', t: 'Hear it properly, out loud if she will. Then come to the Long Slate on Saturday at three and watch us count.' },
  { s: 'pim', t: 'Mum. Mum. Is that a yew.' },
  { s: NARR, t: 'He is pointing through the gap in the drape, at the grove, at the top of his voice.' },
  { s: 'dilys', t: 'Pim, that is a yew. Pim, not so loud. Pim, all right, as loud as that.' },
  { meet: 'dilys' }, { meet: 'pim' }, { set: 'sloe.dilys' }, { thread: 'sloe-ride', start: true }, { thread: 'sloe-ride', step: 0 }, { custom: 'The talking ride' },
];
export const LUNCH_LOUD = [
  { s: NARR, t: 'The talking end. A runner down the table, cushions, a high chair, the choir board, and the noise of a hall where everyone is having the same conversation at once.' },
  { s: NARR, t: 'Across from you a woman in a framer\'s apron, chalk dust in every fold, is cutting noodles for a small boy who wants to cut them himself.' },
].concat(DILYS_TALK);
export const LUNCH_QUIET = [
  { s: NARR, t: 'The quiet end. Slates on the ledge down the middle of the table, spoons, and somewhere a lid going back on its hook.' },
  { s: NARR, t: 'Under the drape, at knee height, a small boy appears with a slate held in both hands. It is covered in one drawing. He holds it up to you, very seriously, and waits.' },
  { choice: [
    { t: 'Write on your slate: WHAT IS IT', go: 'wrote' },
    { t: 'Ask him, quietly: what is it?', go: 'said' },
    { t: 'Nod at it, gravely.', go: 'nod' },
  ] },
  { label: 'wrote' },
  { s: YOURS, t: 'WHAT IS IT' },
  { s: NARR, t: 'He reads it with a frown, because he is four and cannot read, and then turns his own slate round to show you again. It is a yew. Obviously.' },
  { custom: 'A held slate' }, { go: 'mum' },
  { label: 'said' },
  { s: NARR, t: 'Three places down a man lifts his eyes from his noodles, finds you, and holds up his slate with great kindness: SPOONS ONLY PAST THE CURTAIN. Then he goes back to his noodles. Nobody else looks.' },
  { set: 'sloe.wrongonce' }, { custom: 'A held slate' }, { go: 'mum' },
  { label: 'nod' },
  { s: NARR, t: 'He nods back, satisfied that you have understood, and starts to go.' },
  { label: 'mum' },
  { s: NARR, t: 'A hand comes through the drape after him, and then a face, a woman with close-cut hair dyed the blue of the fruit, mouthing SORRY. She points at the boy, at you, and back through the drape, eyebrows up.' },
  { choice: [
    { t: 'Go through the drape.', go: 'through' },
    { t: 'Stay at the quiet end, and finish your noodles.', go: 'stay' },
  ] },
  { label: 'stay' },
  { s: NARR, t: 'She nods, and chalks on the corner of the boy\'s slate, and he brings it back under the drape: AFTER, BY THE GROVE. D.' },
  { s: NARR, t: 'You finish your noodles in silence. They are very good, and you find you are tasting them. Outside, by the birches, the woman is waiting with the boy on her hip.' },
  { s: 'dilys', t: 'Out here we can talk. Sorry about him. He thinks the quiet end is a game where everybody lost.' },
  { go: 'talk2' },
  { label: 'through' },
  { s: NARR, t: 'The drape is three layers of felt and heavier than it looks. On the other side the noise comes up all at once, like stepping off a stair.' },
  { label: 'talk2' },
].concat(DILYS_TALK);

// ---------------------------------------------------------------------------------------------------- 20·7
export const FLAT_FIRST = [
  { s: NARR, t: 'Four decks up the stair, which is not the wood, so somebody on the landing is singing to a pram. The deck 20 terrace runs round the court, and 20·7 is a yew door with a slate name plate: GUEST.' },
  { s: NARR, t: 'One room. A window on the grove: nine birches and a yew from above, the grit round them raked in rings. A bed, a table with a slate on it, a herb shelf under a lamp, a kettle, hooks for soles.' },
  { s: NARR, t: 'Chalked on the slate: WELCOME. THE HUSH STOPS AT YOUR DOOR, AND SO DOES THE NOISE. TALK IF YOU LIKE. WE DO. THE BLOCK OFFICE.' },
  { set: 'sloe.home' }, { thread: 'sloe-lodging', step: 0 }, { thread: 'sloe-lodging', done: true },
];
// what the player may write back on the flat's slate, once
export const FLAT_REPLY = [
  { choice: [
    { t: 'Write under it: THANK YOU. SPELT, THREE NIGHTS.', go: 'a' },
    { t: 'Write under it: WE TALK TOO. QUIETLY.', go: 'b' },
    { t: 'Leave it as it is.', go: 'c' },
  ] },
  { label: 'a' }, { s: YOURS, t: 'THANK YOU. SPELT, THREE NIGHTS.' }, { set: 'sloe.wroteFlat' }, { end: true },
  { label: 'b' }, { s: YOURS, t: 'WE TALK TOO. QUIETLY.' }, { set: 'sloe.wroteFlat' }, { end: true },
  { label: 'c' }, { s: NARR, t: 'It is a nice note. You leave it.' }, { set: 'sloe.wroteFlat' },
];

// ---------------------------------------------------------------------------------------------------- the naming
const lineSaw = (g) => {
  const L = lineText(g);
  if (!L) return '';
  if (/LISTENED/.test(L)) return 'I saw your line on the Slate. I CANNOT SIGN. I LISTENED TO BOTH. Yrsa saw it too. She drew a line under it, very small, so did I.';
  if (/BOTH/.test(L)) return 'BOTH OF YOU ARE RIGHT. I read it on the way down. You are not allowed to be that fair in Sloe; it upsets the arithmetic.';
  if (/THANK/.test(L)) return 'You thanked Femke for the slate, on the Long Slate. She will have read it by now. She reads everything.';
  return 'SPELT WAS HERE, ON GUEST-RIGHT. The washers will wash it off at five. Somebody will chalk it back by six, I would bet on it.';
};
export const NAMING = [
  { s: NARR, t: 'Under the grove, in a ring round the old yew, about two hundred people on chairs and on the grit. A couple with a baby in a sloe-bloom shawl.' },
  { s: NARR, t: 'Somebody from the block office holds up a slate, and reads it aloud as well: EILIF CARUANA, FOR EILIF CARUANA, A HUNDRED AND NINETEEN.' },
  { s: NARR, t: 'Then the aunts stand: everyone in the block who has no children, up out of their chairs, whatever they are to the child. Thirty or forty of them. Dilys is among them.' },
  { s: NARR, t: 'Beside her, Pim gets down off his chair and stands too, chin up.' },
  { s: 'dilys', t: 'He stood up with the aunts. Nobody told him to.' },
  { s: NARR, t: 'The baby is carried once round the grove, past every birch, and back. A tray of biscuits cut like birch leaves goes round after it.' },
  { choice: [
    { t: 'Stand with the aunts.', go: 'stand' },
    { t: 'Stay sitting, and take a biscuit.', go: 'sit' },
  ] },
  { label: 'stand' },
  { s: NARR, t: 'You stand. A woman you have never met moves along the grit to make room, squeezes your elbow once, and lets go.' },
  { set: 'sloe.stood' }, { go: 'after' },
  { label: 'sit' },
  { s: NARR, t: 'The biscuit is very thin and tastes faintly of birch. Pim, still standing, eats his in one go.' },
  { label: 'after' },
  { s: 'dilys', t: (g) => lineSaw(g) || 'It goes to the assembly. It will lose on Booking Day. Fine. Then they will have to say no out loud, which is all I wanted.' },
  { s: 'pim', t: 'I stood up.' },
  { s: 'dilys', t: 'You did. Everybody saw.' },
  { custom: 'The aunts' }, { set: 'sloe.naming' }, { thread: 'sloe-ride', step: 5 },
];

// ---------------------------------------------------------------------------------------------------- the fourth morning
// The card: a front chosen from the block office's three, then a line offered (or none), then the player's own words.
// Kept for other drums as flags: sloe_front_<id>, sloe_card_<id> (or sloe_card_own), sloe_line_<id>, sloe_stayed or sloe_left.
export async function fourthMorning(g) {
  const Fl = F(g), S = g.story; if (!S || Fl['sloe.card']) return;
  Fl['sloe.card'] = 'writing';
  await S.scene([
    { s: NARR, t: 'The fourth morning. The lamps come up grey-green over the grove and barely reach white.' },
    { s: NARR, t: 'Under the door, a card from the block office. On the table the slate has been wiped and chalked again, in a hand you know from the lobby board: THE GLIDE IS AT NINE. SO IS BREAKFAST. NOBODY IS COUNTING.' },
  ], 'you');
  let front = 'wood', lineId = 'own', printed = '';
  if (g.ui && g.ui.choose) {
    try { front = (await g.ui.choose('The card', 'The block office keeps three fronts. Which?', CARD_FRONTS.map((c) => ({ label: c.t, value: c.id })))) || 'wood'; } catch (e) { front = 'wood'; }
    const opts = CARD_LINES.filter((c) => !c.need || c.need(Fl)).map((c) => ({ label: c.t, value: c.id }));
    opts.push({ label: 'Nothing printed. I will write it all myself.', value: 'own' });
    try { lineId = (await g.ui.choose('The card', 'On the back, a line to start you off, if you want one.', opts)) || 'own'; } catch (e) { lineId = 'own'; }
    const L = CARD_LINES.find((c) => c.id === lineId); printed = L ? L.t : '';
  }
  Fl['sloe_front_' + front] = true; Fl['sloe_card_' + lineId] = true;
  let r = null;
  if (g.ui && g.ui.cardHome) {
    const photos = g.journal && g.journal.cards ? g.journal.cards().map((c) => c.src) : [];
    try { r = await g.ui.cardHome({ photos, place: 'Sloe', day: day(g), title: 'A card home', sub: printed ? 'Printed along the top: ' + printed : 'One from every row, sent by light. Choose the front, then write.' }); } catch (e) { console.error('[sloe-story] ' + (e && e.stack ? e.stack : e)); }
  }
  const own = r && typeof r.text === 'string' ? r.text.trim().slice(0, 300) : '';
  Fl.cardText = own || printed; Fl.cardLine = printed;
  if (g.ui && r) g.ui.toast('Your card goes by light. It will be in Spelt before you are down the stair.', { kind: 'info' });
  // the player's line on the Long Slate, kept as an answer
  const lt = lineText(g), L = lt ? SLATE_LINES.find((x) => x.t === lt) : null; if (L) Fl['sloe_line_' + L.id] = true; else if (lt) Fl.sloe_line_own = true;
  Fl['sloe.card'] = true;
  if (g.journal) { g.journal.start('sloe-card'); g.journal.step('sloe-card', 0); g.journal.done('sloe-card'); }
  let stay = false;
  await S.scene([
    { s: NARR, t: 'Downstairs Carys is lifting the lids for breakfast, at both ends. The quiet end is full. The talking end has Pim in it, explaining something to a spoon.' },
    { choice: [
      { t: 'Take the glide at nine.', go: 'go' },
      { t: 'Ask Carys whether the pass could use another pair of hands.', go: 'stay' },
    ] },
    { label: 'go' },
    { s: 'carys', t: 'Nine. Have a bun for the car. Same bun both ends; do not believe the other end.' },
    { set: 'sloe_left' }, { end: true },
    { label: 'stay' },
    { s: 'carys', t: 'It could. Loud end first. Lids go back on the hooks, numbers up. Quiet end when you can do it without a sound.' },
    { set: 'sloe_stayed' }, { call: () => { stay = true; } },
  ], 'you');
  if (g.saveGame) g.saveGame();
  if (g.events) g.events.emit('story:ending', { staying: stay, card: Fl.cardText || '' });
}

// ---------------------------------------------------------------------------------------------------- sleeping
const NAMES = ['', 'Thursday', 'Friday', 'Saturday', 'The fourth morning'];
const SUBS = ['', '', 'Band night in the Din. The Pump Hall changes at six.', 'The petition closes at noon. The Long Slate at three.', 'Your three nights are done.'];
export function wakeTitle(d, h) { return [NAMES[Math.min(d, 4)] || 'Another day', d === 2 && h < 6 ? 'Five o\'clock. The Pump Hall changes at six, down in the Keel.' : SUBS[Math.min(d, 4)] || '']; }
// may the player sleep until five, for the Pump Hall?
export const wantsFive = (g) => { const Fl = F(g); return !!(Fl['sloe.hornwright'] && !Fl['sloe.bronze'] && (day(g) === 1 || (day(g) === 2 && hr(g) < 5))); };
export const carries = (g, id) => has(g, id);
