// Carillon's shop props (carillon.*): felt on rollers and on hooks, plugs on cords, the broth pot on the loop, ropes and
// sallies, spools and reels, the lid wall and the rim press, a hand bell. Front toward +z, feet on y = 0. Drawn cheaply:
// a shop has 25,000 triangles for everything.
import { defineProp } from '../../world/props.js';
import { Rng, shadeHex, hashStr } from '../../core/util.js';
import { cupL, jarL } from '../../places/lots_shops_food_kit.js';
import { C, LIDS, GLAZES } from './lots_shops_kit.js';

const list = (v, d) => (v ? String(v).split(',') : d);

// One hand bell, mouth down, handle up: at (x, y, z), r the mouth's radius
export function handBellL(g, x, y, z, r, metal, handle) {
  g.mat('cast', metal || C.bronze, { rough: -0.3 });
  g.lathe(x, z, [[r, y], [r * 0.96, y + r * 0.2], [r * 0.72, y + r * 0.7], [r * 0.6, y + r * 1.3], [r * 0.3, y + r * 1.5], [0, y + r * 1.55]], { segs: 10, capBottom: false });
  g.mat('wood', handle || C.brown); g.cyl(x, y + r * 1.5, z, r * 0.2, r * 1.6, { segs: 6 });
}
// A plug pair on a cord, lying on a tray (y is the tray top): two small beads and a loop of cord between them
export function plugPairL(g, x, y, z, plug, cord, bell) {
  g.mat('plain', plug, { rough: -0.2 }); g.ball(x - 0.035, y + 0.008, z, 0.009, 0.008, 0.012, { segs: 5, rings: 3 }); g.ball(x + 0.035, y + 0.008, z, 0.009, 0.008, 0.012, { segs: 5, rings: 3 });
  g.mat('weave', cord); g.tube([[x - 0.03, y + 0.004, z + 0.01], [x - 0.02, y + 0.003, z + 0.06], [x + 0.02, y + 0.003, z + 0.06], [x + 0.03, y + 0.004, z + 0.01]], 0.002, { segs: 3, caps: false });
  if (bell) { g.mat('cast', C.bronze, { rough: -0.3 }); g.ball(x, y + 0.006, z + 0.065, 0.007, 0.007, 0.007, { segs: 5, rings: 3 }); }
}

// Felt bolts on rollers: two side boards, rolls in tiers, a length hanging off some. p: { w, cols: 'a,b,..', tiers, seed }
defineProp('carillon.feltrack', (g, p) => {
  const w = p.w || 1.6, tiers = p.tiers || 3, d = 0.46, cols = list(p.cols, [C.charcoal, C.oatmeal, C.cream]), rng = new Rng(hashStr('fr' + (p.seed || 0) + w));
  const H = 0.45 + tiers * 0.5;
  g.mat('wood', C.brown, { rough: -0.05 });
  for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.03, 0, -d / 2, sx * w / 2 + 0.03, H, d / 2, { faces: 'xXzZY', bevel: 0.006 });
  g.box(-w / 2, 0.08, -d / 2, w / 2, 0.11, d / 2, { faces: 'yYzZ' });
  for (let t = 0; t < tiers; t++) {
    const y = 0.4 + t * 0.5, z = t % 2 ? 0.02 : -0.02, n = 1 + (w > 1.2 ? 1 : 0);
    for (let k = 0; k < n; k++) {
      const x0 = -w / 2 + 0.05 + k * (w - 0.1) / n, x1 = x0 + (w - 0.1) / n - 0.04, col = cols[(t * 2 + k + (p.seed || 0)) % cols.length], r = rng.f(0.1, 0.16);
      g.push(); g.move((x0 + x1) / 2, y, z); g.rotZ(Math.PI / 2);
      g.mat('felt', col); g.cyl(0, -(x1 - x0) / 2, 0, r, x1 - x0, { segs: 9 });
      g.mat('wood', C.ash); g.cyl(0, -(x1 - x0) / 2 - 0.03, 0, 0.025, x1 - x0 + 0.06, { segs: 5 });
      g.pop();
      if (rng.chance(0.45)) { g.mat('felt', col); g.box(x0 + 0.05, y - 0.38, z + r - 0.01, x1 - 0.05, y, z + r + 0.005, { faces: 'zZxX' }); }
    }
  }
  g.mat('wood', shadeHex(C.brown, 1.15)); g.box(-w / 2 - 0.04, H, -d / 2 - 0.02, w / 2 + 0.04, H + 0.05, d / 2 + 0.02, { bevel: 0.008 });
  return { solid: [[-w / 2, 0, -d / 2, w / 2, H, d / 2]], tier: 's' };
});

