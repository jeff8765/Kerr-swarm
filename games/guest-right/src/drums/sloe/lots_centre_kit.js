// Sloe's centres: the kit the four of them share (content/drums/sloe.md, section 5). A centre stands where Chervil's hall
// stands: the long lot (56 to 84 m by 13.5) open to the court along part of its front, with the kitchen box behind the
// back wall. Everything here is in (u, q): u runs along the hall from its court end (u = 0 is the end nearest the court,
// whichever way the plan mirrored the block), q inward from the front (q = D is the back wall). An angle `a` faces
// (sin a, cos a) in (u, q): a = 0 faces the back wall, a = PI the court, a = PI / 2 down the hall away from the court.
import { Rng, shadeHex, mixHex as mixHex0 } from '../../core/util.js';
import { local } from '../../places/lots_halls_kit.js';
import { kitchen } from '../../places/lots_halls_kitchen.js';
import { say as say0, note as note0 } from '../../city/lots.js';
import { WORDS, GIVEN } from '../../core/content.js';
import { SL, GLAZE, LID } from './lots_centre_props.js';

export const T = 0.2, FH = 3.4;
export const say = say0, note = note0;
export const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// pick by a seed and a salt, so two choices in one block do not move together
export function pick(seed, salt, list) { const v = Math.sin(((seed % 100003) + 1) * 12.9898 + salt * 78.233) * 43758.5453; return list[Math.floor((v - Math.floor(v)) * list.length) % list.length]; }
export function fill(line, V) { return line.replace(/\{(\w+)\}/g, (m, k) => (V[k] !== undefined ? V[k] : m)); }

