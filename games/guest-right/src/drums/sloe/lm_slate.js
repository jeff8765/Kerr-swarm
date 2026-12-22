// The Long Slate: the front wall, on the Tenth, 1,200 m up the end wall and 300 m from the axis, at a tenth of a g
// (content/drums/sloe.md, section 6). One riser face of slate 47.5 m tall and 240 m long round the wall, over a terrace
// 24 m deep. Anyone may chalk one line; the washers wash the whole face at five every morning, except the Counts.
//
// The cab and the Spindle lift set you down against the face; turn round and the whole Hollow is in front of you, the
// wood rising on both sides into a tube. Smaller places: the foot terrace with its troughs 5.3 m anti of their panels,
// the bound lanes with a rope every 6 m, the washers' chair, and the Counts. The bound and the chair are in
// lm_slate_play.js; the wall's paint and the lift's pavilion on the Hollow's floor in lm_slate_wall.js.
import { lamp } from '../../world/kit.js';
import { sign } from '../../world/signs.js';
import { deckOf } from '../../core/drum.js';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import * as THREE from 'three';
import { PI, tick, runX, say, find, hours, dayName, berth, figures, magnets, seat } from './lm_pumps_parts.js';
import { REGION, FACE, TER, PORTAL, COUNTS, BAND, ROPES, LEARN_X, PANELS, DRIFT, CHAIR, C, ENV, SKY, paintFill, frameLift } from './lm_slate_parts.js';
import { FOOT } from './lm_slate_wall.js';
import { buildPlay } from './lm_slate_play.js';
import { S_LEARNERS, S_LINES_READ, S_RULE, S_SILENT, S_TROUGH, S_VIEW, S_VIEW_LOOK } from './lm_slate_words.js';

export const place = {
  id: 'sloe-lm-slate', name: 'The Long Slate', order: 10,
  region: REGION,
  near: { frame: 'hollow', x: FOOT.x, z: FOOT.z, r: 320 },
  stops: [{ id: 'sloe-slate', name: 'The Long Slate', sub: 'front wall · the Tenth · a tenth of a g', group: 'The end walls', spawn: 'sloe-slate', deck: deckOf(300), zd: 0 }],
  async build(game) {
    const t0 = performance.now(), ms = [];
    const lap = () => ms.push(Math.round(performance.now() - t0));
    const W = game.world;
    const f = W.frame('sloe-slate', 300, 4.6, 0); f.hollowView = true;
    const s = W.scope('sloe-slate', f);
    const st = { f, s };
    face(s); lap(); await tick();
    st.sections = fillTiles(game, s); lap(); await tick();
    terrace(game, s); lap(); await tick();
    portal(game, s); await tick();
    furniture(game, s); lap(); await tick();
    await buildPlay(game, s, f, st); lap();
    light(game, s); people(game, s);
    // zones: the whole place, then its smaller places (the smallest box holding the player wins)
    const Z = (o) => s.zoneBox(Object.assign({ ambience: 'terrace', headroom: 60, env: ENV }, SKY, o));
    Z({ id: 'sloe-slate', place: 'sloe-slate', box: [FACE.x0 - 2, -2, -1, FACE.x1 + 2, FACE.h + 4, TER.z1 + 2], name: 'The Long Slate', sub: 'The front wall · the Tenth · a tenth of a g' });
    Z({ id: 'sloe-slate-terrace', place: 'sloe-slate-terrace', box: [FACE.x0, -1, 5, FACE.x1, 8, TER.z1 + 1], name: 'The foot terrace', sub: 'The Long Slate · 1,200 m up the front wall' });
    Z({ id: 'sloe-slate-foot', place: 'sloe-slate-terrace', box: [FACE.x0, -1, -1, FACE.x1, 8, 5], name: 'The foot of the slate', sub: 'The Long Slate · the troughs' });
    Z({ id: 'sloe-slate-lanes', place: 'sloe-slate-lanes', box: [BAND.x0, -1, -1, BAND.x1, 12, 5], name: 'The bound lanes', sub: 'The Long Slate · a rope every six metres' });
    Z({ id: 'sloe-slate-counts', place: 'sloe-slate-counts', box: [COUNTS.x0 - 3, -1, -1, COUNTS.x1 + 3, 40, 8], name: 'The Counts', sub: 'The Long Slate · the talking ride' });
    Z({ id: 'sloe-slate-chair', place: 'sloe-slate-chair', box: [CHAIR.x - 7, -1, -1, CHAIR.x + 5, 30, 5], name: 'The washers\' chair', sub: 'The Long Slate · up the face to any line' });
    let left = s.finish(40);
    while (left) { await tick(); left = s.finish(40); }
    game.spawns['sloe-slate'] = { frame: f, x: -20, y: 0, z: 4.6, yaw: PI };
    console.log('[sloe-lm-slate] built in ' + (performance.now() - t0).toFixed(0) + ' ms (face ' + ms[0] + ', tiles ' + ms[1] + ', terrace ' + ms[2] + ', furniture ' + ms[3] + ', play ' + ms[4] + ')');
  },
};

