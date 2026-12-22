// Furniture for Rue's schools (the first school and the upper school): desks and chairs in the design's fallow wood,
// desks stacked under sheets in the rooms that are shut, school beds, the peg wall, lockers. Each function draws into
// the scope's buffer at a local point (p, q) turned to local angle a (the way a sitter faces), through L.at, and is
// called inside one of s.furniture / s.detail so the caller decides the tier.
import { RUE } from './lots_special_kit.js';
import { shadeHex, mixHex } from '../../core/util.js';

const LEG = '#5f6366';
// A pupil's desk with its chair behind it: the sitter faces a; the desk's centre is at (p, q). k scales it (0.85 for
// the small ones). coat: a colour hung on the chair back, or null.
export function desk(L, p, q, a, o = {}) {
  const k = o.k || 1, top = o.top || RUE.fallow, w = 0.62 * k, d = 0.46 * k, h = 0.68 * k, sh = 0.4 * k;
  L.at(p, 0, q, a, (g) => {
    g.mat('wood', top, { rough: -0.1 }); g.box(-w / 2, h - 0.03, -d / 2, w / 2, h, d / 2, { bevel: 0.008 });
    g.mat('wood', shadeHex(top, 0.82)); g.box(-w / 2 + 0.03, h - 0.15, -d / 2 + 0.02, w / 2 - 0.03, h - 0.03, d / 2 - 0.05);
    g.mat('cast', LEG); for (const sx of [-1, 1]) g.box(sx * (w / 2 - 0.05) - 0.015, 0, -d / 2 + 0.04, sx * (w / 2 - 0.05) + 0.015, h - 0.15, d / 2 - 0.04);
    if (o.chair !== false) {
      const cz = -d / 2 - 0.3 * k;
      g.mat('wood', mixHex(top, '#c9b08a', 0.3)); g.box(-0.19 * k, sh - 0.03, cz - 0.18 * k, 0.19 * k, sh, cz + 0.18 * k, { bevel: 0.006 });
      g.box(-0.18 * k, sh + 0.2 * k, cz - 0.2 * k, 0.18 * k, sh + 0.34 * k, cz - 0.17 * k, { bevel: 0.005 });
      g.mat('cast', LEG); g.box(-0.17 * k, 0, cz - 0.19 * k, -0.15 * k, sh + 0.34 * k, cz - 0.17 * k); g.box(0.15 * k, 0, cz - 0.19 * k, 0.17 * k, sh + 0.34 * k, cz - 0.17 * k);
      g.box(-0.17 * k, 0, cz + 0.15 * k, -0.15 * k, sh, cz + 0.17 * k); g.box(0.15 * k, 0, cz + 0.15 * k, 0.17 * k, sh, cz + 0.17 * k);
      if (o.coat) { g.mat('weave', o.coat); g.box(-0.16 * k, sh + 0.05, cz - 0.24 * k, 0.16 * k, sh + 0.36 * k, cz - 0.2 * k, { bevel: 0.01 }); }
    }
    if (o.book) { g.mat('paper', o.book); g.box(-0.12, h, -0.08, 0.1, h + 0.025, 0.08); }
  });
}
// The teacher's desk: wider, a chair, a pile of slates and a bell.
export function teacherDesk(L, p, q, a, o = {}) {
  L.at(p, 0, q, a, (g) => {
    g.mat('wood', o.top || shadeHex(RUE.fallow, 0.9), { rough: -0.1 }); g.box(-0.75, 0.72, -0.35, 0.75, 0.76, 0.35, { bevel: 0.01 });
    g.mat('wood', shadeHex(RUE.fallow, 0.7)); g.box(-0.72, 0, -0.32, -0.3, 0.72, 0.3); g.box(0.6, 0, -0.32, 0.72, 0.72, 0.3); g.box(-0.3, 0.5, 0.26, 0.6, 0.72, 0.3);
    g.mat('slate', RUE.board); for (let i = 0; i < 4; i++) g.box(0.1 + i * 0.01, 0.76 + i * 0.018, -0.15, 0.42 + i * 0.01, 0.776 + i * 0.018, 0.08);
    g.mat('cast', '#b08a45', { rough: -0.3 }); g.lathe(-0.45, 0.05, [[0.0, 0.76], [0.05, 0.765], [0.045, 0.82], [0.02, 0.86], [0.012, 0.94], [0.0, 0.95]], { segs: 10 });
  });
}
// Desks of a shut room stacked two high in a block, chairs upside down on top, and a dust sheet over part of it.
export function stack(L, p, q, a, n, o = {}) {
  L.at(p, 0, q, a, (g) => {
    const cols = Math.max(1, Math.ceil(n / 2));
    g.mat('wood', o.top || RUE.fallow, { rough: -0.05 });
    for (let c = 0; c < cols; c++) for (let lv = 0; lv < 2; lv++) {
      const x = (c - (cols - 1) / 2) * 0.66, y = lv * 0.7;
      g.box(x - 0.31, y + 0.64, -0.23, x + 0.31, y + 0.68, 0.23, { bevel: 0.006 });
      g.box(x - 0.29, y, -0.2, x - 0.26, y + 0.64, 0.2); g.box(x + 0.26, y, -0.2, x + 0.29, y + 0.64, 0.2);
    }
    // chairs upside down along the top
    g.mat('wood', mixHex(o.top || RUE.fallow, '#c9b08a', 0.3));
    for (let c = 0; c < cols; c++) { const x = (c - (cols - 1) / 2) * 0.66; g.box(x - 0.18, 1.42, -0.18, x + 0.18, 1.45, 0.18); g.mat('cast', LEG); g.box(x - 0.16, 1.45, -0.16, x - 0.14, 1.82, -0.14); g.box(x + 0.14, 1.45, 0.14, x + 0.16, 1.82, 0.16); g.mat('wood', mixHex(o.top || RUE.fallow, '#c9b08a', 0.3)); }
    if (o.sheet) {
      const w = cols * 0.66 / 2 + 0.06;
      g.mat('weave', o.sheet);
      g.sheet([-w, 1.48, -0.3], [w * 0.4, 1.5, -0.3], [w * 0.4, 0.2, -0.32], [-w, 0.05, -0.32], { sag: 0.04, ripple: 0.02, nu: 3, nv: 3 });
      g.box(-w, 1.46, -0.3, w * 0.4, 1.49, 0.3);
      g.sheet([w * 0.4, 1.5, 0.3], [-w, 1.48, 0.3], [-w, 0.1, 0.32], [w * 0.4, 0.3, 0.32], { sag: 0.04, ripple: 0.02, nu: 3, nv: 3 });
    }
  });
}
// A school bed: an iron frame, a mattress, a pillow; made (a folded blanket and towel) or turned back; a bag on it.
export function schoolBed(L, p, q, a, o = {}) {
  L.at(p, 0, q, a, (g) => {
    g.mat('cast', o.frame || RUE.slate); for (const x of [-0.45, 0.45]) for (const z of [-0.98, 0.98]) g.box(x - 0.02, 0, z - 0.02, x + 0.02, z < 0 ? 0.85 : 0.6, z + 0.02);
    g.tube([[-0.45, 0.85, -0.98], [0.45, 0.85, -0.98]], 0.018, { segs: 5 }); g.tube([[-0.45, 0.6, 0.98], [0.45, 0.6, 0.98]], 0.018, { segs: 5 });
    g.box(-0.45, 0.3, -0.98, 0.45, 0.33, 0.98, { faces: 'xXzZ' });
    g.mat('weave', o.mattress || '#e9e2d0'); g.box(-0.43, 0.33, -0.96, 0.43, 0.47, 0.96, { bevel: 0.03 });
    g.mat('weave', '#f6f2e8'); g.box(-0.3, 0.47, -0.92, 0.3, 0.57, -0.62, { bevel: 0.04 });
    if (o.made !== false) {
      g.mat('weave', o.blanket || RUE.leaf); g.box(-0.44, 0.47, -0.55, 0.44, 0.5, 0.96, { bevel: 0.01 });
      g.mat('weave', o.towel || RUE.flower); g.box(-0.18, 0.5, 0.45, 0.18, 0.56, 0.75, { bevel: 0.015 });
    } else { g.mat('weave', o.blanket || RUE.leaf); g.box(-0.44, 0.47, 0.35, 0.44, 0.53, 0.96, { bevel: 0.02 }); }
    if (o.bag) { g.mat('weave', o.bag); g.box(-0.2, 0.47, -0.2, 0.22, 0.75, 0.12, { bevel: 0.05 }); g.mat('cast', '#3a3a3a'); g.tube([[-0.1, 0.75, -0.04], [0, 0.85, -0.04], [0.12, 0.75, -0.04]], 0.012, { segs: 4 }); }
  });
}
// a washstand with a basin and a jug; a hook with a coat; a bedside lamp (its light is the caller's)
export function basin(L, p, q, a) {
  L.at(p, 0, q, a, (g) => {
    g.mat('wood', shadeHex(RUE.fallow, 0.85)); g.box(-0.3, 0.74, -0.2, 0.3, 0.78, 0.2, { bevel: 0.01 }); for (const x of [-0.26, 0.26]) for (const z of [-0.16, 0.16]) g.box(x - 0.02, 0, z - 0.02, x + 0.02, 0.74, z + 0.02);
    g.mat('glaze', '#e9ece4', { rough: -0.4 }); g.lathe(0, 0, [[0.0, 0.78], [0.14, 0.79], [0.2, 0.86], [0.19, 0.87], [0.12, 0.8], [0.0, 0.8]], { segs: 14 });
    g.mat('weave', RUE.white); g.box(0.2, 0.55, -0.21, 0.28, 0.76, -0.19);
  });
}
// The coat pegs on a wall (surface S, see the kit's onSurface; S2 is the same surface lifted 0.08 off it, where a peg
// ends): n pegs in two rows between u0 and u1. Returns each peg's [u, v].
export function pegWall(L, S, S2, u0, u1, n) {
  const g = L.g, per = Math.ceil(n / 2), step = (u1 - u0) / per, out = [];
  g.mat('wood', shadeHex(RUE.fallow, 0.9));
  for (const v of [1.12, 1.52]) L.tube([S(u0, v), S(u1, v)], 0.03, { segs: 4 });
  g.mat('cast', '#7e7a72');
  for (let k = 0; k < n; k++) { const row = k < per ? 0 : 1, i = k % per, u = u0 + step * (i + 0.5), v = row ? 1.52 : 1.12; L.tube([S(u, v), S2(u, v + 0.03)], 0.012, { segs: 4 }); out.push([u, v]); }
  return out;
}
