// Tansy's centres and court middles: the props they stamp many times (content/drums/tansy.md, sections 2 and 5).
// Drawn at the origin, front toward +z, feet on y = 0. Cheap where there are hundreds of them.
import { defineProp } from '../../world/props.js';
import { shadeHex } from '../../core/util.js';

// The drum's palette (section 2): paper and carbon, the strawberry's red, the tansy flower's gold, steel from the lines.
export const TS = {
  cream: '#f2ead9', vellum: '#e1d2b6', carbon: '#34466e', copy: '#8796b8', red: '#b5313c', pink: '#f2a08c', calyx: '#3f6b3a',
  fern: '#26392b', gold: '#e7b22b', steel: '#9ba4a8', gantry: '#5b6266', pine: '#b8956a', rose: '#8c4a4f', plum: '#2a1d1e',
  white: '#e9ece8', oat: '#cdbb9a', paper: '#f4efe2', brass: '#b8913a', ink: '#1f2a44', black: '#22242a',
};
// glazes and lids of a Tansy hall: cream, copy blue, oat, carbon, the odd red one
export const GLAZE = ['#f2ead9', '#dfe3ea', '#cdbb9a', '#8796b8', '#e1d2b6', '#c9cfd8'];
export const LID = ['#8796b8', '#f2ead9', '#34466e', '#cdbb9a', '#b5313c', '#9ba4a8'];

// A plain dining chair in one of five shapes. p: { k (0 rail, 1 slat, 2 ladder, 3 sticks, 4 carver), wood, seat (pad colour) }
defineProp('tansy.chair', (g, p) => {
  const k = p.k || 0, wood = p.wood || '#7a5a3a', sh = 0.44 + (k === 3 ? 0.01 : 0);
  g.mat('wood', wood, { rough: -0.05 });
  for (const sx of [-1, 1]) { g.box(sx * 0.19 - 0.02, 0, 0.15, sx * 0.19 + 0.02, sh, 0.19, { faces: 'xXzZ' }); g.box(sx * 0.19 - 0.02, 0, -0.21, sx * 0.19 + 0.02, k === 4 ? 0.86 : 0.92, -0.17, { faces: 'xXzZY' }); }
  g.box(-0.22, sh - 0.03, -0.22, 0.22, sh, 0.2, { bevel: 0.008 });
  if (k === 1) { for (let i = 0; i < 3; i++) g.box(-0.1 + i * 0.1 - 0.02, sh + 0.05, -0.2, -0.1 + i * 0.1 + 0.02, 0.86, -0.185, { faces: 'zZxX' }); g.box(-0.19, 0.84, -0.21, 0.19, 0.92, -0.175); }
  else if (k === 2) { for (const y of [0.58, 0.7, 0.82]) g.box(-0.19, y - 0.025, -0.205, 0.19, y + 0.025, -0.18, { faces: 'zZyY' }); }
  else if (k === 3) { for (let i = 0; i < 5; i++) g.box(-0.14 + i * 0.07 - 0.009, sh, -0.2, -0.14 + i * 0.07 + 0.009, 0.88, -0.19, { faces: 'zZxX' }); g.box(-0.2, 0.86, -0.22, 0.2, 0.93, -0.17); }
  else if (k === 4) { g.box(-0.19, 0.74, -0.21, 0.19, 0.86, -0.17); for (const sx of [-1, 1]) { g.box(sx * 0.21 - 0.025, 0.64, -0.2, sx * 0.21 + 0.025, 0.67, 0.18); g.box(sx * 0.21 - 0.015, sh, 0.15, sx * 0.21 + 0.015, 0.64, 0.18, { faces: 'xXzZ' }); } }
  else { g.box(-0.19, 0.78, -0.21, 0.19, 0.92, -0.17); g.box(-0.19, 0.58, -0.205, 0.19, 0.62, -0.18, { faces: 'zZyY' }); }
  if (p.seat) { g.mat('felt', p.seat); g.box(-0.2, sh, -0.19, 0.2, sh + 0.025, 0.18, { bevel: 0.01 }); }
  return { posts: [[0, 0, 0.21, 0, 0.47]], tier: 's' };
});

// A guest's stool: three legs, a round top. p: { wood, top }
defineProp('tansy.stool', (g, p) => {
  g.mat('wood', p.wood || '#8a6a46'); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.3; g.box(Math.cos(a) * 0.12 - 0.018, 0, Math.sin(a) * 0.12 - 0.018, Math.cos(a) * 0.12 + 0.018, 0.6, Math.sin(a) * 0.12 + 0.018, { faces: 'xXzZ' }); }
  g.mat('wood', p.top || '#a8845a'); g.cyl(0, 0.6, 0, 0.16, 0.035, { segs: 10 });
  return { posts: [[0, 0, 0.16, 0, 0.64]], tier: 's' };
});

