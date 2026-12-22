// Small work, looped: the sounds of one person or one machine at a bench, quiet and short-ranged. Each is a loop
// (game.loopAt(name, frame, x, y, z, { vol, param, radius }) or s.loop): param (0..1, default 0.5) is how busy the work
// is; vol scales it. The list, with a line on each, is in src/drums/README.md, section "Sound".

import { clamp, samples, white, bandpass, lowpass, highpass, normalize, fade, dcBlock } from './dsp.js';
import { Inst, simmerBuf, creakBuf, dripBuf, lapBuf, waterLap, sizzle } from './loops.js';
import { ring, burst, nbuf, clackBuf, thudBuf, addLayer } from './layers.js';

const SR = 24000;

// a small hammer on a last: a dry knock with a little ring of the iron foot
function tap(sr, r) {
  const b = new Float32Array(samples(sr, 0.18)), f = 1300 + r() * 500;
  ring(b, sr, 0, f, 0.5, 0.012); ring(b, sr, 0, f * 2.7, 0.25, 0.008); ring(b, sr, 0, 3400 + r() * 600, 0.08, 0.03);
  burst(b, sr, 0, 0.5, r, 2600, 0.9, 0.003);
  dcBlock(b); fade(b, sr, 0.0002, 0.02);
  return normalize(b, 1);
}
function tapBuf(eng) { return eng.buffer('work:tap', 4, (sr, r) => ({ sr: SR, data: tap(SR, r) })); }

// a pencil or a pen across paper: a short bright scratch
function scratch(sr, r) {
  const len = 0.08 + r() * 0.22, n = samples(sr, len), b = white(n, r);
  bandpass(b, sr, 2600 + r() * 2200, 1.1);
  for (let i = 0; i < n; i++) { const x = i / n; b[i] *= Math.min(1, x * 12) * Math.min(1, (1 - x) * 6) * (0.7 + 0.3 * Math.sin(x * 40 * r())); }
  return normalize(b, 1);
}
function scratchBuf(eng) { return eng.buffer('work:scratch', 6, (sr, r) => ({ sr: SR, data: scratch(SR, r) })); }

const busy = (o) => clamp(o && typeof o.param === 'number' ? o.param : 0.5, 0, 1);
// events whose rate follows how busy the work is: base rate at param 0.5, from 0.4 to 1.6 of it
function paced(I, base, fire, opts, reg) {
  const e = I.every(base * (0.4 + 1.2 * busy(opts)), fire, 0.1 + I.eng.rnd() * 0.6);
  if (reg) e.reg = reg;
  const prev = I.onSet;
  I.onSet = (o, t) => { if (prev) prev(o, t); if (typeof o.param === 'number') e.rate = base * (0.4 + 1.2 * clamp(o.param, 0, 1)); };
  return e;
}

function lastTaps(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.4, (t) => {
    const k = 3 + Math.floor(rnd() * 6), dt = 0.18 + rnd() * 0.08;
    for (let i = 0; i < k; i++) I.shot(tapBuf(eng), t + i * dt * (0.9 + rnd() * 0.2), { gain: 0.5 * (0.75 + 0.3 * rnd()) * (i === k - 1 ? 1.25 : 1), rate: 0.95 + rnd() * 0.1 });
    if (rnd() < 0.2) I.sfx('knock', t + k * dt + 0.4, { gain: 0.25, rate: 0.7 });
  }, opts);
  return I;
}

function stamping(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.45, (t) => {
    I.sfx('knock', t, { gain: 0.3, rate: 0.55 + rnd() * 0.05, lp: 1800 });
    I.sfx('knock', t + 0.35 + rnd() * 0.1, { gain: 0.7, rate: 0.72 + rnd() * 0.06, lp: 2600 });
    if (rnd() < 0.6) I.sfx('paper', t + 0.75, { gain: 0.35, rate: 1 + rnd() * 0.2 });
  }, opts, 0.3);
  return I;
}

function wheelPress(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.25, (t) => {
    const n = 6 + Math.floor(rnd() * 5);
    for (let i = 0; i < n; i++) I.shot(clackBuf(eng), t + i * 0.13, { gain: 0.16, rate: 2.2 + rnd() * 0.2 });
    I.shot(creakBuf(eng), t + 0.1, { gain: 0.18, rate: 0.75 });
    I.shot(thudBuf(eng), t + n * 0.13 + 0.15, { gain: 0.55, rate: 1.4 });
    I.shot(creakBuf(eng), t + n * 0.13 + 1.1, { gain: 0.14, rate: 0.6 });
  }, opts, 0.2);
  return I;
}

