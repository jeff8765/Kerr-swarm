// Carillon's centres: the shared shell and parts of a facing hall, an arc hall and a lending hall (content/drums/
// carillon.md, section 5). Local coordinates come from Chervil's halls kit: p along the front, q inward (q = 0 the court
// side, q = D the inner wall, the kitchen box beyond it). u is the distance from the court end, so a layout reads the
// same for a footprint mirrored either way (u2p gives p). A local angle a faces (sin a, cos a) in (p, q): 0 faces the
// inner wall, PI faces the court; C.aU faces down the room, away from the court end.
// A side of the hall is 0 (the court side) or 1 (the inner wall); its stalls face the middle.
import { local, pickBy, fill } from '../../places/lots_halls_kit.js';
import { kitchen } from '../../places/lots_halls_kitchen.js';
import { PALETTES } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { defineProp } from '../../world/props.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { LOOK } from '../../world/look.js';

export const T = 0.2, FH = 3.4, CH = 3.3;
// the drum's own materials, the same in every quarter (section 2): bronze, felt, paper, cream
export const CA = { bronze: '#b07a3e', umber: '#6e5a48', cream: '#e8dfcb', charcoal: '#3a393f', oatmeal: '#bcb2a1', plum: '#4a2b4e', violet: '#8e7ac6',
  indigo: '#2f3b68', primrose: '#e2ce6d', slate: '#50627a', pewter: '#9ba2a7', rose: '#c79891', gold: '#e0ac6c', ink: '#2b1838', glove: '#f4f1ea', board: '#2a2c30' };
// a side's stalls, as distances from its wall line: the rail, the back tier (a step up) and the front tier
export const ST = { rail: 0.15, bBench: 1.05, bTable: [1.45, 2.15], lip: 2.45, step: 0.45, fBench: 3.15, fTable: [3.55, 4.25], depth: 4.4 };
export const GLZ = ['#e8dfcb', '#bcb2a1', '#9ba2a7', '#d8ccb4', '#c79891', '#e0ac6c'];

