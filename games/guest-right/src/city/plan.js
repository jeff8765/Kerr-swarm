// The plan of a generated block: where its court, hall, lobby, shops, special rooms and house rows go.
// Pure: the same cell always gives the same plan. Everything a builder needs is in absolute coordinates of the
// layer's frame (x spinward, z toward the back), so a lot module never needs to know how the block was laid out.
//
// A block is one cell of the grid (src/core/layout.js), about 210 m round by 208 m along:
//   - its AVENUE runs spinward through the middle (8 m wide, z = cell centre), its STREET along the axis (6 m wide);
//   - they cross in the COURT, an atrium two to six decks tall;
//   - the HALL (one long table) lies along the court's front side; LOTS line both sides of every arm.
// The canonical layout below is mirrored east-west and front-back by the cell's seed, so no two neighbours match.
//
// plan = { info, H (street ceiling), court: { x0, z0, x1, z1, decks, top, sides }, hall: lot, lots: [lot...], strips: [strip...],
//          exits: { spin, anti, back, front }: each { open, name (the next block), built }, avenue: { z, hw }, street: { x, hw } }
// lot  = { id, kind, use, x0, z0, x1, z1, front: 'n' | 's' | 'e' | 'w' (the side of the footprint its street or court is on:
//          n = low z, s = high z, w = low x, e = high x), onCourt: bool, seed, name?, trade? ... }
// strip = { axis: 'x' | 'z', side: -1 | +1 (which side of the street: low or high across it), a0, a1, front (the line the fronts stand on),
//           items: [{ a0, a1, kind: 'lot' | 'lotside' | 'houses' | 'pier', lot? }] }
import { BLOCK_Z, wrapI, J_MIN, J_MAX } from '../core/layout.js';
import { Rng } from '../core/util.js';
import { cellInfo } from './city.js';
import { TRADES, keeps, ifKeeps } from '../core/content.js';
import { PROFILE } from '../core/profile.js';
import { byBand, weightList } from './regions.js';

export const STREET_H = 3.4, AVE_HW = 4, ST_HW = 3, LOT_H = 3.2;

