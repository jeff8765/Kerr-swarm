// Props for Sloe's court middles: the grove's birches and yews, a grit ring raked in circles, a slate stake, the
// horn stand's canopy and trestles. Drawn at the origin, feet on y = 0, front toward +z.
import { defineProp } from '../../world/props.js';
import { shadeHex } from '../../core/util.js';
import { SL } from './lots_centre_props.js';

const R = (s) => { let x = (s * 9973 + 7) % 2147483647; return () => { x = (x * 16807) % 2147483647; return (x % 100000) / 100000; }; };

// A birch: a pale stem with dark marks, a few rising branches, a light crown under the court ceiling.
// p: { h (to the crown's top), seed, crown (green), bark }
defineProp('sloe.birch', (g, p) => {
  const H = p.h || 12, r = R(p.seed || 1), tr = 0.09 + H * 0.004, lean = (r() - 0.5) * 0.5, cx = lean, cz = (r() - 0.5) * 0.4;
  g.mat('paper', p.bark || '#ebe8de');
  g.tube([[0, 0, 0], [cx * 0.3, H * 0.35, cz * 0.3], [cx * 0.7, H * 0.68, cz * 0.7], [cx, H * 0.92, cz]], [tr * 1.3, tr, tr * 0.7, tr * 0.25], { segs: 7 });
  g.mat('paint', '#2b2a26');
  for (let i = 0; i < 9; i++) { const y = 0.5 + r() * H * 0.55, t = y / H, a = r() * 6.28, rr = tr * (1.25 - t * 0.6); g.at(cx * t, y, cz * t, a); g.box(-rr * 0.6, 0, rr - 0.004, rr * 0.6, 0.03 + r() * 0.04, rr + 0.004); g.pop(); }
  g.mat('bark', '#8a7a62');
  const nb = 6, cy = H * 0.72, crown = 1.3 + H * 0.06;
  for (let i = 0; i < nb; i++) { const a = i / nb * 6.28 + r(), y0 = H * (0.45 + 0.3 * r()), len = crown * (0.7 + 0.4 * r()), t = y0 / H; g.tube([[cx * t, y0, cz * t], [cx * t + Math.cos(a) * len * 0.5, y0 + len * 0.6, cz * t + Math.sin(a) * len * 0.5], [cx * t + Math.cos(a) * len, y0 + len * 0.95, cz * t + Math.sin(a) * len]], [tr * 0.35, tr * 0.2, tr * 0.06], { segs: 4 }); }
  g.mat('grass', p.crown || '#9ab07a', { rough: 0.2, shade: 'foliage' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + r(), rr = i === 0 ? 0 : crown * (0.45 + 0.25 * r()), yy = cy + (r() - 0.3) * crown * 1.3, br = crown * (i === 0 ? 0.42 : 0.26 + 0.1 * r()); g.ball(cx + Math.cos(a) * rr, Math.min(H - br, yy), cz + Math.sin(a) * rr, br, br * 1.35, br, { segs: 7, rings: 5 }); }
  return { solid: [[-tr * 1.4, 0, -tr * 1.4, tr * 1.4, 2.2, tr * 1.4]], tier: 's', cast: true };
});

// An old yew: a thick red-brown trunk in several stems, a dark broad crown down nearly to the ground.
// p: { h, w, seed }
defineProp('sloe.yew', (g, p) => {
  const H = p.h || 6.5, W = p.w || 2.6, r = R(p.seed || 3);
  g.mat('bark', '#6b3f2a');
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + r(), d = 0.12; g.tube([[Math.cos(a) * d, 0, Math.sin(a) * d], [Math.cos(a) * d * 2.5, H * 0.3, Math.sin(a) * d * 2.5], [Math.cos(a) * d * 3.5, H * 0.55, Math.sin(a) * d * 3.5]], [0.24, 0.17, 0.08], { segs: 7 }); }
  g.mat('grass', p.crown || '#2f3d36', { rough: 0.25, shade: 'foliage' });
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + r(), rr = i < 2 ? 0 : W * (0.45 + 0.25 * r()), yy = i === 0 ? H * 0.6 : i === 1 ? H * 0.82 : H * (0.3 + 0.35 * r()), br = i < 2 ? W * 0.75 : W * (0.42 + 0.15 * r()); g.ball(Math.cos(a) * rr, yy, Math.sin(a) * rr, br, br * 0.85, br, { segs: 8, rings: 5 }); }
  return { solid: [[-0.5, 0, -0.5, 0.5, 2.0, 0.5]], tier: 's', cast: true };
});

// A ring of pale grit raked in circles round a tree: low ridges, a timber edge. p: { r, grit }
defineProp('sloe.grit', (g, p) => {
  const rad = p.r || 1.8, c = p.grit || SL.grit, n = Math.max(3, Math.round(rad / 0.22)), prof = [[rad + 0.06, 0.0], [rad + 0.06, 0.07], [rad, 0.07]];
  g.mat('bark', '#5f5044'); g.lathe(0, 0, prof, { segs: 32 });
  const pr = []; for (let i = n; i >= 1; i--) { const x = rad * i / n; pr.push([x, 0.03]); pr.push([x - rad / n * 0.5, 0.045]); }
  pr.push([0.25, 0.03]);
  g.mat('sand', c); g.lathe(0, 0, pr, { segs: 32 });
  return { tier: 'd', cast: false };
});

