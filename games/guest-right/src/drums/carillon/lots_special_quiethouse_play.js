// special.quiethouse: the lobby (the keeper's desk, the board of rooms with its keys, the book, the petition, the felt
// flap), the reading room, the light, the people and the things to do. Called by lots_special_quiethouse.js with the
// plan it made (c).
import { note } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { pick, sitAWhile, passTime } from '../../places/lots_quiet_kit.js';
import { CR, someone, firstOf, found, custom, bump, give, tell, choose, mover, n0 } from './lots_special_kit.js';
import { QH, wb, numeral, onRight } from './lots_special_quiethouse_parts.js';
import { BOOKSHELF, BOOK_SIGN, FLAP, KEEPER_AGAIN, KEEPER_FULL, KEEPER_GIVE, KEEPER_HI, KEEPER_SEVEN, KEEPER_SHORT, KNOCK_MORE, NO_KEY, PETITION, PETITION_RING, PETITION_SIGNED, PETITION_UNDER, PLUGS_LINE, QUARTERS_FELT, QUARTERS_PEAL, QUARTERS_RING, READING_CARD, READ_SIT, RESTS, RULES, RULES_UNDER, SHOES, SLEEP, SLEEP_MORE, boardLines, bookLines, knockLines } from './lots_special_quiethouse_words.js';

const WD = { BOOKSHELF, BOOK_SIGN, FLAP, KEEPER_AGAIN, KEEPER_FULL, KEEPER_GIVE, KEEPER_HI, KEEPER_SEVEN, KEEPER_SHORT, KNOCK_MORE, NO_KEY, PETITION, PETITION_RING, PETITION_SIGNED, PETITION_UNDER, PLUGS_LINE, QUARTERS_FELT, QUARTERS_PEAL, QUARTERS_RING, READING_CARD, READ_SIT, RESTS, RULES, RULES_UNDER, SHOES, SLEEP, SLEEP_MORE, boardLines, bookLines, knockLines };

const n4 = (seed, k) => (seed >>> k) % 4;
function setFlag(game, key, v) { if (!game.flags) return; game.flags[key] = v; if (game.story && game.story.persist) game.story.persist(); }

