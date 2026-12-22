// What the Din plays (lm_horns.js wires it): the band live in real pitches by the hour and the day, the street's bed
// by zone, and the three set pieces: the Bellow at ten (sloe.bellow, sloe.horns.bellow), taking the box to conduct
// eight bars (sloe.horns.conducted), and running a trombone's slide with the rod (sloe.horns.slide).
import { COND, GANTRY, LONGHORNS } from './lm_horns_parts.js';
import { BELLOW, CONDUCT, SLIDE, SCORES_CARD } from './lm_horns_words.js';
import { PI, say, toast, choose, sfx, find, custom, flag, hours, dayNo, dayName, within, zoneBed, bandPlayer, roll } from './lm_horns_kit.js';
import { SLIDE_SPOT } from './lm_horns_band.js';

const wait = (ms) => new Promise((res) => setTimeout(res, ms));
const ALL = ['heralds', 'trombones', 'longhorns', 'tubas'];
export const ZONES = ['sloe-horns', 'sloe-horns-doors', 'sloe-horns-lock1', 'sloe-horns-lock2', 'sloe-horns-stalls', 'sloe-horns-scores', 'sloe-horns-gantry'];

// the band's hours: 'band' Friday 20:00 to 01:00, 'tuning' Thursday 19:00 to 20:00, 'small' any evening 17:00 to 23:00
export function bandMode(game) {
  const h = hours(game), d = dayName(game);
  const fri = (d === 'Friday' && h >= 20) || (d === 'Saturday' && h < 1);
  if (fri) return 'band';
  if (d === 'Thursday' && within(h, 19, 20)) return 'tuning';
  if (within(h, 17, 23)) return 'small';
  return null;
}
export function bellowNight(game) { return dayName(game) === 'Friday' && within(hours(game), 20, 22.02); }

export function setupPlay(ctx) {
  const { game } = ctx;
  ctx.wanderer = 0; ctx.loud = false; ctx.mode = null; ctx.baffles = ctx.baffles || [];
  ctx.cracked = () => !!(game.flags && game.flags['sloe.horns.cracked'] && !game.flags['sloe.mouthpiece']);
  ctx.scoreLines = () => {
    const L = SCORES_CARD.slice(1);
    if (ctx.cracked()) L[3] = '*CONDUCTOR 2';
    if (ctx.wanderer) L.push('*WANDERER ' + ctx.wanderer);
    return L;
  };
  ctx.rescore = () => { if (ctx.scores) ctx.scores.write(SCORES_CARD[0], ctx.scoreLines()); };
  ctx.bellowPrompt = (gm) => (ctx.mode === 'bellow' ? 'Hold on to something' : bellowNight(gm) ? BELLOW.wait : 'Look at the mouthpiece');
  ctx.askBellow = async (gm) => {
    if (ctx.mode === 'bellow') return;
    if (!bellowNight(gm)) {
      if (gm.flags && gm.flags['sloe.horns.bellow']) return say(gm, 'The Bellow', ['The mouthpiece sits in a felt cup on a brass post. Three players climb up here on Fridays at ten: one to blow and two to hold on.', ctx.cracked() ? 'There is a hairline crack across the cup. You can see the buzz in it.' : 'It is new bronze, turned slow, and it shines like a coin.']);
      return say(gm, 'The Bellow', BELLOW.notTonight);
    }
    const ok = await choose(gm, 'The Bellow', 'It is Friday. The Bellow plays at ten. Wait for it here?', [{ label: 'Wait for the Bellow', value: true }, { label: 'Not yet', value: false }]);
    if (!ok) return;
    if (gm.clock && hours(gm) < 21.95 && gm.clock.set) gm.clock.set(dayNo(gm), 21.955);
    if (gm.player) gm.player.place(ctx.f, 108, 0, 2.2, PI / 2, 0.2);
  };
}

