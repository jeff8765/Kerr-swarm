// Lovage's court middle `board`, the answering board (content/drums/lovage.md, section 5): a four-sided kiosk of slate and
// corkboard 2.5 m tall on a low plinth under a brass lamp. Notices are pinned on the cork (paper quads), answers chalked
// on the slate beside them, tallies kept in the margins. What it shows by region: the block's own lots tonight (Lot
// Streets); the rota and the Allotment Question slate (Rota); the Longer Night petition (Shift Rows, and in the home
// block Weighpost the board's own rules); notices and answers (Middlings). Helpers are in middles_lovage.js.
import { registerMiddle } from '../../city/court.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { prop } from '../../world/props.js';
import { Rng } from '../../core/util.js';
import { LC, midLog, courtRound, regionOf, toast, find, custom, flag, setFlag, sfx, pickOf, n0, piece, scrawl, tallies } from './middles_lovage.js';
import { BOARD_SETS, CHALK, CHALK_AGAIN, PETITION, PETITION_COUNT, PETITION_SIGN, PETITION_AGAIN, NIGHT_MORE, QUESTION, QUESTION_MORE, LOTS_FOOT, PLEDGE, PLEDGE_AGAIN, BOARD_HEAD } from './middles_words.js';

// The four faces of a kiosk of half-width H about (cx, cz): n the outward normal, rt the reader's right.
function faces(cx, cz, H) {
  const F = [{ k: 'Z', n: [0, 1], rt: [1, 0] }, { k: 'z', n: [0, -1], rt: [-1, 0] }, { k: 'X', n: [1, 0], rt: [0, -1] }, { k: 'x', n: [-1, 0], rt: [0, 1] }];
  for (const f of F) {
    f.axis = f.n[0] ? 'z' : 'x';
    f.P = (u, off) => [cx + f.n[0] * (H + off) + f.rt[0] * u, cz + f.n[1] * (H + off) + f.rt[1] * u];
    f.box = (g, u0, u1, v0, v1, o0, o1, opt) => { const a = f.P(u0, o0), b = f.P(u1, o1); g.box(Math.min(a[0], b[0]), v0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), v1, Math.max(a[1], b[1]), opt); };
    f.yaw = Math.atan2(f.n[0], f.n[1]);             // a prop or a spot facing outward
  }
  return F;
}
function wrap(t, n) { const out = []; let line = ''; for (const w of t.split(' ')) { if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); } if (line) out.push(line); return out; }
const fill = (t, info, deck) => t.replace(/\{quarter\}/g, info.quarter || info.name).replace(/\{block\}/g, info.name).replace(/\{deck\}/g, String(deck));

