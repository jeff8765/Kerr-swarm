// story.js: Sloe's three nights (content/drums/sloe.md sections 8 and 9). This place adds everything at start-up: the
// journal's threads, the cast's conversations, the Slate at the station, the stair to 20·7 in Rowanfall's lobby and the
// knock at 352·9 in Old Rakes, and a slow watch that starts the scenes nobody has to ask for (the first meal, the count,
// the naming, the fourth morning) and moves the threads along when a landmark sets its flag. The words are in
// story_words.js and the conversations in story_station.js, story_home.js, story_aud.js, story_down.js, story_hush.js.
import { planCell } from '../../city/plan.js';
import { orient } from '../../city/lots.js';
import { THREADS, NUDGES, SLATE_LINES } from './story_words.js';
import { NARR, F, has, day, hr, inHome, cellHere, regionHere, cameFrom, narrate } from './story_kit.js';
import { TALK_FEMKE, counter, buildSlate, slateTick } from './story_station.js';
import { LUNCH_LOUD, LUNCH_QUIET, FLAT_FIRST, FLAT_REPLY, NAMING, fourthMorning, wakeTitle, wantsFive } from './story_home.js';
import { TALK_AUD, AUD_FLAT, AUD_FLAT_AGAIN } from './story_aud.js';
import { TALK_GORAN, TALK_NKOSI } from './story_down.js';
import { TALK_YRSA, TALK_DILYS, COUNT, countReady } from './story_hush.js';

const HUSH = '17:-7:8', OLD_RAKES = { L: 54, i: 0, j: 3 }, ROLLERS = { L: 6, i: 0, j: 3 };
const err = (e) => console.error('[sloe-story] ' + (e && e.stack ? e.stack : e));
const wait = (s) => new Promise((res) => setTimeout(res, Math.max(0, s) * 1000));
const zp = (g) => (g.zone && g.zone.place) || '';
const J = (g) => g.journal || null;
async function fade(g, on, s) { if (g.ui && g.ui.fade) { try { await g.ui.fade(on, s); } catch (e) { err(e); } } }
function toast(g, text, dur) { if (g.ui && g.ui.toast) g.ui.toast(text, { kind: 'info', dur: dur || 7 }); }
function step(g, id, i) { const j = J(g); if (j) j.step(id, i); }

// ---------------------------------------------------------------------------------------------------- 20·7
async function flat(g) {
  const Fl = F(g), S = g.story; if (!S || g.busy) return;
  if (day(g) >= 4) { await fourthMorning(g); return; }
  if (!Fl['sloe.home']) { await S.scene(FLAT_FIRST, 'you'); if (!Fl['sloe.wroteFlat'] && has(g, 'sloe-lent-slate')) await S.scene(FLAT_REPLY, 'you'); }
  if (!g.ui || !g.ui.choose) return;
  const h = hr(g), five = wantsFive(g), sat = day(g) === 3;
  const opts = [];
  if (five) opts.push({ label: 'Sleep until five, for the Pump Hall', value: 5 });
  opts.push({ label: h >= 19 || h < 5 ? (sat ? 'Sleep. Your third night.' : 'Sleep until the lamps come up') : 'Sleep through to tomorrow', value: 6.5 });
  if (h >= 6 && h < 21) opts.push({ label: 'Sit by the window an hour, and watch the grove', value: 'sit' });
  opts.push({ label: 'Go back down', value: null });
  let v = null;
  try { v = await g.ui.choose('20·7', h >= 19 || h < 5 ? 'The grove from above, lamps down to amber. Somebody on the terrace says goodnight, out loud, and somebody answers.' : 'The grove from above. Nine birches and a yew, the grit raked in rings.', opts); } catch (e) { err(e); }
  if (v === 'sit') { g.busy++; try { await fade(g, true, 0.8); g.clock.minutes += 60; g.events.emit('clock:jump'); await wait(0.4); await fade(g, false, 0.9); toast(g, 'An hour by the window. A raker crossed the grove once, rake on her shoulder, and did not look up.'); } finally { g.busy--; } return; }
  if (typeof v === 'number') await sleep(g, v);
}
async function sleep(g, to) {
  g.busy++;
  try {
    if (g.player && g.player.seat && g.player.stand) g.player.stand();
    await fade(g, true, 1.2);
    try { g.clock.skipTo(to); } catch (e) { err(e); }
    F(g).slept = day(g);
    await wait(0.6);
    const t = wakeTitle(day(g), hr(g)); if (g.ui && g.ui.banner) g.ui.banner(t[0], t[1]);
    await fade(g, false, 1.6);
    if (g.saveGame) g.saveGame();
  } catch (e) { err(e); } finally { g.busy--; }
  if (day(g) >= 4) await fourthMorning(g);
}

