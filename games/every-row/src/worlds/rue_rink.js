// Rue skates: the Roundhouse, an all-night roller rink on deck 17 of Rue's Quaysides, over Station Ring Three, at
// about four in the morning. Six seconds of corridor past the shoes left as deposits, the coats and the skate hire, to
// doors already ajar with the ball's flecks coming through; then the floor, and two thirds of a lap among the skaters
// at their own speed, up the heavy side and round into the light, where one ahead goes over and slides and another
// jumps and hangs; then up to the front of the gallery, along it looking across the floor, and out by the door marked
// TO THE PLATFORMS under the board for the first train.
//
// The sums (deck 17: floor radius 3000 - 4 x 16 = 2936 m; the drum turns at 0.0572 rad/s):
//   rim speed V = 0.0572 x 2936 = 167.9 m/s; g at rest = 0.0572^2 x 2936 = 9.61 m/s^2 (0.98 g).
//   A skater going spinward at u has weight (1 + u/V)^2: at 8 m/s, 1.097 (9.7% heavier); going anti, (1 - u/V)^2 =
//   0.907 (9.3% lighter). (The brief's 9.5% is the first-order 2u/V.) At the ends of the rink a skater crosses the spin
//   and weighs true. Skaters go round anticlockwise seen from the axis, so the spinward half (+z here) is HEAVY and the
//   anti half (-z) is LIGHT; the barrier is lettered so.
//   A hop at 2.4 m/s straight up (0.30 m at rest): airtime 2w/g' = 0.500 s true, 0.538 s on the light side at 6 m/s,
//   0.466 s on the heavy side. The light side hangs 7.6% longer than true and 15% longer than heavy; the hop is 0.32 m
//   against 0.28. The shader flies every jumper on exactly that arc, with g' worked out where they are.
//   The jumper the camera follows goes up at 3.0 m/s at 5.06 m/s anti: g' = 9.04, in the air 0.664 s and 0.50 m up,
//   against 0.624 s and 0.47 m true and 0.588 s and 0.44 m on the heavy side.
//   Leaning into the bend: tan(lean) = (v^2 / r) / g', capped at 0.32 rad (18.3 deg, the true lean for 8 m/s at the
//   racers' 20.15 m). The camera's lane, 5.4 m/s at 18.95 m: 9.7 deg on the light side, 8.5 on the heavy.
//   Heavier, they bend their knees: up to 0.17 m lower at 8% over true (5 m/s on the heavy side is 6.1% over).
//   A fall from the hip (0.9 m) lands at 4.01 m/s on the light side against 4.31 heavy: 7% less to land with. The side
//   to fall on. The one who goes over slides on their back at 2.6 m/s^2 (about 0.29 of the light side's g'): from 5.06
//   m/s, 1.95 s and 4.9 m.
//   The camera's lap: 0.285 rad/s (16.3 deg/s), 21.5 s, 351 degrees, from -100 deg to -451.
//   The ball hangs plumb: in the drum a plumb line hangs straight down the local floor-normal, whatever the turning.
//   During a hop the floor slides 1.4 cm anti under the skater (Coriolis): too small to draw.
//   The mirror ball turns once in 24 s; its flecks cross the far wall at 7.9 m/s.
//   The Count at 04:10, run back from the platform board's 217,004,318 at 07:41 (a death every 19 s, a birth every 70 s):
//   217,004,805.
//
// Invented here (made up here, nowhere in the bible): the Roundhouse, its doors and its hours; skate hire keeping your shoes;
// the clubs (named for real places in Rue: Stillwater, Fallowgate, Kitchen Row); the organ booth and its waltzes; the
// petitions for and against (412 and 380 names) and the falls board; the deposits; the HEAVY and LIGHT lettering on
// the barrier; the prices (broth 0.20, hire 0.40, socks 0.05).

// Rue's broth ("thin and very hot, with a crackle of puffed starch on top") and the Count are canon.
import { Scene, Mesh, InstancedMesh, ShaderMaterial, BufferGeometry, Float32BufferAttribute, Uint8BufferAttribute, InstancedBufferAttribute, DynamicDrawUsage, Matrix4, Vector2, Vector3, Sphere, AdditiveBlending, DoubleSide } from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DRUM, DEG } from '../kit/drum.js';
import { G, CLIP_PARS, CLIP_FRAG, folkMaterial, FOLK_LOD, glowPoints } from '../kit/mats.js';
import { Geo, shade, mixc, rgb, fitBounds } from '../kit/geo.js';
import { SKIN, CLOTH, crowd } from '../kit/folk.js';

import { makeFolkKit, FOLK_LEGS } from '../kit/human.js';
import { makeDeck, finish, PALETTES, DOOR_IN } from '../kit/deck.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';

// ---------------------------------------------------------------- the place, in metres, the rink's middle at the origin
const DECK = 17, RD = deckRadius(DECK), SPIN = 0.0572, V = SPIN * RD, GR = SPIN * SPIN * RD;
const RINK = 22.5, BAR = 22.8, BAR_H = 1.1;          // the rink's edge, the barrier's outer face, its height
const GAL = 25.6, WALL = 30, SOFFIT = 3.3, GFLOOR = 4.0, CEIL = 7.8;     // the gallery (deck 18) and the hall
const LANTERN = 13, LTOP = 11.4;                     // the lantern over the middle, cut up into deck 19
const BALL = [0, 6.3, 0], BALL_R = 0.72, BALL_W = Math.PI * 2 / 24;      // the ball, and how fast it turns
const CX0 = -2.1, CX1 = 2.1, CZ0 = -44, CZ1 = -30.1, CH = 2.9;          // the corridor in
const GATE = -90 * DEG, GATE_W = 1.5;                // the skaters' gate, opposite the doors
const MAG = '#ff2fb4', CYAN = '#28dcff', WARM = '#ffcf92';
// six floods on the ceiling ring, each sweeping a pool of colour across the floor (the shader and update() share this)
const FLOODS = [0, 1, 2, 3, 4, 5].map((i) => ({ a: (30 + 60 * i) * DEG, r: 21, y: 7.55, color: i % 2 ? CYAN : MAG, ph: 1.7 * i }));
const floodAim = (f, i, t, out) => {
  const b = f.a + Math.PI + 0.9 * Math.sin(0.13 * t + f.ph), rho = 9 + 7 * Math.sin(0.09 * t + 2.3 * i);
  return out.set(rho * Math.cos(b), 0, rho * Math.sin(b));
};
const RUE = {
  ...PALETTES.warm,
  walls: ['#2b1f30', '#33243a', '#241d2c', '#3a2a36'], metal: '#5c5866', doors: ['#4a2a44', '#2a3a4e', '#5a3a2a'],
  signs: [['#1c1820', '#f3e6d0'], ['#e9dfca', '#2c2430']], lamp: WARM, shop: '#ffd7a0',
};

// ---------------------------------------------------------------- the hall's light, added to every lit surface
// F, FN: the flat point and its normal. The ball's flecks, six floods, the lamps under the gallery and on it, and a dim
// house light. Nothing outside the hall (the corridor is z < -30) takes any of it.
const lin = (c) => rgb(c).map((v) => v.toFixed(4)).join(', ');
const RINK_GLSL = /* glsl */`
uniform float uRinkT;
uniform float uDoorGap;     // how far either side of the middle the doors are open, in their own plane (m)
const vec3 kBall = vec3(${BALL[0].toFixed(2)}, ${BALL[1].toFixed(2)}, ${BALL[2].toFixed(2)});
float kRH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// the flecks: the ball as rows of mirrors, about half of them catching the spots aimed at it
vec3 kFleck(vec3 F, vec3 FN, float off) {
  vec3 d = F - kBall; float dl = length(d); vec3 u = d / max(dl, 1e-3);
  float face = dot(FN, -u);
  if (face <= 0.0) return vec3(0.0);
  float rr = length(F.xz), h;
  // the barrier, the gallery's edge and its rail stand in the way
  h = kBall.y + (F.y - kBall.y) * (${BAR.toFixed(2)} / max(rr, 1e-3)); if (rr > ${(BAR + 0.05).toFixed(2)} && h < ${(BAR_H + 0.02).toFixed(2)}) return vec3(0.0);
  h = kBall.y + (F.y - kBall.y) * (${GAL.toFixed(2)} / max(rr, 1e-3)); if (rr > ${(GAL + 0.1).toFixed(2)} && h > ${(SOFFIT - 0.05).toFixed(2)} && h < ${(GFLOOR + 1.05).toFixed(2)}) return vec3(0.0);
  float el = asin(clamp(u.y, -1.0, 1.0)) + off * 0.013, az = atan(u.z, u.x) + uRinkT * ${BALL_W.toFixed(5)} + off;
  const float rows = 100.0;
  float ey = (el / 3.14159265 + 0.5) * rows, iy = floor(ey);
  float ce = cos(((iy + 0.5) / rows - 0.5) * 3.14159265);
  float cols = max(3.0, floor(rows * 2.0 * ce));
  float ex = az / 6.2831853 * cols, ix = mod(floor(ex), cols);
  vec2 id = vec2(ix, iy);
  float hh = kRH(id);
  if (hh > 0.52) return vec3(0.0);
  vec2 c = vec2(fract(ex), fract(ey)) - 0.5 - (vec2(kRH(id + 3.1), kRH(id + 7.7)) - 0.5) * 0.36;
  float s = smoothstep(0.17, 0.08, length(c));
  if (s <= 0.0) return vec3(0.0);
  vec3 col = hh < 0.07 ? vec3(${lin(MAG)}) : hh < 0.13 ? vec3(${lin(CYAN)}) : vec3(1.0, 0.97, 0.93);
  return col * s * (0.35 + 0.65 * face) * 10.0 / (1.0 + dl * 0.075);
}
// a flood: a cone from the ceiling ring onto its moving aim
vec3 kFlood(vec3 F, vec3 FN, vec3 S, vec3 T, vec3 col) {
  vec3 v = F - S; float dv = length(v); vec3 w = v / max(dv, 1e-3);
  float k = smoothstep(${Math.cos(0.25).toFixed(5)}, ${Math.cos(0.15).toFixed(5)}, dot(w, normalize(T - S)));
  if (k <= 0.0) return vec3(0.0);
  return col * k * smoothstep(0.8, 2.0, dv) * max(dot(FN, -w) * 0.8 + 0.2, 0.0) * 6.5 / (1.0 + dv * dv / 500.0);
}
// a ring of lamps (n of them round radius r0 at height y0): the three nearest
vec3 kRingLamps(vec3 F, vec3 FN, float r0, float y0, float n, vec3 col, float reach) {
  float st = 6.2831853 / n, a = atan(F.z, F.x), i0 = floor(a / st);
  vec3 L = vec3(0.0);
  for (int j = -1; j <= 1; j++) {
    float aj = (i0 + float(j) + 0.5) * st;
    vec3 d = vec3(r0 * cos(aj), y0, r0 * sin(aj)) - F; float d2 = dot(d, d) + 0.02;
    L += col * max(dot(FN, d) * inversesqrt(d2) * 0.85 + 0.15, 0.0) / (1.0 + d2 / (reach * reach));
  }
  return L;
}
vec3 kRink(vec3 F, vec3 FN) {
  // a far figure's hand can come with no normal (NaN): it takes no hall light rather than blowing out
  if (!(abs(FN.x) + abs(FN.y) + abs(FN.z) > 0.5)) return vec3(0.0);
  // the corridor: only the flecks that come through the doors, as far as they are open, spilling along the floor
  if (F.z < ${(-WALL * Math.cos(6 * DEG) - 0.02).toFixed(3)}) {
    if (F.z < ${(CZ0 - 0.1).toFixed(1)} || abs(F.x) > ${(CX1 + 0.1).toFixed(2)} || F.y > ${(CH + 0.1).toFixed(2)}) return vec3(0.0);
    vec3 X = kBall + (F - kBall) * ((${(-WALL * Math.cos(6 * DEG)).toFixed(3)} - kBall.z) / (F.z - kBall.z));
    if (abs(X.x) > uDoorGap || X.y > 2.38 || X.y < 0.02) return vec3(0.0);
    // the corridor sees the ball from low down, where three of the floods' sets of flecks cross
    return (kFleck(F, FN, 0.0) + kFleck(F, FN, 0.021) + kFleck(F, FN, 0.047)) * 1.5;
  }
  float rr = length(F.xz);

  if (rr > ${(WALL + 0.6).toFixed(1)} || F.z < ${(CZ1 - 0.5).toFixed(1)} || F.y > ${(LTOP + 0.5).toFixed(1)} || F.y < -0.5) return vec3(0.0);
  vec3 L = kFleck(F, FN, 0.0);

  // the house light: dim, cool, from overhead
  L += vec3(0.05, 0.042, 0.085) * (0.55 + 0.45 * FN.y);
${FLOODS.map((f, i) => `  { float b = ${f.a.toFixed(4)} + 3.14159265 + 0.9 * sin(0.13 * uRinkT + ${f.ph.toFixed(3)}), rho = 9.0 + 7.0 * sin(0.09 * uRinkT + ${(2.3 * i).toFixed(3)});
    L += kFlood(F, FN, vec3(${(f.r * Math.cos(f.a)).toFixed(3)}, ${f.y.toFixed(2)}, ${(f.r * Math.sin(f.a)).toFixed(3)}), vec3(rho * cos(b), 0.0, rho * sin(b)), vec3(${lin(f.color)})); }`).join('\n')}
  // the floor's side light: magenta from the rail, cyan from the middle, so each skater is lit two colours; a pale wash
  // on whatever faces along the way round (faces, backs). Nothing that faces up takes it: the floor stays black.
  if (rr < ${(RINK - 0.25).toFixed(2)} && F.y < 2.7) {
    vec2 nr = F.xz / max(rr, 1e-3); float o = dot(FN.xz, nr), hz = length(FN.xz);
    float k = smoothstep(2.7, 1.7, F.y) * smoothstep(2.0, 7.0, rr);
    L += (vec3(${lin(MAG)}) * max(o, 0.0) * 0.75 + vec3(${lin(CYAN)}) * max(-o, 0.0) * 0.6 + vec3(0.5, 0.42, 0.48) * max(hz - abs(o), 0.0) * 0.55) * k;
  }
  // warm lamps under the gallery, and along its back wall
  if (F.y < ${(SOFFIT + 0.1).toFixed(2)} && rr > ${(RINK - 0.6).toFixed(2)}) L += kRingLamps(F, FN, 27.7, 3.05, 40.0, vec3(${lin(WARM)}) * 1.25, 2.6) * smoothstep(${(RINK - 0.6).toFixed(2)}, ${(BAR + 0.4).toFixed(2)}, rr);
  if (F.y > ${(GFLOOR - 0.2).toFixed(2)} && rr > ${(GAL - 0.4).toFixed(2)}) L += kRingLamps(F, FN, 29.4, 7.2, 36.0, vec3(${lin(WARM)}) * 0.9, 2.8);
  return L;
}
// what a polished black floor holds: the ball, the bulbs round the lantern, the chasers on the gallery's edge
vec3 kRingGloss(vec2 m, float fy, vec3 R, float r0, float y0, float n, float t, vec3 c0, vec3 c1, float chase) {
  float tt = (y0 - fy) / R.y; vec2 H = m + R.xz * tt;
  float sg = 0.06 + 0.012 * tt, d = abs(length(H) - r0);
  if (d > sg * 4.0) return vec3(0.0);
  float a = atan(H.y, H.x) / 6.2831853 * n, f = fract(a) - 0.5, i = floor(a);
  float sa = f * 6.2831853 * r0 / n, along = exp(-sa * sa / (sg * sg * 1.5));
  float on = chase > 0.0 ? 0.25 + 0.75 * step(0.5, fract((i + floor(t * chase)) / 3.0)) : 1.0;
  return mix(c0, c1, mod(i, 2.0)) * exp(-d * d / (sg * sg)) * along * on;
}
vec3 kRinkGloss(vec2 m, float fy, vec3 R) {
  if (length(m) > ${(RINK + 0.2).toFixed(2)}) return vec3(0.0);
  float tt = (kBall.y - fy) / R.y; vec2 H = m + R.xz * tt; float sg = 0.5 + 0.02 * tt;
  vec3 s = vec3(1.4, 1.35, 1.5) * exp(-dot(H, H) / (sg * sg)) * (0.6 + 0.4 * sin(uRinkT * 5.0 + H.x * 9.0));
  s += kRingGloss(m, fy, R, ${(LANTERN - 0.3).toFixed(2)}, ${(CEIL - 0.08).toFixed(2)}, 48.0, uRinkT, vec3(1.6, 1.3, 0.9), vec3(1.6, 1.3, 0.9), 0.0);
  s += kRingGloss(m, fy, R, ${(GAL + 0.06).toFixed(2)}, 3.62, 120.0, uRinkT, vec3(${lin(MAG)}) * 1.8, vec3(${lin(CYAN)}) * 1.8, 6.0);
  return s;
}
`;

