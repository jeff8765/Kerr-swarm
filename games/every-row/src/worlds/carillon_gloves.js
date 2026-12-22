// Carillon, Bell Row: the glove choir of Rounds, in the week of the Passing. Carillon is the drum of choirs: every
// block has one, a round is sung at every naming, and two thousand people sing to a passing raft (wander-year.md, Day
// 140; open-drums.md, Culture). In a drum of two hundred million a few hundred thousand hear none of it, and they have
// made the thing their own: a choir that signs. Tonight it signs the piece the big choirs are sending to Selkie, in
// four parts a bar apart, so the hands make the round the voices make: a shape made at one side of the stage crosses
// it like a wave. The house knows the piece and signs along; at the end the clapping is hands held up and shaken.
//
// y = 0 is the floor of deck 210 (radius 2,164 m), the foyer's floor and the top of the house. The house rakes down
// eight rows to y = -3.2, and the stage stands at y = -2.4: the theatre is cut down through decks 209 and 208, and
// its felt ceiling hangs under deck 211 at y = 4.6.
//
// The sums.
//   - Deck 210 weighs 0.0572 squared x 2,164 = 7.08 m/s2, 0.72 g, and goes round at V = 0.0572 x 2,164 = 124 m/s.
//   - Air: sound runs about 1.8 times as fast in heliox, so every voice in Carillon sounds 12 log2(1.8) = 10.2
//     semitones higher than it would in old air (habitat-design.md). A hand does not care what the air is: this is
//     the one choir on Bell Row that would look the same anywhere. Nor does the drum's turning touch it: a glove
//     swept spinward at 1.5 m/s is pushed by 2 x 0.0572 x 1.5 = 0.17 m/s2, 2.4% of its weight, and nobody can see that.
//     An arm held up weighs 0.72 of what it would at home, which is why this choir's piece has long holds overhead.
//   - The gap: Selkie is about 2 AU off, 3.0e11 m, so light takes 998 s, 16.6 minutes, to get there and as long
//     back. An answer cannot begin less than 33.3 minutes after the piece is sent (wander-year.md, Method). The clock
//     over the stage stands at 33:00 while the piece is signed and starts to count down as the last part ends.
//   - The piece: four beats to a bar at 100 a minute, 2.4 s a bar, a phrase of eight bars (19.2 s), signed three
//     times by each part. Part one begins, and each of the others begins a bar after the one before: four parts, so
//     at any moment the stage shows four bars of the phrase at once, one to each part, and every shape crosses the
//     stage from the first part's side to the fourth's in three bars, about 1.6 m a second.
//
// The flight: in the lit foyer at eye height past the box office, the bill, the basket of gloves and two people
// talking in hands; through the felt curtain under the balcony, where the stage is a long way down and the gloves are
// in the dark; down the middle aisle over a house that is signing along; five seconds along the front of the choir at
// head height, close enough to see the cotton and the stitching; off the stage and along the front row of the house
// at head height, looking back at the faces of who came; up round the end of the stage and behind the back row as the
// parts finish one by one; looking out over the choir's shoulders as the house comes up violet and two hundred pairs
// of hands go up and shake; and down over the choir into the conductor's lamp, held between the conductor's hands.
//
// Invented here (the docs give Carillon its choirs, its rounds, its neighbourhood names, the Passing and Selkie's gap):
//   - the glove choir, its theatre on deck 210, the house of 208 seats and its balcony, the stage, the risers, the
//     felt, the near ultraviolet lamps, the desk lamps on rails in front of the singers, the clock over the stage, the
//     gloves handed out at the door and given back
//   - the signs themselves: the piece's eight bars are an invented phrase of hand shapes and paths (we, sing, across
//     the dark, far, you, wait, sing it back, home), not any real sign language; and the two kinds of clapping
//   - the board of words for the hearing at the side of the stage, and every line on it
//   - every word in the foyer: the box office and its pay what you can, the bill, the slate by the basket, the notice
//     to hearing guests, the ringers' notice and what is chalked under it, the week's tally on the board
//   - the people: the child in gloves too big, the man with one sleeve pinned, the singer in a chair, the one who has
//     lost the place, the visitors with programmes, the ringer in her leather gloves, the sleepers, the children
//   - that the choir's part one stands at the spinward side and the parts go round to the fourth at the anti side
import {
  Scene, Mesh, ShaderMaterial, InstancedBufferGeometry, InstancedBufferAttribute, BufferGeometry, Float32BufferAttribute, CanvasTexture, NoColorSpace,
  Vector3, Vector4, Quaternion, Matrix4, DoubleSide, Sphere,
} from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DEG } from '../kit/drum.js';
import { makeDeck, finish, PALETTES } from '../kit/deck.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, FOLK_LOD } from '../kit/mats.js';
import { Geo, shade, rgb } from '../kit/geo.js';
import { makeFolkKit, FOLK_SKIN } from '../kit/human.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';

// ---------------------------------------------------------------- the shape of the place
const DECKN = 210;
const YS = -2.4;                       // the stage floor
const ZLIP = -2.8;                     // the stage's front edge
const ZDRAPE = -9.6;                   // the black drape behind the choir
const XW = 9;                          // the side walls
const YC = 4.6;                        // the felt ceiling, over house and stage
const NROW = 8, ROW0Z = -1.3, ROWD = 0.92, ROW0Y = -3.2, ROWH = 0.4;   // the house: row i's tread is at y = ROW0Y + i ROWH, its seats at z = ROW0Z + i ROWD
const rowZ = (i) => ROW0Z + i * ROWD, rowY = (i) => ROW0Y + i * ROWH;
const ZCROSS = rowZ(NROW - 1) + ROWD / 2;   // the cross aisle at y = 0 behind the back row
const ZCURT = 7.0;                     // the felt curtain between foyer and house
const FOY = { x0: -4.2, x1: 4.2, z1: 17.6, h: 3.0 };
const SEAT_X = [];                     // seat places across a row: two blocks either side of the middle aisle
for (let i = 0; i < 13; i++) { SEAT_X.push(-(0.78 + i * 0.55)); SEAT_X.push(0.78 + i * 0.55); }
// the choir: four parts of fifteen, three rows of five on risers, part one at -x
const PARTS = 4, PER_ROW = 5, CROWS = 3, SPACING = 0.64, PART_PITCH = 3.85;
const rowCZ = (r, x) => -6.25 - r * 0.86 - 0.5 * (x / 8) * (x / 8);       // the risers bow a little toward the conductor
const rowCY = (r) => YS + r * 0.4;
const CONDUCTOR = [0.15, YS + 0.18, -3.75];        // on a low box, facing the choir
const LAMP = { p: [0.15, YS + 0.18 + 1.0, -4.1], n: new Vector3(0, 0.45, -1).normalize(), r: 0.11 };

// ---------------------------------------------------------------- the time of the piece
const BAR = 2.4, BEAT = BAR / 4, PHRASE = 8 * BAR, NREP = 3;
const T_HOME = 39;                     // flight seconds at which part one reaches the last bar's held pose
const TAU0 = (NREP - 1) * PHRASE + 7 * BAR - T_HOME;     // piece time at the start of the flight
const T_SENT = T_HOME + 3 * BAR + 0.5;                  // the fourth part has folded its hands: the piece is sent
const T_CLAP = T_SENT + 1.8;                            // the house's hands go up
const T_CHOIR_CLAP = T_CLAP + 2.2, T_CHOIR_DOWN = T_CLAP + 6.2;

// ---------------------------------------------------------------- hands: shapes, poses, the phrase
// A hand's pose: where its wrist is, relative to the middle of the shoulders, in metres for a figure of the kit's
// scale 1 (x = the figure's left, y = up, z = forward); which way its fingers point when straight (F) and which way
// its palm faces (N); and its shape: how far the thumb and each finger curl, how far they spread, and whether the
// fingers hook at the middle joints with the knuckles straight. Right-hand poses are written; the left mirrors them.
const SHAPES = {
  open: { c: [0.02, 0.0, 0.0, 0.04, 0.07], sp: 1.0, hk: 0 },
  relax: { c: [0.25, 0.2, 0.25, 0.3, 0.36], sp: 0.25, hk: 0.15 },
  flat: { c: [0.32, 0.0, 0.0, 0.0, 0.02], sp: 0.0, hk: 0 },
  cup: { c: [0.32, 0.36, 0.38, 0.4, 0.44], sp: 0.35, hk: 0.25 },
  fist: { c: [0.9, 1.0, 1.0, 1.0, 1.0], sp: 0.0, hk: 0 },
  point: { c: [0.85, 0.0, 1.0, 1.0, 1.0], sp: 0.0, hk: 0 },
  vee: { c: [0.85, 0.0, 0.0, 1.0, 1.0], sp: 2.3, hk: 0 },
  pinch: { c: [0.6, 0.62, 0.68, 0.72, 0.78], sp: 0.0, hk: 0.4 },
  steeple: { c: [0.15, 0.12, 0.12, 0.14, 0.16], sp: 0.6, hk: 0.12 },
  claw: { c: [0.3, 0.45, 0.45, 0.45, 0.45], sp: 0.85, hk: 1.0 },
};
const UP = [0, 1, 0], DN = [0, -1, 0], FW = [0, 0, 1], BK = [0, 0, -1];
const _m4 = new Matrix4(), _vx = new Vector3(), _vy = new Vector3(), _vz = new Vector3();
const nrm3 = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
// the turn that takes the glove's own frame (fingers +y, palm -z) to fingers along F with the palm facing N
function handQuat(F, N) {
  _vy.set(F[0], F[1], F[2]).normalize();
  _vz.set(-N[0], -N[1], -N[2]); _vz.addScaledVector(_vy, -_vz.dot(_vy));
  if (_vz.lengthSq() < 1e-6) _vz.set(0, 0, -1).addScaledVector(_vy, -_vy.z);
  _vz.normalize(); _vx.crossVectors(_vy, _vz);
  return new Quaternion().setFromRotationMatrix(_m4.makeBasis(_vx, _vy, _vz));
}
// a pose: P(x, y, z, F, N, shape, { fl: flutter of the fingers, 0..1 })
function P(x, y, z, F, N, shape, o = {}) { const s = SHAPES[shape]; return { p: [x, y, z], F: nrm3(F), N: nrm3(N), q: handQuat(F, N), c: s.c.slice(), sp: s.sp, hk: s.hk, fl: o.fl || 0 }; }
function mirror(a) {
  const F = [-a.F[0], a.F[1], a.F[2]], N = [-a.N[0], a.N[1], a.N[2]];
  return { p: [-a.p[0], a.p[1], a.p[2]], F, N, q: handQuat(F, N), c: a.c.slice(), sp: a.sp, hk: a.hk, fl: a.fl };
}
// rest poses, still: hands at the sides standing; in the lap, arms folded, holding a programme, sitting; hands up to clap
const REST = {
  side: P(-0.22, -0.53, 0.05, [0, -1, 0.08], [1, 0, 0], 'relax'),
  lap: P(-0.12, -0.4, 0.27, [0.35, -0.15, 1], DN, 'relax'),
  folded: P(0.1, -0.22, 0.17, [1, 0.1, 0.15], [0, -0.3, -1], 'relax'),
  prog: P(-0.13, -0.33, 0.3, [0.45, 0.25, 1], [0.35, 0.75, -0.3], 'cup'),
  clap: P(-0.27, 0.41, 0.2, [-0.18, 1, 0.08], [0, 0.1, 1], 'open'),
};
// The phrase, by bars: [beat within the bar, right hand, left hand (or null: the right mirrored), how it moves there:
// 'h' arrives and holds on the beat, 'f' flows on through]. Positions are kept within the arm's reach (half a metre
// from the shoulder at scale 1).
const IN = [1, 0.25, 0];
const circ = (deg) => { const a = deg * DEG, r = 0.26; return P(Math.cos(a) * r - 0.01, 0.06 + Math.sin(a) * r, 0.31, [Math.cos(a), Math.sin(a), 0.35], FW, 'open'); };
const PHRASE_BARS = [
  // 1. we: flat hands to the chest, then out and open, palms up, an offering
  [[0, P(-0.12, -0.13, 0.15, IN, BK, 'flat'), null, 'h'], [1, P(-0.11, -0.11, 0.155, IN, BK, 'flat'), null, 'h'],
    [2, P(-0.25, -0.06, 0.34, [-0.2, 0.35, 1], [0, 1, -0.3], 'cup'), null, 'f'], [3, P(-0.34, -0.03, 0.4, [-0.35, 0.2, 1], UP, 'open'), null, 'h']],
  // 2. sing: a pinch at the mouth that rises and opens; the other hand, palm up, follows a beat behind
  [[0, P(-0.05, 0.13, 0.17, [0.2, 1, 0.3], [0.3, 0, -1], 'pinch'), P(0.2, -0.12, 0.34, [0, 0.3, 1], UP, 'cup'), 'h'],
    [1, P(-0.13, 0.26, 0.28, [-0.1, 1, 0.4], [0, -0.1, 1], 'cup'), P(0.22, -0.02, 0.34, [0, 0.4, 1], UP, 'cup'), 'f'],
    [2, P(-0.26, 0.38, 0.3, [-0.3, 1, 0.2], [-0.2, 0.3, 1], 'open', { fl: 0.5 }), P(0.27, 0.14, 0.33, [0.2, 1, 0.4], [0, 0, 1], 'open'), 'f'],
    [3, P(-0.32, 0.42, 0.18, [-0.4, 1, 0], [0, 0.2, 1], 'open', { fl: 1 }), P(0.31, 0.3, 0.27, [0.3, 1, 0.1], [0, 0.1, 1], 'open', { fl: 0.6 }), 'h']],
  // 3. across the dark: flat hands together, palms down, sweep wide apart and close
  [[0, P(-0.07, 0.02, 0.42, FW, DN, 'flat'), null, 'h'], [1, P(-0.2, 0.03, 0.41, [-0.1, 0, 1], DN, 'flat'), null, 'f'],
    [2, P(-0.46, 0.02, 0.28, [-0.4, 0, 1], DN, 'flat'), null, 'h'], [3, P(-0.47, 0.0, 0.27, [-0.4, 0, 1], DN, 'fist'), null, 'h']],
  // 4. far: one hand points up and away while the other holds a fist at the chest; then two fingers, Selkie's width
  [[0, P(-0.2, 0.18, 0.4, [0, 0.6, 1], [1, 0, 0], 'point'), P(0.1, -0.12, 0.2, [-1, 0.2, 0], BK, 'fist'), 'h'],
    [1, P(-0.14, 0.33, 0.33, [0, 1, 0.5], [1, 0, 0], 'point'), P(0.1, -0.11, 0.2, [-1, 0.2, 0], BK, 'fist'), 'f'],
    [2, P(-0.12, 0.38, 0.3, [0, 1, 0.45], [1, 0, 0], 'point'), P(0.1, -0.11, 0.2, [-1, 0.2, 0], BK, 'fist'), 'h'],
    [3, P(-0.12, 0.38, 0.31, [0, 1, 0.4], FW, 'vee'), P(0.1, -0.1, 0.21, [-1, 0.2, 0], BK, 'fist'), 'h']],
  // 5. you, and a circle: open palms pushed out, then both hands draw one great circle and meet below
  [[0, P(-0.16, 0.2, 0.44, UP, FW, 'open'), null, 'h'], [1, circ(95), null, 'f'], [1.5, circ(125), null, 'f'], [2, circ(155), null, 'f'],
    [2.5, circ(185), null, 'f'], [3, circ(215), null, 'f'], [3.5, circ(245), null, 'f']],
  // 6. wait: fingertips meet and tap, the gap; then the hands part, palms up
  [[0, P(-0.04, 0.0, 0.32, [0.6, 0.8, 0.25], [1, 0, 0.1], 'steeple'), null, 'h'], [1, P(-0.04, -0.03, 0.33, [0.6, 0.8, 0.25], [1, 0, 0.1], 'steeple', { fl: 0.35 }), null, 'h'],
    [2, P(-0.04, -0.05, 0.34, [0.6, 0.8, 0.25], [1, 0, 0.1], 'steeple', { fl: 0.35 }), null, 'h'], [3, P(-0.21, -0.1, 0.4, [-0.15, 0.15, 1], UP, 'open'), null, 'h']],
  // 7. sing it back: both hands high and open, fluttering, then turned to the chest and drawn home
  [[0, P(-0.22, 0.44, 0.2, [-0.15, 1, 0.1], [0, 0.15, 1], 'open', { fl: 0.3 }), null, 'h'], [1, P(-0.23, 0.45, 0.2, [-0.15, 1, 0.1], [0, 0.15, 1], 'open', { fl: 1 }), null, 'h'],
    [2, P(-0.18, 0.3, 0.32, [-0.1, 1, 0.2], BK, 'cup'), null, 'f'], [3, P(-0.1, 0.02, 0.2, [0.6, 0.7, 0], BK, 'flat'), null, 'h']],
  // 8. home: the hands crossed on the chest, held; then down and open, ready to begin again
  [[0, P(0.07, -0.09, 0.15, [0.8, 0.55, 0], BK, 'flat'), P(-0.07, -0.05, 0.19, [-0.8, 0.55, 0], BK, 'flat'), 'h'],
    [1, P(0.07, -0.09, 0.15, [0.8, 0.55, 0], BK, 'flat'), P(-0.07, -0.05, 0.19, [-0.8, 0.55, 0], BK, 'flat'), 'h'],
    [2, P(-0.16, -0.2, 0.3, [0, 0.2, 1], UP, 'cup'), null, 'f'], [3, P(-0.24, -0.29, 0.3, [-0.2, 0, 1], UP, 'open'), null, 'h']],
];

