// Kittiwake's shops and rooms (shop.bulbs, shop.cobbler, shop.seconds, room.shoes, room.turndesk): shared parts.
// Bulbs with click lids, shoes tied in pairs by the laces, bolts of Long Shed cloth on end, and the props built from
// them (kittiwake.*). Colours of walls and frames come from the region's shop palettes (PALETTES, CLOTH); the bird
// colours of the Pattern Book (kingfisher, goldfinch ...) are the drum's own and are used for linings, lids and tags.
import { defineProp } from '../../world/props.js';
import { PALETTES } from '../../city/lots.js';
import { CLOTH } from '../../places/street_parts.js';
import { Rng, shadeHex, hashStr } from '../../core/util.js';
import { GIVEN, FAMILY } from '../../core/content.js';

// The Pattern Book's colours (content/drums/kittiwake.md, section 2)
export const BIRD = {
  wingtip: '#1e2328', slate: '#5e6b78', pale: '#d6dde6', under: '#fbfdff', mist: '#b9c2cc', kingfisher: '#1d6fa5', goldfinch: '#e3b52e',
  robin: '#c65a32', fawn: '#b49283', jay: '#3f6fc0', greenfinch: '#6f8f3a', rose: '#c47a8a', cord: '#e8e2d0', red: '#e8563a', ash: '#c9b896', charcoal: '#2b3138',
};
export const LININGS = [BIRD.kingfisher, BIRD.goldfinch, BIRD.robin, BIRD.jay, BIRD.greenfinch, BIRD.rose, BIRD.red, BIRD.fawn];
// Cloth names a seconds bin or a lid might carry, with the colour
export const CLOTHS = [
  ['kingfisher shot', BIRD.kingfisher], ['jay bar', BIRD.jay], ['goldfinch chevron', BIRD.goldfinch], ['robin graded', BIRD.robin],
  ['greenfinch', BIRD.greenfinch], ['bullfinch rose', BIRD.rose], ['jay fawn', BIRD.fawn], ['grey on grey', BIRD.slate], ['red tape', BIRD.red], ['net cream', BIRD.cord],
];