// ---------------------------------------------------------------------------------------------------------------
// the face: a slab of slate in six-metre pieces, its coping, the panel numbers, the end piers, the ropes
// ---------------------------------------------------------------------------------------------------------------
function face(s) {
  const g = s.g, H = FACE.h, z = FACE.z;
  runX(FACE.x0, FACE.x1, 6, (a, b, i) => s.structure(() => {
    g.mat('slate', i % 2 ? C.slate : '#30373b'); g.box(a, 0, -0.4, b, H, z, { faces: 'ZY' });
    g.mat('stone', C.stone); g.box(a, H, -0.4, b, H + 0.7, z + 0.5, { faces: 'ZYy' });
    g.mat('cast', '#3b4246'); g.box(a, H - 0.25, z, b, H - 0.1, z + 0.18, { faces: 'ZYy' });
    g.mat('slate', C.slateDk); g.box(a, 0, z, b, 0.35, z + 0.08, { faces: 'ZY' });
  }));
  s.solid(FACE.x0, 0, -1, FACE.x1, H + 0.7, z);
  for (const sx of [-1, 1]) s.structure(() => { const x = sx * (FACE.x1 + 0.8); g.mat('stone', C.stone); g.box(x - 0.8, 0, -0.4, x + 0.8, H + 1.2, 1.2, { bevel: 0.05 }); });
  // the panel numbers, in brass along the foot of the face, and a faint seam between panels
  s.detail(() => {
    for (const p of PANELS) {
      g.mat('cast', C.brass, { rough: -0.2 }); g.box(p.x - 0.42, 2.3, z, p.x + 0.42, 2.95, z + 0.03);
      g.mat('cast', '#2a2622'); figures(g, String(p.n), p.x, 2.42, z + 0.03, 0.42, 1, { d: 0.012 });
    }
  });
  s.deco(() => { g.mat('slate', '#3a4246'); for (const p of PANELS) { const x = p.x + 6; if (x < FACE.x1) g.box(x - 0.02, 0.35, z, x + 0.02, H - 0.3, z + 0.012); } });
  // the ropes, one every six metres from the top: a ring on the coping, the rope, a weight at the foot
  s.detail(() => {
    for (const x of ROPES) {
      g.mat('cast', C.brass); g.box(x - 0.08, H - 0.4, z + 0.18, x + 0.08, H - 0.2, z + 0.45);
      g.mat('weave', x === LEARN_X ? '#c9a23e' : '#d8cfb6'); g.tube([[x, H - 0.3, z + 0.4], [x, 1.1, z + 0.55]], 0.02, { segs: 4, caps: false });
      g.mat('cast', '#3a3530'); g.cyl(x, 0.85, z + 0.55, 0.06, 0.25, { segs: 8 });
    }
  });
}

