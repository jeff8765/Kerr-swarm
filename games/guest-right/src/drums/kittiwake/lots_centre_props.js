// Kittiwake's centres (centre.bench, centre.loft): the props they stamp. Front toward +z, feet on y = 0.
// Pale ash for wood, wingtip for metal, bird colours (the Pattern Book's) for linings, lids and tags; walls and frames
// come from the region's palettes in the builders, not here.
import { defineProp } from '../../world/props.js';
import { shadeHex, mixHex } from '../../core/util.js';

// the drum's own colours (content/drums/kittiwake.md, section 2)
export const KW = {
  wingtip: '#1e2328', slate: '#5e6b78', pale: '#d6dde6', under: '#fbfdff', mist: '#b9c2cc', kingfisher: '#1d6fa5', goldfinch: '#e3b52e',
  robin: '#c65a32', fawn: '#b49283', jay: '#3f6fc0', greenfinch: '#6f8f3a', rose: '#c47a8a', cord: '#e8e2d0', red: '#e8563a', ash: '#c9b896',
  charcoal: '#2b3138', grey: '#8f99a3',
};
export const BIRDS = [KW.kingfisher, KW.goldfinch, KW.robin, KW.jay, KW.greenfinch, KW.rose, KW.red, KW.fawn];

// A lidded pot held on the 65 degree loop. p: { r, h, lid }
defineProp('kittiwake.ctr-pot', (g, p) => {
  const r = p.r || 0.2, h = p.h || 0.34;
  g.mat('brushed', '#c3c8cc', { rough: 0.2 }); g.lathe(0, 0, [[r * 0.92, 0], [r, 0.03], [r, h], [r + 0.012, h + 0.01]], { segs: 12, capTop: false });
  g.mat('glaze', p.lid || KW.kingfisher); g.lathe(0, 0, [[r + 0.014, h + 0.008], [r * 0.6, h + 0.05], [0.03, h + 0.07], [0.034, h + 0.1], [0, h + 0.105]], { segs: 12, capBottom: false, capTop: false });
  g.mat('cast', KW.wingtip); for (const s of [-1, 1]) g.box(s * r - (s > 0 ? 0 : 0.045), h - 0.08, -0.03, s * r + (s > 0 ? 0.045 : 0), h - 0.055, 0.03);
  return { posts: [[0, 0, r, 0, h]], tier: 's' };
});

// The tea urn of a terrace bench, 112 years old: brass, a mend round its belly, a tap, a gauge glass. p: { h }
defineProp('kittiwake.ctr-urn', (g, p) => {
  const h = p.h || 0.78, r = 0.26;
  g.mat('cast', '#b08a45', { rough: -0.25 });
  g.lathe(0, 0, [[0.2, 0], [0.24, 0.04], [0.16, 0.08], [r, 0.12], [r * 1.04, h * 0.45], [r, h * 0.82], [0.12, h * 0.94], [0.05, h], [0.06, h + 0.04], [0, h + 0.05]], { segs: 14 });
  g.mat('cast', '#8a6a35'); g.lathe(0, 0, [[r * 1.05, h * 0.5], [r * 1.06, h * 0.54], [r * 1.05, h * 0.58]], { segs: 14, capBottom: false, capTop: false });
  g.mat('cast', '#c9a65a', { rough: -0.3 }); g.tube([[0, h * 0.2, r], [0, h * 0.2, r + 0.09], [0, h * 0.15, r + 0.12]], 0.018, { segs: 6 });
  g.mat('wood', '#3a2a20'); g.box(-0.035, h * 0.2 + 0.01, r + 0.03, 0.035, h * 0.2 + 0.03, r + 0.06);
  g.mat('plain', '#e8eef2', { rough: -0.4 }); g.box(r * 0.55, h * 0.25, r * 0.78, r * 0.62, h * 0.7, r * 0.85);
  for (const s of [-1, 1]) { g.mat('wood', '#3a2a20'); g.box(s * (r + 0.02) - 0.02, h * 0.7, -0.03, s * (r + 0.02) + 0.02, h * 0.74, 0.03); }
  return { posts: [[0, 0, r, 0, h]], tier: 's' };
});

