// special.ringwell: what stands round the floor (by layout), the light, the people, the band and the things to do.
// Called by lots_special_ringwell.js with the plan it made (c).
import { note } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { pick, sitAWhile } from '../../places/lots_quiet_kit.js';
import { CR, someone, firstOf, found, custom, tally, bump, tell, choose, mover, baffles, owned } from './lots_special_kit.js';
import { RW, drawBell, drawRope, pealBoards, feltRun, stands, ropeRoom, dumbBell, DUMB, methodRows, applyCall, callsFrom, slateTouch, rowText } from './lots_special_ringwell_parts.js';
import { makeBand, A_UP } from './lots_special_ringwell_band.js';
import { CALLS_SLATE, CAPTAIN, GO_CALL, CHANGE_SAID, STAND_CALL, NO_RING_NIGHT, TOUCHES, TOUCH_ASK, TOUCH_DONE, CALL_OPEN, callDone, DUMB_NIGHT, DUMB_OPEN, PULLS, PULL_WAIT, PULL_EARLY,
  NOT_LATE, lateMore, LATE, TREBLE_IN, TREBLE_OUT, ruleLines, thanksBoard, THANKS_REPLIES, boardLines, tenorLines, ropeLines, BENCH, TEA, KEEPER, KEEPER8, PRACTICE_SAY, CLASS_SAY, NIGHT_SAY, LOOKUP, oldBell, TOWER_BOOK, BOOK_SIGNED, HANDBELL_SIGN, HANDBELLS, HANDBELL_BUSY } from './lots_special_ringwell_words.js';

const WORDS = { CALLS_SLATE, CAPTAIN, GO_CALL, CHANGE_SAID, STAND_CALL, NO_RING_NIGHT, TOUCHES, TOUCH_ASK, TOUCH_DONE, CALL_OPEN, callDone, DUMB_NIGHT, DUMB_OPEN, PULLS, PULL_WAIT, PULL_EARLY,
  NOT_LATE, lateMore, LATE, TREBLE_IN, TREBLE_OUT, ruleLines, thanksBoard, THANKS_REPLIES, boardLines, tenorLines, ropeLines, BENCH, TEA, KEEPER, KEEPER8, PRACTICE_SAY, CLASS_SAY, NIGHT_SAY, LOOKUP, oldBell, TOWER_BOOK, BOOK_SIGNED, HANDBELL_SIGN, HANDBELLS, HANDBELL_BUSY };

