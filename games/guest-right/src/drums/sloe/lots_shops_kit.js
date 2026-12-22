// Sloe's shops and rooms (shop.slates, soles, hornwright, haircut, barber; room.talkroom, dayroom): shared parts.
// Slates in birch and yew frames, chalk in tins, felt everywhere quiet, brass tube by the metre, and the props built from
// them (sloe.sh-*). Walls, frames and dados come from the region's shop palette (PALETTES) and felt from its felt (FELT);
// the colours written here are things' own colours: slate is slate, chalk is chalk, brass is brass, birch is birch.
import { room } from '../../world/kit2.js';
import { defineProp } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { PALETTES } from '../../city/lots.js';
import { FELT, CLOTH } from '../../places/street_parts.js';
import { Rng, shadeHex, hashStr } from '../../core/util.js';
import { GIVEN, FAMILY } from '../../core/content.js';

// things' own colours (content/drums/sloe.md, section 2)
export const C = {
  slate: '#2e3438', slate2: '#3a4146', chalk: '#eceae0', red: '#b0463a', birch: '#dcdccf', birchWood: '#c8bfa6', bark: '#5f5044', yew: '#2f3d36',
  bloom: '#4a4f6b', black: '#1f2230', grit: '#c9c4b4', moss: '#55624c', lichen: '#8a9a84', brass: '#b8913a', brass2: '#c9a23e', cork: '#b08a5c',
  vermilion: '#cf452c', night: '#14191a', oat: '#cfc6b0',
};
export const CHALKS = ['#eceae0', '#eceae0', '#eceae0', '#b0463a', '#e6d27a', '#a9c8d8', '#d8a0b0'];