// A supper tin with a coloured lid and a paper label. p: { lid, w }
defineProp('kittiwake.ctr-tin', (g, p) => {
  const w = p.w || 0.22, d = 0.15, h = 0.09;
  g.mat('brushed', '#b4bac0', { rough: 0.25 }); g.box(-w / 2, 0, -d / 2, w / 2, h, d / 2, { bevel: 0.008 });
  g.mat('paint', p.lid || KW.kingfisher, { rough: -0.1 }); g.box(-w / 2 - 0.005, h, -d / 2 - 0.005, w / 2 + 0.005, h + 0.022, d / 2 + 0.005, { bevel: 0.006 });
  g.mat('paper', '#f2eee2'); g.box(-w * 0.3, h * 0.3, d / 2, w * 0.3, h * 0.75, d / 2 + 0.002, { faces: 'Z' });
  return { cast: false };
});

// A long workbench: a thick ash top, a drawer run, a shelf of offcuts underneath. p: { len, top, body }
defineProp('kittiwake.ctr-workbench', (g, p) => {
  const L = p.len || 3, d = 0.78, h = 0.9, top = p.top || KW.ash, body = p.body || KW.slate;
  g.mat('wood', top, { rough: -0.05 }); g.box(-L / 2, h - 0.07, -d / 2, L / 2, h, d / 2, { bevel: 0.01 });
  g.mat('paint', body); for (const x of [-L / 2 + 0.05, L / 2 - 0.11]) g.box(x, 0, -d / 2 + 0.05, x + 0.06, h - 0.07, d / 2 - 0.05);
  g.box(-L / 2 + 0.05, 0.12, -d / 2 + 0.06, L / 2 - 0.05, 0.15, d / 2 - 0.06);
  g.box(-L / 2 + 0.1, h - 0.26, d / 2 - 0.06, L / 2 - 0.1, h - 0.08, d / 2 - 0.04);
  g.mat('cast', '#9aa4ac'); for (let x = -L / 2 + 0.35; x < L / 2 - 0.2; x += 0.6) g.box(x - 0.06, h - 0.18, d / 2 - 0.04, x + 0.06, h - 0.16, d / 2 - 0.02);
  g.mat('wood', shadeHex(top, 0.85)); for (let x = -L / 2 + 0.3; x < L / 2 - 0.3; x += 0.42) g.box(x, 0.15, -0.2, x + 0.3, 0.15 + 0.05 + (Math.abs(x * 7) % 3) * 0.03, 0.12);
  return { solid: [[-L / 2, 0, -d / 2, L / 2, h, d / 2]], tier: 's' };
});

// A bench vice, wingtip iron with an ash handle.
defineProp('kittiwake.ctr-vice', (g) => {
  g.mat('cast', KW.wingtip, { rough: 0.1 }); g.box(-0.09, 0, -0.06, 0.09, 0.1, 0.06, { bevel: 0.01 }); g.box(-0.08, 0.02, 0.06, 0.08, 0.1, 0.1);
  g.mat('cast', '#7f8a94'); g.tube([[0, 0.05, 0.1], [0, 0.05, 0.22]], 0.01, { segs: 6 });
  g.mat('wood', KW.ash); g.tube([[-0.11, 0.05, 0.22], [0.11, 0.05, 0.22]], 0.012, { segs: 6 });
  return { cast: false };
});

// A tool board: pegboard, the outline of every tool painted on it, most of the tools home. p: { w, ground, line }
defineProp('kittiwake.ctr-toolboard', (g, p) => {
  const w = p.w || 2.2, h = 1.0;
  g.mat('panel', p.ground || KW.pale); g.box(-w / 2, 0, -0.02, w / 2, h, 0);
  const line = p.line || KW.red, n = Math.floor(w / 0.24);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.16 + i * (w - 0.3) / Math.max(1, n - 1), long = i % 3 === 0, y0 = long ? 0.18 : 0.42, y1 = long ? 0.85 : 0.82;
    g.mat('paint', line); g.box(x - 0.035, y0, 0.0, x + 0.035, y1, 0.004, { faces: 'Z' });
    if (i % 5 === 3) continue;                                          // that one is out on a bench
    g.mat(i % 2 ? 'cast' : 'wood', i % 2 ? '#8a949c' : KW.ash); g.box(x - 0.022, y0 + 0.04, 0.004, x + 0.022, y1 - 0.04, 0.03);
    if (i % 3 === 1) { g.mat('cast', '#5e6b78'); g.box(x - 0.06, y1 - 0.1, 0.006, x + 0.06, y1 - 0.04, 0.035); }
  }
  return { cast: false, tier: 's' };
});

