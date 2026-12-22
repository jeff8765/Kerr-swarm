// Sloe, Hedge Row: the Din, on band night. Sloe is a wood drum: "Dim woods instead of bright squares; long silences;
// quiet callings held in honour", "a monastery the size of a nation" (open-drums.md, Kinds of open drum), and in
// heliox a whisper carries, so its people carry slates and chalk (wander-year.md, Day 22). That is two hundred million
// people, and some of them play the horn. This is the street that never signed the hush.
//
// The flight: along a felt-hung corridor on the quiet side, grey-green and pale, to a slate set in the floor (LAST
// QUIET STEP); then three felt doors, each thicker than the last, each with a slate chalked on it, swinging open one
// after another as the camera reaches them, with more light and colour through each: a lock still grey, a lock hung in
// red where people turn their coats to show the linings, and then the street. It is four decks high, galleried, under
// a painted ceiling hung with felt baffles the street has painted and cut holes in; brass and vermilion, with a crowd
// dancing and forty horns in the middle of it. At head height all the way: past a visitor in grey just inside the
// door, a stallholder bellowing prices, a child on shoulders, a couple turning in a chalked ring, old women keeping
// score, a man asleep in a deck chair and a complaint from a balcony; between the long horns; past the conductor on
// a box and down an aisle through the band; then beside twenty metres of tube on trestles and round into its bell.
//
// THE SUMS. y = 0 is deck 44: 3,000 - 4 x 43 = 2,828 m from the axis, 2,828 / 3,000 = 0.943 g (9.25 m/s2). The deck
// goes round at V = 0.0572 x 2,828 = 162 m/s. The Din runs spinward, so its floor curves up ahead: 100 m off it stands
// 100 x 100 / (2 x 2,828) = 1.8 m higher, and the far end of the crowd is seen a little from below.
//   Sound runs about 1.8 times as fast in heliox as in air (habitat-design.md), and a pipe's note goes as the speed of
//   sound over its length, so any air column sounds 12 x log2(1.8) = 10.2 semitones sharp. For the old pitch every
//   tube is 1.8 times as long (Sorrel's flutes are 1.2 m and its biggest organ pipe nearly 18 m, sorrel.md):
//     trombone   2.7 m of tube in air, 4.9 m here. Its slide's crook stands 0.75 m from the mouthpiece in first
//                position and 1.34 m in seventh; here 1.35 m and 2.4 m. An arm reaches about 0.7 m, so every slide
//                in the street is worked with a rod, or by a second player at the far end (a child, mostly)
//     tuba       5.5 m in air, 9.9 m here: coiled twice round the player, a turn 0.9 m across is 2.8 m of tube
//     long horn  a natural horn in F is 3.7 m, so 6.6 m here: blown from the first gallery, its mouthpiece 5.5 m up,
//                it leans out 4.1 m and its bell rests on the paving (6.6 squared = 5.2 squared + 4.1 squared)
//     trumpet    a straight trumpet in B flat is 1.48 m, so 2.66 m here, held up like a herald's
//     the Bellow a subcontrabass of 11 m in air, 20 m here: 16.2 m on trestles and rising, a 4.2 m bell, a 0.3 m
//                mouthpiece (20.7 m). Its bell is cut wider than the sum asks
//   Every horn in the street is longer than its player. A drum is the size it is anywhere: a skin's note is its
//   tension over its weight, and the air does not come into it, so the drums look small among the horns.
//   A dancer who jumps 0.4 m here is up for 2 x sqrt(2 x 0.4 / 9.25) = 0.59 s and comes down 0.0572 x 9.25 x 0.59
//   cubed / 6 = 1.8 cm spinward of where they left: nobody notices, and nothing here is drawn to show it.
//
// Invented here (the docs give Sloe its silence, its slates, its felt halls in Sorrel, linings as where fashion lives,
// heliox and the horns' lengths; everything else here is this page's own):
//   - the Din: its name, deck, size, four decks of galleries, its band night on Fridays and its band of forty; that
//     a street of Sloe "never signed the hush", and the hush as a thing one signs
//   - the felt corridor, the two locks between three felt doors, every slate's words, the ear wool and its price
//   - turning a grey coat inside out at the doors to wear the lining (the docs say fashion lives in linings)
//   - the shops, stalls and prices, the placards, the banner, the complaints box, the quiet hour, the board of sums
//   - the instruments' shapes: the long horns from the gallery, the herald trumpets with banners, the trestle tubas,
//     the Bellow and its gantry; the children running slides; the conductor
//   - the ceiling's paint and the felt baffles; every person the flight passes and what their slates say
import { Scene, Matrix4, Vector3, Color, Mesh, BufferGeometry, Float32BufferAttribute } from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DEG } from '../kit/drum.js';
import { makeDeck, finish, frontage, Run, PALETTES } from '../kit/deck.js';
import { Geo, instances, shade, mixc } from '../kit/geo.js';
import { crowd, figureGeo, SKIN, CLOTH } from '../kit/folk.js';
import { makeRng, smoothstep, clamp, lerp } from '../core/rng.js';

const TAU = Math.PI * 2;
// ---------------------------------------------------------------- the place, in the frame of deck 44
const SX1 = 140, SZ = 12, SH = 16, GD = 2.1, RZ = SZ - GD;          // the Din: x 0..140, z -12..12, four decks high; galleries 2.1 m deep, rails at z = +-9.9
const GALS = [4, 8, 12];                                            // the galleries' floors (decks 45, 46, 47)
const CW = 1.2, CH = 2.8, CX0 = -27;                                // the felt corridor: half its width, its height, where it begins
// the three doors: x of the leaf's near face, its thickness, half the opening's width, its height, and the room beyond
const DOORS = [
  { x: -15.5, th: 0.12, w: 0.95, h: 2.25, room: 1.4, felt: '#3d423d', back: '#4c544b', words: ['YOU WERE', 'WARNED'] },
  { x: -9.0, th: 0.26, w: 0.95, h: 2.25, room: 1.62, felt: '#454a43', back: '#7a2c22', words: ['EAR WOOL', '0.02'] },
  { x: -0.5, th: 0.46, w: 1.15, h: 2.5, room: SZ, felt: '#5a2a22', back: '#c8381f', words: ['IT IS NOT A FAULT.', 'THEY LIKE IT.'] },
];
const BAND = { x0: 56, x1: 83 };
const HAUL = { x: 28.5, y: 9.6 };                                   // the string of flags hauled across between the second galleries                                    // the band's ground, the full width between the rails
const BELL = { x: 104, y: 4.2, z: 4.0, r: 1.4 };                    // the Bellow's mouth, turned across the street (-z)
const HORNX = [42.4, 45.6, 48.4, 50.8];                               // the long horns along each first gallery

// ---------------------------------------------------------------- colours
// Sloe's own (sloe_hush.js, from the Wood dusk palette): charcoal felt, grey-green, chalk
const FELT = ['#4a504a', '#565d55', '#3f4540', '#5f675d', '#4d5249', '#626a60', '#444944'];
const CHALK = '#e9e6da', STONE = '#2c3330', SLATEFRAME = '#a59a82', PALE = '#eef1e6';
// and its opposite
const BRASS = '#e2b54e', BRASS2 = '#c2923a', SILVER = '#cfccc0', COPPER = '#b8673c', VERM = '#d8402a', GOLD = '#ffbf5a', HOTLAMP = '#ffc184';
const LOUD = {
  ...PALETTES.bright,
  walls: ['#e3d6b8', '#c27a48', '#3f5a48', '#d9c7a0', '#9a3a28', '#ece2cc', '#5a4a40', '#2f5a5a', '#c9a05a'],
  dado: ['#2a2422', '#5a2418', '#2f4a3a', '#4f2a20', '#1e1a18'],
  trim: ['#2f1a12', '#3a2016', '#2a1a14', '#43261a'],
  doors: ['#d8402a', '#e0a030', '#2f6f6a', '#c8381f', '#3a4f7a', '#b5552a', '#7a2a5a', '#e8b84a'],
  awnings: [['#f2e6cc', '#1e1a18'], ['#1e1a18', '#e8c25a'], ['#f2e6cc', '#d8402a'], ['#2f6f6a', '#f2e6cc'], ['#f2e6cc', '#2f5a3a'], ['#1e1a18', '#f2e6cc']],
  signs: [['#d8402a', '#fff0c8'], ['#2a1810', '#ffcf60'], ['#ffcf60', '#5a1408'], ['#1c2a3a', '#ffb060'], ['#e0a030', '#3a1208'], ['#3a1208', '#ff8a50']],
  floor: '#54443a', strip: '#3a2e28', court: '#8a5a40', ceiling: '#2b1d17', rib: '#5a3a2a',
  rooms: ['#fff0d8', '#ffe2b8', '#f6efe2', '#ffd9a8', '#eef2ea', '#ffe8c8', '#f2e6cc'],
  metal: '#5a4a40', brass: BRASS, glass: '#e8c8a0',
  leaf: ['#7f9b63', '#6f8f5c', '#8aa466'],
  tub: ['#a9654a', '#8f4a32', '#b4795a', '#7a3a2a'],
  lamp: '#ffe2bc', window: ['#ffe2b0', '#fff0d0', '#ffd29a', '#ffc880', '#f6f0e0'], shop: '#fff0d8',
  goods: 1.0,
};
// what the crowd wears: coats turned to their linings, the band's red, and a few grey coats from the quiet side
const DANCE = ['#f2efe6', '#1e1e22', '#2f6f6a', '#3a4f7a', '#e8b84a', '#d8402a', '#6a8a3a', '#7a2a5a', '#c8381f', '#e0a030', '#a34b86', '#4f6f8f', '#d7d2c4', '#5a5a66', '#f0d8a0', '#2a4a3a', '#d05a7a'];
const GREYS = ['#6d766a', '#8a8476', '#5d6a6e', '#9b9584', '#4f5854', '#7b6e5f', '#a9a99b'];
const UNIFORM = ['#efe6d0', '#e8dcc0', '#f2ece0', '#efe6d0', '#d8402a'];

// ---------------------------------------------------------------- small things
// A slate: dark stone in a wooden frame, chalked (as sloe_hush.js draws them). o: at (the middle of its face), d [dx, dz]
// (the way it looks), w, h, tilt (leaning back, radians), frame (false for none, or a colour), head, ink, px (how tall the
// lettering should be drawn for a slate seen close: a larger copy of the words is laid under the floor for the atlas to
// letter at that size), hide (letter it under the floor only: for a slate on a door that swings; see doorWords)
function slate(deck, g, text, o) {
  const l = Math.hypot(o.d[0], o.d[1]) || 1, dx = o.d[0] / l, dz = o.d[1] / l, tl = o.tilt || 0, ct = Math.cos(tl), st = Math.sin(tl);
  const n = [dx * ct, st, dz * ct], top = [-dx * st, ct, -dz * st], r = [dz, 0, -dx], C = o.at, w = o.w, h = o.h;
  const fw = o.frame === false ? 0 : Math.min(0.032, h * 0.085);
  g.push(new Matrix4().makeBasis(new Vector3(r[0], r[1], r[2]), new Vector3(top[0], top[1], top[2]), new Vector3(n[0], n[1], n[2])).setPosition(C[0], C[1], C[2]));
  g.tint(0).box(-w / 2, -h / 2, -0.02, w / 2, h / 2, -0.006, o.stone || STONE);
  if (fw) {
    const f = o.frame || SLATEFRAME;
    g.box(-w / 2 - fw, h / 2, -0.026, w / 2 + fw, h / 2 + fw, 0.004, f).box(-w / 2 - fw, -h / 2 - fw, -0.026, w / 2 + fw, -h / 2, 0.004, f);
    g.box(-w / 2 - fw, -h / 2, -0.026, -w / 2, h / 2, 0.004, f).box(w / 2, -h / 2, -0.026, w / 2 + fw, h / 2, 0.004, f);
  }
  g.pop();
  if (!text) return null;
  const so = { n: [dx, dz], w, h, style: 'chalk', head: !!o.head, ink: o.ink || CHALK, ground: o.stone || STONE, font: o.font };
  if (o.hide) return deck.sign(text, { ...so, at: [C[0], -2.6, C[2]] });
  const s = deck.sign(text, { ...so, at: C });
  s.n = n; s.top = top; s.r = r;
  const k = (o.px || 0) / (300 * h);
  if (k > 1.05) deck.sign(text, { ...so, at: [C[0], -1.4, C[2]], up: 0, w: w * k, h: h * k });
  return s;
}

