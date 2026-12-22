// special.copyhouse: the light by the hour, the people, the walkways, the zones, and the things to do: watch a copyist
// copy a part (the staves, the notes and the breath ticks appear on the sheet under the lamp as you watch), copy a line
// of the round yourself at the free desk, borrow a part and bring it back (the board's figure goes up and stays up), the
// lending board and the twelve on its back, the margin, the drawers, the pulp crate and its sum, the binding bench,
// the drafting easel (peal) or the homework and the fixtures (lending), the proofing table.
import { note } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { pick, passTime, sitAWhile } from '../../places/lots_quiet_kit.js';
import { CR, someone, firstOf, found, custom, tally, bump, tell, choose, mover, owned } from './lots_special_kit.js';
import { DK, LAMP_AT, frameAt, sheetMover, sheetPoint, penMover } from './lots_special_copyhouse_parts.js';
import { BACK_CLOSE, BACK_HOME, BACK_OPEN, BINDING, BOARD_SAY, BREATH_ASK, BREATH_OPTS, BREATH_SAY, CRATE, CRATE_MORE, DOOR_CHALK, DRAFT, DRAWER_MORE, DRAWER_OPEN, FIXTURES, FREE_BUSY, FREE_END_ASK, FREE_KEEP, FREE_KEPT, FREE_LEAVE, FREE_LEFT, FREE_OPEN, FREE_POOR, FREE_SHUT, FREE_STEPS, HOLLIS, HOMEWORK, KIDS_LATE, LATE_COUNTER, LENT, LENT_MORE, LETTER, LETTER_ASK, LIB_HELLO, MARGIN, OVERHEARD, PIECES, SHUT_COUNTER, SIGN_SAY, SUM, VOICES, WATCH_BREATH, WATCH_COPY, WATCH_DONE, WATCH_LATE, WATCH_OPEN, WATCH_RULE, WATCH_SHUT, ZONE_SUB, lostLine, numWord, voiceWord } from './lots_special_copyhouse_words.js';

const wait = (sec) => new Promise((res) => setTimeout(res, Math.max(0, sec) * 1000));
const n4 = (seed, k) => (seed >>> k) % 4;

// A point of a desk prop (prop coordinates) in the frame.
function propPoint(L, d, x, y, z) { const c = L.P(d.p, d.q), cs = Math.cos(d.yaw), sn = Math.sin(d.yaw); return [c[0] + cs * x + sn * z, y, c[1] - sn * x + cs * z]; }

export async function addUses(c) {
  light(c); await c.T();
  people(c); await c.T();
  paths(c); await c.T();
  c.watchStand = standFor(c, c.watch);
  zones(c);
  uses(c); await c.T();
  sound(c);
}

// ---------------- light: the row's lamps by day, one lamp after nine, the house dark at lamp-night ----------------
function light(c) {
  const { s, L, W, D, H, R, hall, HL, HB } = c;
  const clipAll = L.clip(0, 0.3, W, D, -0.2, HB + 0.1, 0.05), clipLow = L.clip(0, 0.3, W, D, -0.2, HL + 0.1, 0.05);
  const hb = L.B(hall.p0, hall.q0, hall.p1, hall.q1), clipHall = [hb[0] - 0.05, -0.2, hb[1] - 0.05, hb[2] + 0.05, HB + 0.1, hb[3] + 0.05];
  const K = R === 'peal' ? 2800 : 3100, k = R === 'peal' ? 1 : 1.12;
  if (c.open) {
    // the row: a soft tube down each half of the spine, under the lamp heads (the lamps' own light on the sheets)
    for (const [a, b] of [[c.rowU[0] + 0.3, c.gapU - 1.1], [c.gapU + 1.1, c.rowU[1] - 0.3]]) {
      const A = H(a, 0), B = H(b, 0); L.light({ at: [A[0], 1.32, A[1]], to: [B[0], 1.32, B[1]], type: 'tube', color: R === 'peal' ? '#ffd2a0' : '#ffdcb4', power: 3.2 * k, range: 3.4, radius: 0.5, clip: clipHall, lamp: true, shadow: false });
    }
    // pendants on long cords over the two aisles
    for (const sg of [-1, 1]) for (const t of [0.27, 0.73]) { const p = H(c.rowU[0] + (c.rowU[1] - c.rowU[0]) * t, sg * 3.0); L.lamp('globe', p[0], 2.95, p[1], { drop: HB - 2.95, K, power: 0.75 * k, clip: clipAll, range: 7, r: 0.18 }); }
    // the row's end, the counter, the door side of the lending room
    const e = H(c.uEnd + 2.0, 0); L.lamp('globe', e[0], 2.8, e[1], { drop: HB - 2.8, K, power: 1.0 * k, clip: clipAll, range: 6.5 });
    L.lamp('globe', c.ctr.A.pt(0, -0.2)[0], 2.45, c.ctr.A.pt(0, -0.2)[1], { drop: 0.9, K, power: 1.0 * k, clip: clipLow, range: 6 });
    L.lamp('globe', c.board.readF[0], 2.6, c.board.readF[1] + 0.4, { drop: 0.75, K, power: 0.8 * k, clip: clipLow, range: 6 });
    // the stacks and the long wall of drawers
    const sa = c.stacksA;
    if (c.stackAxis === 'q') for (const q of [sa.q0 + 2.2, Math.min(sa.q1, sa.q0 + 9.5) - 1.8]) L.lamp('strip', sa.p0 + 1.0, 3.32, q, { toPQ: [sa.p1 - 1.0, 3.32, q], K, power: 0.9 * k, clip: clipLow, range: 6 });
    else for (const p of [sa.p0 + (sa.p1 - sa.p0) * 0.3, sa.p0 + (sa.p1 - sa.p0) * 0.75]) L.lamp('strip', p, 3.32, sa.q0 + 0.4, { toPQ: [p, 3.32, sa.q1 - 0.4], K, power: 0.9 * k, clip: clipLow, range: 6 });
    L.lamp('strip', sa.p0 + 0.6, 3.32, D - 1.3, { toPQ: [sa.p1 - 0.6, 3.32, D - 1.3], K, power: 0.8 * k, clip: clipLow, range: 5 });
    // the back room: over the binding bench and the sorting table
    for (const pt of [c.bench.A.pt(0, 0.3), [c.sort[0], c.sort[1] - 0.3]]) L.lamp('globe', pt[0], 2.5, pt[1], { drop: 0.85, K, power: 0.9 * k, clip: clipLow, range: 5.5 });
    if (c.checks.length) { const t = H(c.uLo + 1.0 + (c.rowU[0] - c.uLo - 2.2) / 2, 0); L.lamp('globe', t[0], 2.9, t[1], { drop: HB - 2.9, K, power: 0.9 * k, clip: clipAll, range: 7 }); }
    if (c.proof) L.lamp('globe', c.proof.p, 2.5, c.proof.q, { drop: 0.85, K, power: 0.8 * k, clip: clipLow, range: 5 });
  } else if (c.late) {
    // one desk lamp and a low lamp over the counter for the sweeper
    const lp = propPoint(L, c.watch, LAMP_AT[0], LAMP_AT[1] - 0.06, LAMP_AT[2]);
    s.light({ at: lp, color: '#ffd2a0', power: 2.2, range: 3.2, radius: 0.08, clip: clipHall, shadow: true });
    L.lamp('globe', c.ctr.A.pt(0, -0.2)[0], 2.45, c.ctr.A.pt(0, -0.2)[1], { drop: 0.9, K: 2700, power: 0.3, clip: clipLow, range: 5 });
  } else {
    // shut: a night light by the door, and the street's two sconces outside
    L.lamp('globe', c.doorP, 2.7, 2.4, { drop: 0.6, K: 2600, power: 0.22, clip: clipLow, range: 5, night: true });
  }
  const pw = c.open ? 0.26 * k : c.late ? 0.07 : 0.025;
  L.glow(0, 0, 0.3, W, HL, D, { sky: '#f0dcc0', ground: c.floorT, power: pw });
  L.glow(hall.p0, HL, hall.q0, hall.p1, HB, hall.q1, { sky: '#e8d8bc', ground: '#6a5038', power: pw * 0.7 });
}