// A rack of lids on pegs on the wall: rows of discs. p: { w, rows, glazes, seed }
defineProp('tansy.lidrack', (g, p) => {
  const w = p.w || 1.6, rows = p.rows || 3, seed = p.seed || 0, gl = p.glazes || LID, n = Math.floor((w - 0.1) / 0.2);
  g.mat('wood', p.board || '#e1d2b6'); g.box(-w / 2, 0, -0.03, w / 2, rows * 0.26 + 0.06, 0, { faces: 'ZxXyY' });
  for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
    if ((i * 7 + r * 3 + seed) % 6 === 1) continue;
    const x = -w / 2 + 0.15 + i * 0.2, y = 0.16 + r * 0.26;
    g.mat('glaze', gl[(i + r + seed) % gl.length]); g.push(); g.move(x, y, 0.004); g.rotX(Math.PI / 2 - 0.1);
    g.lathe(0, 0, [[0.085, 0], [0.07, 0.016], [0.02, 0.028], [0, 0.034]], { segs: 8, capBottom: false }); g.pop();
  }
  return { cast: false, tier: 's' };
});

// A slip spike with torn white slips on it, and a slip book beside it. p: { n }
defineProp('tansy.spike', (g, p) => {
  const n = p.n || 8;
  g.mat('cast', '#3a3632'); g.cyl(0, 0, 0, 0.05, 0.015, { segs: 8 }); g.box(-0.003, 0.015, -0.003, 0.003, 0.2, 0.003);
  g.mat('paper', '#f6f2e6'); for (let i = 0; i < n; i++) { const a = i * 0.9; g.push(); g.move(0, 0.02 + i * 0.012, 0); g.rotY(a); g.box(-0.05, 0, -0.035, 0.05, 0.002, 0.035, { faces: 'Yy' }); g.pop(); }
  g.mat('paper', '#8796b8'); g.box(0.09, 0, -0.06, 0.21, 0.018, 0.06, { faces: 'YxXzZ' });
  g.mat('paper', '#f6f2e6'); g.box(0.095, 0.018, -0.055, 0.205, 0.02, 0.055, { faces: 'Y' });
  return { cast: false };
});

// A tea urn: steel drum on legs, a tap, a lid knob. p: { col }
defineProp('tansy.urn', (g, p) => {
  g.mat('brushed', p.col || '#b9bcbc'); g.lathe(0, 0, [[0.16, 0.08], [0.2, 0.12], [0.2, 0.62], [0.17, 0.66], [0.06, 0.69]], { segs: 14 });
  g.mat('cast', '#2a2a2a'); g.cyl(0, 0.69, 0, 0.035, 0.04, { segs: 8 }); for (let i = 0; i < 3; i++) { const a = i * 2.094; g.box(Math.cos(a) * 0.14 - 0.012, 0, Math.sin(a) * 0.14 - 0.012, Math.cos(a) * 0.14 + 0.012, 0.1, Math.sin(a) * 0.14 + 0.012, { faces: 'xXzZ' }); }
  g.mat('cast', '#b8913a'); g.tube([[0, 0.2, 0.19], [0, 0.2, 0.26], [0, 0.16, 0.28]], 0.014, { segs: 6 }); g.box(-0.03, 0.22, 0.24, 0.03, 0.24, 0.26);
  return { solid: [[-0.2, 0, -0.2, 0.2, 0.69, 0.2]], tier: 's' };
});

// A boot rack: two shelves of work boots in pairs. p: { w, seed, chalk (heel colour) }
defineProp('tansy.bootrack', (g, p) => {
  const w = p.w || 1.6, seed = p.seed || 0;
  g.mat('cast', '#5b6266'); for (const x of [-w / 2, w / 2]) g.box(x - 0.02, 0, -0.16, x + 0.02, 0.6, 0.16, { faces: 'xXzZY' });
  for (const y of [0.05, 0.33]) g.box(-w / 2, y, -0.16, w / 2, y + 0.025, 0.16, { faces: 'yY' });
  const n = Math.floor(w / 0.3);
  for (const y of [0.075, 0.355]) for (let i = 0; i < n; i++) {
    if ((i * 5 + y * 10 + seed) % 7 < 1) continue;
    const x = -w / 2 + 0.15 + i * 0.3, c = ['#2e2a26', '#3e3630', '#4a4038'][(i + seed) % 3];
    for (const dx of [-0.055, 0.055]) { g.mat('leather', c); g.box(x + dx - 0.045, y, -0.13, x + dx + 0.045, y + 0.09, 0.13, { faces: 'xXyzZ' }); g.box(x + dx - 0.045, y, -0.13, x + dx + 0.045, y + 0.2, -0.05, { faces: 'xXYzZ' }); g.mat('plain', p.chalk || '#f2ead9'); g.box(x + dx - 0.03, y + 0.03, -0.131, x + dx + 0.03, y + 0.07, -0.13, { faces: 'z' }); }
  }
  return { cast: false, tier: 's' };
});

