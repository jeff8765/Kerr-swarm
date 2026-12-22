// Rue's props for its rota rooms and day rooms (rue.*). Front toward +z, feet on y = 0, drawn cheaply.
import { defineProp } from '../../world/props.js';
import { Rng, hashStr } from '../../core/util.js';

export const ROOM_PROPS = ['rue.bunk', 'rue.lockers', 'rue.pigeonholes', 'rue.keyboard', 'rue.slates'];

// A day-room bunk, two high, long along x (pillow at -x), open toward +z: steel frame, felt back, a wake lamp at each head,
// made beds (blankets squared, pillow plumped). The sleepers and the drawn curtains are drawn by the room, so they can go.
// p: { frame, felt, a, b (blankets), lamp (0..1 glow of the wake lamps) }
defineProp('rue.bunk', (g, p) => {
  const l = 2.0, w = 0.9, hl = l / 2, hw = w / 2, fr = p.frame || '#5c6570';
  g.mat('brushed', fr, { rough: -0.05 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (hl - 0.02) - 0.02, 0, sz * (hw - 0.02) - 0.02, sx * (hl - 0.02) + 0.02, 1.95, sz * (hw - 0.02) + 0.02, { faces: 'xXzZ' });
  for (const yy of [0.3, 1.26]) { g.box(-hl, yy, -hw, hl, yy + 0.06, -hw + 0.04, { faces: 'yYzZ' }); g.box(-hl, yy, hw - 0.04, hl, yy + 0.06, hw, { faces: 'yYzZ' }); }
  g.box(-hl, 1.6, hw - 0.03, 0.4, 1.64, hw + 0.01, { faces: 'yYzZ' });
  // felt back and head panels
  g.mat('felt', p.felt || '#7c988e'); g.box(-hl, 0.3, -hw - 0.02, hl, 1.95, -hw, { faces: 'Z' }); g.box(-hl - 0.02, 0.3, -hw, -hl, 1.95, hw, { faces: 'X' });
  // mattresses, pillows, blankets squared
  for (const [yy, cv] of [[0.36, p.a || '#3e574f'], [1.32, p.b || '#7c988e']]) {
    g.mat('weave', '#ece4d2'); g.box(-hl + 0.04, yy, -hw + 0.04, hl - 0.04, yy + 0.12, hw - 0.04, { bevel: 0.03 });
    g.mat('weave', '#f3eee3'); g.box(-hl + 0.07, yy + 0.12, -hw + 0.12, -hl + 0.42, yy + 0.2, hw - 0.12, { bevel: 0.035 });
    g.mat('felt', cv); g.box(-hl + 0.48, yy + 0.12, -hw + 0.04, hl - 0.05, yy + 0.15, hw - 0.04, { bevel: 0.01 }); g.box(-hl + 0.48, yy - 0.03, hw - 0.05, hl - 0.05, yy + 0.14, hw - 0.035);
    // the wake lamp: a small panel on the head board
    g.mat('brushed', '#3a3632'); g.box(-hl + 0.0, yy + 0.3, -0.12, -hl + 0.03, yy + 0.42, 0.12, { faces: 'xXyYzZ' });
    g.mat('diffuser', '#ffe2b0', { emissive: 0.15 + 3 * (p.lamp || 0) }); g.box(-hl + 0.03, yy + 0.32, -0.1, -hl + 0.035, yy + 0.4, 0.1, { faces: 'X' });
  }
  // ladder at the foot, curtain rails, the curtains tied back at the foot posts
  g.mat('brushed', fr); for (let i = 0; i < 4; i++) g.box(hl - 0.1, 0.5 + i * 0.32, hw - 0.02, hl - 0.06, 0.53 + i * 0.32, hw + 0.06, { faces: 'yYzZ' });
  g.mat('cast', '#8b8476'); for (const yy of [1.22, 1.92]) g.box(-hl, yy, hw + 0.02, hl, yy + 0.015, hw + 0.035, { faces: 'yYzZ' });
  return { solid: [[-hl, 0, -hw, hl, 1.95, hw]], spots: [{ type: 'bed', x: 0.12, y: 0.48, z: 0, yaw: Math.PI / 2, tags: ['dayroom', 'sleep'] }], tier: 's' };
});

// A run of tall narrow lockers, numbered with brass plates. p: { n, body, seed }
defineProp('rue.lockers', (g, p) => {
  const n = p.n || 4, w = 0.4, h = 1.85, d = 0.45, rng = new Rng(hashStr('lk' + (p.seed || 0) + n));
  g.mat('paint', p.body || '#5c6570', { rough: -0.05 }); g.box(-n * w / 2, 0, -d / 2, n * w / 2, h, d / 2, { faces: 'xXyYz' });
  for (let i = 0; i < n; i++) {
    const x0 = -n * w / 2 + i * w + 0.015, x1 = x0 + w - 0.03;
    g.mat('paint', p.body || '#5c6570', { rough: -0.1 }); g.box(x0, 0.05, d / 2, x1, h - 0.05, d / 2 + 0.015, { faces: 'Z' });
    g.mat('plain', '#2a2622'); for (const y of [h - 0.22, h - 0.26, h - 0.3]) g.box(x0 + 0.08, y, d / 2 + 0.016, x1 - 0.08, y + 0.012, d / 2 + 0.018, { faces: 'Z' });
    g.mat('cast', '#b8a878'); g.box(x0 + 0.13, h - 0.42, d / 2 + 0.015, x1 - 0.13, h - 0.36, d / 2 + 0.022, { faces: 'Z' }); g.box(x1 - 0.06, 0.95, d / 2 + 0.015, x1 - 0.04, 1.05, d / 2 + 0.04);
    if (rng.chance(0.3)) { g.mat('paper', '#ede6d6'); g.box(x0 + 0.1, 1.2, d / 2 + 0.016, x1 - 0.1, 1.34, d / 2 + 0.019, { faces: 'Z' }); }
  }
  return { solid: [[-n * w / 2, 0, -d / 2, n * w / 2, h, d / 2]], tier: 's' };
});

// Pigeonholes on a wall: rows x cols, letters in some, labels under. p: { rows, cols, wood, seed }
defineProp('rue.pigeonholes', (g, p) => {
  const R = p.rows || 4, C = p.cols || 6, cw = 0.26, ch = 0.2, d = 0.3, W = C * cw, H = R * ch, y0 = 1.0, rng = new Rng(hashStr('ph' + (p.seed || 0) + R + C));
  g.mat('wood', p.wood || '#8c6b4c'); g.box(-W / 2 - 0.02, y0 - 0.02, -d, W / 2 + 0.02, y0 + H + 0.02, 0, { faces: 'xXyYZ' });
  g.mat('plain', '#2a2622'); for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) g.box(-W / 2 + j * cw + 0.012, y0 + i * ch + 0.012, -0.001, -W / 2 + (j + 1) * cw - 0.012, y0 + (i + 1) * ch - 0.012, 0.001, { faces: 'Z' });
  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
    const x = -W / 2 + (j + 0.5) * cw, y = y0 + i * ch;
    if (rng.chance(0.55)) { g.mat('paper', ['#ede6d6', '#f6f2e8', '#dcd5c4', '#e8d870'][rng.i(0, 3)]); g.box(x - 0.09, y + 0.015, -0.02, x + 0.09, y + 0.015 + rng.f(0.01, 0.06), 0.004); }
    g.mat('paper', '#f6f2e8'); g.box(x - 0.07, y - 0.008, 0.001, x + 0.07, y + 0.01, 0.003, { faces: 'Z' });
  }
  return { cast: false, tier: 's' };
});

