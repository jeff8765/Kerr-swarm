// Squall's Mill Room (content/drums/squall.md 5.1): the free Mill table, three meals a day, in every block of the Shore,
// the Walks, the Rows, the Quays and the Plots. Robots cook behind glass and the regulars run the room. Two long tables
// down the room in runs, the pass along the glass, the lid wall opposite the court bays, a hatch to the court, and in
// each region its own things at the door and at the far end.
import { registerLot, say, note } from '../../city/lots.js';
import { WORDS } from '../../core/content.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, timer, strips, mover, pose, scatter, SQ, T, FH, pick, rngOf, within, hhmm, found, custom, subtitle, cap, n0 } from './lots_centre_kit.js';
import { lidWall, drawArm } from './lots_centre_parts.js';
import { millDoor, millFar, millWords, prompts } from './lots_centre_mill_bays.js';
import { PROPS } from './lots_centre_props.js';

// the room's hours and its meals, by region: [open, shut] and extra meal spans beyond the drum's own
const HOURS = { shore: [6.5, 22], walks: [5.5, 21], rows: [6.5, 22], quays: [0, 24], plots: [6.5, 22] };
const MEALS = { shore: [[15.25, 16.5]], walks: [[5.5, 7]], quays: [[6.5, 7.6], [16.5, 17.6], [2, 3]], rows: [], plots: [] };
function isMeal(rid, h) { if ((h >= 6.9 && h < 8.9) || (h >= 12.2 && h < 14.4) || (h >= 18.2 && h < 20.9)) return true; for (const m of MEALS[rid] || []) if (h >= m[0] && h < m[1]) return true; return false; }
function isOpen(rid, h) { const o = HOURS[rid] || HOURS.rows; return o[1] - o[0] >= 24 || within(h, o[0], o[1]); }

// region dress: what the shell, the tables and the light are made of
function dress(C) {
  const sh = C.shop, rid = C.rid;
  const base = {
    wall: sh.wall || SQ.salt, dado: { h: 1.1, mat: 'tile', tint: sh.dado || SQ.slate }, floor: sh.floor || ['terrazzo', '#b8b2a6'], surf: 'tile',
    ceil: ['paint', '#eef1ec'], K: 3300, power: 2.2, top: '#e2dccc', frame: SQ.zinc, seat: SQ.rope, seatMat: 'wood', run: 8, back: false,
    post: sh.frame || SQ.harbour, lintel: sh.plinth || SQ.slate, beams: shadeHex(sh.wall || SQ.salt, 0.82), baffles: null, glow: '#f4fbff', bowl: ['#e9e6dc', '#c9d0cf', '#9fd0d6'],
  };
  if (rid === 'shore') Object.assign(base, { floor: ['tile', '#dfe7e4'], dado: { h: 1.3, mat: 'tile', tint: SQ.glass }, K: 4000, power: 2.7, top: '#e8e4d8', seat: '#e6dfcf', post: SQ.glass, lintel: SQ.coral, run: 8, bowl: ['#eef1ec', '#9fd0d6', '#d9643f'] });
  if (rid === 'walks') Object.assign(base, { floor: ['planks', '#b49a70'], surf: 'wood', dado: { h: 1.0, mat: 'planks', tint: '#9c8460' }, ceil: ['planks', '#c8b48e'], K: 4000, power: 2.4, top: '#d8c4a0', seat: SQ.rope, post: SQ.zinc, lintel: '#6d6a62', run: 12, beams: '#6d6a62', bowl: ['#d8ccb0', '#a39e93', '#e9e6dc'] });
  if (rid === 'rows') Object.assign(base, { floor: ['terrazzo', '#c0bbb0'], dado: { h: 1.05, mat: 'paint', tint: SQ.slate }, K: 3300, power: 2.2, top: '#e4dccb', seat: '#b8a07a', post: SQ.harbour, lintel: SQ.slate, run: 6.4, back: true, bowl: ['#eef1ec', '#2d5f70', '#c9d0cf'] });
  if (rid === 'quays') Object.assign(base, { floor: ['concrete', '#7f878b'], surf: 'stone', dado: { h: 1.2, mat: 'block', tint: '#2a3438' }, ceil: ['paint', '#5c6a72'], K: 3800, power: 2.3, top: '#c9c4b8', frame: SQ.deep, seat: '#8f9a9c', seatMat: 'brushed', post: SQ.coral, lintel: SQ.deep, run: 9, beams: SQ.deep, baffles: ['#3e4a50', SQ.deep, SQ.slate], bowl: ['#e2e6e4', '#d9643f', '#8f9a9c'] });
  if (rid === 'plots') Object.assign(base, { floor: ['rush', '#b8a070'], surf: 'felt', dado: { h: 1.0, mat: 'planks', tint: SQ.rope }, ceil: ['paint', '#e6e2d4'], K: 2900, power: 1.3, top: '#d8cfae', seat: SQ.rope, post: SQ.kelp, lintel: '#46452c', run: 7, back: true, beams: SQ.kelp, glow: '#fff3dc', bowl: ['#e8e2cc', '#5b5a3a', '#c8a878'] });
  return base;
}

