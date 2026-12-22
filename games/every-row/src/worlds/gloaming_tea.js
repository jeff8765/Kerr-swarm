// Gloaming, Weather Row: the tea dance in the Gilt Room on deck 355, at five in the afternoon, while Hesk's dusk is
// being painted in the Hollow outside. Two hundred old people, half their weight, and a waltz that is half leaping.
// Nobody here is going to the dusk: they have seen it. The curtains are drawn against it, and it leaks in anyway.
//
// The flight: in along the cloakroom corridor past the coats, the sticks and the outdoor shoes, with the double doors
// already opening on the band and the floor, and past the bill for tonight's dusk with a line added in pencil. Through
// the doors as a small woman goes up over her partner's head across the room; over the dancers and down into the
// middle of the floor, level with them, as she goes up again close by, hangs, and comes down slowly, while the couples
// either side carry on. Up past the band, round over the end of the floor (a man spun in his wheelchair, a child danced
// round on somebody's feet, a woman dancing by herself with her eyes shut), and along the tables under the curtained
// windows, where a girl holds a curtain open a hand's width to look at the dusk and her great grandmother taps her on
// the shoulder. Out through the one curtain that was never quite shut, into the dusk itself.
//
// y = 0 is the floor of deck 355; the room is cut two decks high (7.4 m). x is spinward, z along the axis. The front
// wall (z = -12.5) is the Hollow side: eleven tall windows on a terrace, and beyond it the painted dusk.
//
// The sums (deck 355, so its radius is 3,000 - 4 x 354 = 1,584 m):
//   weight      1,584 / 3,000 = 0.528 g, so g here is 5.18 m/s2. The deck moves at V = 0.0572 x 1,584 = 90.6 m/s.
//   a leap      a spring that lifts you 0.3 m at home leaves the floor at 2.43 m/s: here it lifts you 0.57 m and keeps
//               you up 2 x 2.43 / 5.18 = 0.94 s (0.49 s at home). The hoppers here hop once a beat at ninety to the
//               minute (0.667 s), 0.13 to 0.22 m high, so up for 0.45 to 0.58 s and on the floor for the rest of the
//               beat. The leapers go every other beat, 0.42 to 0.55 m: up 0.81 to 0.92 s, then a crouch, and up again.
//               Each hop is drawn as it is: a crouch, a parabola of that height and that length at half a g, a soft
//               landing (HOP_GLSL below, in place of the kit's bounce).
//   spinward    something that goes up and comes down again in T seconds lands (1/6) x 0.0572 x g x T cubed spinward
//               of where it left: 1.5 cm for a one beat hop, 4.1 cm for the 0.94 s leap. (At a third of a g a young
//               person's 1.37 s leap gives 8 cm, ashgrove.md's hand's width, so the formula agrees with the docs.)
//   the creep   a couple hopping every beat on one spot goes 5,400 x 1.5 cm = 79 m spinward in an hour, twice the room
//               in a three hour dance. Couples travelling round the room go spinward half of each lap and anti the
//               other half, so for them it comes out even; the couples dancing on the spot at the ends of the floor
//               are the ones who creep. So the caller calls "give it back" every eighth bar (24 hops, 35 cm) and the
//               spot dancers take one step anti. The flight shows it: the end groups drift spinward 2.2 cm a second
//               and step back.
//   the lift    she weighs 0.53 of what she would at home: a woman of 42 kg is 22 kg to press overhead. Tossed 0.5 m
//               off his hands she is up 2 x sqrt(2 x 0.5 / 5.18) = 0.88 s (0.64 s at home) and comes back to his hands
//               (4/3) x 0.0572 x 2.28 cubed / 5.18 squared = 3.4 cm spinward. Then he lets her down over two seconds.
//   tea         poured from 0.75 m it falls for sqrt(2 x 0.75 / 5.18) = 0.54 s and lands (1/3) x 0.0572 x 5.18 x
//               0.54 cubed = 1.5 cm anti of plumb (eating-out.md: a stream poured outward lands antispinward), so the
//               waiter holds the spout a finger's width spinward of the cup. (pourTea() works it out.)
//   the stripe  the gap in the curtain is 5.6 m tall and the dusk is low, 30 degrees above the terrace: the stripe it
//               lays on the floor runs 5.6 / tan 30 = 9.7 m into the room, across the end of the dance floor.
//   plumb       the chandeliers hang toward the axis, square to the floor, as everything does.
//   the banner  two hundred people of about 95 have seen 200 x 95 x 365 = 6.9 million dusks between them.
//   the floor   36 m of room laid spinward rises 36 squared / (8 x 1,584) = 10 cm at its middle: flat to the eye.
//
// Invented here (the docs give Gloaming as a fair drum of painted dusks, Hesk and his green dusk, Sorrel's tea dance at
// the Lark Rooms at 0.55 g; everything else here is made up):
//   - the Gilt Room on deck 355, its windows on the Hollow side, their curtains and the terrace outside, its daily tea
//     dance from four to seven, its cloakroom, the parked sticks and frames, the band of six and its strings, the
//     caller and "give it back", the cake trolley, the tea bar and its prices;
//   - the bill for tonight's dusk and what is written on it, the price of a seat (an auction figure), and every
//     notice, card and slate in the room;
//   - the people, all roles: the woman of a hundred and three and her partner, the card players, the man asleep, the
//     woman with her shoes off, the man who came for the cake, the man of a hundred and ten and his hearing trumpet,
//     the two who argue about the dusk, the girl at the curtain and her great grandmother, the man in the wheelchair
//     and his wife, the child on the feet, the woman dancing alone, the two women, the pair given room, the pair who
//     cannot dance, the band (the bored drummer), the waiters, the cloakroom attendant;
//   - how the painted dusk looks from deck 355 through a gap in a curtain.
import { Scene, Matrix4, Vector3, Quaternion, BufferGeometry, Float32BufferAttribute, Uint8BufferAttribute, Mesh, MeshBasicMaterial, AdditiveBlending, DoubleSide } from 'three';
import { makePath } from '../core/path.js';
import { DRUM, makeFrame, deckRadius } from '../kit/drum.js';
import { G, litMaterial } from '../kit/mats.js';
import { Geo, instances, rgb, mixc } from '../kit/geo.js';
import { makeDeck, finish, PALETTES } from '../kit/deck.js';
import { makeFolkKit } from '../kit/human.js';
import { SKIN } from '../kit/folk.js';
import { makeRng, clamp, lerp, smoothstep } from '../core/rng.js';

const TAU = Math.PI * 2, HALF = Math.PI / 2;
// ---------------------------------------------------------------- the numbers
const DECK_N = 355, FLOOR_R = deckRadius(DECK_N);       // 1,584 m
const OM = DRUM.OMEGA, GD = 9.81 * FLOOR_R / DRUM.R;    // 5.18 m/s2
const BEAT = 2 / 3;                                     // ninety to the minute
const HOP_DRIFT = (1 / 6) * OM * GD * BEAT ** 3;        // 1.5 cm spinward a hop
// the room
const RX0 = -18, RX1 = 18, RZ0 = -12.5, RZ1 = 12.5, RH = 7.4;
const FX0 = -13, FX1 = 10, FZ0 = -7.5, FZ1 = 7.5;       // the sprung floor
const CX = -2, CZ = -0.5;                               // the middle of the floor: the rings of travelling couples turn about it
const RING_A = 6.0, RING_B = 3.9, OM_A = 0.075, OM_B = 0.1;
const LIFT = [-1.6, -0.5];                              // where the woman of a hundred and three dances, inside the inner ring
const DAIS = { x0: -7.5, x1: 3.5, z0: 8.4, z1: 12.5, h: 0.55 };
// the windows on the Hollow side, between the pilasters, curtained: one never quite shut, one held open by a girl
const WIN = [-15, -12, -9, -6, -3, 0, 3, 6, 9, 12, 15], WIN_W = 2.0, WIN_H = 5.6, CURT_Z = RZ0 + 0.2;
const EXIT_X = 9, PEEK_X = -3, GAP0 = 0.3, LEAF_W = (WIN_W - 0.06 - GAP0) / 2;
const STRIPE_Z = RZ0 + 9.7;                             // where the stripe of dusk through the gap ends, on the floor
// the way in
const KX0 = -31.5, KX1 = -22.5, KZ = 1.8, KH = 2.7;     // the cloakroom corridor
const VX0 = -22.5, VZ = 3.4, VH = 3.4;                  // the vestibule before the doors
const DOOR_W = 2.5, DOOR_H = 2.9;
const TZ = -10.6;                                       // the front row of tables, before the pilasters
const FRONT = [-16.2, -13.5, -10.5, -7.5, -4.5, -1.5, 1.5, 4.5, 13.5, 16.0];
const BACK = [-15.9, -12.6, -9.6, 9.6, 12.8, 15.9];
// the two lifts (flight seconds): the first seen through the doors, the second close, from the middle of the floor
const LIFTS = [4.2, 14.6];
// the couple turn slowly in hold between lifts: half a turn in the five seconds they are not lifting, so that both
// lifts are seen side on from the flight (which looks spinward at both)
const LIFT_TURN = Math.PI / (LIFTS[1] - LIFTS[0] - 5.4), LIFT_YAW0 = -LIFT_TURN * (LIFTS[0] + 0.25);

// ---------------------------------------------------------------- the paint: ivory, old gold, mint; and the dusk outside
const IVORY = '#efe5cf', IVORY2 = '#e6d9bd', CREAM = '#f3ead6', GOLD = '#c9a24a', GOLD2 = '#a8843a', GOLDD = '#7a5e2a';
const MINT = '#a9d3bf', MINT2 = '#8fc0aa', MINTD = '#6f9e8a', PARQ = '#b98a56', WOODD = '#5a3c28', CARPET = '#6f9482';
const DUSK = '#ff9a4c', DUSK2 = '#ffc27e', VELVET = '#2f5c52', VIOLET = '#8a5cb4';
const GILT = {
  ...PALETTES.bright,
  walls: [IVORY, IVORY2, CREAM, '#eadfc6'], dado: [MINT2, MINTD, '#9cc7b2'], trim: [GOLD2, GOLDD, '#8a6a30'],
  floor: '#7f9f8c', strip: '#5f7a6a', court: '#d9cfb8', ceiling: '#efe6d0', rib: '#e9dcc0',
  metal: '#8a7a5a', brass: GOLD, lamp: '#ffd9a0', shop: '#ffe2b0', window: ['#ffd9a0', '#ffe6bc'],
  signs: [['#2f3d36', '#f0e2b8'], ['#efe5cf', '#4a3a24'], [MINTD, '#fff6e0']],
};
// what the old wear: dresses in every colour there is, and the men's suits
const DRESS = ['#c8a2c8', '#e8a0a8', '#9fb8d8', '#6fb0a0', '#2f3a5a', '#1f1f24', '#d8b860', '#f0e6d0', '#e08a6a', '#8a3a4a', '#b8d0a0', '#5a4a7a', '#e0c0d0', '#3f6f6a', '#c06a3a', '#a8a8b0'];
const SUIT = ['#2f3238', '#3a3f4a', '#4a3a2e', '#d8cfb8', '#2a3550', '#5a5048', '#3f4a3a', '#6a2f30'];
const WOODS = ['#6a4a2e', '#3a2a20', '#8a6a42', '#1f1f22', '#5a3020', '#a07a4a', '#2f3a5a', '#7a2a2a', '#c0b8a8'];

// ---------------------------------------------------------------- the people: the kit's figures, posed here
// The figures are kit/human.js's own (faces, hands, hair, clothes), built and posed in this file so that two hundred
// people can be old in their different ways (white, grey, dyed, bald, violet, a hat kept on, a turban), hold each
// other, fold their arms, put their feet up and lift. Every adult dancer is made at one scale (0.97: the copies are
// then sized each their own) so that the walk shader steps them all at one rate and their hops keep the beat.
const KIT = makeFolkKit(), PART = KIT.PART, J = KIT.J;
KIT.BODIES.a.k = 0.97; KIT.BODIES.b.k = 0.97;
const PAINT = { [PART.fixed]: ['#808080', 0], [PART.hair]: ['#d6d2c8', 0], [PART.top]: ['#ffffff', 1], [PART.legs]: ['#6a6f7a', 0.35], [PART.shoes]: ['#2b2725', 0], [PART.eye]: ['#1b1513', 0] };
const vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
function vrot(v, ax, a) {
  const c = Math.cos(a), s = Math.sin(a), d = ax[0] * v[0] + ax[1] * v[1] + ax[2] * v[2];
  const cr = [ax[1] * v[2] - ax[2] * v[1], ax[2] * v[0] - ax[0] * v[2], ax[0] * v[1] - ax[1] * v[0]];
  return [v[0] * c + cr[0] * s + ax[0] * d * (1 - c), v[1] * c + cr[1] * s + ax[1] * d * (1 - c), v[2] * c + cr[2] * s + ax[2] * d * (1 - c)];
}
const about = (p, pv, ax, a) => vadd(pv, vrot(vsub(p, pv), ax, a));
const piv = (j, k, sd) => [j[0] * k * sd, j[1] * k, j[2] * k];
const AX = [1, 0, 0], AY = [0, 1, 0], AZ = [0, 0, 1];
// [axis, angle, axis, angle, ...] about a joint, in order; angles about y and z are mirrored for the right side
function chainRot(p, pivot, spec, w, sd) {
  for (let i = 0; i < spec.length; i += 2) { const ax = spec[i], side = ax[0] === 1 ? 1 : sd; p = about(p, pivot, ax, spec[i + 1] * w * side); }
  return p;
}
// Poses. Arm specs: z out (positive is away from the body), x forward (negative raises the arm in front), y in
// (negative swings a forward arm across the body). As kit/human.js's sitting(): limbs that are posed are frozen.
const SITTING = { hip: [AX, -1.50, AY, 0.07], knee: [AX, 1.46], seat: 0.8, back: 0.04, hem: -1.45 };
const LAP = { shoulder: [AX, -0.22], elbow: [AX, -0.88] };
const RAISED = { shoulder: [AZ, 0.62, AX, -0.62], elbow: [AX, -1.55] };          // the hand held up at the side, in hold
const ROUND = { shoulder: [AX, -0.95, AY, -0.5], elbow: [AX, -1.05] };           // round the partner's back
const ONSHOULDER = { shoulder: [AX, -1.2, AY, -0.42], elbow: [AX, -0.7] };      // on the partner's shoulder
const FROZEN = [AX, 0.0001];                                                     // a limb held as it is
const POSES = {
  stand: null,
  sit: { ...SITTING, armL: LAP, armR: LAP },
  lead: { armL: RAISED, armR: ROUND },
  follow: { armL: ONSHOULDER, armR: RAISED },
  cards: { ...SITTING, armL: { shoulder: [AX, -0.62, AY, -0.2], elbow: [AX, -1.25] }, armR: { shoulder: [AX, -0.62, AY, -0.25], elbow: [AX, -1.2] } },
  folded: { ...SITTING, back: 0.14, armL: { shoulder: [AX, -0.4, AY, -0.2], elbow: [AX, -1.55, AY, -1.15] }, armR: { shoulder: [AX, -0.32, AY, -0.2], elbow: [AX, -1.45, AY, -1.2] } },
  asleep: { ...SITTING, back: 0.36, head: [AX, 0.98, AZ, 0.3], armL: LAP, armR: { shoulder: [AX, -0.1, AZ, 0.12], elbow: [AX, -0.3] } },
  feetup: { hip: [AX, -1.42, AY, 0.05], knee: [AX, 0.18], seat: 0.8, back: 0.32, hem: -1.3, armL: LAP, armR: { shoulder: [AX, -0.5], elbow: [AX, -1.5] } },
  asking: { armR: { shoulder: [AX, -1.15, AY, -0.15], elbow: [AX, -0.25] }, armL: { shoulder: [AZ, 0.05] } },
  pour: { armR: { shoulder: [AX, -2.05, AY, -0.1], elbow: [AX, -0.35] }, armL: { shoulder: [AX, 0.42, AZ, 0.1], elbow: [AX, -1.35, AY, -0.9] } },
  shoe: { ...SITTING, back: -0.25, head: [AX, 0.45], armL: { shoulder: [AX, -0.35], elbow: [AX, -0.2] }, armR: { shoulder: [AX, -0.4], elbow: [AX, -0.25] } },
  cup: { ...SITTING, armL: LAP, armR: { shoulder: [AX, -0.45, AY, -0.25], elbow: [AX, -1.6] } },
  fiddle: { ...SITTING, armL: { shoulder: [AZ, 0.4, AX, -1.35], elbow: [AX, -1.6, AY, -0.7] }, armR: { shoulder: [AZ, 0.55, AX, -0.75], elbow: [AX, -1.2] } },
  bow: { ...SITTING, armL: { shoulder: [AX, -0.6, AZ, 0.25], elbow: [AX, -1.0] }, armR: { shoulder: [AZ, 0.3, AX, -0.6], elbow: [AX, -0.9] } },
  bass: { armL: { shoulder: [AX, -1.25, AZ, 0.2], elbow: [AX, -0.9] }, armR: { shoulder: [AX, -0.45, AZ, 0.25], elbow: [AX, -0.7] } },
  caller: { armR: { shoulder: [AX, -1.3, AY, -0.2], elbow: [AX, -1.1] }, armL: { shoulder: [AX, -0.2] } },
  tray: { armL: { shoulder: [AX, -0.45, AY, -0.1], elbow: [AX, -1.45] }, armR: { shoulder: [AX, -0.45, AY, -0.1], elbow: [AX, -1.45] } },
  // the drummer, bored: slumped forward, his chin on his fist, one stick hanging
  bored: { ...SITTING, back: -0.2, head: [AX, 0.32, AZ, 0.2], armL: { shoulder: [AX, -0.7, AY, -0.3], elbow: [AX, -2.25] }, armR: { shoulder: [AX, -0.3, AZ, 0.1], elbow: [AX, -0.6] } },
  // the two who cannot dance: in a hold of sorts, their heads thrown back laughing
  laughL: { armL: RAISED, armR: ROUND, head: [AX, -0.45, AZ, 0.12] },
  laughF: { armL: { shoulder: [AX, -0.55, AY, -0.35], elbow: [AX, -1.95] }, armR: RAISED, head: [AX, -0.38, AZ, -0.16], back: 0.08 },
  // the woman dancing by herself, eyes shut, in a hold with nobody
  dream: { armL: ONSHOULDER, armR: RAISED, head: [AZ, 0.22, AX, -0.14] },
  // a man with his great granddaughter standing on his feet, and the child, looking up, her legs held still
  lowhold: { armL: { shoulder: [AX, -0.6, AZ, 0.12], elbow: [AX, -0.55] }, armR: { shoulder: [AX, -0.6, AZ, 0.12], elbow: [AX, -0.55] }, head: [AX, 0.4] },
  reach: { hip: FROZEN, armL: { shoulder: [AX, -1.05, AZ, 0.1], elbow: [AX, -0.3] }, armR: { shoulder: [AX, -1.05, AZ, 0.1], elbow: [AX, -0.3] }, head: [AX, -0.35] },
  // the man in the wheelchair holding his wife's hands, and his wife
  chair: { ...SITTING, armL: { shoulder: [AX, -0.95, AZ, 0.08], elbow: [AX, -0.35] }, armR: { shoulder: [AX, -0.95, AZ, 0.08], elbow: [AX, -0.35] } },
  push: { armL: { shoulder: [AX, -0.8], elbow: [AX, -0.5] }, armR: { shoulder: [AX, -0.8], elbow: [AX, -0.5] }, head: [AX, 0.2] },
  // the girl at the curtain, holding it open; her great grandmother tapping her shoulder
  peek: { armR: { shoulder: [AX, -1.45, AY, 0.2], elbow: [AX, -0.25] }, armL: { shoulder: [AX, -0.15] }, head: [AY, -0.3, AX, -0.05] },
  tap: { armR: { shoulder: [AX, -1.3, AY, 0.05], elbow: [AX, -0.45] }, armL: { shoulder: [AX, -0.25] }, head: [AX, 0.12] },
  // the man of a hundred and ten, his hearing trumpet at his ear
  trumpet: { ...SITTING, back: 0.1, armL: LAP, armR: { shoulder: [AX, -0.55, AZ, 0.5], elbow: [AX, -2.15] }, head: [AZ, -0.12] },
};

