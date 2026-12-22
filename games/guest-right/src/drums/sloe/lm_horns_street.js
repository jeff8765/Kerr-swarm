// The Din's street (lm_horns.js builds it): the floor, the end walls, four decks of galleries down both sides with their
// flats and stairs, the painted ceiling under painted felt baffles, strings of bulbs, the banners and the stalls along
// the galleries' foot. Plan and props in lm_horns_parts.js.
import { floor, ceiling, wall, lamp, stairs, warm } from '../../world/kit.js';
import { railing, column } from '../../world/kit2.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { Rng } from '../../core/util.js';
import { ST, DECK, C, BAYS, baffleGeo } from './lm_horns_parts.js';
import { SIGNS, STALLS, STALL_TALK } from './lm_horns_words.js';
import { PI, tick, say, toast, choose, sfx, find, custom, flag, hours, dayNo, within, atlasCeil, ownMesh, chalkNote } from './lm_horns_kit.js';

const Q_OW = 0.8;
const CLIP = [ST.x0 - 0.5, -0.5, ST.z0 - 0.3, ST.x1 + 0.5, ST.h + 0.2, ST.z1 + 0.3];
// the gallery slabs, with the stair holes at alternate ends (45 and 47 open at the anti end, 46 at the spinward end)
const SLAB = { 1: [7.8, ST.x1], 2: [ST.x0, 132.4], 3: [7.8, ST.x1] };

