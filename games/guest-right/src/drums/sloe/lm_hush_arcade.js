// Hush's Quiet Arcade (lm_hush.js builds it): the cab lobby at its anti end, a covered walk hung in felt along the front
// of the block with its shops (slates and chalk, soft soles, haircuts with no conversation, the tea shop whose kettle
// does not whistle, the gin counter, felt, books) and the speaking room behind two doors; on the wood side a colonnade
// of felt hangings, drawn aside for the first three bays so the wood is there as you come out of the lobby.
import { floor, ceiling, wall, lamp, warm } from '../../world/kit.js';
import { column } from '../../world/kit2.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { Rng } from '../../core/util.js';
import { ARC, LOBBY, WOOD, C, HALL } from './lm_hush_parts.js';
import { ARCADE, SHOP_SLATES, GIN, TALKROOM } from './lm_hush_words.js';
import { PI, say, toast, choose, sfx, find, custom, flag, hours, within, berth, chalkNote, castSpot } from './lm_horns_kit.js';

const SHOPW = 10;           // each shop front is 10 m along the Arcade

export function buildArcade(ctx) {
  const { game, s } = ctx, g = s.g, L = LOBBY;
  const clipA = [LOBBY.x0 - 0.2, -0.2, ARC.back - 0.2, ARC.x1 + 0.2, ARC.h + 0.1, ARC.col + 0.3];
  // ---- the lobby: felt walls, a cork floor, two berths in the anti wall
  floor(s, L.x0, L.z0, L.x1, L.z1, 0, 'speckle', C.cork);
  ceiling(s, L.x0, L.z0, L.x1, L.z1, L.h, 'felt', '#5a5f72');
  const fw = { tint: C.felt, mat: 'felt', t: 0.2, skirt: C.yew, dado: { h: 1.0, mat: 'felt', tint: C.yew } };
  wall(s, L.x0, L.z0, L.x0, L.z1, 0, L.h, fw);
  wall(s, L.x0, L.z0, L.x1, L.z0, 0, L.h, fw);
  wall(s, L.x0, L.z1, L.x1, L.z1, 0, L.h, fw);
  wall(s, L.x1, L.z1, L.x1, L.z0, L.h, ARC.h - L.h, { tint: C.felt, mat: 'felt', t: 0.2, skirt: false });
  berth(s, L.x0 + 0.1, 0, -25.6, PI / 2, { id: 'sloe-hush', label: 'CABS', sub: 'Hush · deck 121', felt: C.lichen });
  berth(s, L.x0 + 0.1, 0, -22.4, PI / 2, { id: 'sloe-hush', label: 'CABS', sub: 'the Quiet Arcade', felt: C.lichen });
  lamp(s, 'globe', -5, L.h - 0.1, -24, { K: 3400, power: 0.45, clip: clipA, drop: 0.4 });
  sign(s, { kind: 'plate', text: 'HUSH', sub: 'a hushed block · we signed', palette: [C.slate, C.chalk, C.lichen] }, -4.5, 2.7, L.z0 + 0.12, { face: 'Z', w: 1.8, h: 0.4 });
  chalkNote(s, game, 'sloe-hush.lobby', 'PLEASE', ['SOLES ON THE FELT.', 'SLATES AT THE DESK.', 'THE WOOD IS THROUGH THE HANGING.'], -4.5, 1.55, L.z1 - 0.12, 1.1, 0.7, 'z');
  // ---- the Arcade: walk, ceiling, shop backs
  floor(s, ARC.x0, ARC.front, ARC.x1, ARC.col, 0, 'felt', '#7a7f70');
  floor(s, ARC.x0, ARC.back, ARC.x1, ARC.front, 0, 'planks', '#8a7a62');
  ceiling(s, ARC.x0, ARC.back, ARC.x1, ARC.col, ARC.h, 'felt', '#5a5f72');
  wall(s, ARC.x0, ARC.back, ARC.x1, ARC.back, 0, ARC.h, { tint: C.wash, t: 0.2, dado: { h: 1.0, mat: 'felt', tint: C.felt } });
  s.structure(() => { g.mat('felt', '#4d5164'); g.box(ARC.x0, ARC.h - 0.02, ARC.col - 0.2, ARC.x1, ARC.h + 0.4, ARC.col + 0.05, { faces: 'zZy' }); });
  // the colonnade on the wood side: a column every bay, a felt hanging in each, drawn aside in the first three
  for (let x = ARC.x0; x <= ARC.x1; x += ARC.bay) column(s, x, 0, ARC.col, ARC.h - 0.02, { r: 0.14, mat: 'wood', tint: '#5f5044' });
  for (let x = ARC.x0; x + ARC.bay <= ARC.x1; x += ARC.bay) {
    const i = x / ARC.bay, open = i < 3 ? 1 : (i % 5 === 2 ? 0.6 : 0);
    prop(s, 'sloe.hush-hanging', x + ARC.bay / 2, 0, ARC.col + 0.02, 0, { w: ARC.bay - 0.4, h: ARC.h - 0.3, open, col: i % 3 === 1 ? '#555a70' : C.felt }, { noCollide: true });
    if (open < 0.5) s.solid(x + 0.2, 0, ARC.col - 0.05, x + ARC.bay - 0.2, ARC.h - 0.3, ARC.col + 0.1);
  }
  for (let x = 4; x < ARC.x1; x += 12) lamp(s, 'globe', x, ARC.h - 0.15, -22, { K: 3300, power: 0.55, clip: clipA, drop: 0.35, r: 0.12 });
  // ---- the shops
  ARCADE.shops.forEach((sh, i) => shop(ctx, sh, 6 + i * (SHOPW + 4)));
  // the two neighbours across the Arcade, in chalk: one on the felt of a column's hanging, one on a shop's slate
  chalkNote(s, game, 'sloe-hush.shout', null, ['*' + ARCADE.shout], 46, 1.6, ARC.col - 0.25, 1.1, 0.42, 'z', { max: 80 });
  chalkNote(s, game, 'sloe-hush.answer', null, [ARCADE.answer], 46, 1.6, ARC.back + 0.12, 0.8, 0.42, 'Z', { max: 80 });
  lamp(s, 'sconce', 46, 2.5, ARC.back + 0.12, { face: 'Z', K: 3200, power: 0.45, clip: [43.8, 0, ARC.back, 48.2, ARC.h, ARC.col] });
  s.interact({ x: 46, y: 1.5, z: -22.6, radius: 1.8, prompt: 'Read the neighbours\' slates', onUse: (gm) => say(gm, 'Across the Arcade', ['On one side, in red chalk, underlined twice: I AM NOT SHOUTING.', 'On the other, in white, small and neat: YOU ARE.']) });
  // the speaking room, at the Arcade's spinward end, two felt doors and a lock
  talkroom(ctx);
  // people of the Arcade
  const r = new Rng(12101);
  for (let i = 0; i < 26; i++) { const x = r.f(3, ARC.x1 - 4); s.spot(r.chance(0.5) ? 'browse' : 'stand', x, 0, r.f(-23.4, -20.8), r.chance(0.5) ? PI : 0, { tags: ['hush', 'arcade', 'slate'] }); }
  s.path([[-7, -24], [0, -22], [ARC.x1, -22], [HALL.x0 + 1, -22]], { width: 2.4 });
  s.path([[2, -22], [6, -19.4]], { width: 1.6 });
  void WOOD; void within; void hours; void warm;
}