// A track: keys { t (seconds), pose, e } in time order, played once (clamped at its ends) or round and round (period).
// Between two keys the hand moves on a Catmull-Rom curve through its neighbours; 'h' at either end of a step means it
// starts or stops there, so a sign lands on its beat and holds, and 'f' keys are passed through without stopping.
function track(keys, period = 0) { return { keys: keys.slice().sort((a, b) => a.t - b.t), period }; }
const _qa = new Quaternion();
function evalTrack(T, t, out) {
  const K = T.keys, n = K.length;
  let i, t0, t1, a, b, pa, pb;
  if (T.period) {
    const Pd = T.period;
    let tt = ((t % Pd) + Pd) % Pd;
    i = -1; for (let k = 0; k < n; k++) if (K[k].t <= tt) i = k;
    if (i < 0) { i = n - 1; tt += Pd; }                  // before the first key: still on the way from the last
    const j = (i + 1) % n;
    t0 = K[i].t; t1 = K[j].t + (j <= i ? Pd : 0);
    a = K[i]; b = K[j]; pa = K[(i - 1 + n) % n]; pb = K[(j + 1) % n];
    t = tt;
  } else {
    if (t <= K[0].t) return copyPose(K[0].pose, out, t);
    if (t >= K[n - 1].t) return copyPose(K[n - 1].pose, out, t);
    i = 0; while (K[i + 1].t <= t) i++;
    a = K[i]; b = K[i + 1]; pa = K[Math.max(0, i - 1)]; pb = K[Math.min(n - 1, i + 2)]; t0 = a.t; t1 = b.t;
  }
  const u = clamp((t - t0) / Math.max(1e-4, t1 - t0), 0, 1), ha = a.e === 'h', hb = b.e === 'h';
  const s = ha && hb ? smoothstep(0, 0.78, u) : ha ? u * u : hb ? 1 - (1 - u) * (1 - u) : u;
  const A = a.pose, B = b.pose, PA = pa.pose, PB = pb.pose;
  for (let k = 0; k < 3; k++) {
    const p0 = PA.p[k], p1 = A.p[k], p2 = B.p[k], p3 = PB.p[k];
    out.p[k] = 0.5 * (2 * p1 + (-p0 + p2) * s + (2 * p0 - 5 * p1 + 4 * p2 - p3) * s * s + (-p0 + 3 * p1 - 3 * p2 + p3) * s * s * s);
  }
  out.q.copy(A.q).slerp(B.q, s);
  for (let k = 0; k < 5; k++) out.c[k] = A.c[k] + (B.c[k] - A.c[k]) * s;
  out.sp = A.sp + (B.sp - A.sp) * s; out.hk = A.hk + (B.hk - A.hk) * s;
  flutter(out, A.fl + (B.fl - A.fl) * s, t);
  return out;
}
function copyPose(A, out, t) { out.p[0] = A.p[0]; out.p[1] = A.p[1]; out.p[2] = A.p[2]; out.q.copy(A.q); for (let k = 0; k < 5; k++) out.c[k] = A.c[k]; out.sp = A.sp; out.hk = A.hk; flutter(out, A.fl, t); return out; }
// fingers that flutter: each a little out of step with the next, as a hand that is shaking out music
function flutter(out, fl, t) { if (fl > 0.01) for (let k = 1; k < 5; k++) out.c[k] = clamp(out.c[k] + fl * 0.3 * (0.5 + 0.5 * Math.sin(t * 26 + k * 1.9)), 0, 1); }
const newPose = () => ({ p: [0, 0, 0], q: new Quaternion(), c: [0, 0, 0, 0, 0], sp: 0, hk: 0 });
function blendPose(A, B, s, out) {
  for (let k = 0; k < 3; k++) out.p[k] = A.p[k] + (B.p[k] - A.p[k]) * s;
  out.q.copy(A.q).slerp(B.q, s);
  for (let k = 0; k < 5; k++) out.c[k] = A.c[k] + (B.c[k] - A.c[k]) * s;
  out.sp = A.sp + (B.sp - A.sp) * s; out.hk = A.hk + (B.hk - A.hk) * s;
  return out;
}

// the phrase as two tracks in seconds, round and round
const PHRASE_R = [], PHRASE_L = [];
PHRASE_BARS.forEach((bar, bi) => bar.forEach(([beat, R, L, e]) => {
  const t = (bi * 4 + beat) * BEAT;
  PHRASE_R.push({ t, pose: R, e }); PHRASE_L.push({ t, pose: L || mirror(R), e });
}));
const PH = [track(PHRASE_R, PHRASE), track(PHRASE_L, PHRASE)];
const HOME = [PHRASE_BARS[7][1][1], PHRASE_BARS[7][1][2]];     // the held pose of the last bar
const SIDE = [REST.side, mirror(REST.side)];

// One part's hands at flight time t: the phrase, a bar later than the part before; after its last phrase the hands
// are held crossed on the chest a bar and a half, then go down to the sides.
const PART_END = (p) => T_HOME + p * BAR;
function partPose(p, hand, t, out) {
  const u = t + TAU0 - p * BAR, uHome = (NREP - 1) * PHRASE + 7 * BAR;
  if (u < uHome + BEAT) return evalTrack(PH[hand], u, out);
  const down = uHome + 1.6 * BAR;
  if (u < down) return copyPose(HOME[hand], out, u);
  return blendPose(HOME[hand], SIDE[hand], smoothstep(down, down + 1.5, u), out);
}

// The conductor, written out in flight seconds: the right hand beats four in a bar; the left brings each part in on
// the bar it begins its phrase, pointing across the stage, a bar ahead of the wave; at the end it closes on each part
// in turn, and both hands come down.
const LAMP_HANDS = P(-0.22, -0.4, 0.31, [0, 1, 0.3], [1, 0, 0.05], 'cup');      // palms to the lamp, either side of it
function conductorTracks() {
  const R = [], L = [];
  const beatAt = [[-0.1, -0.08, 0.42], [0.06, 0.0, 0.4], [-0.36, 0.0, 0.37], [-0.16, 0.24, 0.37]];
  const lastBeat = T_SENT - 0.6;
  const b0 = Math.floor((-3 + TAU0) / BEAT);
  for (let b = b0; ; b++) {
    const t = b * BEAT - TAU0;
    if (t > lastBeat) break;
    const k = ((b % 4) + 4) % 4, q = beatAt[k];
    R.push({ t, pose: P(q[0], q[1], q[2], [0.05, 0.35, 1], [0, -1, 0.2], 'flat'), e: 'h' });
  }
  R.push({ t: lastBeat + 0.7, pose: P(-0.15, 0.3, 0.38, [0, 0.6, 1], [0, -0.2, 1], 'open'), e: 'h' });
  R.push({ t: lastBeat + 1.9, pose: P(-0.15, 0.3, 0.38, [0, 0.6, 1], [0, -0.2, 1], 'fist'), e: 'h' });
  R.push({ t: lastBeat + 3.4, pose: LAMP_HANDS, e: 'h' });
  // the left hand: toward part p, a little above the shoulder (the conductor faces the choir: part p is at local -x)
  const toward = (p, lift) => { const d = nrm3([-(p - 1.5) * PART_PITCH, 0.43 + lift, 3.25]); return d; };
  const point = (p) => { const d = toward(p, 0); return P(0.19 + d[0] * 0.42, d[1] * 0.42, d[2] * 0.42, d, [0, -1, 0], 'point'); };
  const ready = (p) => { const d = toward(p, 0.5); return P(0.19 + d[0] * 0.3, 0.12 + d[1] * 0.3, d[2] * 0.3, d, [0, 0.2, 1], 'open'); };
  const chest = P(0.12, -0.12, 0.22, [-0.6, 0.6, 0.4], [-0.6, 0, 0.3], 'relax');
  const firstBar = Math.floor((-3 + TAU0) / BAR);
  for (let B = firstBar; ; B++) {
    const t = B * BAR - TAU0;
    if (t > T_HOME - 2 * BAR) break;
    const m = ((B % 8) + 8) % 8;
    if (m <= 3) { L.push({ t, pose: point(m), e: 'h' }); if (m < 3) L.push({ t: t + 3 * BEAT, pose: ready(m + 1), e: 'h' }); else L.push({ t: t + 2 * BEAT, pose: chest, e: 'h' }); }
    else if (m === 7) { L.push({ t, pose: chest, e: 'h' }); L.push({ t: t + 3 * BEAT, pose: ready(0), e: 'h' }); }
    else L.push({ t, pose: chest, e: 'h' });
  }
  // the ends: an open hand toward each part, closing as it folds its hands
  for (let p = 0; p < PARTS; p++) {
    const te = PART_END(p), d = toward(p, 0.3);
    L.push({ t: te - 0.9, pose: P(0.19 + d[0] * 0.36, 0.08 + d[1] * 0.36, d[2] * 0.36, d, [0, 0, 1], 'open'), e: 'h' });
    L.push({ t: te, pose: P(0.19 + d[0] * 0.33, 0.06 + d[1] * 0.33, d[2] * 0.33, d, [0, 0, 1], 'fist'), e: 'h' });
  }
  L.push({ t: T_SENT + 1.3, pose: mirror(REST.side), e: 'h' }); L.push({ t: lastBeat + 3.6, pose: mirror(LAMP_HANDS), e: 'h' });
  return [track(R), track(L)];
}

// Two people talking in hands, written out from a seed: turns of a few seconds, the speaker signing a sign every half
// second or so (sometimes two-handed, sometimes on a base hand held still), the listener's hands low and still, a nod
// of the hand now and then.
function chatTracks(seed, t0, t1, rest = null) {
  const r = makeRng(seed), out = [[], [], [], []];
  const Fs = [UP, FW, [-0.5, 0.6, 0.6], [0.6, 0.7, 0.3], [0, 0.5, 1], [0.8, 0.3, 0.4]], Ns = [FW, DN, UP, [1, 0, 0], BK, [0.5, 0, 0.8], [0.6, -0.6, 0.4]];
  const kinds = ['open', 'flat', 'fist', 'point', 'vee', 'pinch', 'cup', 'claw', 'flat', 'point', 'open'];
  const sign = () => P(-r.f(0.02, 0.3), r.f(-0.2, 0.28), r.f(0.18, 0.38), r.pick(Fs), r.pick(Ns), r.pick(kinds));
  const base = () => P(r.f(0.08, 0.2), r.f(-0.2, -0.05), r.f(0.24, 0.34), [-0.6, 0.2, 0.8], r() < 0.5 ? UP : DN, r() < 0.5 ? 'flat' : 'cup');
  const low = () => { const a = P(-0.16, -0.42, 0.18, [0.3, -0.4, 1], [0.5, -0.3, 0], 'relax'); return [a, mirror(a)]; };
  let t = t0, who = 0;
  for (let k = 0; k < 4; k++) out[k].push({ t: t0, pose: k % 2 ? mirror(REST.side) : REST.side, e: 'h' });
  while (t < t1) {
    const len = r.f(2.6, 4.6), end = t + len, sp = who * 2, li = (1 - who) * 2;
    const [la, lb] = low(); out[li].push({ t: t + 0.3, pose: la, e: 'h' }); out[li + 1].push({ t: t + 0.3, pose: lb, e: 'h' });
    let tt = t + 0.25;
    while (tt < end) {
      const R = sign(), mode = r();
      out[sp].push({ t: tt, pose: R, e: r() < 0.75 ? 'h' : 'f' });
      out[sp + 1].push({ t: tt, pose: mode < 0.35 ? mirror(R) : mode < 0.7 ? base() : mirror(REST.side), e: 'h' });
      tt += r.f(0.42, 0.75);
    }
    // the listener answers the last sign with a small nod of a hand before taking a turn
    out[li].push({ t: end - 0.35, pose: P(-0.12, -0.22, 0.26, [0.2, 0.6, 1], [0.6, 0, 0.8], 'flat'), e: 'h' });
    t = end; who = 1 - who;
  }
  if (rest) out.forEach((k, i) => {
    const keep = k.filter((q) => q.t < t1);
    keep.push({ t: t1 + (i < 2 ? 0.3 : 0.75), pose: i % 2 ? mirror(rest) : rest, e: 'h' });
    out[i] = keep;
  });
  return out.map((k) => track(k));
}

// ---------------------------------------------------------------- channels: what the shaders read each frame
// Each channel is one hand: 4 vec4s (wrist place and thumb curl; turn; index to little finger curls; spread, hook).
// 0-7 the four parts (right, left); 8-9 the conductor; 10-13 the pair in the foyer; 14-17 the pair in the house;
// 18-19 hands in a lap; 20-21 arms folded; 22-23 holding a programme; 24-25 the clapping hands; 26-27 hands at the sides;
// 28-29 part two a little late (somebody who has lost the place); 30-35 people of the house with their own few seconds:
// a hearing visitor who claps, her neighbour who stops her, a grown-up who stops two children talking.
const NCH = 36;
const CH = { part: (p) => 2 * p, conductor: 8, foyer: 10, house: 14, lap: 18, folded: 20, prog: 22, clap: 24, side: 26, lag: 28, visitor: 30, stop: 32, shush: 34 };
function makeChannels() {
  const v = []; for (let i = 0; i < NCH * 4; i++) v.push(new Vector4());
  const set = (i, A) => { v[i * 4].set(A.p[0], A.p[1], A.p[2], A.c[0]); v[i * 4 + 1].set(A.q.x, A.q.y, A.q.z, A.q.w); v[i * 4 + 2].set(A.c[1], A.c[2], A.c[3], A.c[4]); v[i * 4 + 3].set(A.sp, A.hk, 0, 0); };
  for (const [ch, R] of [[CH.lap, REST.lap], [CH.folded, REST.folded], [CH.prog, REST.prog], [CH.clap, REST.clap], [CH.side, REST.side]]) { set(ch, R); set(ch + 1, mirror(R)); }
  const cond = conductorTracks(), foyer = chatTracks('gloves-foyer', -2, 70), kids = chatTracks('gloves-kids', -2, T_SHUSH - 0.1, REST.lap), tmp = newPose();
  let special = [];
  return {
    value: v,
    // the house's own few seconds need the people's places, so they come once the people are built
    setPeople(P) { special = specialTracks(P); },
    update(t) {
      for (let p = 0; p < PARTS; p++) for (let h = 0; h < 2; h++) set(CH.part(p) + h, partPose(p, h, t, tmp));
      for (let h = 0; h < 2; h++) { set(CH.conductor + h, evalTrack(cond[h], t, tmp)); set(CH.lag + h, partPose(1, h, t - 0.75, tmp)); }
      for (let h = 0; h < 4; h++) { set(CH.foyer + h, evalTrack(foyer[h], t, tmp)); set(CH.house + h, evalTrack(kids[h], t, tmp)); }
      for (const [ch, tr] of special) set(ch, evalTrack(tr, t, tmp));
    },
  };
}

