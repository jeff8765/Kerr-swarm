// Madder, Pigment Row: the Rootyard wash house on deck 22, a minute before one in the morning. Energy costs "most at
// lamp-noon and least in the lamp-night" (docs/economy.md), and Ashgrove sets its laundry for one in the morning "when
// kWh are cheapest" (docs/ashgrove.md, 23:00). A load is about 0.2 kWh (docs/daily-life.md). Madder's two other worlds
// are a board people cried at and six storeys of cradle cloth; this is Madder on an ordinary night doing the washing.
//
// The place. y = 0 is the floor of deck 22 (radius 2,916 m), the ceiling is 3.3 m up. The room runs 105 m spinward and
// 15 m along the axis. Three hundred machines stand in four ranks that run spinward, each rank three blocks of 25 with a
// bay between blocks: one rank against each long wall and two back to back down the middle with a pipe chase between
// them. Every machine's axle lies along the drum's axis, so every round door faces an aisle. Down the middle of each
// aisle runs a line of benches. Price boards hang over the middle ranks, one face to each aisle. A line under the
// ceiling over the +z wall carries yesterday's sheets spinward to the drying room. At the far end stands one machine on
// its own, set crosswise, bolted down: the way out is through its door.
//
// The flight: begins long-lensed on the nearest board's figures, 00:59:41, and a thumb held over a start button under it;
// the lens draws back and turns down the whole of aisle A, where in the last seconds the near thirty have an arm out to
// a button. At 01:00 (19 s) the boards flip to NIGHT RATE, the thumbs go down, the machines start in a wave from the door
// end (button lamps green, round windows filling with turning colour and suds, every cabinet shuddering as it takes its
// load), the tube lamps dip for a second under the starting load and come back, and the rank breaks up: arms drop, people
// turn away, stretch, sit, one punches the air, one who was talking slaps her button late. Then the camera runs low along
// the dyers' rank at window height, thirty doors going by each with its own wash (indigo, madder, weld, pink, white), over
// the drain running in three colours; turns into bay one and rises between the lines of hanging washing; comes down over
// aisle B to the tea hatch, the chess, the folding and the card table; passes the reader and the sleeper under "Wake me
// at spin"; and goes out by the door of the crosswise machine, No. 301.
//
// The sums (deck 22: r = 3000 - 4 x 21 = 2,916 m; the drum turns at 0.0572 rad/s):
//   g = 0.0572^2 x 2916 = 9.54 m/s2, 0.973 of a g. The floor moves at V = 0.0572 x 2916 = 166.8 m/s.
//   The ceiling hides the floor. From an eye 2.3 m up under a ceiling 3.3 m up, the floor ahead stays in sight to
//     sqrt(2 x 2916 x 1.0) + sqrt(2 x 2916 x 3.3) = 76 + 139 = 215 m, so the whole 85 m of a rank can be seen climbing:
//     at its far end the floor stands x^2 / 2r = 1.2 m above the line of the near floor.
//   A machine's gyroscopic couple. A drum of washing at spin: the steel drum (5 kg at 0.25 m, 0.31 kg m2) and 8 kg of
//     wet washing pressed to its wall at about 0.23 m (0.42 kg m2), I = 0.75 kg m2 (rounded to 0.75), turning at 1,200 a
//     minute (125.7 rad/s): L = 94 N m s. Carried round with the drum at 0.0572 rad/s, it must be turned with it, and
//     that takes a couple 0.0572 x L x sin(angle between axle and axis). With the axle along the axis it is nothing.
//     Set crosswise (axle spinward) it is 5.4 N m about the upright: the twist of a stiff tap, or a 1 kg bag of sugar
//     held out at arm's length (1 x 9.54 x 0.55 = 5.2 N m). A machine standing still does not notice (its feet grip
//     with some 300 N against 9 N at each foot), but a machine hopping at spin with an uneven load loses its grip many
//     times a second, and each time the couple turns it a little. It walks round until its axle lies along the axis
//     with its drum turning the same way as the drum, where the couple is nothing (a gyrocompass finds north the same
//     way; turning the other way is also still, but any nudge grows). So every machine here faces an aisle and turns
//     with the drum: seen from the aisle, the doors on the left turn one way and the doors on the right the other.
//     The crosswise one at the end was set that way before anyone knew, and is bolted down.
//   Washing tumbles. At the wash the drum turns at 48 a minute (5.0 rad/s): at the wall that is 5.0^2 x 0.25 = 6.3 m/s2
//     against 9.54, so the washing rides up the rising side until cos a = -6.3 / 9.54, 131 degrees from the bottom, and
//     falls. (At the rim it would ride a degree less high: nobody could tell.)
//   The start. Three hundred motors starting at once would draw some 600 kW for a second or two on the block's feed, so
//     the house starts them one after another from the door end, 15 ms apart: the wave takes 4.6 s to reach the far end
//     (18 m a second). The people press at once; the room starts in a wave.
//   The money. 0.24 a load before one, 0.16 after (the docs give only the direction: these are this page's). The room
//     saves 300 x 0.08 = 24 kays a night; each person a fifth of a pint (0.38).
//   Steam rising from the chase grilles at about 0.25 m/s is turned spinward by 2 x 0.0572 x 0.25 = 0.029 m/s2. A free
//     parcel would drift 0.5 m spinward while it rose 1.5 m, but a small puff is held to the still air round it, so it
//     slips spinward through it at only a few centimetres a second: the steam leans about 7 degrees, all one way.
//   The lamps dip. Even staggered, the first motors' inrush (several times their running draw) sags the feed for about
//     a second; the tubes on that feed dim to about half and flicker before the supply catches up. Each cabinet rocks a
//     few millimetres on its feet as its drum takes up a wet load, and settles within a second or two.
//   A sock dropped from the top of a machine (1.3 m) falls for 0.52 s and lands (1/3) x 0.0572 x 9.54 x 0.52^3 = 2.6 cm
//     anti of plumb.
//   Sheets on the line go spinward at 0.4 m/s and weigh 2 x 0.4 / 166.8 = 0.5% more than at rest. Nobody could tell.
//
// Invented here (the docs give the cheap hour, the 01:00 laundry, a load's price, Rootyard, Madder's red broth and gin near
// cost (three-nights 15-canon.js), and that Madder's Count came down this year):
//   - the wash house, its name, deck, size and plan; the machines, their make, the plinths, the chase, the benches, the
//     tile; the sheet line and the drying room; the staggered start; the crosswise machine and its plate
//   - the price board, its figures (0.24, 0.16, the night rate from one till five) and its wording
//   - everyone in it and what they are doing; every word written up: the slates, the notices, the petition, the plates
//   - that whites come out pink here (a joke the wash house makes about itself), and that it is said a machine set
//     crosswise walks
//   - the dyers' rank and its DYERS ONLY plate, dyeing at home in indigo, madder and weld, the stained forearms, the floor
//     drain, the notice of what may not go in with whites and its amendments, the scrubbing chart and its names, the
//     person with white washing and a private method (salt and a lemon)
//   - the lamp dip and the shudder at the start; the doorway onto a lamp-lit corridor; the tea hatch, its urn and its
//     plate; the lines in bay one and the pole; dressing gowns, coats over pyjamas, the night-shift crew, the baker
//   - everything people do after the start: the card game, chess on an upturned basket, folding, ironing, reading aloud,
//     the sock dispute, sleeping on benches and in baskets, the queue for tea
import {
  Scene, Mesh, ShaderMaterial, BufferGeometry, Float32BufferAttribute, Uint8BufferAttribute, Quaternion, InstancedBufferGeometry, InstancedBufferAttribute,
  CanvasTexture, NoColorSpace, LinearFilter, LinearMipmapLinearFilter, ClampToEdgeWrapping, Vector3, Vector4, Matrix4,
  FrontSide, DoubleSide, AdditiveBlending, NormalBlending,
} from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DEG } from '../kit/drum.js';
import { makeDeck, finish, PALETTES } from '../kit/deck.js';
import { Geo, instances, shade, mixc, rgb, fitBounds } from '../kit/geo.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, NOISE_GLSL, litMaterial, vec3col } from '../kit/mats.js';
import { SKIN, CLOTH } from '../kit/folk.js';
import { makeFolkKit, FOLK_HAIR, FOLK_LEGS } from '../kit/human.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';

// ---------------------------------------------------------------- the plan, in the frame of deck 22 (y = 0 its floor)
const H = 3.3;                                  // floor to ceiling
const XN = -9, XF = 96;                         // the door end and the far end
const ZW = 7.45;                                // the long walls stand at z = -ZW and +ZW
const PITCH = 0.98, MW = 0.9, MD = 0.82;        // a machine every 0.98 m: 0.9 wide, 0.82 deep
const NPG = 25, GX = [0, 29.5, 59];             // three blocks of 25 to a rank, starting at these x; a bay of 5 m between
const GLEN = NPG * PITCH;                       // 24.5 m
const XEND = GX[2] + GLEN;                      // 83.5: where the ranks stop
const PLINTH = 0.3, TOP = 1.16, CON = 1.31;     // the plinth's top, the cabinet's top, the console's top
const DOOR_Y = 0.74, RG = 0.205;                // the middle of a door, and its glass
// the four ranks: the z of their fronts and the way their doors face (+1: toward +z)
const RANKS = [
  { z: -ZW + MD + 0.03, face: 1, name: 'W1' },  // against the -z wall
  { z: -1.0, face: -1, name: 'Da' },            // the middle pair, back to back
  { z: 1.0, face: 1, name: 'Db' },
  { z: ZW - MD - 0.03, face: -1, name: 'W2' },  // against the +z wall
];
const AISLE = [-3.8, 3.8];                      // the middles of the two aisles (aisle A at -z, B at +z)
const BOARDS = [9.0, 21.5, 38.5, 51, 68, 80.5]; // price boards over the middle ranks, x of their middles
const BW = 2.7, BHT = 0.95, BY = 2.42;          // a board's width, height, and the height of its middle
const COLS = [0, 12.25, 24.5, 29.5, 41.75, 54, 59, 71.25, 83.5];      // columns in the middle chase
const LINE_Z = 6.75, LINE_Y = 3.0;               // the sheet line
// the minute
const T1 = 19.0;                                // 01:00:00 is 19 s into the flight
const CLOCK0 = 3600 - T1;                       // so the clock reads 00:59:41 as the flight begins
const WAVE = 18;                                // m/s: how fast the starts run up the room
const startAt = (x, r) => T1 + 0.35 + Math.max(0, x) / WAVE + r * 0.06;

const mx = (g, k) => GX[g] + (k + 0.5) * PITCH;                         // the middle of machine k of block g
// every machine: { x, z (its front), face, id (1..300), g, k, r (rank) }
function machines() {
  const out = [];
  RANKS.forEach((R, r) => { for (let g = 0; g < 3; g++) for (let k = 0; k < NPG; k++) out.push({ x: mx(g, k), z: R.z, face: R.face, id: r * 75 + g * 25 + k + 1, g, k, r }); });
  return out;
}
// the colour of washing. Madder's whites have never been only white
const PINKS = ['#e9a3b0', '#f2b6a6', '#b8323f', '#f4d2d4', '#c94f84', '#d68c94', '#e7889a', '#a8283a', '#f0c4c8', '#d9667a', '#f5dcd8', '#c97a6a'];
const ODD = ['#5a74a8', '#d9c060', '#6f8f62', '#2f3540', '#efe9dc'];

// ---------------------------------------------------------------- the price boards
// Every board is one picture on one canvas, 1024 square, painted once: the face before one (rows 0 to 359), the face
// after (360 to 719) and a strip of figures (720 to 847, a cell 64 x 128 each, 0 to 9 and a colon). The clock is put
// together in the shader from the strip, so nothing is painted again as the seconds go by. The canvas is kept as
// painted (not sRGB) and turned into light in the shader.
const FACE_H = 360, DIG_Y = 720, CLK = { x: 586, y: 22, w: 52, h: 100 };
const FONT = {
  serif: (px) => `500 ${px}px 'Cormorant Garamond', Georgia, serif`,
  cond: (px) => `500 ${px}px 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif`,
  num: (px) => `500 ${px}px 'Barlow', 'Segoe UI', Arial, sans-serif`,
};
function paintBoard(cx) {
  const W = 1024, track = (px) => { if ('letterSpacing' in cx) cx.letterSpacing = px + 'px'; };
  cx.fillStyle = '#0e1311'; cx.fillRect(0, 0, W, 1024);
  for (let f = 0; f < 2; f++) {
    const y0 = f * FACE_H, after = f === 1;
    cx.strokeStyle = '#3f514a'; cx.lineWidth = 5; cx.strokeRect(10, y0 + 10, W - 20, FACE_H - 20);
    cx.textBaseline = 'middle'; cx.textAlign = 'left';
    cx.fillStyle = '#f3eadb'; cx.font = FONT.serif(36); track(3);
    cx.fillText('ROOTYARD WASH HOUSE', 36, y0 + 50);
    cx.fillStyle = '#9fb3a8'; cx.font = FONT.cond(26); track(3);
    cx.fillText('NIGHT RATE FROM ONE TILL FIVE', 38, y0 + 100);
    // the clock's dark well (the figures are the shader's)
    cx.fillStyle = '#080a09'; cx.fillRect(CLK.x - 10, y0 + CLK.y - 6, CLK.w * 8 + 20, CLK.h + 12);
    cx.fillStyle = '#3f514a'; cx.fillRect(36, y0 + 138, W - 72, 4);
    // two rows: what a load costs now, and from one
    const rows = after ? [['A LOAD NOW', '0.16', '#9ff0b0'], ['NIGHT RATE. PRESS ONCE', '', '#9ff0b0']] : [['A LOAD NOW', '0.24', '#ffc46a'], ['FROM ONE', '0.16', '#6f9a7c']];
    rows.forEach(([label, fig, ink], i) => {
      const y = y0 + 196 + i * 100;
      cx.fillStyle = i === 1 && after ? ink : '#e6dccb'; cx.font = FONT.cond(58); track(6); cx.textAlign = 'left';
      cx.fillText(label, 38, y);
      if (fig) {
        // figures in little lit tiles, as on a flap board
        cx.font = FONT.num(78); track(0); cx.textAlign = 'center';
        for (let k = 0; k < fig.length; k++) {
          const tx = 720 + k * 66;
          cx.fillStyle = '#1b211e'; cx.fillRect(tx, y - 44, 58, 88);
          cx.fillStyle = ink; cx.fillText(fig[k], tx + 29, y + 4);
          cx.fillStyle = '#080a09'; cx.fillRect(tx, y - 1, 58, 2);
        }
      }
      if (after && i === 1) { cx.fillStyle = ink; cx.beginPath(); cx.arc(900, y, 26, 0, Math.PI * 2); cx.fill(); }
    });
  }
  // the figures for the clock, white: the shader colours them
  cx.font = FONT.num(104); track(0); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#ffffff';
  '0123456789:'.split('').forEach((ch, i) => cx.fillText(ch, i * 64 + 32, DIG_Y + 66));
  if ('letterSpacing' in cx) cx.letterSpacing = '0px';
}

const BOARD_VERT = /* glsl */`
attribute vec3 aFace;            // u, v on the face (0..1 from its top left as read), and which way it looks (1: -z, -1: +z)
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec2 vUv;
void main() {
  vec3 p = position, n = normal;
  vF = p; vFN = n; vUv = aFace.xy;
  kBend(p, n);
  vW = p; vN = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const boardFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform sampler2D tMap; uniform float uT, uDig[8], uT1; uniform vec3 uClockA, uClockB;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec2 vUv;
${rig.glsl}
vec3 lin(vec3 t) { return mix(t / 12.92, pow((t + 0.055) / 1.055, vec3(2.4)), step(0.04045, t)); }
void main() {
  ${CLIP_FRAG}
  vec2 px = vUv * vec2(1024.0, ${FACE_H.toFixed(1)});
  // the two rows turn over one after the other at one o'clock, each with a flap's dark moment
  float row = step(150.0, px.y) + step(250.0, px.y);
  float tr = uT1 + 0.12 * row;
  float after = step(tr, uT);
  float flap = row > 0.5 ? 1.0 - 0.85 * smoothstep(0.0, 0.05, uT - tr + 0.12) * (1.0 - smoothstep(0.0, 0.06, uT - tr)) : 1.0;
  vec3 c = lin(texture2D(tMap, vec2(vUv.x, (px.y + after * ${FACE_H.toFixed(1)}) / 1024.0)).rgb) * flap;
  // the clock
  vec2 q = (px - vec2(${CLK.x.toFixed(1)}, ${CLK.y.toFixed(1)})) / vec2(${CLK.w.toFixed(1)}, ${CLK.h.toFixed(1)});
  if (q.x >= 0.0 && q.x < 8.0 && q.y >= 0.0 && q.y < 1.0) {
    float i = floor(q.x), d = 0.0;
    for (int k = 0; k < 8; k++) if (abs(float(k) - i) < 0.5) d = uDig[k];
    vec2 g = vec2((d * 64.0 + 6.0 + fract(q.x) * 52.0) / 1024.0, (${DIG_Y.toFixed(1)} + 14.0 + q.y * 100.0) / 1024.0);
    c = lin(texture2D(tMap, g).rgb) * mix(uClockA, uClockB, step(uT1, uT));
  }
  float flash = (1.0 + 1.6 * exp(-max(uT - uT1, 0.0) * 3.0) * step(uT1, uT)) * step(150.0, px.y) + step(px.y, 150.0);
  vec3 L = kLight(vW, normalize(vN), vF, normalize(vFN));
  gl_FragColor = vec4(kAir(c * (1.35 * flash + 0.25 * L), vW), 1.0);
}`;

/** the faces of every board, one mesh; set(t) turns the clock */
function* boardMesh(deck) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  yield 'wash: board canvas';
  paintBoard(cx);
  yield '~wash: board lettered';
  const tex = new CanvasTexture(cv);
  tex.colorSpace = NoColorSpace; tex.flipY = false; tex.wrapS = tex.wrapT = ClampToEdgeWrapping;
  tex.minFilter = LinearMipmapLinearFilter; tex.magFilter = LinearFilter; tex.generateMipmaps = true; tex.anisotropy = 8;
  // the page's own type may arrive after the first lettering: letter it once more when it has
  let gone = false;
  tex.addEventListener('dispose', () => { gone = true; });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!gone) { paintBoard(cx); tex.needsUpdate = true; } }, () => { /* keep the stand-in type */ });
  const pos = [], nrm = [], face = [];
  for (const bx of BOARDS) for (const s of [-1, 1]) {
    // s = -1: the face that looks -z, into aisle A; read from there, +x is on the left
    const z = s * 0.085, x0 = bx - BW / 2, x1 = bx + BW / 2, y0 = BY - BHT / 2, y1 = BY + BHT / 2;
    const u = (x) => (s < 0 ? (x1 - x) / BW : (x - x0) / BW);
    const P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [x, y, z, u(x), (y1 - y) / BHT]);
    const order = s < 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];
    for (const i of order) { pos.push(P[i][0], P[i][1], P[i][2]); nrm.push(0, 0, s); face.push(P[i][3], P[i][4], s); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nrm, 3));
  g.setAttribute('aFace', new Float32BufferAttribute(face, 3));
  const U = {
    ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(deck.frame.a0, deck.frame.z0, deck.frame.floorR) }, tMap: { value: tex },
    uT: { value: 0 }, uT1: { value: T1 }, uDig: { value: new Array(8).fill(0) }, uClockA: { value: vec3col('#ffc46a', 1) }, uClockB: { value: vec3col('#9ff0b0', 1) },
  };
  const mesh = fitBounds(new Mesh(g, new ShaderMaterial({ uniforms: U, vertexShader: BOARD_VERT, fragmentShader: boardFrag(deck.rig) })), deck.frame);
  mesh.renderOrder = 1;
  const set = (t) => {
    U.uT.value = t;
    const s = Math.floor(CLOCK0 + t), two = (v) => String(v).padStart(2, '0');
    const txt = two(Math.floor(s / 3600) % 24) + ':' + two(Math.floor(s / 60) % 60) + ':' + two(s % 60);
    for (let i = 0; i < 8; i++) U.uDig.value[i] = txt[i] === ':' ? 10 : +txt[i];
  };
  set(0);
  return { mesh, set };
}

