// Borage, Herb Row: the Hall of Names, on deck 9 in the Keel, straight under the fair at Lanternfold. "The dead come
// home": bodies go back into the loop, and "funerals are about what's kept: a name, a voice, a pinch of ash in glass"
// (docs/element-cycles.md). Sorrel's Down Halls strike a steel bell and let the family keep a pinch of salts in glass
// (sorrel.md, Gone down); its Sound Archive keeps a booth of the old air. Borage is an open drum, where each newborn
// carries the share of one of the dead and both names are read together (open-drums.md, Two names; the Ledger).
// This is Borage's way of doing it: a white gallery, laid round the drum, whose walls are shelves of small glass
// phials lit from behind, each with a name on the shelf's edge under it. People come and visit. Children run.
//
// The flight: along the wall at the height of a hand, the phials going by a few centimetres off; slowing on one row of
// plates, Ansel Oduya's in the middle, and under it a card in another hand, "Carried now by Nell Abara, eleven weeks",
// with the man holding Nell at his shoulder reading the name to her; back from the wall until the family is small
// against it; round to the listening booths, a face in each with its eyes shut, and the slate; over a school class on
// the floor being told about somebody; up beside the bell as it swings; down low through the knot of families at today's
// bay as the next phial goes up the ladder; and across to the door to the stair up to the fair, with bulbs round it.
//
// y = 0 is deck 9: 2,968 m from the axis, 0.989 g (9.705 m/s2), going round at V = 0.0572 x 2,968 = 169.8 m/s.
//
// THE SUMS.
//   How far you can see. The gallery is laid round the drum (along x), 7 m from floor to ceiling. Its floor curves up
//   ahead of you and so does its ceiling, and a line of sight that grazes the ceiling comes down to the floor beyond.
//   From an eye e metres up, the farthest floor seen is sqrt(2R(7 - e)) + sqrt(2R x 7) away: from 1.6 m, 179 + 204 =
//   383 m; from 3.2 m, 150 + 204 = 354 m; from the floor, 408 m. (The brief's 200 m is the second half of that sum
//   alone: it is how far the floor runs on past the point where the ceiling cuts the view.) The higher shelves go
//   first: the top row, 6.2 m up, is lost 150 + 69 = 219 m off from an eye at 3.2 m. So each wall runs off up the curve
//   and slides under the ceiling from the top down, and what is seen last, a little under 400 m off, is the floor.
//   How much wall. Borage is about Chervil's size, and Chervil's Ledger shows 1,617,000 dead in a year (open-drums.md).
//   Borage keeps one such hall at each of its nine station rings: 179,700 a year a hall, 492 a day, one every 2 minutes
//   56 seconds. A bay of wall is 2.41 m: a 0.40 m pier, then eleven phials across at 0.183 m, on twenty-two shelves
//   0.25 m apart from 0.85 m up to 6.35 m: 242 a wall, 484 a bay with the wall across from it. So a bay is a day (the
//   eight a day left over go into the gaps of those taken home early, about 1.6% of them), and the piers are numbered
//   with the day. A phial stays a year and a day: 365 bays, 880 m of gallery. The middle of it is 440 m from either
//   end, past the 383 m anyone can see: nobody standing near the middle can see the end of it, and the flight never
//   comes within 400 m of one. Today's bay is being filled as the old bay beside it is being emptied; that is the
//   ladder's work.
//   Is it an ossuary? A pinch of salts is about 0.3 g, mostly calcium phosphate, some 0.06 g of phosphorus, where a body
//   holds 0.6 to 0.8 kg (element-cycles.md): a twelve-thousandth. A whole year of this wall keeps 11 kg of phosphorus,
//   about fifteen people's, and gives it back after a year and a day. It is not the rich drum's vanity the doc warns of.
//   The bell, rung once for each who comes home: once every three minutes, so a minute's flight hears it once. A steel
//   bell 0.6 m across on a stock, its weight 0.45 m under the pivot, swings with a period of 2 pi sqrt(0.45 / 9.705) =
//   1.35 s; rung up to 50 degrees its lip, 0.75 m out, passes the bottom at about 3 m/s. Swung round the drum it would
//   be pushed up on one stroke and down on the other by 2 x 0.0572 x 3 = 0.34 m/s2, 3.5% of its weight, and strike one
//   side harder than the other. So it is hung to swing along the axis, where that push is nothing, and it swings true.
//   A child running anti at 3.6 m/s weighs 2u/V = 4.2% less; running spinward, 4.2% more. Children run anti.
//   A phial knocked off a shelf 4.2 m up falls for 0.93 s and lands (1/3) x 0.0572 x 9.705 x 0.93^3 = 0.15 m anti of
//   plumb: the ladder's catch tray hangs a hand's width on its anti side.
//
// Invented here (the docs give the dead coming home, the pinch in glass, the name and the voice kept, the steel bell and
// the booth of Sorrel's, the two names on the Ledger and Chervil's count of the dead; nothing of Borage's own way):
//   * the hall: its name, one at each station ring, deck 9 under Lanternfold, its size, the backlit shelves, a bay to a
//     day, a year and a day on the wall and then home with the family or back to the loop, the day numbers on the piers
//   * Borage's count of the dead (Chervil's, taken for a drum of the same size)
//   * the bell rung once for each who comes home, the listening booths with a kept voice in each, the attendants, the
//     rolling ladder and its tray, the desk, the stair to the fair behind the door, the bulbs strung round that door
//   * every name on a plate (Ansel Oduya and the eleven beside him), and on the cards under them (Nell Abara, Tamsin
//     Ruiz, Ivo Bright); the man, the baby and her family; the school class, the knot at the ladder, everyone else
//   * the wording of every notice, card and slate, and the exchange with the fair about the swing ride's music
import {
  BufferGeometry, BufferAttribute, CanvasTexture, LinearMipmapLinearFilter,
  Scene, Mesh, ShaderMaterial, Matrix4, Vector2, Vector3, Vector4, Color, FrontSide, DoubleSide,
} from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DEG } from '../kit/drum.js';
import { makeDeck, finish, PALETTES } from '../kit/deck.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, litMaterial, glowPoints, vec3col } from '../kit/mats.js';
import { Geo, rgb, mixc, shade, fitBounds } from '../kit/geo.js';
import { SKIN } from '../kit/folk.js';
import { makeFolkKit } from '../kit/human.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';

const TAU = Math.PI * 2;
// ---------------------------------------------------------------- the hall's measures (flat: x spinward, y up, z aft)
const R9 = deckRadius(9);                  // 2,968 m
const HW = 4.8;                            // half the gallery's width: the front wall's face is z = -HW, the back wall's +HW
const H = 7.0;                             // floor to ceiling: two decks, less the floor between
const BW = 2.41, PIL = 0.40, NC = 11, CW = (BW - PIL) / NC;     // a bay: a pier, then eleven phials across
const Y0 = 0.85, CH = 0.25, NR = 22, YTOP = Y0 + NR * CH;      // twenty-two shelves, the first on the plinth
const NBAY = 365, X0 = -172 * BW;          // bay k runs from X0 + k BW: Day k + 1. Bay 172 starts at x = 0
const XM0 = -392, XM1 = 466;               // what is modelled: everything within sight of the flight (x from -3 to 62)
const DP = 0.065, DB = 0.12;               // depth of the phials' middles behind the piers' faces, and of the lit glass
const LIP = 0.004;                         // the shelves' front edges stand just behind the piers' faces
const KT = 188;                            // today's bay (Day 189): x from 38.56
const KH = 172;                            // Ansel Oduya's bay, sixteen days ago: x from 0
const HC = 4, HR = 3;                      // his column and shelf
const bayX = (k) => X0 + k * BW;
const colX = (k, c) => bayX(k) + PIL + (c + 0.5) * CW;
const shelfY = (r) => Y0 + r * CH;
const HX = colX(KH, HC), HY = shelfY(HR);  // the middle of his phial's foot: x 1.222, y 1.60
const FILL0 = [148, 131];                  // phials already up today on the front and back walls, bottom shelf first
const TFILL = 46.4;                        // the second the next one goes up on the front wall
const TBELL = 38.2;                        // and the bell is rung for it
// the bell: hung across the gallery from a beam over the pier between bays 182 and 183
const BELL = { x: bayX(183) + PIL / 2, pivot: 6.28, lip: 0.75, mouth: 0.3, period: 1.35, swing: 50 * DEG };
// the door to the stair up to the fair, in the back wall, in bay 197
const KD = 197, DOOR = { x: colX(197, 5), w: 1.5, h: 2.4, depth: 0.32 };
// the listening booths, against the back wall in bays 176 and 177
const BOOTHS = [0, 1, 2, 3].map((i) => ({ x: bayX(176) + PIL + 0.62 + i * 1.2 }));
// the rolling ladder on the front wall at today's bay: where it is at second t (it rolls a column along between)
const LADDER0 = colX(KT, 4) - 0.08, LADDER1 = colX(KT, 5) + 0.1, LT0 = 48, LT1 = 52.5;
const ladderX = (t) => LADDER0 + (LADDER1 - LADDER0) * smoothstep(LT0, LT1, t);

// Borage's received palette (three-nights 15-canon.js): night, blue, rose, pale. Here the pale is everything.
const PAL = { night: '#1d2233', blue: '#4f5f99', rose: '#e9a6c2', pale: '#fff4fb', gold: '#ffc470' };
const STONE = '#e4d8c7', STONE2 = '#d6c8b5', CEIL = '#efe8e1', FLOOR = '#c6d2c7', RUNNER = '#9fa7bd';
// the lit glass behind the phials: pearl, and the light of the place
const PANEL = '#f8efea', PANEL_K = 1.02;
// what visitors wear: mostly dark, against the light
const DARK = ['#1d2233', '#2b2f3a', '#3a3340', '#263238', '#4f5f99', '#3d3a36', '#2f2a35', '#463c4a', '#5a4a52', '#22303a'];
const HAIR = ['#2a1f1a', '#3b2a20', '#5a3d28', '#1c1816', '#7a4a2a', '#d9d4cc', '#b9b4ac', '#8f8a84'];

// ---------------------------------------------------------------- the walls, drawn by one shader
// Every surface of the gallery's shell is one material, told what it is by its glow attribute (aEmit):
//   0  the plane of the phials' middles, between one pier and the next: each phial is worked out here as a round glass
//      seen from wherever the eye is (a ray that passes within the phial's radius of its axis meets it), and where no
//      phial is met the ray goes on back to the lit glass, or meets the back half of a shelf, or a pier's side
//   1  a shelf's front edge, with a plate for each phial and a name scratched on it
//   2  a shelf's top, from its edge back to the phials;  3  its underside
//   4  stone: piers, plinth, frieze, cove, ceiling and ribs. Its fraction is how much light from the walls it holds;
//      aCol's alpha marks a pier, which far off fades into the wall's own average like the shelves
// Far off, everything that is a row of small things (phials, shelves, plates) fades to the wall's average before it
// is small enough to shimmer.
const HALL_GLSL = /* glsl */`
const float BW = ${BW.toFixed(4)}, PIL = ${PIL.toFixed(4)}, CW = ${CW.toFixed(6)}, Y0 = ${Y0.toFixed(4)}, CH = ${CH.toFixed(4)};
const float X0 = ${X0.toFixed(4)}, HW = ${HW.toFixed(4)}, DPH = ${DP.toFixed(4)}, DBK = ${(DB - DP).toFixed(4)};
float hh3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
// the way to the eye, in the flat model's own directions at flat point F
vec3 kLocalV(vec3 W, vec3 F) {
  vec3 Vw = normalize(cameraPosition - W);
  float a = uBend.x + F.x / uBend.z, ca = cos(a), sa = sin(a);
  return vec3(-sa * Vw.x + ca * Vw.y, -ca * Vw.x - sa * Vw.y, Vw.z);
}
// the half-width of a phial h metres above its shelf, and which part that is: 0 glass, 1 stopper, 2 the ring of its
// mouth. A slim tube 29 mm across and 10 cm to the mouth, give or take; phial geometry (phialGeo) is made the same way.
float kProfile(float h, float v, out float part) {
  float sy = mix(0.92, 1.12, v), sx = mix(1.1, 0.9, v), q = h / sy, b = 0.0145 * sx;
  part = 0.0;
  if (q < 0.0 || q > 0.113) return 0.0;
  if (q < 0.004) return b - (0.004 - q) * 1.5;
  if (q < 0.087) return b;
  part = 2.0;
  if (q < 0.093) return b + 0.0016;
  part = 1.0;
  float s = (q - 0.093) / 0.02;
  return b * 0.84 * (s > 0.6 ? sqrt(max(1.0 - (s - 0.6) * (s - 0.6) / 0.16, 0.0)) : 1.0);
}
// Clear glass seen against what is behind it (bk): the lit wall shows through, a little brighter down the middle where
// the tube gathers it, darker down each side where it bends the light away, with a bright line at the very edge. In
// its foot a pinch of salts lies heaped (higher in the middle). th: how square on the glass is (1 middle, 0 edge).
vec3 kGlass(vec3 bk, float th, float hl, float h, vec3 room, vec3 salts) {
  float dark = smoothstep(0.66, 0.2, th) * smoothstep(0.03, 0.1, th);
  float rim = smoothstep(0.11, 0.02, th);
  vec3 g = bk * (0.95 + 0.1 * th) * (1.0 - 0.55 * dark) + room * 0.5 * rim;
  float salt = mix(0.018, 0.034, fract(h * 53.1)) * (0.45 + 0.55 * th);
  return mix(g, salts * (0.86 + 0.14 * th), smoothstep(salt + 0.0012, salt - 0.0008, hl) * step(0.0025, hl));
}
// is there a phial in bay k, column c, shelf r of wall w? (today's bay fills a phial at a time; the bay of a year
// ago is going home; and here and there one has gone home early)
float kPresent(float k, float c, float r, float w, float h) {
  if (k < 0.0 || k > 364.0 || c < 0.0 || c > 10.0 || r < 0.0 || r > 21.0) return 0.0;
  if (w < 0.5 && k > uHole.x - 0.5 && k < uHole.y + 0.5 && r < uHole.z + 0.5) return 0.0;      // real glass stands there
  if (w > 0.5 && k > uDoor.x - 0.5 && k < uDoor.x + 0.5 && r < uDoor.y + 0.5) return 0.0;       // the door
  float o = r * 11.0 + c;
  if (abs(k - uToday) < 0.5) return step(o + 0.5, w < 0.5 ? uFill.x : uFill.y);
  if (abs(k - uToday - 1.0) < 0.5) return step(0.52, h);
  return step(0.016, fract(h * 7.31));
}
`;