// ---------------------------------------------------------------- the glove
// Modelled as a right glove, fingers straight along +y from the wrist at the origin, palm facing -z, thumb on the -x
// side; a left glove is the same mirrored in x. Fingers 1 to 4 are index to little, 5 the thumb, each three bones from
// its knuckle K along D, bending about A (toward the palm); 0 is the palm and the cuff, which do not bend.
const FINGERS = [
  null,
  { k: [-0.028, 0.098, 0.0], d: [0, 1, 0], t: [0, 0, -1], l: [0.044, 0.027, 0.021], r: 0.0098, sp: 0.17 },
  { k: [-0.0095, 0.102, 0.0], d: [0, 1, 0], t: [0, 0, -1], l: [0.048, 0.030, 0.022], r: 0.0102, sp: -0.03 },
  { k: [0.0095, 0.1, 0.0], d: [0, 1, 0], t: [0, 0, -1], l: [0.045, 0.028, 0.021], r: 0.0098, sp: -0.12 },
  { k: [0.027, 0.092, 0.0], d: [0, 1, 0], t: [0, 0, -1], l: [0.036, 0.022, 0.019], r: 0.0088, sp: -0.24 },
  { k: [-0.035, 0.03, -0.008], d: nrm3([-0.62, 0.74, -0.26]), t: nrm3([0.55, 0.2, -0.8]), l: [0.036, 0.03, 0.027], r: 0.0112, sp: 0.42 },
];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
for (const f of FINGERS) if (f) f.a = nrm3(cross3(f.d, f.t));
const v3 = (a) => `vec3(${a.map((x) => x.toFixed(5)).join(', ')})`;
const FINGER_GLSL = /* glsl */`
const vec3 FK[6] = vec3[6](vec3(0.0), ${FINGERS.slice(1).map((f) => v3(f.k)).join(', ')});
const vec3 FD[6] = vec3[6](vec3(0.0, 1.0, 0.0), ${FINGERS.slice(1).map((f) => v3(f.d)).join(', ')});
const vec3 FA[6] = vec3[6](vec3(1.0, 0.0, 0.0), ${FINGERS.slice(1).map((f) => v3(f.a)).join(', ')});
const vec3 FL[6] = vec3[6](vec3(0.0), ${FINGERS.slice(1).map((f) => v3(f.l)).join(', ')});
const float FS[6] = float[6](0.0, ${FINGERS.slice(1).map((f) => f.sp.toFixed(3)).join(', ')});
vec3 kRotA(vec3 v, vec3 a, float g) { float c = cos(g), s = sin(g); return v * c + cross(a, v) * s + a * dot(a, v) * (1.0 - c); }
// bend finger f (whose vertex lies on bone s) to the hand's shape: each joint from the tip back, then the spread
void kFinger(inout vec3 p, inout vec3 n, int f, int s, Hand h) {
  vec3 K = FK[f], D = FD[f], A = FA[f], L = FL[f];
  float c = f == 1 ? h.c.x : f == 2 ? h.c.y : f == 3 ? h.c.z : f == 4 ? h.c.w : h.th;
  vec3 ang = f == 5 ? vec3(0.6, 0.75, 0.85) * c
                    : vec3(c * 1.45 * (1.0 - 0.7 * h.hk), min(c * 1.65 + h.hk * 1.25, 1.95), min(c * 1.2 + h.hk * 0.95, 1.4));
  vec3 v = p - (K + D * (s == 0 ? 0.0 : s == 1 ? L.x : L.x + L.y));
  for (int j = 2; j >= 0; j--) {
    if (j > s) continue;
    float g = j == 0 ? ang.x : j == 1 ? ang.y : ang.z;
    v = kRotA(v, A, g); n = kRotA(n, A, g);
    if (j > 0) v += D * (j == 1 ? L.x : L.y);
  }
  float sg = FS[f] * h.sp;
  v = kRotA(v, vec3(0.0, 0.0, 1.0), sg); n = kRotA(n, vec3(0.0, 0.0, 1.0), sg);
  p = K + v;
}`;

// ---------------------------------------------------------------- hands in the shaders
// Both the bodies (whose arms reach for the gloves) and the gloves read the same channels and work out the same wrist,
// so that a sleeve always ends in its glove.
const HAND_GLSL = /* glsl */`
uniform vec4 uCh[${NCH * 4}];
uniform float uT;        // the flight's seconds
uniform vec4 uClap;      // when the house's hands go up; when the choir's go up, and down
uniform vec4 uUV;        // the near ultraviolet on the stage, in the house
struct Hand { vec3 p; vec4 q; vec4 c; float th; float sp; float hk; };
Hand kCh(int i) { Hand h; vec4 a = uCh[i * 4]; h.p = a.xyz; h.th = a.w; h.q = uCh[i * 4 + 1]; h.c = uCh[i * 4 + 2]; vec4 d = uCh[i * 4 + 3]; h.sp = d.x; h.hk = d.y; return h; }
vec4 kQmix(vec4 a, vec4 b, float w) { if (dot(a, b) < 0.0) b = -b; return normalize(mix(a, b, w)); }
Hand kMix(Hand a, Hand b, float w) { a.p = mix(a.p, b.p, w); a.q = kQmix(a.q, b.q, w); a.c = mix(a.c, b.c, w); a.th = mix(a.th, b.th, w); a.sp = mix(a.sp, b.sp, w); a.hk = mix(a.hk, b.hk, w); return a; }
vec4 kQmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }
vec3 kQrot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
// how far a person's hands are up and shaking: group 0 the house (from uClap.x on), 1 the choir (uClap.y to uClap.z), 2 never
float kClapW(float delay, float group) {
  if (group > 1.5) return 0.0;
  if (group < 0.5) return smoothstep(uClap.x + delay, uClap.x + delay + 0.8, uT);
  return smoothstep(uClap.y + delay, uClap.y + delay + 0.7, uT) * (1.0 - smoothstep(uClap.z + delay, uClap.z + delay + 1.1, uT));
}
// one hand of one person. who: scale, channel (of the right hand: the left is the next), how much of it they sign
// (the rest is their resting channel), applause delay. how: resting channel, applause group, body scale, -
Hand kHand(float side, vec4 who, vec4 how) {
  int L = side > 0.0 ? 1 : 0;
  Hand h = kCh(int(who.y + 0.5) + L);
  if (who.z < 0.999) h = kMix(kCh(int(how.x + 0.5) + L), h, who.z);
  float w = kClapW(who.w, how.y);
  if (w > 0.001) {
    Hand c = kCh(24 + L);
    float ph = uT * 17.6 + who.w * 23.0, g = side * 0.36 * sin(ph);
    c.q = kQmul(vec4(0.0, sin(g), 0.0, cos(g)), c.q);          // the hand turned to and fro about the forearm
    c.p += vec3(0.0, 0.012 * sin(ph * 2.0 + 1.0), 0.0);
    h = kMix(h, c, w);
  }
  return h;
}
// the wrist in the figure's own co-ordinates: the anchor (the middle of the shoulders) plus the hand's place, kept
// within the arm's reach of the shoulder S
vec3 kWrist(Hand h, vec3 C0, vec3 S, float kb) {
  vec3 T = C0 + h.p * kb, d = T - S; float r = 0.505 * kb, l = length(d);
  return l > r ? S + d * (r / l) : T;
}
// keeping time with the whole body: a sway about the feet, two beats each way
void kSway(inout vec3 p, inout vec3 n, float a) {
  if (abs(a) < 1e-4) return;
  float g = a * sin(uT * 3.14159265 / ${BEAT.toFixed(4)}), c = cos(g), s = sin(g);
  p = vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); n = vec3(c * n.x - s * n.y, s * n.x + c * n.y, n.z);
}
uniform float uLamp; uniform float uStageLit;
// the warm desk lamp on the rail in front of each singer (in the person's own co-ordinates, before the turn)
vec3 kWarm(vec3 p, vec3 n, vec3 seat) {
  if (seat.z > -5.5) return vec3(0.0);
  vec3 d = vec3(0.0, 0.92, 0.42) - p; float d2 = dot(d, d);
  return vec3(1.0, 0.68, 0.4) * uLamp * 0.16 / (d2 + 0.25) * (0.25 + 0.75 * max(dot(n, d) * inversesqrt(d2 + 1e-6), 0.0));
}
// the white of sixty pairs of gloves and the battens, thrown back on the faces of the house (normal in the deck's frame)
vec3 kStage(vec3 n, vec3 seat) {
  if (seat.z < -2.6 || seat.z > 6.6) return vec3(0.0);
  float fall = 1.0 - 0.07 * clamp(seat.z + 1.3, 0.0, 8.0);
  return vec3(0.8, 0.82, 1.0) * uStageLit * fall * (0.2 + 0.8 * max(dot(n, vec3(0.0, 0.24, -0.97)), 0.0));
}
// the near ultraviolet at a flat place: the stage's, the house's, none in the foyer
float kUV(vec3 F) { return mix(uUV.y, uUV.x, smoothstep(-1.6, -3.4, F.z)) * (1.0 - smoothstep(6.4, 7.2, F.z)); }`;

// The bodies: kit people (kit/human.js) whose arms are posed here instead of by the kit, two bones from shoulder to
// wrist with the elbow down, out and a little back. Each vertex carries its arm's rest shoulder, elbow and wrist; its
// rest frame and its posed frame are built by the same rule, and the arm's vertices are carried from one to the other.
const FIG_VERT = /* glsl */`
${BEND_PARS}
${HAND_GLSL}
FOLK_PALETTES
attribute vec3 aPart; attribute vec4 aRig; attribute vec4 aSk; attribute vec4 aEl; attribute vec4 aWr; attribute vec4 aC0;
attribute vec4 iSeat; attribute vec4 iWho; attribute vec4 iHow; attribute vec4 iLook; attribute vec4 iTop; attribute vec4 iFx;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying vec3 vGl; varying float vEm; varying vec3 vWarm;
mat3 kFrame(vec3 d, vec3 m) { m = normalize(m - d * dot(m, d)); return mat3(d, m, cross(d, m)); }
void kArm(inout vec3 p, inout vec3 n, float side, vec3 S, vec3 Er, vec3 Wr, vec3 T, float wu, float wl, float pin) {
  float a = length(Er - S), b = length(Wr - Er);
  vec3 pole = normalize(vec3(side * 0.55, -1.0, -0.35));
  vec3 D = T - S; float dl = max(length(D), 1e-4); vec3 dir = D / dl; float d = clamp(dl, 0.03, a + b - 1e-4);
  vec3 perp = pole - dir * dot(pole, dir); perp = dot(perp, perp) > 1e-6 ? normalize(perp) : vec3(side, 0.0, 0.0);
  float x = (d * d + a * a - b * b) / (2.0 * d), h = sqrt(max(a * a - x * x, 0.0));
  vec3 E = S + dir * x + perp * h;
  vec3 dr = normalize(Wr - S), pr = normalize(pole - dr * dot(pole, dr));
  vec3 nr = cross(pr, dr), nn = cross(perp, dir);
  mat3 Ru = kFrame(normalize(E - S), nn) * transpose(kFrame(normalize(Er - S), nr));
  mat3 Rl = kFrame(normalize(T - E), nn) * transpose(kFrame(normalize(Wr - Er), nr));
  vec3 pu = S + Ru * (p - S), pl = E + Rl * (p - Er);
  // the kit's own hand would stand out of the glove: it is folded away into the wrist
  if (dot(p - Er, normalize(Wr - Er)) > b * 1.02) pl = T - normalize(T - E) * 0.012;
  vec3 q = mix(pu, pin > 0.5 ? E : pl, wl);           // a pinned sleeve: nothing below the elbow
  p = mix(p, q, max(wu, wl));
  n = normalize(mix(Ru * n, Rl * n, wl));
}
void main() {
  vec3 p = position, n = normal;
  float kb = aSk.w; int ch = int(aRig.y + 0.5);
  vec3 C0 = aC0.xyz, SL = C0 + vec3(aSk.x, 0.0, 0.0), SR = C0 - vec3(aSk.x, 0.0, 0.0);
  Hand hL = kHand(1.0, iWho, iHow), hR = kHand(-1.0, iWho, iHow);
  vec3 TL = kWrist(hL, C0, SL, kb), TR = kWrist(hR, C0, SR, kb);
  bool pinned = iFx.y < -0.5;
  if (pinned) TL = SL + vec3(0.02, -0.519, 0.03) * kb;
  if (ch == 3) kArm(p, n, 1.0, SL, aEl.xyz, aWr.xyz, TL, aRig.z, aRig.w, pinned ? 1.0 : 0.0);
  else if (ch == 4) kArm(p, n, -1.0, SR, aEl.xyz, aWr.xyz, TR, aRig.z, aRig.w, 0.0);
  else if (ch == 5 && abs(iFx.z) + abs(iFx.w) > 1e-3) {
    // the head turned (to watch a neighbour) and tipped (asleep)
    vec3 pv = C0 + vec3(0.0, 0.04 * kb, 0.0), v = p - pv; float c1 = cos(iFx.z), s1 = sin(iFx.z), c2 = cos(iFx.w), s2 = sin(iFx.w);
    v = vec3(c1 * v.x + s1 * v.z, v.y, -s1 * v.x + c1 * v.z); n = vec3(c1 * n.x + s1 * n.z, n.y, -s1 * n.x + c1 * n.z);
    v = vec3(c2 * v.x - s2 * v.y, s2 * v.x + c2 * v.y, v.z); n = vec3(c2 * n.x - s2 * n.y, s2 * n.x + c2 * n.y, n.z);
    p = pv + v;
  }
  int pt = int(aPart.x + 0.5);
  vec3 c = iTop.rgb; float em = 0.0;
  if (ch == 3 || ch == 4) c = iTop.rgb;                                    // sleeves to the wrist
  else if (pt == 1) c = kFolkSkin[int(iLook.x + 0.5)];
  else if (pt == 2) c = kFolkHair[int(iLook.y + 0.5)];
  else if (pt == 4) c = kFolkLegs[int(iLook.z + 0.5)] * iLook.w;
  else if (pt == 5) c = vec3(0.03);
  else if (pt == 6) c = vec3(0.015);
  else if (pt == 9) { c = vec3(0.9, 0.92, 1.0); em = 1.0; }                // a white collar
  if (pt == 1 || pt == 2) c *= 1.0 - 0.3 * step(0.01, kUV(iSeat.xyz));
  vCol = c * aPart.y;
  // the light of the person's own gloves on their sleeves, chest and face
  vec3 F0 = iSeat.xyz; float uv = kUV(F0) * iTop.w;
  vec3 gl = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = (i == 0 ? TL : TR) - p; float d2 = dot(d, d); gl += vec3(0.02 / (d2 + 0.015) * (0.3 + 0.7 * max(dot(n, d) * inversesqrt(d2 + 1e-6), 0.0))); }
  vGl = gl * uv * (pt == 1 ? 0.6 : 1.0); vEm = em * kUV(F0);
  vWarm = kWarm(p, n, iSeat.xyz);
  kSway(p, n, iFx.x);
  // the person's place: scale, turn, stand
  float sc = iWho.x, cy = cos(iSeat.w), sy = sin(iSeat.w);
  p *= sc;
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z) + iSeat.xyz; n = vec3(cy * n.x + sy * n.z, n.y, -sy * n.x + cy * n.z);
  vWarm += kStage(n, iSeat.xyz);
  vF = p; vFN = n;
  kBend(p, n);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const figFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uGloveCol; uniform float uGlow;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying vec3 vGl; varying float vEm; varying vec3 vWarm;
${rig.glsl}
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  if (!gl_FrontFacing) { N = -N; FN = -FN; }
  N = normalize(mix(N, kUp(vW), 0.25)); FN = normalize(mix(FN, vec3(0.0, 1.0, 0.0), 0.25));
  vec3 c = vCol * (kLight(vW, N, vF, FN) + vGl * uGloveCol + vWarm) + vCol * uGloveCol * vEm * uGlow * (0.55 + 0.45 * max(FN.y + FN.z * 0.6, 0.0));
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;

// The gloves: each a copy of one glove model, bent to its hand's shape, turned and stood at its wrist
const GLOVE_VERT = /* glsl */`
${BEND_PARS}
${HAND_GLSL}
${FINGER_GLSL}
attribute vec4 aJ;
attribute vec4 iSeat; attribute vec4 iWho; attribute vec4 iHow; attribute vec4 iAnc; attribute vec4 iCol; attribute vec4 iFx;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vGlow; varying float vRim; varying float vUVk; varying vec3 vWarm; varying float vSeam;
void main() {
  float side = iAnc.w, kb = iHow.z;
  if (side > 0.0 && iFx.y < -0.5) { gl_Position = vec4(0.0, 0.0, -2.0, 1.0); return; }     // the pinned sleeve has no glove
  Hand h = kHand(side, iWho, iHow);
  vec3 C0 = vec3(0.0, iAnc.x, iAnc.y), S = C0 + vec3(side * iAnc.z, 0.0, 0.0);
  vec3 T = kWrist(h, C0, S, kb);
  vec3 p = position, n = normal;
  int f = int(aJ.x + 0.5);
  if (f > 0) kFinger(p, n, f, int(aJ.y + 0.5), h);
  if (side > 0.0) { p.x = -p.x; n.x = -n.x; }
  p = kQrot(h.q, p * kb * 1.06 * (1.0 + max(iFx.y, 0.0))) + T; n = kQrot(h.q, n);   // a child's borrowed gloves are too big
  vWarm = kWarm(p, n, iSeat.xyz);
  kSway(p, n, iFx.x);
  float sc = iWho.x, cy = cos(iSeat.w), sy = sin(iSeat.w);
  p *= sc;
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z) + iSeat.xyz; n = vec3(cy * n.x + sy * n.z, n.y, -sy * n.x + cy * n.z);
  vWarm += kStage(n, iSeat.xyz) * (1.0 - 0.6 * iCol.w);
  vF = p; vFN = n; vCol = iCol.rgb; vGlow = iCol.w; vRim = aJ.z; vUVk = kUV(p); vSeam = aJ.w;
  kBend(p, n);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const gloveFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uGloveCol; uniform float uGlow;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vGlow; varying float vRim; varying float vUVk; varying vec3 vWarm; varying float vSeam;