// Everything a centre builder needs to know about its lot, with the region's palette and the clock read now.
export function centre(s, lot, plan, game) {
  const L = local(s, lot), W = L.W, D = L.D, info = plan.info, r = new Rng(lot.seed);
  const cs = lot.courtSpan || [L.o.a0, L.o.a0 + Math.min(20, W)];
  const ca = L.o.alongX ? [cs[0] - lot.x0, cs[1] - lot.x0] : [cs[0] - lot.z0, cs[1] - lot.z0];
  const c0 = Math.max(0, Math.min(ca[0], ca[1])), c1 = Math.min(W, Math.max(ca[0], ca[1]));
  const courtLo = (c0 + c1) / 2 < W / 2, dir = courtLo ? 1 : -1;
  const u2p = (u) => (courtLo ? u : W - u), p2u = (p) => (courtLo ? p : W - p);
  const pal = PALETTES[info.style % PALETTES.length];
  const rid = info.regionId || (info.region && info.region.id) || (LOOK.region && LOOK.region.id) || 'lending';
  const ck = game && game.clock, hr = ck ? ck.hours : 13, day = ck ? ck.day : 1, dayName = ck && ck.dayName ? ck.dayName() : 'Wednesday';
  // the kitchen box behind the inner wall, in local p
  let k = null;
  if (lot.kitchen) {
    const a = L.inv(lot.kitchen.x0, lot.kitchen.z0), b = L.inv(lot.kitchen.x1, lot.kitchen.z1);
    k = { p0: Math.max(0, Math.min(a[0], b[0])), p1: Math.min(W, Math.max(a[0], b[0])), q0: D, q1: Math.max(a[1], b[1]) };
    if (k.p1 - k.p0 < 10 || k.q1 - k.q0 < 4) k = null;
  }
  const C = { s, lot, plan, game, info, L, g: s.g, r, W, D, c0, c1, courtLo, dir, u2p, p2u, uOpen: p2u(courtLo ? c1 : c0), aU: dir * Math.PI / 2,
    pal, rid, hr, day, dayName, k, salt: lot.seed % 97, clip: L.clip(0, -0.3, 0, W, CH + 0.1, D, 0.05), lights: 0, seats: [] };
  C.light = (u, y, q, o) => { C.lights++; const oo = Object.assign({ clip: C.clip, lamp: true }, o, { at: [u2p(u), y, q] }); if (o && o.to) oo.to = [u2p(o.to[0]), o.to[1], o.to[2]]; if (o && o.K) oo.color = warm(o.K); return L.light(oo); };
  C.prop = (name, u, y, q, a, p, opt) => L.prop(name, u2p(u), y, q, a, p, opt);
  C.spot = (type, u, y, q, a, opt) => L.spot(type, u2p(u), y, q, a, opt);
  C.box = (u0, y0, q0, u1, y1, q1, opt) => L.box(u2p(u0), y0, q0, u2p(u1), y1, q1, opt);
  C.solid = (u0, y0, q0, u1, y1, q1) => L.solid(u2p(u0), y0, q0, u2p(u1), y1, q1);
  C.block = (u0, y0, q0, u1, y1, q1, mat, tint, o) => L.block(u2p(u0), y0, q0, u2p(u1), y1, q1, mat, tint, o);
  C.floor = (u0, q0, u1, q1, y, mat, tint) => L.floor(Math.min(u2p(u0), u2p(u1)), q0, Math.max(u2p(u0), u2p(u1)), q1, y, mat, tint);
  C.interact = (o) => { const oo = Object.assign({}, o, { p: u2p(o.u) }); delete oo.u; return L.interact(oo); };
  C.sign = (spec, u, y, q, dq, opt) => L.sign(spec, u2p(u), y, q, [0, dq], opt);
  C.signU = (spec, u, y, q, du, opt) => L.sign(spec, u2p(u), y, q, [du * dir, 0], opt);
  C.path = (pts, opt) => L.path(pts.map((v) => [u2p(v[0]), v[1]]), opt);
  C.sfx = (gm, name, u, y, q, o) => L.sfx(gm, name, u2p(u), y, q, o);
  C.loop = (name, u, y, q, o) => L.loop(name, u2p(u), y, q, o);
  C.tube = (pts, rad, o) => L.tube(pts.map((v) => [u2p(v[0]), v[1], v[2]]), rad, o);
  C.cyl = (u, y, q, rad, h, o) => L.cyl(u2p(u), y, q, rad, h, o);
  C.lathe = (u, q, prof, o) => L.lathe(u2p(u), q, prof, o);
  C.sheet = (a, b, c, d, o) => L.sheet([u2p(a[0]), a[1], a[2]], [u2p(b[0]), b[1], b[2]], [u2p(c[0]), c[1], c[2]], [u2p(d[0]), d[1], d[2]], o);
  C.pt = (u, y, q) => L.pt(u2p(u), y, q);
  C.where = (gm) => { const w = L.where(gm); return w ? [p2u(w[0]), w[1]] : null; };
  C.pick = (salt, list) => pickBy(lot.seed, salt, list);
  C.given = (salt) => pickBy(lot.seed, salt, GIVEN);
  C.person = (salt) => pickBy(lot.seed, salt, GIVEN) + ' ' + pickBy(lot.seed, salt + 1, FAMILY);
  C.q = (side, dq) => (side ? D - T - dq : T + dq);                 // a distance from a side's wall line, as q
  C.face = (side) => (side ? Math.PI : 0);                           // a diner on that side faces the middle
  const Dish = info.dish[0].charAt(0).toUpperCase() + info.dish[0].slice(1);
  C.V = { first: info.cook.split(' ')[0], cook: info.cook, block: info.name, hall: info.hall, dish: info.dish[0], Dish, line: info.dish[1], deck: info.d0 };
  C.F = (line, more) => fill(line, more ? Object.assign({}, C.V, more) : C.V);
  return C;
}

// Sounds placed in the lot: a pitched bell stroke and a held reed (the pitch pipe), at a local point.
export function bellAt(gm, C, u, y, q, note, o) {
  if (!gm || !gm.audio || !gm.audio.bell || !gm.toListener) return;
  const c = C.L.P(C.u2p(u), q), f = C.s.frame;
  gm.audio.bell(note, Object.assign({ pos: () => gm.toListener(f, c[0], y, c[1]), size: 'hand', vol: 0.8, radius: 6 }, o));
}
export function pipeAt(gm, C, u, y, q, note, o) {
  if (!gm || !gm.audio || !gm.audio.horn || !gm.toListener) return;
  const c = C.L.P(C.u2p(u), q), f = C.s.frame;
  gm.audio.horn(note, Object.assign({ pos: () => gm.toListener(f, c[0], y, c[1]), kind: 'reed', length: 1.4, vol: 0.5, radius: 4 }, o));
}

