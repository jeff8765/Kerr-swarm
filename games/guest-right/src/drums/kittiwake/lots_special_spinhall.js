// special.spinhall: the block's spinball hall (content/drums/kittiwake.md, section 5; League quarters in section 3).
// Seven metres inside. The pitch is laid with its length along the axis (q), a hoop on a post at each end, low stands
// down both long sides: the spinward one is the heavy stand, for the home side, in the block eleven's scarves; the anti
// one is for visitors. A kit room, a scoring slate 4 m wide on the back wall, the rule board, the table slate. The
// player starts a rally of three throws at the near hoop (along the axis, spinward, anti): the ball flies by this
// deck's numbers, weighing (1 + u/V)^2 of itself going spinward and (1 - u/V)^2 going anti, and the slate counts
// what went in and what did not, kept for the visit.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { KW, LININGS, pick, someone, firstOf, regionOf, deckOf, lookNow, within, hourOf, found, custom, tally, bump, sfx, mover, shellFront, windows, rightSign, spinSign } from './lots_special_kit.js';
import { stand, hoop, scarves, ballNet, kitRoom, wallFigures } from './lots_special_spinhall_parts.js';
import { SPIN_NAMES, ELEVENS, RIVALS, RULE, STANDS, throwLines, COACH, KIT, OLD_MEN, RALLY_END, CLOSED, slateOf, throwCall, AIM_OFF, NEUTRAL, BALLS_SHUT, TEA } from './lots_special_spinhall_words.js';

const H = 7.0, HOOPY = 3.05, REL = 2.0, BR = 0.11;