${rig.glsl}
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  if (dot(N, cameraPosition - vW) < 0.0) { N = -N; FN = -FN; }
  // cotton with a brightener in it gives back the lamps' near ultraviolet as a blue-white glow, most where it faces them
  float f = (0.4 + 0.6 * max(dot(FN, normalize(vec3(0.0, 1.0, 0.6))), 0.0)) * (1.0 + 0.5 * vRim);
  // near to, the glow gives way to cotton lit from the front, so a hand is a hand and not a lamp
  vec3 V = cameraPosition - vW; float dist = length(V), far = smoothstep(0.8, 3.2, dist);
  vec3 lit = kLight(vW, N, vF, FN) * (1.0 - 0.5 * vGlow) + vWarm + vec3(0.36, 0.36, 0.44) * vGlow * (1.0 - far) * (0.3 + 0.7 * max(dot(N, V / dist), 0.0));
  vec3 c = vCol * (lit + uGloveCol * vGlow * vUVk * f * uGlow * mix(0.16, 1.0, far));
  if (vSeam > 1.5) c *= vec3(0.8, 0.77, 0.72);                        // a button at the wrist
  else if (vSeam > 0.5) c *= 0.42;                                    // the stitched points on the back
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;

// ---------------------------------------------------------------- geometry: the glove, the people, the clock
// a Geo whose vertices also carry a vec4 of the builder's own, added part by part
function tagged() {
  const g = new Geo(), tag = [];
  return { g, tag, mark(a, b, c, d, fn) { const v0 = g.pos.length / 3; fn(g); const v1 = g.pos.length / 3; for (let i = v0; i < v1; i++) tag.push(a, b, c, d); } };
}
const add3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
// a ring of n points round centre c in the plane of u and v, radii ru and rv
const ringPts = (c, u, v, ru, rv, n, ph = 0) => { const out = []; for (let i = 0; i < n; i++) { const a = ph + (i / n) * Math.PI * 2; out.push(add3(add3(c, u, Math.cos(a) * ru), v, Math.sin(a) * rv)); } return out; };
function bandBetween(g, A, B, col, emit = 0) { const n = A.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.quad(A[i], A[j], B[j], B[i], col, emit); } }

function gloveGeometry() {
  const T = tagged(), W = '#ffffff';
  // the palm: an eight-sided section, a little fuller across the knuckles, and the back of the hand rounded over
  const sec = (y, w, t, ch) => [[-w, -t + ch], [-w + ch, -t], [w - ch, -t], [w, -t + ch], [w, t - ch], [w - ch, t], [-w + ch, t], [-w, t - ch]].map(([x, z]) => [x, y, z]);
  T.mark(0, 0, 0, 0, (g) => {
    const R = [sec(-0.004, 0.039, 0.015, 0.008), sec(0.05, 0.046, 0.0175, 0.009), sec(0.097, 0.044, 0.014, 0.008)];
    for (let k = 0; k < 2; k++) bandBetween(g, R[k], R[k + 1], W);
    const top = R[2], c = [0, 0.101, 0]; for (let i = 0; i < 8; i++) g.tri(c, top[i], top[(i + 1) % 8], W);
  });
  // the cuff: a flared gauntlet, open at the bottom, with a turned hem
  const U = [1, 0, 0], V = [0, 0, 1];
  T.mark(0, 0, 0, 0, (g) => bandBetween(g, ringPts([0, 0.014, 0], U, V, 0.04, 0.026, 12), ringPts([0, -0.066, 0], U, V, 0.054, 0.04, 12), W));
  T.mark(0, 0, 1, 0, (g) => bandBetween(g, ringPts([0, -0.066, 0], U, V, 0.054, 0.04, 12), ringPts([0, -0.082, 0], U, V, 0.057, 0.043, 12), W));
  // the fingers and the thumb: three bones each, a six-sided section a little flatter front to back, a rounded tip
  for (let f = 1; f <= 5; f++) {
    const F = FINGERS[f], D = F.d, u = nrm3(cross3(D, [0, 0, 1])), v = nrm3(cross3(u, D));
    let at = F.k.slice();
    for (let s = 0; s < 3; s++) {
      const r0 = F.r * (1 - 0.07 * s), r1 = F.r * (1 - 0.07 * (s + 1)), a = add3(at, D, s === 0 ? -0.012 : -0.003), b = add3(at, D, F.l[s]);
      T.mark(f, s, 0, 0, (g) => {
        const A = ringPts(a, u, v, r0, r0 * 0.86, 6, Math.PI / 6), B = ringPts(b, u, v, r1, r1 * 0.86, 6, Math.PI / 6);
        bandBetween(g, A, B, W);
        if (s === 2) { const tip = add3(b, D, r1 * 0.9); for (let i = 0; i < 6; i++) g.tri(B[i], B[(i + 1) % 6], tip, W); }
      });
      at = add3(at, D, F.l[s]);
    }
  }
  // the three stitched points on the back of the hand, and a button at the wrist
  T.mark(0, 0, 0, 1, (g) => { for (const x of [-0.0145, 0, 0.0145]) g.quad([x - 0.0013, 0.035, 0.0181], [x + 0.0013, 0.035, 0.0181], [x + 0.0013, 0.085, 0.0162], [x - 0.0013, 0.085, 0.0162], W); });
  T.mark(0, 0, 0, 2, (g) => { const c = [0, -0.012, 0.0318]; const R = ringPts(c, [1, 0, 0], [0, 1, 0], 0.0058, 0.0058, 8); for (let i = 0; i < 8; i++) g.tri([0, -0.012, 0.0335], R[i], R[(i + 1) % 8], W); });
  const geo = T.g.build();
  const out = new InstancedBufferGeometry();
  out.setAttribute('position', geo.getAttribute('position'));
  out.setAttribute('normal', geo.getAttribute('normal'));
  out.setAttribute('aJ', new Float32BufferAttribute(T.tag, 4));
  return out;
}

// One of the kit's people, packed for the shader above: standing, or sitting on a seat with the arms left hanging (the
// shader poses them), at a level of detail; with a white collar for the choir.
const KIT = makeFolkKit();
function figureGeometry(cast, lod, seated, collar) {
  const spec = KIT.CAST[cast], stand = KIT.build({ ...spec, lod }), k = stand.k, body = KIT.BODIES[spec.body];
  const sat = seated ? KIT.sitting(stand, 'chair') : stand, SIT = KIT.SIT.chair;
  const hipY = KIT.J.hip[1] * k, cb = Math.cos(-SIT.back), sb = Math.sin(-SIT.back);
  // sitting: leaned back a little about the hips, then down onto the seat (as kit/human.js sits a figure)
  const place = (p) => { if (!seated) return p; const y = p[1] - hipY, z = p[2]; return [p[0], hipY + y * cb - z * sb - SIT.seat * k, z * cb + y * sb]; };
  const out = 9 * DEG, fwd = 7 * DEG;
  const bones = [1, -1].map((side) => {
    const S = [side * body.sh * k, KIT.J.shoulder[1] * k, KIT.J.shoulder[2] * k];
    const E = add3(S, [side * Math.sin(out), -Math.cos(out), 0], 0.28 * k), W = add3(E, nrm3([side * Math.sin(out) * 0.85, -Math.cos(out), Math.sin(fwd)]), 0.24 * k);
    return [place(S), place(E), place(W)];
  });
  const C0 = place([0, KIT.J.shoulder[1] * k, KIT.J.shoulder[2] * k]), shX = body.sh * k;
  const pos = [], part = [], rig = [], sk = [], el = [], wr = [], c0 = [];
  const push = (p, pt, ao, r, side) => {
    pos.push(p[0], p[1], p[2]); part.push(pt, ao, lod); rig.push(k / 2, r[0], r[1], r[2]); sk.push(shX, 0, 0, k); c0.push(C0[0], C0[1], C0[2], seated ? 1 : 0);
    const b = bones[side > 0 ? 0 : 1]; el.push(b[1][0], b[1][1], b[1][2], 0); wr.push(b[2][0], b[2][1], b[2][2], 0);
  };
  stand.tris.forEach((t, i) => {
    const ts = sat.tris[i];
    t.v.forEach((q, j) => {
      const ch = q.rig[0];
      if (ch === 3 || ch === 4) push(place(q.p), t.part, q.ao, q.rig, ch === 3 ? 1 : -1);
      else push(ts.v[j].p, ts.part, ts.v[j].ao, ts.v[j].rig, 1);
    });
  });
  if (collar) {
    // a white collar laid round the neck, with two points at the front
    const g = new Geo(), y0 = 1.402 * k, y1 = 1.468 * k, cz = -0.004 * k;
    const lo = ringPts([0, y0, cz], [1, 0, 0], [0, 0, 1], 0.094 * k, 0.078 * k, 12), hi = ringPts([0, y1, cz], [1, 0, 0], [0, 0, 1], 0.064 * k, 0.058 * k, 12);
    bandBetween(g, lo, hi, '#ffffff');
    for (const sd of [-1, 1]) g.quad([sd * 0.012 * k, y1, 0.056 * k], [sd * 0.06 * k, y1 - 0.004 * k, 0.05 * k], [sd * 0.05 * k, y0 - 0.03 * k, 0.085 * k], [sd * 0.01 * k, y0 - 0.012 * k, 0.083 * k], '#ffffff');
    const p = g.pos;
    for (let i = 0; i < p.length; i += 3) push(place([p[i], p[i + 1], p[i + 2]]), 9, 1, [0, 1, 0], 1);
  }
  // facet normals, from the posed rest
  const nor = new Float32Array(pos.length);
  for (let i = 0; i < pos.length; i += 9) {
    const a = [pos[i], pos[i + 1], pos[i + 2]], b = [pos[i + 3], pos[i + 4], pos[i + 5]], c = [pos[i + 6], pos[i + 7], pos[i + 8]];
    const n = nrm3(cross3([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]));
    for (let j = 0; j < 3; j++) nor.set(n, i + j * 3);
  }
  const g = new InstancedBufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('aPart', new Float32BufferAttribute(part, 3)); g.setAttribute('aRig', new Float32BufferAttribute(rig, 4));
  g.setAttribute('aSk', new Float32BufferAttribute(sk, 4)); g.setAttribute('aEl', new Float32BufferAttribute(el, 4));
  g.setAttribute('aWr', new Float32BufferAttribute(wr, 4)); g.setAttribute('aC0', new Float32BufferAttribute(c0, 4));
  return { g, k, C0, shX, tris: pos.length / 9 };
}

// The clock over the stage: four digits and a colon in lit segments, each segment's vertices tagged with its digit
// slot and segment, so the shader lights the right ones (a to g, the usual seven).
const SEG7 = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111];
function clockGeometry(cx, cy, z, h) {
  const T = tagged(), w = h * 0.56, th = h * 0.11, gap = h * 0.018, W = '#ffffff';
  // a segment from (x0, y0) to (x1, y1), pointed at both ends
  const seg = (g, x0, y0, x1, y1) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = -uy * th / 2, ny = ux * th / 2;
    const a = [x0 + ux * gap, y0 + uy * gap], b = [x1 - ux * gap, y1 - uy * gap], e = th / 2;
    const P = (x, y) => [x, y, z];
    g.quad(P(a[0] + ux * e - nx, a[1] + uy * e - ny), P(b[0] - ux * e - nx, b[1] - uy * e - ny), P(b[0] - ux * e + nx, b[1] - uy * e + ny), P(a[0] + ux * e + nx, a[1] + uy * e + ny), W);
    g.tri(P(a[0], a[1]), P(a[0] + ux * e - nx, a[1] + uy * e - ny), P(a[0] + ux * e + nx, a[1] + uy * e + ny), W);
    g.tri(P(b[0], b[1]), P(b[0] - ux * e + nx, b[1] - uy * e + ny), P(b[0] - ux * e - nx, b[1] - uy * e - ny), W);
  };
  const slots = [-1.9, -0.95, 0.95, 1.9].map((k) => cx + k * w * 1.12);
  slots.forEach((x, s) => {
    const l = x - w / 2, r = x + w / 2, t = cy + h / 2, m = cy, b = cy - h / 2, sl = 0.08 * h;      // leaning a little, as a clock's figures do
    const S = [[l + sl, t, r + sl, t], [r + sl, t, r + sl * 0.5, m], [r + sl * 0.5, m, r, b], [l, b, r, b], [l, b, l + sl * 0.5, m], [l + sl * 0.5, m, l + sl, t], [l + sl * 0.5, m, r + sl * 0.5, m]];
    S.forEach((q, k) => T.mark(s, k, 0, 0, (g) => seg(g, q[0], q[1], q[2], q[3])));
  });
  for (const y of [cy + h * 0.2, cy - h * 0.2]) T.mark(4, 0, 0, 0, (g) => { const r = th * 0.6; g.quad([cx - r, y - r, z], [cx + r, y - r, z], [cx + r, y + r, z], [cx - r, y + r, z], W); });
  const geo = T.g.build();
  geo.setAttribute('aSeg', new Float32BufferAttribute(T.tag, 4));
  return geo;
}
const CLOCK_VERT = /* glsl */`
${BEND_PARS}
attribute vec4 aSeg;
varying vec3 vW; varying vec4 vSeg;
void main() { vec3 p = position, n = normal; vSeg = aSeg; kBend(p, n); vec4 wp = modelMatrix * vec4(p, 1.0); vW = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`;
const CLOCK_FRAG = /* glsl */`
${CLIP_PARS}
uniform vec4 uDig; uniform float uColon; uniform vec3 uOn; uniform vec3 uOff;
varying vec3 vW; varying vec4 vSeg;
const int SEG7[10] = int[10](${SEG7.join(', ')});
void main() {
  ${CLIP_FRAG}
  int s = int(vSeg.x + 0.5), k = int(vSeg.y + 0.5);
  float on;
  if (s == 4) on = uColon;
  else { float d = s == 0 ? uDig.x : s == 1 ? uDig.y : s == 2 ? uDig.z : uDig.w; on = float((SEG7[int(d + 0.5)] >> k) & 1); }
  gl_FragColor = vec4(mix(uOff, uOn, on), 1.0);
}`;