// Door felts folded over a rail on hooks, a paper tag on each. p: { w, n, cols, tags }
defineProp('carillon.feltsheets', (g, p) => {
  const w = p.w || 1.6, n = p.n || 4, cols = list(p.cols, [C.charcoal, C.oatmeal]);
  g.mat('cast', C.bronze, { rough: -0.2 }); g.tube([[-w / 2, 2.12, 0.06], [w / 2, 2.12, 0.06]], 0.014, { segs: 6, caps: true });
  for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.02, 2.06, 0, sx * w / 2 + 0.02, 2.16, 0.07);
  for (let i = 0; i < n; i++) {
    const x0 = -w / 2 + 0.06 + i * (w - 0.12) / n, x1 = x0 + Math.min(0.85, (w - 0.12) / n * 1.6), z = 0.07 + i * 0.035, c = cols[i % cols.length], y1 = 1.0 + (i % 3) * 0.08;
    g.mat('felt', c); g.sheet([x0, 2.13, z], [Math.min(x1, w / 2), 2.13, z], [Math.min(x1, w / 2) - 0.01, y1, z + 0.01], [x0 + 0.01, y1, z + 0.01], { nu: 2, nv: 2, ripple: 0.006 });
    if (p.tags !== false) { g.mat('paper', '#f3ead6'); g.box(x0 + 0.06, y1 + 0.1, z + 0.012, x0 + 0.13, y1 + 0.2, z + 0.015, { faces: 'zZ' }); }
  }
  return { tier: 's', cast: false };
});

// The felt cutting table: a felt length run out from its bolt, shears, a brass rule, a chalk line. p: { w, d, felt, wood }
defineProp('carillon.cuttable', (g, p) => {
  const w = p.w || 1.8, d = p.d || 0.95, h = 0.88, wood = p.wood || C.ash, felt = p.felt || C.charcoal;
  g.mat('wood', shadeHex(wood, 0.7)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (w / 2 - 0.08) - 0.03, 0, sz * (d / 2 - 0.08) - 0.03, sx * (w / 2 - 0.08) + 0.03, h - 0.05, sz * (d / 2 - 0.08) + 0.03, { faces: 'xXzZ' });
  g.box(-w / 2 + 0.1, 0.14, -d / 2 + 0.1, w / 2 - 0.1, 0.17, d / 2 - 0.1, { faces: 'yY' });
  g.mat('wood', wood, { rough: -0.1 }); g.box(-w / 2, h - 0.05, -d / 2, w / 2, h, d / 2, { bevel: 0.01 });
  g.mat('cast', C.bronze, { rough: -0.3 }); g.box(-w / 2 + 0.02, h, d / 2 - 0.05, w / 2 - 0.02, h + 0.003, d / 2 - 0.02, { faces: 'Y' });
  g.mat('felt', felt); g.box(-w / 2 + 0.25, h, -d / 2 + 0.12, w / 2 - 0.15, h + 0.012, d / 2 - 0.12, { faces: 'YxXzZ' });
  g.push(); g.move(-w / 2 + 0.12, h + 0.12, 0); g.rotX(Math.PI / 2); g.cyl(0, -d / 2 + 0.1, 0, 0.12, d - 0.2, { segs: 9 }); g.pop();
  g.mat('plain', '#f3ecd8'); g.box(-w / 2 + 0.6, h + 0.0125, -0.2, w / 2 - 0.3, h + 0.0135, -0.19, { faces: 'Y' });
  g.mat('brushed', '#a9a39a', { rough: -0.3 }); g.box(0.1, h + 0.013, 0.05, 0.36, h + 0.02, 0.075); g.box(0.1, h + 0.013, 0.09, 0.36, h + 0.02, 0.11);
  g.mat('paint', C.plum); g.box(-0.04, h + 0.013, 0.04, 0.1, h + 0.026, 0.12);
  // a stack of cut door felts at the far end
  g.mat('felt', shadeHex(felt, 1.15)); for (let i = 0; i < 4; i++) g.box(w / 2 - 0.55, 0.17 + i * 0.03, -0.3, w / 2 - 0.12, 0.195 + i * 0.03, 0.3, { faces: 'YxXzZ' });
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's', surf: 'wood' };
});

