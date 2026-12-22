// The stock of extra bed layers a drum or a region may add (PROFILE.sound ... add: [...]). Each is one function of
// (I, L): I the bed's instance (loops.js Inst), L the layer's spec. Every layer takes
//   level (multiplies its own designed level), pitch (multiplies its pitches), rate (multiplies how often or how fast),
//   lp, hp (Hz, filters on the whole layer), pan (-1..1, fixes it in one place)
// and its own fields below. The list, with what each sounds like, is in src/drums/README.md, section "Sound".
// Moving air is allowed where a drum's design says so; there is still no weather and there are no wild animals.

import { clamp, pick, rrange, mtof, samples, white, pink, brown, lowpass, highpass, bandpass, dcBlock, normalize, fade, loopify, TAU } from './dsp.js';
import { Inst, murmur, kids, waterLap, fountain, tide, air, humLamp, scatter, walker, farMusic, lapBuf, creakBuf, dripBuf, distGain, distLp } from './loops.js';

const LOW_SR = 24000;
const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);

// ------------------------------------------------------------ buffers

// a seamless noise loop: kind white | pink | brown, shaped by shape(b, sr, r)
export function nbuf(eng, key, secs, kind, shape, full) {
  return eng.buffer('lay:' + key, 1, (sr, r) => {
    const s = full ? sr : LOW_SR, n = samples(s, secs + 0.6);
    let b = kind === 'brown' ? brown(n, r) : kind === 'pink' ? pink(n, r) : white(n, r);
    if (shape) shape(b, s, r);
    b = loopify(dcBlock(b), s, 0.6);
    normalize(b, 0.9);
    return { sr: s, data: b };
  });
}

// a decaying sinusoid by rotation (no per-sample trig)
export function ring(b, sr, t0, f, amp, decay) {
  if (f >= sr * 0.45 || f <= 0) return;
  const s = Math.floor(t0 * sr), w = TAU * f / sr, k = Math.exp(-1 / (decay * sr));
  const c = Math.cos(w) * k, sn = Math.sin(w) * k;
  let x = amp, y = 0;
  const end = Math.min(b.length, s + Math.floor(decay * sr * 7));
  for (let i = s; i < end; i++) { b[i] += y; const nx = x * c - y * sn; y = x * sn + y * c; x = nx; }
}
export function burst(b, sr, t0, amp, r, f, q, decay, type) {
  const s = Math.floor(t0 * sr), n = Math.min(b.length - s, Math.floor(decay * sr * 7));
  if (n <= 0) return;
  const nb = white(n, r);
  if (type === 'lowpass') lowpass(nb, sr, f, q); else bandpass(nb, sr, f, q);
  const k = Math.exp(-1 / (decay * sr)); let g = amp;
  for (let i = 0; i < n; i++) { b[s + i] += nb[i] * g; g *= k; }
}

// A tower bell, struck: the hum an octave down, the strike note, a minor third, a fifth, the nominal and its overtones.
// Hung bells beat a little where their partials pair up. muffle (0..1): felt on the clapper, a duller, shorter stroke.
export function towerBell(sr, r, m, muffle) {
  const mu = muffle || 0, f = mtof(m), ds = Math.sqrt(clamp(440 / f, 0.4, 2.5)) * (1 - 0.55 * mu);
  const b = new Float32Array(samples(sr, 5.5 * ds + 0.3));
  const P = [[0.5, 0.55, 4.5], [1, 0.8, 2.6], [1.183, 0.5, 2.2], [1.506, 0.28, 1.6], [2, 0.6, 1.4], [2.66, 0.22, 0.9], [3.01, 0.18, 0.7], [4.17, 0.09, 0.45], [5.43, 0.05, 0.3]];
  for (const [ratio, a0, d] of P) {
    const a = a0 * (mu ? Math.pow(1 - 0.8 * mu, Math.max(0, ratio - 1)) : 1);
    ring(b, sr, 0, f * ratio, a, d * ds); ring(b, sr, 0, f * ratio * 1.0016 + 0.4, a * 0.35, d * ds * 0.8);
  }
  burst(b, sr, 0, 0.12 * (1 - 0.7 * mu), r, Math.min(f * 5, 9000) * (1 - 0.6 * mu), 1.2, 0.006);
  dcBlock(b); fade(b, sr, 0.0005, 0.05);
  return normalize(b, 1);
}
function bellBuf(eng, m) { return eng.buffer('lay:tbell:' + m, 1, (sr, r) => ({ sr: 32000, data: towerBell(32000, r, m) })); }