const HALL_VERT = /* glsl */`
attribute vec4 aCol; attribute float aEmit;
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec4 vCol; varying float vKind;
void main() {
  vec3 p = position, n = normal;
  vF = p; vFN = n; vCol = aCol; vKind = aEmit;
  kBend(p, n);
  vW = p; vN = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

const hallFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uBend; uniform vec4 uHole; uniform vec2 uDoor; uniform float uToday; uniform vec2 uFill;
uniform vec3 uPanel, uRoom, uFar;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec4 vCol; varying float vKind;
${rig.glsl}
${HALL_GLSL}
// the lit glass behind the phials, at flat (x, y) of bay k on wall w
vec3 kPanel(float x, float y, float k, float w, float px) {
  float ub = (x - X0 - k * BW - PIL) / (BW - PIL);
  float b = (0.9 + 0.14 * hh3(vec3(k, w, 3.1))) * (1.0 - 0.2 * pow(abs(2.0 * ub - 1.0), 4.0));
  b *= 0.94 + 0.06 * smoothstep(0.85, 3.0, y) * smoothstep(6.4, 4.0, y);
  float grain = (hh3(vec3(floor(x * 220.0), floor(y * 220.0), w)) - 0.5) * 0.05 * (1.0 - smoothstep(0.001, 0.004, px));
  return uPanel * (b + grain) * mix(vec3(1.0), vec3(1.03, 0.99, 1.02), hh3(vec3(k, w, 9.7)));
}
void main() {
  ${CLIP_FRAG}
  vec3 F = vF, FN = normalize(vFN), N = normalize(vN);
  if (!gl_FrontFacing) { N = -N; FN = -FN; }
  float kind = floor(vKind + 0.01);
  vec3 V = kLocalV(vW, F);
  float px = max(length(dFdx(F)), length(dFdy(F)));
  // which wall: 0 the front (its face at z = -HW, looking +z), 1 the back
  float w = F.z < 0.0 ? 0.0 : 1.0, sg = w < 0.5 ? 1.0 : -1.0;
  float Vn = max(V.z * sg, 0.02);
  float k = floor((F.x - X0) / BW);
  vec3 c;
  float farFade = smoothstep(0.035, 0.11, px);
  if (kind < 0.5) {
    // ---- the plane of the phials
    float u = F.x - X0 - k * BW - PIL, col = floor(u / CW), r = floor((F.y - Y0) / CH);
    float ys = Y0 + r * CH, xc = X0 + k * BW + PIL + (col + 0.5) * CW, d = F.x - xc;
    float h = hh3(vec3(k * 1.37 + col, r + 31.0 * w, 5.3));
    float v = fract(h * 13.7), part;
    float sinH = Vn / length(vec2(Vn, V.x));
    float hw = kProfile(F.y - ys, v, part);
    float present = kPresent(k, col, r, w, h);
    float cov = present * clamp((hw / sinH - abs(d)) / max(px, 1e-4) + 0.5, 0.0, 1.0);
    // behind the phials: the back half of the shelf below, the underside of the one above, a pier's side, or the glass
    float t = DBK / Vn;
    vec2 B = vec2(F.x - V.x * t, F.y - V.y * t);
    vec3 pan = kPanel(B.x, B.y, k, w, px);
    vec3 back;
    float bx0 = X0 + k * BW + PIL, bx1 = X0 + (k + 1.0) * BW;
    if (B.y < ys) back = vec3(0.92, 0.89, 0.86) * pan * mix(0.78, 0.5, clamp((ys - B.y) / (V.y / Vn * DBK + 1e-4), 0.0, 1.0));
    else if (B.y > ys + CH - 0.028) back = vec3(0.86, 0.83, 0.8) * pan * 0.42;
    else if (B.x < bx0 || B.x > bx1) back = vec3(0.86, 0.82, 0.76) * (kLight(vW, N, F, vec3(sign(d), 0.0, 0.0)) * 0.6 + pan * 0.35);
    else back = pan;
    c = back;
    if (cov > 0.0) {
      float q = clamp(d * sinH / max(hw, 1e-4), -1.0, 1.0), th = sqrt(max(1.0 - q * q, 0.0));
      float hl = F.y - ys, detail = 1.0 - smoothstep(0.0015, 0.005, px);
      vec3 L0 = kLight(vW, N, F, vec3(q, 0.0, sg * th));
      vec3 salts = vec3(0.86, 0.84, 0.8) * (L0 * 0.35 + uPanel * 0.45);
      float sp = hh3(vec3(floor(F.x * 900.0), floor(F.y * 900.0), k));
      salts += uRoom * 1.4 * step(0.94, sp) * pow(max(sin(dot(V, vec3(37.0, 19.0, 23.0)) + sp * 40.0), 0.0), 6.0) * detail;
      vec3 g = kGlass(back, th, hl, h, uRoom, salts);
      // the room's light run down the glass
      float qh = clamp(-0.75 * V.x / length(V.xz) + 0.3, -0.8, 0.8);
      g += uRoom * 0.3 * exp(-pow((q - qh) / 0.12, 2.0)) * smoothstep(0.03, 0.045, hl) * smoothstep(0.086, 0.07, hl) * (0.35 + 0.65 * detail);
      // a ribbon tied round now and then, or a thread
      float rb = fract(h * 211.7);
      if (rb < 0.05 && hl > 0.068 && hl < 0.077) g = (rb < 0.02 ? vec3(0.78, 0.36, 0.5) : rb < 0.035 ? vec3(0.3, 0.37, 0.66) : vec3(0.86, 0.66, 0.28)) * (L0 * 0.7 + 0.25);
      else if (rb > 0.05 && rb < 0.09 && abs(hl - 0.079) < 0.0012) g = vec3(0.62, 0.16, 0.18) * (L0 * 0.6 + 0.2);
      // the mouth's ring, thicker glass
      if (part > 1.5) g = back * 0.8 + uRoom * 0.3 * (1.0 - th);
      // the stopper: cork, black glass, pewter, or wax in a colour of the family's
      else if (part > 0.5) {
        float ss = fract(h * 17.9);
        vec3 sc = ss < 0.34 ? vec3(0.6, 0.45, 0.3) : ss < 0.52 ? vec3(0.13, 0.14, 0.16) : ss < 0.7 ? vec3(0.44, 0.44, 0.47) : ss < 0.8 ? vec3(0.78, 0.42, 0.52) : ss < 0.88 ? vec3(0.3, 0.38, 0.62) : ss < 0.95 ? vec3(0.36, 0.5, 0.36) : vec3(0.75, 0.6, 0.3);
        g = sc * (kLight(vW, N, F, vec3(q, 0.3, sg * th)) * 0.85 + 0.15) + uRoom * pow(1.0 - th, 3.0) * 0.3;
      }
      // further off a phial is a faint grey tube on the wall's light, with its salts in its foot
      vec3 avg = hl < 0.024 ? salts : back * 0.86;
      g = mix(g, avg, smoothstep(0.006, 0.02, px));
      c = mix(c, g, cov);
    }
    c = mix(c, uFar, farFade);
  } else if (kind < 1.5) {
    // ---- a shelf's edge: a plate under each phial, a name scratched on it
    float u = F.x - X0 - k * BW - PIL, col = floor(u / CW), r = floor((F.y - Y0 + 0.04) / CH);
    float ys = Y0 + r * CH, s = (u - col * CW) / CW, yy = F.y - ys;
    vec3 L = kLight(vW, N, F, FN);
    float plate = step(0.07, s) * step(s, 0.93) * step(-0.027, yy) * step(yy, 0.003);
    vec3 base = mix(vec3(0.66, 0.63, 0.59), vec3(0.86, 0.82, 0.76), plate);
    float h = hh3(vec3(k * 1.37 + col, r + 31.0 * w, 5.3));
    // two lines of small engraved letters, a name and under it an age, each letter a few strokes
    float xx = (s - 0.5) * CW, n1 = floor(mix(9.0, 17.0, fract(h * 3.7))), n2 = 7.0;
    float ink = 0.0;
    for (int ln = 0; ln < 2; ln++) {
      float cw = ln == 0 ? 0.0046 : 0.0036, n = ln == 0 ? n1 : n2, y0 = ln == 0 ? -0.0115 : -0.0215, lh = ln == 0 ? 0.0062 : 0.0045;
      float gx = (xx + n * cw * 0.5) / cw, i = floor(gx);
      vec2 l = vec2(fract(gx), (yy - y0) / lh);
      float gh = hh3(vec3(i + h * 61.0, float(ln), k + 7.0 * w));
      float inRow = step(0.0, i) * step(i, n - 1.0) * step(0.0, l.y) * step(l.y, 1.0) * step(0.1, l.x) * step(l.x, 0.8);
      if (ln == 0 && i > 0.5 && i < n - 1.5 && gh < 0.11) inRow = 0.0;
      float sw = 0.2, m = 0.0;
      m = max(m, step(0.2, gh) * step(abs(l.x - 0.2), sw * 0.5));
      m = max(m, step(0.5, fract(gh * 7.3)) * step(abs(l.x - 0.7), sw * 0.5));
      m = max(m, step(0.45, fract(gh * 11.7)) * step(abs(l.y - 0.9), 0.12) );
      m = max(m, step(0.5, fract(gh * 17.9)) * step(abs(l.y - 0.5), 0.1));
      m = max(m, step(0.5, fract(gh * 23.3)) * step(abs(l.y - 0.1), 0.12));
      m = max(m, step(0.75, fract(gh * 29.1)) * step(abs(l.x - 0.2 - 0.5 * l.y), sw * 0.5));
      ink = max(ink, m * inRow * plate);
    }
    float sharp = 1.0 - smoothstep(0.0005, 0.0016, px), faint = plate * step(-0.023, yy) * step(yy, -0.004) * step(abs(xx), 0.03);
    ink = mix(faint * 0.18, ink * 0.7, sharp);
    base = mix(base, base * 0.42, ink);
    c = base * (L * 0.8 + uPanel * 0.12);
    c = mix(c, uFar * 0.86, smoothstep(0.012, 0.05, px));
    c = mix(c, uFar, farFade);
  } else if (kind < 3.5) {
    // ---- a shelf's front half, top or underside, lit by the glass behind it
    float depth = clamp((-F.z * sg - HW) / DPH, 0.0, 1.0);
    vec3 L = kLight(vW, N, F, FN);
    c = kind < 2.5 ? vec3(0.9, 0.87, 0.83) * (L * 0.55 + uPanel * mix(0.25, 0.62, depth)) : vec3(0.82, 0.79, 0.75) * (L * 0.35 + uPanel * mix(0.12, 0.36, depth));
    c = mix(c, uFar, farFade);
  } else {
    // ---- stone
    vec3 L = kLight(vW, N, F, FN);
    float glow = fract(vKind) * 2.0;
    c = vCol.rgb * (L + uPanel * glow * 0.45);
    if (vCol.a > 0.5) c = mix(c, uFar, smoothstep(0.08, 0.3, px));
  }
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;

/** the gallery's one material for its shell, bent to the deck */
function hallMaterial(deck, frame) {
  return new ShaderMaterial({
    uniforms: {
      ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) },
      uHole: { value: new Vector4(KH - 1, KH, 9, 0) }, uDoor: { value: new Vector2(KD, 8) }, uToday: { value: KT }, uFill: { value: new Vector2(FILL0[0], FILL0[1]) },
      uPanel: { value: vec3col(PANEL, PANEL_K) }, uRoom: { value: vec3col('#f8f2ee', 0.95) }, uFar: { value: vec3col('#fbf6f2', 1.08) },
    },
    vertexShader: HALL_VERT, fragmentShader: hallFrag(deck.rig), side: FrontSide,
  });
}

// ---------------------------------------------------------------- the floor: pale celadon, polished, holding the walls
// The walls are the light, so what the floor shows is them: the reflected ray is followed to whichever wall it meets,
// blurred with how far it went, and the piers show in it as soft bars.
const FLOOR_VERT = /* glsl */`
${BEND_PARS}
varying vec3 vW; varying vec3 vF;
void main() {
  vec3 p = position, n = vec3(0.0, 1.0, 0.0);
  vF = p;
  kBend(p, n);
  vW = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const floorFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uBend; uniform vec3 uFloor, uRunner, uFar, uStone; uniform float uGloss;
varying vec3 vW; varying vec3 vF;
${rig.glsl}
${HALL_GLSL.replace(/float kPresent[\s\S]*$/, '')}
void main() {
  ${CLIP_FRAG}
  vec3 F = vF, V = kLocalV(vW, F);
  float px = max(length(dFdx(F)), length(dFdy(F)));
  // slabs a metre and a fifth square, each row half a slab on from the last
  float row = floor(F.z / 1.2 + 0.5);
  vec2 q = vec2(F.x / 1.2 + 0.5 * mod(row, 2.0), F.z / 1.2 + 0.5), id = floor(q), f = fract(q);
  vec3 base = uFloor * (1.0 + (hh3(vec3(id, 1.0)) - 0.5) * 0.07);
  float e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) * 1.2;
  base *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.004 + px, e)) * (1.0 - smoothstep(0.01, 0.05, px));
  // the runner down the middle, between two lines of brass
  float az = abs(F.z);
  base = mix(base, uRunner, smoothstep(0.76 + px, 0.74 - px, az));
  float brass = smoothstep(0.012 + px, 0.006, abs(az - 0.75)) * (1.0 - smoothstep(0.02, 0.08, px));
  base = mix(base, vec3(0.62, 0.5, 0.3), brass);
  vec3 c = base * kLight(vW, kUp(vW), F, vec3(0.0, 1.0, 0.0));
  // the walls in it
  vec3 r = vec3(-V.x, max(V.y, 0.002), -V.z);
  float t = abs(r.z) > 1e-3 ? (sign(r.z) * HW - F.z) / r.z : 1e4;
  t = min(t, 600.0);
  vec3 hit = F + r * t;
  float blur = 0.03 + 0.045 * t;
  vec3 refl;
  float wallBand = smoothstep(Y0 - blur, Y0 + blur, hit.y) * smoothstep(${YTOP.toFixed(3)} + blur, ${YTOP.toFixed(3)} - blur, hit.y);
  float u = fract((hit.x - X0) / BW) * BW;
  float pier = smoothstep(PIL + blur, PIL - blur, u) + smoothstep(BW - blur, BW + blur, u);
  pier *= 1.0 - smoothstep(0.2, 0.9, blur);
  vec3 wall = uFar * mix(1.08, 0.62, pier);
  refl = mix(uStone * 0.62, wall, wallBand);
  refl = mix(refl, uStone * 0.5, smoothstep(${YTOP.toFixed(3)} + 0.3, ${H.toFixed(2)}, hit.y));
  float fres = 0.04 + 0.96 * pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
  c += refl * fres * uGloss;
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;
function floorMaterial(deck, frame) {
  return new ShaderMaterial({
    uniforms: {
      ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) },
      uFloor: { value: vec3col(FLOOR) }, uRunner: { value: vec3col(RUNNER) }, uFar: { value: vec3col('#fbf6f2', 1.08) }, uStone: { value: vec3col(STONE, 0.8) }, uGloss: { value: 0.6 },
    },
    vertexShader: FLOOR_VERT, fragmentShader: floorFrag(deck.rig), side: FrontSide,
  });
}

