// Lovage's centre.lotroom: the Lot Room (content/drums/lovage.md, section 5), the centre of every Lot Streets block.
// The block's own small sale, run by retired clerks: a low rostrum at the far end with a chalk-slate board 8 m long
// behind it, four rows of benches facing it, a clerks' table to one side; nearer the court the viewing floor of
// ticketed lots on plinths, a coat rail of clerks' green, a tea urn for the queue and the retired clerks' corner.
// The court side is open, and over it, on the first terrace rail one deck up, hangs the bid slot: sealed bids are
// wooden balls dropped into a basket on the court floor, a hand anti of plumb (0.21 to 0.25 m by deck).
// Hours: viewing 10:00 to 18:30, the sale 18:30 to 21:00 (benches full, the caller, the gong), the gone prices till
// 23:00, shut till ten.
import { registerLot } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { defineProp } from '../../world/props.js';
import { shadeHex } from '../../core/util.js';
import { centre, shell, piece, papers, scrawl, zone, walkways, meter, say, note, custom, sfx, persist, n0, LV, LIDS, T, FH, CH } from './lots_centre_kit.js';
import { LOTS, LOT_PRICE, GONE, CALLER, BALL, BALL_PLATE, SHUT_LR, VIEWING, LOTROOM_NOTES, RETIRED } from './lots_centre_words.js';

// A clerks' bench: a plank seat and a back rail on cast legs, felt on the seat. p: { w, felt, wood }
defineProp('lovage.lr-bench', (g, p) => {
  const w = p.w || 2.0; g.mat('wood', p.wood || '#6E5034', { rough: -0.1 });
  g.box(-w / 2, 0.42, -0.2, w / 2, 0.46, 0.2); g.box(-w / 2, 0.62, -0.25, w / 2, 0.86, -0.21);
  g.mat('cast', '#2a2e30'); for (const x of [-w / 2 + 0.12, w / 2 - 0.16]) { g.box(x, 0, -0.18, x + 0.04, 0.42, 0.16); g.box(x, 0.42, -0.25, x + 0.04, 0.86, -0.21); }
  g.mat('weave', p.felt || LV.green); g.box(-w / 2 + 0.02, 0.46, -0.18, w / 2 - 0.02, 0.475, 0.18);
  return { solid: [[-w / 2, 0, -0.25, w / 2, 0.86, 0.2]] };
});
// A clerks' armchair, worn green leather on brass feet. p: { leather }
defineProp('lovage.lr-armchair', (g, p) => {
  g.mat('leather', p.leather || '#3f5a3a', { rough: -0.1 });
  g.box(-0.36, 0.1, -0.34, 0.36, 0.44, 0.34, { bevel: 0.05 }); g.box(-0.36, 0.44, -0.36, 0.36, 0.95, -0.2, { bevel: 0.05 });
  for (const x of [-0.36, 0.24]) g.box(x, 0.44, -0.3, x + 0.12, 0.66, 0.34, { bevel: 0.04 });
  g.mat('cast', LV.brass, { rough: -0.3 }); for (const x of [-0.3, 0.3]) for (const z of [-0.28, 0.28]) g.cyl(x, 0, z, 0.03, 0.1, { segs: 6 });
  return { solid: [[-0.36, 0, -0.36, 0.36, 0.66, 0.34]] };
});
// A coat on a hook: clerks' green, a little chalk on the cuff. p: { cloth }
defineProp('lovage.lr-coat', (g, p) => {
  g.mat('weave', p.cloth || '#3f5a3a'); g.box(-0.2, -1.05, -0.06, 0.2, -0.12, 0.08, { bevel: 0.04 }); g.box(-0.24, -0.4, -0.05, -0.18, -0.12, 0.07); g.box(0.18, -0.4, -0.05, 0.24, -0.12, 0.07);
  g.mat('plain', '#ece8dc'); g.box(-0.25, -0.98, -0.04, -0.17, -0.94, 0.06);
  return { cast: false };
});

// what the hour holds
function phase(h) { return h >= 18.5 && h < 21 ? 'sale' : h >= 21 && h < 23 ? 'after' : h >= 10 && h < 18.5 ? 'viewing' : 'shut'; }
const BALLS = ['#C9A24A', '#D9502E', '#4F6B3F', '#2F3A3D', '#E8C35A', '#9DBFA6', '#6E5034', '#F6F2E6'];

// a frame offset (dx, dz) as (du, dq) in the lot's own axes
function frameToLocal(C, u, q, dx, dz) {
  const o = C.xz(u, q), a = C.xz(u + 1, q), b = C.xz(u, q + 1);
  const ax = a[0] - o[0], az = a[1] - o[1], bx = b[0] - o[0], bz = b[1] - o[1], det = ax * bz - bx * az;
  return [(dx * bz - bx * dz) / det, (ax * dz - dx * az) / det];
}

