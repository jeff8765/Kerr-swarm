// Squall's Mill Room: what each region keeps at the door end and the far end, the signs, and everything the player can use
// (lift the lid, sit anywhere, the lid wall, the jug, the hatch, the robots, the slate, the rota and the region's own).
import { WORDS } from '../../core/content.js';
import { shadeHex } from '../../core/util.js';
import { SQ, FH, T, pick, found, custom, subtitle, mover, pose, cap, n0 } from './lots_centre_kit.js';
import { say, note } from '../../city/lots.js';
import { MINDER, MINDER_REGION, SAT, LID_WALL, LID_WALL_MORE, WAVE_LID, SHUT, JUG, HATCH, ROBOTS, SLATE, SLATE_READ, BOARDS, RACK, OLD_BOARD, ORDERS, GONG_PLATE, DRAW, CARDS, CLOCK, RICE, SEEDS, MARROW, ROTA } from './lots_centre_words.js';

export const millWords = {
  fasciaSub(C) { return { shore: 'lids on · second sitting 15:15', walks: 'from 05:30 · the gong at six', rows: 'children at the hatch first', quays: 'open all hours · two sittings', plots: 'cress on the tables' }[C.rid] || 'lids on'; },
  zoneSub(C) { return 'the Mill table · ' + C.info.name; },
};
// how many days to the draw on this day of the calendar
function drawDays(C) { return Math.max(39, 41 - Math.max(0, (C.day || 1) - 1)); }