// A bell: from `base` along the unit direction `dir`, `len` long, its throat r0 and its mouth R, as a horn's bell
// flares. Brass outside, brighter brass inside (the inside of a bell holds the lamps), and a lip at the mouth.
function bell(g, base, dir, len, r0, R, col, o = {}) {
  const n = o.rings || 9, out = [], inn = [];
  for (let k = 0; k <= n; k++) { const t = k / n; out.push([base[0] + dir[0] * len * t, base[1] + dir[1] * len * t, base[2] + dir[2] * len * t]); }
  const rad = (t) => r0 + (R - r0) * Math.pow(t, o.flare || 2.8);
  const sides = o.sides || 14;
  g.tube(out, rad, sides, col, { emit: o.emit || 0.1 });
  const cut = Math.round(n * 0.45), ie = o.inEmit === undefined ? 0.16 : o.inEmit;
  for (let k = n; k >= cut; k--) inn.push(out[k]);
  g.tube(inn, (t) => rad(1 - t * (1 - cut / n)) * 0.985, sides, o.inside || shade(col, 0.95), { emit: ie });
  const deep = []; for (let k = cut; k >= 0; k--) deep.push(out[k]);
  g.tube(deep, (t) => rad((cut / n) * (1 - t)) * 0.985, sides, shade(col, 0.4), { emit: ie * 0.3 });
  const m = out[n], lip = Math.max(0.012, R * 0.04), ring = [];
  for (let k = 0; k <= sides; k++) {
    const a = (k / sides) * TAU;
    // a ring round the mouth, square to dir
    const ax = Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = norm(cross(dir, ax)), v = cross(dir, u);
    ring.push([m[0] + (u[0] * Math.cos(a) + v[0] * Math.sin(a)) * R, m[1] + (u[1] * Math.cos(a) + v[1] * Math.sin(a)) * R, m[2] + (u[2] * Math.cos(a) + v[2] * Math.sin(a)) * R]);
  }
  g.tube(ring, lip, 5, shade(col, 1.15), { emit: o.lipEmit === undefined ? (o.emit || 0.1) + 0.15 : o.lipEmit });
  return m;
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
// a conical tube from a to b, its radius going from r0 to r1, in n pieces
function cone(g, a, b, r0, r1, col, sides = 8, n = 6, emit = 0.08) {
  const pts = []; for (let k = 0; k <= n; k++) pts.push(along(a, b, k / n));
  g.tube(pts, (t) => r0 + (r1 - r0) * t, sides, col, { emit });
}

// A thing that turns about an upright line through (x, z): its mesh is drawn where it stands and turned as a whole
// (brief-rooms.md, rigid things that move). turn(a) sets the angle, radians, about that line.
function pivot(frame, mesh, x, z, h = 0) {
  const B = frame.stand(x, z, { h }), Bi = B.clone().invert(), R = new Matrix4();
  mesh.matrixAutoUpdate = false; mesh.frustumCulled = false;
  return {
    mesh,
    set(rot) { mesh.matrix.copy(B).multiply(rot).multiply(Bi); mesh.matrixWorldNeedsUpdate = true; },
    turn(a) { this.set(R.makeRotationY(a)); },
  };
}

// ---------------------------------------------------------------- the quiet side
// Felt on a wall or a ceiling-high hanging, in lengths of different ages, drawn as shallow folds: from x0 to x1 at z,
// facing the way `f` says (+1: toward +z), y from 0 to h. Into the deck's cloth.
function feltWall(c, x0, x1, z, f, h, cols, rng, deep = 0.07) {
  let x = x0, i = 0;
  while (x < x1 - 0.01) {
    const w = Math.min(x1 - x, rng.f(0.3, 0.55)), col = shade(rng.pick(cols), (i % 2 ? 0.86 : 1.08) * rng.f(0.94, 1.06));
    const za = z + f * deep * (i % 2), zb = z + f * deep * ((i + 1) % 2);
    c.quad([x, 0, za], [x + w, 0, zb], [x + w, h, zb], [x, h, za], col);
    x += w; i++;
  }
  c.quad([x0, 0, z + f * 0.09], [x1, 0, z + f * 0.09], [x1, 0.14, z + f * 0.09], [x0, 0.14, z + f * 0.09], shade(cols[0], 0.62));      // a hem, darker with years of floor
}
// the end wall a door stands in: its two faces round the opening, from z = -half to half, up to `top`
function doorWall(g, D, half, halfFar, top, col, colFar) {
  const x0 = D.x, x1 = D.x + D.th, w = D.w, h = D.h;
  // the near face (looking -x), and the far face (looking +x) out to the far room's width
  for (const s of [-1, 1]) {
    g.quad([x0, 0, s > 0 ? w : -half], [x0, 0, s > 0 ? half : -w], [x0, top, s > 0 ? half : -w], [x0, top, s > 0 ? w : -half], col);
    g.quad([x1, 0, s > 0 ? halfFar : -w], [x1, 0, s > 0 ? w : -halfFar], [x1, top, s > 0 ? w : -halfFar], [x1, top, s > 0 ? halfFar : -w], colFar);
  }
  g.quad([x0, h, -w], [x0, h, w], [x0, top, w], [x0, top, -w], col);
  g.quad([x1, h, w], [x1, h, -w], [x1, top, -w], [x1, top, w], colFar);
  // the reveal of the opening, and a dark wooden frame round it on the near side
  g.box(x0 - 0.05, 0, -w - 0.09, x1, h + 0.09, -w, '#2a2622', { skip: 'b' }).box(x0 - 0.05, 0, w, x1, h + 0.09, w + 0.09, '#2a2622', { skip: 'b' }).box(x0 - 0.05, h, -w, x1, h + 0.09, w, '#2a2622');
}

// One felt door: two leaves on hinges set out beyond the opening, so that a leaf swung back lies clear of it. Drawn
// shut, in the deck's own co-ordinates, each leaf its own mesh. The near face is quilted and buttoned; the far face is
// the colour of the room it opens on. The slate on the left leaf is lettered after finish() (doorWords).
function makeDoor(deck, D, idx) {
  const leaves = [], k = deck.glowK;
  for (const s of [-1, 1]) {
    const g = new Geo({ maxSeg: 8 }), x0 = D.x, x1 = D.x + D.th, za = s > 0 ? 0.006 : -D.w, zb = s > 0 ? D.w : -0.006, h = D.h - 0.01;
    g.box(x0, 0.012, za, x1, h, zb, D.felt, { sides: shade(D.felt, 0.8) });
    g.quad([x1 + 0.002, 0.012, zb], [x1 + 0.002, 0.012, za], [x1 + 0.002, h, za], [x1 + 0.002, h, zb], D.back);        // the far face
    // quilting: a diamond of buttons on the near face, deeper on each door
    const pad = 0.012 + 0.03 * idx;
    for (let y = 0.25, r = 0; y < h - 0.15; y += 0.3, r++) for (let z = Math.min(za, zb) + 0.18 + (r % 2) * 0.15; z < Math.max(za, zb) - 0.12; z += 0.3) {
      if (s < 0 && Math.abs(y - 1.62) < 0.3 && Math.abs(z + D.w / 2) < 0.42) continue;          // none behind the slate
      g.box(x0 - 0.012 - pad * 0.3, y - 0.022, z - 0.022, x0, y + 0.022, z + 0.022, shade(D.felt, 0.55), { skip: 'e' });
      g.blob(x0 - pad * 0.4, y + 0.15, z + 0.0, [pad, 0.13, 0.13], 0, shade(D.felt, 1.12), { shadeBottom: 0.8 });
    }
    // a band of brass studs round door 3's edge, and on its far face too
    if (idx === 2) for (let y = 0.1; y < h; y += 0.16) for (const z of [za + 0.06, zb - 0.06]) { g.box(x0 - 0.02, y - 0.02, z - 0.02, x0, y + 0.02, z + 0.02, BRASS, { emit: 0.2 }); g.box(x1, y - 0.02, z - 0.02, x1 + 0.02, y + 0.02, z + 0.02, BRASS, { emit: 0.2 }); }
    // a push plate, worn bright
    if (idx > 0) { const zp = s > 0 ? 0.08 : -0.24; g.box(x0 - 0.01, 0.95, zp, x0 - 0.002, 1.45, zp + 0.16, BRASS, { emit: 0.25 }); }
    // the light that comes under it from the room beyond
    g.quad([x0 - 0.002, 0.012, za], [x0 - 0.002, 0.012, zb], [x0 - 0.002, 0.03, zb], [x0 - 0.002, 0.03, za], idx === 0 ? '#ffe0b8' : '#ffa050', 3 + 3 * idx);
    // two hinge arms out to the pivot
    for (const y of [0.3, h - 0.4]) g.box(x1 - 0.02, y, s > 0 ? D.w - 0.05 : -D.w - D.th, x1 + 0.03, y + 0.1, s > 0 ? D.w + D.th : -D.w + 0.05, '#2a2622');
    let words = null;
    const wat = [x0 - 0.025 - pad * 0.5, 1.62, -D.w / 2];
    if (s < 0) words = slate(deck, g, D.words, { at: wat, d: [-1, 0], w: 0.62, h: 0.34, hide: true, head: false });
    const m = g.mesh(deck.lit, deck.frame);
    deck.group.add(m);
    const p = pivot(deck.frame, m, x1, s * (D.w + D.th));
    p.side = s; p.words = words; p.wordsAt = wat; p.k = k;
    leaves.push(p);
  }
  return {
    leaves,
    // a: how far open, 0..1 (to a little past square)
    open(a) { const q = 1.78 * a; for (const p of leaves) { p.turn(p.side > 0 ? -q : q); if (p.letters) p.letters.set(p.mesh.matrix); } },
  };
}
// The words on a door's slate, as their own quad cut from the deck's lettering, turned with the leaf.
function doorWords(deck, leaf) {
  const s = leaf.words;
  if (!s || !s.e || !deck.signMat.uniforms.tAtlas.value) return;
  const e = s.e, W = 2048, H = deck.signMat.uniforms.tAtlas.value.image.height, C = leaf.wordsAt, hw = s.w / 2, hh = s.h / 2;
  const r = [0, 0, 1], t = [0, 1, 0];
  const P = (a, b) => [C[0] + r[0] * a * hw + t[0] * b * hh, C[1] + r[1] * a * hw + t[1] * b * hh, C[2] + r[2] * a * hw + t[2] * b * hh];
  const u0 = (e.x + 0.5) / W, u1 = (e.x + e.w - 0.5) / W, v0 = (e.y + 0.5) / H, v1 = (e.y + e.h - 0.5) / H;
  const q = [[P(-1, -1), u0, v1], [P(1, -1), u1, v1], [P(1, 1), u1, v0], [P(-1, 1), u0, v0]], pos = [], nrm = [], uv = [], glow = [];
  for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...q[i][0]); nrm.push(-1, 0, 0); uv.push(q[i][1], q[i][2]); glow.push(0); }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setAttribute('aGlow', new Float32BufferAttribute(glow, 1));
  const m = new Mesh(g, deck.signMat);
  m.renderOrder = 1; m.matrixAutoUpdate = false; m.frustumCulled = false;
  deck.group.add(m);
  leaf.letters = { set(M) { m.matrix.copy(M); m.matrixWorldNeedsUpdate = true; } };
}

