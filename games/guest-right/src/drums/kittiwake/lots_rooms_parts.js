// Props for Kittiwake's shoe library and turn desk (lots_rooms.js). Front toward +z, feet on y = 0.
import { defineProp } from '../../world/props.js';
import { Rng, shadeHex, hashStr } from '../../core/util.js';
import { BIRD, LININGS } from './lots_shops_kit.js';

const UPPERS = ['#3a2a20', '#5a3a26', '#2b3138', '#7a5236', '#5e6b78', '#8a6a4a'];
// a child's shoe hanging toe down against a wall facing +z, the heel at (x, yTop, z0): three boxes, no transforms
function hangLite(g, x, yTop, z0, len, upper, sole, boot) {
  const w = len * 0.38, h = len * (boot ? 0.5 : 0.28);
  g.mat('leather', sole); g.box(x - w / 2, yTop - len, z0, x + w / 2, yTop, z0 + 0.012, { faces: 'xXyY' });
  g.mat('leather', upper, { rough: -0.1 }); g.box(x - w * 0.46, yTop - len * 0.94, z0 + 0.012, x + w * 0.46, yTop - len * 0.3, z0 + 0.012 + h * 0.55, { faces: 'xXyZ' });
  g.box(x - w * 0.48, yTop - len * 0.36, z0 + 0.012, x + w * 0.48, yTop, z0 + 0.012 + h, { faces: 'xXYyZ' });
}
// shoe length in metres from a continental size
export const sizeLen = (n) => n * 0.0066;

// Pegs by size along a wall: a rail board, columns of pegs (one column a size, s0 to s1 across w), a pair on each peg
// tied by its laces and hanging toes down; pegs empty where a pair is out; a size plate over each column.
// p: { w, h, s0, s1, rows, per (pegs a size across), rev (sizes run toward -x), seed, wood, out (0..1 share lent), boots (0..1),
//      ribbons (0..1), colours: 'a,b,..' }
defineProp('kittiwake.pegwall', (g, p) => {
  const w = p.w || 3, h = p.h || 1.9, s0 = p.s0 || 18, s1 = p.s1 === undefined ? 24 : p.s1, rows = p.rows || 3, wood = p.wood || BIRD.ash;
  const rng = new Rng(hashStr('pw' + (p.seed || 0) + s0 + w)), cols = Math.max(1, s1 - s0 + 1), cw = w / cols, per = p.per || 1, sg = p.rev ? -1 : 1, cs = p.colours ? String(p.colours).split(',') : LININGS;
  // the boards: one rail per row, a plate rail at the top
  g.mat('wood', wood, { rough: -0.05 });
  const gap = rows > 1 ? (h - 0.6) / (rows - 1) : 0;
  for (let j = 0; j < rows; j++) { const y = h - 0.15 - j * gap; g.box(-w / 2, y - 0.05, 0, w / 2, y + 0.05, 0.025, { faces: 'yYZ' }); }
  g.box(-w / 2, h, 0, w / 2, h + 0.03, 0.12, { faces: 'yYZ' });
  for (let i = 0; i < cols; i++) {
    const xc = sg * (-w / 2 + (i + 0.5) * cw), n = s0 + i, len = sizeLen(n); let x = xc;
    g.mat('paper', i % 5 === 0 ? BIRD.goldfinch : '#f3ead6'); g.box(xc - 0.05, h - 0.06, 0.025, xc + 0.05, h - 0.01, 0.03, { faces: 'Z' });
    g.mat('plain', '#2b2622'); g.box(xc - 0.025, h - 0.045, 0.03, xc + 0.025, h - 0.025, 0.032, { faces: 'Z' });
    for (let k = 0; k < per; k++) for (let j = 0; j < rows; j++) {
      x = xc + (k - (per - 1) / 2) * cw / per;
      const y = h - 0.15 - j * gap;
      g.mat('wood', shadeHex(wood, 0.7)); g.box(x - 0.012, y - 0.012, 0.025, x + 0.012, y + 0.012, 0.09, { faces: 'xXyYZ' });
      if (rng.f(0, 1) < (p.out === undefined ? 0.25 : p.out)) continue;
      const boot = rng.f(0, 1) < (p.boots || 0) * (n > 27 ? 1.6 : 0.6), up = rng.f(0, 1) < 0.45 ? cs[rng.i(0, cs.length - 1)] : UPPERS[rng.i(0, UPPERS.length - 1)], lace = cs[(i + j) % cs.length];
      g.mat('weave', lace); g.box(x - 0.004, y - 0.12, 0.07, x + 0.004, y, 0.08, { faces: 'xXZ' });
      for (const sx of [-1, 1]) hangLite(g, x + sx * len * 0.21, y - 0.11, 0.07, len, up, '#2b2622', boot);
      if (rng.f(0, 1) < (p.ribbons || 0)) { g.mat('weave', BIRD.rose); g.box(x - 0.03, y - 0.13, 0.1, x + 0.03, y - 0.11, 0.11, { faces: 'yYZ' }); }
    }
  }
  return { solid: [[-w / 2, 0.4, 0, w / 2, h + 0.03, 0.3]], tier: 's', cast: false };
});