// ---------------------------------------------------------------- the theatre
const FELT = ['#2c1c3e', '#271836', '#30203f', '#2a1a3a'], BLACKFELT = ['#0f0c13', '#121016', '#0d0b11'];
const GLOWLINE = '#cfc2ff';
const BALC = { y: 2.68, z: ZCURT - 1.6, seats: [] };
for (let x = -8.2; x < 8.3; x += 0.62) if (Math.abs(x) > 1.0) BALC.seats.push(+x.toFixed(2));
// felt hung in folds along a line from a to b (flat x, z), from y0 to y1: a zig-zag of narrow panels, the odd one a
// shade different where a length was replaced
function folds(c, a, b, y0, y1, cols, rng, depth = 0.07, pitch = 0.3) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = Math.max(1, Math.round(L / pitch)), nx = -dz / L, nz = dx / L;
  let col = cols[0];
  for (let k = 0; k < n; k++) {
    if (k % 6 === 0) col = rng() < 0.15 ? shade(cols[1 + Math.floor(rng() * (cols.length - 1))], 1.12) : cols[0];
    const u0 = k / n, u1 = (k + 1) / n, d0 = (k % 2) * depth, d1 = ((k + 1) % 2) * depth;
    const p0 = [a[0] + dx * u0 + nx * d0, a[1] + dz * u0 + nz * d0], p1 = [a[0] + dx * u1 + nx * d1, a[1] + dz * u1 + nz * d1];
    c.quad([p0[0], y0, p0[1]], [p1[0], y0, p1[1]], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]], shade(col, k % 2 ? 0.8 : 1));
  }
}
// a strip of the paint that glows under the lamps, along the front edge of a step
const nosing = (g, x0, x1, y, z) => g.box(x0, y - 0.016, z - 0.004, x1, y + 0.004, z + 0.03, GLOWLINE, { emit: 1.3 });

function* buildTheatre(deck, rng) {
  const B = deck.bucket(0, 0, 'room'), g = B.g, c = B.c;
  const CARPET = '#2a2132', RISER = '#1c1622', STAGE = '#121015', BLACK = '#0d0b10';
  // the house: eight treads and the cross aisle behind them, the middle aisle in half steps
  for (let i = 0; i <= NROW; i++) {
    const y = i < NROW ? rowY(i) : 0, z0 = i < NROW ? rowZ(i) - ROWD / 2 : ZCROSS, z1 = i < NROW ? rowZ(i) + ROWD / 2 : ZCURT, zm = (z0 + z1) / 2;
    for (const [xa, xb] of [[-XW, -0.75], [0.75, XW]]) { g.box(xa, y - ROWH, z0, xb, y, z1, CARPET, { skip: 'b', sides: RISER }); nosing(g, xa + 0.02, xb - 0.02, y, z0); }
    g.box(-0.75, y - ROWH, z0, 0.75, y - ROWH / 2, zm, CARPET, { skip: 'b', sides: RISER }); nosing(g, -0.73, 0.73, y - ROWH / 2, z0);
    g.box(-0.75, y - ROWH / 2, zm, 0.75, y, z1, CARPET, { skip: 'b', sides: RISER }); nosing(g, -0.73, 0.73, y, zm);
    // small amber step lamps at the ends of the rows, on the aisle
    if (i < NROW) for (const sd of [-1, 1]) deck.glow([{ p: [sd * 0.79, y + 0.16, rowZ(i) - 0.32], color: '#ffb36a', power: 0.55, size: 0.07 }]);
    if (i === 3) yield 'gloves: house';
  }
  g.box(-XW, ROW0Y - 0.5, ZLIP, XW, ROW0Y, rowZ(0) - ROWD / 2, CARPET, { skip: 'b' });
  // the seats: tip-up, in felt, most of them the house's old violet and some re-covered in what there was
  deck.proto('tseat', (q) => {
    q.tint(1);
    q.box(-0.235, 0.37, -0.2, 0.235, 0.45, 0.19, '#ffffff');
    q.box(-0.24, 0.42, 0.18, 0.24, 0.98, 0.26, '#ffffff', { top: '#d8d0e0' });
    q.tint(0);
    q.box(-0.24, 0.98, 0.17, 0.24, 1.0, 0.27, '#2e2636');
    q.box(-0.235, 1.0, 0.245, 0.235, 1.014, 0.265, '#a89cc8', { emit: 0.18 });
    for (const sd of [-1, 1]) { q.box(sd * 0.27 - 0.025, 0.0, 0.0, sd * 0.27 + 0.025, 0.64, 0.27, '#18141c'); q.box(sd * 0.27 - 0.03, 0.64, -0.12, sd * 0.27 + 0.03, 0.67, 0.27, '#2a2228'); }
  });
  const SEATC = ['#3e2552', '#3e2552', '#3a2350', '#432a58', '#3e2552', '#4b2a40', '#2f2a4a', '#3e2552'];
  for (let i = 0; i < NROW; i++) for (const x of SEAT_X) deck.put('tseat', { p: [x, rowY(i), rowZ(i)], color: shade(rng.pick(SEATC), rng.f(0.85, 1.1)) });
  yield 'gloves: seats';

  // the stage: black, its lip and the risers' edges in the glowing paint, the conductor's box
  g.box(-8.8, ROW0Y - 0.5, ZDRAPE - 0.4, 8.8, YS, ZLIP, STAGE, { skip: 'b', sides: '#16131a' });
  nosing(g, -8.7, 8.7, YS, ZLIP);
  for (let r = 1; r < CROWS; r++) for (let p = 0; p < PARTS; p++) {
    const xc = (p - 1.5) * PART_PITCH, zf = rowCZ(r, xc) + 0.43, h = PART_PITCH / 2;
    g.box(xc - h, YS, ZDRAPE + 0.15, xc + h, rowCY(r), zf, '#17141c', { skip: 'b', sides: '#141118' });
    nosing(g, xc - h + 0.03, xc + h - 0.03, rowCY(r), zf);
  }
  g.box(CONDUCTOR[0] - 0.45, YS, CONDUCTOR[2] - 0.45, CONDUCTOR[0] + 0.45, CONDUCTOR[1], CONDUCTOR[2] + 0.4, '#1a1620', { skip: 'b' });
  nosing(g, CONDUCTOR[0] - 0.44, CONDUCTOR[0] + 0.44, CONDUCTOR[1], CONDUCTOR[2] - 0.45);
  yield 'gloves: stage';

  // walls hung in felt: violet round the house, black round the stage; the drape behind the choir
  for (const sd of [-1, 1]) {
    const x = sd * XW;
    folds(c, [x, ZLIP], [x, ZCURT], ROW0Y - 0.5, YC, FELT, rng);
    for (let i = -1; i <= NROW; i++) {
      const y = i < 0 ? ROW0Y : i < NROW ? rowY(i) : 0, z0 = i < 0 ? ZLIP : i < NROW ? rowZ(i) - ROWD / 2 : ZCROSS, z1 = i < 0 ? rowZ(0) - ROWD / 2 : i < NROW ? rowZ(i) + ROWD / 2 : ZCURT - 0.05;
      const xi = x - sd * 0.1, xa = Math.min(x, xi), xb = Math.max(x, xi);
      g.box(xa, y - 0.02, z0, xb, y + 1.0, z1, '#22182c');
      g.box(Math.min(x, x - sd * 0.14), y + 1.0, z0, Math.max(x, x - sd * 0.14), y + 1.07, z1, '#5a4252', { top: '#6e5464' });
      g.box(Math.min(x, x - sd * 0.145), y + 1.07, z0, Math.max(x, x - sd * 0.145), y + 1.085, z1, GLOWLINE, { emit: 0.55 });
    }
    folds(c, [x, ZDRAPE], [x, ZLIP], ROW0Y - 0.5, YC, FELT, rng, 0.09, 0.26);
    g.box(Math.min(x, x - sd * 0.1), YS, ZDRAPE, Math.max(x, x - sd * 0.1), YS + 1.0, ZLIP, '#22182c');
    g.box(Math.min(x, x - sd * 0.14), YS + 1.0, ZDRAPE, Math.max(x, x - sd * 0.14), YS + 1.07, ZLIP, '#5a4252', { top: '#6e5464' });
    g.box(Math.min(x, x - sd * 0.145), YS + 1.07, ZDRAPE, Math.max(x, x - sd * 0.145), YS + 1.085, ZLIP, GLOWLINE, { emit: 0.55 });
    for (let z = ZDRAPE + 0.9; z < ZLIP; z += 1.4) g.box(Math.min(x, x - sd * 0.16), YS + 1.1, z - 0.02, Math.max(x, x - sd * 0.16), YC - 0.4, z + 0.02, '#3a2a48');
    g.box(sd > 0 ? x : x - 0.2, ROW0Y - 0.5, ZDRAPE, sd > 0 ? x + 0.2 : x, YC, ZCURT, '#140f18');
    // the doors at the sides, and the lamps over them
    for (const [zd, yd] of [[-0.75, ROW0Y], [4.5, rowY(6)]]) {
      const xi = x - sd * 0.06;
      g.box(Math.min(xi, xi - sd * 0.04), yd, zd - 0.55, Math.max(xi, xi - sd * 0.04), yd + 2.05, zd + 0.55, '#1d1820');
      deck.sign('WAY OUT', { at: [x - sd * 0.12, yd + 2.3, zd], n: [-sd, 0], h: 0.17, w: 0.62, style: 'glow', font: 'cond', ground: '#06140c', ink: '#7ff0a6', glow: 1.3 });
      deck.glow([{ p: [x - sd * 0.25, yd + 2.3, zd], color: '#58d888', power: 0.45, size: 0.5 }]);
    }
  }
  // the door in the anti wing, open on a corridor lit violet, a small lamp over it
  {
    const x = XW - 0.17, z0 = -5.6, z1 = -4.5;
    for (const zz of [z0 - 0.1, z1]) g.box(x - 0.06, YS, zz, x, YS + 2.2, zz + 0.1, '#3a2c3a', { skip: 'b' });
    g.box(x - 0.06, YS + 2.1, z0, x, YS + 2.2, z1, '#3a2c3a');
    g.box(x - 0.03, YS, z0, x - 0.02, YS + 2.1, z1, '#2e2260', { emit: 0.14 });
    g.box(x - 0.08, YS + 2.35, (z0 + z1) / 2 - 0.09, x, YS + 2.47, (z0 + z1) / 2 + 0.09, '#2a2228');
    g.box(x - 0.075, YS + 2.33, (z0 + z1) / 2 - 0.07, x - 0.005, YS + 2.35, (z0 + z1) / 2 + 0.07, '#ffd8a8', { emit: 2.0 });
    deck.glow([{ p: [x - 0.1, YS + 2.3, (z0 + z1) / 2], color: '#ffc890', power: 0.4, size: 0.4 }, { p: [x - 0.3, YS + 1.1, (z0 + z1) / 2], color: '#6a48e0', power: 0.2, size: 1.2 }]);
    deck.zone({ min: [XW - 2.0, YS, z0 - 1.6], max: [XW, YS + 2.6, z1 + 1.6], soft: 0.9, color: '#c4a8ff', power: 0.3, side: 0.9, under: 0.5 });
  }
  folds(c, [-XW, ZDRAPE], [XW, ZDRAPE], YS, YC, BLACKFELT, rng, 0.1, 0.28);
  g.box(-XW, YS, ZDRAPE - 0.3, XW, YC, ZDRAPE - 0.2, '#0a090c');
  // the house's back wall, with the curtained way in at the top of the middle aisle
  folds(c, [-XW, ZCURT - 0.05], [-0.85, ZCURT - 0.05], 0, YC, FELT, rng);
  folds(c, [0.85, ZCURT - 0.05], [XW, ZCURT - 0.05], 0, YC, FELT, rng);
  folds(c, [-0.85, ZCURT - 0.05], [0.85, ZCURT - 0.05], 2.45, YC, FELT, rng);
  // the curtain itself, its two leaves drawn back and bunched
  for (const sd of [-1, 1]) folds(c, [sd * 0.62, ZCURT - 0.12], [sd * 1.5, ZCURT - 0.12], 0.02, 2.45, ['#3b2452', '#34204a', '#402858'], rng, 0.1, 0.12);
  g.box(-1.0, 2.42, ZCURT - 0.2, 1.0, 2.52, ZCURT - 0.05, '#1a1220');
  // the balcony: a slab over the cross aisle, a felt front with a lit rail, one row of seats
  g.box(-XW, BALC.y - 0.14, BALC.z, XW, BALC.y, ZCURT - 0.05, '#1a1322', { top: '#2a2132' });
  g.box(-XW, BALC.y - 0.14, BALC.z - 0.1, XW, BALC.y + 0.82, BALC.z, '#3a2650', { top: '#4a3060' });
  for (let x = -XW + 0.6; x < XW - 0.3; x += 1.2) g.box(x - 0.02, BALC.y - 0.1, BALC.z - 0.115, x + 0.02, BALC.y + 0.78, BALC.z - 0.1, '#2a1a3a');
  nosing(g, -XW + 0.05, XW - 0.05, BALC.y + 0.84, BALC.z - 0.1);
  nosing(g, -XW + 0.05, XW - 0.05, BALC.y - 0.12, BALC.z - 0.1);
  for (const x of BALC.seats) deck.put('tseat', { p: [x, BALC.y, BALC.z + 0.62], color: shade('#3e2552', rng.f(0.85, 1.1)) });
  yield 'gloves: felt';

  // the ceiling: felt panels, ducts, and the battens of near-ultraviolet tubes over the stage and the front of the house
  g.box(-XW, YC, ZDRAPE - 0.3, XW, YC + 0.12, ZCURT + 0.1, '#1d1526');
  for (let z = ZDRAPE + 1.2; z < ZCURT; z += 2.4) g.box(-XW, YC - 0.05, z - 0.03, XW, YC, z + 0.03, '#120d18');
  for (const x of [-5.2, 5.2]) g.tube([[x, YC - 0.26, ZDRAPE], [x, YC - 0.26, ZCURT]], 0.2, 8, '#211a28');
  const tubes = [];
  for (const [z, w] of [[-7.7, 7.6], [-5.1, 7.6], [-1.3, 8.0], [2.7, 8.0]]) {
    g.box(-w, 3.98, z - 0.12, w, 4.16, z + 0.12, BLACK);
    for (const x of [-w * 0.7, 0, w * 0.7]) g.box(x - 0.015, 4.16, z - 0.015, x + 0.015, YC, z + 0.015, '#2a2430');
    for (let x = -w + 0.3; x < w - 0.5; x += 1.3) {
      g.box(x, 3.92, z - 0.04, x + 1.1, 3.98, z + 0.04, '#8a6aff', { emit: 2.4 });
      tubes.push({ p: [x + 0.55, 3.9, z], color: '#6a48ff', power: 0.5, size: 0.9 });
    }
  }
  deck.glow(tubes);
  yield 'gloves: ceiling';
}

// ---------------------------------------------------------------- the conductor's lamp, and the clock
function buildLamp(deck) {
  const B = deck.bucket(0, 0, 'room'), g = B.g;
  const [lx, ly, lz] = LAMP.p, base = [lx, CONDUCTOR[1], lz];
  g.cyl(base[0], base[1], base[2], 0.16, 0.14, 0.03, 10, '#1b181e');
  g.cyl(base[0], base[1], base[2], 0.012, 0.012, ly - base[1] - 0.08, 6, '#2a2630', { smooth: false });
  // the head, turned to look along the lamp's normal: a short drum, a rim, and the lens
  const n = LAMP.n, Y = new Vector3(n.x, n.y, n.z), X = new Vector3(1, 0, 0).addScaledVector(Y, -Y.x).normalize(), Z = new Vector3().crossVectors(X, Y);
  const M = new Matrix4().makeBasis(X, Y, Z).setPosition(lx, ly, lz);
  g.push(M);
  g.cyl(0, -0.09, 0, LAMP.r + 0.012, LAMP.r + 0.02, 0.085, 24, '#24202a', { base: true });
  g.cyl(0, -0.006, 0, LAMP.r + 0.02, LAMP.r + 0.022, 0.006, 24, '#b7a27e', { emit: 1.2 });
  g.cyl(0, -0.004, 0, LAMP.r, LAMP.r, 0.002, 24, '#fff0d8', { emit: 5.5 });
  g.pop();
  deck.glow([{ p: [lx + n.x * 0.04, ly + n.y * 0.04, lz + n.z * 0.04], color: '#ffe4bc', power: 1.6, size: 0.45 }]);
}
function clockMesh(frame) {
  const geo = clockGeometry(0, 3.0, ZDRAPE + 0.16, 0.5);
  const mat = new ShaderMaterial({
    uniforms: { uClip: G.uClip, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) }, uDig: { value: new Vector4(3, 3, 0, 0) }, uColon: { value: 1 }, uOn: { value: new Vector3(1.9, 1.7, 2.6) }, uOff: { value: new Vector3(0.03, 0.022, 0.045) } },
    vertexShader: CLOCK_VERT, fragmentShader: CLOCK_FRAG,
  });
  const m = new Mesh(geo, mat);
  m.geometry.boundingSphere = new Sphere(frame.point(0, 3.0, ZDRAPE), 3);
  return m;
}

