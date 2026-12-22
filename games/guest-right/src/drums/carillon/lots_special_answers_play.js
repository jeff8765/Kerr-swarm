// special.answers: the region's own things, the light, the people, the walkways, the zone, and the play: an answer put
// on in a booth (its lamp up, the choir loop at its speaker, its panel lit on the written wall, the words shown, then
// the quiet), the Long Answer at the group bench at noon on Saturday, and in ringside live at 03:17.
import { note } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { pick, sitAWhile, passTime } from '../../places/lots_quiet_kit.js';
import { CR, someone, firstOf, found, custom, tally, bump, tell, choose, owned, mover, hourOf } from './lots_special_kit.js';
import { ANSWERS, HELLO, ASK, BOOTH_UP, SILENCE, AFTER, HEARD, BOARD, BOARD_SUM, BOARD_LAST, BOARD_CHALK, RINGSIDE_NOTICE, WALL_HEAD, WALL_PASSING, WALL_TALLY, DRAWER, DRAWER_MORE,
  BOOK, BOOK_MORE, BOOK_YOURS, BOOK_DONE, ASLEEP, PEAL_SHELF, LISTEN_TRUMPET, HANDS_LAMP, SHIFT_LINE, SHUT, LISTENER, NOON, LIVE, LIVE_WAIT, SIT, GROUP_SIT } from './lots_special_answers_words.js';

// this week's answer (73): live in ringside at 03:17 on Saturday, and at every group bench at noon
const THIS_WEEK = { id: 'week', era: 'long', secs: 34, pitch: 0.95, param: 0.5, vol: 0.6,
  wall: 'This week\'s answer, seventy-three: due 03:17 on Saturday.',
  subs: ['(The hiss first, like rain on felt. The room leans in.)', '(Voices under it, far off, a little different from ours.)', '(A slow piece, and inside it, for a bar, the round we sent on Friday.)', '"We heard all of you. Further now. Sing slower; we will wait."'] };
const wait = (sec) => new Promise((res) => setTimeout(res, Math.max(0, sec) * 1000));
const n4 = (seed, k) => (seed >>> k) % 4;
const NUM = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

function setL(l, base, k) { if (!l || !l.color || !base) return; const v = Math.max(0.0005, k); l.color[0] = base[0] * v; l.color[1] = base[1] * v; l.color[2] = base[2] * v; }
function glowBox(c, a0, y0, c0, a1, y1, c1, tint, em, far) {
  const { L, M } = c, m = M.pq((a0 + a1) / 2, (c0 + c1) / 2), u = M.pq(a0, c0), v = M.pq(a1, c1);
  const mv = mover(L, [m[0], (y0 + y1) / 2, m[1]], (Hh) => { Hh.mat('diffuser', tint, { emissive: em, lamp: false }); Hh.box(u[0], y0, u[1], v[0], y1, v[1]); }, { radius: Math.max(0.5, Math.abs(a1 - a0)), far: far || 60 });
  if (mv) mv.hide(true);
  return mv;
}

