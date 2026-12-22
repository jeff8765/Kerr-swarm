// Tansy, Herb Row: a playhouse cut through decks 60 to 63 on the Low decks, kept by people who work the vat lines by
// day. Tonight the Line Four Players are doing Weather, and its second act has rain in it: real water, falling ten
// metres from the grid onto a street built like a street on Earth, a kerb, a lamp post and a door, in front of five
// hundred people who have never seen rain. (Tansy is "proud of its vat lines and its strawberries", eating-out.md and
// three-nights 15-canon.js; Sorrel has a stage where "the programme explains what rain was", sorrel.md, the Long
// Stage; heliox "carries a whisper to the back row", the same.)
//
// The flight comes in at the back of the stalls under the low balcony, heads in the dark and the rain far off in the
// arch; out from under it into the full height; over the heads and the children at the stage's lip, up through the
// arch and down into the rain with the drops close to; round the lamp post, until the house is in front of you through
// the rain, five hundred faces in the dark; then across the street to the door in the set, which opens on light.
//
// The sums (deck 60, radius 2,764 m: the drum turns at 0.0572 rad/s, so the floor weighs 0.0572^2 x 2,764 = 9.04 m/s2,
// 0.92 g, and moves at 158 m/s; worked again in out/tansy_rain/sums.mjs):
//   - A drop let go from rest falls ten metres in 1.49 s in a vacuum. The air here is heliox, 21 kPa of oxygen and 80 of
//     helium, 0.41 kg/m3, a third as dense as Earth's, so a 4 mm drop's terminal speed is 8.8 x sqrt(0.92 x 1.2 / 0.41)
//     = 14.5 m/s, and drag stretches the fall to 1.60 s and lands it at 11.0 m/s, not 13.4. It does not fall free: the
//     brief's "nearly free" is out by eight per cent in the time.
//   - Seen from the turning stage the drop curves anti. Coriolis pushes it 2 x 0.0572 x its speed, so its path leaves
//     the pipe plumb and meets the boards 4.85 degrees off plumb (tan = 0.0572 x t in a vacuum); it lands 0.567 m anti
//     of where it left, drag or no drag (in a vacuum (1/3) x 0.0572 x 9.04 x 1.49^3 = 0.567). The chord from pipe to
//     landing leans 3.25 degrees. Every drop on the stage follows the same curve, which the shader below draws from a
//     table worked out at build time (the fall integrated with drag, Coriolis and the pull growing as it falls outward).
//   - So the set leans to meet it: the street is built sheared 3.25 degrees, its tops spinward of its feet, so that
//     from the stalls the rain runs parallel to the lamp post and the door posts and looks plumb, as rain on Earth was.
//     The cloth behind hangs plumb, because a cloth cannot be told otherwise. The rain pipes are hung 0.57 m spinward of
//     the street they rain on, and the grating along the kerb catches it.
//   - A splash at 0.92 g: a bounce thrown up at 2.2 m/s rises 26.8 cm here against 24.7 at 1 g, and stays up 0.49 s
//     against 0.45: a little taller and a little slower, as the brief says. Drawn so.
//   - The rain: thirteen lines of perforated pipe, each fourteen metres (the street's width), a hole every 5 cm: 3,640
//     holes. 13,000 drops in the air at once, each up 1.6 s, is 8,100 drops a second, two or three from each hole
//     a second. A drop of 4 mm is 0.034 g, so that is 0.27 kg a second, 16 litres a minute: an act's twelve minutes of
//     rain is about 200 litres, and the crew's board says so.
//
// Invented here (the docs give Tansy its vat lines, its strawberries, its motto and its henhouse, and Sorrel a stage that
// explains rain; everything about this playhouse is this page's):
//   - the playhouse: its place on decks 60 to 63, the raked stalls, the balcony, the two side galleries, the arch, the
//     fly tower; its company, the Line Four Players, drawn from vat line four; the play, Weather, and its scene; the
//     cloth painted with clouds; the street called Water Lane on the set and the number on its door
//   - the rain machine: thirteen pipes, a valve, the grating and the trough at the stage's lip; the 200 litres
//   - the company on stage: eight, four umbrellas (two red, two black, one shared by two), one running under a coat, one
//     with nothing, a child stamping in the gutter; the crew in the wings; the ushers, one with a torch and one with a
//     mop; the audience and who in it is doing what
//   - the boxes by the arch, the plaster rose in the ceiling, the gilding
//   - every word on every notice, board, programme and slate
import {
  Scene, Mesh, ShaderMaterial, InstancedBufferGeometry, InstancedBufferAttribute, Float32BufferAttribute,
  AdditiveBlending, Vector2, Vector3, Vector4, Matrix4, Quaternion, Color, FrontSide,
} from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DRUM } from '../kit/drum.js';
import { makeDeck, finish, PALETTES } from '../kit/deck.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, NOISE_GLSL } from '../kit/mats.js';
import { Geo, instances, shade, mixc, fitBounds } from '../kit/geo.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';

// ---------------------------------------------------------------- the place
// Flat, in the frame of deck 60 (y = 0 is its floor; deck 64's floor is y = 16). x spinward, z along the axis. The stage
// is at the -z end, the house looks toward -z, so spinward is the audience's right and the rain's feet go to the left.
const DECK = 60;
const RD = deckRadius(DECK);                // 2,764 m
const W = DRUM.OMEGA, GD = W * W * RD;      // 9.04 m/s2
const SY = 1.0;                             // the stage floor (the road on it)
const KERB = 0.15;                          // the pavement stands this much higher
const PAVE = SY + KERB;
const TOP = SY + 10;                        // the rain pipes: ten metres over the road
const PZ = -0.4;                            // the proscenium wall's middle; its opening is x in +-PW, y from SY to PH
const PW = 7.6, PH = 9.8;
const LIP = 1.3;                            // the apron's edge
const FRONT = -9.2;                         // the face of the set's houses
const KZ = -6.6;                            // the kerb's face (pavement from FRONT to here)
const RAIN = [-7, 7, -8.85, 1.05];          // where the rain lands: x0, x1, z0, z1
const POST = [-3.0, -7.0];                  // the lamp post on the pavement
const DOOR = [2.85, 1.3, 2.38];             // the door in the set: middle x, clear width, clear height above the pavement
const HOUSE_W = 9.6;                        // the house's side walls at x = +-
const BACK = 26.6;                          // its back wall
const BALC = 15.2;                          // the balcony's front edge; its underside is at BSOF
const BSOF = 5.7;
const CEIL = 15.6;                          // the house's ceiling (under deck 64)
const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
// the stalls' rake: the floor at z
const rake = (z) => clamp((Math.min(z, 22.07) - 2.0) * 0.118, 0, 2.4);
const ROWS = 22, ROW0 = 2.75, ROWP = 0.92;  // stalls rows: row r at z = ROW0 + r ROWP

// ---------------------------------------------------------------- the fall of a drop
// Integrated once at build: a drop let go from rest at height H above the road, in the turning frame (x spinward,
// y up), pulled outward by w^2 (R - y), turned by Coriolis (2w vy along x, -2w vx along y) and slowed by drag that
// would hold it at VT. Returns a table of [fall, drift anti] every DT seconds, and its inverse, seconds to fall d.
const RHO_HX = (21e3 * 0.032 + 80e3 * 0.004) / (8.314 * 293);        // 0.41 kg/m3
const VT = 8.8 * Math.sqrt((GD / 9.81) * (1.2 / RHO_HX));            // 14.5 m/s for a 4 mm drop
const NT = 40, DT = 0.05;                   // the table: 40 rows, 0 to 1.95 s
function fallTable() {
  const k = GD / (VT * VT), tab = [], h = 5e-4;
  let x = 0, y = 0, vx = 0, vy = 0, t = 0, next = 0;
  const acc = (vx, vy, y) => { const v = Math.hypot(vx, vy); return [2 * W * vy - k * v * vx, -W * W * (RD - SY - 10 - y) - 2 * W * vx - k * v * vy]; };
  while (tab.length < NT) {
    if (t >= next - 1e-9) { tab.push([-y, -x]); next += DT; }
    const a1 = acc(vx, vy, y), a2 = acc(vx + a1[0] * h / 2, vy + a1[1] * h / 2, y + vy * h / 2);
    const a3 = acc(vx + a2[0] * h / 2, vy + a2[1] * h / 2, y + vy * h / 2), a4 = acc(vx + a3[0] * h, vy + a3[1] * h, y + vy * h);
    const nx = vx + h / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]), ny = vy + h / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
    x += (vx + nx) / 2 * h; y += (vy + ny) / 2 * h; vx = nx; vy = ny; t += h;
  }
  // its inverse: the seconds to fall d, every DY metres
  const DY = tab[NT - 1][0] / (NT - 1), inv = [];
  for (let j = 0, i = 0; j < NT; j++) {
    const d = j * DY;
    while (i < NT - 2 && tab[i + 1][0] < d) i++;
    const a = tab[i][0], b = tab[i + 1][0];
    inv.push((i + clamp((d - a) / Math.max(b - a, 1e-6), 0, 1)) * DT);
  }
  return { tab, inv, DY };
}
const FALL = fallTable();
// the same lookups the shader makes
const tabAt = (tau) => { const f = clamp(tau / DT, 0, NT - 1.001), i = Math.floor(f), u = f - i; return [lerp(FALL.tab[i][0], FALL.tab[i + 1][0], u), lerp(FALL.tab[i][1], FALL.tab[i + 1][1], u)]; };
const tauOf = (d) => { const f = clamp(d / FALL.DY, 0, NT - 1.001), i = Math.floor(f), u = f - i; return lerp(FALL.inv[i], FALL.inv[i + 1], u); };
const T10 = tauOf(10);                      // 1.60 s
const DRIFT = tabAt(T10)[1];                // 0.567 m
const LEAN = DRIFT / 10;                    // the set's shear: tan 3.25 degrees
// a matrix that shears what is drawn so its tops lean spinward by LEAN for each metre above y0
const shear = (y0) => new Matrix4().set(1, LEAN, 0, -LEAN * y0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);

// ---------------------------------------------------------------- paint
// The house is dark: blue-black walls, slate seats mended in whatever cloth there was, a cream arch with a strawberry
// line in it (the company is Tansy's, after all). The stage is silver-blue, the lamp on the set yellow.
const HOUSE = {
  ...PALETTES.dim,
  walls: ['#262a33', '#2a2e38', '#23262e', '#2c303a', '#272b34', '#25282f'],
  dado: ['#1c1e24', '#202228', '#1a1c22', '#1e2026'],
  trim: ['#141519', '#18191d', '#121317', '#16171b'],
  floor: '#2e2c2c', strip: '#1f1e1e', ceiling: '#1d1f25', rib: '#2c2f37', court: '#3a3836',
  lamp: '#ffd9a8',
};
const SILVER = '#a9c4ea', LAMPC = '#ffc35a', DOORC = '#fff1d2';
// what the house wears, as the stage's light shows it: the colour mostly gone to a dark blue-grey
const HUSH = ['#c9563c', '#d98c2b', '#e2c14a', '#6f9a3e', '#3f8a7a', '#3a6ea5', '#5b4b9a', '#a34b86', '#d7d2c4', '#8c8577', '#2f3b45', '#7a4a2e'];
const hush = (rng, k = 0.8) => mixc(HUSH[Math.floor(rng() * HUSH.length)], rng() < 0.5 ? '#2c3444' : '#3a4252', k);
const SEATS = ['#3e4a5c', '#3a4656', '#44506a', '#364052', '#4a5466', '#3e4a5c', '#5a4a3c', '#3f5a52'];
const ARCH = '#c9bfa8', ARCH2 = '#a99f88', STRAW = '#9a4a50', GILT = '#c9a04c';

