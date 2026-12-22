// centre.facing: Carillon's facing hall, in the peal, felt and ringside blocks (content/drums/carillon.md, section 5).
// Laid like choir stalls: two tiers of narrow tables down each long side, the back tier a step higher, a clear middle for
// the trolleys, the pass in the middle of the inner wall, the lid wall at the near end and the choir step at the far end.
// Peal: as designed, with the block choir's round before supper on its night and hand bells at practice.
// Felt: felt screens cut the stalls into bays of twelve; no round; the step is a quiet reading end.
// Ringside: a ring counter with stools at the far end, open all hours, and night stew from midnight.
import { registerLot, say } from '../../city/lots.js';
import { FELT } from '../../places/street_parts.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, shell, passPlan, passAndKitchen, stallRun, lidWall, slate, eatAt, custom, find, fmt, bellAt, pipeAt, CA, ST, T, FH, CH, GLZ, seating, inHall, choose, trisOf, testHook, runs, freeOf } from './lots_centre_kit.js';
import { AGAIN, ASK, AUNTS, BAY, COLOURS, COUNTER, GIN, GUEST, LIDS, MEAL, PETITION, ROTA, ROUND, SLATES, STEP, STEP_OFF, STEW, STEW_PRICE, STEW_SHUT } from './lots_centre_words.js';

// the block choir's night and colours, from the block's seed: about half the choirs sing on a night the guest is here
export function choirOf(C) {
  const nights = ['Wednesday', 'Friday', 'Saturday', 'Tuesday', 'Monday', 'Wednesday', 'Sunday', 'Friday', 'Saturday'];
  const col = COLOURS[(C.lot.seed >>> 3) % COLOURS.length];
  return { weekday: nights[(C.lot.seed >>> 5) % nights.length], colours: col[0], c1: col[1], c2: col[2], n: 20 + ((C.lot.seed >>> 7) % 41) };
}