export async function buildStreet(ctx) {
  const { game, s } = ctx, g = s.g;
  // ---- floor: pale stone down the middle, tile under the galleries, a vermilion runner from the doors to the box
  floor(s, ST.x0, -ST.gal, ST.x1, ST.gal, 0, 'stone', C.floor);
  for (const sd of [-1, 1]) floor(s, ST.x0, Math.min(sd * ST.gal, sd * ST.z1), ST.x1, Math.max(sd * ST.gal, sd * ST.z1), 0, 'tile', C.tile);
  s.deco(() => { g.mat('felt', C.vermilion); g.box(0.2, 0, -0.9, 40, 0.008, 0.9, { faces: 'Y' }); g.mat('cast', C.brass); g.box(0.2, 0, -0.96, 40, 0.01, -0.9, { faces: 'Y' }); g.box(0.2, 0, 0.9, 40, 0.01, 0.96, { faces: 'Y' }); });
  // ---- the long walls behind the galleries, and the two ends
  for (const sd of [-1, 1]) wall(s, ST.x0, sd * ST.z1, ST.x1, sd * ST.z1, 0, ST.h, { tint: C.wash, t: 0.25, dado: { h: 1.1, mat: 'tile', tint: C.verDk } });
  wall(s, ST.x1, ST.z0, ST.x1, ST.z1, 0, ST.h, { tint: C.washDk, t: 0.3, skirt: false });
  wall(s, ST.x0, ST.z0, ST.x0, ST.z1, 0, ST.h, { tint: C.wash, t: 0.25, openings: [{ at: 12 - Q_OW, w: 2 * Q_OW, h: 2.4 }], dado: { h: 1.1, mat: 'tile', tint: C.verDk } });
  await tick();
  // ---- galleries on decks 45, 46 and 47
  for (let k = 1; k <= 3; k++) {
    const y = DECK[k], [xa, xb] = SLAB[k];
    for (const sd of [-1, 1]) {
      const zi = sd * ST.gal, zo = sd * ST.z1;
      floor(s, xa, Math.min(zi, zo), xb, Math.max(zi, zo), y, 'planks', '#8a5a3a', { level: k });
      s.structure(() => {
        // the slab's painted face toward the street and its underside
        g.mat('paint', C.vermilion, { rough: -0.1 }); g.box(xa, y - 0.5, Math.min(zi, zi - sd * 0.14), xb, y + 0.02, Math.max(zi, zi - sd * 0.14), { faces: (sd > 0 ? 'z' : 'Z') + 'yY' });
        g.mat('cast', C.brass, { rough: -0.2 }); g.box(xa, y - 0.3, Math.min(zi - sd * 0.15, zi - sd * 0.14), xb, y - 0.24, Math.max(zi - sd * 0.15, zi - sd * 0.14), { faces: sd > 0 ? 'z' : 'Z' });
        g.mat('paint', C.washDk); g.box(xa, y - 0.51, Math.min(zi, zo), xb, y - 0.5, Math.max(zi, zo), { faces: 'y' });
      }, k);
      railing(s, [[xa, zi], [xb, zi]], y, { h: 1.05, tint: C.brassDk, rail: C.brass, railMat: 'cast', level: k });
      // the flats behind: painted doors with a lit fanlight, a slate name plate, a chair or a horn case outside
      s.deco(() => {
        const r = new Rng(4400 + k * 10 + sd);
        for (let x = xa + 1.6; x < xb - 1.2; x += 3.5) {
          const col = r.pick([C.vermilion, C.butter, C.bloom, C.moss, '#2c6a6a', C.verDk]), fz = zo - sd * 0.13;
          g.mat('paint', col, { rough: -0.05 }); g.box(x - 0.48, y, Math.min(fz, fz - sd * 0.06), x + 0.48, y + 2.1, Math.max(fz, fz - sd * 0.06), { bevel: 0.01 });
          g.mat('diffuser', '#ffcf8a', { emissive: 1.4, lamp: true }); g.box(x - 0.42, y + 2.18, Math.min(fz, fz - sd * 0.03), x + 0.42, y + 2.5, Math.max(fz, fz - sd * 0.03));
          g.mat('slate', C.slate); g.box(x + 0.6, y + 1.4, Math.min(fz, fz - sd * 0.02), x + 0.9, y + 1.6, Math.max(fz, fz - sd * 0.02));
          if (r.chance(0.3)) { g.mat('wood', '#5a3a26'); g.box(x + 1.2, y, zo - sd * 0.75, x + 1.6, y + 0.46, zo - sd * 0.35, { bevel: 0.02 }); }
          else if (r.chance(0.2)) { g.mat('leather', '#3a2418'); g.box(x + 1.0, y, zo - sd * 0.5, x + 2.0, y + 0.3, zo - sd * 0.2, { bevel: 0.04 }); }
        }
      }, k);
    }
    await tick();
  }
  // the stairs between the decks, inside the galleries' depth
  for (const sd of [-1, 1]) {
    const zc = sd * 10.6;
    stairs(s, 1.2, 0, zc, 'X', 4, 6.4, 1.4, { mat: 'wood', tint: '#6a4630', nosing: C.brassDk });
    stairs(s, 139.0, 4, zc, 'x', 4, 6.4, 1.4, { mat: 'wood', tint: '#6a4630', nosing: C.brassDk });
    stairs(s, 1.2, 8, zc, 'X', 4, 6.4, 1.4, { mat: 'wood', tint: '#6a4630', nosing: C.brassDk });
    railing(s, [[1.2, sd * 9.85], [7.6, sd * 9.85]], 0, { h: 1.0, tint: C.brassDk, rail: C.brass, railMat: 'cast' });
  }
  // columns under each gallery edge, deck by deck
  for (let x = 8; x <= 134; x += 7) for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) {
    if (k > 0 && (x < SLAB[k][0] || x > SLAB[k][1])) continue;
    column(s, x, DECK[k], sd * (ST.gal - 0.1), k === 3 ? ST.h - DECK[k] : 3.5, { r: 0.13, mat: 'paint', tint: k === 0 ? C.verDk : C.wash, level: k });
  }
  await tick();
  ceilingAndBaffles(ctx);
  await tick();
  bulbs(ctx);
  lights(ctx);
  await tick();
  banners(ctx);
  await tick();
  await stalls(ctx);
}

