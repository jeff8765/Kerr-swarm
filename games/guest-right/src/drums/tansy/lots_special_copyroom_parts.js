// special.copyroom: the props a copy room stamps (content/drums/tansy.md, section 5). Drawn at the origin, front toward
// +z (the side a person works from), feet on y = 0.
import { defineProp } from '../../world/props.js';
import { shadeHex, Rng } from '../../core/util.js';

export const COPYROOM_PROPS = ['tansy.cp.press', 'tansy.cp.pigeon', 'tansy.cp.keybench', 'tansy.cp.bin', 'tansy.cp.line', 'tansy.cp.shelf'];

const SHEET = '#efe6d2', BLUE = '#c3cbe0', INK = '#22283a';

// A hand press: two cast cheeks on a timber stand, the bed with a sheet on it, the platen on its screw (or gone, the
// screw bare, when the press is down), the bar lever to one side, an ink slab and roller beside it; or the whole of it
// under a cloth when the room is shut. p: { body, down, cover, cloth }
defineProp('tansy.cp.press', (g, p) => {
  if (p.cover) {
    g.mat('weave', p.cloth || '#cfc6b0', { rough: 0.1 }); g.box(-0.62, 0, -0.42, 0.62, 1.62, 0.42, { bevel: 0.08, faces: 'xXYzZ' });
    g.box(-0.66, 0, -0.46, 0.66, 0.4, 0.46, { faces: 'xXzZ' });
    return { solid: [[-0.62, 0, -0.42, 0.62, 1.4, 0.42]], tier: 's' };
  }
  const body = p.body || '#34466e';
  g.mat('wood', '#6a5440'); g.box(-0.6, 0, -0.4, 0.6, 0.72, 0.4, { faces: 'xXYzZ', bevel: 0.015 });
  g.mat('cast', body, { rough: 0.05 });
  for (const x of [-0.5, 0.5]) g.box(x - 0.06, 0.72, -0.18, x + 0.06, 1.7, -0.06, { faces: 'xXzZ', bevel: 0.01 });
  g.box(-0.56, 1.6, -0.2, 0.56, 1.76, -0.04, { bevel: 0.02 });
  g.mat('brushed', '#9ea4a6'); g.box(-0.42, 0.72, -0.3, 0.42, 0.78, 0.32, { bevel: 0.006 });
  g.mat('paper', SHEET); g.box(-0.2, 0.781, -0.12, 0.2, 0.784, 0.16, { faces: 'Y' });
  g.mat('brushed', '#b9bcbc'); g.cyl(0, 1.12, -0.12, 0.035, 0.5, { segs: 8 });
  if (!p.down) { g.mat('cast', '#c8c2b0'); g.box(-0.3, 1.02, -0.3, 0.3, 1.1, 0.22, { bevel: 0.01 }); }
  else { g.mat('plain', '#e8dcc0'); g.box(-0.16, 1.02, -0.06, 0.16, 1.22, -0.05, { faces: 'zZ' }); }
  g.mat('cast', '#2a2a2a'); g.push(); g.move(0, 1.62, -0.12); g.rotY(0.6); g.tube([[0, 0, 0], [0.75, 0.06, 0], [0.82, 0.08, 0.02]], 0.02, { segs: 6 }); g.ball(0.84, 0.08, 0.02, 0.045, 0.045, 0.045, { segs: 8, rings: 5 }); g.pop();
  // the ink slab and its roller on a shelf at the right
  g.mat('wood', '#6a5440'); g.box(0.62, 0.62, -0.25, 1.0, 0.66, 0.25, { bevel: 0.005 });
  g.mat('glaze', INK, { rough: -0.4 }); g.box(0.65, 0.66, -0.22, 0.97, 0.675, 0.18);
  g.mat('cast', '#3a3632'); g.push(); g.move(0.81, 0.705, 0.05); g.rotZ(Math.PI / 2); g.cyl(0, -0.09, 0, 0.03, 0.18, { segs: 10 }); g.pop();
  return { solid: [[-0.6, 0, -0.4, 1.0, 1.4, 0.4]], tier: 's' };
});