function chalking(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.35, (t) => {
    const k = 3 + Math.floor(rnd() * 7);
    for (let i = 0; i < k; i++) I.sfx('chalk', t + i * (0.15 + rnd() * 0.08), { gain: 0.7 + 0.3 * rnd(), rate: 0.9 + rnd() * 0.25 });
    if (rnd() < 0.12) I.sfx('brush', t + k * 0.2 + 0.5, { gain: 0.3, rate: 1.4 });
  }, opts);
  return I;
}

function kettle(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  const boil = I.gain(0.3, out); I.loopBuf(simmerBuf(eng), boil, 1.25 + rnd() * 0.1);
  const hiss = I.gain(0.02, out), bp = I.filter('bandpass', 3800, 0.7, hiss);
  I.loopBuf(eng.noise(), bp, 1);
  I.drift(bp.frequency, 3200, 5200, 1, 4, 1);
  const wh = I.gain(0, out), osc = I.osc('sine', 2150, wh);
  I.drift(osc.frequency, 2080, 2230, 0.4, 1.2, 0.3);
  const apply = (p, t, tc) => {
    boil.gain.setTargetAtTime(0.18 + 0.3 * p, t, tc);
    hiss.gain.setTargetAtTime(0.012 + 0.05 * p * p, t, tc);
    wh.gain.setTargetAtTime(p > 0.85 ? 0.03 * (p - 0.85) / 0.15 : 0, t, tc);
  };
  apply(busy(opts), I.ctx.currentTime, 0.05);
  I.onSet = (o, t) => { if (typeof o.param === 'number') apply(clamp(o.param, 0, 1), t, 1.2); };
  return I;
}

function shears(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.32, (t) => {
    const k = 2 + Math.floor(rnd() * 4);
    for (let i = 0; i < k; i++) I.sfx('scissors', t + i * (0.42 + rnd() * 0.1), { gain: 0.8, rate: 0.68 + rnd() * 0.08 });
    I.sfx('paper', t + k * 0.45 + 0.2, { gain: 0.22, rate: 0.6, lp: 2500 });
  }, opts);
  return I;
}

function shuttle(eng, out, opts) {
  const I = new Inst(eng, out);
  addLayer(I, { kind: 'machine', machine: 'loom', level: 1, rate: 0.8 + 0.4 * busy(opts) });
  return I;
}

function skates(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd, n = 1 + Math.round(busy(opts) * 3);
  for (let k = 0; k < n; k++) {
    const g = I.gain(0.05, I.pan((rnd() - 0.5) * 1.2, out));
    const src = I.loopBuf(nbuf(eng, 'roll', 6.1, 'pink', (b, s) => { lowpass(b, s, 700); highpass(b, s, 70); }), g, 0.9 + 0.2 * rnd());
    I.drift(g.gain, 0.0, 0.11, 1.2, 3.5, 0.7);      // a skater coming by and going
    I.drift(src.playbackRate, 0.85, 1.15, 1.5, 4, 1);
  }
  paced(I, 0.18, (t) => I.shot(clackBuf(eng), t, { gain: 0.12, rate: 0.6 + rnd() * 0.15, pan: (rnd() - 0.5) * 0.8 }), opts);
  return I;
}

function oars(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.42, (t) => {
    I.shot(creakBuf(eng), t, { gain: 0.2, rate: 1.3 + rnd() * 0.1 });
    I.sfx('splash', t + 0.15, { gain: 0.18, rate: 1.35 + rnd() * 0.1, lp: 3000 });
    I.shot(lapBuf(eng), t + 0.5, { gain: 0.22, rate: 0.8 });
    for (let i = 0; i < 3; i++) I.shot(dripBuf(eng), t + 1.1 + i * 0.13 + rnd() * 0.1, { gain: 0.08, rate: 1 + rnd() * 0.4 });
  }, opts, 0.08);
  return I;
}

function quay(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  I.sub(waterLap(eng, I.gain(0.8, out)));
  const lo = I.filter('lowpass', 900, 0.5, out);
  paced(I, 0.5, (t) => {
    I.shot(lapBuf(eng), t, { gain: 0.35, rate: 0.6 + rnd() * 0.15, dest: lo });
    I.shot(thudBuf(eng), t + 0.02, { gain: 0.05, rate: 3 });
  }, opts);
  return I;
}

