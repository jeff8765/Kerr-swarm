// Lovage's centre.common: the Common (content/drums/lovage.md, section 5), the centre of every Middlings, Dims, Shift
// Rows and Rota block. The block's free table and living room: against the back wall the keeper's pass and an 8 m
// counter of lidded pots with the Nine in bowls; down the middle two long tables spinward; at the court end, under
// diffuser panels, the lit tables at overcast light; the far end wall the noticeboard, floor to 3 m, with a ladder on a
// rail; a brass plate by the door. Variants: the Dims plain (no lit bay: a long homework bench at 200 lux, chairs from
// home, the oldest tables, the Take crate); the Shift Rows the night table (open all hours, a night keeper from 22:00,
// the Longer Night petition by the door, dim by day for the day sleepers); the Rota blocks the Turn Room (the rota
// board of slates across the head wall, the noticeboard at the other end, the Question).
import { registerLot } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { prop, defineProp } from '../../world/props.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { WORDS } from '../../core/content.js';
import { centre, shell, piece, papers, scrawl, eatAt, zone, walkways, meter, say, note, find, custom, sfx, persist, cap, n0, LV, LIDS, T, FH, CH } from './lots_centre_kit.js';
import { PETITION_COUNT } from './middles_words.js';
import { LID_FIRST, LID_AGAIN, SHUT, KEEPER, NOTICES, REPLIES, LIT_SIT, BENCH_SIT, PLATE, BIRTHDAY, TAKE, PETITION, NIGHT_KEEPER, ROTA, BOOTS } from './lots_centre_words.js';

// ---- props
// A lidded pot on the loop: a glazed body, a brass band, a domed lid with a knob. p: { r, h, glaze, lid }
defineProp('lovage.ctr-pot', (g, p) => {
  const r = p.r || 0.17, h = p.h || 0.3;
  g.mat('glaze', p.glaze || '#efe9d8'); g.lathe(0, 0, [[0, 0], [r * 0.8, 0], [r, h * 0.12], [r, h * 0.88], [r * 0.94, h]], { segs: 12 });
  g.mat('cast', LV.brass, { rough: -0.3 }); g.lathe(0, 0, [[r * 1.02, h * 0.55], [r * 1.02, h * 0.63]], { segs: 12, capTop: false, capBottom: false });
  g.mat('glaze', p.lid || LV.green); g.lathe(0, 0, [[r * 0.98, h], [r * 0.9, h + 0.04], [r * 0.3, h + 0.07], [0, h + 0.075]], { segs: 12, capBottom: false });
  g.mat('cast', LV.brass); g.cyl(0, h + 0.07, 0, 0.022, 0.03, { segs: 6 });
  return { cast: false };
});
// A plain Lovage chair: lacquered frame, a cane seat, two rails at the back. p: { frame, seat, low }
defineProp('lovage.ctr-chair', (g, p) => {
  g.mat('wood', p.frame || LV.ink, { rough: -0.15 });
  for (const x of [-0.19, 0.17]) for (const z of [-0.19, 0.17]) g.box(x, 0, z, x + 0.025, 0.44, z + 0.025);
  for (const x of [-0.19, 0.17]) g.box(x, 0.44, -0.2, x + 0.025, p.low ? 0.62 : 0.86, -0.175);
  g.box(-0.19, p.low ? 0.56 : 0.72, -0.205, 0.195, p.low ? 0.62 : 0.84, -0.18);
  if (!p.low) g.box(-0.19, 0.56, -0.2, 0.195, 0.6, -0.185);
  g.box(-0.2, 0.42, -0.2, 0.205, 0.44, 0.2);
  g.mat('cane', p.seat || '#d9c08a'); g.box(-0.18, 0.44, -0.18, 0.185, 0.455, 0.18);
  return { posts: [[0, 0, 0.2, 0, 0.46]] };
});
// A desk lamp with a green glass shade (the Dims' homework bench). p: { shade }
defineProp('lovage.ctr-desklamp', (g, p) => {
  g.mat('cast', LV.brass, { rough: -0.2 }); g.cyl(0, 0, 0, 0.07, 0.02, { segs: 10 }); g.tube([[0, 0.02, 0], [0, 0.32, 0.02], [0, 0.36, 0.1]], 0.008, { segs: 5 });
  g.mat('glaze', p.shade || '#2f6a40', { rough: -0.3 }); g.lathe(0, 0.1, [[0.11, 0.3], [0.1, 0.33], [0.04, 0.4], [0, 0.41]], { segs: 10 });
  g.mat('diffuser', '#ffe6b0', { emissive: 4, lamp: true }); g.lathe(0, 0.1, [[0.095, 0.302], [0, 0.31]], { segs: 8, capBottom: false });
  return { cast: false };
});
// A pair of work boots with a kerchief in one. p: { boot, kerchief }
defineProp('lovage.ctr-boots', (g, p) => {
  g.mat('leather', p.boot || '#3a3028');
  for (const x of [-0.08, 0.08]) { g.box(x - 0.05, 0, -0.12, x + 0.05, 0.07, 0.14, { bevel: 0.02 }); g.box(x - 0.05, 0, -0.12, x + 0.05, 0.22, -0.01, { bevel: 0.02 }); }
  g.mat('weave', p.kerchief || LV.vermilion); g.ball(0.08, 0.24, -0.06, 0.05, 0.04, 0.05, { segs: 6, rings: 4 });
  return { cast: false };
});
// The rolling ladder of the noticeboard: two rails, rungs, hooks over the brass rail. p: { wood, h }
defineProp('lovage.ctr-ladder', (g, p) => {
  const h = p.h || 3.1; g.mat('wood', p.wood || '#8a6a48', { rough: -0.1 });
  for (const x of [-0.22, 0.2]) g.box(x, 0, 0.3, x + 0.035, h, 0.335, { bevel: 0.006 });
  for (let y = 0.3; y < h - 0.1; y += 0.3) g.box(-0.21, y, 0.29, 0.21, y + 0.03, 0.32);
  g.mat('cast', LV.brass, { rough: -0.3 }); for (const x of [-0.2, 0.2]) { g.cyl(x, 0, 0.3, 0.035, 0.05, { segs: 8 }); g.tube([[x, h, 0.31], [x, h + 0.08, 0.2], [x, h + 0.02, 0.12]], 0.012, { segs: 4 }); }
  return { cast: false };
});

// ---- the hours. The Mill table at 08:00, 13:00 and 18:00; open 06:00 to 23:00, all hours in the Shift Rows.
function hours(rid, h) {
  const meal = h >= 7.5 && h < 9.5 ? 'breakfast' : h >= 12.5 && h < 14.5 ? 'noon' : h >= 17.5 && h < 20 ? 'supper' : null;
  if (rid === 'shift') {
    const night = h >= 22 || h < 6, daySleep = h >= 9 && h < 16;
    return { open: true, night, daySleep, meal: meal || (h >= 2 && h < 4.5 ? 'night' : h >= 5 && h < 6.5 ? 'first train' : null), share: daySleep ? 0.22 : night ? 0.55 : 0.42 };
  }
  const open = h >= 6 && h < 23;
  return { open, meal, share: !open ? 0 : meal ? 0.62 : 0.32 };
}
const LIT_HOURS = (h) => h >= 8 && h < 20;          // the lit tables: twelve hours at overcast light, eight to eight

