// The two end walls of a drum built from a profile, as the far bank's shader draws them (src/render/shell.js): thirty
// terraces of stone with windows and planted lips, in the drum's own material and tint, and a picture painted over them.
// PROFILE.hollow.walls = { front: {...}, back: {...} } (or both: {...}); fields in src/drums/README.md, "The Hollow".
//
// Each wall's picture is a canvas, face-on, 3000 m across (the wall is a flat disc 1500 m in radius). A landmark's module
// may paint on it once the Hollow is built:
//
//   game.hollow.walls.paint('front', (ctx, w) => { w.frame(-400); ctx.fillStyle = '#c33'; ctx.fillRect(-100, -300, 200, 250); });
//
// w.frame(x) sets the canvas so that (0, 0) is the foot of the wall under floor x = x (metres round the floor), +x is to
// the right as you face the wall from the floor, +y is down (so up the wall is -y), and units are metres. Text and pictures
// drawn there stand upright for someone on the floor at that x. What is painted is opaque where its alpha is.
import * as THREE from 'three';
import { LAND } from '../world/land.js';

const N = 1024, S = N / 3000;                // canvas pixels, and pixels per metre (about 2.9 m a pixel)

function sideOf(which, spec) {
  const cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.flipY = false; tex.colorSpace = THREE.NoColorSpace; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = true; tex.anisotropy = 8;
  return { which, back: which === 'back', spec, canvas: cv, ctx, tex };
}
// (0, 0) at the foot of the wall under floor x0; +x right as seen from the floor, +y down, metres
function frame(side, x0) {
  const th = x0 / LAND.R, c = Math.cos(th), s = Math.sin(th);
  const fx = N / 2 + S * 1500 * (side.back ? -s : s), fy = N / 2 + S * 1500 * c;
  if (side.back) side.ctx.setTransform(S * c, S * s, -S * s, S * c, fx, fy); else side.ctx.setTransform(S * c, -S * s, S * s, S * c, fx, fy);
}
// the canvas angle of the wall above floor x
const angOf = (side, x) => { const th = x / LAND.R; return side.back ? Math.PI / 2 + th : Math.PI / 2 - th; };
// a ring of colour from h0 to h1 metres up the wall (all round, or above floor x from x[0] to x[1])
function band(side, h0, h1, color, xs) {
  const ctx = side.ctx; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = color; ctx.beginPath();
  const r0 = S * (1500 - Math.min(h0, h1)), r1 = S * Math.max(0, 1500 - Math.max(h0, h1));
  if (xs) {
    let a0 = angOf(side, xs[0]), a1 = angOf(side, xs[1]); const ccw = side.back ? false : true;
    ctx.arc(N / 2, N / 2, r0, a0, a1, ccw); ctx.arc(N / 2, N / 2, r1, a1, a0, !ccw);
  } else { ctx.arc(N / 2, N / 2, r0, 0, Math.PI * 2); ctx.arc(N / 2, N / 2, r1, Math.PI * 2, 0, true); }
  ctx.closePath(); ctx.fill();
}
// a chart: rows by columns of colour swatches on a ground, standing on the wall above floor x
function chart(side, o) {
  const ctx = side.ctx, rows = o.rows || 1, cols = o.cols || (o.colors ? o.colors.length : 1), cs = o.colors || ['#888'];
  const w = o.w || 1400, h = o.h || 600, y = o.y !== undefined ? o.y : 30, gap = o.gap !== undefined ? o.gap : 8, bd = o.border !== undefined ? o.border : 16;
  frame(side, o.x || 0);
  if (o.frame) { ctx.fillStyle = o.frame; ctx.fillRect(-w / 2 - bd, -(y + h + bd), w + 2 * bd, h + 2 * bd); }
  const cw = (w - gap * (cols - 1)) / cols, rh = (h - gap * (rows - 1)) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { ctx.fillStyle = cs[(r * cols + c) % cs.length]; ctx.fillRect(-w / 2 + c * (cw + gap), -(y + h) + r * (rh + gap), cw, rh); }
}
function helpers(side) {
  return { frame: (x0) => frame(side, x0), band: (h0, h1, color, xs) => band(side, h0, h1, color, xs), chart: (o) => chart(side, o), size: N, perMetre: S, canvas: side.canvas };
}