// The take-back bin: slatted, full of old felt folded for the mill. p: { w, d, fill (0..1), cols }
defineProp('carillon.takeback', (g, p) => {
  const w = p.w || 0.9, d = p.d || 0.6, h = 0.62, fill = p.fill === undefined ? 0.7 : p.fill, cols = list(p.cols, [C.charcoal, '#5a5850', C.oatmeal]);
  g.mat('wood', '#8a7660', { rough: 0.1 });
  for (let i = 0; i < 4; i++) { const y0 = 0.04 + i * 0.145, y1 = y0 + 0.11; g.box(-w / 2, y0, d / 2 - 0.02, w / 2, y1, d / 2, { faces: 'zZyY' }); g.box(-w / 2, y0, -d / 2, w / 2, y1, -d / 2 + 0.02, { faces: 'zZyY' }); g.box(-w / 2, y0, -d / 2, -w / 2 + 0.02, y1, d / 2, { faces: 'xXyY' }); g.box(w / 2 - 0.02, y0, -d / 2, w / 2, y1, d / 2, { faces: 'xXyY' }); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (w / 2 - 0.03) - 0.025, 0, sz * (d / 2 - 0.03) - 0.025, sx * (w / 2 - 0.03) + 0.025, h, sz * (d / 2 - 0.03) + 0.025, { faces: 'xXzZY' });
  const top = 0.08 + fill * (h - 0.12), n = Math.max(2, Math.round(fill * 7));
  for (let i = 0; i < n; i++) { const y = 0.06 + i * (top - 0.06) / n; g.mat('felt', cols[i % cols.length]); g.box(-w / 2 + 0.04 + (i % 2) * 0.03, y, -d / 2 + 0.04, w / 2 - 0.04 - (i % 3) * 0.02, y + (top - 0.06) / n - 0.004, d / 2 - 0.04, { faces: 'YxXzZ', bevel: 0.01 }); }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});

// A tray of ear plugs on cords, in rows, with a few with little bells for children. p: { w, d, cols, bells, seed }
defineProp('carillon.plugtray', (g, p) => {
  const w = p.w || 0.6, d = p.d || 0.36, cols = list(p.cols, ['#e8dfcb', '#d8a090', '#8e7ac6', '#50627a', '#e2ce6d']), rng = new Rng(hashStr('pt' + (p.seed || 0)));
  g.mat('wood', C.brown, { rough: -0.1 }); g.box(-w / 2, 0, -d / 2, w / 2, 0.03, d / 2, { faces: 'xXyYzZ', bevel: 0.006 });
  g.mat('felt', C.plum); g.box(-w / 2 + 0.02, 0.03, -d / 2 + 0.02, w / 2 - 0.02, 0.032, d / 2 - 0.02, { faces: 'Y' });
  const nx = Math.max(2, Math.floor((w - 0.06) / 0.11)), nz = Math.max(2, Math.floor((d - 0.04) / 0.1));
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (rng.chance(0.15)) continue; plugPairL(g, -w / 2 + 0.06 + i * (w - 0.12) / Math.max(1, nx - 1), 0.032, -d / 2 + 0.04 + j * (d - 0.12) / Math.max(1, nz - 1), cols[(i + j) % cols.length], j % 2 ? C.indigo : C.oatmeal, p.bells && j === nz - 1); }
  return { tier: 'd', cast: false };
});