// A reading lectern: a column on a foot, a sloping desk. p: { wood }
defineProp('tansy.lectern', (g, p) => {
  const wood = p.wood || '#5a4632';
  g.mat('wood', wood); g.box(-0.24, 0, -0.2, 0.24, 0.05, 0.2, { bevel: 0.01 }); g.box(-0.06, 0.05, -0.06, 0.06, 1.0, 0.06, { faces: 'xXzZ' });
  g.push(); g.move(0, 1.08, 0); g.rotX(-0.38); g.box(-0.3, -0.03, -0.22, 0.3, 0.0, 0.22, { bevel: 0.01 }); g.pop();
  g.mat('paper', '#f4efe2'); g.push(); g.move(0, 1.085, 0); g.rotX(-0.38); g.box(-0.22, 0, -0.16, 0.22, 0.004, 0.16, { faces: 'Y' }); g.pop();
  return { solid: [[-0.24, 0, -0.2, 0.24, 1.1, 0.2]], tier: 's' };
});

// An armchair, upholstered. p: { cloth, wood }
defineProp('tansy.armchair', (g, p) => {
  const c = p.cloth || '#26392b';
  g.mat('wood', p.wood || '#5a4632'); for (const x of [-0.32, 0.32]) for (const z of [-0.3, 0.3]) g.box(x - 0.03, 0, z - 0.03, x + 0.03, 0.14, z + 0.03, { faces: 'xXzZ' });
  g.mat('weave', c); g.box(-0.36, 0.14, -0.34, 0.36, 0.42, 0.34, { bevel: 0.04 }); g.box(-0.36, 0.42, -0.36, 0.36, 0.98, -0.18, { bevel: 0.05 });
  for (const sx of [-1, 1]) g.box(sx * 0.36 - 0.1, 0.42, -0.3, sx * 0.36 + 0.02, 0.66, 0.34, { bevel: 0.04 });
  g.mat('weave', shadeHex(c, 1.25)); g.box(-0.26, 0.42, -0.18, 0.26, 0.5, 0.3, { bevel: 0.03 });
  return { solid: [[-0.38, 0, -0.36, 0.38, 0.6, 0.36]], tier: 's' };
});

// A sloped writing desk for a hand: a board on a frame, a lamp with a cream shade, an inkwell. p: { wood, shade }
defineProp('tansy.handdesk', (g, p) => {
  const wood = p.wood || '#6a5038';
  g.mat('wood', wood); for (const x of [-0.42, 0.42]) for (const z of [-0.24, 0.22]) g.box(x - 0.025, 0, z - 0.025, x + 0.025, 0.72, z + 0.025, { faces: 'xXzZ' });
  g.box(-0.46, 0.7, -0.28, 0.46, 0.74, 0.26);
  g.push(); g.move(0, 0.76, 0); g.rotX(0.16); g.box(-0.4, 0, -0.2, 0.4, 0.025, 0.22, { bevel: 0.006 }); g.mat('paper', '#f4efe2'); g.box(-0.12, 0.025, -0.13, 0.12, 0.028, 0.17, { faces: 'Y' }); g.pop();
  g.mat('cast', '#2a2a2a'); g.cyl(0.32, 0.74, -0.2, 0.025, 0.04, { segs: 6 });
  g.mat('cast', '#3a3632'); g.box(-0.38, 0.74, -0.24, -0.34, 1.15, -0.2, { faces: 'xXzZ' });
  g.mat('paper', p.shade || '#f2e2c0', { emissive: 1.4, lamp: true }); g.lathe(-0.36, -0.12, [[0.12, 1.06], [0.06, 1.18]], { segs: 8, capBottom: false, capTop: false });
  return { solid: [[-0.46, 0, -0.28, 0.46, 0.78, 0.26]], tier: 's' };
});

