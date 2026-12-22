// Rue's centres: the kit the Mill hall, the cookhouse and the book kitchen share (content/drums/rue.md, section 5).
// A centre stands where Chervil's hall stands: the long lot (56 to 84 m by 13.5) open to the court along part of its
// front, with the plan's kitchen box behind the back wall. Everything here is drawn in (u, q): u runs along the lot from
// its court end (u = 0 is the end nearest the court, whichever way the plan mirrored the block), q inward from the front
// (q = D is the back wall). An angle `a` faces (sin a, cos a) in (u, q): a = 0 faces the back wall, a = PI the court.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { local } from '../../places/lots_halls_kit.js';
import { kitchen } from '../../places/lots_halls_kitchen.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { deckRadius } from '../../core/drum.js';

// The design's palette (section 2), for what the design fixes whatever the region.
export const RUE = {
  cream: '#dcd5c4', white: '#f6f2e8', grey: '#8b8476', black: '#24221f', leaf: '#7c988e', deep: '#3e574f', flower: '#d6c247',
  slate: '#5c6570', fallow: '#8c6b4c', ktile: '#e2e7da', plum: '#6e2c5a', pink: '#d9579b', lilac: '#b4aec0', rose: '#b99a92',
  chalk: '#ebe8dc', board: '#2a2f2e', oat: '#cbbf9f', navy: '#2f3b52', steel: '#bdb8ae',
};
export const T = 0.2, FH = 3.4;
export const REGION_IDS = ['fallows', 'lodgings', 'kitchens', 'shifts', 'middlings', 'stillwater', 'handsels'];

