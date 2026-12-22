// What the drum being visited says and is called: the word lists, people, places and sayings that the engine's own
// modules draw on. They come from the drum's profile (PROFILE.content, see src/drums/README.md). A list a profile
// leaves out falls back to Chervil's for the city's word lists (and says so on the console: it means a drum is
// speaking with Chervil's voice), and to nothing for people, places and sayings.
import { PROFILE } from './profile.js';
import {
  BLOCK_FIRST as C_BLOCK_FIRST, BLOCK_LAST as C_BLOCK_LAST, BLOCK_WHOLE as C_BLOCK_WHOLE, AVENUE_LAST as C_AVENUE_LAST, STREET_LAST as C_STREET_LAST,
  STREET_FIRST as C_STREET_FIRST, FAMILY as C_FAMILY, GIVEN as C_GIVEN, TRADES as C_TRADES, HALL_DISHES as C_HALL_DISHES, BLOCK_PRIDE as C_BLOCK_PRIDE,
  NOTICES as C_NOTICES, BAND_LINES as C_BAND_LINES, STAIR_LINES as C_STAIR_LINES, COURT_CARDS as C_COURT_CARDS,
} from '../content/city.js';
import { baseContent } from '../content/base.js';

const C = PROFILE.content || {};
const borrowed = [];
const city = (name, fallback) => { if (C[name] !== undefined) return C[name]; borrowed.push(name); return fallback; };

// ---- the city's word lists (shapes as in src/content/city.js)
export const BLOCK_FIRST = city('BLOCK_FIRST', C_BLOCK_FIRST);
export const BLOCK_LAST = city('BLOCK_LAST', C_BLOCK_LAST);
export const BLOCK_WHOLE = city('BLOCK_WHOLE', C_BLOCK_WHOLE);
export const AVENUE_LAST = city('AVENUE_LAST', C_AVENUE_LAST);
export const STREET_LAST = city('STREET_LAST', C_STREET_LAST);
export const STREET_FIRST = city('STREET_FIRST', C_STREET_FIRST);
export const FAMILY = city('FAMILY', C_FAMILY);
export const GIVEN = city('GIVEN', C_GIVEN);
export const TRADES = city('TRADES', C_TRADES);
export const HALL_DISHES = city('HALL_DISHES', C_HALL_DISHES);          // what a block's centre offers today: [name, line]
export const BLOCK_PRIDE = city('BLOCK_PRIDE', C_BLOCK_PRIDE);
export const NOTICES = city('NOTICES', C_NOTICES);
export const BAND_LINES = city('BAND_LINES', C_BAND_LINES);
export const STAIR_LINES = city('STAIR_LINES', C_STAIR_LINES);
export const COURT_CARDS = city('COURT_CARDS', C_COURT_CARDS);
if (borrowed.length && PROFILE.id !== 'chervil') console.warn('[content] ' + PROFILE.id + ' borrows from Chervil: ' + borrowed.join(', '));

// ---- people, places and sayings (shapes as in ARCHITECTURE.md, "Content data")
// PLACES, DISCOVERIES, CUSTOMS and ITEMS are below WORDS: under the drum's own, they hold src/content/base.js.
export const CAST = C.CAST || {};
export const CHATTER = C.CHATTER || [];
export const SIGNS = C.SIGNS || {};
export const MENUS = C.MENUS || {};
export const TIPS = C.TIPS && C.TIPS.length ? C.TIPS : ['Out is down. The middle is up.', 'Avenues run spinward. Streets run along the axis.', 'A thing dropped lands a little anti of where you let it go.'];