// The broth pot on the loop: a jacketed pot on a cast stand, the loop pipe in at the jacket and out again, a felt band,
// a tap, a lid with a knob, a ladle on a hook. p: { r, metal, felt }
defineProp('carillon.brothpot', (g, p) => {
  const r = p.r || 0.3, h = 0.5, y0 = 0.5, metal = p.metal || '#a9a49a';
  g.mat('cast', '#3a3632'); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.4; g.tube([[Math.cos(a) * r * 0.95, 0, Math.sin(a) * r * 0.95], [Math.cos(a) * r * 0.8, y0, Math.sin(a) * r * 0.8]], 0.022, { segs: 5 }); }
  g.lathe(0, 0, [[r * 0.82, y0 - 0.02], [r * 0.85, y0 + 0.02]], { segs: 12, capTop: false });
  g.mat('brushed', metal, { rough: -0.25 }); g.lathe(0, 0, [[r * 0.7, y0], [r, y0 + 0.08], [r * 1.02, y0 + h], [r * 1.06, y0 + h + 0.02]], { segs: 14 });
  g.mat('felt', p.felt || C.charcoal); g.cyl(0, y0 + h * 0.35, 0, r * 1.03, h * 0.32, { segs: 14, capTop: false, capBottom: false });
  g.mat('cast', C.bronze, { rough: -0.2 }); g.lathe(0, 0, [[r * 1.04, y0 + h + 0.015], [r * 0.7, y0 + h + 0.08], [r * 0.2, y0 + h + 0.11], [r * 0.1, y0 + h + 0.15], [0, y0 + h + 0.16]], { segs: 14, capBottom: false });
  g.mat('wood', C.brown); g.ball(0, y0 + h + 0.17, 0, 0.035, 0.03, 0.035, { segs: 6, rings: 3 });
  // the loop: in and out of the jacket, down through the floor
  g.mat('cast', '#c47a45', { rough: -0.2 });
  g.tube([[-r * 0.6, 0, -r - 0.12], [-r * 0.6, y0 + 0.12, -r - 0.12], [-r * 0.6, y0 + 0.12, -r * 0.85]], 0.025, { segs: 6, caps: false });
  g.tube([[r * 0.6, 0, -r - 0.12], [r * 0.6, y0 + 0.36, -r - 0.12], [r * 0.6, y0 + 0.36, -r * 0.85]], 0.025, { segs: 6, caps: false });
  g.mat('paint', '#c8402a'); g.cyl(-r * 0.6, 0.3, -r - 0.12, 0.04, 0.03, { segs: 8 });
  // the tap and its drip tray
  g.mat('cast', C.bronze, { rough: -0.3 }); g.tube([[0, y0 + 0.1, r * 0.95], [0, y0 + 0.1, r + 0.1], [0, y0 + 0.04, r + 0.12]], 0.014, { segs: 5 });
  g.box(-0.03, y0 + 0.12, r + 0.05, 0.03, y0 + 0.16, r + 0.08);
  g.mat('brushed', '#8a857c'); g.box(-0.08, y0 - 0.12, r + 0.04, 0.08, y0 - 0.1, r + 0.2, { faces: 'xXyYzZ' });
  // the ladle on a hook at the side
  g.mat('brushed', metal); g.tube([[r + 0.04, y0 + h + 0.05, 0], [r + 0.06, y0 + 0.3, 0]], 0.008, { segs: 4 }); g.lathe(r + 0.06, 0, [[0.0, y0 + 0.2], [0.05, y0 + 0.24], [0.055, y0 + 0.3]], { segs: 8, capTop: false });
  return { posts: [[0, 0, r + 0.05, 0, y0 + h + 0.15]], tier: 's' };
});

// Rows of lidded cups on a tray or shelf, seed-varied. p: { w, d, rows, glazes, lids, seed, full (0..1) }
defineProp('carillon.cups', (g, p) => {
  const w = p.w || 0.8, d = p.d || 0.3, rows = p.rows || 2, rng = new Rng(hashStr('cu' + (p.seed || 0) + w)), G = list(p.glazes, GLAZES), L = list(p.lids, LIDS), full = p.full === undefined ? 0.9 : p.full;
  const nx = Math.max(2, Math.floor(w / 0.095));
  for (let j = 0; j < rows; j++) for (let i = 0; i < nx; i++) { if (rng.f(0, 1) > full) continue; cupL(g, -w / 2 + 0.05 + i * (w - 0.1) / (nx - 1), 0, -d / 2 + 0.05 + j * (d - 0.1) / Math.max(1, rows - 1), G[(i + j) % G.length], L[(i * 3 + j + (p.seed || 0)) % L.length]); }
  return { tier: 'd', cast: false };
});

