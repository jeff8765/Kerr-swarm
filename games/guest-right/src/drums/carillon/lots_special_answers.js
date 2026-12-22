// special.answers: the answer room (content/drums/carillon.md, section 5). A long felt room: eight listening booths down
// one side, each with a bench, a speaker and a lamp; the written wall down the other, a panel of print for every answer
// with a lamp over it, for the deaf and the hard of hearing; drawer cabinets and reading tables between (the answers
// kept, every Passing, the oldest drawer Thole's); a long bench at the far end for playing to a group; a felt lobby
// with the board by the door; the keeper's desk. Ask the keeper for an answer and a booth's lamp comes up, the answer
// plays from its speaker, its panel lights on the wall, and then the quiet the room is built for. Peal 2, listening 2,
// hands 1 (the written wall the whole length, lamps not sound), ringside 1 (open all night: the Long Answer live at
// 03:17 on Saturday). Three layouts (along q, along p, stacks across), either hand.
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local, pick } from '../../places/lots_quiet_kit.js';
import { CR, regionOf, lookNow, someone, hourOf, dayOf, within, bigFront, baffles } from './lots_special_kit.js';
import { trisOf } from './lots_centre_kit.js';
import { frameAC, feltA, feltC, drawBooths, drawWall, drawCabinets, drawTable, drawGroupEnd, drawLectern, drawHooks } from './lots_special_answers_parts.js';
import { REG, NAMES, PLATE, BOARD, ANSWERS } from './lots_special_answers_words.js';
import { addAnswers } from './lots_special_answers_play.js';

const FELT = { peal: [CR.plum, '#6a4a5e'], listening: [CR.rose, '#a88a80'], hands: [CR.oatmeal, '#a9a49a'], ringside: [CR.indigo, CR.slate] };
const HOURS = { peal: [9, 21], listening: [10, 20], hands: [9, 21] };
const LAMPK = { peal: 3000, listening: 2800, hands: 4000, ringside: 3500 };

