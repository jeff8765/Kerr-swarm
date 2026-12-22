// Dulse, Kelp Row: a court through decks 90 to 95, at supper. Dulse is known for one thing, a deep kelp broth with a
// single noodle coiled in it, pulled by Abelone on the terraces at a third of a g (games/three-nights/src/15-canon.js,
// Dulse; docs/wander-year.md, Day 185). This is where Abelone goes home to. Her flat is on the court's anti side, and
// across the court is a wall of sixty flats with a window each (flats on a court's terraces are the only homes with
// windows: docs/ashgrove.md, The flat). The court's own lamps are down to night; nobody draws a curtain; and in sixty
// lit rooms there are four tables of noodles. The rest is everything else a country does at supper.
//
// The place, in the frame of deck 90 (radius 2,644 m): x spinward, y above the court's floor, z along the axis. The
// floor is 24 m across and 48 m long; five galleries 2 m deep run round it, one a deck, stacked sheer, and the court's
// ceiling is the underside of deck 96, 24 m up. The wall of sixty is the spin side (x = 14): twelve flats a gallery,
// four metres each, a door and a window each, five galleries high. Abelone's is on the anti side's third gallery.
//
// The flight: begins at Abelone's table, over her bowl and the card Marit is writing; out through her open window and
// across the court, the whole wall of sixty in view; down to the first gallery and up the face a room at a time, leaning
// in over the walkway at some windows, past the dark flat's door, pulled back once to show three storeys, past the
// party's open door; at the top a tray tips, a spoon goes over, and the flight follows it down past the lit windows to
// the bed among the pegs; then back across to Abelone's window, the way in.
//
// What only a drum does, and the sums (deck 90: r = 2,644 m, turning at 0.0572 rad/s, so g = 8.65 m/s2, 0.88 g):
//   - A thing let go is at rest only in the turning frame. It keeps the speed of the place it left (0.0572 x its radius)
//     and goes straight, while the floor further out goes faster under it: it lands behind, antispinward. Let go at
//     r0 and landing at r1, it travels s = sqrt(r1^2 - r0^2), takes T = s / (0.0572 r0), and lands
//     (0.0572 T - atan(0.0572 T)) x r1 short of plumb. From the top gallery's rail (20.9 m up) to the bed on the court's
//     floor (0.9 m up), 20 m: T = 2.16 s, 1.66 m anti (near enough g t^3 x 0.0572 / 3 = 1.64 m).
//   - So on the spin side, where anti is out into the court, whatever goes over a rail falls clear of every gallery
//     below and lands on the court's floor 1.66 m out from the rails: the bed along that wall is laid there, and a
//     spoon that slides off a tray at the top rail comes down into it during the flight, on that path exactly.
//   - On the anti side, anti is back in toward the wall. A thing dropped over a rail falls one deck (4.25 m to the
//     trough's soil, 0.99 s) and comes down 16 cm in from where it went over: into the planting trough along the rail of
//     the gallery below. Every trough on that side is full of the upstairs neighbours' pegs and spoons, and a line of
//     found things hangs on Abelone's gallery under a card.
//   - Steam rising from a pot at w m/s is carried spinward by 2 x 0.0572 x w m/s2: a free puff rising 0.35 m/s would lean
//     1.3 m in the eight seconds it takes to climb 2.8 m. A puff drags the air round it, so it forgets any sideways speed
//     in a couple of seconds (tau = 2 s, our estimate): its lean is 2 x 0.0572 x w x tau x (t - tau (1 - e^-t/tau)),
//     0.48 m at the top. Every plume in the court leans the same way, spinward: on the spin side back against its own
//     wall, on the anti side (Abelone's neighbour's kitchen) out over the court. Over the broth stall's pot on the court's
//     floor it rises nearly straight for its first metre, then leans at a steady 2 x 0.0572 x tau = 0.23, 13 degrees.
//   - Sound runs about 1.8 times as fast in heliox, so a trombone's 2.7 m of tube is 4.9 m here to keep the old pitch
//     (habitat-design.md): folded, it is two metres long, and its slide reaches a metre and more past an arm. Played a
//     step inside a window, the bell is out of it and the slide goes out over the gallery.
//
// Invented here (the docs give Dulse, its broth with one noodle, Abelone at 78 and her line about breakfast, visiting cooks,
// "kays" said "keys", windows only on court terraces, the black thread of going dark, and that a dropped thing lands
// antispinward; the rest is this page's):
//   - the court, its deck, size and plan: five sheer galleries, sixty flats of one front room each on the spin side,
//     Abelone living on the anti side's third gallery, door numbers
//   - every household and what it is doing: the dumplings, the toast, the trombone and the row, the homework, the four
//     tables of noodles, the tomato vine under a grow lamp, the sleeper, the twenty in a room for six, the half painted
//     room, the dark flat (a black thread on a door handle, where the docs put it on a wrist), the kitchen full of steam,
//     the board game and its chalked tally of years, the tutor at the homework, the pie household next to the noodles
//     ("Pie, for once."), and the rest; each household's wall, dado, back room and things
//   - every lamp colour, paint, card and notice: the curtain vote, the practice hours, the found things and their card,
//     the notes on doors, the callers at doors with dishes and the child sent next door, things left outside doors
//   - the bed along the spin side's foot and the troughs on the anti side being where they are for the reasons given
//   - Marit at Abelone's table writing this card (Marit stays with Abelone in the docs; her flat is this page's)
//   - the court's name, Fold Court (Fold is one of Dulse's three quarters), its painted board with Dulse's motto and its
//     rule about gin, the glass lift in its corner, the lamp posts, the broth stall with two kays a bowl
//   - the back wall's three stairs with their lit landings, its "Bowls back to the stall, please.", the washing across
//     its corner
//   - the one at the top rail with a tray of bowls for 512, the neighbour on the first gallery who looks up, the bed's
//     card ("Lost something off a rail? Look here.") and its line of found things on canes
//   - the tau of 2 s for a puff of steam, and the two spoons let go at seconds 13.0 and 52.4 of the flight
import {
  Scene, Mesh, ShaderMaterial, InstancedBufferGeometry, InstancedBufferAttribute, Float32BufferAttribute, Vector3, Quaternion, AdditiveBlending,
} from 'three';
import { makePath } from '../core/path.js';
import { DRUM, makeFrame, deckRadius, DEG } from '../kit/drum.js';
import { makeDeck, finish, atrium, Run, PALETTES } from '../kit/deck.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, litMaterial, glowPoints } from '../kit/mats.js';
import { Geo, rgb, mixc, shade } from '../kit/geo.js';
import { makeRng, smoothstep, clamp, lerp } from '../core/rng.js';

const TAU = Math.PI * 2;
// ---------------------------------------------------------------- the place
const DECK = 90, R90 = deckRadius(DECK), OMG = DRUM.OMEGA, GRAV = OMG * OMG * R90;          // 2,644 m; 8.65 m/s2
const CX0 = -12, CX1 = 12, CZ0 = -24, CZ1 = 24, TOP = 24;    // the court's floor, and its ceiling
const GAL = 2, WX = CX1 + GAL, AX = CX0 - GAL;               // the galleries' depth; the spin wall's and the anti wall's line
const BAY = 4, NB = 12, NS = 5, DEEP = 4.2, RH = 2.8;        // a front room: 4 m wide, 4.2 m deep, 2.8 m to its ceiling
const WIN = [1.45, 3.75, 0.85, 2.45], DOOR = [0.22, 1.18, 2.1];   // where in a bay the window and the door are (u from the door's end)
// the spoon: let go over the top gallery's rail, into the bed on the court's floor
const Y_LET = 4 * NS + 0.9, Y_BED = 0.9;
const T_FALL = Math.sqrt((R90 - Y_BED) ** 2 - (R90 - Y_LET) ** 2) / (OMG * (R90 - Y_LET));      // 2.16 s
const DRIFT = (OMG * T_FALL - Math.atan(OMG * T_FALL)) * R90;                                   // 1.66 m antispinward
const SPOON = { x: CX1 - 0.18, z: 19.5, t0: 52.4 };            // where it goes over, and the second of the flight it goes
const BED = [CX1 - 0.18 - DRIFT - 0.75, CX1 - 0.18 - DRIFT + 0.75];  // the bed along the spin side's foot
// steam
const STEAM_W = 0.35, STEAM_TAU = 2.0;
// Abelone's flat: the anti side's third gallery
const AB = { k: 3, z0: 6, z1: 10 };
const zWinA = AB.z0 + (WIN[0] + WIN[1]) / 2;                  // her window's middle (u = z on the anti side)

// ---------------------------------------------------------------- colour
// Dulse's dawn is "Broth gold" (15-canon.js). At supper with the court's lamps down, the court is navy and the gold is
// in the windows, each a colour of its own.
const LAMP = {
  amber: '#ffb45a', warm: '#ffd59a', cream: '#fff0d6', white: '#eef2ff', tube: '#dff2ff', green: '#a8eb8a', rose: '#ff9db2',
  red: '#ff6a4c', orange: '#ff9442', yellow: '#ffe070', screen: '#78aaff', grow: '#ff66de', teal: '#82ecd8', lilac: '#c4a2ff', lime: '#d8f27a',
};
const PAINT = ['#e9dcc0', '#d9c27a', '#a9c4a0', '#c98a6a', '#a8bcd0', '#d9a8b0', '#b8b08a', '#e6e2d8', '#9a8aa8', '#c4a888', '#88a8a0', '#d8b890', '#c8d0b0', '#b0a0c0'];
const CURT = ['#8a2f38', '#2f5a6a', '#c9a24a', '#6a7a3a', '#a85a2a', '#4a4a7a', '#d9cbb0', '#7a3a6a', '#3a6a4a', '#b88a8a'];
const DULSE = {
  ...PALETTES.dim,
  walls: ['#5d6678', '#545e72', '#636a7c', '#58627a', '#6a6e80', '#4e586c'],
  dado: ['#3a4050', '#40465a', '#363c4c', '#444a58'],
  trim: ['#a89c86', '#9a907c', '#b0a48c', '#8f8672'],
  doors: ['#8a3a34', '#2f5a6a', '#c4a050', '#5a6a3a', '#d9cbb0', '#3a4a7a', '#7a4a6a', '#a8643a'],
  awnings: [['#8a3a34', '#d9cbb0'], ['#2f5a6a', '#d9cbb0'], ['#c4a050', '#e6dcc4'], ['#3a4a7a', '#d0c8b4'], ['#5a6a3a', '#d6ccb4']],
  signs: [['#1e2433', '#e9d8a8'], ['#2a1e18', '#f0dcb4'], ['#e7dcc0', '#1e2433'], ['#3a2a22', '#e9c877'], ['#24303a', '#e6dcc6'], ['#5a2a22', '#f1e3c4']],
  floor: '#5c606a', strip: '#4a4e58', court: '#6c707a', ceiling: '#3e465c', rib: '#6a7080',
  rooms: ['#c9a36a', '#a9b08a', '#b98a6a', '#9aa6a0', '#d0b890', '#b7a088', '#c4b26e'],
  metal: '#4c5058', brass: '#a88a4a', glass: '#a8c0cc',
  leaf: ['#5f7a58', '#56724e', '#6a845e', '#4c6a4c', '#628060', '#58745a'],
  bloom: ['#e9dcc8', '#d9b07a', '#c98a8a', '#e0c870', '#b8a0c8'],
  tub: ['#7a5a48', '#6a6a70', '#5a5048', '#8a6a52'],
  lamp: '#ffd8a0', window: [LAMP.amber, LAMP.warm, LAMP.green, LAMP.rose, LAMP.yellow, LAMP.orange, LAMP.teal, LAMP.cream, LAMP.lilac, LAMP.white],
  shop: '#ffd49a', goods: 0.6,
};
// what people wear in Dulse: everything; the broth gold turns up in linings
const WEAR = ['#c9563c', '#d98c2b', '#e2c14a', '#6f9a3e', '#3f8a7a', '#3a6ea5', '#5b4b9a', '#a34b86', '#d7d2c4', '#8c8577', '#2f3b45', '#b5553f', '#e7e1d3', '#7a4a2e', '#4f6f8f', '#c7a36a', '#e7c27a'];
// a surface painted p under a lamp of colour l: its colour as light, times k
const lc = (p, l, k = 1) => { const a = rgb(p), b = rgb(l); return [a[0] * b[0] * k, a[1] * b[1] * k, a[2] * b[2] * k]; };

// ---------------------------------------------------------------- small helpers in a bay's own co-ordinates
// u along the gallery, y up from the gallery's floor, v into the room (the gallery at v < 0)
// a face looking toward -v at depth v (out of a room, toward the court), and one looking +v (into it)
const faceOut = (g, u0, u1, y0, y1, v, col, e = 0) => g.quad([u1, y0, v], [u0, y0, v], [u0, y1, v], [u1, y1, v], col, e);
const faceIn = (g, u0, u1, y0, y1, v, col, e = 0) => g.quad([u0, y0, v], [u1, y0, v], [u1, y1, v], [u0, y1, v], col, e);
// a wall across u at u = c, seen from +u (dir 1) or -u (dir -1)
const sideFace = (g, c, v0, v1, y0, y1, dir, col, e = 0) => { if (dir > 0) g.quad([c, y0, v1], [c, y0, v0], [c, y1, v0], [c, y1, v1], col, e); else g.quad([c, y0, v0], [c, y0, v1], [c, y1, v1], [c, y1, v0], col, e); };
// the same faces cut into cells under half a metre, so that the light baked into their corners can fall off across them
const cells = (L) => Math.max(1, Math.ceil(L / 0.42));
function gq(g, o, eu, ev, col, e = 0) {
  const nu = cells(Math.hypot(eu[0], eu[1], eu[2])), nv = cells(Math.hypot(ev[0], ev[1], ev[2]));
  const p = (s, t) => [o[0] + eu[0] * s + ev[0] * t, o[1] + eu[1] * s + ev[1] * t, o[2] + eu[2] * s + ev[2] * t];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) g.quad(p(i / nu, j / nv), p((i + 1) / nu, j / nv), p((i + 1) / nu, (j + 1) / nv), p(i / nu, (j + 1) / nv), col, e);
}
const gOut = (g, u0, u1, y0, y1, v, col, e = 0) => gq(g, [u1, y0, v], [u0 - u1, 0, 0], [0, y1 - y0, 0], col, e);
const gIn = (g, u0, u1, y0, y1, v, col, e = 0) => gq(g, [u0, y0, v], [u1 - u0, 0, 0], [0, y1 - y0, 0], col, e);
const gSide = (g, c, v0, v1, y0, y1, dir, col, e = 0) => (dir > 0 ? gq(g, [c, y0, v1], [0, 0, v0 - v1], [0, y1 - y0, 0], col, e) : gq(g, [c, y0, v0], [0, 0, v1 - v0], [0, y1 - y0, 0], col, e));
const gFloor = (g, u0, v0, u1, v1, y, col, down = false, e = 0) => (down ? gq(g, [u0, y, v0], [u1 - u0, 0, 0], [0, 0, v1 - v0], col, e) : gq(g, [u0, y, v1], [u1 - u0, 0, 0], [0, 0, v0 - v1], col, e));
// a wall along u at v0..v1 thick with rectangular holes [a0, a1, y0, y1]: outer face, inner face, reveals
function holed(g, u0, u1, H, v0, v1, holes, cOut, cIn, cRev) {
  const hs = holes.slice().sort((p, q) => p[0] - q[0]);
  for (const [v, f, col] of [[v0, gOut, cOut], [v1, gIn, cIn]]) {
    let at = u0;
    for (const h of hs) { f(g, at, h[0], 0, H, v, col); if (h[2] > 0) f(g, h[0], h[1], 0, h[2], v, col); f(g, h[0], h[1], h[3], H, v, col); at = h[1]; }
    f(g, at, u1, 0, H, v, col);
  }
  for (const h of hs) {
    sideFace(g, h[0], v0, v1, h[2], h[3], 1, cRev); sideFace(g, h[1], v0, v1, h[2], h[3], -1, cRev);
    g.floor(h[0], v0, h[1], v1, h[3], cRev, { down: true });
    if (h[2] > 0.01) g.floor(h[0], v0, h[1], v1, h[2], cRev);
  }
}

// ---------------------------------------------------------------- light, baked into a room's corners
// Walls are what walls are (distemper, old white, a faded paper, a painted dado); the colour is the lamp's. Every vertex
// drawn for a room is given the light that reaches it from the room's lamps: colour times power / (1 + d^2/reach^2),
// turned by how the face looks at the lamp, cut above a shade's rim (down), aimed (dir, cone), and kept to the lamp's own
// part of the flat (v0..v1, so the front room's lamp does not light the room behind). The vertex keeps its paint and
// takes the light's hue; its emit carries how bright. Inside (v > 0.15) that is all its light; outside, on the gallery,
// the spill from the window is added to the court's own.
const WALLS = ['#e8dfc9', '#ece8dc', '#ddd2b8', '#e4dccb', '#d9d4c6', '#e6dfd0', '#d8cdb2', '#e2d6c2'];
const DADOS = ['#6a7a5a', '#8a4a3a', '#4a5a6a', '#b0985a', '#5a4a3a', '#7a8a8a', '#9a6a4a', '#5a6a7a'];
const WOOD = ['#7a5638', '#8a6a4a', '#5a4030', '#9a7a52', '#6a4a34', '#a8845a', '#4a3a2c'];
function bake(g, from, lights, o) {
  const P = g.pos, N = g.nrm, C = g.col, Em = g.emit, n = P.length / 3, ox = o.org[0], oz = o.org[2], vx = o.vd[0], vz = o.vd[1];
  for (let i = from; i < n; i++) {
    if (Em[i] > 1.5) continue;                       // a lamp itself: leave it
    const x = P[3 * i], y = P[3 * i + 1], z = P[3 * i + 2], v = (x - ox) * vx + (z - oz) * vz;
    if ((v > 0.15) !== o.inside) continue;
    let lr = o.amb[0], lg = o.amb[1], lb = o.amb[2];
    for (const L of lights) {
      if (v < L.v0 || v > L.v1) continue;
      const dx = L.x - x, dy = L.y - y, dz = L.z - z, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2) + 1e-4;
      let f = L.pow / (1 + d2 / L.r2);
      f *= 0.25 + 0.75 * Math.max(0, (dx * N[3 * i] + dy * N[3 * i + 1] + dz * N[3 * i + 2]) / d);
      if (dy < -0.02 && L.down !== undefined) f *= L.down;
      if (L.dir) f *= Math.max(0, -(dx * L.dir[0] + dy * L.dir[1] + dz * L.dir[2]) / d) ** L.cone;
      lr += L.c[0] * f; lg += L.c[1] * f; lb += L.c[2] * f;
    }
    const m = Math.max(lr, lg, lb, 1e-4), k = 4 * i;
    if (o.inside) { C[k] *= lr / m; C[k + 1] *= lg / m; C[k + 2] *= lb / m; Em[i] = o.E * m; }
    else { const w = m / (m + 0.12); C[k] *= 1 + (lr / m - 1) * w; C[k + 1] *= 1 + (lg / m - 1) * w; C[k + 2] *= 1 + (lb / m - 1) * w; Em[i] += o.E * m; }
  }
}

