// Lovage, Herb Row: Farthing Walk, a Low-deck street on deck 31 that has never bid for anything. Lovage auctions its
// high decks and its Hollow hours, spends the rents on a twelve-hour noon, and holds that "a bright home is the
// plainest sign of wealth" (docs/daily-life.md, Light; docs/ashgrove.md, Where they live). Teo Dace grew up "in one of
// the dim flats on a Low deck" here (ashgrove.md). This is a street of those flats, of an evening: an arcade lit like
// a living room, which Lovage calls dim, shops shut, people going by with chairs; round the corner a widening two decks
// high, and in the middle of it one lemon tree in an old tub under a well of white light, lit like the Hollow at noon.
// The whole street is out on its own chairs round it. The week's lemon goes by draw and a picker brings it down with a
// long pole; along the paving the old hands play boules and blame the spin.
//
// y = 0 is the floor of deck 31 (radius 2,880 m). The widening's gallery is deck 32 (y = 4); the well goes up through
// decks 33 and 34 to its lamps at y = 16.
//
// The sums (out/lovage_lemon/sums.mjs prints them):
//   - Weight. g = 0.0572^2 x 2,880 = 9.42 m/s2, 0.961 g. The deck goes round at V = 0.0572 x 2,880 = 164.7 m/s.
//   - The light (daily-life.md, Light). 10 m2 at 10,000 lux for twelve hours costs 4.8 kWh a day, so 0.48 kWh a square
//     metre; full noon is ten times that, 4.8 kWh a square metre a day. The well throws noon on a disc 4.8 m across,
//     18.1 m2, for twelve hours (Lovage's own Hollow holds its noon for twelve): 87 kWh a day. The crown takes the
//     middle of it, 3.7 m across; the ring outside the crown is where the children sit.
//   - Who pays. Homes at the ordinary 200 lux cost about 20 W a head (daily-life.md); this page takes the rest of
//     Lovage to light its homes at about 300, which is 30 W. Keeping to 200 saves 10 W a head, 0.24 kWh a day: 1.1% of
//     a 21.6 kWh wallet, a little under a quarter of a country loaf (1.10). About 360 people on the Walk, its
//     widening and the gallery over it pay for the tree exactly that way: 362 x 0.24 = 87 kWh.
//   - The lemon. The picker hooks one at 3.9 m and a child catches it at 0.6 m: it falls for 0.84 s and, keeping the
//     sideways speed of the crown, which goes round 3.9 m nearer the axis than the floor and so a little slower, lands
//     10.5 cm antispinward of plumb (exact, in the frame that does not turn; (1/3) w g t^3 gives the same). So the
//     catcher holds the basket a hand anti, and the slate says so.
//   - Boules. "Axis flies true, spin sinks, anti floats" (ashgrove.md), so the pitch is laid along the axis. A ball
//     rolled along it does fly true: moving along the axis it is carried round with the floor exactly. A lob does not.
//     Going up it moves toward the axis and runs ahead of the floor; coming down it gives back less than it took. A
//     45 degree lob of 9 m (8.9 m/s, 1.43 s, 2.8 m high) lands 21 cm spinward of its line; at 30 degrees, 8 cm; at 60,
//     half a metre. The same 45 degree lob thrown spinward weighs 8% more and falls 42 cm short; anti, 45 cm long. So the
//     old hands who blame the spin are right, on a high lob, by a hand's width, and wrong on a roll, and the slate by
//     the pitch keeps both scores. The throws below are flown on those equations (lob(), from the true straight line).
//
// Invented here. The docs give Lovage its auctions, its noon, its motto ("Brighter for it", three-nights' 15-canon.js), the
// light's prices, the restaurant Noon and the Low decks' dim flats; everything here is this page's own:
//   - Farthing Walk, its deck, its widening two decks high with a gallery round it, the well and its lamps, the passage
//     between, the street that goes on beyond, and that about 360 people live on it
//   - the lemon tree, its tub, its draw, the picker's pole, the catcher's basket held a hand anti, the vote on the lamps
//     (288 to 31), and that Lovage lights its homes at about 300 lux
//   - boules (the docs have spinball, not boules), its pitch, its slate and its two tallies
//   - the given names on the draw slate (Oda, Bram, Ines, Pell, Wenna, Tam), door numbers, and every other word on a
//     sign: the auction notice for a garden hour on deck 370 and what is chalked across it, the bill for Noon and the
//     Walk's tally under it, the answer chalked under the motto, the table of things not for sale, the slates
//   - the shops along the Walk and their trades, shut for the evening
//   - the ones not joining in: the reader with her back to the tree, the card game, the child asleep across two chairs,
//     Pell's tomatoes at the edge of the light, the couple at the back, Ada's empty chair, and the man at the passage
//     with "87 kays a day. On a tree." chalked beside him
//   - the well's fitters' ladder, its plate (37 lamps at 200 W, lit eleven till eleven: 7.4 kW for twelve hours, about the
//     87 kWh above) and the deck numbers at its joints; the patched ceilings and the old panels on the Walk
import { Scene, ShaderMaterial, Matrix4, Vector3, Vector4, Quaternion, DoubleSide, FrontSide } from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DRUM, DEG } from '../kit/drum.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, NOISE_GLSL, vec3col } from '../kit/mats.js';
import { makeDeck, finish, street, frontage, Run, PALETTES } from '../kit/deck.js';
import { Geo, instances, mixc, shade, fitBounds } from '../kit/geo.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';
import { SKIN } from '../kit/folk.js';

// ---------------------------------------------------------------- measures (flat: x spinward, y up, z toward the back)
const W = DRUM.OMEGA, R = deckRadius(31), GRAV = W * W * R;      // 2,880 m; 9.42 m/s2
const AW = 6;                                     // the Walk (an avenue along x at z = 0): its width
const PX = 3;                                     // the passage from the Walk to the widening: x from -3 to 3
const WX = 12, WZ0 = 7, WZ1 = 30;                 // the widening: x from -12 to 12, z from 7 to 30
const CD = 2.5;                                   // the colonnade under the gallery: its depth
const IX = WX - CD, IZ0 = WZ0 + CD, IZ1 = WZ1 - CD;      // the open middle, two decks high
const HIGH = 7;                                   // its ceiling (deck 33's floor, less the slab)
const TX = 0, TZ = 18.5;                          // the tree
const WELL = 2.5, WELL_TOP = 16;                  // the well's radius, and the lamps at its top
const SHAFT = 2.4, SOFT = 0.7;                    // the disc of noon on the floor: radius, and how soft its edge
const NOON = 11, KIT_NOON = 2.6;                  // its power, against the Walk's lamps at well under one; and on people and things
const CROWN = [TX, 3.3, TZ, 1.85, 1.4];           // the crown: centre x, y, z, radius across, half its height
const RING1 = 3.0, RING2 = 4.35;                  // the two rings of chairs
const PITCH = -6.6, THROW_Z = 10.5, JACK_Z = 19.4;  // the boules pitch, along the axis on the anti side: its line, the throwing ring, the jack
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- the paint: old blue-grey and cream, patched
const FARTHING = {
  ...PALETTES.warm,
  walls: ['#97a3aa', '#a8b1b3', '#d6cdb8', '#8c99a1', '#c6bfab', '#aeb6b3'],
  dado: ['#5c6a72', '#687177', '#787264', '#53606a'],
  trim: ['#384045', '#474d4e', '#585044', '#323a3e'],
  doors: ['#6c878c', '#87705a', '#586d84', '#9d885a', '#786a7c', '#5d7864', '#965e4e', '#4e5e69'],
  awnings: [['#6c878c', '#e1dac6'], ['#965e4e', '#e1dac6'], ['#9d885a', '#e6decb'], ['#586d84', '#dbd4c2'], ['#5d7864', '#e1dac6']],
  signs: [['#384550', '#e4dac4'], ['#e1dac6', '#384045'], ['#4d5d53', '#e7ddc2'], ['#584a3e', '#ede0c4'], ['#3d4a55', '#d9c79a']],
  floor: '#7d817c', strip: '#646866', court: '#a8a494', ceiling: '#c3b9a2', rib: '#d8cfba',
  rooms: ['#b99a6e', '#9aa79a', '#a98a72', '#8f9ea0', '#c4b08e', '#a7988a'],
  lamp: '#ffcb94', window: ['#ffc386', '#ffd29c', '#f4bd7e', '#ffd8a8'], shop: '#ffcc94',
  goods: 0.6,
};
const NOON_COL = '#fff7ec';
const CHAIRS = ['#6c878c', '#965e4e', '#9d885a', '#586d84', '#c9b48a', '#5d7864', '#d8cdb4', '#7d5a48', '#a7a39a', '#8a4f4a', '#4e5e69', '#b98a5a'];
const COATS = ['#5c6670', '#8a8172', '#4f5a52', '#77604a', '#9aa6ad', '#c9563c', '#3f8a7a', '#d7d2c4', '#6a5a7a', '#b5553f', '#e2c14a', '#2f3b45', '#c7a36a', '#a34b86'];

// ---------------------------------------------------------------- things that fall, flown straight in the frame that does not turn
// From flat (x, y, z) with a velocity (spinward, up, along the axis) relative to the floor: where it is tau seconds on.
function launch(p, us, uy, uz) {
  const r0 = R - p[1], a0 = p[0] / R, c = Math.cos(a0), s = Math.sin(a0);
  const x0 = r0 * c, y0 = r0 * s, vx = -s * (W * r0 + us) - c * uy, vy = c * (W * r0 + us) - s * uy;
  return {
    at(tau, out = [0, 0, 0]) { const x = x0 + vx * tau, y = y0 + vy * tau; out[0] = (Math.atan2(y, x) - W * tau) * R; out[1] = R - Math.hypot(x, y); out[2] = p[2] + uz * tau; return out; },
    // the second at which it comes down to height h
    down(h) { const re = R - h, A = vx * vx + vy * vy, B = 2 * (x0 * vx + y0 * vy), C = x0 * x0 + y0 * y0 - re * re; return (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); },
  };
}
// a lob along the axis (+z) from p, at speed v and angle a (degrees)
const lob = (p, v, a) => launch(p, 0, v * Math.sin(a * DEG), v * Math.cos(a * DEG));
const ease = (u) => u * u * (3 - 2 * u);

// ---------------------------------------------------------------- the noon, drawn round
// The deck's light rig can only give a box of light from above (a zone), and its corners show on a floor. The shaft is
// zone 0 (the first the deck is given): chairs, people and the tub take it as it is. The widening's floor and the tree
// are drawn here, and take zone 0 off again and put back a round disc, with the crown's dappled shade on the floor
// under it, and on the tree the depth of leaves above each leaf, light through the leaves seen from below, and the
// well's lamps held in the gloss of the leaves and the wax of the fruit.
const OWN_VERT = /* glsl */`
attribute vec4 aCol; attribute float aEmit;
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec4 vCol; varying float vEmit;
void main() {
  vec3 p = position, n = normal;
  vF = p; vFN = n; vCol = aCol; vEmit = aEmit;
  kBend(p, n);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const NOON_GLSL = /* glsl */`