registerLot('special.answers', async (s, lot, plan, game, tick) => {
  let work = 0, mark = performance.now(); const slices = [];
  const T = async () => { const nw = performance.now(); work += nw - mark; slices.push(Math.round(nw - mark)); await tick(); mark = performance.now(); };
  const t0 = performance.now(), tris0 = trisOf(s), l0 = s.lights ? s.lights.length : 0;
  const info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const mir = r.chance(0.5), L = local(s, lot, mir), g = L.g, W = L.W, D = L.D;
  const rid = regionOf(info), R = REG(rid), look = lookNow(seed + (info.style || 0));
  const lay = r.i(0, 2), M = frameAC(L, lay), Q = M.Q;
  const h = hourOf(game), day = dayOf(game);
  const open = R === 'ringside' || within(h, HOURS[R][0], HOURS[R][1]), night = !open;
  const noon = open && day === 'Saturday' && within(h, 11.5, 12.75);
  const shift = R === 'ringside' && ((day === 'Saturday' && within(h, 2.5, 5)) || (day === 'Friday' && h >= 23));
  const busy = open && ((R === 'peal' && day === 'Saturday' && within(h, 9, 12)) || (R === 'listening' && within(h, 13, 17)) || noon || shift);
  const lampNight = R === 'ringside' && !within(h, 7, 23);
  const keeper = someone(r), H = 3.4, LQ = 3.2, BD = 2.3, GE = 4.6, K = LAMPK[R];
  const felt = FELT[R].map((t) => mixHex(t, look.pal.dado, 0.12)), wood = ['#5a3d28', '#4a3a2e', '#6a4a32'][seed % 3];
  const wallT = mixHex(look.pal.wall, R === 'hands' ? '#f2efe8' : CR.cream, 0.6), dadoT = shadeHex(R === 'hands' ? CR.pewter : CR.umber, 0.95);

  // ---------------- the plan ----------------
  const A0 = Q ? 0.34 : 0.16, A1 = Q ? D - 0.16 : W - 0.16, C0 = Q ? 0.16 : 0.34, C1 = Q ? W - 0.16 : D - 0.16;
  let dP, side;
  if (Q) { side = r.sign(); const lo = side < 0 ? 6.2 : 4.7, hi = Math.max(lo, W - (side > 0 ? 8.0 : 6.3)); dP = lay === 0 ? lo + r.f(0, Math.min(2.5, hi - lo)) : (lo + hi) / 2 + r.f(-0.4, 0.4) * Math.min(1, hi - lo); }
  else { dP = 2.5 + r.f(0, 1.2); side = 1; }
  const innerP = dP + side * 1.0, deskP = innerP + side * 2.0, deskQ = LQ + 1.4, lectP = dP - side * 1.2, lectQ = LQ + 1.5;
  const aF = Q ? LQ + 2.15 : deskP + 1.25;                      // the cross aisle just inside, past the desk
  const mA0 = Q ? LQ + 2.75 : deskP + 1.8, mA1 = A1 - GE - 0.6;
  const mC0 = Q ? C0 + 2.8 : LQ + 2.6, mC1 = C1 - BD - 1.5;
  // the booths: eight along a, ending at the group end
  const bE = A1 - GE - 0.3, bS = Q ? LQ + 1.0 : A0 + 0.4, bw = Math.max(1.0, Math.min(1.9, (bE - bS) / 8));
  const edges = []; for (let k = 0; k <= 8; k++) edges.push(bE - 8 * bw + k * bw);
  // the written wall: the whole length in the hand quarters
  const wa0 = Q ? A0 + 0.3 : dP + 2.5, wa1 = R === 'hands' ? A1 - 0.6 : A1 - GE - 0.2;

  // ---------------- the shell ----------------
  L.floor(0, 0.27, W, D, 0, 'planks', mixHex('#8a6a48', look.pal.floor[1], 0.3));
  const wo = { tint: wallT, mat: 'plaster', dado: { h: 0.9, mat: 'wood', tint: dadoT }, skirt: CR.umber };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo); L.wallP(D - 0.08, 0, W, 0, H, wo);
  L.ceil(0, 0.27, W, D, H, 'felt', CR.oatmeal);
  await T();
  const wins = [];
  if (Q) { for (let p = 1.8; p < W - 1.0; p += 3.4) if (Math.abs(p - dP) > 3.4) wins.push([p, 1.5]); }
  else if (R !== 'hands') { for (let p = A1 - GE + 1.2; p < A1 - 0.9; p += 3.0) wins.push([p, 1.5]); }
  const mirFlag = L.mirror; L.mirror = false;     // (see the practice tower: bigFront's inner wall is already local)
  try { await bigFront(L, plan, { doorP: dP, doorW: 1.6, wins, fin: look.fin, H, name: pick(seed, 3, NAMES), letters: R === 'hands' ? '#f4f1ea' : CR.gold, felt: felt[0], frame: R === 'ringside' ? CR.slate : CR.plum, inner: { tint: wallT, dado: { h: 0.9, mat: 'wood', tint: dadoT } } }, T); } finally { L.mirror = mirFlag; }
  const pl = PLATE[(seed >>> 4) % PLATE.length];
  L.sign({ kind: 'plate', text: pl[0], lines: [pl[1]] }, dP + 0.8 + 0.55, 1.5, -0.008, [0, -1], { w: 0.42, h: 0.18 });
  await T();
  // felt on the walls above the dado: the side and back walls, wherever booths and the written wall are not
  if (Q) {
    feltA(M, C1, A0 + 0.4, edges[0] - 0.2, 0.95, 2.95, -1, felt[1], 1.3);
    feltA(M, C1, bE + 0.3, A1 - 0.3, 0.95, 2.95, -1, felt[1], 1.3);
    feltC(M, A1, C0 + 0.3, C1 - 0.3, 0.95, 2.95, -1, felt[0], 1.3);
    if (R !== 'hands') feltA(M, C0, wa1 + 0.3, A1 - 0.3, 0.95, 2.95, 1, felt[1], 1.3);
  } else {
    feltC(M, A0, LQ + 0.4, C1 - 0.3, 0.95, 2.95, 1, felt[1], 1.3);
    feltC(M, A1, C0 + 0.3, C1 - 0.3, 0.95, 2.95, -1, felt[0], 1.3);
    feltA(M, C1, A0 + 0.3, edges[0] - 0.2, 0.95, 2.95, -1, felt[1], 1.3);
    feltA(M, C1, bE + 0.3, A1 - 0.3, 0.95, 2.95, -1, felt[1], 1.3);
  }
  baffles(L, 0.6, W - 0.6, 1.4, D - 0.8, H, 2.4, [CR.oatmeal, shadeHex(CR.oatmeal, 0.86)]);
  await T();

  // ---------------- the lobby: felt-lined, the board by the door ----------------
  const lp0 = dP - 2.1, lp1 = dP + 2.1, M0 = frameAC(L, 1);
  const lw = { tint: felt[0], mat: 'felt', skirt: false };
  L.wallQ(lp0, 0.34, LQ, 0, H, lw); L.wallQ(lp1, 0.34, LQ, 0, H, lw);
  L.wallP(LQ, lp0, lp1, 0, H, Object.assign({ openings: [{ at: innerP - lp0 - 0.7, w: 1.4, h: 2.3 }] }, lw));
  feltC(M0, lp0 + 0.08, 0.5, LQ - 0.1, 0.1, 2.6, 1, shadeHex(felt[0], 1.2), 0.9);
  feltC(M0, lp1 - 0.08, 0.5, LQ - 0.1, 0.1, 2.6, -1, shadeHex(felt[0], 1.2), 0.9);
  L.floor(lp0, 0.34, lp1, LQ, 0.01, 'felt', shadeHex(felt[0], 0.8), { noCollide: true });
  s.structure(() => { g.mat('paint', shadeHex(felt[0], 0.7)); L.box(lp0, 2.7, 0.34, lp1, 2.75, LQ, { faces: 'yY' }); });
  g.mat('felt', felt[1], { sway: 0.1 });
  for (const sg of [-1, 1]) { const e0 = innerP + sg * 0.72, e1 = innerP + sg * 1.2; L.sheet([e0, 2.32, LQ + 0.14], [e1, 2.32, LQ + 0.14], [e1, 0.03, LQ + 0.18], [e0, 0.03, LQ + 0.18], { sag: 0.03, ripple: 0.05, nu: 4, nv: 4 }); }
  g.mat('cast', CR.bronze); L.tube([[innerP - 1.25, 2.34, LQ + 0.13], [innerP + 1.25, 2.34, LQ + 0.13]], 0.014, { segs: 5 });
  s.flush({ tier: 'd', cast: false });
  const bdP = lp0 + (side > 0 ? 0.1 : 4.1), bdDir = side > 0 ? 1 : -1;
  L.sign({ kind: 'notice', title: BOARD[0], lines: BOARD.slice(1) }, side > 0 ? lp0 + 0.17 : lp1 - 0.17, 1.5, 1.9, [bdDir, 0], { w: 0.5, h: 0.66 });
  L.lamp('sconce', side > 0 ? lp1 - 0.1 : lp0 + 0.1, 2.15, 1.9, { faceL: [-bdDir, 0], clip: L.clip(lp0, 0.3, lp1, LQ, -0.2, H + 0.1, 0.02), power: night ? 0.25 : 0.55, K: 2700, range: 4 });
  L.path([[dP, 1.2], [dP, 2.0], [innerP, LQ - 0.5], [innerP, LQ + 1.0]], { width: 1.1 });
  void bdP;
  await T();

  // ---------------- the keeper's desk, the visitors' book, the hooks ----------------
  L.prop('counter', deskP, 0, deskQ, L.yaw(0, 1), { w: 1.8, d: 0.62, h: 0.92, body: R === 'ringside' ? CR.slate : shadeHex(wood, 1.1), top: '#7a5a3e' }, { noSpots: true });
  s.detail(() => {
    g.mat('weave', CR.plum); L.box(deskP - 0.7, 0.92, deskQ - 0.2, deskP - 0.25, 0.97, deskQ + 0.12, { bevel: 0.008 });
    g.mat('paper', '#efe6d2'); L.box(deskP - 0.67, 0.97, deskQ - 0.17, deskP - 0.28, 0.975, deskQ + 0.09, { faces: 'Y' });
    g.mat('wood', '#7a5a3e'); L.box(deskP + 0.2, 0.92, deskQ - 0.18, deskP + 0.6, 1.08, deskQ + 0.1, { bevel: 0.008 });
    g.mat('paper', '#f1e8d4'); for (let k = 0; k < 8; k++) L.box(deskP + 0.23 + k * 0.045, 1.0, deskQ - 0.15, deskP + 0.25 + k * 0.045, 1.12, deskQ + 0.07);
    g.mat('cast', CR.bronze); L.box(deskP - 0.1, 0.92, deskQ - 0.08, deskP + 0.05, 0.95, deskQ + 0.06);
  });
  L.lamp('globe', deskP, H, deskQ, { drop: 0.9, K: K - 200, power: night ? 0.15 : 1.0, clip: L.clip(0, 0.3, W, D, -0.2, H + 0.1, 0.05), range: 5 });
  drawLectern(M0, lectP, lectQ, 0, -1, wood);
  const hookA0 = side > 0 ? lp0 + 0.2 : innerP + 0.9, hookA1 = side > 0 ? innerP - 0.9 : lp1 - 0.2;
  const hookKind = R === 'peal' ? 'sash' : R === 'listening' ? 'trumpet' : R === 'ringside' ? 'plugs' : 'gloves';
  drawHooks(M0, LQ + 0.08, hookA0, hookA1, 1, hookKind, [CR.indigo, CR.plum, '#7a2a30', CR.slate, CR.primrose], new Rng(seed ^ 0x51));
  await T();

  // ---------------- the booths ----------------
  const occN = !open ? 0 : busy ? 5 : 2 + (r.chance(0.5) ? 1 : 0);
  const order = [0, 1, 2, 3, 4, 5, 6, 7].sort((x, y) => Math.abs(edges[x] + bw / 2 - (Q ? deskQ : deskP)) - Math.abs(edges[y] + bw / 2 - (Q ? deskQ : deskP)));
  const playK = order[shift || noon ? 0 : 1 + (seed % 2)];
  const occ = []; { const rr = new Rng(seed ^ 0x0cc); const pool = order.filter((k) => k !== playK); while (occ.length < occN && pool.length) occ.push(pool.splice(rr.i(0, pool.length - 1), 1)[0]); }
  const asleepK = open && !shift && occ.length ? occ[occ.length - 1] : -1;
  const BB = drawBooths(M, edges, C1, BD, { felt, wood, lamp: R === 'hands' ? 'violet' : 'warm', lit: occ, play: playK, trumpets: R === 'listening' });
  await T();

  // ---------------- the written wall ----------------
  const big = R === 'hands', wy0 = big ? 0.7 : 1.0, wy1 = big ? 2.45 : 2.2;
  const nPan = Math.max(6, Math.floor((wa1 - wa0 + 0.12) / ((big ? 1.1 : 0.95) + 0.12)));
  const boothA = BB.mids[playK];
  let first = 0, bestD = 1e9;
  const pwGuess = (wa1 - wa0 - (nPan - 1) * 0.12) / nPan;
  for (let i = 0; i <= nPan - ANSWERS.length; i++) { const am = wa0 + (i + 2.5) * (pwGuess + 0.12); const dd = Math.abs(am - boothA); if (dd < bestD) { bestD = dd; first = i; } }
  const WW = drawWall(M, C0, { a0: wa0, a1: wa1, y0: wy0, y1: wy1, pw: big ? 1.1 : 0.95, big, lit: open, skip: [first], r: new Rng(seed ^ 0x3a3a) });
  await T();
  const p1 = WW.panels[first];
  M.sign({ kind: 'notice', title: 'Answer, week one', lines: ['We hear you.', 'You are higher', 'than we are.', 'Here is ours.'] }, p1[0], (wy0 + wy1) / 2, C0 + 0.055, [0, 1], { w: Math.min(0.66, WW.pw - 0.06), h: Math.min(0.88, wy1 - wy0 - 0.06) });
  // readers' benches facing the wall
  const rdr = [];
  for (let a = mA0 + 1.0; a < Math.min(wa1, mA1) - 0.8; a += 4.2) { M.prop('bench', a, 0, C0 + 1.85, M.yaw(0, -1), { w: 1.6, wood }, { noSpots: true }); rdr.push(a); }
  await T();

  // ---------------- the middle: drawer cabinets and reading tables, in rows ----------------
  const rows = [];
  if (lay !== 2) {
    for (let c = mC0 + 0.5, k = 0; c <= mC1 - 0.4; c += 3.0, k++) rows.push({ v: c, u0: mA0, u1: mA1, kind: k % 3 === 1 ? 'table' : 'cab' });
  } else {
    const cm = (mC0 + mC1) / 2;
    for (let a = mA0 + 0.5, k = 0; a <= mA1 - 0.4; a += 3.0, k++) { rows.push({ v: a, u0: mC0, u1: cm - 0.9, kind: k % 2 ? 'table' : 'cab' }); rows.push({ v: a, u0: cm + 0.9, u1: mC1, kind: k % 2 ? 'table' : 'cab' }); }
  }
  const RM = lay === 2 ? frameAC(L, 1) : M;
  const seats = [], cabs = []; let tableLamps = 0; const lampAt = [];
  for (const row of rows) {
    const len = row.u1 - row.u0; if (len < 1.8) continue;
    const nr = Math.max(1, Math.ceil((len + 1.6) / (5.2 + 1.6))), rl = (len - (nr - 1) * 1.6) / nr;
    for (let i = 0; i < nr; i++) {
      const u0 = row.u0 + i * (rl + 1.6), u1 = u0 + rl;
      if (row.kind === 'cab') { drawCabinets(RM, u0, u1, row.v, { wood }); cabs.push({ u0, u1, v: row.v }); }
      else {
        const st = drawTable(RM, u0, u1, row.v, { r: new Rng(seed + rows.indexOf(row) * 31 + i), wood, seat: R === 'hands' ? '#d8d2c4' : undefined });
        for (const sx of st) seats.push(lay === 2 ? { a: sx[1], c: sx[0], du: 0, dv: sx[2], rm: true } : { a: sx[0], c: sx[1], dc: sx[2] });
        if (tableLamps < 4) { lampAt.push([(u0 + u1) / 2, row.v]); tableLamps++; }
      }
      await T();
    }
  }

  // ---------------- the group end ----------------
  const GG = drawGroupEnd(M, A1, C0 + 0.3, C1 - 0.3, { felt: felt[0], wood });
  await T();

  // ---------------- the play, the people, the light (lots_special_answers_play.js) ----------------
  const ctx = { s, lot, plan, game, L, M, M0, RM, g, W, D, info, seed, r, rid, R, lay, mir, Q, h, day, open, night, noon, shift, busy, lampNight, keeper, H, LQ, BD, GE, K,
    A0, A1, C0, C1, dP, side, innerP, deskP, deskQ, lectP, lectQ, aF, mA0, mA1, mC0, mC1, edges, bw, BB, occ, playK, asleepK, WW, first, wy0, wy1, wa0, wa1, rdr, cabs, seats, lampAt, GG, felt, wood, wallT, look, lp0, lp1, hookA0, hookA1, T };
  await addAnswers(ctx);
  if (game && game.params && game.params.citylog) console.log('[answers] ' + lot.id + ' ' + R + ' layout ' + lay + (mir ? ' mirrored' : '') + ' ' + W.toFixed(1) + ' x ' + D.toFixed(1) + ', ' + (open ? (busy ? 'busy' : 'open') : 'shut') + ': ' + Math.round(trisOf(s) - tris0) + ' triangles, ' + ((s.lights ? s.lights.length : 0) - l0) + ' lights, ' + (work + performance.now() - mark).toFixed(0) + ' ms work [' + slices.join(' ') + '], ' + (performance.now() - t0).toFixed(0) + ' ms with waits');
});

export const place = { id: 'carillon-lots-special-answers', name: 'Carillon: the answer room', order: 2, always: true, build() {} };