export async function addHouse(c) {
  const { s, L, g, r, seed, ring, cA, cB, cm, LA0, LA1, QL, dP, T } = c;
  const sgn = (dP < cm ? 1 : -1) * (r.chance(0.7) ? 1 : -1);
  // ---------------- the keeper's desk: a counter facing the way in, the book, the plugs, a lamp, the rules card ----------------
  const pd = Math.max(LA0 + 2, Math.min(LA1 - 2, dP + sgn * 3.4)), qd = Math.max(2.6, QL * 0.5);
  L.prop('counter', pd, 0, qd, L.yaw(-sgn, 0), { w: 2.4, d: 0.62, h: 0.92, body: shadeHex(c.wallT, 0.9), top: '#6a4a32' });
  const kp = pd + sgn * 0.75;
  // the book, open, a felt-tipped pen; the jar of plugs in paper twists; the rules card on a stand; a lamp low over it
  const bq = qd - 0.55;
  g.mat('wood', '#3a2a20'); L.box(pd - 0.2, 0.92, bq - 0.16, pd + 0.2, 0.935, bq + 0.16);
  g.mat('paper', '#efe8d6'); L.box(pd - 0.18, 0.935, bq - 0.15, pd + 0.18, 0.95, bq - 0.005); L.box(pd - 0.18, 0.935, bq + 0.005, pd + 0.18, 0.95, bq + 0.15);
  g.mat('plain', '#4a4a50'); for (let k = 0; k < 6; k++) { L.box(pd - 0.14 + k * 0.05, 0.951, bq - 0.13, pd - 0.115 + k * 0.05, 0.952, bq - 0.02); L.box(pd - 0.14 + k * 0.05, 0.951, bq + 0.02, pd - 0.12 + k * 0.05, 0.952, bq + 0.1 - (k % 3) * 0.02); }
  g.mat('paint', CR.ink); L.tube([[pd + 0.24, 0.94, bq - 0.1], [pd + 0.26, 0.94, bq + 0.06]], 0.006, { segs: 5 });
  const jq = qd + 0.6;
  g.mat('glaze', '#d8e0dc', { rough: -0.4 }); L.lathe(pd, jq, [[0.07, 0.92], [0.075, 0.94], [0.075, 1.08], [0.05, 1.1], [0.05, 1.12]], { segs: 12, capTop: false });
  g.mat('paper', CR.cream); for (let k = 0; k < 7; k++) L.ball(pd + ((k * 37) % 7 - 3) * 0.014, 0.95 + (k % 3) * 0.035, jq + ((k * 23) % 5 - 2) * 0.016, 0.02, 0.016, { segs: 5, rings: 3 });
  g.mat('wood', '#5a3d28'); L.box(pd - 0.02, 0.92, qd + 0.08, pd + 0.02, 1.12, qd + 0.32);
  g.mat('paper', CR.paper); L.box(pd - sgn * 0.03, 0.98, qd + 0.1, pd - sgn * 0.025, 1.18, qd + 0.3);
  s.flush({ tier: 'd' });
  if (ring) {   // an hourglass: the only clock a quiet house allows, since it does not tick
    g.mat('wood', '#4a3426'); for (const y of [0.92, 1.16]) L.cyl(pd + 0.05, y, qd - 1.0, 0.06, 0.02, { segs: 8 });
    g.mat('glaze', '#e8e4d8', { rough: -0.4 }); L.lathe(pd + 0.05, qd - 1.0, [[0.045, 0.94], [0.05, 0.99], [0.01, 1.04], [0.05, 1.09], [0.045, 1.16]], { segs: 10 });
    g.mat('plain', '#c8a86a'); L.lathe(pd + 0.05, qd - 1.0, [[0.04, 0.945], [0.02, 0.985], [0, 0.99]], { segs: 8 });
    s.flush({ tier: 'd' });
  }
  const clipL = L.clip(LA0, 0.3, LA1, QL, -0.2, QH.HL + 0.1, 0.05);
  L.lamp('globe', pd, 1.75, qd - 0.1, { drop: QH.HL - 1.75, r: 0.13, K: ring ? 3300 : 2600, power: 0.8, clip: clipL, range: 5 });
  // the way in: a felt runner from the door to the corridor doors; benches for waiting along the front; pots
  L.prop('rug', dP, 0, QL * 0.45, L.yaw(0, 1), { w: 1.3, d: QL - 1.2, a: shadeHex(c.wallT, 1.1), b: c.lobbyT, mat: 'felt' });
  const benches = [];
  for (const bp of [dP - sgn * 3.2, dP - sgn * 5.8]) {
    if (bp < LA0 + 1.4 || bp > LA1 - 1.4) continue;
    L.prop('lots-quiet.lowbench', bp, 0, 0.75, L.yaw(0, 1), { w: 1.8, wood: '#3f2e22', felt: shadeHex(c.wallT, 1.15) }, { noSpots: true });
    benches.push([bp, 0.75]);
  }
  for (const pp of [LA0 + 0.7, LA1 - 0.7]) L.prop('plant', pp, 0, 0.8, r.f(0, 6), { kind: r.chance(0.5) ? 'fern' : 'broad', size: 1.1, pot: shadeHex(CR.umber, 1.1), seed: seed + pp });
  await T();
  // by each corridor door: felt slippers to borrow (felt) or a boot rack and a primrose line (ringside)
  for (const cp of [cA, cB]) {
    const rp = cp + (cp < cm ? -1.7 : 1.7);
    L.block(rp - 0.55, 0, QL - 0.42, rp + 0.55, 0.62, QL - 0.08, 'wood', '#4a3426', { bevel: 0.01 });
    g.mat('wood', '#5a4030'); L.box(rp - 0.54, 0.3, QL - 0.41, rp + 0.54, 0.32, QL - 0.09);
    for (let k = 0; k < 8; k++) {
      const u = rp - 0.42 + (k % 4) * 0.28, y = k < 4 ? 0.02 : 0.32, col = ring ? ['#2f3b68', '#50627a', '#3a393f', '#4a4038'][(k + seed) % 4] : [CR.charcoal, CR.oatmeal, CR.rose, CR.slate][(k * 3 + seed) % 4];
      g.mat(ring ? 'paint' : 'felt', col); L.box(u - 0.1, y, QL - 0.36, u - 0.01, y + (ring ? 0.18 : 0.06), QL - 0.12, { bevel: 0.02 }); L.box(u + 0.01, y, QL - 0.36, u + 0.1, y + (ring ? 0.18 : 0.06), QL - 0.12, { bevel: 0.02 });
    }
    if (ring) { g.mat('paint', CR.primrose, { rough: 0.3 }); L.box(cp - 0.9, 0.004, QL - 0.95, cp + 0.9, 0.009, QL - 0.85, { faces: 'Y' }); }
    else { g.mat('rush', '#a08a5a'); L.lathe(cp + (cp < cm ? 1.4 : -1.4), QL - 0.45, [[0.2, 0], [0.24, 0.3], [0.22, 0.32], [0, 0.02]], { segs: 12, capTop: false }); g.mat('felt', CR.oatmeal); for (let k = 0; k < 4; k++) L.box(cp + (cp < cm ? 1.4 : -1.4) - 0.14 + k * 0.07, 0.2, QL - 0.55, cp + (cp < cm ? 1.4 : -1.4) - 0.09 + k * 0.07, 0.34, QL - 0.35, { bevel: 0.02 }); }
    s.flush({ tier: 'd' });
  }
  await T();
  // the board of rooms on the back wall: a hook for every room, its key on it while the room is free; numbers in brass
  const B = { p0: cm - 1.5, p1: cm + 1.5, y0: 1.05, y1: 2.0, q: QL - 0.07 };
  g.mat('wood', '#3a2a20'); wb(L, 'p', B.q, -1, B.p0 - 0.06, B.y0 - 0.06, B.p1 + 0.06, B.y1 + 0.06, 0, 0.03);
  g.mat('felt', shadeHex(c.wallT, 0.8)); wb(L, 'p', B.q, -1, B.p0, B.y0, B.p1, B.y1, 0.03, 0.04);
  const per = Math.ceil(c.N / 2), flip = !onRight(L, [0, 1], [1, 0]);
  const hookAt = (num) => { const k = num - 1, row = Math.floor(k / per), col = k % per; return [B.p0 + 0.2 + col * (B.p1 - B.p0 - 0.4) / Math.max(1, per - 1), B.y1 - 0.12 - row * 0.46]; };
  g.mat('cast', CR.bronze, { rough: -0.2 });
  for (let n = 1; n <= c.N; n++) { const [hp, hy] = hookAt(n); L.tube([[hp, hy, B.q - 0.04], [hp, hy, B.q - 0.08], [hp, hy + 0.025, B.q - 0.09]], 0.005, { segs: 4 }); }
  for (let n = 1; n <= c.N; n++) {
    const [hp, hy] = hookAt(n), w = n < 10 ? 0.025 : 0.025 * 2 + 0.011;
    numeral(n, 0, 0, 0.025, 0.05, (u0, v0, u1, v1) => { const a = flip ? w - u1 : u0, b = flip ? w - u0 : u1; L.box(hp - w / 2 + a, hy - 0.33 + v0, B.q - 0.045, hp - w / 2 + b, hy - 0.33 + v1, B.q - 0.04); });
  }
  s.flush({ tier: 'd', cast: false });
  const keys = {};
  for (const o of c.rooms) {
    if (o.state !== 'free' || o.num === c.keyN) continue;
    const [hp, hy] = hookAt(o.num);
    keys[o.num] = mover(L, [hp, hy, B.q - 0.09], (H) => {
      H.mat('cast', CR.bronze, { rough: -0.25 }); H.box(hp - 0.006, hy - 0.11, B.q - 0.095, hp + 0.006, hy - 0.01, B.q - 0.085); H.box(hp - 0.022, hy - 0.035, B.q - 0.095, hp + 0.022, hy - 0.005, B.q - 0.085); H.box(hp, hy - 0.11, B.q - 0.095, hp + 0.018, hy - 0.1, B.q - 0.085);
      H.mat('felt', [CR.plum, CR.slate, CR.rose, CR.primrose][o.num % 4]); H.box(hp - 0.025, hy - 0.2, B.q - 0.094, hp + 0.025, hy - 0.115, B.q - 0.084);
    }, { radius: 0.3 });
  }
  // the count of rooms free, chalked on a slate under the heading: it goes down by one when you take a room
  const freeNow = c.rooms.filter((o) => o.state === 'free' && o.num !== c.keyN).length;
  const SL = { p: B.p1 + 0.55, y: 1.25 };
  g.mat('stone', CR.board); wb(L, 'p', B.q, -1, SL.p - 0.26, SL.y - 0.05, SL.p + 0.26, SL.y + 0.42, 0, 0.025);
  g.mat('wood', '#5a3d28'); wb(L, 'p', B.q, -1, SL.p - 0.29, SL.y - 0.08, SL.p + 0.29, SL.y - 0.05, 0, 0.04);
  s.flush({ tier: 'd' });
  const chalk = (n) => mover(L, [SL.p, SL.y + 0.18, B.q - 0.03], (H) => { H.mat('plain', '#e8e4d8'); const w = n < 10 ? 0.12 : 0.12 * 2 + 0.054; numeral(n, 0, 0, 0.12, 0.26, (u0, v0, u1, v1) => { const a = flip ? w - u1 : u0, b = flip ? w - u0 : u1; H.box(SL.p - w / 2 + a, SL.y + 0.04 + v0, B.q - 0.03, SL.p - w / 2 + b, SL.y + 0.04 + v1, B.q - 0.026); }); }, { radius: 0.4 });
  const cNow = chalk(freeNow), cLess = freeNow > 0 ? chalk(freeNow - 1) : null;
  if (cLess) cLess.hide(true);
  const nights = [341, 341, 333, 352, 318, 347, 329, 356][seed % 8];
  L.sign({ kind: 'notice', title: 'ROOMS', lines: ['Nights full last year: ' + nights, 'Rooms free now:'] }, SL.p, 2.15, B.q - 0.03, [0, -1], { w: 0.62, h: 0.42 });
  await T();
  await addFlap(c);
  await addMore(c, { pd, qd, kp, bq, jq, sgn, B, SL, keys, cNow, cLess, freeNow, nights, benches, clipL });
}