registerLot('centre.millroom', async (s, lot, plan, game, tick0) => {
  const tm = timer(tick0, s), tick = tm.tick;
  const C = centre(s, lot, plan, game), { g, W, D, info, rid } = C, R = dress(C), h = C.hr;
  const open = isOpen(rid, h), meal = open && isMeal(rid, h);
  C.open = open; C.meal = meal; C.R = R;
  const lit = open ? 1 : 0.22;
  // ---- the shell
  const uC0 = C.uC[0], uC1 = C.uC[1];
  C.floor(0, 0, W, D, 0, R.floor[0], R.floor[1], { surf: R.surf });
  C.ceiling(0, 0, W, D, FH, R.ceil[0], R.ceil[1]);
  // the court bays: tall square openings between painted posts, one of them the hatch
  const bw = 3.0, gap = 0.7, ua = uC0 + 0.6, ub = uC1 - 0.6;
  const nb = Math.max(1, Math.floor((ub - ua + gap) / (bw + gap))), w = (ub - ua + gap) / nb - gap;
  const bays = []; for (let i = 0; i < nb; i++) { const u0 = ua + i * (w + gap); bays.push({ u0, u1: u0 + w, um: u0 + w / 2 }); }
  const hatchI = nb > 2 ? nb - 1 : -1;
  C.bays = bays;
  const wallO = { t: T, tint: R.wall, mat: 'plaster', dado: R.dado };
  C.wallU(T / 2, 0, W, 0, FH, Object.assign({}, wallO, { openings: bays.map((b, i) => (i === hatchI ? { at: b.u0, w: b.u1 - b.u0, h: 1.25, sill: 0.95 } : { at: b.u0, w: b.u1 - b.u0, h: 2.8 })), outer: { mat: 'plaster', tint: mixHex(C.fin.tint || R.wall, R.wall, 0.4) } }));
  const kU = C.kU, gl = kU ? [kU[0] + 0.7, kU[1] - 0.7] : null;
  C.wallU(D - T / 2, 0, W, 0, FH, Object.assign({}, wallO, { openings: gl ? [{ at: gl[0], w: gl[1] - gl[0], h: 1.75, sill: 0.95 }] : [] }));
  for (const u of [T / 2, W - T / 2]) C.wallQ(u, T, D - T, 0, FH, wallO);
  await tick();
  // posts, lintels and slate sills round the bays; a zinc rail along the top of the dado
  for (const b of bays) {
    g.mat('paint', R.post); C.box(b.u0 - 0.16, 0, -0.05, b.u0, 2.8, T + 0.05, { bevel: 0.012 }); C.box(b.u1, 0, -0.05, b.u1 + 0.16, 2.8, T + 0.05, { bevel: 0.012 });
    g.mat('paint', R.lintel); C.box(b.u0 - 0.22, 2.8, -0.07, b.u1 + 0.22, 3.02, T + 0.07, { bevel: 0.015 });
    g.mat('stone', SQ.slate); C.box(b.u0, 0, -0.03, b.u1, 0.025, T + 0.02, { faces: 'Y' });
    s.flush({ tier: 's', cast: true });
    C.solid(b.u0 - 0.16, 0, -0.05, b.u0, 2.8, T + 0.05); C.solid(b.u1, 0, -0.05, b.u1 + 0.16, 2.8, T + 0.05);
  }
  if (hatchI >= 0) {
    const b = bays[hatchI];
    g.mat('stone', SQ.slate); C.box(b.u0, 0.92, -0.18, b.u1, 0.97, T + 0.25, { bevel: 0.01 });
    g.mat('brushed', SQ.zinc); for (let y = 2.22; y < 2.78; y += 0.07) C.box(b.u0 + 0.02, y, T * 0.5 - 0.02, b.u1 - 0.02, y + 0.05, T * 0.5 + 0.02);
    s.flush({ tier: 's', cast: true });
    C.solid(b.u0, 0, -0.18, b.u1, 0.97, T + 0.25);
  }
  g.mat('brushed', SQ.zinc); C.box(0.3, R.dado.h, D - T - 0.02, W - 0.3, R.dado.h + 0.04, D - T, { faces: 'qy' }); s.flush({ tier: 's' });
  // beams across the room, a duct along the back, felt baffles in the Quays
  g.mat('paint', R.beams); for (let u = 4; u < W - 1; u += 4) C.box(u - 0.08, FH - 0.28, T, u + 0.08, FH, D - T); s.flush({ tier: 's' });
  g.mat('brushed', mixHex(SQ.zinc, R.wall, 0.3)); C.box(0.4, FH - 0.6, D - 1.5, W - 0.4, FH - 0.32, D - 1.0, { bevel: 0.02 }); s.flush({ tier: 's' });
  if (R.baffles) { let i = 0; for (let u = 2; u < W - 1; u += 2.6, i++) { g.mat('felt', R.baffles[i % R.baffles.length]); C.box(u - 0.04, FH - 0.7, 1.0, u + 0.04, FH - 0.3, D - 1.0, { bevel: 0.02 }); if (i % 8 === 7) s.flush({ tier: 's' }); } s.flush({ tier: 's' }); }
  // the fascia over the middle bay, on the court side
  { const m = bays[Math.floor((bays.length - (hatchI >= 0 ? 1 : 0)) / 2)] || bays[0]; C.sign({ kind: 'fascia', text: info.hall, sub: millWords.fasciaSub(C), palette: C.shop.sign || [SQ.glass, SQ.deep, SQ.harbour] }, m.um, 3.12, -0.08, [0, -1], { w: Math.min(3.6, m.u1 - m.u0 + 0.8), h: 0.32, glow: 0.7 }); }
  await tick();

  // ---- the lid wall: on the back wall from the door end to the kitchen glass, seen from the court through the bays
  const lw1 = kU ? Math.max(6, gl[0] - 0.5) : Math.min(W * 0.35, 20);
  const people = Math.round(info.people || 3000), out = !open ? C.r.i(0, 6) : meal ? people * C.r.f(0.08, 0.12) : people * C.r.f(0.01, 0.025);
  const guestTaken = !!(game.flags && game.flags['sqlid:' + info.key]);
  C.lids = lidWall(C, { n: people, u0: 0.7, u1: lw1, q: D - T, face: -1, out, wave: rid === 'shore', y0: 0.66, y1: 2.6, guestHook: guestTaken });
  // the GUEST lid you take: drawn on its own so it can leave the wall
  const gp = C.lids.lidAt(0);
  C.guestLid = mover(C, gp[0], gp[1], D - T - 0.06, Math.PI, (G) => { G.mat('glaze', SQ.coral, { rough: -0.2 }); G.push(); G.rotX(-Math.PI / 2); G.lathe(0, 0, [[0.046, 0], [0.026, 0.017], [0, 0.021]], { segs: 8, capBottom: false, capTop: false }); G.pop(); }, { radius: 0.4 });
  if (guestTaken && C.guestLid) C.guestLid.hide(true);
  C.light({ at: [0.9, 3.05, D - 0.9], to: [lw1 - 0.2, 3.05, D - 0.9], type: 'tube', color: open ? '#fff4e4' : '#ffe8d0', power: 2.2 * lit, range: 4.2, radius: 0.5, lamp: true, clip: C.clip });
  await tick();

  // ---- the kitchen behind the glass, and the pass in front of it
  await kitchen(C, tick);
  await tick();
  // ---- the tables
  await tables(C, tick);
  await tick();
  // ---- the region's things: at the door end, and at the far end
  await millDoor(C, tick);
  await millFar(C, tick);
  await tick();
  // ---- light: strips over the two table rows, a glow for the room
  const tq = C.tq;
  strips(C, [[2.5, W - 2.5, tq[0]], [2.5, W - 2.5, tq[1]]], { y: rid === 'plots' ? 2.35 : 2.7, top: FH - 0.28, color: mixHex('#ffffff', rid === 'plots' ? '#ffd9a8' : rid === 'rows' ? '#ffeccc' : '#e8f6ff', 0.5), power: R.power * lit, range: 6.2, seg: 28, fixture: 3.8, glow: R.glow });
  C.glowBox(0, 0, 0, W, FH, D, { sky: mixHex(R.wall, '#ffffff', 0.4), ground: shadeHex(R.floor[1], 0.9), power: 0.32 + 0.3 * lit });
  // ---- people, the way in, sound, the zone, the prompts
  walkways(C);
  people_(C);
  prompts(C);
  s.loop('murmur', ...C.pt(W / 2, 1.2, D / 2), { vol: open ? (meal ? 0.55 : 0.25) : 0.06, radius: 30, param: meal ? 0.6 : 0.3 });
  if (open) scatter(C, { names: ['lid-up', 'lid-down', 'cup', 'plate', 'cutlery'], every: [1.6, 4.5], vol: meal ? 0.32 : 0.18, near: 18, at: () => [C.r.f(3, W - 3), 0.8, C.tq[C.r.i(0, 1)]] });
  C.zone(0, W, { place: 'squall-millroom', name: cap(info.hall), sub: millWords.zoneSub(C), bed: 'hall', reverb: 'room' });
  tm.log('centre.millroom', { cell: info.key, rid, W: Math.round(W), open, meal });
  void n0; void hhmm; void pick; void rngOf; void found; void custom; void say; void note; void subtitle; void WORDS; void PROPS;
});

