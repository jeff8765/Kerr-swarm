// Carillon's rope shop (shop.sallies), peal quarters only: "Bell ropes spliced · Sallies rewoven · Washing line by the
// metre". A long bench laid along the drum's axis whatever way the shop faces (a rope laid round the drum would be pushed
// sideways), spools of cord, new sallies hung in a row in the block's colours, a reel of washing line and a test rope on a
// practice bell (content/drums/carillon.md, section 5). Varies by seed: which rope is on the bench (a tenor's, a learner's,
// a naming rope with a primrose ribbon), how many sallies hang, the keeper; Thursday afternoons the ringers come for ropes.
import { registerLot, say } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, counterAcross, windowBed, queueSpots, buy } from '../../places/lots_shops_food_kit.js';
import { C, LIDS, where, palOf, pickBy, fullName, givenOf, familyOf, hourOf, dayName, within, spanWords, persist, tally, speaker, meter, sfxAt, bellAt } from './lots_shops_kit.js';
import { feltPanels, runner, cShell } from './lots_shops_parts.js';

const HOURS = [9, 18];
const ASK = [
  ['Most of what I sell is washing line.', 'Bell ropes last twenty years. Washing line lasts until someone needs a bit of string.'],
  ['A rope rising at 5.7 metres a second is pushed spinward by two times 0.0572 times 5.7. That is 0.65, a tenth of its weight.', 'So a long rope sways. Your ringer knows.'],
  ['A sally is woven from vat fibre, indigo and cream, and a bit of the block\'s own colour if they ask.', 'Two hundred grams. New fibre is twenty-five kays a kilo, so five. Rewoven from the old one, half a kay.'],
  ['A splice is three strands tucked back into themselves five times. It is stronger than the rope.', 'I can do one while you wait. People like to watch. I do not mind.'],
  ['The bench runs along the drum, not round it. Lay a rope round and it creeps.', 'Not much. Enough to annoy me.'],
];
const REGION = [
  'Thursday is practice. They come in at four with a frayed sally and want it by seven.',
  'Peal Court rings six. Belfry rings eight and thinks that makes it better.',
  'The tenor\'s rope is the heavy one. I do it last, when my hands are warm.',
  'A naming rope gets a ribbon on Fridays. Primrose, because the child cannot choose yet.',
  'A learner always holds the sally too tight. You can see it in the wear.',
];
const CLOSED = ['The bench is clear and the spools are covered. Open nine till six.', 'A card on the door: "At the ringing floor. Back with ropes."', 'Shut. A coil of new line hangs on the door handle with a card: "Take a metre. Pay tomorrow."'];
const WORK = [
  ['tenor', 'A tenor\'s rope, thirty metres, laid out straight along the bench and chalked every metre.', 'The keeper is splicing a new tail on. The old tail is in a coil, frayed white at the end.'],
  ['learner', 'A learner\'s rope with a soft sally, its stripes rubbed to grey where small hands held it.', 'A tag: "Treble, for {g}, who is eight and pulls like a tenor."'],
  ['naming', 'A rope with a primrose ribbon worked into the sally, laid out for Friday.', 'A tag: "Naming of {g} {f}. Rope back after, ribbon to the family."'],
  ['line', 'Fifty metres of washing line, cream, measured out along the bench\'s brass rule.', 'A tag: "Terrace six, the long yard. They pay by the metre and argue about the metre."'],
];

