// A small kit shared by Sloe's two landmarks of sound, the Din (lm_horns*.js) and Hush (lm_hush*.js): time and journal
// helpers, seats, crowd magnets, a bed of our own per zone, the named people's spots, meshes that move, chalk boards
// painted into the atlas and redrawn, a cab berth, and a band that plays real pitches (game.audio.horn).
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { sign } from '../../world/signs.js';

export const PI = Math.PI;
export const tick = () => new Promise((res) => { let done = false; const go = () => { if (!done) { done = true; res(); } }; requestAnimationFrame(go); setTimeout(go, 40); });

export function hours(game) { return game && game.clock ? game.clock.hours : 13; }
export function dayNo(game) { return game && game.clock ? game.clock.day || 1 : 1; }
export function dayName(game) { try { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Thursday'; } catch (e) { return 'Thursday'; } }
// [a, b) in hours; b may pass midnight
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
export function toast(game, text, kind, dur) { if (game.ui) game.ui.toast(text, { kind: kind || 'info', dur: dur || 6 }); }
export async function say(game, who, lines) { if (!game.ui) return; game.busy++; try { await game.ui.say(who, Array.isArray(lines) ? lines : [lines]); } finally { game.busy--; } }
export async function choose(game, who, prompt, options) { if (!game.ui) return options.length ? options[0].value : null; game.busy++; try { return await game.ui.choose(who, prompt, options); } finally { game.busy--; } }
export function sfx(game, name, f, x, y, z, o) { if (game.audio && game.sfxAt) game.sfxAt(name, f, x, y, z, o); }
export function find(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
export function persist(game) { if (game.story && game.story.persist) game.story.persist(); }
// set a flag; true the first time
export function flag(game, key, v) { if (!game.flags) return false; const was = !!game.flags[key]; game.flags[key] = v === undefined ? true : v; persist(game); return !was; }
export function has(game, id) { return !!(game.inv && game.inv.has && game.inv.has(id)); }
export function give(game, id) { if (game.inv && game.inv.give && !has(game, id)) { game.inv.give(id); return true; } return false; }
export function pick(list, k) { return list[((k % list.length) + list.length) % list.length]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }

// A seat the player can take (yaw: the way the seat faces, prop convention, 0 toward +z).
export function seat(s, x, y, z, yaw, label, o = {}) {
  return s.interact({ x, y: y + 0.55, z, radius: o.radius || 0.9,
    prompt: (game) => (game.player.seat ? 'Stand up' : label),
    onUse(game) {
      const p = game.player; if (p.seat) { p.stand(); if (o.onStand) o.onStand(game); return; }
      p.sit({ x, y, z, yaw: PI - yaw, eye: o.eye || 1.12 }); p.yaw = PI - yaw; p.pitch = o.pitch || -0.12;
      if (o.onSit) o.onSit(game);
    } });
}

// Crowd magnets: the frame's people are drawn to a place's zones at these hours while this scope lives.
// { day (0 every day), from, to, place, k }
export function magnets(game, s, list) {
  const M = game.people && game.people.magnets; if (!M || !list.length) return;
  for (const m of list) M.push(m);
  s.onDispose(() => { for (const m of list) { const i = M.indexOf(m); if (i >= 0) M.splice(i, 1); } });
}

// ---------------------------------------------------------------------------------------------------------------
// A bed of our own. While the player stands in one of `zones`, pick(game, zone) names one of `beds`: the zone's
// ambience is rebuilt with that entry's sound laid over the drum's (the fields of a region's `sound`: crowd, talk,
// bright, level, add [...], beds). force(k) holds one for a set piece; release() lets pick choose again.
// ---------------------------------------------------------------------------------------------------------------
export function zoneBed(s, game, tag, zones, beds, pickFn) {
  let applied = null, acc = 1, forced = null;
  const regions = {};
  for (const k in beds) regions[k] = { id: tag + ':' + k, sound: beds[k].sound || {} };
  const st = {
    get now() { return applied; },
    force(k, fade) { forced = k; st.fade = fade === undefined ? 1.2 : fade; acc = 1; },
    release(fade) { forced = null; st.fade = fade === undefined ? 1.5 : fade; acc = 1; },
    fade: null,
  };
  s.every((dt, gm) => {
    acc += dt; if (acc < 0.25) return; acc = 0;
    const z = gm.zone, inside = !!(z && zones.indexOf(z.id) >= 0);
    if (!inside) { applied = null; return; }
    const k = forced || pickFn(gm, z);
    if (!k || !beds[k] || k === applied) return;
    const f = st.fade !== null ? st.fade : (applied ? 1.4 : 0.5);
    applied = k; st.fade = null;
    if (gm.audio) { gm.audio.ambience(beds[k].bed || z.ambience || 'quiet', { fade: f, region: regions[k] }); if (beds[k].room) gm.audio.reverb(beds[k].room); }
  });
  return st;
}

// ---------------------------------------------------------------------------------------------------------------
// A named person's place: a spot reserved for them (who), and a talk prompt there for when the people sim has not
// brought them (the sim gives everyone present a talk prompt of its own, so this one stands aside while they stand
// near). The conversation is the story builder's: game.story.talk(castId).
// ---------------------------------------------------------------------------------------------------------------
export function castSpot(s, castId, short, type, x, y, z, yaw, o = {}) {
  s.spot(type, x, y, z, yaw, { who: castId, tags: o.tags || [] });
  const f = s.frame;
  const here = (game) => {
    const p = game.people && game.people.byId ? game.people.byId(castId) : null;
    if (!p) return false;
    const pf = p.frame && p.frame.id ? p.frame.id : p.frame;
    return p.present && pf === f.id && Math.hypot(p.x - x, p.z - z) < 4 && Math.abs(p.y - y) < 2.5;
  };
  s.interact({ x, y: y + 1.45, z, radius: o.radius || 1.6, kind: 'talk',
    prompt: () => 'Talk to ' + short,
    enabled: (game) => (o.when ? o.when(game) : true) && !here(game),
    onUse: (game) => { if (game.story && game.story.talk) return game.story.talk(castId); return say(game, short, ['They nod.']); } });
}

// ---------------------------------------------------------------------------------------------------------------
// Meshes of our own (they can move): a Geo drawn about the origin, put in the world at `at` (frame coordinates).
// Returns { mesh, origin (an array you may change), base, hide(b) }.
// ---------------------------------------------------------------------------------------------------------------
export function ownMesh(s, draw, at, o = {}) {
  const W = s.world, G = new Geo(new MeshBuf(1024, 2048));
  draw(G);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), o.glow ? W.fwdMats.glow : W.mats.opaque);
  if (o.glow) mesh.renderOrder = 2;
  const origin = at.slice();
  W.addRenderable(mesh, { frame: s.frame, origin, center: o.center || [0, 0, 0], radius: o.radius || 3, far: o.far || 120, caster: false, forward: !!o.glow, scope: s });
  s.meshes.push(mesh);
  return { mesh, origin, base: at.slice(), hide(b) { mesh.userData.hidden = !!b; } };
}
// Turn one of those meshes about y (yaw) and tilt it about its own x (pitch), keeping its origin.
export function orient(m, yaw, pitch) {
  if (!m) return;
  const e = m.mesh.matrixWorld.elements, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch || 0), sp = Math.sin(pitch || 0);
  // R = Ry(yaw) * Rx(pitch), written as the world reads it (the transpose)
  e[0] = cy; e[1] = 0; e[2] = -sy;
  e[4] = sy * sp; e[5] = cp; e[6] = cy * sp;
  e[8] = sy * cp; e[9] = -sp; e[10] = cy * cp;
}

