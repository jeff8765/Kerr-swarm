// The Din's quiet side (lm_horns.js builds it): the cab lobby, the felt corridor with LAST QUIET STEP in its floor,
// then three doors 12, 26 and 46 cm thick with a lock between each pair (merrow-rows.md). In the first lock, ear wool;
// in the second, TURN YOUR COAT, and on Friday nights a white-haired woman with a slate. The doors are felt over birch,
// two leaves each, and swing open as you come and shut behind you with a soft enormous thump.
import { floor, ceiling, wall, lamp, warm } from '../../world/kit.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { C, Q, REGION } from './lm_horns_parts.js';
import { QUIET_SIDE, EAR_WOOL_ON, EAR_WOOL_OFF, COAT, STALL_TALK } from './lm_horns_words.js';
import { PI, say, toast, sfx, custom, flag, give, has, berth, ownMesh, orient, chalkBoard, chalkNote, castSpot, hours, dayName, within } from './lm_horns_kit.js';

const H = Q.h;
// which way a leaf turns: +1 if orient(+a) carries a leaf's +z edge toward +x (checked in the pictures)
const SW = -1;

export function buildDoors(ctx) {
  const { game, s, f } = ctx, g = s.g, L = Q.lobby;
  const clipL = [L.x0 - 0.2, -0.2, L.z0 - 0.2, Q.d1[0] + 0.1, H + 0.1, L.z1 + 0.2];
  // ---- the lobby and the corridor: felt walls in sloe bloom and lichen, a cork floor, a felt ceiling
  floor(s, L.x0, L.z0, L.x1, L.z1, 0, 'speckle', '#8a7a62');
  floor(s, Q.corr[0], -Q.hw, Q.d3[1], Q.hw, 0, 'felt', C.lichen);
  ceiling(s, L.x0, L.z0, L.x1, L.z1, H, 'felt', '#5a5f72');
  ceiling(s, Q.corr[0], -Q.hw, Q.d3[1], Q.hw, H, 'felt', '#5a5f72');
  const fw = { tint: C.felt, mat: 'felt', t: 0.2, skirt: C.yew, dado: { h: 1.0, mat: 'felt', tint: C.yew } };
  wall(s, L.x0, L.z0, L.x0, L.z1, 0, H, fw);
  for (const sd of [-1, 1]) {
    wall(s, L.x0, sd * L.z1, L.x1, sd * L.z1, 0, H, fw);
    wall(s, L.x1, sd * Q.hw, L.x1, sd * L.z1, 0, H, fw);
    wall(s, L.x1, sd * Q.hw, Q.d3[1], sd * Q.hw, 0, H, fw);
  }
  // felt quilting on the corridor walls: three layers, read as three steps
  s.deco(() => {
    for (const sd of [-1, 1]) for (let x = Q.corr[0] + 0.2; x < Q.d1[0] - 0.2; x += 0.62) {
      g.mat('felt', (Math.round(x * 3) % 2) ? '#555a70' : '#4d6050'); g.box(x, 0.3, Math.min(sd * (Q.hw - 0.19), sd * (Q.hw - 0.11)), x + 0.5, H - 0.3, Math.max(sd * (Q.hw - 0.19), sd * (Q.hw - 0.11)), { bevel: 0.03 });
    }
    for (const sd of [-1, 1]) for (let z = L.z0 + 0.3; z < L.z1 - 0.3; z += 0.85) { if (Math.abs(z - 1.6 * Math.sign(z)) < 1.2) continue; g.mat('felt', '#555a70'); g.box(L.x0 + 0.11, 0.4, z, L.x0 + 0.18, H - 0.3, z + 0.7, { bevel: 0.03 }); void sd; }
  });
  berth(s, L.x0 + 0.1, 0, -1.6, PI / 2, { id: 'sloe-horns', label: 'CABS', sub: 'Bellowside · deck 44' });
  berth(s, L.x0 + 0.1, 0, 1.6, PI / 2, { id: 'sloe-horns', label: 'CABS', sub: 'the quiet side' });
  lamp(s, 'globe', -10.5, H - 0.1, 0, { K: 2900, power: 0.9, clip: clipL, drop: 0.5 });
  lamp(s, 'globe', -6.8, H - 0.1, 0, { K: 2900, power: 0.5, clip: clipL, drop: 0.4 });
  // benches in the lobby for people waiting for the doors, the hush's soles in pairs by the wall
  prop(s, 'bench', -11.5, 0, -3.0, 0, { w: 1.8 }); prop(s, 'bench', -11.5, 0, 3.0, PI, { w: 1.8 });
  s.spot('sit', -11.9, 0.45, -2.95, 0, { tags: ['wait', 'din'] }); s.spot('sit', -11.1, 0.45, 2.95, PI, { tags: ['wait', 'din'] });
  s.spot('stand', -9.0, 0, -2.4, PI / 2, { tags: ['wait', 'din'] });
  // ---- LAST QUIET STEP: a slate let into the floor
  const B = chalkBoard(game, 'sloe-horns.step', 512, 128, null, [QUIET_SIDE.step], { caps: true, max: 90 });
  if (B && B.rect) {
    const r = B.rect, uv = [r.u0, r.v1, r.u1, r.v0], x0 = -6.75, x1 = -6.05, z0 = -0.9, z1 = 0.9;
    s.deco(() => { g.mat('wood', C.yew); g.box(x0 - 0.05, 0, z0 - 0.05, x1 + 0.05, 0.012, z1 + 0.05, { faces: 'Y' }); g.atlas(r.page, { rough: 0.7 }); g.quad([x0, 0.016, z0], [x0, 0.016, z1], [x1, 0.016, z1], [x1, 0.016, z0], { uv }); });
  }
  s.interact({ x: -6.4, y: 0.5, z: 0, radius: 1.3, prompt: 'Read the slate in the floor', onUse: (gm) => say(gm, 'In the floor', ['A slate let into the felt, edge to edge, worn pale in the middle by feet: LAST QUIET STEP.']) });
  sign(s, { kind: 'plate', text: QUIET_SIDE.shut, palette: [C.slate, C.chalk] }, -7.4, 2.15, -Q.hw + 0.1, { face: 'Z', w: 1.5, h: 0.3 });
  chalkNote(s, game, 'sloe-horns.proud', null, [QUIET_SIDE.proud], -7.4, 1.45, Q.hw - 0.1, 1.2, 0.42, 'z', { max: 70 });
  s.interact({ x: -7.4, y: 1.6, z: 0, radius: 1.2, prompt: 'Read the quiet side', onUse: (gm) => say(gm, 'The quiet side', ['On a plate, screwed on and painted over twice: SHUT ALL THREE DOORS. ALL THREE.', 'Opposite, in a neighbour\'s chalk, kept fresh: WE ARE PROUD OF THEM. FROM HERE.']) });
  // ---- the three doors and the locks between
  doorway(ctx, Q.d1, 0, '#6b6f84', QUIET_SIDE.doors[0]);
  doorway(ctx, Q.d2, 1, '#5a5f72', QUIET_SIDE.doors[1]);
  doorway(ctx, Q.d3, 2, C.verDk, QUIET_SIDE.doors[2]);
  sign(s, { kind: 'plate', text: QUIET_SIDE.fault, palette: [C.verDk, '#f3e3b0'] }, Q.d3[0] - 0.02, 2.62, 0, { face: 'x', w: 1.5, h: 0.24 });
  lamp(s, 'sconce', -4.4, 2.3, -Q.hw + 0.05, { face: 'Z', K: 2800, power: 0.35, clip: [Q.d1[0], 0, -Q.hw, Q.d2[1], H, Q.hw] });
  lamp(s, 'sconce', -1.7, 2.3, -Q.hw + 0.05, { face: 'Z', K: 2700, power: 0.6, clip: [Q.d2[0], 0, -Q.hw, Q.d3[1], H, Q.hw] });
  firstLock(ctx);
  secondLock(ctx);
  s.path([[-12, 0], [-8, 0], [-4.4, 0], [-1.7, 0], [1.5, 0], [6, 0]], { width: 1.2 });
}