// ---------------------------------------------------------------- the rain
// One streak for every drop in the air, recycled: drop i leaves its hole at the phase it was given, falls the table's
// curve to its floor, and leaves again. Splashes are drawn by the same mesh: each belongs to a drop and is thrown up
// where that drop last landed, or off the umbrella it struck (up to eight umbrellas, set every frame from update()).
// Lit as rain is seen on a stage: brightest against a light behind it, gold near the street lamp.
const RAIN_VERT = /* glsl */`
attribute vec4 aA;   // hole x, z; phase 0..1; seconds of fall to its floor (a drip: its period; mist: x, z, phase)
attribute vec4 aB;   // floor y; width (m); a seed; kind (0 a drop, 1 a splash, 2 mist, 3 a drip off an umbrella's rim)
attribute vec4 aC;   // splash: velocity x, y, z (m/s), how long it flies; drip: umbrella, angle; mist: height
${BEND_PARS}
uniform float uTime, uPx, uMinPx, uMaxPx, uMistPx, uStreak, uPower, uTop, uG, uDt, uDy;
uniform vec2 uRes;
uniform vec2 uTab[${NT}]; uniform float uInv[${NT}];
uniform vec4 uUmb[8];
uniform vec3 uLampP, uLampC, uBackP, uBackC, uFohP, uFohC, uRainC, uDoorP, uDoorC;
varying vec3 vW; varying vec3 vC; varying vec2 vQ; varying float vLen; varying float vRad;
vec2 tab(float tau) { float f = clamp(tau / uDt, 0.0, ${NT - 1}.0 - 0.001); int i = int(f); return mix(uTab[i], uTab[i + 1], f - float(i)); }
float inv(float d) { float f = clamp(d / uDy, 0.0, ${NT - 1}.0 - 0.001); int i = int(f); return mix(uInv[i], uInv[i + 1], f - float(i)); }
vec3 at(float tau) { vec2 h = tab(tau); return vec3(aA.x - h.y, uTop - h.x, aA.y); }
// the umbrella over a point, if any: the height of its cloth there (a shallow dome), else -1
float canopy(vec2 q) {
  float best = -1.0;
  for (int i = 0; i < 8; i++) { vec4 U = uUmb[i]; if (U.z <= 0.0) continue; float d = length(q - U.xy) / U.z; if (d < 1.0) best = max(best, U.w - 0.45 * U.z * d * d); }
  return best;
}
vec3 bentW(vec3 f) { vec3 n = vec3(0.0, 1.0, 0.0); kBend(f, n); return (modelMatrix * vec4(f, 1.0)).xyz; }
void main() {
  gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
  vC = vec3(0.0); vQ = vec2(0.0); vLen = 0.0; vRad = 1.0; vW = vec3(0.0);
  float kind = aB.w, T = aA.w, tau = fract(uTime / T + aA.z) * T, edge = 1.0;
  vec3 h, t; float bright = 1.0, maxPx = uMaxPx;
  if (kind < 0.5 || kind > 0.5 && kind < 1.5) {
    vec2 land = vec2(aA.x - tab(T).y, aA.y);
    float hc = canopy(land);
    if (kind < 0.5) {
      h = at(tau); t = at(max(tau - uStreak, 0.0));
      if (hc > 0.0 && h.y < hc) return;                 // it has struck an umbrella
      edge = smoothstep(0.0, 0.04, tau / T);
    } else {
      float age; vec3 o;
      if (hc > 0.0) { float tc = inv(uTop - hc); age = tau - tc; if (age < 0.0) return; vec2 hh = tab(tc); o = vec3(aA.x - hh.y, hc, aA.y); }
      else { age = tau; o = vec3(land.x, aB.x, land.y); }
      if (age > aC.w) return;
      h = o + aC.xyz * age; h.y -= 0.5 * uG * age * age;
      float a2 = max(age - 0.03, 0.0);
      t = o + aC.xyz * a2; t.y -= 0.5 * uG * a2 * a2;
      if (h.y < o.y - 0.005) return;
      bright = 0.9 * (1.0 - age / aC.w);
    }
  } else if (kind < 2.5) {
    // mist: fine spray hanging over the paving, drifting
    float s = aB.z * 40.0;
    h = vec3(aA.x + 0.3 * sin(uTime * 0.13 + s), aB.x + aC.x + 0.05 * sin(uTime * 0.4 + s * 1.7), aA.y + 0.3 * cos(uTime * 0.11 + s * 2.3));
    t = h - vec3(0.0, 0.0005, 0.0);
    bright = 0.05 * (0.6 + 0.4 * sin(uTime * 0.7 + s));
    maxPx = uMistPx;
  } else {
    // a drip off the rim of umbrella aC.x, at angle aC.y round it
    vec4 U = uUmb[int(aC.x + 0.5)];
    if (U.z <= 0.0) return;
    vec3 o = vec3(U.x + cos(aC.y) * U.z * 0.98, U.w - 0.45 * U.z, U.y + sin(aC.y) * U.z * 0.98);
    h = o; h.y -= 0.5 * uG * tau * tau;
    float a2 = max(tau - uStreak, 0.0);
    t = o; t.y -= 0.5 * uG * a2 * a2;
    if (h.y < aB.x) return;
    bright = 1.1;
  }
  vec3 hw = bentW(h), tw = bentW(t);
  vec4 ch = projectionMatrix * viewMatrix * vec4(hw, 1.0), ct = projectionMatrix * viewMatrix * vec4(tw, 1.0);
  if (ch.w < 0.12 || ct.w < 0.12) return;
  vec2 sh = ch.xy / ch.w * uRes * 0.5, st = ct.xy / ct.w * uRes * 0.5;
  vec2 d = sh - st; float len = length(d);
  vec2 dir = len > 1e-3 ? d / len : vec2(0.0, 1.0), perp = vec2(dir.y, -dir.x);
  float px = aB.y * uPx / ch.w;
  float shown = clamp(px, uMinPx, maxPx), k = min(px * px / (shown * shown), 1.0), rad = shown * 0.5;
  float along = mix(-rad, len + rad, position.y);
  vec2 sp = st + dir * along + perp * position.x * rad;
  gl_Position = vec4(sp / (uRes * 0.5), mix(ct.z / ct.w, ch.z / ch.w, position.y), 1.0);
  vQ = vec2(along, position.x * rad); vLen = len; vRad = rad; vW = hw;
  // light: the stage's silver-blue from above, far stronger looking toward a lamp behind the rain (drops throw light
  // forward), and a globe of gold round the street lamp, where the rain is brightest
  vec3 cw = cameraPosition;
  vec3 cf = vec3((atan(cw.y, cw.x) - uBend.x) * uBend.z, uBend.z - length(cw.xy), cw.z - uBend.y);
  vec3 vd = normalize(h - cf);
  float back = pow(max(dot(vd, normalize(uBackP - h)), 0.0), 6.0);
  float foh = pow(max(dot(vd, normalize(uFohP - h)), 0.0), 6.0);
  float lamp = pow(max(dot(vd, normalize(uLampP - h)), 0.0), 4.0);
  float dl = length(h - uLampP), dd = length(h - uDoorP);
  vec3 c = uRainC * (0.3 + 0.45 * smoothstep(2.0, 10.0, h.y)) + uBackC * back + uFohC * foh
         + uLampC * (1.0 + 2.0 * lamp) / (1.0 + dl * dl * 2.0) + uDoorC / (1.0 + dd * dd * 0.8);
  float spark = 0.7 + 0.6 * fract(sin(aB.z * 91.7) * 43758.5453);
  edge *= smoothstep(0.15, 0.6, ch.w);
  float spread = clamp(40.0 / max(len, 1.0), 0.25, 1.0);
  vC = c * spark * bright * k * edge * spread * uPower;
}`;
const RAIN_FRAG = /* glsl */`
${CLIP_PARS}
varying vec3 vW; varying vec3 vC; varying vec2 vQ; varying float vLen; varying float vRad;
void main() {
  ${CLIP_FRAG}
  float dx = max(max(-vQ.x, vQ.x - vLen), 0.0);
  float d = length(vec2(dx, vQ.y)) / vRad;
  float a = pow(max(1.0 - d, 0.0), 1.4);
  if (a <= 0.003) discard;
  a *= mix(0.25, 1.0, vLen > 0.5 ? clamp(vQ.x / vLen, 0.0, 1.0) : 1.0);
  gl_FragColor = vec4(vC * a, 1.0);
}`;