// ---------------------------------------------------------------- a front room
// A bay of a gallery: a front room 4 m wide behind a door and a window, and through a door in its back wall a second
// room. Everything in it is drawn in a frame of the room's own: a runs across the room from its door's end (0 to 4),
// y up, v in from the window (0 to DEEP). R is the household: { lamp (colour), kind (pendant | bulb | lantern | tube |
// standard | none), wall, dado, k (how bright), dark, curtain, door, num, open (the window), doorOpen, shade, inner
// (where the back door is, [a0, a1], or false), lamp2 (the back room's light) }. Returns the room's helpers; when the
// household is drawn, room.finish() bakes the light into all of it.
function roomShell(deck, P, run, b, R) {
  const g = P.g, ds = R.doorSide === undefined ? 0 : R.doorSide, u0 = b.u0, u1 = b.u1, W = u1 - u0;
  const U = (a) => (ds ? u1 - a : u0 + a);                 // across the room, from its door's end
  const span = (a0, a1) => (ds ? [U(a1), U(a0)] : [U(a0), U(a1)]);
  const lampC = R.dark ? '#3a4460' : R.lamp, srng = makeRng('shell' + (R.num || u0));
  const tintP = (c) => (c ? mixc(c, lc(c, lampC, R.dark ? 0.5 : 1.35), R.dark ? 0.75 : 0.5) : c);
  const n0 = { g: g.pos.length / 3, c: P.c.pos.length / 3 };
  const room = {
    R, run, b, g, P, U, span, ds, W, lights: [], out: [],
    at: (a, y, v) => run.pt(U(a), y, v),
    // a deck heading for a direction given in the room's own (a, v)
    yaw: (da, dv) => { const d = run.dir(ds ? -da : da, dv); return Math.atan2(d[0], d[1]); },
    box(a0, y0, v0, a1, y1, v1, col, o) { const [p, q] = span(a0, a1); g.box(p, y0, v0, q, y1, v1, col, o); return room; },
    cyl(a, y, v, r0, r1, h, n, col, o) { g.cyl(U(a), y, v, r0, r1, h, n, col, o); return room; },
    blob(a, y, v, r, d, col, o) { g.blob(U(a), y, v, r, d, col, o); return room; },
    tube(pts, r, n, col, o) { g.tube(pts.map((p) => [U(p[0]), p[1], p[2]]), r, n, col, o); return room; },
    // a picture or a panel on the back wall, or on a side wall (side 0 the door's end, 1 the far end), d off the wall
    onBack(a0, a1, y0, y1, col, e = 0, d = 0.012) { const [p, q] = span(a0, a1); faceOut(g, p, q, y0, y1, DEEP - d, col, e); return room; },
    onSide(side, v0, v1, y0, y1, col, e = 0, d = 0.072) { const a = side ? W - d : d, c = U(a); sideFace(g, c, v0, v1, y0, y1, (side ? -1 : 1) * (ds ? -1 : 1), col, e); return room; },
    put(kind, a, y, v, da, dv, o = {}) { deck.put(kind, { p: room.at(a, y, v), yaw: room.yaw(da, dv), ...o, ...(o.color ? { color: tintP(o.color) } : {}) }); return room; },
    // people: sitting (seat height y) or standing, facing (da, dv)
    sit(a, v, da, dv, o = {}) { deck.people([{ p: room.at(a, o.y || 0.46, v), sit: true, yaw: room.yaw(da, dv), color: tintP(o.color), child: o.child }]); return room; },
    stand(a, v, da, dv, o = {}) { deck.people([{ p: room.at(a, o.y || 0, v), yaw: room.yaw(da, dv), color: tintP(o.color), child: o.child, walk: o.walk }]); return room; },
    glow(a, y, v, color, power, size, o = {}) { deck.glow([{ p: room.at(a, y, v), color, power, size, ...o }]); return room; },
    // colours are painted as they are: the light is baked in at the end
    lit: (p, k = 1) => shade(p, Math.min(k, 1.2)),
    e: (x) => x,
    // a light of the room's: at (a, y, v), colour, power, reach; o: down (what passes the shade upward), dir [da, dy, dv]
    // and cone (how tight), v0..v1 (the part of the flat it reaches), out (true: a light on the gallery side)
    light(a, y, v, c, pow, reach, o = {}) {
      const p = room.at(a, y, v), L = { x: p[0], y: p[1], z: p[2], c: rgb(c), pow, r2: reach * reach, down: o.down, v0: o.v0 === undefined ? -3 : o.v0, v1: o.v1 === undefined ? DEEP + 0.12 : o.v1 };
      if (o.dir) { const d = run.dir(ds ? -o.dir[0] : o.dir[0], o.dir[2]), l = Math.hypot(d[0], o.dir[1], d[1]); L.dir = [d[0] / l, o.dir[1] / l, d[1] / l]; L.cone = o.cone || 1; }
      (o.out ? room.out : room.lights).push(L); return room;
    },
    finish() {
      const org = run.pt(u0, 0, 0), vd = run.dir(0, 1), l = rgb(lampC);
      const amb = R.dark ? [0.02, 0.024, 0.04] : [0.04 + 0.035 * l[0], 0.04 + 0.035 * l[1], 0.04 + 0.035 * l[2]];
      for (const [geo, from] of [[g, n0.g], [P.c, n0.c]]) {
        bake(geo, from, room.lights, { org, vd, inside: true, amb, E: R.dark ? 0.8 : 0.95 });
        bake(geo, from, room.out, { org, vd, inside: false, amb: [0, 0, 0], E: 0.75 });
      }
    },
  };
  const [d0, d1] = span(DOOR[0], DOOR[1]), [w0, w1] = span(WIN[0], WIN[1]), trim = R.trim || '#a89c86', wall = b.wall;
  const paint = R.wall || WALLS[0], flo = R.floor || '#8a6a4a';
  // the wall on the gallery, with its door and window
  holed(g, u0, u1, 3, 0, 0.2, [[d0, d1, 0, DOOR[2]], [w0, w1, WIN[2], WIN[3]]], wall, paint, trim);
  for (const [p, q] of [[u0, d0 - 0.09], [d1 + 0.09, u1]]) if (q - p > 0.05) g.box(p, 0, -0.025, q, 0.8, 0, b.dado, { skip: 'bs' });
  g.box(u0 - 0.05, 0, -0.04, u0 + 0.05, 3, 0, shade(wall, 0.8), { skip: 'tbs' });
  // the window: a frame, a mullion and a bar, glass (or a casement standing open), a sill each side
  const fw = 0.06, wm = (w0 + w1) / 2, wb = WIN[2] + 1.05;
  g.box(w0, WIN[2], -0.03, w0 + fw, WIN[3], 0.12, trim, { skip: 'tb' }).box(w1 - fw, WIN[2], -0.03, w1, WIN[3], 0.12, trim, { skip: 'tb' });
  g.box(w0, WIN[2], -0.03, w1, WIN[2] + fw, 0.12, trim, { skip: 'b' }).box(w0, WIN[3] - fw, -0.03, w1, WIN[3], 0.12, trim, { skip: 't' });
  g.box(w0 - 0.07, WIN[2] - 0.05, -0.1, w1 + 0.07, WIN[2], 0.02, shade(trim, 0.85));
  g.box(w0 - 0.04, WIN[2] - 0.03, 0.2, w1 + 0.04, WIN[2], 0.36, '#b8a888');
  if (R.open) {
    for (const x of [w0 + 0.03, w1 - 0.03]) {
      const L = (w1 - w0) / 2 - 0.06, xa = x - 0.02, xb = x + 0.02, ya = WIN[2] + 0.03, yb = WIN[3] - 0.03, va = 0.2, vb = 0.2 + L;
      g.box(xa, ya, va, xb, ya + 0.05, vb, trim).box(xa, yb - 0.05, va, xb, yb, vb, trim).box(xa, ya, vb - 0.05, xb, yb, vb, trim).box(xa, ya, va, xb, yb, va + 0.05, trim);
      P.gl.quad([x, ya, va], [x, ya, vb], [x, yb, vb], [x, yb, va], deck.pal.glass);
    }
  } else {
    g.box(wm - 0.025, WIN[2] + fw, 0.02, wm + 0.025, WIN[3] - fw, 0.08, trim, { skip: 'tb' }).box(w0 + fw, wb - 0.02, 0.03, w1 - fw, wb + 0.02, 0.07, trim);
    P.gl.quad([w1 - fw, WIN[2] + fw, 0.05], [w0 + fw, WIN[2] + fw, 0.05], [w0 + fw, WIN[3] - fw, 0.05], [w1 - fw, WIN[3] - fw, 0.05], deck.pal.glass);
  }
  // the door (shut, or standing open into the room), its lamp and its number
  const door = R.door || b.door, hu = ds ? d0 + 0.12 : d1 - 0.12;
  g.box(d0 - 0.08, 0, -0.04, d0, DOOR[2] + 0.08, 0.02, trim, { skip: 'b' }).box(d1, 0, -0.04, d1 + 0.08, DOOR[2] + 0.08, 0.02, trim, { skip: 'b' }).box(d0, DOOR[2], -0.04, d1, DOOR[2] + 0.08, 0.02, trim);
  if (R.doorOpen) { const hg = ds ? d1 : d0, s = ds ? -1 : 1; g.box(Math.min(hg, hg + s * 0.05), 0.02, 0.22, Math.max(hg, hg + s * 0.05), DOOR[2] - 0.01, 0.2 + (d1 - d0) - 0.04, door); }
  else {
    g.box(d0 + 0.02, 0.02, 0.06, d1 - 0.02, DOOR[2] - 0.01, 0.11, door, { skip: 'b' });
    g.box(d0 + 0.14, 0.2, 0.045, d1 - 0.14, 0.95, 0.06, shade(door, 1.15), { skip: 's' }).box(d0 + 0.14, 1.08, 0.045, d1 - 0.14, DOOR[2] - 0.16, 0.06, shade(door, 1.15), { skip: 's' });
    g.box(hu - 0.02, 0.98, -0.02, hu + 0.02, 1.1, 0.06, deck.pal.brass, { skip: 's' });
  }
  room.handle = run.pt(hu, 1.04, -0.01); room.hu = hu;
  const lu = (d0 + d1) / 2, la = DOOR[0] + (DOOR[1] - DOOR[0]) / 2;
  g.box(lu - 0.12, DOOR[2] + 0.1, -0.12, lu + 0.12, DOOR[2] + 0.13, 0, '#2a2c30');
  if (R.porch !== false) { g.box(lu - 0.09, DOOR[2] + 0.13, -0.1, lu + 0.09, DOOR[2] + 0.22, -0.02, '#ffe9c0', { emit: 2.2 }); deck.glow([{ p: run.pt(lu, DOOR[2] + 0.17, -0.14), color: '#ffd8a0', power: 0.7, size: 0.4 }]); room.light(la, DOOR[2] + 0.1, -0.2, '#ffd8a0', 0.55, 0.9, { out: true }); }
  if (R.num && b.fine && !R.doorOpen) deck.sign(String(R.num), { at: run.pt(lu, 1.6, 0.035), n: run.dir(0, -1), h: 0.1, w: 0.2, style: 'plate', font: 'cond' });
  g.floor(d0 + 0.03, -0.55, d1 - 0.03, -0.02, 0.01, shade(door, 0.55));
  // the window's light out on the gallery: a pool on the walkway, the wall round the window, whoever passes
  if (!R.dark) { const [pa, pb] = span(WIN[0] - 0.5, WIN[1] + 0.5); gFloor(g, pa, -GAL + 0.5, pb, -0.03, 0.012, deck.pal.floor); const wm2 = (WIN[0] + WIN[1]) / 2, kk = R.k || 1; room.light(wm2, 1.75, 0.3, R.lamp, 2.2 * kk, 1.8, { out: true, dir: [0, -0.45, -1], cone: 0.8 }).light(wm2, 1.65, -0.1, R.lamp, 0.7 * kk, 1.1, { out: true }); if (R.doorOpen) room.light(0.7, 1.4, 0.4, R.lamp, 2.0 * kk, 1.6, { out: true, dir: [0, -0.4, -1], cone: 0.8 }); }
  // inside: floor, ceiling, walls (the back one with its door through), a dado, a skirting
  const a0 = 0.06, a1 = W - 0.06, [p0, p1] = span(a0, a1), inner = R.inner === undefined ? [0.4, 1.2] : R.inner;
  gFloor(g, p0, 0.2, p1, DEEP, 0.02, flo);
  gFloor(g, p0, 0.2, p1, DEEP, RH, R.ceil || '#ece6da', true);
  gSide(g, p0, 0.2, DEEP, 0, RH, 1, paint); gSide(g, p1, 0.2, DEEP, 0, RH, -1, paint);
  const holes = inner ? [span(inner[0], inner[1])] : [];
  let at = p0;
  for (const [h0, h1] of holes) { gOut(g, at, h0, 0, RH, DEEP, paint); gOut(g, h0, h1, 2.05, RH, DEEP, paint); at = h1; }
  gOut(g, at, p1, 0, RH, DEEP, paint);
  if (R.dado) {
    const dc = R.dado, H = 0.8;
    gSide(g, p0 + 0.006, 0.2, DEEP, 0, H, 1, dc); gSide(g, p1 - 0.006, 0.2, DEEP, 0, H, -1, dc);
    at = p0; for (const [h0, h1] of holes) { gOut(g, at, h0, 0, H, DEEP - 0.006, dc); at = h1; } gOut(g, at, p1, 0, H, DEEP - 0.006, dc);
    for (const [p, q] of [[p0, d0 - 0.02], [d1 + 0.02, p1]]) if (q - p > 0.05) gIn(g, p, q, 0, H, 0.206, dc);
    room.box(0.07, H, DEEP - 0.025, W - 0.07, H + 0.04, DEEP - 0.005, trim);
  }
  // one wall patched: fresher paint over a mended place
  if (R.patch !== false && srng() < 0.55) room.onSide(1, srng.f(0.8, 2.2), srng.f(2.6, 3.8), srng.f(1.0, 1.6), srng.f(1.9, 2.5), shade(paint, 1.06), 0, 0.066);
  for (const [p, q] of [[p0, holes[0] ? holes[0][0] : p1], ...(holes[0] ? [[holes[0][1], p1]] : [])]) faceOut(g, p, q, 0, 0.1, DEEP - 0.015, '#5a4a3a');
  if (inner) backRoom(room, srng, inner);
  if (!R.dark) lampOf(room, R);
  else room.light(2.6, 1.6, -0.8, '#56689e', 0.5, 1.6, { v0: -3 });
  // curtains, drawn back (nobody here draws them at supper)
  if (R.curtain) for (const [a, b2] of [[WIN[0] - 0.22, WIN[0] + 0.12], [WIN[1] - 0.12, WIN[1] + 0.22]]) {
    for (let i = 0; i < 4; i++) {
      const x0 = lerp(a, b2, i / 4), x1 = lerp(a, b2, (i + 1) / 4), va = 0.24 + (i % 2) * 0.05, vb = 0.24 + ((i + 1) % 2) * 0.05, [q0, q1] = span(x0, x1);
      P.c.quad([q0, WIN[2] - 0.15, ds ? vb : va], [q1, WIN[2] - 0.15, ds ? va : vb], [q1, WIN[3] + 0.12, ds ? va : vb], [q0, WIN[3] + 0.12, ds ? vb : va], shade(R.curtain, i % 2 ? 1 : 0.85));
    }
    room.tube([[WIN[0] - 0.3, WIN[3] + 0.14, 0.26], [WIN[1] + 0.3, WIN[3] + 0.14, 0.26]], 0.012, 4, '#3a3028');
  }
  return room;
}
// The room behind: through the door in the back wall, a second room in a light of its own (a bedroom, the kitchen, the
// children's room), so that a flat has depth from the gallery.
function backRoom(r, rng, [ia0, ia1]) {
  const g = r.g, R = r.R, V0 = DEEP, V1 = DEEP + 2.3, b0 = 0.06, b1 = Math.min(r.W - 0.06, ia1 + 1.5), [q0, q1] = r.span(b0, b1), [h0, h1] = r.span(ia0, ia1);
  const paint = R.wall2 || rng.pick(WALLS), c2 = R.dark ? '#3a4460' : (R.lamp2 || rng.pick(['#ffd8a0', '#ffe8c8', '#ffc890', '#fff0dc', '#e8d8ff']));
  // the door's reveal, then the room: floor, ceiling, three walls
  sideFace(g, h0, V0, V0 + 0.1, 0, 2.05, 1, paint); sideFace(g, h1, V0, V0 + 0.1, 0, 2.05, -1, paint);
  g.floor(h0, V0, h1, V0 + 0.1, 2.05, paint, { down: true }); g.floor(h0, V0, h1, V0 + 0.1, 0.02, R.floor || '#8a6a4a');
  r.box(ia0 - 0.07, 0, DEEP - 0.03, ia0, 2.12, DEEP, '#a89c86').box(ia1, 0, DEEP - 0.03, ia1 + 0.07, 2.12, DEEP, '#a89c86').box(ia0 - 0.07, 2.05, DEEP - 0.03, ia1 + 0.07, 2.12, DEEP, '#a89c86');
  const vb = V0 + 0.1;
  gFloor(g, q0, vb, q1, V1, 0.02, R.floor2 || rng.pick(['#8a6a4a', '#6a5040', '#9a8a70', '#7a6a5a']));
  gFloor(g, q0, vb, q1, V1, RH, '#ece6da', true);
  gOut(g, q0, q1, 0, RH, V1, paint); gSide(g, q0, vb, V1, 0, RH, 1, paint); gSide(g, q1, vb, V1, 0, RH, -1, paint);
  // the walls between the front room and this one, seen from inside it
  gIn(g, q0, h0, 0, RH, vb, paint); gIn(g, h1, q1, 0, RH, vb, paint); gIn(g, h0, h1, 2.05, RH, vb, paint);
  const ma = (b0 + b1) / 2, mv = (vb + V1) / 2;
  if (!R.dark) {
    r.blob(ma, RH - 0.14, mv, [0.06, 0.07, 0.06], 0, '#fff6e6', { emit: 4 });
    r.light(ma, RH - 0.25, mv, c2, 1.25, 1.5, { v0: DEEP - 0.6, v1: V1 + 0.1 });
  } else r.light(ma, 1.4, mv, '#202840', 0.3, 1.5, { v0: DEEP - 0.6, v1: V1 + 0.1 });
  // what is in it, seen through the door: a bed and a blanket, a chest, someone going by
  const what = R.back || rng.pick(['bed', 'bed', 'kids', 'kitchen', 'bath']);
  r.back = what; r.backAt = [ma, mv];
  if (what === 'bed' || what === 'kids' || what === 'coats') {
    const ba = ia0 + 0.2, bA = Math.min(b1 - 0.1, ba + 1.4);
    r.box(ba, 0.02, V1 - 1.95, bA, 0.42, V1 - 0.05, rng.pick(WOOD)).box(ba + 0.04, 0.42, V1 - 1.9, bA - 0.04, 0.52, V1 - 0.1, '#ece8de');
    r.box(ba + 0.02, 0.5, V1 - 1.4, bA - 0.02, 0.56, V1 - 0.12, R.quilt || rng.pick(['#8a3a34', '#3a5a7a', '#c4a050', '#5a7a4a', '#a35a7a', '#d9cbb0']));
    r.box(ba, 0.02, V1 - 0.1, bA, 1.0, V1 - 0.04, rng.pick(WOOD));
    r.blob((ba + bA) / 2, 0.6, V1 - 0.32, [0.26, 0.07, 0.13], 0, '#f4f0e6');
    if (what === 'kids') { r.box(ba, 1.15, V1 - 1.95, bA, 1.2, V1 - 0.05, rng.pick(WOOD)).box(ba + 0.02, 1.2, V1 - 1.4, bA - 0.02, 1.27, V1 - 0.12, rng.pick(WEAR)); for (let i = 0; i < 3; i++) r.blob(ba + 0.2 + i * 0.35, 0.62, V1 - 1.2, 0.07, 0, rng.pick(WEAR)); }
    if (what === 'coats') for (let i = 0; i < 14; i++) r.box(ba + rng.f(0, 1.1), 0.56 + i * 0.035, V1 - rng.f(0.5, 1.9), ba + rng.f(0.3, 1.4), 0.6 + i * 0.035, V1 - rng.f(0.2, 0.6), rng.pick(WEAR));
    r.box(b1 - 0.55, 0.02, vb + 0.05, b1 - 0.05, 0.85, vb + 0.5, rng.pick(WOOD));
  } else if (what === 'kitchen') {
    r.box(b0 + 0.05, 0.02, V1 - 0.6, b1 - 0.05, 0.9, V1 - 0.02, '#a8a8a0').box(b0 + 0.03, 0.9, V1 - 0.62, b1 - 0.03, 0.94, V1, '#d0ccc0');
    for (let a = b0 + 0.3; a < b1 - 0.2; a += 0.45) r.cyl(a, 0.94, V1 - 0.32, 0.12, 0.12, rng.f(0.1, 0.22), 10, rng.pick(['#9a9aa0', '#8a3a34', '#3a5a6a']));
    r.box(b0 + 0.2, 1.5, V1 - 0.3, b1 - 0.2, 1.53, V1 - 0.02, rng.pick(WOOD));
  } else {
    r.cyl(ma, 0.02, V1 - 0.6, 0.38, 0.4, 0.55, 12, '#e8e8e8', { top: '#c8d8e0' });
    r.box(b0 + 0.05, 1.3, V1 - 0.03, b0 + 0.55, 1.9, V1 - 0.015, '#c8d8e0', { emit: 0.6 });
    r.tube([[b0 + 0.2, 1.8, vb + 0.4], [b1 - 0.2, 1.8, vb + 0.4]], 0.008, 3, '#d8d0c0');
    for (let a = b0 + 0.35; a < b1 - 0.3; a += 0.32) r.box(a, 1.3, vb + 0.39, a + 0.22, 1.8, vb + 0.41, rng.pick(WEAR));
  }
  if (!R.dark && R.backFolk !== false && rng() < 0.45) r.stand(rng.f(b0 + 0.4, b1 - 0.4), rng.f(vb + 0.5, V1 - 0.6), rng.f(-1, 1), rng.f(-1, 1), { color: rng.pick(WEAR), child: rng() < 0.3 });
}

// The light of a room: its fitting, a bright point where the bulb is, and the light it gives (see bake)
function lampOf(room, R) {
  const L = R.lamp, k = R.k || 1, mid = (WIN[0] + WIN[1]) / 2 + 0.1, v = R.lampV || 2.3, sh = R.shade || mixc(L, '#ffffff', 0.3);
  const cord = (y) => room.box(mid - 0.006, y, v - 0.006, mid + 0.006, RH, v + 0.006, '#2a2626', { skip: 'tb' });
  if (R.kind === 'pendant') {
    cord(1.98); room.cyl(mid, 1.78, v, 0.3, 0.07, 0.24, 10, shade(sh, 0.8), { smooth: false, cap: false });
    room.cyl(mid, 1.775, v, 0.27, 0.27, 0.01, 10, '#fff4e0', { emit: 5 * k, base: true, cap: false, smooth: false });
    room.glow(mid, 1.74, v, L, 1.3 * k, 0.5);
    room.light(mid, 1.7, v, L, 2.0 * k, 1.45, { down: 0.3 });
  } else if (R.kind === 'bulb') {
    cord(2.12); room.blob(mid, 2.05, v, [0.06, 0.08, 0.06], 0, '#fffaf0', { emit: 7 * k });
    room.glow(mid, 2.05, v, L, 2.2 * k, 0.6);
    room.light(mid, 2.05, v, L, 1.6 * k, 1.9);
  } else if (R.kind === 'lantern') {
    cord(2.2); room.blob(mid, 1.98, v, [0.3, 0.27, 0.3], 1, L, { emit: 2.2 * k, shadeBottom: 0.9 });
    room.glow(mid, 1.98, v, L, 1.5 * k, 1.0);
    room.light(mid, 1.95, v, L, 1.7 * k, 1.7, { down: 0.75 });
  } else if (R.kind === 'tube') {
    room.box(mid - 0.65, RH - 0.06, v - 0.06, mid + 0.65, RH, v + 0.06, '#f4f8ff', { emit: 6 * k });
    room.glow(mid - 0.35, RH - 0.1, v, L, 0.9 * k, 0.6).glow(mid + 0.35, RH - 0.1, v, L, 0.9 * k, 0.6);
    room.light(mid - 0.4, RH - 0.15, v, L, 0.9 * k, 2.2).light(mid + 0.4, RH - 0.15, v, L, 0.9 * k, 2.2);
  } else if (R.kind === 'standard') {
    const a = R.lampA || 3.5, vv = R.lampV || 3.6;
    room.cyl(a, 0.02, vv, 0.16, 0.12, 0.04, 8, '#3a3434', { smooth: false }).cyl(a, 0.06, vv, 0.015, 0.015, 1.36, 4, '#3a3434', { cap: false });
    room.cyl(a, 1.38, vv, 0.24, 0.17, 0.3, 10, sh, { cap: false, smooth: false, emit: 1.6 * k });
    room.glow(a, 1.5, vv, L, 1.3 * k, 0.6);
    room.light(a, 1.45, vv, L, 1.9 * k, 1.3, { down: 0.45 });
  }
}

// ---------------------------------------------------------------- furniture drawn into a room (its light is baked in after)
function table(r, a, v, w, d, h, col, legCol = '#4a3a2c') {
  r.box(a - w / 2, h - 0.04, v - d / 2, a + w / 2, h, v + d / 2, col);
  for (const sa of [-1, 1]) for (const sv of [-1, 1]) r.box(a + sa * (w / 2 - 0.06) - 0.025, 0.02, v + sv * (d / 2 - 0.06) - 0.025, a + sa * (w / 2 - 0.06) + 0.025, h - 0.04, v + sv * (d / 2 - 0.06) + 0.025, legCol, { skip: 'tb' });
  return h;
}
function bowl(r, a, y, v, food = '#d9b860', s = 1) { r.cyl(a, y, v, 0.045 * s, 0.075 * s, 0.06 * s, 8, '#e8e2d4', { top: food }); }
function chair(r, a, v, da, dv, col) { r.put('chair', a, 0.02, v, da, dv, { color: col }); }
const BOOKS = ['#8a3a34', '#2f5a6a', '#c4a050', '#5a6a3a', '#d9cbb0', '#3a4a7a', '#e8e0d0', '#7a4a6a'];
function shelfOf(r, a0, a1, y, v, n, rng) {
  r.box(a0, y, DEEP - 0.3, a1, y + 0.03, DEEP - 0.02, '#6a5040');
  for (let a = a0 + 0.08; a < a1 - 0.1; a += rng.f(0.1, 0.2)) { if (rng() < 0.2) continue; const h = rng.f(0.1, 0.3); r.box(a, y + 0.03, DEEP - 0.25, a + rng.f(0.05, 0.12), y + 0.03 + h, DEEP - 0.06, rng.pick(BOOKS)); }
}
function picture(r, a, y, w, h, col, rng) {
  r.onBack(a - w / 2 - 0.03, a + w / 2 + 0.03, y - h / 2 - 0.03, y + h / 2 + 0.03, '#3a2e26', 0, 0.012);
  r.onBack(a - w / 2, a + w / 2, y - h / 2, y + h / 2, col, 0, 0.02);
  if (rng && rng() < 0.6) r.onBack(a - w * 0.3, a + w * rng.f(-0.1, 0.3), y - h * 0.3, y + h * rng.f(-0.1, 0.25), mixc(col, rng.pick(['#2a3a2a', '#e8dcc0', '#8a3a34']), 0.6), 0, 0.024);
}

