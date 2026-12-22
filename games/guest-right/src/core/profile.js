// Which drum this visit is to, and what is known about it.
//
// The game runs one drum to a page load. The drum's id is read once, here, before anything else is evaluated; its
// PROFILE (everything about the drum that is not the engine: its names, its look, its regions, its people's words,
// its Hollow's plan) is a module of its own, src/drums/<id>/profile.js, and is put into PROFILE by the entry
// (src/dev.js, or the bundle's own entry) before src/main.js is loaded. So any shared module may read PROFILE at
// its top level. This file imports nothing.
//
// Order of belief for the drum's id: the address bar (?drum=sloe), then window.name (it survives a reload where
// storage does not), then storage, then Chervil.
const IDS = ['chervil', 'sorrel', 'rue', 'lovage', 'tansy', 'yarrow', 'borage', 'sloe', 'kittiwake', 'gloaming', 'squall', 'carillon', 'dulse', 'madder', 'ochre', 'spelt'];
const STORE = 'guest-right:drum';
const NAME_TAG = 'gr1:';

// What window.name carried over the last reload: { drum, mem } (mem: the saved values, where storage does not work).
function carried() {
  try { const n = window.name || ''; if (n.indexOf(NAME_TAG) !== 0) return null; return JSON.parse(n.slice(NAME_TAG.length)); } catch (e) { return null; }
}
function readId() {
  let id = null;
  try { id = new URLSearchParams(window.location.search).get('drum'); } catch (e) { id = null; }
  if (!id) { const c = carried(); if (c && c.drum) id = c.drum; }
  if (!id) { try { id = window.localStorage.getItem(STORE); if (id) id = JSON.parse(id); } catch (e) { id = null; } }
  id = String(id || 'chervil').toLowerCase();
  return IDS.indexOf(id) >= 0 ? id : 'chervil';
}

export const DRUM_IDS = IDS;
export const DRUM_ID = readId();
export const IS_CHERVIL = DRUM_ID === 'chervil';
// The drum's profile. Filled by setProfile before the game's modules load; see src/drums/README.md for its fields.
export const PROFILE = { id: DRUM_ID };
export function setProfile(p) { if (p) Object.assign(PROFILE, p); PROFILE.id = DRUM_ID; return PROFILE; }
// Saved values carried in window.name (only where storage does not work): src/core/state.js reads them once.
export function carriedSave() { const c = carried(); return c && c.mem ? c.mem : null; }
// Go to another drum: remember which, in every place that may survive, and load the page again.
export function leaveFor(id, mem) {
  if (IDS.indexOf(id) < 0) return false;
  try { window.localStorage.setItem(STORE, JSON.stringify(id)); } catch (e) { /* no storage */ }
  try { window.name = NAME_TAG + JSON.stringify({ drum: id, mem: mem || null }); } catch (e) { /* too big, or not allowed */ }
  try {
    const u = new URL(window.location.href);
    if (u.searchParams.has('drum')) { u.searchParams.set('drum', id); window.location.replace(u.toString()); return true; }
  } catch (e) { /* no address to change */ }
  window.location.reload();
  return true;
}
