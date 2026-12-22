// Guest-Right audio engine. Everything is synthesised: no samples, no files.
// One AudioContext, created on unlock (or injected for offline rendering).
//
//   master -> compressor -> soft clip -> destination
//   buses music, sfx, voice, amb: dry -> duck -> vol -> master
//                                 wet -> duck -> vol -> room reverb -> master
//   score music also feeds a fixed score reverb.
//
// Positions arrive in listener space (x right, y up, -z ahead), polled in update.
//
// A drum sounds like itself (src/audio/drumsound.js reads PROFILE.sound, and each region's `sound`): the bed a zone
// asks for, the room, the footsteps and the voices go through the drum's and the region's choices. The region is the
// one of the block the zone belongs to (ambience(id, { cell }) or where(cell)); crossing into another quarter
// crossfades to that quarter's bed.

import { SFX, UI_SFX, SURFACES, renderStep } from './sfx.js';
import { rng, clamp, hash } from './dsp.js';
import { createReverb, ROOM_IDS } from './reverb.js';
import { createVoice, TIMBRES } from './voice.js';
import { LOOPS, BED_IDS, createBed, bedWarmJobs } from './beds.js';
import { CUES, createCue, warmMusic } from './music.js';
import { bedFor, resolveReverb, resolveSurface, resolveVoice, drumSound, setDrumSound, musicStyle, zoneSoundOf, inHours, onDays } from './drumsound.js';
import { LAYER_KINDS, layerWarmJobs } from './layers.js';
import { noteNumber, bellBuffer, bellLength, hornBuffer, pealRows, HORN_LENGTHS } from './bells.js';
import { createTune, TUNE_VOICES } from './tune.js';
import { createInstruments } from './instruments.js';
import { quarterOf, REGIONS } from '../city/regions.js';
import { parseKey } from '../core/layout.js';

const BUS_NAMES = ['music', 'sfx', 'voice', 'amb'];
const MAX_VOICES = 40;
const MAX_LOOPS = 24;
const LOOKAHEAD = 0.3;
const DEFAULT_RADIUS = 1.5;
const WET = 0.6;              // reverb send at the reference distance
const SCORE_SEND = 0.4;       // non-positional music into the score reverb
const MAX_TONAL = 36;         // bells and horns sounding at once (a peal of twelve rows needs about thirty)
const BELL_GAIN = { tower: 0.19, hand: 0.13 };
const HORN_GAIN = { horn: 0.3, reed: 0.26, slide: 0.32 };
// pitched notes a place can play by name, through play(name, { note, pitch, dur, vol, pos }) and game.sfxAt:
// what each is, and its note when none is given (midi)
const PITCHED = {
  'bell-note': { bell: 'tower', note: 72 },     // a tower bell, rings five to ten seconds
  'hand-bell': { bell: 'hand', note: 84 },      // a hand bell, two or three seconds
  'horn-note': { horn: 'horn', note: 57 },      // a horn held for dur seconds
  'reed-note': { horn: 'reed', note: 62 },      // a reed held for dur seconds
  'slide-note': { horn: 'slide', note: 46 },    // a low brass slide: it glides up to its note
};
const RING12 = [79, 77, 76, 74, 72, 71, 69, 67, 65, 64, 62, 60];   // a ring of twelve, treble first: C major, tenor C4

// Buffers are context-independent; cache them for the life of the page, per sample rate.
const BUFFERS = new Map();

function makeAudioBuffer(ctx, data, sr) {
  const chans = Array.isArray(data) ? data : [data];
  const len = Math.max(1, chans[0].length);
  let b;
  try { b = new AudioBuffer({ length: len, numberOfChannels: chans.length, sampleRate: sr }); }
  catch (e) { b = ctx.createBuffer(chans.length, len, sr); }
  for (let c = 0; c < chans.length; c++) {
    const ch = chans[c] instanceof Float32Array ? chans[c] : Float32Array.from(chans[c]);
    b.copyToChannel(ch, c);
  }
  return b;
}

// Wavetables for oscillators (harmonic amplitudes, index 1 = fundamental).
const WAVES = {
  flute: [0, 1, 0.12, 0.09, 0.035, 0.02, 0.01, 0.005],
  soft: [0, 1, 0.22, 0.08, 0.04, 0.02],
  sine: [0, 1],
};
function waveTable(name) {
  if (WAVES[name]) return WAVES[name];
  const h = [0];
  if (name === 'glottal') for (let n = 1; n <= 48; n++) h.push(Math.pow(n, -1.15));
  else if (name === 'warm') for (let n = 1; n <= 24; n++) h.push(Math.pow(n, -1.6) * (n % 2 ? 1 : 0.7));
  else if (name === 'saw') for (let n = 1; n <= 32; n++) h.push(1 / n);
  else if (name === 'reed') for (let n = 1; n <= 24; n++) h.push((n % 2 ? 1 : 0.35) / n);
  else h.push(1);
  WAVES[name] = h;
  return h;
}

