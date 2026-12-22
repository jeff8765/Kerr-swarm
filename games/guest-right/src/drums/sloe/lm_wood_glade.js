// The lake glade, where the axial ride at x = 785 crosses the long lake (content/drums/sloe.md section 6): an island of
// meadow 70 m across on the causeway, with a lift pavilion and the landmark's talk hut on its anti edge. From the
// pavilion you look anti down the lake: the water curving up and away, the yew island black in it, and the middle
// round ride climbing until it stands on end overhead. The causeway runs on to the shore both ways, 8 m of bark on an
// embankment with a cord along it, past the residents' shore, which you see and do not walk.
// Set piece: the echo. Knock on the causeway rail with the wardens' staff, and 9.7 s later the far bank knocks back.
import { lamp } from '../../world/kit.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { isWater } from '../../world/land.js';
import { signpost } from '../../places/hollow_parts.js';
import { C, PI, IS, CW, PAV, HUT, gy, rng, hoursOf, dayOf, slatePost, woodZone, farYew, bigBatch, woodBench } from './lm_wood_parts.js';
import { berth, chalkNote, toast, say, flag, find, sfx, custom } from './lm_horns_kit.js';
import { buildTalkHut } from './lm_wood_huts.js';

export const SPAWN = { x: 797.4, z: 1875.4, yaw: -PI / 2 };

// ---------------------------------------------------------------------------------------------------------------
// The pavilion: a six-sided stone plinth, six birch columns, a felt roof, the lift head of slate with its berth
// facing anti down the lake, a lantern.
// ---------------------------------------------------------------------------------------------------------------
export function buildPavilion(ctx) {
  const { game, s } = ctx, g = s.g, x = PAV.x, z = PAV.z;
  let y0 = -9; for (let a = 0; a < 6; a++) y0 = Math.max(y0, gy(x + Math.cos(a) * 4.4, z + Math.sin(a) * 4.4)); y0 = Math.max(y0, gy(x, z));
  const Y = y0 + 0.22, R = 4.4, H = 3.3;
  const hex = (r) => { const p = []; for (let i = 0; i < 6; i++) { const a = -i / 6 * PI * 2 + PI / 6; p.push([x + Math.cos(a) * r, z + Math.sin(a) * r]); } return p; };
  s.structure(() => {
    g.mat('stone', C.birch, { rough: 0.1 }); g.prism(hex(R), y0 - 0.5, Y);
    g.mat('stone', '#cfcabb'); g.prism(hex(R + 0.5), y0 - 0.5, y0 + 0.08);
    g.mat('wood', C.birch);
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6, cx = x + Math.cos(a) * (R - 0.45), cz = z + Math.sin(a) * (R - 0.45); g.lathe(cx, cz, [[0.15, Y], [0.13, Y + 0.3], [0.12, Y + H - 0.2], [0.17, Y + H]], { segs: 9 }); }
    g.mat('wood', C.yew); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6, b = a + PI / 3, r = R - 0.45; g.tube([[x + Math.cos(a) * r, Y + H, z + Math.sin(a) * r], [x + Math.cos(b) * r, Y + H, z + Math.sin(b) * r]], 0.1, { segs: 5 }); }
    g.mat('felt', '#2e3438', { rough: 0.2 }); g.lathe(x, z, [[R + 0.9, Y + H - 0.1], [R + 0.9, Y + H + 0.08], [R * 0.55, Y + H + 1.05], [0.5, Y + H + 1.7], [0.2, Y + H + 1.8], [0, Y + H + 1.82]], { segs: 6 });
    // the lift head: slate, with the berth on its anti face
    g.mat('slate', C.slate); g.box(x - 0.9, Y, z - 1.25, x + 1.1, Y + H, z + 1.25, { bevel: 0.02 });
  });
  s.solid(x - R, y0 - 0.5, z - R, x + R, Y, z + R, { surf: 'stone' });
  s.solid(x - 0.9, Y, z - 1.25, x + 1.1, Y + H, z + 1.25);
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6; s.post(x + Math.cos(a) * (R - 0.45), z + Math.sin(a) * (R - 0.45), 0.16, Y, Y + H); }
  berth(s, x - 0.92, Y, z, -PI / 2, { id: 'sloe-wood', label: 'THE SILENT WOOD', sub: 'the lake glade · cabs', frame: C.brass, felt: C.sloe });
  // a step down off the plinth all round, so you can walk off it anywhere
  s.structure(() => { g.mat('stone', '#d6d1c2'); g.prism(hex(R + 0.5), y0 - 0.5, y0 + 0.11); });
  lamp(s, 'lantern', x, Y + H + 0.05 - 0.6, z - 2.2, { K: 2600, power: 0.55, night: true });
  // the pavilion slate: walk it silent (the silent walk starts here and at the glade at 1,050)
  slatePost(s, game, 'sloe-wood-pav', x - 3.6, z + 3.4, 'x', 'THE BIG WOOD', ['WALK IT SILENT'], { y: Y, h: 1.2, w: 0.66, sh: 0.44 });
  s.zoneBox({ id: 'sloe-wood-pavilion', place: 'sloe-wood-glade', box: [x - R, Y - 0.5, z - R, x + R, Y + H, z + R], name: 'The lake glade', sub: 'the silent wood · the lift pavilion', ambience: 'hollow-day', reverb: 'open', sky: true, skyTop: 40, sun: true, headroom: H, env: ctx.env, sound: { babble: 0 } });
  return { Y, slate: [x - 3.6, z + 3.4] };
}