async function buildLotRoom(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info, r } = C;
  const M = meter(C, 'centre.lotroom', tick0), tick = M.tick;
  const ph = phase(C.hr), open = ph !== 'shut', felt = '#2f4a34';
  const { bays } = await shell(C, { floor: ['planks', '#8a6a48'], border: '#5a4632', ceil: ['plaster', '#efe9da'], wall: { mat: 'plaster', tint: '#e8e0c8' }, dado: { h: 1.2, mat: 'panel', tint: '#3a4a3c' }, band: LV.gilt, post: LV.slate,
    fascia: { text: 'THE LOT ROOM', sub: ph === 'sale' ? 'the sale is on · sealed bids by the rail' : 'viewing from ten · the sale at half six', palette: [LV.slate, LV.gilt, LV.ivory] }, courtLight: 1.6, fill: open ? 0.15 : 0.08 }, tick);
  M.part('shell');
  const R = { C, M, tick, ph, open, bays, felt, uB: W - 0.4, rows: [], lots: [] };
  // the night's lots, by seed: one from each kind, deck numbers near the block's
  const d1 = info.d0 + (C.salt % 6), d2 = info.d1 || info.d0 + 3;
  for (let k = 0; k < 4; k++) R.lots.push({ name: C.F(C.pick(400 + k, LOTS[k]), { d1, d2 }), price: C.pick(410 + k, LOT_PRICE), gone: C.F(C.pick(420 + k, GONE), { d2 }) });
  R.ball = BALLS[(C.salt * 3) % BALLS.length];
  R.caller = C.person(431); R.chalker = C.given(437);
  return R;
}

// The far end: the low rostrum, the 8 m slate board, the clerks' table, the gong.
async function rostrum(R) {
  const { C, tick, ph } = R, { g, s, W, D } = C, fw = W - T, q0 = (D - 8) / 2, q1 = q0 + 8;
  // the rostrum: 0.3 m high, 2.6 m deep, the width of the board, a brass nosing
  g.mat('planks', '#6E5034'); C.box(W - 3.0, 0, q0 - 0.2, fw, 0.3, q1 + 0.2); s.flush({ tier: 's', cast: true }); C.solid(W - 3.0, 0, q0 - 0.2, fw, 0.3, q1 + 0.2, { surf: 'wood' });
  g.mat('cast', LV.brass, { rough: -0.25 }); C.box(W - 3.03, 0.27, q0 - 0.2, W - 2.99, 0.31, q1 + 0.2); s.flush({ tier: 'd' });
  // the board: slate in a gilt-edged frame, written up by the hour
  g.mat('wood', '#5a4632'); C.box(fw - 0.04, 0.82, q0 - 0.1, fw, 3.0, q1 + 0.1); s.flush({ tier: 's' });
  g.mat('slate', LV.slate, { rough: 0.2 }); C.box(fw - 0.06, 0.9, q0, fw - 0.04, 2.92, q1); s.flush({ tier: 's' });
  g.mat('cast', LV.gilt, { rough: -0.3 }); C.box(fw - 0.07, 2.92, q0, fw - 0.04, 2.95, q1); C.box(fw - 0.07, 0.87, q0, fw - 0.04, 0.9, q1); s.flush({ tier: 'd' });
  if (ph !== 'shut') for (let k = 0; k < 4; k++) {
    const qa = q0 + 0.3 + k * 1.95;
    scrawl(C, 'u', fw, qa, qa + 1.7, 2.35, 0.065, -1, ph === 'viewing' ? 5 : 6, { salt: 500 + k, lh: 0.2, glow: 0.35 });
    if (ph !== 'viewing') { g.mat('plain', '#E8C35A', { emissive: 0.3 }); C.box(fw - 0.07, 1.05, qa, fw - 0.068, 1.09, qa + 1.2); s.flush({ tier: 'd' }); }
  }
  C.sign({ kind: 'chalk', title: ph === 'shut' ? 'VIEWING FROM TEN' : ph === 'after' ? 'GONE TONIGHT' : 'TONIGHT\'S LOTS', lines: R.lots.map((l, k) => 'Lot ' + (k + 1) + ': ' + l.name.slice(0, 30)) }, fw - 0.07, 2.6, q0 + 1.6, [-1, 0], { w: 2.4, h: 0.62 });
  // the lectern and the saucer gong on its frame
  const uq = D / 2;
  g.mat('wood', '#5a4632'); C.box(W - 2.2, 0.3, uq - 0.35, W - 1.7, 1.38, uq + 0.35); g.mat('weave', R.felt); C.box(W - 2.24, 1.32, uq - 0.37, W - 1.66, 1.4, uq + 0.37); s.flush({ tier: 's', cast: true }); C.solid(W - 2.2, 0.3, uq - 0.35, W - 1.7, 1.4, uq + 0.35);
  g.mat('cast', LV.brass, { rough: -0.3 }); C.tube([[W - 2.0, 0.3, uq + 1.0], [W - 2.0, 1.5, uq + 1.0], [W - 2.0, 1.5, uq + 1.6], [W - 2.0, 0.3, uq + 1.6]], 0.015, { segs: 5 });
  const alongX = Math.abs(C.xz(1, 0)[0] - C.xz(0, 0)[0]) > 0.5;
  R.gong = piece(C, W - 2.0, 1.5, uq + 1.3, (G) => { G.mat('cast', LV.brass, { rough: -0.4 }); G.ball(0, -0.2, 0, alongX ? 0.02 : 0.16, 0.16, alongX ? 0.16 : 0.02, { segs: 16, rings: 8 }); G.mat('cast', '#2a2e30'); G.box(-0.005, -0.06, -0.005, 0.005, 0, 0.005); }, { radius: 0.4 });
  s.flush({ tier: 'd' });
  // the clerks' table to the back side of the rostrum, a ledger and a ball tray
  const cu = W - 5.2, cq = D - 1.6;
  C.prop('table', cu, 0, cq, 0, { w: 2.2, d: 0.8, wood: '#6E5034' });
  for (const du of [-0.6, 0.6]) C.prop('lovage.ctr-chair', cu + du, 0, cq + 0.65, Math.PI, { frame: LV.ink, seat: '#3f5a3a' }, { noCollide: true });
  g.mat('paper', '#efe6cc'); C.box(cu - 0.5, 0.74, cq - 0.2, cu + 0.1, 0.78, cq + 0.15); g.mat('leather', '#5a2a22'); C.box(cu - 0.52, 0.74, cq - 0.22, cu - 0.48, 0.785, cq + 0.17); s.flush({ tier: 'd' });
  g.mat('wood', '#8a6a48'); C.box(cu + 0.3, 0.74, cq - 0.18, cu + 0.85, 0.8, cq + 0.18); s.flush({ tier: 'd' });
  g.mat('wood', R.ball, { rough: -0.2 }); for (let k = 0; k < 9; k++) C.ball(cu + 0.38 + (k % 3) * 0.16, 0.825, cq - 0.1 + Math.floor(k / 3) * 0.1, 0.035, 0.035, 0.035, { segs: 8, rings: 5 }); s.flush({ tier: 'd' });
  // light: the board lit hard from above, the rostrum warm
  C.light({ at: [W - 1.0, 3.1, D / 2], type: 'spot', dir: [1, -0.9, 0], cone: [85, 60], color: warm(3600), power: ph === 'shut' ? 2 : 26, range: 6, lamp: true });
  C.light({ at: [W - 2.6, 2.9, q0], to: [W - 2.6, 2.9, q1], type: 'tube', color: warm(3200), power: ph === 'sale' ? 2.6 : 1.2, range: 4.5, radius: 0.3, lamp: true });
  R.cq = cq; R.cu = cu; R.uq = uq; R.q0 = q0; R.q1 = q1;
  await tick();
}