// ---------------- people: copyists at desks, the librarian, borrowers, readers at the drawers, the binder ----------------
function people(c) {
  const { L, R, r, seed, game, desks } = c, tg = ['copyhouse'];
  c.seated = [];
  if (c.shut) return;
  if (c.late) {
    const d = c.watch; d.spot = L.spot('sit', d.chair.p, 0.46, d.chair.q, d.chair.yaw, { tags: tg.concat(['write']) }); d.who = someone(new Rng(seed ^ d.i * 31 ^ 7)); c.seated.push(d);
    const sw = c.H(c.rowU[0] + (c.rowU[1] - c.rowU[0]) * 0.6, -3.0); L.spot('work', sw[0], 0, sw[1], L.yaw(1, 0), { tags: tg.concat(['sweep']) });
    return;
  }
  // copyists: more in peal on a Thursday before practice; the watched desk first
  const K = R === 'peal' ? (c.busy ? 17 : 10) : (c.busy ? 8 : 11);
  const lit = desks.filter((d) => d.lit && d !== c.watch);
  for (let i = lit.length - 1; i > 0; i--) { const j = r.i(0, i); const t = lit[i]; lit[i] = lit[j]; lit[j] = t; }
  for (const d of [c.watch].concat(lit.slice(0, K - 1))) {
    d.spot = L.spot('sit', d.chair.p, 0.46, d.chair.q, d.chair.yaw, { tags: tg.concat(['write']) });
    d.who = someone(new Rng(seed ^ (d.i * 31 + (d.s > 0 ? 17 : 5))));
    c.seated.push(d);
  }
  // the librarian, and borrowers at the counter (children after school in a lending quarter)
  const A = c.ctr.A, kp = c.ctr.keeper;
  L.spot('counter', kp[0], 0, kp[1], A.yaw(0, 1), { tags: tg.concat(['stall']) });
  const nq = c.busy ? 4 : 2;
  for (let j = 0; j < nq; j++) { const p = A.pt(0.3 - j * 0.8, 0.75 + (j % 2) * 0.15); L.spot('queue', p[0], 0, p[1], A.yaw(0, -1), { tags: tg.concat(R === 'lending' && c.busy ? ['kids'] : []) }); }
  L.spot('stand', c.board.readF[0], 0, c.board.readF[1], c.board.A.yaw(0, -1), { tags: tg.concat(['board']) });
  // readers at the drawers
  for (let j = 0; j < 3 && c.stacks.length; j++) {
    const st = c.stacks[(seed + j * 3) % c.stacks.length], f = j % 2 ? st.f.fA : st.f.fB, a = st.a0 + (st.a1 - st.a0) * (0.25 + 0.25 * j);
    const pq = f.along === 'q' ? [f.c + f.dir * 0.5, a] : [a, f.c + f.dir * 0.5], dd = f.along === 'q' ? [-f.dir, 0] : [0, -f.dir];
    L.spot('browse', pq[0], 0, pq[1], L.yaw(dd[0], dd[1]), { tags: tg });
  }
  // the binder, the sorter, the proofreaders
  const bw = c.bench.work; L.spot('work', bw[0], 0, bw[1], c.bench.A.yaw(0, -1), { tags: tg.concat(['sew']) });
  L.spot('work', c.sort[0], 0, c.sort[1] - 0.8, L.yaw(0, 1), { tags: tg.concat(['notes']) });
  c.checks.forEach((st, k) => { if ((k * 5 + seed) % 4 === 0) L.spot('sit', st.p, 0.46, st.q, st.yaw, { tags: tg.concat(['read']) }); });
  if (c.proof) c.proof.seats.forEach((st, k) => { if ((k + seed) % 3 !== 0) L.spot('sit', st.p, 0.46, st.q, st.yaw, { tags: tg.concat(['read']) }); });
  // region: homework after school, or a ringer's board drafted at the easel
  if (R === 'lending') {
    const hs = c.endThing.seats; if (c.busy) hs.forEach((st, k) => { if (k < 4) L.spot('sit', st.p, 0.4, st.q, st.yaw, { tags: tg.concat(['kids', 'read']) }); });
    if (c.fixtures) L.spot('sit', c.fixtures.p + 0.85, 0.62, c.fixtures.q, L.yaw(-1, 0), { tags: tg.concat(['write']) });
  } else {
    const e = c.endThing.A.pt(0, 0.9); L.spot('work', e[0], 0, e[1], c.endThing.A.yaw(0, -1), { tags: tg.concat(['write']) });
  }
  void game;
}

