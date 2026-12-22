// Aud's yews (content/drums/sloe.md section 6): the oldest stand in the drum, beside the axial ride 300 m from the
// shore, each in its ring of raked grit, dark under the crowns, the needle beds lying a metre anti of every trunk.
// The wardens' hut with Aud's rakes and her three slates; the mushroom logs; Aud's place (06:00 to 18:00, not on
// Saturdays); and the set piece: Listen. Stand still among the yews for twenty seconds while the steps and the cups
// fall away and the drum's own sound comes up under everything. Flag sloe.listen.
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { lamp } from '../../world/kit.js';
import { C, PI, YC, gy, rng, hoursOf, dayOf, oldYew, bigBatch, needleBed, slatePost, woodZone, woodBench } from './lm_wood_parts.js';
import { castSpot, chalkNote, toast, say, flag, find, sfx } from './lm_horns_kit.js';
import { AUD_WOOD } from './story_aud.js';

// the stand: Aud's yew first (the largest), then the rest. [x, z, size]
export const YEWS = [
  [840, 1446, 1.3], [822, 1418, 0.95], [824, 1478, 1.0], [846, 1410, 1.05], [848, 1484, 0.95], [868, 1424, 1.1],
  [874, 1470, 1.0], [890, 1440, 0.9], [896, 1410, 0.95], [898, 1478, 0.85], [870, 1396, 0.85], [880, 1500, 0.9], [912, 1452, 0.85],
];
// Aud's three slates: the story's own words for them (AUD_WOOD in story_aud.js)
export const AUD_SLATES = AUD_WOOD;
const HUTW = { x: 813, z: 1442 };                   // the wardens' hut: a lean-to on the stand's ride side, open toward +x
const LISTEN = { x: 860, z: 1452 };                 // the clearing east of Aud's yew, where the stake says LISTEN
export const AUD_AT = { x: 827, z: 1440 };

