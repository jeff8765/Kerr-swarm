// Rue's skate mender (shop.skates): wheels pressed on, boots relined, skates hired by the week, for the rinks that go the
// same way round in every block (content/drums/rue.md, section 5 Shops, and the rinks in sections 6 and 8). A counter, a
// bench behind it with the wheel press, trays of wheels sorted by wear, a rack of hire boots, a fitting stool, the price
// slate, a pair in the window and the block rink's falls board. Press a wheel on and watch it go round; read a boot's
// names; hear why the left wheels go first, with this block's own HEAVY and LIGHT. Two layouts by seed; the Shifts'
// mender keeps rink hours, the Lodgings' hires to the Thirds, the Middlings' sizes children's boots.
import { registerLot, say } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { deckRadius } from '../../core/drum.js';
import { frameOf, shell, counterAcross } from '../../places/lots_shops_food_kit.js';
import { RUE, where, palOf, pickBy, fullName, givenOf, fill, hourOf, within, hhmm, f2, custom, persist, tally, sfxAt, speaker, mover, meter } from './lots_shops_kit.js';
import { shutter } from './lots_shops_parts.js';
import { SKATE_HOURS, SKATE_MENU, SKATE_BOOT, SKATE_LINES, SKATE_REGION, SKATE_SHUT, FALLS } from './lots_shops_words.js';

const BOOTS = ['#5c4a3a', '#3a3632', '#6e2c5a', '#2f3b52', '#8c6b4c', '#4f6b8a', '#24221f', '#b99a92'];
const WHEELS = ['#d6c247', '#d9579b', '#7c988e', '#f6f2e8', '#5c6570', '#e8a8d0'];

// a wheel, axle along local x, for the press: k turns it (three frames make it go round)
function wheelL(g, k, col) {
  g.push(); g.rotZ(Math.PI / 2);
  g.mat('plain', col, { rough: -0.2 }); g.cyl(0, -0.016, 0, 0.034, 0.032, { segs: 10 });
  g.mat('plain', '#24221f'); g.push(); g.rotY(k * Math.PI / 3); for (let s = 0; s < 3; s++) { g.rotY(Math.PI * 2 / 3); g.box(-0.004, 0.0165, 0.006, 0.004, 0.0175, 0.03, { faces: 'Y' }); g.box(-0.004, -0.0175, 0.006, 0.004, -0.0165, 0.03, { faces: 'y' }); } g.pop();
  g.mat('brushed', '#c8cac6'); g.cyl(0, -0.02, 0, 0.008, 0.04, { segs: 6 });
  g.pop();
}