uniform vec3 uBend; uniform vec4 uShaft; uniform vec3 uNoon; uniform vec4 uCrown; uniform float uCrownH;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec4 vCol; varying float vEmit;
// what the rig's zone 0 (the shaft, as a soft box) gives a surface, so that it can be taken off again
vec3 kZone0(vec3 F, vec3 FN) {
  if (uZoneB[0].w < 0.5) return vec3(0.0);
  vec4 A = uZoneA[0]; float s = uZoneB[0].z, w = uZoneC[0].w * max(F.y - uZoneB[0].x, 0.0);
  float m = smoothstep(A.x - w - s, A.x - w + s, F.x) * smoothstep(A.z + w + s, A.z + w - s, F.x) * smoothstep(A.y - w - s, A.y - w + s, F.z) * smoothstep(A.w + w + s, A.w + w - s, F.z)
          * smoothstep(uZoneB[0].x - s, uZoneB[0].x, F.y) * smoothstep(uZoneB[0].y + s, uZoneB[0].y, F.y);
  return uZoneC[0].rgb * m * mix(uZoneD[0].x, 1.0, max(FN.y, 0.0)) * mix(1.0, uZoneD[0].y, max(-FN.y, 0.0));
}
// the round shaft: 1 inside the disc, falling off past its edge, with a long faint fringe
float kShaft(vec3 F) {
  float d = length(F.xz - uShaft.xy);
  return smoothstep(uShaft.z + uShaft.w, uShaft.z - uShaft.w, d) + 0.06 * exp(-pow(max(d - uShaft.z, 0.0) / 1.7, 2.0));
}
// how deep under the top of the crown a point lies (0 outside it)
float kUnder(vec3 F) {
  vec2 d = (F.xz - uCrown.xz) / uCrown.w; float r2 = dot(d, d);
  if (r2 >= 1.0) return 0.0;
  return max(uCrown.y + uCrownH * sqrt(1.0 - r2) - F.y, 0.0);
}
// the way to the eye, turned into the flat model's frame
vec3 kEyeFlat() {
  vec3 Vw = normalize(cameraPosition - vW);
  float a = uBend.x + vF.x / uBend.z, ca = cos(a), sa = sin(a);
  return vec3(-sa * Vw.x + ca * Vw.y, -ca * Vw.x - sa * Vw.y, Vw.z);
}`;
const floorFrag = (rig) => /* glsl */`
${CLIP_PARS}
${rig.glsl}
${NOISE_GLSL}
${NOON_GLSL}
void main() {
  ${CLIP_FRAG}
  vec2 m = vF.xz;
  float px = max(length(dFdx(m)), length(dFdy(m)));
  vec3 base = vCol.rgb;
  // setts laid in courses along the axis, a joint every 0.3 m round and 0.5 m along, every other course offset
  vec2 q = m / vec2(0.3, 0.5); q.y += 0.5 * mod(floor(q.x), 2.0);
  vec2 id = floor(q), f = fract(q);
  float fine = smoothstep(0.16, 0.03, px);
  base *= 1.0 + fine * (kHash(id) - 0.5) * 0.2;
  base = mix(base, base * vec3(0.82, 0.86, 0.9), fine * step(0.94, kHash(id + 9.7)));
  float e = min(min(f.x, 1.0 - f.x) * 0.3, min(f.y, 1.0 - f.y) * 0.5);
  base *= 1.0 - 0.3 * fine * (1.0 - smoothstep(0.0, 0.01 + px, e));
  base *= 0.88 + 0.24 * kFbm(m * 0.41);
  vec3 FN = vec3(0.0, 1.0, 0.0);
  vec3 L = kLight(vW, kUp(vW), vF, FN) - kZone0(vF, FN);
  float sh = kShaft(vF), cr = length(m - uCrown.xz) / uCrown.w;
  // under the crown the noon comes through in flecks
  float dap = 0.06 + 0.85 * smoothstep(0.5, 0.72, kFbm(m * 2.7 + 3.1));
  sh *= mix(1.0, dap, smoothstep(1.05, 0.82, cr));
  L += uNoon * sh * 0.5;
  gl_FragColor = vec4(kAir(base * L, vW), 1.0);
}`;
const treeFrag = (rig) => /* glsl */`
${CLIP_PARS}
${rig.glsl}
${NOON_GLSL}
uniform float uGloss;
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  if (!gl_FrontFacing) { N = -N; FN = -FN; }
  float kind = vCol.a;                // 0 bark, 0.5 fruit, 0.75 blossom, 1 leaf
  vec3 col = vCol.rgb;
  vec3 L = kLight(vW, N, vF, FN) - kZone0(vF, FN);
  vec3 noon = uNoon * kShaft(vF) * exp(-kUnder(vF) * (kind > 0.9 ? 1.35 : 0.9)) * (kind > 0.9 ? 0.4 : kind > 0.6 ? 0.14 : kind > 0.4 ? 0.22 : 0.45);
  vec3 c = col * (L + noon * (0.16 + 0.84 * max(FN.y, 0.0)) + vEmit);
  // a leaf seen from underneath glows with the light coming through it
  if (kind > 0.9) c += col * vec3(1.0, 1.25, 0.5) * noon * 0.42 * max(-FN.y, 0.0);
  // the well's lamps held in the gloss of a leaf, and in the wax of a lemon
  vec3 H = normalize(kEyeFlat() + vec3(0.0, 1.0, 0.0));
  float h = max(dot(FN, H), 0.0);
  float sp = kind > 0.97 ? pow(h, 90.0) * 0.45 : (kind > 0.4 && kind < 0.6) ? pow(h, 14.0) * 0.35 : 0.0;
  c += noon * sp * uGloss;
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;
// a material of this file's own, lit by the deck's rig and bent to its frame
function ownMaterial(deck, U, frag, extra = {}, side = FrontSide) {
  const f = deck.frame;
  return new ShaderMaterial({
    uniforms: { ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(f.a0, f.z0, f.floorR) }, ...U, ...extra },
    vertexShader: OWN_VERT, fragmentShader: frag(deck.rig), side,
  });
}