async function buildFacing(s, lot, plan, game, tick) {
  const T0 = performance.now(), log = game.params && game.params.citylog, tris0 = log ? trisOf(s) : 0;
  const C = centre(s, lot, plan, game), { L, g, W, D, info } = C;
  const kind = C.rid === 'felt' ? 'felt' : C.rid === 'ringside' ? 'ringside' : 'peal';
  const felt0 = FELT[0] || CA.charcoal, felt1 = FELT[1 % FELT.length] || CA.plum, felt2 = FELT[2 % FELT.length] || CA.oatmeal;
  const choir = choirOf(C);
  const P = passPlan(C, 3.6) || { pc: Math.min(W - 8, 30), pass: [Math.min(W - 8, 30) - 1.8, Math.min(W - 8, 30) + 1.8], door: null, back: [] };
  // the far end: the choir step, or (ringside) the ring counter
  const stepD = 4.0, ring = kind === 'ringside' ? { u1: W - T - 1.7, u0: W - T - 1.7 - Math.min(11, W * 0.2) } : null;
  const endU = ring ? ring.u0 - 1.9 : W - T - stepD - 0.6, startU = T + 1.5;
  // the stall runs: the court side unbroken but for cross gaps; the inner side broken at the pass and the kitchen door
  const side0 = runs(startU, endU, 12.4, 1.4);
  const busy1 = [[P.pass[0] - 1.6, P.pass[1] + 1.6]]; if (P.door !== null) busy1.push([P.door - 1.1, P.door + 1.1]);
  const side1 = []; for (const f of freeOf(busy1, startU, endU)) side1.push(...runs(f[0], f[1], 12.4, 1.4));
  const gaps = [startU - 0.7]; for (let i = 1; i < side0.length; i++) gaps.push((side0[i - 1][1] + side0[i][0]) / 2);
  const shellO = { rail: true, gaps, back: P.back, ceil: kind === 'felt' ? felt2 : CA.oatmeal, baffle: kind === 'felt' ? felt0 : shadeHex(CA.oatmeal, 0.8),
    sub: kind === 'felt' ? 'quiet hall · talk to your bay' : kind === 'ringside' ? 'the counter never shuts' : 'two sides that face, and a lid for every seat',
    dado: { h: kind === 'felt' ? 1.3 : 1.1, mat: kind === 'felt' ? 'felt' : 'wood', tint: kind === 'felt' ? felt0 : CA.umber } };
  const sh = shell(C, shellO);
  if (tick) await tick();
  // the pass and the kitchen behind it
  const enamel = kind === 'felt' ? CA.charcoal : kind === 'ringside' ? CA.indigo : CA.plum;
  if (C.k) await passAndKitchen(C, P, { enamel, tile: kind === 'ringside' ? CA.pewter : CA.cream, kfloor: kind === 'felt' ? '#5a5850' : CA.slate }, tick);
  else { C.block(P.pass[0], 0, D - 0.75, P.pass[1], 0.94, D - T, 'wood', CA.umber, { bevel: 0.01 }); C.spot('counter', P.pc, 0, D - 0.4, Math.PI, { tags: ['hall', 'cook', 'pass'] }); }
  // the stalls
  const stallO = { wood: kind === 'ringside' ? '#5e5048' : CA.umber, top: kind === 'felt' ? '#8a7a66' : '#a08466', cushion: kind === 'felt' ? felt0 : kind === 'peal' ? felt1 : null,
    screens: kind === 'felt' ? 6 : 0, screen: [felt0, felt2, felt0], set: kind === 'ringside' ? 0.25 : 0.5, mat: kind === 'felt' ? felt2 : CA.oatmeal };
  for (const rn of side0) await stallRun(C, 0, rn[0], rn[1], stallO, tick);
  for (const rn of side1) await stallRun(C, 1, rn[0], rn[1], stallO, tick);
  const seats = C.seats;
  // the lid wall on the near end wall
  const lids = lidWall(C, { rows: 9, q0: 1.75, q1: D - 1.0 });
  if (tick) await tick();
  // the middle: a runner down it, trolleys parked, the answer slates at each end
  const mq0 = T + ST.depth, mq1 = D - T - ST.depth, mq = (mq0 + mq1) / 2;
  g.mat('felt', kind === 'felt' ? felt0 : mixHex(CA.oatmeal, felt1, 0.25)); C.box(startU, 0.004, mq - 0.9, endU, 0.012, mq + 0.9, { faces: 'Y' }); s.flush({ tier: 's' });
  const trolU = [P.pc + 2.6, startU + 6.5, endU - 3.0].filter((u) => u > startU + 2 && u < endU - 2);
  for (let i = 0; i < trolU.length; i++) C.prop('hall.trolley', trolU[i], 0, mq + (i % 2 ? 0.9 : -0.9), 0, {});
  const pairs = (SLATES[kind === 'peal' ? 'any' : kind] || []).concat(SLATES.any), pa = pairs[lot.seed % pairs.length], pb = pairs[(lot.seed >>> 4) % pairs.length];
  slate(C, startU + 0.9, mq, 1, pa, true);
  slate(C, endU - 0.4, mq, -1, pb, false);
  if (tick) await tick();
  // lamps: pendants over each table line (felt: cloth lanterns slung low), tube lights down the middle
  const K = kind === 'felt' ? 2900 : kind === 'ringside' ? 3700 : 3400;
  const lampName = kind === 'felt' ? 'lots-halls.lantern' : kind === 'ringside' ? 'lots-halls.globe' : 'lots-halls.pendant';
  for (const side of [0, 1]) for (const rn of (side ? side1 : side0)) for (let u = rn[0] + 1.2; u < rn[1] - 0.4; u += kind === 'felt' ? 3.72 : 2.48) {
    for (const t of [0, 1]) { const tq = t ? ST.fTable : ST.bTable; C.prop(lampName, u + t * 1.24, CH, C.q(side, (tq[0] + tq[1]) / 2), 0, kind === 'felt' ? { drop: 1.0, r: 0.2, col: mixHex('#f2c890', felt2, 0.3) } : kind === 'ringside' ? { drop: 0.7, r: 0.13 } : { drop: 0.85, shade: felt1 }); }
  }
  const segs = runs(startU - 1, endU + 0.5, 15, 0), pw = kind === 'felt' ? 1.3 : 1.9;
  const mids = []; for (const sg of segs) mids.push(C.light(sg[0] + 0.8, 2.45, mq, { to: [sg[1] - 0.8, 2.45, mq], type: 'tube', K, power: pw, range: 7.5, radius: 1.2 }));
  L.ambient(0, 0, 0, W, CH, D, { sky: mixHex('#f2e6d0', felt2, 0.3), ground: '#7a6a58', power: kind === 'felt' ? 0.12 : 0.18, lamp: true, soft: 3 });
  if (tick) await tick();
  return { C, kind, choir, P, sh, side0, side1, seats, lids, mq, startU, endU, ring, stepD, trolU, pa, pb, K, mids, felt0, felt1, felt2, T0, tris0, log };
}