// Where a lot stands: the region's id ('common', 'shed', 'league', 'loft', 'night', 'terrace'), its tags, the band.
export function where(plan) {
  const info = plan.info || {}, reg = info.region || null;
  return { info, rid: info.regionId || (reg && reg.id) || 'common', tags: (reg && reg.tags) || [], band: info.band === 'high' || info.band === 'low' ? info.band : 'middle' };
}
// The region's shop palette and its lining colours, chosen by seed (live tables: the region's look is applied while building)
export function palOf(r) { return PALETTES[r.i(0, PALETTES.length - 1)]; }
export function clothOf(r, n) { const a = CLOTH.slice(); r.shuffle(a); while (a.length < n) a.push(LININGS[a.length % LININGS.length]); return a.slice(0, n); }
export function personName(seed, key) { const r = new Rng((seed ^ hashStr(key)) >>> 0); return GIVEN[r.i(0, GIVEN.length - 1)]; }
export function familyName(seed, key) { const r = new Rng((seed ^ hashStr(key)) >>> 0); return FAMILY[r.i(0, FAMILY.length - 1)]; }
export function pickBy(seed, key, list) { return list[new Rng((seed ^ hashStr(key)) >>> 0).i(0, list.length - 1)]; }
export function hourOf(game) { return game && game.clock ? game.clock.hours : 12; }
export function dayOf(game) { return game && game.clock ? game.clock.day : 1; }
export function within(h, span) { return span[0] <= span[1] ? h >= span[0] && h < span[1] : h >= span[0] || h < span[1]; }
const HW = ['midnight', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export function hourWord(h) { const m = Math.round((h % 1) * 60); h = ((Math.floor(h) % 24) + 24) % 24; const w = h === 0 ? 'midnight' : h === 12 ? 'twelve' : HW[h > 12 ? h - 12 : h]; return m === 30 ? 'half past ' + w : m ? w + ' ' + m : w; }
export function clock2(h) { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return String(hh % 24).padStart(2, '0') + ':' + String(mm).padStart(2, '0'); }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function find(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }

// With ?citylog: triangles, lights and working time for one lot (the time spent waiting for frames left out)
export function meter(s, game, lot, key, tick) {
  const on = !!(game && game.params && game.params.citylog);
  if (!on) return { tick, done() {}, mark() {} };
  const ct = () => { let n = 0; if (s.chunks) for (const ch of s.chunks.values()) for (const b in ch.bufs) n += ch.bufs[b].ni || 0; return n / 3; };
  let tris = 0, work = 0, t0 = performance.now(); const l0 = s.lights.length, c0 = ct(), proto = Object.getPrototypeOf(s);
  s.flush = function (o) { tris += this.g.buf.ni / 3; return proto.flush.call(this, o); };
  const marks = []; let last = 0;
  return {
    mark(n) { const now = work + performance.now() - t0; marks.push(n + ' ' + (now - last).toFixed(0)); last = now; },
    tick: async () => { work += performance.now() - t0; await tick(); t0 = performance.now(); },
    done(F) { work += performance.now() - t0; delete s.flush; console.log('[kittiwake-shops] ' + lot.id + ' ' + key + ' front ' + lot.front + ' ' + (lot.x1 - lot.x0).toFixed(1) + 'x' + (lot.z1 - lot.z0).toFixed(1) + ': ' + Math.round(Math.max(tris, ct() - c0)) + ' triangles, ' + (s.lights.length - l0) + ' lights, ' + work.toFixed(1) + ' ms' + (F && F.signMs ? ' (signs ' + F.signMs.toFixed(1) + ' ms)' : '') + (marks.length ? ' [' + marks.join(', ') + ']' : '')); },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Things drawn into a Geo at a point (cheap: a shop has 25,000 triangles for everything)
// ---------------------------------------------------------------------------------------------------------------
// A broth bulb: a squat round flask, a short neck and a click lid in a bird colour. lid null: an empty with its lid off.
export function bulbL(g, x, y, z, r, body, lid) {
  g.mat('glaze', body || '#e8e2d0', { rough: -0.3 });
  g.lathe(x, z, [[r * 0.55, y], [r * 0.95, y + r * 0.45], [r, y + r * 0.95], [r * 0.7, y + r * 1.45], [r * 0.42, y + r * 1.6], [r * 0.4, y + r * 1.78]], { segs: 8, capTop: !lid });
  if (lid) { g.mat('glaze', lid, { rough: -0.25 }); g.cyl(x, y + r * 1.74, z, r * 0.47, r * 0.32, { segs: 8 }); g.cyl(x, y + r * 2.06, z, r * 0.16, r * 0.1, { segs: 6 }); }
}
// A bulb lying on its side (an empty in the returns rack): along x
export function bulbSideL(g, x, y, z, r, body) {
  g.push(); g.move(x, y + r, z); g.rotZ(Math.PI / 2); bulbL(g, 0, -r * 0.9, 0, r, body, null); g.pop();
}
// One shoe: a sole, a rounded upper, a heel; toe toward +z of its own frame. len in metres.
export function shoeL(g, len, upper, sole, o = {}) {
  const w = len * 0.36, h = len * (o.boot ? 0.55 : 0.3);
  g.mat('leather', sole || '#2b2622'); g.box(-w / 2, 0, -len / 2, w / 2, len * 0.06, len / 2, { faces: 'xXyYzZ' });
  g.mat('leather', upper, { rough: -0.1 });
  g.ball(0, len * 0.06, len * 0.12, w * 0.5, h * 0.62, len * 0.38, { segs: 7, rings: 3, bottom: 0 });
  g.box(-w * 0.48, len * 0.06, -len / 2 + 0.01, w * 0.48, len * 0.06 + h, -len * 0.08, { faces: 'xXyzZ' });
  if (o.studs) { g.mat('cast', '#3a3632'); for (const zz of [-0.32, -0.05, 0.22]) g.box(-w * 0.3, -0.008, zz * len, w * 0.3, 0.0, zz * len + 0.015, { faces: 'xXyzZ' }); }
}
// A pair tied by the laces, standing side by side at (x, y, z) facing yaw; tag: colour of a hire tag on the left shoe;
// ribbon: colour of a ribbon tied on (rose means the owner sleeps by day)
export function pairL(g, x, y, z, yaw, len, upper, sole, o = {}) {
  g.push(); g.move(x, y, z); g.rotY(yaw || 0);
  const w = len * 0.4;
  for (const sx of [-1, 1]) { g.push(); g.move(sx * w * 0.55, 0, 0); g.rotY(sx * 0.06); shoeL(g, len, upper, sole, o); g.pop(); }
  g.mat('weave', o.lace || '#e8e2d0'); g.tube([[-w * 0.55, len * 0.3, -len * 0.12], [0, len * 0.42, -len * 0.14], [w * 0.55, len * 0.3, -len * 0.12]], 0.004, { segs: 3, caps: false });
  if (o.tag) { g.mat('paper', o.tag); g.box(-w * 0.62 - 0.02, len * 0.08, -len * 0.18, -w * 0.62 - 0.016, len * 0.08 + 0.05, -len * 0.18 + 0.035, { faces: 'xXyY' }); }
  if (o.ribbon) { g.mat('weave', o.ribbon); g.box(w * 0.2, len * 0.33, -len * 0.16, w * 0.32, len * 0.36, -len * 0.04, { faces: 'yYxX' }); g.box(w * 0.26, len * 0.18, -len * 0.05, w * 0.3, len * 0.34, -len * 0.04, { faces: 'zZxX' }); }
  g.pop();
}
// A pair hanging by its laces from a peg at (x, y, z): toes down, against a wall whose face points toward +z
export function hangPairL(g, x, y, z, len, upper, sole, o = {}) {
  g.mat('weave', o.lace || '#e8e2d0'); g.tube([[x - 0.035, y - 0.1, z + 0.05], [x, y, z + 0.03], [x + 0.035, y - 0.1, z + 0.05]], 0.003, { segs: 3, caps: false });
  for (const sx of [-1, 1]) { g.push(); g.move(x + sx * 0.04, y - 0.1, z + 0.05); g.rotX(Math.PI / 2 - 0.15); g.move(0, 0, len / 2); shoeL(g, len, upper, sole, o); g.pop(); }
  if (o.tag) { g.mat('paper', o.tag); g.box(x - 0.012, y - 0.16, z + 0.02, x + 0.012, y - 0.11, z + 0.024, { faces: 'zZ' }); }
}
// A bolt of cloth on end: a roll in its colour, the selvedge stripe, and its fault card pinned on the street side
export function boltL(g, x, y, z, r, h, col, card) {
  g.mat('weave', col, { rough: 0.05 }); g.cyl(x, y, z, r, h, { segs: 8 });
  g.mat('weave', shadeHex(col, 0.72)); g.cyl(x, y + h, z, r * 0.98, 0.004, { segs: 8, capBottom: false });
  g.mat('wood', '#c9b896'); g.cyl(x, y + h, z, r * 0.22, 0.03, { segs: 6 });
  if (card !== false) { g.mat('paper', '#f3ead6'); g.box(x - 0.035, y + h * 0.62, z + r - 0.004, x + 0.035, y + h * 0.62 + 0.09, z + r + 0.003, { faces: 'zZ' }); g.mat('paint', BIRD.red); g.box(x - 0.035, y + h * 0.62 + 0.075, z + r + 0.003, x + 0.035, y + h * 0.62 + 0.09, z + r + 0.004, { faces: 'Z' }); }
}

// ---------------------------------------------------------------------------------------------------------------
// Props (kittiwake.*). Front toward +z, feet on y = 0.
// ---------------------------------------------------------------------------------------------------------------
const lidsOf = (p) => (p.lids ? String(p.lids).split(',') : LININGS);

// The warm rack for a counter top: three brass tiers on the loop pipe, bulbs in rows, lids in bird colours.
// p: { w, d, full (0..1), lids: 'a,b,c', body, seed }
defineProp('kittiwake.bulbrack', (g, p) => {
  const w = p.w || 1.2, d = p.d || 0.42, rng = new Rng(hashStr('br' + (p.seed || 0) + w)), L = lidsOf(p), full = p.full === undefined ? 0.8 : p.full;
  for (let t = 0; t < 3; t++) {
    const z0 = d / 2 - (t + 1) * d / 3, z1 = z0 + d / 3, y = t * 0.13;
    g.mat('cast', '#b08a45', { rough: -0.2 }); g.box(-w / 2, y, z0, w / 2, y + 0.018, z1, { faces: 'xXyYzZ' });
    if (t) { g.box(-w / 2, 0, z0 + 0.01, -w / 2 + 0.02, y, z0 + 0.03, { faces: 'xXzZ' }); g.box(w / 2 - 0.02, 0, z0 + 0.01, w / 2, y, z0 + 0.03, { faces: 'xXzZ' }); }
    g.mat('cast', '#c47a45', { rough: -0.2 }); g.tube([[-w / 2 - 0.03, y + 0.03, z0 + 0.02], [w / 2 + 0.03, y + 0.03, z0 + 0.02]], 0.014, { segs: 6, caps: true });
    const n = Math.max(3, Math.floor((w - 0.06) / 0.125));
    for (let i = 0; i < n; i++) { if (rng.f(0, 1) > full) continue; bulbL(g, -w / 2 + 0.06 + i * (w - 0.12) / (n - 1), y + 0.018, (z0 + z1) / 2 + 0.01, 0.05, p.body || '#e8e2d0', L[(i + t * 3 + (p.seed || 0)) % L.length]); }
  }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, 0.4, d / 2]], tier: 's', cast: false };
});

