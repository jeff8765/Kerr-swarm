// Tansy's centres: the kit the four of them share (content/drums/tansy.md, section 5). A centre stands where Chervil's
// hall stands: the long lot (56, 70 or 84 m by about 13.5) open to the court along part of its front, the kitchen box
// behind its back wall. Everything here is in (u, q): u runs along the hall from its court end (u = 0 is the end wall
// nearest the court, whichever way the plan turned the block), q inward from the front (q = D is the back wall). An angle
// `a` faces (sin a, cos a) in (u, q): a = 0 faces the back wall, a = PI the court side, a = PI / 2 down the hall.
import { Rng, shadeHex } from '../../core/util.js';
import { local } from '../../places/lots_halls_kit.js';
import { kitchen } from '../../places/lots_halls_kitchen.js';
import { say as say0, note as note0 } from '../../city/lots.js';
import { WORDS, GIVEN, FAMILY, NOTICES } from '../../core/content.js';
import { TS, GLAZE, LID } from './lots_centre_props.js';

export const T = 0.2, FH = 3.4;
export const say = say0, note = note0;
export const cap = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
// pick by a seed and a salt, so two choices in one block do not move together
export function pick(seed, salt, list) { const v = Math.sin(((seed % 100003) + 1) * 12.9898 + salt * 78.233) * 43758.5453; return list[Math.floor((v - Math.floor(v)) * list.length) % list.length]; }
export function fill(line, V) { return line.replace(/\{(\w+)\}/g, (m, k) => (V[k] !== undefined ? V[k] : m)); }
export function num(n) { return Math.round(n).toLocaleString('en-GB'); }
// a person's name from the drum's lists, by a seed and a salt
export function person(seed, salt) { const G = GIVEN.length ? GIVEN : ['Runa'], F = FAMILY.length ? FAMILY : ['Salo']; return pick(seed, salt, G) + ' ' + pick(seed, salt + 0.5, F); }
export function given(seed, salt) { const G = GIVEN.length ? GIVEN : ['Runa']; return pick(seed, salt, G); }