// ---------------------------------------------------------------------------------------------------------------
// The causeway's rail: yew posts every three metres along both sides where it crosses the water, a grey cord between
// them sagging a little; the wardens' staff hanging at the echo post; the lake plate.
// ---------------------------------------------------------------------------------------------------------------
export function buildCauseway(ctx) {
  const { game, s, zones } = ctx, g = s.g, top = IS.y;
  const runs = [[1749, IS.z - IS.r + 2], [IS.z + IS.r - 2, 2001]];
  const posts = [];
  s.structure(() => {
    for (const [z0, z1] of runs) for (const side of [-1, 1]) {
      const px = CW.x + side * (CW.w / 2 - 0.35), line = [];
      for (let zz = z0; zz <= z1 + 0.01; zz += 3) {
        const py = gy(px, zz);
        g.mat('wood', C.yew); g.box(px - 0.06, py - 0.3, zz - 0.06, px + 0.06, py + 0.95, zz + 0.06, { bevel: 0.012 });
        g.mat('wood', C.frame); g.box(px - 0.07, py + 0.95, zz - 0.07, px + 0.07, py + 0.99, zz + 0.07);
        line.push([px, py + 0.88, zz]); posts.push([px, zz, py]);
      }
      g.mat('weave', '#8a8578');
      for (let i = 0; i + 1 < line.length; i++) { const a = line[i], b = line[i + 1]; g.tube([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.06, (a[2] + b[2]) / 2], b], 0.012, { segs: 4, caps: false }); }
    }
  });
  for (const p of posts) s.post(p[0], p[1], 0.07, p[2] - 0.3, p[2] + 1);
  // the cord is a rail: you cannot step off the causeway into the lake (the wardens would rather you did not)
  for (const [z0, z1] of runs) for (const side of [-1, 1]) { const px = CW.x + side * (CW.w / 2 - 0.35); s.solid(px - 0.04, top - 1, z0, px + 0.04, top + 0.95, z1); }
  // the lake plate on the near causeway: the lake's numbers (discovery sloe-lake-share)
  const lp = [CW.x - CW.w / 2 + 0.45, 1772], lpy = gy(lp[0], lp[1]);
  s.furniture(() => { g.mat('wood', C.yew); g.box(lp[0] - 0.05, lpy - 0.2, lp[1] - 0.05, lp[0] + 0.05, lpy + 1.0, lp[1] + 0.05); g.box(lp[0] - 0.02, lpy + 0.8, lp[1] - 0.26, lp[0] + 0.08, lpy + 1.12, lp[1] + 0.26, { bevel: 0.01 }); });
  sign(s, { kind: 'plate', text: 'THE LONG LAKE', lines: ['0.60 KM² · 2 M DEEP', '1.2 MILLION TONNES', "A TWENTIETH OF THE DRUM'S WATER"] }, lp[0] + 0.085, lpy + 0.96, lp[1], { face: 'X', w: 0.46, h: 0.28 });
  s.interact({ x: lp[0] + 0.7, y: lpy + 1.1, z: lp[1], radius: 1.4, prompt: 'Read the plate on the rail', onUse: (gm) => { find(gm, 'sloe-lake-share'); say(gm, { name: 'The long lake', colour: C.brass }, [
    "THE LONG LAKE. 0.60 KM². 2 M DEEP. 1.2 MILLION TONNES. A TWENTIETH OF THE DRUM'S WATER.",
    'Two thousand four hundred metres of it, curving up at both ends until the far end stands higher than the pavilion roof. A twentieth of all the water the drum keeps inside lies here, in one long dish two metres deep, and the wood drinks from it.',
  ]); } });
  setupEcho(ctx, CW.x - CW.w / 2 + 0.4, 1808);
  // zones: the two causeways and the shore at each end
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-causeway', place: 'sloe-wood', box: [CW.x - CW.w / 2 - 1, -6, CW.z0 - 10, CW.x + CW.w / 2 + 1, 40, CW.z1 + 10], name: 'The causeway', sub: 'the silent wood · bark on an embankment · 8 m', sound: { babble: 0 } }));
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-shore-n', place: 'sloe-wood-shore', box: [CW.x - 160, -6, 1690, CW.x + 160, 40, 1760], name: "The residents' shore", sub: 'seen from the causeway · not walked by guests', sound: { babble: 0 } }));
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-shore-s', place: 'sloe-wood-shore', box: [CW.x - 160, -6, 1990, CW.x + 160, 40, 2060], name: "The residents' shore", sub: 'seen from the causeway · not walked by guests', sound: { babble: 0 } }));
}