// a wooden clack (a loom's beater, a shuttle box)
function clack(sr, r) {
  const b = new Float32Array(samples(sr, 0.25));
  const f = rrange(r, 700, 950);
  ring(b, sr, 0, f, 0.6, 0.03); ring(b, sr, 0, f * 2.3, 0.35, 0.02); ring(b, sr, 0, f * 3.9, 0.2, 0.012);
  burst(b, sr, 0, 0.5, r, 2400, 1, 0.004);
  dcBlock(b); fade(b, sr, 0.0003, 0.02);
  return normalize(b, 1);
}
export function clackBuf(eng) { return eng.buffer('lay:clack', 4, (sr, r) => ({ sr: LOW_SR, data: clack(LOW_SR, r) })); }

// a heavy press coming down: a low thud with a ring of iron in it
function thud(sr, r) {
  const b = new Float32Array(samples(sr, 1.4));
  let ph = 0, g = 1;
  const kg = Math.exp(-1 / (0.05 * sr)), kd = Math.exp(-1 / (0.22 * sr));
  let e = 1;
  for (let i = 0; i < b.length; i++) { ph += TAU * (34 + 40 * e) / sr; b[i] += Math.sin(ph) * g; e *= kg; g *= kd; }
  ring(b, sr, 0, rrange(r, 280, 330), 0.12, 0.5); ring(b, sr, 0, rrange(r, 610, 690), 0.06, 0.3);
  burst(b, sr, 0, 0.5, r, 700, 0.7, 0.03, 'lowpass');
  dcBlock(b); fade(b, sr, 0.001, 0.05);
  return normalize(b, 1);
}
export function thudBuf(eng) { return eng.buffer('lay:thud', 3, (sr, r) => ({ sr: LOW_SR, data: thud(LOW_SR, r) })); }

// steam let out of a valve
function hiss(sr, r) {
  const n = samples(sr, 0.9), b = white(n, r);
  bandpass(b, sr, rrange(r, 3000, 4500), 0.7);
  for (let i = 0; i < n; i++) { const x = i / n; b[i] *= Math.min(1, x * 30) * Math.pow(1 - x, 1.6); }
  return normalize(b, 1);
}
export function hissBuf(eng) { return eng.buffer('lay:hiss', 3, (sr, r) => ({ sr: LOW_SR, data: hiss(LOW_SR, r) })); }

// rain-like irrigation: a hiss full of small droplets
function rainRender(sr, r) {
  const secs = 7.3, n = samples(sr, secs), b = white(n, r);
  highpass(b, sr, 2200, 0.6); lowpass(b, sr, 9000, 0.5);
  for (let i = 0; i < n; i++) b[i] *= 0.25;
  const drops = new Float32Array(n);
  for (let k = 0; k < secs * 160; k++) {
    const i0 = Math.floor(r() * (n - 400)), f = rrange(r, 1800, 5200), a = Math.pow(r(), 2) * 0.6, d = rrange(r, 0.002, 0.006);
    const w = TAU * f / sr, kd = Math.exp(-1 / (d * sr));
    let g = a; for (let j = 0; j < 300; j++) { drops[i0 + j] += Math.sin(w * j) * g; g *= kd; }
  }
  for (let i = 0; i < n; i++) b[i] += drops[i];
  return normalize(loopify(dcBlock(b), sr, 0.3), 0.9);
}

// ------------------------------------------------------------ the layer's own gain and filters

function head(I, L, base, lp, hp) {
  const level = base * num(L.level, 1);
  let dest = I.out;
  const lpf = num(L.lp, lp || 0), hpf = num(L.hp, hp || 0);
  if (typeof L.pan === 'number') dest = I.pan(L.pan, dest);
  if (hpf > 20) dest = I.filter('highpass', hpf, 0.6, dest);
  if (lpf > 0 && lpf < 18000) dest = I.filter('lowpass', lpf, 0.6, dest);
  return I.gain(level, dest);
}

// ------------------------------------------------------------ moving air