async function buildSallies(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.sallies', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'peal'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1) * 0.8;
  const open = () => within(hourOf(game), HOURS), openNow = open();
  const thursday = dayName(game) === 'Thursday' && hourOf(game) >= 13;
  const block = LIDS[(lot.seed >>> 5) % LIDS.length], sallyA = C.indigo, sallyB = C.cream;
  const work = WORK[(lot.seed >>> 2) % WORK.length], g = info.g || 0.95;
  const SH = cShell(shell, s, F, lot, pal, rid, { emblem: 'thread', doorLx: doorSide * (iw - 1.4), frieze: sallyA,
    glow: { sky: openNow ? '#fff0dc' : '#bcb4a8', ground: '#9a8a70', power: openNow ? 0.3 : 0.1 } });
  const doorLx = SH.doorLx, clip = SH.clip, kname = fullName(lot.seed, 'sallies'), who = speaker(kname.split(' ')[0], rid);
  await tick();

  // ---- the window: coils of washing line and a sally on a stand ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: sallyA, cloth: C.oatmeal });
    F.draw(s, 'detail', (gg) => { const n = Math.max(1, Math.floor((l1 - l0) / 0.55)); for (let i = 0; i < n; i++) { const x = l0 + 0.3 + i * (l1 - l0 - 0.6) / Math.max(1, n - 1); gg.mat('weave', i % 3 === 2 ? block : i % 2 ? sallyB : '#d8c8a0'); gg.cyl(x, y, 0.5, 0.16, 0.06, { segs: 10 }); gg.mat('weave', i % 2 ? sallyA : sallyB); gg.cyl(x, y + 0.06, 0.5, 0.12, 0.05, { segs: 10 }); } });
  }
  await tick();

  // ---- the counter, short, to one side; the reel beside it ----
  const cwant = Math.min(2 * iw - 2.4, 3.2), C0 = counterAcross(s, F, { qc: D - 2.6, gs: -bs, gap: Math.max(0.9, 2 * iw - cwant), look: { body: pal.frame, top: C.ash, trim: sallyA, panel: 'paint', panelTint: shadeHex(pal.frame, 1.2) } });
  const servLx = C0.cm - bs * 0.2, reelLx = C0.c1 !== undefined ? C0.cm + bs * (C0.cw / 2 + 0.55) : C0.cm;
  F.prop(s, 'carillon.reel', Math.max(-iw + 0.5, Math.min(iw - 0.5, reelLx)), 0, C0.qc - 0.1, Math.PI / 2, { col: sallyB });
  F.draw(s, 'detail', (gg) => { gg.mat('cast', C.bronze); gg.box(servLx - 0.25, C0.CT, C0.qc - 0.2, servLx + 0.25, C0.CT + 0.004, C0.qc - 0.16, { faces: 'Y' }); gg.mat('weave', '#d8c8a0'); for (let k = 0; k < 3; k++) gg.cyl(servLx + 0.35 + k * 0.1, C0.CT, C0.qc + 0.05, 0.05, 0.03, { segs: 8 }); });
  for (const dx of [-0.3, 0.3]) { const x = C0.cm + dx * C0.cw; F.prop(s, 'shops-food.shade', x, H, C0.qc, 0, { L: 0.9, col: C.bronze }); F.lamp(s, 'bulb', x, H - 1.0, C0.qc, { clip, power: openNow ? 0.75 : 0.2, K: 2900, range: 3.6 }); }
  await tick();

  // ---- the rope bench, along the axis: across the shop if it faces round the drum, front to back if it faces along ----
  const axisQ = lot.front === 'n' || lot.front === 's';
  let bench;
  if (axisQ) { const L = Math.min(D - 4.2, 6.5), q = 1.6 + L / 2, x = -bs * Math.min(iw - 1.6, 1.2); bench = { x, q, L, rot: Math.PI / 2, ends: [[x, q - L / 2], [x, q + L / 2]] }; }
  else { const L = Math.min(2 * iw - 2.0, 6.5), q = Math.max(2.8, (C0.qc - 1.4) * 0.6); bench = { x: 0, q, L, rot: 0, ends: [[-L / 2, q], [L / 2, q]] }; }
  F.prop(s, 'carillon.ropebench', bench.x, 0, bench.q, bench.rot, { L: +bench.L.toFixed(1), d: 0.62, rope: work[0] === 'line' ? sallyB : '#d8c8a0' });
  F.draw(s, 'detail', (gg) => {
    // the job on the bench: a sally laid at one end in the job's colours
    const [ax, aq] = bench.ends[1], dx = axisQ ? 0 : -1, dq = axisQ ? -1 : 0, cx = ax + dx * 0.7, cq = aq + dq * 0.7;
    const cols = work[0] === 'naming' ? [sallyA, C.primrose] : work[0] === 'learner' ? ['#9a9890', '#c8c4b8'] : [sallyA, sallyB];
    for (let i = 0; i < 8; i++) { gg.mat('weave', cols[i % 3 === 1 ? 1 : 0]); const t0 = -0.35 + i * 0.09; gg.box(cx + dx * t0 - (axisQ ? 0.035 : 0), 0.82, cq + dq * t0 - (axisQ ? 0 : 0.035), cx + dx * (t0 + 0.088) + (axisQ ? 0.035 : 0), 0.89, cq + dq * (t0 + 0.088) + (axisQ ? 0 : 0.035), { faces: 'yYxXzZ' }); }
    if (work[0] === 'naming') { gg.mat('stripe', C.primrose); gg.box(cx - 0.02, 0.89, cq - 0.02, cx + 0.02, 0.891, cq + 0.02); }
  });
  F.lamp(s, 'globe', bench.x, H, bench.q, { drop: 0.9, K: 3000, power: openNow ? 0.8 : 0.1, clip, range: 4.6 });
  F.spot(s, 'work', bench.x + (axisQ ? bs * 0.7 : 0), 0, bench.q + (axisQ ? 0 : 0.7), axisQ ? -bs * Math.PI / 2 : Math.PI, { tags: ['shop', 'sallies', 'work', 'splice'] });
  await tick();

  // ---- sallies hung in a row from a rail across the back, spools on the side wall ----
  const nS = Math.max(4, Math.min(9, Math.floor((2 * iw - 2.0) / 0.42))) - (lot.seed % 2), sx0 = -iw + 0.9, sx1 = iw - 0.9;
  F.draw(s, 'deco', (gg) => { gg.mat('wood', C.brown); gg.box(sx0 - 0.2, H - 0.25, bq - 0.32, sx1 + 0.2, H - 0.19, bq - 0.26, { faces: 'yYzZxX' }); });
  for (let i = 0; i < nS; i++) {
    const x = sx0 + i * (sx1 - sx0) / Math.max(1, nS - 1), b = i % 3 === 2 ? block : sallyB;
    F.prop(s, 'carillon.sally', x, 0, bq - 0.29, 0, { top: H - 0.22, len: 2.1 + (i % 3) * 0.12, a: i === nS - 1 && work[0] === 'naming' ? C.primrose : sallyA, b });
  }
  F.prop(s, 'carillon.spools', bs * (iw - 0.02), 0, Math.min(C0.qc - 1.0, 2.6), -bs * Math.PI / 2, { w: +Math.min(2.4, C0.qc - 2.2).toFixed(1), h: 1.7, seed: lot.seed % 6, cols: ['#d8c8a0', sallyA, sallyB, block, '#e8e0d0', C.slate].join(',') });
  F.sign(s, { kind: 'board', title: 'Washing line', lines: ['By the metre|0.25', 'Five metres|1.25', 'Sally, new|5.00', 'Sally, rewoven|0.50', 'Splice|while you wait'] }, bs * (iw - 0.01), 1.95, Math.min(C0.qc - 1.0, 2.6) + Math.min(1.6, C0.qc - 2.2) / 2 + 0.6, -bs * Math.PI / 2, { w: 0.9, h: 0.62 });
  await tick();

  // ---- the test rope on a practice bell over the far side, the sway card beside it ----
  const tLx = -bs * (iw - 0.7), tQ = Math.max(1.6, C0.qc - 1.0);
  F.prop(s, 'carillon.sally', tLx, 0, tQ, 0, { top: H - 0.05, len: 2.0, a: sallyA, b: sallyB });
  F.draw(s, 'furniture', (gg) => {
    gg.mat('cast', '#3a3632'); gg.box(tLx - bs * 0.55, H - 0.5, tQ - 0.03, -bs * iw, H - 0.44, tQ + 0.03); gg.box(tLx - 0.02, H - 0.5, tQ - 0.02, tLx + 0.02, H - 0.05, tQ + 0.02);
    gg.mat('cast', C.bronze, { rough: -0.3 }); gg.lathe(tLx - bs * 0.4, tQ, [[0.0, H - 0.47], [0.06, H - 0.5], [0.09, H - 0.62], [0.13, H - 0.78], [0.14, H - 0.8]].map(([rr, y]) => [rr, y]), { segs: 12 });
    gg.mat('felt', C.charcoal); gg.box(tLx - 0.4, 0, tQ - 0.4, tLx + 0.4, 0.015, tQ + 0.4, { faces: 'YxXzZ' });
  });
  F.sign(s, { kind: 'notice', title: 'Why ropes sway', lines: ['Rising 5.7 m/s', '2 × 0.0572 × 5.7', '= 0.65 m/s² spinward', 'a tenth of its weight'] }, -bs * (iw - 0.01), 1.55, tQ + 0.9, bs * Math.PI / 2, { w: 0.5, h: 0.42 });
  feltPanels(s, F, -bs, 0.5, tQ - 0.6, [C.oatmeal, shadeHex(C.oatmeal, 0.85)], { y0: 1.3, y1: 2.3 });
  runner(s, F, doorLx, 0.4, servLx, C0.qc - 0.8, C.charcoal, 'rush');
  await tick();

  // ---- people ----
  const keepLx = C0.cm;
  if (openNow) {
    F.spot(s, 'counter', keepLx, 0, C0.qc + 0.7, Math.PI, { tags: ['shop', 'sallies'] });
    F.spot(s, 'customer', servLx, 0, C0.qc - 0.8, 0, { tags: ['shop', 'sallies'] });
    F.spot(s, 'browse', sx0 + 0.6, 0, bq - 1.0, 0, { tags: ['shop', 'sallies'] });
    if (thursday) { queueSpots(s, F, C0, doorLx, servLx, ['shop', 'sallies', 'queue', 'ringer'], 3); F.spot(s, 'watch', bench.x + (axisQ ? -bs * 0.8 : 0.6), 0, bench.q + (axisQ ? 0.4 : -0.8), axisQ ? bs * Math.PI / 2 : 0, { tags: ['shop', 'sallies', 'ringer'] }); }
  }
  if (openNow) F.path(s, [[doorLx, -0.7], [doorLx, 1.0], [servLx, C0.qc - 0.8]], { width: 1.0 });
  if (openNow) F.path(s, [[servLx, C0.qc - 0.8], [C0.gx, C0.qc - 0.8], [C0.gx, C0.qc + 0.7], [keepLx, C0.qc + 0.7]], { width: 0.8 });

  // ---- things to do ----
  const key = 'carillon.sallies.' + info.key, tw = F.L(tLx - bs * 0.4, tQ);
  F.interact(s, servLx, 1.15, C0.qc - 0.5, { radius: 1.0, prompt: () => (open() ? 'Buy line or a sally' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl', CLOSED)]); return; }
    const it = await buy(gm, F, lot.name, 'Bell ropes spliced · sallies rewoven · washing line by the metre', [
      { id: 'm1', name: 'Washing line, one metre', price: 0.25, desc: 'About ten grams a metre, at twenty-five kays a kilo.', line: 'A metre. Somebody needed a bit of string.' },
      { id: 'm5', name: 'Washing line, five metres', price: 1.25, desc: 'Enough for one yard and a knot at each end.', line: 'Five. Measured on the brass, not by eye.' },
      { id: 'sally', name: 'A sally, new', price: 5, desc: '0.2 kg of vat fibre, indigo and cream. For a rope you already have.', line: 'New. Most people bring the old one to be rewoven. Here.' },
      { id: 'tag', name: 'A rope tag for a naming', price: 0.1, desc: 'A card for the ribbon: the child\'s name, the date, "rope back after".', line: 'Write the name in pencil. They always change the spelling.' },
    ], who, W.band);
    if (!it) return;
    const c = F.L(servLx, C0.qc); sfxAt(gm, s, it.id === 'sally' ? 'paper' : 'scissors', c[0], 1.0, c[1], { vol: 0.5 });
    tally(gm, 'carillon_sallies_bought', 1); persist(gm);
  } });
  F.interact(s, keepLx, 1.5, C0.qc + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + who.name : 'Nobody at the counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed + 1, 'cl', CLOSED), 'Open ' + spanWords(HOURS) + '.']); return; }
    const k = (gm.flags[key] = (gm.flags[key] || 0) + 1) + Math.floor(hourOf(gm) / 2);
    const lines = ASK[(lot.seed + k) % ASK.length].concat([REGION[(lot.seed + k) % REGION.length]]);
    if (thursday) lines.push('Thursday. Practice at seven. Everything frayed comes in at four.');
    if (g > 1.0 && k % 2) lines.push('Up here the deck is heavy, ' + g.toFixed(2) + ' g. The ropes hang straighter and the ringers complain more.');
    await say(gm, who, lines);
  } });
  F.interact(s, bench.x, 1.0, bench.q, { radius: 1.4, priority: -0.1, prompt: 'Look at the rope on the bench', onUse: async (gm) => {
    const c = F.L(bench.x, bench.q); sfxAt(gm, s, 'brush', c[0], 0.9, c[1], { vol: 0.4 });
    const gn = givenOf(lot.seed, 'rope'), fn = familyOf(lot.seed, 'rope');
    await say(gm, lot.name, work.slice(1).map((l) => l.replace('{g}', gn).replace('{f}', fn)).concat(['The bench runs along the drum. A rope laid round it creeps a little, the keeper says, and the keeper notices.']));
  } });
  let ringing = 0;
  F.interact(s, tLx, 1.3, tQ - 0.1, { radius: 1.0, priority: 0.05, prompt: 'Pull the test rope', onUse: async (gm) => {
    const t = performance.now(); if (t - ringing < 1800) return; ringing = t;
    sfxAt(gm, s, 'pluck', tw[0], 1.4, tw[1], { vol: 0.3 });
    bellAt(gm, s, tw[0], H - 0.7, tw[1], 'C5', { size: 'hand', vol: 0.75, delay: 0.25 });
    bellAt(gm, s, tw[0], H - 0.7, tw[1], 'C5', { size: 'hand', vol: 0.45, delay: 1.6 });
    await say(gm, open() ? who : lot.name, [pickBy(lot.seed + Math.floor(t / 1000), 'pull', ['The sally rises out of your hands and comes back a hair to spinward. The little bell rings twice, handstroke and back.', 'You pull, the sally rises, and the bell overhead speaks. The rope comes down a touch to one side, the way the card says it will.', 'Handstroke, backstroke. The rope wanders spinward on the way up and you have to meet it there.']),
      open() ? pickBy(lot.seed, 'pk', ['Late. Everyone is late at first.', 'Good. Hold the sally softer.', 'That one is a treble rope. The tenor would take you off your feet.']) : 'The shop is shut, but the rope still works.']);
  } });
  F.interact(s, -bs * (iw - 0.4), 1.5, tQ + 0.9, { radius: 0.9, priority: -0.1, prompt: 'Read the card about swaying', onUse: (gm) => say(gm, lot.name, ['"A rope rising at 5.7 m/s is pushed spinward by 2 × 0.0572 × 5.7 = 0.65 m/s², a tenth of its weight, so a long rope sways. Your ringer knows."']) });

  if (openNow) { const mw = F.L(0, D * 0.4); s.loop('murmur', mw[0], 1.2, mw[1], { vol: thursday ? 0.14 : 0.06, radius: 7, param: 0.1 }); }
  s.zoneBox({ id: lot.id, place: 'carillon-shop-sallies', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? (thursday ? 'ropes for practice' : 'bell ropes · washing line') : 'shut till nine'), ambience: openNow ? 'shop' : 'quiet', cell: info.key, trade: lot.trade, front: lot.front });
  M.done(rid + ' ' + work[0] + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

registerLot('shop.sallies', buildSallies);
export const place = { id: 'carillon-lots-shops-sallies', name: 'Carillon: the rope shop', order: 2, always: true, build() {} };