// ---------------------------------------------------------------- what a household keeps (as ashgrove.md furnishes the Daces)
// coats on hooks on the wall by the door, a scarf, a bag
function coats(r, rng, n = 4) {
  const a = 0.075, v0 = 0.5, v1 = 1.4, y = 1.72;
  r.box(a - 0.005, y, v0, a + 0.025, y + 0.07, v1, rng.pick(WOOD));
  for (let i = 0; i < n; i++) {
    const v = lerp(v0 + 0.12, v1 - 0.12, i / Math.max(1, n - 1)), L = rng.f(0.7, 1.05), w = rng.f(0.13, 0.18);
    r.box(a + 0.03, y - L, v - w, a + 0.13, y - 0.02, v + w, rng.pick(WEAR)).box(a + 0.03, y - 0.1, v - 0.07, a + 0.15, y + 0.02, v + 0.07, rng.pick(WEAR));
    if (rng() < 0.35) r.box(a + 0.13, y - 0.65, v - 0.04, a + 0.16, y - 0.06, v + 0.04, rng.pick(WEAR));
  }
}
// shoes in pairs inside the door
function shoes(r, rng, a0 = 0.15, a1 = 0.9, v = 0.42) {
  for (let a = a0; a < a1 - 0.2; a += rng.f(0.22, 0.3)) { const c = rng.pick(['#3a2a22', '#6a3a2a', '#2a2a30', '#c94a6a', '#8a8a80', '#e8e0d0']), s = rng() < 0.3 ? 0.7 : 1; for (const d of [0, 0.11 * s]) r.box(a + d, 0.02, v, a + d + 0.09 * s, 0.1 * s, v + 0.27 * s, c); }
}
// a pile by the door: a box, a bag, papers, whatever goes out tomorrow
function pile(r, rng, a, v) {
  let y = 0.02;
  for (let i = 0; i < rng.i(2, 4); i++) { const w = rng.f(0.25, 0.45), d = rng.f(0.25, 0.4), h = rng.f(0.08, 0.3); r.box(a - w / 2 + rng.f(-0.04, 0.04), y, v - d / 2, a + w / 2, y + h, v + d / 2, rng.pick(['#b8946a', '#d0b890', '#e8e4d8', '#5a6a7a', '#8a3a34'])); y += h; }
  r.blob(a + 0.35, 0.2, v, [0.16, 0.18, 0.12], 0, rng.pick(['#3a5a6a', '#8a6a3a', '#5a4a3a']));
}
// a rug: a border and a field
function rug(r, rng, a0, v0, a1, v1) {
  const c = rng.pick(['#8a3a34', '#3a4a6a', '#6a5a3a', '#5a3a4a', '#3a5a4a', '#a8643a']);
  r.box(a0, 0.02, v0, a1, 0.026, v1, mixc(c, '#e8dcc0', 0.45)).box(a0 + 0.1, 0.026, v0 + 0.1, a1 - 0.1, 0.03, v1 - 0.1, c);
  r.box(a0 + 0.25, 0.03, (v0 + v1) / 2 - 0.08, a1 - 0.25, 0.033, (v0 + v1) / 2 + 0.08, mixc(c, '#e8dcc0', 0.6));
}
// a clock on the far wall
function clock(r, v, y, rng) {
  const a = r.W - 0.07, s = r.ds ? -1 : 1;
  r.g.at(r.U(a), y, v).rot('z', s * Math.PI / 2);
  r.g.cyl(0, 0, 0, 0.17, 0.17, 0.035, 14, '#2a2622', { smooth: false }).cyl(0, 0.035, 0, 0.145, 0.145, 0.006, 14, '#fbf6ea', { smooth: false, emit: 0.2 });
  r.g.box(-0.006, 0.042, -0.006, 0.006, 0.046, 0.12, '#1a1a1a').box(-0.006, 0.042, -0.006, 0.085, 0.046, 0.006, '#1a1a1a');
  r.g.pop().pop();
}
// children's drawings stuck to a wall (side 1, the far one; or the back wall at a0 when back is given)
function drawings(r, rng, n, v0, back) {
  for (let i = 0; i < n; i++) {
    const y = rng.f(1.05, 1.6) + (i % 2) * 0.25, w = 0.21, h = 0.28, c1 = hueOf(rng()), c2 = hueOf(rng());
    if (back !== undefined) { const a = back + i * 0.3; r.onBack(a, a + w, y, y + h, '#f4f0e6', 0, 0.014).onBack(a + 0.03, a + 0.15, y + 0.04, y + 0.12, c1, 0, 0.018).onBack(a + 0.08, a + 0.18, y + 0.14, y + 0.24, c2, 0, 0.018); }
    else { const v = v0 + i * 0.32; r.onSide(1, v, v + w, y, y + h, '#f4f0e6', 0, 0.074).onSide(1, v + 0.03, v + 0.15, y + 0.04, y + 0.12, c1, 0, 0.078).onSide(1, v + 0.08, v + 0.18, y + 0.14, y + 0.24, c2, 0, 0.078); }
  }
}
// a larder cupboard against the back wall: two doors, a knob, a basket on top
function larder(r, rng, a0, a1) {
  const c = rng.pick(['#e8e0cc', '#8aa0a0', '#a8643a', '#6a7a5a', '#c4b890']), am = (a0 + a1) / 2;
  r.box(a0, 0.02, DEEP - 0.48, a1, 2.0, DEEP - 0.02, c).box(am - 0.006, 0.08, DEEP - 0.49, am + 0.006, 1.95, DEEP - 0.48, shade(c, 0.6));
  for (const d of [-0.06, 0.04]) r.box(am + d, 1.0, DEEP - 0.52, am + d + 0.02, 1.06, DEEP - 0.48, '#a88a4a');
  r.box(a0 + 0.08, 2.0, DEEP - 0.42, a1 - 0.1, 2.16, DEEP - 0.12, '#b8946a');
}
// a shelf of jars: preserves, pickles, the rice, the dried kelp
function jars(r, rng, a0, a1, y) {
  r.box(a0, y, DEEP - 0.24, a1, y + 0.025, DEEP - 0.02, rng.pick(WOOD));
  for (let a = a0 + 0.09; a < a1 - 0.08; a += rng.f(0.12, 0.17)) {
    const h = rng.f(0.1, 0.2), rr = rng.f(0.04, 0.06), c = rng.pick(['#b8402a', '#d89030', '#7a9a3a', '#e8dcc0', '#3a5a3a', '#c8a050', '#6a2a3a']);
    r.cyl(a, y + 0.025, DEEP - 0.13, rr, rr, h, 6, c, { smooth: false }).cyl(a, y + 0.025 + h, DEEP - 0.13, rr * 0.9, rr * 0.9, 0.02, 6, rng.pick(['#c8c8c0', '#8a3a34', '#e8e0d0']), { smooth: false });
  }
}
// the starter crock (every kitchen in Merrow has one going), a cloth over its mouth
function crock(r, a, y, v) { r.cyl(a, y, v, 0.12, 0.1, 0.22, 10, '#c8b89a', { top: '#e8e4d8' }).cyl(a, y + 0.08, v, 0.123, 0.123, 0.03, 10, '#6a4a30', { cap: false }).blob(a, y + 0.22, v, [0.14, 0.03, 0.14], 0, '#ece8de'); }
// a metre of herbs under a grow lamp: the lamp's pink lies only on them
function herbs(r, rng, a0, y, v, L = 1.0) {
  r.box(a0, y, v - 0.1, a0 + L, y + 0.14, v + 0.1, '#6a5040');
  for (let a = a0 + 0.08; a < a0 + L - 0.05; a += rng.f(0.09, 0.14)) r.blob(a, y + 0.2, v + rng.f(-0.05, 0.05), [0.07, rng.f(0.07, 0.12), 0.07], 0, mixc('#4a8a3a', '#8ab85a', rng()), { lump: 0.3, seed: a * 7 });
  r.box(a0 + 0.05, y + 0.52, v - 0.025, a0 + L - 0.05, y + 0.55, v + 0.025, '#ffd0f4', { emit: 5 }).box(a0 + 0.03, y + 0.55, v - 0.035, a0 + L - 0.03, y + 0.59, v + 0.035, '#2a2a2a');
  r.light(a0 + L / 2, y + 0.45, v, LAMP.grow, 0.75, 0.38, { down: 0.1 });
  r.glow(a0 + L / 2, y + 0.5, v, '#ff70e0', 0.5, 0.45);
}
// washing on a rack: an airer with shirts and towels on it
function rack(r, rng, a, v) {
  const w = 0.8, h = 1.15;
  for (const da of [-w / 2, w / 2]) r.tube([[a + da, 0.02, v - 0.3], [a + da, h, v]], 0.01, 3, '#d8d0c0').tube([[a + da, 0.02, v + 0.3], [a + da, h, v]], 0.01, 3, '#d8d0c0');
  for (const y of [h, h - 0.35]) for (const dv of y === h ? [0] : [-0.1, 0.1]) r.tube([[a - w / 2, y, v + dv], [a + w / 2, y, v + dv]], 0.008, 3, '#d8d0c0');
  for (let x = a - w / 2 + 0.05; x < a + w / 2 - 0.12; x += rng.f(0.16, 0.26)) { const L = rng.f(0.25, 0.55), c = rng.pick(WEAR); r.box(x, h - L, v - 0.012, x + rng.f(0.12, 0.22), h, v + 0.012, c); }
}
// a kettle and a radio for the side
function kettle(r, a, y, v, col = '#c8ccd0') { r.cyl(a, y, v, 0.09, 0.07, 0.17, 8, col).blob(a, y + 0.18, v, [0.04, 0.03, 0.04], 0, '#2a2a2a').tube([[a + 0.08, y + 0.1, v], [a + 0.15, y + 0.15, v]], 0.012, 4, col); }
function radio(r, a, y, v) { r.box(a - 0.15, y, v - 0.06, a + 0.15, y + 0.17, v + 0.06, '#8a5a3a').box(a - 0.12, y + 0.03, v - 0.065, a + 0.02, y + 0.14, v - 0.06, '#d8c8a0'); }
// a counter along the back wall with a sink, a hob and what stands on it
function counter(r, rng, a0, a1, o = {}) {
  r.box(a0, 0.02, DEEP - 0.6, a1, 0.88, DEEP - 0.02, o.col || rng.pick(['#a8a8a0', '#e8e0cc', '#8aa0a0', '#c8b890'])).box(a0 - 0.02, 0.88, DEEP - 0.62, a1 + 0.02, 0.92, DEEP, '#d0ccc0');
  r.box(a0 + 0.1, 0.89, DEEP - 0.5, a0 + 0.55, 0.921, DEEP - 0.1, '#9aa0a8');
  if (o.hob !== false) { r.box(a1 - 0.62, 0.92, DEEP - 0.55, a1 - 0.08, 0.93, DEEP - 0.08, '#2a2a2a'); r.cyl(a1 - 0.35, 0.93, DEEP - 0.3, 0.13, 0.12, 0.16, 10, '#9a9aa0', { top: '#c89848' }); }
  if (o.crock !== false) crock(r, a0 + 0.75, 0.92, DEEP - 0.3);
  if (o.kettle !== false && a1 - a0 > 1.6) kettle(r, a0 + 1.1, 0.92, DEEP - 0.3);
}

// The things every flat here has: one call, with what to leave out (a string of letters: c coats, s shoes, p pile,
// r rug, k clock, d drawings, l larder, j jars, h herbs, w washing, t counter, i pictures).
function homely(r, rng, skip = '', o = {}) {
  const has = (c) => !skip.includes(c);
  if (has('c')) coats(r, rng, rng.i(3, 5));
  if (has('s')) shoes(r, rng);
  if (has('p')) pile(r, rng, 0.35, 1.75);
  if (has('r')) rug(r, rng, o.rug ? o.rug[0] : 1.4, o.rug ? o.rug[1] : 1.3, o.rug ? o.rug[2] : 3.6, o.rug ? o.rug[3] : 3.0);
  if (has('k')) clock(r, o.clockV || 1.0, 2.05, rng);
  if (has('d')) drawings(r, rng, rng.i(2, 4), o.drawV || 1.6);
  if (has('l')) larder(r, rng, 3.25, 3.93);
  if (has('j')) jars(r, rng, o.jars ? o.jars[0] : 1.4, o.jars ? o.jars[1] : 3.1, o.jarsY || 1.62);
  if (has('h')) { if (!o.herbs && !has('t')) r.box(2.1, 0.02, DEEP - 0.42, 3.1, 0.8, DEEP - 0.02, rng.pick(WOOD)); const hb = o.herbs || [2.15, has('t') ? 0.92 : 0.8, DEEP - 0.22]; herbs(r, rng, hb[0], hb[1], hb[2], 0.9); }
  if (has('w')) rack(r, rng, o.rack ? o.rack[0] : 3.3, o.rack ? o.rack[1] : 2.9);
  if (has('t')) counter(r, rng, o.counter ? o.counter[0] : 1.4, o.counter ? o.counter[1] : 3.15, o);
  if (has('i')) { picture(r, o.picA || 2.4, 2.1, 0.5, 0.36, rng.pick(PAINT), rng); r.onSide(1, 2.6, 3.2, 1.45, 1.9, '#3a2e26', 0, 0.075).onSide(1, 2.64, 3.16, 1.49, 1.86, rng.pick(PAINT), 0, 0.08); }
}

