// Kittiwake's cobbler (shop.cobbler) and Long Shed seconds (shop.seconds) (content/drums/kittiwake.md, section 5).
// The cobbler: a counter, the bench with lasts and a small press under a lamp, a rack of shoes by owner with hire tags
// on the left shoes, the price board and its sum; shoes are the deposit for anything hired, so every shoe in the drum has
// sat on a shelf somewhere. The seconds shop: bolts on end in bins by colour, a fault card on every bolt, a cutting table
// with a brass rule let into its edge, offcuts by weight, the week's metres.
import { registerLot, say, note } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { frameOf, shell, counterAcross, windowBed, queueSpots, buy } from '../../places/lots_shops_food_kit.js';
import { BIRD, LININGS, CLOTHS, where, palOf, clothOf, personName, familyName, pickBy, hourOf, within, hourWord, n0, find, custom, meter, pairL, hangPairL, boltL, bulbL } from './lots_shops_kit.js';
import { COBBLER_HOURS, COBBLER_PRICES, COBBLER_SUM, COBBLER_KEEPER, COBBLER_REGION, COBBLER_RACK, COBBLER_CLOSED, COBBLER_MENU,
  SECONDS_HOURS, FAULTS, SECONDS_PRICES, SECONDS_SUM, SECONDS_KEEPER, SECONDS_REGION, SECONDS_TALLY, SECONDS_CLOSED } from './lots_shops_words.js';

const COBBLER_NOTICE = {
  common: [['LOST', 'one left shoe', 'child\'s, blue', 'it was the deposit'], ['THURSDAYS', 'at the bench too', '4.5 a pair', 'sole and all'], ['TIE THEM', 'by the laces', 'carry them', 'do not swing them']],
  shed: [['AWAY THURSDAY', 'shoes in the rack', 'name on the tag', 'not "me"'], ['THE CHANGE', 'open 04:30', 'drop them going in', 'collect going out'], ['TOE CAPS', 'for the treadle', 'ask', 'thirty years a stool']],
  league: [['STUDS OR SOLES', 'both', 'before Sunday', 'final week'], ['SLEEVES', 'are not boots', 'do not play', 'in sleeves'], ['BOOTS', 'a pair a season', 'children: half', 'heavy side leans']],
  loft: [['HIRE SHOES', 'tag came back alone?', 'ask here', 'we have the shelf'], ['LOST', 'hire tag, robin', 'number 2,206', 'shoes waiting'], ['READY FOR THE HALL', 'shoes first', 'tags second', 'sleeves third']],
  night: [['QUIET SOLES', 'for the crews', 'the stair sleeps', 'by day'], ['ROSE RIBBON', 'on a shoe:', 'asleep', 'we work quietly'], ['NET OUT 17:20', 'shoes in by 16:30', 'ready by five', 'lids on']],
};