// ---------------- walkways: the door, the lending room, both aisles of the row, the stacks, the back room ----------------
function paths(c) {
  const { L, W, D, H, hall, stacksA: sa, side, doorP } = c, wd = { width: 1.1, tags: ['copyhouse'] };
  const fq = 2.2, cu = c.ctr.cust, near = c.rowAxis === 'p' ? -1 : 1;
  L.path([[doorP, 1.2], [doorP, fq]], wd);
  L.path([[1.4, fq], [doorP, fq], [W - 1.4, fq]], wd);
  L.path([[cu[0], fq], [cu[0], cu[1]]], wd);
  // both aisles, joined round the row's two ends and through its middle gap
  const ua = c.rowU[0] - 0.9, ub = c.uEnd + 0.3, P = (u, v) => H(u, v);
  for (const sg of [-1, 1]) L.path([P(ua, sg * 3.0), P(c.gapU, sg * 3.0), P(ub, sg * 3.0)], wd);
  for (const u of [ua, c.gapU, ub]) L.path([P(u, -3.0), P(u, 0), P(u, 3.0)], wd);
  if (c.checks.length) for (const sg of [-1, 1]) L.path([P(c.uLo + 0.6, sg * 3.0), P(ua, sg * 3.0)], wd);
  // in from the lending room
  if (c.rowAxis === 'p') { const e = P(doorP, -3.0); L.path([[doorP, fq], [e[0], e[1]]], wd); }
  else { const a = P(ua, -3.0), b = P(ua, 3.0); L.path([[a[0], fq], a], wd); L.path([[b[0], fq], b], wd); }
  // the stacks: a walk along their open ends, one up every aisle, the walk along the long wall of drawers
  const ends = [];
  if (c.stackAxis === 'q') {
    const qf = sa.q0 - 0.95, qb = D - 1.25;
    L.path([[sa.p0 + 0.5, qf], [side.p0 + 1.0, qf]], wd); L.path([[sa.p0 + 0.5, qb], [sa.p1 - 0.3, qb]], wd);
    for (let i = 0; i + 1 < c.stacks.length; i++) { const p = (c.stacks[i].c + c.stacks[i + 1].c) / 2; L.path([[p, qf], [p, qb]], wd); ends.push(p); }
    if (c.rowAxis === 'p') { const p = ends[Math.floor(ends.length / 2)] || sa.p0 + 1, e = P(p, 3.0); L.path([[p, e[1]], [p, qf]], wd); }
    else { const e = P(c.uLo + 2.0, 3.0); L.path([e, [e[0], qf], [sa.p0 + 0.5, qf]], wd); }
    L.path([[side.p0 + 1.0, qf], [side.p0 + 1.0, side.q0 + 0.8], [(side.p0 + side.p1) / 2, side.q0 + 0.8]], wd);
  } else {
    const px = side.p0 - 0.45;
    L.path([[px, hall.q1 + 0.9], [px, D - 1.25]], wd); L.path([[sa.p0 + 0.5, D - 1.25], [px, D - 1.25]], wd);
    L.path([[sa.p0 + 0.5, hall.q1 + 0.9], [px, hall.q1 + 0.9]], wd);
    for (let i = 0; i + 1 < c.stacks.length; i++) { if (c.stacks[i + 1].c - c.stacks[i].c < 0.5) continue; const q = (c.stacks[i].c + c.stacks[i + 1].c) / 2; if (q > hall.q1 + 1.2 && q < D - 1.6) L.path([[sa.p0 + 0.5, q], [px, q]], wd); }
    const e = P(Math.min(c.uEnd - 1, px), 3.0); L.path([e, [e[0], hall.q1 + 0.9]], wd);
    L.path([[px, side.q0 + 0.8], [(side.p0 + side.p1) / 2, side.q0 + 0.8]], wd);
  }
  void near;
}

// ---------------- zones: the whole house at 3.4, the copy hall up to 5.2 ----------------
function zones(c) {
  const { s, L, info, R, hall, HL, HB, lot, seed } = c;
  const name = 'The copy house', sub = info.name + ' · ' + pick(seed, 5, ZONE_SUB[R]) + (c.shut ? ' · shut for the night' : c.late ? ' · one lamp lit' : '');
  const env = { warmth: 0.32, bloom: 0.07, vignette: 0.26 };
  L.zone({ place: 'carillon-copyhouse', name, sub, ambience: 'shop', reverb: 'room', cell: info.key, top: HL, env });
  const hb = L.B(hall.p0, hall.q0, hall.p1, hall.q1);
  const w = c.watch, fr = c.free;
  const vw = (u, v, du, dv, pitch) => { const a = c.H(u, v), f = L.P(a[0], a[1]), d = c.Hd(du, dv); return [f[0], f[1], L.look(d[0], d[1]), pitch]; };
  const pv = (p, q, dp, dq, pitch) => { const f = L.P(p, q); return [f[0], f[1], L.look(dp, dq), pitch]; };
  const views = { row: vw(c.uEnd + 0.3, -1.3, -1, 0.1, -0.16), up: vw(c.rowU[0] - 0.8, 3.0, 1, -0.18, -0.1), end: vw(c.gapU, -3.0, 1, 0.3, -0.1),
    door: pv(c.doorP, 0.9, -c.cSide * 0.35, 1, -0.06), counter: pv(c.ctr.cust[0] - c.cSide * 1.5, c.ctr.cust[1] - 2.2, c.cSide * 0.5, 1, -0.1),
    stacks: pv((c.stacksA.p0 + c.stacksA.p1) / 2, c.stacksA.q0 - 1.0, 0.25, 1, -0.02), side: pv(c.side.p0 + 1.0, c.side.q0 + 0.6, 1, 0.6, -0.12) };
  s.zoneBox({ id: lot.id + ':hall', place: 'carillon-copyhouse', box: [hb[0], -0.5, hb[1], hb[2], HB, hb[3]], name, sub, ambience: 'shop', reverb: 'room', cell: info.key, headroom: HB - 0.4, env,
    copy: { watch: L.P(w.chair.p, w.chair.q), watchStand: c.watchStand, sheet: sheetPoint(L, w, DK.SW / 2, DK.SH / 2, 0), free: L.P(fr.chair.p, fr.chair.q), freeSheet: sheetPoint(L, fr, DK.SW / 2, DK.SH / 2, 0), counter: L.P(c.ctr.cust[0], c.ctr.cust[1]), board: L.P(c.board.readF[0], c.board.readF[1]), boardBack: L.P(c.board.readB[0], c.board.readB[1]), door: L.P(c.doorP, 2.2), lay: c.lay, region: R, desks: c.nDesks, views, dirU: L.dir(c.Hd(1, 0)[0], c.Hd(1, 0)[1]) } });
}
void CR; void firstOf; void found; void custom; void tally; void bump; void tell; void choose; void mover; void owned; void passTime; void sitAWhile; void note; void wait; void n4; void frameAt; void penMover; void sheetMover;

