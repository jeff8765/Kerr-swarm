// special.quiethouse: the parts (content/drums/carillon.md, section 5). A room of 3 by 4 m inside, every wall felt hung
// on battens 0.62 m off the stone (so the stone box is 4.2 by 5.2); the felt corridor it opens off; doors that move; a
// bed and a deep chair; brass numerals drawn as strokes. Everything in the lot's (p, q) through the quiet kit's `local`.
// Corridors run along q (inward from the street) and rooms open off them to either side (s = +1 toward higher p).
import { defineProp } from '../../world/props.js';
import { door } from '../../world/doors.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { CR, mover } from './lots_special_kit.js';

// Sizes: corridor half width, the felt gap, a room's inner depth and width, the slot pitch along a corridor, heights.
export const QH = { CW: 0.9, GAP: 0.6, RD: 4.0, RW: 3.0, PITCH: 4.4, HR: 2.6, HC: 2.7, HL: 3.2, HQ: 3.0, WING: 6.2 };

// ---------------------------------------------------------------------------------------------------------------
// props
// ---------------------------------------------------------------------------------------------------------------
// A low bed, head toward -z: felt mattress, a cover, a pillow, a folded felt blanket at the foot. p: { w, wood, felt, cover, pillow, blanket }
defineProp('carillon.qh-bed', (g, p) => {
  const w = p.w || 0.9, l = 2.0, wood = p.wood || '#5a4030';
  g.mat('wood', wood, { rough: -0.05 });
  g.box(-w / 2, 0.12, -l / 2, w / 2, 0.26, l / 2, { bevel: 0.015 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (w / 2 - 0.06) - 0.03, 0, sz * (l / 2 - 0.06) - 0.03, sx * (w / 2 - 0.06) + 0.03, 0.13, sz * (l / 2 - 0.06) + 0.03);
  g.box(-w / 2 - 0.02, 0.12, -l / 2 - 0.06, w / 2 + 0.02, 0.82, -l / 2, { bevel: 0.02 });
  g.mat('wood', shadeHex(wood, 1.2)); g.box(-w / 2 + 0.06, 0.5, -l / 2 - 0.065, w / 2 - 0.06, 0.74, -l / 2 - 0.055);
  g.mat('felt', p.felt || '#bcb2a1'); g.box(-w / 2 + 0.03, 0.26, -l / 2 + 0.02, w / 2 - 0.03, 0.42, l / 2 - 0.02, { bevel: 0.05 });
  g.mat('weave', p.cover || '#8a8070'); g.box(-w / 2 + 0.005, 0.38, -l / 2 + 0.48, w / 2 - 0.005, 0.445, l / 2 - 0.01, { bevel: 0.03 });
  g.mat('weave', p.pillow || '#e8dfcb'); g.box(-w / 2 + 0.1, 0.42, -l / 2 + 0.06, w / 2 - 0.1, 0.54, -l / 2 + 0.4, { bevel: 0.05 });
  g.mat('felt', p.blanket || '#3a393f'); g.box(-w / 2 + 0.05, 0.445, l / 2 - 0.55, w / 2 - 0.05, 0.53, l / 2 - 0.1, { bevel: 0.03 });
  return { solid: [[-w / 2, 0, -l / 2 - 0.06, w / 2, 0.45, l / 2]], tier: 's' };
});
// A deep chair upholstered in felt, with wings; a footstool in front if p.stool. Faces +z. p: { c, wood, stool }
defineProp('carillon.qh-chair', (g, p) => {
  const c = p.c || '#5b4a3e', wood = p.wood || '#4a3426';
  g.mat('wood', wood); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * 0.34 - 0.025, 0, sz * 0.34 - 0.025, sx * 0.34 + 0.025, 0.1, sz * 0.34 + 0.025);
  g.mat('felt', c);
  g.box(-0.4, 0.1, -0.4, 0.4, 0.36, 0.4, { bevel: 0.04 });
  g.box(-0.4, 0.36, -0.44, 0.4, 1.02, -0.24, { bevel: 0.06 });
  for (const sx of [-1, 1]) { g.box(sx > 0 ? 0.27 : -0.4, 0.36, -0.3, sx > 0 ? 0.4 : -0.27, 0.64, 0.4, { bevel: 0.05 }); g.box(sx > 0 ? 0.29 : -0.4, 0.64, -0.44, sx > 0 ? 0.4 : -0.29, 0.98, -0.14, { bevel: 0.05 }); }
  g.mat('felt', shadeHex(c, 1.18)); g.box(-0.27, 0.36, -0.26, 0.27, 0.47, 0.38, { bevel: 0.05 });
  if (p.stool) { g.mat('felt', shadeHex(c, 0.9)); g.box(-0.24, 0.06, 0.62, 0.24, 0.36, 0.98, { bevel: 0.05 }); g.mat('wood', wood); g.box(-0.2, 0, 0.66, 0.2, 0.06, 0.94); }
  return { solid: [[-0.4, 0, -0.44, 0.4, 0.64, 0.4]], tier: 's', spots: [{ type: 'sit', x: 0, y: 0.47, z: 0.04, yaw: 0 }] };
});
// Work boots, felt-lined, toes toward +z. p: { c }
defineProp('carillon.qh-boots', (g, p) => {
  for (const sx of [-0.075, 0.075]) {
    g.mat('paint', p.c || '#2f3b68', { rough: 0.25 }); g.box(sx - 0.05, 0, -0.13, sx + 0.05, 0.09, 0.15, { bevel: 0.025 }); g.box(sx - 0.047, 0.05, -0.13, sx + 0.047, 0.3, -0.01, { bevel: 0.02 });
    g.mat('felt', '#bcb2a1'); g.box(sx - 0.04, 0.29, -0.12, sx + 0.04, 0.325, -0.02);
    g.mat('plain', '#1e1c1a'); g.box(sx - 0.052, 0, -0.131, sx + 0.052, 0.02, 0.151);
  }
  return { tier: 'd', cast: false };
});
// A pram with a felt hood (new parents in the felt quarters). Faces +z. p: { c }
defineProp('carillon.qh-pram', (g, p) => {
  const c = p.c || '#3a393f';
  g.mat('cast', '#3a3530');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const pts = []; for (let k = 0; k <= 10; k++) { const a = k / 10 * Math.PI * 2; pts.push([sx * 0.24, 0.13 + 0.12 * Math.sin(a), sz * 0.3 + 0.12 * Math.cos(a)]); } g.tube(pts, 0.012, { segs: 4, closed: true }); }
  g.tube([[0, 0.13, -0.3], [0, 0.13, 0.3]], 0.01, { segs: 4 }); g.tube([[-0.24, 0.32, -0.38], [-0.24, 0.85, -0.6], [0.24, 0.85, -0.6], [0.24, 0.32, -0.38]], 0.012, { segs: 4 });
  g.mat('felt', c); g.box(-0.22, 0.3, -0.36, 0.22, 0.58, 0.36, { bevel: 0.05 });
  g.mat('felt', shadeHex(c, 1.25)); g.lathe(0, -0.3, [[0, 0.58], [0.2, 0.6], [0.23, 0.72], [0.18, 0.86], [0, 0.9]], { segs: 10 });
  g.mat('weave', '#e8dfcb'); g.box(-0.18, 0.58, -0.1, 0.18, 0.62, 0.3, { bevel: 0.02 });
  return { tier: 'd', cast: true, solid: [[-0.26, 0, -0.42, 0.26, 0.9, 0.42]] };
});