// pose a figure (a mesh from KIT.build) as P says: legs, arms, head, a skirt's hem, a lean back, down onto a seat
function poseMesh(mesh, P) {
  const k = mesh.k;
  const tris = mesh.tris.map((t) => ({
    part: t.part, col: t.col, v: t.v.map((q) => {
      let p = q.p, rig = q.rig;
      const [ch, wu, wl] = q.rig;
      if ((ch === 1 || ch === 2) && (P.hip || P.knee)) {
        const sd = ch === 1 ? 1 : -1;
        if (P.knee) p = chainRot(p, piv(J.knee, k, sd), P.knee, wl, sd);
        if (P.hip) p = chainRot(p, piv(J.hip, k, sd), P.hip, wu, sd);
        rig = [0, 0, 0];
      } else if ((ch === 3 && P.armL) || (ch === 4 && P.armR)) {
        const sd = ch === 3 ? 1 : -1, A = ch === 3 ? P.armL : P.armR;
        if (A.elbow) p = chainRot(p, piv(J.elbow, k, sd), A.elbow, wl, sd);
        if (A.shoulder) p = chainRot(p, piv(J.shoulder, k, sd), A.shoulder, wu, sd);
        rig = [0, 1, 0];
      } else if (ch === 5 && P.head) {
        p = chainRot(p, piv(J.neck, k, 1), P.head, Math.max(wu, 0.6), 1);
        rig = [0, 0, 0];
      } else if (q.hem && P.hem) {
        p = about(p, [0, J.hip[1] * k, 0], AX, P.hem * q.hem);
        p[1] = Math.max(p[1], (J.hip[1] - 0.092) * k);
        rig = [0, 0, 0];
      }
      if (P.back) p = about(p, [0, J.hip[1] * k, 0], AX, -P.back * clamp((q.p[1] / k - 0.9) / 0.3, 0, 1));
      if (P.seat) p = [p[0], p[1] - P.seat * k, p[2]];
      return { ...q, p, rig };
    }),
  }));
  return { ...mesh, tris };
}

// where a hand (side 1 left, -1 right) is in a pose, in the figure's own metres (it faces +z)
function handAt(pose, sd) {
  const P = POSES[pose] || {}, k = KIT.BODIES.a.k, A = (sd > 0 ? P.armL : P.armR) || {};
  let p = piv(J.wrist, k, sd); p = [p[0], p[1] - 0.08 * k, p[2] + 0.02];
  if (A.elbow) p = chainRot(p, piv(J.elbow, k, sd), A.elbow, 1, sd);
  if (A.shoulder) p = chainRot(p, piv(J.shoulder, k, sd), A.shoulder, 1, sd);
  if (P.back) p = about(p, [0, J.hip[1] * k, 0], AX, -P.back);
  if (P.seat) p = [p[0], p[1] - P.seat * k, p[2]];
  return p;
}

// A hat kept on, a straw boater, a turban: modelled as part of the head (so it turns and nods with it) in its own colour.
// prof: [[radius, height], ...] from the bottom up, in the figure's own metres at scale 1; turned about the head.
function headwear(v, k) {
  const out = [], z0 = 0.008 * k;
  const ring = (prof, n, col) => {
    const P = (r, y, a) => [Math.cos(a) * r * k, y * k, z0 + Math.sin(a) * r * k];
    for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n; i++) {
      const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU;
      const A = P(prof[j][0], prof[j][1], a0), B = P(prof[j][0], prof[j][1], a1), C = P(prof[j + 1][0], prof[j + 1][1], a1), D = P(prof[j + 1][0], prof[j + 1][1], a0);
      for (const t of [[A, D, C], [A, C, B]]) out.push({ part: PART.fixed, col, v: t.map((p) => ({ p, rig: [5, 1, 1], ao: 1 })) });
    }
  };
  if (v === 'hat') {
    ring([[0.102, 1.735], [0.102, 1.85], [0.086, 1.876], [0, 1.876]], 12, '#2a2624');
    ring([[0.102, 1.735], [0.188, 1.728]], 12, '#2a2624');
    ring([[0.188, 1.736], [0.102, 1.743]], 12, '#2f2a27');
    ring([[0.104, 1.745], [0.104, 1.775]], 12, '#6a2a2a');
  } else if (v === 'boater') {
    ring([[0.104, 1.74], [0.104, 1.82], [0, 1.82]], 12, '#e2cc8e');
    ring([[0.104, 1.74], [0.2, 1.735]], 12, '#cdb67a');
    ring([[0.2, 1.743], [0.104, 1.748]], 12, '#e8d49a');
    ring([[0.106, 1.75], [0.106, 1.785]], 12, '#2a3a6a');
  } else if (v === 'turban') {
    ring([[0.104, 1.64], [0.126, 1.69], [0.132, 1.75], [0.118, 1.81], [0.078, 1.852], [0, 1.864]], 10, '#c0602a');
  }
  return out;
}

// a packed figure as a geometry the kit's people shader draws. tag: the level of detail it is drawn at (4: always).
// bare: shoes off. live: keep what is needed to move the arms each frame. v: bald (the hair is skin), violet (dyed),
// or headwear (its own colours, carried on each triangle as col)
function packGeo(mesh, tag, bare, live, v = '') {
  const pk = KIT.pack(mesh, tag), n = pk.count, col = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const own = mesh.tris[(i / 3) | 0].col;
    let part = pk.part[i * 3], hue = own;
    if (own) part = PART.fixed;
    else if (bare && part === PART.shoes) part = PART.skin;
    else if (part === PART.hair && v === 'bald') part = PART.skin;
    else if (part === PART.hair && v === 'violet') { part = PART.fixed; hue = VIOLET; }
    pk.part[i * 3] = part;
    const ao = pk.part[i * 3 + 1], paint = PAINT[part] || PAINT[PART.fixed];
    const c = part === PART.skin ? [0.6, 0.45, 0.35] : rgb(hue || paint[0]);
    col[i * 4] = Math.min(255, c[0] * ao * 255); col[i * 4 + 1] = Math.min(255, c[1] * ao * 255); col[i * 4 + 2] = Math.min(255, c[2] * ao * 255);
    col[i * 4 + 3] = part === PART.skin || hue ? 0 : paint[1] * 255;
  }
  let arms = null;
  if (live) {
    // the arms are posed here, frame by frame: the shader is told they are part of the body (it then only turns them with the chest)
    arms = { idx: [], ch: [], wu: [], wl: [], rest: pk.pos.slice(), restN: pk.nor.slice(), k: pk.k };
    for (let i = 0; i < n; i++) {
      const ch = pk.rig[i * 4 + 1];
      if (ch === 3 || ch === 4) { arms.idx.push(i); arms.ch.push(ch); arms.wu.push(pk.rig[i * 4 + 2]); arms.wl.push(pk.rig[i * 4 + 3]); pk.rig[i * 4 + 1] = 0; pk.rig[i * 4 + 2] = 1; pk.rig[i * 4 + 3] = 0; }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pk.pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(pk.nor, 3));
  g.setAttribute('aCol', new Uint8BufferAttribute(col, 4, true));
  g.setAttribute('aEmit', new Float32BufferAttribute(new Float32Array(n), 1));
  g.setAttribute('aRig', new Float32BufferAttribute(pk.rig, 4));
  g.setAttribute('aPart', new Float32BufferAttribute(pk.part, 3));
  g.computeBoundingSphere();
  g.userData.shared = true;
  g.userData.arms = arms;
  return g;
}
// a figure: cast, level of detail, pose, tag, shoes off, variant ('', bald, violet, hat, boater, turban, shut: eyes shut)
const GEOS = new Map();
function figure(cast, lod, pose, v = '') {
  let m = KIT.build({ ...KIT.CAST[cast], lod, eyes: v !== 'shut' });
  if (v === 'hat' || v === 'boater' || v === 'turban') m = { ...m, tris: m.tris.concat(headwear(v, m.k)) };
  return POSES[pose] ? poseMesh(m, POSES[pose]) : m;
}
function oldGeo(cast, lod, pose, tag, bare, v = '') {
  const key = [cast, lod, pose, tag, bare ? 1 : 0, v].join('|');
  let g = GEOS.get(key);
  if (!g) GEOS.set(key, g = packGeo(figure(cast, lod, pose, v), tag, bare, false, v));
  return g;
}
// Arms moved by hand: L and R are { sx (forward: negative raises the arm in front), sz (out), ex (the elbow) }
function poseArms(g, L, R) {
  const A = g.userData.arms, pos = g.attributes.position.array, nor = g.attributes.normal.array, k = A.k;
  const eL = piv(J.elbow, k, 1), eR = piv(J.elbow, k, -1), sL = piv(J.shoulder, k, 1), sR = piv(J.shoulder, k, -1);
  for (let j = 0; j < A.idx.length; j++) {
    const i = A.idx[j], left = A.ch[j] === 3, sd = left ? 1 : -1, S = left ? L : R, wu = A.wu[j], wl = A.wl[j];
    let p = [A.rest[i * 3], A.rest[i * 3 + 1], A.rest[i * 3 + 2]], q = [A.restN[i * 3], A.restN[i * 3 + 1], A.restN[i * 3 + 2]];
    const e = S.ex * wl, z = S.sz * wu * sd, x = S.sx * wu;
    p = about(p, left ? eL : eR, AX, e); q = vrot(q, AX, e);
    p = about(p, left ? sL : sR, AZ, z); q = vrot(q, AZ, z);
    p = about(p, left ? sL : sR, AX, x); q = vrot(q, AX, x);
    pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2]; nor[i * 3] = q[0]; nor[i * 3 + 1] = q[1]; nor[i * 3 + 2] = q[2];
  }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
}
// where the hands are with the arms moved so (both sides alike)
function handsAt(S, k = KIT.BODIES.a.k) {
  let p = piv(J.wrist, k, 1); p = [p[0], p[1] - 0.08 * k, p[2]];
  p = about(p, piv(J.elbow, k, 1), AX, S.ex); p = about(p, piv(J.shoulder, k, 1), AZ, S.sz); p = about(p, piv(J.shoulder, k, 1), AX, S.sx);
  return p;
}

// How the old look: [skin, hair, legs] out of kit/human.js's palettes. Seventy to a hundred and ten: white, grey, the
// dyed (black, chestnut, a blonde that fools nobody, auburn), and a few who simply kept their colour.
function oldLook(rng) {
  const r = rng();
  return [rng.i(0, 5), r < 0.36 ? 8 : r < 0.6 ? 7 : r < 0.7 ? 0 : r < 0.76 ? 6 : r < 0.82 ? 5 : r < 0.88 ? 3 : r < 0.94 ? 4 : 2, rng.i(0, 7)];
}
const youngLook = (rng) => [rng.i(0, 5), rng.i(0, 5), rng.i(0, 7)];
// and what else: a man bald (the cropped cast, its hair in skin), a hat kept on; a woman's hair violet, a turban
function oldVariant(rng, cast) {
  const r = rng();
  if (cast[0] === 'a') return r < 0.17 ? ['a2', 'bald'] : r < 0.25 ? [cast, 'hat'] : r < 0.28 ? [cast, 'boater'] : [cast, ''];
  return r < 0.08 ? [cast, 'violet'] : r < 0.12 ? ['b3', 'turban'] : [cast, ''];
}
// people: [{ p, yaw, cast, pose, v, color, look, walk, scale, bare }]: one copy of each kind of figure for each group,
// all at the kit's nearest level of detail (a figure is under a thousand triangles: cheaper than more draw calls)
function* folkMeshes(list, mat, frame, out) {
  const by = new Map();
  for (const it of list) { const k = [it.cast, it.pose || 'stand', it.bare ? 1 : 0, it.v || ''].join('|'); let a = by.get(k); if (!a) by.set(k, a = []); a.push(it); }
  let t0 = performance.now();
  for (const [k, items] of by) {
    const [cast, pose, bare, v] = k.split('|');
    for (const m of instances(oldGeo(cast, 0, pose, 4, bare === '1', v), mat, items, { frame, walk: true, cell: 1000 })) out.push(m);
    if (performance.now() - t0 > 4) { yield 'tea: people'; t0 = performance.now(); }
  }
  return out;
}