// How each region dresses its Common.
function dress(C) {
  const rid = C.rid, sh = C.shop;
  const D0 = { floor: ['terrazzo', '#d9d2c2'], border: '#b8b0a0', ceil: ['plaster', '#f8f4ea'], wall: { mat: 'plaster', tint: LV.ivory }, dado: { h: 1.15, mat: 'tile', tint: '#f4f2ea' }, band: LV.green,
    post: LV.ink, top: '#a8c8b0', topMat: 'glaze', edge: LV.brass, leg: LV.ink, chair: LV.ink, seat: '#d9c08a', counter: LV.green, glaze: '#f4efe2', name: 'THE COMMON', place: 'lovage-common' };
  if (rid === 'dims') return Object.assign(D0, { floor: ['tile', '#b8ab90'], border: '#8a7458', ceil: ['plaster', '#e8dcc4'], wall: { mat: 'plaster', tint: LV.lime }, dado: { h: 1.1, mat: 'tile', tint: '#d8d0bc' }, band: '#5f7650',
    post: LV.umber, top: '#8a6a48', topMat: 'planks', edge: '#5a4632', leg: '#4a3826', chair: null, counter: LV.umber, glaze: '#e4dac2', name: 'THE COMMON', sub: 'the free table · the homework bench' });
  if (rid === 'shift') return Object.assign(D0, { floor: ['speckle', '#8a8c88'], border: '#5a5e60', ceil: ['panel', '#e8e6de'], wall: { mat: 'block', tint: LV.lime }, dado: { h: 1.0, mat: 'panel', tint: LV.crew }, band: LV.vermilion,
    post: LV.crew, top: '#b9c6c0', topMat: 'glaze', edge: LV.vermilion, leg: '#2f3a42', chair: LV.crew, seat: '#5a6670', counter: LV.crew, glaze: '#e8e6de', name: 'THE NIGHT TABLE', sub: 'the Common · open all hours', place: 'lovage-nighttable' });
  if (rid === 'rota') return Object.assign(D0, { floor: ['terrazzo', '#c4c2b2'], border: '#8a9a84', ceil: ['plaster', '#eef0e6'], wall: { mat: 'plaster', tint: sh.wall || LV.lime }, dado: { h: 1.1, mat: 'tile', tint: '#d8dccf' }, band: '#6f7d6a',
    post: LV.slate, top: '#c8cbbd', topMat: 'glaze', edge: '#6f7d6a', leg: LV.slate, chair: '#5f6e5c', seat: '#c8b890', counter: '#5f6e5c', glaze: '#e4e6da', name: 'THE TURN ROOM', sub: 'the Common · by turns, oldest first', place: 'lovage-turnroom' });
  return Object.assign(D0, { sub: 'the free table · lit tables · the Friday dish', wall: { mat: 'plaster', tint: sh.wall || LV.ivory } });
}

async function buildCommon(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info, rid } = C;
  const M = meter(C, 'centre.common', tick0), tick = M.tick;
  const hh = hours(rid, C.hr), open = hh.open, lit = rid !== 'dims', litOn = lit && LIT_HOURS(C.hr), Dr = dress(C);
  const dimDay = rid === 'shift' && hh.daySleep, home = info.L === 0 && info.i === 0 && info.j === 3;
  // where things go, in u from the court end
  const uLit = Math.min(18, Math.max(12, C.uC[1] - 0.4));                 // the lit bay (or the Dims' bench) from 0.4 to here
  const boardFar = rid !== 'rota';                                           // the noticeboard on the far end wall, or (Rota) at the court end
  const qT = [4.7, 8.2], qc = D - 2.05;                                      // the two table lines; the counter's front
  let uP = W * 0.52;                                                         // the pass, on the kitchen box if there is one
  const kOK = C.kU && C.kU[1] - C.kU[0] > 9;
  if (kOK) uP = Math.max(C.kU[0] + 4.6, Math.min(C.kU[1] - 4.6, (C.kU[0] + C.kU[1]) / 2));
  uP = Math.max(uLit + 5, Math.min(W - 9, uP));
  const store = kOK && uP - 4.2 >= C.kU[0] && uP + 4.2 <= C.kU[1];
  const backOps = store ? [{ at: uP - 1.7, w: 3.4, h: 1.2, sill: 1.0 }, { at: uP + 3.0, w: 1.0, h: 2.1 }] : [];
  const { bays } = await shell(C, { floor: Dr.floor, border: Dr.border, ceil: Dr.ceil, wall: Dr.wall, dado: Dr.dado, band: Dr.band, post: Dr.post, front: C.fin.tint, back: backOps,
    fascia: { text: Dr.name, sub: Dr.sub, palette: rid === 'shift' ? [LV.enamel, LV.ivory, LV.vermilion] : rid === 'dims' ? [LV.umber, LV.lime, '#c8a060'] : rid === 'rota' ? [LV.slate, LV.lime, LV.celadon] : [LV.enamel, LV.gilt, LV.celadon] },
    courtLight: dimDay ? 1.0 : 2.0, fill: dimDay ? 0.1 : rid === 'dims' ? 0.12 : 0.17 }, tick);
  await tick();
  return { C, M, tick, rid, hh, open, lit, litOn, Dr, dimDay, home, uLit, boardFar, qT, qc, uP, store, bays, seats: [], bench: [] };
}

// A run of table from u0 to u1 on the line q: a top of the region's finish with an edge, trestle legs, chairs both sides.
// Chairs come in groups with gaps (people push them about); returns the seats as { u, q, a }.
function tableRun(R, u0, u1, q, o) {
  const { C } = R, { g, s, r } = C, Dr = R.Dr, seats = [];
  g.mat(Dr.topMat, o.top || Dr.top, { rough: Dr.topMat === 'glaze' ? -0.3 : 0 }); C.box(u0, 0.72, q - 0.47, u1, 0.76, q + 0.47); s.flush({ tier: 's', cast: true });
  g.mat('cast', o.edge || Dr.edge, { rough: -0.2 }); C.box(u0 - 0.01, 0.705, q - 0.48, u1 + 0.01, 0.725, q + 0.48); s.flush({ tier: 'd' });
  if (o.patches) { g.mat('planks', shadeHex(Dr.top, 1.25)); for (let u = u0 + r.f(0.5, 2); u < u1 - 0.6; u += r.f(1.6, 3.4)) C.box(u, 0.761, q - r.f(0.1, 0.4), u + r.f(0.3, 0.6), 0.764, q + r.f(0.05, 0.35)); s.flush({ tier: 'd' }); }
  g.mat('paint', Dr.leg); for (let u = u0 + 0.35; u < u1; u += Math.max(1.6, (u1 - u0 - 0.7) / Math.max(1, Math.round((u1 - u0) / 2.4)))) { C.box(u - 0.04, 0, q - 0.38, u + 0.04, 0.72, q - 0.3); C.box(u - 0.04, 0, q + 0.3, u + 0.04, 0.72, q + 0.38); C.box(u - 0.03, 0.18, q - 0.32, u + 0.03, 0.23, q + 0.32); }
  s.flush({ tier: 's' });
  C.solid(u0, 0, q - 0.48, u1, 0.76, q + 0.48);
  const pitch = o.pitch || (C.W > 76 ? 1.02 : C.W > 62 ? 0.95 : 0.9);
  for (const sg of [-1, 1]) {
    let k = 0;
    for (let u = u0 + 0.45; u < u1 - 0.3; u += pitch, k++) {
      if (o.gaps !== false && (k + (sg > 0 ? 2 : 0) + C.salt) % 7 === 6) continue;
      const qq = q + sg * 0.74, a = sg < 0 ? 0 : Math.PI, du = r.f(-0.06, 0.06);
      if (o.mixed) {
        const kind = r.i(0, 5);
        if (kind === 0) C.prop('stool', u + du, 0, qq, 0, { wood: ['#7a5a3a', '#8a6a48', '#5a4632'][r.i(0, 2)] }, { noSpots: true, noCollide: true });
        else C.prop('lovage.ctr-chair', u + du, 0, qq + sg * r.f(0, 0.08), a + r.f(-0.15, 0.15), { frame: ['#6E5034', '#4a3826', '#8a7458', '#3d5a7a', '#4F6B3F', '#7a3a2a'][kind], seat: ['#c8a878', '#a8906a', '#d9c08a'][k % 3], low: kind === 5 }, { noCollide: true });
      } else C.prop('lovage.ctr-chair', u + du, 0, qq, a, { frame: o.chair || Dr.chair, seat: Dr.seat, low: !!o.low }, { noCollide: true });
      seats.push({ u: u + du, q: qq, a });
    }
  }
  return seats;
}

