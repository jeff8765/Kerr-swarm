// Kittiwake's own block rooms: the shoe library (room.shoes) and the turn desk (room.turndesk)
// (content/drums/kittiwake.md, section 5). Laid out in the lot's (p, q) frame from lots_rooms_kit.js.
import { registerLot, say } from '../../city/lots.js';
import { Rng, hashStr } from '../../core/util.js';
import { local, shell, ceilingWorks, trims, KIT_T } from '../../places/lots_rooms_kit.js';
import { BIRD, LININGS, where, palOf, clothOf, personName, familyName, pickBy, hourOf, dayOf, within, hourWord, clock2, n0, find, custom, meter, pairL } from './lots_shops_kit.js';
import { sizeLen } from './lots_rooms_parts.js';
import { SHOES_HOURS, SHOES_CARD, SHOES_SUM, SHOES_TALLY, SHOES_KEEPER, SHOES_REGION, SHOES_LOST, SHOES_MEASURE, SHOES_CLOSED } from './lots_rooms_words.js';
import { buildTurndesk } from './lots_rooms_turn.js';

// where a prop's +x lands in the lot's (p, q) frame when it faces local angle a (the footprint is mirrored on some sides)
function xDir(L, a) {
  const Y = L.yaw(a), wx = Math.cos(Y), wz = -Math.sin(Y), ep = L.dirOf(1, 0), eq = L.dirOf(0, 1);
  return [wx * ep[0] + wz * ep[1], wx * eq[0] + wz * eq[1]];
}

const SHOES_NOTICE = {
  common: [['SCHOOL LIST', 'sizes in by Friday', 'pairs out by Monday', 'names on the tag'], ['SIZE 31', 'is out', 'every size 31 child', 'please grow'], ['PRAMS', 'by the bench', 'not in the door', 'thank you']],
  league: [['BONES DAY', 'Saturday, from 07:30', 'studs looked at', 'before the final'], ['BOOTS', 'a pair a season', 'children half', 'heavy side first'], ['HOME END', 'borrows spinward', 'visitors anti', 'neutrals: socks']],
  loft: [['HALL HIRE TAGS', 'came back alone?', 'the shoe is here', 'on the lost shelf'], ['LADDER SOLES', 'for lessons', 'ask', 'double knots'], ['BEFORE THE HOOP', 'shoes on', 'laces tied twice', 'then sleeves']],
};

