// special.talkhouse: the catching-up rooms (content/drums/sloe.md, section 5). 36 to 58 m by 32 to 36 m, one room
// seven metres tall (it rises into the deck above, as an extra-large special may), hung in felt three layers deep so
// that a hundred voices do not ring. Armchairs in rings of six, a long tea counter, the story chair on a low dais
// with a hand bell, a box of old slates by the door. Ring the bell and every head in the room turns; at the hour on
// the board someone has the floor, and the room's talk drops to one voice.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { SL, pick, someone, firstOf, regionOf, lookNow, within, hourOf, tally, bump, sfx, listenerAt, mover, shell, windows, feltWalls, roomBed } from './lots_special_kit.js';
import { cone } from './lots_special_bandhall_parts.js';
import { HOUSE_SUBS, AFTERNOONS, boardLines, STORY, RINGS, slateLine, TEA, TEA_SHUT, bellLines, STORY_CHAIR } from './lots_special_talkhouse_words.js';

const H = 7.0;

// An armchair at the origin, front toward +z: a cane frame, a remade cushion and back in one colour.
function armchair(g, cane, cloth, wing) {
  g.mat('cane', cane, { rough: -0.05 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.tube([[sx * 0.3, 0, sz * 0.27], [sx * 0.31, 0.36, sz * 0.28]], 0.022, { segs: 5 });
  g.box(-0.36, 0.34, -0.32, 0.36, 0.4, 0.32, { bevel: 0.02 });
  for (const sx of [-1, 1]) g.box(sx * 0.42 - 0.05, 0.4, -0.3, sx * 0.42 + 0.05, 0.66, 0.3, { bevel: 0.025 });
  g.box(-0.37, 0.4, -0.36, 0.37, wing ? 1.35 : 0.98, -0.28, { bevel: 0.025 });
  g.mat('weave', cloth);
  g.box(-0.34, 0.4, -0.27, 0.34, 0.53, 0.3, { bevel: 0.04 });
  g.box(-0.33, 0.52, -0.3, 0.33, wing ? 1.28 : 0.92, -0.18, { bevel: 0.05 });
  if (wing) for (const sx of [-1, 1]) g.box(sx * 0.4 - 0.04, 0.66, -0.3, sx * 0.4 + 0.04, 1.25, -0.02, { bevel: 0.03 });
}

registerLot('special.talkhouse', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'talkhouse ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = reg === 'hushed' ? 'hushed' : 'talking', hushed = rg === 'hushed';
    const look = lookNow(seed + info.style);
    const aft = AFTERNOONS[(seed + (game.clock && game.clock.day ? game.clock.day : 0)) % AFTERNOONS.length];
    const openAt = hushed ? [11, 19] : [10, 21];
    const phaseAt = (gm) => { const h = hourOf(gm); if (!within(h, openAt[0], openAt[1])) return 'shut'; return within(h, aft.at, aft.at + 1) ? 'story' : 'talk'; };
    const ph0 = phaseAt(game), open0 = ph0 !== 'shut';
    // the plan: which side the counter runs, where the door is, where the dais stands
    const cs = (seed >>> 1) & 1, pr = (d) => (cs ? W - d : d);
    const bx = (d0, y0, q0, d1, y1, q1, o) => { const a = pr(d0), b = pr(d1); L.box(Math.min(a, b), y0, q0, Math.max(a, b), y1, q1, o); };
    const pd = W * [0.5, 0.42, 0.58][seed % 3], dW = 2.4;
    const pD = W / 2 + ((seed >>> 3) % 3 - 1) * 3, qD0 = D - 4.4;
    const cq0 = 4.5, cq1 = Math.min(D - 6, cq0 + 14);
    const keeper = someone(r), teller = someone(r);
    const chairCols = hushed ? [SL.lichen, '#9aa6a0', SL.birch, '#7e8a8e'] : [SL.bloom, SL.moss, '#b07a5a', '#c9a24a', '#7a8aa0', SL.vermilion, '#8e6a8a'];
    const cane = pick(seed, 2, ['#c8a874', '#b8945e', '#d6bc8a']);

    // ---------------- the shell, felt three deep ----------------
    T0.lap('shell');
    const wins = windows(1.2, pd - dW / 2 - 1.0, 1.6, 1.4).concat(windows(pd + dW / 2 + 1.0, W - 1.2, 1.6, 1.4));
    const sh = await shell(L, lot, { H, floor: ['planks', hushed ? '#c8bc9e' : '#d2c4a4'], ceil: ['panel', '#d8d4c8'], wall: mixHex(look.pal.wall, SL.birch, 0.6), dado: { h: 0.9, mat: 'panel', tint: SL.birch },
      door: [pd - dW / 2, dW, 2.7], wins, fin: Object.assign({}, look.fin), frame: look.pal.frame, doorTint: SL.bloom,
      fascia: { kind: 'fascia', text: 'TALKHOUSE', sub: (info.name || '') + ' · ' + pick(seed, 1, HOUSE_SUBS[rg]), palette: look.pal.sign }, fasciaW: 4.0 }, T);
    const clip = sh.clip;
    feltWalls(L, 0.95, 6.6, hushed ? [SL.lichen, SL.birch, '#9aa6a0'] : [SL.bloom, SL.moss, SL.birch, '#6e7a96'], seed, { layers: 3, q0: 0.6, step: 2.0 });
    await T();
    // a polished sloe-black rail round the room at the dado, and felt clouds under the ceiling
    s.structure(() => {
      g.mat('cast', SL.black, { rough: -0.35 });
      L.box(0.2, 0.88, 0.6, 0.26, 0.94, D - 0.3); L.box(W - 0.26, 0.88, 0.6, W - 0.2, 0.94, D - 0.3); L.box(0.3, 0.88, D - 0.26, W - 0.3, 0.94, D - 0.2);
    });
    s.deco(() => {
      let n = 0;
      for (let q = 3.0; q < D - 1.5; q += 4.2) for (let p = 2.5; p < W - 2.0; p += 5.0) { g.mat('felt', [SL.birch, SL.oatmeal, hushed ? SL.lichen : SL.bloom][(n++ + seed) % 3]); L.box(p - 1.9, 6.15, q - 1.5, p + 1.9, 6.3, q + 1.5, { bevel: 0.04 }); }
    });
    await T();
    T0.lap('felt');

    // ---------------- the long tea counter down one side ----------------
    s.furniture(() => {
      g.mat('wood', SL.bark); bx(1.15, 0, cq0, 1.75, 0.9, cq1, { bevel: 0.02 });
      g.mat('wood', shadeHex(SL.birch, 0.9)); bx(1.1, 0.9, cq0 - 0.05, 1.85, 0.95, cq1 + 0.05, { bevel: 0.01 });
      g.mat('wood', SL.bark); for (const y of [1.3, 1.75, 2.2]) bx(0.24, y, cq0, 0.6, y + 0.04, cq1);
      // the urns, the pots on the shelves, cups in rows
      g.mat('brushed', '#c9c4b4', { rough: -0.25 });
      for (let k = 0; k < 3; k++) { const q = cq0 + 1.2 + k * (cq1 - cq0 - 2.4) / 2; L.cyl(pr(1.45), 0.95, q, 0.2, 0.55, { segs: 14 }); L.cyl(pr(1.45), 1.5, q, 0.12, 0.06, { segs: 10 }); }
      for (let q = cq0 + 0.4; q < cq1 - 0.3; q += 0.32) for (const y of [1.34, 1.79, 2.24]) { g.mat('plain', pick(seed + Math.round(q * 10), Math.round(y * 10), [SL.birch, SL.bloom, '#e8e2d0', SL.moss])); L.cyl(pr(0.42), y, q, 0.09, 0.14, { segs: 8 }); }
      g.mat('plain', '#ece6d6'); for (let q = cq0 + 2.4; q < cq1 - 2.4; q += 0.5) for (const dd of [1.3, 1.55]) L.cyl(pr(dd), 0.95, q, 0.045, 0.07, { segs: 8 });
    });
    L.solid(Math.min(pr(1.1), pr(1.85)), 0, cq0 - 0.05, Math.max(pr(1.1), pr(1.85)), 0.95, cq1 + 0.05);
    L.solid(Math.min(pr(0.2), pr(0.62)), 0, cq0, Math.max(pr(0.2), pr(0.62)), 2.3, cq1);
    await T();
    T0.lap('counter');

    // ---------------- the story chair on its dais, the hand bell beside it ----------------
    s.furniture(() => {
      g.mat('wood', SL.bark); L.box(pD - 2.2, 0, qD0, pD + 2.2, 0.3, D - 0.4, { bevel: 0.03 });
      g.mat('felt', hushed ? SL.lichen : SL.bloom); L.box(pD - 2.1, 0.3, qD0 + 0.1, pD + 2.1, 0.32, D - 0.5);
      g.mat('wood', '#6a4a32'); L.cyl(pD + 1.0, 0.32, D - 2.0, 0.24, 0.5, { segs: 14 });
    });
    L.at(pD, 0.32, D - 2.0, Math.PI, (gg) => armchair(gg, '#8a6a3a', hushed ? SL.moss : SL.vermilion, true));
    L.solid(pD - 2.2, 0, qD0, pD + 2.2, 0.3, D - 0.4);
    L.solid(pD - 0.45, 0.3, D - 2.4, pD + 0.45, 1.3, D - 1.6);
    const bellM = mover(L, [pD + 1.0, 0.98, D - 2.0], (Hh) => {
      const X = { quad: (a, b, c, d, o) => Hh.quad(a, b, c, d, o) };
      Hh.G.mat('wood', '#6a4a32'); Hh.tube([[pD + 1.0, 0.98, D - 2.0], [pD + 1.0, 0.93, D - 2.0]], 0.012, { segs: 5 });
      Hh.G.mat('brushed', SL.brass, { rough: -0.3 }); cone(X, [pD + 1.0, 0.93, D - 2.0], [pD + 1.0, 0.83, D - 2.0], 0.025, 0.06, 12);
    }, { radius: 0.4 });
    await T();
    T0.lap('dais');
    // ---------------- the rings of six armchairs, on a loose grid with the cells shuffled by seed ----------------
    const d0 = 4.4, d1 = W - 2.8, q0 = 5.2, q1 = D - 6.0, cell = 4.5;
    const nc = Math.max(1, Math.floor((d1 - d0) / cell)), nr = Math.max(1, Math.floor((q1 - q0) / cell)), cells = [];
    for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) cells.push([d0 + (i + 0.5) * (d1 - d0) / nc, q0 + (j + 0.5) * (q1 - q0) / nr]);
    for (let i = cells.length - 1; i > 0; i--) { const j = r.i(0, i); const t = cells[i]; cells[i] = cells[j]; cells[j] = t; }
    const want = hushed ? 6 + (seed % 4) : 12 + (seed % 5);
    const rings = [];
    for (const c of cells) {
      if (rings.length >= want) break;
      const p = pr(c[0]) + r.f(-0.5, 0.5), q = c[1] + r.f(-0.5, 0.5);
      if (Math.abs(p - pd) < 2.6 && q < 7) continue;                    // keep the way in clear
      rings.push({ p, q, rot: r.f(0, Math.PI / 3), col: chairCols[rings.length % chairCols.length], mixed: r.f(0, 1) < 0.35 });
    }
    const R = 1.45;
    for (let i = 0; i < rings.length; i++) {
      const rg2 = rings[i];
      for (let k = 0; k < 6; k++) {
        const ph = rg2.rot + k * Math.PI / 3, p = rg2.p + R * Math.sin(ph), q = rg2.q + R * Math.cos(ph);
        const col = rg2.mixed ? chairCols[(i + k) % chairCols.length] : rg2.col;
        s.furniture(() => L.at(p, 0, q, ph + Math.PI, (gg) => armchair(gg, cane, col, false)));
        L.solid(p - 0.36, 0, q - 0.36, p + 0.36, 0.6, q + 0.36);
      }
      L.prop('table', rg2.p, 0, rg2.q, rg2.rot, { round: true, w: 0.7, h: 0.48, wood: '#7a5a3a' }, { noSpots: true });
      if (i % 2 === 0) L.prop('crock', rg2.p, 0.48, rg2.q, 0, { glaze: pick(seed + i, 3, [SL.bloom, SL.moss, '#c8b890']) }, { noSpots: true });
      if (i % 4 === 3) await T();
    }
    await T();
    T0.lap('rings');

    // ---------------- the door's things: the box of old slates, the day's board above the door ----------------
    const sbP = pd + dW / 2 + 1.4;
    s.furniture(() => {
      g.mat('wood', SL.bark); L.box(sbP - 0.45, 0, 0.5, sbP + 0.45, 0.72, 1.0, { bevel: 0.02 });
      g.mat('wood', shadeHex(SL.bark, 1.2)); L.box(sbP - 0.42, 0.72, 0.52, sbP + 0.42, 0.74, 0.98);
      g.mat('slate', SL.slate); for (let k = 0; k < 9; k++) L.box(sbP - 0.38 + k * 0.085, 0.6, 0.56, sbP - 0.32 + k * 0.085, 0.8 + (k % 3) * 0.02, 0.94);
      g.mat('wood', '#a08060'); for (let k = 0; k < 9; k++) L.box(sbP - 0.385 + k * 0.085, 0.78 + (k % 3) * 0.02, 0.555, sbP - 0.315 + k * 0.085, 0.81 + (k % 3) * 0.02, 0.945);
    });
    L.solid(sbP - 0.45, 0, 0.5, sbP + 0.45, 0.8, 1.0);
    L.sign({ kind: 'board', title: 'TODAY', lines: boardLines(seed, aft, hushed), palette: [SL.slate, SL.chalk, '#d8b040'] }, pd, 3.75, 0.42, [0, 1], { w: 2.0, h: 1.0 });
    await T();
    T0.lap('door');

    // ---------------- light: a globe over every ring, warm bulbs over the counter, a spot on the story chair ----------------
    const pw = (on) => (open0 ? on : on * 0.12);
    for (let i = 0; i < rings.length && i < 15; i++) L.lamp('globe', rings[i].p, H, rings[i].q, { drop: 3.4, K: 3300, power: pw(ph0 === 'story' ? 0.45 : 0.75), clip, r: 0.2 });
    for (const f of [0.25, 0.75]) L.lamp('bulb', pr(1.4), 2.8, cq0 + (cq1 - cq0) * f, { clip, power: pw(0.7), K: 3000, range: 6 });
    L.lamp('spot', pD, 5.0, D - 5.5, { K: 3200, power: open0 ? (ph0 === 'story' ? 2.2 : 1.0) : 0.15, clip, range: 7, to: [pD, 0.9, D - 2.0] });
    L.lamp('globe', pd, 2.95, 1.6, { drop: 0.2, K: 3200, power: 0.5, clip, r: 0.14 });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#f4ecdc', ground: '#c8b89a', power: open0 ? 0.32 : 0.06 });
    await T();
    T0.lap('light');

    // ---------------- people: elders in the rings, the teller at the hour, the tea keeper, grandchildren ----------------
    let heads = 0;
    if (open0) {
      const fill = hushed ? 0.35 : 0.72;
      for (const rg2 of rings) for (let k = 0; k < 6; k++) {
        if (r.f(0, 1) > fill) continue;
        const ph = rg2.rot + k * Math.PI / 3; L.spot('sit', rg2.p + R * Math.sin(ph), 0.5, rg2.q + R * Math.cos(ph), ph + Math.PI, { tags: ['talkhouse', 'chat', 'elder'] }); heads++;
      }
      L.spot('counter', pr(0.95), 0, (cq0 + cq1) / 2, cs ? -Math.PI / 2 : Math.PI / 2, { tags: ['talkhouse', 'tea'] });
      if (ph0 === 'story') L.spot('sit', pD, 0.82, D - 2.0, Math.PI, { tags: ['talkhouse', 'perform', 'elder'] });
      if (!hushed && hourOf(game) >= 15) for (let k = 0; k < 3 && k < rings.length; k++) L.spot('stand', rings[k].p + 2.2, 0, rings[k].q, -Math.PI / 2, { tags: ['talkhouse', 'child', 'visit'] });
    }
    L.path([[pd, -0.7], [pd, 3.0], [pD, qD0 - 0.8]], { width: 1.6 });
    L.path([[pr(2.4), cq0], [pr(2.4), cq1]], { width: 1.0 });
    L.path([[pd, 3.0], [pr(2.4), cq0]], { width: 1.0 });
    await T();
    // ---------------- what moves: the bell swings when rung; the room stops for it ----------------
    let t = 0, swingT = -1, hushUntil = -1, laughAt = -1;
    s.every((dt, gm) => {
      t += dt;
      if (swingT >= 0 && bellM) { swingT += dt; const a = Math.sin(swingT * 14) * 0.7 * Math.exp(-swingT * 1.6); bellM.roll(a); if (swingT > 3) { swingT = -1; bellM.roll(0); } }
      if (laughAt > 0 && t > laughAt) { laughAt = -1; if (phaseAt(gm) === 'talk') sfx(L, gm, 'laugh', W / 2, 1.4, D / 2, { vol: 0.5 }); }
    });
    roomBed(s, game, lot, info, {
      shut: { bed: 'quiet', sound: { own: true, crowd: 0.02, add: [{ kind: 'machine', machine: 'fan', level: 0.2 }] } },
      talk: { bed: 'hall', sound: { own: true, crowd: hushed ? 0.5 : 1.3, add: [{ kind: 'talk', n: hushed ? 14 : 48 }, { kind: 'sfx', names: ['cup', 'pour', 'laugh'], perSecond: hushed ? 0.2 : 0.6 }] } },
      story: { bed: 'hall', sound: { own: true, crowd: 0.25, add: [{ kind: 'talk', n: 2 }, { kind: 'sfx', names: ['cup', 'laugh'], perSecond: 0.08 }] } },
      hush: { bed: 'quiet', fade: 0.35, sound: { own: true, crowd: 0.02, add: [{ kind: 'machine', machine: 'fan', level: 0.12 }] } },
    }, () => (t < hushUntil ? 'hush' : phaseAt(game)));

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    act(pD + 1.0, 1.0, D - 3.4, 2.0, 'Ring the story chair\'s bell', (gm) => {
      if (swingT >= 0) return;
      swingT = 0;
      if (gm.audio && gm.audio.bell) gm.audio.bell(84 + ((seed % 3) - 1), { size: 'hand', pos: listenerAt(L, gm, pD + 1.0, 0.9, D - 2.0), vol: 0.8 });
      else sfx(L, gm, 'hand-bell', pD + 1.0, 0.9, D - 2.0, {});
      const ph = phaseAt(gm);
      if (ph !== 'shut') { hushUntil = t + 3.6; laughAt = t + 3.8; }
      const n = bump(gm, 'sloe.talk.bell');
      toast(gm, pick(seed + n, 60, bellLines(Math.max(heads, 2), ph)));
    });
    act(pD, 0.9, qD0 - 0.9, 2.4, () => (phaseAt(game) === 'story' ? 'Listen to the teller' : 'Sit in the story chair'), (gm) => {
      if (phaseAt(gm) === 'story') return tell(gm, firstOf(teller), pick(seed + Math.floor(t / 40), 61, STORY[aft.key]));
      toast(gm, pick(seed + Math.floor(t / 11), 62, STORY_CHAIR));
    });
    for (let i = 0; i < rings.length; i++) {
      const rg2 = rings[i];
      act(rg2.p, 0.9, rg2.q, 1.2, 'Sit in on this ring', (gm) => {
        const ph = phaseAt(gm);
        if (ph === 'shut') return toast(gm, 'Six armchairs face a table with nothing on it. They will be full again at ' + (openAt[0] < 10.5 ? 'ten' : 'eleven') + '.');
        if (ph === 'story') return toast(gm, 'The ring has turned its chairs to face the dais. Somebody pats the seat beside them and puts a finger to their lips, smiling.');
        return tell(gm, 'Overheard', RINGS[(i * 3 + seed + tally(gm, 'sloe.talk.ring')) % RINGS.length]).then(() => bump(gm, 'sloe.talk.ring'));
      });
    }
    act(sbP, 1.0, 1.5, 1.3, 'Read a slate from the box', (gm) => { const n = bump(gm, 'sloe.talk.slate'); sfx(L, gm, 'chalk', sbP, 0.8, 0.8, { vol: 0.3 }); toast(gm, 'HANDED IN WHEN WE TOOK OUR NAMES OFF. ' + slateLine(seed, n)); });
    act(pr(2.3), 1.1, (cq0 + cq1) / 2, 2.0, () => (phaseAt(game) === 'shut' ? 'Look at the tea counter' : 'Have tea, 0.15'), async (gm) => {
      if (phaseAt(gm) === 'shut') return toast(gm, pick(seed + Math.floor(t / 20), 63, TEA_SHUT));
      if (gm.wallet && !gm.wallet.spend(0.15, 'Tea, the talkhouse')) return toast(gm, 'Tea is 0.15 and you are short. The tea keeper pours you one and says you can owe it to the next visitor.');
      const n = bump(gm, 'sloe.talk.tea'); sfx(L, gm, 'pour', pr(1.45), 1.0, (cq0 + cq1) / 2, { vol: 0.5 });
      await tell(gm, firstOf(keeper), [pick(seed + n, 64, TEA)]);
    });
    act(pd, 1.6, 1.8, 1.8, 'Read the day\'s board', (gm) => tell(gm, 'Today', boardLines(seed, aft, hushed)));

    const sub = ph0 === 'shut' ? 'shut, back at ' + (openAt[0] < 10.5 ? '10:00' : '11:00') : ph0 === 'story' ? 'someone has the floor' : (hushed ? 'visitors from the talking High' : 'talk all afternoon');
    s.zoneBox({ id: lot.id, place: 'sloe-talkhouse', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: 'Talkhouse', sub: (info.name || '') + ' · talkhouse · ' + sub, ambience: ph0 === 'shut' ? 'quiet' : 'hall', reverb: 'felt', cell: info.key, headroom: H - 0.4 });
  } finally { T0.done(); }
});

export const place = { id: 'sloe-lots-special-talkhouse', name: 'Sloe: the talkhouse', order: 2, always: true, build() {} };