// The court end: the lit tables under diffuser panels, or (the Dims) the long homework bench under green lamps.
async function courtEnd(R) {
  const { C, tick, uLit, qT, litOn } = R, { g, s, D, r } = C;
  const u0 = R.boardFar ? 0.9 : 2.8;
  if (R.lit) {
    // the ceiling of diffuser panels in a brass grid, bright for the rents' twelve hours
    const pw = 1.5, pd = 1.6;
    g.mat('diffuser', litOn ? '#f8fbff' : '#e8ecee', { emissive: litOn ? 3.2 : 0.35, lamp: !litOn });
    for (let u = 0.6; u + pw <= uLit; u += pw + 0.12) for (let q = 1.0; q + pd <= D - 1.4; q += pd + 0.12) C.box(u, CH - 0.06, q, u + pw, CH - 0.04, q + pd);
    s.flush({ tier: 's' });
    g.mat('cast', LV.brass, { rough: -0.2 });
    for (let u = 0.54; u <= uLit + 0.1; u += pw + 0.12) C.box(u, CH - 0.1, 0.94, u + 0.06, CH - 0.02, D - 1.3);
    C.box(0.54, CH - 0.1, 0.94, uLit, CH - 0.02, 1.0); C.box(0.54, CH - 0.1, D - 1.36, uLit, CH - 0.02, D - 1.3);
    s.flush({ tier: 's' });
    for (const q of qT) C.light({ at: [u0 + 0.6, 2.9, q], to: [uLit - 0.6, 2.9, q], type: 'tube', color: litOn ? '#f2f6fa' : warm(3400), power: litOn ? 4.2 : 1.2, range: 5.5, radius: 0.9, lamp: !litOn });
    // small tables, two lines, with chairs; mending baskets and books on some
    for (const q of qT) {
      for (let u = u0; u + 1.5 <= uLit - 0.3; u += 2.3) {
        const st = tableRun(R, u, u + 1.5, q, { top: R.rid === 'shift' ? '#d8dcdc' : LV.ivory, edge: LV.brass, pitch: 0.75, gaps: false });
        for (const x of st) { x.lit = true; R.seats.push(x); }
        if (r.chance(0.6)) C.prop('crate', u + r.f(0.3, 1.2), 0.76, q + r.f(-0.2, 0.2), r.f(0, 3), { w: 0.32, h: 0.12, d: 0.24, wood: LV.cane }, { noCollide: true });
        if (r.chance(0.5)) { g.mat('paper', ['#3C8FD6', '#E8644A', '#4F6B3F', '#7D5BD0'][r.i(0, 3)]); C.box(u + 0.9, 0.76, q - 0.15, u + 1.15, 0.79, q + 0.05); s.flush({ tier: 'd' }); }
      }
      await tick();
    }
    // a reading shelf along the back wall of the bay, with stools
    g.mat('wood', '#8a6a48'); C.box(u0, 0.98, D - T - 0.45, uLit - 0.4, 1.02, D - T); s.flush({ tier: 's', cast: true }); C.solid(u0, 0, D - T - 0.45, uLit - 0.4, 1.02, D - T);
    for (let u = u0 + 0.5; u < uLit - 0.6; u += 1.1) { C.prop('stool', u, 0, D - T - 0.85, 0, { wood: '#8a6a48', h: 0.7 }, { noSpots: true }); R.seats.push({ u, q: D - T - 0.85, a: 0, lit: true, stool: true, y: 0.7 }); }
  } else {
    // the homework bench: one long table at living-room light, green lamps every metre and a half, benches both sides
    const q = 6.2, ua = u0, ub = uLit;
    g.mat('planks', '#9a7a58'); C.box(ua, 0.72, q - 0.45, ub, 0.76, q + 0.45); s.flush({ tier: 's', cast: true });
    g.mat('paint', '#4a3826'); for (let u = ua + 0.3; u < ub; u += 2.2) { C.box(u - 0.04, 0, q - 0.38, u + 0.04, 0.72, q - 0.3); C.box(u - 0.04, 0, q + 0.3, u + 0.04, 0.72, q + 0.38); }
    for (const sg of [-1, 1]) { g.mat('planks', '#8a6a48'); C.box(ua, 0.42, q + sg * 0.78 - 0.17, ub, 0.46, q + sg * 0.78 + 0.17); g.mat('paint', '#4a3826'); for (let u = ua + 0.3; u < ub; u += 2.2) C.box(u - 0.04, 0, q + sg * 0.78 - 0.12, u + 0.04, 0.42, q + sg * 0.78 + 0.12); }
    s.flush({ tier: 's', cast: true });
    C.solid(ua, 0, q - 0.95, ub, 0.76, q + 0.95);
    for (let u = ua + 0.75, k = 0; u < ub - 0.4; u += 1.5, k++) C.prop('lovage.ctr-desklamp', u, 0.76, q + (k % 2 ? 0.3 : -0.3), k % 2 ? 0 : Math.PI, { shade: k % 5 === 3 ? '#8a6a30' : '#2f6a40' }, { noCollide: true });
    for (let u = ua + 0.5; u < ub - 0.3; u += 0.7) for (const sg of [-1, 1]) R.bench.push({ u, q: q + sg * 0.78, a: sg < 0 ? 0 : Math.PI });
    // exercise books and pencils down the bench
    g.mat('paper', '#f0e8d4'); for (let u = ua + 0.4; u < ub - 0.4; u += r.f(0.5, 1.1)) C.box(u, 0.76, q + r.f(-0.3, 0.1), u + 0.2, 0.765, q + r.f(0.15, 0.3)); s.flush({ tier: 'd' });
    C.light({ at: [ua + 0.5, 1.2, q], to: [ub - 0.5, 1.2, q], type: 'tube', color: warm(2700), power: 1.6, range: 3.2, radius: 0.3, lamp: true });
    // the plain ceiling, patched: one panel in three a different age
    g.mat('plaster', '#d6cab0'); for (let u = 1.0; u < ub; u += r.f(2.5, 5)) C.box(u, CH - 0.012, r.f(1, D - 4), u + r.f(0.8, 1.8), CH - 0.005, r.f(D - 4, D - 1));
    s.flush({ tier: 's' });
  }
  await tick();
}

// Down the middle: two long tables spinward, in runs with gaps to walk through, pendant globes over them.
async function longTables(R) {
  const { C, tick, uLit, qT, Dr } = R, { g, s, W, r } = C;
  const ua = uLit + 1.5, ub = W - 3.2, n = Math.max(1, Math.round((ub - ua) / 10.5)), len = (ub - ua - (n - 1) * 1.6) / n;
  R.runs = [];
  for (let i = 0; i < n; i++) {
    const a = ua + i * (len + 1.6), b = a + len;
    for (const q of qT) {
      const st = tableRun(R, a, b, q, { mixed: R.rid === 'dims', patches: R.rid === 'dims', low: R.rid === 'shift' && (i + C.salt) % 2 === 0 });
      for (const x of st) R.seats.push(x);
      R.runs.push([a, b, q]);
    }
    // lids and cups down the tables, a herb pot on each run
    for (const q of qT) { for (let u = a + 0.8; u < b - 0.5; u += r.f(2.2, 4.2)) C.prop('cup', u, 0.76, q + r.f(-0.3, 0.3), r.f(0, 3), { glaze: R.Dr.glaze, lid: LIDS[r.i(0, LIDS.length - 1)] }, { noCollide: true }); if (q === qT[(i + C.salt) % 2]) C.prop('plant', (a + b) / 2 + r.f(-2, 2), 0.76, q, 0, { kind: 'fine', size: 0.36, pot: R.rid === 'dims' ? '#a3563a' : LV.ivory }, { noCollide: true }); }
    await tick();
  }
  // globes over the runs: fittings drawn, light from one tube per line
  g.mat('cast', LV.brass, { rough: -0.25 });
  const globes = [];
  for (const rn of R.runs) for (let u = rn[0] + 1.4; u < rn[1] - 0.6; u += 3.2) { C.cyl(u, CH - 0.9, rn[2], 0.008, 0.9, { segs: 4 }); globes.push([u, rn[2]]); }
  s.flush({ tier: 'd' });
  const dim = R.dimDay ? 1.2 : (R.open ? 4.5 : 0.8);
  g.mat('diffuser', R.rid === 'dims' ? '#ffe2b0' : '#fff2d8', { emissive: dim * 0.6, lamp: true });
  for (const p of globes) C.ball(p[0], CH - 1.02, p[1], 0.16, 0.14, 0.16, { segs: 14, rings: 9 });
  s.flush({ tier: 'd' });
  const K = R.rid === 'dims' ? 2700 : R.rid === 'shift' || R.rid === 'rota' ? 3000 : 3500;
  for (const q of qT) C.light({ at: [ua + 0.5, 2.2, q], to: [ub - 0.5, 2.2, q], type: 'tube', color: warm(K), power: R.dimDay ? 1.0 : R.open ? (R.rid === 'dims' ? 1.8 : 2.6) : 0.6, range: 5, radius: 0.4, lamp: true });
  await tick();
}