// Four rows of benches facing the rostrum, an aisle down the middle, felt panels on the walls round them.
async function benches(R) {
  const { C, tick, ph } = R, { g, s, W, D } = C, aq = D / 2, bw = (D - 2.6 - 1.4) / 2;
  for (let i = 0; i < 4; i++) {
    const u = W - 6.4 - i * 1.25;
    for (const side of [0, 1]) {
      const qa = side ? aq + 0.7 : 1.3, qm = qa + bw / 2;
      C.prop('lovage.lr-bench', u, 0, qm, Math.PI / 2, { w: +bw.toFixed(2), felt: R.felt });
      for (let q = qa + 0.35; q < qa + bw - 0.2; q += 0.62) R.rows.push({ u: u + 0.02, q, a: Math.PI / 2 });
    }
  }
  // felt panels with brass studs along both walls by the benches and the rostrum
  const u0 = W - 12.2, u1 = W - 0.5;
  for (const [qw, sg] of [[T, 1], [D - T, -1]]) {
    if (sg > 0 && u0 < C.uC[1]) continue;
    for (let u = u0; u + 1.6 <= u1; u += 1.8) {
      g.mat('weave', R.felt); C.box(u, 0.35, qw, u + 1.6, 2.55, qw + sg * 0.05);
      g.mat('cast', LV.brass, { rough: -0.3 }); for (const y of [0.4, 1.45, 2.5]) for (const du of [0.05, 0.8, 1.55]) C.box(u + du - 0.015, y - 0.015, qw, u + du + 0.015, y + 0.015, qw + sg * 0.06);
    }
  }
  s.flush({ tier: 'd' });
  C.light({ at: [W - 10.5, 2.9, 2.5], to: [W - 10.5, 2.9, D - 2.5], type: 'tube', color: warm(3000), power: ph === 'sale' ? 2.2 : ph === 'shut' ? 0.3 : 1.2, range: 5, radius: 0.4, lamp: true });
  await tick();
}

