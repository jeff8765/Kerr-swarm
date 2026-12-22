// The talk huts of the silent wood (content/drums/sloe.md sections 6 and 7): "felt, two doors, four chairs", one on
// the anti edge of every glade. The only rooms in the Hollow where anyone may talk, with both doors shut.
//
// Every glade's hut is a Hollow feature ('sloe-talkhut', listed in hollow.js), built with the land: a shut hut with a
// slate on the door. The hut on the west lake glade is the landmark's (buildTalkHut): two felt doors that open and
// shut, four chairs, a lamp, the slate log, booked by whoever is inside, and the set piece: shut both doors, sit, and
// say something out loud. Flag sloe.hut. The hut is drawn with its doors toward +x (it stands on a glade's anti edge).
import { wall, floor, lamp } from '../../world/kit.js';
import { prop } from '../../world/props.js';
import { door } from '../../world/doors.js';
import { registerHollowFeature } from '../../places/hollow_features.js';
import { nearestPavilion } from '../../world/land.js';
import { C, PI, gy, rng, hoursOf, dayOf } from './lm_wood_parts.js';
import { chalkNote, chalkBoard, atlasQuad, toast, say, choose, flag, find, sfx } from './lm_horns_kit.js';

// the hut's plan, in its own metres: the room, the felt lock (vestibule) on its +x side, the doors
export const HP = { x0: -2.2, x1: 2.2, z0: -1.8, z1: 1.8, h: 2.5, ridge: 3.4, lx: 3.3, lz: 0.75, dw: 0.86, lh: 2.25, rise: 0.14 };