// ---------------------------------------------------------------------------------------------------------------
// small things
// ---------------------------------------------------------------------------------------------------------------
// one of a list by a seed and a salt, so two choices in one block do not move together
export function pick(seed, salt, list) { const r = new Rng(((seed >>> 0) ^ Math.imul(salt + 11, 0x9e3779b1)) >>> 0); r.next(); return list[Math.floor(r.next() * list.length) % list.length]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
export function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
export function hhmm(h) { const m = Math.round(((h % 24) + 24) % 24 * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
export function regionId(info) { const id = info.regionId || (info.region && info.region.id); return REGION_IDS.indexOf(id) >= 0 ? id : 'middlings'; }
export function dayName(game) { try { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Tuesday'; } catch (e) { return 'Tuesday'; } }
export function found(gm, id) { if (gm.journal && gm.journal.find) gm.journal.find(id); }
export function custom(gm, term) { if (gm.journal && gm.journal.custom) gm.journal.custom(term); }
export function tally(gm, key) { return (gm.flags && gm.flags[key]) || 0; }
export function bump(gm, key, by) { if (!gm.flags) return 0; gm.flags[key] = (gm.flags[key] || 0) + (by === undefined ? 1 : by); if (gm.story && gm.story.persist) gm.story.persist(); return gm.flags[key]; }
export function persist(gm) { if (gm.story && gm.story.persist) gm.story.persist(); }
// the deck's speed round the axis, and what a skater's weight does at u m/s either way
export function deckV(info) { return 0.0572 * deckRadius(info.d0); }
export function heavyLight(info, u) { const V = deckV(info); return [Math.round(100 * (Math.pow(1 + u / V, 2) - 1)), Math.round(100 * (1 - Math.pow(1 - u / V, 2)))]; }

// ---------------------------------------------------------------------------------------------------------------
// The block board's figures (section 5, millhall): one block's year. The Mill hall's board and the court's slate board
// read the same numbers. Licences 3 to 10, born 0 to licences, due the rest, died 12 to 30; places about 0.45 of the
// people. The week's licence (8,624 a week over ~69,000 blocks: about one block in eight each Wednesday) is added at noon
// on Wednesday, when the names reach every board in Rue. Tallymead keeps the design's own figures and is drawn this week.
// ---------------------------------------------------------------------------------------------------------------
export function boardOf(info, game) {
  const r = new Rng(((info.seed >>> 0) ^ 0x5eedb0a7) >>> 0), home = info.L === 0 && info.i === 0 && info.j === 3;
  const people = home ? 3108 : Math.round((info.people || 3100) * r.f(0.96, 1.04));
  const places = home ? 1402 : Math.round(people * r.f(0.42, 0.48));
  let lic = home ? 5 : r.i(3, 10), born = home ? 4 : r.i(0, lic);
  const died = home ? 19 : r.i(12, 30), week = home ? 1 : (r.chance(0.13) ? 1 : 0);
  const day = game && game.clock ? game.clock.day : 1, h = game && game.clock ? game.clock.hours : 13;
  const posted = week > 0 && (day > 2 || (day === 2 && h >= 12));
  if (posted) lic += week;
  return { people, places, lic, born, due: lic - born, died, week, posted, drawDay: day === 2, home };
}
// The block's guess in the par book, and two more chalked by residents
export function parGuesses(info) {
  const r = new Rng(((info.seed >>> 0) ^ 0x9a7b00c5) >>> 0), out = [];
  const inits = ['A.', 'D.', 'H.', 'K.', 'L.', 'M.', 'N.', 'O.', 'P.', 'R.', 'T.', 'V.', 'Y.', 'Z.'];
  out.push({ year: 23, day: [150, 140, 160, 120, 180, 18, 200, 90][r.i(0, 7)], who: 'the block', stake: null });
  for (let k = 0; k < 3; k++) out.push({ year: [22, 23, 23, 23, 24, 24, 25][r.i(0, 6)], day: r.i(0, 36) * 10, who: inits[r.i(0, inits.length - 1)] + inits[r.i(0, inits.length - 1)], stake: [0.1, 0.2, 0.5, 1, 2][r.i(0, 4)] });
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// The centre as its builder knows it.
// ---------------------------------------------------------------------------------------------------------------
export function centre(s, lot, plan, game) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D;
  const region = info.region || null, rid = regionId(info), look = (region && region.look) || {};
  const cs = lot.courtSpan || [L.o.a0, L.o.a0 + Math.min(20, W)];
  const ca = L.o.alongX ? [cs[0] - lot.x0, cs[1] - lot.x0] : [cs[0] - lot.z0, cs[1] - lot.z0];
  const c0 = Math.max(0, Math.min(ca[0], ca[1])), c1 = Math.min(W, Math.max(ca[0], ca[1]));
  const courtLo = (c0 + c1) / 2 < W / 2, dir = courtLo ? 1 : -1;
  const P = (u) => (courtLo ? u : W - u), A = (a) => (courtLo ? a : -a);
  const uC = [courtLo ? c0 : W - c1, courtLo ? c1 : W - c0];
  // the plan's kitchen box behind the back wall, in p (for the shared kitchen) and in u
  let kp = null;
  if (lot.kitchen) {
    const a = L.inv(lot.kitchen.x0, lot.kitchen.z0), b = L.inv(lot.kitchen.x1, lot.kitchen.z1);
    kp = { p0: Math.max(0, Math.min(a[0], b[0])), p1: Math.min(W, Math.max(a[0], b[0])), q0: D, q1: Math.max(a[1], b[1]) };
    if (kp.p1 - kp.p0 < 10 || kp.q1 - kp.q0 < 4) kp = null;
  }
  const kU = kp ? [Math.min(P(kp.p0), P(kp.p1)), Math.max(P(kp.p0), P(kp.p1))] : null;
  const hr = game.clock ? game.clock.hours : 13, day = game.clock ? game.clock.day : 1;
  const shops = look.shop || [], fins = look.fin || [];
  const shop = shops.length ? shops[info.style % shops.length] : { wall: RUE.cream, dado: RUE.grey, frame: RUE.deep, plinth: RUE.grey, sign: [RUE.deep, RUE.white, RUE.flower] };
  const fin = fins.length ? fins[(info.style + 1) % fins.length] : { tint: RUE.cream, trim: RUE.white, door: RUE.leaf };
  const C = {
    s, g, L, lot, plan, info, game, r: new Rng(lot.seed), rid, look, W, D, dir, courtLo, P, A, uC, kp, kU, hr, day, dayName: dayName(game),
    salt: lot.seed % 97, shop, fin,
    felt: (look.felt && look.felt.length ? look.felt : [RUE.leaf, RUE.cream, RUE.deep]).slice(),
    cloth: (look.cloth && look.cloth.length ? look.cloth : [RUE.leaf, RUE.cream, RUE.flower]).slice(),
    clip: L.clip(0, -0.3, 0, W, FH + 0.1, D, 0.05),
  };
  const mn = Math.min, mx = Math.max;
  C.box = (u0, y0, q0, u1, y1, q1, o) => L.box(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, o);
  C.solid = (u0, y0, q0, u1, y1, q1, o) => L.solid(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, o);
  C.block = (u0, y0, q0, u1, y1, q1, mat, tint, o) => L.block(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, mat, tint, o);
  C.prop = (name, u, y, q, a, p, o) => L.prop(name, P(u), y, q, A(a || 0), p, o);
  C.spot = (type, u, y, q, a, o) => L.spot(type, P(u), y, q, A(a || 0), o);
  C.sign = (spec, u, y, q, d, o) => L.sign(spec, P(u), y, q, [d[0] * dir, d[1]], o);
  C.interact = (o) => { const oo = Object.assign({}, o, { p: P(o.u) }); delete oo.u; return L.interact(oo); };
  C.path = (pts, o) => L.path(pts.map((v) => [P(v[0]), v[1]]), o);
  C.tube = (pts, rr, o) => L.tube(pts.map((v) => [P(v[0]), v[1], v[2]]), rr, o);
  C.cyl = (u, y, q, rr, h, o) => L.cyl(P(u), y, q, rr, h, o);
  C.lathe = (u, q, prof, o) => L.lathe(P(u), q, prof, o);
  C.ball = (u, y, q, ru, ry, rq, o) => L.ball(P(u), y, q, ru, ry, rq, o);
  C.sheet = (a, b, c, d2, o) => L.sheet([P(a[0]), a[1], a[2]], [P(b[0]), b[1], b[2]], [P(c[0]), c[1], c[2]], [P(d2[0]), d2[1], d2[2]], o);
  C.lamp = (kind, u, y, q, o) => L.lamp(kind, P(u), y, q, Object.assign({}, o, o && o.face ? { face: [o.face[0] * dir, o.face[1]] } : {}, o && o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}));
  C.light = (o) => L.light(Object.assign({}, o, { at: [P(o.at[0]), o.at[1], o.at[2]] }, o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}, o.dir ? { dir: [o.dir[0] * dir, o.dir[1], o.dir[2]] } : {}));
  C.ambient = (u0, y0, q0, u1, y1, q1, o) => L.ambient(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, o);
  C.glowBox = (u0, y0, q0, u1, y1, q1, o) => L.glowBox(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, o);
  C.cl = (u0, y0, q0, u1, y1, q1, pad) => L.clip(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, pad);
  C.loop = (name, u, y, q, o) => L.loop(name, P(u), y, q, o);
  C.sfx = (gm, name, u, y, q, o) => L.sfx(gm, name, P(u), y, q, o);
  C.xz = (u, q) => L.P(P(u), q);
  C.where = (gm) => { const w = L.where(gm); return w ? [P(w[0]), w[1]] : null; };
  C.floor = (u0, q0, u1, q1, y, mat, tint, o) => L.floor(mn(P(u0), P(u1)), q0, mx(P(u0), P(u1)), q1, y, mat, tint, o);
  C.ceiling = (u0, q0, u1, q1, y, mat, tint, o) => L.ceiling(mn(P(u0), P(u1)), q0, mx(P(u0), P(u1)), q1, y, mat, tint, o);
  // a wall along u at q from u0 to u1, its openings given in u from u0
  C.wallU = (q, u0, u1, y0, h, o) => {
    const pa = mn(P(u0), P(u1)), pb = mx(P(u0), P(u1));
    const ops = ((o && o.openings) || []).map((op) => { const x0 = mn(P(u0 + op.at), P(u0 + op.at + op.w)); return Object.assign({}, op, { at: x0 - pa }); });
    L.wallP(q, pa, pb, y0, h, Object.assign({}, o, { openings: ops }));
  };
  C.wallQ = (u, q0, q1, y0, h, o) => L.wallQ(P(u), q0, q1, y0, h, o);
  // the player sits on a seat at (u, y, q) facing local angle a
  C.sit = (gm, u, y, q, a) => { if (!gm.player || !gm.player.sit) return; const c = C.xz(u, q); gm.player.sit({ x: c[0], y, z: c[1], yaw: L.pyaw(A(a)) }); };
  const dish = info.dish || ['the day\'s pot', 'Whatever the Mill sent up.'];
  C.V = { block: info.name, hall: info.hall, cook: info.cook || 'the keeper', first: (info.cook || 'the keeper').split(' ')[0], dish: dish[0], Dish: cap(dish[0]), line: dish[1], DISH: dish[0].toUpperCase() };
  C.F = (line) => line.replace(/\{(\w+)\}/g, (m, k) => (C.V[k] !== undefined ? C.V[k] : m));
  C.pick = (salt, list) => pick(lot.seed, salt, list);
  // for the test tools: stand the camera at (u, q) looking at (tu, tq) with window.__rueC['<cell>|<kind>'].view(...)
  try {
    if (typeof window !== 'undefined') {
      const k = info.key + '|' + (lot.centre || lot.kind);
      (window.__rueC = window.__rueC || {})[k] = { W, D, kU, uC, view(gm, u, q, tu, tq, pitch) { const a = C.xz(u, q), b = C.xz(tu, tq); gm.player.place(gm.player.frame, a[0], 0, a[1], Math.atan2(b[0] - a[0], -(b[1] - a[1])), pitch || -0.08); } };
    }
  } catch (e) { void e; }
  return C;
}

// ---------------------------------------------------------------------------------------------------------------
// The shell: floor, ceiling, the four walls, square bays onto the court between posts, beams and a cable tray overhead,
// the name over the middle bay on the court side.
// o: { floor: [mat, tint, surf], ceil: [mat, tint], H, wall: { mat, tint }, dado, outer, bay: { w, gap, h }, post, lintel,
//      back: [{ at (u), w, h }], beams (tint or null), tray (tint or null), baffles: [colours], fascia: { text, sub, palette } }
// ---------------------------------------------------------------------------------------------------------------
export async function shell(C, o, tick) {
  const { g, s, W, D } = C, H = o.H || 3.2, t = T;
  C.floor(0, 0, W, D, 0, o.floor[0], o.floor[1], o.floor[2] ? { surf: o.floor[2] } : undefined);
  C.ceiling(0, 0, W, D, H, o.ceil[0], o.ceil[1]);
  const b = o.bay || {}, bw = b.w || 3.2, gap = b.gap || 0.8, bh = b.h || 2.6, ua = C.uC[0] + 0.5, ub = C.uC[1] - 0.5;
  const n = Math.max(1, Math.floor((ub - ua + gap) / (bw + gap))), w = (ub - ua + gap) / n - gap;
  const bays = []; for (let i = 0; i < n; i++) { const u0 = ua + i * (w + gap); bays.push({ u0, u1: u0 + w, um: u0 + w / 2 }); }
  C.wallU(t / 2, 0, W, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado, openings: bays.map((x) => ({ at: x.u0, w: x.u1 - x.u0, h: bh })), outer: { mat: 'plaster', tint: o.outer || o.wall.tint } });
  C.wallU(D - t / 2, 0, W, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado, openings: (o.back || []).map((x) => ({ at: x.at, w: x.w, h: x.h || 2.2, sill: x.sill })) });
  for (const u of [t / 2, W - t / 2]) C.wallQ(u, t, D - t, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado });
  if (tick) await tick();
  // posts and lintels round the bays, a stone sill
  const post = o.post || RUE.leaf, lintel = o.lintel || post;
  for (const x of bays) {
    g.mat('paint', post); C.box(x.u0 - 0.14, 0, -0.05, x.u0, bh, t + 0.05, { bevel: 0.012 }); C.box(x.u1, 0, -0.05, x.u1 + 0.14, bh, t + 0.05, { bevel: 0.012 });
    g.mat('paint', lintel); C.box(x.u0 - 0.2, bh, -0.07, x.u1 + 0.2, bh + 0.2, t + 0.07, { bevel: 0.015 });
    g.mat('stone', shadeHex(o.outer || o.wall.tint, 0.72)); C.box(x.u0, 0, -0.03, x.u1, 0.025, t + 0.02, { faces: 'Y' });
    s.flush({ tier: 's', cast: true });
    C.solid(x.u0 - 0.14, 0, -0.05, x.u0, bh, t + 0.05); C.solid(x.u1, 0, -0.05, x.u1 + 0.14, bh, t + 0.05);
  }
  if (tick) await tick();
  // beams across the room every four metres, a cable tray along the back, felt baffles if asked
  if (o.beams) {
    g.mat('paint', o.beams);
    for (let u = 4; u < W - 1; u += 4) C.box(u - 0.09, H - 0.32, t, u + 0.09, H, D - t);
    s.flush({ tier: 's' });
  }
  if (o.tray) {
    g.mat('brushed', o.tray); C.box(0.4, H - 0.42, D - 1.1, W - 0.4, H - 0.38, D - 0.7); g.mat('cast', shadeHex(o.tray, 0.7));
    for (let u = 1; u < W - 0.5; u += 2.4) C.box(u - 0.02, H - 0.42, D - 1.1, u + 0.02, H - (o.beams ? 0.32 : 0), D - 1.06);
    s.flush({ tier: 'd', cast: false });
  }
  if (o.baffles) {
    let i = 0;
    for (let u = 2; u < W - 1; u += 4, i++) { g.mat('felt', o.baffles[i % o.baffles.length]); C.box(u - 0.04, H - 0.62, 0.8, u + 0.04, H - 0.33, D - 0.8, { bevel: 0.02 }); if (i % 6 === 5) s.flush({ tier: 's' }); }
    s.flush({ tier: 's' });
  }
  if (o.fascia) { const m = bays[Math.floor(bays.length / 2)]; C.sign(Object.assign({ kind: 'fascia' }, o.fascia), m.um, bh + 0.42, -0.08, [0, -1], { w: Math.min(3.2, m.u1 - m.u0 + 0.6), h: 0.34, glow: o.fascia.glow === undefined ? 0.7 : o.fascia.glow }); }
  C.bays = bays; C.H = H;
  return { bays, H };
}