// A tall urn with a tap and a band of colour, on a short stand. p: { band, h, r, metal }
defineProp('kittiwake.urn', (g, p) => {
  const h = p.h || 0.46, r = p.r || 0.13;
  g.mat('brushed', p.metal || '#c9ccd0', { rough: -0.3 }); g.lathe(0, 0, [[r * 0.8, 0], [r, 0.04], [r, h * 0.85], [r * 0.85, h * 0.95], [r * 0.3, h]], { segs: 12 });
  g.mat('paint', p.band || BIRD.kingfisher); g.cyl(0, h * 0.55, 0, r * 1.01, 0.05, { segs: 12, capBottom: false, capTop: false });
  g.mat('plain', '#1e2328'); g.cyl(0, h, 0, 0.025, 0.04, { segs: 6 });
  g.mat('cast', '#b08a45', { rough: -0.2 }); g.tube([[0, 0.1, r * 0.9], [0, 0.1, r + 0.06], [0, 0.06, r + 0.08]], 0.012, { segs: 5 });
  g.box(-0.02, 0.12, r + 0.04, 0.02, 0.15, r + 0.07);
  return { posts: [[0, 0, r, 0, h]], tier: 's' };
});

// The returns rack on a wall: a grid of cubbies, some with an empty bulb on its side. p: { w, h, cols, rows, fill, wood, seed }
defineProp('kittiwake.returns', (g, p) => {
  const w = p.w || 1.0, h = p.h || 0.8, cols = p.cols || 6, rows = p.rows || 4, d = 0.16, wood = p.wood || BIRD.ash, rng = new Rng(hashStr('rt' + (p.seed || 0)));
  g.mat('wood', wood, { rough: -0.05 });
  for (let i = 0; i <= cols; i++) { const x = -w / 2 + i * w / cols; g.box(x - 0.008, 0, -d / 2, x + 0.008, h, d / 2, { faces: 'xXzZ' }); }
  for (let j = 0; j <= rows; j++) { const y = j * h / rows; g.box(-w / 2, y - 0.008, -d / 2, w / 2, y + 0.008, d / 2, { faces: 'yYZ' }); }
  g.mat('wood', shadeHex(wood, 0.6)); g.box(-w / 2, 0, -d / 2, w / 2, h, -d / 2 + 0.01, { faces: 'Z' });
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (rng.f(0, 1) < (p.fill || 0.55)) bulbSideL(g, -w / 2 + (i + 0.5) * w / cols, j * h / rows + 0.008, 0.01, 0.036, rng.pick(['#e8e2d0', '#d6dde6', '#eef0ee']));
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});