// Where the child actor stamps in the gutter: a burst of splashes every STAMP[2] seconds.
const STAMP = [1.7, KZ + 0.16, 0.85];
// The drops: every hole in the thirteen pipes, their splashes, the mist over the paving, the drips off the umbrellas'
// rims and the child's stamping. Returns the mesh and its uniforms (lights, umbrellas).
function* rainMesh(deck, rng, density) {
  const pipesZ = [], NP = 13;
  for (let i = 0; i < NP; i++) pipesZ.push(lerp(RAIN[2] + 0.05, RAIN[3] - 0.05, i / (NP - 1)));
  const dk = clamp(density, 0.5, 1.4);
  const N = Math.round(28000 * dk), NS = Math.round(N * 0.6), NM = Math.round(2000 * dk), ND = 4 * 70, NK = 70;
  const n = N + NS + NM + ND + NK;
  const A = new Float32Array(n * 4), B = new Float32Array(n * 4), Cc = new Float32Array(n * 4);
  const floorAt = (x, z) => (z < KZ ? PAVE : SY);
  let t0 = performance.now(), i = 0;
  const due = () => { if (performance.now() - t0 > 4) { t0 = performance.now(); return true; } return false; };
  for (; i < N; i++) {
    const z = pipesZ[i % NP] + rng.f(-0.012, 0.012);
    // a hole every 5 cm, the pipes hung DRIFT spinward of the street they rain on
    const x = Math.round(rng.f(RAIN[0], RAIN[1]) / 0.05) * 0.05 + DRIFT + rng.f(-0.004, 0.004);
    const fy = floorAt(x - DRIFT, z), T = tauOf(TOP - fy);
    A[i * 4] = x; A[i * 4 + 1] = z; A[i * 4 + 2] = rng(); A[i * 4 + 3] = T;
    B[i * 4] = fy; B[i * 4 + 1] = rng.f(0.004, 0.0075); B[i * 4 + 2] = rng(); B[i * 4 + 3] = 0;
    if (due()) yield 'rain: drops';
  }
  for (let j = 0; j < NS; j++, i++) {
    const p = j % N, a = rng.f(0, TAU), hs = rng.f(0.15, 0.8), vy = rng.f(0.9, 2.2);
    for (let k = 0; k < 4; k++) A[i * 4 + k] = A[p * 4 + k];
    B[i * 4] = B[p * 4]; B[i * 4 + 1] = rng.f(0.004, 0.007); B[i * 4 + 2] = rng(); B[i * 4 + 3] = 1;
    Cc[i * 4] = Math.cos(a) * hs; Cc[i * 4 + 1] = vy; Cc[i * 4 + 2] = Math.sin(a) * hs; Cc[i * 4 + 3] = (2 * vy / GD) * rng.f(0.6, 0.95);
    if (due()) yield 'rain: splashes';
  }
  for (let j = 0; j < NM; j++, i++) {
    const x = rng.f(RAIN[0], RAIN[1]), z = rng.f(RAIN[2], RAIN[3]);
    A[i * 4] = x; A[i * 4 + 1] = z; A[i * 4 + 2] = rng(); A[i * 4 + 3] = 1;
    B[i * 4] = floorAt(x, z); B[i * 4 + 1] = rng.f(0.25, 0.6); B[i * 4 + 2] = rng(); B[i * 4 + 3] = 2;
    Cc[i * 4] = Math.pow(rng(), 2) * 0.5 + 0.04;
  }
  for (let j = 0; j < ND; j++, i++) {
    A[i * 4 + 2] = rng(); A[i * 4 + 3] = rng.f(0.5, 1.6);
    B[i * 4] = PAVE - 0.15; B[i * 4 + 1] = rng.f(0.005, 0.008); B[i * 4 + 2] = rng(); B[i * 4 + 3] = 3;
    Cc[i * 4] = Math.floor(j / 70); Cc[i * 4 + 1] = rng.f(0, TAU);
  }
  const stampX = STAMP[0] + tabAt(STAMP[2])[1];
  for (let j = 0; j < NK; j++, i++) {
    const a = rng.f(0, TAU), hs = rng.f(0.4, 1.3), vy = rng.f(1.2, 2.8);
    A[i * 4] = stampX + rng.f(-0.08, 0.08); A[i * 4 + 1] = STAMP[1] + rng.f(-0.06, 0.06); A[i * 4 + 2] = rng.f(0, 0.04); A[i * 4 + 3] = STAMP[2];
    B[i * 4] = SY - 0.02; B[i * 4 + 1] = rng.f(0.006, 0.01); B[i * 4 + 2] = rng(); B[i * 4 + 3] = 1;
    Cc[i * 4] = Math.cos(a) * hs; Cc[i * 4 + 1] = vy; Cc[i * 4 + 2] = Math.sin(a) * hs; Cc[i * 4 + 3] = (2 * vy / GD) * rng.f(0.7, 1.0);
  }
  yield 'rain: splashes';
  const g = new InstancedBufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('aA', new InstancedBufferAttribute(A, 4));
  g.setAttribute('aB', new InstancedBufferAttribute(B, 4));
  g.setAttribute('aC', new InstancedBufferAttribute(Cc, 4));
  g.instanceCount = n;
  const f = deck.frame, v3 = (c, k) => { const q = new Color(c); return new Vector3(q.r * k, q.g * k, q.b * k); };
  const umb = []; for (let k = 0; k < 8; k++) umb.push(new Vector4(0, 0, 0, 0));
  const U = {
    uClip: G.uClip, uTime: G.uTime, uPx: G.uPx, uRes: G.uRes,
    uBend: { value: new Vector3(f.a0, f.z0, f.floorR) },
    uMinPx: { value: 1.0 }, uMaxPx: { value: 7 }, uMistPx: { value: 90 }, uStreak: { value: 0.045 }, uPower: { value: 1.0 },
    uTop: { value: TOP }, uG: { value: GD }, uDt: { value: DT }, uDy: { value: FALL.DY },
    uTab: { value: FALL.tab.map((r) => new Vector2(r[0], r[1])) }, uInv: { value: FALL.inv.slice() },
    uUmb: { value: umb },
    uLampP: { value: new Vector3() }, uLampC: { value: v3(LAMPC, 7.0) },
    uBackP: { value: new Vector3(0, 13, -13) }, uBackC: { value: v3(SILVER, 3.0) },
    uFohP: { value: new Vector3(0, 7.6, BALC) }, uFohC: { value: v3('#dfe8ff', 1.4) },
    uRainC: { value: v3(SILVER, 0.55) },
    uDoorP: { value: new Vector3(DOOR[0], PAVE + 1.2, FRONT + 0.4) }, uDoorC: { value: v3(DOORC, 0) },
  };
  const mat = new ShaderMaterial({ uniforms: U, vertexShader: RAIN_VERT, fragmentShader: RAIN_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const m = new Mesh(g, mat);
  m.frustumCulled = false; m.renderOrder = 9;
  return { mesh: m, U, N, NS };
}

// ---------------------------------------------------------------- the wet street
// The road and the pavement on the stage, drawn by a shader of their own: setts on the road and flags on the pavement,
// darker where wet; puddles in the hollows; a ring where each drop lands; water running along the gutter to the
// gratings; and in all of it the lamp, the lanterns behind the rain and the house's lanterns, held as a wet street
// holds them. A vertex's tint weight is how wet it is.
const WET_VERT = /* glsl */`
attribute vec4 aCol; attribute float aEmit;
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vEmit; varying float vWet; varying vec3 vCam;
void main() {
  vec3 p = position, n = normal;
  vF = p; vFN = n; vCol = aCol.rgb; vEmit = aEmit; vWet = aCol.a;
  kBend(p, n);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * n);
  vec3 cw = cameraPosition;
  vCam = vec3((atan(cw.y, cw.x) - uBend.x) * uBend.z, uBend.z - length(cw.xy), cw.z - uBend.y);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const wetFrag = (rig) => /* glsl */`
${CLIP_PARS}
${NOISE_GLSL}
uniform float uTime, uKerb, uGutter;
uniform vec4 uRainBox;
uniform vec3 uLampP, uSLampC, uBackP, uBackC, uFohP, uFohC, uDoorP, uDoorC, uWinC;
uniform vec4 uWin, uDoorR; uniform float uWinZ, uLean;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vEmit; varying float vWet; varying vec3 vCam;
${rig.glsl}
float spot(vec3 R, vec3 P, float n) { return pow(max(dot(R, normalize(P - vF)), 0.0), n); }
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  vec3 col = vCol;
  vec2 q = vF.xz;
  float joint = 1.0, hollow = 0.0;
  if (FN.y > 0.7 && vWet > 0.01) {
    if (q.y > uKerb + uGutter) {
      // setts: 18 by 11 cm, each row half a stone along
      float row = floor(q.y / 0.11); vec2 cell = vec2(floor(q.x / 0.18 + 0.5 * mod(row, 2.0)), row);
      vec2 f = vec2(fract(q.x / 0.18 + 0.5 * mod(row, 2.0)) * 0.18, fract(q.y / 0.11) * 0.11);
      float e = min(min(f.x, 0.18 - f.x), min(f.y, 0.11 - f.y));
      joint = smoothstep(0.004, 0.014, e); hollow = 1.0 - joint;
      col *= mix(0.55, 1.0, joint) * (0.8 + 0.4 * kHash(cell));
    } else if (q.y < uKerb) {
      // flags: 90 by 60 cm
      vec2 f = vec2(fract(q.x / 0.9) * 0.9, fract(q.y / 0.6) * 0.6);
      float e = min(min(f.x, 0.9 - f.x), min(f.y, 0.6 - f.y));
      joint = smoothstep(0.004, 0.012, e); hollow = 1.0 - joint;
      col *= mix(0.6, 1.0, joint) * (0.88 + 0.24 * kHash(floor(q / vec2(0.9, 0.6)) + 9.0));
    }
  }
  vec3 c = col * (kLight(vW, N, vF, FN) + vEmit);
  if (vWet > 0.01) {
    float rain = smoothstep(uRainBox.x - 0.4, uRainBox.x + 0.2, q.x) * smoothstep(uRainBox.y + 0.4, uRainBox.y - 0.2, q.x)
               * smoothstep(uRainBox.z - 0.4, uRainBox.z + 0.2, q.y) * smoothstep(uRainBox.w + 0.4, uRainBox.w - 0.2, q.y);
    float pud = max(smoothstep(0.48, 0.64, kFbm(q * 0.62 + 3.1)), hollow * 0.6);
    // rings where drops land: three scatters of cells, one ring in each at a time; they bend the reflections
    vec2 n2 = vec2(0.0); float ring = 0.0;
    for (int k = 0; k < 3; k++) {
      float cs = k == 0 ? 0.11 : k == 1 ? 0.15 : 0.21;
      vec2 o = vec2(0.37, 0.11) * float(k);
      vec2 c0 = floor((q + o) / cs), r = kHash2(c0 + float(k) * 17.0);
      vec2 ctr = (c0 + 0.25 + 0.5 * r) * cs - o;
      float per = 0.35 + 0.6 * kHash(c0 + 3.7 + float(k));
      float age = fract(uTime / per + r.y * 7.0) * per;
      float dd = length(q - ctr), rad = 0.008 + age * 0.3;
      float w = exp(-pow((dd - rad) / 0.008, 2.0)) * (1.0 - smoothstep(0.0, 0.22, age)) * step(dd, cs * 0.5);
      ring += w; n2 += (q - ctr) / max(dd, 1e-3) * w;
    }
    float far = 1.0 - smoothstep(6.0, 22.0, length(vCam - vF));
    n2 *= rain * far; ring *= rain * far;
    // the gutter: water running along it to the nearest grating, every five metres
    float gut = step(q.y, uKerb + uGutter) * step(uKerb, q.y);
    float to = mod(q.x + 2.5, 5.0) - 2.5;
    float run = gut * sin((abs(to) * 1.0 + uTime * 0.6) * 30.0 + 4.0 * kNoise(q * vec2(3.0, 14.0) + vec2(uTime * 0.8, 0.0)));
    vec3 Np = FN.y > 0.7 ? normalize(vec3(n2.x * 0.7 + run * 0.08, 1.0, n2.y * 0.7 + run * 0.05)) : FN;
    vec3 V = normalize(vCam - vF), R = reflect(-V, Np);
    float gloss = max(max(pud, gut), 0.25);
    float wet = vWet * mix(0.55, 1.0, gloss);
    float fres = 0.04 + 0.96 * pow(1.0 - max(dot(V, Np), 0.0), 5.0);
    // the lamp: a long smear down the wet street toward the eye, sharp in the puddles and the gutter
    vec3 L = normalize(uLampP - vF);
    float az = 1.0 - dot(normalize(R.xz + 1e-5), normalize(L.xz + 1e-5)), el = R.y - L.y;
    float sAz = mix(0.004, 0.0004, gloss), sEl = mix(0.35, 0.08, gloss);
    float smear = exp(-az / sAz) * exp(-el * el / (sEl * sEl)) * (1.0 + 2.0 * gloss);
    vec3 spec = uSLampC * (smear + spot(R, uLampP, 900.0) * 4.0 * gloss);
    // the lit window and, when it opens, the door: mirrored in the street, smeared up and down
    if (R.z < -0.02) {
      float tt = (uWinZ - vF.z) / R.z; vec3 hp = vF + R * tt; float hx = hp.x - uLean * (hp.y - 1.0);
      float bx = mix(0.25, 0.04, gloss), by = mix(0.9, 0.2, gloss);
      float win = smoothstep(uWin.x - bx, uWin.x + bx, hx) * smoothstep(uWin.y + bx, uWin.y - bx, hx) * smoothstep(uWin.z - by, uWin.z + by, hp.y) * smoothstep(uWin.w + by, uWin.w - by, hp.y);
      float dor = smoothstep(uDoorR.x - bx, uDoorR.x + bx, hx) * smoothstep(uDoorR.y + bx, uDoorR.y - bx, hx) * smoothstep(uDoorR.z - by, uDoorR.z + by, hp.y) * smoothstep(uDoorR.w + by, uDoorR.w - by, hp.y);
      spec += uWinC * win + uDoorC * dor * 1.4;
    }
    spec += uBackC * spot(R, uBackP, mix(20.0, 300.0, gloss)) * 0.5 + uFohC * spot(R, uFohP, 200.0) * 0.05;
    // what else it holds: the silver cloth upstage, the dark house downstage
    vec3 env = mix(vec3(0.004, 0.005, 0.008), uBackC * 0.05, smoothstep(0.1, -0.6, R.z) * smoothstep(-0.05, 0.35, R.y));
    c = c * mix(1.0, 0.35, vWet) + (env + spec) * fres * wet + uBackC * ring * 0.008;
  }
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;
function wetMaterial(deck, rain) {
  const f = deck.frame, R = rain.U;
  return new ShaderMaterial({
    uniforms: {
      ...deck.rig.uniforms, uClip: G.uClip, uTime: G.uTime, uBend: { value: new Vector3(f.a0, f.z0, f.floorR) },
      uKerb: { value: KZ }, uGutter: { value: 0.32 }, uRainBox: { value: new Vector4(RAIN[0], RAIN[1], RAIN[2], RAIN[3]) },
      uLampP: R.uLampP, uSLampC: { value: new Vector3(1.0, 0.76, 0.35).multiplyScalar(2.2) }, uBackP: R.uBackP,
      uWinC: { value: new Vector3(1.0, 0.8, 0.54).multiplyScalar(1.2) }, uWin: { value: new Vector4(-1.6, -0.3, PAVE + 0.9, PAVE + 2.5) },
      uDoorR: { value: new Vector4(DOOR[0] - DOOR[1] / 2, DOOR[0] + DOOR[1] / 2, PAVE, PAVE + DOOR[2]) }, uWinZ: { value: FRONT + 0.01 }, uLean: { value: LEAN }, uBackC: R.uBackC, uFohP: R.uFohP, uFohC: R.uFohC, uDoorP: R.uDoorP, uDoorC: R.uDoorC,
    },
    vertexShader: WET_VERT, fragmentShader: wetFrag(deck.rig), side: FrontSide,
  });
}

// The street's surfaces: road, gutter, kerb and pavement in the wet material; the stage round it, the gratings and the
// trough at the lip in the deck's own. Everything on the set is sheared to lean with the rain (shear() above).
function buildStreet(deck, rain) {
  const g = new Geo({ maxSeg: 2 }), X0 = -PW - 1.2, X1 = PW + 1.2;
  g.push(shear(SY));
  // the road, cut small so the shader's position is steady; the gutter a hair lower along the kerb
  for (let x = X0; x < X1 - 0.01; x += 1.0) for (let z = KZ + 0.32; z < LIP - 0.42; z += 1.0) {
    const z1 = Math.min(z + 1.0, LIP - 0.42);
    g.tint(1).floor(x, z, x + 1.0, z1, SY, '#4a4b4f');
  }
  for (let x = X0; x < X1 - 0.01; x += 1.0) g.tint(1).floor(x, KZ, x + 1.0, KZ + 0.32, SY - 0.02, '#3a3b3e').floor(x, KZ + 0.31, x + 1.0, KZ + 0.33, SY - 0.01, '#3a3b3e');
  // the kerb: stone, its face and its top, and the pavement's flags
  for (let x = X0; x < X1 - 0.01; x += 1.0) {
    g.tint(0.7).quad([x, SY - 0.02, KZ], [x + 1, SY - 0.02, KZ], [x + 1, PAVE, KZ], [x, PAVE, KZ], '#8a8a86');
    g.tint(0.8).floor(x, KZ - 0.25, x + 1.0, KZ, PAVE, '#8f8f8a');
    for (let z = FRONT; z < KZ - 0.26; z += 1.0) g.tint(0.9).floor(x, z, x + 1.0, Math.min(z + 1.0, KZ - 0.25), PAVE, '#6c6d70');
  }
  g.pop();
  const m = g.mesh(wetMaterial(deck, rain), deck.frame);
  deck.group.add(m);
  // the stage beyond the street: black boards, and the apron's front
  const b = deck.bucket(0, 0, 'stage'), s = b.g;
  b.f.floor(-12, LIP - 0.42, 12, LIP, SY, '#2a2826');
  b.f.floor(-12, -14, X0, LIP - 0.42, SY, '#1f1e1d').floor(X1, -14, 12, LIP - 0.42, SY, '#1f1e1d').floor(X0, -14, X1, FRONT, SY, '#1f1e1d');
  s.quad([-12, 0, LIP], [12, 0, LIP], [12, SY, LIP], [-12, SY, LIP], '#121214');
  // the trough along the lip that catches what blows off the front, with its grille
  s.box(-PW, SY - 0.12, LIP - 0.4, PW, SY - 0.02, LIP - 0.06, '#151618', { skip: 't' });
  for (let x = -PW; x < PW; x += 0.06) s.box(x, SY - 0.02, LIP - 0.4, x + 0.022, SY + 0.002, LIP - 0.06, '#3e4146');
  // the gratings in the gutter, one every five metres, where the water goes back to the drum
  for (let gx = -5; gx <= 5; gx += 5) {
    const xs = gx + LEAN * 0.0;
    s.box(xs - 0.35, SY - 0.03, KZ + 0.02, xs + 0.35, SY + 0.004, KZ + 0.3, '#101113', { skip: 'b' });
    for (let k = 0; k < 9; k++) s.box(xs - 0.33 + k * 0.08, SY + 0.004, KZ + 0.04, xs - 0.3 + k * 0.08, SY + 0.012, KZ + 0.28, '#4a4d52');
  }
  return m;
}

// ---------------------------------------------------------------- the set
// Two houses of an Earth street, their fronts at z = FRONT: brick to the anti side, cream to the spinward, two storeys,
// a shop window, sash windows, a downpipe, the street's name, and the door. All of it leans with the rain.
const HY = 6.3;                               // the houses' height above the pavement
function* buildSet(deck) {
  const b = deck.bucket(0, -8, 'set'), g = b.g, gl = b.gl;
  g.push(shear(SY)); gl.push(shear(SY));
  const brick = '#7a4c40', mortar = '#5a3a32', cream = '#b8b09c', trim = '#e4ddcc', sill = '#cfc8b6', dk = '#15171b';
  const face = (x0, x1, y0, y1, col, e = 0) => g.quad([x0, y0, FRONT], [x1, y0, FRONT], [x1, y1, FRONT], [x0, y1, FRONT], col, e);
  // a window: a frame standing proud, glass, glazing bars, a sill
  const win = (x0, x1, y0, y1, o = {}) => {
    const d = 0.08;
    g.box(x0 - 0.1, y0 - 0.12, FRONT, x1 + 0.1, y0, FRONT + 0.16, sill);
    for (const [a, c] of [[x0 - 0.08, x0], [x1, x1 + 0.08]]) g.box(a, y0, FRONT, c, y1, FRONT + d, trim);
    g.box(x0 - 0.08, y1, FRONT, x1 + 0.08, y1 + 0.1, FRONT + d, trim);
    g.quad([x0, y0, FRONT + 0.01], [x1, y0, FRONT + 0.01], [x1, y1, FRONT + 0.01], [x0, y1, FRONT + 0.01], o.inside || '#0c0d10', o.emit || 0);
    gl.quad([x0, y0, FRONT + 0.04], [x1, y0, FRONT + 0.04], [x1, y1, FRONT + 0.04], [x0, y1, FRONT + 0.04], '#9fb4cc');
    const nx = o.nx || 2, ny = o.ny || 2;
    for (let i = 1; i < nx; i++) { const x = lerp(x0, x1, i / nx); g.box(x - 0.025, y0, FRONT + 0.02, x + 0.025, y1, FRONT + 0.06, trim); }
    for (let j = 1; j < ny; j++) { const y = lerp(y0, y1, j / ny); g.box(x0, y - 0.025, FRONT + 0.02, x1, y + 0.025, FRONT + 0.06, trim); }
    if (o.curtain) g.quad([x0 + 0.05, y0 + 0.05, FRONT + 0.015], [x0 + (x1 - x0) * 0.32, y0 + 0.05, FRONT + 0.015], [x0 + (x1 - x0) * 0.24, y1 - 0.05, FRONT + 0.015], [x0 + 0.05, y1 - 0.05, FRONT + 0.015], o.curtain);
  };
  const X0 = -9.6, XM = 0.6, X1 = 9.6, yb = PAVE, yt = PAVE + HY;
  // the brick house: courses painted on, every 30 cm a line of mortar, plaster quoins at the corner
  face(X0, XM, yb, yt, brick);
  for (let y = yb + 0.3; y < yt - 0.1; y += 0.3) g.quad([X0, y - 0.012, FRONT + 0.004], [XM, y - 0.012, FRONT + 0.004], [XM, y + 0.012, FRONT + 0.004], [X0, y + 0.012, FRONT + 0.004], mortar);
  for (let y = yb; y < yt - 0.4; y += 0.6) g.box(XM - 0.45 + (Math.round(y / 0.6) % 2) * 0.15, y + 0.02, FRONT, XM - 0.02, y + 0.56, FRONT + 0.05, sill);
  g.box(X0, yb, FRONT, XM, yb + 0.45, FRONT + 0.06, '#4a3a34');                   // a plinth
  g.box(X0, yt - 0.35, FRONT, XM, yt, FRONT + 0.3, trim, { skip: 'b' });           // a cornice, and the gutter on it
  g.box(X0, yt - 0.52, FRONT + 0.3, XM, yt - 0.35, FRONT + 0.42, '#24262a');
  // the shop: a fascia, a window in three, a recessed door, dark inside
  g.box(-7.6, yb + 2.7, FRONT, -3.4, yb + 3.25, FRONT + 0.14, '#2e3b3a');
  win(-7.4, -4.6, yb + 0.55, yb + 2.55, { nx: 3, ny: 1, inside: '#101317' });
  g.box(-4.5, yb, FRONT - 0.3, -3.55, yb + 2.55, FRONT, '#0e0f12', { skip: 's' });
  g.box(-4.5, yb, FRONT - 0.31, -3.55, yb + 2.4, FRONT - 0.29, '#3d4a48');
  for (const x of [-7.0, -4.4]) win(x, x + 1.3, yb + 3.9, yb + 5.5, { ny: 2, curtain: '#7a6a5a' });
  win(-1.6, -0.3, yb + 3.9, yb + 5.5, { ny: 2 });
  win(-1.6, -0.3, yb + 0.9, yb + 2.5, { ny: 2, curtain: '#8a5a4a', inside: '#ffcf8a', emit: 1.5 });
  // the cream house: rendered, a band at the first floor, the door with its fanlight, two windows
  const [dx, dw, dh] = DOOR, d0 = dx - dw / 2, d1 = dx + dw / 2;
  face(XM, d0, yb, yt, cream); face(d1, X1, yb, yt, cream); face(d0, d1, yb + dh, yt, cream);
  g.box(XM, yb + 3.3, FRONT, X1, yb + 3.45, FRONT + 0.08, trim);
  g.box(XM, yb, FRONT, d0 - 0.28, yb + 0.4, FRONT + 0.05, '#8f897a').box(d1 + 0.28, yb, FRONT, X1, yb + 0.4, FRONT + 0.05, '#8f897a');
  g.box(XM, yt - 0.35, FRONT, X1, yt, FRONT + 0.3, trim, { skip: 'b' });
  g.box(XM, yt - 0.52, FRONT + 0.3, X1, yt - 0.35, FRONT + 0.42, '#24262a');
  win(5.0, 6.6, yb + 0.9, yb + 2.6, { ny: 2, curtain: '#5a6a7a' });
  for (const x of [1.9, 5.0]) win(x, x + 1.6, yb + 3.9, yb + 5.6, { ny: 2 });
  win(7.6, 9.0, yb + 3.9, yb + 5.6, { ny: 2, curtain: '#7a5a4a' });
  // the door's surround: pilasters, a head, a fanlight; and the reveal behind, lit, where the next world will show
  for (const [a, c] of [[d0 - 0.28, d0], [d1, d1 + 0.28]]) g.box(a, yb, FRONT, c, yb + dh + 0.1, FRONT + 0.14, trim);
  g.box(d0 - 0.36, yb + dh + 0.72, FRONT, d1 + 0.36, yb + dh + 0.86, FRONT + 0.2, trim);
  g.box(d0, yb + dh, FRONT, d1, yb + dh + 0.08, FRONT + 0.1, trim);
  for (let i = 0; i < 9; i++) {
    const a0 = Math.PI * i / 9, a1 = Math.PI * (i + 1) / 9, cy = yb + dh + 0.08, r = dw / 2 - 0.04;
    gl.tri([dx, cy, FRONT + 0.03], [dx + Math.cos(a0) * r, cy + Math.sin(a0) * r * 1.0, FRONT + 0.03], [dx + Math.cos(a1) * r, cy + Math.sin(a1) * r * 1.0, FRONT + 0.03], '#cfd8e0');
    g.tri([dx, cy, FRONT + 0.02], [dx + Math.cos(a0) * r, cy + Math.sin(a0) * r, FRONT + 0.02], [dx + Math.cos(a1) * r, cy + Math.sin(a1) * r, FRONT + 0.02], '#0d0e11');
  }
  // the reveal: the door's opening goes back half a metre into a passage of warm white light
  const rz = FRONT - 1.3;
  for (const x of [d0, d1]) {
    g.quad([x, yb, FRONT], [x, yb, rz], [x, yb + dh, rz], [x, yb + dh, FRONT], DOORC, 1.4);
    g.quad([x, yb, rz], [x, yb, FRONT], [x, yb + dh, FRONT], [x, yb + dh, rz], DOORC, 1.4);
  }
  g.quad([d0, yb + dh, FRONT], [d1, yb + dh, FRONT], [d1, yb + dh, rz], [d0, yb + dh, rz], DOORC, 1.0);
  g.quad([d0, yb + dh, rz], [d1, yb + dh, rz], [d1, yb + dh, FRONT], [d0, yb + dh, FRONT], DOORC, 1.0);
  g.floor(d0, rz, d1, FRONT, yb + 0.001, '#d8cdb4', { emit: 1.0 });
  g.quad([d1, yb, rz], [d0, yb, rz], [d0, yb + dh, rz], [d1, yb + dh, rz], DOORC, 2.2);
  // the downpipe from the gutter, between the houses, and its shoe
  g.box(XM - 0.06, yb + 0.25, FRONT + 0.06, XM + 0.06, yt - 0.4, FRONT + 0.18, '#2a2c30');
  g.box(XM - 0.08, yb + 0.12, FRONT + 0.06, XM + 0.08, yb + 0.32, FRONT + 0.36, '#2a2c30');
  g.pop(); gl.pop();
  yield 'set: houses';
  // the street's name, the number on the door, and a playbill pasted on the brick for a show on Earth (a joke of the
  // company's: it is this one)
  const n = [0, 1], at = (x, y, dz = 0.07) => [x + LEAN * (y - SY), y, FRONT + dz];
  deck.sign('Water Lane', { at: at(-2.4, yb + 2.85), n, w: 1.5, h: 0.32, style: 'plate', font: 'serif', ground: '#e9e4d6', ink: '#1d2a3c' });
  deck.sign('14', { at: at(d1 + 0.14, yb + 1.75, 0.16), n, w: 0.2, h: 0.18, style: 'plate', font: 'serif', ground: '#2d3a52', ink: '#d9c27a' });
  deck.sign(['Tonight', 'WEATHER', 'by the Line Four Players'], { at: at(-8.6, yb + 1.6), n, w: 0.9, h: 1.25, style: 'paper', font: 'serif', font2: 'italic' });
  deck.sign(['Ironmonger'], { at: at(-5.5, yb + 2.97, 0.15), n, w: 3.6, h: 0.42, style: 'board', font: 'serif', ground: '#2e3b3a', ink: '#d8cfa8' });
}

// The door's leaf: its own mesh, hinged on its anti side, swinging out over the pavement. open(k), 0 shut to 1 open.
function buildDoor(deck) {
  const g = new Geo({ maxSeg: 8 }), [dx, dw, dh] = DOOR, d0 = dx - dw / 2, yb = PAVE, col = '#2d3a52';
  g.push(shear(SY));
  g.box(d0 + 0.01, yb + 0.01, FRONT + 0.02, d0 + dw - 0.01, yb + dh - 0.01, FRONT + 0.08, col);
  for (const [y0, y1] of [[0.15, 0.95], [1.15, 2.2]]) for (const [x0, x1] of [[0.12, 0.6], [0.7, 1.18]]) g.box(d0 + x0, yb + y0, FRONT + 0.08, d0 + x1, yb + y1, FRONT + 0.1, shade(col, 1.15));
  g.box(d0 + dw - 0.2, yb + 1.0, FRONT + 0.08, d0 + dw - 0.14, yb + 1.08, FRONT + 0.16, '#d9c27a');      // the knob
  g.box(dx - 0.14, yb + 1.45, FRONT + 0.1, dx + 0.14, yb + 1.5, FRONT + 0.12, '#d9c27a');                 // the letter slot
  g.pop();
  const m = g.mesh(deck.lit, deck.frame);
  m.matrixAutoUpdate = false;
  deck.group.add(m);
  // the hinge: a line up the leaf's anti edge, leaning as the set leans
  const base = deck.frame.point(d0 + LEAN * (yb - SY), yb, FRONT + 0.05), top = deck.frame.point(d0 + LEAN * (yb + 2 - SY), yb + 2, FRONT + 0.05);
  const axis = top.clone().sub(base).normalize(), R = new Matrix4(), T = new Matrix4(), Ti = new Matrix4(), q = new Quaternion();
  T.makeTranslation(base.x, base.y, base.z); Ti.makeTranslation(-base.x, -base.y, -base.z);
  return { mesh: m, open(k) { q.setFromAxisAngle(axis, -1.75 * k); R.makeRotationFromQuaternion(q); m.matrix.copy(T).multiply(R).multiply(Ti); m.matrixWorldNeedsUpdate = true; } };
}

// The lamp post: an iron column on a plinth, a ladder bar, a four-sided lantern with a yellow lamp in it. It leans too.
const LANT = PAVE + 3.85;                    // the lantern's middle
function buildLampPost(deck) {
  const b = deck.bucket(POST[0], POST[1], 'set'), g = b.g, [x, z] = POST, iron = '#1e2226', y0 = PAVE;
  g.push(shear(SY));
  g.cyl(x, y0, z, 0.2, 0.17, 0.5, 8, iron, { smooth: false });
  g.cyl(x, y0 + 0.5, z, 0.14, 0.11, 0.12, 8, iron, { smooth: false });
  g.cyl(x, y0 + 0.62, z, 0.085, 0.06, 2.75, 8, iron, { smooth: true });
  for (const y of [1.2, 2.2]) g.cyl(x, y0 + y, z, 0.1, 0.1, 0.06, 8, iron, { smooth: false });
  g.box(x - 0.42, y0 + 3.1, z - 0.025, x + 0.42, y0 + 3.15, z + 0.025, iron);                  // the ladder bar
  g.cyl(x, y0 + 3.37, z, 0.07, 0.16, 0.12, 8, iron, { smooth: false });
  // the lantern: a frame, four panes lit from inside, a roof and a finial
  const h0 = LANT - 0.36, h1 = LANT + 0.3, r0 = 0.15, r1 = 0.24;
  for (let i = 0; i < 4; i++) {
    const a0 = (i / 4) * TAU + Math.PI / 4, a1 = ((i + 1) / 4) * TAU + Math.PI / 4, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    g.quad([x + c0 * r0, h0, z + s0 * r0], [x + c1 * r0, h0, z + s1 * r0], [x + c1 * r1, h1, z + s1 * r1], [x + c0 * r1, h1, z + s0 * r1], '#ffd77a', 5.5);
    g.quad([x + c1 * r0, h0, z + s1 * r0], [x + c0 * r0, h0, z + s0 * r0], [x + c0 * r1, h1, z + s0 * r1], [x + c1 * r1, h1, z + s1 * r1], '#ffd77a', 5.5);
    g.tube([[x + c0 * (r0 + 0.01), h0, z + s0 * (r0 + 0.01)], [x + c0 * (r1 + 0.01), h1, z + s0 * (r1 + 0.01)]], 0.014, 4, iron);
  }
  g.cyl(x, h0 - 0.06, z, 0.12, 0.16, 0.06, 8, iron, { smooth: false });
  g.cyl(x, h1, z, r1 + 0.05, 0.05, 0.22, 4, iron, { smooth: false, phase: Math.PI / 4 });
  g.cyl(x, h1 + 0.22, z, 0.03, 0.0, 0.16, 6, iron, { smooth: false });
  g.pop();
  const lx = x + LEAN * (LANT - SY);
  deck.glow([{ p: [lx, LANT, z], color: LAMPC, power: 5, size: 1.1 }, { p: [lx, LANT, z], color: '#fff0c0', power: 3, size: 0.3 }]);
  deck.lattice({ origin: [lx, LANT, z], spacing: [1, 1], count: [1, 1], color: LAMPC, power: 2.4, reach: 2.2 });
  return [lx, LANT, z];
}

// The stage's house: the painted cloth, the black masking, the fly tower, the rain pipes and the lanterns.
function* buildStageHouse(deck, rng) {
  const b = deck.bucket(0, -10, 'tower'), g = b.g, c = b.c, black = '#0b0b0d', wall = '#16171b';
  // the fly tower's walls and roof, the back wall
  for (const sx of [-1, 1]) g.quad([sx * 12, 0, sx > 0 ? -14 : PZ - 0.3], [sx * 12, 0, sx > 0 ? PZ - 0.3 : -14], [sx * 12, CEIL, sx > 0 ? PZ - 0.3 : -14], [sx * 12, CEIL, sx > 0 ? -14 : PZ - 0.3], wall);
  g.quad([12, 0, -14], [-12, 0, -14], [-12, CEIL, -14], [12, CEIL, -14], wall);
  g.floor(-12, -14, 12, PZ - 0.3, CEIL, '#101114', { down: true });
  // the cloth: an evening sky over a town, painted by people who had only pictures to go on. It hangs plumb.
  const cz = -13.2, cx0 = -11, cx1 = 11, cy0 = SY, cy1 = 13.5;
  const sky = (y) => mixc('#8a9cb4', '#2a3346', smoothstep(cy0 + 4, cy1, y));
  for (let y = cy0; y < cy1 - 0.01; y += 0.75) for (let x = cx0; x < cx1 - 0.01; x += 2) c.quad([x, y, cz], [x + 2, y, cz], [x + 2, y + 0.75, cz], [x, y + 0.75, cz], sky(y + 0.37), 0.12);
  // clouds: lumps of grey with lit tops, as in the old pictures
  for (let i = 0; i < 16; i++) {
    const cx = rng.f(cx0 + 1, cx1 - 1), cy = rng.f(SY + 7.5, cy1 - 0.8), w = rng.f(1.4, 3.6), h = w * rng.f(0.22, 0.36), n = 18;
    const pts = []; for (let k = 0; k < n; k++) { const a = (k / n) * TAU, lump = 1 + 0.18 * Math.sin(a * 5 + i) + 0.12 * Math.sin(a * 9 + i * 2); pts.push([cx + Math.cos(a) * w * lump, cy + Math.max(Math.sin(a), -0.35) * h * lump]); }
    const top = mixc('#c7d0dc', '#9aa8bb', rng()), bot = mixc('#4a5568', '#5c6678', rng());
    for (let k = 0; k < n; k++) { const p0 = pts[k], p1 = pts[(k + 1) % n]; c.tri([cx, cy, cz + 0.01], [p0[0], p0[1], cz + 0.01], [p1[0], p1[1], cz + 0.01], mixc(bot, top, smoothstep(cy - h * 0.4, cy + h, (p0[1] + p1[1]) / 2)), 0.1); }
  }
  // a far roofline with a few lit windows, below the clouds
  let rx = cx0;
  while (rx < cx1) {
    const w = rng.f(1.2, 2.6), h = rng.f(SY + 6.2, SY + 7.6), pitch = rng() < 0.6;
    c.quad([rx, SY, cz + 0.02], [rx + w, SY, cz + 0.02], [rx + w, h, cz + 0.02], [rx, h, cz + 0.02], '#2b3140', 0.05);
    if (pitch) c.tri([rx, h, cz + 0.02], [rx + w, h, cz + 0.02], [rx + w / 2, h + w * 0.35, cz + 0.02], '#2b3140', 0.05);
    for (let k = 0; k < 2; k++) if (rng() < 0.5) { const wx = rx + rng.f(0.2, w - 0.4), wy = h - rng.f(0.4, 1.0); c.quad([wx, wy, cz + 0.03], [wx + 0.18, wy, cz + 0.03], [wx + 0.18, wy + 0.26, cz + 0.03], [wx, wy + 0.26, cz + 0.03], '#ffd9a0', 2.2); }
    rx += w + rng.f(0, 0.3);
  }
  yield 'stage: the cloth';
  // black legs at the sides, borders across the top: velvet, seen from both sides
  for (const lz of [-1.4, -4.8, -8.4, -11.6]) for (const sx of [-1, 1]) {
    const a = sx * (PW + 0.1), e = sx * 11.6;
    c.quad([Math.min(a, e), SY, lz], [Math.max(a, e), SY, lz], [Math.max(a, e), 12.2, lz], [Math.min(a, e), 12.2, lz], black);
  }
  for (const lz of [-1.6, -5.0, -8.6, -11.8]) c.quad([-11.6, PH + 0.6 + (lz < -6 ? 0.8 : 0), lz], [11.6, PH + 0.6 + (lz < -6 ? 0.8 : 0), lz], [11.6, 13.6, lz], [-11.6, 13.6, lz], black);
  // the rain pipes: thirteen, hung DRIFT spinward of the street, each on two rods from the grid; a hose to each from the valve
  const x0 = RAIN[0] + DRIFT - 0.15, x1 = RAIN[1] + DRIFT + 0.15;
  for (let i = 0; i < 13; i++) {
    const z = lerp(RAIN[2] + 0.05, RAIN[3] - 0.05, i / 12);
    g.tube([[x0, TOP + 0.03, z], [x1, TOP + 0.03, z]], 0.03, 6, '#3a3d42');
    for (const x of [x0 + 0.4, x1 - 0.4]) g.box(x - 0.01, TOP + 0.06, z - 0.01, x + 0.01, CEIL, z + 0.01, '#2a2c30', { skip: 'tb' });
    g.tube([[x1, TOP + 0.03, z], [x1 + 0.3, TOP + 0.2, z], [x1 + 1.4, TOP + 0.5, z - 0.3]], 0.025, 5, '#20242a');
    // the drops gathering at the holes catch the light
    const glints = [];
    for (let x = x0 + 0.1; x < x1; x += 0.3) glints.push({ p: [x + rng.f(-0.05, 0.05), TOP - 0.01, z], color: SILVER, power: rng.f(0.3, 0.8), size: 0.05, twinkle: 0.8, phase: rng() });
    deck.glow(glints);
  }
  // the valve and its manifold in the spinward wings, with a gauge
  g.box(9.2, SY, -6.2, 9.8, TOP + 0.6, -5.8, '#2a2d33');
  g.cyl(9.5, SY + 1.4, -5.7, 0.14, 0.14, 0.05, 12, '#c9c4b6', { base: true });
  g.tube([[9.5, TOP + 0.5, -6], [x1 + 1.4, TOP + 0.5, -6]], 0.06, 6, '#20242a');
  yield 'stage: pipes';
  // lanterns: battens over the stage, a row behind the rain (the light that makes it show), booms in the wings
  const lantern = (x, y, z, aim) => {
    g.cyl(x, y - 0.3, z, 0.11, 0.13, 0.36, 8, '#141518', { smooth: false });
    g.box(x - 0.01, y + 0.06, z - 0.01, x + 0.01, y + 0.3, z + 0.01, '#141518');
    deck.glow([{ p: [x + aim[0] * 0.2, y - 0.34 + aim[1] * 0.05, z + aim[2] * 0.2], color: SILVER, power: 1.3, size: 0.13 }]);
  };
  for (const [z, n] of [[-2.2, 9], [-6.2, 9], [-10.6, 11]]) {
    g.tube([[-9, 12.6, z], [9, 12.6, z]], 0.03, 5, '#202226');
    for (let i = 0; i < n; i++) lantern(lerp(-8, 8, i / (n - 1)), 12.6, z, [0, -1, z < -9 ? 1 : 0]);
  }
  for (const sx of [-1, 1]) for (const z of [-3.2, -7.0]) { g.box(sx * 9.2 - 0.03, SY, z - 0.03, sx * 9.2 + 0.03, SY + 6, z + 0.03, '#202226'); for (const y of [2.2, 3.6, 5.0]) lantern(sx * 9.2, SY + y, z, [-sx, 0, 0]); }
  yield 'stage: lanterns';
}

// ---------------------------------------------------------------- the house
// Raked stalls of 22 rows with an aisle down the middle, a low balcony over the back of them on deck 62 with a pillar
// each side of the aisle, a gallery of one row along each side wall, the arch, a dark ceiling with its lamps down.
const rowZ = (r) => ROW0 + r * ROWP;
const rowY = (r) => rake(rowZ(r));
const BROWS = 10, BROW0 = BALC + 0.75, BROWP = 0.95;
const browZ = (r) => BROW0 + r * BROWP, browY = (r) => BSOF + 0.75 + r * 0.36;
const seatXs = () => { const a = []; for (let i = 0; i < 14; i++) { a.push(0.95 + 0.56 * i); a.push(-(0.95 + 0.56 * i)); } return a; };
function* buildHouse(deck, rng) {
  const b = deck.bucket(0, 14, 'house'), g = b.g, f = b.f, c = b.c, wall = HOUSE.walls[0], panel = '#30343f', dark = '#121318';
  // the stalls' floor: a tread for each row, the pit in front, the cross-aisle at the back
  f.floor(-HOUSE_W, LIP, HOUSE_W, rowZ(0) - ROWP / 2, 0, '#2a2725');
  for (let r = 0; r < ROWS; r++) {
    const z0 = rowZ(r) - ROWP / 2, z1 = rowZ(r) + ROWP / 2, y = rowY(r), yp = r ? rowY(r - 1) : 0;
    f.floor(-HOUSE_W, z0, HOUSE_W, z1, y, r % 2 ? '#2f2b29' : '#2c2927');
    g.quad([HOUSE_W, yp, z0], [-HOUSE_W, yp, z0], [-HOUSE_W, y, z0], [HOUSE_W, y, z0], '#1d1b1a');
    // the aisle's carpet, a strip of worn red-brown
    f.floor(-0.62, z0, 0.62, z1, y + 0.004, '#4a3430');
  }
  const zb = rowZ(ROWS - 1) + ROWP / 2, yb = rowY(ROWS - 1);
  f.floor(-HOUSE_W, zb, HOUSE_W, BACK, yb, '#2a2725');
  // walls: dark panels with a dado, a ledge at each deck the house cuts through
  for (const sx of [-1, 1]) {
    const x = sx * HOUSE_W, q = (z0, z1, y0, y1, col, e = 0) => sx > 0 ? g.quad([x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1], col, e) : g.quad([x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0], col, e);
    q(PZ, BACK, -0.1, CEIL, wall);
    for (let z = PZ + 1.5; z < BACK - 0.5; z += 2.4) q(z, z + 1.9, 1.4, 6.6, panel);
    q(PZ, BACK, -0.1, 1.1, HOUSE.dado[0]);
    for (const y of [4, 8, 12]) g.box(Math.min(x, x - sx * 0.12), y - 0.1, PZ, Math.max(x, x - sx * 0.12), y + 0.06, BACK, '#3a3e4a');
  }
  g.quad([-HOUSE_W, 0, BACK], [HOUSE_W, 0, BACK], [HOUSE_W, CEIL, BACK], [-HOUSE_W, CEIL, BACK], wall);
  // the ceiling: a coffered dark field, a ring of small lamps turned right down
  f.floor(-HOUSE_W, PZ, HOUSE_W, BACK, CEIL, HOUSE.ceiling, { down: true });
  for (let z = 1; z < BACK; z += 3.2) g.box(-HOUSE_W, CEIL - 0.35, z - 0.12, HOUSE_W, CEIL, z + 0.12, '#23262e', { skip: 't' });
  for (const x of [-6, -3, 3, 6]) g.box(x - 0.12, CEIL - 0.35, PZ, x + 0.12, CEIL, BACK, '#23262e', { skip: 't' });
  const glimmer = [];
  for (let z = 2.6; z < BACK; z += 3.2) for (const x of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) glimmer.push({ p: [x, CEIL - 0.4, z], color: '#ffcf96', power: 0.35, size: 0.22 });
  deck.glow(glimmer);
  yield 'house: walls';
  // the proscenium wall and its arch: a cream frame with a strawberry line, the company's name over it
  const pz0 = PZ - 0.15, pz1 = PZ + 0.15, fr = 0.75;
  g.quad([-HOUSE_W, 0, pz1], [-PW - fr, 0, pz1], [-PW - fr, CEIL, pz1], [-HOUSE_W, CEIL, pz1], wall);
  g.quad([PW + fr, 0, pz1], [HOUSE_W, 0, pz1], [HOUSE_W, CEIL, pz1], [PW + fr, CEIL, pz1], wall);
  g.quad([-PW - fr, PH + fr, pz1], [PW + fr, PH + fr, pz1], [PW + fr, CEIL, pz1], [-PW - fr, CEIL, pz1], wall);
  for (const sx of [-1, 1]) {
    const a = sx * PW, e = sx * (PW + fr);
    g.box(Math.min(a, e), SY, pz0, Math.max(a, e), PH + fr, pz1 + 0.12, ARCH);
    g.box(Math.min(a, e) + 0.18, SY + 0.3, pz1 + 0.12, Math.max(a, e) - 0.18, PH + fr - 0.18, pz1 + 0.15, ARCH2);
    g.box(sx * (PW + 0.3) - 0.04, SY + 0.6, pz1 + 0.15, sx * (PW + 0.3) + 0.04, PH + 0.3, pz1 + 0.17, GILT, { emit: 0.35 });
    // the house curtain, gathered at each side: deep blue, a lighter band where it was let down and mended
    for (let k = 0; k < 7; k++) { const x = sx * (PW - 0.12 - k * 0.11); c.tube([[x, SY, pz0 - 0.08 - (k % 2) * 0.06], [x - sx * 0.06, PH - 0.3, pz0 - 0.1], [x - sx * 0.1, PH + 0.2, pz0 - 0.1]], 0.07, 5, k === 3 ? '#2f3f66' : '#1f2a48'); }
  }
  g.box(-PW - fr, PH, pz0, PW + fr, PH + fr, pz1 + 0.12, ARCH);
  g.box(-PW + 0.2, PH + 0.3, pz1 + 0.12, PW - 0.2, PH + 0.62, pz1 + 0.15, ARCH2);
  g.box(-PW - 0.3, PH + 0.26, pz1 + 0.15, PW + 0.3, PH + 0.3, pz1 + 0.17, GILT, { emit: 0.35 });
  g.box(-PW - fr, PH + fr - 0.06, pz1 + 0.12, PW + fr, PH + fr, pz1 + 0.2, GILT, { emit: 0.25 });
  for (const sx of [-1, 1]) g.box(sx * (PW + fr) - 0.04, SY, pz1 + 0.12, sx * (PW + fr) + 0.04, PH + fr, pz1 + 0.2, GILT, { emit: 0.25 }).box(sx * PW - 0.03, SY, pz1 + 0.12, sx * PW + 0.03, PH, pz1 + 0.18, STRAW);
  c.quad([-PW, PH - 0.7, pz0 - 0.05], [PW, PH - 0.7, pz0 - 0.05], [PW, PH, pz0 - 0.05], [-PW, PH, pz0 - 0.05], '#1f2a48');
  // the arch's underside, the apron's sides, and the pit's rail
  g.quad([-PW, PH, pz1], [PW, PH, pz1], [PW, PH, pz0], [-PW, PH, pz0], ARCH2);
  for (const sx of [-1, 1]) g.box(Math.min(sx * PW, sx * HOUSE_W), 0, pz1, Math.max(sx * PW, sx * HOUSE_W), SY, LIP, '#141416');
  yield 'house: the arch';
  // the balcony: its rows stepping up toward the back, its front with lanterns hung on it, its underside low over the stalls
  for (let r = 0; r < BROWS; r++) {
    const z0 = browZ(r) - BROWP / 2, z1 = browZ(r) + BROWP / 2, y = browY(r);
    f.floor(-HOUSE_W, z0, HOUSE_W, z1, y, r % 2 ? '#2f2b29' : '#2c2927');
    g.quad([HOUSE_W, r ? browY(r - 1) : y - 0.5, z0], [-HOUSE_W, r ? browY(r - 1) : y - 0.5, z0], [-HOUSE_W, y, z0], [HOUSE_W, y, z0], '#1d1b1a');
  }
  f.floor(-HOUSE_W, browZ(BROWS - 1) + BROWP / 2, HOUSE_W, BACK, browY(BROWS - 1), '#2a2725');
  f.floor(-HOUSE_W, BALC, HOUSE_W, BACK, BSOF, '#5a544c', { down: true });
  for (let z = BALC + 1.4; z < BACK; z += 2.8) g.box(-HOUSE_W, BSOF - 0.16, z - 0.08, HOUSE_W, BSOF, z + 0.08, '#4a4540', { skip: 't' });
  g.box(-HOUSE_W, BSOF, BALC - 0.25, HOUSE_W, BSOF + 1.35, BALC, '#2a2e3a');
  g.box(-HOUSE_W, BSOF + 1.35, BALC - 0.3, HOUSE_W, BSOF + 1.45, BALC + 0.15, '#3c3530');
  for (let x = -HOUSE_W + 0.6; x < HOUSE_W; x += 1.2) g.box(x - 0.5, BSOF + 0.25, BALC - 0.27, x + 0.5, BSOF + 1.1, BALC - 0.25, '#363b4a');
  // the pillars under its front, either side of the aisle
  for (const sx of [-1, 1]) g.box(sx * 1.25 - 0.17, rake(BALC), BALC + 0.05, sx * 1.25 + 0.17, BSOF, BALC + 0.4, '#3a3e4a');
  // lanterns on the balcony front aimed at the stage: these light the actors' faces and, seen through the rain, the rain
  const foh = [];
  g.tube([[-7, BSOF + 1.55, BALC - 0.4], [7, BSOF + 1.55, BALC - 0.4]], 0.03, 5, '#1a1b1e');
  for (let i = 0; i < 12; i++) { const x = lerp(-6.4, 6.4, i / 11); g.cyl(x, BSOF + 1.6, BALC - 0.4, 0.12, 0.12, 0.38, 8, '#141518', { smooth: false }); foh.push({ p: [x, BSOF + 1.66, BALC - 0.62], color: '#dfe8ff', power: 3.2, size: 0.26 }); }
  deck.glow(foh);
  yield 'house: balcony';
  // the side galleries, one row each, on deck 62
  for (const sx of [-1, 1]) {
    const a = sx * HOUSE_W, e = sx * (HOUSE_W - 1.5);
    f.floor(Math.min(a, e), 2.5, Math.max(a, e), BALC, 8.0, '#2a2725');
    g.box(Math.min(a, e), 7.5, 2.5, Math.max(a, e), 8.0, BALC, '#1d1f25');
    g.box(sx * (HOUSE_W - 1.5) - 0.06, 8.0, 2.5, sx * (HOUSE_W - 1.5) + 0.06, 9.0, BALC, '#2a2e3a');
    g.box(sx * (HOUSE_W - 1.5) - 0.1, 9.0, 2.5, sx * (HOUSE_W - 1.5) + 0.1, 9.08, BALC, '#3c3530');
  }
  yield 'house: galleries';
  // lights low down: a step light at every row's end on the aisle, the way out over each door, sconces turned to a glimmer
  const low = [];
  for (let r = 0; r < ROWS; r++) for (const sx of [-1, 1]) low.push({ p: [sx * 0.66, rowY(r) + 0.08, rowZ(r) - 0.4], color: '#ffb873', power: 0.9, size: 0.09 });
  for (let r = 0; r < BROWS; r++) for (const sx of [-1, 1]) low.push({ p: [sx * 0.66, browY(r) + 0.08, browZ(r) - 0.4], color: '#ffb873', power: 0.7, size: 0.09 });
  for (const sx of [-1, 1]) for (let z = 3.5; z < BACK; z += 4.8) low.push({ p: [sx * (HOUSE_W - 0.08), rake(z) + 2.6, z], color: '#ffc98a', power: 0.5, size: 0.3 });
  deck.glow(low);
  for (const sx of [-1, 1]) {
    g.box(sx * HOUSE_W - 0.6, rake(BACK - 1.2), BACK - 0.05, sx * HOUSE_W + (sx > 0 ? -1.8 : 1.8), rake(BACK - 1.2) + 2.2, BACK, '#0c0c0e');
    g.box(sx * (HOUSE_W - 0.3) - 0.04, 1.0, 4.0, sx * (HOUSE_W - 0.3) + 0.04, 3.2, 5.2, '#0c0c0e');
  }
  yield 'house: lights';
  // the seats: tip-up, on iron standards, in a slate cloth that has been patched with what there was
  deck.proto('seat', (gg) => {
    gg.box(-0.25, 0, -0.04, 0.25, 0.37, 0.2, '#1c1d20', { skip: 'bt' });
    gg.tint(1).box(-0.22, 0.37, -0.22, 0.22, 0.45, 0.16, '#ffffff', { skip: 'b' }).box(-0.23, 0.45, 0.16, 0.23, 0.98, 0.28, '#ffffff', { skip: 'b' }).tint(0);
  });
  let t0 = performance.now();
  const seats = [];
  for (let r = 0; r < ROWS; r++) for (const x of seatXs()) {
    seats.push({ x, y: rowY(r), z: rowZ(r), row: r, balc: false });
    deck.put('seat', { p: [x, rowY(r), rowZ(r)], yaw: 0, color: rng() < 0.06 ? rng.pick(SEATS.slice(6)) : rng.pick(SEATS.slice(0, 6)) });
    if (performance.now() - t0 > 4) { yield 'house: seats'; t0 = performance.now(); }
  }
  for (let r = 0; r < BROWS; r++) for (const x of seatXs()) {
    seats.push({ x, y: browY(r), z: browZ(r), row: r, balc: true });
    deck.put('seat', { p: [x, browY(r), browZ(r)], yaw: 0, color: rng.pick(SEATS.slice(0, 6)) });
  }
  // the galleries: a bench each, along the rail
  for (const sx of [-1, 1]) for (let z = 3.0; z < BALC - 0.4; z += 0.6) seats.push({ x: sx * (HOUSE_W - 0.95), y: 8.0, z, gallery: sx });
  for (const sx of [-1, 1]) g.box(sx * (HOUSE_W - 0.75) - 0.2, 8.0, 2.7, sx * (HOUSE_W - 0.75) + 0.2, 8.45, BALC - 0.2, '#2b2420');
  yield 'house: seats';
  return seats;
}

// ---------------------------------------------------------------- who is in
// About five hundred, most of them watching. Not all: a man asleep under his programme, two people whispering, a vat
// hand checking a slate that glows blue, someone eating out of a paper bag, a woman with a baby on her shoulder, people
// late and standing at the back, an usher with a torch. At the stage's lip, children with a hand held out.
function* audience(deck, rng, seats, density) {
  const spots = [], paper = deck.bucket(0, 12, 'house').g, skin = ['#e0b49a', '#c08a6a', '#8a5a40', '#5a3a2a', '#f0cdb4'];
  const fill = (s) => (s.balc ? 0.42 : s.gallery ? 0.5 : s.row < 4 ? 0.9 : 0.7) * Math.min(1, density);
  const odd = [], front = [];
  for (const s of seats) {
    if (rng() > fill(s)) continue;
    if (Math.abs(s.x) < 0.7) continue;
    const p = [s.x + rng.f(-0.03, 0.03), s.y + (s.gallery ? 0.45 : 0.47), s.z + 0.02];
    let yaw = Math.PI + rng.f(-0.12, 0.12);
    if (s.gallery) yaw = Math.PI - s.gallery * 0.5;
    spots.push({ p, sit: true, yaw, color: hush(rng) });
    if (!s.balc && !s.gallery && s.row > 3) odd.push(spots.length - 1);
    if (!s.balc && !s.gallery && s.row < 3 && rng() < 0.12) front.push(p);
  }
  // what some of them are doing instead
  const doing = rng.shuffle ? rng.shuffle(odd.slice()) : odd.slice().sort(() => rng() - 0.5);
  const at = (i) => spots[doing[i]].p;
  // asleep, the programme over his face
  { const p = at(0); spots[doing[0]].yaw = Math.PI; paper.box(p[0] - 0.1, p[1] + 0.68, p[2] - 0.12, p[0] + 0.1, p[1] + 0.95, p[2] - 0.1, '#e8e2d2'); }
  // whispering: two turned to each other
  for (let k = 1; k <= 2; k++) spots[doing[k]].yaw = Math.PI + (k === 1 ? -0.9 : 0.9);
  if (Math.abs(at(1)[2] - at(2)[2]) > 0.1) { at(2)[0] = at(1)[0] + 0.56; at(2)[2] = at(1)[2]; }
  // the vat hand and the slate, blue on his knees, a programme read by a torch, a bag of something
  { const p = at(3); paper.box(p[0] - 0.09, p[1] + 0.1, p[2] - 0.32, p[0] + 0.09, p[1] + 0.12, p[2] - 0.2, '#16202a'); deck.glow([{ p: [p[0], p[1] + 0.14, p[2] - 0.26], color: '#6fb6ff', power: 2.2, size: 0.32 }]); }
  { const p = at(4); paper.box(p[0] - 0.1, p[1] + 0.25, p[2] - 0.33, p[0] + 0.1, p[1] + 0.4, p[2] - 0.31, '#efe8d8'); deck.glow([{ p: [p[0] + 0.06, p[1] + 0.33, p[2] - 0.36], color: '#ffd9a0', power: 1.3, size: 0.18 }]); }
  { const p = at(5); paper.box(p[0] - 0.07, p[1] + 0.12, p[2] - 0.3, p[0] + 0.07, p[1] + 0.3, p[2] - 0.2, '#b89a6a'); }
  // the baby: a small one on a shoulder, looking back at the row behind
  { const p = at(6); spots.push({ p: [p[0] + 0.12, p[1] + 0.6, p[2] + 0.02], child: true, scale: 0.42, yaw: 0.2, color: '#c8c4bc' }); }
  // the late, standing at the back under the balcony; one of them still taking a coat off
  for (let i = 0; i < 9 * density; i++) { const x = rng.sign() * rng.f(1.2, 8.8), z = rng.f(BACK - 3.4, BACK - 0.6); spots.push({ p: [x, rake(z), z], yaw: Math.PI + rng.f(-0.4, 0.4), child: rng() < 0.12, color: hush(rng, 0.85) }); }
  // children along the stage's lip, a hand out toward the rain
  const kids = [];
  for (let x = -6.6; x <= 6.6; x += rng.f(0.5, 1.2)) {
    if (rng() < 0.3 || Math.abs(x) < 0.5) continue;
    const z = LIP + rng.f(0.22, 0.5), s = rng.f(0.9, 1.08);
    spots.push({ p: [x, 0, z], child: true, yaw: Math.PI + rng.f(-0.2, 0.2), scale: s, color: hush(rng, 0.65) });
    if (rng() < 0.75) kids.push([x, z, s, rng.sign()]);
  }
  for (const [x, z, s, side] of kids) {
    const sh = [x + side * 0.12 * s, 0.9 * s, z - 0.02], hand = [x + side * 0.14 * s, 1.14 * s, z - 0.46];
    paper.tube([sh, [lerp(sh[0], hand[0], 0.5), lerp(sh[1], hand[1], 0.5), lerp(sh[2], hand[2], 0.5)], hand], 0.026 * s, 5, rng.pick(['#3e4656', '#46505e', '#3a4250']));
    paper.blob(hand[0], hand[1], hand[2] - 0.02, [0.04, 0.025, 0.05], 0, rng.pick(skin));
  }
  // in the front rows, a few grown-ups with a hand out too, as if to see whether it is wet
  for (const p of front) {
    const side = rng.sign(), sh = [p[0] + side * 0.18, p[1] + 0.52, p[2] - 0.02], hand = [p[0] + side * 0.24, p[1] + 0.8, p[2] - 0.5];
    paper.tube([sh, [lerp(sh[0], hand[0], 0.5), lerp(sh[1], hand[1], 0.45), lerp(sh[2], hand[2], 0.55)], hand], 0.035, 5, rng.pick(['#2c3444', '#3a4252', '#343c4a']));
    paper.blob(hand[0], hand[1], hand[2] - 0.03, [0.045, 0.025, 0.06], 0, rng.pick(skin));
  }
  // an usher with a mop at the lip, for what splashes over it
  spots.push({ p: [-7.7, 0, LIP + 0.55], yaw: Math.PI / 2 + 0.5, color: '#2a2e3a' });
  paper.tube([[-7.45, 0.95, LIP + 0.62], [-7.0, 0.02, LIP + 0.35]], 0.017, 5, '#8a6a44');
  paper.box(-7.12, 0, LIP + 0.2, -6.84, 0.06, LIP + 0.5, '#b8b2a2');
  // a mother kneeling at the lip with the smallest, holding its hand out for it
  spots.push({ p: [-3.3, 0, LIP + 0.85], yaw: Math.PI + 0.3, color: '#4a5a6a' });
  yield 'people: the house';
  // the usher: down the anti side aisle and up again, a torch held low
  const ux = -(HOUSE_W - 0.55), z0 = BACK - 1.2, z1 = 3.0, len = z0 - z1, sp = 0.55, loop = len / sp;
  deck.walkers.push({ p: [ux, rake(z0), z0], yaw: Math.PI, drift: [0, -(rake(z0) - rake(z1)) / loop, -sp, loop], phase: 0.15, color: '#2a2e3a', scale: 1.0 });
  deck.glow([{ p: [ux + 0.25, rake(z0) + 0.95, z0 - 0.3], move: [0, -(rake(z0) - rake(z1)) / loop, -sp], loop, phase: 0.15, color: '#ffe2b0', power: 3.0, size: 0.35 }]);
  deck.people(spots);
  return spots.length;
}

// ---------------------------------------------------------------- the company
// Eight in the rain. A under the lamp, a black umbrella turning; B and C by the lit window under one red umbrella too
// small for both; G at the kerb with a black one tipped into the weather; F at the door with a red one that will not
// stay open; D running across with a coat over the head; E in a pale coat with nothing, standing in it; and the
// smallest of the company stamping in the gutter.
const ACT = {
  A: { p: [-2.25, PAVE, -7.75], yaw: 0.35, color: '#2e3440' },
  B: { p: [0.12, PAVE, -8.3], yaw: 0.3, color: '#5a4a3a' },
  C: { p: [0.66, PAVE, -8.25], yaw: -0.25, color: '#3a4a5a' },
  G: { p: [-5.3, PAVE, -6.95], yaw: -0.9, color: '#3a3430' },
  E: { p: [-0.45, SY, -1.85], yaw: 0.1, color: '#d8d2c2' },
  F: { p: [4.6, PAVE, -8.15], yaw: -0.3, color: '#4a3a4a' },
  K: { p: [STAMP[0], SY - 0.02, STAMP[1]], yaw: 0.4, color: '#d9b23a' },
};
const D_LANE = -1.0, D_X0 = -12, D_X1 = 12, D_SP = 2.3, D_LOOP = (D_X1 - D_X0) / D_SP, D_PH = 0.31;
const dAt = (time) => { const u = ((time / D_LOOP + D_PH) % 1 + 1) % 1; return [D_X0 + (D_X1 - D_X0) * u, u]; };
// an umbrella with its handle at the origin: the shaft 1.12 m up to the crown, the rim 0.22 below it, 0.55 across
const UMB_TOP = 1.12, UMB_R = 0.55;
function umbrellaGeo() {
  const g = new Geo({ maxSeg: 8 }), n = 8, R = UMB_R, top = UMB_TOP, rim = UMB_TOP - 0.22;
  g.cyl(0, 0, 0, 0.009, 0.009, top + 0.08, 5, '#1a1a1c', { smooth: true });
  g.tube([[0, 0.02, 0], [0, -0.07, 0], [0.04, -0.11, 0], [0.08, -0.06, 0]], 0.012, 4, '#3a2a20');
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU, am = (a0 + a1) / 2, sag = 0.94;
    const A = [Math.cos(a0) * R, rim, Math.sin(a0) * R], B = [Math.cos(a1) * R, rim, Math.sin(a1) * R];
    const M = [Math.cos(am) * R * sag, rim + 0.04, Math.sin(am) * R * sag], T = [0, top, 0];
    const k = i % 2 ? '#ffffff' : '#d2d2d2';
    g.tint(1).tri(T, B, M, k).tri(T, M, A, k);
    g.tint(1).tri(T, M, B, '#5a5a5a').tri(T, A, M, '#5a5a5a');
    g.tint(0).cyl(A[0], rim - 0.02, A[2], 0.008, 0.008, 0.03, 4, '#c9c4b6', { smooth: true });
    g.tint(0).tube([[0, top - 0.35, 0], [A[0] * 0.55, rim - 0.05, A[2] * 0.55]], 0.005, 3, '#2a2a2c');
  }
  g.cyl(0, top, 0, 0.012, 0.006, 0.07, 5, '#1a1a1c', { smooth: true });
  return g.build();
}
// a coat held over a head: a ridge and two sides falling to the shoulders, sleeves hanging
function coatGeo() {
  const g = new Geo({ maxSeg: 8 }), c = '#5a4632';
  const r0 = [-0.3, 1.9, -0.05], r1 = [0.3, 1.9, -0.05];
  for (const s of [-1, 1]) {
    const a = [-0.34, 1.42, 0.2 * s], b = [0.34, 1.42, 0.2 * s];
    if (s > 0) g.tint(1).quad(a, b, r1, r0, c).quad(b, a, r0, r1, '#3a2e22'); else g.tint(1).quad(b, a, r0, r1, c).quad(a, b, r1, r0, '#3a2e22');
  }
  g.tint(1).tube([[-0.36, 1.45, 0.22], [-0.4, 1.12, 0.26]], 0.05, 5, c).tube([[0.36, 1.45, 0.22], [0.4, 1.12, 0.26]], 0.05, 5, c);
  return g.build();
}
function buildCompany(deck) {
  const P = [];
  for (const k of ['A', 'B', 'C', 'G', 'E', 'F']) P.push({ p: ACT[k].p, yaw: ACT[k].yaw, color: ACT[k].color });
  P.push({ p: ACT.K.p, yaw: ACT.K.yaw, color: ACT.K.color, child: true, scale: 0.95 });
  deck.people(P);
  deck.pacers.push({ p: [D_X0, SY, D_LANE], yaw: Math.PI / 2, drift: [D_SP, 0, 0, D_LOOP], phase: D_PH, color: '#2a3038', scale: 1.0 });
  // the umbrellas, and the coat over D, as instanced meshes placed every frame
  const items = [{ p: [0, -50, 0], color: '#17171a' }, { p: [0, -50, 0], color: '#a11d24' }, { p: [0, -50, 0], color: '#141417' }, { p: [0, -50, 0], color: '#b0242a' }];
  const m = instances(umbrellaGeo(), deck.prop, items, {})[0];
  const coat = instances(coatGeo(), deck.litDouble, [{ p: [0, -50, 0], color: '#ffffff' }], {})[0];
  m.frustumCulled = false; coat.frustumCulled = false;
  const mat = new Matrix4(), q = new Quaternion(), qa = new Quaternion(), qb = new Quaternion(), qc = new Quaternion(), qd = new Quaternion();
  const s = new Vector3(), pv = new Vector3(), up = new Vector3(), hand = new Vector3();
  const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
  // who: an actor; side: which hand (+1, -1); lean: the shaft tipped in over the head (radians, round the body's
  // front axis); tilt: tipped back (+) or forward (-); spin; open 0..1; size. Sets copy i and canopy out.
  const place = (i, who, side, lean, tilt, spin, open, size, out, lift = 0) => {
    const a = ACT[who];
    qa.setFromAxisAngle(Y, a.yaw);
    hand.set(side * 0.26, 0.9 + lift, 0.05).applyQuaternion(qa).add(pv.set(a.p[0], a.p[1], a.p[2]));
    qb.setFromAxisAngle(Z, side * lean); qc.setFromAxisAngle(X, -tilt); qd.setFromAxisAngle(Y, spin);
    q.copy(qa).multiply(qb).multiply(qc).multiply(qd);
    const r = lerp(0.16, 1, open);
    s.set(size * r, size * lerp(1.1, 1, open), size * r);
    mat.compose(hand, q, s);
    m.setMatrixAt(i, mat);
    up.set(0, UMB_TOP * size, 0).applyQuaternion(q);
    out.set(hand.x + up.x * 0.85, hand.z + up.z * 0.85, open > 0.5 ? UMB_R * size * r : 0, hand.y + up.y);
  };
  const update = (time, U, ft) => {
    // A: turning it slowly, now and then a full spin
    place(0, 'A', 1, 0.24, 0.22 + 0.05 * Math.sin(time * 0.6), time * 0.7 + 2.2 * smoothstep(0.2, 0.9, (time % 11) / 11), 1, 1, U[0], 0.16);
    // B and C: one umbrella too small for two, held by B and tipped toward C, C's far shoulder out in it
    place(1, 'B', 1, -0.05 + 0.04 * Math.sin(time * 0.5), 0.06, time * 0.05, 1, 0.86, U[1], 0.3);
    // G: at the kerb, tipped hard into the weather, as if there were wind
    place(2, 'G', -1, 0.3, -0.5 + 0.06 * Math.sin(time * 1.3), 0.4, 1, 1, U[2], 0.18);
    // F: opens it, it stays a moment, it folds, F shakes it and tries again
    const ph = time % 9, open = smoothstep(0.6, 1.5, ph) * (1 - smoothstep(5.6, 6.3, ph));
    const shake = ph > 6.3 && ph < 8.2 ? 0.12 * Math.sin(ph * 26) : 0;
    place(3, 'F', -1, 0.24 * open, 0.1 * open - 2.2 * (1 - open) + shake, 0, open, 1, U[3], 0.16 * open);
    m.instanceMatrix.needsUpdate = true;
    // E has nothing: the rain lands on E's head and shoulders
    const E = ACT.E.p;
    U[4].set(E[0], E[2], 0.24, E[1] + 1.78);
    // D: running, a coat held over the head; it sheds the rain too
    const [dx, du] = dAt(ft), show = smoothstep(0, 0.04, du) * smoothstep(1, 0.96, du);
    qa.setFromAxisAngle(Y, Math.PI / 2);
    mat.compose(pv.set(dx, SY + 0.025 * Math.abs(Math.sin(ft * 9)) - (1 - show) * 60, D_LANE), qa, s.set(1, 1, 1));
    coat.setMatrixAt(0, mat); coat.instanceMatrix.needsUpdate = true;
    U[5].set(dx, D_LANE, show > 0.5 ? 0.32 : 0, SY + 1.92);
  };
  return { meshes: [m, coat], update };
}

// ---------------------------------------------------------------- the room's shape
// Two boxes each side by the arch, lamps lit in them and people leaning on their gilt rails; a plaster rose in the
// ceiling with a ring of small lamps; and the light that comes off the stage onto five hundred faces.
function buildBoxes(deck, rng) {
  const b = deck.bucket(0, 4, 'house'), g = b.g, spots = [], glows = [];
  for (const sx of [-1, 1]) for (const fy of [3.6, 6.4]) {
    const x0 = sx * HOUSE_W, x1 = sx * (HOUSE_W - 1.15), lo = Math.min(x0, x1), hi = Math.max(x0, x1), z0 = 0.0, z1 = 2.3;
    g.box(lo, fy - 0.3, z0, hi, fy, z1, '#2a2430');
    g.box(lo, fy, z0, hi, fy + 2.3, z0 + 0.05, '#3a2238').box(lo, fy + 2.25, z0, hi, fy + 2.4, z1, '#2a2430');
    g.box(x1 - 0.07, fy - 0.3, z0, x1 + 0.07, fy + 0.85, z1, '#3a3048');
    g.box(x1 - 0.1, fy + 0.85, z0, x1 + 0.1, fy + 0.93, z1, GILT, { emit: 0.3 });
    g.box(x1 - 0.09, fy - 0.26, z0 + 0.1, x1 + 0.09, fy - 0.2, z1 - 0.1, GILT, { emit: 0.3 });
    glows.push({ p: [x0 - sx * 0.25, fy + 1.5, z0 + 0.4], color: '#ffc98a', power: 1.4, size: 0.22 }, { p: [x0 - sx * 0.25, fy + 1.5, z1 - 0.4], color: '#ffc98a', power: 1.4, size: 0.22 });
    for (const z of [0.55, 1.15, 1.75]) if (rng() < 0.8) spots.push({ p: [x0 - sx * 0.55, fy + 0.47, z], sit: true, yaw: Math.atan2(-sx * 0.8, -1), color: hush(rng, 0.7) });
  }
  deck.people(spots); deck.glow(glows);
  // the rose: rings of moulding round a boss, a gilt band, sixteen small lamps
  const cz = 11.5, cy = CEIL - 0.02, n = 40;
  const ring = (r0, r1, y, col, e = 0) => {
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU;
      const p = (r, a) => [Math.cos(a) * r, y, cz + Math.sin(a) * r];
      g.quad(p(r0, a0), p(r0, a1), p(r1, a1), p(r1, a0), col, e); g.quad(p(r0, a1), p(r0, a0), p(r1, a0), p(r1, a1), col, e);
    }
  };
  ring(0, 0.5, cy - 0.25, '#5a5560'); ring(0.5, 1.6, cy - 0.1, '#3e3c46'); ring(1.6, 1.75, cy - 0.14, GILT, 0.3);
  ring(1.75, 3.0, cy - 0.06, '#34333c'); ring(3.0, 3.12, cy - 0.1, GILT, 0.3);
  const lamps = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; lamps.push({ p: [Math.cos(a) * 2.4, cy - 0.12, cz + Math.sin(a) * 2.4], color: '#ffcf96', power: 0.9, size: 0.14 }); }
  deck.glow(lamps);
  // the stage's light thrown back over the house: low and silver onto the faces, falling off toward the back; from
  // above onto heads and shoulders, the balcony's front and the ceiling
  deck.lattice({ origin: [-7.5, 3.2, 0.9], spacing: [3, 1], count: [6, 1], color: SILVER, power: 0.95, reach: 8 });
  deck.lattice({ origin: [-6, 10.5, 4], spacing: [6, 8], count: [3, 2], color: '#9fb2d0', power: 0.5, reach: 9 });
}