async function buildCobbler(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.cobbler', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan), info = W.info, rid = COBBLER_HOURS[W.rid] ? W.rid : 'common', pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1);
  const hours = COBBLER_HOURS[rid], open = () => within(hourOf(game), hours), openNow = open(), cols = clothOf(r, 4);
  const SH = shell(s, F, lot, { floor: pal.floor, wall: pal.wall, wallMat: 'plaster', dado: { h: 1.15, mat: 'panel', tint: pal.dado }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, doorLx: doorSide * (iw - 1.4), beam: BIRD.ash, felt: [cols[0], BIRD.slate, cols[1]],
    awningOn: rid !== 'night', pipeSide: -bs, pipe: '#9aa6b2', frieze: cols[0], glow: { sky: '#fff2e0', ground: '#a89880', power: openNow ? 0.22 : 0.12 } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = personName(lot.seed, 'cobbler') + ' ' + familyName(lot.seed, 'cobbler'), who = { name: kname.split(' ')[0], colour: '#d8b080' };
  await tick();

  // ---- the window: resoled pairs on the bed with their tags, a last, a card ----
  const boots = rid === 'league', kids = rid === 'common';
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: cols[1] });
    F.draw(s, 'detail', (g) => { const n = Math.max(1, Math.floor((l1 - l0) / 0.42)); for (let i = 0; i < n; i++) pairL(g, l0 + 0.21 + i * (l1 - l0 - 0.42) / Math.max(1, n - 1), y, 0.48, Math.PI + r.f(-0.3, 0.3), kids && i % 2 ? 0.17 : 0.26, i % 3 ? '#5a3a26' : cols[i % cols.length], '#2b2622', { boot: boots && i % 2 === 0, tag: i % 2 ? BIRD.robin : null }); });
  }
  await tick();

  // ---- the counter: a pair waiting with its tag, a box of laces in bird colours, the bell ----
  const C = counterAcross(s, F, { qc: D - 3.2, gs: -bs, gap: Math.max(0.9, 2 * iw - 4.2), look: { body: pal.frame, top: BIRD.ash, trim: cols[0], panel: 'paint', panelTint: pal.dado } });
  const servLx = C.cm - bs * 0.3;
  F.draw(s, 'detail', (g) => {
    pairL(g, C.cm + bs * 0.4, C.CT, C.qc, Math.PI, 0.27, '#3a2a20', '#2b2622', { tag: BIRD.robin, boot: boots });
    const bx = C.cm - bs * 0.5; g.mat('wood', BIRD.ash); g.box(bx - 0.18, C.CT, C.qc - 0.12, bx + 0.18, C.CT + 0.06, C.qc + 0.12, { faces: 'xXzZ' });
    for (let i = 0; i < 8; i++) { g.mat('weave', LININGS[i % LININGS.length]); g.box(bx - 0.16 + i * 0.04, C.CT + 0.01, C.qc - 0.1, bx - 0.13 + i * 0.04, C.CT + 0.055, C.qc + 0.1, { faces: 'xXyY' }); }
    g.mat('cast', '#b08a45', { rough: -0.25 }); g.lathe(C.cm - bs * 0.95, C.qc - 0.1, [[0.05, C.CT], [0.045, C.CT + 0.02], [0.03, C.CT + 0.05], [0.006, C.CT + 0.07]], { segs: 10 });
  });
  for (const dx of [-0.26, 0.26]) { const x = C.cm + dx * C.cw; F.prop(s, 'shops-food.shade', x, H, C.qc, 0, { L: 0.95, col: cols[0] }); F.lamp(s, 'bulb', x, H - 1.05, C.qc, { clip, power: openNow ? 0.7 : 0.2, K: 3000, range: 3.8 }); }
  await tick();

  // ---- behind: the last bench and the press under a lamp, the price board and its sum on the back wall ----
  const lbW = Math.min(1.8, iw), lbLx = bs * (iw - lbW / 2 - 0.25);
  F.prop(s, 'kittiwake.lastbench', lbLx, 0, bq - 0.45, Math.PI, { w: +lbW.toFixed(1), wood: BIRD.ash });
  F.prop(s, 'stool', lbLx, 0, bq - 1.15, 0, { wood: BIRD.ash, h: 0.6 });
  F.lamp(s, 'spot', lbLx + bs * lbW * 0.3, 2.1, bq - 0.6, { clip, cone: [40, 16], power: openNow ? 0.9 : 0.15, K: 3600 });
  F.draw(s, 'deco', (g) => { const x = lbLx + bs * lbW * 0.3; g.mat('paint', BIRD.wingtip); g.tube([[x, H, bq - 0.6], [x, 2.15, bq - 0.6]], 0.006, { segs: 4 }); g.lathe(x, bq - 0.6, [[0.12, 1.98], [0.06, 2.12], [0.02, 2.16]], { segs: 10, capBottom: false }); });
  if (openNow) F.spot(s, 'work', lbLx + 0.4, 0, bq - 1.0, 0, { tags: ['shop', 'cobbler', 'work', 'mend'] });
  const pbLx = -bs * (iw - 1.0);
  F.sign(s, { kind: 'board', title: 'Prices', lines: ['Resole|4.5', 'Heel|1.8', 'Laces|0.2', 'A tag sewn on|0.1', 'New shoes|second-hand first'], palette: pal.sign }, pbLx, 1.9, bq - 0.02, Math.PI, { w: 1.0, h: 0.66 });
  F.sign(s, { kind: 'plate', text: '120 g of new', lines: ['3 · and half an hour, 1.5'] }, pbLx, 1.38, bq - 0.02, Math.PI, { w: 0.56, h: 0.2 });
  await tick();

  // ---- the rack of shoes by owner on one side wall; the bench to wait on in your socks on the other ----
  const rq = Math.max(2.0, (1.2 + C.qc - 0.6) / 2), rw = Math.min(3.0, C.qc - 1.6);
  F.prop(s, 'kittiwake.shoerack', -bs * (iw - 0.2), 0, rq, bs * Math.PI / 2, { w: +rw.toFixed(1), h: 1.9, rows: 5, kind: boots ? 'boots' : kids ? 'child' : 'adult', tags: rid === 'loft' ? 0.85 : 0.4, ribbons: rid === 'night' ? 0.35 : 0, seed: lot.seed % 6, wood: BIRD.ash });
  F.spot(s, 'browse', -bs * (iw - 1.0), 0, rq, -bs * Math.PI / 2, { tags: ['shop', 'cobbler'] });
  const wq = Math.max(1.6, rq - 0.2);
  F.prop(s, 'bench', bs * (iw - 0.32), 0, wq, -bs * Math.PI / 2, { w: 1.5, back: true, wood: rid === 'terrace' ? BIRD.fawn : BIRD.ash, metal: BIRD.wingtip }, { spot: { tags: ['shop', 'cobbler', 'wait', 'socks'] } });
  F.prop(s, 'crate', bs * (iw - 0.35), 0, wq + 1.15, 0, { w: 0.5, h: 0.28, d: 0.4, wood: BIRD.ash });
  F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) { g.mat('felt', [BIRD.mist, BIRD.rose, BIRD.fawn][k]); g.ball(bs * (iw - 0.35) - 0.13 + k * 0.13, 0.3, wq + 1.15 + (k % 2 ? 0.08 : -0.06), 0.05, 0.03, 0.11, { segs: 6, rings: 2, bottom: 0 }); } });
  F.lamp(s, 'globe', bs * (iw - 1.0), H, wq, { drop: 0.7, K: 2800, power: openNow ? 0.6 : 0.15, clip, range: 4.2 });
  const nb = COBBLER_NOTICE[rid][lot.seed % COBBLER_NOTICE[rid].length];
  F.sign(s, { kind: 'chalk', title: nb[0], lines: nb.slice(1) }, bs * (iw - 0.01), 1.75, wq + 0.05, -bs * Math.PI / 2, { w: 0.6, h: 0.74 });
  await tick();

  // the fitting stool in the middle on a mat, its sloped foot rest, a pair being tried; the wall of lasts by the price board
  const fx = (doorLx > 0 ? -1 : 1) * Math.min(1.2, iw - 2.6), fqq = Math.max(2.2, C.qc - 2.2);
  F.prop(s, 'rug', fx, 0, fqq, 0, { w: 1.6, d: 1.2, mat: 'weave', a: cols[2], b: pal.frame }, { noCollide: true });
  F.prop(s, 'stool', fx, 0, fqq + 0.2, 0, { wood: BIRD.ash, h: 0.42 }); F.spot(s, 'sit', fx, 0.42, fqq + 0.2, Math.PI, { tags: ['shop', 'cobbler', 'fitting'] });
  F.draw(s, 'detail', (g) => { g.mat('wood', BIRD.ash); g.prism([[fx - 0.15, fqq - 0.55], [fx + 0.15, fqq - 0.55], [fx + 0.15, fqq - 0.25], [fx - 0.15, fqq - 0.25]], 0, 0.14); g.mat('leather', cols[3]); g.box(fx - 0.14, 0.14, fqq - 0.54, fx + 0.14, 0.17, fqq - 0.26, { bevel: 0.01 }); pairL(g, fx + 0.35, 0, fqq - 0.3, 0.4, 0.26, cols[1], '#2b2622', { tag: BIRD.goldfinch }); });
  F.draw(s, 'deco', (g) => { const x0 = pbLx - 0.65, q = bq - 0.03; g.mat('wood', '#a8946c'); g.box(x0 - 0.05, 0.95, q - 0.02, x0 + 1.35, 1.0, q, { faces: 'zZyY' });
    for (let k = 0; k < 6; k++) { g.mat('wood', k % 2 ? '#a88a62' : '#b89a72'); g.ball(x0 + 0.1 + k * 0.23, 1.12, q - 0.06, 0.05, 0.12, 0.04, { segs: 6, rings: 3 }); } });
  // ---- the region's own touch ----
  const fq = Math.min(C.qc - 0.5, rq + rw / 2 + 0.5);
  if (rid === 'common') F.draw(s, 'deco', (g) => { const x = -bs * (iw - 0.04); g.mat('cast', '#9aa6b2'); g.box(x, 2.2, fq, x - bs * 0.03, 2.23, Math.min(C.qc - 0.2, fq + 1.2)); for (let k = 0; k < 3; k++) { g.push(); g.move(x - bs * 0.02, 0, fq + 0.2 + k * 0.4); g.rotY(bs * Math.PI / 2); hangPairL(g, 0, 2.2, 0, 0.16, LININGS[(k + lot.seed) % LININGS.length], '#2b2622', { tag: k === 1 ? BIRD.goldfinch : null }); g.pop(); } });
  else if (rid === 'league') F.prop(s, 'kittiwake.shoerack', bs * (iw - 0.2), 0, Math.min(C.qc - 1.0, wq + 2.1), -bs * Math.PI / 2, { w: 1.0, h: 0.9, rows: 2, kind: 'boots', tags: 0, seed: 3, wood: BIRD.greenfinch });
  else if (rid === 'night') F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) pairL(g, (doorLx > 0 ? -1 : 1) * (iw - 0.5), 0, 0.9 + k * 0.45, 0, 0.27, '#1e2328', '#3a3632', { ribbon: BIRD.rose }); });
  else if (rid === 'shed') F.draw(s, 'detail', (g) => { const x = bs * (iw - 0.35), q = Math.min(C.qc - 0.9, wq + 1.8); g.mat('brushed', '#9aa6b2'); g.cyl(x, 0.0, q, 0.12, 0.14, { segs: 10 }); g.mat('paint', BIRD.kingfisher); g.cyl(x, 0.14, q, 0.125, 0.025, { segs: 10 }); pairL(g, x, 0, q + 0.45, -bs * Math.PI / 2, 0.28, '#5e6b78', '#2b2622', { tag: BIRD.robin }); });
  else if (rid === 'loft') F.draw(s, 'deco', (g) => { const x = bs * (iw - 0.03), q = Math.min(C.qc - 0.9, wq + 1.7); for (let k = 0; k < 5; k++) { g.mat('paper', [BIRD.robin, BIRD.kingfisher, BIRD.goldfinch][k % 3]); g.box(x, 1.4 + (k % 2) * 0.12, q - 0.3 + k * 0.14, x - bs * 0.005, 1.48 + (k % 2) * 0.12, q - 0.25 + k * 0.14, { faces: 'xX' }); } });

  // ---- people and ways ----
  const keepLx = C.cm + bs * 0.1;
  if (openNow) { F.spot(s, 'counter', keepLx, 0, C.qc + 0.72, Math.PI, { tags: ['shop', 'cobbler'] }); F.spot(s, 'customer', servLx, 0, C.qc - 0.85, 0, { tags: ['shop', 'cobbler'] }); queueSpots(s, F, C, doorLx, servLx, ['shop', 'cobbler', 'queue'], 2); }
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [(doorLx + servLx) / 2, 2.0], [servLx, C.qc - 0.85]], { width: 1.1 });
  F.path(s, [[servLx, C.qc - 0.85], [C.gx, C.qc - 0.85], [C.gx, C.qc + 0.75], [keepLx, C.qc + 0.72], [lbLx, bq - 1.15]], { width: 0.8 });
  F.path(s, [[(doorLx + servLx) / 2, 2.0], [-bs * (iw - 1.0), rq]], { width: 0.9 });
  F.path(s, [[(doorLx + servLx) / 2, 2.0], [bs * (iw - 0.9), wq]], { width: 0.9 });

  // ---- things to do ----
  const lace = pickBy(lot.seed, 'lace', ['kingfisher', 'goldfinch', 'robin', 'jay bar', 'greenfinch']);
  F.interact(s, servLx, 1.15, C.qc - 0.5, { radius: 1.0, prompt: () => (open() ? 'Have something done' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl', COBBLER_CLOSED), 'Open ' + hourWord(hours[0]) + ' till ' + hourWord(hours[1]) + '.']); return; }
    const items = COBBLER_MENU.map((m) => Object.assign({}, m, m.id === 'laces' ? { desc: 'A pair of ' + lace + ' laces, long enough to tie the shoes together when you carry them.' } : {}));
    const it = await buy(gm, F, lot.name, COBBLER_PRICES, items, who, W.band);
    if (it) { custom(gm, 'Shoes as the deposit'); if (gm.sfxAt) { const w = F.L(lbLx, bq - 0.5); gm.sfxAt(it.id === 'resole' || it.id === 'heel' ? 'knock' : 'scissors', s.frame, w[0], 1.0, w[1]); } gm.flags['kw.cobbled'] = (gm.flags['kw.cobbled'] || 0) + 1; }
  } });
  F.interact(s, keepLx, 1.5, C.qc + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + who.name : 'Nobody at the bench'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl2', COBBLER_CLOSED)]); return; }
    const k = COBBLER_KEEPER[(lot.seed + Math.floor(hourOf(gm) / 4)) % COBBLER_KEEPER.length];
    await say(gm, who, k.concat([pickBy(lot.seed, 'r' + Math.floor(hourOf(gm) / 6), COBBLER_REGION[rid])]));
  } });
  const rk = COBBLER_RACK.slice(); new Rng(lot.seed ^ 77).shuffle(rk);
  F.interact(s, -bs * (iw - 0.9), 1.1, rq, { radius: 1.2, prompt: 'Read the tags on the rack', onUse: async (gm) => {
    custom(gm, 'Shoes as the deposit'); const n = (gm.flags['kw.rack.' + lot.id] = ((gm.flags['kw.rack.' + lot.id] || 0) + 1));
    const t = rk[n % rk.length], t2 = rk[(n + 1) % rk.length];
    const extra = rid === 'night' ? ['Two pairs have a rose ribbon tied through the laces. Their owners sleep by day; the cobbler does those last, quietly.'] : rid === 'league' ? ['The boots are tagged by eleven: Heavyside, Breakside, the Day Shift. The studs are worn flat on one side.'] : [];
    if (rid === 'night') custom(gm, 'Rose ribbon');
    await say(gm, lot.name, ['TAG ' + t[0] + ', a ' + t[1] + ' tag. ' + t[2], 'TAG ' + t2[0] + ', ' + t2[1] + '. ' + t2[2]].concat(extra));
  } });
  F.interact(s, pbLx, 1.6, bq - 0.9, { radius: 1.2, priority: -0.2, prompt: 'Read the price board', onUse: (gm) => say(gm, lot.name, [COBBLER_PRICES, COBBLER_SUM]) });
  F.interact(s, bs * (iw - 0.9), 0.9, wq + 1.15, { radius: 0.9, priority: -0.4, prompt: 'Look in the box of house shoes', onUse: (gm) => { custom(gm, 'Shoes as the deposit'); return say(gm, lot.name, [pickBy(lot.seed, 'hs', ['Felt house shoes, a dozen pairs, every size. "For anyone who lost their half of the tag. Bring them back when your shoes come home."', 'A box of soft shoes in rose and grey and fawn. Lose your half of a hire tag and you go home in these.', 'House shoes, lent. A card: "Your shoes are on a shelf somewhere. These will do till they come back."', 'A box of felt shoes and a list of who has borrowed which. Most of the list is children.'])]); } });

  s.zoneBox({ id: lot.id, place: 'kittiwake-cobbler', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'resoling, heels, laces, tags' : 'shut till ' + hourWord(hours[0])), ambience: 'shop', reverb: 'room', cell: info.key, trade: lot.trade, front: lot.front });
  void note; void n0; void find; void bulbL; void boltL; void CLOTHS;
  M.done(F);
}