// Where a guest stands to watch a desk: behind the copyist's shoulder on the aisle side, looking down at the sheet.
function standFor(c, d) {
  const { L, H } = c, st = H(d.u + 0.62, d.s * 1.75), f = L.P(st[0], st[1]), sh = sheetPoint(L, d, DK.SW / 2, DK.SH / 2, 0);
  const dx = sh[0] - f[0], dz = sh[2] - f[1], hz = Math.hypot(dx, dz);
  return { x: f[0], z: f[1], p: st[0], q: st[1], yaw: Math.atan2(dx, -dz), pitch: Math.atan2(sh[1] - 1.6, hz) };
}
const seatedAt = (d) => !!(d && d.spot && d.spot.taken && d.spot.taken.state === 'spot');

// ---------------- the things to do ----------------
function uses(c) {
  const { s, L, game, R, seed, info, lot, H, Hd } = c, keyB = info.key, F = s.frame;
  const librarian = someone(new Rng(seed ^ 0xb00c)), libN = firstOf(librarian);
  const S = { busy: false, anim: null };
  const sub = (who, text, dur) => { if (game.ui && game.ui.subtitle && inside(c, game)) game.ui.subtitle(who, text, dur || 3.5); };
  c.S = S;
  // an animation of a sheet's marks: from mark a to b in secs, the pen following the last mark
  const animate = (sm, d, pen, a, b, secs) => new Promise((res) => { S.anim = { sm, d, pen, a, b, secs, t: 0, res }; });
  s.every((dt) => {
    const A = S.anim; if (!A) return;
    A.t += dt; const u = Math.min(1, A.t / Math.max(0.05, A.secs)), k = A.a + (A.b - A.a) * u;
    A.sm.show(k);
    const m = A.sm.marks[Math.max(0, Math.min(A.sm.n - 1, Math.ceil(k) - 1))];
    if (A.pen && m) { const pt = sheetPoint(L, A.d, m[0], m[1], 0.003); setPen(A.pen, pt); }
    if (u >= 1) { S.anim = null; A.res(); }
  });
  function setPen(pen, pt) { pen.origin[0] = pt[0]; pen.origin[1] = pt[1]; pen.origin[2] = pt[2]; }
  function restPen(pen, d) { if (pen) setPen(pen, sheetPoint(L, d, DK.SW + 0.03, DK.SH - 0.02, 0.012)); }
  if (c.pen) restPen(c.pen, c.watch);

  // ---- the counter: borrow a part, bring it back, the board's sum, the long letter ----
  const lentHere = () => { const l = game.flags && game.flags['cr.copyhouse.lent']; return l && l.key === keyB ? l : null; };
  const sp = c.ctr.spike, spike = mover(L, [sp[0], 0, sp[1]], (Hh) => { Hh.mat('paper', CR.primrose); Hh.box(sp[0] - 0.05, 1.03, sp[1] - 0.04, sp[0] + 0.05, 1.034, sp[1] + 0.04); Hh.mat('plain', '#5a5060'); Hh.box(sp[0] - 0.035, 1.0345, sp[1] - 0.01, sp[0] + 0.03, 1.0355, sp[1] - 0.004); }, { radius: 0.3 });
  if (spike) spike.hide(!lentHere());
  const bk = c.ctr.basket, bsk = mover(L, [bk[0], 0, bk[1]], (Hh) => { Hh.mat('paper', '#f2ead8'); Hh.box(bk[0] - 0.12, 1.1, bk[1] - 0.15, bk[0] + 0.12, 1.104, bk[1] + 0.15); }, { radius: 0.4 });
  if (bsk) bsk.hide(true);
  const figure = () => (c.outBase + tally(game, 'cr.copyhouse.out:' + keyB)).toLocaleString('en-GB');
  const cu = c.ctr.cust;
  L.act(cu[0], 1.15, cu[1] + (c.ctr.A.pt(0, 0.4)[1] - cu[1]), 1.6, () => (c.open ? 'Ask at the counter' : lentHere() ? 'Drop your sheet in the basket' : 'Look at the counter'), async (gm) => {
    found(gm, 'lent-sheets');
    const lent = lentHere();
    if (!c.open) {
      if (lent) return bringBack(gm, lent, true);
      return tell(gm, 'The counter', [pick(seed, 12, c.late ? LATE_COUNTER : SHUT_COUNTER)]);
    }
    const opts = [];
    if (lent) opts.push({ label: 'Bring back ' + lent.pc + ', ' + voiceWord(lent.v).toLowerCase() + ', sheet ' + lent.n, sub: 'before Sunday', value: 'back' });
    else opts.push({ label: 'Borrow a part', sub: 'back by Sunday', value: 'borrow' });
    opts.push({ label: 'Ask about the board', sub: 'out, lost, home', value: 'board' }, { label: LETTER_ASK[0], sub: LETTER_ASK[1], value: 'letter' }, { label: 'Nothing, thank you', value: '' });
    const v = await choose(gm, libN + ', the librarian', pick(seed, 11, LIB_HELLO[R]), opts);
    if (v === 'borrow') return borrow(gm);
    if (v === 'back') return bringBack(gm, lent, false);
    if (v === 'board') return tell(gm, libN, [pick(seed, 13, BOARD_SAY), SUM[0], SUM[1] + ' ' + SUM[2]]);
    if (v === 'letter') { custom(gm, 'The long letter'); const k = n4(seed, 6) % 3; return tell(gm, libN, [LETTER[k], LETTER[k === 1 ? 2 : 1], LETTER[3]]); }
  }, { kind: 'talk' });
  async function borrow(gm) {
    const pcs = PIECES[R], rr = new Rng(seed ^ (tally(gm, 'cr.copyhouse.out') * 977 + 3));
    const three = [pcs[0]]; while (three.length < 3) { const x = rr.pick(pcs); if (three.indexOf(x) < 0) three.push(x); }
    const pc = await choose(gm, libN, 'Which piece?', three.map((x, i) => ({ label: x, sub: i === 0 ? 'the naming round' : 'all four parts in the drawers', value: x })));
    if (!pc) return;
    const vv = await choose(gm, libN, pc + '. Which voice?', VOICES.map((x) => ({ label: voiceWord(x), value: x })));
    if (!vv) return;
    const n = 1 + rr.i(0, 59), k = rr.i(0, 3);
    L.sfx(gm, 'hatch', c.ctr.A.pt(0, -1.5)[0], 1.0, c.ctr.A.pt(0, -1.5)[1], { vol: 0.25 });
    await wait(0.6);
    L.sfx(gm, 'clunk', c.ctr.stamp[0], 1.0, c.ctr.stamp[1], { vol: 0.4 }); L.sfx(gm, 'paper', cu[0], 1.0, cu[1], { vol: 0.3 });
    gm.flags['cr.copyhouse.lent'] = { pc, v: vv, n, key: keyB };
    bump(gm, 'cr.copyhouse.out:' + keyB); const all = bump(gm, 'cr.copyhouse.out');
    if (spike) spike.hide(false);
    custom(gm, 'Lent things come back');
    await tell(gm, libN, [LENT[k](pc, voiceWord(vv).toLowerCase(), n), LENT_MORE[(k + n) % 4] + ' The board reads Out ' + figure() + '.']);
    note(gm, 'Parts you have borrowed in Carillon: ' + all + '.');
  }
  async function bringBack(gm, lent, shut) {
    gm.flags['cr.copyhouse.lent'] = null;
    bump(gm, 'cr.copyhouse.home:' + keyB); const all = bump(gm, 'cr.copyhouse.home');
    L.sfx(gm, 'paper', bk[0], 1.1, bk[1], { vol: 0.35 });
    if (bsk) bsk.hide(false); if (spike) spike.hide(true);
    custom(gm, 'Lent things come back');
    await tell(gm, shut ? 'The basket' : libN, [shut ? lent.pc + ', ' + voiceWord(lent.v).toLowerCase() + ', sheet ' + lent.n + ', into the basket. It will be counted on Monday with the rest.' : pick(seed + all, 14, BACK_HOME)]);
    note(gm, 'Sheets you have brought home in Carillon: ' + all + '.');
  }

  // ---- the lending board, both sides ----
  const bF = c.board.readF, bB = c.board.readB;
  L.act(bF[0], 1.6, bF[1], 1.5, 'Read the lending board', (gm) => {
    const lines = ['Out ' + figure() + ' · Lost ' + c.lost + ' · The ' + numWord(c.lost) + ' are named on the back of this board.', pick(seed, 15, BOARD_SAY)];
    if (gm.flags && gm.flags['cr.copyhouse.left:' + keyB]) lines.push('Pinned to the post: one sheet of the round, slightly uphill. Under it in chalk: "One, by a guest."');
    return tell(gm, 'The lending board', lines);
  });
  L.act(bB[0], 1.6, bB[1], 1.5, 'Read the back of the board', async (gm) => {
    found(gm, 'lent-sheets'); custom(gm, 'Lent things come back');
    const rn = new Rng(seed ^ 0xdead), pcs = PIECES[R], names = [];
    for (let k = 0; k < c.lost; k++) names.push(lostLine(someone(rn), rn.pick(pcs), voiceWord(rn.pick(VOICES)).toLowerCase(), 1 + rn.i(0, 59), 1 + rn.i(0, 40)));
    const pages = [pick(seed, 16, BACK_OPEN)]; for (let k = 0; k < names.length; k += 4) pages.push(names.slice(k, k + 4).join(' '));
    pages.push(pick(seed, 17, BACK_CLOSE));
    return tell(gm, 'The back of the board', pages);
  });
  // ---- the notice by the door, and the chalk under it ----
  L.act(c.noticeP, 1.5, 0.95, 1.3, 'Read the notice by the door', (gm) => { custom(gm, 'Sing it back'); return tell(gm, 'A notice', [c.notice.join(' · '), pick(seed, 18, DOOR_CHALK[R])]); });
  // ---- the pulp crate, and the sum ----
  const cr = c.crate.A.pt(0, 0.8);
  L.act(cr[0], 0.9, cr[1], 1.3, 'Look in the pulp crate', (gm) => { L.sfx(gm, 'paper', cr[0], 0.5, cr[1], { vol: 0.2 }); return tell(gm, 'The pulp crate', [CRATE[0], pick(seed, 19, CRATE_MORE)(c.crate.n * 12 + (seed % 9)), SUM[0] + ' ' + SUM[1], SUM[2]]); });
  addDeskUses(c, { S, animate, restPen, sub, libN });
  void F; void lot; void H; void Hd;
}
// Whether the guest is in the copy house now.
function inside(c, game) { const z = game.zone; return !!z && (z.id === c.lot.id || z.id === c.lot.id + ':hall'); }