// The far end. Peal: the choir step with music stands and the sashes on their hooks. Felt: the quiet end, armchairs
// and felt three deep. Ringside: the ring counter with its stools.
async function farEnd(X, tick) {
  const { C, kind, choir } = X, { g, s, W, D } = C;
  if (X.ring) return ringCounter(X, tick);
  const u0 = W - T - X.stepD, mid = D / 2;
  C.block(u0, 0, T, W - T, 0.3, D - T, 'wood', shadeHex(CA.umber, 0.82), { bevel: 0.012 });
  g.mat('cast', CA.bronze, { rough: -0.2 }); C.box(u0 - 0.01, 0.27, T, u0 + 0.03, 0.305, D - T); s.flush({ tier: 's', cast: true });
  C.block(u0 - 0.36, 0, mid - 1.4, u0, 0.15, mid + 1.4, 'wood', shadeHex(CA.umber, 0.95), { bevel: 0.01 });
  const uw = W - T - 0.02, ua = -C.aU;           // the end wall, and facing back down the hall
  X.stepU = u0 + X.stepD / 2; X.perform = [];
  if (kind === 'peal') {
    // the sash rail: a bronze bar, the choir's sashes on hooks in its two colours, a few out on a Thursday
    g.mat('cast', CA.bronze, { rough: -0.2 }); C.tube([[uw - 0.06, 1.85, 1.2], [uw - 0.06, 1.85, D - 1.2]], 0.018, { segs: 6 }); s.flush({ tier: 's' });
    const nS = Math.min(36, Math.round(choir.n * 0.8)), dq = (D - 2.8) / nS;
    for (const col of [choir.c1, choir.c2]) { g.mat('felt', col); for (let i = 0; i < nS; i++) { if ((i % 2 === 0) !== (col === choir.c1) || (i * 13 + C.salt) % 7 === 0) continue; const q = 1.4 + (i + 0.5) * dq; C.box(uw - 0.09, 1.05, q - 0.045, uw - 0.07, 1.85, q + 0.045); } s.flush({ tier: 'd' }); }
    // music stands in two shallow arcs, the conductor's box, the pitch pipe on its stand
    g.mat('cast', '#2e2a28');
    for (let i = 0; i < 8; i++) {
      const row = i < 4 ? 0 : 1, k = i % 4, q = mid + (k - 1.5) * 2.2, u = u0 + 1.2 + row * 1.3 + Math.abs(k - 1.5) * 0.35;
      C.tube([[u, 0.3, q], [u, 1.35, q]], 0.012, { segs: 4 }); C.box(u - 0.04, 1.3, q - 0.24, u + 0.02, 1.62, q + 0.24);
      X.perform.push([u + 0.45, q]);
    }
    s.flush({ tier: 's' });
    C.block(u0 + 0.3, 0.3, mid - 0.4, u0 + 0.9, 0.5, mid + 0.4, 'wood', CA.umber, { bevel: 0.01 });
    g.mat('cast', CA.bronze, { rough: -0.25 }); C.cyl(u0 + 0.6, 0.5, mid + 1.0, 0.012, 0.9, { segs: 5 }); C.cyl(u0 + 0.6, 1.4, mid + 1.0, 0.04, 0.03, { segs: 10 }); s.flush({ tier: 's' });
    for (const p of X.perform.slice(0, 6)) C.spot('perform', p[0], 0.3, p[1], ua, { tags: ['hall', 'sing'] });
    C.light(u0 + 1.6, CH - 0.3, mid, { K: 3100, power: 1.6, range: 6, type: 'point' });
  } else {
    // the quiet end: felt hung three layers deep on the end wall, two armchairs, a lamp, a trolley of books
    for (let l = 0; l < 3; l++) { g.mat('felt', [X.felt0, X.felt2, X.felt0][l]); for (let q = 1.0 + l * 0.35; q < D - 1.2; q += 1.4) C.box(uw - 0.05 - l * 0.06, 0.32, q, uw - 0.03 - l * 0.06, 3.0 - l * 0.12, q + 1.15); }
    s.flush({ tier: 's' });
    for (const k of [-1, 1]) {
      const q = mid + k * 1.6, u = u0 + 1.6;
      C.prop('lots-halls.chair', u, 0.3, q, ua, { wood: CA.umber });
      C.spot('sit', u, 0.75, q, ua, { tags: ['hall', 'read'] });
    }
    C.block(u0 + 1.3, 0.3, mid - 0.3, u0 + 1.9, 0.82, mid + 0.3, 'wood', CA.umber, { bevel: 0.01 });
    C.prop('lots-halls.tablelamp', u0 + 1.6, 0.82, mid, 0, { shade: X.felt2 });
    C.prop('hall.trolley', u0 + 2.9, 0.3, D - 1.6, 0, {});
    C.light(u0 + 1.6, 1.6, mid, { K: 2500, power: 0.9, range: 4.5, type: 'point' });
  }
  if (tick) await tick();
}