// ---------------------------------------------------------------- the furniture, baked into the room's own meshes
// Each thing is drawn at the origin, its front toward -z, in colour c (and o for anything else it needs); bake() puts
// it in place in a bucket's geometry. Nothing here is a copy drawn by itself: the whole room's furniture costs a few
// draw calls, one for each material.
const rod = (g, a, b, r, col, n = 5) => g.tube([a, b], r, n, col, { smooth: false });
const ring3 = (cx, y, cz, rx, rz, n, a0 = 0, a1 = TAU) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; p.push([cx + Math.cos(a) * rx, y, cz + Math.sin(a) * rz]); } return p; };
const CHINA = ['#f6f1e6', '#ffffff', '#e0efe6', '#f2dcc8', '#e8eef6'];
const FURN = {
  // a gilt ballroom chair with a padded seat and back: the sitter faces -z
  gilt(g, c) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.cyl(sx * 0.19, 0, sz * 0.18, 0.016, 0.024, 0.44, 5, GOLD2, { smooth: false });
    g.box(-0.22, 0.4, -0.21, 0.22, 0.45, 0.21, GOLD, { skip: 'b' }).box(-0.205, 0.45, -0.2, 0.205, 0.52, 0.2, c, { skip: 'b' });
    for (const sx of [-1, 1]) g.cyl(sx * 0.19, 0.45, 0.19, 0.015, 0.015, 0.5, 5, GOLD, { smooth: false });
    g.box(-0.22, 0.92, 0.165, 0.22, 0.98, 0.215, GOLD).box(-0.05, 0.98, 0.17, 0.05, 1.03, 0.21, GOLD);
    g.box(-0.16, 0.6, 0.175, 0.16, 0.88, 0.2, c);
  },
  // a round tea table, its cloth to the floor with a gold hem. o.pat: 0 a border round the top, 1 striped, 2 checked
  teaTable(g, c, o) {
    const n = 20, R0 = 0.7, R1 = 0.64, H = 0.73, c2 = o.c2 || GOLD2, P = (r, y, a) => [Math.cos(a) * r, y, Math.sin(a) * r];
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU;
      g.quad(P(R0, 0.07, a0), P(R1, H, a0), P(R1, H, a1), P(R0, 0.07, a1), o.pat === 1 && i % 2 ? c2 : c);
      g.quad(P(R0 + 0.006, 0.01, a0), P(R0 + 0.002, 0.075, a0), P(R0 + 0.002, 0.075, a1), P(R0 + 0.006, 0.01, a1), GOLD2);
    }
    g.cyl(0, H, 0, R1, R1, 0.012, n, c, { smooth: false });
    const y = H + 0.0135;
    if (o.pat === 2) {
      for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) {
        const x0 = i * 0.15, z0 = j * 0.15;
        if ((i + j) & 1 || Math.hypot(x0 + 0.075, z0 + 0.075) > 0.56) continue;
        g.quad([x0, y, z0 + 0.15], [x0 + 0.15, y, z0 + 0.15], [x0 + 0.15, y, z0], [x0, y, z0], c2);
      }
    } else {
      for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU; g.quad(P(0.5, y, a0), P(0.5, y, a1), P(0.56, y, a1), P(0.56, y, a0), c2); }
      // a lace doily in the middle
      for (let i = 0; i < 12; i++) { const a0 = (i / 12) * TAU, a1 = ((i + 1) / 12) * TAU; g.tri([0, y + 0.0005, 0], P(0.24, y + 0.0005, a1), P(0.24, y + 0.0005, a0), '#fbf8f0'); g.tri(P(0.24, y + 0.0005, a0), P(0.24, y + 0.0005, a1), P(0.27, y + 0.0005, (a0 + a1) / 2), '#fbf8f0'); }
    }
  },
  // three tiers of little cakes on a gilt stand
  cakes(g) {
    g.cyl(0, 0, 0, 0.012, 0.012, 0.42, 5, GOLD, { cap: false, smooth: false });
    [[0.02, 0.15], [0.17, 0.12], [0.31, 0.09]].forEach(([y, r], k) => {
      g.cyl(0, y, 0, r, r, 0.012, 10, '#f4efe4', { smooth: false, base: true }).cyl(0, y, 0, r + 0.006, r + 0.006, 0.016, 10, GOLD, { cap: false, smooth: false });
      const n = 6 - k * 2;
      for (let i = 0; i < n; i++) { const a = (i / n) * TAU + k; g.cube(Math.cos(a) * r * 0.6, y + 0.035, Math.sin(a) * r * 0.6, 0.055, 0.045, 0.055, ['#f0c0cc', '#f6e2a8', '#c4dcb8', '#e8b07c', '#fff2dc', '#d898b4'][(i + k) % 6]); }
    });
    g.blob(0, 0.44, 0, 0.02, 0, GOLD);
  },
  // sandwiches, the crusts off, in triangles on a plate
  sandwiches(g) {
    g.cyl(0, 0, 0, 0.13, 0.145, 0.012, 12, '#f6f1e6', { smooth: false });
    const tri = [[-0.036, -0.021], [0.036, -0.021], [0, 0.041]];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU + 0.3;
      g.at(Math.cos(a) * 0.07, 0.012, Math.sin(a) * 0.07, -a + HALF);
      g.extrude(tri, 0, 0.014, '#f2e6c8', { top: '#f7efdc' }).extrude(tri.map(([x, z]) => [x * 0.95, z * 0.95]), 0.014, 0.006, i % 2 ? '#c8d89a' : '#f0d0c8').extrude(tri, 0.02, 0.014, '#f2e6c8', { top: '#f7efdc' });
      g.pop();
    }
  },
  // a round cake on a gold board with a quarter of it gone, and the slice on a plate beside it
  cakeCut(g, c) {
    g.cyl(0, 0, 0, 0.21, 0.21, 0.018, 14, GOLD, { smooth: false });
    const poly = [[0, 0]]; for (let i = 0; i <= 12; i++) { const a = (i / 12) * 1.5 * Math.PI; poly.push([Math.cos(a) * 0.17, Math.sin(a) * 0.17]); }
    g.extrude(poly, 0.018, 0.075, '#f2dca8', { top: '#f3e0a0' }).extrude(poly, 0.093, 0.035, c, { top: '#fff6f2' });
    g.cyl(0.27, 0, -0.12, 0.08, 0.085, 0.01, 10, '#f6f1e6', { smooth: false });
    g.extrude([[0.24, -0.12], [0.33, -0.15], [0.33, -0.09]], 0.01, 0.07, '#f2dca8', { top: c });
  },
  teapot(g, c) {
    g.blob(0, 0.085, 0, [0.085, 0.075, 0.085], 1, c, { shadeBottom: 0.8 });
    g.tube([[0.07, 0.06, 0], [0.12, 0.1, 0], [0.155, 0.145, 0]], 0.012, 5, '#efe8da');
    g.tube([[-0.07, 0.13, 0], [-0.125, 0.11, 0], [-0.12, 0.05, 0], [-0.075, 0.04, 0]], 0.01, 4, '#efe8da');
    g.cyl(0, 0.155, 0, 0.04, 0.03, 0.02, 8, GOLD, { smooth: false }).blob(0, 0.18, 0, 0.013, 0, GOLD);
  },
  // a cup on its saucer, with tea in it and a handle
  cup(g, c) {
    g.cyl(0, 0, 0, 0.066, 0.07, 0.008, 10, '#f6f1e6', { smooth: false });
    g.cyl(0, 0.008, 0, 0.03, 0.043, 0.05, 8, c, { top: '#7a4a22', smooth: false });
    g.tube([[0.041, 0.047, 0], [0.066, 0.042, 0], [0.064, 0.022, 0], [0.037, 0.018, 0]], 0.005, 3, c, { smooth: false });
  },
  // a milk jug and a sugar bowl
  milk(g, c) { g.cyl(0, 0, 0, 0.035, 0.04, 0.09, 8, c, { top: '#fbf8f0', smooth: false }); g.cyl(0.11, 0, 0.03, 0.04, 0.05, 0.05, 8, c, { top: '#f8f6f2', smooth: false }); },
  // reading spectacles, folded, on the cloth
  specs(g) {
    for (const sx of [-0.034, 0.034]) g.tube(ring3(sx, 0.006, 0, 0.026, 0.02, 10), 0.0028, 3, '#2a2420', { smooth: false });
    rod(g, [-0.009, 0.008, 0], [0.009, 0.008, 0], 0.002, '#2a2420', 3);
    for (const sx of [-0.058, 0.058]) rod(g, [sx, 0.006, 0], [sx * 0.6, 0.005, 0.1], 0.002, '#2a2420', 3);
  },
  // a handbag on the floor, its clasp and handle
  bag(g, c) {
    g.box(-0.15, 0, -0.05, 0.15, 0.2, 0.05, c);
    g.box(-0.155, 0.16, -0.056, 0.155, 0.2, 0.056, mixc(c, '#000000', 0.25));
    g.tube([[-0.09, 0.2, 0], [-0.07, 0.29, 0], [0.07, 0.29, 0], [0.09, 0.2, 0]], 0.008, 4, mixc(c, '#000000', 0.35), { smooth: false });
    g.box(-0.016, 0.15, -0.062, 0.016, 0.17, -0.055, GOLD);
  },
  // a dance card with its little pencil on a cord
  dcard(g, c) { g.box(-0.04, 0, -0.06, 0.04, 0.004, 0.06, c).box(-0.036, 0.004, -0.056, 0.036, 0.005, 0.056, '#fbf8f0'); rod(g, [0.05, 0.004, -0.05], [0.06, 0.004, 0.05], 0.003, GOLD2, 3); },
  // a walking stick leaning (its top toward +z), and one hooked over the back of a gilt chair (in the chair's frame)
  stick(g, c) {
    g.tube([[0, 0, 0], [0, 0.84, 0.17]], 0.013, 5, c, { smooth: false });
    g.tube([[0, 0.84, 0.17], [0, 0.91, 0.18], [0, 0.93, 0.1], [0, 0.88, 0.05]], 0.015, 5, c, { smooth: false });
    g.cyl(0, 0, 0, 0.017, 0.017, 0.045, 5, '#2a2622', { smooth: false });
  },
  hooked(g, c) {
    g.tube([[0.12, 0.06, 0.258], [0.12, 0.94, 0.238]], 0.012, 5, c, { smooth: false });
    g.tube([[0.12, 0.94, 0.238], [0.12, 1.005, 0.215], [0.12, 1.0, 0.165], [0.12, 0.945, 0.148]], 0.013, 5, c, { smooth: false });
    g.cyl(0.12, 0.015, 0.258, 0.016, 0.016, 0.045, 5, '#2a2622', { smooth: false });
  },
  // a walking frame with its owner's ribbon tied on
  wframe(g, c) {
    const al = '#c4c8cc';
    for (const sx of [-1, 1]) {
      g.tube([[sx * 0.27, 0, -0.2], [sx * 0.25, 0.82, -0.12]], 0.013, 5, al, { smooth: false }).tube([[sx * 0.27, 0, 0.22], [sx * 0.25, 0.82, 0.1]], 0.013, 5, al, { smooth: false });
      g.tube([[sx * 0.25, 0.83, -0.14], [sx * 0.25, 0.84, 0.12]], 0.02, 5, '#3a3a3a', { smooth: false });
      g.cyl(sx * 0.27, 0, -0.2, 0.026, 0.026, 0.035, 6, '#2a2a2a').cyl(sx * 0.27, 0, 0.22, 0.026, 0.026, 0.035, 6, '#2a2a2a');
    }
    g.tube([[-0.25, 0.82, -0.12], [0.25, 0.82, -0.12]], 0.013, 5, al, { smooth: false }).tube([[-0.26, 0.36, -0.17], [0.26, 0.36, -0.17]], 0.01, 4, al, { smooth: false });
    g.box(0.12, 0.56, -0.14, 0.17, 0.81, -0.125, c).box(-0.2, 0.6, -0.145, -0.12, 0.7, -0.12, c);
  },
  // a coat on a hook (the hook at the origin), a pair of shoes (toes toward -z)
  coat(g, c) {
    g.cyl(0, -1.0, 0, 0.21, 0.19, 0.84, 8, c, { squash: [1, 0.3], smooth: true, base: true });
    g.cyl(0, -0.16, 0, 0.23, 0.1, 0.08, 8, mixc(c, '#ffffff', 0.08), { squash: [1, 0.45], smooth: true });
    for (const sx of [-1, 1]) g.cyl(sx * 0.2, -0.9, 0, 0.045, 0.05, 0.72, 5, mixc(c, '#000000', 0.12), { smooth: false });
    g.box(-0.012, -0.95, -0.075, 0.012, -0.2, -0.06, mixc(c, '#000000', 0.25));
    g.box(-0.012, -0.035, -0.012, 0.012, 0.02, 0.012, GOLD);
  },
  shoes(g, c) { for (const sx of [-0.065, 0.065]) g.box(sx - 0.045, 0, -0.13, sx + 0.045, 0.065, 0.13, c, { skip: 'b' }).box(sx - 0.045, 0.065, 0.03, sx + 0.045, 0.11, 0.13, mixc(c, '#000000', 0.12), { skip: 'b' }); },
  // one shoe of a pair kicked over on its side
  shoeOver(g, c) { g.box(-0.11, 0, -0.045, 0.15, 0.065, 0.045, c, { skip: 'b' }).box(0.05, 0.03, -0.045, 0.15, 0.1, 0.045, mixc(c, '#000000', 0.15)); },
  urn(g) {
    g.cyl(0, 0, 0, 0.17, 0.2, 0.06, 10, GOLD2).cyl(0, 0.06, 0, 0.19, 0.2, 0.52, 12, '#cfcac0', { smooth: true }).cyl(0, 0.58, 0, 0.2, 0.08, 0.1, 12, '#d6d0c6').blob(0, 0.7, 0, 0.04, 0, GOLD);
    g.box(-0.02, 0.12, -0.27, 0.02, 0.16, -0.18, GOLD);
  },
  mstand(g) {
    g.cyl(0, 0, 0, 0.012, 0.012, 1.0, 4, '#2a2826', { cap: false });
    for (let i = 0; i < 3; i++) { const a = (i * TAU) / 3; g.tube([[0, 0.3, 0], [Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22]], 0.008, 3, '#2a2826'); }
    g.box(-0.25, 0.92, -0.02, 0.25, 1.24, 0.0, '#2a2826').box(-0.23, 0.95, -0.035, 0.23, 1.22, -0.02, '#f4efe0');
  },
  stool(g, c) { for (let i = 0; i < 3; i++) { const a = (i * TAU) / 3; g.box(Math.cos(a) * 0.13 - 0.018, 0, Math.sin(a) * 0.13 - 0.018, Math.cos(a) * 0.13 + 0.018, 0.44, Math.sin(a) * 0.13 + 0.018, WOODD, { skip: 'tb' }); } g.cyl(0, 0.44, 0, 0.17, 0.17, 0.04, 8, c, { smooth: false, base: true }); },
  bench(g, c) { for (const x of [-0.95, 0.95]) g.box(x - 0.03, 0, -0.13, x + 0.03, 0.41, 0.13, WOODD, { skip: 'tb' }); g.box(-1.2, 0.41, -0.16, 1.2, 0.45, 0.16, c); },
  table(g, c) { for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * 0.36 - 0.025, 0, sz * 0.36 - 0.025, sx * 0.36 + 0.025, 0.71, sz * 0.36 + 0.025, WOODD, { skip: 'tb' }); g.box(-0.43, 0.71, -0.43, 0.43, 0.75, 0.43, c); },
};
function bake(g, kind, p, yaw = 0, c = '#ffffff', o = {}) { g.at(p[0], p[1], p[2], yaw, o.scale || 1); FURN[kind](g, c, o); g.pop(); return g; }
// a point given in a figure's own metres (it faces +z), for a figure standing at p turned by yaw (Geo.at's turn)
const place = (p, yaw, l) => [p[0] + l[0] * Math.cos(yaw) + l[2] * Math.sin(yaw), p[1] + l[1], p[2] - l[0] * Math.sin(yaw) + l[2] * Math.cos(yaw)];

// ---------------------------------------------------------------- the way in: the cloakroom corridor and the vestibule
// Nine metres of corridor: coats on pegs and the rack of sticks on the left, the outdoor shoes, the bench and the
// cloakroom hatch on the right, the double doors at the end already opening.
function* cloakroom(deck, rng, folk) {
  const B = deck.bucket(-27, 0, 'cloak'), g = B.g, f = B.f;
  // floors: mint carpet down the corridor with a gold edge, pale marble in the vestibule
  f.floor(KX0, -KZ, KX1, KZ, 0, '#5f7a6c', { emit: 0.02 });
  for (const s of [-1, 1]) f.floor(KX0, s * 1.2 - 0.04, KX1, s * 1.2 + 0.04, 0.004, GOLD2, { emit: 0.05 });
  f.floor(VX0, -VZ, -18.3, VZ, 0, '#e9e1cf', { emit: 0.6 });
  f.floor(VX0 + 0.5, -2.6, -18.6, 2.6, 0.003, '#7a9a8a', { emit: 0.4 });
  // the walls: mahogany to the rail, ivory above, a gold cornice; the cloakroom's hatch in the right hand wall
  const HX0 = -26.6, HX1 = -24.2;
  g.box(KX0, 0, -KZ - 0.25, KX1, KH, -KZ, IVORY2, { skip: 'tbnwe' });
  g.box(KX0, 0, KZ, HX0, KH, KZ + 0.25, IVORY2, { skip: 'tbswe' }).box(HX1, 0, KZ, KX1, KH, KZ + 0.25, IVORY2, { skip: 'tbswe' }).box(HX0, 2.3, KZ, HX1, KH, KZ + 0.25, IVORY2, { skip: 'tsw' });
  g.box(KX0 - 0.25, 0, -KZ, KX0, KH, KZ, IVORY2, { skip: 'tbw' });
  for (const s of [-1, 1]) {
    const zi = s * KZ, d = -s;
    for (const [a, b] of s < 0 ? [[KX0, KX1]] : [[KX0, HX0], [HX1, KX1]]) {
      g.box(a, 0, Math.min(zi, zi + d * 0.03), b, 1.0, Math.max(zi, zi + d * 0.03), WOODD, { skip: 'b' });
      g.box(a, 0.98, Math.min(zi, zi + d * 0.05), b, 1.05, Math.max(zi, zi + d * 0.05), GOLD2, {});
      g.box(a, KH - 0.14, Math.min(zi, zi + d * 0.1), b, KH, Math.max(zi, zi + d * 0.1), GOLD2, { skip: 't' });
    }
  }
  g.floor(KX0, -KZ, KX1, KZ, KH, IVORY2, { down: true });
  for (let x = KX0 + 1.5; x < KX1; x += 3) {
    g.floor(x - 0.45, -0.28, x + 0.45, 0.28, KH - 0.02, '#fff2d8', { down: true, emit: 3.2 });
    deck.glow([{ p: [x, KH - 0.06, 0], color: '#ffe6c0', power: 1.0, size: 1.0 }]);
  }
  // the cloakroom behind its hatch: a counter, rails of coats, the attendant
  g.box(HX0, 0, KZ - 0.06, HX1, 1.0, KZ + 0.45, WOODD, { top: GOLD2, skip: 'b' });
  g.box(HX0, 0, KZ + 0.25, HX0 + 0.1, 2.3, KZ + 2.8, IVORY, { skip: 'tb' }).box(HX1 - 0.1, 0, KZ + 0.25, HX1, 2.3, KZ + 2.8, IVORY, { skip: 'tb' });
  g.box(HX0, 0, KZ + 2.8, HX1, 2.3, KZ + 2.9, IVORY2, { skip: 'tb' }).floor(HX0, KZ + 0.25, HX1, KZ + 2.8, 2.3, IVORY2, { down: true, emit: 0.4 });
  f.floor(HX0, KZ + 0.25, HX1, KZ + 2.8, 0, '#7a6a58');
  const COATS = ['#8a6a4a', '#3a3f4a', '#5a3a4a', '#6a7a6a', '#b0a080', '#2f3a3a', '#7a2f2f', '#c8b898', '#4a5a7a', '#9a8a6a'];
  for (const z of [KZ + 1.5, KZ + 2.4]) {
    rod(g, [HX0 + 0.1, 2.0, z], [HX1 - 0.1, 2.0, z], 0.02, GOLD2);
    for (let x = HX0 + 0.3; x < HX1 - 0.2; x += 0.24) bake(g, 'coat', [x + rng.f(-0.04, 0.04), 1.98, z], HALF + rng.f(-0.2, 0.2), rng.pick(COATS));
  }
  deck.glow([{ p: [(HX0 + HX1) / 2, 2.2, KZ + 1.6], color: '#ffe0b0', power: 1.2, size: 1.6 }]);
  folk.push({ p: [-25.4, 0, KZ + 0.85], yaw: Math.PI, cast: 'b2', pose: 'stand', color: '#2f3a5a', look: [2, 1, 3] });
  deck.sign('Cloakroom', { at: [(HX0 + HX1) / 2, 2.5, KZ - 0.01], n: [0, -1], h: 0.26, style: 'plate', font: 'cond', track: 0.2 });
  deck.sign(['Cloaks 0.01', 'Sticks and frames free', 'Dancing shoes on, please'], { at: [HX1 + 0.75, 1.6, KZ - 0.02], n: [0, -1], h: 0.62, w: 0.9, style: 'chalk', font: 'hand', head: false });
  yield 'tea: cloakroom';

  // on the left: coats on pegs, then the sticks in their rack, every one somebody's
  rod(g, [KX0 + 0.3, 1.8, -KZ + 0.06], [-27.7, 1.8, -KZ + 0.06], 0.025, GOLD2);
  for (let x = KX0 + 0.55; x < -27.9; x += 0.36) bake(g, 'coat', [x, 1.8, -KZ + 0.14], rng.f(-0.12, 0.12), rng.pick(COATS));
  rod(g, [-27.4, 0.78, -KZ + 0.1], [-23.0, 0.78, -KZ + 0.1], 0.022, GOLD2);
  for (const x of [-27.3, -25.2, -23.1]) rod(g, [x, 0, -KZ + 0.1], [x, 0.8, -KZ + 0.1], 0.02, GOLD2);
  for (let x = -27.25; x < -23.1; x += rng.f(0.09, 0.15)) bake(g, 'stick', [x, 0, -KZ + 0.34], Math.PI + rng.f(-0.18, 0.18), rng.pick(WOODS));
  deck.sign('Sticks', { at: [-25.2, 1.32, -KZ + 0.02], n: [0, 1], h: 0.22, style: 'plate', font: 'cond', track: 0.25 });
  deck.sign(['Take your own.', 'They are not all the same', 'whatever you think.'], { at: [-28.9, 1.25, -KZ + 0.02], n: [0, 1], h: 0.38, w: 0.95, style: 'paper', font: 'serif', head: false });
  // on the right: the outdoor shoes pair by pair, a bench where a man is changing his, the frames parked by the hatch
  const X0S = KX0 + 0.4, X1S = HX0 - 0.35;
  g.box(X0S, 0, KZ - 0.38, X1S, 0.05, KZ, WOODD, { skip: 'b' }).box(X0S, 0.34, KZ - 0.38, X1S, 0.38, KZ, WOODD);
  for (const x of [X0S, (X0S + X1S) / 2, X1S - 0.04]) g.box(x, 0, KZ - 0.38, x + 0.04, 0.38, KZ, WOODD, { skip: 'b' });
  const SHOE = ['#3a2a22', '#5a3a2a', '#2f2f30', '#7e3f33', '#8a6a4a', '#4a4a5a', '#b0a090', '#6a2a3a', '#2a3a5a'];
  for (const y of [0.05, 0.38]) for (let x = X0S + 0.2; x < X1S - 0.15; x += rng.f(0.26, 0.32)) if (rng() < 0.88) bake(g, 'shoes', [x, y, KZ - 0.19], rng.f(-0.15, 0.15), rng.pick(SHOE));
  deck.sign('Outdoor shoes', { at: [(X0S + X1S) / 2, 1.42, KZ - 0.02], n: [0, -1], h: 0.24, style: 'plate', font: 'cond', track: 0.18 });
  bake(g, 'bench', [-27.9, 0, KZ - 0.78], 0, '#8a6a4a', { scale: [0.5, 1, 1] });
  folk.push({ p: [-28.2, 0.45, KZ - 0.78], yaw: Math.PI, cast: 'a2', v: 'bald', pose: 'shoe', color: '#4a3a2e' });
  bake(g, 'shoes', [-28.55, 0, KZ - 1.3], 0.6, '#d8b860');
  bake(g, 'shoeOver', [-28.05, 0, KZ - 1.35], 2.2, '#3a2a22');
  for (let i = 0; i < 3; i++) bake(g, 'wframe', [-23.85 + i * 0.5, 0, KZ - 0.42], rng.f(-0.1, 0.1), rng.pick(['#e05a6a', '#5aa0e0', '#f0d040', '#70c080', '#c080e0']));
  deck.sign('Frames', { at: [-23.35, 1.42, KZ - 0.02], n: [0, -1], h: 0.2, style: 'plate', font: 'cond', track: 0.25 });
  yield 'tea: cloakroom';

  // the vestibule: marble, mint panels, the doors with their pediment, and on an easel tonight's bill
  g.box(VX0, 0, -VZ - 0.25, -18.3, VH, -VZ, IVORY, { skip: 'tbnwe' }).box(VX0, 0, VZ, -18.3, VH, VZ + 0.25, IVORY, { skip: 'tbswe' });
  g.box(VX0 - 0.25, 0, -VZ, VX0, VH, -KZ, IVORY, { skip: 'tbw' }).box(VX0 - 0.25, 0, KZ, VX0, VH, VZ, IVORY, { skip: 'tbw' }).box(VX0 - 0.25, KH, -KZ, VX0, VH, KZ, IVORY, { skip: 'tw' });
  for (const s of [-1, 1]) {
    const zi = s * VZ, d = -s;
    g.box(VX0, 0, Math.min(zi, zi + d * 0.04), -18.3, 1.05, Math.max(zi, zi + d * 0.04), MINT2, { skip: 'b' });
    g.box(VX0, 1.03, Math.min(zi, zi + d * 0.06), -18.3, 1.09, Math.max(zi, zi + d * 0.06), GOLD, {});
    g.box(VX0, VH - 0.2, Math.min(zi, zi + d * 0.14), -18.3, VH, Math.max(zi, zi + d * 0.14), GOLD2, { skip: 't' });
  }
  g.floor(VX0, -VZ, -18.3, VZ, VH - 0.03, IVORY, { down: true });
  g.lathe(-20.4, VH - 0.02, 0, [[0.6, 0], [0.45, -0.05], [0.2, -0.08], [0, -0.09]], 16, GOLD2);
  deck.glow([{ p: [-20.4, VH - 0.5, 0], color: '#ffe2b4', power: 2.2, size: 1.5 }]);
  g.cyl(-20.4, VH - 0.6, 0, 0.18, 0.28, 0.5, 10, '#fff0d0', { emit: 2.2, cap: false });
  // the bill, turned to whoever comes in
  const EX = -21.2, EZ = -1.95, en = [-0.9, 0.44];
  rod(g, [EX - 0.3, 0, EZ - 0.2], [EX + 0.02, 2.0, EZ + 0.02], 0.02, WOODD);
  rod(g, [EX + 0.12, 0, EZ + 0.36], [EX + 0.02, 2.0, EZ + 0.02], 0.02, WOODD);
  rod(g, [EX + 0.42, 0, EZ - 0.2], [EX + 0.02, 2.0, EZ + 0.02], 0.02, WOODD);
  deck.sign(["Tonight's dusk", 'HESK', 'From five. Ends on green.', 'Seats by auction, terraces nine to fourteen'], { at: [EX - 0.07, 1.42, EZ + 0.04], n: en, h: 0.92, w: 0.68, style: 'board', font: 'serif', ground: '#1f2a33', ink: '#f2d58a', head: true });
  deck.sign('(We shall not be going.)', { at: [EX - 0.09, 0.84, EZ + 0.05], n: en, h: 0.19, w: 0.66, style: 'card', font: 'hand', ground: '#efe6cf', ink: '#2a3a7a' });
  // the afternoon's programme, and a table of dance cards
  deck.sign(['This afternoon', 'Waltz', 'Leaping waltz', 'Tea', 'The dusk waltz (indoors)', 'Last waltz, slowly'], { at: [-20.6, 1.75, VZ - 0.03], n: [0, -1], h: 1.0, w: 0.82, style: 'paper', font: 'serif', head: true });
  bake(g, 'table', [-20.6, 0, VZ - 0.6], 0, '#c9a24a');
  for (let i = 0; i < 5; i++) bake(g, 'dcard', [-20.85 + i * 0.12, 0.75, VZ - 0.6 + (i % 2) * 0.08], Math.PI + i * 0.2, ['#f0c0cc', '#c4dcb8', '#9fb8d8', '#f6e2a8', '#e0c0d0'][i]);
  folk.push({ p: [-21.3, 0, VZ - 1.05], yaw: 0.9, cast: 'b3', v: 'violet', color: '#9fb8d8' }, { p: [-20.2, 0, VZ - 1.25], yaw: -0.6, cast: 'b2', color: '#c8a2c8' });
  // the double doors' surround and pediment, on the vestibule side
  g.box(-18.42, 0, -DOOR_W / 2 - 0.22, -18.3, DOOR_H + 0.18, -DOOR_W / 2, GOLD, { skip: 'b' }).box(-18.42, 0, DOOR_W / 2, -18.3, DOOR_H + 0.18, DOOR_W / 2 + 0.22, GOLD, { skip: 'b' });
  g.box(-18.42, DOOR_H, -DOOR_W / 2 - 0.22, -18.3, DOOR_H + 0.18, DOOR_W / 2 + 0.22, GOLD);
  g.extrude([[-18.3, -1.7], [-18.3, 1.7], [-18.5, 1.6], [-18.5, -1.6]], DOOR_H + 0.18, 0.1, GOLD2);
  deck.sign('The Gilt Room', { at: [-18.33, DOOR_H + 0.47, 0], n: [-1, 0], h: 0.36, w: 2.2, style: 'board', font: 'italic', ground: MINTD, ink: '#fff2cc' });
  yield 'tea: vestibule';
}

