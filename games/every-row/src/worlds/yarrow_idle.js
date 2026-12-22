// Yarrow, Herb Row: the Idle Court, a court cut through decks 180 to 185, on a long afternoon.
//
// Yarrow is a maker drum: craft schools, "Make it twice." (games/three-nights/src/15-canon.js, the Yarrow entry), a
// court hung with first tries (yarrow_firsts.js). This is the one court in it where making anything is rude. Two
// hundred hammocks are slung on lines across six storeys, at every height, and the people in them are doing nothing,
// each in their own way: asleep, reading, a hat over the face, curled up, sitting up with tea, two to a hammock head to
// toe, a child asleep on somebody, a leg over the side. At the door a warden keeps a shelf of what was handed in, each
// piece with its tag (somebody's knitting from Chervil among them), and the rules: NO MAKING. NO MENDING. NO
// IMPROVING. WHITTLING COUNTS. Not everyone agrees with the rules, or with each other, and the walls say so. The
// court's lamps are kept at late afternoon all day: rose overhead, lavender in the shade of the terraces, gold on the
// spinward wall.
//
// The flight: from the warden's room, looking through its wide door at the hammocks slung along the walk outside; past
// the shelf and the desk; out under the walk hammocks and low over the net to the Lazy Clock, looking up into the web;
// up among the hammocks, and along between two lines past four people close to, each idle in their own way: a hat
// over the face, two sat up at either end of one hammock arguing in whispers, an empty one with a card pinned to it,
// and below, a child kneeling who cannot keep still and has the whole line bouncing; then up beside a woman knitting
// under a blanket, with the warden in a high chair on the terrace beyond looking straight at her; out over the top of
// the web, where a book slips out of a hand below and drops toward the net; and across to the round door on the top
// terrace, the way back to work.
//
// The sums. y = 0 is the court's floor on deck 180, 2,284 m from the axis. The drum turns at w = 0.0572 rad/s, so the
// floor goes round at V = w r = 130.6 m/s and weighs g = w^2 r = 7.47 m/s^2 (0.76 g). The ceiling is six decks up.
//   - The Lazy Clock is a lamp on a 20 m cord from the ceiling (hook 23.6 m up, the lamp 3.6 m up, so the lamp is
//     R = 2,280.4 m from the axis). Write the lamp's place on the drum against the cord and keep the turning to second
//     order: a small swing along the axis has rate^2 = w^2 R / L, and one round the drum rate^2 = w^2 (R / L - 1)
//     (round the drum the cord leans with the turning and the pull out is a little less). Here they are 0.61078 and
//     0.60809 rad/s: 10.29 s and 10.33 s a swing. The Coriolis push on the round-the-drum swing lies along the cord;
//     the push on the rise and fall of the lamp (it rises A^2 / 2L, 4 cm) draws a figure of eight 3 mm wide: nothing.
//     So two pendulums share one lamp, a part in 2R / L = 228 apart. Let go from rest on a diagonal it swings a line,
//     opens into an oval, a circle, an oval the other way, the other diagonal, and back: once in 2 pi / 0.002688 =
//     2,337 s, 38.9 minutes (the spec's 2 pi / (0.0286 sqrt(L / R)) gives 39.1). From a line to the widest oval is a
//     quarter of that, 9.7 minutes. The clock was let go on the diagonal at ten past three; the flight is at sixteen
//     minutes past, so the oval is half open (the phases 0.97 rad apart) and opens by 9 degrees more in the minute the
//     flight lasts: drawn exactly, from those two rates. The slate at its foot keeps the times.
//   - The hammocks. Each hangs on two short cords from a line, its weight about a metre below the line, so it swings
//     about the line as a pendulum of L = 0.85 to 1.15 m: 2.1 to 2.5 s a swing, a few degrees, each out of step with
//     the next. A hammock on a line along the axis swings round the drum, rate^2 = g / L - w^2; one on a line round the
//     drum swings along the axis, rate^2 = g / L. That is a part in 4,500: drawn, and invisible.
//   - A book slips out of a top hammock 18.3 m up and falls 17.4 m into the net. At 7.42 to 7.47 m/s^2 that takes
//     2.16 s; all the way down the floor is getting ahead of it, and it lands w g t^3 / 3 = 1.43 m antispinward of
//     plumb (by the exact sum, R (tan f - f) with cos f = (R - h) / R, the same to a centimetre). So the net is hung
//     1.43 m anti of the hammocks: it runs out past the last hammock on the anti side, and on the spinward side it
//     stops short, leaving a strip of bare floor where nothing has ever landed. The book's fall is drawn from that sum.
//     (The spec gave 20 m and 1.7 m. The lines stop at the fourth terrace so that there is room above the web to look
//     down on it, and the top hammocks are 18.3 m up: the sum is done again for that height.)
//
// Invented here (the docs give Yarrow its craft schools, its motto and its quarter; nothing about any court like this):
//   - the Idle Court itself, its deck, its size (44 by 34 m on the floor, terraces stepping back 1.5 m a storey), the
//     rule against making, the warden and the shelf of things handed in, every tag, sign, slate and notice and all
//     their wording, the vote that keeps the lamps at late afternoon
//   - the hammocks: two hundred of them, on lines tied to posts at the first four terraces, eight layers crossing,
//     the net under them and the strip it leaves bare, the clear well round the Lazy Clock, the clock, its dial and
//     slate, the round door on the top terrace and the name over it
//   - the occupants of the hammocks and the people on the terraces and in the warden's room (none of them is a person
//     from the docs), the visitor from Chervil whose knitting is on the shelf (Marit Vell is from Chervil: the card
//     is hers), the hammock numbers, the questions on the slate
//   - the hammocks slung along the walk outside the warden's door; the cups on brackets at the posts, the tea trolleys
//     with their urns and the people carrying trays; the hat over the face, the whispered argument, the bouncing
//     child, the empty hammock and its card, the knitter and the warden's high chair on the terrace across from her
//   - the line the child bounces is drawn in its first mode, 0.07 m at 6.9 rad/s, both ends tied: a guess at a child,
//     not a sum
import {
  Scene, Mesh, BufferGeometry, InstancedBufferGeometry, InstancedBufferAttribute, Float32BufferAttribute, ShaderMaterial,
  DoubleSide, Vector3, Matrix4, Sphere,
} from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DRUM, DEG } from '../kit/drum.js';
import { makeDeck, finish, atrium, hall, PALETTES } from '../kit/deck.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, glowPoints } from '../kit/mats.js';
import { Geo, rgb, shade, mixc } from '../kit/geo.js';
import { makeFolkKit, FOLK_SKIN, FOLK_HAIR, FOLK_LEGS } from '../kit/human.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';

// ---------------------------------------------------------------- the place (flat: x spinward, y up, z aft)
const W = DRUM.OMEGA, DECK = 180, RF = deckRadius(DECK);          // 2,284 m
const GF = W * W * RF;                                             // 7.47 m/s2 on the floor
const gAt = (y) => W * W * (RF - y);
const CX0 = -22, CX1 = 22, CZ0 = -17, CZ1 = 17, STOREYS = 6, TOP = 24, STEP = 1.5, DEPTH = 5;
const railOff = (k) => STEP * k;                                   // a terrace's rail, behind the floor's edge
// the lines: z-lines (along the axis) at four heights, x-lines (round the drum) at four more, crossing
const ZLINES = [-20, -13.5, -7, -0.75, 7.25, 13.5, 20];            // x of each line along the axis
const XLINES = [-13.5, -7.25, 0.75, 7, 13.5];                      // z of each line round the drum
const ZLAYERS = [1, 2, 3, 4].map((k) => ({ k, y: 4 * k + 1.6, axis: 'z' }));
const XLAYERS = [1, 2, 3, 4].map((k) => ({ k, y: 4 * k + 3.6, axis: 'x' }));
// the Lazy Clock: in the clear well between two lines each way
const CLK = { x: 3.25, z: -3.25, hook: 23.6, bob: 3.6, L: 20, A: 1.2 };
const RB = RF - CLK.bob;
const WZ = W * Math.sqrt(RB / CLK.L), WX = W * Math.sqrt(RB / CLK.L - 1);       // along the axis; round the drum
const CLK_T0 = 6 * 60;                                             // seconds since it was let go, as the flight begins
// the net: as low as a bench, hung anti of the hammocks by what a book from the top drifts
const HAM_X0 = -20.6, HAM_X1 = 21.4;                               // no hammock beyond these (x)
const BOOK_Y = 18.3, NET_MID = 0.95;
const BOOK_T = Math.sqrt(2 * (BOOK_Y - NET_MID) / (W * W * (RF - (BOOK_Y + NET_MID) / 2)));
const DRIFT = W * gAt(BOOK_Y / 2) * BOOK_T ** 3 / 3;               // 1.43 m
const NET = { x0: HAM_X0 - DRIFT - 0.1, x1: HAM_X1 - DRIFT + 0.6, z0: CZ0 + 0.15, z1: CZ1 - 0.15, edge: 1.35, sag: 0.55, hole: 2.4 };
NET.x0 = Math.max(NET.x0, CX0 + 0.15);
const netY = (x, z) => { const u = (2 * x - NET.x0 - NET.x1) / (NET.x1 - NET.x0), v = (2 * z - NET.z0 - NET.z1) / (NET.z1 - NET.z0); return NET.edge - NET.sag * (1 - u * u) * (1 - v * v); };

// ---------------------------------------------------------------- paint: faded rose, lavender shade, old linen
const IDLE = {
  ...PALETTES.warm,
  walls: ['#e8d8cc', '#e4d0c8', '#dccbd2', '#e6dac8', '#dcc6c4', '#e8d6d0'],
  dado: ['#b89aa0', '#a8929e', '#bfa494', '#9f8c9a'],
  trim: ['#6a5468', '#5e4a58', '#74606c', '#584c60'],
  doors: ['#9a6a78', '#7a6a92', '#b08a6a', '#6a7a8e', '#a8787a', '#8a7aa0', '#c09a7a', '#6e5e78'],
  awnings: [['#b0707a', '#efe3d6'], ['#8a7aa0', '#efe3d6'], ['#c09068', '#f2e6d6'], ['#7a8aa0', '#ece2d6'], ['#a0807a', '#efe6da']],
  signs: [['#4a3a48', '#f0dcd0'], ['#6a4a52', '#f6e6da'], ['#3a3a52', '#ecdcd8'], ['#efe2d6', '#4a3442'], ['#5a4458', '#f0d0a8'], ['#efe0d8', '#7a3a4a']],
  floor: '#b8a2a0', strip: '#8a7678', court: '#cdb4ae', ceiling: '#b89c9a', rib: '#e0ccc4',
  rooms: ['#d8b0a0', '#c0a8c0', '#d8c0a0', '#b0a8c0', '#e0c0b0', '#c8b0b8', '#d8c8a8'],
  metal: '#7a6e74', brass: '#c09a6a', glass: '#dccbe0',
  leaf: ['#8f9f7a', '#7f9472', '#9aa882', '#a3ab8a', '#74886e', '#8a9a78'],
  bloom: ['#f2dcd6', '#e8b8c0', '#d8b0d8', '#f0d8b0', '#c8b0e0'],
  tub: ['#b07a6a', '#c8b8a8', '#9a8a90', '#b88a78'],
  lamp: '#ffcfa8', window: ['#ffc8a0', '#ffd6b0', '#ffb898', '#f8c8a8'], shop: '#ffd0a8', goods: 0.6,
};
const CLOTHS = ['#ebe1d1', '#e6dccb', '#d9b2ad', '#c3b3d0', '#d8c49a', '#b7c1a6', '#c8a6b8', '#e6cfc0', '#a9b4c4', '#e9dccb', '#d6a6a0'];
const ACCENT = ['#9a5a62', '#6a5a8a', '#b07a4a', '#5a6a82', '#7a8a62', '#8a4a5a'];
const TOPS = ['#c98a8a', '#9a8ab8', '#e0d2c0', '#8fa08a', '#c8a070', '#6f7f9a', '#b07888', '#d8c8b8', '#7a6a8a', '#a8584e', '#e6b8a0', '#5a6a6a', '#c0b0d0', '#f0e6da'];