// A case of pigeonholes: cells 0.3 wide and 0.24 tall, a name slip under each, papers in some, a white sheet curling
// out of a few. p: { w, h, seed, wood, fill, mine (a cell index lit with a blue slip, the guest's) }
defineProp('tansy.cp.pigeon', (g, p) => {
  const w = p.w || 2.4, h = p.h || 2.0, cw = 0.3, ch = 0.24, cols = Math.max(1, Math.floor(w / cw)), rows = Math.max(1, Math.floor((h - 0.6) / ch)), wood = p.wood || '#8a6a46';
  const x0 = -cols * cw / 2, y0 = 0.6, r = new Rng(((p.seed || 1) * 2654435761) >>> 0), fill = p.fill === undefined ? 0.6 : p.fill;
  g.mat('wood', wood); g.box(x0 - 0.04, 0, -0.32, -x0 + 0.04, y0, 0.0, { faces: 'xXYz', bevel: 0.01 });
  g.box(x0 - 0.04, y0, -0.32, x0, y0 + rows * ch + 0.04, 0.0, { faces: 'xXzZY' }); g.box(-x0, y0, -0.32, -x0 + 0.04, y0 + rows * ch + 0.04, 0.0, { faces: 'xXzZY' });
  g.box(x0 - 0.04, y0 + rows * ch, -0.32, -x0 + 0.04, y0 + rows * ch + 0.05, 0.0, { faces: 'yYzZ' });
  g.mat('wood', shadeHex(wood, 0.55)); g.box(x0, y0, -0.32, -x0, y0 + rows * ch, -0.3, { faces: 'Z' });
  g.mat('wood', wood);
  for (let i = 0; i <= rows; i++) g.box(x0, y0 + i * ch - 0.008, -0.3, -x0, y0 + i * ch + 0.008, 0.0, { faces: 'yYZ' });
  for (let j = 1; j < cols; j++) g.box(x0 + j * cw - 0.008, y0, -0.3, x0 + j * cw + 0.008, y0 + rows * ch, 0.0, { faces: 'xXZ' });
  // papers, slips
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const x = x0 + j * cw, y = y0 + i * ch, k = i * cols + j;
    g.mat('paper', '#f4efe2'); g.box(x + 0.06, y + ch - 0.02, 0.0005, x + cw - 0.06, y + ch - 0.005, 0.002, { faces: 'Z' });
    if (k === p.mine) { g.mat('paper', BLUE); g.box(x + 0.03, y + 0.01, -0.28, x + cw - 0.03, y + 0.09, -0.02, { faces: 'YzZ' }); g.box(x + 0.05, y + 0.09, -0.04, x + cw - 0.05, y + 0.16, -0.035, { faces: 'zZ' }); continue; }
    if (r.next() > fill) continue;
    const n = 1 + Math.floor(r.next() * 4);
    g.mat('paper', r.next() < 0.3 ? BLUE : SHEET); g.box(x + 0.03, y + 0.01, -0.28, x + cw - 0.03, y + 0.01 + n * 0.012, -0.03 + r.next() * 0.02, { faces: 'YzZ' });
  }
  return { solid: [[x0 - 0.04, 0, -0.32, -x0 + 0.04, y0 + rows * ch + 0.05, 0]], tier: 's' };
});

