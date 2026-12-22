// Carillon's aunts' room (room.aunts), a block room where a child's table meets: a big table, a toy box, a slate of who is
// fetching whom, coat pegs (content/drums/carillon.md, section 5). Use: read the fetching slate (names from the drum's
// lists, by seed and by day), ring the hand bell for the children, find the forgotten coat, look in the toy box, talk to
// an aunt. By region: felt rooms have a nap corner with small shoes outside its curtain (Shoes outside); peal rooms keep
// the Friday naming list and a child's sash; hand rooms use a lamp-push for a bell and draw signs on the slate; lending
// rooms tag the toys from the toy library.
import { registerLot, say } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, windowBed } from '../../places/lots_shops_food_kit.js';
import { C, FELTS, where, palOf, pickBy, givenOf, hourOf, dayName, within, spanWords, custom, tally, signed, speaker, meter, sfxAt, bellAt } from './lots_shops_kit.js';
import { feltPanels, runner, cShell } from './lots_shops_parts.js';

const HOURS = [7, 20];
const AUNTS = ['Pilar', 'Ines', 'Rosa', 'Mags', 'Efua', 'Dagny', 'Vida', 'Ulla'];
const LINES = [
  ['Three aunts and two parents for one small girl, and still nobody remembered her coat.'],
  ['An aunt is whoever is fetching today. Some of us are uncles. We are still aunts.'],
  ['The slate is the law. If your name is on it, you fetch. If it is rubbed out, you still fetch, but you complain.'],
  ['After the Window they come in loud and leave quiet. That is the job.'],
];
const REGION = {
  felt: ['(quietly) The nap corner is behind the curtain. Shoes outside means asleep inside.', '(quietly) We do everything softly here. Even the toy box has felt on its lid.'],
  peal: ['Friday is namings. Half the children here have a sash for it and the other half want one.', 'On Thursdays we fetch early, before the bells. The little ones like to watch the ropes.'],
  hands: [signed('The lamp is our bell. Watch the children\'s heads turn when it blinks.'), signed('They learn the forty at school. They teach me new ones every week. Most are rude.')],
  lending: ['The toys are on loan from the toy library. Every one has a tag. Most of the tags are chewed.', 'The school sends them at three. We send them home by six. In between, the big table.'],
};