// The felt flap in the lobby's back wall: one panel folded back on a hook to show the stone 0.62 m behind it, the
// battens that hold the felt out, and the loose stuffing in the gap.
async function addFlap(c) {
  const { s, L, g, QL, flapP, lobbyT, T } = c;
  const p0 = flapP - 0.5, p1 = flapP + 0.5, y0 = 0.35, y1 = 2.15, qs = QL + 0.07, qk = QL + 0.62;
  g.mat('stone', '#8a8274', { rough: 0.15 }); L.box(p0, y0, qk, p1, y1, qk + 0.08, { faces: 'q' });
  g.mat('plaster', '#a89e8a'); L.box(p0 - 0.02, y0, qs, p0, y1, qk, { faces: 'P' }); L.box(p1, y0, qs, p1 + 0.02, y1, qk, { faces: 'p' });
  L.box(p0, y0 - 0.02, qs, p1, y0, qk, { faces: 'Y' }); L.box(p0, y1, qs, p1, y1 + 0.02, qk, { faces: 'y' });
  // the battens: stand-offs from the stone to the felt's plane, and the rails the felt hangs on
  g.mat('wood', '#9a7a52');
  for (const y of [0.55, 1.95]) for (const p of [p0 + 0.08, p1 - 0.08]) L.box(p - 0.025, y - 0.025, qs + 0.02, p + 0.025, y + 0.025, qk);
  for (const p of [p0 + 0.08, p1 - 0.08]) L.box(p - 0.03, y0 + 0.02, qs + 0.02, p + 0.03, y1 - 0.02, qs + 0.08);
  g.mat('plain', '#2a2622'); L.box(p0 + 0.06, 1.2, qk - 0.004, p0 + 0.2, 1.24, qk);
  // the stuffing, loose
  g.mat('felt', '#8c8a86');
  const rs = new Rng(c.seed ^ 0xf1a9);
  for (let k = 0; k < 14; k++) L.ball(p0 + 0.15 + rs.f(0, 0.7), y0 + 0.12 + rs.f(0, 1.5) * (k < 8 ? 0.25 : 1), qs + 0.22 + rs.f(0, 0.3), rs.f(0.09, 0.16), rs.f(0.07, 0.12), { segs: 7, rings: 4 });
  // three layers of felt at the cut edge, and the panel itself folded back into the room on a cord
  for (let k = 0; k < 3; k++) { g.mat('felt', shadeHex(lobbyT, 0.75 + k * 0.12)); L.box(p0 - 0.04, y0, QL - 0.07 + k * 0.045, p0, y1, QL - 0.03 + k * 0.045); }
  const pf = mixHex(CR.charcoal, lobbyT, 0.35); g.mat('felt', pf); const tp = p1 + 0.48, tq = QL - 0.86;
  L.quad([p1, y0, QL - 0.07], [tp, y0, tq], [tp, y1, tq], [p1, y1, QL - 0.07], { double: true });
  g.mat('felt', shadeHex(pf, 0.8)); for (let k = 1; k < 4; k++) { const f = k / 4, a = [p1 + (tp - p1) * f, QL - 0.07 + (tq - QL + 0.07) * f]; L.box(a[0] - 0.012, y0, a[1] - 0.012, a[0] + 0.012, y1, a[1] + 0.012); }
  L.quad([p1 + 0.02, y0, QL - 0.1], [tp + 0.02, y0, tq - 0.03], [tp + 0.02, y1, tq - 0.03], [p1 + 0.02, y1, QL - 0.1], { double: true });
  g.mat('weave', '#cdbf9e'); L.tube([[tp, 1.9, tq], [p1 + 1.05, 1.98, QL - 0.08]], 0.006, { segs: 4 });
  g.mat('cast', CR.bronze); L.box(p1 + 1.03, 1.95, QL - 0.1, p1 + 1.08, 2.0, QL - 0.07);
  g.mat('paper', CR.paper); L.box(p1 + 0.6, 1.3, QL - 0.075, p1 + 0.85, 1.48, QL - 0.07);
  s.flush({ tier: 'd', cast: false });
  L.solid(Math.min(p1, tp), y0, Math.min(QL, tq), Math.max(p1, tp), y1, QL);
  c.flapAt = [flapP, QL - 0.6];
  await T();
}

