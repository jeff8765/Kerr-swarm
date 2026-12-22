// Lovage's centre.gardenhall: the Garden Hall (content/drums/lovage.md, section 5), the centre of every Gilt block.
// Where High-deck households who keep no garden of their own pool for one: a raised bed of lemon, bay, tomatoes and
// herbs, 200 m², down the middle under a lit ceiling (overcast light, eight to eight); a paved walk each side at
// ordinary light; cane chairs in pairs; a tea counter at the court end; a brass board of subscribers at the far end.
// By seed the bed is one long bed with a fountain at its head, two beds about a crossing with the fountain in it, or a
// bed broken by a lily pool. The High band gilds it (carpet runners, a gilt grid); the Middle band keeps it plain.
// Sum: 200 m² at 10,000 lux for twelve hours is 96 kWh a day, twenty private 10 m² gardens at 4.8 each.
import { registerLot } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { defineProp } from '../../world/props.js';
import { Rng, hashStr } from '../../core/util.js';
import { centre, shell, piece, scrawl, zone, walkways, meter, say, note, custom, sfx, persist, LV, LIDS, T, FH, CH } from './lots_centre_kit.js';
import { GARDEN } from './lots_centre_words.js';

// A lemon tree: a grey trunk, a round crown of leaf cards, lemons. p: { h, n (lemons), seed }
defineProp('lovage.gh-lemon', (g, p) => {
  const h = p.h || 2.0, r = new Rng(hashStr('lemon' + (p.seed || 0))), cy = h * 0.68, cr = h * 0.32;
  g.mat('bark', '#7a6a58'); g.tube([[0, 0, 0], [0.03, h * 0.3, 0.01], [0, cy, 0]], [0.06, 0.045, 0.03], { segs: 7 });
  for (let i = 0; i < 4; i++) { const a = i * 1.7; g.tube([[0, h * 0.42, 0], [Math.cos(a) * cr * 0.6, cy + 0.1, Math.sin(a) * cr * 0.6]], [0.025, 0.012], { segs: 5 }); }
  g.mat('leafA', '#9ac07a', { sway: 0.3 });
  for (let i = 0; i < 22; i++) { const a = r.f(0, 6.28), e = r.f(-0.9, 1.1), rr = cr * r.f(0.55, 1); g.card(Math.cos(a) * Math.cos(e) * rr, cy + Math.sin(e) * rr * 0.8, Math.sin(a) * Math.cos(e) * rr, cr * 1.0, cr * 0.9, a + Math.PI / 2, { tilt: r.f(0.1, 0.6) }); }
  g.mat('glaze', '#f2d23a', { rough: 0.1 });
  for (let i = 0; i < (p.n || 9); i++) { const a = r.f(0, 6.28), e = r.f(-0.8, 0.5), rr = cr * r.f(0.85, 1.05); g.ball(Math.cos(a) * Math.cos(e) * rr, cy + Math.sin(e) * rr * 0.8, Math.sin(a) * Math.cos(e) * rr, 0.045, 0.055, 0.045, { segs: 7, rings: 5 }); }
  return { posts: [[0, 0, 0.08, 0, h * 0.5]], cast: true };
});
// A bay: a clipped cone on a short stem. p: { h, seed }
defineProp('lovage.gh-bay', (g, p) => {
  const h = p.h || 1.8, r = new Rng(hashStr('bay' + (p.seed || 0)));
  g.mat('bark', '#6b5a48'); g.cyl(0, 0, 0, 0.035, h * 0.3, { segs: 6 });
  g.mat('leafA', '#4f7a3a', { sway: 0.2 });
  for (let i = 0; i < 20; i++) { const t = i / 20, y = h * (0.3 + t * 0.65), rr = (1 - t) * h * 0.24 + 0.05, a = i * 2.4; g.card(Math.cos(a) * rr * 0.5, y, Math.sin(a) * rr * 0.5, rr * 1.6, h * 0.16, a, { tilt: r.f(0.1, 0.4) }); }
  return { posts: [[0, 0, 0.05, 0, h * 0.4]] };
});
// Tomatoes on a cane tripod: leaves, red and green fruit. p: { h, seed, ripe }
defineProp('lovage.gh-tomato', (g, p) => {
  const h = p.h || 1.5, r = new Rng(hashStr('tom' + (p.seed || 0)));
  g.mat('cane', '#c8a46a'); for (let i = 0; i < 3; i++) { const a = i * 2.09; g.tube([[Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22], [0, h, 0]], 0.009, { segs: 4 }); }
  g.mat('leafB', '#5f8a42', { sway: 0.4 });
  for (let i = 0; i < 10; i++) { const a = r.f(0, 6.28), y = r.f(0.2, h * 0.9); g.card(Math.cos(a) * 0.12, y, Math.sin(a) * 0.12, 0.32, 0.3, a + 1.57, { tilt: r.f(0.2, 0.6) }); }
  for (let i = 0; i < 7; i++) { const a = r.f(0, 6.28), y = r.f(0.3, h * 0.8); g.mat('glaze', i < (p.ripe || 4) ? '#d23a24' : '#7aa040', { rough: -0.1 }); g.ball(Math.cos(a) * 0.17, y, Math.sin(a) * 0.17, 0.04, 0.036, 0.04, { segs: 7, rings: 5 }); }
  return { cast: true };
});
// A clump of herbs straight in the soil: thyme, sage, mint, basil, in a low mound of leaf cards. p: { tint, seed, h }
defineProp('lovage.gh-herbs', (g, p) => {
  const r = new Rng(hashStr('herb' + (p.seed || 0))), h = p.h || 0.35;
  g.mat(p.fine ? 'leafB' : 'leafA', p.tint || '#6f9a52', { sway: 0.4 });
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + r.f(0, 0.4), o = r.f(0.02, 0.22); g.card(Math.cos(a) * o, 0, Math.sin(a) * o, h * r.f(0.9, 1.4), h * r.f(0.7, 1.1), a, { tilt: r.f(0.3, 0.8) }); }
  return { cast: false };
});
// A cane chair with arms, for the walks. p: { cane, cushion }
defineProp('lovage.gh-cane', (g, p) => {
  g.mat('cane', p.cane || '#c8a46a');
  for (const x of [-0.24, 0.24]) { g.tube([[x, 0, 0.22], [x, 0.62, 0.22], [x, 0.62, -0.18], [x, 0, -0.2]], 0.016, { segs: 5 }); }
  g.tube([[-0.24, 0.42, -0.22], [-0.24, 0.92, -0.28], [0.24, 0.92, -0.28], [0.24, 0.42, -0.22]], 0.016, { segs: 5 });
  g.box(-0.24, 0.4, -0.22, 0.24, 0.43, 0.22); g.box(-0.22, 0.45, -0.27, 0.22, 0.88, -0.25);
  g.mat('weave', p.cushion || LV.celadon); g.box(-0.22, 0.43, -0.2, 0.22, 0.48, 0.2, { bevel: 0.02 });
  return { posts: [[0, 0, 0.25, 0, 0.5]] };
});