// Every lit material of the deck takes the hall's light as well as its own: rename the rig's kLight and wrap it.
// The polished floor also holds the ball and the bulbs.
function lightTheHall(deck, doorGap) {
  const rig = deck.rig, head = 'vec3 kLight(vec3 P, vec3 N, vec3 F, vec3 FN) {';
  const glsl = rig.glsl.replace(head, 'vec3 kLight0(vec3 P, vec3 N, vec3 F, vec3 FN) {') + RINK_GLSL
    // a cloth face turned straight down comes out of the soft-light mix with no normal at all (NaN): seen from under
    // the gallery it blew out as a white blot. Such a face is lit as if it faced up.
    + '\nvec3 kLight(vec3 P, vec3 N, vec3 F, vec3 FN) {\n  float q = N.x + N.y + N.z + FN.x + FN.y + FN.z;\n  if (isnan(q) || isinf(q) || !(abs(N.x) + abs(N.y) + abs(N.z) > 0.5) || !(abs(FN.x) + abs(FN.y) + abs(FN.z) > 0.5)) { N = kUp(P); FN = vec3(0.0, 1.0, 0.0); }\n  vec3 L = kLight0(P, N, F, FN) + kRink(F, FN);\n  return isnan(L.x + L.y + L.z) ? vec3(0.0) : min(L, vec3(40.0));\n}\n';


  const gloss = 'c += spec * fres * gl * (0.6 + 0.4 * kHash(id + 3.1) * on);';
  if (!rig.glsl.includes(head)) console.warn('[rue rink] the rig has no kLight to wrap');
  for (const k of ['lit', 'litDouble', 'prop', 'walk', 'drift', 'driftProp', 'ride', 'pace', 'glassMat', 'floorMat', 'signMat']) {
    const m = deck[k];
    if (!m || !m.fragmentShader || !m.fragmentShader.includes(rig.glsl)) { console.warn('[rue rink] cannot light ' + k); continue; }
    let fs = m.fragmentShader.replace(rig.glsl, () => glsl);
    if (k === 'floorMat') {
      if (fs.includes(gloss)) fs = fs.replace(gloss, () => gloss + '\n    c += kRinkGloss(m, vF.y, R) * fres * gl;');
      else console.warn('[rue rink] the floor shader has changed: no gloss');
    }
    m.fragmentShader = fs; m.uniforms.uRinkT = G.uTime; m.uniforms.uDoorGap = doorGap; m.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- skaters
// The kit's people, on skates, going round. Each carries aWalk = (radius, speed, phase, hop): the lit shader already
// carries a figure round a circle facing the way it goes; here it also leans them into the bend by their own weight,
// glides their legs instead of walking them, and flies the jumpers over the light side.
const SKATE_GLSL = /* glsl */`
uniform vec2 uSkate;        // the deck's rim speed (m/s), g at rest
// p, n: the figure's vertex, turned to face the way round, its feet at the origin. cs, sn: where round it is.
// aWalk.w says who: under 10, a hop at that speed (m/s) over the light side; 10 skates backwards, showing off; 20 + a
// goes over at a tenth-turns round (a / 10 of the way), slides, lies a moment, gets up and catches up; 30 holds on to
// the barrier; 40 is old and careful.
void kSkate(inout vec3 p, inout vec3 n, float cs, float sn) {
  float r = max(aWalk.x, 0.5), v = aWalk.y, sd = sign(v), mode = floor(aWalk.w / 10.0 + 0.001), arg = aWalk.w - mode * 10.0;
  float lag = 0.0, tip = 0.0, sway = 0.0, lout = 0.0, crouch = 0.0, fwd = 0.04 + 0.07 * fract(aWalk.z * 5.3);
  if (mode == 1.0) { p.xz = -p.xz; n.xz = -n.xz; fwd = -0.04; sway = 0.4 * sin(uTime * 0.9 + aWalk.z * 3.0); }
  if (mode == 2.0) {
    // seconds since they reached the place they fall: over in 0.6 s, then a slide on the back that friction stops,
    // two seconds lying there, 1.2 s to get up, then skating 1.6 m/s quicker than the lane until back in their place
    float tau = mod((arg * 0.62831853 - atan(sn, cs)) * -sd, 6.2831853) * r / abs(v);
    float vs = abs(v), a = 2.6, ts = vs / a, t2 = 0.6 + ts + 2.0, t3 = t2 + 1.2, l3 = 0.5 * a * ts * ts + vs * (t3 - 0.6 - ts);
    if (tau < 0.6) lag = 0.0;
    else if (tau < 0.6 + ts) lag = 0.5 * a * (tau - 0.6) * (tau - 0.6);
    else if (tau < t3) lag = 0.5 * a * ts * ts + vs * (tau - 0.6 - ts);
    else lag = max(l3 - 1.6 * (tau - t3), 0.0);
    tip = 1.45 * smoothstep(0.0, 0.6, tau) * (1.0 - smoothstep(t2, t3, tau));
  }
  if (mode == 3.0) { crouch = 0.2; lout = 0.2; fwd = 0.32; }
  if (mode == 4.0) { crouch = 0.05; fwd = 0.2; }
  if (lag > 0.0) {
    // left behind along their own circle: turn the figure and its place back round the middle
    float d = -sd * lag / r, c = cos(d), s = sin(d);
    p = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c); n = vec3(n.x * c - n.z * s, n.y, n.x * s + n.z * c);
    float c2 = cs * c - sn * s, s2 = sn * c + cs * s;
    p.xz += vec2(c2 - cs, s2 - sn) * aWalk.x; cs = c2; sn = s2;
  }
  vec2 rad = vec2(cs, sn), fw = sd * vec2(-sn, cs);
  float u = -v * sn;                                   // how fast they go spinward
  float ge = uSkate.y * (1.0 + u / uSkate.x) * (1.0 + u / uSkate.x);
  // a hop, once round, over the light side: up at w and down under this side's weight
  float air = 0.0;
  if (mode == 0.0 && aWalk.w > 0.0) {
    float ph = atan(sn, cs), launch = -1.5708 - sd * 0.27 * abs(v) / r;
    float gone = mod((launch - ph) * -sd, 6.2831853), tau = gone * r / abs(v), T = 2.0 * aWalk.w / ge;
    if (tau < T) { air = aWalk.w * tau - 0.5 * ge * tau * tau; }
  }
  // heavier, they sink into their knees: by how much over true they weigh
  crouch += 0.17 * smoothstep(1.0, 1.08, ge / uSkate.y) * (1.0 - tip / 1.45);
  if (crouch > 0.0) {
    float sc = length(instanceMatrix[0].xyz) * aRig.x * 2.0, ank = 0.09 * sc, kn = 0.49 * sc, hip = 0.9 * sc;
    float k1 = clamp((p.y - ank) / (kn - ank), 0.0, 1.0), k2 = clamp((p.y - kn) / (hip - kn), 0.0, 1.0);
    p.y -= crouch * k1;
    p.xz += (mode == 1.0 ? -fw : fw) * crouch * (0.9 * k1 * (1.0 - k2) - 0.3 * k2);
  }
  // the honest lean into the bend (tan = v^2 / r / g'), less in the air, none lying down; the barrier-holder leans out
  float lean = min(atan(v * v / r / ge), 0.32) * smoothstep(0.6, 2.0, aWalk.x) * (air > 0.0 ? 0.4 : 1.0) * (1.0 - tip / 1.45) - lout;

  if (air > 0.0) fwd += 0.08;
  if (tip > 0.0) fwd = -tip;
  // bent forward at the ankles (or over backwards, falling), then over into the bend
  float cf = cos(fwd), sf = sin(fwd), cl = cos(lean), sl = sin(lean);
  float pf = dot(p.xz, fw), nf = dot(n.xz, fw);
  p.xz += fw * (pf * cf + p.y * sf - pf); p.y = p.y * cf - pf * sf;
  n.xz += fw * (nf * cf + n.y * sf - nf); n.y = n.y * cf - nf * sf;
  float pr = dot(p.xz, rad), nr = dot(n.xz, rad);
  p.xz += rad * (pr * cl - p.y * sl - pr); p.y = p.y * cl + pr * sl;
  n.xz += rad * (nr * cl - n.y * sl - nr); n.y = n.y * cl + nr * sl;
  p.y += air + 0.12 * sin(tip);
  p.xz += rad * sway;
}

`;
function skateMaterial(deck) {
  const fm = folkMaterial(deck.walk);
  let vs = fm.vertexShader;
  const swaps = [
    ['void main() {', SKATE_GLSL + 'void main() {'],
    ['fMv = 1.0; fG = uTime * abs(aWalk.y) * 4.8 / fk + aWalk.z * 7.0;', 'fMv = 0.3 + 0.3 * fract(aWalk.z * 2.9); fG = uTime * (1.6 + 0.9 * fract(aWalk.z * 3.7)) + aWalk.z * 7.0;'],
    ['p.y += aWalk.w * abs(sin(fk > 0.0 ? fG : uTime * aWalk.y * 2.4 + aWalk.z * 7.0));', 'kSkate(p, n, cs, sn);'],
    ['uTime + dot(instanceMatrix[3].xyz, vec3(1.7, 0.9, 2.3))', 'uTime + aWalk.z * 13.0'],
  ];
  for (const [a, b] of swaps) { if (!vs.includes(a)) console.warn('[rue rink] skate shader: no ' + a.slice(0, 48)); vs = vs.replace(a, () => b); }
  const m = new ShaderMaterial({
    uniforms: { ...fm.uniforms, uTime: deck.clock, uSkate: { value: new Vector2(V, GR) } }, defines: { ...fm.defines },
    vertexShader: vs, fragmentShader: fm.fragmentShader, side: fm.side,
  });
  m.userData.lit = true;
  return m;
}

// a figure of the cast with skates on: boots, plates, wheels that light (wheels only near to)
const SKATES = { a1: ['#ece6da', '#ff4fc0'], a2: ['#26222a', '#3fe6ff'], b1: ['#8a2b3a', '#ffd23f'], b2: ['#f1ece2', '#3fe6ff'], b3: ['#1f1c22', '#ff4fc0'], c1: ['#c9a27a', '#ffa040'] };
function skaterGeo(kit, cast, lod, tag) {
  const P = kit.PART, PAINT = { [P.fixed]: ['#808080', 0], [P.hair]: ['#35261c', 0], [P.top]: ['#ffffff', 1], [P.legs]: ['#6a6f7a', 0.35], [P.shoes]: ['#2b2725', 0], [P.eye]: ['#1b1513', 0] };
  const mesh = kit.build({ ...kit.CAST[cast], lod }), pk = kit.pack(mesh, tag), k = pk.k, [boot, wheel] = SKATES[cast];
  const feet = [1, -1].map((sd) => {
    const g = new Geo(), x = sd * 0.092 * k;
    g.box(x - 0.052 * k, -0.04 * k, -0.095 * k, x + 0.052 * k, 0.17 * k, 0.165 * k, boot);
    if (lod < 2) {
      g.box(x - 0.03 * k, -0.06 * k, -0.08 * k, x + 0.03 * k, -0.04 * k, 0.15 * k, '#3a3a40');
      for (const z of [-0.055, 0.12]) for (const wx of [-0.042, 0.042]) g.at(x + wx * k, -0.062 * k, z * k).rot('z', Math.PI / 2).cyl(0, -0.013 * k, 0, 0.032 * k, 0.032 * k, 0.026 * k, lod === 0 ? 8 : 5, wheel, { emit: 1.6, smooth: false }).pop().pop();
      g.box(x - 0.014 * k, -0.08 * k, 0.165 * k, x + 0.014 * k, -0.04 * k, 0.2 * k, '#d8d0c4');
    } else g.box(x - 0.035 * k, -0.094 * k, -0.08 * k, x + 0.035 * k, -0.04 * k, 0.15 * k, shade(boot, 0.5), { skip: 't' }).box(x - 0.037 * k, -0.094 * k, -0.06 * k, x + 0.037 * k, -0.068 * k, 0.13 * k, wheel, { emit: 0.45, skip: 'tb' });
    return g;
  });
  const nf = pk.count, n = nf + feet.reduce((a, g) => a + g.pos.length / 3, 0);
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), part = new Float32Array(n * 3), rig = new Float32Array(n * 4), col = new Uint8Array(n * 4), emit = new Float32Array(n);
  pos.set(pk.pos); nor.set(pk.nor); part.set(pk.part); rig.set(pk.rig);
  const sk = rgb(SKIN[1]);
  for (let i = 0; i < nf; i++) {
    const pt = pk.part[i * 3], ao = pk.part[i * 3 + 1], paint = PAINT[pt] || PAINT[P.fixed], c = pt === P.skin ? sk : rgb(paint[0]);
    col[i * 4] = Math.min(255, c[0] * ao * 255); col[i * 4 + 1] = Math.min(255, c[1] * ao * 255); col[i * 4 + 2] = Math.min(255, c[2] * ao * 255);
    col[i * 4 + 3] = pt === P.skin ? 0 : paint[1] * 255;
  }
  let o = nf;
  feet.forEach((g, s) => {
    const m = g.pos.length / 3;
    pos.set(g.pos, o * 3); nor.set(g.nrm, o * 3);
    for (let i = 0; i < m; i++) {
      const j = o + i;
      part[j * 3] = P.shoes; part[j * 3 + 1] = 1; part[j * 3 + 2] = tag;
      rig[j * 4] = k / 2; rig[j * 4 + 1] = s === 0 ? 1 : 2; rig[j * 4 + 2] = 1; rig[j * 4 + 3] = 1;
      for (let e = 0; e < 4; e++) col[j * 4 + e] = Math.min(255, g.col[i * 4 + e]);
      emit[j] = g.emit[i];
    }
    o += m;
  });
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  geo.setAttribute('aCol', new Uint8BufferAttribute(col, 4, true));
  geo.setAttribute('aEmit', new Float32BufferAttribute(emit, 1));
  geo.setAttribute('aRig', new Float32BufferAttribute(rig, 4));
  geo.setAttribute('aPart', new Float32BufferAttribute(part, 3));
  geo.boundingSphere = new Sphere(new Vector3(), 1e5);
  geo.userData.k = k; geo.userData.tris = n / 3;
  return geo;
}

// ---------------------------------------------------------------- the camera's lap, and who it skates among
// The camera goes round with the skaters at LAP.r and LAP.w rad/s, from LAP.a0 degrees at LAP.t0 to LAP.t1. The angle
// falls, which is the skaters' way round: up the heavy side (+z), through the true end by the way out, into the light.
const LAP = { r: 18.95, w: 0.285, t0: 10.5, a0: -100, t1: 32.0 };
const lapDeg = (t) => LAP.a0 - (LAP.w / DEG) * (t - LAP.t0);
const RE = 17.75, VE = -LAP.w * RE;      // the lane kept for the few the camera follows: they go exactly with it

function* specials(list, add, rng) {
  // someone in lane r going at v, `ahead` metres in front of the camera along that lane at time t: their phase at 0
  const phFor = (r, v, t, ahead) => lapDeg(t) * DEG - ahead / r - (t * v) / r;
  const clear = (r, ph, m) => {
    for (let i = list.length - 1; i >= 0; i--) { const s = list[i]; if (Math.abs(s.r - r) < 0.56 && Math.abs(Math.atan2(Math.sin(s.ph - ph), Math.cos(s.ph - ph))) * r < m) list.splice(i, 1); }
  };
  const lane = (r0) => { let b = null; for (const s of list) if (s.r > 6.9 && s.r <= 15.95 && !s.who && (!b || Math.abs(s.r - r0) < Math.abs(b.r - r0))) b = s; return b; };
  // just ahead, in their own lane: one who will go over on the light side, one showing off backwards, one who will jump
  const fallAt = -30;   // degrees round where the faller goes over: the light side, just past the true end
  add(RE, VE, phFor(RE, VE, 0, 4.5), { hop: 20 + ((fallAt + 360) % 360) / 36, who: 'faller', color: '#e8c33a', child: false });
  add(RE, VE, phFor(RE, VE, 0, 11), { hop: 10, who: 'backwards', color: '#ff5aa8', cast: 'a2', child: false });
  add(RE, VE, phFor(RE, VE, 0, 7.8), { hop: 3.0, who: 'jumper', color: '#38c8e8', cast: 'b2', child: false });
  // further along the same lane: a child towed by a grown-up, and five of the Stillwater club linked
  add(RE, VE, phFor(RE, VE, 0, 14.6), { who: 'tow', color: '#3a6ea5', child: false, cast: 'b1' });
  add(RE, VE, phFor(RE, VE, 0, 13.8), { who: 'towed', color: '#f0c43a', child: true });
  for (let i = 0; i < 5; i++) add(RE, VE, phFor(RE, VE, 0, 17.4 + i * 0.8), { who: 'club', color: '#1c4678', child: false });
  // two very old skaters hand in hand, slow, in a lane of their own: the camera overtakes them at 23.5 s
  for (const [r, dp, col, cast] of [[16.45, 0, '#9a3fd0', 'a1'], [16.95, -0.02, '#7a6a52', 'b1']]) {
    const v = (-1.7 * r) / 16.45;
    add(r, v, phFor(r, v, 23.5, 0) + dp, { hop: 40, who: 'old', color: col, hair: 8, scale: 0.94, child: false, cast });
  }
  // one straight off a shift, still in work overalls, in a lane of the cruisers
  const put = (r0, t, ahead, people) => {
    const L = lane(r0), r = L.r, v = L.v, ph = phFor(r, v, t, ahead);
    clear(r, ph, 2.5 + people.length * 0.8);
    people.forEach((o, i) => add(r, v, ph + ((i * 0.8) / r) * -Math.sign(v), o));
  };
  put(15.6, 13.0, 5, [{ who: 'overalls', color: '#3d5670', legs: 3, child: false, cast: 'b1' }]);

  // one holding on to the barrier on the heavy side, knees bent, as the camera goes by at 21 s
  const hug = list.find((s) => Math.abs(s.r - 21.95) < 0.01);
  if (hug) { const ph = phFor(21.95, hug.v, 21.0, 5.5); clear(21.95, ph, 4); add(21.95, hug.v, ph, { hop: 30, who: 'clinger', color: '#d7d2c4', child: false }); }
  yield 'rue rink: who skates';
}

const CASTS = ['a1', 'a2', 'b1', 'b2', 'b3', 'c1'], FAR_OF = { a1: 'a1', a2: 'a1', b1: 'b1', b2: 'b1', b3: 'b3', c1: 'c1' };
const WEAR = [...CLOTH, '#ece6da', '#ff5aa8', '#38c8e8', '#f0c43a', '#ece6da', '#9a3fd0', '#e8e2d6', '#1d1b22'];
const TAU = Math.PI * 2, SLACK = 2.5;
/**
 * Everyone on the floor. Lanes: each one radius and one speed, so nobody goes through anybody; further out is faster.
 * Two lanes of racers outside the camera's lane, the slow ones against the barrier, a few on their own in the middle.
 * Returns { meshes, fill(t, camera flat point), list, where(i, t, out) }.
 */
function* skaters(deck, rng) {
  const kit = makeFolkKit(), mat = skateMaterial(deck), geo = {};
  yield '~rue rink: skaters';
  for (const c of CASTS) {
    for (const lod of [0, 1]) { geo[c + lod] = skaterGeo(kit, c, lod, lod); yield '~rue rink: skaters'; }
    if (FAR_OF[c] === c) { geo[c + 'far'] = skaterGeo(kit, c, 2, 5); yield 'rue rink: skaters'; }
  }
  const list = [];
  const add = (r, v, ph, o = {}) => {
    const child = o.child !== undefined ? o.child : rng() < 0.04;
    const cast = o.cast || (child ? 'c1' : rng.pick(['a1', 'a1', 'a2', 'b1', 'b1', 'b2', 'b3', 'b3']));
    const scale = o.scale || rng.f(0.93, 1.07), skin = rng.pick(SKIN), si = Math.max(0, SKIN.indexOf(skin)), dark = si >= 2 && si <= 4, grey = rng();
    const hair = o.hair !== undefined ? o.hair : grey < 0.1 ? (rng() < 0.4 ? 8 : 7) : Math.floor(rng() * (dark ? 3 : 7));
    list.push({
      cast, r, v, ph, hop: o.hop || 0, ox: o.ox || 0, oz: o.oz || 0, scale, y: 0.094 * geo[cast + '0'].userData.k * scale,
      color: o.color || rng.pick(WEAR), look: [si, hair, o.legs !== undefined ? o.legs : Math.floor(rng() * FOLK_LEGS.length)], who: o.who,
    });
  };
  // the cruising lanes, 7 m out to 15.9; beyond them a slow lane, a lane kept for the few the camera follows, the camera's
  // own lane (LAP.r), then the racers
  let r = 7.0;
  while (r <= 15.9) {
    const pair = r + 0.5 <= 15.9 && rng() < 0.22, v = -(2.4 + 0.25 * (r - 7)) * rng.f(0.93, 1.07), hops = !pair && r > 8 && r < 13.8;
    let a = rng() * TAU;
    const end = a + TAU - 1.2 / r;
    while (a < end) {
      if (!pair && rng() < 0.05) {
        // a train, each holding the one in front
        const col = rng.pick(WEAR), m = rng.i(5, 8);
        for (let k = 0; k < m && a < end; k++) { add(r, v, a, { color: k % 2 ? col : undefined }); a += 0.78 / r; }
        a += 1.6 / r;
        continue;
      }
      add(r, v, a, { hop: hops && rng() < 0.22 ? 2.4 : 0 });
      if (pair) add(r + 0.5, v * (r + 0.5) / r, a - 0.02, {});
      a += rng.f(2.6, 7.0) / r;

    }
    r += pair ? 1.12 : 0.62;
  }
  // the racers, and the ones who keep a hand on the barrier
  for (const [lr, v0, v1, g0, g1] of [[20.15, 6.8, 7.6, 6, 16], [20.75, 7.2, 8.0, 8, 20], [21.95, 1.2, 1.8, 6, 16]]) {
    const v = -rng.f(v0, v1);
    let a = rng() * TAU; const end = a + TAU - 1.5 / lr;
    while (a < end) { add(lr, v, a, { child: false }); a += rng.f(g0, g1) / lr; }
  }
  // the middle: some practising turns of their own, two spinning
  for (let i = 0; i < 7; i++) {
    const ra = rng() * TAU, rr = rng.f(1.5, 4.2);
    add(rng.f(0.9, 1.9), rng.sign() * rng.f(1.3, 2.4), rng() * TAU, { ox: rr * Math.cos(ra), oz: rr * Math.sin(ra) });
  }
  add(0.02, 2.6, 0, { ox: -1.1, oz: 0.6, child: false });
  add(0.02, -2.2, 1, { ox: 2.4, oz: -1.9, child: true });
  yield* specials(list, add, rng);


  // what each copy carries
  const n = list.length, M = new Float32Array(n * 16), C3 = new Float32Array(n * 3), LK = new Float32Array(n * 4), W = new Float32Array(n * 4);
  const m4 = new Matrix4();
  list.forEach((s, i) => {
    m4.makeScale(s.scale, s.scale, s.scale).setPosition(s.ox, s.y, s.oz).toArray(M, i * 16);
    C3.set(rgb(s.color), i * 3); LK.set([s.look[0], s.look[1], s.look[2], 0], i * 4); W.set([s.r, s.v, s.ph, s.hop], i * 4);
  });
  const src = [M, C3, LK, W], sizes = [16, 3, 4, 4], meshes = [];
  const fillAttr = (at, idx) => idx.forEach((i, j) => { for (let a = 0; a < 4; a++) { const sz = sizes[a]; for (let e = 0; e < sz; e++) at[a].array[j * sz + e] = src[a][i * sz + e]; } });
  const attrs = (g, mesh, cap) => {
    const at = [mesh.instanceMatrix, new InstancedBufferAttribute(new Float32Array(cap * 3), 3), new InstancedBufferAttribute(new Float32Array(cap * 4), 4), new InstancedBufferAttribute(new Float32Array(cap * 4), 4)];
    mesh.instanceColor = at[1]; g.setAttribute('aLook', at[2]); g.setAttribute('aWalk', at[3]);
    mesh.frustumCulled = false;
    return at;
  };
  // far off (16 m and more): everyone, always
  for (const F of new Set(Object.values(FAR_OF))) {
    const idx = []; list.forEach((s, i) => { if (FAR_OF[s.cast] === F) idx.push(i); });
    if (!idx.length) continue;
    const g = geo[F + 'far'], mesh = new InstancedMesh(g, mat, idx.length);
    fillAttr(attrs(g, mesh, idx.length), idx);
    meshes.push(mesh);
  }
  yield 'rue rink: skaters';
  // near to: pools, filled each picture with whoever is in range just then
  const pools = [];
  for (const c of CASTS) {
    const idx = []; list.forEach((s, i) => { if (s.cast === c) idx.push(i); });
    if (!idx.length) continue;
    for (const lod of [0, 1]) {
      const g = geo[c + lod], mesh = new InstancedMesh(g, mat, idx.length), at = attrs(g, mesh, idx.length);
      for (const a of at) a.setUsage(DynamicDrawUsage);
      mesh.count = 0; mesh.visible = false;
      pools.push({ lod, idx, mesh, at });
      meshes.push(mesh);
    }
  }
  const where = (i, t, out) => {
    const s = list[i], ph = s.ph + t * s.v / Math.max(s.r, 0.5);
    return out.set(s.ox + s.r * Math.cos(ph), s.y, s.oz + s.r * Math.sin(ph));
  };
  const v = new Vector3();
  const fill = (t, cam) => {
    for (const P of pools) {
      let k = 0;
      const lo = P.lod === 0 ? -1 : FOLK_LOD[0] - SLACK, hi = FOLK_LOD[P.lod] + SLACK;
      for (const i of P.idx) {
        where(i, t, v);
        const d = Math.hypot(v.x - cam.x, v.y - cam.y, v.z - cam.z);
        if (d < lo || d > hi) continue;
        for (let a = 0; a < 4; a++) { const sz = sizes[a], to = P.at[a].array; for (let e = 0; e < sz; e++) to[k * sz + e] = src[a][i * sz + e]; }
        k++;
      }
      P.mesh.count = k; P.mesh.visible = k > 0;
      if (k) for (let a = 0; a < 4; a++) { const at = P.at[a]; at.clearUpdateRanges(); at.addUpdateRange(0, k * sizes[a]); at.needsUpdate = true; }
    }
  };
  let tris = 0; for (const m of meshes) if (m.count === undefined || pools.every((P) => P.mesh !== m)) tris += m.geometry.userData.tris * m.count;
  return { meshes, fill, list, where, tris, mat };
}

// ---------------------------------------------------------------- the hall
const P = (r, a, y = 0) => [r * Math.cos(a), y, r * Math.sin(a)];
// a ring's sector of floor (facing up) or ceiling (down)
function flat(g, r0, r1, a0, a1, y, col, emit = 0, down = false) {
  const A = P(r0, a1, y), B = P(r1, a1, y), C = P(r1, a0, y), D = P(r0, a0, y);
  if (r0 < 1e-6) { if (down) g.tri(C, B, A, col, emit); else g.tri(A, B, C, col, emit); return; }
  if (down) g.quad(D, C, B, A, col, emit); else g.quad(A, B, C, D, col, emit);
}
// a band of round wall at radius r, facing the middle (or away from it)
function band(g, r, a0, a1, y0, y1, col, emit = 0, out = false) {
  const A = P(r, a0, y0), B = P(r, a1, y0), C = P(r, a1, y1), D = P(r, a0, y1);
  if (out) g.quad(B, A, D, C, col, emit); else g.quad(A, B, C, D, col, emit);
}
// a flat rectangle from p along u and v: it faces u x v
function rect(g, p, u, v, col, emit = 0) { g.quad(p, [p[0] + u[0], p[1] + u[1], p[2] + u[2]], [p[0] + u[0] + v[0], p[1] + u[1] + v[1], p[2] + u[2] + v[2]], [p[0] + v[0], p[1] + v[1], p[2] + v[2]], col, emit); }

const N_HALL = 120, ST = TAU / N_HALL;
const ZW = -WALL * Math.cos(6 * DEG), XF = WALL * Math.cos(6 * DEG), HW = WALL * Math.sin(6 * DEG);   // the flat walls of the way in and the way out
const gapIn = (i) => i >= 88 && i <= 91, gapOut = (i) => i >= 118 || i <= 1;
const padCol = (a) => { const s = Math.sin(a); return s > 0 ? mixc('#3b3446', '#741c4a', smoothstep(0.1, 0.8, s)) : mixc('#3b3446', '#1c4678', smoothstep(0.1, 0.8, -s)); };

function* hall(deck) {
  const b = deck.bucket(0, 0), g = b.g, f = b.f, gl = b.gl;
  // floors: the rink black and polished, painted with a ring at the middle and the line inside which you may stop
  f.tint(0);
  for (let i = 0; i < N_HALL; i++) {
    const a0 = i * ST, a1 = a0 + ST;
    for (const [r0, r1, col, pol] of [[0, 2.7, '#272230', 1], [2.7, 2.86, '#7a2a64', 0.85], [2.86, 6.4, '#272230', 1], [6.4, 6.47, '#57536a', 0.7], [6.47, 21.4, '#272230', 1], [21.4, RINK, '#2c2634', 0.9]]) flat(f, r0, r1, a0, a1, 0, col, pol);
  }
  f.tint(0.5);
  for (let i = 0; i < N_HALL; i++) { const a0 = i * ST, a1 = a0 + ST; flat(f, RINK, WALL + 0.2, a0, a1, 0, '#2d272b', 0.18); flat(f, GAL, WALL, a0, a1, GFLOOR, '#3d2d27', 0.32); }
  yield 'rue rink: floors';
  // the barrier, padded: red on the heavy side, blue on the light, grey where it is true; a gate opposite the doors
  const N2 = 240, s2 = TAU / N2;
  for (let i = 0; i < N2; i++) {
    const a0 = i * s2, a1 = a0 + s2;
    if (i >= 178 && i <= 181) { if (i === 178 || i === 181) { const q = P(RINK + 0.15, i === 178 ? a0 : a1); g.box(q[0] - 0.09, 0, q[2] - 0.09, q[0] + 0.09, BAR_H + 0.12, q[2] + 0.09, '#cfc6b8'); } continue; }
    band(g, RINK, a0, a1, 0, 0.17, '#d9d1c3', 0.15); band(g, RINK, a0, a1, 0.17, BAR_H - 0.09, padCol(a0 + s2 / 2));
    band(g, RINK - 0.04, a0, a1, BAR_H - 0.09, BAR_H, '#d3cabb'); flat(g, RINK - 0.04, BAR + 0.04, a0, a1, BAR_H, '#c9bfb0');
    band(g, BAR + 0.04, a0, a1, BAR_H - 0.09, BAR_H, '#d3cabb', 0, true); band(g, BAR, a0, a1, 0, BAR_H - 0.09, '#33283a', 0, true);
  }
  yield 'rue rink: barrier';
  // the gallery: its soffit, its edge (where the chasers run), its rail and glass; the walls; the ceiling and the lantern
  for (let i = 0; i < N_HALL; i++) {
    const a0 = i * ST, a1 = a0 + ST;
    flat(g, GAL, WALL, a0, a1, SOFFIT, '#211a25', 0, true);
    band(g, GAL, a0, a1, SOFFIT, 3.54, '#2c2130'); band(g, GAL - 0.02, a0, a1, 3.54, 3.7, '#120e15'); band(g, GAL, a0, a1, 3.7, GFLOOR, '#2c2130');
    flat(g, GAL - 0.02, GAL, a0, a1, 3.7, '#2c2130'); flat(g, GAL - 0.02, GAL, a0, a1, 3.54, '#2c2130', 0, true);
    band(g, GAL + 0.06, a0, a1, GFLOOR + 0.93, GFLOOR + 1.0, '#a88f68'); flat(g, GAL + 0.06, GAL + 0.16, a0, a1, GFLOOR + 1.0, '#bea47a');
    band(g, GAL + 0.16, a0, a1, GFLOOR + 0.93, GFLOOR + 1.0, '#8a7454', 0, true);
    band(gl, GAL + 0.1, a0, a1, GFLOOR, GFLOOR + 0.93, '#9ab0c0');
    if (i % 3 === 0) { const q = P(GAL + 0.11, a0); g.box(q[0] - 0.03, GFLOOR, q[2] - 0.03, q[0] + 0.03, GFLOOR + 0.94, q[2] + 0.03, '#6b5c48', { skip: 'b' }); }
    if (!gapIn(i) && !gapOut(i)) { band(g, WALL, a0, a1, 0, 1.05, '#3e2c35'); band(g, WALL, a0, a1, 1.05, SOFFIT, '#3a2a3e'); }
    band(g, WALL, a0, a1, GFLOOR, CEIL, i % 2 ? '#3a2a3e' : '#3e2d42');
    flat(g, LANTERN, WALL, a0, a1, CEIL, i % 4 === 0 ? '#2e2636' : '#262030', 0, true);
    band(g, LANTERN, a0, a1, CEIL, LTOP, '#2a2848'); flat(g, 0, LANTERN, a0, a1, LTOP, '#1c1a30', 0, true);
    band(g, LANTERN + 0.25, a0, a1, CEIL - 0.3, CEIL, '#2a2238', 0, true); flat(g, LANTERN, LANTERN + 0.25, a0, a1, CEIL - 0.3, '#2a2238', 0, true);
  }
  // beams across the ceiling, out from the lantern
  for (let i = 0; i < 24; i++) g.at(0, 0, 0, -(i / 24) * TAU).box(LANTERN + 0.25, CEIL - 0.42, -0.16, WALL, CEIL, 0.16, '#3a3244', { skip: 't' }).pop();
  // the flat walls either side of the doors in and the door out
  for (const [x0, x1] of [[-HW, CX0], [CX1, HW]]) rect(g, [x0, 0, ZW], [x1 - x0, 0, 0], [0, SOFFIT, 0], '#3a2a3e');
  rect(g, [CX0, CH, ZW], [CX1 - CX0, 0, 0], [0, SOFFIT - CH, 0], '#3a2a3e');
  for (const [z0, z1] of [[-HW, -0.75], [0.75, HW]]) rect(g, [XF, 0, z0], [0, 0, z1 - z0], [0, SOFFIT, 0], '#3a2a3e');
  rect(g, [XF, 2.2, -0.75], [0, 0, 1.5], [0, SOFFIT - 2.2, 0], '#3a2a3e');
  // the way out: a reveal to the platforms' stair, and its frame
  rect(g, [XF, 0, -0.75], [1.4, 0, 0], [0, 2.2, 0], '#3a2e36'); rect(g, [XF + 1.4, 0, 0.75], [-1.4, 0, 0], [0, 2.2, 0], '#3a2e36');
  rect(g, [XF, 2.2, -0.75], [1.4, 0, 0], [0, 0, 1.5], '#2e242c');
  f.tint(1); f.floor(XF - 0.1, -0.75, XF + 1.4, 0.75, 0.002, '#3a3330', { emit: 0.2 });
  g.box(XF - 0.08, 0, -0.87, XF + 0.02, 2.3, -0.75, '#c9b48a').box(XF - 0.08, 0, 0.75, XF + 0.02, 2.3, 0.87, '#c9b48a').box(XF - 0.08, 2.2, -0.87, XF + 0.02, 2.32, 0.87, '#c9b48a');
  yield 'rue rink: walls';
  // flood heads on the ceiling ring, the cable down to the ball
  for (const fl of FLOODS) { const q = P(fl.r, fl.a); g.box(q[0] - 0.22, fl.y - 0.1, q[2] - 0.22, q[0] + 0.22, CEIL, q[2] + 0.22, '#232027', { skip: 't' }); }
  g.box(BALL[0] - 0.012, BALL[1] + BALL_R, BALL[2] - 0.012, BALL[0] + 0.012, LTOP, BALL[2] + 0.012, '#6a6670', { skip: 'tb' });
  g.cyl(BALL[0], LTOP - 0.25, BALL[2], 0.16, 0.16, 0.25, 8, '#3a3540');
  yield 'rue rink: shell';
}

// ---------------------------------------------------------------- the way in: coats, the skate hire, the doors
const COATS = ['#4a4f5a', '#6b5a48', '#2f3540', '#7a3a32', '#3e5a4a', '#8a7a62', '#1f2226', '#5a4a6a', '#9a8f80', '#2e3a4a', '#c9563c', '#e2c14a', '#3a6ea5', '#d7d2c4'];
// a coat on a hook at (x, z) on a wall facing -x (sd -1) or +x (sd 1): body, shoulders, sometimes a scarf or a bag
function coat(g, x, z, sd, rng, col, top = 1.76) {
  const len = rng.f(0.78, 1.08), w = rng.f(0.38, 0.48), d = rng.f(0.12, 0.17);
  const x0 = sd < 0 ? x - d - 0.04 : x + 0.04, x1 = sd < 0 ? x - 0.04 : x + d + 0.04, o = sd < 0 ? -1 : 1;
  // a hem a little wider than the chest, shoulders sloping to the hook, sleeves down the sides, a collar
  g.box(x0, top - len, z - w / 2 - 0.025, x1, top - 0.42, z + w / 2 + 0.025, col, { skip: 't' });
  g.box(x0, top - 0.42, z - w / 2, x1, top - 0.16, z + w / 2, col);
  g.quad([x0, top - 0.16, z - w / 2], [x0, top - 0.16, z + w / 2], [x0, top - 0.04, z + 0.07], [x0, top - 0.04, z - 0.07], shade(col, 1.05));
  g.quad([x1, top - 0.16, z + w / 2], [x1, top - 0.16, z - w / 2], [x1, top - 0.04, z - 0.07], [x1, top - 0.04, z + 0.07], shade(col, 1.05));
  for (const s of [-1, 1]) g.quad([x0, top - 0.16, z + s * w / 2], [x1, top - 0.16, z + s * w / 2], [x1, top - 0.04, z + s * 0.07], [x0, top - 0.04, z + s * 0.07], shade(col, 0.95));
  for (const s of [-1, 1]) g.box(Math.min(x0, x1) - 0.005, top - 0.74, z + s * (w / 2 - 0.02) - 0.045, Math.max(x0, x1) + 0.005 + 0.02 * o, top - 0.18, z + s * (w / 2 - 0.02) + 0.045, shade(col, 0.9));
  g.box((x0 + x1) / 2 - 0.05, top - 0.1, z - 0.085, (x0 + x1) / 2 + 0.05, top + 0.01, z + 0.085, shade(col, 0.78));
  if (rng() < 0.3) g.box(x0 - 0.01, top - 0.55, z - 0.08, x1 + 0.01, top - 0.08, z + 0.03, rng.pick(['#b5553f', '#e7e1d3', '#4f6f8f', '#c7a36a']));
  if (rng() < 0.18) g.box(x0 - 0.03 * sd, top - 0.75, z + w / 2 - 0.12, x1 + 0.06 * sd, top - 0.35, z + w / 2 + 0.12, '#5a4636');
}
// a pair of shoes left for skates, in a cubby on the left wall (toes out to +x): every sort of shoe there is
const SHOE_KINDS = ['low', 'low', 'boot', 'work', 'heel', 'trainer', 'trainer', 'sandal', 'child', 'slipper'];
function shoes(g, x0, y, zm, rng) {
  const kind = rng.pick(SHOE_KINDS);
  const leather = rng.pick(['#4a3428', '#6a4a30', '#8a5a34', '#b8875a', '#2b2725', '#8a2a2a', '#3a4a6a', '#c9a27a']);
  for (const dz of [-0.062, 0.062]) {
    const z0 = zm + dz - 0.045, z1 = zm + dz + 0.045;
    if (kind === 'low') g.box(x0, y, z0, x0 + 0.27, y + 0.08, z1, leather).box(x0, y, z0, x0 + 0.08, y + 0.1, z1, shade(leather, 0.85));
    else if (kind === 'boot') g.box(x0, y, z0, x0 + 0.28, y + 0.09, z1, leather).box(x0, y, z0, x0 + 0.11, y + 0.24, z1, leather);
    else if (kind === 'work') g.box(x0, y, z0 - 0.008, x0 + 0.3, y + 0.035, z1 + 0.008, '#1a1816').box(x0, y + 0.035, z0, x0 + 0.29, y + 0.13, z1, rng.pick(['#9a6a32', '#7a5a2a', '#3a3632']));
    else if (kind === 'heel') g.box(x0, y + 0.06, z0 + 0.01, x0 + 0.08, y + 0.11, z1 - 0.01, leather).box(x0 + 0.02, y, zm + dz - 0.012, x0 + 0.04, y + 0.06, zm + dz + 0.012, '#111').box(x0 + 0.08, y, z0 + 0.008, x0 + 0.24, y + 0.05, z1 - 0.008, rng.pick(['#b01e3a', '#1d1b22', '#d8c49a', '#3a6ea5']));
    else if (kind === 'trainer') g.box(x0, y, z0 - 0.005, x0 + 0.28, y + 0.03, z1 + 0.005, '#efeae0').box(x0, y + 0.03, z0, x0 + 0.27, y + 0.1, z1, rng.pick(['#e8e2d6', '#2f3b45', '#c9563c', '#38c8e8', '#ff5aa8'])).box(x0 + 0.08, y + 0.05, z0 - 0.003, x0 + 0.18, y + 0.07, z1 + 0.003, rng.pick(['#ff4fc0', '#3fe6ff', '#f0c43a']));
    else if (kind === 'sandal') g.box(x0, y, z0, x0 + 0.26, y + 0.025, z1, '#8a6a4a').box(x0 + 0.14, y + 0.025, z0, x0 + 0.17, y + 0.06, z1, '#5a3a28');
    else if (kind === 'child') g.box(x0, y, zm + dz * 0.8 - 0.036, x0 + 0.17, y + 0.08, zm + dz * 0.8 + 0.036, rng.pick(['#f0c43a', '#e04a6a', '#38c8e8', '#9a3fd0']));
    else g.box(x0, y, z0 - 0.01, x0 + 0.27, y + 0.07, z1 + 0.01, rng.pick(['#e9a6c4', '#a6c4e9', '#d9cdb5', '#c4a6e9']));
  }
}
function* corridor(deck, rng) {
  const b = deck.bucket(0, -37), g = b.g, f = b.f, len = ZW - CZ0;
  f.tint(1).floor(CX0, CZ0, CX1, ZW, 0, '#2c2729', { emit: 0.2 });
  // walls: dark plum over a scuffed dado, the hire's counter cut in the left
  const H0 = -37.4, H1 = -33.4;
  for (const [z0, z1] of [[CZ0, H0], [H1, ZW]]) { rect(g, [CX0, 0, z0], [0, 1.0, 0], [0, 0, z1 - z0], '#33242f'); rect(g, [CX0, 1.0, z0], [0, CH - 1.0, 0], [0, 0, z1 - z0], '#4a3346'); }
  rect(g, [CX0, 2.35, H0], [0, CH - 2.35, 0], [0, 0, H1 - H0], '#3d2a3a');
  rect(g, [CX1, 0, CZ0], [0, 0, len], [0, 1.0, 0], '#33242f'); rect(g, [CX1, 1.0, CZ0], [0, 0, len], [0, CH - 1.0, 0], '#4a3346');
  rect(g, [CX0, CH, CZ0], [CX1 - CX0, 0, 0], [0, 0, len], '#221920');
  rect(g, [CX0, 0, CZ0], [CX1 - CX0, 0, 0], [0, CH, 0], '#2a1e28');
  g.box(-0.6, 0, CZ0, 0.6, 2.2, CZ0 + 0.06, '#4a3a44').box(-0.04, 0.95, CZ0 + 0.06, 0.04, 1.1, CZ0 + 0.1, '#b8a27a');
  for (let z = CZ0 + 2.2; z < ZW - 1; z += 3.6) g.box(-0.32, CH - 0.04, z - 0.13, 0.32, CH, z + 0.13, '#fff0d8', { emit: 1.1 });

  yield 'rue rink: corridor';

  // the deposits: a wall of cubbies, a pair of somebody's shoes in nearly every one, each with its ticket
  const R0 = CZ0 + 0.5, R1 = H0 - 0.25, cols = 17, rows = 7, cw = (R1 - R0) / cols, rh = 0.31, D = 0.36, ry = 0.12;
  for (let j = 0; j <= rows; j++) g.box(CX0, ry + j * rh, R0, CX0 + D, ry + j * rh + 0.022, R1, '#6a4e36', { skip: 'b' });
  for (let i = 0; i <= cols; i++) g.box(CX0, ry, R0 + i * cw - 0.011, CX0 + D, ry + rows * rh + 0.022, R0 + i * cw + 0.011, '#5a4230');
  g.box(CX0, 0, R0, CX0 + D, ry, R1, '#3a2a22', { skip: 'b' });
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    if (rng() < 0.07) continue;
    const zm = R0 + (i + 0.5) * cw, y = ry + j * rh + 0.022;
    shoes(g, CX0 + 0.075, y, zm, rng);
    g.box(CX0 + D - 0.004, y + 0.235, zm - 0.022, CX0 + D + 0.002, y + 0.27, zm + 0.022, '#b8ab94');
  }
  deck.sign(['Deposits', 'Ticket for your shoes. Shoes for your skates.'], { at: [CX0 + 0.02, 2.52, (R0 + R1) / 2], n: [1, 0], w: 2.6, h: 0.34, style: 'board', font: 'serif', font2: 'italic', head: true });
  yield 'rue rink: deposits';

  // the hire room behind the counter: pigeonholes of skates for hire, the night's staff
  const RX = -4.6;
  f.floor(RX, H0, CX0, H1, 0, '#3a3230', { emit: 0.15 });
  rect(g, [RX, 0, H1], [0, 0, H0 - H1], [0, 2.5, 0], '#5a4636');
  rect(g, [RX, 0, H0], [CX0 - RX, 0, 0], [0, 2.5, 0], '#4a3a30'); rect(g, [CX0, 0, H1], [RX - CX0, 0, 0], [0, 2.5, 0], '#4a3a30');
  rect(g, [RX, 2.5, H0], [CX0 - RX, 0, 0], [0, 0, H1 - H0], '#3a2e28');
  g.box(RX + 0.6, 2.46, H0 + 1.2, RX + 1.0, 2.5, H1 - 1.2, '#fff0d8', { emit: 2.2 });
  g.box(CX0 - 0.1, 0, H0, CX0 + 0.42, 1.0, H1, '#6a4a34', { skip: 'b' }).box(CX0 - 0.14, 1.0, H0, CX0 + 0.48, 1.06, H1, '#b89a70');
  const hc = 8, hr = 6, hw = (H1 - H0 - 0.2) / hc, hh = 0.34;
  for (let i = 0; i < hc; i++) for (let j = 0; j < hr; j++) {
    const z0 = H0 + 0.1 + i * hw, y0 = 0.3 + j * hh, zm = z0 + hw / 2;
    g.box(RX, y0, z0, RX + 0.42, y0 + 0.025, z0 + hw, '#7a5c40'); if (j === 0) g.box(RX, 0.3 + hr * hh, z0, RX + 0.42, 0.3 + hr * hh + 0.025, z0 + hw, '#7a5c40');
    g.box(RX, y0, z0, RX + 0.42, y0 + hh, z0 + 0.02, '#6a4e36');
    if (rng() < 0.4) continue;
    for (const dz of [-0.07, 0.07]) g.box(RX + 0.05, y0 + 0.06, zm + dz - 0.045, RX + 0.33, y0 + 0.2, zm + dz + 0.045, '#b8875a').box(RX + 0.07, y0 + 0.025, zm + dz - 0.035, RX + 0.31, y0 + 0.06, zm + dz + 0.035, '#ffa040', { emit: 0.8 });
  }
  // on the counter: a pair just handed over, a pair of shoes going the other way
  for (const dz of [-0.07, 0.07]) g.box(CX0 + 0.06, 1.06, -35.0 + dz - 0.045, CX0 + 0.34, 1.2, -35.0 + dz + 0.045, '#b8875a').box(CX0 + 0.08, 1.06, -35.0 + dz - 0.035, CX0 + 0.32, 1.09, -35.0 + dz + 0.035, '#ffa040', { emit: 0.8 });
  shoes(g, CX0 + 0.05, 1.06, -34.2, rng);
  deck.sign(['Skate hire', '0.40 the night. We keep your shoes.'], { at: [CX0 + 0.02, 2.62, (H0 + H1) / 2], n: [1, 0], w: 2.8, h: 0.42, style: 'board', font: 'serif', font2: 'italic', head: true });
  deck.sign(['Skates 0.40', 'Socks 0.05', 'Wheels oiled, free'], { at: [CX0 + 0.44, 0.62, (H0 + H1) / 2 + 0.9], n: [1, 0], w: 0.62, h: 0.5, style: 'chalk', font: 'hand', font2: 'hand', head: true });
  deck.sign(['Shoes back at the first train.', 'We do not open early for shoes.'], { at: [CX0 + 0.02, 1.62, H1 + 0.55], n: [1, 0], w: 0.9, h: 0.36, style: 'paper', font: 'hand' });
  deck.people([{ p: [CX0 - 0.7, 0, -35.6], yaw: Math.PI / 2, color: '#3a6ea5' }, { p: [CX0 - 1.9, 0, -34.2], yaw: Math.PI * 0.7, color: '#d7d2c4' },
    { p: [CX0 + 0.85, 0, -36.1], yaw: -Math.PI / 2, color: '#a34b86' }, { p: [CX0 + 1.1, 0, -34.7], yaw: -Math.PI * 0.62, color: '#e2c14a' }]);
  deck.glow([{ p: [RX + 0.8, 2.4, (H0 + H1) / 2], color: '#ffdcae', power: 1.1, size: 1.3 }]);
  yield 'rue rink: hire';

  // the coats down the right, over a bench where people lace up
  for (let z = -43.5; z < -36.4; z += rng.f(0.26, 0.36)) coat(g, CX1, z, -1, rng, rng() < 0.8 ? rng.pick(COATS.slice(0, 10)) : rng.pick(COATS));
  g.box(CX1 - 0.06, 1.72, -43.8, CX1, 1.78, -36.2, '#8a7454');
  for (const z of [-42.6, -40.2, -37.8]) deck.put('benchLong', { p: [CX1 - 0.48, 0, z + 1.2], yaw: Math.PI / 2, color: '#6a5444' });
  deck.people([{ p: [CX1 - 0.48, 0.45, -41.6], sit: true, yaw: -Math.PI / 2, color: '#6f9a3e' }, { p: [CX1 - 0.48, 0.45, -40.3], sit: true, yaw: -Math.PI / 2, color: '#2f3b45' },
    { p: [CX1 - 0.48, 0.45, -37.4], sit: true, yaw: -Math.PI / 2, color: '#c9563c' }]);
  for (const z of [-41.0, -37.9]) for (const dz of [-0.08, 0.08]) g.box(CX1 - 1.0, 0, z + dz - 0.045, CX1 - 0.72, 0.09, z + dz + 0.045, '#2b2725');
  yield 'rue rink: coats';

  // notices: the house rules and the club on the right; either side of the doors, the two petitions, facing the way in
  deck.sign(['House rules', 'Anticlockwise only.', 'Jumps on the light side.', 'If you must fall, fall light.', 'Last skate at the first train.'], { at: [CX1 - 0.02, 1.62, -34.6], n: [-1, 0], w: 1.1, h: 0.95, style: 'board', font: 'serif', font2: 'serif', head: true });
  deck.sign(['Stillwater Roller Club', 'Waltz night, after four'], { at: [CX1 - 0.02, 1.7, -32.6], n: [-1, 0], w: 1.0, h: 0.5, style: 'card', font: 'italic', font2: 'cond', head: true });
  deck.sign(['Petition', 'That the Roundhouse stay open', 'till the second train.', '412 names'], { at: [-1.68, 1.55, ZW - 0.09], n: [0, -1], w: 0.74, h: 0.82, style: 'paper', font: 'cond', font2: 'hand', head: true });
  deck.sign(['Petition', 'That it close at the first,', 'as it always has.', '380 names'], { at: [1.68, 1.55, ZW - 0.09], n: [0, -1], w: 0.74, h: 0.82, style: 'paper', font: 'cond', font2: 'hand', head: true });
  deck.sign('Some of us have work.', { at: [1.68, 1.02, ZW - 0.09], n: [0, -1], w: 0.76, h: 0.14, style: 'chalk', ground: '#3a2836', ink: '#e9e6da' });
  deck.sign('Some of us have nowhere else.', { at: [-1.68, 1.02, ZW - 0.09], n: [0, -1], w: 0.76, h: 0.14, style: 'chalk', ground: '#3a2836', ink: '#e9e6da' });
  // the door frame: jambs either side of the leaves and a lintel, faced both ways
  for (const [x0, x1, y0, y1] of [[CX0, -1.2, 0, CH], [1.2, CX1, 0, CH], [-1.2, 1.2, 2.4, CH]]) { rect(g, [x1, y0, ZW - 0.08], [x0 - x1, 0, 0], [0, y1 - y0, 0], '#3a2836'); rect(g, [x0, y0, ZW], [x1 - x0, 0, 0], [0, y1 - y0, 0], '#3a2a3e'); }
  g.box(-1.26, 0, ZW - 0.1, -1.2, 2.42, ZW + 0.02, '#c9b48a').box(1.2, 0, ZW - 0.1, 1.26, 2.42, ZW + 0.02, '#c9b48a').box(-1.26, 2.4, ZW - 0.1, 1.26, 2.46, ZW + 0.02, '#c9b48a');
  deck.sign('THE ROUNDHOUSE', { at: [0, 2.66, ZW - 0.11], n: [0, -1], w: 2.6, h: 0.34, style: 'glow', font: 'cond', ink: '#ff9ad6', glow: 2.2, track: 0.2 });
  yield 'rue rink: notices';
}