// The long walls: beams across the ceiling, sconces with celadon shades, photographs of birthdays and Friday dishes,
// a clock, and light washed down both walls so the far end does not fall into gloom.
async function dressWalls(R) {
  const { C, tick, uLit, uP, Dr } = R, { g, s, W, D, r } = C, u0 = uLit + 0.8, u1 = W - 0.8;
  g.mat('plaster', shadeHex(Dr.ceil[1], 1.02)); for (let u = u0 + 1.2; u < u1; u += 3.6) C.box(u - 0.09, CH - 0.2, T, u + 0.09, CH, D - T); s.flush({ tier: 's' });
  const shade = R.rid === 'shift' ? '#e8b8a0' : R.rid === 'dims' ? '#e6d4a8' : LV.celadon, glow = R.dimDay ? 0.5 : R.open ? 2.4 : 0.6;
  const sconces = [], frames = [];
  for (const side of [0, 1]) {
    const qw = side ? D - T : T, sg = side ? -1 : 1, from = side ? u0 : Math.max(u0, C.uC[1] + 0.6);
    let k = 0;
    for (let u = from + 1.0; u < u1 - 0.8; u += 2.25, k++) {
      if (side && Math.abs(u - uP) < 4.9) continue;
      if (side && R.store && Math.abs(u - uP) < 5.4) continue;
      if (k % 2 === 0) sconces.push([u, qw, sg]); else frames.push([u, qw, sg, k]);
    }
  }
  g.mat('cast', LV.brass, { rough: -0.25 }); for (const p of sconces) { C.box(p[0] - 0.07, 1.98, p[1], p[0] + 0.07, 2.26, p[1] + p[2] * 0.02); C.box(p[0] - 0.015, 2.08, p[1], p[0] + 0.015, 2.11, p[1] + p[2] * 0.16); } s.flush({ tier: 'd' });
  g.mat('glaze', shade, { emissive: glow, lamp: true }); for (const p of sconces) C.lathe(p[0], p[1] + p[2] * 0.17, [[0.07, 2.02], [0.12, 2.16], [0.13, 2.2], [0, 2.21]], { segs: 10, capBottom: false }); s.flush({ tier: 'd' });
  // frames: a dark moulding and a picture in the faded colours of old prints
  const pics = ['#c8b48a', '#9aa88a', '#b89a7a', '#8aa0a8', '#c8a0a0', '#a8a07a'];
  for (const f of frames) {
    const w = 0.5 + ((f[3] * 7 + C.salt) % 3) * 0.18, h = 0.4 + ((f[3] * 5 + C.salt) % 2) * 0.22, yc = 1.75 + ((f[3] + C.salt) % 2) * 0.1;
    g.mat('wood', R.rid === 'dims' ? '#5a4632' : LV.ink); C.box(f[0] - w / 2, yc - h / 2, f[1], f[0] + w / 2, yc + h / 2, f[1] + f[2] * 0.03);
    g.mat('paper', pics[(f[3] + C.salt) % pics.length]); C.box(f[0] - w / 2 + 0.05, yc - h / 2 + 0.05, f[1], f[0] + w / 2 - 0.05, yc + h / 2 - 0.05, f[1] + f[2] * 0.034);
  }
  s.flush({ tier: 'd' });
  // a clock over the middle of the long front wall
  const cu = (Math.max(u0, C.uC[1] + 0.6) + u1) / 2;
  g.mat('cast', LV.brass, { rough: -0.3 }); C.box(cu - 0.26, 2.32, T, cu + 0.26, 2.84, T + 0.05, { bevel: 0.02 });
  g.mat('glaze', LV.ivory, { rough: -0.3 }); C.box(cu - 0.21, 2.37, T, cu + 0.21, 2.79, T + 0.056);
  g.mat('plain', LV.ink); C.box(cu - 0.008, 2.58, T, cu + 0.008, 2.75, T + 0.062); C.box(cu, 2.575, T, cu + 0.13, 2.59, T + 0.062); s.flush({ tier: 'd' });
  // the light washed down both long walls
  const K = R.rid === 'dims' ? 2700 : 3200, pw = R.dimDay ? 0.5 : R.open ? 1.5 : 0.4;
  C.light({ at: [u0, 2.9, 1.0], to: [u1, 2.9, 1.0], type: 'tube', color: warm(K), power: pw, range: 3.8, radius: 0.3, lamp: true });
  C.light({ at: [u0, 2.9, D - 1.0], to: [u1, 2.9, D - 1.0], type: 'tube', color: warm(K), power: pw, range: 3.8, radius: 0.3, lamp: true });
  await tick();
}