// The centre as its builder knows it.
export function centre(s, lot, plan, game) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D;
  const region = info.region || null, rid = region ? region.id : 'woodtable', look = (region && region.look) || {};
  const cs = lot.courtSpan || [L.o.a0, L.o.a0 + Math.min(20, W)];
  const ca = L.o.alongX ? [cs[0] - lot.x0, cs[1] - lot.x0] : [cs[0] - lot.z0, cs[1] - lot.z0];
  const c0 = Math.max(0, Math.min(ca[0], ca[1])), c1 = Math.min(W, Math.max(ca[0], ca[1]));
  const courtLo = (c0 + c1) / 2 < W / 2, dir = courtLo ? 1 : -1;
  const P = (u) => (courtLo ? u : W - u), A = (a) => (courtLo ? a : -a);
  const uC = [courtLo ? c0 : W - c1, courtLo ? c1 : W - c0];          // the court opening, in u
  let k = null;
  if (lot.kitchen) {
    const a = L.inv(lot.kitchen.x0, lot.kitchen.z0), b = L.inv(lot.kitchen.x1, lot.kitchen.z1);
    k = { p0: Math.max(0, Math.min(a[0], b[0])), p1: Math.min(W, Math.max(a[0], b[0])), q0: D, q1: Math.max(a[1], b[1]) };
    if (k.p1 - k.p0 < 10 || k.q1 - k.q0 < 4) k = null;
  }
  const kU = k ? [Math.min(P(k.p0), P(k.p1)), Math.max(P(k.p0), P(k.p1))] : null;
  const hr = game.clock ? game.clock.hours : 13, day = game.clock ? game.clock.dayName() : 'Thursday';
  const shops = look.shop || [], shop = shops.length ? shops[info.style % shops.length] : { wall: SL.birch, dado: SL.bark, sign: [SL.slate, SL.chalk, SL.lichen] };
  const fins = look.fin || [], fin = fins.length ? fins[(info.style + 1) % fins.length] : { tint: SL.birch, trim: SL.yew };
  const C = {
    s, g, L, lot, plan, info, game, r: new Rng(lot.seed), rid, look, W, D, t: T, salt: lot.seed % 97, dir, courtLo, P, A, uC, k, kU, hr, day,
    felt: (look.felt && look.felt.length ? look.felt : [SL.yew, SL.lichen, SL.moss]).slice(),
    cloth: (look.cloth && look.cloth.length ? look.cloth : [SL.bloom, SL.lichen]).slice(),
    lantern: (look.lantern && look.lantern.length ? look.lantern : ['#ffd9a8']).slice(),
    shop, fin, clip: L.clip(0, -0.3, 0, W, FH + 0.1, D, 0.05),
  };
  // drawing in (u, q)
  C.pq = (u, q) => [P(u), q];
  C.box = (u0, y0, q0, u1, y1, q1, o) => L.box(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.solid = (u0, y0, q0, u1, y1, q1, o) => L.solid(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.block = (u0, y0, q0, u1, y1, q1, mat, tint, o) => L.block(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, mat, tint, o);
  C.prop = (name, u, y, q, a, p, o) => L.prop(name, P(u), y, q, A(a || 0), p, o);
  C.spot = (type, u, y, q, a, o) => L.spot(type, P(u), y, q, A(a || 0), o);
  C.sign = (spec, u, y, q, d, o) => L.sign(spec, P(u), y, q, [d[0] * dir, d[1]], o);
  C.interact = (o) => L.interact(Object.assign({}, o, { p: P(o.u) }, { u: undefined }));
  C.path = (pts, o) => L.path(pts.map((v) => [P(v[0]), v[1]]), o);
  C.tube = (pts, rr, o) => L.tube(pts.map((v) => [P(v[0]), v[1], v[2]]), rr, o);
  C.cyl = (u, y, q, rr, h, o) => L.cyl(P(u), y, q, rr, h, o);
  C.lathe = (u, q, prof, o) => L.lathe(P(u), q, prof, o);
  C.sheet = (a, b, c, d2, o) => L.sheet([P(a[0]), a[1], a[2]], [P(b[0]), b[1], b[2]], [P(c[0]), c[1], c[2]], [P(d2[0]), d2[1], d2[2]], o);
  C.lamp = (kind, u, y, q, o) => L.lamp(kind, P(u), y, q, Object.assign({}, o, o && o.face ? { face: [o.face[0] * dir, o.face[1]] } : {}, o && o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}));
  C.light = (o) => L.light(Object.assign({}, o, { at: [P(o.at[0]), o.at[1], o.at[2]] }, o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}, o.dir ? { dir: [o.dir[0] * dir, o.dir[1], o.dir[2]] } : {}));
  C.ambient = (u0, y0, q0, u1, y1, q1, o) => L.ambient(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.glowBox = (u0, y0, q0, u1, y1, q1, o) => L.glowBox(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.cl = (u0, y0, q0, u1, y1, q1, pad) => L.clip(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, pad);
  C.loop = (name, u, y, q, o) => L.loop(name, P(u), y, q, o);
  C.sfx = (gm, name, u, y, q, o) => L.sfx(gm, name, P(u), y, q, o);
  C.xz = (u, q) => L.P(P(u), q);                        // frame (x, z)
  C.where = (gm) => { const w = L.where(gm); return w ? [P(w[0]), w[1]] : null; };   // the player's (u, q)
  // a wall along u at q, from u0 to u1, with openings given in u from u0
  C.wallU = (q, u0, u1, y0, h, o) => {
    const pa = Math.min(P(u0), P(u1)), pb = Math.max(P(u0), P(u1));
    const ops = ((o && o.openings) || []).map((op) => { const x0 = Math.min(P(u0 + op.at), P(u0 + op.at + op.w)); return Object.assign({}, op, { at: x0 - pa }); });
    L.wallP(q, pa, pb, y0, h, Object.assign({}, o, { openings: ops }));
  };
  C.wallQ = (u, q0, q1, y0, h, o) => L.wallQ(P(u), q0, q1, y0, h, o);
  C.floor = (u0, q0, u1, q1, y, mat, tint, o) => L.floor(Math.min(P(u0), P(u1)), q0, Math.max(P(u0), P(u1)), q1, y, mat, tint, o);
  C.ceiling = (u0, q0, u1, q1, y, mat, tint, o) => L.ceiling(Math.min(P(u0), P(u1)), q0, Math.max(P(u0), P(u1)), q1, y, mat, tint, o);
  C.V = { block: info.name, hall: info.hall, cook: info.cook, first: (info.cook || 'the cook').split(' ')[0], dish: info.dish[0], Dish: cap(info.dish[0]), line: info.dish[1], DISH: info.dish[0].toUpperCase(), drum: WORDS.drum, from: WORDS.playerFrom || 'Spelt', FROM: (WORDS.playerFrom || 'Spelt').toUpperCase() };
  C.F = (line) => fill(line, C.V);
  C.pick = (salt, list) => pick(lot.seed, salt, list);
  return C;
}

// ---------------------------------------------------------------------------------------------------------------
// The shell: floor, ceiling, the walls, the bays onto the court, the name over the middle bay.
// o: { floor: [mat, tint], ceil: [mat, tint], H, wall: { mat, tint }, dado, front (outer tint), bay: { w, gap, h },
//      post (tint), hang: felt colours for the tie-backs (or null), fascia: { text, sub, palette }, baffles: [colours] }
// Returns { bays: [{ u0, u1, um }], H }.
export async function shell(C, o, tick) {
  const { g, s, W, D } = C, H = o.H || 3.2, t = T;
  C.floor(0, 0, W, D, 0, o.floor[0], o.floor[1]);
  C.ceiling(0, 0, W, D, H, o.ceil[0], o.ceil[1]);
  // the bays: square openings between posts along the court span
  const b = o.bay || {}, bw = b.w || 3.0, gap = b.gap || 0.9, bh = b.h || 2.6, ua = C.uC[0] + 0.5, ub = C.uC[1] - 0.5;
  const n = Math.max(1, Math.floor((ub - ua + gap) / (bw + gap))), w = (ub - ua + gap) / n - gap;
  const bays = []; for (let i = 0; i < n; i++) { const u0 = ua + i * (w + gap); bays.push({ u0, u1: u0 + w, um: u0 + w / 2 }); }
  C.wallU(t / 2, 0, W, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado, openings: bays.map((x) => ({ at: x.u0, w: x.u1 - x.u0, h: bh })), outer: { mat: 'plaster', tint: o.front || o.wall.tint } });
  const backOps = C.k ? [{ at: C.pass[0], w: C.pass[1] - C.pass[0], h: 2.3 }, { at: C.door - 0.6, w: 1.2, h: 2.15 }] : [];
  C.wallU(D - t / 2, 0, W, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado, openings: backOps });
  for (const u of [t / 2, W - t / 2]) C.wallQ(u, t, D - t, 0, FH, { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado });
  if (tick) await tick();
  // posts and lintels round the bays, a sill, and the felt tied back to both sides
  const post = o.post || SL.yew;
  for (const x of bays) {
    g.mat('wood', post); C.box(x.u0 - 0.12, 0, -0.04, x.u0, bh, t + 0.04, { bevel: 0.01 }); C.box(x.u1, 0, -0.04, x.u1 + 0.12, bh, t + 0.04, { bevel: 0.01 });
    C.box(x.u0 - 0.16, bh, -0.06, x.u1 + 0.16, bh + 0.16, t + 0.06, { bevel: 0.012 });
    g.mat('stone', shadeHex(o.front || o.wall.tint, 0.7)); C.box(x.u0, 0, -0.02, x.u1, 0.02, t, { faces: 'Y' });
    s.flush({ tier: 's', cast: true });
    if (o.hang) {
      const fc = o.hang[(x.u0 * 3 | 0) % o.hang.length];
      g.mat('cast', SL.black); C.tube([[x.u0 - 0.1, bh - 0.08, t + 0.1], [x.u1 + 0.1, bh - 0.08, t + 0.1]], 0.012, { segs: 4 });
      g.mat('felt', fc);
      C.sheet([x.u0 - 0.02, bh - 0.08, t + 0.12], [x.u0 + 0.42, bh - 0.08, t + 0.12], [x.u0 + 0.26, 0.04, t + 0.14], [x.u0 - 0.02, 0.04, t + 0.14], { nu: 3, nv: 4, ripple: 0.04 });
      C.sheet([x.u1 - 0.42, bh - 0.08, t + 0.12], [x.u1 + 0.02, bh - 0.08, t + 0.12], [x.u1 + 0.02, 0.04, t + 0.14], [x.u1 - 0.26, 0.04, t + 0.14], { nu: 3, nv: 4, ripple: 0.04 });
      g.mat('weave', SL.oat); for (const uu of [x.u0 + 0.2, x.u1 - 0.2]) C.box(uu - 0.12, 1.08, t + 0.1, uu + 0.12, 1.14, t + 0.17);
      s.flush({ tier: 's' });
    }
    C.solid(x.u0 - 0.12, 0, -0.04, x.u0, bh, t + 0.04); C.solid(x.u1, 0, -0.04, x.u1 + 0.12, bh, t + 0.04);
  }
  if (tick) await tick();
  // felt baffles hung under the ceiling across the room (the hushed halls' felt ceiling; a few in the others)
  if (o.baffles) {
    let i = 0;
    for (let u = 1.6; u < W - 1; u += o.baffleStep || 2.4, i++) { g.mat('felt', o.baffles[i % o.baffles.length]); C.box(u - 0.035, H - 0.3, 0.6, u + 0.035, H - 0.02, D - 0.6); if (i % 6 === 5) s.flush({ tier: 's' }); }
    s.flush({ tier: 's' });
  }
  // the name over the middle bay, on the court side
  if (o.fascia) { const m = bays[Math.floor(bays.length / 2)]; C.sign(Object.assign({ kind: 'fascia' }, o.fascia), m.um, bh + 0.34, -0.07, [0, -1], { w: Math.min(2.6, m.u1 - m.u0 + 0.3), h: 0.3, glow: o.fascia.glow === undefined ? 0.6 : o.fascia.glow }); }
  C.bays = bays; C.H = H;
  return { bays, H };
}