// the doors: two leaves hinged at the frame, swinging out into the hall. Returns open(k), k 0..1
function doors(deck) {
  const leaves = [];
  for (const sd of [-1, 1]) {
    const g = new Geo({ maxSeg: 8 }), hx = sd * 1.2, x0 = Math.min(hx, 0), x1 = Math.max(hx, 0);
    g.box(x0 + 0.01, 0.02, ZW - 0.07, x1 - 0.01, 2.36, ZW - 0.01, '#4a2a44');
    for (const [z, nz] of [[ZW - 0.072, -1], [ZW - 0.008, 1]]) {
      const cx = hx * 0.5, q = (x, y) => [cx + x, 1.62 + y, z];
      for (let k = 0; k < 10; k++) {
        const a0 = (k / 10) * TAU, a1 = ((k + 1) / 10) * TAU, r = 0.17;
        if (nz > 0) g.tri(q(0, 0), q(r * Math.cos(a0), r * Math.sin(a0)), q(r * Math.cos(a1), r * Math.sin(a1)), '#d06ab8', 2.2);
        else g.tri(q(0, 0), q(r * Math.cos(a1), r * Math.sin(a1)), q(r * Math.cos(a0), r * Math.sin(a0)), '#d06ab8', 2.2);
      }
      g.box(cx - 0.36, 0.98, z - 0.006 * nz, cx + 0.36, 1.04, z + 0.012 * nz, '#c9b48a');
    }
    const m = g.mesh(deck.lit, deck.frame);
    m.matrixAutoUpdate = false; m.frustumCulled = false;
    const B = deck.frame.stand(hx, ZW), Bi = B.clone().invert();
    leaves.push({ m, B, Bi, sd });
    deck.group.add(m);
  }
  const R = new Matrix4();
  return (k) => { for (const L of leaves) L.m.matrix.copy(L.B).multiply(R.makeRotationY(L.sd * k * 1.75)).multiply(L.Bi); };
}

