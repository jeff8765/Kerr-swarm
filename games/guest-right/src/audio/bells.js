// Pitched voices a place can play one note at a time: tower bells and hand bells (a ring of twelve, rounds and
// changes) and held horns and reeds (a street of horns). The engine plays them (audio.js: bell, horn, peal); this
// module renders their buffers, reads note names and makes the rows a ring of bells rings.

import { clamp, mtof, samples, dcBlock, normalize, fade, TAU } from './dsp.js';
import { ring, burst, towerBell } from './layers.js';

const BELL_SR = 32000;
const NAMES = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };

// a note as a midi number: 60, or a name with its octave ('C4' is 60, 'Eb5', 'F#3'); null when it cannot be read
export function noteNumber(n) {
  if (typeof n === 'number' && isFinite(n)) return n;
  if (typeof n !== 'string') return null;
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(n.trim());
  if (!m) return null;
  return 12 * (+m[3] + 1) + NAMES[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}

// A hand bell: its note and the twelfth above it, which tuned hand bells are cast to carry, and a light shimmer.
function handBell(sr, r, m, muffle) {
  const mu = muffle || 0, f = mtof(m), ds = Math.sqrt(clamp(700 / f, 0.5, 2)) * (1 - 0.6 * mu);
  const b = new Float32Array(samples(sr, 3.4 * ds + 0.3));
  const P = [[1, 1, 2.4], [3.0, 0.32, 0.9], [2.0, 0.06, 1.1], [5.04, 0.07, 0.35], [6.3, 0.035, 0.22]];
  for (const [ratio, a0, d] of P) {
    const a = a0 * (mu ? Math.pow(1 - 0.8 * mu, ratio - 1) : 1);
    ring(b, sr, 0, f * ratio, a, d * ds); ring(b, sr, 0, f * ratio * 1.0012 + 0.3, a * 0.4, d * ds * 0.9);
  }
  burst(b, sr, 0, 0.05 * (1 - 0.7 * mu), r, Math.min(f * 6, 11000), 1.5, 0.003);
  dcBlock(b); fade(b, sr, 0.0004, 0.05);
  return normalize(b, 1);
}

// kind: 'tower' | 'hand'; muffle 0..1 (only 0 and 0.7 are cached, so felt on the clapper is one sound)
export function bellBuffer(eng, m, kind, muffle) {
  const mu = muffle ? 0.7 : 0, hand = kind === 'hand';
  return eng.buffer('pbell:' + (hand ? 'h' : 't') + (mu ? 'm' : '') + ':' + m, 1,
    (sr, r) => {
      const d = hand ? handBell(BELL_SR, r, m, mu) : towerBell(BELL_SR, r, m, mu);
      if (mu) for (let i = 0; i < d.length; i++) d[i] *= 0.45;   // felt takes the force out of the stroke as well as its edge
      return { sr: BELL_SR, data: d };
    });
}

// how long a bell of this note rings, in seconds (for scheduling and for the voice pool)
export function bellLength(m, kind, muffle) {
  const f = mtof(m), mu = muffle ? 0.7 : 0;
  return kind === 'hand' ? 3.4 * Math.sqrt(clamp(700 / f, 0.5, 2)) * (1 - 0.6 * mu) + 0.3
    : 5.5 * Math.sqrt(clamp(440 / f, 0.4, 2.5)) * (1 - 0.55 * mu) + 0.3;
}

// A held horn or reed. A horn's tone opens as it swells (more upper partials at full breath) and has a small scoop
// up to pitch; a reed is nasal (odd partials strong) and steadier; a slide is a broad low brass tone (the engine glides
// it up to pitch). Lengths are rounded to a few held lengths.
export const HORN_LENGTHS = [0.4, 0.8, 1.5, 2.5, 4, 6];
function hornRender(sr, r, m, len, kind) {
  const f = mtof(m), reed = kind === 'reed', slide = kind === 'slide';
  const att = reed ? 0.06 : slide ? 0.09 : 0.12, rel = reed ? 0.12 : slide ? 0.3 : 0.22, n = samples(sr, len + rel + 0.05);
  const b = new Float32Array(n);
  const H = Math.max(1, Math.min(18, Math.floor(sr * 0.42 / f)));
  const vRate = 4.6 + r() * 0.8, vDepth = reed ? 0.0025 : 0.004, vDelay = Math.min(0.5, len * 0.35);
  let ph = 0, vph = r() * TAU;
  const amps = new Float32Array(H + 1), bright = new Float32Array(H + 1);
  for (let h = 1; h <= H; h++) {
    amps[h] = reed ? (h % 2 ? 1 : 0.38) / Math.pow(h, 0.9) : 1 / Math.pow(h, slide ? 1.0 : 1.25);
    bright[h] = reed ? 1 : Math.max(0, 1 - (h - 1) * (slide ? 0.07 : 0.11));
  }
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const env = t < att ? t / att : t < len ? 1 - (reed ? 0.08 : 0.15) * Math.min(1, (t - att) / Math.max(0.1, len - att)) : Math.max(0, 1 - (t - len) / rel);
    const scoop = reed || slide ? 1 : 1 - 0.012 * Math.exp(-t / 0.05);
    const vib = t > vDelay ? vDepth * Math.min(1, (t - vDelay) / 0.4) * Math.sin(vph) : 0;
    vph += TAU * vRate / sr;
    ph += TAU * f * scoop * (1 + vib) / sr;
    if (ph > TAU * 1000) ph -= TAU * 1000;
    const open = reed ? 1 : 0.35 + 0.65 * env;
    let s = 0;
    for (let h = 1; h <= H; h++) s += amps[h] * (h === 1 ? 1 : Math.pow(open, bright[h] > 0 ? 1 + (h - 1) * 0.3 : 4)) * Math.sin(ph * h);
    b[i] = s * env;
  }
  dcBlock(b); fade(b, sr, 0.002, 0.02);
  return normalize(b, 0.9);
}
export function hornLength(len) {
  let best = HORN_LENGTHS[0];
  for (const L of HORN_LENGTHS) if (Math.abs(L - len) < Math.abs(best - len)) best = L;
  return best;
}
export function hornBuffer(eng, m, len, kind) {
  const L = hornLength(len), k = kind === 'reed' ? 'reed' : kind === 'slide' ? 'slide' : 'horn';
  return eng.buffer('phorn:' + k + ':' + m + ':' + L, 1, (sr, r) => ({ sr: BELL_SR, data: hornRender(BELL_SR, r, m, L, k) }));
}