export async function addAnswers(c) {
  const { s, lot, game, L, M, M0, RM, g, W, D, info, seed, R, lay, open, night, noon, shift, busy, lampNight, H, LQ, BD, GE, K, A1, C0, C1, innerP, deskP, deskQ, lectP, lectQ, aF, edges, BB, occ, playK, asleepK, WW, first, wy1, wa0, wa1, cabs, seats, lampAt, GG, felt, wood, T } = c;
  const X = { busy: false, bl: 0, blT: 0, pl: 0, plT: 0, gl: 0, glT: 0, pulse: false, gPulse: false, lit: -1, liveDone: false, noonDone: false };
  let alive = true; s.onDispose(() => { alive = false; });
  const keepN = firstOf(c.keeper), cm = GG.cm, aG = A1 - GE + 0.3, cBA = C1 - BD - 0.75, cWA = C0 + 0.9;

  // ---------------- the region's own things at the group end ----------------
  const cornerC = cm + GG.span / 2 + 1.2, cornerOK = cornerC + 1.0 < C1 - 0.3;
  let extra = null;
  if (R === 'peal' && cornerOK) {
    for (let k = 0; k < 2; k++) {
      const sc = cornerC + 0.15 + k * 1.25;
      M.prop('shelving', A1 - 0.25, 0, sc, M.yaw(-1, 0), { w: 1.2, h: 2.0, d: 0.34, shelves: 5, wood });
      s.detail(() => {
        const rr = new Rng(seed + k * 7);
        for (let sh = 0; sh < 5; sh++) for (let b = 0; b < 5; b++) {
          const y = 0.105 + sh * (2.0 - 0.11) / 5, bc = sc - 0.5 + b * 0.22;
          g.mat('weave', [CR.plum, CR.charcoal, CR.indigo, '#7a2a30'][(sh + b + k) % 4]); M.box(A1 - 0.38, y, bc - 0.09, A1 - 0.12, y + rr.f(0.2, 0.3), bc + 0.09, { bevel: 0.006 });
        }
      });
    }
    extra = { a: A1 - 1.0, c: cornerC + 0.8, prompt: 'Look at the choir\'s own pieces', lines: () => [PEAL_SHELF[n4(seed, 2)], PEAL_SHELF[(n4(seed, 2) + 2) % 4]] };
  } else if (R === 'ringside' && cornerOK) {
    M.prop('table', A1 - 0.9, 0, cornerC + 0.6, M.yaw(-1, 0), { w: 1.4, d: 0.7, wood });
    M.prop('crock', A1 - 0.9, 0.74, cornerC + 0.25, 0, { glaze: CR.charcoal, h: 0.34, r: 0.16 }, { noCollide: true });
    for (let k = 0; k < 6; k++) M.prop('cup', A1 - 1.05 + (k % 2) * 0.25, 0.74, cornerC + 0.55 + Math.floor(k / 2) * 0.18, k, { glaze: [CR.cream, CR.slate][k % 2], lid: CR.indigo }, { noCollide: true });
    extra = { a: A1 - 1.6, c: cornerC + 0.6, prompt: 'Read the shift\'s list', lines: () => [SHIFT_LINE[n4(seed, 2)], 'Pinned beside it: ' + RINGSIDE_NOTICE] };
  } else if (R === 'listening') {
    const hm = (c.hookA0 + c.hookA1) / 2;
    extra = { p: hm, q: LQ + 0.7, prompt: 'Borrow an ear trumpet', lines: () => [LISTEN_TRUMPET[n4(seed, 2)], 'You try one. The room comes in close and bronze-coloured, every breath in every booth.'] };
  } else if (R === 'hands') {
    extra = { a: BB.mids[playK] - 0.35, c: C1 - BD - 0.3, prompt: 'Read the card by the booth lamp', lines: () => [HANDS_LAMP[n4(seed, 2)], HANDS_LAMP[(n4(seed, 2) + 1) % 4]] };
  }
  // the hand quarters: a big violet lamp over the group end's speakers, pulsing with the answer
  let disc = null;
  if (R === 'hands') {
    s.structure(() => { g.mat('cast', CR.pewter); M.box(A1 - 0.06, 2.0, cm - 0.62, A1 - 0.02, 2.9, cm + 0.62, { bevel: 0.02 }); g.mat('glaze', mixHex(CR.violet, '#2b1838', 0.5), { rough: -0.2 }); M.box(A1 - 0.1, 2.08, cm - 0.54, A1 - 0.06, 2.82, cm + 0.54); });
    disc = glowBox(c, A1 - 0.11, 2.08, cm - 0.54, A1 - 0.1, 2.82, cm + 0.54, CR.violet, 6, 80);
  }
  await T();

  // ---------------- light ----------------
  const pw = night ? 0.12 : lampNight ? 0.75 : 1, clipAll = L.clip(0, 0.3, W, D, -0.2, H + 0.1, 0.05);
  const wallMid = (wa0 + wa1) / 2;
  for (const [x0, x1] of [[wa0 + 0.2, wallMid - 0.1], [wallMid + 0.1, wa1 - 0.2]]) M.lamp('strip', x0, wy1 + 0.5, C0 + 0.4, { toAC: [x1, wy1 + 0.5, C0 + 0.4], K: R === 'hands' ? 4000 : K, power: (R === 'hands' ? 1.3 : 0.55) * pw, clip: clipAll, range: R === 'hands' ? 5 : 3.6 });
  M.lamp('strip', edges[0] + 0.2, 2.95, C1 - BD - 0.45, { toAC: [edges[8] - 0.2, 2.95, C1 - BD - 0.45], K, power: 0.45 * pw, clip: clipAll, range: 3.4 });
  for (const [u, v] of lampAt) RM.lamp('globe', u, H, v, { drop: 0.85, K: K - 200, power: (R === 'hands' ? 1.3 : 0.95) * pw, clip: clipAll, range: 6 });
  M.lamp('globe', A1 - 3.1, H, cm, { drop: 0.7, K: K - 300, power: 1, clip: clipAll, range: 7 });
  const gLight = s.lights[s.lights.length - 1], gBase = gLight ? gLight.color.slice() : null;
  X.gl = X.glT = (night ? 0.12 : 0.7);
  const bm = BB.mids[playK], boothCol = R === 'hands' ? CR.violet : '#ffd9a0';
  const bLight = M.light({ at: [bm, 1.75, C1 - 0.6], color: boothCol, power: 1.6, range: 3.2, clip: M.clip(edges[playK], C1 - BD - 0.2, edges[playK + 1], C1, -0.2, 2.6, 0.05) });
  const bBase = bLight.color.slice();
  const pIdx = first + 2 < WW.panels.length ? first + 2 : first;
  const pLight = M.light({ at: [WW.panels[pIdx][0], wy1 + 0.25, C0 + 0.8], color: '#fff0d8', power: 2.2, range: 3.4, clip: M.clip(wa0 - 0.3, C0, wa1 + 0.3, C0 + 2.6, -0.2, H, 0.05) });
  const pBase = pLight.color.slice();
  L.glow(0, 0, 0.3, W, H, D, { sky: R === 'hands' ? '#f2f0ec' : '#f0dcc0', ground: shadeHex(felt[0], 1.2), power: night ? 0.05 : R === 'hands' ? 0.42 : lampNight ? 0.2 : 0.26 });
  // the glows that come and go: the play booth's lamp, and each offered answer's panel lamp
  const bGlow = (() => { const m = M.pq(bm, C1 - 0.3), mv = mover(L, [m[0], 1.8, m[1]], (Hh) => { Hh.mat('diffuser', boothCol, { emissive: 6, lamp: false }); Hh.ball(m[0], 1.8, m[1], 0.078, 0.088); }, { radius: 0.3, far: 50 }); if (mv) mv.hide(true); return mv; })();
  const pGlow = ANSWERS.map((an, i) => { const pp = WW.panels[first + i]; if (!pp) return null; return glowBox(c, pp[0] - pp[1] * 0.4, wy1 + 0.115, C0 + 0.115, pp[0] + pp[1] * 0.4, wy1 + 0.165, C0 + 0.175, '#fff2d0', 7); });
  setL(bLight, bBase, 0); setL(pLight, pBase, 0);
  await T();

  // ---------------- people ----------------
  const tg = (...t) => ['answers', R].concat(t);
  if (open) {
    L.spot('counter', deskP, 0, deskQ - 0.75, L.yaw(0, 1), { tags: tg('keeper', 'elder') });
    for (const k of occ) M.spot('sit', BB.mids[k], 0.5, BB.cBench, M.yaw(0, 1), { tags: tg('listen', k === asleepK ? 'asleep' : 'quiet', R === 'listening' ? 'elder' : R === 'ringside' && shift ? 'shift' : 'listener') });
    const nRead = R === 'hands' ? 3 : busy ? 2 : 1;
    for (let i = 0; i < nRead; i++) { const pp = WW.panels[(first + i * 3 + 1) % WW.panels.length]; M.spot('browse', pp[0], 0, C0 + 0.75, M.yaw(0, -1), { tags: tg('read', R === 'hands' ? 'signed' : 'wall') }); }
    const share = busy ? 0.35 : 0.12, sr = new Rng(seed ^ 0x5ea7);
    for (const st of seats) if (sr.chance(share)) { if (st.rm) M.spot('sit', st.a, 0.46, st.c, M.yaw(st.dv, 0), { tags: tg('read', 'book') }); else M.spot('sit', st.a, 0.46, st.c, M.yaw(0, st.dc), { tags: tg('read', 'book') }); }
    if (noon || shift) { let nn = 0; for (const b of GG.benches) for (let x = -b[2] / 2 + 0.3; x < b[2] / 2 - 0.2 && nn < 12; x += 0.6) { if (sr.chance(0.25)) continue; M.spot('sit', b[0], 0.46, b[1] + x, M.yaw(1, 0), { tags: tg('group', shift ? 'shift' : 'listen') }); nn++; } }
    if (busy && R === 'peal') for (let k = 0; k < 3; k++) M0.spot('chat', (c.hookA0 + c.hookA1) / 2 - 0.6 + k * 0.6, 0, LQ + 1.0 + (k % 2) * 0.3, M0.yaw(k - 1, -1), { tags: tg('choir', 'sash') });
  }
  // walkways: in through the lobby, the cross aisle, the booth aisle, the wall aisle, the group aisle
  const cI = M.Q ? innerP : LQ + 1.9;
  if (M.Q) M.path([[LQ + 1.0, innerP], [aF, innerP]], { width: 1.1 });
  else L.path([[innerP, LQ + 1.0], [innerP, LQ + 1.9], [aF, LQ + 1.9]], { width: 1.1 });
  M.path([[aF, cI], [aF, cWA]], { width: 1.0 }); M.path([[aF, cI], [aF, cBA]], { width: 1.0 });
  M.path([[aF, cBA], [aG, cBA]], { width: 1.1, tags: tg('booths') }); M.path([[aF, cWA], [aG, cWA]], { width: 1.0, tags: tg('wall') });
  M.path([[aG, cWA], [aG, cBA]], { width: 1.0 });
  await T();

  // ---------------- the play ----------------
  const inside = () => { const z = game.zone; return !!z && z.id === lot.id; };
  const sub = (who, text, dur) => { if (game.ui && game.ui.subtitle && inside()) game.ui.subtitle(who, text, dur || 4); };
  const playAnswer = async (gm, ans, where, intro) => {
    if (X.busy || !alive) return;
    X.busy = true;
    const i = ANSWERS.indexOf(ans), group = where === 'group';
    const spk = group ? GG.spk : BB.speakers[playK];
    try {
      if (intro) sub(null, intro, 4);
      if (X.lit >= 0 && pGlow[X.lit]) pGlow[X.lit].hide(true);
      X.lit = i >= 0 ? i : 3; if (pGlow[X.lit]) pGlow[X.lit].hide(false);
      X.plT = 1;
      if (group) { X.glT = 1.7; X.gPulse = !!disc; } else { X.blT = 1; X.pulse = R === 'hands' || ans.id === 'hands'; }
      await wait(1.2); if (!alive) return;
      let h = null;
      if (ans.vol > 0) {
        const vol = ans.vol * (R === 'listening' ? 1.35 : 1) * (group ? 1.3 : 1);
        h = owned(s, M.loop('choir', spk[0], spk[1], spk[2], { vol, radius: group ? 14 : 8, param: ans.param }));
        if (h && h.set) h.set({ pitch: ans.pitch });
      }
      const per = ans.secs / ans.subs.length;
      for (const line of ans.subs) { sub(group ? null : 'Booth ' + NUM[playK], line, per + 0.6); await wait(per); if (!alive) return; }
      if (h) h.stop(4);
      X.pulse = false; X.gPulse = false;
      await wait(3.5); if (!alive) return;
      sub(null, pick(seed + tally(gm, 'cr.answers.heard'), 21, SILENCE), 6);
      await wait(7); if (!alive) return;
      X.blT = 0.18; X.glT = night ? 0.12 : 0.7;
      if (inside()) {
        if (ans.era === 'passing') found(gm, 'thirty-three');
        if (ans.era === 'long') found(gm, 'gap-grows');
        const n = bump(gm, 'cr.answers.heard');
        if (!group) await tell(gm, keepN, [pick(seed + n, 22, AFTER[ans.era])]);
        note(gm, pick(seed, 23, HEARD) + n + '.');
      }
    } finally { X.busy = false; }
  };
  X.play = playAnswer;
  c.X = X; c.parts = { playAnswer, sub, inside, extra, disc, bGlow, pGlow, bLight, bBase, pLight, pBase, gLight, gBase, THIS_WEEK, cI, aG, cBA, cWA };
  await addActs(c);
}
// ---------------- the things to use, the zone, the sound, the clock ----------------
async function addActs(c) {
  const { s, lot, game, L, M, M0, RM, g, info, seed, R, open, night, noon, shift, busy, lampNight, LQ, BD, A1, C0, C1, deskP, deskQ, lectP, lectQ, edges, BB, occ, playK, asleepK, WW, first, cabs, GG, wood, X, parts, T } = c;
  const { playAnswer, extra } = parts, keepN = firstOf(c.keeper), boothN = NUM[playK];
  const isOpen = () => R === 'ringside' || within2(hourOf(game), R === 'listening' ? 10 : 9, R === 'listening' ? 20 : 21);

  // the keeper's desk: ask for an answer
  L.act(deskP, 1.2, deskQ + 0.55, 1.6, () => (!isOpen() ? 'The keeper\'s desk' : X.busy ? 'Listen' : 'Ask the keeper for an answer'), async (gm) => {
    if (!isOpen()) return tell(gm, 'The desk', [pick(seed, 30, SHUT)]);
    if (X.busy) return note(gm, 'An answer is playing. The keeper puts a finger to their lips without looking up.');
    const met = tally(gm, 'cr.answers.met.' + info.key);
    if (!met) { bump(gm, 'cr.answers.met.' + info.key); await tell(gm, keepN, [HELLO[R][n4(seed, 3)]]); }
    const opts = ANSWERS.map((a) => ({ label: a.label, sub: a.sub, value: a.id })).concat([{ label: 'Not now', sub: '', value: '__no' }]);
    const v = await choose(gm, keepN, pick(seed + met, 31, ASK), opts);
    if (!v || v === '__no') return;
    const ans = ANSWERS.find((a) => a.id === v); if (!ans) return;
    if (ans.era === 'passing' || ans.era === 'hands') custom(gm, 'Selkie’s Passing');
    await tell(gm, keepN, [pick(seed + tally(gm, 'cr.answers.heard'), 32, BOOTH_UP(boothN))]);
    playAnswer(gm, ans, 'booth');
  });

  // the board by the door (finds gap-grows; the chalk under it is the custom Sing it back)
  const bp = c.side > 0 ? c.lp0 + 0.55 : c.lp1 - 0.55;
  L.act(bp, 1.5, 1.9, 1.3, 'Read the board by the door', (gm) => {
    found(gm, 'gap-grows'); custom(gm, 'Sing it back'); L.sfx(gm, 'paper', bp, 1.5, 1.9, { vol: 0.3 });
    const lines = ['"' + BOARD.join(' · ') + '"', BOARD_LAST[n4(seed, 4)], BOARD_SUM, BOARD_CHALK[n4(seed, 5)]];
    if (R === 'ringside') lines.push('Pinned beside it: ' + RINGSIDE_NOTICE);
    return tell(gm, 'The board by the door', lines);
  });

  // the written wall: what is printed, and the panel whose lamp is up
  const p1 = WW.panels[first];
  M.act(p1[0], 1.5, C0 + 0.6, 1.6, () => (X.lit >= 0 ? 'Read the lit panel' : 'Read the written wall'), (gm) => {
    custom(gm, 'Selkie’s Passing'); M.sfx(gm, 'paper', p1[0], 1.5, C0 + 0.1, { vol: 0.25 });
    const lines = [WALL_HEAD[R][n4(seed, 6)], WALL_PASSING[n4(seed, 7)], '"' + ANSWERS[0].wall + '"'];
    if (X.lit > 0) lines.push('The lit panel: "' + ANSWERS[X.lit].wall + '"');
    else lines.push('Along the wall: "' + ANSWERS[1].wall + '"');
    lines.push(WALL_TALLY);
    return tell(gm, 'The written wall', lines);
  });

  // the oldest drawer: the end of the first run of cabinets, nearest the desk; pulled out a little
  if (cabs.length) {
    const cb = cabs[0], hd = 0.3, u = cb.u0 + 0.2, v = cb.v - hd;
    s.detail(() => {
      g.mat('wood', shadeHex(wood, 1.3)); RM.box(cb.u0 + 0.06, 0.13, v - 0.32, cb.u0 + 0.33, 0.31, v - 0.01, { bevel: 0.006 });
      g.mat('weave', '#2a2624'); RM.box(cb.u0 + 0.08, 0.31, v - 0.3, cb.u0 + 0.31, 0.32, v - 0.03, { faces: 'Y' });
      g.mat('paper', '#f4ead2'); RM.box(cb.u0 + 0.1, 0.32, v - 0.26, cb.u0 + 0.24, 0.322, v - 0.12, { faces: 'Y' });
    });
    RM.act(u, 0.8, v - 0.55, 1.2, 'Open the oldest drawer', async (gm) => {
      RM.sfx(gm, 'clunk', u, 0.3, v, { vol: 0.25 });
      await tell(gm, 'The oldest drawer', ['"' + DRAWER + '"', DRAWER_MORE[n4(seed, 8)]]);
      if (!isOpen() || X.busy) return;
      const vv = await choose(gm, keepN, 'Shall I put the third one on?', [{ label: 'Yes, play the third', value: 'y' }, { label: 'Leave it in the drawer', value: 'n' }]);
      if (vv === 'y') { await tell(gm, keepN, [pick(seed, 33, BOOTH_UP(boothN))]); playAnswer(gm, ANSWERS[4], 'booth'); }
    });
  }

  // the visitors' book: write a line, and the count stays up for the visit
  const base = 1200 + (seed % 2400);
  L.act(lectP, 1.1, lectQ - 0.4, 1.2, 'Read the visitors\' book', async (gm) => {
    L.sfx(gm, 'book', lectP, 1.05, lectQ, { vol: 0.4 });
    const mine = tally(gm, 'cr.answers.book.' + info.key);
    await tell(gm, 'The visitors\' book', ['"' + BOOK + '"', BOOK_MORE[(n4(seed, 9) + mine) % 4], 'Lines in this book since it was begun: ' + (base + mine).toLocaleString('en-GB') + '.']);
    const v = await choose(gm, 'The visitors\' book', 'Add a line?', BOOK_YOURS.concat([{ label: 'Not today', value: '__no' }]));
    if (!v || v === '__no') return;
    L.sfx(gm, 'paper', lectP, 1.05, lectQ, { vol: 0.35 });
    const n = bump(gm, 'cr.answers.book.' + info.key), all = bump(gm, 'cr.answers.lines');
    note(gm, pick(seed + n, 34, BOOK_DONE) + ' Lines in this book: ' + (base + n).toLocaleString('en-GB') + '. Yours in Carillon: ' + all + '.');
  });

  // the booth the keeper uses: sit in it
  M.act(BB.mids[playK], 0.9, BB.cBench - 0.2, 1.0, 'Sit in booth ' + boothN, (gm) => sitAWhile(L, gm, M.pq(BB.mids[playK], BB.cBench)[0], M.pq(BB.mids[playK], BB.cBench)[1], M.dir(0, 1)[0], M.dir(0, 1)[1], 0, pick(seed + tally(gm, 'cr.answers.heard'), 35, SIT), 0.47));
  // the one asleep, and a listener awake
  if (asleepK >= 0) M.act(BB.mids[asleepK], 1.2, C1 - BD - 0.25, 1.0, 'Look in booth ' + NUM[asleepK], (gm) => note(gm, pick(seed, 36, ASLEEP).replace('{n}', NUM[asleepK])));
  const awake = occ.find((k) => k !== asleepK);
  if (awake !== undefined) {
    const who = someone(new Rng(seed ^ 0x1157));
    M.act(BB.mids[awake], 1.2, C1 - BD - 0.25, 1.0, 'Speak to the listener in booth ' + NUM[awake], (gm) => tell(gm, firstOf(who), [LISTENER[R][(n4(seed, 10) + tally(gm, 'cr.answers.heard')) % 4]]));
  }
  // the region's own thing
  if (extra) {
    const at = extra.p !== undefined ? [extra.p, extra.q] : M.pq(extra.a, extra.c);
    L.act(at[0], 1.3, at[1], 1.3, extra.prompt, (gm) => tell(gm, cap1(extra.prompt.replace(/^(Look at|Read|Borrow) /, '')), extra.lines()));
  }

  // the long bench: sit; wait for noon on Saturday, or in ringside for 03:17 with the shift
  const waitable = () => { const d = dayNow(game), hh = hourOf(game); if (R === 'ringside' && ((d === 'Saturday' && hh < 3.25) || (d === 'Friday' && hh >= 22))) return 'live'; if (isOpen() && d === 'Saturday' && hh >= 9.5 && hh < 11.98) return 'noon'; return null; };
  const gb = GG.benches[0];
  L.act(M.pq(gb[0], gb[1])[0], 0.9, M.pq(gb[0], gb[1])[1], 1.6, () => (waitable() ? (R === 'ringside' ? 'Wait with the shift for the Long Answer' : 'Wait on the bench for noon') : 'Sit on the long bench'), async (gm) => {
    const w = waitable(), a = M.pq(gb[0], gb[1] + 0.3);
    if (gm.player && gm.player.sit) { gm.player.sit({ x: L.P(a[0], a[1])[0], y: 0.46, z: L.P(a[0], a[1])[1], yaw: M.yaw(1, 0) }); gm.player.yaw = M.look(1, 0); gm.player.pitch = -0.04; }
    if (!w) return note(gm, pick(seed, 37, GROUP_SIT));
    const hh = hourOf(gm), target = w === 'live' ? 3 + 15 / 60 : 11 + 59 / 60;
    let mins = Math.round(((target - hh + 24) % 24) * 60); if (mins > 0) await passTime(gm, mins);
    note(gm, pick(seed, 38, LIVE_WAIT));
  });
  await T();

  // ---------------- the zone, the room's sound ----------------
  const zsub = info.name + ' · ' + (!open ? 'shut till ' + (R === 'listening' ? 'ten' : 'nine') : shift ? 'the lamp-night shift' : noon ? 'the Long Answer, again' : R === 'ringside' ? (lampNight ? 'open all night' : 'open all hours') : R === 'hands' ? 'the written wall' : R === 'listening' ? 'turned up' : busy ? 'Saturday morning' : 'played on request');
  L.zone({ place: 'carillon-answers', name: 'The answer room', sub: zsub, ambience: 'quiet', reverb: 'felt', cell: info.key, env: { warmth: R === 'hands' ? 0.05 : 0.25, bloom: 0.06, vignette: 0.25 },
    answers: { play: (id, where) => playAnswer(game, id === 'week' ? parts.THIS_WEEK : ANSWERS.find((a) => a.id === id) || ANSWERS[1], where || 'booth'), booth: M.P(BB.mids[playK], C1 - BD - 1.2), boothIn: M.P(BB.mids[playK], C1 - 0.3), wallAt: M.P(p1[0], C0), wall: M.P(p1[0], C0 + 2.2), group: M.P(A1 - 5.5, GG.cm), desk: L.P(deskP, deskQ + 1.6), lay: c.lay, region: R } });
  const mid = M.P((c.mA0 + c.mA1) / 2, (C0 + C1) / 2);
  s.loop('air', mid[0], 2, mid[1], { vol: 0.04, radius: 18 });
  if (busy) s.loop('murmur', mid[0], 1.2, mid[1], { vol: 0.05, radius: 14, param: 0.12 });
  const faint = occ.find((k) => k !== asleepK);
  if (faint !== undefined && open) { const sp = BB.speakers[faint]; M.loop('choir', sp[0], sp[1], sp[2], { vol: R === 'listening' ? 0.08 : 0.035, radius: R === 'listening' ? 5 : 3, param: 0.3 }); }

  // ---------------- every frame: the lamps; every two seconds: the clock ----------------
  const P = parts; let tAcc = 0, chk = 1;
  s.every((dt) => {
    tAcc += dt; const kk = Math.min(1, dt * 2.2);
    X.bl += (X.blT - X.bl) * kk; X.pl += (X.plT - X.pl) * kk; X.gl += (X.glT - X.gl) * kk;
    const beat = (tAcc % 0.6), accent = Math.floor(tAcc / 0.6) % 4 === 0 ? 1 : 0.68, env = 0.3 + 0.7 * Math.exp(-beat * 6) * accent;
    setL(P.bLight, P.bBase, X.bl * (X.pulse ? env : 1));
    if (P.bGlow) P.bGlow.hide(X.bl * (X.pulse ? env : 1) < 0.2);
    setL(P.pLight, P.pBase, X.pl);
    setL(P.gLight, P.gBase, X.gl * (X.gPulse ? 0.6 + 0.4 * env : 1));
    if (P.disc) P.disc.hide(!(X.gPulse && env > 0.55));
    chk -= dt; if (chk > 0) return; chk = 2;
    if (X.busy || !alive2(s)) return;
    const d = dayNow(game), hh = hourOf(game);
    if (R === 'ringside' && d === 'Saturday' && hh >= 3 + 17 / 60 && hh < 3.75 && !X.liveDone) { X.liveDone = true; playAnswer(game, P.THIS_WEEK, 'group', pick(seed, 40, LIVE)); }
    else if (isOpen() && d === 'Saturday' && hh >= 12 && hh < 12.5 && !X.noonDone) { X.noonDone = true; playAnswer(game, P.THIS_WEEK, 'group', pick(seed, 41, NOON)); }
  });
}
function within2(h, a, b) { return h >= a && h < b; }
function dayNow(game) { const cl = game && game.clock; if (!cl) return 'Wednesday'; if (cl.dayName) return cl.dayName(); return ['Wednesday', 'Thursday', 'Friday', 'Saturday'][((cl.day || 1) - 1) % 4]; }
function alive2(s) { return s.active !== false; }
function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
void someone; void choose; void custom;