// ---------------- the desks: watch a copyist, copy the round yourself, the margin, the master desk ----------------
function addDeskUses(c, x) {
  const { s, L, game, R, seed, info, H, Hd } = c, keyB = info.key, F = s.frame, { S, animate, restPen, sub } = x;
  // watch: the watched desk always (its sheet is already a mover), any other desk while its copyist is in the chair
  const watchAt = async (gm, d) => {
    if (c.shut) return tell(gm, 'The copy desks', [pick(seed, 20, WATCH_SHUT)]);
    if (S.busy) return note(gm, 'One sheet at a time.');
    S.busy = true;
    try {
      let sm = d === c.watch ? c.ws : d.sm;
      if (!sm) { sm = d.sm = sheetMover(L, d, { r: new Rng(seed ^ (d.i * 97 + d.s)), bass: d.vk === 2, paper: true }); }
      if (!sm) return;
      let pen = d === c.watch ? c.pen : d.pen; if (!pen) pen = d.pen = penMover(L, d);
      const who = d.who || someone(new Rng(seed ^ d.i)), nm = firstOf(who), st = standFor(c, d), k = (seed + d.i) % 4;
      if (gm.player && gm.player.place) gm.player.place(F, st.x, 0, st.z, st.yaw, st.pitch);
      const back = seatedAt(d) ? [] : [nm + ' comes back from the drawers with a master under one arm, sees you looking, and sits.'];
      if (back.length) await tell(gm, 'The copy desks', back);
      await tell(gm, who, [WATCH_OPEN[k](nm)].concat(c.late ? [WATCH_LATE[k]] : []));
      L.sfx(gm, 'paper', d.p, 0.9, d.q, { vol: 0.3 });
      sm.show(0);
      const g0 = sm.stages, bass = d.vk === 2 || (R === 'peal' && d === c.watch);
      const pcs = PIECES[R], pc = pcs[(seed + d.i) % pcs.length], vo = bass ? 'bass' : voiceWord(VOICES[(d.i + seed) % 3]).toLowerCase(), n = 1 + ((seed >>> 3) + d.i * 7) % 60;
      let tick = 0; const scr = setInterval(() => { if (S.anim && inside(c, gm)) { tick++; L.sfx(gm, tick % 5 === 0 ? 'paper' : 'chalk', d.p, 0.85, d.q, { vol: tick % 5 === 0 ? 0.08 : 0.05 }); } }, 420);
      s.onDispose(() => clearInterval(scr));
      try {
        sub(nm, pick(seed + d.i, 21, WATCH_RULE), 4); await animate(sm, d, pen, 0, g0.rule, 3.6);
        await animate(sm, d, pen, g0.rule, g0.clef, 1.2);
        sub(nm, pick(seed + d.i, 22, bass ? WATCH_COPY.bass : WATCH_COPY.any), 6); await animate(sm, d, pen, g0.clef, g0.notes, 9.5);
        await animate(sm, d, pen, g0.notes, g0.words, 2.4);
        sub(nm, pick(seed + d.i, 23, WATCH_BREATH), 4); await animate(sm, d, pen, g0.words, g0.ticks, 2.6);
        await animate(sm, d, pen, g0.ticks, g0.sign, 1.0);
      } finally { clearInterval(scr); }
      restPen(pen, d); L.sfx(gm, 'paper', d.p, 0.9, d.q, { vol: 0.35 });
      await tell(gm, nm, [WATCH_DONE[k](pc, vo, n)]);
      const nw = bump(gm, 'cr.copyhouse.watched');
      note(gm, 'Sheets you have watched copied in Carillon: ' + nw + '.');
    } finally { S.busy = false; }
  };
  const watchers = c.seated.length ? c.seated : (c.shut ? [] : [c.watch]);
  for (const d of watchers) {
    const a = H(d.u + 0.62, d.s * 1.75);
    L.act(a[0], 1.2, a[1], 1.05, () => (!d.who ? 'Watch the copyist' : seatedAt(d) ? 'Watch ' + firstOf(d.who) + ' copy' : 'Look at ' + firstOf(d.who) + '\'s sheet'), (gm) => watchAt(gm, d), { enabled: () => !S.busy && (d === c.watch || seatedAt(d)) });
  }
  if (c.shut) { const a = H(c.watch.u + 0.62, c.watch.s * 1.75); L.act(a[0], 1.2, a[1], 1.4, 'Look at the desks', (gm) => tell(gm, 'The copy desks', [pick(seed, 20, WATCH_SHUT)])); }
  // the watched sheet goes on by itself while its copyist is in the chair (a mark every second and a half, a new sheet after)
  if (c.ws && c.open) {
    let acc = 0, rest = 0; const d = c.watch;
    s.every((dt, gm) => {
      if (S.anim || S.busy || !seatedAt(d)) return;
      acc += dt; if (acc < 1.5) return; acc = 0;
      const k = c.ws.shown;
      if (k >= c.ws.n) { if (++rest > 14) { rest = 0; c.ws.show(0); if (inside(c, gm)) L.sfx(gm, 'paper', d.p, 0.9, d.q, { vol: 0.15 }); } return; }
      c.ws.show(k + 1);
      const m = c.ws.marks[k]; if (c.pen && m) { const pt = sheetPoint(L, d, m[0], m[1], 0.003); c.pen.origin[0] = pt[0]; c.pen.origin[1] = pt[1]; c.pen.origin[2] = pt[2]; }
    });
  }

  // ---- the free desk: copy a line of the round yourself ----
  const fr = c.free, toRow = Hd(-1, 0), frA = H(c.uEnd + 1.6 + 0.78, -2.6 + 0.0);
  const leftKey = 'cr.copyhouse.left:' + keyB;
  L.act(frA[0], 1.0, frA[1], 1.2, () => (game.flags && game.flags[leftKey] ? 'Look at your sheet of the round' : 'Sit at the free desk'), async (gm) => {
    if (!c.open) return tell(gm, 'The free desk', [pick(seed, 24, FREE_SHUT)]);
    if (gm.flags[leftKey] || S.free) return note(gm, pick(seed, 25, FREE_BUSY));
    if (S.busy || !c.fs) return;
    S.busy = true;
    try {
      const nbD = c.seated.find((d) => d.u > c.gapU) || c.seated[0], nb = nbD && nbD.who ? nbD.who : someone(new Rng(seed ^ 0xf1)), nbN = firstOf(nb), k = n4(seed, 7);
      await sitAWhile(L, gm, fr.chair.p, fr.chair.q, toRow[0], toRow[1], 0, null, 0.46);
      if (gm.player) gm.player.pitch = -0.62;
      await tell(gm, nb, [FREE_OPEN[k](nbN)]);
      const g0 = c.fs.stages, ends = [g0.clef, g0.staves[0], g0.staves[1], g0.notes];
      let at = 0;
      for (let i = 0; i < 4; i++) {
        const stp = FREE_STEPS[i];
        const v = await choose(gm, nbN, stp.prompt, [{ label: stp.label, sub: stp.sub, value: 'go' }, { label: 'Stop here', value: '' }]);
        if (!v) { S.free = true; return note(gm, 'You leave the sheet as it is. ' + nbN + ' will finish it, or frame it.'); }
        L.sfx(gm, 'chalk', fr.p, 0.85, fr.q, { vol: 0.08 });
        await animate(c.fs, fr, null, at, ends[i], i === 0 ? 2.4 : 3.2); at = ends[i];
        if (i === 3) { await animate(c.fs, fr, null, at, g0.words, 1.4); at = g0.words; }
        await tell(gm, nbN, [stp.say[(k + i) % 4]]);
      }
      const b = await choose(gm, nbN, BREATH_ASK, BREATH_OPTS.map((o) => ({ label: o.label, sub: o.sub, value: o.value })));
      await animate(c.fs, fr, null, at, g0.ticks, 1.0); at = g0.ticks;
      await tell(gm, nbN, [pick(seed + 3, 26, BREATH_SAY[b || 'none'])]);
      await tell(gm, nbN, [pick(seed, 27, SIGN_SAY)]);
      await animate(c.fs, fr, null, at, g0.sign, 1.2);
      S.free = true;
      const nC = bump(gm, 'cr.copyhouse.copied');
      const e = await choose(gm, nbN, FREE_END_ASK, [{ label: FREE_LEAVE[0], sub: FREE_LEAVE[1], value: 'leave' }, { label: FREE_KEEP[0], sub: FREE_KEEP[1], value: 'keep' }]);
      let kept = false;
      if (e === 'keep') {
        if (gm.wallet && gm.wallet.spend && gm.wallet.spend(0.125, 'A sheet of new paper')) { kept = true; c.fs.show(0); L.sfx(gm, 'paper', fr.p, 0.9, fr.q, { vol: 0.3 }); await tell(gm, nbN, [pick(seed, 28, FREE_KEPT)]); }
        else await tell(gm, nbN, [pick(seed, 29, FREE_POOR)]);
      }
      if (!kept) { gm.flags[leftKey] = 1; if (c.pinned) c.pinned.hide(false); bump(gm, 'cr.copyhouse.given'); custom(gm, 'Lent things come back'); await tell(gm, nbN, [pick(seed, 30, FREE_LEFT)]); }
      await passTime(gm, 35);
      note(gm, 'Lines of the round you have copied in Carillon: ' + nC + '.');
    } finally { S.busy = false; }
  });
  // ---- a copyist's margin, at a desk on the aisle ----
  const md = c.desks.find((d) => d.s === c.watch.s && d.v >= 1 && d.v <= 3 && Math.abs(d.u - c.watch.u) > 3 && !d.spot) || c.desks.find((d) => d !== c.watch && d.v >= 1 && d.v <= 3);
  if (md) { const a = H(md.u - 0.55, md.s * 1.7); L.act(a[0], 1.1, a[1], 1.0, 'Read the margin', (gm) => tell(gm, 'A copyist\'s margin', MARGIN[(seed >>> 4) % MARGIN.length])); }
  // ---- the master desk's card (Hollis's tick) ----
  const ms = H(c.uEnd + 1.6 + 0.78, 2.6);
  L.act(ms[0], 1.1, ms[1], 1.2, 'Read the card on the master desk', (gm) => tell(gm, 'The master desk', [HOLLIS[seed % 2], 'Beside it, the masters: one of every part this house lends, never lent, checked twice a year against the drawers.']));
  addRoomUses(c, x);
}