function* buildQuiet(deck, rng) {
  const b = deck.bucket(-12, 0, 'quiet'), g = b.g, c = b.c, f = b.f, k = deck.glowK;
  const D1 = DOORS[0], D2 = DOORS[1], D3 = DOORS[2];
  // ---- the corridor: felt on both walls, felt overhead, a runner on the floor
  const rooms = [[CX0, D1.x, CW, FELT, '#3a3f3a'], [D1.x + D1.th, D2.x, D1.room, FELT, '#3d423c'], [D2.x + D2.th, D3.x, D2.room, ['#7a2c22', '#6a2620', '#84332a', '#5e221c'], '#2e1a16']];
  for (const [x0, x1, hw, cols, ceil] of rooms) {
    f.tint(1).floor(x0, -hw, x1, hw, 0, '#4a4d47', { emit: 0.35 }).tint(0);
    g.floor(x0, -hw, x1, hw, CH, ceil, { down: true, emit: 0.04 });
    feltWall(c, x0, x1, -hw, 1, CH, cols, rng);
    c.tint(0);
    // the far wall's felt, facing -z: drawn as the near one, then turned by quads of its own
    let x = x0, i = 0;
    while (x < x1 - 0.01) { const w = Math.min(x1 - x, rng.f(0.3, 0.55)), col = shade(rng.pick(cols), (i % 2 ? 0.86 : 1.08) * rng.f(0.94, 1.06)), za = hw - 0.07 * (i % 2), zb = hw - 0.07 * ((i + 1) % 2); c.quad([x + w, 0, zb], [x, 0, za], [x, CH, za], [x + w, CH, zb], col); x += w; i++; }
    g.box(x0, 0.002, -0.55, x1, 0.012, 0.55, x0 > D2.x ? '#8a2a1e' : '#56614f', { skip: 'b' });
  }
  // the corridor's far end, behind the start: felt
  c.quad([CX0, 0, CW], [CX0, 0, -CW], [CX0, CH, -CW], [CX0, CH, CW], FELT[2]);
  yield 'din: felt';
  // the three walls the doors stand in
  doorWall(g, D1, CW, D1.room, CH, '#3a3f3a', '#3d423c');
  doorWall(g, D2, D1.room, D2.room, CH, '#3d423c', '#4a1e18');
  doorWall(g, D3, D2.room, SZ, CH, '#4a1e18', '#7a2a1e');
  // lamps under felt shades on the quiet side, warmer ones in the red lock
  deck.proto('feltLamp', (q) => {
    q.cyl(0, -0.2, 0, 0.012, 0.012, 0.2, 4, '#3a3b3c', { cap: false });
    q.tint(1).cyl(0, -0.4, 0, 0.26, 0.22, 0.2, 10, '#ffffff', { smooth: false });
    q.tint(0).cyl(0, -0.405, 0, 0.18, 0.18, 0.012, 10, '#f1f5e6', { emit: 1.8, smooth: false, base: true, cap: false });
  });
  for (const [x, col, glow] of [[-24.5, FELT[4], PALE], [-20.5, FELT[1], PALE], [-17.2, FELT[3], PALE], [-12.3, '#6f6a58', '#f2e2c6'], [-6.6, '#a83a24', '#ffb478'], [-2.9, '#c8541f', '#ffb478']]) {
    deck.put('feltLamp', { p: [x, CH, 0], yaw: 0, color: col });
    deck.glow([{ p: [x, CH - 0.47, 0], color: glow, power: 0.8 * k, size: 0.5 }]);
  }
  deck.lattice({ origin: [-24.5, CH - 0.55, 0], spacing: [3.65, 4], count: [3, 1], color: PALE, power: 0.85, reach: 2.6, drop: CH });
  deck.lattice({ origin: [-12.3, CH - 0.55, 0], spacing: [4, 4], count: [1, 1], color: '#f0dfc2', power: 1.0, reach: 2.6, drop: CH });
  deck.lattice({ origin: [-6.6, CH - 0.55, 0], spacing: [3.7, 4], count: [2, 1], color: '#ffb070', power: 1.35, reach: 2.8, drop: CH });
  yield 'din: lamps';

  // ---- words on the quiet side
  // the last quiet step: a slate let into the floor in front of the first door
  g.box(-16.95, 0, -0.62, -15.9, 0.014, 0.62, STONE, { skip: 'b' }).box(-16.99, 0, -0.66, -15.86, 0.01, 0.66, SLATEFRAME, { skip: 'b' });
  deck.sign(['LAST', 'QUIET STEP'], { at: [-16.42, 0.016, 0], up: Math.PI / 2, w: 1.15, h: 0.95, style: 'chalk', ink: CHALK, ground: STONE, head: false });
  // what the quiet side pins up about its neighbours
  slate(deck, g, ['SHUT ALL', 'THREE DOORS.', 'ALL THREE.'], { at: [-22.2, 1.55, CW - 0.1], d: [-0.35, -1], w: 0.56, h: 0.5, px: 160 });
  slate(deck, g, ['WE ARE PROUD', 'OF THEM.', 'FROM HERE.'], { at: [-19.6, 1.5, -CW + 0.1], d: [-0.35, 1], w: 0.6, h: 0.5, px: 160 });
  for (const [x, z, w, h] of [[-25.6, CW - 0.09, 0.4, 0.3], [-24.9, -CW + 0.09, 0.3, 0.22], [-18.4, CW - 0.09, 0.36, 0.26], [-13.8, CW + 0.11, 0.3, 0.24]]) slate(deck, g, null, { at: [x, 1.45 + 0.2 * Math.sin(x * 3), z], d: [0, z > 0 ? -1 : 1], w, h });
  // the first lock: grey coats on pegs, the ear wool in its box with a tin for kays, a bench
  for (let x = -14.8; x < -10.2; x += 0.55) { const col = rng.pick(GREYS); g.box(x - 0.02, 1.72, -D1.room + 0.02, x + 0.02, 1.76, -D1.room + 0.16, '#2a2622'); g.box(x - 0.22, 0.75, -D1.room + 0.1, x + 0.22, 1.7, -D1.room + 0.26, col, { top: shade(col, 1.1) }); }
  g.box(-10.9, 1.1, D1.room - 0.32, -9.6, 1.14, D1.room - 0.02, '#5f4630');
  g.box(-10.8, 1.14, D1.room - 0.3, -10.15, 1.36, D1.room - 0.05, '#7a5c40', { top: '#5f4630' });
  for (let i = 0; i < 7; i++) g.blob(-10.72 + (i % 4) * 0.15, 1.38 + 0.04 * (i > 3), D1.room - 0.23 + 0.1 * (i % 2), [0.07, 0.05, 0.07], 0, '#f3efe4', { lump: 0.3, seed: i });
  g.cyl(-9.85, 1.14, D1.room - 0.17, 0.07, 0.07, 0.1, 8, '#8f908c', { top: '#3a3b3c' });
  slate(deck, g, ['TAKE SOME.', 'PAY THE TIN.'], { at: [-10.3, 1.62, D1.room - 0.04], d: [0, -1], w: 0.54, h: 0.3, px: 150 });
  deck.put('bench', { p: [-12.6, 0, D1.room - 0.3], yaw: Math.PI, color: '#5f6a5e' });
  // the red lock: coats on both walls turned to their linings, bills for band night, a bench
  const LININGS = ['#d8402a', '#e0a030', '#7a2a5a', '#2f6f6a', '#c8381f', '#e8b84a', '#3a4f7a', '#d05a7a', '#ff7a3a'];
  for (const s of [-1, 1]) for (let x = -8.1 + (s > 0 ? 0.3 : 0); x < -1.2; x += 0.5) {
    if (s > 0 && x > -4.6 && x < -3.2) continue;
    const z = s * (D2.room - 0.02), lin = rng() < 0.82, col = lin ? rng.pick(LININGS) : rng.pick(GREYS), dz = -s * 0.16;
    g.box(x - 0.02, 1.78, Math.min(z, z + dz), x + 0.02, 1.82, Math.max(z, z + dz), BRASS2, { emit: 0.15 });
    g.box(x - 0.2, 0.7 + 0.1 * rng(), Math.min(z + dz * 0.5, z + dz * 1.5), x + 0.2, 1.76, Math.max(z + dz * 0.5, z + dz * 1.5), col, { top: shade(col, 1.15) });
    if (lin) g.box(x - 0.06, 1.1, Math.min(z + dz * 1.5, z + dz * 1.6), x + 0.06, 1.74, Math.max(z + dz * 1.5, z + dz * 1.6), rng.pick(GREYS));      // the grey side, folded back at the collar
  }
  slate(deck, g, ['TURN', 'YOUR COAT'], { at: [-3.9, 1.6, D2.room - 0.05], d: [-0.2, -1], w: 0.66, h: 0.44, px: 170 });
  for (const [x, z, words] of [[-7.2, -D2.room + 0.02, ['BAND NIGHT', 'Fridays at the Din', 'forty horns']], [-2.4, -D2.room + 0.02, ['THE BELLOW', 'plays at ten', 'stand well back']]]) {
    g.box(x - 0.42, 2.0, z, x + 0.42, 2.62, z + 0.012, '#f0d090');
    deck.sign(words, { at: [x, 2.31, z + 0.016], n: [0, 1], w: 0.8, h: 0.58, style: 'paper', ground: '#f0d090', ink: '#a01e10', font: 'cond', font2: 'serif', head: true });
  }
  deck.put('bench', { p: [-5.3, 0, D2.room - 0.32], yaw: Math.PI, color: '#7a2a1e' });
  yield 'din: quiet words';

  // ---- the three doors
  const doors = [];
  for (let i = 0; i < DOORS.length; i++) { doors.push(makeDoor(deck, DOORS[i], i)); yield 'din: door ' + (i + 1); }
  for (const d of doors) d.open(0);
  // the quiet side's people: one pinning a slate, one at the ear wool, one on each bench turning a coat
  deck.people([
    { p: [-21.3, 0, -CW + 0.38], yaw: Math.PI, color: '#6d766a' },
    { p: [-10.5, 0, D1.room - 0.75], yaw: 0.15, color: '#8a8476' },
    { p: [-12.6, 0.45, D1.room - 0.34], sit: true, yaw: Math.PI, color: '#5d6a6e' },
    { p: [-5.1, 0.45, D2.room - 0.34], sit: true, yaw: Math.PI + 0.3, color: '#e0a030' },
    { p: [-2.0, 0, -D2.room + 0.55], yaw: 0.2, color: '#d8402a' },
  ]);
  yield 'din: doors';
  return doors;
}

// ---------------------------------------------------------------- the Din: a street four decks high
const LOUD_TRADES = [['Noodles, hot', 'noodles'], ['Buns', 'bread'], ['Brass polish', 'jars'], ['Dumplings', 'pots'], ['Spiced tea', 'tea'], ['Lager', 'bottles'],
  ['Shoes to dance in', 'shoes'], ['Reeds and valve oil', 'bottles'], ['Sweets', 'jars'], ['Lamps', 'lamps'], ['Songbooks', 'books'], ['Pickles', 'jars'], ['Mended while you wait', 'pots']];
function* buildStreet(deck, rng) {
  const k = deck.glowK, pal = deck.pal;
  for (let x = 0; x < SX1; x += 8) {
    const b = deck.bucket(x + 4, 0, 'din'), g = b.g, x1 = x + 8;
    b.f.tint(1).floor(x, -SZ, x1, SZ, 0, pal.floor, { emit: 0.95 }).tint(0);
    for (const y of GALS) for (const s of [-1, 1]) {
      const zl = Math.min(s * SZ, s * RZ), zh = Math.max(s * SZ, s * RZ), zr = s * RZ;
      b.f.tint(0.5).floor(x, zl, x1, zh, y, '#7a5240', { emit: 0.5 }).tint(0);
      g.floor(x, zl, x1, zh, y - 0.32, '#3a2620', { down: true, emit: 0.05 });
      // the fascia: vermilion, with a brass line along it
      g.box(x, y - 0.34, Math.min(zr, zr + s * 0.08), x1, y + 0.04, Math.max(zr, zr + s * 0.08), VERM, { skip: 'we' });
      g.box(x, y - 0.2, Math.min(zr - s * 0.012, zr), x1, y - 0.15, Math.max(zr - s * 0.012, zr), BRASS, { emit: 0.25, skip: 'we' });
      // the rail: brass on top, balusters near the flight and a dark screen beyond
      const zp = zr + s * 0.05;
      g.box(x, y + 1.0, zp - 0.035, x1, y + 1.07, zp + 0.035, BRASS, { emit: 0.15, skip: 'we' });
      if (deck.fine(x + 4, y + 1, zr, 1.2)) for (let u = x + 0.15; u < x1; u += 0.16) g.box(u - 0.012, y, zp - 0.012, u + 0.012, y + 1.0, zp + 0.012, '#5a2a1c', { skip: 'tb' });
      else g.quad(s > 0 ? [x1, y, zp] : [x, y, zp], s > 0 ? [x, y, zp] : [x1, y, zp], s > 0 ? [x, y + 1, zp] : [x1, y + 1, zp], s > 0 ? [x1, y + 1, zp] : [x, y + 1, zp], '#4a2418');
      if (deck.clk.due()) { yield 'din: shell'; deck.clk.go(); }
    }
    // columns at the rails, vermilion with brass collars
    for (const s of [-1, 1]) { const cx = x + 4, cz = s * (RZ - 0.12); g.cyl(cx, 0, cz, 0.19, 0.16, SH, 10, '#a8321e', { cap: false }); for (const y of [0, ...GALS]) g.cyl(cx, y + (y ? -0.5 : 0), cz, 0.23, 0.23, 0.22, 10, BRASS, { emit: 0.2 }); }
    if (deck.clk.due()) { yield 'din: shell'; deck.clk.go(); }
  }
  // the two ends: the wall the felt doors are in, above the lock; and a painted wall far down the street
  {
    const g = deck.bucket(4, 0, 'din').g, xw = DOORS[2].x + DOORS[2].th;
    g.quad([xw, CH, SZ], [xw, CH, -SZ], [xw, SH, -SZ], [xw, SH, SZ], '#7a2a1e');
    const g2 = deck.bucket(SX1 - 4, 0, 'din').g;
    g2.quad([SX1, 0, -SZ], [SX1, 0, SZ], [SX1, SH, SZ], [SX1, SH, -SZ], '#8a3a24');
    g2.box(SX1 - 0.06, 5.2, -7.2, SX1, 10.8, 7.2, '#2a1208', { skip: 'e' });
    deck.sign(['BAND NIGHT', 'every Friday since anyone remembers'], { at: [SX1 - 0.08, 8.0, 0], n: [-1, 0], w: 13.6, h: 5.0, style: 'glow', ground: '#2a1208', ink: '#ffc060', glow: 1.6, font: 'serif', font2: 'italic', head: true });
  }
  yield 'din: ends';

  // ---- the fronts: shops and stalls on the street, flats on the galleries
  const shout = (from, to, name, goods, more = {}) => ({ from, to, kind: 'shop', name, goods, sign: { style: 'glow', glow: 1.3 }, ground: '#2a1208', ink: '#ffcf70', font: 'sans', lit: 1, open: true, ...more });
  const stall = (from, to, name, goods, more = {}) => ({ from, to, kind: 'stall', name, goods, lit: 1, ...more });
  const floorFill = { mix: { shop: 2, stall: 1.3, wall: 0.15 }, bay: [4.6, 6.2], trades: LOUD_TRADES, lit: 0.95, awnings: 0.55, blades: 0.5 };
  const H = 3.68, rows = [];
  rows.push(yield* frontage(deck, new Run(0, 0, -SZ, 2), { from: -SX1, to: 0, height: H, part: 'shops', fill: floorFill, fronts: [
    shout(0.5, 6.5, 'GIN BY THE JUG', 'bottles', { sub: ['Not by the glass.', 'Never by the glass.'] }),
    stall(6.5, 11, 'Ear wool', 'cloth', { awning: ['#1e1a18', '#f2e6cc'] }),
    shout(11, 17, 'NOODLES HOT NOW', 'noodles', { ground: '#d8402a', ink: '#fff0c8', sub: ['Noodles 0.4', 'Louder ones 0.5'] }),
    stall(17, 22, 'Valves oiled', 'pots', { awning: ['#f2e6cc', '#1e1a18'], door: '#2f6f6a' }),
    shout(22, 29, 'HAIRCUTS. WE TALK THE WHOLE TIME', 'none', { ground: '#e0a030', ink: '#3a1208', font: 'cond' }),
  ] }));
  rows.push(yield* frontage(deck, new Run(0, 0, SZ, 0), { from: 0, to: SX1, height: H, part: 'shops', fill: { ...floorFill, numbers: 0 }, fronts: [
    shout(0.5, 6.5, 'LOUD TEA', 'tea', { ground: '#2f6f6a', ink: '#fff0c8', door: '#2f6f6a' }),
    stall(6.5, 11, 'Buns', 'bread', { awning: ['#c8381f', '#f2c060'], sub: ['Buns 0.6', 'Two if you sing'] }),
    shout(11, 18, 'HORNS HIRED BY THE METRE', 'flutes', { font: 'cond' }),
    shout(18, 24, 'SLATES HALF PRICE', 'paper', { ground: STONE, ink: CHALK, font: 'hand', sub: ['Nobody here', 'wants one.'] }),
    shout(24, 31, 'THE BRAY', 'bottles', { ground: '#3a1208', ink: '#ff9a50', font: 'serif' }),
  ] }));
  yield 'din: shops';
  for (const y of GALS) for (const s of [-1, 1]) {
    const run = s > 0 ? new Run(0, y, SZ, 0) : new Run(0, y, -SZ, 2), fronts = [];
    if (y === 8 && s < 0) fronts.push({ from: 24, to: 33, kind: 'home' });
    rows.push(yield* frontage(deck, run, { from: s > 0 ? 0 : -SX1, to: s > 0 ? SX1 : 0, height: H, part: 'gal' + y, fronts,
      fill: { mix: { flat: 3, home: 0.5, wall: 0.12 }, bay: [4.2, 5.4], lit: 0.9, awnings: 0.3, numbers: 100 * (y / 4 + 44) + (s > 0 ? 1 : 51) } }));
  }
  yield 'din: flats';

  // ---- light: big lamps hung from the ceiling, strings of bulbs across, lamps under every gallery
  deck.proto('bigLamp', (q) => {
    q.cyl(0, -2.6, 0, 0.018, 0.018, 2.6, 4, '#2a2020', { cap: false });
    q.tint(1).cyl(0, -3.05, 0, 0.62, 0.12, 0.45, 12, '#ffffff', { smooth: false }).tint(0);
    q.blob(0, -3.12, 0, [0.34, 0.3, 0.34], 1, '#ffd9a0', { emit: 5, shadeBottom: 1 });
  });
  for (let x = 4; x < SX1; x += 6) for (const z of [-5, 5]) {
    deck.put('bigLamp', { p: [x, SH, z], yaw: 0, color: rng() < 0.5 ? BRASS : '#a8321e' });
    deck.glow([{ p: [x, SH - 3.15, z], color: HOTLAMP, power: 2.6 * k, size: 1.4 }]);
  }
  deck.lattice({ origin: [4, SH - 3.15, -5], spacing: [6, 10], count: [23, 2], color: HOTLAMP, power: 1.25, reach: 7.5, drop: SH });
  deck.lattice({ origin: [2, 3.62, -11], spacing: [4, 22], count: [35, 2], color: '#fff0dc', power: 1.15, reach: 3.6, storeys: 4, rise: 4, drop: 3.6 });
  for (let x = 2; x < SX1; x += 4) for (const y of GALS) for (const s of [-1, 1]) {
    const g = deck.bucket(x, 0, 'din').g, z = s * (SZ - 1.05);
    g.box(x - 0.3, y - 0.36, z - 0.12, x + 0.3, y - 0.32, z + 0.12, '#fff4e2', { emit: 3.5 * k, skip: 't' });
  }
  for (let x = 3, i = 0; x < SX1; x += 6, i++) {
    const g = deck.bucket(x, 0, 'din').g, pts = [];
    for (let j = 0; j <= 16; j++) { const z = -RZ + (2 * RZ) * j / 16, y = 10.7 - 1.5 * (1 - (z / RZ) ** 2); pts.push([x, y, z]); }
    for (let j = 0; j < 16; j++) { const a = pts[j], c = pts[j + 1]; g.tube([a, c], 0.008, 3, '#2a2020'); if (j) deck.glow([{ p: [a[0], a[1] - 0.06, a[2]], color: i % 3 === 1 ? '#ff7a4a' : GOLD, power: 1.5 * k, size: 0.22, twinkle: 0.15, phase: rng() }]); }
  }
  yield* buildCeiling(deck, rng);
  deck.zone({ min: [0, -0.5, -SZ], max: [SX1, SH, SZ], color: '#ffc890', power: 0.3, soft: 2, side: 0.6, under: 0.95 });
  deck.zone({ min: [BAND.x0, -0.5, -RZ + 0.5], max: [BAND.x1, 6.5, RZ - 0.5], color: '#ffe8c8', power: 0.7, soft: 2.5, side: 0.75, under: 0.6 });
  deck.zone({ min: [86, -0.5, 3], max: [108, 7.5, 9.6], color: '#ffe6c0', power: 0.45, soft: 1.5, side: 0.8, under: 0.8 });
  yield 'din: lamps';
  return rows;
}