// ---------------------------------------------------------------- the foyer
// Warm and lit: the only bright room of the evening. Plaster over dark panelling, lamps on the walls, a box office,
// coats, the bill, a basket of white gloves under a lamp, people coming in.
function sconce(g, deck, x, y, z, sd) {
  const xi = x - sd * 0.02;
  g.box(Math.min(xi, xi - sd * 0.06), y - 0.12, z - 0.05, Math.max(xi, xi - sd * 0.06), y + 0.02, z + 0.05, '#6a5232');
  g.box(Math.min(xi, xi - sd * 0.2), y, z - 0.13, Math.max(xi, xi - sd * 0.2), y + 0.24, z + 0.13, '#ffe2b0', { emit: 1.6 });
  deck.glow([{ p: [x - sd * 0.14, y + 0.12, z], color: '#ffcf90', power: 1.1, size: 0.42 }]);
}
function* buildFoyer(deck, rng) {
  const B = deck.bucket(0, 0, 'room'), g = B.g, f = B.f, { x0, x1, z1, h } = FOY, z0 = ZCURT;
  const PLASTER = '#8a6c5c', PANEL = '#4a3024', RAIL = '#8a6a48';
  f.tint(0.5); f.floor(x0, z0, x1, z1, 0, '#5a4034', { emit: 0.5 }); f.tint(0);
  // a runner down the middle, to the curtain
  g.box(-0.7, 0, z0 + 0.3, 0.7, 0.008, z1 - 0.4, '#6a2a2e', { top: '#7a3236' });
  for (const [xa, xb, face] of [[x0 - 0.15, x0, x0], [x1, x1 + 0.15, x1]]) {
    g.box(xa, 0, z0, xb, h, z1, PLASTER);
    const xi = face === x0 ? x0 : x1 - 0.025;
    g.box(xi, 0, z0, xi + 0.025, 1.0, z1, PANEL); g.box(xi - 0.005, 1.0, z0, xi + 0.03, 1.05, z1, RAIL);
  }
  g.box(x0, 0, z0, -0.85, h, z0 + 0.05, PLASTER); g.box(0.85, 0, z0, x1, h, z0 + 0.05, PLASTER); g.box(-0.85, 2.45, z0, 0.85, h, z0 + 0.05, PLASTER);
  g.box(x0, 0, z0 + 0.05, -0.85, 1.0, z0 + 0.075, PANEL); g.box(0.85, 0, z0 + 0.05, x1, 1.0, z0 + 0.075, PANEL);
  for (const sd of [-1, 1]) g.box(sd * 0.85 - 0.06, 0, z0 + 0.04, sd * 0.85 + 0.06, 2.51, z0 + 0.1, '#2a1c22');
  g.box(-0.91, 2.45, z0 + 0.04, 0.91, 2.55, z0 + 0.1, '#2a1c22');
  // the felt curtain in the doorway, one leaf held back so that the violet shows round it
  folds(B.c, [-0.82, z0 + 0.02], [-0.25, z0 + 0.02], 0.02, 2.44, ['#3b2452', '#34204a', '#402858'], rng, 0.08, 0.1);
  g.box(x0, 0, z1, x1, h, z1 + 0.15, PLASTER);
  g.box(-0.7, 0, z1 - 0.03, 0.7, 2.2, z1, '#3a2a26');
  g.box(x0, h, z0, x1, h + 0.12, z1, '#6a5446');
  for (let z = z0 + 1.2; z < z1; z += 2.4) g.box(x0, h - 0.06, z - 0.05, x1, h, z + 0.05, '#7a6050');
  deck.sign('IN PROGRESS', { at: [0, 2.74, z0 + 0.11], n: [0, 1], h: 0.15, w: 0.78, style: 'glow', font: 'cond', ground: '#1a0b0b', ink: '#ff9c7c', glow: 1.1 });
  // the light: two pendants down the middle, lamps on the walls, and the warmth of the room as a whole
  for (const z of [10.2, 14.2]) {
    g.box(-0.006, 2.62, z - 0.006, 0.006, h, z + 0.006, '#222');
    g.cyl(0, 2.42, z, 0.24, 0.07, 0.2, 12, '#b48a52', { cap: false });
    deck.glow([{ p: [0, 2.43, z], color: '#ffc98c', power: 1.8, size: 0.4 }]);
  }
  for (const z of [9.2, 13.0, 16.4]) sconce(g, deck, x0, 1.95, z, -1);
  for (const z of [10.8, 14.6]) sconce(g, deck, x1, 1.95, z, 1);
  deck.lattice({ origin: [0, 2.4, 10.2], spacing: [1, 4], count: [1, 2], color: '#ffcf98', power: 1.3, reach: 3.6 });
  deck.zone({ min: [x0, 0, z0 + 0.1], max: [x1, h, z1], soft: 1.2, color: '#ffd0a0', power: 0.55, side: 0.75, under: 0.7 });
  yield 'gloves: foyer walls';

  // the bill on its easel, turned to whoever comes in
  {
    const bx = -2.35, bz = 10.6, yaw = Math.atan2(0.55, 1);
    g.at(bx, 0, bz, yaw);
    for (const sd of [-1, 1]) g.box(sd * 0.5 - 0.025, 0, -0.05, sd * 0.5 + 0.025, 1.95, 0.0, '#3a2820');
    g.box(-0.04, 0, -0.5, 0.04, 1.75, -0.05, '#3a2820');
    g.box(-0.56, 0.48, 0.0, 0.56, 1.98, 0.04, '#2b1c18');
    g.pop();
    const n = [Math.sin(yaw), Math.cos(yaw)];
    deck.sign(['Tonight', 'The piece for Selkie,', 'in hands', 'The glove choir of Rounds'], { at: [bx + n[0] * 0.06, 1.25, bz + n[1] * 0.06], n, w: 1.0, h: 1.32, style: 'paper', font: 'serif', ground: '#ebe3d2', ink: '#2b1838', head: true });
    deck.sign('Doors shut at the first bar.', { at: [bx + n[0] * 0.07 + n[1] * 0.2, 0.68, bz + n[1] * 0.07 - n[0] * 0.2], n, w: 0.5, h: 0.12, style: 'card', font: 'italic' });
  }
  // the box office on the left: a counter, a little brass lamp, the board over it
  {
    const za = 11.9, zb = 13.7, xf = x0 + 0.78;
    g.box(x0 + 0.02, 0, za, xf, 1.02, zb, '#5a3a28', { top: '#8a6a48' });
    g.box(xf - 0.02, 1.02, za - 0.03, xf + 0.06, 1.07, zb + 0.03, '#9a7a52');
    g.cyl(xf - 0.25, 1.07, za + 0.3, 0.06, 0.06, 0.02, 8, '#b49050');
    g.cyl(xf - 0.25, 1.09, za + 0.3, 0.008, 0.008, 0.26, 5, '#b49050');
    g.cyl(xf - 0.25, 1.3, za + 0.3, 0.09, 0.05, 0.08, 10, '#2a5a3a', { cap: false });
    deck.glow([{ p: [xf - 0.25, 1.28, za + 0.3], color: '#ffdca0', power: 0.9, size: 0.3 }]);
    for (let i = 0; i < 4; i++) g.box(xf - 0.5 + i * 0.07, 1.07, zb - 0.5, xf - 0.45 + i * 0.07, 1.075, zb - 0.32, '#e6dcc8');
    deck.sign(['Box office', 'Pay what you can'], { at: [x0 + 0.03, 1.9, (za + zb) / 2], n: [1, 0], w: 0.9, h: 0.42, style: 'board', font: 'serif', head: true });
  }
  // the gloves: a basket of them on a table against the wall, under a lamp, and a slate
  {
    const tx = x1 - 0.62, tz = 10.8;
    g.box(tx - 0.55, 0.74, tz - 0.35, tx + 0.55, 0.78, tz + 0.35, '#5a3c2a');
    for (const [dx, dz] of [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]]) g.box(tx + dx - 0.025, 0, tz + dz - 0.025, tx + dx + 0.025, 0.74, tz + dz + 0.025, '#4a3020');
    g.box(tx - 0.3, 0.78, tz - 0.2, tx + 0.22, 0.95, tz + 0.18, '#8a6a42', { top: '#6b4f30' });
    for (let i = 0; i < 26; i++) g.blob(tx - 0.26 + rng() * 0.44, 0.95 + rng() * 0.06, tz - 0.16 + rng() * 0.3, [0.05, 0.022, 0.035], 0, rng() < 0.85 ? '#f1efe8' : '#e4e0f0');
    for (let i = 0; i < 3; i++) g.blob(tx + 0.32, 0.8, tz + 0.12 - i * 0.12, [0.05, 0.015, 0.03], 0, '#f1efe8');
    deck.sign(['GLOVES', 'Take a pair.', 'Give them back.'], { at: [tx - 0.4, 1.12, tz + 0.37], n: [-0.4, 1], w: 0.46, h: 0.36, style: 'chalk', head: true });
  }
  // the notices: to hearing guests; the ringers' and what has been chalked under it; the week's tally
  deck.sign(['Hearing guests', 'When it ends, put your hands up', 'and shake them.', 'Nobody can see you clap.'], { at: [x1 - 0.03, 1.55, 9.0], n: [-1, 0], w: 0.62, h: 0.62, style: 'paper', font: 'cond', head: true });
  deck.sign(['Peal Court Ringers', 'Practice Thursdays, 7 to 10.', 'Thank you for your patience.'], { at: [x1 - 0.03, 1.62, 7.95], n: [-1, 0], w: 0.56, h: 0.44, style: 'paper', font: 'serif', head: true, ground: '#e8e2d0' });
  deck.sign(['WE FEEL IT IN THE FLOOR.', 'we like the Thursdays. flat 6'], { at: [x1 - 0.03, 1.18, 7.95], n: [-1, 0], w: 0.62, h: 0.3, style: 'chalk', font: 'hand', head: false });
  deck.sign(['Sent to Selkie this week', 'Rounds 6', 'Hymns 2', 'In hands 1', 'Answered in hands: not yet'], { at: [x0 + 0.03, 1.5, 8.6], n: [1, 0], w: 0.7, h: 0.8, style: 'chalk', head: true });
  // coats on pegs; a bench by the right wall with somebody asleep on it
  g.box(x0 + 0.02, 1.7, 14.1, x0 + 0.08, 1.75, 17.0, '#5a4030');
  const COATS = ['#4a5a6a', '#6a3a3a', '#3a4a3a', '#7a6a50', '#2e2e3a', '#5a4a6a', '#8a5a3a', '#3a3a4a'];
  for (let z = 14.25; z < 16.9; z += rng.f(0.22, 0.42)) { const cc = rng.pick(COATS), w = rng.f(0.08, 0.13); g.box(x0 + 0.06, rng.f(0.75, 1.05), z - 0.2, x0 + 0.06 + w * 2, 1.7, z + 0.2, cc, { top: shade(cc, 0.8) }); }
  g.box(x1 - 0.45, 0.42, 14.0, x1 - 0.05, 0.47, 16.0, '#5a3c2a'); for (const z of [14.1, 15.9]) g.box(x1 - 0.4, 0, z - 0.04, x1 - 0.1, 0.42, z + 0.04, '#4a3020');
  // people: the usher at the curtain, the box office and somebody paying, people taking gloves, coming in, shedding coats
  deck.people([
    { p: [x1 - 0.26, 0.47, 15.2], sit: true, yaw: -Math.PI / 2, color: '#5a4a6a' },
    { p: [1.15, 0, 7.55], yaw: 0.3, color: '#1a1620' },
    { p: [x0 + 0.32, 0, 12.8], yaw: Math.PI / 2, color: '#2a4a5a' },
    { p: [x0 + 1.2, 0, 12.75], yaw: -Math.PI / 2, color: '#8a4a3a' },
    { p: [x0 + 1.3, 0, 13.45], yaw: -Math.PI / 2 - 0.4, child: true, color: '#d8a030' },
    { p: [x1 - 1.45, 0, 10.95], yaw: Math.PI / 2, color: '#7a5a3a' },
    { p: [x1 - 1.25, 0, 11.6], yaw: Math.PI / 2 + 0.6, color: '#4f6f8f' },
    { p: [-3.25, 0, 15.1], yaw: -1.4, color: '#3a5a6a' }, { p: [-2.9, 0, 15.6], yaw: -1.9, color: '#6a3a5a' },
    { p: [-0.95, 0, 16.6], yaw: Math.PI + 0.1, walk: 0.5, color: '#5a6a4a' }, { p: [-1.45, 0, 16.9], yaw: Math.PI - 0.1, walk: 0.5, color: '#9a7a5a' },
    { p: [-2.1, 0, 9.2], yaw: -1.9, color: '#4a4a6a' },
  ]);
  yield 'gloves: foyer';
}