// The echo: knock, and the far bank 3,000 m overhead knocks back. At 617 m a second the knock is there in 4.9 s and
// home in 9.7. While you wait, everybody else's comes back too.
function setupEcho(ctx, x, z) {
  const { game, s } = ctx, g = s.g, y = gy(x, z);
  // the wardens' staff on two hooks on the post, and the echo stake beside it
  s.furniture(() => {
    g.mat('cast', C.black); for (const dy of [0.55, 0.85]) g.box(x - 0.02, y + dy, z - 0.1, x + 0.12, y + dy + 0.03, z + 0.1);
    g.mat('wood', '#b89a6e'); g.tube([[x + 0.09, y + 0.3, z], [x + 0.09, y + 1.75, z]], 0.022, { segs: 6 });
    g.mat('cast', C.brass); g.cyl(x + 0.09, y + 1.72, z, 0.03, 0.06, { segs: 8 });
  });
  slatePost(s, game, 'sloe-wood-echo', x + 0.15, z + 2.2, 'X', 'ECHO', ['A WORD SAID HERE', 'REACHES THE FAR BANK', 'IN 5 SECONDS AND', 'COMES BACK IN 10.', '*SO DOES', "*EVERYBODY ELSE'S."], { h: 1.15, w: 0.5, sh: 0.62 });
  const st = { on: false, t: 0, step: 0 };
  const far = (gm, name, vol, pitch) => { if (gm.audio) gm.audio.play(name, { pos: gm.toListener(s.frame, x - 30, y + 60, z + 10), vol, pitch, through: true, send: 0.9 }); };
  s.every((dt, gm) => {
    if (!st.on) return;
    st.t += dt;
    if (st.step === 0 && st.t > 4.9) { st.step = 1; toast(gm, 'Now it is on the far bank, overhead, among somebody else\'s yews.', 'info', 3); }
    if (st.step === 1 && st.t > 6.6) { st.step = 2; far(gm, 'cup', 0.16, 0.92); }
    if (st.step === 2 && st.t > 9.7) { st.step = 3; far(gm, 'knock', 0.5, 0.86); setTimeout(() => { if (!ctx.dead) far(gm, 'knock', 0.32, 0.86); }, 260); }
    if (st.step === 3 && st.t > 12.5) {
      st.on = false;
      if (gm.audio && gm.audio.zoneSound) gm.audio.zoneSound('sloe-wood-causeway', null, 2.5);
      find(gm, 'sloe-far-bank'); flag(gm, 'sloe.echo');
      toast(gm, 'Your two knocks, from the sky, nine point seven seconds late. And before them, very faint, a cup set down on a saucer three kilometres up. So does everybody else\'s.', 'info', 9);
    }
  });
  s.onDispose(() => { if (st.on && game.audio && game.audio.zoneSound) game.audio.zoneSound('sloe-wood-causeway', null, 0.4); });
  s.interact({ x: x + 0.8, y: y + 1.1, z, radius: 1.5, prompt: (gm) => { const h = hoursOf(gm); return h >= 7 && h < 19 ? 'Ask the warden to knock' : "Knock on the rail with the wardens' staff"; }, enabled: () => !st.on, onUse: (gm) => {
    const h = hoursOf(gm);
    st.on = true; st.t = 0; st.step = 0;
    if (gm.audio && gm.audio.zoneSound) gm.audio.zoneSound('sloe-wood-causeway', { babble: 0, duck: 0.85 }, 0.6);
    sfx(gm, 'knock', s.frame, x, y + 0.9, z, { vol: 0.9, through: true }); setTimeout(() => { if (!ctx.dead) sfx(gm, 'knock', s.frame, x, y + 0.9, z, { vol: 0.8, through: true }); }, 260);
    toast(gm, h >= 7 && h < 19 ? 'The warden on the causeway takes the staff off its hooks without a word, knocks twice on the rail post, and holds up ten fingers.' : 'You take the staff off its hooks and knock twice on the rail post, as the stake says. Then you wait.', 'info', 5);
  } });
  s.spot('work', x + 1.2, y, z - 1.4, PI / 2, { tags: ['warden', 'echo'] });
}

