// Parts for the Pump Hall (lm_pumps.js): the hall's measures, small helpers, the pump unit as a prop (stamped 48 times),
// the turning flywheels as one instanced mesh, lamps that switch with the duty set, a cab berth and the crew lift, the
// hall's own sound bed, and crowd magnets.
//
// Frame 'sloe-pumps' (deck 5, theta 0.9, Ring Six): x spinward (across the hall), z toward the back cap (along it), y up.
// The hall is x[-22, 22] z[-90, 90], 24 m to the roof. The front end (z = -90) holds the Change Desk on the floor and
// the Listening Gallery twenty metres up; the lobbies are behind the front wall.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { defineProp } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { lamp, wall } from '../../world/kit.js';

export const PI = Math.PI;
export const REGION = 'sloe-pumps';
export const HALL = { x0: -22, x1: 22, z0: -90, z1: 90, h: 24 };
export const GAL = { y: 20, x0: -18, x1: 18, z0: -90, z1: -82.5 };       // the Listening Gallery's slab
export const PUMP = { n: 24, z0: -86.25, dz: 7.5, cx: 10, rows: [-1, 1] };  // two rows of 24, casings at x = -10 and 10
export const MAIN = { y: 14.5, r: 2.0 };
export const C = {
  night: '#1c2436', nightHi: '#2a3550', brass: '#b8913a', brassDk: '#8a6d2e', slate: '#2e3438', black: '#1f2230', yew: '#2f3d36',
  lichen: '#8a9a84', birch: '#dcdccf', chalk: '#eceae0', red: '#b0463a', bloom: '#4a4f6b', concrete: '#8d8f88', deck: '#6f716c',
  wall: '#56625e', wallHi: '#6c7a74', felt: '#7d8c78', feltDk: '#55624c', bark: '#5f5044', grit: '#c9c4b4', yellow: '#c9a23e',
};
export const ENV = { exposure: 1.0, autoKey: 0.15, bloom: 0.06, warmth: 0.05, contrast: 1.1, saturation: 0.98 };

// the pumps: number (1 to 48), row (-1 the anti row, 1 the spinward row), position
export const PUMPS = [];
for (let k = 0; k < PUMP.n; k++) for (const sx of PUMP.rows) PUMPS.push({ n: (sx < 0 ? 1 : 25) + k, sx, x: sx * PUMP.cx, z: PUMP.z0 + k * PUMP.dz, k });
PUMPS.sort((a, b) => a.n - b.n);

