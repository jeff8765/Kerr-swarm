// The ride and the hedges (content/drums/sloe.md sections 6 and 7): the axial ride from the front glade at z = 1,050
// past Aud's yews to the lake glade, with slate posts in chalk along it; the sloe hedge at the front glade with a
// picker's ladder and its slate; and the set piece: walk it silent. From either WALK IT SILENT slate (the lake glade's
// pavilion or the front glade) to Aud's yews without running and without a word. The steps change under you as you go:
// meadow, bark, the causeway, needles, grit. Flag sloe-wood_silent; the custom 'The hush'.
import { prop } from '../../world/props.js';
import { C, PI, GL, HEDGE, YC, gy, slatePost, woodZone, woodBench } from './lm_wood_parts.js';
import { toast, say, flag, find, custom, sfx } from './lm_horns_kit.js';

const RIDE_X = 785;
// the slate posts along the ride: [z, side (-1 anti, +1 spin), title, lines]
const POSTS = [
  [1178, -1, 'WHISPERING', ['IS TALKING']],
  [1318, 1, 'NEEDLES FALL ANTI.', ['EVERYTHING DOES.']],
  [1442, 1, "AUD'S YEWS", ['THE OLDEST STAND', '*WALK IT SILENT']],
  [1590, -1, 'WHISPERING', ['IS TALKING']],
  [1688, 1, "RESIDENTS' SHORE", ['KEEP TO THE', 'CAUSEWAY']],
];

export function buildWalk(ctx) {
  const { game, s, zones } = ctx;
  // ---- slate posts along the ride, just outside the birches
  for (const [z, side, title, lines] of POSTS) {
    const x = RIDE_X + side * 13.2;
    slatePost(s, game, 'sloe-wood-ride-' + z, x, z, side < 0 ? 'X' : 'x', title, lines, { h: 1.1, w: 0.5, sh: 0.36 });
  }
  // ---- the front glade: the distances post, the silent walk's other slate, a bench
  const gx = GL.x + 6, gz = GL.z + 31;
  slatePost(s, game, 'sloe-wood-glade-start', gx, gz, 'z', 'THE BIG WOOD', ['WALK IT SILENT'], { h: 1.2, w: 0.66, sh: 0.44 });
  slatePost(s, game, 'sloe-wood-glade-dist', GL.x - 6, GL.z + 31, 'z', 'GLADE', ["AUD'S YEWS · 400", 'LAKE GLADE · 825', 'SHORE · 650'], { h: 1.15, w: 0.56, sh: 0.44 });
  woodBench(s, GL.x + 12, GL.z + 20, PI, { w: 1.8 });
  s.spot('sit', GL.x + 12, gy(GL.x + 12, GL.z + 20) + 0.45, GL.z + 20, PI, { tags: ['bench', 'silent'] });
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-frontglade', place: 'sloe-wood-glade', box: [GL.x - 36, -6, GL.z - 36, GL.x + 36, 40, GL.z + 36], name: 'The glade', sub: 'the silent wood · where the rides cross', sound: { babble: 0 } }));
  // ---- the ride itself, glade to lake: its own zone so the name shows (place sloe-wood)
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-ride', place: 'sloe-wood', box: [RIDE_X - 20, -6, GL.z + 36, RIDE_X + 20, 40, 1700], name: 'The axial ride', sub: 'the silent wood · a birch every eight metres', sound: { babble: 0 } }));
  buildHedge(ctx);
  setupSilentWalk(ctx, [[ctx.pavSlate[0] + 0.9, ctx.pavSlate[1]], [gx, gz - 0.9]]);
}