export function buildYews(ctx) {
  const { game, s, zones } = ctx, g = s.g;
  // ---- the old yews, in one batch drawn to 700 m that casts the overhead shadow
  const info = [];
  bigBatch(s, [YC.x, 0, YC.z], (G) => {
    YEWS.forEach((t, i) => { const y = gy(t[0], t[1]); info.push(Object.assign({ x: t[0], z: t[1], y }, oldYew(G, t[0] - YC.x, y, t[1] - YC.z, i * 7 + 3, t[2]))); });
  }, { radius: 80, far: 900 });
  for (const t of info) {
    s.post(t.x, t.z, t.r * 1.05, t.y - 0.5, t.y + t.top + 1);
    // the grit ring, raked; a slab of grit to walk on (gravel underfoot) and the needle bed a metre anti
    const gr = t.r + 2.4;
    prop(s, 'sloe.grit', t.x, t.y + 0.01, t.z, 0, { r: gr }, { noCollide: true });
    s.solid(t.x - gr * 0.7, t.y - 0.3, t.z - gr * 0.7, t.x + gr * 0.7, t.y + 0.04, t.z + gr * 0.7, { surf: 'gravel' });
    needleBed(s, t.x, t.z, t.w * 0.85, t.y);
  }
  const A = info[0];
  // ---- Aud's yew's plate, on a low post facing the clearing
  const px = A.x + A.r + 2.9, pz = A.z + 1.5, py = gy(px, pz);
  s.furniture(() => { g.mat('wood', C.yew); g.box(px - 0.05, py - 0.2, pz - 0.05, px + 0.05, py + 0.78, pz + 0.05, { bevel: 0.01 }); g.box(px - 0.02, py + 0.62, pz - 0.2, px + 0.06, py + 0.86, pz + 0.2, { bevel: 0.008 }); });
  sign(s, { kind: 'plate', text: 'YEW', lines: ['PLANTED 300 YEARS AGO', 'KEPT BY A. BRENNAN FOR 60 OF THEM', 'HAS NEVER SAID A WORD'] }, px + 0.065, py + 0.74, pz, { face: 'X', w: 0.4, h: 0.22 });
  s.interact({ x: px + 0.6, y: py + 0.9, z: pz, radius: 1.3, prompt: 'Read the plate on the yew', onUse: (gm) => say(gm, { name: 'A brass plate', colour: C.brass },
    ['YEW. PLANTED 300 YEARS AGO. KEPT BY A. BRENNAN FOR 60 OF THEM. HAS NEVER SAID A WORD.', 'The trunk behind it is six or seven stems grown into one, the bark red where it has peeled and grey where it has not. You could not reach round it with three people.']) });
  // ---- the needle slate, under a yew on the walk in
  const N = info[3];
  slatePost(s, game, 'sloe-wood-needles', N.x - 3.2, N.z + 4.2, 'X', 'NEEDLES', ['FALL A METRE ANTI', 'OF THE TRUNK.', 'THE WARDENS', 'RAKE THEM BACK.'], { sh: 0.5, w: 0.5 });
  s.interact({ x: N.x - 2.5, y: gy(N.x - 3.2, N.z + 4.2) + 1.2, z: N.z + 4.2, radius: 1.4, prompt: 'Read the slate', onUse: (gm) => { find(gm, 'sloe-needle-beds'); say(gm, { name: 'A slate under a yew', colour: C.chalk }, [
    'THE NEEDLES FALL A METRE ANTI OF THE TRUNK. THE WARDENS RAKE THEM BACK.',
    'From the top of a twelve-metre yew, at half a g, a needle falls for 2.2 seconds. The floor goes on turning under it the whole way down, so it lands a metre to the anti side. Every bed in the stand lies the same way, like a shadow at the wrong time of day.',
  ]); } });
  // ---- the wardens' hut: a lean-to of yew poles and felt, open toward the yew; Aud's rakes; her three slates
  buildWardensHut(ctx);
  // ---- the mushroom logs and their slate
  const lx = 884, lz = 1457, ly = gy(lx, lz);
  prop(s, 'sloe.wood.logs', lx, ly, lz, 0.2, { n: 5, len: 1.8 });
  prop(s, 'sloe.wood.logs', lx + 1.3, gy(lx + 1.3, lz + 0.6), lz + 0.6, 0.35, { n: 4, len: 1.6 });
  slatePost(s, game, 'sloe-wood-logs', lx - 1.4, lz - 1.6, 'x', 'LOGS', ['MUSHROOMS', "WARDENS' WEEK"], { h: 0.95, w: 0.46, sh: 0.34 });
  // ---- the clearing: the LISTEN stake, a bench, and the set piece
  const ly0 = gy(LISTEN.x, LISTEN.z);
  slatePost(s, game, 'sloe-wood-listen', LISTEN.x, LISTEN.z, 'x', 'LISTEN', [], { h: 1.1, w: 0.42, sh: 0.3 });
  woodBench(s, LISTEN.x + 3.2, LISTEN.z + 3.0, -PI / 2, { w: 1.6 });
  s.spot('sit', LISTEN.x + 3.2, ly0 + 0.45, LISTEN.z + 3.0, -PI / 2, { tags: ['bench', 'listen'] });
  setupListen(ctx, LISTEN.x - 0.9, ly0, LISTEN.z);
  // ---- Aud's place: by the wardens' hut, raking toward her yew (06:00 to 18:00, not on Saturdays)
  const ay = gy(AUD_AT.x, AUD_AT.z);
  castSpot(s, 'aud', 'Aud', 'work', AUD_AT.x, ay, AUD_AT.z, PI / 2, { tags: ['rake', 'sloe-wood'], when: (gm) => { const h = hoursOf(gm); return h >= 6 && h < 18 && dayOf(gm) !== 3; } });
  // ---- two wardens raking, one walker stopping, about the stand (few: every spot brings people)
  const r = rng(77);
  for (let i = 3; i < info.length; i += 6) { const t = info[i], a = r() * PI * 2, d = t.r + 3.2; s.spot('work', t.x + Math.cos(a) * d, t.y, t.z + Math.sin(a) * d, -a - PI / 2, { tags: ['rake', 'warden'] }); }
  for (const t of [info[5]]) s.spot('stand', t.x + 6, t.y, t.z - 5, -PI / 2, { tags: ['look', 'silent'] });
  // (no walkway: every metre of one brings people to walk it, and the stand wants its few on the needles)
  // ---- a lamp at the hut for lamp-night, low and warm
  lamp(s, 'pole', HUTW.x + 2.6, gy(HUTW.x + 2.6, HUTW.z - 3), HUTW.z - 3, { K: 2600, power: 0.45, night: true });
  // ---- the zone: the yews
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-yews', place: 'sloe-wood-yews', box: [YC.x - 52, -6, YC.z - 62, YC.x + 66, 40, YC.z + 62], name: "Aud's yews", sub: 'the oldest stand in the drum · rings of grit · walk it silent',
    sound: { babble: 0 } }));
  return info;
}