export const tick = () => new Promise((res) => { let done = false; const go = () => { if (!done) { done = true; res(); } }; requestAnimationFrame(go); setTimeout(go, 40); });
export function runZ(a, b, step, fn) { const n = Math.max(1, Math.ceil((b - a) / step)); for (let i = 0; i < n; i++) fn(a + (b - a) * i / n, a + (b - a) * (i + 1) / n, i); }
export function runX(a, b, step, fn) { runZ(a, b, step, fn); }
// A wall across the hall (along x) at z = zc, in pieces short enough to bend; openings [{ x0, x1, h }] in frame x
export function wallX(s, zc, x0, x1, y0, h, o, openings) {
  let x = x0;
  const solid = (u0, u1) => runX(u0, u1, 11, (a, b) => wall(s, a, zc, b, zc, y0, h, o));
  for (const op of openings) {
    if (op.x0 > x + 0.01) solid(x, op.x0);
    wall(s, op.x0, zc, op.x1, zc, y0, h, Object.assign({}, o, { openings: [{ at: 0, w: op.x1 - op.x0, h: op.h }] }));
    x = op.x1;
  }
  if (x < x1 - 0.01) solid(x, x1);
}
export function lineZ(x, y, a, b, step = 3) { const n = Math.max(1, Math.ceil(Math.abs(b - a) / step)), out = []; for (let i = 0; i <= n; i++) out.push([x, y, a + (b - a) * i / n]); return out; }
export function toast(game, text, kind) { if (game.ui) game.ui.toast(text, { kind: kind || 'info' }); }
export function find(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function hours(game) { return game.clock ? game.clock.hours : 12; }
export function dayName(game) { try { return game.clock && game.clock.dayName ? game.clock.dayName() : 'Thursday'; } catch (e) { return 'Thursday'; } }
export function sfx(game, name, f, x, y, z, o) { if (game.audio && game.sfxAt) game.sfxAt(name, f, x, y, z, o); }
export async function say(game, who, lines) { if (!game.ui) return; game.busy++; try { await game.ui.say(who, lines); } finally { game.busy--; } }
export function flag(game, key) { if (!game.flags) return false; const was = !!game.flags[key]; game.flags[key] = true; if (!was && game.story && game.story.persist) game.story.persist(); return !was; }
// the set on duty: it changes every morning at 06:00, A and B by turns; the Friday change hands A to B
export function dutySet(game) { const d = game.clock ? game.clock.day || 1 : 1, h = hours(game); const k = h >= 6 ? d : d - 1; return k % 2 === 0 ? 'B' : 'A'; }

// A seat the player can take (yaw: the way the seat faces, prop convention, 0 toward +z).
export function seat(s, x, y, z, yaw, label, o = {}) {
  return s.interact({ x, y: y + 0.55, z, radius: o.radius || 0.9,
    prompt: (game) => (game.player.seat ? 'Stand up' : label),
    onUse(game) {
      const p = game.player; if (p.seat) { p.stand(); return; }
      p.sit({ x, y, z, yaw: PI - yaw, eye: o.eye || 1.12 }); p.yaw = PI - yaw; p.pitch = o.pitch || -0.12;
      if (o.onSit) o.onSit(game);
    } });
}

// crowd magnets: the frame's people are drawn to a place's zones at these hours while this scope lives
export function magnets(game, s, list) {
  const M = game.people && game.people.magnets; if (!M || !list.length) return;
  for (const m of list) M.push(m);
  s.onDispose(() => { for (const m of list) { const i = M.indexOf(m); if (i >= 0) M.splice(i, 1); } });
}

// ---------------------------------------------------------------------------------------------------------------
// The hall's own bed. While the player stands in one of `zones`, pick(game) names one of `beds`; the bed is the zone's
// ambience rebuilt with that sound laid over it (as a region's sound fields). Hand-over to another bed fades over `fade`.
// ---------------------------------------------------------------------------------------------------------------
export function hallBed(s, game, zones, beds, pick) {
  let applied = null, acc = 1;
  const regions = {};
  for (const k in beds) regions[k] = { id: 'sloe-pumps:' + k, sound: beds[k].sound };
  const st = { force: null, fade: null };
  s.every((dt, gm) => {
    acc += dt; if (acc < 0.25 && !st.force) return; acc = 0;
    const z = gm.zone, inside = !!(z && zones.indexOf(z.id) >= 0);
    if (!inside) { applied = null; return; }
    const k = st.force || pick(gm, z), key = k + '|' + z.id;
    if (key === applied) return;
    const f = st.fade !== null ? st.fade : (applied ? 1.2 : 0.4);
    applied = key; st.fade = null;
    if (gm.audio) gm.audio.ambience(beds[k].bed || z.ambience || 'station', { fade: f, region: regions[k] });
  });
  return st;
}

// ---------------------------------------------------------------------------------------------------------------
// Meshes of our own: a Geo drawn at the origin, put in the world as one renderable or as instances.
// ---------------------------------------------------------------------------------------------------------------
export function ownMesh(s, draw, at, o = {}) {
  const W = s.world, G = new Geo(new MeshBuf(1024, 2048));
  draw(G);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), o.glow ? W.fwdMats.glow : W.mats.opaque);
  if (o.glow) mesh.renderOrder = 2;
  W.addRenderable(mesh, { frame: s.frame, origin: at.slice(), center: o.center || [0, 0, 0], radius: o.radius || 3, far: o.far || 120, caster: false, forward: !!o.glow, scope: s });
  s.meshes.push(mesh);
  return mesh;
}
// Instances of one shape, each turning about its own x axis (a flywheel on a shaft across the hall).
// list: [{ x, y, z }]. Returns { set(i, angle) , flush() }.
export function instancesX(s, draw, list, o = {}) {
  const W = s.world, G = new Geo(new MeshBuf(1024, 2048));
  draw(G);
  const geo = G.buf.toGeometry(), n = list.length;
  const im = new THREE.InstancedMesh(geo, W.mats.inst, n);
  geo.setAttribute('aInst', new THREE.InstancedBufferAttribute(new Float32Array(n * 4).fill(1), 4));
  W.addRenderable(im, { frame: s.frame, origin: [0, 0, 0], center: o.center || [0, 8, 0], radius: o.radius || 120, far: o.far || 260, caster: false, scope: s });
  s.meshes.push(im);
  const M = new THREE.Matrix4();
  const api = {
    mesh: im,
    set(i, a) { const p = list[i]; M.makeRotationX(a); M.setPosition(p.x, p.y, p.z); im.setMatrixAt(i, M); },
    flush() { im.instanceMatrix.needsUpdate = true; },
  };
  for (let i = 0; i < n; i++) api.set(i, 0);
  api.flush();
  return api;
}