// Nearer the court: the viewing floor (the night's lots on plinths, ticketed), the coat rail, the tea urn for the
// queue, the retired clerks' corner, and the noticeboard by the door.
async function floor(R) {
  const { C, tick, ph } = R, { g, s, W, D, r } = C, ua = 8.4, ub = W - 13.2, qm = D / 2 + 0.6;
  const n = Math.max(4, Math.min(8, Math.floor((ub - ua) / 3.2))), step = (ub - ua) / n;
  R.plinths = [];
  for (let k = 0; k < n; k++) {
    const u = ua + step * (k + 0.5), q = qm + (k % 2 ? 1.6 : -1.6);
    g.mat('paint', k % 2 ? '#3a4a3c' : LV.slate); C.box(u - 0.6, 0, q - 0.6, u + 0.6, 0.45, q + 0.6, { bevel: 0.02 }); g.mat('cast', LV.brass, { rough: -0.3 }); C.box(u - 0.62, 0.43, q - 0.62, u + 0.62, 0.46, q + 0.62);
    s.flush({ tier: 's', cast: true }); C.solid(u - 0.6, 0, q - 0.6, u + 0.6, 0.46, q + 0.6);
    const kind = k < 4 ? k : 2 + (k % 2);
    if (kind === 2) {
      const obj = (C.salt + k) % 4;
      if (obj === 0) C.prop('chair', u, 0.46, q, r.f(-0.4, 0.4), { wood: '#5a3a24', back: 'slat' }, { noSpots: true, noCollide: true });
      else if (obj === 1) { g.mat('paint', LV.green, { rough: -0.2 }); C.box(u - 0.45, 0.46, q - 0.22, u + 0.45, 1.3, q + 0.22, { bevel: 0.02 }); g.mat('cast', LV.brass); C.box(u - 0.2, 1.0, q - 0.235, u + 0.2, 1.03, q - 0.22); s.flush({ tier: 'd', cast: true }); }
      else if (obj === 2) { g.mat('wood', '#6E5034'); C.box(u - 0.14, 0.46, q - 0.1, u + 0.14, 1.36, q + 0.1, { bevel: 0.015 }); g.mat('glaze', LV.ivory); C.cyl(u, 1.12, q, 0.1, 0.012, { segs: 12 }); s.flush({ tier: 'd' }); }
      else for (let j = 0; j < 6; j++) C.prop('cup', u - 0.3 + (j % 3) * 0.3, 0.46, q - 0.15 + Math.floor(j / 3) * 0.3, j, { glaze: LV.ivory, lid: LIDS[(j + C.salt) % LIDS.length] }, { noCollide: true });
    } else {
      // an easel with a drawing: a floor plan for a room, a map of the Hollow for a plot, a lamp's hours for the light
      g.mat('wood', '#8a6a48'); C.tube([[u - 0.3, 0.46, q + 0.2], [u, 1.75, q - 0.05]], 0.015, { segs: 4 }); C.tube([[u + 0.3, 0.46, q + 0.2], [u, 1.75, q - 0.05]], 0.015, { segs: 4 }); C.tube([[u, 0.46, q - 0.35], [u, 1.75, q - 0.05]], 0.015, { segs: 4 });
      g.mat('paper', kind === 3 ? '#cfe0c0' : kind === 1 ? '#f4e0a0' : '#efe6cc'); C.box(u - 0.36, 0.95, q + 0.06, u + 0.36, 1.55, q + 0.08); s.flush({ tier: 'd' });
      g.mat('plain', kind === 3 ? '#4F6B3F' : '#2F3A3D'); C.box(u - 0.26, 1.05, q + 0.081, u + 0.1, 1.08, q + 0.083); C.box(u - 0.26, 1.05, q + 0.081, u - 0.23, 1.42, q + 0.083); C.box(u - 0.26, 1.39, q + 0.081, u + 0.24, 1.42, q + 0.083); s.flush({ tier: 'd' });
    }
    g.mat('paper', '#f6f0d8'); C.box(u + 0.3, 0.46, q - 0.58, u + 0.55, 0.47, q - 0.42); s.flush({ tier: 'd' });
    R.plinths.push({ u, q, k: Math.min(k, 3) });
  }
  C.light({ at: [ua, 2.9, qm], to: [ub, 2.9, qm], type: 'tube', color: warm(3400), power: ph === 'viewing' ? 2.4 : ph === 'shut' ? 0.3 : 1.2, range: 5, radius: 0.4, lamp: true });
  // the coat rail along the back wall near the court end: clerks' green, chalk on the cuffs
  const cu0 = 2.0, qb = D - T - 0.35;
  g.mat('cast', LV.brass, { rough: -0.3 }); C.tube([[cu0, 1.75, qb], [cu0 + 3.2, 1.75, qb]], 0.015, { segs: 5 }); for (const u of [cu0, cu0 + 3.2]) C.box(u - 0.02, 1.7, qb, u + 0.02, 1.8, D - T); s.flush({ tier: 'd' });
  for (let k = 0; k < 7; k++) if ((k + C.salt) % 5 !== 0) C.prop('lovage.lr-coat', cu0 + 0.3 + k * 0.42, 1.75, qb, 0, { cloth: k % 3 === 2 ? '#2f4a34' : '#3f5a3a' }, { noCollide: true });
  // the tea urn on a side table for the queue, lidded cups
  const tu = 6.6;
  C.prop('table', tu, 0, D - 0.85, 0, { w: 1.6, d: 0.6, wood: '#6E5034' });
  g.mat('cast', LV.brass, { rough: -0.35 }); C.lathe(tu - 0.3, D - 0.85, [[0, 0.74], [0.16, 0.74], [0.17, 0.78], [0.18, 1.1], [0.14, 1.18], [0.05, 1.22], [0, 1.24]], { segs: 14 }); s.flush({ tier: 'd' });
  for (let k = 0; k < 6; k++) C.prop('cup', tu + 0.1 + (k % 3) * 0.18, 0.74, D - 0.95 + Math.floor(k / 3) * 0.18, k, { glaze: LV.ivory, lid: LIDS[(k * 2 + C.salt) % LIDS.length] }, { noCollide: true });
  // the retired clerks' corner by the court end wall: three armchairs round a low table, a chessboard
  const ru = 1.4, rq = D - 3.4;
  C.prop('table', ru + 0.6, 0, rq, 0, { w: 0.7, d: 0.7, h: 0.48, wood: '#5a4632', round: true });
  const arm = [[ru, rq - 0.9, 0], [ru, rq + 0.9, Math.PI], [ru + 1.5, rq, -Math.PI / 2]];
  for (const a of arm) C.prop('lovage.lr-armchair', a[0], 0, a[1], a[2], { leather: ['#3f5a3a', '#5a3a2a', '#4a4a3a'][arm.indexOf(a)] });
  R.armchairs = arm;
  // the noticeboard on the court end wall
  papers(C, 'u', T, 4.5, D - 5.0, 0.9, 2.3, 1, { ground: '#8a7a5a', frame: LV.slate, salt: 41 });
  R.noteU = 1.2; R.noteQ = (4.5 + D - 5.0) / 2;
  R.notes = [C.pick(451, LOTROOM_NOTES), C.pick(453, LOTROOM_NOTES.slice().reverse())];
  C.sign({ kind: 'notice', title: 'The Lot Room', lines: [R.notes[0].slice(0, 40)] }, T + 0.03, 2.05, R.noteQ, [1, 0], { w: 0.7, h: 0.45 });
  C.light({ at: [3.0, 2.8, D - 1.4], color: warm(2900), power: 2.2, range: 5.5, lamp: true });
  await tick();
}