// One shop: a felt-hung front 10 m wide, a counter, its slate and its keeper. x is the anti edge of the front.
function shop(ctx, sh, x) {
  const { game, s } = ctx, g = s.g, zf = ARC.front, cx = x + SHOPW / 2;
  if (sh.key === 'talk') return;
  s.structure(() => {
    g.mat('felt', sh.col); g.box(x, 0, zf - 0.12, x + 0.5, ARC.h, zf + 0.04); g.box(x + SHOPW - 0.5, 0, zf - 0.12, x + SHOPW, ARC.h, zf + 0.04);
    g.box(x, 2.9, zf - 0.12, x + SHOPW, ARC.h, zf + 0.04);
    g.mat('wood', '#5f5044'); g.box(x + 0.5, 2.82, zf - 0.1, x + SHOPW - 0.5, 2.9, zf + 0.02);
  });
  s.solid(x, 0, zf - 0.12, x + 0.5, ARC.h, zf + 0.04); s.solid(x + SHOPW - 0.5, 0, zf - 0.12, x + SHOPW, ARC.h, zf + 0.04);
  s.furniture(() => {
    g.mat('wood', '#6b5440'); g.box(cx - 2.6, 0, -26.4, cx + 2.6, 0.95, -25.8, { bevel: 0.01, aoBottom: 0.6 });
    g.mat('felt', C.lichen); g.box(cx - 2.6, 0.95, -26.4, cx + 2.6, 0.97, -25.8, { faces: 'Y' });
    g.mat('wood', '#5a4632'); for (const y of [1.3, 1.9, 2.5]) g.box(x + 0.7, y, ARC.back + 0.12, x + SHOPW - 0.7, y + 0.04, ARC.back + 0.45);
    if (sh.key === 'soles') { g.mat('felt', '#8a8070'); for (let i = 0; i < 16; i++) g.box(x + 1 + (i % 8) * 1.0, 1.34 + Math.floor(i / 8) * 0.6, ARC.back + 0.15, x + 1.28 + (i % 8) * 1.0, 1.37 + Math.floor(i / 8) * 0.6, ARC.back + 0.42); }
    if (sh.key === 'slates') { g.mat('slate', C.slate); for (let i = 0; i < 18; i++) g.box(x + 0.9 + (i % 9) * 0.92, 1.34 + Math.floor(i / 9) * 0.6, ARC.back + 0.2, x + 1.6 + (i % 9) * 0.92, 1.84 + Math.floor(i / 9) * 0.6, ARC.back + 0.26); g.mat('plain', '#c9534a'); g.box(cx - 0.5, 0.97, -26.2, cx + 0.5, 1.0, -26.0); }
    if (sh.key === 'tea') { g.mat('cast', '#8a8a80'); g.cyl(cx - 1.6, 0.97, -26.1, 0.13, 0.24, { segs: 12 }); g.mat('felt', C.felt); g.cyl(cx - 1.6, 0.955, -26.1, 0.2, 0.015, { segs: 12 }); }
    if (sh.key === 'gin') { g.mat('glaze', '#5a1f2e', { rough: -0.3 }); for (let i = 0; i < 12; i++) g.lathe(x + 1 + i * 0.7, ARC.back + 0.3, [[0.05, 1.94], [0.06, 2.06], [0.03, 2.2]], { segs: 7 }); }
    if (sh.key === 'felt') { for (let i = 0; i < 8; i++) { g.mat('felt', [C.felt, C.lichen, C.yew, C.feltLt][i % 4]); g.cyl(x + 1.2 + i * 1.05, 0.1, ARC.back + 0.5, 0.28, 1.6, { segs: 10 }); } }
    if (sh.key === 'books') { for (let i = 0; i < 60; i++) { g.mat('paper', ['#7a4a3a', '#4a5a6a', '#6a6a4a', '#8a7a5a'][i % 4]); const sx = x + 0.8 + (i % 20) * 0.42; g.box(sx, 1.34 + Math.floor(i / 20) * 0.6, ARC.back + 0.15, sx + 0.08 + (i % 3) * 0.02, 1.6 + Math.floor(i / 20) * 0.6 + (i % 4) * 0.03, ARC.back + 0.4); } }
    if (sh.key === 'haircut') { g.mat('leather', '#3a2a24'); for (const dx of [-1.6, 1.6]) { g.box(cx + dx - 0.3, 0.42, -24.9, cx + dx + 0.3, 0.52, -24.3, { bevel: 0.03 }); g.box(cx + dx - 0.3, 0.52, -25.0, cx + dx + 0.3, 1.2, -24.88, { bevel: 0.03 }); } g.mat('brushed', '#c8d0d0', { rough: -0.5 }); g.box(x + 1.5, 1.1, ARC.back + 0.12, x + SHOPW - 1.5, 2.2, ARC.back + 0.15); }
  });
  s.solid(cx - 2.6, 0, -26.4, cx + 2.6, 0.97, -25.8);
  sign(s, { kind: 'fascia', text: sh.name, sub: sh.sub, palette: [sh.col, '#eceae0', C.lichen] }, cx, 3.35, zf + 0.06, { face: 'Z', w: 6.4, h: 0.72 });
  lamp(s, 'sconce', cx, 2.4, ARC.back + 0.12, { face: 'Z', K: 3200, power: 0.5, clip: [x, 0, ARC.back, x + SHOPW, ARC.h, zf] });
  s.spot('counter', cx + 0.6, 0, -26.9, 0, { tags: ['hush', 'shop', 'slate'] });
  s.spot('customer', cx - 0.8, 0, -25.2, PI, { tags: ['hush', 'shop'] });
  const shut = (gm) => !within(hours(gm), 8, 20);
  if (sh.key === 'gin') { gin(ctx, cx); return; }
  const T = SHOP_SLATES[sh.key];
  s.interact({ x: cx, y: 1.3, z: -25.2, radius: 1.8,
    prompt: (gm) => (shut(gm) ? 'Read the slate on the door' : sh.key === 'tea' ? 'Tea, 0.12' : sh.key === 'haircut' ? 'Sit for a haircut' : 'Look in at ' + sh.name.toLowerCase().replace('the ', 'the ')),
    onUse: async (gm) => {
      if (shut(gm)) return say(gm, sh.name, ['A slate hung on the felt: OPEN 08:00 TO 20:00. KNOCK SOFTLY IF YOU MUST. WE WILL HEAR.']);
      if (sh.key === 'tea') { if (gm.wallet && !gm.wallet.spend(0.12, 'Tea at Hush')) { toast(gm, 'Not enough in your wallet.'); return; } sfx(gm, 'pour', ctx.f, cx, 1.0, -26, { vol: 0.25 }); flag(gm, 'sloe.hush.tea'); }
      if (sh.key === 'haircut') { if (gm.wallet && !gm.wallet.spend(0.6, 'A haircut with no conversation')) { toast(gm, 'Not enough in your wallet.'); return; } sfx(gm, 'scissors', ctx.f, cx, 1.2, -24.8, { vol: 0.3 }); flag(gm, 'sloe.hush.haircut'); custom(gm, 'The hush'); }
      if (sh.key === 'slates') {
        const v = await choose(gm, T.who, 'NEW 15 · SECOND 6 · CHALK 0.01 OLD, 0.25 NEW · RED CHALK FOR SHOUTING', [{ label: 'A stick of red chalk', sub: '0.25', value: 'red' }, { label: 'Just looking', value: null }]);
        if (v === 'red') { if (gm.wallet && !gm.wallet.spend(0.25, 'Red chalk')) { toast(gm, 'Not enough in your wallet.'); return; } sfx(gm, 'chalk', ctx.f, cx, 1.0, -26, { vol: 0.4 }); flag(gm, 'sloe.hush.redchalk'); toast(gm, 'One stick of red chalk, wrapped in a twist of paper. The keeper writes on your receipt: FOR SHOUTING. Then, smaller: GENTLY.', 'gain'); }
        return;
      }
      return say(gm, T.who, T.lines);
    } });
  void game;
}

