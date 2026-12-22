// The Hollow's floor: the land round the player (three nested rings of ground, finer near you), its trees, its water,
// the sunline's light, the air and the far bank overhead. All of it follows the one map in world/land.js, so what you see
// across the Hollow is what you find when you walk there. Every drum has this place; what is on its floor, how its
// sunline burns and what its air is like come from PROFILE.hollow (src/drums/README.md, "The Hollow").
import * as THREE from 'three';
import { LAND, BIOME, GROUND, HOLLOW, LIGHT, LEGACY, SPECIES, landAt, heightAt, surfAt, wrapX, treeInCell, tintOf, texOf, meanTintOf, waterNear, edgeMargin, shapeEdge, TREE_CELL, bakeLandMap } from '../world/land.js';
import { createShell, GLSL_SHELL } from '../render/shell.js';
import { makeWorldMaterial, worldUniforms } from '../render/worldmat.js';
import { GLSL_COMMON, GLSL_BEND, VERT_FULLSCREEN } from '../render/glsl.js';
import { matLayer, matTile } from '../world/meshbuilder.js';
import { DRUM } from '../core/drum.js';
import { WORDS, IN_CHERVIL } from '../core/content.js';
import { clamp, lerp, hash2i, smoothstep, kelvin } from '../core/util.js';
import { treeModels } from './hollow_trees.js';
import { buildHollowFeatures } from './hollow_features.js';
import { findHollowSpawn, buildHollowRest } from './hollow_rest.js';
import { buildTimedGround } from './hollow_timed.js';
import { createWalls } from './hollow_walls.js';

