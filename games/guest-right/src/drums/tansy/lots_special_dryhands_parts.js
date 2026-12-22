// special.dryhands: the props the Dry Hands' room stamps (content/drums/tansy.md, section 5). Drawn at the origin,
// front toward +z, feet on y = 0.
import { defineProp } from '../../world/props.js';
import { shadeHex } from '../../core/util.js';

export const DRYHANDS_PROPS = ['tansy.cardtable', 'tansy.chairup', 'tansy.sheeted', 'tansy.ribbontray', 'tansy.ledgers', 'tansy.cakestand'];

// A card table: square, green baize in a wooden rim, four turned legs; a hand of cards dealt out, or a pack squared.
// p: { baize, wood, dealt, seed }
defineProp('tansy.cardtable', (g, p) => {
  const wood = p.wood || '#5a3a26', bz = p.baize || '#2f5a3a', s = 0.45, seed = p.seed || 0;
  g.mat('wood', wood, { rough: -0.1 }); g.box(-s, 0.7, -s, s, 0.75, s, { bevel: 0.012 });
  for (const x of [-s + 0.06, s - 0.06]) for (const z of [-s + 0.06, s - 0.06]) g.lathe(x, z, [[0.03, 0], [0.025, 0.3], [0.035, 0.5], [0.03, 0.7]], { segs: 6 });
  g.mat('felt', bz); g.box(-s + 0.05, 0.75, -s + 0.05, s - 0.05, 0.754, s - 0.05, { faces: 'Y' });
  g.mat('paper', '#f4efe2');
  if (p.dealt) {
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, cx = Math.sin(a) * 0.28, cz = Math.cos(a) * 0.28; for (let i = 0; i < 3; i++) { g.push(); g.move(cx + Math.cos(a) * (i - 1) * 0.04, 0.755 + i * 0.002, cz - Math.sin(a) * (i - 1) * 0.04); g.rotY(a + (i - 1) * 0.25); g.box(-0.03, 0, -0.045, 0.03, 0.002, 0.045, { faces: 'Y' }); g.pop(); } }
    g.box(-0.05, 0.755, -0.04, 0.05, 0.775, 0.04); g.mat('paint', '#b5313c'); g.box(0.07, 0.755, -0.03, 0.13, 0.757, 0.06, { faces: 'Y' });
  } else { g.box(-0.04 + (seed % 3) * 0.05, 0.755, -0.05, 0.04 + (seed % 3) * 0.05, 0.785, 0.05); }
  return { solid: [[-s, 0, -s, s, 0.76, s]], tier: 's' };
});

// A chair put up on a table for the night: the seat on the table top, the legs in the air. Drawn on the table top
// (y = 0 is the top). p: { wood }
defineProp('tansy.chairup', (g, p) => {
  g.mat('wood', p.wood || '#6a4a32');
  g.box(-0.21, 0, -0.2, 0.21, 0.035, 0.2, { bevel: 0.008 });
  for (const x of [-0.18, 0.18]) for (const z of [-0.17, 0.17]) g.box(x - 0.018, 0.035, z - 0.018, x + 0.018, 0.47, z + 0.018, { faces: 'xXzZY' });
  g.box(-0.19, -0.42, -0.24, 0.19, 0.0, -0.2); g.box(-0.19, -0.42, -0.24, -0.16, 0.0, -0.2);
  return { cast: false, tier: 's' };
});

// An armchair under a dust sheet. p: { sheet }
defineProp('tansy.sheeted', (g, p) => {
  g.mat('weave', p.sheet || '#ece6d8', { sway: 0.05 });
  g.box(-0.4, 0, -0.38, 0.4, 0.5, 0.38, { bevel: 0.06 }); g.box(-0.4, 0.5, -0.4, 0.4, 1.0, -0.14, { bevel: 0.08 });
  for (const sx of [-1, 1]) g.box(sx * 0.4 - 0.12, 0.5, -0.32, sx * 0.4 + 0.02, 0.7, 0.36, { bevel: 0.05 });
  g.mat('weave', shadeHex(p.sheet || '#ece6d8', 0.9)); g.box(-0.42, 0, 0.3, 0.42, 0.2, 0.4, { bevel: 0.04 });
  return { solid: [[-0.42, 0, -0.4, 0.42, 0.7, 0.4]], tier: 's' };
});

