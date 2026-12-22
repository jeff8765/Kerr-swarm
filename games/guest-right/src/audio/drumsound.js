// How this drum sounds: PROFILE.sound and a region's `sound`, resolved into what the engine builds.
// Pure data and functions, no Web Audio. Chervil has no `sound`, and every default here is Chervil's.
// The fields are documented in src/drums/README.md, section "Sound".
//
//   resolveBed(bedId, region, when, zone) -> { key, id, bed, mix, bright, level, add: [layer], timed }
//   resolveReverb(id, region, zone), resolveSurface(surface, region, zone), resolveVoice(region, zone)
//   zone: the sound of the zone the player stands in (zoneSound below), laid over the region's as a region's lies
//   over the drum's; null outside one.
//   musicStyle() -> { active, shift, deg, tempo: [lo, hi], mix, timbre, wander, theme, themeChords }
//   setDrumSound(sound) replaces the drum's sound (for the dev page and tests); setDrumSound(undefined) goes back to PROFILE.

import { PROFILE } from '../core/profile.js';

let override;                    // undefined: read PROFILE.sound
const cache = new Map();         // resolved beds, by bed, region and time key

export function setDrumSound(s) { override = s; cache.clear(); }
export function drumSound() { const s = override !== undefined ? override : PROFILE.sound; return s && typeof s === 'object' ? s : null; }

// beds a drum's or region's top-level fields leave alone (transport; silence). A `beds` entry may still change them.
const KEEP = ['none', 'cab', 'glide', 'spindle'];
// kinds of sound in a bed, each a multiplier (1 is Chervil). crowd scales the four made by people.
export const MIX_KEYS = ['talk', 'kids', 'crockery', 'steps', 'tunes', 'water', 'air', 'hum', 'events'];
const PEOPLE = ['talk', 'kids', 'crockery', 'steps'];
const SCALARS = ['as', 'crowd', 'bright', 'level'].concat(MIX_KEYS);

// ------------------------------------------------------------ time

export function inHours(h, r) {
  if (!r || h === undefined || h === null) return !r;
  const a = r[0], b = r[1];
  return a <= b ? h >= a && h < b : h >= a || h < b;
}
export function onDays(when, days) {
  if (!days) return true;
  if (!when) return false;
  for (const d of days) if (d === when.dayName || d === when.day) return true;
  return false;
}
function matches(e, when) { return !!e && (!e.hours || (when && inHours(when.hours, e.hours))) && onDays(when, e.days); }

// ------------------------------------------------------------ beds

// the blocks that apply to a bed, in order (later ones win): the block, its beds[id], its `at` entries that match now
function blocks(block, bedId, when, out, tk, top) {
  if (!block) return;
  if (top) out.push(block);
  const b = block.beds && block.beds[bedId];
  if (b) out.push(typeof b === 'string' ? { as: b } : b);
  if (Array.isArray(block.at)) block.at.forEach((e, k) => { if (matches(e, when)) { tk.push(k); blocks(e, bedId, when, out, tk, top); } });
  if (b && typeof b === 'object' && Array.isArray(b.at)) b.at.forEach((e, k) => { if (matches(e, when)) { tk.push('b' + k); out.push(e); } });
}

// a layer named in `add` may be a string: the drum's sound.layers[name]
function layerOf(L, drum) {
  if (typeof L === 'string') { const d = drum && drum.layers && drum.layers[L]; return d ? Object.assign({ name: L }, d) : null; }
  return L && typeof L === 'object' ? L : null;
}
function hasTime(b) { return !!b && (Array.isArray(b.at) || (Array.isArray(b.add) && b.add.some((l) => l && typeof l === 'object' && (l.hours || l.days)))); }

// A zone's sound, as the resolver reads it: { bed, layers, reverb, surface, duck, babble, voice, level, bright, crowd,
// any kind, add, own, beds, at }. bed is the bed built instead of the zone's own ambience; layers are added (own: true
// drops the drum's and the region's first); babble (0..1) scales the crowd's talk and children and how much people
// speak. key names this version of it, for the caches.
let zoneSeq = 0;
const zoneNorm = new WeakMap();
export function zoneSoundOf(s, zoneId) {
  if (!s || typeof s !== 'object') return null;
  let z = zoneNorm.get(s);
  if (z) return z;
  z = Object.assign({}, s);
  if (typeof s.bed === 'string') z.as = s.bed;
  if (Array.isArray(s.layers)) z.add = (Array.isArray(s.add) ? s.add : []).concat(s.layers);
  z.babble = typeof s.babble === 'number' ? Math.max(0, Math.min(1, s.babble)) : 1;
  z.key = (zoneId || 'zone') + '~' + (++zoneSeq);
  zoneNorm.set(s, z);
  return z;
}

