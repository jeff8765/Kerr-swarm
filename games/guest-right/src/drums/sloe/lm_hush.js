// Hush: a hushed block on deck 121, Ring Five (content/drums/sloe.md, section 6). The drum's other half of the argument.
//
// The cab sets you down in a felt lobby at the anti end of the Quiet Arcade. Out of its door, the first three bays of
// the Arcade's hangings are drawn aside, and there is the wood: two hundred metres of dim birches and yews in rings of
// pale grit, the bark path climbing ahead with the floor, and at the far end the hall's warm windows, the only warm
// light in sight. Nothing is loud. The few sounds the block allows are placed: brushes at the raking hours, spoons and
// lids and chalk at breakfast, voices out loud behind the speaking room's two doors.
//
// Smaller places: the Quiet Arcade and the speaking room (lm_hush_arcade.js), the wood with the rakers' shed and the
// galleries (lm_hush_wood.js), the hall (lm_hush_hall.js). Sound and the raking: lm_hush_play.js. Words:
// lm_hush_words.js. Plan and props: lm_hush_parts.js. Shared with the Din: lm_horns_kit.js.
//
// Frame 'sloe-hush': x spinward, z toward the back cap, y up from deck 121.
import { deckRadius } from '../../core/drum.js';
import { REGION, HU, ARC, WOOD, GAL, HALL, LOBBY, SPAWN, ENV_WOOD, ENV_ARCADE, ENV_HALL } from './lm_hush_parts.js';
import { SUB } from './lm_hush_words.js';
import { PI, tick, magnets } from './lm_horns_kit.js';
import { buildArcade } from './lm_hush_arcade.js';
import { buildWood } from './lm_hush_wood.js';
import { buildHall } from './lm_hush_hall.js';
import { startPlay, setupRake } from './lm_hush_play.js';

export const place = {
  id: 'sloe-lm-hush', name: 'Hush', order: 10,
  region: REGION,
  stops: [
    { id: 'sloe-hush', name: 'Hush', sub: 'Middle decks · deck 121 · Ring Five', group: 'The Middle decks', spawn: 'sloe-hush', deck: 121, zd: 1875 },
  ],
  async build(game) {
    const t0 = performance.now(), ms = [];
    const lap = () => { ms.push(Math.round(performance.now() - t0)); };
    const W = game.world;
    const f = W.frame('sloe-hush', deckRadius(121), 3.4, (5 - 0.5) * 416.67);
    const s = W.scope('sloe-hush', f);
    const ctx = { game, f, s, mode: null, dead: false };
    s.onDispose(() => { ctx.dead = true; if (game.player && ctx.mode) game.player.locked = false; });
    setupRake(ctx);

    buildArcade(ctx); lap();
    await tick();
    await buildWood(ctx); lap();
    await tick();
    buildHall(ctx); lap();
    await tick();
    startPlay(ctx); lap();

    // the wood is open through four decks to the galleries: draw them all while the camera is in it
    s.court(WOOD.x0, WOOD.z0, WOOD.x1, HU.z1);
    const Z = (id, place, box, name, sub, amb, rev, env, head) => s.zoneBox({ id, place, box, name, sub, ambience: amb, reverb: rev, env, headroom: head });
    Z('sloe-hush', 'sloe-hush', [HU.x0, -0.5, HU.z0, HU.x1, HU.h, HU.z1], 'Hush', SUB, 'quiet', 'felt', ENV_WOOD, HU.h);
    Z('sloe-hush-wood', 'sloe-hush-wood', [WOOD.x0, -0.5, WOOD.z0, WOOD.x1, HU.h, GAL.z], 'The wood at Hush', '11,200 m² at 1,000 lux · whispering is talking', 'quiet', 'open', ENV_WOOD, HU.h);
    Z('sloe-hush-galleries', 'sloe-hush-galleries', [WOOD.x0, -0.5, GAL.z, WOOD.x1, HU.h, HU.z1], 'The galleries', 'Hush · three decks of flats', 'quiet', 'felt', ENV_WOOD, 4);
    Z('sloe-hush-arcade', 'sloe-hush-arcade', [ARC.x0, -0.5, ARC.back, ARC.x1, ARC.h, ARC.col], 'The Quiet Arcade', 'Hush · hung in felt', 'quiet', 'felt', ENV_ARCADE, ARC.h);
    Z('sloe-hush-lobby', 'sloe-hush-arcade', [LOBBY.x0, -0.5, LOBBY.z0, LOBBY.x1, LOBBY.h, LOBBY.z1], 'Hush', 'The cab lobby · soles on the felt', 'quiet', 'felt', ENV_ARCADE, LOBBY.h);
    if (ctx.talkroom) { const T = ctx.talkroom; Z('sloe-hush-talkroom', 'sloe-hush-talkroom', [T.x0, -0.5, T.z0, T.x1, ARC.h, T.z1], 'The speaking room', 'Two doors · shut both · then talk', 'shop', 'room', ENV_ARCADE, ARC.h); }
    Z('sloe-hush-hall', 'sloe-hush-hall', [HALL.x0, -0.5, HALL.z0, HALL.x1, HALL.h, HALL.z1], 'The hall at Hush', 'No sound but spoons · five tables of eighty', 'quiet', 'felt', ENV_HALL, HALL.h);
    // breakfast fills the hall; the Arcade keeps its hours; the rakers come at six and at nine; the court sits Thursdays
    magnets(game, s, [
      { day: 0, from: 7, to: 9, place: 'sloe-hush-hall', k: 0.9 },
      { day: 0, from: 8, to: 20, place: 'sloe-hush-arcade', k: 0.25 },
      { day: 0, from: 6, to: 7, place: 'sloe-hush-wood', k: 0.3 },
      { day: 0, from: 21, to: 23, place: 'sloe-hush-wood', k: 0.3 },
      { day: 1, from: 19, to: 20.5, place: 'sloe-hush-wood', k: 0.5 },
      { day: 0, from: 12, to: 18, place: 'sloe-hush-talkroom', k: 0.1 },
    ]);

    let left = s.finish(48);
    while (left) { await tick(); left = s.finish(48); }
    game.spawns['sloe-hush'] = { frame: f, x: SPAWN.x, y: 0, z: SPAWN.z, yaw: SPAWN.yaw };
    game.spawns['sloe-hush-wood'] = { frame: f, x: 6, y: 0, z: -18, yaw: 1.62 };
    game.spawns['sloe-hush-hall'] = { frame: f, x: HALL.x0 + 2.5, y: 0, z: 0, yaw: PI / 2 };
    console.log('[sloe-lm-hush] built in ' + (performance.now() - t0).toFixed(0) + ' ms (arcade ' + ms[0] + ', wood ' + ms[1] + ', hall ' + ms[2] + ', play ' + ms[3] + ')');
  },
};