const RINGS = [{ half: 96, cell: 2, snap: 16 }, { half: 416, cell: 8, snap: 64 }, { half: 1600, cell: 32, snap: 256 }];
const SUN_POWER = LIGHT.power;
const KSTRIP = []; for (const k in HOLLOW.kinds) if (HOLLOW.kinds[k].tints) KSTRIP[HOLLOW.kinds[k].id] = true;   // kinds drawn in strips: the coarse ring shows their mean
const PW = HOLLOW.paths ? HOLLOW.paths.width : 1.6;
const EDGE = HOLLOW.paths && HOLLOW.paths.edge ? { w: HOLLOW.paths.edge.w || 0.6, tint: HOLLOW.paths.edge.tint } : null;
// metres of a path's width over which its overlay's alpha runs from half to full (wide enough to hold the kerb)
const PSL = !LEGACY && EDGE ? Math.max(2.4, EDGE.w * 2.6) : 2.4;
const WL = HOLLOW.waterLook;
const bytes3 = (c, d) => { if (Array.isArray(c)) return c; if (typeof c === 'string') { const n = parseInt(c.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; } return d; };
const BED0 = bytes3(WL.bedShallow, [210, 205, 180]), BED1 = bytes3(WL.bedDeep, [70, 110, 110]);
if (EDGE) EDGE.tint = bytes3(EDGE.tint, [150, 140, 120]);

// ---- the ground: a square grid of (n+1)^2 vertices, rebuilt in place when the player has walked far enough
function makeRing(game, f, cfg, level, mat, overlay, hardMat) {
  const n = Math.round(2 * cfg.half / cfg.cell), nv = (n + 1) * (n + 1) + 4 * (n + 1);
  const pos = new Float32Array(nv * 3), nrm = new Int8Array(nv * 4), uv = new Float32Array(nv * 2), col = new Uint8Array(nv * 4), mt = new Uint8Array(nv * 4);
  const idx = new Uint32Array(n * n * 6 + 4 * n * 6);
  let k = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
  // skirts: each edge vertex has a twin 3 m lower, so no gap shows against the coarser ring outside
  const sk = (n + 1) * (n + 1);
  for (let e = 0; e < 4; e++) for (let i = 0; i < n; i++) {
    const top = (q) => e === 0 ? q : e === 1 ? n * (n + 1) + q : e === 2 ? q * (n + 1) : q * (n + 1) + n;
    const a = top(i), b = top(i + 1), c = sk + e * (n + 1) + i, d = c + 1;
    if (e === 0 || e === 3) { idx[k++] = a; idx[k++] = b; idx[k++] = c; idx[k++] = b; idx[k++] = d; idx[k++] = c; } else { idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('aColor', new THREE.BufferAttribute(col, 4, true)); g.setAttribute('aMat', new THREE.BufferAttribute(mt, 4, false)); g.setIndex(new THREE.BufferAttribute(idx, 1));
  const mesh = new THREE.Mesh(g, mat);
  game.world.addRenderable(mesh, { frame: f, origin: [0, 0, 0], center: [0, 0, 0], radius: cfg.half * 1.6, far: 1e5, caster: false, always: true });
  const L = {}, T = {}; for (const t of HOLLOW.textures) { L[t] = matLayer(t); T[t] = matTile(t); }
  const ring = { mesh, cx: 1e9, cz: 1e9, cfg, level, job: null };
  // the land is sampled on a grid one cell wider than the mesh all round, so normals need no extra samples
  const m = n + 3, Hh = new Float32Array(m * m), Bb = new Uint8Array(m * m), Sh = new Float32Array(m * m), Tr = new Float32Array(m * m), Vr = new Uint8Array(m * m);
  // straight edges (areas with no wobble, greens): the ground under such a shape is drawn as what lies beneath it, and the
  // shape is laid over it as a second mesh whose alpha is the distance to its edge. Alpha runs linearly across a triangle and
  // the shader cuts at one half, so the edge comes out straight (or truly round) instead of following the triangles.
  let hard = null;
  if (hardMat) {
    const hpos = new Float32Array(nv * 3), hcol = new Uint8Array(nv * 4), hmt = new Uint8Array(nv * 4);
    const hg = new THREE.BufferGeometry();
    hg.setAttribute('position', new THREE.BufferAttribute(hpos, 3)); hg.setAttribute('normal', g.attributes.normal); hg.setAttribute('uv', g.attributes.uv);
    hg.setAttribute('aColor', new THREE.BufferAttribute(hcol, 4, true)); hg.setAttribute('aMat', new THREE.BufferAttribute(hmt, 4, false)); hg.setIndex(g.index);
    const hmesh = new THREE.Mesh(hg, hardMat);
    game.world.addRenderable(hmesh, { frame: f, origin: [0, 0, 0], center: [0, 0, 0], radius: cfg.half * 1.6, far: 1e5, caster: false, always: true });
    hard = { mesh: hmesh, g: hg, pos: hpos, col: hcol, mt: hmt, HK: new Int16Array(m * m), HD: new Float32Array(m * m), UB: new Int16Array(m * m), k: 127 / (cfg.cell * 1.5) };
    ring.hard = hmesh;
  }
  // ask for the ring to be centred near (px, pz); the work is done a little at a time by work()
  ring.want = (px, pz, inner) => {
    const cx = Math.round(px / cfg.snap) * cfg.snap, cz = Math.round(pz / cfg.snap) * cfg.snap;
    const cur = ring.job || ring;
    if (cx === cur.cx && cz === cur.cz) { if (!ring.job && inner && ring.inner && (inner.dx !== ring.inner.dx || inner.dz !== ring.inner.dz)) ring.job = { cx, cz, inner, row: m }; return; }
    ring.job = { cx, cz, inner, row: 0 };
  };
  // Ground laid at some hours (hollow_timed.js): a third layer over the ring that shares its vertices and is coloured only
  // by the shapes whose hours hold, so it follows the ground exactly, keeps a straight edge over whatever lies beneath, and
  // costs nothing (not even memory) until a span first holds. Colouring it is a distance per vertex: no land is sampled.
  let tm = null; ring.tl = null;
  const paintTimed = () => {
    const list = ring.tl;
    if (!list || !list.length || !hard) { if (tm) tm.mesh.userData.hidden = true; return; }
    if (!tm) {
      const tg = new THREE.BufferGeometry(), tc = new Uint8Array(nv * 4), tmt = new Uint8Array(nv * 4), tuv = new Float32Array(nv * 2);
      tg.setAttribute('position', hard.g.attributes.position); tg.setAttribute('normal', g.attributes.normal); tg.setIndex(g.index);
      tg.setAttribute('uv', new THREE.BufferAttribute(tuv, 2)); tg.setAttribute('aColor', new THREE.BufferAttribute(tc, 4, true)); tg.setAttribute('aMat', new THREE.BufferAttribute(tmt, 4, false));
      const tmat = makeWorldMaterial({ VERT_ALPHA: 1 }, {}); if (level === 2) tmat.uniforms.uFade.value.set(1380, 1590);
      tmat.polygonOffset = true; tmat.polygonOffsetFactor = -2; tmat.polygonOffsetUnits = -4;
      const tmesh = new THREE.Mesh(tg, tmat);
      game.world.addRenderable(tmesh, { frame: f, origin: [0, 0, 0], center: [0, 0, 0], radius: cfg.half * 1.6, far: 1e5, caster: false, always: true });
      tm = { mesh: tmesh, g: tg, col: tc, mt: tmt, uv: tuv };
    }
    const cx = ring.cx, cz = ring.cz, c = cfg.cell, h0 = cfg.half, ka = hard.k, tc = tm.col, tmt = tm.mt, tuv = tm.uv;
    const looks = list.map((t) => { const tx = texOf(t.k.id, 0); return { tn: tintOf(t.k.id, 0), layer: L[tx] !== undefined ? L[tx] : matLayer(tx), tile: T[tx] !== undefined ? T[tx] : matTile(tx) }; });
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const v = j * (n + 1) + i, lx = -h0 + i * c, lz = -h0 + j * c, x = wrapX(cx + lx), z = cz + lz;
      let best = -1e9, bi = 0;
      for (let q = 0; q < list.length; q++) { const s = shapeEdge(list[q], x, z); if (s > best) { best = s; bi = q; } }
      const lk = looks[bi];
      tc[v * 4] = lk.tn[0]; tc[v * 4 + 1] = lk.tn[1]; tc[v * 4 + 2] = lk.tn[2]; tc[v * 4 + 3] = clamp(128 + best * ka, 0, 255);
      tmt[v * 4] = lk.layer; tmt[v * 4 + 1] = 0; tmt[v * 4 + 2] = 0; tmt[v * 4 + 3] = 128;
      tuv[v * 2] = (lx + (cx % (lk.tile * 64))) / lk.tile; tuv[v * 2 + 1] = (lz + (cz % (lk.tile * 64))) / lk.tile;
    }
    for (let q = sk; q < nv; q++) tc[q * 4 + 3] = 0;           // the skirts
    for (const a of ['uv', 'aColor', 'aMat']) tm.g.attributes[a].needsUpdate = true;
    const o = tm.mesh.userData.origin; o[0] = cx; o[1] = 0; o[2] = cz; tm.mesh.userData.hidden = false;
  };
  ring.paintTimed = (list) => { ring.tl = list; if (ring.cx < 1e8) paintTimed(); };
  // returns true when the ring is up to date
  ring.work = (ms) => {
    const job = ring.job; if (!job) return true;
    const c = cfg.cell, h0 = cfg.half, t0 = performance.now();
    if (!LEGACY) edgeMargin(c * 1.6);          // how far from an edge the land reports it, and how wide a shore is drawn sloping (land.js)
    while (job.row < m) {
      const j = job.row, wz = job.cz - h0 + (j - 1) * c;
      for (let i = 0; i < m; i++) { const l = landAt(job.cx - h0 + (i - 1) * c, wz); const q = j * m + i; Hh[q] = l.hr; Bb[q] = l.biome; Sh[q] = l.shade; Tr[q] = overlay ? l.pd : l.tree; Vr[q] = l.vr; if (hard) { hard.HK[q] = l.hk; hard.HD[q] = l.hd; hard.UB[q] = l.ub; } }
      job.row++;
      if (performance.now() - t0 > ms) return false;
    }
    const cx = job.cx, cz = job.cz, inner = job.inner;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const lx = -h0 + i * c, lz = -h0 + j * c; const v = j * (n + 1) + i, q = (j + 1) * m + (i + 1);
      let b = Bb[q], vr = Vr[q]; const hh = Hh[q], sh = Sh[q], tree = overlay ? 0 : Tr[q];
      if (hard && hard.HD[q] > 0 && hard.UB[q] >= 0) { b = hard.UB[q]; vr = 0; }      // under a straight-edged shape: what it lies on
      let y = hh + (overlay ? 0.035 : 0);
      // paths are drawn by the overlay; under them the ground is whatever lies beside the path
      // (not the water, nor a straight-edged shape beside it: those are drawn by the overlay, and would show as teeth)
      if (!overlay && b === BIOME.PATH) { const alt = [q + 1, q - 1, q + m, q - m, q + m + 1, q - m - 1]; b = BIOME.LAWN; vr = 0; for (const a of alt) if (Bb[a] !== BIOME.PATH && (!hard || ((hard.HK[a] < 0 || hard.HD[a] <= 0) && Bb[a] !== BIOME.LAKE))) { b = Bb[a]; vr = Vr[a]; break; } }
      if (overlay) b = BIOME.PATH;
      if (inner && Math.abs(lx - inner.dx) < inner.half - c && Math.abs(lz - inner.dz) < inner.half - c) y -= 1.2 + level;
      pos[v * 3] = lx; pos[v * 3 + 1] = y; pos[v * 3 + 2] = lz;
      const hx = Hh[q + 1] - Hh[q - 1], hz = Hh[q + m] - Hh[q - m];
      const nl = Math.hypot(hx, 2 * c, hz); nrm[v * 4] = -hx / nl * 127; nrm[v * 4 + 1] = 2 * c / nl * 127; nrm[v * 4 + 2] = -hz / nl * 127;
      const coarse = KSTRIP[b] && (level === 2 || (level === 1 && vr === 255)); /* a gap between strips is narrower than a mid-ring cell */ const tx = GROUND[b] ? (coarse ? GROUND[b][0] : texOf(b, vr)) : GROUND[0][0]; const layer = L[tx], tile = T[tx]; const tn = coarse ? meanTintOf(b) : tintOf(b, vr); let r = tn[0], gg = tn[1], bb = tn[2];
      if (b === BIOME.LAKE) { const d = clamp((LAND.WATER - hh) / 2, 0, 1); r = lerp(BED0[0], BED1[0], d); gg = lerp(BED0[1], BED1[1], d); bb = lerp(BED0[2], BED1[2], d); }
      if (overlay && EDGE && LEGACY && Tr[q] > PW - EDGE.w * 0.4) { const e = clamp((Tr[q] - (PW - EDGE.w * 0.4)) / (EDGE.w * 0.5), 0, 1); r = lerp(r, EDGE.tint[0], e); gg = lerp(gg, EDGE.tint[1], e); bb = lerp(bb, EDGE.tint[2], e); }
      const kk = 0.86 + 0.28 * sh; const shadeTree = 1 - 0.18 * Math.min(1, tree * 1.5) * (level > 0 ? 1 : 0.3);
      col[v * 4] = clamp(r * kk * shadeTree, 0, 255); col[v * 4 + 1] = clamp(gg * kk * shadeTree, 0, 255); col[v * 4 + 2] = clamp(bb * kk * shadeTree, 0, 255);
      col[v * 4 + 3] = overlay ? clamp(255 * (0.5 + (PW + (EDGE ? EDGE.w : 0) - Tr[q]) / PSL), 0, 255) : 255;
      mt[v * 4] = layer; mt[v * 4 + 1] = 0; mt[v * 4 + 2] = 0; mt[v * 4 + 3] = 128;
      uv[v * 2] = (lx + (cx % (tile * 64))) / tile; uv[v * 2 + 1] = (lz + (cz % (tile * 64))) / tile;
      if (hard) {
        const hk = hard.HK[q], hp = hard.pos, hc = hard.col, hm = hard.mt;
        hp[v * 3] = lx; hp[v * 3 + 1] = y + 0.02 + level * 0.05; hp[v * 3 + 2] = lz;
        if (hk < 0) { hc[v * 4 + 3] = 0; hm[v * 4] = layer; hm[v * 4 + 1] = 0; hm[v * 4 + 2] = 0; hm[v * 4 + 3] = 128; }
        else {
          const hv = Bb[q] === hk ? Vr[q] : 0, crs = KSTRIP[hk] && level > 0, htx = crs ? GROUND[hk][0] : texOf(hk, hv), ht = crs ? meanTintOf(hk) : tintOf(hk, hv);
          hc[v * 4] = clamp(ht[0] * kk, 0, 255); hc[v * 4 + 1] = clamp(ht[1] * kk, 0, 255); hc[v * 4 + 2] = clamp(ht[2] * kk, 0, 255);
          hc[v * 4 + 3] = clamp(128 + hard.HD[q] * hard.k, 0, 255);
          hm[v * 4] = L[htx]; hm[v * 4 + 1] = 0; hm[v * 4 + 2] = 0; hm[v * 4 + 3] = 128;
        }
      }
    }
    for (let e = 0; e < 4; e++) for (let i = 0; i <= n; i++) {
      const src = e === 0 ? i : e === 1 ? n * (n + 1) + i : e === 2 ? i * (n + 1) : i * (n + 1) + n, dst = sk + e * (n + 1) + i;
      pos[dst * 3] = pos[src * 3]; pos[dst * 3 + 1] = pos[src * 3 + 1] - 3 - level * 2; pos[dst * 3 + 2] = pos[src * 3 + 2];
      for (let q = 0; q < 4; q++) { nrm[dst * 4 + q] = nrm[src * 4 + q]; col[dst * 4 + q] = col[src * 4 + q]; mt[dst * 4 + q] = mt[src * 4 + q]; }
      uv[dst * 2] = uv[src * 2]; uv[dst * 2 + 1] = uv[src * 2 + 1];
      if (hard) { const hp = hard.pos; hp[dst * 3] = hp[src * 3]; hp[dst * 3 + 1] = hp[src * 3 + 1] - 3; hp[dst * 3 + 2] = hp[src * 3 + 2]; hard.col[dst * 4 + 3] = 0; hard.mt[dst * 4] = hard.mt[src * 4]; hard.mt[dst * 4 + 3] = 128; }
    }
    for (const a of ['position', 'normal', 'uv', 'aColor', 'aMat']) g.attributes[a].needsUpdate = true;
    const o = mesh.userData.origin; o[0] = cx; o[1] = 0; o[2] = cz;
    if (hard) { for (const a of ['position', 'aColor', 'aMat']) hard.g.attributes[a].needsUpdate = true; const ho = hard.mesh.userData.origin; ho[0] = cx; ho[1] = 0; ho[2] = cz; }
    ring.cx = cx; ring.cz = cz; ring.inner = inner; ring.job = null;
    if (ring.tl && ring.tl.length) paintTimed();
    return true;
  };
  return ring;
}

// ---- water: Chervil's lake is one sheet over its box; other drums' water is cut into tiles that carry only the cells
// near water, and fades out where the far bank (the shell) takes over. HAZE mixes the air's colour in with distance.
const WATER_FRAG = /* glsl */`
${GLSL_COMMON}
${GLSL_SHELL}
uniform float uTime;
uniform vec3 uWaterBody;
#ifdef FADE
uniform vec2 uFade;
#endif
#ifdef HAZE
uniform vec4 uHaze;
uniform vec3 uHazeK;
#endif
in vec3 vPos;
in vec3 vFlat;
layout(location = 0) out vec4 outColor;
void main() {
  vec3 V = normalize(-vPos);
  float dist = length(vPos);
  // ripples: small, slow, and flatter far away
  vec2 p = vFlat.xz;
  vec2 q1 = p * 0.9 + vec2(uTime * 0.21, uTime * 0.13), q2 = p * 2.3 + vec2(-uTime * 0.31, uTime * 0.17), q3 = p * 0.17 + vec2(uTime * 0.05, -uTime * 0.03);
  float e = 0.12;
  float hx = vnoise(q1 + vec2(e, 0.0)) - vnoise(q1 - vec2(e, 0.0)) + 0.5 * (vnoise(q2 + vec2(e, 0.0)) - vnoise(q2 - vec2(e, 0.0))) + 2.0 * (vnoise(q3 + vec2(e, 0.0)) - vnoise(q3 - vec2(e, 0.0)));
  float hz = vnoise(q1 + vec2(0.0, e)) - vnoise(q1 - vec2(0.0, e)) + 0.5 * (vnoise(q2 + vec2(0.0, e)) - vnoise(q2 - vec2(0.0, e))) + 2.0 * (vnoise(q3 + vec2(0.0, e)) - vnoise(q3 - vec2(0.0, e)));
  float amp = 0.5 / (1.0 + dist * 0.02);
  float th = atan(vPos.x, uShellRho - vPos.y);
  vec3 up = vec3(-sin(th), cos(th), 0.0), tx = vec3(cos(th), sin(th), 0.0);
  vec3 N = normalize(up + (tx * -hx + vec3(0.0, 0.0, 1.0) * -hz) * amp);
  float NoV = max(dot(N, V), 0.0);
  float fres = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 R = reflect(-V, N); if (dot(R, up) < 0.02) R = normalize(R + up * (0.02 - dot(R, up)));
  float t;
  vec3 refl = shellTrace(vPos, R, t);
  vec3 body = uWaterBody * (lineLight(th + uShellA.x, vPos.z + uShellA.y, 1500.0) * uShellA.z * 0.5 + uShellGlow * 2.0);
  vec3 col = mix(body, refl, fres);
  float alpha = mix(0.82, 1.0, fres);
#ifdef HAZE
  col = mix(col, uHaze.rgb, uHaze.a * (1.0 - exp(-dist * uHazeK.x)));
#endif
#ifdef FADE
  alpha *= 1.0 - smoothstep(uFade.x, uFade.y, dist);
#endif
  outColor = vec4(col, alpha);
}
`;
const WATER_VERT = /* glsl */`
${GLSL_COMMON}
${GLSL_BEND}
out vec3 vPos;
out vec3 vFlat;
void main() {
  vec4 fr = frameRow(modelMatrix);
  float th; vec3 pr = bendPos(position, fr, th);
  vPos = pr; vFlat = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(pr, 1.0);
}
`;
// The air: over everything drawn, and the far bank, a veil of the haze colour that thickens with distance (less looking up).
const HAZE_FRAG = /* glsl */`
precision highp float;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform highp sampler2D tDepth;
uniform mat4 uProjInv;
uniform mat3 uCamRot;
uniform vec4 uHaze;            // rgb: the air's colour as lit now; a: how thick it gets at most
uniform vec3 uHazeK;           // x: 1 / distance; y: how much thinner looking up (0..1); z: the axis's height over the eye
void main() {
  float dz = texture(tDepth, vUv).r;
  vec4 pv = uProjInv * vec4(vUv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
  vec3 vp = pv.xyz / pv.w;
  vec3 rd = normalize(uCamRot * vp);
  float d;
  if (dz < 1.0) d = length(vp);
  else {
    // the far bank: where the ray meets the drum's floor (radius 1500 round the axis) or an end wall
    vec2 oc = vec2(0.0, -uHazeK.z); float a = dot(rd.xy, rd.xy), b = dot(oc, rd.xy), c = dot(oc, oc) - 2250000.0;
    d = 1e5; if (a > 1e-9) { float disc = b * b - a * c; if (disc > 0.0) d = (-b + sqrt(disc)) / a; }
    d = min(d, 6000.0);
  }
  float up = max(rd.y, 0.0);
  float f = uHaze.a * (1.0 - exp(-d * uHazeK.x)) * (1.0 - uHazeK.y * up);
  outColor = vec4(uHaze.rgb, clamp(f, 0.0, 1.0));
}
`;

// a sheet of water at the water level, as a mesh of the cells of a grid that come within reach of water
function waterTiles(W, f, wmat) {
  const TX = 9, TZ = 4, tw = LAND.C / TX, td = LAND.L / TZ, cell = 24;
  const nx = Math.ceil(tw / cell), nz = Math.ceil(td / cell);
  // which grid points are near water: within about a cell of it (so a canal narrower than a cell is still covered)
  const near = (x, z) => { if (!waterNear(x, z)) return false; const l = landAt(x, z); return l.wet === 1 || (l.body >= 0 && l.h < LAND.WATER + 0.6); };
  let tiles = 0, tris = 0;
  for (let tj = 0; tj < TZ; tj++) for (let ti = 0; ti < TX; ti++) {
    const x0 = -LAND.C / 2 + ti * tw, z0 = tj * td, ox = x0 + tw / 2, oz = z0 + td / 2;
    const wet = new Uint8Array((nx + 1) * (nz + 1)); let any = 0;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + i * tw / nx, z = z0 + j * td / nz; if (near(x, z) || near(x + cell * 0.5, z) || near(x, z + cell * 0.5)) { wet[j * (nx + 1) + i] = 1; any++; } }
    if (!any) continue;
    const p = new Float32Array((nx + 1) * (nz + 1) * 3), ix = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const v = j * (nx + 1) + i; p[v * 3] = x0 + i * tw / nx - ox; p[v * 3 + 1] = LAND.WATER; p[v * 3 + 2] = z0 + j * td / nz - oz; }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i; if (!(wet[a] || wet[a + 1] || wet[a + nx + 1] || wet[a + nx + 2])) continue;
      ix.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(ix);
    W.addRenderable(new THREE.Mesh(g, wmat), { frame: f, origin: [ox, 0, oz], center: [0, 0, 0], radius: Math.hypot(tw, td) / 2, far: 1700, forward: true });
    tiles++; tris += ix.length / 3;
  }
  return { tiles, tris };
}