// The centre as its builder knows it.
export function centre(s, lot, plan, game) {
  const L = local(s, lot), info = plan.info, W = L.W, D = L.D;
  const region = info.region || null, rid = region ? region.id : 'holdings', look = (region && region.look) || {};
  const cs = lot.courtSpan || [L.o.a0, L.o.a0 + Math.min(20, W)];
  const ca = L.o.alongX ? [cs[0] - lot.x0, cs[1] - lot.x0] : [cs[0] - lot.z0, cs[1] - lot.z0];
  const c0 = Math.max(0, Math.min(ca[0], ca[1])), c1 = Math.min(W, Math.max(ca[0], ca[1]));
  const courtLo = (c0 + c1) / 2 < W / 2, dir = courtLo ? 1 : -1;
  const P = (u) => (courtLo ? u : W - u), A = (a) => (courtLo ? a : -a);
  const uC = [courtLo ? c0 : W - c1, courtLo ? c1 : W - c0];
  let k = null;
  if (lot.kitchen) {
    const a = L.inv(lot.kitchen.x0, lot.kitchen.z0), b = L.inv(lot.kitchen.x1, lot.kitchen.z1);
    k = { p0: Math.max(0, Math.min(a[0], b[0])), p1: Math.min(W, Math.max(a[0], b[0])), q0: D, q1: Math.max(a[1], b[1]) };
    if (k.p1 - k.p0 < 10 || k.q1 - k.q0 < 4) k = null;
  }
  const kU = k ? [Math.min(P(k.p0), P(k.p1)), Math.max(P(k.p0), P(k.p1))] : null;
  const clock = game.clock, hr = clock ? clock.hours : 13, day = clock ? clock.dayName() : 'Tuesday', dayN = clock ? clock.day : 1;
  const shops = look.shop || [], shop = shops.length ? shops[info.style % shops.length] : { wall: TS.cream, dado: TS.calyx, sign: [TS.carbon, TS.cream, TS.gold] };
  const fins = look.fin || [], fin = fins.length ? fins[(info.style + 1) % fins.length] : { tint: TS.cream, trim: TS.carbon };
  const C = {
    s, g: s.g, L, lot, plan, info, game, r: new Rng(lot.seed), rid, look, W, D, t: T, salt: lot.seed % 97, dir, courtLo, P, A, uC, k, kU, hr, day, dayN,
    felt: (look.felt && look.felt.length ? look.felt : [TS.copy, TS.carbon]).slice(), cloth: (look.cloth && look.cloth.length ? look.cloth : [TS.copy, TS.cream]).slice(),
    shop, fin, clip: L.clip(0, -0.3, 0, W, FH + 0.1, D, 0.05), home: info.i === 0 && info.j === 3 && info.L === 0,
  };
  C.pq = (u, q) => [P(u), q];
  C.box = (u0, y0, q0, u1, y1, q1, o) => L.box(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.solid = (u0, y0, q0, u1, y1, q1, o) => L.solid(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.block = (u0, y0, q0, u1, y1, q1, mat, tint, o) => L.block(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, mat, tint, o);
  C.prop = (name, u, y, q, a, p, o) => L.prop(name, P(u), y, q, A(a || 0), p, o);
  C.tagN = {};
  C.spot = (type, u, y, q, a, o) => { if (o && o.tags) for (const t of o.tags) C.tagN[t] = (C.tagN[t] || 0) + 1; return L.spot(type, P(u), y, q, A(a || 0), o); };
  C.sign = (spec, u, y, q, d, o) => L.sign(spec, P(u), y, q, [d[0] * dir, d[1]], o);
  C.interact = (o) => { const oo = Object.assign({}, o, { p: P(o.u) }); delete oo.u; return L.interact(oo); };
  C.path = (pts, o) => L.path(pts.map((v) => [P(v[0]), v[1]]), o);
  C.tube = (pts, rr, o) => L.tube(pts.map((v) => [P(v[0]), v[1], v[2]]), rr, o);
  C.cyl = (u, y, q, rr, h, o) => L.cyl(P(u), y, q, rr, h, o);
  C.lathe = (u, q, prof, o) => L.lathe(P(u), q, prof, o);
  C.light = (o0) => { const o = spotOf(o0); return L.light(Object.assign({}, o, { at: [P(o.at[0]), o.at[1], o.at[2]] }, o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}, o.dir ? { dir: [o.dir[0] * dir, o.dir[1], o.dir[2]] } : {})); };
  C.glowBox = (u0, y0, q0, u1, y1, q1, o) => L.glowBox(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.cl = (u0, y0, q0, u1, y1, q1, pad) => L.clip(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, pad);
  C.loop = (name, u, y, q, o) => L.loop(name, P(u), y, q, o);
  C.sfx = (gm, name, u, y, q, o) => L.sfx(gm, name, P(u), y, q, o);
  C.xz = (u, q) => L.P(P(u), q);
  C.where = (gm) => { const w = L.where(gm); return w ? [P(w[0]), w[1]] : null; };
  C.listener = (gm, u, y, q) => { const c = C.xz(u, q); return gm.toListener ? gm.toListener(s.frame, c[0], y, c[1]) : null; };
  C.wallU = (q, u0, u1, y0, h, o) => {
    const pa = Math.min(P(u0), P(u1)), pb = Math.max(P(u0), P(u1));
    const ops = ((o && o.openings) || []).map((op) => { const x0 = Math.min(P(u0 + op.at), P(u0 + op.at + op.w)); return Object.assign({}, op, { at: x0 - pa }); });
    L.wallP(q, pa, pb, y0, h, Object.assign({}, o, { openings: ops }));
  };
  C.wallQ = (u, q0, q1, y0, h, o) => L.wallQ(P(u), q0, q1, y0, h, o);
  C.floor = (u0, q0, u1, q1, y, mat, tint, o) => L.floor(Math.min(P(u0), P(u1)), q0, Math.max(P(u0), P(u1)), q1, y, mat, tint, o);
  C.ceiling = (u0, q0, u1, q1, y, mat, tint, o) => L.ceiling(Math.min(P(u0), P(u1)), q0, Math.max(P(u0), P(u1)), q1, y, mat, tint, o);
  C.V = { block: info.name, hall: info.hall, cook: info.cook, first: (info.cook || 'the keeper').split(' ')[0], dish: info.dish[0], Dish: cap(info.dish[0]), line: info.dish[1],
    DISH: info.dish[0].toUpperCase(), BLOCK: info.name.toUpperCase(), HALL: (info.hall || '').toUpperCase(), drum: WORDS.drum, avenue: info.avenue, street: info.street, d0: info.d0, d1: info.d1 };
  C.F = (line) => fill(line, C.V);
  C.pick = (salt, list) => pick(lot.seed, salt, list);
  C.pickF = (salt, list) => C.F(pick(lot.seed, salt, list));
  // something that changes as the player talks again: a different line each few seconds of play
  C.turn = (gm, salt, list) => C.F(pick(lot.seed, salt + Math.floor((gm.time || performance.now() / 1000) / 5), list));
  return C;
}

// ---------------------------------------------------------------------------------------------------------------
// The shell: floor, ceiling, walls, the bays onto the court, the name over the middle bay.
// o: { floor: [mat, tint], ceil: [mat, tint], H, wall: { mat, tint }, dado, front, bay: { w, gap, h }, post, fascia: { text, sub, palette } }
export async function shell(C, o, tick) {
  const { g, s, W, D } = C, H = o.H || 3.3, t = T;
  C.floor(0, 0, W, D, 0, o.floor[0], o.floor[1], { surf: o.surf });
  C.ceiling(0, 0, W, D, H, o.ceil[0], o.ceil[1]);
  if (tick) await tick();
  const b = o.bay || {}, bw = b.w || 3.2, gap = b.gap || 0.8, bh = b.h || 2.7, ua = C.uC[0] + 0.5, ub = C.uC[1] - 0.5;
  const n = Math.max(1, Math.floor((ub - ua + gap) / (bw + gap))), w = (ub - ua + gap) / n - gap;
  const bays = []; for (let i = 0; i < n; i++) { const u0 = ua + i * (w + gap); bays.push({ u0, u1: u0 + w, um: u0 + w / 2 }); }
  C.wallU(t / 2, 0, W, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado, openings: bays.map((x) => ({ at: x.u0, w: x.u1 - x.u0, h: bh })), outer: { mat: 'plaster', tint: o.front || o.wall.tint } });
  if (tick) await tick();
  const backOps = C.k ? [{ at: C.pass[0], w: C.pass[1] - C.pass[0], h: 2.3 }, { at: C.door - 0.6, w: 1.2, h: 2.15 }] : [];
  C.wallU(D - t / 2, 0, W, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado, openings: backOps });
  if (tick) await tick();
  for (const u of [t / 2, W - t / 2]) C.wallQ(u, t, D - t, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado });
  if (tick) await tick();
  const post = o.post || TS.carbon;
  for (const x of bays) {
    g.mat('paint', post); C.box(x.u0 - 0.14, 0, -0.05, x.u0, bh, t + 0.05, { bevel: 0.01 }); C.box(x.u1, 0, -0.05, x.u1 + 0.14, bh, t + 0.05, { bevel: 0.01 });
    C.box(x.u0 - 0.18, bh, -0.07, x.u1 + 0.18, bh + 0.18, t + 0.07, { bevel: 0.012 });
    g.mat('stone', shadeHex(o.front || o.wall.tint, 0.75)); C.box(x.u0, 0, -0.02, x.u1, 0.02, t, { faces: 'Y' });
    s.flush({ tier: 's', cast: true });
    C.solid(x.u0 - 0.14, 0, -0.05, x.u0, bh, t + 0.05); C.solid(x.u1, 0, -0.05, x.u1 + 0.14, bh, t + 0.05);
  }
  // a painted band along the inside of the long walls under the ceiling: the region's colour, as Tansy rules its paper
  if (o.band) { g.mat('paint', o.band); C.box(0.25, H - 0.32, t, W - 0.25, H - 0.24, t + 0.012, { faces: 'Q' }); C.box(0.25, H - 0.32, D - t - 0.012, W - 0.25, H - 0.24, D - t, { faces: 'q' }); s.flush({ tier: 's' }); }
  if (tick) await tick();
  if (o.fascia) { const m = bays[Math.floor(bays.length / 2)]; C.sign(Object.assign({ kind: 'fascia' }, o.fascia), m.um, bh + 0.36, -0.08, [0, -1], { w: Math.min(3.0, m.u1 - m.u0 + 0.4), h: 0.32, glow: o.fascia.glow === undefined ? 0.7 : o.fascia.glow }); }
  C.bays = bays; C.H = H;
  return { bays, H };
}