// ---------------------------------------------------------------- words
// On the pillars under the balcony, where everyone coming in passes them; over the arch; in the wings, where the crew
// can read them and so can the flight.
function buildWords(deck) {
  const face = [0, 1], wy = rake(21) + 2.3;
  deck.sign(['From the programme', 'An umbrella was a small roof you carried.', 'It folded up. People left them on trains.', 'Ours were made by Line Four out of', 'strawberry-net frames and the old', 'blackout cloth. Do not open them indoors.'],
    { at: [-(HOUSE_W - 0.03), wy, 21], n: [1, 0], w: 1.05, h: 1.0, style: 'paper', font: 'serif', font2: 'italic', head: true });
  deck.sign(['Why the street leans', 'Our rain falls ten metres in 1.6 s and', 'lands 57 cm anti of where it left the', 'pipe. So the street is built leaning', '3 degrees to meet it, and from your', 'seat the rain looks straight.', 'It is not the carpenters.'],
    { at: [HOUSE_W - 0.03, wy, 21], n: [-1, 0], w: 1.05, h: 1.05, style: 'paper', font: 'serif', font2: 'sans', head: true });
  deck.sign(['THE LINE FOUR PLAYERS'], { at: [0, PH + 0.46, PZ + 0.32], n: face, w: 5.2, h: 0.3, style: 'plate', font: 'serif', ground: ARCH2, ink: '#3a2a2c', track: 0.18 });
  // grumbles and jokes, on the side walls at the back, for the ones who come in late
  deck.sign(['Line Six says real rain was warmer.', 'Line Six has not been to Earth either.'], { at: [-(HOUSE_W - 0.03), rake(17.4) + 2.3, 17.4], n: [1, 0], w: 1.7, h: 0.5, style: 'chalk', font: 'hand' });
  deck.sign(['No eggs in the interval.', 'The hens are not in this play.'], { at: [HOUSE_W - 0.03, rake(17.6) + 2.3, 17.6], n: [-1, 0], w: 1.5, h: 0.45, style: 'card', font: 'sans' });
  deck.sign(['Next season', 'A play about the vats?', 'Voted down, 31 to 4.'], { at: [HOUSE_W - 0.03, rake(12) + 2.4, 12], n: [-1, 0], w: 1.2, h: 0.7, style: 'paper', font: 'serif', font2: 'hand', head: true });
  // the way out, green, over each door at the back
  for (const sx of [-1, 1]) deck.sign('WAY OUT', { at: [sx * (HOUSE_W - 1.2), rake(BACK) + 2.45, BACK - 0.04], n: [0, -1], w: 0.8, h: 0.2, style: 'glow', font: 'sans', ground: '#0a2a14', ink: '#5aff8a', glow: 2 });
  // in the wings, on the boom by the valve: the crew's board
  deck.sign(['Rain', 'About 200 litres a night.', 'Every drop goes back to the drum.', 'Counted twice. Keep a copy.', 'It looks straight from the stalls.', 'Leave it.'],
    { at: [9.12, SY + 1.75, -4.4], n: [-1, 0], w: 1.15, h: 1.0, style: 'chalk', font: 'hand', head: true });
  deck.sign(['DO NOT', 'stand under pipe 13', 'it drips after'], { at: [-9.12, SY + 1.7, -3.6], n: [1, 0], w: 0.8, h: 0.55, style: 'card', font: 'cond', head: true });
}