// A small lathe on its stand: bed, headstock, tailstock, motor and belt guard, a chuck, a turned rung in it.
defineProp('kittiwake.ctr-lathe', (g, p) => {
  const L = 1.3;
  g.mat('paint', p.body || KW.slate); g.box(-L / 2, 0, -0.25, -L / 2 + 0.3, 0.82, 0.25, { bevel: 0.015 }); g.box(L / 2 - 0.3, 0, -0.25, L / 2, 0.82, 0.25, { bevel: 0.015 });
  g.box(-L / 2, 0.15, -0.2, L / 2, 0.2, 0.2);
  g.mat('cast', '#8a949c', { rough: -0.1 }); g.box(-L / 2, 0.82, -0.12, L / 2, 0.9, 0.12, { bevel: 0.008 });
  g.mat('paint', p.body || KW.slate); g.box(-L / 2 + 0.02, 0.9, -0.14, -L / 2 + 0.3, 1.2, 0.14, { bevel: 0.02 }); g.box(L / 2 - 0.22, 0.9, -0.1, L / 2 - 0.05, 1.1, 0.1, { bevel: 0.015 });
  g.mat('paint', KW.robin); g.box(-L / 2 + 0.03, 1.2, -0.06, -L / 2 + 0.28, 1.32, 0.12, { bevel: 0.02 });
  g.mat('cast', '#c3c8cc', { rough: -0.2 }); g.push(); g.move(-L / 2 + 0.3, 1.04, 0); g.rotZ(-Math.PI / 2); g.cyl(0, 0, 0, 0.07, 0.07, { segs: 10 }); g.pop();
  g.mat('wood', KW.ash); g.push(); g.move(-L / 2 + 0.37, 1.04, 0); g.rotZ(-Math.PI / 2); g.lathe(0, 0, [[0.022, 0], [0.03, 0.1], [0.024, 0.2], [0.03, 0.34], [0.022, 0.44]], { segs: 8 }); g.pop();
  g.mat('cast', KW.wingtip); g.box(-0.08, 0.9, -0.2, 0.08, 0.98, 0.16);
  return { solid: [[-L / 2, 0, -0.25, L / 2, 1.2, 0.25]], tier: 's' };
});

// The fabricator in its glass case, on a cabinet: a bed, a gantry, the head, a part half made. p: { body }
defineProp('kittiwake.ctr-fab', (g, p) => {
  const w = 0.9, d = 0.7, ch = 0.85, H = 1.6;
  g.mat('paint', p.body || KW.slate); g.box(-w / 2, 0, -d / 2, w / 2, ch, d / 2, { bevel: 0.012 });
  g.mat('paint', shadeHex(p.body || KW.slate, 1.25)); for (const y of [0.1, 0.45]) g.box(-w / 2 + 0.05, y, d / 2, w / 2 - 0.05, y + 0.3, d / 2 + 0.008, { faces: 'Z' });
  g.mat('cast', KW.wingtip); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * w / 2 - (sx > 0 ? 0.03 : 0), ch, sz * d / 2 - (sz > 0 ? 0.03 : 0), sx * w / 2 + (sx > 0 ? 0 : 0.03), H, sz * d / 2 + (sz > 0 ? 0 : 0.03));
  g.box(-w / 2, H - 0.06, -d / 2, w / 2, H, d / 2);
  g.mat('brushed', '#a9b0b6'); g.box(-0.3, ch + 0.05, -0.25, 0.3, ch + 0.07, 0.25);
  g.mat('cast', '#7f8a94'); g.box(-0.36, ch + 0.5, -0.03, 0.36, ch + 0.54, 0.03); g.box(-0.05, ch + 0.38, -0.05, 0.05, ch + 0.5, 0.05);
  g.mat('diffuser', '#ffb36b', { emissive: 2.5, lamp: false }); g.cyl(0, ch + 0.36, 0, 0.012, 0.02, { segs: 6 });
  g.mat('plain', p.part || KW.mist, { rough: 0.3 }); g.box(-0.12, ch + 0.07, -0.05, 0.12, ch + 0.13, 0.05); g.box(-0.12, ch + 0.07, -0.05, -0.08, ch + 0.2, 0.05);
  g.mat('paper', '#f2eee2'); g.box(-0.2, ch - 0.2, d / 2 + 0.009, 0.05, ch - 0.06, d / 2 + 0.011, { faces: 'Z' });
  const gl = { tint: '#dfeaf0', opacity: 0.14 };
  return { solid: [[-w / 2, 0, -d / 2, w / 2, H, d / 2]], glass: [[-w / 2 + 0.03, ch, d / 2 - 0.015, w / 2 - 0.03, H - 0.06, d / 2 - 0.015, gl], [-w / 2 + 0.015, ch, -d / 2 + 0.03, -w / 2 + 0.015, H - 0.06, d / 2 - 0.03, gl], [w / 2 - 0.015, ch, -d / 2 + 0.03, w / 2 - 0.015, H - 0.06, d / 2 - 0.03, gl]], tier: 's' };
});