// Where the hatch and the kitchen door go (call before shell): the hatch straddles the back wall at the kitchen's middle.
export function placePass(C, PW) {
  const kc = C.kU ? (C.kU[0] + C.kU[1]) / 2 : C.W * 0.45;
  C.pc = C.kU ? kc - 1.0 : kc; C.PW = PW; C.pass = [C.pc - PW / 2, C.pc + PW / 2];
  C.door = C.kU ? C.kU[1] - T - 1.0 : null;
  return C;
}

// The hatch: a counter on the hall side, a shutter's box over it, lids racked either side, the kitchen behind it built by
// the shared kitchen in Tansy's colours. o: { panel, enamel, ktile, kdado, kfloor, quiet, bed, place, shut, lidracks }
export async function pass(C, o, tick) {
  const { g, s, D } = C, pa = C.pass[0], pb = C.pass[1], pc = C.pc, t = T;
  if (C.k) {
    g.mat('paint', o.panel || TS.carbon); C.box(pa, 0, D - 0.55, pb, 0.92, D - t, { aoBottom: 0.6 });
    g.mat('paint', shadeHex(o.panel || TS.carbon, 1.35)); for (let u = pa + 0.15; u < pb - 0.6; u += 0.9) C.box(u, 0.16, D - 0.565, u + 0.74, 0.8, D - 0.55, { faces: 'q' });
    g.mat('paint', o.enamel || TS.cream); C.box(pa, 0.1, D - t, pb, 0.92, D + 0.45);
    g.mat('brushed', '#b9bcbc'); C.box(pa - 0.02, 0.92, D - 0.6, pb + 0.02, 0.95, D + 0.47, { bevel: 0.006 });
    // the shutter's box over the hatch; the shutter half down when the hatch is shut
    g.mat('paint', o.panel || TS.carbon); C.box(pa - 0.05, 2.3, D - 0.42, pb + 0.05, 2.5, D - t);
    if (o.shut) { g.mat('panel', TS.steel); C.box(pa + 0.02, 0.95, D - 0.3, pb - 0.02, 2.3, D - 0.27, { faces: 'qQ' }); }
    s.flush({ tier: 's', cast: true });
    C.solid(pa, 0, D - 0.6, pb, 0.95, D + 0.47);
    if (tick) await tick();
    g.mat('paint', o.panel || TS.carbon);
    for (const e of [C.door - 0.72, C.door + 0.6]) C.box(e, 0, D - t - 0.04, e + 0.12, 2.25, D - t);
    C.box(C.door - 0.72, 2.15, D - t - 0.05, C.door + 0.72, 2.3, D - t); s.flush({ tier: 's' });
    const ks = Object.create(s);
    ks.loop = (name, x, y, z, lo) => s.loop(name, x, y, z, Object.assign({}, lo, o.quiet ? { vol: (lo && lo.vol || 0.5) * 0.25, radius: 7 } : {}));
    ks.zoneBox = (z) => s.zoneBox(Object.assign({}, z, { ambience: o.bed || z.ambience, place: o.place || z.place, name: o.kname || z.name }));
    const KC = { L: local(ks, C.lot), g, s: ks, r: C.r, t, salt: C.salt, info: C.info, lot: C.lot, k: C.k, door: C.P(C.door), pc: C.P(pc), pass: [Math.min(C.P(pa), C.P(pb)), Math.max(C.P(pa), C.P(pb))],
      K: { enamel: o.enamel || TS.carbon, ktile: o.ktile || TS.cream, kdado: o.kdado || TS.copy, kfloor: o.kfloor || '#8a8f96' } };
    await kitchen(KC, tick);
    C.spot('counter', pc, 0, D + 0.8, Math.PI, { tags: ['hall', 'cook', 'pass'] });
  } else {
    C.prop('counter', pc, 0, D - 1.4, Math.PI, { w: C.PW, d: 0.7, h: 0.95, body: o.panel || TS.carbon, top: '#b9bcbc' });
    C.spot('counter', pc, 0, D - 0.75, Math.PI, { tags: ['hall', 'cook', 'pass'] });
  }
  for (let j = 0; j < 3; j++) C.spot('queue', pc + 0.9 - j * 0.9, 0, D - 2.0 - (j % 2) * 0.15, 0, { tags: ['hall', 'pass'] });
  // the slate over the hatch: today's dish, written twice (the blue copy pinned under it)
  if (o.rail) {
    C.sign({ kind: 'chalk', title: o.rail[0], lines: o.rail.slice(1) }, pc, 2.82, D - t - 0.02, [0, -1], { w: Math.min(2.4, C.PW - 0.4), h: 0.56 });
    C.sign({ kind: 'notice', title: o.rail[0], lines: o.rail.slice(1), hand: true, paper: '#c3cbe0' }, pb - 0.1, 2.75, D - t - 0.02, [0, -1], { w: 0.34, h: 0.42 });
  }
  // bowls on the hatch, every one lidded
  if (!o.shut) { let i = C.salt; for (let u = pa + 0.3; u < pb - 0.2; u += 0.38, i++) if (i % 4 !== 1) C.prop('lots-halls.bowl', u, 0.95, D - 0.3 + (i % 2) * 0.12, i, { glaze: GLAZE[i % GLAZE.length], lid: LID[(i + 2) % LID.length] }); }
  // the lid racks either side of the hatch
  if (o.lidracks !== false) for (const e of [pa - 1.05, pb + 1.05]) C.prop('tansy.lidrack', e, 1.05, D - t - 0.01, Math.PI, { w: 1.6, rows: 3, seed: C.salt + (e > pc ? 3 : 0), board: o.rackBoard || TS.vellum });
  C.light({ at: [pa + 0.4, 2.2, D - 0.3], to: [pb - 0.4, 2.2, D - 0.3], type: 'tube', color: '#ffd9a8', power: o.shut ? 0.6 : 2.6, range: 4.2, lamp: true, clip: C.cl(pa - 1.5, -0.3, D - 3.2, pb + 1.5, 3.0, D + 1.4), radius: 0.1 });
}