// A sloping rack of shoes by owner, pairs on three or four rails, hire tags on some. p: { w, h, rows, kind: 'adult' | 'child' |
// 'boots', tags: 0..1, ribbons: 0..1, seed, wood }
defineProp('kittiwake.shoerack', (g, p) => {
  const w = p.w || 1.4, h = p.h || 1.4, rows = p.rows || 4, d = 0.36, wood = p.wood || BIRD.ash, rng = new Rng(hashStr('sr' + (p.seed || 0) + (p.kind || '')));
  const len = p.kind === 'child' ? 0.17 : 0.27, boot = p.kind === 'boots';
  g.mat('wood', wood, { rough: -0.05 }); for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.02, 0, -d / 2, sx * w / 2 + 0.02, h, d / 2, { faces: 'xXzZY' });
  const UP = ['#3a2a20', '#5a3a26', '#2b3138', '#7a5236', '#1e2328', '#8a6a4a', '#5e6b78', '#4a3020'];
  for (let j = 0; j < rows; j++) {
    const y = 0.12 + j * (h - 0.2) / rows;
    g.mat('wood', wood); g.box(-w / 2, y, -d / 2, w / 2, y + 0.02, d / 2, { faces: 'yYzZ' });
    g.mat('cast', '#9aa6b2'); g.tube([[-w / 2, y + 0.06, d / 2 - 0.02], [w / 2, y + 0.06, d / 2 - 0.02]], 0.008, { segs: 4, caps: false });
    const step = len * 0.9 + 0.06;
    for (let x = -w / 2 + step / 2 + 0.02; x < w / 2 - step / 2; x += step) {
      if (rng.f(0, 1) < 0.15) continue;
      const kids = p.kind === 'child', up = kids ? rng.pick(LININGS.concat(UP.slice(0, 3))) : rng.pick(UP);
      pairL(g, x, y + 0.02, 0.0, 0, len, up, '#2b2622', { boot, studs: boot, tag: rng.f(0, 1) < (p.tags || 0) ? rng.pick([BIRD.robin, BIRD.kingfisher, BIRD.goldfinch]) : null, ribbon: rng.f(0, 1) < (p.ribbons || 0) ? BIRD.rose : null });
    }
  }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});