// ---------------------------------------------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------------------------------------------
// A box on a wall: u along it, v up, d out from its plane. along 'p': the wall runs along p at q = c and faces dir in q;
// along 'q': it runs along q at p = c, facing dir in p.
export function wb(L, along, c, dir, u0, v0, u1, v1, d0, d1) {
  if (along === 'p') L.box(u0, v0, c + dir * d0, u1, v1, c + dir * d1);
  else L.box(c + dir * d0, v0, u0, c + dir * d1, v1, u1);
}
// Brass numerals as strokes: seven segments in a cell w by h with lower-left (u, v). Calls put(u0, v0, u1, v1).
const SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
export function numeral(n, u, v, w, h, put) {
  const ds = String(n).split(''), t = Math.max(0.008, w * 0.18), gap = w * 0.45;
  ds.forEach((ch, k) => {
    const x = u + k * (w + gap), m = v + h / 2, segs = SEG[+ch] || '';
    const S = { a: [x, v + h - t, x + w, v + h], d: [x, v, x + w, v + t], g: [x, m - t / 2, x + w, m + t / 2],
      f: [x, m, x + t, v + h], b: [x + w - t, m, x + w, v + h], e: [x, v, x + t, m], c: [x + w - t, v, x + w, m] };
    for (const sg of segs) put(...S[sg]);
  });
  return ds.length * w + (ds.length - 1) * gap;
}
// A door that moves, given in lot terms: hinge at (hp, hq) in a wall running along `along`, the leaf lying toward
// ldir (+1 / -1) along it when shut, opening toward local direction open = [dp, dq].
export function ldoor(L, o) {
  const v = o.along === 'p' ? L.dir(o.ldir, 0) : L.dir(0, o.ldir);
  const axis = Math.abs(v[0]) > Math.abs(v[1]) ? 'x' : 'z', dir = Math.sign(axis === 'x' ? v[0] : v[1]) || 1;
  const base = axis === 'z' ? (dir > 0 ? -Math.PI / 2 : Math.PI / 2) : (dir > 0 ? 0 : Math.PI);
  const want = L.dir(o.open[0], o.open[1]), a = base + 1.0;
  const swing = Math.cos(a) * want[0] - Math.sin(a) * want[1] >= 0 ? 1 : -1;
  const h = L.P(o.hp, o.hq);
  return door(L.s, { x: h[0], y: 0, z: h[1], w: o.w || 0.9, h: o.h || 2.05, along: axis, dir, swing, tint: o.tint, mat: o.mat, style: o.style || 'plain', handle: o.handle || CR.bronze,
    open: !!o.isOpen, auto: !!o.auto, locked: o.locked, lockedText: o.lockedText, label: o.label });
}
// Felt pleats on a wall face (soft folds every `step`), between a0 and a1, skipping the openings [[u0, u1]...].
export function pleats(L, along, c, dir, a0, a1, y0, y1, tint, step, skip) {
  const g = L.g, sk = skip || [];
  g.mat('felt', shadeHex(tint, 0.86));
  for (let u = a0 + step / 2; u < a1 - 0.05; u += step) {
    if (sk.some((r) => u > r[0] - 0.08 && u < r[1] + 0.08)) continue;
    wb(L, along, c, dir, u - 0.05, y0, u + 0.05, y1, 0, 0.04);
  }
  g.mat('wood', '#5a4636'); for (const r of [[a0, a1]]) wb(L, along, c, dir, r[0], y1, r[1], y1 + 0.07, 0, 0.06);
  L.s.flush({ tier: 'd', cast: false });
}
// Does +q run to the right of someone facing local direction (dp, dq)? (numerals on a wall must not read backwards)
export function onRight(L, face, axis) { const F = L.dir(face[0], face[1]), A = L.dir(axis[0], axis[1]); return -F[1] * A[0] + F[0] * A[1] > 0; }
export function qRight(L, dp, dq) { return onRight(L, [dp, dq], [0, 1]); }