// The keeper's pass: an 8 m counter of lidded pots on the loop, the Nine in bowls, a lid rack, the store behind the hatch.
async function counter(R) {
  const { C, tick, qc, uP, Dr, open } = R, { g, s, D, r } = C;
  const u0 = uP - 4, u1 = uP + 4, qb = D - T;
  g.mat('paint', Dr.counter); C.box(u0, 0, qc, u1, 0.9, qc + 0.7); s.flush({ tier: 's', cast: true });
  g.mat('tile', R.rid === 'dims' ? '#d8ccb0' : '#f4f2ea'); for (let u = u0 + 0.15; u < u1 - 0.5; u += 0.95) C.box(u, 0.12, qc - 0.012, u + 0.8, 0.8, qc); s.flush({ tier: 's' });
  g.mat('brushed', '#c8c8c0', { rough: 0.2 }); C.box(u0 - 0.03, 0.9, qc - 0.04, u1 + 0.03, 0.94, qc + 0.72); s.flush({ tier: 's' });
  g.mat('cast', '#b5703a', { rough: -0.2 }); C.tube([[u0 + 0.2, 0.97, qc + 0.42], [u1 - 0.2, 0.97, qc + 0.42]], 0.02, { segs: 6 }); s.flush({ tier: 'd' });
  C.solid(u0, 0, qc, u1, 0.94, qc + 0.72);
  // the pots (on the counter when open, on the back shelf when shut), the Nine at one end, bowls stacked
  const pots = [];
  for (let i = 0; i < 10; i++) {
    const u = u0 + 0.9 + i * 0.62;
    if (open) { C.prop('lovage.ctr-pot', u, 0.94, qc + 0.42, 0, { r: 0.17 + (i % 3) * 0.02, h: 0.28, glaze: R.Dr.glaze, lid: LIDS[(i + C.salt) % LIDS.length] }); pots.push(u); }
  }
  for (let k = 0; k < 6; k++) C.prop('bowl', u1 - 1.0 + (k % 3) * 0.2, 0.94, qc + 0.18 + Math.floor(k / 3) * 0.17, k, { glaze: ['#f4efe2', '#9DBFA6', '#E8C35A'][k % 3], lid: LIDS[(k + 3) % LIDS.length], r: 0.06 }, { noCollide: true });
  g.mat('glaze', R.Dr.glaze, { rough: -0.3 }); for (let k = 0; k < 4; k++) C.lathe(u0 + 0.3 + k * 0.18, qc + 0.15, [[0, 0.94], [0.05, 0.94], [0.075, 0.97 + (k % 2) * 0.05], [0.075, 1.12 + (k % 3) * 0.04], [0.06, 1.12 + (k % 3) * 0.04]], { segs: 10, capTop: false }); s.flush({ tier: 'd' });
  // the back shelf and the lid rack on the back wall
  g.mat('wood', '#8a6a48'); for (const y of [1.45, 1.9]) C.box(u0, y, qb - 0.32, u1, y + 0.04, qb); s.flush({ tier: 's' });
  for (let i = 0; i < 10; i++) { const u = u0 + 0.35 + i * 0.75; C.prop('crock', u, 1.49, qb - 0.16, 0, { glaze: ['#efe9d8', '#c8a060', LV.green][i % 3], h: 0.26, r: 0.1, lid: LIDS[(i * 3 + C.salt) % LIDS.length] }, { noCollide: true }); if (!open && i < 10) C.prop('lovage.ctr-pot', u, 1.94, qb - 0.16, 0, { r: 0.13, h: 0.22, glaze: R.Dr.glaze, lid: LIDS[(i + C.salt) % LIDS.length] }, { noCollide: true }); }
  if (open) { g.mat('glaze', '#f4efe2'); for (let u = u0 + 0.2; u < u1 - 0.2; u += 0.13) C.cyl(u, 1.94, qb - 0.12, 0.05, 0.015, { segs: 8 }); s.flush({ tier: 'd' }); }
  // the light over the counter, shades in the region's felt colour
  C.light({ at: [u0 + 0.4, 2.4, qc + 0.3], to: [u1 - 0.4, 2.4, qc + 0.3], type: 'tube', color: warm(3000), power: open ? 3.0 : 0.7, range: 5, radius: 0.15, lamp: true });
  g.mat('glaze', C.felt[0] || LV.green, { rough: -0.3 }); for (let u = u0 + 0.9; u < u1 - 0.4; u += 2.2) C.lathe(u, qc + 0.3, [[0.22, CH - 0.82], [0.2, CH - 0.74], [0.06, CH - 0.62], [0.02, CH - 0.6]], { segs: 10 });
  s.flush({ tier: 'd' });
  // the store behind the hatch: tiled, shelves of the Mill's crocks, the steam cabinet, sacks
  if (R.store) {
    const k = C.k, q1 = Math.min(k.q1 - T, D + 5.5), a0 = uP - 4.2, a1 = uP + 4.2;
    C.floor(a0, D, a1, q1, 0, 'tile', '#c8c0ae'); C.ceiling(a0, D, a1, q1, 3.0, 'paint', '#efeae0');
    const wo = { t: T, mat: 'tile', tint: '#f2f0e8', dado: { h: 1.1, mat: 'tile', tint: Dr.band } };
    C.wallU(q1 + T / 2, a0, a1, 0, 3.1, wo); C.wallQ(a0 + T / 2, D, q1, 0, 3.1, wo); C.wallQ(a1 - T / 2, D, q1, 0, 3.1, wo);
    C.prop('shelving', uP - 2.2, 0, q1 - 0.2, Math.PI, { w: 2.6, h: 2.2, d: 0.34, shelves: 4, wood: '#8a6a48', back: true });
    for (let i = 0; i < 8; i++) C.prop('crock', uP - 3.2 + (i % 4) * 0.55, 0.1 + Math.floor(i / 4) * 0.53 + 0.4, q1 - 0.22, 0, { glaze: ['#efe9d8', '#c8a060'][i % 2], h: 0.24, r: 0.09 }, { noCollide: true });
    g.mat('brushed', '#c3c6c4', { rough: 0.25 }); C.box(uP + 0.6, 0, q1 - 0.75, uP + 2.2, 1.9, q1 - 0.05); s.flush({ tier: 's', cast: true }); C.solid(uP + 0.6, 0, q1 - 0.75, uP + 2.2, 1.9, q1 - 0.05);
    g.mat('diffuser', '#ffe8c0', { emissive: open ? 2.2 : 0.3, lamp: true }); C.box(uP + 0.75, 0.3, q1 - 0.77, uP + 2.05, 1.7, q1 - 0.75); s.flush({ tier: 'd' });
    for (let i = 0; i < 4; i++) C.prop('crate', uP - 3.4 + i * 0.6, 0, D + 0.6, r.f(-0.2, 0.2), { w: 0.5, h: 0.42, d: 0.4, wood: '#c8b088' });
    C.light({ at: [uP, 2.6, (D + q1) / 2], color: warm(3400), power: open ? 2.2 : 0.4, range: 5, lamp: true, clip: C.cl(a0, -0.2, D - 1.2, a1, 3.2, q1 + 0.1) });
    if (!open) { g.mat('panel', Dr.counter); C.box(uP - 1.75, 1.0, D - T - 0.02, uP + 1.75, 2.2, D - T + 0.02); s.flush({ tier: 's' }); }
  }
  R.pots = pots;
  await tick();
}

// The noticeboard, floor to 3 m, with a ladder on a brass rail; in the Rota blocks the rota board takes the head wall.
async function boards(R) {
  const { C, tick } = R, { g, s, W, D, r } = C;
  const uw = R.boardFar ? W - T : T, sg = R.boardFar ? -1 : 1;
  papers(C, 'u', uw, 0.6, D - 0.6, 0.25, 3.0, sg, { ground: R.rid === 'dims' ? '#9a7c5a' : '#b0946a', frame: R.Dr.post, salt: 11 });
  g.mat('cast', LV.brass, { rough: -0.3 }); C.tube([[uw + sg * 0.12, 3.08, 0.5], [uw + sg * 0.12, 3.08, D - 0.5]], 0.02, { segs: 6 }); s.flush({ tier: 'd' });
  const lq = r.f(2, D - 3);
  C.prop('lovage.ctr-ladder', uw, 0, lq, sg > 0 ? Math.PI / 2 : -Math.PI / 2, { wood: R.rid === 'dims' ? '#6E5034' : '#8a6a48', h: 3.05 }, { noCollide: true });
  C.light({ at: [uw + sg * 2.4, 3.0, D / 2], type: 'spot', dir: [-sg, -0.5, 0], cone: [80, 50], color: warm(3400), power: 9, range: 6, lamp: true });
  const nl = NOTICES[R.rid] || NOTICES.middling, all = NOTICES.all;
  R.notes = [C.F(C.pick(201, nl)), C.F(C.pick(203, all)), C.pick(205, REPLIES)];
  C.sign({ kind: 'notice', title: C.pick(207, ['The board', 'Notices', 'Pinned this week', 'Read me']), lines: [R.notes[0].slice(0, 42), R.notes[1].slice(0, 42)] }, uw + sg * 0.05, 1.7, D * 0.5 + 1.2, [sg, 0], { w: 0.9, h: 0.6 });
  R.boardU = uw + sg * 1.4;
  await tick();
  if (R.rid === 'rota') {
    // the rota board: slates by deck and hour across the far end wall, a header in chalk
    const fw = W - T, rows = 6, cols = 8, q0 = 0.9, q1 = D - 0.9, y0 = 0.6, y1 = 2.9, cw = (q1 - q0) / cols, rh = (y1 - y0) / rows;
    g.mat('wood', '#8a7a5a'); C.box(fw - 0.03, y0 - 0.08, q0 - 0.08, fw, y1 + 0.08, q1 + 0.08); s.flush({ tier: 's' });
    g.mat('slate', LV.slate); for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) C.box(fw - 0.05, y0 + j * rh + 0.03, q0 + i * cw + 0.03, fw - 0.03, y0 + (j + 1) * rh - 0.03, q0 + (i + 1) * cw - 0.03);
    s.flush({ tier: 's' });
    for (let i = 0; i < cols; i++) scrawl(C, 'u', fw, q0 + i * cw + 0.08, q0 + (i + 1) * cw - 0.08, y1 - 0.12, 0.055, -1, rows * 2, { salt: 300 + i, lh: rh / 2 });
    C.sign({ kind: 'chalk', title: 'THE ROTA', lines: ['WASH · SERVE · KETTLE', 'DAWN PLOT · FIRST NOON', 'OLDEST FIRST FOR FLATS', 'SWAPS AT THE COURT'] }, fw - 0.06, 3.05, D / 2, [-1, 0], { w: 1.6, h: 0.42 });
    C.light({ at: [W - 2.6, 3.0, D / 2], type: 'spot', dir: [1, -0.5, 0], cone: [80, 50], color: warm(3000), power: 8, range: 6, lamp: true });
    // your turn, chalked: hidden until you take one
    R.turnMark = piece(C, fw - 0.06, 1.2, q0 + cw * (2 + (C.salt % 4)) + cw / 2, (G) => { G.mat('plain', '#f6f0d0', { emissive: 0.5 }); G.box(-0.01, 0, -0.18, 0.01, 0.03, 0.18); G.box(-0.01, 0.05, -0.12, 0.01, 0.075, 0.1); }, { hidden: true, radius: 0.4 });
  }
  // the brass plate by the door, on the court side of the first post
  const b0 = R.bays[0];
  C.sign({ kind: 'plate', title: C.F(PLATE[0]), lines: [PLATE[1]] }, b0.u1 + 0.08, 1.55, -0.1, [0, -1], { w: 0.6, h: 0.32 });
  await tick();
}

