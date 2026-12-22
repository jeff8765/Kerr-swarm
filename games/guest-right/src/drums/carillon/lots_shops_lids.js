// Carillon's lid mender (shop.lids): "Lids remade · Cups rimmed · Handles back on". A bench, a bin of clay, a press for
// rims, a wall of odd lids looking for cups (content/drums/carillon.md, section 5). Use: try lids on a lidless cup until
// one fits, buy an odd cup with its lid, read the lost-lid slate (Lids home), watch a rim pressed. By region: peal menders
// keep a hall's numbered lids on pegs (418 for 400 seats); felt menders line lids with felt so they close without a
// sound; lending menders do children's cups with names painted under the rim; ringside menders do flask lids and stay
// open late for the shift.
import { registerLot, say } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, counterAcross, windowBed, queueSpots, buy, cupL } from '../../places/lots_shops_food_kit.js';
import { C, LIDS, GLAZES, where, palOf, pickBy, fullName, givenOf, hourOf, within, spanWords, n0, custom, persist, tally, speaker, meter, sfxAt } from './lots_shops_kit.js';
import { feltPanels, runner, cShell } from './lots_shops_parts.js';

// a cup, with its lid if it has one
function cup(g, x, y, z, glaze, lid) { if (lid) { cupL(g, x, y, z, glaze, lid); return; } g.mat('glaze', glaze, { rough: -0.3 }); g.lathe(x, z, [[0.026, y], [0.036, y + 0.08], [0.034, y + 0.085]], { segs: 8 }); }

const HOURS = { peal: [9, 18], felt: [10, 19], lending: [8, 17], ringside: [10, 23], hands: [9, 18], listening: [9, 16] };
const ASK = [
  ['Bring the lid. Bring the cup. If you\'ve lost one, I have a wall of the other.'],
  ['A cup without a lid is a cold drink in this air. Four times as fast as you would think.', 'So people bring me cups the way they bring a child to the clinic.'],
  ['Clay from the bin, a rim pressed true, fired in the hall kiln on a Tuesday.', 'A new lid is forty grams. Fired, glazed, a kay. Remade from the bits, a tenth.'],
  ['Handles come off. Lids get lost. Cups are nearly never broken. I do not know why.'],
  ['Every lid on that wall fits something. Most of the somethings are in a cupboard waiting.'],
];
const REGION = {
  peal: ['The hall has 418 lids for 400 seats, numbered, and the cook knows which is which.', 'After supper the hall counts its lids. Three nights missing and the number goes on my slate.', 'A naming gets new lids for the family\'s cups. Primrose rims. It is the only time I use primrose.'],
  felt: ['Felt in the lid, so it closes without a click. People here would rather a cold cup than a click.', 'Softly. The baby upstairs. I line lids with offcuts from the felt shop.', 'A lid that clicks wakes a whole stair. A lid that does not is worth the tenth.'],
  lending: ['Children\'s cups. A name under the rim, painted small, so it comes back to the right table.', 'The children lose lids and find each other\'s. I just swap them back.', 'The school sends a crate on Fridays. Forty cups, thirty-one lids.'],
  ringside: ['Flask lids, mostly. The shift drinks out of a flask on the gantry and drops the cap.', 'Open late, because the shift is. Ten till eleven.', 'A flask lid has a thread. You cannot press a thread, you have to cut it. That is why it costs.'],
  hands: ['Point at the cup, hold up the lid. That is the whole conversation and it works.'],
  listening: ['Wide handles for old hands. I put them on for nothing.'],
};
const SLATE = {
  peal: (n) => ['LIDS HOME', 'Hall ' + n + ' · 214, 87 back', 'missing three nights: 33, 302', 'found: one, no number, plum'],
  felt: (n) => ['LIDS HOME', 'softly · ' + n + ' felt lids out', 'missing: the green one', 'it knows what it did'],
  lending: (n) => ['LIDS HOME', 'Class ' + (n % 6 + 1) + ' cups back Friday', 'a lid with a star', 'is not a star cup'],
  ringside: (n) => ['CAPS HOME', 'gantry ' + (n % 9 + 1) + ' · four caps found', 'one is not a cap', 'it is a bolt, please collect'],
};

