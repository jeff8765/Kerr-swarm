// special.cordhall: the block's swing room (content/drums/kittiwake.md, section 5). Seven metres inside. Two lanes
// along the axis, each of eight harnesses on cords of 4.0 to 5.0 m from hooks at 6.8 m over a net tied off at 0.8 m;
// one crosswise lane of four cords along the back wall; a teacher's box at the head of each lane; benches with shoes
// under them in pairs; the slate. The harnesses swing at the true period of the deck the block is on, T = 2 pi
// sqrt(L / g), so a cord hall on deck 300 is visibly slower than one on deck 20. The player may take a cord.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { KW, LININGS, pick, someone, firstOf, regionOf, deckOf, lookNow, within, hourOf, found, custom, tally, bump, sfx, mover, shellFront, windows, rightSign, digitBars } from './lots_special_kit.js';
import { harnessFlyer, laneNet, teacherBox, shoePair, coil } from './lots_special_cordhall_parts.js';
import { CORD_NAMES, slateLines, slateRead, SHUT, rideLines, BENCH, LOST, CROSS, crossMore, TEACH, EVENING, SHUTNIGHT, DOOR } from './lots_special_cordhall_words.js';

const HOOK = 6.8, NETY = 0.8, H = 7.0;
const SKINS = ['#f1d3bd', '#e0b394', '#c98f6a', '#a8754f', '#8a5a3a', '#6b4430', '#4a2e20'];
const HAIR = ['#1a1410', '#2a1c14', '#4a3020', '#6b4a2a', '#a07040', '#c8a070', '#3a2a24'];

