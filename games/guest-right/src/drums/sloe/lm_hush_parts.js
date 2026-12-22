// Hush's plan and props (content/drums/sloe.md, section 6). A block on deck 121 with a wood where a court would be:
// 200 m long spinward, 56 m across, four decks (16 m) tall. The Quiet Arcade runs along the front side (z < -20), the
// wood fills the middle, the hall closes its spinward end, and three decks of flats look in from felt-faced galleries
// on the back side. The cab lobby is at the Arcade's anti end.
//
// Frame 'sloe-hush': x spinward, z toward the back cap, y up; deck 121 at y = 0.
import { defineProp } from '../../world/props.js';

export const REGION = 'sloe-hush';
export const HU = { x0: 0, x1: 200, z0: -28, z1: 28, h: 16 };
export const ARC = { x0: 0, x1: 168, back: -28, front: -24, col: -20, h: 4, bay: 8 };
export const WOOD = { x0: 0, x1: 168, z0: -20, z1: 22 };
export const GAL = { z: 22, back: 25, decks: [0, 4, 8, 12] };
export const HALL = { x0: 168, x1: 200, z0: -28, z1: 28, h: 8, tables: [173, 178.5, 184, 189.5, 195], t0: -12.4, len: 24.8, pass: 198.4 };
export const LOBBY = { x0: -9, x1: 0, z0: -28, z1: -20, h: 3.6 };
export const SPAWN = { x: -1.2, z: -22.6, yaw: 1.92 };
export const SHED = { x: 7.5, z: 14.5 };
export const RAKE_RING = { x: 13.5, z: 7.0, r: 2.2 };
export const C = {
  felt: '#4a4f6b', feltLt: '#6b6f84', lichen: '#8a9a84', moss: '#55624c', yew: '#2f3d36', bark: '#5f5044', birch: '#dcdccf',
  grit: '#c9c4b4', oat: '#cfc6b0', slate: '#2e3438', chalk: '#eceae0', red: '#b0463a', wash: '#dedad0', cork: '#a8865c',
  earth: '#4a4a3c', path: '#6b5a48', brass: '#b8913a', warm: '#ffcf8a',
};
export const ENV_WOOD = { exposure: 0.95, autoKey: 0.12, bloom: 0.07, warmth: -0.04, contrast: 1.04, saturation: 0.86 };
export const ENV_ARCADE = { exposure: 1.0, autoKey: 0.15, bloom: 0.03, warmth: 0.04, contrast: 1.02, saturation: 0.9 };
export const ENV_HALL = { exposure: 1.0, autoKey: 0.16, bloom: 0.08, warmth: 0.18, contrast: 1.06, saturation: 1.0 };

// the bark path from the Arcade's hanging to the hall's door, rising with the floor
export const PATH = [[4, -18.6], [14, -14], [26, -6], [40, -2], [56, 3], [72, 5], [88, 2], [104, -3], [120, -4], [136, 0], [152, 2], [167.6, 0]];

// ---------------------------------------------------------------------------------------------------------------
// props
// ---------------------------------------------------------------------------------------------------------------
// A felt hanging on a rod between two columns, w wide (along x), h tall. open 0 hangs closed; 1 is drawn aside
// against the +x column. p: { w, h, open, col }
defineProp('sloe.hush-hanging', (g, p) => {
  const w = p.w || 7.2, h = p.h || 3.6, o = p.open || 0, col = p.col || C.felt;
  g.mat('cast', C.brass, { rough: -0.2 }); g.tube([[-w / 2, h + 0.08, 0], [w / 2, h + 0.08, 0]], 0.02, { segs: 6 });
  g.mat('felt', col);
  const ww = Math.max(0.5, w * (1 - o)), x0 = w / 2 - ww, n = Math.max(3, Math.round(ww / 0.35));
  for (let i = 0; i < n; i++) {
    const a = x0 + ww * i / n, b = x0 + ww * (i + 1) / n, dz = (i % 2 ? 1 : -1) * (o > 0.5 ? 0.12 : 0.05);
    g.sheet([a, 0.02, dz], [b, 0.02, -dz], [b, h, -dz * 0.6], [a, h, dz * 0.6], { nu: 1, nv: 2, ripple: 0.01 });
    g.sheet([b, 0.02, -dz], [a, 0.02, dz], [a, h, dz * 0.6], [b, h, -dz * 0.6], { nu: 1, nv: 2, ripple: 0.01 });
  }
  if (o > 0.5) { g.mat('weave', '#b8a77a'); g.box(x0 - 0.02, 1.15, -0.16, w / 2 + 0.02, 1.22, 0.16); }
  return { tier: 's', cast: false };
});