// Build both walls' pictures from the profile (land.js has filled in the defaults): returns { front, back, uniforms, paint }
// a colour ('#rrggbb' or [r, g, b] bytes) as sRGB bytes
const bytesOf = (c) => { if (Array.isArray(c)) return c; const s = String(c || '#ffffff').replace('#', ''), n = parseInt(s.length === 3 ? s.split('').map((h) => h + h).join('') : s, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const linOf = (c) => bytesOf(c).map((v) => Math.pow(v / 255, 2.2));
const MAX_BANDS = 16, MAX_CHARTS = 4;

export function createWalls(spec) {
  const sides = { front: sideOf('front', spec.front), back: sideOf('back', spec.back) };
  // bands and charts go to the shader as numbers (sharp close to, filtered far off); paint() draws on the canvas
  const bandV = [], bandC = [], chartV = [], cells = [];
  for (const k of ['front', 'back']) {
    const side = sides[k], w = side.spec, ws = k === 'back' ? 1 : -1;
    for (const b of w.bands) {
      if (bandV.length >= MAX_BANDS) { console.warn('[hollow] walls: at most ' + MAX_BANDS + ' bands in all'); break; }
      const h0 = b.from || 0, h1 = b.to !== undefined ? b.to : 1500, x = b.x || null, c = linOf(b.color || '#ffffff');
      bandV.push(new THREE.Vector4(Math.min(h0, h1), Math.max(h0, h1), x ? x[0] : 0, x ? x[1] : 0)); bandC.push(new THREE.Vector4(c[0], c[1], c[2], ws));
    }
    for (const o of Array.isArray(w.chart) ? w.chart : w.chart ? [w.chart] : []) {
      if (chartV.length >= MAX_CHARTS * 4) { console.warn('[hollow] walls: at most ' + MAX_CHARTS + ' charts in all'); break; }
      const rows = o.rows || 1, cs = o.colors || ['#888888'], cols = o.cols || cs.length, fr = o.frame ? linOf(o.frame) : [0, 0, 0];
      chartV.push(new THREE.Vector4((o.x || 0) / LAND.R, o.w || 1400, o.h || 600, o.y !== undefined ? o.y : 30),
        new THREE.Vector4(rows, cols, o.gap !== undefined ? o.gap : 8, o.border !== undefined ? o.border : 16),
        new THREE.Vector4(fr[0], fr[1], fr[2], o.frame ? 1 : 0), new THREE.Vector4(ws, cells.length, 0, 0));
      for (let i = 0; i < rows * cols; i++) cells.push(bytesOf(cs[i % cs.length]));
    }
    if (typeof w.paint === 'function') { try { w.paint(side.ctx, helpers(side)); } catch (e) { console.error('[hollow] wall paint (' + k + '): ' + (e && e.stack ? e.stack : e)); } }
    side.ctx.setTransform(1, 0, 0, 1, 0, 0);
    side.tex.needsUpdate = true;
  }
  const nb = bandV.length, nc = chartV.length / 4;
  while (bandV.length < MAX_BANDS) { bandV.push(new THREE.Vector4()); bandC.push(new THREE.Vector4(0, 0, 0, 9)); }
  while (chartV.length < MAX_CHARTS * 4) chartV.push(new THREE.Vector4(0, 0, 0, 9));
  const cdat = new Uint8Array(Math.max(1, cells.length) * 4); cells.forEach((c, i) => { cdat[i * 4] = c[0]; cdat[i * 4 + 1] = c[1]; cdat[i * 4 + 2] = c[2]; cdat[i * 4 + 3] = 255; });
  const ctex = new THREE.DataTexture(cdat, Math.max(1, cells.length), 1, THREE.RGBAFormat, THREE.UnsignedByteType);
  ctex.minFilter = ctex.magFilter = THREE.NearestFilter; ctex.generateMipmaps = false; ctex.colorSpace = THREE.NoColorSpace; ctex.needsUpdate = true;
  const v3 = (c) => new THREE.Vector3(c[0], c[1], c[2]), v4 = (w) => new THREE.Vector4(w.green, w.windows, w.lit, 0);
  const uniforms = {
    tWallF: { value: sides.front.tex }, tWallB: { value: sides.back.tex },
    uWallCF: { value: v3(spec.front.color) }, uWallCB: { value: v3(spec.back.color) },
    uWallF: { value: v4(spec.front) }, uWallB: { value: v4(spec.back) },
    uWBand: { value: bandV }, uWBandC: { value: bandC }, uWBandN: { value: nb },
    uWChart: { value: chartV }, uWChartN: { value: nc }, tWChartC: { value: ctex },
    uWallPix: { value: 0.0012 },
  };
  return {
    front: sides.front, back: sides.back, uniforms,
    // paint on a wall ('front' or 'back'): fn(ctx, w) with w.frame(x), w.band(h0, h1, color, [x0, x1]), w.chart({...})
    paint(which, fn) {
      const side = sides[which]; if (!side) return;
      try { fn(side.ctx, helpers(side)); } catch (e) { console.error('[hollow] wall paint (' + which + '): ' + (e && e.stack ? e.stack : e)); }
      side.ctx.setTransform(1, 0, 0, 1, 0, 0); side.tex.needsUpdate = true;
    },
  };
}