// Things from houses that have gone: shelves of ticketed goods along the back wall, furniture lots along the front,
// green enamel shades hung low over the plinths, felt down the walls, the standing rail behind the benches.
async function goods(R) {
  const { C, tick, ph } = R, { g, s, W, D, r } = C, ua = 8.4, ub = W - 13.2, qb = D - T;
  // shelving units on the back wall (clear of the urn and the coats), a ticket on each shelf
  const units = [];
  for (let u = Math.max(ua, 9.2); u + 1.6 < ub; u += 2.2) units.push(u);
  for (const u of units) {
    C.prop('shelving', u + 0.8, 0, qb - 0.22, Math.PI, { w: 1.6, h: 2.0, d: 0.4, shelves: 4, wood: '#5a4632', back: true });
    for (let j = 0; j < 4; j++) {
      const y = 0.08 + j * 0.5, kind = (j + Math.round(u) + C.salt) % 4;
      if (kind === 0) for (let k = 0; k < 4; k++) C.prop('crock', u + 0.25 + k * 0.38, y, qb - 0.24, 0, { glaze: ['#efe9d8', '#c8a060', LV.green, '#9DBFA6'][(k + j) % 4], h: 0.22, r: 0.08 }, { noCollide: true });
      else if (kind === 1) { g.mat('paper', ['#7a3a2a', '#3d5a7a', '#4F6B3F', '#8a6a48', '#2F3A3D'][j % 5]); for (let k = 0; k < 9; k++) C.box(u + 0.1 + k * 0.15, y, qb - 0.36, u + 0.22 + k * 0.15, y + 0.24 + (k % 3) * 0.03, qb - 0.14); s.flush({ tier: 'd' }); }
      else if (kind === 2) for (let k = 0; k < 3; k++) C.prop('cup', u + 0.3 + k * 0.5, y, qb - 0.24, k, { glaze: LV.ivory, lid: LIDS[(k + j + C.salt) % LIDS.length] }, { noCollide: true });
      else { g.mat('cast', LV.brass, { rough: -0.3 }); C.lathe(u + 0.5, qb - 0.24, [[0, y], [0.08, y], [0.03, y + 0.05], [0.025, y + 0.32], [0.12, y + 0.36], [0.06, y + 0.44], [0, y + 0.45]], { segs: 10 }); C.lathe(u + 1.1, qb - 0.24, [[0, y], [0.1, y], [0.12, y + 0.08], [0.06, y + 0.22], [0, y + 0.23]], { segs: 10 }); s.flush({ tier: 'd' }); }
      g.mat('paper', '#f6f0d8'); C.box(u + 1.2, y + 0.02, qb - 0.43, u + 1.42, y + 0.1, qb - 0.425); s.flush({ tier: 'd' });
    }
  }
  // furniture lots on the front side past the court bays: a wardrobe, rolled rugs, a standard lamp, a cot, each ticketed
  const fa = Math.max(ua, C.uC[1] + 1.0);
  for (let u = fa + 0.6, k = 0; u + 1.4 < ub; u += r.f(2.6, 3.6), k++) {
    const kind = (k + C.salt) % 4, q = T + 0.55;
    if (kind === 0) { g.mat('wood', ['#6E5034', '#5a4632', '#8a6a48'][k % 3]); C.box(u, 0, q - 0.3, u + 1.1, 1.9, q + 0.3, { bevel: 0.02 }); g.mat('cast', LV.brass); C.box(u + 0.53, 0.9, q + 0.3, u + 0.57, 1.1, q + 0.32); s.flush({ tier: 's', cast: true }); C.solid(u, 0, q - 0.3, u + 1.1, 1.9, q + 0.3); }
    else if (kind === 1) { const cols = [LV.vermilion, LV.cobalt || '#3d5a7a', LV.green, '#c8a060']; for (let j = 0; j < 3; j++) { g.mat('weave', cols[(j + k) % 4]); C.tube([[u, 0.12 + j * 0.2, q - 0.1 + (j % 2) * 0.1], [u + 1.5, 0.12 + j * 0.2, q - 0.1 + (j % 2) * 0.1]], 0.1, { segs: 8 }); } s.flush({ tier: 'd', cast: true }); C.solid(u, 0, q - 0.25, u + 1.5, 0.6, q + 0.25); }
    else if (kind === 2) { g.mat('cast', LV.brass, { rough: -0.3 }); C.cyl(u + 0.4, 0, q, 0.16, 0.03, { segs: 10 }); C.cyl(u + 0.4, 0, q, 0.018, 1.55, { segs: 6 }); g.mat('weave', '#e8d8b0'); C.lathe(u + 0.4, q, [[0.24, 1.42], [0.16, 1.7], [0, 1.7]], { segs: 12, capBottom: false }); s.flush({ tier: 'd' }); }
    else { g.mat('paint', '#e8e0c8'); C.box(u, 0, q - 0.32, u + 1.2, 0.08, q + 0.32); for (let j = 0; j <= 10; j++) C.box(u + j * 0.115, 0.08, q - 0.32, u + j * 0.115 + 0.025, 0.85, q - 0.29); C.box(u, 0.82, q - 0.33, u + 1.2, 0.86, q + 0.33); s.flush({ tier: 'd', cast: true }); C.solid(u, 0, q - 0.33, u + 1.2, 0.86, q + 0.33); }
    g.mat('paper', '#f6f0d8'); C.box(u + 0.1, 0.9, q + 0.33, u + 0.35, 1.04, q + 0.335); s.flush({ tier: 'd' });
  }
  // green enamel shades low over the plinth line
  const qm = D / 2 + 0.6;
  g.mat('cast', '#2a2e30'); for (let u = ua + 1.6; u < ub; u += 3.2) C.box(u - 0.005, 2.1, qm - 0.005, u + 0.005, CH, qm + 0.005); s.flush({ tier: 'd' });
  g.mat('glaze', '#2f5a3a', { rough: -0.3 }); for (let u = ua + 1.6; u < ub; u += 3.2) C.lathe(u, qm, [[0.3, 1.9], [0.26, 1.96], [0.08, 2.08], [0.02, 2.1]], { segs: 14 }); s.flush({ tier: 'd' });
  g.mat('diffuser', '#fff0d0', { emissive: ph === 'shut' ? 0.2 : 3, lamp: true }); for (let u = ua + 1.6; u < ub; u += 3.2) C.lathe(u, qm, [[0.27, 1.905], [0, 1.95]], { segs: 12, capBottom: false }); s.flush({ tier: 'd' });
  // felt down the long walls from the court bays to the benches, a gilt line at the top
  for (const [qw, sg, from] of [[T, 1, C.uC[1] + 0.4], [qb, -1, 0.4]]) {
    g.mat('felt', R.felt); C.box(Math.max(from, 0.4), 1.2, qw, W - 12.4, 2.55, qw + sg * 0.03);
    g.mat('cast', LV.gilt, { rough: -0.3 }); C.box(Math.max(from, 0.4), 2.55, qw, W - 12.4, 2.58, qw + sg * 0.04);
  }
  s.flush({ tier: 's' });
  // the standing rail behind the benches, for the crowd three deep
  const su = W - 11.4;
  g.mat('cast', LV.brass, { rough: -0.3 }); C.tube([[su, 1.0, 1.0], [su, 1.0, D / 2 - 0.8]], 0.025, { segs: 6 }); C.tube([[su, 1.0, D / 2 + 0.8], [su, 1.0, D - 1.0]], 0.025, { segs: 6 });
  for (const q of [1.0, D / 2 - 0.8, D / 2 + 0.8, D - 1.0]) C.cyl(su, 0, q, 0.03, 1.0, { segs: 6 });
  s.flush({ tier: 'd' });
  R.standU = su - 0.5;
  C.light({ at: [ua, 2.9, D - 1.2], to: [ub, 2.9, D - 1.2], type: 'tube', color: warm(3100), power: ph === 'shut' ? 0.3 : 1.4, range: 4, radius: 0.3, lamp: true });
  await tick();
}