// ---------------------------------------------------------------------------------------------------- 352·9
async function knock(g) {
  const S = g.story, Fl = F(g), d = day(g), h = hr(g); if (!S || g.busy) return;
  if (d !== 3) {
    await S.scene([{ s: NARR, t: 'A lemon in a bowl outside the door, and a slate on a hook: NOT NOW, in chalk gone grey. Nobody answers. Inside, faintly, a voice is reading something aloud to itself.' }], 'you');
    return;
  }
  if (h < 9.5) { await S.scene([{ s: NARR, t: Fl['sloe.invited'] ? 'Too early. Her slate said ten. Through the door somebody is telling a lemon tree about the weather.' : 'Too early for anybody. Through the door somebody is telling a lemon tree about the weather.' }], 'you'); return; }
  if (h >= 13.5 && !Fl['sloe.flat']) { await S.scene([{ s: NARR, t: 'The slate on the hook has been wiped and chalked again: GONE TO SEE THEM COUNT. It is the first new thing written on it in thirty years.' }], 'you'); return; }
  if (Fl['sloe.flat']) { await S.scene(h >= 13.5 ? [{ s: NARR, t: 'GONE TO SEE THEM COUNT, on the hook. The lemon is still in its bowl.' }] : AUD_FLAT_AGAIN, 'aud'); return; }
  await S.scene(AUD_FLAT, 'aud');
}

// ---------------------------------------------------------------------------------------------------- the lobbies
function lobbyAt(game, cell, fn) {
  try {
    const p = planCell(cell.L, cell.i, cell.j), lot = p && p.lots.find((l) => l.kind === 'lobby');
    const f = game.city && game.city.frame ? game.city.frame(cell.L) : null;
    if (!lot || !f) return;
    fn(f, orient(lot));
  } catch (e) { err(e); }
}
function lobbies(game) {
  const H = game.city && game.city.HOME ? game.city.HOME : { L: 0, i: 0, j: 3 };
  lobbyAt(game, H, (f, o) => {
    const q = o.P(0.9, o.D * 0.55 - 1.45);
    game.world.addInteract({ frame: f, x: q[0], y: 1.4, z: q[1], radius: 1.05, priority: 0.2, kind: 'use',
      prompt: (g) => (day(g) >= 4 ? 'Up the stair to 20·7, the fourth morning' : F(g)['sloe.home'] ? 'Up the stair to 20·7' : 'Up the stair to deck twenty, flat seven'),
      enabled: (g) => !!F(g)['sloe.signed'], onUse: (g) => flat(g).catch(err) });
  });
  lobbyAt(game, OLD_RAKES, (f, o) => {
    const q = o.P(0.9, o.D * 0.55 - 1.45);
    game.world.addInteract({ frame: f, x: q[0], y: 1.4, z: q[1], radius: 1.05, priority: 0.2, kind: 'use',
      prompt: 'Up the stair to deck 352, and knock at 352·9', onUse: (g) => knock(g).catch(err) });
  });
}
function stops(game) {
  const c = game.city, cab = game.cab; if (!c || !c.stop || !cab) return;
  try {
    cab.addStop(Object.assign(c.stop(OLD_RAKES), { name: 'Old Rakes', sub: 'the talking High · deck 352 · Aud Brennan, 352·9', when: (g) => !!(F(g)['sloe.invited'] || F(g)['sloe.aud']) }));
    cab.addStop(Object.assign(c.stop(ROLLERS), { name: 'Fallen Birch', sub: 'Rollers, a mill quarter · the hornwright nearest Rowanfall', when: (g) => has(g, 'sloe-bore-slate') || has(g, 'sloe-bronze-bush') || !!F(g)['sloe.turning'] }));
  } catch (e) { err(e); }
}