export async function addRinging(c) {
  const { s, lot, game, L, g, W, D, info, seed, r, dk, gf, band, nb, lay, pc, qc, p0, p1, q0, q1, LQ, innerP, ring, bells, T } = c;
  const { H, HT } = RW;
  const busyNow = c.practice || c.quarter;
  // the handbells: quick, unmuffled, an octave up; a course of plain hunt (not while the tower is ringing)
  const share = {};
  const ringHand = (gm, hp, hq) => {
    if (share.B && share.B.busy()) return note(gm, pick(seed, 90, WORDS.HANDBELL_BUSY));
    if (share.hand && share.hand.playing && share.hand.playing()) return;
    const a = L.P(hp, hq), F = s.frame;
    if (game.audio && game.audio.peal) {
      try { share.hand = owned(s, game.audio.peal({ notes: [86, 84, 82, 81, 79, 77], method: 'plain-hunt', row: 1.45, size: 'hand', pos: game.toListener ? () => game.toListener(F, a[0], 1.0, a[1]) : undefined, vol: 0.55, radius: 4 })); } catch (e) { /* no audio */ }
    }
    note(gm, WORDS.HANDBELLS[(seed >>> 9) % 4]);
  };

  // ---------------- what stands round the floor, by layout ----------------
  const benchO = { wood: shadeHex(CR.umber, 0.9), bench: '#6a4a32' };
  const sideP = (innerP < pc ? -1 : 1);
  let st = [], rr, lc, tea, boardWall;
  if (lay === 0) {
    st = [{ along: 'q', c: p0 - 1.6, a0: qc - 5, a1: qc + 5, face: 1 }, { along: 'q', c: p1 + 1.6, a0: qc - 5, a1: qc + 5, face: -1 }];
    rr = { p0: 0.3, q0: D - 7.0, p1: Math.min(p0 - 3.6, 9.5), q1: D - 0.3 }; rr.pIn = rr.p1;
    lc = [Math.min(p1 + 5.2, W - 2.6), D - 2.8]; tea = [p0 - 2.4, q0 - 2.0]; boardWall = { y0: 1.3, y1: 3.05, a0: p0 + 0.3, a1: p1 - 0.3 };
  } else if (lay === 1) {
    st = [{ along: 'p', c: q0 - 1.6, a0: pc - 5, a1: pc + 5, face: 1 }, { along: 'q', c: p1 + 1.6, a0: qc - 5, a1: qc + 4, face: -1 }];
    rr = { p0: 0.3, q0: D - 7.0, p1: Math.min(p0 - 6.5, 9.0), q1: D - 0.3 }; rr.pIn = rr.p1;
    lc = [p0 - 4.2, qc - 0.5]; tea = [p0 - 3.0, q0 - 1.4]; boardWall = { y0: 1.3, y1: 3.05, a0: p0 + 0.3, a1: p1 - 0.3 };
  } else {
    st = [{ along: 'p', c: q0 - 1.6, a0: pc - 5, a1: pc + 5, face: 1 }, { along: 'p', c: q1 + 1.6, a0: pc - 5, a1: pc + 5, face: -1 }, { along: 'q', c: p0 - 1.6, a0: qc - 4.5, a1: qc + 2.5, face: 1 }];
    rr = { p0: 0.3, q0: D - 7.0, p1: Math.min(p0 - 1.5, 9.5), q1: D - 0.3 }; rr.pIn = rr.p1;
    lc = [Math.min(p1 + 4.5, W - 2.6), qc]; tea = [Math.min(p1 + 2.2, W - 1.2), q0 - 1.5]; boardWall = { y0: 1.95, y1: 3.1, a0: pc - 6, a1: pc + 6 };
  }
  const seats = [];
  for (const o of st) { seats.push(...stands(L, Object.assign({}, o, benchO))); await T(); }
  const RR = ropeRoom(L, Object.assign({ wall: c.wallT, dado: c.dadoT, bands: c.bands, wood: '#7a5a3e', r }, rr));
  await T();
  const db = dumbBell(L, { lp: lc[0], lq: lc[1], wood: '#7a5a3e' });
  const dm = mover(L, [db.pp, DUMB.PY, db.pq], (Hh) => drawBell(Hh, db, DUMB.PY, { wood: c.frameT, bronze: shadeHex(CR.bronze, 0.85) }), { radius: 1.0 });
  const dr = mover(L, [db.rp, 0, db.rq], (Hh) => drawRope(Hh, db.rp, db.rq, DUMB.top, c.bands[1]), { radius: 1.6, cy: 1.2 });
  // the clapper's tie: a cord from the felt ball to the lip, drawn on the bell (it swings with it)
  await T();
  // the watchers' table: a pot on the loop, lidded cups
  L.prop('table', tea[0], 0, tea[1], L.yaw(0, 1), { w: 1.6, d: 0.7, h: 0.8, wood: '#6a4a32', legs: 'trestle' });
  L.prop('crock', tea[0] - 0.4, 0.8, tea[1], 0, { glaze: CR.charcoal, h: 0.34, r: 0.17 }, { noCollide: true });
  for (let k = 0; k < 6; k++) L.prop('cup', tea[0] + 0.05 + (k % 3) * 0.22, 0.8, tea[1] - 0.12 + Math.floor(k / 3) * 0.22, k, { glaze: [CR.cream, CR.slate, CR.plum][k % 3], lid: [CR.bronze, CR.indigo][k % 2] }, { noCollide: true });
  await T();
  // the front hall, between the lobby and the floor: the old treble on her cradle, the tower book, the coat stands
  const fq = LQ + 3.2, fp0 = innerP < pc ? innerP + 4.2 : innerP - 4.2, fp = Math.max(3, Math.min(W - 3, fp0));
  if (q0 - LQ > 7.5) {
    const ob = 0.95, oh = 0.78 * ob, R = ob / 2, cy = 0.55;
    L.block(fp - 0.75, 0, fq - 0.6, fp + 0.75, 0.12, fq + 0.6, 'wood', '#5a3d28', { bevel: 0.02 });
    for (const sg of [-1, 1]) L.block(fp + sg * 0.62 - 0.07, 0.12, fq - 0.55, fp + sg * 0.62 + 0.07, cy + 0.08, fq + 0.55, 'wood', '#6a4a32', { bevel: 0.02, noCollide: true });
    L.g.mat('cast', shadeHex(CR.bronze, 0.7), { rough: 0.1 });
    L.lathe(fp, fq, [[0, cy], [R * 0.28, cy], [R * 0.48, cy + 0.03 * oh], [R * 0.6, cy + 0.12 * oh], [R * 0.64, cy + 0.35 * oh], [R * 0.78, cy + 0.65 * oh], [R * 0.95, cy + 0.9 * oh], [R, cy + 0.97 * oh], [R * 0.97, cy + oh]], { segs: 16, capTop: false });
    L.g.mat('cast', shadeHex(CR.bronze, 0.32));
    L.lathe(fp, fq, [[R * 0.94, cy + oh], [R * 0.88, cy + 0.95 * oh], [R * 0.72, cy + 0.7 * oh], [R * 0.58, cy + 0.4 * oh], [R * 0.5, cy + 0.18 * oh], [0, cy + 0.14 * oh]], { segs: 16, capTop: false, capBottom: false });
    L.g.mat('paint', '#1e1a16'); L.box(fp + R * 0.6, cy + 0.3 * oh, fq - 0.012, fp + R * 0.97, cy + 0.98 * oh, fq + 0.012, { faces: 'pP' });
    L.solid(fp - 0.75, 0, fq - 0.6, fp + 0.75, 1.4, fq + 0.6);
    L.flush({ tier: 's' });
    L.lamp('globe', fp + (innerP < fp ? -1.1 : 1.1), H, fq, { drop: 0.7, K: 2900, power: c.night ? 0.3 : 1.2, clip: L.clip(0, 0.3, W, D, -0.2, H + 0.1, 0.05), range: 7 });
    const yr = 60 + (seed % 90), whoB = someone(new Rng(seed ^ 0x0b0b)), obl = WORDS.oldBell(whoB, yr)[(seed >>> 3) % 4];
    L.g.mat('cast', CR.gold, { rough: -0.3 }); L.box(fp - 0.22, 0.24, fq - 0.63, fp + 0.22, 0.4, fq - 0.6);
    L.act(fp, 1.0, fq - 0.5, 1.4, 'Read about the old treble', (gm) => { L.sfx(gm, 'clunk', fp, 0.9, fq, { vol: 0.2 }); return tell(gm, 'The old treble', [obl]); });
    // the tower book on its lectern, toward the door; two coat stands with coats on, the other side
    const bp = fp + (innerP < fp ? -2.2 : 2.2);
    await T();
    L.prop('books.lectern', bp, 0, fq, L.yaw(0, -1), { wood: '#5a3d28' });
    L.act(bp, 1.1, fq - 0.4, 1.2, 'Read the tower book', async (gm) => { await tell(gm, 'The tower book', [WORDS.TOWER_BOOK[(seed >>> 5) % 4], WORDS.TOWER_BOOK[((seed >>> 5) + 2) % 4]]); note(gm, WORDS.BOOK_SIGNED[(seed >>> 7) % 4]); });
    await T();
    // the handbell table, the other side of the inner door: twelve handbells on felt, chairs round it
    const hd = innerP < pc ? -1 : 1; let hp = innerP + hd * 5.2; if (hp < 3.2 || hp > W - 3.2) hp = fp + (fp > innerP ? 4.8 : -4.8);
    hp = Math.max(3.2, Math.min(W - 3.2, hp));
    const hq = fq + 0.4;
    L.prop('table', hp, 0, hq, L.yaw(0, 1), { w: 2.6, d: 1.0, h: 0.78, wood: '#6a4a32' });
    L.floor(hp - 1.25, hq - 0.45, hp + 1.25, hq + 0.45, 0.79, 'felt', CR.indigo, { noCollide: true });
    for (let k = 0; k < 12; k++) {
      const bp2 = hp - 1.05 + (k % 6) * 0.42, bq2 = hq + (k < 6 ? -0.2 : 0.2), hr = 0.07 - k * 0.0025;
      L.g.mat('cast', CR.bronze, { rough: -0.3 });
      L.lathe(bp2, bq2, [[hr, 0.8], [hr * 0.95, 0.8 + hr * 0.4], [hr * 0.62, 0.8 + hr * 1.2], [hr * 0.4, 0.8 + hr * 1.5], [0, 0.8 + hr * 1.55]], { segs: 10, capBottom: false });
      L.g.mat('leather', k % 2 ? CR.plum : '#5a3424'); L.box(bp2 - 0.012, 0.8 + hr * 1.5, bq2 - 0.03, bp2 + 0.012, 0.8 + hr * 1.5 + 0.09, bq2 + 0.03);
    }
    L.flush({ tier: 'd' });
    for (const [dp, dq, yy] of [[-0.8, -0.95, 0], [0.8, -0.95, 0], [-0.8, 0.95, Math.PI], [0.8, 0.95, Math.PI]]) {
      L.prop('chair', hp + dp, 0, hq + dq, L.yaw(0, dq < 0 ? 1 : -1), { wood: '#6a4a32' });
      if (busyNow || c.klass) L.spot('sit', hp + dp, 0.46, hq + dq * 0.92, L.yaw(0, dq < 0 ? 1 : -1), { tags: ['ringwell', 'bells', 'learn'] });
      void yy;
    }
    L.g.mat('cast', CR.gold, { rough: -0.3 }); L.box(hp - 0.3, 0.84, hq + 0.48, hp + 0.3, 0.92, hq + 0.51);
    L.act(hp, 1.0, hq - 0.6, 1.5, 'Ring the handbells', (gm) => ringHand(gm, hp, hq));
    for (const k of [0, 1]) L.prop('hall.coatstand', fp + (innerP < fp ? 1.6 : -1.6) + k * (innerP < fp ? 0.9 : -0.9), 0, fq - 0.4 + k * 0.5, k * 0.9, { seed: seed + k, n: 3 });
    await T();
  }
  // the peal boards: the back wall, and round the well under the frame; felt above them up to the frame
  const boardsT = c.BOARDS;
  pealBoards(L, 'p', D - 0.17, -1, boardWall.a0, boardWall.a1, boardWall.y0, boardWall.y1, new Rng(seed ^ 0x51), boardsT);
  await T();
  const br = new Rng(seed ^ 0x77), felt = [CR.oatmeal, shadeHex(CR.oatmeal, 0.88), CR.charcoal];
  pealBoards(L, 'p', q0 + 0.09, 1, p0 + 0.4, p1 - 0.4, 3.75, 5.0, br, boardsT); pealBoards(L, 'p', q1 - 0.09, -1, p0 + 0.4, p1 - 0.4, 3.75, 5.0, br, boardsT);
  pealBoards(L, 'q', p0 + 0.09, 1, q0 + 0.4, q1 - 0.4, 3.75, 5.0, br, boardsT); pealBoards(L, 'q', p1 - 0.09, -1, q0 + 0.4, q1 - 0.4, 3.75, 5.0, br, boardsT);
  await T();
  feltRun(L, 'p', q0 + 0.09, 1, p0 + 0.3, p1 - 0.3, 5.25, 6.7, felt, 1.4); feltRun(L, 'p', q1 - 0.09, -1, p0 + 0.3, p1 - 0.3, 5.25, 6.7, felt, 1.4);
  feltRun(L, 'q', p0 + 0.09, 1, q0 + 0.3, q1 - 0.3, 5.25, 6.7, felt, 1.4); feltRun(L, 'q', p1 - 0.09, -1, q0 + 0.3, q1 - 0.3, 5.25, 6.7, felt, 1.4);
  // felt baffles under the low ceiling in front of and behind the well
  baffles(L, 1.0, W - 1.0, LQ + 1.2, q0 - 1.2, H, 2.6, [CR.oatmeal, shadeHex(CR.charcoal, 1.3)]);
  if (D - q1 > 3) baffles(L, 1.0, W - 1.0, q1 + 1.4, D - 1.0, H, 2.6, [shadeHex(CR.charcoal, 1.3), CR.oatmeal]);
  await T();
  // the calls slate on a stand at the floor's edge, by the treble; a box for a child at the treble
  const sl = [pc + (ring[0].rp > pc ? -2.6 : 2.6), q0 + 0.9];
  L.block(sl[0] - 0.05, 0, sl[1] - 0.05, sl[0] + 0.05, 1.0, sl[1] + 0.05, 'wood', '#5a3d28', { noCollide: true });
  L.sign({ kind: 'chalk', title: 'CALLS', lines: WORDS.CALLS_SLATE.slice() }, sl[0], 1.55, sl[1] - 0.06, [0, -1], { w: 0.8, h: 1.0 });
  L.solid(sl[0] - 0.45, 0, sl[1] - 0.1, sl[0] + 0.45, 2.1, sl[1] + 0.05);
  const tb = ring[0].stand, tbx = [tb[0] + (pc - tb[0]) * 0.18, tb[1] + (qc - tb[1]) * 0.18];
  L.block(tbx[0] - 0.25, 0, tbx[1] - 0.18, tbx[0] + 0.25, 0.26, tbx[1] + 0.18, 'wood', '#8a6a48', { bevel: 0.02, noCollide: true });
  await T();

  // ---------------- light ----------------
  const pw = c.night ? 0.22 : 1, clipAll = L.clip(0, 0.3, W, D, -0.2, H + 0.1, 0.05), clipWell = L.clip(p0, q0, p1, q1, -0.2, HT + 0.1, 0.05);
  L.lamp('globe', pc, HT, qc, { drop: 2.3, K: 3000, power: 2.6 * pw, clip: L.clip(0, 0.3, W, D, -0.2, HT + 0.1, 0.05), range: 13 });
  for (const qq of [q0 + 0.5, q1 - 0.5]) L.lamp('strip', pc - 5.6, 5.05, qq, { toPQ: [pc + 5.6, 5.05, qq], K: 3000, power: 1.3 * pw, clip: clipWell, range: 8 });
  for (const o of st) { const m = (o.a0 + o.a1) / 2, d = o.c - o.face * 0.6, pq = o.along === 'q' ? [d, m] : [m, d]; L.lamp('globe', pq[0], H, pq[1], { drop: 0.55, K: 2900, power: 1.2 * pw, clip: clipAll, range: 8 }); }
  L.lamp('globe', RR.mid[0], H, RR.mid[1], { drop: 0.6, K: 3000, power: 1.0 * pw, clip: clipAll, range: 6 });
  L.lamp('globe', lc[0], H, lc[1] - 1.4, { drop: 0.4, K: 3200, power: 1.1 * pw, clip: clipAll, range: 6 });
  L.lamp('globe', tea[0], H, tea[1], { drop: 0.8, K: 2700, power: 0.8 * pw, clip: clipAll, range: 5 });
  L.lamp('strip', boardWall.a0 + 0.5, 3.25, D - 0.5, { toPQ: [boardWall.a1 - 0.5, 3.25, D - 0.5], K: 2900, power: 0.9 * pw, clip: clipAll, range: 5 });
  L.glow(0, 0, 0.3, W, H, D, { sky: '#f0dcc0', ground: '#8a6a48', power: c.night ? 0.08 : 0.3 });
  L.glow(p0, H, q0, p1, HT, q1, { sky: '#e8d8bc', ground: '#6a5038', power: c.night ? 0.05 : 0.22 });
  await T();

  // ---------------- people ----------------
  const tagR = ['ringwell', 'bells'];
  // (the treble's ringer stands a pace back, so a guest who takes the treble has the rope to themselves)
  if (c.open) for (const b of ring) { const k = b.i === 0 ? 0.95 : 0, sp = [b.stand[0] + Math.cos(b.a) * k, b.stand[1] + Math.sin(b.a) * k]; L.spot('stand', sp[0], 0, sp[1], L.yaw(pc - sp[0], qc - sp[1]), { tags: tagR.concat(['ringer']) }); }
  if (c.practice) {
    L.spot('stand', tbx[0], 0.26, tbx[1], L.yaw(pc - tbx[0], qc - tbx[1]), { tags: tagR.concat(['child', 'learn', 'kids']) });
    L.spot('stand', pc + (sl[0] - pc) * 0.6, 0, q0 + 1.6, L.yaw(0, 1), { tags: tagR.concat(['captain']) });
    seats.forEach((st2) => L.spot('sit', st2.p, st2.y, st2.q, st2.yaw, { tags: tagR.concat(['watch', 'cup']) }));
    L.spot('work', tea[0], 0, tea[1] + 0.7, L.yaw(0, -1), { tags: tagR.concat(['cook']) });
  } else if (c.quarter) {
    seats.forEach((st2, k) => { if (k % 2 === 0) L.spot('sit', st2.p, st2.y, st2.q, st2.yaw, { tags: tagR.concat(['watch', 'naming']) }); });
  } else if (c.klass) {
    L.spot('stand', db.rp + 0.9, 0, db.rq - 1.0, L.yaw(-1, 0.3), { tags: tagR.concat(['teach']) });
    for (let k = 0; k < 3; k++) L.spot('play', db.rp - 0.8 + k * 0.6, 0, db.rq - 2.0 - (k % 2) * 0.4, L.yaw(0, 1), { tags: tagR.concat(['learn', 'kids']) });
    seats.forEach((st2, k) => { if (k % 3 === 0) L.spot('sit', st2.p, st2.y, st2.q, st2.yaw, { tags: tagR.concat(['watch']) }); });
  } else if (c.open) {
    L.spot('work', RR.work[0], 0, RR.work[1], RR.work[2], { tags: tagR.concat(['mend']) });
    L.spot('work', pc + 3.4, 0, qc - 3.6, 0.6, { tags: tagR.concat(['sweep']) });
    seats.forEach((st2, k) => { if (k % 5 === 2) L.spot('sit', st2.p, st2.y, st2.q, st2.yaw, { tags: tagR.concat(['watch']) }); });
  }
  // walkways: in from the lobby, round the floor, to the rope room, the dumb bell and the table
  const lo = 7.0, side = pc + sideP * lo;
  L.path([[pc - lo, qc - lo], [pc + lo, qc - lo], [pc + lo, qc + lo], [pc - lo, qc + lo], [pc - lo, qc - lo]], { width: 1.0, tags: tagR });
  if (lay === 0) L.path([[innerP, LQ + 1.2], [Math.max(pc - lo, Math.min(pc + lo, innerP)), qc - lo]], { width: 1.1 });
  else L.path([[innerP, LQ + 1.2], [side, LQ + 2.0], [side, qc - lo]], { width: 1.1 });
  L.path([[RR.door[0], RR.door[1] + 0.8], [RR.door[0], RR.door[1] - 0.9], [pc - lo, Math.min(qc + lo, RR.door[1] - 0.9)]], { width: 1.0 });
  L.path([[db.rp, db.rq - 1.6], [lc[0] < pc ? pc - lo : pc + lo, Math.max(qc - lo, Math.min(qc + lo, db.rq - 1.6))]], { width: 1.0 });
  await T();

  await play(c, { seats, st, RR, db, dm, dr, tea, sl, boardWall, lc, busyNow, share });
}