// Where the pass and the kitchen door go (call before shell): the pass straddles the back wall at the kitchen's middle.
export function placePass(C, PW) {
  const kc = C.kU ? (C.kU[0] + C.kU[1]) / 2 : C.W * 0.45;
  C.pc = C.kU ? kc - 1.0 : kc; C.PW = PW; C.pass = [C.pc - PW / 2, C.pc + PW / 2];
  C.door = C.kU ? C.kU[1] - T - 1.0 : null;
  return C;
}

// The pass: panelled on the hall side, steel on top, a heated gantry with a warm strip; the kitchen behind it, built by
// the shared kitchen in a quieter scope where `quiet` is set (its clatter turned down, its zone asking `bed`).
// o: { panel, enamel, ktile, kdado, kfloor, quiet, bed, rail: slate rail text lines (or null) }
export async function pass(C, o, tick) {
  const { g, s, D } = C, pa = C.pass[0], pb = C.pass[1], pc = C.pc, t = T;
  if (C.k) {
    g.mat('wood', o.panel || SL.yew); C.box(pa, 0, D - 0.55, pb, 0.9, D - t, { aoBottom: 0.6 });
    g.mat('wood', shadeHex(o.panel || SL.yew, 1.3)); for (let u = pa + 0.15; u < pb - 0.6; u += 0.85) C.box(u, 0.16, D - 0.565, u + 0.7, 0.78, D - 0.55);
    g.mat('paint', o.enamel || SL.yew); C.box(pa, 0.1, D - t, pb, 0.9, D + 0.45);
    g.mat('slate', SL.slate); C.box(pa - 0.02, 0.9, D - 0.6, pb + 0.02, 0.94, D + 0.47, { bevel: 0.006 });
    g.mat('brushed', '#a9a39a'); for (const u of [pa + 0.15, pc, pb - 0.15]) C.tube([[u, 0.94, D - 0.25], [u, 1.5, D - 0.25]], 0.014, { segs: 5 });
    g.mat('brushed', '#c3beb4'); C.box(pa + 0.05, 1.48, D - 0.5, pb - 0.05, 1.51, D - 0.02);
    g.mat('brushed', '#3a3632'); C.box(pa + 0.05, 2.18, D - 0.45, pb - 0.05, 2.3, D - 0.02);
    g.mat('diffuser', '#ffc890', { emissive: 3.2, lamp: true }); for (let u = pa + 0.6; u < pb - 0.3; u += 1.2) C.box(u - 0.2, 2.17, D - 0.35, u + 0.2, 2.18, D - 0.15, { faces: 'y' });
    s.flush({ tier: 's', cast: true });
    C.solid(pa, 0, D - 0.6, pb, 0.94, D + 0.47);
    if (tick) await tick();
    // the kitchen door's frame
    g.mat('wood', o.panel || SL.yew);
    for (const e of [C.door - 0.72, C.door + 0.6]) C.box(e, 0, D - t - 0.04, e + 0.12, 2.25, D - t);
    C.box(C.door - 0.72, 2.15, D - t - 0.05, C.door + 0.72, 2.3, D - t); s.flush({ tier: 's' });
    // the kitchen: the shared one, given this hall's colours, in a scope whose loop and zone this centre chooses
    const ks = Object.create(s);
    ks.loop = (name, x, y, z, lo) => s.loop(name, x, y, z, Object.assign({}, lo, o.quiet ? { vol: (lo && lo.vol || 0.5) * 0.18, radius: 6 } : {}));
    ks.zoneBox = (z) => s.zoneBox(Object.assign({}, z, { ambience: o.bed || z.ambience, place: o.place || z.place }));
    const KC = { L: local(ks, C.lot), g, s: ks, r: C.r, t, salt: C.salt, info: C.info, lot: C.lot, k: C.k, door: C.P(C.door), pc: C.P(pc), pass: [Math.min(C.P(pa), C.P(pb)), Math.max(C.P(pa), C.P(pb))],
      K: { enamel: o.enamel || SL.yew, ktile: o.ktile || SL.birch, kdado: o.kdado || SL.slate, kfloor: o.kfloor || SL.bark } };
    await kitchen(KC, tick);
    C.spot('counter', pc, 0, D + 0.8, Math.PI, { tags: ['hall', 'cook', 'pass'] });
  } else {
    C.prop('counter', pc, 0, D - 1.4, Math.PI, { w: C.PW, d: 0.7, h: 0.95, body: o.panel || SL.yew, top: SL.slate });
    C.spot('counter', pc, 0, D - 0.75, Math.PI, { tags: ['hall', 'cook', 'pass'] });
  }
  for (let j = 0; j < 3; j++) C.spot('queue', pc + 0.9 - j * 0.9, 0, D - 2.0 - (j % 2) * 0.15, 0, { tags: ['hall', 'pass'] });
  // bowls on the pass, lidded
  let i = C.salt; for (let u = pa + 0.3; u < pb - 0.2; u += 0.36, i++) if (i % 4 !== 1) C.prop('lots-halls.bowl', u, 0.94, D - 0.3 + (i % 2) * 0.12, i, { glaze: GLAZE[i % GLAZE.length], lid: LID[(i + 2) % LID.length] });
  // the slate rail over the pass
  if (o.rail) C.sign({ kind: 'chalk', title: o.rail[0], lines: o.rail.slice(1) }, pc, 2.72, D - t - 0.02, [0, -1], { w: Math.min(2.4, C.PW - 0.4), h: 0.62 });
  C.light({ at: [pa + 0.4, 2.1, D - 0.25], to: [pb - 0.4, 2.1, D - 0.25], type: 'tube', color: '#ffb878', power: 3.0, range: 4.2, lamp: true, clip: C.cl(pa - 1, -0.3, D - 3.2, pb + 1, 3.0, D + 1.4), radius: 0.1 });
}

