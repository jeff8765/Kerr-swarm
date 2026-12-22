// Rue's props for its blight bars and skate menders (rue.*). Front toward +z, feet on y = 0, drawn cheaply: a shop has
// 25,000 triangles for everything. Also the glass bell over a pie (glass is drawn straight into the scope).
import { defineProp } from '../../world/props.js';
import { shadeHex, Rng, hashStr } from '../../core/util.js';

export const SHOP_PROPS = ['rue.barstool', 'rue.griddle', 'rue.fryer', 'rue.hood', 'rue.pie', 'rue.lidtower', 'rue.starch', 'rue.skate', 'rue.press', 'rue.wheeltrays', 'rue.bootrack'];

// A bar stool for a 0.92 counter: four steel legs with a foot ring and a wooden seat. p: { wood, metal, up } (up: upside
// down on the counter top, legs in the air, as a shut bar leaves them; then its feet are at y = 0 on the counter)
defineProp('rue.barstool', (g, p) => {
  const h = 0.72, wood = p.wood || '#8c6b4c', metal = p.metal || '#5c6570';
  if (p.up) { g.push(); g.move(0, h, 0); g.rotZ(Math.PI); }
  g.mat('brushed', metal, { rough: -0.1 });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; g.tube([[Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], [Math.cos(a) * 0.12, h - 0.04, Math.sin(a) * 0.12]], 0.012, { segs: 5 }); }
  const ring = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ring.push([Math.cos(a) * 0.175, 0.26, Math.sin(a) * 0.175]); }
  g.tube(ring, 0.009, { segs: 4, closed: true });
  g.mat('wood', wood, { rough: -0.08 }); g.lathe(0, 0, [[0, h - 0.04], [0.17, h - 0.04], [0.18, h - 0.02], [0.17, h], [0, h + 0.004]], { segs: 12 });
  if (p.up) g.pop();
  return p.up ? { cast: false } : { posts: [[0, 0, 0.18, 0, h]], spots: [{ type: 'sit', x: 0, y: h, z: 0, yaw: 0, low: true }] };
});

// A griddle on a steel stand: a black plate with a raised rim, a splash back, knobs, a drip trough. p: { w, fill (0..6 toasties) }
defineProp('rue.griddle', (g, p) => {
  const w = p.w || 1.0, d = 0.62, h = 0.9, n = p.fill || 0, rng = new Rng(hashStr('gr' + n + w));
  g.mat('brushed', '#b4b6b2', { rough: -0.05 }); g.box(-w / 2, 0.1, -d / 2, w / 2, h - 0.06, d / 2, { faces: 'xXzZ', aoBottom: 0.6 });
  g.mat('plain', '#2a2a2c'); g.box(-w / 2 + 0.02, 0, -d / 2 + 0.03, w / 2 - 0.02, 0.1, d / 2 - 0.04, { faces: 'xXzZ' });
  g.mat('cast', '#1e1d1c', { rough: -0.1 }); g.box(-w / 2, h - 0.06, -d / 2, w / 2, h - 0.02, d / 2, { faces: 'yYxXzZ' });
  g.mat('brushed', '#c8cac6'); g.box(-w / 2, h - 0.02, -d / 2, w / 2, h + 0.03, -d / 2 + 0.02, { faces: 'yYxXzZ' }); g.box(-w / 2, h - 0.02, -d / 2, -w / 2 + 0.02, h + 0.03, d / 2, { faces: 'xXyYZ' }); g.box(w / 2 - 0.02, h - 0.02, -d / 2, w / 2, h + 0.03, d / 2, { faces: 'xXyYZ' });
  g.box(-w / 2, h - 0.02, -d / 2 - 0.3, w / 2, h + 0.36, -d / 2, { faces: 'Z' });
  g.mat('brushed', '#8a8c88'); g.box(-w / 2 + 0.05, h - 0.1, d / 2, w / 2 - 0.05, h - 0.06, d / 2 + 0.07, { faces: 'yYZxX' });
  g.mat('plain', '#1a1a1a'); for (let i = 0; i < 3; i++) g.cyl(-w / 2 + 0.2 + i * (w - 0.4) / 2, h - 0.3, d / 2, 0.025, 0.03, { segs: 6 });
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.16 + (i % 3) * (w - 0.32) / 2, z = -0.12 + Math.floor(i / 3) * 0.24 + rng.f(-0.02, 0.02);
    g.mat('plaster', i % 2 ? '#c88a3e' : '#b8782e', { rough: 0.1 }); g.box(x - 0.09, h - 0.02, z - 0.07, x + 0.09, h + 0.03, z + 0.07, { bevel: 0.01 });
    g.mat('plain', '#e8b85a', { rough: -0.2 }); g.box(x - 0.085, h + 0.03, z - 0.065, x + 0.085, h + 0.032, z + 0.065, { faces: 'Y' });
  }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's', surf: 'metal' };
});