export function createAudio(game, options) {
  const opts = options || {};
  const settings = game && game.settings;
  let ctx = null;
  let offline = false;
  let ready = false;
  let eng = null;
  let master = null, comp = null, shaper = null, preShaper = null;
  let reverb = null, scoreConv = null, scoreRet = null;
  let voiceSynth = null;
  const bus = {};
  const vols = { master: 1, music: 1, sfx: 1, voice: 1, ambience: 1 };
  const rnd = opts.seed ? rng(opts.seed) : Math.random;

  // one-shot voice slots, reused
  const voices = [];
  for (let i = 0; i < MAX_VOICES; i++) voices.push({ active: false, src: null, gain: null, end: 0, start: 0, level: 0 });

  const loops = [];            // live loop records
  const fading = [];           // beds and cues that are fading out but still ticking: { inst, stopAt }
  const garbage = [];          // { t, nodes: [] } disconnect after t
  let bed = null;              // { id, out, inst }
  let cue = null;              // { id, out, inst, panner, lp, wet, posFn }
  let wantBed = 'none', wantBedFade = 2;
  let wantRoom = 'none', askedRoom = 'none';
  let region = null;           // the region of the block the player is in (null outside the generated city)
  let whereKey = null;         // what where() was last given
  const regionCache = new Map();
  let voiceStyle = resolveVoice(null);
  let zone = null;             // the zone the player stands in (systems.js passes it to ambience), and its sound now
  let zoneSnd = null;
  const zoneOver = new Map();  // zoneSound() for an id the world does not hold (the dev page, tests)
  let babbleK = 1, loopDuckK = 1, duckNow = { music: 0, sfx: 0, voice: 0, loops: 0 };
  let timeCheck = 0;
  let wantMusic = null;        // { id, o }
  const params = {};           // music params, live
  let lastTick = -1;
  let timer = null;
  let warnOnce = {};
  let duckUntil = 0;
  let warmed = false;
  const slowWarm = [];
  let prof = null;             // debug: worst tick time per source, when enabled

  readSettings();
  if (game && game.events && game.events.on) {
    const onSet = () => { readSettings(); applyVolumes(0.1); };
    try { game.events.on('settings', onSet); game.events.on('settings:change', onSet); } catch (e) { /* optional */ }
  }

  if (opts.context) init(opts.context);

  function readSettings() {
    if (!settings || !settings.get) return;
    const g = (k, d) => { const v = settings.get(k); return typeof v === 'number' ? clamp(v, 0, 1) : d; };
    vols.master = g('volMaster', vols.master); vols.music = g('volMusic', vols.music);
    vols.sfx = g('volSfx', vols.sfx); vols.voice = g('volVoice', vols.voice); vols.ambience = g('volAmbience', vols.ambience);
  }

  // ------------------------------------------------------------ setup

  function init(context) {
    ctx = context;
    offline = typeof OfflineAudioContext !== 'undefined' && ctx instanceof OfflineAudioContext;
    const sr = ctx.sampleRate;

    master = ctx.createGain();
    if (opts.limiter === false) {
      master.connect(ctx.destination);
    } else {
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -5; comp.knee.value = 4; comp.ratio.value = 10;
      comp.attack.value = 0.003; comp.release.value = 0.22;
      preShaper = ctx.createGain(); preShaper.gain.value = 1 / 1.5;
      shaper = ctx.createWaveShaper();
      const n = 2048, curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i / (n - 1) * 2 - 1) * 1.5, a = Math.abs(x);
        const y = a < 0.8 ? a : 0.8 + 0.19 * Math.tanh((a - 0.8) / 0.19);
        curve[i] = Math.sign(x) * y;
      }
      shaper.curve = curve;
      master.connect(comp); comp.connect(preShaper); preShaper.connect(shaper); shaper.connect(ctx.destination);
    }

    const roomIn = ctx.createGain();
    const roomOut = ctx.createGain();
    roomOut.connect(master);

    for (const name of BUS_NAMES) {
      const b = {
        dry: ctx.createGain(), wet: ctx.createGain(),
        duck: ctx.createGain(), wduck: ctx.createGain(),
        vol: ctx.createGain(), wvol: ctx.createGain(),
        zd: ctx.createGain(), wzd: ctx.createGain(),     // a zone's duck; sounds played with through: true go round it
      };
      if (name === 'amb') { b.dry.connect(b.duck); b.wet.connect(b.wduck); }
      else { b.dry.connect(b.zd); b.zd.connect(b.duck); b.wet.connect(b.wzd); b.wzd.connect(b.wduck); }
      b.duck.connect(b.vol); b.vol.connect(master);
      b.wduck.connect(b.wvol); b.wvol.connect(roomIn);
      bus[name] = b;
    }

    eng = {
      ctx, sr, rnd, offline,
      buffer: getBuffer,
      sfx: sfxBuffer,
      noise: () => getBuffer('noise:white', 1, noiseRender),
      wave: getWave,
      bus: (name) => bus[name],
      warn,
      when: clockNow,
    };

    reverb = createReverb(eng, roomIn, roomOut);

    // score reverb, fed by non-positional music
    scoreConv = ctx.createConvolver();
    scoreConv.normalize = false;
    scoreConv.buffer = reverb.scoreIR();
    scoreRet = ctx.createGain(); scoreRet.gain.value = 1;
    scoreConv.connect(scoreRet); scoreRet.connect(bus.music.dry);

    voiceSynth = createVoice(eng, bus.voice.dry, bus.voice.wet);
    voiceSynth.style(voiceStyle);

    applyVolumes(0);
    ready = true;
    if (!offline) {
      timer = setInterval(tick, 50);
      scheduleWarm();
    }
    // apply what was asked for before the context existed
    reverb.set(wantRoom, 0.01);
    if (zone) zoneSnd = zoneSoundNow();                 // the clock may have moved past a zone's timed babble meanwhile
    if (zoneSnd) { duckNow = { music: -1, sfx: -1, voice: -1, loops: -1 }; applyZoneMix(0.05); }
    if (wantBed !== 'none' || zoneSnd) startBed(wantBed, 0.5);
    if (wantMusic) startMusic(wantMusic.id, wantMusic.o);
    for (const L of loops) if (!L.started) startLoop(L);
  }

  function noiseRender(sr) {
    const r = rng(99), n = Math.floor(sr * 3), b = new Float32Array(n);
    for (let i = 0; i < n; i++) b[i] = r() * 2 - 1;
    return b;
  }

  // key: cache key. variants: how many renders to keep. render(sr, rnd) -> Float32Array | [L, R] | { sr, data }
  function getBuffer(key, variants, render) {
    const sr = ctx.sampleRate;
    const k = key + '@' + sr;
    let e = BUFFERS.get(k);
    if (!e) { e = { list: [], last: -1 }; BUFFERS.set(k, e); }
    const want = Math.max(1, variants || 1);
    if (e.list.length < want) {
      const r = rng(hash(key) + e.list.length * 7919 + 1);
      let out = render(sr, r);
      let bsr = sr;
      if (out && out.data) { bsr = out.sr; out = out.data; }
      e.list.push(makeAudioBuffer(ctx, out, bsr));
      e.last = e.list.length - 1;
      return e.list[e.last];
    }
    let i = Math.floor(rnd() * e.list.length);
    if (e.list.length > 1 && i === e.last) i = (i + 1) % e.list.length;
    e.last = i;
    return e.list[i];
  }

  function sfxBuffer(name) {
    const d = SFX[name] || UI_SFX[name];
    if (!d) return null;
    return getBuffer((SFX[name] ? 'sfx:' : 'ui:') + name, d.variants || 3, d.render);
  }

  const waves = new Map();
  function getWave(name) {
    let w = waves.get(name);
    if (!w) {
      const h = waveTable(name);
      const real = new Float32Array(h.length), imag = new Float32Array(h.length);
      for (let i = 1; i < h.length; i++) imag[i] = h[i];
      w = ctx.createPeriodicWave(real, imag, { disableNormalization: false });
      waves.set(name, w);
    }
    return w;
  }

  function warn(msg) {
    if (warnOnce[msg]) return;
    warnOnce[msg] = true;
    if (typeof console !== 'undefined') console.warn('[audio] ' + msg);
  }

  // Render the common buffers in idle moments so first use never hitches.
  function scheduleWarm() {
    const jobs = [];
    for (const id of ROOM_IDS) if (id !== 'none') jobs.push(() => reverb.warm(id));
    jobs.push(() => reverb.warm('smear'));
    for (const name in UI_SFX) for (let v = 0; v < (UI_SFX[name].variants || 3); v++) jobs.push(() => sfxBuffer(name));
    try { for (const j of bedWarmJobs(eng)) jobs.push(j); } catch (e) { warn('warm beds: ' + e.message); }
    try { for (const j of layerWarmJobs(eng, drumSound(), REGIONS)) jobs.push(j); } catch (e) { warn('warm layers: ' + e.message); }
    jobs.push(() => warmMusic(eng));
    for (const s of SURFACES) for (let w = 0; w < 4; w++) for (let v = 0; v < 4; v++) jobs.push(() => stepBuffer(s, w, false));
    for (const s of SURFACES) for (let v = 0; v < 3; v++) jobs.push(() => stepBuffer(s, 3, true));
    for (const name in SFX) for (let v = 0; v < (SFX[name].variants || 3); v++) jobs.push(() => sfxBuffer(name));
    let i = 0;
    const run = () => {
      const t0 = performance.now();
      while (i < jobs.length && performance.now() - t0 < 6) {
        const j0 = performance.now();
        try { jobs[i](); } catch (e) { warn('warm: ' + e.message); }
        const d = performance.now() - j0;
        if (d > 30) slowWarm.push(i + ': ' + d.toFixed(0) + ' ms');
        i++;
      }
      if (i < jobs.length) setTimeout(run, 40);
      else warmed = true;
    };
    setTimeout(run, 200);
  }

  // ------------------------------------------------------------ volumes and ducking

  function curve(v) { return v * v; }

  function applyVolumes(tc) {
    if (!ready && !master) return;
    const t = ctx.currentTime, k = Math.max(0.005, tc === undefined ? 0.08 : tc);
    master.gain.setTargetAtTime(curve(vols.master), t, k);
    const map = { music: vols.music, sfx: vols.sfx, voice: vols.voice, amb: vols.ambience };
    for (const name of BUS_NAMES) {
      const g = curve(map[name]);
      bus[name].vol.gain.setTargetAtTime(g, t, k);
      bus[name].wvol.gain.setTargetAtTime(g, t, k);
    }
  }

  function setVolumes(v) {
    if (!v) return;
    for (const k of ['master', 'music', 'sfx', 'voice', 'ambience']) if (typeof v[k] === 'number') vols[k] = clamp(v[k], 0, 1);
    if (ctx) applyVolumes(0.08);
  }

  function duck(amount, seconds) {
    if (!ctx) return;
    const a = clamp(amount || 0, 0, 1);
    const t = ctx.currentTime;
    for (const name of ['music', 'amb']) {
      const b = bus[name];
      for (const g of [b.duck.gain, b.wduck.gain]) {
        g.cancelScheduledValues(t);
        g.setValueAtTime(g.value, t);
        g.setTargetAtTime(1 - a * (name === 'music' ? 0.75 : 0.55), t, 0.12);
        if (seconds > 0) g.setTargetAtTime(1, t + seconds, 0.35);
      }
    }
    duckUntil = seconds > 0 ? t + seconds : 0;
  }

  // ------------------------------------------------------------ space

  function makePanner(radius) {
    const p = ctx.createPanner();
    p.panningModel = opts.panning || 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = radius;
    p.rolloffFactor = 1;
    p.maxDistance = 20000;
    p.coneInnerAngle = 360;
    return p;
  }

  function placePanner(p, x, y, z, t, smooth) {
    if (p.positionX) {
      if (smooth) { p.positionX.setTargetAtTime(x, t, 0.04); p.positionY.setTargetAtTime(y, t, 0.04); p.positionZ.setTargetAtTime(z, t, 0.04); }
      else { p.positionX.setValueAtTime(x, t); p.positionY.setValueAtTime(y, t); p.positionZ.setValueAtTime(z, t); }
    } else p.setPosition(x, y, z);
  }

  // distance laws: air absorption and how much more of a far sound reaches us via the room
  function lpFor(d) { return clamp(20000 / (1 + d / 30), 900, 20000); }
  function wetFor(d, radius, send) { return WET * send * radius / (radius + 0.25 * Math.max(0, d - radius)); }

  // ------------------------------------------------------------ one-shots

  function grabSlot(now) {
    let best = -1, bestScore = Infinity;
    for (let i = 0; i < MAX_VOICES; i++) {
      const v = voices[i];
      if (!v.active || now > v.end) { if (v.active) v.active = false; return v; }
      const remain = (v.end - now) / Math.max(0.01, v.end - v.start);
      const score = v.level * (0.25 + remain);
      if (score < bestScore) { bestScore = score; best = i; }
    }
    const v = voices[best];
    try {
      v.gain.gain.cancelScheduledValues(now);
      v.gain.gain.setValueAtTime(v.gain.gain.value, now);
      v.gain.gain.linearRampToValueAtTime(0, now + 0.015);
      v.src.stop(now + 0.02);
    } catch (e) { /* already stopped */ }
    v.active = false;
    return v;
  }

  // Play a buffer as a voice. o: { pos, vol, rate, delay, send, bus, radius, through (past a zone's duck) }
  function playBuffer(buf, o) {
    if (!buf) return;
    const now = ctx.currentTime;
    const t = now + Math.max(0, o.delay || 0) + 0.002;
    const slot = grabSlot(now);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const rate = o.rate || 1;
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    const level = Math.max(0, o.vol);
    g.gain.value = level;
    const b = bus[o.bus || 'sfx'], dIn = o.through ? b.duck : b.dry, wIn = o.through ? b.wduck : b.wet;
    const send = o.send === undefined ? 1 : o.send;
    let head = src;
    if (o.pos) {
      const x = o.pos[0] || 0, y = o.pos[1] || 0, z = o.pos[2] || 0;
      const d = Math.sqrt(x * x + y * y + z * z);
      const radius = o.radius || DEFAULT_RADIUS;
      if (d > 8) {
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = lpFor(d); lp.Q.value = 0.5;
        src.connect(lp); head = lp;
      }
      head.connect(g);
      const p = makePanner(radius);
      placePanner(p, x, y, z, now, false);
      g.connect(p); p.connect(dIn);
      if (send > 0) {
        const w = ctx.createGain(); w.gain.value = wetFor(d, radius, send);
        g.connect(w); w.connect(wIn);
      }
    } else {
      src.connect(g); g.connect(dIn);
      if (send > 0) {
        const w = ctx.createGain(); w.gain.value = WET * send;
        g.connect(w); w.connect(wIn);
      }
    }
    src.start(t);
    slot.active = true; slot.src = src; slot.gain = g; slot.level = level;
    slot.start = t; slot.end = t + buf.duration / rate + 0.05;
  }

  function play(name, o) {
    if (!ready) return;
    if (PITCHED[name]) { playNote(name, o || {}); return; }
    const d = SFX[name];
    if (!d) { warn('unknown sound ' + name); return; }
    const p = o || {};
    const buf = sfxBuffer(name);
    // exact: a note of an instrument, played at the pitch asked for (everything else varies a little each time)
    const pitch = (p.pitch || 1) * (p.exact ? 1 : 1 + (rnd() - 0.5) * 0.06);
    const vol = d.gain * (p.vol === undefined ? 1 : p.vol) * (p.exact ? 1 : 1 + (rnd() - 0.5) * 0.24);
    playBuffer(buf, { pos: p.pos, vol, rate: pitch, delay: p.delay, send: d.send === undefined ? 1 : d.send, bus: 'sfx', radius: p.radius, through: p.through });
  }

  function ui(name) {
    if (!ready) return;
    const d = UI_SFX[name];
    if (!d) { warn('unknown ui sound ' + name); return; }
    playBuffer(sfxBuffer(name), { vol: d.gain * (1 + (rnd() - 0.5) * 0.1), rate: 1 + (rnd() - 0.5) * 0.02, send: 0, bus: 'sfx' });
  }

  // ------------------------------------------------------------ pitched voices: bell, horn, peal (bells.js)
  // Notes that ring long have a pool of their own, so a peal of twelve does not take the one-shots' voices; past
  // MAX_TONAL the oldest note gives way with a short fade.

  const tonals = [];   // { src, g, start, end, cut, own } one per sounding note; own: the note's own chain, if any
  const peals = [];

  // a chain for something sounding at pos (in listener space: an array, a function that returns one, or nothing)
  function tonalChain(pos, radius, send, through) {
    const b = bus.sfx, g = ctx.createGain(), dIn = through ? b.duck : b.dry, wIn = through ? b.wduck : b.wet;
    const P = { posFn: typeof pos === 'function' ? pos : null, pos: Array.isArray(pos) ? pos : null, radius, send, g, panner: null, lp: null, wet: null };
    P.wet = ctx.createGain();
    if (P.posFn || P.pos) {
      P.lp = ctx.createBiquadFilter(); P.lp.type = 'lowpass'; P.lp.Q.value = 0.5; P.lp.frequency.value = 20000;
      P.panner = makePanner(radius);
      g.connect(P.lp); P.lp.connect(P.panner); P.panner.connect(dIn);
      P.wet.gain.value = 0; g.connect(P.wet); P.wet.connect(wIn);
      placeLoop(P, ctx.currentTime, false);
    } else {
      g.connect(dIn); P.wet.gain.value = WET * send; g.connect(P.wet); P.wet.connect(wIn);
    }
    return P;
  }

  function soundNote(buf, t, rate, vol, dest, own, owner) {
    let live = 0;
    for (let i = 0; i < tonals.length; i++) if (!tonals[i].cut) live++;
    if (live >= MAX_TONAL) {
      const now = ctx.currentTime;
      for (let i = 0; i < tonals.length; i++) {
        const o = tonals[i];
        if (o.cut) continue;
        o.cut = true;
        try { o.g.gain.cancelScheduledValues(now); o.g.gain.setValueAtTime(o.g.gain.value, now); o.g.gain.linearRampToValueAtTime(0, now + 0.25); o.src.stop(now + 0.3); } catch (e) { /* not started yet */ }
        o.end = Math.min(o.end, now + 0.35);
        break;
      }
    }
    const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate;
    const g = ctx.createGain(); g.gain.value = Math.max(0, vol);
    src.connect(g); g.connect(dest); src.start(t);
    const v = { src, g, start: t, end: t + buf.duration / rate + 0.05, cut: false, own, owner: owner || null };
    tonals.push(v);
    return v;
  }

  // play('bell-note', { note, pitch, dur, vol, pos, ... }): note is midi or a name; pitch alone is a ratio on the
  // default note; with a note, pitch multiplies it. Notes are always in tune (no random detune, as other sounds have).
  function playNote(name, p) {
    const d = PITCHED[name];
    let note = p.note !== undefined ? noteNumber(p.note) : null, pitch = 1;
    if (note === null) { note = d.note + (p.pitch > 0 ? 12 * Math.log2(p.pitch) : 0); } else if (p.pitch > 0) pitch = p.pitch;
    const o = Object.assign({}, p, { pitch, vol: (p.vol === undefined ? 1 : p.vol) * (p.exact ? 1 : 1 + (rnd() - 0.5) * 0.1) });
    if (d.bell) { o.size = d.bell; return bell(note, o); }
    o.kind = d.horn; o.length = p.dur !== undefined ? p.dur : p.length;
    return horn(note, o);
  }

  // bell(note, o): one stroke. note: midi (60) or a name ('C4', 'Eb5'). o: { pos, vol, size: 'tower' | 'hand',
  // muffled, pitch, delay, radius, send }. Returns the time it sounds (context seconds), or null.
  function bell(note, o) {
    if (!ready) return null;
    const p = o || {}, m = noteNumber(note);
    if (m === null) { warn('bell: no note ' + note); return null; }
    const kind = p.size === 'hand' ? 'hand' : 'tower', mm = clamp(Math.round(m), 24, 108);
    const rate = Math.pow(2, (m - mm) / 12) * (p.pitch || 1);
    const t = ctx.currentTime + Math.max(0, p.delay || 0) + 0.002;
    const own = tonalChain(p.pos, p.radius || (kind === 'hand' ? 1.5 : 6), p.send === undefined ? 1 : p.send, p.through);
    soundNote(bellBuffer(eng, mm, kind, p.muffled), t, rate, (p.vol === undefined ? 1 : p.vol) * BELL_GAIN[kind], own.g, own);
    return t;
  }

  // horn(note, o): one held note. o: { pos, vol, length (seconds held, 0.2 to 6), kind: 'horn' | 'reed' | 'slide',
  // from (semitones it starts away from the note: -2 for a slide, 0 otherwise), glide (seconds to reach it), pitch,
  // delay, radius, send }
  function horn(note, o) {
    if (!ready) return null;
    const p = o || {}, m = noteNumber(note);
    if (m === null) { warn('horn: no note ' + note); return null; }
    const kind = p.kind === 'reed' ? 'reed' : p.kind === 'slide' ? 'slide' : 'horn';
    const t = ctx.currentTime + Math.max(0, p.delay || 0) + 0.002;
    const own = tonalChain(p.pos, p.radius || 3, p.send === undefined ? 0.9 : p.send, p.through);
    pitchedNote(kind, m, t, p.length || 1.5, p.vol === undefined ? 1 : p.vol, own.g, own, null, p);
    return t;
  }

  // One pitched note into dest at context time t. voice: 'bell' | 'hand-bell' | 'horn' | 'reed' | 'slide'; d: the
  // held length of a horn, reed or slide (0.2 to 6 s: the next longer rendered note, let go at that time).
  // own: a chain the note frees when it ends; owner: a peal or a tune that stops it. o: { pitch, muffled, from, glide }
  function pitchedNote(voice, m, t, d, vol, dest, own, owner, o) {
    const x = o || {};
    if (voice === 'bell' || voice === 'hand-bell' || voice === 'tower') {
      const kind = voice === 'hand-bell' ? 'hand' : 'tower', mb = clamp(Math.round(m), 24, 108);
      return soundNote(bellBuffer(eng, mb, kind, x.muffled), t, Math.pow(2, (m - mb) / 12) * (x.pitch || 1), vol * BELL_GAIN[kind], dest, own, owner);
    }
    const kind = voice === 'reed' ? 'reed' : voice === 'slide' ? 'slide' : 'horn', mm = clamp(Math.round(m), 24, 100);
    const rate = Math.pow(2, (m - mm) / 12) * (x.pitch || 1);
    const want = clamp(d || 1.5, 0.2, 6);
    let L = HORN_LENGTHS[HORN_LENGTHS.length - 1];
    for (const h of HORN_LENGTHS) if (h >= want - 0.02) { L = h; break; }
    const v = soundNote(hornBuffer(eng, mm, L, kind), t, rate, vol * HORN_GAIN[kind], dest, own, owner);
    if (L > want + 0.05) {
      const rel = kind === 'reed' ? 0.04 : 0.08;
      v.g.gain.setTargetAtTime(0, t + want, rel);
      v.src.stop(t + want + rel * 8); v.end = Math.min(v.end, t + want + rel * 8 + 0.05);
    }
    const from = x.from !== undefined ? x.from : kind === 'slide' ? -2 : 0;
    if (from) {
      const gl = x.glide || 0.18;
      v.src.playbackRate.setValueAtTime(rate * Math.pow(2, from / 12), t);
      v.src.playbackRate.linearRampToValueAtTime(rate, t + gl);
    }
    return v;
  }

  // peal(o): a ring of bells ringing rounds or a method from one place. Returns { stop(fade), playing(), row() }.
  // o: { notes (treble first; default a ring of twelve), method: 'rounds' | 'plain-hunt' | 'plain-bob' | place
  // notation | rows, start, end (rows of rounds before and after, 2), max (method rows at most), row (seconds a row
  // takes, n x 0.26), gap (beats of the handstroke gap, 1), size, muffled (true | 'half': backstrokes muffled),
  // pos, vol, radius, send, delay, loop, rest (seconds between touches when looping, 20), onRow(i, row), onEnd() }
  function peal(o) {
    const p = o || {}, dead = { stop() {}, playing: () => false, row: () => -1 };
    if (!ready) return dead;
    const notes = (Array.isArray(p.notes) && p.notes.length ? p.notes : RING12).map(noteNumber).filter((m) => m !== null);
    const n = notes.length;
    if (!n) return dead;
    const kind = p.size === 'hand' ? 'hand' : 'tower';
    const rows = n > 1 ? pealRows(n, p.method || 'plain-hunt', { start: p.start, end: p.end, max: p.max }) : [[0], [0], [0], [0]];
    const pending = [];
    for (const m of notes) {
      const mm = clamp(Math.round(m), 24, 108);
      if (p.muffled !== true) pending.push([mm, false]);
      if (p.muffled) pending.push([mm, true]);
    }
    const row = p.row || n * 0.26;
    const H = {
      p, notes, n, kind, rows, pending, chain: tonalChain(p.pos, p.radius || 8, p.send === undefined ? 1 : p.send, p.through),
      beat: row / n, open: p.gap === undefined ? 1 : p.gap, r: 0, t: ctx.currentTime + 0.25 + Math.max(0, p.delay || 0),
      vol: (p.vol === undefined ? 1 : p.vol) * BELL_GAIN[kind], done: false, stopped: false, endAt: 0,
    };
    peals.push(H);
    return { stop: (f) => stopPeal(H, f === undefined ? 1.5 : f), playing: () => !H.done && !H.stopped, row: () => H.r };
  }

  function stopPeal(H, f) {
    if (H.stopped) return;
    H.stopped = true;
    const t = ctx.currentTime, g = H.chain.g.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + Math.max(0.02, f));
    H.endAt = t + Math.max(0.02, f) + 0.1;
    // its notes stop with it, so they free their voices at once
    for (const v of tonals) if (v.owner === H) { try { v.src.stop(H.endAt); } catch (e) { /* ignore */ } v.end = Math.min(v.end, H.endAt + 0.05); v.cut = true; }
  }

  function tickPeals(now) {
    for (let k = peals.length - 1; k >= 0; k--) {
      const H = peals[k];
      if (H.chain.posFn) placeLoop(H.chain, now, true);
      if (H.stopped || H.done) {
        if (now > H.endAt) { garbage.push({ t: now + 0.1, nodes: [H.chain.g, H.chain.lp, H.chain.panner, H.chain.wet] }); peals.splice(k, 1); }
        continue;
      }
      // render the bells first, a few a frame, and start once they are all ready
      if (H.pending.length) {
        const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
        while (H.pending.length && (offline || performance.now() - t0 < 4)) { const [m, mu] = H.pending.shift(); bellBuffer(eng, m, H.kind, mu); }
        if (H.pending.length) continue;
        H.t = Math.max(H.t, now + 0.15);
      }
      while (H.t < now + LOOKAHEAD + 0.2 && H.r < H.rows.length) {
        const r = H.r, order = H.rows[r], hand = r % 2 === 0;
        if (hand && r > 0) H.t += H.beat * H.open;
        const mu = H.p.muffled === true || (H.p.muffled === 'half' && !hand);
        for (let j = 0; j < order.length; j++) {
          const b = order[j], m = H.notes[b], mm = clamp(Math.round(m), 24, 108);
          const t = H.t + j * H.beat + (rnd() - 0.5) * H.beat * 0.12;
          const weight = H.n > 1 ? 0.7 + 0.3 * b / (H.n - 1) : 1;
          soundNote(bellBuffer(eng, mm, H.kind, mu), Math.max(now + 0.005, t), Math.pow(2, (m - mm) / 12), H.vol * weight * (0.9 + 0.2 * rnd()), H.chain.g, null, H);
        }
        H.t += H.beat * H.n;
        H.r++;
        if (H.p.onRow) { try { H.p.onRow(r, order.slice()); } catch (e) { warn('peal onRow: ' + e.message); } }
      }
      if (H.r >= H.rows.length && H.t < now + LOOKAHEAD + 0.2) {
        if (H.p.loop) { H.r = 0; H.t += H.p.rest === undefined ? 20 : H.p.rest; }
        else {
          H.done = true;
          H.endAt = H.t + bellLength(Math.min.apply(null, H.notes), H.kind, false) + 0.5;
          if (H.p.onEnd) { try { H.p.onEnd(); } catch (e) { warn('peal onEnd: ' + e.message); } }
        }
      }
    }
  }

  // tune(o): several voices playing a tune together, from one place or several. Returns { stop(fade), tempo(bpm),
  // playing(), beat() }. o: { voice, notes: [[note, beats, velocity?], ...], bpm, parts: [{ voice, notes, vol, transpose,
  // pos, vowel }], pos (or at), vol, radius, send, delay, loop, legato (0.9), beatsPerBar (4), through,
  // onBeat(beat, bar, beatInBar), onNote(part, index, note, beats), onEnd() }. Voices: tune.js TUNE_VOICES.
  const tunes = [];
  function tune(o) {
    const dead = { stop() {}, tempo: () => 0, playing: () => false, beat: () => 0 };
    if (!ready) return dead;
    let T;
    try { T = createTune(tuneEnv, o); } catch (e) { warn('tune: ' + e.message); return dead; }
    tunes.push(T);
    return T.handle;
  }
  const tuneEnv = {
    get ctx() { return ctx; }, rnd, warn, noteNumber,
    chain: (pos, radius, send, through) => tonalChain(pos, radius, send, through),
    place: (c, now) => { if (c.posFn) placeLoop(c, now, true); },
    free: (c, now) => garbage.push({ t: now + 0.1, nodes: [c.g, c.lp, c.panner, c.wet] }),
    note: (voice, m, t, d, vol, dest, owner, o) => pitchedNote(voice, m, t, d, vol, dest, null, owner, o),
    instruments: (outs) => createInstruments(eng, outs, musicStyle().timbre),
  };
  function tickTunes(now) {
    for (let k = tunes.length - 1; k >= 0; k--) {
      const T = tunes[k];
      T.tick(now);
      if ((T.stopped || T.done) && now > T.endAt) {
        for (const v of tonals) if (v.owner === T) { v.end = Math.min(v.end, now); v.cut = true; try { v.src.stop(now + 0.02); } catch (e) { /* ignore */ } }
        T.free(now); tunes.splice(k, 1);
      }
    }
  }

  // warmBells(notes, o): render a ring's bells in idle moments before it is first rung (o: { size, muffled })
  function warmBells(notes, o) {
    const p = o || {}, kind = p.size === 'hand' ? 'hand' : 'tower', list = (notes || RING12).map(noteNumber).filter((m) => m !== null);
    let i = 0;
    const run = () => {
      if (!eng) return;
      if (i < list.length) { const mm = clamp(Math.round(list[i++]), 24, 108); bellBuffer(eng, mm, kind, !!p.muffled); setTimeout(run, 30); }
    };
    run();
  }

  function tickTonals(now) {
    for (let i = tonals.length - 1; i >= 0; i--) {
      const v = tonals[i];
      if (v.own && v.own.posFn && now < v.end) placeLoop(v.own, now, true);
      if (now > v.end) {
        const nodes = [v.g];
        if (v.own) nodes.push(v.own.g, v.own.lp, v.own.panner, v.own.wet);
        garbage.push({ t: now + 0.1, nodes });
        tonals.splice(i, 1);
      }
    }
  }

  function stepBuffer(surface, bucket, land) {
    const w = [0.08, 0.35, 0.65, 1][bucket];
    return getBuffer('step:' + surface + ':' + bucket + (land ? ':land' : ''), land ? 3 : 4,
      (sr, r) => renderStep(sr, r, surface, w, !!land));
  }

  function footstep(surface, o) {
    if (!ready) return;
    const p = o || {};
    const sf = resolveSurface(surface, region, zoneSnd);
    const s = SURFACES.indexOf(sf) >= 0 ? sf : 'stone';
    const g = clamp(p.g === undefined ? 1 : p.g, 0.03, 1);
    const w = Math.pow((g - 0.03) / 0.97, 0.7);
    const bucket = w < 0.2 ? 0 : w < 0.5 ? 1 : w < 0.8 ? 2 : 3;
    const speed = clamp((p.speed || 1.4) / 4, 0.2, 1.6);
    const buf = stepBuffer(s, bucket, !!p.land);
    let vol = p.land ? (0.12 + 0.22 * w) : (0.06 + 0.12 * w) * (0.75 + 0.3 * speed);
    vol *= 1 + (rnd() - 0.5) * 0.3;
    const rate = (p.land ? 1 : 0.92 + 0.08 * w) * (1 + (rnd() - 0.5) * 0.08);
    // your own feet: a touch below and in front, so the panner keeps them centred
    playBuffer(buf, { vol, rate, send: 0.6, bus: 'sfx' });
  }

  function voice(profile, ch) {
    if (!ready || !voiceSynth) return;
    voiceSynth.say(profile || {}, ch === undefined ? 'a' : String(ch), ctx.currentTime + 0.005);
  }

  // ------------------------------------------------------------ loops

  function loop(name, o) {
    const p = o || {};
    const def = LOOPS[name];
    const L = {
      name, def, started: false, stopped: false,
      vol: p.vol === undefined ? 1 : p.vol, radius: p.radius || (def && def.radius) || 4, param: p.param === undefined ? 0.5 : p.param, pitch: 1,
      posFn: typeof p.pos === 'function' ? p.pos : null, pos: Array.isArray(p.pos) ? p.pos : null,
      out: null, gain: null, panner: null, lp: null, wet: null, inst: null,
      people: p.people !== undefined ? !!p.people : name === 'murmur' || name === 'kids', through: !!p.through,
    };
    const handle = {
      stop(fade) { stopLoop(L, fade === undefined ? 0.5 : fade); },
      set(s) {
        if (!s) return;
        if (typeof s.vol === 'number') L.vol = s.vol;
        if (typeof s.pitch === 'number') L.pitch = s.pitch;
        if (typeof s.param === 'number') L.param = s.param;
        if (L.started && !L.stopped) {
          const t = ctx.currentTime;
          L.gain.gain.setTargetAtTime(loopLevel(L), t, 0.05);
          if (L.inst.set) L.inst.set({ param: L.param, pitch: L.pitch }, t);
        }
      },
      get name() { return name; },
    };
    if (!def) { warn('unknown loop ' + name); L.stopped = true; return handle; }
    if (loops.length >= MAX_LOOPS) {
      // the oldest loop gives way
      stopLoop(loops[0], 0.3);
    }
    loops.push(L);
    if (ready) startLoop(L);
    return handle;
  }

  function startLoop(L) {
    if (L.started || L.stopped) return;
    const t = ctx.currentTime;
    const def = L.def;
    const b = bus[def.bus || 'sfx'], dIn = L.through ? b.duck : b.dry, wIn = L.through ? b.wduck : b.wet;
    L.out = ctx.createGain();
    L.gain = ctx.createGain();
    L.gain.gain.setValueAtTime(0, t);
    L.gain.gain.setTargetAtTime(loopLevel(L), t, 0.08);
    L.out.connect(L.gain);
    const send = def.send === undefined ? 0.8 : def.send;
    const positional = !!(L.posFn || L.pos);
    if (positional) {
      L.lp = ctx.createBiquadFilter(); L.lp.type = 'lowpass'; L.lp.Q.value = 0.5; L.lp.frequency.value = 20000;
      L.panner = makePanner(L.radius);
      L.gain.connect(L.lp); L.lp.connect(L.panner); L.panner.connect(dIn);
      L.wet = ctx.createGain(); L.wet.gain.value = 0;
      L.gain.connect(L.wet); L.wet.connect(wIn);
      L.send = send;
      placeLoop(L, t, false);
    } else {
      L.gain.connect(dIn);
      L.wet = ctx.createGain(); L.wet.gain.value = WET * send;
      L.gain.connect(L.wet); L.wet.connect(b.wet);
    }
    try {
      L.inst = def.create(eng, L.out, { param: L.param, pitch: L.pitch });
    } catch (e) {
      warn('loop ' + L.name + ': ' + e.message);
      L.inst = { stop() {} };
    }
    L.started = true;
  }

  // a loop's level: its own, less a zone's babble (murmur, kids, or a loop played with people: true) and a zone's duck of
  // the ambience loops (water, fountains, air; not those played with through: true)
  function loopLevel(L) {
    return L.vol * (L.def.gain || 1) * (L.people ? babbleK : 1) * (L.def.bus === 'amb' && !L.through ? loopDuckK : 1);
  }

  function placeLoop(L, t, smooth) {
    const p = L.posFn ? L.posFn() : L.pos;
    if (!p) return;
    const x = p[0] || 0, y = p[1] || 0, z = p[2] || 0;
    const d = Math.sqrt(x * x + y * y + z * z);
    placePanner(L.panner, x, y, z, t, smooth);
    if (smooth) {
      L.lp.frequency.setTargetAtTime(lpFor(d), t, 0.1);
      L.wet.gain.setTargetAtTime(wetFor(d, L.radius, L.send), t, 0.1);
    } else {
      L.lp.frequency.setValueAtTime(lpFor(d), t);
      L.wet.gain.setValueAtTime(wetFor(d, L.radius, L.send), t);
    }
  }

  function stopLoop(L, fade) {
    if (L.stopped) return;
    L.stopped = true;
    const i = loops.indexOf(L);
    if (i >= 0) loops.splice(i, 1);
    if (!L.started) return;
    const t = ctx.currentTime, f = Math.max(0.02, fade);
    L.gain.gain.cancelScheduledValues(t);
    L.gain.gain.setValueAtTime(L.gain.gain.value, t);
    L.gain.gain.linearRampToValueAtTime(0, t + f);
    try { if (L.inst.stop) L.inst.stop(t + f + 0.05); } catch (e) { /* ignore */ }
    garbage.push({ t: t + f + 0.2, nodes: [L.out, L.gain, L.lp, L.panner, L.wet] });
  }

  // ------------------------------------------------------------ ambience beds

  // o: { fade, cell (the block key of the zone, or null outside the city), region (a region object, instead of cell),
  // zone (the zone itself: its `sound` is laid over the region's) }
  // Without cell or region, the player is somewhere no region owns (a cab, a landmark): only the drum's own choices apply.
  // Without zone, the zone the player stands in (game.zone) is meant; zone: null for none.
  function ambience(id, o) {
    const f = o && typeof o.fade === 'number' ? o.fade : 2;
    zone = o && o.zone !== undefined ? o.zone || null : (game && game.zone) || null;
    zoneSnd = zoneSoundNow();
    where(o && o.region !== undefined ? o.region : o && o.cell !== undefined ? o.cell : null);
    restyle();
    applyZoneMix(f);
    const want = BED_IDS.indexOf(id) >= 0 ? id : 'none';
    if (id && id !== 'none' && want === 'none') warn('unknown ambience ' + id);
    const spec = want === 'none' && !zoneSnd ? null : bedFor(want, region, clockNow(), zoneSnd);
    const key = spec ? spec.key : 'none', builds = !!spec && (want !== 'none' || spec.bed !== 'none' || spec.add.length > 0);
    if (want === wantBed && (!ready || (bed && bed.key === key) || (!bed && !builds))) return;
    wantBed = want; wantBedFade = f;
    if (ready) startBed(want, f);
  }

  // where the player is: a block key ('L:i:j'), a region object, or null. Cheap: quarters are cached.
  function where(w) {
    let r = null;
    if (w && typeof w === 'object') r = w;
    else if (typeof w === 'string' && w) {
      r = regionCache.get(w);
      if (r === undefined) {
        try { const c = parseKey(w); const q = quarterOf(c.L, c.i, c.j); r = q && q.region && q.region.id ? q.region : null; } catch (e) { r = null; }
        if (regionCache.size > 2000) regionCache.clear();
        regionCache.set(w, r);
      }
    }
    whereKey = w || null;
    if (r === region) return region;
    region = r;
    restyle();
    return region;
  }

  // how people speak here: the drum's, the region's and the zone's voice
  function restyle() {
    const v = resolveVoice(region, zoneSnd);
    if (v.talk === voiceStyle.talk && v.pitch === voiceStyle.pitch && v.range === voiceStyle.range) return;
    voiceStyle = v;
    if (voiceSynth) voiceSynth.style(voiceStyle);
  }

  // ------------------------------------------------------------ the sound of a zone

  // the zone's sound now: what zoneSound() last set (laid over the zone's own `sound`), or its own
  function zoneSoundNow() {
    if (!zone) return null;
    const over = zone.soundNow !== undefined ? zone.soundNow : zoneOver.get(zone.id);
    return timedZone(zoneSoundOf(over !== undefined ? over : zone.sound || null, zone.id));
  }
  // a zone's `at` entries may carry `babble` and `voice` as well: the ones that match the clock are laid over it now
  // ({ at: [{ hours: [21.5, 6.5], babble: 0 }] }: no crowd talk, children or voiced babble at night)
  const timedZones = new WeakMap();
  function timedZone(z) {
    if (!z || !Array.isArray(z.at) || !z.at.some((e) => e && (e.babble !== undefined || e.voice))) return z;
    const when = clockNow(); let key = '', babble = z.babble, voice = z.voice;
    z.at.forEach((e, k) => {
      if (!e || (e.babble === undefined && !e.voice) || (e.hours && !(when && inHours(when.hours, e.hours))) || !onDays(when, e.days)) return;
      key += k + ','; if (typeof e.babble === 'number') babble = clamp(e.babble, 0, 1); if (e.voice) voice = Object.assign({}, voice, e.voice);
    });
    if (!key) return z;
    let m = timedZones.get(z); if (!m) timedZones.set(z, m = new Map());
    let o = m.get(key); if (!o) { o = Object.assign({}, z, { babble, voice, key: z.key + '@' + key }); m.set(key, o); }
    return o;
  }

  // zoneSound(id, sound, fade): change a zone's sound while the game runs. sound is laid over the zone's own `sound`
  // ({ babble: 0 } keeps the rest); null goes back to its own. If the player stands in it, the change fades in over
  // fade seconds (default 1.5); otherwise it waits for them. id: the zone's id, or the zone itself.
  function zoneSound(id, s, f) {
    const fade = typeof f === 'number' ? Math.max(0.02, f) : 1.5;
    const list = [];
    if (id && typeof id === 'object') list.push(id);
    else { const W = game && game.world; if (W && Array.isArray(W.zones)) for (const q of W.zones) if (q.id === id) list.push(q); }
    const merged = (z) => (s ? Object.assign({}, z && z.sound, s) : undefined);
    if (list.length) for (const z of list) { if (s) z.soundNow = merged(z); else delete z.soundNow; }
    else if (s) zoneOver.set(id, merged(null)); else zoneOver.delete(id);
    if (zone && (list.indexOf(zone) >= 0 || zone.id === id)) refreshZone(fade);
  }

  function refreshZone(f) {
    zoneSnd = zoneSoundNow();
    restyle();
    applyZoneMix(f);
    if (askedRoom !== 'none') room(askedRoom, f);
    if (!ready) return;
    const spec = wantBed === 'none' && !zoneSnd ? null : bedFor(wantBed, region, clockNow(), zoneSnd);
    const key = spec ? spec.key : 'none', builds = !!spec && (wantBed !== 'none' || spec.bed !== 'none' || spec.add.length > 0);
    if ((bed && bed.key !== key) || (!bed && builds)) startBed(wantBed, f);
  }

  // a zone's duck and babble: buses and loops follow, smoothly over about f seconds
  function applyZoneMix(f) {
    const d = zoneSnd ? zoneSnd.duck : null, n = typeof d === 'number' ? d : 0, o = d && typeof d === 'object' ? d : {};
    const amt = (k, dflt) => clamp(typeof o[k] === 'number' ? o[k] : dflt, 0, 1);
    const want = { music: amt('music', n), sfx: amt('sfx', n), voice: amt('voice', 0), loops: amt('loops', n) };
    const bk = zoneSnd ? zoneSnd.babble : 1;
    if (!ready) { babbleK = bk; loopDuckK = 1 - want.loops; return; }
    if (want.music === duckNow.music && want.sfx === duckNow.sfx && want.voice === duckNow.voice && want.loops === duckNow.loops && bk === babbleK) return;
    duckNow = want; babbleK = bk; loopDuckK = 1 - want.loops;
    const t = ctx.currentTime, tc = Math.max(0.01, f / 3);
    for (const name of ['music', 'sfx', 'voice']) {
      const g = 1 - want[name];
      for (const p of [bus[name].zd.gain, bus[name].wzd.gain]) { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.setTargetAtTime(g, t, tc); }
    }
    for (const L of loops) if (L.started && !L.stopped) { const p = L.gain.gain; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.setTargetAtTime(loopLevel(L), t, tc); }
  }

  // the drum's clock, for sounds that keep hours (null where there is none, as on the dev page)
  function clockNow() {
    const c = game && game.clock;
    if (!c || typeof c.hours !== 'number') return null;
    let dayName = null; try { dayName = c.dayName ? c.dayName() : null; } catch (e) { dayName = null; }
    return { hours: c.hours, day: c.day, dayName };
  }

  function startBed(id, f) {
    const t = ctx.currentTime;
    if (bed) {
      const old = bed;
      old.out.gain.cancelScheduledValues(t);
      old.out.gain.setValueAtTime(old.out.gain.value, t);
      old.out.gain.linearRampToValueAtTime(0, t + f);
      fading.push({ inst: old.inst, stopAt: t + f + 0.05 });
      try { if (old.inst.stop) old.inst.stop(t + f + 0.05); } catch (e) { /* ignore */ }
      garbage.push({ t: t + f + 0.3, nodes: [old.out, old.wet] });
      bed = null;
    }
    if (id === 'none' && !zoneSnd) return;
    const spec = bedFor(id, region, clockNow(), zoneSnd);
    if (id === 'none' && spec.bed === 'none' && !spec.add.length) return;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, t);
    out.gain.linearRampToValueAtTime(1, t + Math.max(0.05, f));
    out.connect(bus.amb.dry);
    const wet = ctx.createGain(); wet.gain.value = WET * 0.5;
    out.connect(wet); wet.connect(bus.amb.wet);
    let inst;
    const built = voiceStyle.pitch !== 1 ? Object.assign({}, spec, { vpitch: voiceStyle.pitch }) : spec;
    try { inst = createBed(eng, id, out, built); } catch (e) { warn('bed ' + id + ': ' + e.message); inst = { stop() {} }; }
    bed = { id, key: spec.key, spec, out, wet, inst };
  }

  function room(id, f) {
    askedRoom = id;
    const mapped = resolveReverb(id, region, zoneSnd);
    wantRoom = ROOM_IDS.indexOf(mapped) >= 0 ? mapped : ROOM_IDS.indexOf(id) >= 0 ? id : 'none';
    if (ready) reverb.set(wantRoom, typeof f === 'number' ? f : 1);
  }

  // a timed bed (layers that keep hours, quarters that sleep by day) is checked against the clock every few seconds
  function checkTime(now) {
    if (now < timeCheck) return;
    timeCheck = now + 3;
    if (zone && zoneSnd && Array.isArray(zoneSnd.at) && zoneSoundNow() !== zoneSnd) { refreshZone(3); return; }
    if (!bed || !bed.spec || !bed.spec.timed) return;
    const key = bedFor(bed.id, region, clockNow(), zoneSnd).key;
    if (key !== bed.key) startBed(bed.id, 3);
  }

  // ------------------------------------------------------------ music

  function music(id, o) {
    const p = o || {};
    if (id && !CUES[id]) { warn('unknown cue ' + id); return; }
    wantMusic = id ? { id, o: p } : null;
    if (!ready) return;
    if (!id) { stopMusic(p.fade === undefined ? 2.5 : p.fade); return; }
    startMusic(id, p);
  }

  function stopMusic(f) {
    if (!cue) return;
    const t = ctx.currentTime, old = cue;
    old.out.gain.cancelScheduledValues(t);
    old.out.gain.setValueAtTime(old.out.gain.value, t);
    old.out.gain.linearRampToValueAtTime(0, t + Math.max(0.05, f));
    fading.push({ inst: old.inst, stopAt: t + f + 0.05 });
    try { if (old.inst.stop) old.inst.stop(t + f + 0.05); } catch (e) { /* ignore */ }
    garbage.push({ t: t + f + 4, nodes: [old.out, old.gain, old.panner, old.lp, old.wet, old.score] });
    cue = null;
  }

  function startMusic(id, p) {
    const positional = !!p.pos;
    const vol = p.vol === undefined ? 1 : p.vol;
    const f = p.fade === undefined ? 2.5 : p.fade;
    if (cue && cue.id === id && cue.positional === positional) {
      cue.gain.gain.setTargetAtTime(vol, ctx.currentTime, 0.3);
      cue.posFn = typeof p.pos === 'function' ? p.pos : null;
      cue.pos = Array.isArray(p.pos) ? p.pos : null;
      return;
    }
    stopMusic(f);
    const t = ctx.currentTime;
    const c = { id, positional, out: ctx.createGain(), gain: ctx.createGain(), panner: null, lp: null, wet: null, score: null,
      posFn: typeof p.pos === 'function' ? p.pos : null, pos: Array.isArray(p.pos) ? p.pos : null, radius: p.radius || 6, send: 0.9, inst: null };
    c.out.gain.setValueAtTime(0, t);
    c.out.gain.linearRampToValueAtTime(1, t + Math.max(0.05, f));
    c.gain.gain.value = vol;
    c.gain.connect(c.out);
    const b = bus.music;
    if (positional) {
      c.lp = ctx.createBiquadFilter(); c.lp.type = 'lowpass'; c.lp.Q.value = 0.5;
      c.panner = makePanner(c.radius);
      c.out.connect(c.lp); c.lp.connect(c.panner); c.panner.connect(b.dry);
      c.wet = ctx.createGain(); c.out.connect(c.wet); c.wet.connect(b.wet);
      placeLoop(c, t, false);
    } else {
      c.out.connect(b.dry);
      c.score = ctx.createGain(); c.score.gain.value = SCORE_SEND;
      c.out.connect(c.score); c.score.connect(scoreConv);
    }
    try {
      c.inst = createCue(eng, id, c.gain, params);
    } catch (e) {
      warn('cue ' + id + ': ' + e.message);
      c.inst = { stop() {}, done() { return true; } };
    }
    cue = c;
  }

  function musicParam(name, value) {
    params[name] = value;
    if (ready && cue && cue.inst.param) {
      try { cue.inst.param(name, value, ctx.currentTime); } catch (e) { warn('param: ' + e.message); }
    }
  }

  // ------------------------------------------------------------ scheduler

  function tick() {
    if (!ready) return;
    const now = ctx.currentTime;
    // when ticks come late (a slow frame, a background tab) look further ahead
    const gap = lastTick < 0 ? 0 : now - lastTick;
    const ahead = Math.min(2.5, Math.max(LOOKAHEAD, gap * 1.6));
    lastTick = now;
    const horizon = now + ahead;
    for (let i = 0; i < loops.length; i++) {
      const L = loops[i];
      if (L.started && L.inst.tick) safeTick(L.inst, now, horizon, 'loop:' + L.name);
    }
    if (bed && bed.inst.tick) safeTick(bed.inst, now, horizon, 'bed:' + bed.id);
    if (cue) {
      if (cue.inst.tick) safeTick(cue.inst, now, horizon, 'cue:' + cue.id);
      if (cue.inst.done && cue.inst.done(now)) {
        const id = cue.id;
        stopMusic(0.5);
        wantMusic = null;
        if (game && game.events && game.events.emit) { try { game.events.emit('audio:music-end', id); } catch (e) { /* ignore */ } }
      }
    }
    for (let i = fading.length - 1; i >= 0; i--) {
      const F = fading[i];
      if (now > F.stopAt) { fading[i] = fading[fading.length - 1]; fading.pop(); continue; }
      if (F.inst.tick) safeTick(F.inst, now, Math.min(horizon, F.stopAt));
    }
  }

  function safeTick(inst, now, horizon, label) {
    const t0 = prof ? performance.now() : 0;
    try { inst.tick(now, horizon); } catch (e) { warn('tick: ' + e.message); inst.tick = null; }
    if (prof) { const d = performance.now() - t0; const k = label || 'other'; if (!(prof[k] >= d)) prof[k] = d; }
  }

  function update(dt) {
    if (!ready) return;
    const now = ctx.currentTime;
    if (offline || lastTick < 0 || now - lastTick > 0.02) tick();
    for (let i = 0; i < loops.length; i++) {
      const L = loops[i];
      if (L.started && L.posFn) placeLoop(L, now, true);
    }
    if (cue && cue.posFn) placeLoop(cue, now, true);
    for (let i = 0; i < MAX_VOICES; i++) {
      const v = voices[i];
      if (v.active && now > v.end) { v.active = false; v.src = null; v.gain = null; }
    }
    for (let i = garbage.length - 1; i >= 0; i--) {
      const G = garbage[i];
      if (now > G.t) {
        for (let k = 0; k < G.nodes.length; k++) { const n = G.nodes[k]; if (n) { try { n.disconnect(); } catch (e) { /* ignore */ } } }
        garbage[i] = garbage[garbage.length - 1]; garbage.pop();
      }
    }
    tickPeals(now);
    tickTunes(now);
    tickTonals(now);
    reverb.update(now);
    checkTime(now);
  }

  // ------------------------------------------------------------ unlock

  function unlock() {
    if (!ctx) {
      const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return;
      try { init(new AC({ latencyHint: 'interactive' })); } catch (e) { warn('no audio: ' + e.message); return; }
    }
    if (!offline && ctx.state !== 'running' && ctx.resume) ctx.resume().catch(() => {});
  }

  function activeVoices() {
    let n = 0;
    const now = ctx ? ctx.currentTime : 0;
    for (let i = 0; i < MAX_VOICES; i++) if (voices[i].active && now <= voices[i].end) n++;
    return n;
  }

  // debug(): what the drum's sound is doing now. The bed asked for and the one built, the region, the mix of each
  // kind of sound, brightness, level, the extra layers, the room, the voices and the music's style.
  function debugNow() {
    const spec = bed ? bed.spec : wantBed === 'none' && !zoneSnd ? null : bedFor(wantBed, region, clockNow(), zoneSnd);
    const st = musicStyle();
    return {
      ready, bed: bed ? bed.id : 'none', asked: wantBed, fading: fading.length, tonal: tonals.filter((v) => !v.cut).length, peals: peals.length, tunes: tunes.length, built: spec ? spec.bed : 'none', key: spec ? spec.key : 'none',
      region: region ? region.id : null, where: whereKey, mix: spec && spec.mix ? Object.assign({}, spec.mix) : null,
      bright: spec ? spec.bright : 0, level: spec ? spec.level : 1,
      layers: spec ? spec.add.map((L) => L.kind + (L.character || L.machine || L.water || L.pattern || L.crowd || L.cue ? ':' + (L.character || L.machine || L.water || L.pattern || L.crowd || L.cue) : '') + (L.level !== undefined ? '@' + L.level : '')) : [],
      room: reverb ? reverb.id : wantRoom, roomAsked: askedRoom, voice: Object.assign({}, voiceStyle),
      steps: SURFACES.reduce((o, sf) => { const m = resolveSurface(sf, region, zoneSnd); if (m !== sf) o[sf] = m; return o; }, {}),
      zone: zone ? zone.id : null, zoneSound: zoneSnd ? { bed: zoneSnd.as || null, babble: zoneSnd.babble, duck: Object.assign({}, duckNow), changed: !!(zone && (zone.soundNow !== undefined || zoneOver.has(zone.id))) } : null,
      music: { cue: cue ? cue.id : null, shift: st.shift, mode: st.deg.join(','), tempo: st.tempo.slice(), wander: st.wander },
      clock: clockNow(),
    };
  }
  const debug = debugNow;
  Object.assign(debug, {
    activeVoices, loops: () => loops.length, bed: () => (bed ? bed.id : 'none'), cue: () => (cue ? cue.id : null),
    room: () => (reverb ? reverb.id : 'none'), ducking: () => (ctx ? ctx.currentTime < duckUntil : false), tick,
    eng: () => eng, master: () => master, warmed: () => warmed, slowWarm: () => slowWarm.slice(),
    profile: (on) => { if (on) prof = {}; const p = prof; if (on === false) prof = null; return p; },
    region: () => region,
  });

  // for the dev page and tests: hear another drum's sound (undefined goes back to this drum's own)
  function drumSoundSet(sd) {
    setDrumSound(sd);
    voiceStyle = resolveVoice(region, zoneSnd);
    if (voiceSynth) voiceSynth.style(voiceStyle);
    if (ready && wantBed !== 'none') startBed(wantBed, wantBedFade);
    return drumSound();
  }

  return {
    unlock, update, play, loop, ambience, where, reverb: room, music, musicParam, voice, footstep, ui, setVolumes, duck,
    bell, horn, peal, tune, warmBells, noteNumber, zoneSound,
    // the loops playing now, where they are from the listener (tools/audio-drum.mjs --zone renders them again offline)
    liveLoops: () => loops.filter((L) => !L.stopped).map((L) => ({ name: L.name, vol: L.vol, param: L.param, radius: L.radius, people: L.people, through: L.through, pos: L.posFn ? L.posFn().slice(0, 3) : L.pos ? L.pos.slice(0, 3) : null })),
    drumSound: drumSoundSet,
    names: Object.keys(SFX).concat(Object.keys(LOOPS), Object.keys(PITCHED)),
    lists: {
      sfx: Object.keys(SFX), loops: Object.keys(LOOPS), beds: BED_IDS.slice(), reverbs: ROOM_IDS.slice(),
      pitched: Object.keys(PITCHED), voices: TUNE_VOICES.slice(), work: Object.keys(LOOPS).filter((k) => LOOPS[k].work), cues: Object.keys(CUES), ui: Object.keys(UI_SFX), surfaces: SURFACES.slice(), timbres: TIMBRES.slice(), layers: LAYER_KINDS.slice(),
    },
    get context() { return ctx; },
    get ready() { return ready; },
    debug,
    dispose() { if (timer) clearInterval(timer); timer = null; },
  };
}