// A sewing machine: a wingtip body with a gold line, a wheel, a lamp. p: { line }
defineProp('kittiwake.ctr-sewing', (g, p) => {
  g.mat('paint', KW.wingtip, { rough: -0.25 }); g.box(-0.2, 0, -0.08, 0.2, 0.04, 0.08, { bevel: 0.01 }); g.box(0.1, 0.04, -0.05, 0.18, 0.26, 0.05, { bevel: 0.015 });
  g.box(-0.18, 0.2, -0.045, 0.18, 0.27, 0.045, { bevel: 0.015 }); g.box(-0.18, 0.08, -0.03, -0.13, 0.2, 0.03);
  g.mat('paint', p.line || KW.goldfinch); g.box(-0.16, 0.24, 0.046, 0.14, 0.25, 0.048, { faces: 'Z' });
  g.mat('cast', '#c3c8cc'); g.push(); g.move(0.2, 0.18, 0); g.rotZ(Math.PI / 2); g.cyl(0, 0, 0, 0.055, 0.02, { segs: 10 }); g.pop();
  g.mat('cast', '#c3c8cc'); g.box(-0.16, 0.05, -0.004, -0.155, 0.09, 0.004);
  return { cast: false };
});

// Bolts of cloth lying on a rack, in rows. p: { w, rows, cols: [hex...], grey: bool }
defineProp('kittiwake.ctr-boltrack', (g, p) => {
  const w = p.w || 1.6, rows = p.rows || 3, cols = p.cols || [KW.grey], d = 0.5, rr = 0.075;
  g.mat('wood', KW.ash); for (const x of [-w / 2, w / 2 - 0.05]) g.box(x, 0, -d / 2, x + 0.05, 0.2 + rows * 0.32, d / 2);
  for (let k = 0; k < rows; k++) {
    const y = 0.15 + k * 0.32; g.mat('wood', KW.ash); g.box(-w / 2, y, -d / 2, w / 2, y + 0.03, d / 2);
    const n = Math.floor((w - 0.1) / (rr * 2.1));
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + 0.05 + rr * 1.05 + i * rr * 2.1, c = cols[(i * 3 + k * 5) % cols.length];
      g.mat('weave', p.grey ? mixHex(KW.grey, c, 0.12 + (i % 3) * 0.04) : c); g.push(); g.move(x, y + 0.03 + rr, 0); g.rotX(Math.PI / 2); g.cyl(0, -d / 2 + 0.02, 0, rr, d - 0.04, { segs: 8 }); g.pop();
    }
  }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, 0.2 + rows * 0.32, d / 2]], tier: 's' };
});