// ---------------------------------------------------------------------------------------------------------------
// Where a lot stands, and when it keeps its hours
// ---------------------------------------------------------------------------------------------------------------
export function where(plan) {
  const info = plan.info || {}, reg = info.region || null, rid = info.regionId || (reg && reg.id) || 'woodtable';
  return { info, rid, tags: (reg && reg.tags) || [], band: info.band === 'high' || info.band === 'low' ? info.band : 'middle' };
}
// a shop's hours by region (invented where the design is silent: the Arcade at Hush keeps 08:00 to 20:00; the night
// quarters live twelve hours round; the mills open for the first shift)
export const SHOP_HOURS = { hushed: [8, 20], woodtable: [7.5, 19.5], unsigned: [9, 22], mill: [5.5, 18.5], night: [17, 5], talking: [9, 18] };
export function within(h, span) { return span[0] <= span[1] ? h >= span[0] && h < span[1] : h >= span[0] || h < span[1]; }
export function hourOf(game) { return game && game.clock ? game.clock.hours : 12; }
export function dayName(game) { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Thursday'; }
export function clock2(h) { h = ((h % 24) + 24) % 24; const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return String(hh).padStart(2, '0') + ':' + String(mm % 60).padStart(2, '0'); }
const HW = ['midnight', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export function hourWord(h) { h = ((h % 24) + 24) % 24; const m = Math.round((h % 1) * 60), hh = Math.floor(h); const w = hh === 0 ? 'midnight' : hh === 12 ? 'twelve' : HW[hh > 12 ? hh - 12 : hh]; return m === 30 ? 'half past ' + w : w; }
export function pickBy(seed, key, list) { return list[new Rng((seed ^ hashStr(key)) >>> 0).i(0, list.length - 1)]; }
export function pickN(seed, key, list, n) { const a = list.slice(); new Rng((seed ^ hashStr(key)) >>> 0).shuffle(a); return a.slice(0, n); }
export function givenOf(seed, key) { return pickBy(seed, 'g' + key, GIVEN); }
export function familyOf(seed, key) { return pickBy(seed, 'f' + key, FAMILY); }
export function find(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
export function has(game, id) { return !!(game.inv && game.inv.has && game.inv.has(id)); }
export function give(game, id) { if (game.inv && game.inv.give && !has(game, id)) { game.inv.give(id); return true; } return false; }
export function persist(game) { if (game.story && game.story.persist) game.story.persist(); }
export function palOf(r) { return PALETTES[r.i(0, PALETTES.length - 1)]; }
export function feltOf(r, n) { const a = FELT.slice(); r.shuffle(a); while (a.length < n) a.push(a[a.length % Math.max(1, FELT.length)] || C.lichen); return a.slice(0, n); }
export function clothOf(r, n) { const a = CLOTH.slice(); r.shuffle(a); while (a.length < n) a.push(C.bloom); return a.slice(0, n); }
export function sfx(game, s, F, name, lx, y, q, o) { if (game.sfxAt) { const w = F.L(lx, q); game.sfxAt(name, s.frame, w[0], y, w[1], o); } }

// With ?citylog: triangles, lights and working time for one lot (the time spent waiting for frames left out)
export function meter(s, game, lot, key, tick) {
  const on = !!(game && game.params && game.params.citylog);
  if (!on) return { tick, done() {} };
  let tris = 0, work = 0, t0 = performance.now(); const l0 = s.lights.length, proto = Object.getPrototypeOf(s);
  s.flush = function (o) { tris += this.g.buf.ni / 3; return proto.flush.call(this, o); };
  return {
    tick: async () => { work += performance.now() - t0; await tick(); t0 = performance.now(); },
    done() { work += performance.now() - t0; delete s.flush; console.log('[sloe-shops] ' + lot.id + ' ' + key + ' front ' + lot.front + ' ' + (lot.x1 - lot.x0).toFixed(1) + 'x' + (lot.z1 - lot.z0).toFixed(1) + ': ' + Math.round(tris) + ' triangles, ' + (s.lights.length - l0) + ' lights, ' + work.toFixed(1) + ' ms'); },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// A room's shell (for the block's rooms, which have a door and a window, not a glazed shop front)
// o: { floor, ceil, wall, wallMat, dado, skirt, doorLx, doorW, win: [lx0, lx1] | null, fascia: spec, glow }
// Returns { clip, doorLx }
// ---------------------------------------------------------------------------------------------------------------
export function roomShell(s, F, lot, o) {
  const H = F.H, along = (lx) => { const w = F.L(lx, 0); return (F.o.alongX ? w[0] : w[1]) - F.o.a0; };
  const dw = o.doorW || 1.2, d0 = along(o.doorLx - dw / 2), d1 = along(o.doorLx + dw / 2), ops = [{ at: Math.min(d0, d1), w: dw, h: 2.2 }];
  if (o.win) { const a = along(o.win[0]), b = along(o.win[1]); ops.push({ at: Math.min(a, b), w: Math.abs(b - a), h: 1.25, sill: 0.95 }); }
  room(s, { x0: lot.x0, z0: lot.z0, x1: lot.x1, z1: lot.z1, y: 0, h: H, floor: o.floor, ceil: o.ceil || ['paint', '#e6e4d8'],
    wall: { tint: o.wall, mat: o.wallMat, dado: o.dado, skirt: o.skirt }, open: { [lot.front]: ops }, glow: o.glow || { sky: '#f2e8d4', ground: '#8a8270', power: 0.3 } });
  if (o.win) { const a = F.L(o.win[0], 0.04), b = F.L(o.win[1], 0.04); s.glass(Math.min(a[0], b[0]), 0.95, Math.min(a[1], b[1]), Math.max(a[0], b[0]), 2.2, Math.max(a[1], b[1]), { opacity: 0.16 }); }
  if (o.fascia) F.sign(s, o.fascia, 0, 2.74, -0.03, Math.PI, { w: Math.min(3.4, F.W - 0.8), h: 0.42, glow: 0.5 });
  // a frame round the door, proud of the front, inside and out
  F.draw(s, 'structure', (g) => {
    g.mat('wood', o.frame || C.yew, { rough: -0.05 });
    for (const q of [-0.12, 0.12]) { const z0 = q < 0 ? -0.14 : 0.1, z1 = q < 0 ? -0.1 : 0.14;
      g.box(o.doorLx - dw / 2 - 0.08, 0, z0, o.doorLx - dw / 2, 2.28, z1, { faces: 'xXzZ' }); g.box(o.doorLx + dw / 2, 0, z0, o.doorLx + dw / 2 + 0.08, 2.28, z1, { faces: 'xXzZ' });
      g.box(o.doorLx - dw / 2 - 0.08, 2.2, z0, o.doorLx + dw / 2 + 0.08, 2.3, z1, { faces: 'xXyYzZ' }); }
    if (o.win) { g.box(o.win[0] - 0.06, 0.87, -0.16, o.win[1] + 0.06, 0.95, 0.16, { faces: 'xXyYzZ' }); }
  });
  return { clip: F.clip(-F.hw - 0.05, -0.2, -0.05, F.hw + 0.05, H + 0.1, F.D + 0.05), doorLx: o.doorLx };
}

// Felt panels hung on the side and back walls from y0 to y1 (quilted squares, slightly proud), in the given colours.
// sides: which walls ('l', 'r', 'b'); q0..q1 the depth they run on the side walls.
export function feltWalls(s, F, cols, o) {
  const y0 = o.y0 || 1.0, y1 = o.y1 || F.H - 0.25, q0 = o.q0 === undefined ? 0.4 : o.q0, q1 = o.q1 === undefined ? F.D - 0.2 : o.q1, iw = F.iw, sides = o.sides || 'lrb', pw = o.pw || 0.9;
  F.draw(s, 'deco', (g) => {
    let k = 0;
    const nv = Math.max(1, Math.round((y1 - y0) / pw));
    if (sides.indexOf('b') >= 0) { const n = Math.max(1, Math.round((2 * iw - 0.2) / pw)); for (let i = 0; i < n; i++) for (let j = 0; j < nv; j++) { const a = -iw + 0.1 + i * (2 * iw - 0.2) / n, b = a + (2 * iw - 0.2) / n; g.mat('felt', cols[(k++) % cols.length]); g.box(a + 0.015, y0 + j * (y1 - y0) / nv + 0.015, F.bq - 0.05, b - 0.015, y0 + (j + 1) * (y1 - y0) / nv - 0.015, F.bq - 0.01, { faces: 'zxXyY', bevel: 0.01 }); } }
    for (const sd of [-1, 1]) {
      if (sides.indexOf(sd < 0 ? 'l' : 'r') < 0) continue;
      const n = Math.max(1, Math.round((q1 - q0) / pw)), x = sd * iw;
      for (let i = 0; i < n; i++) for (let j = 0; j < nv; j++) { const a = q0 + i * (q1 - q0) / n, b = a + (q1 - q0) / n; g.mat('felt', cols[(k++) % cols.length]);
        g.box(Math.min(x, x - sd * 0.04), y0 + j * (y1 - y0) / nv + 0.015, a + 0.015, Math.max(x, x - sd * 0.04), y0 + (j + 1) * (y1 - y0) / nv - 0.015, b - 0.015, { faces: sd < 0 ? 'XyYzZ' : 'xyYzZ', bevel: 0.01 }); }
    }
  });
}
// Felt baffles under the ceiling, across the room, in the given colours (n of them from q0 to q1)
export function feltBaffles(s, F, cols, q0, q1, n, drop) {
  F.draw(s, 'deco', (g) => { for (let i = 0; i < n; i++) { const q = q0 + (n > 1 ? i * (q1 - q0) / (n - 1) : 0); g.mat('felt', cols[i % cols.length]); g.sheet([-F.iw + 0.2, F.H - 0.04, q], [F.iw - 0.2, F.H - 0.04, q], [F.iw - 0.2, F.H - 0.04 - (drop || 0.42), q], [-F.iw + 0.2, F.H - 0.04 - (drop || 0.42), q], { nu: 6, nv: 1, ripple: 0.01, rippleN: 5 }); } });
}
// A sign that is a real slate: chalk on slate, the frame the slate's own (sign kind 'chalk' draws a slate in a wood frame)
export function slateSign(s, F, title, lines, lx, y, q, ly, w, h) { return F.sign(s, { kind: 'chalk', title, lines }, lx, y, q, ly, { w: w || 0.6, h: h || 0.8 }); }
export function signAt(s, spec, x, y, z, o) { return sign(s, spec, x, y, z, o); }

// ---------------------------------------------------------------------------------------------------------------
// Things drawn into a Geo at a point (cheap: a shop has 25,000 triangles for everything)
// ---------------------------------------------------------------------------------------------------------------
// A slate standing upright, face toward +z: (x, y) its bottom centre, z its back. o: { frame, lines (0..6), red, draw, seed, chip, cord }
export function slateL(g, x, y, z, w, h, o = {}) {
  const fr = o.frame || C.birchWood, t = Math.min(0.035, w * 0.08), d = 0.018, rng = new Rng(hashStr('sl' + (o.seed || 0) + w + h));
  g.mat('slate', o.slate || C.slate, { rough: -0.05 }); g.box(x - w / 2 + t, y + t, z, x + w / 2 - t - (o.chip ? w * 0.18 : 0), y + h - t, z + d * 0.6, { faces: 'Z' });
  if (o.chip) g.box(x + w / 2 - t - w * 0.18, y + t, z, x + w / 2 - t, y + h - t - h * 0.3, z + d * 0.6, { faces: 'Z' });
  g.mat('wood', fr, { rough: -0.08 });
  g.box(x - w / 2, y, z, x + w / 2, y + t, z + d, { faces: 'xXyYZ' }); g.box(x - w / 2, y + h - t, z, x + w / 2, y + h, z + d, { faces: 'xXyYZ' });
  g.box(x - w / 2, y + t, z, x - w / 2 + t, y + h - t, z + d, { faces: 'xXZ' }); g.box(x + w / 2 - t, y + t, z, x + w / 2, y + h - t, z + d, { faces: 'xXZ' });
  const n = o.lines || 0;
  for (let i = 0; i < n; i++) {
    const ly = y + h - t - (i + 0.8) * (h - 2 * t) / (n + 0.6), len = (w - 2 * t) * rng.f(0.35, 0.85);
    g.mat('plain', o.red && i === 0 ? C.red : C.chalk, { rough: 0.4 }); g.box(x - w / 2 + t + 0.02, ly, z + d * 0.6, x - w / 2 + t + 0.02 + len, ly + Math.max(0.006, h * 0.025), z + d * 0.6 + 0.002, { faces: 'Z' });
  }
  if (o.draw) for (let i = 0; i < 4; i++) { g.mat('plain', CHALKS[rng.i(3, CHALKS.length - 1)], { rough: 0.4 }); const cx = x + rng.f(-w * 0.3, w * 0.3), cy = y + rng.f(h * 0.25, h * 0.75), r0 = Math.min(w, h) * rng.f(0.08, 0.16);
    g.tube([[cx - r0, cy, z + d * 0.65], [cx, cy + r0, z + d * 0.65], [cx + r0, cy, z + d * 0.65], [cx, cy - r0 * 0.7, z + d * 0.65]], 0.004, { segs: 3, caps: false }); }
  if (o.cord) { g.mat('weave', o.cord); g.tube([[x - w * 0.3, y + h, z + d / 2], [x, y + h + h * 0.45, z + d / 2], [x + w * 0.3, y + h, z + d / 2]], 0.004, { segs: 3, caps: false }); }
}
// A slate lying flat (on a counter or a lap), long side along x
export function slateFlatL(g, x, y, z, w, d, o = {}) {
  g.mat('wood', o.frame || C.birchWood, { rough: -0.08 }); g.box(x - w / 2, y, z - d / 2, x + w / 2, y + 0.016, z + d / 2, { faces: 'xXyYzZ' });
  g.mat('slate', C.slate); g.box(x - w / 2 + 0.025, y + 0.016, z - d / 2 + 0.025, x + w / 2 - 0.025, y + 0.018, z + d / 2 - 0.025, { faces: 'Y' });
  if (o.lines) { g.mat('plain', o.red ? C.red : C.chalk); for (let i = 0; i < o.lines; i++) g.box(x - w / 2 + 0.05, y + 0.0185, z - d / 2 + 0.05 + i * (d - 0.1) / Math.max(1, o.lines), x - w / 2 + 0.05 + (w - 0.1) * (0.5 + 0.4 * ((i * 7) % 3) / 2), y + 0.019, z - d / 2 + 0.06 + i * (d - 0.1) / Math.max(1, o.lines), { faces: 'Y' }); }
}
// A round tin of chalk sticks, lid off beside it. col: the sticks' colour
export function chalkTinL(g, x, y, z, col, n) {
  g.mat('brushed', '#8a8e90', { rough: 0.1 }); g.cyl(x, y, z, 0.05, 0.055, { segs: 10, capTop: false });
  g.mat('plain', col || C.chalk, { rough: 0.5 }); for (let i = 0; i < (n || 7); i++) { const a = i * 2.4, r = 0.012 + (i % 3) * 0.011; g.cyl(x + Math.cos(a) * r, y + 0.03, z + Math.sin(a) * r, 0.0055, 0.04 + (i % 2) * 0.012, { segs: 5 }); }
  g.mat('brushed', '#8a8e90'); g.cyl(x + 0.09, y, z + 0.02, 0.052, 0.012, { segs: 10 });
}
// A felt wiper: a small block of felt on a wooden back
export function wiperL(g, x, y, z, col) { g.mat('wood', C.bark); g.box(x - 0.06, y + 0.025, z - 0.03, x + 0.06, y + 0.045, z + 0.03, { bevel: 0.006 }); g.mat('felt', col || C.lichen); g.box(x - 0.062, y, z - 0.032, x + 0.062, y + 0.025, z + 0.032, { faces: 'xXyzZ' }); }
// One soft-soled shoe, toe toward +z; len in metres. sole: felt or cork colour; worn: a hole through the sole's felt
export function shoeL(g, x, y, z, len, upper, sole, o = {}) {
  const w = len * 0.36, h = len * (o.boot ? 0.55 : 0.3);
  g.mat(o.cork ? 'speckle' : 'felt', sole || C.lichen); g.box(x - w / 2, y, z - len / 2, x + w / 2, y + len * 0.07, z + len / 2, { faces: 'xXYzZ' });
  g.mat(o.mat || 'knit', upper, { rough: 0.05 }); g.ball(x, y + len * 0.07, z + len * 0.12, w * 0.5, h * 0.6, len * 0.38, { segs: 7, rings: 3, bottom: 0 });
  g.box(x - w * 0.48, y + len * 0.07, z - len / 2 + 0.01, x + w * 0.48, y + len * 0.07 + h, z - len * 0.08, { faces: 'xXyzZ' });
}
// A brass tube with a crook at one end, lying along x from x0 to x1 at height y, z out from a wall
export function tubeL(g, x0, x1, y, z, r, crook) {
  g.mat('cast', C.brass, { rough: -0.25 }); g.tube([[x0, y, z], [x1, y, z]], r, { segs: 7, caps: true });
  if (crook) { const c = crook > 0 ? x1 : x0, sg = crook > 0 ? 1 : -1; g.tube([[c, y, z], [c + sg * 0.12, y + 0.04, z], [c + sg * 0.16, y + 0.15, z], [c + sg * 0.12, y + 0.26, z], [c, y + 0.3, z]], r, { segs: 7 }); }
}
// A horn's bell, opening toward +x from (x, y, z): a flared cone
export function bellL(g, x, y, z, r, len) {
  g.push(); g.move(x, y, z); g.rotZ(-Math.PI / 2); g.mat('cast', C.brass2, { rough: -0.3 });
  g.lathe(0, 0, [[0.02, 0], [0.03, len * 0.5], [r * 0.45, len * 0.85], [r, len]], { segs: 14, capTop: false, capBottom: false }); g.pop();
}

// ---------------------------------------------------------------------------------------------------------------
// Props (sloe.sh-*). Front toward +z, feet on y = 0.
// ---------------------------------------------------------------------------------------------------------------
// The slate rack on a back wall: four ledges of slates by size (notice at the foot, door, table, hand slates on cords at
// the top). p: { w, h, kind: 'full' | 'half' | 'seconds' | 'door', frame, wood, seed }
defineProp('sloe.sh-slaterack', (g, p) => {
  const w = p.w || 2.4, h = p.h || 2.3, d = 0.3, wood = p.wood || C.bark, fr = p.frame || C.birchWood, rng = new Rng(hashStr('rk' + (p.seed || 0) + (p.kind || '') + w));
  const keep = p.kind === 'half' ? 0.45 : p.kind === 'seconds' ? 0.8 : 0.92;
  g.mat('wood', wood, { rough: -0.05 }); g.box(-w / 2, 0, -d / 2, w / 2, h, -d / 2 + 0.02, { faces: 'Z' });
  for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.03, 0, -d / 2, sx * w / 2 + 0.03, h, d / 2, { faces: 'xXzZY' });
  const rows = [[0.06, 0.62, 0.46, 0.08], [0.78, 0.44, 0.32, 0.06], [1.32, 0.3, 0.24, 0.05], [1.74, 0.24, 0.18, 0.04]];
  for (let ri = 0; ri < rows.length; ri++) {
    const [y, sh, sw, lean] = rows[ri];
    g.mat('wood', wood); g.box(-w / 2, y - 0.03, -d / 2, w / 2, y, d / 2, { faces: 'yYZ' }); g.box(-w / 2, y, d / 2 - 0.03, w / 2, y + 0.05, d / 2, { faces: 'yYzZ' });
    let x = -w / 2 + 0.06;
    while (x + sw < w / 2 - 0.04) {
      if (rng.chance(keep)) {
        const n = ri === 3 ? 1 : rng.i(2, 4), dark = p.kind === 'door' && ri === 1;
        for (let k = 0; k < n; k++) { g.push(); g.move(x + sw / 2, y, d / 2 - 0.06 - k * 0.045); g.rotX(-lean - k * 0.03);
          slateL(g, 0, 0, 0, sw, sh, { frame: dark ? C.yew : (rng.chance(0.25) ? C.yew : fr), lines: k === n - 1 && rng.chance(ri === 1 ? 0.6 : 0.25) ? rng.i(1, 3) : 0, red: rng.chance(0.3), seed: (p.seed || 0) + ri * 31 + k, chip: p.kind === 'seconds' && rng.chance(0.35), cord: ri === 3 ? C.oat : null });
          g.pop(); }
      }
      x += sw + 0.06;
    }
  }
  // a row of hooks along the top with cords and two hand slates hanging
  g.mat('cast', C.black); for (let x = -w / 2 + 0.2; x < w / 2 - 0.1; x += 0.3) g.box(x - 0.008, h - 0.18, -d / 2 + 0.02, x + 0.008, h - 0.15, -d / 2 + 0.07);
  g.mat('wood', shadeHex(wood, 1.15)); g.box(-w / 2 - 0.04, h - 0.06, -d / 2, w / 2 + 0.04, h, d / 2 + 0.03, { faces: 'xXyYZ' });
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});

// The framing bench: a birch top, strips of birch in a rack beneath, a corner clamp and a slate half framed. p: { w, wood }
defineProp('sloe.sh-framebench', (g, p) => {
  const w = p.w || 1.4, d = 0.62, h = 0.88, wood = p.wood || C.bark;
  g.mat('wood', wood); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (w / 2 - 0.06) - 0.03, 0, sz * (d / 2 - 0.06) - 0.03, sx * (w / 2 - 0.06) + 0.03, h - 0.05, sz * (d / 2 - 0.06) + 0.03, { faces: 'xXzZ' });
  g.mat('wood', C.birchWood, { rough: -0.05 }); g.box(-w / 2, h - 0.05, -d / 2, w / 2, h, d / 2, { bevel: 0.01 });
  g.mat('wood', C.birchWood); for (let i = 0; i < 9; i++) g.box(-w / 2 + 0.08, 0.2 + (i % 3) * 0.03, -d / 2 + 0.08 + Math.floor(i / 3) * 0.12, w / 2 - 0.08 - (i % 4) * 0.12, 0.22 + (i % 3) * 0.03, -d / 2 + 0.11 + Math.floor(i / 3) * 0.12, { faces: 'xXyYzZ' });
  g.mat('wood', wood); g.box(-w / 2 + 0.06, 0.18, -d / 2 + 0.06, w / 2 - 0.06, 0.2, d / 2 - 0.06, { faces: 'Y' });
  slateFlatL(g, -0.1, h, 0.02, 0.5, 0.36, { frame: C.birchWood });
  g.mat('cast', '#4a4e52'); g.box(0.15, h, -0.2, 0.19, h + 0.06, 0.2); g.box(0.12, h + 0.06, -0.02, 0.4, h + 0.08, 0.02);
  g.mat('wood', C.birchWood); g.box(0.25, h, -0.25, 0.55, h + 0.02, -0.22); g.box(0.25, h, 0.15, 0.6, h + 0.02, 0.18);
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});

// Brass tube on pegs along a wall (the wall at z = -0.1): rows of straight tubes with crooks, 3 to 6 m long. p: { len, rows, seed }
defineProp('sloe.sh-tubes', (g, p) => {
  const L = p.len || 5, rows = p.rows || 5, rng = new Rng(hashStr('tb' + (p.seed || 0) + L));
  g.mat('wood', C.birchWood); g.box(-L / 2 - 0.1, 0.7, -0.12, L / 2 + 0.1, 2.75, -0.1, { faces: 'Z' });
  g.mat('wood', C.bark); for (const y of [0.7, 2.72]) g.box(-L / 2 - 0.1, y, -0.12, L / 2 + 0.1, y + 0.04, -0.07, { faces: 'yYZ' });
  for (let i = 0; i < rows; i++) {
    const y = 0.85 + i * (1.8 / Math.max(1, rows - 1));
    g.mat('wood', C.bark); for (let x = -L / 2 + 0.3; x < L / 2; x += 1.1) g.box(x - 0.015, y - 0.06, -0.1, x + 0.015, y - 0.03, 0.08, { faces: 'xXyYZ' });
    let x = -L / 2 + rng.f(0, 0.4);
    for (let k = 0; k < 3 && x < L / 2 - 0.8; k++) { const len = Math.min(L / 2 - x, rng.f(1.2, Math.max(1.3, L * 0.7))), r = rng.f(0.016, 0.03) + (i === 0 ? 0.008 : 0);
      tubeL(g, x, x + len, y - 0.03 + r, -0.03 + r + k * 0.035, r, rng.chance(0.4) ? (rng.chance(0.5) ? 1 : -1) : 0); x += len + rng.f(0.1, 0.5); }
  }
  return { solid: [[-L / 2 - 0.1, 0.7, -0.12, L / 2 + 0.1, 2.75, 0.08]], tier: 's', cast: false };
});

// A coil frame: an A-frame stand with a tuba's tube wound twice round on it and its bell up. p: { r, wound (0..1) }
defineProp('sloe.sh-coil', (g, p) => {
  const R = p.r || 0.42, cy = 0.95, turns = 2 * (p.wound === undefined ? 1 : p.wound);
  g.mat('wood', C.bark); g.tube([[-0.45, 0, -0.3], [0, cy + R + 0.1, -0.3]], 0.03, { segs: 6 }); g.tube([[0.45, 0, -0.3], [0, cy + R + 0.1, -0.3]], 0.03, { segs: 6 }); g.box(-0.5, 0, -0.34, 0.5, 0.05, -0.26);
  g.tube([[0, cy, -0.3], [0, cy, 0.05]], 0.025, { segs: 6 });
  const pts = []; const n = Math.max(8, Math.round(28 * turns));
  for (let i = 0; i <= n; i++) { const a = i / n * turns * Math.PI * 2, rr = R - i / n * 0.08; pts.push([Math.cos(a) * rr, cy + Math.sin(a) * rr, -0.1 + i / n * 0.12]); }
  g.mat('cast', C.brass, { rough: -0.25 }); g.tube(pts, 0.035, { segs: 7, caps: true });
  if (turns > 1.5) { const e = pts[pts.length - 1]; g.push(); g.move(e[0], e[1], e[2]); g.mat('cast', C.brass2, { rough: -0.3 }); g.lathe(0, 0, [[0.04, 0], [0.06, 0.25], [0.14, 0.45], [0.26, 0.55]], { segs: 14, capTop: false, capBottom: false }); g.pop(); }
  return { solid: [[-0.5, 0, -0.4, 0.5, cy + R + 0.4, 0.1]], tier: 's' };
});

// A cutting chair: a cast foot, a padded seat and back, arm rests, a footrest, the cloth folded on an arm. p: { pad, metal, cloth }
defineProp('sloe.sh-cutchair', (g, p) => {
  const pad = p.pad || C.moss, metal = p.metal || C.black;
  g.mat('cast', metal, { rough: -0.1 }); g.cyl(0, 0, 0, 0.28, 0.05, { segs: 14 }); g.cyl(0, 0.05, 0, 0.05, 0.36, { segs: 8 });
  g.box(-0.28, 0.4, -0.25, 0.28, 0.46, 0.25, { bevel: 0.01 }); g.box(-0.2, 0.08, 0.32, 0.2, 0.11, 0.46); g.tube([[0, 0.42, 0.22], [0, 0.11, 0.4]], 0.018, { segs: 5 });
  g.mat('leather', pad, { rough: -0.05 }); g.box(-0.25, 0.46, -0.22, 0.25, 0.56, 0.24, { bevel: 0.04 }); g.box(-0.24, 0.56, -0.28, 0.24, 1.15, -0.18, { bevel: 0.04 }); g.box(-0.12, 1.15, -0.27, 0.12, 1.3, -0.19, { bevel: 0.03 });
  g.mat('cast', metal); for (const sx of [-1, 1]) { g.box(sx * 0.3 - 0.03, 0.46, -0.2, sx * 0.3 + 0.03, 0.72, -0.16); g.box(sx * 0.3 - 0.04, 0.72, -0.22, sx * 0.3 + 0.04, 0.76, 0.2, { bevel: 0.01 }); }
  if (p.cloth) { g.mat('weave', p.cloth); g.box(0.27, 0.76, -0.15, 0.34, 0.79, 0.15, { faces: 'xXyYzZ' }); g.sheet([0.34, 0.79, -0.15], [0.34, 0.79, 0.15], [0.35, 0.45, 0.15], [0.35, 0.45, -0.15], { nu: 2, nv: 2 }); }
  return { solid: [[-0.34, 0, -0.3, 0.34, 1.3, 0.46]], spots: [{ type: 'sit', x: 0, y: 0.56, z: 0.02, yaw: 0, tags: ['shop', 'cut'] }], tier: 's' };
});

// The soler's last bench: a low bench, an iron last on a post with a shoe on it, a hammer, a knife, offcuts. p: { wood, upper, sole }
defineProp('sloe.sh-lastbench', (g, p) => {
  const w = 1.2, d = 0.55, h = 0.62, wood = p.wood || C.bark;
  g.mat('wood', wood); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * (w / 2 - 0.06) - 0.03, 0, sz * (d / 2 - 0.06) - 0.03, sx * (w / 2 - 0.06) + 0.03, h - 0.05, sz * (d / 2 - 0.06) + 0.03, { faces: 'xXzZ' });
  g.mat('wood', shadeHex(wood, 1.2), { rough: -0.05 }); g.box(-w / 2, h - 0.05, -d / 2, w / 2, h, d / 2, { bevel: 0.01 });
  g.mat('cast', '#3a3e40', { rough: 0.05 }); g.cyl(0.3, h, 0, 0.03, 0.28, { segs: 8 }); g.box(0.2, h + 0.28, -0.03, 0.42, h + 0.32, 0.03);
  shoeL(g, 0.31, h + 0.32, 0, 0.26, p.upper || C.bloom, p.sole || C.lichen);
  g.mat('cast', '#5a5e60'); g.box(-0.3, h, 0.08, -0.08, h + 0.02, 0.1); g.mat('wood', C.birchWood); g.box(-0.42, h, 0.07, -0.3, h + 0.03, 0.11);
  g.mat('felt', C.lichen); g.box(-0.45, h, -0.2, -0.15, h + 0.008, -0.02, { faces: 'xXyYzZ' }); g.mat('speckle', C.cork); g.box(-0.1, h, -0.22, 0.12, h + 0.01, -0.06, { faces: 'xXyYzZ' });
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h + 0.3, d / 2]], tier: 's' };
});