registerMiddle('board', async (s, c) => {
  const done = midLog(s, 'board', c.info);
  const { g, info, game, tick, CX, CZ, CLIP, say } = c;
  const reg0 = regionOf(info), home = info.key === '0:0:3' || info.name === 'Weighpost', seed = info.seed >>> 0, R = new Rng(seed ^ 0x5bd1e995);
  const reg = ['lots', 'rota', 'shift', 'middling'].indexOf(reg0) >= 0 ? reg0 : 'middling';
  const H = 0.75, Y0 = 0.22, Y1 = Y0 + 2.5, F = faces(CX, CZ, H);
  const deck = R.i(info.d0, info.d1), sets = home ? BOARD_SETS.home : BOARD_SETS[reg], set = sets[(seed >>> 6) % sets.length].map((t) => fill(t, info, deck));
  const plinthT = reg === 'lots' ? ['slate', '#3a4446'] : reg === 'shift' ? ['concrete', '#b8b4a8'] : reg === 'rota' ? ['block', '#d8d0bc'] : ['terrazzo', '#d9d2c2'];
  const body = reg === 'lots' ? LC.green : reg === 'shift' ? '#3A4A52' : reg === 'rota' ? '#5a6a58' : LC.ink;
  courtRound(s, CX, CZ, reg === 'lots' ? LC.slate : reg === 'shift' ? LC.vermilion : reg === 'rota' ? '#7a8a74' : LC.green, reg === 'lots' ? '#c8c4b8' : '#e6dfcf', LC.brass);
  // ---- the plinth (a vermilion stripe in the Shift Rows), the body, the cork and slate panels, the cap and the roof
  g.mat(plinthT[0], plinthT[1]); g.box(CX - 1.15, 0, CZ - 1.15, CX + 1.15, Y0, CZ + 1.15, { bevel: 0.02, aoBottom: 0.7 });
  if (reg === 'shift') { g.mat('paint', LC.vermilion); g.box(CX - 1.155, 0.08, CZ - 1.155, CX + 1.155, 0.13, CZ + 1.155); }
  s.flush({ tier: 's', cast: true });
  s.solid(CX - 1.15, 0, CZ - 1.15, CX + 1.15, Y0, CZ + 1.15, { surf: 'stone' });
  g.mat('paint', body); g.box(CX - H, Y0, CZ - H, CX + H, Y1, CZ + H); s.flush({ tier: 's', cast: true });
  s.solid(CX - H - 0.03, Y0, CZ - H - 0.03, CX + H + 0.03, Y1, CZ + H + 0.03);
  for (const f of F) {
    g.mat('felt', LC.cork); f.box(g, -H + 0.08, 0.06, 0.95, 2.5, 0, 0.018); s.flush({ tier: 's' });
    g.mat('slate', LC.slate); f.box(g, 0.12, H - 0.08, 0.62, 2.5, 0, 0.016); s.flush({ tier: 's' });
    g.mat('cast', LC.brass, { rough: -0.3 });
    f.box(g, -H + 0.05, 0.09, 2.5, 2.53, 0, 0.025); f.box(g, -H + 0.05, 0.09, 0.92, 0.95, 0, 0.025);
    f.box(g, 0.09, H - 0.05, 2.5, 2.53, 0, 0.025); f.box(g, 0.09, H - 0.05, 0.59, 0.62, 0, 0.025);
    f.box(g, 0.07, 0.11, 0.6, 2.53, 0, 0.025); f.box(g, 0.13, H - 0.09, 0.64, 0.66, 0.016, 0.06);     // the divider and a chalk ledge
    s.flush({ tier: 's' });
  }
  g.mat('cast', LC.brass, { rough: -0.3 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(CX + sx * H - 0.04, Y0, CZ + sz * H - 0.04, CX + sx * H + 0.04, Y1, CZ + sz * H + 0.04, { bevel: 0.01 });
  s.flush({ tier: 's', cast: true });
  g.mat('paint', body); g.box(CX - H - 0.15, Y1, CZ - H - 0.15, CX + H + 0.15, Y1 + 0.12, CZ + H + 0.15, { bevel: 0.015 });
  g.at(CX, Y1 + 0.12, CZ, Math.PI / 4); g.mat('cast', reg === 'lots' ? LC.gilt : LC.brass, { rough: -0.2 }); g.lathe(0, 0, [[1.29, 0], [1.25, 0.04], [0.1, 0.42], [0.06, 0.46]], { segs: 4 }); g.pop();
  s.flush({ tier: 's', cast: true });
  await tick();
  // ---- the brass lamp: a post from the roof, a globe, and a gooseneck with a shade over every face
  const LY = Y1 + 1.05;
  g.mat('cast', LC.brass, { rough: -0.3 }); g.tube([[CX, Y1 + 0.5, CZ], [CX, LY - 0.18, CZ]], 0.035, { segs: 8 });
  g.lathe(CX, CZ, [[0.0, LY + 0.17], [0.09, LY + 0.17], [0.12, LY + 0.2], [0.05, LY + 0.3], [0.015, LY + 0.38]], { segs: 12 });
  g.lathe(CX, CZ, [[0.02, LY - 0.24], [0.09, LY - 0.2], [0.09, LY - 0.16], [0.02, LY - 0.15]], { segs: 12 });
  for (const f of F) {
    const a = [CX + f.n[0] * 0.1, Y1 + 0.55, CZ + f.n[1] * 0.1], b = [CX + f.n[0] * (H + 0.25), Y1 + 0.7, CZ + f.n[1] * (H + 0.25)], e = [CX + f.n[0] * (H + 0.42), Y1 + 0.52, CZ + f.n[1] * (H + 0.42)];
    g.mat('cast', LC.brass, { rough: -0.3 }); g.tube([a, b, e], 0.018, { segs: 6 });
    g.lathe(e[0], e[2], [[0.13, e[1] - 0.12], [0.1, e[1] - 0.05], [0.04, e[1] + 0.02]], { segs: 12 });
  }
  s.flush({ tier: 's', cast: true });
  g.mat('diffuser', LC.lamp, { emissive: 6, lamp: true }); g.ball(CX, LY, CZ, 0.17, 0.17, 0.17, { segs: 14, rings: 9 });
  for (const f of F) { const e = [CX + f.n[0] * (H + 0.42), Y1 + 0.52, CZ + f.n[1] * (H + 0.42)]; g.lathe(e[0], e[2], [[0, e[1] - 0.1], [0.11, e[1] - 0.1]], { segs: 12 }); }
  s.flush({ tier: 's' });
  // five lights: the globe, and one under each shade to light its face (the middle's budget is six)
  s.light({ at: [CX, LY, CZ], color: '#fff0d4', power: 7, range: 9, clip: CLIP, lamp: true, radius: 0.17 });
  for (const f of F) s.light({ at: [CX + f.n[0] * (H + 0.42), Y1 + 0.38, CZ + f.n[1] * (H + 0.42)], color: reg === 'shift' ? '#f4f0e8' : '#ffe8c4', power: 2.2, range: 3.4, clip: CLIP, lamp: true, radius: 0.1, nospec: true });
  await tick();
  // ---- what is pinned and chalked. A face's cork is u -0.67..0.06, v 0.95..2.5; its slate u 0.14..0.67, v 0.68..2.45.
  const span = (f, u0, u1, off) => { const a = f.P(u0, off), b = f.P(u1, off), i = f.axis === 'x' ? 0 : 1; return [Math.min(a[i], b[i]), Math.max(a[i], b[i]), f.axis === 'x' ? a[1] : a[0]]; };
  const paper = (f, u0, u1, v0, v1, col, lines) => {
    g.mat('paper', col); f.box(g, u0, u1, v0, v1, 0.018, 0.022, { faces: f.k }); g.mat('plain', '#5a6066');
    const sp = span(f, u0 + 0.03, u1 - 0.03, 0.023); scrawl(g, R, f.axis, sp[0], sp[1], v1 - 0.07, sp[2], lines || Math.max(1, Math.floor((v1 - v0 - 0.08) / 0.045)), { lh: 0.045, faces: f.k });
    g.mat('cast', R.chance(0.5) ? LC.vermilion : LC.brass); const pp = f.P((u0 + u1) / 2, 0.026); g.ball(pp[0], v1 - 0.025, pp[1], 0.012, 0.012, 0.012, { segs: 6, rings: 4 });
  };
  const chalkOn = (f, u0, u1, v, n, col) => { g.mat('plain', col || LC.chalk); const sp = span(f, u0, u1, 0.018); scrawl(g, R, f.axis, sp[0], sp[1], v, sp[2], n, { lh: 0.06, faces: f.k }); };
  const signFace = [true, reg === 'rota' || reg === 'lots' || reg === 'middling' || home, false, false];
  F.forEach((f, i) => {
    const big = i === 0;                          // the front's cork carries the region's notice as a sign
    if (big) { paper(f, -0.62, -0.32, 0.98, 1.38, LC.paper[(seed + i) % 5]); paper(f, -0.26, 0.02, 1.02, 1.42, LC.paper[(seed + i + 2) % 5]); }
    else if (i === 1 && home) { paper(f, -0.6, -0.1, 0.98, 1.36, LC.paper[1]); }
    else {
      let u = -0.66; const n = 3 + R.i(0, 2);
      for (let k = 0; k < n && u < 0.0; k++) { const w = R.f(0.17, 0.3), u1 = Math.min(0.04, u + w), v1 = R.f(1.9, 2.45), v0 = v1 - R.f(0.3, 0.5); paper(f, u, u1, v0, v1, LC.paper[(seed + k + i) % 5]); if (R.chance(0.7)) paper(f, u + 0.02, Math.min(0.04, u1 - 0.02), 1.0, v0 - R.f(0.05, 0.25), LC.paper[(seed + k + i + 3) % 5]); u = u1 + R.f(0.02, 0.06); }
    }
    // the answers on the slate beside them, and tallies in the margin
    if (!(i === 1 && signFace[1] && reg !== 'shift')) { chalkOn(f, 0.17, 0.64, 2.35, 4 + R.i(0, 3)); chalkOn(f, 0.17, 0.6, 1.62, 2 + R.i(0, 2)); }
    g.mat('plain', LC.chalk); const tp = span(f, 0.18, 0.6, 0.018); tallies(g, f.axis, tp[0], 0.72, tp[2], 6 + R.i(0, 12));
    s.flush({ tier: 'd' });
  });
  await tick();
  // ---- the region's own sheets: tonight's lots, the rota and the Question, the petition, a notice and its answer
  const day = Math.max(1, Math.min(4, (game && game.clock && game.clock.day) || 1));
  const count = (gm) => PETITION_COUNT[Math.max(1, Math.min(4, (gm.clock && gm.clock.day) || 1)) - 1] + (flag(gm, 'lovage-petition') ? 1 : 0);
  const f0 = F[0], f1 = F[1], c0 = f0.P(-0.305, 0.03), dayName = ['Wednesday', 'Thursday', 'Friday', 'Saturday'][day - 1];      // tomorrow, in Lovage's week (the visit starts on a Tuesday)
  const lots = [
    'Back room, deck ' + R.i(info.d0, info.d1) + ', ' + R.i(8, 14) + ' m²', 'A turn of the court’s light, ' + dayName, 'Shopfront, ' + (R.i(70, 110) / 10).toFixed(1) + ' m',
    'Terrace bench, deck ' + R.i(info.d0, info.d1), 'Dawn plots, Plot Lawn row ' + R.i(10, 60), 'Spare room, deck ' + R.i(info.d0, info.d1) + ', by the week',
  ].filter((x, k) => ((seed >>> k) & 1) || k < 2).slice(0, 4);
  const dk = info.d0 + (seed >>> 5) % Math.max(1, info.d1 - info.d0 - 4);
  const rota = ['Dawn: decks ' + dk + ' to ' + (dk + 2), 'First noon: ' + (dk + 3) + ' to ' + (dk + 5), 'Last noon: by age', 'Swaps at the court'];
  let spec0;
  if (reg === 'lots') spec0 = { kind: 'notice', title: 'TONIGHT’S LOTS', lines: lots.concat(['Reserve: nothing']) };
  else if (reg === 'rota') spec0 = { kind: 'board', title: 'ROTA FOR HOLLOW PLOTS', lines: rota, palette: ['#2f3a3d', '#f3e6c8', '#e8c35a'] };
  else if (reg === 'shift') spec0 = { kind: 'notice', title: 'A LONGER NIGHT', lines: ['Ten hours of noon, not twelve,', 'the Spindle open two hours more.', 'Sign here.', n0(PETITION_COUNT[day - 1] + (flag(game, 'lovage-petition') ? 1 : 0)) + ' so far.'] };
  else spec0 = { kind: 'notice', title: 'NOTICE', lines: wrap(set[0], 30).slice(0, 5) };
  sign(s, spec0, c0[0], 1.98, c0[1], { face: f0.k, w: 0.66, h: 0.92 });
  if (signFace[1]) {
    if (home) { const p = f1.P(-0.305, 0.03); sign(s, { kind: 'notice', title: 'ANSWERING BOARD RULES', lines: ['Pin your notice.', 'Answer in chalk.', 'No answering an answer', 'more than twice.', 'Tallies in the margin, honestly.'] }, p[0], 1.95, p[1], { face: f1.k, w: 0.66, h: 0.92 }); }
    else {
      const p = f1.P(0.395, 0.02), lines = reg === 'rota' ? wrap(QUESTION, 17) : reg === 'lots' ? ['The court’s light,', dayName + ', six to eight.', 'Bid jointly.', 'Pledges:'] : wrap(set[2].replace(/^[^"]*"/, '').replace(/"$/, ''), 17).slice(0, 6);
      sign(s, { kind: 'chalk', title: reg === 'rota' ? 'THE QUESTION' : reg === 'lots' ? 'JOINT BID' : 'ANSWERED', lines }, p[0], 1.72, p[1], { face: f1.k, w: 0.5, h: 1.25 });
    }
  }
  { const pp = [CX, CZ + 1.155]; sign(s, { kind: 'plate', text: 'THE ANSWERING BOARD', lines: [info.name + ' Court'] }, pp[0], 0.11, pp[1], { face: 'Z', w: 0.62, h: 0.15 }); }
  // the shift's petition sheet under the notice, its names, and the player's line when signed
  if (reg === 'shift') { g.mat('paper', '#f6f2e6'); f0.box(g, -0.62, 0.02, 0.98, 1.44, 0.03, 0.034, { faces: f0.k }); g.mat('plain', '#2a3a6a'); const sp = span(f0, -0.6, 0.0, 0.035); scrawl(g, R, f0.axis, sp[0], sp[1], 1.38, sp[2], 7, { lh: 0.05, faces: f0.k }); s.flush({ tier: 'd' }); }
  await tick();
  // pieces that appear when the player acts, and stay for the visit
  const at = (f, u, off, y) => { const p = f.P(u, off); return [p[0], y, p[1]]; };
  const mk = (o, fn, k) => piece(s, o[0], o[1], o[2], (G) => fn(G, (x, y, z) => [x - o[0], y - o[1], z - o[2]]), { radius: 0.5, hidden: !flag(game, k) });
  const strokeOn = (G, rel, f, u0, u1, v, n, col, off) => { G.mat('plain', col); const sp = span(f, u0, u1, off); const RR = new Rng(seed ^ 77); for (let k = 0; k < n; k++) { let u = sp[0]; while (u < sp[1] - 0.04) { const l = RR.f(0.02, 0.07), h = RR.f(0.012, 0.028), a = f.axis === 'x' ? rel(u, v - k * 0.06, sp[2] - 0.003) : rel(sp[2] - 0.003, v - k * 0.06, u), b = f.axis === 'x' ? rel(u + l, v - k * 0.06 + h, sp[2] + 0.003) : rel(sp[2] + 0.003, v - k * 0.06 + h, u + l); G.box(Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); u += l + RR.f(0.01, 0.03); } } };
  const kChalk = 'lovage-chalk:' + info.key, kPledge = 'lovage-pledge:' + info.key;
  const chalkPiece = mk(at(F[2], 0.4, 0.02, 1.2), (G, rel) => { strokeOn(G, rel, F[2], 0.17, 0.62, 1.3, 2, '#f2e6a0', 0.019); G.mat('plain', '#f2e6a0'); const a = rel(...at(F[2], 0.17, 0.019, 1.15)), b = rel(...at(F[2], 0.62, 0.021, 1.162)); G.box(Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }, kChalk);
  const signPiece = reg === 'shift' ? piece(s, ...at(f0, -0.3, 0.035, 1.0), (G) => { const o = at(f0, -0.3, 0.035, 1.0); strokeOn(G, (x, y, z) => [x - o[0], y - o[1], z - o[2]], f0, -0.58, -0.08, 1.03, 1, '#1e3a8a', 0.036); }, { radius: 0.5, hidden: !(game.flags && game.flags['lovage-petition'] === info.key) }) : null;
  const pledgePiece = reg === 'lots' ? mk(at(f1, 0.4, 0.02, 1.0), (G, rel) => { G.mat('plain', '#f2e6a0'); const o = at(f1, 0.4, 0.02, 1.0); const sp = span(f1, 0.5, 0.56, 0.019); void o; const a = f1.axis === 'x' ? rel(sp[0], 0.98, sp[2] - 0.003) : rel(sp[2] - 0.003, 0.98, sp[0]), b = f1.axis === 'x' ? rel(sp[0] + 0.008, 1.06, sp[2] + 0.003) : rel(sp[2] + 0.003, 1.06, sp[0] + 0.008); G.box(Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }, kPledge) : null;
  if (reg === 'lots') { g.mat('plain', LC.chalk); const sp = span(f1, 0.18, 0.6, 0.018); tallies(g, f1.axis, sp[0], 0.98, sp[2], 11); s.flush({ tier: 'd' }); }
  await tick();
  // ---- use: read the board (every region), chalk an answer, the region's own act, count the tallies
  const io = (f, u, d) => { const p = f.P(u, d === undefined ? 1.05 : d); return { x: p[0], y: 1.4, z: p[1] }; };
  const head = BOARD_HEAD[reg];
  const extra = reg === 'lots' ? ['Tonight\u2019s lots of ' + info.name + ': ' + lots.join('; ') + '. Reserve: nothing.', pickOf(LOTS_FOOT, seed, 3)]
    : reg === 'rota' ? ['The rota: ' + rota.join('. ') + '.'] : reg === 'shift' ? [] : [];
  s.interact(Object.assign(io(f0, -0.3), { radius: 1.0, prompt: 'Read the answering board', onUse: (gm) => {
    const ln = [head[1]].concat(extra, [set[0], set[1], set[2]]);
    if (reg === 'shift') ln.splice(1, 0, PETITION + ' ' + n0(count(gm)) + ' so far.');
    return say(head[0], ln)(gm);
  } }));
  s.interact(Object.assign(io(F[2], 0.35), { radius: 1.0, prompt: 'Chalk an answer', onUse: (gm) => {
    if (flag(gm, kChalk)) return toast(gm, pickOf(CHALK_AGAIN, seed, 4));
    setFlag(gm, kChalk); if (chalkPiece) chalkPiece.hide(false); sfx(gm, 'chalk', s.frame, ...at(F[2], 0.4, 0.05, 1.3));
    toast(gm, pickOf(CHALK, seed, 2));
  } }));
  if (reg === 'shift') {
    s.interact(Object.assign(io(f0, 0.4), { radius: 0.9, prompt: 'Sign the Longer Night', onUse: (gm) => {
      find(gm, 'short-night');
      if (gm.flags && gm.flags['lovage-petition']) return toast(gm, pickOf(PETITION_AGAIN, seed, 5).replace('{n}', n0(count(gm))));
      setFlag(gm, 'lovage-petition', info.key); if (signPiece) signPiece.hide(false); sfx(gm, 'chalk', s.frame, c0[0], 1.1, c0[1]);
      toast(gm, pickOf(PETITION_SIGN, seed, 6).replace('{n}', n0(count(gm))));
    } }));
    s.interact(Object.assign(io(f1, 0), { radius: 1.0, prompt: home ? 'Read the board\u2019s rules' : 'Read the night side\u2019s notes', onUse: (gm) => {
      find(gm, 'short-night');
      return say(home ? 'The Weighpost answering board' : 'The answering board', home ? ['"Pin your notice. Answer in chalk. No answering an answer more than twice. Tallies in the margin, honestly."', 'Somebody has answered the rules. Twice.', pickOf(NIGHT_MORE, seed, 7)] : [pickOf(NIGHT_MORE, seed, 7), pickOf(NIGHT_MORE, seed, 9) === pickOf(NIGHT_MORE, seed, 7) ? NIGHT_MORE[(seed + 1) % NIGHT_MORE.length] : pickOf(NIGHT_MORE, seed, 9)])(gm);
    } }));
  } else if (reg === 'rota') {
    s.interact(Object.assign(io(f1, 0.3), { radius: 1.0, prompt: 'Read the Question slate', onUse: (gm) => { find(gm, 'the-question'); custom(gm, 'The Allotment Question'); return say('The Question', ['"' + QUESTION + '"', pickOf(QUESTION_MORE, seed, 5)])(gm); } }));
  } else if (reg === 'lots') {
    s.interact(Object.assign(io(f1, 0.3), { radius: 1.0, prompt: 'Pledge to the joint bid', onUse: (gm) => {
      custom(gm, 'Bid jointly');
      if (flag(gm, kPledge)) return toast(gm, pickOf(PLEDGE_AGAIN, seed, 5));
      setFlag(gm, kPledge); if (pledgePiece) pledgePiece.hide(false); sfx(gm, 'chalk', s.frame, ...at(f1, 0.4, 0.05, 1.0));
      toast(gm, pickOf(PLEDGE, seed, 6));
    } }));
  } else {
    s.interact(Object.assign(io(f1, 0.3), { radius: 1.0, prompt: 'Read the answers', onUse: (gm) => say('The answering board', [set[2], 'Under it, a second answer, and under that a line drawn across, which is how a Lovage answer ends.'])(gm) }));
  }
  const tl = [R.i(30, 220), R.i(20, 200), R.i(1, 40)];
  const TALLY = [
    'The margin tally: "Should the court\u2019s lamps go down at ten. Yes ' + tl[0] + ' \u00b7 No ' + tl[1] + ' \u00b7 Ask again ' + tl[2] + '."',
    'In the margin: "Tub tree for the court. Yes ' + tl[0] + ' \u00b7 No ' + tl[1] + ' \u00b7 A plum ' + tl[2] + '." Somebody always writes a plum.',
    'Tallies in the margin, honestly: "Friday dish better than last Friday: ' + tl[0] + '. Worse: ' + tl[1] + '. The same, it is always the same: ' + tl[2] + '."',
    'A tally in the margin: "Who had the ladder. Seen it: ' + tl[0] + '. Had it: ' + tl[2] + '." The second column is short and suspicious.',
  ];
  s.interact(Object.assign(io(F[3], 0.35), { radius: 1.0, prompt: 'Count the tallies', onUse: (gm) => toast(gm, pickOf(TALLY, seed, 8)) }));
  // ---- seats and people: benches on the diagonals facing the board, readers at every face, talk on one side
  const wood = reg === 'lots' ? '#5a4632' : reg === 'shift' ? '#8a8a80' : '#a8794f', metal = reg === 'shift' ? LC.vermilion : reg === 'lots' ? LC.green : LC.ink;
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; bench(s, CX + Math.sin(a) * 3.4, CZ + Math.cos(a) * 3.4, a + Math.PI, { tags: ['court', 'board'], w: 1.8, wood, metal }); }
  F.forEach((f, i) => { const p = f.P(i % 2 ? 0.3 : -0.3, 0.95); s.spot('stand', p[0], 0, p[1], f.yaw + Math.PI, { tags: ['read', 'board', 'court'] }); });
  { const gx = CX + 4.3, gz = CZ - 0.4; for (let k = 0; k < 3; k++) { const t = k / 3 * Math.PI * 2 + 0.3, px = gx + Math.cos(t) * 0.55, pz = gz + Math.sin(t) * 0.55; s.spot('chat', px, 0, pz, Math.atan2(gx - px, gz - pz), { tags: ['court', 'board', reg] }); } }
  if (reg !== 'lots') { const gx = CX - 4.3, gz = CZ + 0.5; for (let k = 0; k < 3; k++) { const t = k / 3 * Math.PI * 2, px = gx + Math.cos(t) * 0.6, pz = gz + Math.sin(t) * 0.6; s.spot('play', px, 0, pz, Math.atan2(gx - px, gz - pz), { tags: ['kids', 'court'] }); } }
  prop(s, 'lovage.mid-chalkbox', ...((p) => [p[0], 0.665, p[1]])(F[2].P(0.5, 0.04)), F[2].yaw, {}, { noCollide: true });
  done();
  await tick();
});

export const place = { id: 'lovage-middles-board', name: 'Lovage: the answering board', order: 3, always: true, build() {} };