// A table set along q (across the room) at u, from q0 to q1, with chairs either side. o: { top, chairs: [woods], seat (pad colours),
// laid (share), sitShare, tags, k (chair shapes) }. Returns its seats [{ u, q, a, spot }].
export function tableQ(C, u, q0, q1, o) {
  const { g, s, r } = C, hw = 0.42, seats = [], top = o.top || '#c9b08a', leg = shadeHex(top, 0.7);
  g.mat('wood', top, { rough: -0.1 }); C.box(u - hw, 0.71, q0, u + hw, 0.75, q1, { bevel: 0.012 });
  g.mat('wood', leg); for (const q of [q0 + 0.12, q1 - 0.12]) for (const e of [-1, 1]) C.box(u + e * (hw - 0.08) - 0.03, 0, q - 0.03, u + e * (hw - 0.08) + 0.03, 0.71, q + 0.03, { faces: 'xXzZ' });
  if (o.cloth) { g.mat('weave', o.cloth); C.box(u - 0.16, 0.75, q0 + 0.2, u + 0.16, 0.754, q1 - 0.2, { faces: 'Y' }); }
  s.flush({ tier: 's', cast: true });
  C.solid(u - hw, 0.3, q0, u + hw, 0.75, q1, { surf: 'wood' });
  const n = Math.max(1, Math.floor((q1 - q0 - 0.2) / 0.7)), pitch = (q1 - q0) / n;
  for (const sg of [-1, 1]) for (let i = 0; i < n; i++) {
    const q = q0 + pitch * (i + 0.5), cu = u + sg * 0.72, a = sg < 0 ? Math.PI / 2 : -Math.PI / 2;
    const k = o.k ? o.k[(i + (sg > 0 ? 2 : 0) + C.salt) % o.k.length] : 0, wood = o.chairs ? o.chairs[(i * 3 + (sg > 0 ? 1 : 0) + C.salt) % o.chairs.length] : '#7a5a3a';
    C.prop('tansy.chair', cu, 0, q + r.f(-0.04, 0.04), a + r.f(-0.08, 0.08), { k, wood, seat: o.seat ? o.seat[(i + C.salt) % o.seat.length] : null });
    const spot = o.sitShare === undefined || r.next() < o.sitShare ? C.spot('sit', cu, 0.46, q, a, { tags: ['hall', 'eat', 'table'].concat(o.tags || []) }) : null;
    seats.push({ u: cu, q, a, spot });
    if (r.next() < (o.laid === undefined ? 0.6 : o.laid)) { const gi = (i * 7 + (sg > 0 ? 3 : 0) + C.salt) % GLAZE.length; C.prop('lots-halls.place', u + sg * 0.25, 0.75, q, a + Math.PI, { mat: o.mat || TS.vellum, glaze: GLAZE[gi], lid: LID[(gi + 1) % LID.length] }); }
  }
  return seats;
}