// The shell: a timber platform, felt walls between birch posts, a felt roof, the lock, the doors' frames. With
// o.shut the two doors are drawn shut into the shell (a feature hut nobody opens).
export function hutShell(s, x, y, z, o = {}) {
  const g = s.g, P = HP, Y = y + P.rise, felt = o.felt || C.felt, post = C.birch;
  // platform and step
  s.structure(() => {
    g.mat('wood', C.bark); g.box(x + P.x0 - 0.15, y - 0.4, z + P.z0 - 0.15, x + P.lx + 0.15, Y, z + P.z1 + 0.15, { bevel: 0.02, aoBottom: 0.6 });
    g.mat('wood', '#7a6650'); g.box(x + P.lx + 0.15, y - 0.4, z - 0.7, x + P.lx + 0.6, y + P.rise * 0.5, z + 0.7, { bevel: 0.02 });
  });
  s.solid(x + P.x0 - 0.15, y - 0.4, z + P.z0 - 0.15, x + P.lx + 0.15, Y, z + P.z1 + 0.15, { surf: 'wood' });
  s.solid(x + P.lx + 0.15, y - 0.4, z - 0.7, x + P.lx + 0.6, y + P.rise * 0.5, z + 0.7, { surf: 'wood' });
  floor(s, x + P.x0, z + P.z0, x + P.lx, z + P.z1, Y + 0.004, 'planks', C.planks, { surf: 'wood' });
  // walls: felt on a frame (the kit's walls collide); the lock's two side walls and its outer wall with the outer door
  const wo = { mat: 'felt', tint: felt, t: 0.12, skirt: false };
  const dOp = [{ at: P.lz - P.dw / 2, w: P.dw, h: 2.08 }];
  wall(s, x + P.x0, z + P.z0, x + P.x1, z + P.z0, Y, P.h, wo);
  wall(s, x + P.x0, z + P.z1, x + P.x1, z + P.z1, Y, P.h, wo);
  wall(s, x + P.x0, z + P.z0, x + P.x0, z + P.z1, Y, P.h, wo);
  wall(s, x + P.x1, z + P.z0, x + P.x1, z + P.z1, Y, P.h, Object.assign({}, wo, { openings: [{ at: -P.z0 - P.dw / 2, w: P.dw, h: 2.08 }] }));
  wall(s, x + P.x1, z - P.lz, x + P.lx, z - P.lz, Y, P.lh, wo);
  wall(s, x + P.x1, z + P.lz, x + P.lx, z + P.lz, Y, P.lh, wo);
  wall(s, x + P.lx, z - P.lz, x + P.lx, z + P.lz, Y, P.lh, Object.assign({}, wo, { openings: dOp }));
  // the frame: birch posts at the corners and either side of each door, a rail at the top of the felt
  s.structure(() => {
    g.mat('wood', post);
    for (const [px, pz] of [[P.x0, P.z0], [P.x1, P.z0], [P.x0, P.z1], [P.x1, P.z1], [P.lx, -P.lz], [P.lx, P.lz], [0, P.z0], [0, P.z1]]) g.box(x + px - 0.07, Y, z + pz - 0.07, x + px + 0.07, Y + (Math.abs(px) > P.x1 + 0.1 ? P.lh : P.h) + 0.05, z + pz + 0.07, { bevel: 0.012 });
    g.box(x + P.x0 - 0.07, Y + P.h - 0.08, z + P.z0 - 0.08, x + P.x1 + 0.07, Y + P.h + 0.02, z + P.z0 + 0.08);
    g.box(x + P.x0 - 0.07, Y + P.h - 0.08, z + P.z1 - 0.08, x + P.x1 + 0.07, Y + P.h + 0.02, z + P.z1 + 0.08);
    // the roof: two felt slopes on purlins, the ridge along z, gables of felt
    g.mat('felt', C.feltDk, { rough: 0.2 });
    const span = P.x1 - P.x0 + 0.7, rise = P.ridge - P.h, half = span / 2, ang = Math.atan2(rise, half), len = Math.hypot(half, rise);
    for (const sd of [-1, 1]) { g.push(); g.move(x + sd * half / 2, Y + P.h + rise / 2, z); g.rotZ(-sd * ang); g.box(-len / 2 - 0.05, -0.06, P.z0 - 0.35, len / 2 + 0.05, 0.06, P.z1 + 0.35, { bevel: 0.03 }); g.pop(); }
    g.mat('felt', felt);
    for (const zz of [P.z0, P.z1]) g.extrude([[P.x0 + x, Y + P.h], [P.x1 + x, Y + P.h], [x, Y + P.ridge - 0.08]], z + zz - 0.06, z + zz + 0.06, 'z');
    g.mat('wood', C.yew); g.box(x - 0.08, Y + P.ridge - 0.02, z + P.z0 - 0.4, x + 0.08, Y + P.ridge + 0.1, z + P.z1 + 0.4, { bevel: 0.02 });
    // the lock's flat roof
    g.mat('felt', C.feltDk); g.box(x + P.x1 - 0.1, Y + P.lh, z - P.lz - 0.2, x + P.lx + 0.25, Y + P.lh + 0.12, z + P.lz + 0.2, { bevel: 0.03 });
    if (o.shut) {
      g.mat('felt', C.sloe); g.box(x + P.lx - 0.03, Y, z - P.dw / 2, x + P.lx + 0.05, Y + 2.07, z + P.dw / 2, {});
      g.mat('cast', C.black); g.box(x + P.lx + 0.05, Y + 0.95, z + 0.28, x + P.lx + 0.08, Y + 1.12, z + 0.34);
    }
  });
  if (o.shut) s.solid(x + P.lx - 0.06, Y, z - P.lz, x + P.lx + 0.06, Y + 2.1, z + P.lz);
  return Y;
}

