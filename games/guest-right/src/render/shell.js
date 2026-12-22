// The Hollow as seen from inside it: every pixel the near geometry leaves empty is a ray cast against the drum's own
// inner surface (the far bank, three kilometres overhead and perfectly sharp), its two end walls with their thirty
// terraces, and the sunline along the axis. The same code gives water its reflections.
import * as THREE from 'three';
import { GLSL_COMMON, VERT_FULLSCREEN } from './glsl.js';
import { DRUM } from '../core/drum.js';
import { worldUniforms } from './worldmat.js';

export const GLSL_SHELL = /* glsl */`
uniform highp sampler2D tLand;         // rgb: the land from afar (sRGB), a: night lights
uniform highp sampler2D tSunlineS;     // the sunline's colour (u along the line, v round the azimuth)
uniform vec4 uShellA;                  // (anchor theta, anchor z, sun intensity, night 0..1)
uniform vec3 uShellGlow;               // the Hollow's own bounce light
uniform float uShellRho;               // anchor rho (the axis is at y = this)
#ifdef SHELL_WALLS
// the end walls of a drum built from a profile (src/places/hollow_walls.js): a face-on picture of each, 3000 m across
// (x to the right as you face the wall from the floor, y down, the floor under x = 0 at the bottom), rgb sRGB, a = paint;
// the stone's own colour; and (green: vines and planted lips, windows, lit windows at night, unused)
uniform highp sampler2D tWallF; uniform highp sampler2D tWallB;
uniform vec3 uWallCF; uniform vec3 uWallCB;
uniform vec4 uWallF; uniform vec4 uWallB;
// bands and charts are worked out here, not read from the picture, so they stay sharp underfoot and filter cleanly far off:
// band i: (from, to metres up, x0, x1 floor metres; x0 >= x1 all round), colour (rgb linear, wall -1 front / +1 back);
// chart i (four rows): (th0, w, h, y), (rows, cols, gap, border), (frame rgb linear, has frame), (wall, first colour, 0, 0)
uniform vec4 uWBand[16]; uniform vec4 uWBandC[16]; uniform int uWBandN;
uniform vec4 uWChart[16]; uniform int uWChartN; uniform highp sampler2D tWChartC;
uniform float uWallPix;                // radians of view across one pixel
float wBox(float s, float a, float b, float f) { return clamp((min(s + 0.5 * f, b) - max(s - 0.5 * f, a)) / f, 0.0, 1.0); }
float wPulseI(float x, float P, float a, float b) { return floor(x / P) * (b - a) + clamp(mod(x, P) - a, 0.0, b - a); }
// how much of a pixel f wide round s is covered by a repeating stripe from a to b in each period P
float wPulse(float s, float P, float a, float b, float f) { return (wPulseI(s + 0.5 * f, P, a, b) - wPulseI(s - 0.5 * f, P, a, b)) / f; }
vec4 wallPaint(vec3 col, float wall, float hU, float xF, vec2 wm, float foot, float fX) {
  float cov = 0.0;
  for (int i = 0; i < 16; i++) {
    if (i >= uWBandN) break;
    vec4 b = uWBand[i], c = uWBandC[i]; if (c.w != wall) continue;
    float k = wBox(hU, b.x, b.y, foot);
    if (b.z < b.w) { float xc = 0.5 * (b.z + b.w), hw = 0.5 * (b.w - b.z), d = mod(xF - xc + 4712.389, 9424.778) - 4712.389; k *= wBox(d, -hw, hw, fX); }
    col = mix(col, c.rgb, k); cov = max(cov, k);
  }
  for (int i = 0; i < 4; i++) {
    if (i >= uWChartN) break;
    vec4 A = uWChart[i * 4], B = uWChart[i * 4 + 1], F = uWChart[i * 4 + 2], D = uWChart[i * 4 + 3]; if (D.x != wall) continue;
    float s0 = sin(A.x), c0 = cos(A.x); vec2 u;
    if (wall < 0.0) { float mx = wm.x - 1500.0 * s0, my = wm.y - 1500.0 * c0; u = vec2(c0 * mx - s0 * my, s0 * mx + c0 * my); }
    else { float mx = wm.x + 1500.0 * s0, my = wm.y - 1500.0 * c0; u = vec2(c0 * mx + s0 * my, -s0 * mx + c0 * my); }
    float w = A.y, h = A.z, uu = u.x + 0.5 * w, vv = u.y + A.w + h, rows = B.x, cols = B.y, gap = B.z, bd = B.w;
    float fk = F.w * wBox(uu, -bd, w + bd, foot) * wBox(vv, -bd, h + bd, foot);
    col = mix(col, F.rgb, fk); cov = max(cov, fk);
    float cw = (w - gap * (cols - 1.0)) / cols, rh = (h - gap * (rows - 1.0)) / rows;
    float ci = clamp(floor(uu / (cw + gap)), 0.0, cols - 1.0), ri = clamp(floor(vv / (rh + gap)), 0.0, rows - 1.0);
    float kc = wPulse(uu, cw + gap, 0.0, cw, foot) * wPulse(vv, rh + gap, 0.0, rh, foot) * wBox(uu, 0.0, w, foot) * wBox(vv, 0.0, h, foot);
    vec3 cc = pow(texelFetch(tWChartC, ivec2(int(D.y + ri * cols + ci), 0), 0).rgb, vec3(2.2));
    col = mix(col, cc, kc); cov = max(cov, kc);
  }
  return vec4(col, cov);
}
#endif
const float SH_R = 1500.0, SH_L = 3750.0, SH_Z0 = ${DRUM.SUN_Z0.toFixed(1)}, SH_Z1 = ${DRUM.SUN_Z1.toFixed(1)};
vec3 sunAt(float z, float az) { return texture(tSunlineS, vec2(clamp((z - SH_Z0) / (SH_Z1 - SH_Z0), 0.0, 1.0), az)).rgb; }
// light from the line on a surface facing the axis at drum (theta, z), radius rho: four samples in angle along the line
vec3 lineLight(float th, float z, float rho) {
  float az = fract(th / 6.2831853);
  float p0 = atan((SH_Z0 - z) / rho), p1 = atan((SH_Z1 - z) / rho), dp = (p1 - p0) / 4.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 4; i++) { float ph = p0 + (float(i) + 0.5) * dp; float c = cos(ph); acc += sunAt(z + rho * tan(ph), az) * (c * c * dp); }
  return acc * (1500.0 / rho);
}
// ro, rd in render space. Returns the colour seen along the ray; t = distance to what was hit.
vec3 shellTrace(vec3 ro, vec3 rd, out float t) {
  vec2 oc = vec2(ro.x, ro.y - uShellRho);
  float a = dot(rd.xy, rd.xy), b = dot(oc, rd.xy), c = dot(oc, oc) - SH_R * SH_R;
  float tc = 1e9;
  if (a > 1e-9) { float disc = b * b - a * c; if (disc > 0.0) tc = (-b + sqrt(disc)) / a; }
  float zF = -uShellA.y, zB = SH_L - uShellA.y;
  float tw = 1e9; float wall = 0.0;
  if (rd.z > 1e-6) { tw = (zB - ro.z) / rd.z; wall = 1.0; } else if (rd.z < -1e-6) { tw = (zF - ro.z) / rd.z; wall = -1.0; }
  vec3 col;
  float sunK = uShellA.z, night = uShellA.w;
  if (tc < tw) {
    t = tc; vec3 P = ro + rd * tc;
    float th = atan(P.x, uShellRho - P.y) + uShellA.x;
    float z = P.z + uShellA.y;
    vec2 uv = vec2(fract(th / 6.2831853 + 0.5), clamp(z / SH_L, 0.0, 1.0));
    vec4 m = texture(tLand, uv);
    vec3 alb = pow(m.rgb, vec3(2.2));
    // break up the magnified map with a little grain that depends on where the land is, not on the screen
    float g = vnoise(vec2(th * 1500.0, z) * 0.11) * 0.6 + vnoise(vec2(th * 1500.0, z) * 0.43) * 0.4;
    alb *= 0.82 + 0.36 * g;
    vec3 E = lineLight(th, z, SH_R) * sunK + uShellGlow;
    col = alb * E;
    vec2 tf = fract(uv * vec2(1024.0, 512.0)) - 0.5;
    float lg = m.a * (0.6 + 0.4 * vnoise(vec2(th * 1500.0, z) * 0.9)) * smoothstep(0.5, 0.12, length(tf)) * 1.6;
    col += vec3(1.0, 0.74, 0.42) * lg * night * 0.55;
  } else {
    t = tw; vec3 P = ro + rd * tw;
    vec2 q = vec2(P.x, P.y - uShellRho); float r = length(q);
    float th = atan(P.x, uShellRho - P.y) + uShellA.x;
    float zw = wall > 0.0 ? SH_L : 0.0;
    float tier = (SH_R - r) / 50.0; float fr = fract(tier); float ti = floor(tier);
#ifdef SHELL_WALLS
    // what one pixel spans on the wall, in metres: every pattern below is filtered to it, so nothing shimmers far off
    float foot = max(0.05, t * uWallPix / max(abs(rd.z), 0.08)), far50 = smoothstep(0.3, 1.0, foot / 50.0);
    vec4 wq = wall > 0.0 ? uWallB : uWallF;
    vec3 stone = (wall > 0.0 ? uWallCB : uWallCF) * mix(0.85 + 0.15 * hash11(ti + 3.0), 0.925, far50);
    vec2 puv = vec2(0.5 + r * (wall > 0.0 ? -sin(th) : sin(th)) / 3000.0, 0.5 + r * cos(th) / 3000.0);
    vec2 wm = (puv - 0.5) * 3000.0;
    float thw = mod(th + 3.1415927, 6.2831853) - 3.1415927;
    vec4 wp = wallPaint(stone, wall, SH_R - r, thw * SH_R, wm, foot, foot * SH_R / max(r, 1.0));
    float lod = log2(max(foot / 2.93, 1.0));
    vec4 pc = wall > 0.0 ? textureLod(tWallB, puv, lod) : textureLod(tWallF, puv, lod);
    stone = mix(wp.rgb, pow(pc.rgb, vec3(2.2)), pc.a);
    wq.xyz *= 1.0 - max(pc.a, wp.a);     // paint covers the windows and the planting
    vec3 leaf = vec3(0.12, 0.26, 0.07);
    vec2 wc = vec2(th * r / 5.5, fr * 12.0); vec2 wi = floor(wc);
    float fx = foot / 5.5;
    float win = wPulse(wc.x, 1.0, 0.18, 0.72, fx) * wPulse(wc.y, 1.0, 0.25, 0.8, foot / 4.1667) * wBox(fr, 0.06, 0.7, foot / 50.0) * wq.y;
    float lit = mix(step(0.62, hash12(wi + ti * 17.0)), 0.38, smoothstep(0.4, 1.2, fx)) * wq.z;
    vec3 face = mix(stone, stone * 0.45, win);
    float lip = mix(smoothstep(0.74, 0.8, fr), 0.23, far50) * wq.x;
    float vine = smoothstep(0.5, 0.75, vnoise(vec2(th * r * 0.012, tier * 0.9))) * mix(step(fr, 0.74) * smoothstep(0.1, 0.6, fr), 0.45, far50) * 0.75 * wq.x;
    vec3 alb = mix(mix(face, leaf, vine), leaf * 1.25, lip);
    // close to, a little plaster grain, so a painted wall reads as a wall and not as a picture
    alb *= mix(1.0, 0.9 + 0.2 * vnoise(wm * 1.9) * (0.7 + 0.3 * vnoise(wm * 7.3)), smoothstep(1.2, 0.3, foot));
#else
    vec4 wq = vec4(1.0);
    vec3 stone = vec3(0.6, 0.54, 0.45) * (0.85 + 0.15 * hash11(ti + 3.0));
    vec3 leaf = vec3(0.12, 0.26, 0.07);
    // each tier: a riser with rows of windows (the oldest people's flats), a planted lip
    vec2 wc = vec2(th * r / 5.5, fr * 12.0); vec2 wi = floor(wc), wf = fract(wc);
    float win = step(0.18, wf.x) * step(wf.x, 0.72) * step(0.25, wf.y) * step(wf.y, 0.8) * step(0.06, fr) * step(fr, 0.7) * wq.y;
    float lit = step(0.62, hash12(wi + ti * 17.0)) * wq.z;
    vec3 face = mix(stone, stone * 0.45, win);
    float lip = smoothstep(0.74, 0.8, fr) * wq.x;
    float vine = smoothstep(0.5, 0.75, vnoise(vec2(th * r * 0.012, tier * 0.9))) * step(fr, 0.74) * 0.75 * smoothstep(0.1, 0.6, fr) * wq.x;
    vec3 alb = mix(mix(face, leaf, vine), leaf * 1.25, lip);
#endif
    // the wall gets the line's light at a slant: strongest low down, little near the axis
    float k = mix(0.36, 0.05, clamp((SH_R - r) / 1350.0, 0.0, 1.0));
    vec3 sc = sunAt(wall > 0.0 ? SH_Z1 : SH_Z0, fract(th / 6.2831853));
    col = alb * (sc * sunK * k + uShellGlow * 0.8);
    col += vec3(1.0, 0.72, 0.4) * win * lit * night * 0.9 * step(r, SH_R - 4.0);
    // the hub: the axle and the netted mouth of the flying hall
    if (r < 75.0) { float net = step(0.9, fract(r / 6.0)) + step(0.94, fract(th * 9.5)); col = mix(col * 0.5, vec3(0.03), clamp(net, 0.0, 1.0) * 0.6); }
    if (r < 9.0) col = vec3(0.012);
  }
  // the sunline itself: how close does the ray pass to the axis, and is that stretch of it lit?
  if (a > 1e-9) {
    float ts = -b / a;                                 // closest approach in the plane across the axis
    if (ts > 0.0 && ts < t) {
      float d = length(oc + rd.xy * ts);
      float z = ro.z + rd.z * ts + uShellA.y;
      float w = 1.1 + ts * 0.0011;                       // never thinner than about a pixel
      float core = smoothstep(w, w * 0.35, d) * step(SH_Z0, z) * step(z, SH_Z1);
      float thv = atan(oc.x, -oc.y) + uShellA.x;        // the side of the line that faces the eye
      vec3 sc = sunAt(z, fract(thv / 6.2831853));
      col = mix(col, sc * sunK * 26.0, core);
      col += sc * sunK * 0.5 * exp(-d / 26.0) * step(SH_Z0, z) * step(z, SH_Z1);
      float spar = smoothstep(w * 0.6, w * 0.2, d) * (1.0 - step(SH_Z0, z) * step(z, SH_Z1)) + smoothstep(w * 0.6, w * 0.2, d) * (1.0 - clamp(sunK * 4.0, 0.0, 1.0));
      col = mix(col, vec3(0.02, 0.022, 0.025), clamp(spar, 0.0, 1.0) * 0.85);
    }
  }
  return col;
}
`;