// ---------------------------------------------------------------------------------------------------------------
// the bed by zone, and the band live
// ---------------------------------------------------------------------------------------------------------------
export function startPlay(ctx) {
  const { game, s, f } = ctx;
  const crowd = (n, lp, level) => ({ kind: 'crowd', far: 'hall', n, lp, level });
  const beds = {
    corridor: { bed: 'quiet', room: 'felt', sound: { own: true, tunes: 0, crowd: 0.1, talk: 0, level: 0.5, bright: -0.6, add: [crowd(40, 240, 0.35)] } },
    lock1: { bed: 'quiet', room: 'felt', sound: { own: true, tunes: 0, crowd: 0.1, talk: 0, level: 0.55, bright: -0.5, add: [crowd(60, 480, 0.5)] } },
    lock2: { bed: 'shop', room: 'felt', sound: { own: true, tunes: 0, crowd: 0.2, talk: 0.1, level: 0.7, bright: -0.3, add: [crowd(80, 1100, 0.7)] } },
    day: { bed: 'arcade', room: 'hall', sound: { tunes: 0, crowd: 1.0, talk: 1.1, level: 1.0, bright: 0.1, add: [{ kind: 'sfx', names: ['laugh', 'cup', 'coin', 'knock'], perSecond: 0.35 }] } },
    night: { bed: 'feast', room: 'hall', sound: { own: true, tunes: 0, crowd: 1.5, talk: 1.4, level: 1.1, bright: 0.2, add: [{ kind: 'sfx', names: ['laugh', 'cheer', 'cup', 'plate'], perSecond: 0.6 }] } },
    loud: { bed: 'feast', room: 'hall', sound: { own: true, tunes: 0, crowd: 1.9, talk: 1.7, level: 1.3, bright: 0.3, add: [{ kind: 'sfx', names: ['cheer', 'laugh', 'applause', 'drum-tap'], perSecond: 0.9 }] } },
    late: { bed: 'arcade', room: 'hall', sound: { tunes: 0, crowd: 0.35, talk: 0.4, level: 0.6, bright: -0.1 } },
    hush: { bed: 'feast', room: 'hall', sound: { own: true, tunes: 0, crowd: 0.35, talk: 0.15, level: 0.5, bright: -0.2 } },
    none: { bed: 'quiet', room: 'hall', sound: { own: true, tunes: 0, crowd: 0, talk: 0, level: 0.15, bright: -0.8 } },
    wool: { bed: 'quiet', room: 'felt', sound: { own: true, tunes: 0, crowd: 0.6, talk: 0.2, level: 0.5, bright: -1 } },
  };
  ctx.bed = zoneBed(s, game, 'sloe-horns', ZONES, beds, (gm, z) => {
    if (z.id === 'sloe-horns-doors') return 'corridor';
    if (z.id === 'sloe-horns-lock1') return 'lock1';
    if (z.id === 'sloe-horns-lock2') return 'lock2';
    if (ctx.wool) return 'wool';
    const h = hours(gm), m = bandMode(gm);
    if (within(h, 3, 4)) return 'late';
    if (ctx.loud && m) return 'loud';
    if (m === 'band') return 'night';
    if (within(h, 17, 1)) return 'night';
    if (within(h, 1, 7)) return 'late';
    return 'day';
  });
  // the band: positions of the sections
  const posOf = (sec) => sec === 'heralds' ? [COND.x + 4.4, 2.2, 0] : sec === 'trombones' ? [COND.x + 7.4, 1.6, 0] : sec === 'tubas' ? [COND.x + 11, 1.0, 0] : [(LONGHORNS[0] + LONGHORNS[3]) / 2, 4.6, 0];
  const band = bandPlayer(game, f, posOf);
  ctx.band = band;
  let T = 0, nextAt = 0, bar = 0, lastMode = null, lastDay = dayNo(game);
  s.every((dt, gm) => {
    T += dt;
    if (dayNo(gm) !== lastDay) { lastDay = dayNo(gm); ctx.loud = false; }
    if (!gm.player || gm.player.frame !== f) return;
    tickBellow(ctx, gm, dt);
    if (ctx.mode) { nextAt = Math.max(nextAt, T); return; }
    const m = bandMode(gm);
    if (m !== lastMode) { lastMode = m; bar = 0; nextAt = T + 0.4; if (m === 'tuning') toast(gm, 'Thursday, seven: the band is tuning. Forty horns, each finding its note in the wrong order.', 'info', 5); }
    if (!m) return;
    const h = hours(gm);
    // a small band plays a while and stops a while: eight bars in every twenty minutes of the clock
    if (m === 'small' && ((h * 60) % 20) > 9) { nextAt = Math.max(nextAt, T); return; }
    if (nextAt < T - 0.5) nextAt = T + 0.1;
    if (T < nextAt - 0.3) return;
    const phrase = Math.floor(bar / 8) % 4, woolK = ctx.wool ? 0.3 : 1;
    let secs, o = { delay: Math.max(0, nextAt - T) };
    if (m === 'tuning') { secs = [ALL[bar % 4]]; o.detune = Math.max(0.15, 1.6 - bar * 0.05); o.vol = 0.55 * woolK; }
    else if (m === 'small') { secs = phrase % 2 ? ['heralds', 'tubas'] : ['tubas', 'trombones']; o.vol = 0.6 * woolK; }
    else { secs = phrase === 0 ? ['tubas', 'longhorns'] : phrase === 1 ? ['tubas', 'longhorns', 'trombones'] : ALL; o.vol = (ctx.loud ? 1.25 : 0.95) * woolK; o.chorus = phrase >= 2; }
    if (m === 'band' && (bar % 4) === 0) sfx(gm, 'drum-tap', f, COND.x + 9.4, 0.6, 4.4, { vol: 0.5 * woolK });
    nextAt += band.playBar(bar, secs, o); bar++;
  });
  // the street's own loops: the stalls' kitchens, the people on the galleries
  s.loop('murmur', 60, 2, 0, { vol: 0.5, radius: 40 });
  s.loop('kitchen', 11.5, 1.2, -9.4, { vol: 0.35, radius: 8 });
  s.loop('sizzle', 39.5, 1.2, 9.4, { vol: 0.3, radius: 7 });
  s.loop('steam', 18.5, 1.2, -9.4, { vol: 0.25, radius: 6 });
  s.loop('murmur', 70, 8, 10, { vol: 0.3, radius: 18 });
  s.loop('murmur', 70, 8, -10, { vol: 0.3, radius: 18 });
}