// ---------------------------------------------------------------- the tree
// An old lemon in a tub cut down from a vat: a short trunk, four limbs, a round crown of dark glossy leaves with
// lemons ripe and green in it and a little blossom (a lemon flowers and fruits at once). Drawn by treeFrag, above.
// Returns the mesh, and the place of the lemon the picker brings down tonight (drawn on its own, so that it can fall).
const LEMON_AT = [TX - 1.36, 3.9, TZ + 0.98];
function* buildTree(deck, U, rng) {
  const g = new Geo({ maxSeg: 8 }), [cx, cy, cz, rx, ry] = CROWN, bark = '#5d5044', t0 = { t: performance.now() };
  const due = () => performance.now() - t0.t > 4;
  g.tint(0);
  // the trunk, leaning a little, and four limbs out of it
  const base = [TX + 0.05, 0.72, TZ - 0.03], fork = [TX - 0.06, 1.62, TZ + 0.05];
  g.tube([base, [TX, 1.15, TZ], fork], (u) => 0.15 - 0.03 * u, 7, bark);
  const limbs = [];
  for (let i = 0; i < 4; i++) {
    const a = i * TAU / 4 + 0.5 + rng.f(-0.25, 0.25), r1 = rng.f(0.45, 0.62), r2 = rng.f(0.95, 1.2), y1 = rng.f(2.2, 2.5), y2 = rng.f(3.1, 3.8);
    const pts = [fork, [TX + Math.cos(a) * 0.25, 1.95, TZ + Math.sin(a) * 0.25], [TX + Math.cos(a) * r1, y1, TZ + Math.sin(a) * r1], [TX + Math.cos(a + 0.2) * r2, y2, TZ + Math.sin(a + 0.2) * r2]];
    g.tube(pts, (u) => 0.1 - 0.065 * u, 6, shade(bark, rng.f(0.9, 1.1)));
    limbs.push(pts);
  }
  // twigs out of the limbs toward the crown's edge
  for (let i = 0; i < 34; i++) {
    const L = limbs[i % 4], k = 1 + Math.floor(rng() * 3), p = L[k], a = rng() * TAU, len = rng.f(0.4, 0.8);
    g.tube([p, [p[0] + Math.cos(a) * len, p[1] + rng.f(0.2, 0.7), p[2] + Math.sin(a) * len]], (u) => 0.03 - 0.02 * u, 3, shade(bark, 1.08));
  }
  yield 'lemon: limbs';
  // leaves: lanceolate, about 15 cm, mostly turned up to the light. Most near the crown's surface
  const n = Math.round(4400 + 2000 * deck.density), up = new Vector3(), out = new Vector3(), d = new Vector3(), nn = new Vector3(), sd = new Vector3();
  const gaps = [];
  for (let k = 0; k < 7; k++) { const a = rng() * TAU, e = rng.f(0.15, 1.0); gaps.push(new Vector3(Math.cos(a) * Math.sqrt(1 - e * e), e, Math.sin(a) * Math.sqrt(1 - e * e))); }
  for (let i = 0; i < n; i++) {
    const th = rng() * TAU, ph = Math.acos(rng.f(-0.55, 1)), s = 0.5 + 0.5 * Math.pow(rng(), 0.35);
    out.set(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
    const p = [cx + out.x * rx * s, cy + out.y * ry * s, cz + out.z * rx * s];
    if (p[1] < 1.85) continue;
    if (s > 0.74 && gaps.some((q) => q.dot(out) > 0.955) && rng() < 0.92) continue;     // a window into the crown
    nn.set(out.x * 0.5 + rng.f(-0.5, 0.5), 1 + rng.f(-0.35, 0.35), out.z * 0.5 + rng.f(-0.5, 0.5)).normalize();
    d.set(out.x + rng.f(-0.9, 0.9), rng.f(-0.6, 0.5), out.z + rng.f(-0.9, 0.9));
    d.addScaledVector(nn, -d.dot(nn)).normalize();
    sd.crossVectors(nn, d).normalize();
    const L = rng.f(0.12, 0.17), w = L * rng.f(0.36, 0.44);
    const b = [p[0] - d.x * L / 2, p[1] - d.y * L / 2, p[2] - d.z * L / 2], t = [p[0] + d.x * L / 2, p[1] + d.y * L / 2, p[2] + d.z * L / 2];
    const s1 = [p[0] + sd.x * w / 2 - d.x * L * 0.1, p[1] + sd.y * w / 2 - d.y * L * 0.1, p[2] + sd.z * w / 2 - d.z * L * 0.1];
    const s2 = [p[0] - sd.x * w / 2 - d.x * L * 0.1, p[1] - sd.y * w / 2 - d.y * L * 0.1, p[2] - sd.z * w / 2 - d.z * L * 0.1];
    const young = rng() < 0.07, deep = 0.42 + 0.58 * Math.pow((s - 0.5) * 2, 1.4);
    const col = shade(young ? mixc('#55663a', '#6a7a45', rng()) : mixc('#232c25', '#36412f', rng() * rng()), deep);
    g.tint(rng() < 0.12 ? 1 : 0.93);
    const nv = [nn.x, nn.y, nn.z];
    g.tri(b, s2, t, col, 0, nv, nv, nv); g.tri(b, t, s1, col, 0, nv, nv, nv);       // wound to face nn
    if (due()) { yield 'lemon: leaves'; t0.t = performance.now(); }
  }
  yield 'lemon: leaves';
  // the fruit: on the crown's surface, hanging. One in eight still green
  g.tint(0.5);
  const fruit = [];
  for (let i = 0; i < 110 && fruit.length < 54; i++) {
    const th = rng() * TAU, ph = Math.acos(rng.f(-0.6, 0.75)), s = rng.f(0.86, 1.0);
    const p = [cx + Math.sin(ph) * Math.cos(th) * rx * s, cy + Math.cos(ph) * ry * s - 0.06, cz + Math.sin(ph) * Math.sin(th) * rx * s];
    if (p[1] < 2.0 || fruit.some((f) => Math.hypot(f[0] - p[0], f[1] - p[1], f[2] - p[2]) < 0.32) || Math.hypot(p[0] - LEMON_AT[0], p[1] - LEMON_AT[1], p[2] - LEMON_AT[2]) < 0.4) continue;
    fruit.push(p);
    const green = rng() < 0.13, col = green ? mixc('#8ea32a', '#b2b532', rng()) : mixc('#e2a80a', '#eebb18', rng());
    g.tube([[p[0], p[1] + 0.05, p[2]], [p[0], p[1] + 0.14, p[2]]], 0.006, 3, '#4b5a2a');
    g.blob(p[0], p[1], p[2], [0.056, 0.073, 0.056], 1, col, { lump: 0.08, seed: i, shadeBottom: 0.75 });
    g.cyl(p[0], p[1] - 0.085, p[2], 0.015, 0.0, 0.02, 5, col);
    if (due()) { yield 'lemon: fruit'; t0.t = performance.now(); }
  }
  yield 'lemon: fruit';
  // and blossom, white with a flush of purple outside
  g.tint(0.75);
  for (let i = 0; i < 26; i++) {
    const th = rng() * TAU, ph = Math.acos(rng.f(-0.2, 1)), s = rng.f(0.92, 1.03);
    const p = [cx + Math.sin(ph) * Math.cos(th) * rx * s, cy + Math.cos(ph) * ry * s, cz + Math.sin(ph) * Math.sin(th) * rx * s];
    for (let k = 0; k < 5; k++) { const a = k * TAU / 5; g.blob(p[0] + Math.cos(a) * 0.018, p[1] + 0.01, p[2] + Math.sin(a) * 0.018, [0.016, 0.006, 0.016], 0, k % 2 ? '#f6f1ee' : '#efe2ea'); }
  }
  yield 'lemon: blossom';
  const mat = ownMaterial(deck, U, treeFrag, { uGloss: { value: 1 } }, DoubleSide);
  const mesh = g.mesh(mat, deck.frame);
  return { mesh, fruit };
}

// ---------------------------------------------------------------- the widening: a square two decks high off the Walk
// A colonnade round all four sides under a gallery (deck 32), homes behind both, setts on the floor, and in the
// middle of its ceiling the round mouth of the well, lined white, with its lamps at the top.
function* buildWidening(deck, U, rng) {
  const P = deck.pen(new Run(0, 0, 0, 0), 0, 'yard'), g = P.g, pal = deck.pal;
  const cream = '#d9d0ba', grey = '#9aa5aa', post = '#cfc6ae', band = '#6c7e86', soffit = '#a5aaa6';
  // the passage from the Walk: floor, ceiling, walls, a step of worn brass at each end
  P.f.tint(1).floor(-PX, 3, PX, WZ0, 0, pal.floor, { emit: 0.7 }).tint(0);
  g.floor(-PX, 3, PX, WZ0, 3, pal.ceiling, { down: true, emit: 0.2 * deck.glowK });
  g.quad([-PX, 0, WZ0], [-PX, 0, 3], [-PX, 3, 3], [-PX, 3, WZ0], '#a9b2b4').quad([PX, 0, 3], [PX, 0, WZ0], [PX, 3, WZ0], [PX, 3, 3], '#a9b2b4');
  for (const sx of [-1, 1]) g.box(sx * PX - 0.02, 0, 3, sx * PX + 0.02, 1.0, WZ0, '#5c6a72', { skip: 'b' });
  for (const z of [3.02, WZ0 - 0.02]) g.box(-PX, 0, z - 0.06, PX, 0.012, z + 0.06, '#b08d4a', { skip: 'b' });
  // the drum's motto in enamel, and an answer in chalk; the bill for Noon, and the Walk's tally of it
  deck.sign(['Lovage', 'Brighter for it'], { at: [-PX + 0.02, 2.05, 4.3], n: [1, 0], w: 0.9, h: 0.42, style: 'enamel', head: true, ground: '#2f4a6b', ink: '#f1ead8' });
  deck.sign(['Brighter where it counts'], { at: [-PX + 0.02, 1.62, 4.3], n: [1, 0], w: 1.15, h: 0.2, style: 'chalk', ground: '#a9b2b4', ink: '#f7f4ee', font: 'hand' });
  deck.sign(['Noon', 'Seven courses under the sun', 'Tables by auction, Ring One'], { at: [PX - 0.02, 1.75, 5.2], n: [-1, 0], w: 0.7, h: 0.62, style: 'paper', head: true, ground: '#f0e6cf' });
  deck.sign(['From this street, been: 0'], { at: [PX - 0.025, 1.3, 5.2], n: [-1, 0], w: 0.9, h: 0.17, style: 'chalk', ground: '#a9b2b4', ink: '#f7f4ee', font: 'hand' });
  // the floor of the widening, in this file's own shader
  const F = new Geo({ maxSeg: 8 });
  F.tint(1);
  for (let x = -WX; x < WX; x += 2) for (let z = WZ0; z < WZ1; z += 2) F.floor(x, z, x + 2, z + 2, 0, (Math.hypot(x + 1 - TX, z + 1 - TZ) < 5.2) ? '#b3ad9c' : '#a19d90');
  const floorMesh = F.mesh(ownMaterial(deck, U, floorFrag), deck.frame);
  floorMesh.renderOrder = -1;
  yield 'yard: floor';
  // the colonnade: a soffit under the gallery, its slab edge, posts. Then the gallery's rail
  const sides = [[-WX, -IX, WZ0, WZ1], [IX, WX, WZ0, WZ1], [-IX, IX, WZ0, IZ0], [-IX, IX, IZ1, WZ1]];
  for (const [x0, x1, z0, z1] of sides) {
    g.floor(x0, z0, x1, z1, 3.0, soffit, { down: true, emit: 0.1 });
    P.f.tint(1).floor(x0, z0, x1, z1, 4.0, '#8b8a80', { emit: 0.5 }).tint(0);
    g.floor(x0, z0, x1, z1, HIGH, pal.ceiling, { down: true, emit: 0.12 });
  }
  // the slab's edge round the open middle, and the rail on it
  const edge = [[-IX, IZ0, IX, IZ0], [IX, IZ0, IX, IZ1], [IX, IZ1, -IX, IZ1], [-IX, IZ1, -IX, IZ0]];
  for (const [ax, az, bx, bz] of edge) {
    const nx = -Math.sign(bz - az), nz = Math.sign(bx - ax);      // facing into the open middle
    g.quad([ax, 3.0, az], [bx, 3.0, bz], [bx, 4.0, bz], [ax, 4.0, az], cream);
    g.quad([ax + nx * 0.06, 3.0, az + nz * 0.06], [bx + nx * 0.06, 3.0, bz + nz * 0.06], [bx + nx * 0.06, 3.14, bz + nz * 0.06], [ax + nx * 0.06, 3.14, az + nz * 0.06], band);
    const len = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / len, uz = (bz - az) / len, n = Math.round(len / 4.5);
    // the rail: a pipe rail on iron posts, mended in places with whatever there was
    for (let i = 0; i <= n; i++) { const x = ax + ux * len * i / n, z = az + uz * len * i / n; g.box(x - 0.03, 4, z - 0.03, x + 0.03, 5.05, z + 0.03, '#3d4549', { skip: 'b' }); }
    for (const y of [4.45, 5.02]) g.box(Math.min(ax, bx) - 0.025, y - 0.025, Math.min(az, bz) - 0.025, Math.max(ax, bx) + 0.025, y + 0.025, Math.max(az, bz) + 0.025, y > 5 ? '#6b5440' : '#4a5257');
    for (let s = 0.2; s < len - 0.1; s += 0.14) { const x = ax + ux * s, z = az + uz * s; g.box(x - 0.008, 4.0, z - 0.008, x + 0.008, 4.45, z + 0.008, '#4a5257', { skip: 'tb' }); }
    // posts down to the floor, every four and a half metres
    for (let i = 0; i <= n; i++) {
      const x = ax + ux * len * i / n, z = az + uz * len * i / n;
      if (Math.abs(x) < PX + 0.4 && z < IZ0 + 0.1) continue;          // none in the way in
      g.box(x - 0.17, 0, z - 0.17, x + 0.17, 3.0, z + 0.17, post, { skip: 'tb' });
      g.box(x - 0.19, 0, z - 0.19, x + 0.19, 0.42, z + 0.19, band, { skip: 'b' }).box(x - 0.2, 2.82, z - 0.2, x + 0.2, 3.0, z + 0.2, cream, { skip: 't' });
    }
  }
  yield 'yard: colonnade';
  // the ceiling over the open middle, with the well's mouth in it: a fan from the round hole out to the rectangle,
  // with a ray to each corner so that the rectangle's edges come out straight
  const angs = [];
  for (let i = 0; i < 48; i++) angs.push(i * TAU / 48);
  for (const [x, z] of [[IX, IZ0], [IX, IZ1], [-IX, IZ1], [-IX, IZ0]]) angs.push((Math.atan2(z - TZ, x - TX) + TAU) % TAU);
  angs.sort((a, b) => a - b);
  const toEdge = (a) => { const c = Math.cos(a), s = Math.sin(a); let t = 1e9; if (c > 1e-6) t = Math.min(t, (IX - TX) / c); if (c < -1e-6) t = Math.min(t, (-IX - TX) / c); if (s > 1e-6) t = Math.min(t, (IZ1 - TZ) / s); if (s < -1e-6) t = Math.min(t, (IZ0 - TZ) / s); return [TX + c * t, TZ + s * t]; };
  for (let i = 0; i < angs.length; i++) {
    const a = angs[i], b = angs[(i + 1) % angs.length] + (i === angs.length - 1 ? TAU : 0);
    const A = [TX + Math.cos(a) * WELL, TZ + Math.sin(a) * WELL], B = [TX + Math.cos(b) * WELL, TZ + Math.sin(b) * WELL], Ae = toEdge(a), Be = toEdge(b);
    g.quad([A[0], HIGH, A[1]], [Ae[0], HIGH, Ae[1]], [Be[0], HIGH, Be[1]], [B[0], HIGH, B[1]], '#d3c8ae', 0.05);
  }
  // the well: white plaster, brighter toward its lamps, a joint at each deck it passes, and the lamps at its top
  const NW = 40, rows = 9;
  for (let k = 0; k < rows; k++) {
    const y0 = HIGH + (WELL_TOP - HIGH) * k / rows, y1 = HIGH + (WELL_TOP - HIGH) * (k + 1) / rows, e = 0.45 + 2.4 * Math.pow((k + 0.5) / rows, 1.8);
    for (let i = 0; i < NW; i++) {
      const a = i * TAU / NW, b = (i + 1) * TAU / NW, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      g.quad([TX + ca * WELL, y0, TZ + sa * WELL], [TX + cb * WELL, y0, TZ + sb * WELL], [TX + cb * WELL, y1, TZ + sb * WELL], [TX + ca * WELL, y1, TZ + sa * WELL], '#f3eee4', e);
    }
  }
  for (const y of [8, 10, 12, 14]) g.lathe(TX, y - 0.04, TZ, [[WELL - 0.01, 0], [WELL - 0.01, 0.08]], NW, y % 4 ? '#d8d2c4' : '#9c968a', { emit: 0.35 + 0.22 * (y - 8), arc: [TAU, 0] });
  for (let i = 0; i < NW; i++) {      // the well's outside, so that nothing sees into it from the Walk
    const a = i * TAU / NW, b = (i + 1) * TAU / NW, r = WELL + 0.15;
    g.quad([TX + Math.cos(b) * r, HIGH, TZ + Math.sin(b) * r], [TX + Math.cos(a) * r, HIGH, TZ + Math.sin(a) * r], [TX + Math.cos(a) * r, WELL_TOP + 0.1, TZ + Math.sin(a) * r], [TX + Math.cos(b) * r, WELL_TOP + 0.1, TZ + Math.sin(b) * r], '#2c2e30');
  }
  g.lathe(TX, HIGH - 0.22, TZ, [[WELL + 0.32, 0], [WELL, 0.0], [WELL, 0.22]], NW, cream, { emit: 0.25, arc: [TAU, 0] });
  g.lathe(TX, HIGH - 0.24, TZ, [[WELL + 0.34, 0.0], [WELL + 0.34, 0.03]], NW, '#b08d4a', { emit: 0.3, arc: [TAU, 0] });
  // the lamps: a ring of square panels in a dark frame, the well's whole width
  g.floor(TX - WELL, TZ - WELL, TX + WELL, TZ + WELL, WELL_TOP + 0.02, '#3a3d40', { down: true });
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const x = TX + i * 0.66, z = TZ + j * 0.66;
    if (Math.hypot(i * 0.66, j * 0.66) > WELL - 0.3) continue;
    g.floor(x - 0.29, z - 0.29, x + 0.29, z + 0.29, WELL_TOP, '#ffffff', { down: true, emit: 14 });
  }
  P.done();
  yield 'yard: well';
  return { floorMesh };
}

