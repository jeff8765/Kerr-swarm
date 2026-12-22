// special.bellshelf: the light, the moving bells, the hand-bell team's band, the things to use, the people and the zone.
// Called by lots_special_bellshelf.js with the plan it made (c).
import { note } from '../../city/lots.js';
import { shadeHex } from '../../core/util.js';
import { pick, sitAWhile, noticeBoard } from '../../places/lots_quiet_kit.js';
import { pealRows } from '../../audio/bells.js';
import { CR, firstOf, found, custom, tally, bump, tell, choose, mover, owned, strike } from './lots_special_kit.js';
import { CUB, drawHandBell, drawLadder, wallPt } from './lots_special_bellshelf_parts.js';
import { KEEPER, SHUT, THURSDAY, REG_TITLE, REG_ASK, REG_OPEN, REG_FOUND, REG_SELF, CARD_MORE, OLD_CARD, OLD_MORE, RULE, ruleSum, SWING_ASK, SWING_ALONG, SWING_ACROSS,
  ROUNDS, ROUND_IN, ROUND_DONE, ROUND_KEEPER, BUSY, SATURDAY, BENCH, CHILD, TABLE_TAG, DRAWINGS, NO_CARD, CASE, boardLines } from './lots_special_bellshelf_words.js';

// twenty hand bells in F, treble D7 down to the tenor F4 (the drum's music is in F)
export const NOTES = [98, 96, 94, 93, 91, 89, 88, 86, 84, 82, 81, 79, 77, 76, 74, 72, 70, 69, 67, 65];
const A = 1.05;                         // how far a hand bell swings either side as it strikes, radians
const wait = (sec) => new Promise((res) => setTimeout(res, Math.max(0, sec) * 1000));

