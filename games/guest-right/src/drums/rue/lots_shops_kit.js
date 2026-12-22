// Rue's shops and block rooms (shop.blightbar, shop.skates, room.rotaroom, room.dayroom): what they share. Where a lot
// stands (its region, band, hours), keepers' and regulars' names from Rue's lists, the design's palette
// (content/drums/rue.md, section 2), the clock, the journal, sound, a mesh of its own for what changes while the player
// watches, and a meter for ?citylog. Walls, frames and fascias take the region's shop palettes (PALETTES).
import * as THREE from 'three';
import { PALETTES, say } from '../../city/lots.js';
import { Rng, hashStr } from '../../core/util.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';

// The palette of section 2, and the dress colours of the same section
export const RUE = {
  cream: '#dcd5c4', white: '#f6f2e8', grey: '#8b8476', black: '#24221f', leaf: '#7c988e', deep: '#3e574f', flower: '#d6c247',
  slate: '#5c6570', fallow: '#8c6b4c', tile: '#e2e7da', plum: '#6e2c5a', pink: '#d9579b', lilac: '#b4aec0', rose: '#b99a92',
  navy: '#2f3b52', oat: '#cbbf9f', denim: '#4f6b8a', kwhite: '#eef0e8', charcoal: '#2b2b2e', steel: '#a9aaa6', chalk: '#ece8dc',
};
export const REGIONS = ['fallows', 'lodgings', 'kitchens', 'shifts', 'middlings', 'stillwater', 'handsels'];
// Lid glazes: plain, mended, never quite matching
export const LIDS = ['#3e574f', '#7c988e', '#dcd5c4', '#8b8476', '#d6c247', '#5c6570', '#b99a92', '#24221f'];
export const GLAZES = ['#eef0e8', '#dcd5c4', '#e2e7da', '#cbbf9f', '#f6f2e8', '#b4aec0'];

// Where a lot stands: the region id, its tags and look, the band, the deck's weight
export function where(plan, fallback) {
  const info = plan.info || {}, reg = info.region || null;
  let rid = info.regionId || (reg && reg.id) || fallback || 'middlings';
  if (REGIONS.indexOf(rid) < 0) rid = fallback || 'middlings';
  return { info, rid, reg, tags: (reg && reg.tags) || [], band: info.band === 'high' || info.band === 'low' ? info.band : 'middle', g: info.g || 1 };
}
export function palOf(r) { return PALETTES[r.i(0, PALETTES.length - 1)]; }
export function rngOf(seed, key) { return new Rng(((seed >>> 0) ^ hashStr(String(key))) >>> 0); }
export function pickBy(seed, key, list) { return list[rngOf(seed, key).i(0, list.length - 1)]; }
export function pickN(seed, key, list, n) { const a = list.slice(); rngOf(seed, key).shuffle(a); return a.slice(0, n); }
function names(W, k, base) { const n = W && W.reg && W.reg.names && W.reg.names[k]; return n && n.length ? n : base; }
export function givenOf(seed, key, W) { return pickBy(seed, key + ':g', names(W, 'GIVEN', GIVEN)); }
export function familyOf(seed, key, W) { return pickBy(seed, key + ':f', names(W, 'FAMILY', FAMILY)); }
export function fullName(seed, key, W) { return givenOf(seed, key, W) + ' ' + familyOf(seed, key, W); }
// "{name}" and the like filled from an object
export function fill(t, o) { return t.replace(/\{(\w+)\}/g, (m, k) => (o[k] !== undefined ? o[k] : m)); }
export function fillAll(list, o) { return list.map((t) => fill(t, o)); }

