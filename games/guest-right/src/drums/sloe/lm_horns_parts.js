// The Din's plan and props (content/drums/sloe.md, section 6). One street of Bellowside on deck 44, 140 m long
// spinward, 24 m wide and four decks (16 m) tall, galleries on decks 45 to 47 down both sides, a painted ceiling under
// painted felt baffles. The quiet side (the felt corridor and its three doors) is at the anti end; the Bellow's gantry
// at the spinward end, where the floor has curved up 1.8 m in the last hundred metres.
//
// Frame 'sloe-horns': x spinward (along the street), z toward the back cap (across it), y up; deck 44 at y = 0.
import { defineProp } from '../../world/props.js';

export const REGION = 'sloe-horns';
export const ST = { x0: 0, x1: 140, z0: -12, z1: 12, h: 16, gal: 8.5 };     // the galleries' inner edge at |z| = 8.5
export const DECK = [0, 4, 8, 12];
export const C = {
  wash: '#e9e3d3', washDk: '#cfc6b2', vermilion: '#cf452c', verDk: '#9a3324', brass: '#b8913a', brassDk: '#8a6d2e', butter: '#d9b766',
  bloom: '#4a4f6b', slate: '#2e3438', chalk: '#eceae0', red: '#b0463a', black: '#1f2230', bark: '#5f5044', yew: '#2f3d36', birch: '#dcdccf',
  lichen: '#8a9a84', moss: '#55624c', grit: '#c9c4b4', floor: '#d8cdb6', tile: '#c9b89a', felt: '#4a4f6b', oat: '#cfc6b0',
};
export const ENV_STREET = { exposure: 1.0, autoKey: 0.17, bloom: 0.09, warmth: 0.22, contrast: 1.12, saturation: 1.14 };
export const ENV_QUIET = { exposure: 1.0, autoKey: 0.15, bloom: 0.04, warmth: 0.08, contrast: 1.05, saturation: 0.95 };

// the conductor's box and the band in arcs round it, opening toward the doors; the long horns lean from gallery 45
export const COND = { x: 46, z: 0, h: 0.62 };
export const ROWS = {
  heralds: { r: 4.4, n: 10, span: 1.25 },
  trombones: { r: 7.4, n: 14, span: 1.15 },
  tubas: { r: 11.0, n: 8, span: 0.82 },
};
export const LONGHORNS = [58, 62.5, 67, 71.5];             // x of the four long horns each side, on gallery 45
// the Bellow: mouthpiece on a platform 2.6 m up, 3.3 m of straight tube, one and a half turns of coil (r 1.75) standing
// across the street's end, and the bell over it looking back down the street: 19.8 m in all
export const GANTRY = { x0: 124.8, x1: 132.2, y: 2.6, mouth: 131.3, tubeY: 4.15, coilX: 134.6, coilR: 1.75, bellX: 133.4, bellY: 8.1, bellR: 1.55 };
export const RING = { x: 24, z: 0, r: 4.6 };
export const SCORES = { x: 101, z: 7.2 };
// the stalls: bays along the galleries' foot from x = 8 to 113, 7 m each, both sides
export const BAYS = []; for (let x = 8; x + 7 <= 113.5; x += 7) BAYS.push(x);
// the quiet side, anti of x = 0: lobby, felt corridor, three doors with a lock between each pair
// (the doors are 12, 26 and 46 cm thick; each opening is 1.6 m, two felt leaves)
export const Q = {
  d3: [-0.46, 0], lock2: [-2.9, -0.46], d2: [-3.16, -2.9], lock1: [-5.6, -3.16], d1: [-5.72, -5.6], corr: [-8, -5.72], hw: 1.3, ow: 0.8,
  lobby: { x0: -13, x1: -8, z0: -3.4, z1: 3.4 }, h: 3.1, spawn: [-8.6, 0, 0],
};