// ---------------------------------------------------------------- the Gilt Room
// One wall's dressing: a mint dado and gold rail, ivory pilasters with gold capitals, mint silk between them in gold
// frames, a frieze and a cornice. axis: the way the wall runs ('x' or 'z'); at: its inner face; d: the way into the room.
function wallSet(g, axis, at, d, from, to, gaps, sconces) {
  const box = (u0, u1, y0, y1, depth, col, opts = {}) => {
    const v0 = Math.min(at, at + d * depth), v1 = Math.max(at, at + d * depth);
    if (axis === 'x') g.box(u0, y0, v0, u1, y1, v1, col, opts); else g.box(v0, y0, u0, v1, y1, u1, col, opts);
  };
  const free = (u0, u1, y) => !gaps.some(([a, b, h]) => u1 > a && u0 < b && y < h);
  // the stretches between the gaps, at a height
  const runs = (y) => { const out = []; let u = from; for (const [a, b, h] of [...gaps].sort((p, q) => p[0] - q[0])) { if (y < h) { if (a > u) out.push([u, a]); u = Math.max(u, b); } } if (to > u) out.push([u, to]); return out; };
  for (const [a, b] of runs(0.5)) { box(a, b, 0, 0.95, 0.05, MINT2, { skip: 'b' }); box(a, b, 0, 0.12, 0.07, GOLDD, { skip: 'b' }); box(a, b, 0.93, 1.0, 0.08, GOLD); }
  for (const [a, b] of runs(6)) { box(a, b, 5.95, 6.12, 0.06, GOLD); box(a, b, 6.75, 6.92, 0.26, GOLD2); box(a, b, 6.92, RH, 0.46, IVORY2, { skip: 't' }); }
  for (let u = from + 1.5; u < to - 0.5; u += 3) {
    if (free(u - 0.35, u + 0.35, 1)) {
      box(u - 0.3, u + 0.3, 0, 1.0, 0.2, IVORY2, { skip: 'b' }); box(u - 0.32, u + 0.32, 0.94, 1.02, 0.22, GOLD);
      box(u - 0.26, u + 0.26, 1.0, 5.6, 0.15, IVORY);
      for (const k of [-0.12, 0, 0.12]) box(u + k - 0.015, u + k + 0.015, 1.15, 5.45, 0.16, GOLD2, { skip: 'tb' });
      box(u - 0.34, u + 0.34, 5.6, 5.95, 0.22, GOLD);
      if (sconces) sconces.push(axis === 'x' ? [u, 2.75, at + d * 0.3] : [at + d * 0.3, 2.75, u]);
    }
    // silk between this pilaster and the next, in a gold frame
    const a = u + 0.5, b = u + 2.5;
    if (b < to - 0.2 && free(a, b, 1.3)) {
      box(a, b, 1.3, 4.9, 0.025, MINT, { skip: 'b' });
      box(a, b, 1.25, 1.31, 0.05, GOLD); box(a, b, 4.89, 4.95, 0.05, GOLD); box(a - 0.06, a, 1.25, 4.95, 0.05, GOLD); box(b, b + 0.06, 1.25, 4.95, 0.05, GOLD);
    }
  }
}

function chandelier(g, cx, cz, glows) {
  rod(g, [cx, RH - 0.4, cz], [cx, 6.2, cz], 0.025, GOLD2);
  g.lathe(cx, RH - 0.42, cz, [[0.55, 0.0], [0.4, -0.06], [0.15, -0.1], [0.0, -0.11]], 14, GOLD2);
  g.lathe(cx, 5.62, cz, [[0.04, 0.6], [0.2, 0.52], [0.34, 0.36], [0.38, 0.2], [0.3, 0.06], [0.1, 0]], 12, GOLD);
  g.tube(ring3(cx, 5.28, cz, 1.05, 1.05, 28), 0.03, 5, GOLD).tube(ring3(cx, 4.98, cz, 0.62, 0.62, 20), 0.025, 5, GOLD);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU, c = Math.cos(a), s = Math.sin(a), P = (r, y) => [cx + c * r, y, cz + s * r];
    g.tube([P(0.3, 5.7), P(0.7, 5.6), P(0.95, 5.3), P(1.1, 5.32), P(1.15, 5.42)], 0.018, 4, GOLD);
    g.lathe(cx + c * 1.15, 5.42, cz + s * 1.15, [[0.0, 0], [0.06, 0.02], [0.05, 0.06]], 6, GOLD);
    g.cyl(cx + c * 1.15, 5.48, cz + s * 1.15, 0.025, 0.018, 0.12, 5, '#fff4dc', { emit: 4, smooth: false });
    glows.push({ p: P(1.15, 5.62), color: '#ffe0a8', power: 2.6, size: 0.24 });
    for (let k = 0; k < 2; k++) g.blob(cx + Math.cos(a + 0.26) * 1.05, 5.12 - k * 0.12, cz + Math.sin(a + 0.26) * 1.05, [0.022, 0.05, 0.022], 0, '#fff8ea', { emit: 0.9, shadeBottom: 1 });
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2, c = Math.cos(a), s = Math.sin(a), P = (r, y) => [cx + c * r, y, cz + s * r];
    g.tube([P(0.25, 5.62), P(0.55, 5.0), P(0.66, 5.02), P(0.68, 5.1)], 0.016, 4, GOLD);
    g.cyl(cx + c * 0.68, 5.1, cz + s * 0.68, 0.022, 0.016, 0.1, 5, '#fff4dc', { emit: 4, smooth: false });
    glows.push({ p: P(0.68, 5.25), color: '#ffe2b0', power: 2.2, size: 0.2 });
    g.blob(cx + c * 0.62, 4.86, cz + s * 0.62, [0.025, 0.06, 0.025], 0, '#fff8ea', { emit: 0.9, shadeBottom: 1 });
  }
  g.lathe(cx, 4.55, cz, [[0.0, 0], [0.07, 0.12], [0.1, 0.3], [0.05, 0.45], [0.04, 1.07]], 8, GOLD);
  g.blob(cx, 4.5, cz, [0.05, 0.09, 0.05], 0, '#fff8ea', { emit: 1.2 });
  glows.push({ p: [cx, 5.3, cz], color: '#ffd598', power: 0.55, size: 3.6 });
}

function* ballroom(deck, rng, sconces) {
  const B = deck.bucket(0, 0, 'room'), g = B.g, f = B.f;
  // the floor: sprung parquet, polished, in a dark border with a brass line; mint carpet round it with a gold key
  f.tint(1).floor(FX0, FZ0, FX1, FZ1, 0, PARQ, { emit: 0.95 }).tint(0);
  const bw = 0.32;
  for (const [x0, z0, x1, z1] of [[FX0 - bw, FZ0 - bw, FX1 + bw, FZ0], [FX0 - bw, FZ1, FX1 + bw, FZ1 + bw], [FX0 - bw, FZ0, FX0, FZ1], [FX1, FZ0, FX1 + bw, FZ1]]) f.floor(x0, z0, x1, z1, 0, '#5a3a24', { emit: 0.8 });
  for (const [x0, z0, x1, z1] of [[FX0 - 0.2, FZ0 - 0.2, FX1 + 0.2, FZ0 - 0.16], [FX0 - 0.2, FZ1 + 0.16, FX1 + 0.2, FZ1 + 0.2], [FX0 - 0.2, FZ0 - 0.2, FX0 - 0.16, FZ1 + 0.2], [FX1 + 0.16, FZ0 - 0.2, FX1 + 0.2, FZ1 + 0.2]]) f.floor(x0, z0, x1, z1, 0.002, GOLD, { emit: 0.9 });
  const E = 0.002;
  f.floor(RX0, RZ0, RX1, FZ0 - bw, 0, CARPET).floor(RX0, FZ1 + bw, RX1, RZ1, 0, CARPET).floor(RX0, FZ0 - bw, FX0 - bw, FZ1 + bw, 0, CARPET).floor(FX1 + bw, FZ0 - bw, RX1, FZ1 + bw, 0, CARPET);
  for (const k of [0.95, 1.2]) {
    f.floor(RX0 + k, RZ0 + k, RX1 - k, RZ0 + k + 0.06, E, GOLD2).floor(RX0 + k, RZ1 - k - 0.06, RX1 - k, RZ1 - k, E, GOLD2);
    f.floor(RX0 + k, RZ0 + k, RX0 + k + 0.06, RZ1 - k, E, GOLD2).floor(RX1 - k - 0.06, RZ0 + k, RX1 - k, RZ1 - k, E, GOLD2);
  }
  for (const c of WIN) f.floor(c - WIN_W / 2, RZ0 - 0.3, c + WIN_W / 2, RZ0, 0, '#d9cfb8', { emit: 0.5 });
  yield 'tea: floor';
  // the walls: the anti wall has the double doors; the front wall is piers between the windows and the wall over them
  const edges = [RX0, ...WIN.flatMap((c) => [c - WIN_W / 2, c + WIN_W / 2]), RX1];
  for (let i = 0; i < edges.length; i += 2) g.box(edges[i], 0, RZ0 - 0.3, edges[i + 1], RH, RZ0, IVORY, { skip: 'tbn' + (i === 0 ? 'w' : '') + (i === edges.length - 2 ? 'e' : '') });
  for (const c of WIN) g.box(c - WIN_W / 2, WIN_H, RZ0 - 0.3, c + WIN_W / 2, RH, RZ0, IVORY, { skip: 'tnwe' });
  g.box(RX0, 0, RZ1, RX1, RH, RZ1 + 0.3, IVORY, { skip: 'tbswe' });
  g.box(RX0 - 0.3, 0, RZ0, RX0, RH, -DOOR_W / 2, IVORY, { skip: 'tbn' }).box(RX0 - 0.3, 0, DOOR_W / 2, RX0, RH, RZ1, IVORY, { skip: 'tbs' }).box(RX0 - 0.3, DOOR_H, -DOOR_W / 2, RX0, RH, DOOR_W / 2, IVORY, { skip: 't' });
  g.box(RX1, 0, RZ0, RX1 + 0.3, RH, RZ1, IVORY, { skip: 'tbe' });
  wallSet(g, 'x', RZ0, 1, RX0, RX1, WIN.map((c) => [c - WIN_W / 2 - 0.04, c + WIN_W / 2 + 0.04, WIN_H + 0.05]), sconces);
  wallSet(g, 'x', RZ1, -1, RX0, RX1, [[DAIS.x0 - 0.1, DAIS.x1 + 0.1, 0.2]], sconces);
  wallSet(g, 'z', RX0, 1, RZ0, RZ1, [[-DOOR_W / 2 - 0.3, DOOR_W / 2 + 0.3, DOOR_H + 0.5]], sconces);
  wallSet(g, 'z', RX1, -1, RZ0, RZ1, [], sconces);
  // the doors' surround on the room side
  g.box(RX0, 0, -DOOR_W / 2 - 0.24, RX0 + 0.12, DOOR_H + 0.2, -DOOR_W / 2, GOLD, { skip: 'b' }).box(RX0, 0, DOOR_W / 2, RX0 + 0.12, DOOR_H + 0.2, DOOR_W / 2 + 0.24, GOLD, { skip: 'b' }).box(RX0, DOOR_H, -DOOR_W / 2 - 0.24, RX0 + 0.12, DOOR_H + 0.2, DOOR_W / 2 + 0.24, GOLD);
  yield 'tea: walls';
  // the ceiling: mint coffers between ivory beams with gold fillets, a rose over each chandelier
  g.floor(RX0, RZ0, RX1, RZ1, RH, '#d4e8dc', { down: true, emit: 0.3 });
  for (let x = RX0 + 3; x < RX1 - 0.5; x += 3) { g.box(x - 0.18, RH - 0.42, RZ0, x + 0.18, RH, RZ1, IVORY, { skip: 't', emit: 0.35 }); g.box(x - 0.08, RH - 0.46, RZ0, x + 0.08, RH - 0.42, RZ1, GOLD, { skip: 't' }); }
  for (let z = RZ0 + 3.125; z < RZ1 - 0.5; z += 3.125) { g.box(RX0, RH - 0.4, z - 0.18, RX1, RH, z + 0.18, IVORY, { skip: 't', emit: 0.35 }); g.box(RX0, RH - 0.44, z - 0.08, RX1, RH - 0.4, z + 0.08, GOLD, { skip: 't' }); }
  yield 'tea: beams';
  const glows = [];
  for (const cx of [-9.5, -2, 5.5]) for (const cz of [-4.5, 4.5]) { chandelier(g, cx, cz, glows); g.lathe(cx, RH - 0.01, cz, [[0.9, 0], [0.7, -0.05], [0.3, -0.08], [0.0, -0.09]], 18, GOLD2); yield 'tea: chandeliers'; }
  // sconces: two bulbs on a gilt bracket on every pilaster
  for (const [x, y, z] of sconces) {
    const alongX = Math.abs(z) > 12, u = alongX ? [1, 0] : [0, 1];
    g.box(x - 0.05, y - 0.25, z - 0.05, x + 0.05, y + 0.05, z + 0.05, GOLD);
    for (const s of [-1, 1]) {
      const bx = x + u[0] * s * 0.2, bz = z + u[1] * s * 0.2;
      rod(g, [x, y - 0.1, z], [bx, y + 0.02, bz], 0.014, GOLD);
      g.cyl(bx, y + 0.02, bz, 0.03, 0.02, 0.1, 5, '#fff2d6', { emit: 3.5, smooth: false });
      glows.push({ p: [bx, y + 0.17, bz], color: '#ffd9a0', power: 1.6, size: 0.16 }, { p: [bx, y + 0.17, bz], color: '#ffcf8a', power: 0.12, size: 1.2 });
    }
  }
  deck.glow(glows);
  yield 'tea: ceiling';
}

// ---------------------------------------------------------------- the windows, the curtains, and the dusk
// The dusk behind the glass, brightest low down and rose higher up, as Hesk paints it. face: 1 toward +z, -1 away.
const DUSKBANDS = ['#ffc47a', '#ffb066', '#ff9c54', '#fb8a52', '#f27a58', '#e47062', '#d06a74', '#b86a86'];
function duskPane(g, x0, x1, y0, y1, z, e = 1.3, face = 1) {
  const n = DUSKBANDS.length;
  for (let k = 0; k < n; k++) {
    const ya = lerp(y0, y1, k / n), yb = lerp(y0, y1, (k + 1) / n), ek = e * (1 - (0.35 * k) / n);
    if (face > 0) g.quad([x0, ya, z], [x1, ya, z], [x1, yb, z], [x0, yb, z], DUSKBANDS[k], ek);
    else g.quad([x1, ya, z], [x0, ya, z], [x0, yb, z], [x1, yb, z], DUSKBANDS[k], ek);
  }
}
// One leaf of a drawn curtain: deep pleats from x0 to x1 hanging at z (the pleats stand toward the room), from y1 down
// to a hem at y0 with a gold fringe. lit: which edges ('l', 'r') the dusk comes round, warming the velvet there.
// pull: { side, d, y }: that edge drawn back toward the room by d at height y, as a hand holds it.
function curtain(g, x0, x1, y0, y1, z, lit = '', pull = null) {
  const n = Math.max(3, Math.round((x1 - x0) / 0.085)), rows = pull ? [y0, 0.45, pull.y - 0.5, pull.y, pull.y + 0.6, 3.4, y1] : [y0, y1];
  const P = (i, y) => {
    const u = i / n;
    let zz = z + (i % 2 ? 0.075 : 0) + 0.012 * Math.sin(u * 9.0);
    if (pull) { const e = pull.side === 'l' ? 1 - u : u; zz += pull.d * Math.pow(e, 3) * Math.exp(-((y - pull.y) ** 2) / 1.4); }
    return [x0 + (x1 - x0) * u, y, zz];
  };
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, warm = Math.max(lit.includes('l') ? 1 - (u * n) / 1.6 : 0, lit.includes('r') ? 1 - ((1 - u) * n) / 1.6 : 0, 0);
    const col = warm > 0 ? mixc(VELVET, DUSK, 0.55 * warm) : VELVET, e = 0.35 * warm;
    for (let j = 0; j < rows.length - 1; j++) g.quad(P(i, rows[j]), P(i + 1, rows[j]), P(i + 1, rows[j + 1]), P(i, rows[j + 1]), col, e);
    const a = P(i, y0), b = P(i + 1, y0);
    g.quad([a[0], y0, a[2] + 0.006], [b[0], y0, b[2] + 0.006], [b[0], y0 + 0.12, b[2] + 0.006], [a[0], y0 + 0.12, a[2] + 0.006], GOLD2);
  }
}
// a stripe of dusk on the floor, from the window to z1, w wide at the window and wider as it goes, fading
function stripe(g, xc, w, z1, y = 0.007, bands = 7) {
  for (let k = 0; k < bands; k++) {
    const za = lerp(RZ0 - 0.25, z1, k / bands), zb = lerp(RZ0 - 0.25, z1, (k + 1) / bands), u = k / bands;
    const wa = (w * (1 + (0.7 * k) / bands)) / 2, wb = (w * (1 + (0.7 * (k + 1)) / bands)) / 2;
    g.quad([xc - wb, y, zb], [xc + wb, y, zb], [xc + wa, y, za], [xc - wa, y, za], mixc('#c8743c', DUSK, 0.55 - 0.3 * u), 0.62 * (1 - 0.7 * u));
  }
}
// the light in the air over a stripe: two faint sheets either side of the gap, added to whatever is behind them
function lightSheet(frame, xc, w) {
  const pos = [], col = [];
  const P = (x, y, z, k) => { const v = frame.point(x, y, z); pos.push(v.x, v.y, v.z); col.push(0.62 * k, 0.3 * k, 0.1 * k); };
  for (const x of [xc - w / 2, xc + w / 2]) { P(x, 0.02, CURT_Z, 0.2); P(x, WIN_H - 0.3, CURT_Z, 0.08); P(x, 0.02, STRIPE_Z, 0); }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new Float32BufferAttribute(col, 3));
  const m = new Mesh(geo, new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, fog: false, toneMapped: false }));
  m.renderOrder = 6;
  return m;
}

