// special.ringwell: the band. One clock drives what you see and what you hear: each bell swings full circle, fore and
// aft, from balance to balance, arriving as it strikes; the ropes rise and fall with it. A touch whose rows are known
// is rung through game.audio.peal (its delay set so the first row starts when the bells are seen to start); a touch
// called live (call changes) strikes each bell through game.audio.bell a third of a second ahead. Without audio (a
// headless test, or before the first click) the bells still swing on the game's own clock.
import { owned } from './lots_special_kit.js';

export const A_UP = Math.PI + 0.12;                 // set: mouth up, just past the balance, resting on the stay
const LEAD = 0.35;                                  // how far ahead live strokes are put to the audio

// o: { s, game, nb, notes, row (s a row), pos (() => listener position), vol, radius }
export function makeBand(o) {
  const { s, game, nb, notes, row } = o, beat = row / nb;
  const B = { t: 0, last: null, touch: null, next: null, queue: [], heard: 0, row, beat, nb };
  const rowStart = (T, r) => T.t0 + r * row + Math.floor(r / 2) * beat;
  const strikeT = (T, r, b) => rowStart(T, r) + T.rows[r].indexOf(b) * beat;
  const endT = (T) => rowStart(T, T.rows.length - 1) + nb * beat;
  B.rowStart = rowStart; B.endT = endT;
  const audio = () => (game.audio && game.audio.ready ? game.audio : null);

  // the clock: the audio context's while it runs, else the frame's
  function step(dt) {
    const a = audio(), ctx = a && a.context;
    if (ctx && ctx.state === 'running') { const now = ctx.currentTime, d = B.last === null ? dt : now - B.last; B.last = now; B.t += Math.max(0, Math.min(0.5, d)); }
    else { B.last = null; B.t += Math.min(0.25, Math.max(0, dt)); }
  }
  // a touch: { rows, mode: 'peal' | 'live', chain (follow the last touch with only the handstroke gap), rest (seconds
  // after it otherwise), onRow(r, T) as each row starts (seen), onEnd(T), vol }
  B.ring = (rows, opt) => {
    const T = Object.assign({ rows: rows.map((r) => r.slice()), mode: 'peal', t0: 0, fired: -1, started: false, handle: null, sr: 0, sp: 0, order: rows[rows.length - 1].slice(), ending: false, done: false }, opt || {});
    if (T.rows.length % 2) T.rows.push(T.rows[T.rows.length - 1].slice());
    B.queue.push(T); return T;
  };
  function startAudio(T) {
    const a = audio(); if (!a) return;
    if (T.mode === 'peal' && a.peal) {
      try {
        T.handle = owned(s, a.peal({ notes, method: T.rows, start: 0, end: 0, row, gap: 1, size: 'tower', muffled: 'half', pos: o.pos, vol: T.vol || o.vol || 0.8, radius: o.radius || 10,
          delay: Math.max(0, T.t0 - B.t - 0.25), onRow: () => { B.heard++; } }));
      } catch (e) { T.handle = null; }
    }
  }
  // live: keep the rows a whole pull ahead of the bells and strike them a little ahead of time
  function live(T) {
    if (!T.ending) while (T.rows.length < T.sr + 4) T.rows.push(T.order.slice(), T.order.slice());
    const a = audio();
    while (T.sr < T.rows.length) {
      const b = T.rows[T.sr][T.sp], at = rowStart(T, T.sr) + T.sp * beat;
      if (at > B.t + LEAD) break;
      if (a && a.bell && at > B.t - 0.05) {
        try { a.bell(notes[b], { pos: o.pos, size: 'tower', muffled: T.sr % 2 === 1, vol: (T.vol || o.vol || 0.8) * (0.62 + 0.3 * b / (nb - 1)) * (0.92 + 0.16 * ((T.sr * 7 + b * 3) % 5) / 4), delay: Math.max(0, at - B.t), radius: o.radius || 10 }); } catch (e) { /* no audio */ }
      }
      if (++T.sp >= nb) { T.sp = 0; T.sr++; }
    }
  }
  // the first row a change may still alter: the next handstroke not yet put to the audio
  const changeAt = (T) => { let c = T.sp === 0 ? T.sr : T.sr + 1; c = Math.max(c, T.fired + 1); if (c % 2) c++; return c; };
  // call a new order (from the next handstroke), or stand (rounds first if not in rounds)
  B.call = (T, order) => { const c = changeAt(T); T.rows.length = Math.min(T.rows.length, c); while (T.rows.length < c) T.rows.push(T.order.slice()); T.order = order.slice(); return c; };
  B.stand = (T) => {
    const c = changeAt(T); T.rows.length = Math.min(T.rows.length, c); while (T.rows.length < c) T.rows.push(T.order.slice());
    const rounds = []; for (let i = 0; i < nb; i++) rounds.push(i);
    if (!T.order.every((v, i) => v === i)) T.rows.push(rounds.slice(), rounds.slice());
    T.rows.push(rounds.slice(), rounds.slice()); T.order = rounds; T.ending = true; return T.rows.length;
  };
  // cut what is ringing at the next whole pull and forget what was queued (a guest wants the bells)
  B.preempt = () => {
    B.queue.length = 0; B.next = null;
    const T = B.touch; if (!T) return;
    let c = Math.max(T.fired + 2, T.mode === 'live' ? changeAt(T) : 0); if (c % 2) c++;
    if (c < T.rows.length) { T.rows.length = c; T.cut = true; T.ending = true; }
  };
  B.busy = () => !!(B.touch || B.queue.length || B.next);

  B.update = (dt) => {
    step(dt);
    const t = B.t;
    if (!B.touch && B.queue.length) { const T = B.queue.shift(); T.t0 = Math.max(T.t0, t + 0.6); B.touch = T; }
    const T = B.touch; if (!T) return;
    // the next touch, promoted a second before this one ends so its audio starts on time
    if (!B.next && B.queue.length && (T.mode !== 'live' || T.ending) && t > endT(T) - 1.2) { const N = B.queue.shift(); N.t0 = endT(T) + (N.chain ? beat : (N.rest || 2)); B.next = N; }
    for (const X of [T, B.next]) if (X && !X.started && t >= X.t0 - 0.9) { X.started = true; startAudio(X); }
    if (T.mode === 'live') live(T);
    if (B.next && B.next.mode === 'live' && t >= B.next.t0 - LEAD - 0.1) live(B.next);
    while (T.fired + 1 < T.rows.length && rowStart(T, T.fired + 1) <= t) { T.fired++; if (T.onRow) { try { T.onRow(T.fired, T); } catch (e) { console.warn('[ringwell] ' + e.message); } } }
    if (t > endT(T) + 0.15) {
      if (T.handle && T.cut) { try { T.handle.stop(1.2); } catch (e) { /* gone */ } }
      T.done = true; B.touch = B.next; B.next = null;
      if (T.onEnd) { try { T.onEnd(T); } catch (e) { console.warn('[ringwell] ' + e.message); } }
    }
  };
  // the angle of bell b now: from balance to balance, arriving as it strikes
  function angleIn(T, b, t) {
    const R = T.rows.length;
    let r = Math.floor((t - T.t0) / (row + beat / 2)); r = Math.max(-1, Math.min(R - 1, r));
    while (r >= 0 && strikeT(T, r, b) > t) r--;
    while (r + 1 < R && strikeT(T, r + 1, b) <= t) r++;
    const sPrev = r < 0 ? -1 : (r % 2 === 0 ? 1 : -1);
    if (r + 1 >= R) return { th: A_UP * sPrev, done: true };
    const tb = strikeT(T, r + 1, b), ta = r < 0 ? tb - row : strikeT(T, r, b);
    if (t <= ta) return { th: A_UP * sPrev, done: false };
    return { th: A_UP * sPrev * Math.cos(Math.PI * (t - ta) / (tb - ta)), done: false };
  }
  B.angle = (b, rest) => {
    const T = B.touch; if (!T) return rest;
    const a = angleIn(T, b, B.t);
    if (a.done && B.next) return angleIn(B.next, b, B.t).th;
    return a.th;
  };
  B.stopAll = () => { for (const X of [B.touch, B.next]) if (X && X.handle) { try { X.handle.stop(0.5); } catch (e) { /* gone */ } } B.touch = null; B.next = null; B.queue.length = 0; };
  s.onDispose(() => B.stopAll());
  return B;
}