// Each region's corner, and the birthday table where there is one.
async function corners(R) {
  const { C, tick, open } = R, { g, s, D, r, info } = C, u0 = R.boardFar ? 0.4 : 2.4;
  if (R.rid === 'dims') {
    C.prop('crate', u0 + 0.6, 0, 1.4, 0.1, { w: 0.8, h: 0.5, d: 0.6, wood: '#8a7458' });
    g.mat('weave', ['#6E5034', '#4F6B3F', '#3d5a7a', '#c8a878'][C.salt % 4]); C.box(u0 + 0.3, 0.42, 1.2, u0 + 0.9, 0.55, 1.6); s.flush({ tier: 'd' });
    // boules in string bags on hooks by the court end
    g.mat('cast', '#9aa0a6', { rough: -0.3 }); for (let k = 0; k < 4; k++) C.ball(T + 0.12, 1.25 - (k % 2) * 0.1, 2.6 + k * 0.5, 0.045, 0.045, 0.045, { segs: 8, rings: 6 });
    g.mat('weave', '#c8bca4'); for (let k = 0; k < 4; k++) C.tube([[T + 0.05, 1.6, 2.6 + k * 0.5], [T + 0.12, 1.3 - (k % 2) * 0.1, 2.6 + k * 0.5]], 0.006, { segs: 3 });
    s.flush({ tier: 'd' });
  } else if (R.rid === 'shift') {
    // boots under a bench by the court end, kerchiefs on hooks, blackout cloth folded on a shelf
    g.mat('wood', '#5a6670'); C.box(T + 0.05, 0.42, 1.0, T + 0.45, 0.46, 4.4); s.flush({ tier: 's' }); C.solid(T + 0.05, 0, 1.0, T + 0.45, 0.46, 4.4);
    for (let k = 0; k < 5; k++) C.prop('lovage.ctr-boots', T + 0.25, 0, 1.3 + k * 0.62, Math.PI / 2, { boot: ['#3a3028', '#2a2a2c', '#4a3a2c'][k % 3], kerchief: k % 2 ? LV.vermilion : '#d8d0c0' }, { noCollide: true });
    g.mat('cast', '#8a9096'); for (let k = 0; k < 6; k++) C.box(T, 1.7, 1.2 + k * 0.55, T + 0.08, 1.73, 1.23 + k * 0.55); s.flush({ tier: 'd' });
    g.mat('weave', LV.vermilion); for (let k = 0; k < 6; k += 2) C.box(T + 0.02, 1.35, 1.17 + k * 0.55, T + 0.06, 1.72, 1.29 + k * 0.55); s.flush({ tier: 'd' });
    g.mat('weave', '#262a2e'); C.box(T, 2.1, 1.0, T + 0.32, 2.3, 2.4); s.flush({ tier: 'd' });
    // the Longer Night petition by the first bay: a table, the book open, a pen on a chain, the count on a card
    const pu = R.bays[0].um, pq = 2.6;
    g.mat('wood', '#6b5a48'); C.box(pu - 0.8, 0.72, pq - 0.35, pu + 0.8, 0.76, pq + 0.35); C.box(pu - 0.75, 0, pq - 0.3, pu - 0.7, 0.72, pq + 0.3); C.box(pu + 0.7, 0, pq - 0.3, pu + 0.75, 0.72, pq + 0.3); s.flush({ tier: 's', cast: true });
    C.solid(pu - 0.8, 0, pq - 0.35, pu + 0.8, 0.76, pq + 0.35);
    g.mat('paper', '#f4efe2'); C.box(pu - 0.35, 0.76, pq - 0.2, pu + 0.35, 0.79, pq + 0.2); s.flush({ tier: 'd' });
    scrawl(C, 'q', pq - 0.2, pu - 0.3, pu + 0.3, 0.79, 0, 1, 1, { salt: 77 });
    g.mat('paper', LV.vermilion); C.box(pu + 0.45, 0.76, pq - 0.15, pu + 0.7, 0.9, pq - 0.13); s.flush({ tier: 'd' });
    R.sigMark = piece(C, pu + 0.1, 0.795, pq + 0.05, (G) => { G.mat('plain', '#1E2A2B'); G.box(-0.12, 0, -0.004, 0.12, 0.002, 0.004); G.box(-0.05, 0, 0.012, 0.09, 0.002, 0.018); }, { hidden: true, radius: 0.3 });
    R.pet = { u: pu, q: pq };
    C.sign({ kind: 'notice', title: 'A LONGER NIGHT', lines: ['Ten hours of noon, not twelve.', 'Sign here.'] }, pu, 1.5, -0.08, [0, -1], { w: 0.7, h: 0.5 });
  } else if (R.rid === 'rota') {
    // the shared kettle on its shelf, the ladder chained to a rail with its sign-out slate
    g.mat('wood', '#8a7a5a'); C.box(T + 0.02, 1.6, 1.0, T + 0.32, 1.63, 2.4); s.flush({ tier: 's' });
    g.mat('cast', '#b8bcbc', { rough: -0.3 }); C.lathe(T + 0.17, 1.6, [[0, 1.63], [0.11, 1.63], [0.12, 1.75], [0.09, 1.85], [0, 1.86]], { segs: 10 }); s.flush({ tier: 'd' });
    C.prop('lovage.ctr-ladder', T, 0, 3.6, Math.PI / 2, { wood: '#8a7a5a', h: 2.6 }, { noCollide: true });
    g.mat('slate', LV.slate); C.box(T, 1.2, 4.3, T + 0.03, 1.6, 4.8); s.flush({ tier: 'd' }); scrawl(C, 'u', T, 4.35, 4.75, 1.52, 0.035, 1, 4, { salt: 91 });
  } else {
    // a herb shelf under a grow lamp, and a lemon and a bay in brass tubs either side of the middle bay
    g.mat('wood', '#8a6a48'); C.box(T + 0.02, 1.15, 1.0, T + 0.3, 1.18, 3.6); s.flush({ tier: 's' });
    for (let k = 0; k < 5; k++) C.prop('plant', T + 0.16, 1.18, 1.2 + k * 0.55, 0, { kind: 'herbs', size: 0.4, pot: LV.ivory }, { noCollide: true });
    g.mat('diffuser', '#fff0e0', { emissive: 3, lamp: true }); C.box(T + 0.05, 1.9, 1.0, T + 0.12, 1.94, 3.6); s.flush({ tier: 'd' });
    const mb = R.bays[Math.floor(R.bays.length / 2)];
    for (const du of [-1.1, 1.1]) { const u = (du < 0 ? mb.u0 : mb.u1) + du * 0.2; g.mat('cast', LV.brass, { rough: -0.25 }); C.lathe(u, 1.0, [[0, 0], [0.3, 0], [0.34, 0.5], [0.3, 0.52]], { segs: 12 }); s.flush({ tier: 'd' }); C.prop('plant', u, 0.5, 1.0, 0, { kind: 'broad', size: 1.5, pot: LV.brass }, { noCollide: true }); C.solid(u - 0.34, 0, 0.66, u + 0.34, 0.52, 1.34); }
  }
  // a birthday on a Low-deck block, one in four (Weighpost's is on the third day): a cucumber at every place
  const bday = info.band === 'low' && (((lotSeed(C) >>> 3) % 4 === 0) || (R.home && C.day === 3)) && open && R.runs && R.runs.length;
  if (bday) {
    const rn = R.runs[0];
    for (let u = rn[0] + 0.45; u < rn[1] - 0.3; u += 0.9) for (const sg of [-1, 1]) {
      C.prop('plate', u, 0.76, rn[2] + sg * 0.28, 0, { glaze: LV.ivory, r: 0.1 }, { noCollide: true });
      g.mat('glaze', '#4f8a3a'); C.cyl(u, 0.775, rn[2] + sg * 0.28, 0.025, 0.02, { segs: 8 }); C.cyl(u + 0.05, 0.775, rn[2] + sg * 0.26, 0.025, 0.02, { segs: 8 });
    }
    const cu = (rn[0] + rn[1]) / 2, cols9 = ['#E8644A', '#f6f2e6', '#2AA596', '#f6f2e6', '#E8C35A', '#f6f2e6', '#D9476E', '#f6f2e6', '#7D5BD0'];
    for (let k = 0; k < 9; k++) { g.mat('plain', cols9[k], { rough: -0.1 }); C.box(cu - 0.16, 0.76 + k * 0.014, rn[2] - 0.12, cu + 0.16, 0.774 + k * 0.014, rn[2] + 0.12); }
    s.flush({ tier: 'd' });
    R.bday = { u: cu, q: rn[2] };
  }
  await tick();
}
function lotSeed(C) { return C.lot.seed >>> 0; }