function buildWardensHut(ctx) {
  const { game, s } = ctx, g = s.g, x = HUTW.x, z = HUTW.z, y = gy(x, z);
  // three yew poles each side, a felt roof sloping to the back (-x), a bench along the back, the rake rack
  s.furniture(() => {
    g.mat('wood', C.yew);
    for (const dz of [-2.2, 0, 2.2]) { g.tube([[x + 1.3, y - 0.2, z + dz], [x + 1.3, y + 2.35, z + dz]], 0.07, { segs: 6 }); g.tube([[x - 1.3, y - 0.2, z + dz], [x - 1.3, y + 1.6, z + dz]], 0.07, { segs: 6 }); }
    g.box(x - 1.4, y + 1.55, z - 2.4, x - 1.2, y + 1.65, z + 2.4); g.box(x + 1.2, y + 2.3, z - 2.4, x + 1.4, y + 2.4, z + 2.4);
    g.mat('felt', C.feltDk, { rough: 0.2 });
    g.push(); g.move(x, y + 2.03, z); g.rotZ(Math.atan2(0.75, 2.6)); g.box(-1.6, -0.05, -2.6, 1.6, 0.05, 2.6, { bevel: 0.02 }); g.pop();
    g.mat('felt', C.felt); g.box(x - 1.36, y, z - 2.3, x - 1.28, y + 1.55, z + 2.3);
    g.mat('wood', C.planks); g.box(x - 1.25, y + 0.42, z - 1.8, x - 0.85, y + 0.47, z + 1.0, { bevel: 0.01 });
    for (const dz of [-1.6, 0.8]) g.box(x - 1.2, y, z + dz - 0.05, x - 0.9, y + 0.42, z + dz + 0.05);
    g.mat('wood', C.frame); g.box(x - 1.27, y + 1.05, z + 1.2, x - 1.22, y + 1.12, z + 2.2);
  });
  s.solid(x - 1.4, y - 0.2, z - 2.4, x - 1.25, y + 1.6, z + 2.4);
  for (const dz of [-2.2, 0, 2.2]) { s.post(x + 1.3, z + dz, 0.08, y, y + 2.4); }
  // Aud's rakes on the rack, and one leaning out by the front pole; the barrow
  for (let i = 0; i < 4; i++) prop(s, 'sloe.wood.rake', x - 1.2, y, z + 1.35 + i * 0.22, PI / 2 + 0.05, { wood: i === 0 ? '#c7a77a' : '#b89a6e' });
  prop(s, 'sloe.wood.rake', x + 1.45, y, z - 2.0, PI / 2 + 0.35, {});
  prop(s, 'sloe.wood.barrow', x + 2.6, gy(x + 2.6, z + 2.6), z + 2.6, PI * 0.8, {});
  s.spot('sit', x - 1.05, y + 0.45, z - 0.8, PI / 2, { tags: ['bench', 'warden'] });
  // her three slates along the back wall, chalked in her hand: the same words she says
  AUD_SLATES.forEach((t, i) => {
    const words = t.split(' '), lines = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > 16) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
    if (cur.trim()) lines.push(cur.trim());
    s.deco(() => { g.mat('wood', C.frame); g.box(x - 1.27, y + 1.0, z - 1.9 + i * 0.95 - 0.38, x - 1.24, y + 1.5, z - 1.9 + i * 0.95 + 0.38); });
    chalkNote(s, game, 'sloe-wood-aud-' + i, null, lines, x - 1.235, y + 1.25, z - 1.9 + i * 0.95, 0.72, 0.46, 'X', { frame: false });
  });
  s.interact({ x: x - 0.4, y: y + 1.3, z: z - 0.95, radius: 1.6, prompt: "Read the slates in the wardens' hut", onUse: (gm) => say(gm, { name: "The wardens' hut", colour: C.lichen }, [
    'Three slates on the felt, in a hand that leans forward as if it were walking somewhere:', AUD_SLATES.join('   '), 'Under them, four rakes. One handle is darker than the others where it has been held for sixty years.']) });
  s.zoneBox({ id: 'sloe-wood-yews-hut', place: 'sloe-wood-yews', box: [x - 1.4, y - 0.5, z - 2.4, x + 1.3, y + 2.4, z + 2.4], name: "The wardens' hut", sub: "Aud's yews · rakes and slates", ambience: 'hollow-day', reverb: 'open', sky: true, skyTop: 40, sun: true, headroom: 2.2, sound: { babble: 0 } });
}