// A key board: a varnished board of hooks, keys on some, numbered tags. p: { rows, cols, taken (0..1), seed }
defineProp('rue.keyboard', (g, p) => {
  const R = p.rows || 3, C = p.cols || 8, W = C * 0.11 + 0.1, H = R * 0.16 + 0.12, rng = new Rng(hashStr('kb' + (p.seed || 0) + R + C));
  g.mat('wood', '#6e4e3a', { rough: -0.2 }); g.box(-W / 2, 1.3, -0.025, W / 2, 1.3 + H, 0, { faces: 'xXyYZ', bevel: 0.006 });
  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
    const x = -W / 2 + 0.1 + j * 0.11, y = 1.3 + H - 0.08 - i * 0.16;
    g.mat('cast', '#b8a878'); g.box(x - 0.004, y, 0, x + 0.004, y + 0.008, 0.025);
    if (!rng.chance(p.taken === undefined ? 0.35 : p.taken)) { g.mat('brushed', '#c8bc94'); g.box(x - 0.008, y - 0.06, 0.02, x + 0.008, y, 0.026); g.mat('plain', ['#d6c247', '#d9579b', '#7c988e', '#f6f2e8'][rng.i(0, 3)]); g.box(x - 0.018, y - 0.1, 0.022, x + 0.018, y - 0.06, 0.026); }
  }
  return { cast: false, tier: 's' };
});

// A wall of slates: rows of framed slates, chalk lines on each, a name rail along the top. p: { w, rows, seed, frame }
defineProp('rue.slates', (g, p) => {
  const w = p.w || 3, R = p.rows || 4, y0 = 0.95, rh = 0.36, rng = new Rng(hashStr('sl' + (p.seed || 0) + w + R));
  const n = Math.max(1, Math.round(w / 0.75)), sw = w / n;
  g.mat('wood', p.frame || '#8c6b4c'); g.box(-w / 2 - 0.03, y0 - 0.04, -0.03, w / 2 + 0.03, y0 + R * rh + 0.08, 0, { faces: 'Z' });
  for (let i = 0; i < R; i++) for (let j = 0; j < n; j++) {
    const x0 = -w / 2 + j * sw + 0.02, x1 = x0 + sw - 0.04, ya = y0 + i * rh + 0.02, yb = ya + rh - 0.04;
    g.mat('slate', '#2e3230'); g.box(x0, ya, 0.0, x1, yb, 0.008, { faces: 'Z' });
    g.mat('plain', '#e8e4da'); const k = rng.i(2, 4);
    for (let m = 0; m < k; m++) { const y = yb - 0.06 - m * 0.075, l = rng.f(0.35, 0.9) * (x1 - x0 - 0.08); g.box(x0 + 0.04, y, 0.009, x0 + 0.04 + l, y + 0.012, 0.01, { faces: 'Z' }); }
  }
  g.mat('wood', p.frame || '#8c6b4c'); g.box(-w / 2 - 0.03, y0 - 0.1, -0.02, w / 2 + 0.03, y0 - 0.06, 0.06, { faces: 'yYZ' });
  return { cast: false, tier: 's' };
});