// Swing one of those meshes about the frame's z axis through its origin (a baffle hung across x shivering).
export function roll(m, a) {
  if (!m) return;
  const e = m.mesh.matrixWorld.elements, c = Math.cos(a), s = Math.sin(a);
  e[0] = c; e[1] = s; e[2] = 0; e[4] = -s; e[5] = c; e[6] = 0; e[8] = 0; e[9] = 0; e[10] = 1;
}

// ---------------------------------------------------------------------------------------------------------------
// Chalk on slate, painted into the atlas: a title and lines in a hand, white or red (a line that starts with '*' is
// written in red chalk). Returns a board you can rewrite: { rect, write(title, lines) }.
// ---------------------------------------------------------------------------------------------------------------
const HAND = "'Caveat', 'Segoe Script', cursive", CAPS = "'Barlow Condensed', 'Arial Narrow', sans-serif";
export function paintChalk(c, w, h, title, lines, o = {}) {
  c.fillStyle = o.ground || '#2e3438'; c.fillRect(0, 0, w, h);
  // the slate's own grey clouds, where it has been wiped
  for (let i = 0; i < 26; i++) { const x = (i * 97) % w, y = (i * 53) % h; c.fillStyle = 'rgba(236,234,224,' + (0.02 + (i % 4) * 0.008) + ')'; c.beginPath(); c.ellipse(x, y, w * 0.12, h * 0.07, (i % 5) * 0.6, 0, PI * 2); c.fill(); }
  if (o.frame !== false) { c.strokeStyle = o.frameCol || '#c9b48a'; c.lineWidth = Math.max(6, w * 0.018); c.strokeRect(c.lineWidth / 2, c.lineWidth / 2, w - c.lineWidth, h - c.lineWidth); }
  const pad = w * 0.06, all = (title ? [title] : []).concat(lines || []), n = Math.max(1, all.length);
  const lh = Math.min((h - pad * 2) / n, o.max || h * 0.3);
  c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  let y = (h - lh * n) / 2 + lh / 2;
  for (let i = 0; i < all.length; i++) {
    let t = all[i], red = false; if (t.charAt(0) === '*') { red = true; t = t.slice(1); }
    const isTitle = title && i === 0, size = lh * (isTitle ? 0.8 : 0.7);
    c.font = (isTitle ? '600 ' : '500 ') + Math.round(size) + 'px ' + (o.caps ? CAPS : HAND);
    let s = size; while (s > 8 && c.measureText(t).width > w - pad * 2) { s -= 2; c.font = (isTitle ? '600 ' : '500 ') + Math.round(s) + 'px ' + (o.caps ? CAPS : HAND); }
    c.fillStyle = red ? '#d0604f' : (o.ink || '#eceae0');
    c.fillText(t, o.align === 'left' ? pad : w / 2, y);
    if (isTitle && o.rule !== false) { c.fillStyle = 'rgba(236,234,224,0.45)'; c.fillRect(w * 0.18, y + lh * 0.42, w * 0.64, Math.max(2, h * 0.006)); }
    y += lh;
  }
}
export function chalkBoard(game, key, pw, ph, title, lines, o = {}) {
  if (!game.atlas) return null;
  const B = { title, lines, rect: null };
  B.rect = game.atlas.add(pw, ph, (c, w, h) => paintChalk(c, w, h, B.title, B.lines, o), key);
  B.write = (t, l) => { B.title = t; B.lines = l; if (game.atlas.redraw && B.rect) game.atlas.redraw(B.rect, (c, w, h) => paintChalk(c, w, h, B.title, B.lines, o)); };
  return B;
}
// Put an atlas rect on a quad, centred at (x, y, z), w by h, facing as sign() does: 'Z' toward +z, 'z' toward -z,
// 'X' toward +x, 'x' toward -x. rect: an atlas rect, or a board from chalkBoard.
export function atlasQuad(s, R, x, y, z, w, h, face, o = {}) {
  const r = R && R.rect ? R.rect : R; if (!r) return;
  const g = s.g, uv = [r.u0, r.v1, r.u1, r.v0], hw = w / 2, hh = h / 2;
  g.atlas(r.page, { rough: 0.6, emissive: o.emissive || 0 });
  if (face === 'Z') g.quad([x - hw, y - hh, z], [x + hw, y - hh, z], [x + hw, y + hh, z], [x - hw, y + hh, z], { uv });
  else if (face === 'z') g.quad([x + hw, y - hh, z], [x - hw, y - hh, z], [x - hw, y + hh, z], [x + hw, y + hh, z], { uv });
  else if (face === 'X') g.quad([x, y - hh, z + hw], [x, y - hh, z - hw], [x, y + hh, z - hw], [x, y + hh, z + hw], { uv });
  else g.quad([x, y - hh, z - hw], [x, y - hh, z + hw], [x, y + hh, z + hw], [x, y + hh, z - hw], { uv });
  s.flush({ tier: o.tier || 's', cast: false });
}
// A chalk slate on a wall in our own hand, big enough to read: a board painted at 300 px a metre and put on a quad.
export function chalkNote(s, game, key, title, lines, x, y, z, w, h, face, o = {}) {
  const B = chalkBoard(game, key, Math.min(1024, Math.round(w * 300)), Math.min(1024, Math.round(h * 300)), title, lines, o);
  if (!B) return null;
  const g = s.g, fx = face === 'X' ? 1 : face === 'x' ? -1 : 0, fz = face === 'Z' ? 1 : face === 'z' ? -1 : 0;
  atlasQuad(s, B, x + fx * 0.006, y, z + fz * 0.006, w, h, face, { emissive: o.emissive || 0.04 });
  return B;
}
// A ceiling quad facing down (-y) over [x0, x1] x [z0, z1] at height y, the picture's top toward -z.
export function atlasCeil(s, r, x0, z0, x1, z1, y, o = {}) {
  if (!r) return;
  const g = s.g, uv = [r.u0, r.v1, r.u1, r.v0];
  g.atlas(r.page, { rough: 0.7, emissive: o.emissive || 0 });
  g.quad([x1, y, z1], [x0, y, z1], [x0, y, z0], [x1, y, z0], { uv });
}

