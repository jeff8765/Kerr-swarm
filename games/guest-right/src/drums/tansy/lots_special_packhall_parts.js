// special.packhall: the props a packhall stamps (content/drums/tansy.md, section 5). Drawn at the origin, front toward
// +z, feet on y = 0. The pressing line's machines stand along x (the line's run), their working faces toward +z.
import { defineProp } from '../../world/props.js';
import { shadeHex } from '../../core/util.js';

export const PACKHALL_PROPS = ['tansy.pk.press', 'tansy.pk.scale', 'tansy.pk.lidder', 'tansy.pk.seal', 'tansy.pk.bench', 'tansy.pk.trays', 'tansy.pk.stack',
  'tansy.pk.loom', 'tansy.pk.cart', 'tansy.pk.thermo', 'tansy.pk.cover'];

const BERRY = '#c8283a', CARD = '#e8dcc0';

// A punnet press: a cast frame on two columns, the platen up or down over a die, card blanks stacked beside it, a red
// guard rail, the press number on a plate. p: { body, down (the platen down), n }
defineProp('tansy.pk.press', (g, p) => {
  const body = p.body || '#5b6266', y = p.down ? 0.98 : 1.22;
  g.mat('cast', body, { rough: 0.05 }); g.box(-0.45, 0, -0.35, 0.45, 0.82, 0.3, { bevel: 0.02, faces: 'xXYzZ' });
  for (const x of [-0.36, 0.36]) g.box(x - 0.05, 0.82, -0.3, x + 0.05, 1.7, -0.2, { faces: 'xXzZ' });
  g.box(-0.42, 1.62, -0.32, 0.42, 1.78, -0.12, { bevel: 0.015 });
  g.mat('brushed', '#b9bcbc'); g.box(-0.3, y, -0.22, 0.3, y + 0.08, 0.16, { bevel: 0.01 }); g.cyl(0, y + 0.08, -0.03, 0.04, 1.62 - y - 0.08, { segs: 8 });
  g.mat('cast', '#3a3632'); g.box(-0.28, 0.82, -0.2, 0.28, 0.88, 0.14);
  g.mat('paper', CARD); for (let i = 0; i < 6; i++) g.box(0.5, 0.6 + i * 0.012, -0.15, 0.78, 0.61 + i * 0.012, 0.15, { faces: 'YxXzZ' });
  g.mat('cast', '#3a3632'); g.box(0.48, 0, -0.17, 0.8, 0.6, 0.17, { faces: 'xXzZY' });
  g.mat('paint', '#b5313c'); g.tube([[-0.45, 1.05, 0.32], [0.45, 1.05, 0.32]], 0.016, { segs: 6 }); for (const x of [-0.45, 0.45]) g.tube([[x, 0.82, 0.3], [x, 1.05, 0.32]], 0.014, { segs: 5 });
  g.mat('plain', '#e9ece8'); g.box(-0.12, 0.5, 0.302, 0.12, 0.62, 0.305, { faces: 'Z' });
  return { solid: [[-0.46, 0, -0.36, 0.82, 1.1, 0.33]], tier: 's' };
});