// People, things to use, sound, the zone.
function life(R) {
  const { C, hh, open, qc, uP, seats } = R, { W, D, info, rid, r } = C;
  const share = hh.share, tagsFor = (x) => (x.lit ? ['read', 'common'] : hh.meal ? ['eat', 'table', 'common'] : ['common']);
  // the seats: some taken, by the hour
  let n = 0;
  for (const x of seats) { if (!open || r.next() > share) continue; C.spot('sit', x.u, x.y || 0.46, x.q, x.a, { tags: tagsFor(x) }); n++; }
  for (const x of R.bench) if (open && r.next() < (C.hr >= 15.5 && C.hr < 19 ? 0.8 : 0.35)) C.spot('sit', x.u, 0.46, x.q, x.a, { tags: ['kids', 'read', 'common'] });
  if (open) {
    C.spot('counter', uP, 0, D - 0.95, Math.PI, { tags: ['common', 'serve', 'pass'] });
    C.spot('work', uP + 2.4, 0, D - 0.95, Math.PI, { tags: ['common', 'plate', 'fold'] });
    if (R.runs && R.runs.length) { const rn = R.runs[R.runs.length - 1]; C.spot('work', rn[1] - 0.6, 0, rn[2] - 0.74, 0, { tags: ['plate', 'fold', 'elders'] }); C.spot('work', rn[1] - 1.4, 0, rn[2] - 0.74, 0, { tags: ['plate', 'fold'] }); }
    for (let k = 0; k < 4; k++) C.spot('queue', uP - 3 + k * 0.1, 0, qc - 0.8 - k * 0.7, 0, { tags: ['common', 'queue'] });
    C.spot('stand', R.boardU, 0, D * 0.5 + 0.8, R.boardFar ? Math.PI / 2 : -Math.PI / 2, { tags: ['read', 'board', 'common'] });
    C.spot('chat', R.boardU + (R.boardFar ? 0.5 : -0.5), 0, D * 0.5 + 1.6, R.boardFar ? Math.PI / 2 + 0.6 : -Math.PI / 2 - 0.6, { tags: ['common'] });
    if (R.pet) for (let k = 0; k < 2; k++) C.spot('stand', R.pet.u - 0.4 + k * 0.8, 0, R.pet.q + 0.7, Math.PI, { tags: ['read', 'crews'] });
  }
  // walkways: in through every bay, along the front, along the aisle in front of the counter
  walkways(C, R.bays, 1.6, D - 3.1, W - 2.2);
  for (const rn of R.runs || []) C.path([[rn[1] + 0.8, 1.6], [rn[1] + 0.8, D - 3.1]], { width: 1.1 });
  C.path([[uP, D - 3.1], [uP, qc - 0.5]], { width: 1.2 });

  // lift a lid at the pass
  const lid = R.pots && R.pots.length ? (() => { const u = R.pots[(C.salt + 3) % R.pots.length], col = LIDS[((R.pots.indexOf(u)) + C.salt) % LIDS.length]; return { u, p: piece(C, u, 0.94 + 0.28, qc + 0.42, (G) => { G.mat('glaze', col); G.lathe(0, 0, [[0.19, 0], [0.17, 0.04], [0.06, 0.07], [0, 0.075]], { segs: 12 }); G.mat('cast', LV.brass); G.cyl(0, 0.07, 0, 0.022, 0.03, { segs: 6 }); }, { hidden: true, radius: 0.4 }) }; })() : null;
  C.interact({ u: uP, q: qc - 0.7, y: 1.1, radius: 2.0, prompt: open ? (WORDS.centrePrompt || 'Lift a lid') : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, info.hall, [C.pick(211, SHUT[rid] || SHUT.middling)]);
    const first = !gm.flags['hall:' + info.key];
    if (lid && lid.p) { lid.p.hide(false); lid.p.to(lid.u + 0.28, 0.94, qc + 0.12); }
    const today = 'Today at the ' + (WORDS.centre || 'Common') + ': ' + C.V.Dish + '. ' + C.V.line;
    if (first) {
      await say(gm, C.V.cook, [today, C.F(C.pick(213, LID_FIRST[rid] || LID_FIRST.middling))].concat(rid === 'shift' && hh.night ? [C.pick(215, NIGHT_KEEPER)] : []));
      custom(gm, 'Guest-right'); custom(gm, 'Lids');
      eatAt(gm, C, 'You lift a lid at ' + info.hall + ', ' + info.name + '.');
    } else { await say(gm, C.V.first, [today, C.pick(217 + Math.floor((gm.time || 0) / 7), LID_AGAIN)]); eatAt(gm, C, 'A second bowl at ' + info.hall + '.'); }
  } });
  // ask the keeper
  const years = 9 + (C.salt % 40);
  C.interact({ u: uP + 1.6, q: qc - 0.6, y: 1.4, radius: 1.6, kind: 'talk', prompt: open ? 'Ask ' + C.V.first + ' at the pass' : 'Knock at the shutter', onUse: (gm) => {
    if (!open) return say(gm, info.hall, ['No answer. A card in the hatch: ' + C.V.first.toUpperCase() + ' IS ASLEEP. SO SHOULD YOU BE.']);
    const k = (gm.flags['lovage.keeper:' + info.key] || 0); gm.flags['lovage.keeper:' + info.key] = k + 1;
    const pool = (KEEPER[rid] || KEEPER.middling).concat(KEEPER.all), line = C.F(pool[(k + C.salt) % pool.length], { years });
    custom(gm, 'Guest-right');
    return say(gm, C.V.cook, k === 0 ? [C.F(rid === 'rota' ? 'I am {cook}, on the rota for the pass this week. This is {hallIn}, deck {deck}.' : 'I am {cook}. This is {hallIn}, the Common of {block}, deck {deck}.', { hallIn: info.hall.replace(/^The /, 'the ') }), line] : [line]);
  } });
  // read the noticeboard
  C.interact({ u: R.boardU, q: D * 0.5 + 1.2, y: 1.5, radius: 1.8, prompt: 'Read the noticeboard', onUse: (gm) => say(gm, 'The noticeboard', R.notes) });
  // climb the ladder to the oldest notices
  C.interact({ u: R.boardU, q: D * 0.5 - 2.4, y: 2.0, radius: 1.3, prompt: 'Look at the top of the board', onUse: (gm) => say(gm, 'The noticeboard', [C.pick(219, ['At the top, out of reach without the ladder, the oldest notices: a lamps vote from three hundred years ago, the figures gone brown. Somebody has chalked the result beside it again.', 'Up by the brass rail, a notice for a sofa\'s Showing. The couple on it have grandchildren in the room.', 'The top row is lost things that were found. A ferrule, a top, a mitten. Nobody came for them, so they stay up as company.', 'At the top, a card so old the pins have rusted to brass: NOTHING ABOVE THIS LINE IS TO BE ANSWERED.'])]) });
  // sit at the lit table, or the homework bench
  const sitAt = R.lit ? seats.find((x) => x.lit && !x.stool) : R.bench[3];
  if (sitAt) C.interact({ u: sitAt.u, q: sitAt.q + (sitAt.a ? 0.5 : -0.5), y: 0.9, radius: 1.6, prompt: R.lit ? 'Sit at the lit table' : 'Sit at the homework bench', onUse: async (gm) => {
    const c = C.xz(sitAt.u, sitAt.q);
    if (gm.player && gm.player.sit) gm.player.sit({ x: c[0], y: 0.46, z: c[1], yaw: C.yawOf(sitAt.a) });
    custom(gm, R.lit ? 'Eight to eight' : 'Off the list');
    await say(gm, R.lit ? 'The lit tables' : 'The homework bench', [C.pick(221 + Math.floor((gm.time || 0) / 9), R.lit ? LIT_SIT : BENCH_SIT)].concat(R.lit && !R.litOn ? ['The panels are down to walk light now. The twelve hours are eight to eight, and the rents pay for exactly that.'] : []));
  } });
  // the brass plate
  C.interact({ u: R.bays[0].u1 + 0.1, q: -0.7, y: 1.5, radius: 1.4, prompt: 'Read the brass plate', onUse: (gm) => { custom(gm, 'The rents'); return say(gm, 'A brass plate', [C.F(PLATE[0]) + '. ' + PLATE[1], C.pick(223, ['Polished to a shine round the figures and dull at the edges, where nobody\'s thumb goes.', 'Somebody has scratched under it, very small: AND THE NIGHT? A clerk has scratched under that: SEE THE BOARD AT THE STATION.', 'The plate is warm from the court\'s lamps. It is the most polished thing in the block.', 'Nought point two two a head, every day. Under it in chalk: CHEAP AT THE PRICE. Under that: WHO ASKED YOU.'])]); } });
  // the region's own
  if (rid === 'dims') C.interact({ u: (R.boardFar ? 0.4 : 2.4) + 0.6, q: 1.4, y: 0.6, radius: 1.3, prompt: 'Look in the Take crate', onUse: (gm) => { custom(gm, 'Off the list'); return say(gm, 'The Take crate', [C.pick(225, TAKE)]); } });
  if (rid === 'shift') {
    C.interact({ u: T + 0.6, q: 2.6, y: 0.6, radius: 1.4, prompt: 'Look at the boots', onUse: (gm) => say(gm, 'By the door', [C.pick(227, BOOTS)]) });
    if (R.pet) C.interact({ u: R.pet.u, q: R.pet.q - 0.6, y: 1.0, radius: 1.5, prompt: (gm) => (gm.flags['lovage-petition'] ? 'Read the petition' : 'Read the petition, and sign it or not'), onUse: async (gm) => {
      const signed = !!gm.flags['lovage-petition'], day = Math.max(1, Math.min(4, (gm.clock && gm.clock.day) || C.day || 1)), count = PETITION_COUNT[day - 1] + (signed ? 1 : 0);
      find(gm, 'short-night');
      await say(gm, 'The petition table', [PETITION.head + ' ' + n0(count) + ' names. Two million needed by Thursday noon.', C.pick(229, PETITION.lines)]);
      if (signed) { if (R.sigMark) R.sigMark.hide(false); return say(gm, 'The petition table', PETITION.again); }
      if (!gm.ui || !gm.ui.choose) return;
      gm.busy++; let ch = null; try { ch = await gm.ui.choose('The petition', 'Sign it?', [{ label: 'Sign it', value: 'sign' }, { label: 'Leave it', value: 'leave' }]); } finally { gm.busy--; }
      if (ch === 'sign') { gm.flags['lovage-petition'] = info.key; persist(gm); if (R.sigMark) R.sigMark.hide(false); sfx(gm, 'chalk', { vol: 0.25 }); note(gm, C.pick(231, PETITION.signed) + ' ' + n0(count + 1) + '.', 'gain'); }
      else note(gm, 'You leave the pen on its chain. Nobody minds. Half the room has not signed it either, and says so.');
    } });
    if (R.sigMark) { const gm = C.game; if (gm && gm.flags && gm.flags['lovage-petition']) R.sigMark.hide(false); }
  }
  if (rid === 'rota') {
    const d1 = 100 + (C.salt * 7) % 240;
    C.interact({ u: W - 1.6, q: D / 2, y: 1.6, radius: 2.0, prompt: 'Read the rota board', onUse: async (gm) => {
      find(gm, 'the-question'); custom(gm, 'The Allotment Question'); custom(gm, 'Bid jointly');
      await say(gm, 'The rota board', [C.pick(233, ROTA.board).replace('{d1}', d1).replace('{d2}', d1 + 2), ROTA.question]);
      if (gm.flags['lovage.turn:' + info.key]) { if (R.turnMark) R.turnMark.hide(false); return say(gm, 'The rota board', ROTA.again); }
      gm.flags['lovage.turn:' + info.key] = true; persist(gm); if (R.turnMark) R.turnMark.hide(false); sfx(gm, 'chalk', { vol: 0.3 }); note(gm, C.pick(235, ROTA.turn), 'gain');
    } });
    const gm0 = C.game; if (R.turnMark && gm0 && gm0.flags && gm0.flags['lovage.turn:' + info.key]) R.turnMark.hide(false);
  }
  if (R.bday) C.interact({ u: R.bday.u, q: R.bday.q - 1.1, y: 1.0, radius: 1.8, prompt: 'Sit at the birthday table', onUse: (gm) => { find(gm, 'birthday-cucumber'); sfx(gm, 'applause', { vol: 0.3 }); return say(gm, 'A birthday', [C.pick(237, BIRTHDAY)]); } });
  // sound and the zone
  C.loop('murmur', W * 0.45, 1.2, D * 0.5, { vol: open ? 0.18 + share * 0.3 : 0.05, radius: 24, param: share });
  const sub = rid === 'shift' ? (hh.night ? 'the night table · the night keeper at the pass' : hh.daySleep ? 'the night table · quiet, the day sleepers' : 'the night table · open all hours')
    : !open ? 'the Common · shut until six' : rid === 'rota' ? 'the Turn Room · ' + info.name : rid === 'dims' ? 'the free table · the homework bench' : hh.meal ? 'the Mill table · ' + hh.meal : 'the free table · lit tables';
  zone(C, { place: R.Dr.place, sub, ambience: 'hall', reverb: 'tile', env: { exposure: rid === 'dims' ? 1.08 : 1.0, autoKey: rid === 'dims' ? 0.13 : 0.16, warmth: rid === 'dims' ? 0.4 : rid === 'shift' ? 0.18 : 0.26, bloom: 0.07 } });
  return n;
}

registerLot('centre.common', async (s, lot, plan, game, tick) => {
  const R = await buildCommon(s, lot, plan, game, tick);
  R.M.part('shell'); await courtEnd(R); R.M.part('end'); await longTables(R); R.M.part('tables'); await dressWalls(R); R.M.part('walls'); await counter(R); R.M.part('counter'); await boards(R); R.M.part('boards'); await corners(R); R.M.part('corners');
  const n = life(R);
  R.M.done(R.seats.length + ' seats, ' + n + ' taken, ' + (R.open ? R.hh.meal || 'open' : 'shut') + (R.store ? ', store' : ''));
});

export const place = { id: 'lovage-centre-common', name: 'Lovage: the Common', order: 3, always: true, build() {} };