function* windows(deck, frame, anim) {
  const B = deck.bucket(0, -12, 'windows'), g = B.g, c = B.c, glows = [];
  const Y0 = 0.045, Y1 = 5.8;
  for (const wx of WIN) {
    const x0 = wx - WIN_W / 2, x1 = wx + WIN_W / 2, exit = wx === EXIT_X, peek = wx === PEEK_X;
    if (!exit) {
      duskPane(g, x0, x1, 0, WIN_H, RZ0 - 0.22);
      // the glazing bars, dark against it
      g.box(wx - 0.03, 0, RZ0 - 0.21, wx + 0.03, WIN_H, RZ0 - 0.16, GOLDD, { skip: 'nb' });
      for (const y of [1.45, 2.95, 4.35]) g.box(x0, y - 0.03, RZ0 - 0.21, x1, y + 0.03, RZ0 - 0.16, GOLDD, { skip: 'n' });
    }
    // the pelmet, its valance and the gold fringe
    g.box(x0 - 0.16, 5.8, RZ0, x1 + 0.16, 6.1, RZ0 + 0.36, GOLD, { skip: 'n' });
    g.box(x0 - 0.14, 5.52, RZ0 + 0.3, x1 + 0.14, 5.8, RZ0 + 0.34, VELVET, { skip: 'nt' }).box(x0 - 0.14, 5.47, RZ0 + 0.3, x1 + 0.14, 5.52, RZ0 + 0.35, GOLD, { skip: 'nt' });
    // the curtains, drawn: the dusk comes round every edge and under every hem
    if (peek) {
      curtain(c, x0 + 0.03, wx - 0.01, Y0, Y1, CURT_Z, 'lr');
      curtain(c, wx + 0.11, x1 - 0.03, Y0, Y1, CURT_Z, 'lr', { side: 'l', d: 0.24, y: 1.2 });
    } else if (!exit) {
      curtain(c, x0 + 0.03, wx - 0.012, Y0, Y1, CURT_Z, 'lr');
      curtain(c, wx + 0.012, x1 - 0.03, Y0, Y1, CURT_Z, 'lr');
    }
    const slits = exit ? [x0 + 0.015, x1 - 0.015] : peek ? [x0 + 0.015, wx + 0.05, x1 - 0.015] : [x0 + 0.015, wx, x1 - 0.015];
    for (const sx of slits) for (let y = 0.4; y < 5.5; y += 0.75) glows.push({ p: [sx, y, CURT_Z + 0.04], color: DUSK, power: sx === wx + 0.05 ? 0.55 : 0.2, size: 0.34 });
    for (let x = x0 + 0.2; x < x1 - 0.1; x += 0.4) glows.push({ p: [x, 0.03, CURT_Z + 0.1], color: DUSK2, power: 0.18, size: 0.3 });
    // the dusk lying on the carpet under the hems
    for (const [d0, d1, t, e] of [[-0.2, 0.12, 0.65, 0.55], [0.12, 0.42, 0.4, 0.25], [0.42, 0.85, 0.18, 0.08]]) g.quad([x0 + 0.05, 0.006, CURT_Z + d1], [x1 - 0.05, 0.006, CURT_Z + d1], [x1 - 0.05, 0.006, CURT_Z + d0], [x0 + 0.05, 0.006, CURT_Z + d0], mixc(CARPET, DUSK, t), e);
    if (peek) stripe(g, wx + 0.05, 0.13, RZ0 + 3.4);
    yield 'tea: windows';
  }
  deck.glow(glows);

  // The window that was never quite shut. Its two leaves are drawn back as the flight comes (update()), and the stripe
  // it lets in and the light in the air over it widen with the gap; beyond it the French windows stand open on the
  // terrace and the dusk.
  const E0 = EXIT_X - WIN_W / 2, E1 = EXIT_X + WIN_W / 2;
  const own = (m, hx, kind) => { m.matrixAutoUpdate = false; m.frustumCulled = false; const Bm = frame.stand(hx, CURT_Z); anim.push({ m, B: Bm, Binv: Bm.clone().invert(), kind }); return m; };
  const gL = new Geo({ maxSeg: 8 }), gR = new Geo({ maxSeg: 8 }), gS = new Geo({ maxSeg: 8 });
  curtain(gL, E0 + 0.03, E0 + 0.03 + LEAF_W, Y0, Y1, CURT_Z, 'lr');
  curtain(gR, E1 - 0.03 - LEAF_W, E1 - 0.03, Y0, Y1, CURT_Z, 'lr');
  own(gL.mesh(deck.litDouble, frame), E0 + 0.03, 'leaf'); own(gR.mesh(deck.litDouble, frame), E1 - 0.03, 'leaf');
  stripe(gS, EXIT_X, GAP0, STRIPE_Z);
  own(gS.mesh(deck.lit, frame), EXIT_X, 'gap');
  own(lightSheet(frame, EXIT_X, GAP0), EXIT_X, 'gap');
  // over the French windows a fixed light, and its bars
  duskPane(g, E0, E1, 2.98, WIN_H, RZ0 - 0.22);
  g.box(E0, 2.92, RZ0 - 0.3, E1, 2.98, RZ0 - 0.14, GOLDD, { skip: 'n' }).box(EXIT_X - 0.03, 2.98, RZ0 - 0.21, EXIT_X + 0.03, WIN_H, RZ0 - 0.16, GOLDD, { skip: 'n' });
  g.box(E0, 4.33, RZ0 - 0.21, E1, 4.39, RZ0 - 0.16, GOLDD, { skip: 'n' });
  for (const s of [-1, 1]) {
    const hx = s < 0 ? E0 : E1, phi = 0.32;
    g.at(hx, 0, RZ0 - 0.3, Math.atan2(Math.cos(phi), s * Math.sin(phi)));
    for (const [a, y0, b, y1] of [[0, 0, 0.06, 2.9], [0.94, 0, 1.0, 2.9], [0, 0, 1.0, 0.18], [0, 2.82, 1.0, 2.9], [0.47, 0.18, 0.53, 2.82], [0.06, 1.48, 0.94, 1.53]]) g.box(a, y0, -0.025, b, y1, 0.025, IVORY2);
    duskPane(g, 0.06, 0.94, 0.18, 2.82, 0, 0.7, 1); duskPane(g, 0.06, 0.94, 0.18, 2.82, 0, 0.7, -1);
    g.pop();
  }
  // the terrace, its balustrade black against the dusk, and the dusk
  g.floor(E0 - 2.2, RZ0 - 4.0, E1 + 2.2, RZ0 - 0.3, 0, mixc('#d8c0a0', DUSK, 0.35), { emit: 0.7 });
  const BZ = RZ0 - 2.7;
  g.box(E0 - 2.2, 0.98, BZ - 0.08, E1 + 2.2, 1.06, BZ + 0.08, '#2a201e').box(E0 - 2.2, 0, BZ - 0.1, E1 + 2.2, 0.1, BZ + 0.1, '#2a201e');
  for (let x = E0 - 2.1; x < E1 + 2.2; x += 0.24) g.lathe(x, 0.1, BZ, [[0.04, 0], [0.06, 0.12], [0.035, 0.4], [0.06, 0.7], [0.035, 0.88]], 6, '#2a201e');
  duskPane(g, E0 - 3.5, E1 + 3.5, -0.5, 8.0, RZ0 - 4.2, 0.75, 1);
  yield 'tea: the window';
}

// ---------------------------------------------------------------- the band of six on its dais, and the caller
// The band are young (somebody's grandchildren, paid): the drummer has played this waltz every afternoon for a year.
function* band(deck, rng, folk, bows) {
  const B = deck.bucket(-2, 10, 'band'), g = B.g, f = B.f, h = DAIS.h;
  g.box(DAIS.x0, 0, DAIS.z0, DAIS.x1, h, DAIS.z1, MINTD, { skip: 'tb', top: PARQ });
  g.box(DAIS.x0 - 0.03, h - 0.07, DAIS.z0 - 0.03, DAIS.x1 + 0.03, h, DAIS.z1, GOLD, { skip: 'tb' });
  f.tint(1).floor(DAIS.x0, DAIS.z0, DAIS.x1, DAIS.z1, h, PARQ, { emit: 0.6 }).tint(0);
  for (let i = 0; i < 2; i++) g.box(-3.2, 0, DAIS.z0 - 0.32 * (i + 1), -0.8, h * (2 - i) / 3, DAIS.z0 - 0.32 * i, GOLD2, { top: PARQ });
  // a gilt arch on the wall behind them, and the banner
  const arc = []; for (let i = 0; i <= 32; i++) { const a = (i / 32) * Math.PI; arc.push([-2 + Math.cos(a) * 5.0, 1.0 + Math.sin(a) * 4.7, RZ1 - 0.36]); }
  g.tube(arc, 0.16, 6, GOLD).tube(arc.map((q) => [q[0] + (q[0] + 2) * 0.06, 1.0 + (q[1] - 1.0) * 1.06, q[2] + 0.04]), 0.06, 5, GOLD2);
  deck.sign('Between us we have seen seven million dusks', { at: [-2, 4.6, RZ1 - 0.5], n: [0, -1], h: 0.62, w: 7.6, style: 'board', font: 'italic', ground: '#3f6a5c', ink: '#f6e2a6' });
  deck.sign('The Deck 355 Six', { at: [-2, 1.0, DAIS.z0 - 0.02], n: [0, -1], h: 0.26, w: 2.2, style: 'board', font: 'serif', ground: GOLDD, ink: '#fff0c8' });
  const young = () => youngLook(rng);
  // the grand piano: its straight side to the wall, its lid up toward the room
  const PY = h + 0.68, out = [[-4.7, 11.6], [-4.7, 10.15], [-5.3, 9.95], [-6.1, 10.05], [-6.7, 10.4], [-7.0, 11.0], [-7.05, 11.6]];
  g.extrude(out, PY, 0.3, '#16120f', { top: '#2a2420' });
  for (const [x, z] of [[-4.9, 10.3], [-4.9, 11.45], [-6.8, 11.3]]) g.box(x - 0.05, h, z - 0.05, x + 0.05, PY, z + 0.05, '#16120f', { skip: 'tb' });
  g.box(-4.75, PY + 0.1, 10.15, -4.5, PY + 0.16, 11.6, '#f2eee4').box(-4.7, PY + 0.16, 10.15, -4.62, PY + 0.19, 11.6, '#1a1a1a');
  const lid = out.map(([x, z]) => [x, PY + 0.3 + (11.6 - z) * 0.55, z]);
  for (let i = 1; i < lid.length - 1; i++) { g.tri(lid[0], lid[i + 1], lid[i], '#1f1a16'); g.tri(lid[0], lid[i], lid[i + 1], '#1f1a16'); }
  rod(g, [-6.0, PY + 0.3, 10.2], [-6.0, PY + 1.05, 10.2], 0.012, GOLD);
  bake(g, 'stool', [-4.05, h, 10.9], 0, '#3a2a20');
  folk.push({ p: [-4.05, h + 0.48, 10.9], yaw: -HALF, cast: 'a1', pose: 'sit', color: '#1f1f24', look: young() });
  // two fiddles, a cello, the bass standing, the drums
  const fiddle = (px, pz, col, cast) => {
    const p = [px, h + 0.5, pz], yaw = Math.PI;
    bake(g, 'gilt', [px, h, pz], 0, MINT);
    bake(g, 'mstand', [px, h, pz - 0.85], Math.PI);
    folk.push({ p, yaw, cast, pose: 'fiddle', color: col, look: young() });
    const lh = place(p, yaw, handAt('fiddle', 1)), chin = place(p, yaw, [0.12, 0.6, 0.16]);
    const d = [lh[0] - chin[0], lh[1] - chin[1], lh[2] - chin[2]], L = Math.hypot(...d), u = d.map((v) => v / L);
    const at = (s) => [chin[0] + u[0] * s, chin[1] + u[1] * s, chin[2] + u[2] * s];
    g.blob(...at(0.08), [0.1, 0.035, 0.1], 0, '#8a4a1e').blob(...at(0.2), [0.085, 0.032, 0.085], 0, '#9a5422');
    rod(g, at(0.26), lh, 0.012, '#1a1410'); g.blob(...lh, 0.025, 0, '#6a3a16');
    // the bow: from the right hand across the strings
    const rh = place(p, yaw, handAt('fiddle', -1)), mid = at(0.16), bd = [mid[0] - rh[0], mid[1] - rh[1] + 0.03, mid[2] - rh[2]], bl = Math.hypot(...bd);
    const bg = new Geo({ maxSeg: 8 }), e = [rh[0] + (bd[0] / bl) * 0.72, rh[1] + (bd[1] / bl) * 0.72, rh[2] + (bd[2] / bl) * 0.72];
    rod(bg, rh, e, 0.006, '#3a2a1a', 4); rod(bg, [rh[0], rh[1] - 0.02, rh[2]], [e[0], e[1] - 0.015, e[2]], 0.004, '#f4f0e6', 3);
    bows.push({ geo: bg, at: rh, dir: bd.map((v) => v / bl), amp: 0.2, ph: rng() });
  };
  fiddle(-3.4, 9.55, '#2a3550', 'b3'); fiddle(-2.15, 9.45, '#6a2f30', 'a1');
  // the cello
  {
    const px = -0.85, pz = 9.75, p = [px, h + 0.5, pz], yaw = Math.PI;
    bake(g, 'gilt', [px, h, pz], 0, MINT);
    folk.push({ p, yaw, cast: 'b3', pose: 'bow', color: '#1f1f24', look: young() });
    const c = place(p, yaw, [0, -0.08, 0.42]);
    g.blob(c[0], c[1] - 0.1, c[2], [0.2, 0.2, 0.1], 1, '#7a3a14').blob(c[0], c[1] + 0.18, c[2] + 0.02, [0.16, 0.16, 0.085], 1, '#8a4418');
    rod(g, [c[0], c[1] + 0.3, c[2] + 0.02], [c[0], c[1] + 0.85, c[2] + 0.06], 0.018, '#1a1410'); rod(g, [c[0], c[1] - 0.3, c[2]], [c[0], h, c[2] - 0.05], 0.008, '#8a8a8a');
    const rh = place(p, yaw, handAt('bow', -1)), e = [c[0] + 0.25, c[1] + 0.02, c[2] - 0.05], bd = [e[0] - rh[0], e[1] - rh[1], e[2] - rh[2]], bl = Math.hypot(...bd);
    const bg = new Geo({ maxSeg: 8 }), e2 = [rh[0] + (bd[0] / bl) * 0.75, rh[1] + (bd[1] / bl) * 0.75, rh[2] + (bd[2] / bl) * 0.75];
    rod(bg, rh, e2, 0.007, '#3a2a1a', 4);
    bows.push({ geo: bg, at: rh, dir: bd.map((v) => v / bl), amp: 0.22, ph: rng() });
    bake(g, 'mstand', [px, h, pz - 1.0], Math.PI);
  }
  // the bass, standing
  {
    const px = 0.75, pz = 10.35, p = [px, h, pz], yaw = Math.PI - 0.3;
    folk.push({ p, yaw, cast: 'a1', pose: 'bass', color: '#3a3f4a', look: young() });
    const c = place(p, yaw, [0.18, 0.72, 0.3]);
    g.blob(c[0], c[1] - 0.12, c[2], [0.28, 0.3, 0.14], 1, '#6a3010').blob(c[0], c[1] + 0.28, c[2], [0.22, 0.22, 0.12], 1, '#7a3a14');
    rod(g, [c[0], c[1] + 0.45, c[2]], place(p, yaw, [0.1, 1.85, 0.28]), 0.022, '#1a1410'); rod(g, [c[0], c[1] - 0.4, c[2]], [c[0], h, c[2]], 0.01, '#8a8a8a');
    const rh = place(p, yaw, handAt('bass', -1)), e = [c[0], c[1] - 0.05, c[2]], bd = [e[0] - rh[0], e[1] - rh[1], e[2] - rh[2]], bl = Math.hypot(...bd);
    const bg = new Geo({ maxSeg: 8 }), e2 = [rh[0] + (bd[0] / bl) * 0.7, rh[1] + (bd[1] / bl) * 0.7, rh[2] + (bd[2] / bl) * 0.7];
    rod(bg, rh, e2, 0.008, '#3a2a1a', 4);
    bows.push({ geo: bg, at: rh, dir: bd.map((v) => v / bl), amp: 0.2, ph: rng() });
  }
  // the drums, and the drummer, bored, his chin on his fist and one stick hanging
  {
    const px = 2.5, pz = 10.75, p = [px, h + 0.48, pz], yaw = Math.PI;
    bake(g, 'stool', [px, h, pz], 0, '#3a2a20');
    folk.push({ p, yaw, cast: 'a2', pose: 'bored', color: '#d8cfb8', look: [1, 0, 3] });
    g.push(new Matrix4().makeTranslation(px - 0.05, h + 0.3, pz - 0.75).multiply(new Matrix4().makeRotationX(HALF)));
    g.cyl(0, -0.18, 0, 0.3, 0.3, 0.36, 14, '#f0ead8', { base: true, top: '#e8e0cc' }).cyl(0, -0.19, 0, 0.31, 0.31, 0.04, 14, '#9a2a2a').cyl(0, 0.16, 0, 0.31, 0.31, 0.04, 14, '#9a2a2a');
    g.pop();
    g.cyl(px + 0.35, h + 0.55, pz - 0.45, 0.17, 0.17, 0.14, 12, '#e8e2d2', { top: '#f6f2e8' }).cyl(px + 0.35, h, pz - 0.45, 0.012, 0.012, 0.55, 4, '#8a8a8a', { cap: false });
    g.cyl(px - 0.45, h + 0.3, pz - 0.4, 0.2, 0.2, 0.4, 12, '#9a2a2a', { top: '#f0ead8' });
    for (const [cx, cz, y, r] of [[px + 0.6, pz - 0.75, 1.15, 0.22], [px - 0.55, pz - 0.85, 1.25, 0.2]]) { g.cyl(cx, h, cz, 0.012, 0.012, y, 4, '#8a8a8a', { cap: false }); g.cyl(cx, h + y, cz, r, 0.02, 0.025, 14, GOLD, { base: true }); }
    const rh = place(p, yaw, handAt('bored', -1));
    rod(g, rh, [rh[0] + 0.04, rh[1] - 0.36, rh[2] - 0.08], 0.008, '#e8dcc0', 4);
  }
  // the caller, at the front of the dais, with the slate he holds up every eighth bar
  folk.push({ p: [-2.0, h, DAIS.z0 + 0.45], yaw: Math.PI, cast: 'a1', v: 'bald', pose: 'caller', color: '#e8dcc0', look: [1, 8, 1] });
  const ch = place([-2.0, h, DAIS.z0 + 0.45], Math.PI, handAt('caller', -1));
  deck.sign(['Give it', 'back'], { at: [ch[0], ch[1] + 0.2, ch[2] - 0.04], n: [0, -1], h: 0.36, w: 0.48, style: 'chalk', font: 'hand', head: false, both: 0.02 });
  for (const [x, z, y] of [[-6, 10.2, 3.8], [-2.8, 10.2, 3.8], [0.4, 10.4, 3.8], [2.6, 10.6, 3.8]]) deck.glow([{ p: [x, y, z], color: '#ffe0b0', power: 0.5, size: 2.2 }]);
  yield 'tea: band';
}