// ---------------------------------------------------------------- the doors: what is behind the glass
// Each round door is a disc of glass, and what is behind it is worked out per pixel: the ray from the eye is followed
// into the machine's drum (a cylinder 0.25 m in radius and 0.36 deep, perforated, with three lifters), and tested
// against up to six bundles of washing (balls) and the water. Before its start a drum is still, the washing heaped at
// the bottom and lit only by the room through the glass. From its start (aRun.x) its lamp comes on, it turns at 5 rad/s
// the way the big drum turns (aRun.w: the sense as seen from the aisle), the water comes in, and each bundle rides up
// the rising side to about 130 degrees from the bottom and falls across (see the sums at the top). Hot washes mist
// the glass. One draw call for all three hundred.
const DRUM_R = 0.25, DRUM_D = 0.36;
// the dyers' colours: indigo, madder, weld
const DYES = ['#2b3f8f', '#a8283a', '#d9b42a'];
// At its start a machine shudders for a second or two as the drum takes up its load: the same small shake for its
// cabinet (moved here each frame) and its glass (moved in the shader). tau: seconds since its start.
const SHAKE = { a: 0.009, decay: 2.0, fx: 83, fy: 61 };
function shake(tau, seed, out) {
  const a = tau > 0 && tau < 2.5 ? SHAKE.a * Math.exp(-SHAKE.decay * tau) * Math.min(tau / 0.05, 1) : 0;
  out[0] = a * Math.sin(tau * SHAKE.fx + seed); out[1] = 0.4 * a * Math.sin(tau * SHAKE.fy + seed * 1.7); out[2] = 1.2 * a * Math.sin(tau * 47 + seed * 0.7);
  return out;
}
const SHAKE_GLSL = `float tau = uT - aRun.x, sa = (tau > 0.0 && tau < 2.5) ? ${SHAKE.a.toFixed(4)} * exp(-${SHAKE.decay.toFixed(2)} * tau) * min(tau / 0.05, 1.0) : 0.0;
  p.x += sa * sin(tau * ${SHAKE.fx.toFixed(1)} + aRun.z); p.y += 0.4 * sa * sin(tau * ${SHAKE.fy.toFixed(1)} + aRun.z * 1.7);`;
const PORT_VERT = /* glsl */`
attribute vec4 aDoor;      // the middle of the glass (flat), and what is in it (0 anyone's, 1 to 3 a dyer's, 4 whites)
attribute vec2 aN;         // which way the door looks (x, z)
attribute vec4 aRun;       // its start (s), its load (0..1), a seed, the sense its drum turns as seen from outside
uniform float uT;
${BEND_PARS}
varying vec2 vQ; varying vec3 vF; varying vec3 vW; varying vec4 vRun; varying vec3 vR; varying vec3 vNn; varying float vKind;
void main() {
  vec3 n = vec3(aN.x, 0.0, aN.y), r = vec3(n.z, 0.0, -n.x);
  vec2 q = position.xy;
  vec3 p = aDoor.xyz + (r * q.x + vec3(0.0, 1.0, 0.0) * q.y) * ${RG.toFixed(3)} + n * (0.014 * (1.0 - dot(q, q)));
  ${SHAKE_GLSL}
  vQ = q * ${RG.toFixed(3)}; vF = p; vRun = aRun; vR = r; vNn = n; vKind = aDoor.w;
  vec3 nn = n;
  kBend(p, nn);
  vW = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const portFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform float uT, uRoom, uFade; uniform vec3 uCamF, uLamp, uRefl; uniform vec3 uPink[12]; uniform vec3 uOdd[5]; uniform vec3 uDye[3];
varying vec2 vQ; varying vec3 vF; varying vec3 vW; varying vec4 vRun; varying vec3 vR; varying vec3 vNn; varying float vKind;
${rig.glsl}
${NOISE_GLSL}
float h1(float a) { return fract(sin(a * 12.9898 + 4.1) * 43758.5453); }
vec3 kind3(float kind) { return kind < 1.5 ? uDye[0] : kind < 2.5 ? uDye[1] : uDye[2]; }
const float RD = ${DRUM_R.toFixed(3)}, DZ = ${DRUM_D.toFixed(3)}, W = 5.0, GR = 9.54;
vec3 cloth(float k, float seed, float kind) {
  float a = h1(seed * 91.7 + k * 7.31), b = h1(seed * 13.1 + k * 3.7);
  if (kind > 3.5) return vec3(0.95, 0.95, 0.93) * (0.97 + 0.03 * a);            // white, and nothing else
  if (kind > 0.5) return (kind < 1.5 ? uDye[0] : kind < 2.5 ? uDye[1] : uDye[2]) * (0.7 + 0.5 * a);
  vec3 c = uPink[0];
  for (int i = 0; i < 12; i++) if (abs(float(i) - floor(a * 12.0)) < 0.5) c = uPink[i];
  if (b < 0.07) for (int i = 0; i < 5; i++) if (abs(float(i) - floor(h1(b * 77.0 + seed) * 5.0)) < 0.5) c = uOdd[i];
  return c;
}
// where bundle k is: heaped and still before the start; riding up and falling across after it
vec3 bundle(float k, float seed, float tau, float sense, float rad) {
  float a1 = h1(seed * 3.3 + k), a2 = h1(seed * 5.9 + k * 1.7), a3 = h1(seed * 8.1 + k * 2.3);
  float zc = mix(rad + 0.03, DZ - rad - 0.02, a2);
  float ah = (a1 - 0.5) * 1.5, rh = RD - rad - mod(k, 2.0) * rad * 0.9;
  vec3 rest = vec3(sin(ah) * rh, -cos(ah) * rh, zc);
  if (tau <= 0.0) return rest;
  float re = RD - rad, aL = -0.35, aR = 2.0 + 0.35 * a3, tride = (aR - aL) / W, tf = 0.3 + 0.05 * a3, T = tride + tf;
  float tt = mod(tau + a1 * T, T), al;
  vec3 p;
  if (tt < tride) { al = aL + W * tt; p = vec3(sin(al) * re, -cos(al) * re, zc); }
  else {
    float f = (tt - tride) / tf, t = f * tf;
    vec2 p0 = vec2(sin(aR), -cos(aR)) * re, v0 = vec2(cos(aR), sin(aR)) * W * re;
    vec2 pb = p0 + v0 * t - vec2(0.0, 0.5 * GR * t * t), pe = p0 + v0 * tf - vec2(0.0, 0.5 * GR * tf * tf), land = vec2(sin(aL), -cos(aL)) * re;
    pb += (land - pe) * f * f;
    p = vec3(pb, zc + 0.04 * sin(f * 3.14));
  }
  p.x *= sense;
  return mix(rest, p, smoothstep(0.0, 1.2, tau));
}
void main() {
  ${CLIP_FRAG}
  vec3 n = vNn, r = vR;
  vec3 d = normalize(vF - uCamF);
  vec3 ro = vec3(vQ, 0.0), rd = normalize(vec3(dot(d, r), d.y, max(-dot(d, n), 0.06)));
  float start = vRun.x, load = vRun.y, seed = vRun.z, sense = vRun.w;
  float tau = uT - start, on = step(0.0, tau), tp = max(tau, 0.0);
  float phi = sense * W * (tp - (1.0 - exp(-2.0 * tp)) * 0.5);
  // the drum: its wall, or its back
  float a = dot(rd.xy, rd.xy), b = 2.0 * dot(ro.xy, rd.xy), c = dot(ro.xy, ro.xy) - RD * RD;
  float tc = a > 1e-6 ? (-b + sqrt(max(b * b - 4.0 * a * c, 0.0))) / (2.0 * a) : 1e3, tb = DZ / rd.z;
  float th = min(tc, tb);
  vec3 P = ro + rd * th, N; vec3 col;
  float ang = atan(P.y, P.x) - phi;
  if (tc < tb) {
    N = -vec3(P.xy / RD, 0.0);
    vec2 g = vec2(ang * RD, P.z) / 0.021;
    float hole = smoothstep(0.32, 0.2, length(fract(g) - 0.5));
    float lifter = smoothstep(0.86, 0.97, cos(ang * 3.0));
    col = vec3(0.47, 0.5, 0.53) * (1.0 - 0.6 * hole) + vec3(0.25) * lifter;
  } else {
    N = vec3(0.0, 0.0, -1.0);
    float rr = length(P.xy);
    vec2 g = vec2(ang * max(rr, 0.02), rr) / 0.021;
    float hole = smoothstep(0.32, 0.2, length(fract(g) - 0.5)) * step(0.05, rr);
    col = vec3(0.42, 0.45, 0.48) * (1.0 - 0.5 * hole) * (0.85 + 0.15 * step(0.04, abs(rr - 0.16)));
  }
  // the washing
  float nb = load < 0.05 ? 1.0 : 1.0 + floor(load * 5.99), small = load < 0.05 ? 0.7 : 1.0;
  for (int i = 0; i < 6; i++) {
    float k = float(i);
    if (k >= nb) break;
    float rad = mix(0.055, 0.095, h1(seed * 17.0 + k)) * small;
    vec3 C = bundle(k, seed, tau, sense, rad), oc = ro - C;
    float bb = dot(oc, rd), cc = dot(oc, oc) - rad * rad, hh = bb * bb - cc;
    if (hh > 0.0) {
      float t = -bb - sqrt(hh);
      if (t > 0.0 && t < th) {
        th = t; P = ro + rd * t; N = normalize(P - C);
        float fold = kNoise(vec2(dot(N, vec3(5.1, 3.7, 0.0)), dot(N, vec3(-2.3, 4.9, 3.1))) * 0.9 + k * 7.0 + phi * 0.2 * on);
        col = cloth(k, seed, vKind) * (0.62 + 0.55 * fold);
      }
    }
  }
  // light: the room's, through the glass; then the drum's own lamp at the top of the opening
  vec3 L = vec3(uRoom) * (0.3 + 0.7 * max(-N.z, 0.0)) * exp(-P.z * 2.5);
  vec3 lp = vec3(0.0, RD * 0.72, 0.03) - P;
  L += on * smoothstep(0.0, 0.25, tp) * uLamp * (max(dot(N, normalize(lp)), 0.0) / (1.0 + dot(lp, lp) / 0.05) + 0.18);
  col *= L;
  // the water, all at once after the start: pink (or the dyer's colour, or clear), with suds, dragged up the rising side
  float lw = (load < 0.05 ? 0.035 : 0.08) * smoothstep(0.05, 1.3, tp) * on;
  if (lw > 0.002) {
    float k = 0.3 * sense, base = -RD + lw;
    float tw = (base + k * ro.x - ro.y) / (rd.y - k * rd.x);
    vec3 tint = vKind > 3.5 ? vec3(0.86, 0.93, 0.98) : vKind > 0.5 ? (kind3(vKind) * 1.15 + 0.08) : vec3(0.95, 0.55, 0.62);
    if (ro.y < base + k * ro.x) col = col * tint * 0.8 + vec3(0.06, 0.02, 0.03) * L.x;
    else if (tw > 0.0 && tw < th) {
      vec3 S = ro + rd * tw;
      float foam = smoothstep(0.45, 0.75, kNoise(S.xz * 16.0 + vec2(phi * 0.4, uT * 1.3)) + 0.25 * smoothstep(RD * 0.7, RD, length(S.xy)) + 0.3 * exp(-tp * 0.35));
      col = mix(col * tint * 0.7, vec3(0.98, 0.9, 0.92) * (uRoom * 0.5 + on * uLamp * 0.45), foam);
    }
  }
  // the glass: mist on a hot wash, the rubber seal, the room's lamps held in it
  float hot = step(0.45, h1(seed * 41.0)) * step(0.05, load) * step(vKind, 0.5);
  float mist = on * hot * 0.55 * smoothstep(2.0, 16.0, tp) * (0.55 + 0.45 * smoothstep(-0.12, 0.15, vQ.y)) * (1.0 - 0.7 * smoothstep(0.6, 0.75, kNoise(vQ * 60.0)));
  col = mix(col, vec3(0.92, 0.8, 0.82) * (uRoom * 0.45 + on * uLamp * 0.3), mist);
  float rq = length(vQ) / ${RG.toFixed(3)};
  float fres = 0.04 + 0.5 * pow(1.0 - rd.z, 4.0);
  col += uRefl * fres * (0.4 + 0.6 * smoothstep(-0.05, 0.12, vQ.y + 0.4 * vQ.x));
  col = mix(col, vec3(0.05, 0.05, 0.055) * uRoom, smoothstep(0.86, 0.93, rq));
  gl_FragColor = vec4(kAir(col, vW), uFade);
}`;

/** the glass of every door in the list: [{ p:[x,y,z], n:[nx,nz], start, load, seed, sense }] */
function portMesh(deck, doors, opts = {}) {
  const n = doors.length, g = new InstancedBufferGeometry(), seg = opts.seg || 20, pos = [0, 0, 0], idx = [];
  for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2; pos.push(Math.cos(a), Math.sin(a), 0); }
  for (let i = 1; i <= seg; i++) idx.push(0, i, i + 1);
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const D = new Float32Array(n * 4), NN = new Float32Array(n * 2), R = new Float32Array(n * 4);
  doors.forEach((q, i) => { D.set([q.p[0], q.p[1], q.p[2], q.kind || 0], i * 4); NN.set(q.n, i * 2); R.set([q.start, q.load, q.seed, q.sense], i * 4); });
  g.setAttribute('aDoor', new InstancedBufferAttribute(D, 4));
  g.setAttribute('aN', new InstancedBufferAttribute(NN, 2));
  g.setAttribute('aRun', new InstancedBufferAttribute(R, 4));
  g.instanceCount = n;
  const U = {
    ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(deck.frame.a0, deck.frame.z0, deck.frame.floorR) },
    uT: { value: 0 }, uRoom: { value: 0.55 }, uFade: { value: 1 }, uCamF: { value: new Vector3() },
    uLamp: { value: vec3col('#fff0ea', 5.0) }, uRefl: { value: vec3col('#e8f2ff', 0.55) },
    uPink: { value: PINKS.map((c) => vec3col(c)) }, uOdd: { value: ODD.map((c) => vec3col(c)) }, uDye: { value: DYES.map((c) => vec3col(c)) },
  };
  const mat = new ShaderMaterial({ uniforms: U, vertexShader: PORT_VERT, fragmentShader: portFrag(deck.rig), side: FrontSide, transparent: !!opts.fade, depthWrite: !opts.fade });
  const m = new Mesh(g, mat); m.frustumCulled = false; m.renderOrder = opts.fade ? 12 : 0;
  return { mesh: m, U };
}

// ---------------------------------------------------------------- small lights that keep the flight's clock
// For each machine: the lamp by its button (amber while it waits to be started, green once it runs) and the glow of its
// lit door spilling into the aisle. aL: the second it starts, which light (0 button, 1 door), its size.
const SPRITE_VERT = /* glsl */`
attribute vec3 aPos; attribute vec3 aL;
${BEND_PARS}
uniform float uT, uPx, uMinPx, uMaxPx; uniform vec2 uRes; uniform vec3 uWait, uRun, uDoor;
varying vec3 vW; varying vec3 vC; varying vec2 vQ;
void main() {
  vec3 p = aPos, n = vec3(0.0, 1.0, 0.0);
  kBend(p, n);
  vW = p;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float d = uT - aL.x, on = smoothstep(0.0, 0.15, d);
  vec3 col = aL.y < 0.5 ? mix(uWait, uRun, on) * (1.0 + 2.5 * on * exp(-max(d, 0.0) * 2.5)) : uDoor * on * (1.0 + 3.5 * exp(-max(d, 0.0) * 1.1));
  float dist = max(-mv.z, 0.01), px = aL.z * uPx / dist, shown = clamp(px, uMinPx, uMaxPx);
  vC = col * min((px * px) / (shown * shown), 1.0);
  vQ = position.xy;
  vec4 clip = projectionMatrix * mv;
  clip.xy += position.xy * shown / uRes * clip.w * 2.0;
  gl_Position = clip;
}`;
const SPRITE_FRAG = /* glsl */`
${CLIP_PARS}
varying vec3 vW; varying vec3 vC; varying vec2 vQ;
void main() {
  ${CLIP_FRAG}
  float a = pow(max(1.0 - length(vQ) * 2.0, 0.0), 1.8);
  if (a <= 0.0 || dot(vC, vC) < 1e-8) discard;
  gl_FragColor = vec4(vC * a, 1.0);
}`;
function spriteMesh(deck, list) {
  const n = list.length, g = new InstancedBufferGeometry(), P = new Float32Array(n * 3), A = new Float32Array(n * 3);
  list.forEach((s, i) => { P.set(s.p, i * 3); A.set([s.start, s.kind, s.size], i * 3); });
  g.setAttribute('position', new Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('aPos', new InstancedBufferAttribute(P, 3));
  g.setAttribute('aL', new InstancedBufferAttribute(A, 3));
  g.instanceCount = n;
  const U = {
    uClip: G.uClip, uPx: G.uPx, uRes: G.uRes, uBend: { value: new Vector3(deck.frame.a0, deck.frame.z0, deck.frame.floorR) }, uT: { value: 0 },
    uMinPx: { value: 1.3 }, uMaxPx: { value: 140 }, uWait: { value: vec3col('#ffb04a', 2.4) }, uRun: { value: vec3col('#7dffa0', 2.2) }, uDoor: { value: vec3col('#ff8fa8', 0.5) },
  };
  const m = new Mesh(g, new ShaderMaterial({ uniforms: U, vertexShader: SPRITE_VERT, fragmentShader: SPRITE_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending }));
  m.frustumCulled = false; m.renderOrder = 10;
  return { mesh: m, U };
}

// ---------------------------------------------------------------- tile and paint
// The walls are tiled, 15 cm square, mint below and cream above; the ceiling is paint, patched over the years. One
// material: aCol.a picks the finish (1 tile, 0.5 paint, 0 as coloured). The tube lamps throw light up onto the ceiling
// in two long bands over the aisles, and on the walls near the top.
const TILE_VERT = /* glsl */`
attribute vec4 aCol; attribute float aEmit;
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec4 vCol; varying float vEmit;
void main() {
  vec3 p = position, n = normal;
  vF = p; vFN = n; vCol = aCol; vEmit = aEmit;
  kBend(p, n);
  vW = p; vN = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const tileFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform vec3 uUp; uniform float uPinkUp, uDim; uniform vec3 uPink;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec4 vCol; varying float vEmit;
${rig.glsl}
${NOISE_GLSL}
const float LAMP_Z[6] = float[6](${LAMP_LINES.map((z) => z.toFixed(2)).join(', ')});
void main() {
  ${CLIP_FRAG}
  vec3 FN = normalize(vFN), c = vCol.rgb;
  vec2 uv = abs(FN.z) > 0.5 ? vF.xy : abs(FN.x) > 0.5 ? vF.zy : vF.xz;
  float kind = vCol.a, sheen = 0.0;
  if (kind > 0.75) {
    vec2 q = uv / 0.15, f = fract(q), id = floor(q);
    float gr = max(smoothstep(0.035, 0.0, min(f.x, 1.0 - f.x)), smoothstep(0.035, 0.0, min(f.y, 1.0 - f.y)));
    float h = kHash(id);
    c *= 0.93 + 0.1 * h;
    c = mix(c, c * vec3(0.72, 0.74, 0.7), gr);
    // here and there a tile replaced in a slightly different white, or cracked
    if (h > 0.985) c *= vec3(1.06, 1.02, 0.94);
    sheen = (1.0 - gr) * 0.06;
  } else if (kind > 0.25) {
    float n = kFbm(uv * 0.35), m = kFbm(uv * 1.7 + 9.0);
    c *= mix(0.9, 1.06, smoothstep(0.35, 0.65, n));
    c = mix(c, c * vec3(1.03, 1.0, 0.9), smoothstep(0.55, 0.62, m) * 0.6);      // a patch in a newer tin of paint
    c *= 1.0 - 0.08 * smoothstep(0.62, 0.8, kFbm(uv * 4.0 + 3.0));                 // old water marks
  }
  vec3 L = kLight(vW, normalize(vN), vF, FN);
  // the light the tube lamps throw up: long bands over the lines of fittings, brightest over each fitting; the ranks'
  // own lamps are the brighter
  float lamp = 0.0;
  for (int i = 0; i < 6; i++) {
    float zc = LAMP_Z[i], w = i < 2 ? 0.6 : 1.0;
    float dz = vF.z - zc, dy = ${H.toFixed(2)} - vF.y;
    float along = 0.5 + 0.5 * smoothstep(0.75, 0.2, abs(fract((vF.x - 0.6) / ${(PITCH * 2.5).toFixed(3)}) - 0.5) * 2.0);
    lamp += w * along * exp(-dz * dz / 1.6) * exp(-dy * 1.4) * (FN.y < -0.5 ? 1.0 : 0.5 * smoothstep(1.4, 3.0, vF.y));
  }
  L += (uUp * lamp + uPink * uPinkUp * lamp) * uDim;
  vec3 col = c * (L * (1.0 + sheen) + vEmit * uDim);
  gl_FragColor = vec4(kAir(col, vW), 1.0);
}`;
function tileMaterial(deck) {
  return new ShaderMaterial({
    uniforms: { ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(deck.frame.a0, deck.frame.z0, deck.frame.floorR) }, uUp: { value: vec3col(LAMP, 0.42) }, uPinkUp: { value: 0 }, uDim: { value: 1 }, uPink: { value: vec3col('#ff8fa6', 0.5) } },
    vertexShader: TILE_VERT, fragmentShader: tileFrag(deck.rig), side: FrontSide,
  });
}