// character: draught (low and steady down a corridor), breeze (a soft hiss rising and falling along a long hall),
// gust (open air that comes in pushes), whistle (air across an edge or a grille: a thin wandering tone),
// roar (a great steady rush, as in a flying hall's fans)
function windLayer(I, L) {
  const eng = I.eng, rnd = eng.rnd, p = num(L.pitch, 1), k = num(L.rate, 1);
  const ch = L.character || 'draught';
  if (ch === 'breeze') {
    const g = I.out;
    const sw = I.gain(0.05, g);
    I.loopBuf(nbuf(eng, 'breeze', 11.7, 'pink', (b, s) => { highpass(b, s, 900); lowpass(b, s, 6500); }), I.filter('bandpass', 2600 * p, 0.35, sw), 1);
    I.drift(sw.gain, 0.012, 0.07, 3 / k, 9 / k, 2.2 / k);
    return;
  }
  if (ch === 'roar') {
    const g = I.out;
    const a = I.gain(0.2, g), b2 = I.gain(0.22, g);
    I.loopBuf(nbuf(eng, 'roar-hi', 9.3, 'pink', (b, s) => { lowpass(b, s, 2400); highpass(b, s, 120); }), I.filter('lowpass', 1600 * p, 0.5, a), 1);
    I.loopBuf(nbuf(eng, 'roar-lo', 12.1, 'brown', (b, s) => { lowpass(b, s, 400); highpass(b, s, 30); }), b2, 1);
    I.drift(a.gain, 0.16, 0.24, 2 / k, 6 / k, 1.5 / k);
    I.drift(b2.gain, 0.18, 0.26, 3 / k, 8 / k, 2 / k);
    return;
  }
  if (ch === 'whistle') {
    const g = I.out;
    const src = nbuf(eng, 'whistle', 8.9, 'pink', null);
    const mk = (f, lvl) => {
      const wg = I.gain(0, g), bp = I.filter('bandpass', f, 28, wg);
      I.loopBuf(src, bp, 1);
      I.drift(bp.frequency, f * 0.94, f * 1.06, 1 / k, 3 / k, 0.7 / k);
      I.drift(wg.gain, 0, lvl, 2 / k, 6 / k, 1.6 / k);
    };
    mk(880 * p, 1.6); mk(1320 * p * (1 + (rnd() - 0.5) * 0.04), 0.9);
    const base = I.gain(0.02, g);
    I.loopBuf(nbuf(eng, 'breeze', 11.7, 'pink', (b, s) => { highpass(b, s, 900); lowpass(b, s, 6500); }), base, 1);
    return;
  }
  if (ch === 'gust') {
    const g = I.out;
    const wg = I.gain(0.05, g), bp = I.filter('bandpass', 380 * p, 0.6, wg);
    const src = I.loopBuf(nbuf(eng, 'gust', 10.3, 'white', null, true), bp, 1);
    const hg = I.gain(0.006, g);
    I.loopBuf(nbuf(eng, 'breeze', 11.7, 'pink', (b, s) => { highpass(b, s, 900); lowpass(b, s, 6500); }), I.filter('highpass', 3000, 0.5, hg), 1.01);
    I.drift(src.playbackRate, 0.96, 1.04, 1, 3, 0.8);
    // a push of air: up over a second or two, then away
    I.every(0.13 * k, (t) => {
      const peak = rrange(rnd, 0.14, 0.34), up = rrange(rnd, 0.6, 1.8), hold = rrange(rnd, 0.3, 1.5), down = rrange(rnd, 1.5, 4);
      for (const [prm, a, z] of [[wg.gain, peak, 0.05], [bp.frequency, (700 + 900 * rnd()) * p, 380 * p], [hg.gain, peak * 0.12, 0.006]]) {
        prm.setTargetAtTime(a, t, up / 3);
        prm.setTargetAtTime(z, t + up + hold, down / 3);
      }
    }, 0.5);
    // buffeting inside a push
    I.every(3 * k, (t) => { wg.gain.setTargetAtTime(wg.gain.value * (0.7 + 0.5 * rnd()), t, 0.05 + 0.1 * rnd()); });
    return;
  }
  // draught
  const g = I.out;
  const dg = I.gain(0.16, g), lp = I.filter('lowpass', 240 * p, 0.7, dg);
  I.loopBuf(nbuf(eng, 'draught', 13.3, 'brown', (b, s) => { lowpass(b, s, 700); highpass(b, s, 30); }), lp, 1);
  I.drift(lp.frequency, 170 * p, 340 * p, 4 / k, 11 / k, 3 / k);
  I.drift(dg.gain, 0.12, 0.2, 4 / k, 10 / k, 3 / k);
  const sg = I.gain(0.015, g);
  I.loopBuf(nbuf(eng, 'breeze', 11.7, 'pink', (b, s) => { highpass(b, s, 900); lowpass(b, s, 6500); }), I.filter('bandpass', 1100 * p, 0.6, sg), 1);
  I.drift(sg.gain, 0.006, 0.022, 3 / k, 8 / k, 2 / k);
}

// ------------------------------------------------------------ bells

const RING8 = [72, 71, 69, 67, 65, 64, 62, 60];