// ---------------- the drawers, the binding bench, the row's end, the fixtures, the proofing table ----------------
const PROOF = [
  'You read the copy aloud under your breath while the copyist across the table follows the master. Two wrong stems, one missing breath. "Everything twice," she says. Twenty minutes go by.',
  'A copy and its master side by side, a finger on each. You find nothing wrong. The proofreader finds the nothing you missed. Twenty minutes.',
  'Checking: bar against bar, tick against tick. "We are copyists. We do everything twice." You do it twice. It takes twenty minutes.',
  'Somebody hands you the master and a pencil. "Read it to me. Slowly. The basses are sneaky." Twenty minutes, and one sneaky bass found.',
];
function addRoomUses(c, x) {
  const { s, L, game, R, seed, info, stacks, wallFace, D } = c, rn = new Rng(seed ^ 0xd4a3);
  void x;
  // the long wall: piece, then voice
  const wm = (wallFace.a0 + wallFace.a1) / 2;
  L.act(wm, 1.4, D - 1.25, 2.4, 'Read the drawers', (gm) => {
    const pcs = PIECES[R], a = pcs[0], b = pcs[1 + (seed % (pcs.length - 1))], cc = pcs[1 + ((seed >>> 3) % (pcs.length - 1))];
    return tell(gm, 'The drawers', ['Piece, then voice, on a card in every drawer front: ' + a.toUpperCase() + ' · ALTO · 1 to 60. ' + b.toUpperCase() + ' · TENOR · 1 to 40. ' + cc.toUpperCase() + ' · BASS · 1 to 36.', pick(seed, 31, DRAWER_MORE[R])]);
  }, { wide: true });
  // a drawer that runs out on felt and back, at the open end of the nearest stack
  if (stacks.length) {
    const st = stacks[0], f = st.f.fA, a = st.a0 + 0.45, y = 0.95, rh = Math.max(0.09, c.dsz.rowH), cw = Math.min(0.8, c.dsz.colW);
    const pt = (aa, dd) => (f.along === 'q' ? [f.c + f.dir * dd, aa] : [aa, f.c + f.dir * dd]);
    const p0 = pt(a, 0);
    const dr = mover(L, [p0[0], y, p0[1]], (Hh) => {
      const A0 = pt(a - cw / 2 + 0.01, 0.006), A1 = pt(a + cw / 2 - 0.01, -0.3);
      Hh.mat('wood', shadeOf(c.wood)); Hh.box(Math.min(A0[0], A1[0]), y - rh / 2 + 0.006, Math.min(A0[1], A1[1]), Math.max(A0[0], A1[0]), y + rh / 2 - 0.006, Math.max(A0[1], A1[1]));
      const B0 = pt(a - cw / 2 + 0.04, -0.01), B1 = pt(a + cw / 2 - 0.04, -0.28);
      Hh.mat('paper', '#ece4cf'); Hh.box(Math.min(B0[0], B1[0]), y + rh / 2 - 0.004, Math.min(B0[1], B1[1]), Math.max(B0[0], B1[0]), y + rh / 2 - 0.002, Math.max(B0[1], B1[1]));
      const C0 = pt(a - 0.035, 0.006), C1 = pt(a + 0.035, 0.024); Hh.mat('cast', CR.bronze); Hh.box(Math.min(C0[0], C1[0]), y - 0.012, Math.min(C0[1], C1[1]), Math.max(C0[0], C1[0]), y + 0.012, Math.max(C0[1], C1[1]));
    }, { radius: 0.6 });
    const D0 = { t: -1 };
    if (dr) s.every((dt) => { if (D0.t < 0) return; D0.t += dt; const u = D0.t < 0.5 ? D0.t / 0.5 : D0.t < 3.5 ? 1 : Math.max(0, 1 - (D0.t - 3.5) / 0.5); const q = pt(a, 0.28 * u); dr.to(q[0], y, q[1]); if (D0.t > 4.0) { D0.t = -1; dr.home(); } });
    const ap = pt(a, 0.9);
    L.act(ap[0], 1.1, ap[1], 1.2, 'Open a drawer', (gm) => {
      if (dr) { D0.t = 0; L.sfx(gm, 'hatch', p0[0], y, p0[1], { vol: 0.2 }); setTimeout(() => L.sfx(gm, 'clunk', p0[0], y, p0[1], { vol: 0.12 }), 3800); }
      return tell(gm, 'A drawer', [pick(seed, 32, DRAWER_OPEN), PIECES[R][(seed >>> 2) % PIECES[R].length].toUpperCase() + ' · ' + VOICES[(seed >>> 6) % 4] + ' · 1 to ' + (30 + (seed % 31)) + '.']);
    });
  }
  // the binding bench
  const bl = c.bench.look; L.act(bl[0], 1.0, bl[1], 1.4, 'Look at the binding bench', (gm) => { L.sfx(gm, 'book', bl[0], 0.9, bl[1], { vol: 0.25 }); const k = n4(seed, 8); return tell(gm, 'The binding bench', [BINDING[R][k], BINDING[R][(k + 2) % 4]]); });
  // the sorting table
  L.act(c.sort[0], 1.0, c.sort[1] - 0.8, 1.3, 'Look at the sorting table', (gm) => tell(gm, 'The sorting table', ['Yesterday\'s returns in four piles under four coloured cards: treble cream, alto primrose, tenor slate, bass rose. Each goes home to its drawer by noon.', 'A slip on the bass pile: "Sheet 31 has a spinball drawn on it. Rubbed out. Mostly."']));
  // the row's end: homework (lending) or the drafting easel (peal)
  const el = c.endThing.look;
  if (R === 'lending') L.act(el[0], 1.0, el[1], 1.5, 'Look at the homework', (gm) => tell(gm, 'The homework desks', [pick(seed, 33, HOMEWORK), c.busy ? 'Half the satchels here are on the backs of children queueing at the counter with something late.' : 'After school this table fills; at this hour it holds what was left behind.']));
  else {
    const who = someone(rn), mins = 46 + (seed % 9);
    L.act(el[0], 1.3, el[1], 1.5, 'Read the draft on the easel', (gm) => tell(gm, 'The drafting easel', [pick(seed, 34, DRAFT) + mins + ' minutes. Rung for the naming of ' + who + '."', 'Pencil first, checked against the tower book, then gilt by the board painter. The copyists draft the ringwell\'s boards and never ring.']));
  }
  // the fixtures (lending)
  if (c.fixtures) L.act(c.fixtures.p + 0.8, 1.0, c.fixtures.q, 1.2, 'Look at the fixtures being copied', (gm) => tell(gm, 'The fixtures', [pick(seed, 35, FIXTURES)]));
  // the proofing table: sit and check a copy against the master (twenty minutes)
  if (c.proof && c.open) {
    const st = c.proof.seats.find((q, k) => (k + seed) % 3 === 0) || c.proof.seats[0];
    L.act(st.p, 0.9, st.q, 1.1, 'Sit at the proofing table', (gm) => sitAWhile(L, gm, st.p, st.q, 0, st.q > c.proof.q ? -1 : 1, 20, pick(seed, 36, PROOF), 0.46));
  }
  void game; void info;
}
function shadeOf(t) { return t; }

