// The generic Hollow's arrival point and its few lived-in places, for a drum without hand-built Hollow places of its own:
// where the spawn `hollow` and the cab stop `hollow` stand (by a lift pavilion near the middle of the floor, facing a
// view), and some benches, spots and walkways near it so people walk and sit there. Kept modest: the Hollow is huge,
// and people are only wanted where a visitor arrives.
import { prop } from '../world/props.js';
import { HOLLOW, LAND, BIOME, PAV, landAt, heightAt, isWater, walkLines, pavilionStands, treeInCell, TREE_CELL, wrapX } from '../world/land.js';


const dirOf = (yaw) => [Math.sin(yaw), -Math.cos(yaw)];          // the way a player with this yaw looks (0: -z, pi/2: +x)
const treeNear = (x, z, r) => { for (let iz = Math.floor((z - r) / TREE_CELL); iz <= Math.floor((z + r) / TREE_CELL); iz++) for (let ix = Math.floor((x - r) / TREE_CELL); ix <= Math.floor((x + r) / TREE_CELL); ix++) { const t = treeInCell(ix, iz, TREE_CELL); if (t && Math.hypot(t.x - x, t.z - z) < r) return true; } return false; };

// What is worth looking at from (x, z) toward yaw: water, open ground, a long view along the axis.
function viewScore(x, z, yaw) {
  const d = dirOf(yaw); let s = 0, blocked = 0;
  for (let k = 1; k <= 14; k++) {
    const r = k * k * 4 + 20, px = x + d[0] * r, pz = z + d[1] * r;
    if (pz < 30 || pz > LAND.L - 30) break;
    const l = landAt(px, pz);
    if (l.wet) s += k < 9 ? 3 : 1.5;
    else if (l.biome === BIOME.GREEN || l.biome === BIOME.PAVED) s += 0.6;
    if (k < 5 && l.tree > 0.3) blocked += 1;
  }
  // looking round the drum the floor rises ahead like a wall of country: the Hollow's own view (an end wall closes the other)
  return s - blocked * 2.5 + Math.abs(d[0]) * 6;
}

// The spawn: the profile's (PROFILE.hollow.spawn: { x, z, yaw }), else by the best pavilion near the middle of the floor.
// Returns { x, z, yaw, px, pz } (px, pz: the pavilion it stands by, or the spawn itself).
export function findHollowSpawn() {
  // the profile's: { x, z, yaw } or { x, z, look: [x, z] } (the point to face)
  if (HOLLOW.spawn) { const s = HOLLOW.spawn, yaw = s.look ? Math.atan2(wrapX(s.look[0] - s.x), -(s.look[1] - s.z)) : s.yaw || 0; return { x: s.x, z: s.z, yaw, px: s.px !== undefined ? s.px : s.x, pz: s.pz !== undefined ? s.pz : s.z }; }
  const g0 = PAV.gridOf(0, LAND.L / 2);
  let best = null;
  for (let di = -4; di <= 4; di++) for (let dj = -3; dj <= 3; dj++) {
    const pp = PAV.posOf(g0.ix + di, g0.iz + dj); if (!pp) continue; const px = pp.x, pz = pp.z;
    if (!pavilionStands(px, pz)) continue;
    for (let a = 0; a < 16; a++) {
      const yaw = a / 16 * Math.PI * 2, d = dirOf(yaw), sx = px + d[0] * 7, sz = pz + d[1] * 7;
      if (isWater(sx, sz) || treeNear(sx, sz, 2.5)) continue;
      const sc = viewScore(sx, sz, yaw) - Math.hypot(di, dj) * 0.6;
      if (!best || sc > best.sc) best = { sc, x: sx, z: sz, yaw, px, pz };
    }
  }
  if (!best) { const z = LAND.L / 2; return { x: 0, z, yaw: Math.PI, px: 0, pz: z }; }
  return best;
}