// ---------------------------------------------------------------- the phials modelled in full, round Ansel's
// Where the camera comes within a hand of the wall the phials are real glass (lathed), drawn by a shader of their own:
// lit through from behind, so a phial is brightest where it is thickest across and its edge holds the room. The part
// a face belongs to is its glow: 0 glass, 1 stopper, 2 salts, 3 ribbon.
const PHIAL_VERT = /* glsl */`
attribute vec4 aCol; attribute float aEmit;
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vPart;
void main() {
  vec3 p = position, n = normal;
  vF = p; vFN = n; vCol = aCol.rgb; vPart = aEmit;
  kBend(p, n);
  vW = p; vN = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const phialFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uBend, uRoom, uPanel;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vPart;
${rig.glsl}
${HALL_GLSL.replace(/float kPresent[\s\S]*$/, '')}
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), F = vF;
  if (!gl_FrontFacing) N = -N;
  float th = clamp(abs(dot(N, V)), 0.0, 1.0);
  float part = floor(vPart + 0.5);
  // which phial: the same hash as the wall's, so that the heap of salts is the one the wall would draw
  float k = floor((F.x - X0) / BW), cc = floor((F.x - X0 - k * BW - PIL) / CW), r = floor((F.y - Y0 + 0.002) / CH);
  float h = hh3(vec3(k * 1.37 + cc, r, 5.3)), hl = F.y - (Y0 + r * CH);
  vec3 L = kLight(vW, N, F, normalize(vFN));
  vec3 up = kUp(vW), Ld = normalize(up * 0.5 + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(reflect(-V, N), Ld), 0.0), 40.0);
  vec3 bk = uPanel * 0.97 * vCol, c;
  if (part < 0.5) c = kGlass(bk, th, hl, h, uRoom, vec3(0.86, 0.84, 0.8) * (L * 0.35 + uPanel * 0.45)) + uRoom * spec * 0.5;
  else if (part < 1.5) c = vCol * (L * 0.85 + 0.15) + uRoom * (pow(1.0 - th, 3.0) * 0.3 + spec * 0.4);
  else if (part < 2.5) c = bk * 0.8 + uRoom * (0.3 * (1.0 - th) + spec);
  else c = vCol * (L * 0.7 + 0.25);
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;
function phialMaterial(deck, frame) {
  return new ShaderMaterial({
    uniforms: { ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) }, uRoom: { value: vec3col('#f8f2ee', 0.95) }, uPanel: { value: vec3col(PANEL, PANEL_K) } },
    vertexShader: PHIAL_VERT, fragmentShader: phialFrag(deck.rig), side: FrontSide,
  });
}
// half a lathe (the half toward +z, all the gallery ever sees) with smooth normals, about the y axis at (x, y, z):
// profile [[radius, height, part], ...]
function lathe(g, x, y, z, prof, n, cols) {
  for (let i = 0; i < n; i++) {
    const a0 = i / n * Math.PI, a1 = (i + 1) / n * Math.PI, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, h0, p0] = prof[k], [r1, h1] = prof[k + 1];
      const dr = r1 - r0, dh = h1 - h0, l = Math.hypot(dr, dh) || 1, nr = dh / l, ny = -dr / l;
      const A = [x + c0 * r0, y + h0, z + s0 * r0], B = [x + c1 * r0, y + h0, z + s1 * r0], C = [x + c1 * r1, y + h1, z + s1 * r1], D = [x + c0 * r1, y + h1, z + s0 * r1];
      const nA = [c0 * nr, ny, s0 * nr], nB = [c1 * nr, ny, s1 * nr];
      g.tri(A, C, B, cols[p0], p0, nA, nB, nB);
      g.tri(A, D, C, cols[p0], p0, nA, nA, nB);
    }
  }
}
// One phial standing at (x, y, z) on its shelf, as kProfile draws it: v (0..1) makes it a little shorter and stouter
// or taller and slimmer. The glass's colour is the faint tint some glass has; the stopper's is its own.
function phialGeo(g, x, y, z, rng) {
  const v = rng(), sy = 0.92 + 0.2 * v, sx = 1.1 - 0.2 * v, b = 0.0145 * sx, H_ = (h) => h * sy;
  const ts = rng(), tint = ts < 0.8 ? '#ffffff' : ts < 0.87 ? '#fff2f4' : ts < 0.93 ? '#f2fff6' : '#f4f6ff';
  const ss = rng(), stop = ss < 0.34 ? '#9a7650' : ss < 0.52 ? '#24262a' : ss < 0.7 ? '#707078' : ss < 0.8 ? '#c86c84' : ss < 0.88 ? '#4d619e' : ss < 0.95 ? '#5c805c' : '#bf9a4c';
  const ribbon = rng() < 0.06 ? (rng() < 0.5 ? PAL.rose : rng() < 0.5 ? PAL.blue : PAL.gold) : null;
  const prof = [[b, 0, 0], [b, H_(0.068), ribbon ? 3 : 0], [b, H_(0.077), 0], [b, H_(0.087), 2], [b + 0.0016, H_(0.088), 2], [b + 0.0016, H_(0.092), 2], [b * 0.84, H_(0.093), 1], [b * 0.84, H_(0.105), 1], [b * 0.7, H_(0.11), 1], [0.001, H_(0.113), 1]];
  lathe(g, x, y, z, prof, 8, [tint, stop, tint, ribbon || tint]);
}
// a note folded once and stood on the shelf against a phial, its fold up
function foldedNote(g, x, y, z, col = '#f3ecdf') {
  const w = 0.018, h = 0.026, d = 0.011;
  g.quad([x - w, y, z + d], [x + w, y, z + d], [x + w, y + h, z], [x - w, y + h, z], col);
  g.quad([x + w, y, z - d], [x - w, y, z - d], [x - w, y + h, z], [x + w, y + h, z], shade(col, 0.86));
}

// ---------------------------------------------------------------- the shell
// a face from corners in any order round its edge, turned to look along n
function face(g, pts, n, col, emit = 0) {
  const [a, b, c] = pts, ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const cr = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
  const p = cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0 ? pts.slice().reverse() : pts;
  if (p.length === 4) g.quad(p[0], p[1], p[2], p[3], col, emit); else g.tri(p[0], p[1], p[2], col, emit);
}
// wall w's z at a depth behind its piers' faces (negative: standing proud), and the way it looks
const wz = (w, d) => (w === 0 ? -HW - d : HW + d);
const wn = (w) => [0, 0, w === 0 ? 1 : -1];
// an upright face of wall w at depth d, from (x0, y0) to (x1, y1)
const upright = (g, w, d, x0, y0, x1, y1, col, emit) => { const z = wz(w, d); face(g, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], wn(w), col, emit); };
// a level face of wall w at height y from depth d0 to d1, looking up (s = 1) or down (s = -1)
const level = (g, w, y, x0, x1, d0, d1, s, col, emit) => { const za = wz(w, d0), zb = wz(w, d1); face(g, [[x0, y, za], [x1, y, za], [x1, y, zb], [x0, y, zb]], [0, s, 0], col, emit); };
// a face across the wall at x, from depth d0 to d1, looking along s x
const across = (g, w, x, y0, y1, d0, d1, s, col, emit) => { const za = wz(w, d0), zb = wz(w, d1); face(g, [[x, y0, za], [x, y0, zb], [x, y1, zb], [x, y1, za]], [s, 0, 0], col, emit); };

/** the walls, plinth, frieze, cove, ceiling, ribs and floor, in chunks of 48 m so that what is behind is not drawn */
function* buildShell(deck, frame, hallMat, floorMat, flightX) {
  const chunks = new Map(), CK = 48, clk = deck.clk, group = deck.group;
  const get = (x) => { const k = Math.floor((x - XM0) / CK); let c = chunks.get(k); if (!c) chunks.set(k, c = { g: new Geo({ maxSeg: 8 }), f: new Geo({ maxSeg: 8 }) }); return c; };
  const k0 = Math.ceil((XM0 - X0) / BW), k1 = Math.floor((XM1 - X0) / BW);
  const near = (x) => x > flightX[0] - 70 && x < flightX[1] + 70;
  clk.go();
  for (let k = k0; k < k1; k++) {
    const b = bayX(k), x0 = b + PIL, x1 = b + BW, c = get(b + 1.2), g = c.g, full = near(b);
    for (let w = 0; w < 2; w++) {
      const door = w === 1 && k === KD;
      const rFrom = door ? 9 : 0, yS = shelfY(rFrom);
      // the phials' plane, and the lit glass seen through it
      upright(g, w, DP, x0, yS - (rFrom ? 0.03 : 0), x1, YTOP, '#ffffff', 0);
      if (full) {
        for (let r = rFrom; r < NR; r++) {
          const y = shelfY(r);
          upright(g, w, LIP, x0, y - 0.03, x1, y + 0.006, '#ffffff', 1);
          level(g, w, y, x0, x1, LIP, DP, 1, '#ffffff', 2);
          if (r > 0) level(g, w, y - 0.03, x0, x1, LIP, DP, -1, '#ffffff', 3);
        }
      }
      // the frieze's underside over the top shelf, and the pier: its face and its two sides
      level(g, w, YTOP, x0, x1, -0.05, DP, -1, '#ffffff', 3);
      g.tint(1);
      upright(g, w, 0, b, Y0 - 0.03, x0, YTOP, STONE, 4.1);
      across(g, w, b, Y0 - 0.03, YTOP, 0, DB, -1, STONE2, 4.2);
      across(g, w, x0, Y0 - 0.03, YTOP, 0, DB, 1, STONE2, 4.2);
      g.tint(0);
      // the plinth, standing a little proud, and its top
      if (door) {
        const dx0 = DOOR.x - DOOR.w / 2, dx1 = DOOR.x + DOOR.w / 2;
        upright(g, w, -0.05, b, 0, dx0 - 0.14, Y0 - 0.03, STONE2, 4.1); upright(g, w, -0.05, dx1 + 0.14, 0, x1, Y0 - 0.03, STONE2, 4.1);
        level(g, w, Y0 - 0.03, b, dx0 - 0.14, -0.05, LIP, 1, STONE, 4.2); level(g, w, Y0 - 0.03, dx1 + 0.14, x1, -0.05, LIP, 1, STONE, 4.2);
      } else {
        upright(g, w, -0.05, b, 0, x1, Y0 - 0.03, STONE2, 4.1);
        level(g, w, Y0 - 0.03, b, x1, -0.05, LIP, 1, STONE, 4.2);
      }
      // the frieze and the cove up to the ceiling
      upright(g, w, -0.05, b, YTOP, x1, 6.62, STONE, 4.25);
      const cove = [[6.62, -0.05], [6.8, -0.12], [6.91, -0.25], [6.97, -0.4], [7.0, -0.56]];
      for (let i = 0; i < cove.length - 1; i++) { const [ya, da] = cove[i], [yb, db] = cove[i + 1], za = wz(w, da), zb = wz(w, db); face(g, [[b, ya, za], [x1, ya, za], [x1, yb, zb], [b, yb, zb]], [0, -0.6, w === 0 ? 0.8 : -0.8], CEIL, 4 + 0.3 + 0.04 * i); }
    }
    // a rib across the ceiling over each pair of piers, and the ceiling itself in strips (lighter near the coves)
    const xr = b + PIL / 2;
    g.tint(1);
    g.floor(xr - 0.13, -HW + 0.4, xr + 0.13, HW - 0.4, 6.76, STONE, { down: true, emit: 4.2 });
    for (const s of [-1, 1]) face(g, [[xr + s * 0.13, 6.76, -HW + 0.4], [xr + s * 0.13, 6.76, HW - 0.4], [xr + s * 0.13, H, HW - 0.4], [xr + s * 0.13, H, -HW + 0.4]], [s, 0, 0], STONE2, 4.18);
    g.tint(0);
    const zs = [-HW + 0.56, -2.6, -0.9, 0.9, 2.6, HW - 0.56], gl = [0.5, 0.36, 0.3, 0.36, 0.5];
    for (let i = 0; i < 5; i++) g.floor(b, zs[i], x1, zs[i + 1], H, CEIL, { down: true, emit: 4 + gl[i] / 2 });
    // the floor
    c.f.floor(b, -HW + 0.05, x1, HW - 0.05, 0, '#ffffff');
    if (clk.due()) { yield 'names: walls'; clk.go(); }
  }
  for (const c of chunks.values()) {
    const m = c.g.mesh(hallMat, frame); group.add(m);
    const f = c.f.mesh(floorMat, frame); group.add(f);
    yield 'names: shell meshes';
  }
}

// The door in the back wall to the stair up to the fair: a stone surround filling the lower shelves of bay 197, a
// moulded frame, the reveal, and a short way in behind it (the opening stands in the reveal and hides the rest).
function doorway(deck) {
  const g = deck.bucket(DOOR.x, HW, 'door').g, w = 1, b = bayX(KD), x0 = b + PIL, x1 = b + BW;
  const dx0 = DOOR.x - DOOR.w / 2, dx1 = DOOR.x + DOOR.w / 2, top = shelfY(9) - 0.03, dh = DOOR.h;
  upright(g, w, 0, x0, Y0 - 0.03, dx0, top, STONE, 0);
  upright(g, w, 0, dx1, Y0 - 0.03, x1, top, STONE, 0);
  upright(g, w, 0, dx0, dh, dx1, top, STONE, 0);
  // the frame
  for (const [a0, a1, y0, y1] of [[dx0 - 0.14, dx0, 0, dh + 0.14], [dx1, dx1 + 0.14, 0, dh + 0.14], [dx0 - 0.14, dx1 + 0.14, dh, dh + 0.14]]) {
    upright(g, w, -0.05, a0, y0, a1, y1, '#e6dfd4', 0);
    across(g, w, a0, y0, y1, -0.05, 0, -1, STONE2, 0); across(g, w, a1, y0, y1, -0.05, 0, 1, STONE2, 0);
  }
  level(g, w, dh + 0.14, dx0 - 0.14, dx1 + 0.14, -0.05, 0, 1, '#e6dfd4', 0);
  // the reveal, and the way in: dark, as the stair beyond is kept for the fair's bulbs
  across(g, w, dx0, 0, dh, 0, DOOR.depth, 1, STONE2, 0); across(g, w, dx1, 0, dh, 0, DOOR.depth, -1, STONE2, 0);
  level(g, w, dh, dx0, dx1, 0, DOOR.depth, -1, STONE2, 0);
  level(g, w, 0.002, dx0, dx1, -0.05, DOOR.depth, 1, '#9a8f84', 0);
  across(g, w, dx0, 0, dh, DOOR.depth, 3, 1, '#2a2b38', 0); across(g, w, dx1, 0, dh, DOOR.depth, 3, -1, '#2a2b38', 0);
  level(g, w, dh, dx0, dx1, DOOR.depth, 3, -1, '#1d2233', 0); level(g, w, 0.002, dx0, dx1, DOOR.depth, 3, 1, '#3a3340', 0);
  upright(g, w, 3, dx0, 0, dx1, dh, '#1d2233', 0);
}

// ---------------------------------------------------------------- people of the page's own
// The kit's people (kit/human.js), built here rather than by the deck when they must hold something: a baby, a phial,
// a rope, a list, a slate. The kit's figure is posed at its joints as its own shader poses it (an arm swings forward
// at the shoulder by arms[i] radians, the forearm at the elbow by elbows[i]; 0 is the left arm, the figure's +x),
// and at the hip and knee by bend [thigh forward, knee back] if it sits (on a seat whose top is at height seat, or on
// the floor at seat 0), and is painted with its own look. Those the camera comes close to are built at the nearest
// level of detail, with faces; eyes can be shut.
const FOLK = makeFolkKit(), FIGS = new Map();
const figKey = (o) => (o.cast || 'a1') + '|' + (o.lod || 0);
/** build the meshes a list of figures needs, one a step */
function* castFigures(list) {
  for (const o of list) {
    const key = figKey(o);
    if (FIGS.has(key)) continue;
    FIGS.set(key, FOLK.build({ ...FOLK.CAST[o.cast || 'a1'], lod: o.lod || 0 }));
    yield 'names: people cast';
  }
}
const aboutX = (y, z, cy, cz, a) => { const dy = y - cy, dz = z - cz, co = Math.cos(a), s = Math.sin(a); return [cy + dy * co - dz * s, cz + dy * s + dz * co]; };
/** draw one figure into g: { cast, lod, p, yaw, skin, hair, top, legs, shoes, arms, elbows, bend, seat, look, eyesShut, lie } */
function figure(g, o) {
  const m = FIGS.get(figKey(o)), k = m.k, J = FOLK.J;
  const A = o.arms || [0.02, 0.02], E = o.elbows || [0.14, 0.14], look = o.look || 0;
  const skin = rgb(o.skin || SKIN[1]);
  const cols = [rgb('#8a8580'), skin, rgb(o.hair || HAIR[0]), rgb(o.top || PAL.night), rgb(o.legs || '#34363e'), rgb(o.shoes || '#2b2725'), o.eyesShut ? skin.map((v) => v * 0.72) : rgb('#1b1513')];
  const P = figPose(o, k, A, E, look);
  const y0 = o.seat === undefined ? 0 : o.seat + 0.075 - J.hip[1] * k;
  g.at(o.p[0], o.p[1] + y0, o.p[2], o.yaw || 0, o.scale || 1);
  if (o.lie) g.rot('z', -Math.PI / 2);
  for (const t of m.tris) {
    const c = cols[t.part] || cols[0], ao = (t.v[0].ao + t.v[1].ao + t.v[2].ao) / 3;
    g.tri(P(t.v[0]), P(t.v[1]), P(t.v[2]), [c[0] * ao, c[1] * ao, c[2] * ao]);
  }
  if (o.lie) g.pop();
  g.pop();
}
function figPose(o, k, A, E, look) {
  const J = FOLK.J, sy = J.shoulder[1] * k, sz = J.shoulder[2] * k, ey = J.elbow[1] * k, ez = J.elbow[2] * k;
  const hy = J.hip[1] * k, hz = J.hip[2] * k, ky = J.knee[1] * k, kz = J.knee[2] * k, B = o.bend;
  return (q) => {
    let [x, y, z] = q.p; const [ch, wu, wl] = q.rig;
    if (ch === 3 || ch === 4) {
      const i = ch - 3;
      [y, z] = aboutX(y, z, ey, ez, -E[i] * wl);
      [y, z] = aboutX(y, z, sy, sz, -A[i] * wu);
    } else if ((ch === 1 || ch === 2) && B) {
      [y, z] = aboutX(y, z, ky, kz, B[1] * wl);
      [y, z] = aboutX(y, z, hy, hz, -B[0] * wu);
    } else if (ch === 5 && look) { const c = Math.cos(look * wu), s = Math.sin(look * wu); [x, z] = [x * c + z * s, z * c - x * s]; }
    return [x, y, z];
  };
}
/** where a figure's hand i (0 left, 1 right) is, in the deck's flat space */
function handOf(o, i) {
  const m = FIGS.get(figKey(o)), k = m.k, J = FOLK.J, P = figPose(o, k, o.arms || [0.02, 0.02], o.elbows || [0.14, 0.14], 0);
  const [x, y, z] = P({ p: [J.wrist[0] * k * (i ? -1 : 1), J.wrist[1] * k - 0.06 * k, J.wrist[2] * k + 0.02], rig: [3 + i, 1, 1] });
  const y0 = o.seat === undefined ? 0 : o.seat + 0.075 - J.hip[1] * k, a = o.yaw || 0, c = Math.cos(a), s = Math.sin(a), sc = o.scale || 1;
  return [o.p[0] + (x * c + z * s) * sc, o.p[1] + y0 + y * sc, o.p[2] + (-x * s + z * c) * sc];
}
// the kit's blob() winds its faces inward: drawn through a mirror they face out
const ball = (g, x, y, z, r, detail, col, opts) => { g.at(0, 0, 0, 0, [-1, 1, 1]); g.blob(-x, y, z, r, detail, col, opts); g.pop(); };
// a baby wrapped in a blanket, upright, its middle at the origin, facing +z: the bundle, a small round head, a cap
function baby(g) {
  ball(g, 0, 0, 0, [0.085, 0.13, 0.075], 1, '#df9fb6', { shadeBottom: 0.8, seed: 11, lump: 0.1 });
  ball(g, 0, 0.02, 0.01, [0.09, 0.07, 0.08], 0, '#e8b3c6', { shadeBottom: 0.85, seed: 12 });
  ball(g, 0, 0.165, 0.008, [0.056, 0.06, 0.056], 1, SKIN[3], { shadeBottom: 0.85, seed: 13 });
  ball(g, 0, 0.2, -0.004, [0.058, 0.036, 0.058], 0, '#f6efe4', { shadeBottom: 0.9, seed: 14 });
}
// a flat thing held level between a figure's two hands (a tray with a phial in it, a ledger, a slate): its middle,
// its width, and the figure's yaw
function between(o) { const a = handOf(o, 0), b = handOf(o, 1); return { c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], w: Math.hypot(a[0] - b[0], a[2] - b[2]) + 0.08, yaw: o.yaw || 0 }; }

// The family at the wall: the man holding the baby at his shoulder, turned to the wall, and reading her the name on
// the plate (the baby carries Ansel Oduya's share: her card hangs under his plate); her mother a step back; her
// brother, who has seen enough of the wall. And the hall's own people: the bell-ringer, the one at the desk.
const MAN = { cast: 'a1', lod: 0, p: [HX + 0.6, 0, -HW + 0.52], yaw: Math.atan2(-0.42, -1), skin: SKIN[2], hair: HAIR[3], top: '#2c3550', legs: '#2c2c33',
  arms: [0.55, 0.62], elbows: [1.85, 1.55], look: 0.3 };
const RINGER = { cast: 'b2', lod: 1, p: [BELL.x + 0.38, 0, -0.69], yaw: 0, skin: SKIN[4], hair: HAIR[6], top: PAL.blue, legs: '#2f3340', arms: [2.65, 2.5], elbows: [0.3, 0.45] };
const LADDER_MAN = { cast: 'b2', lod: 1, yaw: Math.PI, skin: SKIN[0], hair: HAIR[1], top: PAL.blue, legs: '#2a2e3a', arms: [0.45, 2.5], elbows: [0.9, 0.35], look: 0.2 };
const DESK = { cast: 'a2', lod: 1, p: [DOOR.x + 2.55, 0, HW - 1.15], yaw: Math.PI, skin: SKIN[1], hair: HAIR[7], top: PAL.blue, legs: '#2f3340', arms: [0.55, 0.5], elbows: [0.95, 1.0], look: 0.2 };
function* family(deck, frame) {
  yield* castFigures([MAN, RINGER, DESK, LADDER_MAN]);
  const g = new Geo();
  figure(g, MAN);
  // the baby against his left shoulder, held up so her head is by his
  g.at(MAN.p[0], 0, MAN.p[2], MAN.yaw); g.at(0.12, 1.3, 0.17, 0.25); baby(g); g.pop(); g.pop();
  yield 'names: family';
  figure(g, RINGER);
  figure(g, DESK);
  yield 'names: family';
  const m = g.mesh(litMaterial(deck.rig, { bend: frame, soft: 0.45 }), frame);
  yield 'names: family';
  deck.group.add(m);
  // her mother and her brother are the kit's
  deck.people([
    { p: [HX + 1.6, 0, -HW + 1.3], yaw: Math.atan2(-0.55, -1), color: '#5a466a' },
    { p: [HX + 1.15, 0, -HW + 1.7], yaw: Math.atan2(1, 0.6), child: true, color: '#c9563c' },
  ]);
}

// The real glass round Ansel's phial (bays 171 and 172, the ten lowest shelves: the hole the wall's shader leaves),
// and the twelve plates that can be read.
const NAMES = [
  [171, 6, 'Mirela Stone', 104], [171, 7, 'Tobiah Fenn', 88], [171, 8, 'Sunniva Achterberg', 117], [171, 9, 'Isak Mwale', 101],
  [171, 10, 'Rosalind Ota', 79], [172, 0, 'Hal Brennick', 110], [172, 1, 'Wei Lun Okafor', 99], [172, 2, 'Dorrit Lane', 93],
  [172, 3, 'Piet Amsel', 121], [172, 4, 'Ansel Oduya', 96], [172, 5, 'Leocadia Rhee', 85], [172, 6, 'Jonas Kell', 107],
];
function* realGlass(deck, frame) {
  const g = new Geo(), rng = makeRng('names glass');
  for (const k of [KH - 1, KH]) for (let r = 0; r < 10; r++) {
    for (let c = 0; c < NC; c++) {
      const hero = k === KH && c === HC && r === HR;
      if (!hero && rng() < 0.016) { rng(); continue; }
      phialGeo(g, colX(k, c), shelfY(r), -HW - DP, rng);
    }
    yield 'names: glass';
  }
  const m = g.mesh(phialMaterial(deck, frame), frame);
  deck.group.add(m);
  // two notes left folded against phials, one by Ansel's
  for (const [k, c, r, col] of [[KH, 6, HR, '#f3ecdf'], [KH - 1, 2, HR + 2, '#f4e2e6']]) foldedNote(deck.bucket(colX(k, c), -HW, 'notes').g, colX(k, c) + 0.024, shelfY(r), -HW - DP + 0.022, col);
}
// Under some plates a card is tied: in an open drum the dead's share goes on in a newborn, and both names are read
// together, so the newborn's name is hung under the plate in the family's own hand. Most do not have one yet.
const CARRIED = {
  'Ansel Oduya': [['Carried now by', 'Nell Abara', 'eleven weeks'], '#f8e8ec', -0.035],
  'Piet Amsel': [['Carried now by', 'Tamsin Ruiz', 'four days'], '#f3ecdc', 0.05],
  'Rosalind Ota': [['Carried now by', 'Ivo Bright', 'a month'], '#eef0e4', -0.06],
};

// The twelve plates are lettered here rather than by the deck: its signs are lettered by their size, and a plate a
// hand wide gets too few pixels for a name read from half a metre.
const PLATE_VERT = /* glsl */`
${BEND_PARS}
varying vec3 vW; varying vec3 vF; varying vec3 vN; varying vec2 vUv;
void main() {
  vec3 p = position, n = vec3(0.0, 0.0, 1.0);
  vF = p; vUv = uv;
  kBend(p, n);
  vW = p; vN = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const plateFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform sampler2D uMap; uniform vec3 uPanel;
varying vec3 vW; varying vec3 vF; varying vec3 vN; varying vec2 vUv;
${rig.glsl}
void main() {
  ${CLIP_FRAG}
  vec3 t = texture2D(uMap, vUv).rgb;
  vec3 c = t * t * (kLight(vW, normalize(vN), vF, vec3(0.0, 0.0, 1.0)) * 0.7 + uPanel * 0.3);
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;
function plates(deck, frame) {
  const PW = 512, PH = 98, CWp = 336, CHp = 156, cv = document.createElement('canvas');
  cv.width = PW * 2; cv.height = PH * 6 + CHp + 8;
  const cx = cv.getContext('2d'), pos = [], uv = [], idx = [];
  NAMES.forEach(([k, c, name, age], i) => {
    const ox = (i % 2) * PW, oy = Math.floor(i / 2) * PH;
    cx.fillStyle = '#ddd3c4'; cx.fillRect(ox, oy, PW, PH);
    cx.strokeStyle = 'rgba(60,50,44,0.35)'; cx.lineWidth = 3; cx.strokeRect(ox + 6, oy + 6, PW - 12, PH - 12);
    cx.fillStyle = '#2a2522'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.font = "500 44px 'Cormorant Garamond', Georgia, serif"; cx.fillText(name, ox + PW / 2, oy + 38);
    cx.font = "italic 600 28px 'Cormorant Garamond', Georgia, serif"; cx.fillText('aged ' + age, ox + PW / 2, oy + 74);
    const x = colX(k, c), y = HY - 0.0125, z = -HW - LIP + 0.0015, w = 0.076, h = 0.0145, n = pos.length / 3;
    pos.push(x - w, y - h, z, x + w, y - h, z, x + w, y + h, z, x - w, y + h, z);
    const u0 = ox / cv.width, u1 = (ox + PW) / cv.width, v0 = oy / cv.height, v1 = (oy + PH) / cv.height;
    uv.push(u0, v1, u1, v1, u1, v0, u0, v0);
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  });
  // a quad from four flat corners to a rectangle of the canvas
  const quad = (P, px0, py0, px1, py1) => {
    const n = pos.length / 3;
    for (const q of P) pos.push(q[0], q[1], q[2]);
    const u0 = px0 / cv.width, u1 = px1 / cv.width, v0 = py0 / cv.height, v1 = py1 / cv.height;
    uv.push(u0, v1, u1, v1, u1, v0, u0, v0);
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  // the thread's colour, a few pixels in a corner
  const ty = PH * 6 + CHp + 2;
  cx.fillStyle = '#8a2c3a'; cx.fillRect(cv.width - 8, ty, 6, 5);
  let ci = 0;
  for (const [k, c, name] of NAMES) {
    const card = CARRIED[name];
    if (!card) continue;
    const [lines, ground, ang] = card, ox = ci * (CWp + 4), oy = PH * 6;
    ci++;
    cx.fillStyle = ground; cx.fillRect(ox, oy, CWp, CHp);
    cx.fillStyle = 'rgba(120,90,70,0.25)'; cx.fillRect(ox + CWp / 2 - 5, oy + 8, 10, 10);
    cx.fillStyle = '#2b2a3a'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.font = "500 34px 'Caveat', 'Segoe Print', cursive"; cx.fillText(lines[0], ox + CWp / 2, oy + 38);
    cx.font = "600 48px 'Caveat', 'Segoe Print', cursive"; cx.fillText(lines[1], ox + CWp / 2, oy + 84);
    cx.font = "500 32px 'Caveat', 'Segoe Print', cursive"; cx.fillText(lines[2], ox + CWp / 2, oy + 128);
    // hung on a thread 6 mm under the plate, a little crooked
    const x = colX(k, c), yc = HY - 0.027 - 0.008 - 0.021, z = -HW - LIP + 0.0028, w = 0.045, h = 0.021, ca = Math.cos(ang), sa = Math.sin(ang);
    const at = (dx, dy) => [x + dx * ca - dy * sa, yc + dx * sa + dy * ca, z];
    quad([at(-w, -h), at(w, -h), at(w, h), at(-w, h)], ox, oy, ox + CWp, oy + CHp);
    const top = at(0, h), yt = HY - 0.0268;
    quad([[top[0] - 0.0005, top[1], z], [top[0] + 0.0005, top[1], z], [x + 0.0005, yt, z], [x - 0.0005, yt, z]], cv.width - 7, ty + 1, cv.width - 3, ty + 4);
  }
  const tex = new CanvasTexture(cv);
  tex.flipY = false; tex.anisotropy = 8; tex.minFilter = LinearMipmapLinearFilter; tex.generateMipmaps = true;
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  geo.setIndex(idx);
  const mat = new ShaderMaterial({
    uniforms: { ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) }, uMap: { value: tex }, uPanel: { value: vec3col(PANEL, PANEL_K) } },
    vertexShader: PLATE_VERT, fragmentShader: plateFrag(deck.rig), side: FrontSide,
  });
  const m = new Mesh(geo, mat);
  m.frustumCulled = false;
  return m;
}

// ---------------------------------------------------------------- the bell
// A steel bell 0.6 m across, hung from a beam across the gallery on a stock that turns about a line along x, so that
// it swings along the axis (see the sums at the top). A wheel on the stock takes the rope down to the ringer. It is
// rung once at TBELL: pulled off a quarter swing before, then left to swing down, a period of 1.35 s, dying away.
const BELL_W = 2 * Math.PI / BELL.period, BELL_TAU = 6.5, WHEEL_R = 0.42, ROPE_X = 0.38;
function bellAngle(t) {
  const s = t - (TBELL - BELL.period / 4);
  if (s <= 0) return 0;
  const ramp = smoothstep(0, 0.25, s);
  return BELL.swing * ramp * Math.exp(-Math.max(s - BELL.period / 4, 0) / BELL_TAU) * Math.sin(BELL_W * s);
}
function makeBell(deck, frame) {
  const bx = BELL.x, py = BELL.pivot, steel = '#6e7378', dark = '#3a3c40';
  // what hangs and stays: the beam under the rib, a crossbar, two straps down to the bearings
  const sg = deck.bucket(bx, 0, 'bell').g;
  sg.box(bx - 0.15, 6.6, -HW + 0.4, bx + 0.15, 6.76, HW - 0.4, dark);
  sg.box(bx - 0.58, 6.52, -0.09, bx + 0.58, 6.6, 0.09, dark);
  for (const s of [-1, 1]) { sg.box(bx + s * 0.55 - 0.03, py - 0.08, -0.05, bx + s * 0.55 + 0.03, 6.52, 0.05, dark); sg.cyl(bx + s * 0.5, py, 0, 0.05, 0.05, 0.04, 8, '#6e6a62'); }
  // what swings: the bell, its stock, the wheel and the clapper
  const g = new Geo();
  const prof = [[0.0, 0.75], [0.08, 0.745], [0.13, 0.725], [0.158, 0.685], [0.166, 0.61], [0.17, 0.5], [0.182, 0.38], [0.205, 0.26], [0.24, 0.16], [0.278, 0.085], [0.302, 0.035], [0.312, 0.008], [0.305, -0.008]];
  // outside (its profile from the crown down to the lip, heights above the lip) and inside, a little smaller
  const outer = prof.map(([r, h]) => [r, py - BELL.lip + h]).reverse(), inner = prof.map(([r, h]) => [Math.max(r - (h < 0.12 ? 0.04 : 0.02), 0.0), py - BELL.lip + Math.max(h, -0.006) - (h > 0.7 ? 0.03 : 0)]);
  g.lathe(bx, 0, 0, outer.map(([r, y]) => [r, y]), 20, steel);
  g.at(0, 0, 0, 0, [1, 1, 1]); g.lathe(bx, 0, 0, inner.map(([r, y]) => [r, y]), 20, '#34363a'); g.pop();
  g.box(bx - 0.5, py - 0.1, -0.08, bx + 0.5, py + 0.06, 0.08, '#5a4434');
  // the wheel: a rim and four spokes, in the y-z plane
  const ring = [];
  for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU; ring.push([bx + ROPE_X, py + Math.sin(a) * WHEEL_R, Math.cos(a) * WHEEL_R]); }
  g.tube(ring, 0.022, 5, '#6a5038');
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; g.tube([[bx + ROPE_X, py, 0], [bx + ROPE_X, py + Math.sin(a) * WHEEL_R, Math.cos(a) * WHEEL_R]], 0.015, 4, '#6a5038'); }
  const bellMesh = g.mesh(litMaterial(deck.rig, { bend: frame, side: 'double', soft: 0 }), frame);
  const cg = new Geo();
  cg.tube([[bx, py - BELL.lip + 0.7, 0], [bx, py - BELL.lip + 0.02, 0]], 0.018, 5, '#3e4044');
  cg.blob(bx, py - BELL.lip - 0.01, 0, [0.05, 0.065, 0.05], 1, '#4a4c50');
  const clapper = cg.mesh(litMaterial(deck.rig, { bend: frame, side: 'double', soft: 0 }), frame);
  // the rope from the wheel's near side down to the ringer, with its sally in Borage's blue and rose
  const rg = new Geo();
  const rz = -WHEEL_R;
  rg.tube([[bx + ROPE_X, py, rz], [bx + ROPE_X, 2.25, rz]], 0.011, 5, '#c9b896');
  for (let i = 0; i < 6; i++) rg.cyl(bx + ROPE_X, 1.55 + i * 0.12, rz, 0.034, 0.034, 0.12, 7, i % 2 ? PAL.rose : PAL.blue);
  rg.tube([[bx + ROPE_X, 2.27, rz], [bx + ROPE_X, 1.2, rz]], 0.011, 5, '#c9b896');
  const rope = rg.mesh(litMaterial(deck.rig, { bend: frame, soft: 0.3 }), frame);
  for (const m of [bellMesh, clapper, rope]) { m.matrixAutoUpdate = false; m.frustumCulled = false; deck.group.add(m); }
  const B = frame.stand(bx, 0, { h: py }), Binv = B.clone().invert(), Rx = new Matrix4(), up = frame.dir(bx, 0, 1, 0);
  return (t) => {
    const th = bellAngle(t), thc = bellAngle(t - 0.07) * 1.12;
    bellMesh.matrix.copy(B).multiply(Rx.makeRotationX(th)).multiply(Binv);
    clapper.matrix.copy(B).multiply(Rx.makeRotationX(thc)).multiply(Binv);
    // the rope comes off the wheel's near side: as the wheel turns the sally rises and falls by its radius times the turn
    rope.matrix.makeTranslation(up.x * WHEEL_R * th, up.y * WHEEL_R * th, up.z * WHEEL_R * th);
    for (const m of [bellMesh, clapper, rope]) m.matrixWorldNeedsUpdate = true;
  };
}