// the place of a player in an arc: k of n, at radius r round the box, the arc opening toward -x (the doors)
export function arcAt(row, k) {
  const R = ROWS[row], a = R.n > 1 ? -R.span / 2 + R.span * k / (R.n - 1) : 0;
  return { x: COND.x + Math.cos(a) * R.r, z: COND.z + Math.sin(a) * R.r, a };
}

// ---------------------------------------------------------------------------------------------------------------
// props
// ---------------------------------------------------------------------------------------------------------------
// A herald trumpet at heliox length: 2.7 m straight, raised, a vermilion banner hung from it. Mouthpiece at the
// origin, the tube rising along +z at `rise` radians. p: { rise, banner }
defineProp('sloe.din-herald', (g, p) => {
  const L = 2.7, a = p.rise || 0.6, cz = Math.cos(a), cy = Math.sin(a), at = (t) => [0, t * cy, t * cz];
  g.mat('cast', C.brass, { rough: -0.3 });
  g.tube([at(0), at(L - 0.42)], [0.011, 0.016], { segs: 7, caps: false });
  g.push(); g.move(0, (L - 0.45) * cy, (L - 0.45) * cz); g.rotX(PI_2 - a);
  g.lathe(0, 0, [[0.016, 0], [0.03, 0.22], [0.07, 0.36], [0.13, 0.45]], { segs: 14, capTop: false, capBottom: false });
  g.pop();
  for (const t of [0.6, 1.4]) { g.push(); g.move(0, t * cy, t * cz); g.rotX(PI_2 - a); g.lathe(0, 0, [[0.02, -0.03], [0.02, 0.03]], { segs: 8 }); g.pop(); }
  // the banner, hung from two points on the tube
  const b0 = at(0.75), b1 = at(1.55);
  g.mat('weave', p.banner || C.vermilion); g.sheet([0, b0[1], b0[2]], [0, b1[1], b1[2]], [0, b1[1] - 0.5, b1[2]], [0, b0[1] - 0.5, b0[2]], { nu: 3, nv: 2, ripple: 0.02 });
  g.mat('cast', C.butter); g.box(-0.004, b0[1] - 0.53, b0[2], 0.004, b0[1] - 0.49, b1[2]);
  return { tier: 's', cast: false };
});
const PI_2 = Math.PI / 2;

// A trombone at heliox length held level, the slide out toward +z: slide 1.8 m out, the bell section back over
// the shoulder. Mouthpiece at the origin. p: { out }
defineProp('sloe.din-trombone', (g, p) => {
  const out = p.out || 1.8;
  g.mat('cast', C.brass, { rough: -0.28 });
  // the slide: two stockings and the crook
  for (const x of [-0.05, 0.05]) g.tube([[x, -0.02, 0], [x, -0.02, out]], 0.009, { segs: 6, caps: false });
  g.tube([[-0.05, -0.02, out], [-0.04, -0.02, out + 0.07], [0.04, -0.02, out + 0.07], [0.05, -0.02, out]], 0.01, { segs: 5, caps: false });
  g.mat('cast', C.brassDk); g.box(-0.07, -0.04, out * 0.5 - 0.01, 0.07, 0.0, out * 0.5 + 0.01);
  // the bell section: forward 0.85 m beside the slide, back over the shoulder
  g.mat('cast', C.brass, { rough: -0.28 });
  g.tube([[0.12, 0.05, 0.85], [0.12, 0.05, -0.35], [0.12, 0.14, -0.45], [0.12, 0.22, -0.35], [0.12, 0.22, 0.2]], 0.011, { segs: 6, caps: false });
  g.push(); g.move(0.12, 0.22, 0.2); g.rotX(PI_2);
  g.lathe(0, 0, [[0.013, 0], [0.03, 0.28], [0.08, 0.42], [0.15, 0.5]], { segs: 14, capTop: false, capBottom: false });
  g.pop();
  return { tier: 's', cast: false };
});

