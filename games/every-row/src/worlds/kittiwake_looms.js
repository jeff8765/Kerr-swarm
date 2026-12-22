// Kittiwake, Gull Row: the Long Shed, on deck 27, on the night shift. Kittiwake makes wing-sleeves and "the whole drum
// flies" (docs/wander-year.md, Day 60; the Kittiwake entry in games/three-nights/src/15-canon.js: Sleeve Street, the
// palette "Feather grey", the motto "Aim wide"). The sleeve is feather grey outside and every colour in its lining
// (kittiwake_fin_yard.js). This is where the cloth for both is woven: a thousand looms on a Low deck, minded by people
// most of whom have never been up to the flying hall and do not mean to go.
//
// The shed. 64 ranks of looms, one every 3 m spinward, each cut in two by the main aisle that runs spinward down the
// middle; eight looms each side of the aisle, 2.6 m apart along the axis. At rank 18 a cross aisle runs from the main
// aisle to the side wall, where the cloth hoist goes up (its looms on that side, and the last loom either side of it,
// are not there): 1,014 looms. A weaver minds a set of four, so about 254 weavers are on the floor tonight; with the
// tacklers who mend the looms, the doffers, the carriers, the sweepers and the tea trolley, a shift is about 540, and
// four shifts are the 2,160 on the tally board by the hoist (212 who have been up, 1,946 who have not bothered, and 2
// who will not say). The looms are driven by belts from line shafts that run along the axis over each rank. Every loom
// has its own strip lamp over its cloth; the aisles have a few cool lamps and the rest of the shed is left in the blue
// of the night lamps, so the floor is a field of lit strips of cloth: greys and whites for sleeves' outsides (graded,
// pinstriped, barred, a white with the black tip of a kittiwake's wing) and the colours of birds for linings
// (kingfisher shot blue and green, jay barred, goldfinch chevrons, a robin graded to brown). Every loom has its
// pattern card clipped to the frame.
//
// The flight: close on the loom at the aisle end of rank 12, low enough to see the reed beat up and the weft go in;
// up the alley at its end to the height of the lamps, and out over the looms, looking spinward along the field as it
// climbs the floor and goes in under the ceiling; down into the alley in front of rank 18, at the height of the looms,
// past a weaver's board; out across the main aisle through the middle of the tea break; down the cross aisle past the
// weavers of rank 19 (a reader, a child with somebody's supper, two talking across the clatter, a tackler under a
// stopped loom, an old hand showing a new one a knot) and the clubs' board; in at the hoist's door, and up the shaft
// behind the bolts to the lit opening for the Fin Yards (the next world, kittiwake_fin_yard.js, begins in Sleeve Street).
//
// Drawn for the eye, not as it is: the opening loom draws the pick it is laying as a bright streak, from the box to the
// shuttle and on until the reed beats it in, so that the crossing shows in a still picture (a real weft is a thread a
// third of a millimetre thick, and it lies in the shed behind the reed: the streak is lifted to ride along the top of
// the reed's cap, 22 cm above where the thread really goes, because from the front the reed hides the shed). Every
// other loom near the flight draws its pick in the weft's own colour, unlit, down in the shed where it belongs.
//
// The sums. Deck 27 is 2,896 m from the axis and the drum turns at w = 0.0572 rad/s, so the floor weighs g = w^2 r =
// 9.48 m/s^2 (0.966 g) and moves at V = w r = 165.7 m/s.
//   - Every loom is set so that its shuttle flies along the axis. The push of the drum on anything moving is -2 w x v,
//     and w lies along the axis, so a thing moving along the axis feels nothing of it: thrown that way the shuttle flies
//     as it would on a planet, both ways. Thrown round the drum at u = 12 m/s it would weigh (1 + u/V)^2 = 1.150 of
//     itself going spinward and (1 - u/V)^2 = 0.860 coming back. It is 0.163 s from box to box (1.96 m), in which
//     anything falls 12.6 cm, so going spinward it would come in 1.9 cm low and coming back 1.8 cm high: about 2 cm
//     either way, which is the depth of the box's mouth. A plate by the hoist says so.
//   - The looms run at 150 to 160 picks a minute (2.6 a second): the shuttle is in the air for 0.42 of each pick, and
//     the sley is back, out of its way, for that part of the turn. The cloth is woven at 11 picks to the centimetre,
//     so it creeps onto the roller at 2.4 mm a second: 15 cm in the flight, and visible close to.
//   - How far you can see across the ranks. The ceiling is 3 m up. A line of sight from an eye h up to something y up
//     d away clears the ceiling only while the curve has not brought the ceiling down across it. From 2.36 m up (the
//     flight over the looms, under the line shafts) the ceiling's own horizon is sqrt(2 r 0.64) = 61 m off; lamps 2 m
//     up go in under it at 138 m, the cloth (1 m up) at 169 m, and the floor at 193 m. The flight looks spinward from
//     rank 13 to rank 16, 150 to 158 m from the far wall, so the strips climb toward the ceiling lamps and the last
//     few ranks and the foot of the far wall are left in a thin dark slot under the ceiling (sums.py, vis2.py).
//   - A dropped pirn falls a metre in 0.46 s and lands w g t^3 / 3 = 1.8 cm anti of plumb: weavers do not notice.
//   - The line shafts run along the axis too: a shaft with its axle along the drum's own axis is turned with the drum
//     about the axis it already has, so its bearings feel no twist from the drum's turning. A shaft laid crosswise at
//     their speed would push its bearings up and down once a turn.
//   - A bolt in the hoist rises at 0.45 m/s; the drum pushes it spinward at 2 w v = 0.05 m/s^2, half a percent of its
//     weight, and the cage's guides take it. The flight climbs at 0.9 m/s: 0.1 m/s^2.
//
// Invented here (the docs give Kittiwake its trade, its flying, Sleeve Street, the feather grey palette and the motto "Aim
// wide", and nothing about where or how the cloth is made):
//   - the Long Shed itself: its deck (27), size, the 1,014 looms, their kind (an old shuttle loom with a sley, two
//     shafts, picking sticks, a belt from a line shaft), the ranks and aisles, the strip lamp on each loom, the blue
//     night lamps, the line shafts, beams, pipes and trays, the overhead line and the cloth hoist to the Fin Yards
//   - the cloths: their patterns and the birds they are named for, the pattern cards
//   - the night shift and its numbers: a weaver to four looms, 540 a shift, four shifts, the tally board's figures
//     (from the brief) and its last line, the tacklers, the doffers, the tea trolley
//   - every notice, board and slate, the clubs (darts, a choir, a spinball eleven, tub gardening, a walking club, chess
//     by slate), the works outing, the "days since a shuttle flew" board, the pools coupon, the rota, the cartoon of the
//     day shift, the photographs and drawings, and the rule against sleeping on the bolts
//   - the people the flight passes: the reader and her book (The Long Way Round), the child with somebody's supper,
//     the two who talk in signs of their own, the tackler under the stopped loom, the old hand and the new one, the
//     sleeper, the card game and the one holding forth at the tea break, the hoist's keeper and Low Decks News
//   - the Long Shed Eleven and its fixtures (the Dye House, Spool Row, the Day Shift), the Dye House on deck 28, and
//     the hoist's way up through decks 28 and 29 to the Fin Yards' landing in Sleeve Street
import {
  Scene, Mesh, BufferGeometry, InstancedBufferGeometry, InstancedBufferAttribute, Float32BufferAttribute, Uint8BufferAttribute,
  ShaderMaterial, Vector3, DoubleSide, Sphere,
} from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius } from '../kit/drum.js';
import { makeDeck, finish, PALETTES } from '../kit/deck.js';
import { Geo, rgb, shade, mixc } from '../kit/geo.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG, litMaterial } from '../kit/mats.js';
import { makeFolkKit } from '../kit/human.js';
import { CLOTH } from '../kit/folk.js';
import { makeRng, smoothstep } from '../core/rng.js';


// ---------------------------------------------------------------- the plan, in the frame of deck 27 (y = 0 is its floor)
const H = 3;                                // floor to ceiling
const NR = 64, PX = 3.0, XR0 = 8;          // ranks, their pitch spinward, the first rank's line
const NK = 8, PZ = 2.6, AW = 2.2;          // looms each side of the aisle, their pitch along the axis, the aisle's half width
const Z1 = AW + 1.25;                       // the middle of the first loom from the aisle
const ZW = Z1 + (NK - 1) * PZ + 1.25 + 1.6; // the side walls
const XEND = XR0 + (NR - 1) * PX + 6.2;     // the far wall
const rankX = (j) => XR0 + j * PX;
const colZ = (s, k) => s * (Z1 + k * PZ);
const J0 = 11;                              // the rank of the loom the flight begins on (rank 12 on its plate)
const JC = 17;                              // the cross aisle: rank 18 (on its plate) is not there on the -z side
const XA = rankX(JC) - 1.54;                // the middle of the alley in front of rank 18 on the +z side
const XC = rankX(JC) - 0.04;                // the middle of the cross aisle
const XD = XC - 0.6;                        // the hoist's door, in the side wall at z = -ZW
const XL = XC + 1.04;                       // the overhead line the bolts ride down the cross aisle
const RAILY = 2.74;
const LAMP = [-1.12, 1.98];                 // a loom's strip lamp, in the loom's own x and y
const LIFT = 0.05;                          // how far each shaft lifts
const TOP = 9.9;                            // the hoist shaft's opening at the top, for the Fin Yards
/** is there a loom at rank j, side s, place k? (not in the cross aisle, nor the last either side of it) */
const hasLoom = (j, s, k) => !(s < 0 && (j === JC || (k === NK - 1 && Math.abs(j - JC) === 1)));

// the paint on the loom frames: mostly the shed's slate, some older
const PAINTS = ['#3b4a5c', '#3b4a5c', '#34404f', '#46564c', '#2a2d33', '#4a3630', '#525c66'];
const IRON = '#ffffff', WOOD = '#4a3a2e', WOOD2 = '#5e4a38', STEEL = '#8d949c', LEATHER = '#4a3326';
// the cloths: [name, warp, weft, trim, pattern, repeat (m)]. Patterns: 0 plain twill, 1 bars, 2 pinstripe, 3 chevrons,
// 4 graded across the width, 5 a white with a black tip and its mirrors, 6 shot (warp and weft of two colours, so the
// cloth changes as you move), 7 barred like a feather. Outsides first (greys and whites), then linings.
const OUTSIDES = [
  ['grey to slate', '#d3d9df', '#4f5b68', '#2a3038', 4, 0.1],
  ['feather grey', '#b4bec9', '#a3adb8', '#8d99a8', 0, 0.1],
  ['gull pinstripe', '#8d99a8', '#e6eaee', '#5e6b78', 2, 0.032],
  ['kittiwake tip', '#f1f3f4', '#aab4be', '#1b1d20', 5, 0.2],
  ['herring barred', '#d6dde6', '#7d8a99', '#5e6b78', 7, 0.045],
  ['storm', '#7d8a99', '#5e6b78', '#c3ccd6', 1, 0.07],
  ['slate twill', '#5e6b78', '#3d4855', '#aab4c0', 0, 0.1],
];
const LININGS = [
  ['kingfisher shot', '#1d74b8', '#21a58c', '#0f3c5a', 6, 0.1],
  ['kingfisher breast', '#d9772b', '#f0b25a', '#7a3a1a', 1, 0.1],
  ['jay barred', '#3b6fb8', '#16181b', '#e8eef4', 7, 0.035],
  ['goldfinch', '#e3bd34', '#1b1d20', '#c8403a', 3, 0.14],
  ['puffin', '#e2603e', '#f2c14e', '#4a5663', 1, 0.09],
  ['mallard shot', '#1f6b4a', '#4b3a8a', '#d6dde6', 6, 0.1],
  ['teal speculum', '#2f9e96', '#f4f1ea', '#1b1d20', 3, 0.11],
  ['bullfinch', '#d0706a', '#7d8a99', '#2a2d33', 4, 0.1],
  ['robin', '#e07a40', '#8a7a68', '#f1e6d6', 4, 0.1],
  ['starling shot', '#3d2a5a', '#2f7a52', '#e9e0b0', 6, 0.1],
  ['jay pink', '#cf9a8c', '#bd8679', '#f4ece6', 2, 0.05],
  ['wagtail', '#e8d45a', '#5e6b78', '#f4f1ea', 7, 0.06],
];
const CLOTHS = [...OUTSIDES, ...LININGS];
// the feather colours the kit's other things are painted in (skeps, mugs, bolts on the rack)
const FEATHERS = ['#e8563a', '#f2c14e', '#2f9e96', '#3f6fc0', '#ef8a2c', '#a34b86', '#6cc0dc', '#d93a5a', '#7bc47f'];

// ---------------------------------------------------------------- the loom
// Modelled once at the origin: x spinward (the warp runs from the beam at +x to the cloth at -x, where the weaver
// stands), z along the axis (the shuttle's way), y up. Each part says how it moves (motion) and what it is (kind):
//   motion 0 still, 1 shaft A, 2 shaft B, 3 the sley, 4 the shuttle, 8 / 9 the picking sticks at +z / -z,
//          12 the loom's pulley, 13 the line shaft's pulley
//   kind   0 painted or plain, 1 cloth, 2 / 3 the warp ends on shaft A / B, 4 belt, 5 lamp, 6 wires (heddles, reed), 7 warp on the beam
// The frame is drawn white and tinted with the loom's paint (a face's tint weight says how far).
const SLEY_PIVOT = [-0.5, 0.06];
function part(list, motion, kind, fn, sfn) { const g = new Geo(); fn(g); list.push({ g, motion, kind, sfn }); }
function mergeParts(list) {
  let n = 0;
  for (const p of list) n += p.g.pos.length / 3;
  const pos = new Float32Array(n * 3), nrm = new Float32Array(n * 3), col = new Uint8Array(n * 4), emit = new Float32Array(n), role = new Float32Array(n * 2);
  let o = 0;
  for (const p of list) {
    const k = p.g.pos.length / 3;
    pos.set(p.g.pos, o * 3); nrm.set(p.g.nrm, o * 3); col.set(p.g.col.map((v) => Math.round(v)), o * 4);
    for (let i = 0; i < k; i++) {
      const x = p.g.pos[i * 3], y = p.g.pos[i * 3 + 1], z = p.g.pos[i * 3 + 2];
      emit[o + i] = p.sfn ? p.sfn(x, y, z) : p.g.emit[i];
      role[(o + i) * 2] = typeof p.motion === 'function' ? p.motion(x, y, z) : p.motion;
      role[(o + i) * 2 + 1] = p.kind;
    }
    o += k;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nrm, 3));
  g.setAttribute('aCol', new Uint8BufferAttribute(col, 4, true));
  g.setAttribute('aEmit', new Float32BufferAttribute(emit, 1));
  g.setAttribute('aRole', new Float32BufferAttribute(role, 2));
  return g;
}
// where on the cloth a point is, in metres from the fell (the edge being woven): along the top, then down the front
const clothS = (x, y) => (y > 0.96 && x > -0.895 ? -0.46 - x : 0.43 + (1.045 - y) + (y < 0.62 ? (0.62 - y) * 0.6 : 0));
// a cylinder lying along z: centre (x, y), radius, from z0 to z1
const roll = (g, x, y, r, z0, z1, n, c, o = {}) => { g.at(x, y, z0, 0).rot('x', Math.PI / 2).cyl(0, 0, 0, r, r, z1 - z0, n, c, { smooth: true, cap: o.cap !== false, base: o.cap !== false }).pop().pop(); };