// A tray of gold ribbons for the lapel, cut and folded, in petition weeks. p: { n }
defineProp('tansy.ribbontray', (g, p) => {
  const n = p.n === undefined ? 12 : p.n;
  g.mat('wood', '#6a4a32'); g.box(-0.18, 0, -0.12, 0.18, 0.02, 0.12); g.box(-0.18, 0.02, -0.12, 0.18, 0.045, -0.11); g.box(-0.18, 0.02, 0.11, 0.18, 0.045, 0.12);
  g.mat('weave', '#e7b22b', { rough: -0.2 });
  for (let i = 0; i < n; i++) { const x = -0.15 + (i % 6) * 0.06, z = -0.07 + Math.floor(i / 6) * 0.1; g.box(x - 0.012, 0.02, z - 0.04, x + 0.012, 0.026 + (i % 3) * 0.002, z + 0.04); }
  return { cast: false };
});

// The petition ledgers: a white one and a blue one, open, with a carbon between; a pen on a string. p: { covered }
defineProp('tansy.ledgers', (g, p) => {
  if (p.covered) { g.mat('weave', '#3f6b3a'); g.box(-0.42, 0, -0.2, 0.42, 0.07, 0.2, { bevel: 0.03 }); return { cast: false }; }
  for (const [x, c] of [[-0.21, '#f4efe2'], [0.21, '#c3cbe0']]) {
    g.mat('leather', '#26392b'); g.box(x - 0.2, 0, -0.15, x + 0.2, 0.02, 0.15);
    g.mat('paper', c); g.box(x - 0.19, 0.02, -0.14, x - 0.005, 0.04, 0.14, { bevel: 0.004 }); g.box(x + 0.005, 0.02, -0.14, x + 0.19, 0.04, 0.14, { bevel: 0.004 });
    g.mat('paint', '#2a1d1e'); for (let i = 0; i < 6; i++) g.box(x + 0.02, 0.041, -0.11 + i * 0.04, x + 0.16, 0.042, -0.105 + i * 0.04, { faces: 'Y' });
  }
  g.mat('cast', '#2a2a2a'); g.box(0.36, 0.04, 0.04, 0.38, 0.05, 0.2); g.mat('weave', '#e7b22b'); g.tube([[0.37, 0.05, 0.04], [0.42, 0.02, -0.05], [0.45, 0.0, -0.18]], 0.004, { segs: 3 });
  return { cast: false };
});

// A cake on a stand under a mesh cover, a knife, a cake book. p: { cake }
defineProp('tansy.cakestand', (g, p) => {
  g.mat('glaze', '#f2ead9'); g.lathe(0, 0, [[0.06, 0], [0.03, 0.08], [0.16, 0.1], [0.16, 0.115]], { segs: 12 });
  g.mat('plain', p.cake || '#d9b878'); g.lathe(0, 0, [[0.13, 0.115], [0.13, 0.19], [0, 0.19]], { segs: 12 });
  g.mat('plain', '#f2a08c'); g.box(-0.02, 0.19, -0.02, 0.02, 0.2, 0.02);
  g.mat('cast', '#9ba4a8'); g.box(0.2, 0, -0.02, 0.36, 0.008, 0.01);
  g.mat('paper', '#8796b8'); g.box(-0.36, 0, -0.1, -0.2, 0.025, 0.1); g.mat('paper', '#f4efe2'); g.box(-0.355, 0.025, -0.095, -0.205, 0.028, 0.095, { faces: 'Y' });
  return { cast: false };
});