// A band chair: bentwood, vermilion seat, a music stand in front. p: { stand }
defineProp('sloe.din-chair', (g, p) => {
  g.mat('wood', '#4a3020'); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * 0.19 - 0.018, 0, sz * 0.19 - 0.018, sx * 0.19 + 0.018, 0.45, sz * 0.19 + 0.018);
  g.box(-0.2, 0.45, 0.17, 0.2, 0.9, 0.2, { bevel: 0.01 });
  g.mat('weave', p.seat || C.vermilion); g.box(-0.22, 0.43, -0.22, 0.22, 0.48, 0.22, { bevel: 0.02 });
  if (p.stand) {
    g.mat('cast', C.black); g.tube([[0, 0, -0.75], [0, 1.05, -0.75]], 0.01, { segs: 5 });
    for (let i = 0; i < 3; i++) { const a = i * 2.094; g.tube([[0, 0.25, -0.75], [Math.sin(a) * 0.24, 0, -0.75 + Math.cos(a) * 0.24]], 0.007, { segs: 4 }); }
    g.box(-0.24, 1.0, -0.77, 0.24, 1.3, -0.75, { faces: 'zZ' });
    g.mat('paper', '#efe6d0'); g.box(-0.2, 1.03, -0.75, 0.2, 1.28, -0.746, { faces: 'z' });
  }
  return { tier: 's', solid: [[-0.24, 0, -0.24, 0.24, 0.5, 0.24]] };
});

// A stall at the galleries' foot, 7 m wide (x), its counter toward +z: frame, counter, canopy lip, goods behind.
// p: { awning, goods: 'buns'|'tea'|'horns'|'slates'|'gin'|'cloth'|'chairs'|'wool'|'scores', w }
defineProp('sloe.din-stall', (g, p) => {
  const w = p.w || 6.6, aw = p.awning || C.vermilion, hw = w / 2;
  // counter
  g.mat('wood', '#6a4630'); g.box(-hw + 0.3, 0, -0.2, hw - 0.3, 0.98, 0.35, { bevel: 0.02, aoBottom: 0.6 });
  g.mat('paint', aw); g.box(-hw + 0.28, 0.1, 0.35, hw - 0.28, 0.85, 0.37);
  g.mat('cast', C.brass, { rough: -0.2 }); g.box(-hw + 0.28, 0.98, -0.22, hw - 0.28, 1.02, 0.4, { bevel: 0.006 });
  // the canopy lip under the gallery
  g.mat('stripe', aw); g.box(-hw, 3.05, 0.25, hw, 3.45, 0.55);
  g.mat('cast', C.brass); for (let x = -hw + 0.2; x < hw; x += 0.5) g.box(x - 0.015, 2.85, 0.53, x + 0.015, 3.05, 0.56);
  // shelves on the back
  g.mat('wood', '#5a3a26'); for (const y of [1.3, 1.9, 2.5]) g.box(-hw + 0.4, y, -2.6, hw - 0.4, y + 0.04, -2.2);
  const k = p.goods || 'cloth';
  if (k === 'buns') { g.mat('glaze', '#c79a5a'); for (let i = 0; i < 18; i++) g.ball(-hw + 0.7 + (i % 9) * 0.6, 1.08, -0.05 + Math.floor(i / 9) * 0.22, 0.09, 0.06, 0.09, { segs: 7, rings: 4 }); g.mat('glaze', '#e8dcc0'); for (let i = 0; i < 8; i++) g.cyl(-hw + 0.8 + i * 0.6, 1.32, -2.4, 0.12, 0.22, { segs: 10 }); }
  else if (k === 'tea') { g.mat('cast', '#9a9a8e'); g.cyl(-1.5, 1.0, 0.05, 0.22, 0.6, { segs: 12 }); g.mat('glaze', '#cfc6b0'); for (let i = 0; i < 12; i++) g.cyl(-0.6 + (i % 6) * 0.3, 1.0, -0.05 + Math.floor(i / 6) * 0.2, 0.05, 0.08, { segs: 8 }); }
  else if (k === 'horns') { g.mat('cast', C.brass, { rough: -0.3 }); for (let i = 0; i < 6; i++) g.tube([[-hw + 0.5, 1.4 + i * 0.22, -2.45], [hw - 0.5, 1.4 + i * 0.22, -2.45]], 0.02 + i * 0.004, { segs: 6 }); }
  else if (k === 'slates') { g.mat('slate', C.slate); for (let i = 0; i < 10; i++) g.box(-hw + 0.6 + i * 0.55, 1.0, -0.1, -hw + 1.0 + i * 0.55, 1.03, 0.2); for (let i = 0; i < 6; i++) g.box(-hw + 0.8 + i * 0.9, 1.4, -2.55, -hw + 1.5 + i * 0.9, 1.9, -2.5); }
  else if (k === 'gin') { g.mat('glaze', '#4a4f6b', { rough: -0.3 }); for (let i = 0; i < 10; i++) g.lathe(-hw + 0.8 + i * 0.5, 0, [[0.07, 1.0], [0.09, 1.12], [0.06, 1.25], [0.03, 1.3]], { segs: 8 }); for (let i = 0; i < 14; i++) g.lathe(-hw + 0.7 + (i % 7) * 0.75, 0, [[0.06, 1.94], [0.07, 2.05], [0.03, 2.15]], { segs: 7 }); }
  else if (k === 'wool') { g.mat('knit', '#eee8d8'); for (let i = 0; i < 14; i++) g.ball(-1.2 + (i % 7) * 0.3, 1.06, -0.02 + Math.floor(i / 7) * 0.18, 0.08, 0.06, 0.08, { segs: 6, rings: 4 }); }
  else { g.mat('weave', aw); for (let i = 0; i < 6; i++) g.sheet([-hw + 0.6 + i, 2.7, -2.3], [-hw + 1.4 + i, 2.7, -2.3], [-hw + 1.4 + i, 1.4, -2.2], [-hw + 0.6 + i, 1.4, -2.2], { nu: 2, nv: 3, ripple: 0.03 }); }
  return { tier: 's', solid: [[-hw + 0.3, 0, -0.2, hw - 0.3, 1.0, 0.4]] };
});