// The clock
export function hourOf(game) { return game && game.clock ? game.clock.hours : 12; }
export function dayOf(game) { return game && game.clock ? game.clock.day : 1; }
export function dayName(game) { try { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Tuesday'; } catch (e) { return 'Tuesday'; } }
export function within(h, span) { return span[0] <= span[1] ? h >= span[0] && h < span[1] : h >= span[0] || h < span[1]; }
export function hhmm(h) { const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
const HW = ['midnight', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export function hourWord(h) { const m = Math.round((h % 1) * 60); h = ((Math.floor(h) % 24) + 24) % 24; const w = h === 0 ? 'midnight' : h === 12 ? 'noon' : HW[h > 12 ? h - 12 : h]; return m === 30 ? 'half past ' + w : m ? hhmm(h + m / 60) : w; }
export function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

// The journal and the wallet, safe without them
export function find(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
export function spend(game, kwh, what) { return !game.wallet || game.wallet.spend(kwh, what); }
export function canPay(game, kwh) { return !game.wallet || game.wallet.kwh + 1e-6 >= kwh; }
export function persist(game) { if (game.story && game.story.persist) game.story.persist(); }
// A tally for the visit (game.flags is this drum's save) that stays up: tally(game, key, +1) returns the new total
export function tally(game, key, add) { const f = game.flags || (game.flags = {}); f[key] = (f[key] || 0) + (add || 0); return f[key]; }
export function flag(game, key, v) { const f = game.flags || (game.flags = {}); if (v !== undefined) f[key] = v; return f[key]; }

// Sound at a frame point
export function sfxAt(game, s, name, x, y, z, o) { if (game && game.sfxAt) game.sfxAt(name, s.frame, x, y, z, o); }
export function bellAt(game, s, x, y, z, note, o) {
  if (!game || !game.audio || !game.audio.bell || !game.toListener) return;
  const f = s.frame; game.audio.bell(note, Object.assign({ pos: () => game.toListener(f, x, y, z), size: 'hand', vol: 0.5, radius: 5 }, o || {}));
}
// A keeper as a speaker for game.ui.say
export function speaker(name, rid) {
  const c = { fallows: '#d8e0c8', lodgings: '#e8d870', kitchens: '#c8e0d0', shifts: '#e8a8d0', middlings: '#e0d8c8', stillwater: '#d0c8e8', handsels: '#e8c8c0' };
  return { name, colour: c[rid] || '#FFD9A0' };
}
export function talk(game, who, lines) { return say(game, who, lines); }
// a whispered line, shown as whispered
export function hush(lines) { return lines.map((l) => (l.startsWith('(') ? l : '(whispered) ' + l)); }

// A mesh of its own for what changes while the player watches (a sleeper under a blanket, a wheel at a turn, a basket
// down in the oil). F: the frame from frameOf; (lx, y, q) the pivot in lot-local terms; draw(g) draws about the pivot
// in lot-local terms with the pivot at the origin. Returns { hide(b), lift(dy) } or null when nothing was drawn.
export function mover(s, F, lx, y, q, draw, o) {
  o = o || {};
  const Wd = s.world, c = F.L(lx, q), G = new Geo(new MeshBuf(256, 512));
  G.at(0, 0, 0, F.th); draw(G); G.pop();
  if (!G.buf.ni) return null;
  s._rueMv = (s._rueMv || 0) + G.buf.ni / 3;
  const mesh = new THREE.Mesh(G.buf.toGeometry(s.managed), Wd.mats.opaque);
  const origin = [c[0], y, c[1]];
  Wd.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 1.5, far: o.far || 40, caster: false, scope: s });
  s.meshes.push(mesh);
  const u = mesh.userData; if (o.hidden) u.hidden = true;
  return { hide(b) { u.hidden = !!b; }, lift(dy) { u.origin[1] = y + dy; }, get hidden() { return !!u.hidden; } };
}

// A light that can be eased up and down while the player stands there: returns { set(k) } (k a multiple of power)
export function dimmer(l) { const base = l && l.color ? l.color.slice() : null; return { set(k) { if (!base) return; l.color[0] = base[0] * k; l.color[1] = base[1] * k; l.color[2] = base[2] * k; } }; }

// With ?citylog: triangles, lights and working time for one lot (time spent waiting for frames left out)
export function meter(s, game, lot, key, tick) {
  const on = !!(game && game.params && game.params.citylog);
  if (!on) return { tick, done() {} };
  let tris = 0, work = 0, t0 = performance.now(); const l0 = s.lights.length, mv0 = s._rueMv || 0, proto = Object.getPrototypeOf(s);
  s.flush = function (o) { tris += this.g.buf.ni / 3; return proto.flush.call(this, o); };
  return {
    tick: async () => { work += performance.now() - t0; await tick(); t0 = performance.now(); },
    done(extra) { work += performance.now() - t0; delete s.flush; console.log('[rue-shops] ' + lot.id + ' ' + key + ' front ' + lot.front + ' ' + (lot.x1 - lot.x0).toFixed(1) + 'x' + (lot.z1 - lot.z0).toFixed(1) + (extra ? ' ' + extra : '') + ': ' + Math.round(tris + (s._rueMv || 0) - mv0) + ' triangles, ' + (s.lights.length - l0) + ' lights, ' + work.toFixed(1) + ' ms'); },
  };
}