// ---------------------------------------------------------------- the households the camera comes close to
// Each takes the room (see roomShell) and draws what says who lives there, then the things every flat has (homely).
// Someone at the table on a chair (mismatched: the chairs came from three grandparents)
function seat(r, a, v, da, dv, col, o = {}) { r.sit(a, v, da, dv, { color: col, child: o.child, y: o.y }); r.put(o.stool ? 'stool' : 'chair', a + da * 0.05, 0.02, v + dv * 0.05, da, dv, { color: o.chair || ['#8a3a34', '#2f5a6a', '#c4a050', '#5a6a3a', '#7a5638', '#e8e0cc'][Math.abs(Math.round(a * 7 + v * 3)) % 6] }); }
// a sheet of paper lying flat (or nearly) at an angle
function sheet(r, a, y, v, w, d, rot, col = '#f2eee2') { r.g.at(r.U(a), y, v, rot).box(-w / 2, 0, -d / 2, w / 2, 0.004, d / 2, col).pop(); }
// a bowl of noodles: a coil in broth, chopsticks across it, steam off it
function noodleBowl(r, rng, a, y, v, s = 1) {
  r.cyl(a, y, v, 0.05 * s, 0.085 * s, 0.07 * s, 12, '#e8e2d4', { cap: false });
  r.cyl(a, y + 0.055 * s, v, 0.08 * s, 0.08 * s, 0.004, 12, '#8a5418');
  const pts = []; for (let t = 0; t < 7 * TAU; t += 0.45) { const rr = (0.01 + 0.06 * t / (7 * TAU)) * s; pts.push([a + Math.cos(t) * rr, y + 0.062 * s, v + Math.sin(t) * rr]); }
  r.tube(pts, 0.004, 3, '#f6e2a4');
  r.box(a - 0.1 * s, y + 0.07 * s, v - 0.012, a + 0.1 * s, y + 0.078 * s, v - 0.004, '#b08a5a').box(a - 0.1 * s, y + 0.07 * s, v + 0.006, a + 0.1 * s, y + 0.078 * s, v + 0.014, '#b08a5a');
  r.glow(a, y + 0.15, v, '#fff4e6', 0.07, 0.2, { move: [0.004, 0.1, 0], loop: 3 + rng() * 2, phase: rng() });
}
const HERO = {
  // a child at homework at the window under a green glass lamp, a tutor beside her; somebody cooking behind
  homework(r, deck, rng) {
    const h = table(r, 2.55, 0.66, 1.4, 0.66, 0.74, '#7a5a40');
    seat(r, 2.55, 1.2, 0, -1, '#e2c14a', { child: true, y: 0.5, chair: '#6a8a5a' });
    seat(r, 3.45, 1.05, -0.8, -0.6, '#4f6f8f', { chair: '#8a3a34' });            // the tutor, from 214, Tuesdays and Thursdays
    // the tutor's lamp: a green glass shade on a brass stem; its light on the page and a dim green over the room
    r.cyl(1.98, h, 0.52, 0.07, 0.06, 0.02, 8, '#8a6a3a', { smooth: false }).cyl(1.98, h + 0.02, 0.52, 0.01, 0.01, 0.3, 4, '#a88a4a');
    r.cyl(1.98, h + 0.29, 0.52, 0.16, 0.05, 0.1, 10, '#2f8a4a', { emit: 2.0, smooth: false });
    r.glow(1.98, h + 0.27, 0.52, '#c8ffb0', 0.9, 0.35);
    r.light(1.98, h + 0.25, 0.55, LAMP.green, 1.5, 0.75, { down: 0.12 }).light(2.4, 1.9, 1.6, LAMP.green, 0.35, 2.4);
    for (let i = 0; i < 5; i++) r.box(3.0 + i * 0.012, h + i * 0.03, 0.42, 3.22, h + 0.025 + i * 0.03, 0.68, rng.pick(BOOKS));
    sheet(r, 2.5, h, 0.62, 0.42, 0.3, 0.1, '#f4f0e4'); sheet(r, 2.25, h, 0.75, 0.21, 0.3, -0.3, '#f4f0e4'); sheet(r, 2.85, h, 0.8, 0.21, 0.3, 0.4, '#e8f0f4');
    r.box(2.3, h, 0.45, 2.62, h + 0.006, 0.475, '#d8b050').tube([[2.7, h + 0.006, 0.6], [2.82, h + 0.006, 0.66]], 0.004, 3, '#c94a3a').tube([[2.75, h + 0.006, 0.52], [2.88, h + 0.006, 0.5]], 0.004, 3, '#3a6ea5');
    deck.sign(['8 x 7 =', '54  56'], { at: r.at(3.25, WIN[2] + 0.17, 0.28), n: r.run.dir(0, -1), w: 0.36, h: 0.26, style: 'chalk' });
    deck.sign(['Tables', 'by Friday'], { at: r.at(3.93 - 0.075, 1.75, 1.6), n: r.run.dir(r.ds ? 1 : -1, 0), w: 0.4, h: 0.3, style: 'paper', font: 'hand' });
    // the kitchen behind: the cook at the hob in her own warm light
    counter(r, rng, 1.45, 3.25, { col: '#c8b890' });
    r.stand(2.6, DEEP - 0.9, 0, 1, { color: '#3f8a7a' });
    r.light(2.4, 2.1, DEEP - 0.5, '#ffd59a', 0.7, 0.95);
    homely(r, rng, 'thr', { rack: [3.4, 2.5], jars: [1.5, 3.1], jarsY: 1.75 });
  },
  // six folding dumplings: a floured table, three trays of them in rows, a bowl of filling, the wrappers, the pin
  dumplings(r, deck, rng) {
    const A = 2.4, V = 1.9, w = 2.0, d = 1.0, h = table(r, A, V, w, d, 0.74, '#6a4a30');
    r.box(A - 0.85, h, V - 0.42, A + 0.85, h + 0.003, V + 0.42, '#f2ece0');                    // the flour
    const cols = ['#c9563c', '#3a6ea5', '#d7d2c4', '#6f9a3e', '#a34b86', '#c7a36a'];
    [[A - 0.55, V - 0.78, 0, 1], [A + 0.45, V - 0.78, 0, 1], [A - 0.55, V + 0.78, 0, -1], [A + 0.45, V + 0.78, 0, -1], [A - 1.32, V, 1, 0], [A + 1.32, V, -1, 0]]
      .forEach(([a, v, da, dv], i) => seat(r, a, v, da, dv, cols[i], { child: i === 4, stool: i % 3 === 0 }));
    for (const [a0, v0] of [[A - 0.85, V - 0.38], [A + 0.2, V - 0.38], [A - 0.85, V + 0.1]]) {
      r.box(a0, h, v0, a0 + 0.62, h + 0.015, v0 + 0.28, '#b89868');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) if (rng() < 0.9) r.blob(a0 + 0.08 + i * 0.115, h + 0.03, v0 + 0.08 + j * 0.12, [0.045, 0.025, 0.035], 0, '#f2ecdc', { shadeBottom: 0.8 });
    }
    r.cyl(A + 0.5, h, V + 0.25, 0.1, 0.14, 0.1, 10, '#c9b8a0', { top: '#6a8a4a' });
    r.cyl(A + 0.15, h, V + 0.25, 0.07, 0.07, 0.04, 12, '#f0ead8');                               // the wrappers
    r.tube([[A - 0.1, h + 0.025, V + 0.32], [A + 0.25, h + 0.025, V + 0.12]], 0.025, 6, '#c8a878');  // the pin
    r.blob(A + 0.8, h + 0.1, V + 0.3, [0.12, 0.12, 0.1], 0, '#ece8dc');                         // the flour bag
    // the steamer going on the hob behind, and the first batch on a plate
    counter(r, rng, 1.45, 3.3, { kettle: false });
    for (let i = 0; i < 4; i++) r.glow(2.95, 1.25, DEEP - 0.3, '#fff0dc', 0.08, 0.45, { move: [0.01, 0.12, 0], loop: 4, phase: i / 4 });
    picture(r, 3.4, 1.9, 0.4, 0.4, '#4a6a8a', rng);
    homely(r, rng, 'rtwh', { jars: [1.5, 3.0], jarsY: 1.7 });
  },
  // home late, eating toast standing up at the window, still in his coat; one plate, one chair, the toaster glowing
  toast(r, deck, rng) {
    r.stand(2.55, 0.95, 0, -1, { color: '#2f3b45' });
    r.box(2.47, 1.42, 0.72, 2.61, 1.55, 0.74, '#e0a850').box(2.48, 1.43, 0.715, 2.6, 1.54, 0.72, '#b8742e');
    r.cyl(3.3, WIN[2], 0.3, 0.05, 0.05, 0.1, 8, '#e8e4dc').cyl(2.9, WIN[2], 0.3, 0.08, 0.08, 0.01, 10, '#f0ece4').box(2.86, WIN[2] + 0.01, 0.27, 2.95, WIN[2] + 0.025, 0.31, '#b8742e');
    // the small table: one plate, one knife, one chair
    const h = table(r, 1.9, 2.2, 0.7, 0.6, 0.74, '#9a7a52');
    r.cyl(1.9, h, 2.2, 0.12, 0.12, 0.012, 10, '#e8e4dc').box(1.8, h + 0.013, 2.1, 2.0, h + 0.017, 2.12, '#c8ccd0');
    chair(r, 1.9, 2.65, 0, -1, '#5a6a7a');
    counter(r, rng, 1.45, 3.9, { col: '#c8c0b0', hob: false });
    r.box(2.9, 0.92, DEEP - 0.42, 3.2, 1.12, DEEP - 0.24, '#b0b4b8');
    for (const dv of [-0.36, -0.3]) r.box(2.95, 1.11, DEEP + dv, 3.15, 1.121, DEEP + dv + 0.025, '#ff7a2a', { emit: 4 });
    r.glow(3.05, 1.16, DEEP - 0.33, '#ff8a3a', 0.5, 0.25).light(3.05, 1.2, DEEP - 0.33, '#ff8a3a', 0.4, 0.4);
    r.box(3.4, 0.92, DEEP - 0.45, 3.75, 0.95, DEEP - 0.2, '#b8946a').blob(3.55, 1.0, DEEP - 0.32, [0.14, 0.07, 0.08], 0, '#c8904a');
    radio(r, 2.3, 0.92, DEEP - 0.3);
    // a calendar with the nights crossed off; his bag where he dropped it
    r.onSide(1, 1.4, 1.75, 1.3, 1.8, '#f4f0e4', 0, 0.075);
    for (let i = 0; i < 9; i++) r.onSide(1, 1.43 + (i % 5) * 0.06, 1.47 + (i % 5) * 0.06, 1.62 - Math.floor(i / 5) * 0.07, 1.66 - Math.floor(i / 5) * 0.07, '#c94a3a', 0, 0.078);
    deck.sign(['On nights', 'this week'], { at: r.at(1.1, 1.45, DEEP - 0.025), n: r.run.dir(0, -1), w: 0.34, h: 0.26, style: 'card', font: 'hand' });
    r.blob(0.55, 0.18, 1.0, [0.2, 0.17, 0.12], 0, '#3a3430');
    coats(r, rng, 1); shoes(r, rng, 0.15, 0.45);
    homely(r, rng, 'csdtrhlp', { rack: [3.3, 2.7], jars: [1.6, 2.8], jarsY: 1.75 });
  },
  // the trombone and the row: the bell out of the window, the slide out over the gallery on a rod, music everywhere
  trombone(r, deck, rng, moving) {
    r.stand(2.62, 0.95, 0, -1, { color: '#a34b86' });
    r.stand(1.4, 2.9, 0.5, -1, { color: '#d98c2b' });
    r.stand(1.0, -1.15, 0.4, 1, { color: '#3a6ea5' });
    const brass = '#d8b050', y = 1.5, vm = 0.72, ab = 2.5;
    r.tube([[2.62, y, vm], [ab, y + 0.05, vm - 0.1], [ab, y + 0.06, 0.0], [ab, y + 0.06, -0.12]], 0.018, 6, brass, { emit: 0.25 });
    r.tube([[ab, y + 0.06, vm - 0.1], [ab, y + 0.14, vm + 0.3], [ab, y + 0.22, vm + 0.42], [ab, y + 0.26, vm + 0.3], [ab, y + 0.24, vm]], 0.02, 6, brass, { emit: 0.25 });
    r.g.at(r.U(ab), y + 0.06, -0.12).rot('x', -Math.PI / 2);
    r.g.lathe(0, 0, 0, [[0.025, 0], [0.04, 0.12], [0.07, 0.22], [0.12, 0.29], [0.2, 0.32]], 14, brass, { emit: 0.35 });
    r.g.pop().pop();
    for (const dy of [0, -0.17]) r.tube([[2.66, y + dy, vm], [2.66, y + dy, vm - 1.3]], 0.016, 5, brass, { emit: 0.3 });
    r.tube([[2.62, y, vm + 0.04], [2.66, y, vm]], 0.02, 5, '#c0c0b8');
    const sg = new Geo({ maxSeg: 8 }), run = r.run, U = r.U;
    sg.tube([[U(2.66), y, vm - 0.5], [U(2.66), y, vm - 1.75]].map((p) => run.pt(...p)), 0.022, 6, brass, { emit: 0.35 });
    sg.tube([[U(2.66), y - 0.17, vm - 0.5], [U(2.66), y - 0.17, vm - 1.75]].map((p) => run.pt(...p)), 0.022, 6, brass, { emit: 0.35 });
    sg.tube([[U(2.66), y, vm - 1.75], [U(2.66), y - 0.03, vm - 1.83], [U(2.66), y - 0.14, vm - 1.83], [U(2.66), y - 0.17, vm - 1.75]].map((p) => run.pt(...p)), 0.022, 6, brass, { emit: 0.35 });
    sg.tube([[U(2.66), y - 0.03, vm - 1.79], [U(2.72), y - 0.2, vm - 1.2], [U(2.78), y - 0.3, vm - 0.68]].map((p) => run.pt(...p)), 0.007, 4, '#3a3430');
    moving.slides.push({ geo: sg, dir: run.dir(0, -1), p: r.at(2.66, y, vm - 1.0) });
    // a stand of music, and music everywhere else: on the floor, the chair, the table, pinned to the wall
    r.box(2.0, 0.02, 1.5, 2.03, 1.0, 1.53, '#2a2a2a').box(1.75, 0.95, 1.5, 2.3, 1.35, 1.51, '#f0ece0');
    for (let i = 0; i < 18; i++) sheet(r, rng.f(0.6, 3.6), 0.025 + i * 0.0005, rng.f(1.4, 3.4), 0.21, 0.3, rng() * TAU);
    const h = table(r, 3.1, 2.6, 0.9, 0.7, 0.74, '#8a6a4a');
    for (let i = 0; i < 7; i++) sheet(r, 3.1 + rng.f(-0.3, 0.3), h + i * 0.004, 2.6 + rng.f(-0.2, 0.2), 0.21, 0.3, rng() * 0.8);
    r.box(2.8, h, 2.4, 3.0, h + 0.06, 2.55, '#3a3430');                                          // the mute, the oil, the case's lid
    for (let i = 0; i < 6; i++) { const a = 1.35 + i * 0.36, yy = 1.6 + (i % 2) * 0.35; r.onBack(a, a + 0.21, yy, yy + 0.3, '#f2eee2', 0, 0.016); for (let s = 0; s < 5; s++) r.onBack(a + 0.02, a + 0.19, yy + 0.05 + s * 0.05, yy + 0.054 + s * 0.05, '#4a4a4a', 0, 0.02); }
    r.box(3.3, 0.02, 1.2, 3.8, 0.24, 1.45, '#2a2a30').cyl(3.55, 0.24, 1.32, 0.12, 0.2, 0.02, 10, '#2a2a30');   // the open case
    deck.sign(['Practice', '6 to 7 only'], { at: r.at(0.62, 1.62, 0.03), n: r.run.dir(0, -1), w: 0.4, h: 0.32, style: 'chalk' });
    deck.sign(['It is', 'twenty to eight'], { at: r.at(0.62, 1.24, 0.029), n: r.run.dir(0, -1), w: 0.4, h: 0.26, style: 'card', font: 'hand' });
    homely(r, rng, 'tlwhrp', { jars: [1.4, 2.9], jarsY: 1.3 });
  },
  // a table of noodles by the window: grandmother, two parents, two children, a bowl each, the pot, steam off all of it
  noodles(r, deck, rng, moving, o = {}) {
    const A = 2.55, V = o.near ? 1.25 : 1.9, h = table(r, A, V, 1.5, 0.85, 0.74, rng.pick(['#9a6a44', '#6a4a34', '#a8845a']));
    const seats = o.two ? [[A - 0.95, V, 1, 0], [A + 0.95, V, -1, 0]] : [[A - 0.45, V + 0.72, 0, -1], [A + 0.4, V + 0.72, 0, -1], [A - 0.98, V + 0.05, 1, 0], [A + 0.98, V + 0.05, -1, 0], [A - 0.1, V - 0.7, 0, 1]];
    seats.slice(0, o.near ? 5 : 4).forEach(([a, v, da, dv], i) => seat(r, a, v, da, dv, WEAR[(i * 5 + (o.seed || 0)) % WEAR.length], { child: !o.two && (i === 1 || i === 4) }));
    for (const [a, v] of seats.slice(0, o.near ? 5 : 4)) noodleBowl(r, rng, lerp(a, A, 0.6), h, lerp(v, V, 0.6), 1.25);
    r.cyl(A, h, V, 0.17, 0.16, 0.22, 12, '#a8a8a8', { top: '#9a6020' });
    r.tube([[A + 0.08, h + 0.2, V], [A + 0.24, h + 0.4, V + 0.05]], 0.008, 4, '#c8ccd0');
    for (let i = 0; i < 4; i++) r.glow(A, h + 0.32, V, '#fff4e6', 0.1, 0.35, { move: [0.01, 0.14, 0], loop: 4, phase: i / 4 });
    // one strand on its way up to a mouth (the grandmother's), the jug, the cups, the dish of kelp
    if (!o.two) { const [a, v] = seats[2], ba = lerp(a, A, 0.6), bv = lerp(v, V, 0.6); r.tube([[ba, h + 0.07, bv], [ba - 0.06, h + 0.3, bv], [a + 0.12, 1.22, v]], 0.004, 3, '#f0d890'); }
    r.cyl(A - 0.55, h, V - 0.2, 0.06, 0.05, 0.2, 8, '#d8e0e8').cyl(A + 0.5, h, V - 0.25, 0.08, 0.09, 0.03, 10, '#3a5a30');
    for (const da of [-0.25, 0.3]) r.cyl(A + da, h, V - 0.3, 0.035, 0.04, 0.07, 8, '#e8e2d4');
    if (o.near) homely(r, rng, 'rhp', { jars: [1.4, 3.2] });
    else { shelfOf(r, 1.4, 3.6, 1.7, 0, 1, rng); picture(r, 2.3, 2.15, 0.9, 0.3, '#c9a24a', rng); }
  },
  // next door: not noodles. A pie with the first slice out, a plate each, peas, a jug of gravy, and they are pleased
  pie(r, deck, rng) {
    const A = 2.6, V = 1.3, h = table(r, A, V, 1.4, 0.8, 0.74, '#a8845a'), g = r.g, cx = r.U(A);
    r.box(A - 0.66, h, V - 0.36, A + 0.66, h + 0.003, V + 0.36, '#e8ece0');                     // the cloth
    r.cyl(A, h, V, 0.2, 0.2, 0.05, 16, '#8a5a3a').cyl(A, h + 0.05, V, 0.2, 0.18, 0.035, 16, '#d8a050', { top: '#e0b060' });
    const t0 = rng() * TAU, P = (t, rr) => [cx + Math.cos(t) * rr, h + 0.087, V + Math.sin(t) * rr];
    for (const [a, b] of [[t0, t0 + TAU / 7]]) { g.tri([cx, h + 0.087, V], P(b, 0.185), P(a, 0.185), '#7a3a1a').tri([cx, h + 0.087, V], P(a, 0.185), P(b, 0.185), '#7a3a1a'); }
    for (let i = 0; i < 3; i++) r.tube([[A - 0.12 + i * 0.12, h + 0.09, V - 0.05], [A - 0.08 + i * 0.12, h + 0.09, V + 0.06]], 0.006, 3, '#b07a30');
    r.tube([[A + 0.25, h + 0.01, V + 0.1], [A + 0.45, h + 0.01, V + 0.15]], 0.01, 4, '#c8ccd0');
    const plates = [[A - 0.45, V + 0.62, 0, -1], [A + 0.35, V + 0.62, 0, -1], [A - 0.95, V, 1, 0], [A + 0.95, V, -1, 0]];
    plates.forEach(([a, v, da, dv], i) => {
      seat(r, a, v, da, dv, WEAR[(i * 4 + 3) % WEAR.length], { child: i === 1 });
      const pa = lerp(a, A, 0.55), pv = lerp(v, V, 0.55);
      r.cyl(pa, h, pv, 0.11, 0.12, 0.012, 12, '#f0ece4');
      g.at(r.U(pa), h + 0.012, pv, rng() * TAU).box(-0.03, 0, -0.06, 0.03, 0.04, 0.05, '#d8a050', { top: '#e0b060' }).pop();
      for (let j = 0; j < 5; j++) r.blob(pa + rng.f(-0.06, 0.06), h + 0.02, pv + rng.f(-0.06, 0.06), 0.012, 0, '#6aa040');
    });
    r.cyl(A + 0.55, h, V - 0.22, 0.05, 0.06, 0.12, 8, '#e8e2d4', { top: '#5a3010' }).tube([[A + 0.6, h + 0.1, V - 0.22], [A + 0.66, h + 0.1, V - 0.22]], 0.008, 3, '#e8e2d4');
    r.cyl(A - 0.5, h, V - 0.22, 0.12, 0.13, 0.05, 10, '#e8e2d4', { top: '#6aa040' });
    deck.sign(['Pie,', 'for once.'], { at: r.at(WIN[0] + 0.32, WIN[2] + 0.3, 0.12), n: r.run.dir(0, -1), w: 0.36, h: 0.22, style: 'card', font: 'hand' });
    homely(r, rng, 'rhw', { jars: [1.4, 3.0] });
  },
  // an old woman and a tomato vine under a grow lamp: its pink lies on the vine and her, the rest of the room is dim
  tomato(r, deck, rng, moving) {
    const A = 2.5, V = 1.25;
    moving.grow = r.at(A, 2.3, V);
    r.cyl(A, 0.02, V, 0.32, 0.38, 0.45, 10, '#8a5a48', { top: '#2a2020' });
    r.box(A - 0.5, 2.35, V - 0.06, A + 0.5, 2.4, V + 0.06, '#2a2a2a').box(A - 0.46, 2.32, V - 0.04, A + 0.46, 2.35, V + 0.04, '#ffd0f4', { emit: 6 });
    for (const da of [-0.5, 0.5]) r.box(A + da - 0.01, 2.4, V - 0.01, A + da + 0.01, RH, V + 0.01, '#2a2a2a', { skip: 'tb' });
    for (const da of [-0.3, 0, 0.28]) {
      r.tube([[A + da * 0.5, 0.47, V], [A + da, 2.32, V + da * 0.2]], 0.003, 3, '#d8d0c0');
      let a = A + da * 0.5, y = 0.47;
      const pts = [[a, y, V]];
      while (y < 2.1) { y += 0.16; a = lerp(A + da * 0.5, A + da, (y - 0.47) / 1.85) + rng.f(-0.04, 0.04); pts.push([a, y, V + rng.f(-0.05, 0.05)]); }
      r.tube(pts, 0.012, 4, '#4a7a3a');
      for (const p of pts) {
        if (rng() < 0.8) r.blob(p[0] + rng.f(-0.12, 0.12), p[1], p[2] + rng.f(-0.1, 0.1), [0.11, 0.05, 0.09], 0, mixc('#4a8a3a', '#7aa85a', rng()), { lump: 0.3, seed: p[1] * 9 });
        if (p[1] > 0.8 && p[1] < 1.9 && rng() < 0.45) r.blob(p[0] + rng.f(-0.08, 0.08), p[1] - 0.06, p[2] + rng.f(-0.1, 0.1), 0.045, 0, rng() < 0.75 ? '#d8301c' : '#e8a030', { shadeBottom: 0.75 });
      }
    }
    r.glow(A, 2.25, V, '#ff70e0', 1.3, 0.7).glow(A - 0.3, 2.25, V, '#ff70e0', 0.9, 0.5).glow(A + 0.3, 2.25, V, '#ff70e0', 0.9, 0.5);
    r.light(A, 2.2, V, LAMP.grow, 1.8, 0.5, { down: 0.1 });
    seat(r, 1.45, 1.6, 1, -0.3, '#7a4a6a', { y: 0.47, chair: '#c4a050' });
    // her own small lamp, a bowl of the ripe ones, the watering can, the count
    const h = table(r, 1.0, 2.3, 0.5, 0.5, 0.62, '#6a4a34');
    r.cyl(1.0, h, 2.3, 0.06, 0.05, 0.25, 6, '#5a4a3a').cyl(1.0, h + 0.25, 2.3, 0.14, 0.08, 0.14, 8, '#e8d8b0', { emit: 1.6, smooth: false });
    r.light(1.0, h + 0.3, 2.3, '#ffd8a0', 0.6, 0.65, { down: 0.3 }).light(2.2, 1.6, 2.4, '#ffd8a0', 0.12, 2.5);
    r.cyl(1.15, h, 2.15, 0.08, 0.1, 0.05, 10, '#e8e2d4');
    for (let i = 0; i < 5; i++) r.blob(1.15 + rng.f(-0.04, 0.04), h + 0.06, 2.15 + rng.f(-0.04, 0.04), 0.035, 0, '#d8301c');
    r.cyl(3.5, 0.02, 2.1, 0.1, 0.1, 0.22, 8, '#6a8a8a').tube([[3.58, 0.18, 2.1], [3.8, 0.3, 2.1]], 0.012, 3, '#6a8a8a');
    deck.sign(['Thirty one', 'so far'], { at: r.at(3.4, WIN[2] + 0.16, 0.3), n: r.run.dir(0, -1), w: 0.34, h: 0.22, style: 'card', font: 'hand' });
    for (let i = 0; i < 6; i++) r.box(1.7 + i * 0.13, WIN[2], 0.28, 1.8 + i * 0.13, WIN[2] + 0.05, 0.4, '#8a6a4a');
    homely(r, rng, 'hwtpd', { jars: [1.4, 3.1], rug: [0.6, 1.6, 2.2, 3.2] });
  },
  // asleep in a chair before a screen, a plate on the lap, the book fallen; the screen's blue on one side of everything
  asleep(r, deck, rng, moving) {
    moving.sleep = r.at(3.75, 1.4, 2.3);
    r.put('armchair', 1.9, 0.02, 2.3, 1, 0.15, { color: '#8a5a4a', scale: 1.05 });
    r.sit(1.9, 2.3, 1, 0.15, { color: '#8c8577', y: 0.46 });
    r.box(1.9, 0.5, 2.1, 2.4, 0.56, 2.55, '#6a7a5a');                                            // the blanket
    r.cyl(2.12, 0.62, 2.32, 0.11, 0.11, 0.012, 10, '#e8e4dc');
    // the book, face down on the floor where it fell
    r.g.at(r.U(2.35), 0.03, 2.75, 0.5).box(-0.12, 0, -0.09, 0, 0.025, 0.09, '#3a5a8a').box(0, 0, -0.09, 0.12, 0.025, 0.09, '#3a5a8a').box(-0.115, 0.004, -0.085, 0.115, 0.02, 0.085, '#f0ead8').pop();
    r.box(1.3, 0.02, 2.5, 1.45, 0.08, 2.62, '#8a3a34').box(1.3, 0.02, 2.66, 1.45, 0.08, 2.78, '#8a3a34');   // slippers
    const a = 4 - 0.09, y0 = 0.95, y1 = 1.85, v0 = 1.6, v1 = 3.0, q = (y, v) => r.at(a, y, v);
    moving.screens.push([q(y0, v0), q(y0, v1), q(y1, v1), q(y1, v0)]);
    r.box(3.55, 0.02, 1.9, 3.93, 0.6, 2.7, '#4a3a30');
    r.light(3.85, 1.4, 2.3, LAMP.screen, 1.5, 1.9, { dir: [-1, 0, 0], cone: 0.6 });
    const h = table(r, 1.3, 1.8, 0.4, 0.4, 0.55, '#6a4a34');
    r.cyl(1.3, h, 1.8, 0.04, 0.035, 0.09, 8, '#e8e2d4').cyl(1.2, h, 1.75, 0.05, 0.06, 0.3, 6, '#3a3434');
    homely(r, rng, 'tdwhp', { jars: [1.4, 3.1], rug: [1.2, 1.7, 3.4, 3.1] });
  },
  // twenty in a room for six: a ninetieth birthday, the table against the wall, bunting, the door standing open
  crowd(r, deck, rng) {
    const spots = [];
    for (let i = 0; i < 50 && spots.length < 19; i++) {
      const a = rng.f(0.5, 3.6), v = rng.f(0.75, 3.5);
      if (spots.some((s) => Math.hypot(s[0] - a, s[1] - v) < 0.55)) continue;
      spots.push([a, v]);
    }
    spots.forEach(([a, v], i) => r.stand(a, v, rng.f(-1, 1), rng.f(-1, 1), { child: i % 6 === 5, color: WEAR[(i * 7) % WEAR.length], walk: i % 5 === 2 ? 0.18 : 0 }));
    r.stand(0.7, 0.35, 0.2, -1, { color: '#e2c14a' });                                            // in the doorway
    seat(r, 2.4, DEEP - 1.0, 0, -1, '#e7e1d3', { chair: '#c4a050' });                                 // the one who is ninety
    r.box(0.15, 0.02, DEEP - 0.55, 3.85, 0.78, DEEP - 0.05, '#7a5638').box(0.13, 0.78, DEEP - 0.57, 3.87, 0.8, DEEP - 0.03, '#f0ece0');
    for (let i = 0; i < 9; i++) bowl(r, 0.5 + i * 0.37, 0.8, DEEP - 0.3, ['#c94a3a', '#e0c070', '#6a9a4a', '#f0e8d8'][i % 4], 1.3);
    r.cyl(2.0, 0.8, DEEP - 0.32, 0.17, 0.15, 0.14, 12, '#f4ead8', { top: '#f8f0e0' });
    for (let i = 0; i < 9; i++) r.cyl(1.3 + rng() * 0.6, 0.8, DEEP - 0.15 - rng() * 0.3, 0.03, 0.025, 0.1, 6, '#d8e0e8');
    deck.sign('Ninety', { at: r.at(2.0, 2.3, DEEP - 0.03), n: r.run.dir(0, -1), w: 1.4, h: 0.4, style: 'board', font: 'italic', ground: '#8a2a30', ink: '#f8e8c0' });
    for (let i = 0; i < 2; i++) r.put('bunting', 2.0, 2.6 - i * 0.12, 1.2 + i * 1.6, 0, 1, { color: ['#e04a3a', '#3a8ad0'][i], scale: [1.2, 1, 1] });
    coats(r, rng, 6);
    homely(r, rng, 'cstrhwlpd', { jars: [1.4, 3.1], jarsY: 1.95 });
  },
  // a room half painted: the old ochre and the new blue meeting halfway, dust sheets over everything, tins, a ladder
  paint(r, deck, rng) {
    const [p, q] = r.span(0.07, 2.2);
    gOut(r.g, p, q, 0, RH, DEEP - 0.008, '#7ab0c0');
    for (let y = 0.1; y < RH; y += 0.22) r.box(2.2, y, DEEP - 0.012, 2.2 + rng.f(0.02, 0.14), y + 0.22, DEEP - 0.009, '#7ab0c0');
    r.onSide(0, 0.3, DEEP - 0.1, 0, RH, '#7ab0c0', 0, 0.075);
    r.box(0.3, 0.02, 0.5, 3.8, 0.026, DEEP - 0.2, '#e8e4d8');
    // the furniture under sheets: a table, an armchair, a dresser
    r.box(2.6, 0.02, 1.0, 3.6, 0.75, 2.0, '#e0dcd0').blob(3.1, 0.75, 1.5, [0.55, 0.06, 0.55], 0, '#e0dcd0');
    r.box(0.6, 0.02, 1.9, 1.5, 0.95, 2.6, '#d8d4c8').blob(1.05, 0.95, 2.25, [0.5, 0.12, 0.4], 0, '#d8d4c8');
    r.box(3.3, 0.02, 2.7, 3.9, 1.6, 3.3, '#dcd8cc');
    r.put('ladder', 1.55, 0.02, DEEP - 0.75, 0, 1, { scale: 0.85 });
    r.stand(1.55, DEEP - 0.95, 0, 1, { y: 0.78, color: '#d7d2c4' });
    r.tube([[1.75, 1.95, DEEP - 0.6], [1.85, 2.5, DEEP - 0.12]], 0.012, 4, '#8a6a4a').box(1.7, 2.45, DEEP - 0.1, 2.0, 2.56, DEEP - 0.03, '#7ab0c0');
    for (const [a, v, c] of [[2.3, 3.3, '#7ab0c0'], [2.55, 3.45, '#7ab0c0'], [0.9, 3.4, '#c9a050'], [2.8, 3.6, '#e8e4d8']]) r.cyl(a, 0.026, v, 0.11, 0.11, 0.2, 10, '#b8b8b8', { top: c });
    r.box(2.0, 0.026, 2.9, 2.4, 0.05, 3.2, '#8a8a90').box(2.05, 0.05, 2.95, 2.3, 0.06, 3.1, '#7ab0c0').tube([[2.3, 0.1, 3.0], [2.6, 0.06, 2.8]], 0.03, 6, '#c8d8e0');
    r.stand(3.0, 2.4, -1, 0.4, { color: '#c9563c' });
    radio(r, 3.5, 1.6, 3.0);
    deck.sign(['Wet paint', '(both)'], { at: r.at(0.7, 1.4, 0.049), n: r.run.dir(0, -1), w: 0.4, h: 0.3, style: 'card', font: 'hand' });
    shoes(r, rng); coats(r, rng, 2);
  },
  // a kitchen full of steam: the cook, four pots on, the window open and steam pouring out of the top of it
  steam(r, deck, rng, moving) {
    counter(r, rng, 0.25, 3.85, { col: '#a8a8a0', hob: false, crock: false, kettle: false });
    for (const [a, rr, h] of [[0.9, 0.2, 0.3], [1.6, 0.28, 0.45], [2.5, 0.16, 0.22], [3.25, 0.22, 0.3]]) {
      r.cyl(a, 0.92, DEEP - 0.36, rr, rr * 0.96, h, 12, '#a0a0a4', { top: '#d8c8a8' });
      for (let i = 0; i < 4; i++) moving.steam.push({ p: r.at(a, 0.92 + h, DEEP - 0.36), out: r.run.dir(0, -1), reach: 1.2 + rng() * 1.6, top: r.run.oy + RH - 0.05, w: 0.3, size: 0.5, grow: 1.6, power: 0.09, life: 7, phase: rng(), col: '#ffe8d0' });
    }
    r.stand(1.9, DEEP - 1.15, 0, 1, { color: '#e7e1d3' });
    r.stand(3.1, 1.6, -0.6, -0.4, { color: '#5b4b9a', child: true });
    const h = table(r, 2.4, 1.5, 1.2, 0.7, 0.74, '#9a7a52');
    for (let i = 0; i < 6; i++) bowl(r, 1.95 + i * 0.17, h, 1.4 + (i % 2) * 0.2, '#e8d8a0', 1.2);
    r.tube([[0.4, 2.2, DEEP - 0.3], [3.6, 2.2, DEEP - 0.3]], 0.01, 4, '#3a3430');
    for (let a = 0.6; a < 3.5; a += 0.3) r.tube([[a, 2.2, DEEP - 0.3], [a, 1.95, DEEP - 0.3]], 0.006, 3, '#8a8a8a').cyl(a, 1.8, DEEP - 0.3, 0.06, 0.08, 0.14, 8, rng.pick(['#9a9aa0', '#8a3a34', '#5a5a60']));
    for (let i = 0; i < 44; i++) r.glow(rng.f(0.3, 3.7), rng.f(0.9, 2.7), rng.f(0.4, 3.9), '#ffe4c8', rng.f(0.1, 0.18), rng.f(1.2, 2.2), { move: [rng.f(-0.03, 0.03), 0.02, -0.06], loop: rng.f(8, 14), phase: rng() });
    for (let i = 0; i < 18; i++) moving.steam.push({ p: r.at(rng.f(WIN[0] + 0.3, WIN[1] - 0.3), WIN[3] - 0.15, -0.05), out: r.run.dir(0, -1), reach: 0.6, top: TOP - 0.3, w: STEAM_W, size: 0.6, grow: 2.2, power: 0.12, life: 9, phase: i / 18 + rng() * 0.05, col: '#ffe6cc' });
    homely(r, rng, 'tlwhrpj');
  },
  // two at a board game by the window, the game half played, and the years of games chalked up on the wall
  game(r, deck, rng) {
    const A = 2.6, V = 0.9, h = table(r, A, V, 0.9, 0.7, 0.72, '#6a4a3a');
    seat(r, A - 0.62, V + 0.05, 1, 0, '#d7d2c4', { chair: '#8a6a4a' }); seat(r, A + 0.62, V + 0.05, -1, 0, '#2f3b45', { chair: '#5a6a7a' });
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) r.box(A - 0.2 + i * 0.05, h, V - 0.2 + j * 0.05, A - 0.15 + i * 0.05, h + 0.006, V - 0.15 + j * 0.05, (i + j) % 2 ? '#e8e0c8' : '#3a2a22');
    for (let i = 0; i < 14; i++) r.cyl(A - 0.175 + rng.i(0, 7) * 0.05, h + 0.006, V - 0.175 + rng.i(0, 7) * 0.05, 0.018, 0.018, 0.012 + 0.02 * (i % 3 === 0), 8, i % 2 ? '#f0e8d8' : '#8a2a22');
    for (let i = 0; i < 6; i++) r.cyl(A + (i < 3 ? -0.33 : 0.33), h, V - 0.2 + (i % 3) * 0.06, 0.018, 0.018, 0.012, 8, i < 3 ? '#8a2a22' : '#f0e8d8');
    for (const da of [-0.32, 0.32]) r.cyl(A + da, h, V + 0.22, 0.035, 0.035, 0.08, 8, '#e8e4dc');
    r.cyl(A, h, V + 0.28, 0.07, 0.08, 0.12, 10, '#3a5a6a');
    // the board on the far wall: a row of chalk for each year they have played, a stroke a game, the fifth across
    r.onSide(1, 1.15, 3.6, 0.95, 2.35, '#26302a', 0, 0.074);
    for (let row = 0; row < 9; row++) {
      const yy = 2.12 - row * 0.13, n = row === 8 ? 21 : rng.i(38, 50);
      for (let i = 0; i < n; i++) {
        const gI = Math.floor(i / 5), k = i % 5, v = 1.42 + gI * 0.085 + k * 0.014;
        if (k < 4) r.onSide(1, v, v + 0.005, yy, yy + 0.07, '#e8e8e0', 0, 0.078); else r.onSide(1, v - 0.058, v + 0.004, yy + 0.03, yy + 0.037, '#e8e8e0', 0, 0.08);
      }
    }
    deck.sign(['Games', 'by the year'], { at: r.at(3.93 - 0.08, 2.24, 1.28), n: r.run.dir(r.ds ? 1 : -1, 0), w: 0.24, h: 0.18, style: 'chalk' });
    deck.sign(['This year', 'Her 211', 'Him 209'], { at: r.at(1.3, 1.55, DEEP - 0.03), n: r.run.dir(0, -1), w: 0.6, h: 0.6, style: 'chalk' });
    r.put('armchair', 0.75, 0.02, 2.6, 1, -0.4, { color: '#5a6a8a' });
    homely(r, rng, 'dtwhik', { jars: [2.0, 3.2], jarsY: 1.7, rug: [1.6, 0.4, 3.6, 1.5] });
  },
  // nobody home that anyone may call on: dark, and a black thread tied round the handle of the door
  dark(r, deck, rng) {
    const g = r.g, hu = r.hu;
    g.tube([[hu - 0.035, 1.06, -0.03], [hu, 1.085, -0.045], [hu + 0.035, 1.06, -0.03], [hu, 1.025, -0.035], [hu - 0.035, 1.06, -0.03]], 0.007, 4, '#050505', { emit: 1.6 });
    g.tube([[hu, 1.04, -0.04], [hu - 0.025, 0.9, -0.035], [hu - 0.02, 0.72, -0.035]], 0.006, 4, '#050505', { emit: 1.6 });
    g.tube([[hu, 1.04, -0.04], [hu + 0.02, 0.88, -0.035], [hu + 0.04, 0.68, -0.037]], 0.006, 4, '#050505', { emit: 1.6 });
    r.put('armchair', 2.4, 0.02, 2.2, -0.4, -1, { color: '#3a3a48' });
    table(r, 2.9, 1.2, 1.0, 0.7, 0.74, '#5a4030');
    for (const [a, v] of [[2.5, 1.2], [3.3, 1.2]]) chair(r, a, v, a < 2.9 ? 1 : -1, 0, '#4a4a50');
    homely(r, rng, 'dthwp');
  },
};