async function buildAunts(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'room.aunts', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'lending'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1) * 0.8;
  const open = () => within(hourOf(game), HOURS), openNow = open(), soft = rid === 'felt', hands = rid === 'hands';
  const after = hourOf(game) >= 15 && hourOf(game) < 18, felts = FELTS[rid] || FELTS.lending;
  const SH = cShell(shell, s, F, lot, pal, rid, { emblem: 'chair', doorLx: doorSide * (iw - 1.4), frieze: C.primrose, awningOn: false,
    glow: { sky: openNow ? '#fff4e0' : '#c0b8ac', ground: '#a89880', power: (openNow ? 0.32 : 0.1) * (soft ? 0.7 : 1) } });
  const doorLx = SH.doorLx, clip = SH.clip, aunt = speaker('Aunt ' + pickBy(lot.seed, 'aunt', AUNTS), rid);
  const talk = (lines) => say(game, aunt, hands ? lines.map((l) => (l.startsWith('(signed)') ? l : signed(l))) : lines);
  await tick();

  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: C.primrose, cloth: C.cream });
    F.draw(s, 'detail', (g) => { const n = Math.max(1, Math.floor((l1 - l0) / 0.45)); for (let i = 0; i < n; i++) { const x = l0 + 0.25 + i * (l1 - l0 - 0.5) / Math.max(1, n - 1); g.mat('paper', ['#f3ead6', '#e8d8a0', '#d8e0f0', '#f0d0c8'][i % 4]); g.box(x - 0.14, y, 0.62, x + 0.14, y + 0.2, 0.63, { faces: 'zZ' }); } });
  }
  await tick();

  // ---- the big table down the middle, with low chairs and stools; cups, crayons, a bowl ----
  const tL = Math.min(D - 4.0, 4.4), tq = 1.6 + tL / 2 + 0.3, tx = -bs * 0.4;
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', C.ash, { rough: -0.1 }); g.box(tx - 0.55, 0.62, tq - tL / 2, tx + 0.55, 0.67, tq + tL / 2, { bevel: 0.012 });
    g.mat('wood', shadeHex(C.brown, 1.1)); for (const sq of [-1, 1]) for (const sx of [-1, 1]) g.box(tx + sx * 0.45 - 0.035, 0, tq + sq * (tL / 2 - 0.12) - 0.035, tx + sx * 0.45 + 0.035, 0.62, tq + sq * (tL / 2 - 0.12) + 0.035, { faces: 'xXzZ' });
    for (let i = 0; i < 9; i++) { const q = tq - tL / 2 + 0.3 + i * (tL - 0.6) / 8, x = tx + (i % 2 ? 0.3 : -0.3); g.mat('paper', ['#f3ead6', '#e8d8a0', '#d8e0f0'][i % 3]); g.box(x - 0.12, 0.67, q - 0.09, x + 0.12, 0.672, q + 0.09, { faces: 'Y' }); g.mat('paint', [C.primrose, C.rose, C.indigo, '#9ac8a0'][i % 4]); g.box(x + 0.05, 0.672, q - 0.06, x + 0.07, 0.684, q + 0.04); }
    g.mat('glaze', C.primrose); g.cyl(tx, 0.67, tq, 0.1, 0.06, { segs: 10 });
  });
  F.solid(s, tx - 0.55, 0, tq - tL / 2, tx + 0.55, 0.67, tq + tL / 2);
  const nseat = Math.max(4, Math.floor(tL / 0.6));
  for (let k = 0; k < nseat; k++) for (const sx of [-1, 1]) {
    const q = tq - tL / 2 + 0.35 + k * (tL - 0.7) / (nseat - 1), x = tx + sx * 0.85, kid = (k + (sx > 0 ? 1 : 0)) % 3 !== 0;
    F.prop(s, kid ? 'stool' : 'chair', x, 0, q, -sx * Math.PI / 2, kid ? { wood: [C.primrose, '#9ac8a0', C.rose][k % 3], h: 0.36 } : { wood: C.brown });
    if (openNow && (after || k % 2 === 0) && (k + sx) % 2 === 0) F.spot(s, 'sit', x, kid ? 0.36 : 0.45, q, -sx * Math.PI / 2, { tags: ['room', 'aunts', kid ? 'child' : 'aunt', 'table'] });
  }
  F.lamp(s, 'globe', tx, H, tq - tL / 4, { drop: 0.8, K: 2900, power: openNow ? 0.8 : 0.15, clip, range: 4.8 });
  F.lamp(s, 'globe', tx, H, tq + tL / 4, { drop: 0.8, K: 2900, power: openNow ? 0.8 : 0.15, clip, range: 4.8 });
  await tick();

  // ---- coat pegs by the door with the forgotten coat; the toy box; the slate ----
  const px = bs * (iw - 0.02), pq0 = 0.8, pq1 = Math.min(pq0 + 2.4, D - 3.0), forgot = (lot.seed >>> 2) % 6;
  F.draw(s, 'deco', (g) => {
    g.mat('wood', C.brown); g.box(px - bs * 0.04, 1.2, pq0, px, 1.32, pq1, { faces: 'xXyYzZ' });
    const n = Math.floor((pq1 - pq0) / 0.3);
    for (let i = 0; i < n; i++) {
      const q = pq0 + 0.15 + i * 0.3; g.mat('cast', C.bronze); g.box(px - bs * 0.12, 1.24, q - 0.012, px - bs * 0.04, 1.27, q + 0.012);
      if (i === forgot || (i % 3 === 1 && openNow)) { g.mat('weave', i === forgot ? C.primrose : [C.indigo, C.rose, '#9ac8a0'][i % 3]); g.box(px - bs * 0.2, 0.75, q - 0.12, px - bs * 0.06, 1.26, q + 0.12, { faces: 'xXyYzZ', bevel: 0.02 }); }
      g.mat('paper', '#f3ead6'); g.box(px - bs * 0.045, 1.34, q - 0.06, px - bs * 0.041, 1.42, q + 0.06, { faces: bs > 0 ? 'x' : 'X' });
    }
    // little shoes under the pegs
    for (let i = 0; i < 4; i++) { g.mat('paint', [C.primrose, C.indigo, '#9a6a4a', C.rose][i]); const q = pq0 + 0.3 + i * 0.45; g.box(px - bs * 0.3, 0, q, px - bs * 0.12, 0.06, q + 0.08, { bevel: 0.01 }); g.box(px - bs * 0.3, 0, q + 0.1, px - bs * 0.12, 0.06, q + 0.18, { bevel: 0.01 }); }
  });
  const bxq = Math.min(bq - 0.6, tq + tL / 2 + 0.6), bxx = bs * (iw - 0.6);
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', C.primrose); g.box(bxx - 0.45, 0, bxq - 0.3, bxx + 0.45, 0.5, bxq + 0.3, { bevel: 0.02 });
    g.mat(soft ? 'felt' : 'wood', soft ? C.oatmeal : shadeHex(C.primrose, 0.85)); g.box(bxx - 0.47, 0.5, bxq - 0.32, bxx + 0.47, 0.55, bxq + 0.32, { bevel: 0.01 });
    g.mat('paint', C.rose); g.ball(bxx - 0.2, 0.62, bxq, 0.07, { segs: 8 }); g.mat('wood', C.ash); g.box(bxx + 0.1, 0.55, bxq - 0.1, bxx + 0.3, 0.68, bxq + 0.1, { bevel: 0.01 });
  });
  F.solid(s, bxx - 0.45, 0, bxq - 0.3, bxx + 0.45, 0.55, bxq + 0.3);
  const day = dayName(game), g1 = givenOf(lot.seed, 'k1'), g2 = givenOf(lot.seed + 7, 'k2'), g3 = givenOf(lot.seed + 13, 'k3');
  const a1 = pickBy(lot.seed, 'a1', AUNTS), a2 = pickBy(lot.seed + 3, 'a2', AUNTS), a3 = pickBy(lot.seed + 5, 'a3', AUNTS);
  const slate = [g1 + ': Aunt ' + a1 + ', ' + day, g2 + ': Aunt ' + a2 + ', after the Window', g3 + ': Uncle ' + givenOf(lot.seed, 'u') + ' (an aunt)'];
  const sx = -bs * (iw - 0.01);
  F.sign(s, { kind: 'chalk', title: hands ? 'Who fetches · signed' : 'Who fetches whom', lines: slate }, sx, 1.6, Math.min(bq - 1.4, 2.4), bs * Math.PI / 2, { w: 1.0, h: 0.72 });
  if (rid === 'peal') F.sign(s, { kind: 'notice', title: 'Friday namings', lines: ['Sashes by Thursday,', 'pressed.', 'Aunts inside the rope circle.'] }, sx, 1.65, Math.min(bq - 0.6, 4.0), bs * Math.PI / 2, { w: 0.55, h: 0.5 });
  if (rid === 'lending') F.sign(s, { kind: 'notice', title: 'Toys on loan', lines: ['From the toy library.', 'Tags stay on.', 'Lost: one wooden bell.'] }, sx, 1.65, Math.min(bq - 0.6, 4.0), bs * Math.PI / 2, { w: 0.55, h: 0.5 });
  await tick();

  // ---- the region's corner: a nap corner in felt quarters, a lamp-push in hand quarters, else the bell on its hook ----
  const nq = Math.max(tq + tL / 2 + 0.3, bq - 1.6), nx0 = -bs * (iw - 0.1), nx1 = -bs * (iw - 1.9);
  if (soft) {
    F.draw(s, 'structure', (g) => {
      g.mat('wood', C.brown); g.box(Math.min(nx0, nx1), 2.2, nq - 0.03, Math.max(nx0, nx1), 2.24, nq + 0.03);
      g.mat('felt', felts[0]); g.sheet([nx0, 2.2, nq], [nx1, 2.2, nq], [nx1, 0.05, nq], [nx0, 0.05, nq], { nu: 4, nv: 2, ripple: 0.03 });
      for (let i = 0; i < 3; i++) { g.mat('paint', [C.primrose, C.rose, C.indigo][i]); const x = nx0 + (nx1 - nx0) * (0.2 + i * 0.25); g.box(x - 0.05, 0, nq - 0.25, x - 0.01, 0.05, nq - 0.12, { bevel: 0.008 }); g.box(x + 0.01, 0, nq - 0.25, x + 0.05, 0.05, nq - 0.12, { bevel: 0.008 }); }
    });
  }
  feltPanels(s, F, -bs, 0.6, Math.min(bq - 1.4, 2.4) - 0.7, [felts[1], C.oatmeal], { y0: 1.2, y1: 2.2 });
  const bellLx = sx + bs * 0.25, bellQ = Math.min(bq - 1.4, 2.4) + 0.9;
  F.draw(s, 'detail', (g) => {
    if (hands) { g.mat('cast', C.pewter); g.box(sx + bs * 0.01, 1.3, bellQ - 0.06, sx + bs * 0.05, 1.46, bellQ + 0.06); g.mat('diffuser', C.violet, { emissive: 2 }); g.cyl(sx + bs * 0.06, 1.38, bellQ, 0.03, 0.02, { segs: 8 }); }
    else { g.mat('cast', C.bronze); g.box(sx, 1.5, bellQ - 0.01, sx + bs * 0.12, 1.52, bellQ + 0.01); g.mat('cast', C.bronze, { rough: -0.3 }); g.lathe(sx + bs * 0.12, bellQ, [[0.006, 1.5], [0.035, 1.47], [0.05, 1.38], [0.055, 1.37]], { segs: 10 }); g.mat('wood', C.brown); g.cyl(sx + bs * 0.12, 1.5, bellQ, 0.012, 0.08, { segs: 6 }); }
  });
  runner(s, F, doorLx, 0.4, doorLx, 1.4, soft ? C.charcoal : C.primrose, 'felt');
  await tick();

  if (openNow) { F.spot(s, 'counter', bs * (iw - 1.2), 0, tq, -bs * Math.PI / 2, { tags: ['room', 'aunts', 'aunt'] }); F.spot(s, 'browse', bxx - bs * 0.8, 0, bxq, bs * Math.PI / 2, { tags: ['room', 'aunts', 'child'] }); }
  const aisle = tx + bs * 1.55;
  if (openNow) F.path(s, [[doorLx, -0.7], [doorLx, 0.9], [aisle, 0.9], [aisle, tq + tL / 2 + 0.2]], { width: 0.9 });
  if (openNow) F.path(s, [[aisle, 0.9], [tx - bs * 1.55, 0.9], [tx - bs * 1.55, tq]], { width: 0.8 });

  // ---- things to do ----
  const bw = F.L(bellLx, bellQ);
  F.interact(s, sx + bs * 0.4, 1.6, Math.min(bq - 1.4, 2.4), { radius: 1.1, prompt: 'Read who fetches whom', onUse: (gm) => say(gm, lot.name, slate.concat([pickBy(lot.seed, 'sl', ['Under it, rubbed out and written again three times: "' + g1 + ': Aunt ' + a3 + '".', 'In a corner, small: "Kofi: Aunt Pilar, Tuesday. Mina: Aunt Ines, after the Window." Last week\'s, never rubbed out.', 'At the bottom, in a child\'s letters: "ME: MYSELF".'])])) });
  F.interact(s, bellLx, 1.45, bellQ, { radius: 0.9, priority: 0.05, prompt: hands ? 'Press the lamp-push' : 'Ring the hand bell', onUse: async (gm) => {
    if (hands) sfxAt(gm, s, 'lamp-click', bw[0], 1.4, bw[1], { vol: 0.4 }); else bellAt(gm, s, bw[0], 1.4, bw[1], 'A5', { size: 'hand', vol: soft ? 0.25 : 0.6, muffled: soft });
    tally(gm, 'carillon_aunts_bell', 1);
    await say(gm, lot.name, [hands ? 'The lamps blink. Every small head turns.' : soft ? 'A soft ring, a felt pad under the clapper. Somebody behind the curtain turns over and does not wake.' : 'The bell rings and the table goes quiet for nearly a second.', openNow ? (after ? 'Coats. The aunts begin the sorting of children.' : 'An aunt looks at the clock, and at you, and says nothing.') : 'Nobody comes. The room is shut.']);
  } });
  F.interact(s, px - bs * 0.3, 1.0, pq0 + 0.15 + forgot * 0.3, { radius: 0.9, priority: -0.05, prompt: 'Look at the primrose coat', onUse: (gm) => say(gm, openNow ? aunt : lot.name, ['A small primrose coat on the last peg, a tag in the collar: "' + givenOf(lot.seed + 11, 'coat') + '".', 'Three aunts and two parents for one small girl, and still nobody remembered her coat.']) });
  F.interact(s, bxx, 0.8, bxq, { radius: 1.0, priority: -0.05, prompt: 'Look in the toy box', onUse: async (gm) => {
    sfxAt(gm, s, soft ? 'paper' : 'lid-up', F.L(bxx, bxq)[0], 0.6, F.L(bxx, bxq)[1], { vol: 0.3 });
    if (rid === 'lending') custom(gm, 'Lent things come back');
    await say(gm, lot.name, [pickBy(lot.seed + tally(gm, 'carillon_aunts_box', 1), 'box', ['A spinball, soft. Three wooden bells on a string, tuned badly. A conductor\'s baton with teeth marks.', 'Felt shapes of nothing in particular. A drum with a felt head. A cup with no lid.', 'A choir sash cut down to fit a child, and a card: "For Friday. Do not play in it."']), rid === 'lending' ? 'Every toy has a toy library tag. Most of the tags are chewed.' : 'The lid closes softly. Somebody lined it.']);
  } });
  if (soft) F.interact(s, (nx0 + nx1) / 2, 0.6, nq - 0.4, { radius: 1.0, priority: 0.02, prompt: 'Look at the shoes by the curtain', onUse: async (gm) => { custom(gm, 'Shoes outside'); await say(gm, lot.name, ['Three pairs of small shoes in a row outside the nap curtain.', 'Shoes outside means asleep inside. You find you are walking on your toes.']); } });
  F.interact(s, bs * (iw - 1.2), 1.5, tq, { radius: 1.3, kind: 'talk', prompt: () => (open() ? 'Talk to ' + aunt.name : 'Nobody here'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['The chairs are up on the big table. Open ' + spanWords(HOURS) + '.']); return; }
    const k = tally(gm, 'carillon_aunts_talk.' + info.key, 1) + Math.floor(hourOf(gm) / 2), reg = REGION[rid] || REGION.lending;
    await talk(LINES[(lot.seed + k) % LINES.length].concat([reg[(lot.seed + k) % reg.length]]));
  } });

  if (openNow && !soft) { const mw = F.L(tx, tq); s.loop('kids', mw[0], 1.0, mw[1], { vol: after ? 0.1 : 0.04, radius: 7 }); }
  s.zoneBox({ id: lot.id, place: 'carillon-room-aunts', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? (after ? 'after school · the big table' : 'the child\'s table') : 'shut'), ambience: soft || !openNow ? 'quiet' : 'room', cell: info.key, use: lot.use, front: lot.front });
  M.done(rid + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

registerLot('room.aunts', buildAunts);
export const place = { id: 'carillon-lots-rooms-aunts', name: 'Carillon: the aunts’ room', order: 2, always: true, build() {} };