// notes: midi, treble first. pattern: changes (plain hunt, the rows turning over), rounds (down the ring and again),
// toll (one bell, slowly; every: seconds), random (a stroke now and then), hours (the hour struck on the tenor, from
// the drum's clock), quarters (a chime at each quarter and the hour). row: seconds a row takes (Carillon: 3.12 for twelve).
// touch: rows in a touch before a rest (0: ring on); rest: seconds between touches.
function bellsLayer(I, L) {
  const eng = I.eng, rnd = eng.rnd, ctx = I.ctx;
  const notes = Array.isArray(L.notes) && L.notes.length ? L.notes : RING8;
  const n = notes.length, p = num(L.pitch, 1), k = num(L.rate, 1);
  const pattern = L.pattern || 'changes';
  const where = typeof L.pan === 'number' ? 0 : rrange(rnd, -0.5, 0.5);
  const strike = (t, i, v) => {
    const pan = clamp(where + (i / Math.max(1, n - 1) - 0.5) * 0.25, -1, 1);
    I.shot(bellBuf(eng, notes[i]), t, { gain: 0.5 * v * (0.85 + 0.3 * rnd()), pan, rate: p });
  };
  if (pattern === 'toll' || pattern === 'random') {
    const every = num(L.every, pattern === 'toll' ? 9 : 25) / k;
    const e = I.every(1 / every, (t) => strike(t, pattern === 'toll' ? 0 : Math.floor(rnd() * n), 1), pattern === 'toll' ? 0.3 : undefined);
    if (pattern === 'toll') e.reg = 0.04;
    return;
  }
  if (pattern === 'hours' || pattern === 'quarters') {
    let last = null;
    I.sub({ tick(now) {
      const w = eng.when ? eng.when() : null;
      if (!w || typeof w.hours !== 'number') return;
      const q = Math.floor(w.hours * 4);
      if (last === null) { last = q; return; }
      if (q === last) return;
      last = q;
      let t = now + 0.1;
      const quarter = ((q % 4) + 4) % 4;
      if (pattern === 'quarters') {
        const phrase = [0, 1, 2, Math.min(3, n - 1)].map((x) => Math.min(x, n - 1));
        const reps = quarter === 0 ? 4 : quarter;
        for (let r = 0; r < reps; r++) { for (let j = 0; j < 4; j++) { strike(t, phrase[(j + r) % 4], 0.8); t += 0.7 / k; } t += 0.7 / k; }
        t += 1.5;
      }
      if (quarter === 0) { const h = Math.floor(w.hours) % 12 || 12; for (let j = 0; j < h; j++) { strike(t, n - 1, 1); t += 2.4 / k; } }
    }, stop() {} });
    return;
  }
  // changes and rounds
  const row = num(L.row, n * 0.29) / k, gap = row / n;
  const touch = num(L.touch, pattern === 'changes' ? n * 6 : n * 3), rest = num(L.rest, 25);
  let order = []; for (let i = 0; i < n; i++) order.push(i);
  let rowN = 0, pos = 0, next = ctx.currentTime + 0.5 + rnd() * 2, swapOdd = false;
  I.sub({ tick(now, h) {
    let guard = 0;
    while (next < h && guard++ < 64) {
      if (next >= now - 0.05) strike(Math.max(next, now), order[pos], 0.9 + (pos === n - 1 ? 0.1 : 0));
      pos++;
      next += gap * (1 + (rnd() - 0.5) * 0.06);
      if (pos >= n) {
        pos = 0; rowN++;
        if (rowN % 2 === 0) next += gap;          // the handstroke gap
        if (pattern === 'changes' && rowN > 2) {
          for (let i = swapOdd ? 1 : 0; i + 1 < n; i += 2) { const x = order[i]; order[i] = order[i + 1]; order[i + 1] = x; }
          swapOdd = !swapOdd;
        }
        if (touch > 0 && rowN >= touch) {
          rowN = 0; swapOdd = false; order = []; for (let i = 0; i < n; i++) order.push(i);
          next += rest * (0.7 + 0.6 * rnd());
        }
      }
    }
  }, stop() {} });
}

// ------------------------------------------------------------ machinery