// ---------------------------------------------------------------- things of the street's own
function protos(deck) {
  // a chair carried upside down on someone's head (its seat at the origin, 1.72 m up when stood on a walker's spot)
  deck.proto('carried', (g) => {
    g.at(0.38, 0.14, 0.05).rot('y', Math.PI / 2);
    g.tint(0.3); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * 0.18 - 0.02, 0, sz * 0.18 - 0.02, sx * 0.18 + 0.02, 0.44, sz * 0.18 + 0.02, '#7a5c40', { skip: 'tb' });
    g.box(-0.2, 0.48, 0.17, -0.16, 0.92, 0.21, '#7a5c40').box(0.16, 0.48, 0.17, 0.2, 0.92, 0.21, '#7a5c40');
    g.tint(1).box(-0.21, 0.44, -0.21, 0.21, 0.48, 0.21, '#ffffff').box(-0.16, 0.6, 0.18, 0.16, 0.69, 0.2, '#ffffff').box(-0.16, 0.79, 0.18, 0.16, 0.9, 0.2, '#ffffff').tint(0);
    g.pop().pop();
  });
  // a basket for the lemon, held out in two hands
  deck.proto('basket', (g) => { g.tint(1).cyl(0, -0.12, 0, 0.11, 0.16, 0.13, 10, '#ffffff', { smooth: false }).tint(0); g.cyl(0, 0.0, 0, 0.165, 0.165, 0.015, 10, '#8a6a42', { smooth: false }); g.tube([[-0.15, 0.0, 0], [0, 0.17, 0], [0.15, 0.0, 0]], 0.008, 3, '#8a6a42'); });
  // an open book on a lap, a pram, a teapot
  deck.proto('book', (g) => { g.tint(1).quad([-0.13, 0, -0.09], [0, -0.025, -0.09], [0, -0.025, 0.09], [-0.13, 0, 0.09], '#ffffff').quad([0, -0.025, -0.09], [0.13, 0, -0.09], [0.13, 0, 0.09], [0, -0.025, 0.09], '#ffffff').tint(0); g.quad([-0.12, 0.004, -0.08], [-0.005, -0.02, -0.08], [-0.005, -0.02, 0.08], [-0.12, 0.004, 0.08], '#efe8d6', 0.1).quad([0.005, -0.02, -0.08], [0.12, 0.004, -0.08], [0.12, 0.004, 0.08], [0.005, -0.02, 0.08], '#efe8d6', 0.1); });
  deck.proto('pram', (g) => {
    g.tint(1).box(-0.42, 0.42, -0.24, 0.42, 0.78, 0.24, '#ffffff').tint(0.6).blob(0.3, 0.8, 0, [0.16, 0.28, 0.25], 0, '#ffffff').tint(0);
    for (const x of [-0.3, 0.3]) for (const z of [-0.26, 0.26]) g.rot('x', Math.PI / 2).cyl(x, z - 0.02, -0.16, 0.16, 0.16, 0.04, 10, '#2f3134', { base: true }).pop();
    g.tube([[-0.42, 0.78, 0], [-0.62, 1.02, 0]], 0.015, 4, '#5a5a5a').box(-0.64, 1.0, -0.24, -0.6, 1.04, 0.24, '#3a3b3c');
  });
  deck.proto('teapot', (g) => { g.tint(1).blob(0, 0.08, 0, [0.09, 0.075, 0.09], 1, '#ffffff', { shadeBottom: 0.8 }).tint(0); g.tube([[0.07, 0.07, 0], [0.13, 0.13, 0]], 0.012, 4, '#d9d2c2'); g.cyl(0, 0.15, 0, 0.03, 0.02, 0.02, 6, '#d9d2c2'); });
  deck.proto('cup', (g) => { g.tint(1).cyl(0, 0, 0, 0.035, 0.042, 0.075, 7, '#ffffff', { top: '#6b4a32' }).tint(0); });
  // a garden of old things: a rack of pots, a cardboard box of shoes
  deck.proto('box', (g) => { g.tint(1).box(-0.25, 0, -0.18, 0.25, 0.28, 0.18, '#ffffff', { top: '#6b5a48' }).tint(0); });
}
// a boule (steel) and the jack (wood, painted lemon yellow, of course), and the lemon itself, to be moved by hand
function balls() {
  const steel = new Geo(); steel.blob(0, 0, 0, 0.052, 1, '#dfe4e8', { shadeBottom: 0.55, emit: 0.7 });
  const jack = new Geo(); jack.blob(0, 0, 0, 0.022, 1, '#f2cc2a', { shadeBottom: 0.7, emit: 0.5 });
  const lemon = new Geo(); lemon.tube([[0, 0.05, 0], [0, 0.1, 0]], 0.006, 3, '#4b5a2a').blob(0, 0, 0, [0.056, 0.073, 0.056], 1, '#eab414', { lump: 0.08, seed: 3, shadeBottom: 0.75, emit: 0.35 }).cyl(0, -0.085, 0, 0.015, 0, 0.02, 5, '#eab414');
  // the picker's pole: four metres of light tube with a wire cup at the top. Origin at the hands, pointing up +y
  const pole = new Geo(); pole.cyl(0, -0.5, 0, 0.018, 0.014, 4.05, 5, '#6f5f44', { cap: false }).cyl(0, 3.55, 0, 0.024, 0.024, 0.03, 6, '#2e2e2c');
  for (let k = 0; k < 6; k++) { const a = k * TAU / 6; pole.tube([[0, 3.56, 0], [Math.cos(a) * 0.07, 3.68, Math.sin(a) * 0.07], [Math.cos(a) * 0.08, 3.74, Math.sin(a) * 0.08]], 0.005, 3, '#3a3a37'); }
  return { steel: steel.build(), jack: jack.build(), lemon: lemon.build(), pole: pole.build() };
}