// ------------------------------------------------------------ rows

const PLACES = '1234567890ET';

// one change by place notation: 'x' (or '-') swaps every pair; otherwise the places named stay and the rest swap in pairs
function change(row, pn) {
  const n = row.length, out = row.slice();
  const hold = new Set();
  if (pn !== 'x' && pn !== '-') for (const ch of String(pn)) { const i = PLACES.indexOf(ch.toUpperCase()); if (i >= 0) hold.add(i); }
  for (let i = 0; i < n;) {
    if (hold.has(i) || i + 1 >= n || hold.has(i + 1)) { i++; continue; }
    out[i] = row[i + 1]; out[i + 1] = row[i]; i += 2;
  }
  return out;
}

// the place notation of one lead of a method on n bells
function lead(n, method) {
  const last = PLACES[n - 1], pn = [];
  if (n % 2 === 0) {
    for (let i = 0; i < n; i++) { pn.push('x'); pn.push(i < n - 1 || method !== 'plain-bob' ? '1' + last : '12'); }
  } else {
    for (let i = 0; i < n; i++) { pn.push(last); pn.push(i < n - 1 || method !== 'plain-bob' ? '1' : '12' + last); }
  }
  return pn;
}

// The rows a ring of n bells rings: arrays of bell indexes in striking order (0 the treble, the highest).
// method: 'rounds' | 'plain-hunt' (also 'changes') | 'plain-bob' | an array of place notation ('x', '16', ...)
// | an array of rows (each an array of indexes, or a string of places such as '213546').
// start, end: rows of rounds before and after. max: at most this many method rows (it stops when rounds come back).
export function pealRows(n, method, o) {
  const opt = o || {}, rounds = []; for (let i = 0; i < n; i++) rounds.push(i);
  const rows = [];
  for (let i = 0; i < (opt.start === undefined ? 2 : opt.start); i++) rows.push(rounds.slice());
  if (Array.isArray(method) && method.length && (Array.isArray(method[0]) || /^[0-9ET]{3,}$/i.test(String(method[0])))) {
    for (const r of method) rows.push(Array.isArray(r) ? r.slice(0, n) : Array.from(String(r)).map((c) => PLACES.indexOf(c.toUpperCase())).filter((i) => i >= 0 && i < n));
  } else if (method !== 'rounds') {
    const pn = Array.isArray(method) ? method : lead(n, method === 'plain-bob' ? 'plain-bob' : 'plain-hunt');
    const max = opt.max || 2000;
    let row = rounds.slice();
    for (let k = 0; k < max; k++) {
      row = change(row, pn[k % pn.length]);
      rows.push(row);
      if (row.every((v, i) => v === i)) break;
    }
  } else {
    for (let i = 0; i < (opt.max || 12); i++) rows.push(rounds.slice());
  }
  for (let i = 0; i < (opt.end === undefined ? 2 : opt.end); i++) rows.push(rounds.slice());
  return rows;
}
