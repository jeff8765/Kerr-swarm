// Sloe's centres: the props they stamp many times (content/drums/sloe.md, section 5). Front toward +z, drawn at the
// origin. Cheap where there are hundreds: a propped slate is about forty triangles.
import { defineProp } from '../../world/props.js';
import { shadeHex } from '../../core/util.js';

// The drum's own colours (section 2), for things that are the same in every region: slate, chalk, bark, brass.
export const SL = {
  birch: '#dcdccf', lichen: '#8a9a84', yew: '#2f3d36', slate: '#2e3438', chalk: '#eceae0', red: '#b0463a', bloom: '#4a4f6b',
  black: '#1f2230', bark: '#5f5044', grit: '#c9c4b4', moss: '#55624c', night: '#14191a', brass: '#b8913a', vermilion: '#cf452c',
  oat: '#cfc6b0', frame: '#c9b48a',
};
// glazes of a Sloe hall: oatmeal, birch, lichen, moss, sloe bloom, slate (no Chervil teal and ochre)
export const GLAZE = ['#cfc6b0', '#e4e2d6', '#8a9a84', '#55624c', '#4a4f6b', '#6b7466'];
export const LID = ['#dcdccf', '#8a9a84', '#4a4f6b', '#2f3d36', '#b8b4a2', '#5f5044'];

// A hand slate in a birch frame, propped against something, with a few lines of chalk on it.
// p: { w, h, lean (radians back), k (which scribble), red (a red line), frame }
defineProp('sloe.slate', (g, p) => {
  const w = p.w || 0.26, h = p.h || 0.19, k = p.k || 0;
  g.push(); g.rotX(-(p.lean === undefined ? 0.3 : p.lean));
  g.mat('wood', p.frame || SL.frame); g.box(-w / 2, 0, -0.012, w / 2, h, 0, { faces: 'xXyYZz' });
  g.mat('slate', SL.slate); g.box(-w / 2 + 0.016, 0.016, 0, w / 2 - 0.016, h - 0.016, 0.002, { faces: 'Z' });
  const n = 2 + (k % 3), lh = (h - 0.05) / (n + 0.5);
  for (let i = 0; i < n; i++) {
    const len = (w - 0.06) * (0.45 + 0.5 * (((k * 7 + i * 3) % 5) / 4));
    g.mat('plain', p.red && i === 0 ? SL.red : SL.chalk);
    g.box(-w / 2 + 0.03, h - 0.035 - i * lh - 0.006, 0.002, -w / 2 + 0.03 + len, h - 0.035 - i * lh, 0.0035, { faces: 'Z' });
  }
  g.pop();
  return { cast: false };
});

// A slate held up on its cord, as a child holds one across a table: upright, a little bigger.
defineProp('sloe.slateup', (g, p) => {
  const w = p.w || 0.34, h = p.h || 0.24;
  g.mat('wood', p.frame || SL.frame); g.box(-w / 2, 0, -0.012, w / 2, h, 0.0, { faces: 'xXyYZz' });
  g.mat('slate', SL.slate); g.box(-w / 2 + 0.02, 0.02, 0, w / 2 - 0.02, h - 0.02, 0.002, { faces: 'Z' });
  g.mat('plain', SL.chalk);
  for (let i = 0; i < 2; i++) g.box(-w / 2 + 0.05, h * 0.62 - i * 0.07, 0.002, w / 2 - 0.05 - i * 0.06, h * 0.62 - i * 0.07 + 0.022, 0.0035, { faces: 'Z' });
  g.mat('weave', '#3a3a34'); g.tube([[-w / 2 + 0.02, h, -0.006], [0, h + 0.14, -0.006], [w / 2 - 0.02, h, -0.006]], 0.003, { segs: 3, caps: false });
  return { cast: false };
});

// A board of numbered hooks by the pass with the lids hung on them; a few hooks empty (lids out on the tables).
// p: { n, seed, glaze (board), lids: [colours] }
defineProp('sloe.hooks', (g, p) => {
  const n = p.n || 12, w = n * 0.2 + 0.1, seed = p.seed || 0, lids = p.lids || LID;
  g.mat('wood', p.board || SL.yew); g.box(-w / 2, 0, -0.03, w / 2, 0.5, 0, { bevel: 0.006 });
  g.mat('wood', shadeHex(p.board || SL.yew, 1.4)); g.box(-w / 2, 0.5, -0.05, w / 2, 0.53, 0.02, { bevel: 0.004 });
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.15 + i * 0.2;
    g.mat('cast', SL.brass, { rough: -0.2 }); g.box(x - 0.025, 0.43, 0, x + 0.025, 0.47, 0.004, { faces: 'Z' });
    g.mat('cast', SL.black); g.tube([[x, 0.4, 0], [x, 0.4, 0.04], [x, 0.43, 0.05]], 0.005, { segs: 4, caps: false });
    if ((i * 7 + seed) % 5 === 2) continue;            // lid out
    g.push(); g.move(x, 0.27, 0.02); g.rotX(Math.PI / 2 - 0.12);
    g.mat('glaze', lids[(i + seed) % lids.length]); g.lathe(0, 0, [[0.085, 0], [0.07, 0.018], [0.02, 0.03], [0.022, 0.045], [0, 0.048]], { segs: 10, capBottom: false });
    g.pop();
  }
  return { cast: false };
});