function loomGeo(near) {
  const L = [];
  // the frame: two sides, the breast beam, the back rest, the arch and top rail that carry the shafts
  part(L, 0, 0, (g) => {
    g.tint(1);
    for (const s of [-1, 1]) {
      const z0 = s * 1.12 - 0.025, z1 = s * 1.12 + 0.025;
      if (!near) { g.box(-0.86, 0, z0, 0.82, 1.03, z1, IRON, { skip: 'b' }); continue; }
      g.box(-0.86, 0, z0, -0.78, 1.02, z1, IRON, { skip: 'b' });
      g.box(0.74, 0, z0, 0.82, 1.2, z1, IRON, { skip: 'b' });
      g.box(-0.86, 0.1, z0, 0.82, 0.17, z1, IRON);
      g.box(-0.82, 0.96, z0, 0.78, 1.03, z1, IRON);
      if (near) { g.box(0.16, 1.0, z0, 0.24, 1.66, z1, IRON); g.box(-0.3, 0.17, z0, -0.24, 0.96, z1, IRON); }
    }
    if (near) g.box(0.13, 1.6, -1.15, 0.27, 1.68, 1.15, IRON);
    g.tint(0);
    g.box(-0.9, 0.98, -1.14, -0.8, 1.045, 1.14, WOOD);                       // the breast beam
    if (near) roll(g, 0.8, 1.1, 0.03, -1.12, 1.12, 6, STEEL);                // the back rest
    if (near) roll(g, -0.7, 0.5, 0.05, -1.12, 1.12, 6, STEEL, { cap: false });
  });
  // the cloth: from the fell over the breast beam and down to the roller; and the cloth already wound on the roller
  part(L, 0, 1, (g) => {
    g.quad([-0.46, 0.975, 0.8], [-0.46, 0.975, -0.8], [-0.895, 1.047, -0.8], [-0.895, 1.047, 0.8], '#ffffff');
    g.quad([-0.905, 1.04, 0.8], [-0.905, 1.04, -0.8], [-0.905, 0.62, -0.8], [-0.905, 0.62, 0.8], '#ffffff');
    g.quad([-0.905, 0.62, 0.8], [-0.905, 0.62, -0.8], [-0.82, 0.5, -0.8], [-0.82, 0.5, 0.8], '#ffffff');
  }, (x, y) => clothS(x, y));
  part(L, 0, 1, (g) => roll(g, -0.7, 0.5, near ? 0.11 : 0.1, -0.8, 0.8, near ? 10 : 5, '#ffffff', { cap: near }), () => 1.2);
  // the warp: wound on its beam, up to the back rest, and from there in two sheets through the shafts to the fell
  part(L, 0, 7, (g) => {
    roll(g, 0.6, 0.5, 0.16, -0.84, 0.84, near ? 12 : 5, '#ffffff', { cap: near });
    g.quad([0.68, 0.64, -0.8], [0.68, 0.64, 0.8], [0.8, 1.13, 0.8], [0.8, 1.13, -0.8], '#ffffff');
  });
  if (near) for (const s of [-1, 1]) part(L, 0, 0, (g) => roll(g, 0.6, 0.5, 0.22, s * 0.84 - 0.015, s * 0.84 + 0.015, 10, '#3a3f46'));
  const sheet = (g, hx) => {
    g.quad([0.8, 1.13, -0.8], [0.8, 1.13, 0.8], [hx, 1.0, 0.8], [hx, 1.0, -0.8], '#ffffff');
    g.quad([hx, 1.0, -0.8], [hx, 1.0, 0.8], [-0.46, 0.975, 0.8], [-0.46, 0.975, -0.8], '#ffffff');
  };
  if (near) {
    part(L, (x) => (Math.abs(x - 0.25) < 0.01 ? 1 : 0), 2, (g) => sheet(g, 0.25));
    part(L, (x) => (Math.abs(x - 0.19) < 0.01 ? 2 : 0), 3, (g) => sheet(g, 0.19));
  } else part(L, (x) => (Math.abs(x - 0.25) < 0.01 ? 1 : 0), 2, (g) => sheet(g, 0.25));
  // the shafts: a wooden frame each, with the heddles' wires between its bars
  for (const [hx, m] of near ? [[0.25, 1], [0.19, 2]] : [[0.22, 1]]) {
    part(L, m, 0, (g) => {
      g.box(hx - 0.012, 1.16, -0.88, hx + 0.012, 1.2, 0.88, WOOD2);
      if (near) g.box(hx - 0.012, 0.8, -0.88, hx + 0.012, 0.84, 0.88, WOOD2);
      if (near) for (const s of [-1, 1]) g.box(hx - 0.012, 0.84, s * 0.88 - 0.02, hx + 0.012, 1.16, s * 0.88 + 0.02, WOOD2, { skip: 'tb' });
    });
    if (near) part(L, m, 6, (g) => { g.quad([hx, 0.84, 0.86], [hx, 0.84, -0.86], [hx, 1.16, -0.86], [hx, 1.16, 0.86], '#ffffff'); g.quad([hx, 0.84, -0.86], [hx, 0.84, 0.86], [hx, 1.16, 0.86], [hx, 1.16, -0.86], '#ffffff'); });
  }
  // the sley: race board, reed, its cap, the swords it rocks on, and a shuttle box at each end
  part(L, 3, 0, (g) => {
    g.box(-0.48, 0.9, -1.08, -0.33, 0.94, 1.08, WOOD2, { skip: near ? '' : 'b' });
    if (near) g.box(-0.5, 1.14, -0.98, -0.43, 1.19, 0.98, '#7a5c40');
    if (near) {
      for (const s of [-1, 1]) {
        g.tint(1).box(-0.53, 0.06, s * 0.97 - 0.03, -0.47, 0.9, s * 0.97 + 0.03, IRON, { skip: 'tb' }).tint(0);
        const a = s > 0 ? 0.86 : -1.08, b = s > 0 ? 1.08 : -0.86;
        g.box(-0.48, 0.94, a, -0.46, 1.05, b, '#3a3f46', { skip: 'b' });
        g.box(-0.35, 0.94, a, -0.33, 1.05, b, '#3a3f46', { skip: 'b' });
        g.box(-0.48, 0.94, s > 0 ? 1.06 : -1.08, -0.33, 1.05, s > 0 ? 1.08 : -1.06, '#3a3f46', { skip: 'b' });
      }
    }
  });
  if (near) part(L, 3, 6, (g) => { g.quad([-0.455, 0.94, 0.84], [-0.455, 0.94, -0.84], [-0.455, 1.14, -0.84], [-0.455, 1.14, 0.84], '#ffffff'); g.quad([-0.455, 0.94, -0.84], [-0.455, 0.94, 0.84], [-0.455, 1.14, 0.84], [-0.455, 1.14, -0.84], '#ffffff'); });
  else part(L, 3, 6, (g) => g.quad([-0.455, 0.94, 0.84], [-0.455, 0.94, -0.84], [-0.455, 1.14, -0.84], [-0.455, 1.14, 0.84], '#ffffff'));
  // the shuttle: a boat of hard wood with steel tips, 36 cm long
  part(L, 4, 0, (g) => {
    if (!near) { g.box(-0.42, 0.94, -0.15, -0.38, 0.98, 0.15, '#c08a4a', { skip: 'b' }); return; }
    g.box(-0.42, 0.94, -0.12, -0.38, 0.985, 0.12, '#c08a4a', { skip: 'b' });
    for (const s of [-1, 1]) {
      const z = s * 0.12, tip = [-0.4, 0.958, s * 0.185];
      const A = [-0.42, 0.94, z], B = [-0.38, 0.94, z], C = [-0.38, 0.985, z], D = [-0.42, 0.985, z];
      if (s > 0) { g.tri(D, C, tip, '#d8dde2'); g.tri(C, B, tip, '#aeb6be'); g.tri(A, D, tip, '#aeb6be'); }
      else { g.tri(C, D, tip, '#d8dde2'); g.tri(B, C, tip, '#aeb6be'); g.tri(D, A, tip, '#aeb6be'); }
    }
    g.box(-0.41, 0.985, -0.07, -0.39, 0.99, 0.07, '#e9dfc8');
  });
  // the picking sticks, one at each end, and the pulley the belt drives
  if (near) for (const [m, s] of [[8, 1], [9, -1]]) part(L, m, 0, (g) => { g.box(-0.42, 0.15, s * 1.035 - 0.02, -0.38, 1.0, s * 1.035 + 0.02, WOOD2); g.box(-0.43, 0.95, s * 1.02 - 0.03, -0.37, 1.02, s * 1.02 + 0.03, LEATHER); });
  if (near) part(L, 12, 0, (g) => {
    g.at(-0.2, 0.55, 1.2, 0).rot('x', Math.PI / 2);
    g.cyl(0, -0.04, 0, 0.17, 0.17, 0.08, 14, '#5a6068', { smooth: true, cap: true, base: true });
    g.pop().pop();
    for (let i = 0; i < 3; i++) g.at(-0.2, 0.55, 0, 0).rot('z', i * Math.PI / 3).box(-0.15, -0.018, 1.242, 0.15, 0.018, 1.25, '#2e3238').pop().pop();
  });
  if (near) part(L, 13, 0, (g) => { g.at(-0.2, 2.62, 1.2, 0).rot('x', Math.PI / 2).cyl(0, -0.045, 0, 0.15, 0.15, 0.09, near ? 12 : 6, '#5a6068', { smooth: true, base: true }).pop().pop(); if (near) g.at(-0.2, 2.62, 0, 0).box(-0.14, -0.015, 1.244, 0.14, 0.015, 1.247, '#2e3238').pop(); });
  // the belt up to the line shaft: two runs, one going up and one coming down
  part(L, 0, 4, (g) => {
    for (const x of [-0.37, -0.03]) for (const s of [1, -1]) {
      const za = 1.17, zb = 1.23, xa = x + (s > 0 ? 0 : 0.004);
      if (s > 0) g.quad([xa, 0.55, zb], [xa, 0.55, za], [xa + (x < -0.2 ? 0.02 : -0.02), 2.62, za], [xa + (x < -0.2 ? 0.02 : -0.02), 2.62, zb], '#ffffff');
      else g.quad([xa, 0.55, za], [xa, 0.55, zb], [xa + (x < -0.2 ? 0.02 : -0.02), 2.62, zb], [xa + (x < -0.2 ? 0.02 : -0.02), 2.62, za], '#ffffff');
    }
  });
  // the strip lamp over the cloth: a trough, its lit underside, and the two cords it hangs by
  part(L, 0, 0, (g) => {
    const [lx, ly] = LAMP;
    g.box(lx - 0.11, ly, -0.78, lx + 0.11, ly + 0.07, 0.78, '#3d4855', { skip: 'b' });
    if (near) for (const z of [-0.6, 0.6]) g.box(lx - 0.006, ly + 0.07, z - 0.006, lx + 0.006, H, z + 0.006, '#20252b', { skip: 'tb' });
  });
  part(L, 0, 5, (g) => g.floor(LAMP[0] - 0.1, -0.76, LAMP[0] + 0.1, 0.76, LAMP[1] - 0.002, '#ffffff', { down: true, emit: 1 }));
  // the pick being laid, riding with the sley (drawn only from the box to the shuttle: see the shader), and the pattern card
  if (near) {
    part(L, 3, 9, (g) => g.floor(-0.43, -0.98, -0.37, 0.98, 0.99, '#ffffff'));
    part(L, 0, 8, (g) => g.quad([-0.866, 0.7, 1.035], [-0.866, 0.7, 1.165], [-0.866, 0.9, 1.165], [-0.866, 0.9, 1.035], '#ffffff'));
  }
  return mergeParts(L);
}

