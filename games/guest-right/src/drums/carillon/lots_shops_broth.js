// Carillon's pepper-broth stall (shop.broth): a jacketed pot hung on the 65 degree loop behind the counter, lidded cups in
// rows, a pepper rack, a ledge with stools, and the region's corner. "Pepper broth 0.25 · lidded" (content/drums/carillon.md,
// section 5). Peal quarters carry Thursday cups to the houses that voted against the bells; the hand quarters order by
// pointing and call the keeper with a lamp-push; lending has half cups and a child's step; ringside never shuts.
import { registerLot, say } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, counterAcross, windowBed, queueSpots, buy, cupL, crockL } from '../../places/lots_shops_food_kit.js';
import { C, FELTS, LIDS, where, palOf, pickBy, fullName, hourOf, dayName, within, spanWords, n0, find, custom, hasItem, persist, tally, signed, speaker, meter, sfxAt, bellAt } from './lots_shops_kit.js';
import { handBellL } from './lots_shops_props.js';
import { feltPanels, runner, tallTable, cShell } from './lots_shops_parts.js';
import { BROTH_HOURS, BROTH_ASK, BROTH_REGION, BROTH_CLOSED, BROTH_CARD, BROTH_POT, BROTH_RETURN, BROTH_NOTICE, BROTH_THIRD, BROTH_THURSDAY } from './lots_shops_words.js';