// The shell: floor, a felt ceiling with battens, walls to the street's band, the court side open in bays between
// posts, a bronze band and the name over the middle bay. o: { floor: [mat, tint], wall, dado, ceil, back: [[u0, u1, h]],
// sub, band, rail: true (a waist-high rail inside the bays, with gaps at o.gaps: [u]) } -> { mids (u), bays: [[u0, u1]] }
export function shell(C, o) {
  const { L, g, s, W, D, c0, c1, pal } = C;
  const wall = o.wall || pal.wall, dado = o.dado || { h: 1.1, mat: 'wood', tint: CA.umber }, ceil = o.ceil || CA.oatmeal;
  L.floor(0, 0, W, D, 0, (o.floor || pal.floor)[0], (o.floor || pal.floor)[1]);
  L.ceiling(0, 0, W, D, CH, 'felt', ceil);
  const n = Math.max(2, Math.round((c1 - c0 - 0.6) / 3.8)), bw = (c1 - c0 - 0.6) / n, ops = [], bays = [];
  for (let i = 0; i < n; i++) { const at = c0 + 0.3 + i * bw + 0.24; ops.push({ at, w: bw - 0.48, h: 2.7 }); bays.push([C.p2u(at), C.p2u(at + bw - 0.48)].sort((a, b) => a - b)); }
  L.wallP(T / 2, 0, W, 0, FH, { t: T, mat: 'plaster', tint: wall, dado, openings: ops, outer: { mat: 'plaster', tint: mixHex(wall, '#ffffff', 0.1) } });
  const back = (o.back || []).map((b) => { const pa = Math.min(C.u2p(b[0]), C.u2p(b[1])); return { at: pa, w: Math.abs(b[1] - b[0]), h: b[2] || 2.2 }; });
  L.wallP(D - T / 2, 0, W, 0, FH, { t: T, mat: 'plaster', tint: wall, dado, openings: back });
  for (const p of [T / 2, W - T / 2]) L.wallQ(p, T, D - T, 0, FH, { t: T, mat: 'plaster', tint: wall, dado });
  // posts faced in the frame colour, bronze heads, a stone threshold in every bay
  g.mat('paint', pal.frame);
  for (const op of ops) { L.box(op.at - 0.07, 0, -0.03, op.at, 2.76, 0.03); L.box(op.at + op.w, 0, -0.03, op.at + op.w + 0.07, 2.76, 0.03); }
  s.flush({ tier: 's' });
  g.mat('cast', LOOK.street.brass || CA.bronze, { rough: -0.2 }); for (const op of ops) L.box(op.at - 0.07, 2.7, -0.04, op.at + op.w + 0.07, 2.76, 0.04);
  g.mat('stone', shadeHex(wall, 0.7)); for (const op of ops) L.box(op.at, 0, -0.02, op.at + op.w, 0.012, T + 0.02, { faces: 'Y' });
  g.mat('paint', o.band || pal.dado); L.box(c0 + 0.2, 2.88, -0.035, c1 - 0.2, 3.02, -0.005, { faces: 'zY' });
  s.flush({ tier: 's' });
  // battens across the felt every 3.5 m, and felt baffles hung between them, a duct along the inner wall
  g.mat('wood', shadeHex(CA.umber, 1.1)); for (let p = 1.75; p < W - 0.5; p += 3.5) L.box(p - 0.06, CH - 0.16, T, p + 0.06, CH, D - T, { faces: 'xXy' });
  s.flush({ tier: 's' });
  g.mat('felt', o.baffle || shadeHex(ceil, 0.82));
  for (let p = 3.5; p < W - 1; p += 7) L.box(p - 0.03, CH - 0.62, 2.2, p + 0.03, CH - 0.16, D - 2.2, { faces: 'xXy' });
  s.flush({ tier: 's' });
  // the waist-high rail inside the court bays: the court-side stalls sit with their backs to it
  if (o.rail) {
    const gaps = o.gaps || [];
    g.mat('cast', LOOK.street.brass || CA.bronze, { rough: -0.15 });
    for (const b of bays) {
      let a = b[0] + 0.05; const segs = [];
      for (const gu of gaps.filter((x) => x > b[0] && x < b[1]).sort((x, y) => x - y)) { segs.push([a, gu - 0.8]); a = gu + 0.8; }
      segs.push([a, b[1] - 0.05]);
      for (const sg of segs) {
        if (sg[1] - sg[0] < 0.3) continue;
        C.tube([[sg[0], 1.0, T + 0.08], [sg[1], 1.0, T + 0.08]], 0.025, { segs: 6 });
        for (let u = sg[0]; u <= sg[1] + 0.01; u += Math.max(0.6, (sg[1] - sg[0]) / Math.max(1, Math.round((sg[1] - sg[0]) / 1.2)))) C.tube([[u, 0, T + 0.08], [u, 1.0, T + 0.08]], 0.015, { segs: 5 });
        C.solid(sg[0], 0, T + 0.02, sg[1], 1.0, T + 0.14);
      }
    }
    s.flush({ tier: 's', cast: true });
  }
  // the name over the middle bay, on the court side
  const pm = ops[Math.floor(ops.length / 2)];
  L.sign({ kind: 'fascia', text: C.info.hall.toUpperCase(), sub: o.sub || 'two sides that face, and a lid for every seat', palette: pal.sign }, pm.at + pm.w / 2, 3.0, -0.045, [0, -1], { w: Math.min(3.6, bw), h: 0.26, glow: 0.6 });
  // the court's light coming in through the bays
  C.lights++; L.light({ at: [c0 + 0.8, 2.6, 0.9], to: [c1 - 0.8, 2.6, 0.9], type: 'tube', color: '#f4efe4', power: 2.0, range: 6.5, lamp: true, radius: 0.8, clip: C.clip });
  L.ambient(c0, 0, 0, c1, 3.0, 5, { sky: '#f2ecdf', ground: '#a89880', power: 0.2, lamp: true, soft: 2.2 });
  return { bays, mids: bays.map((b) => (b[0] + b[1]) / 2) };
}