// A table set along u at q, from u0 to u1, with benches (o.bench) or chairs either side. Returns its seats.
// o: { top, bench (wood) | chairs: [woods], k, seat, laid, sitShare, tags, cloth, pitch, mat, plates: false }
export async function tableU(C, u0, u1, q, o, tick) {
  const { g, s, r } = C, hd = 0.42, seats = [], top = o.top || '#c9b08a', leg = shadeHex(top, 0.7);
  for (let a = u0; a < u1 - 0.01; a += 6) {
    const b = Math.min(u1, a + 6);
    g.mat('wood', top, { rough: -0.1 }); C.box(a + 0.004, 0.71, q - hd, b - 0.004, 0.75, q + hd, { bevel: 0.012 });
    g.mat('wood', leg); for (let u = a + 0.3; u < b - 0.1; u += 2.6) for (const e of [-1, 1]) C.box(u - 0.035, 0, q + e * 0.32 - 0.035, u + 0.035, 0.71, q + e * 0.32 + 0.035, { faces: 'xXzZ' });
    if (o.cloth) { g.mat('weave', o.cloth); C.box(a + 0.2, 0.75, q - 0.18, b - 0.2, 0.754, q + 0.18, { faces: 'Y' }); }
    s.flush({ tier: 's', cast: true });
  }
  C.solid(u0, 0.3, q - hd, u1, 0.75, q + hd, { surf: 'wood' });
  if (tick) await tick();
  const pitch = o.pitch || 0.7;
  for (const sg of [-1, 1]) {
    const bq = q + sg * 0.74, a = sg < 0 ? 0 : Math.PI;
    if (o.bench) {
      for (let a0 = u0; a0 < u1 - 0.01; a0 += 3) {
        const a1 = Math.min(u1, a0 + 3) - 0.03, wd = shadeHex(o.bench, r.f(0.9, 1.08));
        g.mat('wood', wd); C.box(a0 + 0.03, 0.41, bq - 0.15, a1, 0.45, bq + 0.15);
        g.mat('wood', shadeHex(wd, 0.72)); for (const lp of [a0 + 0.18, a1 - 0.15]) C.box(lp - 0.03, 0, bq - 0.13, lp + 0.03, 0.41, bq + 0.13, { faces: 'xXzZ' });
        s.flush({ tier: 's', cast: true }); C.solid(a0 + 0.03, 0, bq - 0.15, a1, 0.45, bq + 0.15, { surf: 'wood' });
      }
    }
    const ns = Math.floor((u1 - u0 - 0.15) / pitch), off = (u1 - u0 - ns * pitch) / 2 + pitch / 2;
    for (let i = 0; i < ns; i++) {
      const u = u0 + off + i * pitch, cq = o.bench ? bq : q + sg * 0.72;
      if (tick && i % 12 === 11) await tick();
      if (!o.bench) { const k = o.k ? o.k[(i + (sg > 0 ? 1 : 0) * 3 + C.salt) % o.k.length] : 0, wood = o.chairs[(i * 5 + (sg > 0 ? 2 : 0) + C.salt) % o.chairs.length]; C.prop('tansy.chair', u + r.f(-0.04, 0.04), 0, cq, a + r.f(-0.07, 0.07), { k, wood, seat: o.seat ? o.seat[(i * 3 + C.salt) % o.seat.length] : null }); }
      const spot = o.sitShare === undefined || r.next() < o.sitShare ? C.spot('sit', u, o.bench ? 0.45 : 0.46, cq, a, { tags: ['hall', 'eat', 'table'].concat(o.tags || []) }) : null;
      seats.push({ u, q: cq, a, spot, i, side: sg });
      if (o.plates !== false && r.next() < (o.laid === undefined ? 0.6 : o.laid)) { const gi = (i * 7 + (sg > 0 ? 3 : 0) + C.salt) % GLAZE.length; C.prop('lots-halls.place', u + r.f(-0.03, 0.03), 0.75, q + sg * 0.25, (sg < 0 ? Math.PI : 0) + r.f(-0.15, 0.15), { mat: o.mat || TS.vellum, glaze: GLAZE[gi], lid: LID[(gi + 1) % LID.length] }); }
    }
    if (tick) await tick();
  }
  return seats;
}

// Sitting, standing up, the lid. o: { prompt(st), onSit(gm, st), onLid(gm, st, up), eye }
export function seating(C, seats, o) {
  const { L, s, lot } = C; let seated = null, lidUp = false;
  const isSeated = (gm) => !!(seated && gm.player && gm.player.seat && gm.player.seat.hall === lot.id);
  const free = (st) => !st.spot || (!st.spot.taken && !(st.spot.pp && st.spot.pp.blocked));
  const sitAt = (gm, st) => {
    const pl = gm.player; if (!pl || !pl.sit) return false;
    if (pl.seat) pl.stand();
    const c = C.xz(st.u, st.q);
    pl.sit({ x: c[0], y: 0, z: c[1], yaw: L.yaw(C.A(st.a)), eye: o.eye || 1.16, hall: lot.id });
    pl.yaw = L.pyaw(C.A(st.a)); pl.pitch = -0.3;
    seated = st; lidUp = false;
    if (gm.audio) C.sfx(gm, 'clunk', st.u, 0.4, st.q, { vol: 0.12 });
    if (o.onSit) o.onSit(gm, st);
    return true;
  };
  const near = (gm) => {
    const pl = gm.player; if (!pl || pl.frame !== s.frame) return null;
    const ya = pl.yaw, tx = pl.pos.x + Math.sin(ya) * 0.9, tz = pl.pos.z - Math.cos(ya) * 0.9, lp = L.inv(tx, tz), u = C.courtLo ? lp[0] : C.W - lp[0];
    let best = null, bd = 1.3; for (const st of seats) { const d = Math.hypot(st.u - u, st.q - lp[1]); if (d < bd && free(st)) { bd = d; best = st; } } return best;
  };
  s.interact({ radius: 1.3, wide: true, enabled: (gm) => !isSeated(gm),
    prompt: (gm) => { const st = near(gm); return o.prompt && st ? o.prompt(st) : 'Sit down'; },
    pos: (gm) => { const st = near(gm); if (!st) return null; const c = C.xz(st.u, st.q); return [c[0], 0.85, c[1]]; },
    onUse: (gm) => { const st = near(gm); if (st) sitAt(gm, st); } });
  s.interact({ radius: 1.1, priority: 0.8, prompt: 'Stand up', wide: true, enabled: isSeated,
    pos: (gm) => { if (!isSeated(gm)) return null; const pl = gm.player, c = C.xz(seated.u, seated.q); return [c[0] + Math.sin(pl.yaw) * 0.7, 1.16, c[1] - Math.cos(pl.yaw) * 0.7]; },
    onUse: (gm) => { const st = seated; seated = null; lidUp = false; const pl = gm.player; if (!pl) return; pl.stand(); if (st) { const c = C.xz(st.u - Math.sin(st.a) * 0.85, st.q - Math.cos(st.a) * 0.85); pl.place(s.frame, c[0], 0, c[1], L.pyaw(C.A(st.a)), 0); } } });
  if (o.lid !== false) s.interact({ radius: 1.0, priority: 1.0, prompt: () => (lidUp ? 'Put the lid back' : 'Lift the lid'), enabled: isSeated,
    pos: () => { if (!seated) return null; const c = C.xz(seated.u + Math.sin(seated.a) * 0.5, seated.q + Math.cos(seated.a) * 0.5); return [c[0], 0.82, c[1]]; },
    onUse: (gm) => { lidUp = !lidUp; if (gm.audio) C.sfx(gm, lidUp ? 'lid-up' : 'lid-down', seated.u, 0.8, seated.q, { vol: 0.4 }); if (o.onLid) o.onLid(gm, seated, lidUp); } });
  const guestSeat = (score) => { let best = null, bs = 1e9; for (const st of seats) { if (!free(st)) continue; const sc = score(st); if (sc < bs) { bs = sc; best = st; } } return best; };
  return { sitAt, guestSeat, isSeated, near, lid: (v) => { lidUp = v; }, get seated() { return seated; } };
}

