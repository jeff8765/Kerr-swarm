// The room kit's furniture: beds, tanks, ovens, presses, racks and the like, for the drums' own shops, rooms and centres.
// furnish(c) hangs them on the context that src/drums/roomkit.js hands a builder. Places are (u, q) with an angle `a` as there: a piece's
// front looks along (sin a, cos a), and it is drawn in the lot's own colours (c.st) unless told otherwise.
import { mixHex, shadeHex, Rng } from '../core/util.js';

const STEEL = '#b3b8b6', DARK = '#3b3f40', BRASS = '#c09a4c';

export function furnish(c) {
  const g = c.g, st = c.st, tint = (k) => st.tints[((k % st.tints.length) + st.tints.length) % st.tints.length];
  const rnd = (salt) => { const x = new Rng((c.seed ^ Math.imul(salt + 5, 0x9e3779b1)) >>> 0); x.next(); return x; };

  // draw fn(g) in a w by d footprint, front toward +z, and block it to height h. Turned pieces block their square bounds.
  c.piece = (u, q, a, w, d, h, fn, o = {}) => {
    c.furn(() => c.at(u, o.y || 0, q, a, fn)); if (!h) return;
    const s = Math.abs(Math.sin(a)), k = Math.abs(Math.cos(a)), hu = (w * k + d * s) / 2, hq = (w * s + d * k) / 2, y = o.y || 0;
    c.solid(u - hu, y, q - hq, u + hu, y + h, q + hq);
  };
  // a frame like a wall's for free-standing things: t runs along u or q, n stands out from the face
  c.face = (u, q, along, sgn) => {
    const pt = along === 'u' ? (t, n) => [u + t, q + sgn * n] : (t, n) => [u + sgn * n, q + t];
    return { pt, box: (t0, y0, n0, t1, y1, n1, o) => { const A = pt(t0, n0), B = pt(t1, n1); c.box(A[0], y0, A[1], B[0], y1, B[1], o); }, solid: (t0, y0, n0, t1, y1, n1) => { const A = pt(t0, n0), B = pt(t1, n1); c.solid(A[0], y0, A[1], B[0], y1, B[1]); } };
  };

  // ---- to lie and sit on
  c.bed = (u, q, a, o = {}) => {
    const w = o.w || 0.95, l = 2.0, y = o.y || 0;
    c.piece(u, q, a, w, l, 0.5, () => {
      g.mat('wood', o.wood || st.wood); g.box(-w / 2, 0.16, -l / 2, w / 2, 0.3, l / 2, { bevel: 0.01 }); g.box(-w / 2, 0, -l / 2, w / 2, 0.86, -l / 2 + 0.05); for (const x of [-1, 1]) g.box(x * (w / 2 - 0.04) - 0.03, 0, l / 2 - 0.07, x * (w / 2 - 0.04) + 0.03, 0.16, l / 2 - 0.01);
      g.mat('weave', '#ece6d6'); g.box(-w / 2 + 0.03, 0.3, -l / 2 + 0.06, w / 2 - 0.03, 0.46, l / 2 - 0.03, { bevel: 0.04 }); g.box(-w / 2 + 0.14, 0.46, -l / 2 + 0.12, w / 2 - 0.14, 0.56, -l / 2 + 0.46, { bevel: 0.045 });
      g.mat('knit', o.tint || tint(1)); g.box(-w / 2 + 0.005, 0.32, -l / 2 + 0.62, w / 2 - 0.005, 0.5, l / 2 - 0.01, { bevel: 0.05 }); g.mat('knit', shadeHex(o.tint || tint(1), 0.8)); g.box(-w / 2 + 0.003, 0.33, -l / 2 + 0.62, w / 2 - 0.003, 0.515, -l / 2 + 0.82, { bevel: 0.04 });
    }, { y });
    if (c.open && o.sleeper) c.spot('bed', u, y + 0.5, q, a, o.tags);
  };
  c.bunk = (u, q, a, o = {}) => {
    c.bed(u, q, a, o); c.bed(u, q, a, Object.assign({}, o, { y: 1.12, sleeper: false, tint: o.tint2 || tint(2) }));
    c.furn(() => c.at(u, 0, q, a, () => { g.mat('wood', o.wood || st.wood); for (const x of [-0.45, 0.45]) for (const z of [-0.96, 0.96]) g.box(x - 0.03, 0, z - 0.03, x + 0.03, 1.98, z + 0.03); for (let k = 0; k < 4; k++) g.box(-0.45, 0.35 + k * 0.3, 0.97, -0.05, 0.39 + k * 0.3, 1.01); }));
  };
  c.lounger = (u, q, a, o = {}) => {
    c.piece(u, q, a, 0.7, 1.75, 0.42, () => {
      g.mat('wood', o.wood || st.wood); for (const x of [-0.31, 0.31]) { g.tube([[x, 0.36, 0.85], [x, 0.36, -0.2], [x, 0.86, -0.86]], 0.024, { segs: 5 }); g.tube([[x, 0, 0.6], [x, 0.36, 0.6]], 0.02, { segs: 5 }); g.tube([[x, 0, -0.45], [x, 0.5, -0.4]], 0.02, { segs: 5 }); }
      g.mat('cane', o.cane || '#cfae78'); g.box(-0.3, 0.35, -0.22, 0.3, 0.375, 0.84); g.quad([-0.3, 0.37, -0.22], [0.3, 0.37, -0.22], [0.3, 0.87, -0.86], [-0.3, 0.87, -0.86], { double: true });
      if (o.tint) { g.mat('knit', o.tint); g.box(-0.31, 0.375, 0.1, 0.31, 0.4, 0.84, { bevel: 0.01 }); }
    });
    if (c.open && o.who) c.spot(o.who === 'sleep' ? 'bed' : 'sit', u, 0.4, q, a, o.tags);
  };
  c.sofa = (u, q, a, w, o = {}) => {
    const t = o.tint || tint(0), W = w || 1.7;
    c.piece(u, q, a, W, 0.86, 0.8, () => {
      g.mat('wood', st.wood); for (const x of [-W / 2 + 0.08, W / 2 - 0.08]) for (const z of [-0.36, 0.34]) g.box(x - 0.03, 0, z - 0.03, x + 0.03, 0.14, z + 0.03);
      g.mat(o.mat || 'knit', t); g.box(-W / 2, 0.14, -0.42, W / 2, 0.32, 0.4, { bevel: 0.04 }); g.box(-W / 2, 0.14, -0.43, W / 2, 0.84, -0.2, { bevel: 0.07 }); for (const x of [-1, 1]) g.box(x > 0 ? W / 2 - 0.17 : -W / 2, 0.14, -0.42, x > 0 ? W / 2 : -W / 2 + 0.17, 0.6, 0.41, { bevel: 0.06 });
      const n = Math.max(1, Math.round((W - 0.34) / 0.62)), cw = (W - 0.36) / n; g.mat(o.mat || 'knit', mixHex(t, '#ffffff', 0.1)); for (let k = 0; k < n; k++) g.box(-W / 2 + 0.18 + k * cw + 0.008, 0.31, -0.2, -W / 2 + 0.18 + (k + 1) * cw - 0.008, 0.46, 0.41, { bevel: 0.05 });
    });
    if (c.open && !o.empty) { const n = Math.max(1, Math.round((W - 0.34) / 0.62)); for (let k = 0; k < n; k++) if (n < 2 || (k + c.seed) % 2) { const t2 = -W / 2 + 0.18 + (k + 0.5) * (W - 0.36) / n; c.spot('sit', u + Math.cos(a) * t2, 0.46, q - Math.sin(a) * t2, a, o.tags); } }
  };
  c.armchair = (u, q, a, o = {}) => c.sofa(u, q, a, 0.9, o);
  c.stools = (u0, u1, q, n, a, o = {}) => { for (let k = 0; k < n; k++) { const u = n < 2 ? (u0 + u1) / 2 : u0 + (u1 - u0) * k / (n - 1); c.prop('stool', u, 0, q, 0, { h: o.h || 0.46, wood: o.wood || st.wood }, { noSpots: true }); if (c.open && (k + c.seed) % 3) c.spot('sit', u, o.h || 0.46, q, a, o.tags); } };
  // rows of benches facing a: n rows back from q0
  c.rows = (u0, u1, q0, n, a, o = {}) => { const w = u1 - u0, step = (o.step || 1.0) * (Math.cos(a) > 0 ? -1 : 1); for (let k = 0; k < n; k++) c.bench((u0 + u1) / 2, q0 + k * step, a, w, { back: o.back !== false, tags: o.tags, full: o.full }); };

  // ---- to work at
  c.workbench = (u, q, a, w, o = {}) => {
    const h = o.h || 0.88, d = o.d || 0.7, x = rnd(Math.round(u * 7 + q * 3));
    c.piece(u, q, a, w, d, h, () => {
      g.mat('wood', o.wood || st.wood); g.box(-w / 2, h - 0.07, -d / 2, w / 2, h, d / 2, { bevel: 0.01 }); for (const sx of [-1, 1]) for (const z of [-1, 1]) g.box(sx * (w / 2 - 0.08) - 0.045, 0, z * (d / 2 - 0.08) - 0.045, sx * (w / 2 - 0.08) + 0.045, h - 0.07, z * (d / 2 - 0.08) + 0.045);
      g.mat('wood', shadeHex(o.wood || st.wood, 0.85)); g.box(-w / 2 + 0.06, 0.22, -d / 2 + 0.06, w / 2 - 0.06, 0.25, d / 2 - 0.06);
      if (o.vice !== false) { g.mat('cast', '#4d5a5e'); g.box(w / 2 - 0.42, h, d / 2 - 0.16, w / 2 - 0.22, h + 0.12, d / 2 - 0.05); g.box(w / 2 - 0.42, h - 0.06, d / 2, w / 2 - 0.22, h + 0.12, d / 2 + 0.06); g.tube([[w / 2 - 0.44, h, d / 2 + 0.13], [w / 2 - 0.2, h, d / 2 + 0.13]], 0.01, { segs: 5 }); }
      const n = Math.floor(w / 0.32); for (let k = 0; k < n; k++) { const px = -w / 2 + 0.2 + k * 0.32 + x.f(-0.05, 0.05), pz = x.f(-d / 2 + 0.12, 0), ty = x.i(0, 4); if (px > w / 2 - 0.45 && o.vice !== false) continue;
        if (ty === 0) { g.mat('wood', '#c49a62'); g.cyl(px, h, pz, 0.045, 0.13, { segs: 8 }); g.mat('cast', STEEL); for (let j = 0; j < 3; j++) g.tube([[px + (j - 1) * 0.02, h + 0.1, pz], [px + (j - 1) * 0.04, h + 0.24, pz + 0.01]], 0.005, { segs: 4 }); }
        else if (ty === 1) { g.mat('cast', DARK); g.box(px - 0.1, h, pz - 0.015, px + 0.08, h + 0.02, pz + 0.015); g.mat('wood', '#a5713f'); g.box(px - 0.05, h, pz - 0.05, px - 0.02, h + 0.025, pz + 0.12); }
        else if (ty === 2) { g.mat('paper', '#ece3cb'); g.box(px - 0.11, h, pz - 0.08, px + 0.11, h + 0.006, pz + 0.08); }
        else { g.mat(ty === 3 ? 'glaze' : 'paint', tint(k)); g.cyl(px, h, pz, 0.05, 0.1, { segs: 9 }); } }
    });
    if (o.who !== null) c.staff(o.who || 'work', u - Math.sin(a) * -(d / 2 + 0.42), q + Math.cos(a) * (d / 2 + 0.42), a + Math.PI, o.tags || ['bench']);
  };
  // tools hung on a wall board
  c.toolwall = (wall, t0, t1, o = {}) => {
    const F = c.wall(wall), y0 = o.y || 1.15, y1 = y0 + (o.h || 0.95), x = rnd(Math.round(t0 * 11));
    c.furn(() => { g.mat('wood', o.wood || mixHex(st.wood, '#e8d4ac', 0.4)); F.box(t0, y0, 0, t1, y1, 0.03); });
    c.det(() => { for (let t = t0 + 0.12; t < t1 - 0.08; t += 0.16) for (const row of [0, 1]) { const y = y1 - 0.1 - row * 0.46, k = x.i(0, 3); g.mat('wood', ['#a5713f', '#7a4f2c', tint(k)][k % 3]); F.box(t - 0.013, y - 0.34, 0.04, t + 0.013, y - 0.14, 0.065); g.mat('cast', k % 2 ? STEEL : '#6c7476'); if (k === 0) F.box(t - 0.055, y - 0.14, 0.035, t + 0.055, y - 0.08, 0.075); else if (k === 1) F.box(t - 0.02, y - 0.14, 0.045, t + 0.02, y + 0.03, 0.055); else F.box(t - 0.008, y - 0.14, 0.045, t + 0.008, y + 0.04, 0.06); } });
    return F;
  };
  c.desk = (u, q, a, o = {}) => {
    const w = o.w || 1.2; c.piece(u, q, a, w, 0.62, 0.76, () => {
      g.mat('wood', o.wood || st.wood); g.box(-w / 2, 0.72, -0.31, w / 2, 0.76, 0.31, { bevel: 0.008 }); g.box(-w / 2, 0, -0.29, -w / 2 + 0.38, 0.72, 0.29); g.box(w / 2 - 0.05, 0, -0.29, w / 2, 0.72, 0.29); g.mat('cast', BRASS); for (let k = 0; k < 3; k++) g.box(-w / 2 + 0.14, 0.17 + k * 0.22, -0.305, -w / 2 + 0.24, 0.19 + k * 0.22, -0.29);
      g.mat('paper', '#f0e8d4'); g.box(-0.18, 0.76, -0.16, 0.06, 0.785, 0.16); g.mat('leather', tint(2)); g.box(0.14, 0.76, -0.14, 0.38, 0.8, 0.18);
      if (o.lamp !== false) { g.mat('cast', BRASS); g.cyl(w / 2 - 0.16, 0.76, 0.1, 0.07, 0.02, { segs: 10 }); g.tube([[w / 2 - 0.16, 0.78, 0.1], [w / 2 - 0.16, 1.12, 0.1], [w / 2 - 0.24, 1.18, 0.02]], 0.01, { segs: 5 }); g.mat('glaze', o.shade || tint(0)); g.cyl(w / 2 - 0.26, 1.1, 0, 0.09, 0.08, { segs: 12 }); g.mat('diffuser', '#ffe6b4', { emissive: c.open ? 2.6 : 0 }); g.cyl(w / 2 - 0.26, 1.092, 0, 0.07, 0.01, { segs: 12 }); }
    });
    c.chair(u - Math.sin(a) * 0.62, q - Math.cos(a) * 0.62, a, { fill: o.fill === undefined ? 0.6 : o.fill, tags: o.tags || ['writing'] });
  };
  // a run of hobs or a range: hotplates, never a flame
  c.range = (u, q, a, w, o = {}) => {
    const n = Math.max(2, Math.round(w / 0.55)); c.piece(u, q, a, w, 0.72, 0.9, () => {
      g.mat('paint', o.body || st.body); g.box(-w / 2, 0.08, -0.36, w / 2, 0.86, 0.34, { bevel: 0.015 }); g.mat('cast', DARK); g.box(-w / 2 + 0.03, 0, -0.32, w / 2 - 0.03, 0.08, 0.28); g.mat('glaze', '#23282a', { rough: -0.3 }); g.box(-w / 2, 0.86, -0.36, w / 2, 0.9, 0.36);
      for (let k = 0; k < n; k++) { const x = -w / 2 + (k + 0.5) * w / n; g.mat('cast', k % 2 ? '#a8a49a' : '#b4703e', { rough: -0.15 }); const R = 0.17 + (k % 3) * 0.025, hh = 0.2 + (k % 2) * 0.12; g.cyl(x, 0.9, 0, R, hh, { segs: 14 }); g.cyl(x, 0.9 + hh, 0, R + 0.012, 0.02, { segs: 14 }); g.ball(x, 0.93 + hh, 0, 0.025, 0.02, 0.025); g.mat('cast', BRASS); g.cyl(x, 0.68, 0.345, 0.02, 0.02, { segs: 8 }); }
    });
  };
  // an electric deck oven, doors on its front
  c.oven = (u, q, a, w, o = {}) => {
    const decks = o.decks || 3, d = o.d || 1.1, h = 0.45 + decks * 0.42, n = Math.max(1, Math.round(w / 0.9));
    c.piece(u, q, a, w, d, h, () => {
      g.mat(o.mat || 'tile', o.body || st.body); g.box(-w / 2, 0, -d / 2, w / 2, h, d / 2 - 0.02); g.mat('cast', BRASS, { rough: -0.2 }); g.box(-w / 2 - 0.01, h, -d / 2 - 0.01, w / 2 + 0.01, h + 0.04, d / 2);
      for (let k = 0; k < decks; k++) for (let j = 0; j < n; j++) { const x0 = -w / 2 + j * w / n + 0.05, x1 = x0 + w / n - 0.1, y = 0.35 + k * 0.42; g.mat('cast', DARK); g.box(x0, y, d / 2 - 0.03, x1, y + 0.33, d / 2 + 0.015, { bevel: 0.01 }); g.mat('diffuser', '#ffb45e', { emissive: c.open ? 1.5 : 0 }); g.box(x0 + 0.12, y + 0.11, d / 2 + 0.015, x1 - 0.12, y + 0.22, d / 2 + 0.018); g.mat('wood', '#7a4f2c'); g.tube([[x0 + 0.06, y + 0.285, d / 2 + 0.05], [x1 - 0.06, y + 0.285, d / 2 + 0.05]], 0.013, { segs: 5 }); }
    });
  };
  // a screw press: frame, plate, wheel
  c.press = (u, q, a, o = {}) => { const w = o.w || 0.9, h = o.h || 1.7; c.piece(u, q, a, w, 0.7, h, () => {
    g.mat('cast', o.body || st.frame); for (const x of [-1, 1]) g.box(x * (w / 2 - 0.07) - 0.07, 0, -0.1, x * (w / 2 - 0.07) + 0.07, h - 0.1, 0.1, { bevel: 0.015 }); g.box(-w / 2, h - 0.24, -0.13, w / 2, h - 0.06, 0.13, { bevel: 0.02 }); g.box(-w / 2, 0, -0.34, w / 2, 0.1, 0.34); g.box(-w / 2 + 0.08, 0.6, -0.32, w / 2 - 0.08, 0.76, 0.32); g.box(-w / 2 + 0.16, 0.1, -0.12, w / 2 - 0.16, 0.6, 0.12);
    g.mat('cast', STEEL, { rough: -0.2 }); g.cyl(0, 0.98, 0, 0.045, h - 0.9, { segs: 10 }); g.box(-w / 2 + 0.16, 0.9, -0.28, w / 2 - 0.16, 0.98, 0.28); g.mat(o.goodsMat || 'felt', o.goods || tint(1)); g.box(-w / 2 + 0.2, 0.76, -0.24, w / 2 - 0.2, 0.89, 0.24);
    g.mat('cast', BRASS); g.torus ? g.torus(0, h + 0.1, 0, 0.3, 0.02) : g.tube(Array.from({ length: 17 }, (_, k) => [Math.sin(k / 16 * Math.PI * 2) * 0.3, h + 0.1, Math.cos(k / 16 * Math.PI * 2) * 0.3]), 0.018, { segs: 5 }); for (let k = 0; k < 2; k++) { const x = k ? 0.3 : 0, z = k ? 0 : 0.3; g.tube([[-x, h + 0.1, -z], [x, h + 0.1, z]], 0.012, { segs: 4 }); }
  }); };
  // two rollers in a frame, with a tray either side
  c.mangle = (u, q, a, w, o = {}) => c.piece(u, q, a, w, 0.8, 1.25, () => {
    g.mat('cast', o.body || st.frame); for (const x of [-1, 1]) { g.box(x * (w / 2 - 0.05) - 0.05, 0, -0.16, x * (w / 2 - 0.05) + 0.05, 1.25, 0.16, { bevel: 0.015 }); g.box(x * (w / 2 - 0.05) - 0.06, 0, -0.36, x * (w / 2 - 0.05) + 0.06, 0.08, 0.36); }
    g.mat('wood', '#d2b98c', { rough: -0.1 }); g.tube([[-w / 2 + 0.1, 0.92, 0], [w / 2 - 0.1, 0.92, 0]], 0.09, { segs: 14, caps: false }); g.tube([[-w / 2 + 0.1, 1.11, 0], [w / 2 - 0.1, 1.11, 0]], 0.09, { segs: 14, caps: false }); g.mat('wood', st.wood); g.box(-w / 2 + 0.08, 0.86, 0.12, w / 2 - 0.08, 0.89, 0.4); g.box(-w / 2 + 0.08, 0.86, -0.4, w / 2 - 0.08, 0.89, -0.12);
    g.mat('weave', o.goods || '#efe9da'); g.box(-w / 2 + 0.2, 0.89, 0.02, w / 2 - 0.2, 0.9, 0.42); g.box(-w / 2 + 0.2, 0.45, 0.4, w / 2 - 0.2, 0.9, 0.41);
  });

  // ---- to hold water, dye, broth
  c.tank = (u, q, w, d, h, o = {}) => {
    const t = o.t || 0.07; c.furn(() => { g.mat(o.mat || 'tile', o.body || st.body); c.box(u - w / 2, 0, q - d / 2, u + w / 2, h, q - d / 2 + t); c.box(u - w / 2, 0, q + d / 2 - t, u + w / 2, h, q + d / 2); c.box(u - w / 2, 0, q - d / 2 + t, u - w / 2 + t, h, q + d / 2 - t); c.box(u + w / 2 - t, 0, q - d / 2 + t, u + w / 2, h, q + d / 2 - t);
      g.mat(o.rimMat || 'stone', o.rim || '#cfc8b8'); for (const s of [-1, 1]) { c.box(u - w / 2 - 0.04, h, q + s * (d / 2 - t / 2) - 0.09, u + w / 2 + 0.04, h + 0.05, q + s * (d / 2 - t / 2) + 0.09); c.box(u + s * (w / 2 - t / 2) - 0.09, h, q - d / 2, u + s * (w / 2 - t / 2) + 0.09, h + 0.05, q + d / 2); }
      g.mat('glaze', o.water || '#5fa3a8', { rough: -0.5 }); c.box(u - w / 2 + t, 0.05, q - d / 2 + t, u + w / 2 - t, h - (o.free || 0.1), q + d / 2 - t); });
    c.solid(u - w / 2, 0, q - d / 2, u + w / 2, h, q + d / 2);
  };
  c.vat = (u, q, r, h, o = {}) => {
    c.furn(() => { g.mat(o.mat || 'wood', o.body || st.wood); c.lathe(u, q, [[0, 0.02], [r * 0.92, 0.02], [r, h], [r - 0.05, h], [r - 0.06, h - 0.12], [0, h - 0.12]], { segs: 20 }); g.mat('cast', o.hoop || '#5a5c58'); for (const f of [0.18, 0.8]) c.cyl(u, h * f, q, r * (0.925 + f * 0.08), 0.045, { segs: 20 });
      if (o.lid) { g.mat('wood', mixHex(st.wood, '#e8d4ac', 0.3)); c.cyl(u, h, q, r + 0.02, 0.05, { segs: 20 }); c.box(u - 0.14, h + 0.05, q - 0.03, u + 0.14, h + 0.1, q + 0.03); } else { g.mat('glaze', o.liquid || tint(0), { rough: -0.5 }); c.cyl(u, h - 0.13, q, r - 0.05, 0.02, { segs: 20 }); } });
    c.solid(u - r * 0.85, 0, q - r * 0.85, u + r * 0.85, h, q + r * 0.85);
  };
  // a pool let into the floor (give the same rectangle in the spec's `pools`, so that the floor has a hole for it)
  c.pool = (u0, q0, u1, q1, o = {}) => {
    const wy = o.water === undefined ? -0.12 : o.water, by = o.bottom || -1.3, below = o.below || '#9fd0d6', above = o.above || '#d5dcd8', cp = 0.28;
    c.struct(() => {
      g.mat(o.mat || 'tile', below); c.box(u0, by, q0 - 0.06, u1, wy, q0); c.box(u0, by, q1, u1, wy, q1 + 0.06); c.box(u0 - 0.06, by, q0, u0, wy, q1); c.box(u1, by, q0, u1 + 0.06, wy, q1); g.mat(o.mat || 'tile', shadeHex(below, 0.85)); c.box(u0, by - 0.02, q0, u1, by, q1);
      g.mat(o.mat || 'tile', above); c.box(u0, wy, q0 - 0.06, u1, 0, q0); c.box(u0, wy, q1, u1, 0, q1 + 0.06); c.box(u0 - 0.06, wy, q0, u0, 0, q1); c.box(u1, wy, q0, u1 + 0.06, 0, q1);
      g.mat(o.copeMat || 'stone', o.cope || '#8f989a'); c.box(u0 - cp, -0.05, q0 - cp, u1 + cp, 0.02, q0 + 0.04, { bevel: 0.012 }); c.box(u0 - cp, -0.05, q1 - 0.04, u1 + cp, 0.02, q1 + cp, { bevel: 0.012 }); c.box(u0 - cp, -0.05, q0 + 0.04, u0 + 0.04, 0.02, q1 - 0.04, { bevel: 0.012 }); c.box(u1 - 0.04, -0.05, q0 + 0.04, u1 + cp, 0.02, q1 - 0.04, { bevel: 0.012 });
      if (o.lanes) { g.mat('tile', o.line || '#2d5f70'); for (const v of o.lanes) { if (o.along === 'q') c.box(v - 0.12, by, q0 + 1, v + 0.12, by + 0.004, q1 - 1); else c.box(u0 + 1, by, v - 0.12, u1 - 1, by + 0.004, v + 0.12); } }
    });
    c.deco(() => { g.mat('glaze', o.tint || '#5fb0bc', { rough: -0.45 }); const nu = Math.max(1, Math.ceil((u1 - u0) / 4)), nq = Math.max(1, Math.ceil((q1 - q0) / 4)); for (let i = 0; i < nu; i++) for (let j = 0; j < nq; j++) { const a = u0 + (u1 - u0) * i / nu, b = u0 + (u1 - u0) * (i + 1) / nu, e = q0 + (q1 - q0) * j / nq, f = q0 + (q1 - q0) * (j + 1) / nq; c.sheet([a, wy, e], [b, wy, e], [b, wy, f], [a, wy, f], { double: true }); } });
    const W = (a, y0, b, d, y1, e) => c.L.solid(Math.min(c.P(a), c.P(d)), y0, b, Math.max(c.P(a), c.P(d)), y1, e, { surf: 'water' });
    W(u0, by - 0.5, q0, u1, Math.max(by, -1.0), q1); c.solid(u0 - 0.1, by - 0.5, q0 - 0.1, u1 + 0.1, -0.5, q0); c.solid(u0 - 0.1, by - 0.5, q1, u1 + 0.1, -0.5, q1 + 0.1); c.solid(u0 - 0.1, by - 0.5, q0, u0, -0.5, q1); c.solid(u1, by - 0.5, q0, u1 + 0.1, -0.5, q1);
    // steps out at the low corner
    for (let k = 0; k < 3; k++) { const top = -0.3 - 0.28 * k, l = 0.36 * (k + 1), w = Math.min(1.4, (q1 - q0) / 2); c.struct(() => { g.mat('tile', shadeHex(below, k % 2 ? 1 : 0.92)); c.box(u0, by, q0, u0 + l, top, q0 + w); }); W(u0, by, q0, u0 + l, top, q0 + w); }
    c.furn(() => { g.mat('brushed', '#d8dcd8', { rough: -0.2 }); const w = Math.min(1.4, (q1 - q0) / 2); for (const v of [q0 + 0.04, q0 + w]) c.tube([[u0 - 0.2, 0, v], [u0 - 0.15, 0.9, v], [u0 + 0.2, 0.9, v], [u0 + 0.8, -0.5, v]], 0.02, { segs: 6 }); });
    c.loop('water-lap', (u0 + u1) / 2, 0, (q0 + q1) / 2, { vol: c.open ? 0.3 : 0.12, radius: 20 });
  };
  c.laneropes = (u0, q0, u1, q1, list, along, cols, wy = -0.12) => c.det(() => { for (const v of list) { const len = along === 'q' ? q1 - q0 : u1 - u0; for (let t = 0.2, k = 0; t < len - 0.1; t += 0.34, k++) { g.mat('glaze', cols[Math.floor(k / 2) % cols.length]); if (along === 'q') c.ball(v, wy + 0.01, q0 + t, 0.06, 0.05, 0.06, { segs: 6, rings: 4 }); else c.ball(u0 + t, wy + 0.01, v, 0.06, 0.05, 0.06, { segs: 6, rings: 4 }); } } });
  // carry the player along at(f) -> [u, y, q] for secs, looking along look (an angle), then done
  c.ride = (gm, secs, at, o, done) => {
    c.rider = c.rider || c.runner(); const pl = gm.player; if (c.rider.busy || !pl || pl.seat) return false; const p0 = pl.pos ? [pl.pos.x, pl.pos.y, pl.pos.z] : null, yw = Math.PI - c.L.yaw(c.A(o.look || 0)), seat = { x: 0, y: 0, z: 0, yaw: yw, eye: o.eye || 1.1 };
    const put = (f) => { const p = at(f), v = c.pt(p[0], p[1], p[2]); seat.x = v[0]; seat.y = p[1]; seat.z = v[2]; if (o.bob) seat.eye = (o.eye || 1.1) + Math.sin(f * secs * 4.4) * o.bob; }; put(0); pl.sit(seat); pl.yaw = yw;
    return c.rider.go(secs, (f) => { if (pl.seat === seat) put(f); }, () => { if (pl.seat === seat) pl.stand(); if (o.back !== false && p0 && pl.pos) { pl.pos.x = p0[0]; pl.pos.y = p0[1]; pl.pos.z = p0[2]; } if (done) done(); });
  };
  // which way is anti in (u, q), and the flight of a thing thrown at v m/s along dir with vy up: heavier spinward, lighter anti
  { const a = c.L.dirOf(c.mirrored ? -1 : 1, 0), b = c.L.dirOf(0, 1); c.anti = [-Math.round(a[0]), -Math.round(b[0])]; }
  c.toss = (u, y, q, dir, v, vy) => { const V = 0.0572 * c.radius, sp = -(dir[0] * c.anti[0] + dir[1] * c.anti[1]) * v, a = 9.81 * c.g0 * (1 + sp / V) * (1 + sp / V); return (t) => [u + dir[0] * v * t, y + vy * t - a * t * t / 2, q + dir[1] * v * t]; };
  c.barrel = (u, q, o = {}) => { const r = o.r || 0.3, h = o.h || 0.85; c.furn(() => { g.mat('wood', o.tint || st.wood); c.lathe(u, q, [[0, 0], [r * 0.82, 0], [r, h * 0.5], [r * 0.82, h], [0, h]], { segs: 14 }); g.mat('cast', '#55564f'); for (const f of [0.2, 0.75]) c.cyl(u, h * f, q, r * 0.955, 0.04, { segs: 14 }); }); c.solid(u - r * 0.8, 0, q - r * 0.8, u + r * 0.8, h, q + r * 0.8); };
  c.basin = (wall, t, o = {}) => { const F = c.wall(wall), w = o.w || 0.9; c.furn(() => { g.mat('glaze', '#e9ece4', { rough: -0.3 }); F.box(t - w / 2, 0.68, 0, t + w / 2, 0.92, 0.5, { bevel: 0.03 }); g.mat('plain', '#53625f'); F.box(t - w / 2 + 0.07, 0.92, 0.08, t + w / 2 - 0.07, 0.922, 0.44); g.mat('paint', st.body); F.box(t - w / 2 + 0.06, 0, 0, t + w / 2 - 0.06, 0.68, 0.42); g.mat('cast', BRASS, { rough: -0.2 }); const p = (n, y) => { const v = F.pt(t, n); return [v[0], y, v[1]]; }; c.tube([p(0.02, 1.12), p(0.12, 1.24), p(0.24, 1.2), p(0.26, 1.12)], 0.014, { segs: 6 }); }); F.solid(t - w / 2, 0, 0, t + w / 2, 0.92, 0.5); return F; };

  // ---- to store in
  // a free-standing rack open both sides, filled with goods
  c.island = (u, q, len, o = {}) => {
    const along = o.along || 'u', rows = o.rows || 3, h = o.h || 1.5, d = o.d || 0.36, y0 = 0.12, rh = (h - y0) / rows, wood = o.wood || st.wood, L2 = len / 2, n = Math.max(1, Math.round(len / 1.3));
    const FA = c.face(u, q, along, 1), FB = c.face(u, q, along, -1);
    c.furn(() => { g.mat('wood', wood); for (let k = 0; k <= n; k++) { const t = -L2 + len * k / n; FA.box(t - 0.02, 0, -d, t + 0.02, h + 0.04, d); } for (let k = 0; k <= rows; k++) FA.box(-L2, y0 + k * rh - 0.025, -d, L2, y0 + k * rh, d); g.mat('wood', shadeHex(wood, 0.75)); FA.box(-L2, y0, -0.008, L2, h, 0.008); });
    if (o.fill) c.det(() => { for (let k = 0; k < rows; k++) { const f = Array.isArray(o.fill) ? o.fill[k % o.fill.length] : o.fill; if (!f) continue; for (const [F, s] of [[FA, 0], [FB, 3]]) if (!o.oneSide || !s) c.goods(f, F, -L2 + 0.06, L2 - 0.06, y0 + k * rh, rh - 0.05, d, o.tints || st.tints, k + s); } });
    FA.solid(-L2, 0, -d, L2, h, d);
  };
  c.crates = (u, q, n, o = {}) => { const x = rnd(Math.round(u * 13 + q)); for (let k = 0; k < n; k++) { const col = Math.floor(k / 2); c.prop('crate', u + (o.along === 'q' ? 0 : col * 0.64), (k % 2) * 0.42, q + (o.along === 'q' ? col * 0.54 : 0), x.f(-0.06, 0.06) * (k % 2), { w: 0.56, h: 0.4, d: 0.44, wood: ['#a8794f', '#8a6240', '#b98a5a'][k % 3] }); } };
  c.sacks = (u, q, n, o = {}) => { c.furn(() => { for (let k = 0; k < n; k++) { const lay = Math.floor(k / 3), x = u + ((k % 3) - 1) * 0.5 + (lay % 2) * 0.12; g.mat('weave', o.tint || ['#cbb488', '#bfa67a', '#d6c49c'][k % 3]); c.ball(x, 0.16 + lay * 0.24, q, 0.29, 0.17, 0.4, { segs: 10 }); } }); c.solid(u - 0.75, 0, q - 0.35, u + 0.8, 0.3 + Math.floor((n - 1) / 3) * 0.24, q + 0.35); };
  // coats, bags or sleeves on pegs along a wall
  c.pegs = (wall, t0, t1, o = {}) => {
    const F = c.wall(wall), y = o.y || 1.62, x = rnd(Math.round(t0 * 5 + t1)); c.furn(() => { g.mat('wood', st.wood); F.box(t0, y - 0.05, 0, t1, y + 0.05, 0.025); });
    c.det(() => { let k = 0; for (let t = t0 + 0.16; t < t1 - 0.1; t += o.step || 0.3, k++) { g.mat('cast', BRASS); F.box(t - 0.01, y - 0.01, 0.02, t + 0.01, y + 0.01, 0.09); if (x.chance(o.empty === undefined ? 0.2 : o.empty)) continue; const h = o.kind === 'bags' ? 0.38 : o.kind === 'lids' ? 0.26 : o.kind === 'keys' ? 0.1 : x.f(0.7, 1.0), w = o.kind === 'bags' ? 0.12 : o.kind === 'keys' ? 0.02 : 0.13;
      if (o.kind === 'lids') { g.mat('glaze', tint(k)); F.box(t - 0.13, y - 0.28, 0.03, t + 0.13, y - 0.02, 0.05, { bevel: 0.02 }); continue; }
      g.mat(o.kind === 'keys' ? 'cast' : 'weave', o.kind === 'keys' ? BRASS : tint(k)); F.box(t - w, y - h, 0.03, t + w, y - 0.03, o.kind === 'keys' ? 0.045 : 0.15, { bevel: o.kind === 'keys' ? 0 : 0.045 }); } });
    return F;
  };
  c.lockers = (wall, t0, t1, o = {}) => { const F = c.wall(wall), h = o.h || 1.9, n = Math.round((t1 - t0) / 0.42), rows = o.rows || 2; c.furn(() => { g.mat('paint', o.tint || st.body); F.box(t0, 0, 0, t1, h, 0.46); for (let k = 0; k < n; k++) for (let j = 0; j < rows; j++) { const a0 = t0 + (t1 - t0) * k / n, b0 = t0 + (t1 - t0) * (k + 1) / n, y0 = 0.1 + j * (h - 0.14) / rows, y1 = y0 + (h - 0.14) / rows - 0.03; g.mat('paint', mixHex(o.tint || st.body, '#ffffff', ((k * 7 + j * 3) % 4) * 0.05)); F.box(a0 + 0.015, y0, 0.46, b0 - 0.015, y1, 0.475); g.mat('cast', BRASS); F.box(b0 - 0.07, (y0 + y1) / 2 - 0.03, 0.475, b0 - 0.05, (y0 + y1) / 2 + 0.03, 0.495); } }); F.solid(t0, 0, 0, t1, h, 0.48); return F; };
  // cloths over a line between two points
  c.line = (p0, p1, y, o = {}) => {
    const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), du = (p1[0] - p0[0]) / len, dq = (p1[1] - p0[1]) / len, x = rnd(Math.round(p0[0] * 9 + p0[1] * 5 + y)), at = (t) => [p0[0] + du * t, p0[1] + dq * t], sag = (t) => y - 0.06 * Math.sin(Math.PI * t / len);
    c.det(() => { g.mat('weave', '#d8c8a0'); c.tube([0, 0.25, 0.5, 0.75, 1].map((f) => { const v = at(f * len); return [v[0], sag(f * len), v[1]]; }), 0.008, { segs: 4 }); let t = 0.15, k = 0;
      while (t < len - 0.3) { const w = o.w || x.f(0.35, 0.8), h = o.h || x.f(0.4, 0.95); if (t + w > len - 0.1) break; if (!x.chance(o.gap === undefined ? 0.12 : o.gap)) { const A = at(t), B = at(t + w), off = x.f(-0.04, 0.04); g.mat(o.mat || 'weave', (o.tints || st.tints)[k % (o.tints || st.tints).length]); c.sheet([A[0], sag(t) - h, A[1] + (du ? off : 0)], [B[0], sag(t + w) - h, B[1] + (du ? off : 0)], [B[0], sag(t + w), B[1]], [A[0], sag(t), A[1]], { double: true }); } t += w + (o.space || 0.07); k++; } });
  };
  c.curtain = (p0, p1, h, o = {}) => { const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), n = Math.max(3, Math.round(len / 0.14)), nx = -(p1[1] - p0[1]) / len, nz = (p1[0] - p0[0]) / len, at = (k) => { const f = k / n, w = (k % 2 ? 0.045 : -0.045); return [p0[0] + (p1[0] - p0[0]) * f + nx * w, p0[1] + (p1[1] - p0[1]) * f + nz * w]; }; c.furn(() => { g.mat('cast', BRASS); c.tube([[p0[0], h, p0[1]], [p1[0], h, p1[1]]], 0.015, { segs: 5 }); g.mat(o.mat || 'weave', o.tint || tint(0)); for (let k = 0; k < n; k++) { const A = at(k), B = at(k + 1); c.sheet([A[0], o.y0 || 0.04, A[1]], [B[0], o.y0 || 0.04, B[1]], [B[0], h - 0.02, B[1]], [A[0], h - 0.02, A[1]], { double: true }); } }); };
  c.partition = (u0, q0, u1, q1, h, o = {}) => { c.struct(() => { g.mat(o.mat || 'panel', o.tint || st.dado); c.box(u0, 0, q0, u1, h, q1); g.mat('wood', st.frame); c.box(u0 - 0.02, h, q0 - 0.02, u1 + 0.02, h + 0.05, q1 + 0.02); }); c.solid(Math.min(u0, u1), 0, Math.min(q0, q1), Math.max(u0, u1), h, Math.max(q0, q1)); };

  // ---- odds
  c.dais = (u0, q0, u1, q1, h, o = {}) => { c.struct(() => { g.mat(o.mat || 'planks', o.tint || st.wood); c.box(u0, 0, q0, u1, h, q1); g.mat('wood', shadeHex(o.tint || st.wood, 0.7)); c.box(u0, 0, q0 - 0.012, u1, h - 0.03, q0); }); c.solid(u0, 0, q0, u1, h, q1); };
  c.plinth = (u, q, w, h, o = {}) => { c.furn(() => { g.mat(o.mat || 'paint', o.tint || mixHex(st.wall, '#ffffff', 0.3)); c.box(u - w / 2, 0, q - w / 2, u + w / 2, h, q + w / 2, { bevel: 0.012 }); }); c.solid(u - w / 2, 0, q - w / 2, u + w / 2, h, q + w / 2); };
  // a slate or card on a two-legged stand, facing a
  c.stand = (u, q, a, title, lines, o = {}) => {
    const w = o.w || 0.9, h = o.h || 0.9, y = o.y || 1.35, k = o.kind || 'board';
    c.furn(() => c.at(u, 0, q, a, () => { g.mat('wood', o.frame || st.frame); for (const x of [-1, 1]) { g.box(x * w / 2 - 0.03, 0, -0.03, x * w / 2 + 0.03, y + h / 2 + 0.04, 0.02); g.box(x * w / 2 - 0.03, 0, -0.24, x * w / 2 + 0.03, 0.05, 0.24); } g.box(-w / 2, y - h / 2 - 0.05, -0.03, w / 2, y - h / 2, 0.02); g.mat(k === 'notice' ? 'paper' : 'slate', k === 'notice' ? '#d9cfb8' : '#2b3435'); g.box(-w / 2, y - h / 2, -0.02, w / 2, y + h / 2, 0.012); }));
    const d = [Math.sin(a), Math.cos(a)]; c.sign({ kind: k, title, lines, palette: o.pal }, u + d[0] * 0.016, y, q + d[1] * 0.016, d, { w, h, glow: 0.12, board: k === 'board' ? false : undefined }); c.solid(u - (Math.abs(d[1]) * w / 2 + 0.05), 0, q - (Math.abs(d[0]) * w / 2 + 0.05), u + Math.abs(d[1]) * w / 2 + 0.05, y + h / 2, q + Math.abs(d[0]) * w / 2 + 0.05);
    if (o.read !== false) c.read(u + d[0] * 0.7, y, q + d[1] * 0.7, 1.4, o.prompt || 'Read the ' + (k === 'notice' ? 'notice' : 'slate'), o.who || title, o.say || [title + '.'].concat(lines.map((x) => x.replace('|', ': '))));
  };
  c.scale = (u, q, a, o = {}) => c.piece(u, q, a, 0.8, 0.7, 0.1, () => { g.mat('cast', o.tint || st.frame); g.box(-0.4, 0, -0.35, 0.4, 0.07, 0.35, { bevel: 0.012 }); g.mat('brushed', STEEL); g.box(-0.36, 0.07, -0.31, 0.36, 0.085, 0.2); g.mat('cast', o.tint || st.frame); g.box(-0.05, 0.07, -0.33, 0.05, 1.15, -0.25); g.cyl(0, 1.15, -0.29, 0.03, 0.02); g.box(-0.2, 1.15, -0.32, 0.2, 1.5, -0.24, { bevel: 0.03 }); g.mat('paper', '#f3ecd8'); g.box(-0.16, 1.19, -0.242, 0.16, 1.46, -0.236); g.mat('cast', '#b23a2a'); g.box(-0.006, 1.22, -0.236, 0.006, 1.42, -0.232); });
  c.balance = (u, y, q, o = {}) => c.det(() => { g.mat('cast', BRASS, { rough: -0.25 }); c.cyl(u, y, q, 0.09, 0.02, { segs: 12 }); c.cyl(u, y, q, 0.014, 0.36, { segs: 8 }); c.tube([[u - 0.24, y + 0.33, q], [u, y + 0.37, q], [u + 0.24, y + 0.35, q]], 0.009, { segs: 5 }); for (const s of [-1, 1]) { const x = u + s * 0.24, h = y + (s < 0 ? 0.08 : 0.1); for (const d of [-0.07, 0.07]) c.tube([[x, y + 0.34, q], [x + d, h + 0.02, q]], 0.003, { segs: 3 }); c.cyl(x, h, q, 0.085, 0.015, { segs: 12 }); } });
  c.urn = (u, y, q, o = {}) => { c.det(() => { g.mat('cast', o.tint || '#b4703e', { rough: -0.25 }); c.lathe(u, q, [[0, y], [0.13, y], [0.15, y + 0.06], [0.16, y + 0.34], [0.11, y + 0.42], [0.03, y + 0.45], [0.02, y + 0.49], [0, y + 0.49]], { segs: 14 }); g.mat('cast', BRASS); c.tube([[u, y + 0.1, q - 0.15], [u, y + 0.1, q - 0.21], [u, y + 0.07, q - 0.22]], 0.012, { segs: 5 }); }); };
  c.cart = (u, q, a, o = {}) => { c.piece(u, q, a, 0.7, 1.1, 0.9, () => { g.mat('wood', o.wood || st.wood); g.box(-0.33, 0.26, -0.5, 0.33, 0.32, 0.5); g.box(-0.33, 0.74, -0.5, 0.33, 0.78, 0.5); g.mat('cast', DARK); for (const x of [-0.3, 0.3]) for (const z of [-0.45, 0.45]) { g.box(x - 0.015, 0.12, z - 0.015, x + 0.015, 0.92, z + 0.015); g.tube([[x - 0.02, 0.09, z], [x + 0.02, 0.09, z]], 0.09, { segs: 10 }); } const k0 = Math.round(u * 3); for (let k = 0; k < 6; k++) { g.mat(o.mat || 'weave', tint(k + k0)); g.box(-0.28 + (k % 2) * 0.3, k < 3 ? 0.32 : 0.78, -0.42 + (k % 3) * 0.3, -0.02 + (k % 2) * 0.3, (k < 3 ? 0.32 : 0.78) + 0.12 + (k % 3) * 0.05, -0.16 + (k % 3) * 0.3, { bevel: 0.02 }); } }); };
  c.coil = (u, y, q, r, o = {}) => c.det(() => { g.mat('weave', o.tint || '#c8a878'); const n = o.n || 4; for (let k = 0; k < n; k++) c.tube(Array.from({ length: 15 }, (_, j) => [u + Math.sin(j / 14 * Math.PI * 2) * r, y + 0.03 + k * 0.05, q + Math.cos(j / 14 * Math.PI * 2) * r]), 0.027, { segs: 5 }); });
  c.trough = (u, q, w, d, o = {}) => {        // a planted bed in a box
    const h = o.h || 0.45, x = rnd(Math.round(u * 3 + q * 7)); c.furn(() => { g.mat(o.mat || 'wood', o.body || st.wood); c.box(u - w / 2, 0, q - d / 2, u + w / 2, h, q + d / 2, { bevel: 0.012 }); g.mat('soil', '#5b4632'); c.box(u - w / 2 + 0.05, h, q - d / 2 + 0.05, u + w / 2 - 0.05, h + 0.02, q + d / 2 - 0.05); });
    c.det(() => { const n = Math.min(o.max || 40, Math.round(w * d * (o.dense || 7))); for (let k = 0; k < n; k++) { g.mat(o.leaf || (k % 3 ? 'leafB' : 'fern'), o.tints ? o.tints[k % o.tints.length] : ['#6f9a4c', '#4f7d45', '#8ab05a'][k % 3]); const v = c.pt(x.f(u - w / 2 + 0.12, u + w / 2 - 0.12), h, x.f(q - d / 2 + 0.12, q + d / 2 - 0.12)); g.card(v[0], v[1], v[2], x.f(0.2, 0.42), (o.tall || 0.4) * x.f(0.6, 1.15), x.f(0, 3), {}); } }); c.solid(u - w / 2, 0, q - d / 2, u + w / 2, h, q + d / 2);
  };
  // a round of drums, each a shell with a skin
  c.drum = (u, q, r, h, o = {}) => { c.furn(() => { const y = o.y || 0; g.mat('wood', o.tint || tint(1)); c.cyl(u, y, q, r, h, { segs: 18 }); g.mat('leather', '#e8dcc0'); c.cyl(u, y + h, q, r * 0.98, 0.012, { segs: 18 }); g.mat('cast', BRASS); c.cyl(u, y + h - 0.05, q, r * 1.02, 0.03, { segs: 18 }); }); if (!o.y) c.solid(u - r * 0.8, 0, q - r * 0.8, u + r * 0.8, h, q + r * 0.8); };
  c.pipe = (pts, r, col) => c.deco(() => { g.mat('cast', col || '#b07a45', { rough: -0.1 }); c.tube(pts, r || 0.04, { segs: 8 }); });
  // things in a row on a surface: n of them from u0 to u1
  c.things = (u0, u1, y, q, n, fn) => c.det(() => { for (let k = 0; k < n; k++) fn(n < 2 ? (u0 + u1) / 2 : u0 + (u1 - u0) * k / (n - 1), k, y, q); });
  c.stack = (u, y, q, n, o = {}) => c.det(() => { const x = rnd(Math.round(u * 17 + q)); for (let k = 0; k < n; k++) { g.mat(o.mat || 'weave', (o.tints || st.tints)[k % (o.tints || st.tints).length]); const w = (o.w || 0.34) * x.f(0.92, 1.04), d = (o.d || 0.28) * x.f(0.92, 1.04), t = o.t || 0.045; c.box(u - w / 2, y + k * t, q - d / 2, u + w / 2, y + (k + 0.94) * t, q + d / 2, { bevel: Math.min(0.012, t / 3) }); } });

  // ---- things that turn, and things that take a moment
  // a spoked wheel on a level axle along 'u' or 'q', turning while `when()` says so
  c.wheel = (u, y, q, r, along, o = {}) => {
    const m = c.mover(u, y, q, (H) => { const n = o.spokes || 6, P = (t, R, s) => (along === 'u' ? [u + s, y + Math.sin(t) * R, q + Math.cos(t) * R] : [u + Math.cos(t) * R, y + Math.sin(t) * R, q + s]); H.mat(o.mat || 'wood', o.tint || st.wood); H.tube(Array.from({ length: 21 }, (_, k) => P(k / 20 * Math.PI * 2, r, 0)), o.rim || 0.03, { segs: 6 }); for (let k = 0; k < n; k++) H.tube([P(k / n * Math.PI * 2, 0.03, 0), P(k / n * Math.PI * 2, r, 0)], 0.016, { segs: 4 }); H.mat('cast', BRASS); H.tube([P(0, 0, -0.1), P(0, 0, 0.1)], 0.05, { segs: 8 }); if (o.extra) o.extra(H, P); }, { radius: r + 0.3 });
    let ang = 0; if (m) c.every((dt) => { const v = o.when ? (o.when() ? 1 : 0) : c.open ? 1 : 0; if (v) { ang += dt * (o.speed || 0.8); m.spin(along, ang); } }); return m;
  };
  // do a thing that takes secs: move(f) as it goes, then done(gm)
  c.does = (u, y, q, radius, prompt, busy, secs, o) => {
    const run = c.runner(); c.act(u, y, q, radius, () => (!c.open && !o.always ? 'Not while it is shut' : run.busy ? busy : typeof prompt === 'function' ? prompt() : prompt), (gm) => {
      if (!c.open && !o.always) return c.tell(gm, c.title, [c.shutLine]); if (run.busy) return null; if (o.first && o.first(gm) === false) return null; if (o.sfx) c.sfx(gm, o.sfx, u, y, q);
      run.go(secs, (f, t) => { if (o.move) o.move(f, t); }, () => { if (o.end) c.sfx(gm, o.end, u, y, q); if (o.done) o.done(gm); }); return null;
    }); return run;
  };
}