// The foot measure on the floor: a board, a heel stop, a brass slide and the scale. p: { col }
defineProp('kittiwake.footmeasure', (g, p) => {
  g.mat('wood', p.col || BIRD.ash, { rough: -0.05 }); g.box(-0.13, 0, -0.2, 0.13, 0.025, 0.2, { bevel: 0.006 });
  g.mat('wood', '#6a4a30'); g.box(-0.13, 0.025, -0.2, 0.13, 0.07, -0.17, { bevel: 0.004 });
  g.mat('cast', '#b08a45', { rough: -0.3 }); g.box(-0.13, 0.025, 0.06, 0.13, 0.04, 0.085, { bevel: 0.003 });
  g.mat('plain', '#2b2622'); for (let k = 0; k < 13; k++) g.box(0.1, 0.0255, -0.15 + k * 0.026, 0.13, 0.026, -0.148 + k * 0.026, { faces: 'Y' });
  return { tier: 'd', cast: false };
});

// Pigeonholes of turn cards by flat: a grid, cards edged by Hollow week colour, some pulled forward. p: { w, h, wood, seed }
defineProp('kittiwake.turncards', (g, p) => {
  const w = p.w || 1.8, h = p.h || 1.6, d = 0.28, wood = p.wood || BIRD.ash, cols = Math.max(4, Math.round(w / 0.16)), rows = Math.max(4, Math.round(h / 0.14)), rng = new Rng(hashStr('tc' + (p.seed || 0) + w));
  const WEEK = [BIRD.kingfisher, BIRD.goldfinch, BIRD.robin, BIRD.greenfinch, BIRD.jay, BIRD.rose, BIRD.fawn, BIRD.slate];
  g.mat('wood', wood, { rough: -0.05 });
  for (let i = 0; i <= cols; i++) { const x = -w / 2 + i * w / cols; g.box(x - 0.008, 0, -d / 2, x + 0.008, h, d / 2, { faces: 'xXZ' }); }
  for (let j = 0; j <= rows; j++) { const y = j * h / rows; g.box(-w / 2, y - 0.008, -d / 2, w / 2, y + 0.008, d / 2, { faces: 'yYZ' }); }
  g.mat('wood', shadeHex(wood, 0.55)); g.box(-w / 2, 0, -d / 2, w / 2, h, -d / 2 + 0.01, { faces: 'Z' });
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    if (rng.f(0, 1) < 0.12) continue;
    const x = -w / 2 + (i + 0.5) * w / cols, y = j * h / rows + 0.01, out = rng.f(0, 1) < 0.1 ? 0.06 : 0;
    g.mat('paper', '#f3ead6'); g.box(x - 0.055, y, -0.08, x + 0.055, y + h / rows * 0.7, d / 2 - 0.03 + out, { faces: 'xXYZ' });
    g.mat('paper', WEEK[(i * 3 + j) % 8]); g.box(x - 0.055, y + h / rows * 0.7 - 0.012, d / 2 - 0.03 + out, x + 0.055, y + h / rows * 0.7, d / 2 - 0.028 + out, { faces: 'YZ' });
  }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});