function fryer(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  I.sub(sizzle(eng, I.gain(0.9, out), { param: 1 }));
  const bub = I.gain(0.12, out); I.loopBuf(simmerBuf(eng), I.filter('highpass', 300, 0.6, bub), 1.6);
  paced(I, 0.07, (t) => { for (let i = 0; i < 4; i++) I.sfx('cutlery', t + i * 0.09, { gain: 0.25, rate: 0.7 + rnd() * 0.1 }); }, opts);
  return I;
}

function pencil(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.5, (t) => {
    const k = 4 + Math.floor(rnd() * 9);
    let u = t;
    for (let i = 0; i < k; i++) { I.shot(scratchBuf(eng), u, { gain: 0.2 + 0.1 * rnd(), rate: 0.9 + rnd() * 0.2 }); u += 0.12 + rnd() * 0.25; }
  }, opts);
  I.every(1 / 25, (t) => I.sfx('paper', t, { gain: 0.3, rate: 1 + rnd() * 0.2 }));
  return I;
}

function lathe(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  const whirr = I.gain(0.02, out); I.osc('soft', 72, whirr);
  const cut = I.gain(0, out), bp = I.filter('bandpass', 2400, 1.4, cut);
  I.loopBuf(eng.noise(), bp, 1);
  I.drift(bp.frequency, 1900, 3200, 0.5, 2, 0.4);
  paced(I, 0.22, (t) => {
    const d = 1 + rnd() * 2.5, v = 0.04 + 0.03 * rnd();
    cut.gain.setTargetAtTime(v, t, 0.08); cut.gain.setTargetAtTime(0, t + d, 0.15);
  }, opts);
  I.every(1 / 14, (t) => I.sfx('brush', t, { gain: 0.25, rate: 1.3 }));
  return I;
}

function sweeping(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  let side = 0;
  paced(I, 1.1, (t) => { I.sfx('brush', t, { gain: 0.6 + 0.3 * rnd(), rate: 0.85 + rnd() * 0.2, pan: side++ % 2 ? 0.15 : -0.15 }); }, opts, 0.25);
  return I;
}

function dough(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  paced(I, 0.4, (t) => {
    I.sfx('drum-tap', t, { gain: 0.8, rate: 0.5 + rnd() * 0.08, lp: 900 });
    if (rnd() < 0.4) I.sfx('drum-tap', t + 0.32, { gain: 0.5, rate: 0.55, lp: 800 });
    I.sfx('knock', t + 0.05, { gain: 0.15, rate: 0.45, lp: 600 });
  }, opts);
  return I;
}

function sewing(eng, out, opts) {
  const I = new Inst(eng, out), rnd = eng.rnd;
  const hum = I.gain(0, out); I.osc('soft', 118, hum);
  paced(I, 0.2, (t) => {
    const d = 1.5 + rnd() * 3.5, rate = 8 + rnd() * 3;
    for (let u = 0; u < d; u += 1 / rate) I.shot(clackBuf(eng), t + u, { gain: 0.1 * (0.8 + 0.3 * rnd()), rate: 3 + rnd() * 0.3 });
    hum.gain.setTargetAtTime(0.012, t, 0.1); hum.gain.setTargetAtTime(0, t + d, 0.15);
  }, opts);
  return I;
}

// name: [create, gain, reverb send]. Every one is on the sfx bus, short-ranged (radius 1.5 m unless the call gives one).
const DEFS = {
  'last-taps': [lastTaps, 0.38, 0.6], stamping: [stamping, 0.57, 0.6], 'wheel-press': [wheelPress, 0.35, 0.7],
  chalking: [chalking, 2.2, 0.6], kettle: [kettle, 0.45, 0.5], shears: [shears, 2.0, 0.6], shuttle: [shuttle, 0.67, 0.7],
  skates: [skates, 0.7, 0.8], oars: [oars, 0.64, 0.7], quay: [quay, 0.45, 0.7], fryer: [fryer, 0.38, 0.5],
  pencil: [pencil, 0.36, 0.5], lathe: [lathe, 1.0, 0.6], sweeping: [sweeping, 2.4, 0.6], dough: [dough, 0.45, 0.6],
  sewing: [sewing, 1.27, 0.6],
};
export const WORK_LOOPS = {};
for (const k in DEFS) WORK_LOOPS[k] = { bus: 'sfx', gain: DEFS[k][1], send: DEFS[k][2], radius: 1.5, work: true, create: DEFS[k][0] };