// ---------------------------------------------------------------------------------------------------------------
// The residents' shore: today's blocks on the sand in silence, each flat with its lidded pot, at the turn's hours
// (07, 11, 15 and 19). The stakes at the causeway's ends say whose turn it is. A lid now and then, placed.
// ---------------------------------------------------------------------------------------------------------------
const BLOCKS = ['ALDERMERE', 'COLD HOLLOW', 'FELT ROW', 'BRAKE END', 'THE SLOPES', 'LISTERS', 'ASH YARD', 'GREYWATER'];
function turnOf(gm) { const h = hoursOf(gm); if (h < 7 || h >= 23) return -1; return Math.floor((h - 7) / 4); }
function shoreLines(gm) {
  const k = turnOf(gm); if (k < 0) return ['CLOSED TILL 07:00', 'THE SHORE SLEEPS'];
  const from = 7 + k * 4, b = BLOCKS[(dayOf(gm) * 4 + k) % BLOCKS.length];
  const p2 = (n) => (n < 10 ? '0' : '') + n;
  return [p2(from) + ':00 TO ' + p2(from + 4) + ':00 TODAY:', b + ' AND TWELVE', 'OTHER BLOCKS,', 'LIST ON THE BACK', '*YOUR TURN COMES ROUND', '*IN ABOUT THREE AND', '*A HALF YEARS.'];
}
export function buildShore(ctx) {
  const { game, s } = ctx, g = s.g;
  const boards = [];
  for (const [sx, sz, face] of [[CW.x - CW.w / 2 - 0.9, 1752, 'x'], [CW.x + CW.w / 2 + 0.9, 1998, 'X']]) {
    const sy = gy(sx, sz);
    s.furniture(() => { g.mat('wood', C.yew); g.box(sx - 0.05, sy - 0.3, sz - 0.05, sx + 0.05, sy + 1.55, sz + 0.05); g.mat('wood', C.frame); g.box(face === 'x' ? sx - 0.08 : sx + 0.02, sy + 0.82, sz - 0.33, face === 'x' ? sx - 0.02 : sx + 0.08, sy + 1.62, sz + 0.33); });
    s.post(sx, sz, 0.06, sy, sy + 1.6);
    const fx = face === 'x' ? -1 : 1;
    const B = chalkNote(s, game, 'sloe-wood-shore-' + face, "RESIDENTS' SHORE", shoreLines(game), sx + fx * 0.085, sy + 1.22, sz, 0.6, 0.76, face, { frame: false });
    if (B) boards.push(B);
    s.interact({ x: sx - fx * 0.9, y: sy + 1.1, z: sz, radius: 1.4, prompt: "Read the residents' stake", onUse: (gm) => { find(gm, 'sloe-shore-turn'); say(gm, { name: "The residents' shore", colour: C.chalk }, [
      "RESIDENTS' SHORE. " + shoreLines(gm).join(' ').replace(/\*/g, ''),
      'Thirteen blocks a turn, four turns a day, and every flat in the drum in its turn. Each flat brings one lidded pot. The block eats on the sand in silence, and goes home, and the next thirteen come down the paths.',
    ]); if (flag(gm, 'sloe.shore')) custom(gm, 'Shore turn'); } });
  }
  let last = -2;
  s.every((dt, gm) => { const k = turnOf(gm); if (k === last) return; last = k; for (const B of boards) B.write("RESIDENTS' SHORE", shoreLines(gm)); });
  // the picnics: a plain cloth, the lidded pots, cups; seats for the people sim (place sloe-wood-shore)
  const r = rng(41), spots = [];
  const PIC = [[752, 1724], [768, 1738], [806, 1731], [822, 1722], [840, 1740], [735, 1742], [756, 2020], [812, 2018], [830, 2004], [742, 2006]];
  // seats at four of them, two each: a block's turn is a few households, far apart (every spot brings people)
  PIC.forEach(([px, pz], pi) => {
    if (isWater(px, pz)) return;
    const py = gy(px, pz), yaw = r() * PI * 2;
    prop(s, 'hollow.cloth', px, py, pz, yaw, { a: r() < 0.5 ? C.oat : '#b9b2a0', b: C.slate, mat: 'weave', w: 1.9, d: 1.5 });
    const c = Math.cos(yaw), sn = Math.sin(yaw), L = (lx, lz) => [px + c * lx + sn * lz, pz - sn * lx + c * lz];
    const n = 2 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) { const q = L(-0.6 + i * 0.4, r() * 0.4 - 0.2); prop(s, 'crock', q[0], py + 0.022, q[1], r() * 6, { h: 0.2, r: 0.09, glaze: [C.oat, C.bloom, C.lichen, '#6b7466'][i % 4] }); }
    for (let i = 0; i < 2; i++) { const q = L(0.5 + i * 0.15, -0.3 + i * 0.5); prop(s, 'cup', q[0], py + 0.022, q[1], 0, { glaze: '#e4e2d6', open: true }); }
    if (pi % 3 === 1) for (const st of [[0, -1.0, 0], [-1.25, 0, -PI / 2]]) { const q = L(st[0], st[1]); s.spot('sit', q[0], py + 0.05, q[1], yaw + st[2], { tags: ['picnic', 'ground', 'silent'], low: true }); }
    spots.push([px, py, pz]);
  });
  // a lid now and then, at one picnic, a long way apart (the only sound the shore makes)
  let acc = 0, next = 18;
  s.every((dt, gm) => {
    acc += dt; if (acc < next) return; acc = 0; next = 22 + Math.random() * 26;
    if (turnOf(gm) < 0 || !spots.length) return;
    const q = spots[Math.floor(Math.random() * spots.length)];
    sfx(gm, Math.random() < 0.5 ? 'lid-up' : 'lid-down', s.frame, q[0], q[1] + 0.2, q[2], { vol: 0.35 });
  });
}