// ---------------------------------------------------------------------------------------------------------------
// A cab berth in a wall, facing into the room by yaw (0: toward +z, PI/2: toward +x ...), its foot centred at (x, y, z)
// on the wall's face. o: { id (cab stop), label, sub, frame (brass or a colour), felt }
// ---------------------------------------------------------------------------------------------------------------
export function berth(s, x, y, z, yaw, o = {}) {
  const g = s.g, w = 1.4, fr = o.frame || '#b8913a', cy = Math.cos(yaw), sy = Math.sin(yaw);
  const P = (u, v) => [x + u * cy + v * sy, z - u * sy + v * cy];      // u along the wall, v out of it
  g.at(x, y, z, yaw);
  g.mat('slate', '#2e3438'); g.box(-w / 2 - 0.4, 0, -0.1, w / 2 + 0.4, 2.95, 0.1, { faces: 'xXZY' });
  g.mat('cast', fr, { rough: -0.15 }); g.box(-w / 2 - 0.08, 0, 0.1, -w / 2, 2.4, 0.16); g.box(w / 2, 0, 0.1, w / 2 + 0.08, 2.4, 0.16); g.box(-w / 2 - 0.08, 2.32, 0.1, w / 2 + 0.08, 2.4, 0.16);
  g.mat('felt', o.felt || '#4a4f6b'); g.box(-w / 2, 0.02, 0.1, -0.01, 2.32, 0.13); g.box(0.01, 0.02, 0.1, w / 2, 2.32, 0.13);
  g.mat('cast', '#1f2230'); for (const u of [-0.12, 0.12]) g.box(u - 0.015, 0.9, 0.13, u + 0.015, 1.3, 0.15);
  g.mat('diffuser', '#ffd9a0', { emissive: 3, lamp: true }); g.box(-0.28, 2.5, 0.1, 0.28, 2.58, 0.14);
  g.mat('cast', '#2a2a2a'); g.box(w / 2 + 0.16, 1.05, 0.1, w / 2 + 0.32, 1.3, 0.17, { bevel: 0.01 });
  g.mat('diffuser', '#d8b46a', { emissive: 2 }); g.cyl(w / 2 + 0.24, 1.16, 0.175, 0.03, 0.012, { segs: 8 });
  g.pop();
  s.flush({ tier: 's' });
  const a = P(-w / 2 - 0.4, -0.25), b = P(w / 2 + 0.4, 0.17);
  s.solid(Math.min(a[0], b[0]), y, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y + 2.95, Math.max(a[1], b[1]));
  const sp = P(0, 0.12), face = Math.abs(sy) > 0.7 ? (sy > 0 ? 'X' : 'x') : (cy > 0 ? 'Z' : 'z');
  sign(s, { kind: 'plate', text: o.label || 'CABS', sub: o.sub || '' }, sp[0], y + 2.76, sp[1], { face, w: 1.6, h: 0.26, glow: 0.8 });
  const q = P(0, 0.8);
  s.interact({ x: q[0], y: y + 1.2, z: q[1], radius: 1.5, prompt: 'Call a cab', onUse: (gm) => { sfx(gm, 'berth-door', s.frame, x, y + 1.2, z); if (gm.cab) gm.cab.open(o.id); } });
}

