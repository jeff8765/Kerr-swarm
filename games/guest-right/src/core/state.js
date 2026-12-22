// Settings, saving, and the clock.
import { clamp, pad2, Events } from './util.js';
import { PROFILE, carriedSave } from './profile.js';

// Storage that never throws: localStorage when it works, memory when it does not (private windows, previews).
// Two of them are made (src/main.js): game.shared, for what belongs to the player wherever they are (settings, the
// drums they have been to), and game.save, for what belongs to this visit to this drum (the journal, where you stand,
// the wallet). Chervil's keys are the ones the game always used ('guest-right:story'); another drum's carry its id
// ('guest-right:sloe:story'). What is kept only in memory is one table for all of them, so that it can be carried over
// a change of drum in window.name (src/core/profile.js) where storage does not work.
const MEM = carriedSave() || {};
export function memory() { return MEM; }
export class Save {
  constructor(key = 'guest-right') { this.key = key; this.mem = MEM; this.ok = false; try { const k = '__gr_probe'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); this.ok = true; } catch (e) { this.ok = false; } }
  get(name, fallback) {
    try { const raw = this.ok ? window.localStorage.getItem(this.key + ':' + name) : this.mem[this.key + ':' + name]; if (raw === null || raw === undefined) return fallback; return JSON.parse(raw); } catch (e) { return fallback; }
  }
  set(name, value) { const raw = JSON.stringify(value); if (!this.ok) this.mem[this.key + ':' + name] = raw; if (this.ok) { try { window.localStorage.setItem(this.key + ':' + name, raw); } catch (e) { this.ok = false; this.mem[this.key + ':' + name] = raw; } } }
  remove(name) { delete this.mem[this.key + ':' + name]; if (this.ok) { try { window.localStorage.removeItem(this.key + ':' + name); } catch (e) { /* ignore */ } } }
}

const DEFAULTS = {
  quality: 'high', renderScale: 1, fov: 75, sensitivity: 1, invertY: false, headBob: true, subtitles: 'small',
  volMaster: 0.9, volMusic: 0.7, volSfx: 0.9, volVoice: 0.8, volAmbience: 0.8, daySpeed: 48,
};
export class Settings {
  constructor(save, events) { this.save = save; this.events = events; this.v = Object.assign({}, DEFAULTS, save.get('settings', {})); }
  get(k) { return this.v[k]; }
  set(k, value) { if (this.v[k] === value) return; this.v[k] = value; this.save.set('settings', this.v); this.events.emit('settings', { key: k, value }); }
  all() { return Object.assign({}, this.v); }
}

// The drum's day. minutes run 0..1440; day counts from 1 (the day you arrive: in Chervil, a Thursday).
// A drum's profile gives its own calendar and lamp hours (PROFILE.clock):
//   days: names of day 1, 2, 3 ... of a visit;  after: what later days are called;  start: [day, hour] of arrival;
//   festive: streets are dressed up to and including this day (0: never);  quiet: the day nobody uses a device (0: none);
//   lampsUp, lampsDown: hours the home and street lamps come up and fade (06:30 and 23:00);
//   dawn: [from, to], dusk: [from, to]: the sunline's ramps (06:00 to 09:00, 15:00 to 18:00);  sun: its full strength (1).
const CK = Object.assign({ days: ['Thursday', 'the Quiet', 'Booking Day', 'the fourth morning'], after: 'another day', start: [1, 9.667], festive: 3, quiet: 2,
  lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 }, PROFILE.clock);
export const CALENDAR = CK;
export const DAY_NAMES = [''].concat(CK.days);
export class Clock {
  constructor(game) { this.game = game; this.day = CK.start[0]; this.minutes = Math.round(CK.start[1] * 60); this.paused = false; this.rate = 1; this.regionLamps = null; this._lw = 0; this._lv = 1; }
  // A region may keep its own lamp hours (a region's `lamps`: [{ from, to, level }, ...], hours on the drum's clock; a
  // span may run past midnight). The level is eased in over a second or two as the player walks into the region.
  easeLamps(dt) {
    const rl = this.regionLamps; let tgt = null;
    if (rl) { const h = this.hours; for (const e of rl) { const a = e.from, b = e.to; if (!(a <= b ? (h >= a && h < b) : (h >= a || h < b))) continue; if (e.days && e.days.indexOf((a > b && h < b) ? this.day - 1 : this.day) < 0) continue; tgt = e.level; break; } }
    const k = Math.min(1, dt * 1.2);
    if (tgt !== null) { this._lv = this._lw > 0.001 ? this._lv + (tgt - this._lv) * k : tgt; this._lw = Math.min(1, this._lw + dt / 1.5); }
    else if (this._lw > 0) this._lw = Math.max(0, this._lw - dt / 1.5);
  }
  get festive() { return this.day <= CK.festive; }
  get quiet() { return CK.quiet > 0 && this.day === CK.quiet; }
  get hours() { return this.minutes / 60; }
  // real seconds -> game minutes. daySpeed is real minutes per game day.
  update(dt) {
    if (this.paused) return;
    const perDay = (this.game.settings ? this.game.settings.get('daySpeed') : 48) * 60;
    this.minutes += dt * 1440 / perDay * this.rate;
    while (this.minutes >= 1440) { this.minutes -= 1440; this.day++; this.game.events.emit('clock:day', this.day); }
  }
  label() { const m = Math.floor(this.minutes); return pad2(Math.floor(m / 60)) + ':' + pad2(m % 60); }
  dayName() { return DAY_NAMES[this.day] || CK.after; }
  set(day, hour) { this.day = day; this.minutes = hour * 60; this.game.events.emit('clock:jump'); }
  // advance to the next time the clock reads `hour` (0..24)
  skipTo(hour) { const target = hour * 60; if (target <= this.minutes + 0.5) { this.day++; this.game.events.emit('clock:day', this.day); } this.minutes = target; this.game.events.emit('clock:jump'); }
  // 0..1 home and street lamps: ramp from 06:30 over 20 minutes, fade from 23:00 over 30
  lamps() { const b = this.lampsBase(); return this._lw > 0.001 ? b + (this._lv - b) * this._lw : b; }
  lampsBase() { const h = this.hours, u = CK.lampsUp, d = CK.lampsDown; if (h < u) return 0.22; if (h < u + 0.3333) return 0.22 + 0.78 * (h - u) / 0.3333; if (h < d) return 1; if (h < d + 0.5) return 1 - 0.78 * (h - d) / 0.5; return 0.22; }
  // 0..1 the sunline: dawn 06:00-09:00, full sun to 15:00, dusk to 18:00 (linear ramps, as the docs take them)
  sun() { const h = this.hours, a = CK.dawn, b = CK.dusk; if (h < a[0]) return 0; if (h < a[1]) return (h - a[0]) / (a[1] - a[0]); if (h < b[0]) return 1; if (h < b[1]) return 1 - (h - b[0]) / (b[1] - b[0]); return 0; }
  night() { return clamp(1 - this.sun() * 4, 0, 1); }
  part() { const h = this.hours; return h < 5 ? 'night' : h < 11 ? 'morning' : h < 15 ? 'midday' : h < 22 ? 'evening' : 'night'; }
}

export function makeEvents() { return new Events(); }