// ---------------------------------------------------------------- the rolling ladder at today's bay
// It hangs from a brass rail along the frieze and runs on two wheels; the attendant on it is putting up today's
// phials, one every few minutes (the next goes up at TFILL), and rolls along a column or two between. A tray for
// catching hangs on its anti side, where a dropped glass would land (see the sums).
function makeLadder(deck, frame) {
  const lx = LADDER0, zt = -HW + 0.09, zb = -HW + 0.95, yt = 6.5, steel = '#6e6a62', wood = '#8a6a48';
  const zAt = (y) => zb + (zt - zb) * (y / yt);
  // the rail, which stays
  deck.bucket(lx, -HW, 'ladder').g.box(bayX(KT - 3), yt + 0.02, -HW + 0.03, bayX(KT + 4), yt + 0.06, -HW + 0.08, '#b89a5c');
  const g = new Geo();
  for (const s of [-1, 1]) {
    g.tube([[lx + s * 0.24, 0.12, zb], [lx + s * 0.24, yt, zt]], 0.024, 5, wood);
    g.tube([[lx + s * 0.24, yt, zt], [lx + s * 0.24, yt + 0.1, -HW + 0.055]], 0.015, 4, steel);
    g.rot('x', 0).cyl(lx + s * 0.24, 0, zb, 0.06, 0.06, 0.12, 8, '#2f3034').pop();
  }
  for (let y = 0.35; y < yt - 0.2; y += 0.29) { const z = zAt(y); g.box(lx - 0.24, y - 0.018, z - 0.03, lx + 0.24, y + 0.018, z + 0.03, wood); }
  const ys = 2.62, zs = zAt(ys);
  g.box(lx - 0.26, ys - 0.03, zs - 0.06, lx + 0.26, ys, zs + 0.2, '#6a5038');
  // the catch tray, a hand's width anti of the shelf the attendant works at
  g.box(lx - 0.62, 2.18, -HW + 0.05, lx - 0.27, 2.22, -HW + 0.4, steel);
  for (const [a, b] of [[-0.62, -0.27]]) for (const z of [-HW + 0.05, -HW + 0.4]) g.box(lx + a, 2.22, z - 0.01, lx + b, 2.28, z + 0.01, steel);
  // the attendant, on the step, the right hand up at the shelf with a phial in it
  const who = { ...LADDER_MAN, p: [lx + 0.02, ys, zs + 0.04] };
  figure(g, who);
  const mat = litMaterial(deck.rig, { bend: frame, soft: 0.45 });
  const m = g.mesh(mat, frame);
  // the phial in the hand: the next on today's shelf, until it is put up
  const pg = new Geo();
  const hand = handOf({ ...LADDER_MAN, p: [lx + 0.02, ys, zs + 0.04] }, 1);
  phialGeo(pg, hand[0], hand[1] - 0.05, hand[2], makeRng('in hand'));
  const held = pg.mesh(phialMaterial(deck, frame), frame);
  for (const q of [m, held]) { q.frustumCulled = false; deck.group.add(q); }
  return (t) => {
    const r = (ladderX(t) - LADDER0) / frame.floorR;
    m.rotation.z = r; held.rotation.z = r;
    held.visible = t < TFILL;
  };
}