const LIT = (h) => h >= 8 && h < 20;
const HERBS = ['#7a9a5a', '#8aa878', '#5f8a42', '#9ab088', '#6a8a4a', '#a0b47a'];

async function buildGarden(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info } = C;
  const M = meter(C, 'centre.gardenhall', tick0), tick = M.tick;
  const high = info.band === 'high', lit = LIT(C.hr), open = C.hr >= 7 && C.hr < 22;
  const kinds = ['one', 'two', 'pool'], kind = kinds[(C.salt >>> 1) % 3];
  const { bays } = await shell(C, { floor: high ? ['terrazzo', '#e6dfcf'] : ['tile', '#d8d0bc'], border: high ? '#c8b890' : '#a89c84', ceil: ['plaster', '#fbf8ee'], wall: { mat: 'plaster', tint: LV.ivory }, dado: { h: 0.9, mat: high ? 'panel' : 'tile', tint: high ? '#e8dcc0' : '#e4e0d0' }, band: high ? LV.gilt : LV.celadon, post: high ? LV.enamel : LV.green,
    fascia: { text: 'THE GARDEN HALL', sub: 'by subscription · anyone may walk through', palette: high ? [LV.enamel, LV.gilt, LV.ivory] : [LV.green, LV.ivory, LV.gilt] }, courtLight: 1.6, fill: 0.16 }, tick);
  M.part('shell');
  // the bed: 200 m² down the middle, q 4.6 to 8.9, length to match (two halves or a pool by seed)
  const gap = kind === 'two' ? 3.2 : kind === 'pool' ? 4.4 : 2.2, avail = (W - 3.2) - 4.4 - gap, bw = Math.max(4.3, Math.min(5.0, 200 / avail)), q0 = D / 2 - bw / 2, q1 = D / 2 + bw / 2, len = 200 / bw, mid = (4.6 + W - 3.4) / 2;
  let u0 = Math.max(4.6, mid - len / 2), u1 = Math.min(W - 3.4, u0 + len);
  const beds = kind === 'two' ? [[u0 - 1.6, (u0 + u1) / 2 - 1.6], [(u0 + u1) / 2 + 1.6, u1 + 1.6]] : kind === 'pool' ? [[u0 - 2.2, (u0 + u1) / 2 - 2.2], [(u0 + u1) / 2 + 2.2, u1 + 2.2]] : [[u0, u1]];
  for (const b of beds) { b[0] = Math.max(4.4, b[0]); b[1] = Math.min(W - 3.2, b[1]); }
  const cross = kind === 'one' ? [Math.min(W - 2.6, u1 + 1.4), (q0 + q1) / 2] : [(beds[0][1] + beds[1][0]) / 2, (q0 + q1) / 2];
  return { C, M, tick, high, lit, open, kind, bays, q0, q1, beds, cross, seats: [] };
}

