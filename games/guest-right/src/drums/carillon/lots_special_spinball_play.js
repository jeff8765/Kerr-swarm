// special.spinball: the light, the lobby side (hatch, league table, benches), the store side, the ball, the game, the
// guest's passes, the people and the zone. Called by lots_special_spinball.js with the plan it made (c).
import { note } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { pick } from '../../places/lots_quiet_kit.js';
import { CR, firstOf, found, custom, bump, tell, choose, mover } from './lots_special_kit.js';
import { fly, aim, aimTrue, sampleAt, drawBall, drawPointer, BALL_R } from './lots_special_spinball_parts.js';
import { leagueBoard, leagueRead, RULE, passSum, THROW_ASK, THROWS, SCORED, MISSED_Q, DIPPED, FLOATED, CAUGHT, KEEPER, SHUT, GAME_ON, WATCH, BROTH, SPELL, BENCH, STORE, SCORES_SAY } from './lots_special_spinball_words.js';

const wait = (sec) => new Promise((res) => setTimeout(res, Math.max(0, sec) * 1000));

export async function addSpinballPlay(c) {
  const { s, game, L, g, W, D, H, seed, region, pc, cp0, cp1, q0, q1, lobbyW, T, K } = c;
  const lit = c.open && (region !== 'ringside' || !(c.h >= 0 && c.h < 6) || c.night);
  const pw = lit ? 1 : 0.18, clipAll = L.clip(0, 0.3, W, D, -0.2, H + 0.1, 0.05);

  // ---------------- light: panels over the court, strips over the terraces, the lobby's lamps ----------------
  for (const pp of [pc - 3.8, pc + 3.8]) for (let k = 0; k < 3; k++) L.lamp('panel', pp, H - 0.05, q0 + c.CL * (k + 0.5) / 3, { w: 2.6, d: 1.3, K, power: 2.2 * pw, clip: clipAll, range: 13 });
  const tAp = (c.tA.back + cp0 - c.run) / 2, tBp = (c.tB.back + cp1 + c.run) / 2;
  L.lamp('strip', tAp, 3.6, q0 + 2, { toPQ: [tAp, 3.6, q1 - 2], K, power: 0.9 * pw, clip: clipAll, range: 6 });
  L.lamp('strip', tBp, 3.6, q0 + 2, { toPQ: [tBp, 3.6, q1 - 2], K, power: 0.8 * pw, clip: clipAll, range: 6 });
  L.lamp('globe', lobbyW / 2, 2.6, D * 0.35, { drop: H - 2.6, K: K - 300, power: 1.0 * pw, clip: clipAll, range: 7 });
  L.lamp('globe', lobbyW / 2, 2.6, D * 0.75, { drop: H - 2.6, K: K - 300, power: 0.9 * (c.open ? 1 : 0.5), clip: clipAll, range: 7 });
  if (c.storeW > 2.5) L.lamp('globe', W - c.storeW / 2, 2.8, D - 4, { drop: H - 2.8, K, power: 0.7 * pw, clip: clipAll, range: 6 });
  L.glow(0, 0, 0.3, W, H, D, { sky: region === 'hands' ? '#eef0f2' : '#f2e4cc', ground: '#a88a64', power: lit ? 0.32 : 0.06 });
  // the score lamp (hands: a lamp flashes for a score, there is no whistle); elsewhere a small lamp over the dials
  const flashC = region === 'hands' ? [0.56, 0.48, 0.78] : [1, 0.82, 0.55];
  g.mat('diffuser', region === 'hands' ? CR.violet : '#f2d9a8', { emissive: 2 }); L.lathe(pc, D - 0.12, [[0.32, 5.85], [0.32, 6.0], [0, 6.0]], { segs: 14 }); s.flush({ tier: 'd' });
  const flash = L.light({ at: [pc, 5.9, D - 0.5], color: flashC, power: region === 'hands' ? 0.4 : 0.25, range: region === 'hands' ? 22 : 6, radius: 0.3 });
  const flashBase = flash ? flash.color.slice() : null;
  await T();

  // ---------------- the lobby side: the hatch, the league table, benches, hooks of net bags ----------------
  const hq0 = D - 4.2, hp1 = Math.min(lobbyW - 1.6, 4.4);
  const kw = { tint: shadeHex(c.wallT, 0.92), mat: 'plaster', skirt: CR.umber };
  L.wallP(hq0, 0.04, hp1, 0, 3.0, Object.assign({ openings: [{ at: 0.8, w: Math.min(2.2, hp1 - 1.2), h: 1.05, sill: 1.0 }] }, kw));
  L.wallQ(hp1, hq0, D - 0.04, 0, 3.0, kw);
  L.ceil(0.04, hq0, hp1, D - 0.04, 3.0, 'plaster', shadeHex(c.wallT, 0.85));
  const hatchP = 0.8 + Math.min(2.2, hp1 - 1.2) / 2;
  L.block(0.8, 0.95, hq0 - 0.35, 0.8 + Math.min(2.2, hp1 - 1.2), 1.0, hq0 + 0.1, 'wood', '#8a6240', { bevel: 0.01 });
  L.prop('crock', hatchP - 0.5, 1.0, hq0 + 0.6, 0, { glaze: CR.charcoal, h: 0.42, r: 0.2 }, { noCollide: true });
  for (let k = 0; k < 5; k++) L.prop('cup', hatchP + 0.1 + k * 0.14, 1.0, hq0 - 0.15, k, { glaze: [CR.cream, CR.slate, CR.cream, CR.indigo, CR.cream][k], lid: CR.bronze }, { noCollide: true });
  L.lamp('sconce', hatchP, 2.25, hq0 - 0.05, { faceL: [0, -1], K: 2800, power: c.open ? 0.7 : 0.25, clip: L.clip(0.04, hq0 - 3, hp1, hq0 + 0.1, -0.2, 3.2, 0.05), range: 4 });
  L.sign({ kind: 'plate', text: 'Pepper broth 0.25', lines: ['lidded'] }, hatchP, 2.35, hq0 - 0.02, [0, -1], { w: 0.6, h: 0.22 });
  await T();
  const lb = leagueBoard(region, c.info.name, (seed >>> 4) % 4, new Rng(seed ^ 0x1ea9));
  const lbq = Math.min(hq0 - 2.0, D * 0.42);
  L.sign({ kind: 'chalk', title: lb[0], lines: lb.slice(1) }, 0.17, 1.75, lbq, [1, 0], { w: 1.3, h: 1.0 });
  g.mat('wood', '#5a4030'); L.box(0.1, 1.2, lbq - 0.72, 0.16, 2.3, lbq + 0.72, { bevel: 0.01 }); s.flush({ tier: 's' });
  // benches along the lobby wall, hooks with net bags of balls, a lost-property crate
  const benchQ = [D * 0.22, D * 0.58].filter((q) => Math.abs(q - lbq) > 1.6);
  for (const q of benchQ) L.prop('bench', 0.45, 0, q, L.yaw(1, 0), { w: 1.8, wood: '#7a5233', back: true });
  g.mat('wood', '#5a4030'); const hookQ = Math.max(2.0, lbq - 3.2); L.box(0.1, 1.85, hookQ - 1.0, 0.16, 1.93, hookQ + 1.0); s.flush({ tier: 'd' });
  for (let k = 0; k < 5; k++) { const q = hookQ - 0.8 + k * 0.4; g.mat('weave', k % 2 ? c.sash[0] : CR.cream); L.box(0.16, 1.45, q - 0.09, 0.36, 1.85, q + 0.09, { bevel: 0.05 }); g.mat('weave', c.sash[1]); L.ball(0.26, 1.52, q, 0.09, 0.09, { segs: 8, rings: 5 }); }
  s.flush({ tier: 'd' });
  L.prop('crate', 0.5, 0, hookQ + 1.6, 0.2, { w: 0.6, h: 0.4, d: 0.45, wood: '#9a7a50' });
  await T();

  // ---------------- the store side: a lent-things room, a rack of sashes; drying racks if there is room ----------------
  const sp0 = c.tB.back + 0.2;
  if (c.storeW > 2.2) {
    const sq0 = c.lay === 0 ? q1 - 6.5 : D - 6.0;
    L.wallP(sq0, sp0, W - 0.04, 0, 3.0, Object.assign({ openings: [{ at: 0.6, w: 1.2, h: 2.2 }] }, kw));
    L.ceil(sp0, sq0, W - 0.04, D - 0.04, 3.0, 'plaster', shadeHex(c.wallT, 0.85));
    if (sp0 > c.tB.back + 0.1) L.wallQ(sp0, sq0, D - 0.04, 0, 3.0, kw);
    L.prop('shelving', W - 0.3, 0, sq0 + 2.2, L.yaw(-1, 0), { w: 2.4, h: 2.1, d: 0.4, shelves: 4, wood: '#6f5137' });
    for (let k = 0; k < 6; k++) { g.mat('weave', [CR.primrose, CR.slate, CR.indigo, CR.cream][k % 4]); L.ball(W - 0.3, 0.32 + Math.floor(k / 3) * 0.52, sq0 + 1.3 + (k % 3) * 0.7, 0.11, 0.11, { segs: 8, rings: 5 }); }
    s.flush({ tier: 'd' });
    c.store = [Math.max(sp0 + 1.0, W - 1.6), sq0 - 0.8];
    c.storeIn = [W - 1.2, sq0 + 2.2];
    // a rack of sashes on the open floor in front of the store
    const rp = Math.max(sp0 + 0.6, W - 1.2), rq = sq0 - 3.0;
    if (rq > q0 + 2) {
      g.mat('cast', CR.pewter); L.tube([[rp, 0, rq - 1], [rp, 1.7, rq - 1], [rp, 1.7, rq + 1], [rp, 0, rq + 1]], 0.02, { segs: 5 });
      for (let k = 0; k < 8; k++) { g.mat('stripe', k % 2 ? c.sash[0] : c.sash2[0]); L.box(rp - 0.03, 1.0, rq - 0.85 + k * 0.24, rp + 0.03, 1.68, rq - 0.72 + k * 0.24); }
      s.flush({ tier: 'd' });
    }
  }
  await T();

  // ---------------- what moves: the ball, the dial pointers ----------------
  const ballHome = [pc - 0.6, BALL_R, c.qT - 0.6];
  const ball = mover(L, ballHome, (Hh) => drawBall(Hh, ballHome[0], ballHome[1], ballHome[2], c.sash[0], c.sash[1]), { radius: 0.4, far: 80 });
  const ptr = c.dials.map((p) => mover(L, [p, 4.9, D - 0.2], (Hh) => drawPointer(Hh, p, 4.9, D - 0.2, -1), { radius: 0.7, far: 90 }));
  await T();
  await addGame(c, { ball, ballHome, ptr, flash, flashBase, lit, sp0 });
}

