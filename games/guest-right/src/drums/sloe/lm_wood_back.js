// The silent wood at the back wall: the Sap House and the Picking Sheds (lm_wood_ends.js). A region of its own,
// 1.8 km from the lake glade.
import { tick } from './lm_wood_parts.js';
import { buildSapHouse, buildSheds } from './lm_wood_ends.js';

export const place = {
  id: 'sloe-lm-wood-back', name: 'The Sap House', order: 10,
  region: 'sloe-wood-back',
  near: { frame: 'hollow', x: 790, z: 3655, r: 320 },
  stops: [{ id: 'sloe-wood-back', name: 'The Sap House', sub: 'the Hollow · the silent wood · the Picking Sheds', group: 'The Hollow', spawn: 'sloe-wood-back', deck: 376, zd: 3655 }],
  async build(game) {
    const t0 = performance.now(), W = game.world, f = W.frame('hollow', 1500, 0, 0), zones = [];
    const s = W.scope('sloe-wood-back', f);
    const r = buildSapHouse(game, s, zones);
    await tick();
    buildSheds(game, s, zones);
    // a few at work, fetched from far off (the back wall is 1.8 km from anywhere busy): no magnets, which pull a share
    // of the whole Hollow
    s.event({ zone: 'sloe-wood-saphouse', hours: [9, 20], want: 2, k: 1, tags: ['sap'], crowd: false, radius: 2000 });
    s.event({ zone: 'sloe-wood-sheds', hours: [8, 18], want: 3, k: 1, tags: ['picker'], crowd: false, radius: 2000 });
    let dead = false; s.onDispose(() => { dead = true; });
    const follow = () => { const lz = game.hollow && game.hollow.zone; if (!lz || dead) return; for (const z of zones) z.ambience = lz.ambience; };
    game.events.on('prerender', follow); s.onDispose(() => game.events.off('prerender', follow));
    let left = s.finish(48); while (left) { await tick(); left = s.finish(48); }
    game.spawns['sloe-wood-back'] = { frame: f, x: r.spawn.x, y: r.spawn.y, z: r.spawn.z, yaw: r.spawn.yaw };
    console.log('[sloe-lm-wood-back] built in ' + (performance.now() - t0).toFixed(0) + ' ms');
  },
};