registerLot('special.spinhall', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'spinhall ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = SPIN_NAMES[reg] ? reg : 'common', dk = deckOf(info), look = lookNow(seed + info.style);
    const h = hourOf(game), dayName = game.clock && game.clock.dayName ? game.clock.dayName() : 'Friday';
    // ---------------- the hour: shut, schools by day, training or a match in the evening ----------------
    const open = rg === 'shed' ? within(h, 3.5, 23) : rg === 'league' ? within(h, 7, 22) : within(h, 7.5, 21.5);
    const lampNight = within(h, 23, 6.5);
    let mode = 'shut';
    if (open) {
      if (rg === 'shed') mode = within(h, 3.5, 6.5) || within(h, 12, 15) || within(h, 20.5, 23) ? 'training' : 'quiet';
      else if (within(h, 8.5, 16.5) && dayName !== 'Sunday') mode = 'school';
      else if (h >= 17 && rg === 'league') mode = ((seed + (game.clock && game.clock.day ? game.clock.day : 0)) % 2 === 0) ? 'match' : 'training';
      else if (h >= 18 && rg === 'common') mode = 'training';
      else mode = 'quiet';
    }
    // ---------------- the eleven, its colours, the visitors ----------------
    const home = pick(seed, 2, ELEVENS[rg]), coach = someone(r);
    const c1 = rg === 'league' ? [KW.goldfinch, KW.greenfinch, KW.kingfisher, KW.robin, KW.jay][seed % 5] : rg === 'shed' ? [KW.robin, KW.kingfisher, KW.goldfinch][seed % 3] : LININGS[seed % LININGS.length];
    const c2 = [KW.under, KW.wingtip, KW.goldfinch, KW.greenfinch][(seed >>> 2) % 4] === c1 ? KW.under : [KW.under, KW.wingtip, KW.goldfinch, KW.greenfinch][(seed >>> 2) % 4];
    const cols = [c1, c2];
    const away = RIVALS.filter((e) => e !== home)[(seed >>> 4) % 5];
    const awayCols = [LININGS[(seed + 3) % LININGS.length] === c1 ? KW.jay : LININGS[(seed + 3) % LININGS.length], KW.chalk];
    const nm = pick(seed, 1, SPIN_NAMES[rg]);
    // ---------------- the plan ----------------
    const ss = spinSign(L), rs = rightSign(L);
    const ex = W - 36 > 6 ? W - 36 : 0, sideLo = ex ? ((seed >>> 1) & 1) === 0 : false;
    const a0 = ex && sideLo ? ex : 0, a1 = ex && !sideLo ? W - ex : W, pc = (a0 + a1) / 2;
    const sb = ex ? (sideLo ? [0, ex] : [W - ex, W]) : null;
    const lay = (seed >>> 3) % 3;
    const qF = D >= 35 ? 5.0 : 4.4, qA = qF + 1.0, qB = D - 1.6, HW = 11, SF = 12.2;
    const nRows = rg === 'league' ? 3 : 2;
    const pHeavy = pc + ss * SF, pAnti = pc - ss * SF;            // the front edges of the two stands
    const qH = qA + 1.5, qH2 = qB - 1.5, dT = 10;                 // the near and far hoops, the throw's length
    const u = [11, 12, 13, 14][(seed >>> 5) % 4];
    const hv = Math.pow(1 + u / dk.V, 2), lt = Math.pow(1 - u / dk.V, 2);
    // the kit room: a front corner (heavy side or anti) or the back corner of the heavy side; in a wide lot the side bay
    let kit;
    if (sb) kit = { p0: (sb[0] + sb[1]) / 2 - 3.2, p1: (sb[0] + sb[1]) / 2 + 3.2, q0: D - 6.2, q1: D - 0.3, open: 'q0' };
    else {
      const hi = lay === 1 ? ss < 0 : ss > 0, p0 = hi ? a1 - 5.4 : a0 + 0.3, p1 = hi ? a1 - 0.3 : a0 + 5.4;
      kit = lay === 2 ? { p0, p1, q0: D - 5.6, q1: D - 0.3, open: hi ? 'p0' : 'p1' } : { p0, p1, q0: 0.35, q1: qF - 0.3, open: 'q1' };
    }
    const kitFront = kit.q1 < qF + 0.1;
    const standEnd = (heavy) => (!sb && lay === 2 && heavy ? D - 6.2 : qB - 0.3);
    const lining = rg === 'league' ? KW.greenfinch : rg === 'shed' ? KW.robin : LININGS[seed % 4];
    const wall = mixHex(look.pal.wall, rg === 'shed' ? KW.mist : KW.pale, 0.55);
    const dado = { h: 1.2, mat: 'panel', tint: rg === 'shed' ? KW.slate : rg === 'league' ? shadeHex(KW.greenfinch, 0.8) : shadeHex(look.pal.dado, 0.95) };

    // ---------------- the shell ----------------
    T0.lap('shell');
    const door = [W / 2 - 1.6, 3.2, 2.6];
    const winsAll = windows(1.2, W / 2 - 3.0, 1.6, 1.4).concat(windows(W / 2 + 3.0, W - 1.2, 1.6, 1.4));
    const wins = kitFront ? winsAll.filter((w) => w[0] + w[1] < kit.p0 - 0.2 || w[0] > kit.p1 + 0.2) : winsAll;
    const fin = Object.assign({}, look.fin, { tint: mixHex(look.fin.tint, KW.mist, 0.35) });
    const sh = await shellFront(L, lot, { H, floor: ['planks', KW.ash], ceil: ['panel', KW.under], wall, dado, door, wins, fin, frame: KW.wingtip, doorTint: lining,
      fascia: { kind: 'fascia', text: nm[0], sub: nm[1], palette: [KW.wingtip, KW.under, c1] }, fasciaW: 3.8 }, T);
    const clip = sh.clip;
    await T();
    // the roof: beams across every four metres; strip lamps hang on rods over the pitch
    s.structure(() => {
      g.mat('panel', KW.wingtip, { rough: -0.1 });
      for (let q = 2.0; q < D - 0.5; q += 4.0) L.box(0.1, H - 0.4, q - 0.15, W - 0.1, H, q + 0.15);
      for (const p of [pc - 7, pc, pc + 7]) for (let q = 2.0; q < D; q += 4.0) if (q > qA - 0.5 && q < qB + 0.5) L.box(p - 0.02, H - 1.3, q - 0.02, p + 0.02, H - 0.4, q + 0.02);
    });
    await T();
    // the pitch: a painted ground, the heavy touchline broad in the eleven's colour, the anti line thin and white, the
    // halfway line, the throw marks for the near hoop (white along the axis, robin spinward, kingfisher anti)
    const ground = mixHex(KW.ash, rg === 'league' ? KW.greenfinch : rg === 'shed' ? KW.slate : KW.kingfisher, rg === 'common' ? 0.2 : 0.3);
    s.structure(() => {
      g.mat('paint', ground, { rough: 0.1 }); L.box(pc - HW - 0.6, 0, qA - 0.6, pc + HW + 0.6, 0.004, qB + 0.6, { faces: 'Y' });
      g.mat('paint', KW.under);
      L.box(pc - HW, 0.004, qA - 0.04, pc + HW, 0.008, qA + 0.04, { faces: 'Y' }); L.box(pc - HW, 0.004, qB - 0.04, pc + HW, 0.008, qB + 0.04, { faces: 'Y' });
      L.box(pc - HW, 0.004, (qA + qB) / 2 - 0.04, pc + HW, 0.008, (qA + qB) / 2 + 0.04, { faces: 'Y' });
      L.box(pAnti - ss * 1.2 - 0.04, 0.004, qA, pAnti - ss * 1.2 + 0.04, 0.008, qB, { faces: 'Y' });
      g.mat('paint', c1); L.box(pHeavy - ss * 1.2 - 0.16, 0.004, qA, pHeavy - ss * 1.2 + 0.16, 0.008, qB, { faces: 'Y' });
      for (const qq of [qH, qH2]) { const ring = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; ring.push([pc + 2.2 * Math.cos(a), 0.008, qq + 2.2 * Math.sin(a)]); } g.mat('paint', KW.under); L.tube(ring, 0.03, { segs: 3, closed: true }); }
      const mark = (p, q, c) => { g.mat('paint', c); L.box(p - 0.3, 0.004, q - 0.3, p + 0.3, 0.01, q + 0.3, { faces: 'Y' }); };
      mark(pc, qH + dT, KW.under); mark(pc - ss * dT, qH, KW.robin); mark(pc + ss * dT, qH, KW.kingfisher);
    });
    await T();
    T0.lap('pitch');

    // ---------------- the hoops, the stands, the scarves ----------------
    hoop(L, pc, qH, HOOPY, -1, c1);
    hoop(L, pc, qH2, HOOPY, 1, awayCols[0]);
    await T();
    const hs = stand(L, pHeavy, ss, qA + 0.6, standEnd(true), nRows, { tint: rg === 'shed' ? KW.mist : KW.slate, end: c1 });
    await T();
    const as = stand(L, pAnti, -ss, qA + 0.6, standEnd(false), nRows, { tint: rg === 'shed' ? KW.mist : KW.slate });
    await T();
    // scarves on the heavy stand's rail and its front, thick in League quarters; a few of the visitors' on the anti rail
    s.deco(() => {
      const every = rg === 'league' ? 0.55 : rg === 'shed' ? 0.9 : 1.4;
      scarves(L, hs.back - ss * 0.08, hs.top + 1.0, qA + 0.6, standEnd(true), cols, every, -ss, seed);
      scarves(L, pHeavy - ss * 0.02, 0.44, qA + 0.8, standEnd(true), cols, every * 1.6, -ss, seed + 5);
      if (rg !== 'common') scarves(L, as.back + ss * 0.08, as.top + 1.0, qA + 0.6, standEnd(false), awayCols, rg === 'league' ? 1.3 : 2.2, ss, seed + 9);
    });
    await T();
    // banners on the wall behind each stand: the eleven's colours behind the heavy stand, long stripes
    const wHeavy = ss > 0 ? a1 - 0.17 : a0 + 0.17, wAnti = ss > 0 ? a0 + 0.17 : a1 - 0.17;
    const wallAt = (hi) => (hi ? a1 === W : a0 === 0);
    s.deco(() => {
      const bw = (p, dir, cA, n0, heavy) => {
        const span = standEnd(heavy) - qA - 3;
        for (let k = 0; k < n0; k++) {
          const q0 = qA + 1.5 + span * (k + 0.5) / n0 - 1.1, q1 = q0 + 2.2;
          for (let b = 0; b < 5; b++) { g.mat('weave', cA[b % 2]); L.box(p - 0.015, 5.7 - (b + 1) * 0.5, q0, p + 0.015, 5.7 - b * 0.5, q1); }
          g.mat('cast', KW.wingtip); L.box(p - 0.04, 5.68, q0 - 0.1, p + 0.04, 5.76, q1 + 0.1);
        }
      };
      // on the lot's own side walls, so in a wide hall they hang across the side bay, still on the heavy side
      bw(ss > 0 ? W - 0.17 : 0.17, -ss, cols, rg === 'league' ? 4 : 3, true);
      if (rg !== 'common') bw(ss > 0 ? 0.17 : W - 0.17, ss, awayCols, rg === 'league' ? 2 : 1, false);
    });
    // the heavy side is painted: the wall behind the heavy stand in the eleven's colour from the dado to 2.7 m, and a
    // band of it round the other walls; in a Common hall a band of the block's lining colour
    s.structure(() => {
      const band = rg === 'common' ? lining : c1;
      if (wallAt(ss > 0)) { g.mat('paint', c1); L.box(wHeavy - 0.01, 1.2, qA, wHeavy + 0.01, 2.7, standEnd(true)); }
      g.mat('paint', band);
      if (wallAt(ss < 0)) L.box(wAnti - 0.01, 2.45, 0.4, wAnti + 0.01, 2.7, D - 0.4);
      if (wallAt(ss > 0)) { L.box(wHeavy - 0.01, 2.45, 0.4, wHeavy + 0.01, 2.7, qA); L.box(wHeavy - 0.01, 2.45, standEnd(true), wHeavy + 0.01, 2.7, D - 0.4); }
      L.box(0.4, 2.45, D - 0.18, W - 0.4, 2.7, D - 0.16);
    });
    await T();
    T0.lap('stands');

    // ---------------- the front: a rail across the pitch's end with a gap, the rule board, the ball basket ----------------
    s.furniture(() => {
      g.mat('cast', KW.wingtip, { rough: -0.2 });
      for (const [x0, x1] of [[pc - SF + 0.2, pc - 1.6], [pc + 1.6, pc + SF - 0.2]]) {
        L.tube([[x0, 1.05, qF], [x1, 1.05, qF]], 0.03, { segs: 6 });
        const n = Math.max(1, Math.round((x1 - x0) / 2.4)); for (let i = 0; i <= n; i++) { const p = x0 + (x1 - x0) * i / n; L.tube([[p, 0, qF], [p, 1.05, qF]], 0.025, { segs: 6 }); }
      }
      L.box(pc + 2.0, 0, qF - 0.04, pc + 2.08, 2.4, qF + 0.04); L.box(pc + 4.6, 0, qF - 0.04, pc + 4.68, 2.4, qF + 0.04);
      g.mat('paint', c1); L.box(pc - 1.6, 1.0, qF - 0.05, pc - 1.5, 1.1, qF + 0.05); L.box(pc + 1.5, 1.0, qF - 0.05, pc + 1.6, 1.1, qF + 0.05);
    });
    L.sign({ kind: 'chalk', title: 'THE RULE', lines: ['AXIS FLIES TRUE', 'SPIN SINKS', 'ANTI FLOATS', RULE[1] + ' ' + RULE[2]] }, pc + 3.34, 1.75, qF - 0.06, [0, -1], { w: 1.9, h: 1.1 });
    // the ball basket, by the gap: a wire cage of balls in the eleven's colours
    const bkP = pc - ss * 3.0, bkQ = qF + 0.55;
    s.furniture(() => {
      g.mat('cast', KW.wingtip, { rough: -0.2 });
      for (const [dp, dq] of [[-0.35, -0.3], [0.35, -0.3], [-0.35, 0.3], [0.35, 0.3]]) L.box(bkP + dp - 0.015, 0, bkQ + dq - 0.015, bkP + dp + 0.015, 0.75, bkQ + dq + 0.015);
      for (const y of [0.25, 0.5, 0.75]) { L.box(bkP - 0.36, y - 0.01, bkQ - 0.31, bkP + 0.36, y + 0.01, bkQ - 0.29); L.box(bkP - 0.36, y - 0.01, bkQ + 0.29, bkP + 0.36, y + 0.01, bkQ + 0.31); L.box(bkP - 0.36, y - 0.01, bkQ - 0.3, bkP - 0.34, y + 0.01, bkQ + 0.3); L.box(bkP + 0.34, y - 0.01, bkQ - 0.3, bkP + 0.36, y + 0.01, bkQ + 0.3); }
    });
    s.detail(() => { for (let i = 0; i < 9; i++) { g.mat('cane', i % 3 ? c1 : KW.chalk, { rough: -0.1 }); L.ball(bkP - 0.22 + (i % 3) * 0.22, 0.62 + Math.floor(i / 3) * 0.04, bkQ - 0.2 + Math.floor(i / 3) * 0.2, BR, BR, BR, { segs: 8, rings: 6 }); } });
    // benches by the door for those waiting for the hall; bags or supper tins by region
    for (const p of [W / 2 - 4.6, W / 2 + 4.6]) {
      if (kitFront && p > kit.p0 - 1.4 && p < kit.p1 + 1.4) continue;
      L.prop('bench', p, 0, 0.7, 0, { w: 2.4, back: true, wood: KW.ash, metal: KW.wingtip }, { noSpots: true });
      for (const dp of [-0.8, 0, 0.8]) L.spot('sit', p + dp, 0.46, 0.75, 0, { tags: ['spinhall', 'wait'] });
      s.detail(() => {
        for (let k = 0; k < 4; k++) {
          const pp = p - 0.9 + k * 0.6;
          if (rg === 'shed') { g.mat('cast', KW.mist); L.box(pp - 0.12, 0, 1.0, pp + 0.12, 0.12, 1.2, { bevel: 0.02 }); g.mat('paint', KW.jay); L.box(pp - 0.125, 0.12, 0.995, pp + 0.125, 0.145, 1.205); }
          else { g.mat('weave', LININGS[(seed + k) % LININGS.length]); L.box(pp - 0.16, 0, 1.0, pp + 0.16, 0.3, 1.22, { bevel: 0.05 }); }
        }
      });
    }
    await T();
    T0.lap('front');

    // ---------------- the kit room ----------------
    const kr = kitRoom(L, kit.p0, kit.q0, kit.p1, kit.q1, kit.open, cols, mixHex(wall, KW.under, 0.3));
    const kitAt = kit.open === 'q1' ? [kr.mid, kit.q1 + 0.6] : kit.open === 'q0' ? [kr.mid, kit.q0 - 0.6] : kit.open === 'p0' ? [kit.p0 - 0.6, kr.mid] : [kit.p1 + 0.6, kr.mid];
    {
      const kp = (kit.p0 + kit.p1) / 2, kq = (kit.q0 + kit.q1) / 2;
      L.prop('table', kp, 0, kq, kit.open === 'q0' || kit.open === 'q1' ? 0 : Math.PI / 2, { w: 1.8, d: 0.7, h: 0.82, wood: KW.ash, legs: 'trestle' }, {});
      s.detail(() => {
        g.mat('cane', c1); L.ball(kp, 0.93, kq, BR, BR, BR, { segs: 8, rings: 6 });
        g.mat('cane', shadeHex(c1, 0.7)); L.ball(kp + 0.4, 0.88, kq + 0.1, BR, BR * 0.5, BR, { segs: 8, rings: 5 });
        g.mat('weave', KW.cord); L.tube([[kp - 0.5, 0.83, kq - 0.1], [kp - 0.2, 0.84, kq + 0.05], [kp + 0.1, 0.83, kq - 0.05]], 0.006, { segs: 3 });
      });
      L.spot('work', kp, 0, kq + (kit.open === 'q0' ? 0.75 : -0.75), kit.open === 'q0' ? Math.PI : 0, { tags: ['spinhall', 'mend'] });
    }
    await T();
    T0.lap('kit');

    // ---------------- the scoring slate on the back wall: IN and OUT, two figures each, kept for the visit ----------------
    const pS = lay === 0 ? pc : lay === 1 ? pc + ss * 6 : pc - ss * 6, qw = D - 0.16;
    s.structure(() => {
      g.mat('slate', KW.charcoal); L.box(pS - 2.0, 3.5, qw - 0.06, pS + 2.0, 5.3, qw);
      g.mat('wood', KW.ash); L.box(pS - 2.06, 3.44, qw - 0.08, pS + 2.06, 3.5, qw); L.box(pS - 2.06, 5.3, qw - 0.08, pS + 2.06, 5.36, qw);
      L.box(pS - 2.06, 3.44, qw - 0.08, pS - 2.0, 5.36, qw); L.box(pS + 2.0, 3.44, qw - 0.08, pS + 2.06, 5.36, qw);
      g.mat('paint', KW.greenfinch); L.box(pS - rs * 1.75, 4.9, qw - 0.075, pS - rs * 0.75, 5.05, qw - 0.06);
      g.mat('paint', KW.robin); L.box(pS + rs * 0.75, 4.9, qw - 0.075, pS + rs * 1.75, 5.05, qw - 0.06);
      g.mat('paint', KW.chalk); L.box(pS - 0.03, 3.7, qw - 0.075, pS + 0.03, 5.1, qw - 0.06);
    });
    let board = null;
    const keyIn = 'kw.spin.in.' + info.key, keyOut = 'kw.spin.out.' + info.key;
    const drawBoard = () => {
      if (board) board.hide(true);
      const nIn = Math.min(99, tally(game, keyIn)), nOut = Math.min(99, tally(game, keyOut));
      board = mover(L, [pS, 4.4, qw], (G, Hh) => {
        G.mat('plain', KW.chalk, { rough: 0.4 });
        wallFigures(Hh, nIn, 2, pS - rs * 1.7, 3.95, qw - 0.06, 0.36, rs);
        wallFigures(Hh, nOut, 2, pS + rs * 0.82, 3.95, qw - 0.06, 0.36, rs);
      }, { radius: 2.5, far: 80 });
    };
    drawBoard();
    await T();

    // ---------------- the table slate, the stands plate ----------------
    const tblHi = kitFront ? kit.p0 < W / 2 : ss < 0;
    const sl = slateOf(rg, home, seed);
    L.sign({ kind: 'chalk', title: sl[0], lines: sl[1] }, tblHi ? W - 0.22 : 0.22, 1.9, qF / 2 + 0.1, [tblHi ? -1 : 1, 0], { w: 2.1, h: 1.35 });
    await T();
    const stDepth = nRows * 0.95;
    L.sign({ kind: 'plate', text: STANDS[0], lines: [STANDS[1], STANDS[2] + ' ' + STANDS[3]] }, pHeavy + ss * stDepth / 2, Math.max(0.55, hs.top - 0.3), qA + 0.55, [0, -1], { w: Math.min(1.7, stDepth - 0.2), h: 0.5 });
    await T();
    T0.lap('slates');

    // ---------------- the side bay of a wide hall: children's hoops, mats, benches, balls on the wall ----------------
    if (sb) {
      const bm = (sb[0] + sb[1]) / 2, outer = sideLo ? 0.3 : W - 0.3, od = sideLo ? 1 : -1;
      const ph = [qA + 4, qA + 4 + Math.min(9, (D - 7 - qA - 4) / 2)];
      for (const q of ph) {
        hoop(L, bm - 2.5, q, 2.4, -1, LININGS[(seed + q) % LININGS.length]);
        s.structure(() => { g.mat('paint', KW.under); L.box(bm - 2.8, 0.004, q + 5.7, bm - 2.2, 0.01, q + 6.3, { faces: 'Y' }); });
      }
      s.structure(() => { for (let k = 0; k < 3; k++) { g.mat('felt', [c1, KW.pale, KW.mist][k]); L.box(bm + 2.2, 0, qA + 3 + k * 3.2, bm + 5.2, 0.05, qA + 5.4 + k * 3.2, { bevel: 0.02 }); } });
      for (let q = 6; q < D - 8; q += 3.4) {
        L.prop('bench', outer + od * 0.45, 0, q, od > 0 ? Math.PI / 2 : -Math.PI / 2, { w: 2.4, back: true, wood: KW.ash, metal: KW.wingtip }, { noSpots: true });
        L.spot('sit', outer + od * 0.5, 0.46, q + r.f(-0.6, 0.6), od > 0 ? Math.PI / 2 : -Math.PI / 2, { tags: ['spinhall', 'wait'] });
      }
      s.detail(() => { for (let k = 0; k < 6; k++) ballNet(L, outer + od * 0.08, 2.3, 5 + k * 1.1, 3 + (k % 2) * 3, [k % 2 ? c1 : c2, KW.chalk]); });
      for (const q of ph) L.spot('play', bm - 2.5 + r.f(-1, 1), 0, q + 5.5, Math.PI, { tags: ['spinhall', 'children'] });
      await T();
    }
    // League quarters: strings of pennants across the hall, every eleven of the league
    if (rg === 'league') {
      s.deco(() => {
        for (const q of [qA + 5, (qA + qB) / 2, qB - 5]) {
          const n = Math.floor((a1 - a0 - 2) / 0.7), sag = (i) => 0.5 * Math.sin(Math.PI * i / n);
          g.mat('weave', KW.cord); const line = []; for (let i = 0; i <= n; i += 2) line.push([a0 + 1 + (a1 - a0 - 2) * i / n, 5.7 - sag(i), q]); L.tube(line, 0.008, { segs: 3 });
          for (let i = 0; i < n; i++) {
            const p = a0 + 1 + (a1 - a0 - 2) * (i + 0.5) / n, y = 5.7 - sag(i + 0.5);
            g.mat('weave', i % 2 ? c1 : LININGS[(i * 3 + seed) % LININGS.length], { sway: 0.4 });
            L.quad([p - 0.25, y, q], [p + 0.25, y, q], [p + 0.01, y - 0.5, q], [p - 0.01, y - 0.5, q], { double: true });
          }
        }
      });
      await T();
    }
    // Common quarters: it is a school hall by day, so wall bars on the back wall either side of the far hoop
    if (rg === 'common') {
      s.furniture(() => {
        for (const c of [pc - 5.6, pc + 5.6]) {
          g.mat('wood', KW.ash, { rough: -0.05 });
          for (const e of [-1.2, 1.2]) L.box(c + e - 0.05, 0, D - 0.42, c + e + 0.05, 2.7, D - 0.2);
          for (let y = 0.25; y < 2.6; y += 0.24) L.tube([[c - 1.15, y, D - 0.32], [c + 1.15, y, D - 0.32]], 0.022, { segs: 6 });
        }
      });
      L.solid(pc - 6.9, 0, D - 0.45, pc - 4.3, 2.7, D - 0.15); L.solid(pc + 4.3, 0, D - 0.45, pc + 6.9, 2.7, D - 0.15);
    }
    // Shed quarters: the tea trolley for the change, an urn and a row of lidded bulbs
    if (rg === 'shed') {
      const tp = pc - ss * 8, tq = qF - 1.6;
      s.furniture(() => {
        g.mat('cast', KW.mist, { rough: -0.1 }); L.box(tp - 0.55, 0.15, tq - 0.3, tp + 0.55, 0.2, tq + 0.3); L.box(tp - 0.55, 0.8, tq - 0.3, tp + 0.55, 0.85, tq + 0.3);
        for (const [dp, dq] of [[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]]) L.box(tp + dp - 0.02, 0.05, tq + dq - 0.02, tp + dp + 0.02, 0.85, tq + dq + 0.02);
        g.mat('cast', KW.robin); L.cyl(tp - 0.25, 0.85, tq, 0.16, 0.45, { segs: 12 });
        g.mat('cast', KW.wingtip); L.cyl(tp - 0.25, 1.3, tq, 0.05, 0.06, { segs: 8 });
        for (let k = 0; k < 6; k++) { g.mat('cane', KW.chalk); L.cyl(tp + 0.05 + (k % 3) * 0.16, 0.85, tq - 0.1 + Math.floor(k / 3) * 0.2, 0.045, 0.12, { segs: 8 }); g.mat('paint', KW.jay); L.cyl(tp + 0.05 + (k % 3) * 0.16, 0.97, tq - 0.1 + Math.floor(k / 3) * 0.2, 0.048, 0.02, { segs: 8 }); }
      });
      L.solid(tp - 0.6, 0, tq - 0.35, tp + 0.6, 1.0, tq + 0.35);
      L.spot('stand', tp + 0.9, 0, tq, -Math.PI / 2, { tags: ['spinhall', 'tea'] });
    }
    T0.lap('bay');

    // ---------------- light: strips over the pitch, globes over the stands' backs, the door, the kit room ----------------
    const pw = open ? (rg === 'league' ? 1.15 : 1) : lampNight ? 0.08 : 0.28;
    for (const p of [pc - 7, pc, pc + 7]) L.lamp('strip', p, H - 1.35, qA + 1, { to: [p, H - 1.35, qB - 1], K: 4200, power: 1.25 * pw, clip, range: 11 });
    for (const sd of [hs, as]) { const pp = sd === hs ? hs.back + ss * 1.2 : as.back - ss * 1.2; for (const q of [D * 0.36, D * 0.72]) L.lamp('globe', pp, H, q, { drop: 2.4, K: 3300, power: 1.4 * pw, clip, range: 9 }); }
    L.lamp('globe', W / 2, H, 2.2, { drop: 3.6, K: 3000, power: open ? 1.2 : 0.4, clip, range: 7 });
    L.lamp('globe', (kit.p0 + kit.p1) / 2, 2.6, (kit.q0 + kit.q1) / 2, { drop: 0.3, K: 3000, power: 0.9 * (open ? 1 : 0.2), clip, range: 5 });
    if (sb) for (const q of [D * 0.3, D * 0.68]) L.lamp('globe', (sb[0] + sb[1]) / 2, H, q, { drop: 2.6, K: 3400, power: 1.3 * pw, clip, range: 10 });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#eef3fa', ground: KW.ash, power: open ? 0.42 : lampNight ? 0.08 : 0.16 });
    await T();
    T0.lap('light');

    // ---------------- people: by the hour ----------------
    const sitRow = (sd, k, q0, q1, n, tag, face) => { const row = sd.rows[Math.min(k, sd.rows.length - 1)]; for (let i = 0; i < n; i++) L.spot('sit', row.p, row.y, q0 + (q1 - q0) * (i + 0.5) / n + r.f(-0.2, 0.2), face, { tags: ['spinhall', tag] }); };
    const faceH = ss > 0 ? -Math.PI / 2 : Math.PI / 2, faceA = -faceH;   // the heavy stand faces -ss*p, the anti stand +ss*p
    if (open) {
      L.spot('stand', pc - ss * 6, 0, qH + 3.2, ss > 0 ? Math.PI / 2 : -Math.PI / 2, { tags: ['spinhall', 'coach'] });
      const nPlay = mode === 'match' ? 10 : mode === 'training' ? 8 : mode === 'school' ? 10 : 3;
      for (let i = 0; i < nPlay; i++) L.spot('play', pc + r.f(-HW + 2, HW - 2), 0, (qA + qB) / 2 + r.f(-6, 7), r.f(0, 6.28), { tags: ['spinhall', mode === 'school' ? 'children' : 'eleven'] });
      if (mode === 'match') { sitRow(hs, 0, qA + 2, standEnd(true) - 1, 7, 'home', faceH); sitRow(hs, 1, qA + 2, standEnd(true) - 1, 5, 'home', faceH); sitRow(as, 0, qA + 3, standEnd(false) - 3, 5, 'away', faceA); }
      else if (mode === 'school') { sitRow(hs, 0, qA + 2, qA + 10, 4, 'children', faceH); sitRow(as, 0, qA + 4, qA + 9, 2, 'parent', faceA); }
      else if (mode === 'training') sitRow(hs, 0, qA + 3, qA + 9, 3, 'home', faceH);
      // the old men at the near end of the anti stand, keeping score of nothing
      sitRow(as, 0, qA + 0.8, qA + 1.8, 2, 'old', faceA);
      if (mode === 'match') for (let i = 0; i < 2; i++) L.spot('stand', pc + ss * (5 + i * 0.8), 0, qF + 0.5, 0, { tags: ['spinhall', 'neutral'] });
    }
    // walkways: in at the door, along the front, down both corridors behind the stands
    {
      const cH = hs.back + ss * 1.3, cA = as.back - ss * 1.3;
      const qx = qF + 0.4;
      L.path([[W / 2, -0.7], [W / 2, 1.6], [W / 2, qF - 0.6], [pc, qF - 0.6], [pc, qx]], { width: 1.4 });
      L.path([[Math.min(cH, cA), qx], [pc, qx], [Math.max(cH, cA), qx]], { width: 1.2 });
      L.path([[cH, qx], [cH, standEnd(true) < D - 3 ? D - 6.6 : D - 1.2]], { width: 1.0 }); L.path([[cA, qx], [cA, D - 1.2]], { width: 1.0 });
    }
    await T();
    T0.lap('people');

    // ---------------- the rally: three throws at the near hoop, flown by this deck's numbers ----------------
    // A ball moving round the drum at vt (spinward +) relative to the floor weighs (1 + vt/V)^2 of itself; along the
    // axis it weighs what it would standing still. The thrower aims as if the ball weighed its own weight (or, aimed
    // off, allows for the deck), so along the axis it goes in, spinward it dives under and anti it sails over.
    const ball = mover(L, [pc, REL, qH + dT], (G, Hh) => {
      G.mat('cane', c1, { rough: -0.1 }); Hh.ball(pc, REL, qH + dT, BR, BR, BR, { segs: 10, rings: 7 });
      G.mat('cane', c2 === KW.wingtip ? KW.chalk : c2); const ring = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ring.push([pc + (BR + 0.004) * Math.cos(a), REL + (BR + 0.004) * Math.sin(a), qH + dT]); } Hh.tube(ring, 0.012, { segs: 3, closed: true });
    }, { radius: 0.4, far: 90 });
    if (ball) ball.hide(true);
    const TRAIL = [KW.under, KW.robin, KW.kingfisher];
    let rally = null, nRally = 0, trails = [];
    const throwOf = (k, aimed) => {
      const st = k === 0 ? [pc, qH + dT] : k === 1 ? [pc - ss * dT, qH] : [pc + ss * dT, qH];
      const dir = k === 0 ? [0, -1] : k === 1 ? [ss, 0] : [-ss, 0];
      const kf = k === 0 ? 1 : k === 1 ? hv : lt, Tt = dT / u, kA = aimed ? kf : 1;
      const vy = (HOOPY - REL + 0.5 * dk.g * kA * Tt * Tt) / Tt;
      const off = Math.round(Math.abs(0.5 * dk.g * (kf - 1) * Tt * Tt) * 100);
      return { k, aimed, st, dir, p: st[0], q: st[1], y: REL, vp: dir[0] * u, vq: dir[1] * u, vy, t: 0, live: false, crossed: false, inn: false, miss: 0, off, pts: [], bounces: 0 };
    };
    const step = (th, dt) => {
      const vt = th.vp * ss, kf = Math.pow(1 + vt / dk.V, 2);
      th.vy -= dk.g * kf * dt; th.p += th.vp * dt; th.q += th.vq * dt; th.y += th.vy * dt; th.t += dt;
      if (!th.crossed) {
        const along = (th.p - th.st[0]) * th.dir[0] + (th.q - th.st[1]) * th.dir[1];
        if (along >= dT) {
          th.crossed = true; th.miss = th.y - HOOPY; th.inn = Math.abs(th.miss) < 0.17;
          if (th.inn) { th.vp *= 0.06; th.vq *= 0.06; th.vy = Math.min(th.vy, -1.2); sfx(L, game, 'ball-catch', pc, HOOPY, qH, { vol: 0.5 }); }
        }
      }
      if (th.y < BR) {
        th.y = BR;
        if (th.vy < 0) { if (th.vy < -1) sfx(L, game, 'ball-bounce', th.p, 0, th.q, { vol: Math.min(0.7, -th.vy * 0.12) }); th.vy = -th.vy * 0.5; th.vp *= th.bounces ? 0.5 : 0.35; th.vq *= th.bounces ? 0.5 : 0.35; th.bounces++; }
      }
      // the stands' fronts and the walls send it back
      if (th.p < pc - SF + 0.3 || th.p > pc + SF - 0.3) { th.p = Math.max(pc - SF + 0.3, Math.min(pc + SF - 0.3, th.p)); th.vp = -th.vp * 0.4; }
      if (th.q < qF + 0.3 || th.q > D - 0.5) { th.q = Math.max(qF + 0.3, Math.min(D - 0.5, th.q)); th.vq = -th.vq * 0.4; }
    };
    const drawTrail = (th) => {
      const pts = th.pts; if (pts.length < 2) return null;
      return mover(L, [pts[0][0], pts[0][1], pts[0][2]], (G, Hh) => { G.mat('paint', TRAIL[th.k], { rough: 0.2 }); for (const v of pts) Hh.box(v[0] - 0.05, v[1] - 0.05, v[2] - 0.05, v[0] + 0.05, v[1] + 0.05, v[2] + 0.05); }, { radius: 12, far: 80 });
    };
    const say = (gm, text, dur) => { if (gm.ui && gm.ui.subtitle) gm.ui.subtitle(firstOf(coach), text, dur || 2.6); };
    const crowd = open && (mode === 'match' || mode === 'training' || mode === 'school');
    const endThrow = (gm, th) => {
      if (ball) ball.hide(true);
      const m = drawTrail(th); if (m) trails.push(m);
      bump(gm, th.inn ? keyIn : keyOut); drawBoard();
      say(gm, throwCall(th.k, th.aimed, th.aimed ? th.off : Math.round(Math.abs(th.miss) * 100), seed + nRally));
      if (crowd && th.inn && th.k > 0) sfx(L, gm, 'cheer', pHeavy + ss * 1.4, 1.5, (qA + qB) / 2, { vol: 0.5 });
      if (crowd && !th.inn && th.k === 2) sfx(L, gm, 'laugh', pAnti - ss * 1.4, 1.5, (qA + qB) / 2, { vol: 0.35 });
    };
    const endRally = (gm, rl) => {
      nRally++; bump(gm, 'kw.spin.rallies');
      custom(gm, 'Spinball');
      const ins = rl.list.filter((th) => th.inn).length;
      const line = ins === 3 ? (rl.list[2].inn ? RALLY_END[2] : RALLY_END[0]) : rl.list[1].inn ? RALLY_END[1] : RALLY_END[3];
      if (!rl.aimed) found(gm, 'heavy-side');
      if (crowd && ins === 3) sfx(L, gm, 'applause', pHeavy + ss * 1.4, 1.5, (qA + qB) / 2, { vol: 0.5 });
      tell(gm, home, [line, throwLines(dk.V, u, dk.g, dT)[1], rl.aimed ? 'In: ' + tally(gm, keyIn) + '. Out: ' + tally(gm, keyOut) + '. The slate keeps count.' : pick(seed, 20 + nRally, AIM_OFF)]);
    };
    s.every((dt, gm) => {
      if (!rally || !ball) return;
      const st = Math.min(dt, 0.05); rally.t += st;
      const th = rally.list[rally.i];
      if (!th.live) {
        if (rally.t < 0.7) return;
        th.live = true; ball.hide(false); ball.to(th.p, th.y, th.q); sfx(L, gm, 'ball-throw', th.p, REL, th.q, { vol: 0.6 });
        return;
      }
      for (let n = 0; n < 4; n++) step(th, st / 4);
      if (!th.crossed || th.t < dT / u + 0.35) { if (!th.pts.length || th.t - th.pts[th.pts.length - 1][3] > 0.045) th.pts.push([th.p, th.y, th.q, th.t]); }
      ball.to(th.p, th.y, th.q);
      if (th.t > 2.1) { endThrow(gm, th); rally.i++; rally.t = 0; if (rally.i >= rally.list.length) { const rl = rally; rally = null; endRally(gm, rl); } }
    });
    const startRally = (gm) => {
      if (rally) return;
      if (!open) { toast(gm, pick(seed + nRally, 21, BALLS_SHUT)); return; }
      for (const m of trails) m.hide(true); trails = [];
      const aimed = nRally % 2 === 1;
      rally = { i: 0, t: 0, aimed, list: [0, 1, 2].map((k) => throwOf(k, aimed)) };
      say(gm, aimed ? 'Same three. Aimed off this time.' : 'Three throws: along the axis, spinward, anti. Watch the near hoop.', 3.2);
    };
    T0.lap('rally');

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    act(bkP, 0.9, bkQ, 1.6, () => (rally ? 'Watch the near hoop' : !open ? 'Look at the ball basket' : nRally % 2 ? 'Another rally, aimed off this time' : 'Start a rally: three throws at the hoop'), (gm) => startRally(gm));
    act(pc + 3.34, 1.6, qF - 0.6, 1.6, 'Read the rule board', (gm) => { custom(gm, 'Spinball'); return tell(gm, 'The rule board', [RULE[0] + '. ' + RULE[1] + ' ' + RULE[2], throwLines(dk.V, u, dk.g, dT)[1]]); });
    act(pHeavy + ss * stDepth / 2, 1.0, qA + 0.1, 1.6, 'Read the plate on the heavy stand', (gm) => { custom(gm, 'The heavy stand'); found(gm, 'heavy-side'); return tell(gm, 'The stands', [STANDS[0] + ' · ' + STANDS[1] + ' · ' + STANDS[2] + ' ' + STANDS[3], 'The heavy stand is the spinward one, where a ball thrown across the pitch sinks. Here it weighs ' + hv.toFixed(2) + ' of itself going that way. The home side sits where the ball falls; the ' + home + ' scarves are on its rail.']); });
    act(tblHi ? W - 0.9 : 0.9, 1.5, qF / 2 + 0.1, 1.7, rg === 'common' ? 'Read the fixtures' : 'Read the league table', (gm) => tell(gm, sl[0], sl[1].slice(0, 6)));
    act(pc - ss * 6, 1.4, qH + 3.2, 1.7, 'Speak to the coach', (gm) => {
      if (!open) return tell(gm, 'The spinball hall', [pick(seed, 5, CLOSED)]);
      return tell(gm, firstOf(coach), [pick(seed, 6 + nRally, COACH[rg]), throwLines(dk.V, u, dk.g, dT)[0]]);
    });
    act(kitAt[0], 1.2, kitAt[1], 1.7, 'Look in the kit room', (gm) => tell(gm, 'The kit room', [KIT[0], pick(seed, 8, KIT.slice(1))]));
    act(as.rows[0].p, 1.0, qA + 1.3, 1.5, 'Sit by the old men', (gm) => toast(gm, pick(seed, 9, OLD_MEN)));
    act(pc + ss * 5.4, 1.2, qF + 0.5, 1.4, 'Stand at the end with the neutrals', (gm) => { custom(gm, 'The heavy stand'); toast(gm, pick(seed, 10, NEUTRAL)); });
    act(pS, 1.6, D - 1.4, 2.0, 'Read the scoring slate', (gm) => toast(gm, 'The scoring slate, 4 m of it: IN under the green mark, ' + tally(gm, keyIn) + '; OUT under the red, ' + tally(gm, keyOut) + '. Rallies thrown in Kittiwake this visit: ' + tally(gm, 'kw.spin.rallies') + '.'));
    if (!open) act(pc, 1.0, (qA + qB) / 2, 3.0, 'Look round the hall', (gm) => toast(gm, pick(seed, 11, CLOSED)));
    if (rg === 'shed') act(pc - ss * 8, 1.0, qF - 1.6, 1.4, 'Look at the tea trolley', (gm) => { custom(gm, 'Lids'); toast(gm, open ? pick(seed, 12, TEA) : 'The trolley is chained to the rail and the urn is cold. Tea at the change, says a card, and not before.'); });

    L.loop(open ? (mode === 'school' ? 'kids' : 'murmur') : 'air', pc, 2, D / 2, { vol: open ? (mode === 'match' ? 0.4 : 0.22) : 0.06, radius: 34 });
    L.s.zoneBox({ id: lot.id, place: 'kittiwake-spinhall', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: nm[0].charAt(0) + nm[0].slice(1).toLowerCase(), sub: info.name + ' · ' + home + ' · ' + (open ? (mode === 'match' ? 'match tonight v ' + away : mode === 'school' ? 'schools' : mode === 'training' ? 'training' : 'open') : 'shut'), ambience: open ? 'hall' : 'quiet', reverb: 'arcade', cell: info.key, headroom: H - 0.4, env: { autoMax: 1.5, autoKey: 0.15 } });
  } finally { T0.done(); }
});

export const place = { id: 'kittiwake-lots-special-spinhall', name: 'Kittiwake: the spinball hall', order: 2, always: true, build() {} };