// The first meal at a centre: the save key and the events the rest of the game counts. Returns true the first time.
export function eaten(C, gm, text) {
  const info = C.info, key = 'hall:' + info.key;
  if (gm.flags[key]) return false;
  gm.flags[key] = true; gm.flags.halls_eaten = (gm.flags.halls_eaten || 0) + 1;
  note(gm, text + ' ' + gm.flags.halls_eaten + (gm.flags.halls_eaten === 1 ? ' hall' : ' halls') + ' so far.', 'gain');
  gm.events.emit('hall:eat', { cell: info.key, name: info.hall, block: info.name, dish: info.dish[0], n: gm.flags.halls_eaten });
  if (gm.story && gm.story.persist) gm.story.persist();
  return true;
}

// Keep a copy: the white stays in the room (a flag the room reads when it is built again), the blue is the player's.
// Returns false if it was already written here. key: a short id within this block; what: the blue copy's words.
export function keepBlue(C, gm, key, what) {
  const k = 'tansy.copy:' + C.info.key + ':' + key;
  if (gm.flags[k]) return false;
  gm.flags[k] = gm.clock ? gm.clock.day : 1;
  const list = Array.isArray(gm.flags.tansy_blues) ? gm.flags.tansy_blues : [];
  list.push(what); while (list.length > 60) list.shift(); gm.flags.tansy_blues = list;
  if (gm.audio) gm.sfx('paper', { vol: 0.4 });
  note(gm, 'Written twice. The white stays here; the blue copy is yours: ' + what + ' (' + list.length + (list.length === 1 ? ' blue copy' : ' blue copies') + ' in your pocket.)', 'gain');
  if (gm.story && gm.story.persist) gm.story.persist();
  return true;
}
// a bell stroke at (u, y, q): a hand bell by default
export function bellAt(C, gm, note, u, y, q, o) {
  if (!gm.audio || !gm.audio.bell || !gm.toListener) return;
  const c = C.xz(u, q), f = C.s.frame;
  gm.audio.bell(note, Object.assign({ pos: () => gm.toListener(f, c[0], y, c[1]), size: 'hand', vol: 0.8, radius: 6 }, o || {}));
}
// where the player came from, by the drum's name, or null (a wanderer: the line reads well either way)
export function fromName(gm) { const t = gm && gm.travel, id = t && t.cameFrom; return id && t.nameOf ? t.nameOf(id) || null : null; }
export function guestOf(gm) { const n = fromName(gm); return n ? 'a guest from ' + n : 'a guest, walking'; }
export function journal(gm, id, term) { if (!gm.journal) return; if (id && gm.journal.find) gm.journal.find(id); if (term && gm.journal.custom) gm.journal.custom(term); }
export function wrote(C, gm, key) { return !!(gm && gm.flags && gm.flags['tansy.copy:' + C.info.key + ':' + key]); }

// A zone over part of the hall (u0 to u1). o: { id, place, name, sub, bed, reverb, env }
// The hall's own hours as crowd events (Scope.event), so the room fills when it should and thins after. Each entry:
// { hours, tag (the spots it fills), share (of those spots), k (pull), days }. Only spots made at this build count.
export function crowds(C, list) {
  if (!C.s.event) { console.warn('[tansy] no crowd events on this scope'); return; }
  for (const e of list) { if (e.empty) { C.s.event({ zone: C.lot.id, hours: e.hours, days: e.days, empty: true }); continue; } const n = Math.round((C.tagN[e.tag] || 0) * (e.share === undefined ? 1 : e.share)); if (n > 0) C.s.event({ zone: C.lot.id, hours: e.hours, days: e.days, tags: [e.tag], want: n, k: e.k || 3, crowd: false }); }
}

export function zone(C, u0, u1, o) {
  const b = C.L.B(Math.min(C.P(u0), C.P(u1)), 0, Math.max(C.P(u0), C.P(u1)), C.D);
  return C.s.zoneBox({ id: C.lot.id + (o.id ? ':' + o.id : ''), place: o.place, box: [b[0], -0.5, b[1], b[2], FH, b[3]], name: o.name || C.info.hall, sub: o.sub, ambience: o.bed || 'hall', reverb: o.reverb || 'felt', cell: C.info.key, env: o.env });
}