// Ringside: the ring counter at the far end, open all hours, stools all round, three pots on the hob inside.
async function ringCounter(X, tick) {
  const { C } = X, { g, s, D } = C, { u0, u1 } = X.ring, q0 = 3.3, q1 = D - 3.3, th = 0.62, top = 1.02, qm = (q0 + q1) / 2;
  const arms = [[u0, q0, u1, q0 + th], [u0, q0 + th, u0 + th, q1 - th], [u1 - th, q0 + th, u1, q1 - th], [u0, q1 - th, (u0 + u1) / 2 - 0.5, q1], [(u0 + u1) / 2 + 0.5, q1 - th, u1, q1]];
  for (const a of arms) {
    g.mat('wood', '#5e5048'); C.box(a[0] + 0.04, 0, a[1] + 0.04, a[2] - 0.04, top - 0.04, a[3] - 0.04, { aoBottom: 0.6 });
    g.mat('brushed', CA.pewter, { rough: 0.25 }); C.box(a[0] - 0.05, top - 0.04, a[1] - 0.05, a[2] + 0.05, top, a[3] + 0.05, { bevel: 0.006 });
    g.mat('cast', CA.bronze, { rough: -0.2 }); C.box(a[0], 0.12, a[1] - 0.06, a[2], 0.15, a[1] - 0.02);
    s.flush({ tier: 's', cast: true }); C.solid(a[0] - 0.05, 0, a[1] - 0.05, a[2] + 0.05, top, a[3] + 0.05);
  }
  // the hob in the middle, three pots, the night loaf's warm drawer
  C.block(u0 + 2.2, 0, qm - 0.5, u1 - 2.2, 0.9, qm + 0.5, 'brushed', '#4a4642', { bevel: 0.01 });
  for (let i = 0; i < 3; i++) C.prop('lots-halls.pot', u0 + 3.2 + i * ((u1 - u0 - 6.4) / 2), 0.9, qm, 0, { r: 0.2, h: 0.32 });
  C.spot('work', u0 + 3.0, 0, qm - 0.9, Math.PI, { tags: ['hall', 'cook'] }); C.spot('work', u1 - 3.0, 0, qm + 0.9, 0, { tags: ['hall', 'serve'] });
  // stools all round
  const stools = [];
  const run = (ua, ub, q, a, alongQ) => { const n = Math.floor(Math.abs(ub - ua) / 0.6); for (let i = 0; i < n; i++) { const v = ua + (i + 0.5) * (ub - ua) / n; stools.push(alongQ ? { u: q, q: v, a } : { u: v, q, a }); } };
  run(u0 + 0.3, u1 - 0.3, q0 - 0.42, 0, false); run(u0 + 0.3, (u0 + u1) / 2 - 0.8, q1 + 0.42, Math.PI, false); run((u0 + u1) / 2 + 0.8, u1 - 0.3, q1 + 0.42, Math.PI, false);
  run(q0 + 0.3, q1 - 0.3, u0 - 0.42, C.aU, true); run(q0 + 0.3, q1 - 0.3, u1 + 0.42, -C.aU, true);
  for (const st of stools) { C.prop('lots-halls.stool', st.u, 0, st.q, st.a, { h: 0.74, wood: CA.umber }); st.y = 0.29; st.eyeUp = 0; st.spot = C.spot('sit', st.u, 0.74, st.q, st.a, { tags: ['hall', 'eat', 'counter'] }); }
  for (let i = 0; i < stools.length; i += 3) C.prop('lots-halls.place', stools[i].u + Math.sin(stools[i].a) * 0.45 * C.dir, top, stools[i].q + Math.cos(stools[i].a) * 0.45, stools[i].a + Math.PI, { mat: CA.slate, glaze: CA.cream, lid: GLZ[i % GLZ.length] });
  X.stools = stools;
  // a ring of opal globes over the counter, and one long light
  for (let u = u0 + 0.8; u < u1 - 0.5; u += 1.6) for (const q of [q0 + 0.3, q1 - 0.3]) C.prop('lots-halls.globe', u, CH, q, 0, { drop: 1.1, r: 0.12 });
  C.light(u0 + 0.6, 2.4, qm, { to: [u1 - 0.6, 2.4, qm], type: 'tube', K: 3300, power: 2.2, range: 6.5, radius: 1.6, lamp: false });          // open all hours: it never dims
  if (tick) await tick();
}