// The lost box: a crate with a glove (robin lining), a wooden shuttle, spectacles and a note on top.
defineProp('kittiwake.ctr-lostbox', (g) => {
  g.mat('wood', KW.ash, { rough: 0.1 }); g.box(-0.3, 0, -0.2, 0.3, 0.04, 0.2); for (const s of [-1, 1]) { g.box(-0.3, 0.04, s * 0.2 - 0.02, 0.3, 0.32, s * 0.2); g.box(s * 0.3 - 0.02, 0.04, -0.2, s * 0.3, 0.32, 0.2); }
  g.mat('felt', KW.slate); g.box(-0.22, 0.26, -0.1, 0.0, 0.3, 0.02); g.mat('felt', KW.robin); g.box(-0.02, 0.26, -0.1, 0.04, 0.3, 0.02);
  g.mat('wood', '#7a5a3a'); g.push(); g.move(0.12, 0.29, 0.06); g.rotZ(Math.PI / 2); g.lathe(0, 0, [[0.0, -0.13], [0.025, -0.08], [0.028, 0.08], [0, 0.13]], { segs: 6 }); g.pop();
  g.mat('cast', '#9aa4ac'); g.tube([[0.04, 0.3, -0.12], [0.1, 0.31, -0.12], [0.16, 0.3, -0.12]], 0.006, { segs: 4 });
  g.mat('paper', '#f2eee2'); g.box(-0.1, 0.32, -0.16, 0.08, 0.322, -0.04, { faces: 'Y' });
  return { solid: [[-0.3, 0, -0.2, 0.3, 0.32, 0.2]] };
});

// A coat on a peg: grey outside, the lining turned back at the cuffs and collar to show its colour. p: { lining, grey, len }
defineProp('kittiwake.ctr-coat', (g, p) => {
  const L = p.len || 0.95, c = p.grey || KW.slate, ln = p.lining || KW.kingfisher;
  g.mat('weave', c); g.sheet([-0.2, 0, 0.02], [0.2, 0, 0.02], [0.24, -L, 0.06], [-0.24, -L, 0.06], { nu: 3, nv: 3, ripple: 0.02, rippleN: 3 });
  g.mat('weave', ln); g.sheet([-0.13, 0.01, 0.035], [0.13, 0.01, 0.035], [0.08, -0.16, 0.05], [-0.08, -0.16, 0.05], { nu: 2, nv: 1 });
  for (const s of [-1, 1]) g.box(s * 0.23 - 0.04, -L * 0.62, 0.04, s * 0.23 + 0.04, -L * 0.62 + 0.07, 0.08);
  g.mat('cast', KW.wingtip); g.box(-0.015, -0.02, -0.02, 0.015, 0.02, 0.03);
  return { cast: false };
});

// A plain ash chair with a lining-coloured cushion. p: { wood, seat }
defineProp('kittiwake.ctr-chair', (g, p) => {
  const wood = p.wood || KW.ash;
  g.mat('wood', wood, { rough: -0.05 });
  for (const sx of [-1, 1]) { g.box(sx * 0.19 - 0.02, 0, 0.15, sx * 0.19 + 0.02, 0.43, 0.19); g.box(sx * 0.19 - 0.02, 0, -0.21, sx * 0.19 + 0.02, 0.86, -0.17); }
  g.box(-0.22, 0.42, -0.22, 0.22, 0.45, 0.21, { bevel: 0.01 }); g.box(-0.19, 0.72, -0.21, 0.19, 0.84, -0.18, { bevel: 0.008 });
  g.box(-0.19, 0.15, 0.16, 0.19, 0.18, 0.18);
  if (p.seat) { g.mat('felt', p.seat); g.box(-0.2, 0.45, -0.19, 0.2, 0.48, 0.19, { bevel: 0.01 }); }
  return { posts: [[0, 0, 0.21, 0, 0.47]], spots: [{ type: 'sit', x: 0, y: 0.46, z: 0.02, yaw: 0 }], tier: 's' };
});