async function buildShoes(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'room.shoes', tick0), tick = M.tick;
  const L = local(s, lot, tick), Wh = where(plan), info = Wh.info, rid = SHOES_NOTICE[Wh.rid] ? Wh.rid : 'common', r = new Rng(lot.seed), pal = palOf(r), g = s.g;
  const W = L.W, D = L.D, H = 3.1, big = lot.onCourt || D > 11 || W > 14;
  const hours = SHOES_HOURS[Wh.rid] || SHOES_HOURS.common, open = () => within(hourOf(game), hours), openNow = open(), cols = clothOf(r, 4);
  const left = r.chance(0.5), dp = left ? 1.5 : W - 1.5, ks = left ? 1 : -1;   // the door, and which way the room's working end lies
  const keeper = personName(lot.seed, 'shoes') + ' ' + familyName(lot.seed, 'shoes'), who = { name: keeper.split(' ')[0], colour: '#d8b080' };
  const clip = await shell(L, info, { H, floor: pal.floor, ceil: ['paint', '#f1ead8'], wall: { tint: pal.wall, dado: { h: 0.4, mat: 'paint', tint: pal.dado }, skirt: pal.plinth },
    glow: { sky: '#fff0d8', ground: '#b8a080', power: openNow ? 0.36 : 0.18 },
    front: { style: 'house', door: { p: dp, w: 1.2 }, windows: [{ p: left ? 3.0 : 1.0, w: Math.min(3.2, W - 4.4) }], sign: { emblem: 'thread', palette: pal.sign, w: 2.6 }, doorTint: pal.dado } });
  M.mark('s1'); await tick();
  ceilingWorks(L, H, { beam: BIRD.ash, every: 2.4, duct: '#c4c0b6', pipe: '#c47a45', side: left ? 'hi' : 'lo' });
  trims(L, H, { rail: 2.35, railTint: '#8a6a4a', band: cols[0], bandH: 0.18 });
  M.mark('s2'); await tick();

  // ---- the pegs: sizes 18 to 38 round three walls, from the front of one side wall, along the back, to the front of the other
  const q0 = 2.6, sideLen = Math.min(big ? 6.5 : D - q0 - 0.5, D - q0 - 0.5), backLen = Math.min(big ? 11 : W - 0.6, W - 0.6), tot = sideLen * 2 + backLen;
  const nA = Math.max(3, Math.round(21 * sideLen / tot)), nB = Math.max(4, 21 - 2 * nA), nC = 21 - nA - nB;
  const per = (len, n) => Math.max(1, Math.round(len / n / 0.32));
  const pegOpts = { h: 1.95, seed: lot.seed % 7, wood: BIRD.ash, out: 0.22 + (lot.seed % 3) * 0.05, boots: rid === 'league' ? 0.5 : 0.05, ribbons: 0.04, colours: LININGS.join(',') };
  const pegLo = 0.17, pegHi = W - 0.17;
  const qA0 = D - 0.4 - sideLen;
  L.prop('kittiwake.pegwall', pegLo, 0.0, qA0 + sideLen / 2, Math.PI / 2, Object.assign({}, pegOpts, { w: +sideLen.toFixed(2), s0: left ? 18 : 18 + nA + nB, s1: left ? 17 + nA : 38, rows: 2, per: per(sideLen, left ? nA : nC), rev: (xDir(L, Math.PI / 2)[1] < 0) === left }));
  L.prop('kittiwake.pegwall', W / 2, 0.0, D - 0.17, Math.PI, Object.assign({}, pegOpts, { w: +backLen.toFixed(2), s0: 18 + nA, s1: 17 + nA + nB, rows: 3, per: per(backLen, nB), rev: (xDir(L, Math.PI)[0] < 0) === left }));
  L.prop('kittiwake.pegwall', pegHi, 0.0, qA0 + sideLen / 2, -Math.PI / 2, Object.assign({}, pegOpts, { w: +sideLen.toFixed(2), s0: left ? 18 + nA + nB : 18, s1: left ? 38 : 17 + nA, rows: 2, per: per(sideLen, left ? nC : nA), rev: (xDir(L, -Math.PI / 2)[1] > 0) === left }));
  for (const [p, q, a] of [[1.1, qA0 + sideLen * 0.5, -Math.PI / 2], [W / 2 - 1.2, D - 1.1, 0], [W / 2 + 1.2, D - 1.1, 0], [W - 1.1, qA0 + sideLen * 0.5, Math.PI / 2]]) L.spot('browse', p, 0, q, a, { tags: ['shoes', 'pegs'] });
  M.mark('s3'); await tick();

  // ---- the keeper's desk by the door with the ledger and a box of laces; the card over it; the lost shelf beside
  const kp = left ? W - 1.6 : 1.6, kq = KIT_T + 1.25;
  L.prop('counter', kp, 0, kq, 0, { w: 1.5, d: 0.55, h: 0.9, body: pal.dado, top: BIRD.ash }, { noSpots: true });
  L.detail(() => {
    g.mat('leather', BIRD.jay); L.box(kp - 0.4, 0.9, kq - 0.18, kp + 0.2, 0.92, kq + 0.18); g.mat('paper', '#f3ead6'); L.box(kp - 0.38, 0.92, kq - 0.16, kp - 0.11, 0.932, kq + 0.16); L.box(kp - 0.09, 0.92, kq - 0.16, kp + 0.18, 0.932, kq + 0.16);
    g.mat('plain', '#2b2622'); for (let i = 0; i < 8; i++) { L.box(kp - 0.36, 0.933, kq - 0.13 + i * 0.035, kp - 0.14, 0.934, kq - 0.125 + i * 0.035); L.box(kp - 0.07, 0.933, kq - 0.13 + i * 0.035, kp + 0.15 - (i % 3) * 0.04, 0.934, kq - 0.125 + i * 0.035); }
    for (let i = 0; i < 6; i++) { g.mat('weave', LININGS[(i + lot.seed) % LININGS.length]); L.box(kp + 0.35 + i * 0.045, 0.9, kq - 0.12, kp + 0.38 + i * 0.045, 0.94, kq + 0.12); }
  });
  L.spot('counter', kp, 0, kq + 0.72, Math.PI, { tags: ['shoes', 'keeper'] });
  L.sign({ kind: 'notice', title: 'Eleven pairs', lines: ['A child goes through', 'about eleven pairs', 'between three and fourteen.', 'New, that is 220 kays.', 'Here it is a thank you.'], hand: true }, kp, 1.75, KIT_T + 0.09, [0, 1], { w: 0.5, h: 0.6 });
  const lp = kp + ks * -1.35, lq = KIT_T + 0.3;
  L.furniture(() => { g.mat('wood', BIRD.ash); for (const y of [1.0, 1.45]) L.box(lp - 0.45, y, lq - 0.12, lp + 0.45, y + 0.03, lq + 0.12, { bevel: 0.006 }); });
  L.detail(() => { const lr = new Rng(lot.seed ^ 31); for (let k = 0; k < 5; k++) { const y = k < 3 ? 1.03 : 1.48, p = lp - 0.3 + (k % 3) * 0.3; L.at(p, y, lq, Math.PI + lr.f(-0.4, 0.4)); g.push(); g.move(0.03, 0, 0); g.rotY(0.1); const len = sizeLen(lr.i(20, 33)); g.mat('leather', '#2b2622'); g.box(-len * 0.18, 0, -len / 2, len * 0.18, len * 0.07, len / 2, { faces: 'xXyzZ' }); g.mat('leather', k === 0 ? BIRD.goldfinch : LININGS[(k * 3 + lot.seed) % LININGS.length]); g.box(-len * 0.17, len * 0.07, -len / 2 + 0.005, len * 0.17, len * 0.2, len * 0.45, { faces: 'xXYzZ', bevel: 0.005 }); if (rid === 'loft' || k === 2) { g.mat('paper', BIRD.robin); g.box(len * 0.18, len * 0.05, -len * 0.3, len * 0.185, len * 0.05 + 0.05, -len * 0.3 + 0.035, { faces: 'xX' }); } g.pop(); L.pop(); } });
  M.mark('s4'); await tick();

  // ---- the middle: the fitting stool and the foot measure on a rug, a low bench for parents, the mending bench at the far end
  const fp = W / 2 + ks * (big ? 1.4 : 0.6), fq = Math.max(KIT_T + 2.6, Math.min(D - 2.6, (KIT_T + D) / 2 - 0.2));
  L.prop('rug', fp, 0, fq, 0, { w: 2.4, d: 1.7, mat: 'motif', a: cols[1], b: pal.dado }, { noCollide: true });
  L.prop('stool', fp, 0, fq + 0.25, 0, { wood: BIRD.ash, h: 0.42 });
  L.prop('kittiwake.footmeasure', fp, 0.004, fq - 0.35, 0, { col: BIRD.ash });
  L.prop('bench', fp - ks * 1.6, 0, fq + 0.2, ks * Math.PI / 2, { w: 1.4, back: false, wood: BIRD.ash }, { noSpots: true });
  L.spot('sit', fp, 0.42, fq + 0.25, Math.PI, { tags: ['shoes', 'fitting', 'kids'] });
  L.spot('customer', fp + 0.7, 0, fq - 0.2, -ks * Math.PI / 2, { tags: ['shoes', 'fitting'] });
  for (const dq of [-0.35, 0.35]) L.spot('sit', fp - ks * 1.6, 0.44, fq + 0.2 + dq, ks * Math.PI / 2, { tags: ['shoes', 'waiting'] });
  L.detail(() => { pairL(g, fp + ks * 0.45, 0, fq - 0.15, 0.5, sizeLen(24), cols[2], '#2b2622', { lace: cols[3] }); pairL(g, fp + ks * 0.55, 0, fq + 0.25, -0.3, sizeLen(26), BIRD.kingfisher, '#2b2622', { lace: BIRD.goldfinch }); });
  if (big) {
    // a court room fits two at once: a second stool and measure, a long bench for the queue, a rack of boxes for school pairs
    const f2 = W / 2 - ks * 3.6;
    L.prop('rug', f2, 0, fq, 0, { w: 2.2, d: 1.6, mat: 'motif', a: cols[2], b: pal.dado }, { noCollide: true });
    L.prop('stool', f2, 0, fq + 0.25, 0, { wood: BIRD.ash, h: 0.42 }); L.prop('kittiwake.footmeasure', f2, 0.004, fq - 0.35, 0, { col: BIRD.ash });
    L.spot('sit', f2, 0.42, fq + 0.25, Math.PI, { tags: ['shoes', 'fitting', 'kids'] }); L.spot('customer', f2 - ks * 0.7, 0, fq - 0.2, ks * Math.PI / 2, { tags: ['shoes', 'fitting'] });
    L.prop('bench', W / 2, 0, KIT_T + 2.0, 0, { w: 2.4, back: true, wood: BIRD.ash }, { noSpots: true });
    for (const dx of [-0.8, 0, 0.8]) L.spot('sit', W / 2 + dx, 0.46, KIT_T + 2.0, 0, { tags: ['shoes', 'waiting'] });
    L.detail(() => { const bp = W / 2 + ks * 3.4, bq = D - 3.4; g.mat('wood', BIRD.ash); L.box(bp - 0.8, 0, bq - 0.2, bp + 0.8, 0.5, bq + 0.2, { faces: 'xXzZY' }); for (let k = 0; k < 8; k++) { g.mat('paper', [BIRD.kingfisher, '#e8dcc0', BIRD.robin, '#e8dcc0', BIRD.goldfinch][k % 5]); L.box(bp - 0.75 + k * 0.19, 0.5, bq - 0.16, bp - 0.59 + k * 0.19, 0.6 + (k % 3) * 0.02, bq + 0.16); } });
  }
  const mp = W / 2 - ks * (big ? 2.4 : 1.7), mq = D - 1.75;
  L.prop('kittiwake.lastbench', mp, 0, mq, Math.PI, { w: 1.5, wood: BIRD.ash });
  L.prop('stool', mp, 0, mq - 0.7, 0, { wood: BIRD.ash, h: 0.6 });
  L.spot('work', mp + 0.35, 0, mq - 0.55, 0, { tags: ['shoes', 'mend', 'work'] });
  L.lamp('spot', mp, 2.2, mq - 0.2, { clip, cone: [40, 16], power: openNow ? 0.7 : 0.12, K: 3600, range: 3 });
  // the region's own corner, near the door on the open side
  const cp = left ? 3.6 : W - 3.6, cq = KIT_T + 1.0;
  if (rid === 'common') L.prop('lots-school.pram', cp, 0, cq + 0.3, ks * 0.4, { c: cols[0] });
  else if (rid === 'league') L.detail(() => { g.mat('weave', '#c9b896'); L.cyl(cp, 0, cq + 0.3, 0.26, 0.5, { segs: 10, capTop: false }); for (let k = 0; k < 3; k++) pairL(g, cp - 0.35 + k * 0.35, 0, cq + 0.95, Math.PI, sizeLen(30 + k * 2), '#1e2328', '#3a3632', { boot: true, studs: true, lace: [BIRD.greenfinch, BIRD.goldfinch, BIRD.red][k] }); });
  else L.detail(() => { g.mat('cast', '#9aa6b2'); L.box(cp - 0.4, 0, cq, cp + 0.4, 0.75, cq + 0.3, { faces: 'xXzZY' }); for (let k = 0; k < 8; k++) { g.mat('paper', [BIRD.robin, BIRD.kingfisher, BIRD.goldfinch][k % 3]); L.box(cp - 0.36 + k * 0.09, 0.75, cq + 0.1, cp - 0.31 + k * 0.09, 0.82, cq + 0.12); } });
  const nb = SHOES_NOTICE[rid][lot.seed % 3];
  L.sign({ kind: 'chalk', title: nb[0], lines: nb.slice(1) }, left ? W - 0.18 : 0.18, 1.6, KIT_T + 1.4, [ks * -1, 0], { w: 0.6, h: 0.72 });
  M.mark('s5'); await tick();

  // ---- light: two globes over the middle, a strip along the back pegs
  L.lamp('globe', fp, H, fq, { drop: 0.7, K: 2900, power: openNow ? 0.75 : 0.18, clip, r: 0.16 });
  L.lamp('globe', kp, H, kq + 0.3, { drop: 0.7, K: 2900, power: openNow ? 0.6 : 0.15, clip, r: 0.14 });
  L.lamp('strip', 0.8, H - 0.08, D - 0.7, { to: [W - 0.8, H - 0.08, D - 0.7], K: 3400, power: openNow ? 0.6 : 0.12, clip, range: 3.5 });

  // ---- ways
  L.path([[dp, -0.7], [dp, 1.4], [fp, fq - 1.1], [W / 2, D - 1.1]], { width: 1.1 });
  L.path([[dp, 1.4], [kp, kq + 0.75]], { width: 0.9 });
  L.path([[fp, fq - 1.1], [1.1, qA0 + sideLen * 0.5]], { width: 0.9 });
  L.path([[fp, fq - 1.1], [W - 1.1, qA0 + sideLen * 0.5]], { width: 0.9 });
  L.path([[W / 2, D - 1.1], [mp, mq - 0.7]], { width: 0.8 });

  // ---- things to do
  const tally = SHOES_TALLY[lot.seed % SHOES_TALLY.length];
  L.interact({ p: W / 2, q: D - 1.2, y: 1.3, radius: 2.0, prompt: 'Count the pegs', onUse: async (gm) => {
    find(gm, 'shoes-deposit'); custom(gm, 'Shoes as the deposit');
    const outN = Math.round(21 * 7 * (0.22 + (lot.seed % 3) * 0.05));
    await say(gm, 'The pegs', ['Sizes 18 to 38 round three walls, each pair tied by its laces. About ' + outN + ' pegs are empty: out on a child, or out as a deposit on a shelf in a hall somewhere.', 'Everything hired in Kittiwake is hired against your shoes. So a child\'s shoes are lent from here, about eleven pairs from three to fourteen, and their left shoes spend half their lives as somebody\'s deposit.', pickBy(lot.seed + dayOf(gm), 'pg', ['The tag on an empty peg: "out, Fin Yard, sleeves, back by six."', 'The biggest pegs at the far end are full. Big aunts\' pegs, the keeper calls them.', 'A peg with two tags on it: the child\'s, and the hall\'s.', 'One empty peg has a note pinned over it: "size 31, out, please grow."'])]);
  } });
  L.interact({ p: kp, q: kq - 0.6, y: 1.3, radius: 1.1, prompt: 'Read the card', onUse: (gm) => { custom(gm, 'Shoes as the deposit'); return say(gm, lot.name, [SHOES_CARD, SHOES_SUM]); } });
  L.interact({ p: kp - 0.3, q: kq + 0.1, y: 1.0, radius: 1.0, priority: -0.2, prompt: 'Read the ledger', onUse: (gm) => say(gm, 'The ledger', ['Lent this year ' + n0(tally[0]) + ' · back ' + n0(tally[1]) + ' · back with a story ' + tally[2] + '.', pickBy(lot.seed + dayOf(gm), 'lg', ['The stories column: "went to the axis, came back with a feather in the lace." "Size 27, back from Featherweight by cab, alone."', 'Under "lost": ' + (tally[0] - tally[1]) + '. Every one is a left shoe. The keeper underlines this every year.', 'A margin note in red: "Shoes are dear. Children are not careful. Both are true. Lend anyway."', 'A column for who mended each pair between borrowers. Most of the names are the same three.'])]) });
  L.interact({ p: lp, q: lq + 0.5, y: 1.2, radius: 1.0, priority: -0.1, prompt: 'Look at the lost shelf', onUse: (gm) => say(gm, 'The lost shelf', [SHOES_LOST[(lot.seed + dayOf(gm)) % SHOES_LOST.length], 'All left shoes. A left shoe is the deposit; the right one goes home on the child.']) });
  L.interact({ p: fp, q: fq - 0.35, y: 0.6, radius: 0.9, prompt: 'Stand on the measure', onUse: (gm) => say(gm, 'The measure', [SHOES_MEASURE[(lot.seed + Math.floor(hourOf(gm))) % SHOES_MEASURE.length]]) });
  L.interact({ p: kp, q: kq + 0.4, y: 1.5, radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + who.name : 'Nobody at the desk'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl', SHOES_CLOSED), 'Open ' + hourWord(hours[0]) + ' till ' + hourWord(hours[1]) + '.']); return; }
    const k = SHOES_KEEPER[(lot.seed + Math.floor(hourOf(gm) / 3)) % SHOES_KEEPER.length];
    await say(gm, who, k.concat([pickBy(lot.seed, 'r' + Math.floor(hourOf(gm) / 5), SHOES_REGION[rid])]));
  } });
  L.interact({ p: mp, q: mq - 0.8, y: 1.0, radius: 1.0, priority: -0.3, prompt: 'Watch the mending', onUse: (gm) => { L.sfx(gm, 'knock', mp, 0.9, mq); return say(gm, 'The bench', [pickBy(lot.seed + dayOf(gm), 'md', ['Small taps on a last. A size 22 gets a new heel; the old one goes in a tin marked HEELS, FOR THE FAB.', 'New laces in goldfinch through a pair of size 25s. The child chose goldfinch in the spring and is held to it.', 'A sole stitched back on with waxed thread, by hand. "Glue fails at the axis," says the mender. "Thread does not."', 'A toe cap patched with a scrap of jay bar lining from the seconds shop. It will show. It is meant to.'])]); } });

  s.zoneBox({ id: lot.id, place: 'kittiwake-shoes', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'children\'s shoes, 18 to 38, lent' : 'shut till ' + hourWord(hours[0])), ambience: 'shop', reverb: 'room', cell: info.key });
  void hashStr; void clock2;
  M.done();
}

registerLot('room.shoes', buildShoes);
registerLot('room.turndesk', buildTurndesk);
export const place = { id: 'kittiwake-lots-rooms', name: 'Kittiwake: rooms (shoe library, turn desk)', order: 2, always: true, build() {} };
