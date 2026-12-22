// Sloe's slate shop (shop.slates) and soler (shop.soles), content/drums/sloe.md section 5.
// The slate shop is where a guest learns how to ask for anything: a slate counter, racks of slates by size, chalk white
// and red, a framing bench, a dust drawer in the floor; in every region but the talking High, each its own way (full
// racks and door slates in the hushed quarters, children's slates drawn over in the wood-and-table, half price and
// nobody wants one round the Din, seconds under white dust in the mills, ASLEEP TILL 5 in the night quarters).
import { registerLot, say, note } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, counterAcross, windowBed, queueSpots, buy } from '../../places/lots_shops_food_kit.js';
import { C, where, SHOP_HOURS, within, hourOf, hourWord, pickBy, givenOf, find, custom, has, give, persist, palOf, feltOf, sfx, meter,
  slateL, slateFlatL, chalkTinL, wiperL, shoeL, slateSign, feltWalls } from './lots_shops_kit.js';
import { SLATE_KEEPER, SLATE_REGION, SLATE_CARD, SLATE_SUM, SLATE_BORROW, SLATE_DUST, SLATE_LESSON, SLATE_ASK, SLATE_CLOSED,
  SOLE_CARD, SOLE_JAR, SOLER, SOLE_REGION, SOLE_SIT } from './lots_shops_words.js';

const RACK = { hushed: 'full', woodtable: 'full', unsigned: 'half', mill: 'seconds', night: 'door', talking: 'half' };

