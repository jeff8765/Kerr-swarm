// Sloe's court middles `slateboard` and `hornstand` (content/drums/sloe.md, section 5).
// slateboard: a free-standing slate wall in two leaves, 2.4 m tall with a chalk ledge, ruled MATTER · FOR · AGAINST ·
// DONE; the block court sits round it in hushed blocks and writes. In mill blocks it is the mill's orders board. The
// design asks for 12 m; the inner walkway ring leaves about 10 m clear, so the two leaves are 4.7 m each.
// hornstand: under a canvas canopy on four poles, a long horn of 10 m on trestles, its bell resting on a stand, chairs
// round it, the players' rota. Laid along the court's diagonal, the only way 10 m fits inside the inner ring.
// Everything stands inside the inner walkway ring (c.R2).
import { registerMiddle } from '../../city/court.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { prop } from '../../world/props.js';
import { SL } from './lots_centre_props.js';
import { MIDDLE_PROPS } from './middles_props.js';
import { middleLog } from './lots_centre_kit.js';
import { MATTERS, ORDERS, BOARD_LOOK, NO_CHALK, ORDERS_LOOK, ROTA, PLATE, EAR_BELL, BLOW, NOT_TODAY } from './middles_words.js';

const custom = (gm, t) => { if (gm.journal && gm.journal.custom) gm.journal.custom(t); };
const toast = (gm, t) => { if (gm.ui && gm.ui.toast) gm.ui.toast(t); };