// ---------------------------------------------------------------- the ceiling
// Four decks up: ribs over the columns, painted panels between them, pipes run along under the ribs, and the felt
// baffles Sloe hung across the street to soak up the noise, which the street has painted, lettered and cut holes in.
// No lamp shines up, so what the bulbs would throw on it is drawn into it (emit), warmer toward the bulbs.
const PAINT = ['#2f5a5a', '#7a2a24', '#9a6a2a', '#2f4a6a', '#5a2a4a', '#3f5a3a'];
function* buildCeiling(deck, rng) {
  for (let x = 0; x < SX1; x += 8) {
    const g = deck.bucket(x + 4, 0, 'roof').g, x1 = x + 8, xr = x + 4;
    for (let j = 0; j < 3; j++) {
      const z0 = -SZ + j * 8, z1 = z0 + 8, col = PAINT[(x / 8 + j * 2) % PAINT.length], cz = (z0 + z1) / 2;
      g.floor(x, z0, x1, z1, SH, col, { down: true, emit: 0.3 });
      // a gold line round each panel, and a pale star in the middle of it
      const e = 0.42, y = SH - 0.01;
      for (const [a0, b0, a1, b1] of [[x + e, z0 + e, x1 - e, z0 + e + 0.1], [x + e, z1 - e - 0.1, x1 - e, z1 - e], [x + e, z0 + e, x + e + 0.1, z1 - e], [x1 - e - 0.1, z0 + e, x1 - e, z1 - e]]) g.floor(a0, b0, a1, b1, y, GOLD, { down: true, emit: 0.55 });
      const cx = (x + x1) / 2 + (j === 1 ? 2 : 0);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU, b = ((i + 0.5) / 8) * TAU, c = ((i + 1) / 8) * TAU, R = 1.3, r = 0.5;
        g.tri([cx, y, cz], [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r], [cx + Math.cos(b) * R, y, cz + Math.sin(b) * R], '#f2e6cc', 0.5);
        g.tri([cx, y, cz], [cx + Math.cos(b) * R, y, cz + Math.sin(b) * R], [cx + Math.cos(c) * r, y, cz + Math.sin(c) * r], '#f2e6cc', 0.5);
      }
    }
    // a rib across, over the columns, with a brass line along its foot; two beams along
    g.box(xr - 0.2, SH - 0.75, -SZ, xr + 0.2, SH, SZ, '#3a2418', { bottom: '#5a3a26', emit: 0.12, skip: 't' });
    g.box(xr - 0.21, SH - 0.79, -SZ, xr + 0.21, SH - 0.75, SZ, BRASS, { emit: 0.4, skip: 't' });
    for (const z of [-4, 4]) g.box(x, SH - 0.4, z - 0.12, x1, SH, z + 0.12, '#3a2418', { bottom: '#5a3a26', emit: 0.12, skip: 'tew' });
    // pipes along under the ribs, on hangers
    for (const [z, r, col] of [[-7.0, 0.12, COPPER], [-6.6, 0.07, '#2f6f6a'], [6.6, 0.13, '#e8dcc0'], [7.05, 0.08, COPPER]]) {
      g.tube([[x, SH - 0.98, z], [x1, SH - 0.98, z]], r, 8, col, { emit: 0.2 });
      g.box(xr - 0.02, SH - 0.98, z - 0.02, xr + 0.02, SH - 0.79, z + 0.02, '#2a2020');
    }
    if (deck.clk.due()) { yield 'din: ceiling'; deck.clk.go(); }
  }
  // the felt baffles: hung across every twelve metres, between the rows of lamps
  for (let x = 7, n = 0; x < SX1 - 2; x += 12, n++) {
    const b = deck.bucket(x, 0, 'roof'), c = b.c, g = b.g, y0 = SH - 2.6, y1 = SH - 1.15, z0 = -8.6, z1 = 8.6, kind = n % 4;
    for (const z of [-7.5, 0, 7.5]) g.box(x - 0.006, y1, z - 0.006, x + 0.006, SH - 0.79, z + 0.006, '#2a2020');
    if (kind === 1) {
      // cut full of round holes, a felt's width apart
      const cell = 0.24, holes = []; for (let z = z0 + 1.1; z < z1 - 0.8; z += 1.7) holes.push([z, (y0 + y1) / 2 + ((holes.length % 2) ? 0.2 : -0.15)]);
      for (let z = z0; z < z1 - 1e-6; z += cell) for (let y = y0; y < y1 - 1e-6; y += cell) {
        const mz = z + cell / 2, my = y + cell / 2;
        if (holes.some((h) => Math.hypot(mz - h[0], my - h[1]) < 0.5)) continue;
        c.quad([x, y, z], [x, y, z + cell], [x, y + cell, z + cell], [x, y + cell, z], '#5f675d', 0.25);
      }
    } else {
      c.quad([x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0], kind === 0 ? VERM : kind === 2 ? '#2f6f6a' : '#565d55', 0.28);
      if (kind === 0) for (let z = z0, i = 0; z < z1 - 0.5; z += 0.9, i++) {          // a gold zigzag painted on
        const ya = y0 + 0.35, yb = y1 - 0.35;
        c.quad([x - 0.01, i % 2 ? yb : ya, z], [x - 0.01, i % 2 ? ya : yb, z + 0.9], [x - 0.01, (i % 2 ? ya : yb) + 0.14, z + 0.9], [x - 0.01, (i % 2 ? yb : ya) + 0.14, z], GOLD, 0.45);
      }
      if (kind === 2) for (let z = z0 + 0.5; z < z1 - 0.3; z += 0.7) for (const y of [y0 + 0.45, y1 - 0.45]) c.blob(x - 0.01, y + (z % 1.4 > 0.7 ? 0.2 : 0), z, [0.004, 0.16, 0.16], 0, '#f2e6cc', { emit: 0.4, shadeBottom: 1 });
      if (kind === 3) deck.sign(['FELT BAFFLE, FITTED BY SLOE', 'painted by the Din'], { at: [x - 0.012, (y0 + y1) / 2, 0], n: [-1, 0], w: 13.5, h: 1.2, style: 'board', ground: '#565d55', ink: '#ffd48a', font: 'serif', font2: 'italic', head: true });
    }
    c.quad([x - 0.004, y0, z0], [x - 0.004, y0, z1], [x - 0.004, y0 + 0.06, z1], [x - 0.004, y0 + 0.06, z0], '#ffd9a0', 1.2);      // the hem, catching the bulbs below
    if (deck.clk.due()) { yield 'din: baffles'; deck.clk.go(); }
  }
}

// ---------------------------------------------------------------- the instruments
// a smooth line through a few points (Catmull-Rom), every piece about `step` metres
function spline(ctrl, step = 0.08) {
  const out = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t, q = [];
      for (let j = 0; j < 3; j++) q.push(0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3));
      out.push(q);
    }
  }
  out.push(ctrl[ctrl.length - 1].slice());
  return out;
}
// A trombone in its own axes: the mouthpiece at the origin, +x the way it points, y up; 4.9 m of tube. Into g the
// part that is still; into s the outer slide, which moves along +x (0 to 1.06 m: first position to seventh). rod: a
// wooden rod from the crook back past the player's right hand, which works the slide.
function trombone(g, s, col, rod) {
  cone(g, [-0.09, 0, 0], [0.04, 0, 0], 0.026, 0.012, BRASS2, 6, 1);
  for (const y of [0, -0.2]) g.tube([[0.04, y, 0], [1.2, y, 0]], 0.013, 6, col, { emit: 0.1 });
  g.box(0.3, -0.2, -0.008, 0.34, 0, 0.008, col);
  g.tube(spline([[0.03, 0.0, 0.0], [-0.1, 0.06, 0.12], [-0.33, 0.06, 0.13], [-0.43, -0.02, 0.13], [-0.33, -0.1, 0.13], [-0.1, -0.1, 0.15], [0.42, -0.1, 0.15]]), (t) => 0.015 + 0.012 * t, 6, col, { emit: 0.1 });
  bell(g, [0.42, -0.1, 0.15], [1, 0, 0], 0.64, 0.027, 0.2, col, { rings: 7, sides: 12 });
  for (const y of [0, -0.2]) s.tube([[0.45, y, 0], [1.25, y, 0]], 0.02, 6, col, { emit: 0.14 });
  const crook = []; for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI; crook.push([1.25 + 0.1 * Math.sin(a), -0.1 + 0.1 * Math.cos(a), 0]); }
  s.tube(crook, 0.02, 6, col, { emit: 0.14 });
  s.box(0.6, -0.2, -0.012, 0.64, 0, 0.012, col);
  if (rod === 'kid') { s.tube([[1.37, -0.1, 0], [1.6, 0.0, 0], [1.95, 0.22, 0]], 0.014, 4, '#7a5234'); s.box(1.93, 0.18, -0.17, 1.99, 0.24, 0.17, '#3a2418'); }
  else if (rod) { s.tube([[1.37, -0.1, 0], [1.37, -0.14, -0.06], [0.1, -0.42, -0.3]], 0.013, 4, '#7a5234'); s.box(0.06, -0.47, -0.35, 0.16, -0.37, -0.25, '#3a2418'); }
}
// A herald's trumpet, 2.66 m and straight, with a banner hung under it
function herald(g, c, col, flag) {
  cone(g, [-0.07, 0, 0], [0.03, 0, 0], 0.022, 0.011, BRASS2, 6, 1);
  cone(g, [0.03, 0, 0], [2.0, 0, 0], 0.011, 0.02, col, 7, 4);
  bell(g, [2.0, 0, 0], [1, 0, 0], 0.66, 0.02, 0.16, col, { rings: 7, sides: 12 });
  for (const x of [0.55, 1.35]) g.box(x - 0.025, -0.026, -0.026, x + 0.025, 0.026, 0.026, shade(col, 1.15), { emit: 0.2 });
  if (flag) {
    const a = 0.85, b = 1.65, d = 0.62;
    c.quad([a, -0.02, 0], [b, -0.02, 0], [b, -d, 0], [a, -d, 0], flag); c.quad([a, -d, 0], [b, -d, 0], [b - 0.4, -d - 0.22, 0], [a + 0.4, -d - 0.22, 0], flag);
    c.quad([a, -0.2, 0.004], [b, -0.2, 0.004], [b, -0.26, 0.004], [a, -0.26, 0.004], GOLD, 0.3); c.quad([a, -0.2, -0.004], [b, -0.2, -0.004], [b, -0.26, -0.004], [a, -0.26, -0.004], GOLD, 0.3);
    c.blob((a + b) / 2, -0.4, 0.006, [0.1, 0.1, 0.01], 0, GOLD, { emit: 0.3 });
  }
}
// A tuba of 9.9 m: coiled twice round the player and up over the left shoulder, the bell a metre across over the
// head and looking forward. Origin at the player's feet, +x the way they face.
function sousa(g, col) {
  const pts = [], n = 44, tl = 0.62;
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = 2.4 + t * 2 * TAU, R = 0.43 + 0.1 * t, ca = Math.cos(a) * R, sa = Math.sin(a) * R;
    pts.push([ca, 1.16 - sa * Math.sin(tl) + 0.1 * t, sa * Math.cos(tl)]);
  }
  const e = pts[n];
  g.tube(pts, (t) => 0.022 + 0.05 * t, 8, col, { emit: 0.1 });
  g.tube(spline([e, [e[0] - 0.05, e[1] + 0.35, e[2] - 0.08], [-0.12, 2.05, -0.3], [-0.02, 2.4, -0.2]]), (t) => 0.072 + 0.01 * t, 8, col, { emit: 0.1 });
  bell(g, [-0.02, 2.4, -0.2], norm([0.85, 0.42, 0.1]), 0.95, 0.08, 0.5, col, { rings: 8, sides: 16 });
  g.tube(spline([[0.16, 1.55, 0.0], [0.3, 1.42, -0.06], pts[0]]), 0.016, 5, col, { emit: 0.1 });
  cone(g, [0.1, 1.56, 0.0], [0.17, 1.55, 0.0], 0.024, 0.014, BRASS2, 6, 1);
  for (let v = 0; v < 3; v++) g.cyl(0.42, 1.3 + v * 0.05, -0.15 + v * 0.08, 0.022, 0.022, 0.12, 6, SILVER, { emit: 0.2 });
}
// one straight conical horn from a (the mouthpiece) to its bell's mouth at b
function longHorn(g, a, b, col, R = 0.3, bl = 0.95) {
  const d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const c0 = [b[0] - d[0] * bl, b[1] - d[1] * bl, b[2] - d[2] * bl];
  cone(g, [a[0] - d[0] * 0.1, a[1] - d[1] * 0.1, a[2] - d[2] * 0.1], a, 0.026, 0.013, BRASS2, 6, 1);
  cone(g, a, c0, 0.013, 0.06, col, 8, Math.ceil(L / 0.8));
  for (const t of [0.3, 0.6]) { const p = along(a, c0, t); g.blob(p[0], p[1], p[2], 0.035 + 0.03 * t, 0, shade(col, 1.15), { emit: 0.2 }); }
  bell(g, c0, d, bl, 0.06, R, col, { rings: 8, sides: 14 });
  return L;
}
// a timber trestle: an A on each side and a bar across, from z0 to z1, up to height h
function trestle(g, x, z0, z1, h, col = '#6b4a30') {
  for (const z of [z0, z1]) { g.tube([[x - 0.4, 0, z], [x, h, z]], 0.035, 4, col); g.tube([[x + 0.4, 0, z], [x, h, z]], 0.035, 4, col); }
  g.box(x - 0.06, h - 0.08, Math.min(z0, z1), x + 0.06, h, Math.max(z0, z1), col);
}

