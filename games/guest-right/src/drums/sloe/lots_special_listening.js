// special.listening: the listening room (content/drums/sloe.md, section 5). About 24 by 20 m. A felt-lined lock at the
// door; inside, about 5 lux from a single low lamp, five rows of benches facing a bare plastered wall with a grille
// low in it onto the lift core's shaft, and a slab of floor on springs where you may lie down. The listener's desk and
// faults book by the door. Sit and listen, and the room gives you the drum one thing at a time: the whole of it, the
// pumps, the water in the pipe, a cab in the core (its light slides past behind the grille), a breath.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { SL, pick, someone, firstOf, regionOf, lookNow, within, hourOf, found, tally, bump, sfx, mover, shell, windows, roomBed } from './lots_special_kit.js';
import { ROOM_SUBS, STEPS, DONE, CARD, CARD_PENCIL, faultLines, SLAB, LISTENER, NIGHT_DESK } from './lots_special_listening_words.js';

const H = 3.2, STEP = 6.5;

registerLot('special.listening', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'listening ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = reg === 'hushed' ? 'hushed' : 'woodtable', hushed = rg === 'hushed';
    const look = lookNow(seed + info.style);
    const staffed = (gm) => hushed || within(hourOf(gm), 8, 21.5);
    const h0 = hourOf(game), staffed0 = staffed(game);
    // the plan: the door, and which wall is the bare one (the back, or either side)
    const pd = W * [0.32, 0.68, 0.5][seed % 3], dW = 1.6, gw = (seed >>> 2) % 3, lq = 2.4;
    const uLo = gw === 0 ? 0.6 : lq + 1.2, uHi = gw === 0 ? W - 0.6 : D - 0.6, uc = (uLo + uHi) / 2;
    const vMax = gw === 0 ? D - lq - 1.4 : W - 0.8;
    // wall-relative (u along the bare wall, v out from it) to the lot's (p, q)
    const P = (u, v) => (gw === 0 ? [u, D - v] : gw === 1 ? [W - v, u] : [v, u]);
    const face = gw === 0 ? 0 : gw === 1 ? Math.PI / 2 : -Math.PI / 2;          // a bench facing the bare wall
    const boxUV = (u0, y0, v0, u1, y1, v1, o) => { const a = P(u0, v0), b = P(u1, v1); L.box(Math.min(a[0], b[0]), y0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y1, Math.max(a[1], b[1]), o); };
    const solidUV = (u0, y0, v0, u1, y1, v1) => { const a = P(u0, v0), b = P(u1, v1); L.solid(Math.min(a[0], b[0]), y0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y1, Math.max(a[1], b[1])); };
    const listener = someone(r);
    const felt = hushed ? [SL.yew, '#3a4640', SL.slate] : [SL.bark, '#5a4a3e', SL.bloom];

    // ---------------- the shell: felt on every wall but the bare one ----------------
    T0.lap('shell');
    const wins = [];             // no windows: the room is kept dark on purpose
    const sh = await shell(L, lot, { H, floor: ['felt', hushed ? '#3a403c' : '#4a3e36'], ceil: ['felt', '#2a2e2c'], wall: '#6a6e66', wallMat: 'felt', dado: null, skirt: SL.night,
      door: [pd - dW / 2, dW, 2.3], wins, fin: Object.assign({}, look.fin), frame: look.pal.frame, doorTint: SL.night, inner: '#3a3e3a',
      fascia: { kind: 'fascia', text: 'LISTENING ROOM', sub: (info.name || '') + ' · ' + pick(seed, 1, ROOM_SUBS[rg]), palette: look.pal.sign }, fasciaW: 3.6, glow: 0.5 }, T);
    const clip = sh.clip;
    // the bare wall: plaster, set 0.5 m in from the lot's own wall so the shaft can run behind the grille
    const gW = 1.8, gY0 = 0.14, gY1 = 0.74;
    const wo = { tint: '#d8d2c2', mat: 'plaster', skirt: '#c8c0ae' };
    if (gw === 0) L.wallP(D - 0.5, 0.2, W - 0.2, 0, H, Object.assign({}, wo, { openings: [{ at: uc - gW / 2 - 0.2, w: gW, h: gY1 - gY0, sill: gY0 }] }));
    else L.wallQ(gw === 1 ? W - 0.5 : 0.5, 0.3, D - 0.2, 0, H, Object.assign({}, wo, { openings: [{ at: uc - gW / 2 - 0.3, w: gW, h: gY1 - gY0, sill: gY0 }] }));
    // the grille's slats, and the dark shaft behind it
    s.structure(() => {
      g.mat('grille', '#6a6a62', { rough: -0.2 });
      for (let k = 0; k <= 12; k++) { const u = uc - gW / 2 + k * gW / 12; boxUV(u - 0.012, gY0, 0.47, u + 0.012, gY1, 0.53); }
      boxUV(uc - gW / 2 - 0.05, gY0 - 0.05, 0.44, uc + gW / 2 + 0.05, gY0, 0.56); boxUV(uc - gW / 2 - 0.05, gY1, 0.44, uc + gW / 2 + 0.05, gY1 + 0.05, 0.56);
      g.mat('plain', '#0c0e0e'); boxUV(uc - gW / 2 - 0.2, 0, 0.02, uc + gW / 2 + 0.2, H, 0.06, { faces: gw === 0 ? 'q' : gw === 1 ? 'p' : 'P' });
    });
    // a cab's light that runs up the shaft behind the grille
    const cab = mover(L, [...(() => { const a = P(uc, 0.25); return [a[0], -1.2, a[1]]; })()], (Hh) => {
      const a = P(uc - 0.7, 0.12), b = P(uc + 0.7, 0.38);
      Hh.G.mat('diffuser', '#ffe2b0', { emissive: 4, lamp: true });
      Hh.box(Math.min(a[0], b[0]), -1.6, Math.min(a[1], b[1]), Math.max(a[0], b[0]), -0.8, Math.max(a[1], b[1]));
    }, { radius: 1.5 });
    if (cab) cab.hide(true);
    await T();
    T0.lap('walls');

    // ---------------- the lock at the door: felt both sides, a heavy curtain at the inner end ----------------
    s.structure(() => {
      g.mat('felt', felt[0]);
      L.box(pd - 1.5, 0, 0.34, pd - 1.38, H - 0.4, lq + 0.1); L.box(pd + 1.38, 0, 0.34, pd + 1.5, H - 0.4, lq + 0.1);
      L.box(pd - 1.5, H - 0.4, 0.34, pd + 1.5, H - 0.3, lq + 0.1);
      L.box(pd - 1.5, 2.3, lq, pd + 1.5, H - 0.4, lq + 0.1);
      g.mat('felt', felt[2]);
      L.sheet([pd - 1.38, 2.3, lq + 0.04], [pd - 0.25, 2.3, lq + 0.04], [pd - 0.3, 0.02, lq + 0.06], [pd - 1.38, 0.02, lq + 0.06], { nu: 4, nv: 1, ripple: 0.04 });
      L.sheet([pd + 0.45, 2.3, lq + 0.04], [pd + 1.38, 2.3, lq + 0.04], [pd + 1.38, 0.02, lq + 0.06], [pd + 0.5, 0.02, lq + 0.06], { nu: 4, nv: 1, ripple: 0.04 });
    });
    L.solid(pd - 1.5, 0, 0.34, pd - 1.38, H, lq + 0.1); L.solid(pd + 1.38, 0, 0.34, pd + 1.5, H, lq + 0.1);
    // the listener's desk by the lock, the faults book open on it, the card of sounds propped up
    const dsk = pd + (pd < W / 2 ? 2.6 : -2.6);
    s.furniture(() => {
      g.mat('wood', SL.bark); L.box(dsk - 0.7, 0.7, lq + 0.4, dsk + 0.7, 0.75, lq + 1.1, { bevel: 0.01 }); L.box(dsk - 0.66, 0, lq + 0.45, dsk - 0.6, 0.7, lq + 1.05); L.box(dsk + 0.6, 0, lq + 0.45, dsk + 0.66, 0.7, lq + 1.05);
      g.mat('plain', '#e6dcc0'); L.box(dsk - 0.3, 0.75, lq + 0.6, dsk + 0.1, 0.77, lq + 0.9); g.mat('plain', '#5a2a24'); L.box(dsk - 0.31, 0.745, lq + 0.59, dsk + 0.11, 0.752, lq + 0.91);
      g.mat('plain', '#ece6d6'); L.quad([dsk + 0.25, 0.75, lq + 0.55], [dsk + 0.55, 0.75, lq + 0.55], [dsk + 0.55, 0.95, lq + 0.62], [dsk + 0.25, 0.95, lq + 0.62], { double: true });
      g.mat('wood', '#6a4a32'); for (let k = 0; k < 3; k++) L.box(dsk - 0.7, 0.2 + k * 0.42, 0.4, dsk + 0.7, 0.23 + k * 0.42, 0.7);
      for (let k = 0; k < 3; k++) for (let i = 0; i < 14; i++) { g.mat('plain', ['#3a2a24', '#2e3a34', '#4a3a2a'][(i + k) % 3]); L.box(dsk - 0.66 + i * 0.095, 0.23 + k * 0.42, 0.42, dsk - 0.58 + i * 0.095, 0.5 + k * 0.42, 0.66); }
    });
    L.solid(dsk - 0.7, 0, lq + 0.4, dsk + 0.7, 0.78, lq + 1.1); L.solid(dsk - 0.72, 0, 0.38, dsk + 0.72, 1.3, 0.72);
    L.prop('stool', dsk, 0, lq + 1.5, Math.PI, { wood: SL.bark }, { noSpots: true });
    await T();
    T0.lap('lock');
    // ---------------- the slab on springs at the front, the five rows of benches facing the bare wall ----------------
    s.furniture(() => {
      g.mat('cast', '#2a2c2a'); boxUV(uc - 1.6, 0, 0.9, uc + 1.6, 0.03, 3.0);
      g.mat('brushed', '#8a8a82', { rough: -0.2 });
      for (let k = 0; k < 6; k++) for (const v of [1.0, 2.9]) { const a = P(uc - 1.45 + k * 0.58, v); L.tube([[a[0], 0.03, a[1]], [a[0], 0.09, a[1]]], 0.03, { segs: 6 }); }
      g.mat('concrete', '#8e8e86'); boxUV(uc - 1.55, 0.09, 0.95, uc + 1.55, 0.13, 2.95, { bevel: 0.01 });
      g.mat('felt', felt[1]); boxUV(uc - 1.45, 0.13, 1.05, uc + 1.45, 0.15, 2.85);
    });
    const bw = Math.max(1.6, Math.min(3.0, (uHi - uLo - 1.4) / 2 - 0.3)), rowsV = [3.8, 5.0, 6.2, 7.4, 8.6].filter((v) => v < vMax), seats = [];
    for (let k = 0; k < rowsV.length; k++) for (const sg of [-1, 1]) {
      const u = uc + sg * (bw / 2 + 0.55), a = P(u, rowsV[k]);
      L.prop('bench', a[0], 0, a[1], face, { w: bw, back: true, wood: hushed ? '#5a4a3a' : SL.bark, metal: SL.night }, { noSpots: true });
      const n = Math.max(1, Math.floor(bw / 0.6));
      for (let i = 0; i < n; i++) seats.push(P(u - bw / 2 + (i + 0.5) * bw / n, rowsV[k]));
    }
    await T();
    T0.lap('benches');

    // ---------------- light: one low lamp at the desk, a thread in the lock, the shaft's faint glow ----------------
    L.lamp('bulb', dsk - 0.5, 0.95, lq + 0.75, { clip, power: staffed0 ? 0.55 : 0.3, K: 2700, range: 6 });
    { const a = P(uc, 1.2); L.lamp('bulb', a[0], 0.25, a[1], { clip, power: 0.4, K: 2600, range: 7 }); }
    L.lamp('globe', pd, H - 0.4, lq / 2 + 0.2, { drop: 0.15, K: 2700, power: 0.18, clip, r: 0.09 });
    s.structure(() => { g.mat('diffuser', '#8a90a0', { emissive: 1.2, lamp: true }); boxUV(uc - gW / 2, gY0 + 0.02, 0.1, uc + gW / 2, gY1 - 0.02, 0.12); });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#6a6e78', ground: '#3a3a36', power: 0.2 });
    await T();
    T0.lap('light');

    // ---------------- people: a listener at the desk; five to twenty with their eyes shut ----------------
    const night = !within(h0, 7, 22);
    const nSit = hushed ? (night ? 5 : 12) + (seed % 9) : (night ? 0 : 5 + (seed % 4));
    for (let i = seats.length - 1; i > 0; i--) { const j = r.i(0, i); const t2 = seats[i]; seats[i] = seats[j]; seats[j] = t2; }
    for (let i = 0; i < Math.min(nSit, seats.length); i++) L.spot('sit', seats[i][0], 0.46, seats[i][1], face, { tags: ['listening', i === 0 && !hushed ? 'child' : 'listen', 'quiet'] });
    if (staffed0) L.spot('work', dsk, 0, lq + 1.5, Math.PI, { tags: ['listening', 'listen'] });
    if (hushed && (seed & 4)) { const a = P(uc, 1.9); L.spot('sleep', a[0], 0.15, a[1], face + Math.PI / 2, { tags: ['listening', 'listen'] }); }
    { const a = P(uc, 4.4), b = P(uc, rowsV[rowsV.length - 1] + 0.6); L.path([[pd, -0.7], [pd, lq + 0.6], b, a], { width: 1.0 }); }
    await T();

    // ---------------- the listening: one thing at a time, each about six seconds ----------------
    let t = 0, seq = null;
    s.every((dt, gm) => {
      t += dt;
      if (!seq) return;
      const u = t - seq.t0, k = Math.floor(u / STEP);
      if (k !== seq.k) {
        seq.k = k;
        if (k < STEPS.length) {
          toast(gm, pick(seed + seq.n, 40 + k, STEPS[k].lines));
          if (STEPS[k].key === 'cab') { seq.cab = t; sfx(L, gm, 'whoosh', ...P(uc, 0.3).slice(0, 1), 0.4, P(uc, 0.3)[1], { vol: 0.25 }); }
        } else { toast(gm, pick(seed + seq.n, 46, DONE)); seq = null; if (cab) cab.hide(true); return; }
      }
      if (cab && seq.cab >= 0) {
        const c = (t - seq.cab) / 3.2, a = P(uc, 0.25);
        if (c > 1) { cab.hide(true); seq.cab = -1; } else { cab.hide(false); cab.to(a[0], -1.2 + c * (H + 2.6), a[1]); }
      }
    });
    const bed = (add) => ({ bed: 'quiet', fade: 2.0, sound: { own: true, crowd: 0, bright: -1, level: 0.6, add } });
    roomBed(s, game, lot, info, {
      room: bed([{ kind: 'machine', machine: 'fan', level: 0.22 }, { kind: 'machine', machine: 'pump', level: 0.18, lp: 300 }]),
      all: bed([{ kind: 'machine', machine: 'fan', level: 0.5 }, { kind: 'machine', machine: 'pump', level: 0.45, lp: 400 }, { kind: 'water', water: 'drip', level: 0.25 }]),
      pumps: bed([{ kind: 'machine', machine: 'pump', level: 0.9, lp: 300 }]),
      water: bed([{ kind: 'water', water: 'stream', level: 0.3 }]),
      cab: bed([{ kind: 'air', level: 0.25 }]),
      breath: bed([{ kind: 'air', level: 0.2 }, { kind: 'hum', level: 0.05 }]),
    }, () => (seq && seq.k >= 0 && seq.k < STEPS.length ? STEPS[seq.k].key : 'room'));

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    { const a = P(uc, (rowsV[0] + rowsV[1]) / 2 || 4.4); act(a[0], 0.9, a[1], 2.6, () => (seq ? 'Keep listening' : 'Sit and listen'), (gm) => { if (seq) return; seq = { t0: t, k: -1, cab: -1, n: bump(gm, 'sloe.listen.sat') }; }); }
    act(dsk - 0.1, 0.9, lq + 0.75, 1.3, 'Read the faults book', (gm) => { found(gm, 'sloe-listeners'); sfx(L, gm, 'paper', dsk - 0.1, 0.8, lq + 0.75, { vol: 0.2 }); return tell(gm, 'The faults book', faultLines(seed, bump(gm, 'sloe.listen.book'))); });
    act(dsk + 0.4, 0.95, lq + 0.6, 1.0, 'Read the card of sounds', (gm) => toast(gm, CARD + ' ' + pick(seed + tally(gm, 'sloe.listen.sat'), 47, CARD_PENCIL)));
    { const a = P(uc, 1.9); act(a[0], 0.4, a[1], 1.6, 'Lie on the slab', (gm) => toast(gm, pick(seed + Math.floor(t / 13), 48, SLAB))); }
    act(dsk, 1.2, lq + 1.6, 1.3, () => (staffed(game) ? 'Whisper to the listener' : 'Look at the desk'), (gm) => {
      if (!staffed(gm)) return toast(gm, pick(seed + Math.floor(t / 30), 49, NIGHT_DESK));
      return tell(gm, firstOf(listener), [pick(seed + Math.floor(t / 25), 50, LISTENER[rg])]);
    });

    s.zoneBox({ id: lot.id, place: 'sloe-listening', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: 'Listening room', sub: (info.name || '') + ' · listening room · ' + (hushed ? 'the listeners' : 'listening hour'), ambience: 'quiet', reverb: 'felt', cell: info.key, headroom: H - 0.3 });
    void mixHex; void shadeHex;
  } finally { T0.done(); }
});

export const place = { id: 'sloe-lots-special-listening', name: 'Sloe: the listening room', order: 2, always: true, build() {} };