// ---------------------------------------------------------------- round the floor
const at = (r, deg, y = 0) => P(r, deg * DEG, y);
const faceIn = (deg) => Math.atan2(-Math.cos(deg * DEG), -Math.sin(deg * DEG));      // someone looking at the middle
const rimYaw = (deg) => Math.PI / 2 - deg * DEG;                                     // a furnishing's front to the middle; a person facing out
const nIn = (deg) => [-Math.cos(deg * DEG), -Math.sin(deg * DEG)];
const busy = (r, deg) => (r > 26 && Math.abs(deg - 90) < 9) || (r > 25 && Math.abs(Math.abs(deg) - 180) < 14) || (r > 24 && Math.abs(deg) < 9) || (r > 24 && Math.abs(deg + 90) < 7);

function* concourse(deck, rng) {
  const g = deck.bucket(0, 0).g, gl = deck.bucket(0, 0).gl;
  // the barrier lettered, a letter to a pad, facing the floor
  const word = (w, deg, ink, ground) => { const pitch = 0.66 / RINK / DEG; [...w].forEach((ch, i) => { const d = deg + (i - (w.length - 1) / 2) * pitch; deck.sign(ch, { at: at(RINK - 0.015, d, 0.58), n: nIn(d), w: 0.58, h: 0.8, style: 'glow', font: 'cond', ink, ground, glow: 1.8, track: 0 }); }); };
  for (const d of [27, 54, 81, 108, 135, 160]) word('HEAVY', d, '#ffa6dc', '#5c1a3c');
  for (const d of [-27, -54, -120, -147]) word('LIGHT', d, '#a6ecff', '#1a3c66');

  for (const d of [0, 180]) word('TRUE', d, '#f3ead8', '#3b3446');
  yield 'rue rink: lettering';

  // the broth counter, at the far end from the way out
  g.at(...at(28.4, 180), rimYaw(180));
  g.box(-3, 0, 0, 3, 1.0, 0.55, '#5e3326', { skip: 'b' }).box(-3.05, 1.0, -0.06, 3.05, 1.05, 0.6, '#cfc2a8');
  g.box(-3, 0, 1.15, 3, 0.95, 1.55, '#4a3a30', { skip: 'b' }).box(-3, 0.95, 1.15, 3, 1.0, 1.55, '#b8ab94');
  g.box(-3, 1.0, 1.5, 3, 2.7, 1.55, '#e3d9c4', { emit: 0.35, skip: 's' });
  for (let i = 0; i < 4; i++) g.cyl(-2.2 + i * 1.45, 1.0, 1.35, 0.24, 0.26, 0.34, 10, '#9a9b96', { top: '#6a5a40' });
  g.pop();
  deck.sign(['Broth', 'Thin and very hot, 0.20', 'With a rice ball, 0.30', 'Tea, 0.10'], { at: at(29.6, 180, 2.1), n: nIn(180), w: 1.5, h: 0.8, style: 'chalk', head: true });
  deck.sign('BROTH', { at: at(28.3, 180, 2.85), n: nIn(180), w: 1.3, h: 0.34, style: 'glow', font: 'cond', ink: '#ffd9a0', glow: 2, both: true, track: 0.2 });
  for (let i = 0; i < 6; i++) {
    const d = 180 - 5.5 + i * 2.2, p = at(27.75, d);
    deck.put('stool', { p, yaw: 0, color: '#7a3a32' });
    if (i !== 2) deck.people([{ p: at(27.75, d, 0.47), sit: true, yaw: rimYaw(d), color: rng.pick(['#d98c2b', '#d98c2b', '#2f3b45', '#4f6f8f']) }]);
  }
  for (const d of [176, 182.5]) deck.people([{ p: at(29.2, d), yaw: faceIn(d), color: '#e7e1d3' }]);
  // the queue for broth, along from the counter's end
  deck.people([0, 1, 2, 3, 4, 5, 6].map((i) => { const d = 186.6 + i * 1.6, a = d * DEG; return { p: at(27.0 - (i % 2) * 0.15, d), yaw: Math.atan2(Math.sin(a), -Math.cos(a)) + rng.f(-0.3, 0.3), color: rng.pick(WEAR), child: i === 4 }; }));
  for (const d of [178, 183]) deck.put('bowl', { p: at(28.62, d, 1.05), color: '#e3ddd0' });
  for (const d of [177, 181]) deck.put('pendant', { p: at(28.1, d, SOFFIT), color: '#ffd9a8' });
  deck.zone({ min: [-30, 0, -3.6], max: [-26.6, 3.2, 3.6], color: '#ffc890', power: 1.4, soft: 1.2 });
  for (const [d, n] of [[162, 3], [169, 2], [201, 2]]) { const p = at(26.0, d); deck.put('tableRound', { p, color: '#6a5a48' }); deck.knot(p[0], 0, p[2], n, rng); }
  yield 'rue rink: broth';

  // the organ booth on the heavy side, raised, with its own pink light; ALL SKATE hung in front of it
  g.at(...at(26.7, 90), rimYaw(90));
  g.box(-2.1, 0, 0, 2.1, 0.45, 2.9, '#3a2a30', { skip: 'b' });
  g.box(-2.1, 0.45, 2.75, 2.1, 3.25, 2.9, '#4a2a40').box(-2.1, 0.45, 0, -1.96, 3.25, 2.9, '#4a2a40').box(1.96, 0.45, 0, 2.1, 3.25, 2.9, '#4a2a40').box(-2.1, 3.1, 0, 2.1, 3.25, 2.9, '#3a2232');
  g.box(-1.96, 0.45, 0, 1.96, 1.3, 0.08, '#5a3048').box(-1.96, 1.22, -0.02, 1.96, 1.27, 0.0, '#ff9ad6', { emit: 2.5 });
  g.box(-0.95, 0.45, 1.95, 0.95, 1.3, 2.6, '#5a3a2a').box(-0.9, 1.3, 1.9, 0.9, 1.34, 2.25, '#e8e2d6', { emit: 0.6 }).box(-0.95, 1.34, 2.3, 0.95, 2.4, 2.6, '#6a4630');
  for (let i = 0; i < 9; i++) g.cyl(-0.8 + i * 0.2, 2.4, 2.45, 0.045, 0.045, 0.3 + 0.35 * Math.sin(i * 0.55 + 0.3), 6, '#d9c49a', { smooth: false });
  for (const x of [-1.55, 1.55]) g.box(x - 0.3, 0.45, 1.9, x + 0.3, 1.9, 2.6, '#2a2228').cyl(x, 1.1, 1.89, 0.2, 0.2, 0.02, 10, '#1a161a');
  g.pop();
  g.at(...at(26.7, 90), rimYaw(90)); gl.at(...at(26.7, 90), rimYaw(90));
  gl.quad([1.96, 1.3, 0.02], [-1.96, 1.3, 0.02], [-1.96, 3.1, 0.02], [1.96, 3.1, 0.02], '#d9b8d0');
  gl.pop(); g.pop();
  deck.put('stool', { p: at(28.6, 90, 0.45), color: '#5a3048' });
  deck.people([{ p: at(28.6, 90, 0.92), sit: true, yaw: rimYaw(90), color: '#e8e2d6' }]);
  deck.zone({ min: [-2.3, 0.4, 26.6], max: [2.3, 3.2, 29.6], color: '#ff9ad0', power: 1.1, soft: 0.8 });
  deck.sign(['Requests', 'Waltzes after four', 'No marches'], { at: at(26.66, 84.6, 1.05), n: nIn(84.6), w: 0.7, h: 0.5, style: 'chalk', head: true });
  deck.sign('ALL SKATE', { at: at(25.35, 90, 2.92), n: nIn(90), w: 2.0, h: 0.42, style: 'glow', font: 'cond', ink: '#7ff0ff', glow: 2.6, both: 0.04, track: 0.18 });
  g.box(-0.6, 3.14, 25.33, -0.58, SOFFIT, 25.37, '#5a5660').box(0.58, 3.14, 25.33, 0.6, SOFFIT, 25.37, '#5a5660');
  yield 'rue rink: organ';

  // the way out: TO THE PLATFORMS, the board for the first train, and the Count, small, a coat on its corner
  deck.sign('To the platforms', { at: [XF - 0.03, 2.55, 0], n: [-1, 0], w: 1.7, h: 0.24, style: 'plate', font: 'cond', track: 0.14 });
  deck.sign(['FIRST TRAIN', '05:00'], { at: [XF - 0.03, 1.86, -1.9], n: [-1, 0], w: 1.05, h: 0.62, style: 'glow', font: 'cond', font2: 'cond', ink: '#ffd28a', glow: 2.4, head: true });
  deck.sign(['The Count', '217,004,805', 'Shares 200,000,000'], { at: [XF - 0.03, 1.56, 1.85], n: [-1, 0], w: 0.78, h: 0.48, style: 'plate', font: 'cond', font2: 'cond', head: true, ground: '#d9cdb5', ink: '#24221f' });
  deck.sign('Yes, we know.', { at: [XF - 0.03, 1.12, 1.85], n: [-1, 0], w: 0.62, h: 0.13, style: 'chalk', ground: '#3a2a3e', ink: '#e9e6da' });
  g.box(XF - 0.07, 1.86, 2.22, XF - 0.02, 1.9, 2.26, '#8a7454');
  coat(g, XF - 0.02, 2.26, -1, makeRng('the coat'), '#7a6a52', 1.9);
  deck.put('benchLong', { p: [XF - 0.5, 0, -2.75], yaw: Math.PI / 2, color: '#5a4436' });
  deck.people([{ p: [XF - 0.5, 0.45, -2.25], sit: true, yaw: -Math.PI / 2, color: '#3e5a4a' }, { p: [XF - 0.5, 0.45, -3.35], sit: true, yaw: -Math.PI / 2 + 0.3, color: '#ece6da' }]);
  for (const dz of [-0.08, 0.08]) g.box(XF - 1.05, 0, -2.6 + dz - 0.045, XF - 0.78, 0.17, -2.6 + dz + 0.045, '#e8e2d6').box(XF - 1.03, 0, -2.6 + dz - 0.035, XF - 0.8, 0.04, -2.6 + dz + 0.035, '#ff4fc0', { emit: 0.8 });
  deck.zone({ min: [27.2, 0, -4], max: [30.2, 3.2, 4], color: '#ffd2a0', power: 0.55, soft: 1.2 });
  deck.sign(['Lost property', 'One left skate.', 'One right shoe.', 'Ask at the hire.'], { at: at(29.93, -11.5, 1.6), n: nIn(-11.5), w: 0.62, h: 0.62, style: 'paper', font: 'cond', font2: 'hand', head: true });
  deck.sign(['Waltz night', 'every night after four'], { at: at(29.93, 11.5, 1.75), n: nIn(11.5), w: 0.9, h: 0.6, style: 'card', font: 'italic', font2: 'cond', head: true, ground: '#7a1d4c', ink: '#f3ead8' });
  deck.put('benchLong', { p: [XF - 0.5, 0, 2.95], yaw: Math.PI / 2, color: '#5a4436' });
  deck.people([{ p: [XF - 0.5, 0.45, 3.3], sit: true, yaw: -Math.PI / 2 - 0.2, color: '#c9563c' }, { p: [XF - 0.95, 0, -1.4], yaw: Math.PI / 2 + 0.25, color: '#2f3b45' },
    { p: [XF - 2.3, 0, 3.0], yaw: -2.2, color: '#e2c14a', child: true }, { p: [XF - 2.0, 0, 3.6], yaw: -1.9, color: '#4f6f8f' }]);

  yield 'rue rink: the way out';

  // the falls, chalked up by the gate
  const fe = at(24.2, -79);
  g.at(fe[0], 0, fe[2], Math.atan2(0.6, 0.8)).box(-0.42, 0.55, -0.03, 0.42, 1.45, 0.0, '#2c3330').box(-0.4, 0, 0.0, -0.36, 1.5, 0.04, '#6a4e36').box(0.36, 0, 0.0, 0.4, 1.5, 0.04, '#6a4e36').pop();
  deck.sign(['Falls tonight', 'Heavy side 12', 'Light side 29', 'Nobody hurt'], { at: [fe[0] - 0.6 * 0.04, 1.0, fe[2] - 0.8 * 0.04], n: [-0.6, -0.8], w: 0.8, h: 0.86, style: 'chalk', head: true });
  // club banners from the gallery rail
  for (const [d, lines, col] of [[60, ['Fallowgate', 'Flyers'], '#7a1d4c'], [120, ['Stillwater', 'Roller Club'], '#1c4678'], [-150, ['Kitchen Row', 'Night Crew'], '#a3742a'], [-30, ['Registry Walk', 'Wheelers'], '#3e5a4a']]) {
    deck.put('banner', { p: at(GAL + 0.0, d, GFLOOR + 1.0), yaw: rimYaw(d), color: col });
    deck.sign(lines, { at: at(GAL - 0.03, d, GFLOOR + 0.2), n: nIn(d), w: 0.82, h: 0.62, style: 'card', font: 'serif', font2: 'serif', ground: col, ink: '#f3ead8', head: false });
  }
  yield 'rue rink: banners';

  // people: along the barrier, about the concourse, on the gallery; two down on the light side and a hand to help
  const spots = [];
  for (let i = 0; i < 90; i++) {
    const d = rng.f(-180, 180), r = rng.f(23.1, 23.55), p = at(r, d);
    if (Math.abs(d + 90) < 5 || !deck.clear(p[0], 1.3, p[2], 1.5)) continue;
    spots.push({ p, yaw: faceIn(d) + rng.f(-0.6, 0.6), color: rng.pick(WEAR), child: rng() < 0.03 });
  }
  for (let i = 0; i < 12; i++) { const d = rng.f(-180, 180), r = rng.f(24.6, 27.2), p = at(r, d); if (!busy(r, d) && deck.clear(p[0], 1.3, p[2], 2.2)) deck.knot(p[0], 0, p[2], rng.i(2, 4), rng); }
  const gallery = [];
  for (let i = 0; i < 110; i++) {
    const d = rng.f(-180, 180), r = rng.f(26.0, 26.35), p = at(r, d, GFLOOR);
    if (deck.clear(p[0], GFLOOR + 1.3, p[2], 1.2)) gallery.push({ p, yaw: faceIn(d) + rng.f(-0.4, 0.4), color: rng.pick(WEAR), child: rng() < 0.04 });


  }
  for (let d = -172; d < 180; d += rng.f(14, 26)) {
    deck.put('benchLong', { p: at(28.6, d, GFLOOR), yaw: -d * DEG - Math.PI / 2, color: '#5a4436' });
    for (const k of [-0.7, 0.5]) if (rng() < 0.7) gallery.push({ p: at(28.6, d + k * 1.0 / 28.6 / DEG * 1.2, GFLOOR + 0.45), sit: true, yaw: faceIn(d), color: rng.pick(WEAR) });
  }
  // asleep on a bench in their skates; a robot sweeping; the fallen
  deck.put('benchLong', { p: at(29.3, -150), yaw: 150 * DEG - Math.PI / 2, color: '#5a4436' });
  spots.push({ p: at(29.3, -149.4, 0.45), sit: true, yaw: faceIn(-150) + 0.4, color: '#5b4b9a' });
  // asleep, skates still on: the skates where the sleeper's feet are
  for (const dd of [-0.25, 0.25]) { const q = at(28.85, -149.4 + dd); g.box(q[0] - 0.13, 0.04, q[2] - 0.05, q[0] + 0.13, 0.16, q[2] + 0.05, '#e8e2d6').box(q[0] - 0.11, 0, q[2] - 0.035, q[0] + 0.11, 0.04, q[2] + 0.035, '#ff4fc0', { emit: 0.8 }); }

  deck.put('robot', { p: at(24.6, -22), yaw: 1.1, color: '#d9d4c8' });
  spots.push({ p: at(21.4, -70), sit: true, yaw: faceIn(-70) - 1.2, color: '#f0c43a' });
  spots.push({ p: at(21.5, -68.7), yaw: faceIn(-68.7) + 2.0, color: '#3a6ea5' });
  spots.push({ p: at(21.35, -118), sit: true, yaw: faceIn(-118) + 1.4, color: '#ece6da' });
  deck.people(spots);
  yield 'rue rink: people';
  return gallery;
}