// Sounds scattered at a point while the player is near. o: { names, every: [lo, hi], vol, near, at: () => [u, y, q], when(gm) }
export function scatter(C, o) {
  let wait = 1 + C.r.f(0, 2);
  C.s.every((dt, gm) => {
    wait -= dt; if (wait > 0 || !gm || !gm.audio) return;
    wait = o.every[0] + Math.random() * (o.every[1] - o.every[0]);
    if (o.when && !o.when(gm)) return;
    const w = C.where(gm); if (!w || w[1] < -6 || w[1] > C.D + 6) return;
    const at = o.at(), d = Math.hypot(at[0] - w[0], at[2] - w[1]); if (d > (o.near || 18)) return;
    C.sfx(gm, o.names[Math.floor(Math.random() * o.names.length)], at[0], at[1], at[2], { vol: o.vol || 0.3 });
  });
}

// Aisles: along u at each q of `aisles` from lo to hi, joined across at the ends and every gap; into each bay from the
// court; to the hatch and the kitchen door from the last aisle.
export function walkways(C, aisles, lo, hi, gaps) {
  const qa = aisles[0], qb = aisles[aisles.length - 1], mids = C.bays.map((b) => b.um);
  for (const q of aisles) {
    const taps = [lo, hi].concat(gaps || []); if (q === qa) for (const m of mids) taps.push(m); if (q === qb && C.pc !== undefined) { taps.push(C.pc); if (C.door !== null && C.door !== undefined) taps.push(C.door); }
    const a0 = Math.min(lo, ...(q === qa ? mids : [lo])), a1 = Math.max(hi, ...(q === qa ? mids : [hi]));
    const pts = taps.concat([a0, a1]).filter((u) => u >= a0 - 0.01 && u <= a1 + 0.01).sort((x, y) => x - y), out = [];
    for (const u of pts) { if (out.length && u - out[out.length - 1] < 0.8) continue; if (out.length) { const last = out[out.length - 1], n = Math.floor((u - last) / 3.2); for (let i = 1; i <= n; i++) out.push(last + (u - last) * i / (n + 1)); } out.push(u); }
    C.path(out.map((u) => [u, q]), { width: 1.2 });
  }
  for (const u of [lo, hi].concat(gaps || [])) C.path(aisles.map((q) => [u, q]), { width: 1.1 });
  for (const m of mids) C.path([[m, -0.8], [m, 0.9], [m, qa]], { width: 1.4 });
  if (C.k && C.pc !== undefined) { C.path([[C.pc, qb], [C.pc, C.D - 1.2]], { width: 1.2 }); C.path([[C.door, qb], [C.door, C.D - 0.2]], { width: 1.1 }); }
}

// Pendant fittings over a run (no light of their own) and the tube light under them. rows: [[u0, u1, q], ...]
export function rowLights(C, rows, o) {
  let i = C.salt;
  for (const tb of rows) {
    if (o.pendants !== false) for (let u = tb[0] + 1.2; u < tb[1] - 0.5; u += o.every || 2.8, i++) C.prop('lots-halls.pendant', u, C.H || 3.3, tb[2], 0, { drop: o.drop || 0.9, shade: o.shades[i % o.shades.length] });
    const n = Math.max(1, Math.ceil((tb[1] - tb[0]) / (o.seg || 28))), len = (tb[1] - tb[0]) / n;
    for (let k = 0; k < n; k++) C.light({ at: [tb[0] + k * len + 0.3, o.y || 2.1, tb[2]], to: [tb[0] + (k + 1) * len - 0.3, o.y || 2.1, tb[2]], type: 'tube', color: o.color, power: o.power || 3.0, range: o.range || 5.5, lamp: true, shadow: !!o.shadow, radius: 0.25, clip: C.clip });
  }
}

// The block's board, used by all four centres: who keeps the hall, the rota, two of what the region posts, the pride.
// o: { u, q, face: [du, dq], palette, title, lines (extra board rows), extra (extra spoken lines), role }
export function blockBoard(C, o) {
  const info = C.info, r = new Rng(info.seed ^ 0x7a11c0);
  const G = GIVEN.length ? GIVEN : ['Runa'], rota = [G[r.i(0, G.length - 1)], G[r.i(0, G.length - 1)], G[r.i(0, G.length - 1)]];
  const posted = (info.region && info.region.names && info.region.names.NOTICES) || [];
  const n1 = posted.length ? posted[r.i(0, posted.length - 1)] : null;
  C.sign({ kind: 'board', title: o.title || info.name, lines: [(o.role || 'keeper') + '|' + info.cook, 'wiping|' + rota[0] + ', ' + rota[1], 'lids|' + rota[2]].concat(o.lines || []), palette: o.palette || [TS.carbon, TS.cream, TS.gold] }, o.u, 1.62, o.q, o.face, { w: 1.1, h: 0.8 });
  C.interact({ u: o.u + o.face[0] * 0.6, q: o.q + o.face[1] * 0.6, y: 1.5, radius: 1.5, prompt: 'Read the block board', onUse: (gm) => say(gm, info.name, [
    info.hall + '. ' + cap(o.role || 'keeper') + ': ' + info.cook + '. Wiping: ' + rota[0] + ' and ' + rota[1] + '. Lids: ' + rota[2] + ', who has written it twice.',
  ].concat(n1 ? [n1[0] + ': ' + n1.slice(1).join(' ')] : []).concat(o.extra || []).concat([info.pride])) });
  C.spot('stand', o.u + o.face[0] * 0.9, 0, o.q + o.face[1] * 0.9, Math.atan2(-o.face[0], -o.face[1]), { tags: ['read', 'board', 'hall'] });
}