// The bed: a tiled kerb with a brass coping, soil, and the planting in a rhythm down its length: lemons on the
// centre line, bay at the ends, tomatoes on canes along the walks, herbs between. The lit ceiling over it.
async function bed(R) {
  const { C, tick, q0, q1, lit, high } = R, { g, s, W, D, r } = C, qc = (q0 + q1) / 2;
  R.lemons = []; R.toms = [];
  for (const [a, b] of R.beds) {
    g.mat('tile', high ? '#9DBFA6' : '#b8c8b0'); C.box(a, 0, q0, b, 0.45, q1); s.flush({ tier: 's', cast: true });
    g.mat('cast', LV.brass, { rough: -0.3 }); C.box(a - 0.04, 0.45, q0 - 0.04, b + 0.04, 0.49, q0 + 0.1); C.box(a - 0.04, 0.45, q1 - 0.1, b + 0.04, 0.49, q1 + 0.04); C.box(a - 0.04, 0.45, q0, a + 0.1, 0.49, q1); C.box(b - 0.1, 0.45, q0, b + 0.04, 0.49, q1); s.flush({ tier: 's' });
    g.mat('soil', '#4a3a2a'); C.box(a + 0.1, 0.45, q0 + 0.1, b - 0.1, 0.47, q1 - 0.1, { faces: 'Y' }); s.flush({ tier: 's' });
    C.solid(a, 0, q0, b, 0.49, q1, { surf: 'stone' });
    const n = Math.max(2, Math.round((b - a) / 2.7)), st = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const u = a + st * (i + 0.5), end = i === 0 || i === n - 1;
      if (end) C.prop('lovage.gh-bay', u, 0.47, qc, 0, { h: 1.7, seed: i % 3 });
      else { C.prop('lovage.gh-lemon', u, 0.47, qc + ((i % 2) - 0.5) * 0.5, i * 0.9, { h: 2.5, n: 8 + (i + C.salt) % 6, seed: (i + C.salt) % 4 }); R.lemons.push(u); }
      for (const sg of [-1, 1]) {
        const qq = qc + sg * (bw2(q0, q1) - 0.45);
        if ((i + (sg > 0 ? 1 : 0)) % 2 === 0) { C.prop('lovage.gh-tomato', u + st * 0.25, 0.47, qq, i, { h: 1.4, seed: (i * 2 + (sg > 0 ? 1 : 0)) % 5, ripe: 2 + (i + C.salt) % 5 }); R.toms.push([u + st * 0.25, qq]); }
        for (const du of [-0.38, 0.05]) C.prop('lovage.gh-herbs', u + du * st, 0.47, qq + sg * 0.05, i, { tint: HERBS[(i + (sg > 0 ? 2 : 0) + (du > 0 ? 1 : 0)) % HERBS.length], seed: (i + (du > 0 ? 1 : 0)) % 4, fine: (i + (sg > 0 ? 1 : 0)) % 2 === 0, h: du > 0 ? 0.3 : 0.42 }, { noCollide: true });
        C.prop('lovage.gh-herbs', u + st * 0.5 - 0.2, 0.47, qc + sg * 0.75, i, { tint: '#4f7a3a', seed: (i + 2) % 4, h: 0.5 }, { noCollide: true });
      }
    }
    await tick();
  }
  // the lit ceiling: diffuser panels in a brass grid over the bed, bright from eight to eight
  const qa = q0 - 0.4, qb = q1 + 0.4;
  for (const [a, b] of R.beds) {
    g.mat('diffuser', lit ? '#fbfcff' : '#e8ecee', { emissive: lit ? 3.4 : 0.3, lamp: !lit });
    for (let u = a; u + 1.4 <= b + 0.01; u += 1.52) C.box(u, CH - 0.06, qa, u + 1.4, CH - 0.04, qb);
    s.flush({ tier: 's' });
    g.mat('cast', high ? LV.gilt : LV.brass, { rough: -0.25 });
    for (let u = a - 0.06; u <= b + 0.08; u += 1.52) C.box(u, CH - 0.1, qa - 0.06, u + 0.06, CH - 0.02, qb + 0.06);
    C.box(a - 0.06, CH - 0.1, qa - 0.06, b + 0.06, CH - 0.02, qa); C.box(a - 0.06, CH - 0.1, qb, b + 0.06, CH - 0.02, qb + 0.06);
    s.flush({ tier: 's' });
  }
  const ua = R.beds[0][0], ub = R.beds[R.beds.length - 1][1];
  C.light({ at: [ua + 0.5, 3.0, qc - 1.0], to: [ub - 0.5, 3.0, qc - 1.0], type: 'tube', color: lit ? '#f4f8fc' : warm(3000), power: lit ? 5.0 : 0.6, range: 5, radius: 1.0, lamp: !lit });
  C.light({ at: [ua + 0.5, 3.0, qc + 1.0], to: [ub - 0.5, 3.0, qc + 1.0], type: 'tube', color: lit ? '#f4f8fc' : warm(3000), power: lit ? 5.0 : 0.6, range: 5, radius: 1.0, lamp: !lit });
  await tick();
}
function bw2(q0, q1) { return (q1 - q0) / 2; }