// Sheets of felt and cork hung on rails against a wall: p: { w, felts: 'a,b,c', cork (0..1), seed }
defineProp('sloe.sh-sheets', (g, p) => {
  const w = p.w || 1.6, rng = new Rng(hashStr('ss' + (p.seed || 0) + w)), F2 = p.felts ? String(p.felts).split(',') : [C.lichen, C.moss, C.bloom];
  g.mat('cast', C.black); g.tube([[-w / 2, 2.25, 0.04], [w / 2, 2.25, 0.04]], 0.012, { segs: 5, caps: true }); g.tube([[-w / 2, 1.45, 0.04], [w / 2, 1.45, 0.04]], 0.012, { segs: 5, caps: true });
  const n = Math.max(3, Math.floor(w / 0.22));
  for (let i = 0; i < n; i++) { const x = -w / 2 + 0.1 + i * (w - 0.2) / (n - 1), cork = rng.chance(p.cork === undefined ? 0.4 : p.cork), top = i % 2 ? 2.25 : 1.45;
    g.mat(cork ? 'speckle' : 'felt', cork ? shadeHex(C.cork, rng.f(0.85, 1.1)) : F2[i % F2.length]); g.box(x - 0.1, top - (cork ? 0.55 : 0.7), 0.045 + (i % 3) * 0.012, x + 0.1, top, 0.055 + (i % 3) * 0.012, { faces: 'xXyYzZ' }); }
  return { tier: 's', cast: false };
});