// A slate stake: a slate on a yew stake, angled to be read standing. Text goes on as a sign. p: { h }
defineProp('sloe.stake', (g, p) => {
  const h = p.h || 1.0;
  g.mat('wood', SL.yew); g.box(-0.03, 0, -0.03, 0.03, h - 0.1, 0.03);
  g.push(); g.move(0, h, 0); g.rotX(-0.35);
  g.mat('wood', SL.frame); g.box(-0.24, -0.17, -0.025, 0.24, 0.17, 0.0, { bevel: 0.006 });
  g.mat('slate', SL.slate); g.box(-0.215, -0.145, 0.0, 0.215, 0.145, 0.006);
  g.pop();
  return { solid: [[-0.05, 0, -0.05, 0.05, h, 0.05]], tier: 's' };
});

// A canvas canopy on four poles: w along x, d along z, h to the eaves. p: { w, d, h, cloth }
defineProp('sloe.canopy', (g, p) => {
  const w = p.w || 12, d = p.d || 4, h = p.h || 3.4, c = p.cloth || SL.vermilion;
  g.mat('wood', '#5a3a26'); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * w / 2 - 0.06, 0, sz * d / 2 - 0.06, sx * w / 2 + 0.06, h + 0.5, sz * d / 2 + 0.06);
  g.box(-w / 2, h + 0.95, -0.05, w / 2, h + 1.05, 0.05);
  g.mat('weave', c);
  g.sheet([-w / 2 - 0.3, h, -d / 2 - 0.3], [w / 2 + 0.3, h, -d / 2 - 0.3], [w / 2 + 0.3, h + 1.0, 0], [-w / 2 - 0.3, h + 1.0, 0], { nu: 8, nv: 2, ripple: 0.05 });
  g.sheet([-w / 2 - 0.3, h + 1.0, 0], [w / 2 + 0.3, h + 1.0, 0], [w / 2 + 0.3, h, d / 2 + 0.3], [-w / 2 - 0.3, h, d / 2 + 0.3], { nu: 8, nv: 2, ripple: 0.05 });
  g.mat('weave', shadeHex(c, 0.85)); for (const sz of [-1, 1]) for (let x = -w / 2; x < w / 2 - 0.1; x += 0.5) g.box(x, h - 0.28, sz * (d / 2 + 0.3) - 0.01, x + 0.25, h, sz * (d / 2 + 0.3) + 0.01);
  const posts = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) posts.push([sx * w / 2, sz * d / 2, 0.08, 0, h]);
  return { posts, tier: 's', cast: true };
});

// A trestle: two splayed legs and a rail, w wide, h high. p: { w, h }
defineProp('sloe.trestle', (g, p) => {
  const w = p.w || 0.9, h = p.h || 0.85;
  g.mat('wood', '#7a5236');
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) g.tube([[sx * w / 2, 0, sz * 0.32], [sx * w / 2 * 0.8, h, sz * 0.05]], 0.03, { segs: 4 });
  g.box(-w / 2, h - 0.06, -0.06, w / 2, h, 0.06, { bevel: 0.01 });
  g.mat('felt', SL.bloom); g.box(-0.2, h, -0.08, 0.2, h + 0.03, 0.08);
  return { solid: [[-w / 2, 0, -0.32, w / 2, h, 0.32]], tier: 's' };
});

// The long horn of the horn stand: a straight conical bore of len metres along +x from the mouthpiece (x = 0) to a
// wide bell, banded in brass every metre and a half. p: { len, bell, wood }
defineProp('sloe.longhorn', (g, p) => {
  const len = p.len || 10, b = p.bell || 0.32, n = 8, pts = [], rr = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([t * (len - 0.5), 0, 0]); rr.push(0.022 + Math.pow(t, 2.2) * (b * 0.35)); }
  g.mat('wood', p.wood || '#8a6240', { rough: -0.1 }); g.tube(pts, rr, { segs: 10 });
  g.mat('cast', SL.brass, { rough: -0.25 });
  for (let x = 1.0; x < len - 0.6; x += 1.5) { const t = x / (len - 0.5), r0 = 0.022 + Math.pow(t, 2.2) * (b * 0.35) + 0.006; g.push(); g.move(x, 0, 0); g.rotZ(-Math.PI / 2); g.lathe(0, 0, [[r0, -0.03], [r0, 0.03]], { segs: 10 }); g.pop(); }
  g.push(); g.move(len - 0.5, 0, 0); g.rotZ(-Math.PI / 2);
  g.lathe(0, 0, [[b * 0.35 + 0.022, 0], [b * 0.55, 0.25], [b * 0.85, 0.42], [b, 0.5]], { segs: 18, capTop: false, capBottom: false });
  g.pop();
  g.tube([[-0.08, 0, 0], [0.02, 0, 0]], [0.018, 0.024], { segs: 8 });
  return { tier: 's', cast: true };
});

// for importers that only need the props defined
export const MIDDLE_PROPS = ['sloe.birch', 'sloe.yew', 'sloe.grit', 'sloe.stake', 'sloe.canopy', 'sloe.trestle', 'sloe.longhorn'];
