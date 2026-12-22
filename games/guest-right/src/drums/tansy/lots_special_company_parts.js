// special.company: the props a line company's hall stamps, the hall's own coordinates, and the cloths on the fly bar
// (content/drums/tansy.md, section 5). Props are drawn at the origin, front toward +z, feet on y = 0.
import * as THREE from 'three';
import { defineProp } from '../../world/props.js';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { shadeHex } from '../../core/util.js';

export const COMPANY_PROPS = ['tansy.costumerail', 'tansy.pinrail', 'tansy.ghostlamp', 'tansy.foldstack', 'tansy.mirror', 'tansy.case'];

// A costume rail on castors: two uprights, a top rail, garments hanging across it. p: { w, cols, seed, n }
defineProp('tansy.costumerail', (g, p) => {
  const w = p.w || 1.8, cols = p.cols || ['#e9ece8', '#34466e', '#b5313c', '#cdbb9a'], seed = p.seed || 0, n = p.n || Math.floor(w / 0.13);
  g.mat('brushed', '#9ba4a8'); for (const x of [-w / 2, w / 2]) { g.box(x - 0.015, 0.06, -0.015, x + 0.015, 1.75, 0.015, { faces: 'xXzZ' }); g.box(x - 0.02, 0.04, -0.28, x + 0.02, 0.07, 0.28); }
  g.tube([[-w / 2, 1.75, 0], [w / 2, 1.75, 0]], 0.014, { segs: 5 });
  g.mat('cast', '#2a2a2a'); for (const x of [-w / 2, w / 2]) for (const z of [-0.26, 0.26]) g.box(x - 0.025, 0, z - 0.025, x + 0.025, 0.05, z + 0.025);
  for (let i = 0; i < n; i++) {
    if ((i * 5 + seed) % 9 === 4) continue;
    const x = -w / 2 + 0.1 + i * (w - 0.2) / Math.max(1, n - 1), c = cols[(i * 3 + seed) % cols.length], len = 0.75 + ((i * 7 + seed) % 5) * 0.12;
    g.mat('weave', c, { sway: 0.15 }); g.box(x - 0.03, 1.7 - len, -0.22, x + 0.03, 1.7, 0.22, { bevel: 0.02 });
    g.mat('weave', shadeHex(c, 0.8)); g.box(x - 0.031, 1.58, -0.23, x + 0.031, 1.7, 0.23, { faces: 'xX' });
  }
  return { solid: [[-w / 2 - 0.03, 0, -0.28, w / 2 + 0.03, 1.8, 0.28]], tier: 's' };
});

// A pin rail for the fly lines: a steel pipe on brackets with belaying pins, ropes rising to the grid. p: { w, top, n }
defineProp('tansy.pinrail', (g, p) => {
  const w = p.w || 1.2, top = p.top || 6.4, n = p.n || 6;
  g.mat('cast', '#3a3e42'); for (const x of [-w / 2, w / 2]) g.box(x - 0.03, 0, -0.03, x + 0.03, 1.1, 0.03, { faces: 'xXzZ' });
  g.mat('brushed', '#9ba4a8'); g.tube([[-w / 2, 1.05, 0], [w / 2, 1.05, 0]], 0.03, { segs: 6 });
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.1 + i * (w - 0.2) / Math.max(1, n - 1);
    g.mat('wood', '#6a4a32'); g.box(x - 0.012, 0.92, -0.012, x + 0.012, 1.22, 0.012, { faces: 'xXzZ' });
    g.mat('weave', '#cdbb9a'); g.tube([[x, 1.14, 0.0], [x, top, 0.12]], 0.008, { segs: 4 });
    if (i % 2 === 0) g.tube([[x, 1.12, 0.01], [x + 0.02, 0.45, 0.06], [x - 0.02, 0.2, 0.04]], 0.009, { segs: 4 });
  }
  return { solid: [[-w / 2 - 0.04, 0, -0.06, w / 2 + 0.04, 1.2, 0.06]], tier: 's' };
});