// One doorway: the jambs and lintel as deep as the door is thick, and two felt leaves that swing toward the Din.
function doorway(ctx, span, k, col, plate) {
  const { s, f } = ctx, g = s.g, x0 = span[0], x1 = span[1], t = x1 - x0, ow = Q.ow;
  s.structure(() => {
    g.mat('wood', '#7a6248'); for (const sd of [-1, 1]) g.box(x0, 0, Math.min(sd * ow, sd * Q.hw), x1, H, Math.max(sd * ow, sd * Q.hw), { bevel: 0.01 });
    g.box(x0, 2.4, -ow, x1, H, ow, { bevel: 0.01 });
    g.mat('cast', C.brass); g.box(x0 - 0.01, 2.4, -ow, x1 + 0.01, 2.43, ow);
  });
  for (const sd of [-1, 1]) s.solid(x0, 0, Math.min(sd * ow, sd * Q.hw), x1, H, Math.max(sd * ow, sd * Q.hw));
  sign(s, { kind: 'plate', text: plate[0], sub: plate[1], palette: ['#2e3438', '#eceae0'] }, x0 - 0.02, 2.72, 0, { face: 'x', w: 1.2, h: 0.26 });
  // the leaves: felt on both faces, quilted, a brass push plate; hinged at z = -ow and z = +ow
  const leaves = [];
  for (const sd of [-1, 1]) {
    const m = ownMesh(s, (G) => {
      const z0 = 0, z1 = -sd * ow;            // the leaf runs from its hinge toward the middle
      const za = Math.min(z0, z1) + 0.01, zb = Math.max(z0, z1) - 0.01;
      G.mat('wood', '#5a4632'); G.box(0, 0.01, za, t, 2.38, zb);
      G.mat('felt', col); G.box(-0.015, 0.05, za + 0.03, 0.0, 2.34, zb - 0.03, { faces: 'x' }); G.box(t, 0.05, za + 0.03, t + 0.015, 2.34, zb - 0.03, { faces: 'X' });
      G.mat('felt', '#3a3e4c'); for (const y of [0.6, 1.2, 1.8]) for (const xx of [-0.02, t + 0.005]) G.box(xx, y - 0.015, za + 0.05, xx + 0.015, y + 0.015, zb - 0.05);
      G.mat('cast', C.brass, { rough: -0.2 }); for (const xx of [-0.03, t]) G.box(xx, 1.0, sd < 0 ? zb - 0.25 : za + 0.1, xx + 0.03, 1.4, sd < 0 ? zb - 0.1 : za + 0.25);
    }, [x0, 0, sd * ow], { radius: 1.8, far: 60 });
    leaves.push({ m, sd, a: 0 });
  }
  let open = false;
  s.every((dt, gm) => {
    const p = gm.player; if (p.frame !== f) return;
    const near = Math.abs(p.pos.x - (x0 + x1) / 2) < 2.2 && Math.abs(p.pos.z) < 1.6 && p.pos.y < 3;
    if (near !== open) { open = near; sfx(gm, open ? 'door' : 'clunk', f, x1, 1.2, 0, { vol: open ? 0.5 : 0.8 }); if (!open) ctx.onDoorShut && ctx.onDoorShut(gm, k); }
    for (const L of leaves) {
      const want = open ? 1.35 : 0; L.a += (want - L.a) * Math.min(1, dt * (open ? 3.2 : 2.2));
      orient(L.m, SW * L.sd * L.a, 0);
    }
  });
}