// ---------------------------------------------------------------- the other households
// Seen from across the court: a colour of lamp, a shape against it, someone in it. Each is a few strokes.
const LIVES = {
  reading(r, deck, rng) { r.put('armchair', 2.6, 0.02, 2.2, 0, -1, { color: r.lit(rng.pick(CURT), 1.3) }); r.sit(2.6, 2.2, 0, -1, { color: rng.pick(WEAR) }); r.box(2.5, 0.98, 1.72, 2.72, 1.0, 1.88, r.lit('#e8e0d0'), { emit: 0.7 }); r.put('shelf', 1.0, 0.02, DEEP - 0.2, 0, -1, { color: r.lit('#c0b8a8', 1.2) }); r.put('shelf', 3.3, 0.02, DEEP - 0.2, 0, -1, { color: r.lit('#c0b8a8', 1.2) }); },
  washing(r, deck, rng) {
    for (const v of [1.4, 2.0, 2.6]) { r.tube([[0.4, 2.0, v], [3.7, 2.0, v]], 0.006, 3, '#d8d0c0'); for (let a = 0.6; a < 3.5; a += rng.f(0.3, 0.5)) { const w = rng.f(0.2, 0.4), h = rng.f(0.35, 0.75), c = r.lit(rng.pick(WEAR), 1.2), [p, q] = r.span(a, a + w); r.P.c.quad([p, 2.0 - h, v], [q, 2.0 - h, v], [q, 2.0, v], [p, 2.0, v], c, r.e(0.7)); } }
    r.stand(1.3, 3.3, 1, -0.5, { color: rng.pick(WEAR) }); table(r, 2.6, 3.4, 1.2, 0.6, 0.74, '#b8a888');
  },
  cards(r, deck, rng) { const h = table(r, 2.6, 2.0, 1.1, 1.1, 0.74, '#3a6a4a'); [[2.0, 2.0, 1, 0], [3.2, 2.0, -1, 0], [2.6, 2.62, 0, -1]].forEach(([a, v, da, dv]) => { r.sit(a, v, da, dv, { color: rng.pick(WEAR) }); chair(r, a + da * 0.05, v + dv * 0.05, da, dv, rng.pick(CURT)); }); for (let i = 0; i < 9; i++) r.box(2.3 + rng() * 0.6, h, 1.7 + rng() * 0.6, 2.36 + rng() * 0.6, h + 0.004, 1.78 + rng() * 0.6, '#f0ece0', { emit: 0.8 }); r.cyl(2.6, h, 2.0, 0.04, 0.03, 0.26, 6, '#3a6a3a', { emit: 0.4 }); },
  screen(r, deck, rng, moving) { r.put('armchair', 1.6, 0.02, 2.4, 1, -0.2, { color: r.lit('#7a6a5a', 1.3) }); r.put('armchair', 2.4, 0.02, 2.8, 1, -0.6, { color: r.lit('#5a6a7a', 1.3) }); r.sit(1.6, 2.4, 1, -0.2, { color: rng.pick(WEAR) }); r.sit(2.4, 2.8, 1, -0.6, { color: rng.pick(WEAR), child: rng() < 0.5 }); const a = 4 - 0.09, q = (y, v) => r.at(a, y, v); moving.screens.push([q(0.9, 1.3), q(0.9, 2.5), q(1.6, 2.5), q(1.6, 1.3)]); r.light(3.8, 1.25, 1.9, LAMP.screen, 1.3, 1.8, { dir: [-1, 0, 0], cone: 0.6 }); },
  meal(r, deck, rng) { const h = table(r, 2.5, 2.0, 1.4, 0.85, 0.74, rng.pick(['#9a6a44', '#c8b090', '#7a5a4a'])); const n = rng.i(2, 4); [[1.6, 2.0, 1, 0], [3.4, 2.0, -1, 0], [2.5, 2.7, 0, -1], [2.5, 1.3, 0, 1]].slice(0, n).forEach(([a, v, da, dv]) => { r.sit(a, v, da, dv, { color: rng.pick(WEAR), child: rng() < 0.25 }); chair(r, a + da * 0.05, v + dv * 0.05, da, dv, rng.pick(CURT)); bowl(r, lerp(a, 2.5, 0.6), h, lerp(v, 2.0, 0.6), rng.pick(['#c94a3a', '#8a6a3a', '#e8e0c8', '#6a8a4a']), 1.3); }); r.cyl(2.5, h, 2.0, 0.14, 0.13, 0.14, 10, r.lit('#8a4a2a'), { emit: 0.4 }); shelfOf(r, 0.6, 3.6, 1.7, 0, 1, rng); },
  noodles(r, deck, rng, moving) { HERO.noodles(r, deck, rng, moving, { two: rng() < 0.5, seed: rng.i(0, 9) }); },
  empty(r, deck, rng) { chair(r, 2.4, 1.8, 0.3, -1, rng.pick(CURT)); r.box(2.25, 0.5, 1.95, 2.6, 1.1, 2.05, r.lit(rng.pick(WEAR)), { emit: 0.6 }); table(r, 3.2, 2.6, 0.8, 0.8, 0.74, '#9a7a5a'); r.cyl(3.2, 0.74, 2.6, 0.05, 0.04, 0.1, 8, r.lit('#e8e4dc'), { emit: 0.6 }); picture(r, 2.0, 1.7, 1.0, 0.7, rng.pick(PAINT), rng); },
  boxes(r, deck, rng) { for (let i = 0; i < 14; i++) { const a = rng.f(0.5, 3.6), v = rng.f(1.0, 3.9), s = rng.f(0.35, 0.6), y = rng() < 0.3 ? 0.5 : 0.02; r.box(a, y, v, a + s, y + s * 0.8, v + s * 0.9, r.lit(mixc('#b8946a', '#d0b890', rng())), { emit: 0.45 }); } r.stand(2.4, 2.2, rng.f(-1, 1), -1, { color: rng.pick(WEAR) }); },
  plants(r, deck, rng) { for (const y of [0.4, 1.1, 1.8]) { r.box(0.5, y, DEEP - 0.45, 3.6, y + 0.04, DEEP - 0.05, r.lit('#8a7a60'), { emit: 0.4 }); for (let a = 0.7; a < 3.5; a += rng.f(0.25, 0.4)) r.put('pot', a, y + 0.04, DEEP - 0.25, 0, -1, { color: mixc('#5a8a4a', '#8aa860', rng()), scale: rng.f(0.9, 1.4) }); } r.stand(2.0, DEEP - 1.0, 0, 1, { color: rng.pick(WEAR) }); for (let a = 1.6; a < 3.8; a += 0.4) r.put('pot', a, WIN[2], 0.3, 0, -1, { color: '#6a9a50', scale: 1.1 }); },
  haircut(r, deck, rng) { r.sit(2.5, 1.9, 0, -1, { color: '#e8e4dc' }); chair(r, 2.5, 1.95, 0, -1, '#8a8a8a'); r.stand(2.5, 2.5, 0, -1, { color: rng.pick(WEAR) }); r.box(2.1, 0.02, 1.5, 2.9, 0.025, 2.4, r.lit('#5a4a3a'), { emit: 0.3 }); r.onSide(1, 1.4, 2.4, 0.8, 2.0, r.lit('#d8e8f0', 1.2), 0.8); },
  dishes(r, deck, rng) { r.box(0.3, 0.02, DEEP - 0.62, 3.9, 0.9, DEEP - 0.02, r.lit('#b0b8b0'), { emit: 0.4 }); r.box(1.4, 0.9, DEEP - 0.5, 2.2, 0.92, DEEP - 0.1, r.lit('#c8ccd0'), { emit: 0.5 }); r.stand(1.8, DEEP - 0.95, 0, 1, { color: rng.pick(WEAR) }); r.stand(2.7, DEEP - 0.95, 0, 1, { color: rng.pick(WEAR), child: rng() < 0.5 }); for (let i = 0; i < 6; i++) r.cyl(2.6 + i * 0.1, 0.92, DEEP - 0.3, 0.1, 0.1, 0.012, 10, r.lit('#f0ece4'), { emit: 0.6 }); shelfOf(r, 0.5, 3.6, 1.6, 0, 1, rng); },
  knit(r, deck, rng) { r.put('armchair', 2.8, 0.02, 1.4, -0.4, -1, { color: r.lit(rng.pick(CURT), 1.3) }); r.sit(2.8, 1.4, -0.4, -1, { color: rng.pick(WEAR) }); r.cyl(3.4, 0.02, 1.4, 0.16, 0.18, 0.26, 10, r.lit('#a08050'), { emit: 0.4 }); r.blob(3.4, 0.3, 1.4, [0.1, 0.08, 0.1], 0, r.lit(rng.pick(WEAR), 1.4), { emit: 0.7 }); r.put('shelf', 1.2, 0.02, DEEP - 0.2, 0, -1, { color: r.lit('#c0b8a8', 1.2) }); picture(r, 2.8, 1.9, 0.8, 0.5, rng.pick(PAINT), rng); },
  study(r, deck, rng) { table(r, 1.8, DEEP - 0.5, 1.5, 0.7, 0.74, '#8a6a4a'); r.sit(1.8, DEEP - 1.05, 0, 1, { color: rng.pick(WEAR) }); chair(r, 1.8, DEEP - 1.1, 0, 1, '#5a5a5a'); for (let i = 0; i < 12; i++) { const a = 0.6 + rng() * 2.6, y = 1.2 + rng() * 1.2; r.onBack(a, a + 0.21, y, y + 0.28, r.lit('#f4f0e4', 1.1), 0.8); } },
  dance(r, deck, rng) { r.stand(2.45, 2.1, 1, 0.1, { color: rng.pick(WEAR) }); r.stand(2.85, 2.12, -1, -0.1, { color: rng.pick(WEAR) }); r.put('armchair', 0.8, 0.02, 3.4, 1, -0.5, { color: r.lit('#7a5a6a', 1.3) }); r.box(3.2, 0.02, DEEP - 0.5, 3.9, 0.9, DEEP - 0.05, r.lit('#5a4a3a'), { emit: 0.4 }); r.cyl(3.55, 0.9, DEEP - 0.3, 0.16, 0.16, 0.03, 12, '#1a1a1a', { emit: 0.2 }); },
  kids(r, deck, rng) { for (const y of [0.35, 1.45]) { r.box(0.25, y, 1.0, 1.15, y + 0.2, 3.2, r.lit('#8a6a4a'), { emit: 0.4 }); r.box(0.28, y + 0.2, 1.05, 1.12, y + 0.32, 3.15, r.lit(rng.pick(WEAR), 1.3), { emit: 0.6 }); } r.box(0.25, 0.02, 0.95, 0.3, 2.2, 1.0, r.lit('#6a4a3a')); r.stand(2.3, 1.8, -0.5, -1, { child: true, color: rng.pick(WEAR), walk: 0.25 }); r.sit(0.7, 2.2, 1, 0, { child: true, color: rng.pick(WEAR), y: 0.55 }); for (let i = 0; i < 6; i++) r.blob(1.6 + rng() * 2, 0.08, 2.4 + rng() * 1.4, 0.08, 0, r.lit(hueOf(rng()), 1.4), { emit: 0.8 }); },
  mend(r, deck, rng) { const h = table(r, 2.5, 2.2, 1.3, 0.8, 0.74, '#8a7a60'); const wc = r.lit('#a07a4a', 1.2); r.box(2.28, h, 1.98, 2.72, h + 0.04, 2.42, wc, { emit: 0.5 }); for (const da of [-0.19, 0.19]) for (const dv of [-0.19, 0.19]) r.box(2.5 + da - 0.02, h + 0.04, 2.2 + dv - 0.02, 2.5 + da + 0.02, h + 0.48, 2.2 + dv + 0.02, wc, { emit: 0.5 }); r.box(2.28, h - 0.42, 2.38, 2.72, h, 2.42, wc, { emit: 0.5 }); r.stand(2.5, 2.85, 0, -1, { color: rng.pick(WEAR) }); r.box(0.5, 0.02, DEEP - 0.6, 1.6, 0.9, DEEP - 0.05, r.lit('#6a5a48'), { emit: 0.4 }); },
  ironing(r, deck, rng) { r.box(1.8, 0.86, 1.8, 3.2, 0.9, 2.15, r.lit('#d8d8e0'), { emit: 0.6 }); r.tube([[2.0, 0.02, 1.85], [3.0, 0.86, 2.1]], 0.012, 4, '#8a8a8a').tube([[3.0, 0.02, 1.85], [2.0, 0.86, 2.1]], 0.012, 4, '#8a8a8a'); r.stand(2.5, 2.55, 0, -1, { color: rng.pick(WEAR) }); r.box(3.4, 0.02, 1.6, 3.8, 0.6, 2.3, r.lit(rng.pick(WEAR), 1.2), { emit: 0.5 }); },
  alone(r, deck, rng) { const h = table(r, 2.6, 1.0, 0.7, 0.6, 0.74, '#7a5a4a'); r.sit(2.6, 1.45, 0, -1, { color: rng.pick(WEAR) }); chair(r, 2.6, 1.5, 0, -1, rng.pick(CURT)); bowl(r, 2.6, h, 1.0, rng.pick(['#c94a3a', '#e8e0c8', '#8a6a3a']), 1.4); r.put('shelf', 2.0, 0.02, DEEP - 0.2, 0, -1, { color: r.lit('#c0b8a8', 1.2) }); },
  flute(r, deck, rng) { r.stand(2.6, 1.9, 0, -1, { color: rng.pick(WEAR) }); r.tube([[2.4, 1.52, 1.78], [3.5, 1.36, 1.3]], 0.016, 5, '#d8d0b8', { emit: 0.4 }); r.box(2.4, 0.02, 1.2, 2.43, 1.15, 1.23, '#2a2a2a').box(2.2, 1.12, 1.2, 2.7, 1.45, 1.21, r.lit('#f0ece0'), { emit: 0.6 }); r.put('shelf', 1.0, 0.02, DEEP - 0.2, 0, -1, { color: r.lit('#c0b8a8', 1.2) }); },
  baby(r, deck, rng) { r.put('armchair', 2.6, 0.02, 2.0, -0.3, -1, { color: r.lit('#c8a890', 1.3) }); r.sit(2.6, 2.0, -0.3, -1, { color: rng.pick(WEAR) }); r.blob(2.55, 0.88, 1.72, [0.12, 0.09, 0.16], 0, r.lit('#f0e8e0', 1.2), { emit: 0.7 }); r.box(0.6, 0.02, 2.8, 1.4, 0.8, 3.6, r.lit('#d8c8a8'), { emit: 0.45 }); r.stand(1.6, 2.9, 1, -0.5, { color: rng.pick(WEAR) }); },
};
function hueOf(h) { return mixc(mixc('#e04a3a', '#3a8ad0', h), '#e8d040', Math.abs(Math.sin(h * 9))); }