function trisOf(s) { let n = 0; for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }
// what a centre cost, for ?citylog=1
// A spot given as { to, cone: half-angle in radians }: the world wants a unit dir and a cone in degrees [outer, inner].
export function spotOf(o) {
  if (o.type !== 'spot') return o;
  const r = Object.assign({}, o);
  if (o.to && !o.dir) { const d = [o.to[0] - o.at[0], o.to[1] - o.at[1], o.to[2] - o.at[2]], n = Math.hypot(d[0], d[1], d[2]) || 1; r.dir = [d[0] / n, d[1] / n, d[2] / n]; }
  delete r.to;
  if (typeof o.cone === 'number') { const deg = o.cone * 180 / Math.PI; r.cone = [deg, deg * 0.6]; }
  return r;
}

export function startLog(C) {
  C.log = !!(C.game.params && C.game.params.citylog); C.T0 = performance.now(); C.tris0 = C.log ? trisOf(C.s) : 0; C.lights0 = C.s.lights.length; C.busy = 0; C.mark = C.T0; C.worst = 0;
  C.laps = []; C.lap = (name) => { if (C.log) C.laps.push(name + ' ' + (C.busy + performance.now() - C.mark).toFixed(0)); };
  C.tk = (tick) => async () => { const n = performance.now(); C.busy += n - C.mark; if (n - C.mark > C.worst) { C.worst = n - C.mark; C.worstAt = C.laps.length ? C.laps[C.laps.length - 1].split(' ')[0] : 'start'; } await tick(); C.mark = performance.now(); };
}
export function endLog(C, name, extra) { const n = performance.now(); C.busy += n - C.mark; C.worst = Math.max(C.worst, n - C.mark); if (C.log) console.log('[tansy-centre] ' + C.lot.id + ' ' + name + ' ' + C.rid + ' W ' + C.W.toFixed(1) + ': ' + Math.round(trisOf(C.s) - C.tris0) + ' tris, ' + (C.s.lights.length - C.lights0) + ' lights, ' + C.busy.toFixed(1) + ' ms work, worst slice ' + C.worst.toFixed(1) + ' (after ' + (C.worstAt || '-') + ')' + (extra ? ', ' + extra : '') + (C.laps.length ? ' · ' + C.laps.join(', ') : '')); }
export function middleLog(s, c, name) {
  const on = !!(c.game && c.game.params && c.game.params.citylog), t0 = performance.now(), n0 = on ? trisOf(s) : 0, l0 = s.lights.length;
  return () => { if (on) console.log('[tansy-middle] ' + c.info.key + ' ' + name + ' ' + (c.info.region ? c.info.region.id : '-') + ': ' + Math.round(trisOf(s) - n0) + ' tris, ' + (s.lights.length - l0) + ' lights, ' + (performance.now() - t0).toFixed(1) + ' ms'); };
}

// Notices in two copies, as everywhere in Tansy: the white one pinned, the blue copy pinned beside it, a little lower.
// at: [[u, q, [du, dq]], ...] on a wall; the notices come from the region's list first, then the drum's.
export function noticePairs(C, at, salt) {
  const reg = (C.info.region && C.info.region.names && C.info.region.names.NOTICES) || [], all = reg.concat(NOTICES || []);
  if (!all.length) return [];
  const out = [];
  at.forEach((a, i) => {
    const n = pick(C.lot.seed, (salt || 0) + i * 3.7, all), side = [a[2][1] !== 0 ? 1 : 0, a[2][0] !== 0 ? 1 : 0];
    C.sign({ kind: 'notice', title: n[0], lines: n.slice(1) }, a[0], 1.55, a[1], a[2], { w: 0.3, h: 0.42 });
    C.sign({ kind: 'notice', title: n[0], lines: n.slice(1), paper: '#c3cbe0', palette: ['copy'] }, a[0] + side[0] * 0.36, 1.5, a[1] + side[1] * 0.36, a[2], { w: 0.3, h: 0.42 });
    out.push(n);
  });
  return out;
}
// places along the back wall clear of the hatch, its lid racks and the kitchen door, from u0 to u1, n of them
export function backSpots(C, n, u0, u1, avoid) {
  const busy = (avoid || []).slice(); if (C.pass) busy.push([C.pass[0] - 2.1, C.pass[1] + 2.1]); if (C.door !== null && C.door !== undefined) busy.push([C.door - 1.0, C.door + 1.0]);
  const out = [], step = (u1 - u0) / Math.max(1, n);
  for (let i = 0; i < n; i++) { let u = u0 + step * (i + 0.5); for (let k = 0; k < 6 && busy.some((b) => u > b[0] - 0.5 && u < b[1] + 0.5); k++) u += 1.6; if (u < u1 && !busy.some((b) => u > b[0] - 0.5 && u < b[1] + 0.5)) out.push(u); }
  return out;
}
// places along the front wall's solid stretch past the court bays
export function frontSpots(C, n, uEnd) {
  const a = C.uC[1] + 1.2, b = (uEnd || C.W) - 2.5, out = []; if (b - a < 1) return out;
  const step = (b - a) / Math.max(1, n); for (let i = 0; i < n; i++) out.push([a + step * (i + 0.5), T + 0.02, [0, 1]]);
  return out;
}
// a line of text broken into lines of about n characters, for a notice
export function wrap(text, n) { const out = []; let cur = ''; for (const w of String(text).split(/\s+/)) { if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } if (cur) out.push(cur); return out; }