// ---------------------------------------------------------------------------------------------------------------
// The Din's tune, in the drum's key (E aeolian): eight bars of four beats for four sections. Notes are
// [beat, midi, beats]. Heralds carry the tune, trombones answer off the beat, the long horns hold the chord, the
// tubas walk the roots. Every horn is pitched for its length in this air.
// ---------------------------------------------------------------------------------------------------------------
const H = [
  [[0, 64, 1], [1, 67, 1], [2, 71, 1.5], [3.5, 69, 0.5]], [[0, 67, 1], [1, 64, 1], [2, 62, 2]],
  [[0, 60, 1], [1, 64, 1], [2, 67, 1], [3, 72, 1]], [[0, 71, 2], [2, 69, 1], [3, 66, 1]],
  [[0, 64, 1], [1, 67, 1], [2, 71, 1], [3, 76, 1]], [[0, 74, 1.5], [1.5, 71, 0.5], [2, 67, 2]],
  [[0, 69, 1], [1, 66, 1], [2, 62, 1], [3, 66, 1]], [[0, 64, 3]],
];
const ROOT = [40, 40, 36, 38, 40, 43, 38, 40], THIRD = [55, 55, 52, 54, 55, 59, 54, 55], FIFTH = [47, 47, 43, 45, 47, 50, 45, 47];
export const TUNE = {
  bpm: 104, bars: 8,
  part(sec, i) {
    const k = i % 8;
    if (sec === 'heralds') return H[k];
    if (sec === 'trombones') return [[1, THIRD[k], 0.6], [2.5, THIRD[k] + 4 - (k % 2) * 1, 0.4], [3, THIRD[k], 0.8]];
    if (sec === 'longhorns') return [[0, ROOT[k] + 12, 3.8], [0, FIFTH[k] + 12, 3.8]];
    if (sec === 'tubas') return [[0, ROOT[k] - 12 < 24 ? ROOT[k] : ROOT[k] - 12, 1.4], [2, FIFTH[k] - 12 < 24 ? FIFTH[k] : FIFTH[k] - 12, 1.4]];
    return [];
  },
};
export const SECTION_KIND = { heralds: 'horn', trombones: 'slide', longhorns: 'horn', tubas: 'horn' };
// A band at fixed places: posOf(sec) -> [x, y, z] in frame f. playBar(i, secs, o) schedules one bar now (+ o.delay)
// and returns how long the bar lasts. o: { vol, delay, detune (semitones off, for a band tuning), chorus }
export function bandPlayer(game, f, posOf) {
  const beat = 60 / TUNE.bpm;
  const pos = {};
  for (const sec of ['heralds', 'trombones', 'longhorns', 'tubas']) { const p = posOf(sec); pos[sec] = () => game.toListener(f, p[0], p[1], p[2]); }
  return {
    beat, barLen: beat * 4,
    playBar(i, secs, o = {}) {
      const A = game.audio; if (!A || !A.horn) return beat * 4;
      const vol = o.vol === undefined ? 1 : o.vol, d0 = o.delay || 0;
      for (const sec of secs) {
        const kind = SECTION_KIND[sec], v = vol * (sec === 'tubas' ? 1.25 : sec === 'heralds' ? 0.8 : 0.9);
        for (const n of TUNE.part(sec, i)) {
          const det = o.detune ? (o.detune * (((n[1] * 7 + i * 3) % 5) - 2) / 2) : 0;
          A.horn(n[1] + det, { pos: pos[sec], vol: v, length: Math.max(0.25, n[2] * beat * 0.92), kind, delay: d0 + n[0] * beat, radius: sec === 'tubas' ? 9 : 6 });
          if (o.chorus) A.horn(n[1] + det + 0.07, { pos: pos[sec], vol: v * 0.55, length: Math.max(0.25, n[2] * beat * 0.9), kind, delay: d0 + n[0] * beat + 0.02, radius: 6 });
        }
      }
      return beat * 4;
    },
    note(sec, m, len, o = {}) { const A = game.audio; if (A && A.horn) A.horn(m, { pos: pos[sec], vol: o.vol === undefined ? 1 : o.vol, length: len, kind: o.kind || SECTION_KIND[sec], delay: o.delay || 0, radius: o.radius || 6, from: o.from, glide: o.glide }); },
  };
}