// ---------------------------------------------------------------------------------------------------------------
// The door end: the court end wall (u = 0), between the wall and the first table, and what hangs above it.
// ---------------------------------------------------------------------------------------------------------------
export async function millDoor(C, tick) {
  const { g, s, D, rid, r } = C, u = T + 0.02;
  C.region = {};
  if (rid === 'shore') {
    // the board rack against the end wall, robes on hooks over it, a towel rail and the sand tray at the bays
    const n = 5 + r.i(0, 3), cols = [SQ.yellow, SQ.coral, SQ.glass, SQ.salt, SQ.keep, '#e8d8b8'];
    C.prop('squall.rack', u + 0.36, 0, D * 0.5, Math.PI / 2, { n, cols: r.shuffle ? r.shuffle(cols.slice()) : cols });
    const names = []; for (let i = 0; i < n; i++) names.push(pick(C.lot.seed, 40 + i, BOARDS)); C.region.names = Array.from(new Set(names));
    for (let i = 0; i < 4; i++) C.prop('squall.robe', u + 0.04, 0.5, D * 0.5 - 1.6 + i * 0.95 + (i > 1 ? 0.4 : 0) - n * 0.0, Math.PI / 2, { col: [SQ.salt, SQ.fog, SQ.glass, '#e6dccb'][i] }, { noCollide: true });
    g.mat('brushed', SQ.zinc); C.tube([[u + 0.25, 1.1, 1.2], [u + 0.25, 1.1, 2.9]], 0.02, { segs: 6 }); for (const q of [1.2, 2.9]) C.box(u, 1.08, q - 0.02, u + 0.27, 1.12, q + 0.02);
    g.mat('weave', SQ.fog); C.sheet([u + 0.27, 1.12, 1.4], [u + 0.27, 1.12, 2.0], [u + 0.29, 0.55, 2.0], [u + 0.29, 0.55, 1.4], { sag: 0.01, ripple: 0.02, nu: 2, nv: 2 });
    g.mat('weave', SQ.glass); C.sheet([u + 0.27, 1.12, 2.1], [u + 0.27, 1.12, 2.7], [u + 0.29, 0.62, 2.7], [u + 0.29, 0.62, 2.1], { sag: 0.01, ripple: 0.02, nu: 2, nv: 2 });
    s.flush({ tier: 's', cast: false });
    const b0 = C.bays[0]; g.mat('cast', SQ.slate); C.box(b0.u0 + 0.2, 0, T + 0.15, b0.u1 - 0.2, 0.06, T + 0.75, { bevel: 0.02 });
    g.mat('soil', '#d8c8a0'); C.box(b0.u0 + 0.28, 0.06, T + 0.22, b0.u1 - 0.28, 0.065, T + 0.68, { faces: 'Y' }); s.flush({ tier: 's' });
    C.region.rack = [u + 0.6, D * 0.5];
  } else if (rid === 'walks') {
    // cord coils and aprons on pegs along the end wall, arm guards on a shelf, a bin of order slates
    for (let i = 0; i < 6; i++) C.prop('squall.coil', u + 0.02, 0, 1.6 + i * 0.75, Math.PI / 2, { col: [SQ.rope, '#9c8460', SQ.coral, SQ.rope][i % 4], r: 0.16 + (i % 3) * 0.03 }, { noCollide: true });
    for (let i = 0; i < 4; i++) C.prop('squall.robe', u + 0.04, 0.3, 6.6 + i * 0.7, Math.PI / 2, { col: ['#6d6a62', SQ.slate, '#8a7a5a', SQ.harbour][i] }, { noCollide: true });
    g.mat('wood', '#7a6a50'); C.box(u, 1.5, 9.8, u + 0.32, 1.53, 12.4); s.flush({ tier: 's' });
    for (let i = 0; i < 6; i++) C.prop('crate', u + 0.16, 1.53, 10.0 + i * 0.4, Math.PI / 2, { w: 0.3, h: 0.08, d: 0.14, wood: '#c8a878' }, { noCollide: true });
    C.prop('crate', u + 0.5, 0, 12.6, 0, { w: 0.5, h: 0.5, d: 0.4, wood: '#6d5a3e' });
    C.region.coils = [u + 0.6, 3.5];
  } else if (rid === 'rows') {
    // prams parked along the end wall, two more high chairs, a hook of bibs; the low table goes by the hatch
    for (let i = 0; i < 3; i++) C.prop('squall.pram', u + 0.5, 0, 2.2 + i * 1.1, Math.PI / 2, { col: [SQ.harbour, SQ.coral, SQ.slate, SQ.kelp][(i + C.salt) % 4] });
    for (let i = 0; i < 2; i++) C.prop('squall.highchair', u + 0.4, 0, 6.4 + i * 0.6, Math.PI / 2, { wood: '#c8b088' });
    const hb = C.bays[C.bays.length - 1], lu = hb.um, lq = 2.45;
    g.mat('wood', '#d8c4a0'); C.box(lu - 1.1, 0.46, lq - 0.28, lu + 1.1, 0.5, lq + 0.28, { bevel: 0.01 });
    g.mat('paint', SQ.coral); for (const du of [-1.0, 1.0]) for (const dq of [-0.22, 0.22]) C.box(lu + du - 0.02, 0, lq + dq - 0.02, lu + du + 0.02, 0.46, lq + dq + 0.02);
    s.flush({ tier: 's', cast: true }); C.solid(lu - 1.1, 0, lq - 0.28, lu + 1.1, 0.5, lq + 0.28);
    for (let i = 0; i < 4; i++) { const su = lu - 0.75 + i * 0.5; C.prop('stool', su, 0, lq + 0.52, 0, { h: 0.3, wood: [SQ.yellow, SQ.glass, SQ.coral, SQ.salt][i] }); C.spot('sit', su, 0.3, lq + 0.52, Math.PI, { tags: ['kids', 'eat', 'mill'] }); }
    for (let i = 0; i < 3; i++) C.prop('squall.bowl', lu - 0.6 + i * 0.6, 0.5, lq, 0, { glaze: [SQ.yellow, SQ.glass, SQ.coral][i] }, { noCollide: true });
  } else if (rid === 'quays') {
    // the rice-ball basket by the bays, overalls on hooks, a crate of cab flasks
    const b0 = C.bays[0];
    g.mat('weave', SQ.rope); C.lathe(b0.u0 + 0.6, T + 0.7, [[0.22, 0.6], [0.3, 0.9], [0.3, 0.92]], { segs: 10, capTop: false });
    g.mat('paper', '#f2efe6'); for (let i = 0; i < 7; i++) C.ball(b0.u0 + 0.6 + Math.sin(i * 2.4) * 0.15, 0.9, T + 0.7 + Math.cos(i * 2.4) * 0.15, 0.06, 0.05, 0.06, { segs: 6, rings: 4 });
    s.flush({ tier: 's', cast: false });
    C.prop('table', b0.u0 + 0.6, 0, T + 0.7, 0, { w: 0.7, d: 0.6, h: 0.6, wood: '#3e4a50' });
    for (let i = 0; i < 6; i++) C.prop('squall.robe', u + 0.04, 0.2, 1.8 + i * 0.62, Math.PI / 2, { col: [SQ.harbour, SQ.deep, '#3e4a50', SQ.keep][i % 4] }, { noCollide: true });
    C.prop('crate', u + 0.4, 0, 6.2, 0, { w: 0.6, h: 0.4, d: 0.4, wood: SQ.slate });
    C.region.rice = [b0.u0 + 0.6, T + 0.7];
  } else {
    // the Plots: the marrow jar on its shelf, trowels and baskets, a stamp table for seed cards
    g.mat('wood', '#6d5a3e'); C.box(u, 1.15, 2.2, u + 0.45, 1.19, 3.6); s.flush({ tier: 's' });
    C.prop('squall.jar', u + 0.24, 1.19, 2.9, Math.PI / 2, {}, { noCollide: true });
    for (let i = 0; i < 3; i++) C.prop('crate', u + 0.4, 0, 5.0 + i * 0.7, 0, { w: 0.55, h: 0.32, d: 0.4, wood: SQ.rope });
    for (let i = 0; i < 5; i++) C.prop('squall.cress', u + 0.4, 0.32, 5.0 + i * 0.3, 0, {}, { noCollide: true });
    C.region.jar = [u + 0.5, 2.9];
  }
  await tick();
}