// The cobbler's bench: a thick ash top, iron lasts on posts, a tin of tacks, a hammer, a strip of leather, a small press.
// p: { w, wood }
defineProp('kittiwake.lastbench', (g, p) => {
  const w = p.w || 1.6, d = 0.62, h = 0.78, wood = p.wood || BIRD.ash;
  g.mat('wood', shadeHex(wood, 0.7)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (w / 2 - 0.08) - 0.03, 0, sz * (d / 2 - 0.08) - 0.03, sx * (w / 2 - 0.08) + 0.03, h - 0.06, sz * (d / 2 - 0.08) + 0.03, { faces: 'xXzZ' });
  g.mat('wood', wood, { rough: -0.05 }); g.box(-w / 2, h - 0.06, -d / 2, w / 2, h, d / 2, { bevel: 0.01 });
  g.box(-w / 2 + 0.1, 0.18, -d / 2 + 0.1, w / 2 - 0.1, 0.2, d / 2 - 0.1, { faces: 'yY' });
  g.mat('cast', '#3a3632', { rough: -0.1 });
  for (const x of [-w * 0.3, -w * 0.08]) { g.cyl(x, h, 0.05, 0.02, 0.18, { segs: 6 }); g.push(); g.move(x, h + 0.18, 0.05); g.rotY(0.5); shoeL(g, 0.25, '#4a4642', '#3a3632'); g.pop(); }
  // the press: a cast frame, a screw and a wheel
  const px = w * 0.3; g.box(px - 0.12, h, -0.12, px + 0.12, h + 0.04, 0.12); g.box(px - 0.12, h + 0.04, -0.12, px - 0.08, h + 0.42, 0.12); g.box(px + 0.08, h + 0.04, -0.12, px + 0.12, h + 0.42, 0.12);
  g.box(px - 0.12, h + 0.42, -0.12, px + 0.12, h + 0.47, 0.12); g.mat('brushed', '#9aa0a6'); g.cyl(px, h + 0.2, 0, 0.012, 0.32, { segs: 6 });
  g.mat('cast', BIRD.robin); g.lathe(px, 0, [[0.09, h + 0.5], [0.1, h + 0.51], [0.1, h + 0.53], [0.09, h + 0.54]], { segs: 12 });
  g.mat('cast', '#b08a45'); g.cyl(w * 0.05, h, -0.18, 0.04, 0.05, { segs: 8 });
  g.mat('wood', '#7a5236'); g.box(w * 0.12, h, 0.12, w * 0.12 + 0.24, h + 0.02, 0.15); g.mat('cast', '#3a3632'); g.box(w * 0.12 + 0.2, h, 0.1, w * 0.12 + 0.26, h + 0.04, 0.17);
  g.mat('leather', '#7a5236'); g.box(-w / 2 + 0.06, h, -0.24, -w / 2 + 0.5, h + 0.006, -0.08, { faces: 'yY' });
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h + 0.5, d / 2]], tier: 's' };
});