// ---------------------------------------------------------------- the tables: half the room's life
// A chair at angle a round a table (a = 0 spinward, a = HALF toward +z) turned to face it; its sitter faces the same way
const chairYaw = (a) => Math.atan2(Math.cos(a), Math.sin(a));
// cloths: colour, pattern (0 a border, 1 striped, 2 checked), the pattern's colour
const CLOTHS = [['#f6f0e2', 0, GOLD2], ['#f6f0e2', 1, '#cfe6da'], ['#efe2c8', 2, '#f9f4ea'], ['#d7eadf', 0, '#f6f0e2'], ['#f6f0e2', 2, '#ecc8cc'], ['#f3ecdc', 1, '#e6d5a8'], ['#f6f0e2', 0, '#c86a7a'], ['#fbf6ea', 1, '#b8cce0']];
const SITPOSES = ['sit', 'cup', 'cup', 'cards', 'sit', 'cup', 'folded'];
const BAGS = ['#2a2420', '#6a2a2a', '#2a3a5a', '#8a6a4a', '#1f1f22', '#c8a2c8', '#3f5a4a'];

// one table: seats [{ a, pose, cast, v, color, bare, empty, r, stick, bag }]; o: { cloth, mid, pot, stick }
function teaTable(g, rng, folk, x, z, seats, o = {}) {
  const [cloth, pat, c2] = o.cloth || rng.pick(CLOTHS), Y = 0.745;
  bake(g, 'teaTable', [x, 0, z], rng.f(0, TAU), cloth, { pat, c2 });
  // what is on it: the stand or the sandwiches, a pot, the milk, a cup and saucer at every place
  const mid = o.mid === undefined ? (rng() < 0.55 ? 'cakes' : 'sandwiches') : o.mid;
  if (mid) bake(g, mid, [x + rng.f(-0.08, 0.08), Y, z + rng.f(-0.08, 0.08)], rng.f(0, TAU), '#f0c0cc');
  if (o.pot !== false) { const pa = rng.f(0, TAU); bake(g, 'teapot', [x + Math.cos(pa) * 0.36, Y, z + Math.sin(pa) * 0.36], rng.f(0, TAU), rng.pick(['#f4efe4', '#e8f2ec', '#f2e6d8', '#e6eef8'])); bake(g, 'milk', [x + Math.cos(pa + 0.9) * 0.34, Y, z + Math.sin(pa + 0.9) * 0.34], rng.f(0, TAU), '#f6f1e6'); }
  for (const s of seats) {
    const r = s.r || 1.02, cx = x + Math.cos(s.a) * r, cz = z + Math.sin(s.a) * r, cy = chairYaw(s.a);
    bake(g, 'gilt', [cx, 0, cz], cy, s.seat || rng.pick([MINT, MINT, '#e8d8b8', '#d8a8a0']));
    if (s.cup !== false && (!s.empty || rng() < 0.4)) bake(g, 'cup', [x + Math.cos(s.a) * 0.47, Y, z + Math.sin(s.a) * 0.47], rng.f(0, TAU), rng.pick(CHINA));
    if (s.stick || (s.stick === undefined && !s.empty && rng() < (o.stick === undefined ? 0.32 : o.stick))) bake(g, 'hooked', [cx, 0, cz], cy, rng.pick(WOODS));
    if (s.bag || (s.bag === undefined && !s.empty && rng() < 0.14)) bake(g, 'bag', place([cx, 0, cz], cy, [0.36, 0, -0.08]), cy + rng.f(-0.5, 0.5), rng.pick(BAGS));
    if (s.empty) continue;
    const [cast, v] = s.cast ? [s.cast, s.v || ''] : oldVariant(rng, rng() < 0.52 ? rng.pick(['b1', 'b2', 'b3', 'b2']) : rng.pick(['a1', 'a1', 'a2', 'a3']));
    folk.push({ p: [cx, 0.52, cz], yaw: cy + Math.PI, cast, v, pose: s.pose || rng.pick(SITPOSES), color: s.color || (cast[0] === 'a' ? rng.pick(SUIT) : rng.pick(DRESS)), bare: s.bare, look: s.look, scale: s.scale || rng.f(0.97, 1.02) });
  }
}

// a teapot tipped in a hand, and the tea falling from it to a cup: the stream lands anti of where it would at home.
// Returns where the tea lands (put the cup there), the fall, its seconds and how far anti it lands.
function pourTea(g, hand, yaw, ycup) {
  const M = new Matrix4().makeTranslation(hand[0], hand[1] - 0.05, hand[2]).multiply(new Matrix4().makeRotationY(yaw - HALF)).multiply(new Matrix4().makeRotationZ(-0.75));
  g.push(M);
  g.blob(0, -0.08, 0, [0.085, 0.075, 0.085], 1, '#f4efe4', { shadeBottom: 0.8 });
  g.tube([[0.07, -0.1, 0], [0.12, -0.06, 0], [0.16, -0.01, 0]], 0.012, 5, '#efe8da');
  g.cyl(0, -0.01, 0, 0.04, 0.03, 0.02, 8, GOLD, { smooth: false });
  g.pop();
  const sp = new Vector3(0.165, -0.015, 0).applyMatrix4(M);
  // falling from rest at the spout it goes (1/3) OM g t^3 anti as it falls: so the spout is held that much spinward of the cup
  const h = sp.y - ycup, T = Math.sqrt((2 * h) / GD), miss = (1 / 3) * OM * GD * T ** 3, pts = [];
  for (let i = 0; i <= 10; i++) { const tt = (i / 10) * T; pts.push([sp.x - (1 / 3) * OM * GD * tt ** 3, sp.y - 0.5 * GD * tt * tt, sp.z]); }
  g.tube(pts, (u) => 0.008 - u * 0.0035, 5, '#c07a3a', { emit: 0.3 });
  return { land: [sp.x - miss, sp.z], h, T, miss };
}

function* tables(deck, rng, folk, sums) {
  const B = deck.bucket(0, -10, 'tables'), g = B.g, Y = 0.745;
  const W = -HALF;     // toward the wall: sitters there face the floor
  const card = (lines, at, o = {}) => deck.sign(lines, { at, n: o.n || [0, 1], h: o.h || 0.2, w: o.w || 0.34, style: 'card', font: o.font || 'hand', head: !!o.head, ink: o.ink || '#2a3a7a' });
  // the front row, under the windows
  for (const x of FRONT) {
    const z = TZ;
    if (x === -13.5) {
      // two who have been arguing about the dusk for sixty years, and write it down now
      teaTable(g, rng, folk, x, z, [{ a: W - 0.75, pose: 'folded', cast: 'b2', color: '#8a3a4a' }, { a: W + 0.75, pose: 'cup', cast: 'a1', v: 'hat', color: '#4a3a2e' }, { a: HALF + 0.6, empty: true }]);
      card(['The dusk was better in my day.', 'It was not.'], [x, 0.86, z + 0.32]);
    } else if (x === -10.5) {
      // he came for the cake; she has asked him twice
      teaTable(g, rng, folk, x, z, [{ a: 0.3, pose: 'folded', cast: 'a2', v: 'bald', color: '#2f3238' }, { a: W - 0.3, pose: 'cup', cast: 'b2', color: '#c06a3a' }], { mid: 'cakes' });
      const hx = x + Math.cos(0.3) * 1.02, hz = z + Math.sin(0.3) * 1.02, sx = hx + 0.95, sz = hz + 0.62;
      folk.push({ p: [sx, 0, sz], yaw: Math.atan2(hx - sx, hz - sz), cast: 'b3', pose: 'asking', color: '#e8a0a8' });
      card(['No thank you.', 'I came for the cake.'], [x + 0.42, 0.87, z + 0.12], { n: [0.3, 1], ink: '#3a2a20' });
    } else if (x === -7.5) {
      // asleep, his tea gone cold, his head down; the woman beside him lets him be
      teaTable(g, rng, folk, x, z, [{ a: W + 0.2, pose: 'asleep', cast: 'a1', color: '#3a3f4a', stick: true }, { a: HALF - 0.35, pose: 'cup', cast: 'b3', color: '#9fb8d8', bag: true }]);
      card('Wake him for the last waltz', [x + 0.1, 0.86, z + 0.3], { n: [0.2, 1], h: 0.14, w: 0.42 });
    } else if (x === -4.5) {
      // cards: two facing across the table, one watching who is not allowed to say anything
      teaTable(g, rng, folk, x, z, [{ a: W + 0.12, pose: 'cards', cast: 'a3', v: 'hat', color: '#d8cfb8' }, { a: HALF - 0.12, pose: 'cards', cast: 'b1', color: '#5a4a7a' }, { a: Math.PI - 0.1, pose: 'folded', cast: 'b2', color: '#e0c0d0' }], { mid: false });
      for (let i = 0; i < 9; i++) { const u = rng.f(-0.25, 0.25), v = rng.f(-0.2, 0.2); g.at(x + u, 0.748 + i * 0.0012, z + v, rng.f(0, TAU)).box(-0.032, 0, -0.045, 0.032, 0.002, 0.045, i % 3 ? '#fbf8f0' : '#9a2a3a').pop(); }
      for (const sd of [1, -1]) for (let i = 0; i < 5; i++) g.at(x + (i - 2) * 0.025 + sd * 0.12, 0.92, z + sd * 0.55, sd > 0 ? 0 : Math.PI, 1).rot('x', -0.9).box(-0.032, 0, 0, 0.032, 0.09, 0.002, '#fbf8f0').pop().pop();
      bake(g, 'specs', [x - 0.3, Y, z - 0.28], 0.6);
      card(['Whist', 'Quiet, please.', 'This is not dancing.'], [x + 0.34, 0.86, z + 0.2], { n: [0.5, 1], h: 0.22, w: 0.3, font: 'serif', head: true, ink: '#3a2a20' });
    } else if (x === -1.5) {
      // her chair is empty: she is at the window, telling the girl off. Her friend, and a woman with her shoes off and
      // her feet up on another chair, turned to watch the dancing
      teaTable(g, rng, folk, x, z, [{ a: W - 0.6, empty: true, cup: true, stick: true }, { a: W + 0.55, pose: 'cup', cast: 'b1', v: 'violet', color: '#3f6f6a' }, { a: Math.PI - 0.2, pose: 'sit', cast: 'a3', color: '#d8cfb8' }], { mid: 'sandwiches' });
      const px = x + 0.95, pz = z + 0.75;
      bake(g, 'gilt', [px, 0, pz], Math.PI, MINT); bake(g, 'hooked', [px, 0, pz], Math.PI, '#6a4a2e');
      folk.push({ p: [px, 0.52, pz], yaw: 0, cast: 'b3', pose: 'feetup', color: '#e8a0a8', bare: true });
      bake(g, 'gilt', [px + 0.05, 0, pz + 1.0], 0.25, '#e8d8b8');
      bake(g, 'shoes', [px - 0.45, 0, pz + 0.25], 0.5, '#d8b860'); bake(g, 'shoeOver', [px - 0.5, 0, pz + 0.6], 2.6, '#d8b860');
      bake(g, 'bag', [px + 0.42, 0, pz - 0.1], -0.4, '#c8a2c8');
    } else if (x === 1.5) {
      // tea poured from a height: the waiter aims a finger's width spinward of the cup
      teaTable(g, rng, folk, x, z, [{ a: W + 0.35, pose: 'sit', cast: 'b1', color: '#6fb0a0', cup: false, bag: true }, { a: W - 0.8, pose: 'cup', cast: 'a2', v: 'bald', color: '#5a5048' }], { pot: false, mid: 'sandwiches' });
      const wp = [x + 0.45, 0, z + 0.98], wy = Math.atan2(x - 0.1 - wp[0], z - wp[2]);
      folk.push({ p: wp, yaw: wy, cast: 'a2', pose: 'pour', color: '#f4f0e6', look: youngLook(rng) });
      sums.tea = pourTea(g, place(wp, wy, handAt('pour', -1)), wy, 0.8);
      bake(g, 'cup', [sums.tea.land[0], Y, sums.tea.land[1]], 0, '#ffffff');
      g.cyl(sums.tea.land[0], 0.79, sums.tea.land[1], 0.04, 0.04, 0.002, 8, '#8a5226', { smooth: false });
      bake(g, 'specs', [x - 0.32, Y, z + 0.05], -0.4); bake(g, 'dcard', [x + 0.3, Y, z - 0.3], 0.3, '#c4dcb8');
    } else if (x === 4.5) {
      // a birthday: a hundred and ten, his hearing trumpet up, a quarter of the cake already gone
      teaTable(g, rng, folk, x, z, [{ a: W, pose: 'trumpet', cast: 'a1', color: '#d8cfb8', look: [0, 8, 1] }, { a: W - 0.9, pose: 'cup', cast: 'b3', v: 'turban', color: '#2a3550' }, { a: W + 0.9, pose: 'cup', cast: 'b1', color: '#d8b860' }, { a: Math.PI - 0.1, pose: 'cup', cast: 'a1', v: 'boater', color: '#2a3550' }], { mid: false });
      bake(g, 'cakeCut', [x, Y, z + 0.05], 0.4, '#f0c0cc');
      const sp = [x, 0.52, z - 1.02], hand = place(sp, 0, handAt('trumpet', -1)), d = [-0.78, 0.12, 0.6], dl = Math.hypot(...d);
      g.tube([0, 0.06, 0.12, 0.18, 0.24, 0.29].map((s) => [hand[0] + (d[0] / dl) * s, hand[1] + (d[1] / dl) * s + 0.02, hand[2] + (d[2] / dl) * s]), (u) => 0.011 + 0.075 * u ** 2.6, 8, '#b8954a', { smooth: true });
      deck.sign('110', { at: [x, 1.0, z + 0.05], n: [0, 1], h: 0.12, w: 0.2, style: 'plate', font: 'serif', ground: GOLD, ink: '#fff6dc', both: 0.004 });
      card(['110 today.', 'He says 109.'], [x + 0.36, 0.86, z + 0.32], { w: 0.3, ink: '#3a2a20' });
    } else {
      const n = rng.i(2, 4), seats = [];
      const as = [W - 0.8, W + 0.8, W, 0.2, Math.PI - 0.2, HALF + 0.9];
      for (let i = 0; i < n; i++) seats.push({ a: as[i] + rng.f(-0.12, 0.12) });
      if (rng() < 0.5) seats.push({ a: HALF - 0.7, empty: true });
      teaTable(g, rng, folk, x, z, seats);
    }
    yield 'tea: tables';
  }
  // the girl at the curtain, holding it open a hand's width to look at the dusk, and her great grandmother up from her
  // chair to tap her on the shoulder
  const gp = [PEEK_X - 0.1, 0, RZ0 + 0.62];
  folk.push({ p: gp, yaw: Math.PI, cast: 'c2', pose: 'peek', color: '#9fb8d8', look: [0, 3, 2], scale: 1.2 });
  const tp = [PEEK_X + 0.65, 0, RZ0 + 0.95];
  folk.push({ p: tp, yaw: Math.atan2(gp[0] - tp[0], gp[2] - tp[2]), cast: 'b2', pose: 'tap', color: '#8a3a4a', look: [0, 8, 4], scale: 0.94 });
  // (her stick is hooked on the back of her chair, which she has left)
  // the back row either side of the band, and the sides: the dancers' own tables, their chairs half empty
  const others = [...BACK.map((x) => [x, 10.6]), [-15.8, -4.6], [-15.8, 4.6], [13.4, -4.4], [13.4, 0.2], [13.4, 4.8]];
  for (const [x, z] of others) {
    const toward = Math.atan2(CZ - z, CX - x), seats = [];
    for (let i = 0; i < 4; i++) { const a = toward + Math.PI + (i - 1.5) * 0.95; seats.push(rng() < 0.62 ? { a } : { a, empty: true }); }
    teaTable(g, rng, folk, x, z, seats);
    yield 'tea: tables';
  }
  // the tea bar along the spinward wall: urns, cake under glass, two behind the counter, and the board of prices
  const BX = 16.3;
  g.box(BX, 0, -5.5, BX + 0.75, 1.0, 5.5, WOODD, { top: '#e8dfcc' });
  g.box(BX - 0.04, 0.92, -5.54, BX + 0.79, 1.0, 5.54, GOLD, { skip: 'b' });
  for (let z = -5; z <= 5; z += 1.25) g.box(BX - 0.01, 0.12, z - 0.5, BX, 0.85, z + 0.5, MINTD);
  for (const z of [-4.2, -1.2, 2.0]) bake(g, 'urn', [BX + 0.4, 1.0, z], -HALF);
  for (const z of [-3.0, -2.2, 0.4, 1.2, 3.3, 4.4]) bake(g, rng() < 0.5 ? 'cakes' : 'sandwiches', [BX + 0.38, 1.0, z], rng.f(0, TAU));
  for (const z of [-0.4, 3.9]) { const q = B.gl; q.cyl(BX + 0.38, 1.0, z, 0.2, 0.2, 0.35, 10, '#ffffff', { smooth: true }); q.blob(BX + 0.38, 1.35, z, [0.2, 0.12, 0.2], 1, '#ffffff'); bake(g, 'cakeCut', [BX + 0.38, 1.0, z], rng.f(0, TAU), '#7a4a2a'); }
  folk.push({ p: [BX + 1.25, 0, -2.6], yaw: -HALF, cast: 'b3', pose: 'stand', color: '#f4f0e6', look: youngLook(rng) }, { p: [BX + 1.25, 0, 2.9], yaw: -HALF - 0.3, cast: 'a2', pose: 'tray', color: '#f4f0e6', look: youngLook(rng) });
  deck.sign(['Tea', 'A pot of tea 0.02', 'Cake, a slice 0.03', 'The stand, for the table 0.10', 'Lemon, if we have it 0.01', "A seat at tonight's dusk 41.00 (at auction, upstairs)"], { at: [RX1 - 0.04, 2.35, 0], n: [-1, 0], h: 1.3, w: 2.6, style: 'board', font: 'serif', font2: 'italic', ground: '#2f3d36', ink: '#f6e2a6', head: true });
  yield 'tea: tea bar';
}