// ---------------------------------------------------------------- who is here
// Every figure here is drawn by the shaders above. A person: place, turn, scale, which of the kit's cast, sitting or
// standing, the channel they sign (and how much of it), what they rest on, when they clap, what they wear and on their
// hands, and fx: [sway, gloves (too big by this share; -1 for a pinned left sleeve), head turned, head tipped].
const TOPS_HOUSE = ['#3a3050', '#4a2f3a', '#2f3b45', '#5a4a3a', '#30303a', '#6a5040', '#3f4a3a', '#5b4b6a', '#7a4a3a', '#44445a', '#a08a6a', '#5a3a50'];
const TOPS_CHOIR = ['#141118', '#1b1a1f', '#101318', '#1a1220', '#22201f', '#0f0f12', '#1c1824', '#191c22', '#241c1c'];
const WHITE = [1, 0.99, 0.97], LEATHER = [0.32, 0.19, 0.1];
const T_SHUSH = 37.0;                    // when the grown-up in the front row lays a hand on a child's
function people(rng) {
  const P = [];
  const who = (o) => { const q = { sc: 1, amp: 1, delay: 0, rest: CH.side, group: 2, gloved: 1, gcol: WHITE, gglow: 1, top: rng.pick(TOPS_CHOIR), legsK: 0.12, collar: false, lod: 0, seated: false, fx: [0, 0, 0, 0], ...o }; q.look = o.look || [rng.i(0, 5), rng.i(0, 6), rng.i(0, 7)]; P.push(q); return q; };
  // the choir: sixty, all in black but no two alike; old and young; and a few who are not like the rest
  const ADULT = ['a1', 'b1', 'a3', 'b3', 'a2', 'b2', 'a1', 'b1'];
  for (let p = 0; p < PARTS; p++) for (let r = 0; r < CROWS; r++) for (let i = 0; i < PER_ROW; i++) {
    const x = (p - 1.5) * PART_PITCH + (i - 2) * SPACING + (r === 1 ? 0.3 : 0), z = rowCZ(r, x);
    const q = who({ p: [x, rowCY(r), z], yaw: Math.atan2(-x, CONDUCTOR[2] - z) * 0.3, sc: rng.f(0.94, 1.06), cast: rng.pick(ADULT), chan: CH.part(p), part: p, crow: r, group: 1, delay: rng.f(0, 0.5), collar: true, legsK: rng.f(0.06, 0.2) });
    if (rng() < 0.22) { q.look[1] = rng.pick([7, 8]); q.sc *= 0.97; }                 // grey and white heads
    const key = `${p}${r}${i}`;
    if (key === '102') Object.assign(q, { cast: 'c1', sc: 1, fx: [0, 0.5, 0, 0], role: 'child' });          // gloves too big
    if (key === '201') Object.assign(q, { cast: 'a2', fx: [0, -1, 0, 0], role: 'pinned', look: [3, 8, 1] });  // one hand, the other sleeve pinned
    if (key === '304') Object.assign(q, { cast: 'b2', seated: true, p: [x, rowCY(r) + 0.47, z + 0.05], role: 'chair' });
    if (key === '001') Object.assign(q, { cast: 'b1', fx: [0.065, 0, 0, 0], role: 'sway', top: '#2a1430' });     // keeps time with her whole body
    if (key === '113') Object.assign(q, { cast: 'a1', chan: CH.lag, fx: [0, 0, -0.55, 0.06], role: 'lost' });   // has lost the place
  }
  // the conductor, facing the choir
  who({ p: CONDUCTOR.slice(), yaw: Math.PI, cast: 'a1', chan: CH.conductor, group: 2, sc: 1.02, look: [3, 8, 0], top: '#121014', legsK: 0.1 });
  // a late-comer standing in the wing by the door, gloves on, signing along with part four
  who({ p: [XW - 0.75, YS, -3.65], yaw: -Math.PI / 2 - 0.35, cast: 'b3', chan: CH.part(3), amp: 0.6, delay: 0.3, group: 2, top: '#4a3a5a', legsK: 0.5, look: [3, 1, 5], role: 'late' });
  // the two talking in the foyer, bare-handed
  who({ p: [1.0, 0, 12.35], yaw: 2.25, cast: 'b1', chan: CH.foyer, gloved: 0, top: '#7a4a5a', legsK: 0.8, look: [0, 2, 3] });
  who({ p: [2.15, 0, 11.4], yaw: -0.89, cast: 'a1', chan: CH.foyer + 2, gloved: 0, top: '#3a5a6a', legsK: 0.8, look: [2, 0, 1] });
  // the house: nearly full. Most sign along with the part on their side of the stage, some sit with their hands in
  // their laps or their arms folded, some hold the programme
  const CASTS = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'a1', 'b1'];
  const seat = (x, y, z, o = {}) => {
    const child = o.child === undefined ? rng() < 0.06 : o.child, m = rng(), side = x < 0 ? (x < -3.9 ? 0 : 1) : (x < 3.9 ? 2 : 3);
    const q = { p: [x, y + 0.44, z + 0.03], yaw: Math.PI + rng.f(-0.08, 0.08), sc: child ? 1 : rng.f(0.93, 1.06), cast: child ? (rng() < 0.5 ? 'c1' : 'c2') : rng.pick(CASTS), lod: 1, seated: true, rest: CH.lap, group: 0, delay: 0.12 * Math.max(0, z + 1.3) + rng.f(0, 1.0), gloved: rng() < 0.86 ? 1 : 0, top: rng.pick(TOPS_HOUSE), legsK: 0.7 };
    if (m < 0.56) Object.assign(q, { chan: CH.part(side), amp: rng.f(0.3, 0.75) });
    else if (m < 0.76) Object.assign(q, { chan: CH.lap });
    else if (m < 0.86) Object.assign(q, { chan: CH.folded, rest: CH.folded });
    else Object.assign(q, { chan: CH.prog, rest: CH.prog, prog: true });
    if (rng() < 0.15) q.look = [rng.i(0, 5), rng.pick([7, 8]), rng.i(0, 7)];
    return who({ ...q, ...o });
  };
  const near = (a, b) => Math.abs(a - b) < 0.01;
  for (let i = 0; i < NROW; i++) for (const x of SEAT_X) {
    if (i === 0) {
      // the front row, which the camera looks into: hearing visitors with programmes, one of whom claps; her neighbour;
      // a ringer in her ringing gloves; two children talking across a grown-up
      if ([0.78, 1.33, 1.88].some((v) => near(x, v))) { seat(x, rowY(0), rowZ(0), { child: false, chan: CH.prog, rest: CH.prog, prog: true, gloved: 0, delay: 0.9, role: 'visitors' }); continue; }
      if (near(x, 2.43)) { seat(x, rowY(0), rowZ(0), { child: false, cast: 'b1', chan: CH.visitor, rest: CH.prog, prog: true, gloved: 0, delay: 3.4, top: '#b07a5a', look: [0, 5, 4], role: 'visitor' }); continue; }
      if (near(x, 2.98)) { seat(x, rowY(0), rowZ(0), { child: false, cast: 'a1', chan: CH.stop, rest: CH.lap, delay: 2.7, top: '#2f3b45', role: 'stopper' }); continue; }
      if (near(x, -2.98)) { seat(x, rowY(0), rowZ(0), { child: false, cast: 'b2', chan: CH.part(1), amp: 0.65, gcol: LEATHER, gglow: 0, top: '#5a4632', look: [1, 7, 2], role: 'ringer' }); continue; }
      if (near(x, -4.08)) { seat(x, rowY(0), rowZ(0), { child: true, cast: 'c2', chan: CH.house, amp: 1, yaw: Math.PI + 0.5, top: '#c0503a', role: 'kidA' }); continue; }
      if (near(x, -4.63)) { seat(x, rowY(0), rowZ(0), { child: false, cast: 'b2', chan: CH.shush, rest: CH.lap, amp: 1, top: '#3a4a5a', role: 'shush' }); continue; }
      if (near(x, -5.18)) { seat(x, rowY(0), rowZ(0), { child: true, cast: 'c1', chan: CH.house + 2, amp: 1, yaw: Math.PI - 0.5, top: '#3a7a5a', role: 'kidB' }); continue; }
    }
    if (i === 1 && near(x, -1.33)) { seat(x, rowY(1), rowZ(1), { child: false, cast: 'a3', chan: CH.lap, group: 2, fx: [0, 0, 0.2, 0.42], look: [2, 8, 0], role: 'asleep' }); continue; }
    if (rng() < 0.08) continue;
    seat(x, rowY(i), rowZ(i));
  }
  // the balcony: one row, most of them signing along
  for (const x of BALC.seats) if (rng() > 0.1) seat(x, BALC.y, BALC.z + 0.62, { delay: 1.4 + rng.f(0, 0.8) });
  // a child asleep against a grown-up
  const kid = P.find((q) => q.seated && !q.role && (q.cast === 'c1' || q.cast === 'c2') && q.p[2] < rowZ(5) && q.p[2] > rowZ(1));
  if (kid) Object.assign(kid, { chan: CH.lap, amp: 1, group: 2, yaw: Math.PI + 0.35, prog: false, fx: [0, 0, 0.3, 0.5], role: 'sleeper' });
  return P;
}

// The rails of desk lamps in front of the choir, one lamp to a singer, as an orchestra has; and the singer's chair
function buildChoirLamps(deck, P) {
  const B = deck.bucket(0, 0, 'room'), g = B.g, glows = [], rails = new Map();
  for (const q of P) {
    if (!q.collar) continue;
    const cy = Math.cos(q.yaw), sy = Math.sin(q.yaw), at = (x, y, z) => [q.p[0] + (cy * x + sy * z) * q.sc, (q.seated ? rowCY(0) : q.p[1]) + y * q.sc, q.p[2] + (-sy * x + cy * z) * q.sc];
    if (q.role === 'chair') {
      // a wheelchair: two big wheels, the seat, a lamp on its own short stand beside it
      for (const sd of [-1, 1]) {
        const c = at(sd * 0.29, 0.3, -0.05);
        g.push(new Matrix4().makeRotationZ(Math.PI / 2).setPosition(c[0], c[1], c[2]));
        g.cyl(0, -0.015, 0, 0.3, 0.3, 0.03, 16, '#2a2a30', { smooth: false });
        g.pop();
      }
      const s = at(0, 0.47, 0); g.box(s[0] - 0.24, s[1] - 0.05, s[2] - 0.22, s[0] + 0.24, s[1], s[2] + 0.2, '#1a1a1e');
      const L = at(0.42, 0.78, 0.3); g.box(L[0] - 0.01, rowCY(0), L[2] - 0.01, L[0] + 0.01, L[1], L[2] + 0.01, '#2a2630');
      g.box(L[0] - 0.06, L[1], L[2] - 0.04, L[0] + 0.06, L[1] + 0.03, L[2] + 0.04, '#1c1a20'); g.box(L[0] - 0.05, L[1] - 0.006, L[2] - 0.035, L[0] + 0.05, L[1], L[2] + 0.035, '#ffe0b0', { emit: 2.2 });
      glows.push({ p: [L[0], L[1] - 0.02, L[2]], color: '#ffc880', power: 0.35, size: 0.18 });
      continue;
    }
    const L = at(0, 0.92, 0.42), key = `${q.crow}|${q.part}`;
    let list = rails.get(key); if (!list) rails.set(key, list = []); list.push(L);
    g.box(L[0] - 0.055, L[1] + 0.01, L[2] - 0.035, L[0] + 0.055, L[1] + 0.045, L[2] + 0.035, '#1c1a20');
    g.box(L[0] - 0.045, L[1] + 0.004, L[2] - 0.03, L[0] + 0.045, L[1] + 0.01, L[2] + 0.03, '#ffe0b0', { emit: 2.2 });
    glows.push({ p: [L[0], L[1], L[2]], color: '#ffc880', power: 0.32, size: 0.16 });
  }
  for (const list of rails.values()) {
    list.sort((a, b) => a[0] - b[0]);
    const a = list[0], b = list[list.length - 1], ext = 0.2;
    const A = [a[0] - ext, a[1], a[2]], Z = [b[0] + ext, b[1], b[2]];
    g.tube([A, ...list, Z], 0.011, 6, '#3a3440');
    for (const e of [A, Z]) g.box(e[0] - 0.012, e[1] - 0.92, e[2] - 0.012, e[0] + 0.012, e[1], e[2] + 0.012, '#2a2630');
  }
  deck.glow(glows);
}

// ---------------------------------------------------------------- a few seconds of the house's own
// where a hand pose (relative to the middle of the shoulders, at the figure's scale) puts the wrist in the deck, and back
function handWorld(q, h) {
  const F = q.F, k = F.k, l = [F.C0[0] + h[0] * k, F.C0[1] + h[1] * k, F.C0[2] + h[2] * k], cy = Math.cos(q.yaw), sy = Math.sin(q.yaw);
  return [q.p[0] + (cy * l[0] + sy * l[2]) * q.sc, q.p[1] + l[1] * q.sc, q.p[2] + (-sy * l[0] + cy * l[2]) * q.sc];
}
function handLocal(q, w) {
  const F = q.F, k = F.k, cy = Math.cos(q.yaw), sy = Math.sin(q.yaw), X = (w[0] - q.p[0]) / q.sc, Y = (w[1] - q.p[1]) / q.sc, Z = (w[2] - q.p[2]) / q.sc;
  return [(cy * X - sy * Z - F.C0[0]) / k, (Y - F.C0[1]) / k, (sy * X + cy * Z - F.C0[2]) / k];
}
// A hearing visitor claps (hands that meet, which nobody on the stage can see); her neighbour lays a hand on hers; she
// stops, and a little later puts her hands up with everybody else. A grown-up stops two children talking across them.
function specialTracks(folk) {
  const out = [], role = (r) => folk.find((q) => q.role === r);
  const lapR = REST.lap, lapL = mirror(REST.lap), still = (pose) => track([{ t: 0, pose, e: 'h' }]);
  const vis = role('visitor'), stop = role('stopper'), sh = role('shush'), kidA = role('kidA');
  if (vis) {
    const apart = P(-0.15, -0.05, 0.3, [0.15, 0.6, 1], [1, 0, 0.15], 'flat'), tog = P(-0.022, -0.06, 0.31, [0.1, 0.6, 1], [1, 0, 0.1], 'flat');
    const low = P(-0.03, -0.14, 0.27, [0.1, 0.3, 1], [1, 0, 0.1], 'flat');
    const R = [{ t: 0, pose: REST.prog, e: 'h' }, { t: T_CLAP - 0.3, pose: REST.prog, e: 'h' }];
    for (let k = 0; k < 7; k++) R.push({ t: T_CLAP + 0.15 + k * 0.21, pose: k % 2 ? tog : apart, e: 'h' });
    R.push({ t: T_CLAP + 1.75, pose: low, e: 'h' }, { t: T_CLAP + 2.4, pose: low, e: 'h' }, { t: T_CLAP + 3.0, pose: REST.lap, e: 'h' });
    out.push([CH.visitor, track(R)], [CH.visitor + 1, track(R.map((k) => ({ ...k, pose: mirror(k.pose) })))]);
    if (stop) {
      const w = handWorld(vis, [0, -0.14, 0.27]); w[1] += 0.035;
      const l = handLocal(stop, w), reach = P(l[0], l[1], l[2], [1, -0.15, 0.35], DN, 'flat');
      out.push([CH.stop, still(lapR)], [CH.stop + 1, track([{ t: 0, pose: lapL, e: 'h' }, { t: T_CLAP + 0.9, pose: lapL, e: 'h' }, { t: T_CLAP + 1.5, pose: reach, e: 'h' }, { t: T_CLAP + 2.5, pose: reach, e: 'h' }, { t: T_CLAP + 3.0, pose: lapL, e: 'h' }])]);
    }
  }
  if (sh && kidA) {
    const ws = [handWorld(kidA, lapR.p), handWorld(kidA, lapL.p)].sort((a, b) => Math.hypot(a[0] - sh.p[0], a[2] - sh.p[2]) - Math.hypot(b[0] - sh.p[0], b[2] - sh.p[2]));
    const w = ws[0]; w[1] += 0.03;
    const l = handLocal(sh, w), reach = P(l[0], l[1], l[2], [-1, -0.15, 0.35], DN, 'flat');
    out.push([CH.shush, track([{ t: 0, pose: lapR, e: 'h' }, { t: T_SHUSH - 0.5, pose: lapR, e: 'h' }, { t: T_SHUSH, pose: reach, e: 'h' }, { t: T_SHUSH + 2.4, pose: reach, e: 'h' }, { t: T_SHUSH + 3.0, pose: lapR, e: 'h' }])], [CH.shush + 1, still(lapL)]);
  }
  return out;
}

// ---------------------------------------------------------------- drawing them
// one mesh for each kind of figure (cast, level of detail, sitting, collar), every copy posed in the shader
function* figureMeshes(folk, U, rig, out) {
  const groups = new Map();
  for (const q of folk) { const key = [q.cast, q.lod, q.seated ? 1 : 0, q.collar ? 1 : 0].join('|'); let a = groups.get(key); if (!a) groups.set(key, a = []); a.push(q); }
  const mat = new ShaderMaterial({ uniforms: { ...U }, vertexShader: FIG_VERT.replace('FOLK_PALETTES', KIT.glsl(FOLK_LOD)), fragmentShader: figFrag(rig) });
  const meshes = [];
  let tris = 0;
  for (const [key, list] of groups) {
    const [cast, lod, seated, collar] = key.split('|');
    const F = figureGeometry(cast, +lod, seated === '1', collar === '1'), g = F.g, n = list.length;
    const A = { iSeat: new Float32Array(n * 4), iWho: new Float32Array(n * 4), iHow: new Float32Array(n * 4), iLook: new Float32Array(n * 4), iTop: new Float32Array(n * 4), iFx: new Float32Array(n * 4) };
    list.forEach((q, i) => {
      const c = rgb(q.top);
      A.iSeat.set([q.p[0], q.p[1], q.p[2], q.yaw || 0], i * 4); A.iWho.set([q.sc, q.chan, q.amp, q.delay], i * 4);
      A.iHow.set([q.rest, q.group, F.k, 0], i * 4); A.iLook.set([q.look[0], q.look[1], q.look[2], q.legsK], i * 4); A.iTop.set([c[0], c[1], c[2], q.gloved * q.gglow], i * 4);
      A.iFx.set(q.fx, i * 4);
      q.F = F;
    });
    for (const k in A) g.setAttribute(k, new InstancedBufferAttribute(A[k], 4));
    g.instanceCount = n;
    const m = new Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 1;
    meshes.push(m); tris += F.tris * n;
    yield '~gloves: figures';
  }
  out.meshes = meshes; out.tris = tris;
}
// every hand: a glove (white cotton, or a ringer's leather), or a bare hand
function gloveMesh(folk, U, rig) {
  const geo = gloveGeometry(), list = [];
  for (const q of folk) for (const side of [1, -1]) list.push([q, side]);
  const n = list.length, A = { iSeat: new Float32Array(n * 4), iWho: new Float32Array(n * 4), iHow: new Float32Array(n * 4), iAnc: new Float32Array(n * 4), iCol: new Float32Array(n * 4), iFx: new Float32Array(n * 4) };
  list.forEach(([q, side], i) => {
    const F = q.F, c = q.gloved ? q.gcol : rgb(FOLK_SKIN[q.look[0]]);
    A.iSeat.set([q.p[0], q.p[1], q.p[2], q.yaw || 0], i * 4); A.iWho.set([q.sc, q.chan, q.amp, q.delay], i * 4);
    A.iHow.set([q.rest, q.group, F.k, 0], i * 4); A.iAnc.set([F.C0[1], F.C0[2], F.shX, side], i * 4); A.iCol.set([c[0], c[1], c[2], q.gloved ? q.gglow : 0], i * 4);
    A.iFx.set(q.fx, i * 4);
  });
  for (const k in A) geo.setAttribute(k, new InstancedBufferAttribute(A[k], 4));
  geo.instanceCount = n;
  const m = new Mesh(geo, new ShaderMaterial({ uniforms: { ...U }, vertexShader: GLOVE_VERT, fragmentShader: gloveFrag(rig), side: DoubleSide }));
  m.frustumCulled = false; m.renderOrder = 2;
  return { mesh: m, tris: n * geo.getAttribute('position').count / 3 };
}