// ---------------------------------------------------------------------------------------------------------------
// Long Shed seconds
// ---------------------------------------------------------------------------------------------------------------
const SECONDS_NOTICE = {
  common: [['PATCHES', 'that show', 'for knees', 'by weight'], ['FIRST LININGS', 'choose from the book', 'buy from the bin', 'a year of goldfinch'], ['LOST BASKET', 'grey coat', 'robin lining', 'very nice']],
  shed: [['SWEEPSTAKE', 'week 3, one kay', 'guess the metres', 'last: rank 12, by four'], ['THIS WEEK', 'linings', 'it is always', 'linings'], ['OFF THE HOIST', 'bolts in daily', 'tags still wet', 'mind the card']],
  loft: [['CUTTERS', 'linings 2.5 a metre', 'no faults in sleeves', 'coats welcome'], ['LININGS TURNED', 'upstairs, 5', 'cloth from here', 'grey stays grey'], ['GREY FROM ABOVE', 'colour', 'from underneath', 'choose well']],
};

async function buildSeconds(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.seconds', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan), info = W.info, rid = SECONDS_HOURS[W.rid] ? W.rid : 'common', pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1);
  const hours = SECONDS_HOURS[rid], open = () => within(hourOf(game), hours), openNow = open();
  // the bins' cloths, in the order they stand; this shop's six by seed, grey always among them
  const cl = CLOTHS.slice(); new Rng(lot.seed ^ 5).shuffle(cl); const mine = cl.filter((c) => c[0] !== 'grey on grey').slice(0, 5).concat([CLOTHS[7]]);
  const SH = shell(s, F, lot, { floor: pal.floor, wall: pal.wall, wallMat: 'plaster', dado: { h: 1.0, mat: 'wood', tint: BIRD.ash }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, emblem: 'thread', doorLx: doorSide * (iw - 1.4), beam: BIRD.ash, felt: [mine[0][1], BIRD.mist, mine[1][1]],
    awningOn: true, pipeSide: bs, pipe: '#9aa6b2', frieze: mine[2][1], glow: { sky: '#fff6ea', ground: '#b0a690', power: openNow ? 0.24 : 0.12 } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = personName(lot.seed, 'seconds'), who = { name: kname, colour: '#c8d890' };
  await tick();

  // ---- the window: lengths laid in folds, a bolt on end, a fault card turned to the glass ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: mine[3][1] });
    F.draw(s, 'detail', (g) => { const n = Math.max(1, Math.floor((l1 - l0) / 0.4)); for (let i = 0; i < n; i++) { const x = l0 + 0.2 + i * (l1 - l0 - 0.4) / Math.max(1, n - 1), c = mine[(i + 1) % mine.length][1]; let yy = y; for (let k = 0; k < 4; k++) { g.mat('weave', k % 2 ? c : BIRD.slate); g.box(x - 0.16, yy, 0.32, x + 0.16, yy + 0.03, 0.62, { faces: 'xXzZY' }); yy += 0.03; } } if (n > 1) boltL(g, l1 - 0.15, y, 0.66, 0.06, 0.8, mine[0][1], true); });
  }
  await tick();

  // ---- the bins along the side wall (and in the shed quarters both walls), bolts on end, fault cards ----
  const bq0 = 1.4, bq1 = Math.max(bq0 + 1.4, D - 2.4), binLen = bq1 - bq0, nb = Math.max(1, Math.round(binLen / 1.25));
  const binsOn = rid === 'shed' ? [-bs, bs] : [-bs];
  for (const side of binsOn) for (let k = 0; k < nb; k++) {
    const q = bq0 + (k + 0.5) * binLen / nb, w = binLen / nb - 0.1, c3 = [mine[(k * 2 + (side === bs ? 3 : 0)) % mine.length][1], mine[(k * 2 + 1 + (side === bs ? 3 : 0)) % mine.length][1], mine[(k + 4) % mine.length][1]];
    F.prop(s, 'kittiwake.boltbin', side * (iw - 0.3), 0, q, -side * Math.PI / 2, { w: +w.toFixed(1), d: 0.5, cols: c3.join(','), seed: (lot.seed + k) % 4, wood: BIRD.ash });
    if (k === 0 || openNow) F.spot(s, 'browse', side * (iw - 1.05), 0, q, -side * Math.PI / 2, { tags: ['shop', 'seconds', 'cloth'] });
  }
  F.lamp(s, 'strip', -bs * (iw - 0.6), H - 0.1, bq0 + 0.2, { to: [-bs * (iw - 0.6), H - 0.1, bq1 - 0.2], K: 3600, power: openNow ? 1.0 : 0.2, clip, range: 3 });
  await tick();

  // ---- the cutting table across the shop, the brass rule toward the customer; shelves of offcuts behind ----
  const tq = D - 3.0, tw = Math.min(2.6, 2 * iw - (rid === 'shed' ? 2.8 : 2.0)), tLx = rid === 'shed' ? 0 : bs * 0.45;
  F.prop(s, 'kittiwake.cuttable', tLx, 0, tq, Math.PI, { w: +tw.toFixed(1), d: 0.9, cloth: mine[0][1], wood: BIRD.ash });
  F.prop(s, 'food.scale', tLx + bs * (tw / 2 - 0.2), 0.88, tq - 0.25, Math.PI, { kind: 'dial', col: '#e8e2d0' });
  for (const dx of [-0.3, 0.3]) { const x = tLx + dx * tw; F.prop(s, 'shops-food.shade', x, H, tq, 0, { L: 0.9, col: mine[1][1] }); F.lamp(s, 'bulb', x, H - 1.0, tq, { clip, power: openNow ? 0.8 : 0.2, K: 3400, range: 3.6 }); }
  const shW = Math.min(3.2, 2 * iw - 1.0);
  F.prop(s, 'shops-food.shelf', 0, 0, bq - 0.2, Math.PI, { w: +shW.toFixed(1), h: 2.1, d: 0.34, n: 5, wood: BIRD.ash, lip: mine[2][1], fill: 'folded', seed: lot.seed % 4 });
  await tick();

  // ---- the boards: the week's tally and the prices on the back wall's ends, the region's notice ----
  const most = SECONDS_TALLY[lot.seed % SECONDS_TALLY.length], metres = 260 + (lot.seed % 300) + (rid === 'shed' ? 200 : 0);
  F.sign(s, { kind: 'board', title: 'This week', lines: ['Metres|' + metres, 'Most asked for|' + most, 'Least|grey', 'Offcuts|by weight'], palette: pal.sign }, bs * (iw - 0.01), 1.85, Math.min(D - 1.2, tq - 0.2), -bs * Math.PI / 2, { w: 0.9, h: 0.6 });
  F.sign(s, { kind: 'board', title: 'Seconds', lines: ['A metre|2.5', 'Good cloth, if we had it|3.4', 'Offcuts|by weight', 'Every bolt|a fault card'], palette: pal.sign }, -bs * (iw - 0.01), 2.05, Math.min(bq1 + 0.6, D - 0.9), bs * Math.PI / 2, { w: 0.86, h: 0.58 });
  const nt = SECONDS_NOTICE[rid][lot.seed % SECONDS_NOTICE[rid].length];
  F.sign(s, { kind: 'chalk', title: nt[0], lines: nt.slice(1) }, bs * (iw - 0.01), 1.6, Math.max(1.4, tq - 2.4), -bs * Math.PI / 2, { w: 0.58, h: 0.72 });
  await tick();

  // ---- the region's own corner, on the open wall near the door ----
  const cx = bs * (iw - 0.5), cq = Math.max(1.5, tq - 2.4);
  if (rid === 'shed') {
    F.draw(s, 'detail', (g) => { const x = 0, q = Math.max(2.0, tq - 1.9); g.mat('weave', '#c9b896'); g.ball(x, 0.0, q, 0.32, 0.42, 0.28, { segs: 8, rings: 4, bottom: 0 }); for (let k = 0; k < 5; k++) { g.mat('weave', mine[k % mine.length][1]); g.box(x - 0.2 + k * 0.08, 0.35, q - 0.1, x - 0.14 + k * 0.08, 0.5, q + 0.06, { faces: 'xXzZY' }); } g.mat('paper', BIRD.red); g.box(x + 0.2, 0.2, q + 0.26, x + 0.3, 0.3, q + 0.27, { faces: 'zZ' }); });
  } else if (rid === 'loft') {
    // paper pattern pieces for a pair of sleeves on the table end, chalked; a form wearing a lined sleeve
    F.draw(s, 'detail', (g) => { const x = tLx - bs * (tw / 2 - 0.45); g.mat('paper', '#e8dcc0'); g.box(x - 0.3, 0.884, tq - 0.35, x + 0.3, 0.888, tq + 0.25, { faces: 'Y' }); g.mat('plain', BIRD.jay); g.box(x - 0.25, 0.889, tq - 0.05, x + 0.25, 0.89, tq - 0.04, { faces: 'Y' }); g.box(x - 0.01, 0.889, tq - 0.3, x, 0.89, tq + 0.2, { faces: 'Y' }); });
    F.draw(s, 'furniture', (g) => { g.mat('cast', BIRD.wingtip); g.cyl(cx, 0, cq, 0.18, 0.03, { segs: 10 }); g.cyl(cx, 0, cq, 0.02, 1.2, { segs: 6 }); g.mat('weave', BIRD.slate); g.ball(cx, 1.35, cq, 0.2, 0.3, 0.13, { segs: 10, rings: 5 }); g.mat('weave', mine[0][1]); g.sheet([cx - bs * 0.05, 1.55, cq - 0.18], [cx - bs * 0.05, 1.55, cq + 0.18], [cx - bs * 0.02, 0.6, cq + 0.4], [cx - bs * 0.02, 0.6, cq + 0.1], { nu: 2, nv: 3, sag: 0.02 }); });
  } else {
    // common: a basket of patches by the door, a child's coat on a form with a hand's width folded into the seams
    F.draw(s, 'detail', (g) => { g.mat('cane', '#b48a52'); g.cyl(cx, 0, cq + 0.9, 0.22, 0.3, { segs: 10, r1: 0.25, capTop: false }); for (let k = 0; k < 7; k++) { g.mat('weave', LININGS[k % LININGS.length]); g.box(cx - 0.15 + (k % 3) * 0.1, 0.24 + Math.floor(k / 3) * 0.02, cq + 0.75 + (k % 2) * 0.12, cx - 0.06 + (k % 3) * 0.1, 0.26 + Math.floor(k / 3) * 0.02, cq + 0.86 + (k % 2) * 0.12, { faces: 'yY' }); } });
    F.draw(s, 'furniture', (g) => { g.mat('cast', BIRD.wingtip); g.cyl(cx, 0, cq, 0.15, 0.03, { segs: 10 }); g.cyl(cx, 0, cq, 0.02, 0.85, { segs: 6 }); g.mat('weave', BIRD.mist); g.ball(cx, 0.98, cq, 0.15, 0.22, 0.1, { segs: 10, rings: 5 }); g.lathe(cx, cq, [[0.22, 0.55], [0.17, 0.85], [0.14, 0.95]], { segs: 10, capTop: false, capBottom: false }); g.mat('weave', mine[1][1]); g.box(cx - 0.2, 0.55, cq - 0.005, cx + 0.2, 0.62, cq + 0.005); });
  }
  F.lamp(s, 'globe', bs * (iw - 1.4), H, cq, { drop: 0.6, K: 3000, power: openNow ? 0.55 : 0.12, clip, range: 4 });
  await tick();

  // ---- people and ways ----
  const keepLx = tLx, servLx = tLx - bs * 0.3;
  if (openNow) { F.spot(s, 'counter', keepLx, 0, tq + 0.75, Math.PI, { tags: ['shop', 'seconds', 'cut'] }); F.spot(s, 'customer', servLx, 0, tq - 0.85, 0, { tags: ['shop', 'seconds'] }); F.spot(s, 'customer', servLx + bs * 0.7, 0, tq - 0.85, -0.2, { tags: ['shop', 'seconds'] }); }
  const sideGap = tLx + bs * (tw / 2 + 0.45);
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [(doorLx + servLx) / 2, 2.0], [servLx, tq - 0.85]], { width: 1.1 });
  F.path(s, [[servLx, tq - 0.85], [sideGap, tq - 0.85], [sideGap, tq + 0.75], [keepLx, tq + 0.75]], { width: 0.8 });
  F.path(s, [[(doorLx + servLx) / 2, 2.0], [-bs * (iw - 1.05), (bq0 + bq1) / 2]], { width: 0.9 });

  // ---- things to do ----
  const key = 'kw.seconds.' + info.key;
  F.interact(s, -bs * (iw - 0.9), 1.1, (bq0 + bq1) / 2, { radius: 1.6, prompt: 'Read a fault card', onUse: async (gm) => {
    const n = (gm.flags[key + '.card'] = (gm.flags[key + '.card'] || 0) + 1), c = mine[(lot.seed + n) % mine.length], f = FAULTS[(lot.seed * 3 + n) % FAULTS.length];
    await say(gm, lot.name, [c[0].toUpperCase() + ' · ' + f + ' · 2.5 a metre.', n === 1 ? 'Every bolt in the bin has one, pinned at the height of your hand. A loft will not cut a fault into a sleeve. A coat does not mind.' : pickBy(lot.seed + n, 'fc', ['The card is in a tester\'s hand from the Draught, signed and dated. The cloth failed by a little and came here.', 'Under the fault, in another hand: "Goes in a coat. Nobody will ever know. I will."', 'The card has been turned over and written on again: the bolt has been here two weeks.', 'A small drawing of the fault on the card, where it falls on the metre, in red.'])]);
  } });
  F.interact(s, servLx, 1.1, tq - 0.55, { radius: 1.0, prompt: () => (open() ? 'Buy a metre' : 'The cutting table'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl', SECONDS_CLOSED), 'Open ' + hourWord(hours[0]) + ' till ' + hourWord(hours[1]) + '.']); return; }
    const items = mine.slice(0, 5).map((c, i) => ({ id: 'm' + i, name: 'A metre of ' + c[0], price: 2.5, desc: FAULTS[(lot.seed + i) % FAULTS.length] + '. 0.9 m wide, folded in paper.', line: 'Measured on the brass, cut on the line, folded in paper. A metre of ' + c[0] + '. It will never show inside a coat.' }));
    items.push({ id: 'off', name: 'A hand of offcuts', price: 0.3, desc: 'Offcuts by weight, about twelve grams: enough for a patch that shows or a doll\'s lining.', line: 'Twelve grams on the scale. Three tenths. Patch something where it shows.' });
    const it = await buy(gm, F, lot.name, SECONDS_PRICES, items, who, W.band);
    if (it) { gm.flags[key] = (gm.flags[key] || 0) + (it.id === 'off' ? 0 : 1); if (gm.sfxAt) { const w = F.L(tLx, tq); gm.sfxAt('scissors', s.frame, w[0], 1.0, w[1]); } }
  } });
  F.interact(s, keepLx, 1.5, tq + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + kname : 'Nobody at the table'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl2', SECONDS_CLOSED)]); return; }
    const k = SECONDS_KEEPER[(lot.seed + Math.floor(hourOf(gm) / 4)) % SECONDS_KEEPER.length];
    await say(gm, who, k.concat([pickBy(lot.seed, 'r' + Math.floor(hourOf(gm) / 6), SECONDS_REGION[rid])]));
  } });
  F.interact(s, bs * (iw - 0.8), 1.5, Math.min(D - 1.2, tq - 0.2), { radius: 1.1, priority: -0.2, prompt: 'Read the week\'s tally', onUse: (gm) => say(gm, lot.name, ['Metres this week ' + n0(metres + (gm.flags[key] || 0)) + ' · most asked for: ' + most + ' · least: grey, which is odd, since we make so much of it.', (gm.flags[key] ? 'Your metre is in the count. The keeper added it in chalk while you watched.' : 'The count goes up in chalk, a stroke a metre, five to a gate.')]) });
  F.interact(s, -bs * (iw - 0.8), 1.7, Math.min(bq1 + 0.6, D - 0.9), { radius: 1.1, priority: -0.3, prompt: 'Read the prices', onUse: (gm) => say(gm, lot.name, [SECONDS_PRICES, pickBy(lot.seed, 'sum', SECONDS_SUM)]) });

  s.zoneBox({ id: lot.id, place: 'kittiwake-seconds', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'Long Shed seconds, 2.5 a metre' : 'shut till ' + hourWord(hours[0])), ambience: 'shop', reverb: 'room', cell: info.key, trade: lot.trade, front: lot.front });
  M.done(F);
}

registerLot('shop.cobbler', buildCobbler);
registerLot('shop.seconds', buildSeconds);
export const place = { id: 'kittiwake-lots-shops-b', name: 'Kittiwake: shops (cobbler, seconds)', order: 2, always: true, build() {} };