// The yew island in the lake, 785 m anti: a low black mass of crowns that reads from the glade (the land's own trees
// are not drawn so far). One batch, far 2,000 m.
export function buildYewIsland(ctx) {
  const { s } = ctx, r = rng(9);
  bigBatch(s, [0, 0, 1875], (G) => {
    G.mat('grass', '#1b2620', { rough: 0.4, shade: 'foliage' });
    for (let i = 0; i < 34; i++) {
      const a = r() * PI * 2, d = Math.sqrt(r()), px = Math.cos(a) * d * 96, pz = Math.sin(a) * d * 36;
      farYew(G, px, gy(px, 1875 + pz), pz, 9 + r() * 6, 12 + r() * 6);
    }
  }, { radius: 130, far: 2200, caster: false, center: [0, 8, 0] });
}

// The glade's talk hut, the signpost, the lamps' light on the island, the people's paths
export function buildGladeBits(ctx) {
  const { game, s, zones } = ctx;
  ctx.hut = buildTalkHut(game, s, zones, HUT);
  signpost(s, PAV.x - 6.5, PAV.z - 5.5, [
    { dir: 'z', text: "Aud's yews", sub: 'by the ride · 430 m', col: '#dcdccf' },
    { dir: 'x', text: 'Talk hut', sub: 'felt · two doors · 45 m', col: '#dcdccf' },
    { dir: 'Z', text: 'The far shore', sub: 'and the sap house · 1.8 km', col: '#dcdccf' },
  ], { post: C.yew });
  // no walkways on the island (every metre of one brings people to pace it): one person walks slowly round inside
  // the rim instead, by day, crossing the view far off at the water's edge
  s.spot('stand', IS.x + 24, IS.y, IS.z, 0, { tags: ['silent'], orbit: { cx: IS.x, cz: IS.z, rx: 24, rz: 24, speed: 0.8, lane: 0.3, pose: 'walk', hours: [7, 21] } });
  // one place to stand and look, off to the side of the pavilion's view; a bench for two on the spinward rim, facing
  // the water between the trunks; the hut's keeper by its outer door
  s.spot('stand', CW.x + 10, gy(CW.x + 10, IS.z - 16), IS.z - 16, -PI * 0.75, { tags: ['look', 'silent'] });
  woodBench(s, 775, 1899, -PI / 4, { w: 1.2 });
  s.spot('work', HUT.x + 4.1, gy(HUT.x + 4.1, HUT.z + 1.4), HUT.z + 1.4, -PI / 2, { tags: ['keeper', 'sweep'] });
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-glade', place: 'sloe-wood-glade', box: [IS.x - IS.r - 2, -6, IS.z - IS.r - 2, IS.x + IS.r + 2, 40, IS.z + IS.r + 2], name: 'The lake glade', sub: 'the silent wood · where the ride crosses the lake', sound: { babble: 0 } }));
}