// Steam over a pot or a bowl, leaning spinward as it rises (section 5's sum: 15 cm in three seconds, a hand's width in
// the first 0.9 m). Thin panes of pale glass, each a little further spinward (frame +x) than the one below.
export function steam(C, u, y, q, o) {
  const s = C.s, xz = C.xz(u, q), n = (o && o.n) || 4, lean = (o && o.lean) || 0.15, rise = (o && o.rise) || 0.9, op = (o && o.opacity) || 0.07;
  for (let i = 0; i < n; i++) {
    const h0 = rise * i / n, h1 = rise * (i + 1) / n, dx = lean * Math.pow((h0 + h1) / 2 / rise, 2), w = 0.06 + 0.05 * i;
    s.glass(xz[0] + dx - w, y + h0, xz[1], xz[0] + dx + w, y + h1, xz[1], { tint: '#f4f2ea', opacity: op * (1 - i / (n + 1)) });
    s.glass(xz[0] + dx, y + h0, xz[1] - w, xz[0] + dx, y + h1, xz[1] + w, { tint: '#f4f2ea', opacity: op * (1 - i / (n + 1)) });
  }
}

// ---------------------------------------------------------------------------------------------------------------
// A long table along u from ua to ub at q: boards of up to six metres, benches both sides, laid places.
// o: { top, bench, slate (a slate ledge down the middle), runner, runnerMat, pitch (a seat every 0.62 m in a silent
//      hall, 0.75 elsewhere), laid (share of places laid), mats: [colours], tags, cushions: [colours], props (slates
//      propped on the ledge every so often) }. Returns the seats: { p, q, a (in the lot's own p), u, side, spot }.
export async function longTable(C, ua, ub, q, o, tick) {
  const { g, s, r } = C, hd = 0.45, seats = [], top = o.top || SL.bark, leg = shadeHex(top, 0.78);
  for (let a = ua; a < ub - 0.01; a += 6) {
    const b = Math.min(ub, a + 6);
    g.mat('wood', top, { rough: -0.1 }); C.box(a + 0.004, 0.71, q - hd, b - 0.004, 0.75, q + hd, { bevel: 0.012 });
    g.mat('wood', leg);
    for (let u = a + 0.4; u < b - 0.2; u += 2.4) { for (const sg of [-1, 1]) C.box(u - 0.045, 0.04, q + sg * 0.3 - 0.04, u + 0.045, 0.71, q + sg * 0.3 + 0.04, { bevel: 0.008 }); C.box(u - 0.05, 0, q - 0.4, u + 0.05, 0.06, q + 0.4, { bevel: 0.01 }); }
    C.box(a + 0.4, 0.3, q - 0.025, b - 0.4, 0.36, q + 0.025);
    if (o.runner) { g.mat(o.runnerMat || 'weave', o.runner); C.box(a + 0.2, 0.75, q - 0.2, b - 0.2, 0.754, q + 0.2, { faces: 'Y' }); }
    if (o.slate) { g.mat('slate', SL.slate); C.box(a + 0.15, 0.75, q - 0.055, b - 0.15, 0.795, q + 0.055, { bevel: 0.006 }); g.mat('wood', SL.frame); for (const e of [-1, 1]) C.box(a + 0.15, 0.75, q + e * 0.055 - 0.008, b - 0.15, 0.8, q + e * 0.055 + 0.008); }
    s.flush({ tier: 's', cast: true });
  }
  C.solid(ua, 0.3, q - hd, ub, 0.75, q + hd, { surf: 'wood' });
  if (tick) await tick();
  const pitch = o.pitch || 0.75, mats = o.mats || [SL.oat, '#bdb6a0'];
  for (const sg of [-1, 1]) {
    const bq = q + sg * 0.78, a = sg < 0 ? 0 : Math.PI;
    const n = Math.max(1, Math.round((ub - ua) / 3)), len = (ub - ua) / n;
    for (let k = 0; k < n; k++) {
      const a0 = ua + k * len + 0.03, a1 = ua + (k + 1) * len - 0.03, um = (a0 + a1) / 2;
      const wood = shadeHex(o.bench || SL.bark, r.f(0.88, 1.08));
      g.mat('wood', wood, { rough: -0.05 }); C.box(a0, 0.41, bq - 0.16, a1, 0.45, bq + 0.16);
      g.mat('wood', shadeHex(wood, 0.75));
      for (const lp of [a0 + 0.15, a1 - 0.15].concat(a1 - a0 > 2.2 ? [um] : [])) C.box(lp - 0.03, 0, bq - 0.14, lp + 0.03, 0.41, bq + 0.14, { faces: 'xXzZ' });
      C.box(a0 + 0.15, 0.14, bq - 0.02, a1 - 0.15, 0.19, bq + 0.02, { faces: 'xXyYzZ' });
      if (o.cushions && r.chance(0.3)) { g.mat('felt', r.pick(o.cushions)); C.box(a0 + 0.05, 0.45, bq - 0.13, a1 - 0.05, 0.47, bq + 0.13, { bevel: 0.008 }); }
      s.flush({ tier: 's', cast: true });
      C.solid(a0, 0, bq - 0.16, a1, 0.45, bq + 0.16, { surf: 'wood' });
      if (tick && k % 4 === 3) await tick();
    }
    const ns = Math.floor((ub - ua - 0.15) / pitch), off = (ub - ua - ns * pitch) / 2 + pitch / 2;
    for (let i = 0; i < ns; i++) {
      const u = ua + off + i * pitch;
      if (tick && i % 10 === 9) await tick();
      // o.sitShare: the share of places that people may take (the player may sit at any of them)
      const spot = o.sitShare === undefined || r.next() < o.sitShare ? C.spot('sit', u, 0.45, bq, a, { tags: ['hall', 'eat', 'table'].concat(o.tags || []) }) : null;
      seats.push({ p: C.P(u), u, q: bq, a: C.A(a), side: sg, spot });
      if (r.next() < (o.laid === undefined ? 0.7 : o.laid)) {
        const gi = (i * 7 + (sg > 0 ? 3 : 0) + C.salt) % GLAZE.length;
        C.prop('lots-halls.place', u + r.f(-0.03, 0.03), 0.75, q + sg * 0.26, (sg < 0 ? Math.PI : 0) + r.f(-0.15, 0.15), { mat: mats[(gi + C.salt) % mats.length], glaze: GLAZE[gi], lid: LID[(gi + 1) % LID.length] }, { tint: [r.f(0.92, 1.04), r.f(0.92, 1.02), r.f(0.9, 1.0)] });
      }
      if (o.props && (i * 5 + (sg > 0 ? 2 : 0) + C.salt) % o.props === 0) C.prop('sloe.slate', u + 0.2, 0.795, q + sg * 0.07, sg < 0 ? 0 : Math.PI, { k: (i + C.salt) % 6, red: (i + C.salt) % 9 === 0 }, { noCollide: true });
    }
    if (tick) await tick();
  }
  return seats;
}