// ---------------------------------------------------------------- the dancers
// A couple is two figures on one small circle (radius 0.22), half a turn apart, each turned to face the middle of it:
// so they face each other and turn about their own middle as one, the way a couple turns in hold. Every adult dancer is
// made at one scale and turns at one speed, so the walk shader's step (one hop a step) comes at one rate for all: that
// speed is chosen so a step takes exactly a beat. Phases in steps of pi/7 put the landings on the beat (or, half a
// step on, between beats). The travelling couples are on two rings about the middle of the floor and each ring is
// turned as a whole (update()); the couples dancing on the spot at the ends of the floor creep spinward and are given
// back every eighth bar.
const PAIR_R = 0.22, STEP_V = (Math.PI * 0.97) / (4.8 * BEAT);
const LEADL = { sx: -0.62, sz: 0.62, ex: -1.55 }, LEADR = { sx: -0.95, sz: 0.15, ex: -1.05 };
function couple(list, rng, x, z, o = {}) {
  const leap = o.leap === undefined ? rng() < 0.6 : o.leap, big = o.big === undefined ? leap && rng() < 0.45 : o.big;
  const bob = o.bob !== undefined ? o.bob : !leap ? 0.025 : big ? rng.f(0.42, 0.55) : rng.f(0.13, 0.22);
  const ph = (rng.i(0, 13) + (rng() < 0.3 ? 0.5 : 0)) * Math.PI / 7;
  const two = o.two === undefined ? rng() < 0.14 : o.two;           // two women dancing together
  const [lead, lv] = two ? [rng.pick(['b2', 'b3', 'b1']), ''] : o.plain ? [rng.pick(['a1', 'a3']), ''] : oldVariant(rng, rng.pick(['a1', 'a1', 'a2', 'a3']));
  const [follow, fv] = o.plain ? [rng.pick(['b1', 'b2']), ''] : oldVariant(rng, rng.pick(['b1', 'b2', 'b3', 'b3']));
  const fcol = o.color || rng.pick(DRESS), lcol = o.color || (lead[0] === 'a' ? rng.pick(SUIT) : rng.pick(DRESS));
  const v = (big ? STEP_V / 2 : STEP_V) * (o.vk || 1), r = o.r || PAIR_R;
  list.push({ p: [x, 0, z], yaw: -HALF, cast: lead, v: lv, pose: o.lp || 'lead', color: lcol, look: o.look, walk: [r, v, ph, bob], scale: rng.f(0.93, 1.05) });
  list.push({ p: [x, 0, z], yaw: -HALF, cast: follow, v: fv, pose: o.fp || 'follow', color: fcol, look: o.look2 || o.look, walk: [r, v, ph + Math.PI, bob], scale: rng.f(0.9, 1.0) });
  return leap;
}

function* dancers(deck, rng, near) {
  const rings = [], S = [], wheel = [];
  const ok = (x, z) => near.every((q) => q.y > 2.75 || Math.hypot(q.x - x, q.z - z) > 1.3);
  for (const [R, n] of [[RING_A, 17], [RING_B, 10]]) {
    const list = [];
    for (let i = 0; i < n; i++) { const a = ((i + rng.f(-0.2, 0.2)) / n) * TAU, r = R + rng.f(-0.2, 0.2); couple(list, rng, CX + Math.cos(a) * r, CZ + Math.sin(a) * r); }
    rings.push(list);
  }
  // the ends of the floor: couples dancing on the spot, with room kept for some who are not like the others
  const SPECIAL = [[-11.7, 3.9, 1.5], [-10.3, 0.9, 1.3], [-10.7, -2.1, 1.2], [-9.8, -4.9, 1.3], [7.4, 0.6, 2.5], [6.9, -5.3, 1.4]];
  for (const [x0, x1] of [[-12.0, -9.6], [6.2, 8.8]]) for (let z = -6.2; z <= 6.3; z += 1.55) for (const x of [x0, x1]) {
    const px = x + rng.f(-0.3, 0.3), pz = z + rng.f(-0.3, 0.3);
    if (ok(px, pz) && rng() < 0.84 && SPECIAL.every(([sx, sz, sr]) => Math.hypot(px - sx, pz - sz) > sr)) couple(S, rng, px, pz, { leap: rng() < 0.7 });
  }
  // a man in a wheelchair, spun round and round by his wife, the two of them holding hands
  { const [x, z] = SPECIAL[0], ph = rng.f(0, TAU), w = [0.42, 0.55, ph, 0];
    S.push({ p: [x, 0.48, z], yaw: -HALF, cast: 'a1', v: 'boater', pose: 'chair', color: '#3a3f4a', walk: w });
    S.push({ p: [x, 0, z], yaw: -HALF, cast: 'b2', pose: 'push', color: '#e8a0a8', walk: [0.42, 0.55, ph + Math.PI, 0] });
    wheel.push({ p: [x, 0.48, z], yaw: -HALF, walk: w }); }
  // a child stood on her great grandfather's feet, danced slowly round
  { const [x, z] = SPECIAL[1], ph = rng.f(0, TAU);
    S.push({ p: [x, 0, z], yaw: -HALF, cast: 'a3', pose: 'lowhold', color: '#2a3550', look: [1, 8, 2], walk: [0.13, 0.16, ph, 0] });
    S.push({ p: [x, 0.075, z], yaw: -HALF, cast: 'c2', pose: 'reach', color: '#f0c0cc', look: [1, 4, 2], walk: [0.13, 0.16, ph + Math.PI, 0] }); }
  // a woman dancing by herself, her eyes shut, in a hold with nobody
  { const [x, z] = SPECIAL[2]; S.push({ p: [x, 0, z], yaw: -HALF, cast: 'b2', v: 'shut', pose: 'dream', color: '#c8a2c8', look: [0, 8, 4], walk: [0.3, 0.3, rng.f(0, TAU), 0.03] }); }
  // two women who have danced together for sixty years: the same frock, the same white hair, the same step
  couple(S, rng, SPECIAL[3][0], SPECIAL[3][1], { two: true, leap: true, big: false, bob: 0.17, plain: true, color: '#5a4a7a', look: [2, 8, 4], look2: [0, 8, 4] });
  // the pair everybody gives room to: the biggest leaps on the floor and the widest turn
  couple(S, rng, SPECIAL[4][0], SPECIAL[4][1], { leap: true, big: true, bob: 0.55, r: 0.5, plain: true });
  // the two who cannot dance at all, out of time and laughing about it
  couple(S, rng, SPECIAL[5][0], SPECIAL[5][1], { leap: true, big: false, bob: 0.08, vk: 0.71, lp: 'laughL', fp: 'laughF', plain: true });
  yield 'tea: dancers';
  return { rings, spots: S, wheel };
}

// ---------------------------------------------------------------- the lift
// Her: a figure of 0.9 scale whose two poses (in hold, and up: knees bent back, arms up) are blended frame by frame.
// Him: a figure whose arms are set frame by frame. Both are drawn as single copies so they can be placed every frame.
const LIFTED = { hip: [AX, 0.12], knee: [AX, 1.25], back: 0.1, head: [AX, 0.35], armL: { shoulder: [AZ, 2.25], elbow: [AX, -0.25] }, armR: { shoulder: [AZ, 2.25], elbow: [AX, -0.25] } };
const WAIST = { sx: -0.72, sz: 0.1, ex: -0.95 }, UP = { sx: -2.62, sz: 0.12, ex: -0.22 };
const HER = 0.9, HIP_H = J.hip[1] * 0.97 * HER;
const lerpS = (a, b, u) => ({ sx: lerp(a.sx, b.sx, u), sz: lerp(a.sz, b.sz, u), ex: lerp(a.ex, b.ex, u) });
// the toss: 0.5 m up off his hands, and the drum's turn carries her spinward while she is up
const TOSS_V = Math.sqrt(2 * GD * 0.5), TOSS_T = (2 * TOSS_V) / GD;
const tossAt = (s) => (s <= 0 || s >= TOSS_T ? [0, 0] : [2 * OM * (TOSS_V * s * s / 2 - GD * s * s * s / 6), TOSS_V * s - GD * s * s / 2]);
// the plan of one lift, s seconds after it starts: his arms, how far up she is (u 0..1 up his reach), the toss, her pose.
// He takes her by the waist; she leaves the floor; up over his head, tossed a little and caught; she hangs there; and
// he lets her down slowly, over two seconds and more.
function liftPlan(s) {
  const P = { L: LEADL, R: LEADR, u: 0, toss: [0, 0], w: 0, turn: 1 };
  if (s < 0 || s > 6.0) return P;
  const e = (a, b) => smoothstep(a, b, s);
  P.turn = 1 - e(0, 0.5) + e(5.3, 6.0);
  if (s < 0.5) { const k = e(0, 0.5); P.L = lerpS(LEADL, WAIST, k); P.R = lerpS(LEADR, WAIST, k); return P; }
  if (s > 5.3) { const k = e(5.3, 5.9); P.L = lerpS(WAIST, LEADL, k); P.R = lerpS(WAIST, LEADR, k); return P; }
  const up = Math.pow(e(0.5, 1.4), 1.3), down = e(2.9, 5.1);
  P.u = s < 2.9 ? up : 1 - down;
  P.toss = tossAt(s - 1.4);
  P.w = s < 2.9 ? e(0.45, 1.05) : 1 - e(4.4, 5.05);
  P.L = P.R = lerpS(WAIST, UP, P.u);
  return P;
}

function* liveFolk(cast, poses, tag) {
  const packs = [];
  for (const pz of poses) { let m = KIT.build({ ...KIT.CAST[cast], lod: 0 }); if (pz) m = poseMesh(m, pz); packs.push(packGeo(m, tag, false, false)); yield 'tea: the lift'; }
  const g = packs[packs.length - 1];
  g.userData.blend = packs.map((p) => [p.attributes.position.array.slice(), p.attributes.normal.array.slice()]);
  if (packs.some((p) => p.attributes.position.count !== g.attributes.position.count)) throw new Error('tea: poses of one figure differ in size');
  return g;
}
function blendFolk(g, w) {
  const [A, B] = g.userData.blend, pos = g.attributes.position.array, nor = g.attributes.normal.array;
  for (let i = 0; i < pos.length; i++) { pos[i] = A[0][i] + (B[0][i] - A[0][i]) * w; nor[i] = A[1][i] + (B[1][i] - A[1][i]) * w; }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
}

function* makeLift(mat, frame) {
  const him = KIT.build({ ...KIT.CAST.a1, lod: 0 }), hg = packGeo(him, 4, false, true);
  yield 'tea: the lift';
  const sg = yield* liveFolk('b2', [POSES.follow, LIFTED], 4);
  yield 'tea: the lift';
  const hm = instances(hg, mat, [{ p: [LIFT[0], 0, LIFT[1]], yaw: 0, color: '#2a3550', walk: [0, 0, 0, 0], look: [1, 8, 3] }], { frame, walk: true, cell: 1000 })[0];
  const sm = instances(sg, mat, [{ p: [LIFT[0], 0, LIFT[1]], yaw: 0, scale: HER, color: '#f0c0cc', walk: [0, 0, 0, 0], look: [0, 8, 0] }], { frame, walk: true, cell: 1000 })[0];
  hm.frustumCulled = sm.frustumCulled = false;
  const M = new Matrix4(), Q = new Quaternion(), S = new Vector3(), V = new Vector3(), Y = new Vector3(0, 1, 0);
  let lastW = -1, lastArms = '';
  const state = { herY: 0, herX: 0 };
  function update(t, dance) {
    let s = -1;
    for (const t0 of LIFTS) if (t >= t0 - 0.01 && t < t0 + 6.0) s = t - t0;
    const P = liftPlan(s);
    // in hold they turn slowly on the spot about the middle between them, and stop turning for each lift
    let held = 0;
    for (const t0 of LIFTS) { const q = clamp(t - t0, 0, 6); let k = 0; for (let i = 0; i < 24; i++) { const u = ((i + 0.5) / 24) * q; k += (1 - smoothstep(0, 0.5, u) + smoothstep(5.3, 6.0, u)) * (q / 24); } held += q - k; }
    const yaw = LIFT_TURN * (t - held) + LIFT_YAW0 + 0.03 * Math.sin(dance * 2.2);
    const key = [P.L.sx, P.L.sz, P.L.ex, P.R.sx, P.R.sz, P.R.ex].map((v) => v.toFixed(3)).join();
    if (key !== lastArms) { poseArms(hg, P.L, P.R); lastArms = key; }
    if (Math.abs(P.w - lastW) > 1e-3) { blendFolk(sg, P.w); lastW = P.w; }
    const h = handsAt(lerpS(WAIST, UP, P.u));
    const fwd = P.u > 0 ? Math.max(0.36, h[2] + 0.1) : 0.36;
    const up = Math.max(0, h[1] - HIP_H - 0.13) * smoothstep(0, 0.05, P.u) + P.toss[1];
    const mid = [LIFT[0], 0, LIFT[1]], back = place(mid, yaw, [0, 0, -0.18]), her = place(back, yaw, [0, up, fwd]);
    her[0] += P.toss[0];
    M.compose(V.set(back[0], 0, back[2]), Q.setFromAxisAngle(Y, yaw), S.set(1, 1, 1)); hm.setMatrixAt(0, M); hm.instanceMatrix.needsUpdate = true;
    M.compose(V.set(her[0], her[1], her[2]), Q.setFromAxisAngle(Y, yaw + Math.PI), S.set(HER, HER, HER)); sm.setMatrixAt(0, M); sm.instanceMatrix.needsUpdate = true;
    state.herY = up; state.herX = P.toss[0];
  }
  return { meshes: [hm, sm], update, state };
}

// ---------------------------------------------------------------- the double doors
// A leaf modelled where it hangs shut, hinged at (hx, hz), running along z; update() swings it about the hinge.
function leaf(hx, hz, dir, w, h, paint) {
  const g = new Geo({ maxSeg: 8 }), t = 0.06;
  const box = (u0, u1, y0, y1, d0, d1, col, opts) => { const za = hz + dir * u0, zb = hz + dir * u1; g.box(hx + Math.min(d0, d1), y0, Math.min(za, zb), hx + Math.max(d0, d1), y1, Math.max(za, zb), col, opts); };
  box(0.02, w - 0.01, 0, h, -t / 2, t / 2, paint);
  for (const s of [-1, 1]) {
    const d = s * t / 2, d1 = s * (t / 2 + 0.018);
    for (const [y0, y1] of [[0.25, h * 0.52], [h * 0.58, h - 0.2]]) {
      const u0 = 0.16, u1 = w - 0.16;
      box(u0, u1, y0, y0 + 0.035, d, d1, GOLD); box(u0, u1, y1 - 0.035, y1, d, d1, GOLD);
      box(u0, u0 + 0.035, y0, y1, d, d1, GOLD); box(u1 - 0.035, u1, y0, y1, d, d1, GOLD);
    }
    box(0.05, w - 0.04, 0.02, 0.2, d, d1, GOLD2);
    // a round window high up, lit from the room
    const cz = hz + dir * (w / 2), cy = h * 0.76, cx = hx + d1 + s * 0.002, r = 0.2;
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * TAU, a1 = ((i + 1) / 12) * TAU, q = (a, rr) => [cx, cy + Math.sin(a) * rr, cz + Math.cos(a) * rr];
      if (s > 0) g.tri([cx, cy, cz], q(a0, r), q(a1, r), '#fff0cc', 1.6); else g.tri([cx, cy, cz], q(a1, r), q(a0, r), '#fff0cc', 1.6);
      g.tube([q(a0, r + 0.02), q(a1, r + 0.02)], 0.018, 4, GOLD, { smooth: false });
    }
    const hb = [hx + s * (t / 2 + 0.05), hz + dir * (w - 0.12)];
    g.box(hb[0] - 0.02, 0.85, hb[1] - 0.02, hb[0] + 0.02, 1.2, hb[1] + 0.02, GOLD);
  }
  return g;
}
function* doors(deck, frame, out) {
  const H = DOOR_W / 2;
  for (const s of [-1, 1]) {
    const m = leaf(RX0 - 0.12, s * H, -s, H, DOOR_H, MINTD).mesh(deck.lit, frame);
    m.matrixAutoUpdate = false; m.frustumCulled = false;
    const B = frame.stand(RX0 - 0.12, s * H);
    out.push({ mesh: m, B, Binv: B.clone().invert(), sign: s < 0 ? 1 : -1 });
  }
  yield 'tea: doors';
}
// how far open, radians: the doors are already opening as the flight starts down the corridor
const doorAngle = (t) => 1.75 * smoothstep(-0.8, 2.2, t);

// the cake trolley, pushed down the spinward end of the room by a young waiter
function trolley(deck, rng) {
  deck.proto('trolley', (g) => {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.cyl(sx * 0.36, 0.06, sz * 0.24, 0.012, 0.012, 0.92, 5, GOLD, { cap: false }); g.cyl(sx * 0.36, 0, sz * 0.24, 0.05, 0.05, 0.03, 8, '#2a2622'); }
    for (const y of [0.3, 0.62, 0.95]) g.box(-0.4, y, -0.28, 0.4, y + 0.025, 0.28, '#f4efe4', { top: '#fbf8f0' }).box(-0.41, y + 0.025, -0.29, 0.41, y + 0.05, 0.29, GOLD, { skip: 'tb' });
    rod(g, [-0.36, 0.98, 0.28], [-0.36, 1.05, 0.42], 0.012, GOLD); rod(g, [0.36, 0.98, 0.28], [0.36, 1.05, 0.42], 0.012, GOLD); rod(g, [-0.36, 1.05, 0.42], [0.36, 1.05, 0.42], 0.016, GOLD);
    const CAKE = ['#f0c0cc', '#f6e2a8', '#c4dcb8', '#e8b07c', '#fff2dc', '#7a4a2a'];
    [[-0.2, 0.975, 0, 0.17], [0.2, 0.975, 0.02, 0.13], [-0.18, 0.645, 0.05, 0.14], [0.18, 0.645, -0.04, 0.15], [0, 0.325, 0, 0.16]].forEach(([x, y, z, r], i) => {
      g.cyl(x, y, z, r + 0.02, r + 0.02, 0.01, 12, '#ffffff', { smooth: false }).cyl(x, y + 0.01, z, r, r, 0.09 + (i % 2) * 0.04, 12, CAKE[i], { top: i === 3 ? '#fff4f4' : CAKE[(i + 4) % 6] });
    });
  });
  const len = 10, sp = 0.5, T = len / sp, x = 11.3, z0 = 5, ph = 0.3;
  deck.put('trolley', { p: [x, 0, z0], yaw: 0, drift: [0, 0, -sp, T], phase: ph, color: '#ffffff' });
  deck.pacers.push({ p: [x, 0, z0 + 0.85], yaw: Math.PI, drift: [0, 0, -sp, T], phase: ph, color: '#f4f0e6', child: false, skin: rng.pick(SKIN), scale: 1.0 });
  return { len, sp, T, ph };
}

