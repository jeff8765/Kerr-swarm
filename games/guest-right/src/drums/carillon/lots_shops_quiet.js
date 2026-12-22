// Carillon's felt and plug shop (shop.quiet): "Felt for doors · Plugs for ears". Bolts of felt on rollers, a cutting
// table with a length run out and shears, door felts folded over a rail on hooks, a take-back bin of old felt bound for
// the mill, plug trays on the counter, and a hand bell with a felt sleeve so you can hear what you are buying
// (content/drums/carillon.md, section 5: 1.6 kg x 25 kWh = 40 new; 0.6 remade). Felt quarters keep it dim and soft and
// sell sleeping cards; peal quarters cut while you wait on Thursdays and sell children's plugs with bells; ringside sells
// plugs on cords and day-sleeper cards to the shift; the listening decks sell knit covers and felt for chair feet.
import { registerLot, say } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, counterAcross, windowBed, queueSpots, buy } from '../../places/lots_shops_food_kit.js';
import { C, FELTS, where, palOf, pickBy, fullName, hourOf, dayName, within, spanWords, n0, custom, give, hasItem, persist, tally, signed, speaker, meter, sfxAt, bellAt } from './lots_shops_kit.js';
import { handBellL, plugPairL } from './lots_shops_props.js';
import { feltPanels, runner, cShell } from './lots_shops_parts.js';
import { QUIET_HOURS, QUIET_ASK, QUIET_REGION, QUIET_CLOSED, QUIET_BIN, QUIET_NOTICE, QUIET_BELL } from './lots_shops_words.js';