// Lights over the tables: warm tubes along each run (fittings are drawn by the builder). rows: [[ua, ub, q], ...]
export function tableLights(C, rows, o) {
  for (const tb of rows) {
    const n = Math.max(1, Math.ceil((tb[1] - tb[0]) / (o.seg || 21))), len = (tb[1] - tb[0]) / n;
    for (let i = 0; i < n; i++) C.light({ at: [tb[0] + i * len + 0.2, o.y || 1.95, tb[2]], to: [tb[0] + (i + 1) * len - 0.2, o.y || 1.95, tb[2]], type: 'tube', color: o.color, power: o.power || 3.4, range: o.range || 5.5, lamp: true, shadow: true, radius: 0.2, clip: C.clip });
  }
}

// Sitting at a table, standing up, the lid. o: { prompt(st) -> string, onSit(gm, st), onLid(gm, st, up), eye }
export function seating(C, seats, o) {
  const { L, s, lot } = C; let seated = null, lidUp = false;
  const isSeated = (gm) => !!(seated && gm.player && gm.player.seat && gm.player.seat.hall === lot.id);
  const free = (st) => !st.spot || (!st.spot.taken && !(st.spot.pp && st.spot.pp.blocked));
  const sitAt = (gm, st) => {
    const pl = gm.player; if (!pl || !pl.sit) return false;
    if (pl.seat) pl.stand();
    const c = L.P(st.p, st.q);
    pl.sit({ x: c[0], y: 0, z: c[1], yaw: L.yaw(st.a), eye: o.eye || 1.16, hall: lot.id });
    pl.yaw = L.pyaw(st.a); pl.pitch = -0.3;
    seated = st; lidUp = false;
    if (gm.audio) L.sfx(gm, 'clunk', st.p, 0.4, st.q, { vol: 0.12 });
    if (o.onSit) o.onSit(gm, st);
    return true;
  };
  const near = (gm) => {
    const pl = gm.player; if (!pl || pl.frame !== s.frame) return null;
    const ya = pl.yaw, tx = pl.pos.x + Math.sin(ya) * 0.9, tz = pl.pos.z - Math.cos(ya) * 0.9, lp = L.inv(tx, tz);
    let best = null, bd = 1.3; for (const st of seats) { const d = Math.hypot(st.p - lp[0], st.q - lp[1]); if (d < bd && free(st)) { bd = d; best = st; } } return best;
  };
  s.interact({ radius: 1.3, wide: true, enabled: (gm) => !isSeated(gm),
    prompt: (gm) => { const st = near(gm); return o.prompt && st ? o.prompt(st) : 'Sit at the table'; },
    pos: (gm) => { const st = near(gm); if (!st) return null; const c = L.P(st.p, st.q); return [c[0], 0.85, c[1]]; },
    onUse: (gm) => { const st = near(gm); if (st) sitAt(gm, st); } });
  s.interact({ radius: 1.1, priority: 0.8, prompt: 'Stand up', wide: true, enabled: isSeated,
    pos: (gm) => { if (!isSeated(gm)) return null; const pl = gm.player, c = L.P(seated.p, seated.q); return [c[0] + Math.sin(pl.yaw) * 0.7, 1.16, c[1] - Math.cos(pl.yaw) * 0.7]; },
    onUse: (gm) => { const st = seated; seated = null; lidUp = false; const pl = gm.player; if (!pl) return; pl.stand(); if (st) { const c = L.P(st.p - Math.sin(st.a) * 0.85, st.q - Math.cos(st.a) * 0.85); pl.place(s.frame, c[0], 0, c[1], L.pyaw(st.a), 0); } } });
  s.interact({ radius: 1.0, priority: 1.0, prompt: () => (lidUp ? 'Put the lid back' : 'Lift the lid'), enabled: isSeated,
    pos: () => { if (!seated) return null; const c = L.P(seated.p + Math.sin(seated.a) * 0.5, seated.q + Math.cos(seated.a) * 0.5); return [c[0], 0.82, c[1]]; },
    onUse: (gm) => { lidUp = !lidUp; if (gm.audio) L.sfx(gm, lidUp ? 'lid-up' : 'lid-down', seated.p, 0.8, seated.q, { vol: 0.4 }); if (o.onLid) o.onLid(gm, seated, lidUp); } });
  // the seat a guest is given: free, nearest the pass on the pass's side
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

// Walkways: aisles along u at each q of `aisles`, joined across at lo, hi and every gap; into every bay from the court;
// up to the pass and the kitchen door from the last aisle.
export function walkways(C, aisles, lo, hi, gaps) {
  const qa = aisles[0], qb = aisles[aisles.length - 1], mids = C.bays.map((b) => b.um);
  for (const q of aisles) {
    const taps = [lo, hi].concat(gaps); if (q === qa) for (const m of mids) taps.push(m); if (q === qb) { taps.push(C.pc); if (C.door !== null) taps.push(C.door); }
    const a0 = q === qa ? Math.min(lo, ...mids) : lo, a1 = q === qa ? Math.max(hi, ...mids) : hi;
    const pts = taps.concat([a0, a1]).filter((u) => u >= a0 - 0.01 && u <= a1 + 0.01).sort((x, y) => x - y), out = [];
    for (const u of pts) { if (out.length && u - out[out.length - 1] < 0.8) continue; if (out.length) { const last = out[out.length - 1], n = Math.floor((u - last) / 3.2); for (let i = 1; i <= n; i++) out.push(last + (u - last) * i / (n + 1)); } out.push(u); }
    C.path(out.map((u) => [u, q]), { width: 1.2 });
  }
  for (const u of [lo, hi].concat(gaps)) C.path(aisles.map((q) => [u, q]), { width: 1.1 });
  for (const m of mids) C.path([[m, -0.8], [m, 0.9], [m, qa]], { width: 1.4 });
  if (C.k) { C.path([[C.pc, qb], [C.pc, C.D - 1.2]], { width: 1.2 }); C.path([[C.door, qb], [C.door, C.D - 0.2]], { width: 1.1 }); }
}

// A zone over part of the hall (u0 to u1): o: { id, place, name, sub, bed, reverb, env, sound }
export function zone(C, u0, u1, o) {
  const b = C.L.B(Math.min(C.P(u0), C.P(u1)), 0, Math.max(C.P(u0), C.P(u1)), C.D);
  return C.s.zoneBox({ id: C.lot.id + (o.id ? ':' + o.id : ''), place: o.place, box: [b[0], -0.5, b[1], b[2], FH, b[3]], name: o.name || C.info.hall, sub: o.sub, ambience: o.bed || 'hall', reverb: o.reverb || 'felt', cell: C.info.key, env: o.env, sound: o.sound });
}

// Sounds scattered at a point while the player is near: o: { names, every: [lo, hi] seconds, vol, near, at: () => [u, y, q] }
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
// Felt hung on a long wall above the dado, in panels between battens, skipping what stands there. q: the wall's
// inner face (T for the front, D - T for the back); busy: [[u0, u1], ...]; o: { cols, y0, y1, batten }
export function feltPanels(C, q, busy, o) {
  const { g, s } = C, sg = q < C.D / 2 ? 1 : -1, y0 = o.y0 || 1.25, y1 = o.y1 || 2.85, free = [];
  const b = busy.slice().sort((x, y) => x[0] - y[0]); let a = 0.5;
  for (const x of b) { if (x[0] > a + 1.2) free.push([a, x[0]]); a = Math.max(a, x[1]); }
  if (C.W - 0.5 > a + 1.2) free.push([a, C.W - 0.5]);
  let i = C.salt;
  for (const fr of free) {
    const n = Math.max(1, Math.round((fr[1] - fr[0]) / 1.6)), w = (fr[1] - fr[0]) / n;
    for (let k = 0; k < n; k++, i++) { g.mat('felt', o.cols[i % o.cols.length]); C.box(fr[0] + k * w + 0.05, y0, q, fr[0] + (k + 1) * w - 0.05, y1, q + sg * 0.035); }
    s.flush({ tier: 's' });
    g.mat('wood', o.batten || SL.yew); for (let k = 0; k <= n; k++) C.box(fr[0] + k * w - 0.04, y0 - 0.05, q, fr[0] + k * w + 0.04, y1 + 0.05, q + sg * 0.05);
    C.box(fr[0] - 0.04, y1 + 0.03, q, fr[1] + 0.04, y1 + 0.09, q + sg * 0.06);
    s.flush({ tier: 's' });
  }
}
function trisOf(s) { let n = 0; for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }
// what a centre cost, for ?citylog=1 (as Chervil's halls log theirs)
export function startLog(C) { C.log = !!(C.game.params && C.game.params.citylog); C.T0 = performance.now(); C.tris0 = C.log ? trisOf(C.s) : 0; C.lights0 = C.s.lights.length; C.busy = 0; C.mark = C.T0;
  C.laps = []; C.lapB = 0; C.lap = (name) => { const n = performance.now(), b = C.busy + (n - C.mark); C.laps.push(name + ' ' + (b - C.lapB).toFixed(0)); C.lapB = b; };
  C.tk = (tick) => async () => { const n = performance.now(); C.busy += n - C.mark; await tick(); C.mark = performance.now(); }; }
// a court middle's own numbers with ?citylog=1: const done = middleLog(s, c, 'grove'); ... done();
export function middleLog(s, c, name) { const on = !!(c.game && c.game.params && c.game.params.citylog), t0 = performance.now(), n0 = on ? trisOf(s) : 0, l0 = s.lights.length;
  return () => { if (on) console.log('[sloe-middle] ' + c.info.key + ' ' + name + ' ' + (c.info.region ? c.info.region.id : '-') + ': ' + Math.round(trisOf(s) - n0) + ' tris, ' + (s.lights.length - l0) + ' lights, ' + (performance.now() - t0).toFixed(1) + ' ms'); }; }
export function endLog(C, name, extra) { C.busy += performance.now() - C.mark; if (C.log) console.log('[sloe-centre] ' + C.lot.id + ' ' + name + ' ' + C.rid + ' W ' + C.W.toFixed(1) + ': ' + Math.round(trisOf(C.s) - C.tris0) + ' tris, ' + (C.s.lights.length - C.lights0) + ' lights, ' + C.busy.toFixed(1) + ' ms work' + (extra ? ', ' + extra : '') + (C.laps.length ? ' [' + C.laps.join(', ') + ']' : '')); }

// The block's board by the way in: the cook, the rota, two of what the region posts, the petition as the day has it.
// o: { u, q, face: [du, dq], palette, title }
export function blockBoard(C, o) {
  const info = C.info, r = new Rng(info.seed ^ 0x5b0a7d), G = GIVEN.length ? GIVEN : ['Aino', 'Bjorn', 'Carys'];
  const rota = [G[r.i(0, G.length - 1)], G[r.i(0, G.length - 1)], G[r.i(0, G.length - 1)]];
  const posted = (info.region && info.region.names && info.region.names.NOTICES) || [];
  const n1 = posted.length ? posted[r.i(0, posted.length - 1)] : null, n2 = posted.length ? posted[(posted.indexOf(n1) + 1 + r.i(0, posted.length - 2)) % posted.length] : null;
  C.sign({ kind: 'board', title: o.title || info.name, lines: ['cook|' + info.cook, 'noon|' + rota[0] + ', ' + rota[1], 'the pots|' + rota[2], 'talking ride|' + petitionShort(C)], palette: o.palette || [SL.slate, SL.chalk, SL.lichen] }, o.u, 1.62, o.q, o.face, { w: 1.1, h: 0.78 });
  C.interact({ u: o.u + o.face[0] * 0.6, q: o.q + o.face[1] * 0.6, y: 1.5, radius: 1.5, prompt: 'Read the block board', onUse: (gm) => say(gm, info.name, [
    info.hall + '. Cook: ' + info.cook + '. At noon, ' + rota[0] + ' and ' + rota[1] + '; ' + rota[2] + ' does the pots, and has chalked a small pot beside the name.',
  ].concat(n1 ? [n1[0].toUpperCase() + ': ' + n1.slice(1).join(' ').toUpperCase()] : []).concat(n2 && n2 !== n1 ? [n2[0].toUpperCase() + ': ' + n2.slice(1).join(' ').toUpperCase()] : []).concat([petition(C), info.pride])) });
  C.spot('stand', o.u + o.face[0] * 0.9, 0, o.q + o.face[1] * 0.9, Math.atan2(-o.face[0], -o.face[1]), { tags: ['read', 'board', 'hall'] });
}
// the talking ride's petition, by the day of the visit (section 1: closes on Saturday at noon; guests may not sign)
export function petition(C) {
  const d = C.day, h = C.hr;
  if (d === 'Thursday') return 'TALKING RIDE · FOR 8,402,118 · AGAINST 8,377,640 · NEEDED 8,500,000 · CLOSES SATURDAY NOON. Under it: GUESTS MAY READ. GUESTS MAY NOT SIGN.';
  if (d === 'Friday') return 'TALKING RIDE · FOR 8,451,906 · AGAINST 8,410,233 · NEEDED 8,500,000 · CLOSES TOMORROW NOON. Somebody has chalked a small arrow beside the FOR, and somebody else one beside the AGAINST.';
  if (d === 'Saturday' && h < 12) return 'TALKING RIDE · CLOSES AT NOON TODAY · THE LAST FIGURES WILL BE CHALKED AT THE LONG SLATE AT THREE.';
  return 'TALKING RIDE · CLOSED · THE LAST FIGURES ARE ON THE LONG SLATE. Under it, in two hands: WE WERE FAIR. / WE WERE.';
}
function petitionShort(C) { return C.day === 'Thursday' || C.day === 'Friday' ? 'closes Sat noon' : C.day === 'Saturday' && C.hr < 12 ? 'closes at noon' : 'closed'; }
export const mixHex = mixHex0;