// the first lock: ear wool, the box and the tin
function firstLock(ctx) {
  const { s, f } = ctx, x = -4.4, z = Q.hw - 0.25;
  prop(s, 'sloe.earwool', x, 0.95, z, PI, {});
  s.detail((g) => { g.mat('wood', '#5f5044'); g.box(x - 0.4, 0, z - 0.2, x + 0.4, 0.95, z + 0.2, { bevel: 0.01 }); });
  s.solid(x - 0.4, 0, z - 0.2, x + 0.4, 0.95, z + 0.2);
  chalkNote(s, ctx.game, 'sloe-horns.wool', 'EAR WOOL 0.02', ['TAKE SOME. PAY THE TIN.', 'FREE TO CHILDREN AND GUESTS'], x, 1.65, Q.hw - 0.08, 0.8, 0.56, 'z');
  s.interact({ x, y: 1.1, z: z - 0.5, radius: 1.1,
    prompt: (gm) => (!has(gm, 'sloe-ear-wool') ? 'Take some ear wool' : ctx.wool ? 'Take the wool out' : 'Put the wool in'),
    onUse: (gm) => {
      if (!has(gm, 'sloe-ear-wool')) { give(gm, 'sloe-ear-wool'); custom(gm, 'Free wool'); toast(gm, 'Two twists of vat wool. Guests pay nothing: you leave the tin alone, and the tin does not mind.', 'gain'); }
      ctx.wool = !ctx.wool; flag(gm, 'sloe.horns.wool');
      toast(gm, ctx.wool ? EAR_WOOL_ON : EAR_WOOL_OFF);
    } });
  void f; void STALL_TALK;
}