// A caller's stand: a small reading lectern for the first copy, set across from the hand. p: { wood }
defineProp('tansy.callstand', (g, p) => {
  g.mat('wood', p.wood || '#6a5038'); g.box(-0.18, 0, -0.14, 0.18, 0.03, 0.14); g.box(-0.03, 0.03, -0.03, 0.03, 0.9, 0.03, { faces: 'xXzZ' });
  g.push(); g.move(0, 0.95, 0); g.rotX(-0.5); g.box(-0.22, -0.02, -0.15, 0.22, 0, 0.15, { bevel: 0.006 }); g.mat('paper', '#e8dcc0'); g.box(-0.15, 0, -0.1, 0.15, 0.003, 0.11, { faces: 'Y' }); g.pop();
  return { posts: [[0, 0, 0.18, 0, 1.0]], tier: 's' };
});

// A cart of grey archive boxes, labelled. p: { n, seed }
defineProp('tansy.boxcart', (g, p) => {
  const n = p.n || 6, seed = p.seed || 0;
  g.mat('brushed', '#9ba4a8'); g.box(-0.6, 0.12, -0.32, 0.6, 0.15, 0.32); g.box(-0.6, 0.55, -0.32, 0.6, 0.58, 0.32, { faces: 'yY' });
  for (const x of [-0.58, 0.58]) for (const z of [-0.3, 0.3]) g.box(x - 0.015, 0.06, z - 0.015, x + 0.015, 0.95, z + 0.015, { faces: 'xXzZ' });
  g.tube([[-0.58, 0.95, -0.3], [-0.68, 1.0, -0.3], [-0.68, 1.0, 0.3], [-0.58, 0.95, 0.3]], 0.012, { segs: 5 });
  g.mat('cast', '#2a2a2a'); for (const x of [-0.5, 0.5]) for (const z of [-0.26, 0.26]) g.cyl(x, 0, z, 0.06, 0.06, { segs: 8 });
  for (let i = 0; i < n; i++) {
    const sh = i < 3 ? 0.15 : 0.58, x = -0.42 + (i % 3) * 0.42;
    g.mat('paint', ['#8a8c88', '#9a9a92', '#7c7e7c'][(i + seed) % 3]); g.box(x - 0.18, sh, -0.24, x + 0.18, sh + 0.28, 0.24, { faces: 'xXyYzZ' });
    g.mat('paper', '#f4efe2'); g.box(x - 0.08, sh + 0.08, 0.241, x + 0.08, sh + 0.18, 0.243, { faces: 'Z' });
  }
  return { solid: [[-0.62, 0, -0.33, 0.62, 1.0, 0.33]], tier: 's' };
});

// A shelf of house badges on hooks: brass discs on gold cords. p: { n, seed }
defineProp('tansy.badges', (g, p) => {
  const n = p.n || 8, seed = p.seed || 0, w = n * 0.12 + 0.1;
  g.mat('wood', '#5a3a30'); g.box(-w / 2, 0, -0.06, w / 2, 0.06, 0, { bevel: 0.005 }); g.box(-w / 2, -0.2, -0.02, w / 2, 0.06, 0);
  for (let i = 0; i < n; i++) {
    if ((i * 3 + seed) % 5 === 0) continue;
    const x = -w / 2 + 0.11 + i * 0.12;
    g.mat('weave', '#e7b22b'); g.box(x - 0.004, -0.1, 0.002, x + 0.004, 0.02, 0.008, { faces: 'Z' });
    g.mat('cast', '#c9a24e', { rough: -0.3 }); g.push(); g.move(x, -0.14, 0.01); g.rotX(Math.PI / 2); g.cyl(0, 0, 0, 0.035, 0.006, { segs: 10 }); g.pop();
  }
  return { cast: false, tier: 's' };
});

// A pram under a cover. p: { cover }
defineProp('tansy.pram', (g, p) => {
  g.mat('cast', '#3a3632'); for (const x of [-0.25, 0.25]) for (const z of [-0.3, 0.3]) { g.push(); g.move(x, 0.1, z); g.rotY(Math.PI / 2); g.rotX(Math.PI / 2); g.cyl(0, -0.015, 0, 0.1, 0.03, { segs: 10 }); g.pop(); }
  g.box(-0.25, 0.09, -0.31, 0.25, 0.11, -0.29); g.box(-0.25, 0.09, 0.29, 0.25, 0.11, 0.31);
  g.mat('weave', p.cover || '#8796b8'); g.box(-0.24, 0.22, -0.4, 0.24, 0.6, 0.4, { bevel: 0.06 });
  g.mat('weave', shadeHex(p.cover || '#8796b8', 0.8)); g.lathe(0, -0.25, [[0.24, 0.55], [0.2, 0.75], [0.0, 0.8]], { segs: 8 });
  g.mat('cast', '#3a3632'); g.tube([[0, 0.6, 0.4], [0, 0.95, 0.62]], 0.015, { segs: 5 });
  return { solid: [[-0.26, 0, -0.42, 0.26, 0.8, 0.42]], tier: 's' };
});