// A platform scale for one punnet: a steel plate, a column, a round dial facing +z with its needle, a punnet on the
// plate. p: { col, punnet }
defineProp('tansy.pk.scale', (g, p) => {
  g.mat('cast', p.col || '#9ba4a8', { rough: -0.1 }); g.box(-0.18, 0, -0.16, 0.18, 0.06, 0.16, { bevel: 0.01 }); g.box(-0.03, 0.06, -0.15, 0.03, 0.42, -0.09, { faces: 'xXzZ' });
  g.mat('brushed', '#c9ccca'); g.box(-0.15, 0.06, -0.06, 0.15, 0.075, 0.14, { bevel: 0.004 });
  g.mat('cast', p.col || '#9ba4a8'); g.push(); g.move(0, 0.5, -0.1); g.rotX(Math.PI / 2); g.cyl(0, -0.02, 0, 0.11, 0.04, { segs: 18 }); g.pop();
  g.mat('plain', '#f4efe2', { rough: -0.3 }); g.push(); g.move(0, 0.5, -0.078); g.rotX(Math.PI / 2); g.cyl(0, -0.002, 0, 0.095, 0.004, { segs: 18 }); g.pop();
  g.mat('plain', '#b5313c'); g.push(); g.move(0, 0.5, -0.073); g.rotZ(-0.3); g.box(-0.004, 0, 0, 0.004, 0.085, 0.003); g.pop();
  if (p.punnet !== false) { g.mat('paper', CARD); g.box(-0.07, 0.075, -0.0, 0.07, 0.125, 0.1, { faces: 'xXyzZ' }); g.mat('glaze', BERRY, { rough: -0.3 }); g.box(-0.062, 0.11, 0.008, 0.062, 0.135, 0.092, { bevel: 0.012 }); }
  return { cast: false, tier: 's' };
});

// A lidder: a box with a chute, a tower of clear lids in a cage over it. p: { body }
defineProp('tansy.pk.lidder', (g, p) => {
  const body = p.body || '#5b6266';
  g.mat('paint', body); g.box(-0.32, 0, -0.3, 0.32, 0.9, 0.25, { bevel: 0.015, faces: 'xXYzZ' });
  g.mat('brushed', '#b9bcbc'); g.box(-0.26, 0.9, -0.22, 0.26, 0.96, 0.18);
  for (const x of [-0.16, 0.16]) for (const z of [-0.16, 0.1]) g.box(x - 0.012, 0.96, z - 0.012, x + 0.012, 1.6, z + 0.012, { faces: 'xXzZ' });
  g.mat('plain', '#dfe8ea', { rough: -0.4 }); for (let i = 0; i < 14; i++) g.box(-0.14, 1.0 + i * 0.04, -0.13, 0.14, 1.012 + i * 0.04, 0.08, { faces: 'yYxX' });
  g.mat('paint', '#b5313c'); g.box(-0.1, 0.62, 0.25, 0.1, 0.7, 0.26, { faces: 'Z' });
  return { solid: [[-0.33, 0, -0.31, 0.33, 1.0, 0.26]], tier: 's' };
});

// The seal stamp under its red lamp: a pedestal, a lever stamp, an ink pad, a roll of tags on a spike, and over it a
// hood with a red lamp that glows when the line is sealing. p: { lit }
defineProp('tansy.pk.seal', (g, p) => {
  g.mat('cast', '#3e4447'); g.box(-0.22, 0, -0.22, 0.22, 0.86, 0.2, { bevel: 0.012, faces: 'xXYzZ' });
  g.mat('cast', '#2a2a2a'); g.box(-0.04, 0.86, -0.18, 0.04, 1.2, -0.12, { faces: 'xXzZ' }); g.tube([[0, 1.18, -0.15], [0, 1.2, 0.08], [0.06, 1.12, 0.18]], 0.016, { segs: 5 });
  g.mat('cast', '#b5313c'); g.cyl(0, 0.94, 0.02, 0.05, 0.08, { segs: 10 });
  g.mat('felt', '#7a1e26'); g.box(0.08, 0.86, -0.12, 0.2, 0.875, 0.0, { faces: 'Y' });
  g.mat('paper', '#f4efe2'); g.cyl(-0.15, 0.86, -0.1, 0.045, 0.05, { segs: 8 });
  g.mat('cast', '#2a2a2a'); g.tube([[0.18, 0.86, -0.2], [0.18, 1.95, -0.2], [0, 1.95, 0]], 0.014, { segs: 5 });
  g.mat('paint', '#7a1e26'); g.lathe(0, 0, [[0.14, 1.78], [0.08, 1.92], [0.02, 1.96]], { segs: 10, capBottom: false });
  g.mat('plain', p.lit ? '#ff5a4e' : '#6a2a2a', { emissive: p.lit ? 6 : 0 }); g.ball(0, 1.8, 0, 0.06, 0.05, 0.06, { segs: 8, rings: 4 });
  return { solid: [[-0.23, 0, -0.23, 0.23, 1.0, 0.21]], tier: 's' };
});

