// The Din: Bellowside, deck 44, Ring Three (content/drums/sloe.md, section 6). The street that never signed the hush.
//
// The cab sets you down in a felt lobby on the quiet side. Eleven paces on, through a felt corridor with LAST QUIET STEP
// let into its floor and three doors 12, 26 and 46 cm thick, the third door swings and the whole street is there: 140 m
// of it running spinward and rising, four decks of vermilion galleries down both sides, a painted ceiling under painted
// felt baffles, strings of bulbs, and forty horns round a conductor's box, every one longer than its player. At the far
// end, high up, the Bellow's bell looks back down the street.
//
// Smaller places: the three doors and their locks (lm_horns_doors.js), the stalls along the galleries' foot
// (lm_horns_street.js), the score chairs and the dance ring, the Bellow's gantry (lm_horns_band.js). What plays and
// the set pieces: lm_horns_play.js. Words: lm_horns_words.js. Plan and props: lm_horns_parts.js. Shared with Hush:
// lm_horns_kit.js.
//
// Frame 'sloe-horns': x spinward along the street, z toward the back cap, y up from deck 44.
import { sign } from '../../world/signs.js';
import { deckRadius } from '../../core/drum.js';
import { REGION, ST, C, COND, Q, GANTRY, RING, SCORES, ENV_STREET, ENV_QUIET } from './lm_horns_parts.js';
import { SUB, SLIDE, CONDUCT } from './lm_horns_words.js';
import { PI, tick, say, magnets, chalkNote } from './lm_horns_kit.js';
import { buildStreet } from './lm_horns_street.js';
import { buildDoors } from './lm_horns_doors.js';
import { buildBand, SLIDE_SPOT } from './lm_horns_band.js';
import { setupPlay, startPlay, conduct, runSlide, bandMode } from './lm_horns_play.js';

export const place = {
  id: 'sloe-lm-horns', name: 'The Din', order: 10,
  region: REGION,
  stops: [
    { id: 'sloe-horns', name: 'The Din', sub: 'Low decks · deck 44 · Ring Three', group: 'The Low decks', spawn: 'sloe-horns', deck: 44, zd: 1041.67 },
  ],
  async build(game) {
    const t0 = performance.now(), ms = [];
    const lap = () => { ms.push(Math.round(performance.now() - t0)); };
    const W = game.world;
    const f = W.frame('sloe-horns', deckRadius(44), 2.1, (3 - 0.5) * 416.67);
    const s = W.scope('sloe-horns', f);
    const ctx = { game, f, s, baffles: [], wool: false, dead: false };
    s.onDispose(() => { ctx.dead = true; if (game.player && ctx.mode && ctx.mode !== 'bellow') game.player.locked = false; });
    setupPlay(ctx);

    buildDoors(ctx); lap();
    await tick();
    await buildStreet(ctx); lap();
    await tick();
    buildBand(ctx); lap();
    await tick();
    setPieces(ctx);
    startPlay(ctx); lap();

    // the street is open through four decks: draw them all while the camera is in it
    s.court(ST.x0, ST.z0, ST.x1, ST.z1);
    const Z = (id, place, box, name, sub, amb, rev, env, head) => s.zoneBox({ id, place, box, name, sub, ambience: amb, reverb: rev, env, headroom: head });
    Z('sloe-horns', 'sloe-horns', [ST.x0, -0.5, ST.z0, ST.x1, ST.h, ST.z1], 'The Din', SUB, 'feast', 'hall', ENV_STREET, ST.h);
    Z('sloe-horns-stalls', 'sloe-horns-stalls', [ST.x0 + 7.5, -0.5, ST.gal - 0.6, 113.5, 3.6, ST.z1], 'The stalls', "The Din · the galleries' foot", 'feast', 'hall', ENV_STREET, 3.6);
    s.zoneBox({ id: 'sloe-horns-stalls', place: 'sloe-horns-stalls', box: [ST.x0 + 7.5, -0.5, ST.z0, 113.5, 3.6, -ST.gal + 0.6], name: 'The stalls', sub: "The Din · the galleries' foot", ambience: 'feast', reverb: 'hall', env: ENV_STREET, headroom: 3.6 });
    Z('sloe-horns-scores', 'sloe-horns-scores', [SCORES.x - 4.5, -0.5, 3.5, SCORES.x + 2.5, 3.6, ST.gal], 'The score chairs', 'The Din · TROMBONES 7 · TUBAS 9 · HERALDS 6', 'feast', 'hall', ENV_STREET, 3.6);
    Z('sloe-horns-gantry', 'sloe-horns-gantry', [GANTRY.x0 - 6, -0.5, -ST.gal, ST.x1, ST.h, ST.gal], "The Bellow's gantry", 'The Din · 19.8 m of tube', 'feast', 'hall', ENV_STREET, ST.h);
    Z('sloe-horns-doors', 'sloe-horns-doors', [Q.lobby.x0, -0.5, Q.lobby.z0, Q.d1[1], Q.h, Q.lobby.z1], 'The three doors', 'The Din · the quiet side', 'quiet', 'felt', ENV_QUIET, Q.h);
    Z('sloe-horns-lock1', 'sloe-horns-doors', [Q.lock1[0], -0.5, -Q.hw, Q.lock1[1], Q.h, Q.hw], 'The first lock', 'Between 12 cm and 26 cm of felt', 'quiet', 'felt', ENV_QUIET, Q.h);
    Z('sloe-horns-lock2', 'sloe-horns-doors', [Q.lock2[0], -0.5, -Q.hw, Q.lock2[1], Q.h, Q.hw], 'The second lock', 'TURN YOUR COAT', 'shop', 'felt', ENV_QUIET, Q.h);
    // band night pulls the frame's people to the street; the score chairs and the stalls keep theirs all evening
    magnets(game, s, [
      { day: 2, from: 19.5, to: 24, place: 'sloe-horns', k: 0.85 },
      { day: 3, from: 0, to: 1, place: 'sloe-horns', k: 0.6 },
      { day: 0, from: 17, to: 23, place: 'sloe-horns-stalls', k: 0.4 },
      { day: 3, from: 7, to: 13, place: 'sloe-horns-stalls', k: 0.6 },
      { day: 0, from: 19, to: 23, place: 'sloe-horns-scores', k: 0.2 },
    ]);

    let left = s.finish(48);
    while (left) { await tick(); left = s.finish(48); }
    game.spawns['sloe-horns'] = { frame: f, x: Q.spawn[0], y: 0, z: Q.spawn[2], yaw: PI / 2 };
    game.spawns['sloe-horns-street'] = { frame: f, x: 2.5, y: 0, z: 0, yaw: PI / 2 };
    game.spawns['sloe-horns-box'] = { frame: f, x: COND.x - 3, y: 0, z: 1.5, yaw: PI / 2 };
    game.spawns['sloe-horns-gantry'] = { frame: f, x: 108, y: 0, z: 2.2, yaw: PI / 2 };
    console.log('[sloe-lm-horns] built in ' + (performance.now() - t0).toFixed(0) + ' ms (doors ' + ms[0] + ', street ' + ms[1] + ', band ' + ms[2] + ', play ' + ms[3] + ')');
  },
};