// Where the pass goes (the middle of the kitchen box) and the kitchen door: in u, for the shell's back openings.
export function passPlan(C, PW) {
  const k = C.k; if (!k) return null;
  const kc = (k.p0 + k.p1) / 2, doorP = C.courtLo ? k.p1 - T - 1.0 : k.p0 + T + 1.0, pcP = kc - C.dir * 1.0;
  const P = { PW, pcP, passP: [pcP - PW / 2, pcP + PW / 2], doorP, pc: C.p2u(pcP), door: C.p2u(doorP) };
  P.pass = [P.pc - PW / 2, P.pc + PW / 2];
  P.back = [[P.pass[0], P.pass[1], 2.3], [P.door - 0.6, P.door + 0.6, 2.15]];
  return P;
}
// The pass straddling the inner wall, with Chervil's kitchen behind it dressed in the region's enamel and tile.
export async function passAndKitchen(C, P, o, tick) {
  const { L, g, s, D } = C, [pa, pb] = [Math.min(P.passP[0], P.passP[1]), Math.max(P.passP[0], P.passP[1])];
  g.mat('wood', o.body || CA.umber); L.box(pa, 0, D - 0.55, pb, 0.9, D - T, { aoBottom: 0.6 });
  g.mat('wood', shadeHex(o.body || CA.umber, 1.3)); for (let p = pa + 0.15; p < pb - 0.6; p += 0.85) L.box(p, 0.16, D - 0.565, p + 0.7, 0.78, D - 0.55);
  g.mat('paint', o.enamel || CA.plum); L.box(pa, 0.1, D - T, pb, 0.9, D + 0.45);
  g.mat('brushed', CA.pewter, { rough: 0.3 }); L.box(pa - 0.02, 0.9, D - 0.6, pb + 0.02, 0.94, D + 0.47, { bevel: 0.006 });
  g.mat('cast', CA.bronze, { rough: -0.2 }); L.box(pa, 0.92, D - 0.62, pb, 0.945, D - 0.58, { bevel: 0.004 });
  g.mat('brushed', '#3a3632'); L.box(pa + 0.05, 2.18, D - 0.45, pb - 0.05, 2.3, D - 0.02);
  g.mat('diffuser', '#ffc890', { emissive: 4, lamp: true }); for (let p = pa + 0.6; p < pb - 0.3; p += 1.2) L.box(p - 0.2, 2.17, D - 0.35, p + 0.2, 2.18, D - 0.15, { faces: 'y' });
  s.flush({ tier: 's', cast: true });
  L.solid(pa, 0, D - 0.6, pb, 0.94, D + 0.47);
  // lidded bowls waiting on the pass, every lid a different glaze
  for (let p = pa + 0.3, i = C.salt; p < pb - 0.2; p += 0.34, i++) if (i % 4 !== 1) L.prop('lots-halls.bowl', p, 0.94, D - 0.3 + (i % 2) * 0.12, i, { glaze: CA.cream, lid: GLZ[i % GLZ.length] });
  C.lights++; L.light({ at: [pa + 0.4, 2.1, D - 0.25], to: [pb - 0.4, 2.1, D - 0.25], type: 'tube', color: warm(2600), power: 3.2, range: 4.2, lamp: true, clip: L.clip(pa - 1, -0.3, D - 3.2, pb + 1, 3.0, D + 1.4), radius: 0.1 });
  g.mat('wood', o.body || CA.umber); for (const e of [P.doorP - 0.72, P.doorP + 0.6]) L.box(e, 0, D - T - 0.04, e + 0.12, 2.25, D - T); L.box(P.doorP - 0.72, 2.15, D - T - 0.05, P.doorP + 0.72, 2.3, D - T); s.flush({ tier: 's' });
  if (tick) await tick();
  const KC = { L, g, s, r: C.r, K: { enamel: o.enamel || CA.plum, ktile: o.tile || CA.cream, kdado: o.kdado || CA.umber, kfloor: o.kfloor || CA.slate }, k: C.k, t: T, door: P.doorP, pass: [pa, pb], pc: P.pcP, info: C.info, lot: C.lot, salt: C.salt };
  C.lights += 2;
  const kr = await kitchen(KC, tick);
  C.spot('counter', P.pc, 0, D + 0.8, Math.PI, { tags: ['hall', 'cook', 'pass'] });
  C.spot('work', P.pc - 2.2, 0, D - 1.15, 0, { tags: ['hall', 'serve'] });
  for (let j = 0; j < 3; j++) C.spot('queue', P.pc + 0.9 - j * 0.9, 0, D - 2.0 - (j % 2) * 0.15, 0, { tags: ['hall', 'pass'] });
  return kr;
}