// ---------------------------------------------------------------- the flight
// In at the back of the stalls under the balcony, heads in the dark and the rain far off in the arch; out from under it
// and up into the full height; over the heads and the children at the lip, in through the arch into the rain; round
// the lamp post until the house is ahead through the rain; past the actor with no umbrella; to the door, which opens.
const DOORX = DOOR[0] + LEAN * (PAVE + 1.15 - SY), DOORY = PAVE + 1.15;
const KEYS = [
  { t: 0, p: [0, 4.4, 14.7], look: [0, 3.7, 5.7] },
  { t: 5.5, p: [0.05, 5.0, 12.2], look: [0, 5.2, 3.3] },
  { t: 10.5, p: [0.3, 6.4, 8.8], look: [0, 6.2, 0.5] },
  { t: 15.5, p: [0.5, 7.2, 4.4], look: [-0.4, 5.4, -4] },
  { t: 20, p: [0.3, 5.9, 0.0], look: [-1.3, 4.3, -7] },
  { t: 24.5, p: [-0.7, 4.1, -3.7], look: [-4.2, 4.3, -10.6] },
  { t: 28.5, p: [-1.5, 3.6, -4.6], look: [-5.6, 4.2, -10.2] },
  { t: 33.5, p: [-4.7, 3.3, -4.3], look: [0.2, 3.5, -9.6] },
  { t: 39, p: [-5.0, 3.0, -6.6], look: [-1.8, 2.7, 1.6] },
  { t: 43.5, p: [-1.8, 2.8, -4.5], look: [1.0, 2.5, 3.5] },
  { t: 48.5, p: [2.0, 2.6, -3.4], look: [7.6, 2.4, -6.4] },
  { t: 52.5, p: [DOORX, DOORY + 0.05, -6.4], look: [DOORX, DOORY, -14] },
  { t: 56.5, p: [DOORX, DOORY, -10.05], look: [DOORX, DOORY, -18] },
];
const T_END = 56.5;

