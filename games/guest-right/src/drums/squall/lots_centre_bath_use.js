// Squall's Long Bath: the swimmers by the hour, the people on the decks, and what the player can do: swim lengths in real
// time (a length at a time, a chalk stroke for each, the heavy length felt and said), float with ears under, take a robe,
// take broth, read the slate and the plate, talk to the keeper. Getting out is slow on purpose: you stand up slowly.
import { SQ, rngOf, pick, found, custom, subtitle, mover, pose, bump, persist } from './lots_centre_kit.js';
import { say, note } from '../../city/lots.js';
import { drawSwimmer } from './lots_centre_parts.js';
import { KEEPER, KEEPER_MORE, LENGTHS_READ, PLATE_ROUND_READ, PLATE_AXIS_READ, SWIM_ROUND, SWIM_AXIS, OUT, FLOAT, ROBES, ROBES_PAY, BROTH, SHUT_BATH, FLOAT_CARD } from './lots_centre_words.js';

const CAPS = [SQ.yellow, SQ.coral, SQ.salt, SQ.keep, SQ.glass, SQ.deep];
const SKIN = ['#a8754f', '#e0b896', '#6b4a32', '#c8946a', '#8a5a3a', '#f0cfb0'];

// ---------------------------------------------------------------------------------------------------------------
// Swimmers: two meshes each (one arm out, then the other), sent up and down their lane at their own pace.
// ---------------------------------------------------------------------------------------------------------------
export function swimmers(C) {
  const { s, bath, phase } = C; if (phase === 'shut') return;
  const r = rngOf(C.lot.seed, 80), list = [], floaters = [];
  const add = (lane, v, o, u0, u1) => {
    const oo = Object.assign({ cap: CAPS[r.i(0, CAPS.length - 1)], skin: SKIN[r.i(0, SKIN.length - 1)] }, o);
    const a = mover(C, bath.ba + 2, bath.water, lane, Math.PI / 2, (G) => drawSwimmer(G, Object.assign({ stroke: 0 }, oo)), { radius: 1.8 });
    const b = mover(C, bath.ba + 2, bath.water, lane, Math.PI / 2, (G) => drawSwimmer(G, Object.assign({ stroke: 1 }, oo)), { radius: 1.8, hidden: true });
    if (!a || !b) return;
    const lo = u0 === undefined ? bath.ba + 0.9 : u0, hi = u1 === undefined ? bath.bb - 0.9 : u1;
    list.push({ a, b, lane, v, u: r.f(lo, hi), d: r.chance(0.5) ? 1 : -1, t: r.f(0, 2), lo, hi, rate: 1.1 + v * 0.5 });
  };
  const L = bath.lanes;
  if (phase === 'float') {
    for (let i = 0; i < 3; i++) { const m = mover(C, bath.ba + 6 + i * 9 + r.f(0, 4), bath.water, L[i] + r.f(-0.4, 0.4), r.f(0, 6.28), (G) => drawSwimmer(G, { back: true, cap: CAPS[r.i(0, 5)], skin: SKIN[r.i(0, 5)], suit: [SQ.harbour, SQ.slate, SQ.coral][i] }), { radius: 1.6 }); if (m) floaters.push({ m, t: r.f(0, 6) }); }
  } else if (phase === 'lengths' || phase === 'late') {
    const n = phase === 'late' ? 2 : 6;
    for (let i = 0; i < n; i++) add(L[i % 3], [1.6, 1.3, 1.05][i % 3] + r.f(-0.1, 0.15));
  } else if (phase === 'slow') {
    for (let i = 0; i < 3; i++) add(L[1 + (i % 2)], r.f(0.45, 0.72), { cap: [SQ.salt, SQ.fog, '#e6dccb'][i] });
  } else if (phase === 'lesson') {
    for (let i = 0; i < 4; i++) add(L[0] + r.f(-0.35, 0.35), r.f(0.3, 0.45), { k: 0.62, float: true }, bath.ba + 1.6, bath.ba + 11);
    add(L[2], 1.2);
  }
  C.swimmers = list;
  if (!list.length && !floaters.length) return;
  s.every((dt) => {
    for (const w of list) {
      w.t += dt; w.u += w.d * w.v * dt;
      if (w.u > w.hi) { w.u = w.hi; w.d = -1; } else if (w.u < w.lo) { w.u = w.lo; w.d = 1; }
      const heavy = C.uSpin && w.d * C.uSpin > 0, y = bath.water - (heavy ? 0.025 : 0) + Math.sin(w.t * 5) * 0.008, a = w.d > 0 ? Math.PI / 2 : -Math.PI / 2;
      const odd = Math.floor(w.t * w.rate) % 2 === 1;
      w.a.hide(odd); w.b.hide(!odd);
      pose(C, odd ? w.b : w.a, w.u, y, w.lane, a);
    }
    for (const f of floaters) { f.t += dt; const p = f.m.mesh.userData.origin; p[1] = C.pt(0, bath.water + Math.sin(f.t * 0.9) * 0.012, 0)[1]; }
  });
}