// A tall ash stool for a bench or a counter. p: { h, seat }
defineProp('kittiwake.ctr-stool', (g, p) => {
  const h = p.h || 0.68; g.mat('wood', KW.ash);
  for (const a of [0.4, 2.5, 4.6]) g.tube([[Math.cos(a) * 0.15, 0, Math.sin(a) * 0.15], [Math.cos(a) * 0.1, h - 0.03, Math.sin(a) * 0.1]], 0.018, { segs: 5, caps: false });
  g.lathe(0, 0, [[0.16, h - 0.04], [0.16, h], [0, h + 0.005]], { segs: 10 });
  if (p.seat) { g.mat('felt', p.seat); g.lathe(0, 0, [[0.15, h], [0.14, h + 0.025], [0, h + 0.03]], { segs: 10, capBottom: false }); }
  return { posts: [[0, 0, 0.16, 0, h]], spots: [{ type: 'sit', x: 0, y: h, z: 0, yaw: 0 }], tier: 's' };
});

// Balls in a string net, hung on a peg (the league quarters' kit room). p: { cols: [3 hex], n }
defineProp('kittiwake.ctr-ballnet', (g, p) => {
  const cols = p.cols || [KW.goldfinch, KW.greenfinch, KW.under], n = p.n || 5;
  g.mat('weave', KW.cord); g.tube([[0, 0, 0], [0, -0.18, 0.04]], 0.006, { segs: 4, caps: false });
  for (let i = 0; i < n; i++) { const a = i * 2.4, y = -0.32 - Math.floor(i / 3) * 0.2, x = Math.cos(a) * 0.08, z = 0.08 + Math.sin(a) * 0.05; g.mat('felt', cols[i % cols.length]); g.ball(x, y, z, 0.1, 0.1, 0.1, { segs: 10, rings: 7 }); }
  g.mat('weave', KW.cord); g.lathe(0, 0.09, [[0.03, -0.18], [0.19, -0.35], [0.19, -0.6], [0.06, -0.74]], { segs: 8, capBottom: false, capTop: false });
  return { cast: false };
});

// A magnifier lamp on an arm, for a remaking bench: a ring of glass, lit. p: { glow }
defineProp('kittiwake.ctr-magnifier', (g, p) => {
  g.mat('cast', KW.wingtip); g.cyl(0, 0, 0, 0.07, 0.03, { segs: 8 });
  g.tube([[0, 0.03, 0], [0, 0.42, -0.02], [0.02, 0.5, 0.2], [0.02, 0.44, 0.34]], 0.01, { segs: 5 });
  g.mat('paint', p.body || KW.under); g.push(); g.move(0.02, 0.42, 0.36); g.rotX(Math.PI / 2 - 0.5); g.lathe(0, 0, [[0.1, -0.02], [0.11, 0.0], [0.1, 0.02]], { segs: 14 }); g.pop();
  g.mat('diffuser', '#f4f8ff', { emissive: p.glow || 2.2, lamp: true }); g.push(); g.move(0.02, 0.42, 0.36); g.rotX(Math.PI / 2 - 0.5); g.lathe(0, 0, [[0.095, -0.005], [0, -0.004]], { segs: 14, capBottom: false, capTop: false }); g.pop();
  return { cast: false };
});

// A strip lamp's fitting on short hangers (no light of its own: the builders add tubes). p: { len, glow }
defineProp('kittiwake.ctr-strip', (g, p) => {
  const L = p.len || 1.5;
  g.mat('cast', KW.wingtip); for (const x of [-L / 2 + 0.15, L / 2 - 0.15]) g.tube([[x, 0, 0], [x, -0.3, 0]], 0.005, { segs: 4, caps: false });
  g.mat('paint', KW.wingtip); g.box(-L / 2, -0.36, -0.07, L / 2, -0.3, 0.07, { bevel: 0.006 });
  g.mat('diffuser', p.col || '#eef4ff', { emissive: p.glow || 4, lamp: true }); g.box(-L / 2 + 0.03, -0.365, -0.05, L / 2 - 0.03, -0.36, 0.05, { faces: 'y' });
  return { cast: false, tier: 's' };
});