// What a guest can do here, what is heard, and when.
function uses(X) {
  const { C, kind, choir, P, mq, startU, endU, lids } = X, { s, L, D, W, info, lot } = C, F = C.F, pk = C.pick;
  const ask = ASK[kind] || ASK.peal, key = 'hall:' + info.key, gv = { weekday: choir.weekday, colours: choir.colours, n: String(choir.n), block: info.name };
  // seats: stand back up into the middle
  for (const st of X.seats) { st.standQ = st.side ? mq + 1.1 : mq - 1.1; }
  const allSeats = X.seats.concat(X.stools || []);
  for (const st of (X.stools || [])) { st.standQ = st.q - Math.cos(st.a) * 0.6; st.standU = st.u - Math.sin(st.a) * 0.6 * C.dir; }
  let bayTold = false;
  const sit = seating(C, allSeats, { onSit: async (gm, st) => {
    if (kind === 'felt' && !bayTold && st.side !== undefined) { bayTold = true; await say(gm, 'Your bay', [pk(31, BAY)]); }
    else if (st.y > 0.2 && st.y < 0.35 && kind === 'ringside') await say(gm, 'The counter', [pk(33, COUNTER)]);
  } });
  const guestSeat = () => sit.pick((st) => (st.side === 0 ? 0 : 6) + Math.abs(st.u - P.pc) * 0.4 + (st.tier ? 0 : 1.5));
  const choirNow = (gm) => kind === 'peal' && gm.clock && gm.clock.dayName && gm.clock.dayName() === choir.weekday && gm.clock.hours >= 18.4 && gm.clock.hours < 19.3;
  // the round: the singers split across the stalls; the lids come off together when it ends
  let roundOn = false, roundDone = -1, choirLoop = null;
  const round = async (gm, force) => {
    const dd = gm.clock ? gm.clock.day : 0;
    if (roundOn || (roundDone === dd && !force)) return; roundOn = true; roundDone = dd;
    if (choirLoop && choirLoop.set) choirLoop.set({ vol: 0.75 });
    pipeAt(gm, C, X.stepU || W - 3, 1.4, D / 2, 65, { length: 2.2, vol: 0.45 });
    if (gm.ui && gm.ui.card) gm.ui.card({ kicker: info.hall + ' · the ' + info.name + ' choir', title: 'The round before supper', text: F(ROUND[0], gv), dur: 9 });
    custom(gm, 'Sing it back');
    setTimeout(() => {
      if (choirLoop && choirLoop.set) choirLoop.set({ vol: 0.12 });
      for (let i = 0; i < 9; i++) C.sfx(gm, i % 3 ? 'lid-up' : 'cutlery', startU + (endU - startU) * ((i * 37) % 9) / 9, 1.0, i % 2 ? 2.4 : D - 2.4, { vol: 0.35, delay: i * 0.07 });
      if (gm.ui) gm.ui.toast(F(ROUND[1], gv), { kind: 'info', dur: 6 });
      roundOn = false;
    }, 32000);
  };
  // the pass: supper on guest-right, and what each quarter offers a guest besides
  C.interact({ u: P.pc, q: D - 1.25, y: 1.15, radius: 2.0, kind: 'talk', prompt: 'Ask at the pass', onUse: async (gm) => {
    const hr = gm.clock ? gm.clock.hours : C.hr; custom(gm, 'Guest-right'); custom(gm, 'Lids');
    if (kind === 'ringside' && hr < 6) { await say(gm, info.hall, STEW_SHUT); return; }
    const eaten = gm.flags[key], lines = eaten ? [pk(41, AGAIN)] : [F(pk(11, ask)), pk(13, GUEST)];
    if (choirNow(gm) && !eaten) lines.push('Tonight is the choir’s night. Lids stay on until the round ends.');
    await say(gm, C.V.first, lines);
    if (kind === 'peal' && !gm.flags['carillon-part']) {
      const part = await choose(gm, C.V.first, 'What part do you sing?', [{ label: 'Treble', value: 'treble' }, { label: 'Alto', value: 'alto' }, { label: 'Tenor', value: 'tenor' }, { label: 'Bass', value: 'bass' }, { label: 'None', value: 'none' }]);
      if (part) { gm.flags['carillon-part'] = part; await say(gm, C.V.first, [part === 'none' ? '"None" is an answer. You will sing by Thursday anyway, everybody does.' : 'A ' + part + '. Good. There is always a stall short of ' + part + 's. Sit with them and they will hand you the line.']); }
    }
    if (kind === 'felt' && gm.inv && !gm.inv.has('ear-plugs')) { await say(gm, C.V.first, ['Take a twist of plugs from the hook. For Thursday, or for the bay next door. Refusing them is allowed.']); gm.inv.give('ear-plugs'); custom(gm, 'Plugs at the desk'); }
    eatAt(gm, C, 'You lift the lid at ' + info.hall + ', ' + info.name + '.');
    if (kind === 'peal') bellAt(gm, C, P.pc + 1.4, 1.6, D - 0.4, 77, { size: 'hand', vol: 0.6 });
    else if (kind === 'felt') bellAt(gm, C, P.pc + 1.4, 1.6, D - 0.4, 77, { size: 'hand', vol: 0.35, muffled: true });
    else C.sfx(gm, 'plate', P.pc, 1.0, D - 0.4, { vol: 0.4 });
    if (choirNow(gm)) round(gm);
    const st = guestSeat(); if (st) sit.sitAt(gm, st);
  } });
  // the menu board beside the pass
  const mb = P.pass[1] + 0.85, dish = info.dish[0].charAt(0).toUpperCase() + info.dish[0].slice(1);
  const menu = [dish + ' ' + MEAL.toFixed(2), 'Whatever the aunts made ' + AUNTS, 'Gin, after six ' + GIN].concat(kind === 'ringside' ? ['Night stew, from midnight ' + STEW_PRICE.toFixed(2)] : []).concat(['Free on guest-right']);
  C.sign({ kind: 'board', title: C.dayName, lines: menu, palette: [CA.board, CA.cream, CA.gold] }, mb, 1.7, D - T - 0.03, -1, { w: 1.05, h: 0.95 });
  C.interact({ u: mb, q: D - 1.1, y: 1.6, radius: 1.5, prompt: 'Read the board', onUse: (gm) => { if (gm.audio) gm.sfx('chalk', { vol: 0.3 }); if (gm.ui && gm.ui.card) gm.ui.card({ kicker: info.hall, title: (gm.clock && gm.clock.dayName ? gm.clock.dayName() : C.dayName) + ' · ' + dish, text: info.dish[1] + ' ' + menu.slice(1).join(' · ') + '.', dur: 8 }); } });
  return { sit, round, choirNow, setChoir: (l) => { choirLoop = l; }, gv, menu };
}