export async function addBellshelfPlay(c) {
  const { s, lot, game, L, g, W, D, H, info, seed, region, pc, tq0, tq1, ht, T } = c;
  const n4 = (k) => (seed >>> k) % 4, F = s.frame;
  const pw = c.open ? 1 : 0.22;
  const clipAll = L.clip(0, 0.3, W, D, -0.2, H + 0.1, 0.05);

  // ---------------- light: low globes over the felt, strips along the cornices, the register's lamp ----------------
  const nG = (tq1 - tq0) > 10 ? 4 : 3;
  for (let k = 0; k < nG; k++) L.lamp('globe', pc, 1.95, tq0 + 1.0 + (tq1 - tq0 - 2.0) * k / (nG - 1), { drop: H - 1.95, K: 2800, power: 1.0 * pw, clip: clipAll, range: 6 });
  for (const wl of [c.sideA, c.sideB]) { const p = wl.c + wl.dir * 0.75; L.lamp('strip', p, 3.3, wl.u0 + 0.6, { toPQ: [p, 3.3, wl.u1 - 0.6], K: 3000, power: 1.0 * pw, clip: clipAll, range: 5 }); }
  L.lamp('strip', 1.2, 3.3, D - 0.8, { toPQ: [W - 1.2, 3.3, D - 0.8], K: 3000, power: 0.9 * pw, clip: clipAll, range: 5 });
  L.lamp('globe', c.regP, 2.0, c.regQ + 0.1, { drop: H - 2.0, K: 2700, power: 0.7 * pw, clip: clipAll, range: 4 });
  // the oldest bell keeps its lamp all night
  const oc = c.cubAt(c.oldC);
  if (oc) L.lamp('spot', oc.p, 3.3, oc.q - 0.5, { K: 2600, power: 0.35, clip: clipAll, range: 4, dir: [0, -1, 0], cone: [40, 18], lampFlag: false });
  L.glow(0, 0, 0.3, W, H, D, { sky: '#f2dfc4', ground: region === 'peal' ? '#7a5a44' : '#bba98a', power: c.open ? 0.3 : 0.07 });
  await T();

  // ---------------- the oldest bell: cracked, a felt band round its clapper ----------------
  if (oc) {
    const r = 0.1, y = oc.y, bp = oc.bp, bq = oc.bq;
    g.mat('cast', shadeHex(CR.bronze, 0.42), { rough: 0.1 });
    L.lathe(bp, bq, [[r, y], [r * 0.82, y + 0.1], [r * 0.45, y + 0.19], [0, y + 0.22]], { segs: 12, capBottom: false });
    g.mat('plain', '#15110e'); L.box(bp - 0.004, y + 0.01, oc.q - 0.002 - CUB.d * 0.5 + r * 0.95, bp + 0.004, y + 0.13, oc.q - CUB.d * 0.5 + r * 0.97, { faces: 'q' });
    g.mat('felt', CR.charcoal); L.box(bp - 0.04, y + 0.22, bq - 0.04, bp + 0.04, y + 0.27, bq + 0.04, { bevel: 0.01 });
    g.mat('cast', CR.gold, { rough: -0.3 }); L.box(oc.p - 0.08, y - 0.03, oc.q - 0.01, oc.p + 0.08, y + 0.005, oc.q + 0.004);
    s.flush({ tier: 'd', cast: false });
  }

  // ---------------- things that move: the register's bells, the featured bell, the ladders, the team's twenty ----------------
  const bellMover = (cub, wall, r, bronze, handle) => {
    const py = cub.y + r * 2.3 + 0.04;
    return { m: mover(L, [cub.bp, py, cub.bq], (Hh) => drawHandBell(Hh, cub.bp, py, cub.bq, r, bronze, handle), { radius: 0.4, far: 40 }), cub, wall, py, r, t: -1 };
  };
  const regB = c.entries.map((e, k) => { const cub = c.cubAt(e); return cub ? Object.assign(bellMover(cub, e.wall, 0.066 + k * 0.004, shadeHex(CR.bronze, region === 'peal' ? 0.8 : 1.05), [CR.plum, CR.indigo, CR.primrose, CR.charcoal][k]), { e, note: NOTES[6 + k * 3] }) : null; }).filter(Boolean);
  const fc = c.cubAt(c.feat);
  const featB = fc && (c.named || !c.feat.soon) ? Object.assign(bellMover(fc, c.feat.wall, 0.07, shadeHex(CR.bronze, 1.1), CR.primrose), { note: NOTES[9] }) : null;
  const ladders = [c.sideA, c.sideB].map((wl) => {
    const pf = wl.c + wl.dir * 1.05, q = (wl.u0 + wl.u1) / 2 + (wl === c.sideA ? -3 : 3);
    const m = mover(L, [pf, 0, q], (Hh) => drawLadder(Hh, pf, q, wl.c + wl.dir * CUB.d, shadeHex(c.wood, 1.15)), { radius: 2.2, cy: 1.6, far: 60 });
    return { wl, m, pf, q, from: q, to: q, t: 1 };
  });
  await T();
  // the team's bells rest mouth down on the felt in pairs, in front of where each ringer stands
  const sp = (tq1 - tq0 - 1.6) / 4, team = [];
  for (let b = 0; b < 20; b++) {
    const k = Math.floor(b / 2), side = k < 5 ? -1 : 1, j = side < 0 ? k : 9 - k, qk = tq0 + 0.8 + sp * j, hand = b % 2 ? 1 : -1;
    const r = 0.04 + 0.045 * b / 19, hh = r * 2.3, q = qk + hand * 0.17 * side;
    const rest = [pc + side * 0.3, ht + 0.04 + hh, q], held = [pc + side * 0.62, 1.18, q];
    const bronze = region === 'peal' ? shadeHex(CR.bronze, 0.9 - (b % 3) * 0.06) : shadeHex(CR.bronze, 1.08 - (b % 3) * 0.04);
    const m = mover(L, rest, (Hh) => drawHandBell(Hh, rest[0], rest[1], rest[2], r, bronze, b % 2 ? CR.cream : (region === 'peal' ? CR.plum : CR.primrose)), { radius: 0.3, far: 45 });
    team.push({ b, k, side, rest, held, m, stand: [pc + side * 1.0, qk] });
    if (b % 5 === 4) await T();
  }
  // a spare bell at the table's near end, for the guest to swing
  const spareC = [pc, tq0 + 0.25], spareY = ht + 0.04 + 0.075 * 2.3;
  const spare = mover(L, [spareC[0], spareY, spareC[1]], (Hh) => drawHandBell(Hh, spareC[0], spareY, spareC[1], 0.075, shadeHex(CR.bronze, 1.0), CR.indigo), { radius: 0.3 });
  const spareS = { on: false, t: 0, along: 'q', dur: 0 };
  await T();

  // ---------------- the band: one clock for what is seen and heard ----------------
  const B = { t: 0, last: null, T: null, next: 0, cyc: 0 };
  const pos = (() => { const a = L.P(pc, (tq0 + tq1) / 2); return game.toListener ? () => game.toListener(F, a[0], 1.2, a[1]) : undefined; })();
  if (game.audio && game.audio.warmBells) { try { game.audio.warmBells(NOTES, { size: 'hand' }); } catch (e) { /* no audio */ } }
  const audioOn = () => (game.audio && game.audio.ready ? game.audio : null);
  const clock = (dt) => {
    const a = audioOn(), ctx = a && a.context;
    if (ctx && ctx.state === 'running') { const now = ctx.currentTime, d = B.last === null ? dt : now - B.last; B.last = now; B.t += Math.max(0, Math.min(0.5, d)); }
    else { B.last = null; B.t += Math.min(0.25, Math.max(0, dt)); }
  };
  const rowStart = (X, r) => X.t0 + r * X.row + Math.floor(r / 2) * X.beat;
  const endT = (X) => rowStart(X, X.rows.length - 1) + X.n * X.beat;
  // ring(kind): 'r20' rounds on twenty, 'h12' plain hunt on the back twelve, 'h10' on the back ten
  const ring = (kind, onEnd) => {
    const idx = []; const first = kind === 'r20' ? 0 : kind === 'h12' ? 8 : 10; for (let b = first; b < 20; b++) idx.push(b);
    const n = idx.length, rows = pealRows(n, kind === 'r20' ? 'rounds' : 'plain-hunt', { start: 2, end: 2, max: kind === 'r20' ? 6 : undefined });
    if (rows.length % 2) rows.push(rows[rows.length - 1].slice());
    const row = n * (n > 12 ? 0.2 : 0.22);
    B.T = { kind, idx, rows, n, row, beat: row / n, t0: B.t + 1.4, started: false, handle: null, onEnd };
    return B.T;
  };
  const startAudio = (X) => {
    const a = audioOn(); if (!a || !a.peal) return;
    try { X.handle = owned(s, a.peal({ notes: X.idx.map((b) => NOTES[b]), method: X.rows, start: 0, end: 0, row: X.row, gap: 1, size: 'hand', pos, vol: 0.7, radius: 9, delay: Math.max(0, X.t0 - B.t - 0.25) })); } catch (e) { X.handle = null; }
  };
  // the pose of one bell now: lifted off the felt before the touch, swinging along the table as it strikes, set down after
  const poseOf = (X, b) => {
    const li = X.idx.indexOf(b); if (li < 0) return null;
    const t = B.t, lift = Math.max(0, Math.min(1, (t - (X.t0 - 1.2)) / 0.8)), down = Math.max(0, Math.min(1, (t - endT(X) - 0.6) / 0.8)), u = lift * (1 - down);
    let r = -1; const R = X.rows.length;
    const st = (rr) => rowStart(X, rr) + X.rows[rr].indexOf(li) * X.beat;
    let lo = 0, hi = R - 1; while (lo <= hi) { const mid = (lo + hi) >> 1; if (st(mid) <= t) { r = mid; lo = mid + 1; } else hi = mid - 1; }
    const sPrev = r < 0 ? -1 : (r % 2 === 0 ? 1 : -1);
    let th = A * sPrev;
    if (r + 1 < R) { const tb = st(r + 1), ta = r < 0 ? tb - X.row : st(r); if (t > ta) th = A * sPrev * Math.cos(Math.PI * (t - ta) / (tb - ta)); }
    return { u, th };
  };
  const busy = () => !!B.T;
  const sub = (who, text, dur) => { const z = game.zone; if (game.ui && game.ui.subtitle && z && z.id === lot.id) game.ui.subtitle(who, text, dur || 3); };
  const keepN = firstOf(c.keeper);
  const autoNext = () => { const kinds = ['r20', 'h12', 'r20', 'h10']; const k = kinds[B.cyc % kinds.length]; B.cyc++; ring(k, null); sub(null, pick(seed + B.cyc, 31, ROUND_IN), 3); };
  let chk = 0;
  s.every((dt) => {
    clock(dt);
    chk -= dt;
    if (chk <= 0) { chk = 4; const hh = game.clock ? game.clock.hours : 13, dd = game.clock && game.clock.dayName ? game.clock.dayName() : c.day; c.satNow = c.open && dd === 'Saturday' && hh >= 9.5 && hh < 12; }
    if (!B.T && c.satNow && B.t >= B.next) autoNext();
    const X = B.T;
    if (X && !X.started && B.t >= X.t0 - 0.9) { X.started = true; startAudio(X); }
    for (const tb of team) {
      if (!tb.m) continue;
      const ps = X ? poseOf(X, tb.b) : null;
      if (!ps || ps.u <= 0) { if (tb.moved) { tb.m.home(); tb.m.swing('q', 0); tb.moved = false; } continue; }
      tb.moved = true;
      const e = ps.u * ps.u * (3 - 2 * ps.u), a = tb.rest, b2 = tb.held;
      tb.m.to(a[0] + (b2[0] - a[0]) * e, a[1] + (b2[1] - a[1]) * e, a[2]);
      tb.m.swing('q', ps.th * e);
    }
    if (X && B.t > endT(X) + 1.6) { B.T = null; B.next = B.t + 14 + (seed % 9); if (X.onEnd) { try { X.onEnd(X); } catch (e) { /* gone */ } } }
    // the register's bells and the featured bell slide forward when found, and settle back after a while
    for (const rb of regB.concat(featB ? [featB] : [])) {
      if (!rb.m) continue;
      if (rb.t < 0) { rb.m.home(); continue; }
      rb.t += dt; const u = rb.t < 0.6 ? rb.t / 0.6 : rb.t > 14 ? Math.max(0, 1 - (rb.t - 14) / 0.8) : 1;
      if (rb.t > 15) { rb.t = -1; rb.m.home(); rb.m.swing('q', 0); continue; }
      const out = wallPt(rb.wall, rb.cub.u, CUB.d * 0.5 + 0.13 * u);
      rb.m.to(out[0], rb.py + 0.03 * u, out[1]);
      rb.m.swing(rb.wall.along === 'q' ? 'q' : 'p', 0.35 * Math.sin(rb.t * 5) * Math.max(0, 1 - rb.t / 2.5) * u);
    }
    for (const ld of ladders) { if (ld.t < 1) { ld.t = Math.min(1, ld.t + dt / 1.4); const e = ld.t * ld.t * (3 - 2 * ld.t); ld.q = ld.from + (ld.to - ld.from) * e; ld.m && ld.m.to(ld.pf, 0, ld.q); } }
    if (spareS.on && spare) {
      spareS.t += dt; const u = Math.min(1, spareS.t / spareS.dur), sw = Math.sin(u * Math.PI * 4);
      // along: even both ways; across: the spinward swing heavier and longer than the anti one
      const th = 0.9 * sw * (spareS.along === 'p' ? (sw > 0 ? 1.18 : 0.74) : 1);
      spare.to(spareC[0], spareY + 0.32 * Math.min(1, Math.sin(u * Math.PI) * 3), spareC[1]); spare.swing(spareS.along, th);
      if (u >= 1) { spareS.on = false; spare.home(); spare.swing('q', 0); }
    }
  });
  await addActs(c, { B, ring, busy, regB, featB, ladders, team, spare, spareS, spareC, keepN, sub, n4 });
}

