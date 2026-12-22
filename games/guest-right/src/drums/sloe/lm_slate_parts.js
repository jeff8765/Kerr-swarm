// Parts for the Long Slate (lm_slate.js): measures, the pictures chalked on the face (the hands that fill it, the Counts,
// the writers' band where the player's own line goes), instanced meshes that move, and a lift between frames.
//
// Frame 'sloe-slate' (rho 300, theta 4.6, z0 0, hollowView): z = 0 is the front wall, the terrace runs out to z = 24
// toward the Hollow, x is spinward along the wall, y up the face. The face is x[-120, 120], y[0, 47.5].
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { Rng } from '../../core/util.js';
import { PI, picture } from './lm_pumps_parts.js';
import { S_ANSWERS, S_DILYS, S_FILL, S_KEPT, S_LINES, S_YRSA } from './lm_slate_words.js';

export const REGION = 'sloe-slate';
export const FACE = { x0: -120, x1: 120, h: 47.5, z: 0.32 };
export const TER = { z1: 24 };
export const PORTAL = { x0: -25, x1: -15 };                  // the lift and cab lobby, against the face
export const COUNTS = { x0: -14, x1: 14, y0: 7, y1: 38 };     // a panel 28 m wide inside a frame 30 m wide
export const BAND = { x0: 16, x1: 64, y0: 0.6, y1: 9.6 };     // the writers' band over the bound lanes
export const ROPES = []; for (let x = -117; x <= 117; x += 6) ROPES.push(x);            // a rope every 6 m, whole face
export const LANES = ROPES.filter((x) => x > BAND.x0 + 2 && x < BAND.x1 - 2);            // the lanes you can bound on
export const LEARN_X = 27;
export const PANELS = []; for (let x = -114; x <= 114; x += 12) PANELS.push({ x, n: Math.round((x + 126) / 12) });   // panel 1 to 20
export const DRIFT = 5.3;                                     // the troughs stand this far anti of their panels
export const CHAIR = { x: 78, top: 20 };
export const C = {
  slate: '#2e3438', slateDk: '#252a2e', slateWet: '#1d2226', chalk: '#eceae0', red: '#b0463a', birch: '#dcdccf', lichen: '#8a9a84',
  yew: '#2f3d36', bloom: '#4a4f6b', black: '#1f2230', grit: '#c9c4b4', moss: '#55624c', brass: '#b8913a', bark: '#5f5044', stone: '#b9b6a8',
};
export const ENV = { exposure: 1.0, autoKey: 0.19, autoMin: 0.02, autoMax: 5, bloom: 0.045, warmth: 0.04, contrast: 1.1, saturation: 1.0 };
export const SKY = { sky: true, skyTop: 30, sun: true, sunPower: 34, far: 2400, reverb: 'open' };
const HAND = "'Caveat', 'Segoe Script', cursive", CAPS = "'Barlow Condensed', 'Arial Narrow', sans-serif";

