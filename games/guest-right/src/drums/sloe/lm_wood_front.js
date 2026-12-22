// The silent wood at the front wall: the Front Lodge (lm_wood_ends.js). A region of its own, 1.8 km from the lake glade.
import { tick } from './lm_wood_parts.js';
import { buildLodge } from './lm_wood_ends.js';

export const place = {
  id: 'sloe-lm-wood-front', name: 'The Front Lodge', order: 10,
  region: 'sloe-wood-front',
  near: { frame: 'hollow', x: 785, z: 95, r: 320 },
  stops: [{ id: 'sloe-wood-lodge', name: 'The Front Lodge', sub: "the Hollow · the silent wood · Aud's rakes and slates", group: 'The Hollow', spawn: 'sloe-wood-lodge', deck: 376, zd: 95 }],
  async build(game) {
    const t0 = performance.now(), W = game.world, f = W.frame('hollow', 1500, 0, 0), zones = [];
    const s = W.scope('sloe-wood-front', f);
    const r = buildLodge(game, s, zones);
    let dead = false; s.onDispose(() => { dead = true; });
    const follow = () => { const lz = game.hollow && game.hollow.zone; if (!lz || dead) return; for (const z of zones) z.ambience = lz.ambience; };
    game.events.on('prerender', follow); s.onDispose(() => game.events.off('prerender', follow));
    let left = s.finish(48); while (left) { await tick(); left = s.finish(48); }
    game.spawns['sloe-wood-lodge'] = { frame: f, x: r.spawn.x, y: r.spawn.y, z: r.spawn.z, yaw: r.spawn.yaw };
    console.log('[sloe-lm-wood-front] built in ' + (performance.now() - t0).toFixed(0) + ' ms');
  },
};