// The shared hall kitchen in the plan's box, seen through a hatch. pass and door are in u.
export async function hallKitchen(C, o, tick) {
  if (!C.kp) return null;
  const P = C.P, pa = Math.min(P(o.pass[0]), P(o.pass[1])), pb = Math.max(P(o.pass[0]), P(o.pass[1]));
  const KC = { L: C.L, g: C.g, s: C.s, r: C.r, K: o.K || {}, k: C.kp, t: T, door: P(o.door), pass: [pa, pb], pc: (pa + pb) / 2, salt: C.salt, lot: C.lot, info: C.info };
  return kitchen(KC, tick);
}

// A zone over [u0, u1] of the room.
export function zone(C, u0, u1, o) {
  const b = C.L.B(Math.min(C.P(u0), C.P(u1)), 0, Math.max(C.P(u0), C.P(u1)), C.D);
  C.s.zoneBox({ id: C.lot.id + (o.id ? ':' + o.id : ''), place: o.place, box: [b[0], -0.5, b[1], b[2], FH, b[3]], name: o.name || C.info.hall, sub: o.sub || C.info.name, ambience: o.bed || 'hall', reverb: o.reverb || 'hall', env: o.env, cell: C.info.key });
}

// Long tube lights over rows: rows [[u0, u1, q], ...], cut into pieces of at most `seg` metres.
export function tubeLights(C, rows, o) {
  for (const rw of rows) {
    const len = rw[1] - rw[0]; if (len < 1) continue;
    const n = Math.max(1, Math.round(len / (o.seg || 26)));
    for (let i = 0; i < n; i++) { const a = rw[0] + len * i / n + 0.4, b = rw[0] + len * (i + 1) / n - 0.4; C.light({ at: [a, o.y || 2.4, rw[2]], to: [b, o.y || 2.4, rw[2]], type: 'tube', color: o.color, power: o.power || 2.4, range: o.range || 5.5, radius: 0.6, lamp: true, clip: C.clip }); }
    // the battens themselves, hung on rods: a lit strip every few metres along the row
    if (o.fixture) {
      const y = (o.y || 2.4) + 0.06, q = rw[2], top = C.H || 3.3, on = (o.power || 2.4) > 0.8;
      for (let u = rw[0] + 0.6; u + 1.5 <= rw[1]; u += o.fixture) {
        C.g.mat('brushed', '#d8d6d0'); C.box(u, y, q - 0.09, u + 1.5, y + 0.07, q + 0.09); C.box(u + 0.2, y + 0.07, q - 0.008, u + 0.21, top, q + 0.008); C.box(u + 1.29, y + 0.07, q - 0.008, u + 1.3, top, q + 0.008);
        C.g.mat('diffuser', '#fff6e8', { emissive: on ? 2.6 : 0.25, lamp: true }); C.box(u + 0.03, y - 0.012, q - 0.07, u + 1.47, y, q + 0.07, { faces: 'y' });
      }
      C.s.flush({ tier: 'd' });
    }
  }
}