// ---------------------------------------------------------------------------------------------------------------
// Pictures
// ---------------------------------------------------------------------------------------------------------------
function slateGround(ctx, w, h, seed, wet) {
  ctx.fillStyle = wet ? C.slateWet : C.slate; ctx.fillRect(0, 0, w, h);
  const r = new Rng(seed);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(236,234,224,' + (0.01 + 0.025 * r.next()).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(r.f(0, w), r.f(0, h), r.f(w * 0.05, w * 0.3), r.f(h * 0.02, h * 0.08), r.f(-0.1, 0.1), 0, 7); ctx.fill(); }
}
function chalkLine(ctx, text, x, y, size, tilt, alpha, colour) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.globalAlpha = alpha; ctx.fillStyle = colour || C.chalk;
  ctx.font = '600 ' + Math.max(4, Math.round(size)) + 'px ' + HAND; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 0);
  ctx.restore(); ctx.globalAlpha = 1;
}
// a tile of the face's crowd of hands, 12 m by 9.5 m: lines of every size, a few in red chalk
export function paintFill(seed) {
  return (ctx, w, h) => {
    slateGround(ctx, w, h, seed);
    const r = new Rng(seed * 7 + 3), ppm = w / 12;
    let y = r.f(0.3, 0.7) * ppm;
    while (y < h - 0.2 * ppm) {
      const size = r.f(0.18, 0.55) * ppm; let x = r.f(-0.5, 0.5) * ppm;
      while (x < w) {
        const t = S_FILL[r.i(0, S_FILL.length - 1)]; ctx.font = '600 ' + Math.round(size) + 'px ' + HAND;
        const tw = ctx.measureText(t).width;
        chalkLine(ctx, t, x + tw / 2, y, size, r.f(-0.05, 0.01), r.f(0.55, 0.95), r.chance(0.08) ? '#d87a68' : null);
        x += tw + r.f(0.4, 2.5) * ppm;
      }
      y += size * r.f(1.1, 1.6);
    }
  };
}
// the Counts: the figures 3 m tall, the hundred small answers under them, Dilys and Yrsa's lines at the two ends
export function paintCounts(lines, ends) {
  return (ctx, w, h) => {
    const ppm = w / (COUNTS.x1 - COUNTS.x0);
    slateGround(ctx, w, h, 991);
    ctx.fillStyle = C.chalk; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '600 ' + Math.round(2.4 * ppm) + 'px ' + CAPS; ctx.fillText(lines[0], w / 2, 2.0 * ppm);
    ctx.fillRect(w * 0.2, 3.6 * ppm, w * 0.6, 0.12 * ppm);
    const fig = (t, yy, col) => { ctx.fillStyle = col || C.chalk; ctx.font = '600 ' + Math.round(3.0 * ppm) + 'px ' + CAPS; ctx.fillText(t, w / 2, yy * ppm); };
    fig(lines[1], 6.0); fig(lines[2], 9.8, '#f0c9bd'); fig(lines[3], 13.6, '#f6d27a');
    ctx.fillStyle = C.chalk; ctx.font = '600 ' + Math.round((lines[4].length > 24 ? 1.5 : 2.0) * ppm) + 'px ' + CAPS; ctx.fillText(lines[4], w / 2, 16.8 * ppm);
    // a hundred small answers
    const r = new Rng(77); let k = 0;
    for (let row = 0; row < 14; row++) for (let col = 0; col < 7; col++) {
      if (k++ >= 100) break;
      const t = S_ANSWERS[(row * 7 + col * 3) % S_ANSWERS.length];
      chalkLine(ctx, t, (col + 0.5) / 7 * w + r.f(-0.3, 0.3) * ppm, (18.8 + row * 0.82) * ppm + r.f(-0.15, 0.15) * ppm, r.f(0.26, 0.4) * ppm, r.f(-0.06, 0.03), r.f(0.6, 0.95), t.indexOf('AGAINST') === 0 ? '#e8c0b4' : null);
    }
    if (ends) {
      ctx.save(); ctx.translate(1.2 * ppm, 10 * ppm); ctx.rotate(-PI / 2); chalkLine(ctx, S_DILYS, 0, 0, 0.62 * ppm, 0, 0.95); ctx.restore();
      ctx.save(); ctx.translate(w - 1.2 * ppm, 10 * ppm); ctx.rotate(PI / 2); chalkLine(ctx, S_YRSA, 0, 0, 0.62 * ppm, 0, 0.95); ctx.restore();
    }
  };
}
// the writers' band over the lanes: the design's lines legible at eye height, more above; the player's own line, if any
export function paintBand(own, washed) {
  return (ctx, w, h) => {
    const ppm = w / (BAND.x1 - BAND.x0), X = (x) => (x - BAND.x0) * ppm, Y = (y) => (BAND.y1 - y) * ppm;
    slateGround(ctx, w, h, 4242, washed === 'wet');
    if (washed) chalkLine(ctx, S_KEPT, X(40), Y(3.2), 0.5 * ppm, -0.02, 0.9);
    else {
      const r = new Rng(31);
      const spots = [[22, 2.2], [36, 3.0], [50, 2.0], [30, 4.4], [44, 5.2], [58, 3.9], [24, 6.6], [52, 7.0], [38, 7.9], [27, 1.3], [46, 1.2], [60, 6.0]];
      S_LINES.forEach((t, i) => { const p = spots[i % spots.length]; chalkLine(ctx, t, X(p[0]), Y(p[1]), r.f(0.32, 0.5) * ppm, r.f(-0.04, 0.01), r.f(0.75, 0.95), i === 2 ? '#f6d27a' : null); });
      chalkLine(ctx, S_KEPT, X(40), Y(8.8), 0.42 * ppm, -0.02, 0.85);
      for (let i = 0; i < 40; i++) { const t = S_FILL[r.i(0, S_FILL.length - 1)]; chalkLine(ctx, t, r.f(0, w), r.f(0.05, 0.98) * h, r.f(0.16, 0.3) * ppm, r.f(-0.05, 0.02), r.f(0.4, 0.7)); }
    }
    if (own) chalkLine(ctx, own.text, X(own.x + 0.3), Y(own.y), 0.36 * ppm, -0.035, 1, '#fff6dc');
  };
}
export function bandPicture(s, game, own, washed) {
  const w = BAND.x1 - BAND.x0, h = BAND.y1 - BAND.y0;
  return picture(s, game, w, h, 36, paintBand(own, washed), null, (BAND.x0 + BAND.x1) / 2, (BAND.y0 + BAND.y1) / 2, FACE.z + 0.01, 'Z', { strips: 12 });
}
export function countsPicture(s, game, lines, ends) {
  const w = COUNTS.x1 - COUNTS.x0, h = COUNTS.y1 - COUNTS.y0;
  return picture(s, game, w, h, 26, paintCounts(lines, ends), null, 0, (COUNTS.y0 + COUNTS.y1) / 2, FACE.z + 0.01, 'Z', { strips: 8 });
}

