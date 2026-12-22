// Carillon's shops and block rooms (shop.quiet, shop.broth, shop.sallies, shop.lids, room.ears, room.hands, room.aunts):
// what they share. Where a lot stands (its region, band, hours), keepers' names from Carillon's lists, the drum's colours
// (content/drums/carillon.md, section 2), the felt of each quarter, and small helpers for sound, the journal and lines.
// Walls, frames and fascias take the region's shop palettes (PALETTES); the felts, bronzes and the violet are the drum's.
import { PALETTES } from '../../city/lots.js';
import { Rng, hashStr } from '../../core/util.js';
import { GIVEN, FAMILY } from '../../core/content.js';

// The palette of section 2
export const C = {
  bronze: '#b07a3e', umber: '#6e5a48', cream: '#e8dfcb', charcoal: '#3a393f', oatmeal: '#bcb2a1', plum: '#4a2b4e', violet: '#8e7ac6',
  indigo: '#2f3b68', primrose: '#e2ce6d', slate: '#50627a', pewter: '#9ba2a7', rose: '#c79891', gold: '#e0ac6c', ink: '#2b1838',
  glove: '#f4f1ea', brown: '#7a5534', ash: '#c9b896',
};
// The felts each quarter takes (the Felt Mill's colour wall: "Peal Court takes charcoal. Rounds takes cream. Nine O'Clock
// takes whatever is thickest.")
export const FELTS = {
  peal: [C.charcoal, C.plum, C.oatmeal, '#5a4a5e', C.umber, C.cream],
  felt: [C.charcoal, C.oatmeal, '#2e2d33', '#8a8478', '#5a5850', C.cream],
  hands: [C.cream, C.glove, C.pewter, C.oatmeal, '#d8d2c4', C.violet],
  lending: [C.oatmeal, C.primrose, C.slate, C.cream, '#a8b8c8', C.charcoal],
  ringside: [C.indigo, C.slate, C.charcoal, '#6a7078', C.oatmeal, C.pewter],
  listening: [C.rose, C.oatmeal, '#a8786e', C.cream, '#8a6a5a', C.bronze],
};
export const REGIONS = ['peal', 'felt', 'hands', 'lending', 'ringside', 'listening'];
// Lid colours for cups (the halls' numbered lids are glazed in plain colours: nothing in Carillon is loud)
export const LIDS = ['#4a2b4e', '#2f3b68', '#b07a3e', '#50627a', '#8e7ac6', '#6e5a48', '#c79891', '#e2ce6d', '#3a393f'];
export const GLAZES = ['#e8dfcb', '#d8d0bc', '#bcb2a1', '#9ba2a7', '#e9e2d0', '#c9bfa8'];

// Where a lot stands: the region id, its tags, the band.
export function where(plan, fallback) {
  const info = plan.info || {}, reg = info.region || null;
  let rid = info.regionId || (reg && reg.id) || fallback || 'lending';
  if (REGIONS.indexOf(rid) < 0) rid = fallback || 'lending';
  return { info, rid, tags: (reg && reg.tags) || [], band: info.band === 'high' || info.band === 'low' ? info.band : 'middle' };
}
export function palOf(r) { return PALETTES[r.i(0, PALETTES.length - 1)]; }
export function rngOf(seed, key) { return new Rng((seed ^ hashStr(key)) >>> 0); }
export function pickBy(seed, key, list) { return list[rngOf(seed, key).i(0, list.length - 1)]; }
// n distinct items of a list, by seed
export function pickN(seed, key, list, n) { const a = list.slice(); rngOf(seed, key).shuffle(a); return a.slice(0, n); }
export function givenOf(seed, key) { return pickBy(seed, key + ':g', GIVEN); }
export function familyOf(seed, key) { return pickBy(seed, key + ':f', FAMILY); }
export function fullName(seed, key) { return givenOf(seed, key) + ' ' + familyOf(seed, key); }