// ---------------------------------------------------------------- people lying down (posed from kit/human.js's cast)
const KIT = makeFolkKit(), J = KIT.J, PT = KIT.PART;
const AX = [1, 0, 0], AZ = [0, 0, 1];
const v3add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], v3sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const v3cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function rotv(v, ax, a) {
  const c = Math.cos(a), s = Math.sin(a), d = ax[0] * v[0] + ax[1] * v[1] + ax[2] * v[2], cr = v3cross(ax, v);
  return [v[0] * c + cr[0] * s + ax[0] * d * (1 - c), v[1] * c + cr[1] * s + ax[1] * d * (1 - c), v[2] * c + cr[2] * s + ax[2] * d * (1 - c)];
}
const about = (p, piv, ax, a) => v3add(piv, rotv(v3sub(p, piv), ax, a));
// a pose: { leg: { hip: [[axis, angle], ...], knee }, legR (else the mirror of leg), arm: { sh: [...], el }, armR }.
// Angles about x as kit/human.js's SIT has them (thigh and arm forward are negative, the knee folds positive); angles
// about other axes are given for the left side and mirrored for the right
function posePoint(p, rig, k, P) {
  const [ch, wu, wl] = rig;
  const side = (list, sd, own) => list.map(([ax, a]) => [ax, ax === AX || own ? a : a * sd]);
  if (ch === 1 || ch === 2) {
    const sd = ch === 1 ? 1 : -1, own = sd < 0 && !!P.legR, L = own ? P.legR : P.leg;
    p = about(p, [J.knee[0] * k * sd, J.knee[1] * k, J.knee[2] * k], AX, L.knee * wl);
    for (const [ax, a] of side(L.hip, sd, own)) p = about(p, [J.hip[0] * k * sd, J.hip[1] * k, J.hip[2] * k], ax, a * wu);
  } else if (ch === 3 || ch === 4) {
    const sd = ch === 3 ? 1 : -1, own = sd < 0 && !!P.armR, A = own ? P.armR : P.arm;
    p = about(p, [J.elbow[0] * k * sd, J.elbow[1] * k, J.elbow[2] * k], AX, A.el * wl);
    for (const [ax, a] of side(A.sh, sd, own)) p = about(p, [J.shoulder[0] * k * sd, J.shoulder[1] * k, J.shoulder[2] * k], ax, a * wu);
  } else if (ch === 5 && P.nod) p = about(p, [0, J.neck[1] * k, J.neck[2] * k], AX, P.nod * wu);
  return p;
}
const POSES = {
  sleep: { leg: { hip: [[AX, -0.2]], knee: 0.28 }, arm: { sh: [[AX, -0.42], [AZ, 0.18]], el: -0.55 } },
  hat: { leg: { hip: [[AX, -0.12], [AZ, -0.07]], knee: 0.12 }, arm: { sh: [[AX, -0.62], [AZ, -0.3]], el: -1.95 } },
  read: { leg: { hip: [[AX, -0.95]], knee: 1.65 }, legR: { hip: [[AX, -0.15]], knee: 0.22 }, arm: { sh: [[AX, -1.45], [AZ, -0.1]], el: -1.2 }, nod: 0.35 },
  side: { leg: { hip: [[AX, -1.15]], knee: 1.45 }, arm: { sh: [[AX, -1.05]], el: -1.75 }, nod: 0.25 },
  dangle: { leg: { hip: [[AX, -0.35], [AZ, 0.95]], knee: 1.25 }, legR: { hip: [[AX, -0.2]], knee: 0.2 }, arm: { sh: [[AX, -0.5], [AZ, 0.2]], el: -1.6 }, armR: { sh: [[AX, 0.1], [AZ, -0.95]], el: -0.2 } },
  hold: { leg: { hip: [[AX, -0.25]], knee: 0.35 }, arm: { sh: [[AX, -0.95], [AZ, -0.42]], el: -1.55 } },
  curl: { leg: { hip: [[AX, -1.4]], knee: 1.9 }, arm: { sh: [[AX, -0.7], [AZ, 0.2]], el: -1.2 }, nod: 0.3 },
  armOut: { leg: { hip: [[AX, -0.2]], knee: 0.28 }, arm: { sh: [[AX, -0.42], [AZ, 0.18]], el: -0.55 }, armR: { sh: [[AZ, -1.45]], el: 1.35 } },      // the right arm out over the side, hanging
};
// the cast to choose from: no skirts (a hem does not lie down well)
const CASTS = ['a1', 'a2', 'b1', 'b2'];
// part codes, carried in the alpha of a vertex's colour: what each takes its colour from
const CODE = { cloth: 1.0, top: 0.8, legs: 0.6, skin: 0.4, hair: 0.2 };
const FIXED = { [PT.shoes]: '#3a302c', [PT.eye]: '#1b1513', [PT.fixed]: '#6a5a55' };
const figCache = new Map();
function figureTris(cast, lod, pose) {
  const key = cast + lod + pose;
  if (figCache.has(key)) return figCache.get(key);
  const mesh = KIT.build({ ...KIT.CAST[cast], lod });
  let out;
  if (pose === 'chair') out = KIT.sitting(mesh, 'chair');
  else { const P = POSES[pose]; out = { ...mesh, tris: mesh.tris.map((t) => ({ part: t.part, v: t.v.map((q) => ({ ...q, p: posePoint(q.p, q.rig, mesh.k, P) })) })) }; }
  figCache.set(key, out);
  return out;
}
// where a joint of a posed figure lies (for putting a book in its hands)
const jointAt = (cast, pose, joint, sd, rig) => { const k = KIT.BODIES[KIT.CAST[cast].body].k, j = J[joint]; return posePoint([j[0] * k * sd, j[1] * k, j[2] * k], rig, k, POSES[pose]); };