async function buildBroth(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.broth', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'lending'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1);
  const hours = BROTH_HOURS[rid] || BROTH_HOURS.lending, open = () => within(hourOf(game), hours), openNow = within(hourOf(game), hours);
  const hands = rid === 'hands', felts = FELTS[rid] || FELTS.lending, lids = [felts[1], C.bronze, LIDS[r.i(0, LIDS.length - 1)], felts[0], C.violet];
  const bright = hands ? 1.25 : rid === 'felt' ? 0.7 : 1, K = hands ? 4000 : rid === 'ringside' ? 3500 : 2900;
  const SH = cShell(shell, s, F, lot, pal, rid, { emblem: 'cup', doorLx: doorSide * (iw - 1.4), felt: [felts[0], felts[1], felts[2]], pipeSide: bs, pipe: '#c47a45', frieze: hands ? null : felts[1],
    glow: { sky: openNow ? '#fff2dc' : '#c8bcb0', ground: '#a89880', power: (openNow ? 0.3 : 0.12) * bright } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = fullName(lot.seed, 'broth'), who = speaker(kname.split(' ')[0], rid);
  const talk = (lines) => say(game, who, hands ? lines.map((l) => (l.startsWith('(signed)') ? l : signed(l))) : lines);
  await tick();

  // ---- the window: lidded cups on a cloth, steam-dark glass; in the hand quarters a plain bed so a hand reads against it ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: hands ? C.cream : felts[0], cloth: hands ? C.glove : C.cream });
    F.draw(s, 'detail', (g) => { const n = Math.max(2, Math.floor((l1 - l0) / 0.22)); for (let i = 0; i < n; i++) cupL(g, l0 + 0.12 + i * (l1 - l0 - 0.24) / (n - 1), y, 0.42 + (i % 2) * 0.16, ['#e8dfcb', '#d8d0bc', '#bcb2a1'][i % 3], lids[i % lids.length]); if (l1 - l0 > 1.2) crockL(g, (l0 + l1) / 2, y, 0.6, 0.11, 0.26, C.umber, 'glaze'); });
  }
  await tick();

  // ---- the counter, cups and lids on it, the pepper, the bell (a lamp-push in the hand quarters) ----
  const cwant = Math.min(2 * iw - 1.6, Math.max(4.6, 2 * iw * 0.62)), C0 = counterAcross(s, F, { qc: D - 3.0, gs: -bs, gap: Math.max(0.9, 2 * iw - cwant), look: { body: pal.frame, top: C.ash, trim: C.bronze, panel: 'tile', panelTint: pal.dado } });
  const cupW = Math.min(1.0, C0.cw * 0.32), cupLx = C0.cm + bs * (C0.cw / 2 - cupW / 2 - 0.15), servLx = C0.cm - bs * 0.2;
  F.prop(s, 'carillon.cups', cupLx, C0.CT, C0.qc - 0.02, Math.PI, { w: +cupW.toFixed(1), d: 0.34, rows: 3, full: openNow ? 0.92 : 0.6, lids: lids.join(','), seed: lot.seed % 6 });
  F.prop(s, 'carillon.pepper', C0.cm - bs * Math.min(0.9, C0.cw / 2 - 0.4), C0.CT, C0.qc + 0.12, Math.PI, { w: 0.6 });
  F.draw(s, 'detail', (g) => {
    const tx = servLx; g.mat('wood', C.ash); g.box(tx - 0.22, C0.CT, C0.qc - 0.16, tx + 0.22, C0.CT + 0.02, C0.qc + 0.14, { faces: 'xXzZY' });
    for (let i = 0; i < 12; i++) { g.mat('glaze', lids[i % lids.length], { rough: -0.25 }); g.cyl(tx - 0.16 + (i % 4) * 0.105, C0.CT + 0.02, C0.qc - 0.1 + Math.floor(i / 4) * 0.1, 0.04, 0.012, { segs: 7 }); }
    if (!hands) handBellL(g, tx + bs * 0.45, C0.CT, C0.qc - 0.12, 0.04, C.bronze, C.brown);
    else { g.mat('cast', C.pewter); g.box(tx + bs * 0.45 - 0.05, C0.CT, C0.qc - 0.17, tx + bs * 0.45 + 0.05, C0.CT + 0.03, C0.qc - 0.07); g.mat('diffuser', C.violet, { emissive: 2.5 }); g.cyl(tx + bs * 0.45, C0.CT + 0.03, C0.qc - 0.12, 0.03, 0.015, { segs: 8 }); }
  });
  for (const dx of [-0.28, 0.28]) { const x = C0.cm + dx * C0.cw; F.prop(s, 'shops-food.shade', x, H, C0.qc, 0, { L: 0.95, col: hands ? C.pewter : rid === 'ringside' ? C.indigo : C.bronze }); F.lamp(s, 'bulb', x, H - 1.05, C0.qc, { clip, power: (openNow ? 0.8 : 0.25) * bright, K, range: 3.8 }); }
  await tick();

  // ---- behind: the pot on the loop (two in peal and ringside), a dresser of cups, the price board ----
  const potLx = C0.cm + bs * 0.35, twoPots = rid === 'peal' || rid === 'ringside';
  // the pots stand on a tiled plinth so they show over the counter; the loop comes up through it
  const plW = twoPots ? 2.0 : 1.1, plLx = potLx - bs * (twoPots ? 0.42 : 0);
  F.draw(s, 'furniture', (g) => { g.mat('tile', pal.dado); g.box(plLx - plW / 2, 0, bq - 1.15, plLx + plW / 2, 0.32, bq - 0.02, { bevel: 0.01 }); g.mat('cast', C.bronze); g.box(plLx - plW / 2 - 0.01, 0.3, bq - 1.16, plLx + plW / 2 + 0.01, 0.34, bq - 0.02, { faces: 'yYzxX' }); });
  F.solid(s, plLx - plW / 2, 0, bq - 1.15, plLx + plW / 2, 0.34, bq);
  F.prop(s, 'carillon.brothpot', potLx, 0.34, bq - 0.6, Math.PI, { r: 0.34, felt: felts[0] });
  if (twoPots) F.prop(s, 'carillon.brothpot', potLx - bs * 0.95, 0.34, bq - 0.55, Math.PI, { r: 0.24, felt: felts[1] });
  const bcW = Math.min(1.8, 2 * iw - 3.2), bcLx = -bs * (iw - bcW / 2 - 0.1);
  F.prop(s, 'shops-food.shelf', bcLx, 0, bq - 0.18, Math.PI, { w: +bcW.toFixed(1), h: 2.0, d: 0.32, n: 5, wood: C.brown, lip: lids[0], fill: 'cups', seed: lot.seed % 5 });
  const third = BROTH_THIRD[rid] || BROTH_THIRD.lending;
  F.sign(s, { kind: 'board', title: hands ? 'Point · hold up fingers' : 'Pepper broth', lines: ['Pepper broth|0.25', 'Two cups|0.50', third.name + '|' + third.price.toFixed(2), 'Lid on|always'], palette: pal.sign }, potLx, 2.2, bq - 0.02, Math.PI, { w: 1.1, h: 0.6 });
  F.light(s, potLx, 2.6, bq - 0.9, { K: 3000, power: (openNow ? 0.8 : 0.15) * bright, range: 2.8, clip, lamp: true });
  F.spot(s, 'work', potLx - bs * 0.1, 0, bq - 1.35, Math.PI, { tags: ['shop', 'broth', 'work', 'pour'] });
  await tick();

  // ---- the ledge along one wall with stools; a chalk notice over it ----
  const lx = bs * (iw - 0.22), lq0 = 1.3, lq1 = Math.max(lq0 + 1.2, C0.qc - 0.9);
  F.draw(s, 'furniture', (g) => { g.mat('wood', C.ash, { rough: -0.1 }); g.box(lx - 0.2, 1.02, lq0, lx + 0.2, 1.06, lq1, { bevel: 0.008 }); g.mat('cast', C.bronze); for (const q of [lq0 + 0.2, lq1 - 0.2]) g.box(lx + bs * 0.12 - 0.015, 0.7, q - 0.015, lx + bs * 0.12 + 0.015, 1.02, q + 0.015); });
  F.solid(s, lx - 0.2, 0.9, lq0, lx + 0.2, 1.06, lq1);
  const nst = Math.max(1, Math.floor((lq1 - lq0) / 0.75));
  for (let k = 0; k < nst; k++) { const q = lq0 + 0.4 + k * (lq1 - lq0 - 0.8) / Math.max(1, nst - 1); F.prop(s, 'stool', lx - bs * 0.45, 0, q, 0, { wood: C.brown, h: 0.72 }); if (openNow) F.spot(s, 'sit', lx - bs * 0.45, 0.72, q, bs * Math.PI / 2, { tags: ['shop', 'broth', 'drink'] }); }
  F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) if (r.chance(0.7)) cupL(g, lx, 1.06, lq0 + 0.3 + k * (lq1 - lq0 - 0.6) / 2, '#e8dfcb', lids[(k + 2) % lids.length]); });
  F.lamp(s, 'globe', lx - bs * 0.5, H, (lq0 + lq1) / 2, { drop: 0.7, K, power: (openNow ? 0.7 : 0.12) * bright, clip, range: 4.5 });
  const nb = BROTH_NOTICE[rid] || BROTH_NOTICE.lending, nbk = nb[(lot.seed >>> 3) % nb.length];
  F.sign(s, { kind: 'chalk', title: nbk[0], lines: nbk.slice(1) }, bs * (iw - 0.01), 1.7, (lq0 + lq1) / 2, -bs * Math.PI / 2, { w: 0.62, h: 0.78 });
  await tick();

  // ---- felt on battens down the ledge wall either side of the notice, a runner to the counter, tall tables in the open floor ----
  const qn = (lq0 + lq1) / 2, fc = [felts[0], felts[2], felts[1]];
  if (qn - 0.5 > 0.9) feltPanels(s, F, bs, 0.45, qn - 0.45, fc, { y0: 1.3, y1: 2.3 });
  if (C0.qc - 0.35 > qn + 1.2) feltPanels(s, F, bs, qn + 0.45, C0.qc - 0.35, fc.slice(1).concat(fc[0]), { y0: 1.3, y1: 2.3 });
  feltPanels(s, F, -bs, 0.45, C0.qc - 0.35, fc.slice(2).concat(fc.slice(0, 2)), { y0: 1.3, y1: 2.3 });
  runner(s, F, doorLx, 0.5, servLx, C0.qc - 0.7, hands ? C.pewter : felts[0], rid === 'listening' ? 'rush' : 'felt');
  { const xa = -bs * (iw - 1.55), xb = -bs * Math.max(0.6, Math.abs(doorLx) < 1 ? 1.4 : 0.6), span = Math.abs(xa - xb), tq = Math.max(2.8, C0.qc - 2.2);
    if (span > 0.4 && rid !== 'listening' && rid !== 'felt') { const n = Math.min(3, 1 + Math.floor(span / 1.7)); for (let k = 0; k < n; k++) tallTable(s, F, n === 1 ? (xa + xb) / 2 : xa + (xb - xa) * k / (n - 1), tq - (k % 2 ? 0.7 : 0) - (D > 10.5 && k === 1 ? 0.6 : 0), { lids, spots: openNow && k < 2, three: k === 0, tags: ['shop', 'broth', 'drink'] }); } }
  await tick();

  // ---- the region's corner ----
  const RC = await brothCorner(s, F, r, rid, { iw, bs, C0, lids, felts, clip, openNow, info }, tick);
  await tick();

  // ---- people ----
  const keepLx = C0.cm + bs * 0.2;
  if (openNow) {
    F.spot(s, 'counter', keepLx, 0, C0.qc + 0.72, Math.PI, { tags: ['shop', 'broth'] });
    for (const dx of [-0.5, 0.5]) F.spot(s, 'customer', servLx + dx, 0, C0.qc - 0.85, 0, { tags: ['shop', 'broth'] });
    queueSpots(s, F, C0, doorLx, servLx, ['shop', 'broth', 'queue'], rid === 'peal' || rid === 'ringside' ? 4 : 3);
  }
  if (openNow) F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [(doorLx + servLx) / 2, 2.0], [servLx, C0.qc - 0.85]], { width: 1.1 });
  if (openNow) F.path(s, [[servLx, C0.qc - 0.85], [C0.gx, C0.qc - 0.85], [C0.gx, C0.qc + 0.75], [keepLx, C0.qc + 0.72], [potLx - bs * 0.1, bq - 1.35]], { width: 0.8 });
  if (openNow) F.path(s, [[(doorLx + servLx) / 2, 2.0], [lx - bs * 0.9, (lq0 + lq1) / 2]], { width: 0.9 });
  if (RC.spot) F.path(s, [[(doorLx + servLx) / 2, 2.0], RC.spot], { width: 0.9 });

  // ---- things to do ----
  const key = 'carillon.broth.' + info.key, back0 = 600 + (lot.seed % 900);
  F.interact(s, servLx, 1.15, C0.qc - 0.5, { radius: 1.0, prompt: () => (open() ? (hands ? 'Point at the pot' : 'Buy a cup of broth') : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed + Math.floor(hourOf(gm)), 'closed', BROTH_CLOSED[rid] || BROTH_CLOSED.lending)]); return; }
    const items = [
      { id: 'broth', name: 'Pepper broth', price: 0.25, desc: 'Black pepper, ginger, vat stock held since the morning. Lidded.', give: 'lidded-cup', line: hands ? signed('One cup. Lid on. Bring it back to any stall.') : pickBy(lot.seed, 'buy', ['Lid on. Bring the cup back to any stall.', 'Lid on until it reaches your mouth.', 'There. Hold it by the lid, the cup is hot.', 'A quarter. The cup is lent.']) },
      { id: 'two', name: 'Two cups', price: 0.5, desc: 'After a long piece, two. Both lidded.', give: 'lidded-cup', line: hands ? signed('Two. One for you and one for whoever is waiting.') : 'Two. After a long piece, two. Mind the lids.' },
      Object.assign({ give: 'lidded-cup' }, third),
    ];
    const it = await buy(gm, F, lot.name, 'Pepper broth 0.25 · lidded · cups lent', items, who, W.band);
    if (!it) return;
    const w = F.L(potLx, bq - 0.4); sfxAt(gm, s, 'pour', w[0], 1.1, w[1], { vol: 0.5 }); const c = F.L(servLx, C0.qc); sfxAt(gm, s, 'lid-down', c[0], 1.0, c[1]);
    tally(gm, 'carillon_broth_cups', it.id === 'two' ? 2 : 1);
    if (it.id === 'thursday') custom(gm, 'The Thursday cup');
    persist(gm);
  } });
  F.interact(s, keepLx, 1.5, C0.qc + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + who.name : 'Nobody at the counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'closed2', BROTH_CLOSED[rid] || BROTH_CLOSED.lending), 'Open ' + spanWords(hours) + '.']); return; }
    const k = Math.floor(hourOf(gm) / 3) + (gm.flags[key + '.t'] = (gm.flags[key + '.t'] || 0) + 1);
    const ask = BROTH_ASK[(lot.seed + k) % BROTH_ASK.length], reg = pickBy(lot.seed + k, 'reg', BROTH_REGION[rid] || BROTH_REGION.lending);
    await talk(ask.concat([reg]));
  } });
  const pw = F.L(potLx, bq - 0.72);
  F.interact(s, potLx, 1.3, bq - 1.3, { radius: 1.6, priority: -0.1, prompt: 'Ask what the pot costs', onUse: async (gm) => {
    const v = gm.audio ? sfxAt(gm, s, 'lid-up', pw[0], 1.1, pw[1], { vol: 0.5 }) : null; void v;
    await talk(pickBy(lot.seed, 'pot', BROTH_POT)); find(gm, 'free-heat');
  } });
  F.interact(s, cupLx, 1.9, C0.qc - 0.3, { radius: 1.2, priority: -0.2, prompt: 'Read the card over the lids', onUse: async (gm) => { custom(gm, 'Lids'); await say(gm, lot.name, [pickBy(lot.seed, 'card', BROTH_CARD)]); } });
  F.interact(s, cupLx - bs * 0.3, 1.1, C0.qc - 0.6, { radius: 0.9, priority: hasItem(game, 'lidded-cup') ? 0.2 : -0.4, prompt: (gm) => (hasItem(gm, 'lidded-cup') ? 'Bring the cup back' : 'Read the cup slate'), onUse: async (gm) => {
    const back = back0 + tally(gm, key + '.back', 0);
    if (hasItem(gm, 'lidded-cup')) {
      gm.inv.take('lidded-cup'); const n = tally(gm, key + '.back', 1); const c = F.L(cupLx, C0.qc); sfxAt(gm, s, 'cup', c[0], 1.0, c[1]);
      await say(gm, who, [pickBy(lot.seed + n, 'ret', BROTH_RETURN), 'The slate by the rack: "Cups out this week ' + n0(back0 + 40 + (lot.seed % 30)) + ' · back ' + n0(back + 1) + '."']); persist(gm); return;
    }
    await say(gm, lot.name, ['The slate by the rack: "Cups out this week ' + n0(back0 + 40 + (lot.seed % 30)) + ' · back ' + n0(back) + '. Any cup to any stall."']);
  } });
  if (RC.use) F.interact(s, RC.use.lx, RC.use.y, RC.use.q, Object.assign({ radius: 1.1, priority: -0.15 }, RC.use.o));

  // ---- sound and the zone ----
  const kw = F.L(potLx, bq - 0.6);
  if (openNow) s.loop('kitchen', kw[0], 1.0, kw[1], { vol: rid === 'felt' ? 0.05 : 0.11, radius: 6 });
  if (openNow && rid !== 'felt' && rid !== 'hands') { const mw = F.L(0, D * 0.4); s.loop('murmur', mw[0], 1.2, mw[1], { vol: rid === 'ringside' || rid === 'peal' ? 0.16 : 0.1, radius: 7, param: 0.15 }); }
  s.zoneBox({ id: lot.id, place: 'carillon-shop-broth', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? (hands ? 'pepper broth · point to order' : 'pepper broth 0.25 · lidded') : 'shut till ' + spanWords(hours).split(' till ')[0]), ambience: openNow ? 'shop' : 'quiet', reverb: rid === 'felt' ? 'felt' : 'room', cell: info.key, trade: lot.trade, front: lot.front });
  void bellAt; void dayName;
  M.done(rid + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

// The region's corner along the wall opposite the ledge. Returns { spot: [lx, q] for a walkway, use: an interaction }.
async function brothCorner(s, F, r, rid, o, tick) {
  const { iw, bs, C0, lids, felts, clip, openNow, info } = o, wx = -bs * (iw - 0.13), q0 = 1.6, q1 = Math.max(q0 + 1.4, C0.qc - 0.9), qm = (q0 + q1) / 2;
  const out = { spot: [-bs * (iw - 1.0), qm], use: null };
  if (rid === 'peal') {
    // sashes on hooks in the block choir's two colours, a satchel of sheets, and the tray of Thursday cups on a side table
    const sash = [felts[1], C.bronze];
    F.draw(s, 'deco', (g) => {
      for (let k = 0; k < 3; k++) { const q = q0 + 0.2 + k * 0.32; g.mat('cast', C.bronze); g.box(wx, 1.95, q - 0.02, wx - bs * 0.08, 1.99, q + 0.02);
        g.mat('stripe', sash[k % 2], { sway: 0.2 }); g.sheet([wx - bs * 0.06, 1.97, q - 0.06], [wx - bs * 0.06, 1.97, q + 0.06], [wx - bs * 0.07, 1.2, q + 0.06], [wx - bs * 0.07, 1.2, q - 0.06], { nu: 1, nv: 3, ripple: 0.01 });
        g.mat('weave', sash[(k + 1) % 2]); g.box(wx - bs * 0.071, 1.2, q - 0.06, wx - bs * 0.075, 1.32, q + 0.06, { faces: 'xX' }); }
      g.mat('weave', C.plum); g.box(wx - bs * 0.02, 1.3, q1 - 0.5, wx - bs * 0.16, 1.62, q1 - 0.2, { faces: 'xXyYzZ', bevel: 0.01 }); g.mat('paper', '#f3ead6'); g.box(wx - bs * 0.05, 1.62, q1 - 0.47, wx - bs * 0.13, 1.68, q1 - 0.23, { faces: 'yYzZ' });
    });
    const tx = -bs * (iw - 0.45), tq = q1 - 0.9;
    F.prop(s, 'table', tx, 0, tq, 0, { w: 0.62, d: 0.62, h: 0.74, wood: C.brown });
    F.draw(s, 'detail', (g) => { g.mat('wood', C.ash); g.box(tx - 0.26, 0.74, tq - 0.22, tx + 0.26, 0.76, tq + 0.22, { faces: 'xXzZY' }); for (let i = 0; i < 12; i++) { const x = tx - 0.2 + (i % 4) * 0.13, z = tq - 0.14 + Math.floor(i / 4) * 0.14; cupL(g, x, 0.76, z, '#e8dfcb', lids[i % lids.length]); g.mat('paper', '#f3ead6'); g.box(x - 0.02, 0.76, z + 0.04, x + 0.02, 0.762, z + 0.065, { faces: 'Y' }); } });
    out.use = { lx: tx, y: 1.0, q: tq, o: { prompt: 'Read the tray of Thursday cups', onUse: async (gm) => { custom(gm, 'The Thursday cup'); await say(gm, 'Thursday cups', [pickBy(info.key.length + Math.floor(hourOf(gm)), 'th', BROTH_THURSDAY), dayName(gm) === 'Thursday' && hourOf(gm) >= 22 ? 'The court has just sat. A ringer in gloves is loading the tray.' : 'They go up after the Thursday court, at a quarter past ten.']); } } };
  } else if (rid === 'hands') {
    // a round mirror high in the corner, a slate and chalk on a shelf, pictures of the cups and pots on a plain card
    F.draw(s, 'deco', (g) => {
      g.mat('brushed', '#e8ecf0', { rough: -0.45 }); g.push(); g.move(wx - bs * 0.06, 2.55, q0 + 0.3); g.rotZ(Math.PI / 2); g.cyl(0, 0, 0, 0.22, 0.02, { segs: 14 }); g.pop();
      g.mat('cast', C.pewter); g.push(); g.move(wx - bs * 0.05, 2.55, q0 + 0.3); g.rotZ(Math.PI / 2); g.cyl(0, -0.005, 0, 0.24, 0.02, { segs: 14 }); g.pop();
      g.mat('wood', C.ash); g.box(wx, 1.05, qm - 0.5, wx - bs * 0.25, 1.09, qm + 0.5, { faces: 'xXyYzZ' });
      for (let k = 0; k < 3; k++) { g.mat('slate', '#2e3230'); g.box(wx - bs * 0.05, 1.09, qm - 0.4 + k * 0.32, wx - bs * 0.2, 1.1, qm - 0.15 + k * 0.32, { faces: 'Y' }); g.mat('plain', '#f4f1ea'); g.box(wx - bs * 0.21, 1.1, qm - 0.3 + k * 0.32, wx - bs * 0.23, 1.11, qm - 0.27 + k * 0.32, { faces: 'Y' }); }
    });
    const lw = F.L(-bs * (iw - 0.3), 2.0), base = [], lt = s.light({ at: [lw[0], 2.2, lw[1]], color: C.violet, power: 0, range: 6, clip });
    for (let k = 0; k < 3; k++) base.push(lt.color[k] || 0);
    const col = [0.55, 0.45, 0.9]; let t = 0; void base;
    s.every((dt) => { if (t <= 0) return; t -= dt; const on = Math.floor(t * 3) % 2 === 0 && t > 0 ? 1.4 : 0; lt.color[0] = col[0] * on; lt.color[1] = col[1] * on; lt.color[2] = col[2] * on; });
    F.draw(s, 'furniture', (g) => { g.mat('diffuser', C.violet, { emissive: 3 }); const p = F.L(0, 0); void p; g.box(-bs * (iw - 0.02) - 0.04, 2.3, 2.0 - 0.06, -bs * (iw - 0.02) + 0.04, 2.42, 2.0 + 0.06); });
    out.use = { lx: -bs * (iw - 0.6), y: 1.3, q: 1.6, o: { prompt: 'Press the lamp-push', onUse: async (gm) => { t = 2.0; await say(gm, 'The lamp-push', [pickBy(info.key.length + Math.floor(hourOf(gm) * 3), 'lp', ['A violet lamp flashes over the counter, three times. The keeper turns round.', 'The lamp in the corner blinks. Everyone in the shop looks up, and then at you, and waves.', 'Press, and the lamp inside flashes. Knock and nobody comes.', 'The lamp flashes. ' + (openNow ? 'The keeper holds up one finger: a moment.' : 'Nobody is here to see it.')])]); } } };
  } else if (rid === 'lending') {
    // a child's step at the counter, lunch tins in a row, a spinball in a net bag, a primrose coat on a hook
    const sx = C0.cm - bs * 0.2;
    F.draw(s, 'furniture', (g) => { g.mat('wood', C.primrose); g.box(sx - 0.3, 0, C0.qc - 0.62, sx + 0.3, 0.2, C0.qc - 0.34, { bevel: 0.01 }); });
    F.solid(s, sx - 0.3, 0, C0.qc - 0.62, sx + 0.3, 0.2, C0.qc - 0.34);
    F.draw(s, 'detail', (g) => {
      g.mat('wood', C.ash); g.box(wx, 0.9, q0, wx - bs * 0.3, 0.94, q1, { faces: 'xXyYzZ' });
      for (let k = 0; k < Math.floor((q1 - q0) / 0.24); k++) { g.mat('paint', [C.primrose, C.slate, '#c8402a', C.oatmeal][k % 4], { rough: -0.2 }); g.box(wx - bs * 0.05, 0.94, q0 + 0.08 + k * 0.24, wx - bs * 0.25, 1.04, q0 + 0.26 + k * 0.24, { bevel: 0.01 }); }
      g.mat('plaster', '#e8e2d0'); g.ball(wx - bs * 0.15, 1.55, q1 - 0.2, 0.11, 0.11, 0.11, { segs: 8, rings: 5 }); g.mat('weave', C.slate); g.tube([[wx, 1.85, q1 - 0.2], [wx - bs * 0.15, 1.66, q1 - 0.2], [wx - bs * 0.26, 1.55, q1 - 0.2], [wx - bs * 0.15, 1.44, q1 - 0.2]], 0.004, { segs: 3, caps: false });
      g.mat('weave', C.primrose, { sway: 0.2 }); g.sheet([wx - bs * 0.04, 1.85, q0 + 0.1], [wx - bs * 0.04, 1.85, q0 + 0.42], [wx - bs * 0.07, 1.25, q0 + 0.46], [wx - bs * 0.07, 1.25, q0 + 0.06], { nu: 2, nv: 2, ripple: 0.01 });
    });
    out.use = { lx: -bs * (iw - 0.7), y: 1.2, q: qm, o: { prompt: 'Read the lunch tins', onUse: (gm) => say(gm, lot0(info), [pickBy(info.key.length + Math.floor(hourOf(gm)), 'lt', ['Lunch tins in a row, names on the lids in chalk: Kofi, Mina, Ade, Ade again.', 'A tin with "NOT YOURS" chalked on it, and under that, in another hand, "IT IS".', 'Tins for the school, filled at eight, collected at twelve. One is always left until four.', 'Each tin has a cup in it with a lid. The keeper fills them at noon for whoever comes.'])]) } };
  } else if (rid === 'ringside') {
    // work boots by the wall, plugs on a nail, a crate of cups back from the platform, the shift board
    F.draw(s, 'detail', (g) => {
      for (let k = 0; k < 2; k++) { const q = q0 + 0.25 + k * 0.42; g.mat('plain', ['#2b2622', '#3a3028'][k]); for (const dz of [-0.07, 0.07]) { g.box(wx - bs * 0.1, 0, q + dz - 0.05, wx - bs * 0.38, 0.06, q + dz + 0.05); g.box(wx - bs * 0.1, 0.06, q + dz - 0.05, wx - bs * 0.2, 0.28, q + dz + 0.05); } }
      g.mat('cast', C.pewter); g.box(wx, 1.7, qm - 0.01, wx - bs * 0.06, 1.72, qm + 0.01); g.mat('weave', C.indigo); g.tube([[wx - bs * 0.05, 1.71, qm], [wx - bs * 0.06, 1.5, qm - 0.04], [wx - bs * 0.06, 1.5, qm + 0.04], [wx - bs * 0.05, 1.71, qm]], 0.003, { segs: 3, caps: false });
      g.mat('plain', '#e8dfcb'); g.ball(wx - bs * 0.06, 1.49, qm - 0.04, 0.01, 0.012, 0.01, { segs: 5, rings: 3 }); g.ball(wx - bs * 0.06, 1.49, qm + 0.04, 0.01, 0.012, 0.01, { segs: 5, rings: 3 });
    });
    F.prop(s, 'crate', -bs * (iw - 0.4), 0, q1 - 0.4, 0, { w: 0.6, h: 0.32, d: 0.45, wood: '#6a7078' });
    F.draw(s, 'detail', (g) => { for (let k = 0; k < 6; k++) cupL(g, -bs * (iw - 0.4) - 0.18 + (k % 3) * 0.18, 0.32, q1 - 0.5 + Math.floor(k / 3) * 0.2, '#d8d0bc', lids[k % lids.length]); });
    out.use = { lx: -bs * (iw - 0.7), y: 1.3, q: qm, o: { prompt: 'Read the plugs on the nail', onUse: (gm) => say(gm, lot0(info), [pickBy(info.key.length + Math.floor(hourOf(gm)), 'pl', ['A pair of plugs on an indigo cord, hung on a nail. A card: "Left by the 03:00. Yours if you are on the 03:00."', 'Plugs on a cord. Lose one and you lose both, that is the idea.', 'A nail of plugs nobody has come back for, and a card: "Felt Mill hands, check the nail."', 'Work boots under the nail, and a card on them: "Day sleeper. Do not move my boots."'])]) } };
  } else {
    // felt and listening: a bench with cushions under a hook of shawls
    F.prop(s, 'bench', -bs * (iw - 0.32), 0, qm, bs * Math.PI / 2, { w: +Math.min(1.6, q1 - q0).toFixed(1), back: true, wood: C.brown, metal: '#4a3a30' }, { spot: { tags: ['shop', 'broth', 'elders'] } });
    F.draw(s, 'detail', (g) => { for (let k = 0; k < 2; k++) { g.mat('knit', [felts[0], felts[1]][k]); g.box(-bs * (iw - 0.2) - 0.2, 0.46, qm - 0.55 + k * 0.6, -bs * (iw - 0.2) + 0.2, 0.52, qm - 0.15 + k * 0.6, { bevel: 0.02 }); } });
    out.use = null; out.spot = [-bs * (iw - 0.9), qm];
  }
  await tick();
  void clip; void C0;
  return out;
}
const lot0 = (info) => info.name;

registerLot('shop.broth', buildBroth);
export const place = { id: 'carillon-lots-shops-broth', name: 'Carillon: the broth stall', order: 2, always: true, build() {} };