// ---------------------------------------------------------------- the band of forty
// Ranks facing the doors (-x), on risers that step up toward the back, parted down the middle by an aisle 3 m wide
// for the flight: six trombones on the floor with their slides run by children on rods (the outer two by the players'
// own rods), ten herald trumpets, six trombones on rods, six tubas coiled round their players; behind them three tubas
// laid on trestles and the drums; the eight long horns blown from the first galleries before the band; and up the
// street on its own, roped off, the Bellow.
const RANKS = { A: { x: 58.6, y: 0 }, B: { x: 61.7, y: 0.35 }, C: { x: 64.8, y: 0.7 }, D: { x: 68.6, y: 1.05 } };
const TILT_A = -20 * DEG, TILT_C = 14 * DEG, AISLE = 1.5;
const SIDES = (list) => [...list.map((z) => -z), ...list];
function* buildBand(deck, rng) {
  const b = deck.bucket(70, 0, 'band'), g = b.c, players = [], metals = [BRASS, BRASS, BRASS, BRASS2, SILVER];
  const at = (x, y, z, tilt, fn) => { g.at(x, y, z, Math.PI); g.rot('z', tilt); fn(); g.pop(); g.pop(); };
  const face = -Math.PI / 2;                                         // a figure facing -x
  // risers: painted boards with a brass edge, stepping up, on either side of the aisle
  for (const [x0, x1, y] of [[60.3, 63.2, 0.35], [63.2, 66.6, 0.7], [66.6, 71.2, 1.05]]) for (const s of [-1, 1]) {
    const za = s > 0 ? AISLE : -RZ + 0.6, zb = s > 0 ? RZ - 0.6 : -AISLE;
    b.g.box(x0, 0, za, x1, y, zb, '#2a2422', { top: '#3a302a', skip: 'b' });
    b.g.box(x0 - 0.02, y - 0.05, za, x0 + 0.02, y, zb, BRASS, { emit: 0.2 });
    b.g.box(x0, y - 0.05, s > 0 ? za - 0.02 : zb, x1, y, s > 0 ? za : zb + 0.02, BRASS, { emit: 0.2 });
  }
  // rank A: trombones on the floor. A rank's slides move as one (they play one part), so each rank's outer slides are
  // a mesh of their own, and so are the children who run them
  const slideA = new Geo({ maxSeg: 8 }), slideC = new Geo({ maxSeg: 8 }), kids = [];
  for (const z of SIDES([2.2, 4.6, 7.0])) {
    const col = rng.pick(metals), kid = Math.abs(z) < 5, mx = RANKS.A.x - 0.2, my = RANKS.A.y + 1.53;
    slideA.at(mx, my, z, Math.PI); slideA.rot('z', TILT_A);
    at(mx, my, z, TILT_A, () => trombone(g, slideA, col, kid ? 'kid' : true));
    slideA.pop(); slideA.pop();
    players.push({ p: [RANKS.A.x, RANKS.A.y, z], yaw: face, color: rng.pick(UNIFORM) });
    // the child at the far end of the rod: 1.95 m out along the slide, hands at about a metre
    if (kid) kids.push({ p: [mx - 1.95 * Math.cos(TILT_A) - 0.24, 0, z], yaw: Math.PI / 2, scale: 1.12, color: rng.pick(['#f2efe6', '#2f6f6a', '#e8b84a', '#3a4f7a']) });
  }
  yield 'din: band A';
  // rank B: herald trumpets held high, a banner under each
  SIDES([2.0, 3.6, 5.2, 6.8, 8.4]).forEach((z, i) => {
    const col = rng.pick(metals);
    at(RANKS.B.x - 0.18, RANKS.B.y + 1.55, z, 32 * DEG, () => herald(g, b.c, col, i % 2 ? VERM : '#e8b84a'));
    players.push({ p: [RANKS.B.x, RANKS.B.y, z], yaw: face, color: rng.pick(UNIFORM) });
  });
  yield 'din: band B';
  // rank C: trombones on rods, slides up over the heads in front
  for (const z of SIDES([2.2, 4.6, 7.0])) {
    const col = rng.pick(metals), mx = RANKS.C.x - 0.2, my = RANKS.C.y + 1.53;
    slideC.at(mx, my, z, Math.PI); slideC.rot('z', TILT_C);
    at(mx, my, z, TILT_C, () => trombone(g, slideC, col, true));
    slideC.pop(); slideC.pop();
    players.push({ p: [RANKS.C.x, RANKS.C.y, z], yaw: face, color: rng.pick(UNIFORM) });
  }
  yield 'din: band C';
  // rank D: six tubas, each ten metres coiled twice round someone
  for (const [i, z] of SIDES([2.35, 4.75, 7.15]).entries()) {
    g.at(RANKS.D.x, RANKS.D.y, z, Math.PI); sousa(g, i % 3 === 1 ? SILVER : BRASS); g.pop();
    if (i % 2) yield 'din: tubas';
    players.push({ p: [RANKS.D.x, RANKS.D.y, z], yaw: face, color: rng.pick(UNIFORM) });
  }
  yield 'din: band D';
  // three tubas laid on trestles behind the risers, their bells lifted
  for (const z of [-4.4, 4.4, -6.9]) {
    const loop = []; for (let i = 0; i <= 14; i++) { const a = -Math.PI / 2 - (i / 14) * TAU; loop.push([77.1 + Math.cos(a) * 0.45, 1.45 + Math.sin(a) * 0.45, z + 0.02 * i]); }
    g.tube(spline([[79.7, 1.25, z], [79.2, 1.02, z], [78.2, 1.0, z], ...loop, [76.2, 1.0, z + 0.28], [74.4, 1.02, z + 0.28], [73.9, 1.12, z + 0.28]]), (t) => 0.02 + 0.06 * t, 8, BRASS, { emit: 0.1 });
    bell(g, [73.9, 1.12, z + 0.28], norm([-0.62, 0.78, 0]), 1.1, 0.08, 0.5, BRASS, { rings: 8, sides: 16 });
    trestle(b.g, 75.0, z - 0.45, z + 0.6, 0.96); trestle(b.g, 78.6, z - 0.45, z + 0.45, 0.96);
    b.g.cyl(80.25, 0, z, 0.2, 0.18, 0.5, 8, '#6b4a30');
    players.push({ p: [80.3, 0.5, z], sit: true, yaw: face, color: rng.pick(UNIFORM) });
  }
  yield 'din: trestle tubas';
  // the drums, beside the aisle: the size drums are anywhere
  {
    const q = b.g, bz = 2.3;
    q.at(75.0, 1.0, bz, 0); q.rot('z', Math.PI / 2);
    q.cyl(0, -0.2, 0, 0.46, 0.46, 0.4, 18, VERM, { cap: false });
    q.cyl(0, -0.2, 0, 0.47, 0.47, 0.05, 18, BRASS, { cap: false, emit: 0.2 }).cyl(0, 0.15, 0, 0.47, 0.47, 0.05, 18, BRASS, { cap: false, emit: 0.2 });
    q.cyl(0, -0.2, 0, 0.46, 0.46, 0.0, 18, '#efe2c4', { base: true, cap: false }).cyl(0, 0.2, 0, 0.46, 0.46, 0.0, 18, '#efe2c4', { base: false, cap: true, top: '#efe2c4' });
    q.pop(); q.pop();
    for (const s of [-1, 1]) q.tube([[75.0, 0, bz + s * 0.5], [75.0, 0.6, bz + s * 0.3]], 0.02, 4, BRASS2);
    deck.sign(['THE DIN', 'BAND'], { at: [74.78, 1.0, bz], n: [-1, 0], w: 0.56, h: 0.42, style: 'board', ground: '#efe2c4', ink: '#a01e10', font: 'serif', head: false });
    for (const z of [-2.2, 4.0]) { q.cyl(75.2, 0.62, z, 0.2, 0.2, 0.17, 14, '#efe2c4', { top: '#f6ecd6' }); q.cyl(75.2, 0.6, z, 0.205, 0.205, 0.04, 14, BRASS, { cap: false, emit: 0.2 }); q.tube([[75.2, 0, z], [75.2, 0.6, z]], 0.015, 4, SILVER); }
    players.push({ p: [75.7, 0, bz], yaw: face, color: '#e8b84a' }, { p: [75.65, 0, -2.2], yaw: face, color: rng.pick(UNIFORM) }, { p: [75.65, 0, 4.0], yaw: face, color: rng.pick(UNIFORM) });
  }
  // the conductor, on a box at the mouth of the aisle, with a baton that moves (its own mesh)
  b.g.box(52.2, 0, -0.42, 53.0, 0.42, 0.42, '#2a2422', { top: '#3a2a20' });
  b.g.box(52.18, 0.36, -0.43, 53.02, 0.42, -0.4, BRASS, { emit: 0.05, skip: 'b' }).box(52.18, 0.36, 0.4, 53.02, 0.42, 0.43, BRASS, { emit: 0.05, skip: 'b' });
  players.push({ p: [52.6, 0.42, 0], yaw: 0.95, color: '#1e1a18' });      // turned a little toward the trombones
  const bat = new Geo({ maxSeg: 8 }), BP = [52.92, 1.86, 0.28];
  bat.tube([BP, [BP[0] + 0.16, BP[1] + 0.5, BP[2] + 0.04]], 0.011, 4, '#fff4e0', { emit: 1.4 });
  bat.blob(BP[0], BP[1], BP[2], 0.035, 0, '#e3ddd0');
  yield 'din: band 2';

  // ---- the long horns: blown from the first galleries, bells on the paving among the dancers
  const horns = [], hb = deck.bucket(46, 0, 'horns');
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const x = HORNX[i] + (s > 0 ? 0.7 : 0), mouth = [x, GALS[0] + 1.48, s * (RZ + 0.18)], foot = [x - 0.9 + 0.6 * (i % 2), 0.28, s * 6.05];
    const L = longHorn(hb.c, mouth, foot, i % 2 ? COPPER : BRASS, 0.3, 0.95);
    horns.push(L);
    players.push({ p: [x, GALS[0], s * (RZ + 0.5)], yaw: s > 0 ? Math.PI : 0, color: rng.pick(UNIFORM) });
    // a forked rest under each bell
    hb.g.tube([[foot[0], 0, foot[2] + s * 0.5], [foot[0], 0.55, foot[2] + s * 0.42]], 0.02, 4, '#6b4a30');
  }
  yield 'din: long horns';

  // ---- the Bellow: twenty metres of tube on trestles along the side of the street, roped off, rising at the far
  // end into a bell held up on a gantry, its mouth turned across the street
  {
    const bb = deck.bucket(100, 6, 'bellow'), B = BELL, len = 4.2, base = [B.x, B.y, B.z + len], ZT = 8.4;
    bell(bb.c, base, [0, 0, -1], len, 0.13, B.r, BRASS, { rings: 18, sides: 30, flare: 3.2, emit: 0.06, inEmit: 0.06, lipEmit: 0.08, inside: '#c08a3c' });
    yield 'din: the bellow, its bell';
    const tube = spline([[90.6, 1.55, ZT], [91.4, 1.32, ZT], [96, 1.3, ZT], [100.6, 1.3, ZT], [103.0, 1.6, ZT + 0.2], [104, 2.9, ZT + 0.5], [104, 4.0, ZT + 0.55], [104, 4.2, ZT + 0.15], base], 0.15);
    bb.c.tube(tube, (t) => 0.045 + 0.085 * t, 12, BRASS, { emit: 0.12 });
    cone(bb.c, [90.3, 1.55, ZT], [90.6, 1.55, ZT], 0.03, 0.045, BRASS2, 6, 1);
    for (let i = 0; i < 3; i++) bb.c.blob(93 + i * 3.6, 1.3, ZT, 0.07, 0, shade(BRASS, 1.15), { emit: 0.2 });       // ferrules where the lengths join
    // the gantry: two timber As and cradles under the bell; trestles under the tube
    for (const [z, y] of [[5.0, 3.5], [7.0, 4.02]]) { for (const s of [-1, 1]) bb.g.tube([[B.x + s * 1.5, 0, z], [B.x + s * 0.42, y, z]], 0.07, 5, '#6b4a30'); bb.g.box(B.x - 0.6, y - 0.12, z - 0.08, B.x + 0.6, y, z + 0.08, '#5a3a28'); }
    for (const x of [92.4, 95.8, 99.2]) trestle(bb.g, x, ZT - 0.45, ZT + 0.45, 1.18);
    bb.g.box(B.x - 1.1, 2.3, 4.93, B.x + 1.1, 2.82, 5.0, '#2a1208');
    deck.sign(['THE BELLOW', 'twenty metres of tube'], { at: [B.x, 2.56, 4.91], n: [0, -1], w: 2.1, h: 0.48, style: 'board', ground: '#2a1208', ink: '#ffc060', font: 'serif', font2: 'italic', head: true });
    players.push({ p: [90.0, 0, ZT], yaw: Math.PI / 2, color: '#c8381f' });
    // a rope on posts to keep the crowd off it, and a slate to say so
    const zr = 3.3;
    for (let x = 86; x <= 108.1; x += 2.75) bb.g.cyl(x, 0, zr, 0.04, 0.035, 0.95, 6, BRASS2).blob(x, 0.97, zr, 0.06, 0, BRASS, { emit: 0.2 });
    for (let x = 86; x < 108; x += 2.75) bb.g.tube(spline([[x, 0.88, zr], [x + 1.375, 0.74, zr], [x + 2.75, 0.88, zr]], 0.25), 0.018, 4, VERM);
    slate(deck, bb.g, ['STAND WELL', 'BACK'], { at: [88.2, 0.75, zr - 0.06], d: [0, -1], w: 0.6, h: 0.36, px: 180 });
  }
  yield 'din: the bellow';
  const sA = slideA.mesh(deck.litDouble, deck.frame), sC = slideC.mesh(deck.litDouble, deck.frame), bm = bat.mesh(deck.lit, deck.frame);
  for (const m of [sA, sC]) { m.frustumCulled = false; deck.group.add(m); }
  deck.group.add(bm);
  const baton = pivot(deck.frame, bm, BP[0], BP[2], BP[1]);
  const kidMeshes = [];
  for (const m of instances(figureGeo(SKIN[2], 'child'), deck.walk, kids, { frame: deck.frame, walk: true })) { m.frustumCulled = false; deck.group.add(m); kidMeshes.push(m); }
  deck.people(players);
  return { sA, sC, kidMeshes, baton, horns, count: players.length };
}