// ---------------------------------------------------------------------------------------------------------------
// Meshes of our own that move: n instances of one shape, each placed by a matrix; hide() and show()
// ---------------------------------------------------------------------------------------------------------------
export function movers(s, draw, n, o = {}) {
  const W = s.world, G = new Geo(new MeshBuf(512, 1024)); draw(G);
  const geo = G.buf.toGeometry();
  geo.setAttribute('aInst', new THREE.InstancedBufferAttribute(new Float32Array(n * 4).fill(1), 4));
  const im = new THREE.InstancedMesh(geo, W.mats.inst, n);
  W.addRenderable(im, { frame: s.frame, origin: [0, 0, 0], center: o.center || [0, 20, 0], radius: o.radius || 150, far: o.far || 400, caster: false, scope: s });
  s.meshes.push(im);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3();
  const api = {
    mesh: im,
    place(i, x, y, z, sx = 1, sy = 1, sz = 1, yaw = 0) { Q.setFromAxisAngle(V.set(0, 1, 0), yaw); M.compose(S.set(x, y, z), Q, V.set(sx, sy, sz)); M.setPosition(x, y, z); im.setMatrixAt(i, M); im.instanceMatrix.needsUpdate = true; },
    hide(i) { M.makeScale(0.0001, 0.0001, 0.0001); M.setPosition(0, -50, 0); im.setMatrixAt(i, M); im.instanceMatrix.needsUpdate = true; },
    visible(v) { im.userData.hidden = !v; },
  };
  for (let i = 0; i < n; i++) api.hide(i);
  return api;
}

// ---------------------------------------------------------------------------------------------------------------
// A lift that takes the player to another frame (the Spindle lift down the wall to the Hollow's floor and back).
// The doors stand in a wall along x at z = zw, facing +z. o: { x, y, z, frame (target id), to: { x, y, z, yaw }, label, sub, prompt, ride }
// ---------------------------------------------------------------------------------------------------------------
export function frameLift(game, s, o, draw) {
  const x = o.x, y = o.y || 0, zw = o.z, w = 1.6;
  if (draw) draw(x, y, zw, w);
  s.interact({ x, y: y + 1.2, z: zw + 0.8, radius: 1.5, prompt: o.prompt, onUse: async (gm) => {
    const fr = gm.world.frames.get(o.frame);
    if (!fr) { if (gm.ui) gm.ui.toast('The lift is at another tier. Try again in a minute.', { kind: 'info' }); return; }
    if (gm.busy) return;
    gm.busy++;
    try {
      if (gm.sfxAt) gm.sfxAt('chime', s.frame, x, y + 2.4, zw + 0.3);
      if (gm.player.seat) gm.player.stand();
      if (gm.ui && gm.ui.fade) await gm.ui.fade(true, 0.6);
      gm.player.place(fr, o.to.x, o.to.y, o.to.z, o.to.yaw, 0);
      if (gm.ui && gm.ui.fade) await gm.ui.fade(false, 0.8);
      if (o.ride && gm.ui) gm.ui.toast(o.ride, { kind: 'info' });
    } finally { gm.busy--; }
  } });
}