// The line's bench: a steel table w long along x with a run of rollers down its middle, a lip, legs. p: { w }
defineProp('tansy.pk.bench', (g, p) => {
  const w = p.w || 2.4, n = Math.max(2, Math.round(w / 1.2));
  g.mat('brushed', '#a9b0b2', { rough: -0.1 }); g.box(-w / 2, 0.84, -0.32, w / 2, 0.87, 0.32);
  g.mat('cast', '#5b6266'); g.box(-w / 2, 0.87, -0.34, w / 2, 0.93, -0.31, { faces: 'yYzZ' }); g.box(-w / 2, 0.87, 0.31, w / 2, 0.93, 0.34, { faces: 'yYzZ' });
  for (let i = 0; i <= n; i++) { const x = -w / 2 + 0.05 + (w - 0.1) * i / n; for (const z of [-0.28, 0.28]) g.box(x - 0.025, 0, z - 0.025, x + 0.025, 0.84, z + 0.025, { faces: 'xXzZ' }); }
  g.box(-w / 2, 0.18, -0.28, w / 2, 0.2, 0.28, { faces: 'yY' });
  g.mat('brushed', '#c9ccca'); for (let x = -w / 2 + 0.12; x < w / 2 - 0.05; x += 0.16) { g.push(); g.move(x, 0.89, 0); g.rotX(Math.PI / 2); g.cyl(0, -0.2, 0, 0.018, 0.4, { segs: 6 }); g.pop(); }
  return { solid: [[-w / 2, 0, -0.34, w / 2, 0.93, 0.34]], tier: 's' };
});

// Punnets in a shallow tray: n of them in two rows, berries in them or empty card, lidded or open. p: { n, full, lid, tray }
defineProp('tansy.pk.trays', (g, p) => {
  const n = p.n || 6, cols = Math.ceil(n / 2), w = cols * 0.15 + 0.04;
  g.mat('wood', p.tray || '#b8956a'); g.box(-w / 2, 0, -0.16, w / 2, 0.03, 0.16, { faces: 'xXYzZ' });
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.095 + Math.floor(i / 2) * 0.15, z = i % 2 ? 0.07 : -0.07;
    g.mat('paper', CARD); g.box(x - 0.065, 0.03, z - 0.06, x + 0.065, 0.08, z + 0.06, { faces: 'xXzZY' });
    if (p.full !== false) { g.mat('glaze', BERRY, { rough: -0.3 }); g.box(x - 0.058, 0.07, z - 0.052, x + 0.058, 0.096, z + 0.052, { bevel: 0.014 }); }
    if (p.lid) { g.mat('plain', '#e4ecee', { rough: -0.4 }); g.box(x - 0.066, 0.1, z - 0.061, x + 0.066, 0.106, z + 0.061, { faces: 'YxXzZ' }); }
  }
  return { cast: false };
});