// the second lock: TURN YOUR COAT, the hooks, and Aud's corner on a Friday night
function secondLock(ctx) {
  const { s, f } = ctx, g = s.g, x = -1.7;
  sign(s, { kind: 'plate', text: QUIET_SIDE.coat, palette: [C.verDk, '#f3e3b0', C.brass] }, x, 2.2, -Q.hw + 0.08, { face: 'Z', w: 1.3, h: 0.32 });
  s.detail(() => { g.mat('cast', C.brass); for (let i = 0; i < 5; i++) g.tube([[x - 0.8 + i * 0.4, 1.7, -Q.hw + 0.08], [x - 0.8 + i * 0.4, 1.7, -Q.hw + 0.2], [x - 0.8 + i * 0.4, 1.78, -Q.hw + 0.24]], 0.012, { segs: 4 }); g.mat('weave', '#5a5a52'); g.box(x - 0.45, 0.95, -Q.hw + 0.1, x - 0.25, 1.68, -Q.hw + 0.26); g.mat('weave', C.vermilion); g.box(x - 0.43, 0.95, -Q.hw + 0.255, x - 0.27, 1.6, -Q.hw + 0.265); });
  s.interact({ x, y: 1.4, z: -Q.hw + 0.6, radius: 1.1,
    prompt: (gm) => (gm.flags && gm.flags['sloe.horns.coat'] ? 'Your coat is lining out' : 'Turn your coat'),
    onUse: (gm) => {
      if (gm.flags && gm.flags['sloe.horns.coat']) return say(gm, 'Your coat', ['Lining out. It says you came for the noise. It stays turned until you are home.']);
      sfx(gm, 'sleeve-flap', f, x, 1.3, -Q.hw + 0.4); flag(gm, 'sloe.horns.coat'); flag(gm, 'sloe.coat'); custom(gm, 'Turning the coat'); toast(gm, COAT, 'gain', 7);
    } });
  // Aud, in the second lock on Friday nights, by the third door
  castSpot(s, 'aud', 'Aud', 'stand', -0.95, 0, 0.95, -PI / 2, { tags: ['din', 'listen'], when: (gm) => dayName(gm) === 'Friday' && within(hours(gm), 20, 24) });
  void REGION;
}
