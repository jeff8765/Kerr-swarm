// The silent wood's two ends (content/drums/sloe.md section 7), on the gravel aprons under the end walls, 1.8 km from
// the lake glade each way, so each is a region of its own (lm_wood_front.js, lm_wood_back.js use these builders).
//   The Front Lodge: low and felt-roofed, where the wardens keep Aud's rakes and her slates. Place sloe-wood-lodge.
//   The back wall: the Sap House, where birch sap goes to syrup on the 65 degree loop, forty litres to one, a spoon
//   0.35 (place sloe-wood-saphouse); and the Picking Sheds, where the sloes and the mushrooms are sorted and weighed
//   (place sloe-wood-sheds).
import { wall, floor, lamp } from '../../world/kit.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { C, PI, gy, woodZone, slatePost } from './lm_wood_parts.js';
import { berth, chalkNote, toast, say, flag, find, sfx } from './lm_horns_kit.js';
import { AUD_SLATES } from './lm_wood_yews.js';

// A low shed of felt on a birch frame: floor at the highest ground under it, walls with openings, a felt roof ridged
// along x. ops: [{ side: 'z' | 'Z' | 'x' | 'X', at (metres from the wall's -x or -z end), w, h }]. Returns the floor y.
export function shed(s, x0, z0, x1, z1, h, ops, o = {}) {
  const g = s.g; let y = -9;
  for (let x = x0; x <= x1 + 0.01; x += 2) for (let z = z0; z <= z1 + 0.01; z += 2) y = Math.max(y, gy(x, z));
  const Y = y + 0.18, felt = o.felt || C.felt, wo = { mat: 'felt', tint: felt, t: 0.14, skirt: false };
  s.structure(() => { g.mat('wood', C.bark); g.box(x0 - 0.2, y - 0.6, z0 - 0.2, x1 + 0.2, Y, z1 + 0.2, { bevel: 0.02 }); });
  s.solid(x0 - 0.2, y - 0.6, z0 - 0.2, x1 + 0.2, Y, z1 + 0.2, { surf: 'wood' });
  floor(s, x0, z0, x1, z1, Y + 0.004, 'planks', C.planks);
  const op = (side) => ops.filter((q) => q.side === side);
  wall(s, x0, z0, x1, z0, Y, h, Object.assign({}, wo, { openings: op('z') }));
  wall(s, x0, z1, x1, z1, Y, h, Object.assign({}, wo, { openings: op('Z') }));
  wall(s, x0, z0, x0, z1, Y, h, Object.assign({}, wo, { openings: op('x') }));
  wall(s, x1, z0, x1, z1, Y, h, Object.assign({}, wo, { openings: op('X') }));
  const rise = o.rise || 1.3, half = (z1 - z0) / 2 + 0.6, ang = Math.atan2(rise, half), len = Math.hypot(half, rise), zc = (z0 + z1) / 2;
  s.structure(() => {
    g.mat('wood', C.birch);
    for (const [px, pz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) g.box(px - 0.09, Y, pz - 0.09, px + 0.09, Y + h + 0.05, pz + 0.09, { bevel: 0.015 });
    g.mat('felt', o.roof || C.feltDk, { rough: 0.2 });
    for (const sd of [-1, 1]) { g.push(); g.move((x0 + x1) / 2, Y + h + rise / 2, zc + sd * half / 2); g.rotX(sd * ang); g.box(-(x1 - x0) / 2 - 0.5, -0.07, -len / 2 - 0.05, (x1 - x0) / 2 + 0.5, 0.07, len / 2 + 0.05, { bevel: 0.03 }); g.pop(); }
    g.mat('felt', felt);
    for (const xx of [x0, x1]) g.extrude([[z1, Y + h], [z0, Y + h], [zc, Y + h + rise - 0.1]], xx - 0.07, xx + 0.07, 'x');
    g.mat('wood', C.yew); g.box(x0 - 0.6, Y + h + rise - 0.04, zc - 0.1, x1 + 0.6, Y + h + rise + 0.1, zc + 0.1, { bevel: 0.02 });
  });
  s.ambient({ box: [x0, Y - 0.3, z0, x1, Y + h + rise, z1], sky: '#d8ccb0', ground: '#5a5040', power: 0.14, soft: 1.5 });
  lamp(s, 'globe', (x0 + x1) / 2, Y + h + 0.6, zc, { K: 2700, power: 0.5, clip: [x0, Y - 0.3, z0, x1, Y + h + rise, z1], drop: 0.5 });
  return Y;
}

// ---------------------------------------------------------------------------------------------------------------
// The Front Lodge, on the front apron at x = 785, its door toward the wood (+z)
// ---------------------------------------------------------------------------------------------------------------
export const LODGE = { x0: 778, z0: 88, x1: 792, z1: 95 };
export function buildLodge(game, s, zones) {
  const L = LODGE, g = s.g, door = { side: 'Z', at: 6.0, w: 1.6, h: 2.2 };
  const Y = shed(s, L.x0, L.z0, L.x1, L.z1, 2.5, [door, { side: 'Z', at: 1.5, w: 1.4, h: 1.0 }, { side: 'Z', at: 10.5, w: 1.4, h: 1.0 }], { rise: 1.1 });
  // the window openings have sills: fill under them
  s.structure(() => { g.mat('felt', C.felt); for (const a of [1.5, 10.5]) g.box(L.x0 + a, Y, L.z1 - 0.07, L.x0 + a + 1.4, Y + 1.0, L.z1 + 0.07); });
  for (const a of [1.5, 10.5]) s.solid(L.x0 + a, Y, L.z1 - 0.07, L.x0 + a + 1.4, Y + 1.0, L.z1 + 0.07);
  // Aud's rakes in a rack along the back wall, her three slates above them, the wardens' bench and kettle
  for (let i = 0; i < 9; i++) prop(s, 'sloe.wood.rake', L.x0 + 1.0 + i * 0.32, Y, L.z0 + 0.25, 0.04, { wood: i === 4 ? '#c7a77a' : '#b89a6e' });
  s.furniture(() => { g.mat('wood', C.frame); g.box(L.x0 + 0.8, Y + 1.5, L.z0 + 0.08, L.x0 + 4.0, Y + 1.56, L.z0 + 0.3); });
  AUD_SLATES.forEach((t, i) => {
    const words = t.split(' '), lines = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > 16) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
    if (cur.trim()) lines.push(cur.trim());
    s.deco(() => { g.mat('wood', C.frame); g.box(L.x0 + 5.0 + i * 1.0 - 0.4, Y + 1.25, L.z0 + 0.07, L.x0 + 5.0 + i * 1.0 + 0.4, Y + 1.8, L.z0 + 0.1); });
    chalkNote(s, game, 'sloe-wood-lodge-aud-' + i, null, lines, L.x0 + 5.0 + i * 1.0, Y + 1.52, L.z0 + 0.105, 0.76, 0.5, 'Z', { frame: false });
  });
  prop(s, 'bench', L.x0 + 10.5, Y, L.z0 + 1.5, 0, { w: 2.4, back: false, wood: '#8a7458' });
  prop(s, 'table', L.x0 + 10.5, Y, L.z0 + 3.2, 0, { w: 1.8, d: 0.8, h: 0.74 });
  prop(s, 'cup', L.x0 + 10.2, Y + 0.74, L.z0 + 3.1, 0, {}); prop(s, 'crock', L.x0 + 10.9, Y + 0.74, L.z0 + 3.3, 0, { h: 0.24, r: 0.09, glaze: C.oat });
  s.spot('sit', L.x0 + 10.0, Y + 0.45, L.z0 + 1.5, 0, { tags: ['warden', 'bench'] }); s.spot('sit', L.x0 + 11.0, Y + 0.45, L.z0 + 1.5, 0, { tags: ['warden', 'bench'] });
  s.spot('work', L.x0 + 2.5, Y, L.z0 + 1.2, PI, { tags: ['warden', 'rake'] });
  s.interact({ x: L.x0 + 6.0, y: Y + 1.4, z: L.z0 + 1.0, radius: 1.8, prompt: "Read Aud's slates", onUse: (gm) => say(gm, { name: 'The Front Lodge', colour: C.lichen }, [
    'Nine rakes in the rack, one handle darker than the rest. Above them three slates in the same forward-leaning hand as the ones by the old yews:', AUD_SLATES.join('   '),
    'The wardens copy them out fresh whenever the chalk fades. Nobody has ever changed a word.']) });
  // the berth on the front of the lodge, beside its door (the stop), and the lodge's plate and the wood's slate
  berth(s, L.x0 + 3.9, Y, L.z1 + 0.08, 0, { id: 'sloe-wood-lodge', label: 'THE FRONT LODGE', sub: 'the silent wood · cabs', frame: C.brass, felt: C.sloe });
  sign(s, { kind: 'plate', text: 'THE FRONT LODGE', lines: ['WARDENS · RAKES LENT', 'WALK IT SILENT'] }, L.x0 + 7.8 + 0.9, Y + 2.3, L.z1 + 0.08, { face: 'Z', w: 0.7, h: 0.3 });
  slatePost(s, game, 'sloe-wood-lodge-dist', L.x0 + 11, L.z1 + 6, 'Z', 'THE BIG WOOD', ['LAKE GLADE · 1,780', "AUD'S YEWS · 1,350", '*WALK IT SILENT'], { h: 1.15, w: 0.6, sh: 0.46 });
  s.zoneBox({ id: 'sloe-wood-lodge', place: 'sloe-wood-lodge', box: [L.x0, Y - 0.3, L.z0, L.x1, Y + 3.4, L.z1], name: 'The Front Lodge', sub: "the wardens' lodge · Aud's rakes and slates", ambience: 'quiet', reverb: 'felt', headroom: 2.5, sound: { babble: 0.3, duck: 0.5 } });
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-lodge-out', place: 'sloe-wood-lodge', box: [L.x0 - 30, -6, L.z0 - 40, L.x1 + 30, 40, L.z1 + 40], name: 'The Front Lodge', sub: 'the silent wood · the front apron', sound: { babble: 0 } }));
  return { Y, spawn: { x: L.x0 + 3.9, z: L.z1 + 2.4, yaw: PI, y: gy(L.x0 + 3.9, L.z1 + 2.4) } };
}