// a face drawn so that it looks the way n says, whichever order its corners came in
function face(g, a, b, c, d, col, n, emit = 0) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
  if (cx * n[0] + cy * n[1] + cz * n[2] >= 0) g.quad(a, b, c, d, col, emit); else g.quad(d, c, b, a, col, emit);
}
// a ring standing in the plane z = z0 (in g's own frame), facing -z: front annulus, and its outer and inner edges
function ring(g, cx, cy, z0, r0, r1, depth, n, col, inner = true) {
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    face(g, [cx + c0 * r0, cy + s0 * r0, z0], [cx + c0 * r1, cy + s0 * r1, z0], [cx + c1 * r1, cy + s1 * r1, z0], [cx + c1 * r0, cy + s1 * r0, z0], col, [0, 0, -1]);
    face(g, [cx + c0 * r1, cy + s0 * r1, z0], [cx + c0 * r1, cy + s0 * r1, z0 + depth], [cx + c1 * r1, cy + s1 * r1, z0 + depth], [cx + c1 * r1, cy + s1 * r1, z0], shade(col, 0.85), [c0 + c1, s0 + s1, 0]);
    if (inner) face(g, [cx + c0 * r0, cy + s0 * r0, z0], [cx + c0 * r0, cy + s0 * r0, z0 + depth * 0.6], [cx + c1 * r0, cy + s1 * r0, z0 + depth * 0.6], [cx + c1 * r0, cy + s1 * r0, z0], shade(col, 0.7), [-(c0 + c1), -(s0 + s1), 0]);
  }
}

// a disc in the plane z = z0 facing -z
function disc(g, cx, cy, z0, r, n, col, emit = 0) {
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    g.tri([cx, cy, z0], [cx + r * Math.cos(a1), cy + r * Math.sin(a1), z0], [cx + r * Math.cos(a0), cy + r * Math.sin(a0), z0], col, emit);
  }
}

// ---------------------------------------------------------------- a washing machine
// Front toward -z, its door's glass at (0, DOOR_Y, -0.02); everything else of it lies in z > 0. tint(1) on the
// cabinet: each takes its own colour of old enamel.
function drawMachine(g, o = {}) {
  const hw = MW / 2, d = MD, slope = 0.17;
  g.tint(0).box(-hw + 0.02, 0, 0.03, hw - 0.02, PLINTH, d, '#8fc4ad', { skip: 'b' });                       // the tiled plinth
  g.box(-hw + 0.02, PLINTH - 0.025, 0.02, hw - 0.02, PLINTH, 0.04, '#5f8f7c', { skip: 'b' });
  g.tint(o.cab ? 0 : 1).box(-hw, PLINTH, 0, hw, TOP, d, o.cab || '#ffffff', { skip: 'b' });               // the cabinet
  g.tint(0.4);
  face(g, [-hw, TOP, 0], [hw, TOP, 0], [hw, CON, slope], [-hw, CON, slope], '#e2ddd2', [0, slope, -(CON - TOP)]);   // the console's slope
  g.box(-hw, TOP, slope, hw, CON, d, '#e2ddd2', { skip: 'b' });
  for (const x of [-hw, hw]) face(g, [x, TOP, 0], [x, TOP, slope], [x, CON, slope], [x, TOP, slope], '#d2ccc0', [Math.sign(x), 0, 0]);
  g.tint(0);
  const sy = (z) => TOP + (CON - TOP) * (z / slope);
  // the start button (green, round), the programme dial, the kay reader with its little window
  g.at(-0.28, sy(0.085), 0.085).rot('x', Math.atan2(slope, CON - TOP) - Math.PI / 2);
  g.cyl(0, 0, 0, 0.034, 0.034, 0.012, 10, '#3a3d3c', { smooth: false });
  g.cyl(0, 0.012, 0, 0.024, 0.022, 0.014, 10, '#3fae63', { smooth: false });
  g.cyl(0.24, 0, 0, 0.045, 0.04, 0.022, 12, '#c9c6bd', { smooth: false });
  g.box(0.235, 0.022, -0.04, 0.245, 0.026, 0.0, '#2a2a2a');
  g.box(0.42, 0, -0.035, 0.6, 0.008, 0.035, '#2b2f2e');
  g.box(0.45, 0.008, -0.02, 0.57, 0.01, 0.02, '#6f8f84', { emit: 0.6 });
  g.pop().pop();
  // the soap drawer, a vent, a little plate
  g.box(-hw + 0.06, 0.98, -0.012, -hw + 0.3, 1.1, 0, '#d8d3c8');
  g.box(-hw + 0.14, 1.03, -0.02, -hw + 0.22, 1.045, -0.012, '#8f8a80');
  for (let i = 0; i < 5; i++) g.box(0.08 + i * 0.06, 1.03, -0.006, 0.11 + i * 0.06, 1.1, 0, '#b9b3a6');
  g.box(0.25, 0.38, -0.004, 0.4, 0.44, 0, '#b8a47a');
  // the door: a chrome ring, its hinge, its handle
  ring(g, 0, DOOR_Y, -0.04, RG, 0.285, 0.04, 22, '#c9cdd0');
  ring(g, 0, DOOR_Y, -0.003, 0.29, 0.32, 0.003, 22, '#3b3f3e', false);
  g.box(-0.335, DOOR_Y - 0.1, -0.05, -0.29, DOOR_Y + 0.1, 0, '#a9adb0');
  g.box(0.26, DOOR_Y - 0.06, -0.075, 0.3, DOOR_Y + 0.06, -0.035, '#9da1a4');
  if (o.feet) for (const x of [-hw + 0.06, hw - 0.06]) for (const z of [0.08, d - 0.06]) g.cyl(x, -0.02, z, 0.03, 0.035, 0.05, 6, '#4a4b4c', { smooth: false });
}

// ---------------------------------------------------------------- the room
// the lines of tube lamps: over the two aisles, then (brighter) over the middle ranks and the wall ranks
const LAMP_LINES = [AISLE[0], AISLE[1], -1.05, 1.05, -ZW + 1.0, ZW - 1.0], LAMP = '#fff0dc';
const MINT = '#8fcbb0', MINT_D = '#2a6651', CREAM = '#ecdcbc', PAINT = '#d3e0d0', BEAM = '#d8ccb0';
// a wall's tile bands, drawn along a line from (x0, z0) to (x1, z1) facing n, between heights y0 and y1 (holes are
// left by giving several stretches)
function wallBands(tg, x0, z0, x1, z1, n, y0 = 0, y1 = H) {
  const bands = [[0, 1.5, MINT, 1], [1.5, 1.62, MINT_D, 1], [1.62, 2.38, CREAM, 1], [2.38, 2.44, '#c9c0aa', 0], [2.44, H, PAINT, 0.5]];
  for (const [a, b, col, kind] of bands) {
    const lo = Math.max(a, y0), hi = Math.min(b, y1);
    if (hi <= lo) continue;
    tg.tint(kind);
    face(tg, [x0, lo, z0], [x1, lo, z1], [x1, hi, z1], [x0, hi, z0], col, [n[0], 0, n[1]]);
  }
  tg.tint(0);
}
function* room(deck, tg) {
  const fl = deck.bucket(40, 0).f;
  fl.floor(XN, -ZW, XF, ZW, 0, '#a58676');
  // the long walls (with the doorway onto the corridor in bay one, and the tea hatch in bay two), and the ceiling
  wallBands(tg, XN, -ZW, CORR[0], -ZW, [0, 1]); wallBands(tg, CORR[1], -ZW, HATCH[0], -ZW, [0, 1]); wallBands(tg, HATCH[1], -ZW, XF, -ZW, [0, 1]);
  wallBands(tg, CORR[0], -ZW, CORR[1], -ZW, [0, 1], CORR[2], H);
  wallBands(tg, HATCH[0], -ZW, HATCH[1], -ZW, [0, 1], 0, HATCH[2]); wallBands(tg, HATCH[0], -ZW, HATCH[1], -ZW, [0, 1], HATCH[3], H);
  wallBands(tg, XN, ZW, XF, ZW, [0, -1]);
  tg.tint(0.5).floor(XN, -ZW, XF, ZW, H, '#e4d9c1', { down: true }).tint(0);
  // the door end: the street doors in the middle, a door to the back at the -z side
  const DZ = 1.5, DH = 2.5;
  wallBands(tg, XN, -ZW, XN, -DZ, [1, 0]); wallBands(tg, XN, DZ, XN, ZW, [1, 0]);
  wallBands(tg, XN, -DZ, XN, DZ, [1, 0], DH, H);
  // the far end: the drying room's hatch high on the +z side, where the sheet line goes through
  const HZ0 = LINE_Z - 0.75, HY0 = 1.75;
  wallBands(tg, XF, ZW, XF, HZ0 + 1.5 > ZW ? ZW : HZ0 + 1.5, [-1, 0]);
  wallBands(tg, XF, HZ0, XF, -ZW, [-1, 0]);
  wallBands(tg, XF, ZW, XF, HZ0, [-1, 0], 0, HY0);
  yield 'wash: walls';
  yield* corridor(deck);
  const g = deck.bucket(40, 0, 'room').g;
  // the street doors: two leaves, glass above, and the lamp-night of the Low-deck street beyond
  g.box(XN - 0.3, 0, -DZ, XN, 0.02, DZ, '#3a3a38');
  for (const s of [-1, 1]) {
    const z0 = s < 0 ? -DZ + 0.06 : 0.03, z1 = s < 0 ? -0.03 : DZ - 0.06;
    g.box(XN - 0.06, 0, z0, XN + 0.02, DH - 0.06, z1, MINT_D, { skip: 'b' });
    face(g, [XN + 0.025, 0.95, z0 + 0.1], [XN + 0.025, 0.95, z1 - 0.1], [XN + 0.025, DH - 0.18, z1 - 0.1], [XN + 0.025, DH - 0.18, z0 + 0.1], '#2b3a55', [1, 0, 0], 1.2);
    face(g, [XN + 0.03, 0.95, z0 + 0.1], [XN + 0.03, 0.95, z1 - 0.1], [XN + 0.03, 1.25, z1 - 0.1], [XN + 0.03, 1.25, z0 + 0.1], '#ffcf8a', [1, 0, 0], 0.5);
    g.box(XN + 0.02, 1.0, s * 0.12 - 0.015, XN + 0.09, 1.25, s * 0.12 + 0.015, '#c9cdd0');
  }
  g.box(XN - 0.04, DH - 0.06, -DZ, XN + 0.06, DH, DZ, '#24493b');
  for (const z of [-DZ, DZ]) g.box(XN - 0.04, 0, z - 0.06, XN + 0.06, DH, z + 0.06, '#24493b');
  // the beams, every five machines; columns in the middle chase and at the ends of each block
  for (let x = -7.35; x < XF - 0.5; x += PITCH * 5) tg.tint(0.5).box(x - 0.13, H - 0.3, -ZW, x + 0.13, H, ZW, BEAM, { skip: 'tb' }).tint(0.5).floor(x - 0.13, -ZW, x + 0.13, ZW, H - 0.3, BEAM, { down: true }).tint(0);
  for (const x of COLS) {
    tg.tint(1).box(x - 0.17, 0, -0.17, x + 0.17, 1.5, 0.17, MINT, { skip: 'tb' }).box(x - 0.17, 1.5, -0.17, x + 0.17, 1.62, 0.17, MINT_D, { skip: 'tb' });
    tg.box(x - 0.17, 1.62, -0.17, x + 0.17, H, 0.17, CREAM, { skip: 'tb' }).tint(0);
  }
  // the chase between the middle ranks: a grille on top, panels at the ends of each block
  for (let k = 0; k < 3; k++) {
    const x0 = GX[k], x1 = GX[k] + GLEN;
    g.box(x0, CON - 0.025, -0.2, x1, CON - 0.005, 0.2, '#56625d', { skip: 'b' });
    for (let x = x0 + 0.6; x < x1 - 0.3; x += 1.96) g.box(x, CON - 0.004, -0.13, x + 0.5, CON, 0.13, '#2b3230');
    for (const [xa, xb] of [[x0 - 0.04, x0], [x1, x1 + 0.04]]) tg.tint(1).box(xa, 0, -1.0, xb, CON, 1.0, MINT, { skip: 'b' }).tint(0);
  }
  yield 'wash: beams';
  // the duct over the chase, with the boards hung from it; pipes along the room, lagged and banded
  g.box(XN, H - 0.34, -0.3, XF, H, 0.3, '#d8d6cf', { skip: 't' });
  for (let x = -6; x < XF - 2; x += 4.9) g.floor(x, -0.2, x + 0.6, 0.2, H - 0.345, '#3c4442', { down: true });
  for (const [z, y, r, col, band] of [[-0.55, H - 0.16, 0.075, '#ece9e0', '#b8323f'], [0.55, H - 0.16, 0.06, '#e3e6e6', '#3f6f9a'], [-ZW + 0.22, H - 0.18, 0.06, '#ece9e0', '#b8323f'], [ZW - 0.22, H - 0.5, 0.05, '#c9ccc9', '#3f6f9a']]) {
    g.tube([[XN, y, z], [XF, y, z]], r, 8, col);
    for (let x = XN + 2; x < XF - 1; x += 6.1) g.tube([[x, y, z], [x + 0.18, y, z]], r + 0.008, 8, band);
  }
  for (const bx of BOARDS) {
    g.box(bx - BW / 2 - 0.06, BY - BHT / 2 - 0.06, -0.07, bx + BW / 2 + 0.06, BY + BHT / 2 + 0.06, 0.07, '#1d2522');
    for (const x of [bx - BW / 2 + 0.2, bx + BW / 2 - 0.2]) g.box(x - 0.012, BY + BHT / 2 + 0.06, -0.012, x + 0.012, H - 0.34, 0.012, '#4a4b4c', { skip: 'tb' });
  }
  yield 'wash: pipes';
  // the tube lamps, every two and a half machines: over each aisle, and over the ranks (drawn in the tile's material,
  // so that they can dip when three hundred motors start)
  for (let i = 0; i < LAMP_LINES.length; i++) {
    for (let x = i < 2 ? -7.2 : -6.0; x < XF - 1; x += PITCH * 2.5) lampFitting(tg, x, LAMP_LINES[i], i >= 2);
    yield 'wash: lamps';
  }
}
// The doorway in bay one onto the corridor that goes off to the stairs: lamp-night, a lamp in a cage over a door
// halfway along, worn lino, a dark turn at the end. And the tea hatch in bay two, warm, with its counter and urn.
const CORR = [26.4, 27.6, 2.2], HATCH = [55.6, 57.4, 0.95, 2.0];
function* corridor(deck) {
  const g = deck.bucket(27, -9, 'corr').g, f = deck.bucket(27, -9, 'corr').f, x0 = CORR[0] - 0.25, x1 = CORR[1] + 0.25, z0 = -ZW, z1 = -ZW - 7.5, h = 2.5;
  f.floor(x0, z1, x1, z0, 0, '#4a4038');
  for (const [x, n] of [[x0, 1], [x1, -1]]) {
    face(g, [x, 0, z0], [x, 0, z1], [x, 1.1, z1], [x, 1.1, z0], '#3d4a44', [n, 0, 0]);
    face(g, [x, 1.1, z0], [x, 1.1, z1], [x, h, z1], [x, h, z0], '#6b6455', [n, 0, 0]);
  }
  face(g, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1], '#4a463e', [0, -1, 0]);
  face(g, [x0, 0, z1], [x1, 0, z1], [x1, h, z1], [x0, h, z1], '#2e2a26', [0, 0, 1]);
  // the turn at the end, darker still, and a door off it on the right with light under it
  g.box(x1 - 0.02, 0, z1 + 0.9, x1, 2.0, z1 + 1.9, '#3a2f28');
  face(g, [x1 - 0.025, 0.0, z1 + 0.95], [x1 - 0.025, 0.0, z1 + 1.85], [x1 - 0.025, 0.02, z1 + 1.85], [x1 - 0.025, 0.02, z1 + 0.95], '#ffc27a', [-1, 0, 0], 2.0);
  // the lamp in its cage, and its pool
  g.cyl((x0 + x1) / 2, h - 0.25, -ZW - 3.6, 0.07, 0.09, 0.14, 8, '#ffd9a0', { emit: 3.0 });
  g.cyl((x0 + x1) / 2, h - 0.11, -ZW - 3.6, 0.1, 0.1, 0.11, 8, '#2b2b2a');
  // the doorway's frame, and a mat
  g.box(CORR[0] - 0.08, 0, -ZW - 0.02, CORR[0], CORR[2], -ZW + 0.03, MINT_D);
  g.box(CORR[1], 0, -ZW - 0.02, CORR[1] + 0.08, CORR[2], -ZW + 0.03, MINT_D);
  g.box(CORR[0] - 0.08, CORR[2], -ZW - 0.02, CORR[1] + 0.08, CORR[2] + 0.1, -ZW + 0.03, MINT_D);
  g.box(CORR[0] + 0.1, 0, -ZW + 0.05, CORR[1] - 0.1, 0.012, -ZW + 0.75, '#5a3f34');
  yield 'wash: corridor';
  // the tea hatch: a counter, the kitchen behind it lit warm, an urn, cups, a tin of biscuits
  const k = deck.bucket(56.5, -8, 'tea').g, W = -ZW, kz = -ZW - 1.6, hx0 = HATCH[0] - 0.4, hx1 = HATCH[1] + 0.4;
  k.box(HATCH[0] - 0.1, HATCH[2] - 0.06, W - 0.4, HATCH[1] + 0.1, HATCH[2], W + 0.32, '#7a5c40');
  for (const x of [HATCH[0] - 0.1, HATCH[1]]) k.box(x, HATCH[2], W - 0.05, x + 0.1, HATCH[3], W + 0.03, MINT_D);
  k.box(HATCH[0] - 0.1, HATCH[3], W - 0.05, HATCH[1] + 0.1, HATCH[3] + 0.1, W + 0.03, MINT_D);
  face(k, [hx0, 0, kz], [hx1, 0, kz], [hx1, H, kz], [hx0, H, kz], '#f1d2a8', [0, 0, 1], 0.7);
  for (const [x, n] of [[hx0, 1], [hx1, -1]]) face(k, [x, 0, W], [x, 0, kz], [x, H, kz], [x, H, W], '#e8c49a', [n, 0, 0], 0.45);
  face(k, [hx0, 2.6, W], [hx1, 2.6, W], [hx1, 2.6, kz], [hx0, 2.6, kz], '#fff1d8', [0, -1, 0], 1.6);
  k.box(hx0, 0.85, kz, hx1, 0.92, kz + 0.6, '#a8916a');
  k.cyl(HATCH[0] + 0.35, HATCH[2], W - 0.12, 0.16, 0.16, 0.44, 12, '#b9bcbc', { top: '#9fa2a2' });
  k.cyl(HATCH[0] + 0.35, HATCH[2] + 0.44, W - 0.12, 0.05, 0.03, 0.06, 8, '#5f6262');
  for (let i = 0; i < 7; i++) k.cyl(HATCH[0] + 0.7 + (i % 4) * 0.12, HATCH[2], W + 0.12 - Math.floor(i / 4) * 0.14, 0.035, 0.04, 0.09, 7, i % 3 ? '#efe7d8' : '#c94f84', { smooth: false });
  k.cyl(HATCH[1] - 0.25, HATCH[2], W - 0.1, 0.11, 0.11, 0.12, 10, '#3f6f9a', { top: '#b8323f' });
  yield 'wash: tea hatch';
}
function lampFitting(g, x, z, small) {
  const L = small ? 0.6 : 0.68, y = H - 0.36;
  g.box(x - L, y, z - 0.07, x + L, y + 0.07, z + 0.07, '#d5d4cc', { skip: 'b' });
  g.floor(x - L + 0.02, z - 0.055, x + L - 0.02, z + 0.055, y - 0.004, '#fff8ee', { down: true, emit: 5.5 });
  g.box(x - L + 0.02, y - 0.03, z - 0.055, x + L - 0.02, y, z - 0.05, '#fff6ea', { emit: 2.5, skip: 'tb' });
  g.box(x - L + 0.02, y - 0.03, z + 0.05, x + L - 0.02, y, z + 0.055, '#fff6ea', { emit: 2.5, skip: 'tb' });
  for (const s of [-1, 1]) g.box(x + s * (L - 0.15) - 0.006, y + 0.07, z - 0.006, x + s * (L - 0.15) + 0.006, H, z + 0.006, '#5a5b5c', { skip: 'tb' });
}