// ---------------- the game, the guest's passes, the things to use, the people, the zone ----------------
async function addGame(c, x) {
  const { s, lot, game, L, W, D, H, info, seed, region, pc, cp0, cp1, q0, q1, qX, qT, gm, sp, T } = c;
  const n4 = (k) => (seed >>> k) % 4, F = s.frame, keepN = firstOf(c.keeper);
  const box = [cp0 - c.run + 0.1, q0 - 0.3, cp1 + c.run - 0.1, q1 + 0.3];
  const hoopB = c.hoopB, hoopA = c.hoopA;
  const S = { score: [n4(1) + 2, n4(3) + 1], shown: [0, 0], flight: null, t: 0, holder: 0, next: 1.5, passes: 0, flashT: 0, gameOn: false, chk: 0, guest: false, throws: 0 };
  // where the players stand in a game: four a side, along the court
  const spots = [];
  for (let k = 0; k < 8; k++) { const side = k < 4 ? -1 : 1, lane = (k % 2 ? 1 : -1) * (k % 4 < 2 ? 3.2 : 5.6), qq = q0 + 4 + (c.CL - 8) * ((k * 3 + 1) % 8) / 7; spots.push([pc + lane * 0.9, qq, side]); }
  const sfx = (name, p, y, q, vol) => L.sfx(game, name, p, y, q, { vol: vol || 0.5 });
  const hands = (k) => [spots[k][0], 1.3, spots[k][1]];
  const startFlight = (pts, onEnd, guest) => { S.flight = { pts, t: 0, end: pts[pts.length - 1][0], onEnd, bounces: [], bi: 0, guest }; };
  const setScore = (side) => { S.score[side] = Math.min(20, S.score[side] + 1); if (region === 'hands') { S.flashT = 2.4; for (let k = 0; k < 4; k++) setTimeout(() => { if (s.active !== false) sfx('drum-tap', pc + (k % 2 ? 6 : -6), 0.4, (q0 + q1) / 2, 0.45); }, 250 * k); } else { sfx('cheer', pc, 1.6, (q0 + q1) / 2, region === 'ringside' ? 0.3 : 0.6); S.flashT = 0.6; } };

  // one pass of the game, or a shot at a hoop
  const gameStep = () => {
    const from = hands(S.holder);
    if (S.passes >= 4 + (seed + S.score[0] + S.score[1]) % 4) {
      // a shot along the axis at the nearer hoop
      const H2 = from[2] > (q0 + q1) / 2 ? hoopB : hoopA, side = from[2] > (q0 + q1) / 2 ? 0 : 1;
      const tgt = [H2.p + (Math.random() - 0.5) * (Math.random() < 0.65 ? 0.2 : 1.6), H2.y, H2.q], dist = Math.abs(H2.q - from[2]);
      const v = aimTrue([from[0], from[1], from[2]], tgt, Math.max(0.6, dist / 8.5), { g: gm, sp });
      const f = fly(from, v, { g: gm, sp, box, hoop: H2, T: 4 });
      sfx('ball-throw', from[0], 1.3, from[2], 0.4);
      startFlight(f.pts, () => { if (f.hit && f.hit.kind === 'hoop') setScore(side); S.passes = 0; S.holder = (S.holder + 3) % 8; }, false);
      return;
    }
    let to = (S.holder + 1 + Math.floor(Math.random() * 3)) % 8; if (to === S.holder) to = (to + 1) % 8;
    const tg = hands(to), dist = Math.hypot(tg[0] - from[0], tg[2] - from[2]), across = Math.abs(tg[0] - from[0]) > Math.abs(tg[2] - from[2]);
    // the good players allow for the push on a pass round the drum; now and then somebody does not, and it curves away
    const careless = across && Math.random() < 0.3;
    const T2 = Math.max(0.5, dist / 9);
    const v = careless ? aim(from, tg, T2, gm) : aimTrue(from, tg, T2, { g: gm, sp });
    const f = fly(from, v, { g: gm, sp, box, catcher: careless ? null : { p: tg[0], y: tg[1], q: tg[2], r: 0.35 }, T: 3 });
    sfx('ball-throw', from[0], 1.3, from[2], 0.3);
    startFlight(f.pts, () => { if (f.hit) sfx('ball-catch', tg[0], 1.3, tg[2], 0.35); S.holder = to; S.passes++; }, false);
    S.flight.bounces = f.bounces.slice();
  };
  const gameNow = () => { const hh = game.clock ? game.clock.hours : 13, dd = game.clock && game.clock.dayName ? game.clock.dayName() : c.day; return c.open && ((dd === 'Thursday' && hh >= 19 && hh < 21) || (region !== 'ringside' && dd !== 'Saturday' && hh >= 15.5 && hh < 17.5) || (region === 'ringside' && hh >= 2 && hh < 4)); };
  S.gameOn = gameNow();
  s.every((dt) => {
    S.chk -= dt; if (S.chk <= 0) { S.chk = 5; S.gameOn = gameNow(); }
    if (S.flight) {
      const Fl = S.flight; Fl.t += dt;
      const pnt = sampleAt(Fl.pts, Fl.t);
      if (x.ball) x.ball.to(pnt[0], pnt[1], pnt[2]);
      while (Fl.bi < Fl.bounces.length && Fl.bounces[Fl.bi] <= Fl.t) { sfx('ball-bounce', pnt[0], pnt[1], pnt[2], 0.5); Fl.bi++; }
      if (Fl.t >= Fl.end) { S.flight = null; if (Fl.onEnd) { try { Fl.onEnd(); } catch (e) { /* gone */ } } S.next = Fl.guest ? 99 : 0.5 + Math.random() * 1.2; }
    } else if (S.gameOn && !S.guest) {
      S.next -= dt;
      if (S.next <= 0) gameStep();
      else if (x.ball) { const hd = hands(S.holder); x.ball.to(hd[0], hd[1], hd[2]); }
    }
    // the dials catch up with the score, a notch at a time
    for (let k = 0; k < 2; k++) { const want = S.score[k] / 21 * Math.PI * 2; S.shown[k] += Math.max(-dt * 2, Math.min(dt * 2, want - S.shown[k])); if (x.ptr[k]) x.ptr[k].swing('p', S.shown[k]); }
    if (x.flash && x.flashBase) { if (S.flashT > 0) S.flashT -= dt; const on = S.flashT > 0 && Math.floor(S.flashT * 5) % 2 === 0; const m = on ? (region === 'hands' ? 9 : 4) : 1; for (let i = 0; i < 3; i++) x.flash.color[i] = x.flashBase[i] * m; }
  });
  if (!S.gameOn) { S.shown = [S.score[0] / 21 * Math.PI * 2, S.score[1] / 21 * Math.PI * 2]; }
  await T();
  await addActs(c, x, { S, box, hands, spots, startFlight, sfx, setScore, keepN, n4, F });
}