// ---------------------------------------------------------------- words for the hearing
// A board at the side of the stage gives the piece's lines in writing as part one signs them, a few words at a time,
// as an opera house gives surtitles. All the lines are drawn once, one under another; the board shows two of them,
// the line now being signed under the one before it, so every line stays up for two bars.
const SURTITLES = ['We who are here', 'sing to you', 'across the dark.', 'So far off, you are two fingers wide.', 'You, all the way round,',
  'and we will wait', 'for you to sing it back', 'and we are home.', 'Sent to Selkie.', 'No answer can come for 33 minutes.'];
const SUR = { c: [-4.6, 1.45, -4.6], n: [0.45, 0.893], w: 4.6 };   // over the stage front, beside part one
// which line, and how long it has been up
function surtitleAt(t) {
  const u0 = t + TAU0, uHome = (NREP - 1) * PHRASE + 7 * BAR;
  if (t >= T_SENT + 3.5) return [9, t - T_SENT - 3.5];
  if (t >= T_SENT) return [8, t - T_SENT];
  if (u0 >= uHome) return [7, u0 - uHome];
  const v = ((u0 % PHRASE) + PHRASE) % PHRASE;
  return [Math.floor(v / BAR), v % BAR];
}
const SUR_VERT = /* glsl */`
${BEND_PARS}
varying vec3 vW; varying vec2 vUv;
void main() { vec3 p = position, n = normal; vUv = uv; kBend(p, n); vec4 wp = modelMatrix * vec4(p, 1.0); vW = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`;
const SUR_FRAG = /* glsl */`
${CLIP_PARS}
uniform sampler2D uTex; uniform float uLine; uniform float uPrev; uniform float uFade;
varying vec3 vW; varying vec2 vUv;
void main() {
  ${CLIP_FRAG}
  bool now = vUv.y < 0.5; float v = fract(vUv.y * 2.0), row = now ? uLine : uPrev;
  float a = texture2D(uTex, vec2(vUv.x, 1.0 - (row + 1.0 - v) / ${SURTITLES.length.toFixed(1)})).r;
  float k = now ? 2.3 * uFade : mix(2.3, 1.15, uFade);
  gl_FragColor = vec4(mix(vec3(0.02, 0.016, 0.03), vec3(1.0, 0.93, 0.8) * k, a), 1.0);
}`;
function buildSurtitles(deck, frame) {
  const { c, n, w } = SUR, right = [n[1], -n[0]], yaw = Math.atan2(n[0], n[1]), NL = SURTITLES.length, CW = 2048, CH_ = 200, h = 2 * w * CH_ / CW;
  const B = deck.bucket(0, 0, 'room'), g = B.g;
  // the board, hung from the ceiling on two rods, its heading lit above the line
  g.at(c[0], 0, c[2], yaw);
  g.box(-w / 2 - 0.08, c[1] - h / 2 - 0.07, -0.07, w / 2 + 0.08, c[1] + h / 2 + 0.5, -0.005, '#0d0b10', { skip: 'n' });
  for (const sd of [-1, 1]) g.box(sd * w * 0.4 - 0.01, c[1] + h / 2 + 0.45, -0.045, sd * w * 0.4 + 0.01, YC, -0.025, '#2a2430');
  g.pop();
  deck.sign(['For the hearing', 'the words, as the first part signs them'], { at: [c[0] + n[0] * 0.01, c[1] + h / 2 + 0.25, c[2] + n[1] * 0.01], n, w: 3.0, h: 0.4, style: 'glow', font: 'cond', ground: '#08060c', ink: '#c8b8ff', glow: 1.2, head: true });
  if (typeof document === 'undefined') return null;
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH_ * NL;
  const font = (px) => `500 ${px}px 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif`;
  const draw = () => {
    const cx = cv.getContext('2d');
    cx.fillStyle = '#000'; cx.fillRect(0, 0, CW, CH_ * NL); cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    SURTITLES.forEach((s, i) => { let px = 136; cx.font = font(px); const tw = cx.measureText(s).width; if (tw > CW * 0.94) { px *= CW * 0.94 / tw; cx.font = font(px); } cx.fillText(s, CW / 2, CH_ * (i + 0.52)); });
  };
  draw();
  const tex = new CanvasTexture(cv); tex.colorSpace = NoColorSpace; tex.anisotropy = 4;
  if (document.fonts && document.fonts.load) document.fonts.load(font(136)).then(() => { draw(); tex.needsUpdate = true; }).catch(() => { });
  const pos = [], uv = [], nor = [];
  const pt = (u, v) => [c[0] + right[0] * (u - 0.5) * w + n[0] * 0.004, c[1] + (v - 0.5) * h, c[2] + right[1] * (u - 0.5) * w + n[1] * 0.004];
  for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { pos.push(...pt(u, v)); uv.push(u, v); nor.push(n[0], 0, n[1]); }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  const mat = new ShaderMaterial({
    uniforms: { uClip: G.uClip, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) }, uTex: { value: tex }, uLine: { value: 0 }, uPrev: { value: 7 }, uFade: { value: 1 } },
    vertexShader: SUR_VERT, fragmentShader: SUR_FRAG,
  });
  const mesh = new Mesh(geo, mat); mesh.frustumCulled = false;
  return { mesh, update(t) { const [k, since] = surtitleAt(t); mat.uniforms.uLine.value = k; mat.uniforms.uPrev.value = k === 0 ? 7 : k - 1; mat.uniforms.uFade.value = clamp(since / 0.3, 0, 1); } };
}

// ---------------------------------------------------------------- the flight
// In the foyer at eye height; through the curtain; down the middle aisle; a few seconds along the front of the choir at
// head height, as fast as the wave; off the stage and along the front row of the house, looking back at the faces of
// who came; up round the end of the stage and behind the back row as the parts finish and the hands go up; and down
// over the choir, straight at the conductor's lamp, with the conductor's hands either side of it. The last keys lie on
// the line the lamp looks along; the end is moved along that line until the opening sits on the lens.
function makeFlight(frame) {
  const n = LAMP.n, at = (d) => [LAMP.p[0] + n.x * d, LAMP.p[1] + n.y * d, LAMP.p[2] + n.z * d];
  // a look point 7 m off, turned yaw degrees from -z toward +x, rising by pitch
  const dir = (p, yaw, pitch) => { const a = yaw * DEG; return [p[0] + 7 * Math.sin(a), p[1] + 7 * pitch, p[2] - 7 * Math.cos(a)]; };
  let end = 0.12, path = null;
  for (let pass = 0; pass < 8; pass++) {
    path = makePath([
      { t: 0, p: [0.25, 1.6, 15.6], look: [0.1, 1.5, 8.0] },
      { t: 4.5, p: [0.2, 1.62, 11.9], look: [-0.5, 1.45, 5.0] },              // the box office, the bill, the gloves
      { t: 8.5, p: [0.05, 1.6, 8.7], look: [0, 0.7, 2.0] },                   // the curtain, violet round its edge
      { t: 11.5, p: [0, 1.45, 6.2], look: [0, -1.2, -1.5] },                  // under the balcony, and the house falls away
      { t: 15, p: [0, 0.6, 2.7], look: [-0.8, -1.2, -5.0] },                  // down the middle aisle over the heads
      { t: 18.5, p: [-2.2, -0.45, -1.4], look: [-5.6, -0.6, -7.0] },           // over the front rows, toward part one
      { t: 21.5, p: [-6.0, -0.85, -4.9], look: [-5.2, -0.7, -9.8] },           // along the choir at head height, with the wave
      { t: 24, p: [-2.6, -0.85, -4.92], look: [-1.8, -0.68, -9.8] },
      { t: 26.5, p: [0.8, -0.85, -5.05], look: dir([0.8, -0.85, -5.05], 15, 0.04) },
      { t: 27.9, p: [2.6, -1.0, -4.7], look: dir([2.6, -1.0, -4.7], 60, 0.1) },     // turning off the stage, out to the house
      { t: 29.3, p: [4.3, -1.35, -3.9], look: dir([4.3, -1.35, -3.9], 104, 0.08) },
      { t: 30.7, p: [5.7, -1.7, -3.0], look: dir([5.7, -1.7, -3.0], 145, -0.06) },
      { t: 32.1, p: [6.5, -1.9, -2.4], look: [5.2, -2.35, 3.6] },              // the front row: who came
      { t: 35.4, p: [0, -1.88, -2.4], look: [-1.4, -2.3, 3.8] },
      { t: 38.8, p: [-6.2, -1.9, -2.4], look: [-7.4, -2.1, 3.4] },
      { t: 40.4, p: [-7.6, -1.5, -3.2], look: dir([-7.6, -1.5, -3.2], 140, -0.05) },  // up round the end of the stage
      { t: 41.9, p: [-8.0, -0.6, -4.6], look: dir([-8.0, -0.6, -4.6], 100, -0.08) },
      { t: 43.4, p: [-7.6, 0.4, -6.2], look: dir([-7.6, 0.4, -6.2], 95, -0.2) },
      { t: 46.6, p: [-5.4, 1.75, -9.0], look: [-1.4, -1.4, -2.0] },            // behind the back row, out to the house
      { t: 50.5, p: [-1.6, 1.95, -9.05], look: [0.3, -1.4, 1.8] },
      { t: 53.5, p: at(5.35), look: at(-3) },                                    // down over the choir to the lamp
      { t: 56.2, p: at(4.2), look: at(-4) },
      { t: 60, p: at(1.7), look: at(-5) },
      { t: 62.5, p: at(0.55), look: at(-6) },
      { t: 64.2, p: at(-end), look: at(-6.5) },
    ], { frame, entryRadius: 1.1, exitRadius: LAMP.r });
    const f = path.exit.flat, d = (f.x - LAMP.p[0]) * n.x + (f.y - LAMP.p[1]) * n.y + (f.z - LAMP.p[2]) * n.z;
    end += d - 0.004;
  }
  return path;
}

const GLOVE_PAL = { ...PALETTES.dim, lamp: '#ffcf98' };

export const carillonGloves = {
  id: 'carillon-gloves',
  title: 'The glove choir', drum: 'Carillon', row: 'Bell Row', kind: 'a hall drum', light: 32.6,
  line: 'Carillon has a choir that makes no sound. Sixty people in white gloves sign the evening\'s piece, and the clapping is hands held up and shaken. They say it is the one choir on Bell Row that sounds the same in any air.',
  tone: '#6c54c4', source: 'wander-year.md (Day 140, the Passing); open-drums.md (Culture)',
  sound: { root: 50, scale: 'mixo', pad: 0.12, air: 0.04, hum: 0.14, crowd: 0.03, choir: 0, bells: 0, bright: 0.15 },
  *build(ctx) {
    const frame = makeFrame(212 * DEG, 1240, deckRadius(DECKN));
    const rng = makeRng('glovechoir');
    const path = makeFlight(frame);
    yield 'gloves: path';
    const deck = makeDeck(ctx, { frame, near: path.points(0.5), seed: 'glovechoir', palette: GLOVE_PAL, light: { level: 0.8, ambUp: '#1c1430', ambDown: '#140d22', ambPower: 0.32, haze: '#06040b', hazeDensity: 0.01 }, floor: { shine: 0.5 } });
    yield* buildFoyer(deck, rng);
    yield* buildTheatre(deck, rng);
    buildLamp(deck);
    // the light: the near ultraviolet over the stage, a little over the house, a low violet wash on the house's walls,
    // and the conductor's lamp
    deck.lattice({ origin: [-5.7, 3.9, -7.7], spacing: [3.8, 2.6], count: [4, 2], color: '#4a2ce0', power: 0.5, reach: 5.5 });
    const houseL = { origin: [-6, 3.9, -1.3], spacing: [6, 4], count: [3, 2], color: '#3a22b0', power: 0.14, reach: 5 }, iHouse = deck.lattice(houseL);
    deck.lattice({ origin: [-8.3, 2.6, -6.5], spacing: [16.6, 3.2], count: [2, 5], color: '#5a3ad0', power: 0.4, reach: 3.4 });
    const washZ = { min: [-XW, ROW0Y - 0.5, ZLIP], max: [XW, YC, ZCURT], soft: 2.5, color: '#6048c8', power: 0.16, side: 0.95, under: 0.5 }, iWash = deck.zone(washZ);
    deck.zone({ min: [CONDUCTOR[0] - 0.8, YS, -4.9], max: [CONDUCTOR[0] + 0.9, YS + 2.3, -3.3], soft: 0.6, color: '#ffcf9a', power: 0.22, side: 0.8, under: 0.6 });
    // the clock's board on the drape, and what it is counting
    const B = deck.bucket(0, 0, 'room');
    B.g.box(-1.75, 2.55, ZDRAPE + 0.04, 1.75, 3.45, ZDRAPE + 0.12, '#0b090e');
    deck.sign('TO SELKIE AND BACK', { at: [0, 3.66, ZDRAPE + 0.14], n: [0, 1], h: 0.15, w: 1.6, style: 'glow', font: 'cond', ground: '#08060c', ink: '#b9a6ff', glow: 1.0, track: 0.2 });
    const sur = buildSurtitles(deck, frame);
    const folk = people(rng);
    // programmes held in laps: white paper glows a little under the lamps too
    for (const q of folk) if (q.prog) {
      const cy = q.p[1] + 0.27, cz = q.p[2] - 0.3, cx = q.p[0];
      B.g.quad([cx - 0.11, cy - 0.06, cz - 0.1], [cx + 0.11, cy - 0.06, cz - 0.1], [cx + 0.11, cy + 0.04, cz + 0.1], [cx - 0.11, cy + 0.04, cz + 0.1], '#d6ccff', 0.4);
    }
    buildChoirLamps(deck, folk);
    yield 'gloves: people';
    yield* finish(deck);
    const chans = makeChannels();
    chans.update(0);
    const U = {
      ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) },
      uCh: { value: chans.value }, uT: { value: 0 }, uClap: { value: new Vector4(T_CLAP, T_CHOIR_CLAP, T_CHOIR_DOWN, 0) },
      uUV: { value: new Vector4(1, 0.3, 0, 0) }, uGloveCol: { value: new Vector3(0.86, 0.9, 1.0) }, uGlow: { value: 2.0 },
      uLamp: { value: 1.0 }, uStageLit: { value: 0.22 },
    };
    const figs = {};
    yield* figureMeshes(folk, U, deck.rig, figs);
    chans.setPeople(folk);
    const gloves = gloveMesh(folk, U, deck.rig);
    const clock = clockMesh(frame);
    yield '~gloves: gloves';
    const scene = new Scene();
    scene.add(deck.group, ...figs.meshes, gloves.mesh, clock);
    if (sur) scene.add(sur.mesh);
    if (typeof window !== 'undefined') window.__gloves = { figures: figs.tris, gloves: gloves.tris, people: folk.length };
    const look = { exposure: 1.4, bloom: 0.32, threshold: 0.75, saturation: 1.05, vignette: 0.6, contrast: 1.06 };
    return {
      scene, path, deck, near: 0.05, far: 400, look,
      portal: { rim: false, mist: '#ffe2bc', openFor: 7 },
      update(t) {
        chans.update(t);
        U.uT.value = t;
        // the house comes up violet as the hands go up
        const h = smoothstep(T_CLAP - 1.2, T_CLAP + 1.6, t);
        U.uUV.value.y = 0.3 + 0.7 * h;
        U.uStageLit.value = 0.22 + 0.2 * h;
        deck.rig.setLattice(iHouse, { ...houseL, power: (0.14 + 0.36 * h) * deck.level });
        deck.rig.setZone(iWash, { ...washZ, power: 0.16 + 0.1 * h });
        if (sur) sur.update(t);
        // the clock: 33:00 until the piece is sent, then counting down to the answer
        const rem = t < T_SENT ? 1980 : Math.max(0, 1980 - (t - T_SENT)), mm = Math.floor(rem / 60), ss = Math.floor(rem % 60);
        clock.material.uniforms.uDig.value.set(Math.floor(mm / 10), mm % 10, Math.floor(ss / 10), ss % 10);
        clock.material.uniforms.uColon.value = t < T_SENT || rem % 1 > 0.5 ? 1 : 0.15;
      },
    };
  },
};