async function buildLids(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.lids', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'lending'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1) * 0.8;
  const hours = HOURS[rid] || HOURS.peal, open = () => within(hourOf(game), hours), openNow = open();
  const soft = rid === 'felt', kids = rid === 'lending', ring = rid === 'ringside', peal = rid === 'peal';
  const lidCols = r.shuffle(LIDS.slice()), fitsAt = (lot.seed >>> 3) % 3;
  const SH = cShell(shell, s, F, lot, pal, rid, { emblem: 'cup', doorLx: doorSide * (iw - 1.4), frieze: kids ? C.primrose : lidCols[0],
    glow: { sky: openNow ? '#fff2dc' : '#c0b8ac', ground: '#a09080', power: (openNow ? 0.3 : 0.1) * (soft ? 0.7 : 1) } });
  const doorLx = SH.doorLx, clip = SH.clip, kname = fullName(lot.seed, 'lids'), who = speaker(kname.split(' ')[0], rid);
  const K = ring ? 3500 : soft ? 2700 : 2900, bright = soft ? 0.65 : 1;
  await tick();

  // ---- the window: cups in a row, every one with a lid of a different colour ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: lidCols[1], cloth: C.oatmeal });
    F.prop(s, 'carillon.cups', (l0 + l1) / 2, y, 0.5, Math.PI, { w: +(l1 - l0 - 0.3).toFixed(1), d: 0.3, rows: 1, glazes: GLAZES.join(','), lids: lidCols.join(','), seed: lot.seed % 9, full: 0.8 });
  }
  await tick();

  // ---- the counter, the wall of lids behind it ----
  const cwant = Math.min(2 * iw - 1.8, Math.max(3.4, 2 * iw * 0.5)), C0 = counterAcross(s, F, { qc: D - 3.0, gs: -bs, gap: Math.max(0.9, 2 * iw - cwant), look: { body: pal.frame, top: C.ash, trim: lidCols[2], panel: 'paint', panelTint: shadeHex(pal.frame, 1.2) } });
  const servLx = C0.cm - bs * 0.3, tryLx = C0.cm + bs * Math.min(0.8, C0.cw / 2 - 0.4);
  const lwW = Math.min(2 * iw - 0.8, 3.4);
  F.prop(s, 'carillon.lidwall', 0, 0, bq - 0.03, Math.PI, { w: +lwW.toFixed(1), h: 1.9, seed: lot.seed % 11 });
  if (peal) F.draw(s, 'deco', (g) => { g.mat('paper', '#f3ead6'); for (let i = 0; i < 12; i++) g.box(-lwW / 2 + 0.2 + i * (lwW - 0.4) / 11 - 0.03, 2.62, bq - 0.07, -lwW / 2 + 0.2 + i * (lwW - 0.4) / 11 + 0.03, 2.66, bq - 0.065, { faces: 'z' }); });
  F.light(s, 0, 2.7, bq - 1.0, { K, power: (openNow ? 0.7 : 0.1) * bright, range: 3.4, clip, lamp: true });
  // three lids to try against a cup with none, on the counter
  F.draw(s, 'detail', (g) => {
    cup(g, tryLx, C0.CT, C0.qc - 0.08, GLAZES[lot.seed % GLAZES.length], null);
    for (let k = 0; k < 3; k++) { const x = tryLx - bs * (0.22 + k * 0.13); g.mat('glaze', lidCols[k + 3], { rough: -0.25 }); g.cyl(x, C0.CT, C0.qc - 0.1, 0.04 + (k - fitsAt) * 0.006 + 0.002, 0.012, { segs: 9 }); if (soft) { g.mat('felt', C.charcoal); g.cyl(x, C0.CT + 0.012, C0.qc - 0.1, 0.03, 0.003, { segs: 8 }); } }
    g.mat('paper', '#f3ead6'); g.box(servLx - 0.14, C0.CT, C0.qc - 0.08, servLx + 0.14, C0.CT + 0.01, C0.qc + 0.1, { faces: 'Y' });
  });
  for (const dx of [-0.25, 0.25]) { const x = C0.cm + dx * C0.cw; F.prop(s, 'shops-food.shade', x, H, C0.qc, 0, { L: 0.9, col: ring ? C.indigo : soft ? C.charcoal : C.bronze }); F.lamp(s, 'bulb', x, H - 1.0, C0.qc, { clip, power: (openNow ? 0.75 : 0.2) * bright, K, range: 3.6 }); }
  await tick();

  // ---- the bench down one side: the rim press, the clay bin, cups waiting ----
  const bx = bs * (iw - 0.45), bq0 = 1.3, bq1 = Math.max(bq0 + 1.6, C0.qc - 0.7);
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', C.ash, { rough: -0.1 }); g.box(bx - 0.4, 0.84, bq0, bx + 0.4, 0.89, bq1, { bevel: 0.008 });
    g.mat('wood', shadeHex(C.brown, 0.8)); for (const q of [bq0 + 0.1, bq1 - 0.1]) for (const sx of [-0.32, 0.32]) g.box(bx + sx - 0.03, 0, q - 0.03, bx + sx + 0.03, 0.84, q + 0.03, { faces: 'xXzZ' });
    g.box(bx - 0.34, 0.2, bq0 + 0.1, bx + 0.34, 0.23, bq1 - 0.1, { faces: 'yY' });
    for (let i = 0; i < 6; i++) { const q = bq0 + 0.9 + i * Math.max(0.12, (bq1 - bq0 - 1.2) / 6); if (q > bq1 - 0.2) break; cup(g, bx - bs * 0.15 + (i % 2) * 0.12, 0.89, q, kids ? [C.primrose, '#9ac8a0', '#a0b8e0'][i % 3] : GLAZES[(i + lot.seed) % GLAZES.length], i % 3 === 0 ? null : lidCols[i % lidCols.length]); }
    for (let i = 0; i < 8; i++) { g.mat('glaze', GLAZES[i % GLAZES.length]); g.box(bx - 0.06 - 0.1 + (i % 4) * 0.08, 0.23, bq0 + 0.3 + Math.floor(i / 4) * 0.25, bx - 0.1 + (i % 4) * 0.08, 0.29, bq0 + 0.36 + Math.floor(i / 4) * 0.25, { bevel: 0.005 }); }
  });
  F.solid(s, bx - 0.4, 0, bq0, bx + 0.4, 0.89, bq1);
  F.prop(s, 'carillon.rimpress', bx, 0.89, bq0 + 0.45, -bs * Math.PI / 2, { col: ring ? C.slate : '#3a3632' });
  F.prop(s, 'carillon.claybin', bx - bs * 0.2, 0, bq1 + 0.4, -bs * Math.PI / 2, {});
  F.prop(s, 'stool', bx - bs * 0.75, 0, (bq0 + bq1) / 2, bs * Math.PI / 2, { wood: C.brown, h: 0.62 });
  F.spot(s, 'work', bx - bs * 0.75, 0, bq0 + 0.5, bs * Math.PI / 2, { tags: ['shop', 'lids', 'work', 'press'] });
  F.lamp(s, 'globe', bx - bs * 0.3, H, (bq0 + bq1) / 2, { drop: 0.9, K, power: (openNow ? 0.75 : 0.1) * bright, clip, range: 4.0 });
  await tick();

  // ---- the other wall: a dresser of mended cups, the lost-lid slate, felt panels ----
  const ox = -bs * (iw - 0.2), dq = Math.max(2.4, (1.0 + C0.qc - 0.6) / 2);
  F.prop(s, 'shops-food.shelf', -bs * (iw - 0.18), 0, dq, bs * Math.PI / 2, { w: 1.6, h: 1.9, d: 0.32, n: 5, wood: C.brown, lip: lidCols[4], fill: 'cups', seed: lot.seed % 5 });
  const sl = (SLATE[rid] || SLATE.lending)(40 + (lot.seed % 400));
  F.sign(s, { kind: 'chalk', title: sl[0], lines: sl.slice(1) }, ox + bs * 0.19, 1.65, Math.min(C0.qc - 0.7, dq + 1.45), bs * Math.PI / 2, { w: 0.62, h: 0.74 });
  if (dq - 1.1 > 1.0) feltPanels(s, F, -bs, 0.5, dq - 1.0, [lidCols[0], C.oatmeal], { y0: 1.3, y1: 2.3, off: soft ? 0.1 : 0.05 });
  if (kids) F.draw(s, 'detail', (g) => { g.mat('wood', C.primrose); g.box(ox + bs * 0.3 - 0.25, 0, 1.0, ox + bs * 0.3 + 0.25, 0.4, 1.4, { bevel: 0.02 }); for (let k = 0; k < 4; k++) cup(g, ox + bs * 0.3 - 0.15 + k * 0.1, 0.4, 1.2, [C.primrose, '#9ac8a0', '#a0b8e0', C.rose][k], null); });
  if (ring) F.draw(s, 'detail', (g) => { for (let k = 0; k < 5; k++) { g.mat('brushed', '#8a9098'); g.cyl(ox + bs * 0.35, 0, 1.0 + k * 0.16, 0.045, 0.3, { segs: 8 }); g.mat('cast', [C.indigo, C.slate, '#c8402a', C.pewter, C.bronze][k]); g.cyl(ox + bs * 0.35, 0.3, 1.0 + k * 0.16, 0.047, 0.05, { segs: 8 }); } });
  runner(s, F, doorLx, 0.4, servLx, C0.qc - 0.8, soft ? C.charcoal : lidCols[1], 'rush');
  await tick();

  // ---- people ----
  const keepLx = C0.cm;
  if (openNow) {
    F.spot(s, 'counter', keepLx, 0, C0.qc + 0.7, Math.PI, { tags: ['shop', 'lids'] });
    F.spot(s, 'customer', servLx, 0, C0.qc - 0.8, 0, { tags: ['shop', 'lids'] });
    F.spot(s, 'browse', -bs * (iw - 0.85), 0, dq, -bs * Math.PI / 2, { tags: ['shop', 'lids'] });
    queueSpots(s, F, C0, doorLx, servLx, ['shop', 'lids', 'queue'], kids ? 3 : 2);
  }
  if (openNow) F.path(s, [[doorLx, -0.7], [doorLx, 1.0], [servLx, C0.qc - 0.8]], { width: 1.0 });
  if (openNow) F.path(s, [[servLx, C0.qc - 0.8], [C0.gx, C0.qc - 0.8], [C0.gx, C0.qc + 0.7], [keepLx, C0.qc + 0.7]], { width: 0.8 });

  // ---- things to do ----
  const key = 'carillon.lids.' + info.key, tw = F.L(tryLx, C0.qc);
  F.interact(s, servLx, 1.15, C0.qc - 0.5, { radius: 1.0, prompt: () => (open() ? 'Buy a cup with a lid' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['Shut. A cup on the step with a lid that does not match, and a card: "Somebody\'s. Not mine."', 'Open ' + spanWords(hours) + '.']); return; }
    const it = await buy(gm, F, lot.name, 'Lids remade · cups rimmed · handles back on', [
      { id: 'odd', name: 'An odd cup with a lid that fits', price: 0.4, desc: 'Off the wall and out of the cupboard: they found each other.', give: 'lidded-cup', line: 'They have been waiting for each other since the spring. Take them both.' },
      { id: 'lid', name: 'A lid remade', price: 0.1, desc: 'From the bits, pressed to your rim. Bring the cup.', line: 'Bring the cup and I will press it true. A tenth.' },
      { id: 'new', name: 'A lid, new', price: 1.0, desc: 'Forty grams of new clay at twenty-five kays a kilo, fired and glazed.', line: 'New. You could try the wall first. Most people find one.' },
      soft ? { id: 'felt', name: 'Felt lining for a lid', price: 0.05, desc: 'So it closes without a sound.', line: 'Softly. There.' }
        : ring ? { id: 'cap', name: 'A flask cap, threaded', price: 0.3, desc: 'Cut, not pressed. For the gantry.', line: 'Do not drop this one.' }
        : kids ? { id: 'name', name: 'A name painted under a rim', price: 0.05, desc: 'Small, in the cup\'s own glaze.', line: 'What name. Spell it. Again, slower.' }
        : { id: 'handle', name: 'A handle back on', price: 0.15, desc: 'Clay and a Tuesday firing.', line: 'Leave it with me till Wednesday.' },
    ], who, W.band);
    if (!it) return;
    sfxAt(gm, s, it.id === 'odd' ? 'cup' : 'clunk', tw[0], 1.0, tw[1], { vol: soft ? 0.25 : 0.5 });
    custom(gm, 'Lids'); tally(gm, 'carillon_lids_bought', 1); persist(gm);
  } });
  F.interact(s, keepLx, 1.5, C0.qc + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + who.name : 'Nobody at the counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['Nobody at the counter. Open ' + spanWords(hours) + '.']); return; }
    const k = (gm.flags[key] = (gm.flags[key] || 0) + 1) + Math.floor(hourOf(gm) / 3), reg = REGION[rid] || REGION.lending;
    await say(gm, who, ASK[(lot.seed + k) % ASK.length].concat([reg[(lot.seed + k) % reg.length]]));
  } });
  let tries = 0;
  F.interact(s, tryLx, 1.15, C0.qc - 0.45, { radius: 0.9, priority: 0.05, prompt: 'Try a lid on the cup', onUse: async (gm) => {
    const k = tries % 3; tries++;
    sfxAt(gm, s, soft ? 'lid-down' : k === fitsAt ? 'lid-down' : 'clunk', tw[0], 1.0, tw[1], { vol: soft ? 0.2 : 0.45 });
    const name = ['the ' + ['first', 'second', 'third'][k] + ' lid'][0];
    if (k === fitsAt) { await say(gm, lot.name, ['You set ' + name + ' on the cup. It drops in and sits, a whisper of a fit.', open() ? 'The keeper nods. "That one. They can go home together for four tenths."' : 'The shop is shut. You leave them together on the counter.']); }
    else await say(gm, lot.name, [pickBy(lot.seed + tries, 'nf', ['You set ' + name + ' on the cup. It rocks.', 'Too small: ' + name + ' drops inside the rim and rattles.', 'Too wide: ' + name + ' sits on the cup like a hat.']), 'There are ' + n0(200 + (lot.seed % 300)) + ' lids on the wall. One of them is right.']);
  } });
  F.interact(s, bx, 1.1, bq0 + 0.45, { radius: 1.0, priority: -0.1, prompt: 'Watch a rim pressed', onUse: async (gm) => {
    const c = F.L(bx, bq0 + 0.45); sfxAt(gm, s, 'clunk', c[0], 1.0, c[1], { vol: soft ? 0.2 : 0.5 });
    await say(gm, open() ? who : lot.name, ['Clay from the bin, a turn of the wheel, and the press brings the jaws down on a cup\'s rim until it is true again.', kids ? 'Under the rim, painted very small: "' + givenOf(lot.seed + tries, 'kid') + '". The keeper turns it so the name faces the wall to dry.' : peal ? 'The press is set to the hall\'s cup. Every one of the four hundred is the same size, which is the point.' : 'It goes on the shelf for the Tuesday firing at the hall kiln.']);
  } });
  F.interact(s, ox + bs * 0.5, 1.5, Math.min(C0.qc - 0.7, dq + 1.45), { radius: 1.0, priority: -0.1, prompt: 'Read the lost-lid slate', onUse: async (gm) => {
    custom(gm, 'Lids home');
    await say(gm, lot.name, [sl.slice(1).join(' · '), 'Every lid has a numbered peg on its hall\'s wall, and the wall is counted after supper.']);
  } });

  if (openNow && !soft) { const mw = F.L(0, D * 0.4); s.loop('murmur', mw[0], 1.2, mw[1], { vol: 0.06, radius: 7, param: 0.1 }); }
  s.zoneBox({ id: lot.id, place: 'carillon-shop-lids', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'lids remade · cups rimmed' : 'shut till ' + spanWords(hours).split(' till ')[0]), ambience: soft || !openNow ? 'quiet' : 'shop', cell: info.key, trade: lot.trade, front: lot.front });
  M.done(rid + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

registerLot('shop.lids', buildLids);
export const place = { id: 'carillon-lots-shops-lids', name: 'Carillon: the lid mender', order: 2, always: true, build() {} };