// A small rack of pepper: three mills and a row of jars (black, white, long). p: { w }
defineProp('carillon.pepper', (g, p) => {
  const w = p.w || 0.6;
  g.mat('wood', C.brown, { rough: -0.1 }); g.box(-w / 2, 0, -0.08, w / 2, 0.02, 0.08, { faces: 'xXyYzZ' }); g.box(-w / 2, 0, -0.09, w / 2, 0.16, -0.075, { faces: 'zZyY' });
  for (let i = 0; i < 3; i++) { const x = -w / 2 + 0.07 + i * 0.09; g.mat('wood', ['#3a2a20', '#7a5534', '#5a3a26'][i]); g.lathe(x, 0.02, [[0.022, 0.02], [0.026, 0.06], [0.02, 0.13], [0.025, 0.15], [0.01, 0.17], [0, 0.175]], { segs: 7 }); }
  const J = ['#2a2420', '#e8e0d0', '#5a3a28', '#c8402a'];
  for (let i = 0; i < 4; i++) jarL(g, w / 2 - 0.06 - i * 0.075, 0.02, 0.02, 0.026, 0.09, J[i], i % 2 ? 'metal' : C.oatmeal);
  return { tier: 'd', cast: false };
});

// A bell rope hanging from the ceiling: rope, the sally (a woven striped grip), the tail tucked in a loop.
// p: { top (y), len, a, b (sally stripes), rope }
defineProp('carillon.sally', (g, p) => {
  const top = p.top || 3.1, len = p.len || 2.2, a = p.a || C.indigo, b = p.b || C.cream, rope = p.rope || '#d8c8a0';
  const sy0 = top - len + 0.7, sy1 = sy0 + 0.75, bot = top - len;
  g.mat('weave', rope); g.tube([[0, top, 0], [0, sy1, 0]], 0.012, { segs: 5, caps: false }); g.tube([[0, sy0, 0], [0, bot + 0.2, 0], [0.04, bot + 0.05, 0.02], [0.08, bot + 0.2, 0.0], [0.03, bot + 0.45, 0]], 0.011, { segs: 5, caps: false });
  const n = 9; for (let i = 0; i < n; i++) { g.mat('weave', i % 3 === 1 ? b : a); g.cyl(0, sy0 + i * (sy1 - sy0) / n, 0, 0.034, (sy1 - sy0) / n, { segs: 6, r1: i === 0 ? 0.022 : i === n - 1 ? 0.03 : 0.034, capTop: i === n - 1, capBottom: i === 0 }); }
  g.mat('cast', C.bronze); g.cyl(0, top - 0.06, 0, 0.03, 0.06, { segs: 6 });
  return { tier: 'd', cast: false };
});

// A rack of spools of cord on pegs. p: { w, h, cols, seed }
defineProp('carillon.spools', (g, p) => {
  const w = p.w || 1.2, h = p.h || 1.6, cols = list(p.cols, ['#d8c8a0', C.indigo, C.cream, C.plum, '#e8e0d0', C.slate]), rng = new Rng(hashStr('sp' + (p.seed || 0)));
  g.mat('wood', C.brown, { rough: -0.05 }); g.box(-w / 2, 0, -0.02, w / 2, h, 0.0, { faces: 'Z' }); for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.025, 0, -0.03, sx * w / 2 + 0.025, h, 0.04, { faces: 'xXzZY' });
  const rows = Math.max(2, Math.floor(h / 0.36)), nx = Math.max(2, Math.floor(w / 0.22));
  for (let j = 0; j < rows; j++) for (let i = 0; i < nx; i++) {
    if (rng.chance(0.12)) continue;
    const x = -w / 2 + 0.12 + i * (w - 0.24) / (nx - 1), y = 0.25 + j * (h - 0.4) / (rows - 1), r = rng.f(0.06, 0.085);
    g.push(); g.move(x, y, 0.0); g.rotX(Math.PI / 2);
    g.mat('wood', C.ash); g.cyl(0, 0.0, 0, r + 0.02, 0.012, { segs: 8 }); g.cyl(0, 0.13, 0, r + 0.02, 0.012, { segs: 8 });
    g.mat('weave', cols[(i + j * 2) % cols.length]); g.cyl(0, 0.012, 0, r, 0.118, { segs: 8, capTop: false, capBottom: false });
    g.pop();
  }
  return { solid: [[-w / 2, 0, -0.03, w / 2, h, 0.2]], tier: 's' };
});