// ---------------------------------------------------------------- who lives where
// The wall of sixty: storey k (1..5, y = 4k), bay i (0..11, z from -24 + 4i). The households the camera passes close
// are on a rising diagonal; four tables of noodles in sixty, one of them close, with pie next door.
const PLACED = {
  '1,1': { life: 'homework', lamp: LAMP.green, kind: 'none', k: 0.6, wall: '#e6dfd0', dado: '#6a7a5a', back: 'kids' },
  '1,2': { life: 'dumplings', lamp: LAMP.amber, kind: 'pendant', wall: '#e8dfc9', curtain: '#8a2f38', back: 'bed' },
  '1,3': { life: 'meal', lamp: LAMP.teal, kind: 'lantern', wall: '#ece8dc', card: ['Curtains', 'at supper?', 'Vote yes'] },
  '1,8': { life: 'noodles', lamp: LAMP.warm, kind: 'pendant', wall: '#ddd2b8' },
  '2,3': { life: 'toast', lamp: LAMP.tube, kind: 'tube', wall: '#ece8dc', k: 1.0, back: 'bed', backFolk: false },
  '2,4': { life: 'trombone', lamp: LAMP.rose, kind: 'pendant', wall: '#e4dccb', dado: '#4a5a6a', open: true, curtain: '#7a3a6a', back: 'kids' },
  '2,5': { life: 'noodles', near: true, lamp: LAMP.amber, kind: 'lantern', wall: '#e8dfc9', dado: '#8a4a3a', curtain: '#2f5a6a', card: ['Some of us', 'are eating'], back: 'kitchen' },
  '2,6': { life: 'pie', lamp: LAMP.warm, kind: 'bulb', wall: '#d8cdb2', dado: '#5a6a7a', curtain: '#c9a24a', back: 'bed' },
  '3,4': { life: 'reading', lamp: LAMP.cream, kind: 'standard', wall: '#e2d6c2', card: ['Room to let.', 'Quiet person.', 'No horns.'] },
  '3,6': { life: 'dark', dark: true, wall: '#d9d4c6', door: '#d9cbb0' },
  '3,7': { life: 'tomato', lamp: LAMP.grow, kind: 'none', k: 0.75, wall: '#ece8dc', dado: '#7a8a8a', back: 'bed', backFolk: false },
  '3,8': { life: 'game', lamp: LAMP.lilac, kind: 'pendant', wall: '#e4dccb', curtain: '#c9a24a', back: 'kitchen' },
  '4,2': { life: 'noodles', lamp: LAMP.orange, kind: 'bulb', wall: '#ddd2b8' },
  '4,8': { life: 'asleep', lamp: LAMP.screen, kind: 'none', k: 0.55, wall: '#d9d4c6', dado: '#5a4a3a', back: 'bed', backFolk: false },
  '4,9': { life: 'crowd', lamp: LAMP.yellow, kind: 'bulb', wall: '#e8dfc9', k: 1.2, doorOpen: true, back: 'coats', lamp2: '#ffe8a0' },
  '4,10': { life: 'knit', lamp: LAMP.red, kind: 'lantern', wall: '#e6dfd0', curtain: '#3a6a4a' },
  '5,9': { life: 'paint', lamp: LAMP.white, kind: 'bulb', wall: '#c9a050', k: 1.1, patch: false, back: 'bath' },
  '5,10': { life: 'steam', lamp: LAMP.orange, kind: 'tube', wall: '#ece8dc', open: true, back: 'kitchen' },
  '5,11': { life: 'noodles', lamp: LAMP.lime, kind: 'pendant', wall: '#e2d6c2', curtain: '#a85a2a', card: ['Two noodles', 'in this house'] },
};
const CARDS = [['We have', 'had broth'], ['Rice', 'on Thursdays'], ['Back at nine.', 'Water the vine.'], ['Lost: one spoon.', 'Look anti.']];
// what each of the other households leaves out of the things every flat has (see homely)
const LSKIP = { reading: 'tlwp', washing: 'wtlph', cards: 'tlpw', screen: 'tlwhp', meal: 'tjlwp', empty: 'csdtlwhp', boxes: 'csdrtlwhpi', plants: 'tjlwhp', haircut: 'tlwhp', dishes: 'tjwhp', knit: 'tlwhp', study: 'tlwhpd', dance: 'tlwhpr', kids: 'tlwhpc', mend: 'tlwhp', ironing: 'tlhpw', alone: 'tlwhpd', flute: 'tlwhpr', baby: 'tlwhp' };
function households() {
  const rng = makeRng('dulse-sixty'), out = new Map();
  const pool = Object.keys(LIVES).filter((k) => k !== 'noodles'), kinds = ['pendant', 'pendant', 'bulb', 'lantern', 'tube', 'standard'];
  const lamps = [LAMP.amber, LAMP.warm, LAMP.cream, LAMP.white, LAMP.green, LAMP.rose, LAMP.red, LAMP.orange, LAMP.yellow, LAMP.teal, LAMP.lilac, LAMP.lime, LAMP.warm, LAMP.amber];
  let deal = [], cards = CARDS.slice();
  for (let k = 1; k <= NS; k++) for (let i = 0; i < NB; i++) {
    const key = k + ',' + i, given = PLACED[key];
    let R = given ? { ...given } : null;
    if (!R) {
      if (!deal.length) deal = pool.slice().sort(() => rng() - 0.5);
      const life = deal.pop(), left = out.get(k + ',' + (i - 1)), below = out.get(k - 1 + ',' + i);
      let lamp = rng.pick(lamps);
      for (let n = 0; n < 8 && ((left && left.lamp === lamp) || (below && below.lamp === lamp)); n++) lamp = rng.pick(lamps);
      R = { life, lamp: life === 'screen' ? LAMP.screen : lamp, kind: life === 'screen' ? 'none' : rng.pick(kinds), k: life === 'screen' ? 0.6 : rng.f(0.8, 1.2), wall: rng.pick(WALLS) };
      if (rng() < 0.65) R.curtain = rng.pick(CURT);
      if (rng() < 0.5) R.dado = rng.pick(DADOS);
      if (cards.length && rng() < 0.12) R.card = cards.pop();
    }
    R.doorSide = i % 2; R.num = k * 100 + i + 1; R.floor = R.floor || rng.pick(['#8a6a4a', '#6a5040', '#9a7a5a', '#7a6a5a', '#5a4a40']);
    R.shade = R.shade || rng.pick(['#e8dcc0', '#c9a24a', '#8a2f38', '#2f5a6a', '#e0e0e0', '#6a7a3a']);
    R.k = R.k || rng.f(0.85, 1.15);
    out.set(key, R);
  }
  return out;
}

// One bay of the wall of sixty as a front for atrium(): the room, its household, what stands outside its door
function sixtyFront(deck, k, i, R, moving) {
  return {
    from: CZ0 + i * BAY, to: CZ0 + (i + 1) * BAY, kind: 'custom', piers: false, id: 'r' + k + '_' + i,
    draw(P, b, run) {
      const rng = makeRng('room' + k + '_' + i), r = roomShell(deck, P, run, b, R), hero = HERO[R.life];
      if (hero) hero(r, deck, rng, moving, R);
      else if (b.fine) { LIVES[R.life](r, deck, rng, moving); homely(r, rng, LSKIP[R.life] || 'tlwhp'); }
      else farLife(r, deck, rng, R);
      if (R.card) deck.sign(R.card, { at: r.at(WIN[1] - 0.32, WIN[2] + 0.38, 0.12), n: run.dir(0, -1), w: 0.42, h: 0.08 + 0.08 * R.card.length, style: 'card', font: 'hand' });
      if (R.life === 'dark') deck.sign(['Your parcel is', 'at ' + (R.num + 1) + '.', 'We did message you.'], { at: r.at(0.7, 1.45, 0.03), n: run.dir(0, -1), w: 0.34, h: 0.3, style: 'card', font: 'hand' });
      if (b.fine) doorstep(r, deck, rng, R, k, i);
      r.finish();
    },
  };
}
// a household far from the flight: a lamp, a shelf or a picture on the back wall, a figure or two against them
function farLife(r, deck, rng, R) {
  const n = R.life === 'empty' ? 0 : rng.i(1, 3);
  for (let j = 0; j < n; j++) { const a = rng.f(1.6, 3.5), v = rng.f(1.0, 3.2); if (rng() < 0.5) r.stand(a, v, rng.f(-1, 1), rng.f(-1, 0.3), { color: rng.pick(WEAR), child: rng() < 0.2 }); else r.sit(a, v, rng.f(-1, 1), -1, { color: rng.pick(WEAR) }); }
  if (rng() < 0.6) table(r, rng.f(1.8, 3.2), rng.f(1.4, 2.8), rng.f(0.8, 1.4), 0.8, 0.74, rng.pick(WOOD));
  r.box(rng.f(1.4, 2.5), 0.02, DEEP - 0.5, rng.f(2.8, 3.8), rng.f(0.8, 2.0), DEEP - 0.05, rng.pick(['#6a5040', '#8a7a60', '#5a4a3a', '#c0b8a8']));
  if (rng() < 0.5) shelfOf(r, 1.5, 3.6, 1.7, 0, 1, rng); else picture(r, rng.f(2.0, 3.0), 1.85, rng.f(0.4, 0.9), rng.f(0.3, 0.6), rng.pick(PAINT));
}

// Outside a door on the gallery: shoes in a row, a pram, a chair, pots, a crate, a note pinned up; and now and then
// someone at a door with a dish, or a child sent next door with a bowl
const NOTES = [['Back at nine'], ['Borrowed your', 'ladder. Ta.'], ['Gone to', "Mum's"], ['Parcel for', 'the next door'], ['Please knock.', 'Baby asleep.'], ['Bowls back', 'by Sunday'], ['Broth on', 'the step'], ['Gone up', 'to the fair']];
const CALLERS = { '1,4': 'dish', '2,7': 'child', '3,9': 'dish', '4,6': 'child', '5,7': 'dish', '1,6': 'child', '3,2': 'dish' };
function doorstep(r, deck, rng, R, k, i) {
  const roll = rng();
  if (roll < 0.3) for (let a = 1.6; a < 2.9; a += rng.f(0.22, 0.3)) { const c = rng.pick(['#3a2a22', '#c94a6a', '#2a2a30', '#e8e0d0', '#6a3a2a']), s = rng() < 0.3 ? 0.7 : 1; for (const d of [0, 0.11 * s]) r.box(a + d, 0.012, -0.12 - 0.27 * s, a + d + 0.09 * s, 0.012 + 0.1 * s, -0.12, c); }
  else if (roll < 0.42) { r.box(3.85, 0.18, -0.6, 3.95, 0.24, -0.15, '#2a2a30'); r.box(3.72, 0.26, -0.55, 4.0 - 0.02, 0.62, -0.18, rng.pick(['#3a4a6a', '#8a3a34', '#e8e0d0'])).blob(3.86, 0.62, -0.25, [0.13, 0.12, 0.1], 0, '#3a4a6a'); for (const v of [-0.55, -0.2]) r.cyl(3.86, 0.02, v, 0.08, 0.08, 0.02, 8, '#1a1a1a'); }
  else if (roll < 0.58) r.put('chair', 3.85, 0.012, -0.35, 0, -1, { color: rng.pick(['#8a3a34', '#2f5a6a', '#c4a050', '#e8e0cc']) });
  else if (roll < 0.75) for (const a of [3.65, 3.85]) r.put('pot', a, 0.012, -0.22, 0, -1, { color: rng.pick(['#5a8a4a', '#6a9a50', '#8aa860']), scale: rng.f(0.7, 1.0) });
  else if (roll < 0.86) { r.box(1.25, 0.012, -0.42, 1.42, 0.3, -0.12, '#a8845a'); for (let j = 0; j < 3; j++) r.cyl(1.3 + (j % 2) * 0.07, 0.3, -0.32 + j * 0.07, 0.025, 0.025, 0.2, 6, '#3a6a4a'); }
  if ((k * 7 + i * 3) % 5 === 1 && !R.dark && R.life !== 'trombone') deck.sign(NOTES[(k * 5 + i) % NOTES.length], { at: r.at(0.42, 1.72, 0.028), n: r.run.dir(0, -1), w: 0.24, h: 0.18, style: 'card', font: 'hand' });
  const c = CALLERS[k + ',' + i];
  if (c) {
    const child = c === 'child';
    r.stand(0.7, -0.62, 0, 1, { color: rng.pick(WEAR), child });
    const y = child ? 0.72 : 1.02;
    if (child) r.cyl(0.7, y, -0.42, 0.06, 0.09, 0.07, 10, '#e8e2d4', { top: '#d9b860' });
    else r.box(0.56, y, -0.48, 0.84, y + 0.05, -0.3, '#c9563c').blob(0.7, y + 0.06, -0.39, [0.13, 0.05, 0.08], 0, '#e8dcc0');
    r.light(0.7, 1.6, -0.2, '#ffd8a0', 0.4, 0.8, { out: true });
  }
}

// ---------------------------------------------------------------- Abelone's
// The flat the card is written in: her table at the window, her bowl and Marit's (one noodle each), the card half
// written, the slate everyone in Dulse knows, a rod of hanks drying, the broth on the hob.
function abelone(r, deck, rng) {
  const h = table(r, 2.6, 0.85, 1.5, 0.66, 0.74, '#7a5638');
  r.box(1.86, h, 0.53, 3.34, h + 0.004, 1.17, r.lit('#e8dcc0'), { emit: 0.55 });
  // Marit's place: her bowl, nearly finished, the card and a pen; her chair pushed back
  bowlOne(r, 2.6, h, 0.74, rng);
  r.box(2.42, h + 0.004, 0.98, 2.62, h + 0.006, 1.12, '#f6f0e2', { emit: 0.7 });
  deck.sign(['Sixty windows,', 'and nobody draws', 'a curtain.'], { at: r.at(2.52, h + 0.008, 1.05), up: r.yaw(0, -1), w: 0.19, h: 0.13, style: 'card', font: 'hand', ground: '#f6f0e2' });
  r.tube([[2.72, h + 0.01, 0.98], [2.86, h + 0.01, 1.1]], 0.005, 4, '#2a3a6a');
  chair(r, 2.65, 1.62, 0.15, -1, '#8a3a34');
  // Abelone, at the end of her table, with her own bowl
  bowlOne(r, 2.06, h, 0.66, rng);
  r.sit(1.72, 0.72, 0.35, -1, { color: '#e7c27a', y: 0.47 }); chair(r, 1.7, 0.76, 0.35, -1, '#5a6a3a');
  for (const [a, v] of [[2.82, 0.7], [2.2, 0.98]]) r.box(a - 0.018, h, v - 0.06, a + 0.018, h + 0.012, v + 0.06, r.lit('#f0ece4'), { emit: 0.7 });
  r.cyl(3.1, h, 0.62, 0.075, 0.08, 0.1, 10, r.lit('#3a5a6a'), { emit: 0.5 }).blob(3.1, h + 0.115, 0.62, [0.04, 0.025, 0.04], 0, r.lit('#3a5a6a'), { emit: 0.5 });
  r.tube([[3.17, h + 0.06, 0.62], [3.25, h + 0.1, 0.62], [3.29, h + 0.13, 0.62]], 0.01, 4, r.lit('#3a5a6a'));
  for (const [a, v] of [[2.95, 0.88], [2.25, 0.62]]) r.cyl(a, h, v, 0.035, 0.04, 0.06, 8, r.lit('#e8e2d4'), { top: '#6a4a20', emit: 0.6 });
  r.cyl(2.5, h, 0.58, 0.06, 0.07, 0.025, 10, r.lit('#c9563c'), { top: r.lit('#3a5a30'), emit: 0.6 });
  r.put('pot', 3.6, WIN[2], 0.3, 0, -1, { color: '#5a8a4a', scale: 0.55 }).put('pot', 1.62, WIN[2], 0.3, 0, -1, { color: '#6a9a50', scale: 0.5 });
  // the hob, the broth, the rod of hanks; the slate
  r.box(0.25, 0.02, DEEP - 0.6, 2.6, 0.9, DEEP - 0.02, r.lit('#8a7a68'), { emit: 0.4 }).box(0.23, 0.9, DEEP - 0.62, 2.62, 0.94, DEEP, r.lit('#c8bca8'), { emit: 0.45 });
  r.cyl(1.0, 0.94, DEEP - 0.32, 0.24, 0.23, 0.36, 12, r.lit('#a0a0a4'), { top: r.lit('#c89848'), emit: 0.5 });
  for (let i = 0; i < 6; i++) r.glow(1.0, 1.4, DEEP - 0.32, '#fff0dc', 0.08, 0.4, { move: [0.012, 0.1, 0], loop: 5, phase: i / 6 });
  r.box(2.9, 1.9, DEEP - 0.5, 3.8, 1.93, DEEP - 0.47, '#5a4030');
  for (let a = 2.98; a < 3.75; a += 0.05) r.tube([[a, 1.9, DEEP - 0.485], [a + rng.f(-0.02, 0.02), 1.9 - rng.f(0.6, 0.9), DEEP - 0.485]], 0.0035, 3, '#f2e2b0', { emit: 0.5 });
  deck.sign(['Breakfast', 'is at six.'], { at: r.at(1.4, 1.7, DEEP - 0.025), n: r.run.dir(0, -1), w: 0.5, h: 0.38, style: 'chalk' });
  picture(r, 2.3, 2.05, 0.4, 0.3, '#c9a24a', rng); shelfOf(r, 0.4, 2.4, 1.45, 0, 1, rng);
}
// a bowl of Dulse's broth: dark gold, one noodle coiled round about forty times
function bowlOne(r, a, y, v, rng) {
  r.cyl(a, y, v, 0.06, 0.1, 0.075, 14, r.lit('#e8e2d4'), { cap: false, emit: 0.6 });
  r.cyl(a, y + 0.058, v, 0.093, 0.093, 0.004, 16, '#6a4010', { emit: 0.6 });
  const pts = [], turns = 9;
  for (let t = 0; t < turns * TAU; t += 0.35) { const rad = 0.012 + 0.066 * (t / (turns * TAU)); pts.push([a + Math.cos(t) * rad, y + 0.064, v + Math.sin(t) * rad]); }
  r.tube(pts, 0.0045, 4, '#f6e2a4', { emit: 1.0 });
  r.glow(a, y + 0.16, v, '#fff2e0', 0.05, 0.16, { move: [0.006, 0.07, 0], loop: 3.5, phase: rng() });
}

// Abelone's gallery: her flat and her two neighbours' as fronts for atrium()'s anti side, third gallery
function antiFronts(deck, moving) {
  const one = (z0, z1, R, fn) => ({ from: z0, to: z1, kind: 'custom', piers: false, id: 'a' + z0, draw(P, b, run) { const r = roomShell(deck, P, run, b, R), rng = makeRng('anti' + z0); fn(r, deck, rng, moving); homely(r, rng, R.skip || 'tlwhp'); r.finish(); } });
  return [
    one(AB.z0 - 4, AB.z0, { lamp: LAMP.green, kind: 'lantern', wall: '#e4dccb', dado: '#6a7a5a', doorSide: 1, num: 311, curtain: '#8a2f38', floor: '#6a5040' }, (r, d, rng) => LIVES.cards(r, d, rng)),
    one(AB.z0, AB.z1, { lamp: LAMP.warm, kind: 'pendant', lampV: 3.3, wall: '#e8dcc0', dado: '#8a4a3a', doorSide: 0, num: 312, open: true, curtain: '#2f5a6a', floor: '#7a5a40', shade: '#c9a24a', porch: false, skip: 'tlwhpj', inner: false }, (r, d, rng) => abelone(r, d, rng)),
    one(AB.z1, AB.z1 + 4, { lamp: LAMP.orange, kind: 'tube', wall: '#ece8dc', doorSide: 0, num: 313, open: true, floor: '#5a4a40', skip: 'tlwhpj', back: 'kitchen' }, (r, d, rng, mv) => {
      // the neighbour's kitchen: a cook at the hob, the window open, and the steam out of it bending out over the court
      r.box(0.25, 0.02, DEEP - 0.62, 3.85, 0.9, DEEP - 0.02, r.lit('#a8a8a0'), { emit: 0.4 }).box(0.23, 0.9, DEEP - 0.64, 3.87, 0.94, DEEP, r.lit('#d0ccc0'), { emit: 0.5 });
      r.cyl(2.4, 0.94, DEEP - 0.34, 0.26, 0.25, 0.4, 12, r.lit('#a0a0a4'), { top: r.lit('#d8c8a8'), emit: 0.5 });
      r.stand(2.2, DEEP - 1.0, 0.2, 1, { color: '#3f8a7a' }); r.sit(3.3, 1.5, -1, -0.3, { color: '#e2c14a', child: true });
      shelfOf(r, 0.4, 3.6, 1.75, 0, 1, rng);
      for (let i = 0; i < 22; i++) moving.steam.push({ p: r.at(rng.f(WIN[0] + 0.3, WIN[1] - 0.3), WIN[3] - 0.2, -0.05), out: r.run.dir(0, -1), reach: 0.5, top: r.run.oy + 3.6, w: STEAM_W, size: 0.6, grow: 2.6, power: 0.3, life: 8, phase: i / 22, col: '#ffe2c4' });
    }),
  ];
}

// The found things: hung on a line under the slab on Abelone's gallery, everything that came down into its trough
function foundLine(deck, rng) {
  const run = new Run(CX0, AB.k * 4, 0, 3), v = 0.75, y = 2.62, a0 = AB.z1 + 0.6, a1 = AB.z1 + 3.1;
  const P = deck.pen(run, (a0 + a1) / 2, 'found'), g = P.g;
  for (const a of [a0, a1]) g.box(a - 0.015, y, v - 0.015, a + 0.015, 3.0, v + 0.015, '#3a3430');
  g.tube([[a0, y, v], [(a0 + a1) / 2, y - 0.05, v], [a1, y, v]], 0.004, 3, '#d8d0c0');
  deck.sign('Found in the anti trough', { at: run.pt((a0 + a1) / 2, 2.86, v), n: run.dir(0, -1), w: 1.6, h: 0.2, style: 'plate', font: 'cond', both: 0.02 });
  const things = [
    ['spoon', '#c8ccd0'], ['peg', '#d04a3a'], ['peg', '#3a7ad0'], ['sock', '#6a8a4a'], ['spoon', '#d0c8a0'], ['peg', '#e8c040'], ['shoe', '#c94a6a'], ['peg', '#e8e0d0'],
    ['ladle', '#b8bcc0'], ['clip', '#4ab0a0'], ['peg', '#8a6a4a'], ['glove', '#5a4a8a'], ['spoon', '#c8ccd0'], ['toy', '#e8a030'], ['peg', '#d04a3a'], ['chopstick', '#b08a5a'],
  ];
  things.forEach(([k, c], i) => {
    const a = lerp(a0 + 0.1, a1 - 0.1, i / (things.length - 1)), yy = y - 0.04 - 0.05 * Math.sin((i / (things.length - 1)) * Math.PI), e = 0.35;
    g.box(a - 0.008, yy - 0.04, v - 0.006, a + 0.008, yy + 0.01, v + 0.006, '#d8c8a0');
    if (k === 'spoon' || k === 'ladle') { const L = k === 'ladle' ? 0.3 : 0.17; g.box(a - 0.007, yy - 0.04 - L, v - 0.003, a + 0.007, yy - 0.04, v + 0.003, c, { emit: e }); g.blob(a, yy - 0.06 - L, v, k === 'ladle' ? [0.045, 0.04, 0.03] : [0.022, 0.032, 0.008], 0, c, { emit: e }); }
    else if (k === 'peg') g.box(a - 0.01, yy - 0.1, v - 0.008, a + 0.01, yy - 0.03, v + 0.008, c, { emit: e });
    else if (k === 'sock') g.box(a - 0.04, yy - 0.26, v - 0.01, a + 0.04, yy - 0.04, v + 0.01, c, { emit: e }).box(a - 0.04, yy - 0.3, v - 0.01, a + 0.09, yy - 0.22, v + 0.01, c, { emit: e });
    else if (k === 'shoe') g.box(a - 0.06, yy - 0.12, v - 0.035, a + 0.06, yy - 0.04, v + 0.035, c, { emit: e });
    else if (k === 'glove') g.box(a - 0.05, yy - 0.2, v - 0.01, a + 0.05, yy - 0.04, v + 0.01, c, { emit: e });
    else if (k === 'toy') g.blob(a, yy - 0.1, v, [0.05, 0.06, 0.04], 0, c, { emit: e });
    else if (k === 'chopstick') g.box(a - 0.005, yy - 0.26, v - 0.005, a + 0.005, yy - 0.03, v + 0.005, c, { emit: e });
    else g.box(a - 0.025, yy - 0.08, v - 0.006, a + 0.025, yy - 0.04, v + 0.006, c, { emit: e });
  });
  // the curtain count, by Abelone's door
  deck.sign(['Curtains', 'at supper', 'For 3', 'Against 56', 'Dark 1'], { at: run.pt(AB.z0, 1.62, GAL - 0.05), n: run.dir(0, -1), w: 0.4, h: 0.56, style: 'paper', font: 'hand', head: true });
  P.done();
}