// The sloe hedge at the front glade: blackthorn two metres tall and three thick, a picker's ladder against it, a
// basket half full, the hedge slate.
function buildHedge(ctx) {
  const { game, s, zones } = ctx, g = s.g, x = HEDGE.x, z = HEDGE.z;
  const y = gy(x, z - 4);
  prop(s, 'hollow.stepladder', x, y, z - 3.6, 0, { h: 2.3 });
  prop(s, 'hollow.basket', x + 1.0, gy(x + 1, z - 4.3), z - 4.3, 0.4, { col: '#b08d5e' });
  // the sloes in the basket and a few on the grass: small blue-black with their bloom
  s.detail(() => {
    g.mat('glaze', C.sloe, { rough: 0.5 });
    for (let i = 0; i < 26; i++) { const a = i * 2.39996, d = Math.sqrt(i / 26) * 0.17; g.ball(x + 1.0 + Math.cos(a) * d, gy(x + 1, z - 4.3) + 0.22 + (i % 3) * 0.012, z - 4.3 + Math.sin(a) * d * 0.6, 0.012, 0.012, 0.012, { segs: 5, rings: 3 }); }
    // the fruit on the hedge face at picking height
    for (let i = 0; i < 70; i++) { const u = ((i * 37) % 100) / 100, v = ((i * 61) % 100) / 100; g.ball(x - 3 + u * 6, y + 0.6 + v * 1.3, z - 3.0 + ((i * 13) % 7) * 0.05, 0.011, 0.011, 0.011, { segs: 5, rings: 3 }); }
  });
  slatePost(s, game, 'sloe-wood-hedge', x + 3.2, z - 3.8, 'z', 'PICK ONLY', ['IN THE PICKING WEEKS.', 'SLOES GO TO THE GIN', 'AND THE JELLY.', '*0.11 EACH,', '*IF YOU MUST KNOW.'], { h: 1.1, w: 0.56, sh: 0.6 });
  s.interact({ x: x + 3.2, y: y + 1.2, z: z - 4.6, radius: 1.4, prompt: 'Read the hedge slate', onUse: (gm) => { find(gm, 'sloe-sloe-each'); say(gm, { name: 'The hedge', colour: C.bloom }, [
    'PICK ONLY IN THE PICKING WEEKS. SLOES GO TO THE GIN AND THE JELLY. 0.11 EACH, IF YOU MUST KNOW.',
    'Fifty-six kilometres of blackthorn along the round rides, two metres tall and three thick: about fifty-six tonnes of sloes a year, eleven million of them. One for every eighteen people in the drum, nearly.',
  ]); } });
  s.interact({ x, y: y + 1.0, z: z - 4.2, radius: 1.2, prompt: "Look at the picker's ladder", onUse: (gm) => toast(gm, 'A three-legged ladder, the third leg long, for standing into a hedge. On the top step somebody has chalked a tally: forty strokes, and a note that the thorns win.') });
  s.spot('work', x - 1.4, y, z - 4.0, 0, { tags: ['picker', 'hedge'] });
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-hedges', place: 'sloe-wood-hedges', box: [x - 28, -6, z - 12, x + 18, 40, z + 6], name: 'The sloe hedges', sub: 'blackthorn along the round rides · 56 km of it', sound: { babble: 0 } }));
}

// ---------------------------------------------------------------------------------------------------------------
// Walk it silent
// ---------------------------------------------------------------------------------------------------------------
const STEP_WORDS = { grass: 'meadow', wood: 'bark', felt: 'the causeway\'s packed bark', sand: 'needles', gravel: 'grit', stone: 'stone', water: 'water' };
function setupSilentWalk(ctx, starts) {
  const { s } = ctx;
  const st = { on: false, runT: 0, warned: false, wrong: null, surfs: [], from: null };
  const end = (gm, ok, text) => {
    st.on = false;
    if (ok) {
      flag(gm, 'sloe-wood_silent'); custom(gm, 'The hush');
      const words = st.surfs.map((k) => STEP_WORDS[k] || k);
      toast(gm, 'Aud\'s yews, and not a word. Under your feet the whole way: ' + words.join(', then ') + '. Each one quieter than the last.', 'info', 9);
    } else toast(gm, text, 'info', 7);
  };
  s.every((dt, gm) => {
    if (!st.on) return;
    const p = gm.player, fl = gm.flags || {};
    if (p.frame !== s.frame) { st.on = false; return; }
    if (Math.abs(p.pos.x - RIDE_X) > 260 || p.pos.z < 900 || p.pos.z > 2100) { end(gm, false, 'You have left the ride. The walk can wait for another day; the yews will.'); return; }
    if (!!fl['sloe.wrongonce'] !== st.wrong) { end(gm, false, 'You spoke. Out here that is the one thing, and everybody within forty metres heard it. Begin again at the slate.'); return; }
    const k = p.surf; if (k && st.surfs[st.surfs.length - 1] !== k && st.surfs.length < 8) st.surfs.push(k);
    const v = Math.hypot(p.vel.x, p.vel.z);
    if (v > 3.2 && p.onGround) st.runT += dt; else st.runT = Math.max(0, st.runT - dt * 0.5);
    if (st.runT > 1.2) {
      st.runT = 0;
      if (!st.warned) { st.warned = true; toast(gm, 'SOFTLY. A warden on the ride lifts one hand, palm down, and lowers it slowly. Running is loud on bark.', 'info', 6); }
      else { end(gm, false, 'You ran again. The warden shakes her head, not unkindly. The walk is over; the slate will still be there.'); return; }
    }
    const z = gm.zone;
    if (z && z.place === 'sloe-wood-yews' && st.surfs.length) end(gm, true);
  });
  for (const [x, z] of starts) {
    s.interact({ x, y: gy(x, z) + 1.1, z, radius: 1.5, prompt: (gm) => (st.on ? 'Walking it silent' : "Walk it silent, to Aud's yews"), enabled: () => !st.on, onUse: (gm) => {
      st.on = true; st.runT = 0; st.warned = false; st.surfs = []; st.from = [x, z];
      st.wrong = !!((gm.flags || {})['sloe.wrongonce']);
      const far = Math.round(Math.abs(z - YC.z) / 10) * 10;
      toast(gm, "THE BIG WOOD · WALK IT SILENT. Aud's yews are " + far + ' m along the ride. Walk, do not run, and say nothing to anybody. Listen to what your feet are on.', 'info', 8);
      sfx(gm, 'chalk', s.frame, x, gy(x, z) + 1.2, z, { vol: 0.25 });
    } });
  }
}