// ---------------------------------------------------------------- what moves by the flight's clock
// Boules: thrown from the ring at THROW_Z toward the jack, along the axis. A lob is flown on lob() (it comes down a
// little spinward of its line, by the sums in the header) and runs on a few centimetres; a roll goes straight.
const THROWS = [
  { t: 11.5, roll: true }, { t: 19.0, a: 58 }, { t: 24.6, roll: true }, { t: 43.3, a: 42 },
];
const HAND = [PITCH, 0.82, THROW_Z + 0.3], BALL_R = 0.052;
for (const th of THROWS) {
  if (th.roll) { th.v = 3.0; th.dec = 0.48; th.T = th.v / th.dec; continue; }
  // the speed that carries the ball to the jack's distance along the axis
  let lo = 2, hi = 20;
  for (let i = 0; i < 50; i++) { const v = (lo + hi) / 2, f = lob(HAND, v, th.a); if (f.at(f.down(BALL_R))[2] < JACK_Z - 0.25) lo = v; else hi = v; }
  th.fly = lob(HAND, lo, th.a); th.T = th.fly.down(BALL_R); th.land = th.fly.at(th.T);
}
// two boules already down by the jack, from earlier ends
const RESTING = [[PITCH - 0.31, BALL_R, JACK_Z + 0.52], [PITCH + 0.44, BALL_R, JACK_Z - 0.64], [PITCH + 0.12, BALL_R, JACK_Z + 0.95]];
function ballAt(th, t, out) {
  const s = t - th.t;
  if (s < -7) { out[0] = PITCH; out[1] = -3; out[2] = THROW_Z; return out; }          // in someone's pocket
  if (s < 0) { out[0] = HAND[0]; out[1] = HAND[1]; out[2] = HAND[2]; return out; }   // in the thrower's hand
  if (th.roll) { const u = Math.min(s, th.T); out[0] = PITCH; out[1] = BALL_R; out[2] = HAND[2] + th.v * u - 0.5 * th.dec * u * u; return out; }
  if (s < th.T) return th.fly.at(s, out);
  const u = ease(clamp((s - th.T) / 0.7, 0, 1));                                       // a short run on
  out[0] = th.land[0]; out[1] = BALL_R; out[2] = th.land[2] + 0.32 * u; return out;
}
// The lemon. The picker's pole hunts for it, takes it at T_HOOK, and it falls to a basket held a hand anti.
const T_HOOK = 28.9, CATCH_Y = 0.6, BIG = 1.3;        // the lemon that falls is drawn a third larger than life, to be seen
const DROP = launch(LEMON_AT, 0, 0, 0), T_FALL = DROP.down(CATCH_Y), CAUGHT = DROP.at(T_FALL);
const PICKER = [LEMON_AT[0] - 1.42, 1.32, LEMON_AT[2] + 1.05];       // the picker's hands
function cupAt(t, out) {
  const s = t - T_HOOK, hunt = 1 - smoothstep(-2.6, -0.7, s), back = smoothstep(0.15, 1.6, s);
  out[0] = LEMON_AT[0] + 0.26 * Math.sin(t * 0.9) * hunt - 0.35 * back;
  out[1] = LEMON_AT[1] + 0.06 + 0.12 * Math.cos(t * 0.7) * hunt - 0.55 * back + 0.05 * Math.exp(-((s + 0.15) ** 2) / 0.01);
  out[2] = LEMON_AT[2] + 0.2 * Math.cos(t * 1.1) * hunt + 0.25 * back;
  return out;
}
function motion(deck, geos) {
  const f = deck.frame, list = [];
  const make = (geo, n, mat) => { const items = []; for (let i = 0; i < n; i++) items.push({ p: [TX, -3, TZ] }); const ms = instances(geo, mat, items, { frame: f, cell: 1e5 }); for (const m of ms) { m.frustumCulled = false; list.push(m); } return ms[0]; };
  const steel = make(geos.steel, THROWS.length + RESTING.length, deck.prop), jack = make(geos.jack, 1, deck.prop);
  const lemon = make(geos.lemon, 1, deck.prop), pole = make(geos.pole, 1, deck.prop);
  const M = new Matrix4(), Q = new Quaternion(), S = new Vector3(1, 1, 1), V = new Vector3(), Y = new Vector3(0, 1, 0), D = new Vector3(), at = [0, 0, 0], cup = [0, 0, 0];
  const put = (mesh, i, p, q = Q.identity(), k = 1) => { mesh.setMatrixAt(i, M.compose(V.set(p[0], p[1], p[2]), q, S.setScalar(k))); };
  put(jack, 0, [PITCH + 0.02, 0.018, JACK_Z]); jack.instanceMatrix.needsUpdate = true;
  return {
    meshes: list,
    update(t) {
      THROWS.forEach((th, i) => put(steel, i, ballAt(th, t, at)));
      RESTING.forEach((p, i) => put(steel, THROWS.length + i, p));
      steel.instanceMatrix.needsUpdate = true;
      // the lemon: on its stalk, a nudge as the cup takes it, the fall, the basket
      const s = t - T_HOOK;
      if (s < 0) { const k = 0.012 * Math.exp(-((s + 0.2) ** 2) / 0.04); put(lemon, 0, [LEMON_AT[0] + k, LEMON_AT[1], LEMON_AT[2]], Q.identity(), BIG); }
      else if (s < T_FALL) put(lemon, 0, DROP.at(s, at), Q.identity(), BIG);
      else put(lemon, 0, [CAUGHT[0], CATCH_Y - 0.05 * smoothstep(T_FALL, T_FALL + 0.3, s), CAUGHT[2]], Q.identity(), BIG);
      lemon.instanceMatrix.needsUpdate = true;
      // the pole: its cup where cupAt says, its foot toward the picker's hands
      cupAt(t, cup); D.set(cup[0] - PICKER[0], cup[1] - PICKER[1], cup[2] - PICKER[2]).normalize();
      Q.setFromUnitVectors(Y, D);
      put(pole, 0, [cup[0] - D.x * 3.66, cup[1] - D.y * 3.66, cup[2] - D.z * 3.66], Q);
      pole.instanceMatrix.needsUpdate = true;
    },
  };
}