// ---------------------------------------------------------------------------------------------------------------
// The pump unit, drawn for the spinward row (shaft along x, the aisle toward -x); the anti row is the same turned
// half round. Origin at the casing's foot, on the floor. Motor B inboard (x -4.0), the flywheel's place (x -2.2, left
// empty: it is instanced), the volute (x 0), motor A outboard (x +3.2). The riser climbs from the volute to the main.
// ---------------------------------------------------------------------------------------------------------------
defineProp('sloe.pump', (g, p) => {
  const night = p.night || C.night, hi = p.hi || C.nightHi, rise = p.rise || 12.8, reach = p.reach || 8.2;
  // plinth and base frame
  g.mat('concrete', '#7c7e78'); g.box(-5.6, 0, -1.5, 4.9, 0.32, 1.5, { bevel: 0.03, aoBottom: 0.6 });
  g.mat('paint', C.yellow, { rough: -0.1 }); g.box(-5.62, 0.32, -1.52, 4.92, 0.36, -1.44); g.box(-5.62, 0.32, 1.44, 4.92, 0.36, 1.52);
  g.mat('brushed', '#3a3e44'); g.box(-5.3, 0.36, -1.0, 4.6, 0.52, 1.0, { bevel: 0.02 });
  // the volute: a fat drum with its axis along x, on a pedestal, flanged
  g.mat('panel', night, { rough: -0.2 });
  g.box(-0.9, 0.52, -1.1, 0.9, 1.2, 1.1, { bevel: 0.05 });
  axX(g, 0, 1.72, 0); g.lathe(0, 0, [[0, -0.95], [1.12, -0.95], [1.26, -0.82], [1.3, -0.4], [1.3, 0.4], [1.26, 0.82], [1.12, 0.95], [0, 0.95]], { segs: 28 }); g.pop();
  g.mat('cast', hi); axX(g, 0, 1.72, 0); g.lathe(0, 0, [[1.31, -0.08], [1.38, -0.06], [1.38, 0.06], [1.31, 0.08]], { segs: 28 }); g.pop();
  // bolts round the cover, on both faces
  g.mat('cast', C.brass, { rough: -0.25 });
  for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, yy = 1.72 + Math.sin(a) * 1.0, zz = Math.cos(a) * 1.0; for (const sx of [-1, 1]) g.box(sx * 0.95 - 0.035, yy - 0.04, zz - 0.04, sx * 0.95 + 0.035, yy + 0.04, zz + 0.04); }
  // the discharge nozzle on top
  g.mat('panel', night); g.cyl(0, 2.7, 0, 0.42, 0.45, { segs: 18 });
  g.mat('cast', hi); g.cyl(0, 3.08, 0, 0.56, 0.12, { segs: 18 });
  // bearing housings and the shaft
  g.mat('cast', '#2c3038'); for (const x of [-1.25, 1.25]) { g.box(x - 0.22, 0.52, -0.42, x + 0.22, 1.5, 0.42, { bevel: 0.03 }); axX(g, x, 1.72, 0); g.lathe(0, 0, [[0, -0.22], [0.36, -0.22], [0.36, 0.22], [0, 0.22]], { segs: 16 }); g.pop(); }
  g.mat('brushed', '#b9bcbe', { rough: -0.3 }); g.tube([[-3.0, 1.72, 0], [2.3, 1.72, 0]], 0.09, { segs: 10 });
  // motor B (inboard) and motor A (outboard): ribbed cylinders on feet, with terminal boxes
  for (const m of [{ x0: -5.0, x1: -3.0, tag: 'B' }, { x0: 2.3, x1: 4.3, tag: 'A' }]) {
    const hl = (m.x1 - m.x0) / 2, mx = (m.x0 + m.x1) / 2;
    g.mat('cast', '#2c3038'); g.box(m.x0 + 0.1, 0.52, -0.62, m.x1 - 0.1, 0.9, 0.62, { bevel: 0.02 });
    g.mat('panel', m.tag === 'A' ? '#283247' : '#2f3a4e', { rough: -0.15 });
    axX(g, mx, 1.72, 0); g.lathe(0, 0, [[0, -hl], [0.7, -hl], [0.78, -hl + 0.12], [0.78, hl - 0.12], [0.7, hl], [0, hl]], { segs: 20 }); g.pop();
    g.mat('cast', '#20252e'); for (let x = m.x0 + 0.25; x < m.x1 - 0.15; x += 0.22) { axX(g, x, 1.72, 0); g.lathe(0, 0, [[0.78, -0.03], [0.86, -0.03], [0.86, 0.03], [0.78, 0.03]], { segs: 20, capTop: false, capBottom: false }); g.pop(); }
    g.mat('panel', '#3b4a62'); g.box((m.x0 + m.x1) / 2 - 0.3, 2.45, -0.3, (m.x0 + m.x1) / 2 + 0.3, 2.85, 0.3, { bevel: 0.02 });
    g.mat('brushed', '#2a2a2a'); g.tube([[(m.x0 + m.x1) / 2, 2.85, 0.15], [(m.x0 + m.x1) / 2, 3.6, 0.15], [(m.x0 + m.x1) / 2, 4.2, 1.4]], 0.05, { segs: 6 });
    // the motor's letter, painted large on its end
    g.mat('paint', C.chalk); const ex = m.tag === 'B' ? m.x0 - 0.005 : m.x1 + 0.005;
    if (m.tag === 'B') { g.box(ex - 0.01, 1.35, -0.18, ex, 2.1, -0.08); g.box(ex - 0.01, 1.35, -0.08, ex, 1.45, 0.14); g.box(ex - 0.01, 1.68, -0.08, ex, 1.78, 0.12); g.box(ex - 0.01, 2.0, -0.08, ex, 2.1, 0.12); g.box(ex - 0.01, 1.45, 0.12, ex, 1.68, 0.2); g.box(ex - 0.01, 1.78, 0.1, ex, 2.0, 0.18); }
    else { g.box(ex, 1.35, -0.2, ex + 0.01, 2.1, -0.1); g.box(ex, 1.35, 0.1, ex + 0.01, 2.1, 0.2); g.box(ex, 2.0, -0.2, ex + 0.01, 2.1, 0.2); g.box(ex, 1.7, -0.1, ex + 0.01, 1.8, 0.1); }
  }
  // the flywheel's guard: a ring of rail round where it turns
  g.mat('paint', C.yellow, { rough: -0.1 });
  for (const sx of [-2.65, -1.75]) g.tube([[sx, 0.52, -1.05], [sx, 2.8, -1.05], [sx, 2.8, 1.05], [sx, 0.52, 1.05]], 0.03, { segs: 6 });
  for (const y of [1.2, 2.0, 2.8]) for (const z of [-1.05, 1.05]) g.tube([[-2.65, y, z], [-1.75, y, z]], 0.025, { segs: 6 });
  // the riser: from the nozzle up, over, and into the main's side, with its valve and handwheel
  g.mat('panel', night, { rough: -0.2 });
  const R = [[0, 3.2, 0], [0, rise - 1.4, 0], [-0.35, rise - 0.5, 0], [-1.3, rise, 0], [-reach, rise + 1.2, 0]];   // ends inside the main's side
  g.tube(R, 0.34, { segs: 14 });
  g.mat('cast', hi); for (const y of [3.3, 6.2, rise - 1.6]) g.cyl(0, y, 0, 0.46, 0.12, { segs: 16 });
  g.mat('cast', '#2c3038'); g.box(-0.42, 4.6, -0.42, 0.42, 5.4, 0.42, { bevel: 0.04 });
  g.mat('cast', C.red); g.tube([[0, 5.0, -0.42], [0, 5.0, -0.95]], 0.04, { segs: 6 });
  { const ring = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * PI * 2; ring.push([Math.cos(a) * 0.36, 5.0 + Math.sin(a) * 0.36, -0.95]); } g.tube(ring, 0.035, { segs: 6, closed: true }); }
  for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2; g.tube([[0, 5.0, -0.95], [Math.cos(a) * 0.36, 5.0 + Math.sin(a) * 0.36, -0.95]], 0.02, { segs: 4 }); }
  return { solid: [[-5.6, 0, -1.5, 4.9, 3.1, 1.5]], tier: 's' };
});