// A small two-basket fryer: a steel box, the oil well, two wire baskets hooked up on the rail. p: { w, oil, down (a basket in) }
defineProp('rue.fryer', (g, p) => {
  const w = p.w || 0.5, d = 0.6, h = 0.9;
  g.mat('brushed', '#b0b2ae', { rough: -0.05 }); g.box(-w / 2, 0.08, -d / 2, w / 2, h, d / 2, { faces: 'xXzZ', aoBottom: 0.6 });
  g.mat('plain', '#2a2a2c'); g.box(-w / 2 + 0.03, 0, -d / 2 + 0.03, w / 2 - 0.03, 0.08, d / 2 - 0.04, { faces: 'xXzZ' });
  g.mat('brushed', '#d0d2ce'); g.box(-w / 2, h, -d / 2, w / 2, h + 0.02, -d / 2 + 0.08, { faces: 'yYZ' }); g.box(-w / 2, h, d / 2 - 0.06, w / 2, h + 0.02, d / 2, { faces: 'yYZz' });
  g.box(-w / 2, h, -d / 2, -w / 2 + 0.04, h + 0.02, d / 2, { faces: 'yYX' }); g.box(w / 2 - 0.04, h, -d / 2, w / 2, h + 0.02, d / 2, { faces: 'yYx' });
  g.mat('plain', p.oil || '#8a5a14', { rough: -0.45 }); g.box(-w / 2 + 0.04, h - 0.03, -d / 2 + 0.08, w / 2 - 0.04, h - 0.025, d / 2 - 0.06, { faces: 'Y' });
  g.mat('brushed', '#9a9c98'); g.box(-w / 2, h + 0.3, -d / 2 + 0.02, w / 2, h + 0.32, -d / 2 + 0.05, { faces: 'yYzZ' });
  for (const sx of [-1, 1]) {
    if (p.bare && sx < 0) continue;                       // that basket is drawn by the caller, so it can go down into the oil
    const x = sx * w * 0.24, down = p.down && sx < 0, y0 = down ? h - 0.12 : h + 0.1;
    g.mat('grille', '#c8cac6'); g.box(x - w * 0.2, y0, -0.15, x + w * 0.2, y0 + 0.13, 0.12, { faces: 'xXzZy' });
    g.mat('plain', '#2a2622'); g.tube([[x, y0 + 0.13, 0.12], [x, y0 + 0.2, 0.26]], 0.012, { segs: 4 });
    if (!down) { g.mat('brushed', '#9a9c98'); g.tube([[x, y0 + 0.13, -0.15], [x, h + 0.31, -d / 2 + 0.035]], 0.006, { segs: 3 }); }
  }
  g.mat('plain', '#1a1a1a'); g.cyl(0, h - 0.3, d / 2, 0.025, 0.03, { segs: 6 });
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's', surf: 'metal' };
});

// A steel canopy hood over the line: a sloped box, filter grilles inside, a strip of lamp under its front lip.
// p: { w, d } (hung with its top at y = 0: place it at the ceiling)
defineProp('rue.hood', (g, p) => {
  const w = p.w || 2, d = p.d || 0.9;
  g.mat('brushed', '#c4c6c2', { rough: -0.1 });
  g.box(-w / 2, -0.62, -d / 2, w / 2, -0.32, d / 2, { faces: 'xXzZy' });
  g.box(-w / 2 + 0.1, -0.32, -d / 2, w / 2 - 0.1, 0, d / 2 - 0.3, { faces: 'xXZ' });
  g.mat('grille', '#7a7c78'); g.box(-w / 2 + 0.05, -0.6, -d / 2 + 0.05, w / 2 - 0.05, -0.58, d / 2 - 0.05, { faces: 'y' });
  g.mat('diffuser', '#fff2d8', { emissive: 3.5 }); g.box(-w / 2 + 0.12, -0.625, d / 2 - 0.16, w / 2 - 0.12, -0.615, d / 2 - 0.08, { faces: 'y' });
  return { cast: false, tier: 's' };
});