// One run of a side's stalls from u0 to u1. Tier 0 is the back tier on its step, the bench to the rail; tier 1 the front
// tier on the floor. A seat every 0.62 m facing the middle, a laid place at some. o: { tiers: [0, 1], wood, top, cushion,
// screens: n (a felt screen every n seats: the felt quarters' bays of twelve), screen: [three felt colours], set (0..1),
// tags } -> the seats [{ u, q, a, y, side, tier, spot }]
export async function stallRun(C, side, u0, u1, o, tick) {
  const { g, s } = C, q = (dq) => C.q(side, dq), a = C.face(side), out = [], wood = o.wood || CA.umber, top = o.top || shadeHex(wood, 1.3);
  const tiers = o.tiers || [0, 1], n = Math.max(1, Math.floor((u1 - u0 - 0.1) / 0.62)), du = (u1 - u0) / n;
  if (tiers.indexOf(0) >= 0) {
    g.mat('wood', shadeHex(wood, 0.78)); C.box(u0, 0, q(0.18), u1, ST.step, q(ST.lip), { aoBottom: 0.7 });
    g.mat('cast', CA.bronze, { rough: -0.2 }); C.box(u0, ST.step - 0.03, q(ST.lip - 0.04), u1, ST.step + 0.004, q(ST.lip + 0.004));
    s.flush({ tier: 's', cast: true }); C.solid(u0, 0, q(0.18), u1, ST.step, q(ST.lip));
    for (const ue of [u0 - 0.38, u1 + 0.02]) { if (ue < T + 0.1 || ue + 0.36 > C.W - T - 0.1) continue; C.block(ue, 0, q(ST.lip - 1.1), ue + 0.36, 0.22, q(ST.lip - 0.15), 'wood', shadeHex(wood, 0.9), { bevel: 0.01 }); }
  }
  for (const t of tiers) {
    const base = t === 0 ? ST.step : 0, bq = t === 0 ? ST.bBench : ST.fBench, tq = t === 0 ? ST.bTable : ST.fTable;
    // the bench: a slab, a skirt to the floor, a felt pad the length of the run
    g.mat('wood', wood); C.box(u0, base + 0.41, q(bq - 0.2), u1, base + 0.45, q(bq + 0.2), { bevel: 0.01 });
    g.mat('wood', shadeHex(wood, 0.72)); C.box(u0, base, q(bq - 0.14), u1, base + 0.41, q(bq - 0.1));
    if (o.cushion) { g.mat('felt', o.cushion); C.box(u0 + 0.05, base + 0.45, q(bq - 0.18), u1 - 0.05, base + 0.47, q(bq + 0.16)); }
    s.flush({ tier: 's', cast: true }); C.solid(u0, base, q(bq - 0.2), u1, base + 0.45, q(bq + 0.2));
    // the narrow table, 0.7 m, with a panel on the middle side and posts
    g.mat('wood', top, { rough: -0.1 }); C.box(u0, base + 0.72, q(tq[0]), u1, base + 0.76, q(tq[1]), { bevel: 0.01 });
    g.mat('wood', shadeHex(wood, 0.85)); C.box(u0, base + 0.12, q(tq[1] - 0.06), u1, base + 0.72, q(tq[1] - 0.03));
    for (let u = u0 + 0.12; u < u1; u += Math.max(1.2, (u1 - u0 - 0.24) / Math.max(1, Math.round((u1 - u0) / 2.4)))) C.box(u - 0.04, base, q(tq[0] + 0.12), u + 0.04, base + 0.72, q(tq[1] - 0.06));
    s.flush({ tier: 's', cast: true }); C.solid(u0, base, q(tq[0]), u1, base + 0.76, q(tq[1]));
    for (let i = 0; i < n; i++) {
      const u = u0 + (i + 0.5) * du;
      const spot = C.spot('sit', u, base + 0.45, q(bq), a, { tags: o.tags || ['hall', 'eat', 'table'] });
      out.push({ u, q: q(bq), a, y: base, side, tier: t, spot });
      if (i % 6 === 3) C.prop('lots-halls.jug', u + 0.31, base + 0.76, q((tq[0] + tq[1]) / 2 + 0.12), 0, { glaze: GLZ[(i + C.salt) % GLZ.length] });
      if (((i * 7 + C.salt + t * 3) % 10) / 10 < (o.set === undefined ? 0.5 : o.set)) C.prop('lots-halls.place', u, base + 0.76, q(bq + 0.62), a + Math.PI, { mat: o.mat || CA.oatmeal, glaze: CA.cream, lid: GLZ[(i + t + C.salt) % GLZ.length] });
    }
    if (tick) await tick();
  }
  // felt screens hung three layers deep, shoulder high, every o.screens seats: bays of twelve across both tiers
  if (o.screens) {
    const cols = o.screen || [CA.charcoal, CA.oatmeal, CA.charcoal];
    for (let i = o.screens; i < n; i += o.screens) {
      const u = u0 + i * du;
      for (let l = 0; l < 3; l++) {
        g.mat('felt', cols[l % cols.length]); const d = (l - 1) * 0.045;
        if (tiers.indexOf(0) >= 0) C.box(u + d - 0.018, ST.step, q(0.25), u + d + 0.018, ST.step + 1.5 - l * 0.04, q(ST.lip - 0.05));
        if (tiers.indexOf(1) >= 0) C.box(u + d - 0.018, 0.05, q(ST.lip + 0.05), u + d + 0.018, 1.45 - l * 0.04, q(ST.fTable[1] - 0.1));
      }
      g.mat('cast', CA.bronze); C.box(u - 0.09, 1.95, q(0.25), u + 0.09, 1.97, q(ST.lip - 0.05)); C.box(u - 0.09, 1.45, q(ST.lip + 0.05), u + 0.09, 1.47, q(ST.fTable[1] - 0.1));
      s.flush({ tier: 's', cast: true });
    }
  }
  C.seats.push(...out);
  return out;
}