// Benches, spots and walkways round the spawn.
export function buildHollowRest(game, f, sp) {
  const s = game.world.scope('hollow-rest', f);
  const wood = HOLLOW.pavilion.bench || '#7a5233';
  const y = (x, z) => heightAt(x, z) + 0.04;
  const free = (x, z) => !isWater(x, z) && !treeNear(x, z, 1.6) && landAt(x, z).biome !== BIOME.PATH;
  let benches = 0;
  // walkways along the real walks near the spawn, and from the pavilion to the nearest of them
  const lines = walkLines(sp.px, sp.pz, 150);
  let near = null, nd = 1e9;
  for (const ln of lines) {
    s.path(ln.map((p) => [p[0], y(p[0], p[1]), p[1]]), { width: 1.4 });
    for (const p of ln) { const d = Math.hypot(wrapX(p[0] - sp.px), p[1] - sp.pz); if (d < nd) { nd = d; near = p; } }
    // a bench every forty-odd metres, off to one side, facing the walk
    for (let i = 3; i < ln.length - 1 && benches < 16; i += 7) {
      const a = ln[i - 1], b = ln[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, side = (i / 7) % 2 < 1 ? 1 : -1;
      const nx = -dz / L * side, nz = dx / L * side, x = ln[i][0] + nx * 2.9, z = ln[i][1] + nz * 2.9;
      if (!free(x, z)) continue;
      prop(s, 'bench', x, heightAt(x, z), z, Math.atan2(-nx, -nz), { w: 1.6, back: true, wood }); benches++;
    }
  }
  if (near && nd < 140) s.path([[sp.px, y(sp.px, sp.pz), sp.pz], [(sp.px + near[0]) / 2, y((sp.px + near[0]) / 2, (sp.pz + near[1]) / 2), (sp.pz + near[1]) / 2], [near[0], y(near[0], near[1]), near[1]]], { width: 1.4 });
  if (!lines.length) {                               // no walks: four straight ways out from the pavilion
    for (let a = 0; a < 4; a++) { const d = dirOf(a * Math.PI / 2), pts = []; for (let k = 1; k <= 12; k++) { const x = sp.px + d[0] * k * 10, z = sp.pz + d[1] * k * 10; if (isWater(x, z) || z < 30 || z > LAND.L - 30) break; pts.push([x, y(x, z), z]); } if (pts.length > 1) s.path([[sp.px, y(sp.px, sp.pz), sp.pz]].concat(pts), { width: 1.4 }); }
  }
  // by the spawn: two benches facing the view, people standing to look, a group chatting, children playing
  const d = dirOf(sp.yaw), side = [d[1], -d[0]];
  const yawFace = Math.atan2(d[0], d[1]);                     // a prop's (and a spot's) front faces (sin yaw, cos yaw): the view
  for (const k of [-1, 1]) { const x = sp.x + d[0] * 3 + side[0] * k * 3.2, z = sp.z + d[1] * 3 + side[1] * k * 3.2; if (free(x, z)) { prop(s, 'bench', x, heightAt(x, z), z, yawFace, { w: 1.8, back: true, wood }); benches++; } }
  const spot = (type, x, z, yaw, o) => { if (!isWater(x, z)) s.spot(type, x, heightAt(x, z), z, yaw, o || {}); };
  for (let i = 0; i < 3; i++) spot('stand', sp.x + d[0] * 6 + side[0] * (i - 1) * 4.5, sp.z + d[1] * 6 + side[1] * (i - 1) * 4.5, yawFace);
  const groups = [[14, 9], [-12, 16], [22, -10]];
  for (const g of groups) {
    const cx = sp.x + d[0] * g[0] + side[0] * g[1], cz = sp.z + d[1] * g[0] + side[1] * g[1]; if (!free(cx, cz)) continue;
    for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + g[0], x = cx + Math.sin(a) * 0.9, z = cz + Math.cos(a) * 0.9; spot('chat', x, z, a + Math.PI); }
  }
  for (let i = 0; i < 5; i++) { const x = sp.x + d[0] * (18 + i * 3) - side[0] * (8 + (i % 2) * 5), z = sp.z + d[1] * (18 + i * 3) - side[1] * (8 + (i % 2) * 5); if (free(x, z)) spot('play', x, z, i * 1.3, { tags: ['run'] }); }
  s.finish();
  return { scope: s, benches, walks: lines.length };
}