// The lid wall, the answer slates, the step, the block board, the ring counter.
function more(X, U) {
  const { C, kind, choir, P, mq, startU, endU, lids } = X, { s, D, W, info, lot } = C, F = C.F, pk = C.pick;
  const lidV = { pegs: fmt(lids.pegs), home: fmt(lids.home) };
  C.signU({ kind: 'plate', text: 'Lids home after supper', lines: [lidV.pegs + ' pegs. Count them if you like.'] }, T + 0.04, 1.62, 1.05, 1, { w: 0.9, h: 0.22 });
  C.interact({ u: T + 0.9, q: D / 2, y: 1.6, radius: 2.4, wide: true, prompt: 'Count the lids', onUse: async (gm) => {
    if (gm.audio) gm.sfx('lid-down', { vol: 0.4 });
    const miss = lids.home < lids.pegs ? 'Chalked under the board: missing ' + lids.missing.join(', ') + (lids.pegs - lids.home > lids.missing.length ? ' and ' + (lids.pegs - lids.home - lids.missing.length) + ' more' : '') + '.' : 'Every peg has its lid tonight. Somebody has chalked a small bell beside the count.';
    await say(gm, 'The lid wall', [F(LIDS[0], lidV), F(LIDS[1], lidV), miss]);
    find(gm, 'carillon-lids'); custom(gm, 'Lids home'); custom(gm, 'Lids');
  } });
  // the answer slates: read one line and its answer, and chalk one of your own
  const replies = ['Sing it back, then.', 'Ninth is a place.', 'Somebody always answers.', 'Lid on.'];
  const readSlate = (pair, salt) => async (gm) => {
    if (gm.audio) gm.sfx('chalk', { vol: 0.35 });
    await say(gm, 'The answer slate', ['One side has chalked: "' + pair[0] + '."', 'Under it, in a different hand: "' + pair[1] + '"']);
    const pickd = await choose(gm, 'The answer slate', 'Chalk something under it?', replies.map((r) => ({ label: r, value: r })).concat([{ label: 'Leave it', value: '' }]));
    if (pickd) { if (gm.audio) gm.sfx('chalk', { vol: 0.5 }); gm.flags['carillon-slates'] = (gm.flags['carillon-slates'] || 0) + 1; if (gm.ui) gm.ui.toast('You chalk "' + pickd + '" under it. By the pudding somebody across the hall has answered you.', { kind: 'info', dur: 6 }); custom(gm, 'Sing it back'); }
    void salt;
  };
  C.interact({ u: startU + 0.9, q: mq, y: 1.2, radius: 1.6, prompt: 'Read the answer slate', onUse: readSlate(X.pa, 1) });
  C.interact({ u: endU - 0.4, q: mq, y: 1.2, radius: 1.6, prompt: 'Read the far slate', onUse: readSlate(X.pb, 2) });
  // the step (peal), the quiet end (felt)
  if (!X.ring) C.interact({ u: W - T - X.stepD + 0.4, q: D / 2, y: 1.0, radius: 2.2, wide: true, prompt: kind === 'peal' ? 'Look at the choir step' : 'Look at the quiet end', onUse: async (gm) => {
    if (kind === 'felt') { await say(gm, 'The quiet end', ['Two armchairs, a lamp, and the felt three deep on the wall. A card: "No round in this hall. Read, or doze, or talk to your bay."', pk(37, BAY)]); return; }
    if (U.choirNow(gm)) { await say(gm, 'The choir step', [F(STEP[0], U.gv), 'The ' + info.name + ' choir is filing down into the stalls in ' + choir.colours + '.']); U.round(gm, true); return; }
    if (gm.audio) pipeAt(gm, C, X.stepU, 1.4, D / 2 + 1.0, 65, { length: 1.2, vol: 0.4 });
    await say(gm, 'The choir step', [F(STEP[0], U.gv), F(pk(39, STEP_OFF), U.gv), F(STEP[1], U.gv)]);
  } });
  // the block board over the kitchen door: the rota, what is posted, the petition
  if (P.door !== null) {
    const forN = 120 + (lot.seed % 640), agN = 30 + ((lot.seed >>> 4) % 220), rota = ROTA.slice(0, 4).map((r, i) => r + ', ' + C.given(70 + i));
    C.interact({ u: P.door, q: D - 1.0, y: 2.3, radius: 1.8, prompt: 'Read the block board', onUse: async (gm) => {
      if (gm.audio) gm.sfx('paper', { vol: 0.35 });
      const pet = PETITION[kind] || PETITION.peal;
      await say(gm, info.name + '’s board', ['Rota: ' + rota.join('; ') + '.', ...pet.map((l) => F(l, { for: fmt(forN), against: fmt(agN), family: C.person(77).split(' ')[1] })), info.pride || 'Pinned in the corner: a drawing of the hall by a child, with every lid a different colour.']);
    } });
  }
  // ringside: the counter, all hours; night stew from midnight to six
  if (X.ring) {
    const { u0 } = X.ring;
    C.interact({ u: u0 - 0.5, q: D / 2, y: 1.1, radius: 1.8, kind: 'talk', prompt: 'Ask at the counter', onUse: async (gm) => {
      const hr = gm.clock ? gm.clock.hours : C.hr, night = hr < 6;
      custom(gm, 'Guest-right'); custom(gm, 'Lids');
      await say(gm, C.V.first, night ? [pk(51, STEW)] : gm.flags['hall:' + info.key] ? [pk(41, AGAIN)] : [F(pk(11, ASK.ringside)), pk(13, GUEST)]);
      if (gm.audio) bellAt(gm, C, u0 + 1.0, 1.2, D / 2, 84, { size: 'hand', vol: 0.35 });
      eatAt(gm, C, night ? 'Night stew at the counter of ' + info.hall + ', ' + info.name + '.' : 'You lift the lid at the counter of ' + info.hall + ', ' + info.name + '.');
      const st = U.sit.pick((x) => (x.y > 0.2 && x.y < 0.35 ? 0 : 50) + Math.abs(x.u - u0) * 0.3 + Math.abs(x.q - D / 2) * 0.3); if (st) U.sit.sitAt(gm, st);
    } });
  }
}

