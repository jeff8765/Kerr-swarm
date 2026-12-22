// special.netloft: where the night net is mended (content/drums/kittiwake.md, section 5; Day-sleeper and Shed quarters
// in section 3). Seven metres inside, a deckplate floor. Long tables with a panel of net laid across them in folds; the
// drop frame, 5 m square, with a 72 kg bag on a hoist; splicing benches; the rota slate; the urn; day beds behind a
// curtain. The player starts the drop test: the hoist lifts the bag to h = v^2 / 2g for a speed of 6 to 7 m/s at the
// net on this deck, lets it go, and it falls with this deck's g (t = v / g); the net, laced to its rim with a stiffness
// of 5.2 kN/m, gives as far as the numbers say, the bag bounces and settles, and the result is chalked on the slate.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { KW, pick, someone, firstOf, regionOf, deckOf, lookNow, within, hourOf, found, custom, tally, bump, sfx, mover, shellFront, windows, f1, f2 } from './lots_special_kit.js';
import { testNet, inspectFrame, bales, panelMap, dropFrame, bag, rope, hook, netTable, airRail, dayBeds, curtain, spliceBench, urn } from './lots_special_netloft_parts.js';
import { NET_NAMES, plateLines, tagLines, tagShort, rotaLines, ROTA_MORE, curtainCard, KNOCK, NOBODY, URN, URN_COLD, SPLICE, LEAD, SHUT, CALLS, resultLine, AFTER, doneLines, BOARD } from './lots_special_netloft_words.js';

const H = 7.0, A = 5.0, TOP = 6.62, KNET = 5200, MBAG = 72, ZETA = 0.2;
const YBLOCK = TOP - 0.56, HOOKUP = 1.0;   // the block's underside; the hook's top sits this far over the bag's bottom
const WALLS = ['front', 'back'];

