// special.daydark: day-dark rooms (content/drums/sloe.md, section 5). About 24 by 20 m: a corridor with six felt-doored
// cubicles of about 3 by 4 m each side of it (two corridors, twenty-four rooms, in the largest), each with a bed, a
// hook, a jug and a small red lamp over the door, lit while somebody sleeps. A keeper's desk with the knock list at
// the entrance. The player may rest an hour: pay the afternoon's 0.20 (or nothing, if ill), the screen goes dark, the
// red lamp over number one comes on, and an hour later the keeper knocks twice, softly.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast, choose } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { SL, pick, someone, firstOf, regionOf, lookNow, within, hourOf, custom, tally, bump, sfx, mover, shell, digitBars, roomBed } from './lots_special_kit.js';
import { DARK_SUBS, RULES, KNOCKS, PRICES, priceWhy, REST, REST_ILL, LAMPS, KEEPER, KEEPER_OFF, nightMorning } from './lots_special_daydark_words.js';

const H = 3.2, EQ = 3.0;

registerLot('special.daydark', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'daydark ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = reg === 'mill' ? 'mill' : 'night';
    const look = lookNow(seed + info.style);
    const h0 = hourOf(game), byDay = within(h0, 8, 20), fill = byDay ? (rg === 'night' ? 0.85 : 0.5) : 0.12;
    const staffed = (gm) => within(hourOf(gm), 7, 21);
    // the plan: one corridor or two, the door, how long each cubicle is
    const pd = W * [0.5, 0.36, 0.64][seed % 3], dW = 1.4;
    const two = W >= 22.4 && (rg === 'night' || ((seed >>> 3) & 1) === 1);
    const cs = two ? [W / 2 - 5.3, W / 2 + 5.3] : [Math.max(5.3, Math.min(W - 5.3, W / 2 + ((seed >>> 4) % 3 - 1) * 2))];
    const nPer = Math.max(4, Math.min(6, Math.floor((D - EQ - 0.3) / 2.7))), cl = (D - EQ - 0.3) / nPer;
    const keeper = someone(r);
    const wallT = rg === 'night' ? SL.yew : '#4a4e4c', doorF = rg === 'night' ? SL.night : SL.bloom;

    // ---------------- the shell: felt floor, dark walls ----------------
    T0.lap('shell');
    const sh = await shell(L, lot, { H, floor: ['felt', rg === 'night' ? '#2e3430' : '#3a3e40'], ceil: ['panel', '#2a2e2c'], wall: mixHex(wallT, '#5a5e58', 0.4), dado: { h: 1.0, mat: 'felt', tint: shadeHex(wallT, 0.9) }, skirt: SL.night,
      door: [pd - dW / 2, dW, 2.3], wins: [], fin: Object.assign({}, look.fin), frame: look.pal.frame, doorTint: doorF,
      fascia: { kind: 'fascia', text: 'DAY-DARK ROOMS', sub: (info.name || '') + ' · ' + pick(seed, 1, DARK_SUBS[rg]), palette: look.pal.sign }, fasciaW: 3.6, glow: 0.6 }, T);
    const clip = sh.clip;

    // ---------------- the cubicles ----------------
    const cubs = [];
    let num = 0;
    for (let b = 0; b < cs.length; b++) for (const sd of [-1, 1]) for (let k = 0; k < nPer; k++) {
      num++;
      const q0 = EQ + k * cl, q1 = q0 + cl, forced = [3, 7, 9, 11].indexOf(num) >= 0;
      const occ = num === 1 ? false : byDay && forced ? true : r.f(0, 1) < fill;
      cubs.push({ c: cs[b], sd, k, q0, q1, qm: (q0 + q1) / 2, num, occ, open: !occ && (num === 1 || r.f(0, 1) < 0.6) });
    }
    // the walls: the entrance's back wall with the corridor mouths, outer walls, partitions, corridor walls with doors
    s.structure(() => {
      g.mat('plaster', mixHex(wallT, '#6a6e68', 0.35));
      let p = 0.2; const mouths = cs.map((c) => [c - 1.0, c + 1.0]).sort((a, b) => a[0] - b[0]);
      for (const m of mouths) { if (m[0] > p) L.box(p, 0, EQ - 0.06, m[0], H, EQ + 0.06); L.box(m[0], 2.4, EQ - 0.06, m[1], H, EQ + 0.06); p = m[1]; }
      if (p < W - 0.2) L.box(p, 0, EQ - 0.06, W - 0.2, H, EQ + 0.06);
      for (const c of cs) {
        for (const x of [c - 5.0, c + 5.0]) if (x > 0.4 && x < W - 0.4) L.box(x - 0.06, 0, EQ, x + 0.06, H, D - 0.2);
        for (let k = 1; k < nPer; k++) { const q = EQ + k * cl; L.box(c - 5.0, 0, q - 0.05, c - 1.0, H, q + 0.05); L.box(c + 1.0, 0, q - 0.05, c + 5.0, H, q + 0.05); }
      }
      for (const u of cubs) {
        const x = u.c + u.sd * 1.0;
        L.box(x - 0.05, 0, u.q0, x + 0.05, H, u.qm - 0.45); L.box(x - 0.05, 0, u.qm + 0.45, x + 0.05, H, u.q1); L.box(x - 0.05, 2.1, u.qm - 0.45, x + 0.05, H, u.qm + 0.45);
      }
    });
    await T();
    for (const c of cs) {
      for (const x of [c - 5.0, c + 5.0]) if (x > 0.4 && x < W - 0.4) L.solid(x - 0.06, 0, EQ, x + 0.06, H, D - 0.2);
      for (let k = 1; k < nPer; k++) { const q = EQ + k * cl; L.solid(c - 5.0, 0, q - 0.05, c - 1.0, H, q + 0.05); L.solid(c + 1.0, 0, q - 0.05, c + 5.0, H, q + 0.05); }
    }
    { let p = 0.2; for (const c of cs.slice().sort((a, b) => a - b)) { if (c - 1 > p) L.solid(p, 0, EQ - 0.06, c - 1.0, H, EQ + 0.06); p = c + 1.0; } if (p < W - 0.2) L.solid(p, 0, EQ - 0.06, W - 0.2, H, EQ + 0.06); }
    for (const u of cubs) {
      const x = u.c + u.sd * 1.0;
      L.solid(x - 0.05, 0, u.q0, x + 0.05, H, u.qm - 0.45); L.solid(x - 0.05, 0, u.qm + 0.45, x + 0.05, H, u.q1);
      if (!u.open) L.solid(x - 0.05, 0, u.qm - 0.45, x + 0.05, 2.1, u.qm + 0.45);
    }
    await T();
    T0.lap('walls');
    // ---------------- doors, red lamps, numbers and door slates on the corridor side ----------------
    const f0 = L.dirOf(1, 0), fq = L.dirOf(0, 1);
    const rq = (sd) => { const f = [f0[0] * sd, f0[1] * sd], rt = [-f[1], f[0]]; return rt[0] * fq[0] + rt[1] * fq[1] > 0 ? 1 : -1; };
    s.furniture(() => {
      for (const u of cubs) {
        const x = u.c + u.sd * 1.0, fc = x - u.sd * 0.056;
        g.mat('felt', doorF);
        if (u.open) L.box(Math.min(x, x + u.sd * 0.88), 0.01, u.qm - 0.45, Math.max(x, x + u.sd * 0.88), 2.08, u.qm - 0.41, { bevel: 0.01 });
        else L.box(x - 0.045, 0.01, u.qm - 0.44, x + 0.045, 2.08, u.qm + 0.44, { bevel: 0.01 });
        if (u.occ) g.mat('diffuser', '#ff2a18', { emissive: 3, lamp: true }); else g.mat('plain', '#3a1612');
        L.box(Math.min(fc, fc - u.sd * 0.07), 2.22, u.qm - 0.05, Math.max(fc, fc - u.sd * 0.07), 2.31, u.qm + 0.05, { bevel: 0.01 });
        // the number, painted above the lamp, read from the corridor
        g.mat('paint', '#d8d0b8');
        const digs = String(u.num).split('').map(Number), sz = 0.14, wd = digs.length * sz * 1.4, rs = rq(u.sd);
        digs.forEach((dg, i) => { for (const bb of digitBars(dg, 0.2)) { const a0 = u.qm + rs * (-wd / 2 + i * sz * 1.4 + bb[0] * sz), a1 = u.qm + rs * (-wd / 2 + i * sz * 1.4 + bb[2] * sz); L.box(Math.min(fc, fc - u.sd * 0.006), 2.42 + bb[1] * sz, Math.min(a0, a1), Math.max(fc, fc - u.sd * 0.006), 2.42 + bb[3] * sz, Math.max(a0, a1)); } });
        // the door slate, with its chalk
        g.mat('slate', SL.slate); L.box(Math.min(fc, fc - u.sd * 0.02), 1.32, u.qm + 0.56, Math.max(fc, fc - u.sd * 0.02), 1.52, u.qm + 0.84);
        if (u.occ || u.num === 9) { g.mat('paint', SL.chalk); for (let k = 0; k < 2 + (u.num % 2); k++) L.box(Math.min(fc, fc - u.sd * 0.024), 1.47 - k * 0.05, u.qm + 0.6, Math.max(fc, fc - u.sd * 0.024), 1.48 - k * 0.05, u.qm + 0.8 - (k % 2) * 0.06); }
        if (!u.open) { g.mat('brushed', SL.brass); L.box(Math.min(fc, fc - u.sd * 0.05), 1.0, u.qm + 0.3, Math.max(fc, fc - u.sd * 0.05), 1.04, u.qm + 0.38); }
      }
    });
    await T();
    // inside the open ones: a bed along the far wall, a hook, a jug on a shelf, a small red lamp
    s.furniture(() => {
      for (const u of cubs) {
        if (!u.open) continue;
        const pa = u.c + u.sd * 4.94, pb = u.c + u.sd * 3.0, b0 = u.q1 - 1.0, b1 = u.q1 - 0.1;
        g.mat('wood', SL.bark); L.box(Math.min(pa, pb), 0, b0, Math.max(pa, pb), 0.32, b1, { bevel: 0.02 });
        g.mat('felt', '#d8d2c2'); L.box(Math.min(pa, pb) + 0.03, 0.32, b0 + 0.03, Math.max(pa, pb) - 0.03, 0.46, b1 - 0.03, { bevel: 0.03 });
        g.mat('weave', rg === 'night' ? SL.bloom : SL.moss); { const m = u.c + u.sd * 3.9; L.box(Math.min(m, pb) + 0.01, 0.46, b0 + 0.01, Math.max(m, pb) - 0.01, 0.5, b1 - 0.01, { bevel: 0.02 }); }
        g.mat('knit', '#ece6d6'); { const m = u.c + u.sd * 4.6; L.box(Math.min(m, pa) + 0.02, 0.46, b0 + 0.15, Math.max(m, pa) - 0.02, 0.58, b1 - 0.15, { bevel: 0.05 }); }
        g.mat('wood', SL.bark); { const m = u.c + u.sd * 4.94; L.box(Math.min(m, m - u.sd * 0.25), 0.9, u.q0 + 0.1, Math.max(m, m - u.sd * 0.25), 0.93, u.q0 + 0.5); }
        g.mat('plain', '#c8c0b0'); L.cyl(u.c + u.sd * 4.8, 0.93, u.q0 + 0.3, 0.07, 0.2, { segs: 10 });
        g.mat('cast', SL.black); L.tube([[u.c + u.sd * 2.0, 1.7, u.q0 + 0.06], [u.c + u.sd * 2.0, 1.7, u.q0 + 0.14], [u.c + u.sd * 2.0, 1.78, u.q0 + 0.16]], 0.012, { segs: 4 });
        if (rg === 'mill' && (u.num % 2)) { g.mat('weave', '#d8ccb0'); L.sheet([u.c + u.sd * 1.85, 1.7, u.q0 + 0.16], [u.c + u.sd * 2.15, 1.7, u.q0 + 0.16], [u.c + u.sd * 2.17, 0.95, u.q0 + 0.18], [u.c + u.sd * 1.83, 0.95, u.q0 + 0.18], { nu: 1, nv: 2 }); }
        g.mat('plain', '#4a1a14'); { const m = u.c + u.sd * 4.94; L.box(Math.min(m, m - u.sd * 0.06), 1.3, b1 - 0.5, Math.max(m, m - u.sd * 0.06), 1.4, b1 - 0.4); }
      }
    });
    for (const u of cubs) if (u.open) { const pa = u.c + u.sd * 4.94, pb = u.c + u.sd * 3.0; L.solid(Math.min(pa, pb), 0, u.q1 - 1.0, Math.max(pa, pb), 0.5, u.q1 - 0.1); }
    // number one's lamp, lit while the player rests
    const u1 = cubs[0], x1 = u1.c + u1.sd * 1.0 - u1.sd * 0.056;
    const lamp1 = mover(L, [x1, 2.26, u1.qm], (Hh) => { Hh.G.mat('diffuser', '#ff2a18', { emissive: 3, lamp: true }); Hh.box(Math.min(x1, x1 - u1.sd * 0.075), 2.215, u1.qm - 0.055, Math.max(x1, x1 - u1.sd * 0.075), 2.315, u1.qm + 0.055); }, { radius: 0.3 });
    if (lamp1) lamp1.hide(true);
    await T();
    T0.lap('cubicles');
    // ---------------- the entrance: the keeper's desk and knock list, the rules, the prices, the waiting bench ----------------
    const segs = []; { let p = 0.2; for (const c of cs.slice().sort((a, b) => a - b)) { if (c - 1 - p > 1.2) segs.push([p, c - 1.0]); p = c + 1.0; } if (W - 0.2 - p > 1.2) segs.push([p, W - 0.2]); }
    const segMid = (sg) => (sg[0] + sg[1]) / 2;
    const onWall = (p, m) => segs.some((sg) => p > sg[0] + m && p < sg[1] - m);
    let dx = null; for (const c of [pd - 2.4, pd + 2.4, pd - 3.4, pd + 3.4].concat(segs.map(segMid))) if (dx === null && onWall(c, 0.8) && Math.abs(c - pd) > 1.9) dx = c;
    if (dx === null) dx = pd - 2.4;
    const sdx = dx < W / 2 ? 1 : -1, cand = [1.3, 2.3, 3.3, -1.3, -2.3, -3.3, 4.3, -4.3].map((k) => dx + sdx * k).filter((p) => onWall(p, 0.35));
    const rulesP = cand.length ? cand[0] : dx + 1.3, priceP = cand.find((p) => Math.abs(p - rulesP) > 0.95) || rulesP + 1.0;
    s.furniture(() => {
      g.mat('wood', SL.bark); L.box(dx - 0.7, 0.72, 1.6, dx + 0.7, 0.77, 2.2, { bevel: 0.01 }); L.box(dx - 0.68, 0, 1.62, dx + 0.68, 0.72, 1.68);
      g.mat('plain', '#e6dcc0'); L.box(dx - 0.2, 0.77, 1.75, dx + 0.2, 0.79, 2.05);
      g.mat('slate', SL.slate); for (let k = 0; k < 4; k++) L.box(dx - 0.75 + k * 0.4, 1.0, EQ - 0.09, dx - 0.45 + k * 0.4, 1.22, EQ - 0.07);
    });
    L.solid(dx - 0.7, 0, 1.6, dx + 0.7, 0.8, 2.2);
    L.prop('chair', dx, 0, 2.55, Math.PI, { wood: SL.bark, back: 'slat' }, { noSpots: true });
    const bP = pd + (dx < pd ? 2.2 : -2.2);
    L.prop('bench', bP, 0, 0.75, 0, { w: 1.6, wood: SL.bark }, { noSpots: true });
    await T();
    L.sign({ kind: 'chalk', title: 'KNOCK LIST', lines: KNOCKS }, dx, 1.75, EQ - 0.08, [0, -1], { w: 0.62, h: 0.9 });
    await T();
    // the rules: a card in a frame with ruled lines, read by hand (a painted sign here costs a whole slice)
    s.furniture(() => {
      g.mat('wood', SL.bark); L.box(rulesP - 0.25, 1.22, EQ - 0.1, rulesP + 0.25, 1.88, EQ - 0.06);
      g.mat('plain', '#e6dcc0'); L.box(rulesP - 0.21, 1.26, EQ - 0.11, rulesP + 0.21, 1.84, EQ - 0.1);
      g.mat('paint', '#3a3430'); L.box(rulesP - 0.12, 1.76, EQ - 0.115, rulesP + 0.12, 1.79, EQ - 0.11);
      for (let k = 0; k < 7; k++) L.box(rulesP - 0.17, 1.66 - k * 0.055, EQ - 0.115, rulesP + 0.17 - (k % 3) * 0.05, 1.67 - k * 0.055, EQ - 0.11);
    });
    L.sign({ kind: 'board', title: 'PRICES', lines: PRICES.split(' · ') }, priceP, 1.6, EQ - 0.08, [0, -1], { w: 0.8, h: 0.6 });
    await T();
    T0.lap('entrance');

    // ---------------- light: kept low; dim bulbs down the corridors, a globe at the door, the keeper's lamp ----------------
    for (const c of cs) for (const f of [0.3, 0.78]) L.lamp('bulb', c, H - 0.12, EQ + (D - EQ) * f, { clip, power: byDay ? 0.22 : 0.34, K: 2400, range: 5 });
    L.lamp('globe', pd, H - 0.3, 1.5, { drop: 0.1, K: 2600, power: 0.4, clip, r: 0.1 });
    L.lamp('bulb', dx + 0.5, 1.0, 1.9, { clip, power: staffed(game) ? 0.3 : 0.08, K: 2600, range: 3 });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#4e5450', ground: '#2e2e2a', power: 0.2 });
    await T();
    T0.lap('light');

    // ---------------- people: the keeper at the desk, someone on the bench waiting for a room ----------------
    if (staffed(game)) L.spot('counter', dx, 0, 2.5, Math.PI, { tags: ['daydark', 'keeper'] });
    if (byDay) L.spot('sit', bP + (r.f(0, 1) < 0.5 ? -0.4 : 0.4), 0.46, 0.75, 0, { tags: ['daydark', 'wait', 'quiet'] });
    L.path([[pd, -0.7], [pd, 1.2], [cs[0], 2.6], [cs[0], D - 0.8]], { width: 1.0 });
    if (cs.length > 1) L.path([[pd, 1.2], [cs[1], 2.6], [cs[1], D - 0.8]], { width: 1.0 });
    await T();

    // ---------------- the room's sound; resting an hour ----------------
    let resting = false;
    roomBed(s, game, lot, info, {
      day: { bed: 'quiet', sound: { own: true, crowd: 0, bright: -1, level: 0.6, add: [{ kind: 'machine', machine: 'fan', level: 0.12 }, { kind: 'sfx', names: ['door'], every: 45, gain: 0.3 }, { kind: 'sfx', names: ['knock'], every: 70, gain: 0.25 }] } },
      night: { bed: 'quiet', sound: { own: true, crowd: 0.05, bright: -1, level: 0.6, add: [{ kind: 'machine', machine: 'fan', level: 0.15 }] } },
      rest: { bed: 'quiet', fade: 1.0, sound: { own: true, crowd: 0, bright: -1, level: 0.4, add: [{ kind: 'air', level: 0.2 }] } },
    }, () => (resting ? 'rest' : within(hourOf(game), 8, 20) ? 'day' : 'night'));

    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    const wait = (ms) => new Promise((res) => setTimeout(res, ms));
    act(u1.c + u1.sd * 0.4, 1.2, u1.qm, 1.3, 'Rest an hour', async (gm) => {
      if (resting) return;
      const who = staffed(gm) ? firstOf(keeper) : 'A slate on the desk';
      const v = await choose(gm, who, staffed(gm) ? '"A room? Number one is free, and warm."' : 'AT NIGHT THE ROOMS ARE DARK AND FREE TO THE ILL.', [
        { label: 'Rest an hour', sub: 'an afternoon', cost: 0.2, value: 'pay' },
        { label: 'Rest an hour: I am ill', sub: 'ill: free', value: 'ill' },
      ]);
      if (v === null || v === undefined) return;
      if (v === 'pay' && gm.wallet && !gm.wallet.spend(0.2, 'A day-dark room')) return toast(gm, 'An afternoon is 0.20 and you are short. "Ill, then?" the keeper asks, kindly.');
      resting = true; if (lamp1) lamp1.hide(false);
      sfx(L, gm, 'door', u1.c + u1.sd * 1.0, 1.2, u1.qm, { vol: 0.25 });
      if (gm.ui && gm.ui.fade) await gm.ui.fade(true, 0.9);
      if (gm.clock && typeof gm.clock.minutes === 'number') { gm.clock.minutes += 60; if (gm.clock.minutes >= 1440) { gm.clock.minutes -= 1440; gm.clock.day++; } if (gm.events) gm.events.emit('clock:jump'); }
      await wait(900); sfx(L, gm, 'knock', u1.c + u1.sd * 1.0, 1.3, u1.qm, { vol: 0.35 }); await wait(650); sfx(L, gm, 'knock', u1.c + u1.sd * 1.0, 1.3, u1.qm, { vol: 0.35 }); await wait(700);
      if (gm.ui && gm.ui.fade) await gm.ui.fade(false, 1.0);
      resting = false; if (lamp1) lamp1.hide(true);
      const n = bump(gm, 'sloe.dark.rest'), lines = [];
      if (v === 'ill') lines.push(pick(seed + n, 70, REST_ILL));
      lines.push(pick(seed + n, 71, REST));
      const nm = nightMorning(hourOf(gm)); if (nm && rg === 'night') { lines.push(nm); custom(gm, 'Night morning'); }
      await tell(gm, 'Number one', lines);
    });
    act(dx, 1.4, EQ - 0.6, 1.3, 'Read the knock list', (gm) => tell(gm, 'The knock list', KNOCKS));
    act(rulesP, 1.4, EQ - 0.6, 1.0, 'Read the rules', (gm) => { const n = bump(gm, 'sloe.dark.rules'); toast(gm, RULES[(seed + n) % RULES.length]); });
    act(priceP, 1.4, EQ - 0.6, 1.0, 'Read the prices', (gm) => toast(gm, PRICES + '. ' + priceWhy(seed, tally(gm, 'sloe.dark.rules'))));
    act(cs[0], 1.8, EQ + (D - EQ) * 0.5, 2.0, 'Look at the red lamps', (gm) => toast(gm, pick(seed + Math.floor(hourOf(gm) * 2), 72, LAMPS)));
    act(dx, 1.2, 1.2, 1.3, () => (staffed(game) ? 'Speak to the keeper' : 'Look at the desk'), (gm) => {
      if (!staffed(gm)) return toast(gm, pick(seed + Math.floor(hourOf(gm)), 73, KEEPER_OFF));
      const nm = nightMorning(hourOf(gm));
      return tell(gm, firstOf(keeper), nm && rg === 'night' ? [nm] : [pick(seed + Math.floor(hourOf(gm) * 3), 74, KEEPER[rg])]);
    });

    const occN = cubs.filter((u) => u.occ).length;
    s.zoneBox({ id: lot.id, place: 'sloe-daydark', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: 'Day-dark rooms', sub: (info.name || '') + ' · ' + occN + ' of ' + cubs.length + ' asleep', ambience: 'quiet', reverb: 'felt', cell: info.key, headroom: H - 0.3 });
  } finally { T0.done(); }
});

export const place = { id: 'sloe-lots-special-daydark', name: 'Sloe: the day-dark rooms', order: 2, always: true, build() {} };