// The sound of the room by the hour. Peal: the murmur, hand bells at practice before supper (not on choir night), the
// choir on its night. Felt: a low murmur and nothing struck, quieter still after nine. Ringside: the counter's kitchen
// and lamps all night, an order bell at the counter after ten, the stalls dimmed after midnight.
function sound(X, U) {
  const { C, kind, mq, startU, endU } = X, { s, D, W, game } = C;
  const midU = (startU + endU) / 2;
  const mur = C.loop('murmur', midU, 1.2, mq, { vol: 0.35, radius: 30, param: 0.5 });
  const kit = C.loop('kitchen', X.P.pc, 1.2, D - 1.0, { vol: 0.16, radius: 9 });
  const air = kind === 'felt' ? C.loop('air', midU, 2.6, mq, { vol: 0.08, radius: 20 }) : null;
  const hum = kind === 'ringside' ? C.loop('hum-lamp', X.ring.u0 + 2, 2.4, D / 2, { vol: 0.1, radius: 8 }) : null;
  const choir = kind === 'peal' ? C.loop('choir', X.stepU || W - 3, 1.6, D / 2, { vol: 0, radius: 34 }) : null;
  if (choir) U.setChoir(choir);
  const base = X.mids.map((l) => (l && l.color ? l.color.slice() : null));
  let acc = 3, peal = null, nextBell = 30;
  const stopPeal = () => { if (peal) { peal.stop(2); peal = null; } };
  s.onDispose(stopPeal);
  s.every((dt, gm) => {
    nextBell -= dt; acc += dt; if (acc < 2) return; acc = 0;
    const hr = gm && gm.clock ? gm.clock.hours : 13, inside = inHall(gm, C);
    const meal = (hr >= 12 && hr < 14) || (hr >= 18 && hr < 20.5), late = hr >= 23 || hr < 6.5;
    if (kind === 'peal') {
      if (mur && mur.set) mur.set({ vol: late ? 0.08 : meal ? 0.55 : 0.28, param: late ? 0.1 : meal ? 0.9 : 0.4 });
      // the round is held for its 32 seconds by U.round; otherwise the choir is a rehearsal heard faintly on its night
      if (choir && choir.set && !U.choirNow(gm)) choir.set({ vol: 0 });
      else if (choir && choir.set && U.choirNow(gm) && inside) U.round(gm);
      const practice = !U.choirNow(gm) && ((hr >= 17 && hr < 18) || (hr >= 20.5 && hr < 21.25)) && gm.clock && gm.clock.dayName() !== 'Thursday';
      if (practice && inside && !peal && gm.audio && gm.audio.peal) {
        const c = C.L.P(C.u2p(X.stepU || W - 3), D / 2), f = s.frame;
        peal = gm.audio.peal({ notes: [77, 76, 74, 72, 70, 69], method: (C.lot.seed & 1) ? 'plain-hunt' : 'plain-bob', size: 'hand', row: 1.9, loop: true, rest: 24, vol: 0.45, radius: 12, pos: () => gm.toListener(f, c[0], 1.4, c[1]) });
      } else if ((!practice || !inside) && peal) stopPeal();
    } else if (kind === 'felt') {
      const nine = hr >= 21 || hr < 7;
      if (mur && mur.set) mur.set({ vol: late ? 0.04 : nine ? 0.1 : meal ? 0.3 : 0.16, param: late ? 0.05 : meal ? 0.5 : 0.2 });
      if (air && air.set) air.set({ vol: nine ? 0.05 : 0.08 });
    } else {
      const night = hr >= 23.5 || hr < 6;
      if (mur && mur.set) mur.set({ vol: night ? 0.16 : meal ? 0.5 : 0.3, param: night ? 0.25 : meal ? 0.8 : 0.4 });
      if (kit && kit.set) kit.set({ vol: night ? 0.2 : 0.16 });
      if (hum && hum.set) hum.set({ vol: night ? 0.14 : 0.08 });
      // after midnight the stalls go dim and only the counter stays lit
      X.mids.forEach((l, i) => { const b = base[i]; if (!l || !b) return; const k = night ? 0.25 : 1; l.color[0] = b[0] * k; l.color[1] = b[1] * k; l.color[2] = b[2] * k; });
      if (inside && (hr >= 22 || hr < 6) && nextBell < 0) { nextBell = 40 + (C.salt % 50); bellAt(gm, C, X.ring.u0 + 1.0, 1.2, D / 2, 84, { size: 'hand', vol: 0.28 }); }
    }
  });
  void game;
}