// A stack of k crates of crate pine, slatted, the top one open (with punnets in it if full). p: { k, wood, full, tag }
defineProp('tansy.pk.stack', (g, p) => {
  const k = p.k || 3, wood = p.wood || '#b8956a', w = 0.62, d = 0.42, h = 0.3;
  for (let c = 0; c < k; c++) {
    const y0 = c * h, tint = shadeHex(wood, 0.9 + ((c * 37) % 5) * 0.04);
    g.mat('wood', tint, { rough: 0.12 });
    for (const yy of [y0 + 0.02, y0 + 0.16]) { g.box(-w / 2, yy, -d / 2, w / 2, yy + 0.11, -d / 2 + 0.016, { faces: 'zZyY' }); g.box(-w / 2, yy, d / 2 - 0.016, w / 2, yy + 0.11, d / 2, { faces: 'zZyY' }); g.box(-w / 2, yy, -d / 2, -w / 2 + 0.016, yy + 0.11, d / 2, { faces: 'xXyY' }); g.box(w / 2 - 0.016, yy, -d / 2, w / 2, yy + 0.11, d / 2, { faces: 'xXyY' }); }
    g.mat('wood', shadeHex(tint, 0.8)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (w / 2 - 0.03) - 0.022, y0, sz * (d / 2 - 0.03) - 0.022, sx * (w / 2 - 0.03) + 0.022, y0 + h - 0.01, sz * (d / 2 - 0.03) + 0.022, { faces: 'xXzZ' });
    g.mat('wood', shadeHex(tint, 0.95)); g.box(-w / 2 + 0.02, y0 + 0.005, -d / 2 + 0.02, w / 2 - 0.02, y0 + 0.02, d / 2 - 0.02, { faces: 'Y' });
  }
  if (p.full) { const y = (k - 1) * h + 0.02; for (let i = 0; i < 8; i++) { const x = -0.22 + (i % 4) * 0.147, z = i < 4 ? -0.09 : 0.09; g.mat('paper', CARD); g.box(x - 0.065, y, z - 0.08, x + 0.065, y + 0.05, z + 0.08, { faces: 'xXzZY' }); g.mat('glaze', BERRY, { rough: -0.3 }); g.box(x - 0.058, y + 0.04, z - 0.072, x + 0.058, y + 0.066, z + 0.072, { bevel: 0.014 }); } }
  if (p.tag) { g.mat('paper', p.tag); g.box(-0.08, (k - 1) * h + 0.12, d / 2 + 0.002, 0.08, (k - 1) * h + 0.22, d / 2 + 0.005, { faces: 'Z' }); }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, k * h, d / 2]], tier: 's' };
});

// The net loom: two posts and two beams, a net half woven between them (red twine), shuttles on the beam, a stool.
// p: { net, w, going }
defineProp('tansy.pk.loom', (g, p) => {
  const w = p.w || 2.2, net = p.net || '#b5313c';
  g.mat('wood', '#8a6a46'); for (const x of [-w / 2, w / 2]) { g.box(x - 0.06, 0, -0.25, x + 0.06, 2.3, -0.13, { bevel: 0.01 }); g.box(x - 0.06, 0, -0.5, x + 0.06, 0.08, 0.3); }
  g.box(-w / 2 - 0.08, 2.15, -0.26, w / 2 + 0.08, 2.27, -0.12, { bevel: 0.01 }); g.box(-w / 2, 0.55, -0.26, w / 2, 0.65, -0.12, { bevel: 0.01 });
  g.mat('grille', net, { sway: p.going ? 0.15 : 0.05 }); g.box(-w / 2 + 0.08, p.going ? 0.75 : 1.1, -0.2, w / 2 - 0.08, 2.15, -0.18, { faces: 'zZ' });
  g.mat('weave', net); g.ball(-0.4, 0.6, -0.05, 0.25, 0.08, 0.12, { segs: 8, rings: 4 });
  g.mat('wood', '#c9a878'); for (let i = 0; i < 3; i++) g.box(-0.3 + i * 0.25, 2.27, -0.22, -0.1 + i * 0.25, 2.3, -0.16);
  g.mat('wood', '#6b4a32'); g.cyl(0.2, 0, 0.5, 0.18, 0.45, { segs: 10 });
  return { solid: [[-w / 2 - 0.08, 0, -0.5, w / 2 + 0.08, 2.3, -0.1]], tier: 's' };
});