// ---------------------------------------------------------------- a hammock and who is in it, as one model
// Modelled at the origin on the line it hangs from: x along the line, y up, z across. From each tie on the line a cord
// drops to a ring; from the ring a fan of cords (the clew) spreads to the end of the cloth. The cloth keeps near its
// full width for most of its length and gathers toward the ends, sags SAG along, cups CUP across, and bulges under
// whoever is in it, so from below it is a sling with somebody's weight in it and their shadow through it.
const TIE = 1.8, RING = [1.5, -0.4], CL = 1.06, YEND = -0.66, SAG = 0.4, CUP = 0.17, HW = 0.6, WEND = 0.2;
const halfW = (u) => HW * (WEND / HW + (1 - WEND / HW) * Math.pow(Math.max(0, 1 - u * u), 0.45));
let BULGE = [];                                   // [{ x, z, lx, lz, d }]: where the weight is, while one model is built
const clothY = (x, z) => {
  const u = clamp(x / CL, -1, 1), w = halfW(u), v = clamp(z / w, -1, 1);
  let y = YEND - SAG * (1 - u * u) - CUP * (1 - v * v) * Math.sqrt(Math.max(0, 1 - u * u));
  for (const b of BULGE) y -= b.d * Math.exp(-(((x - b.x) / b.lx) ** 2) - (((z - (b.z || 0)) / b.lz) ** 2));
  return y;
};
const shadowAt = (x, z) => { let s = 1; for (const b of BULGE) s -= 0.46 * Math.exp(-(((x - b.x) / (b.lx * 1.15)) ** 2) - (((z - (b.z || 0)) / (b.lz * 1.05)) ** 2)); return Math.max(0.5, s); };
const clothAt = (u, v) => { const x = u * CL, z = v * halfW(u); return [x, clothY(x, z), z]; };
const clothFloor = (x) => clothY(x, 0);
const inCloth = (x, z) => Math.abs(x) < CL * 0.97 && Math.abs(z) < halfW(x / CL) * 0.95;
// write a triangle straight into a Geo's arrays: colour [r, g, b] 0..1 (or one per corner), code (alpha), emit per corner
function rawTri(g, a, b, c, col, code, ea = 0, eb = ea, ec = ea, na, nb, nc) {
  const N = na ? null : (() => { const n = v3cross(v3sub(b, a), v3sub(c, a)), l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; })();
  g.pos.push(...a, ...b, ...c);
  g.nrm.push(...(na || N), ...(nb || N), ...(nc || N));
  const cs = Array.isArray(col[0]) ? col : [col, col, col], w = code * 255;
  for (const q of cs) g.col.push(Math.min(255, q[0] * 255), Math.min(255, q[1] * 255), Math.min(255, q[2] * 255), w);
  g.emit.push(ea, eb, ec);
}
// lay a posed figure into the hammock. o: { mode: 'back' | 'front' | 'side' | 'chair' | 'face', dir (1: head toward -x;
// for 'face', 1 looks along +x), x, z, lift, curve, clamp (keep it out of the cloth), top (a Map: the highest of it), shoes }
const TOPK = (x, z) => Math.round(x / 0.05) * 1000 + Math.round(z / 0.05);
function addFigure(g, fig, o) {
  const k = fig.k, yh = J.hip[1] * k, dir = o.dir || 1;
  const map = (p) => {
    let X, Y, Z;
    if (o.mode === 'chair') { X = p[0]; Y = p[1]; Z = p[2]; }
    else if (o.mode === 'face') { X = p[2]; Y = p[1]; Z = -p[0]; }
    else if (o.mode === 'front') { X = -(p[1] - yh); Y = -p[2]; Z = p[0]; }
    else if (o.mode === 'side') { X = -(p[1] - yh); Y = -p[0]; Z = -p[2]; }
    else { X = -(p[1] - yh); Y = p[2]; Z = -p[0]; }
    if (dir < 0) { X = -X; Z = -Z; }
    X += o.x || 0; Z += o.z || 0;
    Y += (o.lift || 0) + (o.curve ? clothFloor(X) : 0);
    return [X, Y, Z];
  };
  for (const t of fig.tris) {
    const part = !o.shoes && t.part === PT.shoes ? PT.skin : t.part;        // bare feet in a hammock
    const code = part === PT.skin ? CODE.skin : part === PT.hair ? CODE.hair : part === PT.top ? CODE.top : part === PT.legs ? CODE.legs : 0;
    const P = t.v.map((q) => {
      const p = map(q.p);
      if (o.clamp && inCloth(p[0], p[2])) { const f = clothY(p[0], p[2]) + 0.02; if (p[1] < f) p[1] = f; }
      if (o.top) { const key = TOPK(p[0], p[2]), m = o.top.get(key); if (m === undefined || p[1] > m) o.top.set(key, p[1]); }
      return p;
    }), ao = (t.v[0].ao + t.v[1].ao + t.v[2].ao) / 3;
    const col = code ? [ao, ao, ao] : shade(FIXED[part] || '#6a5a55', ao);
    rawTri(g, P[0], P[1], P[2], col, code);
  }
  return map;
}
function clothGeo(g) {
  const NU = 22, NV = 10, P = [], Nn = [];
  for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) P.push(clothAt(-1 + 2 * i / NU, -1 + 2 * j / NV));
  const at = (i, j) => P[i * (NV + 1) + j];
  for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) {
    const du = v3sub(at(Math.min(NU, i + 1), j), at(Math.max(0, i - 1), j)), dv = v3sub(at(i, Math.min(NV, j + 1)), at(i, Math.max(0, j - 1)));
    let n = v3cross(dv, du); const l = Math.hypot(n[0], n[1], n[2]); n = l > 1e-9 ? [n[0] / l, n[1] / l, n[2] / l] : [0, 1, 0];
    Nn.push(n);
  }
  const nAt = (i, j) => Nn[i * (NV + 1) + j];
  const cAt = (i, j) => { const u = -1 + 2 * i / NU, p = at(i, j), c = (0.8 + 0.2 * (1 - u * u)) * shadowAt(p[0], p[2]); return [c, c, c]; };
  const vv = (j) => -1 + 2 * j / NV;
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    const a = [i, j], b = [i + 1, j], c = [i + 1, j + 1], d = [i, j + 1];
    rawTri(g, at(...a), at(...c), at(...b), [cAt(...a), cAt(...c), cAt(...b)], CODE.cloth, vv(a[1]), vv(c[1]), vv(b[1]), nAt(...a), nAt(...c), nAt(...b));
    rawTri(g, at(...a), at(...d), at(...c), [cAt(...a), cAt(...d), cAt(...c)], CODE.cloth, vv(a[1]), vv(d[1]), vv(c[1]), nAt(...a), nAt(...d), nAt(...c));
  }
  // each end: a cord from the tie down to a ring, the ring, and the clew fanned from the ring to the cloth's end
  const rope = '#cdb9a0';
  g.tint(0);
  for (const s of [-1, 1]) {
    const R = [s * RING[0], RING[1], 0], ring = [];
    for (let i = 0; i <= 10; i++) { const a = i / 10 * 6.2832; ring.push([R[0], R[1] + 0.04 * Math.cos(a), 0.04 * Math.sin(a)]); }
    g.tube(ring, 0.011, 3, '#a88a6a', { smooth: false });
    g.tube([[R[0], R[1] + 0.04, 0], [s * TIE, 0, 0]], 0.013, 4, rope, { smooth: false });
    g.blob(s * TIE, 0, 0, [0.045, 0.04, 0.045], 0, shade(rope, 0.9));
    for (let j = 0; j <= 6; j++) { const e = clothAt(s, -1 + 2 * j / 6); g.tube([[R[0] - s * 0.03, R[1] - 0.03, 0], e], 0.007, 3, rope, { smooth: false }); }
    g.tube([[s * (CL + 0.02), YEND + 0.015, -WEND - 0.02], [s * (CL + 0.02), YEND + 0.015, WEND + 0.02]], 0.018, 4, shade(rope, 0.8), { smooth: false });
  }
}
// a cover over whoever lies here, from x0 to x1: draped over the highest of them, tucked to the cloth at the sides;
// trail (1 or -1): one side hangs on over the edge, a corner trailing
function blanket(g, top, x0, x1, color, trail = 0) {
  const NX = 22, NZ = 14, P = [], col = rgb(color);
  const hAt = (x, z) => {
    let h = clothY(x, z) + 0.035;
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const m = top.get(TOPK(x + a * 0.05, z + b * 0.05)); if (m !== undefined) h = Math.max(h, m + 0.05 - 0.2 * 0.05 * Math.hypot(a, b)); }
    return h;
  };
  for (let i = 0; i <= NX; i++) {
    const x = x0 + (x1 - x0) * i / NX, w = halfW(x / CL) * 0.97, row = [];
    for (let j = 0; j <= NZ; j++) { const z = -w + 2 * w * j / NZ; row.push([x, hAt(x, z), z]); }
    if (trail) {
      const e = trail > 0 ? row[NZ] : row[0], drop = 0.55 * Math.sin(Math.PI * i / NX) ** 0.7;
      for (let s = 1; s <= 3; s++) { const q = [x, e[1] - drop * s / 3, e[2] + trail * (0.04 + 0.03 * s)]; if (trail > 0) row.push(q); else row.unshift(q); }
    }
    P.push(row);
  }
  // let it settle: smooth the heights a few times, never down into the cloth or the body
  for (let pass = 0; pass < 3; pass++) for (let i = 1; i < NX; i++) for (let j = 1; j < P[i].length - 1; j++) {
    const q = P[i][j], m = (P[i - 1][j][1] + P[i + 1][j][1] + P[i][j - 1][1] + P[i][j + 1][1]) / 4;
    if (Math.abs(q[2]) <= halfW(q[0] / CL)) q[1] = Math.max(q[1], 0.5 * q[1] + 0.5 * m);      // it only ever drapes over
  }
  const nAt = (i, j) => {
    const r = P[i], u = v3sub(P[Math.min(NX, i + 1)][j], P[Math.max(0, i - 1)][j]), v = v3sub(r[Math.min(r.length - 1, j + 1)], r[Math.max(0, j - 1)]);
    const n = v3cross(v, u), l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l];
  };
  const shadeAt = (i, j) => { const c = 0.93 + 0.07 * Math.sin(i * 1.3 + j * 0.7); return [col[0] * c, col[1] * c, col[2] * c]; };
  for (let i = 0; i < NX; i++) for (let j = 0; j < P[i].length - 1; j++) {
    const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1];
    const na = nAt(i, j), nb = nAt(i + 1, j), nc = nAt(i + 1, j + 1), nd = nAt(i, j + 1);
    rawTri(g, a, c, b, [shadeAt(i, j), shadeAt(i + 1, j + 1), shadeAt(i + 1, j)], 0, 0, 0, 0, na, nc, nb);
    rawTri(g, a, d, c, [shadeAt(i, j), shadeAt(i, j + 1), shadeAt(i + 1, j + 1)], 0, 0, 0, 0, na, nd, nc);
  }
}
// sitting up in a hammock: the kit's own sitting, with poses of ours (kneeling, arms up; leaning in to argue)
KIT.SIT.kneel = { hip: [[1, 0, 0], -0.1], knee: [[1, 0, 0], 1.55], shoulder: [[1, 0, 0], -2.75, [0, 0, 1], 0.35], elbow: [[1, 0, 0], -0.35], seat: 0.49, back: -0.06, hem: 0 };
KIT.SIT.argue = { ...KIT.SIT.ground, shoulder: [[1, 0, 0], -0.95, [0, 0, 1], 0.3], elbow: [[1, 0, 0], -1.65], back: -0.16 };
KIT.SIT.argue2 = { ...KIT.SIT.ground, shoulder: [[1, 0, 0], -0.35, [0, 0, 1], 0.1], elbow: [[1, 0, 0], -1.9], back: -0.1 };
const sitTris = (cast, kind) => { const key = cast + 'sit' + kind; if (!figCache.has(key)) figCache.set(key, KIT.sitting(KIT.build({ ...KIT.CAST[cast], lod: 1 }), kind)); return figCache.get(key); };
// The kinds of hammock, by who is in it and what hangs over the side. Each is one geometry, drawn once for every
// hammock of its kind
const LIE = 0.155;
const ONE = [{ x: 0.05, lx: 0.72, lz: 0.17, d: 0.15 }];
function variantGeo(kind, rng) {
  const g = new Geo();
  g.tint(0);
  const cast = () => CASTS[Math.floor(rng() * CASTS.length)], lod = 1, top = new Map();
  const bare = kind === 'bare' || kind === 'bareSide';
  BULGE = kind === 'two' ? [{ x: -0.15, z: 0.14, lx: 0.6, lz: 0.17, d: 0.06 }, { x: 0.15, z: -0.14, lx: 0.6, lz: 0.17, d: 0.06 }]
    : kind === 'argue' ? [{ x: -0.6, lx: 0.3, lz: 0.24, d: 0.09 }, { x: 0.6, lx: 0.3, lz: 0.24, d: 0.09 }]
    : kind === 'sit' ? [{ x: 0, z: 0.22, lx: 0.4, lz: 0.24, d: 0.12 }] : kind === 'bounce' ? [{ x: 0, lx: 0.3, lz: 0.2, d: 0.13 }]
    : kind === 'empty' ? [{ x: 0, lx: 0.6, lz: 0.3, d: 0.02 }] : bare ? [] : ONE;
  if (!bare) clothGeo(g);
  const lieIn = (c, pose, o = {}) => addFigure(g, figureTris(c, lod, pose), { mode: 'back', curve: true, clamp: true, lift: LIE, top, ...o });
  const cupAt = (x, y, z) => g.cyl(x, y, z, 0.042, 0.048, 0.085, 8, '#ece4d6', { smooth: false }).cyl(x, y + 0.08, z, 0.038, 0.038, 0.006, 8, '#8a5a3a', { smooth: false, base: true });
  // a cup let down on a string from the clew ring at the foot; a hat hung on the ring at the head
  const cupOnString = () => { g.tube([[RING[0], RING[1] - 0.04, 0], [RING[0] - 0.02, -1.22, 0.03]], 0.005, 3, '#d8c8b0', { smooth: false }); cupAt(RING[0] - 0.02, -1.31, 0.03); };
  const hatOnRing = () => { g.at(-RING[0] + 0.02, RING[1] - 0.2, 0, 0).rot('z', 1.25); g.cyl(0, -0.012, 0, 0.21, 0.2, 0.024, 12, '#d8c08e', { smooth: false, base: true }).cyl(0, 0.0, 0, 0.11, 0.1, 0.09, 10, '#c9ae78', { smooth: false }).cyl(0, 0.004, 0, 0.115, 0.115, 0.022, 10, '#5a6a82', { smooth: false, cap: false }); g.pop().pop(); };
  const bookTent = (x, y, z) => {
    for (const s of [1, -1]) { g.at(x, y, z, 0).rot('z', s * -0.62); g.box(s > 0 ? 0 : -0.15, -0.012, -0.11, s > 0 ? 0.15 : 0, 0.0, 0.11, '#efe6d4').box(s > 0 ? 0 : -0.155, 0.0, -0.115, s > 0 ? 0.155 : 0, 0.007, 0.115, s > 0 ? '#3f6a5a' : '#3a5f52'); g.pop().pop(); }
  };
  if (kind === 'sleepArm') lieIn(cast(), 'armOut', { z: 0.2 });
  else if (kind === 'sleepBook') { const m = lieIn(cast(), 'sleep'), c = m([0, 1.2, 0.13]); bookTent(c[0], c[1] + 0.02, c[2]); }
  else if (kind === 'sleepBlanket') { lieIn(cast(), 'sleep'); blanket(g, top, -0.3, 1.0, '#a8708a', 1); }
  else if (kind === 'hat') {
    const c = cast(), m = lieIn(c, 'hat'), k = KIT.BODIES[KIT.CAST[c].body].k, f = m([0, 1.62 * k, 0.1]);
    g.cyl(f[0], f[1] + 0.06, f[2], 0.27, 0.25, 0.025, 12, '#d8c08e', { smooth: false, base: true }).cyl(f[0], f[1] + 0.08, f[2], 0.12, 0.11, 0.09, 10, '#c9ae78', { smooth: false });
    g.cyl(f[0], f[1] + 0.085, f[2], 0.125, 0.125, 0.025, 10, '#7a4a4a', { smooth: false, cap: false });
  } else if (kind === 'read' || kind === 'readCup') {
    const c = cast(), m = lieIn(c, 'read'), wl = m(jointAt(c, 'read', 'wrist', 1, [3, 1, 1])), wr = m(jointAt(c, 'read', 'wrist', -1, [4, 1, 1]));
    const bx = (wl[0] + wr[0]) / 2, by = (wl[1] + wr[1]) / 2 + 0.03, bz = (wl[2] + wr[2]) / 2;
    g.at(bx, by, bz, 0).rot('z', -0.5);
    g.box(-0.08, -0.012, -0.12, 0.08, 0.012, 0.12, '#f0e8d8').box(-0.085, 0.012, -0.125, 0.085, 0.02, 0.125, '#7a3a42').pop().pop();
    if (kind === 'readCup') cupOnString();
  } else if (kind === 'side') { addFigure(g, figureTris(cast(), lod, 'side'), { mode: 'side', curve: true, clamp: true, lift: 0.17, top }); blanket(g, top, 0.0, 1.0, '#8a8aa8', -1); }
  else if (kind === 'dangle') lieIn(cast(), 'dangle');
  else if (kind === 'two') { lieIn(cast(), 'sleep', { x: -0.18, z: 0.14 }); lieIn(cast(), 'hold', { x: 0.18, z: -0.14, dir: -1 }); }
  else if (kind === 'argue') {
    // two sitting up at either end, leaning in, one with both hands going
    addFigure(g, sitTris(cast(), 'argue'), { mode: 'face', dir: 1, x: -0.62, lift: clothFloor(-0.62) + 0.05, clamp: true });
    addFigure(g, sitTris(cast(), 'argue2'), { mode: 'face', dir: -1, x: 0.62, lift: clothFloor(0.62) + 0.05, clamp: true });
  } else if (kind === 'child') {
    lieIn(cast(), 'hold');
    addFigure(g, figureTris('c1', lod, 'curl'), { mode: 'front', curve: true, lift: LIE + 0.27, x: -0.12 });
  } else if (kind === 'bounce') addFigure(g, sitTris('c1', 'kneel'), { mode: 'face', dir: 1, x: 0.05, lift: clothFloor(0) + 0.04, clamp: true });
  else if (kind === 'knit') {
    // under a blanket to the chin, knitting: the needles stick up out of it, the ball has rolled down by the hip
    const c = cast(), m = lieIn(c, 'hold'), wl = m(jointAt(c, 'hold', 'wrist', 1, [3, 1, 1])), wr = m(jointAt(c, 'hold', 'wrist', -1, [4, 1, 1]));
    blanket(g, top, -0.55, 1.0, '#6f8a8a', 0);
    const hx = (wl[0] + wr[0]) / 2, hy = Math.max(wl[1], wr[1]) + 0.04, hz = (wl[2] + wr[2]) / 2;
    for (const s of [1, -1]) g.tube([[hx + 0.04 * s, hy - 0.05, hz - 0.08 * s], [hx - 0.06 * s, hy + 0.24, hz + 0.1 * s]], 0.006, 4, '#d8c8a0', { smooth: false });
    g.blob(hx + 0.04, hy + 0.06, hz, [0.06, 0.03, 0.08], 0, '#c8506a');
    g.blob(0.35, clothY(0.35, 0.34) + 0.06, 0.34, 0.06, 1, '#c8506a', { lump: 0.15 });
    g.tube([[0.35, clothY(0.35, 0.34) + 0.08, 0.32], [0.2, clothY(0.2, 0.2) + 0.16, 0.2], [hx, hy, hz]], 0.004, 3, '#c8506a', { smooth: false });
  } else if (kind === 'sit') {
    // sat across it near one edge, the way one does, legs over the side
    const sz = 0.3, seat = clothY(0, sz) + 0.12;
    addFigure(g, KIT.sitting(KIT.build({ ...KIT.CAST[cast()], lod }), 'chair'), { mode: 'chair', lift: seat, z: sz });
    cupAt(0.0, seat + 0.13, 0.33 + sz);
    hatOnRing();
  } else if (kind === 'empty') {
    // a blanket folded at one end, and a cushion
    g.box(0.55, clothFloor(0.7) + 0.02, -0.25, 1.0, clothFloor(0.7) + 0.14, 0.25, '#b07a7a').box(-1.0, clothFloor(-0.85) + 0.05, -0.2, -0.65, clothFloor(-0.85) + 0.18, 0.2, '#e6dccb');
  } else if (kind === 'bare') addFigure(g, figureTris(cast(), lod, 'sleep'), { mode: 'back', lift: LIE, shoes: true });
  else if (kind === 'bareSide') addFigure(g, figureTris(cast(), lod, 'side'), { mode: 'side', lift: 0.17, shoes: true });
  BULGE = [];
  return g.build();
}