const COLOUR = { [CR.indigo]: 'indigo', [CR.cream]: 'cream', [CR.plum]: 'plum', [CR.primrose]: 'primrose', [CR.slate]: 'slate blue', [CR.violet]: 'violet', [CR.gold]: 'gold', '#9b2f3a': 'red', '#7a2a30': 'red' };
const wait = (sec) => new Promise((res) => setTimeout(res, Math.max(0, sec) * 1000));
const capName = (t) => t.charAt(0) + t.slice(1).toLowerCase();

async function play(c, f) {
  const { s, lot, game, L, info, seed, dk, gf, band, nb, pc, qc, p0, p1, q0, q1, ring, bells, captain, keeper, teacher, row } = c;
  const { HT } = RW, F = s.frame, cp = L.P(pc, qc), rr = new Rng(seed ^ 0x2b2b);
  const notes = ring.map((b) => b.note), rounds = notes.map((v, i) => i);
  const pos = game.toListener ? () => game.toListener(F, cp[0], 5.6, cp[1]) : undefined;
  const B = makeBand({ s, game, nb, notes, row, pos, vol: 0.85, radius: 10 }); f.share.B = B;
  if (game.audio && game.audio.warmBells) { try { game.audio.warmBells(notes, { size: 'tower', muffled: false }); game.audio.warmBells(notes, { size: 'tower', muffled: true }); } catch (e) { /* no audio */ } }
  const inside = () => { const z = game.zone; return !!z && (z.id === lot.id || z.id === lot.id + ':well'); };
  const sub = (who, text, dur) => { if (game.ui && game.ui.subtitle && inside()) game.ui.subtitle(who, text, dur || 3); };
  const P = { busy: false, locked: false }, Dd = { busy: false, t: 0, dur: 0, from: -1, on: false };
  const capN = firstOf(captain), keepN = firstOf(keeper), teachN = firstOf(teacher);
  const mm = (sec) => (sec >= 90 ? Math.round(sec / 60) + ' minutes' : Math.round(sec) + ' seconds');

  // what the captain says as each row starts (only to a guest inside)
  const rowSay = (calls, kind) => (i, Tt) => {
    if (Tt.cut) return;
    if (i === 0) sub(capN, pick(seed + rr.i(0, 9), 61, WORDS.CAPTAIN), 3);
    if (kind && WORDS.GO_CALL[kind] && i === 1) sub(capN, pick(seed, 62, WORDS.GO_CALL[kind]), 2.5);
    if (calls) for (const cl of calls) if (cl.at === i) sub(capN, pick(seed + i, 63, WORDS.CHANGE_SAID[cl.text] || [cl.text + '.']), 2.5);
    if (!calls && i === Tt.rows.length - 3) sub(capN, pick(seed + i, 64, WORDS.STAND_CALL), 3);
  };
  // the practice and the Saturday quarter ring by themselves, a touch at a time, with a rest between
  let auto = f.busyNow, cyc = 0, chk = 0;
  const autoNext = () => {
    const kinds = c.practice ? ['slate', 'plain-hunt', 'plain-bob', 'rounds', 'plain-bob'] : ['plain-bob', 'plain-bob', 'rounds'];
    const k = kinds[cyc % kinds.length]; cyc++;
    if (k === 'slate') { const t = slateTouch(nb); B.ring(t.rows, { rest: cyc === 1 ? 1 : rr.f(12, 22), onRow: rowSay(t.calls, null) }); }
    else B.ring(methodRows(nb, k), { rest: cyc === 1 ? 1 : rr.f(12, 22), onRow: rowSay(null, k) });
  };
  // ---------------- every frame: the band, the bells, the ropes, the dumb bell ----------------
  s.every((dt) => {
    chk -= dt;
    if (chk <= 0) { chk = 5; const h = game.clock ? game.clock.hours : 13, d = game.clock && game.clock.dayName ? game.clock.dayName() : c.day; auto = (d === 'Thursday' && h >= 19 && h < 22) || (c.quarterSat && d === 'Saturday' && h >= 10 && h < 12); }
    if (auto && !P.busy && !B.busy()) autoNext();
    B.update(dt);
    const rest = c.night && !B.busy() ? 0 : -A_UP;
    for (const e of bells) {
      const th = B.angle(e.b.i, rest);
      if (e.m) e.m.swing('q', th);
      if (e.rope) e.rope.to(e.b.rp, rest === 0 && th === 0 ? 1.6 : 0.8 * (1 + th / A_UP), e.b.rq);
    }
    let dth = c.night ? 0 : -A_UP;
    if (Dd.on) { Dd.t += dt; const u = Math.min(1, Dd.t / Dd.dur); dth = A_UP * Dd.from * Math.cos(Math.PI * u); if (u >= 1) { Dd.on = false; Dd.from = -Dd.from; L.sfx(game, 'clunk', f.db.pp, DUMB.PY, f.db.pq, { vol: 0.25 }); } }
    else if (!c.night) dth = A_UP * Dd.from;
    if (f.dm) f.dm.swing('q', dth);
    if (f.dr) f.dr.to(f.db.rp, c.night ? DUMB.travel : DUMB.travel / 2 * (1 + dth / A_UP), f.db.rq);
  });
  s.onDispose(() => { if (P.locked && game.player) { game.player.locked = false; P.locked = false; } });
  const done = (gm) => bump(gm, 'cr.ringwell.touches');

  // ---------------- the set pieces ----------------
  const askTouch = async (gm) => {
    if (c.night) return tell(gm, keepN, [pick(seed, 70, WORDS.NO_RING_NIGHT)]);
    if (P.busy) return note(gm, 'The band is ringing for you already. Listen.');
    const v = await choose(gm, keepN, 'Ask for a touch', WORDS.TOUCHES.map((t) => ({ label: t.label, sub: t.sub, value: t.id })).concat([{ label: 'Not now', sub: '', value: '__no' }]));
    if (!v || v === '__no') return;
    await tell(gm, keepN, [pick(seed + cyc, 71, WORDS.TOUCH_ASK)]);
    P.busy = true; B.preempt();
    const rows = methodRows(nb, v), secs = rows.length * row * (1 + 0.5 / nb);
    B.ring(rows, { vol: 0.85, onRow: rowSay(null, v), onEnd: () => { P.busy = false; const n = done(gm); note(gm, pick(seed + n, 72, WORDS.TOUCH_DONE) + ' ' + (rows.length - 1) + ' changes in ' + mm(secs) + '. Touches you have rung or called in Carillon: ' + n + '.'); } });
  };
  const callChanges = async (gm) => {
    if (c.night) return tell(gm, 'The calls slate', [WORDS.CALLS_SLATE.join(' · '), pick(seed, 73, WORDS.NO_RING_NIGHT)]);
    if (P.busy) return;
    const who = c.practice ? capN : keepN;
    await tell(gm, who, [pick(seed, 74, WORDS.CALL_OPEN)]);
    P.busy = true; B.preempt();
    const Tt = B.ring([rounds, rounds], { mode: 'live', vol: 0.85 });
    let called = 0, si = 1;
    for (;;) {
      const opts = [], seen = {};
      const slateNext = WORDS.CALLS_SLATE[si];
      const add = (v, sb) => { if (seen[v]) return; seen[v] = 1; opts.push({ label: v, sub: sb || '', value: v }); };
      if (slateNext && slateNext !== 'Stand' && (slateNext === 'Rounds' || (() => { const [a, , b] = slateNext.split(' '); return !!applyCall(Tt.order, +a, +b); })())) add(slateNext, 'next on the slate');
      for (const cl of callsFrom(Tt.order)) if (opts.length < 4) add(cl);
      if (!Tt.order.every((v, i) => v === i)) add('Rounds', 'back into rounds');
      add('Stand', 'set the bells and stop');
      const v = await choose(gm, who, 'Ringing ' + rowText(Tt.order) + '. Your call', opts);
      if (Tt.done) break;
      if (!v || v === 'Stand') { B.stand(Tt); sub('You', 'Stand next.', 2); break; }
      let nx = null;
      if (v === 'Rounds') nx = rounds.slice(); else { const [a, , b] = v.split(' '); nx = applyCall(Tt.order, +a, +b); }
      if (!nx) continue;
      B.call(Tt, nx); called++; sub('You', v + '.', 2);
      if (v === slateNext) si++;
      await wait(row * 2.4);
    }
    while (!Tt.done && s.active !== false) await wait(0.5);
    P.busy = false;
    const n = done(gm);
    note(gm, pick(seed + n, 75, WORDS.callDone(called, rowText(rounds))) + ' Touches you have rung or called in Carillon: ' + n + '.');
  };
  const dumbBellTry = async (gm) => {
    if (c.night) return tell(gm, 'The dumb bell', [pick(seed, 76, WORDS.DUMB_NIGHT)]);
    if (Dd.busy) return;
    Dd.busy = true;
    const who = c.klass ? teachN : keepN, dur = row * 1.0;
    try {
      await tell(gm, who, [pick(seed, 77, WORDS.DUMB_OPEN)]);
      let waits = 0;
      for (let k = 0; k < 3; k++) {
        const pq = WORDS.PULLS[k];
        const v = await choose(gm, who, pq.prompt, [{ label: pq.opts[0], value: 'a' }, { label: pq.opts[1], value: 'b' }]);
        if (!v) return;
        if (v === 'b') waits++;
        Dd.t = 0; Dd.dur = dur; Dd.on = true;
        if (game.ui && game.ui.subtitle) game.ui.subtitle(null, pick(seed + k * 3 + waits, 78 + k, v === 'b' ? WORDS.PULL_WAIT : WORDS.PULL_EARLY), Math.max(2.5, dur + 1));
        await wait(dur + 0.6);
      }
      const pct = (1 / Math.sqrt(gf) - 1) * 100;
      await tell(gm, who, waits === 3 ? [pick(seed, 81, WORDS.NOT_LATE), pick(seed, 82, WORDS.lateMore(band, gf, pct, dk.deck))] : [WORDS.LATE, pick(seed, 83, WORDS.lateMore(band, gf, pct, dk.deck))]);
      bump(gm, 'cr.ringwell.dumb');
    } finally { Dd.busy = false; }
  };
  const takeTreble = async (gm) => {
    if (P.busy || !gm.player) return;
    P.busy = true; B.preempt();
    await tell(gm, capN, [pick(seed, 84, WORDS.TREBLE_IN)]);
    const t0 = ring[0], a = L.P(t0.stand[0], t0.stand[1]), pl = gm.player;
    pl.place(F, a[0], 0, a[1], L.look(t0.rp - t0.stand[0], t0.rq - t0.stand[1]), 0.24); pl.locked = true; P.locked = true;
    await choose(gm, capN, 'Look to. Treble\'s going.', [{ label: 'Pull off. "She\'s gone."', value: 'go' }]);
    const t = slateTouch(nb);
    B.ring(t.rows, { vol: 0.9, onRow: rowSay(t.calls, null), onEnd: async () => {
      if (P.locked && gm.player) { gm.player.locked = false; P.locked = false; }
      P.busy = false; const n = done(gm);
      await tell(gm, capN, [pick(seed + n, 85, WORDS.TREBLE_OUT), 'Touches you have rung or called in Carillon: ' + n + '.']);
    } });
  };
  void HT; void q1; void p1; void p0; void info;
  addActs(c, f, { B, P, askTouch, callChanges, dumbBellTry, takeTreble, capN, keepN, teachN });
}