// ---------------------------------------------------------------------------------------------------------------
// Every glade's hut: shut, a slate on the door. In use or free by the hour and the glade.
// ---------------------------------------------------------------------------------------------------------------
const DOOR_USED = [['IN USE', ['LAUGHING']], ['IN USE', ['LAUGHING', '*AGAIN']], ['IN USE', ['A LONG STORY']], ['IN USE', ['TWO OF US', 'BACK SOON']]];
registerHollowFeature('sloe-talkhut', (c, spec) => {
  const s = c.scope, game = c.game, r = spec.r || 35;
  let x = spec.x - r + 4.5, z = spec.z;
  // keep clear of the glade's lift pavilion, if one stands at this edge
  const q = nearestPavilion(x, z, {}); if (q && Math.hypot(q.x - x, q.z - z) < 9) z += (q.z > z ? -9 : 9);
  const y = c.groundMax(x + 0.5, z, 3.4);
  const Y = hutShell(s, x, y, z, { shut: true });
  const seed = Math.abs(Math.round(spec.x * 7 + spec.z)), used = rng(seed)() < 0.55, pick = DOOR_USED[seed % DOOR_USED.length];
  const t = used ? pick : ['TALK HERE', ['SHUT THE DOOR. BOTH.']];
  chalkNote(s, game, 'sloe-hut-door-' + (used ? seed % DOOR_USED.length : 'free'), t[0], t[1], x + HP.lx + 0.06, Y + 1.5, z - 0.12, 0.34, 0.26, 'X', { frame: false });
  c.zone({ id: 'sloe-talkhut-' + seed, place: 'sloe-wood-talkhut', box: [x + HP.x0 - 1, y - 1, z + HP.z0 - 1, x + HP.lx + 2, y + 4, z + HP.z1 + 1], name: 'A talk hut', sub: 'the silent wood · felt, two doors, four chairs', sound: { babble: 0 } });
  s.interact({ x: x + HP.lx + 0.6, y: Y + 1.2, z: z, radius: 1.6, prompt: 'Read the slate on the door', onUse: (gm) => {
    const h = hoursOf(gm), open = h >= 7 && h < 23;
    if (used && open) toast(gm, 'IN USE. ' + pick[1].join(' ').replace('*', '') + '. Behind two felt doors somebody is laughing, and you can only just tell. The hut at the lake glade takes visitors.');
    else toast(gm, 'TALK HERE. SHUT THE DOOR. BOTH. Felt walls, two doors, four chairs. The only rooms in the Hollow where anyone may say anything out loud.');
  } });
});