const up = (t) => t.toUpperCase();
// a card of two names, as written on it
function cardText(e, named) {
  if (e.teodor) return 'TEODOR VASS, 118 · and, from Friday, Teodor Mbatha';
  void named;
  return up(e.dead) + ', ' + e.age + ' · and, from ' + e.when + ', ' + e.child;
}

async function addActs(c, x) {
  const { s, lot, game, L, W, D, H, info, seed, region, pc, tq0, tq1, ht, dk, T } = c;
  const { n4, keepN } = x, F = s.frame;
  const pct = 2 * 3 / dk.V * 100;
  // (the side wall nearer the door, or the one across the room from it)
  const where = (e) => (e.wall === c.back ? 'the back wall' : e.wall === c.feat.wall ? 'the wall on the door’s side' : 'the wall across from the door') + ', column ' + (e.col + 1) + ' from the front, row ' + (CUB.rows - e.row) + ' from the top';

  // ---------------- signs: the board by the door, the register's plate, the rule on the table's end ----------------
  const bl = boardLines(region, c.count.toLocaleString('en-GB'), c.empty.toLocaleString('en-GB'), info.pride && /bell/i.test(info.pride) ? info.pride : null, 40 + (seed % 60));
  const bdP = c.doorP + (c.doorP < pc ? 1.45 : -1.45);
  noticeBoard(L, Math.max(0.9, Math.min(W - 0.9, bdP)), 1.55, 0.34, 0, 1, seed ^ 0xb0a7d);
  await T();
  L.sign({ kind: 'plate', text: REG_ASK, lines: [] }, c.regP, 1.32, c.regQ - 0.31, [0, -1], { w: 0.5, h: 0.12 });
  await T();
  L.sign({ kind: 'plate', text: RULE, lines: [] }, pc, ht - 0.12, tq0 - 0.012, [0, -1], { w: 0.7, h: 0.11 });
  await T();
  L.act(Math.max(0.9, Math.min(W - 0.9, bdP)), 1.5, 0.9, 1.3, 'Read the board by the door', (gm) => tell(gm, c.nm, bl));

  // ---------------- the register: find a bell by either name ----------------
  const findBell = async (gm) => {
    const all = [c.feat].concat(c.entries);
    const opts = all.map((e, k) => ({ label: e.dead + ' · ' + e.child, sub: e === c.feat ? (e.soon && !c.named ? 'a naming still to come' : 'named this week') : where(e), value: k }));
    opts.push({ label: 'Close the book', sub: '', value: -1 });
    await tell(gm, REG_TITLE, [REG_OPEN[n4(1)]]);
    const v = await choose(gm, REG_TITLE, REG_ASK, opts);
    if (v === null || v === undefined || v < 0) return;
    const e = all[v], rb = e === c.feat ? x.featB : x.regB.find((b) => b.e === e);
    L.sfx(gm, 'paper', c.regP, 1.1, c.regQ, { vol: 0.4 });
    // the ladder runs along its rail to a high cubby
    if (e.row >= 5) { const ld = x.ladders.find((l) => l.wl === e.wall); const cub = c.cubAt(e); if (ld && cub) { ld.from = ld.q; ld.to = cub.u + (cub.u > ld.q ? -0.45 : 0.45); ld.t = 0; } }
    if (rb) { rb.t = 0; setTimeout(() => { if (s.active === false) return; const cub = rb.cub; strike(L, gm, rb.note, cub.p, cub.y + 0.1, cub.q, { size: 'hand', vol: 0.7, radius: 6 }); }, 900); }
    const lines = [c.open ? REG_FOUND[(n4(2) + v) % 4] : REG_SELF[(n4(2) + v) % 4], 'The card: "' + cardText(e, c.named) + '"'];
    if (e === c.feat && !rb) lines.push(e.teodor ? 'The cubby holds the card and nothing else. The bell comes with the family on Friday, and is rung once, and then it is his.' : 'The cubby holds the card and nothing else yet. The bell comes with the family at the naming.');
    lines.push(CARD_MORE[(n4(3) + v) % 4]);
    await tell(gm, REG_TITLE, lines);
    found(gm, 'named-for-dead');
    const n = bump(gm, 'cr.bellshelf.cards');
    note(gm, 'Cards of two names you have read in Carillon: ' + n + '.');
  };
  L.act(c.regP, 1.1, c.regQ - 0.6, 1.3, 'Find a bell in the register', findBell);

  // ---------------- the featured card, with its primrose ribbon ----------------
  const fcub = c.cubAt(c.feat);
  if (fcub) {
    const fpt = wallPt(c.feat.wall, fcub.u, CUB.d + 0.5);
    L.act(fpt[0], fcub.y + 0.1, fpt[1], 1.1, 'Read the card with the primrose ribbon', async (gm) => {
      const e = c.feat, lines = ['"' + cardText(e, c.named) + '"'];
      if (e.teodor) lines.push(c.named ? 'The bell is in the cubby now, a little brighter than its neighbours. It was rung once at the Belfry on Friday.' : 'No bell yet. Teodor rang the Belfry’s tenor for seventy years. On Friday his share names a baby, and the family brings the bell.');
      else lines.push(c.named ? 'The bell is in, still with the naming’s ribbon on it.' : 'An empty cubby with its card already written, waiting for ' + e.when + '.');
      lines.push(CARD_MORE[n4(4)]);
      await tell(gm, 'A card of two names', lines);
      found(gm, 'named-for-dead'); custom(gm, 'The answering round');
      bump(gm, 'cr.bellshelf.cards');
    });
  }
  // the oldest bell
  const ocub = c.cubAt(c.oldC);
  if (ocub) { const opt = wallPt(c.oldC.wall, ocub.u, CUB.d + 0.55); L.act(opt[0], ocub.y + 0.1, opt[1], 1.2, 'Read the oldest bell’s card', (gm) => tell(gm, 'The oldest bell', ['"' + OLD_CARD + '"', OLD_MORE[n4(5)]])); }
  // the bell with no card (notice 28)
  const ncub = c.cubAt(c.noCard);
  if (ncub) { const npt = wallPt(c.noCard.wall, ncub.u, CUB.d + 0.5); L.act(npt[0], ncub.y + 0.1, npt[1], 1.0, 'Look at the bell with no card', (gm) => tell(gm, 'A bell with no card', [NO_CARD[n4(6)]])); }
  // the low shelves, where the children's bells are (the dented one)
  const dcub = c.cubAt(c.dented);
  if (dcub) {
    const dpt = wallPt(c.dented.wall, dcub.u, CUB.d + 0.6);
    L.act(dpt[0], 0.6, dpt[1], 1.2, 'Look at the low shelves', (gm) => {
      const morning = region === 'peal' && c.h < 12 && c.open;
      return tell(gm, 'The low shelves', [morning ? 'A child crouches by the bottom row and points: ' + CHILD[0] : 'A dented bell in the bottom row, its card written in two hands. ' + CHILD[(n4(7) % 3) + 1]]);
    });
  }
  await T();

  // ---------------- the rule, the spare bell, the team ----------------
  const rs = ruleSum(dk.V, dk.deck, pct);
  L.act(pc, 0.9, tq0 - 0.55, 1.2, 'Read the rule on the table’s end', (gm) => tell(gm, 'The rule', ['"' + RULE + '"', rs[0], rs[1][n4(8)]]));
  const swing = async (gm) => {
    if (x.spareS.on) return;
    const v = await choose(gm, keepN, SWING_ASK, [{ label: 'Along the table', sub: 'along the axis', value: 'q' }, { label: 'Across the table', sub: 'round the drum', value: 'p' }]);
    if (!v) return;
    const nt = NOTES[11], dur = 2.6;
    x.spareS.on = true; x.spareS.t = 0; x.spareS.along = v; x.spareS.dur = dur;
    // four strokes: along, evenly spaced; across, every second stroke early
    for (let k = 0; k < 4; k++) { const tt = (k + 0.5) * dur / 4 - (v === 'p' && k % 2 ? dur * 0.06 : 0); setTimeout(() => { if (s.active === false) return; strike(L, gm, nt, x.spareC[0], 1.3, x.spareC[1], { size: 'hand', vol: v === 'p' && k % 2 ? 0.85 : 0.7, radius: 6 }); }, tt * 1000); }
    await wait(dur + 0.3);
    const n = bump(gm, 'cr.bellshelf.swings');
    await tell(gm, keepN, v === 'q' ? [SWING_ALONG[(n4(9) + n) % 4]] : [SWING_ACROSS[(n4(9) + n) % 4], rs[0]]);
  };
  L.act(x.spareC[0], 1.0, x.spareC[1] - 0.2, 1.1, 'Swing a hand bell', swing);
  const askRound = async (gm) => {
    if (!c.open) return tell(gm, c.nm, [SHUT[n4(10)]]);
    if (x.busy()) return note(gm, BUSY[(n4(10) + Math.floor(x.B.t)) % 4]);
    if (c.thursday) return tell(gm, keepN, [THURSDAY[n4(11)]]);
    await tell(gm, keepN, [KEEPER[region][n4(11)]]);
    const v = await choose(gm, keepN, 'Ask for a round', ROUNDS.map((rd) => ({ label: rd.label, sub: rd.sub, value: rd.id })).concat([{ label: 'Not now', sub: '', value: '__no' }]));
    if (!v || v === '__no') return;
    await tell(gm, keepN, [ROUND_KEEPER[(n4(12) + tally(gm, 'cr.bellshelf.rounds')) % 4]]);
    x.sub(null, pick(seed + 1, 32, ROUND_IN), 3);
    x.ring(v, (X) => { custom(gm, 'The answering round'); const n = bump(gm, 'cr.bellshelf.rounds'); note(gm, pick(seed + n, 33, ROUND_DONE) + ' ' + (X.rows.length) + ' rows on ' + X.n + ' bells. Rounds you have heard rung from a bell shelf: ' + n + '.'); });
  };
  const kp = [c.regP + (c.regP < pc ? 1.2 : -1.2), c.regQ + 0.6];
  L.act(kp[0], 1.4, kp[1], 1.5, () => (!c.open ? 'Look round' : x.busy() ? 'Listen to the round' : c.saturday ? 'Speak to the team' : 'Ask the keeper for a round'), (gm) => {
    if (c.saturday && x.busy()) return tell(gm, 'The team', [SATURDAY[n4(13)]]);
    return askRound(gm);
  });
  // sit on a bench
  for (const [k, b] of c.benches.entries()) {
    if (k > 2) break;
    L.act(b.p, 0.8, b.q + b.dq * 0.3, 1.1, 'Sit on the bench', (gm) => sitAWhile(L, gm, b.p, b.q, b.dp, b.dq, 0, BENCH[x.busy() ? 'ringing' : 'quiet'][(n4(14) + k) % 4], b.low ? 0.32 : 0.46));
  }
  // the glass cases
  c.cases.forEach((cs, k) => L.act(cs[0] + cs[2] * 0.7, 1.0, cs[1], 1.2, 'Look in the glass case', (gm) => tell(gm, 'The glass case', [CASE[region][(n4(17) + k) % 4]])));
  // lending: the naming table and the drawings
  if (c.lent) L.act(c.lent[0], 0.9, c.lent[1] - 0.5, 1.2, 'Read the tag on the naming table', (gm) => { custom(gm, 'Lent things come back'); return tell(gm, 'A tag', [TABLE_TAG[n4(15)]]); });
  if (region === 'lending') { const dP = c.doorP < W / 2 ? c.doorP + 3.5 : c.doorP - 3.5; L.act(Math.max(1.2, Math.min(W - 1.2, dP)), 1.8, 0.9, 1.6, 'Look at the drawings', (gm) => tell(gm, 'Drawings', [DRAWINGS[n4(16)]])); }
  await T();

  // ---------------- people ----------------
  const tags = ['bellshelf', 'bells'];
  if (c.open) {
    L.spot('work', c.regP + (c.regP < pc ? 0.7 : -0.7), 0, c.regQ + 0.5, L.yaw(0, -1), { tags: tags.concat(['keeper']) });
    if (dcub) { const dpt = wallPt(c.dented.wall, dcub.u, CUB.d + 0.7), dpt2 = wallPt(c.dented.wall, dcub.u + 0.6, CUB.d + 0.9); L.spot('stand', dpt[0], 0, dpt[1], L.yaw(c.dented.wall.dir * -1, 0), { tags: tags.concat(['child', 'kids']) }); L.spot('stand', dpt2[0], 0, dpt2[1], L.yaw(c.dented.wall.dir * -1, 0), { tags: tags.concat(['parent']) }); }
    c.benches.forEach((b, k) => { if (c.saturday || k % 2 === 0) L.spot('sit', b.p, b.low ? 0.32 : 0.46, b.q, L.yaw(b.dp, b.dq), { tags: tags.concat(['watch']) }); });
    if (c.saturday) x.team.forEach((tb) => { if (tb.b % 2 === 0) L.spot('stand', tb.stand[0], 0, tb.stand[1], L.yaw(-tb.side, 0), { tags: tags.concat(['ringer']) }); });
    else { for (const k of [1, 7]) { const tb = x.team[k * 2]; L.spot('stand', tb.stand[0], 0, tb.stand[1], L.yaw(-tb.side, 0), { tags: tags.concat(['ringer', 'polish']) }); } }
    if (c.school) for (let k = 0; k < 3; k++) L.spot('play', pc + (k - 1) * 0.9, 0, tq1 + 1.9, L.yaw(0, -1), { tags: tags.concat(['kids', 'child']) });
    if (c.mend) L.spot('work', c.mend[0], 0, c.mend[1] - 0.7, L.yaw(0, 1), { tags: tags.concat(['mend']) });
  }
  // walkways: in at the door, round the table, along the shelves
  const dp = c.doorP;
  L.path([[dp, 1.2], [dp, 3.6], [pc, 3.6]], { width: 1.2 });
  L.path([[pc - 1.6, 3.6], [pc + 1.6, 3.6], [pc + 1.6, tq1 + 0.6], [pc - 1.6, tq1 + 0.6], [pc - 1.6, 3.6]], { width: 1.0, tags });
  L.path([[1.3, 3.6], [W - 1.3, 3.6]], { width: 1.0 });
  L.path([[1.3, 3.6], [1.3, D - 1.3], [W - 1.3, D - 1.3], [W - 1.3, 3.6]], { width: 0.9, tags });
  await T();

  // ---------------- the zone and its sound ----------------
  const zsub = info.name + ' · ' + (region === 'peal' ? c.count.toLocaleString('en-GB') + ' bells' : 'a young shelf') + ' · ' + (!c.open ? 'shut' : c.saturday ? 'the Saturday team' : 'a bell for every child');
  L.zone({ place: 'carillon-bellshelf', name: c.nm, sub: zsub, ambience: c.saturday ? 'hall' : 'quiet', reverb: 'ring', cell: info.key, top: H, env: { warmth: 0.32, bloom: 0.06, vignette: 0.26 } });
  const mid = L.P(pc, (tq0 + tq1) / 2);
  if (c.saturday) s.loop('murmur', mid[0], 1.2, mid[1], { vol: 0.12, radius: 14, param: 0.25 });
  else if (c.school) s.loop('kids', mid[0], 1.0, mid[1], { vol: 0.08, radius: 12 });
  s.loop('air', mid[0], 2.4, mid[1], { vol: 0.04, radius: 16 });
  void F; void lot;
}