// A long table of forty a side (0.62 m a place) running along z from 0 to L, benches both sides. p: { L }
defineProp('sloe.hush-table', (g, p) => {
  const L = p.L || 24.8, w = 0.86, hw = w / 2;
  g.mat('wood', '#7a5a3e'); g.box(-hw, 0.72, 0, hw, 0.76, L, { bevel: 0.01 });
  g.mat('wood', '#5f4632'); for (let z = 0.3; z < L; z += 2.4) { g.box(-hw + 0.08, 0, z, -hw + 0.14, 0.72, z + 0.06); g.box(hw - 0.14, 0, z, hw - 0.08, 0.72, z + 0.06); }
  g.box(-0.04, 0.12, 0.3, 0.04, 0.18, L - 0.3);
  // felt runner down the middle, so a bowl set down makes no sound
  g.mat('felt', C.lichen); g.box(-0.16, 0.76, 0.1, 0.16, 0.765, L - 0.1, { faces: 'Y' });
  for (const sx of [-1, 1]) {
    const bx = sx * (hw + 0.38);
    g.mat('wood', '#7a5a3e'); g.box(bx - 0.15, 0.42, 0, bx + 0.15, 0.46, L, { bevel: 0.008 });
    g.mat('felt', C.felt); g.box(bx - 0.14, 0.46, 0.02, bx + 0.14, 0.475, L - 0.02, { faces: 'Y' });
    g.mat('wood', '#5f4632'); for (let z = 0.4; z < L; z += 2.4) g.box(bx - 0.1, 0, z, bx + 0.1, 0.42, z + 0.05);
  }
  return { tier: 's', solid: [[-hw, 0, 0, hw, 0.76, L], [-hw - 0.55, 0, 0, -hw - 0.21, 0.46, L], [hw + 0.21, 0, 0, hw + 0.55, 0.46, L]] };
});

// A rack of rakes against a shed wall: n wooden rakes, heads up. p: { n }
defineProp('sloe.hush-rakes', (g, p) => {
  const n = p.n || 14;
  for (let i = 0; i < n; i++) {
    const x = -n * 0.09 + i * 0.18, lean = 0.12;
    g.mat('wood', '#8a6a4a'); g.tube([[x, 0, 0.05], [x, 1.9, -lean]], 0.014, { segs: 5 });
    g.mat('wood', '#6a4a32'); g.box(x - 0.22, 1.9, -lean - 0.03, x + 0.22, 1.95, -lean + 0.03);
    g.mat('wood', '#5a3a26'); for (let k = -4; k <= 4; k++) g.box(x + k * 0.05 - 0.006, 1.95, -lean - 0.006, x + k * 0.05 + 0.006, 2.05, -lean + 0.006);
  }
  return { tier: 's', cast: false };
});

// A flat disc with an atlas picture on it (a raked ring of grit seen from above), face up at y. The picture's centre
// is the disc's centre.
export function discDecal(g, r, cx, y, cz, R, segs = 40) {
  const u0 = R.u0, u1 = R.u1, v0 = R.v0, v1 = R.v1, uc = (u0 + u1) / 2, vc = (v0 + v1) / 2, ur = (u1 - u0) / 2, vr = (v1 - v0) / 2;
  const c = g.v(cx, y, cz, 0, 1, 0, uc, vc, 1, true), ring = [];
  for (let i = 0; i <= segs; i++) { const a = i / segs * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); ring.push(g.v(cx + ca * r, y, cz + sa * r, 0, 1, 0, uc + ca * ur, vc - sa * vr, 1, true)); }
  for (let i = 0; i < segs; i++) g.tri(c, ring[i + 1], ring[i]);
}