// The ghost lamp: one bare bulb on a stand, left on a dark stage. p: { lit }
defineProp('tansy.ghostlamp', (g, p) => {
  g.mat('cast', '#2a2a2a'); g.cyl(0, 0, 0, 0.18, 0.04, { segs: 10 }); g.box(-0.015, 0.04, -0.015, 0.015, 1.55, 0.015, { faces: 'xXzZ' });
  g.mat('brushed', '#9ba4a8'); g.box(-0.04, 1.5, -0.04, 0.04, 1.58, 0.04);
  g.mat('diffuser', '#fff1d0', { emissive: p.lit === false ? 0.2 : 5, lamp: true }); g.ball(0, 1.66, 0, 0.06, 0.08, 0.06, { segs: 8, rings: 5 });
  g.mat('cast', '#3a3e42'); g.tube([[0, 1.58, 0], [0.12, 1.75, 0], [0, 1.82, 0], [-0.12, 1.75, 0], [0, 1.58, 0]], 0.004, { segs: 3 });
  return { posts: [[0, 0, 0.18, 0, 1.6]], tier: 's' };
});

// A stack of folding seats leaning on each other against a wall. p: { n, col }
defineProp('tansy.foldstack', (g, p) => {
  const n = p.n || 8, col = p.col || '#b5313c';
  for (let i = 0; i < n; i++) {
    const z = -0.2 + i * 0.07;
    g.mat('brushed', '#9ba4a8'); g.box(-0.24, 0, z, -0.22, 0.9, z + 0.025, { faces: 'xXzZ' }); g.box(0.22, 0, z, 0.24, 0.9, z + 0.025, { faces: 'xXzZ' });
    g.mat('paint', i % 3 === 1 ? shadeHex(col, 0.85) : col); g.box(-0.22, 0.35, z, 0.22, 0.88, z + 0.02, { faces: 'zZY' });
  }
  return { solid: [[-0.26, 0, -0.22, 0.26, 0.92, -0.2 + n * 0.07 + 0.03]], tier: 's' };
});

// A long mirror on the wall, framed, with a shelf of sticks and pins under it. p: { w, h, frame }
defineProp('tansy.mirror', (g, p) => {
  const w = p.w || 2.4, h = p.h || 1.6, y0 = 0.6;
  g.mat('wood', p.frame || '#3a2a22'); g.box(-w / 2 - 0.05, y0 - 0.05, 0, w / 2 + 0.05, y0 + h + 0.05, 0.03);
  g.mat('brushed', '#d8dde0', { rough: -0.5 }); g.box(-w / 2, y0, 0.03, w / 2, y0 + h, 0.035, { faces: 'Z' });
  g.mat('wood', '#5a3a26'); g.box(-w / 2, y0 - 0.12, 0, w / 2, y0 - 0.09, 0.2);
  g.mat('plain', '#e9ece8'); for (let i = 0; i < 7; i++) g.box(-w / 2 + 0.2 + i * 0.3, y0 - 0.09, 0.05, -w / 2 + 0.26 + i * 0.3, y0 - 0.06, 0.12);
  return { cast: false, tier: 's' };
});

// An instrument case, stood on its end or laid down. p: { col, h }
defineProp('tansy.case', (g, p) => {
  const h = p.h || 1.0;
  g.mat('leather', p.col || '#3a2e26'); g.box(-0.18, 0, -0.08, 0.18, h * 0.55, 0.08, { bevel: 0.04 }); g.box(-0.1, h * 0.55, -0.07, 0.1, h, 0.07, { bevel: 0.03 });
  g.mat('cast', '#b8913a'); g.box(-0.05, h * 0.4, 0.08, 0.05, h * 0.43, 0.1);
  return { solid: [[-0.18, 0, -0.08, 0.18, h, 0.08]], tier: 's' };
});