// The bid slot on the first terrace rail one deck up, and the basket on the court floor a hand anti of plumb.
async function slot(R) {
  const { C, tick } = R, { g, s, info } = C, mb = R.bays[Math.floor(R.bays.length / 2)];
  const us = mb.um + 1.4, qs = -1.72, ys = 4.95, h = ys, rr = 3000 * info.g, off = Math.pow(2 * h, 1.5) / (3 * Math.sqrt(rr));
  const d = frameToLocal(C, us, qs, -off, 0), ub = us + d[0], qb = qs + d[1];
  // the hopper: a brass funnel on a bracket over the rail, a chute below it
  g.mat('cast', LV.brass, { rough: -0.3 });
  C.lathe(us, qs, [[0.03, ys - 0.12], [0.04, ys], [0.16, ys + 0.18], [0.17, ys + 0.2]], { segs: 12, capBottom: false, capTop: false });
  C.box(us - 0.02, ys - 0.02, qs + 0.05, us + 0.02, ys + 0.02, qs + 0.32); C.box(us - 0.04, ys - 0.15, qs + 0.3, us + 0.04, ys + 0.15, qs + 0.34);
  s.flush({ tier: 'd' });
  C.sign({ kind: 'plate', title: 'SEALED BIDS', lines: ['one ball, one bid'] }, us, ys + 0.42, qs, [0, -1], { w: 0.42, h: 0.2 });
  // the basket: a woven drum on three feet, a brass plate saying where it stands and why
  g.mat('weave', LV.cane); C.lathe(ub, qb, [[0, 0.08], [0.24, 0.08], [0.28, 0.2], [0.3, 0.46], [0.27, 0.47]], { segs: 14, capTop: false }); s.flush({ tier: 'd', cast: true });
  g.mat('cast', '#2a2e30'); for (let k = 0; k < 3; k++) { const a = k * 2.1; C.box(ub + Math.cos(a) * 0.2 - 0.015, 0, qb + Math.sin(a) * 0.2 - 0.015, ub + Math.cos(a) * 0.2 + 0.015, 0.1, qb + Math.sin(a) * 0.2 + 0.015); } s.flush({ tier: 'd' });
  C.solid(ub - 0.3, 0, qb - 0.3, ub + 0.3, 0.47, qb + 0.3);
  const cm = Math.round(off * 100);
  R.plateLine = C.F(BALL_PLATE, { cm });
  g.mat('cast', LV.brass, { rough: -0.3 }); C.box(ub - 0.12, 0.25, qb - 0.305, ub + 0.12, 0.33, qb - 0.3); s.flush({ tier: 'd' });
  // balls already in, by seed; the player's from earlier days on top
  const gm = C.game, have = gm && gm.flags ? gm.flags['lovage.balls:' + info.key] || 0 : 0, nb = 3 + (C.salt % 9) + have;
  g.mat('wood', R.ball, { rough: -0.2 }); for (let k = 0; k < Math.min(nb, 24); k++) { const a = k * 2.4, rad = 0.05 + (k % 4) * 0.045; C.ball(ub + Math.cos(a) * rad, 0.12 + Math.floor(k / 8) * 0.06, qb + Math.sin(a) * rad, 0.035, 0.035, 0.035, { segs: 8, rings: 5 }); } s.flush({ tier: 'd' });
  // the ball the player gives, hidden until it falls
  R.drop = piece(C, us, ys, qs, (G) => { G.mat('wood', R.ball, { rough: -0.2 }); G.ball(0, 0, 0, 0.035, 0.035, 0.035, { segs: 10, rings: 6 }); }, { hidden: true, radius: 0.2, far: 80 });
  R.slot = { us, qs, ys, ub, qb, off, xs: C.xz(us, qs) };
  await tick();
}