// the box and the rod: the two set pieces the player starts (the Bellow comes at ten on its own, or from the gantry)
function setPieces(ctx) {
  const { s, game } = ctx;
  s.interact({ x: COND.x - 0.9, y: 1.0, z: 0, radius: 1.4, priority: 0.5,
    prompt: (gm) => (ctx.mode === 'conduct' ? 'Conducting' : bandMode(gm) ? CONDUCT.prompt : 'Look at the box'),
    enabled: (gm) => !ctx.mode || ctx.mode === 'conduct',
    onUse: (gm) => conduct(ctx, gm) });
  // the call card on a stand by the first trombone, and the rod
  const S = SLIDE_SPOT, cx = S.px - Math.sin(S.yaw) * 0.2 + Math.cos(S.yaw) * 1.0, cz = S.pz - Math.cos(S.yaw) * 0.2 - Math.sin(S.yaw) * 1.0;
  s.detail((g) => { g.mat('cast', C.black); g.tube([[cx, 0, cz], [cx, 1.05, cz]], 0.012, { segs: 5 }); g.box(cx - 0.02, 1.0, cz - 0.24, cx + 0.02, 1.36, cz + 0.24); });
  chalkNote(s, game, 'sloe-horns.call', SLIDE.card[0], SLIDE.card.slice(1), cx - 0.03, 1.18, cz, 0.46, 0.34, 'x');
  s.interact({ x: S.x, y: 1.3, z: S.z, radius: 1.3, priority: 0.4,
    prompt: (gm) => (bandMode(gm) ? SLIDE.prompt : 'Read the call card'),
    enabled: () => !ctx.mode,
    onUse: (gm) => (bandMode(gm) ? runSlide(ctx, gm) : say(gm, 'The call card', ['THE CALL, FOR A RUNNER: 1 · 4 · 2 · 6. ROD ON THE CROOK.', 'The slide runs 1.35 m out in first position and 2.4 m in seventh, past any arm. The runners work it with a rod from 17:00, when the band is in.'])) });
  void game; void RING; void GANTRY;
}