// A warm shade over a table, enamel in a lining colour. p: { col, drop }
defineProp('kittiwake.ctr-shade', (g, p) => {
  const drop = p.drop || 0.8;
  g.mat('cast', KW.wingtip); g.tube([[0, 0, 0], [0, -drop, 0]], 0.006, { segs: 4, caps: false });
  g.mat('paint', p.col || KW.goldfinch, { rough: -0.2 }); g.lathe(0, 0, [[0.24, -drop - 0.16], [0.2, -drop - 0.08], [0.06, -drop - 0.01], [0.03, -drop]], { segs: 12, capBottom: false });
  g.mat('diffuser', '#ffe2b8', { emissive: 4, lamp: true }); g.lathe(0, 0, [[0.23, -drop - 0.155], [0, -drop - 0.12]], { segs: 12, capBottom: false, capTop: false });
  return { cast: false, tier: 's' };
});

// A pair of hire sleeves hung by the wrists from a rail: grey outside, a hand's width of lining showing at the turn-back,
// a tag on a string. p: { lining, grey, len, tag }
defineProp('kittiwake.ctr-sleeves', (g, p) => {
  const L = p.len || 1.05, c = p.grey || KW.grey, ln = p.lining || KW.kingfisher;
  g.mat('cast', KW.wingtip); g.box(-0.16, -0.02, -0.01, 0.16, 0.0, 0.01);
  for (const s of [-1, 1]) {
    const x = s * 0.09;
    g.mat('weave', c); g.sheet([x - 0.05, -0.02, 0.0], [x + 0.05, -0.02, 0.0], [x + 0.13, -L, 0.03], [x - 0.13, -L, 0.03], { nu: 2, nv: 3, ripple: 0.015, rippleN: 2 });
    g.mat('weave', ln); g.sheet([x - 0.05, -0.02, 0.006], [x + 0.05, -0.02, 0.006], [x + 0.058, -0.12, 0.008], [x - 0.058, -0.12, 0.008], { nu: 1, nv: 1 });
  }
  g.mat('paper', p.tag || KW.robin); g.box(0.1, -0.2, 0.012, 0.16, -0.12, 0.016);
  return { cast: false };
});

// The fitting frame: a long padded bench at waist height on which a customer lies face down, two arm boards out to
// the sides, a tape on the rail. p: { pad }
defineProp('kittiwake.ctr-frame', (g, p) => {
  const pad = p.pad || KW.kingfisher, h = 0.92;
  g.mat('wood', KW.ash); for (const z of [-0.95, 0.95]) for (const x of [-0.22, 0.22]) g.box(x - 0.03, 0, z - 0.03, x + 0.03, h - 0.06, z + 0.03);
  g.box(-0.25, 0.25, -1.0, 0.25, 0.29, 1.0);
  g.mat('felt', pad); g.box(-0.24, h - 0.06, -1.05, 0.24, h, 1.05, { bevel: 0.03 });
  g.mat('wood', KW.ash); g.box(-1.1, h - 0.1, -0.55, 1.1, h - 0.07, -0.37);
  g.mat('felt', pad); for (const s of [-1, 1]) g.box(s > 0 ? 0.24 : -1.1, h - 0.07, -0.56, s > 0 ? 1.1 : -0.24, h - 0.03, -0.36, { bevel: 0.015 });
  g.mat('paint', KW.goldfinch); g.box(-1.1, h - 0.069, -0.375, 1.1, h - 0.066, -0.36, { faces: 'Y' });
  g.mat('wood', KW.ash); g.box(-0.08, 0, 1.05, 0.08, 0.5, 1.15);
  return { solid: [[-0.26, 0, -1.06, 0.26, h, 1.06]], tier: 's' };
});