// machine: loom (a beater's clack and the shuttle, at rate x 2.6 picks a second; count > 1 is a shed of them),
// press (a ram coming down and steam let off), pump (a slow double stroke and the water it moves), wheel (a mill wheel:
// rumble, paddles, a creak each turn), fan (a hum and a rush of air), grind (stones or rollers turning grit)
function machineLayer(I, L) {
  const eng = I.eng, rnd = eng.rnd, p = num(L.pitch, 1), k = num(L.rate, 1), out = I.out;
  const m = L.machine || 'loom';
  if (m === 'loom') {
    const hum = I.gain(0.018, out); I.osc('soft', 48 * p, hum);
    const bg = I.gain(0.03, out); I.loopBuf(nbuf(eng, 'shed', 9.7, 'pink', (b, s) => { lowpass(b, s, 900); highpass(b, s, 80); }), bg, 1);
    let pick = 0;
    const e = I.every(2.6 * k, (t) => {
      I.shot(clackBuf(eng), t, { gain: 0.55, pan: 0.1, rate: p * (0.97 + 0.06 * rnd()) });
      I.sfx('whoosh', t + 0.12 / k, { gain: 0.25, pan: -0.2 + 0.4 * (pick % 2), rate: 1.7 * p, lp: 3000 });
      if (pick++ % 2 === 0) I.shot(thudBuf(eng), t + 0.05, { gain: 0.12, rate: 2.4 * p });
    }, 0.2);
    e.reg = 0.04;
    const count = num(L.count, 1);
    if (count > 1) {
      const far = I.gain(1, I.filter('lowpass', 1500, 0.5, out));
      I.every(2.6 * k * Math.min(12, count - 1), (t) => I.shot(clackBuf(eng), t, { gain: 0.14 + 0.12 * rnd(), pan: (rnd() - 0.5) * 1.6, rate: p * (0.9 + 0.2 * rnd()), dest: far }));
    }
    return;
  }
  if (m === 'press') {
    const e = I.every(0.45 * k, (t) => {
      I.sfx('clunk', t, { gain: 0.25, rate: 0.7 * p, lp: 1800 });
      I.shot(thudBuf(eng), t + 0.5, { gain: 0.8, rate: p * (0.97 + 0.06 * rnd()) });
      I.shot(hissBuf(eng), t + 0.85, { gain: 0.16, pan: (rnd() - 0.5) * 0.6 });
    }, 0.4);
    e.reg = 0.1;
    const hum = I.gain(0.012, out); I.osc('soft', 60 * p, hum);
    return;
  }
  if (m === 'pump') {
    const hum = I.gain(0.04, out); I.osc('soft', 50 * p, hum);
    I.drift(hum.gain, 0.03, 0.05, 3, 9, 3);
    const lo = I.gain(1, I.filter('lowpass', 600, 0.5, out));
    const e = I.every(0.43 * k, (t) => {
      I.shot(thudBuf(eng), t, { gain: 0.35, rate: 1.5 * p, dest: lo });
      I.shot(thudBuf(eng), t + 0.32 / k, { gain: 0.2, rate: 1.35 * p, dest: lo });
      I.shot(lapBuf(eng), t + 0.12, { gain: 0.18, rate: 0.55 * p, pan: (rnd() - 0.5) * 0.4 });
    }, 0.4);
    e.reg = 0.1;
    return;
  }
  if (m === 'wheel') {
    const rg = I.gain(0.22, out);
    I.loopBuf(nbuf(eng, 'wheel', 12.7, 'brown', (b, s) => { lowpass(b, s, 220); highpass(b, s, 28); }), rg, 1);
    I.drift(rg.gain, 0.16, 0.26, 3, 8, 2);
    let paddle = 0;
    const e = I.every(1.2 * k, (t) => {
      I.shot(lapBuf(eng), t, { gain: 0.2 + 0.1 * rnd(), rate: (0.8 + 0.3 * rnd()) * p, pan: (rnd() - 0.5) * 0.5 });
      if (paddle++ % 8 === 0) I.shot(creakBuf(eng), t + 0.2, { gain: 0.14, rate: 0.6 * p, pan: 0.2 });
    }, 0.3);
    e.reg = 0.08;
    return;
  }
  if (m === 'fan') {
    const a = I.gain(0.025, out); I.osc('soft', 90 * p, a);
    const b2 = I.gain(0.008, out); I.osc('sine', 181.2 * p, b2);
    const r = I.gain(0.08, out);
    I.loopBuf(nbuf(eng, 'fanrush', 10.9, 'pink', (b, s) => { lowpass(b, s, 1100); highpass(b, s, 60); }), r, 1);
    I.drift(r.gain, 0.065, 0.095, 3, 9, 2.5);
    I.drift(a.gain, 0.02, 0.03, 4, 10, 3);
    return;
  }
  // grind
  const gg = I.gain(0.07, out), bp = I.filter('bandpass', 1800 * p, 1.2, gg);
  I.loopBuf(nbuf(eng, 'grit', 8.3, 'white', null, true), bp, 1);
  const lfo = I.osc('sine', 3 * k, I.gain(0.04, gg.gain));
  if (lfo) I.drift(lfo.frequency, 2.6 * k, 3.4 * k, 2, 6, 1.5);
  const rum = I.gain(0.14, out);
  I.loopBuf(nbuf(eng, 'wheel', 12.7, 'brown', (b, s) => { lowpass(b, s, 220); highpass(b, s, 28); }), I.filter('lowpass', 160, 0.6, rum), 1);
  I.every(0.2 * k, (t) => I.sfx('clunk', t, { gain: 0.2, rate: (0.7 + 0.3 * rnd()) * p, lp: 1600, pan: (rnd() - 0.5) * 0.8 }));
}

// ------------------------------------------------------------ water