// ---------------------------------------------------------------------------------------------------------------
// The Bellow at ten
// ---------------------------------------------------------------------------------------------------------------
const B = { day: -1, phase: null, t: 0, shook: 0 };
function tickBellow(ctx, gm, dt) {
  const h = hours(gm);
  if (ctx.bung) ctx.bung.hide(dayName(gm) === 'Friday' && h >= 19 || dayName(gm) === 'Saturday' && h < 1);
  if (dayName(gm) === 'Friday' && within(h, 21.966, 22.1) && B.day !== dayNo(gm) && !ctx.mode && !gm.busy) { B.day = dayNo(gm); runBellow(ctx, gm); }
  if (B.phase === 'note') {
    B.t += dt;
    const k = Math.min(1, B.t / 1.5) * Math.max(0, Math.min(1, (11 - B.t) / 1.5));
    ctx.baffles.forEach((m, i) => roll(m, k * 0.012 * Math.sin(B.t * (17 + i * 1.3) + i)));
    const p = gm.player, d = k * 0.0018 * Math.sin(B.t * 41);
    if (p) { p.pitch += d - B.shook; B.shook = d; }
  }
}
export async function runBellow(ctx, gm) {
  const { f } = ctx, A = gm.audio, cracked = !(gm.flags && gm.flags['sloe.mouthpiece']);
  ctx.mode = 'bellow'; B.phase = 'hush'; B.t = 0; B.shook = 0;
  const alive = () => !ctx.dead;
  try {
    ctx.bed.force('hush', 1.5);
    sfx(gm, 'drum-tap', f, COND.x, 1.2, 0, { vol: 0.8 });
    toast(gm, BELLOW.hush, 'info', 4.5);
    await wait(3000); if (!alive()) return;
    toast(gm, BELLOW.climb, 'info', 4);
    for (let i = 0; i < 3; i++) sfx(gm, 'knock', f, GANTRY.x0 - 3 + i * 1.2, 1.0 + i * 0.6, 0, { vol: 0.4 });
    await wait(3500); if (!alive()) return;
    // the note: E at 41 Hz and the octave under it, lower than anything else in the drum, eleven seconds
    ctx.bed.force('none', 0.6);
    if (A && A.duck) A.duck(0.8, 12);
    const at = () => gm.toListener(f, GANTRY.bellX, GANTRY.bellY, 0);
    if (A && A.horn) {
      A.horn(28, { pos: at, vol: 1.6, length: 6, kind: 'horn', radius: 30, send: 1 });
      A.horn(28, { pos: at, vol: 1.6, length: 5.5, kind: 'horn', delay: 5.5, radius: 30, send: 1 });
      A.horn(40, { pos: at, vol: 0.7, length: 6, kind: 'horn', radius: 30 });
      A.horn(40, { pos: at, vol: 0.7, length: 5, kind: 'horn', delay: 5.5, radius: 30 });
      if (cracked) { A.horn(40.45, { pos: at, vol: 0.4, length: 6, kind: 'reed', radius: 20 }); A.horn(40.45, { pos: at, vol: 0.4, length: 5, kind: 'reed', delay: 5.5, radius: 20 }); }
    }
    B.phase = 'note'; B.t = 0;
    toast(gm, BELLOW.note, 'info', 3);
    await wait(11000);
    B.phase = 'roar'; ctx.baffles.forEach((m) => roll(m, 0)); if (gm.player) gm.player.pitch -= B.shook; B.shook = 0;
    if (!alive()) return;
    sfx(gm, 'cheer', f, 60, 2, 0, { vol: 1 }); sfx(gm, 'applause', f, 40, 2, 3, { vol: 0.9 }); sfx(gm, 'cheer', f, 90, 6, -9, { vol: 0.8 });
    ctx.bed.force(ctx.loud ? 'loud' : 'night', 0.4);
    toast(gm, BELLOW.roar, 'gain', 8);
    flag(gm, 'sloe.bellow'); flag(gm, 'sloe.horns.bellow'); custom(gm, 'The mouthpiece');
    await wait(4000); if (!alive()) return;
    if (cracked) { flag(gm, 'sloe.horns.cracked'); toast(gm, BELLOW.cracked, 'info', 7); }
    else toast(gm, BELLOW.turned, 'info', 6);
    ctx.rescore();
  } finally {
    B.phase = null; ctx.mode = null; if (ctx.bed) ctx.bed.release(2);
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Take the box: conduct eight bars
// ---------------------------------------------------------------------------------------------------------------
export async function conduct(ctx, gm) {
  const { f } = ctx, p = gm.player;
  if (ctx.mode) return;
  if (!bandMode(gm)) return say(gm, 'The box', ['The box is empty and so are the chairs. The band plays every evening from 17:00, and on Fridays it is all forty.']);
  ctx.mode = 'conduct';
  const was = { x: p.pos.x, y: p.pos.y, z: p.pos.z, yaw: p.yaw };
  p.locked = true;
  try {
    p.place(f, COND.x, COND.h, COND.z, PI / 2, -0.05);
    await say(gm, 'Nkosi', CONDUCT.intro);
    const band = ctx.band, picks = [];
    let start = performance.now() / 1000 + 0.3, endAt = start;
    for (let i = 0; i < 8; i++) {
      const v = await choose(gm, 'The box', 'Bar ' + (i + 1) + ' of eight. Who comes in?', CONDUCT.sections);
      if (!v) break;
      picks.push(v);
      const now = performance.now() / 1000; if (endAt < now) endAt = now + 0.1;
      const secs = v === 'all' || v === 'louder' ? ALL : v === 'cut' ? [] : [v];
      if (v === 'louder') { ctx.loud = true; sfx(gm, 'cheer', f, 60, 6, 9, { vol: 0.6 }); }
      if (secs.length) band.playBar(i, secs, { delay: endAt - now, vol: v === 'louder' ? 1.45 : 1.05, chorus: v === 'all' || v === 'louder' });
      else sfx(gm, 'drum-tap', f, COND.x + 9.4, 0.6, 4.4, { vol: 0.3 });
      endAt += band.barLen;
      const lead = endAt - band.barLen * 0.35 - performance.now() / 1000;
      if (lead > 0) await wait(lead * 1000);
    }
    const left = endAt - performance.now() / 1000; if (left > 0) await wait(left * 1000);
    if (!picks.length) { toast(gm, 'You hand the stick back. Nkosi takes it as if it had never left.'); return; }
    // the score chairs: variety, an ending, and the nerve to leave a bar empty
    const kinds = new Set(picks.filter((v) => v !== 'cut')).size, last = picks[picks.length - 1];
    let pts = kinds + (last === 'all' || last === 'louder' ? 2 : 0) + (picks.includes('cut') && picks.filter((v) => v === 'cut').length <= 2 ? 1 : 0) + (picks.length === 8 ? 1 : -2);
    const n = pts >= 8 ? 8 : pts >= 6 ? 6 : pts >= 4 ? 4 : 2;
    ctx.wanderer = n; ctx.rescore();
    sfx(gm, n >= 6 ? 'cheer' : 'applause', f, COND.x + 10, 2, 0, { vol: 0.8 });
    toast(gm, CONDUCT.verdicts[n / 2 - 1], n >= 6 ? 'gain' : 'info', 8);
    flag(gm, 'sloe.horns.conducted');
  } finally {
    p.locked = false; ctx.mode = null;
    void was;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Take the rod: run a trombone's slide for its player, the call chalked on the card
// ---------------------------------------------------------------------------------------------------------------
const CALL = [1, 4, 2, 6];
export async function runSlide(ctx, gm) {
  const { f } = ctx, p = gm.player, S = SLIDE_SPOT;
  if (ctx.mode) return;
  ctx.mode = 'slide'; p.locked = true;
  try {
    p.place(f, S.x - Math.sin(S.yaw) * 0.6, 0, S.z - Math.cos(S.yaw) * 0.6, S.yaw + PI / 2, -0.1);
    await say(gm, 'The rod', [SLIDE.intro]);
    const pos = () => gm.toListener(f, S.px, 1.5, S.pz), got = [];
    let prev = 58;
    for (let i = 0; i < 4; i++) {
      const v = await choose(gm, 'The rod', 'Note ' + (i + 1) + ' of the call. Where do you put the slide?', [1, 2, 3, 4, 5, 6, 7].map((k) => ({ label: 'Position ' + k, sub: (1.35 + (k - 1) * 0.175).toFixed(2) + ' m out', value: k })));
      if (!v) break;
      got.push(v);
      const m = 58 - (v - 1);
      if (gm.audio && gm.audio.horn) gm.audio.horn(m, { pos, vol: 1.1, length: 1.1, kind: 'slide', from: prev - m, glide: 0.12, radius: 5 });
      prev = m;
      await wait(900);
    }
    if (got.length < 4) { toast(gm, 'You hand back the rod. The runner takes it with a nod and runs the call herself.'); return; }
    const good = got.every((v, i) => v === CALL[i]);
    find(gm, 'sloe-slide-reach');
    if (good) { flag(gm, 'sloe.horns.slide'); toast(gm, SLIDE.good, 'gain', 7); }
    else toast(gm, SLIDE.bad, 'info', 7);
  } finally { p.locked = false; ctx.mode = null; }
}