// ---------------- the things to read and use, and the zones ----------------
function addActs(c, f, x) {
  const { s, lot, L, info, seed, dk, gf, nb, pc, qc, p0, p1, q0, q1, D, LQ, innerP, doorP, lp0, ring } = c;
  const { B, P } = x, { HT, H } = RW, n4 = (k) => (seed >>> k) % 4;
  // the rule by the door: fore and aft
  const u = Math.sqrt(1.52 * 9.81 * gf), pct = 2 * u / dk.V * 100, plateP = innerP + (innerP > doorP ? -1.25 : 1.25);
  L.act(plateP, 1.5, LQ - 0.5, 1.3, 'Read the rule by the door', (gm) => { found(gm, 'fore-and-aft'); const rl = WORDS.ruleLines(u, dk.V, pct); return tell(gm, 'The rule by the door', [rl[0], rl[1][n4(1)], rl[2][n4(3)]]); });
  // the thank-you board, and what the decks above chalked under it
  const th = WORDS.thanksBoard(seed), TR = WORDS.THANKS_REPLIES, ti = seed % TR.length;
  L.act(lp0 + 0.6, 1.5, 2.4, 1.3, 'Read the board by the door', (gm) => { custom(gm, 'Sing it back'); return tell(gm, capName(th[0]), [th.slice(1).join(' '), TR[ti], TR[(ti + 2) % TR.length]]); });
  // the peal boards: minutes at this deck (a bell is a pendulum)
  const perChange = (nb === 8 ? 2.35 : 1.95) * (1 + 0.5 / nb), M = (ch, gg) => Math.round(ch * perChange / 60 / Math.sqrt(gg || gf));
  const rn = new Rng(seed ^ 0x3c3c), who = [0, 1, 2].map(() => someone(rn));
  const bw = f.boardWall;
  L.act((bw.a0 + bw.a1) / 2, (bw.y0 + bw.y1) / 2, D - 1.0, 2.4, 'Read the peal boards', (gm) => { found(gm, 'slow-bell'); return tell(gm, 'The peal boards', WORDS.boardLines({ nb, M, who, g: gf, kind: seed % 6 })); });
  // the calls slate: call the changes (the band rings what you call)
  L.act(f.sl[0], 1.4, f.sl[1] - 0.7, 1.5, () => (c.night || P.busy ? 'Read the calls slate' : 'Call the changes'), (gm) => (P.busy ? tell(gm, 'The calls slate', [WORDS.CALLS_SLATE.join(' · ')]) : x.callChanges(gm)));
  // the keeper (by day) or the captain (practice, the quarter) or the teacher (the learners' hour)
  const kp = [pc + (f.sl[0] > pc ? -2.6 : 2.6), q0 + 0.2];
  L.act(kp[0], 1.4, kp[1], 1.6, () => (c.practice || c.quarter ? 'Speak to the captain' : c.night ? 'Look round' : P.busy ? 'Listen' : 'Ask for a touch'), (gm) => {
    if (c.practice || c.quarter) return tell(gm, x.capN, [WORDS.PRACTICE_SAY[n4(2)], WORDS.PRACTICE_SAY[(n4(2) + 1) % 4]]);
    if (c.night) return tell(gm, capName(c.nm[0]), [WORDS.NIGHT_SAY[n4(4)]]);
    if (P.busy) return note(gm, 'The band is ringing. Every rope rising and falling through the ring, every wheel turning the same way.');
    return (async () => { await tell(gm, c.klass ? x.teachN : x.keepN, c.klass ? [WORDS.CLASS_SAY[n4(5)]] : [WORDS.KEEPER[n4(5)]].concat(nb === 8 ? [WORDS.KEEPER8] : [])); await x.askTouch(gm); })();
  });
  // take the treble with the band (practice, the quarter, the learners' hour)
  const tr = ring[0].stand;
  L.act(tr[0], 1.3, tr[1], 1.2, 'Take the treble', (gm) => x.takeTreble(gm), { enabled: () => (c.practice || c.quarter || c.klass) && !P.busy, priority: 0.2 });
  // the tenor's sally: the weight
  const tn = ring[nb - 1], tname = someone(new Rng(seed ^ 0x99)), yrs = 40 + (seed % 37), spl = 9 + (seed % 23);
  L.act(tn.rp, 1.4, tn.rq, 1.0, 'Hold the tenor\'s sally', (gm) => {
    if (B.busy()) return note(gm, 'Not while it is ringing. The tenor\'s sally goes up past your head at every stroke, and its ringer is watching you.');
    const tl = WORDS.tenorLines(tn.kg, Math.round(tn.kg * gf), tname, yrs, spl); return tell(gm, 'The tenor', [tl[0], tl[1][n4(6)]]);
  });
  // the dumb bell
  L.act(f.db.rp, 1.3, f.db.rq - 0.6, 1.3, 'Try the dumb bell', (gm) => x.dumbBellTry(gm));
  // the rope room
  const cor = 0.4576 / (9.81 * gf) * 100, sd = c.sally.map((t) => COLOUR[t] || 'cream'), sname = sd[0] + ', ' + sd[1] + ' and ' + sd[2];
  L.act(f.RR.look[0], 1.5, f.RR.look[1], 1.8, 'Look at the spare ropes', (gm) => { const rl = WORDS.ropeLines(cor, sname); return tell(gm, 'The rope room', [rl[0], rl[1 + n4(7) % 4]]); });
  // sit with the watchers
  const s0 = f.st[0], seat = f.seats.find((st) => Math.abs(st.y - 0.46) < 0.01) || f.seats[0];
  if (seat) L.act(seat.p, 0.9, seat.q, 1.2, 'Sit with the watchers', (gm) => {
    const mode = B.busy() ? 'practice' : c.klass ? 'class' : 'quiet';
    return sitAWhile(L, gm, seat.p, seat.q, s0.along === 'q' ? s0.face : 0, s0.along === 'q' ? 0 : s0.face, 0, WORDS.BENCH[mode][(n4(8) + (gm.flags ? tally(gm, 'cr.ringwell.touches') : 0)) % 4], 0);
  });
  // the watchers' broth
  L.act(f.tea[0], 1.0, f.tea[1], 1.3, 'Take a cup of broth', (gm) => { L.sfx(gm, 'lid-up', f.tea[0], 0.9, f.tea[1], { vol: 0.5 }); note(gm, WORDS.TEA[n4(9)]); });
  // look up into the well
  L.act(pc, 1.7, qc, 2.2, 'Look up into the well', (gm) => {
    const t = c.night ? WORDS.NIGHT_SAY[(n4(10) + 1) % 4] : B.busy() ? WORDS.BENCH.practice[1] : WORDS.LOOKUP[n4(10)];
    note(gm, t);
  }, { wide: true });

  // ---------------- zones: the whole room at 3.4, the well over the floor to 7 ----------------
  const zn = capName(c.nm[0]), amb = c.practice || c.quarter ? 'hall' : 'quiet';
  const zs = info.name + ' · ' + (nb === 8 ? 'eight' : 'six') + ' bells · ' + (c.practice ? 'practice night' : c.quarter ? 'a quarter peal' : c.night ? 'down for the night' : 'half-muffled');
  L.zone({ place: 'carillon-ringwell', name: zn, sub: zs, ambience: amb, reverb: 'ring', cell: info.key, top: H, env: { warmth: 0.3, bloom: 0.07, vignette: 0.28 } });
  const wb = L.B(p0, q0, p1, q1);
  const lp = L.P(pc, qc);
  // (ring: where things are, for the test tools that step inside)
  s.zoneBox({ id: lot.id + ':well', place: 'carillon-ringwell', box: [wb[0], -0.5, wb[1], wb[2], HT, wb[3]], name: zn, sub: zs, ambience: amb, reverb: 'ring', cell: info.key, headroom: HT - 0.4, env: { warmth: 0.3, bloom: 0.07, vignette: 0.28 },
    ring: { c: lp, dq: L.dir(0, 1), dp: L.dir(1, 0), door: L.P(innerP, LQ + 1.5), dumb: L.P(f.db.rp, f.db.rq - 1.4), boards: L.P((bw.a0 + bw.a1) / 2, D - 3.5), lay: c.lay, nb, band: c.band } });
  if (c.practice) s.loop('murmur', lp[0], 1.2, lp[1], { vol: 0.2, radius: 16, param: 0.35 });
  else if (c.klass) s.loop('kids', lp[0], 1.2, lp[1], { vol: 0.1, radius: 14 });
  else s.loop('air', lp[0], 2, lp[1], { vol: 0.05, radius: 20 });
  void q1;
}