// The land lays a lawn by any Hollow's arrival: two benches, people standing to look, groups chatting and children at
// play, all between the pavilion and the view, and four walkways out. The silent wood wants none of that: its spots
// within 60 m (but two seats on one bench) and its walkways are taken away. The land builds that lawn after the
// landmarks, so this waits for it, and does it again if the land builds it again; then the people read the world.
export function quietArrival(ctx) {
  const { game } = ctx, W = game.world;
  const couple = (sp) => sp.type === 'sit' && Math.abs(sp.z - (PAV.z - 2.5)) < 0.6;          // two seats side by side
  const near = (sp) => sp.scope && sp.scope.id === 'hollow-rest' && !couple(sp) && Math.hypot(sp.x - PAV.x, sp.z - PAV.z) < 60;
  let seen = null;
  const go = () => {
    const rest = W.scopes.get('hollow-rest');
    if (ctx.dead || !rest || rest === seen) return;
    seen = rest;
    const gone = W.spots.filter(near);
    for (const sp of gone) if (sp.pp) sp.pp.blocked = true;
    W.spots = W.spots.filter((sp) => !near(sp));
    // and its four straight walkways out from the pavilion (every metre of walkway brings people to walk it)
    const nav = W.navs.get(rest.frame.id), mine = (n) => n.owner === rest && Math.hypot(n.x - PAV.x, n.z - PAV.z) < 140;
    let walks = 0;
    if (nav) { walks = nav.nodes.filter(mine).length; if (walks) { nav.nodes = nav.nodes.filter((n) => !mine(n)); for (const n of nav.nodes) n.links = n.links.filter((l) => !mine(l.to)); nav.nodes.forEach((n, i) => { n.id = i; }); } }
    if (!gone.length && !walks) return;
    if (game.people && game.people.reindex) game.people.reindex();
    console.log('[sloe-lm-wood] the arrival lawn: ' + gone.length + ' spots and ' + walks + ' walkway nodes taken away');
  };
  game.events.on('prerender', go);
  ctx.s.onDispose(() => { if (game.events.off) game.events.off('prerender', go); });
  go();
}