// The lid wall on the near end wall: numbered lids on pegs, the missing ones gaps. -> { pegs, home }
export function lidWall(C, o) {
  const { g, s, D } = C, uw = T + 0.005, q0 = o.q0 || 1.1, q1 = o.q1 || D - 1.1, rows = o.rows || 9, step = 0.26;
  const cols = Math.floor((q1 - q0) / step), pegs = rows * cols, missing = new Set();
  const nMiss = o.missing === undefined ? (C.salt % 19) : o.missing;
  for (let k = 0; k < nMiss; k++) missing.add((C.lot.seed >>> (k % 24)) * (k + 3) % pegs);
  g.mat('wood', o.board || shadeHex(CA.umber, 0.9)); C.box(uw, 0.7, q0 - 0.25, uw + 0.03, 0.85 + rows * 0.25, q1 + 0.25); s.flush({ tier: 's' });
  g.mat('cast', CA.bronze, { rough: -0.2 });
  for (let rI = 0; rI < rows; rI++) for (let c = 0; c < cols; c++) { const y = 0.85 + rI * 0.25, qq = q0 + (c + 0.5) * step; C.box(uw + 0.03, y + 0.07, qq - 0.006, uw + 0.07, y + 0.085, qq + 0.006); }
  s.flush({ tier: 'd' });
  for (let gl = 0; gl < GLZ.length; gl++) {
    g.mat('glaze', GLZ[gl], { rough: -0.15 });
    for (let rI = 0; rI < rows; rI++) for (let c = 0; c < cols; c++) {
      const i = rI * cols + c; if (missing.has(i) || (i * 7 + C.salt) % GLZ.length !== gl) continue;
      const y = 0.85 + rI * 0.25, qq = q0 + (c + 0.5) * step;
      C.L.ball(C.u2p(uw + 0.06), y, qq, 0.03, 0.095, 0.095, { segs: 6, rings: 2 });
    }
    s.flush({ tier: 'd' });
  }
  // every tenth peg's number painted on the board
  g.mat('paint', CA.cream); for (let c = 0; c < cols; c += 10) { const qq = q0 + (c + 0.5) * step; C.box(uw + 0.031, 0.74, qq - 0.05, uw + 0.034, 0.8, qq + 0.05, { faces: 'xX' }); } s.flush({ tier: 'd' });
  return { pegs, home: pegs - missing.size, missing: [...missing].slice(0, 4).map((i) => i + 1) };
}