// the gin counter: by the glass, never in the wood
function gin(ctx, cx) {
  const { game, s, f } = ctx;
  chalkNote(s, game, 'sloe-hush.gin', null, ARCADE.gin, cx + 3.0, 1.55, ARC.front + 0.2, 0.9, 0.62, 'Z');
  s.interact({ x: cx, y: 1.3, z: -25.2, radius: 1.8,
    prompt: (gm) => (within(hours(gm), 8, 20) ? 'A sloe gin, 0.46' : 'Read the gin counter\'s slate'),
    onUse: async (gm) => {
      if (!within(hours(gm), 8, 20)) return say(gm, 'The gin counter', [GIN.ask]);
      const v = await choose(gm, 'The gin counter', GIN.ask, [{ label: 'A glass', sub: '0.46', value: 'glass' }, { label: 'Why 0.46?', value: 'why' }, { label: 'Not now', value: null }]);
      if (v === 'why') { find(gm, 'sloe-gin-price'); return say(gm, 'The gin counter', [GIN.why]); }
      if (v !== 'glass') return;
      if (gm.wallet && !gm.wallet.spend(0.46, 'A sloe gin, by the glass')) { toast(gm, 'Not enough in your wallet.'); return; }
      sfx(gm, 'pour', f, cx, 1.0, -26, { vol: 0.2 }); find(gm, 'sloe-gin-price'); flag(gm, 'sloe.hush.gin'); toast(gm, GIN.drink, 'spend', 7);
    } });
}