// A long rope bench: a thick top laid with a rope run straight along it, two coils, fids and a brass rule let into the edge.
// p: { L, d, rope, wood }
defineProp('carillon.ropebench', (g, p) => {
  const L = p.L || 3.0, d = p.d || 0.6, h = 0.82, wood = p.wood || '#9a7a52', rope = p.rope || '#d8c8a0';
  g.mat('wood', shadeHex(wood, 0.7)); for (let x = -L / 2 + 0.1; x <= L / 2 - 0.05; x += Math.max(0.9, (L - 0.2) / Math.ceil(L / 1.4))) for (const sz of [-1, 1]) g.box(x - 0.035, 0, sz * (d / 2 - 0.08) - 0.035, x + 0.035, h - 0.06, sz * (d / 2 - 0.08) + 0.035, { faces: 'xXzZ' });
  g.box(-L / 2 + 0.1, 0.16, -0.03, L / 2 - 0.1, 0.2, 0.03, { faces: 'yYzZ' });
  g.mat('wood', wood, { rough: -0.1 }); g.box(-L / 2, h - 0.06, -d / 2, L / 2, h, d / 2, { bevel: 0.01 });
  g.mat('cast', C.bronze, { rough: -0.3 }); g.box(-L / 2 + 0.03, h, d / 2 - 0.045, L / 2 - 0.03, h + 0.003, d / 2 - 0.015, { faces: 'Y' });
  g.mat('plain', '#3a3020'); for (let x = -L / 2 + 0.1; x < L / 2 - 0.05; x += 0.1) g.box(x - 0.002, h + 0.003, d / 2 - 0.045, x + 0.002, h + 0.004, d / 2 - 0.03, { faces: 'Y' });
  g.mat('weave', rope); g.tube([[-L / 2 + 0.15, h + 0.013, 0.05], [L / 2 - 0.3, h + 0.013, 0.05], [L / 2 - 0.18, h + 0.013, -0.04], [L / 2 - 0.35, h + 0.013, -0.12]], 0.013, { segs: 5, caps: true });
  for (const cx of [-L / 2 + 0.45, L * 0.12]) { const ring = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 4; ring.push([cx + Math.cos(a) * (0.16 - i * 0.004), h + 0.014 + i * 0.002, -0.12 + Math.sin(a) * (0.12 - i * 0.003)]); } g.tube(ring, 0.012, { segs: 5, caps: false }); }
  g.mat('wood', C.ash); for (let i = 0; i < 3; i++) { const x = L * 0.3 + i * 0.07; g.cyl(x, h + 0.01, -0.2, 0.012, 0.004, { segs: 5 }); g.push(); g.move(x, h + 0.012, -0.2); g.rotX(Math.PI / 2); g.cyl(0, 0, 0, 0.012, 0.2, { segs: 5, r1: 0.002 }); g.pop(); }
  return { solid: [[-L / 2, 0, -d / 2, L / 2, h, d / 2]], tier: 's', surf: 'wood' };
});

// A big reel of washing line on an axle stand. p: { col }
defineProp('carillon.reel', (g, p) => {
  const r = 0.32, w = 0.36;
  g.mat('cast', '#3a3632'); for (const sx of [-1, 1]) { g.tube([[sx * (w / 2 + 0.05), 0, -0.25], [sx * (w / 2 + 0.05), 0.5, 0], [sx * (w / 2 + 0.05), 0, 0.25]], 0.02, { segs: 5 }); }
  g.push(); g.move(0, 0.5, 0); g.rotZ(Math.PI / 2);
  g.mat('brushed', '#9aa0a6'); g.cyl(0, -w / 2 - 0.08, 0, 0.02, w + 0.16, { segs: 6 });
  g.mat('wood', C.ash); g.cyl(0, -w / 2, 0, r, 0.02, { segs: 12 }); g.cyl(0, w / 2 - 0.02, 0, r, 0.02, { segs: 12 });
  g.mat('weave', p.col || '#e8e0d0'); g.cyl(0, -w / 2 + 0.02, 0, r * 0.8, w - 0.04, { segs: 12, capTop: false, capBottom: false });
  g.pop();
  g.mat('weave', p.col || '#e8e0d0'); g.tube([[0.05, 0.5 - r * 0.8, 0.05], [0.08, 0.4, 0.35], [0.1, 0.86, 0.6]], 0.005, { segs: 3, caps: false });
  return { solid: [[-w / 2 - 0.08, 0, -0.3, w / 2 + 0.08, 0.85, 0.3]], tier: 's' };
});