// A flat cart with a push handle and k crates on it. p: { k, full, tag }
defineProp('tansy.pk.cart', (g, p) => {
  const k = p.k || 2;
  g.mat('cast', '#5b6266'); g.box(-0.6, 0.14, -0.4, 0.6, 0.2, 0.4, { bevel: 0.01 }); g.tube([[-0.6, 0.2, -0.36], [-0.72, 1.0, -0.36], [-0.72, 1.0, 0.36], [-0.6, 0.2, 0.36]], 0.018, { segs: 5 });
  g.mat('cast', '#22242a'); for (const x of [-0.48, 0.48]) for (const z of [-0.32, 0.32]) { g.push(); g.move(x, 0.08, z); g.rotX(Math.PI / 2); g.cyl(0, -0.025, 0, 0.08, 0.05, { segs: 10 }); g.pop(); }
  for (let i = 0; i < k; i++) { const x = i % 2 ? 0.28 : -0.28, y = 0.2 + Math.floor(i / 2) * 0.3; g.mat('wood', '#b8956a', { rough: 0.12 }); g.box(x - 0.29, y, -0.2, x + 0.29, y + 0.29, 0.2, { faces: 'xXzZY' }); g.mat('wood', '#9a7a52'); g.box(x - 0.29, y + 0.12, -0.201, x + 0.29, y + 0.16, 0.201, { faces: 'zZ' }); }
  if (p.tag) { g.mat('paper', p.tag); g.box(0.1, 0.32, 0.202, 0.24, 0.42, 0.205, { faces: 'Z' }); }
  return { solid: [[-0.74, 0, -0.42, 0.62, 0.2 + Math.ceil(k / 2) * 0.3, 0.42]], tier: 's' };
});

// A round dial thermometer on a board, its needle at eight degrees. p: { board }
defineProp('tansy.pk.thermo', (g, p) => {
  g.mat('wood', p.board || '#34466e'); g.box(-0.2, -0.24, -0.03, 0.2, 0.24, 0, { faces: 'ZxXyY' });
  g.mat('brushed', '#c9ccca'); g.push(); g.move(0, 0.04, 0); g.rotX(Math.PI / 2); g.cyl(0, 0, 0, 0.14, 0.03, { segs: 20 }); g.pop();
  g.mat('plain', '#f4efe2', { rough: -0.3 }); g.push(); g.move(0, 0.04, 0.031); g.rotX(Math.PI / 2); g.cyl(0, 0, 0, 0.12, 0.003, { segs: 20 }); g.pop();
  g.mat('plain', '#8796b8'); g.box(-0.1, 0.035, 0.034, -0.02, 0.045, 0.036, { faces: 'Z' });
  g.mat('plain', '#b5313c'); g.push(); g.move(0, 0.04, 0.036); g.rotZ(0.9); g.box(-0.004, 0, 0, 0.004, 0.1, 0.002, { faces: 'Z' }); g.pop();
  return { cast: false, tier: 's' };
});

// A cover over a stopped press or lidder: a sheet of copy-blue cloth with a red tie. p: { w, h, d, cloth }
defineProp('tansy.pk.cover', (g, p) => {
  const w = p.w || 1, h = p.h || 1.7, d = p.d || 0.7, c = p.cloth || '#8796b8';
  g.mat('weave', c); g.box(-w / 2, 0.3, -d / 2, w / 2, h, d / 2, { bevel: 0.08, faces: 'xXYzZ' });
  g.mat('weave', shadeHex(c, 0.85)); g.box(-w / 2 - 0.02, 0.25, -d / 2 - 0.02, w / 2 + 0.02, 0.4, d / 2 + 0.02, { bevel: 0.03, faces: 'xXzZ' });
  g.mat('weave', '#b5313c'); g.box(-w / 2 - 0.025, h * 0.6, -d / 2 - 0.025, w / 2 + 0.025, h * 0.6 + 0.04, d / 2 + 0.025, { faces: 'xXzZ' });
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});