// ---------------------------------------------------------------------------------------------------------------
// The landmark's hut, on the west lake glade: doors that work, the room inside, the log, the booking, the set piece.
// ---------------------------------------------------------------------------------------------------------------
const SAY = [
  { value: 'laugh', label: 'Laugh, properly, at nothing in particular' },
  { value: 'name', label: 'Say your own name out loud, to hear it' },
  { value: 'think', label: 'Say what you have been thinking since the station' },
  { value: 'none', label: 'Say nothing. Sit where you could.' },
];
const SAID = {
  laugh: ['You laugh. In the felt it sounds smaller than you meant, and then it goes on longer than you meant, and that is funnier.', 'Outside, nobody hears a thing. That is the point of two doors.'],
  name: ['You say your name. It comes back off the felt dead and close, as if somebody beside you had said it.', 'It is the first word you have said since the shore, and it sounds like somebody you know.'],
  think: ['You say it. All of it. It takes longer out loud than it did in your head, and some of it turns out not to be true.', 'The felt takes every word and gives none of them back.'],
  none: ['You sit with both doors shut and say nothing at all, which is allowed here as well.', 'Through the felt, very faint, the wood: a cup somewhere on the shore, and your own breathing.'],
};
export function buildTalkHut(game, s, zones, at) {
  const x = at.x, z = at.z, y = Math.max(gy(x, z), gy(x + 3, z), gy(x - 2, z)), g = s.g;
  const Y = hutShell(s, x, y, z, {});
  const P = HP, clip = [x + P.x0 - 0.2, Y - 0.5, z + P.z0 - 0.2, x + P.lx + 0.2, Y + P.ridge, z + P.z1 + 0.2];
  // the two felt doors: the outer one in the lock's wall, the inner one into the room
  const st = { inner: null, outer: null, bookedTill: -1, freeTill: -1, inside: false, uses: 0, laughs: 0, cries: 0 };
  const booked = (gm) => {
    const h = hoursOf(gm); if (h < 7 || h >= 23) return false;
    const q = Math.floor(h * 4) + dayOf(gm) * 96; if (q <= st.freeTill) return false;
    return rng(q * 13 + 7)() < 0.4;
  };
  st.outer = door(s, { x: x + P.lx, y: Y, z: z - P.dw / 2, w: P.dw, h: 2.05, along: 'z', dir: 1, swing: 1, mat: 'felt', tint: C.sloe, style: 'plain', label: 'the outer felt door',
    locked: (gm) => booked(gm) && !st.inside, lockedText: 'In use: the slate says LAUGHING',
    onLocked: (gm) => toast(gm, 'IN USE. LAUGHING. From behind two felt doors, very faintly, somebody laughing. You can wait for them.') });
  st.inner = door(s, { x: x + P.x1, y: Y, z: z + P.dw / 2, w: P.dw, h: 2.05, along: 'z', dir: -1, swing: 1, mat: 'felt', tint: C.lichen, style: 'plain', label: 'the inner felt door' });
  const shut = () => !st.outer.open && !st.inner.open && st.outer.amt < 0.05 && st.inner.amt < 0.05;
  // inside: a rug, four odd chairs round a low table, a jug and cups, the slate log, a lamp, a hook of slates
  const cx = x - 0.3, cz = z;
  prop(s, 'rug', cx, Y + 0.01, cz, 0, { w: 2.4, d: 2.0 }, { tint: [0.75, 0.8, 0.85] });
  prop(s, 'table', cx, Y, cz, 0, { w: 0.8, d: 0.8, h: 0.5 });
  const seats = [[cx - 0.95, cz - 0.15, PI / 2], [cx + 0.95, cz + 0.15, -PI / 2], [cx + 0.1, cz - 0.95, 0], [cx - 0.1, cz + 0.95, PI]];
  seats.forEach((q, i) => { prop(s, 'chair', q[0], Y, q[1], q[2], { seed: i + 3 }); s.spot('sit', q[0], Y + 0.45, q[1], q[2], { tags: ['talkhut', 'chat'] }); });
  prop(s, 'cup', cx + 0.12, Y + 0.5, cz - 0.1, 0, {}); prop(s, 'cup', cx - 0.15, Y + 0.5, cz + 0.12, 0, {});
  prop(s, 'crock', cx, Y + 0.5, cz + 0.05, 0, { h: 0.22, r: 0.08, glaze: C.oat });
  lamp(s, 'globe', cx, Y + 2.45, cz, { K: 2700, power: 0.45, clip, drop: 0.5 });
  s.ambient({ box: clip, sky: '#c9c0a8', ground: '#5a5040', power: 0.12, soft: 2 });
  const log = chalkBoard(game, 'sloe-hut-log', 420, 300, 'USED TODAY', logLines(st), { frameCol: C.frame });
  if (log) { atlasQuad(s, log, x + P.x0 + 0.08, Y + 1.45, z - 0.2, 0.84, 0.6, 'X', { emissive: 0.05 }); s.deco(() => { g.mat('wood', C.frame); g.box(x + P.x0 + 0.06, Y + 1.12, z - 0.65, x + P.x0 + 0.075, Y + 1.78, z + 0.25); }); }
  chalkNote(s, game, 'sloe-hut-rule', 'TALK HERE', ['SHUT THE DOOR. BOTH.'], x + P.lx + 0.07, Y + 1.62, z + 0.6, 0.24, 0.3, 'X', { frame: false });
  chalkNote(s, game, 'sloe-hut-inner', 'BOTH SHUT?', ['THEN TALK'], x + P.x1 - 0.07, Y + 1.5, z - 0.95, 0.4, 0.3, 'x', { frame: false });
  // the zone: the one place in the Hollow where voices are allowed (babble as it is anywhere), felt round you
  const zin = s.zoneBox({ id: 'sloe-wood-talkhut', place: 'sloe-wood-talkhut', box: [x + P.x0, Y - 0.3, z + P.z0, x + P.x1, Y + 2.6, z + P.z1], name: 'The talk hut', sub: 'the lake glade · felt, two doors, four chairs', ambience: 'quiet', reverb: 'felt', headroom: 2.4, env: { exposure: 1.0, autoKey: 0.2, bloom: 0.05, warmth: 0.25 }, sound: { babble: 1, bed: 'quiet', duck: 0.7 } });
  s.zoneBox({ id: 'sloe-wood-talkhut-lock', place: 'sloe-wood-talkhut', box: [x + P.x1, Y - 0.3, z - P.lz, x + P.lx, Y + 2.3, z + P.lz], name: 'The talk hut', sub: 'between the two doors', ambience: 'quiet', reverb: 'felt', headroom: 2.2, sound: { babble: 0, duck: 0.4 } });
  zones.push(zin);
  // laughter through the felt while it is booked, now and then
  let acc = 0;
  s.every((dt, gm) => {
    const p = gm.player; st.inside = p.frame === s.frame && p.pos.x > x + P.x0 && p.pos.x < x + P.lx && Math.abs(p.pos.z - z) < P.z1 && p.pos.y < Y + 2;
    acc += dt; if (acc < 3.2) return; acc = 0;
    if (!booked(gm) || st.inside) return;
    if (p.frame !== s.frame || Math.hypot(p.pos.x - x, p.pos.z - z) > 12) return;
    sfx(gm, 'laugh', s.frame, x, Y + 1.2, z, { vol: 0.12 });
  });
  s.interact({ x: x + P.lx + 1.0, y: Y + 1.0, z: z + 0.9, radius: 1.4, prompt: 'Wait for the hut', enabled: (gm) => booked(gm) && !st.inside, onUse: async (gm) => {
    if (gm.ui && gm.ui.fade) await gm.ui.fade(true, 0.5);
    const h = hoursOf(gm), q = Math.floor(h * 4) + dayOf(gm) * 96;
    st.freeTill = q + 2;
    if (gm.clock && gm.clock.set) gm.clock.set(gm.clock.day, Math.min(22.9, (Math.floor(h * 4) + 1) / 4 + 0.02));
    if (gm.ui && gm.ui.fade) await gm.ui.fade(false, 0.5);
    toast(gm, 'The outer door opens. Two women come out wiping their eyes, still laughing without a sound, and hold the door for you. One of them chalks FREE on the slate as she goes.');
  } });
  // the set piece: both doors shut, sit, and say something out loud
  s.interact({ x: cx, y: Y + 0.9, z: cz, radius: 1.5, kind: 'use', prompt: (gm) => (gm.player.seat ? 'Stand up' : shut() ? 'Sit, and say something out loud' : 'Shut both doors first'), onUse: async (gm) => {
    const p = gm.player;
    if (p.seat) { p.stand(); return; }
    if (!shut()) { toast(gm, 'TALK HERE. SHUT THE DOOR. BOTH. One of them is still open, and the wood can hear you.'); return; }
    const q = seats[0];
    p.sit({ x: q[0], y: Y, z: q[1], yaw: PI - q[2], eye: 1.12 }); p.yaw = PI - q[2]; p.pitch = -0.1;
    const pickd = await choose(gm, 'The talk hut', 'Both doors are shut. Felt all round, four chairs, a slate log. Here you may say anything.', SAY);
    const k = pickd || 'none';
    if (k === 'laugh' && gm.audio) gm.audio.play('laugh', { pos: gm.toListener(s.frame, q[0], Y + 1.3, q[1]), vol: 0.9, through: true });
    await say(gm, { name: 'The talk hut', colour: C.lichen }, SAID[k]);
    st.uses++; if (k === 'laugh') st.laughs++;
    if (log) log.write('USED TODAY', logLines(st));
    flag(gm, 'sloe.hut', k);
    if (flag(gm, 'sloe.hut.done')) toast(gm, 'On the way out, you chalk a stroke on the log, under LAUGHING or wherever it goes. Everybody does.');
    find(gm, 'sloe-talk-huts');
  } });
  s.interact({ x: x + P.x0 + 0.6, y: Y + 1.4, z: z - 0.2, radius: 1.2, prompt: 'Read the slate log', onUse: (gm) => { find(gm, 'sloe-talk-huts'); toast(gm, logLines(st).join(' ') + ' Below, in a child\'s capitals: I SANG.'); } });
  return { st, Y, shut };
}
function logLines(st) {
  const n = 41 + st.uses;
  return [n + ' TIMES', 'FOR CRYING: ' + (3 + st.cries), 'FOR LAUGHING: MOST'];
}