// The clock
export function hourOf(game) { return game && game.clock ? game.clock.hours : 12; }
export function dayName(game) { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Wednesday'; }
export function within(h, span) { return span[0] <= span[1] ? h >= span[0] && h < span[1] : h >= span[0] || h < span[1]; }
const HW = ['midnight', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export function hourWord(h) { const m = Math.round((h % 1) * 60); h = ((Math.floor(h) % 24) + 24) % 24; const w = h === 0 ? 'midnight' : h === 12 ? 'twelve' : HW[h > 12 ? h - 12 : h]; return m === 30 ? 'half past ' + w : m ? w + ' ' + m : w; }
export function spanWords(span) { return span[0] === span[1] || (span[0] === 0 && span[1] === 24) ? 'all hours' : hourWord(span[0]) + ' till ' + hourWord(span[1]); }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }

// The journal and the wallet, safe without them
export function find(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
export function spend(game, kwh, what) { return !game.wallet || game.wallet.spend(kwh, what); }
export function hasItem(game, id) { return !!(game.inv && game.inv.has && game.inv.has(id)); }
export function give(game, id) { if (game.inv && game.inv.give && !hasItem(game, id)) game.inv.give(id); }
export function persist(game) { if (game.story && game.story.persist) game.story.persist(); }
// A tally for the visit (game.save) that stays up: count(game, key, +1) returns the new total
export function tally(game, key, add) { const f = game.flags || (game.flags = {}); f[key] = (f[key] || 0) + (add || 0); return f[key]; }
// A line signed, not spoken (the design: shown as text with a mark, not voiced)
export function signed(line) { return '(signed) ' + line; }

// Pitched sound at a frame point: a hand bell, a tower bell, a horn or a reed (README "Pitched voices")
export function bellAt(game, s, x, y, z, note, o) {
  if (!game || !game.audio || !game.audio.bell || !game.toListener) return;
  const f = s.frame; game.audio.bell(note, Object.assign({ pos: () => game.toListener(f, x, y, z), size: 'hand', vol: 0.8, radius: 5 }, o || {}));
}
export function hornAt(game, s, x, y, z, note, o) {
  if (!game || !game.audio || !game.audio.horn || !game.toListener) return;
  const f = s.frame; game.audio.horn(note, Object.assign({ pos: () => game.toListener(f, x, y, z), kind: 'reed', vol: 0.5, radius: 3, length: 0.4 }, o || {}));
}
export function sfxAt(game, s, name, x, y, z, o) { if (game && game.sfxAt) game.sfxAt(name, s.frame, x, y, z, o); }

// With ?citylog: triangles, lights and working time for one lot (time spent waiting for frames left out)
export function meter(s, game, lot, key, tick) {
  const on = !!(game && game.params && game.params.citylog);
  if (!on) return { tick, done() {} };
  let tris = 0, work = 0, t0 = performance.now(); const l0 = s.lights.length, proto = Object.getPrototypeOf(s);
  s.flush = function (o) { tris += this.g.buf.ni / 3; return proto.flush.call(this, o); };
  return {
    tick: async () => { work += performance.now() - t0; await tick(); t0 = performance.now(); },
    done(extra) { work += performance.now() - t0; delete s.flush; console.log('[carillon-shops] ' + lot.id + ' ' + key + ' front ' + lot.front + ' ' + (lot.x1 - lot.x0).toFixed(1) + 'x' + (lot.z1 - lot.z0).toFixed(1) + (extra ? ' ' + extra : '') + ': ' + Math.round(tris) + ' triangles, ' + (s.lights.length - l0) + ' lights, ' + work.toFixed(1) + ' ms'); },
  };
}

// The keeper as a speaker for game.ui.say: { name, colour }
export function speaker(name, rid) { return { name, colour: rid === 'hands' ? '#c8b8f0' : rid === 'felt' ? '#c8bca8' : rid === 'ringside' ? '#a8bcd8' : rid === 'listening' ? '#e8b8a8' : rid === 'lending' ? '#e8d890' : '#e0ac6c' }; }