// A shelf of shoes waiting to be called for, each pair with a paper tag. p: { w, kind: 'felt' | 'child' | 'boots' | 'worn', uppers: 'a,b,..', seed }
defineProp('sloe.sh-shoeshelf', (g, p) => {
  const w = p.w || 1.4, d = 0.32, h = 1.5, rng = new Rng(hashStr('sh' + (p.seed || 0) + (p.kind || '') + w)), U = p.uppers ? String(p.uppers).split(',') : [C.bloom, C.yew, C.lichen, C.bark, C.oat];
  g.mat('wood', C.bark); for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.02, 0, -d / 2, sx * w / 2 + 0.02, h, d / 2, { faces: 'xXzZY' }); g.box(-w / 2, 0, -d / 2, w / 2, h, -d / 2 + 0.012, { faces: 'Z' });
  const len = p.kind === 'child' ? 0.17 : 0.26;
  for (let r0 = 0; r0 < 4; r0++) { const y = 0.1 + r0 * 0.36; g.mat('wood', C.bark); g.box(-w / 2, y - 0.02, -d / 2, w / 2, y, d / 2, { faces: 'yYZ' });
    for (let x = -w / 2 + 0.14; x < w / 2 - 0.1; x += len * 0.9 + 0.08) { if (rng.chance(0.2)) continue; const up = U[rng.i(0, U.length - 1)], cork = p.kind === 'boots' || rng.chance(0.3);
      shoeL(g, x - len * 0.2, y, 0, len, up, cork ? C.cork : C.lichen, { boot: p.kind === 'boots', cork }); shoeL(g, x + len * 0.2, y, 0.01, len, up, cork ? C.cork : C.lichen, { boot: p.kind === 'boots', cork });
      g.mat('paper', '#f0e8d4'); g.box(x - 0.025, y + 0.02, d / 2 - 0.02, x + 0.025, y + 0.06, d / 2 - 0.016, { faces: 'Z' }); } }
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h, d / 2]], tier: 's' };
});