// the speaking room: two felt doors from the Arcade, a lock between, and inside people talking out loud
function talkroom(ctx) {
  const { game, s, f } = ctx, g = s.g, x0 = 6 + 7 * (SHOPW + 4), x1 = x0 + SHOPW, zf = ARC.front;
  // the room runs back from the Arcade: lock zf-1.6..zf, room ARC.back..zf-1.6 (the doors are felt leaves, always shut
  // behind you: a gap of 0.9 m in two felt walls, offset so no sound runs straight through)
  const zl = zf - 1.4;
  wall(s, x0, zf, x1, zf, 0, ARC.h, { tint: C.lichen, mat: 'felt', t: 0.24, openings: [{ at: 1.2, w: 0.9, h: 2.2 }] });
  wall(s, x0, zl, x1, zl, 0, ARC.h, { tint: C.lichen, mat: 'felt', t: 0.24, openings: [{ at: 3.4, w: 0.9, h: 2.2 }] });
  wall(s, x0, ARC.back, x0, zf, 0, ARC.h, { tint: C.wash, t: 0.2 }); wall(s, x1, ARC.back, x1, zf, 0, ARC.h, { tint: C.wash, t: 0.2 });
  s.furniture(() => {
    g.mat('felt', C.felt); for (const dx of [1.2, 3.4]) { const zz = dx < 2 ? zf : zl; g.box(x0 + dx - 0.02, 0, zz - 0.14, x0 + dx + 0.06, 2.2, zz + 0.14); }
    g.mat('wood', '#7a5a3e'); g.box(x0 + 2.5, 0.72, -26.8, x0 + 7.5, 0.76, -25.6, { bevel: 0.01 });
    g.mat('weave', '#cf452c'); for (let i = 0; i < 6; i++) g.box(x0 + 2.8 + i * 0.8, 0.42, -27.5, x0 + 3.2 + i * 0.8, 0.47, -27.1, { bevel: 0.02 });
  });
  s.solid(x0 + 2.5, 0, -26.8, x0 + 7.5, 0.76, -25.6);
  sign(s, { kind: 'fascia', text: 'THE SPEAKING ROOM', sub: 'TWO DOORS · SHUT BOTH · THEN TALK', palette: [C.lichen, C.slate, C.felt] }, x0 + SHOPW / 2, 3.35, zf + 0.14, { face: 'Z', w: 6.4, h: 0.72 });
  chalkNote(s, game, 'sloe-hush.talkbook', 'BOOK BY THE HALF HOUR', ['08:00 IIII', '10:30 II', '13:00 IIII I', '15:30 III', '19:00'], x0 + 4.6, 1.5, zf + 0.14, 0.9, 0.9, 'Z');
  lamp(s, 'globe', x0 + 5, ARC.h - 0.1, -26.2, { K: 2900, power: 0.8, clip: [x0, 0, ARC.back, x1, ARC.h, zl], drop: 0.5 });
  for (let i = 0; i < 6; i++) s.spot('sit', x0 + 3.0 + i * 0.8, 0.45, -27.3, 0, { tags: ['hush', 'talkroom', 'talk'] });
  castSpot(s, 'yrsa', 'Yrsa', 'sit', x0 + 7.6, 0.45, -27.3, 0, { tags: ['hush', 'talkroom'], when: (gm) => within(hours(gm), 9.5, 20) });
  s.spot('chat', x0 + 2.0, 0, -25.0, PI / 2, { tags: ['hush', 'talkroom', 'talk'] }); s.spot('chat', x0 + 2.8, 0, -25.4, -PI / 2, { tags: ['hush', 'talkroom', 'talk'] });
  s.interact({ x: x0 + 1.6, y: 1.4, z: zf + 0.6, radius: 1.3, prompt: 'Read the speaking room\'s door', onUse: (gm) => say(gm, 'The speaking room', [TALKROOM.doors].concat(TALKROOM.rule)) });
  s.interact({ x: x0 + 5, y: 1.4, z: -25.0, radius: 2.2, prompt: TALKROOM.say, onUse: async (gm) => { flag(gm, 'sloe.hush.spoke'); custom(gm, 'The hush'); sfx(gm, 'laugh', f, x0 + 4, 1.4, -27, { vol: 0.4 }); return say(gm, 'The speaking room', TALKROOM.said); } });
  s.path([[x0 + 1.65, -22], [x0 + 1.65, zf + 0.5], [x0 + 1.65, zf - 0.7], [x0 + 3.85, zf - 0.7], [x0 + 3.85, zl - 0.6], [x0 + 5, -25.0]], { width: 0.9 });
  ctx.talkroom = { x0, x1, z0: ARC.back, z1: zl };
  void TALKROOM.inside;
}