// ---------------------------------------------------------------------------------------------------------------
// The back wall: the Sap House (its door toward the wood, -z) and the Picking Sheds beside it
// ---------------------------------------------------------------------------------------------------------------
export const SAP = { x0: 764, z0: 3652, x1: 778, z1: 3660 };
export const SHEDS = { x0: 792, z0: 3650, x1: 812, z1: 3660 };
export function buildSapHouse(game, s, zones) {
  const P = SAP, g = s.g;
  const Y = shed(s, P.x0, P.z0, P.x1, P.z1, 2.6, [{ side: 'z', at: 7.0, w: 1.6, h: 2.2 }], { rise: 1.3, felt: '#7a8470' });
  // The evaporator along the back wall: an iron casing the 65 degree loop runs through (its two lagged pipes come in
  // through the wall), and on it three steel pans stepped from sap to syrup: the long flue pan by the sap vat, pale;
  // the middle pan, amber; the finishing pan, dark, with its draw-off tap over a bucket. Steam over all three.
  const pz = P.z1 - 1.6, cy = Y + 0.72, cz0 = pz - 0.55, cz1 = pz + 0.55;
  const PANS = [[770.4, 774.8, '#cdbf8a'], [768.4, 770.2, '#a86a2a'], [767.2, 768.2, '#6e3c16']];
  const px = (PANS[0][0] + PANS[0][1]) / 2;
  s.furniture(() => {
    g.mat('cast', '#5e3428', { rough: 0.1 }); g.box(767.0, Y, cz0, 775.0, cy, cz1, { bevel: 0.02 });
    g.mat('brushed', '#8d8f8a'); for (const x of [767.0, 769.0, 771.0, 773.0, 775.0]) g.box(x - 0.04, Y + 0.05, cz0 - 0.02, x + 0.04, cy - 0.02, cz0);
    for (const [a, b, liq] of PANS) {
      g.mat('brushed', '#b4b6b0', { rough: -0.1 });
      g.box(a, cy, cz0 + 0.05, b, cy + 0.03, cz1 - 0.05);
      g.box(a, cy, cz0 + 0.05, b, cy + 0.17, cz0 + 0.08); g.box(a, cy, cz1 - 0.08, b, cy + 0.17, cz1 - 0.05);
      g.box(a, cy, cz0 + 0.05, a + 0.03, cy + 0.17, cz1 - 0.05); g.box(b - 0.03, cy, cz0 + 0.05, b, cy + 0.17, cz1 - 0.05);
      for (let x = a + 0.5; x < b - 0.2; x += 0.5) g.box(x - 0.01, cy + 0.03, cz0 + 0.2, x + 0.01, cy + 0.13, cz1 - 0.08);
      g.mat('glaze', liq, { rough: -0.25 }); g.box(a + 0.03, cy + 0.03, cz0 + 0.08, b - 0.03, cy + 0.12, cz1 - 0.08, { faces: 'Y' });
    }
    // the draw-off tap and its bucket, the float box and feed from the sap vat
    g.mat('brushed', '#c9a35a', { rough: -0.2 }); g.tube([[767.2, cy + 0.06, pz - 0.3], [766.9, cy + 0.06, pz - 0.3], [766.8, cy - 0.1, pz - 0.3]], 0.025, { segs: 6 });
    g.mat('wood', '#9a7a52'); g.lathe(766.8, pz - 0.3, [[0.15, Y], [0.19, Y + 0.34]], { segs: 12, capTop: false });
    g.mat('glaze', '#5a3010', { rough: -0.25 }); g.lathe(766.8, pz - 0.3, [[0.175, Y + 0.24], [0, Y + 0.24]], { segs: 12, capBottom: false, capTop: false });
    g.mat('wood', '#6b5238'); g.lathe(776.9, pz - 0.2, [[0.62, Y], [0.66, Y + 0.85], [0.62, Y + 1.7], [0, Y + 1.72]], { segs: 18 });
    g.mat('brushed', '#5a5c58'); for (const h of [0.2, 0.85, 1.5]) g.lathe(776.9, pz - 0.2, [[0.65 + (h === 0.85 ? 0.04 : 0.01), Y + h], [0.65 + (h === 0.85 ? 0.04 : 0.01), Y + h + 0.06]], { segs: 18, capTop: false, capBottom: false });
    g.tube([[776.3, Y + 0.4, pz - 0.2], [775.6, Y + 0.4, pz - 0.2], [775.3, cy + 0.3, pz - 0.2], [774.6, cy + 0.3, pz - 0.2], [774.5, cy + 0.1, pz - 0.2]], 0.03, { segs: 6 });
    g.box(774.2, cy + 0.03, pz + 0.2, 774.55, cy + 0.25, pz + 0.45);
    // the loop: two lagged pipes in through the back wall, brass bands, down into the casing
    for (const x of [767.6, 774.4]) {
      g.mat('felt', '#c8bfa8', { rough: 0.2 }); g.tube([[x, Y + 1.9, P.z1 - 0.07], [x, Y + 1.9, cz1 + 0.15], [x, cy - 0.05, cz1 + 0.15]], 0.1, { segs: 8 });
      g.mat('brushed', '#c9a35a'); for (const yy of [Y + 1.2, Y + 1.6]) g.lathe(x, cz1 + 0.15, [[0.115, yy], [0.115, yy + 0.04]], { segs: 8, capTop: false, capBottom: false });
    }
    // skimmers and a ladle on hooks above the pans
    g.mat('brushed', '#9a9c96');
    for (const [x, r] of [[769.0, 0.14], [771.6, 0.16], [772.6, 0.09]]) { g.tube([[x, Y + 2.15, P.z1 - 0.12], [x, Y + 1.55, P.z1 - 0.12]], 0.012, { segs: 4 }); g.ball(x, Y + 1.5, P.z1 - 0.14, r, 0.03, r * 0.3, { segs: 8, rings: 3 }); }
  });
  s.solid(767.0, Y, cz0, 775.0, cy + 0.17, cz1); s.post(776.9, pz - 0.2, 0.66, Y, Y + 1.72); s.post(766.8, pz - 0.3, 0.19, Y, Y + 0.34);
  sign(s, { kind: 'plate', text: 'LOOP 65°', lines: ['IN 65 · OUT 58'] }, 769.9, Y + 0.42, cz0 - 0.01, { face: 'z', w: 0.36, h: 0.18 });
  for (const [a, b] of PANS) s.glowCard((a + b) / 2, cy + 0.7, pz, { size: Math.min(2.2, (b - a) * 0.9 + 0.4), color: '#f1ede2', strength: 0.06, face: 'z', follow: 'always' });
  s.loop('kettle', px, Y + 1.0, pz, { vol: 0.12 });
  // the bottling bench along the anti wall: filled bottles in rows, a funnel with its felt filter, a bowl of corks;
  // shelves of bottles either side of the door; a stack of birch-bark sap buckets and a crate of spiles by it
  const bottle = (x, y, z, h, col) => {
    g.mat('glaze', col, { rough: -0.3 }); g.lathe(x, z, [[0.034, y], [0.036, y + h * 0.62], [0.014, y + h * 0.82], [0.013, y + h * 0.97], [0, y + h]], { segs: 8 });
    g.mat('wood', '#c4a882'); g.lathe(x, z, [[0.012, y + h * 0.97], [0.012, y + h + 0.015], [0, y + h + 0.016]], { segs: 6, capBottom: false });
  };
  const TB = { x: 765.0, z: 3655.4, h: 0.86 };
  prop(s, 'table', TB.x, Y, TB.z, PI / 2, { w: 2.6, d: 0.8, h: TB.h, wood: '#8a7458' });
  s.detail(() => {
    for (let i = 0; i < 18; i++) bottle(TB.x - 0.22 + (i % 3) * 0.09, Y + TB.h, TB.z - 1.0 + Math.floor(i / 3) * 0.09, 0.22, i % 5 === 4 ? '#e2d8b8' : '#8a4e1c');
    g.mat('brushed', '#b4b6b0'); g.lathe(TB.x + 0.05, TB.z + 0.5, [[0.02, Y + TB.h + 0.24], [0.02, Y + TB.h + 0.34], [0.16, Y + TB.h + 0.52], [0.17, Y + TB.h + 0.55]], { segs: 12, capTop: false, capBottom: false });
    g.mat('felt', '#e8e0cc'); g.lathe(TB.x + 0.05, TB.z + 0.5, [[0.03, Y + TB.h + 0.38], [0.15, Y + TB.h + 0.53], [0.16, Y + TB.h + 0.57]], { segs: 12, capTop: false, capBottom: false });
    g.mat('wood', '#6b5238'); g.box(TB.x - 0.08, Y + TB.h, TB.z + 0.35, TB.x + 0.18, Y + TB.h + 0.24, TB.z + 0.65);
    bottle(TB.x + 0.05, Y + TB.h + 0.02, TB.z + 0.5, 0.22, '#8a4e1c');
    for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) bottle(764.5 + i * 0.1 + k * 0.05, Y + 0.9 + k * 0.4 + 0.04, P.z0 + 0.22, 0.22, (i + k) % 4 === 3 ? '#e2d8b8' : '#8a4e1c');
    g.mat('wood', C.planks); g.box(P.x0 + 0.1, Y + 0.9, P.z0 + 0.1, P.x0 + 3.4, Y + 0.94, P.z0 + 0.4);
    g.box(P.x0 + 0.1, Y + 1.3, P.z0 + 0.1, P.x0 + 3.4, Y + 1.34, P.z0 + 0.4);
    for (let i = 0; i < 16; i++) bottle(773.6 + i * 0.1, Y + 1.34, P.z0 + 0.22, 0.22, i % 6 === 5 ? '#e2d8b8' : '#8a4e1c');
    g.mat('wood', C.planks); g.box(773.4, Y + 1.3, P.z0 + 0.1, 775.4, Y + 1.34, P.z0 + 0.4);
    g.mat('bark', '#d8d2c2', { rough: 0.1 }); for (let i = 0; i < 5; i++) g.lathe(769.6, P.z0 + 0.45, [[0.16, Y + i * 0.07], [0.2, Y + i * 0.07 + 0.3]], { segs: 10, capTop: false });
    g.mat('wood', '#9a7a52'); for (let i = 0; i < 14; i++) { const a = i * 0.45; g.tube([[769.0 + Math.cos(a) * 0.05, Y + 0.28, P.z0 + 1.0 + Math.sin(a) * 0.05], [769.0 + Math.cos(a) * 0.07, Y + 0.42, P.z0 + 1.0 + Math.sin(a) * 0.07]], 0.012, { segs: 4 }); }
  });
  prop(s, 'crate', 769.0, Y, P.z0 + 1.0, 0.2, {});
  prop(s, 'crock', TB.x - 0.1, Y + TB.h, TB.z + 0.95, 0, { h: 0.12, r: 0.08, glaze: '#c9b48a' });
  for (let i = 0; i < 4; i++) prop(s, 'crock', P.x0 + 0.5 + i * 0.4, Y + 1.34, P.z0 + 0.25, 0, { h: 0.18, r: 0.06, glaze: '#c98a3a' });
  for (let i = 0; i < 3; i++) prop(s, 'crock', P.x1 - 0.7, Y, P.z0 + 0.8 + i * 0.95, 0, { h: 0.8, r: 0.32, glaze: '#cfc6b0' });
  chalkNote(s, game, 'sloe-wood-sap', 'SAP HOUSE', ['BIRCH SAP TO SYRUP', 'ON THE 65° LOOP', '40 LITRES TO 1', '*A SPOON · 0.35'], P.x0 + 5.4, Y + 1.5, P.z0 + 0.085, 0.8, 0.66, 'Z', { frame: false });
  s.interact({ x: px - 0.6, y: Y + 1.1, z: pz - 1.0, radius: 1.8, prompt: 'Buy a spoon of birch syrup, 0.35', onUse: (gm) => {
    if (gm.wallet && !gm.wallet.spend(0.35, 'A spoon of birch syrup')) { toast(gm, 'Not enough in your wallet.'); return; }
    sfx(gm, 'sip', s.frame, px, Y + 1.2, pz - 1, { vol: 0.3 }); find(gm, 'sloe-sap-syrup'); flag(gm, 'sloe.syrup');
    say(gm, { name: 'The Sap House', colour: '#c98a3a' }, ['One horn spoon, held out over the pan and handed to you without a word. It tastes of caramel and something green, and a little of smoke though nothing here burns.',
      'Forty litres of sap make one of syrup, simmered off over the drum\'s 65 degree loop. That is why a spoon costs 0.35: the sap is free and the heat is not.']);
  } });
  // the keeper skimming the flue pan, and somebody filling bottles at the bench (stand spots: an event fills them)
  s.spot('stand', px + 0.9, Y, pz - 0.95, 0, { tags: ['sap', 'cook'] });
  s.spot('stand', TB.x + 0.75, Y, TB.z - 0.6, -PI / 2, { tags: ['sap', 'plate'] });
  s.zoneBox({ id: 'sloe-wood-saphouse', place: 'sloe-wood-saphouse', box: [P.x0, Y - 0.3, P.z0, P.x1, Y + 3.8, P.z1], name: 'The Sap House', sub: 'the silent wood · birch sap to syrup', ambience: 'quiet', reverb: 'room', headroom: 2.6, sound: { babble: 0.2, layers: [{ kind: 'water', water: 'drip', level: 0.3 }] } });
  berth(s, P.x0 + 2.6, Y, P.z0 - 0.08, PI, { id: 'sloe-wood-back', label: 'THE SAP HOUSE', sub: 'the silent wood · cabs', frame: C.brass, felt: C.sloe });
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-back-out', place: 'sloe-wood-saphouse', box: [P.x0 - 30, -6, P.z0 - 45, SHEDS.x1 + 25, 40, P.z1 + 30], name: 'The back wall', sub: 'the silent wood · the Sap House and the Picking Sheds', sound: { babble: 0 } }));
  return { Y, spawn: { x: P.x0 + 2.6, z: P.z0 - 2.4, yaw: 0, y: gy(P.x0 + 2.6, P.z0 - 2.4) } };
}
export function buildSheds(game, s, zones) {
  const P = SHEDS, g = s.g;
  // open on the wood side: a roof on posts over the trestles, a felt back wall
  let y = -9; for (let x = P.x0; x <= P.x1; x += 2) for (let z = P.z0; z <= P.z1; z += 2) y = Math.max(y, gy(x, z));
  const Y = y + 0.1;
  s.structure(() => {
    g.mat('gravel', C.grit); g.box(P.x0, y - 0.4, P.z0, P.x1, Y, P.z1, { bevel: 0.02 });
    g.mat('wood', C.birch); for (let x = P.x0; x <= P.x1 + 0.01; x += 5) for (const z of [P.z0, P.z1]) g.box(x - 0.1, Y, z - 0.1, x + 0.1, Y + 3.0, z + 0.1, { bevel: 0.015 });
    g.mat('felt', C.feltDk, { rough: 0.2 }); g.push(); g.move((P.x0 + P.x1) / 2, Y + 3.2, (P.z0 + P.z1) / 2); g.rotX(-0.1); g.box(-(P.x1 - P.x0) / 2 - 0.6, -0.07, -(P.z1 - P.z0) / 2 - 0.8, (P.x1 - P.x0) / 2 + 0.6, 0.07, (P.z1 - P.z0) / 2 + 0.6, { bevel: 0.03 }); g.pop();
  });
  s.solid(P.x0, y - 0.4, P.z0, P.x1, Y, P.z1, { surf: 'gravel' });
  wall(s, P.x0, P.z1, P.x1, P.z1, Y, 3.0, { mat: 'felt', tint: C.felt, t: 0.14, skirt: false });
  for (let x = P.x0; x <= P.x1 + 0.01; x += 5) s.post(x, P.z0, 0.12, Y, Y + 3);
  // two trestles: sloes being sorted (blue-black) and mushrooms (pale), crates, a hanging scale
  for (const [tx, kind] of [[P.x0 + 5, 'sloe'], [P.x0 + 14, 'mush']]) {
    prop(s, 'table', tx, Y, P.z0 + 5, 0, { w: 3.2, d: 1.0, h: 0.8, wood: '#a89272' });
    s.detail(() => {
      g.mat('glaze', kind === 'sloe' ? C.sloe : '#d9cdb0', { rough: 0.5 });
      for (let i = 0; i < 90; i++) { const u = ((i * 37) % 100) / 100, v = ((i * 61) % 100) / 100, r = kind === 'sloe' ? 0.012 : 0.026; g.ball(tx - 1.2 + u * 2.4, Y + 0.81 + r * 0.6, P.z0 + 4.65 + v * 0.7, r, kind === 'sloe' ? r : r * 0.45, r, { segs: 5, rings: 3 }); }
      g.mat('wood', '#b89a6e'); for (const dx of [-1.9, 1.9]) g.box(tx + dx - 0.3, Y, P.z0 + 4.7, tx + dx + 0.3, Y + 0.3, P.z0 + 5.3);
    });
    s.spot('stand', tx, Y, P.z0 + 4.1, 0, { tags: ['picker', 'stall'] }); s.spot('stand', tx + 0.9, Y, P.z0 + 4.1, 0, { tags: ['picker', 'stall'] });
  }
  // the one sound the sheds make: mushrooms brushed at the second trestle
  s.loop('sweeping', P.x0 + 14, Y + 0.9, P.z0 + 5, { vol: 0.1 });
  s.furniture(() => { g.mat('cast', C.black); g.tube([[P.x0 + 9.5, Y + 3.1, P.z0 + 5], [P.x0 + 9.5, Y + 1.9, P.z0 + 5]], 0.01, { segs: 4 }); g.mat('cast', C.brass); g.lathe(P.x0 + 9.5, P.z0 + 5, [[0.16, Y + 1.6], [0.17, Y + 1.66], [0.16, Y + 1.72], [0, Y + 1.74]], { segs: 14 }); g.box(P.x0 + 9.45, Y + 1.74, P.z0 + 4.95, P.x0 + 9.55, Y + 1.9, P.z0 + 5.05); });
  chalkNote(s, game, 'sloe-wood-sheds', 'PICKING SHEDS', ['SORTED AND WEIGHED', 'SLOES · TO THE GIN', 'AND THE JELLY', 'MUSHROOMS · TO THE HALLS', '*0.11 A SLOE'], P.x0 + 9.5, Y + 1.7, P.z1 - 0.09, 1.0, 0.8, 'z', { frame: false });
  s.interact({ x: P.x0 + 9.5, y: Y + 1.3, z: P.z0 + 4.2, radius: 1.8, prompt: 'Watch the sorting', onUse: (gm) => { flag(gm, 'sloe.sheds'); say(gm, { name: 'The Picking Sheds', colour: C.bloom }, [
    'Two trestles under one felt roof. At one, sloes go through four pairs of hands, split from the leaves and the bad ones, and into crates for the gin and the jelly. At the other, mushrooms from the wardens\' logs, brushed, never washed.',
    'Every crate goes on the hanging scale and the weight is chalked on its end. Fifty-six tonnes of sloes a year come through here and the sheds at the other walls, at 0.11 a sloe, and not one word is said over them.']); } });
  zones.push(woodZone(game, s, null, { id: 'sloe-wood-sheds', place: 'sloe-wood-sheds', box: [P.x0 - 1, -6, P.z0 - 2, P.x1 + 1, 40, P.z1 + 0.5], name: 'The Picking Sheds', sub: 'the silent wood · sloes and mushrooms, sorted and weighed', sound: { babble: 0.2 } }));
}