// ---------------------------------------------------------------------------------------------------------------
// The hall's own coordinates: u across the stage (from the audience's view), w from the stage's back wall toward the
// seats. O = [p, q] is the back wall's middle; a is the lot's local angle the stage faces (0, PI, PI / 2, -PI / 2).
// ---------------------------------------------------------------------------------------------------------------
export function hallFrame(L, O, a) {
  const fp = Math.round(Math.sin(a)), fq = Math.round(Math.cos(a)), sp = fq, sq = -fp;
  const M = (u, w) => [O[0] + u * sp + w * fp, O[1] + u * sq + w * fq];
  const Bx = (u0, w0, u1, w1) => { const A = M(u0, w0), C = M(u1, w1); return [Math.min(A[0], C[0]), Math.min(A[1], C[1]), Math.max(A[0], C[0]), Math.max(A[1], C[1])]; };
  // hall faces: a / A (minus / plus u), b / B (minus / plus w), y / Y; to the lot's p P q Q
  const face1 = (dp, dq) => (dp < 0 ? 'p' : dp > 0 ? 'P' : dq < 0 ? 'q' : 'Q');
  const faces = (f) => { let out = ''; for (const c of f) { if (c === 'y' || c === 'Y') out += c; else if (c === 'a') out += face1(-sp, -sq); else if (c === 'A') out += face1(sp, sq); else if (c === 'b') out += face1(-fp, -fq); else out += face1(fp, fq); } return out; };
  const H = {
    M, Bx, a, fp, fq, sp, sq, faces,
    ang: (b) => a + (b || 0),
    dir: (du, dw) => [du * sp + dw * fp, du * sq + dw * fq],
    box(u0, y0, w0, u1, y1, w1, o) { const b = Bx(u0, w0, u1, w1); L.box(b[0], y0, b[1], b[2], y1, b[3], o && o.faces ? Object.assign({}, o, { faces: faces(o.faces) }) : o); },
    solid(u0, y0, w0, u1, y1, w1, o) { const b = Bx(u0, w0, u1, w1); return L.solid(b[0], y0, b[1], b[2], y1, b[3], o); },
    block(u0, y0, w0, u1, y1, w1, mat, tint, o) { const b = Bx(u0, w0, u1, w1); L.block(b[0], y0, b[1], b[2], y1, b[3], mat, tint, o); },
    floor(u0, w0, u1, w1, y, mat, tint, o) { const b = Bx(u0, w0, u1, w1); L.floor(b[0], b[1], b[2], b[3], y, mat, tint, o); },
    prop(name, u, y, w, b, params, opt) { const c = M(u, w); return L.prop(name, c[0], y, c[1], a + (b || 0), params, opt); },
    spot(type, u, y, w, b, opt) { const c = M(u, w); return L.spot(type, c[0], y, c[1], a + (b || 0), opt); },
    sign(spec, u, y, w, dw, opt) { const c = M(u, w), d = [dw[0] * sp + dw[1] * fp, dw[0] * sq + dw[1] * fq]; return L.sign(spec, c[0], y, c[1], d, opt); },
    pt: (u, y, w) => { const c = M(u, w); return [c[0], y, c[1]]; },
  };
  return H;
}

// A cloth on the fly bar: its own mesh, hung from a pivot on the bar, so it can be rolled up (scaled toward the bar)
// and let down while the player watches. draw(C) paints it through C.box(u0, y0, w0, u1, y1, w1, faces) in hall
// coordinates relative to the pivot (y below the bar is negative). Returns { roll(k), mesh } (k 1 down, ~0 rolled).
export function clothPiece(L, HF, pivot, draw, o) {
  const s = L.s, W = s.world, c0 = HF.M(pivot[0], pivot[2]), c = L.pt(c0[0], pivot[1], c0[1]);
  const G = new Geo(new MeshBuf(1024, 2048));
  const at = (u, y, w) => { const v = HF.pt(pivot[0] + u, pivot[1] + y, pivot[2] + w), q = L.pt(v[0], v[1], v[2]); return [q[0] - c[0], q[1] - c[1], q[2] - c[2]]; };
  const C = {
    G,
    mat(m, t, op) { G.mat(m, t, op); },
    box(u0, y0, w0, u1, y1, w1, f) { const a = at(u0, y0, w0), b = at(u1, y1, w1); G.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), f ? { faces: L.faces(HF.faces(f)) } : undefined); },
  };
  draw(C);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque);
  const origin = [c[0], c[1], c[2]];
  W.addRenderable(mesh, { frame: s.frame, origin, center: [0, -(o && o.h ? o.h / 2 : 2.5), 0], radius: (o && o.r) || 6, far: 90, caster: false, scope: s });
  s.meshes.push(mesh);
  const e = mesh.matrixWorld.elements;
  return { mesh, roll(k) { e[5] = Math.max(0.02, Math.min(1, k)); } };
}