// Walkways: a spine along q = qa, and one in from every bay to it (ending just outside the bay, where the court joins).
export function walkways(C, qa, extra) {
  const pts = []; for (let u = 1.4; u <= C.W - 1.4 + 0.01; u += 3) pts.push([Math.min(u, C.W - 1.4), qa]);
  C.path(pts, { width: 1.4 });
  for (const b of C.bays) C.path([[b.um, -0.8], [b.um, 0.9], [b.um, qa]], { width: 1.6 });
  for (const e of extra || []) C.path(e, { width: 1.2 });
}

// ---------------------------------------------------------------------------------------------------------------
// A mesh of its own about a pivot, for what changes while the player watches (a tile turned, a plate lit, a chalk mark).
// draw(H): H.G is the Geo (call H.G.mat), H.box(u0, y0, q0, u1, y1, q1) takes lot points. Returns { hide(b), lift(dy) }.
// ---------------------------------------------------------------------------------------------------------------
export function mover(C, pu, py, pq, draw, o = {}) {
  const s = C.s, Wd = s.world, c = C.L.pt(C.P(pu), py, pq);
  const G = new Geo(new MeshBuf(256, 512));
  const at = (u, y, q) => { const v = C.L.pt(C.P(u), y, q); return [v[0] - c[0], v[1] - c[1], v[2] - c[2]]; };
  const H = {
    G, at,
    box(u0, y0, q0, u1, y1, q1, opt) { const a = at(u0, y0, q0), b = at(u1, y1, q1); G.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), opt); },
    cyl(u, y, q, r, h, opt) { const a = at(u, y, q); G.cyl(a[0], a[1], a[2], r, h, opt); },
  };
  draw(H);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(s.managed), Wd.mats.opaque);
  const origin = c.slice(), base = c.slice();
  Wd.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 2, far: o.far || 60, caster: false, scope: s });
  s.meshes.push(mesh);
  if (o.hidden) mesh.userData.hidden = true;
  const u = mesh.userData;
  return { mesh, hide(b) { u.hidden = !!b; }, lift(dy) { u.origin[1] = base[1] + dy; }, get hidden() { return !!u.hidden; } };
}

