// Tansy's large and extra-large special lots (content/drums/tansy.md, section 5): the kit the house, the copy room,
// the company hall, the packhall and the Dry Hands' room share. Drawn in the lot's own (p, q) through the market kit's
// `local`: p along the front from its low end, q inward from the front line (q = D is the back wall). A local angle `a`
// faces (sin a, cos a) in (p, q): a = 0 faces the back wall, a = PI the street, a = PI / 2 toward +p.
//
// Tansy's habit, which every room here keeps: whatever the player does that the room records is written twice. The
// white copy stays in the room (a flag the room reads when it is built again: K.wroteNow(key)) and the blue copy is
// the player's (K.keep(game, key, words): the centres kit's keepBlue, so the drum keeps one count, tansy_blues).
import { local, bigFront, meter, windowsIn } from '../../places/lots_market_kit.js';
import { say, note } from '../../city/lots.js';
import { keepBlue, pick, spotOf } from './lots_centre_kit.js';
import { TS } from './lots_centre_props.js';
import { deckRadius, DRUM, dropDrift } from '../../core/drum.js';
import { Rng, shadeHex } from '../../core/util.js';
import { GIVEN, FAMILY } from '../../core/content.js';

export const REGION_IDS = ['lines', 'holdings', 'stacks', 'houses', 'stayers', 'faircopy', 'packing'];
// Where the lot stands: one of the seven region ids above (holdings if the plan does not say).
export function regionOf(info) { const id = info.regionId || (info.region && info.region.id) || 'holdings'; return REGION_IDS.indexOf(id) >= 0 ? id : 'holdings'; }
// The hour h falls in [a, b) (b may pass midnight).
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
// The deck's numbers: its number, floor radius, weight in g and in m/s2, the floor's speed round the drum, and how far
// a thing let go at height y lands anti of where it left (metres).
export function deckOf(info) {
  const n = info.d0 || 20, r = deckRadius(n), g = r / DRUM.R;
  return { n, r, g, gms: g * DRUM.G0, V: DRUM.OMEGA * r, drift: (y) => dropDrift(y, r) };
}
// Somebody's name from the drum's lists, by seed and salt; their given name alone.
export function someone(seed, salt) { const G = GIVEN.length ? GIVEN : ['Runa'], F = FAMILY.length ? FAMILY : ['Salo']; return pick(seed, salt, G) + ' ' + pick(seed, salt + 0.5, F); }
export function firstOf(name) { return String(name).split(' ')[0]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
// A line of text broken into lines of about n characters, for a notice.
export function wrapText(text, n) { const out = []; let cur = ''; for (const w of String(text).split(/\s+/)) { if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } if (cur) out.push(cur); return out; }

// ---------------------------------------------------------------------------------------------------------------
// K: what a special's builder knows. label: the kind ('house', 'copyroom' ...), used for the save keys and the log.
//   K.L (the lot kit), K.g, K.s, K.info, K.seed, K.r (Rng), K.rid (region id), K.look (the region's look), K.fin (a
//   front finish from the look), K.shop (a shop palette from the look), K.W, K.D, K.h (hour), K.day ('Tuesday' ...),
//   K.dayN, K.deck (deckOf), K.T (await K.T() between parts; K.T.lap(name) marks a part; K.done() in a finally).
// ---------------------------------------------------------------------------------------------------------------
export function special(s, lot, plan, game, tick, label) {
  const L = local(s, lot), info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const rid = regionOf(info), region = info.region || null, look = (region && region.look) || {};
  const T = meter(s, game, 'tansy-special ' + label + ' ' + lot.id + ' ' + rid + ' W ' + L.W.toFixed(1) + ' D ' + L.D.toFixed(1), tick);
  const clock = game && game.clock, h = clock ? clock.hours : 13, day = clock && clock.dayName ? clock.dayName() : 'Tuesday', dayN = clock ? clock.day : 1;
  const fins = look.fin || [], shops = look.shop || [];
  const fin = fins.length ? Object.assign({}, fins[((info.style || 0) + seed) % fins.length]) : { mat: 'plaster', tint: TS.cream, dado: { h: 1.0, mat: 'paint', tint: TS.carbon }, trim: TS.carbon, door: TS.carbon, curtain: TS.copy };
  const shop = shops.length ? Object.assign({}, shops[((info.style || 0) + seed) % shops.length]) : { wall: TS.cream, dado: TS.carbon, floor: ['terrazzo', '#d8cfba'], frame: TS.carbon, plinth: TS.fern, awning: [TS.copy, TS.cream], sign: [TS.carbon, TS.cream, TS.gold] };
  const tag = String(lot.id).split('/').pop();
  const K = {
    s, g: s.g, L, lot, plan, info, game, seed, r, rid, region, look, fin, shop, W: L.W, D: L.D, h, day, dayN, deck: deckOf(info), T, tag, label,
    felt: (look.felt && look.felt.length ? look.felt : [TS.copy, TS.carbon]).slice(), cloth: (look.cloth && look.cloth.length ? look.cloth : [TS.copy, TS.cream]).slice(),
    K: (look.street && look.street.K) || 3200,
  };
  K.done = () => T.done();
  K.pick = (salt, list) => pick(seed, salt, list);
  // a light: spots may be given { to: [p, y, q], cone: half-angle in radians } (converted to a direction and degrees)
  K.light = (o) => L.light(spotOf(o));
  // the white copy and the blue: key is short and local to this lot
  K.key = (key) => label + '.' + tag + ':' + key;
  K.keep = (gm, key, what) => keepBlue({ info }, gm, K.key(key), what);
  K.wrote = (gm, key) => !!(gm && gm.flags && gm.flags['tansy.copy:' + info.key + ':' + K.key(key)]);
  K.wroteNow = (key) => K.wrote(game, key);
  // a count the room keeps for the visit (saved): read when built, bumped by the player
  K.count = (gm, key) => (gm && gm.flags && gm.flags['tansy.n:' + info.key + ':' + K.key(key)]) || 0;
  K.bump = (gm, key, by) => { if (!gm || !gm.flags) return 0; const k = 'tansy.n:' + info.key + ':' + K.key(key); gm.flags[k] = (gm.flags[k] || 0) + (by || 1); if (gm.story && gm.story.persist) gm.story.persist(); return gm.flags[k]; };
  K.act = (p, y, q, radius, prompt, onUse, o) => L.interact(Object.assign({ p, q, y, radius, prompt, onUse }, o || {}));
  K.say = (gm, who, lines) => say(gm, who, lines);
  K.note = (gm, text, kind) => note(gm, text, kind);
  K.find = (gm, id, term) => { if (!gm.journal) return; if (id && gm.journal.find) gm.journal.find(id); if (term && gm.journal.custom) gm.journal.custom(term); };
  K.sfx = (gm, name, p, y, q, o) => L.sfx(gm, name, p, y, q, o);
  // a pitched stroke at a point (README "Pitched voices"): a hand bell by default
  K.bell = (gm, nt, p, y, q, o) => { if (!gm.audio || !gm.audio.bell || !gm.toListener) return; const c = L.P(p, q), f = s.frame; gm.audio.bell(nt, Object.assign({ pos: () => gm.toListener(f, c[0], y, c[1]), size: 'hand', vol: 0.8, radius: 6 }, o || {})); };
  // the player's (p, q), or null
  K.where = (gm) => { const pl = gm.player; if (!pl || pl.frame !== s.frame) return null; const o = L.o, f = lot.front, x = pl.pos.x, z = pl.pos.z; return f === 'n' ? [x - lot.x0, z - lot.z0] : f === 's' ? [x - lot.x0, lot.z1 - z] : f === 'w' ? [z - lot.z0, x - lot.x0] : [z - lot.z0, lot.x1 - x]; };
  // the room's zone over (p0, q0)-(p1, q1), up to top. o: { id, place, name, sub, ambience, reverb, sound, env, top }
  // A room taller than one deck (a gallery, a fly tower) is open through the decks it rises into, as a court is: else
  // the city draws one deck at a time and from up on a gallery the floor below would vanish.
  K.zone = (p0, q0, p1, q1, o) => { const b = L.B(p0, q0, p1, q1); if ((o.top || 0) > 4.5 && s.court && !K.courted) { K.courted = true; s.court(lot.x0, lot.z0, lot.x1, lot.z1); } return s.zoneBox({ id: lot.id + (o.id ? ':' + o.id : ''), place: o.place, box: [b[0], -0.5, b[1], b[2], o.top || 3.4, b[3]], name: o.name, sub: o.sub, ambience: o.ambience || 'hall', reverb: o.reverb || 'room', cell: info.key, sound: o.sound, env: o.env, headroom: o.headroom || ((o.top || 3.4) > 3.6 ? o.top - 0.4 : undefined) }); };
  return K;
}

// The street front of a special: the region's own finish, a wide door, tall windows (glass, so a shut room is seen
// through them), the name over the door, and the inside face to the room's height.
// o: { door: [p0, w, h], wins (or winW, gap), sill, top, inner: { tint, dado, mat }, fascia: { text, sub, palette }, hInner, frame, glow }
export async function front(K, o) {
  const W = K.W, dw = o.door, gap = o.gap || 1.2, ww = o.winW || 1.6;
  const wins = o.wins || windowsIn(0.9, dw[0] - 0.9, ww, gap).concat(windowsIn(dw[0] + dw[1] + 0.9, W - 0.9, ww, gap));
  const fin = Object.assign({}, K.fin, o.fin || {});
  const pal = (o.fascia && o.fascia.palette) || K.shop.sign || [TS.carbon, TS.cream, TS.gold];
  const res = await bigFront(K.L, K.lot, { door: dw, wins, sill: o.sill, top: o.top, fin, inner: o.inner || { tint: K.shop.wall || TS.cream, dado: fin.dado || null }, hInner: o.hInner || 3.4, frame: o.frame || fin.trim || TS.carbon,
    fascia: o.fascia ? Object.assign({ kind: 'fascia', palette: pal }, o.fascia) : null, fasciaW: o.fasciaW, glow: o.glow }, K.T);
  return Object.assign({ wins, fin }, res);
}

// A notice in two copies, as everywhere in Tansy: the white one pinned at (p, y, q) facing dir, the blue copy beside
// it a little lower, along the wall. spec: { title, lines, hand }. o: { w, h, side: +1 | -1 }
export function pair(K, spec, p, y, q, dir, o) {
  const w = (o && o.w) || 0.34, h = (o && o.h) || 0.44, sd = (o && o.side) || 1, gap = w + 0.06;
  const along = dir[1] !== 0;
  K.L.sign(Object.assign({ kind: 'notice' }, spec), p, y, q, dir, { w, h });
  K.L.sign(Object.assign({ kind: 'notice', paper: '#c3cbe0', palette: ['copy'] }, spec), along ? p + sd * gap : p, y - 0.05, along ? q : q + sd * gap, dir, { w, h });
}

// The night lamp of a shut room: one low warm light near the door so the room reads through the glass as kept,
// not abandoned. at: [p, y, q] in the lot.
export function nightLamp(K, at, o) {
  return K.light(Object.assign({ at, type: 'point', color: '#ffd3a0', power: 0.7, range: 6, lamp: false, clip: K.L.clip(0, -0.3, 0, K.W, 3.6, K.D, 0.05) }, o || {}));
}

// A cheap work pace for people: a 'work' spot with tags, and a path to it from a point already on the room's walkways.
export function workAt(K, p, q, a, tags, from) {
  K.L.spot('work', p, 0, q, a, { tags });
  if (from) K.L.path([from, [p - Math.sin(a) * 0.7, q - Math.cos(a) * 0.7]], { width: 0.9 });
}
void shadeHex;