// the people sitting one out on their feet: round the anti end and the back of the floor, in ones and twos, some on a stick
function watchers(deck, rng, folk) {
  const g = deck.bucket(-12, 0, 'room').g, spots = [];
  for (let z = -6.4; z <= 6.4; z += 1.6) spots.push([FX0 - 1.0 + rng.f(-0.25, 0.25), z + rng.f(-0.3, 0.3), HALF]);
  for (const x of [-12.5, -10.5, 5.0, 6.8, 8.6]) spots.push([x + rng.f(-0.3, 0.3), FZ1 + 0.95, Math.PI]);
  for (const [x, z, yaw] of spots) {
    if (!deck.clear(x, 1.6, z, 1.0) || rng() < 0.25 || (x < 0 && Math.abs(z) < 2.2)) continue;      // (none in the way of the doors' view)
    const n = rng() < 0.5 ? 1 : 2;
    for (let i = 0; i < n; i++) {
      const px = x + (i ? rng.f(-0.5, 0.5) : 0), pz = z + (i ? (rng() < 0.5 ? -0.55 : 0.55) : 0);
      const [cast, v] = oldVariant(rng, rng.pick(['a1', 'a3', 'b1', 'b2', 'b3', 'b2'])), y = yaw + rng.f(-0.5, 0.5) + (i ? (pz > z ? -0.6 : 0.6) : 0);
      folk.push({ p: [px, 0, pz], yaw: y, cast, v, pose: 'stand',color: cast[0] === 'a' ? rng.pick(SUIT) : rng.pick(DRESS), scale: rng.f(0.94, 1.02) });
      if (rng() < 0.4) bake(g, 'stick', place([px, 0, pz], y, [-0.28, 0, 0.05]), y + Math.PI + rng.f(-0.3, 0.3), rng.pick(WOODS));
      else if (rng() < 0.15) bake(g, 'wframe', place([px, 0, pz], y, [0, 0, 0.4]), y + Math.PI, rng.pick(['#e05a6a', '#5aa0e0', '#f0d040']));
    }
  }
}

// a wheelchair: the seat at y = 0, its occupant facing +z, the big wheels down to the floor 0.48 below
function wheelchairGeo() {
  const g = new Geo({ maxSeg: 8 }), CH = '#c4c8cc', BK = '#1f1f22';
  const wheel = (x, cy, cz, r, w) => {
    const pts = []; for (let i = 0; i <= 18; i++) { const a = (i / 18) * TAU; pts.push([x, cy + Math.sin(a) * r, cz + Math.cos(a) * r]); }
    g.tube(pts, w, 5, BK, { smooth: false });
    const rim = pts.map((p) => [x + Math.sign(x) * 0.03, p[1] + (p[1] - cy) * -0.12, p[2] + (p[2] - cz) * -0.12]);
    g.tube(rim, 0.008, 4, CH, { smooth: false });
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; rod(g, [x, cy + Math.sin(a) * r * 0.95, cz + Math.cos(a) * r * 0.95], [x, cy - Math.sin(a) * r * 0.95, cz - Math.cos(a) * r * 0.95], 0.004, CH, 3); }
  };
  for (const sx of [-1, 1]) {
    wheel(sx * 0.31, -0.18, -0.06, 0.29, 0.016);
    wheel(sx * 0.22, -0.43, 0.3, 0.05, 0.012);
    rod(g, [sx * 0.23, -0.02, -0.2], [sx * 0.23, -0.02, 0.28], 0.012, CH); rod(g, [sx * 0.23, -0.02, 0.28], [sx * 0.22, -0.4, 0.3], 0.012, CH);
    rod(g, [sx * 0.23, -0.02, -0.2], [sx * 0.23, 0.5, -0.24], 0.012, CH); rod(g, [sx * 0.23, 0.5, -0.24], [sx * 0.23, 0.54, -0.36], 0.014, BK);
    rod(g, [sx * 0.23, 0.2, -0.22], [sx * 0.23, 0.2, 0.18], 0.012, CH);
    rod(g, [sx * 0.22, -0.04, 0.28], [sx * 0.18, -0.34, 0.42], 0.01, CH); g.box(sx * 0.2 - 0.07, -0.36, 0.36, sx * 0.2 + 0.07, -0.34, 0.5, BK);
  }
  g.box(-0.23, -0.04, -0.2, 0.23, 0.0, 0.26, '#2a3550');
  g.box(-0.22, 0.04, -0.24, 0.22, 0.48, -0.215, '#2a3550');
  return g.build();
}

// ---------------------------------------------------------------- light: six chandeliers and the sconces, warm; the dusk at the windows
function lights(deck) {
  deck.lattice({ origin: [-9.5, 5.3, -4.5], spacing: [7.5, 9], count: [3, 2], color: '#ffd9a0', power: 1.5, reach: 7.5, drop: 6.0 });
  deck.lattice({ origin: [KX0 + 1.5, KH - 0.1, 0], spacing: [3, 1], count: [3, 1], color: '#ffe0b8', power: 0.9, reach: 2.6, drop: 2.8 });
  deck.lattice({ origin: [-20.4, VH - 0.6, 0], spacing: [1, 1], count: [1, 1], color: '#ffe2b4', power: 1.2, reach: 4.0, drop: 3.6 });
  deck.lattice({ origin: [-6, 3.8, 10.3], spacing: [2.9, 1], count: [4, 1], color: '#ffe0b0', power: 0.7, reach: 3.0, drop: 3.6 });
  deck.lattice({ origin: [16.8, 3.4, -4], spacing: [1, 4], count: [1, 3], color: '#ffdcae', power: 0.6, reach: 3, drop: 3.5 });
  // the dusk round the curtains, along the whole wall, and on the terrace beyond the open window
  deck.lattice({ origin: [WIN[0], 3.0, RZ0 + 0.3], spacing: [3, 1], count: [WIN.length, 1], color: DUSK, power: 0.45, reach: 1.6, drop: 4.2 });
  deck.lattice({ origin: [EXIT_X, 2.4, RZ0 - 2.0], spacing: [1, 1], count: [1, 1], color: DUSK2, power: 0.5, reach: 4.0, drop: 3.5 });
  deck.zone({ min: [RX0, -0.3, RZ0], max: [RX1, RH, RZ1], soft: 2, color: '#ffe2b8', power: 0.26, side: 0.55, under: 0.5 });
  deck.zone({ min: [RX0, -0.3, RZ0 - 0.5], max: [RX1, WIN_H, RZ0 + 1.3], soft: 0.8, color: DUSK, power: 0.32, side: 0.6, under: 0.3 });
  deck.zone({ min: [PEEK_X - 0.25, -0.3, RZ0], max: [PEEK_X + 0.35, 2.6, RZ0 + 3.6], soft: 0.5, color: DUSK2, power: 1.4, side: 0.9, under: 0.2 });
  deck.zone({ min: [EXIT_X - 0.7, -0.3, RZ0], max: [EXIT_X + 0.7, WIN_H, STRIPE_Z], soft: 0.9, color: DUSK2, power: 0.8, side: 0.8, under: 0.2 });
  deck.zone({ min: [EXIT_X - 3.5, -0.3, RZ0 - 4.3], max: [EXIT_X + 3.5, 6, RZ0 - 0.2], soft: 1.2, color: DUSK, power: 0.35, side: 0.6, under: 0.3 });
  deck.sky({ x0: RX0, z0: RZ0, x1: RX1, z1: RZ1, y: RH - 0.4, floor: -0.5, color: '#ffe6c0', power: 0.45 });
}

// ---------------------------------------------------------------- the hop
// In place of the kit's bounce (|sin|, which floats a dancer up and down like a cork): a crouch on the floor, then a
// parabola of the dancer's own height and of the length it really lasts at half a g (2 sqrt(2h / g)), and a soft landing.
// fG gains pi a step, so fract(fG / pi) is how far through the step the dancer is: up for the first ha of it.
const KIT_BOB = '        p.y += aWalk.w * abs(sin(fk > 0.0 ? fG : uTime * aWalk.y * 2.4 + aWalk.z * 7.0));';
const HOP_GLSL = `        if (fk > 0.0 && aWalk.w > 0.05) {
          float hr = abs(aWalk.y) * 4.8 / fk, hu = fract(fG / 3.14159265);
          float ha = clamp(2.0 * sqrt(2.0 * aWalk.w / 5.18) * hr / 3.14159265, 0.2, 0.94);
          if (hu < ha) { float hq = hu / ha; p.y += 4.0 * aWalk.w * hq * (1.0 - hq); }
          else p.y *= 1.0 - 0.1 * sin(3.14159265 * (hu - ha) / (1.0 - ha));
        } else p.y += aWalk.w * abs(sin(fk > 0.0 ? fG : uTime * aWalk.y * 2.4 + aWalk.z * 7.0));`;

// ---------------------------------------------------------------- the flight
// In down the cloakroom corridor (the shoes on the right, the sticks on the left, a look at the bill); through the doors
// as she goes up across the room; over the rings and down into the middle, level with the second lift; up past the band
// and its bored drummer; round over the anti end (the wheelchair, the child on the feet, the woman alone, the two
// women); along the tables under the curtained windows past the girl at the curtain; out through the gap into the dusk.
const FLIGHT = [
  { t: 0, p: [-30.6, 1.5, 0], look: [-27.4, 0.75, 1.35] },
  { t: 1.4, p: [-28.2, 1.5, -0.05], look: [-24.6, 0.85, -1.3] },
  { t: 2.8, p: [-25.7, 1.45, -0.15], look: [-21.3, 1.3, -1.5] },
  { t: 4.4, p: [-22.0, 1.6, -0.05], look: [-10, 2.2, -0.4] },
  { t: 6.0, p: [-18.4, 1.95, -0.2], look: [-1.6, 2.4, -0.5] },
  { t: 8.0, p: [-15.2, 2.6, -0.45], look: [-1.6, 2.0, -0.5] },
  { t: 10.0, p: [-11.2, 2.85, -0.5], look: [-1.6, 1.9, -0.5] },
  { t: 11.8, p: [-7.6, 2.85, -0.5], look: [-1.6, 1.8, -0.5] },
  { t: 13.0, p: [-5.5, 2.7, -0.5], look: [-1.6, 1.8, -0.5] },
  { t: 14.3, p: [-4.6, 1.65, -0.5], look: [-1.6, 1.85, -0.5] },
  { t: 15.6, p: [-4.4, 1.5, -0.5], look: [-1.6, 1.85, -0.5] },
  { t: 19.6, p: [-4.2, 1.5, -0.45], look: [-1.6, 1.85, -0.5] },
  { t: 21.0, p: [-3.3, 1.75, 0.3], look: [0.5, 1.9, 2.6] },
  { t: 22.8, p: [-1.4, 2.75, 3.1], look: [1.6, 1.7, 8.8] },
  { t: 23.9, p: [0.9, 2.65, 5.6], look: [2.3, 1.5, 10.4] },
  { t: 25.6, p: [2.2, 2.25, 7.6], look: [2.4, 1.3, 11.2] },
  { t: 28.0, p: [-0.9, 2.15, 7.6], look: [-1.5, 1.4, 11.2] },
  { t: 30.4, p: [-4.4, 2.15, 7.6], look: [-6.4, 1.2, 10.6] },
  { t: 32.4, p: [-7.6, 2.4, 7.2], look: [-11.4, 0.9, 6.2] },
  { t: 34.4, p: [-10.0, 2.75, 4.6], look: [-11.0, 0.9, 1.0] },
  { t: 36.4, p: [-12.2, 2.75, 0.4], look: [-10.5, 1.0, -2.8] },
  { t: 38.4, p: [-12.4, 2.4, -4.6], look: [-9.8, 0.9, -7.4] },
  { t: 40.4, p: [-10.6, 1.85, -8.1], look: [-9.0, 0.9, -11.2] },
  { t: 42.4, p: [-7.7, 1.75, -8.3], look: [-6.3, 1.0, -11.3] },
  { t: 44.4, p: [-4.9, 1.75, -8.3], look: [-3.5, 1.1, -11.4] },
  { t: 46.4, p: [-2.2, 1.75, -8.35], look: [-0.7, 1.0, -11.3] },
  { t: 48.2, p: [0.6, 1.8, -8.3], look: [2.2, 1.0, -11.3] },
  { t: 49.8, p: [3.0, 1.95, -8.2], look: [6.0, 1.3, -11.8] },
  { t: 52.2, p: [5.9, 1.85, -9.4], look: [8.8, 1.55, -13.0] },
  { t: 54.8, p: [8.85, 1.65, -11.4], look: [9.0, 1.6, -15.5] },
  { t: 56.6, p: [9.0, 1.6, -13.5], look: [9, 1.6, -18] },
  { t: 58.2, p: [9.0, 1.6, -15.0], look: [9, 1.6, -19] },
];
// how far the leaves of the window never quite shut are drawn back (1: as they hang; 0.28: gathered at the sides)
const exitGather = (t) => 1 - 0.72 * smoothstep(47.5, 53.5, t);

// ---------------------------------------------------------------- the world
export const gloamingTea = {
  id: 'gloaming-tea',
  title: 'The tea dance wins', drum: 'Gloaming', row: 'Weather Row', kind: 'a fair drum', light: 28.0,
  line: "Hesk's dusk was at five and so was the tea dance on deck 355, and up there the tea dance wins. At half a g a woman of a hundred and three can be lifted over her partner's head. I saw it done twice.",
  tone: '#e9d8a6', source: 'sorrel.md (the Lark Rooms, the tea dance at 0.55 g); 15-canon.js (Gloaming, Hesk); ashgrove.md (a leap lands a hand spinward); eating-out.md (a stream lands anti)',
  sound: { root: 53, scale: 'major', pad: 0.4, air: 0.15, hum: 0.1, crowd: 0.6, bells: 0.15, bright: 0.65 },
  *build(ctx) {
    const frame = makeFrame((74 * Math.PI) / 180, 700, FLOOR_R);
    const rng = makeRng('gilt room');
    const path = makePath(FLIGHT, { frame, entryRadius: 0.9, exitRadius: 1.05, exitDir: [0, 0, -1] });
    const near = path.points(0.25);
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'gilt room', palette: GILT, detail: 60, clock: 'flight',
      light: { level: 0.9, lamp: '#ffd9a0', ambUp: '#6a5a44', ambDown: '#4a4034', ambPower: 0.9 },
      floor: { slab: [0.3, 0.3], wear: 0.35, shine: 1 },
    });
    yield 'tea: path';
    const folk = [], sconces = [], bows = [], sums = {}, anim = [];
    yield* cloakroom(deck, rng, folk);
    yield* ballroom(deck, rng, sconces);
    yield* windows(deck, frame, anim);
    yield* band(deck, rng, folk, bows);
    yield* tables(deck, rng, folk, sums);
    watchers(deck, rng, folk);
    sums.trolley = trolley(deck, rng);
    lights(deck);
    yield 'tea: light';
    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group);
    for (const a of anim) scene.add(a.m);

    // the people who sit, stand and play
    for (const it of folk) if (!it.look) it.look = oldLook(rng);
    const still = [];
    yield* folkMeshes(folk, deck.walk, frame, still);
    for (const m of still) scene.add(m);
    // the dancers, on a clock of their own that keeps going while the flight is held, and hopping as they really would
    const danceMat = litMaterial(deck.rig, { bend: frame, walk: true, soft: 0.5 });
    if (!danceMat.vertexShader.includes(KIT_BOB)) throw new Error('tea: the kit bounce has changed; HOP_GLSL needs looking at');
    danceMat.vertexShader = danceMat.vertexShader.replace(KIT_BOB, HOP_GLSL);
    const clock = { value: 0 };
    danceMat.uniforms.uTime = clock;
    const D = yield* dancers(deck, rng, near);
    const SHADOW = new Geo().cyl(0, 0.012, 0, 0.18, 0.18, 0.001, 10, '#6e4a2a', { smooth: false }).build();
    const moving = [], CENTRE = frame.stand(CX, CZ);
    const addGroup = function* (list, kind, om, extra = []) {
      for (const it of list) if (!it.look) it.look = oldLook(rng);
      const ms = [...extra];
      yield* folkMeshes(list, danceMat, frame, ms);
      const sh = list.filter((it) => it.pose !== 'chair' && it.pose !== 'reach').map((it) => ({ p: [it.p[0], 0, it.p[2]], yaw: 0, walk: [it.walk[0], it.walk[1], it.walk[2], 0] }));
      for (const m of instances(SHADOW, danceMat, sh, { frame, walk: true, cell: 1000 })) ms.push(m);
      for (const m of ms) { m.matrixAutoUpdate = false; m.frustumCulled = false; scene.add(m); }
      moving.push({ ms, kind, om });
    };
    yield* addGroup(D.rings[0], 'ring', OM_A);
    yield* addGroup(D.rings[1], 'ring', OM_B);
    yield* addGroup(D.spots, 'spot', 0, instances(wheelchairGeo(), danceMat, D.wheel, { frame, walk: true, cell: 1000 }));
    const lift = yield* makeLift(danceMat, frame);
    for (const m of lift.meshes) scene.add(m);
    yield 'tea: the lift';
    // the bows, and the doors
    const bowMs = bows.map((b) => { const m = b.geo.mesh(deck.lit, frame); m.matrixAutoUpdate = false; m.frustumCulled = false; scene.add(m); const B = frame.stand(b.at[0], b.at[2]); return { ...b, m, B, Binv: B.clone().invert() }; });
    const leaves = [];
    yield* doors(deck, frame, leaves);
    for (const d of leaves) scene.add(d.mesh);
    sums.lift = { toss: TOSS_T, drift: tossAt(TOSS_T - 1e-6)[0] };
    sums.hop = HOP_DRIFT;

    const Rm = new Matrix4(), Tm = new Matrix4(), CINV = CENTRE.clone().invert();
    let extra = 0, last = G.uTime.value;
    const CREEP_V = HOP_DRIFT / BEAT, tCross = path.duration - 0.8;
    function update(t, dt, camera, engine) {
      const now = G.uTime.value, real = Math.max(0, Math.min(0.1, now - last));
      last = now;
      if (t === 0) extra += dt || 0; else if (engine && !engine.freeze) extra += Math.max(0, real * (engine.pace || 1) - dt);
      const dance = t + extra;
      clock.value = dance;
      for (const g of moving) {
        if (g.kind === 'ring') Rm.makeRotationY(-g.om * dance);
        else { const c = dance % 16; Rm.makeTranslation(CREEP_V * c * (1 - smoothstep(15.2, 16, c)), 0, 0); }
        for (const m of g.ms) { m.matrix.copy(CENTRE).multiply(Rm).multiply(CINV); m.matrixWorldNeedsUpdate = true; }
      }
      for (const b of bowMs) {
        const s = b.amp * Math.sin((dance / (2 * BEAT) + b.ph) * TAU);
        Tm.makeTranslation(b.dir[0] * s, b.dir[1] * s, b.dir[2] * s);
        b.m.matrix.copy(b.B).multiply(Tm).multiply(b.Binv); b.m.matrixWorldNeedsUpdate = true;
      }
      for (const d of leaves) { d.mesh.matrix.copy(d.B).multiply(Rm.makeRotationY(d.sign * doorAngle(t))).multiply(d.Binv); d.mesh.matrixWorldNeedsUpdate = true; }
      // the window never quite shut: its leaves drawn back, the stripe and the light over it widening with the gap
      const gat = exitGather(t), gap = WIN_W - 0.06 - 2 * LEAF_W * gat;
      for (const a of anim) {
        Tm.makeScale(a.kind === 'leaf' ? gat : gap / GAP0, 1, 1);
        a.m.matrix.copy(a.B).multiply(Tm).multiply(a.Binv); a.m.matrixWorldNeedsUpdate = true;
        if (a.m.material.blending === AdditiveBlending) a.m.visible = t < tCross - 2.5;
      }
      lift.update(t, dance);
      deck.tick(t);
    }
    update(0, 0, null, null);
    const look = { exposure: 1.1, bloom: 0.26, threshold: 0.8, saturation: 1.06, vignette: 0.45, contrast: 1.04 };
    return {
      scene, path, deck, sums, near: 0.1, far: 300, look, update,
      portal: { shape: 'rect', width: 1.9, height: 2.7, rim: false, mist: DUSK, openFor: 3.5 },
    };
  },
};