// ---------------------------------------------------------------- the listening booths
// Four cabinets of old walnut against the back wall, open at the front with a curtain drawn back, a lamp in each: the
// only warm light in the gallery. In each a voice is kept, and someone sits with their eyes shut listening to it.
const SITTERS = [
  { cast: 'b1', lod: 0, bend: [1.5, 1.45], arms: [0.15, 0.15], elbows: [0.55, 0.6], skin: SKIN[0], hair: HAIR[7], top: '#5a4a52', legs: '#33303a', look: 0.25 },
  { cast: 'a2', lod: 0, bend: [1.5, 1.45], arms: [0.15, 0.15], elbows: [0.55, 0.6], skin: SKIN[3], hair: HAIR[0], top: '#263238', legs: '#2f3340', look: -0.15 },
  { cast: 'b2', lod: 0, bend: [1.5, 1.45], arms: [0.15, 0.15], elbows: [0.55, 0.6], skin: SKIN[5], hair: HAIR[6], top: '#3a3340', legs: '#2a2a30', look: 0.05 },
];
function* booths(deck, frame, rng) {
  const z1 = HW - 0.07, z0 = HW - 0.99, wd = '#5e4232', wd2 = '#4a3326';
  yield* castFigures(SITTERS);
  const fg = new Geo();
  BOOTHS.forEach((bt, i) => {
    const x = bt.x, b = deck.bucket(x, HW, 'booths'), g = b.g;
    for (const s of [-1, 1]) g.box(x + s * 0.56 - 0.025, 0, z0, x + s * 0.56 + 0.025, 2.35, z1, wd);
    g.box(x - 0.6, 2.35, z0 - 0.04, x + 0.6, 2.44, z1, wd2);
    g.box(x - 0.54, 0, z1 - 0.02, x + 0.54, 2.35, z1, '#5b3a4c');
    g.floor(x - 0.54, z0, x + 0.54, z1 - 0.02, 0.01, '#4a3a3a');
    g.box(x - 0.42, 0.42, z1 - 0.46, x + 0.42, 0.47, z1 - 0.04, '#7a5a48').box(x - 0.42, 0, z1 - 0.44, x + 0.42, 0.42, z1 - 0.42, wd2);
    g.box(x - 0.54, 2.04, z0 - 0.02, x + 0.54, 2.35, z0 + 0.02, wd);
    // the curtain, drawn back to the left in heavy folds
    for (let f = 0; f < 4; f++) g.box(x + 0.36 + f * 0.045, 0.06, z0 + 0.01 + (f % 2) * 0.03, x + 0.41 + f * 0.045, 2.03, z0 + 0.05 + (f % 2) * 0.03, i % 2 ? '#7d4a5a' : '#4a5585');
    // the speaker in the back wall, and the lamp under the roof
    g.box(x - 0.11, 1.62, z1 - 0.045, x + 0.11, 1.84, z1 - 0.02, '#3a2e28');
    g.cyl(x, 2.12, z1 - 0.45, 0.11, 0.06, 0.1, 8, '#f3d9a8', { emit: 2.6 });
    deck.glow([{ p: [x, 2.06, z1 - 0.45], color: '#ffc98a', power: 1.3, size: 0.16 }]);
    const free = i === 3;
    deck.sign(free ? 'Free' : 'Listening', { at: [x, 2.2, z0 - 0.025], n: [0, -1], w: 0.46, h: 0.11, style: 'card', font: 'italic', ground: '#efe6d4', ink: '#3a2c26' });
    if (!free) figure(fg, { ...SITTERS[i], p: [x, 0, z1 - 0.3], seat: 0.47, yaw: Math.PI, eyesShut: true });
  });
  deck.group.add(fg.mesh(litMaterial(deck.rig, { bend: frame, soft: 0.45 }), frame));
  yield 'names: booths';
  deck.zone({ min: [BOOTHS[0].x - 0.6, 0, z0], max: [BOOTHS[3].x + 0.6, 2.3, z1], soft: 0.4, color: '#ffc890', power: 0.6, side: 1, under: 1 });
  // one waiting on a stool for the free one, and the slate beside the first
  const xs = BOOTHS[3].x + 1.05;
  deck.put('stool', { p: [xs, 0, HW - 0.75], yaw: 0, color: '#7a5a48' });
  deck.people([{ p: [xs, 0.48, HW - 0.75], sit: true, yaw: Math.PI * 0.85, color: '#3a3340' }]);
  const ex = BOOTHS[0].x - 1.3, ez = HW - 0.32;
  deck.put('noticeboard', { p: [ex, 0, ez], yaw: 0, color: '#5f4630' });
  deck.sign(['Booth 3 plays one song', 'over and over.', 'We know.', 'Her family asked us to.'], { at: [ex, 1.38, ez - 0.03], n: [0, -1], w: 1.1, h: 0.9, style: 'chalk', head: false });
}

