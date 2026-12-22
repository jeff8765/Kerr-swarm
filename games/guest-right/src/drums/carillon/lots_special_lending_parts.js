// special.lending: the things a lending house lends, drawn in lot points so the same drawing serves the shelf (static,
// through L) and the thing that can leave its shelf (a mover, through H). D is either: { mat, box, tube, cyl, lathe,
// ball } with lot points (p, y, q). ax: the long way of the shelf or rack the thing sits on ('p' or 'q').
import { shadeHex } from '../../core/util.js';
import { CR } from './lots_special_kit.js';

// The static drawer for L (the quiet kit's local frame).
export function staticD(L) { const g = L.g; return { mat: (m, t, o) => g.mat(m, t, o), box: L.box, tube: L.tube, cyl: L.cyl, lathe: L.lathe, ball: L.ball }; }

// a box given as a centre, sizes along the shelf (a), up (h) and across it (b)
function bx(D, ax, p, y, q, a, h, b) { if (ax === 'p') D.box(p - a / 2, y, q - b / 2, p + a / 2, y + h, q + b / 2); else D.box(p - b / 2, y, q - a / 2, p + b / 2, y + h, q + a / 2); }
function at(ax, p, q, u, v) { return ax === 'p' ? [p + u, q + v] : [p + v, q + u]; }

// How much shelf a thing takes along the shelf, and how tall it stands.
export const SIZE = { pot: [0.46, 0.36], lamp: [0.2, 0.3], blanket: [0.44, 0.26], trumpet: [0.26, 0.34], sewing: [0.46, 0.32], net: [0.32, 0.3], readlamp: [0.26, 0.5],
  doorfelt: [0.48, 0.24], cane: [0.3, 0.9], glass: [0.18, 0.06], stool: [0.42, 0.4], worklamp: [0.22, 0.34], ladder: [2.2, 0.5], table: [1.4, 0.8], cot: [1.0, 0.9], chair: [0.5, 0.85] };

