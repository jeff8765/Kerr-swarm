// A plain sequencer: several pitched voices playing a tune together in time, on the audio clock, so parts stay
// together whatever the frame rate. The engine makes one with game.audio.tune(o) (audio.js); this module keeps the
// beat, schedules the notes a little ahead and calls back on the beat. Notes: [note, beats] or [note, beats, velocity];
// a note is midi, a name ('Eb4'), an array of them (a chord) or null (a rest). For the drum voice, a note is a drum's
// name: dum, tek, ka, boom, frame.

export const TUNE_VOICES = ['bell', 'hand-bell', 'horn', 'reed', 'slide', 'flute', 'pluck', 'chime', 'choir', 'drum'];
const INST = { flute: 0.3, pluck: 0.32, chime: 0.28, choir: 0.6, drum: 0.28 };
const SAMPLED = ['bell', 'hand-bell', 'horn', 'reed', 'slide'];

// env (from audio.js): { ctx, rnd, warn, noteNumber, chain(pos, radius, send, through), free(chain, t),
//   place(chain, now), note(voice, m, t, d, vol, dest, owner), instruments(outs) }
export function createTune(env, o) {
  const ctx = env.ctx, p = o || {};
  const T = { stopped: false, done: false, endAt: 0, chains: [] };
  const shared = env.chain(p.pos || p.at, p.radius || 6, p.send === undefined ? 0.9 : p.send, p.through);
  T.chains.push(shared);
  const legato = p.legato === undefined ? 0.9 : p.legato;
  const bpb = p.beatsPerBar || 4;
  const specs = Array.isArray(p.parts) && p.parts.length ? p.parts : [{ voice: p.voice, notes: p.notes, vol: 1 }];
  // a band is no louder than one player by much: parts share the level
  const vol = (p.vol === undefined ? 1 : p.vol) * 0.75 / Math.sqrt(specs.length);

  const parts = specs.map((s, k) => {
    const voice = TUNE_VOICES.indexOf(s.voice) >= 0 ? s.voice : (TUNE_VOICES.indexOf(p.voice) >= 0 ? p.voice : 'horn');
    const chain = s.pos || s.at ? env.chain(s.pos || s.at, s.radius || p.radius || 6, p.send === undefined ? 0.9 : p.send, p.through) : shared;
    if (chain !== shared) T.chains.push(chain);
    const evs = []; let beat = 0, widest = 1;
    for (const n of Array.isArray(s.notes) ? s.notes : []) {
      if (!Array.isArray(n)) continue;
      const beats = Math.max(0, +n[1] || 0), raw = n[0];
      const list = raw === null || raw === undefined ? [] : (Array.isArray(raw) ? raw : [raw]);
      const notes = voice === 'drum' ? list.filter((x) => typeof x === 'string') : list.map(env.noteNumber).filter((m) => m !== null).map((m) => m + (s.transpose || 0));
      if (notes.length) evs.push({ beat, beats, notes, vel: typeof n[2] === 'number' ? n[2] : 1 });
      widest = Math.max(widest, notes.length);
      beat += beats;
    }
    const part = { k, voice, chain, evs, length: beat, i: 0, vol: (s.vol === undefined ? 1 : s.vol) * vol, ins: null, choir: null, opt: s };
    if (SAMPLED.indexOf(voice) < 0) {
      const g = ctx.createGain(); g.gain.value = INST[voice] || 0.5; g.connect(chain.g); part.instOut = g;
      const outs = { flute: g, pluck: g, pad: g, drum: g, bell: g, choir: g, drone: g };
      part.ins = env.instruments(outs);
      if (voice === 'choir') part.choir = part.ins.choir({ parts: Math.max(1, Math.min(6, widest)), voices: s.voices || 3, vowel: s.vowel || 'ah' });
    }
    return part;
  });
  const total = Math.max(0.0001, ...parts.map((q) => q.length));

  // the beat on the audio clock: anchorT is when beat anchorB sounds
  let bpm = Math.max(10, +p.bpm || 96), anchorT = ctx.currentTime + 0.15 + Math.max(0, p.delay || 0), anchorB = 0, offset = 0, nextBeat = 0;
  const timeOf = (b) => anchorT + (b - anchorB) * 60 / bpm;
  const beatAt = (t) => anchorB + (t - anchorT) * bpm / 60;
  const pending = [];          // notes scheduled, for onNote when they sound

  function play(part, ev, t) {
    const spb = 60 / bpm, d = Math.max(0.08, ev.beats * spb * legato), v = part.vol * ev.vel;
    ev.notes.forEach((m, j) => {
      if (SAMPLED.indexOf(part.voice) >= 0) env.note(part.voice, m, t, d, v * (ev.notes.length > 1 ? 0.8 : 1), part.chain.g, T, part.opt);
      else if (part.voice === 'flute') part.ins.flute(t, m, d, 0.35 * v);
      else if (part.voice === 'pluck') part.ins.pluck(t, m, 0.6 * v);
      else if (part.voice === 'chime') part.ins.bell(t, m, 0.5 * v);
      else if (part.voice === 'drum') part.ins.drum(t, m, 0.7 * v);
      else if (part.choir) part.choir.note(t, j, m, d, 0.5 * v, { rel: Math.min(0.7, d * 0.5) });
    });
  }

  T.tick = (now) => {
    if (T.stopped || T.done) return;
    const horizon = now + 0.5;
    for (let guard = 0; guard < 64; guard++) {
      for (const part of parts) {
        while (part.i < part.evs.length) {
          const ev = part.evs[part.i], t = timeOf(offset + ev.beat);
          if (t > horizon) break;
          if (t >= now - 0.05) { play(part, ev, Math.max(now + 0.005, t)); if (p.onNote) pending.push({ t, part: part.k, i: part.i, ev }); }
          part.i++;
        }
      }
      if (!parts.every((q) => q.i >= q.evs.length) || !p.loop || timeOf(offset + total) > horizon) break;
      offset += total; for (const q of parts) q.i = 0;
    }
    // the beat callbacks, as each beat sounds (to the frame)
    const last = p.loop ? Infinity : Math.ceil(total - 1e-6);
    while (nextBeat < last && timeOf(nextBeat) <= now) {
      if (p.onBeat) { try { p.onBeat(nextBeat, Math.floor(nextBeat / bpb), nextBeat % bpb); } catch (e) { env.warn('tune onBeat: ' + e.message); } }
      nextBeat++;
    }
    if (pending.length) {
      pending.sort((a, b) => a.t - b.t);
      while (pending.length && pending[0].t <= now) {
        const q = pending.shift();
        try { p.onNote(q.part, q.i, q.ev.notes.length > 1 ? q.ev.notes.slice() : q.ev.notes[0], q.ev.beats); } catch (e) { env.warn('tune onNote: ' + e.message); }
      }
    }
    for (const c of T.chains) env.place(c, now);
    if (!p.loop && now > timeOf(total)) {
      T.done = true; T.endAt = now + 8;
      for (const q of parts) if (q.choir) q.choir.stop(now + 1);
      if (p.onEnd) { try { p.onEnd(); } catch (e) { env.warn('tune onEnd: ' + e.message); } }
    }
  };

  T.stop = (f) => {
    if (T.stopped) return;
    T.stopped = true;
    const t = ctx.currentTime, fd = Math.max(0.02, f === undefined ? 1 : f);
    for (const c of T.chains) { const g = c.g.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + fd); }
    for (const q of parts) if (q.choir) q.choir.stop(t + fd);
    T.endAt = t + fd + 0.1;
  };
  T.free = (now) => { for (const c of T.chains) env.free(c, now); for (const q of parts) if (q.instOut) env.free({ g: q.instOut }, now); };
  T.handle = {
    stop: (f) => T.stop(f),
    tempo: (b) => {
      if (typeof b !== 'number' || !(b > 0)) return bpm;
      const now = ctx.currentTime, cur = Math.max(beatAt(now), anchorB);
      anchorT = Math.max(now, timeOf(cur)); anchorB = cur; bpm = Math.max(10, b);
      return bpm;
    },
    playing: () => !T.stopped && !T.done,
    beat: () => Math.max(0, beatAt(ctx.currentTime)),
  };
  return T;
}