// A cutting table, 6 m by 1.6 m: an ash top marked in centimetres along one edge, trestles, a grey layer of cloth with
// the chalked pattern of a sleeve, shears and a chalk block. p: { len, cloth, chalk }
defineProp('kittiwake.ctr-cut', (g, p) => {
  const L = p.len || 6, d = 1.6, h = 0.9;
  g.mat('wood', KW.ash, { rough: -0.08 }); g.box(-L / 2, h - 0.05, -d / 2, L / 2, h, d / 2, { bevel: 0.01 });
  g.mat('cast', '#b08a45'); g.box(-L / 2 + 0.05, h, d / 2 - 0.04, L / 2 - 0.05, h + 0.002, d / 2 - 0.02, { faces: 'Y' });
  g.mat('paint', KW.slate); for (let x = -L / 2 + 0.4; x < L / 2; x += 1.3) { g.box(x - 0.04, 0, -d / 2 + 0.12, x + 0.04, h - 0.05, -d / 2 + 0.2); g.box(x - 0.04, 0, d / 2 - 0.2, x + 0.04, h - 0.05, d / 2 - 0.12); g.box(x - 0.04, 0.3, -d / 2 + 0.12, x + 0.04, 0.34, d / 2 - 0.12); }
  g.mat('weave', p.cloth || KW.grey); g.box(-L / 2 + 0.6, h, -0.6, L / 2 - 1.4, h + 0.006, 0.55, { faces: 'YxXzZ' });
  g.mat('paint', p.chalk || KW.under); for (const x0 of [-L / 2 + 1.0, -L / 2 + 2.6]) { g.box(x0, h + 0.007, -0.45, x0 + 1.2, h + 0.008, -0.44, { faces: 'Y' }); g.box(x0, h + 0.007, 0.34, x0 + 1.2, h + 0.008, 0.35, { faces: 'Y' }); g.box(x0, h + 0.007, -0.45, x0 + 0.01, h + 0.008, 0.35, { faces: 'Y' }); g.box(x0 + 1.19, h + 0.007, -0.3, x0 + 1.2, h + 0.008, 0.2, { faces: 'Y' }); }
  g.mat('cast', '#8a949c', { rough: -0.2 }); g.box(L / 2 - 1.1, h, 0.1, L / 2 - 0.82, h + 0.012, 0.13); g.box(L / 2 - 1.1, h, 0.16, L / 2 - 0.82, h + 0.012, 0.19);
  g.mat('paint', KW.robin); g.box(L / 2 - 0.86, h, 0.08, L / 2 - 0.72, h + 0.02, 0.21);
  g.mat('plain', '#f4f2ec'); g.box(L / 2 - 0.5, h, -0.3, L / 2 - 0.42, h + 0.02, -0.25);
  return { solid: [[-L / 2, 0, -d / 2, L / 2, h, d / 2]], tier: 's' };
});

// Shelves of folded linings by colour, one colour to a shelf. p: { w, cols: [4 hex] }
defineProp('kittiwake.ctr-linings', (g, p) => {
  const w = p.w || 1.6, cols = p.cols || BIRDS, d = 0.4;
  g.mat('wood', KW.ash); for (const x of [-w / 2, w / 2 - 0.04]) g.box(x, 0, -d / 2, x + 0.04, 2.0, d / 2); g.box(-w / 2, 0, -d / 2, w / 2, 2.0, -d / 2 + 0.015);
  for (let k = 0; k < 5; k++) {
    const y = 0.1 + k * 0.42; g.mat('wood', KW.ash); g.box(-w / 2, y, -d / 2, w / 2, y + 0.025, d / 2);
    const c = cols[k % cols.length], n = Math.floor((w - 0.1) / 0.3);
    for (let i = 0; i < n; i++) { const x = -w / 2 + 0.08 + i * 0.3, hh = 0.08 + ((i + k) % 3) * 0.04; g.mat('weave', i % 4 === 3 ? shadeHex(c, 0.82) : c); g.box(x, y + 0.025, -d / 2 + 0.04, x + 0.26, y + 0.025 + hh, d / 2 - 0.04, { bevel: 0.01 }); }
  }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, 2.0, d / 2]], tier: 's' };
});

// A child's slate on a table, chalked. p: { frame }
defineProp('kittiwake.ctr-slate', (g, p) => {
  g.mat('wood', p.frame || KW.ash); g.box(-0.16, 0, -0.11, 0.16, 0.012, 0.11);
  g.mat('slate', '#2a3036'); g.box(-0.145, 0.012, -0.095, 0.145, 0.014, 0.095, { faces: 'Y' });
  g.mat('paint', KW.under); for (let i = 0; i < 4; i++) g.box(-0.12, 0.0145, -0.07 + i * 0.04, -0.12 + 0.06 + (i * 37 % 11) * 0.015, 0.015, -0.065 + i * 0.04, { faces: 'Y' });
  return { cast: false };
});