registerLot('special.netloft', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'netloft ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const rg = regionOf(info) === 'shed' ? 'shed' : 'night', dk = deckOf(info), look = lookNow(seed + info.style);
    const h = hourOf(game), dayName = game.clock && game.clock.dayName ? game.clock.dayName() : 'Friday';
    // ---------------- the hour: the night loft works while the day sleepers are up; the shed loft keeps the shifts ----------------
    let mode;
    if (rg === 'night') mode = within(h, 7.5, 15.5) ? 'quiet' : 'work';
    else mode = within(h, 23, 3.75) ? 'shut' : (within(h, 3.75, 7.5) || within(h, 9.75, 14) || within(h, 15.75, 23)) ? 'work' : 'quiet';
    const lampNight = within(h, 23, 6.5);
    const asleep = rg === 'night' ? (mode === 'quiet' ? r.i(2, 4) : within(h, 15.5, 18) ? r.i(0, 1) : [0, 1, 1, 2][r.i(0, 3)]) : (mode === 'quiet' ? r.i(1, 2) : mode === 'work' ? r.i(0, 1) : 0);
    const nBeds = rg === 'night' ? (W >= 48 ? 6 : 5) : 3;
    const wallToday = ({ Monday: 'front wall', Thursday: 'front wall', Saturday: 'front wall', Tuesday: 'back wall', Friday: 'back wall', Sunday: 'back wall' })[dayName] || 'asleep';
    // ---------------- the numbers: a speed at the net of 6 to 7 m/s, the drop that gives it on this deck ----------------
    const vMax = Math.floor(Math.sqrt(2 * dk.g * 3.7) * 10) / 10;
    const vT = Math.min(6.0 + 0.1 * (seed % 11), vMax), hD = vT * vT / (2 * dk.g), tF = vT / dk.g;
    const yN = 1.25, d0 = MBAG * dk.g / KNET;
    const panel0 = 120 + (seed % 3780), wall0 = WALLS[(seed >>> 2) % 2], sector0 = 1 + (seed >>> 4) % 12;
    const nm = pick(seed, 1, NET_NAMES[rg]), lead = someone(r);
    // ---------------- the plan: three layouts ----------------
    const lay = (seed >>> 3) % 3, mir = lay === 1, M = (p) => (mir ? W - p : p);
    const bayW = nBeds * 1.6 + 0.4, qc = D - 3.0;
    let pf, qf, tables, bay, benches, rail, urnAt, frames, shelf;
    if (lay < 2) {
      pf = M(6.6); qf = D / 2 + 1.5;
      const tp0 = 13.2, tp1 = Math.min(tp0 + 40, W - 1.6), qa = Math.round(D * 0.27 * 10) / 10;
      const span = (a, b) => [Math.min(M(a), M(b)), Math.max(M(a), M(b))];
      const sp = span(tp0, tp1);
      tables = [{ p0: sp[0], q0: qa, p1: sp[1], q1: qa + 1.7, along: 'p', edge: 0 }];
      if (rg === 'night' || W >= 48) tables.push({ p0: sp[0], q0: qa + 4.6, p1: rg === 'shed' ? sp[0] + (sp[1] - sp[0]) * 0.6 : sp[1], q1: qa + 6.3, along: 'p', edge: 1 });
      const b = span(W - 0.5 - bayW, W - 0.5); bay = { b0: b[0], b1: b[1] };
      benches = []; const nb = Math.max(1, Math.floor((W - 0.5 - bayW - tp0 - 1) / 5.5));
      for (let k = 0; k < nb; k++) benches.push([M(tp0 + 2.2 + k * 5.5), D - 5.6, 0]);
      rail = { along: 'q', c: M(0.17), a0: 2.0, a1: D - 2.0, dir: mir ? -1 : 1 };
      urnAt = [M(W - 3.0), 1.5];
      const qI = tables[tables.length - 1].q1 + 3.2, nF = Math.min(5, Math.floor((tp1 - tp0 + 1.6) / 6.6)), fw = (tp1 - tp0 + 1.6) / Math.max(1, nF);
      frames = []; for (let k = 0; k < nF; k++) { const f = span(tp0 + k * fw, tp0 + (k + 1) * fw - 1.6); frames.push({ along: 'p', a0: f[0], a1: f[1], c: qI }); }
      const sh = span(tp0 + 0.5, W - 1.3 - bayW); shelf = sh[1] - sh[0] > 2 ? { along: 'p', c: D - 0.17, a0: sh[0], a1: sh[1], dir: -1 } : null;
    } else {
      pf = W / 2; qf = D - 7.4;
      const left = ((seed >>> 5) & 1) === 0;
      tables = (W >= 48 ? [-15.8, -9.8, 9.8, 15.8] : [-9.8, 9.8]).map((off, i) => { const pc = W / 2 + off; return { p0: pc - 0.85, q0: 5.5, p1: pc + 0.85, q1: D - 5.4, along: 'q', edge: off < 0 ? 0 : 1 }; });
      if (rg === 'shed') tables[1].q1 = 5.5 + (D - 10.9) * 0.6;
      bay = left ? { b0: 0.5, b1: 0.5 + bayW } : { b0: W - 0.5 - bayW, b1: W - 0.5 };
      benches = [[left ? W - 3.0 : 3.0, D - 2.2, Math.PI], [left ? W - 3.0 : 3.0, D - 6.6, Math.PI]];
      rail = { along: 'q', c: left ? W - 0.17 : 0.17, a0: 3.0, a1: D - 9.5, dir: left ? -1 : 1 };
      urnAt = [left ? 3.0 : W - 3.0, 1.5];
      frames = [{ along: 'p', a0: W / 2 - 7.6, a1: W / 2 - 1.4, c: 8.6 }, { along: 'p', a0: W / 2 + 1.4, a1: W / 2 + 7.6, c: 8.6 }];
      shelf = { along: 'q', c: left ? 0.17 : W - 0.17, a0: 4.0, a1: qc - 1.2, dir: left ? 1 : -1 };
    }
    const R = A / 2 + 1.5, ctrl = [pf - 1.7, qf - R - 0.55], slateAt = [pf - 3.3, qf - R - 0.45];
    const tint = rg === 'night' ? KW.rose : KW.robin;
    const wall = rg === 'night' ? mixHex(mixHex(look.pal.wall, KW.pale, 0.5), KW.slate, 0.4) : mixHex(look.pal.wall, KW.mist, 0.5), dado = { h: 1.2, mat: 'panel', tint: rg === 'night' ? KW.wingtip : KW.slate };
    const pw = mode === 'work' ? 1 : mode === 'quiet' ? 0.3 : 0.1;

    // ---------------- the shell ----------------
    T0.lap('shell');
    const door = [W / 2 - 1.6, 3.2, 2.6];
    const wins = windows(1.2, W / 2 - 3.0, 1.6, 1.6).concat(windows(W / 2 + 3.0, W - 1.2, 1.6, 1.6));
    const fin = Object.assign({}, look.fin, { tint: mixHex(look.fin.tint, rg === 'night' ? KW.slate : KW.mist, 0.4) });
    const sh = await shellFront(L, lot, { H, floor: ['deckplate', '#8d969f'], ceil: ['panel', KW.under], wall, dado, door, wins, fin, frame: KW.wingtip, doorTint: tint,
      fascia: { kind: 'fascia', text: nm[0], sub: nm[1], palette: [KW.wingtip, KW.under, tint] }, fasciaW: 3.8, glow: mode === 'shut' ? 0.6 : 1.4 }, T);
    const clip = sh.clip;
    await T();
    // the roof: beams across every four metres; a band of the region's colour round the walls at the dado's top
    s.structure(() => {
      g.mat('panel', KW.wingtip, { rough: -0.1 });
      for (let q = 2.0; q < D - 0.5; q += 4.0) L.box(0.1, H - 0.38, q - 0.14, W - 0.1, H, q + 0.14);
      g.mat('paint', tint);
      L.box(0.16, 1.2, 0.4, 0.18, 1.32, D - 0.2); L.box(W - 0.18, 1.2, 0.4, W - 0.16, 1.32, D - 0.2); L.box(0.2, 1.2, D - 0.18, W - 0.2, 1.32, D - 0.16);
      // the floor: a yellow-and-wingtip square round the frame's barrier, and a walk line from the door
      g.mat('paint', KW.goldfinch); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) L.box(pf + a * (R + 0.3) - 0.06, 0, qf + b * (R + 0.3) - 0.06, pf + a * (R + 0.3) + 0.06, 0.005, qf + b * (R + 0.3) + 0.06, { faces: 'Y' });
      L.box(pf - R - 0.3, 0, qf - R - 0.36, pf + R + 0.3, 0.005, qf - R - 0.24, { faces: 'Y' }); L.box(pf - R - 0.3, 0, qf + R + 0.24, pf + R + 0.3, 0.005, qf + R + 0.36, { faces: 'Y' });
      L.box(pf - R - 0.36, 0, qf - R - 0.3, pf - R - 0.24, 0.005, qf + R + 0.3, { faces: 'Y' }); L.box(pf + R + 0.24, 0, qf - R - 0.3, pf + R + 0.36, 0.005, qf + R + 0.3, { faces: 'Y' });
    });
    await T();

    // ---------------- the drop frame, its net, the bag and the hoist ----------------
    T0.lap('roof');
    dropFrame(L, pf, qf, A, yN, TOP, { lit: mode === 'work' });
    await T();
    const net = mover(L, [pf, yN, qf], (G, Hh) => testNet(Hh, pf, yN, qf, A, 0.16), { radius: A * 0.75, cy: -0.4, far: 70 });
    const yRest = yN - d0;
    const bagM = mover(L, [pf, yRest, qf], (G, Hh) => bag(Hh, pf, yRest, qf), { radius: 0.6, cy: 0.35, far: 70 });
    const ropeM = mover(L, [pf, YBLOCK, qf], (G, Hh) => rope(Hh, pf, YBLOCK, qf), { radius: 5, cy: -2.5, far: 70 });
    const hookM = mover(L, [pf, YBLOCK - 1, qf], (G, Hh) => hook(Hh, pf, YBLOCK - 1, qf), { radius: 0.5, cy: -0.15, far: 70 });
    await T();
    T0.lap('frame');

    // ---------------- the tables, the panels hung to air, the day beds, the benches, the urn ----------------
    const cords = rg === 'night' ? KW.cord : mixHex(KW.cord, KW.mist, 0.25);
    for (const tb of tables) { netTable(L, tb.p0, tb.q0, tb.p1, tb.q1, tb.along, { edge: tb.edge, cord: cords }); await T(); }
    airRail(L, rail.along, rail.c, rail.a0, rail.a1, rail.dir, rg === 'night' ? cords : mixHex(cords, KW.slate, 0.3));
    await T();
    // the frames panels are hung in to be looked over, lit from in front; the shelves of folded panels
    frames.forEach((fr, k) => inspectFrame(L, fr.along, fr.a0, fr.a1, fr.c, 5.2, k % 3 === 2 ? mixHex(cords, KW.mist, 0.3) : cords, seed + k));
    // the panel map over the shelves (or the side wall), and the shelves themselves, at most fourteen metres of them
    let mapAt = null, nDown = 0;
    if (shelf) {
      const m = (shelf.a0 + shelf.a1) / 2, len = Math.min(14, shelf.a1 - shelf.a0); shelf.a0 = m - len / 2; shelf.a1 = m + len / 2;
      const ml = Math.min(12, Math.max(6, len)); nDown = panelMap(L, shelf.along, shelf.c, m, ml, shelf.dir, seed);
      mapAt = shelf.along === 'p' ? [m, shelf.c + shelf.dir * 1.6] : [shelf.c + shelf.dir * 1.6, m];
    }
    if (shelf) bales(L, shelf.along, shelf.c, shelf.a0, shelf.a1, shelf.dir, [cords, shadeHex(cords, 0.9), rg === 'night' ? KW.mist : mixHex(KW.cord, KW.robin, 0.15)]);
    // a low step in front of the barrier, so those watching see down into the net
    {
      const sp0 = pf + 0.8, sp1 = pf + R - 0.1, sq = qf - R - 1.75;
      L.block(sp0, 0, sq, sp1, 0.24, sq + 1.0, 'wood', KW.ash, { bevel: 0.015 });
      s.structure(() => { g.mat('paint', KW.goldfinch); L.box(sp0, 0.24, sq - 0.001, sp1, 0.25, sq + 0.06); });
    }
    await T();
    const beds = dayBeds(L, bay.b0, bay.b1, qc, D, nBeds, rg === 'night' ? [KW.rose, KW.slate, KW.charcoal, KW.mist] : [KW.robin, KW.mist, KW.slate]);
    // which beds are slept in: shoes in pairs outside the curtain, a rose ribbon on each pair
    const slept = beds.filter((_, i) => i < asleep);
    s.detail(() => {
      for (const p of slept) {
        for (const x of [-0.07, 0.07]) { g.mat('cane', KW.charcoal); L.box(p + x - 0.045, 0, qc - 0.55, p + x + 0.045, 0.07, qc - 0.33, { bevel: 0.025 }); }
        g.mat('weave', KW.rose); L.box(p - 0.1, 0.07, qc - 0.46, p + 0.1, 0.09, qc - 0.42);
      }
    });
    let curtainOpen = asleep === 0 && mode !== 'shut';
    const ribbons = slept.slice();
    const cClosed = mover(L, [(bay.b0 + bay.b1) / 2, 1.3, qc], (G, Hh) => curtain(Hh, bay.b0, bay.b1, qc, true, rg === 'night' ? KW.charcoal : KW.slate, ribbons), { radius: bayW / 2 + 1, far: 60 });
    const cOpen = mover(L, [bay.b0 + 0.4, 1.3, qc], (G, Hh) => curtain(Hh, bay.b0, bay.b1, qc, false, rg === 'night' ? KW.charcoal : KW.slate, []), { radius: 1.5, far: 60 });
    const showCurtain = () => { if (cClosed) cClosed.hide(curtainOpen); if (cOpen) cOpen.hide(!curtainOpen); };
    showCurtain();
    const knockAt = [bay.b0 < W / 2 ? bay.b1 + 0.9 : bay.b0 - 0.9, qc - 0.9];
    L.prop('table', knockAt[0], 0, knockAt[1], 0, { w: 0.9, d: 0.6, h: 0.75, wood: KW.ash }, {});
    s.detail(() => { g.mat('paper', KW.under); L.box(knockAt[0] - 0.12, 0.75, knockAt[1] - 0.08, knockAt[0] + 0.12, 0.752, knockAt[1] + 0.08, { faces: 'Y' }); g.mat('weave', KW.rose); L.box(knockAt[0] + 0.18, 0.75, knockAt[1] - 0.02, knockAt[0] + 0.4, 0.758, knockAt[1] + 0.02); });
    await T();
    for (const b of benches) spliceBench(L, b[0], b[1], b[2], cords);
    urn(L, urnAt[0], urnAt[1], 0, mode !== 'shut');
    await T();
    T0.lap('tables');

    // ---------------- the control post, the drop slate, the signs ----------------
    s.furniture(() => {
      g.mat('cast', KW.wingtip); L.box(ctrl[0] - 0.06, 0, ctrl[1] - 0.06, ctrl[0] + 0.06, 1.05, ctrl[1] + 0.06);
      g.mat('paint', KW.goldfinch); L.box(ctrl[0] - 0.18, 1.05, ctrl[1] - 0.12, ctrl[0] + 0.18, 1.3, ctrl[1] + 0.12, { bevel: 0.02 });
      g.mat('paint', KW.red); L.cyl(ctrl[0] - 0.07, 1.3, ctrl[1], 0.05, 0.04, { segs: 10 });
      g.mat('cast', KW.wingtip); L.tube([[ctrl[0] + 0.08, 1.3, ctrl[1]], [ctrl[0] + 0.1, 1.55, ctrl[1] - 0.08]], 0.014, { segs: 5 }); L.ball(ctrl[0] + 0.1, 1.56, ctrl[1] - 0.08, 0.03, 0.03, 0.03, { segs: 8, rings: 5 });
      // the slate on its easel, facing the door
      g.mat('wood', KW.ash); for (const dp of [-0.55, 0.55]) L.tube([[slateAt[0] + dp, 0, slateAt[1] + 0.2], [slateAt[0] + dp, 1.9, slateAt[1]]], 0.025, { segs: 5 });
      L.tube([[slateAt[0], 0, slateAt[1] + 0.55], [slateAt[0], 1.85, slateAt[1] + 0.03]], 0.02, { segs: 5 });
      g.mat('slate', KW.charcoal); L.box(slateAt[0] - 0.62, 0.85, slateAt[1] - 0.02, slateAt[0] + 0.62, 1.75, slateAt[1] + 0.02);
      g.mat('paint', KW.chalk); L.box(slateAt[0] - 0.5, 1.6, slateAt[1] - 0.025, slateAt[0] + 0.5, 1.62, slateAt[1] - 0.02);
    });
    L.solid(ctrl[0] - 0.2, 0, ctrl[1] - 0.15, ctrl[0] + 0.2, 1.3, ctrl[1] + 0.15);
    const keyHere = 'kw.net.' + info.key, keyHeld = 'kw.net.held.' + info.key;
    let strokes = null;
    const drawTally = () => {
      if (strokes) strokes.hide(true);
      const n = Math.min(40, tally(game, keyHere)), nh = tally(game, keyHeld);
      strokes = n ? mover(L, [slateAt[0], 1.2, slateAt[1]], (G, Hh) => {
        for (let k = 0; k < n; k++) {
          G.mat('plain', k < nh ? KW.chalk : KW.robin, { rough: 0.4 });
          const grp = Math.floor(k / 5), i = k % 5, row = Math.floor(grp / 4), p0 = slateAt[0] - 0.48 + (grp % 4) * 0.25, y0 = 1.32 - row * 0.2, q = slateAt[1] - 0.03;
          if (row > 1) break;
          if (i < 4) Hh.box(p0 + i * 0.04, y0, q - 0.004, p0 + i * 0.04 + 0.012, y0 + 0.16, q); else Hh.tube([[p0 - 0.02, y0 + 0.02, q - 0.004], [p0 + 0.17, y0 + 0.14, q - 0.004]], 0.006, { segs: 3 });
        }
      }, { radius: 1, far: 40 }) : null;
    };
    drawTally();
    L.sign({ kind: 'plate', text: 'DROP ' + f2(hD) + ' m', lines: [f1(vT) + ' m/s at the net', 'deck ' + dk.deck + ' · bag 72 kg'] }, pf - A / 2 - 0.05, 2.0, qf - A / 2 - 0.12, [0, -1], { w: 0.75, h: 0.3 });
    await T();
    const front = 30 + (seed % 23), back = 24 + ((seed >>> 3) % 21), week = 2 + (seed % 5);
    const rotaP = W / 2 - 4.4, doneP = W / 2 + 4.4;
    L.sign({ kind: 'chalk', title: rg === 'night' ? 'NET CREW ROTA' : 'SHIFT BOARD', lines: rotaLines(rg, dayName, wallToday) }, rotaP, 1.75, 0.4, [0, 1], { w: 1.9, h: 1.2 });
    await T();
    L.sign({ kind: 'chalk', title: 'PANELS DONE', lines: doneLines(rg, front, back, week) }, doneP, 1.75, 0.4, [0, 1], { w: 1.6, h: 1.1 });
    await T();
    T0.lap('signs');

    // ---------------- light: strips over the tables, globes by the frame, the urn, the door, a low lamp at the beds ----------------
    for (const tb of tables) {
      const lit = mode === 'work' ? 1.3 : tb === tables[0] ? 0.45 : 0.05;
      if (lit < 0.1 && mode !== 'work') continue;
      const a = tb.along === 'p' ? [tb.p0 + 1, H - 1.6, (tb.q0 + tb.q1) / 2] : [(tb.p0 + tb.p1) / 2, H - 1.6, tb.q0 + 1], b = tb.along === 'p' ? [tb.p1 - 1, H - 1.6, (tb.q0 + tb.q1) / 2] : [(tb.p0 + tb.p1) / 2, H - 1.6, tb.q1 - 1];
      s.structure(() => { g.mat('cast', KW.wingtip); for (const k of [0, 0.5, 1]) { const x = a[0] + (b[0] - a[0]) * k, z = a[2] + (b[2] - a[2]) * k; L.box(x - 0.02, H - 1.62, z - 0.02, x + 0.02, H - 0.38, z + 0.02); } });
      L.lamp('strip', a[0], a[1], a[2], { to: b, K: 3800, power: lit * (mode === 'shut' ? 0.1 : 1), clip, range: 9 });
    }
    for (const dp of [-1, 1]) L.lamp('globe', pf + dp * (A / 2 + 1.1), H, qf, { drop: 1.5, K: 4000, power: 1.6 * pw, clip, range: 9 });
    L.lamp('globe', urnAt[0], H, urnAt[1] + 0.6, { drop: 3.6, K: 2800, power: mode === 'shut' ? 0.5 : 1.0, clip, range: 6 });
    L.lamp('globe', W / 2, H, 2.2, { drop: 3.6, K: 3000, power: mode === 'work' ? 1.0 : 0.35, clip, range: 7 });
    L.lamp('globe', (bay.b0 + bay.b1) / 2, H, qc - 1.6, { drop: 3.8, K: 2600, power: mode === 'work' ? 0.6 : 0.2, clip, range: 6 });
    for (const fr of frames.slice(0, 3)) L.lamp('strip', fr.a0 + 0.4, 5.9, fr.c - 1.2, { to: [fr.a1 - 0.4, 5.9, fr.c - 1.2], K: 4200, power: 0.9 * pw, clip, range: 7 });
    for (const b of benches) L.lamp('globe', b[0], H, b[1], { drop: 4.2, K: 3200, power: 0.9 * pw, clip, range: 5 });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#e9eef5', ground: '#8d969f', power: mode === 'work' ? 0.36 : mode === 'quiet' ? 0.2 : lampNight ? 0.13 : 0.16 });
    await T();
    T0.lap('light');

    // ---------------- people: menders at the tables, the crew lead at the frame, tea at the urn ----------------
    const nMend = mode === 'work' ? (rg === 'night' ? r.i(4, 8) : r.i(3, 5)) : mode === 'quiet' ? 1 : 0;
    const tSpots = [];
    for (const tb of tables) {
      const len = tb.along === 'p' ? tb.p1 - tb.p0 : tb.q1 - tb.q0;
      for (let u = 1.5; u < len - 1; u += 2.6) for (const sd of [0, 1]) {
        if (tb.along === 'p') tSpots.push([tb.p0 + u, sd ? tb.q1 + 0.45 : tb.q0 - 0.45, sd ? Math.PI : 0]);
        else tSpots.push([sd ? tb.p1 + 0.45 : tb.p0 - 0.45, tb.q0 + u, sd ? -Math.PI / 2 : Math.PI / 2]);
      }
    }
    for (let i = 0; i < nMend && tSpots.length; i++) { const k = r.i(0, tSpots.length - 1), sp = tSpots.splice(k, 1)[0]; L.spot('work', sp[0], 0, sp[1], sp[2], { tags: ['netloft', 'mend', 'crews'] }); }
    if (mode !== 'shut') L.spot('stand', ctrl[0] - 0.8, 0, ctrl[1] - 0.3, 0.3, { tags: ['netloft', 'lead', 'crews'] });
    if (mode === 'work') {
      for (const b of benches) L.spot('work', b[0] - Math.sin(b[2]) * 0.75, 0, b[1] - Math.cos(b[2]) * 0.75, b[2], { tags: ['netloft', 'splice', 'crews'] });
      for (let k = 0; k < 2; k++) L.spot('chat', urnAt[0] - 0.6 + k * 1.2, 0, urnAt[1] + 0.9, k ? -2.6 : 2.6, { tags: ['netloft', 'tea', 'crews'] });
    }
    // walkways: in at the door, along the front, to the frame's front, past the tables to the beds
    {
      const qw = 3.6, cq = ctrl[1] - 1.0;
      L.path([[W / 2, -0.7], [W / 2, 1.4], [W / 2, qw]], { width: 1.4 });
      L.path([[2.0, qw], [W / 2, qw], [W - 2.0, qw]], { width: 1.3 });
      L.path([[pf, qw], [pf, cq]], { width: 1.2 });
      const bm = (bay.b0 + bay.b1) / 2, lane = lay < 2 ? [Math.min(W - 2.0, Math.max(2.0, mir ? W - 12.0 : 12.0)), qw] : [W / 2 + (bay.b0 < W / 2 ? -5.2 : 5.2), qw];
      L.path([lane, [lane[0], qc - 1.4], [bm, qc - 1.4]], { width: 1.1 });
    }
    await T();
    T0.lap('people');

    // ---------------- the drop test ----------------
    // The bag's bottom is at y. Lifted at 0.7 m/s to yN + hD, held, let go: it falls at this deck's g. Below the net's
    // plane the net pushes back k x and damps c v (contact only); the net is drawn sagging to wherever the bag is.
    let st = 'rest', t = 0, y = yRest, vy = 0, hookTop = yRest + HOOKUP, sag = d0, nDrop = 0, run = null, tick2 = 0;
    const setNet = (d) => { if (net) net.turn(0, Math.max(0.02, d)); };
    const placeAll = () => {
      if (bagM) bagM.to(pf, y, qf);
      if (hookM) hookM.to(pf, hookTop, qf);
      if (ropeM) ropeM.turn(0, Math.max(0.04, YBLOCK - hookTop));
      setNet(sag);
    };
    placeAll();
    const say = (gm, text, dur) => { if (gm.ui && gm.ui.subtitle) gm.ui.subtitle(mode === 'quiet' ? 'The duty mender' : firstOf(lead), text, dur || 2.4); };
    const quiet = mode === 'quiet' ? 0.45 : 1;
    s.every((dt, gm) => {
      // fids and scissors at the tables while the loft works
      if (mode === 'work' && Math.random() < dt * 0.25) { const tb = tables[Math.floor(Math.random() * tables.length)]; sfx(L, gm, Math.random() < 0.6 ? 'scissors' : 'paper', (tb.p0 + tb.p1) / 2, 0.9, (tb.q0 + tb.q1) / 2, { vol: 0.2 }); }
      if (st === 'rest') return;
      const h1 = Math.min(dt, 0.05); t += h1;
      if (st === 'up') {
        y = Math.min(yN + hD, y + 0.7 * h1); hookTop = y + HOOKUP;
        tick2 += h1; if (tick2 > 0.35) { tick2 = 0; sfx(L, gm, 'clunk', pf - A / 2 - 0.2, 1.3, qf - A / 2, { vol: 0.22 * quiet }); }
        if (y >= yN + hD - 1e-4) { st = 'hold'; t = 0; say(gm, pick(seed + nDrop, 51, CALLS.clear)); }
      } else if (st === 'hold') {
        if (t > 1.6) { st = 'fall'; t = 0; vy = 0; run.t0 = 0; say(gm, pick(seed + nDrop, 52, CALLS.drop), 1.4); sfx(L, gm, 'hatch', pf, YBLOCK, qf, { vol: 0.4 * quiet }); }
      } else if (st === 'fall' || st === 'net') {
        const n = 10, sdt = h1 / n, k = KNET * run.k, c = 2 * ZETA * Math.sqrt(k * MBAG);
        for (let i = 0; i < n; i++) {
          const x = yN - y; let a = -dk.g;
          if (x > 0) { const F = k * x - c * vy; if (F > 0) a += F / MBAG; }
          vy += a * sdt; y += vy * sdt;
          if (x > 0 && !run.hit) { run.hit = true; run.v = -vy; run.tHit = t; }
          if (x > run.give) run.give = x;
        }
        if (run.hit && st === 'fall') { st = 'net'; t = 0; sfx(L, gm, 'land', pf, yN, qf, { vol: 0.7 * quiet }); sfx(L, gm, 'glide-catch', pf, yN, qf, { vol: 0.4 * quiet }); }
        if (st === 'net' && t > 2.5 && Math.abs(vy) < 0.06 && Math.abs(yN - y - MBAG * dk.g / k) < 0.03 || t > 8) {
          st = 'relatch'; t = 0;
          const held = run.held;
          bump(gm, keyHere); bump(gm, 'kw.net.all'); if (held) bump(gm, keyHeld);
          drawTally(); sfx(L, gm, 'chalk', slateAt[0], 1.3, slateAt[1], { vol: 0.5 });
          toast(gm, resultLine(run.panel, run.v, run.give, held, run.tHit) + ' ' + pick(seed + nDrop, 53, AFTER));
          nDrop++;
        }
      } else if (st === 'relatch') {
        hookTop = Math.max(y + HOOKUP, hookTop - 1.1 * h1);
        if (hookTop <= y + HOOKUP + 1e-4) { st = 'rest'; run = null; sfx(L, gm, 'clunk', pf, y + 0.7, qf, { vol: 0.3 * quiet }); }
      }
      // the net: pulled down to the bag while it is in it, springing back to flat when the bag is clear
      const pen = yN - y;
      sag = pen > 0 ? pen : sag + (0.02 - sag) * Math.min(1, h1 * 14);
      placeAll();
    });
    const startDrop = (gm) => {
      if (st !== 'rest') return;
      if (mode === 'shut') { toast(gm, pick(seed, 41, SHUT)); return; }
      const panel = panel0 + nDrop, held = ((panel * 2654435761) >>> 0) % 7 !== 3;
      run = { panel, held, k: held ? 1 : 0.72, hit: false, v: 0, give: 0, tHit: 0, t0: 0 };
      st = 'up'; t = 0; tick2 = 0;
      say(gm, (mode === 'quiet' ? 'Quietly, then. ' : '') + pick(seed + nDrop, 50, CALLS.up) + ' Panel ' + panel.toLocaleString('en-GB') + '.', 2.6);
    };
    T0.lap('drop');

    // ---------------- things to do ----------------
    const act = (p, yy, q, radius, prompt, onUse) => L.interact({ p, q, y: yy, radius, prompt, onUse });
    act(ctrl[0], 1.2, ctrl[1] - 0.35, 1.6, () => (st === 'rest' ? (mode === 'shut' ? 'Look at the hoist' : 'Start the drop test') : 'Watch the bag'), (gm) => startDrop(gm));
    act(pf - A / 2, 1.6, qf - A / 2 - 0.6, 1.3, 'Read the plate on the frame', (gm) => tell(gm, 'The drop frame', plateLines(vT, hD, dk.g, tF, dk.deck)));
    act(slateAt[0], 1.3, slateAt[1] - 0.5, 1.3, 'Count the drops', (gm) => toast(gm, 'Chalk strokes on the drop slate, one a drop: ' + tally(gm, keyHere) + ' here, ' + tally(gm, keyHeld) + ' of them held. In Kittiwake this visit: ' + tally(gm, 'kw.net.all') + '.'));
    {
      const tb = tables[0], tp = tb.along === 'p' ? [tb.p0 + 2.0, tb.q0 - 0.4] : [tb.p1 + 0.4, tb.q0 + 2.0];
      const tagN = 1 + ((seed * 7919) >>> 0) % 3899, wallT = wall0, spl = 1 + (seed >>> 6) % 4, fnd = (seed >>> 7) % 7, kg = 31 + (seed >>> 8) % 19;
      act(tp[0], 1.0, tp[1], 1.5, 'Read the panel\'s tag', (gm) => { found(gm, 'net-weight'); return tell(gm, tagShort(tagN, wallT, sector0), tagLines(tagN, wallT, sector0, spl, fnd, kg)); });
    }
    act(rotaP, 1.6, 0.9, 1.5, rg === 'night' ? 'Read the rota' : 'Read the shift board', (gm) => tell(gm, rg === 'night' ? 'The rota' : 'The shift board', [rotaLines(rg, dayName, wallToday).join(' · '), pick(seed, 12, ROTA_MORE[rg])]));
    if (mapAt) act(mapAt[0], 1.6, mapAt[1], 2.2, 'Read the panel map', (gm) => { found(gm, 'net-weight'); return tell(gm, 'The panel map', ['The whole night net drawn as a strip of squares over the shelves: twelve sectors, front wall over back wall, every square a panel of 50 m by 20 m. Robin squares are down for mending: ' + nDown + ' on this stretch. Kingfisher ones were tested this week.', 'Painted under it: "3.9 square kilometres. About 3,900 panels. 120 to 190 tonnes, unrolled at dusk, stowed by day."']); });
    act(doneP, 1.6, 0.9, 1.5, 'Read the panels board', (gm) => tell(gm, 'Panels done', [doneLines(rg, front, back, week).join(' · '), 'Pinned beside it: ' + pick(seed, 13, BOARD[rg])]));
    let nKnock = 0;
    act(knockAt[0], 1.0, knockAt[1], 1.4, () => (asleep ? 'Knock on the table' : curtainOpen ? 'Draw the curtain' : 'Draw the curtain back'), (gm) => {
      custom(gm, 'Rose ribbon');
      if (asleep) { sfx(L, gm, 'knock', knockAt[0], 0.76, knockAt[1], { vol: 0.25 }); return tell(gm, 'The day beds', [curtainCard(asleep), pick(seed + nKnock++, 14, KNOCK)]); }
      curtainOpen = !curtainOpen; showCurtain(); sfx(L, gm, 'door-slide', (bay.b0 + bay.b1) / 2, 1.5, qc, { vol: 0.25 });
      toast(gm, curtainOpen ? pick(seed, 15, NOBODY) : curtainCard(0));
    });
    act(urnAt[0], 1.1, urnAt[1] + 0.6, 1.4, mode === 'shut' ? 'Look at the urn' : 'Ask for tea, quietly', (gm) => { if (mode === 'shut') return toast(gm, pick(seed, 16, URN_COLD)); custom(gm, 'Lids'); sfx(L, gm, 'pour', urnAt[0], 0.95, urnAt[1], { vol: 0.35 }); toast(gm, pick(seed + nDrop, 17, URN)); });
    if (benches.length) { const b = benches[0]; act(b[0] + Math.sin(b[2]) * 0.6, 1.0, b[1] + Math.cos(b[2]) * 0.6, 1.5, 'Look at the splicing bench', (gm) => toast(gm, pick(seed, 18, SPLICE))); }
    act(ctrl[0] - 0.8, 1.5, ctrl[1] - 0.9, 1.4, mode === 'quiet' ? 'Speak to the duty mender' : 'Speak to the crew lead', (gm) => {
      if (mode === 'shut') return tell(gm, 'The net loft', [pick(seed, 19, SHUT)]);
      return tell(gm, mode === 'quiet' ? 'The duty mender' : firstOf(lead), [pick(seed + nDrop, 20, LEAD[rg][mode === 'quiet' ? 'quiet' : 'work']), 'The square in the frame is ' + f1(A) + ' m a side, laced to its rim; the bag is 72 kg. From ' + f2(hD) + ' m it takes ' + f2(tF) + ' s to reach the net on this deck.']);
    });

    L.loop(mode === 'work' ? 'murmur' : 'air', W / 2, 2, D / 2, { vol: mode === 'work' ? 0.14 : 0.05, radius: 30 });
    if (mode !== 'shut') L.loop('steam', urnAt[0], 1.2, urnAt[1], { vol: 0.05, radius: 5 });
    L.s.zoneBox({ id: lot.id, place: 'kittiwake-netloft', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: nm[0].charAt(0) + nm[0].slice(1).toLowerCase(), sub: info.name + ' · drop ' + f2(hD) + ' m · ' + (mode === 'work' ? (rg === 'night' ? 'menders at work' : 'on shift') : mode === 'quiet' ? 'quiet hours · ' + asleep + ' asleep' : 'shut till the change'), ambience: mode === 'work' ? 'shop' : 'quiet', reverb: 'felt', cell: info.key, headroom: H - 0.4, env: { autoMax: 1.5, autoKey: 0.15 } });
  } finally { T0.done(); }
});

export const place = { id: 'kittiwake-lots-special-netloft', name: 'Kittiwake: the net loft', order: 2, always: true, build() {} };