// The fountain (at the head of one bed, or in the crossing) or the lily pool, and the walks with their chairs.
async function walks(R) {
  const { C, tick, q0, q1, high, open } = R, { g, s, W, D, r } = C, [fu, fq] = R.cross;
  if (R.kind === 'pool') {
    const a = R.beds[0][1] + 0.4, b = R.beds[1][0] - 0.4;
    g.mat('tile', '#2a6a72'); C.box(a, 0, q0, b, 0.35, q1); s.flush({ tier: 's' });
    g.mat('cast', LV.brass, { rough: -0.3 }); C.box(a - 0.04, 0.35, q0 - 0.04, b + 0.04, 0.39, q1 + 0.04); s.flush({ tier: 's' });
    g.mat('glaze', '#3a8a90', { rough: -0.6 }); C.box(a + 0.08, 0.3, q0 + 0.08, b - 0.08, 0.31, q1 - 0.08, { faces: 'Y' }); s.flush({ tier: 'd' });
    g.mat('leafA', '#5f8a42'); for (let k = 0; k < 7; k++) C.cyl(a + 0.4 + r.f(0, b - a - 0.8), 0.312, q0 + 0.4 + r.f(0, q1 - q0 - 0.8), r.f(0.1, 0.2), 0.004, { segs: 8 }); s.flush({ tier: 'd' });
    C.solid(a, 0, q0, b, 0.39, q1);
  }
  if (R.kind !== 'pool') {
    // a brass bowl on a stem, water falling from a lemon-shaped jet
    g.mat('tile', high ? '#9DBFA6' : '#b8c8b0'); C.lathe(fu, fq, [[0, 0], [0.75, 0], [0.75, 0.4], [0.68, 0.42]], { segs: 20 }); s.flush({ tier: 's', cast: true });
    g.mat('glaze', '#3a8a90', { rough: -0.6 }); C.lathe(fu, fq, [[0.68, 0.34], [0, 0.34]], { segs: 20, capBottom: false }); s.flush({ tier: 'd' });
    g.mat('cast', high ? LV.gilt : LV.brass, { rough: -0.35 }); C.lathe(fu, fq, [[0.06, 0.34], [0.05, 0.9], [0.32, 1.02], [0.34, 1.08], [0.06, 1.06], [0.03, 1.2], [0.05, 1.28], [0, 1.32]], { segs: 16 }); s.flush({ tier: 'd' });
    C.solid(fu - 0.75, 0, fq - 0.75, fu + 0.75, 0.42, fq + 0.75);
    C.loop('fountain', fu, 0.8, fq, { vol: 0.16, radius: 12 });
  }
  // walks: a carpet runner each side in the High band; cane chairs in pairs facing the bed, a small table between
  const wq = [q0 - 1.7, q1 + 1.7], runner = high ? '#7a3a3a' : null;
  if (runner) { g.mat('carpet', runner); for (const q of wq) C.box(1.2, 0, q - 0.55, W - 1.4, 0.008, q + 0.55, { faces: 'Y' }); s.flush({ tier: 's' }); g.mat('cast', LV.gilt); for (const q of wq) for (const e of [-0.57, 0.55]) C.box(1.2, 0, q + e, W - 1.4, 0.01, q + e + 0.02, { faces: 'Y' }); s.flush({ tier: 'd' }); }
  const cane = high ? '#d8b878' : '#c8a46a', cush = [LV.celadon, LV.rose || '#d8a0a0', LV.ivory, '#c8b890'];
  for (const [qw, a] of [[T + 0.55, 0], [D - T - 0.55, Math.PI]]) {
    for (let u = 6.0, k = 0; u < W - 4; u += 4.6, k++) {
      if (qw < 1 && u < C.uC[1] + 0.4) continue;
      const cc = cush[(k + C.salt) % cush.length];
      C.prop('lovage.gh-cane', u - 0.42, 0, qw, a + (a ? -0.2 : 0.2), { cane, cushion: cc });
      C.prop('lovage.gh-cane', u + 0.42, 0, qw, a + (a ? 0.2 : -0.2), { cane, cushion: cc });
      C.prop('table', u, 0, qw, 0, { w: 0.45, d: 0.45, h: 0.55, wood: cane, round: true });
      if (k % 2 === 0) C.prop('cup', u + 0.08, 0.55, qw, k, { glaze: LV.ivory, lid: high ? LV.gilt : LIDS[k % LIDS.length] }, { noCollide: true });
      R.seats.push({ u: u - 0.42, q: qw, a }, { u: u + 0.42, q: qw, a });
    }
  }
  // the walks lit at ordinary light: a warm tube over each, sconces on the walls
  for (const q of wq) C.light({ at: [1.5, 2.9, q], to: [W - 1.5, 2.9, q], type: 'tube', color: warm(3700), power: open ? 2.6 : 0.8, range: 4.8, radius: 0.4, lamp: true });
  C.ambient(T, 0, T, W - T, CH, q0 - 0.3, { sky: '#f6f4ec', ground: '#d8d0bc', power: open ? 0.22 : 0.08, soft: 1.5 }); C.ambient(T, 0, q1 + 0.3, W - T, CH, D - T, { sky: '#f6f4ec', ground: '#d8d0bc', power: open ? 0.22 : 0.08, soft: 1.5 });
  g.mat('cast', high ? LV.gilt : LV.brass, { rough: -0.25 }); const sc = [];
  for (const [qw, sg] of [[T, 1], [D - T, -1]]) for (let u = 3.7; u < W - 2; u += 4.6) { if (sg > 0 && u < C.uC[1] + 0.4) continue; C.box(u - 0.06, 2.0, qw, u + 0.06, 2.3, qw + sg * 0.03); sc.push([u, qw, sg]); }
  s.flush({ tier: 'd' });
  g.mat('glaze', '#fff2d8', { emissive: open ? 2.2 : 0.6, lamp: true }); for (const p of sc) C.lathe(p[0], p[1] + p[2] * 0.14, [[0.06, 2.05], [0.11, 2.2], [0, 2.24]], { segs: 10, capBottom: false }); s.flush({ tier: 'd' });
  await tick();
}

