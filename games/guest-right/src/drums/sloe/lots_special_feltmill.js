// special.feltmill: the felt mill (content/drums/sloe.md, section 5). 36 to 58 m by 32 to 36 m, seven metres inside
// (the room rises into the deck above, as an extra-large special may). Six bays from the street inward: bale store,
// carding line, needle looms, wash and press, the drying loft of 6 m sheets with their drip trays set anti by this
// deck's own figure, and the roll racks with the orders board on the end wall. Every roller lies with its axle along
// the drum's axis. The player may throw the carding line's start lever: the cylinders spin up, the room's bed turns to
// a roar, and the yardage counter's wheels turn; ear wool by the door takes the roar a long way off.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { SL, pick, someone, firstOf, regionOf, driftCm, lookNow, within, hourOf, found, custom, tally, bump, sfx, mover, spinSign, rightSign, shell, windows, roomBed, digitBars } from './lots_special_kit.js';
import { bales, carding, needleLoom, press, trough, loftSheet, rollRack, cuttingTable, teaTrolley, yardCounter } from './lots_special_feltmill_parts.js';
import { MILL_NAMES, MILL_SUBS, ordersLines, FOREMAN, FOREMAN_SHUT, CHANGE, START, STOP, WOOL_IN, WOOL_OUT, ROLL, dripLine, DRIP_MORE, trolleyTally, TEA, DOOR, OFFCUTS, APRONS } from './lots_special_feltmill_words.js';

const H = 7.0, YTOP = 6.5;

// The slots for n machines of about `len` along p in [a, b], end to end with gaps.
function slots(a, b, n, maxLen, gap) {
  if (n <= 0 || b - a < 3) return [];
  const len = Math.min(maxLen, (b - a - (n - 1) * gap) / n), used = n * len + (n - 1) * gap, s0 = a + (b - a - used) / 2, out = [];
  for (let k = 0; k < n; k++) out.push([s0 + k * (len + gap), s0 + k * (len + gap) + len]);
  return out;
}