// ------------------------------------------------------------------------------------------------ the slate board
registerMiddle('slateboard', async (s, c) => {
  const done = middleLog(s, c, 'slateboard');
  const { info, tick, g, CX, CZ, CLIP, R2, say } = c;
  const mill = info.region && info.region.id === 'mill', night = info.region && info.region.id === 'night';
  const LW = Math.min(4.7, (R2[2] - R2[0] - 2.6) / 2), H = 2.4, y0 = 0.35, T = 0.12, gap = 0.3;
  const rows = mill ? ORDERS : MATTERS, k0 = (info.seed >>> 4) % rows.length;
  const pickRows = (n, off) => { const out = []; for (let i = 0; i < n; i++) out.push(rows[(k0 + off + i) % rows.length]); return out; };
  const leaves = [[CX - gap / 2 - LW, CX - gap / 2], [CX + gap / 2, CX + gap / 2 + LW]];
  // the leaves: slate in a birch frame on two feet each, a chalk ledge both sides
  for (const L of leaves) {
    g.mat('wood', SL.frame); g.box(L[0] - 0.06, y0 - 0.06, CZ - T / 2 - 0.02, L[1] + 0.06, y0 + H + 0.06, CZ + T / 2 + 0.02, { bevel: 0.01 });
    g.mat('slate', mill ? '#2b302e' : SL.slate); for (const sg of [-1, 1]) g.box(L[0], y0, CZ + sg * (T / 2 + 0.02) - 0.004, L[1], y0 + H, CZ + sg * (T / 2 + 0.02) + 0.004);
    g.mat('wood', SL.bark); for (const u of [L[0] + 0.4, L[1] - 0.4]) g.box(u - 0.08, 0, CZ - 0.5, u + 0.08, y0, CZ + 0.5, { bevel: 0.01 });
    g.mat('wood', SL.frame); for (const sg of [-1, 1]) g.box(L[0], y0 + 0.02, CZ + sg * (T / 2 + 0.02), L[1], y0 + 0.07, CZ + sg * (T / 2 + 0.14));
    // ruled columns in chalk on the front face
    g.mat('paint', mill ? '#e0c060' : SL.chalk); const cols = [0.48, 0.66, 0.84];
    for (const f of cols) { const x = L[0] + (L[1] - L[0]) * f; g.box(x - 0.008, y0 + 0.15, CZ - T / 2 - 0.03, x + 0.008, y0 + H - 0.25, CZ - T / 2 - 0.024); }
    g.box(L[0] + 0.1, y0 + H - 0.42, CZ - T / 2 - 0.03, L[1] - 0.1, y0 + H - 0.4, CZ - T / 2 - 0.024);
    s.flush({ tier: 's', cast: true });
    s.solid(L[0] - 0.06, 0, CZ - 0.5, L[1] + 0.06, y0 + H + 0.06, CZ + 0.5, { surf: 'wood' });
  }
  await tick();
  // the writing: the columns' heads and four rows a leaf on the front (-z); on the back, the long argument and older matters
  const head = mill ? 'ORDER · HOW MUCH · BY · WHERE' : 'MATTER · FOR · AGAINST · DONE';
  for (let i = 0; i < 2; i++) {
    const L = leaves[i], mx = (L[0] + L[1]) / 2, rs = pickRows(3, i * 3);
    sign(s, { kind: 'chalk', title: head, lines: rs.map((x) => x.filter((v) => v).join(' · ')) }, mx, y0 + H / 2 + 0.1, CZ - T / 2 - 0.04, { face: 'z', w: LW - 0.2, h: 1.7 });
  }
  const bk = pickRows(3, 6);
  sign(s, { kind: 'chalk', title: mill ? 'DONE THIS MONTH' : 'LAST SEASON', lines: bk.map((x) => x.filter((v) => v).join(' · ')) }, (leaves[1][0] + leaves[1][1]) / 2, y0 + H / 2 + 0.1, CZ + T / 2 + 0.04, { face: 'Z', w: LW - 0.2, h: 1.7 });
  if (!mill) {
    sign(s, { kind: 'label', text: 'I AM NOT SHOUTING', ink: SL.chalk }, leaves[0][0] + 1.2, y0 + 1.6, CZ + T / 2 + 0.04, { face: 'Z', w: 1.6, h: 0.22 });
    sign(s, { kind: 'label', text: 'YOU ARE', ink: SL.vermilion }, leaves[0][0] + 2.6, y0 + 1.1, CZ + T / 2 + 0.04, { face: 'Z', w: 0.9, h: 0.22 });
  } else sign(s, { kind: 'label', text: 'WE MAKE THE QUIET. WE DO NOT HAVE TO LISTEN TO IT.', ink: '#e0c060' }, (leaves[0][0] + leaves[0][1]) / 2, y0 + 1.4, CZ + T / 2 + 0.04, { face: 'Z', w: LW - 0.3, h: 0.2 });
  // chalk tins on the ledge, benches round it (the block court sits round it and writes)
  for (const L of leaves) prop(s, 'sloe.chalktin', L[0] + 0.6, y0 + 0.07, CZ - T / 2 - 0.08, 0, {}, { noCollide: true });
  const bz = 2.7;
  for (const sg of [-1, 1]) for (const L of leaves) bench(s, (L[0] + L[1]) / 2, CZ + sg * bz, sg < 0 ? 0 : Math.PI, { tags: ['court', 'board', night ? 'night' : 'write'], w: 2.2, wood: SL.bark });
  for (const L of leaves) s.spot('stand', (L[0] + L[1]) / 2 + 0.8, 0, CZ - 0.9, Math.PI, { tags: ['court', 'read', 'board', 'write'] });
  const look = (mill ? ORDERS_LOOK : BOARD_LOOK)[(info.seed >>> 6) % 4];
  s.interact({ x: CX - LW / 2, y: 1.4, z: CZ - 1.0, radius: 1.8, prompt: mill ? 'Read the orders' : 'Read the matters', onUse: (gm) => { return say(mill ? 'The orders board' : 'The slate board', look.concat(pickRows(4, 0).map((x) => x.filter((v) => v).join(' · ') + '.')))(gm); } });
  s.interact({ x: CX + LW / 2, y: 1.0, z: CZ - 0.9, radius: 1.5, prompt: 'Chalk a mark', onUse: (gm) => { if (gm.audio) gm.sfx('chalk', { vol: 0.25 }); toast(gm, NO_CHALK[(info.seed >>> 3) % 4]); } });
  if (!mill) s.interact({ x: leaves[0][0] + 1.8, y: 1.4, z: CZ + 1.0, radius: 1.6, prompt: 'Read the corner', onUse: say('The slate board', ['In one corner, the long argument, in red and white: I AM NOT SHOUTING / YOU ARE.', 'Somebody has drawn a line under both, which is how a Sloe argument ends.']) });
  for (const sg of [-1, 1]) s.light({ at: [CX, 4.2, CZ + sg * 3.0], to: undefined, type: 'spot', dir: [0, -0.8, -sg * 0.6], cone: [70, 40], color: mill ? '#f4f0e4' : '#f0e6d0', power: 26, range: 9, clip: CLIP, lamp: true, radius: 0.4 });
  s.flush({ tier: 's', cast: true }); done();
  await tick();
});

