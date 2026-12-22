// Kittiwake's centres: the shared shell and parts of a bench and a loft (the long lot open to the court).
// Local coordinates come from Chervil's halls kit (local): p along the front, q inward (q = 0 the court side, q = D the
// back wall). Here u is the distance from the court end (the end the openings are at), so a layout reads the same for a
// footprint mirrored either way: u2p(u) gives p. A local angle a faces (sin a, cos a) in (p, q): 0 faces the back wall,
// PI faces the court, and C.aU faces down the room, away from the court end.
import { local, pickBy, fill } from '../../places/lots_halls_kit.js';
import { PALETTES } from '../../city/lots.js';
import { CLOTH } from '../../places/street_parts.js';
import { warm } from '../../world/kit.js';
import { shadeHex, mixHex, Rng } from '../../core/util.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { KW, BIRDS } from './lots_centre_props.js';

export const T = 0.2, FH = 3.4, CH = 3.2;

// Everything a centre builder needs to know about its lot, with the region's palette read now.
export function centre(s, lot, plan, game) {
  const L = local(s, lot), W = L.W, D = L.D, info = plan.info, r = new Rng(lot.seed);
  const cs = lot.courtSpan || [L.o.a0, L.o.a0 + Math.min(20, W)];
  const ca = L.o.alongX ? [cs[0] - lot.x0, cs[1] - lot.x0] : [cs[0] - lot.z0, cs[1] - lot.z0];
  const c0 = Math.max(0, Math.min(ca[0], ca[1])), c1 = Math.min(W, Math.max(ca[0], ca[1]));
  const courtLo = (c0 + c1) / 2 < W / 2, dir = courtLo ? 1 : -1;
  const u2p = (u) => (courtLo ? u : W - u), p2u = (p) => (courtLo ? p : W - p);
  const pal = PALETTES[info.style % PALETTES.length];
  const cloth = CLOTH.slice(0, 8); while (cloth.length < 6) cloth.push(BIRDS[cloth.length % BIRDS.length]);
  const rid = info.regionId || (info.region && info.region.id) || 'common';
  const hr = game && game.clock ? game.clock.hours : 13, day = game && game.clock ? game.clock.day : 1;
  const C = { s, lot, plan, game, info, L, g: s.g, r, W, D, c0, c1, courtLo, dir, u2p, p2u, uOpen: p2u(courtLo ? c1 : c0), aU: dir * Math.PI / 2,
    pal, cloth, rid, hr, day, salt: lot.seed % 97, clip: L.clip(0, -0.3, 0, W, CH + 0.1, D, 0.05), lights: 0 };
  // a light in local (u, y, q); a tube when `to` is given as [u, y, q]
  C.light = (u, y, q, o) => { C.lights++; const oo = Object.assign({ clip: C.clip, lamp: true }, o, { at: [u2p(u), y, q] }); if (o && o.to) oo.to = [u2p(o.to[0]), o.to[1], o.to[2]]; if (o && o.K) oo.color = warm(o.K); return L.light(oo); };
  C.prop = (name, u, y, q, a, p, opt) => L.prop(name, u2p(u), y, q, a, p, opt);
  C.spot = (type, u, y, q, a, opt) => L.spot(type, u2p(u), y, q, a, opt);
  C.box = (u0, y0, q0, u1, y1, q1, opt) => L.box(u2p(u0), y0, q0, u2p(u1), y1, q1, opt);
  C.solid = (u0, y0, q0, u1, y1, q1) => L.solid(u2p(u0), y0, q0, u2p(u1), y1, q1);
  C.interact = (o) => L.interact(Object.assign({}, o, { p: u2p(o.u), u: undefined }));
  C.sign = (spec, u, y, q, dq, opt) => L.sign(spec, u2p(u), y, q, [0, dq], opt);
  C.signU = (spec, u, y, q, du, opt) => L.sign(spec, u2p(u), y, q, [du * dir, 0], opt);
  C.path = (pts, opt) => L.path(pts.map((v) => [u2p(v[0]), v[1]]), opt);
  C.sfx = (gm, name, u, y, q, o) => L.sfx(gm, name, u2p(u), y, q, o);
  C.loop = (name, u, y, q, o) => L.loop(name, u2p(u), y, q, o);
  C.tube = (pts, rad, o) => L.tube(pts.map((v) => [u2p(v[0]), v[1], v[2]]), rad, o);
  C.pick = (salt, list) => pickBy(lot.seed, salt, list);
  C.person = (salt) => pickBy(lot.seed, salt, GIVEN) + ' ' + pickBy(lot.seed, salt + 1, FAMILY);
  C.given = (salt) => pickBy(lot.seed, salt, GIVEN);
  const Dish = info.dish[0].charAt(0).toUpperCase() + info.dish[0].slice(1);
  C.V = { first: info.cook.split(' ')[0], block: info.name, hall: info.hall, dish: info.dish[0], Dish, line: info.dish[1], g: info.g.toFixed(2), deck: info.d0, name: C.person(7) };
  C.F = (line, more) => fill(line, more ? Object.assign({}, C.V, more) : C.V);
  return C;
}