// ---------------------------------------------------------------------------------------------------- the watch
// Every half second: the Slate's edition, the day's nudges, the threads moved by flags the landmarks set, the places
// that count for "The rest of us", and the scenes that start by themselves.
let running = false, onSlateSince = -1;
async function play(g, fn) { if (running) return; running = true; try { await fn(); } catch (e) { err(e); } finally { running = false; } }
function nudges(g) {
  const Fl = F(g), d = day(g), h = hr(g);
  for (const n of NUDGES) {
    const k = 'nudge:' + n.id; if (Fl[k] || n.day !== d || h < n.at || h >= n.to) continue;
    if (n.when && !n.when(Fl)) continue;
    Fl[k] = true;
    if (n.banner && g.ui && g.ui.banner) g.ui.banner(n.banner[0], n.banner[1]); else if (n.text) toast(g, n.text, 8);
    return;
  }
}
function threads(g) {
  const Fl = F(g), j = J(g); if (!j) return;
  const on = (id) => j.started(id) && !j.isDone(id);
  if (on('sloe-mouthpiece')) {
    if (Fl['sloe.aud']) step(g, 'sloe-mouthpiece', 1);
    if (Fl['sloe.hornwright']) step(g, 'sloe-mouthpiece', 2);
    if (Fl['sloe.bronze']) step(g, 'sloe-mouthpiece', 3);
    if (Fl['sloe.turning']) step(g, 'sloe-mouthpiece', 4);
    if (has(g, 'sloe-mouthpiece') || Fl['sloe.mouthpiece']) step(g, 'sloe-mouthpiece', 5);
    if (Fl['sloe.coat'] || (day(g) === 2 && hr(g) >= 19.5 && /^sloe-horns/.test(zp(g)))) step(g, 'sloe-mouthpiece', 6);
    if (Fl['sloe.bellow']) { step(g, 'sloe-mouthpiece', 6); step(g, 'sloe-mouthpiece', 7); }
  }
  // the rest of us: somewhere loud, by the place you stand in
  const p = zp(g), r = regionHere(g), h = hr(g);
  if (p === 'sloe-feltmill') step(g, 'sloe-loud', 0);
  if (p === 'sloe-pumps-lowpressure') step(g, 'sloe-loud', 1);
  if ((p === 'sloe-longtea' && (r === 'talking' || h >= 14)) || p === 'sloe-talkhouse') step(g, 'sloe-loud', 2);
  if (p === 'sloe-loudtable' || p === 'sloe-bandhall' || /^sloe-horns/.test(p)) step(g, 'sloe-loud', 3);
  if (r === 'night' && h >= 19.5 && h < 21.5 && /hall|canteen|tea|table/.test(p)) step(g, 'sloe-loud', 4);
  if (j.started('sloe-loud') && !j.isDone('sloe-loud') && [0, 1, 2, 3, 4].every((k) => j.threads().some((t) => t.id === 'sloe-loud' && t.steps[k].done))) {
    j.done('sloe-loud'); Fl.sloe_loud = true;
  }
}
function scenes(g) {
  if (running || g.busy || !g.started || (g.cab && g.cab.riding)) return;
  const Fl = F(g), S = g.story, d = day(g), h = hr(g), p = zp(g), seat = !!(g.player && g.player.seat);
  // the first meal at the Rowanfall table, at whichever end you sat
  if (!Fl['sloe.dilys'] && seat && p === 'sloe-halfhall' && inHome(g) && h >= 11 && h < 21.5) {
    const quiet = /:quiet$/.test((g.zone && g.zone.id) || '');
    play(g, () => S.scene(quiet ? LUNCH_QUIET : LUNCH_LOUD, 'dilys')); return;
  }
  // breakfast in Hush, and after it the talkroom (where the hush landmark has its own Yrsa, her spot does the same)
  // (the landmark seats her in its hall at breakfast; its speaking room has nobody in it until she follows you in)
  if (!Fl['sloe.yrsa'] && (Fl['sloe.yrsaHall'] || Fl['sloe.breakfast']) && p === 'sloe-hush-talkroom') { play(g, () => S.run('yrsa', { id: 'yrsa-room', script: TALK_YRSA.yrsa[0].script })); return; }
  if (cellHere(g) === HUSH && !Fl['sloe.yrsa']) {
    if (!Fl['sloe.yrsaHall'] && seat && p === 'sloe-hushhall' && h >= 6.5 && h < 9.7) { play(g, () => S.run('yrsa', { id: 'yrsa-hall', script: TALK_YRSA.yrsa[1].script })); return; }
    if (Fl['sloe.yrsaHall'] && p === 'sloe-talkroom') { play(g, () => S.run('yrsa', { id: 'yrsa-room', script: TALK_YRSA.yrsa[0].script })); return; }
  }
  // the count on the Long Slate: when the counters have chalked it, or a while after you arrive past three
  if (g.player && g.player.frame && g.player.frame.id === 'sloe-slate') { if (onSlateSince < 0) onSlateSince = g.time || 0; } else onSlateSince = -1;
  if (countReady(g) && (Fl['sloe.counts'] || (onSlateSince >= 0 && (g.time || 0) - onSlateSince > 12 && h >= 15.2))) { play(g, () => S.scene(COUNT, 'you')); return; }
  // the naming, in Rowanfall's court at five on Saturday
  if (!Fl['sloe.naming'] && d === 3 && h >= 16.9 && h < 19 && inHome(g) && (p === 'city-court' || p === 'sloe-grove')) { play(g, () => S.scene(NAMING, 'you')); return; }
  // the fourth morning: in Rowanfall, the card
  if (d >= 4 && !Fl['sloe.card'] && inHome(g)) { play(g, () => fourthMorning(g)); }
}
function watch(g) {
  try { slateTick(g); } catch (e) { err(e); }
  if (!g.started) return;
  try { nudges(g); threads(g); scenes(g); } catch (e) { err(e); }
}