async function buildSlates(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.slates', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), hours = SHOP_HOURS[rid] || SHOP_HOURS.woodtable;
  const open = () => within(hourOf(game), hours), openNow = open(), felt = feltOf(r, 3);
  const SH = shell(s, F, lot, { floor: pal.floor, wall: pal.wall, wallMat: rid === 'mill' ? 'concrete' : 'plaster', dado: { h: 1.0, mat: 'slate', tint: C.slate }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, doorLx: -bs * r.f(0.4, iw - 1.6), beam: rid === 'unsigned' ? C.bark : C.yew, felt,
    awningOn: rid === 'unsigned' || rid === 'woodtable', pipeSide: bs, pipe: rid === 'unsigned' ? C.brass : '#7a7e80', frieze: felt[0],
    glow: { sky: openNow ? '#e8e6d8' : '#a8aab0', ground: '#7a7466', power: (openNow ? 0.2 : 0.13) * (rid === 'hushed' || rid === 'night' ? 0.6 : 1) } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = givenOf(lot.seed, 'slates'), who = { name: kname, colour: '#c9d2c8' };
  await tick();

  // ---- the window: slates standing on the bed, chalked; door slates in the night quarters, a blind half down by day ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: felt[1], cloth: rid === 'hushed' ? C.lichen : undefined });
    F.draw(s, 'detail', (g) => { const n = Math.max(1, Math.floor((l1 - l0) / 0.42)); for (let i = 0; i < n; i++) { const x = l0 + 0.22 + i * (l1 - l0 - 0.44) / Math.max(1, n - 1); g.push(); g.move(x, y, 0.5 + (i % 2) * 0.1); g.rotX(-0.12); g.rotY(Math.PI);
      slateL(g, 0, 0, 0, rid === 'night' ? 0.4 : 0.3, rid === 'night' ? 0.28 : 0.22, { frame: i % 2 ? C.yew : C.birchWood, lines: rid === 'unsigned' ? 0 : 1 + (i % 3), red: rid === 'night' ? false : i === 1, seed: lot.seed + i, draw: rid === 'woodtable' && i % 2 === 0 }); g.pop(); } });
    if (rid === 'night' && !openNow) F.draw(s, 'furniture', (g) => { g.mat('felt', C.night); g.box(l0, 1.5, 0.1, l1, 2.6, 0.13, { faces: 'zZyY' }); });
  }
  await tick();

  // ---- the counter: slate topped, chalk in tins, wipers, a slate on a cord being tried, a stack of slates ----
  const qc = Math.max(4.2, D - 2.45);
  const C1 = counterAcross(s, F, { qc, gs: -bs, gap: 0.95, look: { body: pal.frame, top: C.slate, topMat: 'slate', trim: felt[0], panel: 'paint', panelTint: shadeHex(pal.frame, 1.2) } });
  F.draw(s, 'detail', (g) => {
    const y = C1.CT, x0 = C1.cm - C1.cw / 2 + 0.3;
    if (rid === 'hushed' || rid === 'night') { g.mat('felt', felt[1]); g.box(C1.cm - C1.cw / 2 + 0.1, y, qc - 0.25, C1.cm + C1.cw / 2 - 0.1, y + 0.006, qc + 0.2, { faces: 'Y' }); }
    chalkTinL(g, x0, y, qc - 0.05, C.chalk, 8); chalkTinL(g, x0 + 0.26, y, qc + 0.04, C.red, 6);
    if (rid === 'woodtable') chalkTinL(g, x0 + 0.52, y, qc - 0.02, '#e6d27a', 7);
    wiperL(g, x0 + 0.75, y, qc + 0.05, felt[2]); wiperL(g, x0 + 0.92, y, qc - 0.08, felt[0]);
    for (let k = 0; k < 5; k++) slateFlatL(g, C1.cm + C1.cw / 2 - 0.45, y + k * 0.019, qc - 0.02, 0.42, 0.3, { frame: k % 2 ? C.yew : C.birchWood });
    slateFlatL(g, C1.cm + 0.1, y, qc - 0.12, 0.34, 0.24, { lines: 2, red: rid === 'unsigned' });
  });
  for (const dx of [-0.26, 0.26]) { const x = C1.cm + dx * C1.cw; F.prop(s, 'shops-food.shade', x, H, qc, 0, { L: 0.9, col: rid === 'unsigned' ? C.brass : C.slate, inner: '#f6eedc' }); F.lamp(s, 'bulb', x, H - 1.0, qc, { clip, power: openNow ? 0.75 : 0.25, K: rid === 'mill' ? 3800 : 3000, range: 3.8, lampFlag: !(rid === 'night' && !openNow) }); }
  await tick();

  // ---- the back wall: the rack of slates by size, and the framing bench beside it ----
  const benchW = Math.min(1.5, iw - 0.4), rackW = Math.max(1.6, Math.min(3.4, 2 * iw - benchW - 0.6)), rackLx = -bs * (iw - rackW / 2 - 0.12), benchLx = bs * (iw - benchW / 2 - 0.1);
  F.prop(s, 'sloe.sh-slaterack', rackLx, 0, bq - 0.16, Math.PI, { w: +rackW.toFixed(1), h: 2.3, kind: RACK[rid] || 'full', frame: rid === 'hushed' ? C.birch : C.birchWood, wood: rid === 'mill' ? '#6a6e70' : C.bark, seed: lot.seed % 9 });
  F.prop(s, 'sloe.sh-framebench', benchLx, 0, bq - 0.36, Math.PI, { w: +benchW.toFixed(1), wood: C.bark });
  F.lamp(s, 'bulb', benchLx, 2.15, bq - 0.7, { K: 3400, power: openNow ? 0.7 : 0.08, range: 2.8, clip });
  F.draw(s, 'deco', (g) => { g.mat('cast', C.black); g.cyl(benchLx, 2.3, bq - 0.7, 0.09, 0.12, { segs: 10, r1: 0.04 }); g.mat('plain', '#fff2d8', { emissive: openNow ? 4 : 0.2, lamp: true }); g.cyl(benchLx, 2.29, bq - 0.7, 0.07, 0.01, { segs: 10 }); });
  await tick();

  if (rid === 'hushed' || rid === 'night' || rid === 'woodtable') feltWalls(s, F, felt, { y0: 1.08, y1: 2.25, q0: 0.5, q1: qc - 1.1, sides: bs > 0 ? 'l' : 'r', pw: 0.8 });
  F.lamp(s, 'bulb', rackLx, 2.75, bq - 0.6, { K: 3200, power: openNow ? 0.55 : 0.06, range: 2.6, clip });
  // ---- a stand of slates on cords in the middle of the shop, a low table of slates by size ----
  { const tq = Math.max(2.4, Math.min(qc - 2.2, (qc - 0.9) / 2 + 0.4)), tx = bs * Math.max(0.9, Math.min(iw - 2.1, iw * 0.3));
    F.prop(s, 'sloe.sh-stand', tx, 0, tq, r.f(-0.3, 0.3), { seed: lot.seed % 7, frame: rid === 'night' ? C.yew : C.birchWood, cords: felt.join(','), kind: RACK[rid] || 'full' });
    F.spot(s, 'browse', tx - bs * 0.8, 0, tq - 0.3, bs * 1.3, { tags: ['shop', 'slates', 'try'] });
    F.lamp(s, 'bulb', tx, H - 0.5, tq, { clip, power: openNow ? 0.35 : 0.05, K: 3000, range: 2.4 }); }
  // ---- the side wall: hand slates on cords and door slates on pegs; the dust drawer in the floor ----
  const sx = bs * (iw - 0.03), sq0 = 1.4, sq1 = qc - 0.9;
  F.draw(s, 'detail', (g) => {
    g.mat('wood', C.bark); g.box(Math.min(sx, sx - bs * 0.04), 1.95, sq0, Math.max(sx, sx - bs * 0.04), 2.0, sq1, { faces: 'xXyY' });
    const n = Math.max(2, Math.floor((sq1 - sq0) / 0.42));
    for (let i = 0; i < n; i++) { const q = sq0 + 0.2 + i * (sq1 - sq0 - 0.4) / Math.max(1, n - 1); g.push(); g.move(sx - bs * 0.05, 0, q); g.rotY(-bs * Math.PI / 2);
      slateL(g, 0, 1.45, 0, 0.26, 0.2, { frame: i % 3 === 0 ? C.yew : C.birchWood, cord: [C.oat, felt[0], C.chalk][i % 3], seed: lot.seed + 40 + i });
      if (rid !== 'unsigned' || i % 2 === 0) slateL(g, 0, 0.62, 0.01, 0.38, 0.5, { frame: rid === 'night' ? C.yew : C.birchWood, lines: rid === 'night' ? 2 : 0, seed: lot.seed + 60 + i });
      g.pop(); }
  });
  const dLx = bs * (iw - 1.25), dq = Math.max(1.6, qc - 1.0);
  F.draw(s, 'furniture', (g) => { g.mat('wood', shadeHex(C.bark, 0.9)); g.box(dLx - 0.35, 0.002, dq - 0.25, dLx + 0.35, 0.014, dq + 0.25, { faces: 'Y' }); g.mat('cast', C.brass, { rough: -0.2 }); g.lathe(dLx + 0.2, dq, [[0.05, 0.014], [0.04, 0.02]], { segs: 10 });
    g.mat('plain', '#e8e4da', { rough: 0.6 }); g.ball(dLx - 0.1, 0.012, dq + 0.05, 0.2, 0.002, 0.12, { segs: 8, rings: 1, bottom: 0 }); });
  await tick();

  // ---- the region's own corner ----
  F.draw(s, 'detail', (g) => regionCorner(g, F, r, rid, { bs, iw, qc, doorLx, felt, lot }));
  if (rid === 'woodtable') { const lx = -bs * (iw - 0.8); F.prop(s, 'table', lx, 0, 2.0, 0, { w: 0.7, d: 0.5, h: 0.5, wood: C.birchWood }); for (const dq2 of [-0.45, 0.45]) { F.prop(s, 'stool', lx, 0, 2.0 + dq2, 0, { h: 0.3, wood: C.bark }); F.spot(s, 'play', lx, 0, 2.0 + dq2, dq2 < 0 ? 0 : Math.PI, { tags: ['shop', 'slates', 'children'] }); } }
  if (rid === 'hushed') F.prop(s, 'plant', -bs * (iw - 0.5), 0, 0.55, 0, { kind: 'fern', size: 1.0, pot: C.yew });
  // the card on the side wall by the counter, and the region's slate
  const card = SLATE_CARD[rid] || SLATE_CARD.base;
  const board = rid === 'unsigned' ? ['Slate, reframed|0.20', 'Slate, new|7.50', 'Chalk, re-pressed|0.01', 'Chalk, new|0.25', 'Red, for shouting|0.25']
    : rid === 'mill' ? ['A second, chipped|9', 'Slate, reframed|0.40', 'Chalk by the stick|0.01', 'Red, for shouting|0.01', 'Guests|lent free']
      : ['Slate, reframed|0.40', 'Slate, new|15', 'Chalk, re-pressed|0.01', 'Chalk, new|0.25', 'Red, for shouting|0.25'];
  F.sign(s, { kind: 'board', title: rid === 'unsigned' ? 'Half price' : rid === 'mill' ? 'Seconds' : 'Slates and chalk', lines: board, palette: [C.slate, C.chalk, rid === 'unsigned' ? C.brass2 : '#c9b88a'] },
    -bs * (iw - 0.01), 1.75, qc - 0.95, bs * Math.PI / 2, { w: 1.0, h: 0.68 });
  const rs = { hushed: ['RED FOR SHOUTING', ['white for the rest', 'write small']], woodtable: ['CHILDREN WRITE HERE', ['and draw', 'and chalk their sleeves']], unsigned: ['HALF PRICE', ['Nobody here', 'wants one.']],
    mill: ['SECONDS', ['a chip writes', 'like a whole one']], night: ['ASLEEP TILL 5', ['door slates', 'red lamps over']], talking: ['SLATES REFRAMED', ['kept, not used', '0.40']] }[rid] || ['SLATES', ['and chalk']];
  slateSign(s, F, rs[0], rs[1], bs * (iw - 0.01), 1.6, 0.85, -bs * Math.PI / 2, 0.5, 0.62);
  if (rid === 'night') { F.draw(s, 'deco', (g) => { g.mat('plain', '#ff6a4a', { emissive: 5, lamp: true }); g.ball(bs * (iw - 0.12), 2.3, 0.85, 0.035, 0.035, 0.035, { segs: 8, rings: 4 }); }); }
  await tick();

  // ---- people ----
  const keepLx = C1.cm + bs * 0.3;
  if (openNow) {
    F.spot(s, 'counter', keepLx, 0, qc + 0.72, Math.PI, { tags: ['shop', 'slates'] });
    F.spot(s, 'work', benchLx, 0, bq - 1.0, 0, { tags: ['shop', 'slates', 'craft', 'work'] });
    F.spot(s, 'customer', C1.cm - bs * 0.4, 0, qc - 0.85, 0, { tags: ['shop', 'slates'] });
    F.spot(s, 'browse', sx - bs * 0.75, 0, (sq0 + sq1) / 2, bs * Math.PI / 2, { tags: ['shop', 'slates', 'try'] });
    queueSpots(s, F, C1, doorLx, C1.cm, ['shop', 'slates', 'queue'], 2);
  }
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [(doorLx + C1.cm) / 2, 2.2], [C1.cm, qc - 0.85]], { width: 1.1 });
  F.path(s, [[C1.cm, qc - 0.85], [C1.gx, qc - 0.85], [C1.gx, qc + 0.75], [keepLx, qc + 0.72], [benchLx, bq - 1.0]], { width: 0.8 });
  F.path(s, [[(doorLx + C1.cm) / 2, 2.2], [sx - bs * 0.75, (sq0 + sq1) / 2]], { width: 0.9 });

  // ---- things to do ----
  const half = rid === 'unsigned', seconds = rid === 'mill';
  F.interact(s, C1.cm - bs * 0.4, 1.15, qc - 0.5, { radius: 1.1, prompt: () => (open() ? 'Buy chalk, or borrow a slate' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl', SLATE_CLOSED[rid] || SLATE_CLOSED.base)]); return; }
    const lent = has(gm, 'sloe-lent-slate');
    const items = [
      { id: 'borrow', name: 'Borrow a slate', price: 0, tag: 'loan', desc: 'Lent free to guests, on a cord, a G in the corner.', when: () => !lent, give: 'sloe-lent-slate', line: pickBy(lot.seed, 'bw', SLATE_BORROW) },
      { id: 'pressed', name: 'Chalk, re-pressed', price: 0.01, desc: 'Ten grams, pressed again from swept dust. White.', give: 'sloe-chalk', line: 'One stick. It has been round before. It writes the same.' },
      { id: 'new', name: 'Chalk, new', price: 0.25, desc: 'Ten grams, never used. Nobody can tell the difference.', give: 'sloe-chalk', line: 'New. You are paying for nobody having held it. That is twenty-four hundredths of it.' },
      { id: 'red', name: 'Red chalk, for shouting', price: rid === 'mill' ? 0.01 : 0.25, desc: 'The same price as white. People buy more red than they admit.', give: 'sloe-chalk', line: 'Red. For shouting. Use it sparingly or nobody will believe you.' },
      { id: 'reframe', name: 'Reframe a slate', price: half ? 0.2 : 0.4, desc: 'A new birch frame round an old slate. For the lent slate, if it has had a hard time.', when: () => lent, line: 'Birch from the block\'s own wood, dried three years. There. It will outlast both of us.' },
      { id: 'slate', name: seconds ? 'A slate, a second' : 'A slate of your own', price: half ? 7.5 : seconds ? 9 : 15, desc: 'Six hundred grams of slate in a birch frame, on a cord. It will last four hundred years.', give: 'sloe-lent-slate', line: 'Your own. Write your name small on the back, or it will be somebody else\'s by Friday.' },
    ];
    const it = await buy(gm, F, lot.name, half ? 'HALF PRICE. Nobody here wants one.' : 'Slates reframed · chalk re-pressed · red for shouting', items, who, W.band);
    if (it) { sfx(gm, s, F, 'chalk', C1.cm, 1.0, qc); if (it.id === 'slate') gm.flags['sloe.ownslate'] = true; if (it.id === 'borrow' || it.id === 'slate') custom(gm, 'A held slate'); persist(gm); }
  } });
  F.interact(s, keepLx, 1.5, qc + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + kname : 'Nobody behind the counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl2', SLATE_CLOSED[rid] || SLATE_CLOSED.base), 'Open ' + hourWord(hours[0]) + ' till ' + hourWord(hours[1]) + '.']); return; }
    const k = Math.floor(hourOf(gm) / 3);
    if (rid === 'night') custom(gm, 'Night morning');
    await say(gm, who, [(rid === 'night' && hourOf(gm) >= 17 && hourOf(gm) < 21 ? 'Good morning. ' : '') + SLATE_KEEPER[(lot.seed + k) % SLATE_KEEPER.length], pickBy(lot.seed, 'rg' + k, SLATE_REGION[rid] || SLATE_REGION.woodtable)]);
  } });
  // learning to ask: the trying slate on its stand at the counter's end
  F.interact(s, C1.cm + 0.1, 1.1, qc - 0.35, { radius: 0.9, priority: 0.2, prompt: () => (open() ? 'Learn to ask by slate' : 'A slate on the counter'), onUse: async (gm) => {
    if (!open()) { note(gm, 'A slate lies on the counter with two lines on it, half wiped: CHALK IN THE TIN. PAY THE TIN.'); return; }
    const L = SLATE_LESSON[(lot.seed + (gm.flags['sloe.asked'] || 0)) % SLATE_LESSON.length];
    await say(gm, who, L);
    if (!gm.ui) return;
    gm.busy++; let pick = null;
    try { pick = await gm.ui.choose(who, 'Write a line on the trying slate', SLATE_ASK.map((a, i) => ({ label: a.label, value: i }))); } finally { gm.busy--; }
    if (pick === null || pick === undefined) return;
    sfx(gm, s, F, 'chalk', C1.cm + 0.1, 1.0, qc - 0.2);
    gm.flags['sloe.asked'] = (gm.flags['sloe.asked'] || 0) + 1;
    custom(gm, 'A held slate');
    const tail = { unsigned: 'Not that anybody in this street will make you. Take it up the decks.', mill: 'Mind, nobody on the floor will see it for the dust. Hold it up at the canteen.', night: 'Write it small and quiet. Half the quarter is asleep.', woodtable: 'The children will read it before you finish writing. They are quicker than we are.', hushed: 'That is all there is to it. The rest is patience.' }[rid] || 'That is the whole of it.';
    await say(gm, who, [SLATE_ASK[pick].reply, tail]);
    if (!has(gm, 'sloe-lent-slate')) { give(gm, 'sloe-lent-slate'); note(gm, kname + ' lends you the trying slate, on its cord. A guest\'s slate, with a G in the corner.', 'gain'); }
    persist(gm);
  } });
  F.interact(s, dLx, 0.5, dq, { radius: 1.0, prompt: 'Open the dust drawer', onUse: async (gm) => {
    sfx(gm, s, F, 'hatch', dLx, 0.1, dq); find(gm, 'sloe-old-chalk');
    await say(gm, lot.name, [SLATE_DUST[rid] || SLATE_DUST.base, 'Swept dust pressed again makes a stick for 0.01, against 0.25 new. The drum\'s chalk has been round more times than its oldest yew has had needles.']);
  } });
  F.interact(s, -bs * (iw - 0.5), 1.5, qc - 0.95, { radius: 1.1, priority: -0.2, prompt: 'Read the counter card', onUse: async (gm) => { await say(gm, lot.name, [card, SLATE_SUM]); } });

  s.zoneBox({ id: lot.id, place: 'sloe-slates', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · ' + (half ? 'half price' : seconds ? 'slates, seconds' : 'slates and chalk'), ambience: 'shop', reverb: rid === 'unsigned' || rid === 'mill' ? 'room' : 'felt', cell: info.key });
  if (openNow) s.every((dt, gm) => { if (Math.random() < dt * 0.12) sfx(gm, s, F, 'chalk', benchLx, 1.0, bq - 0.5, { vol: 0.5 }); });
  M.done();
}

// what only one region has in its slate shop
function regionCorner(g, F, r, rid, o) {
  const { bs, iw, qc, felt } = o, lx = -bs * (iw - 0.45);
  if (rid === 'woodtable') { g.mat('cane', '#c49a62'); g.cyl(-bs * (iw - 1.7), 0, 1.0, 0.18, 0.2, { segs: 10, capTop: false }); g.mat('plain', C.chalk); for (let i = 0; i < 14; i++) g.cyl(-bs * (iw - 1.7) + Math.cos(i * 2.3) * 0.1, 0.17, 1.0 + Math.sin(i * 2.3) * 0.1, 0.008, 0.03, { segs: 5 });
    for (let i = 0; i < 3; i++) { g.push(); g.move(-bs * (iw - 0.8) - 0.15 + i * 0.15, 0.5, 2.0 - 0.1 + i * 0.05); g.rotX(-Math.PI / 2 + 0.02); slateL(g, 0, -0.1, 0, 0.24, 0.18, { draw: true, seed: i + 7 }); g.pop(); } }
  else if (rid === 'unsigned') { g.mat('wood', '#3a2a20'); g.box(lx - 0.15, 0, qc - 2.6, lx + 0.15, 1.6, qc - 2.2, { bevel: 0.03 }); g.mat('cast', C.brass); for (const y of [0.05, 1.5]) g.box(lx - 0.16, y, qc - 2.61, lx + 0.16, y + 0.05, qc - 2.19); }
  else if (rid === 'mill') { g.mat('wood', '#a8916a'); g.box(lx - 0.45, 0, 1.3, lx + 0.45, 0.12, 2.3, { faces: 'xXyYzZ' }); for (let k = 0; k < 9; k++) slateFlatL(g, lx + (k % 2 ? 0.2 : -0.2), 0.12 + Math.floor(k / 2) * 0.02, 1.55 + (k % 3) * 0.3, 0.38, 0.28, { frame: C.slate2 });
    g.mat('weave', '#d8d0bc'); g.ball(lx, 0.25, qc - 2.0, 0.22, 0.25, 0.18, { segs: 8, rings: 4, bottom: -0.6 }); g.mat('plain', '#ecebe4', { rough: 0.6 }); g.ball(-bs * 0.4, 0.004, 1.6, 0.9, 0.002, 0.6, { segs: 10, rings: 1, bottom: 0 }); }
  else if (rid === 'hushed') { shoeL(g, -bs * (iw - 0.35), 0, 0.45, 0.26, C.yew, C.lichen); shoeL(g, -bs * (iw - 0.55), 0, 0.48, 0.26, C.yew, C.lichen); g.mat('felt', felt[1]); g.box(o.doorLx - 0.5, 0.004, 0.3, o.doorLx + 0.5, 0.016, 1.0, { faces: 'YxXzZ' }); }
  else if (rid === 'night') { g.mat('weave', C.night); for (let i = 0; i < 2; i++) g.box(lx - 0.1, 1.55 - i * 0.04, 1.2 + i * 0.3, lx + 0.02, 1.62 - i * 0.04, 1.4 + i * 0.3, { faces: 'xXyYzZ' }); }
}

// ---------------------------------------------------------------------------------------------------------------
// The soler: soft soles, felt or cork, no nails (hushed, wood-and-table, mill and night blocks)
// ---------------------------------------------------------------------------------------------------------------
const SHELF = { hushed: 'felt', woodtable: 'child', mill: 'boots', night: 'worn', unsigned: 'boots', talking: 'felt' };
const SOLE_SLATE = { hushed: ['FELT SOLES', ['past this point', 'and past the arcade']], woodtable: ['WHILE YOU WAIT', ['children first', 'they cannot sit still']],
  mill: ['CORK FOR THE MILLS', ['felt drinks the steam', 'offcuts from the corkworks']], night: ['OPEN AT FIVE', ['in the evening', 'good morning']],
  unsigned: ['NAILS OUT', ['for the wood', 'nails back in for Friday']], talking: ['FOR THE TEA DANCE', ['soft soles spin', 'half a g']] };

async function buildSoles(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.soles', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), hours = SHOP_HOURS[rid] || SHOP_HOURS.woodtable;
  const open = () => within(hourOf(game), hours), openNow = open(), felt = feltOf(r, 3), quiet = rid === 'hushed' || rid === 'night';
  const SH = shell(s, F, lot, { floor: quiet ? ['felt', shadeHex(felt[0], 1.1)] : pal.floor, wall: pal.wall, wallMat: rid === 'mill' ? 'block' : 'plaster', dado: { h: 0.9, mat: 'wood', tint: pal.dado }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, doorLx: bs * r.f(0.3, iw - 1.5), beam: C.bark, felt, awningOn: rid === 'woodtable' || rid === 'unsigned',
    pipeSide: -bs, pipe: '#8a7a6a', frieze: felt[1], glow: { sky: openNow ? '#efe2c8' : '#9aa0a4', ground: '#7a6a58', power: (openNow ? 0.3 : 0.13) * (quiet ? 0.8 : 1) } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = givenOf(lot.seed, 'soles'), who = { name: kname, colour: '#d8c8a8' };
  await tick();

  // the window: pairs of soft-soled shoes on the bed, tagged
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: felt[2] });
    F.draw(s, 'detail', (g) => { const n = Math.max(1, Math.floor((l1 - l0) / 0.38)); for (let i = 0; i < n; i++) { const x = l0 + 0.2 + i * (l1 - l0 - 0.4) / Math.max(1, n - 1), up = [C.bloom, C.yew, C.oat, felt[0]][i % 4], cork = rid === 'mill' || i % 3 === 2;
      g.push(); g.move(x, y, 0.5); g.rotY(Math.PI + (i % 2 ? 0.25 : -0.2)); shoeL(g, -0.06, 0, 0, rid === 'woodtable' && i % 2 ? 0.17 : 0.26, up, cork ? C.cork : C.lichen, { cork, boot: rid === 'mill' && i % 2 === 0 }); shoeL(g, 0.07, 0, 0.02, rid === 'woodtable' && i % 2 ? 0.17 : 0.26, up, cork ? C.cork : C.lichen, { cork, boot: rid === 'mill' && i % 2 === 0 }); g.pop(); } });
  }
  await tick();

  // ---- the last bench at the back under a low lamp; the soler's stool; the glue pot on the warm plate beside it ----
  const lbLx = -bs * r.f(0.2, Math.max(0.3, iw - 2.2)), lbq = bq - 1.2;
  F.prop(s, 'sloe.sh-lastbench', lbLx, 0, lbq, Math.PI, { wood: C.bark, upper: [C.bloom, C.yew, C.oat][lot.seed % 3], sole: rid === 'mill' ? C.cork : C.lichen });
  F.prop(s, 'stool', lbLx, 0, lbq + 0.62, 0, { h: 0.5, wood: C.bark }, { noSpots: true });
  F.prop(s, 'shops-food.shade', lbLx, H, lbq, 0, { L: 1.45, col: felt[0], inner: '#fbefd6' });
  F.lamp(s, 'bulb', lbLx, H - 1.55, lbq, { clip, power: openNow ? 0.9 : 0.25, K: 2900, range: 3.2, lampFlag: !(rid === 'night' && !openNow) });
  const gpLx = lbLx + bs * 1.05;
  F.draw(s, 'furniture', (g) => { g.mat('wood', C.bark); g.box(gpLx - 0.3, 0, lbq - 0.25, gpLx + 0.3, 0.8, lbq + 0.25, { bevel: 0.01 }); g.mat('cast', C.brass, { rough: -0.2 }); g.box(gpLx - 0.22, 0.8, lbq - 0.18, gpLx + 0.22, 0.83, lbq + 0.18, { bevel: 0.006 });
    g.mat('cast', '#c47a45'); g.tube([[gpLx, 0.81, lbq + 0.2], [gpLx, 0.81, bq - 0.05], [gpLx, H - 0.3, bq - 0.05]], 0.02, { segs: 6 }); });
  F.solid(s, gpLx - 0.3, 0, lbq - 0.25, gpLx + 0.3, 0.83, lbq + 0.25);
  F.prop(s, 'craft.gluepot', gpLx - 0.05, 0.83, lbq, 0, { glaze: C.bark });
  await tick();

  // ---- the back wall: shoes waiting to be called for; the side wall: sheets of felt and cork ----
  const shW = Math.min(2.2, 2 * iw - 1.4);
  F.prop(s, 'sloe.sh-shoeshelf', bs * (iw - shW / 2 - 0.1), 0, bq - 0.18, Math.PI, { w: +shW.toFixed(1), kind: SHELF[rid] || 'felt', uppers: [C.bloom, C.yew, C.lichen, C.bark, felt[0]].join(','), seed: lot.seed % 11 });
  const shq0 = 1.4, shq1 = lbq - 0.6, sheetLen = Math.max(1.4, shq1 - shq0);
  F.prop(s, 'sloe.sh-sheets', -bs * (iw - 0.02), 0, (shq0 + shq1) / 2, bs * Math.PI / 2, { w: +sheetLen.toFixed(1), felts: felt.join(','), cork: rid === 'mill' ? 0.75 : rid === 'hushed' ? 0.2 : 0.45, seed: lot.seed % 5 });
  // the cutting table under the sheets: a sheet laid out, a sole pattern chalked on it, the knife and the offcut basket
  const ctLx = -bs * (iw - 0.78), ctq0 = shq0 + 0.1, ctq1 = Math.min(shq1, shq0 + 1.7), ctq = (ctq0 + ctq1) / 2;
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', C.birchWood, { rough: -0.05 }); g.box(ctLx - 0.32, 0.78, ctq0, ctLx + 0.32, 0.82, ctq1, { bevel: 0.01 });
    g.mat('wood', C.bark); for (const a of [ctq0 + 0.06, ctq1 - 0.06]) for (const b of [-0.27, 0.27]) g.box(ctLx + b - 0.025, 0, a - 0.025, ctLx + b + 0.025, 0.78, a + 0.025, { faces: 'xXzZ' });
    g.box(ctLx - 0.29, 0.18, ctq0 + 0.04, ctLx + 0.29, 0.2, ctq1 - 0.04, { faces: 'yY' });
    g.mat('felt', felt[0]); g.box(ctLx - 0.26, 0.82, ctq0 + 0.1, ctLx + 0.24, 0.832, ctq1 - 0.25, { faces: 'YxXzZ' });
    g.mat('plain', C.chalk); for (const dz of [0, 0.32]) { g.push(); g.move(ctLx - 0.02, 0.833, ctq0 + 0.35 + dz); g.ball(0, 0, 0, 0.045, 0.0015, 0.13, { segs: 10, rings: 1, bottom: 0 }); g.pop(); }
    g.mat('cast', '#9aa0a4', { rough: -0.3 }); g.box(ctLx + 0.05, 0.832, ctq1 - 0.2, ctLx + 0.2, 0.836, ctq1 - 0.18); g.mat('wood', C.bark); g.box(ctLx + 0.2, 0.83, ctq1 - 0.205, ctLx + 0.29, 0.845, ctq1 - 0.175, { bevel: 0.004 });
    g.mat('cane', '#b88a52'); g.cyl(ctLx, 0, ctq1 + 0.35, 0.2, 0.3, { segs: 10, capTop: false }); g.mat('felt', felt[1]); g.ball(ctLx, 0.27, ctq1 + 0.35, 0.17, 0.05, 0.17, { segs: 8, rings: 3, bottom: 0 });
    g.mat('speckle', C.cork); g.ball(ctLx + 0.06, 0.31, ctq1 + 0.3, 0.08, 0.03, 0.06, { segs: 6, rings: 2, bottom: 0 });
  });
  F.solid(s, ctLx - 0.32, 0, ctq0, ctLx + 0.32, 0.84, ctq1); F.solid(s, ctLx - 0.2, 0, ctq1 + 0.15, ctLx + 0.2, 0.3, ctq1 + 0.55);
  F.prop(s, 'shops-food.shade', ctLx + bs * 0.1, H, ctq, 0, { L: 1.2, col: felt[2], inner: '#fbefd6' });
  F.lamp(s, 'bulb', ctLx + bs * 0.1, H - 1.3, ctq, { clip, power: openNow ? 0.7 : 0.08, K: 3300, range: 3.2 });
  // the waiting bench on the other side wall, a pair of shoes off in front of it, the nail jar on a shelf by the door
  const wq = Math.max(2.2, Math.min(lbq - 1.4, 3.4));
  F.prop(s, 'bench', bs * (iw - 0.3), 0, wq, -bs * Math.PI / 2, { w: 1.6, back: true, wood: C.bark }, { noSpots: true });
  for (const dq of [-0.4, 0.4]) F.spot(s, 'sit', bs * (iw - 0.32), 0.46, wq + dq, -bs * Math.PI / 2, { tags: ['shop', 'soles', 'wait', 'socks'] });
  F.lamp(s, 'bulb', bs * (iw - 0.9), H - 0.5, wq + 0.4, { clip, power: openNow ? 0.45 : 0.06, K: 2800, range: 3 });
  F.draw(s, 'deco', (g) => { g.mat('cast', C.brass); g.cyl(bs * (iw - 0.9), H - 0.5, wq + 0.4, 0.1, 0.5, { segs: 10, r1: 0.01 }); g.mat('diffuser', '#f3e6c8', { emissive: openNow ? 2.5 : 0.2, lamp: true }); g.ball(bs * (iw - 0.9), H - 0.55, wq + 0.4, 0.09, 0.09, 0.09, { segs: 10, rings: 6 }); });
  if (iw > 5.4) { F.prop(s, 'craft.mirror', bs * (iw - 0.35), 0, Math.min(lbq - 0.4, wq + 2.4), -bs * Math.PI / 2, { wood: C.bark });
    for (let i = 0; i < 2; i++) { const cx = bs * (iw - 2.2 - i * 0.8), cq = Math.max(1.4, wq - 0.9); if (Math.abs(cx - doorLx) > 1.0) F.prop(s, 'chair', cx, 0, cq, Math.PI * 0.85 * bs, { wood: C.bark, seat: felt[i] }); } }
  F.draw(s, 'detail', (g) => { shoeL(g, bs * (iw - 0.95), 0, wq - 0.2, 0.26, C.bark, C.lichen); shoeL(g, bs * (iw - 0.95) + 0.12, 0, wq - 0.05, 0.26, C.bark, C.lichen);
    const jx = bs * (iw - 0.2), jq = 1.15; g.mat('wood', C.bark); g.box(Math.min(jx, jx - bs * 0.25), 1.3, jq - 0.25, Math.max(jx, jx - bs * 0.25), 1.33, jq + 0.25, { faces: 'xXyYzZ' });
    g.mat('cast', '#6a6e70'); for (let i = 0; i < 9; i++) g.box(jx - bs * 0.1 - 0.02 + (i % 3) * 0.014, 1.34 + Math.floor(i / 3) * 0.012, jq - 0.02 + (i % 2) * 0.012, jx - bs * 0.1 + (i % 3) * 0.014, 1.35 + Math.floor(i / 3) * 0.012, jq + (i % 2) * 0.012);
    g.mat('diffuser', '#dfe8e4', { rough: -0.4 }); g.cyl(jx - bs * 0.1, 1.33, jq, 0.06, 0.16, { segs: 10, capTop: false }); g.mat('cast', C.brass); g.cyl(jx - bs * 0.1, 1.49, jq, 0.062, 0.02, { segs: 10 }); });
  await tick();

  // ---- the foot slate in the middle of the floor: stand on it in your socks and the soler chalks round your foot ----
  let fsq = 0, fsLx = 0;
  if (lbq - 1.7 - 2.7 > 0.9 && Math.abs(doorLx) < iw) {
    fsLx = -bs * Math.min(1.1, Math.max(0.4, iw * 0.25)); fsq = Math.min(lbq - 2.2, 3.6);
    if (Math.abs(fsLx - doorLx) < 1.6) fsLx = doorLx - bs * 1.7;
    F.draw(s, 'furniture', (g) => {
      g.mat('felt', felt[2]); g.box(fsLx - 1.0, 0.002, fsq - 0.75, fsLx + 1.0, 0.012, fsq + 0.75, { faces: 'YxXzZ' });
      g.mat('wood', C.birchWood); g.box(fsLx - 0.36, 0.012, fsq - 0.26, fsLx + 0.36, 0.05, fsq + 0.26, { bevel: 0.008 });
      g.mat('slate', C.slate); g.box(fsLx - 0.32, 0.05, fsq - 0.22, fsLx + 0.32, 0.056, fsq + 0.22, { faces: 'Y' });
      g.mat('plain', C.chalk, { rough: 0.6 }); for (const dx of [-0.11, 0.11]) { g.ball(fsLx + dx, 0.057, fsq + 0.02, 0.055, 0.001, 0.13, { segs: 12, rings: 1, bottom: 0 }); }
      g.mat('slate', shadeHex(C.slate, 0.85)); for (const dx of [-0.11, 0.11]) g.ball(fsLx + dx, 0.058, fsq + 0.02, 0.048, 0.001, 0.122, { segs: 12, rings: 1, bottom: 0 });
      g.mat('wood', C.bark); g.box(fsLx - 0.06, 0.05, fsq - 0.2, fsLx + 0.06, 0.07, fsq + 0.2, { bevel: 0.004 });
    });
    for (const dx of [-0.75, 0.75]) F.prop(s, 'stool', fsLx + dx, 0, fsq + 0.45, 0, { h: 0.42, wood: C.bark, seat: felt[0] });
    F.prop(s, 'shops-food.shade', fsLx, H, fsq, 0, { L: 0.95, col: C.slate, inner: '#fbefd6' });
    F.lamp(s, 'bulb', fsLx, H - 1.0, fsq, { clip, power: openNow ? 0.55 : 0.06, K: 3100, range: 3.2 });
    F.solid(s, fsLx - 0.36, 0, fsq - 0.26, fsLx + 0.36, 0.06, fsq + 0.26);
    if (openNow) F.spot(s, 'stand', fsLx + 0.11, 0.06, fsq + 0.02, Math.PI, { tags: ['shop', 'soles', 'socks'] });
    F.interact(s, fsLx, 0.5, fsq, { radius: 1.1, prompt: 'Stand on the foot slate', onUse: async (gm) => {
      sfx(gm, s, F, 'chalk', fsLx, 0.1, fsq);
      await say(gm, open() ? who : lot.name, open() ? ['Shoes off. Stand still. ' + ['A long foot and a high arch. Felt for you, and plenty of it.', 'Wide at the toe. You have walked a lot of decks.', 'One foot is longer than the other. Everybody\'s is. I cut to the long one.', 'Small. I will cut these from the children\'s offcuts and nobody will know.'][(lot.seed + (gm.flags['sloe.resoled'] || 0)) % 4], 'The soler chalks round both feet, wipes the slate and writes two numbers on the back of your tag.'] : ['A foot slate on a low frame, chalk outlines of two feet wiped nearly away. A slate beside it: STAND HERE IN SOCKS.']);
    } });
  }

  // ---- the region's own things ----
  F.draw(s, 'detail', (g) => {
    if (rid === 'hushed') { g.mat('felt', C.yew); g.box(doorLx - 0.55, 0.004, 0.25, doorLx + 0.55, 0.02, 1.0, { faces: 'YxXzZ' }); g.mat('felt', C.chalk); g.box(doorLx - 0.5, 0.02, 0.95, doorLx + 0.5, 0.022, 0.98, { faces: 'Y' }); }
    if (rid === 'woodtable') { g.mat('cast', '#3a3a34'); g.push(); g.move(-bs * (iw - 0.3), 0.3, 1.2); g.rotZ(Math.PI / 2); g.cyl(0, -0.03, 0, 0.28, 0.06, { segs: 14 }); g.pop(); g.mat('cast', '#9a9a92'); g.push(); g.move(-bs * (iw - 0.3), 0.3, 1.2); g.rotZ(Math.PI / 2); g.cyl(0, -0.035, 0, 0.06, 0.07, { segs: 8 }); g.pop(); }
    if (rid === 'mill') { g.mat('wood', '#7a6a50'); g.cyl(-bs * (iw - 0.6), 0, lbq - 1.3, 0.28, 0.4, { segs: 12, capTop: false }); g.mat('speckle', C.cork); for (let i = 0; i < 10; i++) g.box(-bs * (iw - 0.6) - 0.18 + (i % 4) * 0.09, 0.3 + Math.floor(i / 4) * 0.03, lbq - 1.4 + (i % 3) * 0.07, -bs * (iw - 0.6) - 0.1 + (i % 4) * 0.09, 0.33 + Math.floor(i / 4) * 0.03, lbq - 1.3 + (i % 3) * 0.07); }
    if (rid === 'night') { g.mat('weave', C.night); g.box(lbLx - 0.15, 0.9, bq - 0.05, lbLx + 0.15, 0.95, bq - 0.02); g.mat('knit', '#2e3438'); g.box(lbLx + 0.2, 0.62, lbq - 0.2, lbLx + 0.45, 0.66, lbq - 0.05, { bevel: 0.01 }); }
  });
  if (rid === 'night') F.lamp(s, 'bulb', bs * (iw - 0.4), 2.4, 1.0, { clip, power: 0.3, K: 1900, range: 1.8 });
  F.sign(s, { kind: 'board', title: 'Soft soles', lines: ['Resole, felt or cork|0.70', 'Heel only|0.30', 'New soles from sheet|3', 'Ten minutes|sit'], palette: [C.slate, C.chalk, '#c9b88a'] }, bs * (iw - 0.01), 1.9, Math.min(lbq - 0.5, wq + 1.4), -bs * Math.PI / 2, { w: 0.9, h: 0.6 });
  const ss = SOLE_SLATE[rid] || SOLE_SLATE.hushed;
  slateSign(s, F, ss[0], ss[1], -bs * (iw - 0.01), 1.75, 0.85, bs * Math.PI / 2, 0.5, 0.62);
  await tick();

  // ---- people ----
  if (openNow) {
    F.spot(s, 'work', lbLx, 0, lbq + 0.62, Math.PI, { tags: ['shop', 'soles', 'craft', 'work', 'counter'] });
    F.spot(s, 'browse', -bs * (iw - 1.45), 0, ctq, -bs * Math.PI / 2, { tags: ['shop', 'soles'] });
    if (shq1 - ctq1 > 1.0) F.spot(s, 'browse', -bs * (iw - 0.85), 0, (ctq1 + shq1) / 2 + 0.3, -bs * Math.PI / 2, { tags: ['shop', 'soles'] });
    F.spot(s, 'customer', lbLx + bs * 0.3, 0, lbq - 0.95, 0, { tags: ['shop', 'soles'] });
  }
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [doorLx, 2.2], [doorLx, lbq - 0.95], [lbLx + bs * 0.3, lbq - 0.95]], { width: 1.1 });
  F.path(s, [[lbLx + bs * 0.3, lbq - 0.95], [lbLx + bs * 0.9, lbq - 0.3], [lbLx + bs * 0.9, lbq + 0.62], [lbLx, lbq + 0.62]], { width: 0.8 });
  F.path(s, [[doorLx, 2.2], [bs * (iw - 0.9), wq]], { width: 0.9 });
  F.path(s, [[doorLx, 2.2], [-bs * (iw - 1.45), 2.2], [-bs * (iw - 1.45), ctq]], { width: 0.9 });
  if (fsq) F.path(s, [[doorLx, fsq], [fsLx + bs * 1.0, fsq]], { width: 0.9 });

  // ---- things to do ----
  const SOLES = (gm, cork) => [
    { id: 'resole', name: cork ? 'Resole in cork' : 'Resole in felt', price: 0.7, desc: (cork ? 'Cork lasts longer.' : 'Felt is quieter.') + ' Ten minutes on the bench in your socks.', give: 'sloe-soles' },
    { id: 'heel', name: 'Heel only', price: 0.3, desc: 'The heel goes first on a stair. Five minutes.' },
    { id: 'sheet', name: 'New soles from sheet', price: 3, desc: 'Cut new from a sheet of felt, a hundred and twenty grams: three kilowatt-hours of it.', give: 'sloe-soles' },
  ];
  F.interact(s, lbLx, 1.0, lbq - 0.5, { radius: 1.2, prompt: () => (open() ? 'Have your shoes resoled' : 'The last bench'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['The bench is swept and the lamp is off. A slate on the last: ' + (rid === 'night' ? 'ASLEEP. OPEN AT FIVE, EVENING.' : 'BACK AT ' + hourWord(hours[0]).toUpperCase() + '. LEAVE THEM ON THE STEP WITH A TAG.')]); return; }
    let cork = false;
    if (gm.ui) { gm.busy++; try { const v = await gm.ui.choose(who, '"Felt or cork?"', [{ label: 'Felt', sub: 'quieter', value: 'felt' }, { label: 'Cork', sub: 'lasts longer', value: 'cork' }]); if (v === null || v === undefined) return; cork = v === 'cork'; } finally { gm.busy--; } }
    await say(gm, who, [cork ? 'Cork. Good. You will be back for felt when you go up to the wood.' : 'Felt. Everyone chooses felt. Then they come back for cork.']);
    const it = await buy(gm, F, lot.name, 'FELT. CORK. NO NAILS.', SOLES(gm, cork), who, W.band);
    if (!it) return;
    if (gm.ui && gm.ui.fade) await gm.ui.fade(true, 0.5);
    if (gm.clock && typeof gm.clock.minutes === 'number') { gm.clock.minutes += it.id === 'heel' ? 5 : 10; if (gm.clock.minutes >= 1440) { gm.clock.minutes -= 1440; gm.clock.day++; } if (gm.events) gm.events.emit('clock:jump'); }
    for (let k = 0; k < 4; k++) sfx(gm, s, F, 'knock', lbLx, 0.9, lbq, { vol: 0.35 });
    if (gm.ui && gm.ui.fade) await gm.ui.fade(false, 0.5);
    note(gm, pickBy(lot.seed + (gm.flags['sloe.resoled'] || 0), 'sit', SOLE_SIT), 'gain');
    gm.flags['sloe.resoled'] = (gm.flags['sloe.resoled'] || 0) + 1; if (cork) gm.flags['sloe.cork'] = true; persist(gm);
  } });
  F.interact(s, lbLx + bs * 0.3, 1.5, lbq + 0.5, { radius: 1.0, kind: 'talk', priority: -0.1, prompt: () => (open() ? 'Talk to ' + kname : 'Nobody at the bench'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['Nobody at the bench. Open ' + hourWord(hours[0]) + ' till ' + hourWord(hours[1]) + '.']); return; }
    const k = Math.floor(hourOf(gm) / 3);
    if (rid === 'night') custom(gm, 'Night morning');
    await say(gm, who, [(rid === 'night' && hourOf(gm) >= 17 && hourOf(gm) < 21 ? 'Good morning. ' : '') + SOLER[(lot.seed + k) % SOLER.length], pickBy(lot.seed, 'sr' + k, SOLE_REGION[rid] || SOLE_REGION.hushed)]);
  } });
  F.interact(s, bs * (iw - 0.35), 1.4, 1.15, { radius: 0.9, prompt: 'Read the jar of nails', onUse: async (gm) => { await say(gm, lot.name, ['A glass jar of nails with a label in a careful hand: ' + pickBy(lot.seed, 'jar', SOLE_JAR)]); } });
  F.interact(s, ctLx, 1.1, ctq, { radius: 1.2, prompt: 'Feel the felt, then the cork', onUse: async (gm) => {
    await say(gm, lot.name, ['Felt is quieter. Cork lasts longer. The soler says everyone chooses felt and comes back for cork.', 'A new felt sole is about a hundred and twenty grams: three kilowatt-hours new, at twenty-five a kilogram. A resole from offcuts is ten minutes of the soler\'s time at four an hour: 0.70.']);
  } });

  s.zoneBox({ id: lot.id, place: 'sloe-soles', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · felt, cork, no nails', ambience: 'shop', reverb: quiet ? 'felt' : 'room', cell: info.key });
  if (openNow) s.every((dt, gm) => { if (Math.random() < dt * 0.2) sfx(gm, s, F, Math.random() < 0.7 ? 'knock' : 'scissors', lbLx, 0.9, lbq, { vol: 0.25 }); });
  M.done();
}

registerLot('shop.slates', buildSlates);
registerLot('shop.soles', buildSoles);

export const place = { id: 'sloe-lots-shops', name: 'Sloe: slates and soles', order: 2, always: true, build() {} };