// ---------------------------------------------------------------- the living
// 492 come home to this hall a day, one every three minutes, each with a family: today's bay is never quiet. A knot
// of people round the ladder, families waiting their turn with the phial carried in a little open case, an attendant
// with the book, children bored on the floor. And along the gallery the ordinary: a man eating his lunch on a bench,
// two old friends laughing, a school class on the floor in front of one bay being told about somebody, a girl with a
// slate copying a name, a man asleep.
const T = (o) => ({ lod: 1, ...o });
const KNOT_HOLD = [
  T({ cast: 'b2', lod: 0, p: [36.7, 0, -3.15], yaw: Math.PI + 0.25, skin: SKIN[1], hair: HAIR[2], top: '#46395a' }),
  T({ cast: 'a3', lod: 0, p: [38.2, 0, -2.75], yaw: Math.PI + 0.45, skin: SKIN[4], hair: HAIR[0], top: '#2a3a46' }),
  T({ cast: 'a1', lod: 0, p: [43.3, 0, -3.0], yaw: Math.PI - 0.5, skin: SKIN[0], hair: HAIR[5], top: '#3d3a36' }),
  T({ cast: 'b1', lod: 0, p: [45.0, 0, -2.45], yaw: Math.PI - 0.75, skin: SKIN[3], hair: HAIR[1], top: '#7a3c44' }),
].map((o) => ({ ...o, arms: [0.42, 0.42], elbows: [1.3, 1.3] }));
const KNOT_BOOK = T({ cast: 'a3', lod: 0, p: [41.3, 0, -2.4], yaw: 0.35, skin: SKIN[2], hair: HAIR[7], top: PAL.blue, legs: '#2f3340', arms: [0.5, 0.48], elbows: [1.15, 1.2], look: -0.4 });
const KNOT_KIDS = [
  T({ cast: 'c1', p: [37.5, 0, -4.05], yaw: 0.5, skin: SKIN[4], hair: HAIR[0], top: '#e2c14a', seat: 0.02, bend: [2.1, 1.6], arms: [0.55, 0.55], elbows: [0.95, 0.95] }),
  T({ cast: 'c2', p: [44.3, 0, -4.15], yaw: -0.4, skin: SKIN[1], hair: HAIR[6], top: '#3f8a7a', seat: 0.02, bend: [2.1, 1.6], arms: [0.6, 0.9], elbows: [1.0, 0.5], look: 0.6 }),
  T({ cast: 'c1', p: [42.6, 0, -1.0], yaw: Math.PI, skin: SKIN[0], hair: HAIR[5], top: '#c9563c', seat: 0.02, bend: [2.1, 1.6], arms: [0.3, 0.3], elbows: [0.2, 0.2] }),
];
const CLASS = [];
for (let i = 0; i < 11; i++) {
  const row = i < 6 ? 0 : 1, x = 19.7 + (i % 6) * 0.62 + row * 0.3 + Math.sin(i * 7.1) * 0.08;
  CLASS.push(T({ cast: i % 3 ? 'c1' : 'c2', p: [x, 0, HW - 1.45 - row * 0.62], yaw: Math.sin(i * 3.3) * 0.25, skin: SKIN[i % 6], hair: HAIR[(i * 5) % 8], top: ['#4f6f8f', '#c9563c', '#e2c14a', '#6f9a3e', '#a34b86', '#d98c2b'][i % 6], seat: 0.02, bend: [2.1, 1.6], arms: [0.55, 0.55], elbows: [0.95, 0.95], look: Math.sin(i * 1.9) * 0.4 }));
}
const TEACHER = T({ cast: 'b1', p: [21.6, 0, HW - 0.55], yaw: -Math.PI / 2 + 0.55, skin: SKIN[2], hair: HAIR[4], top: '#6f9a3e', arms: [0.05, 2.05], elbows: [0.2, 0.15], look: -0.7 });
const EATER = T({ cast: 'a1', lod: 0, p: [bayX(180) + 0.9, 0, 0.43], yaw: 0, seat: 0.45, bend: [1.5, 1.45], skin: SKIN[4], hair: HAIR[1], top: '#7a4a2e', arms: [0.32, 0.4], elbows: [1.0, 2.45], look: 0.35 });
const SLEEPER = T({ cast: 'a2', p: [bayX(184) + 1.2 + 0.85, 0.62, -0.42], yaw: Math.PI, skin: SKIN[1], hair: HAIR[3], top: '#3a3340', lie: true, bend: [0.5, 0.8], arms: [0.7, 0.6], elbows: [1.3, 1.4] });
const FRIENDS = [
  T({ cast: 'a3', p: [33.3, 0, 2.75], yaw: 0.9, skin: SKIN[0], hair: HAIR[8], top: '#7b6c58', arms: [0.1, 0.7], elbows: [0.2, 1.9], look: 0.2 }),
  T({ cast: 'b2', p: [34.05, 0, 3.25], yaw: 0.9 - Math.PI, skin: SKIN[3], hair: HAIR[7], top: '#5b4b9a', arms: [0.05, 0.05], elbows: [0.3, 0.3], look: -0.5 }),
];
const COPIER = T({ cast: 'b3', lod: 0, p: [29.6, 0, -HW + 0.72], yaw: Math.PI, skin: SKIN[5], hair: HAIR[0], top: '#3a6ea5', arms: [0.55, 0.5], elbows: [0.75, 0.8], look: -0.2 });