// water: lap (small waves on stone), weir (a steady fall of water), drip (drops into a tank or a pool, with their
// small echo), rain (irrigation sprays falling like rain), stream (a quick shallow run), swell (the sea-like surge of
// a big pool, rising and falling), fountain
function waterLayer(I, L) {
  const eng = I.eng, rnd = eng.rnd, p = num(L.pitch, 1), k = num(L.rate, 1), out = I.out;
  const w = L.water || 'lap';
  const sub = (fn) => I.sub(fn(eng, out, { param: 0.5, pitch: 1 }));
  if (w === 'lap') { sub(waterLap); return; }
  if (w === 'fountain') { sub(fountain); return; }
  if (w === 'stream') {
    const J = new Inst(eng, I.filter('lowpass', 3000 * p, 0.5, out));
    I.sub(fountain(eng, J.out, { param: 0.5, pitch: 1 }));
    I.sub(waterLap(eng, I.gain(0.6, out), { param: 0.5, pitch: 1 }));
    return;
  }
  if (w === 'swell') {
    sub(tide);
    I.every(k / 6, (t) => I.shot(lapBuf(eng), t, { gain: 0.3 + 0.15 * rnd(), rate: (0.45 + 0.15 * rnd()) * p, pan: (rnd() - 0.5) * 1.2 }), 1);
    return;
  }
  if (w === 'weir') {
    const a = I.gain(0.22, out);
    I.loopBuf(nbuf(eng, 'weir', 10.1, 'pink', (b, s) => { bandpass(b, s, 700, 0.5); }), I.filter('bandpass', 700 * p, 0.5, a), 1);
    const h = I.gain(0.03, out);
    I.loopBuf(nbuf(eng, 'weirhi', 7.7, 'white', (b, s) => { highpass(b, s, 3500); }, true), h, 1);
    const lo = I.gain(0.1, out);
    I.loopBuf(nbuf(eng, 'wheel', 12.7, 'brown', (b, s) => { lowpass(b, s, 220); highpass(b, s, 28); }), lo, 1);
    I.drift(a.gain, 0.18, 0.26, 1.5, 4, 1);
    return;
  }
  if (w === 'rain') {
    const a = I.gain(0.28, out);
    I.loopBuf(eng.buffer('lay:rain', 1, (sr, r) => rainRender(sr, r)), a, p);
    I.drift(a.gain, 0.22, 0.32, 2, 6, 1.5);
    return;
  }
  // drip
  I.every(0.8 * k, (t) => {
    const pan = (rnd() - 0.5) * 1.6, g = 0.1 + 0.08 * rnd(), rate = p * (0.8 + 0.4 * rnd());
    I.shot(dripBuf(eng), t, { gain: g, pan, rate });
    I.shot(dripBuf(eng), t + 0.09 + 0.05 * rnd(), { gain: g * 0.25, pan: -pan * 0.5, rate, lp: 2500 });
  });
}

// ------------------------------------------------------------ people far off

// crowd: far (a crowd beyond walls or across a court; n: how many), game (a game far off: a crowd that roars and
// claps, and the ball), hall (a full hall through its doors)
const P = (n) => clamp(Math.log(n / 2) / Math.log(200), 0, 1);
function crowdLayer(I, L) {
  const eng = I.eng, rnd = eng.rnd, k = num(L.rate, 1), out = I.out;
  const c = L.crowd || 'far', n = num(L.n, c === 'game' ? 300 : 200);
  const lp = c === 'hall' ? 1600 : 900;
  const mg = I.gain(c === 'game' ? 0.7 : 0.8, I.filter('lowpass', lp, 0.5, out));
  I.sub(murmur(eng, mg, { param: P(n), pitch: 1 }));
  if (c !== 'game') return;
  I.drift(mg.gain, 0.5, 0.95, 3, 9, 2);
  I.every(k / 14, (t) => scatter(I, 'cheer', t, 40, 90, 1));
  I.every(k / 40, (t) => scatter(I, 'applause', t, 40, 90, 0.9));
  I.every(0.4 * k, (t) => scatter(I, 'ball-bounce', t, 30, 70, 0.8));
}

// ------------------------------------------------------------ held and called notes

// drone: a held chord (notes, midi) on a soft wave (wave: soft | warm | reed | saw), as from a great organ pipe,
// a resonating duct or a singing pump hall
function droneLayer(I, L) {
  const eng = I.eng, p = num(L.pitch, 1), out = I.out;
  const notes = Array.isArray(L.notes) && L.notes.length ? L.notes : [38, 45];
  const lp = I.filter('lowpass', 900, 0.6, out);
  for (const m of notes) {
    const g = I.gain(0.03 / Math.sqrt(notes.length), lp);
    I.osc(L.wave || 'soft', mtof(m) * p, g);
    I.drift(g.gain, 0.018 / Math.sqrt(notes.length), 0.035 / Math.sqrt(notes.length), 3, 9, 2.5);
  }
}