export const place = {
  id: 'hollow', name: 'The Hollow', order: 40,
  async build(game) {
    const W = game.world, pl = game.pipeline;
    const f = W.frame('hollow', DRUM.HOLLOW_R, 0, 0);
    const s = W.scope('hollow-land', f);
    const col = W.colliders(f);
    col.heightFn = (x, z) => { if (z < 0.6 || z > LAND.L - 0.6) return null; const l = landAt(x, z); return l.biome === BIOME.LAKE ? Math.max(l.h, LAND.WATER - 1.28) : l.h; };
    col.surfFn = surfAt;

    // the far bank: bake the map and hand it to the shell
    const MW = 1024, MH = 512;
    const data = bakeLandMap(MW, MH);
    // the end walls' stone and paint (drums built from a profile; Chervil's walls are drawn as they always were)
    const walls = HOLLOW.walls ? createWalls(HOLLOW.walls) : null;
    const shell = game.shell = createShell(pl, data, MW, MH, walls);
    // the air (a drum with haze): drawn over the scene and the far bank, before glass and water
    const HZ = LIGHT.haze;
    let hazeMat = null;
    if (HZ) {
      hazeMat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'precision highp float;\n' + VERT_FULLSCREEN, fragmentShader: HAZE_FRAG,
        uniforms: { tDepth: { value: null }, uProjInv: { value: new THREE.Matrix4() }, uCamRot: { value: new THREE.Matrix3() }, uHaze: { value: new THREE.Vector4(0, 0, 0, 0) }, uHazeK: { value: new THREE.Vector3(1 / HZ.dist, HZ.lift, 1500) } },
        depthTest: false, depthWrite: false, transparent: true, blending: THREE.NormalBlending });
    }
    pl.backgroundPass = (p, camera) => {
      shell.pass(p, camera);
      if (hazeMat && shell.on) { const u = hazeMat.uniforms; u.tDepth.value = p.gbuf.depthTexture; u.uProjInv.value.copy(camera.projectionMatrixInverse); u.uCamRot.value.setFromMatrix4(camera.matrixWorld); u.uHazeK.value.z = worldUniforms.uAnchorRho.value; p._pass(hazeMat, p.lit); }
    };

    // the ground
    const farMat = makeWorldMaterial({}, {}); farMat.uniforms.uFade.value.set(1380, 1590);
    // straight-edged shapes are laid over each ring (see makeRing): a cut-out material, pulled a little toward the eye
    const hardMats = HOLLOW.hardEdges ? RINGS.map((c, i) => { const hm = makeWorldMaterial({ VERT_ALPHA: 1 }, {}); if (i === 2) hm.uniforms.uFade.value.set(1380, 1590); hm.polygonOffset = true; hm.polygonOffsetFactor = -1; hm.polygonOffsetUnits = -2; return hm; }) : null;
    const rings = RINGS.map((cfg, i) => makeRing(game, f, cfg, i, i === 2 ? farMat : W.mats.opaque, false, hardMats ? hardMats[i] : null));
    // a kerb is drawn by the shader where the path's alpha (its distance from the edge) is low, so it is as straight as the edge
    const kerb = EDGE && !LEGACY, pt = meanTintOf(BIOME.PATH);
    const pathMat = kerb ? makeWorldMaterial({ VERT_ALPHA: 1, VERT_KERB: 1 }, { uniforms: { uKerb: { value: new THREE.Vector4(EDGE.tint[0] / Math.max(1, pt[0]), EDGE.tint[1] / Math.max(1, pt[1]), EDGE.tint[2] / Math.max(1, pt[2]), 0.5 + EDGE.w * 1.15 / PSL) } } }) : makeWorldMaterial({ VERT_ALPHA: 1 }, {});
    const paths = makeRing(game, f, RINGS[0], 0, pathMat, true);

    // the water
    const defines = Object.assign({}, shell.defines); if (!LEGACY) defines.FADE = 1; if (HZ) defines.HAZE = 1;
    const wu = { uAnchorRho: worldUniforms.uAnchorRho, uTime: worldUniforms.uTime, uWaterBody: { value: new THREE.Color(WL.body[0], WL.body[1], WL.body[2]) } };
    if (!LEGACY) wu.uFade = { value: new THREE.Vector2(1380, 1590) };
    if (HZ) { wu.uHaze = { value: new THREE.Vector4(0, 0, 0, 0) }; wu.uHazeK = { value: new THREE.Vector3(1 / HZ.dist, HZ.lift, 0) }; }
    const wmat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: WATER_VERT, fragmentShader: WATER_FRAG, defines,
      uniforms: Object.assign(wu, shell.uniforms), transparent: true, depthWrite: false, depthTest: true, blending: THREE.NormalBlending });
    const lake0 = HOLLOW.water[0];
    if (LEGACY && lake0 && lake0.sheet) {
      // the lake: one sheet at the water level; the land hides it wherever the ground is higher
      const sh = lake0.sheet, x0 = sh[0], x1 = sh[1], z0 = sh[2], z1 = sh[3], nx = sh[4], nz = sh[5], mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      const p = new Float32Array((nx + 1) * (nz + 1) * 3), ix = [];
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const v = j * (nx + 1) + i; p[v * 3] = x0 + (x1 - x0) * i / nx - mx; p[v * 3 + 1] = LAND.WATER; p[v * 3 + 2] = z0 + (z1 - z0) * j / nz - mz; }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; ix.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(ix);
      W.addRenderable(new THREE.Mesh(g, wmat), { frame: f, origin: [mx, 0, mz], center: [0, 0, 0], radius: 1100, far: 1e5, forward: true, always: true });
    } else if (HOLLOW.water.length) {
      const t0 = performance.now(), wt = waterTiles(W, f, wmat);
      console.log('[hollow] water: ' + wt.tiles + ' tiles, ' + wt.tris + ' triangles, ' + (performance.now() - t0).toFixed(0) + ' ms');
    }

    // trees: the kinds this drum grows (Chervil: apple, park tree, birch, bamboo), each instanced near and far
    const models = treeModels(SPECIES); const NEAR = 64, FAR = 430, CAPN = 260, CAPF = 5200;
    const mk = (buf, mat, cap, caster) => {
      const geo = buf.toGeometry(); const im = new THREE.InstancedMesh(geo, mat, cap);
      const inst = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4).fill(1), 4); geo.setAttribute('aInst', inst); im.count = 0;
      W.addRenderable(im, { frame: f, origin: [0, 0, 0], center: [0, 4, 0], radius: 8, far: 1e5, caster, always: true });
      im.userData.inst = inst; return im;
    };
    const tm = models.map((m) => ({ nearO: mk(m.near.g, W.mats.inst, CAPN, true), nearC: m.near.cut ? mk(m.near.cut, W.mats.instCutout, CAPN, true) : null, far: mk(m.far, W.mats.inst, CAPF, true), r: m.near.r }));
    const chunks = new Map(); const CH = 8;       // tree cells per cached chunk
    const chunkTrees = (cx, cz) => {
      const key = cx + ',' + cz; let a = chunks.get(key);
      if (!a) { a = []; for (let j = 0; j < CH; j++) for (let i = 0; i < CH; i++) { const t = treeInCell(cx * CH + i, cz * CH + j, TREE_CELL); if (t) a.push(t.x, t.z, t.sp, t.s, t.rot, heightAt(t.x, t.z)); } chunks.set(key, a); if (chunks.size > 2500) chunks.delete(chunks.keys().next().value); }
      return a;
    };
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    let tcx = 1e9, tcz = 1e9; let posts = [];
    const meshesOf = (t) => (t.nearC ? [t.nearO, t.nearC, t.far] : [t.nearO, t.far]);
    const placeTrees = (px, pz) => {
      const ox = Math.round(px / 16) * 16, oz = Math.round(pz / 16) * 16; if (ox === tcx && oz === tcz) return; tcx = ox; tcz = oz;
      for (const t of tm) { t.nearO.count = 0; if (t.nearC) t.nearC.count = 0; t.far.count = 0; for (const m of meshesOf(t)) { const o = m.userData.origin; o[0] = ox; o[1] = 0; o[2] = oz; } }
      for (const c of posts) col.remove(c); posts = [];
      const span = CH * TREE_CELL, c0x = Math.floor((ox - FAR) / span), c1x = Math.floor((ox + FAR) / span), c0z = Math.floor((oz - FAR) / span), c1z = Math.floor((oz + FAR) / span);
      for (let cz = c0z; cz <= c1z; cz++) for (let cx = c0x; cx <= c1x; cx++) {
        const a = chunkTrees(cx, cz);
        for (let i = 0; i < a.length; i += 6) {
          const x = a[i], z = a[i + 1], sp = a[i + 2], sc = a[i + 3], rot = a[i + 4], h = a[i + 5];
          const dx = wrapX(x - ox), dz = z - oz, d = Math.hypot(dx, dz); if (d > FAR) continue;
          const t = tm[sp]; Q.setFromAxisAngle(Y, rot); S.set(sc, sc, sc); P.set(dx, h - 0.05, dz); M.compose(P, Q, S);
          const tint = 0.82 + 0.36 * hash2i(Math.round(x), Math.round(z), 9);
          if (d < NEAR && t.nearO.count < CAPN) {
            const k = t.nearO.count++; t.nearO.setMatrixAt(k, M); const ia = t.nearO.userData.inst.array; ia[k * 4] = ia[k * 4 + 1] = ia[k * 4 + 2] = 1;
            if (t.nearC) { t.nearC.setMatrixAt(k, M); t.nearC.count = t.nearO.count; const ib = t.nearC.userData.inst.array; ib[k * 4] = tint; ib[k * 4 + 1] = tint * (0.96 + 0.08 * hash2i(Math.round(x), Math.round(z), 10)); ib[k * 4 + 2] = tint * 0.92; }
            if (d < 60) posts.push(col.cyl(ox + dx, z, t.r * sc + 0.08, h - 1, h + 2.2, { surf: 'wood' }));
          } else if (t.far.count < CAPF) { const k = t.far.count++; t.far.setMatrixAt(k, M); const ia = t.far.userData.inst.array; ia[k * 4] = tint; ia[k * 4 + 1] = tint; ia[k * 4 + 2] = tint * 0.92; }
        }
      }
      for (const t of tm) for (const m of meshesOf(t)) { m.instanceMatrix.needsUpdate = true; m.userData.inst.needsUpdate = true; }
    };

    // light: the Hollow's own glow (everything lit by the line lights everything else), and a little lamplight at night
    const glow = s.ambient({ box: [-4712, -6, 0, 4712, 400, LAND.L], sky: LIGHT.glowSky, ground: LIGHT.glowGround, power: 1, skylit: true, allRound: true, spec: 0.35, groundK: 1 });
    // a weak sunline should look weak: the eye's key comes down with it (unless the profile sets the exposure itself)
    const ENV = { exposure: 1.0, autoKey: 0.19, autoMin: 0.02, autoMax: 5, bloom: 0.045, warmth: 0.05, contrast: 1.1, saturation: 1.12 };
    const strength = SUN_POWER / 34;
    if (strength < 1) { ENV.autoKey = 0.19 * Math.max(0.08, strength); ENV.saturation = 1.12 - 0.3 * (1 - strength); }   // a weak sunline: the eye does not quite make up for it, and colours go grey
    if (LIGHT.env) Object.assign(ENV, LIGHT.env);
    const ZN = HOLLOW.zone;
    const zone = s.zoneBox({ id: 'hollow', place: ZN.place || (IN_CHERVIL ? 'lawns' : 'hollow'), box: [-4712, -8, 0, 4712, 60, LAND.L], name: ZN.name || 'The Hollow', sub: ZN.sub || WORDS.drum, ambience: 'hollow-day', reverb: 'open', headroom: 30, sky: true, skyTop: 40, sun: true, sunPower: SUN_POWER, far: 2400,
      env: ENV });
    zone.allRound = true;
    // named greens and squares: zones of their own, with the Hollow's light and sound
    const subZones = [];
    if (!IN_CHERVIL) for (const g of HOLLOW.greens) {
      if (!g.name) continue;
      const k = g.rect ? 1 : 0.72, y0 = heightAt(g.x, g.z);
      subZones.push(s.zoneBox({ id: 'hollow-green:' + subZones.length, place: g.place || zone.place, box: [g.x - g.rx * k, y0 - 8, g.z - g.rz * k, g.x + g.rx * k, y0 + 60, g.z + g.rz * k], name: g.name.charAt(0).toUpperCase() + g.name.slice(1), sub: zone.sub, ambience: 'hollow-day', reverb: 'open', headroom: 30, sky: true, skyTop: 40, sun: true, sunPower: SUN_POWER, far: 2400, env: ENV }));
    }
    s.finish();
    game.hollow = { rings, zone, glow, shell, walls, sunTint: null, light: LIGHT, profile: HOLLOW };

    // where you arrive: Chervil's lake pavilion is built by its own places; elsewhere by a pavilion near the middle
    if (IN_CHERVIL) {
      game.cab.addStop({ id: 'lake-pavilion', name: 'The Hollow', sub: 'the lake pavilion, by the festival green', banner: 'The Hollow', frame: f, x: 0, y: heightAt(0, 1700) + 0.05, z: 1700, yaw: Math.PI / 2 });
      game.spawns.hollow = { frame: f, x: 0, y: heightAt(0, 1700) + 0.05, z: 1700, yaw: Math.PI / 2 };
      game.spawns.lake = { frame: f, x: 150, y: heightAt(150, 1800) + 0.05, z: 1800, yaw: Math.PI / 2 };
      game.spawns.orchard = { frame: f, x: -420, y: heightAt(-420, 1500) + 0.05, z: 1500, yaw: 0 };
    } else {
      const t0 = performance.now(), sp = findHollowSpawn();
      const at = { frame: f, x: sp.x, y: heightAt(sp.x, sp.z) + 0.05, z: sp.z, yaw: sp.yaw };
      game.spawns.hollow = at;
      const g0 = HOLLOW.greens.find((g) => g.name && Math.hypot(wrapX(g.x - sp.x), g.z - sp.z) < Math.max(g.rx, g.rz) + 120);
      const w0 = HOLLOW.water.length ? landAt(sp.x + Math.sin(sp.yaw) * 200, sp.z - Math.cos(sp.yaw) * 200) : null;
      const by = g0 ? 'by ' + g0.name : w0 && w0.body >= 0 ? 'looking over ' + HOLLOW.water[w0.body].name : 'near the middle of the floor';
      game.cab.addStop({ id: 'hollow', name: 'The Hollow', sub: 'the lift pavilion ' + by, banner: 'The Hollow', frame: f, x: at.x, y: at.y, z: at.z, yaw: at.yaw });
      const rest = buildHollowRest(game, f, sp);
      console.log('[hollow] arrive at ' + sp.x.toFixed(0) + ', ' + sp.z.toFixed(0) + ' (pavilion ' + sp.px + ', ' + sp.pz + '), ' + rest.benches + ' benches, ' + rest.walks + ' walks, ' + (performance.now() - t0).toFixed(0) + ' ms');
    }
    // the drum's own things on its floor (PROFILE.hollow.features, built by registerHollowFeature)
    if (HOLLOW.features.length) await buildHollowFeatures(game, f, HOLLOW.features);
    // ground laid only at some hours (an area or green with at: { from, to, days })
    game.hollow.timed = buildTimedGround(game, f);

    // every frame: follow the player with the ground and the trees, and keep the sky current
    const sunCol = [1, 1, 1], TT = LIGHT.tint, BO = LIGHT.bounce, NG = LIGHT.night;
    game.events.on('prerender', () => {
      const p = game.player; const onFloor = p.frame === f; const here = onFloor || !!(p.frame && p.frame.hollowView);
      shell.on = here;
      if (!here) return;
      // keep the player's x inside one turn of the drum
      if (onFloor) { if (p.pos.x > LAND.C / 2) p.pos.x -= LAND.C; else if (p.pos.x < -LAND.C / 2) p.pos.x += LAND.C; }
      // from a terrace or the Spindle the land below is still drawn: follow the point of the floor under (or nearest) the eye
      const px = onFloor ? p.pos.x : wrapX(W.anchor.theta * LAND.R), pz = onFloor ? p.pos.z : Math.max(40, Math.min(LAND.L - 40, W.anchor.z));
      // the ground follows in three rings; each coarser ring sinks a little under the finer one inside it
      const first = !game.hollow.built || Math.abs(px - rings[0].cx) > 60 || Math.abs(pz - rings[0].cz) > 60;
      const c0x = Math.round(px / RINGS[0].snap) * RINGS[0].snap, c0z = Math.round(pz / RINGS[0].snap) * RINGS[0].snap;
      const c1x = Math.round(px / RINGS[1].snap) * RINGS[1].snap, c1z = Math.round(pz / RINGS[1].snap) * RINGS[1].snap;
      const c2x = Math.round(px / RINGS[2].snap) * RINGS[2].snap, c2z = Math.round(pz / RINGS[2].snap) * RINGS[2].snap;
      rings[0].want(px, pz, null); paths.want(px, pz, null);
      rings[1].want(px, pz, { dx: c0x - c1x, dz: c0z - c1z, half: RINGS[0].half });
      rings[2].want(px, pz, { dx: c1x - c2x, dz: c1z - c2z, half: RINGS[1].half });
      let budget = first ? 1e9 : 3.5;
      for (const r of [rings[0], paths, rings[1], rings[2]]) { const t0 = performance.now(); r.work(budget); budget = Math.max(0.2, budget - (performance.now() - t0)); }
      game.hollow.built = true;
      placeTrees(px, pz);
      // the sunline: plain white at noon, warm at the ends of the day (the drum's own colours); a lamp-painter may take it over (game.hollow.sunTint)
      const sun = game.clock.sun(), night = game.clock.night();
      const D = pl.sunData;
      if (game.hollow.sunTint) game.hollow.sunTint(D, game.clock);
      else { const k = kelvin(lerp(LIGHT.kLow, LIGHT.kNoon, smoothstep(0, 0.7, sun))), k0 = k[0] * TT[0], k1 = k[1] * TT[1], k2 = k[2] * TT[2]; if (Math.abs(k2 - sunCol[2]) > 0.004 || !game.hollow.inited) { sunCol[0] = k0; sunCol[1] = k1; sunCol[2] = k2; for (let i = 0; i < 64 * 32; i++) { D[i * 4] = k0; D[i * 4 + 1] = k1; D[i * 4 + 2] = k2; D[i * 4 + 3] = 1; } pl.sunTex.needsUpdate = true; game.hollow.inited = true; } }
      glow.scale = SUN_POWER * 0.2 * sun + 0.05 * (1 - sun);
      shell.set(W.anchor, sun * SUN_POWER, night, [BO[0] * sun * SUN_POWER + NG[0], BO[1] * sun * SUN_POWER + NG[1], BO[2] * sun * SUN_POWER + NG[2]]);
      zone.ambience = sun > 0.5 ? 'hollow-day' : sun > 0.02 ? 'hollow-dusk' : 'hollow-night';
      for (const z of subZones) z.ambience = zone.ambience;
      // the air takes the light of the hour: the sunline's colour by day, the lamps' faint glow by night
      if (HZ) {
        const lit = SUN_POWER * 0.16 * sun + 0.05, c = HZ.color, a = HZ.amount;
        const r = c[0] * lit * (0.6 + 0.4 * sunCol[0]), g = c[1] * lit * (0.6 + 0.4 * sunCol[1]), b = c[2] * lit * (0.6 + 0.4 * sunCol[2]);
        hazeMat.uniforms.uHaze.value.set(r, g, b, a); if (wu.uHaze) wu.uHaze.value.set(r, g, b, a);
      }
    });
  },
};