registerLot('special.feltmill', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'feltmill ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = reg === 'mill' ? 'mill' : 'woodtable';
    const look = lookNow(seed + info.style), cm = driftCm(info, 6.0);
    const h0 = hourOf(game);
    const isChange = (h) => rg === 'mill' && (within(h, 5.85, 6.15) || within(h, 17.85, 18.15));
    const open = rg === 'mill' ? true : within(h0, 6, 18);
    let running = open && !isChange(h0);
    // the plan: where the aisle runs (three plans), how many looms, which side the press stands
    const pa = W * [0.5, 0.36, 0.64][seed % 3], aw = 1.3, flipPress = ((seed >>> 2) & 1) === 1;
    const nLooms = rg === 'mill' ? 3 + ((seed >>> 4) % 3) : 3;
    const sideA = [1.0, pa - aw - 0.35], sideB = [pa + aw + 0.35, W - 1.0];
    const fibres = rg === 'mill' ? [SL.bloom, SL.moss, '#8e928c', SL.night, '#6a6e72'] : [SL.bloom, SL.moss, SL.lichen, '#8e928c', SL.oatmeal];
    const frameC = rg === 'mill' ? pick(seed, 2, ['#3e5a58', SL.bloom, '#4a4e52', SL.moss]) : pick(seed, 2, [SL.bloom, SL.bark, SL.yew]);
    const fr = [0.15, 0.19, 0.17, 0.13, 0.2, 0.16], bq = [1.7];
    for (const f of fr) bq.push(bq[bq.length - 1] + f * (D - 1.7 - 0.4));
    const mid = (k) => (bq[k] + bq[k + 1]) / 2;
    const anti = -spinSign(L), off = anti * cm / 100;
    const name = pick(seed, 1, MILL_NAMES), sub = pick(seed, 3, MILL_SUBS[rg]);
    const foreman = someone(r), key = 'sloe.felt.' + info.key;

    // ---------------- the shell ----------------
    T0.lap('shell');
    const fin = Object.assign({}, look.fin);
    const wins = windows(1.2, pa - 4.6, 1.6, 1.3).concat(windows(pa + 3.1, W - 1.2, 1.6, 1.3));
    const wall = mixHex(look.pal.wall, rg === 'mill' ? '#c4c6c0' : SL.birch, 0.35);
    const sh = await shell(L, lot, { H, floor: look.pal.floor, ceil: ['panel', '#c4c8c4'], wall, dado: { h: 1.25, mat: 'panel', tint: shadeHex(look.pal.dado, 0.95) },
      door: [pa - 1.6, 3.2, 2.6], wins, fin, frame: look.pal.frame, doorTint: SL.bloom,
      fascia: { kind: 'fascia', text: 'FELT MILL', sub: name.charAt(0) + name.slice(1).toLowerCase() + ' · ' + sub, palette: look.pal.sign }, fasciaW: 4.0 }, T);
    const clip = sh.clip;
    // the roof: trusses across every four metres, a crane rail down the aisle, ducts along both walls
    s.structure(() => {
      g.mat('panel', SL.black, { rough: -0.1 });
      for (let q = 2.0; q < D - 0.5; q += 4.0) { L.box(0.1, H - 0.42, q - 0.12, W - 0.1, H - 0.02, q + 0.12); L.box(0.1, H - 1.3, q - 0.05, W - 0.1, H - 1.22, q + 0.05); for (let p = 2; p < W - 1; p += 3.2) L.box(p - 0.04, H - 1.22, q - 0.04, p + 0.04, H - 0.42, q + 0.04); }
      g.mat('cast', '#d8b040', { rough: -0.1 }); L.box(pa - 0.12, H - 0.62, 1.0, pa + 0.12, H - 0.42, D - 1.0);
      g.mat('brushed', '#9ea2a4'); for (const p of [0.6, W - 0.6]) L.tube([[p, H - 0.9, 0.6], [p, H - 0.9, D - 0.6]], 0.28, { segs: 10 });
    });
    await T();
    // the floor: bay lines in chalk white across it, and each bay's figure painted large at the aisle
    {
      const rs = rightSign(L);
      s.structure(() => {
        g.mat('paint', '#e6e2d2');
        for (let k = 1; k < 6; k++) L.box(0.4, 0, bq[k] - 0.05, W - 0.4, 0.004, bq[k] + 0.05, { faces: 'Y' });
        L.box(pa - aw, 0, 0.5, pa - aw + 0.08, 0.004, D - 0.5, { faces: 'Y' }); L.box(pa + aw - 0.08, 0, 0.5, pa + aw, 0.004, D - 0.5, { faces: 'Y' });
        g.mat('paint', '#d8b040');
        for (let k = 0; k < 6; k++) { const sz = 0.5, q0 = bq[k] + 0.35; for (const b of digitBars(k + 1, 0.2)) { const u0 = (b[0] - 0.5) * sz * rs, u1 = (b[2] - 0.5) * sz * rs; L.box(pa + Math.min(u0, u1), 0, q0 + b[1] * sz, pa + Math.max(u0, u1), 0.006, q0 + b[3] * sz, { faces: 'Y' }); } }
      });
    }
    await T();
    T0.lap('roof');

    // ---------------- bay 1: the bale store, the door's own things ----------------
    bales(L, sideA[0] + 0.2, bq[0] + 0.4, sideA[1] - 0.3, bq[1] - 0.4, fibres, r);
    await T();
    bales(L, sideB[0] + 0.3, bq[0] + 0.4, sideB[1] - 0.2, bq[1] - 0.4, fibres, r);
    await T();
    // the ear-wool box by the door, aprons on hooks (mill) or the offcuts box (woodtable) the other side
    const woolP = pa + 2.3, hookP = pa - 2.6;
    s.furniture(() => {
      g.mat('wood', SL.bark); L.box(woolP - 0.35, 0.95, 0.36, woolP + 0.35, 1.25, 0.66, { bevel: 0.01 });
      g.mat('knit', '#e8e2d0'); L.box(woolP - 0.3, 1.25, 0.4, woolP + 0.15, 1.31, 0.62, { bevel: 0.02 });
      g.mat('brushed', '#b8bab4'); L.cyl(woolP + 0.24, 1.25, 0.5, 0.06, 0.1, { segs: 10 });
      g.mat('wood', SL.bark); L.box(woolP - 0.04, 0, 0.48, woolP + 0.04, 0.95, 0.56);
      if (rg === 'mill') {
        g.mat('wood', SL.bark); L.box(hookP - 1.6, 1.62, 0.34, hookP + 1.0, 1.7, 0.4);
        for (let k = 0; k < 8; k++) { const p = hookP - 1.45 + k * 0.33; g.mat('weave', pick(seed, 20 + k, ['#d8ccb0', SL.oatmeal, '#c9c4b4', SL.lichen])); L.sheet([p - 0.14, 1.62, 0.42], [p + 0.14, 1.62, 0.42], [p + 0.16, 0.8, 0.44], [p - 0.16, 0.8, 0.44], { nu: 1, nv: 2 }); }
      } else {
        g.mat('wood', SL.bark); L.box(hookP - 0.8, 0, 0.4, hookP + 0.4, 0.62, 1.1, { bevel: 0.02 });
        for (let k = 0; k < 9; k++) { g.mat('felt', fibres[k % fibres.length]); L.box(hookP - 0.7 + (k % 3) * 0.36, 0.62, 0.48 + Math.floor(k / 3) * 0.2, hookP - 0.42 + (k % 3) * 0.36, 0.66 + (k % 2) * 0.03, 0.62 + Math.floor(k / 3) * 0.2); }
      }
    });
    L.solid(woolP - 0.36, 0, 0.36, woolP + 0.36, 1.3, 0.66);
    if (rg !== 'mill') L.solid(hookP - 0.8, 0, 0.4, hookP + 0.4, 0.66, 1.1);
    await T();
    T0.lap('bales');

    // ---------------- bay 2: the carding line, three machines ----------------
    const wA = sideA[1] - sideA[0], wB = sideB[1] - sideB[0];
    const nA = Math.max(1, Math.min(2, Math.round(3 * wA / (wA + wB)))), nB = 3 - nA;
    const qc2 = mid(1), cards = [];
    for (const [a, b, n, flip] of [[sideA[0], sideA[1], nA, false], [sideB[0], sideB[1], nB, true]]) {
      for (const sl of slots(a, b, n, 11, 1.4)) { cards.push(carding(L, sl[0], sl[1], qc2, { frame: frameC, fibre: pick(seed, 30 + cards.length, fibres), flip })); await T(); }
    }
    // the line's starter box at the aisle edge: the lever on its side, the yardage counter on its top
    const boxP = pa - aw + 0.35, boxQ = qc2 - 1.75;
    s.furniture(() => {
      g.mat('paint', frameC, { rough: -0.1 }); L.box(boxP - 0.3, 0, boxQ - 0.3, boxP + 0.3, 1.25, boxQ + 0.3, { bevel: 0.02 });
      g.mat('cast', SL.black); L.box(boxP + 0.3, 0.7, boxQ - 0.08, boxP + 0.36, 0.86, boxQ + 0.08);
    });
    L.solid(boxP - 0.3, 0, boxQ - 0.3, boxP + 0.3, 1.25, boxQ + 0.3);
    const lever = mover(L, [boxP + 0.36, 0.78, boxQ], (H2) => {
      H2.G.mat('cast', SL.black); H2.tube([[boxP + 0.36, 0.78, boxQ], [boxP + 0.42, 1.38, boxQ]], 0.025, { segs: 6 });
      H2.G.mat('paint', SL.red); H2.ball(boxP + 0.42, 1.42, boxQ, 0.06, 0.06, 0.06, { segs: 8, rings: 6 });
    }, { radius: 0.8, far: 30 });
    const vr = (() => { const f = L.dirOf(-1, 0), rt = [-f[1], f[0]], dq = L.dirOf(0, 1); return rt[0] * dq[0] + rt[1] * dq[1] > 0 ? 1 : -1; })();
    const counter = yardCounter(L, boxP, 1.5, boxQ, 1, vr, { frame: SL.black });
    await T();
    T0.lap('carding');

    // ---------------- bay 3: the needle looms ----------------
    const qc3 = mid(2), looms = [];
    const lA = Math.max(1, Math.min(nLooms - 1, Math.round(nLooms * wA / (wA + wB))));
    for (const [a, b, n, flip] of [[sideA[0], sideA[1], lA, false], [sideB[0], sideB[1], nLooms - lA, true]]) {
      for (const sl of slots(a, b, n, 5.8, 1.2)) { looms.push({ m: needleLoom(L, sl[0], sl[1], qc3, { frame: frameC, fibre: pick(seed, 40 + looms.length, fibres), board: SL.bloom, flip }), p: (sl[0] + sl[1]) / 2, ph: r.f(0, 6) }); await T(); }
    }
    // in a mill one loom is often off, as the overheard line says (section 3)
    const deadLoom = rg === 'mill' && looms.length > 3 && r.chance(0.5) ? r.i(0, looms.length - 1) : -1;
    T0.lap('looms');

    // ---------------- bay 4: the wash trough and the press ----------------
    const qc4 = mid(3), pSide = flipPress ? sideA : sideB, tSide = flipPress ? sideB : sideA;
    const pressP = (pSide[0] + pSide[1]) / 2 + 0.2, presses = press(L, pressP, qc4, 1.0, { frame: frameC, felt: pick(seed, 50, fibres) });
    await T();
    trough(L, tSide[0] + 0.6, Math.min(tSide[1] - 0.6, tSide[0] + 6.5), qc4, { felt: pick(seed, 51, fibres) });
    await T();
    T0.lap('press');

    // ---------------- bay 5: the drying loft ----------------
    const lq0 = bq[4] + 0.5, lq1 = bq[5] - 0.5, sheets = [];
    for (const sd of [sideA, sideB]) for (let p = sd[0] + 0.5; p <= sd[1] - 0.4; p += 1.25) sheets.push(p);
    for (let k = 0; k < sheets.length; k += 6) {
      s.furniture(() => {
        for (let j = k; j < Math.min(sheets.length, k + 6); j++) {
          const p = sheets[j]; loftSheet(L, p, lq0, lq1, pick(seed, 60 + j, fibres), YTOP, off);
          g.mat('cast', SL.black); L.box(p - 0.03, H - 0.2, lq0 - 0.3, p + 0.03, H - 0.12, lq1 + 0.3);
          for (const q of [lq0 + 0.2, lq1 - 0.2]) L.box(p - 0.008, YTOP, q - 0.008, p + 0.008, H - 0.2, q + 0.008);
        }
      });
      await T();
    }
    // the chalk on the floor by the trays nearest the door: a line under the rail, a line under the tray, the figure
    const chalkP = sheets.length ? sheets.reduce((m, p) => (Math.abs(p - pa) < Math.abs(m - pa) ? p : m), sheets[0]) : pa;
    {
      const rs = rightSign(L), sz = 0.16, q0 = lq0 - 0.45;
      s.detail(() => {
        g.mat('paint', '#eceae0');
        L.box(chalkP - 0.01, 0, q0 - 0.05, chalkP + 0.01, 0.004, q0 + 0.25, { faces: 'Y' }); L.box(chalkP + off - 0.01, 0, q0 - 0.05, chalkP + off + 0.01, 0.004, q0 + 0.25, { faces: 'Y' });
        L.box(Math.min(chalkP, chalkP + off), 0, q0 + 0.1, Math.max(chalkP, chalkP + off), 0.004, q0 + 0.12, { faces: 'Y' });
        const ds = String(cm).split('').map(Number);
        ds.forEach((d, i) => { const pc = chalkP + off / 2 + rs * (i - (ds.length - 1) / 2) * sz * 0.8; for (const b of digitBars(d, 0.22)) { const u0 = (b[0] - 0.5) * sz * 0.6 * rs, u1 = (b[2] - 0.5) * sz * 0.6 * rs; L.box(pc + Math.min(u0, u1), 0, q0 - 0.42 + b[1] * sz, pc + Math.max(u0, u1), 0.005, q0 - 0.42 + b[3] * sz, { faces: 'Y' }); } });
      });
    }
    const drop = mover(L, [chalkP, YTOP, lq0 + 0.4], (H2) => { H2.G.mat('plain', '#a8c0c8', { rough: -0.45, emissive: 0.15 }); H2.ball(chalkP, YTOP, lq0 + 0.4, 0.018, 0.026, 0.018, { segs: 6, rings: 5 }); }, { radius: 0.2, far: 30 });
    if (drop) drop.hide(true);
    T0.lap('loft');

    // ---------------- bay 6: the roll racks, the cutting table, the orders board, the tea trolley ----------------
    const q6 = bq[5], rollCols = fibres.slice(0, 4);
    rollRack(L, sideA[0] + 0.3, Math.min(sideA[1] - 0.3, sideA[0] + 7.5), D - 1.9, D - 0.5, rollCols, r);
    await T();
    rollRack(L, Math.max(sideB[0] + 0.3, sideB[1] - 7.5), sideB[1] - 0.3, D - 1.9, D - 0.5, rollCols, r);
    await T();
    const ctA = (seed >>> 5) & 1 ? sideA : sideB, ctP0 = ctA[0] + 1.0, ctP1 = Math.min(ctA[1] - 1.0, ctA[0] + 7.0);
    cuttingTable(L, ctP0, ctP1, q6 + 1.5, pick(seed, 70, rollCols));
    teaTrolley(L, pa + (ctA === sideA ? 0.9 : -0.9), q6 + 1.0, ctA === sideA ? -Math.PI / 2 : Math.PI / 2);
    // a finished roll stood on end by the aisle, to be felt
    const rollP = pa + (ctA === sideA ? -aw - 0.6 : aw + 0.6), rollQ0 = q6 + 3.3;
    s.furniture(() => { g.mat('felt', pick(seed, 71, rollCols)); L.cyl(rollP, 0, rollQ0, 0.36, 1.85, { segs: 16 }); g.mat('wood', '#b8a07a'); L.cyl(rollP, 1.85, rollQ0, 0.06, 0.04, { segs: 8 }); g.mat('paint', '#eceae0'); L.box(rollP - 0.1, 1.2, rollQ0 - 0.37, rollP + 0.1, 1.34, rollQ0 - 0.355); });
    L.solid(rollP - 0.37, 0, rollQ0 - 0.37, rollP + 0.37, 1.9, rollQ0 + 0.37);
    // woodtable: the nursery's felt shapes on the back wall, yews and birches and suns of offcuts
    if (rg !== 'mill') s.deco(() => {
      const p0 = Math.max(sideB[0], pa + 3), n = Math.min(14, Math.floor((sideB[1] - p0) / 0.7));
      for (let k = 0; k < n; k++) {
        const p = p0 + k * 0.7, y = 2.3 + (k % 3) * 0.45, c = pick(seed, 80 + k, [SL.moss, SL.yew, SL.birch, '#d8b040', SL.bloom, SL.vermilion, SL.lichen]);
        g.mat('felt', c);
        if (k % 3 === 0) { L.box(p - 0.2, y, D - 0.2, p + 0.2, y + 0.12, D - 0.17); L.box(p - 0.13, y + 0.12, D - 0.2, p + 0.13, y + 0.26, D - 0.17); L.box(p - 0.06, y + 0.26, D - 0.2, p + 0.06, y + 0.38, D - 0.17); }
        else if (k % 3 === 1) { L.box(p - 0.04, y, D - 0.2, p + 0.04, y + 0.45, D - 0.17); g.mat('felt', SL.moss); L.box(p - 0.14, y + 0.3, D - 0.21, p + 0.14, y + 0.5, D - 0.18); }
        else L.box(p - 0.15, y, D - 0.2, p + 0.15, y + 0.3, D - 0.17);
      }
    });
    await T();
    T0.lap('rolls');

    // ---------------- signs: the orders board on the end wall, the board by the door ----------------
    const boardP = Math.max(2.4, Math.min(W - 2.4, pa));
    L.sign({ kind: 'board', title: 'ORDERS THIS WEEK', lines: ordersLines(seed, cm), palette: [SL.slate, SL.chalk, '#d8b040'] }, boardP, 2.6, D - 0.2, [0, -1], { w: 2.2, h: 1.3 });
    await T();
    L.sign({ kind: 'chalk', title: name, lines: [pick(seed, 90, DOOR[rg]), pick(seed, 91, DOOR[rg].slice().reverse())] }, pa + 2.3, 2.0, 0.36, [0, 1], { w: 0.9, h: 0.8 });
    await T();

    // ---------------- light: cool panels hung low over each side of each bay, dim in the loft ----------------
    const lit = (p, q, pw, w, d) => {
      s.deco(() => { g.mat('cast', SL.black); L.box(p - 0.01, 5.0, q - 0.01, p + 0.01, H - 0.42, q + 0.01); });
      L.lamp('panel', p, 5.0, q, { w: w || 2.2, d: d || 0.5, K: 4000, power: pw, clip, range: 11 });
    };
    const pwr = open ? 1.0 : 0.25;
    for (let k = 0; k < 6; k++) {
      if (!open && k !== 0 && k !== 5) continue;
      const q = mid(k);
      if (k === 4) { lit(pa, q, 1.4 * pwr, 1.6, 0.4); continue; }
      lit((sideA[0] + sideA[1]) / 2, q, 2.3 * pwr); lit((sideB[0] + sideB[1]) / 2, q, 2.3 * pwr);
    }
    L.lamp('spot', boardP, 4.2, D - 1.6, { K: 3600, power: 1.2, clip, range: 6, to: [boardP, 2.4, D - 0.2] });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#eef2f4', ground: '#8e8e86', power: open ? 0.4 : 0.1 });
    await T();
    T0.lap('light');

    // ---------------- people ----------------
    const cardSpots = [];
    if (open) {
      for (const c of cards) { const p = Math.abs(c.pe - pa) < Math.abs(c.pf - pa) ? c.pe : c.pf; cardSpots.push(L.spot('work', p + (p < pa ? 0.6 : -0.6) * 0, 0, qc2 - 1.35, 0, { tags: ['feltmill', 'machine', 'card'] })); }
      for (const lm of looms) L.spot('work', lm.p, 0, qc3 - 1.35, 0, { tags: ['feltmill', 'machine', 'needle'] });
      L.spot('work', pressP, 0, qc4 - 1.6, 0, { tags: ['feltmill', 'machine', 'press'] });
      L.spot('stand', boxP - 0.9, 0, boxQ - 0.4, Math.PI / 2, { tags: ['feltmill', 'foreman'] });
      L.spot('work', (ctP0 + ctP1) / 2, 0, q6 + 0.55, 0, { tags: ['feltmill', 'cut'] });
      L.spot('counter', pa + (ctA === sideA ? 0.9 : -0.9), 0, q6 + 0.3, 0, { tags: ['feltmill', 'tea'] });
      for (const p of [sideA[0] + 2, sideB[1] - 2]) L.spot('work', p, 0, D - 2.4, 0, { tags: ['feltmill', 'carry'] });
      if (sheets.length > 2) L.spot('work', sheets[1] + 0.6, 0, (lq0 + lq1) / 2, -Math.PI / 2, { tags: ['feltmill', 'hang'] });
      for (let k = 0; k < 3; k++) L.spot('chat', pa + (k - 1) * 0.6, 0, mid(3) + (k === 1 ? 0.5 : 0), k === 1 ? Math.PI : 0, { tags: ['feltmill'] });
    } else {
      L.spot('work', pa, 0, mid(2), 0, { tags: ['feltmill', 'sweep'] });
    }
    // walkways: in at the door and up the aisle, across each bay line
    L.path([[pa, -0.7], [pa, 1.2], [pa, bq[1]], [pa, bq[2]], [pa, bq[3]], [pa, bq[4]], [pa, bq[5]], [pa, D - 2.6]], { width: 1.6 });
    for (const k of [1, 3, 5]) L.path([[sideA[0] + 0.8, bq[k]], [pa, bq[k]], [sideB[1] - 0.8, bq[k]]], { width: 1.0 });
    await T();

    // ---------------- what runs: the looms and press through the shift, the carding line when its lever is thrown ----------------
    let cardOn = false, cardV = 0, cardA = 0, loomV = running ? 1 : 0, t = 0, wool = false, frac = 0, lastH = h0, gongAt = -1, dripT = 2 + r.f(0, 3), fall = null;
    const base = 300 + (seed % 500);
    const metres = () => base + tally(game, key);
    counter.set(metres());
    const leverTo = (on) => { if (lever) lever.roll(on ? -0.9 : 0); };
    const startDrip = (p, auto) => { if (!drop || fall) return; fall = { p, t: 0, auto }; drop.hide(false); };
    s.every((dt, gm) => {
      t += dt;
      // the shift change: everything stops for the gong, twice (mill quarters only)
      const h = hourOf(gm);
      if (rg === 'mill') {
        const was = isChange(lastH), now = isChange(h);
        if (now && !was) { running = false; cardOn = false; leverTo(false); gongAt = t; sfx(L, gm, 'gong', pa, 3, mid(1), { vol: 0.8 }); }
        if (!now && was) { running = true; sfx(L, gm, 'gong', pa, 3, mid(1), { vol: 0.8 }); gongAt = t; }
        if (gongAt >= 0 && t - gongAt > 2.2) { sfx(L, gm, 'gong', pa, 3, mid(1), { vol: 0.7 }); gongAt = -1; }
      }
      lastH = h;
      loomV += ((running ? 1 : 0) - loomV) * Math.min(1, dt * 0.8);
      cardV += ((cardOn ? 1 : 0) - cardV) * Math.min(1, dt * (cardOn ? 0.7 : 0.12));
      cardA += cardV * dt * 9.0;
      for (const c of cards) { if (c.cyl) c.cyl.roll(cardA); if (c.doff) c.doff.roll(-cardA * 0.4); }
      for (let k = 0; k < looms.length; k++) { const lm = looms[k]; if (!lm.m) continue; const v = k === deadLoom ? 0 : loomV; lm.m.by(0, v * 0.05 * Math.sin(t * 31 + lm.ph), 0); }
      if (presses[0]) presses[0].roll(t * 0.9 * loomV + 0.3); if (presses[1]) presses[1].roll(-t * 0.9 * loomV);
      // the metres: one for every three seconds the line runs at speed, kept for the visit
      if (cardV > 0.5) { frac += dt * cardV / 3; if (frac >= 1) { frac -= 1; bump(gm, key); bump(gm, 'sloe.felt.all'); } }
      counter.set(metres(), cardV > 0.5 ? frac : 0);
      // drips from the loft, now and then on their own
      dripT -= dt; if (dripT < 0 && sheets.length) { dripT = 3 + r.f(0, 5); startDrip(sheets[r.i(0, sheets.length - 1)], true); }
      if (fall) {
        fall.t += dt; const tf = Math.sqrt(2 * 6.0 / (info.g * 9.81)), k = Math.min(1, fall.t / tf);
        drop.to(fall.p + off * Math.pow(k, 1.5), YTOP - 6.0 * k * k, fall.auto ? (lq0 + lq1) / 2 : lq0 + 0.4);
        if (k >= 1) { drop.hide(true); if (!fall.auto) sfx(L, gm, 'sip', fall.p + off, 0.1, lq0 + 0.4, { vol: 0.25 }); fall = null; }
      }
    });
    roomBed(s, game, lot, info, {
      off: { bed: 'quiet', sound: { own: true, crowd: 0.2, add: [{ kind: 'machine', machine: 'fan', level: 0.35 }, { kind: 'water', water: 'drip', level: 0.5 }] } },
      run: { bed: 'shop', sound: { own: true, crowd: 1.2, add: [{ kind: 'machine', machine: 'loom', count: Math.max(1, looms.length - (deadLoom >= 0 ? 1 : 0)), level: 1.0 }, { kind: 'machine', machine: 'press', level: 0.45 }, { kind: 'sfx', names: ['shutter', 'brush', 'scissors'], perSecond: 0.25 }] } },
      full: { bed: 'shop', fade: 3, sound: { own: true, crowd: 1.5, add: [{ kind: 'machine', machine: 'grind', level: 1.3 }, { kind: 'machine', machine: 'loom', count: Math.max(1, looms.length), level: 1.1 }, { kind: 'machine', machine: 'press', level: 0.5 }, { kind: 'sfx', names: ['shutter', 'clunk', 'scissors'], perSecond: 0.3 }] } },
      offW: { bed: 'quiet', sound: { own: true, crowd: 0.1, bright: -1, level: 0.4, add: [{ kind: 'machine', machine: 'fan', level: 0.3 }] } },
      runW: { bed: 'shop', sound: { own: true, crowd: 0.5, bright: -1, level: 0.35, add: [{ kind: 'machine', machine: 'loom', count: Math.max(1, looms.length - 1), level: 0.8 }] } },
      fullW: { bed: 'shop', sound: { own: true, crowd: 0.6, bright: -1, level: 0.4, add: [{ kind: 'machine', machine: 'grind', level: 1.0 }, { kind: 'machine', machine: 'loom', count: Math.max(1, looms.length), level: 0.8 }] } },
    }, () => (!running ? 'off' : cardV > 0.3 || cardOn ? 'full' : 'run') + (wool ? 'W' : ''));
    s.onDispose(() => { cardOn = false; });

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    act(boxP + 0.5, 1.2, boxQ, 1.4, () => (!running ? 'Try the start lever' : cardOn ? 'Stop the carding line' : 'Throw the start lever'), (gm) => {
      if (!running) return tell(gm, firstOf(foreman), [open ? pick(seed + Math.floor(t), 5, CHANGE) : pick(seed, 6, FOREMAN_SHUT)]);
      cardOn = !cardOn; leverTo(cardOn);
      sfx(L, gm, 'clunk', boxP + 0.4, 1.0, boxQ, { vol: 0.7 });
      if (cardOn) toast(gm, pick(seed + tally(gm, key), 7, START));
      else toast(gm, pick(seed + tally(gm, key), 8, STOP));
    });
    act(boxP + 0.6, 1.5, boxQ + 0.3, 1.2, 'Read the yardage counter', (gm) => toast(gm, 'LINE TWO · METRES CARDED: ' + metres() + '. Of those, ' + tally(gm, key) + ' while you had the lever over. In Sloe this visit: ' + tally(gm, 'sloe.felt.all') + '.'));
    act(woolP, 1.2, 0.9, 1.3, () => (wool ? 'Take the ear wool out' : 'Take some ear wool'), (gm) => {
      wool = !wool;
      if (wool) { custom(gm, 'Free wool'); if (gm.inv && !gm.inv.has('sloe-ear-wool')) gm.inv.give('sloe-ear-wool'); toast(gm, pick(seed + Math.floor(t), 9, WOOL_IN)); }
      else toast(gm, pick(seed + Math.floor(t), 10, WOOL_OUT));
    });
    act(chalkP + off / 2, 1.2, lq0 - 0.5, 1.8, 'Watch a drip fall', (gm) => {
      startDrip(chalkP, false); found(gm, 'sloe-drip-trays');
      return tell(gm, 'The drying loft', [dripLine(cm, info.d0), pick(seed, 11, DRIP_MORE)]);
    });
    act(rollP, 1.2, rollQ0 - 0.5, 1.3, 'Feel a finished roll', (gm) => toast(gm, pick(seed + Math.floor(t / 7), 12, ROLL)));
    act(boardP, 1.6, D - 1.2, 1.8, 'Read the orders board', (gm) => tell(gm, 'Orders this week', ordersLines(seed, cm).concat([pick(seed, 13, ordersLines(seed + 1, cm))])));
    act(pa + (ctA === sideA ? 0.9 : -0.9), 1.0, q6 + 1.6, 1.3, 'Have tea from the trolley', async (gm) => {
      if (!open) return toast(gm, 'The urn is cold and the cups are stacked. ' + trolleyTally(seed));
      if (gm.wallet && !gm.wallet.spend(0.05, 'Tea, ' + name.toLowerCase())) return toast(gm, 'Tea is 0.05 and you are short of it. The trolley-hand pours you half a cup anyway.');
      bump(gm, key + '.tea'); sfx(L, gm, 'pour', pa, 1.0, q6 + 1.0, { vol: 0.4 });
      await tell(gm, 'The tea trolley', [trolleyTally(seed + tally(gm, key + '.tea')), pick(seed + tally(gm, key + '.tea'), 14, TEA)]);
    });
    act(boxP - 0.9, 1.4, boxQ - 0.6, 1.6, 'Speak to the foreman', (gm) => tell(gm, firstOf(foreman), open ? [pick(seed, 15, FOREMAN[rg]), pick(seed, 16, FOREMAN[rg].slice().reverse())] : [pick(seed, 17, FOREMAN_SHUT)]));
    if (rg === 'mill') act(hookP - 0.3, 1.2, 0.9, 1.4, 'Look at the aprons', (gm) => toast(gm, pick(seed, 18, APRONS)));
    else act(hookP - 0.2, 0.9, 1.4, 1.4, 'Look in the offcuts box', (gm) => toast(gm, pick(seed, 19, OFFCUTS)));

    s.zoneBox({ id: lot.id, place: 'sloe-feltmill', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: name.charAt(0) + name.slice(1).toLowerCase(), sub: info.name + ' · felt mill · ' + (open ? (rg === 'mill' ? 'two shifts' : 'the day shift') : 'shut for the night'), ambience: running ? 'shop' : 'quiet', reverb: 'hall', cell: info.key, headroom: H - 0.4 });
  } finally { T0.done(); }
});

export const place = { id: 'sloe-lots-special-feltmill', name: 'Sloe: the felt mill', order: 2, always: true, build() {} };