// Pegs and spoons lying in the troughs along the anti side's rails, where the floors above lose them
function troughFinds(deck) {
  const bush = deck.items.get('bush') || [], rng = makeRng('finds'), P = deck.pen(new Run(0, 0, 0, 0), 0, 'finds'), g = P.g;
  const cols = ['#d04a3a', '#3a7ad0', '#e8c040', '#e8e0d0', '#8a6a4a', '#6a9a4a', '#c8ccd0', '#c8ccd0'];
  let n = 0;
  for (const it of bush) {
    const [x, y, z] = it.p;
    if (x > CX0 - 0.1 || x < CX0 - 0.6 || deck.dist(x, y, z) > 28) continue;
    for (let i = 0; i < 4; i++) {
      const px = CX0 - rng.f(0.08, 0.45), pz = z + rng.f(-0.45, 0.45), c = rng.pick(cols), w = c === '#c8ccd0' ? 0.16 : 0.07, yaw = rng() * TAU;
      g.at(px, y + 0.065, pz, yaw).box(-w / 2, 0, -0.008, w / 2, 0.012, 0.008, c, { emit: 0.25 }).pop(); n++;
    }
  }
  P.done();
  return n;
}

// The bed along the foot of the wall of sixty, where whatever goes over a rail on that side comes down; the stall
function courtFloor(deck, rng) {
  const P = deck.pen(new Run(0, 0, 0, 0), 0, 'floor0'), g = P.g, kerb = '#6a6458', soil = '#3a2c22';
  for (const [z0, z1] of [[CZ0 + 2.5, -1.5], [1.5, CZ1 - 2.5]]) {
    g.box(BED[0], 0, z0, BED[1], 0.82, z1, kerb, { top: soil });
    for (let z = z0 + 0.3; z < z1 - 0.2; z += rng.f(0.35, 0.6)) {
      deck.put(rng() < 0.6 ? 'bush' : 'flower', { p: [rng.f(BED[0] + 0.2, BED[1] - 0.2), 0.8, z], yaw: rng() * TAU, scale: rng() < 0.6 ? [0.6, rng.f(0.4, 0.8), 0.6] : 1.0, color: rng.pick(['#5f7a58', '#6a845e', '#4c6a4c', '#8aa860', '#e0c870']) });
      if (rng() < 0.6) { const px = CX1 - 0.18 - DRIFT + rng.gauss() * 0.35, c = rng.pick(['#c8ccd0', '#d04a3a', '#3a7ad0', '#e8c040', '#c8ccd0']); g.at(clamp(px, BED[0] + 0.05, BED[1] - 0.05), 0.83, z + rng.f(-0.2, 0.2), rng() * TAU).box(-0.07, 0, -0.008, 0.07, 0.012, 0.008, c, { emit: 0.25 }).pop(); }
    }
  }
  deck.sign(['Lost something', 'off a rail?', 'Look here.'], { at: [BED[0] - 0.02, 0.55, -1.55], n: [-1, 0], w: 0.5, h: 0.36, style: 'card', font: 'hand' });
  // the broth stall in the middle of the court: a cart, a pot as wide as a chair, a lantern, people with bowls
  const SX = -3.5, SZ = 4.5;
  deck.put('cart', { p: [SX, 0, SZ], yaw: Math.PI / 2, color: '#8a3a34' });
  g.cyl(SX, 0.95, SZ, 0.42, 0.4, 0.5, 14, '#8a8a8e', { top: '#7a5420', emit: 0.25 });
  g.box(SX - 0.02, 0.9, SZ - 0.02, SX + 0.02, 2.4, SZ + 0.02, '#3a3430');
  g.blob(SX + 0.45, 2.15, SZ, [0.2, 0.22, 0.2], 1, '#ffb45a', { emit: 3 });
  deck.glow([{ p: [SX + 0.45, 2.15, SZ], color: '#ffb45a', power: 1.6, size: 1.0 }, { p: [SX, 1.6, SZ], color: '#ffb45a', power: 0.18, size: 6 }]);
  deck.sign(['One noodle', 'two kays'], { at: [SX - 0.62, 1.5, SZ], n: [-1, 0], w: 0.7, h: 0.4, style: 'chalk', both: 1.24 });
  deck.zone({ min: [SX - 3, -0.5, SZ - 3], max: [SX + 3, 3, SZ + 3], soft: 2.2, color: '#ffb060', power: 0.55, side: 0.6 });
  for (const [dx, dz, c] of [[1.2, 0.8, '#c9563c'], [1.4, -0.6, '#3a6ea5'], [-1.3, 1.1, '#d7d2c4'], [0.2, 1.5, '#e2c14a'], [-0.5, -1.6, '#6f9a3e'], [2.0, 0.1, '#a34b86']]) deck.people([{ p: [SX + dx, 0, SZ + dz], yaw: Math.atan2(-dx, -dz) + rng.f(-0.5, 0.5), color: c, child: c === '#e2c14a' }]);
  P.done();
  return { x: SX, z: SZ };
}

// ---------------------------------------------------------------- steam, on the path the sums give it
// Each puff leaves its pot or window, is carried out a little, then rises at w m/s; the turning carries it spinward by
// 2 x 0.0572 x w with a memory of tau seconds (see the header). At a ceiling it spreads.
const STEAM_VERT = /* glsl */`
attribute vec3 aP; attribute vec4 aO; attribute vec4 aW; attribute vec4 aC;
${BEND_PARS}
uniform float uT, uOmg, uTau;
varying vec3 vW; varying vec3 vC; varying vec2 vQ;
void main() {
  float life = aW.w, u = fract(uT / life + aC.w), s = u * life, w = aW.x;
  float tr = min(s, max(aO.w - aP.y, 0.0) / w);
  float lean = 2.0 * uOmg * w * uTau * (tr - uTau * (1.0 - exp(-tr / uTau)));
  float spread = max(s - tr, 0.0) * 0.2;
  vec3 p = aP + vec3(aO.x, 0.0, aO.y) * (aO.z * (1.0 - exp(-s / 1.3)) + spread) + vec3(lean, w * tr, 0.0);
  vec3 n = vec3(0.0, 1.0, 0.0);
  kBend(p, n);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz;
  vec4 mv = viewMatrix * wp;
  mv.xy += position.xy * aW.y * (1.0 + aW.z * u);
  vC = aC.rgb * smoothstep(0.0, 0.15, u) * (1.0 - smoothstep(0.5, 1.0, u)) * smoothstep(0.4, 1.6, -mv.z);
  vQ = position.xy;
  gl_Position = projectionMatrix * mv;
}`;
const STEAM_FRAG = /* glsl */`
${CLIP_PARS}
varying vec3 vW; varying vec3 vC; varying vec2 vQ;
void main() {
  ${CLIP_FRAG}
  float r = length(vQ) * 2.0;
  float a = exp(-r * r * 2.6) * (1.0 - smoothstep(0.8, 1.0, r));
  if (a < 0.004) discard;
  gl_FragColor = vec4(vC * a, 1.0);
}`;
function steamMesh(frame, list) {
  const n = list.length, g = new InstancedBufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const P = new Float32Array(n * 3), O = new Float32Array(n * 4), W = new Float32Array(n * 4), C = new Float32Array(n * 4);
  list.forEach((s, i) => {
    P.set(s.p, i * 3); O.set([s.out[0], s.out[1], s.reach, s.top], i * 4); W.set([s.w, s.size, s.grow, s.life], i * 4);
    const c = rgb(s.col); C.set([c[0] * s.power, c[1] * s.power, c[2] * s.power, s.phase % 1], i * 4);
  });
  g.setAttribute('aP', new InstancedBufferAttribute(P, 3)); g.setAttribute('aO', new InstancedBufferAttribute(O, 4));
  g.setAttribute('aW', new InstancedBufferAttribute(W, 4)); g.setAttribute('aC', new InstancedBufferAttribute(C, 4));
  g.instanceCount = n;
  const m = new ShaderMaterial({
    uniforms: { uClip: G.uClip, uT: { value: 0 }, uOmg: { value: OMG }, uTau: { value: STEAM_TAU }, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) } },
    vertexShader: STEAM_VERT, fragmentShader: STEAM_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending,
  });
  const mesh = new Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = 11;
  return mesh;
}

// ---------------------------------------------------------------- things that move: the drops, the slide, the screens
// A thing let go at (x0, y0, z0) at second t0 of the flight: where it is in the deck's flat co-ordinates at second t
function dropAt(x0, y0, z0, t0, t, out) {
  const r0 = R90 - y0, tau = clamp(t - t0, 0, 30), wt = OMG * tau;
  let x = x0 + (Math.atan(wt) - wt) * R90, y = R90 - r0 * Math.sqrt(1 + wt * wt);
  if (y < Y_BED) { const T = Math.sqrt((R90 - Y_BED) ** 2 - r0 * r0) / (OMG * r0), wT = OMG * T; x = x0 + (Math.atan(wT) - wT) * R90; y = Y_BED; }
  return out.set(x, y, z0);
}
// The spoon: it sits on a tray at the top rail, goes over, and turns over and over on the way down, catching each
// storey's light as it passes (the window of the bay it is falling past, the court's blue between). Its vertices are
// turned and moved in the flat each frame; the frame bends them as it draws.
function dropper(deck, frame, x0, y0, z0, t0, homes, glintPower = 2.2) {
  const g = new Geo(), steel = '#e4e8ee';
  g.box(-0.007, -0.0035, -0.075, 0.007, 0.0035, 0.06, steel, { emit: 1 }).blob(0, 0.004, 0.095, [0.026, 0.009, 0.038], 1, steel, { emit: 1 });
  const geo = g.build(), pos = geo.attributes.position, base = Float32Array.from(pos.array), mat = litMaterial(deck.rig, { bend: frame, emit: 0.5 }), mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;
  const glint = glowPoints([{ p: [x0, y0, z0], color: '#ffffff', power: 1, size: 0.5 }], { bend: frame, minPx: 3.5 });
  const aP = glint.geometry.attributes.aPos, aC = glint.geometry.attributes.aColSize;
  const f = new Vector3(), q = new Quaternion(), ax = new Vector3(0.75, 0.35, 0.55).normalize(), v = new Vector3(), court = rgb('#8a9ad0');
  return {
    meshes: [mesh, glint],
    at(t) {
      const on = t >= t0 - 4 && t < t0 + 30; mesh.visible = on; glint.visible = on;
      if (!on) return;
      dropAt(x0, y0, z0, t0, t, f);
      const tau = clamp(t - t0, 0, T_FALL), landed = t - t0 >= T_FALL;
      // on the tray it lies still; falling, it turns about three times a second; in the bed, it lies where it fell
      q.setFromAxisAngle(ax, tau * 19);
      for (let i = 0; i < base.length; i += 3) { v.set(base[i], base[i + 1], base[i + 2]).applyQuaternion(q); pos.array[i] = f.x + v.x; pos.array[i + 1] = f.y + v.y + (landed ? 0.02 : 0); pos.array[i + 2] = f.z + v.z; }
      pos.needsUpdate = true;
      const k = Math.floor(f.y / 4), rel = f.y - 4 * k, i = clamp(Math.floor((f.z - CZ0) / BAY), 0, NB - 1), R = homes.get(k + ',' + i);
      const w = R && !R.dark && k >= 1 ? smoothstep(0.5, 1.3, rel) * (1 - smoothstep(2.4, 3.2, rel)) : 0;
      const c = mixc(court, R && R.lamp ? R.lamp : '#ffffff', w), flash = landed ? 0.35 : 0.35 + 0.65 * Math.abs(Math.sin(tau * 19 + 0.6));
      mat.uniforms.uTint.value.set(c[0], c[1], c[2]); mat.uniforms.uEmit.value = 0.35 + 1.5 * w;
      aP.array[0] = f.x; aP.array[1] = f.y + 0.02; aP.array[2] = f.z; aP.needsUpdate = true;
      const p = (t < t0 ? 0.25 : (0.35 + glintPower * w) * flash);
      aC.array[0] = c[0] * p; aC.array[1] = c[1] * p; aC.array[2] = c[2] * p; aC.needsUpdate = true;
    },
  };
}

// The one who lets it go: someone at the top rail with a tray of bowls for 512, the spoon at the tray's edge. Below,
// on the first gallery, a woman at the rail who looks up as it passes (her head is drawn twice,
// level and tipped back, and shown by turns).
function fumbler(deck, x0, z0) {
  deck.people([{ p: [CX1 + 0.62, 4 * NS, z0 - 0.05], yaw: -Math.PI / 2 + 0.25, color: '#3a6ea5' }]);
  const P = deck.pen(new Run(0, 0, 0, 0), 0, 'tray'), g = P.g, y = Y_LET - 0.04;
  g.box(CX1 - 0.12, y - 0.02, z0 - 0.28, CX1 + 0.32, y, z0 + 0.22, '#8a5a3a', { emit: 0.3 });
  for (const [dx, dz] of [[0.12, -0.14], [0.14, 0.1], [-0.02, -0.02]]) g.cyl(CX1 + dx, y, z0 + dz, 0.05, 0.075, 0.06, 10, '#e8e2d4', { top: '#d9b860', emit: 0.3 });
  P.done();
}
function looker(deck, frame, x, y, z, tUp) {
  // drawn here rather than by the kit, so that her head can tip back: a coat, a scarf, the head level and the head
  // looking up with a hand to her brow, shown by turns; she faces the court
  const body = new Geo(), coat = '#c9563c', skin = '#a8745a', hair = '#2a1e1a', e = { emit: 0.2 };
  for (const dz of [-0.08, 0.08]) body.box(x - 0.06, y, z + dz - 0.055, x + 0.06, y + 0.82, z + dz + 0.055, '#2f3b45', e);
  body.cyl(x, y + 0.6, z, 0.24, 0.19, 0.85, 10, coat, e).blob(x, y + 1.42, z, [0.13, 0.08, 0.22], 1, coat, e).cyl(x, y + 1.44, z, 0.075, 0.07, 0.1, 8, '#e2c14a', e);
  body.tube([[x, y + 1.4, z - 0.22], [x - 0.04, y + 1.1, z - 0.25], [x - 0.06, y + 0.85, z - 0.24]], 0.045, 5, coat, e);
  const head = (up) => {
    const g = new Geo();
    if (up) g.tube([[x, y + 1.4, z + 0.22], [x - 0.18, y + 1.55, z + 0.18], [x - 0.14, y + 1.74, z + 0.06]], 0.045, 5, coat, e);
    else g.tube([[x, y + 1.4, z + 0.22], [x - 0.04, y + 1.1, z + 0.25], [x - 0.06, y + 0.85, z + 0.24]], 0.045, 5, coat, e);
    g.at(x, y + 1.6, z).rot('z', up ? -0.8 : 0);
    g.blob(0, 0, 0, [0.1, 0.12, 0.095], 1, skin, e).blob(0.03, 0.04, 0, [0.1, 0.09, 0.1], 1, hair, e).box(-0.11, -0.02, -0.012, -0.09, 0.01, 0.012, skin, e);
    g.pop().pop();
    return g.mesh(deck.prop, frame);
  };
  const level = head(false), up = head(true), b = body.mesh(deck.prop, frame);
  up.visible = false;
  return { meshes: [b, level, up], at(t) { const u = t > tUp && t < tUp + 5; up.visible = u; level.visible = !u; } };
}
// Where it lands: the bed's own card on a stake, and a line between two canes of what the bed has caught this month
function bedLine(deck, rng, z0) {
  const P = deck.pen(new Run(0, 0, 0, 0), 0, 'bedline'), g = P.g, x = BED[0] + 0.25, za = z0 + 0.35, zb = z0 + 1.9, y = 1.75;
  for (const z of [za, zb]) g.box(x - 0.012, 0.82, z - 0.012, x + 0.012, y + 0.05, z + 0.012, '#8a7a50');
  g.tube([[x, y, za], [x, y - 0.06, (za + zb) / 2], [x, y, zb]], 0.004, 3, '#d8d0c0');
  const things = [['peg', '#d04a3a'], ['spoon', '#c8ccd0'], ['peg', '#3a7ad0'], ['sock', '#a34b86'], ['spoon', '#d0c8a0'], ['peg', '#e8c040'], ['glove', '#3a6a4a'], ['spoon', '#c8ccd0'], ['peg', '#e8e0d0'], ['toy', '#e8a030'], ['chopstick', '#b08a5a'], ['spoon', '#c8ccd0']];
  things.forEach(([kd, c], i) => {
    const z = lerp(za + 0.1, zb - 0.1, i / (things.length - 1)), yy = y - 0.03 - 0.06 * Math.sin((i / (things.length - 1)) * Math.PI), e = 0.35;
    if (kd === 'spoon') g.box(x - 0.003, yy - 0.2, z - 0.007, x + 0.003, yy - 0.03, z + 0.007, c, { emit: e }).blob(x, yy - 0.22, z, [0.008, 0.032, 0.022], 0, c, { emit: e });
    else if (kd === 'peg') g.box(x - 0.008, yy - 0.09, z - 0.01, x + 0.008, yy, z + 0.01, c, { emit: e });
    else if (kd === 'sock') g.box(x - 0.01, yy - 0.26, z - 0.04, x + 0.01, yy, z + 0.04, c, { emit: e }).box(x - 0.01, yy - 0.3, z - 0.04, x + 0.01, yy - 0.22, z + 0.09, c, { emit: e });
    else if (kd === 'glove') g.box(x - 0.01, yy - 0.18, z - 0.05, x + 0.01, yy, z + 0.05, c, { emit: e });
    else if (kd === 'toy') g.blob(x, yy - 0.08, z, [0.04, 0.06, 0.05], 0, c, { emit: e });
    else g.box(x - 0.004, yy - 0.24, z - 0.004, x + 0.004, yy, z + 0.004, c, { emit: e });
    if (kd !== 'peg') g.box(x - 0.006, yy - 0.04, z - 0.008, x + 0.006, yy + 0.01, z + 0.008, '#d8c8a0');
  });
  // the stake and its card, over where things come down
  g.box(x - 0.012, 0.82, z0 - 0.45, x + 0.012, 1.42, z0 - 0.43, '#8a7a50');
  deck.sign(['Lost something', 'off a rail?', 'Look here.'], { at: [x, 1.32, z0 - 0.44], n: [-1, 0], w: 0.4, h: 0.3, style: 'card', font: 'hand', both: 0.02 });
  // pegs and spoons already down among the plants, around where this one will come
  for (let i = 0; i < 16; i++) { const px = clamp(SPOON.x - DRIFT + rng.gauss() * 0.3, BED[0] + 0.05, BED[1] - 0.05), c = rng.pick(['#c8ccd0', '#d04a3a', '#3a7ad0', '#e8c040', '#c8ccd0', '#e8e0d0']); g.at(px, 0.83, z0 + rng.f(-1.2, 1.4), rng() * TAU).box(-0.06, 0, -0.008, 0.06, 0.012, 0.008, c, { emit: 0.35 }).pop(); }
  P.done();
}