// ---------------------------------------------------------------- the hammocks drawn: each swings about its own line
// aAt: the line point (flat) and the yaw of the line; aSw: amplitude (radians), rate (radians a second), phase.
// The colour code in aCol.a says what a vertex takes its colour from: cloth (striped or plain), top, legs, skin, hair.
const BOUNCE_W = 6.9;                                          // 1.1 bounces a second
const HAM_VERT = /* glsl */`
#define BOUNCE_W ${BOUNCE_W.toFixed(3)}
attribute vec4 aCol; attribute float aEmit;
attribute vec4 aAt; attribute vec4 aSw;
attribute vec3 aCloth; attribute vec4 aCloth2; attribute vec3 aTop; attribute vec3 aLegs; attribute vec3 aSkin; attribute vec3 aHair;
uniform float uTime;
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying vec3 vC1; varying vec4 vC2; varying float vV; varying float vCloth;
void main() {
  vec3 p = position, n = normal;
  float th = aSw.x * sin(uTime * aSw.y + aSw.z), c = cos(th), s = sin(th);
  p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z); n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z);
  float cy = cos(aAt.w), sy = sin(aAt.w);
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z); n = vec3(cy * n.x + sy * n.z, n.y, -sy * n.x + cy * n.z);
  p += aAt.xyz;
  p.y += aSw.w * sin(uTime * BOUNCE_W);      // a line set bouncing by somebody who cannot keep still
  vF = p; vFN = n;
  kBend(p, n);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * n);
  float a = aCol.a; vec3 col = aCol.rgb;
  vCloth = 0.0; vV = aEmit; vC1 = aCloth; vC2 = aCloth2;
  if (a > 0.9) vCloth = 1.0;
  else if (a > 0.7) col *= aTop;
  else if (a > 0.5) col *= aLegs;
  else if (a > 0.3) col *= aSkin;
  else if (a > 0.1) col *= aHair;
  vCol = col;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const hamFrag = (rig) => /* glsl */`
${CLIP_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying vec3 vC1; varying vec4 vC2; varying float vV; varying float vCloth;
${rig.glsl}
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  if (!gl_FrontFacing) { N = -N; FN = -FN; }
  vec3 col = vCol;
  if (vCloth > 0.5) {
    // stripes along the cloth: bands across its width, gathered with it at the ends
    float q = vV * vC2.w, w = fwidth(q) + 1e-4, f = abs(fract(q) - 0.5);
    float st = vC2.w > 0.0 ? smoothstep(0.22 - w, 0.22 + w, f) : 0.0;
    col *= mix(vC1, vC2.rgb, st);
  }
  vec3 up = kUp(vW);
  float soft = vCloth > 0.5 ? 0.45 : 0.4;
  vec3 Ns = normalize(mix(N, up, soft)), FNs = normalize(mix(FN, vec3(0.0, 1.0, 0.0), soft));
  vec3 L = kLight(vW, Ns, vF, FNs);
  if (vCloth > 0.5) L += 0.4 * kLight(vW, -N, vF, -FN);      // the lamps come through the cloth
  gl_FragColor = vec4(kAir(col * L, vW), 1.0);
}`;
const bendOf = (frame) => ({ value: new Vector3(frame.a0, frame.z0, frame.floorR) });
function hammockMaterial(deck) {
  return new ShaderMaterial({ uniforms: { ...deck.rig.uniforms, uClip: G.uClip, uTime: G.uTime, uBend: bendOf(deck.frame) }, vertexShader: HAM_VERT, fragmentShader: hamFrag(deck.rig), side: DoubleSide });
}
// items: [{ p: [x, y, z] (the line point), yaw, amp, rate, phase, cloth, cloth2, stripes, top, legs, skin, hair }]
function hammockMesh(base, mat, items, bounds) {
  const g = new InstancedBufferGeometry();
  for (const k of ['position', 'normal', 'aCol', 'aEmit']) g.setAttribute(k, base.getAttribute(k));
  const n = items.length, A = (size) => new Float32Array(n * size);
  const at = A(4), sw = A(4), c1 = A(3), c2 = A(4), top = A(3), legs = A(3), skin = A(3), hair = A(3);
  items.forEach((it, i) => {
    at.set([it.p[0], it.p[1], it.p[2], it.yaw], i * 4); sw.set([it.amp, it.rate, it.phase, it.bounce || 0], i * 4);
    c1.set(rgb(it.cloth), i * 3); c2.set([...rgb(it.cloth2), it.stripes], i * 4);
    top.set(rgb(it.top), i * 3); legs.set(rgb(it.legs), i * 3); skin.set(rgb(it.skin), i * 3); hair.set(rgb(it.hair), i * 3);
  });
  for (const [k, arr, s] of [['aAt', at, 4], ['aSw', sw, 4], ['aCloth', c1, 3], ['aCloth2', c2, 4], ['aTop', top, 3], ['aLegs', legs, 3], ['aSkin', skin, 3], ['aHair', hair, 3]]) g.setAttribute(k, new InstancedBufferAttribute(arr, s));
  g.instanceCount = n;
  g.boundingSphere = bounds;
  const m = new Mesh(g, mat);
  m.frustumCulled = false;
  return m;
}

// ---------------------------------------------------------------- lines and cords: thin ribbons turned to the eye
// A line is 18 mm thick and is seen from forty metres; one too thin to fill a pixel is drawn a pixel wide and fainter.
const LINE_VERT = /* glsl */`
attribute vec3 aA; attribute vec3 aB; attribute vec2 aWd;      // its two ends (flat); thickness (m), how light it is
${BEND_PARS}
uniform float uPx, uMinPx;
varying vec3 vW; varying vec3 vF; varying float vA; varying float vShade;
void main() {
  vec3 A = aA, B = aB, n = vec3(0.0, 1.0, 0.0), n2 = n;
  vF = mix(aA, aB, position.y);
  kBend(A, n); kBend(B, n2);
  vec3 P = mix(A, B, position.y), view = cameraPosition - P;
  float shown = max(aWd.x, uMinPx * length(view) / uPx);
  P += normalize(cross(B - A, view) + vec3(1e-6, 0.0, 0.0)) * position.x * shown;
  vW = P; vA = pow(aWd.x / shown, 0.5); vShade = aWd.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}`;
const lineFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uCol;
varying vec3 vW; varying vec3 vF; varying float vA; varying float vShade;
${rig.glsl}
void main() {
  ${CLIP_FRAG}
  vec3 L = kLight(vW, kUp(vW), vF, vec3(0.0, 1.0, 0.0)) * 0.8 + kLight(vW, -kUp(vW), vF, vec3(0.0, -1.0, 0.0)) * 0.3;
  gl_FragColor = vec4(kAir(uCol * vShade * L, vW), vA);
}`;
function lineMesh(deck, segs, color) {
  const g = new InstancedBufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const n = segs.length, A = new Float32Array(n * 3), B = new Float32Array(n * 3), Wd = new Float32Array(n * 2);
  segs.forEach((s, i) => { A.set(s.a, i * 3); B.set(s.b, i * 3); Wd.set([s.w, s.k === undefined ? 1 : s.k], i * 2); });
  const aA = new InstancedBufferAttribute(A, 3), aB = new InstancedBufferAttribute(B, 3);
  g.setAttribute('aA', aA); g.setAttribute('aB', aB); g.setAttribute('aWd', new InstancedBufferAttribute(Wd, 2));
  g.instanceCount = n;
  const mesh = new Mesh(g, new ShaderMaterial({
    uniforms: { ...deck.rig.uniforms, uClip: G.uClip, uPx: G.uPx, uBend: bendOf(deck.frame), uMinPx: { value: 1.1 }, uCol: { value: new Vector3(...rgb(color)) } },
    vertexShader: LINE_VERT, fragmentShader: lineFrag(deck.rig), side: DoubleSide, transparent: true, depthWrite: false,
  }));
  mesh.frustumCulled = false; mesh.renderOrder = 5;
  return { mesh, set(i, a, b) { A.set(a, i * 3); B.set(b, i * 3); aA.needsUpdate = true; aB.needsUpdate = true; } };
}