async function buildSkates(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.skates', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'middlings'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, seed = lot.seed >>> 0;
  const hours = SKATE_HOURS[rid] || SKATE_HOURS.middlings, openNow = within(hourOf(game), hours), open = () => within(hourOf(game), hours);
  const shifts = rid === 'shifts', lodg = rid === 'lodgings', mid = rid === 'middlings';
  const layout = r.chance(0.5) ? 'across' : 'side', cs = r.sign();
  const mender = fullName(seed, 'mender', W), who = speaker(mender.split(' ')[0], rid);
  const V = 0.0572 * deckRadius(info.d0 || 40), u = 5, heavy = Math.round(100 * ((1 + u / V) ** 2 - 1)), light = Math.round(100 * (1 - (1 - u / V) ** 2));
  const wear = Math.round(100 * (((1 + u / V) / (1 - u / V)) ** 2 - 1));
  const bright = openNow ? 1 : 0.15, K = shifts ? 3000 : 3300;
  const tags = ['shop', 'skates'];
  const SH = shell(s, F, lot, {
    floor: shifts ? ['planks', '#6a5848'] : pal.floor, wall: pal.wall, wallMat: 'plaster', dado: { h: 1.1, mat: 'planks', tint: '#a88a68' },
    frame: shifts ? RUE.plum : pal.frame, plinth: pal.plinth, awning: pal.awning, sign: shifts ? [RUE.plum, RUE.white, RUE.pink] : pal.sign, emblem: 'ball', doorLx: r.f(-1, 1) * (iw - 1.7),
    beam: RUE.fallow, awningOn: r.chance(0.4), glow: { sky: openNow ? '#fff0d8' : '#c8c0b4', ground: '#a89880', power: openNow ? 0.32 : 0.1 },
  });
  const clip = SH.clip, doorLx = SH.doorLx;
  await tick();

  // ---- the counter and the bench behind it ----
  const look = { body: shifts ? RUE.plum : pal.frame, top: RUE.fallow, topMat: 'wood', trim: RUE.flower, panel: 'planks', panelTint: '#a88a68' };
  let A = {};
  if (layout === 'across') {
    const qc = D - 2.7, C = counterAcross(s, F, { qc, gs: cs, gap: 0.9, h: 0.95, look });
    A = { qc, serve: [C.cm, qc], keep: [C.cm, qc + 0.75, Math.PI], benchQ: bq - 0.35, benchL: [-iw + 0.2, iw - 0.2], gx: C.gx };
    A.press = [-cs * (iw - 1.3), bq - 0.35]; A.trays = [cs * (iw - 0.95), bq - 0.25];
    A.paths = [[[doorLx, -0.7], [doorLx, 1.2], [C.cm, qc - 1.4], [C.cm, qc - 0.85]], [[C.cm, qc - 0.85], [C.gx, qc - 0.85], [C.gx, qc + 0.75], [A.press[0], bq - 1.0]]];
    A.free = [1.4, qc - 1.2];
  } else {
    const lc = cs * (iw - 1.9), qa = 2.2, qb = bq - 1.3;
    F.prop(s, 'shops-food.counter', lc, 0, (qa + qb) / 2, -cs * Math.PI / 2, Object.assign({ w: +(qb - qa).toFixed(2), d: 0.64, h: 0.95 }, look));
    A = { qc: (qa + qb) / 2, serve: [lc, (qa + qb) / 2], keep: [lc + cs * 0.75, (qa + qb) / 2, -cs * Math.PI / 2], gx: lc };
    A.press = [lc + cs * 1.2, qa + 0.6]; A.trays = [-cs * 0.2, bq - 0.25];
    A.paths = [[[doorLx, -0.7], [doorLx, 1.2], [lc - cs * 0.9, A.qc]], [[lc - cs * 0.9, A.qc], [lc - cs * 0.9, qb + 0.5], [lc + cs * 0.75, qb + 0.5], [A.keep[0], A.keep[1]]]];
    A.free = [1.4, bq - 1.6];
  }
  // the bench: along the back wall (across) or the side wall behind the counter (side)
  const benchAlongX = layout === 'across';
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', '#7a5d42', { rough: -0.05 });
    if (benchAlongX) { g.box(-iw + 0.05, 0.86, bq - 0.7, -iw + 0.05 + (iw * 2 - 2.0), 0.92, bq, { bevel: 0.01 }); for (const x of [-iw + 0.15, -iw + iw * 2 - 2.1]) g.box(x - 0.04, 0, bq - 0.6, x + 0.04, 0.86, bq - 0.1); }
    else { const x = cs * (iw - 0.35); g.box(x - 0.35, 0.86, 2.0, x + 0.35, 0.92, bq - 1.5, { bevel: 0.01 }); for (const q of [2.1, bq - 1.6]) g.box(x - 0.3, 0, q - 0.04, x + 0.3, 0.86, q + 0.04); }
  });
  if (benchAlongX) { A.press = [-cs * (iw - 1.0), bq - 0.38]; F.solid(s, -iw + 0.05, 0, bq - 0.7, -iw + 0.05 + (iw * 2 - 2.0), 0.92, bq); if (cs < 0) A.press[0] = -iw + 0.9; else A.press[0] = -iw + 0.9; }
  else { A.press = [cs * (iw - 0.35), 2.5]; F.solid(s, cs * (iw - 0.35) - 0.35, 0, 2.0, cs * (iw - 0.35) + 0.35, 0.92, bq - 1.5); }
  const pressLy = benchAlongX ? Math.PI : -cs * Math.PI / 2;
  F.prop(s, 'rue.press', A.press[0], 0.92, A.press[1], pressLy, { metal: shifts ? '#24221f' : RUE.deep });
  // tools and parts along the bench
  F.draw(s, 'detail', (g) => {
    const along = benchAlongX ? [1, 0] : [0, 1], b0 = A.press;
    for (let k = 1; k < 6; k++) {
      const x = b0[0] + along[0] * k * 0.32, q = b0[1] + along[1] * k * 0.32;
      if (k === 2) { g.mat('brushed', '#b4b6b2'); g.cyl(x, 0.92, q, 0.07, 0.04, { segs: 8 }); g.mat('plain', '#24221f'); for (let j = 0; j < 5; j++) g.ball(x + Math.cos(j) * 0.04, 0.965, q + Math.sin(j) * 0.04, 0.008, 0.008, 0.008, { segs: 4, rings: 3 }); }
      else if (k === 4) { g.mat('plain', '#e8e2d0'); g.box(x - 0.12, 0.92, q - 0.08, x + 0.12, 0.925, q + 0.08); }
      else { g.mat('plain', WHEELS[(seed + k) % WHEELS.length], { rough: -0.2 }); g.cyl(x, 0.92, q, 0.034, 0.03, { segs: 8 }); g.cyl(x + 0.05, 0.92, q + 0.04, 0.034, 0.03, { segs: 8 }); }
    }
  });
  // the wheel in the press, three frames, and a skate waiting on the bench
  const pw = F.L(A.press[0], A.press[1]), wheelCol = WHEELS[seed % WHEELS.length];
  const frames = [0, 1, 2].map((k) => mover(s, F, A.press[0], 0.92 + 0.13, A.press[1] + (benchAlongX ? -0.04 : 0), (g) => { g.push(); g.rotY(pressLy); wheelL(g, k, wheelCol); g.pop(); }, { radius: 0.3, hidden: k > 0 }));
  F.prop(s, 'rue.skate', A.press[0] + (benchAlongX ? cs * 0.0 + 0.45 : 0), 0.92, A.press[1] + (benchAlongX ? 0 : 0.45), pressLy + 0.3, { boot: BOOTS[seed % BOOTS.length], wheel: '#5c6570' });
  await tick();

  // ---- trays of wheels, the boot rack, the fitting stool and bench, the slate ----
  F.prop(s, 'rue.wheeltrays', A.trays[0], 0, A.trays[1], Math.PI, { w: 1.1, n: 5, seed: seed % 7 });
  const rackSide = layout === 'across' ? -cs : -cs, rackQ0 = 1.5, rackQ1 = Math.min((layout === 'across' ? A.qc - 1.0 : bq - 0.5), rackQ0 + 3.2);
  const rackL = +(rackQ1 - rackQ0).toFixed(1);
  F.prop(s, 'rue.bootrack', rackSide * (F.iw - 0.01), 0, (rackQ0 + rackQ1) / 2, -rackSide * Math.PI / 2, { w: rackL, seed: seed % 9 });
  const stoolQ = (rackQ0 + rackQ1) / 2, stoolLx = rackSide * (iw - 1.2);
  F.prop(s, 'stool', stoolLx, 0, stoolQ, 0, { h: 0.42, wood: RUE.fallow }, openNow ? { spot: { tags } } : { noSpots: true });
  F.draw(s, 'detail', (g) => { g.mat('cast', '#8a8c88'); g.box(stoolLx + rackSide * 0.45 - 0.14, 0, stoolQ - 0.18, stoolLx + rackSide * 0.45 + 0.14, 0.05, stoolQ + 0.18, { bevel: 0.01 }); g.mat('plain', '#24221f'); for (let i = 0; i < 6; i++) g.box(stoolLx + rackSide * 0.45 - 0.1, 0.05, stoolQ - 0.15 + i * 0.05, stoolLx + rackSide * 0.45 + 0.1, 0.052, stoolQ - 0.145 + i * 0.05, { faces: 'Y' }); });
  F.prop(s, 'rue.skate', stoolLx + rackSide * 0.3, 0, stoolQ + 0.32, 0.4, { boot: BOOTS[(seed + 3) % BOOTS.length], wheel: WHEELS[(seed + 1) % WHEELS.length] });
  F.sign(s, { kind: 'chalk', title: 'Skates', lines: ['Wheels, a set|1.2', 'Relining, an hour|2.6', 'Hire by the week|1.5', 'Socks|0.05'] }, layout === 'across' ? cs * (iw - 1.0) : -cs * 1.0, 1.85, bq - 0.01, Math.PI, { w: 1.0, h: 0.8 });
  // the window: a rail with pairs hanging, and the falls board
  const bed = SH.beds.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a), SH.beds[0] || [-1, 1]);
  F.draw(s, 'detail', (g) => { g.mat('brushed', '#c8cac6'); g.box(bed[0] + 0.1, 2.15, 0.36, bed[1] - 0.1, 2.17, 0.38, { faces: 'yYzZ' }); });
  const nPair = Math.max(1, Math.min(4, Math.floor((bed[1] - bed[0]) / 0.7)));
  for (let k = 0; k < nPair; k++) { const x = bed[0] + 0.35 + k * (bed[1] - bed[0] - 0.7) / Math.max(1, nPair - 1); for (const dx of [-0.07, 0.07]) F.prop(s, 'rue.skate', x + dx, 1.62 + (k % 2) * 0.12, 0.37, Math.PI / 2 * 0 + Math.PI, { boot: BOOTS[(seed + k) % BOOTS.length], wheel: WHEELS[(seed + k * 2) % WHEELS.length] }); }
  const falls = { h: 2 + (seed % 7), l: 9 + (seed % 17), f: 0, w: 5 + (seed % 14) }; falls.f = falls.h + falls.l;
  const fallsTxt = () => fill(FALLS[seed % FALLS.length], Object.assign({}, falls, { h: falls.h + ((game.flags && game.flags.rue_falls) || 0) }));
  F.sign(s, { kind: 'notice', title: 'Falls board', lines: ['Block rink, this week', 'heavy side|' + falls.h, 'light side|' + falls.l, 'people fall where|they show off'] }, (bed[0] + bed[1]) / 2 + (bed[1] - bed[0]) * 0.3, 0.95, 0.4, Math.PI, { w: 0.5, h: 0.42 });
  if (!openNow) shutter(s, F, SH.beds, shifts ? 1.0 : 1.4, shifts ? RUE.plum : pal.frame);
  await tick();

  // ---- the floor: a try-on bench with skates under it, the shoe cubby, the mender's aunt's pair on the wall ----
  const custX0 = layout === 'across' ? -iw : (cs > 0 ? -iw : A.serve[0] + 0.9), custX1 = layout === 'across' ? iw : (cs > 0 ? A.serve[0] - 0.9 : iw);
  const benchQ = layout === 'across' ? Math.max(2.4, (1.6 + A.qc - 1.0) / 2 + 0.3) : D * 0.5, benchX = (custX0 + custX1) / 2 + cs * 0.35;
  F.prop(s, 'bench', benchX, 0, benchQ, Math.PI / 2, { w: 1.6, back: false, wood: RUE.fallow }, openNow ? { spot: { tags } } : { noSpots: true });
  for (let k = 0; k < 3; k++) if ((seed + k) % 3) F.prop(s, 'rue.skate', benchX + (k - 1) * 0.08, 0, benchQ - 0.6 + k * 0.55, 1.3 + k, { boot: BOOTS[(seed + k * 3) % BOOTS.length], wheel: WHEELS[(seed + k) % WHEELS.length] });
  const cubQ = rackQ1 + 0.75;
  if (cubQ + 0.7 < (layout === 'across' ? A.qc - 0.9 : bq - 0.4)) {
    const cx = rackSide * (iw - 0.2);
    F.draw(s, 'furniture', (g) => {
      g.mat('wood', '#a88a68'); g.box(cx - 0.18, 0, cubQ - 0.6, cx + 0.18, 0.92, cubQ + 0.6, { faces: rackSide > 0 ? 'XyYzZ' : 'xyYzZ' });
      g.mat('plain', '#2a2622'); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) g.box(cx - rackSide * 0.181 - 0.001, 0.08 + i * 0.28, cubQ - 0.55 + j * 0.28, cx - rackSide * 0.181 + 0.001, 0.32 + i * 0.28, cubQ - 0.31 + j * 0.28, { faces: rackSide > 0 ? 'x' : 'X' });
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if ((seed + i * 4 + j) % 3) { g.mat('plain', BOOTS[(i * 4 + j + seed) % BOOTS.length]); for (const d of [-0.05, 0.05]) g.box(cx - rackSide * 0.17 - 0.04, 0.09 + i * 0.28, cubQ - 0.43 + j * 0.28 + d - 0.03, cx - rackSide * 0.17 + 0.04, 0.17 + i * 0.28, cubQ - 0.43 + j * 0.28 + d + 0.03); }
    });
    F.solid(s, cx - 0.18, 0, cubQ - 0.6, cx + 0.18, 0.92, cubQ + 0.6);
    A.cubby = [cx - rackSide * 0.5, cubQ];
  }
  // the aunt's pair, on a nail high on the back wall, laces knotted together
  const auntX = layout === 'across' ? cs * (iw - 2.2) : -cs * (iw - 1.4);
  F.prop(s, 'rue.skate', auntX - 0.07, 2.05, bq - 0.16, Math.PI, { boot: '#e8e2d0', wheel: '#8b8476' }, { noCollide: true });
  F.prop(s, 'rue.skate', auntX + 0.07, 2.0, bq - 0.16, Math.PI, { boot: '#e8e2d0', wheel: '#8b8476' }, { noCollide: true });
  F.draw(s, 'detail', (g) => { g.mat('cast', '#8a8c88'); g.box(auntX - 0.01, 2.36, bq - 0.04, auntX + 0.01, 2.38, bq); g.mat('plain', '#e8e2d0'); g.tube([[auntX - 0.07, 2.3, bq - 0.12], [auntX, 2.37, bq - 0.03], [auntX + 0.07, 2.25, bq - 0.12]], 0.004, { segs: 3 }); });
  await tick();

  // ---- the region's touch ----
  const rq = layout === 'across' ? 1.2 : bq - 1.2, rx = layout === 'across' ? cs * (iw - 0.6) : -cs * 0.4;
  let rUse = null;
  if (shifts) {
    // a boot on the counter with a ticket in it, a waltz card
    F.prop(s, 'rue.skate', A.serve[0] + (layout === 'across' ? -0.4 : 0), 0.95, A.serve[1] + (layout === 'across' ? 0 : -0.4), 0.5, { boot: RUE.plum, wheel: RUE.pink });
    F.sign(s, { kind: 'label', text: 'WALTZES AFTER FOUR', palette: [RUE.plum, RUE.white, RUE.pink] }, rx, 2.1, layout === 'across' ? rq : bq - 0.01, layout === 'across' ? -cs * Math.PI / 2 : Math.PI, { w: 0.6, h: 0.16 });
    rUse = { lx: A.serve[0], q: A.serve[1] - (layout === 'across' ? 0.5 : 0), y: 1.1, prompt: 'Read the ticket in the boot', lines: [pickBy(seed, 'tk', ['A ticket in the boot: "' + givenOf(seed, 'tk', W) + ', Line Five. Left wheels. Back at three, asleep till then."', 'A ticket: "Roundhouse, Thursday. Fell on the heavy side. Fell well. Wheels please."', 'A ticket: "' + givenOf(seed, 'tk2', W) + ', Sort Hall. Relined, and a waltz if there is time."', 'A ticket: "Four more minutes. Not my words. Wheels."'])] };
  } else if (lodg) {
    // hire tickets on a board, a row of hooks with the week's skates on them
    F.draw(s, 'deco', (g) => { const x = rx; g.mat('wood', '#a88a68'); g.box(Math.min(x, x - cs * 0.02), 1.3, rq - 0.5, Math.max(x, x - cs * 0.02) + 0.01, 1.9, rq + 0.5); g.mat('paper', '#ede6d6'); for (let i = 0; i < 12; i++) if ((seed + i) % 4) g.box(Math.min(x, x - cs * 0.03), 1.36 + Math.floor(i / 4) * 0.18, rq - 0.44 + (i % 4) * 0.24, Math.max(x, x - cs * 0.03) + 0.004, 1.5 + Math.floor(i / 4) * 0.18, rq - 0.26 + (i % 4) * 0.24); });
    rUse = { lx: rx - cs * 0.6, q: rq, y: 1.6, prompt: 'Read the hire tickets', lines: ['Hire tickets, a week each, in rows: room and bed, not names.', pickBy(seed, 'ht', ['"Room 6, Bed 2: one pair, size 5, for all three of them. Mind the laces."', '"Flat 9-40: hired since the spring. Cheaper to buy. No cupboard."', '"Room 12, Bed 1: the 07:00 one. Return by Saturday, the 15:30 one wants them."', '"Bed 4, all three Thirds: one week each, in turn. Fair."'])] };
  } else if (mid) {
    // children's boots, smaller, on a low shelf, and a club pennant
    F.draw(s, 'furniture', (g) => { g.mat('wood', RUE.fallow); g.box(rx - 0.4, 0.4, rq - 0.2, rx + 0.4, 0.43, rq + 0.2); g.box(rx - 0.4, 0, rq - 0.2, rx - 0.37, 0.4, rq + 0.2); g.box(rx + 0.37, 0, rq - 0.2, rx + 0.4, 0.4, rq + 0.2); });
    for (let k = 0; k < 3; k++) F.prop(s, 'rue.skate', rx - 0.25 + k * 0.25, 0.43, rq, 0.2 * k, { boot: [RUE.flower, RUE.rose, RUE.leaf][k], wheel: WHEELS[k] });
    rUse = { lx: rx, q: rq, y: 0.7, prompt: 'Look at the small skates', lines: [pickBy(seed, 'cs', ['Small boots, three pairs, for the children\'s hour at four. Six regulars in the block.', 'Children\'s skates on a low shelf, each with a name tag: three names, then a fourth, crossed out, grown out of.', 'Small skates, the wheels hardly worn. The children fall on the light side and float.', 'A card: "Children\'s sizes, hire free. There are not enough of them to charge."'])] };
  }
  await tick();

  // ---- lamps ----
  F.lamp(s, 'globe', A.serve[0], H, A.serve[1] - (layout === 'across' ? 0.5 : 0), { drop: 0.55, K, power: 0.7 * bright, clip, range: 4.5 });
  F.lamp(s, 'spot', A.press[0] + (benchAlongX ? 0.3 : 0), H - 0.05, A.press[1] + (benchAlongX ? -0.2 : 0.3), { K: 3600, power: 0.5 * bright, clip, range: 3, cone: [40, 18] });
  F.lamp(s, 'globe', stoolLx, H, stoolQ, { drop: 0.6, K, power: 0.55 * bright, clip, range: 4 });
  await tick();

  // ---- people ----
  if (openNow) {
    F.spot(s, 'counter', A.keep[0], 0, A.keep[1], A.keep[2], { tags: ['shop', 'skates'] });
    F.spot(s, 'work', A.press[0] + (benchAlongX ? 0 : -cs * 0.7), 0, A.press[1] + (benchAlongX ? -0.7 : 0), benchAlongX ? 0 : cs * Math.PI / 2, { tags: ['shop', 'skates', 'mend'] });
    F.spot(s, 'browse', rackSide * (iw - 0.7), 0, rackQ0 + 0.6, rackSide * Math.PI / 2, { tags: ['shop', 'skates'] });
    const cp = A.paths[0][A.paths[0].length - 1]; F.spot(s, 'customer', cp[0], 0, cp[1], layout === 'across' ? 0 : cs * Math.PI / 2, { tags: ['shop', 'skates'] });
    for (const p of A.paths) F.path(s, p, { width: 1.0 });
    F.path(s, [A.paths[0][1], [stoolLx - rackSide * 0.4, stoolQ]], { width: 0.9 });
    const lw = F.L(0, D * 0.4); s.loop('murmur', lw[0], 1.2, lw[1], { vol: 0.06, radius: 6, param: 0.08 });
    s.loop('hum-lamp', pw[0], 2.2, pw[1], { vol: 0.03, radius: 4 });
  }
  // the press going round: on use, and now and then by itself while the mender works
  const st8 = { t: 0, k: 0, idle: 6 + (seed % 7) };
  const spin = (sec) => { st8.t = sec; };
  s.every((dt, gm) => {
    if (openNow && st8.t <= 0) { st8.idle -= dt; if (st8.idle <= 0) { st8.idle = 14 + Math.random() * 18; st8.t = 1.4; if (gm) sfxAt(gm, s, 'clunk', pw[0], 1.1, pw[1], { vol: 0.25 }); } }
    if (st8.t <= 0) return;
    st8.t -= dt; const k = Math.floor(performance.now() / 70) % 3;
    if (k !== st8.k) { frames.forEach((f, i) => f && f.hide(i !== k)); st8.k = k; }
    if (st8.t <= 0) frames.forEach((f, i) => f && f.hide(i !== 0));
  });
  M.tick && await tick();

  // ---- things to do ----
  const key = 'rue.skates.' + info.key + '.' + lot.id, lines = SKATE_LINES, rl = SKATE_REGION[rid] || SKATE_REGION.middlings;
  F.interact(s, A.serve[0], 1.2, A.serve[1] - (layout === 'across' ? 0.45 : 0), { radius: 1.1, prompt: () => (open() ? 'Ask at the counter' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [fill(pickBy(seed + Math.floor(hourOf(gm)), 'sh', SKATE_SHUT), { open: hhmm(hours[0]) })]); return; }
    if (!gm.ui) return;
    gm.busy++; let id = null;
    try { id = await gm.ui.menu({ kicker: who.name, title: lot.name, note: 'Skates mended · wheels by the set · hire by the week', items: SKATE_MENU.map((x) => Object.assign({}, x, { disabled: gm.wallet && x.price > gm.wallet.kwh + 1e-6 })), wallet: gm.wallet ? gm.wallet.kwh : 0 }); } finally { gm.busy--; }
    const it = SKATE_MENU.find((x) => x.id === id); if (!it) return;
    if (gm.wallet && !gm.wallet.spend(it.price, it.name)) { if (gm.audio) gm.audio.ui('deny'); return; }
    const n = tally(gm, 'rue_skates_' + it.id, 1);
    if (it.id === 'wheels') { spin(3.2); sfxAt(gm, s, 'clunk', pw[0], 1.1, pw[1], { vol: 0.6 }); await say(gm, who, ['Four, pressed on. Left ones from the harder batch.', 'Every rink in Rue goes the same way round. The left wheels know it. Swap them over at a month and you get a second month.']); if (gm.inv && gm.inv.add) try { gm.inv.add('rue-wheels', 'A set of skate wheels', 1); } catch (e) { /* the inventory may not take this */ } }
    else if (it.id === 'reline') await say(gm, who, ['Relining\'s 2.6 an hour, and it\'s an hour. Leave them. Come back after the rink shuts.', pickBy(seed + n, 'rl', ['The lining goes at the heel first. It\'s the landings.', 'Somebody\'s fourth owner, these. I\'ll put their name in when it\'s done.', 'New felt from the Mill. It smells of the Mill for a week.', 'I do the stitching by hand. The machine pulls on the light side, I don\'t know why.'])]);
    else if (it.id === 'hire') { await say(gm, who, ['A pair from the rack, your size, back next week. Shoes stay here, on the shelf, with your name.', 'Anticlockwise only. Jumps on the light side. Fall light.']); custom(gm, 'Fall light'); }
    else await say(gm, who, ['Socks, darned at the heel already. Somebody\'s aunt does them. Not mine. Mine only did skates.']);
    persist(gm);
  } });
  F.interact(s, A.keep[0], 1.5, A.keep[1] - (layout === 'across' ? 0.4 : 0), { radius: 1.2, kind: 'talk', priority: -0.05, prompt: () => (open() ? 'Talk to ' + who.name : 'Read the card in the glass'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [fill(SKATE_SHUT[seed % SKATE_SHUT.length], { open: hhmm(hours[0]) }), 'Open ' + hhmm(hours[0]) + ' to ' + hhmm(hours[1]) + '. Mender: ' + mender + '.']); return; }
    const k = tally(gm, key + '.t', 1), ln = [lines[(seed + k) % lines.length], rl[(seed + k * 2) % rl.length]];
    if (ln[0].indexOf('Fall light') >= 0) custom(gm, 'Fall light');
    if (k === 2) ln.push('On this deck, at a good five metres a second: ' + heavy + ' per cent heavier up the spinward side, ' + light + ' lighter down the other. Your wheels feel the difference before you do.');
    await say(gm, who, ln);
  } });
  F.interact(s, A.press[0], 1.15, A.press[1], { radius: 1.0, priority: -0.1, prompt: () => (open() ? 'Watch a wheel go on' : 'Look at the press'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['The press is wrapped in a cloth, a wheel still in its jaws.']); return; }
    spin(2.6); sfxAt(gm, s, 'clunk', pw[0], 1.1, pw[1], { vol: 0.5 });
    await say(gm, lot.name, ['The lever comes down, the wheel seats with a clunk, and the mender spins it with a thumb to hear the bearing. It runs a long time.', pickBy(seed + tally(gm, key + '.p', 1), 'pr', ['"That one\'s for the left. They all go on the left first."', '"Listen to that. That\'s a wheel that\'ll last a month on the heavy side."', '"Bearings out of the tin, ' + (seed % 2 ? 'oiled' : 'dry') + '. Dry for the Roundhouse, they skate too fast for oil."', '"Last one of the set. Then tea."'])]);
  } });
  F.interact(s, A.trays[0], 1.0, A.trays[1] - 0.4, { radius: 1.0, priority: -0.12, prompt: 'Look at the trays of wheels', onUse: (gm) => say(gm, lot.name, ['Five trays of wheels sorted by wear, bright and new at the top, grey and flat at the bottom. Nearly all the flat ones are lefts.', 'A card on the side, in the mender\'s hand: "Anticlockwise only, every rink. On this deck the heavy side wears a wheel ' + wear + ' per cent faster than the light. Lefts first, always."']) });
  F.interact(s, rackSide * (iw - 0.5), 1.3, (rackQ0 + rackQ1) / 2, { radius: 1.2, priority: -0.12, prompt: 'Look inside a boot', onUse: async (gm) => {
    const k = tally(gm, key + '.b', 1), o = { a: givenOf(seed + k, 'a', W), b: givenOf(seed + k, 'b', W), c: givenOf(seed + k, 'c', W), d: givenOf(seed + k, 'd', W) };
    await say(gm, lot.name, ['A hire boot, the leather soft and dark where the ankle bends. ' + fill(k === 1 ? SKATE_BOOT[0] : SKATE_BOOT[(seed + k) % SKATE_BOOT.length], o)]);
  } });
  F.interact(s, stoolLx, 0.7, stoolQ, { radius: 0.9, priority: -0.15, prompt: 'Sit on the fitting stool', onUse: async (gm) => {
    F.sit(gm, stoolLx, 0, stoolQ, 0); if (gm.player && gm.player.seat) gm.player.seat.eye = 0.95;
    await say(gm, lot.name, [open() ? 'The mender kneels with the sizing plate and does not ask your size: they look at your shoes and fetch a pair. "Those. Walk on the light side for a week before you go round fast."' : 'The fitting stool, low, by the rack. The sizing plate under it says sizes in a hand nobody has used for years.']);
    if (gm.player && gm.player.stand) gm.player.stand();
  } });
  F.interact(s, (bed[0] + bed[1]) / 2 + (bed[1] - bed[0]) * 0.3, 1.0, 0.7, { radius: 1.0, priority: -0.18, prompt: 'Read the falls board', onUse: (gm) => say(gm, lot.name, [fallsTxt() + '.', 'Chalked under it: "HEAVY +' + heavy + '% · LIGHT −' + light + '% at 5 m/s on this deck. Jump on the light side."']) });
  F.interact(s, auntX, 1.9, bq - 0.6, { radius: 1.1, priority: -0.16, prompt: 'Look at the old pair on the wall', onUse: (gm) => say(gm, lot.name, ['A pair of cream skates on a nail, the laces knotted together, the wheels worn nearly flat on the left.', open() ? who.name + ', not looking up: "These were my aunt\'s. She skated the Roundhouse when it shut at the first train and nobody asked for four more minutes."' : 'A card tucked in one boot: "Not for hire. Not for sale. Not for asking."']) });
  if (A.cubby) F.interact(s, A.cubby[0], 0.8, A.cubby[1], { radius: 0.9, priority: -0.17, prompt: 'Look at the shoe cubby', onUse: (gm) => say(gm, lot.name, ['Pigeonholes of shoes, left by whoever has hired skates this week. Each pair has a chalk mark on the heel: a room and a bed.', pickBy(seed, 'cb', ['One pair is very small. One pair is very old. One pair has been here since the spring.', 'A note in one: "Back Thursday. Do not lend these to my brother."', 'The bottom row is the mender\'s own: three pairs, all the same, all worn on the left.', 'An empty hole with a label: "Shoes kept, skates hired. Swap back at the counter."'])]) });
  if (rUse) F.interact(s, rUse.lx, rUse.y, rUse.q, { radius: 1.0, priority: -0.14, prompt: rUse.prompt, onUse: (gm) => say(gm, lot.name, rUse.lines) });

  s.zoneBox({ id: lot.id, place: 'rue-skates', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'skates mended · wheels by the set · hire by the week' : 'shut till ' + hhmm(hours[0])), ambience: openNow ? 'shop' : 'quiet', reverb: 'room', cell: info.key, trade: lot.trade, front: lot.front });
  M.done(rid + ' ' + layout + (openNow ? ' open' : ' shut') + ' heavy ' + heavy + ' light ' + light + ' signs ' + F.signMs.toFixed(1) + ' ms');
  void f2;
}

registerLot('shop.skates', buildSkates);
export const place = { id: 'rue-lots-shops-skates', name: 'Rue: the skate mender', order: 2, always: true, build() {} };
