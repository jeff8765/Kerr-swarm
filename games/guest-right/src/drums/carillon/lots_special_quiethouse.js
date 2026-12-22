// special.quiethouse: the quiet house (content/drums/carillon.md, section 5). Quiet rooms by the hour for day sleepers,
// students before a test, new parents, the tired and peal-quarter people on practice night. A lobby along the street
// with the keeper's desk; from it two felt corridors run back, double doors at each end, with rooms of 3 by 4 m off
// both sides (ten to sixteen in all), every wall felt hung on battens 0.62 m off the stone; at the far end a reading
// room with chairs and no tables (tables invite tapping). In some blocks the corridors turn and meet before the
// reading room. Rooms are 0.3 kWh an hour, free to the lamp-night shift: take one at the desk and sleep two hours.
// Felt quarters fill on practice night; ringside fills eight till four with day sleepers.
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local } from '../../places/lots_quiet_kit.js';
import { CR, regionOf, lookNow, someone, hourOf, dayOf, within, tally, bigFront } from './lots_special_kit.js';
import { trisOf } from './lots_centre_kit.js';
import { QH, roomSlot, ldoor, pleats } from './lots_special_quiethouse_parts.js';
import { addHouse } from './lots_special_quiethouse_play.js';
import { FRONT_NAME, PLATE } from './lots_special_quiethouse_words.js';

const SHOES_FELT = ['#3a393f', '#bcb2a1', '#4a2b4e', '#c79891', '#50627a', '#7a5534', '#8c9398'];
const BOOTS = ['#2f3b68', '#50627a', '#3a393f', '#4a4038', '#2f3b68'];
const LEAVES = ['#4a3a30', '#3f3530', '#4a2b4e', '#3a393f', '#5a4636'];

// How full the house is now (design: felt fullest Thursday 19:00 to 22:00; ringside fullest 08:00 to 16:00).
function fullness(reg, h, day) {
  if (reg === 'ringside') return within(h, 8, 16) ? 0.9 : within(h, 16, 22) ? 0.5 : within(h, 22, 2) ? 0.35 : 0.55;
  if (day === 'Thursday' && within(h, 19, 22)) return 0.95;
  return within(h, 23.5, 7) ? 0.72 : within(h, 7, 12) ? 0.55 : within(h, 12, 18) ? 0.45 : within(h, 18, 22) ? 0.7 : 0.8;
}