// calls: horns or reeds sounding now and then: notes (midi), every (seconds between calls), count (horns at once),
// length (seconds a call is held), wave (reed | saw | soft | flute)
function callsLayer(I, L) {
  const eng = I.eng, rnd = eng.rnd, ctx = I.ctx, p = num(L.pitch, 1), k = num(L.rate, 1), out = I.out;
  const notes = Array.isArray(L.notes) && L.notes.length ? L.notes : [57, 62, 64, 69];
  const every = num(L.every, 8), count = Math.max(1, Math.min(12, Math.round(num(L.count, 1)))), len = num(L.length, 2.2);
  const wave = eng.wave(L.wave || 'reed');
  const voice = (t, m, d, v) => {
    if (t >= I.stopT) return;
    const o = ctx.createOscillator(); o.setPeriodicWave(wave);
    const f = mtof(m) * p * (1 + (rnd() - 0.5) * 0.006);
    o.frequency.setValueAtTime(f * 0.985, t); o.frequency.setTargetAtTime(f, t, 0.05);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 4.5 + rnd(); const lg = ctx.createGain(); lg.gain.value = f * 0.004;
    lfo.connect(lg); lg.connect(o.frequency);
    const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.frequency.value = 2200; lpf.Q.value = 0.5;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(v, t + 0.14); env.gain.setTargetAtTime(v * 0.8, t + 0.14, d * 0.4);
    env.gain.setTargetAtTime(0, t + d, 0.18);
    const pn = I.pan((rnd() - 0.5) * 1.6, out);
    o.connect(lpf); lpf.connect(env); env.connect(pn);
    const end = t + d + 1;
    o.start(t); lfo.start(t); o.stop(end); lfo.stop(end);
  };
  I.every(k / every, (t) => {
    for (let c = 0; c < count; c++) voice(t + (c ? rnd() * 0.8 : 0), pick(rnd, notes), len * (0.7 + 0.6 * rnd()), 0.07 / Math.sqrt(count));
  }, 0.5 + rnd() * 2);
}

// ------------------------------------------------------------ small sounds

// sfx: any of the one-shots (audio.lists.sfx) scattered round: names, rate (a second), near and far (metres),
// gain, runs: [fewest, most] strokes in a run (chalk writing, a knock), gap: seconds between strokes in a run
function sfxLayer(I, L) {
  const eng = I.eng, rnd = eng.rnd, p = num(L.pitch, 1), k = num(L.rate, 1);
  const names = Array.isArray(L.names) && L.names.length ? L.names : ['door'];
  const rate = num(L.every, 0) > 0 ? 1 / L.every : num(L.perSecond, 0.2);
  const near = num(L.near, 3), far = Math.max(near, num(L.far, 25)), gain = num(L.gain, 1);
  const runs = Array.isArray(L.runs) ? L.runs : null, gap = num(L.gap, 0.2);
  I.every(rate * k, (t) => {
    const name = pick(rnd, names), d = near + (far - near) * rnd(), pan = (rnd() - 0.5) * 1.8, lp = distLp(d) || undefined;
    const g = gain * distGain(d) * (0.7 + 0.5 * rnd());
    const m = runs ? runs[0] + Math.floor(rnd() * (runs[1] - runs[0] + 1)) : 1;
    for (let i = 0; i < m; i++) I.sfx(name, t + i * gap * (0.8 + 0.4 * rnd()), { gain: g * (i ? 0.75 + 0.3 * rnd() : 1), pan, lp, rate: p * (0.94 + 0.12 * rnd()) });
  });
}

// chalk: people writing on slates near by (runs of taps and short scrapes), wiping them, and turning paper
function chalkLayer(I, L) {
  const k = num(L.rate, 1);
  sfxLayer(I, { names: ['chalk'], perSecond: 0.35 * k, near: 2.5, far: 10, gain: 1.4, runs: [3, 9], gap: 0.19, pitch: L.pitch });
  sfxLayer(I, { names: ['brush'], perSecond: 0.04 * k, near: 2, far: 9, gain: 0.8, pitch: 1.3 });
  sfxLayer(I, { names: ['paper', 'paper', 'book'], perSecond: 0.12 * k, near: 2, far: 10, gain: 1 });
}

// steps: people walking past on a surface (surface: one of audio.lists.surfaces), rate x one walker a second
function stepsLayer(I, L) {
  const rnd = I.eng.rnd, k = num(L.rate, 1), near = num(L.near, 3), far = num(L.far, 20);
  I.every(k, (t) => walker(I, L.surface || 'wood', t, near + (far - near) * rnd(), 1));
}

// music: one of the score's cues played far off (cue: busker, choir, court-evening, reel, feast...), at level
// (0.1 is a band across a court), through lp (default 1600 Hz); duty < 1 comes and goes
function musicLayer(I, L) { farMusic(I, L.cue || 'busker', 0.12, num(L.lp, 1600), num(L.duty, 1)); }