// An answer slate on an easel, facing down the middle (du = +1 faces away from the court end). With `text` it carries a
// chalked pair as a sign; without, chalk marks only (the atlas keeps three signs a lot besides the fascia).
export function slate(C, u, q, du, pair, text) {
  const { g, s } = C, uf = u + du * 0.02;
  g.mat('wood', CA.umber);
  for (const e of [-0.52, 0.52]) { C.tube([[u - 0.3, 0, q + e], [u, 1.62, q + e]], 0.022, { segs: 5 }); C.tube([[u + 0.3, 0, q + e], [u, 1.62, q + e]], 0.022, { segs: 5 }); }
  C.box(u - 0.03, 0.68, q - 0.5, u + 0.03, 1.58, q + 0.5, { bevel: 0.006 }); C.box(u + du * 0.02, 0.64, q - 0.5, u + du * 0.09, 0.68, q + 0.5);
  g.mat('slate', CA.board); C.box(uf - 0.02, 0.72, q - 0.46, uf + 0.02, 1.54, q + 0.46); s.flush({ tier: 's' });
  C.solid(u - 0.3, 0, q - 0.55, u + 0.3, 1.6, q + 0.55);
  if (text) C.signU({ kind: 'chalk', title: pair[0], lines: wrap(pair[1], 24) }, u + du * 0.045, 1.13, q, du, { w: 0.86, h: 0.76 });
  else { g.mat('paint', '#e8e4dc'); for (let k = 0; k < 6; k++) { const y = 1.42 - k * 0.11, w = 0.25 + ((k * 37 + C.salt) % 30) / 100; C.box(uf + du * 0.021, y, q - 0.38, uf + du * 0.024, y + 0.012, q - 0.38 + w, { faces: du * C.dir > 0 ? 'xX' : 'xX' }); } s.flush({ tier: 'd' }); }
}