// A low bin of bolts on end, each with its fault card. p: { w, d, cols: 'a,b,c', n, seed, wood }
defineProp('kittiwake.boltbin', (g, p) => {
  const w = p.w || 1.2, d = p.d || 0.5, h = 0.32, wood = p.wood || BIRD.ash, cols = p.cols ? String(p.cols).split(',') : LININGS, rng = new Rng(hashStr('bb' + (p.seed || 0) + w));
  g.mat('wood', wood, { rough: -0.05 }); g.box(-w / 2, 0, -d / 2, w / 2, h, d / 2, { faces: 'xXzZ' });
  g.mat('wood', shadeHex(wood, 0.8)); g.box(-w / 2 + 0.02, 0.06, -d / 2 + 0.02, w / 2 - 0.02, 0.08, d / 2 - 0.02, { faces: 'Y' });
  const n = p.n || Math.max(4, Math.floor(w / 0.16)), rows = d > 0.4 ? 2 : 1;
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.09 + i * (w - 0.18) / Math.max(1, n - 1) + rng.f(-0.01, 0.01), z = rows === 1 ? 0 : (j ? 0.1 : -0.1);
    boltL(g, x, 0.08, z, 0.065, rng.f(0.86, 1.02) - (j ? 0 : 0.08), cols[(i + j * 2) % cols.length], j === 1);
  }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, 1.0, d / 2]], tier: 's' };
});

// The cutting table: ash top, a brass rule let into the front edge, a length of cloth run out from its bolt, shears.
// p: { w, d, cloth, wood }
defineProp('kittiwake.cuttable', (g, p) => {
  const w = p.w || 2.0, d = p.d || 0.9, h = 0.88, wood = p.wood || BIRD.ash;
  g.mat('wood', shadeHex(wood, 0.72)); for (const sx of [-1, 1]) g.box(sx * (w / 2 - 0.1) - 0.04, 0, -d / 2 + 0.06, sx * (w / 2 - 0.1) + 0.04, h - 0.05, d / 2 - 0.06, { faces: 'xXzZ' });
  g.box(-w / 2 + 0.1, 0.16, -0.04, w / 2 - 0.1, 0.22, 0.04, { faces: 'yYzZ' });
  g.mat('wood', wood, { rough: -0.1 }); g.box(-w / 2, h - 0.05, -d / 2, w / 2, h, d / 2, { bevel: 0.01 });
  g.mat('cast', '#c8a45a', { rough: -0.3 }); g.box(-w / 2 + 0.02, h - 0.001, d / 2 - 0.05, w / 2 - 0.02, h + 0.002, d / 2 - 0.02, { faces: 'Y' });
  g.mat('plain', '#3a3020'); for (let x = -w / 2 + 0.05; x < w / 2 - 0.02; x += 0.1) g.box(x - 0.002, h + 0.002, d / 2 - 0.05, x + 0.002, h + 0.003, d / 2 - (Math.round((x + w) * 10) % 10 === 0 ? 0.02 : 0.035), { faces: 'Y' });
  const c = p.cloth || BIRD.kingfisher;
  g.mat('weave', c); g.cyl(w / 2 - 0.25, h, -0.18, 0.07, 0.0, { segs: 6 }); g.push(); g.move(w / 2 - 0.25, h + 0.07, -0.05); g.rotX(Math.PI / 2); g.cyl(0, -0.36, 0, 0.07, 0.72, { segs: 8 }); g.pop();
  g.box(-w / 2 + 0.3, h, -0.32, w / 2 - 0.3, h + 0.004, 0.22, { faces: 'Y' });
  g.mat('brushed', '#9aa0a6', { rough: -0.3 }); g.box(-0.1, h + 0.004, 0.0, 0.14, h + 0.012, 0.025); g.box(-0.1, h + 0.004, 0.04, 0.14, h + 0.012, 0.06);
  g.mat('paint', BIRD.red); g.box(-0.22, h + 0.004, -0.01, -0.1, h + 0.016, 0.07);
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's', surf: 'wood' };
});