// People, things to use, sound, the zone.
function life(R) {
  const { C, ph, open } = R, { s, W, D, info, r } = C, sl = R.slot;
  const share = ph === 'sale' ? 0.85 : ph === 'after' ? 0.3 : ph === 'viewing' ? 0.12 : 0;
  let n = 0;
  for (const x of R.rows) if (r.next() < share) { C.spot('sit', x.u, 0.46, x.q, x.a, { tags: ['lotroom', 'focus'] }); n++; }
  if (open) {
    C.spot(ph === 'sale' ? 'perform' : 'work', W - 2.5, 0.3, R.uq, -Math.PI / 2, { tags: ph === 'sale' ? ['focus', 'caller'] : ['notes', 'write'] });
    C.spot('work', W - 0.9, 0.3, R.q0 + 1.5 + (C.salt % 5), Math.PI / 2, { tags: ['chalk', 'write', 'notes'] });
    C.spot('sit', R.cu - 0.6, 0.46, R.cq + 0.65, Math.PI, { tags: ['write', 'notes', 'elders'] });
    for (const p of R.plinths) if (ph === 'viewing' ? r.chance(0.7) : r.chance(0.15)) C.spot('browse', p.u - 1.0, 0, p.q, Math.PI / 2, { tags: ['lotroom'] });
    C.spot('counter', 6.6, 0, D - 1.45, 0, { tags: ['serve', 'tea'] });
    if (C.hr >= 17.5 && C.hr < 18.5) for (let k = 0; k < 6; k++) C.spot('queue', 4 + k * 0.7, 0, 1.9, Math.PI / 2, { tags: ['queue', 'lotroom'] });
    // children by the basket and up at the rail
    C.spot('play', sl.ub + 0.7, 0, sl.qb - 0.3, -Math.PI / 2, { tags: ['kids'] });
    if (ph === 'sale' || ph === 'viewing') C.spot('play', sl.us - 0.5, 4.02, sl.qs + 0.5, Math.PI, { tags: ['kids'] });
  }
  if (ph === 'sale') for (let q = 1.4; q < D - 1.2; q += 0.75) if (Math.abs(q - D / 2) > 0.9 && r.chance(0.6)) C.spot('stand', R.standU - r.f(0, 1.2), 0, q, Math.PI / 2, { tags: ['lotroom', 'focus'] });
  for (const a of R.armchairs) if (C.hr >= 9 && C.hr < 23 && r.chance(0.75)) C.spot('sit', a[0], 0.44, a[1], a[2], { tags: ['elders', 'chat'] });
  walkways(C, R.bays, 1.4, D - 2.6, W - 13);
  C.path([[W - 13, D / 2], [W - 3.2, D / 2]], { width: 1.2 });

  // read the board
  C.interact({ u: W - 4.0, q: D / 2 - 1.4, y: 1.6, radius: 2.4, prompt: 'Read the board', onUse: (gm) => {
    if (ph === 'shut') return say(gm, 'The board', [C.pick(461, SHUT_LR)]);
    custom(gm, "The Clerks' Rule");
    const lines = R.lots.map((l, k) => 'Lot ' + (k + 1) + ': ' + l.name + ', ' + (ph === 'after' ? l.gone : l.price) + '.');
    return say(gm, ph === 'after' ? 'The board, after the sale' : 'The board', [lines.slice(0, 2).join(' '), lines.slice(2).join(' '), ph === 'sale' ? 'Sealed bids by the rail till the gong. Open bids from the floor.' : ph === 'viewing' ? 'Viewing till half six. The sale at half six. A clerk does not bid.' : 'Chalked under it all, very small: ' + C.pick(463, ['we said so', 'cheap', 'the chair went for too much', 'next week, the clock again'])]);
  } });
  // ask the caller (at the lectern in the sale, at the clerks' table otherwise)
  C.interact({ u: ph === 'sale' ? W - 3.0 : R.cu, q: ph === 'sale' ? R.uq - 0.8 : R.cq - 0.8, y: 1.4, radius: 1.6, kind: 'talk', prompt: open ? 'Ask ' + R.caller.split(' ')[0] + ', the caller' : 'Look at the clerks\' table', onUse: (gm) => {
    if (!open) return say(gm, 'The clerks\' table', ['A ledger shut on its strap, a tray of balls, a cloth over it all. A card: BACK AT TEN. THE BALLS ARE COUNTED.']);
    const k = gm.flags['lovage.caller:' + info.key] || 0; gm.flags['lovage.caller:' + info.key] = k + 1;
    custom(gm, "The Clerks' Rule");
    const line = k < 2 ? CALLER.ask[k] : CALLER.more[(k - 2 + C.salt) % CALLER.more.length];
    return say(gm, R.caller, k === 0 ? ['Retired clerk, Ring Seven. I call the Lot Room on Tuesdays and when somebody\'s ill.', line] : [line]);
  } });
  // give a child a ball for the slot: it falls five metres, a hand anti, into the basket
  let fall = null;
  s.every((dt) => {
    if (!fall) return;
    fall.t += dt; const k = Math.min(1, fall.t / fall.T), x = sl.xs[0] - sl.off * k * k * k, y = sl.ys - (sl.ys - 0.16) * k * k;
    R.drop.toXZ(x, y, sl.xs[1]);
    if (k >= 1) { fall = null; }
  });
  C.interact({ u: sl.ub, q: sl.qb - 0.5, y: 0.8, radius: 1.6, prompt: open ? 'Give a child a ball for the slot' : 'Look in the basket', onUse: async (gm) => {
    if (!open || !R.drop) return say(gm, 'The basket', [C.pick(465, ['Balls in the bottom, ' + ['gold', 'red', 'green', 'slate', 'yellow', 'celadon', 'brown', 'ivory'][BALLS.indexOf(R.ball)] + ', the block\'s colour. The plate says: ' + R.plateLine, 'Empty but for a few balls nobody came back for. ' + R.plateLine])]);
    R.drop.hide(false); R.drop.toXZ(sl.xs[0], sl.ys, sl.xs[1]);
    fall = { t: -0.6, T: Math.sqrt(2 * (sl.ys - 0.16) / (9.81 * info.g)) };
    const nb = (gm.flags['lovage.balls:' + info.key] || 0) + 1; gm.flags['lovage.balls:' + info.key] = nb; persist(gm);
    sfx(gm, 'clunk', { vol: 0.35 });
    await say(gm, 'The bid slot', ['A girl takes your ball up the terrace stair two at a time, leans over the rail and lets it go.', C.pick(467 + nb, BALL), R.plateLine]);
  } });
  // watch a lot fall (in the sale), or look at the lots (viewing)
  if (ph === 'sale') C.interact({ u: W - 9.0, q: D / 2 - 0.6, y: 1.0, radius: 2.0, prompt: 'Sit and watch a lot fall', onUse: async (gm) => {
    const k = (gm.flags['lovage.fall:' + info.key] || 0) % 4; gm.flags['lovage.fall:' + info.key] = k + 1;
    const l = R.lots[k];
    custom(gm, "The Clerks' Rule");
    await say(gm, R.caller, ['Lot ' + (k + 1) + '. ' + l.name + '. Who will start me.', 'Going once. Going twice.', 'The breath before gone. The whole room holds it with him.']);
    if (R.gong) { R.gong.to(W - 2.0, 1.48, R.uq + 1.32); setTimeout(() => R.gong && R.gong.to(W - 2.0, 1.5, R.uq + 1.3), 400); }
    sfx(gm, 'gong', { vol: 0.5 }); setTimeout(() => sfx(gm, 'applause', { vol: 0.35 }), 600);
    note(gm, 'Gone. ' + cap1(l.gone) + '.');
  } });
  for (const p of R.plinths.slice(0, 4)) C.interact({ u: p.u - 0.9, q: p.q, y: 1.0, radius: 1.2, prompt: 'Look at lot ' + (p.k + 1), onUse: (gm) => say(gm, 'Lot ' + (p.k + 1), [R.lots[p.k].name + ', ' + R.lots[p.k].price + '.', C.pick(471 + p.k, VIEWING.concat(['The ticket is in a clerk\'s hand, the figures like print. Under it, smaller: NOT TO BE SAT ON.', 'Somebody has written a price on the ticket and somebody else has crossed it out and written the same price again.']))]) });
  // the retired clerks, and the noticeboard
  C.interact({ u: 2.6, q: D - 3.4, y: 1.0, radius: 1.6, prompt: 'Sit with the retired clerks', onUse: (gm) => { custom(gm, "The Clerks' Rule"); return say(gm, C.person(481), [C.pick(483 + Math.floor((gm.time || 0) / 11), RETIRED)]); } });
  C.interact({ u: R.noteU, q: R.noteQ, y: 1.6, radius: 1.6, prompt: 'Read the noticeboard', onUse: (gm) => say(gm, 'The noticeboard', R.notes) });
  // sound and the zone
  C.loop('murmur', W - 9, 1.2, D / 2, { vol: ph === 'sale' ? 0.32 : open ? 0.1 : 0.03, radius: 22, param: share });
  zone(C, { place: 'lovage-lotroom', sub: ph === 'sale' ? 'the sale · ' + R.caller + ' calling' : ph === 'viewing' ? 'viewing · the sale at half six' : ph === 'after' ? 'gone tonight · the board' : 'shut · viewing from ten', ambience: 'hall', reverb: 'felt', env: { exposure: 1.0, autoKey: 0.15, warmth: 0.32, bloom: 0.06 } });
  return n;
}
function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

registerLot('centre.lotroom', async (s, lot, plan, game, tick) => {
  const R = await buildLotRoom(s, lot, plan, game, tick);
  await rostrum(R); R.M.part('rostrum'); await benches(R); R.M.part('benches'); await floor(R); R.M.part('floor'); await goods(R); R.M.part('goods'); await slot(R); R.M.part('slot');
  const n = life(R);
  R.M.done(R.rows.length + ' seats, ' + n + ' taken, ' + R.ph + ', basket ' + (R.slot.off * 100).toFixed(1) + ' cm anti');
});

export const place = { id: 'lovage-centre-lotroom', name: 'Lovage: the Lot Room', order: 3, always: true, build() {} };