// The wall of odd lids: a pegboard with lids of every size and colour hung on pegs, a few gaps. p: { w, h, seed }
defineProp('carillon.lidwall', (g, p) => {
  const w = p.w || 1.6, h = p.h || 1.4, rng = new Rng(hashStr('lw' + (p.seed || 0) + w));
  g.mat('wood', '#c9b896', { rough: 0.05 }); g.box(-w / 2, 0, -0.02, w / 2, h, 0.0, { faces: 'Z' });
  g.mat('wood', C.brown); g.box(-w / 2 - 0.03, -0.03, -0.02, w / 2 + 0.03, 0.0, 0.03, { faces: 'yYzZxX' }); g.box(-w / 2 - 0.03, h, -0.02, w / 2 + 0.03, h + 0.03, 0.03, { faces: 'yYzZxX' });
  const nx = Math.max(3, Math.floor(w / 0.17)), ny = Math.max(3, Math.floor(h / 0.17));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (rng.chance(0.12)) continue;
    const x = -w / 2 + 0.09 + i * (w - 0.18) / (nx - 1) + rng.f(-0.01, 0.01), y = 0.09 + j * (h - 0.18) / (ny - 1), r = rng.f(0.038, 0.068), c = LIDS[rng.i(0, LIDS.length - 1)];
    g.push(); g.move(x, y, 0.0); g.rotX(Math.PI / 2);
    g.mat('glaze', c, { rough: -0.3 }); g.lathe(0, 0, [[r, 0.004], [r * 0.9, 0.016], [r * 0.3, 0.034], [0, 0.044]], { segs: 6, capBottom: false });
    g.pop();
  }
  return { tier: 's', cast: false };
});

// The rim press: a cast frame on a stand, a screw, a wheel, a cup in the jaws. p: { col }
defineProp('carillon.rimpress', (g, p) => {
  const h = 0.86;
  g.mat('wood', '#7a5a3a'); g.box(-0.3, 0, -0.25, 0.3, h, 0.25, { faces: 'xXzZY', bevel: 0.01 });
  g.mat('cast', '#3a3632', { rough: -0.1 }); g.box(-0.16, h, -0.14, 0.16, h + 0.05, 0.14);
  for (const sx of [-1, 1]) g.box(sx * 0.13 - 0.03, h + 0.05, -0.04, sx * 0.13 + 0.03, h + 0.55, 0.04);
  g.box(-0.16, h + 0.55, -0.05, 0.16, h + 0.61, 0.05);
  g.mat('brushed', '#a9a39a'); g.cyl(0, h + 0.3, 0, 0.016, 0.38, { segs: 6 });
  g.mat('cast', p.col || C.plum); g.lathe(0, 0, [[0.12, h + 0.63], [0.13, h + 0.64], [0.13, h + 0.66], [0.12, h + 0.67]], { segs: 12 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.tube([[0, h + 0.65, 0], [Math.cos(a) * 0.12, h + 0.65, Math.sin(a) * 0.12]], 0.008, { segs: 4 }); }
  g.mat('brushed', '#8a857c'); g.cyl(0, h + 0.05, 0, 0.07, 0.02, { segs: 10 });
  cupL(g, 0, h + 0.07, 0, '#d8d0bc', '#8e7ac6');
  return { solid: [[-0.3, 0, -0.25, 0.3, h + 0.67, 0.25]], tier: 's' };
});

// A bin of clay with a damp cloth over half of it, and a bucket. p: {}
defineProp('carillon.claybin', (g) => {
  const g0 = 0.5;
  g.mat('wood', '#8a7660'); g.box(-0.35, 0, -0.25, 0.35, g0, 0.25, { faces: 'xXzZ', bevel: 0.01 });
  g.mat('plaster', '#a88a6e', { rough: 0.2 }); g.box(-0.33, g0 - 0.06, -0.23, 0.33, g0 - 0.02, 0.23, { faces: 'Y' });
  g.mat('weave', '#d8d0c0'); g.sheet([-0.33, g0 - 0.01, -0.23], [0.05, g0 - 0.01, -0.23], [0.05, g0 - 0.01, 0.23], [-0.33, g0 - 0.01, 0.23], { nu: 2, nv: 2, ripple: 0.01 });
  g.mat('brushed', '#9aa0a6'); g.lathe(0.48, 0, [[0.1, 0], [0.12, 0.25], [0.125, 0.26]], { segs: 10, capTop: false });
  g.mat('plain', '#6a7a80', { rough: -0.4 }); g.cyl(0.48, 0.2, 0, 0.115, 0.004, { segs: 10, capBottom: false });
  return { solid: [[-0.35, 0, -0.25, 0.6, g0, 0.25]], tier: 's' };
});