// ---- small words the engine's own sentences need. A profile gives `words` to change any of them.
const W0 = {
  drum: 'Chervil',                              // the drum's name
  centre: 'hall', theCentre: 'the hall',        // what stands at a block court's front side
  centreBoast: 'one long table',                // the lobby board's last line, beside the head count
  centreToday: 'Today',                         // "<Today>: <what it offers>"
  centrePrompt: 'Ask at the pass',
  guest: 'wanderer',
  station: 'Station Ring 2',
  stationSub: 'the glide platform, the Ledger, the guest desk',
  homeBlock: 'Candlewick',                      // the home block's name (from the profile's `named` at [0, 0, 3])
  row: 'Herb Row',                              // the drum's row (PROFILE.row)
  title: 'Three nights in Chervil',             // the journal's title and the title screen's subtitle (PROFILE.title.sub)
  kicker: 'An open drum on Herb Row',           // the title screen's kicker (PROFILE.title.kicker)
  playerFrom: 'Spelt',                          // where the player is from (in Spelt itself, a builder may say otherwise)
  friend: 'Pell, at Spelt',                     // who the player's cards go to
  hollow: 'the Hollow',                         // the drum's open middle, as a menu names it
  anotherBlock: 'Another block of Chervil',     // the cab's way to the picker
  leaveNote: 'Chervil will keep turning without you.',      // the pause menu's line under "Leave to title"
  somewhere: 'Somewhere in Chervil',            // a page or map box that cannot say where
  daySpeedHint: 'Minutes of real time for one day in Chervil',
};
const HOME_NAMED = (PROFILE.named || []).find((n) => n && n.at && n.at[0] === 0 && n.at[1] === 0 && n.at[2] === 3);
const DRUM_NAME = PROFILE.name || W0.drum;
// What a profile does not give is said of this drum: Chervil's own words where the drum is Chervil.
const W1 = PROFILE.id === 'chervil' || !PROFILE.id ? {} : {
  homeBlock: HOME_NAMED && HOME_NAMED.name ? HOME_NAMED.name : 'the home block',
  row: PROFILE.row || 'the row', title: 'Three nights in ' + DRUM_NAME,
  kicker: PROFILE.kind ? PROFILE.kind.charAt(0).toUpperCase() + PROFILE.kind.slice(1) + (PROFILE.row ? ' on ' + PROFILE.row : '') : 'A drum of Merrow',
  anotherBlock: 'Another block of ' + DRUM_NAME, leaveNote: DRUM_NAME + ' will keep turning without you.',
  somewhere: 'Somewhere in ' + DRUM_NAME, daySpeedHint: 'Minutes of real time for one day in ' + DRUM_NAME,
  station: 'the station ring', stationSub: 'the glide platform, the ring counter, the board',
};
if (PROFILE.title && PROFILE.title.sub) W1.title = PROFILE.title.sub;
if (PROFILE.title && PROFILE.title.kicker) W1.kicker = PROFILE.title.kicker;
if (PROFILE.row) W1.row = PROFILE.row;
export const WORDS = Object.assign({}, W0, { drum: DRUM_NAME }, W1, PROFILE.words);
if (!(PROFILE.words && PROFILE.words.centres)) WORDS.centres = WORDS.centre + 's';         // 'halls'

// ---- places, finds, customs and things: the drum's own, over the shared base (src/content/base.js), so the ids the
// shared lots and the generated city use exist in every drum. The drum's own object is kept and only filled in where it
// lacks an id (Chervil's PLACES carries a non-enumerable `neighbours`, and lacks none of them).
const BASE = baseContent(WORDS);
const under = (own, base) => { const o = own || {}; for (const k of Object.keys(base)) if (!Object.prototype.hasOwnProperty.call(o, k)) o[k] = base[k]; return o; };
export const PLACES = under(C.PLACES, BASE.PLACES);
export const DISCOVERIES = under(C.DISCOVERIES, BASE.DISCOVERIES);
export const ITEMS = under(C.ITEMS, BASE.ITEMS);
export const CUSTOMS = (C.CUSTOMS || []).concat(BASE.CUSTOMS.filter((b) => !(C.CUSTOMS || []).some((c) => c.term === b.term)));

// ---- shared lines in a drum that is not Chervil
// The shared stock (the generated city's lots and streets) was written in Chervil. Where a line leans on Chervil
// itself (its own history, its named people, the three days of a visit to it), Chervil keeps the line and any other
// drum hears a plain one that is true anywhere:   pickLine(chervilLine, generalLine)
export const IN_CHERVIL = PROFILE.id === 'chervil' || !PROFILE.id;
export function pickLine(chervil, general) { return IN_CHERVIL ? chervil : general; }
// The customs of an open drum that shared lines may lean on. Chervil keeps them all; another drum lists those it
// shares in PROFILE.customs (an open or hall drum may well keep most of them):
//   'halls'       a cooked hall to a block, one long table, a seat for any guest, the hall meal on Thursdays
//   'guestRight'  three nights' guest-right, a bed in the Margin, the fourth night you stay as long as you cook
//   'ledger'      the Ledger at the station ring, the Margin, a third child by the block's leave, the old Count board
//   'longFlight'  Booking night's Long Flight up the dark Spindle with hand lamps
//   'lids'        lidded cups lent and brought back to any shop with a lid on its sign
// A drum's day without devices is not here: it is the clock's (game.clock.quiet, and CALENDAR.quiet in state.js).
const KEPT = Array.isArray(PROFILE.customs) ? PROFILE.customs : IN_CHERVIL ? ['halls', 'guestRight', 'ledger', 'longFlight', 'lids'] : [];
export function keeps(custom) { return KEPT.indexOf(custom) >= 0; }
// Keep a line where the drum keeps the custom it leans on, else the plain one (or nothing, if none is given).
export function ifKeeps(custom, line, general) { return keeps(custom) ? line : general; }
// Lines of a list that a drum may hear: each item is a line, or { keeps: 'ledger', line } / { chervil: true, line }.
export function lines(list) {
  const out = [];
  for (const x of list) {
    if (x && typeof x === 'object' && !Array.isArray(x) && x.line !== undefined) { if ((x.keeps && !keeps(x.keeps)) || (x.chervil && !IN_CHERVIL)) continue; out.push(x.line); }
    else out.push(x);
  }
  return out;
}