// ---------------------------------------------------------------- the lift, and the court's own lamps
// A glass shaft in the corner of the front wall, its cab going up and down between the galleries all through supper
const LIFT = { x0: -11.7, x1: -9.3, z0: CZ0, z1: CZ0 + 2.2 };
const STOPS = [0, 3, 5, 2, 4, 1, 5, 3, 0, 4, 2];
function liftShaft(deck, frame) {
  const P = deck.pen(new Run(0, 0, 0, 0), (LIFT.x0 + LIFT.x1) / 2, 'lift'), g = P.g, steel = '#3a404c', { x0, x1, z0, z1 } = LIFT;
  for (const [x, z] of [[x0, z1], [x1, z1], [x0, z0 + 0.05], [x1, z0 + 0.05]]) g.box(x - 0.06, 0, z - 0.06, x + 0.06, TOP, z + 0.06, steel, { skip: 'tb' });
  for (let k = 0; k <= NS + 1; k++) { const y = 4 * k; g.box(x0, y + 2.95, z1 - 0.05, x1, y + 3.1, z1 + 0.05, steel).box(x0 - 0.05, y + 2.95, z0, x0 + 0.05, y + 3.1, z1, steel).box(x1 - 0.05, y + 2.95, z0, x1 + 0.05, y + 3.1, z1, steel); }
  for (const q of [[[x1, 0, z1], [x0, 0, z1], [x0, TOP, z1], [x1, TOP, z1]], [[x0, 0, z1], [x0, 0, z0], [x0, TOP, z0], [x0, TOP, z1]], [[x1, 0, z0], [x1, 0, z1], [x1, TOP, z1], [x1, TOP, z0]]]) P.gl.quad(...q, deck.pal.glass);
  deck.sign(['Lift', 'all galleries'], { at: [x1 + 0.08, 2.6, z1 - 0.6], n: [1, 0], w: 0.6, h: 0.3, style: 'plate', font: 'cond' });
  P.done();
  // the cab: lit inside, two people going home
  const c = new Geo({ maxSeg: 8 }), lit = '#ffe2b4', a0 = x0 + 0.12, a1 = x1 - 0.12, b0 = z0 + 0.12, b1 = z1 - 0.12;
  c.box(a0, 0.05, b0, a1, 0.1, b1, '#6a5040', { emit: 0.6 }).box(a0, 2.4, b0, a1, 2.46, b1, '#f4ead8', { emit: 2.2 });
  c.box(a0, 0.1, b0, a1, 2.4, b0 + 0.04, lit, { emit: 1.5 }).box(a0, 0.1, b0, a0 + 0.04, 2.4, b1, lit, { emit: 1.3 }).box(a1 - 0.04, 0.1, b0, a1, 2.4, b1, lit, { emit: 1.3 });
  c.box(a0, 0.95, b1 - 0.03, a1, 1.0, b1, '#a88a4a', { emit: 0.6 });
  for (const [x, z, col, h] of [[-10.9, CZ0 + 0.9, '#3a6ea5', 1.68], [-10.2, CZ0 + 1.1, '#c9563c', 1.55]]) {
    c.box(x - 0.18, 0.1, z - 0.1, x + 0.18, h - 0.75, z + 0.1, '#2a2a30', { emit: 0.2 }).box(x - 0.2, h - 0.75, z - 0.12, x + 0.2, h - 0.22, z + 0.12, col, { emit: 0.5 }).blob(x, h - 0.1, z, [0.1, 0.12, 0.1], 0, '#8a6a52', { emit: 0.4 });
  }
  const cab = c.mesh(deck.prop, frame), glow = glowPoints([{ p: [(x0 + x1) / 2, 2.2, (z0 + z1) / 2], color: '#ffd8a0', power: 0.5, size: 3.2 }], { bend: frame });
  cab.frustumCulled = false;
  // where the cab is at second t: travel at 1.6 m/s between stops, 3 s at each
  const plan = []; let t = -6;
  for (let i = 1; i < STOPS.length; i++) { const y0 = 4 * STOPS[i - 1], y1 = 4 * STOPS[i], d = Math.abs(y1 - y0) / 1.6 + 1.2; plan.push([t, t + d, y0, y1]); t += d + 3; }
  const base = frame.point((x0 + x1) / 2, 0, (z0 + z1) / 2), w = new Vector3();
  return {
    meshes: [cab, glow],
    at(tt) {
      let y = 0;
      for (const [s0, s1, y0, y1] of plan) { if (tt >= s0) y = tt < s1 ? lerp(y0, y1, smoothstep(s0, s1, tt)) : y1; }
      frame.point((x0 + x1) / 2, y, (z0 + z1) / 2, w).sub(base); cab.position.copy(w); glow.position.copy(w);
    },
  };
}
// The court's back wall (z = CZ1), which the flight turns past on its way home: three stairs up its height with a lit
// window at every half landing, someone on one of them, the stall's own painted plea, and washing strung across the
// corner from the anti side's galleries
function endWall(deck) {
  const P = deck.pen(new Run(0, 0, 0, 0), 0, 'endwall'), g = P.g, z = CZ1 - 0.03, frameC = '#3a3a44', glass = '#ffe2b4';
  for (const x of [-6.6, 4.4, 9.2]) {
    g.box(x - 0.75, 0, z - 0.02, x + 0.75, TOP - 0.5, z, '#30323e');
    for (let k = 0; k <= NS; k++) {
      const y0 = 4 * k + 2.0, y1 = y0 + 1.35, a = x - 0.42, b = x + 0.42, warm = k % 3 === 1 ? '#ffd49a' : glass;
      g.box(a - 0.07, y0 - 0.1, z - 0.06, b + 0.07, y1 + 0.07, z - 0.02, frameC);
      g.box(a, y0, z - 0.075, b, y1, z - 0.06, warm, { emit: 1.5 });
      // the stair behind: a handrail going up across the pane, and the next flight's underside
      g.tube([[a, y0 + 0.35, z - 0.08], [b, y0 + 1.05, z - 0.08]], 0.018, 4, '#2a2420', { emit: 0.15 });
      g.box(a, y0 + 1.12, z - 0.09, b, y0 + 1.2, z - 0.08, '#4a3e36', { emit: 0.2 });
      deck.glow([{ p: [x, y0 + 0.7, z - 0.4], color: warm, power: 0.06, size: 2.6 }]);
    }
  }
  // someone on the stair, going up with a bag, and a child two landings down
  for (const [x, y, h, c] of [[-6.6 + 0.12, 4 * 3 + 2.15, 1.05, '#2a2622'], [4.4 - 0.1, 4 * 1 + 2.25, 0.8, '#2a2622']]) {
    g.box(x - 0.11, y, z - 0.1, x + 0.11, y + h * 0.82, z - 0.085, c, { emit: 0.15 }).blob(x, y + h * 0.82 + 0.1, z - 0.09, [0.08, 0.1, 0.01], 0, c, { emit: 0.15 });
  }
  // the stall's plea, painted big between the stairs, with its own lamp
  deck.sign(['Bowls back to the stall,', 'please.'], { at: [-1.1, 12.4, CZ1 - 0.03], n: [0, -1], w: 8.2, h: 2.6, style: 'board', font: 'italic', ground: '#2a2e3e', ink: '#e7c27a' });
  deck.glow([{ p: [-1.1, 14.4, CZ1 - 0.6], color: '#ffd8a0', power: 0.6, size: 0.45 }, { p: [-1.1, 13.4, CZ1 - 0.6], color: '#ffc880', power: 0.07, size: 9 }]);
  // washing across the corner, from the anti side's gallery rails to hooks in the back wall
  const cloth = ['#e8e2d4', '#c9563c', '#3a6ea5', '#e8c040', '#7a9a6a', '#d8a0b0', '#f0ece0', '#5a4a7a'];
  for (const [y, n] of [[4 * 2 + 1.15, 6], [4 * 3 + 1.15, 7], [4 * 4 + 1.15, 5]]) {
    const A = [CX0 - 0.1, y, CZ1 - 3.2], B = [CX0 + 3.6, y + 0.1, CZ1 - 0.05], mid = [(A[0] + B[0]) / 2, y - 0.25, (A[2] + B[2]) / 2];
    g.tube([A, mid, B], 0.008, 3, '#d8d0c0', { emit: 0.3 });
    for (let i = 0; i < n; i++) {
      const s = (i + 0.7) / (n + 0.4), u = 1 - s, p = [u * u * A[0] + 2 * u * s * mid[0] + s * s * B[0], u * u * A[1] + 2 * u * s * mid[1] + s * s * B[1], u * u * A[2] + 2 * u * s * mid[2] + s * s * B[2]];
      const c = cloth[(i * 3 + Math.round(y)) % cloth.length], hgt = 0.35 + ((i * 7) % 4) * 0.12, wid = 0.22 + ((i * 5) % 3) * 0.08;
      g.at(p[0], p[1], p[2], Math.atan2(B[0] - A[0], B[2] - A[2]) + Math.PI / 2).box(-wid, -hgt, -0.006, wid, 0, 0.006, c, { emit: 0.45 }).pop();
    }
  }
  P.done();
}
// lamps on posts about the court's floor, turned down for the night
function courtLamps(deck) {
  deck.sign('One noodle.', { at: [1.5, 15.6, CZ0 + 0.03], n: [0, 1], w: 17, h: 4.4, style: 'board', font: 'italic', ground: '#262e46', ink: '#e7c27a' });
  deck.sign(['Fold Court', 'Gin in the halls only, after six'], { at: [1.5, 11.6, CZ0 + 0.03], n: [0, 1], w: 6.4, h: 1.1, style: 'board', font: 'serif', ground: '#262e46', ink: '#d9cbb0' });
  deck.glow([{ p: [1.5, 18.6, CZ0 + 0.6], color: '#ffd8a0', power: 0.7, size: 0.5 }, { p: [1.5, 17.5, CZ0 + 0.6], color: '#ffc880', power: 0.08, size: 12 }]);
  const at = [[-7, -14], [6, -14], [-7, 14], [6, 14]];
  for (const [x, z] of at) { deck.put('lampPost', { p: [x, 0, z], yaw: 0, scale: 1.25 }); deck.glow([{ p: [x, 2.93, z], color: '#ffcf90', power: 1.1, size: 0.7 }, { p: [x, 2.6, z], color: '#ffb860', power: 0.1, size: 5 }]); }
  deck.lattice({ origin: [-7, 2.9, -14], spacing: [13, 28], count: [2, 2], color: '#ffc888', power: 1.5, reach: 4.6, drop: 4.2, above: 0.3 });
}

// The gallery's posts stand along its rail every 5.9 m (atrium() puts them there): a stop of the flight is moved along,
// a little either way, until no post stands between the camera and the window it is looking into
function clearOfPosts(i, k, z0, x) {
  if (k >= NS) return z0;
  const nn = Math.max(1, Math.round((CZ1 - CZ0 - 0.8) / 6)), posts = Array.from({ length: nn + 1 }, (_, j) => -lerp(CZ0 + 0.4, CZ1 - 0.4, j / nn));
  const w = windowZ(i), xp = CX1 + 0.18;
  for (let n = 0; n <= 14; n++) {
    const z = z0 + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 0.12;
    if (!posts.some((zp) => { const q = z + (zp - z) * (WX - x) / (xp - x); return q > w[0] - 0.25 && q < w[1] + 0.25; })) return z;
  }
  return z0;
}
// the window of bay i (0..11) of the wall of sixty, as a span of z
function windowZ(i) {
  const u0 = -(CZ0 + (i + 1) * BAY), u1 = u0 + BAY, w = i % 2 ? [u1 - WIN[1], u1 - WIN[0]] : [u0 + WIN[0], u0 + WIN[1]];
  return [-w[1], -w[0]];
}
const flick = (t) => { const k = Math.floor(t / 1.7), h = Math.abs(Math.sin(k * 91.7) * 43758.5) % 1; return 0.5 + 0.5 * h + 0.07 * Math.sin(t * 23) + 0.05 * Math.sin(t * 9.1); };

// ---------------------------------------------------------------- the world
export const dulseWindows = {
  id: 'dulse-windows',
  title: 'Sixty windows at supper', drum: 'Dulse', row: 'Kelp Row', kind: 'a hall drum', light: 36.9,
  line: "Abelone's flat looks across the court at sixty windows, and at supper nobody draws a curtain. I counted four tables of noodles. The rest was dumplings, a man eating toast standing up, and a row about a trombone.",
  tone: '#ffb45a', source: 'wander-year.md (Day 185, Dulse); 15-canon.js (Dulse); ashgrove.md (The flat)',
  sound: { root: 50, scale: 'dorian', pad: 0.42, air: 0.14, hum: 0.2, crowd: 0.5, bells: 0.04, bright: 0.42 },

  *build(ctx) {
    const frame = makeFrame(40 * DEG, 1800, R90);
    const rng = makeRng('dulse-windows');
    // at Abelone's table, over the bowls; out of her window and back over the court until the wall of sixty is whole;
    // down across the court and in over the first gallery's rail, close along two windows; out and up the face of the
    // wall a room at a time, leaning in at the noodles and the pie next door and at the board game; out across the court
    // to see three storeys at once; past the party's open door; up to the top, where a spoon goes over a rail, and down
    // with it to the bed; across the court and in at Abelone's window
    const E = (k) => 4 * k + 1.9, X = 10.9, XL = 12.55;
    const wc = (i) => 4 * i - 22 + (i % 2 ? 0.6 : -0.6);
    // a stop outside a window (on the court side of the rail), and one leaning in over the walkway until the frame is the room
    const stop = (t, i, k, b = 0, fov = 47) => { const z = clearOfPosts(i, k, wc(i) - 1.04 + b, X); return { t, p: [X, E(k), z], look: [X + 5.6, E(k) - 0.3, z + 1.8], fov }; };
    const lean = (t, i, k, b = 0) => ({ t, p: [XL, E(k) - 0.1, wc(i) - 0.35 + b], look: [XL + 5, E(k) - 0.55, wc(i) + 0.2 + b], fov: 52 });
    const sp = new Vector3(), at = (t) => dropAt(SPOON.x, Y_LET, SPOON.z, SPOON.t0, t, sp).toArray();
    const T0 = SPOON.t0;
    const path = makePath([
      { t: 0, p: [-16.0, 13.42, zWinA], look: [-9.2, 10.3, zWinA] },
      { t: 2.8, p: [-15.15, 13.45, zWinA], look: [-8.2, 13.9, zWinA - 0.3] },
      { t: 5.6, p: [-13.6, 13.7, zWinA - 0.1], look: [-6.5, 14.4, zWinA - 2.6] },
      { t: 9.0, p: [-10.4, 14.2, 3.0], look: [-2.4, 13.6, 0.0], fov: 62 },
      { t: 12.4, p: [-3.0, 10.6, -7.5], look: [5.0, 8.4, -13.0], fov: 60 },
      { t: 15.2, p: [6.6, 6.6, -18.0], look: [13.6, 5.6, -20.6], fov: 54 },
      { t: 17.0, p: [11.4, 5.85, -20.4], look: [17.4, 5.4, -19.2], fov: 52 },
      lean(18.7, 1, 1, -0.15), lean(19.5, 1, 1, 0.15), lean(21.2, 2, 1, -0.15), lean(22.0, 2, 1, 0.15),
      { t: 23.6, p: [9.9, 8.4, -12.4], look: [16.0, 9.4, -10.6], fov: 50 },
      stop(25.2, 3, 2), stop(27.4, 4, 2),
      lean(29.7, 5, 2, -0.15), lean(30.5, 5, 2, 0.15), lean(32.2, 6, 2, -0.15), lean(33.0, 6, 2, 0.15),
      { t: 33.9, p: [11.1, 11.5, 1.9], look: [16.0, 12.1, 2.9], fov: 50 },
      { t: 34.9, p: [12.6, E(3) - 0.15, 2.25], look: [14.2, E(3) - 0.75, 3.0], fov: 50 },
      { t: 35.7, p: [12.6, E(3) - 0.15, 2.75], look: [14.2, E(3) - 0.75, 3.25], fov: 50 },
      lean(37.1, 7, 3, -0.1), lean(38.7, 8, 3, -0.25), lean(39.5, 8, 3, 0.05),
      { t: 41.8, p: [1.6, 14.4, 11.4], look: [14.0, 13.8, 11.1], fov: 58 },
      stop(44.4, 8, 4),
      { t: 46.0, p: [12.45, E(4) - 0.1, 11.6], look: [16.2, E(4) - 0.6, 12.5], fov: 52 },
      { t: 47.2, p: [12.55, E(4) - 0.1, 13.0], look: [16.2, E(4) - 0.6, 12.8], fov: 52 },
      { t: 47.9, p: [8.3, 17.9, 13.6], look: [16.0, 17.0, 14.4], fov: 54 },
      { t: 48.6, p: [7.7, 19.6, 13.9], look: [16.0, 18.3, 14.8], fov: 54 },
      stop(49.7, 9, 5),
      { t: 51.2, p: [9.4, 21.9, 17.0], look: [12.8, 21.0, SPOON.z], fov: 50 },
      { t: T0, p: [9.1, 21.75, 17.5], look: [SPOON.x + 0.3, 20.9, SPOON.z], fov: 50 },
      ...[0.6, 1.0, 1.4, 1.75, 2.0].map((d, j) => { const s = at(T0 + d); return { t: T0 + d, p: [8.95 - 0.12 * j, s[1] + 1.4 + 0.35 * j, 17.7 + 0.05 * j], look: s, fov: 52 }; }),
      { t: T0 + 2.45, p: [8.1, 3.9, 18.1], look: [BED[0] + 0.75, 0.9, SPOON.z - 0.1], fov: 54 },
      { t: T0 + 3.3, p: [7.7, 2.95, 18.0], look: [BED[0] + 0.6, 1.0, SPOON.z + 0.5], fov: 54 },
      { t: T0 + 4.8, p: [6.8, 3.9, 18.8], look: [8.4, 4.6, 24.6], fov: 56 },
      { t: T0 + 6.3, p: [3.4, 6.8, 18.6], look: [-1.8, 9.8, 23.2], fov: 58 },
      { t: T0 + 8.1, p: [-3.6, 11.0, 15.2], look: [-11.4, 13.8, 13.0], fov: 56 },
      { t: T0 + 9.7, p: [-8.8, 14.4, 12.2], look: [-14.6, 14.1, 10.5], fov: 52 },
      { t: T0 + 11.8, p: [-15.0, 13.62, zWinA] },
    ], { frame, entryRadius: 0.3, exitRadius: 0.9, entryDir: [1, -0.42, 0], exitDir: [-1, 0, 0] });
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'dulse-windows', palette: DULSE, clock: 'flight', detail: 44,
      light: { level: 1, lamp: '#ffd8a0', ambUp: '#1c2440', ambDown: '#161c30', ambPower: 0.55, haze: '#0a0f20', hazeDensity: 0.006 },
      floor: { shine: 0.45, wear: 0.6 },
    });
    yield 'dulse windows: path';

    // the households, and the court with its galleries
    const homes = households(), moving = { steam: [], slides: [], screens: [] }, spinF = {};
    for (let k = 1; k <= NS; k++) spinF[k] = Array.from({ length: NB }, (_, i) => sixtyFront(deck, k, i, homes.get(k + ',' + i), moving));
    yield* atrium(deck, {
      x0: CX0, x1: CX1, z0: CZ0, z1: CZ1, y: 0, storeys: NS + 1, step: 0, depth: GAL,
      sides: {
        front: { wall: NS + 1, color: '#4e586c' }, back: { wall: NS + 1, color: '#4e586c' },
        spin: { fronts: spinF, ground: { mix: { flat: 2, home: 1 }, lit: 0.85, awnings: 0.2, blades: 0 } },
        anti: { fronts: { [AB.k]: antiFronts(deck, moving) }, fill: { mix: { flat: 1 }, bay: [3.6, 4.4], lit: 0.88 }, ground: { mix: { flat: 2, home: 1 }, lit: 0.8, awnings: 0.2, blades: 0 } },
      },
      light: { power: 0.36, color: '#56689e', terraces: 0.45, terraceColor: '#4a5a92', walks: 0.22, gloss: 0.12, soft: 2 },
      ceiling: { panel: 4, emit: 0.42, color: '#5a6ea8' }, floor: { color: '#6c707a', shine: 0.4, bands: 6, bandWidth: 0.6 },
      planting: 0.55, folk: { rail: 2.2, stroll: 1.2, floor: 0.5 },
      keep: (x, z) => !(x > BED[0] - 0.9 && x < BED[1] + 0.9) && Math.hypot(x + 3.5, z - 4.5) > 2.8 && !(x < LIFT.x1 + 0.8 && z < LIFT.z1 + 0.8),
    });
    yield 'dulse windows: court';

    // keep the windows of the sixty clear of the troughs' plants (people do), and the flight clear of everything
    const wins = Array.from({ length: NB }, (_, i) => windowZ(i));
    for (const kind of ['bush', 'trail', 'flower']) {
      const a = deck.items.get(kind); if (!a) continue;
      deck.items.set(kind, a.filter((it) => {
        const [x, y, z] = it.p;
        if (x > CX1 - 0.2 && x < WX && y > 3) {
          if (kind === 'trail' || wins.some((w) => z > w[0] - 0.3 && z < w[1] + 0.3)) return false;
          if (kind === 'bush') it.scale = [it.scale[0], Math.min(it.scale[1], 0.5), it.scale[2]];
        }
        return deck.clear(x, y + 0.7, z, 1.3);
      }));
    }
    foundLine(deck, rng);
    const nFinds = troughFinds(deck);
    const stall = courtFloor(deck, rng);
    courtLamps(deck);
    endWall(deck);
    const lift = liftShaft(deck, frame);
    yield 'dulse windows: floor';
    // walkers: along the galleries, and across the court's floor
    for (let k = 1; k <= NS; k++) {
      // on the sixty's side, only along the stretches where the flight does not lean in over the walkway
      const lane = { 1: [0, 22], 2: [6, 22], 3: [-22, -2], 4: [-22, 7], 5: [-22, 22] }[k];
      deck.walkersAlong({ from: [WX - 0.82, 4 * k, lane[0]], to: [WX - 0.82, 4 * k, lane[1]], n: 1, speed: 1.05, start: rng.f(0, 46), child: k % 2 ? 0.5 : 0, rng });
      deck.walkersAlong({ from: [AX + 0.8, 4 * k, CZ1 - 1], to: [AX + 0.8, 4 * k, CZ0 + 1], n: 2, speed: 1.15, start: rng.f(0, 46), rng });
    }
    deck.walkersAlong({ from: [-8, 0, CZ0 + 1], to: [-8, 0, CZ1 - 1], n: 3, speed: 1.2, spread: 1.5, start: 10, rng });
    deck.walkersAlong({ from: [5, 0, CZ1 - 1], to: [5, 0, CZ0 + 1], n: 3, speed: 1.1, spread: 1.5, start: 20, child: 0.4, rng });
    // the two who shake their cloths over the top rail, and what comes out of them
    // a cloth shaken over the top rail early on, and the spoon the flight goes down with
    deck.people([{ p: [CX1 + 0.95, 4 * NS, -5.8], yaw: -Math.PI / 2, color: '#c9563c' }]);
    deck.put('sheet', { p: [CX1 + 0.05, 4 * NS + 0.92, -5.8], yaw: Math.PI / 2, scale: [0.8, 0.8, 1], color: '#e8e0d0' });
    const drops = [dropper(deck, frame, CX1 - 0.18, Y_LET, -6, 13.0, homes, 1.2), dropper(deck, frame, SPOON.x, Y_LET, SPOON.z, SPOON.t0, homes)];
    fumbler(deck, SPOON.x, SPOON.z);
    const look1 = looker(deck, frame, CX1 + 0.75, 4, SPOON.z - 0.9, SPOON.t0 + 1.0);
    drops.push(look1);
    bedLine(deck, rng, SPOON.z);

    // light: every front room of the sixty a lamp; Abelone's row; the screen and the grow lamp, each a colour of its own
    deck.lattice({ origin: [WX + 2.2, 4 + 1.3, CZ0 + 2], spacing: [4, 4], count: [1, NB], storeys: NS, rise: 4, color: '#ffe0bc', power: 0.3, reach: 1.3, drop: 1.4, above: 0.5 });
    deck.lattice({ origin: [WX - 0.9, 4 + 1.4, CZ0 + 2], spacing: [4, 4], count: [1, NB], storeys: NS, rise: 4, color: '#ffd8ac', power: 0.3, reach: 1.6, drop: 1.5, above: 0.4 });
    deck.lattice({ origin: [AX - 2.2, 4 * AB.k + 2.45, AB.z0 - 2], spacing: [4, 4], count: [1, 3], color: '#ffd6a8', power: 0.6, reach: 2.4, drop: 3.0, above: 0.3 });
    const scrL = { origin: moving.sleep, spacing: [1, 1], count: [1, 1], color: '#7aa8ff', power: 0.9, reach: 1.6, drop: 1.6, above: 1.4 }, scrI = deck.lattice(scrL);
    deck.lattice({ origin: moving.grow, spacing: [1, 1], count: [1, 1], color: '#ff54cc', power: 1.4, reach: 0.9, drop: 2.4, above: 0.3 });
    yield 'dulse windows: lamps';

    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group);
    // steam: the sixty's kitchen, Abelone's neighbour, and the stall's pot in the middle of the court
    for (let i = 0; i < 26; i++) moving.steam.push({ p: [stall.x + rng.f(-0.25, 0.25), 1.46, stall.z + rng.f(-0.25, 0.25)], out: [0, 0], reach: 0, top: 30, w: 0.42, size: 0.42, grow: 2.6, power: 0.075, life: 12, phase: i / 26, col: '#ffe4c8' });
    const steam = steamMesh(frame, moving.steam);
    scene.add(steam);
    for (const d of drops) for (const m of d.meshes) scene.add(m);
    for (const m of lift.meshes) scene.add(m);
    // the trombone's slide, in and out
    const slides = moving.slides.map((s) => { const m = s.geo.mesh(deck.prop, frame); m.frustumCulled = false; scene.add(m); return { m, s, base: frame.point(s.p[0], s.p[1], s.p[2]) }; });
    // the screens
    const sg = new Geo({ maxSeg: 8 });
    for (const q of moving.screens) sg.quad(q[0], q[1], q[2], q[3], '#9cc0ff', 1.6);
    const scrMat = litMaterial(deck.rig, { bend: frame, side: 'double' }), screens = sg.mesh(scrMat, frame);
    const scrGlow = glowPoints(moving.screens.map((q) => ({ p: [(q[0][0] + q[2][0]) / 2 - 0.15, (q[0][1] + q[2][1]) / 2, (q[0][2] + q[2][2]) / 2], color: '#86b0ff', power: 0.8, size: 1.3 })), { bend: frame });
    scene.add(screens, scrGlow);
    const OPEN_FOR = 9.5, tShow = path.tCross - OPEN_FOR;
    let gate = null;
    const w = new Vector3();
    console.info('[dulse windows] households', homes.size, 'steam', moving.steam.length, 'finds', nFinds, 'drop', T_FALL.toFixed(2) + ' s', DRIFT.toFixed(2) + ' m');

    return {
      scene, path, deck, near: 0.08, far: 400,
      look: { exposure: 1.32, bloom: 0.34, threshold: 0.85, saturation: 1.08, vignette: 0.45, contrast: 1.05 },
      portal: { shape: 'rect', width: 1.9, height: 1.3, rim: false, mist: '#dfe8d0', openFor: OPEN_FOR },
      onPortal(mesh) { gate = mesh; mesh.visible = false; },
      update(t) {
        deck.tick(t);
        steam.material.uniforms.uT.value = t;
        for (const d of drops) d.at(t);
        lift.at(t);
        for (const q of slides) {
          const off = 0.32 + 0.26 * Math.sin(t * 2.1) + 0.1 * Math.sin(t * 5.3 + 1.2), p = q.s.p, d = q.s.dir;
          frame.point(p[0] + d[0] * off, p[1], p[2] + d[1] * off, w).sub(q.base); q.m.position.copy(w);
        }
        const f = flick(t);
        scrMat.uniforms.uEmit.value = f; scrGlow.material.uniforms.uPower.value = f;
        if (scrI >= 0) deck.rig.setLattice(scrI, { ...scrL, power: scrL.power * f * deck.level });
        if (gate) gate.visible = t > tShow;
      },
    };
  },
};