// ------------------------------------------------------------------------------------------------ the horn stand
registerMiddle('hornstand', async (s, c) => {
  const done = middleLog(s, c, 'hornstand');
  const { info, game, tick, r, CX, CZ, CLIP, R2, say } = c;
  const W2 = Math.min(R2[2] - R2[0], R2[3] - R2[1]) - 2.6, diag = Math.SQRT2 * W2, len = Math.min(10, diag - 1.6), a = Math.PI / 4 * ((info.seed >>> 4) % 2 ? 1 : -1);
  const ux = Math.cos(a), uz = -Math.sin(a);                    // along the horn (prop yaw a turns +x to (cos a, -sin a))
  const at = (t, n) => [CX + ux * t - uz * n, CZ + uz * t + ux * n];   // t along, n across
  const mx0 = -len / 2;
  prop(s, 'sloe.canopy', CX, 0, CZ, a, { w: len + 0.6, d: 3.0, h: 3.2, cloth: (info.seed >>> 2) % 2 ? SL.vermilion : SL.brass });
  await tick();
  // the horn on its trestles, rising a little to the bell, which rests on a stand
  for (let i = 0; i < 4; i++) { const t = mx0 + 1.0 + i * (len - 2.0) / 3, p = at(t, 0); prop(s, 'sloe.trestle', p[0], 0, p[1], a + Math.PI / 2, { w: 0.7, h: 0.8 + i * 0.04 }); }
  const m0 = at(mx0, 0); prop(s, 'sloe.longhorn', m0[0], 0.86, m0[1], a, { len, bell: 0.34 });
  const bp = at(mx0 + len - 0.25, 0);
  s.g.mat('wood', '#5a3a26'); s.g.cyl(bp[0], 0, bp[1], 0.06, 0.7, { segs: 8 }); s.g.mat('felt', SL.bloom); s.g.cyl(bp[0], 0.7, bp[1], 0.2, 0.05, { segs: 12 }); s.flush({ tier: 's' });
  // chairs round it for the listeners; the player's stool at the mouthpiece
  for (let i = 0; i < 6; i++) { const t = mx0 + 1.8 + i * (len - 3.0) / 5, sg = i % 2 ? 1 : -1, p = at(t, sg * 1.25), yaw = Math.atan2(sg * uz, -sg * ux); prop(s, 'chair', p[0], 0, p[1], yaw, { wood: '#5a3a26' }, { noSpots: true }); s.spot('sit', p[0], 0.45, p[1], yaw, { tags: ['court', 'listen', 'horn'] }); }
  const sp = at(mx0 - 0.55, 0); prop(s, 'stool', sp[0], 0, sp[1], 0, { h: 0.6 }, {}); s.spot('sit', sp[0], 0.6, sp[1], Math.atan2(ux, uz), { tags: ['court', 'horn', 'play'] });
  await tick();
  // the plate by the mouthpiece and the rota on a board at the canopy's end (both on posts, facing the walkway)
  const pp = at(mx0 - 0.2, 1.7), rp = at(mx0 + len * 0.5, -1.9);
  s.g.mat('wood', '#5a3a26'); s.g.box(pp[0] - 0.04, 0, pp[1] - 0.04, pp[0] + 0.04, 1.0, pp[1] + 0.04); s.g.box(rp[0] - 0.05, 0, rp[1] - 0.05, rp[0] + 0.05, 1.3, rp[1] + 0.05);
  s.g.box(rp[0] - 0.7, 1.3, rp[1] - 0.03, rp[0] + 0.7, 2.3, rp[1] + 0.03); s.flush({ tier: 's' });
  const plate = PLATE[(info.seed >>> 5) % PLATE.length], rota = ROTA[(info.seed >>> 7) % ROTA.length];
  sign(s, { kind: 'plate', text: 'LONGER THAN ITS PLAYER', lines: ['THEY ALL ARE'] }, pp[0], 1.06, pp[1] + 0.05, { face: 'Z', w: 0.42, h: 0.16 });
  sign(s, { kind: 'board', title: 'PLAYERS', lines: rota, palette: [SL.slate, SL.chalk, SL.vermilion] }, rp[0], 1.8, rp[1] + 0.04, { face: 'Z', w: 1.36, h: 0.95 });
  sign(s, { kind: 'board', title: 'PLAYERS', lines: rota, palette: [SL.slate, SL.chalk, SL.vermilion] }, rp[0], 1.8, rp[1] - 0.04, { face: 'z', w: 1.36, h: 0.95 });
  s.interact({ x: pp[0], y: 1.0, z: pp[1] + 0.6, radius: 1.3, prompt: 'Read the plate', onUse: say('The horn stand', [plate]) });
  s.interact({ x: rp[0], y: 1.6, z: rp[1] + 0.7, radius: 1.5, prompt: 'Read the rota', onUse: (gm) => say('The players', [rota.join(' · ') + '.', 'Today is ' + (gm.clock ? gm.clock.dayName() : 'Thursday') + '.'])(gm) });
  s.interact({ x: bp[0], y: 1.0, z: bp[1], radius: 1.4, prompt: 'Put your ear to the bell', onUse: (gm) => toast(gm, EAR_BELL[(info.seed >>> 3) % EAR_BELL.length]) });
  const notes = [38, 41, 43, 45], fx = s.frame;
  s.interact({ x: sp[0], y: 1.0, z: sp[1], radius: 1.4, prompt: 'Blow the long horn', onUse: (gm) => {
    if (gm.clock && gm.clock.dayName() === 'Wednesday') return toast(gm, NOT_TODAY[(info.seed >>> 2) % 4]);
    const n = notes[(info.seed >>> 6) % 4];
    if (gm.audio && gm.audio.horn) gm.audio.horn(n, { pos: () => gm.toListener(fx, bp[0], 0.9, bp[1]), length: 3.2, kind: 'horn', vol: 1.0, radius: 6 });
    else if (gm.sfxAt) gm.sfxAt('horn-note', fx, bp[0], 0.9, bp[1], { note: n, dur: 3.2, vol: 1 });
    toast(gm, BLOW[Math.floor(Math.random() * BLOW.length)]);
  } });
  // the rota's player at practice, 17:00 to 19:00 (not Wednesday, by agreement; not Friday, when everyone goes to the Din)
  let wait = 6, step = 0;
  const CALL = [[0, 2.4], [5, 1.6], [7, 1.2], [5, 2.8]];
  s.every((dt, gm) => {
    wait -= dt; if (wait > 0 || !gm || !gm.audio || !gm.audio.horn || !gm.clock) return;
    const h = gm.clock.hours, d = gm.clock.dayName();
    if (h < 17 || h >= 19 || d === 'Wednesday' || d === 'Friday') { wait = 30; return; }
    const pl = gm.player; if (!pl || pl.frame !== fx || Math.hypot(pl.pos.x - CX, pl.pos.z - CZ) > 45) { wait = 5; return; }
    const st = CALL[step % CALL.length]; step++;
    gm.audio.horn(notes[(info.seed >>> 6) % 4] + st[0], { pos: () => gm.toListener(fx, bp[0], 0.9, bp[1]), length: st[1], kind: 'horn', vol: 0.75, radius: 6 });
    wait = step % CALL.length === 0 ? 40 + Math.random() * 40 : st[1] + 0.3;
  });
  const lp = at(-len * 0.25, 0), lq = at(len * 0.25, 0);
  s.light({ at: [lp[0], 3.0, lp[1]], color: '#ffd8a8', power: 7, range: 7, clip: CLIP, lamp: true, radius: 0.3 });
  s.light({ at: [lq[0], 3.0, lq[1]], color: '#ffd8a8', power: 7, range: 7, clip: CLIP, lamp: true, radius: 0.3 });
  void r; void game; void MIDDLE_PROPS;
  s.flush({ tier: 's', cast: true }); done();
  await tick();
});

export const place = { id: 'sloe-middles-board', name: 'Sloe: the slate board and the horn stand', order: 3, always: true, build() {} };