export const place = { id: 'squall-lots-centre-mill', name: 'Squall: the Mill Room', order: 2, always: true, build() {} };

// ---------------------------------------------------------------------------------------------------------------
// The kitchen in the plan's box behind the back wall: two robot arms over the hotplates, a lid washer, the minder; the
// glass screen in the back wall; the pass along the glass on the room's side.
// ---------------------------------------------------------------------------------------------------------------
async function kitchen(C, tick) {
  const { g, s, D, R, kU, W } = C, open = C.open;
  const k0 = kU ? kU[0] : W - 12, k1 = kU ? kU[1] : W - 1.5, kq1 = kU ? C.kp.q1 : D, gl = kU ? [k0 + 0.7, k1 - 0.7] : [k0, k1];
  C.passU = [gl[0] + 0.5, gl[1] - 0.5]; C.passQ = D - 1.25;
  if (kU) {
    const kc = C.cl(k0, -0.3, D - 0.4, k1, FH + 0.1, kq1, 0.05);
    C.floor(k0, D, k1, kq1, 0, 'tile', '#c9cfcc'); C.ceiling(k0, D, k1, kq1, FH, 'paint', '#eef1ec');
    const wo = { t: T, mat: 'tile', tint: '#eef1ec', dado: { h: 1.2, mat: 'tile', tint: SQ.glass } };
    C.wallU(kq1 - T / 2, k0, k1, 0, FH, wo); C.wallQ(k0 + T / 2, D, kq1 - T, 0, FH, wo); C.wallQ(k1 - T / 2, D, kq1 - T, 0, FH, wo);
    // the glass: panes between zinc mullions
    const np = Math.max(2, Math.round((gl[1] - gl[0]) / 2.8));
    g.mat('brushed', SQ.zinc, { rough: 0.2 });
    for (let i = 0; i <= np; i++) { const u = gl[0] + (gl[1] - gl[0]) * i / np; C.box(u - 0.04, 0.95, D - T * 0.75, u + 0.04, 2.7, D - T * 0.25); }
    C.box(gl[0], 0.9, D - T, gl[1], 0.97, D, { bevel: 0.01 });
    s.flush({ tier: 's', cast: true });
    for (let i = 0; i < np; i++) { const a = gl[0] + (gl[1] - gl[0]) * i / np + 0.04, b = gl[0] + (gl[1] - gl[0]) * (i + 1) / np - 0.04; C.glass(a, 0.97, D - T / 2, b, 2.7, D - T / 2, { tint: '#dff2f2', opacity: 0.12 }); }
    await tick();
    // the range along the back of the box: a steel counter, eight hotplates, pots under lids, one plate searing
    const ra = k0 + 1.2, rb = k1 - 4.2, rq = kq1 - 0.95;
    g.mat('brushed', '#c3c8c6', { rough: 0.25 }); C.box(ra, 0, rq, rb, 0.9, kq1 - T, { bevel: 0.01, aoBottom: 0.6 }); s.flush({ tier: 's', cast: true }); C.solid(ra, 0, rq, rb, 0.9, kq1 - T);
    const plates = []; for (let u = ra + 0.6; u < rb - 0.4; u += (rb - ra - 1) / 7.01) plates.push(u);
    g.mat('cast', '#2a2c2e'); for (const u of plates) C.cyl(u, 0.9, rq + 0.42, 0.17, 0.014, { segs: 10 }); s.flush({ tier: 'd' });
    if (open) { g.mat('cast', '#ff6a3a', { emissive: 2.0, lamp: true }); C.cyl(plates[plates.length - 2], 0.915, rq + 0.42, 0.13, 0.003, { segs: 10 }); s.flush({ tier: 'd', cast: false }); }
    plates.forEach((u, i) => { if (i % 2 === 0 || i === plates.length - 1) return; C.prop('lots-halls.pot', u, 0.914, rq + 0.42, 0, { r: 0.16, h: 0.3 }, { noCollide: true }); });
    // the hood over it, lit underneath
    g.mat('brushed', '#b5bbb9', { rough: 0.2 }); C.box(ra - 0.1, 2.25, rq - 0.15, rb + 0.1, 2.75, kq1 - T, { bevel: 0.02 }); s.flush({ tier: 's' });
    g.mat('diffuser', '#f6fbff', { emissive: open ? 3 : 0.3, lamp: true }); C.box(ra + 0.2, 2.24, rq, rb - 0.2, 2.25, kq1 - 0.4, { faces: 'y' }); s.flush({ tier: 'd', cast: false });
    // the lid washer at the far end: a steel cabinet with a slot, lids on a drying rack, a crate of lids waiting
    const lw = k1 - 3.9;
    g.mat('brushed', '#aeb5b4', { rough: 0.25 }); C.box(lw, 0, kq1 - 1.4, lw + 1.6, 1.5, kq1 - T, { bevel: 0.02 }); s.flush({ tier: 's', cast: true }); C.solid(lw, 0, kq1 - 1.4, lw + 1.6, 1.5, kq1 - T);
    g.mat('cast', SQ.deep); C.box(lw + 0.25, 0.9, kq1 - 1.41, lw + 1.35, 1.2, kq1 - 1.39); g.mat('diffuser', '#9fffe0', { emissive: open ? 3 : 0, lamp: true }); C.box(lw + 1.42, 1.32, kq1 - 1.415, lw + 1.5, 1.4, kq1 - 1.4); s.flush({ tier: 'd' });
    for (let i = 0; i < 4; i++) C.prop('squall.lids', lw + 1.95 + (i % 2) * 0.3, 0.9 + Math.floor(i / 2) * 0.32, kq1 - 0.6, 0, { n: 9, glaze: C.R.bowl[i % 3] }, { noCollide: true });
    g.mat('brushed', SQ.zinc); C.box(lw + 1.75, 0, kq1 - 0.95, k1 - 0.3, 0.9, kq1 - T); s.flush({ tier: 's', cast: true }); C.solid(lw + 1.75, 0, kq1 - 0.95, k1 - 0.3, 0.9, kq1 - T);
    // shelves of lidded bowls on the end wall
    g.mat('brushed', SQ.zinc); for (const y of [1.2, 1.65, 2.1]) C.box(k0 + T, y, D + 0.6, k0 + T + 0.38, y + 0.03, kq1 - 1.2); s.flush({ tier: 's' });
    for (let i = 0; i < 9; i++) C.prop('squall.bowl', k0 + T + 0.19, 1.23 + (i % 3) * 0.45, D + 0.9 + Math.floor(i / 3) * 1.2, 0, { glaze: C.R.bowl[i % 3] }, { noCollide: true });
    // the two arms, on plinths between the range and the glass
    C.arms = [];
    for (const f of [0.3, 0.68]) {
      const u = ra + (rb - ra) * f, q = D + 1.9;
      g.mat('brushed', SQ.zinc); C.box(u - 0.35, 0, q - 0.35, u + 0.35, 0.9, q + 0.35, { bevel: 0.015 }); s.flush({ tier: 's', cast: true }); C.solid(u - 0.35, 0, q - 0.35, u + 0.35, 0.9, q + 0.35);
      const arm = mover(C, u, 0.9, q, 0, (G) => drawArm(G, { body: '#e8eae6', joint: SQ.slate, reach: 0.95, lid: C.R.bowl[1] }), { radius: 1.6 });
      if (arm) C.arms.push({ m: arm, u, q, phase: f * 7.1, rate: 0.55 + f * 0.3 });
    }
    // the minder's place behind the glass, a stool
    C.prop('stool', gl[0] + 1.6, 0, D + 0.8, 0, { h: 0.66, wood: '#8f9a9c' });
    C.s.spot('work', ...(() => { const c = C.xz(gl[0] + 2.4, D + 1.0); return [c[0], 0, c[1]]; })(), C.yaw(Math.PI), { tags: ['plate', 'mill', 'minder'] });
    for (const f of [0.28, 0.72]) C.light({ at: [k0 + (k1 - k0) * f, FH - 0.2, D + (kq1 - D) * 0.45], type: 'point', color: '#f4fbff', power: (open ? 7 : 1.0), range: 8.5, lamp: true, clip: kc });
    C.loop('kitchen', (k0 + k1) / 2, 1.2, D + 2.5, { vol: open ? 0.28 : 0.04, radius: 14 });
    // the arms turn between the hotplates and the pass while the room is open
    if (open && C.arms.length) {
      let t = 0;
      s.every((dt) => {
        t += dt;
        for (const a of C.arms) {
          const x = Math.sin(t * a.rate + a.phase), y = Math.max(-1, Math.min(1, x * 1.6));
          a.m.turn(C.yaw(Math.PI * 0.5 + y * 1.2) );
          pose(C, a.m, a.u, 0.9 + Math.max(0, Math.sin(t * a.rate * 2 + a.phase)) * 0.04, a.q);
        }
      });
    } else for (const a of C.arms) a.m.turn(C.yaw(Math.PI));
  }
  // the pass along the glass on the room's side: a slate-topped counter, lids in stacks, bowls waiting under lids
  const pa = C.passU[0], pb = C.passU[1], pq = C.passQ;
  g.mat('paint', C.R.lintel); C.box(pa, 0, pq - 0.3, pb, 0.88, pq + 0.3, { bevel: 0.012, aoBottom: 0.6 });
  g.mat('stone', SQ.slate); C.box(pa - 0.05, 0.88, pq - 0.34, pb + 0.05, 0.93, pq + 0.34, { bevel: 0.012 });
  s.flush({ tier: 's', cast: true }); C.solid(pa, 0, pq - 0.34, pb, 0.93, pq + 0.34);
  const nb = C.open ? (C.meal ? 18 : 7) : 0, r = C.r;
  for (let i = 0; i < nb; i++) C.prop('squall.bowl', pa + 0.5 + r.f(0, pb - pa - 1), 0.93, pq + r.f(-0.15, 0.15), r.f(0, 3), { glaze: C.R.bowl[r.i(0, 2)], lid: C.R.bowl[r.i(0, 2)] }, { noCollide: true });
  for (let u = pa + 0.4; u < pb; u += 2.6) C.prop('squall.lids', u, 0.93, pq + 0.15, 0, { n: 6 + r.i(0, 5), glaze: C.R.bowl[r.i(0, 2)] }, { noCollide: true });
  C.prop('squall.nine', (pa + pb) / 2 + 0.4, 0.93, pq - 0.1, 0.4, {}, { noCollide: true });
  C.light({ at: [pa + 0.3, 2.95, pq], to: [pb - 0.3, 2.95, pq], type: 'tube', color: '#fff6e8', power: (C.open ? 2.4 : 0.5), range: 3.6, radius: 0.5, lamp: true, clip: C.clip });
}