// The shell: floor, ceiling at 3.2 with battens, walls to the street's band, the court side open in wide bays between
// posts, a painted band and the name over the middle one. o: { floorEnd: [u0, u1, mat, tint] (a different floor at
// one end), wallTint, dado, back: list of [u0, u1, h] openings in the back wall } -> the openings' middles (local p)
export function shell(C, o) {
  const { L, g, s, W, D, c0, c1, pal } = C;
  const wallTint = o.wallTint || pal.wall, dado = o.dado || { h: 1.05, mat: 'panel', tint: pal.dado };
  L.floor(0, 0, W, D, 0, 'planks', o.floor || KW.ash);
  if (o.floorEnd) { const fe = o.floorEnd; const a = C.u2p(fe[0]), b = C.u2p(fe[1]); L.floor(Math.min(a, b), 0.2, Math.max(a, b), D - 0.2, 0.004, fe[2], fe[3]); }
  L.ceiling(0, 0, W, D, CH, 'paint', o.ceil || KW.under);
  // the court side: wide bays between square posts
  const n = Math.max(2, Math.round((c1 - c0 - 0.6) / 3.7)), bw = (c1 - c0 - 0.6) / n, ops = [], mids = [];
  for (let i = 0; i < n; i++) { const at = c0 + 0.3 + i * bw + 0.28; ops.push({ at, w: bw - 0.56, h: 2.62 }); mids.push(at + (bw - 0.56) / 2); }
  L.wallP(T / 2, 0, W, 0, FH, { t: T, mat: 'plaster', tint: wallTint, dado, openings: ops, outer: { mat: 'plaster', tint: o.front || mixHex(wallTint, '#ffffff', 0.15) } });
  L.wallP(D - T / 2, 0, W, 0, FH, { t: T, mat: 'plaster', tint: wallTint, dado, openings: o.back || [] });
  for (const p of [T / 2, W - T / 2]) L.wallQ(p, T, D - T, 0, FH, { t: T, mat: 'plaster', tint: wallTint, dado });
  // posts' faces and heads in wingtip, a threshold of slate in every bay, a lining-coloured band over the bays
  g.mat('paint', pal.frame || KW.wingtip);
  for (const op of ops) { L.box(op.at - 0.06, 0, -0.03, op.at, 2.68, 0.03); L.box(op.at + op.w, 0, -0.03, op.at + op.w + 0.06, 2.68, 0.03); L.box(op.at - 0.06, 2.62, -0.03, op.at + op.w + 0.06, 2.68, 0.03); }
  s.flush({ tier: 's' });
  g.mat('slate', '#3a4048'); for (const op of ops) L.box(op.at, 0, -0.02, op.at + op.w, 0.012, T + 0.02, { faces: 'Y' });
  g.mat('paint', o.band || C.cloth[1]); L.box(c0 + 0.2, 2.86, -0.035, c1 - 0.2, 3.0, -0.005, { faces: 'zY' });
  s.flush({ tier: 's' });
  // battens across the ceiling every 3.5 m, a duct along the back wall
  g.mat('paint', shadeHex(o.ceil || KW.under, 0.86));
  for (let p = 1.75; p < W - 0.5; p += 3.5) L.box(p - 0.06, CH - 0.14, T, p + 0.06, CH, D - T, { faces: 'xXy' });
  s.flush({ tier: 's' });
  g.mat('brushed', '#b9c0c6'); L.box(T + 0.1, CH - 0.32, D - T - 0.42, W - T - 0.1, CH - 0.02, D - T - 0.12, { faces: 'xXyz' }); s.flush({ tier: 's' });
  // the name over the middle bay, on the court side
  const pm = mids[Math.floor(mids.length / 2)];
  L.sign({ kind: 'fascia', text: C.info.hall.toUpperCase(), sub: o.sub || 'a soup counter and a workroom', palette: pal.sign || [KW.wingtip, KW.under, KW.goldfinch] }, pm, 2.93, -0.04, [0, -1], { w: Math.min(3.2, bw), h: 0.24, glow: 0.6 });
  // the court's light coming in through the bays
  C.lights++; L.light({ at: [c0 + 0.8, 2.5, 0.9], to: [c1 - 0.8, 2.5, 0.9], type: 'tube', color: '#f2f6fa', power: 2.2, range: 6.5, lamp: true, radius: 0.8, clip: C.clip });
  L.ambient(c0, 0, 0, c1, 3.0, 4.5, { sky: '#f4f8fc', ground: '#c9c0a8', power: 0.2, lamp: true, soft: 2.2 });
  // a low fill down the whole room so no bay goes black between its lamps
  L.ambient(T, 0, T, W - T, CH, D - T, { sky: '#f3ece0', ground: '#bfae90', power: 0.16, soft: 1.5 });
  return { ops, mids };
}