async function addActs(c, x, y) {
  const { s, lot, game, L, W, D, H, info, seed, region, pc, cp0, cp1, q0, q1, qX, qT, gm, sp, lobbyW, T } = c;
  const { S, box, n4, keepN } = y;
  const tags = ['spinball', region === 'lending' ? 'kids' : region === 'ringside' ? 'shifts' : 'signed'];
  const hq0 = D - 4.2, hatchP = 0.8 + Math.min(2.2, Math.min(lobbyW - 1.6, 4.4) - 1.2) / 2;

  // ---------------- the guest's pass ----------------
  const throwPass = async (gm2) => {
    if (!c.open) return tell(gm2, c.nm, [SHUT[n4(5)]]);
    if (S.gameOn) return note(gm2, 'A game is on. Wait for it to finish, or watch from the terrace.');
    if (S.flight || S.guest || !gm2.player) return;
    const v = await choose(gm2, keepN, THROW_ASK, THROWS.map((t) => ({ label: t.label, sub: t.sub, value: t.id })).concat([{ label: 'Not now', sub: '', value: '__no' }]));
    if (!v || v === '__no') return;
    S.guest = true;
    const pl = gm2.player, along = v === 'q';
    const thrower = along ? [pc, qT] : [pc + (v === 'anti' ? 1 : -1) * sp * 6.2, qX];
    const catcher = along ? null : [pc + (v === 'anti' ? -1 : 1) * sp * 6.2, qX];
    const tgt = along ? [c.hoopB.p, c.hoopB.y, c.hoopB.q] : [catcher[0], 1.3, catcher[1]];
    const dp = tgt[0] - thrower[0], dq = tgt[2] - thrower[1], dl = Math.hypot(dp, dq) || 1;
    const a = L.P(thrower[0], thrower[1]);
    pl.place(s.frame, a[0], 0, a[1], L.look(dp / dl, dq / dl), 0.05); pl.locked = true;
    const from = [thrower[0] + dp / dl * 0.45, 1.5, thrower[1] + dq / dl * 0.45];
    const speed = along ? 9 : 10, Tt = (dl - 0.45) / speed;
    const vel = v === 'spinHigh' ? aimTrue(from, tgt, Tt, { g: gm, sp }) : aim(from, tgt, Tt, gm);
    const f = fly(from, vel, { g: gm, sp, box, hoop: along ? c.hoopB : null, catcher: along ? null : { p: tgt[0], y: tgt[1], q: tgt[2], r: 0.32 }, T: 4 });
    // where the ball would have been, flying free, when it reached the catcher: the push, measured
    const free = fly(from, vel, { g: gm, sp, T: Tt + 0.02 }), at = sampleAt(free.pts, Tt), dy = at[1] - tgt[1];
    y.sfx('ball-throw', from[0], 1.4, from[2], 0.5);
    y.startFlight(f.pts, null, true); S.flight.bounces = f.bounces.slice();
    await wait(Math.min(4, f.end) + 0.5);
    if (f.hit && f.hit.kind === 'catch') y.sfx('ball-catch', tgt[0], 1.3, tgt[2], 0.5);
    pl.locked = false; S.guest = false; S.next = 1;
    const nThrows = bump(gm2, 'cr.spinball.throws');
    let lines, nS = 0;
    if (along) { const ok = f.hit && f.hit.kind === 'hoop'; if (ok) { y.setScore(0); nS = bump(gm2, 'cr.spinball.scores'); } lines = [(ok ? SCORED : MISSED_Q)[(n4(6) + nThrows) % 4], passSum(speed, 0, Tt, 'q')]; }
    else if (f.hit && f.hit.kind === 'catch') { nS = bump(gm2, 'cr.spinball.caught'); lines = [CAUGHT[(n4(7) + nThrows) % 4], v === 'spinHigh' ? passSum(speed, (sampleAt(fly(from, aim(from, tgt, Tt, gm), { g: gm, sp, T: Tt + 0.02 }).pts, Tt)[1] - tgt[1]), Tt, 'spin') + ' You aimed that much higher.' : passSum(speed, dy, Tt, v === 'anti' ? 'anti' : 'spin')]; }
    else lines = [(v === 'anti' ? FLOATED : DIPPED)[(n4(8) + nThrows) % 4], passSum(speed, dy, Tt, v === 'anti' ? 'anti' : 'spin')];
    if (x.ball) x.ball.home();
    await tell(gm2, 'Your pass', lines);
    note(gm2, 'Passes thrown in Carillon: ' + nThrows + '. Hoops: ' + (gm2.flags ? gm2.flags['cr.spinball.scores'] || 0 : 0) + '. Caught across the court: ' + (gm2.flags ? gm2.flags['cr.spinball.caught'] || 0 : 0) + '.');
    void nS;
  };
  s.onDispose(() => { if (S.guest && game.player) game.player.locked = false; });
  L.act(pc, 1.0, qT - 0.5, 1.6, () => (S.gameOn ? 'Watch the game' : 'Throw a pass'), (gm2) => (S.gameOn ? tell(gm2, keepN, [GAME_ON[region][n4(9)], WATCH[(n4(10) + S.score[0]) % 4]]) : throwPass(gm2)));
  for (const cp of [pc - 6.2, pc + 6.2]) L.act(cp, 1.0, qX, 1.2, () => (S.gameOn ? 'Watch the game' : 'Throw a pass across the court'), (gm2) => (S.gameOn ? tell(gm2, keepN, [WATCH[n4(11)]]) : throwPass(gm2)));
  // the rule on the end of the terrace rail, and its sum for a pass at 10 m/s here
  const ruleP = cp0 - c.run + 0.25, ruleQ = q0 + 1.3;
  L.sign({ kind: 'plate', text: RULE, lines: [] }, ruleP, 1.15, ruleQ, [0, -1], { w: 0.6, h: 0.12 });
  {
    const from = [pc - sp * 6, 1.5, qX], to = [pc + sp * 6, 1.3, qX], Tt = 11.55 / 10, vel = aim(from, to, Tt, gm);
    const at = sampleAt(fly(from, vel, { g: gm, sp, T: Tt + 0.02 }).pts, Tt);
    L.act(ruleP, 1.1, ruleQ - 0.5, 1.2, 'Read the rule', (gm2) => tell(gm2, 'The rule', ['"' + RULE + '"', passSum(10, at[1] - to[1], Tt, 'spin'), pick(seed, 41, ['"Throw it spinward and hope," says somebody behind you.', 'The court’s best players throw round the drum on purpose, high, and let the floor bring it down.', 'Anti passes float. That is why the smallest players throw them.', 'Along the axis a ball flies true. That is the whole of the rule.'])]));
  }
  // the league table
  const lb = leagueBoard(region, info.name, (seed >>> 4) % 4, new Rng(seed ^ 0x1ea9)), lbq = Math.min(hq0 - 2.0, D * 0.42), lr = leagueRead(region, info.name, lb);
  L.act(0.7, 1.6, lbq, 1.4, 'Read the league table', (gm2) => tell(gm2, lb[0].charAt(0) + lb[0].slice(1).toLowerCase(), [lr[0], lr[1][n4(12)]]));
  // the broth hatch
  L.act(hatchP, 1.1, hq0 - 0.8, 1.3, () => (c.open ? 'Buy a pepper broth (0.25)' : 'The broth hatch'), (gm2) => {
    if (!c.open) return note(gm2, BROTH.shut[n4(13) % 2]);
    if (gm2.wallet && gm2.wallet.spend && !gm2.wallet.spend(0.25, 'pepper broth')) return note(gm2, BROTH.short[n4(13) % 2]);
    L.sfx(gm2, 'hatch', hatchP, 1.1, hq0, { vol: 0.4 }); setTimeout(() => L.sfx(gm2, 'lid-up', hatchP, 1.0, hq0 - 0.2, { vol: 0.4 }), 500);
    custom(gm2, 'Lids');
    return tell(gm2, 'The hatch', [BROTH.bought[(n4(14) + (gm2.flags ? gm2.flags['cr.spinball.broth'] || 0 : 0)) % 4]]).then(() => bump(gm2, 'cr.spinball.broth'));
  });
  // the keeper by the hatch
  L.act(hatchP + 1.6, 1.4, hq0 - 1.2, 1.5, () => (c.open ? 'Talk to ' + keepN : 'Look round'), (gm2) => {
    if (!c.open) return tell(gm2, c.nm, [SHUT[n4(15)]]);
    const ln = [KEEPER[region][n4(16)]]; if (S.gameOn) ln.push(GAME_ON[region][n4(17)]);
    return tell(gm2, keepN, ln);
  });
  // the scoreboard
  const tn = [c.sash, c.sash2].map((sh, k) => (k === 0 ? info.name : pick(seed, 43, region === 'ringside' ? ['Freight Hall', 'the Carding Floor', 'the Gate', 'Platform Six'] : ['Pram Hill', 'Schoolside', 'Washday', 'Wash Night'])));
  L.act(pc, 2.0, q1 - 2.6, 2.4, 'Read the scoreboard', (gm2) => tell(gm2, 'The dials', [SCORES_SAY(tn[0], tn[1], S.score[0], S.score[1]), region === 'hands' ? 'Over the dials, the lamp that flashes for a score. There is no whistle.' : 'A small lamp over the dials blinks for every hoop.']));
  // the terraces
  const tp = c.tA.places[Math.min(c.tA.places.length - 1, 4 + n4(18))];
  if (tp) L.act(tp.p, tp.y + 1.0, tp.q, 1.4, 'Stand on the terrace', (gm2) => { const a = L.P(tp.p, tp.q); if (gm2.player) gm2.player.place(s.frame, a[0], tp.y, a[1], L.look(1, 0), -0.08); return tell(gm2, 'The terrace', [S.gameOn ? WATCH[(n4(19) + S.passes) % 4] : BENCH[n4(19)]]); });
  if (c.store) L.act(c.store[0], 1.2, c.store[1], 1.5, 'Look in the store', (gm2) => tell(gm2, 'The store', [STORE[n4(20)]]));
  if (region === 'hands') L.act(lobbyW / 2, 1.4, D * 0.5, 2.0, 'Ask for the sign for SPINBALL', (gm2) => tell(gm2, 'Somebody on the bench', [SPELL[n4(21)]]));
  await T();

  // ---------------- people ----------------
  if (c.open) {
    L.spot('work', hatchP, 0, hq0 + 0.7, L.yaw(0, -1), { tags: tags.concat(['keeper', 'cook']) });
    if (S.gameOn) {
      y.spots.forEach((p2, k) => L.spot('play', p2[0], 0, p2[1], L.yaw(0, p2[2] < 0 ? 1 : -1), { tags: tags.concat(['play', k % 2 ? 'team-a' : 'team-b']) }));
      c.tA.places.forEach((tp2, k) => { if (k % 2 === 0) L.spot('stand', tp2.p, tp2.y, tp2.q, L.yaw(1, 0), { tags: tags.concat(['watch', 'cheer']) }); });
      c.tB.places.forEach((tp2, k) => { if (k % 3 === 0) L.spot('stand', tp2.p, tp2.y, tp2.q, L.yaw(-1, 0), { tags: tags.concat(['watch', 'cheer']) }); });
      L.spot('stand', pc + 3.2, 0, q1 - 1.6, L.yaw(0, 1), { tags: tags.concat(['scorer']) });
    } else {
      for (const cp of [pc - 6.6, pc + 6.6]) L.spot('stand', cp, 0, qX, L.yaw(pc - cp, 0), { tags: tags.concat(['catch', 'play']) });
      if (region === 'lending' && c.open) for (let k = 0; k < 3; k++) L.spot('play', pc - 1.5 + k * 1.5, 0, q0 + 5 + (k % 2), L.yaw(0, -1), { tags: tags.concat(['child', 'play']) });
      c.tA.places.forEach((tp2, k) => { if (k % 6 === 1) L.spot('stand', tp2.p, tp2.y, tp2.q, L.yaw(1, 0), { tags: tags.concat(['watch']) }); });
    }
  }
  // walkways: in at the door, through the lobby, round the court's edge
  const dP = c.doorP, edgeA = cp0 - c.run * 0.5, edgeB = cp1 + c.run * 0.5;
  L.path([[dP, 1.2], [dP, q0 - 0.2], [lobbyW / 2, q0 + 0.6]], { width: 1.4 });
  L.path([[1.2, q0 + 0.6], [lobbyW - 0.6, q0 + 0.6], [lobbyW - 0.6, D - 5.0], [1.2, D - 5.0], [1.2, q0 + 0.6]], { width: 1.1, tags });
  L.path([[lobbyW - 0.6, q0 + 0.6], [edgeA, q0 + 0.6], [edgeA, q1 - 0.3], [edgeB, q1 - 0.3], [edgeB, q0 + 0.6], [edgeA, q0 + 0.6]], { width: 0.9, tags });
  await T();

  // ---------------- the zone and its sound ----------------
  const zsub = info.name + ' · ' + (!c.open ? 'shut' : S.gameOn ? (c.night ? 'the night league' : c.thursday ? 'Thursday fixture' : 'after school') : 'along the axis to score');
  L.zone({ place: 'carillon-spinball', name: c.nm, sub: zsub, ambience: 'hall', reverb: 'hall', cell: info.key, top: H, headroom: H - 0.4, env: { warmth: region === 'hands' ? 0.05 : 0.22, bloom: 0.05, vignette: 0.22 } });
  const mid = L.P(pc, (q0 + q1) / 2);
  if (c.open && (S.gameOn || c.school || region === 'lending')) s.loop('kids', mid[0], 1.2, mid[1], { vol: S.gameOn ? (region === 'lending' ? 0.22 : 0.08) : 0.07, radius: 24, param: S.gameOn ? 0.5 : 0.2 });
  if (c.open && S.gameOn && region !== 'lending') s.loop('murmur', mid[0], 1.4, mid[1], { vol: 0.14, radius: 24, param: 0.35 });
  s.loop('air', mid[0], 4, mid[1], { vol: 0.05, radius: 30 });
  void W; void lot; void found; void BALL_R;
}