// ---------------------------------------------------------------- words in the street
// a placard on a stick, held up: its board's middle at c, facing n [nx, nz]
function placard(deck, g, c, n, lines, o = {}) {
  const l = Math.hypot(n[0], n[1]), nx = n[0] / l, nz = n[1] / l, w = o.w || 0.9, h = o.h || 0.55, rx = nz, rz = -nx;
  g.tube([[c[0] + nx * 0.03, c[1] - 1.05, c[2] + nz * 0.03], [c[0] + nx * 0.03, c[1] + h / 2 - 0.05, c[2] + nz * 0.03]], 0.018, 4, '#7a5234');
  g.quad([c[0] - rx * w / 2 + nx * 0.012, c[1] - h / 2, c[2] - rz * w / 2 + nz * 0.012], [c[0] + rx * w / 2 + nx * 0.012, c[1] - h / 2, c[2] + rz * w / 2 + nz * 0.012],
    [c[0] + rx * w / 2 + nx * 0.012, c[1] + h / 2, c[2] + rz * w / 2 + nz * 0.012], [c[0] - rx * w / 2 + nx * 0.012, c[1] + h / 2, c[2] - rz * w / 2 + nz * 0.012], o.edge || '#3a2418');
  g.quad([c[0] + rx * w / 2, c[1] - h / 2, c[2] + rz * w / 2], [c[0] - rx * w / 2, c[1] - h / 2, c[2] - rz * w / 2], [c[0] - rx * w / 2, c[1] + h / 2, c[2] - rz * w / 2], [c[0] + rx * w / 2, c[1] + h / 2, c[2] + rz * w / 2], o.edge || '#3a2418');
  deck.sign(lines, { at: [c[0] + nx * 0.016, c[1], c[2] + nz * 0.016], n: [nx, nz], w: w - 0.06, h: h - 0.06, style: o.style || 'board', ground: o.ground || '#f2dfb0', ink: o.ink || '#a01e10', font: o.font || 'cond', head: false });
}
function* buildWords(deck, rng) {
  const b = deck.bucket(30, 0, 'words'), g = b.g, c = b.c;
  // the banner across the street, high up, roped to the third galleries
  c.quad([22.0, 11.2, 7.6], [22.0, 11.2, -7.6], [22.0, 13.5, -7.6], [22.0, 13.5, 7.6], VERM);
  c.quad([22.02, 11.05, 7.6], [22.02, 11.05, -7.6], [22.02, 11.25, -7.6], [22.02, 11.25, 7.6], GOLD, 0.4);
  for (const s of [-1, 1]) for (const y of [11.3, 13.4]) g.tube([[22, y, s * 7.6], [22, y + 0.6, s * RZ]], 0.012, 3, '#3a2418');
  deck.sign(['THE DIN', 'never signed the hush'], { at: [21.97, 12.38, 0], n: [-1, 0], w: 9.6, h: 2.0, style: 'board', ground: VERM, ink: '#ffe8b0', font: 'serif', font2: 'italic', head: true });
  // vermilion and gold hung from the ceiling down the street
  for (let x = 9; x < SX1 - 4; x += 12) for (const s of [-1, 1]) if (deck.clear(x, 12, s * 6.5, 3)) deck.put('banner', { p: [x + s * 1.5, SH - 0.05, s * 6.8], yaw: Math.PI / 2, scale: [1.3, 2.3, 1], color: (x / 12 + (s > 0 ? 1 : 0)) % 2 < 1 ? VERM : '#e0a030' });
  // strings of flags across at the second galleries' rails
  for (let x = 6; x < SX1 - 2; x += 8) { if (x > 24 && x < 34) continue; const p = [x, 7.05, 0]; if (deck.clear(p[0], p[1] - 0.3, 0, 1.6) && deck.clear(p[0], p[1] - 0.3, 3, 1.6) && deck.clear(p[0], p[1] - 0.3, -3, 1.6)) for (let j = 0; j < 7; j++) deck.put('bunting', { p: [x, 7.05 - 0.25 * Math.sin(((j + 0.5) / 7) * Math.PI), -RZ + (j + 0.5) * (2 * RZ / 7)], yaw: Math.PI / 2, scale: [0.95, 1.2, 1], color: (j + x / 8) % 2 < 1 ? VERM : GOLD }); }
  yield 'din: banners';
  // the board of sums, on an easel where the flight comes in
  {
    const x = 9.6, z = -2.9, n = norm([-0.92, 0, 0.38]);
    for (const s of [-1, 1]) g.tube([[x + n[2] * s * 0.6 - n[0] * 0.05, 0, z - n[0] * s * 0.6 - n[2] * 0.05], [x + n[2] * s * 0.55, 2.1, z - n[0] * s * 0.55]], 0.025, 4, '#5a3a28');
    g.tube([[x - n[0] * 0.55, 0, z - n[2] * 0.55], [x + n[0] * 0.05, 2.0, z + n[2] * 0.05]], 0.022, 4, '#5a3a28');
    g.box(x - 0.04, 0.58, z - 0.7, x + 0.04, 0.62, z + 0.7, '#5a3a28');
    deck.sign(['WHY THE HORNS ARE LONG', 'This air carries sound 1.8 times as fast,', 'so a tube plays ten semitones sharp.', 'For the old note, 1.8 times the tube.', 'Trombone 2.7 m. Here 4.9.', 'Tuba 5.5 m. Here 10, twice round you.', 'Drums: the size they are anywhere.'],
      { at: [x + n[0] * 0.04, 1.33, z + n[2] * 0.04], n: [n[0], n[2]], w: 1.4, h: 1.42, style: 'paper', ground: '#f2dfb0', ink: '#6a160c', font: 'cond', font2: 'serif', head: true });
  }
  // the complaints box, nailed shut, on a post by the doors; the quiet hour under it
  {
    const x = 6.2, z = 2.8;
    g.box(x - 0.06, 0, z - 0.06, x + 0.06, 2.3, z + 0.06, '#5a2a1c', { skip: 'b' });
    g.box(x - 0.34, 1.3, z - 0.26, x - 0.06, 1.78, z + 0.26, '#3f5a48', { top: '#2f4a38' });
    for (const a of [0.5, -0.5]) { g.at(x - 0.36, 1.54, z, 0); g.rot('x', a); g.box(-0.02, -0.035, -0.34, 0.0, 0.035, 0.34, '#a58a66'); g.pop(); g.pop(); }
    deck.sign('COMPLAINTS', { at: [x - 0.385, 1.69, z], n: [-1, 0], w: 0.46, h: 0.1, style: 'plate', font: 'cond' });
    deck.sign(['QUIET HOUR', '3 TO 4 A.M.', '(TRY IT)'], { at: [x - 0.07, 0.95, z], n: [-1, 0], w: 0.5, h: 0.5, style: 'plate', font: 'cond', head: true });
  }
  // a visitor from the quiet side with a slate, and a local with a placard
  slate(deck, g, ['I CANNOT HEAR', 'MYSELF THINK'], { at: [10.35, 1.4, 2.0], d: [-1, -0.3], w: 0.62, h: 0.38, px: 170 });
  placard(deck, g, [10.95, 2.25, 2.85], [-1, -0.3], ['THAT IS', 'THE IDEA'], { w: 0.8, h: 0.5, ground: '#e0a030', ink: '#3a1208' });
  // just inside, someone who meets the ones who come through the doors
  placard(deck, g, [2.5, 2.3, -2.35], [-1, 0.25], ['COME IN.', 'YOU GET USED TO IT.'], { w: 1.0, h: 0.5, ground: '#fff0c8', ink: '#a01e10' });
  deck.people([{ p: [2.85, 0, -2.45], yaw: -Math.PI / 2 + 0.25, color: '#e0a030' }]);
  // the neighbours, arguing from their galleries, and enjoying it
  placard(deck, g, [56.4, GALS[1] + 1.95, RZ - 0.15], [-0.5, -0.87], ['SOME OF US', 'ARE ON EARLIES'], { w: 1.05, h: 0.6 });
  placard(deck, g, [60.3, GALS[1] + 2.0, RZ - 0.15], [-0.6, -0.8], ['SO ARE WE.', 'COME DOWN.'], { w: 1.0, h: 0.6, ground: VERM, ink: '#fff0c8' });
  slate(deck, g, 'LOUDER', { at: [58.5, GALS[2] + 1.55, RZ - 0.12], d: [-0.5, -0.87], w: 0.7, h: 0.34, px: 160 });
  placard(deck, g, [46.5, GALS[1] + 1.9, -RZ + 0.15], [-0.55, 0.83], ['MORE', 'TUBA'], { w: 0.8, h: 0.55, ground: '#2f6f6a', ink: '#ffe8b0' });
  // a cloth over a rail
  c.quad([26.5, GALS[1] + 1.05, -RZ + 0.1], [30.9, GALS[1] + 1.05, -RZ + 0.1], [30.9, GALS[1] - 0.6, -RZ + 0.1], [26.5, GALS[1] - 0.6, -RZ + 0.1], '#e0a030');
  deck.sign(['QUIET IS A CHOICE.', 'SO IS THIS.'], { at: [28.7, GALS[1] + 0.23, -RZ + 0.13], n: [0, 1], w: 4.0, h: 1.4, style: 'board', ground: '#e0a030', ink: '#5a1408', font: 'serif', head: false });
  yield 'din: words';

  yield 'din: placards';
  // ---- bunting hauled across between the second galleries: its own mesh, slid along the axis by update()
  const q = new Geo({ maxSeg: 8 }), XB = HAUL.x, YB = HAUL.y;
  q.box(XB - 0.01, YB - 0.012, -RZ, XB + 0.01, YB, RZ, '#2a2020');
  for (let z = -RZ + 0.2, i = 0; z < RZ - 0.2; z += 0.42, i++) { const col = [VERM, GOLD, '#2f6f6a', '#e8b84a', '#c8381f'][i % 5]; q.tri([XB, YB, z - 0.19], [XB, YB - 0.55, z], [XB, YB, z + 0.19], col); }
  g.tube([[XB, YB + 0.02, -SZ], [XB, YB + 0.02, SZ]], 0.008, 3, '#3a2c22');          // the line it is hauled along
  for (const s of [-1, 1]) g.cyl(XB, YB - 0.45, s * (RZ + 0.05), 0.04, 0.04, 0.5, 6, '#5a3a28');      // a post at each rail
  const haul = q.mesh(deck.litDouble, deck.frame);
  haul.frustumCulled = false;
  deck.group.add(haul);
  return { haul };
}