// The soup counter along the back wall between u0 and u1: a tiled splashback, a wingtip counter with a steel top, the
// pots on the loop's copper pipe, a shelf of bowls and lids, the day's slate. o: { kind: 'soup' | 'tea' | 'broth', open,
// tile } -> { pc (u of the pass), q (the counter's front) }
export function counter(C, u0, u1, o) {
  const { g, s, D } = C, qb = D - T, qf = D - 1.45, pc = (u0 + u1) / 2, tile = o.tile || C.cloth[0];
  g.mat('tile', mixHex(tile, '#ffffff', 0.55)); C.box(u0, 0.9, qb - 0.012, u1, 1.95, qb, { faces: 'z' });
  g.mat('tile', tile); C.box(u0, 1.95, qb - 0.014, u1, 2.05, qb, { faces: 'zy' });
  s.flush({ tier: 's' });
  g.mat('paint', C.pal.plinth || KW.wingtip); C.box(u0, 0, qf, u1, 0.9, qf + 0.7, { aoBottom: 0.6 });
  g.mat('paint', shadeHex(C.pal.plinth || KW.wingtip, 1.35)); for (let u = u0 + 0.2; u < u1 - 0.6; u += 0.9) C.box(u, 0.15, qf - 0.012, u + 0.7, 0.75, qf, { faces: 'z' });
  g.mat('brushed', '#c3c8cc', { rough: 0.25 }); C.box(u0 - 0.03, 0.9, qf - 0.05, u1 + 0.03, 0.94, qf + 0.72, { bevel: 0.006 });
  g.mat('cast', '#b5703a', { rough: -0.2 }); C.tube([[u0 + 0.2, 0.97, qf + 0.45], [u1 - 0.2, 0.97, qf + 0.45]], 0.02, { segs: 6 });
  g.mat('wood', KW.ash); C.box(u0 + 0.1, 1.55, qb - 0.3, u1 - 0.1, 1.58, qb, { bevel: 0.004 });
  s.flush({ tier: 's', cast: true });
  C.solid(u0, 0, qf - 0.05, u1, 0.94, qf + 0.72);
  // what stands on it
  if (o.kind === 'tea') {
    C.prop('kittiwake.ctr-urn', pc, 0.94, qf + 0.38, Math.PI, { h: 0.78 });
    for (let i = 0; i < 10; i++) { const u = u0 + 0.35 + i * 0.28; if (Math.abs(u - pc) < 0.5) continue; C.prop('cup', u, 0.94, qf + 0.15 + (i % 2) * 0.12, i, { glaze: i % 3 ? KW.under : KW.fawn, lid: BIRDS[(i + C.salt) % BIRDS.length] }, { noCollide: true }); }
  } else {
    const n = Math.max(3, Math.floor((u1 - u0 - 0.6) / 0.62));
    for (let i = 0; i < n; i++) C.prop('kittiwake.ctr-pot', u0 + 0.45 + i * (u1 - u0 - 0.9) / Math.max(1, n - 1), 0.94, qf + 0.45, Math.PI, { r: 0.17 + (i % 2) * 0.04, h: 0.3, lid: BIRDS[(i + C.salt) % 6] });
  }
  for (let u = u0 + 0.3, i = 0; u < u1 - 0.2; u += 0.24, i++) C.prop('bowl', u, 1.58, qb - 0.15, i, { glaze: i % 4 ? KW.under : KW.pale, lid: BIRDS[(i * 3 + C.salt) % BIRDS.length], r: 0.07 }, { noCollide: true });
  // the warm light over the counter
  C.light(u0 + 0.4, 2.35, qf + 0.3, { type: 'tube', to: [u1 - 0.4, 2.35, qf + 0.3], K: 2800, power: o.open === false ? 1.2 : 3.2, range: 5, radius: 0.15, lamp: o.lampFlag !== false });
  for (let u = u0 + 0.8; u < u1 - 0.4; u += 1.6) C.prop('kittiwake.ctr-shade', u, CH, qf + 0.3, 0, { col: C.cloth[1], drop: 0.62 });
  return { pc, q: qf };
}