// ---------------------------------------------------------------- the street out on its chairs
// Most of the Walk sits round the tree; not everyone is joining in. Each odd one is placed by hand, where the flight
// passes them: a reader with her back to the tree, a card game, a child asleep across two chairs, somebody's
// seedlings crowded to the edge of the light, a couple at the back having it out, a good chair kept empty, and at the
// passage one man who thinks the whole thing a waste of light.
function* furnish(deck, rng) {
  const people = [], seat = { chair: 0.47, armchair: 0.44, stool: 0.48, bench: 0.45 };
  const coat = () => rng.pick(COATS);
  const near = (x, z, list, d) => list.some((q) => Math.hypot(q[0] - x, q[1] - z) < d);
  const ring = (r, th) => [TX + Math.sin(th) * r, TZ + Math.cos(th) * r];
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);          // the yaw that turns a figure to look at (tx, tz)
  const READ = 4.45, ADA = 4.0, SEED = [2.75, 3.55];
  const keepOut = [[PICKER[0], PICKER[2]], [CAUGHT[0], CAUGHT[2]], ring(3.9, READ), ring(RING1, ADA)];
  deck.proto('seedling', (g) => { g.cyl(0, 0, 0, 0.055, 0.07, 0.1, 7, '#a8603e', { top: '#3e3328' }); g.tint(1); for (let k = 0; k < 3; k++) g.blob(Math.cos(k * 2.1) * 0.025, 0.13 + k * 0.012, Math.sin(k * 2.1) * 0.025, [0.03, 0.012, 0.022], 0, '#ffffff'); g.tint(0); });
  deck.proto('sleeper', (g) => { g.tint(1).blob(0, 0.56, 0, [0.42, 0.1, 0.19], 1, '#ffffff', { lump: 0.15, seed: 2 }).tint(0); g.blob(0.47, 0.6, 0.02, 0.085, 1, '#9a6a48'); g.blob(0.5, 0.65, 0.02, [0.09, 0.05, 0.09], 1, '#3b2c22'); g.box(-0.5, 0.5, -0.08, -0.4, 0.58, 0.08, '#5a4636'); });
  deck.proto('stake', (g) => { g.box(-0.012, 0, -0.012, 0.012, 0.46, 0.012, '#8a6a42'); });
  deck.proto('cards', (g) => { for (let k = 0; k < 5; k++) g.box(-0.2 + k * 0.09, 0, -0.03 + (k % 2) * 0.05, -0.14 + k * 0.09, 0.004, 0.06 + (k % 2) * 0.05, k === 2 ? '#c23b2e' : '#f3eee2'); g.box(-0.05, 0, -0.18, 0.05, 0.03, -0.12, '#efe8d8'); });
  // the tub: staves of an old vat, one of them new, two iron hoops, a rim to lean on, and the grit the tree stands in
  const P = deck.pen(new Run(0, 0, 0, 0), 0, 'yard'), g = P.g;
  for (let i = 0; i < 28; i++) {
    const a = i * TAU / 28, b = (i + 1) * TAU / 28, r = 1.0, col = i === 9 ? '#a98a62' : i % 2 ? '#6e5038' : '#7a5a3e';
    g.quad([TX + Math.cos(b) * r, 0, TZ + Math.sin(b) * r], [TX + Math.cos(a) * r, 0, TZ + Math.sin(a) * r], [TX + Math.cos(a) * r, 0.78, TZ + Math.sin(a) * r], [TX + Math.cos(b) * r, 0.78, TZ + Math.sin(b) * r], col);
  }
  for (const y of [0.14, 0.6]) g.lathe(TX, y, TZ, [[1.012, 0], [1.012, 0.07]], 28, '#3c3b39');
  g.lathe(TX, 0.78, TZ, [[1.04, 0], [1.04, 0.05], [0.9, 0.05], [0.9, 0.0]], 28, '#8f7457');
  g.cyl(TX, 0.6, TZ, 0.9, 0.9, 0.15, 24, '#4c463f', { top: '#57504a' });
  // the boules pitch: a strip of grit along the axis, its edges chalked, a ring to throw from
  g.floor(PITCH - 1.1, THROW_Z - 1.0, PITCH + 1.1, JACK_Z + 2.4, 0.012, '#8e8271', { emit: 0.2 });
  for (const x of [PITCH - 1.1, PITCH + 1.1]) g.box(x - 0.02, 0.012, THROW_Z - 1.0, x + 0.02, 0.016, JACK_Z + 2.4, '#e6e1d4', { skip: 'b' });
  g.lathe(PITCH, 0.014, THROW_Z + 0.25, [[0.27, 0], [0.25, 0]], 20, '#e6e1d4', { arc: [TAU, 0] });
  P.done();
  // the slates: the light's and the draw's on easels facing the way in, and the pitch's by the throwing ring
  const easel = (x, z, yaw, lines, w = 1.2, h = 0.98) => {
    const n = [-Math.sin(yaw), -Math.cos(yaw)];
    deck.put('noticeboard', { p: [x, 0, z], yaw, color: '#5f4630' });
    deck.sign(lines, { at: [x + n[0] * 0.035, 1.375, z + n[1] * 0.035], n, w, h, style: 'chalk', head: true });
    return n;
  };
  easel(-1.7, 12.5, -0.3, ['The lemon', 'This week: Oda, at 22', 'Next: Bram, Ines, Pell,', 'Wenna, Tam', 'Catchers stand a hand anti']);
  const nt = easel(2.3, 12.4, 0.3, ['The tree', 'Noon, twelve hours a day', '87 kays a day between us', '0.24 each, out of 21.6', 'Homes at 200 lux, by vote,', '288 to 31']);
  deck.sign(['Some of us', 'read'], { at: [2.3 + nt[0] * 0.036, 0.62, 12.4 + nt[1] * 0.036], n: nt, w: 0.5, h: 0.26, style: 'chalk', ground: '#5f4630', ink: '#efe8d8' });
  const bx = PITCH - 1.6, bz = THROW_Z + 2.2, by = -0.9, nb = easel(bx, bz, by, ['Boules', 'Along the axis only', 'Tonight: Walk 7, Gallery 5', 'Ends lost to', ''], 1.2, 0.98);
  // the excuse, written and crossed out, and what was written under it
  const tb = [nb[1], -nb[0]], sx = bx + nb[0] * 0.05 - tb[0] * 0.2, sz = bz + nb[1] * 0.05 - tb[1] * 0.2;
  deck.sign(['Spin'], { at: [sx, 1.03, sz], n: nb, w: 0.36, h: 0.17, style: 'chalk', ground: '#2c3330', ink: '#f2eee2', font: 'hand' });
  deck.sign(['the floor'], { at: [sx + tb[0] * 0.42, 1.03, sz + tb[1] * 0.42], n: nb, w: 0.42, h: 0.17, style: 'chalk', ground: '#2c3330', ink: '#f2eee2', font: 'hand' });
  const P2 = deck.pen(new Run(0, 0, 0, 0), 0, 'yard'), off = nb.map((v) => v * 0.02);
  P2.g.tube([[sx - tb[0] * 0.2 + off[0], 1.0, sz - tb[1] * 0.2 + off[1]], [sx + tb[0] * 0.2 + off[0], 1.07, sz + tb[1] * 0.2 + off[1]]], 0.009, 4, '#f2eee2');
  P2.done();
  // two rings of chairs, none of them matching, and someone in most. Those nearest the catch turn to watch it
  [[RING1, 12, 0.86], [RING2, 17, 0.74]].forEach(([r, n, full], k) => {
    for (let i = 0; i < n; i++) {
      const th = (i + 0.5 * k + rng.f(-0.18, 0.18)) * TAU / n, [x, z] = ring(r, th);
      if (near(x, z, keepOut, 0.8) || !deck.clear(x, 1.0, z, 0.9) || Math.abs(x - PITCH) < 1.6) continue;
      const kind = rng() < 0.16 ? 'armchair' : rng() < 0.12 ? 'stool' : 'chair', col = rng.pick(CHAIRS);
      deck.put(kind, { p: [x, 0, z], yaw: th + rng.f(-0.2, 0.2), color: col, scale: kind === 'armchair' ? 0.92 : 1 });
      if (rng() > full) continue;
      const [px, pz] = ring(r - (kind === 'armchair' ? 0.02 : 0.05), th), watch = Math.hypot(px - CAUGHT[0], pz - CAUGHT[2]) < 2.6;
      people.push({ p: [px, seat[kind], pz], sit: true, yaw: watch ? face(px, pz, CAUGHT[0], CAUGHT[2]) : th + Math.PI + rng.f(-0.3, 0.3), color: coat() });
      const odd = rng();
      if (odd < 0.1) deck.put('book', { p: [px - Math.sin(th) * 0.28, seat[kind] + 0.2, pz - Math.cos(th) * 0.28], yaw: th, color: rng.pick(['#7e3f33', '#3f6f73', '#51627a', '#b98a3a']) });
      else if (odd < 0.18) deck.put('cup', { p: [x + Math.cos(th) * 0.35, 0, z - Math.sin(th) * 0.35], yaw: 0, color: '#e9e2d2' });
    }
  });
  // children on the floor in the bright ring between the tub and the front row
  for (const [th, r] of [[0.4, 1.95], [0.95, 2.1], [2.2, 1.9], [2.35, 2.25], [3.95, 2.0], [4.3, 2.15], [5.5, 1.9]]) {
    const [x, z] = ring(r, th);
    if (near(x, z, keepOut, 0.6)) continue;
    people.push({ p: [x, 0.0, z], sit: true, child: true, yaw: th + Math.PI + rng.f(-0.6, 0.6), color: coat() });
  }
  // the picker, the catcher with the basket held out a hand anti of plumb
  const toL = face(PICKER[0], PICKER[2], LEMON_AT[0], LEMON_AT[2]);
  people.push({ p: [PICKER[0] - Math.sin(toL) * 0.3, 0, PICKER[2] - Math.cos(toL) * 0.3], yaw: toL, color: '#3f8a7a' });
  const out = [CAUGHT[0] - TX, CAUGHT[2] - TZ], ol = Math.hypot(out[0], out[1]);
  people.push({ p: [CAUGHT[0] + out[0] / ol * 0.3, 0, CAUGHT[2] + out[1] / ol * 0.3], child: true, yaw: Math.atan2(-out[0], -out[1]), color: '#e2c14a' });
  deck.put('basket', { p: [CAUGHT[0], CATCH_Y, CAUGHT[2]], yaw: 0.3, color: '#b39066' });
  yield 'lemon: chairs';
  // the reader, her back to the tree, using its light
  { const [x, z] = ring(3.9, READ); deck.put('chair', { p: [x, 0, z], yaw: READ + Math.PI, color: '#6c878c' }); const [px, pz] = ring(3.95, READ);
    people.push({ p: [px, 0.47, pz], sit: true, yaw: READ, color: '#a34b86' }); deck.put('book', { p: [px + Math.sin(READ) * 0.28, 0.67, pz + Math.cos(READ) * 0.28], yaw: READ + Math.PI, color: '#3f6f73' }); }
  // Ada's chair: the good one, kept
  { const [x, z] = ring(RING1, ADA); deck.put('armchair', { p: [x, 0, z], yaw: ADA, color: '#7d3f3a', scale: 0.95 });
    deck.sign(['Ada\'s chair', 'Back Sunday'], { at: [x + Math.sin(ADA) * 0.02, 0.62, z + Math.cos(ADA) * 0.02], n: [Math.sin(ADA), Math.cos(ADA)], w: 0.36, h: 0.17, style: 'card', head: true }); }
  // somebody's seedlings, as near the light as they dare
  for (let k = 0; k < 15; k++) { const th = SEED[0] + (SEED[1] - SEED[0]) * (k % 8) / 7.5, [x, z] = ring(k < 8 ? 2.48 : 2.64, th + (k < 8 ? 0 : 0.05)); deck.put('seedling', { p: [x, 0, z], yaw: k, color: k % 3 ? '#5f8a3a' : '#71963f' }); }
  { const [x, z] = ring(2.86, (SEED[0] + SEED[1]) / 2); const n = [Math.sin((SEED[0] + SEED[1]) / 2), Math.cos((SEED[0] + SEED[1]) / 2)];
    deck.put('stake', { p: [x, 0, z], yaw: 0, color: '#8a6a42' });
    deck.sign(['Pell\'s tomatoes', 'Only the edge', 'Only till they\'re up'], { at: [x + n[0] * 0.02, 0.36, z + n[1] * 0.02], n, w: 0.4, h: 0.2, style: 'card', head: true }); }
  // a card game on the spin side, its own table and chairs
  { const cx = 5.3, cz = 22.9; deck.put('tableRound', { p: [cx, 0, cz], yaw: 0, color: '#b79c76' }); deck.put('cards', { p: [cx, 0.755, cz], yaw: 0.4, color: '#ffffff' });
    for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + 0.4, x = cx + Math.sin(a) * 0.68, z = cz + Math.cos(a) * 0.68; deck.put(k === 3 ? 'stool' : 'chair', { p: [x, 0, z], yaw: a, color: rng.pick(CHAIRS) }); people.push({ p: [cx + Math.sin(a) * 0.62, 0.47, cz + Math.cos(a) * 0.62], sit: true, yaw: a + Math.PI, color: coat() }); } }
  // a child asleep across two chairs, under a coat
  { const cx = 3.4, cz = 25.4; deck.put('chair', { p: [cx - 0.46, 0, cz], yaw: -Math.PI / 2, color: '#c9b48a' }); deck.put('chair', { p: [cx + 0.46, 0, cz], yaw: Math.PI / 2, color: '#965e4e' }); deck.put('sleeper', { p: [cx, 0, cz], yaw: 0, color: '#4f6f8f' }); }
  // a couple at the back, having it out
  people.push({ p: [-2.75, 0, 25.7], yaw: face(-2.75, 25.7, -2.0, 25.95), color: '#c9563c' }, { p: [-2.0, 0, 25.95], yaw: face(-2.0, 25.95, -2.75, 25.7), color: '#2f3b45' });
  // standing at the back of the rings on the spin side, and a pram
  for (let i = 0; i < 9; i++) {
    const th = rng.f(0.2, 2.7), r = rng.f(5.1, 5.7), [x, z] = ring(r, th);
    if (!deck.clear(x, 1.2, z, 1.2) || Math.hypot(x - 5.3, z - 22.9) < 1.6) continue;
    people.push({ p: [x, 0, z], yaw: th + Math.PI + rng.f(-0.4, 0.4), color: coat(), child: rng() < 0.12 });
  }
  deck.put('pram', { p: [TX + 5.0, 0, TZ - 2.6], yaw: 1.2, color: '#5d7864' });
  deck.put('tableRound', { p: [TX + 3.9, 0, TZ - 1.4], yaw: 0, color: '#c9b79a' });
  deck.put('teapot', { p: [TX + 3.9, 0.755, TZ - 1.4], yaw: 0.6, color: '#3f6f73' });
  for (let i = 0; i < 3; i++) deck.put('cup', { p: [TX + 3.9 + Math.cos(i * 2.1) * 0.22, 0.755, TZ - 1.4 + Math.sin(i * 2.1) * 0.22], yaw: 0, color: '#e9e2d2' });
  // boules: the thrower in the ring, two waiting on the far side of it, two down by the jack, all watching the jack's end
  people.push({ p: [PITCH - 0.28, 0, THROW_Z + 0.2], yaw: 0, color: '#8c8577' }, { p: [PITCH - 1.05, 0, THROW_Z - 0.9], yaw: 0.15, color: '#4f6f8f' }, { p: [PITCH - 1.4, 0, THROW_Z + 0.6], yaw: 0.25, color: '#c7a36a' });
  people.push({ p: [PITCH - 0.85, 0, JACK_Z + 1.5], yaw: Math.PI - 0.3, color: '#5b4b9a' }, { p: [PITCH + 0.35, 0, JACK_Z + 1.75], yaw: Math.PI + 0.25, color: '#7a4a2e' });
  // the one who thinks it a waste of light, at the passage, his back to it
  people.push({ p: [2.35, 0, 3.75], yaw: Math.PI + 0.35, color: '#384045' });
  deck.sign(['87 kays a day.', 'On a tree.'], { at: [PX - 0.025, 1.5, 3.85], n: [-1, 0], w: 0.62, h: 0.3, style: 'chalk', ground: '#a9b2b4', ink: '#f7f4ee', font: 'hand' });
  // up on the gallery: people at the rail looking down, chairs brought to it, washing. Nobody right under a lamp
  // (a head a metre under one burns white)
  const lamps = [];
  for (let z = IZ0 - 0.5; z < IZ1 + 1; z += 4.4) lamps.push([-WX + CD / 2, z], [WX - CD / 2, z]);
  for (let x = -IX + 2.4; x < IX; x += 4.7) lamps.push([x, WZ0 + CD / 2], [x, WZ1 - CD / 2]);
  for (let i = 0; i < 22; i++) {
    const side = i % 4, u = rng.f(-7.5, 7.5);
    const p = side === 0 ? [IX + 0.45, 4, TZ + u] : side === 1 ? [u, 4, IZ1 + 0.45] : side === 2 ? [-IX - 0.45, 4, TZ + u] : [u, 4, IZ0 - 0.45];
    const yaw = side === 0 ? -Math.PI / 2 : side === 1 ? Math.PI : side === 2 ? Math.PI / 2 : 0;
    if (!deck.clear(p[0], 5.2, p[2], 1.2) || near(p[0], p[2], lamps, 1.3)) continue;
    if (rng() < 0.3) { deck.put('chair', { p: [p[0] + Math.sin(yaw) * -0.2, 4, p[2] + Math.cos(yaw) * -0.2], yaw: yaw + Math.PI, color: rng.pick(CHAIRS) }); people.push({ p: [p[0] + Math.sin(yaw) * -0.24, 4.47, p[2] + Math.cos(yaw) * -0.24], sit: true, yaw, color: coat() }); }
    else people.push({ p, yaw: yaw + rng.f(-0.3, 0.3), color: coat(), child: rng() < 0.15 });
  }
  for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) deck.put('sheet', { p: [WX - 1.0, 6.6, IZ0 + 2 + k * 9 + i * 1.5], yaw: Math.PI / 2, color: rng.pick(['#e9e4d8', '#d9dfe2', '#e6d7c0', '#c9d3cc']) });
  deck.people(people);
}