// The key bench: a bench with a vice, a cutting wheel on a cast stand, a board of blanks on hooks behind (toward -z),
// keys cut today on the lowest row of hooks. p: { w, wood, cut (keys on the cut-today hooks), mine (one more, tagged blue) }
defineProp('tansy.cp.keybench', (g, p) => {
  const w = p.w || 2.0, wood = p.wood || '#8a6a46';
  g.mat('wood', wood); g.box(-w / 2, 0.86, -0.32, w / 2, 0.92, 0.3, { bevel: 0.01 });
  for (const x of [-w / 2 + 0.08, w / 2 - 0.08]) g.box(x - 0.05, 0, -0.26, x + 0.05, 0.86, 0.24, { faces: 'xXzZ' });
  g.box(-w / 2 + 0.05, 0.25, -0.26, w / 2 - 0.05, 0.28, 0.2, { faces: 'yY' });
  g.mat('cast', '#5b6266'); g.box(-w / 2 + 0.15, 0.92, -0.05, -w / 2 + 0.4, 1.06, 0.12, { bevel: 0.01 }); g.box(-w / 2 + 0.2, 1.06, 0.0, -w / 2 + 0.35, 1.12, 0.07);
  g.box(0.1, 0.92, -0.15, 0.5, 1.06, 0.1, { bevel: 0.01 });
  g.mat('brushed', '#b9bcbc'); g.push(); g.move(0.3, 1.18, -0.05); g.rotX(Math.PI / 2); g.cyl(0, -0.015, 0, 0.1, 0.03, { segs: 16 }); g.pop(); g.box(0.2, 1.06, 0.02, 0.4, 1.1, 0.08);
  // the blanks board
  g.mat('wood', shadeHex(wood, 0.8)); g.box(-w / 2 + 0.1, 1.2, -0.32, w / 2 - 0.1, 2.0, -0.3, { faces: 'Z' });
  g.mat('brushed', '#c9b27a', { rough: -0.2 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) { const x = -w / 2 + 0.25 + j * (w - 0.5) / 8, y = 1.85 - i * 0.17; g.box(x - 0.012, y - 0.07, -0.3, x + 0.012, y, -0.29, { faces: 'xXZ' }); }
  g.mat('brushed', '#d9c28a', { rough: -0.3 });
  const cut = Math.min(8, p.cut || 0); for (let j = 0; j < cut; j++) { const x = -w / 2 + 0.3 + j * 0.16; g.box(x - 0.01, 1.24, -0.29, x + 0.01, 1.32, -0.28, { faces: 'xXZ' }); g.box(x + 0.03, 1.24, -0.29, x + 0.05, 1.32, -0.28, { faces: 'xXZ' }); }
  if (p.mine) { const x = w / 2 - 0.4; g.box(x - 0.01, 1.24, -0.29, x + 0.01, 1.32, -0.28); g.box(x + 0.03, 1.24, -0.29, x + 0.05, 1.32, -0.28); g.mat('paper', BLUE); g.box(x - 0.04, 1.18, -0.285, x + 0.08, 1.23, -0.28, { faces: 'Z' }); }
  return { solid: [[-w / 2, 0, -0.32, w / 2, 1.0, 0.3]], tier: 's' };
});

// The paper-back bin: a timber box with a slot lid, sheets showing to the fill line. p: { fill (0..1), wood }
defineProp('tansy.cp.bin', (g, p) => {
  const f = Math.max(0.05, Math.min(1, p.fill || 0.3)), wood = p.wood || '#8a6a46';
  g.mat('wood', wood); g.box(-0.32, 0, -0.24, 0.32, 0.78, -0.2, { faces: 'zZ' }); g.box(-0.32, 0, 0.2, 0.32, 0.78, 0.24, { faces: 'zZ' });
  g.box(-0.32, 0, -0.24, -0.28, 0.78, 0.24, { faces: 'xX' }); g.box(0.28, 0, -0.24, 0.32, 0.78, 0.24, { faces: 'xX' });
  g.mat('paper', SHEET); for (let i = 0; i < 4; i++) g.box(-0.27 + i * 0.01, 0.05, -0.19, 0.27, 0.05 + f * 0.68 - i * 0.03, 0.19 - i * 0.02, { faces: 'Y' });
  g.mat('wood', shadeHex(wood, 0.8)); g.box(-0.34, 0.78, -0.26, -0.04, 0.81, 0.26, { faces: 'yYxX' }); g.box(0.04, 0.78, -0.26, 0.34, 0.81, 0.26, { faces: 'yYxX' });
  return { solid: [[-0.32, 0, -0.24, 0.32, 0.8, 0.24]], tier: 's' };
});

// A drying line: two poles and a string along x, sheets pegged to it. p: { w, n, blue }
defineProp('tansy.cp.line', (g, p) => {
  const w = p.w || 2.4, n = p.n === undefined ? 6 : p.n;
  g.mat('wood', '#6a5440'); for (const x of [-w / 2, w / 2]) g.box(x - 0.025, 0, -0.025, x + 0.025, 2.0, 0.025, { faces: 'xXzZ' });
  g.mat('plain', '#d8d0c0'); g.box(-w / 2, 1.96, -0.004, w / 2, 1.966, 0.004, { faces: 'yYzZ' });
  for (let i = 0; i < n; i++) { const x = -w / 2 + 0.25 + i * (w - 0.5) / Math.max(1, n - 1); g.mat('paper', p.blue && i % 2 ? BLUE : SHEET); g.box(x - 0.1, 1.66, -0.002, x + 0.1, 1.96, 0.002, { faces: 'zZ' }); }
  return { cast: false, tier: 'd' };
});

// The paper store: open shelves of reams and returned sheets in bundles. p: { w, h }
defineProp('tansy.cp.shelf', (g, p) => {
  const w = p.w || 2.4, h = p.h || 2.2;
  g.mat('wood', '#7a6046'); for (const x of [-w / 2, w / 2 - 0.04]) g.box(x, 0, -0.4, x + 0.04, h, 0, { faces: 'xXzZY' });
  for (let i = 0; i < 5; i++) g.box(-w / 2, 0.08 + i * (h - 0.1) / 4, -0.4, w / 2, 0.11 + i * (h - 0.1) / 4, 0, { faces: 'yYZ' });
  for (let i = 0; i < 4; i++) for (let j = 0; j < Math.floor(w / 0.36); j++) {
    const y = 0.11 + i * (h - 0.1) / 4, x = -w / 2 + 0.08 + j * 0.36, t = 0.08 + ((i * 7 + j * 3) % 5) * 0.04;
    g.mat('paper', (i + j) % 4 === 0 ? '#d9cdb2' : SHEET); g.box(x, y, -0.36, x + 0.3, y + t, -0.04, { faces: 'yYzZxX' });
    if ((i * 5 + j) % 3 === 0) { g.mat('weave', '#b8956a'); g.box(x + 0.13, y, -0.37, x + 0.17, y + t + 0.005, -0.03, { faces: 'yYZ' }); }
  }
  return { solid: [[-w / 2, 0, -0.4, w / 2, h, 0]], tier: 's' };
});