export const tansyRain = {
  id: 'tansy-rain',
  title: 'What rain was', drum: 'Tansy', row: 'Herb Row', kind: 'a steady drum', light: 0.0,
  line: 'I keep writing that Tansy is vats and strawberries. Tonight a vat crew did a play with real rain in it, falling ten metres and a little anti, so the street on the stage leans to match. The programme explains umbrellas.',
  tone: '#a9c4ea',
  source: 'sorrel.md (The Long Stage); eating-out.md (Tansy); three-nights 15-canon.js (Tansy); habitat-design.md (heliox)',
  sound: { root: 43, scale: 'aeolian', pad: 0.45, air: 0.12, hum: 0.05, water: 0.9, crowd: 0.1, choir: 0, bells: 0, bright: 0.3 },
  *build(ctx) {
    const frame = makeFrame(1.02, 1400, RD);
    const rng = makeRng('tansyrain'), dens = ctx.density || 1;
    const path = makePath(KEYS, { frame, entryRadius: 0.8, exitRadius: 0.6 });
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'tansyrain', palette: HOUSE,
      light: { level: 0.85, ambPower: 0.14, ambUp: 0.5, ambDown: 0.25, haze: '#1a2233', hazeDensity: 0.004 },
      floor: { shine: 0.3, rough: 0.8, lampGlow: 0.2 }, clock: 'flight',
    });
    yield 'rain: path';
    const rain = yield* rainMesh(deck, rng, dens);
    buildStreet(deck, rain);
    yield 'street';
    yield* buildSet(deck);
    const door = buildDoor(deck);
    const lamp = buildLampPost(deck);
    rain.U.uLampP.value.set(lamp[0], lamp[1], lamp[2]);
    yield 'set: door and lamp';
    yield* buildStageHouse(deck, rng);
    const seats = yield* buildHouse(deck, rng);
    yield* audience(deck, rng, seats, dens);
    const company = buildCompany(deck);
    buildBoxes(deck, rng);
    buildWords(deck);
    yield 'words';
    // light: the stage silver-blue from above and behind, the front rows in its spill, the house nearly dark, the door
    deck.zone({ min: [-9, 0.9, -12.8], max: [9, 12.5, 0.9], soft: 1.6, color: SILVER, power: 0.9, side: 0.55, under: 0.3 });
    deck.zone({ min: [-9, -0.3, 0.9], max: [9, 3.2, 8.5], soft: 3, color: '#8ea4c6', power: 0.2, side: 0.6, under: 0.4 });
    deck.zone({ min: [-HOUSE_W, -0.5, PZ], max: [HOUSE_W, CEIL, BACK], soft: 2, color: '#6a7590', power: 0.08, side: 0.7, under: 0.5 });
    // two small lamps under the balcony, left on over the notices on the pillars, and their glow on the soffit
    deck.lattice({ origin: [-(HOUSE_W - 0.7), BSOF - 0.08, 21], spacing: [2 * (HOUSE_W - 0.7), 1], count: [2, 1], color: '#ffd2a0', power: 0.9, reach: 1.8 });
    deck.glow([-(HOUSE_W - 0.7), HOUSE_W - 0.7].map((x) => ({ p: [x, BSOF - 0.1, 21], color: '#ffd2a0', power: 1.6, size: 0.16 })));
    // the balcony's underside, warm with what the lamps under it and the house's spill give it
    deck.zone({ min: [-HOUSE_W, 2.0, BALC], max: [HOUSE_W, BSOF + 0.1, BACK], soft: 1.5, color: '#b89070', power: 0.1, side: 0.5, under: 1.0 });
    // the wings: a blue working light over the crew's board and the valve; the crew, watching
    deck.lattice({ origin: [8.9, SY + 2.7, -4.6], spacing: [1, 1], count: [1, 1], color: '#a8bcff', power: 1.1, reach: 2.0 });
    deck.glow([{ p: [8.9, SY + 2.7, -4.6], color: '#a8bcff', power: 2.0, size: 0.14 }]);
    deck.people([
      { p: [9.0, SY, -5.3], yaw: -Math.PI / 2 + 0.3, color: '#22262c' },
      { p: [8.7, SY, -3.5], yaw: -Math.PI / 2 - 0.5, color: '#2c2a26' },
      { p: [-9.1, SY, -2.7], yaw: Math.PI / 2 - 0.2, color: '#26282e' },
    ]);
    { const soff = []; for (let z = BALC + 3.2; z < BACK - 0.5; z += 2.8) for (const x of [-7, -4.2, 4.2, 7]) soff.push({ p: [x, BSOF - 0.04, z], color: '#ffc98a', power: 0.7, size: 0.12 }); deck.glow(soff); }
    const d0 = DOOR[0] - DOOR[1] / 2, d1 = DOOR[0] + DOOR[1] / 2;
    const doorZone = { min: [d0 - 0.8, PAVE - 0.2, FRONT - 0.2], max: [d1 + 1.2, PAVE + 2.6, FRONT + 3.0], soft: 1.4, color: DOORC, power: 0, side: 0.9, under: 0.6 };
    const dz = deck.zone(doorZone);
    yield 'light';
    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group);
    scene.add(rain.mesh);
    for (const mm of company.meshes) scene.add(mm);
    const U = rain.U.uUmb.value, doorC = new Color(DOORC);
    let lastOpen = -1;
    const update = (t) => {
      deck.tick(t);
      const time = G.uTime.value;
      company.update(time, U, t);
      const k = smoothstep(T_END - 9.5, T_END - 6.5, t);
      if (Math.abs(k - lastOpen) > 1e-4) {
        lastOpen = k;
        door.open(k);
        doorZone.power = 1.5 * k; deck.rig.setZone(dz, doorZone);
        rain.U.uDoorC.value.set(doorC.r, doorC.g, doorC.b).multiplyScalar(1.4 * k);
      }
    };
    update(0);
    return {
      scene, path, deck, near: 0.1, far: 400,
      look: { exposure: 1.45, bloom: 0.32, threshold: 0.9, saturation: 1.0, vignette: 0.6, contrast: 1.08 },
      portal: { shape: 'rect', width: 1.0, height: 2.0, rim: false, mist: DOORC, mistPower: 4, openFor: 6.5 },
      update,
    };
  },
};