// ---------------------------------------------------------------- the Walk, the fronts round the widening, the street beyond
// The auction notice on the Walk's wall by the passage, with what somebody chalked across it, and under it the table
// of things nobody is selling.
function auctionWall(deck, P, b, run, H) {
  const g = P.g, mid = (b.u0 + b.u1) / 2;
  g.quad([b.u1, 0, 0], [b.u0, 0, 0], [b.u0, H, 0], [b.u1, H, 0], b.wall);
  g.box(b.u0, 0, -0.022, b.u1, 1.0, 0, b.dado, { skip: 'bs' }).box(b.u0, 1.0, -0.035, b.u1, 1.05, 0, b.trim, { skip: 's' });
  deck.sign(['Auction', 'One garden hour, deck 370', 'Hollow side, lit at noon', 'Reserve 40 kays', 'Ring One hall, tonight'], { run, at: run.pt(mid - 0.55, 1.78, -0.012), w: 0.82, h: 0.98, style: 'paper', head: true, ground: '#efe2c4' });
  deck.sign(['We have a tree'], { run, at: run.pt(mid - 0.52, 1.66, -0.024), w: 1.02, h: 0.24, style: 'chalk', ground: '#d8ccb0', ink: '#f7f3ea', font: 'hand' });
  deck.sign(['Lamps on Farthing Walk', 'kept at 200 lux', 'by the Walk\'s vote'], { run, at: run.pt(mid + 0.75, 1.9, -0.012), w: 0.66, h: 0.5, style: 'plate', head: true });
  // the table: things set out to be taken
  const tu = mid + 0.35, tv = -0.55;
  deck.put('tableLong', { p: run.pt(tu, 0, tv), yaw: run.yaw, color: '#a58a66' });
  const things = [['box', '#c9b38a'], ['teapot', '#5d7864'], ['cup', '#e9e2d2'], ['cup', '#d9603f'], ['book', '#51627a'], ['book', '#7e3f33'], ['pot', '#8aa466'], ['box', '#9aa6ad']];
  things.forEach(([k, c], i) => deck.put(k, { p: run.pt(tu - 1.0 + i * 0.29, 0.75 + (k === 'book' ? 0.012 : 0), tv + ((i % 2) ? 0.15 : -0.12)), yaw: run.yaw + i * 0.7, color: c, scale: k === 'box' ? 0.7 : 1 }));
  deck.put('crate', { p: run.pt(tu + 0.9, 0, tv - 0.05), yaw: run.yaw + 0.2, color: '#b39672' });
  deck.put('chair', { p: run.pt(tu + 1.55, 0, tv - 0.1), yaw: run.yaw + 2.6, color: '#c9b48a' });
  deck.sign(['Nothing here is for sale', 'Take what you need. Leave what you don\'t.'], { run, at: run.pt(tu - 0.2, 0.95, tv - 0.2), w: 0.78, h: 0.25, style: 'card', head: true });
}
function* streets(deck, rng) {
  const homes = { mix: { home: 3, wall: 0.35, shop: 0.6 }, bay: [4.2, 5.6], numbers: 2, blades: 0.5, lit: 0.25, awnings: 0.2,
    trades: [['Shoes mended', 'shoes'], ['Haircuts', 'none'], ['Noodles', 'noodles'], ['Paper', 'paper'], ['Tea', 'tea'], ['Old things', 'chairs'], ['Laundry', 'none'], ['Pots and lids', 'pots'], ['Preserves', 'jars'], ['Lamps', 'lamps']] };
  // the Walk: an avenue along x, lamps low, shops shut for the evening
  yield* street(deck, {
    axis: 'x', from: -120, to: 74, at: 0, width: AW, height: 3, cloth: 0.12,
    lamps: { every: 7, kind: 'globe', power: 0.75, grid: -119 },
    plates: [{ at: -15.5, lines: ['Farthing Walk', 'Deck Thirty-one'] }],
    folk: { stand: 3, stroll: 2, walk: 3, kids: 1.2 },
    fronts: {
      back: [
        { from: -27, to: -22, kind: 'shop', name: 'Shoes mended', goods: 'shoes', open: false, lit: 0.15, awning: false },
        { from: -22, to: -17.5, kind: 'home', number: 14 },
        { from: -17.5, to: -12.5, kind: 'shop', name: 'Noodles', goods: 'noodles', open: false, lit: 0.2, awning: ['#965e4e', '#e1dac6'] },
        { from: -12.5, to: -8.2, kind: 'home', number: 16 },
        { from: -8.2, to: -PX, kind: 'custom', id: 'auction', draw: (P, b, run, H) => auctionWall(deck, P, b, run, H) },
        { from: -PX, to: PX, kind: 'gap' },
        { from: PX, to: 8, kind: 'home', number: 22 },
        { from: 8, to: 13, kind: 'shop', name: 'Haircuts', goods: 'none', open: false, lit: 0.1 },
      ],
      front: [
        { from: -26, to: -20, kind: 'home', number: 15 },
        { from: -20, to: -15, kind: 'shop', name: 'Tea', goods: 'tea', open: false, lit: 0.2 },
        { from: -15, to: -9, kind: 'wall', bench: true },
        { from: -9, to: -4, kind: 'home', number: 19 },
        { from: -4, to: 2, kind: 'shop', name: 'Paper', goods: 'paper', open: false, lit: 0.12 },
        { from: 2, to: 7, kind: 'home', number: 21 },
      ],
    },
    fill: homes,
  });
  yield 'walk';
  // the fronts round the widening, under the colonnade (deck 31) and along the gallery (deck 32)
  const ring = (y, part, first) => [
    [new Run(-WX, y, 0, 3), WZ0, WZ1, []],
    [new Run(WX, y, 0, 1), WZ1, WZ0, []],
    [new Run(0, y, WZ1, 0), -WX, WX, y ? [] : [{ from: -2.5, to: 2.5, kind: 'gap' }]],
    [new Run(0, y, WZ0, 2), WX, -WX, y ? [] : [{ from: -PX, to: PX, kind: 'gap' }]],
  ].map(([run, a, b, fronts]) => [run, { from: run.u(a), to: run.u(b), height: 3, fronts, part, fill: { ...homes, mix: y ? { home: 1, wall: 0.3 } : { home: 3, wall: 0.4, shop: 0.4 }, numbers: first, lit: 0.3 } }]);
  for (const [run, spec] of [...ring(0, 'yard', 30), ...ring(4, 'yard', 101)]) yield* frontage(deck, run, spec);
  yield 'yard: fronts';
  // the street that goes on beyond, along the axis
  yield* street(deck, { axis: 'z', from: WZ1, to: 96, at: 0, width: 5, height: 3, lamps: { every: 7, kind: 'globe', power: 0.7 }, folk: { stand: 2, stroll: 1, walk: 3 }, fill: { ...homes, numbers: 61 }, ends: ['open', 'wall'] });
  yield 'beyond';
}

// ---------------------------------------------------------------- overhead: a ceiling, plainly
// The Walk's ceiling, patched over the years in three creams, with its old lamp panels turned down; the widening's,
// with beams and the warm loop across it and the tree's light thrown back up onto it (the deck's zone 4, set in
// build); and in the well, the ladder the lamp fitters use, the deck numbers at its joints, and its plate.
function* overhead(deck, rng) {
  const H = 3, patch = ['#b8ae97', '#cdc3ac', '#bdb6a2', '#c9bea4', '#aea792'], emit = 0.26 * deck.glowK;
  let P = deck.pen(new Run(0, 0, 0, 0), -12, 'av');
  for (let x = -36; x < 12; x += rng.f(1.5, 4)) {
    const w = rng.f(0.6, 2.2), d = rng.f(0.5, 1.7), z = rng.f(-2.6, 2.6 - d);
    P.g.floor(x, z, x + w, z + d, H - 0.006, rng.pick(patch), { down: true, emit });
  }
  // a conduit down the middle with its boxes, and between the globes the old panels, turned low
  P.g.box(-36, H - 0.07, -0.66, 12, H - 0.03, -0.6, '#8c8a82', { skip: 't' });
  for (let x = -119 + 3.5; x < 12; x += 7) {
    if (x < -36) continue;
    P.g.box(x - 0.1, H - 0.1, -0.71, x + 0.1, H - 0.02, -0.55, '#77766f', { skip: 't' });
    for (const z of [-1.75, 1.75]) {
      P.g.floor(x - 0.42, z - 0.22, x + 0.42, z + 0.22, H - 0.01, '#5d5a52', { down: true });
      P.g.floor(x - 0.36, z - 0.16, x + 0.36, z + 0.16, H - 0.015, '#ffe2b8', { down: true, emit: 0.55 });
    }
  }
  P.done();
  yield 'lemon: walk ceiling';
  // the widening: beams across the ceiling clear of the well, the warm loop and a cold pipe along it, a few patches
  P = deck.pen(new Run(0, 0, 0, 0), 0, 'yard');
  const beam = '#cbbfa5';
  for (const z of [11.6, 13.8, 23.2, 25.4]) P.g.box(-IX, HIGH - 0.3, z - 0.12, IX, HIGH, z + 0.12, beam, { skip: 't' });
  for (const x of [-5.2, 5.2]) P.g.box(x - 0.12, HIGH - 0.3, IZ0, x + 0.12, HIGH, IZ1, beam, { skip: 't' });
  for (const [z, col, r] of [[IZ0 + 0.45, '#a8553a', 0.07], [IZ0 + 0.7, '#8c8a82', 0.05], [IZ1 - 0.5, '#8c8a82', 0.05]]) P.g.box(-IX, HIGH - 0.34 - r, z - r, IX, HIGH - 0.34 + r, z + r, col, { skip: 't' });
  for (let i = 0; i < 14; i++) {
    const x = rng.f(-IX, IX - 2), z = rng.f(IZ0, IZ1 - 1.5), w = rng.f(0.8, 2), d = rng.f(0.6, 1.4);
    if (Math.hypot(x + w / 2 - TX, z + d / 2 - TZ) < WELL + 1.6) continue;
    P.g.floor(x, z, x + w, z + d, HIGH - 0.006, rng.pick(['#c7bba0', '#d8ceb6', '#bfb59e']), { down: true, emit: 0.05 });
  }
  // the well: a fitters' ladder up the side the flight faces as it turns to climb, a cable tray, deck numbers
  const inR = WELL - 0.13, at = (phi, r, y) => [TX + Math.sin(phi) * r, y, TZ - Math.cos(phi) * r];
  for (const dx of [-0.22, 0.22]) { const a = at(0, inR, 0); P.g.box(a[0] + dx - 0.022, HIGH - 0.3, a[2] - 0.022, a[0] + dx + 0.022, WELL_TOP - 0.3, a[2] + 0.022, '#4a4f52'); }
  for (let y = HIGH + 0.1; y < WELL_TOP - 0.4; y += 0.3) { const a = at(0, inR, y); P.g.box(a[0] - 0.22, y - 0.015, a[2] - 0.015, a[0] + 0.22, y + 0.015, a[2] + 0.015, '#5a5f62'); }
  for (let y = HIGH + 0.6; y < WELL_TOP - 0.5; y += 1.8) { const a = at(0, inR, y), b = at(0, WELL, y); P.g.box(a[0] - 0.02, y - 0.03, b[2] - 0.01, a[0] + 0.02, y + 0.03, a[2], '#4a4f52'); }
  { const a = at(-0.32, WELL - 0.06, 0); P.g.box(a[0] - 0.09, HIGH, a[2] - 0.03, a[0] + 0.09, WELL_TOP, a[2] + 0.03, '#8d8b84'); }
  P.done();
  const plate = (phi, y, lines, w, h, style) => { const a = at(phi, WELL - 0.09, y); deck.sign(lines, { at: a, n: [-Math.sin(phi), Math.cos(phi)], w, h, style, head: lines.length > 1, glow: 0.9 }); };
  plate(0.55, 9.2, ['Well 1, Farthing Walk', '37 lamps at 200 W', 'Lit eleven till eleven', 'Do not climb when lit'], 1.0, 0.62, 'plate');
  plate(-0.6, 8.35, ['Deck 33'], 0.62, 0.2, 'plate');
  plate(-0.6, 12.35, ['Deck 34'], 0.62, 0.2, 'plate');
  plate(2.5, 8.35, ['Deck 33'], 0.62, 0.2, 'plate');
  yield 'lemon: ceilings';
}