// ---------------------------------------------------------------------------------------------------------------
// the crowd of hands: tiles of chalk lines over the whole face, in ten sections of 24 m that the washers clear in turn
// ---------------------------------------------------------------------------------------------------------------
function fillTiles(game, s) {
  const A = game.atlas, W = s.world, z = FACE.z + 0.004, TW = 12, TH = 9.5;
  if (!A) return [];
  const rects = [0, 1, 2].map((k) => A.add(Math.round(TW * 30), Math.round(TH * 30), paintFill(100 + k * 17), 'sloe-slate-fill-' + k));
  const out = [];
  for (let sec = 0; sec < 10; sec++) {
    const G = new Geo(new MeshBuf(512, 1024));
    for (let c = 0; c < 2; c++) for (let r = 0; r < 5; r++) {
      const x0 = FACE.x0 + (sec * 2 + c) * TW, y0 = r * TH, R = rects[(sec * 3 + c * 2 + r) % 3];
      if (x0 >= PORTAL.x0 - TW + 0.1 && x0 < PORTAL.x1 && y0 < 4) continue;
      G.atlas(R.page, { rough: 0.7 });
      for (let k = 0; k < 3; k++) {
        const a = x0 + TW * k / 3, b = x0 + TW * (k + 1) / 3, ua = R.u0 + (R.u1 - R.u0) * k / 3, ub = R.u0 + (R.u1 - R.u0) * (k + 1) / 3;
        G.quad([a, y0, z], [b, y0, z], [b, y0 + TH, z], [a, y0 + TH, z], { uv: [ua, R.v1, ub, R.v0] });
      }
    }
    const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque);
    W.addRenderable(mesh, { frame: s.frame, origin: [0, 0, 0], center: [FACE.x0 + sec * 24 + 12, 24, 0], radius: 40, far: 900, caster: false, scope: s });
    s.meshes.push(mesh); out.push(mesh);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// the terrace: paving in bent pieces, the troughs 5.3 m anti of their panels, the parapet and rail at the edge
// ---------------------------------------------------------------------------------------------------------------
function terrace(game, s) {
  const g = s.g, ZR = TER.z1;
  runX(FACE.x0 - 1.6, FACE.x1 + 1.6, 8, (a, b, i) => s.structure(() => {
    g.mat('stone', i % 2 ? '#bdb9aa' : '#c4c0b0'); g.box(a, -0.02, 0, b, 0, ZR, { faces: 'Y' });
    g.mat('stone', '#a9a596'); g.box(a, 0, 1.6, b, 0.006, 1.9, { faces: 'Y' }); g.box(a, 0, ZR - 1.2, b, 0.006, ZR - 0.9, { faces: 'Y' });
    g.mat('slate', C.slateDk); g.box(a, -1.2, ZR, b, 0, ZR + 0.3, { faces: 'ZY' });
  }));
  s.solid(FACE.x0 - 1.6, -0.5, -1, FACE.x1 + 1.6, 0, ZR + 0.3, { surf: 'stone' });
  // the parapet: a slate wall to the knee, birch rail on posts, a fine net to four metres (at a tenth of a g a child
  // could jump the rail), and an unseen wall above it
  runX(FACE.x0 - 1.6, FACE.x1 + 1.6, 6, (a, b) => s.furniture(() => {
    g.mat('slate', C.slate); g.box(a, 0, ZR - 0.3, b, 0.55, ZR, { faces: 'zZY' });
    g.mat('cast', '#3a3f3c'); g.box(a, 0.55, ZR - 0.18, a + 0.06, 4.0, ZR - 0.12);
    g.mat('wood', C.birch, { rough: -0.1 }); g.box(a, 1.02, ZR - 0.26, b, 1.12, ZR - 0.04, { bevel: 0.03 });
    g.mat('cast', '#5a5e5a'); for (const y of [1.8, 2.6, 3.4, 3.98]) g.box(a, y, ZR - 0.16, b, y + 0.012, ZR - 0.14);
  }));
  s.solid(FACE.x0 - 1.6, 0, ZR - 0.3, FACE.x1 + 1.6, 9, ZR + 0.3);
  // the troughs: one for each panel, standing 5.3 m anti of it, each with its panel's number
  for (const p of PANELS) {
    const x = p.x - DRIFT; if (x - 1.5 < FACE.x0 || (x + 1.5 > PORTAL.x0 && x - 1.5 < PORTAL.x1)) continue;
    s.furniture(() => {
      g.mat('slate', C.slateDk); g.box(x - 1.5, 0, FACE.z + 0.05, x + 1.5, 0.5, FACE.z + 0.75, { bevel: 0.02 });
      g.mat('paint', '#e6e1d2'); g.box(x - 1.4, 0.44, FACE.z + 0.12, x + 1.4, 0.47, FACE.z + 0.68, { faces: 'Y' });
      g.mat('glaze', C.chalk); for (let k = 0; k < 7; k++) g.box(x - 1.2 + k * 0.35, 0.47, FACE.z + 0.3 + (k % 2) * 0.12, x - 1.1 + k * 0.35, 0.49, FACE.z + 0.4 + (k % 2) * 0.12);
      g.mat('cast', C.brass); g.box(x - 0.25, 0.14, FACE.z + 0.75, x + 0.25, 0.38, FACE.z + 0.77);
      g.mat('cast', '#2a2622'); figures(g, String(p.n), x, 0.17, FACE.z + 0.77, 0.18, 1, { d: 0.008 });
    });
    s.solid(x - 1.5, 0, FACE.z, x + 1.5, 0.5, FACE.z + 0.75);
  }
}

// ---------------------------------------------------------------------------------------------------------------
// the lobby against the face: a cab berth and the Spindle lift down to the Hollow's floor, under a slate canopy
// ---------------------------------------------------------------------------------------------------------------
function portal(game, s) {
  const g = s.g, x0 = PORTAL.x0, x1 = PORTAL.x1, d = 4.2, H = 3.8, clip = [x0 - 0.5, -0.5, -0.5, x1 + 0.5, H + 1, d + 1];
  s.structure(() => {
    g.mat('slate', C.slate); g.box(x0 - 0.3, H, FACE.z, x1 + 0.3, H + 0.18, d + 0.3, { bevel: 0.02 });
    g.mat('wood', C.birch); for (const x of [x0, x1]) g.box(x - 0.09, 0, d - 0.09, x + 0.09, H, d + 0.09, { bevel: 0.02 });
    g.mat('stone', C.stone); g.box(x0, 0, FACE.z, x1, H, FACE.z + 0.1, { faces: 'Z' });
  });
  s.solid(x0 - 0.3, H, FACE.z, x1 + 0.3, H + 0.2, d + 0.3);
  berth(game, s, { x: -22.5, y: 0, z: FACE.z + 0.1, id: 'sloe-slate', label: 'CABS', sub: 'the Long Slate · the Tenth' });
  frameLift(game, s, { x: -17.5, y: 0, z: FACE.z + 0.1, frame: 'hollow', to: { x: FOOT.x, y: FOOT.y, z: FOOT.z + 3.2, yaw: PI }, prompt: 'Take the Spindle lift down to the Hollow',
    ride: 'Twelve hundred metres down the end wall, getting heavier all the way. The doors open on the apron, at the edge of the wood.' }, (x, y, zw, w) => {
    s.structure(() => {
      g.mat('stone', C.stone); g.box(x - w / 2 - 0.35, y, zw, x + w / 2 + 0.35, y + 3.0, zw + 0.14);
      g.mat('cast', C.brass, { rough: -0.15 }); g.box(x - w / 2, y + 0.02, zw + 0.14, x - 0.01, y + 2.5, zw + 0.18); g.box(x + 0.01, y + 0.02, zw + 0.14, x + w / 2, y + 2.5, zw + 0.18);
      g.mat('cast', '#8a6d2e'); for (const yy of [0.7, 1.5, 2.2]) g.box(x - w / 2 + 0.06, y + yy, zw + 0.18, x + w / 2 - 0.06, y + yy + 0.03, zw + 0.195);
    });
    s.solid(x - w / 2 - 0.35, y, zw - 0.3, x + w / 2 + 0.35, y + 3.0, zw + 0.18);
    sign(s, { kind: 'plate', text: 'THE SPINDLE LIFT', lines: ['down to the Hollow · every named tier'] }, x, y + 2.78, zw + 0.15, { face: 'Z', w: 1.6, h: 0.3, glow: 0.6 });
  });
  sign(s, { kind: 'street', text: 'The Long Slate', sub: 'the Tenth · a tenth of a g · 1,200 m up' }, (x0 + x1) / 2, H + 0.55, d + 0.32, { face: 'Z', w: 4.2, h: 0.75 });
  lamp(s, 'panel', (x0 + x1) / 2, H - 0.02, d / 2, { w: 1.4, d: 0.5, K: 3200, power: 0.6, clip });
  seat(s, -13.2, 0.45, 3.4, PI / 2, 'Sit on the bench');
  s.furniture(() => { g.mat('wood', C.birch); g.box(-13.5, 0.42, 2.2, -12.9, 0.47, 4.6); g.mat('slate', C.slate); for (const z of [2.4, 4.4]) g.box(-13.4, 0, z - 0.06, -13.0, 0.42, z + 0.06); });
}

// ---------------------------------------------------------------------------------------------------------------
// what is read on the terrace, the view rail and its benches
// ---------------------------------------------------------------------------------------------------------------
function furniture(game, s) {
  const g = s.g, ZR = TER.z1, z = FACE.z;
  sign(s, { kind: 'plate', text: 'THE LONG SLATE', lines: ['ONE LINE EACH', 'SIGN IT OR DO NOT', 'WASHED AT FIVE'] }, -12.2, 1.7, z + 0.02, { face: 'Z', w: 1.5, h: 0.8 });
  s.interact({ x: -12.2, y: 1.4, z: 1.2, radius: 1.3, prompt: 'Read the rule plate', onUse: (gm) => say(gm, null, [S_RULE]) });
  sign(s, { kind: 'plate', text: 'THE LEARNERS\' LANE', lines: ['A TENTH OF A G · TWO METRES UP', 'FOUR SECONDS · TWO THIRDS SPINWARD', 'WRITE ANTI TO STAY WHERE YOU ARE'] }, LEARN_X + 1.6, 1.6, z + 0.02, { face: 'Z', w: 1.4, h: 0.75 });
  s.interact({ x: LEARN_X + 1.6, y: 1.4, z: 1.3, radius: 1.0, prompt: 'Read the learners\' plate', onUse: (gm) => say(gm, null, [S_LEARNERS]) });
  const tx = CHAIR.x - DRIFT;
  sign(s, { kind: 'notice', title: 'The troughs', lines: ['CHALK DROPPED FROM THE 20 METRE', 'LINE LANDS HERE, 5.3 METRES ANTI.', 'DO NOT STAND UNDER YOUR OWN', 'WRITING. STAND UNDER', 'SOMEBODY ELSE\'S.'] }, tx - 2.2, 1.3, z + 0.02, { face: 'Z', w: 0.7, h: 0.9 });
  s.interact({ x: tx - 2.2, y: 1.1, z: 1.4, radius: 1.2, prompt: 'Read the trough plate', onUse: async (gm) => { await say(gm, null, [S_TROUGH, 'Every trough along the foot has a panel number on it, and every one stands five metres or so to the anti side of the panel with that number.']); find(gm, 'sloe-chalk-falls'); } });
  // read the lines and the side of the Counts
  for (const x of [-60, 40, 100]) s.interact({ x, y: 1.6, z: 1.5, radius: 2.2, prompt: 'Read the lines', onUse: (gm) => say(gm, null, S_LINES_READ(Math.abs(x))) });
  s.deco(() => { g.mat('slate', C.slateDk); g.box(COUNTS.x1 + 0.9, 0.9, z, COUNTS.x1 + 1.9, 6.0, z + 0.05); });
  sign(s, { kind: 'chalk', title: 'Every morning', lines: ['SILENT BREAKFAST: ABOUT 44 MILLION', 'CARRY A SLATE: ABOUT 120 MILLION', 'MAKE FELT, SLATES, CHALK', 'AND TALK ALL SHIFT: ABOUT 1.9 MILLION'] }, COUNTS.x1 + 1.4, 3.4, z + 0.06, { face: 'Z', w: 0.95, h: 2.2 });
  s.interact({ x: COUNTS.x1 + 1.4, y: 1.5, z: 1.4, radius: 1.3, prompt: 'Read the side of the Counts', onUse: async (gm) => { await say(gm, null, S_SILENT); find(gm, 'sloe-silent-counts'); } });
  // the Counts' frame of birch
  s.furniture(() => {
    g.mat('wood', C.birch, { rough: -0.1 });
    g.box(COUNTS.x0 - 0.6, COUNTS.y0 - 0.6, z, COUNTS.x1 + 0.6, COUNTS.y0, z + 0.2); g.box(COUNTS.x0 - 0.6, COUNTS.y1, z, COUNTS.x1 + 0.6, COUNTS.y1 + 0.6, z + 0.2);
    g.box(COUNTS.x0 - 0.6, COUNTS.y0, z, COUNTS.x0, COUNTS.y1, z + 0.2); g.box(COUNTS.x1, COUNTS.y0, z, COUNTS.x1 + 0.6, COUNTS.y1, z + 0.2);
  });
  sign(s, { kind: 'letters', text: 'THE COUNTS', font: 'caps', palette: [C.birch] }, 0, COUNTS.y1 + 1.6, z + 0.05, { face: 'Z', w: 12, h: 1.6 });
  // the view rail: the plate, and benches facing out
  sign(s, { kind: 'plate', text: 'THE HOLLOW FROM THE TENTH', lines: ['THE LAKE 2.2 KM OFF · THE FAR WALL 3.75 KM', 'NOBODY WILL HEAR YOU POINT.'] }, -20, 1.0, ZR - 0.31, { face: 'z', w: 1.5, h: 0.45 });
  s.interact({ x: -20, y: 1.1, z: ZR - 1.0, radius: 1.6, prompt: 'Look out from the view rail', onUse: (gm) => say(gm, null, [S_VIEW].concat(S_VIEW_LOOK)) });
  for (const x of [-60, -36, 0, 36, 60, 96]) {
    s.furniture(() => { g.mat('wood', C.birch); g.box(x - 1.6, 0.42, ZR - 3.2, x + 1.6, 0.47, ZR - 2.75); g.mat('slate', C.slate); for (const dx of [-1.4, 1.4]) g.box(x + dx - 0.08, 0, ZR - 3.15, x + dx + 0.08, 0.42, ZR - 2.8); });
    s.solid(x - 1.6, 0, ZR - 3.2, x + 1.6, 0.47, ZR - 2.75);
    seat(s, x, 0.45, ZR - 2.98, 0, 'Sit and look out');
    for (const dx of [-1, 0, 1]) s.spot('sit', x + dx, 0.46, ZR - 2.98, 0, { tags: ['view', 'slate'] });
  }
}

// ---------------------------------------------------------------------------------------------------------------
function light(game, s) {
  const clip = [FACE.x0 - 2, -1, -1, FACE.x1 + 2, FACE.h + 3, TER.z1 + 1];
  // the Hollow's light on the terrace, by the hour (the sunline is along the axis, so the face is lit from above)
  const a = s.ambient({ box: clip, sky: [0.5, 0.56, 0.5], ground: [0.32, 0.34, 0.28], power: 1, skylit: true, spec: 0.35, groundK: 1 });
  s.every((dt, gm) => { const sun = gm.clock && gm.clock.sun ? gm.clock.sun() : 1; a.scale = 34 * 0.2 * sun + 0.05 * (1 - sun); });
  // at night: lamps along the rail, and a wash up the face every 24 m
  for (let x = FACE.x0 + 12; x < FACE.x1; x += 24) {
    lamp(s, 'globe', x, 2.6, TER.z1 - 0.6, { K: 2700, power: 0.6, night: true, clip, drop: 0.5, r: 0.14 });
    s.light({ at: [x, 0.5, 2.8], type: 'spot', dir: [0, 1, -0.22], cone: [50, 26], color: [1, 0.86, 0.68], power: 9, range: 48, night: true, clip });
  }
}

function people(game, s) {
  for (let x = FACE.x0 + 4; x < FACE.x1 - 2; x += 5.5) if (x < PORTAL.x0 - 1 || x > PORTAL.x1 + 1) s.spot('stand', x, 0, 1.25, PI, { tags: ['writer', 'slate'] });
  for (let x = FACE.x0 + 8; x < FACE.x1; x += 14) s.spot('stand', x, 0, 7 + (x % 3), PI, { tags: ['reader', 'slate'] });
  for (const dx of [-0.7, 0.8]) s.spot('play', LEARN_X + dx, 0, 1.6, PI, { tags: ['learner', 'slate'] });
  for (let x = COUNTS.x0; x <= COUNTS.x1; x += 2.5) s.spot('stand', x, 0, 4 + Math.abs(x) * 0.05, PI, { tags: ['counts', 'slate'] });
  // the named: Dilys and Yrsa at the two ends of the Counts, Femke on the terrace
  const cast = [['dilys', COUNTS.x0 - 1.4, 1.4, PI], ['yrsa', COUNTS.x1 + 1.4, 1.4, PI], ['femke', 6, 9, PI]];
  for (const c of cast) {
    s.spot('stand', c[1], 0, c[2], c[3], { who: c[0], tags: ['slate'] });
    s.interact({ x: c[1], y: 1.4, z: c[2] + 0.6, radius: 1.4, kind: 'talk', prompt: 'Talk', onUse: (gm) => gm.story && gm.story.talk(c[0]) });
  }
  s.path([[FACE.x0 + 2, 2.4], [FACE.x1 - 2, 2.4]], { width: 2.5 }); s.path([[FACE.x0 + 2, 12], [FACE.x1 - 2, 12]], { width: 3 });
  for (let x = FACE.x0 + 10; x < FACE.x1; x += 30) s.path([[x, 2.4], [x, 12], [x, TER.z1 - 2]]);
  s.path([[-20, 4.2], [-20, 2.4]]);
  magnets(game, s, [
    { day: 3, from: 14.6, to: 16.2, place: 'sloe-slate-counts', k: 0.8 },
    { day: 0, from: 19.5, to: 22.5, place: 'sloe-slate', k: 0.55 },
    { day: 0, from: 7, to: 9, place: 'sloe-slate', k: 0.3 },
  ]);
  void hours; void dayName;
}