// ---------------------------------------------------------------------------------------------------------------
// People on the decks, the walkways, and every prompt.
// ---------------------------------------------------------------------------------------------------------------
export function bathUse(C) {
  const { s, bath, W, D, game, info, lot } = C, { ba, bb, fa, fb, q0, q1 } = bath, open = C.open;
  const keeper = ['Odile', 'Ansa', 'Senna', 'Ysolde'][C.salt % 4];
  // the people
  for (const bu of C.benchU || []) for (let k = -1; k <= 1; k++) C.spot('sit', bu + k * 0.75, 0.45, D - 0.2 - 0.3 - 0.1, Math.PI, { tags: ['bath', 'watch'] });
  for (const bu of C.frontBench || []) for (let k = -1; k <= 1; k++) C.spot('sit', bu + k * 0.75, 0.45, 0.6, 0, { tags: ['bath', 'watch'] });
  if (open) {
    C.spot('stand', C.keeperAt[0] - 0.9, 0, C.keeperAt[1], 0.3 + Math.PI, { tags: ['bath', 'keeper'] });
    C.spot('counter', C.brothAt[0], 0, 0.75, Math.PI, { tags: ['serve', 'bath', 'broth'] });
    C.spot('work', C.robeAt[0] + 0.4, 0, C.robeAt[1] + 2, -Math.PI / 2, { tags: ['sweep', 'bath'] });
    for (const qq of [q0 + 0.25, q1 - 0.25]) for (const f of [0.3, 0.7]) C.spot('bath', fa + (fb - fa) * f, -0.5, qq, qq < (q0 + q1) / 2 ? 0 : Math.PI, { tags: ['bath', 'float'] });
    if (C.phase === 'lesson') { C.spot('work', ba + 4, 0, q0 - 0.7, 0, { tags: ['notes', 'bath', 'lesson'] }); }
  }
  const lineAt = (q) => { const pts = []; for (let u = 1.2; u <= W - 1.2 + 0.01; u += 3) pts.push([Math.min(u, W - 1.2), q]); C.path(pts, { width: 1.2 }); };
  lineAt(1.5); lineAt(q1 + 1.6);
  C.path([[2.4, 1.5], [2.4, q1 + 1.6]], { width: 1.2 }); C.path([[bb + 0.9, 1.5], [bb + 0.9, q1 + 1.6]], { width: 1.0 });
  for (const b of C.bays.slice(1)) C.path([[b.um, -0.8], [b.um, 1.5]], { width: 1.5 });
  // ---- swimming lengths, in real time
  const pl0 = () => game.player;
  const key = lot.id + ':swim', fkey = lot.id + ':float';
  let swim = null, rise = null, flo = null;
  const ticks = [];
  for (let i = 0; i < 12; i++) { const gx = Math.floor(i / 4), k = i % 4; const m = mover(C, C.slateU + 0.75 + gx * 0.22 + k * 0.04, 1.3, D - 0.21, 0, (G) => { G.mat('paint', SQ.chalk, { emissive: 0.15 }); G.box(-0.008, 0, -0.004, 0.008, 0.14, 0.004); }, { radius: 0.3, hidden: true }); if (m) ticks.push(m); }
  const seatAt = (u, y, q, a, eye, k) => { const c = C.xz(u, q), seat = { x: c[0], y, z: c[1], eye, lot: k }; const pl = pl0(); if (pl.seat) pl.stand(); pl.sit(seat); pl.yaw = C.L.pyaw(C.A(a)); return seat; };
  const standSlow = (gm, u, q, a, then) => {
    const seat = seatAt(u, 0, q, a, 0.55, key + ':out');
    rise = { seat, t: 0, u, q, then };
    subtitle(gm, pick(Date.now() & 0xffff, 21, OUT), 6);
  };
  const getOut = (gm) => {
    const st = swim; swim = null; if (!st) return;
    C.sfx(gm, 'splash', st.u, 0, st.lane, { vol: 0.35 });
    const u = Math.max(ba + 0.6, Math.min(bb - 0.6, st.u));
    standSlow(gm, u, q0 - 0.6, 0, () => {
      const n = st.done; bump(gm, 'sq_lengths', n);
      if (n > 0) note(gm, n + (n === 1 ? ' length' : ' lengths') + ' at ' + info.hall + '. ' + (C.uSpin ? Math.ceil(n / 2) + ' of them heavy.' : 'Fair both ways.'), 'gain');
      custom(gm, 'Stand up slowly'); persist(gm);
    });
  };
  const startSwim = async (gm) => {
    if (!open) { await say(gm, info.hall, [pick(lot.seed, 22, SHUT_BATH), 'Float hour is at six.']); return; }
    if (C.phase === 'float') { await say(gm, keeper, ['Float hour. No lengths till seven.', 'You can float, though. Ears under, at the far end or anywhere you like.']); return; }
    const n = await choose(gm, keeper, 'How many lengths?', [{ label: 'Two', value: 2, sub: 'two is a good morning too' }, { label: 'Ten', value: 10 }, { label: 'Until I stop', value: 99, sub: 'the keeper counts' }, { label: 'Not now', value: 0 }]);
    if (!n) return;
    const lane = C.phase === 'lesson' ? bath.lanes[1] : bath.lanes[0];
    seatAt(ba + 0.7, bath.water, lane, Math.PI / 2, 0.15, key); pl0().pitch = -0.05;
    swim = { u: ba + 0.7, d: 1, n, done: 0, lane, t: 0, stroke: 0 };
    for (const m of ticks) m.hide(true);
    C.sfx(gm, 'dive', ba + 0.7, 0, lane, { vol: 0.4 });
    subtitle(gm, C.uSpin ? (C.uSpin > 0 ? 'Spinward first: the heavy length.' : 'Anti first: the light length.') : 'Along the axis. Fair both ways.', 4);
  };
  s.every((dt, gm) => {
    if (!gm) return;
    if (swim) {
      if (!C.seated(gm, key)) { swim = null; return; }
      const heavy = !!C.uSpin && swim.d * C.uSpin > 0, v = heavy ? 1.2 : 1.42;
      swim.t += dt; swim.u += swim.d * v * dt;
      const seat = pl0().seat, c = C.xz(swim.u, swim.lane);
      seat.x = c[0]; seat.z = c[1]; seat.y = bath.water - (heavy ? 0.04 : 0); seat.eye = 0.15 + Math.sin(swim.t * 4.4) * 0.035;
      swim.stroke -= dt; if (swim.stroke <= 0) { swim.stroke = 0.9 + Math.random() * 0.2; C.sfx(gm, 'splash', swim.u, 0, swim.lane, { vol: 0.08 }); }
      const atEnd = swim.d > 0 ? swim.u >= bb - 0.7 : swim.u <= ba + 0.7;
      if (atEnd) {
        swim.done++; if (ticks[swim.done - 1]) ticks[swim.done - 1].hide(false);
        swim.d = -swim.d; pl0().yaw = C.L.pyaw(C.A(swim.d > 0 ? Math.PI / 2 : -Math.PI / 2));
        C.sfx(gm, 'splash', swim.u, 0, swim.lane, { vol: 0.2 });
        if (swim.done === 1) subtitle(gm, (C.uSpin ? pick(lot.seed, 23, SWIM_ROUND) : pick(lot.seed, 23, SWIM_AXIS)).replace('{pct}', Math.round(C.pct)), 8);
        else if (swim.done === 2 && C.uSpin) { found(gm, 'squall-heavy-length'); subtitle(gm, 'Two lengths: one heavy, one light. ' + keeper + ' chalks two strokes by the slate.', 6); }
        else subtitle(gm, 'Length ' + swim.done + (swim.n < 99 ? ' of ' + swim.n : '') + '.', 3);
        if (swim.done >= swim.n) getOut(gm);
      }
    }
    if (rise) {
      rise.t += dt; const k = Math.min(1, rise.t / 5), e = k * k * (3 - 2 * k);
      rise.seat.eye = 0.55 + (1.12 - 0.55) * e;
      if (k >= 1) { const ri = rise; rise = null; const pl = pl0(); pl.stand(); const c = C.xz(ri.u, ri.q); if (pl.place) pl.place(s.frame, c[0], 0, c[1], pl.yaw, 0); if (ri.then) ri.then(); }
    }
    if (flo && !C.seated(gm, fkey) && !rise) { flo = null; if (gm.audio && gm.audio.duck) gm.audio.duck(0, 1.5); }
  });
  s.onDispose && s.onDispose(() => { const pl = pl0(); if (pl && pl.seat && typeof pl.seat.lot === 'string' && pl.seat.lot.indexOf(lot.id + ':') === 0) pl.stand(); if (flo && game.audio && game.audio.duck) game.audio.duck(0, 0.5); });
  C.interact({ u: ba + 0.6, q: q0 - 0.55, y: 0.9, radius: 1.7, prompt: 'Swim some lengths', enabled: () => !swim && !rise && !flo, onUse: startSwim });
  s.interact({ radius: 1.4, priority: 0.9, prompt: 'Get out', wide: true, enabled: () => !!swim,
    pos: () => { const pl = pl0(); if (!swim || !pl.seat) return null; return [pl.seat.x + Math.sin(pl.yaw) * 0.8, 0.1, pl.seat.z - Math.cos(pl.yaw) * 0.8]; }, onUse: (gm) => getOut(gm) });
  // ---- floating, ears under
  const fu = (fa + fb) / 2, fq = (q0 + q1) / 2;
  C.interact({ u: fa + 1.2, q: q1 + 0.6, y: 0.9, radius: 1.8, prompt: 'Float, ears under', enabled: () => !swim && !rise && !flo, onUse: async (gm) => {
    if (!open) { await say(gm, info.hall, [pick(lot.seed, 24, SHUT_BATH)]); return; }
    const v = await choose(gm, keeper, 'Ears under. For how long?', [{ label: 'A while', value: 1, sub: 'until you lift your ears' }, { label: 'Let an hour go by', value: 2 }, { label: 'Not now', value: 0 }]);
    if (!v) return;
    seatAt(fu, bath.water - 0.05, fq, Math.PI / 2, 0.1, fkey); pl0().pitch = 1.2;
    flo = { t: 0 };
    if (gm.audio && gm.audio.duck) gm.audio.duck(0.85, 2.5);
    C.sfx(gm, 'water-lap', fu, 0, fq, { vol: 0.2 });
    subtitle(gm, pick(Date.now() & 0xffff, 25, FLOAT), 9);
    custom(gm, 'Ears under');
    if (v === 2 && gm.clock) { const h = gm.clock.hours, to = Math.min(21.9, h + 1); if (to > h + 0.1) { gm.clock.skipTo(to); note(gm, 'An hour goes by, ears under.'); } }
  } });
  s.interact({ radius: 1.4, priority: 0.9, prompt: 'Lift your ears', wide: true, enabled: (gm) => !!flo && C.seated(gm, fkey),
    pos: () => { const pl = pl0(); if (!flo || !pl.seat) return null; return [pl.seat.x, 0.3, pl.seat.z]; },
    onUse: (gm) => { flo = null; if (gm.audio && gm.audio.duck) gm.audio.duck(0, 2); standSlow(gm, fu, q1 + 0.6, Math.PI, () => persist(gm)); } });
  // ---- reading, talking, robes, broth
  C.interact({ u: C.slateU, q: D - 0.8, y: 1.6, radius: 1.4, prompt: 'Read the lengths slate', onUse: async (gm) => {
    const t = C.top[0]; await say(gm, info.hall, [pick(lot.seed, 26, LENGTHS_READ).replace('{name}', t[0]).replace('{age}', t[1]).replace('{n}', t[2]).replace('{total}', C.total.toLocaleString('en-GB')), (gm.flags.sq_lengths ? 'Your own: ' + gm.flags.sq_lengths + '. Nobody has chalked them, but the keeper saw.' : 'Nobody has chalked you yet.')]);
  } });
  C.interact({ u: ba + 1.0, q: D - 0.8, y: 1.9, radius: 1.2, prompt: 'Read the plate', onUse: async (gm) => {
    await say(gm, info.hall, [(C.uSpin ? pick(lot.seed, 27, PLATE_ROUND_READ) : pick(lot.seed, 27, PLATE_AXIS_READ)).replace('{pct}', Math.round(C.pct))]);
    if (C.uSpin) found(gm, 'squall-light-one-back');
  } });
  C.interact({ u: fa - 0.4, q: q1 + 0.8, y: 1.5, radius: 1.1, priority: -0.1, prompt: 'Read the float card', onUse: async (gm) => { await say(gm, info.hall, [FLOAT_CARD]); } });
  C.interact({ u: C.keeperAt[0], q: C.keeperAt[1] - 0.6, y: 1.4, radius: 1.8, prompt: 'Talk to ' + keeper, onUse: async (gm) => {
    const been = gm.flags.sq_lengths || 0, first = !gm.flags['sqkeep:' + info.key];
    const lines = first ? ['Have you been in yet?', pick(lot.seed, 28, KEEPER), pick(lot.seed, 29, KEEPER_MORE)] : [been ? pick(Date.now() & 0xff, 30, KEEPER) : 'Have you been in yet? The water will not wait. Well. It will, actually.', pick(Date.now() & 0xff, 31, KEEPER_MORE)];
    await say(gm, keeper, lines); gm.flags['sqkeep:' + info.key] = true; custom(gm, 'Have you been in yet?'); persist(gm);
  } });
  C.interact({ u: C.robeAt[0], q: C.robeAt[1], y: 1.2, radius: 1.8, prompt: 'Take a robe and a towel', onUse: async (gm) => {
    if (gm.flags['sqrobe:' + info.key]) { await say(gm, info.hall, ['You have a robe already. It is the fog-grey one, mended at the cuff.']); return; }
    const chit = gm.inv && gm.inv.has && gm.inv.has('towel-chit');
    if (!chit) { await say(gm, info.hall, [ROBES_PAY]); if (gm.wallet && !gm.wallet.spend(0.3, 'A robe and a towel')) return; }
    gm.flags['sqrobe:' + info.key] = true; C.sfx(gm, 'brush', C.robeAt[0], 1.2, C.robeAt[1], { vol: 0.4 });
    await say(gm, info.hall, [chit ? pick(Date.now() & 0xff, 32, ROBES.slice(0, 2)) : pick(Date.now() & 0xff, 32, ROBES.slice(2))]); persist(gm);
  } });
  C.interact({ u: C.brothAt[0], q: C.brothAt[1], y: 1.1, radius: 1.5, prompt: 'Take a cup of broth', onUse: async (gm) => {
    if (open && !gm.flags['sqrobe:' + info.key] && Math.random() < 0.5) { await say(gm, keeper, ['Robe on before the broth, please.']); return; }
    C.sfx(gm, 'ladle', C.brothAt[0], 1.0, C.brothAt[1], { vol: 0.4 }); await say(gm, info.hall, [pick(Date.now() & 0xff, 33, BROTH)]); C.sfx(gm, 'sip', C.brothAt[0], 1.2, C.brothAt[1], { vol: 0.3 });
  } });
}

async function choose(gm, who, prompt, options) { if (!gm.ui || !gm.ui.choose) return null; gm.busy = (gm.busy || 0) + 1; try { return await gm.ui.choose(who, prompt, options); } finally { gm.busy--; } }