// ---------------------------------------------------------------------------------------------------------------
// The far end wall (u = W): the region's own sign and the thing it names.
// ---------------------------------------------------------------------------------------------------------------
export async function millFar(C, tick) {
  const { g, s, W, D, rid, r } = C, u = W - T - 0.02, qm = D * 0.5;
  const face = [-1, 0];
  if (rid === 'shore') {
    // the block's oldest board, four decks laid one over another, on brackets high on the wall, and its plate
    const cols = ['#e8d8b0', SQ.yellow, SQ.glass, '#d9c7a6'];
    for (let k = 0; k < 4; k++) { g.mat('glaze', cols[k], { rough: -0.2 }); C.ball(u - 0.06 - k * 0.035, 2.45, qm, 0.035, 0.3 - k * 0.012, 1.25 - k * 0.04, { segs: 14, rings: 6 }); }
    g.mat('wood', '#6d5a44'); C.box(u - 0.2, 2.44, qm - 1.05, u - 0.19, 2.46, qm + 1.05);
    g.mat('brushed', SQ.zinc); for (const dq of [-0.6, 0.6]) C.box(u - 0.22, 2.12, qm + dq - 0.03, u, 2.16, qm + dq + 0.03);
    s.flush({ tier: 's', cast: false });
    C.sign({ kind: 'plate', text: 'ELEVEN RIDERS · OURS', sub: '214 years · four decks' }, u, 1.8, qm, face, { w: 0.8, h: 0.18 });
    C.region.far = { at: [u - 0.8, qm], prompt: 'Look at the oldest board', lines: () => [pick(C.lot.seed, 61, OLD_BOARD)] };
  } else if (rid === 'walks') {
    C.prop('squall.gong', u - 0.4, 0, qm, -Math.PI / 2, { col: '#b39350' });
    C.sign({ kind: 'plate', text: 'NO SWELL TALK BEFORE THE GONG', sub: 'signed, the Walk' }, u, 1.95, qm + 1.3, face, { w: 1.1, h: 0.2 });
    C.region.far = { at: [u - 0.9, qm], prompt: 'Strike the gong', lines: () => [pick(C.lot.seed, 62, GONG_PLATE)], sfx: 'gong' };
  } else if (rid === 'rows') {
    const dd = drawDays(C);
    C.sign({ kind: 'board', title: 'DRAW DAY IN ' + dd + ' DAYS', lines: ['entries at the Register|' + n0(5140 + C.salt * 3), 'wins on the wall|' + (61 + (C.salt % 5)), 'the Ferros|24th year'], palette: [SQ.board, SQ.chalk, SQ.yellow] }, u, 1.75, qm - 0.6, face, { w: 1.5, h: 1.0 });
    // school cards pinned beside it
    const cc = [SQ.yellow, SQ.glass, '#f2efe6', SQ.coral, '#e8f0d8', '#f2efe6'];
    for (let i = 0; i < 12; i++) { const cu = qm + 0.7 + Math.floor(i / 3) * 0.55, cy = 1.15 + (i % 3) * 0.5; g.mat('paper', cc[(i + C.salt) % cc.length]); C.box(u - 0.012, cy, cu, u, cy + 0.38, cu + 0.44); g.mat('paint', [SQ.coral, SQ.keep, SQ.kelp, SQ.deep][(i * 7 + C.salt) % 4]); C.box(u - 0.014, cy + 0.08 + (i % 2) * 0.06, cu + 0.08, u - 0.012, cy + 0.2 + (i % 2) * 0.06, cu + 0.3 - (i % 3) * 0.05); }
    s.flush({ tier: 's', cast: false });
    C.region.far = { at: [u - 0.9, qm], prompt: 'Read the draw board', lines: () => [C.F(pick(C.lot.seed, 63, DRAW).replace('{draw}', dd)), pick(C.lot.seed, 64, CARDS)], custom: 'Draw Day' };
  } else if (rid === 'quays') {
    C.prop('squall.clock', u, 2.0, qm, -Math.PI / 2, { r: 0.55, a: 6.5, b: 4.5 }, { noCollide: true });
    C.sign({ kind: 'plate', text: 'DINNER 06:30 · BREAKFAST 16:30', sub: 'how was your day is good manners at either' }, u, 1.2, qm, face, { w: 1.2, h: 0.2 });
    C.region.far = { at: [u - 0.9, qm], prompt: 'Look at the sittings clock', lines: () => [pick(C.lot.seed, 65, CLOCK)], custom: 'Two sittings' };
  } else {
    C.prop('squall.drawers', u, 0, qm, -Math.PI / 2, { w: Math.min(5, D - 5), h: 2.4, body: SQ.kelp, front: '#d9cfae' });
    C.sign({ kind: 'plate', text: 'SEED LIBRARY', sub: 'stamp your card · the stamp is under the trowel' }, u - 0.44, 2.62, qm, face, { w: 1.2, h: 0.22 });
    // low lamps over the far tables: the Plots keep their light for the beds
    for (const dq of [-1.4, 1.4]) C.lamp('globe', W - 4.5, FH, qm + dq * 2.2, { drop: 1.3, K: 2600, power: (C.open ? 1.0 : 0.3), clip: C.clip, range: 5 });
    C.region.far = { at: [u - 0.9, qm], prompt: 'Open a seed drawer', lines: () => [pick(C.lot.seed, 66, SEEDS)], find: 'squall-noon-beans', sfx: 'brush' };
  }
  void r; void shadeHex;
  await tick();
  frontRun(C);
  await tick();
}