// ---------------------------------------------------------------------------------------------------- chapters
// A chapter chosen from the title: the days before it are taken as lived, the main thread walked as far as it reaches.
const LIVED = {
  home: { flags: ['sloe.signed', 'signed_in', 'sloe.counter', 'sloe.bag'], items: ['sloe-lent-slate', 'sloe-chalk', 'sloe-key', 'sloe-felt-bag'], steps: [0] },
  hollow: { flags: ['sloe.signed', 'signed_in', 'sloe.counter', 'sloe.bag'], items: ['sloe-lent-slate', 'sloe-chalk', 'sloe-key', 'sloe-felt-bag'], steps: [0] },
  friday: { flags: ['sloe.signed', 'signed_in', 'sloe.counter', 'sloe.bag', 'sloe.aud', 'sloe.hornwright', 'sloe.dilys', 'sloe.home'], items: ['sloe-lent-slate', 'sloe-chalk', 'sloe-key', 'sloe-bore-slate', 'sloe-cracked-mouthpiece'], steps: [0, 1, 2], ride: [0] },
  saturday: { flags: ['sloe.signed', 'signed_in', 'sloe.counter', 'sloe.bag', 'sloe.aud', 'sloe.hornwright', 'sloe.dilys', 'sloe.home', 'sloe.bronze', 'sloe.gap', 'sloe.mouthpiece', 'sloe.coat', 'sloe.bellow', 'sloe.invited', 'sloe.yrsaHall', 'sloe.yrsa'], items: ['sloe-lent-slate', 'sloe-chalk', 'sloe-key', 'sloe-bore-slate', 'sloe-invite-slate'], steps: [0, 1, 2, 3, 4, 5, 6, 7], ride: [0, 1, 2] },
};
LIVED.fourth = { flags: LIVED.saturday.flags.concat(['sloe.flat', 'sloe.count', 'sloe.naming']), items: LIVED.saturday.items, steps: [0, 1, 2, 3, 4, 5, 6, 7, 8], ride: [0, 1, 2, 3, 4, 5], done: ['sloe-mouthpiece', 'sloe-ride'] };
function onChapter(g, id) {
  const L = LIVED[id]; if (!L) return;
  const Fl = F(g);
  for (const k of L.flags) Fl[k] = true;
  for (const it of L.items) if (g.inv && !g.inv.has(it)) g.inv.give(it, 1, true);
  const j = J(g); if (!j) return;
  j.start('sloe-mouthpiece'); for (const k of L.steps) j.step('sloe-mouthpiece', k);
  if (L.ride) { j.start('sloe-ride'); for (const k of L.ride) j.step('sloe-ride', k); }
  for (const t of L.done || []) j.done(t);
  for (const n of NUDGES) if (n.day < day(g) || (n.day === day(g) && n.to <= hr(g))) Fl['nudge:' + n.id] = true;
  for (const c of ['Guest-right', 'The hush']) j.custom(c);
  if (g.ui && g.ui.hud) g.ui.hud.thread(j.current());
  if (g.story && g.story.persist) g.story.persist();
}
// a new game: off the glide at Station Ring Two, under the Slate, with somewhere to sign in
function begin(g) {
  const j = J(g); if (j) { j.start('sloe-mouthpiece'); if (g.ui && g.ui.hud) g.ui.hud.thread(j.current()); }
  const from = cameFrom(g);
  setTimeout(() => { if (g.started && !F(g)['sloe.signed']) toast(g, (from ? 'Off the car from ' + from + '. ' : '') + 'The platform is loud: doors, porters, somebody laughing at the counter. Nobody is whispering.', 8); }, 2600);
  setTimeout(() => { if (g.started && !F(g)['sloe.signed']) toast(g, 'Along the upper wall, thirty metres of numbers in chalk, every figure by hand. Nothing on it moves. Under it, the guest desk.', 9); }, 12000);
}

