// Things a drum builds on its Hollow's floor at places its profile lists: PROFILE.hollow.features = [{ kind, x, z, ... }].
// A drum's own module registers a builder for each kind, at its top level:
//
//   import { registerHollowFeature } from '../../places/hollow_features.js';
//   registerHollowFeature('fountain', (c, spec) => { const y = c.onGround(spec.x, spec.z); c.scope.g.mat(...); ... });
//
// The builder gets a context c and the profile's entry (spec). Each feature has its own scope (c.scope), which is
// finished for it after the builder returns (a builder may be async). A few kinds are built in: 'benches', 'lamps', 'basin'.
// An entry may also name `ground: '<kind>'` (and `groundR`, or `rect: [x0, z0, x1, z1]`) to lay that ground under itself and
// clear trees from it: the land reads that from the profile directly (src/world/land.js).
import { prop } from '../world/props.js';
import { lamp } from '../world/kit.js';
import { heightAt, landAt, groundAt, isWater, waterAt, kindAt, treeInCell, TREE_CELL, LAND, HOLLOW } from '../world/land.js';

const REG = new Map();
export function registerHollowFeature(key, fn) { REG.set(key, fn); }

// the sky, sound and light settings of the open Hollow, for a feature's own zones (pass to s.zoneBox with your fields)
export const OPEN_ZONE = { ambience: 'hollow-day', reverb: 'open', sky: true, skyTop: 40, sun: true, far: 2400, headroom: 30 };

// The context a builder gets.
function context(game, f, s, spec, zones) {
  const c = {
    game, frame: f, scope: s, spec, LAND, HOLLOW,
    heightAt, landAt, groundAt, isWater, waterAt, kindAt,
    onGround: (x, z) => heightAt(x, z),                                   // the ground's height at (x, z)
    // the highest ground within r of (x, z): stand a plinth or floor on it and nothing pokes through
    groundMax: (x, z, r) => { let m = -1e9; for (let a = 0; a < 8; a++) m = Math.max(m, heightAt(x + Math.cos(a * 0.785) * r, z + Math.sin(a * 0.785) * r)); return Math.max(m, heightAt(x, z)); },
    groundMin: (x, z, r) => { let m = 1e9; for (let a = 0; a < 8; a++) m = Math.min(m, heightAt(x + Math.cos(a * 0.785) * r, z + Math.sin(a * 0.785) * r)); return Math.min(m, heightAt(x, z)); },
    // the land's trees within r of (x, z): [{ x, z, sp, s }] (sp: an index into SPECIES of src/world/land.js)
    treesNear: (x, z, r) => { const o = []; for (let iz = Math.floor((z - r) / TREE_CELL); iz <= Math.ceil((z + r) / TREE_CELL); iz++) for (let ix = Math.floor((x - r) / TREE_CELL); ix <= Math.ceil((x + r) / TREE_CELL); ix++) { const t = treeInCell(ix, iz, TREE_CELL); if (t && Math.hypot(t.x - x, t.z - z) < r) o.push({ x: t.x, z: t.z, sp: t.sp, s: t.s }); } return o; },
    // a zone that takes the open Hollow's light and sound, and follows its day, dusk and night
    zone: (o) => { const z = s.zoneBox(Object.assign({}, OPEN_ZONE, { sunPower: HOLLOW.light.power, env: game.hollow && game.hollow.zone ? game.hollow.zone.env : undefined, sub: game.hollow && game.hollow.zone ? game.hollow.zone.sub : undefined }, o)); zones.push(z); return z; },
  };
  return c;
}

export async function buildHollowFeatures(game, f, list) {
  const zones = [];
  for (let i = 0; i < list.length; i++) {
    const spec = list[i]; if (!spec || !spec.kind) continue;
    const fn = REG.get(spec.kind);
    if (!fn) { console.warn('[hollow] no builder for the feature "' + spec.kind + '" (registerHollowFeature): skipped'); continue; }
    const s = game.world.scope('hollow-feature:' + i + ':' + spec.kind, f);
    try { await fn(context(game, f, s, spec, zones), spec); s.finish(); }
    catch (e) { console.error('[hollow] feature ' + spec.kind + ' at ' + spec.x + ', ' + spec.z + ': ' + (e && e.stack ? e.stack : e)); try { s.dispose(); } catch (e2) { /* gone */ } }
  }
  if (zones.length) game.events.on('prerender', () => { const lz = game.hollow && game.hollow.zone; if (!lz) return; for (const z of zones) z.ambience = lz.ambience; });
}

// ---- built in
// benches: { x, z, n: 6, r: 9 (a ring facing in), or along: [[x, z], [x, z]] (a row facing +yaw), wood: '#hex' }
registerHollowFeature('benches', (c, o) => {
  const n = o.n || 6, wood = o.wood || '#7a5233';
  if (o.along) {
    const a = o.along[0], b = o.along[1], yaw = Math.atan2(b[0] - a[0], b[1] - a[1]) + Math.PI / 2;
    for (let i = 0; i < n; i++) { const t = n === 1 ? 0.5 : i / (n - 1), x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; if (!isWater(x, z)) prop(c.scope, 'bench', x, heightAt(x, z), z, yaw, { w: 1.6, back: true, wood }); }
    return;
  }
  const r = o.r || 9;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = o.x + Math.sin(a) * r, z = o.z + Math.cos(a) * r; if (!isWater(x, z)) prop(c.scope, 'bench', x, heightAt(x, z), z, a + Math.PI, { w: 1.6, back: true, wood }); }
});
// lamps: { x, z, n: 8, r: 14 } (a ring) or { along: [[x, z], [x, z]], n }: lamp posts that light at dusk
registerHollowFeature('lamps', (c, o) => {
  const n = o.n || 8, pts = [];
  if (o.along) { const a = o.along[0], b = o.along[1]; for (let i = 0; i < n; i++) { const t = n === 1 ? 0.5 : i / (n - 1); pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }
  else { const r = o.r || 14; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pts.push([o.x + Math.sin(a) * r, o.z + Math.cos(a) * r]); } }
  for (const p of pts) if (!isWater(p[0], p[1])) lamp(c.scope, 'pole', p[0], heightAt(p[0], p[1]), p[1], { K: o.K || 2900, power: o.power || 1.2, tint: o.tint });
});
// basin: { x, z, r: 6, stone: '#hex', water: '#hex' } a round stone basin of still water with a low rim you can sit on
registerHollowFeature('basin', (c, o) => {
  const s = c.scope, g = s.g, r = o.r || 6, x = o.x, z = o.z, y = c.groundMax(x, z, r + 0.4);
  s.structure(() => {
    g.mat('stone', o.stone || '#c9bda6'); g.lathe(x, z, [[r + 0.45, y - 0.6], [r + 0.45, y + 0.42], [r + 0.2, y + 0.48], [r - 0.05, y + 0.42], [r - 0.05, y + 0.1], [0, y + 0.1]], { segs: 40 });
    g.mat('glaze', o.water || '#2f5a5e', { rough: -0.4 }); g.lathe(x, z, [[r - 0.05, y + 0.3], [0, y + 0.3]], { segs: 40 });
  });
  s.post(x, z, r + 0.45, y - 0.6, y + 0.48);
  const n = Math.max(6, Math.round(r * 2)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; s.spot('sit', x + Math.sin(a) * (r + 0.3), y + 0.48, z + Math.cos(a) * (r + 0.3), a, {}); }      // facing out, back to the water
});