// The tea counter across the court end, and the brass board of subscribers on the far end wall.
async function ends(R) {
  const { C, tick, high, open } = R, { g, s, W, D, info } = C, c0 = 2.0, c1 = D - 2.0, cu = T + 0.75;
  // the counter: green lacquer, a marble top, the urn, lidded cups in rows, a lemon on a saucer
  g.mat('paint', high ? LV.enamel : LV.green, { rough: -0.2 }); C.box(cu, 0, c0, cu + 0.65, 0.92, c1); s.flush({ tier: 's', cast: true });
  g.mat('terrazzo', '#f2ede2', { rough: -0.3 }); C.box(cu - 0.03, 0.92, c0 - 0.03, cu + 0.7, 0.96, c1 + 0.03); s.flush({ tier: 's' });
  g.mat('cast', high ? LV.gilt : LV.brass, { rough: -0.3 }); C.box(cu + 0.65, 0.1, c0, cu + 0.67, 0.14, c1); s.flush({ tier: 'd' });
  C.solid(cu, 0, c0, cu + 0.7, 0.96, c1);
  g.mat('cast', LV.brass, { rough: -0.35 }); C.lathe(cu + 0.3, c0 + 0.8, [[0, 0.96], [0.18, 0.96], [0.2, 1.0], [0.2, 1.42], [0.15, 1.5], [0.05, 1.54], [0, 1.56]], { segs: 14 }); C.lathe(cu + 0.3, c1 - 0.8, [[0, 0.96], [0.15, 0.96], [0.16, 1.3], [0.04, 1.36], [0, 1.37]], { segs: 12 }); s.flush({ tier: 'd' });
  for (let k = 0; k < 12; k++) C.prop('cup', cu + 0.2 + (k % 2) * 0.22, 0.96, c0 + 1.6 + Math.floor(k / 2) * 0.3, k, { glaze: LV.ivory, lid: high ? LV.gilt : LIDS[k % LIDS.length] }, { noCollide: true });
  g.mat('glaze', '#f2d23a'); C.ball(cu + 0.4, 1.0, (c0 + c1) / 2 + 0.6, 0.045, 0.055, 0.045, { segs: 8, rings: 5 }); s.flush({ tier: 'd' });
  // shelves behind with tins, a mirror band
  g.mat('wood', '#8a6a48'); for (const y of [1.5, 1.95]) C.box(T, y, c0, T + 0.28, y + 0.03, c1); s.flush({ tier: 's' });
  g.mat('glaze', '#c8d8d0', { rough: -0.7 }); C.box(T, 1.0, c0 + 0.4, T + 0.01, 1.45, c1 - 0.4); s.flush({ tier: 'd' });
  for (let k = 0; k < 14; k++) { g.mat('paint', [LV.green, LV.vermilion, LV.gilt, LV.ink][k % 4]); C.cyl(T + 0.14, 1.53 + (k % 2) * 0.45, c0 + 0.3 + Math.floor(k / 2) * ((c1 - c0 - 0.6) / 7), 0.06, 0.16, { segs: 8 }); }
  s.flush({ tier: 'd' });
  C.light({ at: [cu + 0.4, 2.5, c0 + 0.5], to: [cu + 0.4, 2.5, c1 - 0.5], type: 'tube', color: warm(2900), power: open ? 2.2 : 0.4, range: 4, radius: 0.2, lamp: true });
  R.tea = { u: cu + 1.1, q: (c0 + c1) / 2 };
  // a few small tables by the court bays for the tea
  for (let k = 0; k < 3; k++) { const u = 3.4 + k * 2.6, q = 2.6; if (u > C.uC[1] - 1) break; C.prop('table', u, 0, q, 0, { w: 0.6, d: 0.6, h: 0.72, wood: '#c8a46a', round: true }); for (const du of [-0.5, 0.5]) { C.prop('lovage.gh-cane', u + du, 0, q, du < 0 ? Math.PI / 2 : -Math.PI / 2, { cane: '#c8a46a', cushion: LV.celadon }); R.seats.push({ u: u + du, q, a: du < 0 ? Math.PI / 2 : -Math.PI / 2 }); } }
  // the subscribers' board: a brass plate 2.4 m by 1.6 on the far end wall, twenty households engraved
  const fw = W - T, bq = D / 2;
  g.mat('wood', '#5a4632'); C.box(fw - 0.03, 0.85, bq - 1.3, fw, 2.55, bq + 1.3); s.flush({ tier: 's' });
  g.mat('paint', high ? '#e8cc78' : '#d8b860', { rough: -0.35, emissive: 0.08 }); C.box(fw - 0.05, 0.9, bq - 1.2, fw - 0.03, 2.5, bq + 1.2); s.flush({ tier: 's' });
  for (const sg of [-1, 1]) { g.mat('cast', LV.brass, { rough: -0.3 }); C.lathe(fw - 0.5, bq + sg * 1.9, [[0, 0], [0.26, 0], [0.32, 0.45], [0.28, 0.47]], { segs: 14 }); s.flush({ tier: 'd' }); C.prop('lovage.gh-bay', fw - 0.5, 0.45, bq + sg * 1.9, 0, { h: 1.6, seed: sg > 0 ? 1 : 2 }); C.solid(fw - 0.82, 0, bq + sg * 1.9 - 0.32, fw - 0.18, 0.47, bq + sg * 1.9 + 0.32); }
  scrawl(C, 'u', fw, bq - 1.05, bq - 0.08, 2.1, 0.052, -1, 10, { salt: 610, lh: 0.11, ink: '#3a2a12' });
  scrawl(C, 'u', fw, bq + 0.08, bq + 1.05, 2.1, 0.052, -1, 10, { salt: 611, lh: 0.11, ink: '#3a2a12' });
  R.subs = []; for (let k = 0; k < 20; k++) R.subs.push('the ' + C.family(700 + k * 3) + ' household');
  C.sign({ kind: 'plate', title: 'SUBSCRIBERS THIS YEAR', lines: ['20 households · 4.8 kays a day each', 'In place of 20 gardens behind doors'] }, fw - 0.06, 2.32, bq, [-1, 0], { w: 1.8, h: 0.34 });
  C.light({ at: [W - 1.6, 3.0, bq], type: 'spot', dir: [1, -0.8, 0], cone: [70, 45], color: warm(3400), power: 10, range: 5, lamp: true });
  await tick();
}