// A soft armchair in felt with a cushion (for a ring of mismatched chairs). p: { felt, wood, low }
defineProp('sloe.sh-armchair', (g, p) => {
  const f = p.felt || C.moss, wd = p.wood || C.bark, sy = p.low ? 0.36 : 0.42;
  g.mat('wood', wd); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * 0.3 - 0.025, 0, sz * 0.28 - 0.025, sx * 0.3 + 0.025, 0.14, sz * 0.28 + 0.025, { faces: 'xXzZ' });
  g.mat('felt', f, { rough: 0.05 }); g.box(-0.34, 0.14, -0.32, 0.34, sy, 0.32, { bevel: 0.04 }); g.box(-0.34, sy, -0.34, 0.34, 0.9, -0.2, { bevel: 0.05 });
  for (const sx of [-1, 1]) g.box(sx * 0.34 - 0.07, sy, -0.3, sx * 0.34 + 0.02, sy + 0.2, 0.3, { bevel: 0.03 });
  g.mat('felt', shadeHex(f, 1.25)); g.box(-0.24, sy, -0.2, 0.24, sy + 0.08, 0.26, { bevel: 0.035 });
  return { solid: [[-0.38, 0, -0.36, 0.38, 0.9, 0.34]], spots: [{ type: 'sit', x: 0, y: sy + 0.06, z: 0.06, yaw: 0 }], tier: 's' };
});