// rooms a block keeps besides its shops: [use, sign text, sub]
const DRAWS = keeps('ledger') ? 'the court clerk · the draws' : 'the court clerk · the minutes';      // the flat lottery is the Ledger's
const ROOMS = {
  low: [['clinic', 'CLINIC', 'walk in'], ['choir', 'CHOIR ROOM', 'Tuesdays and Thursdays'], ['office', 'BLOCK OFFICE', DRAWS], ['laundry', 'LAUNDRY', 'the night price after eleven'], ['nursery', 'THE WARM FLOOR', 'day nursery'], ['toys', 'TOYS ON LOAN', 'mended between borrowers']],
  middle: [['clinic', 'CLINIC', 'walk in'], ['choir', 'CHOIR ROOM', 'every evening somewhere'], ['office', 'BLOCK OFFICE', DRAWS], ['laundry', 'LAUNDRY', 'the night price after eleven'], ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'], ['letters', 'LETTER ROOM', 'read aloud, once']],
  high: [['clinic', 'CLINIC', 'bone days · walk in'], ['choir', 'ELDERS’ CHOIR', 'afternoons'], ['office', 'BLOCK OFFICE', 'the court clerk · the hour desk'], ['laundry', 'LAUNDRY', 'the night price after eleven'], ['tea', 'TEA DANCE', 'Thursdays · half a g'], ['notes', 'NOTE ROOM', 'the yearly notes come in here']],
};
// what the big special lots can be, by band: [kind, weight]. Lot modules register under 'special.<kind>' (see lots.js).
const SPECIAL_XL = { low: [['school', 3], ['baths', 2], ['playhall', 2], ['inn', 1], ['market', 1]], middle: [['workshops', 3], ['baths', 2], ['theatre', 1], ['reading', 2], ['market', 2]], high: [['garden', 3], ['baths', 2], ['reading', 2], ['dancehall', 2]] };
const SPECIAL_L = { low: [['dimwood', 2], ['square', 2], ['naming', 1], ['cradle', 1]], middle: [['dimwood', 2], ['square', 2], ['stillroom', 1], ['studio', 2]], high: [['dimwood', 2], ['square', 1], ['lamprow', 3], ['stillroom', 1]] };
// What a special lot is called on its sign when nobody has built it (src/city/lots.js plainSpecial): [SIGN, sub].
export const SPECIAL_LABELS = { dimwood: ['DIM WOOD', 'lit like a cloudy evening'], square: ['BRIGHT SQUARE', 'lit like an overcast day'], school: ['SCHOOL', 'the long hall at half past three'], baths: ['BATHS', 'warm from the loop'], playhall: ['PLAY HALL', 'slides · ropes · a timing board'], inn: ['INN', ifKeeps('guestRight', 'guest-right beds', 'beds by the night')], market: ['SECOND MARKET', 'every thing with its card'], workshops: ['WORKSHOPS', 'benches by the hour'], theatre: ['THEATRE', 'nobody shouts'], reading: ['READING ROOMS', 'what came in by light today'], garden: ['LAMP GARDEN', 'pooled light'], dancehall: ['TEA DANCE', 'half a g'], naming: ['NAMING ROOMS', 'both families in the room'], cradle: ['CRADLE ARCADE', 'pram berths · warm benches'], stillroom: ['STILL ROOM', 'felt, and nothing said'], studio: ['LIGHT STUDIOS', 'pooled light, taken in turns'], lamprow: ['LAMP ROW', 'fourteen gardens in one strip'] };
// A shared special by another name (PROFILE.specialNames, src/drums/README.md "Specials by another name"):
//   { market: { name: 'The stalls', sign: 'THE STALLS', sub: 'one line', words: { 'SECOND MARKET': 'THE STALLS' } },
//     stalls: { as: 'market', name: ... } }   (a kind of the drum's own, built by a shared builder)
const SN = PROFILE.specialNames || {};
export function specialBase(kind) { const e = SN[kind]; return e && typeof e.as === 'string' ? e.as : kind; }
const swaps = new Map();
// the words swapped while the special is built (src/world/look.js setWordSwap), or null
export function specialSwap(kind) {
  if (swaps.has(kind)) return swaps.get(kind);
  const e = SN[kind]; let out = null;
  if (e) {
    out = []; const lab = SPECIAL_LABELS[specialBase(kind)];
    for (const k in e.words || {}) if (k && typeof e.words[k] === 'string') out.push([k, e.words[k], false]);
    if (lab && e.sign) out.push([lab[0], e.sign, true]);
    if (lab && e.name) out.push([lab[0].charAt(0) + lab[0].slice(1).toLowerCase(), e.name, true]);
    if (lab && lab[1] && e.sub) out.push([lab[1], e.sub, true]);
    out.sort((a, b) => b[0].length - a[0].length);
    if (!out.length) out = null;
  }
  swaps.set(kind, out); return out;
}
// A drum's profile may give its own tables (PROFILE.mix: { rooms, xl, l }, each whole or by band), and so may each region.
const PM = PROFILE.mix || {};
// a mix's centre: one kind, or a weighted list of kinds from which each block takes one by its address
function pickCentre(v, seed) {
  if (!v || typeof v === 'string') return v || null;
  if (!Array.isArray(v) || !v.length) return null;
  let t = 0; for (const e of v) t += e[1];
  let x = (((seed >>> 0) * 2654435761 >>> 0) % 100003) / 100003 * t;
  for (const e of v) { x -= e[1]; if (x <= 0) return e[0]; }
  return v[0][0];
}
// a number from a block's seed and a salt, 0 to 1, that touches no other choice of the block's
function chanceOf(seed, salt) { return (((((seed ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0) * 2654435761) >>> 0) % 100003) / 100003; }
// The court's size: half its width round the drum (CW) and its depth behind the avenue (CS), as the plan asks, within
// what a block holds (src/drums/README.md, "Courts"): CW 12 to 40, CS 6 to 44. CN, the depth in front, is always 14.
export const COURT_LIMITS = { halfWidth: [12, 40], back: [6, 44], front: 14 };
function weighted(r, list) { let t = 0; for (const e of list) t += e[1]; let x = r.next() * t; for (const e of list) { x -= e[1]; if (x <= 0) return e[0]; } return list[0][0]; }

export function planCell(L, i, j) {
  const info = cellInfo(L, i, j), r = new Rng(info.seed ^ 0x2545f491);
  const HU = info.pitch / 2, HW = BLOCK_Z / 2, cx = info.x, cz = info.z;
  const fu = r.chance(0.5) ? 1 : -1, fw = r.chance(0.5) ? 1 : -1;
  // what this block's region (and failing that its drum) says about courts and about which rooms a block keeps
  const RM = (info.region && info.region.mix) || {}, RP = Object.assign({}, PROFILE.plan, info.region && info.region.plan);
  const cwList = RP.courtHalf || [20, 24, 28], csList = RP.courtBack || [14, 20], dk = RP.decks || [2, 6];
  const CL = COURT_LIMITS, CW = Math.max(CL.halfWidth[0], Math.min(CL.halfWidth[1], cwList[r.i(0, 2) % cwList.length])), CN = CL.front, CS = Math.max(CL.back[0], Math.min(CL.back[1], csList[(r.chance(0.5) ? 0 : 1) % csList.length]));
  const CB = Math.min(17, CW);                      // the court's back shops reach 17 m either side of the street, or the court's edge
  const decks = Math.max(2, Math.min(info.decks, dk[0] + Math.min(r.i(0, 4), Math.max(0, dk[1] - dk[0]))));
  const XL = byBand(RM.xl || PM.xl, info.band) || SPECIAL_XL[info.band], LG = byBand(RM.l || PM.l, info.band) || SPECIAL_L[info.band];
  const ROOM_LIST = byBand(RM.rooms || PM.rooms, info.band) || ROOMS[info.band];
  const xlChance = RM.xlChance === undefined ? (PM.xlChance === undefined ? 0.55 : PM.xlChance) : RM.xlChance;
  const lots = [], strips = [];
  let nid = 0;
  // ---- canonical (u, w) to the frame's (x, z), with the mirrors
  const X = (u) => cx + fu * u, Z = (w) => cz + fw * w;
  const frontMap = (f) => (f === 'n' ? (fw > 0 ? 'n' : 's') : f === 's' ? (fw > 0 ? 's' : 'n') : f === 'w' ? (fu > 0 ? 'w' : 'e') : (fu > 0 ? 'e' : 'w'));
  const lot = (kind, u0, w0, u1, w1, front, extra) => {
    const xa = X(u0), xb = X(u1), za = Z(w0), zb = Z(w1);
    const l = Object.assign({ id: info.key + '/' + kind + (nid++), kind, x0: Math.min(xa, xb), z0: Math.min(za, zb), x1: Math.max(xa, xb), z1: Math.max(za, zb), front: frontMap(front), seed: (info.seed ^ (nid * 2654435761)) >>> 0, onCourt: false }, extra);
    lots.push(l); return l;
  };
  // a strip along the avenue (axis x) or the street (axis z), with its items in canonical order
  const strip = (axis, side, items) => {
    const out = { axis, side: axis === 'x' ? side * fw : side * fu, items: [] };
    out.front = axis === 'x' ? cz + out.side * AVE_HW : cx + out.side * ST_HW;
    for (const it of items) {
      if (it.a1 - it.a0 < 0.05) continue;
      const m = axis === 'x' ? [X(it.a0), X(it.a1)] : [Z(it.a0), Z(it.a1)];
      out.items.push(Object.assign({}, it, { a0: Math.min(m[0], m[1]), a1: Math.max(m[0], m[1]) }));
    }
    out.items.sort((p, q) => p.a0 - q.a0);
    if (out.items.length) { out.a0 = out.items[0].a0; out.a1 = out.items[out.items.length - 1].a1; strips.push(out); }
    return out;
  };
  // the trades of this region: all of the drum's, or the ones the region lists (a trade listed twice is twice as common)
  const tradeIds = byBand(RM.trades || PM.trades, info.band) || null;
  const trades = tradeIds ? tradeIds.map((id) => TRADES.find((t) => t.id === id)).filter(Boolean) : TRADES.slice();
  if (!trades.length) for (const t of TRADES) trades.push(t);
  for (let k = trades.length - 1; k > 0; k--) { const q = r.i(0, k); const t = trades[k]; trades[k] = trades[q]; trades[q] = t; }
  let ti = 0;
  const shopLot = (u0, w0, u1, w1, front, extra) => { const t = trades[ti++ % trades.length]; return lot('shop', u0, w0, u1, w1, front, Object.assign({ trade: t.id, tradeKind: t.kind, name: t.names[r.i(0, t.names.length - 1)], sub: t.sub }, extra)); };
  const rooms = ROOM_LIST.slice(); for (let k = rooms.length - 1; k > 0; k--) { const q = r.i(0, k); const t = rooms[k]; rooms[k] = rooms[q]; rooms[q] = t; }
  let ri = 0;
  const roomLot = (u0, w0, u1, w1, front, extra) => { const t = rooms[ri++ % rooms.length]; return lot('room', u0, w0, u1, w1, front, Object.assign({ use: t[0], name: t[1], sub: t[2] }, extra)); };
  const D = 9.5;                                    // depth of an ordinary lot behind its front
  // a special the drum calls by another name carries it (name, sign, sub) for any builder that reads them
  const named = (o) => { const e = SN[o.special]; if (e) { if (e.name) o.name = e.name; if (e.sign) o.sign = e.sign; if (e.sub) o.sub = e.sub; } return o; };

  // ---- the hall along the court's front side, east of the street
  const hallLen = Math.min([56, 70, 84][r.i(0, 2)], HU - 9);
  const hall = lot('hall', 3.2, -27.5, 3.2 + hallLen, -CN, 's', { onCourt: true, courtSpan: [X(3.2), X(CW)].sort((a, b) => a - b), name: info.hall, cook: info.cook, dish: info.dish, centre: info.centre || pickCentre(RM.centre || PM.centre, info.seed) || null,
    kitchen: (() => { const a = X(18), b = X(42), c = Z(-34), d = Z(-27.5); return { x0: Math.min(a, b), x1: Math.max(a, b), z0: Math.min(c, d), z1: Math.max(c, d) }; })() });
  // ---- rooms on the court: one beside the hall, two on the back side
  const cnw = roomLot(-CW + 2, -27.5, -3.2, -CN, 's', { onCourt: true });
  const cbw = shopLot(-CB, CS, -3.2, CS + 11, 'n', { onCourt: true }), cbe = shopLot(3.2, CS, CB, CS + 11, 'n', { onCourt: true });

  // ---- avenue, front side (toward the hall), spinward arm: shops, the lift lobby, a last shop, houses
  {
    const items = [{ a0: CW, a1: CW + 2, kind: 'pier' }]; let u = CW + 2;
    const nShops = 3 + (r.chance(0.5) ? 1 : 0);
    for (let k = 0; k < nShops; k++) { const w = r.f(8, 9.5); const l = shopLot(u, -AVE_HW - D, u + w, -AVE_HW, 's'); items.push({ a0: u, a1: u + w, kind: 'lot', lot: l.id }); u += w; }
    items.push({ a0: u, a1: u + 0.5, kind: 'pier' }); u += 0.5;
    const lobby = lot('lobby', u, -AVE_HW - D, u + 14, -AVE_HW, 's', { name: info.name.toUpperCase() + ' CORE' }); items.push({ a0: u, a1: u + 14, kind: 'lot', lot: lobby.id }); u += 14;
    if (HU - 0.6 - u > 13) { const w = r.f(8, 9.5); const l = shopLot(u, -AVE_HW - D, u + w, -AVE_HW, 's'); items.push({ a0: u, a1: u + w, kind: 'lot', lot: l.id }); u += w; }
    items.push({ a0: u, a1: HU - 0.6, kind: 'houses' }, { a0: HU - 0.6, a1: HU, kind: 'pier' });
    strip('x', -1, items);
  }
  // ---- avenue, front side, anti arm: two or three of the block's own rooms, then houses (and sometimes a big special at the far end)
  {
    const items = [{ a0: -CW - 2, a1: -CW, kind: 'pier' }]; let u = -CW - 2;
    const n = 2 + (r.chance(0.6) ? 1 : 0);
    for (let k = 0; k < n; k++) { const w = r.f(9, 11.5); const l = roomLot(u - w, -AVE_HW - D, u, -AVE_HW, 's'); items.push({ a0: u - w, a1: u, kind: 'lot', lot: l.id }); u -= w; }
    const far = -HU + 0.6;
    if (r.chance(xlChance) && u >= far + 36.4) {          // (a wide court's rooms can reach where it would stand)
      const kind = weighted(r, XL);
      const l = lot('special', far + 0.4, -40, far + 36.4, -AVE_HW, 's', named({ special: kind, size: 'xl' }));
      items.push({ a0: far + 36.4, a1: u, kind: 'houses' }, { a0: far + 0.4, a1: far + 36.4, kind: 'lot', lot: l.id }, { a0: far, a1: far + 0.4, kind: 'pier' });
    } else items.push({ a0: far, a1: u, kind: 'houses' });
    items.push({ a0: -HU, a1: far, kind: 'pier' });
    strip('x', -1, items);
  }
  // ---- avenue, back side, spinward arm: a shop, then the big special lot, then houses
  {
    const items = [{ a0: CW, a1: CW + 2, kind: 'pier' }];
    const s1 = shopLot(CW + 2, AVE_HW, CW + 12, AVE_HW + D, 'n'); items.push({ a0: CW + 2, a1: CW + 12, kind: 'lot', lot: s1.id });
    const kind = weighted(r, XL);
    const xl0 = Math.max(42, CW + 12), xl1 = Math.min(100, HU - 5);
    items.push({ a0: CW + 12, a1: xl0, kind: 'houses' });
    const l = lot('special', xl0, AVE_HW, xl1, 36, 'n', named({ special: kind, size: 'xl' })); items.push({ a0: xl0, a1: xl1, kind: 'lot', lot: l.id });
    items.push({ a0: xl1, a1: HU - 0.6, kind: 'houses' }, { a0: HU - 0.6, a1: HU, kind: 'pier' });
    strip('x', 1, items);
  }
  // ---- avenue, back side, anti arm: houses, the smaller special (a dim wood, a bright square), houses
  {
    const kind = weighted(r, LG);
    const la = Math.min(-36, -CW - 2), lb = la - 24;      // beyond a wide court
    const l = lot('special', lb, AVE_HW, la, 24, 'n', named({ special: kind, size: 'l' }));
    strip('x', 1, [{ a0: -CW - 2, a1: -CW, kind: 'pier' }, { a0: la, a1: -CW - 2, kind: 'houses' }, { a0: lb, a1: la, kind: 'lot', lot: l.id }, { a0: -HU + 0.6, a1: lb, kind: 'houses' }, { a0: -HU, a1: -HU + 0.6, kind: 'pier' }]);
  }
  // ---- street, back arm: the sides of the two court rooms, shops, then houses
  for (const side of [1, -1]) {
    const items = [{ a0: CS, a1: CS + 11, kind: 'lotside', lot: (side > 0 ? cbe : cbw).id }, { a0: CS + 11, a1: CS + 11.5, kind: 'pier' }]; let w = CS + 11.5;
    const n = 2 + (r.chance(0.5) ? 1 : 0);
    for (let k = 0; k < n; k++) { const len = r.f(8.5, 10); const l = side > 0 ? shopLot(ST_HW, w, ST_HW + 10, w + len, 'w') : shopLot(-ST_HW - 10, w, -ST_HW, w + len, 'e'); items.push({ a0: w, a1: w + len, kind: 'lot', lot: l.id }); w += len; }
    items.push({ a0: w, a1: HW - 0.6, kind: 'houses' }, { a0: HW - 0.6, a1: HW, kind: 'pier' });
    strip('z', side, items);
  }
  // ---- street, front arm: the hall's end on one side, the court room's side on the other, houses beyond
  strip('z', 1, [{ a0: -HW, a1: -HW + 0.6, kind: 'pier' }, { a0: -HW + 0.6, a1: -28, kind: 'houses' }, { a0: -28, a1: -27.5, kind: 'pier' }, { a0: -27.5, a1: -CN, kind: 'lotside', lot: hall.id }]);
  strip('z', -1, [{ a0: -HW, a1: -HW + 0.6, kind: 'pier' }, { a0: -HW + 0.6, a1: -28, kind: 'houses' }, { a0: -28, a1: -27.5, kind: 'pier' }, { a0: -27.5, a1: -CN, kind: 'lotside', lot: cnw.id }]);

  // ---- the court and what stands on each of its sides (spans in absolute coordinates, low to high)
  const xa = X(-CW), xb = X(CW), za = Z(-CN), zb = Z(CS);
  // what stands in the middle: the named block's (one name or a weighted list), else the region's or drum's list
  const court = { x0: Math.min(xa, xb), x1: Math.max(xa, xb), z0: Math.min(za, zb), z1: Math.max(za, zb), decks, top: decks * 4 - 0.6, style: info.style, sides: {}, middles: weightList(info.middle) || weightList(byBand(RM.court || PM.court, info.band)) };
  const spanX = (list) => list.map((q) => { const a = X(q[0]), b = X(q[1]); return { a0: Math.min(a, b), a1: Math.max(a, b), kind: q[2], lot: q[3] }; }).sort((p, q) => p.a0 - q.a0);
  const spanZ = (list) => list.map((q) => { const a = Z(q[0]), b = Z(q[1]); return { a0: Math.min(a, b), a1: Math.max(a, b), kind: q[2], lot: q[3] }; }).sort((p, q) => p.a0 - q.a0);
  const frontSide = spanX([[-CW, -CW + 2, 'wall'], [-CW + 2, -3.2, 'lot', cnw.id], [-3.2, -3, 'wall'], [-3, 3, 'street'], [3, 3.2, 'wall'], [3.2, CW, 'lot', hall.id]]);
  const backSide = spanX([[-CW, -CB, 'wall'], [-CB, -3.2, 'lot', cbw.id], [-3.2, -3, 'wall'], [-3, 3, 'street'], [3, 3.2, 'wall'], [3.2, CB, 'lot', cbe.id], [CB, CW, 'wall']].filter((q) => q[1] - q[0] > 0.01));
  const sideSpans = () => spanZ([[-CN, -AVE_HW, 'wall'], [-AVE_HW, AVE_HW, 'street'], [AVE_HW, CS, 'wall']]);
  court.sides[fw > 0 ? 'n' : 's'] = frontSide; court.sides[fw > 0 ? 's' : 'n'] = backSide; court.sides.w = sideSpans(); court.sides.e = sideSpans();

  // ---- "one block in ten": mix.sometimes: [{ chance, room | trade | xl | l | middle | centre }]. Each entry is drawn
  // apart from everything else, by the block's seed: with that chance the block has one (an ordinary lot of the same
  // kind becomes it), and otherwise none unless the ordinary lists also give it.
  const SOME = RM.sometimes || PM.sometimes;
  if (Array.isArray(SOME)) {
    const taken = new Set();
    const one = (pred, k) => { const c = lots.filter((l) => pred(l) && !taken.has(l.id)); if (!c.length) return null; const l = c[Math.floor(chanceOf(info.seed, 1000 + k) * c.length) % c.length]; taken.add(l.id); return l; };
    SOME.forEach((e, k) => {
      const p = byBand(e && e.chance, info.band); if (!(typeof p === 'number' && chanceOf(info.seed, k) < p)) return;
      if (e.room) { const l = one((x) => x.kind === 'room', k); if (l) Object.assign(l, { use: e.room[0], name: e.room[1] || e.room[0].toUpperCase(), sub: e.room[2] || '' }); }
      else if (e.trade) { const t = TRADES.find((x) => x.id === e.trade); const l = t && one((x) => x.kind === 'shop', k); if (l) Object.assign(l, { trade: t.id, tradeKind: t.kind, name: t.names[Math.floor(chanceOf(info.seed, 2000 + k) * t.names.length) % t.names.length], sub: t.sub }); }
      else if (e.xl) { const l = one((x) => x.kind === 'special' && x.size === 'xl', k); if (l) { delete l.name; delete l.sign; delete l.sub; l.special = e.xl; named(l); } }
      else if (e.l) { const l = one((x) => x.kind === 'special' && x.size === 'l', k); if (l) { delete l.name; delete l.sign; delete l.sub; l.special = e.l; named(l); } }
      else if (e.middle) { if (!info.middle) court.middles = [[e.middle, 1]]; }
      else if (e.centre) { if (!info.centre) hall.centre = e.centre; }
    });
  }

  // a named block's own large room (PROFILE.named: xl): whatever big special the block drew becomes that one. Drawn last, and
  // with nothing taken from the block's dice, so no other block changes.
  if (info.xl) { const l = lots.find((x) => x.kind === 'special' && x.size === 'xl'); if (l) { delete l.name; delete l.sign; delete l.sub; l.special = info.xl; named(l); } else console.error('[plan] ' + info.name + ' has no large lot for ' + info.xl); }

  // ---- the ways out, and who is there
  const nb = (di, dj) => { const jj = j + dj; if (jj < J_MIN || jj > J_MAX) return { open: false, cap: dj < 0 ? 'front' : 'back' }; const c = cellInfo(L, wrapI(L, i + di), jj); return { open: true, name: c.name, built: c.built, cell: { L, i: c.i, j: jj } }; };
  const exits = { spin: nb(1, 0), anti: nb(-1, 0), back: nb(0, 1), front: nb(0, -1) };
  if (exits.back.built) exits.back.open = false;          // Candlewick has no way out at its front: its hall is there
  // a block beside one built by hand begins at that block's arch (Candlewick's stand at x = -105 and 105, z = 104)
  const avenue = { z: cz, hw: AVE_HW, x0: cx - HU, x1: cx + HU }, st = { x: cx, hw: ST_HW, z0: cz - HW, z1: cz + HW };
  const arch = (ex, k) => { const a = ex.built && ex.cell ? cellInfo(ex.cell.L, ex.cell.i, ex.cell.j).arches : null; return a && a[k] !== undefined ? a[k] : null; };
  { const a = arch(exits.anti, 'spin'); if (a !== null) avenue.x0 = a; }
  { const a = arch(exits.spin, 'anti'); if (a !== null) avenue.x1 = a; }
  { const a = arch(exits.front, 'back'); if (a !== null) st.z0 = a; }
  return { info, H: STREET_H, court, hall, lots, strips, exits, avenue, street: st, cx, cz, HU, HW, fu, fw };
}