export function regionSound(region) { return region && region.sound && typeof region.sound === 'object' ? region.sound : null; }

export function resolveBed(bedId, region, when, zone) {
  const drum = drumSound(), rs = regionSound(region), zs = zone || null;
  if (!drum && !rs && !zs) return { key: bedId, id: bedId, bed: bedId, mix: null, bright: 0, level: 1, add: [], timed: false };
  const top = KEEP.indexOf(bedId) < 0;
  const list = [], tk = [];
  blocks(drum, bedId, when, list, tk, top);
  blocks(rs, bedId, when, list, tk, top);
  blocks(zs, bedId, when, list, tk, true);
  const o = {}; let add = [];
  for (const b of list) {
    for (const k of SCALARS) if (b[k] !== undefined) o[k] = b[k];
    if (b.own) add = [];
    if (Array.isArray(b.add)) for (const L of b.add) { const l = layerOf(L, drum); if (l && matches(l, when)) add.push(l); }
  }
  // drums that say there is no music wandering the streets
  const music = drum && drum.music && drum.music.wander === false ? 0 : 1;
  const mix = {};
  const crowd = o.crowd === undefined ? 1 : Math.max(0, +o.crowd);
  for (const k of MIX_KEYS) mix[k] = Math.max(0, typeof o[k] === 'number' ? o[k] : 1) * (PEOPLE.indexOf(k) >= 0 ? crowd : 1) * (k === 'tunes' ? music : 1);
  if (zs && zs.babble !== 1) { mix.talk *= zs.babble; mix.kids *= zs.babble; }
  let plain = true; for (const k of MIX_KEYS) if (mix[k] !== 1) plain = false;
  const timed = hasTime(drum) || hasTime(rs) || hasTime(zs) || [drum, rs, zs].some((s) => s && s.beds && hasTime(s.beds[bedId]));
  const key = resolveKey(bedId, region, when, zs);
  const r = { key, id: bedId, bed: typeof o.as === 'string' ? o.as : bedId, mix: plain ? null : mix,
    bright: Math.max(-1, Math.min(1, +o.bright || 0)), level: o.level === undefined ? 1 : Math.max(0, +o.level), add, timed };
  return r;
}

// the same, cached: the zone changes rarely, but the clock is checked every few seconds
export function bedFor(bedId, region, when, zone) {
  const drum = drumSound(), rs = regionSound(region);
  if (!drum && !rs && !zone) return resolveBed(bedId, region, when);
  // the time key is cheap to work out; the merge only runs when it changes
  const probe = resolveKey(bedId, region, when, zone);
  let r = cache.get(probe);
  if (!r) { r = resolveBed(bedId, region, when, zone); cache.set(probe, r); if (cache.size > 400) cache.clear(); }
  return r;
}
function resolveKey(bedId, region, when, zone) {
  const drum = drumSound(), rs = regionSound(region), tk = [];
  const walk = (s) => {
    if (!s) return;
    if (Array.isArray(s.at)) s.at.forEach((e, k) => { if (matches(e, when)) tk.push(k); });
    const b = s.beds && s.beds[bedId];
    if (b && typeof b === 'object' && Array.isArray(b.at)) b.at.forEach((e, k) => { if (matches(e, when)) tk.push('b' + k); });
    if (Array.isArray(s.add)) s.add.forEach((l, k) => { if (l && typeof l === 'object' && (l.hours || l.days) && matches(l, when)) tk.push('l' + k); });
    if (b && typeof b === 'object' && Array.isArray(b.add)) b.add.forEach((l, k) => { if (l && typeof l === 'object' && (l.hours || l.days) && matches(l, when)) tk.push('m' + k); });
  };
  walk(drum); tk.push('|'); walk(rs);
  if (zone) { tk.push('|'); walk(zone); }
  return bedId + '@' + (region && region.id ? region.id : '') + '#' + tk.join(',') + (zone ? '/' + zone.key : '');
}

// ------------------------------------------------------------ rooms, feet, voices

