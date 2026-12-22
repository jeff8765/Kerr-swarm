// Carillon's ear room (room.ears), a block room and commons like the clinic: hearing measured, plugs moulded and fitted
// free, ear trumpets lent (content/drums/carillon.md, section 5). A booth with a felt door, a chair and a headset; a bench
// of plug moulds; a shelf of lent trumpets; a chart of who hears what. Use: have your hearing measured (rising reed tones
// in the booth, then the nurse's verdict), be fitted for plugs (ear-plugs), borrow a trumpet (Lent things come back), read
// the chart. By region: listening rooms measure on Mondays and keep the most trumpets; peal rooms fit children before the
// bells; felt rooms whisper; ringside rooms keep the shift's hearing book; lending rooms have a toy trumpet for children.
import { registerLot, say } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, windowBed } from '../../places/lots_shops_food_kit.js';
import { C, FELTS, where, palOf, pickBy, fullName, givenOf, hourOf, within, spanWords, custom, give, hasItem, persist, tally, signed, speaker, meter, sfxAt, hornAt } from './lots_shops_kit.js';
import { feltPanels, feltPanelsBack, runner, cShell } from './lots_shops_parts.js';

const HOURS = { ringside: [7, 19], listening: [8, 16] }, HOURS0 = [9, 17];
const NURSE = [
  ['Moulded to you, free. Bring them back when they stop fitting.'],
  ['A tone is the same note in any air. Only pipes change. So the booth tells the truth even here.'],
  ['At twenty you hear to eighteen thousand cycles. At a hundred, to six thousand, mostly. Most of the drum is somewhere between.'],
  ['The bells are why this room exists. The choirs are why it is busy.'],
];
const REGION = {
  peal: ['Children are fitted before their first Thursday. They hate the plugs for a week and then will not take them out.', 'A ringer of forty years came in today and heard better than me. It is the gloves, he says.', 'Thursday evenings we get the neighbours who voted against the bells. They want plugs and a chat.'],
  felt: ['(quietly) We speak softly in here. The street outside is softer still.', '(quietly) Half my plugs go to people who sleep in the day. The other half go to their neighbours.', '(quietly) The felt in the booth is three layers. You will hear yourself swallow.'],
  ringside: ['The shift book: every worker\'s hearing, once a quarter. The gantry is loud and the bells are louder.', 'Plugs on cords for the shift. The cords are coloured by gantry so they come back to the right nail.', 'They come in at seven with the night still in their ears.'],
  lending: ['The children borrow the toy trumpet and shout into it. It is a good test. Of me.', 'Plugs for the spinball court on league nights. You would think it was the bells.', 'A trumpet goes out with every grandparent who comes to a naming.'],
  listening: ['Mondays are for measuring. Today I fit plugs and lend trumpets, and I will measure you anyway since you are here.', 'Most of my trumpets are out. The elders take them to the choir bowl on Gap evenings.', 'They hear the low bells best. The tenor is everyone\'s favourite up here.'],
  hands: [signed('Plugs for the hearing in the family. Most of us here feel the bells through the floor and like it.')],
};
const RESULT = ['Good. Younger than you look.', 'Good. A little down at the top, the way everyone is. Younger than you look.', 'Good. You stopped at the right place. Younger than you look.'];