// ---------------------------------------------------------------------------------------------------------------
// Two long tables down the room in runs, benches either side, what is on them by the hour.
// ---------------------------------------------------------------------------------------------------------------
async function tables(C, tick) {
  const { R, W, D, r, rid } = C, tq = [4.3, 9.2]; C.tq = tq; C.seats = []; C.jugs = [];
  const u0 = 2.4, u1 = W - 2.2, gapL = 1.6, rl = R.run;
  const n = Math.max(1, Math.round((u1 - u0 + gapL) / (rl + gapL))), run = (u1 - u0 + gapL) / n - gapL;
  C.runs = [];
  const eating = C.open ? (C.meal ? 0.55 : 0.12) : 0;
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < n; i++) {
      const a = u0 + i * (run + gapL), b = a + run, um = (a + b) / 2, q = tq[row];
      C.runs.push({ a, b, q, row });
      C.prop('squall.table', um, 0, q, 0, { len: run, top: R.top, frame: R.frame });
      for (const sd of [-1, 1]) {
        const bq = q + sd * 0.74, back = R.back;
        C.prop('squall.bench', um, 0, bq, sd < 0 ? 0 : Math.PI, { len: run - 0.1, seat: R.seat, frame: R.frame, back, mat: R.seatMat }, { noSpots: true });
        for (let u = a + 0.45; u < b - 0.3; u += 0.72) {
          const fa = sd < 0 ? 0 : Math.PI;
          const sp = C.spot('sit', u, 0.45, bq, fa, { tags: ['hall', 'eat', 'table', 'mill'] }); C.seats.push({ u, q: bq, a: fa, tq: q, spot: sp });
          if (r.chance(eating)) C.prop('squall.bowl', u + r.f(-0.08, 0.08), 0.75, q + sd * 0.24, r.f(0, 3), { glaze: R.bowl[r.i(0, 2)], lid: R.bowl[r.i(0, 2)], open: r.chance(0.3) }, { noCollide: true });
        }
      }
      // down the middle of each run: jugs, the Nine, and the region's own
      for (let u = a + 1.2; u < b - 0.8; u += 2.8) { C.prop('squall.jug', u, 0.75, q + r.f(-0.05, 0.05), r.f(0, 3), { glaze: r.chance(0.5) ? SQ.salt : R.bowl[1] }, { noCollide: true }); C.jugs.push([u, q]); }
      C.prop('squall.nine', um + 0.3, 0.75, q, r.f(0, 3), {}, { noCollide: true });
      if (rid === 'plots') for (let u = a + 2.4; u < b - 1; u += 3.6) C.prop('squall.cress', u, 0.75, q, 0, { leaf: r.chance(0.5) ? '#8cbf4a' : '#a6c85a' }, { noCollide: true });
      if (rid === 'walks') for (let k = 0; k < 2; k++) C.prop('crate', a + 0.6 + r.f(0, run - 1.2), 0.75, q + (r.chance(0.5) ? -0.22 : 0.22), r.f(-0.3, 0.3), { w: 0.26, h: 0.02, d: 0.2, wood: SQ.board }, { noCollide: true });
      if (rid === 'rows' && i % 2 === 0) C.prop('squall.highchair', b + 0.35, 0, q, -Math.PI / 2, { wood: '#c8b088' });
    }
    await tick();
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Walkways: three aisles down the room, in from every bay, across at the gaps between runs.
// ---------------------------------------------------------------------------------------------------------------
function walkways(C) {
  const { W, D } = C, line = (q) => { const pts = []; for (let u = 1.2; u <= W - 1.2 + 0.01; u += 3) pts.push([Math.min(u, W - 1.2), q]); C.path(pts, { width: 1.3 }); };
  const qa = [1.7, (C.tq[0] + C.tq[1]) / 2, D - 2.2];
  for (const q of qa) line(q);
  C.bays.forEach((b) => C.path([[b.um, -0.8], [b.um, 0.9], [b.um, qa[0]]], { width: 1.6 }));
  const gaps = [];
  for (const rn of C.runs) if (rn.row === 0) gaps.push(rn.b + 0.8);
  gaps.pop();
  for (const u of [1.3].concat(gaps)) C.path([[u, qa[0]], [u, qa[1]], [u, qa[2]]], { width: 1.1 });
  C.path([[(C.passU[0] + C.passU[1]) / 2, qa[2]], [(C.passU[0] + C.passU[1]) / 2, C.passQ - 0.9]], { width: 1.2 });
}