// People, things to use, sound, the zone.
function life(R) {
  const { C, lit, open, q0, q1 } = R, { W, D, info, r } = C, qc = (q0 + q1) / 2, sun = C.hr >= 14.5 && C.hr < 17.5;
  let n = 0;
  if (open) {
    for (const x of R.seats) if (r.chance(sun ? 0.55 : 0.35)) { C.spot('sit', x.u, 0.46, x.q, x.a, { tags: ['elders', 'garden'] }); n++; }
    C.spot('counter', R.tea.u - 0.35, 0, R.tea.q, -Math.PI / 2, { tags: ['serve', 'tea'] });
    if (lit && R.toms.length) { const t = R.toms[(C.salt + 2) % R.toms.length]; C.spot('work', t[0], 0, t[1] < qc ? q0 - 0.55 : q1 + 0.55, t[1] < qc ? 0 : Math.PI, { tags: ['mend', 'garden'] }); }
    const tc = R.toms[(C.salt + 5) % Math.max(1, R.toms.length)];
    if (tc && C.hr >= 9 && C.hr < 19) { C.spot('play', tc[0] + 0.6, 0, tc[1] < qc ? q0 - 0.6 : q1 + 0.6, tc[1] < qc ? 0 : Math.PI, { tags: ['kids'] }); C.spot('stand', tc[0] + 1.3, 0, tc[1] < qc ? q0 - 0.9 : q1 + 0.9, tc[1] < qc ? 0.3 : Math.PI - 0.3, { tags: ['elders', 'chat'] }); }
    for (let k = 0; k < 3; k++) C.spot('stand', 6 + k * 9 + r.f(0, 4), 0, k % 2 ? q1 + 1.5 : q0 - 1.5, Math.PI / 2, { tags: ['garden', 'browse'] });
  }
  walkways(C, R.bays, 1.6, q1 + 1.7, W - 1.6);
  C.path([[1.6, q0 - 1.7], [W - 1.6, q0 - 1.7]], { width: 1.1 });

  // the board
  C.interact({ u: W - 1.4, q: D / 2, y: 1.6, radius: 2.0, prompt: 'Read the subscribers\' board', onUse: (gm) => say(gm, 'The subscribers\' board', [GARDEN.board[0], 'Engraved under it: ' + R.subs.slice(0, 5).join(', ') + ', and fifteen more. One name has been polished brighter than the others. ' + C.pick(801, ['Nobody says why.', 'It is the gardener\'s mother.', 'They paid two years ahead.', 'They moved down and kept paying.'])]) });
  // smell a lemon leaf
  const lu = R.lemons.length ? R.lemons[(C.salt + 1) % R.lemons.length] : R.beds[0][0] + 3;
  C.interact({ u: lu, q: q0 - 0.4, y: 1.2, radius: 1.5, prompt: 'Smell a lemon leaf', onUse: (gm) => { custom(gm, 'The lemon draw'); return say(gm, 'A lemon tree', [lit ? C.pick(803 + Math.floor((gm.time || 0) / 13), GARDEN.leaf) : GARDEN.dark[0]]); } });
  // ask the gardener
  const gname = C.person(811);
  C.interact({ u: lu + 3.4, q: q1 + 0.6, y: 1.3, radius: 1.6, kind: 'talk', prompt: open ? 'Ask the gardener' : 'Look at the bed', onUse: (gm) => {
    if (!open) return say(gm, 'The bed', ['Dark but for the walk lamps. The tomatoes are still there. Somebody has counted them on a card left on the coping.']);
    const k = gm.flags['lovage.gardener:' + info.key] || 0; gm.flags['lovage.gardener:' + info.key] = k + 1;
    return say(gm, gname, k === 0 ? [gname.split(' ')[0] + '. I keep it for the twenty. Mind the canes.', GARDEN.gardener[0]] : [GARDEN.gardener[k % GARDEN.gardener.length]]);
  } });
  // tea
  C.interact({ u: R.tea.u + 0.3, q: R.tea.q, y: 1.2, radius: 1.8, prompt: open ? 'A lidded tea (0.15 kWh)' : 'Look at the tea counter', onUse: async (gm) => {
    if (!open) return say(gm, 'The tea counter', ['Cups upside down on a cloth, the urn cold. A card: TEA FROM SEVEN. THE LEMONS ARE COUNTED.']);
    if (gm.wallet && !gm.wallet.spend(0.15, 'Tea, the Garden Hall')) return say(gm, 'The tea keeper', ['Not today? Then sit, and have the smell of it. That is free.']);
    sfx(gm, 'cup', { vol: 0.4 }); custom(gm, 'Lids');
    return say(gm, 'The tea keeper', [C.pick(821 + Math.floor((gm.time || 0) / 7), GARDEN.tea)]);
  } });
  // sit in a cane chair; count the tomatoes; the child
  const sat = R.seats[(C.salt + 3) % R.seats.length];
  if (sat) C.interact({ u: sat.u, q: sat.q + (sat.a ? -0.5 : 0.5), y: 0.9, radius: 1.4, prompt: 'Sit in a cane chair', onUse: (gm) => { const c = C.xz(sat.u, sat.q); if (gm.player && gm.player.sit) gm.player.sit({ x: c[0], y: 0.46, z: c[1], yaw: C.yawOf(sat.a) }); return say(gm, 'A cane chair', [C.pick(831 + Math.floor((gm.time || 0) / 9), GARDEN.sit)].concat(C.hr >= 15 && C.hr < 17 ? [GARDEN.rehearse] : [])); } });
  if (R.toms.length) { const t = R.toms[(C.salt + 5) % R.toms.length]; C.interact({ u: t[0], q: t[1] < qc ? q0 - 0.5 : q1 + 0.5, y: 1.0, radius: 1.5, prompt: 'Count the tomatoes', onUse: (gm) => say(gm, 'The tomatoes', [C.pick(841 + Math.floor((gm.time || 0) / 11), GARDEN.count)].concat(C.hr >= 9 && C.hr < 19 ? [GARDEN.child[0]] : [])) }); }
  // sound and the zone
  C.loop('murmur', W * 0.4, 1.2, D / 2, { vol: open ? 0.07 : 0.02, radius: 18, param: 0.2 });
  if (C.hr >= 15 && C.hr < 17) C.loop('choir', W - 4, 1.6, D / 2, { vol: 0.12, radius: 20 });
  zone(C, { place: 'lovage-gardenhall', sub: lit ? 'the bed at overcast light · by subscription' : 'the bed dark · the walks lit', ambience: 'quiet', reverb: 'room', env: { exposure: 1.0, autoKey: 0.17, warmth: 0.2, bloom: 0.06 } });
  return n;
}

registerLot('centre.gardenhall', async (s, lot, plan, game, tick) => {
  const R = await buildGarden(s, lot, plan, game, tick);
  await bed(R); R.M.part('bed'); await walks(R); R.M.part('walks'); await ends(R); R.M.part('ends');
  const n = life(R);
  R.M.done(R.kind + ' bed, ' + R.beds.map((b) => (b[1] - b[0]).toFixed(1)).join('+') + ' m x ' + (R.q1 - R.q0).toFixed(1) + ', ' + R.seats.length + ' chairs, ' + n + ' taken, ' + (R.lit ? 'lit' : 'dark'));
});

export const place = { id: 'lovage-centre-garden', name: 'Lovage: the Garden Hall', order: 3, always: true, build() {} };