// ---------------------------------------------------------------------------------------------------------------
// Listen: stand still for twenty seconds. The steps, the cups and the walkers go; then the fans, the pumps and the
// water come up from under the floor one after the other, and last a sound like breathing. Move, and it comes back.
// ---------------------------------------------------------------------------------------------------------------
const STAGES = [
  { t: 0, s: { bed: 'none', own: true, layers: [], babble: 0, duck: 1 }, f: 3.5 },
  { t: 6, s: { bed: 'none', own: true, layers: [{ kind: 'air', level: 0.5 }], babble: 0, duck: 1 }, f: 3 },
  { t: 9, s: { bed: 'none', own: true, layers: [{ kind: 'air', level: 0.5 }, { kind: 'machine', machine: 'fan', level: 0.35, lp: 260 }], babble: 0, duck: 1 }, f: 3 },
  { t: 12, s: { bed: 'none', own: true, layers: [{ kind: 'air', level: 0.5 }, { kind: 'machine', machine: 'fan', level: 0.4, lp: 260 }, { kind: 'machine', machine: 'pump', level: 0.55, lp: 320 }], babble: 0, duck: 1 }, f: 3 },
  { t: 15, s: { bed: 'none', own: true, layers: [{ kind: 'air', level: 0.5 }, { kind: 'machine', machine: 'fan', level: 0.4, lp: 260 }, { kind: 'machine', machine: 'pump', level: 0.55, lp: 320 }, { kind: 'water', water: 'swell', level: 0.5 }], babble: 0, duck: 1 }, f: 3 },
  { t: 17.5, s: { bed: 'none', own: true, layers: [{ kind: 'air', level: 0.5 }, { kind: 'machine', machine: 'fan', level: 0.45, lp: 260 }, { kind: 'machine', machine: 'pump', level: 0.6, lp: 320 }, { kind: 'water', water: 'swell', level: 0.55 }, { kind: 'wind', character: 'breeze', level: 0.3 }], babble: 0, duck: 1 }, f: 2.5 },
];
function setupListen(ctx, x, y, z) {
  const { s } = ctx;
  const st = { on: false, t: 0, stage: -1, at: null, warned: false };
  const stop = (gm, done) => {
    st.on = false; st.stage = -1;
    if (gm.audio && gm.audio.zoneSound) gm.audio.zoneSound('sloe-wood-yews', null, done ? 5 : 1.5);
  };
  s.onDispose(() => { if (st.on && ctx.game.audio && ctx.game.audio.zoneSound) ctx.game.audio.zoneSound('sloe-wood-yews', null, 0.5); });
  s.every((dt, gm) => {
    if (!st.on) return;
    const p = gm.player;
    if (p.frame !== s.frame || Math.hypot(p.pos.x - st.at[0], p.pos.z - st.at[1]) > 0.6 || (gm.zone && gm.zone.id !== 'sloe-wood-yews')) {
      stop(gm, false); toast(gm, 'You moved, and the wood comes back: a step on the grit, somebody\'s cup on the shore a long way off. The stake still says LISTEN.'); return;
    }
    st.t += dt;
    while (st.stage + 1 < STAGES.length && st.t >= STAGES[st.stage + 1].t) {
      st.stage++; const S = STAGES[st.stage];
      if (gm.audio && gm.audio.zoneSound) gm.audio.zoneSound('sloe-wood-yews', S.s, S.f);
      if (st.stage === 1) toast(gm, 'Nothing. Then less than nothing: your own blood in your ears.', 'info', 4);
    }
    if (st.t >= 20) {
      stop(gm, true);
      flag(gm, 'sloe.listen');
      toast(gm, 'Under everything you can hear the drum: fans, pumps, water, two hundred million people breathing.', 'info', 9);
    }
  });
  s.interact({ x, y: y + 1.1, z, radius: 1.8, prompt: (gm) => (st.on ? 'Listening' : 'Listen'), enabled: () => !st.on, onUse: (gm) => {
    const p = gm.player; if (p.seat) p.stand();
    st.on = true; st.t = 0; st.stage = -1; st.at = [p.pos.x, p.pos.z];
    toast(gm, 'You stand still among the yews and listen. Do not move.', 'info', 4);
  } });
}