// A cake stand with a mock apple pie on it, lattice top, one slice gone or not. p: { cut, metal, crust }
defineProp('rue.pie', (g, p) => {
  const crust = p.crust || '#c89048', metal = p.metal || '#b0a890';
  g.mat('cast', metal, { rough: -0.2 }); g.lathe(0, 0, [[0.07, 0], [0.04, 0.02], [0.025, 0.08], [0.03, 0.1], [0.17, 0.11], [0.17, 0.12], [0, 0.12]], { segs: 12 });
  const top = 0.12, r = 0.13, cut = p.cut ? 1 : 0;
  g.mat('plaster', crust, { rough: 0.1 }); g.lathe(0, 0, [[r * 0.9, top], [r, top + 0.035], [r * 0.95, top + 0.05], [0, top + 0.055]], { segs: 12 });
  g.mat('plaster', shadeHex(crust, 1.15)); for (let i = -2; i <= 2; i++) { g.box(i * 0.045 - 0.008, top + 0.05, -r * 0.8, i * 0.045 + 0.008, top + 0.062, r * 0.8, { faces: 'yYxX' }); g.box(-r * 0.8, top + 0.056, i * 0.045 - 0.008, r * 0.8, top + 0.066, i * 0.045 + 0.008, { faces: 'yYzZ' }); }
  if (cut) { g.mat('plain', '#e2c27a', { rough: -0.1 }); g.prism([[0, 0], [r * 0.95, -0.03], [r * 0.95, 0.06]], top + 0.002, top + 0.056); }
  return { cast: false };
});

// A tower of lids, glazes mixed, the top one upside down. p: { n, seed }
defineProp('rue.lidtower', (g, p) => {
  const n = p.n || 8, rng = new Rng(hashStr('lt' + (p.seed || 0) + n));
  const G = ['#3e574f', '#7c988e', '#dcd5c4', '#8b8476', '#d6c247', '#5c6570', '#b99a92', '#eef0e8'];
  let y = 0;
  for (let i = 0; i < n; i++) { const r = rng.f(0.09, 0.12); g.mat('glaze', G[rng.i(0, G.length - 1)], { rough: -0.3 }); g.lathe(rng.f(-0.006, 0.006), rng.f(-0.006, 0.006), [[r, y], [r * 0.7, y + 0.025], [0.02, y + 0.034], [0, y + 0.034]], { segs: 10 }); y += 0.022; }
  return { cast: false };
});

// A tray of puffed starch cooling on a wire rack: crisp pale sheets, broken edges. p: { w, n }
defineProp('rue.starch', (g, p) => {
  const w = p.w || 0.6, n = p.n || 3, rng = new Rng(hashStr('st' + n + w));
  g.mat('brushed', '#a8aaa6'); g.box(-w / 2, 0, -0.2, w / 2, 0.025, 0.2, { faces: 'xXzZY' });
  for (let i = 0; i < n * 3; i++) { const x = -w / 2 + 0.08 + (i % n) * (w - 0.16) / Math.max(1, n - 1), z = -0.12 + Math.floor(i / n) * 0.12; g.mat('plaster', rng.chance(0.5) ? '#efe2bc' : '#e6d4a4', { rough: 0.3 }); g.box(x - 0.06 + rng.f(0, 0.01), 0.025, z - 0.045, x + 0.06, 0.04 + rng.f(0, 0.01), z + 0.045, { bevel: 0.006 }); }
  return { cast: false };
});

// ---- the skate mender's ----

// One roller skate: a boot on a plate, four wheels. p: { boot, wheel, laced }
defineProp('rue.skate', (g, p) => {
  const boot = p.boot || '#5c4a3a', wheel = p.wheel || '#d6c247';
  g.mat('cast', '#8a8c88'); g.box(-0.045, 0.045, -0.12, 0.045, 0.06, 0.14, { faces: 'yYxXzZ' });
  g.mat('plain', wheel, { rough: -0.2 }); for (const z of [-0.09, 0.11]) for (const x of [-0.045, 0.045]) { g.push(); g.move(x, 0.03, z); g.rotZ(Math.PI / 2); g.cyl(0, -0.012, 0, 0.03, 0.024, { segs: 8 }); g.pop(); }
  g.mat('weave', boot, { rough: 0.05 }); g.box(-0.05, 0.06, -0.12, 0.05, 0.12, 0.15, { bevel: 0.02 }); g.box(-0.05, 0.12, -0.12, 0.05, 0.27, 0.0, { bevel: 0.02 });
  g.mat('plain', '#e8e2d0'); for (let i = 0; i < 4; i++) g.box(-0.035, 0.13 + i * 0.035, 0.0, 0.035, 0.137 + i * 0.035, 0.012, { faces: 'yYZ' });
  return { cast: false };
});