// The reading room, the corridor lamps, the light, the people, the things to do and the zone.
async function addMore(c, x) {
  const { s, L, g, r, seed, ring, reg, game, info, cA, cB, cm, LA0, LA1, QL, QR, QX, QB, turn, h, T } = c;
  // ---------------- the reading room: bays between felt screens, deep chairs, standard lamps, shelves, no tables ----------------
  const nb = Math.max(2, Math.round((LA1 - LA0) / 6.6)), bw = (LA1 - LA0) / nb, chairs = [], lampsAt = [];
  const clipR = L.clip(LA0, QX, LA1, QB, -0.2, QH.HQ + 0.1, 0.05);
  const scr = Math.min(2.6, (QB - QX) * 0.42);
  for (let b = 0; b < nb; b++) {
    const a0 = LA0 + b * bw, a1 = a0 + bw, mid = (a0 + a1) / 2;
    if (b > 0) { L.block(a0 - 0.05, 0, QB - scr, a0 + 0.05, 2.2, QB, 'felt', shadeHex(c.wallT, 1.1), { bevel: 0.02 }); }
    L.prop('shelving', mid, 0, QB - 0.3, L.yaw(0, -1), { w: Math.min(2.4, bw - 1.4), h: 2.0, d: 0.32, shelves: 5, wood: '#5a4030' });
    const bc = [CR.plum, CR.slate, CR.oatmeal, CR.indigo, CR.brown, CR.rose, CR.charcoal];
    for (let k = 0; k < 5; k++) { const y = 0.1 + k * 0.378, sw = Math.min(2.4, bw - 1.4) - 0.1; for (let u = mid - sw / 2, j = 0; u < mid + sw / 2 - 0.05; j++) { const tw = 0.035 + ((j * 7 + k + b) % 4) * 0.012, th = 0.2 + ((j * 5 + k) % 5) * 0.03; g.mat('paper', bc[(j + k * 3 + b) % bc.length]); L.box(u, y, QB - 0.42, u + tw, y + th, QB - 0.2); u += tw + 0.004; } }
    s.flush({ tier: 'd', cast: false });
    L.prop('rug', mid, 0, QB - scr * 0.7 - 0.6, L.yaw(1, 0), { w: Math.min(3.4, bw - 1.2), d: 2.4, a: [CR.plum, CR.slate, CR.brown][(b + seed) % 3], b: CR.oatmeal, mat: 'felt' });
    const cq = QB - scr * 0.7 - 0.6, cc = [CR.plum, CR.slate, CR.rose, CR.brown, CR.charcoal, CR.indigo];
    const seats = [[mid - 1.1, cq - 0.4, 0.8, 0.2], [mid + 1.1, cq - 0.35, -0.8, 0.25], [mid + (b % 2 ? -0.4 : 0.4), cq + 0.95, 0.1, -1]];
    for (const [pp, qq, dp, dq] of seats) { L.prop('carillon.qh-chair', pp, 0, qq, L.yaw(dp, dq), { c: cc[(chairs.length + seed) % cc.length], stool: chairs.length % 3 === 1 }, { noSpots: true }); chairs.push([pp, qq, dp, dq]); }
    const lp = mid + (b % 2 ? 1.8 : -1.8), lq = cq + 0.6;
    g.mat('cast', CR.bronze, { rough: -0.2 }); L.lathe(lp, lq, [[0.16, 0], [0.14, 0.03], [0.02, 0.05], [0.015, 1.4], [0.03, 1.42]], { segs: 10 });
    g.mat('felt', shadeHex(c.wallT, 1.05)); L.lathe(lp, lq, [[0.05, 0.2], [0.05, 0.5], [0.0, 0.5]], { segs: 8 });
    g.mat('paper', '#f2c891', { emissive: 2.0, lamp: true }); L.lathe(lp, lq, [[0.22, 1.36], [0.14, 1.62], [0, 1.625]], { segs: 12, capBottom: false });
    s.flush({ tier: 'd' });
    L.post(lp, lq, 0.18, 0, 1.6);
    lampsAt.push([lp, lq]);
    await T();
  }
  // a long felt bench under the front wall, for whoever is waiting for a room
  L.prop('lots-quiet.lowbench', cm + (turn ? 3 : 0), 0, QX + 0.55, L.yaw(0, 1), { w: 2.6, wood: '#3f2e22', felt: shadeHex(c.wallT, 1.2) }, { noSpots: true });
  // ---------------- the light: few lamps, low, pools on felt ----------------
  const lk = ring ? 3000 : 2500;
  lampsAt.forEach((lp, k) => { if (k < 4 && (nb <= 4 || k % 2 === 0 || k === nb - 1)) L.light({ at: [lp[0], 1.45, lp[1]], color: '#ffb87e', power: 2.2, range: 6, clip: clipR, lamp: true, radius: 0.15 }); });
  for (const cp of [cA, cB]) {
    const q1 = turn ? QX : QR, clipC = L.clip(cp - QH.CW, QL, cp + QH.CW, q1, -0.2, QH.HC + 0.1, 0.05);
    const ops = c.rooms.filter((o) => o.sl.cp === cp).map((o) => [o.sl.sd, o.opening]);
    [0.22, 0.55, 0.86].forEach((t, k) => {
      const sd = k % 2 ? 1 : -1; let q = QL + (q1 - QL) * t;
      for (let i = 0; i < 6 && ops.some(([d, op]) => d === sd && q > op[0] - 0.3 && q < op[1] + 0.3); i++) q += 0.4;
      L.lamp('sconce', cp + sd * (QH.CW - 0.08), 0.55, q, { faceL: [-sd, 0], clip: clipC, power: 0.75, K: lk - 200, range: 4.6 });
    });
  }
  if (turn) L.lamp('sconce', cm, 0.55, QX - 0.1, { faceL: [0, -1], clip: L.clip(cA, QR, cB, QX, -0.2, QH.HC + 0.1, 0.05), power: 0.75, K: lk - 200, range: 4.6 });
  L.lamp('globe', c.dP, 2.3, QL * 0.42, { drop: QH.HL - 2.3, K: lk, power: 0.9, clip: x.clipL, range: 6 });
  L.glow(LA0, 0, 0.3, LA1, QH.HL, QL + 0.75, { sky: '#e8d2b0', ground: '#7a6a58', power: 0.12 });
  L.glow(LA0, 0, QX, LA1, QH.HQ, QB, { sky: '#e0c8a4', ground: '#6a5a48', power: 0.08 });
  for (const cp of [cA, cB]) L.glow(cp - QH.CW, 0, QL, cp + QH.CW, QH.HC, turn ? QX : QR, { sky: '#d8c0a0', ground: '#5a4a3c', power: 0.11 });
  await T();
  await addLife(c, Object.assign(x, { chairs, nb }));
}