// ---------------------------------------------------------------------------------------------------------------
// a room
// ---------------------------------------------------------------------------------------------------------------
// One slot off a corridor at p = cp, on side sd (+1 / -1), from q = qs for one pitch. o: { num, kind: 'bed' | 'chair',
// state: 'free' | 'taken' | 'linen', lo (door at the slot's low-q end), wall (corridor felt), inner (room felt), lit,
// shoe, ring (ringside: boots and a card), extra: 'pram' | 'book' | null, mine (the player's, after sleeping) }.
export function roomSlot(c, o) {
  const { L, g, s } = c, sd = o.sd, cp = o.cp, qs = o.qs;
  const pw = cp + sd * QH.CW, pi = cp + sd * (QH.CW + QH.GAP), pb = pi + sd * QH.RD;
  const qa = qs + 0.7, qb = qa + QH.RW;
  const dq0 = o.lo ? qa + 0.22 : qb - 1.12, dq1 = dq0 + 0.9, dm = (dq0 + dq1) / 2;
  const out = { pw, pi, pb, qa, qb, dq0, dq1, dm, opening: [dq0 - 0.06, dq1 + 0.06], num: o.num, state: o.state };
  // the reveal: 0.6 m of felt between the corridor's wall and the room's own (the gap the felt keeps), a felt floor
  g.mat('felt', shadeHex(o.wall, 0.78));
  for (const [a, b] of [[dq0 - 0.06, dq0], [dq1, dq1 + 0.06]]) { L.box(pw, 0, a, pi, QH.HC, b, { faces: 'pPqQ' }); L.solid(pw, 0, a, pi, QH.HC, b); }
  L.box(pw, 2.05, dq0, pi, QH.HC, dq1, { faces: 'y' });
  g.mat('felt', shadeHex(o.wall, 0.62)); L.box(pw, 0, dq0, pi, 0.01, dq1, { faces: 'Y' });
  s.flush({ tier: 's' });
  // the number, in brass strokes on a plate beside the door (the hinge side is the far side)
  const pq0 = o.lo ? dq1 + 0.16 : dq0 - 0.46, nw = o.num < 10 ? 0.07 : 0.1715, flip = !qRight(L, sd, 0);
  g.mat('cast', CR.bronze, { rough: -0.2 }); wb(L, 'q', pw, -sd, pq0, 1.36, pq0 + 0.3, 1.62, 0.06, 0.07);
  g.mat('plain', '#2a2218');
  numeral(o.num, 0, 0, 0.07, 0.16, (u0, v0, u1, v1) => { const a = flip ? nw - u1 : u0, b = flip ? nw - u0 : u1; wb(L, 'q', pw, -sd, pq0 + 0.15 - nw / 2 + a, 1.41 + v0, pq0 + 0.15 - nw / 2 + b, 1.41 + v1, 0.07, 0.076); });
  s.flush({ tier: 'd', cast: false });
  const outP = pw - sd * 0.22, outQ = o.lo ? dq1 + 0.42 : dq0 - 0.42;
  out.shoeAt = [outP, outQ];
  if (o.state === 'linen') { linen(c, o, out); return out; }
  if (o.state === 'taken') {
    // a door shut on a sleeper: the leaf, a felt pad on it, the handle; shoes outside
    g.mat('paint', o.leaf || '#4a3a30', { rough: -0.05 }); L.box(pi - sd * 0.02, 0, dq0, pi + sd * 0.03, 2.05, dq1);
    g.mat('felt', shadeHex(o.wall, 0.55)); L.box(pi - sd * 0.035, 0.12, dq0 + 0.08, pi - sd * 0.02, 1.95, dq1 - 0.08, { bevel: 0.01 });
    g.mat('cast', CR.bronze); const hq = o.lo ? dq1 - 0.12 : dq0 + 0.12; L.box(pi - sd * 0.09, 0.98, hq - 0.015, pi - sd * 0.035, 1.02, hq + 0.015);
    if (o.ring) { g.mat('paper', '#efe8d6'); L.box(pi - sd * 0.1, 0.78, hq - 0.07, pi - sd * 0.095, 0.96, hq + 0.07); g.mat('plain', '#2b1838'); L.box(pi - sd * 0.101, 0.86, hq - 0.05, pi - sd * 0.1, 0.875, hq + 0.04); }
    s.flush({ tier: 's' }); L.solid(pi - sd * 0.02, 0, dq0, pi + sd * 0.03, 2.05, dq1);
    const yaw = L.yaw(o.ring ? sd : -sd, 0);
    if (o.ring) L.prop('carillon.qh-boots', outP, 0, outQ, yaw, { c: o.shoe }, { noCollide: true });
    else L.prop('lots-quiet.shoes', outP, 0, outQ, yaw, { c: o.shoe }, { noCollide: true });
    if (o.extra === 'pram') L.prop('carillon.qh-pram', outP - sd * 0.15, 0, outQ + (o.lo ? 0.75 : -0.75), L.yaw(0, 1), { c: o.inner });
    else if (o.extra === 'book') { g.mat('paper', '#e8dfcb'); L.box(outP - 0.09, 0.09, outQ - 0.12, outP + 0.09, 0.115, outQ + 0.12); g.mat('weave', o.inner); L.box(outP - 0.095, 0.09, outQ - 0.125, outP + 0.095, 0.1, outQ + 0.125); s.flush({ tier: 'd', cast: false }); }
    return out;
  }
  // ---------------- a free room (or the player's): the inside, a door that moves, a lamp, shoes ready to appear ----------------
  const p0 = Math.min(pi, pb), p1 = Math.max(pi, pb);
  out.clip = L.clip(p0, qa, p1, qb, -0.2, QH.HR + 0.1, 0.04);
  const wo = { mat: 'felt', tint: o.inner, t: 0.08, skirt: false };
  L.wallQ(pi, qa, qb, 0, QH.HR, Object.assign({ openings: [{ at: dq0 - qa, w: 0.9, h: 2.05 }] }, wo));
  L.wallQ(pb, qa, qb, 0, QH.HR, wo); L.wallP(qa, p0, p1, 0, QH.HR, wo); L.wallP(qb, p0, p1, 0, QH.HR, wo);
  pleats(L, 'q', pb - sd * 0.04, -sd, qa + 0.04, qb - 0.04, 0.06, 2.36, o.inner, 0.3);
  pleats(L, 'p', qa + 0.04, 1, p0 + 0.06, p1 - 0.06, 0.06, 2.36, o.inner, 0.3);
  pleats(L, 'p', qb - 0.04, -1, p0 + 0.06, p1 - 0.06, 0.06, 2.36, o.inner, 0.3);
  L.ceil(p0, qa, p1, qb, QH.HR, 'felt', mixHex(o.inner, CR.oatmeal, 0.6));
  L.floor(p0, qa, p1, qb, 0.006, 'felt', shadeHex(o.inner, 0.7), { noCollide: true });
  // the bed (or the deep chair), away from the door
  const far = o.lo ? -1 : 1, bq = o.lo ? qb - 0.64 : qa + 0.64;
  if (o.kind === 'bed') {
    L.prop('carillon.qh-bed', pb - sd * 1.1, 0, bq, L.yaw(-sd, 0), { wood: o.wood, felt: CR.oatmeal, cover: o.cover, blanket: shadeHex(o.inner, 0.7) });
    out.bed = { p: pb - sd * 1.3, q: bq - far * 0.05, dp: 0, dq: -far, y: 0.44 };
  } else {
    L.prop('carillon.qh-chair', pb - sd * 0.72, 0, bq, L.yaw(-sd, -far * 0.5), { c: o.cover, wood: o.wood, stool: true }, { noSpots: true });
    out.bed = { p: pb - sd * 0.72, q: bq, dp: -sd, dq: -far * 0.5, y: 0.47 };
  }
  // the lamp on a low stool by the head of the bed; a shelf over it with a lidded cup; the hook by the door
  const lp = pb - sd * 0.32, lq = o.kind === 'bed' ? bq - far * 0.78 : bq - far * 0.82;
  L.block(lp - 0.18, 0, lq - 0.18, lp + 0.18, 0.46, lq + 0.18, 'wood', o.wood, { bevel: 0.02 });
  g.mat('cast', CR.bronze, { rough: -0.2 }); L.lathe(lp, lq, [[0.07, 0.46], [0.06, 0.49], [0.018, 0.52], [0.014, 0.72], [0.03, 0.74]], { segs: 10 });
  g.mat('paper', shadeHex(o.inner, 0.9)); L.lathe(lp, lq, [[0.15, 0.72], [0.09, 0.9], [0.0, 0.905]], { segs: 12, capBottom: false });
  L.prop('cup', lp + 0.08, 0.46, lq - 0.07, 0.4, { glaze: CR.cream, lid: o.cover });
  g.mat('wood', o.wood); wb(L, 'q', pb, -sd, lq - 0.32, 1.42, lq + 0.32, 1.45, 0.04, 0.26);
  s.flush({ tier: 'd' });
  L.prop('crock', lp, 1.45, lq + 0.12, 0, { glaze: CR.slate, h: 0.2, r: 0.07 }, { noCollide: true });
  const hp = pi + sd * 0.45, hookQ = o.lo ? qa : qb, hd = o.lo ? 1 : -1;
  g.mat('cast', CR.bronze); L.tube([[hp, 1.72, hookQ + hd * 0.04], [hp, 1.72, hookQ + hd * 0.12], [hp, 1.8, hookQ + hd * 0.14]], 0.008, { segs: 5 });
  g.mat('felt', o.cover); L.box(hp - 0.16, 1.05, hookQ + hd * 0.05, hp + 0.16, 1.73, hookQ + hd * 0.11, { bevel: 0.02 });
  L.prop('rug', pb - sd * 2.3, 0, (qa + qb) / 2 + far * 0.3, L.yaw(1, 0), { w: 1.4, d: 0.9, a: shadeHex(o.inner, 1.15), b: o.cover, mat: 'felt' });
  s.flush({ tier: 'd' });
  // the lamp lit (a shade of its own that can go out) and its light; the shoes that appear when you lie down
  out.lit = mover(L, [lp, 0.8, lq], (H) => { H.mat('paper', '#f4c88e', { emissive: 2.4, lamp: true }); H.lathe(lp, lq, [[0.155, 0.715], [0.095, 0.905], [0.0, 0.91]], { segs: 12, capBottom: false }); }, { radius: 0.4 });
  out.light = o.lit ? L.light({ at: [lp, 0.8, lq], color: '#ffb37a', power: 1.5, range: 3.8, clip: out.clip, lamp: true, radius: 0.1 }) : null;
  if (!o.lit && out.lit) out.lit.hide(true);
  out.shoes = mover(L, [outP, 0, outQ], (H) => {
    for (const k of [-0.065, 0.065]) { H.mat('weave', o.shoe); H.box(outP - 0.045, 0, outQ + k - 0.13, outP + 0.045, 0.06, outQ + k + 0.13); H.box(outP - 0.04, 0.05, outQ + k - 0.13, outP + 0.04, 0.09, outQ + k - 0.02); H.mat('plain', '#2a2622'); H.box(outP - 0.046, 0, outQ + k - 0.131, outP + 0.046, 0.012, outQ + k + 0.131); }
  }, { radius: 0.4 });
  if (out.shoes) out.shoes.hide(!o.mine);
  if (o.mine && out.lit) out.lit.hide(true);
  if (o.mine && out.light) out.light.scale = 0.22;
  // the door: open, into the room (shut on the player's own room once slept in)
  out.door = ldoor(L, { along: 'q', hp: pi, hq: o.lo ? dq0 : dq1, ldir: o.lo ? 1 : -1, open: [sd, 0], w: 0.9, tint: o.leaf || '#4a3a30', isOpen: !o.mine, label: 'room ' + o.num });
  return out;
}
// A slot kept for linen: an open press, felt blankets and pillows folded on slatted shelves.
function linen(c, o, out) {
  const { L, g, s } = c, sd = o.sd, pi = out.pi, pe = pi + sd * 0.9, q0 = out.dq0 - 0.2, q1 = out.dq1 + 0.2;
  const wo = { mat: 'felt', tint: shadeHex(o.wall, 0.7), t: 0.06, skirt: false };
  L.wallQ(pe, q0, q1, 0, QH.HC, wo); L.wallP(q0, Math.min(pi, pe), Math.max(pi, pe), 0, QH.HC, wo); L.wallP(q1, Math.min(pi, pe), Math.max(pi, pe), 0, QH.HC, wo);
  L.ceil(Math.min(pi, pe), q0, Math.max(pi, pe), q1, 2.3, 'felt', CR.oatmeal);
  const cols = [CR.oatmeal, CR.charcoal, shadeHex(CR.oatmeal, 0.85), o.inner, CR.cream];
  for (let k = 0; k < 4; k++) {
    const y = 0.3 + k * 0.5;
    g.mat('wood', '#7a5a3e'); L.box(pi + sd * 0.15, y, q0 + 0.05, pe - sd * 0.03, y + 0.03, q1 - 0.05);
    for (let u = q0 + 0.12, j = 0; u < q1 - 0.4; u += 0.36, j++) { const hgt = 0.12 + ((k + j) % 3) * 0.06; g.mat(j % 4 === 3 ? 'weave' : 'felt', cols[(k * 2 + j) % cols.length]); L.box(pi + sd * 0.25, y + 0.03, u, pe - sd * 0.08, y + 0.03 + hgt, u + 0.32, { bevel: 0.02 }); }
  }
  s.flush({ tier: 'd' });
  L.solid(pi, 0, q0, pe, 2.3, q1);
  out.linen = true;
}