// A bench wheel press: a cast base bolted to the bench top, a column, a screw and a lever arm, a wheel in the jaws.
// p: { metal } (the wheel is drawn by the caller, so it can turn)
defineProp('rue.press', (g, p) => {
  const m = p.metal || '#3e574f';
  g.mat('cast', m, { rough: -0.1 }); g.box(-0.14, 0, -0.1, 0.14, 0.05, 0.12, { bevel: 0.01 }); g.box(-0.05, 0.05, -0.1, 0.05, 0.42, -0.02, { bevel: 0.008 });
  g.box(-0.08, 0.38, -0.1, 0.08, 0.44, 0.08, { bevel: 0.008 });
  g.mat('brushed', '#c8cac6'); g.cyl(0, 0.2, 0.04, 0.012, 0.18, { segs: 6 }); g.tube([[0, 0.44, 0.04], [0, 0.5, 0.04], [0.22, 0.56, 0.04]], 0.01, { segs: 5 });
  g.mat('plain', '#24221f'); g.ball(0.22, 0.56, 0.04, 0.025, 0.025, 0.025, { segs: 6, rings: 4 });
  g.mat('cast', '#8a8c88'); g.box(-0.04, 0.05, 0.0, 0.04, 0.1, 0.08, { faces: 'yYxXzZ' });
  return { solid: [[-0.14, 0, -0.1, 0.14, 0.44, 0.12]], cast: false };
});

// A rack of shallow trays of wheels, sorted by wear from new (bright) to worn flat (grey). p: { w, n (trays), seed }
defineProp('rue.wheeltrays', (g, p) => {
  const w = p.w || 1.2, n = p.n || 4, rng = new Rng(hashStr('wt' + (p.seed || 0) + n + w));
  const WEAR = [['#d6c247', '#e8d870'], ['#d9579b', '#c8a0b0'], ['#7c988e', '#a8b8a8'], ['#8b8476', '#a8a294'], ['#5c6570', '#6f7378']];
  g.mat('wood', '#8c6b4c'); for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.025, 0, -0.18, sx * w / 2 + 0.025, 0.25 + n * 0.22, 0.18, { faces: 'xXzZY' });
  for (let i = 0; i < n; i++) {
    const y = 0.22 + i * 0.22; g.mat('wood', '#a88a68'); g.box(-w / 2, y, -0.17, w / 2, y + 0.02, 0.17, { faces: 'yYzZ' }); g.box(-w / 2, y, 0.15, w / 2, y + 0.06, 0.17, { faces: 'yYzZ' });
    const cols = WEAR[Math.min(WEAR.length - 1, i)], k = Math.floor((w - 0.1) / 0.075);
    for (let j = 0; j < k * 2; j++) { if (rng.chance(0.15)) continue; const x = -w / 2 + 0.08 + (j % k) * 0.075, z = -0.07 + Math.floor(j / k) * 0.12; g.mat('plain', cols[j % 2], { rough: -0.15 }); g.cyl(x, y + 0.02, z, 0.032, 0.024, { segs: 7 }); }
  }
  return { solid: [[-w / 2 - 0.03, 0, -0.18, w / 2 + 0.03, 0.25 + n * 0.22, 0.18]], tier: 's' };
});

// A wall rack of old boots on pegs, two rows. p: { w, seed }
defineProp('rue.bootrack', (g, p) => {
  const w = p.w || 1.6, rng = new Rng(hashStr('br' + (p.seed || 0) + w));
  const B = ['#5c4a3a', '#3a3632', '#6e2c5a', '#2f3b52', '#8c6b4c', '#4f6b8a', '#24221f', '#b99a92'], Wl = ['#d6c247', '#d9579b', '#7c988e', '#f6f2e8', '#5c6570'];
  g.mat('wood', '#8c6b4c'); for (const y of [0.9, 1.6]) g.box(-w / 2, y, -0.03, w / 2, y + 0.06, 0.0, { faces: 'yYZxX' });
  for (const y of [0.9, 1.6]) for (let x = -w / 2 + 0.16; x < w / 2 - 0.1; x += 0.24) {
    if (rng.chance(0.18)) continue;
    const bc = B[rng.i(0, B.length - 1)], wc = Wl[rng.i(0, Wl.length - 1)];
    g.mat('weave', bc, { rough: 0.05 }); g.box(x - 0.05, y - 0.3, 0.0, x + 0.05, y - 0.02, 0.14, { bevel: 0.02 }); g.box(x - 0.05, y - 0.36, 0.0, x + 0.05, y - 0.3, 0.27, { bevel: 0.02 });
    g.mat('plain', wc, { rough: -0.2 }); for (const z of [0.05, 0.22]) g.cyl(x, y - 0.42, z, 0.026, 0.02, { segs: 6 });
    g.mat('cast', '#8a8c88'); g.box(x - 0.01, y + 0.0, -0.01, x + 0.01, y + 0.06, 0.06, { faces: 'yYxXZ' });
  }
  return { cast: false, tier: 's' };
});