// the flywheel (drawn with its axle along x at the origin): rim, six spokes, hub, a painted mark so it reads turning
export function axX(g, x, y, z) { g.push(); g.move(x, y, z); g.rotZ(-PI / 2); return g; }
export function drawFlywheel(G) {
  const r = 0.86;
  G.mat('cast', '#23272e', { rough: -0.1 });
  axX(G, 0, 0, 0); G.lathe(0, 0, [[r - 0.1, -0.08], [r, -0.08], [r, 0.08], [r - 0.1, 0.08], [r - 0.1, -0.08]], { segs: 32, capTop: false, capBottom: false }); G.pop();
  axX(G, 0, 0, 0); G.lathe(0, 0, [[0, -0.12], [0.18, -0.12], [0.18, 0.12], [0, 0.12]], { segs: 14 }); G.pop();
  G.mat('paint', C.yellow, { rough: -0.1 });
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; G.tube([[0, Math.sin(a) * 0.16, Math.cos(a) * 0.16], [0, Math.sin(a) * (r - 0.08), Math.cos(a) * (r - 0.08)]], 0.035, { segs: 5 }); }
  G.mat('paint', C.red); G.box(-0.085, r - 0.12, -0.12, 0.085, r + 0.005, 0.12);
}

// A brass plate with a pump's number in raised dark figures (seven bars each), facing +z or -z.
const SEG = { a: [0, 2, 1, 2, 'h'], b: [1, 1, 1, 2, 'v'], c: [1, 0, 1, 1, 'v'], d: [0, 0, 1, 0, 'h'], e: [0, 0, 0, 1, 'v'], f: [0, 1, 0, 2, 'v'], g: [0, 1, 1, 1, 'h'] };
const DIG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
export function figures(g, text, x, y, z, h, dir, o = {}) {
  // dir: +1 faces +z (read from +z), -1 faces -z. Characters: digits and spaces.
  const cw = h * 0.5, gap = h * 0.22, t = h * 0.12, n = text.length, w = n * cw + (n - 1) * gap;
  let cx = -w / 2;
  for (const ch of text) {
    const d = ch.charCodeAt(0) - 48;
    if (d >= 0 && d <= 9) for (const k of DIG[d]) {
      const sgm = SEG[k];
      const u0 = sgm[4] === 'h' ? sgm[0] * cw + t * 0.6 : sgm[0] * cw - t / 2, u1 = sgm[4] === 'h' ? sgm[2] * cw - t * 0.6 : sgm[0] * cw + t / 2;
      const v0 = sgm[4] === 'h' ? sgm[1] * h / 2 - t / 2 : sgm[1] * h / 2 + t * 0.6, v1 = sgm[4] === 'h' ? sgm[1] * h / 2 + t / 2 : sgm[3] * h / 2 - t * 0.6;
      const xa = x + dir * (cx + u0), xb = x + dir * (cx + u1);
      g.box(Math.min(xa, xb), y + v0, dir > 0 ? z : z - (o.d || 0.012), Math.max(xa, xb), y + v1, dir > 0 ? z + (o.d || 0.012) : z);
    }
    cx += cw + gap;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// A picture of our own in the sign atlas, on a flat face (x, y, z its centre; face 'Z' looks +z, 'z' -z, 'X' +x, 'x' -x),
// cut into upright strips so a wide one bends with the drum. ppm: pixels a metre. Returns { rect, redraw(draw) }.
// draw(ctx, w, h) paints it (the atlas scales w and h). o: { glow, strips, rough, tier }
// ---------------------------------------------------------------------------------------------------------------
export function picture(s, game, wM, hM, ppm, draw, key, x, y, z, face, o = {}) {
  const A = game.atlas; if (!A) return { rect: null, redraw() {} };
  const r = A.add(Math.round(wM * ppm), Math.round(hM * ppm), draw, key);
  const g = s.g, nx = face === 'X' ? 1 : face === 'x' ? -1 : 0, nz = face === 'Z' ? 1 : face === 'z' ? -1 : 0, rx = nz, rz = -nx;
  const n = o.strips || Math.max(1, Math.ceil(wM / 4));
  g.atlas(r.page, { emissive: o.glow || 0, rough: o.rough });
  for (let i = 0; i < n; i++) {
    const a = -wM / 2 + wM * i / n, b = -wM / 2 + wM * (i + 1) / n, ua = r.u0 + (r.u1 - r.u0) * i / n, ub = r.u0 + (r.u1 - r.u0) * (i + 1) / n;
    const cx = x + nx * 0.004, cz = z + nz * 0.004;
    g.quad([cx + rx * a, y - hM / 2, cz + rz * a], [cx + rx * b, y - hM / 2, cz + rz * b], [cx + rx * b, y + hM / 2, cz + rz * b], [cx + rx * a, y + hM / 2, cz + rz * a], { uv: [ua, r.v1, ub, r.v0] });
  }
  s.flush({ tier: o.tier || 's' });
  return { rect: r, redraw(d) { if (!r.blank) A.redraw(r, d); } };
}

// ---------------------------------------------------------------------------------------------------------------
// A cab berth set in a wall that runs along x at z = zw, facing +z (into the room). o: { x, y, id, label, sub, clip }
// ---------------------------------------------------------------------------------------------------------------
export function berth(game, s, o) {
  const g = s.g, x = o.x, y = o.y || 0, zw = o.z, w = 1.4;
  g.mat('slate', C.slate); g.box(x - w / 2 - 0.35, y, zw, x + w / 2 + 0.35, y + 2.9, zw + 0.12, { faces: 'xXzZY' });
  g.mat('cast', C.brass, { rough: -0.15 }); g.box(x - w / 2, y + 0.02, zw + 0.12, x - 0.01, y + 2.35, zw + 0.16); g.box(x + 0.01, y + 0.02, zw + 0.12, x + w / 2, y + 2.35, zw + 0.16);
  g.mat('cast', C.brassDk); for (const yy of [0.6, 1.3, 2.0]) g.box(x - w / 2 + 0.06, y + yy, zw + 0.16, x + w / 2 - 0.06, y + yy + 0.03, zw + 0.175);
  g.mat('diffuser', '#ffd9a0', { emissive: 3, lamp: true }); g.box(x - 0.25, y + 2.45, zw + 0.12, x + 0.25, y + 2.55, zw + 0.15);
  g.mat('cast', '#2a2a2a'); g.box(x + w / 2 + 0.12, y + 1.05, zw + 0.12, x + w / 2 + 0.28, y + 1.3, zw + 0.18, { bevel: 0.01 });
  g.mat('diffuser', '#d8b46a', { emissive: 2 }); g.cyl(x + w / 2 + 0.2, y + 1.16, zw + 0.185, 0.03, 0.012, { segs: 8 });
  s.flush({ tier: 's' });
  s.solid(x - w / 2 - 0.35, y, zw - 0.2, x + w / 2 + 0.35, y + 2.9, zw + 0.16);
  sign(s, { kind: 'plate', text: o.label || 'CABS', lines: o.sub ? [o.sub] : [] }, x, y + 2.72, zw + 0.13, { face: 'Z', w: 1.5, h: 0.26, glow: 0.8 });
  s.interact({ x, y: y + 1.2, z: zw + 0.8, radius: 1.5, prompt: 'Call a cab', onUse: (gm) => { if (gm.cab) gm.cab.open(o.id); } });
}

// The crew lift between the floor and the gallery: a caged door in the same kind of wall; it fades and moves the player.
export function crewLift(game, s, o) {
  const g = s.g, x = o.x, y = o.y || 0, zw = o.z, w = 1.6;
  g.mat('cast', '#2c3038'); g.box(x - w / 2 - 0.25, y, zw, x + w / 2 + 0.25, y + 2.8, zw + 0.12, { faces: 'xXzZY' });
  g.mat('cast', C.yellow); for (let xx = x - w / 2 + 0.08; xx < x + w / 2; xx += 0.16) g.box(xx - 0.012, y + 0.05, zw + 0.13, xx + 0.012, y + 2.3, zw + 0.15);
  g.mat('cast', C.yellow); for (const yy of [0.05, 1.15, 2.25]) g.box(x - w / 2, y + yy, zw + 0.13, x + w / 2, y + yy + 0.06, zw + 0.16);
  g.mat('plain', '#0f1114'); g.box(x - w / 2, y + 0.05, zw + 0.02, x + w / 2, y + 2.3, zw + 0.1, { faces: 'Z' });
  s.flush({ tier: 's' });
  s.solid(x - w / 2 - 0.25, y, zw - 0.2, x + w / 2 + 0.25, y + 2.8, zw + 0.16);
  sign(s, { kind: 'plate', text: o.label, lines: o.sub ? [o.sub] : [] }, x, y + 2.6, zw + 0.13, { face: 'Z', w: 1.5, h: 0.26 });
  lamp(s, 'sconce', x + w / 2 + 0.5, y + 2.3, zw + 0.13, { face: 'Z', K: 3600, power: 0.5, clip: o.clip });
  s.interact({ x, y: y + 1.2, z: zw + 0.8, radius: 1.4, prompt: o.prompt, onUse: async (gm) => {
    if (gm.busy) return;
    gm.busy++;
    try {
      sfx(gm, 'clunk', s.frame, x, y + 1.2, zw + 0.3);
      if (gm.player.seat) gm.player.stand();
      if (gm.ui && gm.ui.fade) await gm.ui.fade(true, 0.4);
      gm.player.place(s.frame, o.to.x, o.to.y, o.to.z, o.to.yaw, 0);
      if (gm.ui && gm.ui.fade) await gm.ui.fade(false, 0.5);
      if (o.ride) toast(gm, o.ride);
    } finally { gm.busy--; }
  } });
}