async function build(s, lot, plan, game, tick) {
  let work = 0, worst = 0, mark = performance.now();
  const sl = []; const tk = async () => { const d = performance.now() - mark; work += d; worst = Math.max(worst, d); sl.push(d.toFixed(0)); if (tick) await tick(); mark = performance.now(); };
  const X = await buildFacing(s, lot, plan, game, tk);
  await farEnd(X, tk);
  let t1 = performance.now(); const U = uses(X); sl.push('u' + (performance.now() - t1).toFixed(0)); t1 = performance.now(); more(X, U); sl.push('m' + (performance.now() - t1).toFixed(0)); t1 = performance.now(); sound(X, U); sl.push('s' + (performance.now() - t1).toFixed(0));
  const { C, kind } = X, info = C.info, FHt = FH;
  testHook(C, { pc: X.P.pc, endU: X.endU, startU: X.startU, mq: X.mq });
  s.zoneBox({ id: lot.id, place: 'carillon-hall-facing', box: [lot.x0, -0.5, lot.z0, lot.x1, FHt, lot.z1], name: info.hall,
    sub: (kind === 'felt' ? 'a quiet facing hall · ' : kind === 'ringside' ? 'a facing hall and its counter · ' : 'a facing hall · ') + info.name,
    ambience: 'hall', reverb: kind === 'felt' ? 'felt' : 'hall', cell: info.key,
    env: { exposure: 1.0, autoKey: kind === 'felt' ? 0.14 : 0.16, warmth: kind === 'ringside' ? 0.22 : 0.34, bloom: 0.06 } });
  if (X.log) console.log('[carillon] ' + lot.id + ' facing/' + kind + ' W ' + C.W.toFixed(1) + ' ' + Math.round(trisOf(s) - X.tris0) + ' tris, ' + C.lights + ' lights, ' + (X.seats.length + (X.stools ? X.stools.length : 0)) + ' seats, ' + (work + performance.now() - mark).toFixed(0) + ' ms work (worst slice ' + Math.max(worst, performance.now() - mark).toFixed(1) + ') over ' + (performance.now() - X.T0).toFixed(0) + ' ms [' + sl.join(' ') + ']');
}

registerLot('centre.facing', build);

export const place = { id: 'carillon-lots-centre-facing', name: 'Carillon: the facing hall', order: 2, always: true, build() {} };