// ---------------------------------------------------------------- the net: square mesh of cream cord, 16 cm to a side
// with a heavier rope every two metres. Close to, each cord is a line; far off they close into a veil.
const NET_VERT = /* glsl */`
${BEND_PARS}
varying vec3 vW; varying vec3 vF;
void main() {
  vec3 p = position, n = vec3(0.0, 1.0, 0.0);
  vF = p;
  kBend(p, n);
  vW = (modelMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
}`;
const netFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uCol; uniform vec3 uHole;
varying vec3 vW; varying vec3 vF;
${rig.glsl}
float cover(vec2 q, float w) {
  vec2 fw = fwidth(q) + 1e-5, d = abs(fract(q + 0.5) - 0.5);
  vec2 c = clamp((w + 0.5 * fw - d) / fw, 0.0, 1.0);
  c = mix(c, vec2(2.0 * w), smoothstep(0.35, 0.9, fw));
  return 1.0 - (1.0 - c.x) * (1.0 - c.y);
}
void main() {
  ${CLIP_FRAG}
  if (distance(vF.xz, uHole.xy) < uHole.z) discard;
  float a = max(cover(vF.xz / 0.25, 0.055), cover(vF.xz / 2.0, 0.016));
  if (a < 0.01) discard;
  vec3 L = kLight(vW, kUp(vW), vF, vec3(0.0, 1.0, 0.0)) * 0.75 + 0.25 * kLight(vW, -kUp(vW), vF, vec3(0.0, -1.0, 0.0));
  gl_FragColor = vec4(kAir(uCol * L, vW), a * 0.92);
}`;
function netMesh(deck) {
  const g = new Geo(), NXs = 28, NZs = 22, P = (i, j) => { const x = NET.x0 + (NET.x1 - NET.x0) * i / NXs, z = NET.z0 + (NET.z1 - NET.z0) * j / NZs; return [x, netY(x, z), z]; };
  for (let i = 0; i < NXs; i++) for (let j = 0; j < NZs; j++) g.quad(P(i, j + 1), P(i + 1, j + 1), P(i + 1, j), P(i, j), '#ffffff');
  const m = new Mesh(g.build(), new ShaderMaterial({
    uniforms: { ...deck.rig.uniforms, uClip: G.uClip, uBend: bendOf(deck.frame), uCol: { value: new Vector3(...rgb('#efe2d0')) }, uHole: { value: new Vector3(CLK.x, CLK.z, NET.hole) } },
    vertexShader: NET_VERT, fragmentShader: netFrag(deck.rig), side: DoubleSide, transparent: true, depthWrite: false,
  }));
  m.frustumCulled = false; m.renderOrder = 3;
  return m;
}

// ---------------------------------------------------------------- the warden's shelf: what was handed in, with tags
function shelf(deck, rng) {
  const g = deck.bucket(-3.3, -29, 'warden').g, X = -3.5, D0 = 0.42, Z0 = -31.6, Z1 = -26.4, wood = '#7a5a48', wood2 = '#a07a5a';
  const ys = [0.78, 1.28, 1.78];
  for (const z of [Z0, Z1]) g.box(X, 0, z - 0.03, X + D0, 2.05, z + 0.03, wood);
  g.box(X, 0, Z0, X + 0.02, 2.05, Z1, shade(wood, 0.8));
  for (const y of ys) g.box(X, y - 0.035, Z0, X + D0, y, Z1, wood2, { top: '#b08a68' });
  const tag = (lines, y, z) => deck.sign(lines, { at: [X + D0 + 0.012, y - 0.12, z], n: [1, 0], w: 0.5, h: 0.17, style: 'card', font: 'hand', ground: '#f4ead8', ink: '#3a2a2a' });
  const xm = X + 0.22;
  g.box(X - 0.12, 0, -31.95, X, 0.9, -26.05, '#a8909c').box(X - 0.12, 0.9, -31.95, X, 2.6, -26.05, '#e8d4c8');      // the wall behind, left out of the room for the shelf
  // top shelf: a heliox flute (a pipe wants nearly twice the length in this air), a sketchbook, a list, a hoop, a printer
  let y = ys[2];
  g.at(xm, y + 0.03, -30.55, 0).rot('x', Math.PI / 2).cyl(0, -0.62, 0, 0.022, 0.02, 1.24, 8, '#c9a878', { smooth: false }).pop().pop();
  for (let i = 0; i < 4; i++) g.box(xm - 0.024, y + 0.045, -30.95 + i * 0.09, xm + 0.024, y + 0.056, -30.92 + i * 0.09, '#5a3a2a');
  tag(['One flute,', 'unfinished.'], y, -30.6);
  g.box(xm - 0.15, y, -29.72, xm + 0.15, y + 0.02, -29.3, '#f2ead8').box(xm - 0.16, y, -29.73, xm + 0.16, y + 0.012, -29.29, '#5a6a7a');
  g.box(xm - 0.1, y + 0.021, -29.62, xm + 0.08, y + 0.022, -29.45, '#8a7a8a');
  tag(['Sketchbook.', 'Disputed.'], y, -29.5);
  g.box(xm - 0.1, y, -28.95, xm + 0.12, y + 0.004, -28.62, '#f6f0e2');
  tag(['Improvements to', 'this court. Twice.'], y, -28.8);
  g.at(xm, y + 0.16, -28.05, 0).rot('z', Math.PI / 2).cyl(0, -0.012, 0, 0.15, 0.15, 0.024, 16, '#b08a5a', { smooth: false, cap: false }).cyl(0, -0.004, 0, 0.14, 0.14, 0.008, 16, '#efe6e0', { smooth: false, base: true }).pop().pop();
  g.box(xm - 0.005, y + 0.13, -28.1, xm + 0.005, y + 0.2, -28.0, '#c0485a');
  tag(['Embroidery.', 'Third time.'], y, -28.05);
  g.box(xm - 0.12, y, -27.4, xm + 0.1, y + 0.13, -27.05, '#8a8e94').box(xm - 0.04, y + 0.13, -27.33, xm + 0.08, y + 0.135, -27.12, '#2a2a2e').box(xm + 0.1, y + 0.08, -27.3, xm + 0.105, y + 0.09, -27.27, '#9fe0b0', { emit: 2 });
  tag(['Pocket printer.', 'Was humming.'], y, -27.2);
  // middle shelf: the knitting, a spoon, darning, half a basket, a chair leg and its spokeshave
  y = ys[1];
  g.box(xm - 0.14, y, -31.15, xm + 0.1, y + 0.06, -30.7, '#9a98a6').box(xm - 0.12, y + 0.06, -31.1, xm + 0.08, y + 0.1, -30.85, '#8e8c9a');
  g.blob(xm + 0.02, y + 0.08, -30.55, 0.08, 1, '#a09eac', { lump: 0.15 });
  for (const s of [-1, 1]) g.tube([[xm - 0.12, y + 0.07, -31.2 + s * 0.02], [xm + 0.12, y + 0.14, -30.6 + s * 0.03]], 0.004, 4, '#c8c0b0');
  tag(['Knitting. A visitor', 'from Chervil.'], y, -30.85);
  g.box(xm - 0.02, y, -30.05, xm + 0.02, y + 0.03, -29.75, '#d8c09a').blob(xm, y + 0.025, -29.7, [0.045, 0.02, 0.06], 0, '#e0c8a4').blob(xm + 0.03, y + 0.01, -29.95, [0.04, 0.012, 0.04], 0, '#e8d6b4');
  tag(['Spoon, half carved.', 'Lime wood.'], y, -29.85);
  g.cyl(xm, y, -29.0, 0.035, 0.03, 0.08, 8, '#7a5a40', { smooth: false }).blob(xm, y + 0.1, -29.0, [0.06, 0.04, 0.06], 0, '#9a7a58');
  g.box(xm - 0.04, y, -29.3, xm + 0.04, y + 0.05, -29.1, '#c87a6a').box(xm - 0.04, y, -29.12, xm + 0.1, y + 0.05, -29.06, '#c87a6a');
  tag(['Darning.', 'Not our sock.'], y, -29.05);
  g.cyl(xm, y, -28.1, 0.18, 0.2, 0.1, 10, '#c8a870', { smooth: false, cap: false, base: true });
  for (let i = 0; i < 10; i++) { const a = i * 0.628; g.box(xm + Math.cos(a) * 0.19 - 0.006, y + 0.1, -28.1 + Math.sin(a) * 0.19 - 0.006, xm + Math.cos(a) * 0.19 + 0.006, y + 0.24 + 0.05 * (i % 2), -28.1 + Math.sin(a) * 0.19 + 0.006, '#b89860'); }
  tag(['Half a basket.'], y, -28.1);
  g.at(xm, y + 0.035, -27.2, 0).rot('x', Math.PI / 2).cyl(0, -0.22, 0, 0.03, 0.022, 0.44, 8, '#c8a478', { smooth: false }).pop().pop();
  g.box(xm + 0.08, y, -27.0, xm + 0.12, y + 0.02, -26.7, '#5a5a5e');
  tag(['Chair leg and', 'spokeshave. In a coat.'], y, -27.0);
  // bottom shelf: a stool with three legs of four, a whittled boat, a shirt let out, a lamp being mended
  y = ys[0];
  g.cyl(xm, y + 0.36, -30.6, 0.16, 0.16, 0.04, 10, '#b08a60', { smooth: false, base: true });
  for (const [dx, dz] of [[0.09, 0.09], [-0.09, 0.09], [0.09, -0.09]]) g.box(xm + dx - 0.015, y, -30.6 + dz - 0.015, xm + dx + 0.015, y + 0.36, -30.6 + dz + 0.015, '#9a7650');
  tag(['Stool, three legs', 'of four.'], y, -30.6);
  g.box(xm - 0.03, y, -29.55, xm + 0.03, y + 0.05, -29.25, '#d8c4a0').box(xm - 0.005, y + 0.05, -29.42, xm + 0.005, y + 0.2, -29.4, '#c8b490');
  for (let i = 0; i < 6; i++) g.blob(xm + rng.f(-0.12, 0.12), y + 0.005, -29.6 + rng.f(-0.1, 0.45), [0.018, 0.004, 0.01], 0, '#e8d8b8');
  tag(['Whittling.', 'It counts.'], y, -29.4);
  g.box(xm - 0.14, y, -28.45, xm + 0.14, y + 0.07, -27.95, '#c8d0dc').box(xm - 0.1, y + 0.07, -28.35, xm + 0.1, y + 0.075, -28.05, '#b8c0cc');
  tag(['A shirt, let out.', 'Collect by six.'], y, -28.2);
  g.cyl(xm, y, -27.2, 0.07, 0.05, 0.3, 8, '#6a7a7a', { smooth: false }).cyl(xm, y + 0.3, -27.2, 0.16, 0.06, 0.16, 10, '#e8d0b0', { smooth: false });
  g.box(xm + 0.02, y, -27.0, xm + 0.08, y + 0.01, -26.8, '#c08040');
  tag(['A lamp, being mended.', 'It was fine.'], y, -27.2);
  deck.sign(['Handed in', 'Kept for you. Ask at the desk.'], { at: [X + 0.02, 2.36, -29], n: [1, 0], w: 1.6, h: 0.42, style: 'board', font: 'serif', font2: 'italic', ground: '#5a4458', ink: '#f2dcc8' });
}

export const yarrowIdle = {
  id: 'yarrow-idle',
  title: 'No making here', drum: 'Yarrow', row: 'Herb Row', kind: 'a maker drum', light: 0.0,
  line: 'I keep writing that Yarrow makes things. It also has a court where making anything is rude: two hundred hammocks, six storeys of them, and a warden who took my knitting. I slept through two turns of the Lazy Clock.',
  tone: '#e6c2c0', source: '15-canon.js (Yarrow: a maker drum, its craft schools, "Make it twice.")',
  sound: { root: 50, scale: 'major', pad: 0.6, air: 0.32, hum: 0.12, crowd: 0.22, bells: 0.04, bright: 0.35 },
  *build(ctx) {
    const frame = makeFrame(40 * DEG, 1650, RF);
    const rng = makeRng('yarrow-idle');
    const GZ = -1.0, GX = CX1 + railOff(5) + DEPTH, GY = 4 * 5 + 1.45;      // the round door on the top terrace
    const path = makePath([
      { t: 0, p: [1.0, 1.55, -28.8], look: [1.0, 1.95, -22.0], fov: 50 },
      { t: 4.6, p: [0.9, 1.58, -27.9], look: [-2.9, 1.4, -28.0], fov: 56 },
      { t: 8.2, p: [1.0, 1.62, -25.2], look: [1.3, 2.1, -19.0] },
      { t: 10.5, p: [1.15, 1.6, -20.4], look: [1.6, 2.5, -14.2] },
      { t: 13.5, p: [1.7, 2.6, -15.2], look: [2.7, 3.8, -8.6] },
      { t: 17, p: [2.4, 3.5, -9.6], look: [3.25, 1.5, -5.2] },
      { t: 20.5, p: [1.5, 6.0, -6.4], look: [2.6, 9.0, -0.6] },
      { t: 24, p: [0.8, 10.4, -3.6], look: [-2.0, 10.6, 1.2] },
      { t: 27.5, p: [-1.6, 11.3, -2.5], look: [-2.9, 10.3, 0.75] },
      { t: 31, p: [-5.6, 11.2, -2.5], look: [-7.4, 10.4, 0.75] },
      { t: 34.5, p: [-9.8, 11.0, -2.6], look: [-11.6, 10.5, 0.75] },
      { t: 37.5, p: [-14.2, 11.1, -3.5], look: [-14.6, 8.6, -0.4] },
      { t: 40.5, p: [-15.4, 15.9, -3.2], look: [-16.0, 14.6, 0.75] },
      { t: 43, p: [-16.2, 17.0, -2.6], look: [-16.1, 14.8, 2.6] },
      { t: 46, p: [-14.2, 20.6, -1.4], look: [-8.8, 17.8, 3.0] },
      { t: 51.5, p: [4.0, 21.7, -1.0], look: [10.5, 17.6, -1.2] },
      { t: 58, p: [25.0, 21.5, GZ], look: [33, GY, GZ] },
      { t: 64, p: [GX + 1.6, GY, GZ], look: [GX + 9, GY, GZ] },
    ], { frame, entryRadius: 1.1, exitRadius: 1.15, entryDir: [0, 0.05, 1] });
    const deck = makeDeck(ctx, { frame, near: path.points(0.5), seed: 'yarrow-idle', palette: IDLE, light: { level: 0.82, ambUp: '#8a7488', ambDown: '#56485a', ambPower: 0.72, haze: '#d6b6c0', hazeDensity: 0.0035 }, floor: { shine: 0.55 }, clock: 'flight', detail: 46 });
    yield 'idle: path';

    // ---- the court: six storeys, terraces stepping back, flats behind; lit like late afternoon
    const court = yield* atrium(deck, {
      x0: CX0, x1: CX1, z0: CZ0, z1: CZ1, y: 0, storeys: STOREYS, step: STEP, depth: DEPTH,
      mouths: [{ side: 'front', storey: 0, at: 1.0, width: 5.0 }, { side: 'spin', storey: 5, at: GZ, width: 3.4, bridge: 3.6 }],
      sides: {
        front: { fronts: { 0: [{ from: -6.5, to: -1.5, kind: 'wall', notice: ['Hammocks are numbered.', 'Yours is the one', 'with you in it.'] }, { from: 3.5, to: 8.5, kind: 'wall', bench: true }] } },
      },
      ground: { mix: { flat: 2, wall: 0.8, stall: 0.5, shop: 0.6 }, trades: [['Tea', 'tea'], ['Cushions', 'cloth'], ['Books to lend', 'books'], ['Noodles', 'noodles'], ['Blankets', 'cloth']], lit: 0.7, awnings: 0.6, blades: 0.2 },
      fill: { mix: { flat: 1 }, bay: [5.0, 6.4], lit: 0.6, numbers: 101 },
      light: { power: 0.95, color: '#ffd6c0', terraces: 0.34, terraceColor: '#d6c2de', walks: 0.17, gloss: 0.35 },
      ceiling: { emit: 1.0, color: '#f2c8c0', panel: 5 },
      floor: { color: '#bf9e9a', shine: 0.4, bands: 8 }, planting: 0.75, folk: { rail: 6, stroll: 3, floor: 0 },
    });
    // late afternoon: the spinward terraces in gold, as if the light came in low from anti
    deck.zone({ min: [CX1 + 0.5, 3.5, CZ0 - 12], max: [CX1 + 13, TOP - 0.5, CZ1 + 12], soft: 2.5, color: '#ffc488', power: 0.8, side: 1.0, under: 0.4 });
    yield 'idle: court';

    // ---- the warden's room: in off the street, no higher than a room, a wide door on the court
    yield* hall(deck, { x0: -3.5, x1: 5.5, z0: -35, z1: -22.15, y: 0, open: { back: [[-1.5, 3.5]], anti: [[-31.9, -26.1]] }, wall: '#e8d4c8', dado: '#a8909c', floor: '#b8a09c', lamps: { spacing: [4.5, 4.3], kind: 'globe', power: 0.95, color: '#ffcca4' }, part: 'warden' });
    yield 'idle: warden room';
    shelf(deck, rng);
    deck.put('counter', { p: [4.3, 0, -25.4], yaw: Math.PI / 2, scale: [1.1, 1, 1.2], color: '#9a7a68' });
    deck.put('stool', { p: [5.0, 0, -24.6], yaw: 0, color: '#8a6a7a' });
    deck.people([{ p: [5.0, 0, -25.6], yaw: -Math.PI / 2, color: '#6a5a7a' }, { p: [3.35, 0, -25.7], yaw: Math.PI / 2 - 0.15, color: '#c98a8a' }, { p: [-2.2, 0, -30.2], yaw: -Math.PI / 2 + 0.3, color: '#8fa08a' }]);
    deck.sign('Warden', { at: [3.86, 0.62, -25.4], n: [-1, 0], w: 0.6, h: 0.16, style: 'plate' });
    deck.sign(['Hammocks: 200', 'Free just now: 3'], { at: [5.47, 1.75, -24.6], n: [-1, 0], w: 0.9, h: 0.62, style: 'chalk' });
    deck.sign(['Questions this week', 'Does humming count? No.', 'Planning a chair? On paper,', 'and the paper stays here.', 'Does sleeping count?', 'Hammock 114 says yes.'], { at: [5.47, 1.55, -28.6], n: [-1, 0], w: 1.25, h: 1.35, style: 'chalk' });
    deck.sign(['To the warden', 'My grandmother made', 'every hammock in here.', 'Twice. Just saying.', 'A resident'], { at: [5.47, 1.5, -31.6], n: [-1, 0], w: 0.85, h: 1.0, style: 'paper', font: 'hand', font2: 'hand' });
    deck.sign('The Idle Court', { at: [1.0, 2.8, -22.26], n: [0, -1], w: 2.4, h: 0.38, style: 'board', font: 'serif', ground: '#5a4458', ink: '#f2dcc8' });
    ['No making', 'No mending', 'No improving'].forEach((s, i) => deck.sign(s, { at: [-2.5, 2.1 - i * 0.34, -22.22], n: [0, -1], w: 1.4, h: 0.28, style: 'plate', ground: '#efe2d6', ink: '#5a2a3a' }));
    deck.sign('Whittling counts', { at: [-2.5, 1.08, -22.24], n: [0, -1], w: 1.3, h: 0.34, style: 'chalk' });
    deck.sign(['Make it twice.', 'Elsewhere.'], { at: [4.5, 1.9, -22.22], n: [0, -1], w: 1.3, h: 0.55, style: 'board', font: 'italic', ground: '#efe2d6', ink: '#4a3442' });
    yield 'idle: warden';

    // ---- the lines: tied to posts at the rails of the first four terraces, a little slack, crossing at eight heights;
    // and one slung along the walk under the first terrace, just outside the warden's door
    const lines = [], segs = [], posts = deck.bucket(0, 0, 'posts').g;
    const cupOnBracket = (x, y, z, dx, dz) => {
      posts.box(x + Math.min(0, dx) * 0.22 - 0.03 * Math.abs(dz), y - 0.02, z + Math.min(0, dz) * 0.22 - 0.03 * Math.abs(dx), x + Math.max(0, dx) * 0.22 + 0.03 * Math.abs(dz), y, z + Math.max(0, dz) * 0.22 + 0.03 * Math.abs(dx), '#8a6a5a');
      const cx = x + dx * 0.16, cz = z + dz * 0.16;
      posts.cyl(cx, y, cz, 0.07, 0.065, 0.012, 10, '#efe6dc', { smooth: false }).cyl(cx, y + 0.012, cz, 0.04, 0.046, 0.075, 8, '#efe6dc', { smooth: false }).cyl(cx, y + 0.08, cz, 0.037, 0.037, 0.005, 8, '#7a4a32', { smooth: false, base: true });
    };
    const addLine = (axis, k, c, a, b, y0, n = 10) => {
      const len = b - a, sag = 0.006 * len;
      const line = { axis, k, c, a, b, y0, sag, si: segs.length, n, at: (s) => y0 - sag * (1 - ((2 * s - a - b) / len) ** 2), pt: (s, y) => (axis === 'z' ? [c, y, s] : [s, y, c]) };
      for (let j = 0; j < n; j++) { const s0 = a + len * j / n, s1 = a + len * (j + 1) / n; segs.push({ a: line.pt(s0, line.at(s0)), b: line.pt(s1, line.at(s1)), w: 0.018, k: 0.9 }); }
      return line;
    };
    for (const L of [...ZLAYERS, ...XLAYERS]) {
      for (const c of (L.axis === 'z' ? ZLINES : XLINES)) {
        const a = L.axis === 'z' ? CZ0 - railOff(L.k) : CX0 - railOff(L.k), line = addLine(L.axis, L.k, c, a, -a, L.y + rng.f(-0.12, 0.12));
        lines.push(line);
        for (const s of [a - 0.25, -a + 0.25]) {
          const p = line.pt(s, 0), out = Math.sign(s);
          posts.box(p[0] - 0.06, 4 * L.k, p[2] - 0.06, p[0] + 0.06, line.y0 + 0.35, p[2] + 0.06, '#8a6a5a', { skip: 'b' });
          posts.blob(p[0], line.y0 + 0.4, p[2], 0.08, 0, '#c09a6a');
          if (rng() < 0.4) cupOnBracket(p[0], 4 * L.k + 1.02, p[2], L.axis === 'x' ? out : 0, L.axis === 'z' ? out : 0);
        }
      }
    }
    const walk = addLine('x', 0, -19.4, -7.6, 9.8, 3.6, 6);
    for (const x of [-7.6, 9.8]) { posts.box(x - 0.07, 0, -19.47, x + 0.07, 3.85, -19.33, '#8a6a5a', { skip: 'b' }); posts.blob(x, 3.65, -19.4, 0.08, 0, '#c09a6a'); }
    yield 'idle: lines';
    const lineOf = (axis, c, k) => lines.find((l) => l.axis === axis && l.c === c && l.k === k);
    // the people the flight goes close past, each idle in their own way; a line set bouncing by a child
    const BOUNCE = { line: lineOf('z', -13.5, 2), A: 0.07 };
    const FEATURES = [
      { line: lineOf('x', 0.75, 2), s: -2.4, kind: 'hat', amp: 0.02, yaw: Math.PI },
      { line: lineOf('x', 0.75, 2), s: -7.0, kind: 'argue', amp: 0.015, yaw: 0 },
      { line: lineOf('x', 0.75, 2), s: -11.6, kind: 'empty', amp: 0, card: true, yaw: 0 },
      { line: BOUNCE.line, s: -0.6, kind: 'bounce', amp: 0.13, yaw: Math.PI / 2 },
      { line: lineOf('x', 0.75, 3), s: -16.0, kind: 'knit', amp: 0.01, yaw: Math.PI },
      { line: walk, s: -3.4, kind: 'readCup', amp: 0.03, yaw: Math.PI },
      { line: walk, s: 1.1, kind: 'sleepArm', amp: 0.025, yaw: Math.PI },
      { line: walk, s: 5.6, kind: 'dangle', amp: 0.03, yaw: Math.PI },
    ];

    // ---- two hundred hammocks: those people, then slots along the lines, none where the flight goes
    const fly = path.points(0.25);
    yield 'idle: flight points';
    const BOOK = { x: 4.4, z: -0.1, line: XLINES[2] };
    const slots = [];
    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      if (li % 12 === 11) yield 'idle: slots ' + li;
      const lo = line.axis === 'z' ? CZ0 + 1.9 : HAM_X0 + 1.9, hi = line.axis === 'z' ? CZ1 - 1.9 : HAM_X1 - 1.9, pitch = line.axis === 'z' ? 4.05 : 4.2;
      const n = Math.floor((hi - lo) / pitch) + 1, off = lo + (hi - lo - (n - 1) * pitch) / 2;
      for (let i = 0; i < n; i++) {
        const s = off + i * pitch + rng.f(-0.2, 0.2), p = line.pt(s, line.at(s));
        if (FEATURES.some((f) => f.line === line && Math.abs(f.s - s) < 3.9)) continue;
        const book = line.axis === 'x' && line.k === 4 && line.c === BOOK.line && Math.abs(s - BOOK.x) < 2.2;
        if (line.axis === 'x' && line.c === BOOK.line && line.k < 4 && Math.abs(s - 3.7) < 2.6) continue;     // the book's way down
        let clear = true, near = 1e9;
        const zl = line.axis === 'z';
        for (let j = 0; j < fly.length; j++) {
          const q = fly[j], ex = q.x - p[0], ey = q.y - p[1], ez = q.z - p[2], dl = zl ? ez : ex, dc = zl ? ex : ez;
          if (dl < TIE + 0.7 && dl > -TIE - 0.7 && dc < HW + 0.85 && dc > -HW - 0.85 && ey > -2.3 && ey < 0.8) { clear = false; break; }
          const d2 = ex * ex + ey * ey + ez * ez; if (d2 < near) near = d2;
        }
        if (clear) slots.push({ line, s, p: book ? line.pt(BOOK.x, line.at(BOOK.x)) : p, book, near: Math.sqrt(near) });
      }
    }
    yield 'idle: slots';
    for (const q of fly) for (const l of [...lines, walk]) { const d = l.axis === 'z' ? Math.hypot(q.x - l.c, q.y - l.at(q.z)) : Math.hypot(q.z - l.c, q.y - l.at(q.x)); const inside = l.axis === 'z' ? q.z > l.a && q.z < l.b : q.x > l.a && q.x < l.b; if (inside && d < 0.7) { console.warn('[yarrow-idle] the flight passes a line', l.axis, l.c, l.k, q.toArray().map((v) => v.toFixed(1)).join(',')); break; } }
    yield 'idle: lines checked';
    // keep the book's hammock and every one the flight comes near; make up two hundred from the rest at random
    const FILL = 200 - FEATURES.length;
    const chosen = slots.filter((s) => s.book || s.near < 7), rest = slots.filter((s) => !(s.book || s.near < 7));
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    while (chosen.length < FILL && rest.length) chosen.push(rest.pop());
    chosen.length = Math.min(chosen.length, FILL);
    if (chosen.length < FILL) console.warn('[yarrow-idle] only', chosen.length + FEATURES.length, 'hammocks');
    const MIX = { sleepArm: 27, sleepBook: 14, sleepBlanket: 16, hat: 18, read: 23, readCup: 10, side: 26, dangle: 20, two: 10, argue: 4, sit: 14, child: 8, empty: 2 };   // 192; 3 free in all
    const kinds = [];
    for (const k in MIX) for (let i = 0; i < MIX[k]; i++) kinds.push(k);
    for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
    const bi = chosen.findIndex((s) => s.book);
    if (bi >= 0 && kinds[bi] !== 'sleepArm') { const j = kinds.indexOf('sleepArm'); [kinds[bi], kinds[j]] = [kinds[j], kinds[bi]]; }      // the arm that let the book go
    const byKind = {};
    const hair = () => FOLK_HAIR[rng() < 0.18 ? 7 + Math.floor(rng() * 2) : Math.floor(rng() * 7)];
    const dress = (it) => ({
      cloth: CLOTHS[Math.floor(rng() * CLOTHS.length)], cloth2: ACCENT[Math.floor(rng() * ACCENT.length)], stripes: rng() < 0.42 ? 2 + Math.floor(rng() * 4) : 0,
      top: TOPS[Math.floor(rng() * TOPS.length)], legs: FOLK_LEGS[Math.floor(rng() * FOLK_LEGS.length)], skin: FOLK_SKIN[Math.floor(rng() * FOLK_SKIN.length)], hair: hair(), ...it,
    });
    const hang = (line, s, kind, o = {}) => {
      const p = line.pt(s, line.at(s)), Lc = { sit: 0.82, two: 1.12, child: 1.05, empty: 0.9, argue: 0.85, bounce: 0.8 }[kind] || rng.f(0.95, 1.08);
      const rate = Math.sqrt(gAt(p[1] - Lc) / Lc - (line.axis === 'z' ? W * W : 0));
      const amp = o.amp !== undefined ? o.amp : rng() < 0.12 ? rng.f(0.07, 0.12) : 0.012 + 0.05 * rng() * rng();
      const bounce = line === BOUNCE.line ? BOUNCE.A * Math.sin(Math.PI * (s - line.a) / (line.b - line.a)) : 0;
      const yaw = (line.axis === 'z' ? -Math.PI / 2 : 0) + (o.yaw !== undefined ? o.yaw : rng() < 0.5 ? Math.PI : 0);
      const it = dress({ p, yaw, amp, rate, phase: rng() * 6.283, bounce });
      (byKind[kind] = byKind[kind] || []).push(it);
      return it;
    };
    chosen.forEach((sl, i) => hang(sl.line, sl.s, kinds[i % kinds.length], sl.book ? { amp: 0.02 } : {}));
    for (const f of FEATURES) f.it = hang(f.line, f.s, f.kind, { amp: f.amp, yaw: f.line.axis === 'z' ? (f.yaw || 0) + Math.PI / 2 : f.yaw });
    yield 'idle: hammocks placed';
    // the card pinned to the empty one; the warden on the terrace opposite the knitter, watching
    {
      const f = FEATURES.find((q) => q.card), y = f.line.at(f.s) + clothY(0, HW) - 0.12;
      deck.sign(['Back at four.', 'Do not improve', 'my hammock.'], { at: [f.s + 0.25, y, f.line.c - HW - 0.02], n: [0, -1], w: 0.42, h: 0.3, style: 'card', font: 'hand', ground: '#f6eedc', ink: '#3a2a3a' });
      const kn = FEATURES.find((q) => q.kind === 'knit'), wx = kn.s - 0.4, wz = CZ1 + railOff(3) + 0.55;
      // a high chair, like a bathing warden's, so as to see over the planters
      const wg = deck.bucket(wx, wz, 'warden chair').g, yaw = Math.atan2(kn.s - wx, kn.line.c - wz), fy = 4 * 3, sh = 1.25;
      wg.at(wx, fy, wz, yaw);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) wg.box(sx * 0.3 - 0.03, 0, sz * 0.3 - 0.03, sx * 0.3 + 0.03, sh, sz * 0.3 + 0.03, '#d8c8b0', { skip: 'b' });
      for (const y of [0.45, 0.85]) wg.box(-0.33, y, 0.27, 0.33, y + 0.04, 0.33, '#d8c8b0');
      wg.box(-0.3, sh, -0.3, 0.3, sh + 0.05, 0.3, '#b89a7a').box(-0.3, sh + 0.05, -0.32, 0.3, sh + 0.6, -0.27, '#b89a7a');
      wg.pop();
      deck.people([{ p: [wx, fy + sh + 0.05, wz], sit: true, yaw, color: '#4a2f5a' }]);
      deck.sign('Warden', { at: [wx + Math.sin(yaw) * 0.34, 4 * 3 + 0.66, wz + Math.cos(yaw) * 0.34], n: [Math.sin(yaw), Math.cos(yaw)], w: 0.5, h: 0.14, style: 'plate', ground: '#efe2d6', ink: '#5a2a3a' });
    }
    // people lying in the net, and asleep on benches along the terraces
    const net = [];
    for (let i = 0, n = 0; i < 60 && n < 9; i++) {
      const x = rng.f(NET.x0 + 2, NET.x1 - 2), z = rng.f(NET.z0 + 2, NET.z1 - 2);
      if (Math.hypot(x - CLK.x, z - CLK.z) < NET.hole + 1.5 || fly.some((q) => Math.hypot(q.x - x, q.z - z) < 2.5)) continue;
      net.push({ p: [x, netY(x, z) - 0.02, z], yaw: rng() * 6.283, amp: 0, rate: 0, phase: 0, cloth: '#ffffff', cloth2: '#ffffff', stripes: 0, top: TOPS[Math.floor(rng() * TOPS.length)], legs: FOLK_LEGS[Math.floor(rng() * 8)], skin: FOLK_SKIN[Math.floor(rng() * 6)], hair: hair(), kind: rng() < 0.6 ? 'bare' : 'bareSide' });
      n++;
    }
    for (const [side, k, at] of [['back', 2, -9], ['back', 3, 12], ['spin', 2, 6], ['spin', 4, -10], ['anti', 3, 4], ['front', 3, -12], ['spin', 1, 12]]) {
      const run = court.sideRun(side, k, railOff(k) + 3.3), p = run.pt(run.u(at), 0, 0);
      if (!deck.clear(p[0], p[1] + 1, p[2], 2)) continue;
      deck.put('benchLong', { p, yaw: run.yaw, color: '#a88a8a' });
      net.push({ p: [p[0], p[1] + 0.33, p[2]], yaw: run.yaw, amp: 0, rate: 0, phase: 0, cloth: '#ffffff', cloth2: '#ffffff', stripes: 0, top: TOPS[Math.floor(rng() * TOPS.length)], legs: FOLK_LEGS[Math.floor(rng() * 8)], skin: FOLK_SKIN[Math.floor(rng() * 6)], hair: hair(), kind: 'bare' });
    }
    for (const it of net) (byKind[it.kind] = byKind[it.kind] || []).push(it);
    for (const pose of ['sleep', 'armOut', 'hat', 'read', 'side', 'dangle', 'hold']) for (const c of CASTS) { figureTris(c, 1, pose); yield 'idle: pose ' + pose + ' ' + c; }
    figureTris('c1', 1, 'curl');
    const hmat = hammockMaterial(deck), hb = new Sphere(frame.point(0, 12, 0), 60), hms = [];
    let nH = 0;
    for (const kind in byKind) {
      hms.push(hammockMesh(variantGeo(kind, makeRng('idle-' + kind)), hmat, byKind[kind], hb));
      if (kind !== 'bare' && kind !== 'bareSide') nH += byKind[kind].length;
      yield 'idle: hammock ' + kind;
    }

    // ---- the net, its padded edge on short posts, the round hole where the clock hangs; signs at its edges
    {
      const g = deck.bucket(0, 0, 'net').g, pad = '#b08a8a';
      const edge = [[NET.x0, NET.z0], [NET.x1, NET.z0], [NET.x1, NET.z1], [NET.x0, NET.z1], [NET.x0, NET.z0]];
      for (let i = 0; i < 4; i++) {
        const [ax, az] = edge[i], [bx, bz] = edge[i + 1], len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / 4));
        g.tube([[ax, NET.edge, az], [bx, NET.edge, bz]], 0.06, 6, pad);
        for (let j = 0; j < n; j++) { const x = ax + (bx - ax) * j / n, z = az + (bz - az) * j / n; g.box(x - 0.05, 0, z - 0.05, x + 0.05, NET.edge, z + 0.05, '#7a5a5a', { skip: 'b' }); }
      }
      const hole = [];
      for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, x = CLK.x + Math.cos(a) * NET.hole, z = CLK.z + Math.sin(a) * NET.hole; hole.push([x, netY(x, z), z]); }
      g.tube(hole, 0.045, 5, pad);
      // the dial under the clock: the diagonal it was let go on, the other diagonal, the widest it opens
      g.cyl(CLK.x, 0, CLK.z, 1.6, 1.6, 0.04, 28, '#e9dccf', { smooth: false });
      for (const s of [1, -1]) g.at(CLK.x, 0.045, CLK.z, s * Math.PI / 4).box(-0.012, 0, -1.7, 0.012, 0.004, 1.7, s > 0 ? '#7a4a5a' : '#a88aa0').pop();
      const circ = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 6.2832; circ.push([CLK.x + Math.cos(a) * CLK.A, 0.05, CLK.z + Math.sin(a) * CLK.A]); }
      g.tube(circ, 0.01, 3, '#7a4a5a');
      g.box(CLK.x - 0.03, 0, CLK.z - 2.0, CLK.x + 0.03, 1.0, CLK.z - 1.94, '#6a5458');
    }
    const t3 = (m) => { const s = CLK_T0 + m * 60; return s; };
    const hm = (sec) => { const m = 10 + Math.round(sec / 60); return '3.' + String(m).padStart(2, '0'); };
    const Tb = 2 * Math.PI / (WZ - WX);
    deck.sign(['The Lazy Clock', 'A line at 3.10.', 'Widest at ' + hm(Tb / 4) + '.', 'The other line ' + hm(Tb / 2) + '.', 'A line again ' + hm(Tb) + '.', 'Nobody is to push it.'], { at: [CLK.x, 1.42, CLK.z - 1.99], n: [0, -1], w: 0.82, h: 0.92, style: 'chalk' });
    deck.sign(['The net hangs ' + DRIFT.toFixed(1) + ' m anti', 'of the hammocks. A book', 'from the top lands there.', 'We checked.'], { at: [-0.9, 0.75, NET.z0 - 0.1], n: [0, -1], w: 1.05, h: 0.72, style: 'paper', font: 'cond', font2: 'hand', head: false });
    deck.sign(['The net hangs ' + DRIFT.toFixed(1) + ' m anti', 'of the hammocks. A book', 'from the top lands there.', 'We checked.'], { at: [-0.9, 0.75, NET.z0 - 0.05], n: [0, 1], w: 1.05, h: 0.72, style: 'paper', font: 'cond', font2: 'hand', head: false });      // and on its back, for the hammocks
    deck.sign(['No net this side.', 'Nothing lands here.'], { at: [(NET.x1 + CX1) / 2, 0.012, -6], up: -Math.PI / 2, w: 2.4, h: Math.min(1.1, CX1 - NET.x1 - 0.2), style: 'chalk', ground: '#d8c0b8', ink: '#5a3a4a' });
    void t3;
    // words hung on the rails, facing into the court: what people here think of the place
    const railSign = (side, k, at, lines, o = {}) => {
      const r = railOff(k), n = side === 'back' ? [0, -1] : side === 'front' ? [0, 1] : side === 'spin' ? [-1, 0] : [1, 0];
      const p = side === 'back' ? [at, 0, CZ1 + r] : side === 'front' ? [at, 0, CZ0 - r] : side === 'spin' ? [CX1 + r, 0, at] : [CX0 - r, 0, at];
      deck.sign(lines, { at: [p[0] + n[0] * 0.06, 4 * k + (o.y || 0.15), p[2] + n[1] * 0.06], n, w: o.w || 2.2, h: o.h || 0.95, style: o.style || 'board', font: o.font, font2: o.font2, ground: o.ground, ink: o.ink });
    };
    railSign('back', 1, 4.5, ['Make it twice.', 'Elsewhere.'], { font: 'italic', ground: '#5a4458', ink: '#f2dcc8' });
    railSign('back', 2, -8, ['Is tea making?', 'Committee: no.', 'Some of us: yes.'], { style: 'chalk' });
    railSign('back', 3, 11, ['Quiet, please.', 'Somebody up here is', 'thinking about joinery.'], { style: 'paper', font: 'hand', font2: 'hand', head: false });
    railSign('spin', 2, -9.5, ['The lamps stay at', 'late afternoon.', 'Voted, 412 to 9.'], { ground: '#efe2d6', ink: '#5a2a3a' });
    railSign('spin', 3, 6.5, ['The nine would like', 'a dawn. They may', 'go and find one.'], { style: 'chalk' });
    railSign('anti', 2, -10, ['Hammock 61:', 'your sock is at the desk.'], { style: 'paper', font: 'hand', font2: 'hand' });
    railSign('front', 2, -9, ['Snoring is not making.', 'Ask the warden.'], { style: 'chalk' });
    railSign('anti', 4, 7, ['Nobody has ever', 'finished anything here.', 'We are very proud.'], { font: 'serif', ground: '#3a3a52', ink: '#ecdcd8' });
    yield 'idle: net and words';

    // ---- people round the court: on the walk under the first terrace, along every terrace with tea, a trolley of it
    for (let i = 0; i < 26; i++) {
      const side = ['front', 'back', 'anti', 'spin'][i % 4], run = court.sideRun(side, 0, rng.f(1.2, 3.8)), half = (side === 'back' || side === 'front' ? CX1 : CZ1) - 1;
      const p = run.pt(rng.f(-half, half), 0, 0);
      if (!deck.clear(p[0], 1.2, p[2], 1.6)) continue;
      if (rng() < 0.45) deck.knot(p[0], 0, p[2], 2 + Math.floor(rng() * 2), rng);
      else { deck.put(rng() < 0.5 ? 'armchair' : 'chair', { p, yaw: run.yaw + Math.PI + rng.f(-0.4, 0.4), color: IDLE.doors[Math.floor(rng() * 8)] }); if (rng() < 0.8) deck.people([{ p: [p[0], 0.46, p[2]], sit: true, yaw: run.yaw + rng.f(-0.4, 0.4), color: TOPS[Math.floor(rng() * TOPS.length)] }]); }
    }
    for (let k = 1; k <= 5; k++) for (const side of ['front', 'back', 'anti', 'spin']) {
      const run = court.sideRun(side, k, railOff(k) + 2.4), half = (side === 'back' || side === 'front' ? CX1 : CZ1) + railOff(k) + 1;
      deck.walkersAlong({ from: run.pt(-half, 0, 0), to: run.pt(half, 0, 0), n: 2 + (k % 2), speed: 0.75, spread: 0.3, rng });
    }
    for (const [k, side, ph] of [[2, 'back', 0.3], [4, 'spin', 0.7]]) {
      const run = court.sideRun(side, k, railOff(k) + 3.4), half = (side === 'back' ? CX1 : CZ1) + railOff(k), a = run.pt(-half, 0, 0), b = run.pt(half, 0, 0), len = 2 * half, sp = 0.45;
      deck.put('cart', { p: a, yaw: run.yaw - Math.PI / 2, drift: [(b[0] - a[0]) / len * sp, 0, (b[2] - a[2]) / len * sp, len / sp], phase: ph, color: '#c8a0a0' });
    }
    // tea: trolleys parked on the terraces with urns that steam, and people carrying trays of it
    {
      const g = deck.bucket(0, 12, 'tea').g;
      const trolley = (x, y, z, yaw) => {
        g.at(x, y, z, yaw);
        for (const h of [0.26, 0.78]) g.box(-0.45, h, -0.28, 0.45, h + 0.04, 0.28, '#a87a6a', { top: '#b88a78' });
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.box(sx * 0.42 - 0.015, 0.08, sz * 0.25 - 0.015, sx * 0.42 + 0.015, 0.82, sz * 0.25 + 0.015, '#6a5a58'); g.blob(sx * 0.42, 0.05, sz * 0.25, 0.05, 0, '#3a3236'); }
        g.cyl(0.18, 0.82, 0, 0.13, 0.13, 0.36, 12, '#c8a070').cyl(0.18, 1.18, 0, 0.13, 0.05, 0.07, 12, '#b08a5a').blob(0.18, 1.27, 0, 0.03, 0, '#3a3236');
        g.box(0.3, 0.88, -0.015, 0.36, 0.91, 0.015, '#5a4a40');
        for (let i = 0; i < 6; i++) { const cx = -0.32 + (i % 3) * 0.1, cz = i < 3 ? -0.08 : 0.08; g.cyl(cx, 0.82, cz, 0.04, 0.045, 0.075, 8, '#efe6dc', { smooth: false }); }
        g.cyl(-0.1, 0.3, 0, 0.12, 0.12, 0.2, 10, '#efe6dc', { smooth: false });
        g.pop();
        const sx = x + Math.cos(yaw) * 0.18, sz = z - Math.sin(yaw) * 0.18;
        deck.glow(Array.from({ length: 6 }, (_, i) => ({ p: [sx, y + 1.3, sz], color: '#fff4ea', power: 0.1, size: 0.32, move: [rng.f(-0.02, 0.02), 0.17, rng.f(-0.02, 0.02)], loop: 3.4, phase: i / 6 })));
      };
      const tray = (x, y, z, yaw) => {
        g.at(x, y, z, yaw).box(-0.2, 0, -0.14, 0.2, 0.02, 0.14, '#8a6a58');
        g.cyl(-0.07, 0.02, 0, 0.075, 0.06, 0.13, 10, '#e6dcd0', { smooth: false }).box(-0.165, 0.07, -0.012, -0.135, 0.11, 0.012, '#e6dcd0');
        for (const cz of [-0.07, 0.07]) g.cyl(0.11, 0.02, cz, 0.04, 0.045, 0.07, 8, '#efe6dc', { smooth: false });
        g.pop();
      };
      for (const [side, k, at, turn] of [['back', 1, -4, 0], ['anti', 2, -6, 0], ['anti', 3, 5, 0], ['back', 3, 8, 0], ['spin', 4, 6, 0], ['front', 2, 6, 0]]) {
        const run = court.sideRun(side, k, railOff(k) + 3.0), p = run.pt(run.u(at), 0, 0);
        if (!deck.clear(p[0], p[1] + 1, p[2], 1.5)) continue;
        trolley(p[0], p[1], p[2], run.yaw + turn);
        const q = run.pt(run.u(at) + 0.9, 0, 0);
        deck.people([{ p: q, yaw: run.yaw + Math.PI / 2, color: TOPS[Math.floor(rng() * TOPS.length)] }]);
      }
      for (const [side, k, at] of [['back', 2, 3], ['anti', 1, -2], ['spin', 2, -4], ['front', 3, -4], ['back', 4, -12], ['anti', 4, -9], ['spin', 3, 12]]) {
        const run = court.sideRun(side, k, railOff(k) + 1.7), p = run.pt(run.u(at), 0, 0);
        if (!deck.clear(p[0], p[1] + 1, p[2], 1.2)) continue;
        const yaw = run.yaw + (rng() < 0.5 ? Math.PI / 2 : -Math.PI / 2);
        deck.people([{ p, yaw, color: TOPS[Math.floor(rng() * TOPS.length)] }]);
        tray(p[0] + Math.sin(yaw) * 0.34, p[1] + 1.0, p[2] + Math.cos(yaw) * 0.34, yaw);
      }
    }
    yield 'idle: people';

    // ---- the round door on the top terrace, and the short way out beyond it, lit warm
    {
      const g = deck.bucket(GX, GZ, 'gate').g, R0 = 1.4, z0 = GZ - 1.7, z1 = GZ + 1.7, y0 = 20, y1 = 23, cy = GY, wall = '#e6d0c4', N = 48;
      const edgePt = (a) => { const dz = Math.cos(a), dy = Math.sin(a), tz = dz > 0 ? (z1 - GZ) / dz : dz < 0 ? (z0 - GZ) / dz : 1e9, ty = dy > 0 ? (y1 - cy) / dy : dy < 0 ? (y0 - cy) / dy : 1e9, t = Math.min(tz, ty); return [GZ + dz * t, cy + dy * t, t === tz ? 'z' : 'y']; };
      const corner = (a, b) => [a[2] === 'z' ? a[0] : b[0], a[2] === 'y' ? a[1] : b[1]];
      for (let i = 0; i < N; i++) {
        const a0 = i / N * 6.2832, a1 = (i + 1) / N * 6.2832, c0 = [GZ + Math.cos(a0) * R0, cy + Math.sin(a0) * R0], c1 = [GZ + Math.cos(a1) * R0, cy + Math.sin(a1) * R0], e0 = edgePt(a0), e1 = edgePt(a1);
        for (const [x, s] of [[GX, -1], [GX + 0.3, 1]]) {
          const P = (q) => [x, q[1], q[0]], quad = [P(c0), P(e0), P(e1), P(c1)];
          if (s < 0) g.quad(quad[0], quad[1], quad[2], quad[3], wall); else g.quad(quad[3], quad[2], quad[1], quad[0], wall);
          if (e0[2] !== e1[2]) { const cn = corner(e0, e1); if (s < 0) g.tri(P(e0), P([cn[0], cn[1]]), P(e1), wall); else g.tri(P(e1), P([cn[0], cn[1]]), P(e0), wall); }
        }
        g.quad([GX, c1[1], c1[0]], [GX + 0.3, c1[1], c1[0]], [GX + 0.3, c0[1], c0[0]], [GX, c0[1], c0[0]], '#d8b8a8');
      }
      const ringPts = []; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832; ringPts.push([GX - 0.04, cy + Math.sin(a) * (R0 + 0.04), GZ + Math.cos(a) * (R0 + 0.04)]); }
      g.tube(ringPts, 0.08, 8, '#c8906e', { emit: 0.15 });
      // beyond: a short warm passage, a lamp, and a stair going down at its end
      const X1 = GX + 6;
      g.floor(GX + 0.3, z0 + 0.2, X1, z1 - 0.2, y0 + 0.01, '#b89a90');
      g.floor(GX + 0.3, z0 + 0.2, X1, z1 - 0.2, y1 - 0.1, '#f2dcc8', { down: true, emit: 0.5 });
      g.quad([GX + 0.3, y0, z0 + 0.2], [X1, y0, z0 + 0.2], [X1, y1, z0 + 0.2], [GX + 0.3, y1, z0 + 0.2], '#f0d0bc', 0.12);
      g.quad([X1, y0, z1 - 0.2], [GX + 0.3, y0, z1 - 0.2], [GX + 0.3, y1, z1 - 0.2], [X1, y1, z1 - 0.2], '#f0d0bc', 0.12);
      g.quad([X1, y0, z1 - 0.2], [X1, y0, z0 + 0.2], [X1, y1, z0 + 0.2], [X1, y1, z1 - 0.2], '#ffd8b8', 0.3);
      for (const x of [GX + 1.5, GX + 4]) { g.cube(x, y1 - 0.14, GZ, 0.5, 0.06, 0.5, '#fff0dc', { emit: 4 }); deck.glow([{ p: [x, y1 - 0.25, GZ], color: '#ffd2a8', power: 2.2, size: 1.0 }]); }
      deck.sign('Back to work', { at: [GX - 0.03, 23.48, GZ], n: [-1, 0], w: 2.1, h: 0.4, style: 'board', font: 'italic', ground: '#5a4458', ink: '#f6dcc0' });
    }
    yield 'idle: door';

    // ---- the Lazy Clock's lamp, which moves, and its light
    const bobLat = deck.lattice({ origin: [CLK.x, CLK.bob, CLK.z], spacing: [1, 1], count: [1, 1], color: '#ffc890', power: 1.1, reach: 2.4 });
    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group);
    for (const m of hms) scene.add(m);
    scene.add(netMesh(deck));
    const lm = lineMesh(deck, [...segs, { a: [CLK.x, CLK.hook, CLK.z], b: [CLK.x, CLK.bob, CLK.z], w: 0.012, k: 0.7 }], '#e6d4bc');
    scene.add(lm.mesh);
    const CI = segs.length;
    const bg = new Geo({ maxSeg: 8 });
    bg.blob(CLK.x, CLK.bob, CLK.z, 0.2, 1, '#ffd8b0', { emit: 0.85, shadeBottom: 1 }).cyl(CLK.x, CLK.bob + 0.15, CLK.z, 0.09, 0.05, 0.1, 8, '#c09a6a', { smooth: false });
    bg.cyl(CLK.x, CLK.hook - 0.05, CLK.z, 0.12, 0.2, 0.05, 10, '#c09a6a', { smooth: false });
    const bob = bg.mesh(deck.lit, frame); bob.matrixAutoUpdate = false; scene.add(bob);
    const bobGlow = glowPoints([{ p: [CLK.x, CLK.bob, CLK.z], color: '#ffc890', power: 1.3, size: 0.9 }], { bend: frame, minPx: 1.4, maxPx: 160, soft: 1.8 });
    bobGlow.matrixAutoUpdate = false; scene.add(bobGlow);
    // the book, which slips out of a top hammock and falls (worked out in the header)
    const B0 = [BOOK.x, BOOK_Y, BOOK.z], book = new Geo({ maxSeg: 8 });
    book.box(B0[0] - 0.08, B0[1] - 0.015, B0[2] - 0.11, B0[0] + 0.08, B0[1] + 0.015, B0[2] + 0.11, '#f0e6d4').box(B0[0] - 0.085, B0[1] + 0.015, B0[2] - 0.115, B0[0] + 0.085, B0[1] + 0.022, B0[2] + 0.115, '#b04858').box(B0[0] - 0.085, B0[1] - 0.022, B0[2] - 0.115, B0[0] + 0.085, B0[1] - 0.015, B0[2] + 0.115, '#b04858');
    const bookM = book.mesh(deck.lit, frame); bookM.matrixAutoUpdate = false; bookM.visible = false; scene.add(bookM);
    const Bi0 = new Matrix4().copy(frame.stand(B0[0], B0[2], { h: B0[1] })).invert(), Bi1 = new Matrix4().copy(frame.stand(CLK.x, CLK.z, { h: CLK.bob })).invert();
    const _m = new Matrix4(), _r = new Matrix4(), gB = gAt((BOOK_Y + NET_MID) / 2), TB = 48.6;
    const clockAt = (t) => { const s = CLK_T0 + t, x = CLK.A * Math.cos(WX * s), z = CLK.A * Math.cos(WZ * s); return [x, (x * x + z * z) / (2 * CLK.L), z]; };
    console.log('[yarrow-idle] hammocks', nH, 'kinds', Object.keys(byKind).map((k) => k + ' ' + byKind[k].length).join(', '), '| book falls', BOOK_T.toFixed(2), 's, lands', DRIFT.toFixed(2), 'm anti | clock', (2 * Math.PI / WZ).toFixed(2), (2 * Math.PI / WX).toFixed(2), 's, figure', (Tb / 60).toFixed(1), 'min');
    const look = { exposure: 1.22, bloom: 0.2, threshold: 1.0, saturation: 1.02, vignette: 0.45, contrast: 1.03, gain: [1.02, 0.99, 1.0] };
    const update = (t) => {
      deck.tick(t);
      const [dx, dy, dz] = clockAt(t), bx = CLK.x + dx, by = CLK.bob + dy, bz = CLK.z + dz;
      _m.copy(frame.stand(bx, bz, { h: by })).multiply(Bi1);
      bob.matrix.copy(_m); bobGlow.matrix.copy(_m); bob.matrixWorldNeedsUpdate = true; bobGlow.matrixWorldNeedsUpdate = true;
      lm.set(CI, [CLK.x, CLK.hook, CLK.z], [bx, by + 0.2, bz]);
      deck.rig.setLattice(bobLat, { origin: [bx, by - 0.1, bz], spacing: [1, 1], count: [1, 1], color: '#ffc890', power: 1.1 * deck.level, reach: 2.4 });
      // the line the child keeps bouncing: its first mode, both ends tied
      { const L = BOUNCE.line, bs = BOUNCE.A * Math.sin(BOUNCE_W * t), len = L.b - L.a; for (let j = 0; j < L.n; j++) { const s0 = L.a + len * j / L.n, s1 = L.a + len * (j + 1) / L.n; lm.set(L.si + j, L.pt(s0, L.at(s0) + bs * Math.sin(Math.PI * j / L.n)), L.pt(s1, L.at(s1) + bs * Math.sin(Math.PI * (j + 1) / L.n))); } }
      const tau = t - TB;
      if (tau < 0) { bookM.visible = false; return; }
      const tt = Math.min(tau, BOOK_T * 1.2), x = B0[0] - W * gB * tt ** 3 / 3;
      let y = B0[1] - 0.5 * gB * tt * tt;
      const floorY = netY(x, B0[2]) + 0.03, landed = y <= floorY;
      if (landed) y = floorY;
      const spin = landed ? 0.0 : 3.1 * Math.min(tau, BOOK_T);
      _r.makeRotationZ(landed ? 0 : spin).multiply(new Matrix4().makeRotationX(landed ? 0 : spin * 0.37));
      bookM.matrix.copy(frame.stand(x, B0[2], { h: y })).multiply(_r).multiply(Bi0); bookM.matrixWorldNeedsUpdate = true;
      bookM.visible = true;
    };
    update(0);
    return {
      scene, path, deck, near: 0.1, far: 420, look,
      portal: { rim: false, mist: '#f2d2c4' },
      update,
    };
  },
};