// talk: a crowd's murmur of n people; kids: children playing (param 0..1, how many)
function talkLayer(I, L) { I.sub(murmur(I.eng, I.out, { param: P(num(L.n, 40)), pitch: num(L.pitch, 1) })); }
function kidsLayer(I, L) { I.sub(kids(I.eng, I.out, { param: clamp(num(L.param, 0.5), 0, 1), pitch: 1 })); }
// air: the drum's own room tone (ducts and distance); hum: a lamp's hum
function airLayer(I) { I.sub(air(I.eng, I.out, { param: 0.5, pitch: 1 })); }
function humLayer(I) { I.sub(humLamp(I.eng, I.out, { param: 0.5, pitch: 1 })); }

const KINDS = {
  wind: windLayer, bells: bellsLayer, machine: machineLayer, water: waterLayer, crowd: crowdLayer, drone: droneLayer,
  calls: callsLayer, sfx: sfxLayer, chalk: chalkLayer, steps: stepsLayer, music: musicLayer, talk: talkLayer, kids: kidsLayer,
  air: airLayer, hum: humLayer,
};
export const LAYER_KINDS = Object.keys(KINDS);

// Designed levels, so that every layer at level 1 sits in the background of a street (about -30 to -40 dB RMS on the
// dev page's offline render, where Chervil's beds measure -24 to -45): measured with tools/audio-drum.mjs.
const BASE = {
  'wind:draught': 0.5, 'wind:breeze': 2.1, 'wind:gust': 2.4, 'wind:whistle': 1.2, 'wind:roar': 0.53, bells: 0.2,
  'machine:loom': 0.63, 'machine:press': 0.27, 'machine:pump': 0.4, 'machine:wheel': 0.42, 'machine:fan': 0.65, 'machine:grind': 0.66,
  'water:weir': 0.6, 'water:drip': 1.25, 'water:rain': 0.9, 'water:stream': 0.6, 'water:swell': 0.66,
  'crowd:far': 0.4, 'crowd:game': 0.45, 'crowd:hall': 0.43, drone: 0.63, chalk: 1.6,
};
function baseLevel(L) {
  const sub = L.character || L.machine || L.water || L.crowd;
  const k = L.kind + ':' + (sub || (L.kind === 'wind' ? 'draught' : L.kind === 'machine' ? 'loom' : L.kind === 'water' ? 'lap' : L.kind === 'crowd' ? 'far' : ''));
  return BASE[k] !== undefined ? BASE[k] : BASE[L.kind] !== undefined ? BASE[L.kind] : 1;
}

// Build one layer into a bed: its level, pan and filters, then the layer itself in its own instance.
export function addLayer(I, L) {
  const f = KINDS[L && L.kind];
  if (!f) { I.eng.warn('unknown sound layer ' + (L && L.kind)); return null; }
  const g = head(I, L, baseLevel(L), L.kind === 'bells' ? 3200 : 0, L.kind === 'bells' ? 90 : 0);
  const J = new Inst(I.eng, g);
  try { f(J, L); } catch (e) { I.eng.warn('layer ' + L.kind + ': ' + e.message); }
  I.sub(J);
  return g;
}

// Jobs for idle moments: render what this drum's layers will fetch (bells, machine strokes, noise loops) before a bed
// first needs them. sound: PROFILE.sound; regions: the drum's regions (their `sound`).
export function layerWarmJobs(eng, sound, regions) {
  const specs = [], seen = new Set();
  const walk = (o, depth) => {
    if (!o || typeof o !== 'object' || depth > 8) return;
    if (Array.isArray(o)) { for (const x of o) walk(x, depth + 1); return; }
    if (typeof o.kind === 'string' && KINDS[o.kind]) {
      const k = JSON.stringify(o);
      if (!seen.has(k)) { seen.add(k); specs.push(o); }
      return;
    }
    for (const k in o) if (k !== 'music') walk(o[k], depth + 1);
  };
  walk(sound, 0);
  for (const r of regions || []) walk(r && r.sound, 0);
  const jobs = [];
  for (const L of specs) {
    if (L.kind === 'music') continue;
    if (L.kind === 'bells') for (const m of (Array.isArray(L.notes) && L.notes.length ? L.notes : RING8)) jobs.push(() => bellBuf(eng, m));
    if (L.kind === 'machine') { for (let v = 0; v < 4; v++) jobs.push(() => clackBuf(eng)); for (let v = 0; v < 3; v++) { jobs.push(() => thudBuf(eng)); jobs.push(() => hissBuf(eng)); } }
    jobs.push(() => { const g = eng.ctx.createGain(); const I = new Inst(eng, g); addLayer(I, L); I.stop(eng.ctx.currentTime); });
  }
  return jobs;
}