// Along the inside of the front wall past the bays, each region hangs its own: robes and towels on the Shore, cord on the
// Walks, children's pictures in the Rows, felt panels and cab notices in the Quays, herbs on a shelf in the Plots.
function frontRun(C) {
  const { g, s, W, rid, r } = C, u0 = C.uC[1] + 0.6, u1 = W - 1.6, q = T + 0.01;
  if (u1 - u0 < 3) return;
  if (rid === 'shore') {
    g.mat('brushed', SQ.zinc); C.box(u0, 1.62, q, u1, 1.66, q + 0.05); s.flush({ tier: 's' });
    for (let u = u0 + 0.4; u < u1 - 0.3; u += 0.9) if (r.chance(0.75)) C.prop('squall.robe', u, 0, q, 0, { col: [SQ.salt, SQ.fog, SQ.glass, '#e6dccb', SQ.coral][r.i(0, 4)] }, { noCollide: true });
  } else if (rid === 'walks') {
    g.mat('wood', '#7a6a50'); C.box(u0, 1.28, q, u1, 1.36, q + 0.04); s.flush({ tier: 's' });
    for (let u = u0 + 0.4; u < u1 - 0.3; u += 1.1) C.prop('squall.coil', u, 0, q, 0, { col: [SQ.rope, '#9c8460', SQ.coral, '#d8c8a0'][r.i(0, 3)], r: 0.14 + r.f(0, 0.08) }, { noCollide: true });
  } else if (rid === 'rows') {
    const cc = [SQ.yellow, SQ.glass, '#f2efe6', SQ.coral, '#e8f0d8', '#f2efe6', '#d8e4f0'];
    for (let u = u0 + 0.3; u < u1 - 0.5; u += 0.62) { const y = 1.25 + r.f(-0.08, 0.12); g.mat('paper', cc[r.i(0, cc.length - 1)]); C.box(u, y, q, u + 0.42, y + 0.32, q + 0.006); }
    s.flush({ tier: 's', cast: false });
    g.mat('paint', SQ.harbour); for (let u = u0 + 0.38; u < u1 - 0.5; u += 0.62) C.box(u + 0.04, 1.33, q + 0.006, u + 0.3, 1.45, q + 0.008);
    s.flush({ tier: 's', cast: false });
  } else if (rid === 'quays') {
    let i = 0; for (let u = u0 + 0.3; u < u1 - 1.2; u += 1.5, i++) { g.mat('felt', C.R.baffles[i % 3]); C.box(u, 0.9, q, u + 1.2, 2.7, q + 0.05, { bevel: 0.02 }); if (i % 10 === 9) s.flush({ tier: 's' }); }
    s.flush({ tier: 's' });
  } else {
    g.mat('wood', '#6d5a3e'); C.box(u0, 1.3, q, u1, 1.34, q + 0.3); s.flush({ tier: 's' });
    for (let u = u0 + 0.4; u < u1 - 0.3; u += 0.8) C.prop('plant', u, 1.34, q + 0.15, r.f(0, 3), { kind: r.chance(0.5) ? 'fern' : 'fine', size: 0.22 + r.f(0, 0.08), pot: '#a3563a' }, { noCollide: true });
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Signs on the back wall past the glass (the slate and the rota), and every prompt in the room.
// ---------------------------------------------------------------------------------------------------------------
export function prompts(C) {
  const { s, D, W, rid, info, game } = C, V = C.V, lot = C.lot;
  const first = V.first, sd = SLATE[rid] || SLATE.rows;
  const su = Math.min(W - 2.2, C.passU[1] + 1.6), ru = Math.min(W - 1.0, su + 2.2);
  C.sign({ kind: 'chalk', title: sd.title, lines: sd.lines.map((l) => C.F(l)) }, su, 1.75, D - T - 0.02, [0, 1], { w: 1.0, h: 1.3 });
  const names = ['Aino', 'Rasa', 'Teodor', 'Mette', 'Ines', 'Kofi', 'Juno', 'Pell', 'Ysolde', 'Bram', 'Odile', 'Tamsin'];
  const rota = ROTA.map((d, i) => d + '|' + names[(C.salt + i * 5) % names.length]);
  C.sign({ kind: 'board', title: 'Who does what', lines: rota.slice(0, 5).concat(['lift days|all hands']), palette: [SQ.harbour, SQ.salt, SQ.yellow] }, ru, 1.75, D - T - 0.02, [0, 1], { w: 1.2, h: 1.1 });
  const sayV = (who, lines) => say(game, who, lines.map((l) => C.F(l)));
  // the minder, at the pass: lift the lid
  const seats = C.seats, seatKey = lot.id + ':bench';
  const near = (gm, far) => { const pl = gm.player; if (!pl || pl.frame !== s.frame) return null; const w = C.where(gm); if (!w) return null;
    let best = null, bd = far || 1.4; for (const st of seats) { const d = Math.hypot(st.u - w[0], st.q - w[1]); if (d < bd && !(st.spot && st.spot.taken)) { bd = d; best = st; } } return best; };
  const bowl = mover(C, 0, 0.75, 0, 0, (G) => { G.mat('glaze', C.R.bowl[0], { rough: -0.1 }); G.lathe(0, 0, [[0.04, 0], [0.074, 0.036], [0.078, 0.05]], { segs: 10 }); G.mat('plain', '#7d9a5a'); G.lathe(0, 0, [[0.07, 0.042], [0, 0.046]], { segs: 10, capBottom: false }); G.mat('glaze', SQ.coral, { rough: -0.2 }); G.lathe(0.17, 0.02, [[0.082, 0], [0.06, 0.026], [0.02, 0.04], [0, 0.044]], { segs: 8 }); }, { radius: 0.5, hidden: true });
  const sitAt = (gm, st, quiet) => {
    if (!C.sit(gm, st.u, 0, st.q, st.a, 1.16, seatKey, -0.28)) return false;
    C.sfx(gm, 'clunk', st.u, 0.4, st.q, { vol: 0.2 });
    C.seat = st;
    if (!quiet && Math.random() < 0.6) subtitle(gm, pick(Date.now() & 0xffff, 3, SAT), 6);
    return true;
  };
  const standUp = (gm) => { const st = C.seat; C.seat = null; const pl = gm.player; if (!pl) return; pl.stand(); if (bowl) bowl.hide(true);
    if (st) { const c = C.xz(st.u, st.q - Math.cos(st.a) * 0.8); if (pl.place) pl.place(s.frame, c[0], 0, c[1], pl.yaw, 0); } };
  s.interact(Object.assign({}, { radius: 1.3, prompt: 'Sit down', wide: true, enabled: (gm) => !C.seated(gm, seatKey),
    pos: (gm) => { const st = near(gm); if (!st) return null; return C.pt(st.u, 0.85, st.q); },
    onUse: (gm) => { const st = near(gm); if (st) sitAt(gm, st); } }));
  s.interact({ radius: 1.1, priority: 0.8, prompt: 'Get up', wide: true, enabled: (gm) => C.seated(gm, seatKey),
    pos: (gm) => { if (!C.seat || !C.seated(gm, seatKey)) return null; const pl = gm.player, st = C.seat, c = C.xz(st.u, st.q); return [c[0] + Math.sin(pl.yaw) * 0.7, 1.16, c[1] - Math.cos(pl.yaw) * 0.7]; },
    onUse: (gm) => standUp(gm) });
  s.onDispose && s.onDispose(() => { if (C.seated(game, seatKey)) game.player.stand(); });
  const pm = (C.passU[0] + C.passU[1]) / 2;
  C.interact({ u: pm, q: C.passQ - 0.6, y: 1.1, radius: 2.0, prompt: C.open ? (WORDS.centrePrompt || 'Lift the lid') : 'Look at the pass', onUse: async (gm) => {
    if (!C.open) { await say(gm, info.hall, [pick(C.lot.seed, 9, SHUT), 'Open ' + (rid === 'walks' ? '05:30' : '06:30') + '.']); return; }
    const key = 'hall:' + info.key, eaten = gm.flags[key];
    const lines = eaten ? ['Back again. Sit anywhere.', pick(Date.now() & 0xff, 5, MINDER_REGION[rid] || MINDER)]
      : [MINDER[1], pick(C.lot.seed, 6, MINDER_REGION[rid] || MINDER), 'Today it is {dish}. {line}', 'The Nine is in the bowl with the chipped rim. Have some, everyone does.'];
    if (!eaten && C.lot.seed % 3 === 0) lines.unshift(MINDER[0]);
    await sayV(first, lines);
    found(gm, 'squall-heliox-lids'); custom(gm, 'Lids');
    if (!gm.flags['sqlid:' + info.key]) { gm.flags['sqlid:' + info.key] = true; if (C.guestLid) C.guestLid.hide(true); }
    if (gm.audio) gm.sfx('lid-up', { vol: 0.5 });
    // sit at the nearest free place to the pass, the bowl in front of you
    let best = null, bd = 1e9; for (const st of seats) { if (st.spot && st.spot.taken) continue; const d = Math.abs(st.u - pm) + Math.abs(st.q - C.passQ) * 0.5; if (d < bd) { bd = d; best = st; } }
    if (best && sitAt(gm, best, true)) { if (bowl) { pose(C, bowl, best.u, 0.75, best.tq + (best.q < best.tq ? -0.24 : 0.24), 0); bowl.hide(false); } subtitle(gm, pick(Date.now() & 0xffff, 4, SAT), 7); }
    if (!eaten) { gm.flags[key] = true; gm.flags.halls_eaten = (gm.flags.halls_eaten || 0) + 1; note(gm, 'You lift the lid at ' + info.hall + ', ' + info.name + '. ' + gm.flags.halls_eaten + ' ' + (gm.flags.halls_eaten === 1 ? WORDS.centre : WORDS.centre + 's') + ' so far.', 'gain'); gm.events.emit('hall:eat', { cell: info.key, name: info.hall, block: info.name, dish: info.dish ? info.dish[0] : V.dish, n: gm.flags.halls_eaten }); }
    if (gm.story && gm.story.persist) gm.story.persist();
  } });
  // the lid wall
  const lwm = 3;
  C.interact({ u: lwm, q: D - 1.0, y: 1.5, radius: 2.2, prompt: 'Look at the lid wall', onUse: async (gm) => {
    const lines = [pick(C.lot.seed, 11, LID_WALL), 'There are ' + n0(C.lids ? C.lids.n : info.people) + ' hooks. ' + (C.meal ? 'Gaps all along it: the lids are out at the tables.' : 'Hardly a gap.'), pick(C.lot.seed, 12, LID_WALL_MORE)];
    if (rid === 'shore') lines.push(WAVE_LID);
    await say(gm, info.hall, lines); found(gm, 'squall-lid-wall'); custom(gm, 'The lid wall'); if (rid === 'shore') found(gm, 'squall-wave-lid');
  } });
  if (C.lids && C.lids.wave) { const wv = C.lids.wave; C.interact({ u: wv[0], q: D - 0.8, y: wv[1], radius: 0.9, priority: 0.4, prompt: 'Look at the lid with the wave', onUse: async (gm) => { await say(gm, info.hall, [WAVE_LID]); found(gm, 'squall-wave-lid'); } }); }
  // the glass and the robots
  if (C.kU) C.interact({ u: pm + 3, q: D - 0.8, y: 1.5, radius: 1.8, prompt: 'Watch the robots', onUse: async (gm) => { await sayV(info.hall, [pick(C.lot.seed, 13, ROBOTS), C.open ? pick(C.lot.seed + 1, 13, ROBOTS) : 'Folded down for the night. The washer ticks.']); } });
  // the slate and the rota
  C.interact({ u: su, q: D - 0.7, y: 1.6, radius: 1.3, prompt: 'Read the slate', onUse: async (gm) => { await sayV(info.hall, [sd.title + ': {dish}. {line}', pick(C.lot.seed, 14, SLATE_READ[rid] || SLATE_READ.rows)]); if (rid === 'quays') custom(gm, 'Two sittings'); } });
  C.interact({ u: ru, q: D - 0.7, y: 1.6, radius: 1.3, prompt: 'Read the rota', onUse: async (gm) => { await sayV(info.hall, ['Who does what this week: ' + rota.slice(0, 5).map((x) => x.replace('|', ', ')).join('; ') + '.', 'At the bottom, in bigger chalk: LIFT DAYS ALL HANDS. Every hand in the block works the lifts on a Lift day, and the Mill feeds them where they stand.', 'Nobody is paid to run the Mill. The robots cook; the block runs the room.']); custom(gm, 'Lift days'); } });
  // a jug on the nearest table
  if (C.jugs.length) { const j = C.jugs[Math.floor(C.jugs.length / 2) % C.jugs.length]; C.interact({ u: j[0], q: j[1], y: 0.9, radius: 1.4, priority: -0.1, prompt: 'Pour from the jug', onUse: async (gm) => { C.sfx(gm, 'pour', j[0], 0.9, j[1], { vol: 0.4 }); await say(gm, info.hall, [pick(Date.now() & 0xff, 15, JUG)]); } }); }
  // the hatch
  const hb = C.bays.length > 2 ? C.bays[C.bays.length - 1] : null;
  if (hb) C.interact({ u: hb.um, q: 0.6, y: 1.1, radius: 1.5, prompt: 'Look through the hatch', onUse: async (gm) => { await say(gm, info.hall, [pick(C.lot.seed, 16, HATCH)]); } });
  // the region's own, at the door end and the far end
  const R = C.region || {};
  if (R.rack) C.interact({ u: R.rack[0], q: R.rack[1], y: 1.2, radius: 1.8, prompt: 'Look at the boards', onUse: async (gm) => { await say(gm, info.hall, [pick(C.lot.seed, 17, RACK).replace('{names}', R.names.join(', ')), MINDER_REGION.shore[1]]); } });
  if (R.coils) C.interact({ u: R.coils[0], q: R.coils[1], y: 1.2, radius: 1.8, prompt: 'Look at the order slates', onUse: async (gm) => { await say(gm, info.hall, ['Cord coils and aprons on the pegs: the Walk eats in its work clothes.', pick(C.lot.seed, 18, ORDERS)]); } });
  if (R.rice) C.interact({ u: R.rice[0], q: R.rice[1], y: 1.0, radius: 1.4, prompt: 'Take a rice ball', onUse: async (gm) => { C.sfx(gm, 'paper', R.rice[0], 0.9, R.rice[1], { vol: 0.4 }); await say(gm, info.hall, [pick(Date.now() & 0xff, 19, RICE)]); } });
  if (R.jar) C.interact({ u: R.jar[0], q: R.jar[1], y: 1.4, radius: 1.4, prompt: 'Look at the marrow', onUse: async (gm) => { await say(gm, info.hall, [pick(C.lot.seed, 20, MARROW)]); } });
  if (R.far) C.interact({ u: R.far.at[0], q: R.far.at[1], y: 1.4, radius: 1.8, prompt: R.far.prompt, onUse: async (gm) => {
    if (R.far.sfx) C.sfx(gm, R.far.sfx, W - 0.6, 1.1, D * 0.5, { vol: 0.5 });
    await say(gm, info.hall, R.far.lines()); if (R.far.custom) custom(gm, R.far.custom); if (R.far.find) found(gm, R.far.find);
  } });
  void cap;
}