// A nap mat on a felt floor, with a rolled end for a pillow. p: { col, roll }
defineProp('sloe.sh-mat', (g, p) => {
  const c = p.col || C.lichen;
  g.mat('felt', c); g.box(-0.32, 0, -0.65, 0.32, 0.04, 0.65, { bevel: 0.015 });
  g.mat('felt', shadeHex(c, 1.2)); g.push(); g.move(0, 0.07, -0.55); g.rotZ(Math.PI / 2); g.cyl(0, -0.3, 0, 0.07, 0.6, { segs: 8 }); g.pop();
  if (p.blanket) { g.mat('knit', p.blanket); g.box(-0.3, 0.04, -0.2, 0.3, 0.07, 0.55, { bevel: 0.02 }); }
  return { tier: 's', cast: false };
});

// The quiet-games shelf: soft blocks, felt pieces in baskets, a stack of slates, tins of chalk. p: { w, cols: 'a,b,..', seed }
defineProp('sloe.sh-games', (g, p) => {
  const w = p.w || 1.6, d = 0.34, h = 1.05, rng = new Rng(hashStr('gm' + (p.seed || 0) + w)), CL = p.cols ? String(p.cols).split(',') : [C.lichen, C.bloom, C.moss, C.oat];
  g.mat('wood', C.birchWood); for (const sx of [-1, 1]) g.box(sx * w / 2 - 0.02, 0, -d / 2, sx * w / 2 + 0.02, h, d / 2, { faces: 'xXzZY' });
  for (const y of [0.04, 0.5, h - 0.02]) g.box(-w / 2, y - 0.02, -d / 2, w / 2, y, d / 2, { faces: 'yYZ' });
  for (let x = -w / 2 + 0.1; x < w / 2 - 0.12; x += 0.13) { g.mat('felt', CL[rng.i(0, CL.length - 1)]); const s2 = rng.f(0.07, 0.11), st = rng.i(1, 3); for (let k = 0; k < st; k++) g.box(x - s2 / 2, 0.04 + k * s2, -0.05, x + s2 / 2, 0.04 + (k + 1) * s2 - 0.004, -0.05 + s2, { bevel: 0.012 }); }
  for (let i = 0; i < 3; i++) { const x = -w / 2 + 0.25 + i * (w - 0.5) / 2; g.mat('cane', '#c49a62'); g.cyl(x, 0.5, 0, 0.13, 0.12, { segs: 10, capTop: false }); g.mat('felt', CL[i % CL.length]); g.ball(x, 0.6, 0, 0.12, 0.04, 0.12, { segs: 8, rings: 2, bottom: 0 }); }
  for (let k = 0; k < 6; k++) slateFlatL(g, w / 2 - 0.3, h + k * 0.018, 0, 0.32, 0.24, {});
  chalkTinL(g, -w / 2 + 0.2, h, 0, C.chalk, 6);
  return { solid: [[-w / 2, 0, -d / 2, w / 2, h + 0.12, d / 2]], tier: 's' };
});