// ---------------------------------------------------------------- people
function* buildPeople(deck, rng, dens) {
  const dancers = [], stand = [], sk = (r) => (r < 0.12 ? { child: true } : {});
  const inBand = (x, z) => x > BAND.x0 - 0.6 && x < BAND.x1 && Math.abs(z) < RZ - 0.3;
  const nearHorn = (x, z) => HORNX.some((hx, i) => { for (const s of [-1, 1]) { const fx = hx + (s > 0 ? 0.7 : 0) - 0.9 + 0.6 * (i % 2); if (Math.abs(x - fx) < 1.0 && Math.abs(z - s * 6.05) < 1.1) return true; if (Math.abs(x - (hx + (s > 0 ? 0.7 : 0))) < 0.8 && s * z > 5.2 && s * z < 7.8) return true; } return false; });
  const keep = (x, z) => !inBand(x, z) && !(x > 85 && x < 108.8 && z > 2.9) && !VIG.some((v) => Math.hypot(x - v[0], z - v[1]) < v[2]) && !nearHorn(x, z) && !(Math.abs(x - 9.6) < 1.2 && Math.abs(z + 2.9) < 1.0) && !(Math.abs(x - 6.2) < 0.8 && Math.abs(z - 2.8) < 0.8) && !(Math.abs(x - 10.7) < 0.9 && Math.abs(z - 2.4) < 0.9) && !(x > 51.4 && x < 53.8 && Math.abs(z) < 1.2) && !(Math.abs(x - 2.7) < 0.9 && Math.abs(z + 2.4) < 0.9);
  let t0 = performance.now();
  for (let x = 1.4; x < SX1 - 1; x += 1.1) {
    for (let z = -SZ + 0.6; z < SZ - 0.5; z += 1.1) {
      const px = x + rng.f(-0.4, 0.4), pz = z + rng.f(-0.4, 0.4), arcade = Math.abs(pz) > RZ - 0.1;
      const want = (arcade ? 0.22 : x > 30 && x < 56 ? 0.72 : x > 82 ? 0.45 : 0.6) * dens;
      if (rng() > want || !keep(px, pz) || !deck.clear(px, 1.2, pz, 1.55)) continue;
      const r = rng(), toward = Math.atan2(BAND.x0 - px, -pz * 0.3);
      if (arcade) stand.push({ p: [px, 0, pz], yaw: rng() * TAU, color: rng.pick(DANCE), ...sk(r) });
      else if (r < 0.74) dancers.push({ p: [px, 0, pz], walk: rng.f(0.22, 0.5), color: r < 0.08 ? rng.pick(GREYS) : rng.pick(DANCE), ...sk(r) });
      else stand.push({ p: [px, 0, pz], yaw: toward + rng.f(-0.6, 0.6), color: r > 0.93 ? rng.pick(GREYS) : rng.pick(DANCE), ...sk(r - 0.62) });
    }
    if (performance.now() - t0 > 4) { yield 'din: crowd'; t0 = performance.now(); }
  }
  // those not joining in: asleep on a bench, eating noodles, reading, minding a small child, the visitor and the local
  deck.put('bench', { p: [15.2, 0, -RZ - 1.1], yaw: 0, color: '#2f6f6a' });
  stand.push({ p: [14.8, 0.45, -RZ - 1.15], sit: true, yaw: 0.3, color: '#6d766a' }, { p: [15.7, 0.45, -RZ - 1.15], sit: true, yaw: -0.2, color: '#e0a030' });
  deck.put('chair', { p: [13.6, 0, -RZ - 0.5], yaw: 0.6, color: '#d8402a' }); stand.push({ p: [13.6, 0.48, -RZ - 0.5], sit: true, yaw: 0.6 + Math.PI, color: '#8a8476' });
  deck.put('bowl', { p: [13.75, 0.98, -RZ - 0.3], yaw: 0, color: '#e3ddd0' });
  stand.push({ p: [10.6, 0, 2.0], yaw: -Math.PI / 2 - 0.3, color: '#6d766a' }, { p: [11.3, 0, 2.85], yaw: -Math.PI / 2 - 0.3, color: '#c8381f' });
  // on the galleries: at the rails looking down, in their doorways, one asleep in a chair, one reading
  for (const y of GALS) for (const s of [-1, 1]) {
    for (let x = 2; x < SX1 - 2; x += rng.f(2.2, 5.5)) {
      if (y === 4 && HORNX.some((hx) => Math.abs(x - hx - (s > 0 ? 0.7 : 0)) < 0.9)) continue;
      if (y === 4 && s < 0 && Math.abs(x - 37.4) < 1.6) continue;          // the balcony with the slate
      if (rng() > 0.62 * dens) continue;
      const r = rng();
      stand.push({ p: [x, y, s * (RZ + 0.42 + (r < 0.2 ? 0.6 : 0))], yaw: (s > 0 ? Math.PI : 0) + rng.f(-0.4, 0.4), color: rng() < 0.2 ? rng.pick(GREYS) : rng.pick(DANCE), ...sk(r) });
    }
    deck.walkersAlong({ from: [2, y, s * (SZ - 0.9)], to: [SX1 - 2, y, s * (SZ - 0.9)], n: Math.round(3 * dens), speed: 1.2, rng });
    deck.walkersAlong({ from: [SX1 - 2, y, s * (SZ - 1.3)], to: [2, y, s * (SZ - 1.3)], n: Math.round(3 * dens), speed: 1.3, rng });
  }
  deck.put('armchair', { p: [31.0, GALS[0], -SZ + 0.9], yaw: 0.4, color: '#6f6a58' }); stand.push({ p: [31.0, GALS[0] + 0.44, -SZ + 0.92], sit: true, yaw: 0.4, color: '#5d6a6e' });
  deck.put('chair', { p: [34.2, GALS[0], SZ - 0.9], yaw: Math.PI - 0.5, color: '#2f6f6a' }); stand.push({ p: [34.2, GALS[0] + 0.48, SZ - 0.9], sit: true, yaw: Math.PI - 0.5, color: '#a34b86' });
  // neighbours behind their placards
  stand.push({ p: [56.4, GALS[1], RZ + 0.35], yaw: Math.PI - 0.5, color: '#7b6e5f' }, { p: [60.3, GALS[1], RZ + 0.35], yaw: Math.PI - 0.6, color: '#d8402a' }, { p: [58.5, GALS[2], RZ + 0.4], yaw: Math.PI - 0.5, color: '#a9a99b' }, { p: [46.5, GALS[1], -RZ - 0.35], yaw: -0.55, color: '#2f6f6a' });
  // the one hauling the flags across, and the one paying them out
  stand.push({ p: [HAUL.x, GALS[1], RZ + 0.5], yaw: Math.PI, color: '#e0a030' }, { p: [HAUL.x + 0.3, GALS[1], -RZ - 0.5], yaw: 0, color: '#c8381f' });
  // children racing anti down the street, where they weigh a little less
  for (const z of [-8.6, 8.4]) deck.walkersAlong({ from: [SX1 - 3, 0, z], to: [3, 0, z], n: 3, spread: 0.4, speed: 3.4, child: 1, rng });
  // the standing go to the deck's own crowd (one set of meshes with the band and the shop doorways); the dancers are
  // made here in two lots, the near half of the street and the far, so that neither is a long step. (More lots would
  // be shorter steps, but each is a dozen or so more meshes to draw.)
  deck.people(stand);
  yield 'din: standing';
  const lots = (list, n) => { const a = list.slice().sort((p, q) => p.p[0] - q.p[0]), k = Math.ceil(a.length / n), out = []; for (let i = 0; i < a.length; i += k) out.push(a.slice(i, i + k)); return out; };
  for (const [i, part] of lots(dancers, 2).entries()) {
    for (const m of crowd(part, deck.walk, { frame: deck.frame, bob: 0.13, speed: 1.55, seed: 'din-dancers' + i, cell: 300 })) deck.group.add(m);
    yield 'din: dancers';
  }
  yield 'din: dancers';
  return { dancers: dancers.length, standing: stand.length };
}

// ---------------------------------------------------------------- particular people, where the flight passes
// [x, z, r]: ground kept clear of the crowd for them
const VIG = [[3.2, 1.45, 0.9], [16.4, 8.7, 1.0], [17.6, 8.45, 0.9], [15.3, 9.0, 0.8], [20.8, 4.3, 0.9], [23.5, -3.0, 3.0], [20.9, -0.3, 1.1], [21.9, -0.9, 0.8],
  [30.4, -9.1, 1.2], [31.8, -9.1, 1.2], [33.3, -9.0, 0.9], [35.6, -6.2, 1.4], [30.8, -7.8, 1.0], [32.2, -7.8, 1.0], [40.2, -4.6, 1.2]];
const RING = { x: 23.5, z: -3.0 };
// a point beside (x, z), turned by yaw: [right, up, forward] in the turned frame
const turned = (x, z, yaw, r, y, f) => [x + r * Math.cos(yaw) + f * Math.sin(yaw), y, z - r * Math.sin(yaw) + f * Math.cos(yaw)];
function* buildCharacters(deck, rng) {
  const b = deck.bucket(20, 0, 'folk'), g = b.g, c = b.c, folk = [];
  // just inside the third door, a visitor from the quiet side in a grey coat, slate up: OH.
  folk.push({ p: [3.2, 0, 1.45], yaw: -Math.PI / 2 + 0.35, color: '#8a8476' });
  slate(deck, g, ['OH.'], { at: [2.88, 1.32, 1.36], d: [-1, 0.35], w: 0.36, h: 0.26, px: 220 });
  // a stallholder in a white apron bellowing through a brass speaking trumpet, by a board of prices; green bottles
  {
    const x = 16.4, z = 8.7, yaw = Math.atan2(-0.45, -1);
    folk.push({ p: [x, 0, z], yaw, color: '#f2efe6' });
    const m0 = turned(x, z, yaw, 0, 1.56, 0.16), dir = [Math.sin(yaw), 0.12, Math.cos(yaw)];
    bell(g, m0, norm(dir), 0.55, 0.022, 0.15, BRASS, { rings: 6, sides: 12 });
    slate(deck, g, ['TONIGHT', 'BUNS 0.6', 'TWO IF YOU SING', 'NOODLES 0.4', 'LOUDER ONES 0.5'], { at: [17.6, 1.25, 8.45], d: [-0.45, -1], tilt: 0.1, w: 0.78, h: 0.92, head: true, px: 150 });
    for (const [dx, dz] of [[-0.3, 0.05], [0.3, -0.05]]) g.tube([[17.6 + dx, 0, 8.6 + dz], [17.6 + dx * 0.8, 1.72, 8.5]], 0.02, 4, '#5a3a28');
    g.box(14.95, 0, 8.75, 15.65, 0.32, 9.25, '#7a5234', { top: '#3a2418' });
    for (let i = 0; i < 8; i++) { const bx = 15.05 + (i % 4) * 0.16, bz = 8.86 + Math.floor(i / 4) * 0.22; g.cyl(bx, 0.3, bz, 0.04, 0.04, 0.2, 6, '#2f7a3a', { emit: 0.15 }).cyl(bx, 0.5, bz, 0.04, 0.015, 0.08, 6, '#2f7a3a', { emit: 0.15 }); }
  }
  // a child on someone's shoulders, ear wool in, watching the dancing
  folk.push({ p: [20.8, 0, 4.3], yaw: Math.PI + 0.25, color: '#3a4f7a' });
  for (const m of instances(figureGeo(SKIN[5], 'sit'), deck.walk, [{ p: turned(20.8, 4.3, Math.PI + 0.25, 0, 1.68, -0.1), yaw: Math.PI + 0.25, scale: 0.7, color: '#e8b84a' }], { frame: deck.frame, walk: true })) deck.group.add(m);
  for (const s of [-1, 1]) g.blob(...turned(20.8, 4.33, Math.PI + 0.25, s * 0.075, 2.2, -0.1), 0.035, 0, '#fbf8f0', { lump: 0.3, seed: s + 3 });
  // a ring cleared for one couple, chalked on the floor, with people round it clapping. The couple is its own mesh,
  // turned about the ring's centre by update()
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * TAU, a1 = ((i + 0.6) / 40) * TAU, r0 = 1.5, r1 = 1.6, P = (r, q) => [RING.x + Math.cos(q) * r, 0.008, RING.z + Math.sin(q) * r];
    g.quad(P(r0, a), P(r0, a1), P(r1, a1), P(r1, a), '#f6efe2', 0.6);
  }
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU + 0.2, px = RING.x + Math.cos(a) * 2.1, pz = RING.z + Math.sin(a) * 2.1;
    if (!deck.clear(px, 1.2, pz, 1.3)) continue;
    folk.push({ p: [px, 0, pz], yaw: Math.atan2(RING.x - px, RING.z - pz), color: rng.pick(DANCE), ...(i % 5 === 2 ? { child: true } : {}) });
  }
  const couple = [];
  const pair = [{ p: [RING.x - 0.27, 0, RING.z], yaw: Math.PI / 2, color: '#d8402a' }, { p: [RING.x + 0.27, 0, RING.z], yaw: -Math.PI / 2, color: '#1e1e22' }];
  for (const [i, it] of pair.entries()) for (const m of instances(figureGeo(SKIN[i ? 3 : 1], 'stand'), deck.walk, [it], { frame: deck.frame, walk: true })) {
    m.frustumCulled = false; deck.group.add(m); couple.push(pivot(deck.frame, m, RING.x, RING.z));
  }
  yield 'din: the couple';
  // a row of old women on chairs outside a door, keeping score
  [30.0, 30.7, 31.4, 32.1].forEach((x, i) => {
    deck.put('chair', { p: [x, 0, -9.1], yaw: Math.PI, color: ['#2f6f6a', '#7a2a24', '#3a3448', '#c9a05a'][i] });
    folk.push({ p: [x, 0.48, -9.1], sit: true, yaw: 0.15 * (i - 1.5), color: ['#2a2a30', '#3a3448', '#4a3a3a', '#5a5a66'][i] });
  });
  slate(deck, g, ['SCORES', 'TROMBONES 7', 'TUBAS 9', 'HERALDS 6', 'CONDUCTOR 4'], { at: [33.2, 1.0, -8.95], d: [-0.4, 1], tilt: 0.14, w: 0.7, h: 0.88, head: true, px: 150 });
  for (const dx of [-0.28, 0.28]) g.tube([[33.2 + dx, 0, -8.85], [33.2 + dx * 0.8, 1.5, -9.05]], 0.02, 4, '#5a3a28');
  // asleep through all of it in a deck chair, wool in his ears and a newspaper over his face
  {
    const x = 35.6, z = -6.2, yaw = -0.64, P = (r, y, f) => turned(x, z, yaw, r, y, f);
    for (const s of [-1, 1]) {
      g.tube([P(s * 0.3, 0, -0.62), P(s * 0.3, 1.0, -0.42)], 0.02, 4, '#a07a50');
      g.tube([P(s * 0.3, 0, 0.45), P(s * 0.3, 0.38, 0.22)], 0.02, 4, '#a07a50');
      g.tube([P(s * 0.3, 0.38, 0.4), P(s * 0.3, 0.38, -0.2)], 0.018, 4, '#a07a50');
    }
    for (let i = 0; i < 6; i++) {
      const r0 = -0.28 + i * 0.0933, r1 = r0 + 0.0933, col = i % 2 ? '#f2e6cc' : '#2f6f6a';
      const S = [[0.36, 0.42], [0.22, 0.05], [0.25, -0.2], [0.98, -0.44]];
      for (let k = 0; k < 3; k++) c.quad(P(r0, S[k][0], S[k][1]), P(r1, S[k][0], S[k][1]), P(r1, S[k + 1][0], S[k + 1][1]), P(r0, S[k + 1][0], S[k + 1][1]), col);
    }
    folk.push({ p: [x, 0.3, z], sit: true, yaw, color: '#7b6e5f' });
    c.quad(P(-0.2, 1.06, 0.12), P(0.2, 1.06, 0.12), P(0.2, 1.3, 0.04), P(-0.2, 1.3, 0.04), '#e9e4d6', 0.1);
    for (const s of [-1, 1]) g.blob(...P(s * 0.1, 1.17, -0.04), 0.035, 0, '#fbf8f0');
    slate(deck, g, ['WAKE ME', 'FOR THE BELLOW'], { at: P(0.55, 0.22, 0.42), d: [Math.sin(yaw), Math.cos(yaw)], tilt: 0.35, w: 0.5, h: 0.3, px: 200 });
  }
  // on the first gallery, someone in nightclothes holding out a slate; the neighbour beside them, delighted
  folk.push({ p: [37.0, GALS[0], -(RZ + 0.38)], yaw: 0, color: '#dfe3ee' }, { p: [37.95, GALS[0], -(RZ + 0.3)], yaw: -0.55, color: '#e8b84a' });
  slate(deck, g, ['KEEP IT', 'DOWN'], { at: [37.0, GALS[0] + 1.42, -RZ + 0.02], d: [0, 1], tilt: -0.1, w: 0.82, h: 0.5, font: 'cond', px: 200 });
  g.tube([[38.1, GALS[0] + 0.9, -RZ - 0.1], [38.15, GALS[0] + 1.9, -RZ + 0.05]], 0.01, 3, '#5a3a28');
  c.tri([38.15, GALS[0] + 1.9, -RZ + 0.05], [38.15, GALS[0] + 1.62, -RZ + 0.05], [38.55, GALS[0] + 1.76, -RZ + 0.1], VERM);
  deck.people(folk);
  yield 'din: particular people';
  return { couple };
}