// ---------------------------------------------------------------- people of our own
// The kit's people stand, sit and stroll where they are put. Three things here need more: someone with a thumb held
// over a start button, someone asleep along a bench, and people who get up from their machines once they are going
// and sit down. These are made from the kit's own figures (kit/human.js), so they are dressed and lit like the rest.
const FK = makeFolkKit(), FPART = FK.PART;
const FPAINT = { [FPART.fixed]: ['#808080', 0], [FPART.hair]: ['#35261c', 0], [FPART.top]: ['#ffffff', 1], [FPART.legs]: ['#6a6f7a', 0.35], [FPART.shoes]: ['#2b2725', 0], [FPART.eye]: ['#1b1513', 0] };
const FJ = FK.J;
// rotate the vertices of one chain (3 left arm, 4 right arm) about the elbow and then the shoulder, as the shader would
function bendArm(pk, chain, shoulder, elbow) {
  const { pos, nor, rig, count } = pk;
  const rot = (i, piv, a) => {
    const c = Math.cos(a), s = Math.sin(a);
    const y = pos[i * 3 + 1] - piv[0], z = pos[i * 3 + 2] - piv[1];
    pos[i * 3 + 1] = piv[0] + y * c - z * s; pos[i * 3 + 2] = piv[1] + y * s + z * c;
    const ny = nor[i * 3 + 1], nz = nor[i * 3 + 2];
    nor[i * 3 + 1] = ny * c - nz * s; nor[i * 3 + 2] = ny * s + nz * c;
  };
  for (let i = 0; i < count; i++) {
    if (Math.round(rig[i * 4 + 1]) !== chain) continue;
    const k = rig[i * 4] * 2, wu = rig[i * 4 + 2], wl = rig[i * 4 + 3];
    rot(i, [FJ.elbow[1] * k, FJ.elbow[2] * k], -elbow * wl);
    rot(i, [FJ.shoulder[1] * k, FJ.shoulder[2] * k], -shoulder * wu);
    rig[i * 4 + 1] = 0;                  // held still: the shader no longer swings it
  }
}
// where a point of the arm (rest pose, figure's own space) goes under bendArm
function armPoint(p, k, shoulder, elbow, wl = 1) {
  const rot = (q, piv, a) => { const c = Math.cos(a), s = Math.sin(a), y = q[1] - piv[0], z = q[2] - piv[1]; return [q[0], piv[0] + y * c - z * s, piv[1] + y * s + z * c]; };
  return rot(rot(p, [FJ.elbow[1] * k, FJ.elbow[2] * k], -elbow * wl), [FJ.shoulder[1] * k, FJ.shoulder[2] * k], -shoulder);
}
/** one of the kit's cast as a geometry to instance: cast 'a1'.., lod 0..2, kind 'stand' | 'chair'; edit(pk) may move it */
function kitGeo(cast, lod, kind, edit, extra) {
  let m = figBuilt(cast, lod);
  if (kind !== 'stand') m = FK.sitting(m, kind);
  const pk = FK.pack(m, 4);
  if (edit) edit(pk);
  let { pos, nor, part, rig, count } = pk;
  if (extra) {
    // more triangles of skin (a thumb), carried with the figure
    const eg = extra.build(), ep = eg.attributes.position.array, en = eg.attributes.normal.array, n2 = ep.length / 3, kk = rig[0];
    const P = new Float32Array((count + n2) * 3), N = new Float32Array((count + n2) * 3), A = new Float32Array((count + n2) * 3), R = new Float32Array((count + n2) * 4);
    P.set(pos); N.set(nor); A.set(part); R.set(rig); P.set(ep, count * 3); N.set(en, count * 3);
    for (let i = 0; i < n2; i++) { A.set([FPART.skin, 1, 4], (count + i) * 3); R.set([kk, 0, 0, 0], (count + i) * 4); }
    pos = P; nor = N; part = A; rig = R; count += n2;
  }
  const col = new Uint8Array(count * 4), sk = rgb(SKIN[1]);
  for (let i = 0; i < count; i++) {
    const pt = part[i * 3], ao = part[i * 3 + 1], paint = FPAINT[pt], c = pt === FPART.skin ? sk : rgb(paint ? paint[0] : '#808080');
    col[i * 4] = Math.min(255, c[0] * ao * 255); col[i * 4 + 1] = Math.min(255, c[1] * ao * 255); col[i * 4 + 2] = Math.min(255, c[2] * ao * 255);
    col[i * 4 + 3] = pt === FPART.skin ? 0 : (paint ? paint[1] : 0) * 255;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('aCol', new Uint8BufferAttribute(col, 4, true));
  g.setAttribute('aEmit', new Float32BufferAttribute(new Float32Array(count), 1));
  g.setAttribute('aRig', new Float32BufferAttribute(rig, 4));
  g.setAttribute('aPart', new Float32BufferAttribute(part, 3));
  g.computeBoundingSphere();
  g.userData.shared = true;
  return g;
}
const lookOf = (rng) => [Math.floor(rng() * SKIN.length), Math.floor(rng() * 7), Math.floor(rng() * 6)];

/**
 * The thumb: a person at a machine with an arm out and a thumb over its start button (btn: the button's flat point;
 * the person faces +z). Returns { mesh, press(t) }: at one o'clock the thumb goes down.
 */
function thumbPerson(deck, btn, rng) {
  const cast = 'b1', k = 0.945, side = -1;                    // the right arm, on the -x side of someone facing +z
  const wrist = [side * FJ.wrist[0] * k, FJ.wrist[1] * k, FJ.wrist[2] * k];
  const fore = (sh, el) => { const w = armPoint(wrist, k, sh, el), e = armPoint([side * FJ.elbow[0] * k, FJ.elbow[1] * k, FJ.elbow[2] * k], k, sh, 0); const d = [w[0] - e[0], w[1] - e[1], w[2] - e[2]], l = Math.hypot(...d); return { w, d: d.map((v) => v / l) }; };
  // find the shoulder's angle that brings the hand's end level with a point 5 cm over the button
  const EL = 0.42; let lo = 0.6, hi = 1.9, sh = 1.2;
  for (let i = 0; i < 30; i++) { sh = (lo + hi) / 2; const f = fore(sh, EL), tipY = f.w[1] + f.d[1] * 0.08; if (tipY > btn[1] + 0.05) hi = sh; else lo = sh; }
  const f = fore(sh, EL), tip = [f.w[0] + f.d[0] * 0.075, f.w[1] + f.d[1] * 0.075, f.w[2] + f.d[2] * 0.075];
  const thumb = new Geo();
  thumb.tube([[tip[0] + 0.022, tip[1] - 0.005, tip[2] - 0.02], [tip[0] + 0.012, tip[1] - 0.02, tip[2] + 0.012], [tip[0] + 0.004, tip[1] - 0.04, tip[2] + 0.022]], 0.0095, 6, '#ffffff');
  const geo = kitGeo(cast, 0, 'stand', (pk) => bendArm(pk, 4, sh, EL), thumb);
  const at = [btn[0] - (tip[0] + 0.004), 0, btn[2] - (tip[2] + 0.022)];
  const item = { p: at, yaw: 0, scale: 1, color: '#4f6f8f', look: [3, 1, 2], walk: [0, 0, 0, 0] };
  const mesh = instances(geo, deck.walk, [item], { frame: deck.frame, walk: true })[0];
  mesh.frustumCulled = false;
  const m4 = new Matrix4(), q = new Quaternion(), one = new Vector3(1, 1, 1), v = new Vector3();
  return {
    mesh, at, sh,
    press(t) {
      const d = smoothstep(T1 - 0.12, T1, t) * (1 - smoothstep(T1 + 0.5, T1 + 0.9, t));
      m4.compose(v.set(at[0], -0.028 * d, at[2] + 0.012 * d), q, one);
      mesh.setMatrixAt(0, m4); mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
/** someone asleep on their back (head toward +x), lying at height y; o: cast, lod, look, color, scale */
function sleeper(deck, p, y, o = {}) {
  const geo = kitGeo(o.cast || 'a2', o.lod || 0, 'stand', (pk) => {
    // the head still (a sleeper does not look about); the arms lie along the sides
    for (let i = 0; i < pk.count; i++) if (Math.round(pk.rig[i * 4 + 1]) === 5) pk.rig[i * 4 + 1] = 0;
  });
  const mesh = instances(geo, deck.walk, [{ p: [0, 0, 0], yaw: 0, color: o.color || '#6f8f62', look: o.look || [1, 7, 3], walk: [0, 0, 0, 0] }], { frame: deck.frame, walk: true })[0];
  // lying down: up becomes +x, front becomes up
  const sc = o.scale || 1, m4 = new Matrix4().makeBasis(new Vector3(0, 0, sc), new Vector3(sc, 0, 0), new Vector3(0, sc, 0));
  m4.setPosition(p[0], y + 0.12 * sc, p[2]);
  mesh.setMatrixAt(0, m4); mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  return mesh;
}
// ---------------------------------------------------------------- the crowd
// Everyone else is drawn here, from the kit's figures posed in a shader of this page's own: the kit's gait for walking,
// and both arms set at the shoulder and elbow every frame, so that a rank of people can hold a hand out to a button,
// press, drop it, stretch, punch the air, turn away and walk off to sit down. Each person is worked out from the flight's
// clock alone, and written into the mesh for their cast, their level of detail and whether they stand or sit.
const GA = FK.GAIT;
const f4 = (v) => v.toFixed(4);
const CROWD_VERT = /* glsl */`
${BEND_PARS}
FOLK_GLSL
attribute vec3 aPart; attribute vec4 aRig;
attribute vec4 iPos; attribute vec4 iArm; attribute vec4 iGait; attribute vec4 iTop; attribute vec4 iLegs; attribute vec4 iSkin; attribute vec4 iHair; attribute vec4 iShoe;
uniform vec3 uStain[4];
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vSoft;
void main() {
  vec3 p = position, n = normal;
  float k = aRig.x * 2.0, wu = aRig.z, wl = aRig.w, G = iGait.x, mv = iGait.y, s = sin(G);
  int ch = int(aRig.y + 0.5);
  float twist = ${f4(GA.twist)} * mv * s, drop = k * ${f4(GA.drop)} * (1.0 - cos(${f4(GA.thigh)} * mv * s));
  if (ch == 3 || ch == 4) {
    // an arm: set at the shoulder and elbow by this person's pose, with the kit's swing on top when walking
    float sd = ch == 3 ? 1.0 : -1.0;
    float A = (ch == 3 ? iArm.x : iArm.z) - ${f4(GA.arm)} * mv * s * sd;
    float E = (ch == 3 ? iArm.y : iArm.w) + mv * (${f4(GA.elbowWalk)} + ${f4(GA.elbowSwing)} * max(0.0, -s * sd));
    kFolkX(p, n, vec2(${f4(FJ.elbow[1])}, ${f4(FJ.elbow[2])}) * k, -E * wl);
    kFolkX(p, n, vec2(${f4(FJ.shoulder[1])}, ${f4(FJ.shoulder[2])}) * k, -A * wu);
    kFolkY(p, n, twist);
    p.y -= drop;
  } else if (ch == 5) {
    // the head: nodded (asleep, or thrown back in a stretch), then turned
    kFolkX(p, n, vec2(${f4(FJ.neck[1])}, ${f4(FJ.neck[2])}) * k, iGait.w * wu);
    kFolkY(p, n, twist * 0.3 + iGait.z * wu);
    p.y -= drop;
  } else kFolk(p, n, aRig, G, mv, 0.0);
  int pt = int(aPart.x + 0.5);
  vec3 c = vec3(0.5); float soft = 0.0;
  if (pt == 1) { c = iSkin.rgb; if ((ch == 3 || ch == 4) && wl > 0.25 && iShoe.w > 0.5) c = mix(c, iShoe.w < 1.5 ? uStain[1] : iShoe.w < 2.5 ? uStain[2] : uStain[3], 0.8); }
  else if (pt == 2) c = iHair.rgb;
  else if (pt == 3) { c = iTop.rgb; soft = 0.5; }
  else if (pt == 4) { c = iLegs.rgb; soft = 0.2; }
  else if (pt == 5) c = iShoe.rgb;
  else if (pt == 6) c = vec3(0.02);
  vCol = c * aPart.y; vSoft = soft;
  float sc = iTop.w, cy = cos(iPos.w), sy = sin(iPos.w);
  p *= sc;
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z) + iPos.xyz;
  n = vec3(cy * n.x + sy * n.z, n.y, -sy * n.x + cy * n.z);
  vF = p; vFN = n;
  kBend(p, n);
  vW = p; vN = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const crowdFrag = (rig) => /* glsl */`
${CLIP_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying float vSoft;
${rig.glsl}
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  if (!gl_FrontFacing) { N = -N; FN = -FN; }
  vec3 up = kUp(vW);
  N = normalize(mix(N, up, vSoft) + up * 1e-3); FN = normalize(mix(FN, vec3(0.0, 1.0, 0.0), vSoft) + vec3(0.0, 1e-3, 0.0));
  gl_FragColor = vec4(kAir(vCol * kLight(vW, N, vF, FN), vW), 1.0);
}`;
// the kit's figures, built once a page and kept (a world built again finds them made)
const BUILT = new Map(), PACKED = new Map();
function figBuilt(cast, lod) { const key = cast + lod; let m = BUILT.get(key); if (!m) BUILT.set(key, m = FK.build({ ...FK.CAST[cast], lod })); return m; }
function figPacked(cast, lod, pose) {
  const key = cast + lod + pose;
  let pk = PACKED.get(key);
  if (!pk) { let m = figBuilt(cast, lod); if (pose === 'sit') m = FK.sitting(m, 'chair'); PACKED.set(key, pk = FK.pack(m, lod)); }
  return pk;
}
/** where a standing person's hand i (0 left, 1 right) is, in the flat: q has cast, x, z, yaw, scale and arms [lA, lE, rA, rE] */
function handAt(q, i, arms = q.arms) {
  const k = figBuilt(q.cast, 2).k, sd = i ? -1 : 1, sc = q.scale || 1;
  const h = armPoint([sd * FJ.wrist[0] * k, FJ.wrist[1] * k - 0.06 * k, FJ.wrist[2] * k + 0.02], k, arms[i * 2], arms[i * 2 + 1]);
  const c = Math.cos(q.yaw), s = Math.sin(q.yaw);
  return [q.x + (h[0] * c + h[2] * s) * sc, (q.y || 0) + h[1] * sc, q.z + (-h[0] * s + h[2] * c) * sc];
}
const sm = smoothstep;
const bump = (a, b, c, d, t) => sm(a, b, t) * (1 - sm(c, d, t));
const lerp = (a, b, u) => a + (b - a) * u;
/**
 * A person's pose at flight time t, into s: { on, x, y, z, yaw, arm: [lA, lE, rA, rE], G, mv, look, tip, sit }.
 * q.kind: 'still' (standing as set: arms, look, tip), 'seat' (sitting at B), or 'owner': at a machine, who reaches for
 * the button from tR, presses at tP, and then does q.act: 'stay', 'turn', 'stretch', 'punch' or 'late' (talking, and
 * presses late); and then, if given W, from tGo walks there in the kit's step and sits on the seat B (or stands).
 */
function pose(q, t, s) {
  s.on = !(q.from !== undefined && t < q.from) && !(q.to !== undefined && t >= q.to);
  s.sit = false; s.y = q.y || 0; s.G = 0; s.mv = 0; s.tip = q.tip || 0; s.x = q.x; s.z = q.z; s.yaw = q.yaw;
  const A = s.arm, sw = 0.03 * Math.sin(t * 0.9 + q.seed);
  const idle = 0.3 * Math.sin(t * 0.31 + q.seed) * Math.sin(t * 0.13 + q.seed * 2.1);
  if (q.kind === 'still') { A[0] = q.arms[0] + sw; A[1] = q.arms[1]; A[2] = q.arms[2] - sw; A[3] = q.arms[3]; s.look = (q.look || 0) + idle * (q.calm ? 0.2 : 0.5); return; }
  if (q.kind === 'seat') { s.sit = true; s.x = q.B[0]; s.y = q.B[1]; s.z = q.B[2]; s.yaw = q.yawB; s.look = (q.look || 0) + idle * (q.calm ? 0.1 : 0.6); A[0] = A[2] = 0.02; A[1] = A[3] = 0.14; return; }
  // an owner
  const tP = q.tP, late = q.act === 'late';
  let lA = 0.02 + sw, lE = 0.14, rA = 0.02 - sw, rE = 0.14;
  let look = t < tP ? (late ? q.chat : 0.12 * idle) : idle * 0.8 + (q.lookAfter || 0);
  if (q.watch !== undefined && (t < q.tR || t > tP + 1.5)) look = q.watch + idle * 0.15;
  // the hand out to the button, the press, and the hand coming back
  const r = late ? bump(tP - 0.4, tP - 0.12, tP + 0.5, tP + 1.0, t) : bump(q.tR, q.tR + 0.8, tP + (q.act === 'punch' ? 0.05 : 0.35), tP + (q.act === 'punch' ? 0.2 : 0.9), t);
  const dip = bump(tP - 0.12, tP, tP + 0.06, tP + 0.3, t);
  rA = lerp(rA, q.reach[0] - 0.13 * dip, r); rE = lerp(rE, q.reach[1] + 0.05 * dip, r);
  if (q.hold && t > tP + 0.9) { const u = sm(tP + 0.9, tP + 1.6, t); rA = lerp(rA, q.hold[0], u); rE = lerp(rE, q.hold[1], u); }
  let yaw = q.yaw;
  if (q.act === 'stretch') {
    const u = bump(tP + 1.0, tP + 1.7, tP + 2.8, tP + 3.6, t);
    lA = lerp(lA, 2.9, u); lE = lerp(lE, 0.45, u); rA = lerp(rA, 2.85, u); rE = lerp(rE, 0.5, u); s.tip = -0.3 * u;
  } else if (q.act === 'punch') {
    const u = bump(tP + 0.12, tP + 0.38, tP + 2.0, tP + 2.7, t);
    rA = lerp(rA, 2.95 + 0.14 * Math.sin((t - tP) * 10), u); rE = lerp(rE, 0.12, u); s.tip = -0.15 * u;
  } else if (q.act === 'turn') yaw += q.turnBy * sm(tP + 0.9, tP + 2.3, t);
  s.yaw = yaw;
  if (q.W && t > q.tGo) {
    // turn toward where they are going, walk there in the kit's step, turn, and sit or stand
    const W = q.W, dx = W[0] - q.x, dz = W[1] - q.z, len = Math.hypot(dx, dz), head = Math.atan2(dx, dz), dur = len / q.speed;
    const u = t - q.tGo;
    if (u < 0.5) s.yaw = yaw + angDiff(head, yaw) * sm(0, 0.5, u);
    else if (u < 0.5 + dur) {
      const d = Math.min(len, q.speed * (u - 0.5));
      s.x = q.x + dx * d / len; s.z = q.z + dz * d / len; s.yaw = head;
      s.mv = sm(0, 0.3, u - 0.5) * (1 - sm(dur - 0.3, dur, u - 0.5));
      s.G = d * GA.stepPerMetre / (0.95 * (q.scale || 1)) + q.seed;
    } else {
      s.x = W[0]; s.z = W[1];
      const v = u - 0.5 - dur, to = q.B ? q.yawB : q.yawW;
      s.yaw = head + angDiff(to, head) * sm(0, 0.5, v);
      if (q.B && v > 0.55) { s.sit = true; s.x = q.B[0]; s.y = q.B[1]; s.z = q.B[2]; s.yaw = q.yawB; }
      look = idle * 0.7 + (q.chatAfter || 0);
    }
    lA = rA = 0.02; lE = rE = 0.14;
  }
  A[0] = lA; A[1] = lE; A[2] = rA; A[3] = rE;
  s.look = look * (1 - 0.7 * s.mv);
}
const INST = ['iPos', 'iArm', 'iGait', 'iTop', 'iLegs', 'iSkin', 'iHair', 'iShoe'];
/** the meshes for everyone in the list, and set(t, camF) */
function* crowdMeshes(deck, people) {
  const U = {
    ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(deck.frame.a0, deck.frame.z0, deck.frame.floorR) },
    uStain: { value: ['#000000', '#2b3f8f', '#9e1f33', '#c9a62a'].map((c) => vec3col(c)) },
  };
  const mat = new ShaderMaterial({ uniforms: U, vertexShader: CROWD_VERT.replace('FOLK_GLSL', FK.glsl([5, 16, 45])), fragmentShader: crowdFrag(deck.rig), side: FrontSide });
  const caps = new Map(), sits = new Set();
  for (const q of people) { caps.set(q.cast, (caps.get(q.cast) || 0) + 1); if (q.kind === 'seat' || q.B) sits.add(q.cast); }
  const groups = new Map(), meshes = [];
  for (const [cast, cap] of caps) for (let lod = 0; lod < 3; lod++) for (const ps of ['stand', 'sit']) {
    if (ps === 'sit' && !sits.has(cast)) continue;
    const fresh = !PACKED.has(cast + lod + ps), pk = figPacked(cast, lod, ps), g = new InstancedBufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pk.pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(pk.nor, 3));
    g.setAttribute('aPart', new Float32BufferAttribute(pk.part, 3)); g.setAttribute('aRig', new Float32BufferAttribute(pk.rig, 4));
    const A = {};
    for (const nm of INST) { A[nm] = new InstancedBufferAttribute(new Float32Array(cap * 4), 4); g.setAttribute(nm, A[nm]); }
    g.instanceCount = 0;
    const mesh = new Mesh(g, mat); mesh.frustumCulled = false; mesh.visible = false;
    groups.set(cast + lod + ps, { g, A, n: 0, mesh }); meshes.push(mesh);
    if (fresh) yield '~wash: crowd built';
  }
  // what never changes about each person, packed once
  for (const q of people) {
    const sc = q.scale || 1;
    q.pack = [[...rgb(q.top), sc], [...rgb(q.legs), 0], [...rgb(q.skin), 0], [...rgb(q.hair), 0], [...rgb(q.shoe), q.stain || 0]];
    if (q.seed === undefined) q.seed = (q.x * 7.31 + q.z * 3.17) % 6.28;
  }
  const s = { arm: [0, 0, 0, 0] };
  return {
    meshes,
    set(t, cam) {
      for (const gr of groups.values()) gr.n = 0;
      for (const q of people) {
        pose(q, t, s);
        if (!s.on) continue;
        const d = Math.hypot(s.x - cam.x, s.z - cam.z, s.y + 1.2 - cam.y), lod = d < 6 ? 0 : d < 18 ? 1 : 2;
        const gr = groups.get(q.cast + lod + (s.sit ? 'sit' : 'stand')), i = gr.n++ * 4, A = gr.A;
        A.iPos.array.set([s.x, s.y, s.z, s.yaw], i); A.iArm.array.set(s.arm, i); A.iGait.array.set([s.G, s.mv, s.look, s.tip], i);
        A.iTop.array.set(q.pack[0], i); A.iLegs.array.set(q.pack[1], i); A.iSkin.array.set(q.pack[2], i); A.iHair.array.set(q.pack[3], i); A.iShoe.array.set(q.pack[4], i);
      }
      for (const gr of groups.values()) {
        gr.g.instanceCount = gr.n; gr.mesh.visible = gr.n > 0;
        if (gr.n) for (const nm of INST) gr.A[nm].needsUpdate = true;
      }
    },
  };
}
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };

// ---------------------------------------------------------------- steam
// Puffs that face the eye, rise from the grilles over the middle chase and over the wall ranks once the machines under
// them are hot, widen, thin and lean a little spinward (see the sums at the top). One draw call.
const STEAM_VERT = /* glsl */`
attribute vec3 aPos; attribute vec4 aKind; attribute float aOn;
${BEND_PARS}
uniform float uT;
varying vec3 vW; varying vec3 vQ; varying float vA;
void main() {
  float u = fract(uT / aKind.z + aKind.w), rise = aKind.y * aKind.z * u;
  vec3 p = aPos + vec3(0.12 * rise + 0.12 * sin(uT * 0.4 + aKind.w * 40.0) * u, rise, 0.15 * cos(uT * 0.33 + aKind.w * 31.0) * u);
  vec3 n = vec3(0.0, 1.0, 0.0);
  kBend(p, n);
  vW = p;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  mv.xy += position.xy * (aKind.x * (0.5 + 1.1 * u));
  vQ = vec3(position.xy * 2.0, aKind.w * 61.0 + uT * 0.05);
  float on = smoothstep(aOn, aOn + 6.0, uT);
  vA = 0.2 * on * smoothstep(0.0, 0.25, u) * smoothstep(1.0, 0.45, u) * smoothstep(0.6, 2.4, -mv.z);
  gl_Position = vA > 0.0005 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
}`;
const STEAM_FRAG = /* glsl */`
${CLIP_PARS}
uniform vec3 uTint;
varying vec3 vW; varying vec3 vQ; varying float vA;
${NOISE_GLSL}
void main() {
  ${CLIP_FRAG}
  float n = 0.62 * kNoise(vQ.xy * 1.3 + vQ.z) + 0.38 * kNoise(vQ.xy * 2.9 - vQ.z + 7.0);
  float a = max(1.0 - dot(vQ.xy, vQ.xy) * (0.55 + 0.9 * n), 0.0);
  gl_FragColor = vec4(uTint, clamp(vA * a * a * (0.5 + n), 0.0, 1.0));
}`;
function steamMesh(deck, puffs) {
  const n = puffs.length, g = new InstancedBufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const P = new Float32Array(n * 3), K = new Float32Array(n * 4), O = new Float32Array(n);
  puffs.forEach((q, i) => { P.set(q.p, i * 3); K.set([q.size, q.rise, q.loop, q.phase], i * 4); O[i] = q.on; });
  g.setAttribute('aPos', new InstancedBufferAttribute(P, 3));
  g.setAttribute('aKind', new InstancedBufferAttribute(K, 4));
  g.setAttribute('aOn', new InstancedBufferAttribute(O, 1));
  g.instanceCount = n;
  const U = { uClip: G.uClip, uT: { value: 0 }, uBend: { value: new Vector3(deck.frame.a0, deck.frame.z0, deck.frame.floorR) }, uTint: { value: vec3col('#ffffff', 1.25) } };
  const m = new Mesh(g, new ShaderMaterial({ uniforms: U, vertexShader: STEAM_VERT, fragmentShader: STEAM_FRAG, transparent: true, depthWrite: false, blending: NormalBlending }));
  m.frustumCulled = false; m.renderOrder = 11;
  return { mesh: m, U };
}

// ---------------------------------------------------------------- the dyers' drain
// A channel in the floor along the front of the dyers' rank, running in three colours that braid and muddy where they
// meet, spinward to a grating. Wet, so the lamps shine in it.
const DRAIN_VERT = /* glsl */`
attribute vec2 aUv;
${BEND_PARS}
varying vec3 vW; varying vec3 vF; varying vec2 vUv;
void main() {
  vec3 p = position, n = vec3(0.0, 1.0, 0.0);
  vF = p; vUv = aUv;
  kBend(p, n);
  vW = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const drainFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform float uT; uniform vec3 uDye[3];
varying vec3 vW; varying vec3 vF; varying vec2 vUv;
${rig.glsl}
${NOISE_GLSL}
void main() {
  ${CLIP_FRAG}
  float flow = vF.x * 3.0 - uT * 1.1;
  float a = kNoise(vec2(flow, vUv.y * 2.0)), b = kNoise(vec2(flow * 0.7 + 7.0, vUv.y * 3.0 + 3.0));
  float y = vUv.y + 0.3 * (a - 0.5);
  vec3 c = y < 0.36 ? uDye[0] : y < 0.66 ? uDye[1] : uDye[2];
  c = mix(c, vec3(0.16, 0.06, 0.1), smoothstep(0.55, 0.85, b) * 0.65);
  c *= 0.55 + 0.25 * smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
  vec3 L = kLight(vW, kUp(vW), vF, vec3(0.0, 1.0, 0.0));
  float glint = smoothstep(0.62, 0.8, kNoise(vec2(flow * 2.0, vUv.y * 6.0 + uT))) * 0.6;
  gl_FragColor = vec4(kAir(c * L * (0.8 + glint) + vec3(0.04) * glint, vW), 1.0);
}`;
function drainMesh(deck, x0, x1, z) {
  const pos = [], uv = [], w = 0.06, n = Math.ceil((x1 - x0) / 0.5);
  for (let i = 0; i < n; i++) {
    const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n;
    const P = [[a, z + w], [b, z + w], [b, z - w], [a, z + w], [b, z - w], [a, z - w]];
    for (const [x, zz] of P) { pos.push(x, 0.004, zz); uv.push(0, zz > z ? 1 : 0); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('aUv', new Float32BufferAttribute(uv, 2));
  const U = { ...deck.rig.uniforms, uClip: G.uClip, uBend: { value: new Vector3(deck.frame.a0, deck.frame.z0, deck.frame.floorR) }, uT: { value: 0 }, uDye: { value: DYES.map((c) => vec3col(c)) } };
  const mesh = fitBounds(new Mesh(g, new ShaderMaterial({ uniforms: U, vertexShader: DRAIN_VERT, fragmentShader: drainFrag(deck.rig), side: DoubleSide })), deck.frame);
  return { mesh, U, x0, x1 };
}

// ---------------------------------------------------------------- things of the wash house
function protos(deck) {
  deck.proto('machine', (g) => drawMachine(g));
  // a sheet over a bar, hung from a trolley on the line: its top at the origin, hanging 1.05 m, folded over once
  deck.proto('hungSheet', (g) => {
    g.tint(0).box(-0.03, -0.02, -0.03, 0.03, 0.12, 0.03, '#5a5b5c').box(-0.62, -0.03, -0.012, 0.62, -0.005, 0.012, '#8a8b8c');
    g.tint(1);
    // two layers over the bar, opening a little toward the hem, with soft folds hanging straight down
    const W = 0.6, NX = 8, NY = 4, HT = 1.05;
    const P = (s, i, j) => { const x = -W + (2 * W * i) / NX, v = j / NY, y = -0.03 - HT * v * (s < 0 ? 0.92 : 1); return [x, y, s * (0.012 + 0.05 * v) + 0.06 * (0.3 + v) * Math.sin(i * 1.9 + s)]; };
    for (const s of [-1, 1]) for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
      const k = (s < 0 ? 0.88 : 1) * (0.86 + 0.14 * Math.cos(i * 1.9 + s + 0.95));
      face(g, P(s, i, j), P(s, i + 1, j), P(s, i + 1, j + 1), P(s, i, j + 1), [k, k, k], [0, 0, s]);
    }
    g.tint(0);
  });
  // a basket of washing, and the washing in it
  deck.proto('basket', (g) => {
    g.tint(0).cyl(0, 0, 0, 0.23, 0.28, 0.32, 10, '#c8b48a', { smooth: false, cap: false });
    g.cyl(0, 0.3, 0, 0.285, 0.285, 0.03, 10, '#a8916a', { smooth: false, cap: false });
    g.tint(1).blob(0, 0.3, 0, [0.26, 0.12, 0.26], 1, '#ffffff', { lump: 0.35, seed: 4, shadeBottom: 0.7 }).tint(0);
  });
  // a pile of folded washing
  deck.proto('pile', (g) => {
    g.tint(1);
    for (let i = 0; i < 5; i++) { const sh = 1 - 0.05 * (i % 2); g.box(-0.2 + 0.01 * (i % 3), i * 0.045, -0.15, 0.2 - 0.01 * (i % 2), i * 0.045 + 0.043, 0.15, [sh, sh * 0.97, sh * 0.97]); }
    g.tint(0);
  });
  // the broth urn on its trolley, with cups
  deck.proto('urn', (g) => {
    g.tint(0.2).box(-0.4, 0.7, -0.28, 0.4, 0.75, 0.28, '#7a5c40');
    for (const x of [-0.36, 0.36]) for (const z of [-0.24, 0.24]) g.box(x - 0.02, 0, z - 0.02, x + 0.02, 0.7, z + 0.02, '#4a4b4c', { skip: 'tb' });
    g.tint(0).cyl(-0.1, 0.75, 0, 0.17, 0.17, 0.42, 12, '#b9bcbc', { top: '#9fa2a2' }).cyl(-0.1, 1.17, 0, 0.05, 0.03, 0.06, 8, '#5f6262');
    g.box(-0.14, 0.82, -0.2, -0.06, 0.86, -0.16, '#3a3b3c');
    for (let i = 0; i < 6; i++) g.cyl(0.14 + (i % 3) * 0.09, 0.75, -0.12 + Math.floor(i / 3) * 0.12, 0.03, 0.035, 0.08, 6, i % 2 ? '#e8e0d0' : '#d9cdb8', { smooth: false });
  });
  // a folding table, as cards are played on
  deck.proto('cardTable', (g) => {
    g.tint(0.3).box(-0.45, 0.7, -0.45, 0.45, 0.73, 0.45, '#2f5a46', { top: '#2a6a4c' });
    for (const s of [-1, 1]) g.tube([[-0.4, 0.7, s * 0.38], [0.4, 0.02, -s * 0.38]], 0.012, 4, '#4a4b4c').tube([[0.4, 0.7, s * 0.38], [-0.4, 0.02, -s * 0.38]], 0.012, 4, '#4a4b4c');
    g.tint(0);
    // the cards: a pile, a hand face down at each place, a few in the middle, the gin and its glasses
    g.box(-0.05, 0.73, -0.03, 0.05, 0.75, 0.04, '#efe9dc');
    for (const [x, z, a] of [[0, -0.3, 0.1], [0.3, 0, 1.4], [0, 0.31, -0.2], [-0.3, 0, 1.8]]) { g.at(x, 0.731, z, a); g.box(-0.04, 0, -0.06, 0.04, 0.006, 0.06, '#b8323f'); g.pop(); }
    for (const [x, z, a] of [[0.12, 0.08, 0.5], [0.08, -0.12, 2.2], [-0.13, 0.05, 1.1]]) { g.at(x, 0.732, z, a); g.box(-0.04, 0, -0.06, 0.04, 0.004, 0.06, '#f4efe4'); g.box(-0.012, 0.004, -0.03, 0.012, 0.005, 0.0, '#b8323f'); g.pop(); }
    g.cyl(0.3, 0.73, 0.3, 0.045, 0.04, 0.22, 8, '#c9d8d0', { top: '#3a3b3c' });
    for (const [x, z] of [[0.22, 0.36], [-0.34, 0.3], [0.34, -0.3]]) g.cyl(x, 0.73, z, 0.025, 0.03, 0.07, 6, '#dfe8e4', { smooth: false });
  });
  // the slate a sleeper leaves on a stool, and a plain stool
  deck.proto('slateStand', (g) => { g.tint(0.2).box(-0.24, 0, -0.02, -0.21, 0.98, 0.02, '#7a5c40').box(0.21, 0, -0.02, 0.24, 0.98, 0.02, '#7a5c40').box(-0.22, 0.52, -0.015, 0.22, 0.55, 0.03, '#7a5c40').tint(0); g.tube([[0, 0.96, 0.02], [0, 0, 0.34]], 0.012, 4, '#7a5c40'); });
  // a blanket over a sleeper (lies along +x from the origin)
  deck.proto('blanket', (g) => {
    g.tint(1);
    const N = 6, h = (i) => (i <= 1 ? 0.34 - 0.04 * i : 0.22 + 0.04 * Math.sin(i * 1.7));
    for (let i = 0; i < N; i++) {
      const x0 = i * 0.24, x1 = x0 + 0.24, h0 = h(i), h1 = h(i + 1);
      face(g, [x0, h0, -0.2], [x1, h1, -0.2], [x1, h1, 0.2], [x0, h0, 0.2], [1, 1, 1], [0, 1, 0]);
      for (const s of [-1, 1]) face(g, [x0, h0, s * 0.2], [x1, h1, s * 0.2], [x1, -0.05, s * 0.3], [x0, -0.05, s * 0.3], [0.86, 0.86, 0.86], [0, 0.3, s]);
    }
    g.tint(0);
  });
  // a towel and a shirt pegged on a line (the line along local x, at the origin)
  deck.proto('hangTowel', (g) => {
    g.tint(0).box(-0.2, -0.03, -0.012, -0.18, 0.02, 0.012, '#c9b48a').box(0.18, -0.03, -0.012, 0.2, 0.02, 0.012, '#c9b48a').tint(1);
    const P = (i, j) => [-0.24 + 0.12 * i, -0.01 - 0.17 * j, 0.025 * Math.sin(i * 2.1 + j)];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (const s of [-1, 1]) face(g, P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1), [0.95 - 0.06 * (i % 2), 0.95, 0.95], [0, 0, s]);
    g.tint(0);
  });
  deck.proto('hangShirt', (g) => {
    g.tint(0).box(-0.17, -0.03, -0.012, -0.15, 0.02, 0.012, '#c9b48a').box(0.15, -0.03, -0.012, 0.17, 0.02, 0.012, '#c9b48a').tint(1);
    const body = [[-0.2, -0.01], [0.2, -0.01], [0.21, -0.66], [-0.21, -0.66]], arms = [[[-0.2, -0.01], [-0.42, -0.25], [-0.34, -0.31], [-0.2, -0.17]], [[0.2, -0.01], [0.2, -0.17], [0.34, -0.31], [0.42, -0.25]]];
    for (const s of [-1, 1]) for (const q of [body, ...arms]) face(g, [q[0][0], q[0][1], s * 0.008], [q[1][0], q[1][1], s * 0.008], [q[2][0], q[2][1], s * 0.008], [q[3][0], q[3][1], s * 0.008], [0.96, 0.96, 0.96], [0, 0, s]);
    g.tint(0);
  });
  // a low oval basket with folded washing in it, as a child is put to sleep in
  deck.proto('cradle', (g) => {
    g.at(0, 0, 0, 0, [1.45, 1, 0.95]);
    g.tint(0).cyl(0, 0, 0, 0.27, 0.3, 0.22, 12, '#c8b48a', { smooth: false, cap: false }).cyl(0, 0.2, 0, 0.305, 0.305, 0.03, 12, '#a8916a', { smooth: false, cap: false });
    g.tint(1).cyl(0, 0.02, 0, 0.27, 0.28, 0.19, 12, '#ffffff', { smooth: false });
    g.pop().tint(0);
  });
  // a laundry basket upside down with a chess board on it, and the game half played
  deck.proto('chessBasket', (g) => {
    g.tint(0.2).cyl(0, 0, 0, 0.3, 0.25, 0.36, 10, '#c8b48a', { smooth: false, top: '#b8a47a' }).tint(0);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) g.box(-0.2 + i * 0.05, 0.36, -0.2 + j * 0.05, -0.15 + i * 0.05, 0.372, -0.15 + j * 0.05, (i + j) % 2 ? '#e8dcc0' : '#5a3f34');
    for (let i = 0; i < 18; i++) { const x = -0.175 + 0.05 * ((i * 5) % 8), z = -0.175 + 0.05 * ((i * 3 + (i > 8 ? 5 : 0)) % 8); g.cyl(x, 0.372, z, 0.014, 0.011, 0.03 + 0.02 * (i % 3 === 0), 6, i > 8 ? '#1d1b1a' : '#f2ece0', { smooth: false }); }
  });
  // an ironing board (along local x), with the iron standing on its end
  deck.proto('ironBoard', (g) => {
    g.tint(0.3).box(-0.6, 0.86, -0.17, 0.48, 0.89, 0.17, '#d9d0c0').box(0.48, 0.86, -0.1, 0.66, 0.89, 0.1, '#d9d0c0').tint(0);
    for (const s of [-1, 1]) g.tube([[-0.35 * s, 0.86, 0], [0.35 * s, 0, 0.12], [0.35 * s, 0, -0.12]], 0.012, 4, '#6a6b6c');
    g.box(0.4, 0.89, -0.05, 0.6, 0.94, 0.05, '#b9bcbc').box(0.45, 0.94, -0.015, 0.55, 0.99, 0.015, '#3a3b3c');
    g.tint(1).box(-0.45, 0.89, -0.15, 0.25, 0.9, 0.15, '#ffffff').tint(0);
  });
}

// ---------------------------------------------------------------- who is here, and how they came down at one in the morning
const BTN = [GX[0] + 8.5 * PITCH - 0.28, 1.26, RANKS[1].z + 0.085];      // the thumb's button: machine 9 of the -z middle rank
const BAY1 = GLEN + 2.5, BAY2 = GX[1] + GLEN + 2.5;                    // the middles of the two bays: 27, 56.5
// benches down the middle of each aisle: three runs of three in each block
function benchRuns() {
  const out = [];
  for (let ai = 0; ai < 2; ai++) for (let g = 0; g < 3; g++) for (let j = 0; j < 3; j++) for (let b = 0; b < 3; b++) out.push({ x: GX[g] + 1.8 + j * 8.1 + b * 2.4, z: AISLE[ai], ai });
  return out;
}
// what people wear to the wash house at one: dressing gowns and slippers, coats over pyjamas, scarves over their hair,
// the night crews still in overalls, a baker in whites going on shift after this, the dyers stained to the elbow
const GOWNS = ['#7a2f3a', '#2c3550', '#5a3a4a', '#d98ca0', '#2f5a46', '#b08a5a', '#8a5a7a', '#a8283a', '#6a7f9a'];
const PJS = ['#9fb4cc', '#c9b6c9', '#a7c4a0', '#e6d6b8', '#b8c8d8', '#d9b0b8', '#c8c0e0'];
const SLIPPERS = ['#8a5a4a', '#d9a0b0', '#6a6f7a', '#c8b48a', '#5a4a6a', '#a8283a'];
const COATS = ['#3a3f48', '#5c5549', '#7b6c58', '#2f3b45', '#6a4a3a', '#4a5a4a', '#7a6a5a'];
const SCARVES = ['#b8323f', '#3f8a7a', '#d9a62b', '#5b4b9a', '#c94f84', '#2f6aa5', '#e07a3a'];
const OVERALLS = ['#2f3b45', '#c9702c', '#3a5a7a', '#5a6a3a'];
const DYERS_TOP = ['#3a3530', '#2f3b45', '#5c5549', '#4a3f5a'];
/** a person's cast and clothes. o.as: 'gown', 'coat', 'pyjamas', 'day', 'crew', 'baker', 'dyer', 'child'; o.stain */
function dress(rng, o = {}) {
  const pick = (a) => a[Math.floor(rng() * a.length)];
  const q = { skin: pick(SKIN), hair: pick(FOLK_HAIR), shoe: '#2b2725', scale: 0.93 + 0.13 * rng(), stain: 0 };
  const u = rng(), as = o.as || (u < 0.25 ? 'gown' : u < 0.43 ? 'coat' : u < 0.55 ? 'pyjamas' : 'day');
  if (as === 'gown') Object.assign(q, { cast: pick(['a3', 'b3', 'b3']), top: pick(GOWNS), legs: pick(PJS), shoe: pick(SLIPPERS) });
  else if (as === 'coat') Object.assign(q, { cast: pick(['a3', 'b3']), top: pick(COATS), legs: pick(PJS), shoe: rng() < 0.6 ? pick(SLIPPERS) : '#2b2725' });
  else if (as === 'pyjamas') { const c = pick(PJS); Object.assign(q, { cast: pick(['a1', 'b1', 'a2', 'b2']), top: c, legs: c, shoe: pick(SLIPPERS) }); }
  else if (as === 'crew') { const c = o.color || pick(OVERALLS); Object.assign(q, { cast: pick(['a1', 'a2', 'b2']), top: c, legs: c, shoe: '#2b2725' }); }
  else if (as === 'baker') Object.assign(q, { cast: pick(['a2', 'b2']), top: '#f3f0e8', legs: '#e6e1d4', hair: '#f6f4ee', shoe: '#cfcac0' });
  else if (as === 'dyer') Object.assign(q, { cast: pick(['a2', 'b2']), top: pick(DYERS_TOP), legs: pick(FOLK_LEGS), shoe: '#2b2725', stain: o.stain || 1 + Math.floor(rng() * 3) });
  else if (as === 'child') Object.assign(q, { cast: pick(['c1', 'c2']), top: pick(PJS), legs: pick(PJS), shoe: pick(SLIPPERS), scale: 0.95 + 0.1 * rng() });
  else Object.assign(q, { cast: pick(['a1', 'a2', 'b1', 'b2', 'a3']), top: pick(CLOTH), legs: pick(FOLK_LEGS) });
  if (q.cast[0] === 'b' && as !== 'baker' && rng() < 0.25) q.hair = pick(SCARVES);
  if (o.top) q.top = o.top;
  return q;
}
const DYER_K = 13;        // machines 14 to 25 of the -z wall's first block are the dyers' rank
/**
 * Everyone, and each machine's load, start and what is in it. near(x, y, z): how close the flight comes to a point.
 * Returns { people, seats, spots } (spots: the places of the people things are put beside).
 */
function cast(rng, near, ms) {
  const people = [], seats = [], spots = {};
  for (const b of benchRuns()) for (const side of [-1, 1]) for (const dx of [-0.9, -0.3, 0.3, 0.9]) {
    const p = [b.x + dx, 0.45, b.z + side * 0.1];
    seats.push({ p, ai: b.ai, side, yaw: side > 0 ? 0 : Math.PI, taken: near(p[0], 1.2, p[2]) < 0.8 });
  }
  const claim = (x0, x1, ai) => { for (const s of seats) if (s.ai === ai && s.p[0] > x0 && s.p[0] < x1) s.taken = true; };
  const seatNear = (x, ai, side, within = 4) => {
    let best = null, bd = within;
    for (const s of seats) if (!s.taken && s.ai === ai && s.side === side) { const d = Math.abs(s.p[0] - x); if (d < bd) { bd = d; best = s; } }
    if (best) best.taken = true;
    return best;
  };
  const add = (q) => { people.push(q); return q; };
  const seated = (p, yaw, o = {}) => add({ ...dress(rng, o), kind: 'seat', x: p[0], z: p[2], yaw, B: p.slice(), yawB: yaw, look: o.look || 0, tip: o.tip || 0, calm: o.calm });
  const sitAt = (x, ai, side, o = {}) => { const s = seatNear(x, ai, side, o.within || 2); if (s) seated(s.p, s.yaw + (o.turn || 0), o); return s; };
  const still = (x, z, yaw, arms, o = {}) => add({ ...dress(rng, o), kind: 'still', x, z, yaw, arms, look: o.look || 0, tip: o.tip || 0, calm: o.calm, scale: o.scale || 0.97 });

  // ---- the forty minutes after, along aisle B and in bay two: places on the benches are kept for them first
  claim(62.2, 64.2, 1);                                                  // the sleeper's bench
  const RX = 60.8;                                                       // someone reading aloud to three others
  spots.reader = seated([RX, 0.45, AISLE[1] - 0.1], Math.PI, { as: 'gown', look: 0.1, calm: true });
  seated([RX - 0.62, 0.45, AISLE[1] - 0.1], Math.PI, { look: -0.75, calm: true }); seated([RX + 0.62, 0.45, AISLE[1] - 0.1], Math.PI, { as: 'coat', look: 0.7, calm: true });
  still(RX + 0.1, AISLE[1] + 0.75, Math.PI, [0.25, 0.9, 0.25, 0.9], { as: 'pyjamas', look: 0.15, calm: true });
  claim(RX - 1.2, RX + 1.2, 1);
  // two asleep back to back on a bench
  seated([65.5, 0.45, AISLE[1] - 0.1], Math.PI, { as: 'coat', look: 0.25, tip: 0.55, calm: true }); seated([65.7, 0.45, AISLE[1] + 0.1], 0, { as: 'gown', look: -0.3, tip: 0.5, calm: true });
  claim(64.9, 66.3, 1);
  // a couple disputing a sock (one holds it up; the other has the other one)
  spots.sock1 = still(67.15, 5.15, Math.PI / 2, [0.1, 0.2, 1.65, 0.35], { as: 'gown', look: 0.1 });
  spots.sock2 = still(68.0, 5.15, -Math.PI / 2, [0.9, 1.1, 0.25, 0.5], { as: 'pyjamas', look: -0.05 });
  // the man ironing at the public board, by the tea hatch
  spots.iron = still(54.75, -5.75, 0, [0.6, 0.85, 0.95, 0.75], { as: 'day', top: '#e7e1d3', look: 0.1, calm: true });
  // the queue at the tea hatch, and the one serving behind it
  for (let i = 0; i < 5; i++) still(56.5 + (rng() - 0.5) * 0.3, -ZW + 0.85 + i * 0.66, Math.PI + (rng() - 0.5) * 0.5, i === 0 ? [0.7, 0.9, 0.3, 0.3] : [0.05, 0.2, 0.05, 0.2], { as: i === 2 ? 'baker' : i === 4 ? 'child' : undefined, look: (rng() - 0.5) * 0.8 });
  still(56.8, -ZW - 0.85, 0, [0.5, 0.9, 0.35, 0.6], { as: 'day', top: '#e9e2d2', look: -0.2 });
  // chess on an upturned basket
  spots.chess = [54.75, -2.35];
  seated([54.2, 0.42, -2.35], Math.PI / 2, { as: 'coat', tip: 0.35, calm: true }); seated([55.3, 0.42, -2.35], -Math.PI / 2, { as: 'gown', tip: 0.3, look: 0.1, calm: true });
  // two folding a sheet between them, corner to corner
  spots.fold1 = still(57.75, -3.05, Math.PI / 2, [1.05, 0.45, 1.05, 0.45], { as: 'gown', calm: true });
  spots.fold2 = still(59.2, -3.05, -Math.PI / 2, [1.05, 0.45, 1.05, 0.45], { as: 'pyjamas', calm: true });
  // the card game, which starts again at one
  const CT = [BAY2, 0, -0.05];
  spots.cards = CT;
  [[0, -0.62, 0], [0.62, 0, -Math.PI / 2], [0, 0.62, Math.PI], [-0.62, 0, Math.PI / 2]].forEach(([dx, dz, yaw], i) => seated([CT[0] + dx * 0.95, 0.48, CT[2] + dz * 0.95], yaw, { as: ['crew', 'coat', 'gown', 'day'][i], tip: 0.2, calm: true }));
  still(CT[0] + 0.95, CT[2] + 0.8, -2.3, [0.25, 0.9, 0.2, 0.8], { as: 'pyjamas', tip: 0.25 });
  still(CT[0] - 1.0, CT[2] - 0.75, 0.9, [0.1, 0.3, 0.1, 0.3], { as: 'coat', tip: 0.2 });
  // in bay one, hanging things on the lines with a long pole; at the door end, somebody yawning over a flask
  spots.pole = still(25.15, 4.0, Math.PI / 2, [2.55, 0.35, 2.75, 0.2], { as: 'day', look: 0, tip: -0.2 });
  spots.flask = still(1.3, -4.75, -0.67, [0.75, 1.35, 2.0, 2.5], { as: 'gown', tip: -0.22, calm: true });
  // the far end: folding at the long tables, waiting on the bench, a hand on No. 301
  for (const [x, z, yaw] of [[87.0, -4.9, 0], [89.9, -3.5, Math.PI], [86.6, -2.2, 0.2], [89.4, -0.8, Math.PI + 0.3], [91.4, -2.9, -Math.PI / 2], [88.2, -0.8, Math.PI - 0.2]]) still(x, z, yaw, [0.85, 0.95, 0.85, 0.95], { tip: 0.3 });
  for (const [x, turn] of [[85.6, 0.2], [86.4, -0.1], [88.6, 0.4], [91.4, 0], [92.1, -0.3]]) seated([x, 0.45, ZW - 1.0], Math.PI + turn, {});
  spots.far = still(0, 0, Math.PI, [0.05, 0.2, 1.0, 0.25], { as: 'coat' });       // placed by the machine once it is known
  spots.farChild = still(0, 0, -2.2, [0.05, 0.2, 0.05, 0.2], { as: 'child' });
  // those who were never standing: someone who cannot sleep, a couple, a knitter, students with books
  for (const [x, ai, side] of [[16.8, 0, -1], [17.4, 0, -1], [18.0, 0, 1], [4.2, 0, 1], [35.6, 1, 1], [36.2, 1, 1], [44.0, 1, -1], [70.2, 1, -1], [77.0, 1, 1], [40.4, 0, 1], [66.0, 0, -1], [7.2, 0, 1]]) sitAt(x, ai, side, { within: 3 });

  // ---- the machines and the people at them
  const id = (r, g, k) => r * 75 + g * 25 + k + 1, special = new Map();
  special.set(id(1, 0, 8), 'thumb'); special.set(id(1, 0, 7), 'none');
  special.set(id(1, 0, 3), 'white'); special.set(id(1, 0, 2), 'watchL'); special.set(id(1, 0, 4), 'watchR'); special.set(id(1, 0, 5), 'punch');
  for (const k of [10, 11, 12]) special.set(id(1, 0, k), 'family');
  for (const k of [14, 15, 16]) special.set(id(1, 0, k), 'crew');
  special.set(id(1, 0, 20), 'sock'); special.set(id(0, 0, 3), 'broken'); special.set(id(2, 1, 6), 'broken');
  special.set(id(0, 0, 4), 'late'); special.set(id(0, 0, 5), 'talk');
  let bakers = 0;
  for (const m of ms) {
    const sp = special.get(m.id), R = RANKS[m.r], ai = R.z < 0 ? 0 : 1, side = Math.sign(R.z - AISLE[ai]);
    const dyer = m.r === 0 && m.g === 0 && m.k >= DYER_K;
    m.kind = dyer ? 1 + ((m.k + Math.floor(rng() * 2)) % 3) : sp === 'white' ? 4 : 0;
    m.load = sp === 'sock' ? 0.0 : sp === 'family' ? 1 : 0.3 + 0.7 * rng();
    m.start = sp === 'broken' ? 1e5 : startAt(m.x, rng());
    m.seed = rng() * 100;
    if (sp === 'broken' || sp === 'thumb' || sp === 'none' || (sp === 'family' && m.k !== 11)) continue;
    if (!sp && !dyer && rng() < 0.08) continue;                        // set going by someone sitting elsewhere
    const S = [m.x + (rng() - 0.5) * 0.2, R.z + R.face * (0.42 + 0.08 * rng())];
    const as = dyer ? 'dyer' : sp === 'crew' ? 'crew' : sp === 'family' ? 'coat' : sp === 'white' ? 'day' : (m.r >= 2 && bakers < 2 && rng() < 0.03 && ++bakers) ? 'baker' : undefined;
    const q = add({
      ...dress(rng, { as, stain: dyer ? m.kind : 0, color: sp === 'crew' ? '#c9702c' : undefined, top: sp === 'white' ? '#f4f2ec' : undefined }),
      kind: 'owner', x: S[0], z: S[1], yaw: (R.face > 0 ? Math.PI : 0) + (rng() - 0.5) * 0.3,
      tR: T1 - 5 + 2.6 * rng() - (rng() < 0.15 ? 4 : 0), tP: T1 + 0.03 + 0.22 * rng(), reach: [1.22 + 0.16 * rng(), 0.28 + 0.2 * rng()],
      act: 'stay', speed: 0.9 + 0.35 * rng(), seed: rng() * 6.28,
    });
    if (sp === 'punch') q.act = 'punch';
    else if (sp === 'late') { q.act = 'late'; q.tP = T1 + 1.7; q.chat = -0.95; m.start = q.tP + 0.35; }
    else if (sp === 'talk') { q.watch = 0.95; q.tR = T1 - 1.2; }
    else if (sp === 'white') { q.hold = [0.8, 0.45]; spots.white = q; }
    else if (sp === 'watchL') q.watch = 0.85;
    else if (sp === 'watchR') q.watch = -0.85;
    else if (sp === 'crew') { q.act = 'turn'; q.turnBy = (m.k - 15) * 1.3 + 0.3; }
    else if (sp === 'family') spots.family = q;
    else if (sp !== 'sock') { const u = rng(); q.act = u < 0.4 ? 'stay' : u < 0.62 ? 'turn' : u < 0.7 ? 'stretch' : 'stay'; q.turnBy = (rng() < 0.5 ? -1 : 1) * (2.0 + rng()); }
    // and then: most of the -z wall's first block go and sit down (the flight comes along their doors); elsewhere some
    const leave = m.r === 0 && m.g === 0;
    if (leave || (sp !== 'white' && sp !== 'sock' && !sp && rng() < 0.42) || sp === 'late' || sp === 'talk') {
      const seat = rng() < (leave ? 0.75 : 0.85) ? seatNear(m.x, ai, side, leave ? 3.5 : 4) : null;
      q.tGo = Math.max(q.tP + 0.7 + (leave ? 1.2 : 14 * Math.pow(rng(), 1.4)) * rng(), sp === 'late' ? q.tP + 1.4 : 0);
      if (seat) { q.B = seat.p; q.yawB = seat.yaw + (rng() - 0.5) * 0.4; q.W = [seat.p[0], seat.p[2] + seat.side * 0.36]; }
      else { q.W = [S[0] + (rng() - 0.5) * 0.8, R.z + R.face * (leave ? 2.2 + 0.2 * rng() : 1.3 + 0.4 * rng())]; q.yawW = q.yaw + Math.PI + (rng() - 0.5) * 1.6; }
    }
  }
  if (spots.family) spots.famChild = still(spots.family.x + 1.1, spots.family.z - 0.85, -Math.PI / 2 - 0.4, [0.95, 1.1, 0.9, 1.0], { as: 'child', tip: 0.45, calm: true });
  return { people, seats, spots };
}

// ---------------------------------------------------------------- the flight
// (flat: x spinward along the room, y up, z across it; aisle A is at z = -3.8, aisle B at +3.8)
const KEYS = [
  { t: 0, p: [6.55, 1.74, -4.95], look: [8.25, 1.98, -0.4], fov: 21 },
  { t: 5, p: [6.7, 1.76, -4.62], look: [8.3, 1.98, -0.4], fov: 23 },
  { t: 10, p: [5.4, 1.8, -4.3], look: [9.6, 1.75, -0.8], fov: 34 },
  { t: 14, p: [2.4, 1.78, -3.1], look: [15, 1.35, -1.7], fov: 48 },
  { t: 17.2, p: [-0.3, 1.72, -2.5], look: [22, 1.12, -1.6], fov: 54 },
  { t: 20, p: [-0.55, 1.7, -2.45], look: [24, 1.08, -1.75], fov: 55 },
  { t: 23, p: [-0.1, 1.6, -2.75], look: [22, 1.0, -2.8], fov: 56 },
  { t: 26, p: [3.4, 1.12, -4.75], look: [9.5, 0.82, -6.3] },
  { t: 29.5, p: [11.2, 0.97, -5.5], look: [15.2, 0.8, -6.5] },
  { t: 33, p: [19.8, 0.97, -5.5], look: [23.8, 0.85, -6.3] },
  { t: 35.5, p: [25.2, 1.2, -4.5], look: [27.6, 1.5, -1.8] },
  { t: 38, p: [27.0, 1.9, -1.1], look: [28.1, 2.3, 3.6] },
  { t: 40.5, p: [27.35, 2.4, 2.5], look: [33, 2.1, 3.3] },
  { t: 44, p: [41, 2.5, 3.3], look: [52, 1.8, 2.8] },
  { t: 47.5, p: [51.6, 2.2, 2.9], look: [56.5, 1.0, 1.0] },
  { t: 50.5, p: [55.0, 1.66, 2.3], look: [56.8, 0.9, -0.6] },
  { t: 53.5, p: [58.8, 1.62, 2.5], look: [63.2, 0.85, 3.5] },
  { t: 56.5, p: [63.6, 1.7, 2.6], look: [70, 1.3, 3.1] },
  { t: 59.5, p: [72, 1.95, 2.75], look: [88, 1.2, 2.75] },
  { t: 62.3, p: [80.8, 1.45, 2.75], look: [90, 1.15, 2.75] },
  { t: 65.4, p: [86.1, 1.16, 2.75] },
];

export const madderWash = {
  id: 'madder-wash',
  title: 'The price drops at one', drum: 'Madder', row: 'Pigment Row', kind: 'a counted drum, newly open', light: 33.1,
  line: 'At one in the morning the kays are cheapest, so three hundred people stand in the wash house with a thumb on the button, watching the board. Then every drum in the room starts at once. The whites here come out pink.',
  tone: '#e9a3b0', source: 'economy.md (kWh cheapest in the lamp-night); ashgrove.md (laundry at 01:00); daily-life.md (a load); three-nights 15-canon.js (Madder)',
  sound: { root: 45, scale: 'mixo', pad: 0.3, air: 0.2, hum: 0.55, water: 0.45, crowd: 0.35, bells: 0.04, bright: 0.45 },
  *build(ctx) {
    const frame = makeFrame(141 * DEG, 2210, deckRadius(22));
    const path = makePath(KEYS, { frame, entryRadius: 0.25, exitRadius: 0.2, entryDir: [1.7, 0.24, 4.55], exitDir: [1, 0, 0] });
    const ex = path.exit.flat;                                   // the middle of the crosswise machine's glass
    const pts = path.points(0.25);
    const near = (x, y, z) => { let b = 1e9; for (const p of pts) { const d = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2; if (d < b) b = d; } return Math.sqrt(b); };
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'madder-wash', clock: 'flight', detail: 40,
      palette: { ...PALETTES.bright, lamp: LAMP },
      light: { level: 1, lamp: LAMP, ambUp: '#bdb19c', ambDown: '#867c6e', ambPower: 0.27, haze: '#7d7366', hazeDensity: 0.002 },
      floor: { slab: [0.3, 0.3], wear: 0.6, shine: 0.5, rough: 0.05, lampGlow: 1.2 },
    });
    yield 'wash: path';
    const rng = makeRng('madder-wash');
    protos(deck);
    const ms = machines();
    const who = cast(rng, near, ms), S = who.spots;
    yield '~wash: who';

    // ---- the machines, in old enamel, drawn here rather than by the deck so that each can shudder as it starts
    const ENAMEL = ['#f1eadb', '#ece4d2', '#efe9de', '#e6e1d4', '#d7e6dc', '#e9d6d2', '#e2e4dc', '#efe2c4', '#d5dfe4'];
    const mItems = ms.map((m) => ({ p: [m.x, 0, RANKS[m.r].z], yaw: RANKS[m.r].face > 0 ? Math.PI : 0, color: rng() < 0.75 ? ENAMEL[Math.floor(rng() * 3)] : ENAMEL[3 + Math.floor(rng() * 6)] }));
    let mGeo;
    { const g = new Geo(); drawMachine(g); mGeo = g.build(); }
    const mMesh = instances(mGeo, deck.prop, mItems)[0];
    mMesh.frustumCulled = false;
    const SH = ex.y - DOOR_Y, X3 = ex.x + 0.02, Z3 = ex.z;
    {
      const g = deck.bucket(X3, Z3, 'end').g;
      g.at(X3, SH, Z3, Math.PI / 2); drawMachine(g, { cab: '#d9cfae', feet: true }); g.pop();
      // its stand, and the bolts through its feet
      g.box(X3 - 0.02, 0, Z3 - 0.5, X3 + 0.86, SH - 0.03, Z3 + 0.5, '#4f5a56', { skip: 'b' });
      for (const dz of [-0.4, 0.4]) for (const dx of [0.08, 0.76]) g.cyl(X3 + dx, SH - 0.03, Z3 + dz, 0.022, 0.022, 0.05, 6, '#c9cdd0', { smooth: false });
      g.box(X3 - 0.04, 0, Z3 - 0.55, X3 + 0.9, 0.06, Z3 + 0.55, '#3c4442', { skip: 'b' });
    }
    yield 'wash: machines';

    // ---- the glass of every door, and the little lights
    const doors = ms.map((m) => { const R = RANKS[m.r]; return { p: [m.x, DOOR_Y, R.z + R.face * 0.02], n: [0, R.face], start: m.start, load: m.load, seed: m.seed, sense: R.face, kind: m.kind }; });
    const port = portMesh(deck, doors);
    const port3 = portMesh(deck, [{ p: [X3 - 0.02, ex.y, Z3], n: [-1, 0], start: T1 + 0.2, load: 0.7, seed: 41.3, sense: 1 }], { fade: true, seg: 32 });
    const lights = [];
    for (const m of ms) {
      const R = RANKS[m.r], f = R.face, lx = m.x + (f > 0 ? 0.16 : -0.16), lz = R.z + f * -0.06;
      lights.push({ p: [lx, 1.27, lz], start: m.start, kind: 0, size: 0.035 });
      lights.push({ p: [m.x, DOOR_Y + 0.05, R.z + f * 0.3], start: m.start, kind: 1, size: 1.1 });
    }
    const sprites = spriteMesh(deck, lights);
    yield 'wash: doors';

    // ---- the room: tile, paint, beams, pipes, lamps, the corridor and the tea hatch; the boards; the dyers' drain
    const tg = new Geo({ maxSeg: 4 });
    yield* room(deck, tg);
    const tileMat = tileMaterial(deck);
    const board = yield* boardMesh(deck);
    const drain = drainMesh(deck, mx(0, DYER_K) - 0.5, mx(0, NPG - 1) + 0.75, RANKS[0].z + 0.2);
    {
      const g = deck.bucket(18, -6, 'drain').g, z = RANKS[0].z + 0.2;
      for (const s of [-1, 1]) g.box(drain.x0 - 0.02, 0, z + s * 0.075 - 0.012, drain.x1 + 0.02, 0.012, z + s * 0.075 + 0.012, '#5a5f5c');
      g.box(drain.x1 - 0.02, 0, z - 0.14, drain.x1 + 0.28, 0.01, z + 0.14, '#3a3d3c');
      for (let i = 0; i < 6; i++) g.box(drain.x1 + i * 0.05, 0.01, z - 0.12, drain.x1 + i * 0.05 + 0.02, 0.014, z + 0.12, '#6a6f6c');
    }

    // ---- benches down the aisles; baskets of every colour, and carts, by the machines
    const BASKETS = [...PINKS, ...DYES, '#3f8a7a', '#e2c14a', '#5b4b9a', '#f4f2ec', '#6f9a3e', '#2f6aa5', '#d98c2b', '#efe9dc'];
    const bcol = () => BASKETS[Math.floor(rng() * BASKETS.length)];
    for (const b of benchRuns()) deck.put('benchLong', { p: [b.x, 0, b.z], yaw: 0, color: '#b89f7c' });
    for (let i = 0; i < 52; i++) {
      const m = ms[Math.floor(rng() * ms.length)], R = RANKS[m.r], p = [m.x + (rng() - 0.5) * 0.5, 0, R.z + R.face * (0.95 + 0.3 * rng())];
      if (near(p[0], 0.6, p[2]) < 1.3 || (p[0] < 4.5 && p[2] > -3.4 && p[2] < -1.2)) continue;
      if (rng() < 0.7) deck.put('basket', { p, yaw: rng() * 6.28, scale: 0.85 + 0.3 * rng(), color: bcol() });
      else { deck.put('cart', { p, yaw: Math.PI / 2 + (rng() - 0.5) * 0.6, color: ['#5f7f9a', '#8a6f9a', '#6f8f74'][Math.floor(rng() * 3)] }); deck.put('basket', { p: [p[0], 0.42, p[2]], yaw: rng() * 6, scale: 0.85, color: bcol() }); }
    }
    // the family's cart, heaped, and the child sorting socks beside it
    const FC = [11.0, 0, RANKS[1].z - 1.15];
    deck.put('cart', { p: FC, yaw: Math.PI / 2 + 0.2, color: '#5f7f9a' });
    for (const [dx, dz, c] of [[-0.25, -0.1, '#f2b6a6'], [0.2, 0.12, '#2f6aa5'], [0.0, -0.05, '#f4d2d4'], [0.3, -0.15, '#e2c14a']]) deck.put('basket', { p: [FC[0] + dx, 0.42, FC[2] + dz], yaw: dx * 9, scale: 0.7, color: c });
    for (const [dx, dz] of [[1.55, -0.35], [1.8, -0.7], [1.2, -0.75]]) deck.put('pile', { p: [FC[0] + dx, 0, FC[2] + dz], yaw: dx * 5, scale: 0.6, color: bcol() });
    // the one with white washing, perfectly white, and a method of their own
    if (S.white) {
      const w = S.white;
      deck.put('basket', { p: [w.x - 0.5, 0, w.z - 0.25], yaw: 0.4, scale: 0.9, color: '#ffffff' });
      const g = deck.bucket(w.x, w.z, 'white').g, mz = RANKS[1].z;
      g.cyl(w.x + 0.12, CON, mz + 0.45, 0.04, 0.04, 0.12, 8, '#e9eef0', { top: '#7a5c40' });
      g.blob(w.x + 0.26, CON + 0.035, mz + 0.42, [0.045, 0.035, 0.035], 0, '#e8d23a', { seed: 3 });
      deck.sign(['Salt, a lemon', 'and no talking.'], { at: [w.x - 0.2, CON + 0.15, mz + 0.27], n: [0, -1], w: 0.36, h: 0.24, style: 'chalk', font: 'hand' });
    }
    yield 'wash: benches';

    // ---- bay one: lines strung across it, hung with washing of every colour, and the pole to reach them
    const BL = [25.6, 26.4, 27.6, 28.4], LY = 2.85;
    {
      const g = deck.bucket(BAY1, 2, 'lines').g;
      for (const x of BL) {
        g.tube([[x, LY, -1.7], [x, LY, ZW - 0.3]], 0.008, 4, '#d8d4ca');
        for (const z of [-1.7, 2.3, ZW - 0.3]) g.box(x - 0.008, LY, z - 0.008, x + 0.008, H, z + 0.008, '#5a5b5c', { skip: 'tb' });
        for (let z = -1.3; z < ZW - 0.6;) {
          // the two far lines have a stretch not yet hung, where the pole has still to reach
          if (x > 27 && z > 1.0 && z < 4.0) { z = 4.0; continue; }
          const u = rng(), c = u < 0.35 ? PINKS[Math.floor(rng() * PINKS.length)] : BASKETS[Math.floor(rng() * BASKETS.length)];
          if (u < 0.3) { deck.put('hungSheet', { p: [x, LY + 0.02, z + 0.62], yaw: Math.PI / 2, color: c }); z += 1.3; }
          else if (u < 0.65) { deck.put('hangShirt', { p: [x, LY, z + 0.26], yaw: Math.PI / 2 + (rng() - 0.5) * 0.2, color: c }); z += 0.55; }
          else { deck.put('hangTowel', { p: [x, LY, z + 0.26], yaw: Math.PI / 2, color: c }); z += 0.55; }
          z += 0.08 + 0.15 * rng();
        }
      }
      if (S.pole) {
        const a = handAt(S.pole, 0), b = handAt(S.pole, 1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], top = [BL[0], LY - 0.02, S.pole.z];
        g.tube([[m[0] - (top[0] - m[0]) * 0.35, m[1] - (top[1] - m[1]) * 0.35, m[2]], top], 0.014, 5, '#a8916a');
        g.cyl(top[0], top[1] - 0.04, top[2], 0.02, 0.02, 0.05, 5, '#5a5b5c');
      }
    }
    deck.put('basket', { p: [25.0, 0, 4.9], yaw: 0.3, color: '#2f6aa5' });
    deck.put('basket', { p: [24.95, 0, 3.3], yaw: 1.3, color: '#e2c14a' });
    yield 'wash: bay one';

    // ---- bay two and aisle B: the card game, chess, the tea hatch, the ironing, a sheet folded, the sleepers
    const CT = S.cards;
    deck.put('cardTable', { p: CT, yaw: 0.12, color: '#2f5a46' });
    [[0, -0.62, 0], [0.62, 0, -Math.PI / 2], [0, 0.62, Math.PI], [-0.62, 0, Math.PI / 2]].forEach(([dx, dz, yaw], i) => deck.put('stool', { p: [CT[0] + dx, 0, CT[2] + dz], yaw, color: ['#6f9a3e', '#c9563c', '#3a6ea5', '#d98c2b'][i] }));
    deck.put('chessBasket', { p: [S.chess[0], 0, S.chess[1]], yaw: 0.1, color: '#c8b48a' });
    for (const s of [-1, 1]) deck.put('stool', { p: [S.chess[0] + s * 0.55, 0, S.chess[1]], yaw: 0, color: '#7a5c40', scale: [1, 0.88, 1] });
    deck.put('ironBoard', { p: [S.iron.x, 0, S.iron.z + 0.42], yaw: 0, color: '#f2b6c0' });
    deck.put('pile', { p: [S.iron.x - 0.95, 0, S.iron.z + 0.35], yaw: 0.2, scale: 0.8, color: '#9fb4cc' });
    deck.put('basket', { p: [S.iron.x + 0.95, 0, S.iron.z + 0.2], yaw: 0.6, color: '#f4f2ec' });
    const props = deck.bucket(60, 3, 'props').g;
    {
      // the sheet between the two folding it: four corners in four hands, sagging between them
      const a = [handAt(S.fold1, 0), handAt(S.fold1, 1)], b = [handAt(S.fold2, 1), handAt(S.fold2, 0)];
      const P = (u, v) => { const l = (p, q) => p.map((x, i) => x + (q[i] - x) * v); const A = l(a[0], a[1]), B = l(b[0], b[1]); return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - 0.5 * Math.sin(Math.PI * u) - 0.12 * Math.sin(Math.PI * v), A[2] + (B[2] - A[2]) * u]; };
      for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) for (const s of [-1, 1]) face(props, P(i / 6, j / 2), P((i + 1) / 6, j / 2), P((i + 1) / 6, (j + 1) / 2), P(i / 6, (j + 1) / 2), '#f3d6da', [0, s, 0]);
      // the reader's book; the flask; the sock held up, and the other one
      yield 'wash: bay two, the table';
      const R = S.reader;
      props.at(R.x, 0.66, R.z - 0.27, R.yawB).rot('x', -0.5).box(-0.13, 0, -0.09, 0.13, 0.025, 0.09, '#7a2f3a').box(-0.125, 0.025, -0.085, 0.125, 0.03, 0.085, '#efe7d8').pop().pop();
      const fl = handAt(S.flask, 0);
      props.cyl(fl[0], fl[1] - 0.06, fl[2], 0.035, 0.035, 0.2, 8, '#3f6a5a', { top: '#c9cdd0' });
      const s1 = handAt(S.sock1, 1), s2 = handAt(S.sock2, 0);
      props.tube([[s1[0], s1[1] - 0.02, s1[2]], [s1[0], s1[1] - 0.2, s1[2]], [s1[0] + 0.07, s1[1] - 0.25, s1[2]]], 0.025, 6, '#f2b6c0');
      props.tube([[s2[0], s2[1] - 0.02, s2[2]], [s2[0], s2[1] - 0.2, s2[2]], [s2[0] - 0.07, s2[1] - 0.25, s2[2]]], 0.025, 6, '#f6f4ee');
    }
    yield 'wash: bay two, the games';
    // the sleeper on the bench in aisle B, the slate, a blanket; two children asleep in baskets on folded washing
    const SX = 62.45, SZ = AISLE[1];
    const sleepMesh = sleeper(deck, [SX, 0, SZ], 0.45);
    deck.put('blanket', { p: [SX - 0.22, 0.5, SZ], yaw: 0, color: '#d9667a' });
    deck.put('stool', { p: [SX - 0.15, 0, SZ - 0.62], yaw: 0, color: '#6f8f62' });
    deck.put('pile', { p: [SX - 0.15, 0.48, SZ - 0.62], yaw: 0.3, scale: 0.7, color: '#f0c4c8' });
    const SL = [SX + 2.15, SZ - 0.62], SLA = 0.6435;
    deck.put('slateStand', { p: [SL[0], 0, SL[1]], yaw: SLA, color: '#7a5c40' });
    deck.sign(['Wake me', 'at spin'], { at: [SL[0] - 0.6 * 0.025, 0.74, SL[1] - 0.8 * 0.025], n: [-0.6, -0.8], w: 0.4, h: 0.36, style: 'chalk', font: 'hand' });
    const kids = [];
    for (const [x, z, c] of [[CT[0] - 1.25, CT[2] + 1.35, '#c8c0e0'], [S.reader.x + 0.9, AISLE[1] + 1.05, '#a7c4a0']]) {
      deck.put('cradle', { p: [x, 0, z], yaw: 0, color: '#f4eee4' });
      kids.push(sleeper(deck, [x - 0.36, 0, z], 0.12, { cast: 'c1', lod: 1, scale: 0.6, color: c, look: [Math.floor(rng() * 6), 1, 1] }));
      deck.put('blanket', { p: [x - 0.4, 0.2, z], yaw: 0, scale: [0.34, 0.45, 0.8], color: '#e9a3b0' });
    }
    yield 'wash: bay two';

    // ---- the far end: folding tables, the drying room's hatch, the crosswise machine
    for (const [x, z] of [[87.4, -4.2], [89.9, -4.2], [87.4, -1.5], [89.9, -1.5]]) {
      deck.put('tableLong', { p: [x, 0, z], yaw: 0, color: '#d8d0c0' });
      for (let i = 0; i < 3; i++) deck.put('pile', { p: [x - 0.8 + i * 0.75, 0.75, z + (rng() - 0.5) * 0.3], yaw: rng() - 0.5, scale: 0.8 + 0.4 * rng(), color: bcol() });
    }
    // shelves of folded washing waiting to be fetched along the end wall; the drying room's door; a bench to wait on
    for (const z of [-6.3, -5.0, -3.7, -2.4]) deck.put('shelf', { p: [XF - 0.2, 0, z], yaw: Math.PI / 2, color: '#d9c7a4' });
    for (let i = 0; i < 3; i++) deck.put('benchLong', { p: [86.3 + i * 2.5, 0, ZW - 0.9], yaw: 0, color: '#b89f7c' });
    {
      const g = deck.bucket(XF, 1, 'end').g;
      g.box(XF - 0.06, 0, 0.3, XF, 2.25, 1.6, '#24493b');
      g.box(XF - 0.08, 0, 0.35, XF - 0.06, 2.15, 1.55, '#e0d6bd');
      g.at(XF - 0.085, 1.6, 0.95, Math.PI / 2);
      ring(g, 0, 0, -0.02, 0.15, 0.19, 0.02, 16, '#c9cdd0');
      disc(g, 0, 0, -0.005, 0.15, 16, '#ffd2a8', 1.8);
      g.pop();
    }
    Object.assign(S.far, { x: X3 + 0.4, z: Z3 + 0.85 });
    Object.assign(S.farChild, { x: X3 + 1.4, z: Z3 - 1.0 });
    for (let i = 0; i < 6; i++) deck.put('basket', { p: [85 + rng() * 8, 0, -6.4 + rng() * 1.2], yaw: rng() * 6, color: bcol() });
    {
      const g = deck.bucket(XF, 6, 'end').g;
      // the hatch: its frame, and the warm drying room beyond
      g.box(XF - 0.08, 1.67, LINE_Z - 0.85, XF, 1.75, ZW, '#24493b');
      g.box(XF - 0.08, 1.67, LINE_Z - 0.85, XF, H, LINE_Z - 0.75, '#24493b');
      face(g, [XF + 1.2, 1.75, LINE_Z - 0.75], [XF + 1.2, 1.75, ZW], [XF + 1.2, H, ZW], [XF + 1.2, H, LINE_Z - 0.75], '#ffd2a8', [-1, 0, 0], 1.6);
      face(g, [XF, 1.75, LINE_Z - 0.75], [XF + 1.2, 1.75, LINE_Z - 0.75], [XF + 1.2, H, LINE_Z - 0.75], [XF, H, LINE_Z - 0.75], '#e0a98a', [0, 0, 1], 0.6);
      g.floor(XF, LINE_Z - 0.75, XF + 1.2, ZW, 1.75, '#c98f74', { emit: 0.5 });
      // the line: its rail, the hangers holding it to the ceiling
      g.tube([[XN, LINE_Y, LINE_Z], [XF + 1.1, LINE_Y, LINE_Z]], 0.022, 6, '#8a8b8c');
      for (let x = -8; x < XF; x += 3.05) g.box(x - 0.01, LINE_Y, LINE_Z - 0.01, x + 0.01, H, LINE_Z + 0.01, '#5a5b5c', { skip: 'tb' });
      // at the door end the line comes out of the back room through a hatch of its own
      g.box(XN, 2.2, LINE_Z - 0.6, XN + 0.06, 2.26, ZW, '#24493b');
      face(g, [XN + 0.01, 2.26, LINE_Z - 0.6], [XN + 0.01, 2.26, ZW], [XN + 0.01, H, ZW], [XN + 0.01, H, LINE_Z - 0.6], '#3a2f2a', [1, 0, 0], 0.3);
    }
    // the sheets, going spinward at 0.4 m/s from one hatch to the other
    {
      // (the kit shrinks a travelling thing to nothing over the last twentieth of its loop: the loop runs on 5 m
      // beyond each hatch, so that happens out of sight)
      const L = XF - XN + 10.4, n = Math.floor(L / 1.62);
      for (let i = 0; i < n; i++) {
        const c = ['#f2b6c0', '#eaa0b0', '#f6cfd2', '#e28a9c', '#f4c4b8', '#d9667a', '#f0d0d8', '#c94f6a', '#f7e0dc'][Math.floor(rng() * 9)];
        deck.put('hungSheet', { p: [XN - 5.2, LINE_Y - 0.02, LINE_Z], yaw: (rng() - 0.5) * 0.08, color: c, drift: [0.4, 0, 0, L / 0.4], phase: i / n + rng() * 0.004 });
      }
    }
    yield 'wash: far end';

    // ---- what is written up
    const wall = (x, y, lines, o) => deck.sign(lines, { at: [x, y, -ZW + 0.02 + (o.lift || 0)], n: [0, 1], ...o });
    deck.sign('Rootyard Wash House', { at: [XN + 0.04, 2.86, 0], n: [1, 0], w: 3.0, h: 0.42, style: 'board', font: 'serif', ground: '#24493b', ink: '#f3eadb' });
    wall(-5.6, 1.85, ['Night rate', 'Every load 0.16 from one till five.', 'Press once. The house starts the machines', 'one after another from the door,', 'so that the lights stay on.'], { w: 1.15, h: 0.86, style: 'paper', font: 'cond', font2: 'serif' });
    deck.sign(['A petition', 'That the night rate begin at midnight.', 'IIII IIII IIII IIII IIII IIII IIII III', 'IIII IIII IIII IIII II'], { at: [-4.3, 1.8, ZW - 0.02], n: [0, -1], w: 1.0, h: 0.8, style: 'paper', font: 'cond', font2: 'hand' });
    for (const x of [3.0, 36, 66]) wall(x, 1.95, 'Whites at your own risk. This is Madder.', { w: 2.7, h: 0.2, style: 'plate', font: 'cond' });
    for (const x of [17, 47, 77]) deck.sign('Whites at your own risk. This is Madder.', { at: [x, 1.72, ZW - 0.02], n: [0, -1], w: 2.7, h: 0.2, style: 'plate', font: 'cond' });
    // the notice about whites, and what people have added to it
    wall(8.0, 1.92, ['What may not go in with whites', 'Reds. Pinks. Anything off the vats.', 'Anything that has been near a dyer.', 'Socks of unknown history.'], { w: 1.0, h: 0.72, style: 'paper', font: 'cond', font2: 'serif' });
    wall(8.62, 2.3, ['nor weld rags'], { w: 0.42, h: 0.14, style: 'paper', font: 'hand', lift: 0.006 });
    wall(7.42, 1.56, ['or the dog'], { w: 0.36, h: 0.14, style: 'paper', font: 'hand', lift: 0.006 });
    wall(8.75, 1.6, ['Whites? In Madder?'], { w: 0.5, h: 0.15, style: 'paper', font: 'hand', lift: 0.006 });
    // the dyers' rank, and whose turn it is to scrub it
    wall(18.6, 2.12, 'DYERS ONLY', { w: 2.2, h: 0.32, style: 'plate', font: 'cond', ground: '#2b3f8f', ink: '#f3eadb' });
    wall(15.0, 1.83, ["Scrubbing the dyers' rank", 'Mon   Okafor', 'Tue   Brannagh', 'Wed   the Liu girls', 'Thu   Brannagh (still owes Tuesday)', 'Fri   whoever spilt the weld'], { w: 0.95, h: 0.78, style: 'paper', font: 'cond', font2: 'hand' });
    wall(22.3, 1.8, ['Rinse the drum after.', 'Twice for indigo.'], { w: 0.7, h: 0.3, style: 'chalk', font: 'hand' });
    wall(29.0, 1.6, ['Lost', 'One white shirt.', 'Now pink.', 'Ask at the counter.'], { w: 0.62, h: 0.74, style: 'paper', font: 'cond', font2: 'hand' });
    wall(28.2, 2.05, 'To the stairs', { w: 0.8, h: 0.14, style: 'plate', font: 'cond' });
    deck.sign(['The Count came down.', 'The price board stays up.'], { at: [BAY1, 1.45, ZW - 0.02], n: [0, -1], w: 1.9, h: 0.5, style: 'chalk', font: 'hand' });
    deck.sign(['Every drum here turns with the drum', 'Set one crosswise and it walks. Ask No. 301.'], { at: [BAY2, 1.85, ZW - 0.02], n: [0, -1], w: 2.4, h: 0.46, style: 'plate', font: 'cond', font2: 'serif' });
    wall(56.5, 2.28, ['Tea. Broth. Nothing stronger.'], { w: 1.7, h: 0.2, style: 'plate', font: 'cond' });
    deck.sign(['No dye baths in the machines', 'Take them to the Dye House.'], { at: [53.0, 1.55, ZW - 0.02], n: [0, -1], w: 1.7, h: 0.4, style: 'plate', font: 'cond', font2: 'serif' });
    deck.sign(['Game resumes', 'at one'], { at: [GX[1] + GLEN + 0.06, 0.95, 0.45], n: [1, 0], w: 0.6, h: 0.42, style: 'chalk', font: 'hand' });
    deck.sign(['One sock.', "Don't ask."], { at: [GX[0] + 20.5 * PITCH, 1.45, RANKS[1].z + 0.1], n: [0, -1], w: 0.4, h: 0.28, style: 'chalk', font: 'hand' });
    deck.sign(['Three loads.', 'One family.'], { at: [GX[0] + 11.5 * PITCH, 1.45, RANKS[1].z + 0.1], n: [0, -1], w: 0.42, h: 0.28, style: 'chalk', font: 'hand' });
    for (const k of [9, 17]) deck.sign(['Back at spin'], { at: [GX[1] + (k + 0.5) * PITCH, 1.43, RANKS[2].z - 0.1], n: [0, 1], w: 0.42, h: 0.2, style: 'chalk', font: 'hand' });
    deck.sign(['Out of order', 'since Tuesday'], { at: [GX[0] + 3.5 * PITCH, DOOR_Y, RANKS[0].z + 0.07], n: [0, 1], w: 0.44, h: 0.3, style: 'paper', font: 'hand' });
    deck.sign(['Out of order'], { at: [GX[1] + 6.5 * PITCH, DOOR_Y, RANKS[2].z + 0.07], n: [0, 1], w: 0.44, h: 0.16, style: 'paper', font: 'hand' });
    {
      const g = deck.bucket(X3, Z3, 'end').g, px = X3 - 0.15, pz = Z3 - 0.95;
      g.box(px + 0.035, 0, pz - 0.03, px + 0.09, 1.35, pz + 0.03, '#4a4b4c', { skip: 'b' });
      g.box(px + 0.0, 0.92, pz - 0.4, px + 0.03, 1.5, pz + 0.4, '#3c4442');
      deck.sign(['No. 301', 'Set crosswise when the house was new.', 'At spin it twists like a stiff tap.', 'It walked. It is bolted down now.', 'Put a hand on it and feel it try.'], { at: [px - 0.005, 1.21, pz], n: [-1, 0], w: 0.76, h: 0.54, style: 'plate', font: 'cond', font2: 'serif' });
    }
    deck.sign('To the drying room', { at: [XF - 0.02, 1.45, LINE_Z - 0.2], n: [-1, 0], w: 1.0, h: 0.16, style: 'plate', font: 'cond' });
    yield 'wash: signs';

    // ---- light: warm tube lamps, brightest over the ranks; the pink of the lit doors following the start up the room;
    // the drying room, the corridor's one lamp, the tea hatch
    const lat = [
      deck.lattice({ origin: [-7.2, H - 0.42, AISLE[0]], spacing: [PITCH * 2.5, AISLE[1] - AISLE[0]], count: [43, 2], color: LAMP, power: 0.3, reach: 2.6, drop: H }),
      deck.lattice({ origin: [-6.0, H - 0.42, -1.05], spacing: [PITCH * 2.5, 2.1], count: [42, 2], color: LAMP, power: 0.8, reach: 2.2, drop: H }),
      deck.lattice({ origin: [-6.0, H - 0.42, -ZW + 1.0], spacing: [PITCH * 2.5, 2 * ZW - 2.0], count: [42, 2], color: LAMP, power: 0.72, reach: 2.2, drop: H }),
    ];
    const latBase = lat.map((i) => deck.rig.uniforms.uLatC.value[i].clone());
    const zA = deck.zone({ min: [1e4, -1, 0], max: [1e4 + 1, 2, 1], power: 0 }), zB = deck.zone({ min: [1e4, -1, 0], max: [1e4 + 1, 2, 1], power: 0 });
    deck.zone({ min: [XF - 3.5, -0.5, 5.2], max: [XF, H + 0.5, ZW], soft: 1.5, color: '#ffcfa0', power: 0.35, side: 0.9, under: 0.8 });
    deck.zone({ min: [CORR[0] - 0.3, -0.5, -ZW - 5.0], max: [CORR[1] + 0.3, 2.6, -ZW - 2.3], soft: 1.4, color: '#ffb878', power: 0.42, side: 0.9 });
    deck.zone({ min: [HATCH[0] - 0.6, -0.5, -ZW - 1.6], max: [HATCH[1] + 0.6, 2.6, -ZW + 1.4], soft: 1.2, color: '#ffc890', power: 0.4, side: 0.9 });
    yield 'wash: light';

    // ---- steam over the chase and the wall ranks, once the machines under it are hot
    const puffs = [];
    const startNear = (x) => { let b = 1e9; for (const m of ms) if (Math.abs(m.x - x) < 0.6 && m.start < b) b = m.start; return b; };
    for (let g = 0; g < 3; g++) for (let x = GX[g] + 0.85; x < GX[g] + GLEN - 0.3; x += 1.96) for (let i = 0; i < 3; i++) puffs.push({ p: [x + rng() * 0.3, CON + 0.02, (rng() - 0.5) * 0.2], size: 0.5 + 0.35 * rng(), rise: 0.2 + 0.08 * rng(), loop: 7 + 3 * rng(), phase: rng(), on: startNear(x) + 3 });
    for (const z of [-ZW + 0.35, ZW - 0.35]) for (let x = 1.0; x < XEND; x += 2.45) if (rng() < 0.75) for (let i = 0; i < 2; i++) puffs.push({ p: [x + rng() * 0.4, CON + 0.02, z], size: 0.45 + 0.3 * rng(), rise: 0.18 + 0.08 * rng(), loop: 6 + 3 * rng(), phase: rng(), on: startNear(x) + 4 });
    const steam = steamMesh(deck, puffs);

    // ---- people: the thumb (the kit's, close to); everyone else in the crowd; an attendant, a child running
    const thumb = thumbPerson(deck, BTN, rng);
    who.people.push({ kind: 'owner', cast: 'b1', x: thumb.at[0], z: thumb.at[2], yaw: 0, scale: 1, from: T1 + 0.95, top: '#4f6f8f', legs: FOLK_LEGS[2], skin: SKIN[3], hair: FOLK_HAIR[1], shoe: '#2b2725',
      tR: -100, tP: T1 + 0.62, reach: [thumb.sh, 0.42], act: 'turn', turnBy: -2.3, seed: 1.3 });
    deck.walkersAlong({ from: [95, 0, 5.05], to: [-5, 0, 5.05], n: 1, speed: 0.75, child: 0, start: 14 });
    deck.walkersAlong({ from: [-6, 0, -5.1], to: [92, 0, -5.1], n: 1, speed: 2.1, child: 1, start: 52 });
    const crowd = yield* crowdMeshes(deck, who.people);
    yield '~wash: people';

    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group);
    const tile = tg.mesh(tileMat, frame);
    scene.add(tile, mMesh, board.mesh, port.mesh, port3.mesh, sprites.mesh, steam.mesh, drain.mesh, thumb.mesh, sleepMesh, ...kids, ...crowd.meshes);
    yield '~wash: meshes';

    const look = { exposure: 0.92, bloom: 0.28, threshold: 0.9, spread: 1, vignette: 0.42, grain: 0.03, saturation: 1.06, contrast: 1.05 };
    const camF = new Vector3(), sv = [0, 0, 0], m4 = new Matrix4(), qq = new Quaternion(), one = new Vector3(1, 1, 1), vv = new Vector3(), yAx = new Vector3(0, 1, 0);
    let shaking = true;
    const shakeMachines = (t) => {
      const on = t > T1 && t < T1 + 9;
      if (!on && !shaking) return;
      shaking = on;
      for (let i = 0; i < ms.length; i++) {
        const m = ms[i], it = mItems[i];
        shake(t - m.start, m.seed, sv);
        qq.setFromAxisAngle(yAx, it.yaw + sv[2]);
        mMesh.setMatrixAt(i, m4.compose(vv.set(it.p[0] + sv[0], sv[1], it.p[2]), qq, one));
      }
      mMesh.instanceMatrix.needsUpdate = true;
    };
    const pinkZone = (z0, z1, front, k) => ({ min: [-9, -0.5, z0], max: [clamp(front, -8.9, XEND + 1.5), H + 0.6, z1], soft: 2.5, color: '#ff98ae', power: 0.3 * k, side: 0.9, under: 1.3 });
    const update = (t, dt, camera) => {
      deck.tick(t);
      board.set(t);
      frame.local(camera.position, camF);
      for (const P of [port, port3]) { P.U.uT.value = t; P.U.uCamF.value.copy(camF); }
      port3.U.uFade.value = 1 - smoothstep(path.tCross - 2.8, path.tCross - 1.0, t);
      sprites.U.uT.value = t; steam.U.uT.value = t; drain.U.uT.value = t;
      thumb.press(t); thumb.mesh.visible = t < T1 + 0.95;
      crowd.set(t, camF);
      shakeMachines(t);
      // three hundred motors taking up their load: the tube lamps dip for a second, flicker, and come back
      const dip = bump(T1 + 0.3, T1 + 0.42, T1 + 0.9, T1 + 1.8, t), dim = 1 - dip * (0.5 + 0.12 * Math.sin(t * 47));
      lat.forEach((i, j) => { const b = latBase[j]; deck.rig.uniforms.uLatC.value[i].set(b.x * dim, b.y * dim, b.z * dim, b.w); });
      tileMat.uniforms.uDim.value = dim;
      const front = (t - T1 - 0.35) * WAVE, k = smoothstep(T1 + 0.2, T1 + 1.6, t);
      deck.rig.setZone(zA, pinkZone(-ZW + 0.3, -0.5, front, k));
      deck.rig.setZone(zB, pinkZone(0.5, ZW - 0.3, front, k));
      tileMat.uniforms.uPinkUp.value = smoothstep(T1 + 0.5, T1 + 6, t);
    };
    update(0, 0, { position: frame.point(KEYS[0].p[0], KEYS[0].p[1], KEYS[0].p[2]) });
    return {
      scene, path, deck, near: 0.05, far: 400, look,
      portal: { rim: false, mist: '#e9a3b0', openFor: 6 },
      update,
    };
  },
};