export const place = {
  id: 'sloe-story', name: 'Sloe: the three nights', order: 950, always: true,
  build(game) {
    const S = game.story; if (!S) return;
    for (const t of THREADS) game.journal.defineThread(t);
    // narration is said with no name (story_kit.js narrate): in the cast's nodes, and in any scene run in Sloe
    const told = (table) => { const out = {}; for (const id in table) out[id] = table[id].map((n) => Object.assign({}, n, { script: narrate(n.script) })); return out; };
    for (const T of [TALK_FEMKE, TALK_AUD, TALK_GORAN, TALK_NKOSI, TALK_YRSA, TALK_DILYS]) S.add(told(T));
    const scene0 = S.scene, run0 = S.run;
    S.scene = (script, owner) => scene0(narrate(script), owner);
    S.run = (owner, node) => run0(owner, Object.assign({}, node, { script: narrate(node.script) }));
    // what the station's ring counter does (profile.js station.counter calls it), and the Long Slate's lines
    S.sloeCounter = (g) => counter(g || game).catch(err);
    S.slateLines = (g) => SLATE_LINES.filter((l) => !l.need || l.need(F(g || game))).map((l) => l.t);
    S.wroteLine = (g, text) => { const G = g || game; F(G)['sloe.line'] = String(text || '').slice(0, 80); F(G)['sloe.slate'] = true; if (S.persist) S.persist(); };
    S.begin = (g) => begin(g || game);
    S.onChapter = (id) => onChapter(game, id);
    S.onSleep = (g) => sleep(g || game, wantsFive(g || game) ? 5 : 6.5);
    try { buildSlate(game); } catch (e) { err(e); }
    lobbies(game); stops(game);
    let acc = 0;
    game.events.on('update', (dt) => { acc += dt || 0; if (acc < 0.5) return; acc = 0; watch(game); });
    game.events.on('clock:jump', () => { try { slateTick(game); } catch (e) { err(e); } });
  },
};