registerLot('special.quiethouse', async (s, lot, plan, game, tick) => {
  let work = 0, mark = performance.now(); const slices = [];
  const T = async () => { const nw = performance.now(); work += nw - mark; slices.push(Math.round(nw - mark)); await tick(); mark = performance.now(); }, t0 = performance.now(), tris0 = trisOf(s), l0 = s.lights ? s.lights.length : 0;
  const info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const mir = r.chance(0.5), L = local(s, lot, mir), g = L.g, W = L.W, D = L.D;
  const reg = regionOf(info) === 'ringside' ? 'ringside' : 'felt', ring = reg === 'ringside';
  const look = lookNow(seed + (info.style || 0));
  const h = hourOf(game), day = dayOf(game);

  // ---------------- the plan: two wings of rooms, a lobby in front, a reading room behind ----------------
  let turn = r.chance(0.45);
  const extra = r.f(0, Math.max(0, Math.min(7, W - 0.6 - 4 * QH.WING - 1)));
  const S = 2 * QH.WING + extra, span = S + 2 * QH.WING;
  const cm = W / 2 + r.f(-0.5, 0.5) * Math.max(0, W - 0.6 - span), cA = cm - S / 2, cB = cm + S / 2;
  const LA0 = Math.max(0.3, cA - QH.WING), LA1 = Math.min(W - 0.3, cB + QH.WING);
  const QL = r.f(6.4, 7.6);
  let nps = Math.max(3, Math.min(4, Math.floor((D - 0.3 - QL - 6.5 - (turn ? 1.8 : 0) - 0.4) / QH.PITCH)));
  if (D - 0.3 - (QL + nps * QH.PITCH + 0.4) - (turn ? 1.8 : 0) < 4.5) { turn = false; nps = 3; }
  const QR = QL + nps * QH.PITCH + 0.4, QX = turn ? QR + 1.8 : QR, QB = D - 0.3;
  const wallT = mixHex(look.felt[0] || CR.charcoal, ring ? CR.slate : CR.charcoal, 0.55);
  const corT = mixHex(look.felt[0] || CR.charcoal, ring ? CR.cream : CR.oatmeal, 0.42);   // the corridor felt, lighter so the low lamps carry
  const lobbyT = mixHex(mixHex(look.felt[1 % look.felt.length] || CR.oatmeal, CR.oatmeal, 0.5), CR.charcoal, 0.38), plasterT = mixHex(look.pal.wall, CR.cream, 0.5);
  const keeper = someone(r);

  // the slots: both sides of both corridors, numbered up one side and down the other; one or two kept for linen
  const slots = [];
  for (const cp of [cA, cB]) for (const sd of [-1, 1]) for (let k = 0; k < nps; k++) slots.push({ cp, sd, k: sd < 0 ? k : nps - 1 - k, qs: QL + 0.2 + (sd < 0 ? k : nps - 1 - k) * QH.PITCH, lo: r.chance(0.5) });
  const nLinen = r.i(0, 2);
  for (let k = 0; k < nLinen; k++) { const i = r.i(0, slots.length - 1); if (!slots[i].linen) slots[i].linen = true; }
  let num = 0; for (const sl of slots) if (!sl.linen) sl.num = ++num;
  const N = num;
  // who is in: free rooms by the hour; the player's room (taken at the desk, and slept in) stays theirs for the visit
  const keyN = tally(game, 'cr.qh.key:' + lot.id), slept = tally(game, 'cr.qh.slept:' + lot.id) > 0;
  let nFree = Math.round(N * (1 - fullness(reg, h, day)) + r.f(-1, 1));
  nFree = Math.max(1, Math.min(7, N - 3, nFree));
  const order = slots.filter((sl) => !sl.linen).map((sl) => sl.num);
  for (let i = order.length - 1; i > 0; i--) { const j = r.i(0, i); const t = order[i]; order[i] = order[j]; order[j] = t; }
  const free = new Set(order.slice(0, nFree));
  if (keyN && !free.has(keyN)) { free.delete(order[nFree - 1]); free.add(keyN); }
  let lights = 0;
  const pram = !ring && r.chance(0.6) ? order[nFree + 1] : -1, book = !ring ? order[nFree + 2] : -1;

  // ---------------- the shell ----------------
  L.floor(0, 0.27, W, D, 0, 'terrazzo', mixHex(CR.cream, '#a89c88', 0.55));
  L.ceil(LA0, 0.3, LA1, QL, QH.HL, 'felt', CR.oatmeal);
  L.ceil(LA0, QX, LA1, QB, QH.HQ, 'felt', mixHex(CR.oatmeal, lobbyT, 0.4));
  for (const cp of [cA, cB]) { L.ceil(cp - QH.CW, QL, cp + QH.CW, turn ? QX : QR, QH.HC, 'felt', shadeHex(CR.oatmeal, 0.82)); L.floor(cp - 0.5, QL, cp + 0.5, turn ? QX : QR, 0.008, 'felt', shadeHex(wallT, 0.75), { noCollide: true }); }
  if (turn) { L.ceil(cA + QH.CW, QR, cB - QH.CW, QX, QH.HC, 'felt', shadeHex(CR.oatmeal, 0.82)); L.floor(cA + 0.5, QR + 0.4, cB - 0.5, QX - 0.4, 0.008, 'felt', shadeHex(wallT, 0.75), { noCollide: true }); }
  await T();
  // the street front: a blank felt-quiet face, a few windows into the lobby with their felt curtains drawn
  const dP = cm + r.f(-2.5, 2.5) * (r.chance(0.5) ? 1 : 0.3);
  const wins = []; for (let p = LA0 + 2.2; p < LA1 - 1.8; p += r.f(4.2, 5.4)) if (Math.abs(p - dP) > 3.8) wins.push([p, 1.5]);
  const nm = FRONT_NAME[reg][(seed >>> 4) % 4];
  const mirFlag = L.mirror; L.mirror = false;
  let F;
  try { F = await bigFront(L, plan, { doorP: dP, doorW: 1.6, doorH: 2.3, wins, sill: 1.0, top: 2.35, fin: look.fin, H: QH.HL, name: nm, letters: ring ? CR.cream : CR.gold, glow: 0.7, felt: wallT, frame: shadeHex(wallT, 0.8), inner: { tint: lobbyT, mat: 'felt', dado: { h: 1.0, mat: 'felt', tint: shadeHex(lobbyT, 0.62) }, skirt: shadeHex(lobbyT, 0.5) } }, T); } finally { L.mirror = mirFlag; }
  g.mat('felt', wallT, { sway: 0.06 });
  for (const w of F.wins) { const a = w[0] - w[1] / 2 - 0.1, b = w[0] + w[1] / 2 + 0.1; L.sheet([a, 2.5, 0.42], [b, 2.5, 0.42], [b, 0.95, 0.46], [a, 0.95, 0.46], { sag: 0.02, ripple: 0.06, nu: 6, nv: 3 }); }
  s.flush({ tier: 'd', cast: false });
  await T();
  L.sign({ kind: 'plate', text: PLATE[reg][0], lines: [PLATE[reg][1]] }, dP + 1.55, 1.5, -0.008, [0, -1], { w: 0.5, h: 0.22 });
  await T();
  // the lobby's walls: felt, a darker felt dado; its back wall has the two corridor doors (and the flap, see the play)
  const flapP = cA + QH.CW + 1.4 + r.f(0, 1.5);
  const lw = { mat: 'felt', tint: lobbyT, t: 0.14, skirt: shadeHex(lobbyT, 0.5), dado: { h: 1.0, mat: 'felt', tint: shadeHex(lobbyT, 0.62) } };
  L.wallQ(LA0, 0.3, QL, 0, QH.HL, lw); L.wallQ(LA1, 0.3, QL, 0, QH.HL, lw);
  L.wallP(QL, LA0, LA1, 0, QH.HL, Object.assign({ openings: [{ at: cA - 0.8 - LA0, w: 1.6, h: 2.25 }, { at: flapP - 0.5 - LA0, w: 1.0, h: 1.8, sill: 0.35 }, { at: cB - 0.8 - LA0, w: 1.6, h: 2.25 }] }, lw));
  // the reading room's walls; its front wall has a corridor door each (or one, where the corridors turn and meet)
  const rw = { mat: 'felt', tint: mixHex(lobbyT, plasterT, 0.3), t: 0.14, skirt: CR.umber, dado: { h: 0.9, mat: 'wood', tint: shadeHex(CR.umber, 0.85) } };
  L.wallQ(LA0, QX, QB, 0, QH.HQ, rw); L.wallQ(LA1, QX, QB, 0, QH.HQ, rw); L.wallP(QB, LA0, LA1, 0, QH.HQ, rw);
  const rdoors = turn ? [cm] : [cA, cB];
  L.wallP(QX, LA0, LA1, 0, QH.HQ, Object.assign({ openings: rdoors.map((p) => ({ at: p - 0.8 - LA0, w: 1.6, h: 2.25 })) }, rw));
  await T();

  // ---------------- the rooms ----------------
  const c = { s, lot, plan, game, L, g, W, D, info, seed, r, reg, ring, look, h, day, keeper, N, nFree, free, keyN, slept, slots, cA, cB, cm, LA0, LA1, QL, QR, QX, QB, turn, nps, dP, flapP, wallT, lobbyT, plasterT, T, rooms: [] };
  let ti = 0;
  for (const sl of slots) {
    const isFree = !sl.linen && free.has(sl.num), mine = sl.num === keyN && slept;
    const inner = mixHex(look.felt[(sl.num + 2) % look.felt.length] || CR.oatmeal, ring ? CR.pewter : CR.oatmeal, 0.5);
    const out = roomSlot(c, { cp: sl.cp, sd: sl.sd, qs: sl.qs, num: sl.num || 0, lo: sl.lo, state: sl.linen ? 'linen' : isFree ? 'free' : 'taken', kind: r.chance(0.3) ? 'chair' : 'bed',
      wall: wallT, inner, lit: isFree && lights++ < 6, ring, mine, extra: sl.num === pram ? 'pram' : sl.num === book ? 'book' : null,
      shoe: mine ? CR.indigo : ring ? BOOTS[(sl.num * 3 + seed) % BOOTS.length] : SHOES_FELT[(sl.num * 5 + seed) % SHOES_FELT.length], leaf: LEAVES[(seed + sl.num) % LEAVES.length],
      wood: ['#5a4030', '#6a4a32', '#4a3426'][(sl.num + seed) % 3], cover: [CR.plum, CR.slate, CR.rose, CR.indigo, CR.brown, CR.charcoal][(sl.num * 7 + seed) % 6] });
    out.sl = sl; c.rooms.push(out);
    if (++ti % (isFree || mine ? 1 : 4) === 0) await T();
  }
  // ---------------- the corridors: felt walls with the room doors in them, pleats, baffles, double doors ----------------
  for (const cp of [cA, cB]) for (const sd of [-1, 1]) {
    const pw = cp + sd * QH.CW, outer = (cp === cA && sd < 0) || (cp === cB && sd > 0), q1 = turn && outer ? QX : QR;
    const ops = c.rooms.filter((o) => o.sl.cp === cp && o.sl.sd === sd).map((o) => o.opening).sort((a, b) => a[0] - b[0]);
    L.wallQ(pw, QL, q1, 0, QH.HC, { mat: 'felt', tint: corT, t: 0.12, skirt: false, openings: ops.map((op) => ({ at: op[0] - QL, w: op[1] - op[0], h: QH.HC })) });
    pleats(L, 'q', pw - sd * 0.06, -sd, QL + 0.1, q1 - 0.1, 0.04, 2.48, corT, 0.34, ops);
  }
  if (turn) {
    L.wallP(QR, cA + QH.CW, cB - QH.CW, 0, QH.HC, { mat: 'felt', tint: corT, t: 0.12, skirt: false });
    pleats(L, 'p', QR + 0.06, 1, cA + QH.CW + 0.1, cB - QH.CW - 0.1, 0.04, 2.48, corT, 0.34);
  }
  await T();
  g.mat('felt', shadeHex(CR.oatmeal, 0.7));
  for (const cp of [cA, cB]) for (let q = QL + 1.2; q < (turn ? QX : QR) - 0.6; q += 2.4) L.box(cp - QH.CW + 0.06, QH.HC - 0.34, q - 0.03, cp + QH.CW - 0.06, QH.HC, q + 0.03, { faces: 'yqQ' });
  s.flush({ tier: 's' });
  const leaf = { mat: 'felt', tint: shadeHex(wallT, 0.9), style: 'plain', auto: true };
  for (const cp of [cA, cB]) {
    for (const [hp, ld] of [[cp - 0.8, 1], [cp + 0.8, -1]]) ldoor(L, Object.assign({ along: 'p', hp, hq: QL, ldir: ld, open: [0, 1], w: 0.8, h: 2.25 }, leaf));
  }
  for (const rp of rdoors) for (const [hp, ld] of [[rp - 0.8, 1], [rp + 0.8, -1]]) ldoor(L, Object.assign({ along: 'p', hp, hq: QX, ldir: ld, open: [0, 1], w: 0.8, h: 2.25 }, leaf));
  await T();

  // ---------------- the lobby, the reading room, the light, the people and the things to do (the play) ----------------
  await addHouse(c);
  if (game && game.params && game.params.citylog) console.log('[quiethouse] ' + lot.id + ' ' + reg + ' ' + N + ' rooms (' + nFree + ' free), ' + (turn ? 'turn' : 'straight') + (mir ? ' mirrored' : '') + ', W ' + W.toFixed(1) + ' D ' + D.toFixed(1) + ': ' + Math.round(trisOf(s) - tris0) + ' triangles, ' + ((s.lights ? s.lights.length : 0) - l0) + ' lights, ' + (work + performance.now() - mark).toFixed(0) + ' ms work [' + slices.join(' ') + '], ' + (performance.now() - t0).toFixed(0) + ' ms with waits');
});

export const place = { id: 'carillon-lots-special-quiethouse', name: 'Carillon: quiet house', order: 2, always: true, build() {} };