// A music stand. p: { col }
defineProp('tansy.musicstand', (g, p) => {
  g.mat('cast', p.col || '#2e2e30'); for (let i = 0; i < 3; i++) { const a = i * 2.094; g.tube([[0, 0.25, 0], [Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22]], 0.008, { segs: 4 }); }
  g.tube([[0, 0.25, 0], [0, 1.1, 0]], 0.009, { segs: 4 });
  g.push(); g.move(0, 1.12, 0); g.rotX(-0.4); g.box(-0.24, 0, -0.01, 0.24, 0.3, 0.0); g.mat('paper', '#f2ead9'); g.box(-0.2, 0.03, 0.0, 0.2, 0.27, 0.003, { faces: 'Z' }); g.pop();
  return { cast: false, tier: 's' };
});

// A strawberry plant in the court bed: a crown of leaves, white flowers, red berries hanging over the edge. p: { berries, seed }
defineProp('tansy.berryplant', (g, p) => {
  const seed = p.seed || 0, nb = p.berries === undefined ? 2 : p.berries;
  g.mat('leafA', '#5f9a4a', { sway: 0.2 }); for (let i = 0; i < 4; i++) { const a = i * 1.57 + seed * 0.7; g.card(Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05, 0.22, 0.2, a, { tilt: 0.5 }); }
  g.mat('plain', '#f6f2e6'); g.ball(0.05, 0.17, 0.03, 0.018, 0.008, 0.018, { segs: 5, rings: 2 });
  g.mat('glaze', '#c8283a', { rough: -0.3 }); for (let i = 0; i < nb; i++) { const a = i * 2.3 + seed; g.ball(Math.cos(a) * 0.12, 0.05 + i * 0.02, Math.sin(a) * 0.12, 0.018, 0.024, 0.018, { segs: 6, rings: 4 }); }
  if (nb > 0) { g.mat('glaze', '#f2a08c'); g.ball(Math.cos(seed) * -0.1, 0.07, Math.sin(seed) * -0.1, 0.015, 0.019, 0.015, { segs: 5, rings: 3 }); }
  return { cast: false };
});

// A box of cushions with a lid propped open. p: { cols }
defineProp('tansy.cushionbox', (g, p) => {
  const cols = p.cols || ['#8796b8', '#f2a08c', '#e7b22b', '#3f6b3a'];
  g.mat('wood', p.wood || '#b8956a'); g.box(-0.6, 0, -0.3, 0.6, 0.42, 0.3, { faces: 'xXyzZ' });
  g.push(); g.move(0, 0.42, -0.3); g.rotX(-1.25); g.box(-0.6, 0, -0.02, 0.6, 0.6, 0.0); g.pop();
  for (let i = 0; i < 4; i++) { g.mat('weave', cols[i % cols.length]); g.box(-0.52 + i * 0.27, 0.26 + (i % 2) * 0.04, -0.22, -0.3 + i * 0.27, 0.36 + (i % 2) * 0.04, 0.22, { bevel: 0.03 }); }
  return { solid: [[-0.6, 0, -0.3, 0.6, 0.42, 0.3]], tier: 's' };
});

// A cushion on a step or a seat. p: { c }
defineProp('tansy.cushion', (g, p) => {
  g.mat('weave', p.c || '#8796b8'); g.box(-0.2, 0, -0.18, 0.2, 0.07, 0.18, { bevel: 0.03 });
  return { cast: false };
});

// A punnet of seconds: a card tray of small berries. p: { n }
defineProp('tansy.punnet', (g, p) => {
  const n = p.n || 12;
  g.mat('paper', '#e8dcc0'); g.box(-0.07, 0, -0.05, 0.07, 0.05, 0.05, { faces: 'xXyzZ' });
  g.mat('glaze', '#c8283a', { rough: -0.3 }); for (let i = 0; i < n; i++) g.ball(-0.05 + (i % 4) * 0.033, 0.05 + (i > 7 ? 0.015 : 0), -0.03 + Math.floor(i / 4) % 3 * 0.03, 0.016, 0.02, 0.016, { segs: 5, rings: 3 });
  return { cast: false };
});