// ---------------------------------------------------------------------------------------------------------------
// The block board (section 5): 4 m by 2.2 m of Count black on the end wall nearest the court, the figures in cream under
// a hood lamp, and below them a tile for every licence (cream), every birth (flower yellow) and every death (grey).
// face: the local direction the board faces ([1, 0] = down the room). Returns { pending }: the tile for this week's
// licence, hidden until it is turned (or null).
// ---------------------------------------------------------------------------------------------------------------
export function blockBoard(C, o) {
  const { g, s } = C, fig = o.fig, u = o.u, qc = o.q, f = o.face[0], y0 = o.y0 || 0.95, y1 = y0 + 2.2;
  const du = (k) => u + f * k;
  g.mat('paint', RUE.black, { rough: -0.1 }); C.box(Math.min(du(0), du(0.06)), y0, qc - 2, Math.max(du(0), du(0.06)), y1, qc + 2, { bevel: 0.01 });
  g.mat('cast', RUE.grey); C.box(Math.min(du(0), du(0.09)), y0 - 0.05, qc - 2.05, Math.max(du(0), du(0.09)), y0, qc + 2.05); C.box(Math.min(du(0), du(0.09)), y1, qc - 2.05, Math.max(du(0), du(0.09)), y1 + 0.05, qc + 2.05);
  // the hood: a black cowl with a lit underside
  g.mat('paint', RUE.black); C.box(Math.min(du(0), du(0.42)), y1 + 0.08, qc - 1.9, Math.max(du(0), du(0.42)), y1 + 0.2, qc + 1.9, { bevel: 0.01 });
  g.mat('diffuser', '#fff4dc', { emissive: 4, lamp: true }); C.box(Math.min(du(0.2), du(0.36)), y1 + 0.075, qc - 1.75, Math.max(du(0.2), du(0.36)), y1 + 0.08, qc + 1.75, { faces: 'y' });
  s.flush({ tier: 's' });
  const lines = o.lines || ['People|' + n0(fig.people), 'Places|' + n0(fig.places), 'Licences drawn this year|' + fig.lic, 'Born|' + fig.born, 'Due|' + fig.due, 'Died|' + fig.died];
  C.sign({ kind: 'board', title: o.title || (C.info.name.toUpperCase() + ' · BLOCK BOARD'), lines, palette: [RUE.black, RUE.cream, RUE.flower] }, du(0.065), y0 + 1.45, qc, o.face, { w: 2.3, h: 1.2, glow: 1.6 });
  // tiles: licences, births, deaths
  const tile = (k, row, n, col, emis) => { const qq = qc - 1.85 + k * 0.155, yy = y0 + 0.62 - row * 0.17; g.mat('tile', col, emis ? { emissive: emis, lamp: true } : undefined); C.box(Math.min(du(0.06), du(0.085)), yy, qq, Math.max(du(0.06), du(0.085)), yy + 0.13, qq + 0.13, { bevel: 0.006 }); void n; };
  const shown = fig.posted ? fig.lic - fig.week : fig.lic;
  for (let k = 0; k < Math.min(24, shown); k++) tile(k, 0, shown, RUE.cream, 0.5);
  for (let k = 0; k < Math.min(24, fig.born); k++) tile(k, 1, fig.born, RUE.flower, 0.4);
  for (let k = 0; k < Math.min(24, fig.died); k++) tile(k, 2, fig.died, '#9a958a', 0);
  for (let k = 24; k < Math.min(48, fig.died); k++) tile(k - 24, 3, fig.died, '#9a958a', 0);
  s.flush({ tier: 'd', cast: false });
  let pending = null;
  if (fig.posted && fig.week > 0) {
    const k = Math.min(23, shown), qq = qc - 1.85 + k * 0.155, yy = y0 + 0.62;
    pending = mover(C, du(0.07), yy, qq, (Hh) => { Hh.G.mat('tile', RUE.cream, { emissive: 0.9, lamp: true }); Hh.box(Math.min(du(0.06), du(0.09)), yy, qq, Math.max(du(0.06), du(0.09)), yy + 0.13, qq + 0.13, { bevel: 0.006 }); }, { hidden: false, radius: 0.5 });
    g.mat('tile', '#3a3632'); C.box(Math.min(du(0.06), du(0.07)), yy, qq, Math.max(du(0.06), du(0.07)), yy + 0.13, qq + 0.13); s.flush({ tier: 'd', cast: false });
  }
  C.light({ at: [du(0.9), y1 + 0.05, qc], type: 'spot', dir: [-f * 0.35, -1, 0], cone: [80, 50], color: '#fff0d4', power: 2.6, range: 4, lamp: true, clip: C.clip });
  return { pending };
}