// A warm pendant with a felt shade, for the lamps that hang over the tables only. No light of its own.
// p: { drop, shade, r }
defineProp('sloe.pendant', (g, p) => {
  const drop = p.drop || 0.7, r = p.r || 0.24;
  g.mat('cast', SL.black); g.tube([[0, 0, 0], [0, -drop, 0]], 0.006, { segs: 4, caps: false });
  g.mat('felt', p.shade || SL.moss); g.lathe(0, 0, [[r, -drop - 0.2], [r * 0.82, -drop - 0.12], [r * 0.3, -drop - 0.02], [0.03, -drop]], { segs: 10, capBottom: false });
  g.mat('diffuser', p.glow || '#ffd29a', { emissive: 3.6, lamp: true }); g.lathe(0, 0, [[r * 0.95, -drop - 0.195], [0, -drop - 0.15]], { segs: 10, capBottom: false, capTop: false });
  return { tier: 's', cast: false };
});

// A tin of chalk sticks, white and a red one.
defineProp('sloe.chalktin', (g, p) => {
  g.mat('cast', p.tin || '#7a7e78'); g.cyl(0, 0, 0, 0.035, 0.04, { segs: 8 });
  g.mat('plain', SL.chalk); for (let i = 0; i < 3; i++) g.box(-0.02 + i * 0.016, 0.03, -0.006, -0.012 + i * 0.016, 0.075, 0.002);
  g.mat('plain', SL.red); g.box(0.012, 0.03, 0.006, 0.02, 0.07, 0.014);
  return { cast: false };
});

// A long horn on its pegs (a trombone at heliox length: 4.9 m of tube folded in two, the slide out a little).
// Lies along +x from the origin. p: { len, bell, metal }
defineProp('sloe.horn', (g, p) => {
  const len = p.len || 2.6, b = p.bell || 0.16, m = p.metal || SL.brass;
  g.mat('cast', m, { rough: -0.25 });
  g.tube([[0, 0, 0], [len - 0.38, 0, 0]], 0.012, { segs: 6, caps: false });
  g.tube([[0.05, 0.13, 0], [len * 0.62, 0.13, 0]], 0.011, { segs: 6, caps: false });
  g.tube([[len * 0.62, 0.13, 0], [len * 0.62 + 0.06, 0.1, 0], [len * 0.62 + 0.06, 0.03, 0], [len * 0.62, 0, 0]], 0.011, { segs: 5, caps: false });
  g.tube([[0.05, 0.13, 0], [-0.04, 0.1, 0], [-0.04, 0.03, 0], [0, 0, 0]], 0.012, { segs: 5, caps: false });
  g.push(); g.move(len - 0.4, 0, 0); g.rotZ(-Math.PI / 2);
  g.lathe(0, 0, [[0.014, 0], [0.03, 0.18], [b * 0.55, 0.32], [b, 0.4]], { segs: 12, capTop: false, capBottom: false });
  g.pop();
  return { tier: 's', cast: false };
});

// A tuba coiled twice round where its player sits (9.9 m of tube), its bell up. p: { R, metal }
defineProp('sloe.tuba', (g, p) => {
  const R = p.R || 0.42, m = p.metal || SL.brass, pts = [], rr = [];
  for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4, rad = R * (1 - i / 160); pts.push([Math.cos(a) * rad, 0.6 + Math.sin(a) * rad, -0.1 + i * 0.005]); rr.push(0.025 + i * 0.0012); }
  g.mat('cast', m, { rough: -0.25 }); g.tube(pts, rr, { segs: 7, caps: false });
  const e = pts[pts.length - 1];
  g.tube([e, [e[0] + 0.05, e[1] + 0.25, e[2] + 0.05], [e[0] + 0.05, e[1] + 0.55, e[2] + 0.05]], 0.075, { segs: 8, caps: false });
  g.push(); g.move(e[0] + 0.05, e[1] + 0.52, e[2] + 0.05);
  g.lathe(0, 0, [[0.075, 0], [0.12, 0.12], [0.22, 0.22], [0.3, 0.26]], { segs: 14, capTop: false, capBottom: false });
  g.pop();
  g.mat('cast', '#3a3632'); g.tube([[0, 0, -0.1], [0, 0.6 - R, -0.1]], 0.02, { segs: 5 });
  return { tier: 's', cast: true, posts: [[0, -0.1, 0.1, 0, 1.4]] };
});