// ---------------------------------------------------------------------------------------------------------------
// the painted ceiling: one picture of the Din's painters, repeated down the street in 10 m panels, brass ribs
// between; the felt baffles under it, painted and cut with holes
// ---------------------------------------------------------------------------------------------------------------
function paintCeiling(c, w, h) {
  c.fillStyle = '#8f2a1e'; c.fillRect(0, 0, w, h);
  const grd = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, h * 0.6); grd.addColorStop(0, '#d9573a'); grd.addColorStop(1, '#7a2219'); c.fillStyle = grd; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#d9b766'; c.lineWidth = 10; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 3; c.strokeRect(34, 34, w - 68, h - 68);
  // the bell of a horn seen from the front, in rings, and a wreath of sloe leaves round it
  const cx = w / 2, cy = h / 2;
  for (let i = 7; i >= 1; i--) { c.fillStyle = i % 2 ? '#d9b766' : '#b8913a'; c.beginPath(); c.arc(cx, cy, w * 0.05 * i, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = '#2a1410'; c.beginPath(); c.arc(cx, cy, w * 0.07, 0, Math.PI * 2); c.fill();
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, R = w * 0.43; c.save(); c.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.rotate(a + 0.6); c.fillStyle = i % 2 ? '#55624c' : '#2f3d36'; c.beginPath(); c.ellipse(0, 0, 26, 10, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = '#4a4f6b'; c.beginPath(); c.arc(14, 12, 8, 0, Math.PI * 2); c.fill(); c.restore(); }
  // horns radiating to the corners, and stars
  c.strokeStyle = '#e8c87a'; c.lineCap = 'round';
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    c.lineWidth = 9; c.beginPath(); c.moveTo(cx + dx * w * 0.26, cy + dy * h * 0.2); c.lineTo(cx + dx * w * 0.42, cy + dy * h * 0.42); c.stroke();
    c.fillStyle = '#e8c87a'; c.beginPath(); c.arc(cx + dx * w * 0.42, cy + dy * h * 0.42, 22, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = '#f3e3b0'; for (let i = 0; i < 60; i++) { const x = 50 + ((i * 137) % (w - 100)), y = 50 + ((i * 251) % (h - 100)); if (Math.hypot(x - cx, y - cy) < w * 0.47) continue; c.beginPath(); c.arc(x, y, 3 + (i % 3), 0, Math.PI * 2); c.fill(); }
  c.font = "600 54px 'Barlow Condensed', 'Arial Narrow', sans-serif"; c.textAlign = 'center'; c.fillStyle = '#f3e3b0';
  c.fillText('NEVER SIGNED', cx, 96); c.fillText('BELLOWSIDE', cx, h - 70);
}
function ceilingAndBaffles(ctx) {
  const { game, s } = ctx, g = s.g;
  ceiling(s, ST.x0, ST.z0, ST.x1, ST.z1, ST.h, 'paint', '#6a2016');
  const R = game.atlas ? game.atlas.add(512, 1024, paintCeiling, 'sloe-horns.ceiling') : null;
  for (let x = 0; x < ST.x1; x += 10) {
    s.structure(() => { if (R) atlasCeil(s, R, x + 0.4, -11.6, x + 9.6, 11.6, ST.h - 0.06, { emissive: 0.22 }); g.mat('cast', C.brass, { rough: -0.1 }); g.box(x - 0.15, ST.h - 0.35, ST.z0, x + 0.15, ST.h - 0.05, ST.z1, { faces: 'yxX' }); });
  }
  const cols = [C.felt, '#5a4a6b', C.moss, C.felt];
  for (let i = 0; i < 14; i++) {
    const x = 5 + i * 10;
    const m = ownMesh(s, (G) => baffleGeo(G, { w: 16.6, h: 1.4, col: cols[i % 4] }), [x, ST.h - 1.2, 0], { center: [0, -0.4, 0], radius: 8.6, far: 160 });
    if (m) ctx.baffles.push(m);
    if (i === 1 || i === 6 || i === 11) sign(s, { kind: 'label', text: SIGNS.baffle, sub: SIGNS.baffleSub, palette: ['#2e2a3a', '#f3e3b0', C.vermilion] }, x - 0.09, ST.h - 1.95, 0, { face: 'x', w: 3.6, h: 0.42 });
  }
}

// strings of bulbs from gallery 47's rail across the street, sagging, every 7 m
function bulbs(ctx) {
  const { s } = ctx, g = s.g;
  for (let x = 4.5; x < 136; x += 7) {
    s.deco(() => {
      const pts = [], n = 18;
      for (let i = 0; i <= n; i++) { const t = i / n, z = -ST.gal + t * ST.gal * 2, y = 13.0 - Math.sin(t * PI) * 1.6, xx = x + (t - 0.5) * 3.5; pts.push([xx, y, z]); }
      g.mat('cast', '#2a2a2a'); g.tube(pts, 0.008, { segs: 3, caps: false });
      g.mat('diffuser', '#ffd08a', { emissive: 6, lamp: true });
      for (let i = 1; i < n; i++) { const p = pts[i]; g.ball(p[0], p[1] - 0.07, p[2], 0.05, 0.065, 0.05, { segs: 6, rings: 4 }); }
    });
  }
}
function lights(ctx) {
  const { s } = ctx;
  // pools down the middle under the bulbs, warm 2,700 K, with dark between
  for (let x = 7; x < 136; x += 14) s.light({ at: [x, 11.6, 0], color: warm(2700), power: 9, range: 16, clip: CLIP, lamp: true });
  // under gallery 45 over the stalls
  for (let x = 11.5; x < 113; x += 14) for (const sd of [-1, 1]) s.light({ at: [x, 3.3, sd * 10.4], color: warm(2650), power: 2.6, range: 7, clip: [x - 9, -0.2, sd > 0 ? 8 : -12.2, x + 9, 3.9, sd > 0 ? 12.2 : -8], lamp: true });
  // the galleries above, one lamp every 28 m
  for (let k = 1; k <= 3; k++) for (let x = 14; x < 136; x += 28) for (const sd of [-1, 1]) lamp(s, 'sconce', x + (k % 2) * 7, DECK[k] + 2.4, sd * (ST.z1 - 0.15), { face: sd > 0 ? 'z' : 'Z', K: 2700, power: 0.8, clip: [x - 14, DECK[k] - 0.1, sd > 0 ? 8 : -12.2, x + 22, DECK[k] + 3.9, sd > 0 ? 12.2 : -8], level: k });
  s.ambient({ box: CLIP, sky: '#ffd6a0', ground: '#8a3a26', power: 0.22, lamp: true, soft: 0.4, spec: 0.3 });
}

// ---------------------------------------------------------------------------------------------------------------
// banners, cloths and the boards the street answers itself on
// ---------------------------------------------------------------------------------------------------------------
function banners(ctx) {
  const { s, f } = ctx, g = s.g;
  sign(s, { kind: 'banner', text: SIGNS.banner, palette: [C.vermilion, '#f3e3b0', C.brass] }, 15.5, 6.75, 0, { face: 'x', w: 14, h: 1.9, double: true });
  s.deco(() => { g.mat('cast', C.brass); g.tube([[15.5, 7.75, -8.4], [15.5, 7.75, 8.4]], 0.03, { segs: 6 }); });
  sign(s, { kind: 'banner', text: SIGNS.cloth, palette: [C.bloom, '#f3e3b0', C.vermilion] }, 34, 4.45, -ST.gal + 0.02, { face: 'Z', w: 8, h: 0.85 });
  sign(s, { kind: 'banner', text: SIGNS.earlies, palette: ['#e8e2d2', '#2e3438', '#8a9a84'] }, 84, 12.45, ST.gal - 0.02, { face: 'z', w: 7, h: 0.8 });
  sign(s, { kind: 'banner', text: SIGNS.earliesAnswer, palette: [C.vermilion, '#f3e3b0', C.brass] }, 84, 4.45, ST.gal - 0.02, { face: 'z', w: 6.4, h: 0.8 });
  sign(s, { kind: 'board', title: SIGNS.bandNight[0], lines: SIGNS.bandNight.slice(1), palette: [C.verDk, '#f3e3b0', C.brass] }, 0.14, 2.55, -4.2, { face: 'X', w: 1.7, h: 1.5 });
  s.interact({ x: 0.8, y: 1.8, z: -4.2, radius: 1.4, prompt: 'Read the band night board', onUse: (gm) => say(gm, 'Band night', ['BAND NIGHT: FRIDAYS, SINCE ANYONE REMEMBERS. Horns from 20:00. The Bellow at 22:00. Stalls till 01:00.', 'Under it in chalk: THURSDAY 19:00, THE BAND TUNES. SATURDAY MORNING, THE MARKET. EVERY OTHER NIGHT, WHOEVER TURNS UP.']) });
  s.interact({ x: 34, y: 2.0, z: -7.6, radius: 2.2, prompt: 'Read the cloth on the gallery', onUse: (gm) => say(gm, 'The cloth on the gallery', ['QUIET IS A CHOICE. SO IS THIS.', 'Sewn in vermilion on sloe bloom felt, which is to say on a piece of the hush, turned round.']) });
  s.interact({ x: 84, y: 2.0, z: 7.6, radius: 2.4, prompt: 'Look up at the galleries', onUse: (gm) => say(gm, 'Up on the galleries', ['On a bedsheet hung from the third gallery: SOME OF US ARE ON EARLIES.', 'On the rail of the first, in vermilion: SO ARE WE. COME DOWN.']) });
  // the complaints box, nailed shut, on the first column
  const cx = 8, cz = -ST.gal + 0.2;
  s.detail(() => {
    g.mat('wood', '#6a4630'); g.box(cx - 0.25, 1.2, cz, cx + 0.25, 1.65, cz + 0.32, { bevel: 0.01 });
    g.mat('cast', '#3a3a3a'); for (const dx of [-0.18, -0.06, 0.06, 0.18]) g.box(cx + dx - 0.012, 1.62, cz + 0.05, cx + dx + 0.012, 1.68, cz + 0.27);
    g.mat('wood', '#8a6a4a'); g.box(cx - 0.27, 1.5, cz + 0.32, cx + 0.27, 1.56, cz + 0.34); g.box(cx - 0.27, 1.3, cz + 0.32, cx + 0.27, 1.36, cz + 0.34);
  });
  sign(s, { kind: 'plate', text: SIGNS.complaints, palette: ['#2a1c14', '#f3e3b0'] }, cx, 1.9, cz + 0.34, { face: 'Z', w: 0.62, h: 0.16 });
  chalkNote(s, ctx.game, 'sloe-horns.quiethour', null, [SIGNS.quietHour], cx, 0.95, cz + 0.34, 0.78, 0.3, 'Z', { max: 60 });
  s.interact({ x: cx, y: 1.4, z: cz + 0.8, radius: 1.2, prompt: 'Read the complaints box', onUse: (gm) => { sfx(gm, 'knock', f, cx, 1.4, cz + 0.3); return say(gm, 'The complaints box', ['COMPLAINTS. The slot has been nailed over with four nails and two slats, a long time ago, by somebody who meant it.', 'Under it, chalked and chalked again: QUIET HOUR 3 TO 4 A.M. (TRY IT)']); } });
}

// ---------------------------------------------------------------------------------------------------------------
// the stalls along the galleries' foot: the named ones the design gives, ordinary ones between
// ---------------------------------------------------------------------------------------------------------------
const NAMED = { '-1:0': 'buns', '-1:1': 'tea', '-1:3': 'haircut', '-1:5': 'slates', '-1:8': 'gin', '1:1': 'horns', '1:4': 'buns', '1:7': 'tea' };
async function stalls(ctx) {
  const { s, f, game } = ctx, r = new Rng(4471);
  BAYS.forEach((bx, i) => {
    for (const sd of [-1, 1]) {
      const key = NAMED[sd + ':' + i] || null, st = key ? STALLS.find((q) => q.key === key) : null;
      const x = bx + 3.5, z = sd * 9.15, yaw = sd < 0 ? 0 : PI;
      const goods = key || r.pick(['cloth', 'cloth', 'buns', 'tea', 'slates', 'horns']);
      prop(s, 'sloe.din-stall', x, 0, z, yaw, { awning: st ? st.awning : r.pick([C.vermilion, C.brass, C.bloom, C.verDk, C.moss]), goods });
      // the keeper behind, and people at the counter
      s.spot('counter', x + r.f(-1.5, 1.5), 0, sd * 10.4, sd < 0 ? 0 : PI, { tags: ['stall', 'din', 'shout'] });
      for (let k = 0; k < 2; k++) s.spot('customer', x + r.f(-2.4, 2.4), 0, sd * 8.1, sd < 0 ? PI : 0, { tags: ['stall', 'din'] });
      if (!st) continue;
      const fz = sd * 8.62, face = sd < 0 ? 'Z' : 'z';
      sign(s, { kind: 'hanging', text: st.name, palette: [st.awning === '#dcdccf' ? '#2e3438' : '#2a1c14', '#f3e3b0', st.awning] }, x, 3.25, fz, { face, w: Math.min(5.2, 1.2 + st.name.length * 0.22), h: 0.5 });
      if (st.lines.length) sign(s, { kind: 'chalk', title: st.name.length < 12 ? st.name : '', lines: st.lines }, x + 2.6, 1.55, sd * 8.75, { face, w: 0.9, h: 1.0 });
      stallUse(ctx, key, x, z - sd * 0.6, sd);
    }
  });
  await tick();
  void game; void f;
}

function stallUse(ctx, key, x, z, sd) {
  const { s, f } = ctx, T = STALL_TALK[key], y = 1.25;
  let k = 0;
  const talk = (gm) => { const line = T.lines[k++ % T.lines.length]; return say(gm, T.who, [line]); };
  const coat = (gm) => (gm.flags && gm.flags['sloe.horns.coat'] ? ' Lining out, I see. Good.' : '');
  if (key === 'buns') {
    s.interact({ x, y, z, radius: 1.6, prompt: 'Buy at the bun stall', onUse: async (gm) => {
      const v = await choose(gm, T.who, '"BUNS. NOODLES. What will it be?"' + coat(gm), [
        { label: 'A bun', sub: '0.60', value: 'bun' }, { label: 'Sing for two buns', sub: '0.60, and a song', value: 'sing' },
        { label: 'Noodles', sub: '0.40', value: 'noodles' }, { label: 'The louder ones', sub: '0.50', value: 'loud' }, { label: 'Nothing', value: null }]);
      if (!v) return;
      const price = v === 'noodles' ? 0.4 : v === 'loud' ? 0.5 : 0.6, what = v === 'noodles' ? 'Noodles' : v === 'loud' ? 'Louder noodles' : 'A bun';
      if (gm.wallet && !gm.wallet.spend(price, what)) { toast(gm, 'Not enough in your wallet.'); return; }
      sfx(gm, 'plate', f, x, y, z);
      if (v === 'sing') { sfx(gm, 'cheer', f, x, y + 0.5, z, { vol: 0.5 }); flag(gm, 'sloe.horns.sang'); toast(gm, 'You sing. Badly, in the wrong key, and loud enough. Two buns, and the stall keeper joins in for the last line.', 'gain'); }
      else if (v === 'loud') toast(gm, 'The same noodles. The keeper shouts LOUDER ONES as he hands them over, and that is the half a hundredth.');
      else toast(gm, v === 'noodles' ? 'Noodles in a paper cone, eaten standing up, shouted at.' : 'A sticky bun. You could have had two if you had sung.');
    } });
  } else if (key === 'gin') {
    s.interact({ x, y, z, radius: 1.6, prompt: 'Buy a jug of sloe gin', onUse: async (gm) => {
      const v = await choose(gm, T.who, '"GIN BY THE JUG. Not by the glass. Never by the glass."' + coat(gm), [{ label: 'A jug, to share', sub: '1.80, four glasses', value: 'jug' }, { label: 'Ask for a glass', value: 'glass' }, { label: 'Not now', value: null }]);
      if (v === 'glass') return say(gm, T.who, ['"A glass. Upstairs they sell it by the glass. Down here a glass is what you pour from the jug. Jug."']);
      if (v !== 'jug') return;
      if (gm.wallet && !gm.wallet.spend(1.8, 'A jug of sloe gin')) { toast(gm, 'Not enough in your wallet.'); return; }
      sfx(gm, 'pour', f, x, y, z); toast(gm, 'A brown jug and four small glasses. Three strangers have joined you before the second glass. That is how a jug works.', 'spend');
    } });
  } else if (key === 'tea') {
    s.interact({ x, y, z, radius: 1.6, prompt: 'LOUD TEA', onUse: async (gm) => {
      if (gm.wallet && !gm.wallet.spend(0.15, 'Loud tea')) { toast(gm, 'Not enough in your wallet.'); return; }
      sfx(gm, 'pour', f, x, y, z); await talk(gm);
    } });
  } else if (key === 'wool') {
    // (the wool box itself is at the doors: lm_horns_doors.js)
    s.interact({ x, y, z, radius: 1.6, prompt: 'Read the stall', onUse: talk });
  } else s.interact({ x, y, z, radius: 1.6, prompt: key === 'haircut' ? 'Talk to the barber' : key === 'slates' ? 'Look at the slates, half price' : 'Ask about hiring a horn', onUse: talk });
  void sd;
}