async function buildQuiet(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.quiet', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'felt'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1) * 0.8;
  const hours = QUIET_HOURS[rid] || QUIET_HOURS.peal, open = () => within(hourOf(game), hours), openNow = within(hourOf(game), hours);
  const soft = rid === 'felt', hands = rid === 'hands', felts = FELTS[rid] || FELTS.felt, cols = r.shuffle(felts.slice());
  const thursday = dayName(game) === 'Thursday' && hourOf(game) >= 13 && hourOf(game) < 19 && rid === 'peal';
  const bright = hands ? 1.25 : soft ? 0.6 : rid === 'listening' ? 0.85 : 1, K = hands ? 4000 : rid === 'ringside' ? 3500 : soft ? 2700 : 2900;
  const SH = cShell(shell, s, F, lot, pal, rid, { emblem: 'thread', doorLx: doorSide * (iw - 1.4), felt: [cols[0], cols[1], cols[2]], pipeSide: -bs, pipe: '#c47a45', frieze: cols[3],
    glow: { sky: openNow ? '#fff0dc' : '#bcb4a8', ground: '#8a8070', power: (openNow ? 0.28 : 0.1) * bright } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = fullName(lot.seed, 'quiet'), who = speaker(kname.split(' ')[0], rid);
  const talk = (lines) => say(game, who, hands ? lines.map((l) => signed(l)) : lines);
  await tick();

  // ---- the window: folded felts in stacks, a door felt on a stand, plugs on a tray ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: cols[0], cloth: C.oatmeal });
    F.draw(s, 'detail', (g) => {
      const n = Math.max(1, Math.floor((l1 - l0) / 0.5));
      for (let i = 0; i < n; i++) { const x = l0 + 0.28 + i * (l1 - l0 - 0.56) / Math.max(1, n - 1); let yy = y; for (let k = 0; k < 3 + (i % 3); k++) { const t = 0.035 + (k % 2) * 0.01; g.mat('felt', cols[(i + k) % cols.length]); g.box(x - 0.2, yy, 0.32, x + 0.2, yy + t, 0.66, { faces: 'YxXzZ', bevel: 0.006 }); yy += t; } }
    });
    if (l1 - l0 > 1.0) F.prop(s, 'carillon.plugtray', (l0 + l1) / 2, y, 0.5, Math.PI, { w: 0.5, d: 0.3, bells: rid === 'peal', seed: lot.seed % 4 });
  }
  await tick();

  // ---- the counter: plug trays, the bell and its felt sleeve, a pad of cutting orders ----
  const cwant = Math.min(2 * iw - 1.8, Math.max(3.8, 2 * iw * 0.5)), C0 = counterAcross(s, F, { qc: D - 3.2, gs: -bs, gap: Math.max(0.9, 2 * iw - cwant), look: { body: pal.frame, top: C.ash, trim: cols[1], panel: 'paint', panelTint: shadeHex(pal.frame, 1.25) } });
  const servLx = C0.cm - bs * 0.3, bellLx = C0.cm + bs * Math.min(1.0, C0.cw / 2 - 0.4);
  F.prop(s, 'carillon.plugtray', C0.cm - bs * Math.min(0.9, C0.cw / 2 - 0.5), C0.CT, C0.qc, Math.PI, { w: 0.6, d: 0.36, bells: rid === 'peal' || rid === 'lending', seed: lot.seed % 5 });
  F.draw(s, 'detail', (g) => {
    handBellL(g, bellLx, C0.CT, C0.qc - 0.05, 0.05, C.bronze, C.brown);
    g.mat('felt', cols[0]); g.cyl(bellLx + bs * 0.22, C0.CT, C0.qc - 0.05, 0.075, 0.14, { segs: 9 }); g.cyl(bellLx + bs * 0.22, C0.CT + 0.14, C0.qc - 0.05, 0.08, 0.02, { segs: 9 });
    g.mat('paper', '#f3ead6'); g.box(servLx - 0.15, C0.CT, C0.qc - 0.1, servLx + 0.15, C0.CT + 0.012, C0.qc + 0.12, { faces: 'YxXzZ' }); g.mat('wood', C.brown); g.box(servLx + 0.18, C0.CT, C0.qc - 0.02, servLx + 0.3, C0.CT + 0.01, C0.qc, { faces: 'Y' });
  });
  for (const dx of [-0.25, 0.25]) { const x = C0.cm + dx * C0.cw; F.prop(s, 'shops-food.shade', x, H, C0.qc, 0, { L: 0.9, col: soft ? C.charcoal : hands ? C.pewter : C.bronze }); F.lamp(s, 'bulb', x, H - 1.0, C0.qc, { clip, power: (openNow ? 0.75 : 0.2) * bright, K, range: 3.8 }); }
  await tick();

  // ---- the back wall: felt on rollers the width of the shop behind the counter ----
  const rkW = Math.min(2 * iw - 0.6, 3.6), rkLx = bs * (iw - rkW / 2 - 0.3);
  F.prop(s, 'carillon.feltrack', rkLx, 0, bq - 0.25, Math.PI, { w: +rkW.toFixed(1), tiers: 3, cols: cols.slice(0, 4).join(','), seed: lot.seed % 7 });
  if (2 * iw - rkW > 2.0) { const w2 = Math.min(1.6, 2 * iw - rkW - 0.8); F.prop(s, 'carillon.feltrack', -bs * (iw - w2 / 2 - 0.2), 0, bq - 0.25, Math.PI, { w: +w2.toFixed(1), tiers: 2, cols: cols.slice(2).join(','), seed: (lot.seed + 3) % 7 }); }
  F.light(s, rkLx, 2.7, bq - 1.2, { K: 3200, power: (openNow ? 0.7 : 0.1) * bright, range: 3.2, clip, lamp: true });
  F.spot(s, 'work', rkLx, 0, bq - 1.0, 0, { tags: ['shop', 'quiet', 'work', 'felt'] });
  await tick();

  // ---- door felts on hooks down one wall, the cutting table in the floor, the take-back bin by the door ----
  const fq0 = 1.4, fq1 = Math.max(fq0 + 1.4, C0.qc - 0.8), fsW = fq1 - fq0;
  F.prop(s, 'carillon.feltsheets', bs * (iw - 0.02), 0, (fq0 + fq1) / 2, -bs * Math.PI / 2, { w: +Math.min(3.2, fsW).toFixed(1), n: Math.max(3, Math.round(fsW / 0.55)), cols: cols.slice(0, soft ? 2 : 3).join(','), tags: true });
  if (soft) F.prop(s, 'carillon.feltsheets', bs * (iw - 0.02), 0.0, (fq0 + fq1) / 2 + 0.2, -bs * Math.PI / 2, { w: +Math.min(2.8, fsW - 0.4).toFixed(1), n: 3, cols: [C.oatmeal, '#8a8478'].join(','), tags: false });
  const ctLx = -bs * Math.min(1.1, iw * 0.25), ctQ = Math.max(3.2, (1.6 + C0.qc - 1.2) / 2), ctL = Math.min(2.2, C0.qc - 3.2);
  if (ctL > 1.2) { F.prop(s, 'carillon.cuttable', ctLx, 0, ctQ, Math.PI / 2, { w: +ctL.toFixed(1), d: 0.95, felt: cols[0] }); F.spot(s, 'work', ctLx + bs * 0.8, 0, ctQ, -bs * Math.PI / 2, { tags: ['shop', 'quiet', 'work', 'cut'] }); }
  F.lamp(s, 'globe', ctLx, H, ctQ, { drop: 0.8, K, power: (openNow ? 0.8 : 0.1) * bright, clip, range: 4.2 });
  const binLx = -bs * (iw - 0.6), binQ = 1.2;
  F.prop(s, 'carillon.takeback', binLx, 0, binQ, 0, { w: 0.9, d: 0.6, fill: 0.4 + (lot.seed % 5) / 10, cols: felts.slice(0, 3).join(',') });
  runner(s, F, doorLx, 0.4, servLx, C0.qc - 0.8, soft ? C.charcoal : cols[1], 'felt');
  await tick();

  // ---- felt panels down the other wall, the region's corner, the notice ----
  feltPanels(s, F, -bs, binQ + 0.6, C0.qc - 0.4, [cols[1], cols[3], cols[2]], { y0: 1.25, y1: 2.3, off: soft ? 0.12 : 0.06 });
  const nb = QUIET_NOTICE[rid] || QUIET_NOTICE.peal, nbk = nb[(lot.seed >>> 4) % nb.length];
  F.sign(s, { kind: 'chalk', title: nbk[0], lines: nbk.slice(1) }, -bs * (iw - 0.12), 1.75, Math.min(C0.qc - 1.0, binQ + 1.2), bs * Math.PI / 2, { w: 0.6, h: 0.74 });
  const RC = quietCorner(s, F, r, rid, { iw, bs, C0, cols, felts, clip, binQ });
  await tick();

  // ---- people ----
  const keepLx = C0.cm + bs * 0.1;
  if (openNow) {
    F.spot(s, 'counter', keepLx, 0, C0.qc + 0.72, Math.PI, { tags: ['shop', 'quiet'] });
    F.spot(s, 'customer', servLx, 0, C0.qc - 0.85, 0, { tags: ['shop', 'quiet'] });
    F.spot(s, 'browse', bs * (iw - 0.9), 0, (fq0 + fq1) / 2, bs * Math.PI / 2, { tags: ['shop', 'quiet', 'felt'] });
    F.spot(s, 'browse', ctLx - bs * 0.75, 0, ctQ - 0.3, bs * Math.PI / 2, { tags: ['shop', 'quiet'] });
    queueSpots(s, F, C0, doorLx, servLx, ['shop', 'quiet', 'queue'], thursday ? 4 : 2);
  }
  if (openNow) F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [(doorLx + servLx) / 2, 2.0], [servLx, C0.qc - 0.85]], { width: 1.0 });
  if (openNow) F.path(s, [[servLx, C0.qc - 0.85], [C0.gx, C0.qc - 0.85], [C0.gx, C0.qc + 0.75], [keepLx, C0.qc + 0.72], [rkLx, bq - 1.0]], { width: 0.8 });
  if (openNow) F.path(s, [[(doorLx + servLx) / 2, 2.0], [bs * (iw - 0.9), (fq0 + fq1) / 2]], { width: 0.9 });

  // ---- things to do ----
  const key = 'carillon.quiet.' + info.key;
  F.interact(s, servLx, 1.15, C0.qc - 0.5, { radius: 1.0, prompt: () => (open() ? 'Buy felt or plugs' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed + Math.floor(hourOf(gm)), 'closed', QUIET_CLOSED[rid] || QUIET_CLOSED.peal)]); return; }
    const extra = rid === 'peal' || rid === 'lending' ? { id: 'bells', name: 'Plugs with little bells on', price: 0.25, desc: 'For children, so you can find them in the toy box. Also for others.', give: 'ear-plugs', line: 'Those are for children. I know what they are for. Here.' }
      : rid === 'ringside' ? { id: 'cards', name: 'Day sleeper cards, ten', price: 1.0, desc: '"Knock with your knuckles, not the bell." For the handle.', line: 'Ten. Hang one, keep nine. Somebody always takes the first one home by mistake.' }
      : rid === 'listening' ? { id: 'knit', name: 'Knit covers for plugs', price: 0.1, desc: 'Rose, oatmeal or bronze. Nobody needs them.', line: 'Rose. Everyone takes rose.' }
      : rid === 'hands' ? { id: 'floor', name: 'Floor felt, by the metre', price: 6, desc: 'Cream, thin, so the floor carries the bells to your feet.', line: signed('A metre of cream. Thin. You will feel Thursday through it.') }
      : { id: 'sleep', name: 'A card: "Sleeping until four"', price: 0.1, desc: 'For a door handle. Other hours on request.', line: 'Softly. Here. The hour is chalk, change it as you like.' };
    const items = [
      { id: 'new', name: 'A door felt, new', price: 40, desc: '1.6 kg of new fibre at 25 kWh a kilo. Cut to your door.', line: 'New. You are sure. Most people bring the old one.' },
      { id: 'remade', name: 'A door felt, remade from your old one', price: 0.6, desc: 'Bring your old one. Same felt, pressed again at the mill.', when: () => false },
      { id: 'plugs', name: 'Plugs on a cord', price: 0.2, desc: 'Prettier than the ear room\'s, which are free. Lose one and you lose both.', give: 'ear-plugs', line: 'On a cord. The ear room\'s are free. These are prettier.' },
      extra,
    ];
    const it = await buy(gm, F, lot.name, 'Felt for doors · plugs for ears · bring your old felt', items, who, W.band);
    if (!it) return;
    const c = F.L(servLx, C0.qc); sfxAt(gm, s, it.id === 'new' ? 'scissors' : 'paper', c[0], 1.0, c[1], { vol: 0.5 });
    if (it.id === 'new') { custom(gm, 'Same felt'); await talk(['Giving someone new felt is a small rudeness here, you know. It says you think they cannot mend.', 'Hang it a little off the door if you can. Even a finger\'s width helps.']); }
    tally(gm, 'carillon_quiet_bought', 1); persist(gm);
  } });
  F.interact(s, keepLx, 1.5, C0.qc + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + who.name : 'Nobody at the counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'closed2', QUIET_CLOSED[rid] || QUIET_CLOSED.peal), 'Open ' + spanWords(hours) + '.']); return; }
    const k = Math.floor(hourOf(gm) / 3) + (gm.flags[key + '.t'] = (gm.flags[key + '.t'] || 0) + 1);
    const lines = QUIET_ASK[(lot.seed + k) % QUIET_ASK.length].concat([pickBy(lot.seed + k, 'reg', QUIET_REGION[rid] || QUIET_REGION.peal)]);
    if (thursday) lines.push('Thursday. Felts cut while you wait until seven, and then the bells.');
    await talk(soft ? lines.map((l) => l.replace(/\.$/, '.')) : lines);
  } });
  const bw = F.L(bellLx, C0.qc - 0.05);
  F.interact(s, bellLx, 1.15, C0.qc - 0.45, { radius: 0.9, priority: 0.05, prompt: 'Ring the bell, bare and behind the felt', onUse: async (gm) => {
    bellAt(gm, s, bw[0], 1.0, bw[1], 'F5', { size: 'hand', vol: soft ? 0.5 : 0.8 });
    bellAt(gm, s, bw[0], 1.0, bw[1], 'F5', { size: 'hand', vol: soft ? 0.18 : 0.28, muffled: true, delay: 2.2 });
    await say(gm, lot.name, pickBy(lot.seed, 'bell', QUIET_BELL));
  } });
  if (ctL > 1.2) F.interact(s, ctLx, 1.1, ctQ, { radius: 1.3, priority: -0.1, prompt: open() ? 'Watch a felt being cut' : 'The cutting table', onUse: async (gm) => {
    const c = F.L(ctLx, ctQ); sfxAt(gm, s, 'scissors', c[0], 1.0, c[1]);
    await say(gm, open() ? who : lot.name, [pickBy(lot.seed + Math.floor(hourOf(gm)), 'cut', ['Chalk line, rule, shears. A door is 0.9 by 2.05 and every door in this drum is a little different.', 'The keeper runs the shears down the chalk in one long cut. The offcut goes in the bin for the mill.', 'A felt cut for "Flat ' + (2 + lot.seed % 6) + '-' + (1 + lot.seed % 30) + ', ' + info.street + '", the tag says, and under it "remade, old one in".', 'Three layers for the quiet house, cut together and tacked at the corners. The keeper does not look up.']),
      open() ? 'A quarter wave off the wall is what soaks a note. In this air that is sixty centimetres. Nobody has sixty centimetres in a flat, so we hang two layers and hope.' : 'The table is clear, a felt length rolled at one end.']);
  } });
  const bnw = F.L(binLx, binQ);
  F.interact(s, binLx, 0.9, binQ + 0.2, { radius: 1.1, priority: -0.05, prompt: 'Read the take-back bin', onUse: async (gm) => {
    custom(gm, 'Same felt'); sfxAt(gm, s, 'paper', bnw[0], 0.8, bnw[1], { vol: 0.3 });
    await say(gm, lot.name, [pickBy(lot.seed, 'bin', QUIET_BIN).replace('{n}', n0(40 + (lot.seed % 180))), 'Old felt goes back to the Felt Mill in the Keel, is carded back to fibre, pressed in water off the loop, and comes back as somebody\'s door. Six tenths of a kay against forty.']);
  } });
  if (RC.use) F.interact(s, RC.use.lx, RC.use.y, RC.use.q, Object.assign({ radius: 1.1, priority: -0.15 }, RC.use.o));

  // ---- sound and the zone ----
  if (openNow && !soft) { const mw = F.L(0, D * 0.45); s.loop('murmur', mw[0], 1.2, mw[1], { vol: thursday ? 0.14 : 0.07, radius: 7, param: 0.1 }); }
  s.zoneBox({ id: lot.id, place: 'carillon-shop-quiet', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? (thursday ? 'felts cut while you wait' : 'felt for doors · plugs for ears') : 'shut till ' + spanWords(hours).split(' till ')[0]), ambience: soft || !openNow ? 'quiet' : 'shop', reverb: 'felt', cell: info.key, trade: lot.trade, front: lot.front });
  void hasItem; void give; void plugPairL;
  M.done(rid + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

// The region's corner, along the wall opposite the door felts, behind the bin.
function quietCorner(s, F, r, rid, o) {
  const { iw, bs, C0, cols, felts, clip, binQ } = o, wx = -bs * (iw - 0.15), q0 = binQ + 1.9, q1 = Math.max(q0 + 0.8, C0.qc - 0.6), qm = (q0 + q1) / 2;
  const out = { use: null };
  if (q1 - q0 < 0.6) return out;
  if (rid === 'felt' || rid === 'ringside') {
    // a board of cards for door handles on little hooks, and (ringside) plugs on cords on nails
    F.draw(s, 'deco', (g) => {
      g.mat('wood', C.brown); g.box(wx, 1.2, qm - 0.5, wx - bs * 0.03, 1.95, qm + 0.5, { faces: 'xX' });
      for (let i = 0; i < 12; i++) { const q = qm - 0.42 + (i % 6) * 0.17, y = 1.75 - Math.floor(i / 6) * 0.3; g.mat('paper', i % 4 === 0 ? C.cream : '#f3ead6'); g.box(wx - bs * 0.035, y - 0.15, q - 0.06, wx - bs * 0.04, y, q + 0.06, { faces: 'xX' }); g.mat('weave', rid === 'felt' ? C.charcoal : C.indigo); g.box(wx - bs * 0.04, y - 0.02, q - 0.005, wx - bs * 0.045, y + 0.04, q + 0.005, { faces: 'xX' }); }
      if (rid === 'ringside') for (let k = 0; k < 4; k++) { const q = q1 - 0.15 - k * 0.14; g.mat('cast', C.pewter); g.box(wx, 1.6, q - 0.01, wx - bs * 0.05, 1.62, q + 0.01); g.mat('weave', [C.indigo, C.slate, '#c8402a', C.oatmeal][k]); g.tube([[wx - bs * 0.05, 1.61, q], [wx - bs * 0.06, 1.38, q - 0.04], [wx - bs * 0.06, 1.38, q + 0.04], [wx - bs * 0.05, 1.61, q]], 0.003, { segs: 3, caps: false }); }
    });
    out.use = { lx: -bs * (iw - 0.7), y: 1.5, q: qm, o: { prompt: 'Read the door cards', onUse: (gm) => say(gm, 'Door cards', [pickBy(r.i(0, 99) + Math.floor(hourOf(gm)), 'dc', rid === 'felt' ? ['"Sleeping until four." "Sleeping until noon." "Asleep. Come back." "Reading. Same thing."', '"Shoes outside means asleep inside," a card explains, "and these are for those without shoes to spare."', '"Night shift on four. Day sleeper on five. Baby on six. Walk on your toes."', '"Talk between the baffles, not under them," says the last card, and nobody has bought it.'] : ['"QUIET · DAY SLEEPER · eight till four. Knock with your knuckles, not the bell."', '"Felt Mill, lamp-night. Back at seven. Do not wake me for the answer, I heard it at three."', '"Asleep. If it is the answer from Selkie, leave a note."', 'Plugs on cords on the nails beside the cards: indigo, slate, red, oatmeal. One of each colour is missing.'])]), } };
  } else if (rid === 'listening') {
    // a bench with cushions, a basket of felt chair feet, knit covers in a bowl
    F.prop(s, 'bench', -bs * (iw - 0.35), 0, qm, bs * Math.PI / 2, { w: +Math.min(1.6, q1 - q0).toFixed(1), back: true, wood: C.brown, metal: '#4a3a30' }, { spot: { tags: ['shop', 'quiet', 'elders'] } });
    F.draw(s, 'detail', (g) => {
      for (let k = 0; k < 2; k++) { g.mat('knit', [C.rose, C.oatmeal][k]); g.box(-bs * (iw - 0.22) - 0.2, 0.46, qm - 0.55 + k * 0.6, -bs * (iw - 0.22) + 0.2, 0.52, qm - 0.15 + k * 0.6, { bevel: 0.02 }); }
      const bx = -bs * (iw - 0.9), bq0 = q0 - 0.4; g.mat('cane', '#b48a52'); g.cyl(bx, 0, bq0, 0.2, 0.22, { segs: 10, capTop: false });
      for (let i = 0; i < 10; i++) { g.mat('felt', [C.rose, C.oatmeal, C.bronze, '#8a6a5a'][i % 4]); g.cyl(bx - 0.12 + (i % 4) * 0.08, 0.2 + Math.floor(i / 4) * 0.012, bq0 - 0.08 + (i % 3) * 0.07, 0.025, 0.01, { segs: 7 }); }
    });
    out.use = { lx: -bs * (iw - 0.9), y: 0.6, q: q0 - 0.4, o: { prompt: 'Look in the basket of chair feet', onUse: (gm) => say(gm, lot.name, [pickBy(r.i(0, 99), 'cf', ['Felt discs for chair feet, cut by the hundred. At half a g a dropped chair still makes a noise; it just takes longer about it.', 'Chair feet in rose and oatmeal. A card: "For the sixth terrace, who asked us to be quieter. We are trying."', 'Discs of felt and a pot of glue. A card: "Your neighbour below thanks you."', 'Felt feet for chairs, canes and the legs of a piano nobody plays.'])]) } };
  } else {
    // peal, lending, hands: a sash on a hook, a pair of felt-palmed gloves drying, and a child's stool
    F.draw(s, 'deco', (g) => {
      g.mat('cast', C.bronze); g.box(wx, 1.9, qm - 0.3, wx - bs * 0.07, 1.93, qm - 0.27);
      g.mat('stripe', cols[0], { sway: 0.2 }); g.sheet([wx - bs * 0.05, 1.92, qm - 0.35], [wx - bs * 0.05, 1.92, qm - 0.22], [wx - bs * 0.06, 1.15, qm - 0.22], [wx - bs * 0.06, 1.15, qm - 0.35], { nu: 1, nv: 3 });
      for (let k = 0; k < 2; k++) { const q = qm + 0.15 + k * 0.2; g.mat('weave', C.glove); g.box(wx - bs * 0.03, 1.45, q - 0.05, wx - bs * 0.05, 1.68, q + 0.05, { faces: 'xXyY' }); g.mat('felt', C.oatmeal); g.box(wx - bs * 0.05, 1.47, q - 0.045, wx - bs * 0.055, 1.6, q + 0.045, { faces: 'xX' }); }
    });
    F.prop(s, 'stool', -bs * (iw - 0.5), 0, qm, 0, { wood: C.primrose, h: 0.32 });
    out.use = { lx: -bs * (iw - 0.6), y: 1.5, q: qm + 0.25, o: { prompt: 'Look at the gloves drying', onUse: (gm) => say(gm, lot.name, [pickBy(r.i(0, 99), 'gl', ['Cotton ringers\' gloves with felt palms, pegged up to dry. "Nothing here is made from an animal," says a card, "whatever the old songs say."', 'A ringer\'s gloves, the felt palms worn thin in two places, waiting to be repalmed.', 'Two pairs of white gloves and a card: "Peal Court Ringers. Repalm by Thursday. Please."', 'Felt palms, cut from offcuts. A ringer\'s pair lasts a year of Thursdays.'])]) } };
  }
  void felts; void clip;
  return out;
}

registerLot('shop.quiet', buildQuiet);
export const place = { id: 'carillon-lots-shops-quiet', name: 'Carillon: the felt and plug shop', order: 2, always: true, build() {} };