// Eating at a centre: the save key the shared halls use, the count, the event the drum's story listens for.
export function eatAt(gm, C, toastLine, word) {
  const info = C.info, key = 'hall:' + info.key, first = !gm.flags[key];
  if (gm.audio) gm.sfx('lid-up', { vol: 0.5 });
  if (first) {
    gm.flags[key] = true; gm.flags.halls_eaten = (gm.flags.halls_eaten || 0) + 1;
    const n = gm.flags.halls_eaten;
    if (gm.ui) gm.ui.toast(toastLine + ' ' + n + (n === 1 ? ' hall' : ' halls') + ' so far.', { kind: 'gain', dur: 6 });
    gm.events.emit('hall:eat', { cell: info.key, name: info.hall, block: info.name, dish: info.dish[0], n, kind: word || 'hall' });
    if (gm.story && gm.story.persist) gm.story.persist();
  } else if (gm.ui) gm.ui.toast(toastLine, { kind: 'info', dur: 5 });
  return first;
}
// Sitting down at any seat of the hall and standing up again. seats: [{ u, q, a, y, spot }]. o.onSit(gm, st) after.
// -> { sitAt(gm, st), standUp(gm), isSeated(gm), free(st), pick(score) }
export function seating(C, seats, o) {
  const { s, L, lot } = C; let seated = null; o = o || {};
  const isSeated = (gm) => !!(seated && gm.player && gm.player.seat && gm.player.seat.hall === lot.id);
  const free = (st) => !st.spot || (!st.spot.taken && !(st.spot.pp && st.spot.pp.blocked));
  const sitAt = (gm, st) => {
    const pl = gm.player; if (!pl || !pl.sit) return false;
    if (pl.seat) pl.stand();
    const c = L.P(C.u2p(st.u), st.q);
    pl.sit({ x: c[0], y: st.y || 0, z: c[1], yaw: L.yaw(st.a), eye: 1.16 + (st.eyeUp || 0), hall: lot.id });
    pl.yaw = L.pyaw(st.a); pl.pitch = -0.25; seated = st;
    if (gm.audio) C.sfx(gm, 'clunk', st.u, (st.y || 0) + 0.4, st.q, { vol: 0.22 });
    return true;
  };
  const standUp = (gm) => { const st = seated; seated = null; const pl = gm.player; if (!pl) return; pl.stand();
    if (st) { const back = st.standQ !== undefined ? st.standQ : st.q - Math.cos(st.a) * 0.75, bu = st.standU !== undefined ? st.standU : st.u - Math.sin(st.a) * 0.75 * C.dir; const c = L.P(C.u2p(bu), back); if (pl.place) pl.place(s.frame, c[0], 0, c[1], pl.yaw, pl.pitch); } };
  const near = (gm) => { const pl = gm.player; if (!pl || pl.frame !== s.frame) return null;
    const tx = pl.pos.x + Math.sin(pl.yaw) * 0.9, tz = pl.pos.z - Math.cos(pl.yaw) * 0.9, lp = L.inv(tx, tz), lu = C.p2u(lp[0]);
    let best = null, bd = 1.3; for (const st of seats) { const d = Math.hypot(st.u - lu, st.q - lp[1]); if (d < bd && free(st)) { bd = d; best = st; } } return best; };
  const pick = (score) => { let best = null, bs = 1e9; for (const st of seats) { if (!free(st)) continue; const sc = score(st); if (sc < bs) { bs = sc; best = st; } } return best; };
  s.interact({ radius: 1.3, prompt: o.prompt || 'Sit down', wide: true, enabled: (gm) => !isSeated(gm),
    pos: (gm) => { const st = near(gm); if (!st) return null; const c = L.P(C.u2p(st.u), st.q); return [c[0], (st.y || 0) + 0.85, c[1]]; },
    onUse: async (gm) => { const st = near(gm); if (!st || !sitAt(gm, st)) return; if (o.onSit) await o.onSit(gm, st); } });
  s.interact({ radius: 1.1, priority: 0.8, prompt: 'Stand up', wide: true, enabled: isSeated,
    pos: (gm) => { if (!isSeated(gm)) return null; const pl = gm.player, c = L.P(C.u2p(seated.u), seated.q); return [c[0] + Math.sin(pl.yaw) * 0.7, (seated.y || 0) + 1.16, c[1] - Math.cos(pl.yaw) * 0.7]; },
    onUse: (gm) => standUp(gm) });
  return { sitAt, standUp, isSeated, free, pick, get seated() { return seated; } };
}
// Is the player inside this lot's hall?
export function inHall(gm, C) { const w = C.where(gm); return !!(w && w[0] > -0.2 && w[0] < C.W + 0.2 && w[1] > -0.3 && w[1] < C.D + 0.2); }
export async function choose(gm, who, prompt, options) { if (!gm.ui || !gm.ui.choose) return null; gm.busy = (gm.busy || 0) + 1; try { return await gm.ui.choose(who, prompt, options); } finally { gm.busy--; } }
export function trisOf(s) { let n = 0; for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }
// split [a, b] into runs no longer than max with gaps of gap between them
export function runs(a, b, max, gap) {
  const len = b - a; if (len < 1.9) return [];
  const n = Math.max(1, Math.ceil((len + gap) / (max + gap))), rl = (len - (n - 1) * gap) / n, out = [];
  for (let i = 0; i < n; i++) out.push([a + i * (rl + gap), a + i * (rl + gap) + rl]);
  return out;
}
// free stretches of [lo, hi] with the busy intervals taken out
export function freeOf(busy, lo, hi) {
  const bs = busy.map((x) => [Math.max(lo, x[0]), Math.min(hi, x[1])]).filter((x) => x[1] > x[0]).sort((u, v) => u[0] - v[0]);
  const out = []; let a = lo; for (const x of bs) { if (x[0] > a) out.push([a, x[0]]); a = Math.max(a, x[1]); } if (hi > a) out.push([a, hi]); return out;
}
// Wrap a line for a small board: words into lines of about n characters.
export function wrap(text, n) { const out = []; let cur = ''; for (const w of text.split(' ')) { if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } if (cur) out.push(cur); return out; }
// For the test tools (?citylog): stand at (u, q) looking along angle a in (u, q) terms (PI / 2, the default, looks away
// from the court end; 0 looks at the inner wall).
export function testHook(C, extra) {
  const gm = C.game; if (!gm || !gm.params || !gm.params.citylog) return;
  const H = gm.carillonLots || (gm.carillonLots = {});
  H[C.info.key + ':' + C.lot.kind] = H[C.lot.id] = { W: C.W, D: C.D, at: (u, q, a) => { const c = C.L.P(C.u2p(u), q), pl = gm.player; pl.place(C.s.frame, c[0], 0, c[1], C.L.pyaw(C.courtLo ? (a === undefined ? Math.PI / 2 : a) : -(a === undefined ? Math.PI / 2 : a)), 0); } };
  Object.assign(H[C.lot.id], extra || {});
}
export function custom(gm, t) { if (gm.journal && gm.journal.custom) gm.journal.custom(t); }
// Signs learnt are kept where room.hands keeps them, so the journal count agrees: { thank_you: true, eat: true, ... }.
export function signs(gm, list = ['thank_you', 'eat']) { const f = gm.flags || (gm.flags = {}); const o = f.carillon_signs || (f.carillon_signs = {}); for (const k of list) o[k] = true; }
export function find(gm, id) { if (gm.journal && gm.journal.find) gm.journal.find(id); }
export function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