// The petition lectern: a stand, a sloping desk, the book open on facing pages with names in two columns, one pencil
// on one string tied at the middle. The reader stands at +z. p: { wood, fill (0..1 of each page), lean (FOR heavier: >0) }
defineProp('kittiwake.petition', (g, p) => {
  const wood = p.wood || BIRD.ash, rng = new Rng(hashStr('pe' + (p.fill || 0))), fill = p.fill === undefined ? 0.7 : p.fill, lean = p.lean || 0;
  g.mat('wood', shadeHex(wood, 0.75), { rough: -0.05 }); g.box(-0.26, 0, -0.2, 0.26, 0.05, 0.2, { bevel: 0.012 });
  g.box(-0.05, 0.05, -0.05, 0.05, 1.0, 0.05, { faces: 'xXzZ' });
  g.push(); g.move(0, 1.04, 0); g.rotX(-0.3);
  g.mat('wood', wood, { rough: -0.05 }); g.box(-0.34, -0.03, -0.24, 0.34, 0.0, 0.24, { bevel: 0.01 }); g.box(-0.34, 0, 0.21, 0.34, 0.03, 0.24, { faces: 'yYzZ' });
  g.mat('leather', BIRD.red); g.box(-0.3, 0.0, -0.21, 0.3, 0.012, 0.2, { faces: 'xXzZY' });
  g.mat('paper', '#f3ead6'); g.box(-0.29, 0.012, -0.2, -0.008, 0.026, 0.19, { faces: 'xXzZY' }); g.box(0.008, 0.012, -0.2, 0.29, 0.026, 0.19, { faces: 'xXzZY' });
  g.mat('plain', '#2b2622');
  for (const side of [-1, 1]) {
    const f = Math.min(1, Math.max(0.15, fill + side * -lean * 0.3)), n = Math.round(18 * f);
    g.box(side * 0.15 - 0.09, 0.0265, -0.19, side * 0.15 + 0.09, 0.027, -0.175, { faces: 'Y' });
    for (let k = 0; k < n; k++) { const z = -0.15 + k * 0.018, l = rng.f(0.06, 0.12); g.box(side * 0.15 - 0.11, 0.0262, z, side * 0.15 - 0.11 + l, 0.0265, z + 0.004, { faces: 'Y' }); }
  }
  g.mat('weave', BIRD.goldfinch); g.box(-0.004, 0.026, -0.2, 0.004, 0.028, 0.26, { faces: 'Y' });
  g.mat('paint', BIRD.goldfinch); g.tube([[0.04, 0.035, 0.12], [0.16, 0.035, 0.15]], 0.004, { segs: 5 });
  g.pop();
  g.mat('weave', '#e8e2d0'); g.tube([[0, 1.03, 0.2], [0.05, 0.85, 0.24], [0.1, 1.07, 0.18]], 0.002, { segs: 3, caps: false });
  return { posts: [[0, 0, 0.05, 0, 1.1]], tier: 's' };
});

// A swap board: cork in a frame with cards pinned up, a few with two signatures and a red tick. p: { w, h, n, seed }
defineProp('kittiwake.swapboard', (g, p) => {
  const w = p.w || 1.6, h = p.h || 1.0, rng = new Rng(hashStr('sw' + (p.seed || 0) + w)), n = p.n || Math.round(w * h * 9);
  g.mat('wood', BIRD.ash); g.box(-w / 2 - 0.04, -0.04, 0, w / 2 + 0.04, h + 0.04, 0.03, { faces: 'xXyYZ' });
  g.mat('felt', '#b48a5a'); g.box(-w / 2, 0, 0.03, w / 2, h, 0.034, { faces: 'Z' });
  for (let k = 0; k < n; k++) {
    const cw = rng.f(0.1, 0.16), ch = rng.f(0.07, 0.11), x = rng.f(-w / 2 + cw / 2 + 0.02, w / 2 - cw / 2 - 0.02), y = rng.f(ch / 2 + 0.02, h - ch / 2 - 0.02), z = 0.035 + k * 0.0004;
    g.mat('paper', rng.pick(['#f3ead6', '#efe4c8', '#e6eef2', '#f2e2e4', '#eef2dc'])); g.box(x - cw / 2, y - ch / 2, z, x + cw / 2, y + ch / 2, z + 0.002, { faces: 'Z' });
    g.mat('paint', rng.pick(LININGS)); g.box(x - 0.006, y + ch / 2 - 0.016, z + 0.002, x + 0.006, y + ch / 2 - 0.004, z + 0.008, { faces: 'xXyYZ' });
    if (rng.f(0, 1) < 0.3) { g.mat('plain', BIRD.red); g.box(x + cw / 2 - 0.03, y - ch / 2 + 0.01, z + 0.002, x + cw / 2 - 0.01, y - ch / 2 + 0.02, z + 0.003, { faces: 'Z' }); }
  }
  return { tier: 's', cast: false };
});