// People by the hour, the walkways, the things to do, the zone.
async function addLife(c, x) {
  const { s, L, r, seed, ring, reg, game, info, cA, cB, cm, LA0, LA1, QL, QR, QX, QB, turn, h, day, lot, T } = c;
  const tq = ['quiethouse', 'quiet', reg === 'felt' ? 'sleepers' : 'shifts'];
  const keepN = firstOf(c.keeper);
  // ---------------- people ----------------
  L.spot('counter', x.kp, 0, x.qd, L.yaw(-x.sgn, 0), { tags: tq.concat(['keeper']) });
  const thursday = day === 'Thursday' && h >= 18.5 && h < 22;
  const nr = ring ? (h >= 8 && h < 16 ? 2 : h >= 16 && h < 22 ? 3 : 2) : thursday ? 6 : h >= 18 && h < 22 ? 5 : h >= 22 || h < 7 ? 1 : 2;
  const cs = x.chairs.slice(); for (let i = cs.length - 1; i > 0; i--) { const j = r.i(0, i); const t = cs[i]; cs[i] = cs[j]; cs[j] = t; }
  cs.slice(0, nr).forEach((ch) => L.spot('sit', ch[0], 0.47, ch[1], L.yaw(ch[2], ch[3]), { tags: tq.concat(['read', thursday ? 'bells' : 'still']) }));
  const waiting = ring ? (h >= 7.5 && h < 9.5) : thursday || (h >= 18 && h < 21);
  if (waiting) x.benches.forEach((b, k) => { if (k < (thursday ? 2 : 1)) L.spot('sit', b[0] + 0.4, 0.4, b[1], L.yaw(0, 1), { tags: tq.concat(['wait']) }); });
  if (h >= 7 && h < 10) L.spot('work', cA, 0, (QL + QR) / 2, L.yaw(0, 1), { tags: tq.concat(['sweep']) });
  // walkways: in at the door, to the desk, to each corridor door, down the corridors, round the reading room
  L.path([[c.dP, 1.2], [c.dP, QL - 1.6], [cA, QL - 1.6], [cA, QL + 0.6]], { width: 1.1, tags: tq });
  L.path([[c.dP, QL - 1.6], [cB, QL - 1.6], [cB, QL + 0.6]], { width: 1.1, tags: tq });
  L.path([[c.dP, 2.0], [x.pd - x.sgn * 1.1, x.qd]], { width: 0.9 });
  const rq = QX + 1.4;
  for (const cp of [cA, cB]) L.path([[cp, QL + 0.6], [cp, turn ? QR + 0.9 : rq]], { width: 1.0, tags: tq });
  if (turn) L.path([[cA, QR + 0.9], [cB, QR + 0.9]], { width: 1.0, tags: tq });
  L.path([[LA0 + 1.2, rq], [LA1 - 1.2, rq]], { width: 1.0, tags: tq });
  if (turn) L.path([[cm, QR + 0.9], [cm, rq]], { width: 1.0 });
  await T();

  // ---------------- the room: take one at the desk, lie down in it ----------------
  const st = { key: c.keyN || 0, slept: c.slept };
  const pRight = onRight(L, [0, 1], [1, 0]);
  const sideOf = (num) => {
    const o = c.rooms.find((rm) => rm.num === num); if (!o) return 'down the corridor';
    const cor = (o.sl.cp > cm) === pRight ? 'the right-hand corridor' : 'the left-hand corridor', sd = (o.sl.sd > 0) === pRight ? 'on the right' : 'on the left';
    return 'in ' + cor + ', ' + sd;
  };
  const fill = (t, n) => t.replace('<n>', String(n)).replace('<side>', sideOf(n));
  const takeRoom = async (gm) => {
    if (st.key) return tell(gm, keepN, [fill(WD.KEEPER_AGAIN[n4(seed, 3)], st.key)]);
    const avail = c.rooms.filter((o) => o.state === 'free' && o.num !== st.key);
    if (!avail.length) return tell(gm, keepN, [WD.KEEPER_FULL[n4(seed, 5)]]);
    await tell(gm, keepN, [WD.KEEPER_HI[reg][n4(seed, 1)]]);
    const opts = avail.slice(0, 6).map((o) => ({ label: 'Room ' + o.num, sub: (o.bed && o.bed.y < 0.46 ? 'a bed' : 'a deep chair') + (o.num === 7 ? ', and it doesn\'t tick' : ''), value: o.num }));
    const v = await choose(gm, keepN, 'Which room. Two hours, 0.6 kWh', opts.concat([{ label: 'Not now', sub: '', value: '__no' }]));
    if (!v || v === '__no') return;
    if (v === 7) await tell(gm, keepN, [WD.KEEPER_SEVEN[n4(seed, 7)]]);
    // free to the lamp-night shift: in the hours after it ends, the keeper asks, and takes your word
    const hh = gm.clock ? gm.clock.hours : 13;
    const shift = hh >= 6.5 && hh < 12 ? await choose(gm, keepN, ['Off the lamp-night. It is free if you are.', 'Lamp-night shift. Then it is free.', 'If you were on the lamp-night, it is free. The shift sleeps for nothing.', 'Off a shift. Lamp-nights sleep for nothing here.'][n4(seed, 13)], [{ label: 'I was on the lamp-night', sub: 'free', value: 'yes' }, { label: 'No, I will pay', sub: '0.6 kWh', value: 'no' }]) : 'no';
    if (shift !== 'yes' && gm.wallet && gm.wallet.spend && !gm.wallet.spend(0.6, 'A quiet room, two hours')) return tell(gm, keepN, [WD.KEEPER_SHORT[n4(seed, 9)]]);
    st.key = v; setFlag(gm, 'cr.qh.key:' + lot.id, v);
    if (x.keys[v]) x.keys[v].hide(true);
    if (x.cLess) { x.cNow.hide(true); x.cLess.hide(false); }
    L.sfx(gm, 'clunk', x.pd, 1.0, x.qd, { vol: 0.12 });
    await tell(gm, keepN, [fill(WD.KEEPER_GIVE[reg][n4(seed, 11)], v)]);
    if (give(gm, 'ear-plugs')) note(gm, WD.PLUGS_LINE);
    custom(gm, 'Plugs at the desk'); custom(gm, 'Shoes outside');
  };
  L.act(x.pd - x.sgn * 0.55, 1.2, x.qd, 1.5, () => (st.key ? 'Ask the keeper about your room' : 'Ask the keeper for a room'), (gm) => takeRoom(gm));
  // lying down: the door shuts slowly, the lamp goes down, your shoes go outside, two hours pass
  const rest = async (gm, o) => {
    if (st.key !== o.num) return note(gm, WD.NO_KEY[(seed + o.num) % 4]);
    if (st.slept && gm.wallet && gm.wallet.spend && !gm.wallet.spend(0.6, 'A quiet room, two hours more')) return note(gm, WD.KEEPER_SHORT[(seed + 1) % 4]);
    await sitAWhile(L, gm, o.bed.p, o.bed.q, o.bed.dp, o.bed.dq, 0, null, o.bed.y);
    if (o.door && o.door.set) o.door.set(false, gm);
    if (o.lit) o.lit.hide(true);
    if (o.light) o.light.scale = 0.22;
    if (o.shoes) o.shoes.hide(false);
    custom(gm, 'Shoes outside');
    await passTime(gm, 120);
    st.slept = true; setFlag(gm, 'cr.qh.slept:' + lot.id, 1);
    const n = bump(gm, 'cr.quiethouse.rests');
    await tell(gm, 'The quiet house', [WD.SLEEP, WD.SLEEP_MORE[reg][(seed + n) % 4], WD.RESTS(n)]);
  };
  for (const o of c.rooms) {
    if (!o.bed) continue;
    L.act(o.bed.p, 0.8, o.bed.q, 1.3, () => (st.key === o.num ? (st.slept ? 'Lie down again for two hours' : 'Lie down for two hours') : 'Look at the ' + (o.bed.y < 0.46 ? 'bed' : 'chair')), (gm) => rest(gm, o));
  }
  // ---------------- the things to read ----------------
  const nm = (k) => someone(new Rng(seed ^ (0x51 + k * 977)));
  const rq4 = { peal: WD.QUARTERS_PEAL[seed % 8], felt: WD.QUARTERS_FELT[(seed >>> 3) % 8], ring: WD.QUARTERS_RING[(seed >>> 5) % 8] };
  const book = WD.bookLines(rq4, [nm(0), nm(1), nm(2), nm(3)]);
  L.act(x.pd - x.sgn * 0.5, 1.1, x.bq, 1.0, 'Read the book by the desk', async (gm) => {
    L.sfx(gm, 'book', x.pd, 0.95, x.bq, { vol: 0.25 });
    await tell(gm, 'The book by the desk', [book[0][n4(seed, 2)], book[1][n4(seed, 4)]]);
    const v = await choose(gm, 'The book by the desk', 'Write in it', [{ label: 'Write a line', sub: '', value: 'y' }, { label: 'Leave it', sub: '', value: 'n' }]);
    if (v === 'y') { L.sfx(gm, 'paper', x.pd, 0.95, x.bq, { vol: 0.2 }); note(gm, WD.BOOK_SIGN[(seed + bump(gm, 'cr.qh.book')) % 4]); }
  });
  L.act(x.pd - x.sgn * 0.45, 1.15, x.qd + 0.2, 0.9, 'Read the rules', (gm) => tell(gm, 'The rules', [WD.RULES, WD.RULES_UNDER[reg][n4(seed, 6)]]));
  L.act(x.pd - x.sgn * 0.5, 1.05, x.jq, 0.8, 'Take a twist of plugs', (gm) => { if (give(gm, 'ear-plugs')) note(gm, WD.PLUGS_LINE); else note(gm, 'You have plugs already. The jar is for the next person.'); custom(gm, 'Plugs at the desk'); });
  const freeNow = () => c.rooms.filter((o) => o.state === 'free' && o.num !== st.key).length;
  L.act(cm, 1.5, QL - 0.7, 1.8, 'Read the board of rooms', (gm) => tell(gm, 'The board of rooms', WD.boardLines({ nights: x.nights, free: freeNow(), booked: 280 + seed % 60, shoes: 2 + seed % 5, full: c.N - 1, rooms: c.N, k: n4(seed, 8) })));
  // the petition (the felt quarters' Nine O'Clock; ringside's sheet is thin)
  const pp = Math.max(LA0 + 1, Math.min(LA1 - 1, c.dP - x.sgn * 2.4));
  L.prop('table', pp, 0, 0.75, L.yaw(0, 1), { w: 0.7, d: 0.45, h: 0.95, wood: '#5a3d28' });
  L.g.mat('paper', CR.paper); L.box(pp - 0.2, 0.95, 0.6, pp + 0.2, 0.96, 0.9); L.g.mat('plain', '#3a3a40'); for (let k = 0; k < 7; k++) L.box(pp - 0.16, 0.961, 0.63 + k * 0.035, pp - 0.02 + (k % 3) * 0.05, 0.962, 0.64 + k * 0.035); s.flush({ tier: 'd', cast: false });
  L.sign({ kind: 'notice', title: WD.PETITION.title, lines: WD.PETITION.lines }, pp, 1.75, 0.36, [0, 1], { w: 0.6, h: 0.5 });
  const base = (ring ? 40 : 900) + (seed % (ring ? 60 : 700));
  L.act(pp, 1.2, 1.1, 1.3, () => (ring ? 'Read the petition' : 'Sign the Nine O’Clock petition'), async (gm) => {
    custom(gm, 'Nine O’Clock');
    if (ring) return tell(gm, 'The petition', [WD.PETITION.lines.join(' '), WD.PETITION_RING[n4(seed, 10)]]);
    const n = bump(gm, 'cr.nineoclock.signed');
    L.sfx(gm, 'paper', pp, 0.96, 0.75, { vol: 0.2 });
    await tell(gm, 'The petition', [WD.PETITION.lines.join(' '), WD.PETITION_UNDER[n4(seed, 12)], 'Names on this sheet: ' + n0(base + Math.min(n, 1)) + '.', WD.PETITION_SIGNED[(seed + n) % 4]]);
  });
  // the felt off the wall: the flap, and a knock on a corridor wall
  L.act(c.flapAt[0], 1.3, c.flapAt[1], 1.4, 'Look behind the felt flap', (gm) => { found(gm, 'felt-off-wall'); return tell(gm, 'The felt flap', [WD.FLAP[n4(seed, 13)], WD.KNOCK_MORE[n4(seed, 14)]]); });
  {
    const opsA = c.rooms.filter((o) => o.sl.cp === cA && o.sl.sd < 0).map((o) => o.opening);
    let kq = (QL + QR) / 2; for (let i = 0; i < 10 && opsA.some((op) => kq > op[0] - 0.5 && kq < op[1] + 0.5); i++) kq += 0.5;
    L.act(cA - QH.CW + 0.3, 1.3, kq, 1.2, 'Knock on the wall', (gm) => { L.sfx(gm, 'knock', cA - QH.CW, 1.3, kq, { vol: 0.12 }); found(gm, 'felt-off-wall'); return tell(gm, 'The wall', [WD.knockLines((seed + bump(gm, 'cr.qh.knock')) % 4), WD.KNOCK_MORE[n4(seed, 15)]]); });
  }
  // shoes outside: the first sleeper's door in each corridor
  for (const cp of [cA, cB]) {
    const o = c.rooms.filter((rm) => rm.sl.cp === cp && rm.state === 'taken').sort((a, b) => a.dq0 - b.dq0)[0];
    if (!o) continue;
    L.act(o.shoeAt[0], 0.5, o.shoeAt[1], 1.1, ring ? 'Look at the boots' : 'Look at the shoes', (gm) => { custom(gm, 'Shoes outside'); return tell(gm, ring ? 'Boots outside a door' : 'Shoes outside a door', [WD.SHOES[reg][(seed + o.num) % 4]]); });
  }
  // the reading room: sit, the card, the shelves
  const ch = x.chairs[(seed >>> 2) % x.chairs.length];
  L.act(ch[0], 0.9, ch[1], 1.2, 'Sit and read a while', (gm) => sitAWhile(L, gm, ch[0], ch[1], ch[2], ch[3], 30, WD.READ_SIT[reg][(seed + (gm.flags ? gm.flags['cr.qh.read'] || 0 : 0)) % 4], 0.47).then(() => bump(gm, 'cr.qh.read')));
  const bwid = (LA1 - LA0) / x.nb;
  L.act(LA0 + bwid * 0.5, 1.3, QB - 0.8, 1.6, 'Look at the shelves', (gm) => { L.sfx(gm, 'book', LA0 + bwid * 0.5, 1.2, QB - 0.3, { vol: 0.2 }); return tell(gm, 'The reading room', [WD.READING_CARD[n4(seed, 16)], WD.BOOKSHELF[n4(seed, 18)]]); });
  await T();

  // ---------------- the zone, and almost nothing to hear ----------------
  const zn = ring ? 'The quiet house · day sleepers' : 'The quiet house';
  const zs = info.name + ' · ' + c.N + ' rooms · ' + (c.nFree <= 1 ? 'nearly full' : c.nFree + ' free') + ' · felt three layers deep';
  // (qh: viewpoints for the test tools that step inside: [x, z, yaw, pitch])
  const V = (p, q, dp, dq, pitch) => { const a = L.P(p, q); return [a[0], a[1], L.look(dp, dq), pitch || 0]; };
  const fr = c.rooms.find((o) => o.bed && o.state === 'free'), tk = c.rooms.find((o) => o.state === 'taken');
  const views = { door: V(c.dP, 1.0, 0, 1), desk: V(cm, 1.4, (x.pd - cm) * 0.3, 1), board: V(cm, QL - 2.6, 0, 1, 0.05), corr: V(cA, QL + 0.5, 0, 1, -0.05), reading: V(cm, QX + 0.9, 0.2, 1, -0.05), flap: V(c.flapAt[0] + 0.4, QL - 2.4, 0.1, 1, -0.1) };
  if (fr) views.room = V(fr.pi + fr.sl.sd * 0.6, fr.dm, fr.bed.p - fr.pi - fr.sl.sd * 0.6, fr.bed.q - fr.dm, -0.2);
  if (fr) views.roomdoor = V(fr.pw - fr.sl.sd * 1.5, fr.dm - 2.4, fr.sl.sd * 0.8, 1, -0.05);
  if (tk) views.shoes = V(tk.pw - tk.sl.sd * 0.8, tk.dm + (tk.shoeAt[1] > tk.dm ? -1.4 : 1.4), tk.sl.sd * 0.6, tk.shoeAt[1] > tk.dm ? 1 : -1, -0.25);
  L.zone({ place: 'carillon-quiethouse', name: zn, sub: zs, ambience: 'quiet', reverb: 'felt', cell: info.key, top: QH.HL + 0.2, env: { warmth: 0.32, bloom: 0.06, vignette: 0.34 }, qh: { c: L.P(cm, QL), views } });
  const rp = L.P(cm, (QX + QB) / 2);
  s.loop('air', rp[0], 1.5, rp[1], { vol: 0.025, radius: 14 });
  void QB;
}