// A row of bulbs with lids on a rack (broth to take away). n bulbs from u0, at height y, depth q
export function bulbs(C, u0, y, q, n) {
  const { g, s } = C;
  for (let i = 0; i < n; i++) {
    const p = C.u2p(u0 + i * 0.16), c = C.L.P(p, q);
    g.mat('glaze', KW.under, { rough: -0.2 }); g.ball(c[0], y + 0.06, c[1], 0.055, 0.06, 0.055, { segs: 8, rings: 6 });
    g.mat('paint', BIRDS[(i + C.salt) % BIRDS.length]); g.cyl(c[0], y + 0.11, c[1], 0.025, 0.025, { segs: 6 });
  }
  s.flush({ tier: 'd' });
}

// The opening hours of a counter, by region: { open, line } (line: what a card says when it is shut)
export function counterHours(rid, hr) {
  if (rid === 'shed') return { open: (hr >= 3.75 && hr < 5.5) || (hr >= 21.75 && hr < 23.5), at: hr < 3.75 || hr >= 21.75 ? '04:00' : '22:00' };
  if (rid === 'night') return { open: (hr >= 16 && hr < 18) || (hr >= 6 && hr < 8), at: hr < 6 || hr >= 18 ? '06:00' : '16:00' };
  return { open: hr >= 7 && hr < 21.5, at: '07:00' };
}

// Eating at a centre: the save key the shared halls use, the count, the event the drum's story listens for.
export function eatAt(gm, C, toastLine) {
  const info = C.info, key = 'hall:' + info.key, first = !gm.flags[key];
  if (gm.audio) gm.sfx('lid-up', { vol: 0.5 });
  if (first) {
    gm.flags[key] = true; gm.flags.halls_eaten = (gm.flags.halls_eaten || 0) + 1;
    const n = gm.flags.halls_eaten;
    if (gm.ui) gm.ui.toast(toastLine + ' ' + n + (n === 1 ? ' bench' : ' benches') + ' so far.', { kind: 'gain', dur: 6 });
    gm.events.emit('hall:eat', { cell: info.key, name: info.hall, block: info.name, dish: info.dish[0], n });
    if (gm.story && gm.story.persist) gm.story.persist();
  } else if (gm.ui) gm.ui.toast(toastLine, { kind: 'info', dur: 5 });
  return first;
}
export function fmt(n) { return Math.round(n).toLocaleString('en-GB'); }