// A stand in the middle of a slate shop: a turned post with four arms, a hand slate hanging on its cord from each, and a
// slate-topped table round its foot with slates by size laid out. p: { seed, frame, cords: 'a,b,..', kind }
defineProp('sloe.sh-stand', (g, p) => {
  const rng = new Rng(hashStr('st' + (p.seed || 0) + (p.kind || ''))), cords = p.cords ? String(p.cords).split(',') : [C.oat], fr = p.frame || C.birchWood;
  g.mat('wood', C.bark, { rough: -0.05 }); g.lathe(0, 0, [[0.05, 0.62], [0.04, 0.9], [0.035, 1.9], [0.05, 1.95], [0.02, 2.0]], { segs: 10 });
  g.mat('wood', C.bark); g.cyl(0, 0, 0, 0.5, 0.06, { segs: 16 }); g.cyl(0, 0.06, 0, 0.06, 0.56, { segs: 8 });
  g.mat('slate', C.slate); g.cyl(0, 0.62, 0, 0.62, 0.04, { segs: 18 }); g.mat('wood', fr); g.lathe(0, 0, [[0.63, 0.62], [0.64, 0.64], [0.63, 0.66]], { segs: 18, capTop: false, capBottom: false });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4, ax = Math.sin(a), az = Math.cos(a);
    g.mat('wood', C.bark); g.tube([[0, 1.82, 0], [ax * 0.42, 1.82, az * 0.42]], 0.016, { segs: 5 });
    g.push(); g.move(ax * 0.4, 0, az * 0.4); g.rotY(a); g.mat('weave', cords[i % cords.length]); g.tube([[0, 1.82, 0], [-0.1, 1.48, 0], [0.1, 1.48, 0], [0, 1.82, 0]], 0.004, { segs: 3, caps: false });
    slateL(g, 0, 1.18, -0.01, 0.24, 0.3, { frame: rng.chance(0.3) ? C.yew : fr, lines: rng.chance(0.4) ? 1 : 0, seed: i + (p.seed || 0) }); g.pop(); }
  // slates by size on the table: notice, door, table, hand, in a fan
  const sz = [[0.5, 0.38], [0.4, 0.3], [0.3, 0.22], [0.22, 0.16], [0.18, 0.13]];
  for (let i = 0; i < 5; i++) { const a = -1.2 + i * 0.55, rr = 0.36; g.push(); g.move(Math.sin(a) * rr, 0, Math.cos(a) * rr); g.rotY(a + Math.PI / 2); slateFlatL(g, 0, 0.66, 0, sz[i][0], sz[i][1], { frame: i % 2 ? fr : C.yew, lines: p.kind === 'half' ? 0 : i % 3, red: i === 2 }); g.pop(); }
  return { solid: [[-0.64, 0, -0.64, 0.64, 0.68, 0.64]], posts: [[0, 0, 0.06, 0.68, 2.0]], tier: 's' };
});