const FRAG = /* glsl */`
${GLSL_COMMON}
${GLSL_SHELL}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform highp sampler2D tDepth;
uniform mat4 uProjInv;
uniform mat3 uCamRot;
void main() {
  if (texture(tDepth, vUv).r < 1.0) discard;
  vec4 pv = uProjInv * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 rd = normalize(uCamRot * (pv.xyz / pv.w));
  float t;
  outColor = vec4(shellTrace(vec3(0.0), rd, t), 1.0);
}
`;

// The uniforms the shell needs, shared by the background pass and the water material.
// walls (optional, from src/places/hollow_walls.js): { uniforms } for painted end walls; the shell's defines are then shell.defines
export function createShell(pipeline, landData, w, h, walls) {
  const tLand = new THREE.DataTexture(landData, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  tLand.wrapS = THREE.RepeatWrapping; tLand.wrapT = THREE.ClampToEdgeWrapping; tLand.minFilter = THREE.LinearMipmapLinearFilter; tLand.magFilter = THREE.LinearFilter; tLand.generateMipmaps = true;
  tLand.anisotropy = 8; tLand.colorSpace = THREE.NoColorSpace; tLand.needsUpdate = true;
  const U = {
    tLand: { value: tLand }, tSunlineS: { value: pipeline.sunTex },
    uShellA: { value: new THREE.Vector4(0, 0, 0, 0) }, uShellGlow: { value: new THREE.Color(0.05, 0.06, 0.04) }, uShellRho: worldUniforms.uAnchorRho,
  };
  const defines = walls ? { SHELL_WALLS: 1 } : {};
  if (walls) Object.assign(U, walls.uniforms);
  const mat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3, vertexShader: 'precision highp float;\n' + VERT_FULLSCREEN, fragmentShader: FRAG, defines,
    uniforms: Object.assign({ tDepth: { value: null }, uProjInv: { value: new THREE.Matrix4() }, uCamRot: { value: new THREE.Matrix3() } }, U),
    depthTest: false, depthWrite: false, blending: THREE.NoBlending,
  });
  const shell = {
    uniforms: U, material: mat, tLand, on: false, defines,
    // sun: intensity of the line (0 at night); night: 0..1; glow: [r,g,b] bounce light
    set(anchor, sun, night, glow) { U.uShellA.value.set(anchor.theta, anchor.z, sun, night); U.uShellGlow.value.setRGB(glow[0], glow[1], glow[2]); },
    pass(pl, camera) {
      if (!shell.on) return;
      mat.uniforms.tDepth.value = pl.gbuf.depthTexture; mat.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse); mat.uniforms.uCamRot.value.setFromMatrix4(camera.matrixWorld);
      if (U.uWallPix) U.uWallPix.value = 2 * Math.tan((camera.fov || 60) * Math.PI / 360) / Math.max(1, (pl.lit && pl.lit.height) || 720);
      pl._pass(mat, pl.lit);
    },
  };
  return shell;
}