// v: a string (everything becomes it) or a map by the id the builder wrote, with '*' for the rest. cur: the answer so far.
function mapOver(v, id, cur) {
  if (!v) return cur;
  if (typeof v === 'string') return v;
  if (typeof v === 'object') return v[id] !== undefined ? v[id] : v['*'] !== undefined ? v['*'] : cur;
  return cur;
}
export function resolveReverb(id, region, zone) {
  const drum = drumSound(), rs = regionSound(region);
  return mapOver(zone && zone.reverb, id, mapOver(rs && rs.reverb, id, mapOver(drum && drum.reverb, id, id)));
}
export function resolveSurface(s, region, zone) {
  const drum = drumSound(), rs = regionSound(region);
  return mapOver(zone && zone.surface, s, mapOver(rs && rs.surface, s, mapOver(drum && drum.surface, s, s)));
}
export function resolveVoice(region, zone) {
  const drum = drumSound(), rs = regionSound(region);
  const v = Object.assign({ talk: 1, pitch: 1, range: 1 }, drum && drum.voice, rs && rs.voice, zone && zone.voice);
  v.talk = Math.max(0, Math.min(1, +v.talk)) * (zone ? zone.babble : 1); v.pitch = Math.max(0.5, Math.min(2, +v.pitch || 1)); v.range = Math.max(0, Math.min(3, +v.range));
  return v;
}

// ------------------------------------------------------------ music

// The score is written in D Dorian. A drum's mode is seven semitone steps from its tonic (or a name below);
// every note is moved by its degree in D Dorian to the same degree of the drum's mode, then to the drum's tonic.
export const MODES = {
  ionian: [0, 2, 4, 5, 7, 9, 11], major: [0, 2, 4, 5, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10], aeolian: [0, 2, 3, 5, 7, 8, 10], minor: [0, 2, 3, 5, 7, 8, 10],
  locrian: [0, 1, 3, 5, 6, 8, 10], harmonic: [0, 2, 3, 5, 7, 8, 11], 'phrygian-major': [0, 1, 4, 5, 7, 8, 10],
  pentatonic: [0, 2, 4, 4, 7, 9, 9], 'minor-pentatonic': [0, 3, 3, 5, 7, 7, 10], whole: [0, 2, 4, 6, 6, 8, 10],
};
const DOR = MODES.dorian;
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function tonicPc(t) {
  if (typeof t === 'number' && isFinite(t)) return ((Math.round(t) % 12) + 12) % 12;
  if (typeof t === 'string' && PC[t[0].toUpperCase()] !== undefined) {
    let v = PC[t[0].toUpperCase()];
    if (t[1] === '#') v++; else if (t[1] === 'b') v--;
    return (v + 12) % 12;
  }
  return 2;
}
function modeOf(m) { return Array.isArray(m) && m.length === 7 ? m.map((x) => +x || 0) : MODES[m] || DOR; }

export function musicStyle() {
  const d = drumSound(), m = (d && d.music) || {};
  const pc = tonicPc(m.tonic === undefined ? 2 : m.tonic);
  let shift = pc - 2; if (shift > 6) shift -= 12; if (shift < -5) shift += 12;
  const deg = modeOf(m.mode);
  const t = m.tempo;
  const tempo = Array.isArray(t) ? [Math.max(0.3, +t[0] || 1), Math.max(0.3, +t[1] || +t[0] || 1)] : [Math.max(0.3, +t || 1), Math.max(0.3, +t || 1)];
  let moded = false; for (let k = 0; k < 7; k++) if (deg[k] !== DOR[k]) moded = true;
  const theme = Array.isArray(m.theme) && m.theme.length ? m.theme : null;
  return { active: shift !== 0 || moded || tempo[0] !== 1 || tempo[1] !== 1, shift, deg, moded, tempo,
    mix: m.mix || null, timbre: m.timbre || null, wander: m.wander !== false, theme, themeChords: Array.isArray(m.themeChords) ? m.themeChords : null };
}

// a midi note of the score (D Dorian) in the drum's mode and key
export function mapPitch(m, st) {
  if (typeof m !== 'number') return m;
  const rel = m - 2, oct = Math.floor(rel / 12), r = rel - oct * 12;
  let d = 6; while (d > 0 && DOR[d] > r) d--;
  return 2 + oct * 12 + st.deg[d] + (r - DOR[d]) + st.shift;
}
// the other way: a tune written in the drum's own mode and key, into the score's D Dorian
export function unmapPitch(m, st) {
  if (typeof m !== 'number') return m;
  const rel = m - 2 - st.shift, oct = Math.floor(rel / 12), r = rel - oct * 12;
  let d = 6; while (d > 0 && st.deg[d] > r) d--;
  return 2 + oct * 12 + DOR[d] + (r - st.deg[d]);
}