// A brown teapot with a lid, a spout and a handle. p: { glaze, r }
defineProp('sloe.teapot', (g, p) => {
  const r = p.r || 0.075, c = p.glaze || '#6b4a32';
  g.mat('glaze', c, { rough: -0.15 }); g.lathe(0, 0, [[r * 0.6, 0], [r, r * 0.5], [r * 0.95, r * 1.1], [r * 0.55, r * 1.4]], { segs: 10 });
  g.mat('glaze', shadeHex(c, 1.2)); g.lathe(0, 0, [[r * 0.58, r * 1.38], [r * 0.3, r * 1.55], [0.01, r * 1.6], [0.012, r * 1.72], [0, r * 1.74]], { segs: 8, capBottom: false });
  g.mat('glaze', c); g.tube([[r * 0.85, r * 0.5, 0], [r * 1.35, r * 0.9, 0], [r * 1.6, r * 1.35, 0]], [0.016, 0.011, 0.008], { segs: 5, caps: false });
  g.tube([[-r * 0.9, r * 1.2, 0], [-r * 1.45, r * 1.05, 0], [-r * 1.4, r * 0.55, 0], [-r * 0.9, r * 0.4, 0]], 0.008, { segs: 4, caps: false });
  return { cast: false };
});

// A cup on a saucer. p: { glaze }
defineProp('sloe.cup', (g, p) => {
  const c = p.glaze || SL.oat;
  g.mat('glaze', shadeHex(c, 0.92)); g.lathe(0, 0, [[0.05, 0], [0.065, 0.008], [0.068, 0.012]], { segs: 8, capTop: false });
  g.mat('glaze', c); g.lathe(0, 0, [[0.025, 0.01], [0.04, 0.03], [0.044, 0.07]], { segs: 8, capTop: false });
  g.mat('glaze', '#6b4a32'); g.lathe(0, 0, [[0.04, 0.06], [0, 0.06]], { segs: 8, capBottom: false, capTop: false });
  return { cast: false };
});

// A box of ear wool with a tin for the two hundredths. p: { box }
defineProp('sloe.earwool', (g, p) => {
  g.mat('wood', p.box || '#8a7a62'); g.box(-0.16, 0, -0.1, 0.16, 0.1, 0.1, { faces: 'xXyzZ' });
  g.mat('knit', '#eee8d8'); for (let i = 0; i < 7; i++) g.ball(-0.11 + (i % 4) * 0.07, 0.1, -0.04 + Math.floor(i / 4) * 0.08, 0.035, 0.025, 0.035, { segs: 6, rings: 4 });
  g.mat('cast', '#9a9a8e'); g.cyl(0.24, 0, 0, 0.04, 0.07, { segs: 8 });
  return { cast: false, solid: [[-0.16, 0, -0.1, 0.16, 0.1, 0.1]] };
});

// A music stand (the loud table's stage). p: { metal }
defineProp('sloe.stand', (g, p) => {
  g.mat('cast', p.metal || SL.black); g.tube([[0, 0, 0], [0, 1.05, 0]], 0.01, { segs: 5 });
  for (let i = 0; i < 3; i++) { const a = i * 2.094; g.tube([[0, 0.25, 0], [Math.sin(a) * 0.26, 0, Math.cos(a) * 0.26]], 0.007, { segs: 4 }); }
  g.box(-0.24, 1.0, -0.02, 0.24, 1.32, 0.0, { faces: 'zZ' });
  g.mat('paper', '#efe8d6'); g.box(-0.2, 1.04, 0.0, 0.2, 1.3, 0.004, { faces: 'Z' });
  return { cast: false, posts: [[0, 0, 0.12, 0, 1.2]] };
});

// An armchair, remade more than once. p: { cloth, wood }
defineProp('sloe.armchair', (g, p) => {
  const c = p.cloth || SL.bloom, w = p.wood || SL.bark;
  g.mat('weave', c); g.box(-0.34, 0.22, -0.3, 0.34, 0.44, 0.3, { bevel: 0.04 });
  g.box(-0.34, 0.44, -0.34, 0.34, 0.95, -0.18, { bevel: 0.05 });
  for (const sx of [-1, 1]) g.box(sx * 0.34 - 0.08, 0.3, -0.32, sx * 0.34 + 0.02 * sx, 0.66, 0.3, { bevel: 0.04 });
  g.mat('wood', w); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * 0.3 - 0.025, 0, sz * 0.26 - 0.025, sx * 0.3 + 0.025, 0.22, sz * 0.26 + 0.025);
  return { tier: 's', solid: [[-0.42, 0, -0.34, 0.42, 0.6, 0.3]] };
});