// ---------------------------------------------------------------- lamps, the ball, the beams
function lamps(deck) {
  const g = deck.bucket(0, 0).g, pts = [];
  for (let i = 0; i < 40; i++) { const a = ((i + 0.5) / 40) * TAU, q = P(27.7, a, SOFFIT); g.cyl(q[0], SOFFIT - 0.05, q[2], 0.13, 0.13, 0.05, 8, '#ffe6c4', { emit: 1.4, base: true }); pts.push({ p: P(27.7, a, SOFFIT - 0.1), color: WARM, power: 0.5, size: 0.32 }); }
  for (let i = 0; i < 36; i++) { const a = ((i + 0.5) / 36) * TAU, q = P(29.86, a, 7.2); g.box(q[0] - 0.12, 7.05, q[2] - 0.12, q[0] + 0.12, 7.35, q[2] + 0.12, '#ffdcae', { emit: 1.3 }); pts.push
({ p: P(29.7, a, 7.2), color: WARM, power: 0.42, size: 0.4 }); }
  for (let i = 0; i < 48; i++) { const a = ((i + 0.5) / 48) * TAU, q = P(LANTERN + 0.12, a, CEIL - 0.36); g.box(q[0] - 0.05, CEIL - 0.41, q[2] - 0.05, q[0] + 0.05, CEIL - 0.3, q[2] + 0.05, '#ffe6c4', { emit: 4 }); pts.push({ p: q, color: '#ffe0b0', power: 1.3, size: 0.32, twinkle: 0.12 }); }
  for (const f of FLOODS) pts.push({ p: P(f.r, f.a, f.y - 0.14), color: f.color, power: 1.1, size: 0.36 });
  for (let z = CZ0 + 2.2; z < ZW - 1; z += 3.6) pts.push({ p: [0, CH - 0.1, z], color: '#fff0d8', power: 0.4, size: 0.45 });
  deck.glow(pts);
  // the chasers along the gallery's edge: three sets, lit in turn
  const sets = [[], [], []];
  for (let i = 0; i < 120; i++) { const a = ((i + 0.5) / 120) * TAU; sets[i % 3].push({ p: P(GAL - 0.07, a, 3.62), color: i % 2 ? CYAN : MAG, power: 1.6, size: 0.22 }); g.box(...P(GAL - 0.06, a, 3.58).map((v, k) => v - (k === 1 ? 0 : 0.035)), ...P(GAL - 0.06, a, 3.66).map((v, k) => v + (k === 1 ? 0 : 0.035)), i % 2 ? CYAN : MAG, { emit: 1.2 }); }
  return sets.map((s) => { const m = glowPoints(s, { bend: deck.frame, minPx: 1.4, maxPx: 90, soft: 1.8 }); deck.group.add(m); return m; });
}
// the ball: rows of little mirrors, each catching more or less of the spots; it turns about its cable
function ball(deck, rng) {
  const g = new Geo({ maxSeg: 8 }), rows = 14, cols = 28, p = (la, lo) => [BALL[0] + BALL_R * Math.cos(la) * Math.cos(lo), BALL[1] + BALL_R * Math.sin(la), BALL[2] + BALL_R * Math.cos(la) * Math.sin(lo)];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const l0 = -Math.PI / 2 + (i / rows) * Math.PI, l1 = l0 + Math.PI / rows, o0 = (j / cols) * TAU, o1 = o0 + TAU / cols, v = rng.f(0.5, 0.95), e = rng() < 0.08 ? rng.f(1.6, 3.4) : rng.f(0.1, 0.75);

    g.quad(p(l0, o0), p(l1, o0), p(l1, o1), p(l0, o1), [v, v, v * 1.04], e);
  }
  const m = g.mesh(deck.lit, deck.frame);
  m.matrixAutoUpdate = false; m.frustumCulled = false;
  deck.group.add(m);
  const B = deck.frame.stand(BALL[0], BALL[2]), Bi = B.clone().invert(), R = new Matrix4();
  return (T) => m.matrix.copy(B).multiply(R.makeRotationY(T * BALL_W)).multiply(Bi);
}
// the floods' beams in the haze: cones from each head to where it is aimed
const BEAM_VERT = /* glsl */`
varying vec3 vW; varying vec3 vN; varying float vL;
void main() { vL = -position.z; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const BEAM_FRAG = /* glsl */`
${CLIP_PARS}
uniform vec3 uCol;
varying vec3 vW; varying vec3 vN; varying float vL;
void main() {
  ${CLIP_FRAG}
  float e = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
  gl_FragColor = vec4(uCol * (e * e * (1.0 - vL) * smoothstep(0.0, 0.06, vL) * 0.07), 1.0);
}`;
function beams(deck) {
  const n = 18, tn = Math.tan(0.135), pos = [], nor = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU;
    const c0 = [tn * Math.cos(a0), tn * Math.sin(a0), -1], c1 = [tn * Math.cos(a1), tn * Math.sin(a1), -1];
    pos.push(0, 0, 0, ...c0, ...c1);
    for (const a of [(a0 + a1) / 2, a0, a1]) nor.push(Math.cos(a), Math.sin(a), tn);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  const frame = deck.frame, list = FLOODS.map((f) => {
    const m = new Mesh(geo, new ShaderMaterial({ uniforms: { uClip: G.uClip, uCol: { value: new Vector3(...rgb(f.color)) } }, vertexShader: BEAM_VERT, fragmentShader: BEAM_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }));
    m.matrixAutoUpdate = false; m.frustumCulled = false; m.renderOrder = 9;
    deck.group.add(m);
    return { f, m, S: frame.point(f.r * Math.cos(f.a), f.y, f.r * Math.sin(f.a)), up: frame.dir(f.r * Math.cos(f.a), 0, 1, 0) };
  });
  const T = new Vector3(), aim = new Vector3(), sc = new Vector3();
  return (t) => list.forEach((b, i) => {
    floodAim(b.f, i, t, aim); frame.point(aim.x, 0, aim.z, T);
    const len = T.distanceTo(b.S);
    b.m.matrix.lookAt(b.S, T, b.up).scale(sc.set(len, len, len)).setPosition(b.S);
  });
}

// ---------------------------------------------------------------- the flight
// a key on the lap: shoulder height, looking eight metres ahead along the way round
const lapKey = (t) => ({ t, p: at(LAP.r, lapDeg(t), 1.5), look: at(LAP.r - 0.55, lapDeg(t) - 25, 1.3) });
const KEYS = [
  // six seconds of corridor: the deposit shoes, the coats, the doors already ajar and the flecks coming through
  { t: 0, p: [0.15, 1.6, -42.7], look: [-0.45, 1.42, -30] },
  { t: 2.8, p: [0.22, 1.62, -37.4], look: [-0.15, 1.5, -26] },
  { t: 5.4, p: [0.05, 1.68, -31.4], look: [-0.7, 1.6, -18] },
  { t: 7.4, p: [0.12, 1.62, -25.4], look: [-3.6, 1.5, -16.5] },
  { t: 9.0, p: at(20.6, -91.5, 1.54), look: at(18.6, -114, 1.3) },

  // the lap, among them, at their speed
  ...Array.from({ length: 15 }, (_, i) => lapKey(LAP.t0 + (i * (LAP.t1 - LAP.t0)) / 14)),
  // up out of it to the front of the gallery, then along it looking across the floor, and down to the way out
  { t: 34.0, p: at(21.3, -100, 3.0), look: at(14, -128, 1.1) },
  { t: 36.6, p: at(23.6, -97, 4.55), look: at(10, -62, 0.8) },

  { t: 39.4, p: at(23.8, -84, 4.8), look: at(8, -42, 0.7) },
  { t: 42.6, p: at(23.8, -66, 4.8), look: at(8, -22, 0.7) },
  { t: 45.8, p: at(23.8, -46, 4.7), look: at(10, -2, 0.8) },
  { t: 49.0, p: at(23.8, -26, 4.4), look: at(17, 12, 1.0) },
  { t: 52.0, p: [24.3, 2.5, -4.2], look: [31, 1.3, 1.2] },
  { t: 54.6, p: [27.4, 1.32, -0.3], look: [33, 1.1, 0] },
  { t: 56.2, p: [XF + DOOR_IN, 1.1, 0], look: [36, 1.1, 0] },
  { t: 57.0, p: [XF + DOOR_IN + 1.3, 1.1, 0], look: [37.5, 1.1, 0] },

];


export const rueRink = {
  id: 'rue-rink',
  title: 'Rue skates', drum: 'Rue', row: 'Herb Row', kind: 'a counted drum', light: 0.0,
  line: 'Rue skates. The Roundhouse stays open till the first train, three hundred going round under a mirror ball, heavy up one side and light down the other. I fell on the light side, which is the side to fall on.',
  tone: '#b8579e', source: 'people.md (Counted drums), eating-out.md (Rue), drum-transport.md (Station rings)',
  sound: { root: 50, scale: 'mixo', pad: 0.35, air: 0.2, hum: 0.3, crowd: 1.0, bells: 0.3, bright: 0.6 },
  *build(ctx) {
    const frame = makeFrame(212 * DEG, DRUM.L * 5 / 18, RD);          // the Quaysides over Station Ring Three, deck 17
    const rng = makeRng('rue-rink');
    const path = makePath(KEYS, { frame, entryRadius: 1.1, exitRadius: 1.4 });
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'rue-rink', palette: RUE, clock: 'flight', detail: 40,
      light: { level: 0.9, lamp: '#ffd9a8', ambUp: '#2c2436', ambDown: '#1b1621', ambPower: 0.55, haze: '#140d18', hazeDensity: 0.011 },
      floor: { slab: [0.5, 0.5], wear: 0.3, shine: 1, rough: 0.03 },
    });
    const doorGap = { value: 0 };
    lightTheHall(deck, doorGap);
    deck.lattice({ origin: [0, CH - 0.05, CZ0 + 2.2], spacing: [1, 3.6], count: [1, 4], color: '#ffe2bc', power: 1.0, reach: 3.6 });
    deck.lattice({ origin: [-3.8, 2.45, -35.4], spacing: [1, 1], count: [1, 1], color: '#ffdcae', power: 1.8, reach: 2.4 });
    deck.lattice({ origin: [-1.2, 2.6, -42.4], spacing: [1, 2.3], count: [1, 3], color: '#ffe2bc', power: 1.1, reach: 2.6 });
    yield 'rue rink: path';
    yield* hall(deck);
    yield* corridor(deck, rng);
    const openDoors = doors(deck);
    const gallery = yield* concourse(deck, rng);
    const floor = yield* skaters(deck, rng.fork('skaters'));
    for (const m of floor.meshes) deck.group.add(m);
    const chase = lamps(deck), turnBall = ball(deck, rng.fork('ball')), aimBeams = beams(deck);
    yield 'rue rink: lights';
    // the kit makes each kind of figure the first time one is asked for: ask for them one at a time, so that no step is long
    for (let i = 0; i < 28; i++) { crowd([{ p: [0, i % 7 === 6 ? 0.05 : i % 7 === 3 ? 0.45 : 0, -50], sit: i % 7 === 3 || i % 7 === 6, child: i % 7 === 5 }], deck.walk, { frame, seed: 'warm' + i }); yield 'rue rink: people'; }
    // the gallery's people, on their own so that the deck's crowd is not all made in one step
    const sits = gallery.filter((s) => s.sit);
    for (let i = 0; i < sits.length; i += 24) {
      for (const m of crowd(sits.slice(i, i + 24), deck.walk, { frame, bob: 0.045, speed: 0.75, cell: 300, seed: 'rue-rink-gallery' + i })) { m.name = 'gallery sit'; deck.group.add(m); }
      yield 'rue rink: the gallery, sitting';
    }


    for (const m of crowd(gallery.filter((s) => !s.sit), deck.walk, { frame, bob: 0.045, speed: 0.75, cell: 300, seed: 'rue-rink-gallery2' })) { m.name = 'gallery stand'; deck.group.add(m); }


    yield 'rue rink: the gallery';
    yield* finish(deck);

    const scene = new Scene();
    scene.add(deck.group);

    const look = { exposure: 1.48, bloom: 0.42, threshold: 0.95, saturation: 1.12, contrast: 1.06, vignette: 0.5 };


    const cw = new Vector3(), cf = new Vector3();
    const update = (t, dt, camera) => {
      deck.tick(t);
      const dk = 0.5 + 0.5 * smoothstep(1.6, 4.6, t);
      openDoors(dk); doorGap.value = 1.2 * Math.min(1, 1 - Math.cos(1.75 * dk));
      const T = G.uTime.value;
      turnBall(T); aimBeams(T);
      const k = Math.floor(T * 6) % 3;
      chase.forEach((m, i) => { m.material.uniforms.uPower.value = i === k ? 1.0 : 0.22; });
      if (camera) { camera.getWorldPosition(cw); frame.local(cw, cf); floor.fill(t, cf); }
    };
    update(0, 0, null);
    return { scene, path, deck, count: floor.list.length,
 near: 0.12, far: 400, look, portal: { shape: 'rect', width: 1.5, height: 2.2, rim: false, mist: '#d9cdb5', openFor: 9 }, update };
  },
};