// Small sounds set off near the player now and then: o = { names, every: [a, b] seconds, vol, near, at: () => [u, y, q] }
export function scatter(C, o) {
  let wait = o.every[0] + Math.random() * (o.every[1] - o.every[0]);
  C.s.every((dt, gm) => {
    wait -= dt; if (wait > 0 || !gm || !gm.sfxAt) return;
    wait = o.every[0] + Math.random() * (o.every[1] - o.every[0]);
    const w = C.where(gm); if (!w) return;
    const p = o.at(); if (Math.hypot(w[0] - p[0], w[1] - p[2]) > (o.near || 16)) return;
    C.sfx(gm, o.names[Math.floor(Math.random() * o.names.length)], p[0], p[1], p[2], { vol: o.vol || 0.3 });
  });
}
// Work time (not counting the frames a tick waits), triangles and lights added, for the test tools:
// window.__rueCentres = [{ kind, ms, wall, tris, lights, ... }]
function trisOf(s) { let n = 0; if (s && s.chunks) for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }
export function timer(tick, s) {
  const t0 = performance.now(), n0 = trisOf(s), l0 = s && s.lights ? s.lights.length : 0; let work = 0, last = t0;
  return {
    tick: async () => { work += performance.now() - last; if (tick) await tick(); last = performance.now(); },
    log(kind, extra) {
      work += performance.now() - last; last = performance.now();
      try { const w = typeof window !== 'undefined' ? window : null; if (w) (w.__rueCentres = w.__rueCentres || []).push(Object.assign({ kind, ms: Math.round(work), wall: Math.round(performance.now() - t0), tris: Math.round(trisOf(s) - n0), lights: (s && s.lights ? s.lights.length : 0) - l0 }, extra || {})); } catch (e) { void e; }
    },
  };
}
void mixHex;