// A felt baffle across the street, painted by the Din and cut with holes: hung from the ceiling by four rods.
// It spans z in [-w/2, w/2] at the origin, d deep (x). p: { w, h, col }
export function baffleGeo(g, p) {
  const w = p.w || 16, h = p.h || 1.3, d = 0.14;
  g.mat('felt', p.col || C.felt); g.box(-d / 2, -h, -w / 2, d / 2, 0, w / 2, { bevel: 0.03 });
  g.mat('paint', C.vermilion); g.box(-d / 2 - 0.004, -h * 0.42, -w / 2, d / 2 + 0.004, -h * 0.3, w / 2, { faces: 'xX' });
  g.mat('paint', C.butter); g.box(-d / 2 - 0.004, -h * 0.62, -w / 2, d / 2 + 0.004, -h * 0.57, w / 2, { faces: 'xX' });
  g.mat('plain', '#15161c'); for (let z = -w / 2 + 0.8; z < w / 2 - 0.5; z += 1.15) g.box(-d / 2 - 0.006, -h * 0.88, z - 0.1, d / 2 + 0.006, -h * 0.72, z + 0.1, { faces: 'xX' });
  g.mat('cast', C.black); for (const z of [-w / 2 + 0.4, -w / 6, w / 6, w / 2 - 0.4]) g.tube([[0, 0, z], [0, 1.2, z]], 0.012, { segs: 4 });
}
defineProp('sloe.din-baffle', (g, p) => { baffleGeo(g, p); return { tier: 's', cast: false }; });