// ---------------- sound: copyists' murmur, pens, paper, a drawer, the stamp; children after school; overheard ----------------
function sound(c) {
  const { s, L, game, R, seed, H } = c;
  if (c.shut) return;
  const mid = H((c.rowU[0] + c.rowU[1]) / 2, 0), mp = L.P(mid[0], mid[1]);
  const base = c.late ? 0.03 : R === 'lending' ? (c.busy ? 0.3 : 0.2) : (c.busy ? 0.24 : 0.11);
  const mur = s.loop('murmur', mp[0], 1.2, mp[1], { vol: base, radius: 26, param: R === 'lending' ? 0.45 : 0.25 });
  void mur;
  if (c.open) s.loop('hum-lamp', mp[0], 1.4, mp[1], { vol: 0.025, radius: 12 });
  if (R === 'lending' && c.busy) { const k = L.P(c.ctr.cust[0], c.ctr.cust[1]); s.loop('kids', k[0], 1.0, k[1], { vol: 0.13, radius: 14 }); }
  let acc = 0, t = 0, said = false, kidsSaid = false;
  const rr = new Rng(seed ^ 0x50f7);
  s.every((dt, gm) => {
    if (!gm || !inside(c, gm)) return;
    t += dt; acc += dt; if (acc < 2.2) return; acc = 0;
    const roll = rr.next();
    if (c.open || c.late) {
      const d = c.seated.length ? c.seated[rr.i(0, c.seated.length - 1)] : c.watch;
      if (roll < 0.45) L.sfx(gm, 'chalk', d.p, 0.85, d.q, { vol: 0.045 });
      else if (roll < 0.65) L.sfx(gm, 'paper', d.p, 0.9, d.q, { vol: 0.08 });
      else if (c.open && roll < 0.75) L.sfx(gm, 'clunk', c.ctr.stamp[0], 1.0, c.ctr.stamp[1], { vol: 0.14 });
      else if (c.open && roll < 0.85 && c.stacks.length) { const st = c.stacks[rr.i(0, c.stacks.length - 1)], pq = st.along === 'q' ? [st.c, (st.a0 + st.a1) / 2] : [(st.a0 + st.a1) / 2, st.c]; L.sfx(gm, 'hatch', pq[0], 1.0, pq[1], { vol: 0.08 }); }
      else if (c.open && roll < 0.9) L.sfx(gm, 'book', c.bench.look[0], 0.9, c.bench.look[1], { vol: 0.1 });
    }
    if (!said && t > 24 && c.open && !c.S.busy && gm.ui && gm.ui.subtitle) { said = true; gm.ui.subtitle(null, pick(seed, 37, OVERHEARD[R]), 6); }
    if (!kidsSaid && t > 12 && R === 'lending' && c.busy && !c.S.busy && gm.ui && gm.ui.subtitle) {
      kidsSaid = true; const ex = KIDS_LATE[(seed >>> 3) % 4];
      gm.ui.subtitle('A child at the counter', ex[0], 3); setTimeout(() => { if (inside(c, gm) && gm.ui) gm.ui.subtitle('The librarian', ex[1], 4); }, 3200);
    }
  });
}