// ---------------------------------------------------------------------------------------------------------------
// People who work the room: regulars at the pass and the hatch, one wiping, one sweeping, a queue at the pass.
// ---------------------------------------------------------------------------------------------------------------
function people_(C) {
  const { D, W } = C, pa = C.passU[0], pb = C.passU[1];
  if (!C.open) { if (C.hr >= 21 || C.hr < 6.5) C.spot('work', W * 0.6, 0, C.tq[0] + 1.6, Math.PI / 2, { tags: ['sweep', 'mill'] }); return; }
  for (const f of [0.3, 0.7]) C.spot('counter', pa + (pb - pa) * f, 0, D - 0.55, Math.PI, { tags: ['serve', 'mill', 'lids'] });
  for (let k = 0; k < (C.meal ? 4 : 2); k++) C.spot('queue', pa + 1 + k * 0.7, 0, C.passQ - 1.0, 0, { tags: ['mill', 'queue'] });
  C.spot('work', C.r.f(4, W - 4), 0, (C.tq[0] + C.tq[1]) / 2, Math.PI / 2, { tags: ['wash', 'mill', 'wipe'] });
  if (!C.meal) C.spot('work', C.r.f(4, W - 4), 0, 1.6, -Math.PI / 2, { tags: ['sweep', 'mill'] });
  const hb = C.bays[C.bays.length - 1];
  if (C.bays.length > 2) {
    C.spot('counter', hb.um, 0, 0.9, Math.PI, { tags: ['serve', 'mill', 'hatch'] });
    if (C.hr > 8 && C.hr < 19) for (let k = 0; k < 2; k++) C.spot('play', hb.um - 0.5 + k, 0, -0.75, 0, { tags: ['kids', 'hatch'] });
  }
}