// ---------------------------------------------------------------- the world
export const lovageLemon = {
  id: 'lovage-lemon',
  title: 'One lemon tree', drum: 'Lovage', row: 'Herb Row', kind: 'a steady drum', light: 0.0,
  line: 'Nobody bids for anything on Lovage\'s deck 31. The street keeps its lamps low and spends the saving on one lemon tree, lit like noon, and of an evening everyone brings a chair out and sits round it.',
  tone: '#e9d9a8', source: 'daily-life.md (Light); ashgrove.md (Where they live; Day three: Lovage)',
  sound: { root: 53, scale: 'major', pad: 0.4, air: 0.15, hum: 0.2, crowd: 0.55, bells: 0.06, bright: 0.45 },
  *build(ctx) {
    const frame = makeFrame(140 * DEG, 1650, R);
    const rng = makeRng('farthing');
    // along the Walk behind people carrying chairs; into the passage, where the light is; out into the widening and
    // round its anti side, looking across the rings at the faces in the light; the lemon comes down; up by the crown
    // among the fruit; over the top, a look down at the rings; and up the well into its lamps
    const path = makePath([
      { t: 0, p: [-22, 1.6, -1.2], look: [-12, 1.5, -0.9] },
      { t: 4.5, p: [-16, 1.62, -1.35], look: [-6.5, 1.45, 0.3] },
      { t: 8.5, p: [-9.6, 1.64, -1.45], look: [-1.8, 1.45, 3.0] },
      { t: 12, p: [-3.9, 1.66, -1.1], look: [0.6, 1.6, 6.8] },
      { t: 15, p: [-0.6, 1.62, 2.8], look: [-1.2, 1.6, 12] },
      { t: 18, p: [-2.3, 1.25, 7.7], look: [-6.0, 1.6, 13.6] },
      { t: 21, p: [-4.4, 1.0, 10.9], look: [-6.4, 2.0, 17.2] },
      { t: 24.5, p: [-5.3, 1.25, 15.2], look: [-2.6, 1.6, 20.2] },
      { t: 28, p: [-4.7, 1.75, 18.9], look: [-1.5, 2.2, 19.6] },
      { t: 31.5, p: [-5.0, 2.1, 21.6], look: [-0.4, 2.8, 19.4] },
      { t: 35, p: [-3.4, 3.2, 23.8], look: [0.2, 3.6, 18.9] },
      { t: 39, p: [0.5, 4.55, 24.0], look: [0.3, 3.5, 18.6] },
      { t: 43, p: [2.6, 6.35, 20.6], look: [-1.6, 0.9, 16.0] },
      { t: 47, p: [0.6, 6.6, 19.4], look: [-0.5, 1.5, 14.4] },
      { t: 51.5, p: [0.2, 8.6, 18.9], look: [0.0, 13.5, 15.6] },
      { t: 55.6, p: [0.0, 12.2, 18.6], look: [0.0, 17.5, 16.4] },
    ], { frame, entryRadius: 1.1, exitRadius: 1.45 });
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'farthing', palette: FARTHING, clock: 'flight',
      light: { level: 0.74, ambUp: '#4e5357', ambDown: '#3b3936', ambPower: 0.7 }, floor: { shine: 0.55, wear: 0.9 },
    });
    // zone 0 must be the shaft (see the noon, drawn round): a box of noon round the tree, from the floor to the ceiling
    deck.zone({ min: [TX - SHAFT, 0, TZ - SHAFT], max: [TX + SHAFT, HIGH - 0.4, TZ + SHAFT], soft: 0.9, color: NOON_COL, power: KIT_NOON, side: 0.35, under: 0.15 });
    // what the bright floor gives back: the faces round the tree, then the whole widening, then out of the passage
    deck.zone({ min: [TX - 3.4, 0, TZ - 3.4], max: [TX + 3.4, 3.2, TZ + 3.4], soft: 1.4, color: '#fff1dc', power: 1.6, side: 1.0, under: 0.9 });
    deck.zone({ min: [-IX, 0, IZ0], max: [IX, HIGH, IZ1], soft: 3.5, color: '#fbe9cf', power: 0.22, side: 0.9, under: 1.0 });
    deck.zone({ min: [-PX - 1, 0, -2.6], max: [PX + 1, 3, WZ0], soft: 2.6, color: '#f6e3c6', power: 0.14, side: 0.9, under: 1.0 });
    // and what it throws back up: a warm pool on the ceiling round the well, fading out toward the gallery
    deck.zone({ min: [TX - 3.4, 6.6, TZ - 3.4], max: [TX + 3.4, 7.8, TZ + 3.4], soft: 2.6, color: '#ffe4bc', power: 1.6, side: 0.3, under: 1.0 });
    const U = {
      uShaft: { value: new Vector4(TX, TZ, SHAFT, SOFT) }, uNoon: { value: vec3col(NOON_COL, NOON) },
      uCrown: { value: new Vector4(CROWN[0], CROWN[1], CROWN[2], CROWN[3]) }, uCrownH: { value: CROWN[4] },
    };
    protos(deck);
    yield 'lemon: path';
    yield* streets(deck, rng);
    const yard = yield* buildWidening(deck, U, rng);
    const tree = yield* buildTree(deck, U, rng.fork('tree'));
    yield* overhead(deck, rng.fork('over'));
    yield* furnish(deck, rng.fork('folk'));
    yield 'lemon: folk';
    // lamps under the colonnade and along the gallery: low, warm, every four and a half metres
    deck.lattice({ origin: [-WX + CD / 2, 2.92, IZ0 - 0.5], spacing: [2 * WX - CD, 4.4], count: [2, 5], storeys: 2, rise: 4, power: 0.7, reach: 3.2, drop: 3.6 });
    deck.lattice({ origin: [-IX + 2.4, 2.92, WZ0 + CD / 2], spacing: [4.7, WZ1 - WZ0 - CD], count: [4, 2], storeys: 2, rise: 4, power: 0.7, reach: 3.2, drop: 3.6 });
    for (let x = -WX + CD / 2; x <= WX; x += 2 * WX - CD) for (let z = IZ0 - 0.5; z < IZ1 + 1; z += 4.4) for (const y of [3, 7]) { deck.put('pendant', { p: [x, y, z], yaw: 0, scale: 0.8 }); deck.glow([{ p: [x, y - 0.55, z], color: FARTHING.lamp, power: 0.9, size: 0.45 }]); }
    for (let x = -IX + 2.4; x < IX; x += 4.7) for (const z of [WZ0 + CD / 2, WZ1 - CD / 2]) for (const y of [3, 7]) { if (Math.abs(x) < PX && y < 4) continue; deck.put('pendant', { p: [x, y, z], yaw: 0, scale: 0.8 }); deck.glow([{ p: [x, y - 0.55, z], color: FARTHING.lamp, power: 0.9, size: 0.45 }]); }
    // people carrying chairs along the Walk; others coming back for a second one
    for (let i = 0; i < 7; i++) {
      const v = [1.1, 2.0, 1.5, 0.7, 2.3, 1.0, 1.8][i], x0 = -20 + i * 3.1 + rng.f(-0.6, 0.6), sp = rng.f(1.05, 1.2), fwd = i % 3 !== 2;
      const a = fwd ? -60 : 40, len = 100, dir = fwd ? 1 : -1, ph = (((x0 - a) * dir) / len % 1 + 1) % 1;
      const item = { p: [a, 0, v], yaw: dir * Math.PI / 2, drift: [dir * sp, 0, 0, len / sp], phase: ph, color: rng.pick(COATS), child: false, skin: rng.pick(SKIN), scale: 1 };
      deck.pacers.push(item);
      if (fwd) deck.put('carried', { p: [a, 0, v], yaw: item.yaw, drift: item.drift, phase: ph, color: rng.pick(CHAIRS) });
    }
    const moving = motion(deck, balls());
    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group, yard.floorMesh, tree.mesh);
    for (const m of moving.meshes) scene.add(m);
    const look = { exposure: 1.32, bloom: 0.26, threshold: 1.0, spread: 1, vignette: 0.5, grain: 0.03, saturation: 1.02, contrast: 1.05 };
    return {
      scene, path, deck, near: 0.08, far: 420, look,
      portal: { rim: false, mist: '#fff4e2' },
      update(t) { deck.tick(t); moving.update(t); },
    };
  },
};