// ---------------------------------------------------------------- the looms running: one shader for all of them
// A loom's clock is its picks: phi = phase + time x picks a second (a stopped loom keeps its phase). In each pick f runs
// 0..1: the reed beats up at f = 0, the sley swings back and the shed opens the other way, the shuttle flies from 0.29 to
// 0.715 (1.96 m in 0.163 s, 12 m/s), and the sley comes forward to beat again. One shaft is up on even picks, the other
// on odd. The cloth's pattern is drawn from where on the cloth a point is, less what has been taken up, so it creeps
// out of the fell as it is woven; the pick being laid (kind 9) is drawn in the colour the pattern wants there.
const LOOM_VERT = /* glsl */`
attribute vec4 aCol; attribute float aEmit; attribute vec2 aRole;
attribute vec4 aAt;      // x, z, phase (picks), picks a second
attribute vec4 aPaint;   // frame paint; 0 stopped, 1 running, 2 running with its pick drawn bright
attribute vec4 aWarp;    // warp colour, pattern
attribute vec4 aWeft;    // weft colour, the pattern's repeat (metres)
attribute vec4 aTrim;    // a third colour, and a number of the loom's own
${BEND_PARS}
uniform float uTime;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying vec3 vLoc;
varying float vKind; varying float vS; varying float vTake; varying vec4 vWarp; varying vec4 vWeft; varying vec4 vTrim; varying vec3 vPick;
vec2 kRot(vec2 v, vec2 c, float a) { vec2 d = v - c; float cs = cos(a), sn = sin(a); return c + vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs); }
void main() {
  vec3 p = position, n = normal;
  int m = int(aRole.x + 0.5);
  float run = min(aPaint.w, 1.0);
  float phi = aAt.z + uTime * aAt.w * run;
  float k = floor(phi), f = phi - k;
  float dir = mod(k, 2.0) < 0.5 ? 1.0 : -1.0;
  float shed = dir * smoothstep(0.0, 0.2, f) * smoothstep(1.0, 0.84, f);
  if (m == 1) p.y += ${LIFT.toFixed(3)} * shed;
  if (m == 2) p.y -= ${LIFT.toFixed(3)} * shed;
  float back = 0.5 - 0.5 * cos(6.2831853 * f);
  float sa = -0.29 * back;
  if (m == 4) {
    float u = clamp((f - 0.29) / 0.425, 0.0, 1.0), fly = step(0.29, f) * step(f, 0.715);
    p.z = p.z * (1.0 + 0.9 * fly) + dir * (-0.98 + 1.96 * u);
  }
  if (aRole.y > 8.5 && aPaint.w > 1.5) { p.y += 0.22; p.x -= 0.075; }   // the bright pick rides on the reed's cap, where it can be seen
  if (m == 3 || m == 4) { p.xy = kRot(p.xy, vec2(${SLEY_PIVOT[0]}, ${SLEY_PIVOT[1]}), sa); n.xy = kRot(n.xy, vec2(0.0), sa); }
  if (m == 8 || m == 9) {
    float side = m == 8 ? 1.0 : -1.0;
    float hit = side * dir < 0.0 ? sin(3.14159 * clamp((f - 0.16) / 0.2, 0.0, 1.0)) : 0.0;
    float a = 0.32 * hit * side * run;
    p.zy = kRot(p.zy, vec2(side * 1.02, 0.15), a); n.zy = kRot(n.zy, vec2(0.0), a);
  }
  if (m == 12) { float a = -6.2831853 * phi; p.xy = kRot(p.xy, vec2(-0.2, 0.55), a); n.xy = kRot(n.xy, vec2(0.0), a); }
  if (m == 13) { float a = -6.2831853 * uTime * 2.6 * 1.13; p.xy = kRot(p.xy, vec2(-0.2, 2.62), a); n.xy = kRot(n.xy, vec2(0.0), a); }
  vLoc = p;
  p.x += aAt.x; p.z += aAt.y;
  vF = p; vFN = n;
  kBend(p, n);
  vW = p; vN = n;
  vCol = aCol.rgb * mix(vec3(1.0), aPaint.rgb, aCol.a);
  vKind = aRole.y; vS = aEmit; vTake = phi * 0.00091; vWarp = aWarp; vWeft = aWeft; vTrim = aTrim;
  vPick = vec3(f, dir, step(1.5, aPaint.w));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const loomFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform float uTime; uniform vec3 uLamp; uniform vec3 uLampSelf;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec3 vCol; varying vec3 vLoc;
varying float vKind; varying float vS; varying float vTake; varying vec4 vWarp; varying vec4 vWeft; varying vec4 vTrim; varying vec3 vPick;
${rig.glsl}
// fine lines that fade to their average where they are smaller than a pixel: 0 on [0, duty) of each unit, 1 after
float kLines(float q, float duty) { float w = fwidth(q); float s = smoothstep(duty - w, duty + w, fract(q)); return mix(s, 1.0 - duty, clamp(w * 1.5 - 0.5, 0.0, 1.0)); }
// 1 inside the band [a, a + w) of each unit of x
float kBand(float x, float a, float w) { return 1.0 - kLines(x - a, w); }
// the cloth at u metres along it from the fell and z across it (-0.8 .. 0.8); sh is how far the cloth is seen edge on
vec3 kCloth(float u, float z, float sh) {
  vec3 A = vWarp.rgb, B = vWeft.rgb, C = vTrim.rgb;
  float pat = vWarp.w, R = vWeft.w, q = u / R;
  vec3 c = mix(A, B, 0.4);
  if (pat > 0.5 && pat < 1.5) { c = mix(A, B, kBand(q, 0.0, 0.3)); c = mix(c, C, kBand(q, 0.3, 0.05)); }
  else if (pat < 2.5 && pat > 1.5) { c = mix(A, B, kBand(z / R, 0.0, 0.12)); }
  else if (pat < 3.5 && pat > 2.5) { float v = (u + abs(z) * 0.7) / R; c = mix(A, B, kBand(v, 0.0, 0.34)); c = mix(c, C, kBand(v, 0.34, 0.08)); }
  else if (pat < 4.5 && pat > 3.5) { float t = clamp(z / 1.5 + 0.5, 0.0, 1.0) * 7.0; t = (floor(t) + smoothstep(0.42, 0.58, fract(t))) / 7.0; c = mix(A, B, t); }
  else if (pat < 5.5 && pat > 4.5) {
    c = mix(A, B, smoothstep(0.22, 0.32, z)); c = mix(c, C, smoothstep(0.36, 0.4, z));
    float mirror = kBand(q, 0.0, 0.22) * (1.0 - smoothstep(0.07, 0.1, abs(z - 0.6)));
    c = mix(c, A, mirror);
  }
  else if (pat < 6.5 && pat > 5.5) { c = mix(A, B, smoothstep(0.1, 0.9, sh)); c += B * 0.18 * sh * sh; }
  else if (pat > 6.5) { float v = q + 0.12 * sin(z * 3.0), w = 0.22 + 0.12 * sin(z * 5.0 + 1.0); c = mix(A, B, kBand(v, 0.0, w)); c = mix(c, C, kBand(v, w, 0.05)); }
  // the twill, the warp's own streakiness, the selvedges
  c *= 0.9 + 0.1 * kLines((z + u) * 260.0, 0.5);
  c *= 0.95 + 0.05 * kLines(z * 37.0 + vTrim.w * 9.0, 0.5);
  c *= mix(1.0, 0.72, smoothstep(0.76, 0.8, abs(z)));
  return mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.9);
}
// the warp, across the loom: the patterns that run along the warp (stripes, the grading, the black tip) show in it
vec3 kWarp(float z) {
  float pat = vWarp.w;
  if ((pat > 1.5 && pat < 2.5) || (pat > 3.5 && pat < 5.5)) return kCloth(0.5 * vWeft.w, z, 0.5);
  return vWarp.rgb * (0.9 + 0.1 * kLines(z * 37.0 + vTrim.w * 9.0, 0.5)) * mix(1.0, 0.75, smoothstep(0.76, 0.8, abs(z)));
}
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  if (!gl_FrontFacing) { N = -N; FN = -FN; }
  int kd = int(vKind + 0.5);
  vec3 base = vCol, glow = vec3(0.0);
  float wrap = 0.0;
  if (kd == 1) {
    float sh = 1.0 - abs(dot(N, normalize(cameraPosition - vW)));
    base = kCloth(vS - vTake, vLoc.z, sh);
    base *= smoothstep(-0.01, 0.015, vS);          // the fell: where the cloth begins
    wrap = 0.45;
  } else if (kd == 2 || kd == 3) {
    float q = vLoc.z * 130.0 + (kd == 3 ? 0.5 : 0.0);
    float w = fwidth(q);
    if (w < 0.3 && fract(q) > 0.5) discard;
    base = kWarp(vLoc.z) * (w < 0.3 ? 0.95 : 0.8);
    wrap = 0.3;
  } else if (kd == 7) {
    base = kWarp(vLoc.z) * (0.82 + 0.18 * kLines(vLoc.z * 130.0, 0.5));
  } else if (kd == 4) {
    // the belt: lacing marks going up one run and down the other
    float sg = vLoc.x < -0.2 ? 1.0 : -1.0;
    float mk = 1.0 - kLines((vLoc.y * sg - uTime * 3.1) / 0.9, 0.06);
    base = mix(vec3(0.085, 0.05, 0.032), vec3(0.42, 0.36, 0.3), mk);
  } else if (kd == 5) {
    glow = uLampSelf;
  } else if (kd == 6) {
    float q = vLoc.z * 140.0, w = fwidth(q);
    // heddle wires: single wires close to, then every fourth, then a grey wash over the warp behind
    if (w < 0.35) { if (fract(q) > 0.3) discard; base = vec3(0.3, 0.32, 0.35); }
    else if (w < 1.4) { if (fract(q * 0.25) > 0.35) discard; base = vec3(0.3, 0.32, 0.35); }
    else base = mix(kWarp(vLoc.z) * 0.8, vec3(0.3, 0.32, 0.35), 0.35);
  } else if (kd == 8) {
    // the pattern card clipped to the frame: a few rows of the cloth, punched down one edge
    vec2 a = vec2((vLoc.z - 1.035) / 0.13, (vLoc.y - 0.7) / 0.2);
    base = vec3(0.88, 0.85, 0.79);
    if (a.y > 0.84) base = vTrim.rgb * 0.9 + 0.08;
    else if (a.x > 0.18 && a.x < 0.92 && a.y > 0.08 && a.y < 0.78) base = kCloth(floor(a.y * 8.0) * vWeft.w * 0.12, (floor(a.x * 5.0) / 5.0 - 0.5) * 1.5, 0.5);
    if (a.x < 0.12 && fract(a.y * 7.0) < 0.45) base = vec3(0.12);
  } else if (kd == 9) {
    // the pick being laid: from the box the shuttle left to where it is, and there until the reed beats it in
    float f = vPick.x, dir = vPick.y;
    if (f < 0.29) discard;
    float head = -0.98 + 1.96 * clamp((f - 0.29) / 0.425, 0.0, 1.0), zz = dir * vLoc.z;
    if (zz > head || zz < -0.98) discard;
    base = kCloth(-vTake, vLoc.z, 0.5);
    glow = vPick.z * (mix(base, vec3(1.0), 0.55) * 2.4 + 2.0 * smoothstep(head - 0.25, head, zz));
  }
  vec3 L = kLight(vW, N, vF, FN);
  // the loom's own strip lamp: a line of light along the trough, shaded so that it throws down
  vec3 q = vec3(${LAMP[0].toFixed(2)}, ${(LAMP[1] - 0.02).toFixed(3)}, clamp(vLoc.z, -0.72, 0.72)), d = q - vLoc;
  float d2 = dot(d, d); vec3 l = d * inversesqrt(d2);
  float ndl = max(dot(FN, l), 0.0);
  ndl = mix(ndl, 0.5 + 0.5 * dot(FN, l), wrap);
  L += uLamp * max(ndl, 0.0) * smoothstep(0.05, 0.55, l.y) / (1.0 + d2 * 1.6);
  vec3 c = base * L + glow;
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;

/** every loom, in instanced meshes by lengths of the shed (near ones modelled in full): looms [{ x, z, near, phase, pps, run, paint, cloth }] */
function loomMeshes(looms, rig, frame) {
  const mat = new ShaderMaterial({
    uniforms: {
      ...rig.uniforms, uClip: G.uClip, uTime: G.uTime, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) },
      uLamp: { value: new Vector3(...rgb('#ffe6c2')).multiplyScalar(5.2) }, uLampSelf: { value: new Vector3(...rgb('#fff1d8')).multiplyScalar(6) },
    },
    vertexShader: LOOM_VERT, fragmentShader: loomFrag(rig), side: DoubleSide,
  });
  const out = [], bases = [loomGeo(false), loomGeo(true)], groups = new Map();
  // in lengths of 24 m of the shed, so that what is behind the camera is not drawn
  for (const l of looms) { const k = (l.near ? 'n' : 'f') + Math.floor(l.x / 24); let a = groups.get(k); if (!a) groups.set(k, a = []); a.push(l); }
  for (const list of groups.values()) {
    const near = list[0].near, base = bases[near ? 1 : 0], g = new InstancedBufferGeometry();
    for (const k of ['position', 'normal', 'aCol', 'aEmit', 'aRole']) g.setAttribute(k, base.getAttribute(k));
    const A = ['aAt', 'aPaint', 'aWarp', 'aWeft', 'aTrim'].map(() => new Float32Array(list.length * 4));
    list.forEach((l, i) => {
      const [, warp, weft, trim, pattern, repeat] = l.cloth;
      A[0].set([l.x, l.z, l.phase, l.pps], i * 4);
      A[1].set([...rgb(l.paint), l.run], i * 4);
      A[2].set([...rgb(warp), pattern], i * 4);
      A[3].set([...rgb(weft), repeat], i * 4);
      A[4].set([...rgb(trim), l.seed], i * 4);
    });
    ['aAt', 'aPaint', 'aWarp', 'aWeft', 'aTrim'].forEach((k, i) => g.setAttribute(k, new InstancedBufferAttribute(A[i], 4)));
    g.instanceCount = list.length;
    let xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9;
    for (const l of list) { xa = Math.min(xa, l.x - 1.3); xb = Math.max(xb, l.x + 1.3); za = Math.min(za, l.z - 1.3); zb = Math.max(zb, l.z + 1.3); }
    const pts = [];
    for (let i = 0; i <= 4; i++) for (const y of [0, H]) for (const z of [za, zb]) pts.push(frame.point(xa + (xb - xa) * i / 4, y, z));
    g.boundingSphere = new Sphere().setFromPoints(pts);
    out.push(new Mesh(g, mat));
  }
  return { meshes: out, mat };
}

/** what a loom weaves: about half sleeves' outsides, half linings */
const weave = (rng) => (rng() < 0.28 ? rng.pick(OUTSIDES) : rng.pick(LININGS));

// ---------------------------------------------------------------- the shed: floor, ceiling and what hangs from it, walls
const SLATE = '#4a5a6c', SLATE2 = '#36434f', CEIL = '#5d6f88', FLOOR = '#3c434c', AISLE = '#5d6670';
function* shell(deck, X1) {
  const rng = makeRng('long shed shell'), clk = deck.clk;
  clk.go();
  // floors: the loom field each side in dark polished concrete, the aisle paler, with feather white edge lines
  for (let x = 0; x < X1; x += 24) {
    const xa = Math.min(X1, x + 24), b = deck.bucket(x + 12, 0);
    b.f.tint(0.5);
    for (const s of [-1, 1]) b.f.floor(x, s > 0 ? AW : -ZW, xa, s > 0 ? ZW : -AW, 0, FLOOR, { emit: 0.55 });
    b.f.tint(1).floor(x, -AW, xa, AW, 0, AISLE, { emit: 0.22 }).tint(0);
    for (const s of [-1, 1]) b.g.floor(x, s * (AW - 0.1) - 0.04, xa, s * (AW - 0.1) + 0.04, 0.008, '#b9c3cf', { emit: 0.12 });
    if (clk.due()) { yield 'looms: floor'; clk.go(); }
  }
  // the ceiling in panels of patched paint, and a beam across the shed over every alley
  for (let x = 0; x < X1; x += 6) for (let z = -ZW; z < ZW - 0.01; z += 7) {
    const xa = Math.min(X1, x + 6), za = Math.min(ZW, z + 7);
    deck.bucket(x + 3, 0).g.floor(x, z, xa, za, H, shade(CEIL, rng.f(0.84, 1.08)), { down: true });
  }
  yield 'looms: ceiling';
  for (let j = 0; j < NR; j++) {
    const x = rankX(j) + 1.5, b = deck.bucket(x, 0);
    b.g.box(x - 0.12, H - 0.24, -ZW, x + 0.12, H, ZW, '#55616e', { skip: 't' });
    // the line shaft over each half of the rank, its hangers between the looms, and the motor by the wall
    const xs = rankX(j) - 0.2;
    for (const s of [-1, 1]) {
      if (s < 0 && j === JC) continue;
      const za = s * (Z1 - 1.3), zb = s * (ZW - 0.9);
      b.g.tube([[xs, 2.62, za], [xs, 2.62, zb]], 0.032, 6, '#7d858e');
      for (let k = 0; k <= NK; k++) {
        const z = s * (Z1 - 1.3 + k * PZ);
        b.g.box(xs - 0.025, 2.62, z - 0.025, xs + 0.025, H - 0.24, z + 0.025, '#2b3138', { skip: 'tb' });
        b.g.box(xs - 0.07, 2.56, z - 0.05, xs + 0.07, 2.68, z + 0.05, '#2b3138');
      }
      b.g.box(xs - 0.22, 2.36, zb - s * 0.1 - 0.3, xs + 0.22, 2.8, zb - s * 0.1 + 0.3, '#4f6a7a');
    }
    if (clk.due()) { yield 'looms: shafts'; clk.go(); }
  }
  // pipes and a duct along the shed; trays of cable along the aisle
  for (let x = 0; x < X1; x += 24) {
    const xa = Math.min(X1, x + 24), b = deck.bucket(x + 12, 0);
    for (const z of [-15.5, -7.2, 7.2, 15.5]) b.g.tube([[x, 2.86, z], [xa, 2.86, z]], 0.055, 6, z > 0 ? '#6f7c88' : '#8a7a62');
    for (const s of [-1, 1]) {
      b.g.box(x, H - 0.5, s * 20.2 - 0.3, xa, H - 0.02, s * 20.2 + 0.3, '#56636f', { skip: 't' });
      b.g.box(x, 2.82, s * 2.1 - 0.16, xa, 2.86, s * 2.1 + 0.16, '#5f6a75', { skip: 't' });
      b.g.box(x, 2.86, s * 2.1 - 0.16, xa, 2.93, s * 2.1 - 0.14, '#5f6a75', { skip: 't' });
    }
    if (clk.due()) { yield 'looms: pipes'; clk.go(); }
  }
  // columns along the aisle's edges, every four ranks, with a feather white band
  for (let j = 1; j < NR; j += 4) for (const s of [-1, 1]) {
    if (j === JC && s < 0) continue;      // (the cross aisle's mouth)
    const x = rankX(j) + 1.5, z = s * (AW + 0.25), b = deck.bucket(x, 0);
    b.g.box(x - 0.17, 0, z - 0.17, x + 0.17, H - 0.24, z + 0.17, SLATE, { skip: 'tb' });
    b.g.box(x - 0.18, 1.25, z - 0.18, x + 0.18, 1.45, z + 0.18, '#d6dde6', { skip: 'tb' });
    b.g.box(x - 0.18, 0, z - 0.18, x + 0.18, 0.22, z + 0.18, SLATE2, { skip: 'b' });
  }
  yield 'looms: columns';
  // the side walls, with a dado; the near wall
  for (let x = 0; x < X1; x += 8) {
    const xa = Math.min(X1, x + 8), b = deck.bucket(x + 4, 0);
    // (the hoist's door and hatch are cut in the side wall at -z: hoist() draws that piece)
    for (const [u0, u1] of xa <= WX0 || x >= WX1 ? [[x, xa]] : [[x, WX0], [WX1, xa]]) if (u1 > u0) b.g.quad([u0, 0, -ZW], [u1, 0, -ZW], [u1, 1.1, -ZW], [u0, 1.1, -ZW], SLATE2).quad([u0, 1.1, -ZW], [u1, 1.1, -ZW], [u1, H, -ZW], [u0, H, -ZW], SLATE);
    b.g.quad([xa, 0, ZW], [x, 0, ZW], [x, 1.1, ZW], [xa, 1.1, ZW], SLATE2).quad([xa, 1.1, ZW], [x, 1.1, ZW], [x, H, ZW], [xa, H, ZW], SLATE);
  }
  deck.bucket(0, 0).g.quad([0, 0, ZW], [0, 0, -ZW], [0, H, -ZW], [0, H, ZW], SLATE);
  yield 'looms: walls';
}

// a flat thing on a wall or board: a rectangle in the plane facing n, centre C, w across and h tall
function plate(g, C, n, w, h, col, emit = 0, lift = 0.004) {
  const nx = n[0], nz = n[1], rx = nz, rz = -nx, cx = C[0] + nx * lift, cz = C[2] + nz * lift;
  g.quad([cx - rx * w / 2, C[1] - h / 2, cz - rz * w / 2], [cx + rx * w / 2, C[1] - h / 2, cz + rz * w / 2], [cx + rx * w / 2, C[1] + h / 2, cz + rz * w / 2], [cx - rx * w / 2, C[1] + h / 2, cz - rz * w / 2], col, emit);
}
const along = (C, n, du, dv) => [C[0] + n[1] * du, C[1] + dv, C[2] - n[0] * du];

// the hoist: its door and hatch in the side wall at the end of the cross aisle, the shaft behind, and the wall round it
const WX0 = XD - 0.8, WX1 = XL + 0.6;       // the piece of the side wall the hoist's door and hatch are cut in
const SZ0 = -ZW, SZ1 = -ZW - 3.2, SX0 = XD - 1.1, SX1 = XD + 1.1, SZM = -ZW - 2.0;   // the shaft; SZM: the flight's line up it
/** the side wall's door and hatch, the shaft up to the Fin Yards, the tally, the clock and the plates; and the far wall */
function* hoist(deck) {
  const b = deck.bucket(XD, -ZW + 2, 'hoist'), g = b.g;
  const wf = (x0, x1, y0, y1, c, z = -ZW, e = 0) => g.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], c, e);       // facing +z
  const DZ = 0.8, DH = 2.3, HY = 1.95;
  wf(XD - DZ, XD + DZ, DH, H, SLATE); wf(XD + DZ, XL - 0.6, 0, H, SLATE); wf(XL - 0.6, XL + 0.6, 0, HY, SLATE);
  // the door's frame in feather white, and its threshold
  g.box(XD - DZ - 0.12, 0, -ZW, XD - DZ, DH + 0.12, -ZW + 0.12, '#d6dde6').box(XD + DZ, 0, -ZW, XD + DZ + 0.12, DH + 0.12, -ZW + 0.12, '#d6dde6');
  g.box(XD - DZ, DH, -ZW, XD + DZ, DH + 0.12, -ZW + 0.12, '#aab4c0').box(XD - DZ, 0, -ZW - 0.1, XD + DZ, 0.02, -ZW + 0.3, '#8a929a');
  // the hatch the line goes in by, with its lamp
  g.box(XL - 0.6, HY - 0.04, -ZW - 0.6, XL + 0.6, HY, -ZW + 0.02, '#20262c');
  g.quad([XL - 0.6, HY, -ZW - 0.6], [XL + 0.6, HY, -ZW - 0.6], [XL + 0.6, H, -ZW - 0.6], [XL - 0.6, H, -ZW - 0.6], '#14181d');
  deck.glow([{ p: [XL, HY - 0.12, -ZW + 0.08], color: '#ffd9a0', power: 1.4, size: 0.3 }]);
  // the shaft: a tall warm box going up through decks 28 and 29, open at the top into the Fin Yards' landing
  const T = TOP, sc = '#b8976c', sc2 = '#a3845c', slab = '#7d7a72';
  wf(SX0, SX1, 0, T, sc, SZ1, 0.1);                                                       // its back
  for (const [x0, x1] of [[SX0, XD - DZ], [XD + DZ, SX1]]) g.quad([x1, 0, SZ0 - 0.02], [x0, 0, SZ0 - 0.02], [x0, DH, SZ0 - 0.02], [x1, DH, SZ0 - 0.02], sc2, 0.08);   // beside the door
  g.quad([SX1, DH, SZ0 - 0.02], [SX0, DH, SZ0 - 0.02], [SX0, T, SZ0 - 0.02], [SX1, T, SZ0 - 0.02], sc2, 0.1);   // its front, above the door
  g.quad([SX0, 0, SZ0], [SX0, 0, SZ1], [SX0, T, SZ1], [SX0, T, SZ0], sc2, 0.08).quad([SX1, 0, SZ1], [SX1, 0, SZ0], [SX1, T, SZ0], [SX1, T, SZ1], sc2, 0.08);
  g.floor(SX0, SZ1, SX1, SZ0, 0.01, '#5a4c3c');
  // the decks it passes: a band of slab, a landing gate at deck 28 with its plate
  for (const y of [3, 7]) {
    wf(SX0, SX1, y, y + 1, slab, SZ1 + 0.01, 0.05);
    g.quad([SX0 + 0.01, y, SZ0], [SX0 + 0.01, y, SZ1], [SX0 + 0.01, y + 1, SZ1], [SX0 + 0.01, y + 1, SZ0], slab, 0.05);
    g.quad([SX1 - 0.01, y, SZ1], [SX1 - 0.01, y, SZ0], [SX1 - 0.01, y + 1, SZ0], [SX1 - 0.01, y + 1, SZ1], slab, 0.05);
  }
  for (let i = 0; i <= 10; i++) g.box(SX0 + 0.3 + i * 0.16, 4.0, SZ1 + 0.01, SX0 + 0.33 + i * 0.16, 6.3, SZ1 + 0.06, '#3a3f46');
  g.box(SX0 + 0.25, 4.0, SZ1 + 0.01, SX1 - 0.25, 4.06, SZ1 + 0.07, '#3a3f46').box(SX0 + 0.25, 6.24, SZ1 + 0.01, SX1 - 0.25, 6.3, SZ1 + 0.07, '#3a3f46');
  deck.sign(['Deck 28', 'Dye House'], { at: [XD, 6.55, SZ1 + 0.03], n: [0, 1], w: 0.7, h: 0.24, style: 'plate', font: 'cond', ground: '#d6dde6', ink: '#1e2328' });
  // its guides and chains, and its lamps
  for (const x of [SX0 + 0.12, SX1 - 0.12]) g.box(x - 0.04, 0, SZ1 + 0.01, x + 0.04, T, SZ1 + 0.09, '#5a6068');
  for (const y of [2.6, 5.4, 8.4]) for (const x of [SX0, SX1]) {
    const s = x < XD ? 1 : -1;
    g.box(Math.min(x, x + s * 0.06), y - 0.06, SZM - 0.35, Math.max(x, x + s * 0.06), y + 0.06, SZM + 0.35, '#3d3a34');
    g.box(Math.min(x + s * 0.06, x + s * 0.07), y - 0.045, SZM - 0.32, Math.max(x + s * 0.06, x + s * 0.07), y + 0.045, SZM + 0.32, '#fff0d8', { emit: 4 });
    deck.glow([{ p: [x + s * 0.1, y, SZM], color: '#ffe2b8', power: 1.0, size: 0.5 }]);
  }
  // the top: a slab with the opening in it, lit round its edge, and the sign for the Fin Yards on the slab over the door
  const OZ0 = SZ1 + 0.1, OZ1 = SZ0 - 0.9;
  g.floor(SX0, OZ1, SX1, SZ0, T, '#4f4a42', { down: true }).floor(SX0, SZ1, SX1, OZ0, T, '#4f4a42', { down: true });
  g.floor(SX0, SZ1, SX0 + 0.3, OZ1, T, '#4f4a42', { down: true }).floor(SX1 - 0.3, SZ1, SX1, OZ1, T, '#4f4a42', { down: true });
  for (const [x0, z0, x1, z1] of [[SX0 + 0.3, OZ1 - 0.06, SX1 - 0.3, OZ1], [SX0 + 0.3, OZ0, SX0 + 0.36, OZ1], [SX1 - 0.36, OZ0, SX1 - 0.3, OZ1]]) g.floor(x0, z0, x1, z1, T - 0.01, '#fff3dc', { down: true, emit: 5 });
  const fy = deck.sign(['Fin Yards', 'Sleeve Street'], { at: [XD, T - 0.02, (OZ1 + SZ0) / 2], n: [0, 1], w: 1.7, h: 0.7, style: 'plate', font: 'cond', font2: 'cond', ground: '#d6dde6', ink: '#1e2328', track: 0.2 });
  fy.n = [0, -1, 0]; fy.top = [0, 0, 1]; fy.r = [1, 0, 0];
  deck.glow([{ p: [XD, T + 0.4, (OZ0 + OZ1) / 2], color: '#ffe8c8', power: 2.4, size: 1.6 }]);
  deck.zone({ min: [SX0, -0.5, SZ1], max: [SX1, T + 0.5, SZ0], color: '#ffd9a8', power: 0.55, soft: 0.8, side: 0.9 });
  // over the door: its lamp, the plate, the clock (twenty to four)
  g.box(XD - 0.5, 2.5, -ZW, XD + 0.5, 2.58, -ZW + 0.35, '#3d4855').floor(XD - 0.48, -ZW + 0.02, XD + 0.48, -ZW + 0.33, 2.498, '#fff3dc', { down: true, emit: 4 });
  deck.glow([{ p: [XD, 2.45, -ZW + 0.2], color: '#ffe2b8', power: 2.2, size: 0.9 }]);
  deck.sign('Hoist', { at: [XD, 2.38, -ZW + 0.13], n: [0, 1], w: 0.9, h: 0.16, style: 'plate', font: 'cond', ground: '#d6dde6', ink: '#1e2328', track: 0.3 });
  const cx = XD - 1.45, cy = 2.55, cz = -ZW + 0.02;
  g.at(cx, cy, cz, 0).rot('x', Math.PI / 2).cyl(0, 0, 0, 0.24, 0.24, 0.05, 20, '#2b3138', { smooth: false, top: '#eef0ec' }).pop().pop();
  const hand = (deg, len, wid) => { const a = deg * Math.PI / 180, dy = Math.cos(a), dx = Math.sin(a), z = cz + 0.06; g.quad([cx - wid * dy, cy + wid * dx, z], [cx + wid * dy, cy - wid * dx, z], [cx + wid * dy + dx * len, cy - wid * dx + dy * len, z], [cx - wid * dy + dx * len, cy + wid * dx + dy * len, z], '#1a1c1e'); };
  hand(110, 0.13, 0.012); hand(240, 0.19, 0.008);
  // the tally, on the wall where the looms stop short of it
  const TX = 55.25;
  g.box(TX - 1.5, 0.92, -ZW, TX + 1.5, 2.42, -ZW + 0.04, '#5a4a3a').box(TX - 1.4, 0.7, -ZW, TX + 1.1, 0.9, -ZW + 0.04, '#5a4a3a');
  deck.sign(['The Long Shed, all four shifts', 'BEEN UP: 212', 'NOT BOTHERED: 1,946', 'WILL NOT SAY: 2'], { at: [TX, 1.67, -ZW + 0.05], n: [0, 1], w: 2.86, h: 1.36, style: 'chalk', font: 'hand', ground: '#262c2a', ink: '#eef0e6' });
  deck.sign('went up once and came straight back down: 9', { at: [TX - 0.15, 0.8, -ZW + 0.05], n: [0, 1], w: 2.4, h: 0.17, style: 'chalk', font: 'hand', ground: '#262c2a', ink: '#e9e0b0' });
  // the plates by the hatch
  deck.sign(['Cloth only', 'Up to the Fin Yards'], { at: [XL + 1.25, 1.62, -ZW + 0.02], n: [0, 1], w: 0.82, h: 0.36, style: 'plate', font: 'cond', font2: 'cond', ground: '#d6dde6', ink: '#1e2328' });
  deck.sign(['Shuttles along the axis', 'Every loom in this shed throws along the axis.', 'Set crosswise, a shuttle going spinward weighs', 'a seventh more and comes in 2 cm low.', 'Coming back it is 2 cm high. Both miss the box.'], { at: [XL + 2.35, 1.5, -ZW + 0.02], n: [0, 1], w: 1.3, h: 0.8, style: 'plate', font: 'cond', font2: 'serif', ground: '#e6e9ea', ink: '#1e2328', head: true });
  // a rack of bolts waiting by the door
  for (const [x, y, c] of [[XL + 0.95, 0.15, FEATHERS[0]], [XL + 1.25, 0.15, '#d6dde6'], [XL + 1.1, 0.41, FEATHERS[2]]]) roll(g, x, y, 0.14, -ZW + 0.12, -ZW + 1.32, 10, c);
  deck.zone({ min: [XD - 5, -0.5, -ZW - 0.2], max: [XL + 3, 2.9, -ZW + 5], color: '#ffd9b0', power: 0.3, soft: 2.5, side: 0.8 });
  // the far wall, plain: the ceiling hides it from all but its own end of the shed
  deck.bucket(XEND - 2, 0, 'far').g.quad([XEND, 0, -ZW], [XEND, 0, ZW], [XEND, H, ZW], [XEND, H, -ZW], SLATE);
  yield 'looms: hoist';
}

// furnishings of the shed's own (front toward -z, as the kit models them; tinted faces take the copy's colour)
function protos(deck) {
  // a weaver's post at the end of a rank: a cork board for what they pin up
  deck.proto('setpost', (g) => {
    g.box(-0.025, 0, 0.01, 0.025, H - 0.24, 0.06, '#2b3138', { skip: 'tb' });
    g.box(-0.36, 1.08, -0.01, 0.36, 1.66, 0.01, '#3a3027').box(-0.34, 1.1, -0.016, 0.34, 1.64, -0.01, '#9a7650', { skip: 'b' });
  });
  // the tea trolley: two shelves, an urn, mugs and a tin
  deck.proto('tea', (g) => {
    g.tint(1).box(-0.5, 0.3, -0.3, 0.5, 0.34, 0.3, '#ffffff').box(-0.5, 0.82, -0.3, 0.5, 0.86, 0.3, '#ffffff').tint(0);
    for (const x of [-0.48, 0.46]) for (const z of [-0.28, 0.26]) g.box(x, 0.06, z, x + 0.02, 0.9, z + 0.02, '#8a929a', { skip: 'tb' });
    g.box(0.5, 0.86, -0.25, 0.52, 0.95, 0.25, '#8a929a');
    for (const x of [-0.42, 0.42]) for (const z of [-0.26, 0.26]) g.cyl(x, 0, z, 0.05, 0.05, 0.06, 6, '#20252b');
    g.cyl(-0.18, 0.86, 0, 0.16, 0.15, 0.42, 12, '#b9bec4', { top: '#8a929a' }).cyl(-0.18, 1.28, 0, 0.05, 0.03, 0.06, 6, '#2b3138');
    g.box(-0.36, 1.0, -0.02, -0.31, 1.04, 0.02, '#2b3138');
    const mugs = ['#e8563a', '#fbfdff', '#3f6fc0', '#f2c14e', '#7bc47f', '#d6dde6', '#a34b86', '#fbfdff'];
    for (let i = 0; i < 8; i++) g.cyl(0.08 + (i % 4) * 0.1, 0.86, -0.12 + Math.floor(i / 4) * 0.2, 0.038, 0.035, 0.09, 8, mugs[i], { top: '#3a2618' });
    g.box(0.1, 0.34, -0.2, 0.4, 0.5, 0.2, '#c9563c', { top: '#d6dde6' });
    g.cyl(-0.25, 0.34, 0, 0.12, 0.12, 0.14, 10, '#d0b060', { top: '#e0c070' });
  });
  // a pirn skep: a canvas bin on castors
  deck.proto('skep', (g) => {
    g.tint(1).box(-0.42, 0.1, -0.3, 0.42, 0.62, 0.3, '#ffffff', { skip: 't' }).tint(0);
    for (let i = 0; i < 9; i++) g.cyl(-0.3 + (i % 3) * 0.3, 0.5, -0.15 + Math.floor(i / 3) * 0.15, 0.045, 0.04, 0.12, 6, FEATHERS[(i * 4) % FEATHERS.length]);
    for (const x of [-0.36, 0.36]) for (const z of [-0.24, 0.24]) g.cyl(x, 0, z, 0.045, 0.045, 0.1, 6, '#20252b');
  });
  // a toolbox, and the tackler's lamp
  deck.proto('tools', (g) => { g.tint(1).box(-0.25, 0, -0.12, 0.25, 0.22, 0.12, '#ffffff').tint(0).box(-0.12, 0.22, -0.015, 0.12, 0.27, 0.015, '#2b3138'); });
}

// the people's things, and some of the people's own poses that the kit does not have (front toward -z)
function protos2(deck) {
  const SKINS = '#b07a56', BOOT = '#2b2725';
  // a tackler's legs, out from under a loom: knees up, boots on the floor (origin where they go in under the frame)
  deck.proto('legs', (g) => {
    g.tint(1);
    for (const x of [-0.11, 0.11]) g.tube([[x, 0.1, 0.3], [x, 0.42, -0.38], [x * 1.2, 0.1, -0.72]], 0.065, 6, '#ffffff');
    g.box(-0.21, 0.02, 0.2, 0.21, 0.24, 0.9, '#ffffff').tint(0);
    for (const x of [-0.13, 0.13]) g.box(x - 0.06, 0, -0.86, x + 0.06, 0.15, -0.66, BOOT);
  });
  // somebody asleep on a pile of bolts: on their back, knees up, one arm over their middle, one hanging; cap over the face
  deck.proto('sleeper', (g) => {
    g.tint(1).box(-0.2, 0, -0.36, 0.2, 0.22, 0.3, '#ffffff').tint(0);
    g.blob(0, 0.1, -0.5, [0.1, 0.1, 0.12], 1, SKINS, { shadeBottom: 0.7 });
    g.box(-0.1, 0.14, -0.62, 0.1, 0.24, -0.4, '#2f3b45');
    for (const x of [-0.1, 0.1]) { g.tube([[x, 0.1, 0.28], [x, 0.36, 0.62], [x, 0.06, 0.92]], 0.07, 6, '#3a3f48'); g.box(x - 0.06, 0, 0.88, x + 0.06, 0.13, 1.06, BOOT); }
    g.tint(1).tube([[0.2, 0.16, -0.26], [0.12, 0.26, -0.02], [-0.06, 0.25, 0.08]], 0.05, 5, '#ffffff');
    g.tube([[-0.22, 0.12, -0.26], [-0.34, -0.12, -0.12], [-0.36, -0.36, -0.06]], 0.05, 5, '#ffffff').tint(0);
    g.blob(-0.36, -0.42, -0.05, 0.045, 0, SKINS);
  });
  // a pile of bolts on the floor, along the axis
  deck.proto('pile', (g) => {
    const cs = ['#d6dde6', '#1d74b8', '#e3bd34', '#8d99a8', '#e2603e'];
    [[-0.32, 0.15], [0, 0.15], [0.32, 0.15], [-0.16, 0.42], [0.16, 0.42]].forEach(([x, y], i) => roll(g, x, y, 0.15, -0.8, 0.8, 10, cs[i]));
  });
  // a spare breast beam turned on its side for a card table, with the game on it and two mugs
  deck.proto('beam', (g) => {
    g.box(-0.13, 0, -0.85, 0.13, 0.3, 0.85, '#6b5440', { top: '#7a6048' });
    const card = (x, z, a, c) => g.at(x, 0.302, z, a).box(-0.032, 0, -0.045, 0.032, 0.003, 0.045, c).pop();
    card(0, -0.05, 0.2, '#f4f1ea'); card(0.02, 0.04, -0.4, '#f4f1ea'); card(-0.05, -0.55, 0.1, '#f4f1ea'); card(0.06, 0.55, 2.8, '#f4f1ea');
    card(-0.04, 0.32, 1.2, '#c8403a'); g.box(-0.05, 0.3, -0.3, 0.02, 0.33, -0.21, '#e9e0d0');
    for (const [x, z, c] of [[0.07, -0.72, '#e8563a'], [-0.06, 0.74, '#fbfdff']]) g.cyl(x, 0.3, z, 0.038, 0.035, 0.09, 8, c, { top: '#3a2618' });
  });
  // a supper in a tin, and a flask
  deck.proto('tin', (g) => { g.tint(1).box(-0.1, 0, -0.06, 0.1, 0.07, 0.06, '#ffffff').tint(0).box(-0.1, 0.07, -0.06, 0.1, 0.085, 0.06, '#8a929a'); g.cyl(0.16, 0, 0, 0.035, 0.035, 0.2, 8, '#3f6fc0', { top: '#d6dde6' }); });
  // a notice board on legs
  deck.proto('notice', (g) => {
    for (const x of [-0.66, 0.6]) g.box(x, 0, -0.03, x + 0.06, 2.24, 0.03, '#2b3138');
    g.box(-0.62, 0.98, -0.02, 0.62, 2.24, 0.02, '#3a3027').box(-0.6, 1.0, -0.026, 0.6, 2.22, -0.02, '#9a7650', { skip: 'b' });
  });
  // the hood at the head of the line, where the doffers hang the bolts (origin at the ceiling)
  deck.proto('hood', (g) => {
    g.box(-0.75, -1.05, -1.1, 0.75, 0, 1.1, '#46525f', { skip: 'b' });
    g.box(-0.78, -1.08, -1.12, 0.78, -1.02, 1.12, '#d6dde6', { skip: 't' });
  });
  // a bolt going up the hoist: a roll across the shaft on two chains from a crosshead (origin at the roll's middle)
  deck.proto('hoistbolt', (g) => {
    g.tint(1).at(0.7, 0, 0, 0).rot('z', Math.PI / 2).cyl(0, 0, 0, 0.13, 0.13, 1.4, 12, '#ffffff', { smooth: true, base: true, top: '#e8e2d4' }).pop().pop().tint(0);
    for (const x of [-0.55, 0.55]) g.box(x - 0.012, 0.13, -0.012, x + 0.012, 1.25, 0.012, '#6b737b', { skip: 'tb' });
    g.box(-0.65, 1.25, -0.04, 0.65, 1.33, 0.04, '#3a4048');
  });
  // a bolt on the cross aisle's line, as before (origin: the rail's underside)
  deck.proto('bolt', (g) => {
    g.box(-0.16, 0, -0.04, 0.16, 0.06, 0.04, '#3a4048');
    for (const x of [-0.5, 0.5]) g.box(x - 0.01, -0.33, -0.01, x + 0.01, 0, 0.01, '#8a929a', { skip: 'tb' });
    g.box(-0.52, -0.02, -0.01, 0.52, 0, 0.01, '#8a929a');
    g.tint(1).at(0.7, -0.45, 0, 0).rot('z', Math.PI / 2).cyl(0, 0, 0, 0.13, 0.13, 1.4, 12, '#ffffff', { smooth: true, base: true, top: '#e8e2d4' }).pop().pop().tint(0);
  });
}

// The kit's people (kit/human.js) posed at their own joints, for the two who sign (the way borage_names.js does it):
// an arm swings forward at the shoulder by arms[i] radians and the forearm at the elbow by elbows[i]; 0 is the left
// arm, the figure's +x. The figure faces +z at yaw 0, as the deck's people do.
let FOLK = null;
const FIGS = new Map(), figKey = (o) => (o.cast || 'a1') + '|' + (o.lod || 0);
const aboutX = (y, z, cy, cz, a) => { const dy = y - cy, dz = z - cz, co = Math.cos(a), sn = Math.sin(a); return [cy + dy * co - dz * sn, cz + dy * sn + dz * co]; };
function castFigures(list) {
  FOLK = FOLK || makeFolkKit();
  for (const o of list) if (!FIGS.has(figKey(o))) FIGS.set(figKey(o), FOLK.build({ ...FOLK.CAST[o.cast || 'a1'], lod: o.lod || 0 }));
}
function figure(g, o) {
  const m = FIGS.get(figKey(o)), k = m.k, J = FOLK.J, A = o.arms, E = o.elbows, look = o.look || 0;
  const skin = rgb(o.skin), cols = [rgb('#8a8580'), skin, rgb(o.hair), rgb(o.top), rgb(o.legs), rgb('#2b2725'), rgb('#1b1513')];
  const sy = J.shoulder[1] * k, sz = J.shoulder[2] * k, ey = J.elbow[1] * k, ez = J.elbow[2] * k;
  const P = (q) => {
    let [x, y, z] = q.p; const [ch, wu, wl] = q.rig;
    if (ch === 3 || ch === 4) { [y, z] = aboutX(y, z, ey, ez, -E[ch - 3] * wl); [y, z] = aboutX(y, z, sy, sz, -A[ch - 3] * wu); }
    else if (ch === 5 && look) { const c = Math.cos(look * wu), sn = Math.sin(look * wu); [x, z] = [x * c + z * sn, z * c - x * sn]; }
    return [x, y, z];
  };
  g.at(o.p[0], o.p[1], o.p[2], o.yaw);
  for (const t of m.tris) {
    const c = cols[t.part] || cols[0], ao = (t.v[0].ao + t.v[1].ao + t.v[2].ao) / 3;
    g.tri(P(t.v[0]), P(t.v[1]), P(t.v[2]), [c[0] * ao, c[1] * ao, c[2] * ao]);
  }
  g.pop();
}

// a child's drawing of somebody flying: a blue sky, a sun, a figure with its arms out in its sleeves
function flyerDrawing(g, C, n, w = 0.24, h = 0.2) {
  plate(g, C, n, w, h, '#f4f1ea', 0.05, 0.006);
  plate(g, along(C, n, 0, h * 0.12), n, w * 0.86, h * 0.6, '#9cc8e8', 0.05, 0.007);
  plate(g, along(C, n, w * 0.3, h * 0.3), n, 0.03, 0.03, '#f2c14e', 0.08, 0.008);
  plate(g, along(C, n, -0.01, h * 0.08), n, 0.016, 0.06, '#1e2328', 0.05, 0.008);
  plate(g, along(C, n, -0.01, h * 0.12), n, 0.13, 0.012, '#e8563a', 0.05, 0.0085);
  plate(g, along(C, n, -0.01, h * 0.14), n, 0.1, 0.02, '#e8563a', 0.05, 0.0083);
  plate(g, along(C, n, -0.01, h * 0.15 + 0.03), n, 0.02, 0.02, '#c68e6a', 0.05, 0.0086);
  plate(g, along(C, n, 0, -h * 0.36), n, w * 0.86, h * 0.14, '#7bc47f', 0.05, 0.007);
}
// a cartoon of the day shift: somebody asleep across a loom, with zeds
function cartoon(g, C, n, w = 0.24, h = 0.17) {
  plate(g, C, n, w, h, '#f6f1e6', 0.05, 0.006);
  plate(g, along(C, n, 0, -h * 0.12), n, w * 0.6, 0.02, '#1e2328', 0.05, 0.007);
  for (const x of [-0.07, 0.07]) plate(g, along(C, n, x, -h * 0.28), n, 0.012, 0.05, '#1e2328', 0.05, 0.007);
  plate(g, along(C, n, -0.02, -h * 0.04), n, 0.1, 0.03, '#3f6fc0', 0.05, 0.0075);
  plate(g, along(C, n, -0.085, -h * 0.02), n, 0.028, 0.028, '#c68e6a', 0.05, 0.008);
}

// ---------------------------------------------------------------- what weavers pin up at the end of their ranks
// [lines, style, ground, ink, font]: none of it is about flying, except where it is about not flying
const PINS = [
  [['Spinball pools', 'Round 22, eight draws'], 'card', '#f2e6b8', '#2f2a26', 'cond'],
  [['Low Decks League', 'Long Shed v Dye House', 'Sunday, deck 28'], 'paper', '#efe6cf', '#2f2a26', 'cond'],
  [['Greetings from Sorrel'], 'card', '#cfe0ea', '#27394a', 'italic'],
  [['Greetings from Spelt'], 'card', '#f0d9a8', '#4a2f26', 'italic'],
  [['My daughter flies on Thursdays.', 'I hold the coats.'], 'paper', '#f6f1e6', '#27304a', 'hand'],
  [['Back at the change'], 'card', '#efe6cf', '#2f2a26', 'hand'],
  [['Box sticks at the far end.', 'Tell a tackler.'], 'paper', '#f6f1e6', '#5a2a22', 'hand'],
  [['Do not touch my stool'], 'card', '#ffffff', '#b5402a', 'hand'],
  [['Rank 31 owes rank 30', 'one biscuit'], 'paper', '#f6f1e6', '#27304a', 'hand'],
  [['Choir, Thursday.', 'Bring your own key.'], 'paper', '#e9dcc0', '#2f2a26', 'cond'],
  [['Two more pirns of the red'], 'card', '#ffffff', '#2f2a26', 'hand'],
  [['Birthday sweepstake', 'week 3, one kay'], 'paper', '#e6f0e0', '#2f3b2a', 'cond'],
  [['Tub 14 is mine'], 'card', '#e6f0e0', '#2f3b2a', 'hand'],
  [['9 across?'], 'card', '#ffffff', '#2f2a26', 'hand'],
  [['The sleeves do not', 'come in my size either'], 'paper', '#f6f1e6', '#27304a', 'hand'],
  [['Thank you for the soup'], 'card', '#fff6e6', '#3f6fc0', 'hand'],
  [['Darts final', 'rank 12 v rank 50'], 'paper', '#efe6cf', '#2f2a26', 'cond'],
  [['Swap: two nights for', 'one Sunday. Ask.'], 'paper', '#f6f1e6', '#27304a', 'hand'],
  [['Rota', 'Sweep: Wed', 'Pirns: Sat'], 'paper', '#f6f1e6', '#27304a', 'cond'],
  [['Fixtures', 'Sun: Spool Row (away)', 'Sun: Dye House'], 'paper', '#f2e6b8', '#2f2a26', 'cond'],
  [['Lost: one good scissors.', 'Red handles. MINE.'], 'paper', '#ffffff', '#b5402a', 'hand'],
  [['Allotment, tub 31:', 'beans up'], 'card', '#e6f0e0', '#2f3b2a', 'hand'],
  [['Grandad, 90 today'], 'card', '#f4e0e6', '#5a2a3a', 'italic'],
  [['Quiet please.', 'I am counting.'], 'card', '#ffffff', '#27304a', 'hand'],
  [['Kingfisher shot:', 'warp 4,800 ends'], 'card', '#e8eef4', '#27394a', 'cond'],
];
// a child's drawing: a sheet of paper and some crayon
function drawing(g, C, n, rng, w = 0.2, h = 0.26) {
  plate(g, C, n, w, h, '#f4f1ea', 0.05, 0.006);
  const cols = ['#e8563a', '#3f6fc0', '#f2c14e', '#7bc47f', '#a34b86', '#2f9e96', '#1e2328'];
  for (let i = 0; i < 6; i++) plate(g, along(C, n, rng.f(-w * 0.32, w * 0.32), rng.f(-h * 0.32, h * 0.32)), n, rng.f(0.02, w * 0.5), rng.f(0.015, h * 0.25), rng.pick(cols), 0.05, 0.008 + i * 0.0005);
}
// a photograph of a lake in some Hollow: the water, the far bank rising over it, a white border
function photo(g, C, n, rng, w = 0.2, h = 0.15) {
  plate(g, C, n, w, h, '#ece6d8', 0.05, 0.006);
  const iw = w - 0.024, ih = h - 0.024;
  plate(g, along(C, n, 0, -ih * 0.28), n, iw, ih * 0.44, rng.pick(['#4f8ea0', '#3f7f98', '#5f9aa8']), 0.08, 0.008);
  plate(g, along(C, n, 0, ih * 0.06), n, iw, ih * 0.24, rng.pick(['#7f9b63', '#8aa466', '#6f8f5c']), 0.08, 0.008);
  plate(g, along(C, n, 0, ih * 0.34), n, iw, ih * 0.32, rng.pick(['#b9c8a0', '#c9d0b0', '#a9b890']), 0.12, 0.008);
}
/** the board on one rank's post, and the rank's plate; items: a list of what is on it, or chosen */
function rankBoard(deck, g, j, s, rng, items) {
  const x = rankX(j) + 1.12, z = s * 2.28, n = [0, -s], C = [x, 1.37, z - s * 0.02];
  deck.put('setpost', { p: [x, 0, z], yaw: s > 0 ? 0 : Math.PI });
  deck.sign('Rank ' + (j + 1), { at: [x, 2.0, z - s * 0.03], n, w: 0.4, h: 0.12, style: 'plate', font: 'cond', ground: '#d6dde6', ink: '#1e2328', track: 0.12 });
  const list = items || (() => {
    const a = [], k = 1 + Math.floor(rng() * 3);
    for (let i = 0; i < k; i++) { const r = rng(); a.push(r < 0.14 ? 'drawing' : r < 0.26 ? 'photo' : r < 0.31 ? 'flyer' : r < 0.35 ? 'cartoon' : rng.pick(PINS)); }
    return a;
  })();
  const slots = [[-0.19, 0.1], [0.16, 0.13], [-0.12, -0.15], [0.17, -0.12]];
  list.forEach((it, i) => {
    const [du, dv] = slots[i % slots.length], P = along(C, n, du + rng.f(-0.02, 0.02), dv + rng.f(-0.02, 0.02));
    if (it === 'drawing') drawing(g, P, n, rng);
    else if (it === 'flyer') { flyerDrawing(g, P, n, 0.2, 0.17); deck.sign('not me', { at: along([P[0], P[1], P[2] - s * 0.01], n, 0, -0.11), n, w: 0.12, h: 0.05, style: 'card', font: 'hand', ground: '#f4f1ea', ink: '#c8403a' }); }
    else if (it === 'cartoon') { cartoon(g, P, n, 0.2, 0.14); deck.sign('Day shift', { at: along([P[0], P[1], P[2] - s * 0.01], n, 0, -0.1), n, w: 0.14, h: 0.05, style: 'card', font: 'hand', ground: '#f6f1e6', ink: '#1e2328' }); }
    else if (it === 'photo') photo(g, P, n, rng);
    else {
      const [lines, style, ground, ink, font] = it, h = lines.length > 2 ? 0.2 : lines.length > 1 ? 0.15 : 0.08;
      deck.sign(lines, { at: [P[0], P[1], P[2] - s * 0.008], n, h, maxW: 0.32, style, ground, ink, font, font2: font, head: false });
    }
  });
}

// ---------------------------------------------------------------- the world
export const kittiwakeLooms = {
  id: 'kittiwake-looms',
  title: 'The ones who stay down', drum: 'Kittiwake', row: 'Gull Row', kind: 'a maker drum', light: 18.9,
  line: 'Sleeve cloth is woven on the Low decks, a thousand looms in one shed, every shuttle thrown along the axis so it flies true. The weaver I asked has never been up to the hall. She gets dizzy on a step ladder.',
  tone: '#8da2bf',
  source: 'wander-year.md (Day 60: Kittiwake makes wing-sleeves); three-nights 15-canon.js (Kittiwake: Sleeve Street, feather grey, "Aim wide")',
  sound: { root: 43, scale: 'dorian', pad: 0.35, air: 0.3, hum: 0.75, crowd: 0.2, bells: 0.04, bright: 0.35 },
  *build(ctx) {
    const frame = makeFrame(1.1, 1650, deckRadius(27));
    const x0 = rankX(J0), z0 = colZ(1, 0);
    // pitching up from going toward the hoist (-z) to straight up: the way ahead, and which way is up in the picture
    const pitch = (p, a, d = 6) => [p[0], p[1] + d * Math.sin(a), p[2] - d * Math.cos(a)];
    const climb = (a) => [0, Math.cos(a), Math.sin(a)];
    const P1 = [XD, 1.3 + 2 * (1 - Math.cos(Math.PI / 6)), -ZW - 2 * Math.sin(Math.PI / 6)];
    const P2 = [XD, 1.3 + 2 * (1 - Math.cos(Math.PI / 3)), -ZW - 2 * Math.sin(Math.PI / 3)];
    const path = makePath([
      // close on the loom at the aisle end of rank 12
      { t: 0, p: [x0 - 4.4, 1.45, 1.0], look: [x0 + 3, 0.95, z0 + 2.2] },
      { t: 4, p: [x0 - 2.7, 1.45, 1.45], look: [x0 + 1.6, 0.95, z0 + 3.8] },
      { t: 8.5, p: [x0 - 1.35, 1.55, 1.75], look: [x0 + 0.6, 0.95, z0 + 5.4] },
      // up past its weaver's board into the alley in front of rank 13, over the weavers' heads
      { t: 11, p: [x0 + 1.2, 2.15, 1.9], look: [x0 + 3.5, 1.5, 9.5] },
      { t: 12.8, p: [x0 + 1.55, 2.36, 4.6], look: [x0 + 3.5, 1.6, 12.5] },
      { t: 14.6, p: [x0 + 1.6, 2.36, 8.2], look: [x0 + 7, 1.7, 14] },
      { t: 15.8, p: [x0 + 1.9, 2.36, 9.95], look: [x0 + 12, 1.7, 13.2] },
      { t: 17, p: [x0 + 2.9, 2.36, 10.95], look: [x0 + 18, 0.9, 12] },
      // out over the looms, looking spinward as the field climbs the floor and goes in under the ceiling
      { t: 18.2, p: [x0 + 4.2, 2.36, 11.25], look: [x0 + 30, 0.3, 11.4] },
      { t: 23.5, p: [x0 + 12, 2.38, 11.25], look: [x0 + 40, 0.2, 11.0] },
      // round, and down into the alley in front of rank 18, to the height of the looms
      { t: 25.3, p: [XA - 1.26, 2.36, 11.2], look: [XA + 9, 1.2, 6.5] },
      { t: 26.5, p: [XA - 0.26, 2.3, 10.7], look: [XA + 3.5, 1.0, 4.5] },
      { t: 27.7, p: [XA, 2.2, 9.6], look: [XA + 1.6, 0.9, 3.8] },
      { t: 29.5, p: [XA, 1.6, 7.9], look: [XA + 1.0, 0.95, 2.6] },
      { t: 31.8, p: [XA, 1.35, 5.6], look: [XA - 1.7, 1.25, 3.1] },
      { t: 34, p: [XA + 0.04, 1.35, 3.6], look: [XA + 1.0, 1.2, -3] },
      // through the middle of the tea break, across the main aisle
      { t: 36.3, p: [XA + 0.35, 1.5, 0.6], look: [XA + 1.6, 1.1, -5.5] },
      { t: 38.6, p: [XC - 0.8, 1.65, -2.6], look: [XC + 0.4, 1.25, -9.5] },
      // down the cross aisle, past the weavers of rank 19 and the clubs' board, to the hoist
      { t: 40.8, p: [XC - 0.7, 1.75, -6.3], look: [XC + 1.6, 1.15, -10.5] },
      { t: 43, p: [XC - 0.7, 1.75, -10], look: [XC - 0.2, 1.35, -16] },
      { t: 45.0, p: [XC - 0.65, 1.7, -12.9], look: [XC + 1.65, 0.45, -15.0] },
      { t: 46.8, p: [XC - 0.6, 1.65, -14.9], look: [XC + 1.55, 1.3, -17.6] },
      { t: 48.6, p: [XC - 0.6, 1.6, -16.5], look: [57.0, 1.6, -19.0] },
      { t: 50.4, p: [XC - 0.55, 1.55, -17.6], look: [57.2, 1.6, -19.3] },
      { t: 52.2, p: [XD, 1.4, -21.0], look: [XD - 0.4, 1.45, -27] },
      { t: 53.8, p: [XD, 1.3, -ZW + 0.1], look: [XD, 1.45, -ZW - 6], up: [0, 1, 0] },
      // in at the door, and up the shaft behind the bolts to the opening for the Fin Yards
      { t: 54.8, p: P1, look: pitch(P1, Math.PI / 6), up: climb(Math.PI / 6) },
      { t: 55.8, p: P2, look: pitch(P2, Math.PI / 3), up: climb(Math.PI / 3) },
      { t: 56.8, p: [XD, 3.3, SZM], look: [XD, 12, SZM], up: climb(Math.PI / 2) },
      { t: 65, p: [XD, TOP + 0.8, SZM], up: climb(Math.PI / 2) },
    ], { frame, entryRadius: 0.45, exitRadius: 0.85 });
    const deck = makeDeck(ctx, {
      frame, near: path.points(0.5), seed: 'long shed', clock: 'flight', detail: 30,
      palette: { ...PALETTES.dim, ceiling: CEIL, rib: '#55616e', floor: FLOOR },
      light: { level: 1, lamp: '#ffe2b8', ambUp: '#3e5878', ambDown: '#33496a', ambPower: 0.5, haze: '#22344e', hazeDensity: 0.011 },
      floor: { slab: [2.0, 2.0], wear: 0.6, shine: 0.85, rough: 0.05, lampGlow: 2.6 },
    });
    yield 'looms: path';
    protos(deck); protos2(deck);
    yield* shell(deck, XEND);
    yield* hoist(deck);
    const rng = makeRng('long shed');

    // ---- the looms: what each weaves, how fast, which are stopped; near ones (by the flight) modelled in full
    const looms = [];
    let t0 = performance.now();
    for (let j = 0; j < NR; j++) {
      for (const s of [-1, 1]) for (let k = 0; k < NK; k++) {
        if (!hasLoom(j, s, k)) continue;
        const x = rankX(j), z = colZ(s, k), cloth = weave(rng);
        const first = j === J0 && s === 1 && k === 0, tackled = j === JC + 1 && s === -1 && k === 4;
        const stopped = !first && (tackled || rng() < 0.03);
        looms.push({ x, z, near: deck.dist(x, 1.2, z) < 7.5, phase: rng() * 40, pps: rng.f(2.45, 2.75), run: stopped ? 0 : first ? 2 : 1, paint: rng.pick(PAINTS), cloth: first ? LININGS[2] : cloth, seed: rng() });
      }
      if (performance.now() - t0 > 4) { yield 'looms: looms'; t0 = performance.now(); }
    }
    // the light of their lamps: on the cloth and the floor round each, and thrown up onto the ceiling (none in the cross aisle)
    for (const s of [-1, 1]) for (const [a, b] of s > 0 ? [[0, NR]] : [[0, JC], [JC + 1, NR]]) {
      const zo = s > 0 ? Z1 : -(Z1 + (NK - 1) * PZ);
      deck.lattice({ origin: [rankX(a) + LAMP[0], LAMP[1] - 0.04, zo], spacing: [PX, PZ], count: [b - a, NK], color: '#ffe2b8', power: 0.6, reach: 1.0, drop: 2.6, above: 0.12 });
      deck.lattice({ origin: [rankX(a) + LAMP[0], LAMP[1], zo], spacing: [PX, PZ], count: [b - a, NK], color: '#f4c89c', power: 1.05, reach: 1.45, drop: 0.04, above: 1.15 });
    }
    deck.glow(looms.map((l) => ({ p: [l.x + LAMP[0], LAMP[1] - 0.05, l.z], color: '#ffe6c2', power: 0.85, size: 0.5 })));
    // the main aisle's few cool lamps, the cross aisle's, and the night lamps along the walls
    const aisleLamps = [];
    for (let x = XR0 + 1; x < XEND - 3; x += 9) aisleLamps.push(x);
    for (const x of aisleLamps) {
      deck.bucket(x, 0).g.box(x - 0.6, H - 0.06, 0.2, x + 0.6, H, 0.5, '#2b3138').floor(x - 0.56, 0.23, x + 0.56, 0.47, H - 0.062, '#dce8f8', { down: true, emit: 2.6 });
      deck.glow([{ p: [x, H - 0.1, 0.35], color: '#c4d8f4', power: 1.1, size: 0.7 }]);
    }
    deck.lattice({ origin: [aisleLamps[0], H - 0.1, 0.35], spacing: [9, 1], count: [aisleLamps.length, 1], color: '#9fbbe0', power: 0.55, reach: 3.2, drop: 3.2, above: 0.2 });
    for (let z = -5; z > -ZW + 2; z -= 6) {
      deck.bucket(XC, z).g.box(XC - 0.45, H - 0.06, z - 0.6, XC - 0.15, H, z + 0.6, '#2b3138').floor(XC - 0.43, z - 0.56, XC - 0.17, z + 0.56, H - 0.062, '#dce8f8', { down: true, emit: 2.6 });
      deck.glow([{ p: [XC - 0.3, H - 0.1, z], color: '#c4d8f4', power: 1.1, size: 0.7 }]);
    }
    deck.zone({ min: [XC - 2.1, -0.5, -ZW + 1], max: [XC + 2.1, 2.9, -2.4], color: '#a9c2e6', power: 0.4, soft: 1.6, side: 0.6 });
    for (let x = 6; x < XEND - 2; x += 12) for (const s of [-1, 1]) deck.glow([{ p: [x, 2.3, s * (ZW - 0.06)], color: '#8fb0e0', power: 0.6, size: 0.4 }]);
    // the cross aisle's floor, paler, with its edge lines; its overhead line, and the hood at its head
    {
      const b = deck.bucket(XC, -12);
      b.f.tint(1).floor(XC - 2.12, -ZW, XC + 2.12, -AW, 0.003, AISLE, { emit: 0.22 }).tint(0);
      for (const s of [-1, 1]) b.g.floor(XC + s * 2.02 - 0.04, -ZW, XC + s * 2.02 + 0.04, -AW, 0.009, '#b9c3cf', { emit: 0.12 });
      b.g.box(XL - 0.05, RAILY, -ZW, XL + 0.05, RAILY + 0.03, -1.2, '#8a929a');
      b.g.box(XL - 0.012, RAILY + 0.03, -ZW, XL + 0.012, RAILY + 0.13, -1.2, '#6b737b', { skip: 'tb' });
      b.g.box(XL - 0.05, RAILY + 0.13, -ZW, XL + 0.05, RAILY + 0.16, -1.2, '#6b737b');
      for (let z = -3.5; z > -ZW; z -= 3) b.g.box(XL - 0.02, RAILY + 0.16, z - 0.02, XL + 0.02, H, z + 0.02, '#2b3138', { skip: 'tb' });
      deck.put('hood', { p: [XL, H, -1.9], yaw: 0 });
      deck.sign(['Days since', 'a shuttle flew', '41'], { at: [XL, 2.42, -0.79], n: [0, 1], w: 0.6, h: 0.5, style: 'chalk', font: 'hand', ground: '#262c2a', ink: '#eef0e6', head: false });
      deck.sign(['AIM', 'WIDE'], { at: [XL - 0.76, 2.6, -1.9], n: [-1, 0], w: 0.42, h: 0.36, style: 'plate', font: 'cond', ground: '#d6dde6', ink: '#1e2328' });
      deck.sign(['and aim', 'for the tea'], { at: [XL - 0.76, 2.17, -1.9], n: [-1, 0], w: 0.4, h: 0.26, style: 'chalk', font: 'hand', ground: '#3b4a5c', ink: '#f2f0e4' });
    }
    yield 'looms: lamps';

    // ---- the boards at the ends of the ranks; the card's weaver's own (none where the flight goes by, or in the cross aisle)
    const bg = deck.bucket(XC, 0, 'pins').g;
    for (let j = 0; j < NR; j++) for (const s of [-1, 1]) {
      if ((j === J0 - 1 && s === 1) || j === JC - 1 || (j === JC && s < 0)) continue;
      if (j === J0 && s === 1) rankBoard(deck, bg, j, s, rng, [[['No, I have not been up.', 'Yes, I am sure.'], 'chalk', '#262c2a', '#eef0e6', 'hand'], 'drawing', 'photo', [['Thank you for the soup'], 'card', '#fff6e6', '#3f6fc0', 'hand']]);
      else rankBoard(deck, bg, j, s, rng);
      if (performance.now() - t0 > 4) { yield 'looms: boards'; t0 = performance.now(); }
    }
    yield 'looms: boards';

    // ---- a weaver's own corner, on the backs of rank 17 in the alley the flight comes down: a rota, the fixtures, a
    // child's drawing of somebody flying ("not me"), a lake, and a cartoon of the day shift
    {
      const x = rankX(JC - 1) + 0.86, z = 4.75, n = [1, 0], C = [x + 0.05, 1.3, z];
      bg.box(x - 0.025, 0, z - 0.025, x + 0.025, H - 0.24, z + 0.025, '#2b3138', { skip: 'tb' });
      bg.box(x + 0.02, 0.92, z - 0.5, x + 0.04, 1.68, z + 0.5, '#3a3027').box(x + 0.04, 0.94, z - 0.48, x + 0.046, 1.66, z + 0.48, '#9a7650');
      const P = (du, dv) => along(C, n, du, dv);
      deck.sign(['Rota', 'Sweep: Mon, Thu', 'Pirns: Tue, Fri', 'Tea: when asked'], { at: P(-0.3, 0.18), n, w: 0.3, h: 0.27, style: 'paper', font: 'cond', font2: 'hand', ground: '#f6f1e6', ink: '#27304a', head: true });
      deck.sign(['Long Shed Eleven', 'Sun 4th: Dye House', 'Sun 11th: Spool Row', 'Sun 18th: the Day Shift'], { at: P(0.03, 0.18), n, w: 0.32, h: 0.27, style: 'paper', font: 'cond', font2: 'cond', ground: '#f2e6b8', ink: '#2f2a26', head: true });
      flyerDrawing(bg, P(0.33, 0.2), n);
      deck.sign('not me', { at: P(0.33, 0.04), n, w: 0.14, h: 0.06, style: 'card', font: 'hand', ground: '#f4f1ea', ink: '#c8403a' });
      photo(bg, P(-0.3, -0.16), n, rng, 0.22, 0.16);
      cartoon(bg, P(0.04, -0.15), n);
      deck.sign('Day shift, hard at it', { at: P(0.04, -0.27), n, w: 0.26, h: 0.05, style: 'card', font: 'hand', ground: '#f6f1e6', ink: '#1e2328' });
      deck.sign('zzz', { at: [C[0] + 0.012, C[1] - 0.09, z - 0.09], n, w: 0.07, h: 0.04, style: 'card', font: 'hand', ground: '#f6f1e6', ink: '#3f6fc0' });
      deck.sign(['Back at', 'the change'], { at: P(0.33, -0.18), n, w: 0.14, h: 0.12, style: 'card', font: 'hand', ground: '#efe6cf', ink: '#2f2a26' });
    }

    // ---- the tea break, where the alley meets the main aisle: the trolley and its keeper, one holding forth and four
    // hearing it out, a card game on a spare beam; the flight goes through the middle of it
    {
      const XT = XA + 2.1, ZT = 0.3;
      deck.put('tea', { p: [XT, 0, ZT], yaw: Math.PI / 2, color: '#d6dde6' });
      deck.sign('Tea', { at: [XT - 0.31, 1.06, ZT + 0.1], n: [-1, 0], w: 0.36, h: 0.14, style: 'board', font: 'serif', ground: '#1e2328', ink: '#f2c14e' });
      deck.sign(['No flying talk', 'before four'], { at: [XT - 0.31, 0.6, ZT - 0.15], n: [-1, 0], w: 0.4, h: 0.2, style: 'chalk', font: 'hand' });
      deck.put('beam', { p: [XA - 1.3, 0, -0.5], yaw: 0 });
      const face = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);
      const F = [XT - 0.4, 0, -1.25], mid = [XT - 0.9, 0, 0.1];
      deck.people([
        { p: [XT + 0.8, 0, ZT], yaw: -Math.PI / 2, color: '#a34b86' },                    // the trolley's keeper
        { p: F, yaw: face(F, mid), color: '#c9563c', scale: 1.04 },                        // holding forth
        { p: [XT - 0.95, 0, 1.35], yaw: face([XT - 0.95, 0, 1.35], F), color: '#3f8a7a' },
        { p: [XT + 0.55, 0, -0.75], yaw: face([XT + 0.55, 0, -0.75], F) + 0.3, color: '#e7e1d3' },
        { p: [XT + 0.9, 0, 1.25], yaw: face([XT + 0.9, 0, 1.25], F), color: '#2f3b45' },
        { p: [XT - 0.45, 0, -2.35], yaw: face([XT - 0.45, 0, -2.35], F), color: '#e2c14a' },
        { p: [XA - 1.85, 0.0, -0.95], sit: true, yaw: Math.PI / 2, color: '#4f6f8f' },    // the card game
        { p: [XA - 1.85, 0.0, 0.0], sit: true, yaw: Math.PI / 2 - 0.2, color: '#d98c2b' },
        { p: [XA - 0.72, 0.0, -0.95], sit: true, yaw: -Math.PI / 2, color: '#7a4a2e' },
        { p: [XA - 0.72, 0.0, 0.05], sit: true, yaw: -Math.PI / 2 + 0.25, color: '#6f9a3e' },
        { p: [XA - 1.55, 0, -1.95], yaw: 0.2, color: '#b5553f' },                          // watching the cards
      ]);
      deck.zone({ min: [XA - 3, -0.5, -2.4], max: [XT + 1.5, 2.9, 2.4], color: '#ffd9b0', power: 0.22, soft: 1.5, side: 0.7 });
    }

    // ---- down the cross aisle: the weavers of rank 19 at their looms, and the shed's own particular people
    const X19 = rankX(JC + 1) - 1.45, X17 = rankX(JC - 1) + 1.0;
    const cz = (k) => colZ(-1, k);
    // asleep on a pile of bolts, under a card saying not to
    deck.put('pile', { p: [X17 + 0.4, 0, -4.3], yaw: 0 });
    deck.put('sleeper', { p: [X17 + 0.4, 0.57, -4.25], yaw: Math.PI, color: '#5b4b9a' });
    bg.box(X17 - 0.12, 0, -5.4, X17 - 0.08, 1.75, -5.36, '#2b3138');
    deck.sign(['Bolts are not', 'for sleeping on'], { at: [X17 - 0.06, 1.5, -5.38], n: [1, 0], w: 0.34, h: 0.18, style: 'card', font: 'hand', ground: '#ffffff', ink: '#b5402a' });
    deck.sign('shh', { at: [X17 - 0.06, 1.33, -5.36], n: [1, 0], w: 0.1, h: 0.06, style: 'card', font: 'hand', ground: '#f6f1e6', ink: '#27304a' });
    // reading at a loom that minds itself
    deck.put('stool', { p: [X19 + 0.2, 0, cz(1) - 0.3], yaw: 0, color: '#5e6b78' });
    deck.sign(['The Long', 'Way Round'], { at: [X19 - 0.12, 0.98, cz(1) - 0.3], n: [-1, 0], w: 0.2, h: 0.15, style: 'paper', font: 'serif', ground: '#3f6fc0', ink: '#f4f1ea', both: 0.02 });
    // a child with somebody's supper, and the somebody
    deck.put('tin', { p: [X19 - 0.2, 0.64, cz(2) - 0.2], yaw: Math.PI / 2, color: '#c8403a' });
    // talking across the clatter in signs of their own: one at her loom, one over by the warp beams of rank 17
    {
      const SIGNERS = [
        { cast: 'b2', lod: 0, p: [X19 + 0.15, 0, cz(3) + 0.1], yaw: -Math.PI / 2 + 0.1, skin: '#8a5a3c', hair: '#1c1816', top: '#a34b86', legs: '#2f3340', arms: [0.45, 0.62], elbows: [1.35, 2.15], look: 0.1 },
        { cast: 'a2', lod: 0, p: [X17 + 0.05, 0, cz(3) - 0.15], yaw: Math.PI / 2 - 0.1, skin: '#e0b48e', hair: '#5a3d28', top: '#3a6ea5', legs: '#34363e', arms: [0.7, 0.2], elbows: [1.9, 0.5], look: -0.1 },
      ];
      castFigures(SIGNERS);
      yield 'looms: signers';
      const fg = new Geo();
      for (const o of SIGNERS) figure(fg, o);
      deck.group.add(fg.mesh(litMaterial(deck.rig, { bend: frame, soft: 0.45 }), frame));
    }
    // a tackler under a stopped loom, only his legs out, his tools and lamp, and the loom's tag
    deck.put('legs', { p: [rankX(JC + 1) - 0.88, 0, cz(4) + 0.15], yaw: Math.PI / 2, color: '#4f6f8f' });
    deck.put('tools', { p: [X19 - 0.15, 0, cz(4) - 0.6], yaw: 0.3, color: '#c9563c' });
    deck.glow([{ p: [rankX(JC + 1) - 0.4, 0.3, cz(4)], color: '#fff1d8', power: 1.6, size: 0.35 }]);
    deck.sign(['Stopped.', 'Tackler under.'], { at: [rankX(JC + 1) - 0.93, 0.8, cz(4) - 0.4], n: [-1, 0], w: 0.3, h: 0.17, style: 'card', font: 'hand', ground: '#f2c14e', ink: '#1e2328' });
    deck.people([
      { p: [X19 + 0.1, 0, cz(0) + 0.2], yaw: Math.PI / 2 + 0.3, color: '#2f9e96' },
      { p: [X19 + 0.2, 0.44, cz(1) - 0.3], sit: true, yaw: -Math.PI / 2, color: '#e7e1d3' },        // the reader
      { p: [X19 + 0.25, 0, cz(2) - 0.1], yaw: -Math.PI / 2 - 0.2, color: '#d98c2b' },               // the somebody
      { p: [X19 - 0.45, 0, cz(2) - 0.25], child: true, yaw: Math.PI / 2 + 0.15, color: '#e8563a' }, // the child
      { p: [X19 + 0.15, 0, cz(5) + 0.35], yaw: Math.PI / 2 - 0.45, color: '#8c8577' },              // an old hand
      { p: [X19 + 0.1, 0, cz(5) - 0.3], yaw: Math.PI / 2 + 0.35, color: '#6cc0dc', scale: 0.95 },   // and a new one
      { p: [X19 + 0.1, 0, cz(6) - 0.2], yaw: Math.PI / 2, color: '#c7a36a' },
    ]);
    // the clubs' board, on its legs by the warp beams of rank 17, turned to catch whoever comes down the aisle
    {
      const bx = 57.35, zb = -18.6, n = [0.446, 0.894], C = [bx + n[0] * 0.03, 1.6, zb + n[1] * 0.03];
      deck.put('notice', { p: [bx, 0, zb], yaw: Math.atan2(-n[0], -n[1]) });
      const N = (du, dv, lines, w, h, ground, ink, font = 'cond') => deck.sign(lines, { at: along(C, n, du, dv), n, w, h, style: 'paper', font, font2: font === 'cond' ? 'serif' : font, ground, ink, head: true });
      deck.sign('Night shift clubs', { at: along(C, n, 0, 0.5), n, w: 0.9, h: 0.13, style: 'board', font: 'cond', ground: '#1e2328', ink: '#fbfdff', track: 0.14 });
      N(-0.4, 0.25, ['Darts', 'Tuesdays at the change,', 'by the warp room'], 0.36, 0.22, '#efe6cf', '#2f2a26');
      N(0.0, 0.26, ['Choir', 'Thursdays. We are not', 'good. Come anyway.'], 0.36, 0.22, '#e6f0e0', '#2f3b2a');
      N(0.4, 0.24, ['Spinball', 'Long Shed Eleven', 'v Dye House, Sunday'], 0.36, 0.22, '#f2e6b8', '#2f2a26');
      N(-0.4, -0.04, ['Tub gardening', 'Bring a cutting'], 0.34, 0.18, '#e6f0e0', '#2f3b2a');
      N(0.0, -0.03, ['Walking Club', 'We walk.', 'On the floor.'], 0.36, 0.24, '#ffffff', '#3f6fc0');
      N(0.4, -0.05, ['Chess by slate', 'Rank 40 to move', '(rank 40, it is you)'], 0.36, 0.22, '#efe6cf', '#2f2a26');
      N(-0.2, -0.36, ['Works outing to the flying hall', 'the 14th. Names:'], 0.62, 0.2, '#cfe0ea', '#27394a');
      deck.sign('we went last year', { at: along([C[0] + n[0] * 0.01, C[1], C[2] + n[1] * 0.01], n, 0.35, -0.4), n, w: 0.36, h: 0.09, style: 'card', font: 'hand', ground: '#f6f1e6', ink: '#b5402a' });
    }
    // a slate on the warp beams, and an answer
    bg.box(X17 - 0.12, 0, -9.85, X17 - 0.08, 1.9, -9.81, '#2b3138');
    deck.sign(['Some of', 'us like', 'the floor'], { at: [X17 - 0.06, 1.62, -9.83], n: [1, 0], w: 0.3, h: 0.4, style: 'chalk', font: 'hand', ground: '#3b4a5c', ink: '#f2f0e4' });
    deck.sign(['speak for', 'yourself,', 'rank 51'], { at: [X17 - 0.06, 1.12, -9.83], n: [1, 0], w: 0.3, h: 0.36, style: 'chalk', font: 'hand', ground: '#3b4a5c', ink: '#f2c14e' });
    // the hoist's keeper by the door with the paper; the card's weaver and her step ladder at the start
    deck.people([{ p: [XD + 1.15, 0.44, -ZW + 0.9], sit: true, yaw: -0.4, color: '#7a4a2e' }]);
    deck.put('stool', { p: [XD + 1.15, 0, -ZW + 0.9], yaw: 0, color: '#5e6b78' });
    deck.sign(['Low Decks News', 'Long Shed to play Dye House'], { at: [XD + 1.08, 0.98, -ZW + 1.3], n: [0, 1], w: 0.42, h: 0.3, style: 'paper', font: 'serif', font2: 'cond', both: true });
    deck.people([{ p: [x0 - 1.5, 0, z0 + 2.2], yaw: -2.7, color: '#6cc0dc', skin: '#d9a87c' }]);
    deck.put('ladder', { p: [x0 - 1.62, 0, z0 + 3.75], yaw: Math.PI / 2, color: '#d6dde6' });
    yield 'looms: people';

    // ---- the weavers: one to each set of four looms, at one of them or walking the alley along the set (not in the
    // alleys the flight comes down, nor rank 19's, who are placed above)
    const spots = [], pace = (p, v, ph, color, o = {}) => deck.pacers.push({ p: [p[0] - v[0] * ph * 400, 0, p[2] - v[2] * ph * 400], yaw: Math.atan2(v[0], v[2]), drift: [v[0], 0, v[2], 400], phase: ph, color, scale: rng.f(0.93, 1.06), ...o });
    const flown = (j, s) => s > 0 && (j === J0 + 1 || j === JC);
    for (let j = 0; j < NR; j++) for (const s of [-1, 1]) for (const k0 of [0, 4]) {
      if ((j === J0 && s === 1 && k0 === 0) || (s < 0 && (j === JC || j === JC + 1)) || flown(j, s)) continue;
      const ax = rankX(j) - 1.72;
      if (rng() < 0.22) {
        // walking the alley slowly, looking at each loom as they pass (on the flight's clock, so never at a line's end:
        // 21 m in the flight, from one end of the alley toward the other)
        const out = rng() < 0.5, dirz = out ? s : -s, zs = out ? s * (Z1 - 0.6) : s * (ZW - 1.3);
        pace([ax, 0, zs], [0, 0, dirz * 0.32], 0.06 + rng() * 0.02, rng.pick(CLOTH));
      } else {
        const k = k0 + Math.floor(rng() * 4), z = colZ(s, k) + rng.f(-0.55, 0.55), x = rankX(j) - rng.f(1.28, 1.42);
        if (hasLoom(j, s, k) && deck.clear(x, 1.2, z, 0.9)) spots.push({ p: [x, 0, z], yaw: Math.PI / 2 + rng.f(-0.5, 0.5), color: rng.pick(CLOTH) });
      }
    }
    // on the +z side, where the wide views look, a second weaver to each set (so one at about every other loom), and
    // here and there one up a step ladder changing a lamp tube, head and shoulders over the looms
    {
      const r2 = makeRng('kittiwake looms: the far field');
      for (let j = J0 + 1; j < NR; j++) for (const k0 of [0, 4]) {
        if (flown(j, 1)) continue;
        const k = k0 + 2 + r2.i(-1, 1), z = colZ(1, k) + r2.f(-0.5, 0.5), x = rankX(j) - r2.f(1.25, 1.35);
        if (j < JC && Math.abs(z - 11.25) < 1.3) continue;      // (not right under the flight's look over the field)
        if (deck.clear(x, 1.2, z, 0.7)) spots.push({ p: [x, 0, z], yaw: Math.PI / 2 + r2.f(-0.6, 0.6), color: r2.pick(CLOTH) });
      }
      // the ranks just ahead of the look over the field, where an alley shows from above: a weaver at nearly every loom,
      // and the far end of the alley the flight comes down later (beyond where it goes)
      const near = (x, z) => spots.some((q) => Math.abs(q.p[0] - x) < 0.7 && Math.abs(q.p[2] - z) < 0.7);
      for (let j = JC; j <= JC + 12; j++) for (let k = j === JC ? 4 : 0; k < NK; k++) {
        if (r2() < 0.2) continue;
        const z = colZ(1, k) + r2.f(-0.5, 0.5), x = rankX(j) - r2.f(1.25, 1.35);
        if (!near(x, z)) spots.push({ p: [x, 0, z], yaw: Math.PI / 2 + r2.f(-0.6, 0.6), color: r2.pick(CLOTH) });
      }
      const up = [[13, 6], [15, 5], [19, 2], [21, 5], [24, 3], [27, 6], [29, 1], [33, 4], [36, 2], [40, 6], [44, 3], [49, 5], [53, 1], [58, 4], [26, -3], [47, -6]];
      // more up ladders across the field the flight looks over spinward (a tackler at a belt, a lamp, a shaft's oil cup)
      for (let i = 0; i < 38; i++) { const j = i < 14 ? r2.i(19, 30) : r2.i(19, 54), k = r2.i(1, 6); if (!up.some((q) => Math.abs(q[0] - j) < 2 && q[1] === k)) up.push([j, k]); }
      for (const [j, k] of up) {
        const s = k < 0 ? -1 : 1, z = colZ(s, Math.abs(k)) + 0.35, x = rankX(j) - 1.55;
        deck.put('ladder', { p: [x, 0, z], yaw: 0, color: '#d6dde6' });
        spots.push({ p: [x + 0.05, 0.875, z - 0.08], yaw: Math.PI / 2 + r2.f(-0.3, 0.3), color: r2.pick(CLOTH) });
      }
    }
    // tacklers, doffers and sweepers about the field: a second person in some alleys, at a loom or between two
    for (let i = 0; i < 70; i++) {
      const j = rng.i(0, NR - 1), s = rng() < 0.5 ? -1 : 1, k = rng.i(0, NK - 1);
      if (!hasLoom(j, s, k) || flown(j, s) || (s < 0 && Math.abs(j - JC) <= 1)) continue;
      const x = rankX(j) - rng.f(1.3, 1.75), z = colZ(s, k) + rng.f(-1.2, 1.2);
      if (deck.clear(x, 1.2, z, 1.1)) spots.push({ p: [x, 0, z], yaw: rng.f(-3.1, 3.1), color: rng.pick(CLOTH) });
    }
    deck.people(spots);
    // in the main aisle: carriers and sweepers going about, none of them near where the flight crosses it
    for (let i = 0; i < 16; i++) {
      const v = (rng() < 0.5 ? 1 : -1) * rng.f(0.45, 0.9), z = rng.pick([-1.45, -0.6, 0.7, 1.4]);
      pace([v > 0 ? rng.f(64, 140) : rng.f(122, 195), 0, z], [v, 0, 0], 0.06 + rng() * 0.02, rng.pick(CLOTH));
    }
    // a carrier up the cross aisle with a skep of pirns, from the hoist toward the main aisle; the flight meets her
    {
      const ph = 0.07, v = [0, 0, 0.4], p = [XC + 0.4, 0, -22.6], T = 400;
      pace(p, v, ph, '#e2c14a', { scale: 1.0 });
      deck.put('skep', { p: [p[0], 0, p[2] + 0.85 - v[2] * ph * T], yaw: 0, drift: [0, 0, v[2], T], phase: ph, color: '#c9b48a' });
    }
    // bolts riding the cross aisle's line from the hood to the hatch, one every 4 m at half a metre a second
    {
      const Z0 = -1.6, Z9 = -ZW - 1.0, LL = Z0 - Z9, VB = 0.5, TB = LL / VB, nb = Math.floor(LL / 4);
      for (let i = 0; i < nb; i++) deck.put('bolt', { p: [XL, RAILY, Z0], yaw: 0, drift: [0, 0, -VB, TB], phase: (0.31 + i / nb) % 1, color: weave(rng)[1] });
      // and up the hoist, slower, on their chains
      const Y0 = -1.5, Y9 = TOP + 3, HL = Y9 - Y0, VH = 0.45, TH = HL / VH;
      for (let i = 0; i < 4; i++) deck.put('hoistbolt', { p: [XD, Y0, SZ1 + 0.3], yaw: 0, drift: [0, VH, 0, TH], phase: (0.12 + i / 4) % 1, color: weave(rng)[1] });
    }
    yield 'looms: walkers';

    yield* finish(deck);
    const scene = new Scene();
    scene.add(deck.group);
    yield 'looms: deck';
    const lm = loomMeshes(looms, deck.rig, frame);
    for (const m of lm.meshes) scene.add(m);
    yield '~looms: looms';
    const look = { exposure: 1.55, bloom: 0.26, threshold: 0.85, spread: 1, vignette: 0.5, grain: 0.035, saturation: 1.06, contrast: 1.06, lift: [0.0, 0.004, 0.014] };
    return {
      scene, path, deck, near: 0.08, far: 700, look,
      portal: { shape: 'rect', width: 1.4, height: 2.1, rim: false, mist: '#ffe0b8' },
      update(t) { deck.tick(t); },
    };
  },
};