export function drawThing(D, kind, p, y, q, ax, o = {}) {
  const tint = o.tint || CR.charcoal;
  if (kind === 'pot') {
    D.mat('cast', '#5d6264', { rough: -0.1 }); D.lathe(p, q, [[0, y], [0.17, y], [0.2, y + 0.03], [0.2, y + 0.27], [0.21, y + 0.29]], { segs: 9, capTop: false });
    D.mat('cast', '#4e5254'); D.lathe(p, q, [[0.215, y + 0.29], [0.2, y + 0.31], [0.05, y + 0.33], [0.03, y + 0.36], [0, y + 0.36]], { segs: 9, capBottom: false });
    D.mat('cast', '#3a3530'); for (const s of [-1, 1]) { const c = at(ax, p, q, s * 0.23, 0); D.box(c[0] - 0.025, y + 0.2, c[1] - 0.025, c[0] + 0.025, y + 0.24, c[1] + 0.025); }
  } else if (kind === 'lamp') {
    D.mat('cast', CR.bronze); D.cyl(p, y, q, 0.06, 0.04, { segs: 7 }); D.cyl(p, y + 0.2, q, 0.05, 0.03, { segs: 7 });
    D.mat('glaze', '#e8e2cc', { rough: -0.35 }); D.cyl(p, y + 0.04, q, 0.045, 0.16, { segs: 7 });
    D.mat('cast', CR.bronze); const a = at(ax, p, q, -0.05, 0), b = at(ax, p, q, 0.05, 0); D.tube([[a[0], y + 0.23, a[1]], [p, y + 0.3, q], [b[0], y + 0.23, b[1]]], 0.006, { segs: 4 });
  } else if (kind === 'blanket' || kind === 'doorfelt') {
    const n = kind === 'doorfelt' ? 2 : 3, cols = kind === 'doorfelt' ? [CR.charcoal, shadeHex(CR.charcoal, 1.3)] : [tint, CR.oatmeal, shadeHex(tint, 1.25)];
    for (let k = 0; k < n; k++) { D.mat('felt', cols[k % cols.length]); bx(D, ax, p + (k % 2) * 0.01, y + k * (0.24 / n), q, 0.42, 0.24 / n - 0.004, 0.32); }
    D.mat('paper', CR.paper); const t = at(ax, p, q, 0.2, 0.17); D.box(t[0] - 0.02, y + 0.05, t[1] - 0.02, t[0] + 0.02, y + 0.11, t[1] + 0.02);
  } else if (kind === 'trumpet') {
    D.mat('cast', '#c09048', { rough: -0.3 }); D.lathe(p, q, [[0.12, y], [0.11, y + 0.02], [0.05, y + 0.1], [0.02, y + 0.24], [0.014, y + 0.3], [0.02, y + 0.33], [0, y + 0.335]], { segs: 8, capBottom: false });
  } else if (kind === 'sewing') {
    D.mat('paint', '#2a2a2e', { rough: -0.2 }); bx(D, ax, p, y, q, 0.44, 0.05, 0.22); const a = at(ax, p, q, 0.15, 0); D.box(a[0] - 0.05, y + 0.05, a[1] - 0.05, a[0] + 0.05, y + 0.28, a[1] + 0.05);
    const t = at(ax, p, q, -0.02, 0); bx(D, ax, t[0], y + 0.22, t[1], 0.36, 0.07, 0.08); const n = at(ax, p, q, -0.17, 0); D.box(n[0] - 0.02, y + 0.1, n[1] - 0.02, n[0] + 0.02, y + 0.22, n[1] + 0.02);
    D.mat('cast', CR.gold, { rough: -0.3 }); bx(D, ax, t[0], y + 0.25, t[1] + (ax === 'p' ? -0.041 : 0), 0.2, 0.012, 0.002);
  } else if (kind === 'net') {
    D.mat('paint', CR.primrose, { rough: 0.2 }); D.ball(p, y + 0.13, q, 0.12, 0.12, { segs: 7, rings: 5 });
    D.mat('weave', '#d8cdb8'); for (let k = 0; k < 4; k++) { const t = k / 4 * Math.PI; D.tube([[p + Math.cos(t) * 0.14, y + 0.02, q + Math.sin(t) * 0.14], [p, y + 0.3, q], [p - Math.cos(t) * 0.14, y + 0.02, q - Math.sin(t) * 0.14]], 0.004, { segs: 3 }); }
  } else if (kind === 'readlamp') {
    D.mat('cast', CR.bronze); D.cyl(p, y, q, 0.08, 0.025, { segs: 7 }); D.tube([[p, y + 0.02, q], [p, y + 0.36, q]], 0.008, { segs: 4 });
    D.mat('felt', o.shade || CR.oatmeal); D.lathe(p, q, [[0.12, y + 0.3], [0.07, y + 0.48], [0, y + 0.485]], { segs: 7, capBottom: false });
  } else if (kind === 'cane') {
    if (o.stand !== false) { D.mat('glaze', CR.slate); D.lathe(p, q, [[0.1, y], [0.11, y + 0.3], [0.1, y + 0.32], [0, y + 0.03]], { segs: 7, capTop: false }); }
    D.mat('wood', '#7a5534', { rough: -0.1 }); for (let k = o.k0 || 0; k < (o.k1 === undefined ? 3 : o.k1); k++) { const a = at(ax, p, q, (k - 1) * 0.05, (k % 2) * 0.03); D.tube([[a[0], y + 0.02, a[1]], [a[0], y + 0.8, a[1]], [a[0] + 0.05, y + 0.88, a[1]], [a[0] + 0.1, y + 0.84, a[1]]], 0.011, { segs: 4 }); }
  } else if (kind === 'glass') {
    D.mat('cast', CR.bronze); D.lathe(p, q, [[0.05, y], [0.055, y + 0.012], [0.045, y + 0.012], [0.04, y]], { segs: 8, capTop: false, capBottom: false });
    D.mat('glaze', '#dfe8e8', { rough: -0.4 }); D.cyl(p, y + 0.004, q, 0.045, 0.004, { segs: 8 });
    D.mat('wood', '#4a3426'); const a = at(ax, p, q, 0.06, 0), b = at(ax, p, q, 0.15, 0); D.tube([[a[0], y + 0.008, a[1]], [b[0], y + 0.008, b[1]]], 0.009, { segs: 5 });
  } else if (kind === 'stool') {
    D.mat('wood', '#8a6a48'); bx(D, ax, p, y + 0.36, q, 0.4, 0.03, 0.3); const s2 = at(ax, p, q, -0.06, 0.08); bx(D, ax, s2[0], y + 0.18, s2[1], 0.28, 0.03, 0.14);
    for (const u of [-0.17, 0.17]) for (const v of [-0.12, 0.12]) { const c = at(ax, p, q, u, v); D.box(c[0] - 0.015, y, c[1] - 0.015, c[0] + 0.015, y + 0.36, c[1] + 0.015); }
  } else if (kind === 'worklamp') {
    D.mat('paint', '#3a3a40'); D.cyl(p, y, q, 0.07, 0.05, { segs: 7 }); D.cyl(p, y + 0.27, q, 0.06, 0.03, { segs: 7 });
    D.mat('glaze', '#f0e8c8', { rough: -0.3 }); D.cyl(p, y + 0.05, q, 0.05, 0.22, { segs: 7 });
    D.mat('cast', '#4a4a50'); for (let k = 0; k < 4; k++) { const t = k / 4 * Math.PI * 2; D.tube([[p + Math.cos(t) * 0.065, y + 0.05, q + Math.sin(t) * 0.065], [p + Math.cos(t) * 0.065, y + 0.27, q + Math.sin(t) * 0.065]], 0.005, { segs: 3 }); }
    D.tube([[p, y + 0.3, q], [p, y + 0.36, q], [p + 0.03, y + 0.38, q]], 0.006, { segs: 4 });
  } else if (kind === 'ladder') {
    // hung on its side on two brackets: rails along the rack, rungs across, 2.2 m
    D.mat('wood', '#a8865a', { rough: -0.05 });
    for (const v of [0, 0.42]) { const a = at(ax, p, q, -1.1, 0), b = at(ax, p, q, 1.1, 0); D.box(Math.min(a[0], b[0]) - (ax === 'q' ? 0.02 : 0), y + v, Math.min(a[1], b[1]) - (ax === 'p' ? 0.02 : 0), Math.max(a[0], b[0]) + (ax === 'q' ? 0.02 : 0), y + v + 0.06, Math.max(a[1], b[1]) + (ax === 'p' ? 0.02 : 0)); }
    for (let k = 0; k < 8; k++) { const c = at(ax, p, q, -0.98 + k * 0.28, 0); D.box(c[0] - (ax === 'p' ? 0.016 : 0.012), y + 0.06, c[1] - (ax === 'p' ? 0.012 : 0.016), c[0] + (ax === 'p' ? 0.016 : 0.012), y + 0.42, c[1] + (ax === 'p' ? 0.012 : 0.016)); }
    D.mat('paper', CR.paper); const t = at(ax, p, q, 0.8, 0.03); D.box(t[0] - 0.03, y - 0.1, t[1] - 0.03, t[0] + 0.03, y, t[1] + 0.03);
  } else if (kind === 'table') {
    // folded, standing on its edge in the rack
    D.mat('wood', '#7a5a3e', { rough: -0.05 }); bx(D, ax, p, y, q, 1.4, 0.78, 0.04);
    D.mat('wood', '#5a4030'); for (const u of [-0.55, 0.55]) { const c = at(ax, p, q, u, 0.04); D.box(c[0] - 0.03, y + 0.06, c[1] - 0.03, c[0] + 0.03, y + 0.72, c[1] + 0.03); }
  } else if (kind === 'cot') {
    D.mat('cast', '#50627a'); for (const u of [-0.48, 0.48]) { const c = at(ax, p, q, u, 0); D.box(c[0] - 0.02, y, c[1] - 0.02, c[0] + 0.02, y + 0.9, c[1] + 0.02); }
    D.mat('felt', o.tint || CR.oatmeal); bx(D, ax, p, y + 0.05, q, 0.92, 0.82, 0.05);
  } else if (kind === 'chair') {
    D.mat('wood', '#6a4a32'); for (const u of [-0.2, 0.2]) { const c = at(ax, p, q, u, 0); D.box(c[0] - 0.02, y, c[1] - 0.02, c[0] + 0.02, y + 0.85, c[1] + 0.02); }
    D.mat('cane', '#d9c08a'); bx(D, ax, p, y + 0.4, q, 0.4, 0.4, 0.03); D.mat('wood', '#6a4a32'); bx(D, ax, p, y + 0.68, q, 0.4, 0.12, 0.03);
  }
}