// ---------------------------------------------------------------- the world
// the slides' tune: a position (0 first .. 6 seventh) for every half second, one part for each rank of trombones
const TUNE_A = [0, 0, 3, 3, 1, 1, 4, 2, 0, 0, 5, 3, 6, 4, 2, 0];
const TUNE_C = [6, 6, 4, 4, 5, 3, 1, 1, 6, 6, 2, 2, 4, 3, 0, 1];
const slideAt = (tune, t, off) => {
  const b = t * 2 + off, i = Math.floor(b), f = b - i, n = tune.length;
  const a = tune[((i - 1) % n + n) % n], c = tune[(i % n + n) % n];
  return 0.177 * lerp(a, c, smoothstep(0, 0.16, f));
};
const hex = (a, b, t) => { const c = mixc(a, b, t); return '#' + new Color(c[0], c[1], c[2]).getHexString(); };

export const sloeHorns = {
  id: 'sloe-horns',
  title: 'Behind three felt doors', drum: 'Sloe', row: 'Hedge Row', kind: 'a wood drum', light: 8.7,
  line: 'I told you Sloe was the quiet drum. It has two hundred million people in it and some of them play the horn. Behind three felt doors is a street that never signed the hush. I heard about it by slate.',
  tone: '#d8402a', source: 'habitat-design.md (heliox), sorrel.md (the flutes and the organ), open-drums.md (Kinds of open drum), wander-year.md (Day 22)',
  sound: { root: 46, scale: 'mixo', pad: 0.7, air: 0.1, hum: 0.2, crowd: 0.9, bells: 0.6, bright: 0.85 },
  *build(ctx) {
    const frame = makeFrame(140 * DEG, 2210, deckRadius(44));          // deck 44: 2,828 m from the axis, 0.94 g
    const rng = makeRng('sloe-horns'), dens = ctx.density || 1, dbg = /debug/.test(location.search);
    // down the felt corridor to the slate in the floor; through three doors as they open; low among the dancers past
    // the stalls; up between the long horns; over the band; past the neighbours' placards; into the Bellow's bell
    const path = makePath([
      { t: 0, p: [-23.5, 1.6, 0] },
      { t: 3, p: [-20.5, 1.6, 0], look: [-15, 1.25, 0], fov: 54 },
      { t: 6, p: [-17.4, 1.58, 0], look: [-12.5, 1.4, 0], fov: 54 },
      { t: 8.6, p: [-13.6, 1.62, 0], look: [-7.6, 1.55, 0] },
      { t: 11.4, p: [-9.9, 1.62, 0], look: [-3.8, 1.6, 0] },
      { t: 14.2, p: [-5.6, 1.65, 0], look: [1, 1.8, 0], fov: 56 },
      { t: 17.5, p: [0.4, 1.7, 0], look: [9, 2.3, 0.4], fov: 62 },
      { t: 20.5, p: [6, 1.85, 0.8], look: [13.5, 2.2, 4], fov: 64 },
      { t: 23.5, p: [12.5, 1.9, 3.4], look: [18.6, 1.9, 8.3] },
      { t: 26.5, p: [19.5, 2.3, 1.5], look: [25.3, 0.9, -3.4] },
      { t: 29.5, p: [27.6, 2.0, -2.5], look: [33.2, 1.3, -8.4] },
      { t: 32.5, p: [33.4, 2.15, -3.5], look: [37.4, 4.2, -9.6] },
      { t: 35.5, p: [38.8, 2.0, -2.6], look: [42.2, 3.2, -8.4] },
      { t: 38.5, p: [47.6, 1.9, 3.0], look: [53.2, 1.9, 0.3] },
      { t: 41, p: [53.8, 1.8, 1.6], look: [59.6, 1.6, -0.8] },
      { t: 43.5, p: [58.3, 1.72, 0.2], look: [64.5, 1.6, -1.9] },
      { t: 46, p: [63, 1.72, 0], look: [69, 1.8, 2.1] },
      { t: 48.5, p: [67.8, 1.72, -0.2], look: [73.8, 2.2, -1.9] },
      { t: 51, p: [73.4, 1.8, -0.7], look: [79.6, 1.9, -3.0] },
      { t: 53.5, p: [79.5, 2.1, -2.6], look: [86.8, 1.9, 3.8] },
      { t: 56, p: [86.5, 2.5, -3.4], look: [94, 2.3, 5.6] },
      { t: 58.5, p: [94, 3.1, -3.6], look: [101, 3.5, 6] },
      { t: 61, p: [100.4, 3.9, -2.3], look: [104.3, 4.2, 6] },
      { t: 63.2, p: [103.85, 4.2, 2.8], look: [104, 4.2, 10.2] },
      { t: 64.4, p: [104, 4.2, 4.3], look: [104, 4.2, 11.6] },
    ], { frame, entryRadius: 0.75, exitRadius: 1.1 });
    yield 'din: flight';
    const deck = makeDeck(ctx, { frame, near: path.points(0.5), seed: 'sloe-horns', palette: LOUD, detail: 40,
      light: { level: 0.9, lamp: HOTLAMP, ambUp: '#8a9488', ambDown: '#5a625b', ambPower: 1, haze: '#3a403a', hazeDensity: 0.002 },
      floor: { shine: 0.9, wear: 0.6, lampGlow: 1.7 } });
    const scene = new Scene();
    yield 'din: deck';

    const doors = yield* buildQuiet(deck, rng);
    // light that comes through each door as it opens
    const spill = [
      { min: [-19, -0.5, -CW], max: [DOORS[0].x, 2.6, CW], color: '#efe2c4', power: 0.3, soft: 1.6, side: 0.7, under: 0.7 },
      { min: [-13, -0.5, -1.4], max: [DOORS[1].x, 2.6, 1.4], color: '#ff9a5a', power: 0.55, soft: 1.8, side: 0.7, under: 0.7 },
      { min: [-6, -0.5, -1.6], max: [DOORS[2].x, 2.6, 1.6], color: '#ffa050', power: 1.3, soft: 2.2, side: 0.75, under: 0.7 },
    ].map((z) => ({ z, i: deck.zone({ ...z, power: 0 }) }));
    const rows = yield* buildStreet(deck, rng);
    const band = yield* buildBand(deck, rng);
    const words = yield* buildWords(deck, rng);
    const folk = yield* buildPeople(deck, rng, dens);
    const chars = yield* buildCharacters(deck, rng);
    yield* finish(deck);
    scene.add(deck.group);
    for (const d of doors) for (const l of d.leaves) doorWords(deck, l);
    for (const d of doors) d.open(0);
    yield 'din: door words';
    if (dbg) console.log(`[din] ${band.count} in the band, ${folk.dancers} dancing, ${folk.standing} standing, ${rows.length} rows of fronts; long horns ${band.horns.map((h) => h.toFixed(2)).join(' ')} m`);

    const look = { exposure: 1.9, bloom: 0.3, threshold: 0.9, saturation: 0.9, contrast: 1.04, vignette: 0.45 };
    const eye = new Vector3(), off = new Vector3(), rot = new Matrix4(), rz = new Matrix4();
    const dA = new Vector3(-Math.cos(TILT_A), Math.sin(TILT_A), 0), dC = new Vector3(-Math.cos(TILT_C), Math.sin(TILT_C), 0);
    // when each door opens: [from, to] seconds (each heavier than the last, so slower)
    const OPEN = [[4.2, 6.4], [8.8, 11.0], [12.6, 15.6]];
    let lastAmb = -1;
    const update = (t, dt, camera) => {
      frame.local(camera.position, eye);
      for (let i = 0; i < 3; i++) {
        const a = smoothstep(OPEN[i][0], OPEN[i][1], t);
        doors[i].open(a);
        deck.rig.setZone(spill[i].i, { ...spill[i].z, power: spill[i].z.power * a });
      }
      // the eye opens on the quiet side and closes down for the lamps of the street
      const q = smoothstep(-6, 9, eye.x), red = smoothstep(-9.5, -4, eye.x) * (1 - q);
      look.exposure = 1.95 - 0.9 * q;
      look.saturation = 0.88 + 0.1 * q + 0.08 * red;
      look.bloom = 0.22 + 0.05 * q;
      const k = Math.round(q * 40 + red * 7);
      if (k !== lastAmb) {
        lastAmb = k;
        deck.rig.set({ ambUp: hex(hex('#8a9488', '#b07a60', red), '#a08470', q), ambDown: hex(hex('#5a625b', '#6a3a2c', red), '#4a3c34', q), ambPower: 1 + 0.1 * q, haze: hex('#3a403a', '#4a3428', q), hazeDensity: 0.002 + 0.004 * q });
      }
      if (eye.x > 20) {
        // the slides, a rank at a time; the children run along with theirs
        const eA = slideAt(TUNE_A, t, 0), eC = slideAt(TUNE_C, t, 0.25);
        frame.dir(RANKS.A.x, dA.x * eA, dA.y * eA, 0, off); band.sA.position.copy(off);
        for (const m of band.kidMeshes) m.position.copy(off);
        frame.dir(RANKS.C.x, dC.x * eC, dC.y * eC, 0, off); band.sC.position.copy(off);
        // the conductor, beating four
        const ph = t * 2.1 * Math.PI, beat = (t * 2.1) % 4;
        rot.makeRotationZ(0.35 * Math.sin(ph) - 0.15);
        rz.makeRotationX((beat < 2 ? 0.45 : -0.45) * Math.sin(ph * 0.5));
        band.baton.set(rot.multiply(rz));
      }
      // the flags hauled across at the second galleries
      const h = smoothstep(14, 29, t);
      frame.dir(HAUL.x, 0, 0, -2 * RZ * (1 - h), off); words.haul.position.copy(off);
      // the couple in the ring, turning about its middle, a little bounce on every beat
      if (eye.x > 0 && eye.x < 45) { rot.makeRotationY(-t * 2.1).setPosition(0, 0.05 * Math.abs(Math.sin(t * Math.PI * 2.1)), 0); for (const p of chars.couple) p.set(rot); }
    };
    update(0, 0, { position: path.entry.pos });
    return { scene, path, deck, near: 0.1, far: 600, look, portal: { rim: false, mist: '#ffb070', openFor: 10 }, update };
  },
};