async function buildEars(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'room.ears', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'listening'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1) * 0.8;
  const hours = HOURS[rid] || HOURS0, open = () => within(hourOf(game), hours), openNow = open();
  const soft = rid === 'felt', felts = FELTS[rid] || FELTS.listening, cols = r.shuffle(felts.slice());
  const K = soft ? 2800 : 3400, bright = soft ? 0.65 : 1;
  const SH = cShell(shell, s, F, lot, pal, rid, { emblem: 'flute', doorLx: doorSide * (iw - 1.4), frieze: null, awningOn: false,
    glow: { sky: openNow ? '#f6f2ea' : '#c0bab0', ground: '#a8a090', power: (openNow ? 0.32 : 0.1) * bright } });
  const doorLx = SH.doorLx, clip = SH.clip, nurse = speaker(fullName(lot.seed, 'nurse').split(' ')[0], rid);
  await tick();

  // ---- the windows: a row of trumpets on stands and a card ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: cols[0], cloth: C.cream });
    F.draw(s, 'detail', (g) => { const n = Math.max(1, Math.floor((l1 - l0) / 0.7)); for (let i = 0; i < n; i++) trumpetL(g, l0 + 0.35 + i * (l1 - l0 - 0.7) / Math.max(1, n - 1), y, 0.5, i % 2 ? C.bronze : C.pewter, 0.8); });
  }
  await tick();

  // ---- the booth: a felt box in a back corner with a felt door, a chair and a headset ----
  const bw = Math.min(2.2, iw * 0.55), bd = 1.9, bx0 = bs > 0 ? iw - bw : -iw, bx1 = bx0 + bw, bq0 = bq - bd, bh = 2.3, doorW = 0.8;
  const dx0 = bs > 0 ? bx0 + 0.2 : bx1 - 0.2 - doorW, dx1 = dx0 + doorW;
  F.draw(s, 'structure', (g) => {
    g.mat('felt', soft ? C.charcoal : cols[1]);
    g.box(bx0, 0, bq0, dx0, bh, bq0 + 0.12, { bevel: 0.02 }); g.box(dx1, 0, bq0, bx1, bh, bq0 + 0.12, { bevel: 0.02 });
    g.box(dx0, 2.05, bq0, dx1, bh, bq0 + 0.12);
    const sx = bs > 0 ? bx0 : bx1 - 0.12; g.box(sx, 0, bq0, sx + 0.12, bh, bq, { bevel: 0.02 });
    g.mat('wood', C.brown); g.box(bx0 - 0.02, bh, bq0 - 0.02, bx1, bh + 0.06, bq, { faces: 'yYzxX' });
    // the felt door, open against the booth's front
    g.mat('felt', cols[2]); const hx = bs > 0 ? dx0 : dx1, ox = bs > 0 ? -1 : 1; g.box(Math.min(hx, hx + ox * 0.08), 0.02, bq0 - doorW + 0.02, Math.max(hx, hx + ox * 0.08), 2.02, bq0, { bevel: 0.015 });
    g.mat('cast', C.bronze); g.cyl(hx + ox * 0.1, 1.0, bq0 - doorW + 0.12, 0.018, 0.08, { segs: 6 });
    // a lamp over the door: lit when the booth is in use
    g.mat('diffuser', openNow ? '#e8c860' : '#6a6050', { emissive: openNow ? 1.4 : 0 }); g.box((dx0 + dx1) / 2 - 0.12, bh - 0.18, bq0 - 0.03, (dx0 + dx1) / 2 + 0.12, bh - 0.08, bq0, { faces: 'zZxXyY' });
  });
  F.solid(s, bx0, 0, bq0, dx0, bh, bq0 + 0.12); F.solid(s, dx1, 0, bq0, bx1, bh, bq0 + 0.12);
  const chx = (bx0 + bx1) / 2 + (bs > 0 ? 0.2 : -0.2), chq = bq - 0.7;
  F.prop(s, 'chair', chx, 0, chq, Math.PI, { wood: C.brown });
  F.draw(s, 'detail', (g) => {
    g.mat('wood', C.ash); g.box(chx - 0.3, 0.7, bq - 0.32, chx + 0.3, 0.74, bq - 0.05, { bevel: 0.005 });
    g.mat('plain', '#2a2826'); g.tube([[chx - 0.08, 0.76, bq - 0.18], [chx, 0.86, bq - 0.18], [chx + 0.08, 0.76, bq - 0.18]], 0.008, { segs: 4, caps: false }); g.cyl(chx - 0.09, 0.74, bq - 0.18, 0.035, 0.03, { segs: 8 }); g.cyl(chx + 0.09, 0.74, bq - 0.18, 0.035, 0.03, { segs: 8 });
    g.mat('cast', C.pewter); g.box(chx + 0.15, 0.74, bq - 0.28, chx + 0.28, 0.82, bq - 0.12); g.mat('diffuser', '#c86040', { emissive: 1 }); g.cyl(chx + 0.215, 0.82, bq - 0.2, 0.012, 0.01, { segs: 6 });
  });
  F.light(s, chx, 2.1, chq + 0.2, { K: 3000, power: openNow ? 0.35 : 0.08, range: 2.0, clip, lamp: true });
  await tick();

  // ---- the bench of plug moulds along the other side; the trumpet shelf; the chart ----
  const mx = -bs * (iw - 0.4), mq0 = 1.4, mq1 = Math.max(mq0 + 1.4, Math.min(D - 2.4, mq0 + 2.6));
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', C.ash, { rough: -0.1 }); g.box(mx - 0.35, 0.84, mq0, mx + 0.35, 0.89, mq1, { bevel: 0.008 });
    g.mat('wood', shadeHex(C.brown, 0.85)); g.box(mx - 0.33, 0, mq0 + 0.02, mx + 0.33, 0.84, mq1 - 0.02, { faces: 'xXzZ' });
    for (let i = 0; i < 10; i++) { const q = mq0 + 0.2 + i * (mq1 - mq0 - 0.4) / 9; g.mat('glaze', i % 3 ? '#e8dfcb' : '#d8a090', { rough: -0.2 }); g.box(mx - 0.08, 0.89, q - 0.05, mx + 0.08, 0.93, q + 0.05, { bevel: 0.008 }); g.mat('glaze', ['#e8c8b0', '#d8a090', '#8e7ac6', '#e2ce6d'][i % 4]); g.ball(mx - 0.03, 0.95, q, 0.016, { segs: 6 }); g.ball(mx + 0.03, 0.95, q, 0.016, { segs: 6 }); }
    g.mat('paper', '#f3ead6'); g.box(mx + bs * 0.18 - 0.1, 0.89, mq1 - 0.35, mx + bs * 0.18 + 0.1, 0.9, mq1 - 0.1, { faces: 'Y' });
  });
  F.solid(s, mx - 0.35, 0, mq0, mx + 0.35, 0.89, mq1);
  F.prop(s, 'stool', mx + bs * 0.7, 0, (mq0 + mq1) / 2, 0, { wood: rid === 'lending' || rid === 'peal' ? C.primrose : C.brown, h: rid === 'lending' || rid === 'peal' ? 0.5 : 0.62 });
  F.spot(s, 'work', mx + bs * 0.65, 0, mq0 + 0.4, -bs * Math.PI / 2, { tags: ['room', 'ears', 'work', 'nurse'] });
  // trumpets on a shelf over the bench
  const nT = rid === 'listening' ? 7 : rid === 'lending' ? 3 : 5, out = rid === 'listening' ? 3 : 1;
  F.draw(s, 'deco', (g) => {
    g.mat('wood', C.brown); g.box(-bs * iw, 1.62, mq0, -bs * (iw - 0.3), 1.66, mq1, { faces: 'yYzZxX' });
    for (let i = 0; i < nT; i++) { const q = mq0 + 0.25 + i * (mq1 - mq0 - 0.5) / Math.max(1, nT - 1); if (i >= nT - out) { g.mat('paper', '#f3ead6'); g.box(-bs * (iw - 0.15) - 0.04, 1.66, q - 0.03, -bs * (iw - 0.15) + 0.04, 1.67, q + 0.03, { faces: 'Y' }); continue; } trumpetL(g, -bs * (iw - 0.16), 1.66, q, i % 2 ? C.bronze : C.pewter, 0.7 + (i % 3) * 0.12); }
    if (rid === 'lending') { g.mat('glaze', C.primrose); g.cyl(-bs * (iw - 0.16), 1.66, mq1 - 0.15, 0.06, 0.18, { segs: 8, r1: 0.02 }); }
  });
  const nb = rid === 'listening' ? ['The ear room', 'Hearing measured on Mondays.', 'Plugs, trumpets and patience', 'fitted free.'] : rid === 'ringside' ? ['The shift book', 'Hearing once a quarter.', 'Plugs on cords by gantry.', 'Bring the cord back.'] : rid === 'peal' ? ['Before the bells', 'Children fitted free,', 'Wednesdays after school.', 'Bring the child.'] : soft ? ['Softly', 'Speak at the felt,', 'not at the nurse.', 'She hears you.'] : ['The ear room', 'Plugs moulded free.', 'Trumpets lent.', 'Back when they stop fitting.'];
  F.sign(s, { kind: 'notice', title: 'Who hears what', lines: ['At 20: to 18,000 cycles', 'At 60: to 10,000', 'At 100: to 6,000, mostly', 'A tone is the same note in any air;', 'only pipes change.'] }, -bs * (iw - 0.01), 1.95, mq1 + 0.75, bs * Math.PI / 2, { w: 0.85, h: 0.75 });
  F.sign(s, { kind: 'chalk', title: nb[0], lines: nb.slice(1) }, bs * (iw - 0.01), 1.7, Math.max(1.4, bq0 - 1.4), -bs * Math.PI / 2, { w: 0.6, h: 0.7 });
  await tick();

  // ---- waiting chairs, felt on the walls, lamps ----
  const wq = Math.max(1.8, Math.min(bq0 - 1.2, D * 0.45)), nC = Math.max(2, Math.min(5, Math.floor((2 * iw - 3.0) / 0.6)));
  for (let k = 0; k < nC; k++) { const x = -bs * (iw - 1.6) + bs * k * 0.6; F.prop(s, 'chair', x, 0, wq, Math.PI, { wood: C.brown }); if (openNow && k < 3) F.spot(s, 'sit', x, 0.45, wq, Math.PI, { tags: ['room', 'ears', 'wait', k === 0 && rid !== 'ringside' ? 'elder' : 'visitor'] }); }
  if (rid === 'listening') F.prop(s, 'bench', bs * (iw - 0.4), 0, 2.0, -bs * Math.PI / 2, { w: 1.4, back: true, wood: C.brown, metal: '#4a3a30' }, { spot: { tags: ['room', 'ears', 'elder'] } });
  feltPanels(s, F, bs, 0.6, bq0 - 0.3, [cols[0], cols[2]], { y0: 1.1, y1: 2.3, off: soft ? 0.12 : 0.06 });
  feltPanelsBack(s, F, bs > 0 ? -iw + 0.3 : bx1 + 0.3, bs > 0 ? bx0 - 0.3 : iw - 0.3, [cols[1], cols[3]], { y0: 1.1, y1: 2.4 });
  runner(s, F, doorLx, 0.4, (dx0 + dx1) / 2, bq0 - 0.6, soft ? C.charcoal : cols[3], 'felt');
  F.lamp(s, 'globe', 0, H, D * 0.4, { drop: 0.7, K, power: (openNow ? 0.8 : 0.15) * bright, clip, range: 5.5 });
  F.lamp(s, 'globe', mx + bs * 0.4, H, (mq0 + mq1) / 2, { drop: 0.8, K, power: (openNow ? 0.6 : 0.08) * bright, clip, range: 3.6 });
  await tick();

  // ---- people ----
  if (openNow) {
    F.spot(s, 'counter', mx + bs * 0.65, 0, (mq0 + mq1) / 2 + 0.3, -bs * Math.PI / 2, { tags: ['room', 'ears', 'nurse'] });
    F.spot(s, 'browse', -bs * (iw - 0.9), 0, mq1 + 0.7, -bs * Math.PI / 2, { tags: ['room', 'ears'] });
    if (rid === 'peal' || rid === 'lending') F.spot(s, 'sit', mx + bs * 0.7, 0.5, (mq0 + mq1) / 2, 0, { tags: ['room', 'ears', 'child'] });
  }
  if (openNow) F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [0, wq - 0.8], [(dx0 + dx1) / 2, bq0 - 0.6]], { width: 1.0 });
  if (openNow) F.path(s, [[0, wq - 0.8], [mx + bs * 0.7, (mq0 + mq1) / 2]], { width: 0.9 });

  // ---- things to do ----
  const tw = F.L(chx, bq - 0.18), talk = (lines) => say(game, nurse, lines);
  let busy = 0;
  F.interact(s, (dx0 + dx1) / 2, 1.2, bq0 - 0.3, { radius: 1.1, priority: 0.05, prompt: () => (open() ? 'Have your hearing measured' : 'The booth'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['The booth door is hooked open and the headset hangs on its peg. Open ' + spanWords(hours) + '.']); return; }
    const t = performance.now(); if (t - busy < 9000) return; busy = t;
    sfxAt(gm, s, 'door', tw[0], 1.0, tw[1], { vol: 0.3 });
    await say(gm, nurse, [rid === 'listening' ? 'It is not Monday, but sit down. Headset on. Raise your hand when you stop hearing it.' : soft ? '(quietly) Sit. Headset on. Raise your hand when it goes.' : 'Sit down, headset on. Raise your hand when you stop hearing it.']);
    const notes = ['C5', 'G5', 'C6', 'G6', 'C7', 'E7', 'G7'];
    notes.forEach((n, i) => hornAt(gm, s, tw[0], 0.9, tw[1], n, { kind: 'reed', vol: 0.32 - i * 0.025, length: 0.7, delay: 0.4 + i * 1.0, radius: 2.5 }));
    tally(gm, 'carillon_ears_measured', 1);
    await say(gm, nurse, ['The tones climb, thin and steady, and the last one is more a pressure than a note. You raise your hand.', pickBy(lot.seed + Math.floor(t / 1000), 'res', RESULT)]);
    persist(gm);
  } });
  F.interact(s, mx, 1.1, (mq0 + mq1) / 2, { radius: 1.2, prompt: () => (open() ? 'Be fitted for plugs' : 'The plug moulds'), onUse: async (gm) => {
    const c = F.L(mx, (mq0 + mq1) / 2); sfxAt(gm, s, 'paper', c[0], 0.9, c[1], { vol: 0.3 });
    if (!open()) { await say(gm, lot.name, ['Rows of plug moulds on the bench, each with a name on a slip of paper.', 'Moulded to you, free. Bring them back when they stop fitting.']); return; }
    const had = hasItem(gm, 'ear-plugs'); give(gm, 'ear-plugs');
    await talk([had ? 'You have plugs already. These fit better. Keep both, everyone does.' : 'Warm the putty in your hand. Now in. Hold still.', 'Moulded to you, free. Bring them back when they stop fitting.']);
    persist(gm);
  } });
  F.interact(s, -bs * (iw - 0.5), 1.6, (mq0 + mq1) / 2 - 0.4, { radius: 1.0, priority: -0.05, prompt: 'Borrow an ear trumpet', onUse: async (gm) => {
    custom(gm, 'Lent things come back');
    const gn = givenOf(lot.seed + tally(gm, 'carillon_ears_trumpet', 1), 'tr');
    await say(gm, open() ? nurse : lot.name, open() ? ['Name in the book. ' + (rid === 'listening' ? 'Three are out already, to the choir bowl.' : 'Back within the week.'), 'If it does not come back, your name goes on the back of the board. It comes off when the trumpet comes home.'] : ['A card on the shelf: "Lent: one bronze trumpet to ' + gn + ', for a naming. Due Saturday."']);
  } });
  F.interact(s, -bs * (iw - 0.4), 1.8, mq1 + 0.75, { radius: 0.9, priority: -0.1, prompt: 'Read the chart', onUse: (gm) => say(gm, 'Who hears what', ['"Hearing at 20: to 18,000 cycles. At 100: to 6,000, mostly. A tone is the same note in any air; only pipes change."', 'Under it, in pencil: "So a flute in Carillon is a little sharp and a bell is not."']) });
  F.interact(s, mx + bs * 0.7, 1.5, (mq0 + mq1) / 2 + 0.3, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to the nurse' : 'Nobody here'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['Nobody here. Open ' + spanWords(hours) + '.']); return; }
    const k = tally(gm, 'carillon_ears_talk.' + info.key, 1) + Math.floor(hourOf(gm) / 2), reg = REGION[rid] || REGION.listening;
    await talk(NURSE[(lot.seed + k) % NURSE.length].concat([reg[(lot.seed + k) % reg.length]]));
  } });

  s.zoneBox({ id: lot.id, place: 'carillon-room-ears', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'hearing measured · plugs fitted free' : 'shut till ' + spanWords(hours).split(' till ')[0]), ambience: 'quiet', reverb: 'felt', cell: info.key, use: lot.use, front: lot.front });
  M.done(rid + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

// An ear trumpet lying on its side, bell toward +x: a long cone in metal with a small ear piece. s: scale
function trumpetL(g, x, y, z, col, sc) {
  sc *= 1.6;
  g.push(); g.move(x, y + 0.06 * sc, z); g.rotZ(-Math.PI / 2);
  g.mat('cast', col, { rough: -0.3 }); g.lathe(0, 0, [[0.012 * sc, -0.12 * sc], [0.018 * sc, 0.0], [0.03 * sc, 0.1 * sc], [0.06 * sc, 0.17 * sc], [0.075 * sc, 0.19 * sc]], { segs: 8 });
  g.pop();
}

registerLot('room.ears', buildEars);
export const place = { id: 'carillon-lots-rooms-ears', name: 'Carillon: the ear room', order: 2, always: true, build() {} };