registerLot('special.cordhall', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'cordhall ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), dk = deckOf(info), look = lookNow(seed + info.style);
    const rg = CORD_NAMES[reg] ? reg : 'common';
    const Lc = Math.round((4.0 + r.f(0, 1.0)) * 10) / 10, Tp = 2 * Math.PI * Math.sqrt(Lc / dk.g), yb = HOOK - Lc;
    const h = hourOf(game), dayName = game.clock && game.clock.dayName ? game.clock.dayName() : 'Friday';
    const open = reg === 'shed' ? (within(h, 3.5, 23) && !within(h, 5.5, 8.5)) : within(h, 7.5, 21.5);
    const classTime = open && within(h, 8.5, 16.5) && dayName !== 'Sunday';
    const evening = open && !classTime;
    const lining = reg === 'loft' ? KW.kingfisher : reg === 'shed' ? KW.robin : reg === 'league' ? KW.greenfinch : LININGS[seed % 4];
    const felt = reg === 'loft' ? [KW.kingfisher, KW.pale, KW.jay] : reg === 'shed' ? [KW.robin, KW.mist, KW.slate] : reg === 'league' ? [KW.greenfinch, KW.goldfinch, KW.pale] : [lining, KW.pale, KW.goldfinch];
    const wall = mixHex(look.pal.wall, KW.pale, 0.5), dado = { h: 1.15, mat: 'panel', tint: reg === 'shed' ? KW.slate : shadeHex(look.pal.dado, 0.95) };
    const teacher = someone(r), shutB = r.chance(rg === 'common' ? 0.5 : rg === 'loft' ? 0.2 : 0.35);
    // the plan: two axial lanes either side of the middle, the crosswise lane along the back wall
    const sep = W >= 48 ? 5.2 : 4.3, pA = W / 2 - sep, pB = W / 2 + sep, qa = 7.2, qb = D - 8.2;
    const hooksQ = []; for (let k = 0; k < 8; k++) hooksQ.push(qa + 0.9 + (qb - qa - 1.8) * k / 7);
    const qx = D - 3.5, xs = Math.min(6, (W - 14) / 4), hooksP = []; for (let k = 0; k < 4; k++) hooksP.push(W / 2 + (k - 1.5) * xs);
    const xp0 = hooksP[0] - 3.2, xp1 = hooksP[3] + 3.2;
    const nm = pick(seed, 1, CORD_NAMES[rg]);

    // ---------------- the shell ----------------
    T0.lap('shell');
    const door = [W / 2 - 1.6, 3.2, 2.6];
    const wins = windows(1.2, W / 2 - 3.0, 1.6, 1.2).concat(windows(W / 2 + 3.0, W - 1.2, 1.6, 1.2));
    const fin = Object.assign({}, look.fin, { tint: mixHex(look.fin.tint, KW.mist, 0.35) });
    const sh = await shellFront(L, lot, { H, floor: ['planks', KW.ash], ceil: ['panel', KW.under], wall, dado, door, wins, fin, frame: KW.wingtip, doorTint: lining,
      fascia: { kind: 'fascia', text: nm[0], sub: nm[1], palette: [KW.wingtip, KW.under, lining] }, fasciaW: 3.8 }, T);
    const clip = sh.clip;
    await T();
    // felt hung on the upper walls (the room is hung in felt so a teacher can be heard), in the region's colours
    s.deco(() => {
      const panel = (along, c, a0, a1, dir) => {
        const n = Math.max(2, Math.round((a1 - a0) / 2.4));
        for (let i = 0; i < n; i++) {
          const u0 = a0 + (a1 - a0) * i / n + 0.12, u1 = a0 + (a1 - a0) * (i + 1) / n - 0.12; g.mat('felt', felt[(i + seed) % felt.length]);
          if (along === 'p') L.box(u0, 3.4, c, u1, 6.4, c + dir * 0.05, { bevel: 0.02 }); else L.box(c, 3.4, u0, c + dir * 0.05, 6.4, u1, { bevel: 0.02 });
        }
      };
      panel('q', 0.16, 1.0, D - 1.0, 1); panel('q', W - 0.16, 1.0, D - 1.0, -1); panel('p', D - 0.16, 1.0, W - 1.0, -1);
    });
    await T();
    // the roof: beams across every four metres, a rail along each lane hung from them at the hooks' height
    s.structure(() => {
      g.mat('panel', KW.wingtip, { rough: -0.1 });
      for (let q = 2.0; q < D - 0.5; q += 4.0) L.box(0.1, H - 0.38, q - 0.14, W - 0.1, H, q + 0.14);
      for (const p of [pA, pB]) { L.box(p - 0.09, HOOK + 0.02, qa - 0.4, p + 0.09, HOOK + 0.22, qb + 0.4); for (let q = 2.0; q < D; q += 4.0) if (q > qa - 0.4 && q < qb + 0.4) L.box(p - 0.03, HOOK + 0.2, q - 0.03, p + 0.03, H - 0.38, q + 0.03); }
      L.box(xp0 - 0.4, HOOK + 0.02, qx - 0.09, xp1 + 0.4, HOOK + 0.22, qx + 0.09);
      // the strip lamps hang on rods from the beams, low enough to light the lanes and not the roof
      for (const p of [pA, pB]) for (let q = 2.0; q < D; q += 4.0) if (q > qa - 0.2 && q < qb + 0.2) L.box(p + 1.18, H - 1.45, q - 0.02, p + 1.22, H - 0.38, q + 0.02);
      for (let p = xp0 + 1.0; p < xp1; p += 4.0) L.box(p - 0.02, H - 1.45, qx - 1.32, p + 0.02, H - 0.38, qx - 1.28);
      g.mat('paint', KW.red); for (const p of [pA, pB]) L.box(p - 0.095, HOOK + 0.06, qa - 0.41, p + 0.095, HOOK + 0.12, qa - 0.2);
    });
    await T();
    // banners of lining cloth from the beams over both sides: the classes' colours, one strip a class
    s.deco(() => {
      let k = 0;
      for (let q = 6.0; q < D - 5.5; q += 4.0) for (const side of [0, 1]) {
        const p0 = side ? pB + 3.2 : 1.6, p1 = side ? W - 1.6 : pA - 3.2;
        for (let j = 0; j < 2; j++, k++) {
          const p = p0 + (p1 - p0) * (j + 0.5) / 2 + ((k * 7) % 3 - 1) * 0.4, col = LININGS[(seed + k * 5) % LININGS.length], len = 1.6 + ((k * 3 + seed) % 4) * 0.35;
          g.mat('weave', col, { sway: 0.35 }); L.sheet([p - 0.45, H - 0.4, q + 0.16], [p + 0.45, H - 0.4, q + 0.16], [p + 0.45, H - 0.4 - len, q + 0.17], [p - 0.45, H - 0.4 - len, q + 0.17], { nu: 2, nv: 3, ripple: 0.03 });
          g.mat('weave', KW.slate); L.sheet([p - 0.45, H - 0.4 - len, q + 0.17], [p + 0.45, H - 0.4 - len, q + 0.17], [p + 0.45, H - 0.62 - len, q + 0.17], [p - 0.45, H - 0.62 - len, q + 0.17], { nu: 1, nv: 1 });
        }
      }
    });
    // the lane numbers, painted large on the floor at the head of each lane, read from the door
    {
      const rs = rightSign(L);
      s.structure(() => {
        g.mat('paint', KW.under);
        [[pA, 1], [pB, 2], [xp0 - 1.5, 3]].forEach(([pc, n], i) => {
          const q0 = i < 2 ? qa - 0.4 : qx - 2.6, sz = 0.55;
          for (const b of digitBars(n, 0.22)) { const u0 = (b[0] - 0.5) * sz * rs, u1 = (b[2] - 0.5) * sz * rs; L.box(pc + Math.min(u0, u1), 0, q0 + b[1] * sz, pc + Math.max(u0, u1), 0.006, q0 + b[3] * sz, { faces: 'Y' }); }
        });
      });
    }
    // low frames for the youngest on the side mats: two A-frames each side, a short cord and a seat, not moving
    for (const pm of [(1.5 + pA - 2.2) / 2, (pB + 2.2 + W - 1.5) / 2]) {
      const qf = D - 11.5;
      s.furniture(() => {
        g.mat('cast', KW.wingtip, { rough: -0.2 });
        for (const dp of [-1.3, 1.3]) { L.tube([[pm + dp, 0, qf - 0.9], [pm + dp, 2.3, qf]], 0.035, { segs: 6 }); L.tube([[pm + dp, 0, qf + 0.9], [pm + dp, 2.3, qf]], 0.035, { segs: 6 }); }
        L.tube([[pm - 1.4, 2.3, qf], [pm + 1.4, 2.3, qf]], 0.04, { segs: 6 });
        g.mat('weave', KW.cord); for (const dp of [-0.5, 0.5]) L.tube([[pm + dp, 2.28, qf], [pm + dp, 0.55, qf]], 0.012, { segs: 4 });
        g.mat('weave', KW.red); for (const dp of [-0.5, 0.5]) L.box(pm + dp - 0.2, 0.45, qf - 0.18, pm + dp + 0.2, 0.55, qf + 0.18, { bevel: 0.02 });
        g.mat('felt', felt[0]); L.box(pm - 1.8, 0, qf - 1.4, pm + 1.8, 0.05, qf + 1.4, { bevel: 0.02 });
      });
      L.solid(pm - 1.45, 0, qf - 0.95, pm + 1.45, 2.4, qf + 0.95);
      for (const dp of [-0.5, 0.5]) L.spot('play', pm + dp, 0.05, qf + 1.2, Math.PI, { tags: ['cordhall', 'run'] });
    }
    await T();
    T0.lap('roof');

    // ---------------- the floor: lane lines, nets, teacher's boxes ----------------
    s.structure(() => {
      g.mat('paint', KW.red); for (const p of [pA, pB]) { L.box(p - 1.75, 0, qa - 0.6, p - 1.68, 0.004, qb + 0.6, { faces: 'Y' }); L.box(p + 1.68, 0, qa - 0.6, p + 1.75, 0.004, qb + 0.6, { faces: 'Y' }); }
      g.mat('paint', lining); L.box(W / 2 - 0.9, 0, 1.0, W / 2 + 0.9, 0.004, qb, { faces: 'Y' });
      g.mat('rush', shadeHex(KW.ash, 0.8)); L.box(W / 2 - 1.8, 0, 0.5, W / 2 + 1.8, 0.008, 2.6, { faces: 'Y' });
    });
    laneNet(L, pA - 1.5, qa - 0.6, pA + 1.5, qb + 0.6, NETY, {});
    await T();
    laneNet(L, pB - 1.5, qa - 0.6, pB + 1.5, qb + 0.6, NETY, {});
    await T();
    laneNet(L, xp0, qx - 1.6, xp1, qx + 1.4, NETY, {});
    await T();
    teacherBox(L, pA, qa - 2.2, 2.2, 2.0, 1.3, lining, 1); teacherBox(L, pB, qa - 2.2, 2.2, 2.0, 1.3, lining, 1);
    teacherBox(L, xp0 - 1.5, qx, 1.8, 2.2, 1.1, lining, 1);
    await T();
    T0.lap('nets');

    // ---------------- the harnesses: who is in them, and the movers that swing them ----------------
    // lane 0 and 1 run along the axis (swing along q); lane 2 is crosswise (swings along p)
    const lanes = [
      { id: 0, along: 'q', hooks: hooksQ.map((q) => [pA, q]), shut: false, amp: 0, target: 0, phase: r.f(0, 6), m: [] },
      { id: 1, along: 'q', hooks: hooksQ.map((q) => [pB, q]), shut: shutB, amp: 0, target: 0, phase: r.f(0, 6), m: [] },
      { id: 2, along: 'p', hooks: hooksP.map((p) => [p, qx]), shut: false, amp: 0, target: 0, phase: r.f(0, 6), m: [] },
    ];
    const nIn = (lane) => !open || lane.shut ? 0 : classTime ? (lane.id === 2 ? r.i(1, 3) : r.i(5, 8)) : (lane.id === 0 ? r.i(1, 4) : lane.id === 2 ? r.i(0, 1) : r.i(0, 2));
    const RIDE_LANE = [0, 2], rideSlot = { 0: 7, 2: 3 };
    for (const lane of lanes) {
      const n = nIn(lane), who = []; for (let k = 0; k < lane.hooks.length; k++) who.push(false);
      // fill from the head of the lane, leaving the player's slot empty
      let put = 0; for (let k = 0; k < lane.hooks.length && put < n; k++) { if (RIDE_LANE.indexOf(lane.id) >= 0 && k === rideSlot[lane.id]) continue; who[k] = true; put++; }
      lane.target = !open || lane.shut ? 0 : classTime ? 0.32 : 0.12;
      lane.together = classTime;
      for (let k = 0; k < lane.hooks.length; k++) {
        const hk = lane.hooks[k];
        if (!open || lane.shut) {
          // tied up: the harness hauled to the rail, drawn once, not moving
          s.detail(() => { g.mat('weave', KW.cord); L.tube([[hk[0], HOOK, hk[1]], [hk[0], HOOK - 0.7, hk[1]]], 0.014, { segs: 4 }); g.mat('weave', KW.red); L.box(hk[0] - 0.14, HOOK - 0.95, hk[1] - 0.06, hk[0] + 0.14, HOOK - 0.7, hk[1] + 0.06); });
          lane.m.push(null); continue;
        }
        const big = evening && who[k], kid = who[k];
        const o = { along: lane.along, sgn: 1, k: big ? 1.28 : r.f(0.82, 1.0), lining: LININGS[(seed + k * 3 + lane.id) % LININGS.length], top: [KW.slate, KW.mist, KW.charcoal, '#8a949e'][r.i(0, 3)], skin: SKINS[r.i(0, SKINS.length - 1)], hair: HAIR[r.i(0, HAIR.length - 1)], legs: [KW.charcoal, KW.slate, '#3a4250', KW.fawn][r.i(0, 3)], empty: !kid };
        const m = mover(L, [hk[0], HOOK, hk[1]], (G, Hh) => harnessFlyer(Hh, hk[0], yb, hk[1], HOOK, o), { radius: Lc + 1.2, cy: -Lc / 2, far: 60 });
        lane.m.push(m ? { m, ph: lane.together ? 0 : r.f(0, 6.28), kid } : null);
      }
      await T();
    }
    T0.lap('harnesses');

    // ---------------- the walls' furniture: benches, shoes, the harness rack, the splicing bench, mats ----------------
    const sideL = [0.5, pA - 2.2], sideR = [pB + 2.2, W - 0.5];
    // waiting benches along both side walls, shoes in pairs under them
    const benchQ = []; for (let q = 6.0; q < D - 7.0; q += 3.4) benchQ.push(q);
    for (const side of [0, 1]) {
      const p = side ? W - 0.75 : 0.75, a = side ? -Math.PI / 2 : Math.PI / 2;
      for (const q of benchQ) {
        L.prop('bench', p, 0, q, a, { w: 2.4, back: true, wood: KW.ash, metal: KW.wingtip }, { noSpots: true });
        for (const dq of [-0.8, 0, 0.8]) { L.spot('sit', p + (side ? -0.05 : 0.05), 0.46, q + dq, a, { tags: ['cordhall', side ? 'wait' : 'parent'] }); }
      }
      await T();
      s.detail(() => { for (const q of benchQ) for (const dq of [-0.75, -0.25, 0.3, 0.8]) if (r.chance(0.7)) shoePair(L, p + (side ? -0.1 : 0.1), q + dq, a + r.f(-0.3, 0.3), LININGS[r.i(0, LININGS.length - 1)], KW.charcoal); });
    }
    await T();
    // the harness rack and the coat rail by the door, the lost shelf, the board by the door
    s.furniture(() => {
      g.mat('wood', KW.ash); L.box(0.2, 1.6, 1.4, 0.32, 1.7, 4.6, { bevel: 0.01 }); L.box(W - 0.32, 1.6, 1.4, W - 0.2, 1.7, 4.6, { bevel: 0.01 });
      g.mat('cast', KW.wingtip); for (let q = 1.6; q < 4.5; q += 0.36) { L.box(0.3, 1.64, q - 0.015, 0.46, 1.67, q + 0.015); L.box(W - 0.46, 1.64, q - 0.015, W - 0.3, 1.67, q + 0.015); }
    });
    s.detail(() => {
      for (let q = 1.6; q < 4.5; q += 0.36) {
        g.mat('weave', r.chance(0.5) ? KW.red : KW.cord); L.box(0.4, 1.05, q - 0.05, 0.46, 1.64, q + 0.05);
        g.mat('weave', [KW.slate, KW.charcoal, KW.mist][r.i(0, 2)]); L.box(W - 0.5, 0.9 + r.f(0, 0.2), q - 0.13, W - 0.36, 1.64, q + 0.13, { bevel: 0.03 });
        g.mat('weave', LININGS[r.i(0, LININGS.length - 1)]); L.box(W - 0.51, 0.95, q - 0.12, W - 0.5, 1.5, q + 0.12);
      }
    });
    await T();
    // the lost shelf (right of the door), the board by the door (left), as plain furniture with papers
    const lostP = W / 2 + 3.4, boardP = W / 2 - 3.4;
    L.prop('shelving', lostP, 0, 0.55, 0, { w: 1.6, h: 1.5, d: 0.34, shelves: 3, wood: KW.ash }, {});
    s.detail(() => {
      for (let k = 0; k < 6; k++) { const pp = lostP - 0.6 + (k % 3) * 0.6, y = 0.09 + Math.floor(k / 3) * 0.47; g.mat(k % 2 ? 'weave' : 'cane', LININGS[(k + seed) % LININGS.length]); L.box(pp - 0.12, y + 0.025, 0.45, pp + 0.12, y + 0.025 + 0.06 + (k % 3) * 0.03, 0.66, { bevel: 0.02 }); }
      g.mat('wood', KW.wingtip); L.box(boardP - 0.9, 1.0, 0.36, boardP + 0.9, 2.2, 0.4);
      g.mat('felt', KW.mist); L.box(boardP - 0.85, 1.05, 0.4, boardP + 0.85, 2.15, 0.41, { faces: 'Q' });
      for (let k = 0; k < 7; k++) { g.mat('paper', [KW.under, '#f3ecd8', KW.goldfinch, '#e8eef4'][k % 4]); const pp = boardP - 0.7 + (k % 4) * 0.45 + r.f(-0.05, 0.05), y = 1.15 + Math.floor(k / 4) * 0.5 + r.f(0, 0.08); L.box(pp - 0.16, y, 0.41, pp + 0.16, y + 0.38, 0.418, { faces: 'Q' }); }
    });
    await T();
    T0.lap('walls');

    // ---------------- the left side: warm-up mats and the slate; the right: the splicing bench ----------------
    const lm = (sideL[0] + sideL[1]) / 2, rmP = (sideR[0] + sideR[1]) / 2;
    s.structure(() => {
      for (let k = 0; k < 3; k++) { const q = 9 + k * 3.0; if (q > D - 9) break; g.mat('felt', felt[k % felt.length]); L.box(lm - 1.6, 0, q - 1.1, lm + 1.6, 0.05, q + 1.1, { bevel: 0.02 }); }
    });
    for (let k = 0; k < 3; k++) { const q = 9 + k * 3.0; if (q > D - 9) break; for (const dp of [-0.8, 0.8]) L.spot('play', lm + dp, 0.05, q + r.f(-0.4, 0.4), r.f(0, 6.28), { tags: ['cordhall', k % 2 ? 'floor' : 'spin'] }); }
    // the splicing bench: a long table, cords laid out, coils, a stool, fids on a board
    const sbQ = D - 9.5;
    L.prop('table', rmP, 0, sbQ, 0, { w: 3.0, d: 0.8, h: 0.8, wood: KW.ash, legs: 'trestle' }, {});
    s.detail(() => {
      g.mat('weave', KW.cord); L.tube([[rmP - 1.4, 0.82, sbQ - 0.1], [rmP, 0.83, sbQ + 0.05], [rmP + 1.4, 0.82, sbQ - 0.05]], 0.012, { segs: 4 });
      coil(L, rmP + 0.9, 0.8, sbQ + 0.15, 0.16); coil(L, rmP - 2.0, 0, sbQ + 0.5, 0.32); coil(L, rmP - 2.0, 0.12, sbQ + 0.5, 0.26, KW.red);
      g.mat('wood', shadeHex(KW.ash, 0.75)); for (let k = 0; k < 5; k++) { const pp = rmP - 0.8 + k * 0.18; L.tube([[pp, 0.82, sbQ + 0.2], [pp + 0.03, 0.82, sbQ + 0.36]], [0.012, 0.002], { segs: 5 }); }
    });
    L.prop('stool', rmP, 0, sbQ + 0.8, 0, { wood: KW.ash }, { noSpots: true });
    L.spot('work', rmP, 0, sbQ + 0.8, Math.PI, { tags: ['cordhall', 'mend'] });
    await T();
    // the slate on the left wall, the crosswise plate on its box, the turn tally under the slate
    const sl = slateLines(Lc, Tp, dk.deck);
    L.sign({ kind: 'chalk', title: 'THE CORDS', lines: sl }, 0.24, 2.3, 8.0, [1, 0], { w: 2.6, h: 1.5 });
    L.sign({ kind: 'plate', text: 'CROSSWISE', lines: ['4 in 100 more going spinward', 'nobody can feel that'] }, xp0 - 1.5, 2.25, qx - 1.12, [0, -1], { w: 0.7, h: 0.26 });
    s.structure(() => { g.mat('slate', KW.charcoal); L.box(0.18, 1.0, 9.6, 0.24, 1.45, 11.2); g.mat('wood', KW.ash); L.box(0.18, 0.97, 9.55, 0.27, 1.0, 11.25); });
    let strokes = null;
    const drawTally = () => {
      if (strokes) strokes.hide(true);
      const n = Math.min(40, tally(game, 'kw.cord.' + info.key));
      strokes = n ? mover(L, [0.25, 1.22, 10.4], (G, Hh) => { G.mat('plain', KW.chalk, { rough: 0.4 }); for (let k = 0; k < n; k++) { const grp = Math.floor(k / 5), i = k % 5, q0 = 9.75 + grp * 0.28; if (q0 > 11.0) break; if (i < 4) Hh.box(0.245, 1.07, q0 + i * 0.045, 0.25, 1.38, q0 + i * 0.045 + 0.012); else Hh.tube([[0.25, 1.1, q0 - 0.02], [0.25, 1.35, q0 + 0.2]], 0.006, { segs: 3 }); } }, { radius: 1 }) : null;
    };
    drawTally();
    await T();
    T0.lap('slate');

    // ---------------- light: strips along the lane rails, pendants over the sides, the door ----------------
    const pw = open ? 1 : 0.25;
    for (const p of [pA, pB]) L.lamp('strip', p + 1.2, H - 1.5, qa, { to: [p + 1.2, H - 1.5, qb], K: 4000, power: 1.3 * pw * (p === pB && shutB ? 0.4 : 1), clip, range: 9 });
    L.lamp('strip', xp0, H - 1.5, qx - 1.3, { to: [xp1, H - 1.5, qx - 1.3], K: 4000, power: 1.2 * pw, clip, range: 8 });
    for (const pp of [lm, rmP]) for (const q of [D * 0.32, D * 0.68]) L.lamp('globe', pp, H, q, { drop: 2.6, K: 3400, power: 1.8 * pw, clip, range: 10 });
    L.lamp('globe', W / 2, H, 2.2, { drop: 3.4, K: 3000, power: 1.2, clip, range: 7 });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#eef3fa', ground: KW.ash, power: open ? 0.42 : 0.12 });
    await T();
    T0.lap('light');

    // ---------------- people: a teacher on each open box, parents, a splicer, children on the mats ----------------
    if (open) {
      L.spot('stand', pA, 1.3, qa - 2.0, 0, { tags: ['cordhall', 'teach'] });
      if (!shutB) L.spot('stand', pB, 1.3, qa - 2.0, 0, { tags: ['cordhall', 'teach'] });
      else L.spot('work', pB + 1.9, 0, (qa + qb) / 2, -Math.PI / 2, { tags: ['cordhall', 'mend'] });
      for (let k = 0; k < 3; k++) L.spot('chat', W / 2 - 2.6 + k * 0.7, 0, 4.2 + (k % 2) * 0.6, k === 1 ? Math.PI : 0.4 * (k - 1), { tags: ['cordhall'] });
      L.spot('stand', xp0 - 1.5, 1.1, qx, Math.PI / 2, { tags: ['cordhall', 'teach'] });
      for (const p of [pA - 2.3, pB + 2.3]) L.spot('stand', p, 0, (qa + qb) / 2 + r.f(-3, 3), p < W / 2 ? Math.PI / 2 : -Math.PI / 2, { tags: ['cordhall', 'watch'] });
    }
    // walkways: in at the door, up the middle between the lanes, round the heads of the lanes, along both sides
    {
      const mq = Math.min(qb, qx - 2.4);
      L.path([[W / 2, -0.7], [W / 2, 1.2], [W / 2, 4.0], [W / 2, mq]], { width: 1.4 });
      L.path([[sideL[0] + 1.6, 4.0], [W / 2, 4.0], [sideR[1] - 1.6, 4.0]], { width: 1.3 });
      L.path([[sideL[0] + 1.6, 4.0], [sideL[0] + 1.6, mq], [W / 2, mq], [sideR[1] - 1.6, mq], [sideR[1] - 1.6, 4.0]], { width: 1.2 });
    }

    // ---------------- the swing: every harness of a lane at the lane's amplitude, at this deck's period ----------------
    let t = 0, ride = null, count = null, lastHalf = 0;
    const w = 2 * Math.PI / Tp;
    const bobOf = (lane, k, th) => { const hk = lane.hooks[k]; const d = Lc * Math.sin(th); return lane.along === 'q' ? [hk[0], HOOK - Lc * Math.cos(th), hk[1] + d] : [hk[0] + d, HOOK - Lc * Math.cos(th), hk[1]]; };
    s.every((dt, gm) => {
      t += dt;
      for (const lane of lanes) {
        let tgt = lane.target;
        if (count && count.lane === lane.id) tgt = count.t < count.dur ? 0.52 : lane.target;
        lane.amp += (tgt - lane.amp) * Math.min(1, dt * 0.6);
        for (let k = 0; k < lane.m.length; k++) {
          const e = lane.m[k]; if (!e) continue;
          let th = lane.amp * (e.kid ? 1 : 0.5) * Math.sin(w * t + lane.phase + e.ph);
          if (ride && ride.lane === lane.id && ride.k === k) th = ride.amp * Math.sin(w * ride.t);
          e.m.swing(lane.along, th);
        }
      }
      // the teacher's count, two words a swing
      if (count) {
        count.t += dt;
        const half = Math.floor(count.t / (Tp / 2));
        if (half !== lastHalf && count.t < count.dur) { lastHalf = half; if (gm.ui && gm.ui.subtitle) gm.ui.subtitle(firstOf(teacher), half % 2 ? 'And back.' : (half === 0 ? 'Over.' : ['Over.', 'Over, again.', 'Over. Arms wide.', 'Over.'][half % 4]), 1.6); if (half % 2 === 0) sfx(L, gm, 'whoosh', count.lane === 2 ? W / 2 : count.lane === 0 ? pA : pB, yb, count.lane === 2 ? qx : (qa + qb) / 2, { vol: 0.18 }); }
        if (count.t > count.dur + 4) count = null;
      }
      // the player's turn: up over one swing, three at full, down over one
      if (ride) {
        ride.t += dt;
        const n = ride.t / Tp; ride.amp = 0.5 * Math.min(1, n, Math.max(0, 5 - n));
        const lane = lanes[ride.lane], th = ride.amp * Math.sin(w * ride.t), b = bobOf(lane, ride.k, th), c = L.P(b[0], b[2]);
        ride.seat.x = c[0]; ride.seat.z = c[1]; ride.seat.y = b[1] - 0.32;
        const hb = Math.floor(ride.t / (Tp / 2)); if (hb !== ride.half) { ride.half = hb; if (ride.amp > 0.3) sfx(L, gm, 'whoosh', b[0], b[1], b[2], { vol: 0.3 }); }
        if (n >= 5) endRide(gm, true);
      }
    });
    const endRide = (gm, done) => {
      const rd = ride; if (!rd) return; ride = null;
      const pl = gm.player; if (pl) { pl.stand(); pl.locked = false; }
      if (done) {
        const n = bump(gm, 'kw.cord.' + info.key); bump(gm, 'kw.cord.all'); drawTally();
        if (rd.lane === 2) found(gm, 'short-cords');
        toast(gm, pick(seed + n, 30 + rd.lane, rideLines(Tp, Lc, info.g, rd.lane === 2)));
      }
    };
    s.onDispose(() => { if (ride && game.player) { game.player.stand(); game.player.locked = false; ride = null; } });
    const startRide = (gm, laneId) => {
      const pl = gm.player; if (!pl || ride || pl.seat) return;
      const lane = lanes[laneId], k = rideSlot[laneId];
      if (!open || !lane.m[k]) { toast(gm, pick(seed, 41, SHUTNIGHT)); return; }
      const b = bobOf(lane, k, 0), c = L.P(b[0], b[2]);
      const face = lane.along === 'q' ? 0 : Math.PI / 2;
      const seat = { x: c[0], y: b[1] - 0.32, z: c[1], yaw: L.yaw(face), eye: 0.35, lot: lot.id };
      pl.sit(seat); pl.locked = true; pl.yaw = L.pyaw(face); pl.pitch = -0.42;
      ride = { lane: laneId, k, t: 0, amp: 0, seat, half: -1 };
      custom(gm, laneId === 2 ? 'Crosswise and lengthwise' : 'Big aunt');
      sfx(L, gm, 'clunk', b[0], b[1], b[2], { vol: 0.4 });
    };

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    act(0.9, 1.6, 8.0, 1.8, 'Read the slate', (gm) => tell(gm, 'The cord hall', slateRead(Lc, Tp, dk.deck, info.g).concat(shutB ? [pick(seed, 3, SHUT)] : [])));
    act(0.9, 1.2, 10.4, 1.3, 'Count the turns', (gm) => toast(gm, 'Chalk strokes under the slate, one for each turn a visitor has taken here: ' + tally(gm, 'kw.cord.' + info.key) + '. In Kittiwake this visit: ' + tally(gm, 'kw.cord.all') + '.'));
    {
      const k = rideSlot[0], hq = hooksQ[k];
      act(pA - 1.95, 1.2, hq, 1.6, () => (ride ? 'Over and back' : 'Take a cord in lane one'), (gm) => startRide(gm, 0));
      act(hooksP[3], 1.2, qx - 2.0, 1.7, () => (ride ? 'Over and back' : 'Take the crosswise cord'), (gm) => startRide(gm, 2));
    }
    act(xp0 - 1.5, 1.4, qx - 1.5, 1.4, 'Read the crosswise plate', (gm) => { found(gm, 'short-cords'); return tell(gm, 'The crosswise lane', [CROSS[0], crossMore(dk.V, Math.sqrt(2 * dk.g * Lc * (1 - Math.cos(Math.PI / 6))))]); });
    act(pA, 1.4, qa - 3.6, 1.7, 'Speak to the teacher', (gm) => {
      if (!open) return tell(gm, 'The cord hall', [pick(seed, 5, SHUTNIGHT)]);
      if (!classTime) { count = { lane: 0, t: 0, dur: Tp * 4 }; lastHalf = -1; return tell(gm, firstOf(teacher), [pick(seed, 6, EVENING)]); }
      count = { lane: 0, t: 0, dur: Tp * 4 }; lastHalf = -1;
      return tell(gm, firstOf(teacher), [pick(seed, 7, TEACH[rg]), 'The class swings over and back together, ' + Tp.toFixed(1) + ' seconds a swing, which is what a cord of ' + Lc.toFixed(1) + ' m takes at ' + info.g.toFixed(2) + ' of a g.']);
    });
    act(1.3, 1.0, benchQ[Math.min(1, benchQ.length - 1)], 1.6, 'Sit on the parents\' bench', (gm) => toast(gm, pick(seed, 8, BENCH)));
    act(lostP, 1.0, 1.2, 1.5, 'Look at the lost shelf', (gm) => { custom(gm, 'Shoes as the deposit'); toast(gm, pick(seed, 9, LOST)); });
    act(boardP, 1.5, 1.1, 1.5, 'Read the board by the door', (gm) => tell(gm, 'The board by the door', [pick(seed, 10, DOOR[rg]), pick(seed, 11, DOOR[rg].slice().reverse())]));
    act(rmP, 1.0, sbQ - 0.9, 1.6, 'Look at the splicing bench', (gm) => toast(gm, pick(seed, 12, [
      'A cord half spliced, the strands tucked three times each way. A tag on it: "Lane two, hook five. Tested to 300 kg. That is three big aunts."',
      'Fids in a row by size, a mallet, a tin of cord wax, and a book of every cord\'s date. The oldest in use is nine years old.',
      'Cords are retired at ten years whatever they look like. The retired ones go to the Walking Club, who use them for washing lines.',
      'A cord on the bench with a red tag: "Frayed at the hook. Not dangerous. Not coming back."',
    ])));

    L.loop(open && classTime ? 'kids' : 'air', W / 2, 2, D / 2, { vol: open ? 0.25 : 0.08, radius: 30 });
    L.s.zoneBox({ id: lot.id, place: 'kittiwake-cordhall', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: nm[0].charAt(0) + nm[0].slice(1).toLowerCase(), sub: info.name + ' · ' + Lc.toFixed(1) + ' m cords · ' + Tp.toFixed(1) + ' s over and back', ambience: open ? 'hall' : 'quiet', reverb: 'felt', cell: info.key, headroom: H - 0.4, env: { autoMax: 1.5, autoKey: 0.15 } });
  } finally { T0.done(); }
});

export const place = { id: 'kittiwake-lots-special-cordhall', name: 'Kittiwake: the cord hall', order: 2, always: true, build() {} };