function* living(deck, frame, rng, low) {
  const all = [...KNOT_HOLD, KNOT_BOOK, ...KNOT_KIDS, ...CLASS, TEACHER, EATER, SLEEPER, ...FRIENDS, COPIER];
  yield* castFigures(all);
  const g = new Geo(), pg = new Geo(), wood = '#7a5a3c';
  for (let i = 0; i < all.length; i++) { figure(g, all[i]); if (i % 6 === 5) yield 'names: the living'; }
  // the cases the phials come home in: open, lined, carried level
  for (const o of KNOT_HOLD) {
    const b = between(o), c = Math.cos(b.yaw), s = Math.sin(b.yaw);
    g.at(b.c[0], b.c[1], b.c[2], b.yaw);
    g.box(-b.w / 2, -0.03, -0.06, b.w / 2, -0.005, 0.06, wood).box(-0.05, -0.005, -0.04, 0.05, 0.0, 0.04, '#c9b9c9');
    g.pop();
    phialGeo(pg, b.c[0], b.c[1], b.c[2], makeRng('case' + o.p[0]));
  }
  // the attendant's book, open; the copier's slate; the eater's lunch; the sleeper's bag under his head
  { const b = between(KNOT_BOOK); g.at(b.c[0], b.c[1], b.c[2], b.yaw); g.rot('x', -0.35); g.box(-0.2, -0.012, -0.13, 0.0, 0.0, 0.13, '#efe8d8').box(0.0, -0.012, -0.13, 0.2, 0.0, 0.13, '#e9e1cf').box(-0.21, -0.02, -0.135, 0.21, -0.012, 0.135, '#5a3a2a'); g.pop(); }
  { const b = between(COPIER); g.at(b.c[0], b.c[1] + 0.04, b.c[2], b.yaw); g.rot('x', -0.9); g.box(-0.17, -0.012, -0.12, 0.17, 0.0, 0.12, '#2c3330').box(-0.19, -0.02, -0.14, 0.19, -0.012, 0.14, '#8a6a48'); g.pop(); }
  { const h = handOf(EATER, 1); g.at(h[0], h[1] + 0.03, h[2], EATER.yaw); g.box(-0.05, -0.02, -0.03, 0.05, 0.02, 0.03, '#e8cf9a').box(-0.052, -0.004, -0.032, 0.052, 0.004, 0.032, '#7a9a4a'); g.pop(); }
  deck.put('bowl', { p: [bayX(180) + 1.55, 0.45, 0.4], yaw: 0, color: '#e3ddd0' });
  g.box(SLEEPER.p[0] - 1.9, 0.45, -0.6, SLEEPER.p[0] - 1.55, 0.56, -0.25, '#4a5585');
  yield 'names: the living';
  const gm = g.mesh(litMaterial(deck.rig, { bend: frame, soft: 0.45 }), frame);
  yield 'names: the living';
  deck.group.add(gm);
  deck.group.add(pg.mesh(phialMaterial(deck, frame), frame));
  // the rest of the knot round the ladder: the kit's people, standing in families, a few children among them
  const spots = [], taken = [...KNOT_HOLD, KNOT_BOOK, ...KNOT_KIDS].map((o) => o.p);
  for (let i = 0, tries = 0; i < 24 && tries < 400; tries++) {
    const x = rng.f(35.0, 46.5), z = i < 19 ? rng.f(-4.35, -2.3) : rng.f(-0.7, 0.5);
    if (x > LADDER0 - 0.7 && x < LADDER1 + 0.7 && z < -3.4) continue;
    if (taken.some((p) => Math.hypot(p[0] - x, p[2] - z) < 0.62)) continue;
    taken.push([x, 0, z]);
    const toLadder = Math.atan2(LADDER0 - x, -HW + 0.5 - z) + rng.f(-0.6, 0.6);
    spots.push({ p: [x, 0, z], yaw: toLadder, color: rng.pick(DARK), child: rng() < 0.15 });
    i++;
  }
  deck.people(spots.filter((s) => !nearLow(low, s.p[0], s.p[2], 0.75)));
}
function nearLow(low, x, z, r) { for (const p of low) if (Math.abs(p.x - x) < r && Math.hypot(p.x - x, p.z - z) < r) return true; return false; }

// Things people have left at the foot of the wall, for the one whose name is above: flowers in pots, a toy horse,
// a pair of skates, a loaf, a kite, a ball, a pair of shoes, a book, a paper bunch.
function leftThing(g, kind, x, w, rng) {
  const z = w === 0 ? -HW + 0.18 : HW - 0.18, f = w === 0 ? 1 : -1;
  g.at(x, 0, z, w === 0 ? 0 : Math.PI);
  if (kind === 'horse') { g.box(-0.1, 0.1, -0.03, 0.1, 0.18, 0.03, '#c9563c').box(0.07, 0.16, -0.025, 0.12, 0.27, 0.025, '#c9563c').box(-0.09, 0, -0.03, -0.06, 0.1, 0.03, '#7a4a2e').box(0.06, 0, -0.03, 0.09, 0.1, 0.03, '#7a4a2e').box(-0.13, 0.15, -0.006, -0.1, 0.22, 0.006, '#e2c14a'); }
  else if (kind === 'skates') { for (const s of [-0.07, 0.07]) { g.box(s - 0.04, 0.03, -0.12, s + 0.04, 0.09, 0.1, '#e9e1d4').box(s - 0.035, 0.09, -0.12, s + 0.035, 0.2, -0.02, '#e9e1d4'); for (const zz of [-0.08, 0.07]) g.box(s - 0.045, 0, zz - 0.025, s + 0.045, 0.035, zz + 0.025, '#d24a5a'); } }
  else if (kind === 'loaf') { g.blob(0, 0.06, 0, [0.15, 0.07, 0.08], 1, '#b9844a', { shadeBottom: 0.7, lump: 0.1, seed: 4 }); }
  else if (kind === 'kite') { g.rot('x', -0.22 * f * f); g.quad([0, 0.08, 0.02], [0.24, 0.42, 0.04], [0, 0.95, 0.06], [-0.24, 0.42, 0.04], '#e9a6c2').quad([0, 0.08, 0.021], [-0.24, 0.42, 0.041], [0, 0.95, 0.061], [0.24, 0.42, 0.041], '#e9a6c2'); g.box(-0.24, 0.41, 0.045, 0.24, 0.43, 0.06, '#7a5a3c'); g.pop(); for (let i = 0; i < 4; i++) g.box(0.03 + i * 0.07, 0.03, 0.12 + i * 0.04, 0.07 + i * 0.07, 0.05, 0.15 + i * 0.04, i % 2 ? PAL.blue : PAL.gold); }
  else if (kind === 'ball') { g.blob(0, 0.1, 0.06, 0.1, 1, '#d9563c', { shadeBottom: 0.7, seed: 6 }); }
  else if (kind === 'shoes') { for (const s of [-0.06, 0.06]) g.box(s - 0.04, 0, -0.06, s + 0.04, 0.05, 0.1, '#3a6ea5').box(s - 0.04, 0.05, -0.06, s + 0.04, 0.08, 0.0, '#3a6ea5'); }
  else if (kind === 'book') { g.box(-0.1, 0, -0.07, 0.1, 0.035, 0.07, '#5b4b9a').box(-0.095, 0.035, -0.065, 0.095, 0.04, 0.065, '#efe6d4'); }
  else if (kind === 'paper') { g.rot('x', -0.35); g.cyl(0, 0.0, 0, 0.02, 0.09, 0.32, 6, '#efe6d4', { smooth: false }); g.blob(0, 0.36, 0, [0.1, 0.07, 0.1], 0, rng.pick([PAL.rose, '#f1d27a', '#e9e3f2']), { lump: 0.3, seed: 9, shadeBottom: 0.8 }); g.pop(); }
  g.pop();
}

// ---------------------------------------------------------------- benches, visitors, words, the door's bulbs
function furnish(deck, rng, dens, low) {
  const spots = [];
  // benches down the middle, back to back, every four bays; people on some, a bowl beside one
  for (let k = 120; k < 250; k += 4) {
    const x = bayX(k) + 1.2;
    for (const s of [-1, 1]) {
      const z = s * 0.4;
      if (!deck.clear(x, 0.9, z, 1.5)) continue;
      deck.put('bench', { p: [x, 0, z], yaw: s < 0 ? 0 : Math.PI, scale: [1.3, 1, 1], color: rng.pick(['#e8e1d6', '#d9d0c2', '#cfc6b8']) });
      if (rng() < 0.45 * dens) spots.push({ p: [x + rng.f(-0.6, 0.6), 0.45, z + s * 0.03], sit: true, yaw: s < 0 ? Math.PI : 0, color: rng.pick(DARK) });
    }
  }
  // near the flight: two on the floor against the back wall, a man reading the front wall, a woman on the floor with
  // a flask looking up at one high up, a couple, and people at the notices by the door
  spots.push({ p: [4.4, 0.02, HW - 0.42], sit: true, yaw: Math.PI, color: '#263238' }, { p: [5.05, 0.02, HW - 0.45], sit: true, yaw: Math.PI + 0.3, color: '#7a4a2e' });
  spots.push({ p: [8.7, 0, -HW + 0.62], yaw: Math.PI, color: '#3d3a36' });
  spots.push({ p: [16.3, 0.02, -HW + 0.45], sit: true, yaw: 0, color: '#4f5f99' });
  deck.put('pot', { p: [16.75, 0, -HW + 0.34], yaw: 0, color: '#c9b9a0', scale: 0.8 });
  spots.push({ p: [24.5, 0, HW - 0.62], yaw: 0, color: '#2f2a35' }, { p: [25.05, 0, HW - 0.66], yaw: 0.2, color: '#5a4a52' });
  spots.push({ p: [DOOR.x - 1.85, 0, HW - 0.95], yaw: 0.2, color: '#22303a' }, { p: [DOOR.x - 1.15, 0, HW - 1.05], yaw: -0.15, color: '#463c4a', child: true });
  spots.push({ p: [32.5, 0, HW - 0.6], yaw: 0, color: '#3a3340' }, { p: [46.2, 0, -HW + 0.6], yaw: Math.PI, color: '#1d2233' });
  // the rest of the gallery's visitors, at the walls, sitting at their feet, strolling
  for (let x = -330; x < 400; x += rng.f(2.5, 9) / dens) {
    if (x > -6 && x < 66) continue;
    const r = rng(), w = rng() < 0.5 ? 0 : 1, zf = w === 0 ? -1 : 1;
    if (r < 0.55) {
      const n = rng() < 0.3 ? 2 : 1;
      for (let i = 0; i < n; i++) spots.push({ p: [x + i * 0.55, 0, zf * (HW - rng.f(0.5, 0.9))], yaw: w === 0 ? Math.PI : 0, color: rng.pick(DARK), child: rng() < 0.1 });
    } else if (r < 0.7) spots.push({ p: [x, 0.02, zf * (HW - 0.42)], sit: true, yaw: w === 0 ? 0 : Math.PI, color: rng.pick(DARK) });
    else spots.push({ p: [x, 0, rng.f(-2.8, 2.8)], walk: rng.f(0.6, 1.6), color: rng.pick(DARK), child: rng() < 0.12 });
  }
  deck.people(spots.filter((s) => deck.clear(s.p[0], s.p[1] + 1.0, s.p[2], 1.1) && !nearLow(low, s.p[0], s.p[2], 0.75)));
  // walking the length of it, slowly, both ways
  for (const [z, dir, n] of [[-2.2, 1, 5], [2.0, -1, 5], [-0.95, -1, 3], [3.1, 1, 3]]) deck.walkersAlong({ from: [dir > 0 ? -340 : 410, 0, z], to: [dir > 0 ? 410 : -340, 0, z], n: Math.round(n * dens), speed: 1.05, spread: 0.3, child: 0.08 });
  // two children racing anti down the gallery (lighter that way), and their aunt following at a walk
  deck.walkersAlong({ from: [200, 0, -1.75], to: [-150, 0, -1.75], n: 2, speed: 3.6, spread: 0.35, child: 1, start: 32 });
  deck.walkersAlong({ from: [200, 0, -1.3], to: [-150, 0, -1.3], n: 1, speed: 1.35, child: 0, start: 112 });
  for (const w of deck.pacers) w.color = rng.pick(['#c9563c', '#e2c14a', PAL.blue, '#2f3b45']);
  for (const w of deck.walkers) w.color = rng.pick(DARK);
  // things left at the foot of the wall: lamp-grown flowers in pots (a luxury), and what was theirs
  const lg = deck.bucket(20, 0, 'left').g;
  const LEFT = [[HX - 0.2, 0, 'pot'], [HX + 2.9, 0, 'horse'], [-3.1, 0, 'paper'], [7.3, 1, 'pot'], [6.2, 1, 'skates'], [16.9, 0, 'loaf'], [18.2, 0, 'pot'],
    [24.0, 1, 'kite'], [27.9, 1, 'pot'], [31.6, 0, 'ball'], [34.2, 0, 'paper'], [44.4, 1, 'pot'], [47.6, 0, 'shoes'], [50.8, 1, 'book'], [53.3, 1, 'horse'],
    [55.5, 0, 'pot'], [57.9, 0, 'kite'], [-12, 0, 'pot'], [-25, 1, 'pot'], [-8.4, 1, 'ball'], [12.4, 0, 'paper'], [39.0, 1, 'skates']];
  for (const [x, w, kind] of LEFT) {
    if (!deck.clear(x, 0.4, wz(w, -0.2), 0.5)) continue;
    if (kind === 'pot') deck.put('pot', { p: [x, 0, wz(w, -0.22)], yaw: rng() * TAU, scale: rng.f(0.7, 0.9), color: rng.pick([PAL.rose, '#f1e6da', '#e9c9a0', '#d9b6d0']) });
    else leftThing(lg, kind, x, w, rng);
  }
}

function words(deck) {
  const n = (w) => [0, w === 0 ? 1 : -1];
  // the day on every pier near the flight, and on today's and yesterday's year-old bay a card
  for (let k = 160; k < 212; k++) for (let w = 0; w < 2; w++) {
    deck.sign('Day ' + (k + 1), { at: [bayX(k) + PIL / 2, 6.05, wz(w, -0.003)], n: n(w), w: 0.32, h: 0.12, style: 'plate', font: 'cond', ground: '#ece5d8', ink: '#3a3530' });
    if (k === KT || k === KT + 1) deck.sign(k === KT ? 'Today' : 'Going home', { at: [bayX(k) + PIL / 2, 5.8, wz(w, -0.003)], n: n(w), w: 0.32, h: 0.1, style: 'card', font: 'italic', ground: '#f2ead8', ink: '#4a3326' });
  }
  for (const s of [-1, 1]) deck.sign('Rung once for each who comes home', { at: [BELL.x + s * 0.153, 6.68, 2.15], n: [s, 0], w: 3.0, h: 0.15, style: 'board', font: 'serif', ground: '#3a3c40', ink: '#efe6d8' });
  deck.sign(['Children may run.', 'They always have.'], { at: [bayX(181) + PIL / 2, 1.5, HW - 0.003], n: [0, -1], w: 0.34, h: 0.24, style: 'paper', font: 'hand', head: false });
  // the door: its name, the notices beside it, the desk
  deck.sign(['To the fair', 'Stair up to Lanternfold, deck 16'], { at: [DOOR.x, 2.82, HW - 0.004], n: [0, -1], w: 1.25, h: 0.3, style: 'plate', font: 'serif', font2: 'cond', ground: '#ece5d8', ink: '#2c3346' });
  const nx = DOOR.x - 1.55, nz = HW - 0.32 - 0.025;
  deck.put('noticeboard', { p: [nx, 0, HW - 0.32], yaw: 0, color: '#6a5038' });
  deck.sign(['The fair is overhead.', 'They would not have minded.'], { at: [nx - 0.28, 1.5, nz], n: [0, -1], w: 0.6, h: 0.42, style: 'paper', font: 'serif', head: false });
  deck.sign(['From the hall', 'Could the swing ride', 'stop its music at ten?'], { at: [nx + 0.32, 1.66, nz], n: [0, -1], w: 0.5, h: 0.36, style: 'paper', font2: 'serif' });
  deck.sign(['No.', 'Love, the fair.'], { at: [nx + 0.28, 1.32, nz - 0.002], n: [0, -1], w: 0.3, h: 0.19, style: 'card', font: 'hand', head: false });
  deck.sign(['Mum would have', 'gone on it. Leave it.'], { at: [nx + 0.3, 1.06, nz - 0.002], n: [0, -1], w: 0.34, h: 0.18, style: 'card', font: 'hand', head: false, ground: '#f4e2e6' });
  const dx = DOOR.x + 2.55, dz = HW - 1.6;
  deck.put('counter', { p: [dx, 0, dz], yaw: 0, color: '#8a6a48' });
  deck.sign(['A year and a day on the wall,', 'then home with you,', 'or back to the loop.', 'Ask here.'], { at: [dx, 0.5, dz - 0.31], n: [0, -1], w: 0.8, h: 0.46, style: 'paper', font: 'serif', head: false });
  const g = deck.bucket(dx, dz, 'desk').g;
  g.box(dx - 0.25, 0.95, dz - 0.18, dx + 0.15, 0.99, dz + 0.1, '#7a3c34');
  g.box(dx + 0.52, 0.95, dz + 0.05, dx + 0.6, 1.3, dz + 0.13, '#3a3c40');
  g.cyl(dx + 0.56, 1.28, dz + 0.09, 0.1, 0.05, 0.08, 8, '#f3d9a8', { emit: 2.2 });
  deck.glow([{ p: [dx + 0.56, 1.26, dz + 0.09], color: '#ffd09a', power: 1.0, size: 0.12 }]);
}

// The fair's bulbs, strung round the door by somebody, on a wire sagging over its frame and down its sides
function bulbs(deck) {
  const x0 = DOOR.x - DOOR.w / 2 - 0.32, x1 = DOOR.x + DOOR.w / 2 + 0.32, z = HW - 0.1, pts = [], g = deck.bucket(DOOR.x, HW, 'door').g;
  const wire = [];
  for (let i = 0; i <= 12; i++) { const u = i / 12, x = x0 + (x1 - x0) * u, y = 2.68 - 0.17 * Math.sin(u * Math.PI); wire.push([x, y, z]); if (i % 1 === 0) pts.push([x, y - 0.06, z]); }
  for (const xs of [x0, x1]) for (let i = 1; i <= 4; i++) { const y = 2.68 - i * 0.42; pts.push([xs + (xs < DOOR.x ? -0.02 : 0.02), y, z]); wire.push(null); }
  g.tube(wire.filter(Boolean), 0.006, 3, '#2a2522');
  for (const xs of [x0, x1]) g.tube([[xs, 2.68, z], [xs, 0.9, z]], 0.006, 3, '#2a2522');
  deck.glow(pts.map((p, i) => ({ p, color: i % 3 ? PAL.gold : '#ffd9a8', power: 2.6, size: 0.075, twinkle: 0.04 })));
  for (const p of pts) g.blob(p[0], p[1], p[2], [0.022, 0.03, 0.022], 0, '#ffe2b0', { emit: 3.2, shadeBottom: 1 });
  deck.zone({ min: [x0 - 0.6, 0, HW - 1.4], max: [x1 + 0.6, 3.0, HW], soft: 0.8, color: PAL.gold, power: 0.28, side: 0.9, under: 1 });
}

// ---------------------------------------------------------------- the flight
// Along the front wall at the height of a hand, slowing at Ansel's phial; back from the wall until the family is small
// against it, round to look down the gallery, and along it under the bell and past the ladder; then across to the door
// and square through it. The last key is moved along the door's line until the opening stands in the reveal.
function makeFlight(frame) {
  const ZE = HW + 0.16;
  let end = HW + 1.0, path = null;
  for (let pass = 0; pass < 6; pass++) {
    path = makePath([
      { t: 0, p: [HX - 2.9, 1.66, -HW + 0.36], look: [HX + 1.6, 1.63, -HW + 0.1], fov: 50 },
      { t: 6.5, p: [HX - 0.78, 1.7, -HW + 0.37], look: [HX, 1.68, -HW - 0.06], fov: 44 },
      { t: 10.5, p: [HX - 0.34, 1.71, -HW + 0.41], look: [HX, 1.645, -HW - 0.06], fov: 37 },
      { t: 13.5, p: [HX - 0.31, 1.71, -HW + 0.47], look: [HX + 0.02, 1.615, -HW - 0.06], fov: 34 },
      { t: 18, p: [HX - 0.2, 1.9, -HW + 2.3], look: [HX + 0.35, 1.58, -HW], fov: 48 },
      { t: 23, p: [HX - 0.6, 2.6, -HW + 5.3], look: [HX + 1.4, 1.7, -HW], fov: 54 },
      { t: 28, p: [6.4, 1.8, 1.0], look: [9.6, 1.45, HW], fov: 54 },
      { t: 31.5, p: [9.9, 1.5, 1.7], look: [10.9, 1.25, HW - 0.3], fov: 52 },
      { t: 34.5, p: [12.9, 1.55, 2.3], look: [13.1, 1.2, HW - 0.4], fov: 48 },
      { t: 37, p: [17.0, 2.6, 1.6], look: [21.5, 1.0, HW - 1.2], fov: 52 },
      { t: 39.2, p: [BELL.x - 4.6, 4.9, 0.6], look: [BELL.x, 5.85, 0], fov: 50 },
      { t: 42.4, p: [BELL.x - 1.6, 3.7, -2.5], look: [BELL.x + 3.5, 4.2, -1.2], fov: 54 },
      { t: 46, p: [35.6, 1.45, -1.75], look: [LADDER0, 2.7, -HW + 0.2], fov: 58 },
      { t: 49, p: [42.0, 1.5, -1.5], look: [50, 2.0, -HW], fov: 56 },
      { t: 52.2, p: [50, 2.0, 0.2], look: [DOOR.x, 1.3, HW], fov: 56 },
      { t: 55.5, p: [DOOR.x - 1.1, 1.4, 2.1], look: [DOOR.x, 1.2, HW + 1] },
      { t: 58, p: [DOOR.x, 1.2, HW - 0.9], look: [DOOR.x, 1.2, HW + 5] },
      { t: 59.6, p: [DOOR.x, 1.2, end], look: [DOOR.x, 1.2, end + 6] },
    ], { frame, entryRadius: 0.2, exitRadius: 1.05 });
    end += ZE - path.exit.flat.z;
  }
  return path;
}

export const borageNames = {
  id: 'borage-names',
  title: 'The hall of names', drum: 'Borage', row: 'Herb Row', kind: 'a fair drum', light: 0.0,
  line: 'Borage is not all bulbs. Under the fair is a white hall where the dead are kept, a name and a pinch of salts in glass. A man was reading a name off the wall to the baby who has it now.',
  tone: '#ece4de', source: 'element-cycles.md (The dead come home); sorrel.md (Gone down; the Down Hall; the Sound Archive); open-drums.md (Two names; the Ledger; Namings)',
  sound: { root: 45, scale: 'aeolian', pad: 0.45, air: 0.14, hum: 0.12, crowd: 0.07, choir: 0, bells: 0.03, bright: 0.38 },
  *build(ctx) {
    const frame = makeFrame(152 * DEG, 1310, R9);            // deck 9, straight under the fair court at Lanternfold
    const rng = makeRng('borage-names'), dens = ctx.density || 1;
    const path = makeFlight(frame);
    yield 'names: flight';
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'borage-names', palette: { ...PALETTES.bright }, clock: 'flight', detail: 30,
      light: { level: 1, ambUp: '#f1ebe6', ambDown: '#cfd3cc', ambPower: 0.85, haze: '#fdfaf7', hazeDensity: 0.003 },
    });
    // the walls' light, on whatever stands near them
    for (const s of [-1, 1]) deck.zone({ min: [XM0, -0.5, s < 0 ? -HW - 0.2 : HW - 1.9], max: [XM1, 7, s < 0 ? -HW + 1.9 : HW + 0.2], soft: 1.4, color: '#fff1ea', power: 0.32, side: 1, under: 1 });
    yield 'names: deck';
    const hallMat = hallMaterial(deck, frame), floorMat = floorMaterial(deck, frame);
    yield* buildShell(deck, frame, hallMat, floorMat, [-4, 64]);
    doorway(deck);
    yield* realGlass(deck, frame);
    yield* family(deck, frame);
    const ringBell = makeBell(deck, frame);
    yield 'names: bell';
    const rollLadder = makeLadder(deck, frame);
    yield 'names: bell and ladder';
    const low = path.points(0.25).filter((q) => q.y < 2.4);
    yield* booths(deck, frame, rng);
    yield* living(deck, frame, rng, low);
    furnish(deck, rng, dens, low);
    words(deck);
    bulbs(deck);
    yield 'names: furnished';
    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group);
    scene.add(plates(deck, frame));

    const look = { exposure: 1.05, bloom: 0.3, threshold: 0.9, spread: 1, vignette: 0.42, grain: 0.022, saturation: 1.0, contrast: 1.04 };
    const fill = hallMat.uniforms.uFill.value;
    const update = (t) => {
      deck.tick(t);
      ringBell(t);
      rollLadder(t);
      fill.x = FILL0[0] + (t >= TFILL ? 1 : 0);
    };
    update(0);
    return {
      scene, path, deck, near: 0.08, far: 460, look, update,
      portal: { shape: 'rect', width: DOOR.w, height: DOOR.h, rim: false, mist: PAL.night },
    };
  },
};
