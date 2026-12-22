# The sixteen drums

Guest-Right began as three nights in Chervil. The same engine now walks any of Merrow's sixteen drums. Every drum
is the same size and turns at the same rate (the Glide, the cabs and the station rings depend on it): the grid of
blocks, the decks, the bands and the weight at each deck are the same everywhere. What differs is everything inside.

**One drum to a page load.** `src/core/profile.js` reads which (`?drum=sloe`, else the one last travelled to, else
Chervil). Going to another drum saves, notes where to, and loads the page again. So a drum's modules never share a
page with another drum's: a module of Sloe's may register `special.school` and it is simply Sloe's school.

## A drum's folder

    src/drums/<id>/profile.js     export const profile = { ... }   data only; may import the drum's own data modules
    src/drums/<id>/places.json    the drum's place modules, as paths under src/ ("drums/sloe/lots_press.js")
    src/drums/<id>/*.js           its lots, court middles, landmarks, station, Hollow, story, content

`src/places.json` lists the places every drum has (the generated city, the Hollow's land, the shared lots, people).
`src/props.json` lists Chervil's hand-built modules that are loaded everywhere for the props they define, so every
prop that exists (`'court.fountain'`, `'toys.kite'`, `'books.armchair'`) can be placed in any drum.

`PROFILE` (from `src/core/profile.js`) is filled before any other module loads, so a module may read it at its top level.
Rules for modules are in ARCHITECTURE.md (named relative imports ending in `.js`, exports at column 0, no default
exports, no top-level await, no import cycles).

## The profile

Everything is optional except `id` and `name`. What a profile leaves out is Chervil's, and the console says so.

```js
export const profile = {
  id: 'sloe', name: 'Sloe', row: 'Stone Row', kind: 'a guild drum', motto: '...',
  title: { kicker: 'A guild drum on Stone Row', sub: 'Three nights in Sloe' },
  titleSpawn: ['home', 1, 20.4],            // where the title screen's camera stands: [spawn, day, hour]
  words: { ... },                           // src/core/content.js WORDS: drum, centre, theCentre, centreBoast, centreToday,
                                            // centrePrompt, guest, station, stationSub
  clock: { days: ['Firstday', ...], after: 'another day', start: [1, 9.5], festive: 0, quiet: 0,
           lampsUp: 6.5, lampsDown: 23, dawn: [6, 9], dusk: [15, 18], sun: 1 },      // src/core/state.js
  look: { ... },                            // the drum's base colours: src/world/look.js
  regions: [ ... ], pinned: [ ... ],        // below
  quarterLooks: { 'Rosemarch': { ... } },   // a look (and lamps) for one quarter, over its region's: below
  specialNames: { market: { name, sign, sub, words, as } },   // a shared special by the drum's own name: below
  blockLook: (info) => look | null,         // a look for one block, over its quarter's: below
  hours: { count: 12, startDeg: 0, names: [...] },   // the drum's Hours round the circumference: below
  named: [{ at: [0, 0, 3], name: 'Hammerfold', avenue: 'Anvil Row', street: 'Quench Street', hall: '...', cook: '...', dish: ['...', '...'] }],
  centreNames: ["{cook}'s Hall"],           // what a block's centre is called: {cook} {first} {block} {avenue} {street}
  mix: { rooms, xl, l, trades, court, centre, xlChance }, plan: { courtHalf, courtBack, decks },      // drum-wide; a region's overrides
  content: { ... },                         // below
  customs: ['halls', 'ledger'],             // which open-drum customs the shared lots may lean on here: "Words and customs"
  magnets: [...], castDays: { ... },        // src/sim/people_mind.js: where crowds and named people go, by day and hour
  chapters: [[id, title, sub, spawn, day, hour], ...], ending: { stayed: [...], left: [...], stayedSub, leftSub }, thanks: '...',
  station: { ... }, hollow: { ... }, people: { ... },      // their own sections below
};
```

`at: [L, i, j]` is a block: layer 0..57 from the rim, i round the drum (0 at the home meridian, may be negative),
j 1..17 along the axis. The home block is always `[0, 0, 3]`: name it in `named`.

### Regions

A drum of two hundred million is a country. The city is cut into quarters (three layers deep, about six blocks
round, four along: about a kilometre each way), and each quarter is one of the drum's regions, chosen by address
and by the share each region has of that band of decks (`src/city/regions.js`). Give five to seven.

```js
regions: [{
  id: 'forge', name: 'the forge quarters', blurb: 'one line for the map and the cab',
  share: { low: 4, middle: 2, high: 0 },          // how much of each band is this region (relative weights)
  quarters: ['Hammerfold', 'Slagside', ...],       // names of its quarters: twenty or more
  tags: ['loud', 'works'],                         // chatter entries whose `tags` name the region's id or one of these are heard here
  look: { ... },                                   // laid over the drum's look
  names: { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, HALL_DISHES, BLOCK_PRIDE, centreNames,
           NOTICES, STAIR_LINES, avoid },  // any of them (avoid: joins its block names may not make, below)
  mix: {
    rooms: [['clinic', 'CLINIC', 'walk in'], ...],            // rooms a block keeps: [use, sign, sub]; built by 'room.<use>'
    xl: [['foundry', 3], ['baths', 1]],                       // the big lot a block may have: [kind, weight]; 'special.<kind>'
    l: [['square', 2], ['quenchyard', 2]],                    // the middling one
    trades: ['smith', 'baker', 'baker', 'herbs'],             // ids from content.TRADES; listed twice is twice as common
    court: [['anvil', 3], ['fountain', 1]],                   // what stands in the court: a registered middle or one of
                                                              // fountain, bandstand, garden, market, games, tables
    centre: 'guildhall',                                      // what stands at the court's front: 'centre.guildhall', else the hall
    hall: [['felts', 3], ['refectory', 1]],                   // the shared hall's kind where there is no centre: refectory,
                                                              // whitewash, felts, elders (default: by band, style and seed)
    sometimes: [{ chance: 0.1, room: ['wheelroom', 'WHEEL ROOM', 'the drill board'] }],   // "one block in ten": below
    xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 6] },      // the court: half-width, depth behind, decks open
  people: { ... },                                 // how its people dress: see "People" below
  map: '#7fb3d5',                                  // its tint on the map's Round the drum (else one of eight, in order)
}],
pinned: [{ at: [0, 0, 3], region: 'forge', name: 'Hammerfold Quarter' }],      // a quarter that must be a given region
```

Any of `rooms`, `xl`, `l`, `trades`, `court`, `centre`, `hall` may be given by band instead: `{ low: [...], middle:
[...], high: [...] }`. `court`, `centre` and `hall` may each be one name, a list of names (each as likely) or a weighted
list; so may a `named` block's `middle`. In `court`, the name `'default'` is the engine's own choice for that block:
`court: [['default', 9], ['modelhollow', 1]]` keeps nine courts in ten exactly as they were and gives the tenth a model
Hollow.

**What the planner does with the numbers** (`src/city/plan.js`), so a rarity can be said honestly:

- `xl`: every block has one big special on the back side of its avenue, drawn from the weighted list; with chance
  `xlChance` it has a second at the far end of the front side, drawn again (it may be the same kind). A kind of weight
  w in a list totalling T is in a block with chance 1 - (1 - w/T)(1 - xlChance w/T): weight 1 in 10 with xlChance 0.55
  is in about 15 blocks in a hundred.
- `l`: every block has exactly one, drawn from the weighted list: weight w of T is in w/T of blocks.
- `rooms`: the list is shuffled and a block keeps the first three or four (one on the court, two or three on the
  avenue). Each of n rooms listed once is in about 3.5/n of blocks; a room listed twice may appear twice.
- `trades`: the list is shuffled and the block's ten to fourteen shops take it in turn, starting over when it runs
  out. With ten trades or fewer every trade is in every block; a trade listed k times in a list of n fills about
  12k/n shops. A list cannot make a shop rare.
- `court`, `centre`, `hall`: one per block, weight w of T in w/T of blocks.
- **`sometimes`** is for "one block in ten": `[{ chance, room | trade | xl | l | middle | centre }]`. Each entry is
  drawn for each block on its own (by the block's seed, apart from everything else): with that `chance` the block has
  exactly one of it (`room: [use, SIGN, sub]` turns one of its rooms into it; `trade: 'id'` one of its shops; `xl:` /
  `l: 'kind'` its big or middling special; `middle:` its court middle; `centre:` its centre). Otherwise the block has
  none unless the ordinary lists also give it, so leave a rare kind out of them. `chance` may be by band. Measured:
  `chance: 0.1` gave a wheel room to 12 of 153 blocks.

**Courts.** `plan.courtHalf` is half the court's width round the drum, `courtBack` its depth behind the avenue; the
depth in front is always 14 m, so a court is 2 x courtHalf by 14 + courtBack. A block holds courtHalf 12 to 40 and
courtBack 6 to 44 (asking outside is clamped to these): 24 by 20 m at the narrowest and shallowest, 80 by 58 m at
the widest. Beyond courtHalf 17 the two back-side shops stop at the court's edge; beyond 30 the big special on the
back of the avenue (and beyond 34 the middling one) moves out past the court, and with three wide rooms on the front side the
second big special may not fit (the block then has none there). `decks: [lo, hi]` is how many decks the court opens.
`cellInfo(L, i, j)` (`src/city/city.js`) carries `quarter`, `region`, `regionId`, `look`, `hour` and `hourName` for every block.
While a block is being built, the look is its region's: `LOOK.region` (`src/world/look.js`) is the region itself, for
a lot that wants to know where it stands.

A region may be kept to part of the drum: `only: { rings: [1, 2, 8, 9], decks: [16, 45] }` (either or both). Its
share counts only in quarters that touch one of those rings (a quarter is four or five blocks along: rings 1 to 3,
3 to 5, 5 to 7, 7 to 9) and overlap those decks; elsewhere the other regions divide the band between them.

Floors differ too: a look's `street` may set `floor` (the street floor's material; Chervil's is `'terrazzo'`),
`runnerMat` (the runner's; `'pattern'`), `courtFloor` (the court's; `'terrazzo'`) and `surf` (the footstep surface
of the street: `'tile'`, `'stone'`, `'wood'`, `'metal'`, `'felt'` and the others the README's Sound section lists).
Materials that make a floor: `terrazzo`, `tile`, `stone`, `slate`, `concrete`, `planks`, `deckplate`, `hex`, `block`,
`mosaic`, `carpet`, `felt`, `rush`, `weave`, `pattern`, `stripe`. The tint still comes from `field` and `runner`.
Look at a street and a court after choosing: a material that is good in a room can be loud over two hundred metres.

A region may keep lamp hours of its own: `lamps: [{ from: 8, to: 16, level: 0.3 }, { from: 16, to: 8, level: 1 }]`
(hours on the drum's clock; a span may run past midnight; level 1 is lamps fully up, 0.22 is the drum's night level).
A span may carry `days: [3]` (days of the drum's calendar, 1 for the first) to hold only on those days; a span that
runs past midnight belongs to the day it began on, so Saturday's late lamps last into Sunday's small hours.
Outside the spans the drum's own lamp hours hold. The level eases in as the player walks into the region. It dims
everything the lamps light, so day-sleepers' streets can be dark at noon and lit at 03:00.

A drum that keeps the `halls` custom but whose centre is not a long table gives `WORDS.centreSign` (the street
signposts' line for it, in capitals: the default is THE LONG TABLE) beside `WORDS.centre`. A region whose centre
is a different thing gives its own in its `names`: `names: { centreSign: 'THE LOFT', centre: 'loft' }`.

A mix's `centre` may be one kind or a weighted list (`centre: [['bench', 89], ['crewhall', 1]]`): each block takes
one by its address.

A single quarter may have a look of its own over its region's: `quarterLooks: { 'Rosemarch': { court: [...],
street: { ... }, lamps: [{ from: 20, to: 6, level: 1 }] } }` at the top of the profile, keyed by the quarter's name
(one of its region's `quarters`, or a `pinned` name). It is laid over the region's look exactly as a region's look is
laid over the drum's, and its `lamps` (if any) replace the region's lamp hours in that quarter.

**The Hours.** `hours: { count: 12, start: 0, names: ['Hare', 'Heron', ...] }` cuts the drum's circumference into
`count` equal wedges (default 12), numbered 1 to `count` spinward. Hour 1 begins `start` turns spinward of round 0,
the home meridian (a fraction of a turn: -0.125 is 45 degrees back; or give `startDeg` in degrees instead). Round i of
a layer of N blocks lies at i / N turns, whatever the layer. Sorrel's round 0 is the middle of Heron, its second
Hour of 30 degrees, so it gives `{ count: 12, startDeg: -45, names: [...] }`. Every block's `cellInfo` has `hour`
and `hourName` ('' without `names`); so does every quarter (its middle's). A drum that says nothing has twelve Hours
from round 0.

**A region's share tilted.** `weight: (q) => number` on a region is multiplied into its share for each quarter (after
`only`). `q` is `{ band, qL, qi, qj, rings: [1, 2, 3], decks: [d0, d1], hour, hourName }`: the quarter's band, its
address, the rings and decks it covers and the Hour its middle lies in. `weight: (q) => (q.hourName === 'Wolf' ? 2 : 1)`
makes a region twice as thick in Wolf; `(q) => (q.rings.includes(7) ? 1.5 : 1)` half as thick again in quarters that
touch Ring Seven. It must be cheap and depend on `q` alone (no clock, no randomness): the city is the same every
visit only if it is. Return 0 to keep the region out; a region without `weight` is unchanged.

**A look for one block.** `blockLook: (info) => look or null` at the top of the profile is given each block's
`cellInfo` (with `hour`, `region`, `quarter`, `ring` and the rest) and its result is laid over the region's and the
quarter's look for that block, the same way: it is `info.look`, the look the block's streets, court and lots are
built in. Return null for the blocks it leaves alone. Return the same object for the same look (make the twelve
Hours' looks once, not one per call): blocks given the same object share one merged look and its caches. Sorrel puts
each Hour's colour on its doors and runners: `blockLook: (info) => HOUR_LOOKS[info.hour - 1]`, each
`{ fin: [...], street: { runner: [...] } }`. It lies over the tables only: the paint (below) keeps and dyes toward the
quarter's look under it, never the block look's colours, so an Hour's colour is an accent on what the block look
names and the region still reads as itself.

A region's `names` may also carry `NOTICES` (the notice pillars in its streets and courts) and `STAIR_LINES` (what is
pinned to its residents' stair doors), in the shapes of `content`'s; `FAMILY` names its doors as well as its people.
A list a region leaves out is the drum's.

### What the shared lots take from a look

The shared lots, streets and courts (everything in `src/places.json`: the generic shops, rooms, halls, schools,
baths, inns, markets, theatres and the rest) were drawn for Chervil. In a block of a region with a look of its own:

- **The tables** they read are the look's: `fin` (house fronts, doors, curtains), `shop` (walls, dados, floors,
  frames, plinths, awnings, fascias of the plain shops and rooms; the lobby's band takes `shop[style].awning[0]`),
  `court`, `felt`, `lantern`, `cloth` (street cloth and the printed cloths on long side walls), `flags`, `street`,
  `lamp`, and these, which a look may give to replace them outright: `hallRefectory`, `hallWhitewash`, `hallFelts`,
  `hallElders` (the four hall kinds, `src/places/lots_halls_rooms.js`: objects of the same fields) and `inn` (the
  shared inn's palettes, `src/places/lots_baths_inn_parts.js`).
- **The paint** does the rest. Every other colour written into a shared builder is looked at as it is drawn
  (`src/world/look.js`, "The paint"). Greys, whites, creams, stone and the warm browns of wood, cane and leather
  stay; so does any colour of the look's own, or near a hue the look uses; metals, glass, lamps, plants and bare
  ground are never touched. Every other colour (Chervil's purple, teal, ochre, lilac, oxblood, indigo, olive and
  rust) is dyed with the look's `shop`, `fin`, `court`, `felt` and `cloth` colours, greys included: a dark frame takes
  the darkest dye near it, a pale wall a pale one, a bright awning or sign the brightest, keeping its lightness. Goods
  on shelves are dyed too where they are in Chervil's colours. Signs' palettes are dyed the same way.
- **Steering it.** `look.paint: { '#5b3a6e': '#4a5a6a' }` dyes one Chervil colour as you say; `look.paint: false`
  keeps Chervil's colours in that region. Give a `shop` and `fin` with the greys and darks of your design as well as
  its bright colours: they are what Chervil's frames and dados become.
- **Street switches.** `street.cloth: false` hangs no cloth at all, across the street or on the walls.
  `street.lanterns: true` strings lanterns down every street and round every court of the look, every day (they
  light with the lamps, so with the region's `lamps` hours); `false` never, even on a festive day; null (the
  default) on festive days only.
- **Nothing is dyed** in Chervil (Chervil's colours are at home there; a Chervil region's look may still ask for the
  paint with `paint: true` or a `paint` map), in a region with no look of its own, or in a drum's hand-built places. A drum's
  own lots and court middles (registered from its `places.json`) keep exactly the colours they draw; to have one
  dyed like the shared lots, register it with `registerLot(key, fn, { paint: true })` or
  `registerMiddle(key, fn, { paint: true })`.

The shared inn's name is one of twelve; the one that is Chervil's THREE NIGHTS is `words.inn` where a drum gives it.

One block can be given what its region would only give by chance: an entry of `PROFILE.named` may carry
`middle: '<a court middle's key>'` and `centre: '<a centre kind>'` beside its `name`, `hall`, `cook` and `dish`, and
`xl: '<a special kind>'`, which makes the block's extra-large room that kind and changes no other block (Ochre's Drab,
Spelt's Boot Room). A kind that no region's mix names then stands on that block alone.

### The room kit

`roomkit.js` builds a whole lot from a short spec and a function, and is what most drums' `lots_own*.js` are made with:

```js
import { drumLot, drumCentre, drumMiddle } from '../roomkit.js';
drumLot('room.example', { place: 'rue-example', title: 'The Example', hours: [8, 20], wall: '#e8e0d0', dado: '#334' }, async (c) => {
  c.table(c.W / 2, c.D / 2, 2, 1, { seats: 4 }); c.talk(c.W / 2, 2, c.first, 'Hello.', [['Hello', ['"Hello again."']]]);
});
```

- The kit draws the front, floor, walls, ceiling, beams, sign and glow, and handles closed hours. `c` is the room in its
  own coordinates: `u` along the front (0 to `c.W`), `y` up, `q` in from the front (0 to `c.D`), whichever way the lot faces.
- A spec value may differ by region: `{ any: ..., heat: ... }`. Always give `any`.
- `drumCentre` is a hall open to the court (`c.bays`, `c.lanes`, `c.eat`); `drumMiddle` a round court middle (`c.cu`, `c.cq`, `c.R`).
- `roomkit_props.js` adds the furniture and machines (`c.range`, `c.workbench`, `c.vat`, `c.bed`, `c.stand` ...).
- `c.act`, `c.read`, `c.does`, `c.talk` and `c.sell` are things to do; `c.mover` and `c.every` are things that move;
  `await c.tick()` between heavy parts keeps the build off the frame.

The home block and the arrival station are at `[0, 0, 3]` in every drum, which is Ring Two (a block's ring is
`floor(j / 2) + 1`, One to Nine along the drum): the Glide comes in at the same ring everywhere. Where a design
puts home or its station in another ring, the ring yields and the names stay. A landmark that the design puts in
Ring Five takes a cell with `j` 8 or 9.

### Lots, centres and court middles

A drum's place module registers what it builds, at its top level:

```js
import { registerLot } from '../../city/lots.js';
import { registerMiddle } from '../../city/court.js';
registerLot('special.foundry', async (L) => { ... });      // L: the lot kit, ARCHITECTURE.md "Lots"
registerLot('shop.smith', ...); registerLot('room.tally', ...); registerLot('centre.guildhall', ...);
registerMiddle('anvil', async (s, c) => { ... });           // c: see src/city/court.js; keep clear of the walkway rings c.R1, c.R2
export const place = { id: 'sloe-lots-forge', name: 'Sloe: forge lots', order: 2, always: true, build() {} };
```

A module in `places.json` must export a `place`. One that only registers lots gives it an empty `build`.
A kind nobody registered falls back to the generic shop, room, special or hall, in the region's colours.

The halls' kit (`local(s, lot)` in `src/places/lots_halls_kit.js`) works in the lot's own (p, q), whichever way the
plan turned or mirrored the lot. Its `box` and `block` take `faces` in the lot's own terms too: `p` / `P` are the
faces toward -p / +p, `q` / `Q` toward the front / the back, `y` / `Y` bottom and top (`x X z Z` still name the
frame's faces, as `Geo.box` does). `{ faces: 'yqQpP' }` keeps the same faces in a lot that faces any way. A kit of
your own over it (a `u` that runs either way along p) must swap `p` and `P` where its `u` runs against p.

A flat ring made with `g.lathe` (two radii at one height) needs `{ capTop: false, capBottom: false }`: the lathe
closes its ends by default, so without them the ring is drawn as a whole disc.

### Content

`content: { ... }` holds the drum's words, in the shapes of `src/content/*.js` (Chervil's):
`BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES,
BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS` for the generated city, and `CAST, PLACES, CHATTER,
DISCOVERIES, CUSTOMS, ITEMS, SIGNS, MENUS, TIPS` for people and the journal. Shared modules read them from
`src/core/content.js`, never from `src/content/` directly.

Under the drum's own `PLACES`, `DISCOVERIES`, `CUSTOMS` and `ITEMS` lies a shared base (`src/content/base.js`) worded
to be true in any drum, so the ids the generated city and the shared lots use always exist: the places `city-avenue`,
`city-street`, `city-court`, `city-hall`, `city-shop`, `city-room`, `city-lobby`, `city-special`; the finds
`low-deck-bones`, `block-court`, `flat-draw`, `blocks-leave`, `long-flute`, `bright-voices`; the customs `Guest-right`,
`Lids`, `The waste-heat loop`; the things `tomato`, `lidded-cup`, `host-sprig`. Give the same id or term to say it your
own way.

**Joins to avoid.** A block's name is a first half and a last half (`BLOCK_FIRST` + `BLOCK_LAST`), or now and then a
whole name. `avoid: [...]` in a region's `names`, or in the drum's `content`, lists what a name may not be: a RegExp
tested on the whole name (`/(.)\1\1/` for three letters alike), a string it may not contain in any case (`'Oregano'`),
or a pair `[first, last]` that may not be joined. A name that falls foul is made again from a draw of its own: other
last halves first, then other first halves. Named blocks are never changed.

**Chatter for a group.** A `CHATTER` line may be a string (one voice), a pair `[a, b]` (two people answering), or three
or four lines `[a, b, c, d]`, spoken in turn round whoever sits or stands together near the player (at a table, in a
ring of a crowd), one person a line. `group: 3` on the entry keeps it to three voices, taking the lines round again.
With fewer people there the ones there share the lines, down to a pair; nobody alone says a group's lines.

### Specials by another name

A shared special may go by the drum's own name without a new builder: `specialNames` at the top of the profile.

```js
specialNames: {
  market: { name: 'The stalls', sign: 'THE STALLS', sub: 'every stall a cousin' },     // the shared market, renamed
  stalls: { as: 'market', name: 'The stalls', sign: 'THE STALLS' },                   // a kind of the drum's own, built
                                                                                        // by the shared market
  baths: { words: { 'BATHS': 'STEAM ROOMS', 'The pool hall': 'The plunge' } },          // any words in its signs and rooms
},
```

While the lot is built its signs and its rooms' names say them: `sign` replaces the kind's default sign text where a
sign says exactly that (`SECOND MARKET`, `BATHS` ...: `SPECIAL_LABELS` in `src/city/plan.js`), `name` the same in
room names, `sub` its line, and `words` any text wherever it appears in a sign, a sub or a room name. `as` builds a
kind of your own (listed in a mix's `xl`, `l` or `sometimes`) with a shared builder. The lot also carries `name`,
`sign` and `sub` for a builder that reads them. Shared builders word their signs in different ways: look at the lot
once and add to `words` what still says the old name.

### Words and customs

`words: { ... }` (src/core/content.js `WORDS`) are the small words the engine's own sentences use. What a drum leaves
out is worked out from the profile, never Chervil's:

    drum          the drum's name (PROFILE.name)
    centre, theCentre, centres        what stands at a block court's front ('hall', 'the hall', 'halls')
    centreBoast, centreToday, centrePrompt, guest      lobby board and pass wording
    homeBlock     the home block's name (from `named` at [0, 0, 3])
    row           the drum's row (PROFILE.row)
    title, kicker the title screen's subtitle and kicker (PROFILE.title.sub, .kicker; also the journal's title)
    station, stationSub               the station ring as a cab stop names it
    anotherBlock, leaveNote, somewhere, daySpeedHint   'Another block of X', 'X will keep turning without you.' ...
    friend, playerFrom                who the card home goes to ('Pell, at Spelt'), where the player is from
    inn           the name of one shared inn in twelve (Chervil's 'THREE NIGHTS'), shown in capitals
    hallTable     what the shared hall's room says it is, under its name ('the long table'; Borage: 'tables of ten')

**`customs: [...]`** says which of an open drum's customs this drum keeps, so that the shared lots' lines that lean on
them are heard here. Chervil keeps all five; a drum that gives no `customs` keeps none, and hears plain lines instead.

    'halls'       a cooked hall to a block, one long table, a seat for any guest, the hall meal on Thursdays
    'guestRight'  three nights' guest-right, a bed in the Margin, the fourth night you stay as long as you cook
    'ledger'      the Ledger at the station ring, the Margin, a third child by the block's leave, the flat lottery
    'longFlight'  Booking night's Long Flight up the dark Spindle with hand lamps
    'lids'        lidded cups lent and brought back to any shop with a lid on its sign

A drum's day without devices is not a custom here: it is the clock's (`clock: { quiet: <day> }`, `game.clock.quiet`).

For anyone writing a shared module (the lots and streets every drum uses), `src/core/content.js` exports:
`IN_CHERVIL`; `pickLine(chervilLine, generalLine)`; `keeps(custom)`; `ifKeeps(custom, line, general)`; and
`lines(list)`, which drops items written `{ keeps: 'ledger', line }` or `{ chervil: true, line }` where they do not
apply. A drum's own modules need none of these: they simply say what is true there.

### Saves

`game.save` is this drum's (journal, where you stand, wallet, blocks visited); `game.shared` is the player's
everywhere (settings, which drums they have been to). Chervil keeps the keys it always had.

### Travel

`game.travel.open()` shows the board of sixteen drums; `game.travel.go(id)` leaves now. The list is
`src/drums/index.js`. Arriving from another drum skips the title screen and puts the player at the spawn `start`.
`game.travel.cameFrom` is the drum this visit began from (an id, or null if it began at the title screen) and
`game.travel.nameOf(id)` its name: the visits are not a chain, so a line about where the player has just been must
ask, and say nothing when there is no answer.
`game.travel.been()` is the drums visited so far (`{ id: { first } }`), `game.travel.flagsOf(id)` the story flags
set in a visit to another drum, and `game.travel.did(id, flag)` whether one is set: so a drum may remember what
the player did elsewhere (how many drums' starters went into Pell's mother; what they told Marit on the fourth
morning). Everything else in a visit (the journal, the wallet, where you stood) belongs to that drum alone.

## Testing a drum

    python tools/serve.py                      (port 5190; leave it running)
    node tools/shot.mjs --q "drum=sloe&cell=0:0:3&t=13" --shot out/me/a.png
    node tools/shot.mjs --q "drum=sloe&cell=5:40:9&lot=special.foundry" --shot out/me/b.png

`cell=L:i:j` builds a block and stands you in it; `lot=` stands you at the front of a lot of that kind, in the
nearest block that has one. Test the built page as well as the dev server: `python tools/build.py`, then
`--page dist/index.html`.

## People

How the drum's people dress and stand (`src/sim/people_rig.js`, `makeLook`). `PROFILE.people` is laid over Chervil's
palettes and shares, and a region's `people` over that, for someone who lives in a block of that region. Every field
is optional; a list replaces the list it names, a share is a chance from 0 to 1, colours are `'#rrggbb'`.

```js
people: {
  // palettes: what is picked from
  tops: [...], linings: [...], bottoms: [...], shoes: [...], aprons: [...], bags: [...], hats: [...],
  patches: [...],                       // a mend in a colour that does not match
  skins: [...], hairDark: [...], hairMid: [...], hairDyed: [...], hairGrey: [...],
  // shares: how many of the grown people (children keep Chervil's)
  apron: 0.06, hat: 0.07, kerchief: 0.13, satchel: 0.14, shawl: 0.1, shawlElder: 0.32,
  sash: 0.42, patch: 0.32,              // a sash; a shown patch
  plainBottom: 0.82,                    // trousers from `bottoms` (the rest wear a colour from `tops`)
  dyed: 0.1,                            // hair dyed a colour from `hairDyed` (of those not grey)
  height: 1.71,                         // the grown people's mean height in metres (the spread is 0.24)
  shift: 0, shiftShare: 1,              // a region's people may live by other hours: `shift` is added to the clock for what
                                        // they want (12: asleep by day, about at night; 3: up and to bed three hours early;
                                        // -2: two hours late),
                                        // for `shiftShare` of them (0.6: six in ten keep the region's hours, the rest the drum's).
                                        // They keep it in everything: what they want, the pose a seat gives
                                        // (meals at their own mealtimes), how long they stay, when they come back
                                        // from bed. The rest eat at the drum's hours: with shiftShare 0.75 a hall
                                        // still fills at 13:00 with the other quarter; raise shiftShare to empty it.
  // what is worn over the trousers, and how hair is worn: relative weights
  garment: { short: 0.34, long: 0.24, skirt: 0.22, none: 0.2 },
  hairStyles: { short: 0.24, tied: 0.15, long: 0.14, bun: 0.1, cropped: 0.15, bald: 0.06, cap: 0.06, scarf: 0.1 },   // bald only over forty
},
regions: [{ id: 'mill', ..., people: { aprons: ['#d8ccb0'], apron: 0.4, garment: { short: 3, none: 1 } } }],
```

Chervil's lists are the constants at the top of "Looks" in `src/sim/people_rig.js` (SKINS, TOPS, LININGS ...).
A named person's `look` in `CAST` (top, lining, bottom, apron, skin, hair, hairStyle, garment, accent, build, height)
always wins over the palette. `dressOf(region)` gives the merged palette; `makeLook(seed, spec, region)` dresses one
person. People filled into a generated block dress from that block's region; the station's, the Hollow's, the
named cast and crowds dress from the drum's own `people`.

### Crowds for an event, and empty hours

- **`PROFILE.magnets`**: `[{ day, from, to, place, k }]`. In those hours of that story day (`day` 0: every day) a
  share `k` (0 to 1) of everyone in a frame that holds `place` (a place id, or a zone's id) goes there. It pulls a
  whole frame, every block of a layer at once, so it is for the drum's few big days, not for one lot.
- **A lot's event**: `s.event({ zone, hours, days, want, k, tags, crowd, radius })` in the lot's builder, after its
  `zoneBox`. Between `hours` ([from, to] on the drum's clock; [20, 2] wraps) on `days` (day names or numbers,
  default every day), up to `want` people want to be at the spots in that zone (`tags`: only spots with one of
  these tags; otherwise every spot there but beds and posts, then standing places over its floor unless `crowd:
  false`). People within `radius` metres (default 120) weigh it against everything else they could do: at `k` 1
  with nobody there it pulls like the hall at lunch, and less as it fills (`want` counts everyone at those spots).
  People whose own clock says it is night (a region's `people.shift`) stay away. `s.event({ zone, hours, days,
  empty: true })` is the opposite: nobody is sent to that zone's spots in those hours (people may still cross it,
  and those already there leave when their stay ends; a clock jump empties it at once). Events go with the scope.
- **Quiet hours**: a zone's `sound` takes `babble` (0..1: the crowd's talk, the children and how much people speak)
  and `voice`, and its `at` entries may carry them too: `sound: { at: [{ hours: [21.5, 6.5], babble: 0 }] }` is a
  hall with no crowd talk and no voiced babble at night. (`game.audio.zoneSound(id, { babble: 0 })` does the same
  while the game runs.)
- **Spot tags** do the rest: a spot's tags decide what kind of thing is done there (`eat`, `read`, `board`, the
  work tags), and the court and hall pick up whoever is free.

### Spots that go round

A spot may carry an orbit: whoever takes it goes round a closed path instead of standing still. For skaters, a
promenade round a court, ringers walking a circle, runners on a track.

```js
const orbit = { cx, cz, rx: 9, rz: 6,          // an ellipse about (cx, cz), rx along x; or path: [[x, z], ...] (closed)
  speed: 3.1, dir: 1,                          // m/s (each person 0.85 to 1.15 of it); 1: the angle from +z toward +x grows
  lane: 0.55,                                  // each person keeps a lane up to this far either side
  pose: 'glide',                               // 'glide' (skates: a low crouch and a side push), 'walk' or 'run'
  hours: [[16.5, 23.5]], days: ['Friday'],     // when it goes round ([from, to] or a list); otherwise an ordinary spot
  stay: 30 };                                  // minutes on it (instead of the spot type's)
for (const a of angles) s.spot('stand', x(a), 0, z(a), a + Math.PI / 2, { tags: ['court', 'rink'], orbit });
```

Out of its hours the spot is an ordinary one, and someone who was going round glides back to it.

## The station

Every drum's Glide platform is in the same place: the frame `station` (`game.world.frame('station', 3000, 0, 625)`,
deck 1, the rim, 1 g). Chervil's Station Ring 2 is built by hand. Every other drum gets one from the station kit
(`src/places/station_kit.js`), built by `src/places/arrival.js` from `PROFILE.station`. With no `station` at all a drum
still gets a complete station: a long vaulted hall in its own look, a capsule at rest in the middle berth, the spawn
`start` just out of it facing the departures board, a guest desk and a ring counter, benches, lamps and notices, and
the cab lobby behind the back wall with the cab stop `station` (spawn `station-lobby`).

`PROFILE.station = { own: true }` builds nothing: the drum's own `station.js` (in its `places.json`) does it, and most
will call `buildStation` themselves. A hand-built drum (`handBuilt: true`) gets nothing either.

The frame: x runs spinward, z toward the back cap, y up. The berth line is z = 0. The berths lie beyond it toward
lower z, back to z = -7.4. The platform is z >= 0, and its far side is the back wall (z = `back`), through which the
lobby opens. The arrival berth is at x = 0.

### Options (`PROFILE.station`, or the second argument of `buildStation`)

Everything is optional. Colours are `'#rrggbb'`. What a station leaves out comes from `PROFILE.look` (through
`LOOK.street`: `shade`, `brass`, `border`, `K`) and then from Chervil's platform.

```js
station: {
  plan: 'nave',            // 'nave' (a tall barrel vault on ribs), 'concourse' (low, wide, rows of columns),
                           // 'gallery' (a tall well with galleries round three sides, a stair up),
                           // 'round' (a many-sided hall under a tent roof, the board hung in the middle)
  length: 96, width: 16, height: 11.5,   // the hall (plan defaults: nave 96 x 16 x 11.5, concourse 72 x 28 x 5.4,
                                         // gallery 64 x 20, round 44 across); or size: { length, width, height, decks }
  decks: 2,                // gallery: decks open to the well (2 or 3; the height follows)
  sides: 12, radius: 22,   // round
  columnPitch: 9,          // concourse
  pal: { main, dark, wall, dado, vault, brass, yellow, floor, border, edge, wood, col, gallery, sky, letters, desk,
         glowSky, glowGround },          // main is the structure colour; the rest follow it
  walls: { mat: 'panel', tint, dado: { h, mat, tint } }, floor: { mat: 'concrete', tint, edge, border },
  ceiling: { mat, tint }, mats: { col, gallery },
  lamp: { K: 2900, color: '#ffd9a0', power: 1, kind: 'globe' | 'lantern' | 'panel', tint },   // colour wins over K
  glow: 1,                 // the room's fill light
  plants: true,            // false: plain plinths; or a list of plant kinds ('broad', 'fern', 'flower', 'fine')
  sign: { text: 'Sloe Station Ring', sub: 'Glide platforms · cabs · the slow line' },   // false: no letters
  notices: ['Hold the rail on the turn', { kind: 'board', title: 'Slate rules', lines: [...] }],  // words or sign specs
  signs: [{ spec: { kind: 'poster', text: '...' }, x, y, z, face: 'z', w, h, glow, double }],   // placed as given
  board: { title: 'Glide departures', from: 'from Sloe', lines: ['Up to three lines'], palette: { ground, ink, dim,
           accent, here, frame }, prompt: 'Read the departures board', read: ['Said before the board opens'] | (game) => lines,
           x, y, w, h, radius },
  capsule: { body: '#b0502c', band: '#e8dcbf', number: 'CAR 1234', interior: true },
  berths: { n: 5, kinds: ['shut', 'loop', 'arrive', 'car', 'shut'], pitch: 14, first: 1, screen: 'rail' | 'glass',
            dest: ['TO RUE', ...] | (berth, i) => text, pal: { main, dark, brass, yellow } },
                           // kinds: 'arrive' (the capsule you came in on: the middle one by default), 'car' (a car
                           // standing), 'loop' (cars coming and going), 'shut' (a hatch)
  desk: { who: 'castId', name, sign, signSub, prompt, lines, onUse(game), x, w, body, top } | false,
  counter: { name, sign, signSub, prompt, lines, onUse(game), x, w } | false,
  lobby: { x, w: 11, depth: 11, h: 4.4, name, lines, posters, pal, place },
  clock: true, name, sub, place: 'station', ambience, reverb, env, seed,
  stop: { sub },           // the cab stop's line under its name
  dress(s, ctx) { ... },   // the drum's own additions (below), before the scope is finished
}
```

A desk with `who` puts that cast member behind it and its prompt becomes "Talk to <name>". Without `who` the desk
reads a card (`lines`).

### What buildStation returns (also `ctx` in `dress`, and `game.station`)

`{ scope, lobbyScope, frame, plan, box, clip, back, spawn, board, desk, counter, berths, lobby, free, wallSpots, pal,
lampColor, layout, ms }`

- `scope` is the hall's scope (`station-kit`); `lobbyScope` is the lobby's (`station-lobby`). Both are finished after
  `dress`, so anything added in `dress` is flushed with the rest.
- `box` and `clip` are the hall's bounds `[x0, y0, z0, x1, y1, z1]`. Give `clip` to every light you add.
- `back` is the z of the back wall. `spawn` is the `start` spawn.
- `board` is `{ x, y, z, face, w, h }`. `desk` and `counter` are `{ x, z, yaw, keeper: [x, z], front: [x, z], w }`
  or null.
- `berths` is `[{ n, cx, kind, zEdge, zBack }]`.
- `lobby` is `{ x0, x1, z0, z1, h, spawn }`.
- `pal` is the resolved palette. `layout` is the plan's own description (walkways, letters, clock, column rows).

### Free floor

`free` lists floor a drum may build on without blocking a walkway: `{ id, x0, z0, x1, z1, y, level, note }`.

- Nave: `west-end` and `east-end`, the ends of the platform past the last benches.
- Concourse: the two ends, and `middle-row`, between the two middle columns of the first row (leave a way through).
- Gallery: `gallery` (the first gallery along the back wall, y 4, level 1), `west-gallery`, and `under-west` (under
  the anti gallery at platform level).
- Round: `north-east`, `north-west` (between the standards and the facets), `front-east`, `front-west` (between the
  berths and the middle).

`wallSpots` are the places on the back wall (or the round hall's straight facets) that the notices did not use:
`{ x, y, z, face }`, about 1.75 m up, ready for `sign(s, spec, x, y, z, { face })`. Keep the walkways clear. People
walk along z of about 3 and `back - 3` in the long plans, round a ring of radius 9.4 in the round one, and up the
middle to the lobby. Add spots of your own with `s.spot(...)`. Paths you add join the kit's where their ends meet
(within 0.7 m).

### A drum's own station.js

```js
// src/drums/sloe/station.js (in src/drums/sloe/places.json), with station: { own: true } in the profile
import { buildStation, departuresBoard } from '../../places/station_kit.js';
import { sign } from '../../world/signs.js';
import { prop } from '../../world/props.js';

export const place = {
  id: 'station-sloe', name: 'The station ring', order: 2,
  async build(game) {
    buildStation(game, {
      plan: 'concourse', length: 80, pal: { main: '#3d4a3a', wall: '#d8d2c0' }, lamp: { K: 3300, power: 0.85 },
      sign: { text: 'Sloe Station Ring', sub: 'Listen' }, desk: { who: 'warden', name: 'The Slate desk' },
      board: { read: ['The board is chalked by hand. Nobody calls the cars: you watch for them.'] },
      dress(s, ctx) {
        const end = ctx.free.find((a) => a.id === 'east-end');
        // the Slate: a long chalk board across the spinward end
        sign(s, { kind: 'board', title: 'The Slate', lines: ['Write it here', 'Read it here'] },
          end.x1 - 0.2, 1.9, (end.z0 + end.z1) / 2, { face: 'x', w: 6, h: 1.6 });
        prop(s, 'bench', end.x0 + 1.5, 0, (end.z0 + end.z1) / 2, Math.PI / 2, { w: 2.2 });
      },
    });
  },
};
```

`departuresBoard(s, game, x, y, z, { face, w, h, title, from, lines, palette, prompt, read, radius, double, hangTo, stand })`
hangs the same board anywhere: against a wall by default, `double` with `hangTo` (the y it hangs from) in the
middle of a hall, or `stand: true` on two posts of its own. Its prompt opens `game.travel.open()`. Chervil's platform
has one on a stand between the lobby and the guest desk (prompt "Read the Glide board").

## Sound

Everything a drum sounds like comes from `PROFILE.sound` and from each region's `sound` (`src/audio/drumsound.js`
resolves them; `src/audio/layers.js` holds the stock of extra layers). A drum with no `sound` sounds exactly like
Chervil, and every field below defaults to Chervil's. The region is the one of the block the player stands in: each
zone of a generated block carries `cell`, `src/game/systems.js` hands it to `game.audio.ambience(id, { cell })`, and
walking into another quarter crossfades to that quarter's bed over a second and a half. Outside the generated city
(the station, the Hollow, a cab, a landmark) only the drum's own fields apply.

### What a zone asks for, and what the drum makes of it

A zone asks for a bed (`station`, `arcade`, `court`, `hall`, `feast`, `shop`, `flat`, `baths`, `school`,
`hollow-day`, `hollow-dusk`, `hollow-night`, `terrace`, `quiet`, and the transport beds `cab`, `glide`, `spindle`)
and a room (`room`, `ring`, `felt`, `hall`, `tile`, `station`, `open`). The generated city asks for: streets
`arcade` (avenues `ring`, streets `felt`), courts `court` (`hall`), shops `shop` (`room`), block rooms `shop`
(`felt`), halls `hall` (`hall`), lobbies `arcade` (`tile`), specials `shop` or `quiet` (`felt`).

Every bed is built of kinds of sound, and the drum or region scales each one (1 is Chervil, 0 is none, 2 is twice):

| kind | what it is in the beds |
|---|---|
| `talk` | the murmur of a crowd (fewer people as well as quieter below 1), laughs, cheers, applause |
| `kids` | children playing, balls in the school |
| `crockery` | cups, plates, cutlery, lids, the hall's kitchen |
| `steps` | people walking past |
| `tunes` | far music: the busker in the arcade, the band across the court, the feast's band, the choir at night in the Hollow |
| `water` | fountains, the Hollow's lake lapping, the baths |
| `air` | the drum's own room tone: ducts and distance |
| `hum` | lamps, the station's machinery, the cab and the glide |
| `events` | everything else scattered: doors, paper, clunks and chimes at the station, kites in the Hollow |

`crowd` multiplies the four made by people (`talk`, `kids`, `crockery`, `steps`) at once.

### `PROFILE.sound` and a region's `sound`

Both take the same fields; a region's are laid over the drum's (a region's number replaces the drum's, it does not
multiply it). Top-level fields apply to every bed but `none`, `cab`, `glide` and `spindle`; a `beds` entry may still
change those.

```js
sound: {
  crowd: 1,                  // people: 0 (no one) .. 1 (Chervil) .. 2 (a roar)
  talk, kids, crockery, steps, tunes, water, air, hum, events,      // each kind, as above (crowd multiplies the first four)
  bright: 0,                 // -1 dark and muffled (a lowpass) .. 0 as built .. 1 bright (a high shelf, +9 dB)
  level: 1,                  // the whole bed
  beds: {                    // by the bed a zone asks for
    court: 'quiet',                                  // build another bed instead
    hall: { as: 'hall', crowd: 0.1, add: [...] },    // or any of these fields for that bed only
  },
  add: [layer, 'name', ...], // extra layers (below) in every bed; a string names one of the drum's sound.layers
  own: false,                // true: this block's `add` replaces the layers gathered so far (a region dropping the drum's)
  layers: { name: layer },   // drum only: named layers that `add` lists may refer to
  at: [{ hours: [20, 6], days: ['Thursday'], ...any fields above }],   // laid on top while the hour (and day) match
  reverb: 'felt',            // every room becomes this; or a map by the room the zone asked for: { ring: 'felt', '*': 'room' }
  surface: 'felt',           // every footstep surface becomes this; or a map: { stone: 'felt', tile: 'wood' }
  voice: { talk: 1, pitch: 1, range: 1 },     // how people speak, below
  music: { ... },            // drum only, below
}
```

- **Hours and days.** `hours: [from, to]` is the drum's clock (`game.clock.hours`, and it wraps past midnight:
  `[20, 6]` is the night); `days` lists day names from `PROFILE.clock.days` or day numbers. Both may also be put on a
  single layer. The engine checks the clock every three seconds and crossfades when what matches changes.
- **Maps for `reverb` and `surface`.** A region's map is looked up by the id the builder wrote (the zone's own room
  or the player's floor), then `'*'`; with no entry the drum's answer stands. Use a map at drum level, since a string
  would also change the Hollow's `open` and the station's room. A string on a region is safe: it only reaches the
  zones of that region's blocks.
- **Voices.** `talk` (0..1) is how many phrases of dialogue babble are voiced at all (0.1: almost never; the rest
  are silent, as when people write on slates); `pitch` raises or lowers every voice, the crowds' murmur too; `range`
  widens (above 1) or flattens (below 1) the melody of speech.

### Music (`PROFILE.sound.music`)

The score is written in D Dorian. A drum moves all of it, every cue and every instrument, into its own key and mode.

```js
music: {
  tonic: 'G',                // a note name or pitch class (default D); the music moves the shorter way, six semitones at most
  mode: 'mixolydian',        // ionian (major), dorian, phrygian, lydian, mixolydian, aeolian (minor), locrian,
                             // harmonic, phrygian-major, pentatonic, minor-pentatonic, whole, or seven semitone steps
  tempo: 1,                  // a factor on every cue's tempo (0.8 slower), or [lo, hi]: each cue picks one when it starts
  mix: { drum: 0, bell: 1.5 },          // multiplies instruments: flute, pluck, pad, drum, bell, choir, drone
  timbre: { flute: 'reed', pad: 'saw' },  // the wave of the flute and the pad: flute, reed, soft, warm, saw, sine
  theme: [[67, 1], [69, 1], ...],      // the drum's own tune: eight bars of four beats as [midi, beats] (null: a rest),
                                        // written in the drum's own key and mode; every cue that quotes the theme quotes it
  themeChords: ['Dm', 'C', ...],       // eight chord symbols for it, written in D Dorian like the score (default Chervil's)
  wander: true,              // false: no music wandering the streets (the beds' `tunes` are silent everywhere). Layers
                             // of kind `music` that a drum or region adds still play: they were asked for.
}
```

### The stock of layers

Each layer is `{ kind, ... }` and takes `level` (1 is its designed level, about the background of a street),
`pitch` (multiplies its pitches), `rate` (multiplies how often or how fast), `lp` and `hp` (Hz), `pan` (-1..1, fixes
it in one place; otherwise it is spread round), `hours` and `days`.

| kind | fields | what it sounds like |
|---|---|---|
| `wind` | `character: 'draught'` | a low steady draught down a corridor |
| | `'breeze'` | a soft hiss of moving air rising and falling along a long hall |
| | `'gust'` | open air that comes in pushes, buffeting |
| | `'whistle'` | air across an edge or a grille: a thin wandering tone |
| | `'roar'` | a great steady rush, as under a flying hall's fans |
| `bells` | `notes` (midi, treble first), `pattern: 'changes'` | tower bells ringing changes (plain hunt), handstroke gaps, far off |
| | `'rounds'` | down the ring and again |
| | `'toll'`, `every` (s) | one bell, slowly |
| | `'random'`, `every` | a stroke now and then |
| | `'hours'` | the hour struck on the tenor, from the drum's clock |
| | `'quarters'` | a chime at each quarter and the hour |
| | `row` (s a row), `touch` (rows, 0: ring on), `rest` (s) | how fast, and how long between touches |
| `machine` | `machine: 'loom'`, `count` | a beater's clack and the shuttle, 2.6 picks a second; `count` above 1 is a shed of them |
| | `'press'` | a ram lifted and coming down, steam let off |
| | `'pump'` | a slow double stroke and the water it moves, a low hum |
| | `'wheel'` | a mill wheel: rumble, paddles, a creak each turn |
| | `'fan'` | a hum and a rush of air |
| | `'grind'` | stones or rollers turning grit, the odd clunk |
| `water` | `water: 'lap'` | small waves on stone |
| | `'weir'` | a steady fall of water |
| | `'drip'` | drops into a tank or a pool, with their small echo |
| | `'rain'` | irrigation sprays falling like rain (there is no weather) |
| | `'stream'` | a quick shallow run |
| | `'swell'` | the slow surge of a big pool, rising and falling |
| | `'fountain'` | a court fountain |
| `crowd` | `crowd: 'far'`, `n` | a crowd beyond walls or across a court, `n` people |
| | `'game'` | a game far off: a crowd that roars and claps, and the ball |
| | `'hall'` | a full hall through its doors |
| `drone` | `notes`, `wave` | a held chord on a soft wave: an organ pipe, a resonating duct, a singing pump hall |
| `calls` | `notes`, `every`, `count`, `length`, `wave` | horns or reeds sounding now and then; `count` at once (a street of forty horns: `count: 8, every: 2`) |
| `chalk` | | people writing on slates near by: runs of taps and short scrapes, a wipe, paper |
| `sfx` | `names`, `perSecond` or `every`, `near`, `far`, `gain`, `runs: [a, b]`, `gap` | any of `game.audio.lists.sfx` scattered round: shutters, a gong at the change of shift, brushes, scissors, applause |
| `steps` | `surface`, `near`, `far` | people walking past on a surface (ash planks: `wood`) |
| `music` | `cue`, `lp`, `duty` | one of the score's cues far off (`busker`, `choir`, `court-evening`, `reel`, `feast`); `duty` below 1 comes and goes |
| `talk` | `n` | a crowd's murmur of `n` people |
| `kids` | `param` (0..1) | children playing |
| `air`, `hum` | | the room tone, a lamp's hum |

Moving air is for drums whose design has it (a flying hall, a windward end, a kite lawn). There is still no weather
and there are no wild animals unless the design and the world bible give the drum some.

### One full example

A hushed drum (Sloe-like) with a loud quarter, a mill quarter and a quarter that sleeps by day:

```js
sound: {
  crowd: 0.35, bright: -0.2,
  reverb: { ring: 'felt' }, surface: { stone: 'felt' },
  voice: { talk: 0.3, range: 0.7 },
  music: { tonic: 'E', mode: 'aeolian', tempo: [0.8, 0.9], mix: { drum: 0.3, bell: 1.3 }, wander: false },
  add: [{ kind: 'machine', machine: 'fan', level: 0.5 }, { kind: 'machine', machine: 'pump', level: 0.35, lp: 500 }],
  layers: { horns: { kind: 'calls', notes: [50, 57, 62, 66], every: 2, count: 8, length: 3 } },
  beds: { 'hollow-day': { talk: 0, kids: 0.2 }, 'hollow-dusk': { talk: 0 }, court: { as: 'quiet' } },
},
regions: [
  { id: 'hushed', ..., sound: { crowd: 0.04, add: [{ kind: 'chalk' }], beds: { hall: { crowd: 0.1 } }, voice: { talk: 0.05 } } },
  { id: 'unsigned', ..., sound: { crowd: 1.5, bright: 0.2, own: true, reverb: { felt: 'ring' },
      add: [{ kind: 'music', cue: 'court-evening', level: 0.8, duty: 0.7 }, { kind: 'sfx', names: ['applause', 'laugh', 'shutter'], perSecond: 0.15, near: 6, far: 30 }],
      beds: { court: { as: 'feast' } } } },
  { id: 'mill', ..., sound: { crowd: 0.9, reverb: { ring: 'hall', felt: 'hall' },
      add: [{ kind: 'machine', machine: 'loom', count: 6 }, { kind: 'sfx', names: ['gong'], every: 5, hours: [6, 6.2] }, { kind: 'sfx', names: ['shutter', 'brush', 'scissors'], perSecond: 0.2 }],
      beds: { shop: { crowd: 1.4 } } } },
  { id: 'night', ..., sound: { reverb: 'felt',
      at: [{ hours: [8, 20], crowd: 0.1, beds: { arcade: 'quiet', court: 'flat' } }] } },
],
```

### Pitched voices: bells, peals and horns

A place can play notes of its own: a bell post struck once, a ring of twelve ringing changes from a tower, a hand-bell
team, a street of horns. These sound wherever they are played, whatever the bed. The kit's `bell` sfx is the Ledger's
one steel bell; these are pitched. Notes are midi numbers (60 is C4) or names with an octave (`'C4'`, `'Eb5'`,
`'F#3'`); a fractional number is a note between. Positions are in listener space, as for every sound, so pass
`game.toListener(frame, x, y, z)`, or for something long a function that returns it, so it stays put as the player
walks.

The simplest way is by name, through the same path as every other sound:
`game.sfxAt(name, frame, x, y, z, { note, dur, vol })` or `game.audio.play(name, { note, pos, ... })`. `note` is
midi or a name. `pitch` alone is a ratio on the sound's own note; given with a note, it multiplies that note. These are
always in tune: they do not vary at random as other sounds do.

| name | what it is (its note when none is given) |
|---|---|
| `bell-note` | a tower bell, struck once, ringing five to ten seconds; twelve a third of a second apart overlap as a ring does (72) |
| `hand-bell` | a hand bell, two or three seconds, for a naming or a hand-bell team (84) |
| `horn-note` | a horn held for `dur` seconds (0.2 to 6, default 1.5), scooping up to pitch and opening as it swells (57) |
| `reed-note` | a reed held for `dur` seconds: nasal, steady (62) |
| `slide-note` | a low brass slide held for `dur` seconds, gliding up a tone into its note (`from`, `glide` change that) (46) |

The Ledger's `bell` is unchanged. The functions below take more options:

```js
// one stroke: returns the context time it sounds
game.audio.bell(note, { pos, vol: 1, size: 'tower' | 'hand', muffled: false, pitch: 1, delay: 0, radius, send });
// one held note of a horn or a reed
game.audio.horn(note, { pos, vol: 1, length: 1.5, kind: 'horn' | 'reed' | 'slide', from, glide, pitch: 1, delay: 0, radius: 3, send });
// a ring of bells from one place: returns { stop(fade), playing(), row() }
const ringing = game.audio.peal({
  notes: [79, 77, 76, 74, 72, 71, 69, 67, 65, 64, 62, 60],   // treble first (this is the default: C major, tenor C4)
  method: 'plain-hunt',      // 'rounds' | 'plain-hunt' | 'plain-bob' | place notation (['x', '1T', ...]) | rows ('213546', ...)
  start: 2, end: 2,          // rows of rounds before and after the method
  max,                       // method rows at most (a method stops by itself when rounds come back)
  row: 3.12,                 // seconds a row takes (default 0.26 a bell); Carillon's Belfry rings twelve in 3.12
  gap: 1,                    // the handstroke gap, in strokes
  size: 'tower',             // or 'hand' for a hand-bell team
  muffled: 'half',           // false | true (felt on every stroke) | 'half' (backstrokes muffled, as for a practice night)
  pos: () => game.toListener(frame, x, y, z), vol: 1, radius: 8, send: 1, delay: 0,
  loop: false, rest: 20,     // ring again after rest seconds
  onRow: (i, row) => {},     // as each row is scheduled, about half a second ahead of it: row is the bells' order
  onEnd: () => {},
});
ringing.stop(1.5);
game.audio.warmBells(notes, { size, muffled });   // render a ring in idle moments, before its first peal
```

- **Tower bells** carry a hum an octave down, the strike note and a minor third, and ring for five to ten seconds,
  longer the deeper they are. Strokes overlap as real bells do. They have a pool of 36 notes of their own, so a peal
  of twelve (about thirty notes ringing at once) never takes the one-shots' voices; past that the oldest note fades
  out in a quarter of a second.
- **Hand bells** ring two or three seconds, with the twelfth above that tuned hand bells carry.
- **Muffled** strokes are duller, shorter and quieter.
- In a peal the tenor strikes heavier than the treble, each stroke a little early or late, and a peal starts once its
  bells are rendered (a few frames). `warmBells` at a landmark's build saves even that.
- **Horns** scoop up to pitch and open as they swell; **reeds** are nasal and steadier; a **slide** is broad low
  brass that glides into its note (Dulse's trombone). A held note may be any length from 0.2 to 6 seconds. Sloe's Din
  (forty horns) is forty `horn-note` calls with delays and positions spread round a street; for horns far off in a
  bed, use the `calls` layer instead.
- A bed's `bells` layer is distant bells as part of the background; `bell` and `peal` are the bells of one place, near.

Carillon's Thursday peal from a tower, 19:00 to 22:00, checked in the landmark's update:

```js
const h = game.clock.hours, on = h >= 19 && h < 22 && game.clock.dayName() === 'Thursday';
if (on && !tower.ringing && game.audio) {
  tower.ringing = game.audio.peal({ method: 'plain-bob', row: 3.12, pos: () => game.toListener(f, tx, ty, tz), radius: 12, loop: true, rest: 40 });
}
if (!on && tower.ringing) { tower.ringing.stop(4); tower.ringing = null; }
```

### A room's or a zone's own sound

A zone may carry a `sound`, laid over its region's and the drum's as a region's lies over the drum's. While the player
stands in the zone, its sound is the sound; walking out crossfades back.

**In a lot or a landmark**, give the room's zone a `sound` where you make it. Nothing else is needed: the engine
reads it as the player walks in. A hush hall that keeps only a little of the crowd's babble, and a reading room with no
murmur at all:

```js
s.zoneBox({ id: lot.id, box, name, ambience: 'hall', reverb: 'felt', sound: { babble: 0.15, bright: -0.4 } });
s.zoneBox({ id: lot.id + '/reading', box: box2, name: 'Reading room', ambience: 'quiet', sound: { babble: 0, duck: 0.6 } });
```

`babble: 0` silences the crowd's murmur in the bed, every `murmur` and `kids` loop sounding in or near the room, and
what the people around say. Every field:

```js
s.zoneBox({ id, box, name, ambience: 'shop', reverb: 'felt',
  sound: {
    bed: 'quiet',            // build this bed instead of the zone's ambience ('none': no bed at all, only layers)
    layers: [{ kind: 'machine', machine: 'loom', count: 6 }],   // the stock of layers above; added to the region's
    own: true,               // drop the drum's and the region's layers first
    babble: 0.3,             // people: 0 silences the crowd's talk and children in the bed, every murmur and kids loop
                             // near (s.loop('murmur') and the like), and what the people around say; 1 as it was
    duck: 0.8,               // lower what does not belong to the room: music, one-shots, pitched notes, loops (0..1);
                             // or by kind: { music, sfx, loops, voice } (voice is dialogue, untouched by a number)
    reverb: 'felt',          // or a map, as for a region; over the zone's own reverb
    surface: { stone: 'felt' }, voice: { pitch: 0.9 },
    crowd, bright, level, talk, kids, crockery, steps, tunes, water, air, hum, events, beds, at,   // as for a region
  } });
```

Change it while the game runs, for example when a lever is thrown, a bell is rung, or the player sits to listen:

```js
game.audio.zoneSound(id, { babble: 0 }, 0.3);   // laid over the zone's own sound; fades in over 0.3 s
game.audio.zoneSound(id, null, 1.5);            // back to the zone's own sound
```

- `id` is the zone's id, or the zone itself. A change made while the player is elsewhere waits for them. It stays
  until it is undone, or until the zone is built again.
- Every change fades: a different bed crossfades over the fade time, and duck and babble move smoothly with it. A talk
  house falling silent for 3.6 s: `zoneSound(id, { babble: 0 }, 0.25)`, then `zoneSound(id, null, 0.8)` after 3.6 s.
- **Letting one sound in.** A sound played with `through: true` passes a zone's duck: `play`, `sfxAt`, `bell`,
  `horn`, `peal`, `tune` and loops (`s.loop(name, x, y, z, { through: true })`). A listening room that drops to nothing
  and lets one sound in at a time: `zoneSound(id, { bed: 'none', own: true, layers: [], babble: 0, duck: 1 }, 2)`, then
  play each sound with `through: true`.
- **Loops (`s.loop`).** These are the place's own sounds and go on playing. A zone's `duck` lowers them (`loops` for
  water, fountains and air; `sfx` for the rest, which play on the effects bus) unless they are played with `through`.
  `babble` lowers `murmur` and `kids` loops, and any loop played with `people: true`.
- **Reverb.** The zone's `reverb` field still picks the room. `sound.reverb` maps it, the same as a region's does, and
  is the one to change with `zoneSound` (a listening room going dead: `{ reverb: 'felt' }`).
- `game.audio.ambience(id, o)` uses the zone the player stands in unless `o.zone` names another or is `null`. So a
  place's own helper that swaps the bed still has the zone's sound under it. `zoneSound` replaces such helpers
  (`roomBed` in Sloe's specials).
- `game.audio.debug()` shows `zone` and `zoneSound` (the bed it asks for, babble, duck, and whether it has been
  changed).

### Small work, looped

Loops for small repeated work. They are quiet and short-ranged (1.5 m unless the call gives `radius`). `param` (0..1,
default 0.5) is how busy the work is, and can be changed with the handle's `set({ param })`.

```js
s.loop('last-taps', x, 1.0, z, { vol: 1, param: 0.6 });     // or game.loopAt(name, frame, x, y, z, o)
```

| loop | what it is |
|---|---|
| `last-taps` | a cobbler's small hammer on a last: runs of taps, now and then the hammer set down |
| `stamping` | a stamp on its pad, then on paper, and the sheet slid away |
| `wheel-press` | a wheel press turned: the ratchet, the screw's creak, the press coming down |
| `chalking` | chalk on slate: runs of strokes, now and then a wipe |
| `kettle` | a kettle on the boil: param 0 simmers, 0.85 and over sings |
| `shears` | big shears through cloth, a few cuts at a time |
| `shuttle` | one loom: the beater's clack and the shuttle, about 2.6 picks a second |
| `skates` | skates rolling on a rink floor, one to four skaters coming by, now and then a stop |
| `oars` | a stroke every couple of seconds: the rowlock, the dip, the pull, drips |
| `quay` | water against a quay: lapping and hollow slaps on stone |
| `fryer` | a fryer: a fierce bubbling hiss, the basket shaken now and then |
| `pencil` | a pencil or pen across paper, a page turned now and then |
| `lathe` | a lathe: the whirr and the cut coming and going |
| `sweeping` | a broom's strokes |
| `dough` | dough slapped on a bench, low and dry, irregular |
| `sewing` | a sewing machine in bursts, with its small hum |

### A band: several voices playing a tune

```js
const band = game.audio.tune({
  bpm: 96, pos: () => game.toListener(f, x, y, z), loop: true,
  parts: [
    { voice: 'horn', notes: [[62, 1], [64, 1], [66, 2], [null, 1], ['A4', 3]] },        // [note, beats, velocity?]
    { voice: 'slide', notes: [[38, 4], [43, 4]], vol: 0.8 },
    { voice: 'choir', vowel: 'oo', notes: [[[50, 57, 62], 4], [[52, 59, 64], 4]] },    // a chord: an array of notes
    { voice: 'drum', notes: [['boom', 1], ['tek', 1], ['ka', 0.5], ['ka', 0.5], ['tek', 1]] },
  ],
  onBeat: (beat, bar, inBar) => { if (inBar === 0) lamp.flash(); },
  onNote: (part, i, note, beats) => {},
});
band.tempo(120); band.beat(); band.playing(); band.stop(2);
```

- **Voices:** `bell` and `hand-bell` (as `bell-note` and `hand-bell`), `horn`, `reed`, `slide`, and the score's own
  `flute`, `pluck`, `chime` (a small bright bell), `choir` (one sung part for each note of a chord; `vowel`: ah,
  oo or ee) and `drum` (notes are drum names: dum, tek, ka, boom, frame). Give one `voice` and `notes`, or
  `parts`.
- **Timing.** The tune keeps time on the audio clock and schedules half a second ahead, so the parts stay together
  whatever the frame rate. `tempo(bpm)` changes speed from the next beat. `onBeat` and `onNote` fire as the beat or
  note sounds (to the frame), so a set piece can light a lamp or move a hand on it.
- **Options.** `legato` (0.9) is how much of each note's length it is held. `beatsPerBar` is 4 by default. `delay`
  is in seconds. `vol` and `through` work as above. A part may have its own `pos` (a band spread round a hall),
  `transpose` and `vol`.
- Parts share the level, so a band of four is not four times as loud as one player. A peal is still `peal`; `tune` is
  for tunes.

### Seeing what it does

`tools/audio-drum.mjs chervil --pitched` renders single bells, twelve struck one by one, three peals, a horn, a reed,
forty horns and four tunes, and prints their levels and how many beats were called back. `--work` renders the work
loops at 1.4 m.

**What a zone sounds like** in the real game, at an hour:

    node tools/audio-drum.mjs --zone listening --q "drum=sloe&cell=1:9:7&lot=special.listening" --hour 14
    node tools/audio-drum.mjs --zone listening --q "..." --js "game.audio.zoneSound(game.zone.id, { babble: 0 }, 0.2)"

This loads the game headless and finds the zone: by id, place or name, a part of one, or `here` for where the player
stands. It stands the player in it and sets the hour. Then it renders offline the bed, the zone's sound and every loop
playing within 60 m, and prints level, peak and brightness, with `(silent)` when nothing sounds. `--js` runs in the
page first (throw the lever). Without a match it lists the zones nearest the player.

`game.audio.debug()` returns the bed asked for and the one built, the region, the mix, brightness, level, the layers,
the room (asked for and given), the footstep map, the voice and the music's style. `tools/audio-drum.mjs` renders a
profile's beds offline, drum-wide and in each region, and prints level and brightness, with the layers built:

    node tools/audio-drum.mjs src/drums/sloe/profile.js arcade,court,hall --hour 21 --day Thursday
    node tools/audio-drum.mjs src/drums/sloe/profile.js --music title,arrival     (prints the strongest pitch classes)
    node tools/audio-drum.mjs src/drums/sloe/profile.js shop --voice
    node tools/audio-drum.mjs chervil                                              (Chervil's, for comparison)

## The Hollow

Every drum has a Hollow: the open floor inside the drum, 9.4 km round and 3.75 km long, reached by the lift pavilions.
What is on its floor, how its sunline burns and what its air is like come from `PROFILE.hollow`. A drum with no `hollow`
gets Chervil's floor exactly (a lake with an island, the festival green, woods at the ends, orchards and lawns, gravel
walks); Chervil itself is hand-built and gives none. A field a profile leaves out takes Chervil's value, so a short
`hollow` changes only what it names. The land is one function (`src/world/land.js`); the ground, trees, water, walks,
far bank overhead and the pavilions are all drawn from it, so what you see across the Hollow is what you find there.

**Where you arrive: `PROFILE.hollow.spawn: { x, z, yaw }`** (or `{ x, z, look: [x, z] }` to face a point). Yaw 0 looks
toward the front wall (-z), pi/2 spinward (+x), pi toward the back wall. Leave it out and the Hollow picks a pavilion near
the middle of the floor with the best view. To try a Hollow without touching any drum's folder, put
`export const hollow = { ... }` in `out/hollowtest/<name>.js` and open `?drum=borage&hollowtest=<name>&at=hollow`: the
page uses that Hollow in place of Borage's (any drum that is not Chervil will do as the host).

Coordinates are the Hollow's own: `x` is metres spinward along the floor (it wraps at about ±4712), `z` is the drum's z
(0 at the front wall, 3750 at the back). The middle of the floor is about (0, 1875). Pavilions stand on a 170 m grid,
with rows at z = 50 + 170k and columns at x = 170k, unless `pavilions` says otherwise. Water stands at `LAND.WATER`
(-0.35 m).

Colours are `'#rrggbb'` or `[r, g, b]` bytes unless a field says linear (`[r, g, b]` in 0..1, as the renderer uses).

### Fields of `PROFILE.hollow`

- `seed`: a number that varies the noise (patchwork, wobbly shores, walks). `relief`: how hilly the floor is (1).
- `base`: the kind of ground everywhere nothing else is laid ('lawn').
- `kinds: { name: {...} }`: changes to the kinds of ground, or new ones. A new kind may say `like: 'heath'` to start from
  another. Fields of a kind (also listed at the top of `src/world/land_kinds.js`):
  `tex` (ground texture: grass, soil, sand, gravel, stone, bark, concrete, terrazzo, tile ...), `tint`;
  `tints` (several tints, drawn in strips or patches) with `texs` (a texture for each tint) and
  `strips: { w, along: 'x' | 'z', len, gap, gapTint }` or `strips: { patch: metres }`;
  `tree` (density 0..1, or `[base, amount]` over a slow noise), `clump: [threshold, density]`,
  `trees: [[tree, weight], ...]`, `size: [base, amount]`, `rows: true` (trees in straight rows, as in an orchard),
  `cover` (how much the canopy hides from afar, 0.8), `canopy` (linear colour of its trees from afar),
  `surf` (footsteps: grass, gravel, sand, stone, wood), `noPath: true` (the walks do not cross it),
  `steps` (metres: the ground is cut into level terraces), `glow` (0..255: night lights on it from afar).
  The kinds there already: lawn, orchard, wood, lake, beach, path, meadow, green, plaza, ground, garden (Chervil's),
  heath, field, moss, rock, sand, paved, quay, scrub, bog.
- `trees: { name: {...} }`: changes to the trees, or new ones (`like: 'apple'` to start from one). Fields:
  `shape` (apple, broad, birch, bamboo, conifer, poplar, palm, shrub, bare), `crown`, `leaf`, `bark`, `barkFar`, `far`
  (the crown of the simple far model), `fruit` (or null), `h` and `w` (height and width, 1), `fan: true` (a palm as a
  low fan), `canopy` (linear colour from afar). The trees there already: apple, park, birch, bamboo (Chervil's),
  conifer, yew, poplar, palm, fan, shrub, bare. Only the trees the used kinds grow are built.
- `ends: [{ kind, depth, wobble, at }]`: bands of ground against the end walls, nearest the wall first (`at: 'front'`
  or `'back'` for one end only). Chervil: `[{ kind: 'wood', depth: 700, wobble: 160 }]`.
- `patchwork: { scale, detail, mix, kinds: [{ kind, above }, { kind, below }] }`: a slow noise (0..1) over the floor;
  where it is above or below a value the ground is that kind. `null` for none. Chervil: orchard above 0.58, meadow
  below 0.36, scale 600.
- `areas: [...]`: shapes of one kind laid over the patchwork, in order (later ones win). Each has `kind` and one of
  `x: [x0, x1]` and/or `z: [z0, z1]` (a band or a rectangle), `disc: [x, z, r]`, `ellipse: [x, z, rx, rz]`; and may
  have `wobble` (metres of ragged edge) with `wscale`, `flatten` (0..1: levels the ground inside), `tree` (its own
  density) and `every: [dx, dz]` (repeat the shape every so many metres: crop strips, a chequer of plots).
  A repeat may be bounded: `count: n` or `[nx, nz]` (that many copies, from the shape on in +x and +z), and
  `x0, x1, z0, z1` (only copies whose middles lie between these). An area without `wobble` has a straight edge (see
  "Straight edges" below); `soft: true` gives it the old blocky edge. `at: { from, to, days }` lays it only at some
  hours (see "Ground at some hours").
- `greens: [{ x, z, rx, rz | r, shape: 'rect', kind, flatten, margin, edge, name, place }]`: open greens and squares,
  flattened. A named one is its own zone (its name shows when you walk onto it); `place` gives that zone a place id.
  `margin` (0.25) is a band of `edge` kind round it where rows of trees stop. Chervil: one green at (10, 1790).
  Greens have straight edges too (`soft: true` for the old ones), and may have `at`.
- `wall: { kind, depth }`: a band at the foot of each end wall ('plaza', 26 m). `null` for none.
- `paths`: the walks, a loose grid. `{ step: 170 (or [sx, sz]), wander: 90, wscale: 260, skip: 0.38 (the share of
  stretches left out), width: 1.6, cover, tex: 'gravel', tint, lamps: 0.3 (share of crossings with a lamp), axis: true
  (walks along the drum), round: true (walks round it), x0, z0: 50, edge: { w, tint } (a kerb of another colour),
  surf }`. `false` for no walks.
- `water: [...]`: the bodies of water, each `{ kind, name, edge, ... }`. `edge` is 'beach', 'grass' or 'bank' (no
  beach), 'quay' or 'stone' (a stone edge). The name is used on pavilion plates and in messages ("the lake").
  - `lake`, `pond`: `x, z, rx, rz` (or `r`), `wobble` (0.55, 0.3 for a pond), `fine`, `wscale`.
  - Any body but the sea may have `islands: [{ x, z, rx, rz | r, kind, shore, top, h }]` (an oval). `shore` is how it
    meets the water:
    - 'beach' (in a lake or pond, unless said otherwise): it rises gently from a beach (or the body's own edge) to `h`
      metres (1.5) above the bank; `kind` is the ground on it (a wood, a lawn).
    - 'stone' (in a pool, mirror, canal or river, unless said otherwise): a built platform, level at `top` metres
      (0.7) above the water, of `kind` ('quay'), with a crisp edge; `h` (0) lets the middle rise gently by that much.
    - 'none': as 'stone', but the ground is `kind` (the floor's own ground if left out) right to the water: a lawn or
      a wood with a crisp waterline.
  - Any body may have `causeways: [{ from: [x, z], to: [x, z], width: 10, kind: 'quay', top: 0.7 }]`: a straight
    raised way across the water, level at `top` metres above it, of its own kind of ground, with crisp sides. Run it a
    little past the shore at both ends (or into an island). A jetty is a causeway from an island or the shore out to
    where it stops.
  - `canal`, `river`: `from: [x, z], to: [x, z]` (straight), or `x` (along the drum, from `z0` to `z1`), or `z` (right
    round the drum). `width` (14 for a canal, 36 for a river); a river also `wander` (110 m) and `wscale` (700).
  - `pool`, `mirror`: `rect: [x0, z0, x1, z1]` with `corner` (radius), or `disc: [x, z, r]`. A mirror is shallow.
  - `sea`: most of the floor is water. `cover` (0.7 of the floor wet), `scale` (1100), `z0`, `z1` (the dry ends),
    `islands: [{ x, z, r, k, h, kind }]` (raise land there; `k` 0.5 is how strongly; the middle half of `r` always
    stands dry, `h` (2) metres up).
  Chervil: one lake at (760, 1850), 640 by 560, with an island. `[]` for no water.
- `waterLook: { body, shallow, deep }` (linear colours of the water) and `bedShallow`, `bedDeep` (the bed, bytes).
- `light`: the sunline and the air.
  - `power`: full strength (Chervil's is 34; with no value it is 34 times `PROFILE.clock.sun`). Its hours are the
    clock's (`PROFILE.clock.dawn`, `.dusk`). A weak sunline also turns the eye's adjustment down and greys the colours.
  - `kNoon` (5600), `kLow` (2600): its colour temperature at noon and at the ends of the day; `tint` over that.
  - `glowSky`, `glowGround` (linear): the open sky's bounce light. `bounce`, `night` (linear): the far bank's own glow
    by day and by night.
  - `haze: { color, dist, amount, lift }`: air you can see. At `dist` metres it has hidden about two thirds of all it can;
    `amount` (0.7) is the most it hides; `lift` (0.15) thins it looking up. The far bank overhead is hazed by its
    distance across the drum. Leave it out for clear air (Chervil).
  - `far: { tint, mix }`: a tint over the far bank seen overhead (the far side's own air).
  - `env`: any of the zone's picture settings (`exposure`, `autoKey`, `bloom`, `warmth`, `contrast`, `saturation`).
- `zone: { name, sub, place }`: the Hollow's zone. `name` ('The Hollow'); `sub` is the line under it (the drum's name,
  `WORDS.drum`, when left out); `place` its place id ('hollow'; Chervil's is 'lawns').
- `spawn: { x, z, yaw }` or `{ x, z, look: [x, z] }`: where you arrive (the spawn `hollow`). Left out, it is found: a
  pavilion near the middle of the floor, standing 7 m out from it, facing the best view (water, a green, the floor
  rising round the drum).
- `walls: { front: {...}, back: {...} }` (or `both: {...}`): the two end walls. See "End walls" below.
- `pavilions: { every, x0, z0, rows }`: where the lift pavilions stand. `every` is metres (170) or `[sx, sz]`; `x0`
  (0) and `z0` (50) place the grid. `rows: [z, ...]` puts them in rows across the drum at those z only, `every`
  metres apart round it (`{ rows: [400, 1875, 3350], every: 120 }`). A block of the city under the open floor between
  rows has no pavilion over it, and its last stair says so.
- `reserve: [{ x, z, r, name }]`: no pavilion stands inside these (a pavilion is also left out wherever it would
  stand in water or on the shore, and its plate says why).
- `pavilion: { tints, stone, roof, columns, lantern }`: the pavilions' colours (`tints` is a list; each pavilion
  takes one).
- `features: [{ kind, x, z, ... }]`: things built on the floor by kind (see below). An entry with `ground: 'kind'` (and
  `groundR`, or `rect: [x0, z0, x1, z1]`) also lays that ground under itself and clears trees from it.

### Arrival

Every drum gets a spawn `hollow` and a cab stop `hollow` (Chervil keeps its own: the spawns `hollow`, `lake`, `orchard`
and the cab stop `lake-pavilion`). The stop's line names the green or the water the spawn looks over. Round the spawn
the Hollow lays a modest set of places for people (scope `hollow-rest`): walkways along the nearby walks, a bench every
so often along them, two benches facing the view, a few spots to stand, chat and play. A drum's own modules can add
more with features. The zone's place id is `PROFILE.hollow.zone.place`, else 'hollow'.

### End walls

Each end wall is a disc 1500 m in radius, terraced every 50 m from the floor up to the axis, with rows of windows and a
planted lip on each terrace. A drum that says nothing gets Chervil's stone. Fields of `walls.front` and `walls.back`:

- `material`: stone, limewash, brick, concrete, slate, timber, render, tile, glass. `color` sets the stone's colour
  outright; `tint` multiplies it.
- `green` (1): vines and planted lips, 0 for a bare wall. `windows` (1): how strongly the windows show. `lit` (1): how
  many are lit at night.
- `bands: [{ from, to, color, x: [x0, x1] }]`: rings of colour from `from` to `to` metres up the wall (all the way round,
  or only above the floor from x0 to x1).
- `chart: { x, y, w, h, rows, cols, colors, gap, border, frame }` (or a list of them): a grid of swatches standing on
  the wall above floor x (0), its foot `y` metres up (30), `w` by `h` metres (1400 by 600), `rows` by `cols` cells
  filled from `colors` row by row (the list repeats if short), `gap` metres between cells (8), on a `frame` colour
  `border` metres wide (16).
- `paint(ctx, w)`: draw your own picture (below).

Paint covers the windows and the planting where it lies. From the middle of the floor, 1.9 km away, a swatch 30 m
across is the least that reads; letters want to be 100 m high or more.

Bands and charts are worked out by the shader for each pixel, not drawn into a picture: their edges stay sharp
standing right under them, and far off each pixel shows the average of what it covers, so thin bands fade evenly
into the wall instead of shimmering into rings. The same goes for the windows, the terrace lips and the planting.
A band still wants a width for its distance to be seen as a band: one pixel spans about 2 m of wall per kilometre
away (on a screen 720 pixels high; 1.4 m at 1080), so from the middle of the floor, about 2 km off, a pixel is 3 to
4 m of wall. A band narrower than that shows only as a fainter line (a 2 m band there is at about half strength);
10 m or more reads as a band of its colour from anywhere on the floor. Up to 16 bands and 4 charts in all, on the
two walls together.

What `paint` draws is a picture 1024 pixels across the whole wall, about 2.9 m a pixel, so its fine lines blur; it is
filtered too, so it never shimmers, but close to it is soft. Close to any wall (within a few hundred metres) a fine
plaster grain shows over the paint.

A landmark builder draws its own picture with a canvas: in the profile as `paint`, or from a feature or any module once
the Hollow is built, with `game.hollow.walls.paint('front' | 'back', (ctx, w) => { ... })`. `ctx` is a 2D canvas
context; `w.frame(x)` sets it so that (0, 0) is the foot of the wall above floor x, units are metres, +x is to your right
as you face the wall from the floor and up the wall is -y. What you draw then stands upright for someone at that x:

```js
game.hollow.walls.paint('back', (ctx, w) => {
  w.frame(1750);                                  // above floor x = 1750
  ctx.fillStyle = '#2a3a8a'; ctx.fillRect(-500, -700, 1000, 500);     // 1000 m wide, from 200 to 700 m up
  ctx.fillStyle = '#f2e6c8'; ctx.font = 'bold 260px serif'; ctx.textAlign = 'center';
  ctx.fillText('BORAGE', 0, -330);
});
```

`w` also has `w.band(h0, h1, color, [x0, x1])` and `w.chart({...})`, which paint into the picture (so they blur
like it: for sharp ones put them in the profile), and `w.canvas`. Each call
uploads the picture again, so paint once, not every frame. Ochre's two walls would be
`walls: { front: { material: 'render', chart: { rows: 4, cols: 8, colors: [...] } }, back: { material: 'limewash', green: 0 } }`.

### Straight edges, and what reads from afar

The ground rings round you are grids of 2 m out to about 100 m, 8 m out to about 420 m and 32 m out to 1.6 km. An area
without `wobble`, and every green, is drawn as its own layer over the ring with a straight edge at any angle; under it
the ring keeps the ground it lies on, so narrow bands of paving, sand or cloth over lawn no longer show a saw-tooth.
How narrow a band can be and still show unbroken depends on the ring: at least 2 m within 100 m of you, 8 m out to
420 m, 32 m out to 1.6 km (narrower ones break into dashes on the coarser rings). Past that you see the far bank, the
picture of the whole floor at about 9 m a pixel: a band under about 18 m wide blurs or steps there. Wobbly edges are
drawn as before.

Water is drawn the same way. The beach or stone band round a body has a straight edge on the land side, and its
other edge is the waterline. The waterline itself is straight because the ground is drawn as a plane sloping
through the water level for a few metres either side of it (3 m near you, as wide as the ring's cells further off).
Islands with a 'stone' or 'none' shore and causeways have crisp edges and crisp waterlines in the same way. Paths
and their kerbs (`paths.edge`) are drawn with straight edges too. Two limits:
- A causeway narrower than about 6 m never reaches its full `top`: its sloping sides meet in a low ridge, which is
  what you walk on (Sorrel's 4 m jetty stands about 0.4 m out of the water).
- A causeway or island narrower than the ring's cells (8 m from 100 m to 420 m away, 32 m beyond) breaks up on that
  ring, as a narrow area does.

### Ground at some hours

An area or a green with `at: { from, to, days }` is laid only from hour `from` to hour `to` on the drum's clock, and only
on the listed day numbers if `days` is given. A span may run past midnight, and then it belongs to the day it began on:
`{ from: 19.33, to: 1, days: [3] }` holds from 19:20 on day 3 until 01:00 on day 4, and not in the small hours of day 3
(region lamp spans work the same way). It is drawn as a thin layer over the ground (out to 1.6 km), with a straight
edge: the far bank, the trees and the walks do not change with the hour, and the ground under it stays what it was
(choose a spot without trees). It shows and hides within half a second of the hour.

What it costs: nothing to build, and nothing while no span holds, however many copies `every` makes. The ground rings
draw timed ground as a layer of their own that shares their vertices (so it follows the ground exactly), coloured only
by the shapes that hold: when a span begins or ends, and whenever a ring is rebuilt as you walk, that is one distance
to the edge per vertex of the rings, about 15 ms in all for Borage's sixty show squares, and no land is sampled. The
layer's memory is taken the first time a span holds. Like the rings, it reaches 1.6 km; beyond, the far bank shows the
ground without it. Where two timed shapes overlap, the one you are deeper inside is drawn.
Kittiwake's cloth: `greens: [{ x, z, rx: 60, rz: 30, shape: 'rect', kind: 'cloth', at: { from: 9, to: 15 } }]`.

### One full example

A drum of crop strips and orchards between two canals, with a square in the middle:

```js
hollow: {
  seed: 7, relief: 1.3, base: 'field',
  kinds: {
    field: { steps: 0.8, strips: { w: 16, along: 'x', len: 90, gap: 1.6, gapTint: [140, 112, 86] } },
    orchard: { tint: [200, 228, 170], trees: [['pear', 0.5], ['apple', 0.5]] },
    lawn: { tree: 0.03, clump: [0.7, 0.3], trees: [['poplar', 1]] },
    meadow: { tint: [255, 236, 170], tree: 0.01, trees: [['poplar', 1]] },
    wood: { tree: [0.5, 0.3], trees: [['park', 0.6], ['poplar', 0.4]], canopy: [0.03, 0.09, 0.025] },
  },
  trees: { pear: { like: 'apple', fruit: '#d6be3c', crown: '#c2d896' } },
  ends: [{ kind: 'wood', depth: 260, wobble: 70 }, { kind: 'orchard', depth: 480, wobble: 50 }],
  patchwork: { scale: 380, kinds: [{ kind: 'orchard', above: 0.72 }, { kind: 'meadow', below: 0.28 }] },
  areas: [
    { kind: 'orchard', z: [1580, 1700], wobble: 12 },
    { kind: 'lawn', x: [-20, 20], z: [700, 3050], tree: 0.06 },
  ],
  water: [
    { kind: 'canal', x: -510, width: 12, z0: 300, z1: 3450 },
    { kind: 'canal', x: 510, width: 12, z0: 300, z1: 3450 },
    { kind: 'canal', z: 1875, width: 18, name: 'the cross canal' },
  ],
  greens: [{ x: 0, z: 1875, rx: 46, rz: 46, shape: 'rect', kind: 'paved', name: 'the canal square', flatten: 3, margin: 0 }],
  paths: { wander: 0, skip: 0.35, tex: 'stone', tint: [214, 204, 184], width: 1.8, lamps: 0.4, edge: { w: 0.7, tint: [120, 140, 90] } },
  wall: { kind: 'paved', depth: 30 },
  features: [
    { kind: 'basin', x: 0, z: 1875, r: 7 },
    { kind: 'benches', x: 0, z: 1875, r: 13, n: 8 },
    { kind: 'lamps', x: 0, z: 1875, r: 24, n: 8 },
  ],
  light: { kNoon: 5400, kLow: 2400, haze: { color: '#d8cfb0', dist: 2400, amount: 0.35 } },
  pavilion: { tints: ['#7a5a2a', '#3f6a3a', '#8a3f2a'], stone: '#d9c9a6', roof: '#e8dcc2' },
},
```

Two more that were tried, in short. A sea with islands:
`water: [{ kind: 'sea', cover: 0.7, scale: 1300, islands: [{ x: 0, z: 1875, r: 300, k: 0.6 }] }]`, `base: 'meadow'`,
sand and scrub in the patchwork, palms. A dim heath: `base: 'heath'`, moss, rock and bog in the patchwork, bare trees
and yews, a river right round (`{ kind: 'river', z: 2350, width: 26, wander: 70 }`), a black pond, and
`light: { power: 13, kNoon: 3000, kLow: 1800, tint: '#ffc4b8', haze: { color: '#6e5a5e', dist: 1300, amount: 0.65 },
far: { tint: '#c09098', mix: 0.18 } }`.

### Features: `registerHollowFeature(key, fn)`

A drum's own module (any module its `places` list loads) registers a builder for a kind of feature at its top level;
the Hollow builds one for each entry of `PROFILE.hollow.features` with that `kind`, after the land and the arrival:

```js
import { registerHollowFeature } from '../../places/hollow_features.js';
registerHollowFeature('bandstand', (c, spec) => {
  const y = c.groundMax(spec.x, spec.z, 6);          // stand the floor on the highest ground under it
  c.scope.structure(() => { c.scope.g.mat('stone', '#c9bda6'); /* ... */ });
  c.zone({ id: 'bandstand', box: [spec.x - 8, y - 2, spec.z - 8, spec.x + 8, y + 12, spec.z + 8], name: 'The Bandstand' });
});
```

The builder gets a context `c` and the profile's entry `spec`. It may be async. Each feature has its own scope
(`hollow-feature:<i>:<kind>`), finished for it after the builder returns; if the builder throws, the scope is dropped
and the error logged. The context holds:

- `game`, `frame` (the frame `hollow`), `scope`, `spec`, `LAND`, `HOLLOW` (everything the profile said, filled out).
- `onGround(x, z)`: the ground's height. `groundMax(x, z, r)`, `groundMin(x, z, r)`: the highest and lowest within r.
- `treesNear(x, z, r)`: the land's trees there, `[{ x, z, sp, s }]` (the land draws them; this is for leaving room).
- `zone(o)`: a zone box (fields as `scope.zoneBox`) that takes the open Hollow's light and sound and follows its day.
- The queries below: `heightAt`, `landAt`, `groundAt`, `isWater`, `waterAt`, `kindAt`.

Built in: `benches` (`{ x, z, n: 6, r: 9 }`, a ring facing in, or `{ along: [[x, z], [x, z]], n }`, a row; `wood`),
`lamps` (`{ x, z, n: 8, r: 14 }` or `{ along, n }`; `K`, `power`, `tint`), `basin` (`{ x, z, r: 6, stone, water }`, a
stone basin with a rim to sit on). An entry with `ground: 'paved'` (and `groundR` or `rect`) lays that ground under it.

### Queries (`src/world/land.js`)

Any module may import these; they are cheap enough to call a few thousand times while building.

- `groundAt(x, z)`: `{ kind, biome, h, water, shore, path, tree, body }`: the kind's name, its id, the height,
  whether it is water, a beach or quay, a walk, the tree density there, and the water body (an entry of
  `HOLLOW.water` with `kind`, `name`, ...) whose water or shore it is, or null.
- `isWater(x, z)`, `waterAt(x, z)` (the body, or null), `kindAt(x, z)` (the kind's name), `heightAt(x, z)`.
- `landAt(x, z)`: the raw record `{ biome, h, shade, tree, wet, pd, vr, body }`. It is one shared object: copy what
  you need before the next call.
- `pavilionStands(x, z)` and `pavilionWhyNot(x, z)` (null, or a phrase such as "the canal" or "the end wall") for the
  crossing at (x, z); `nearestPavilion(x, z, out)`.
- `walkLines(cx, cz, half)`: the walks within `half` metres of (cx, cz), as lines of `[x, z]` points about 6 m apart.
- `wrapX(x)`, `LAND` (`R`, `C`, `L`, `WATER`, `PAVILION`, `PAV_Z0`), `LIGHT`, `HOLLOW`, `SPECIES`, `BIOME`.
- `PAV`: where pavilions may stand. `PAV.gridOf(x, z)` gives `{ ix, iz }`, the nearest place; `PAV.posOf(ix, iz)`
  gives `{ x, z }`, or null past the last row. `PAV.rows` is the list of rows, or null on a grid.
- `shapeEdge(shape, x, z)`: metres inside an area or green (+ inside, - outside), for a shape from `HOLLOW.timed`
  or one you build the way land.js does. `HOLLOW.timed` lists the shapes laid at some hours.

From `src/places/hollow_rest.js`: `findHollowSpawn()` gives `{ x, z, yaw, px, pz }` (px, pz: the pavilion).
From `src/places/hollow_timed.js`: `timedHolds(at, day, hour)`. Once built: `game.hollow.walls.paint(...)`, and
`game.hollow.timed.check()` to show or hide the timed ground now.

### Seeing it

`?drum=<id>&at=hollow` arrives at the spawn; `&hollowtest=<name>` swaps in `out/hollowtest/<name>.js` (see the top of
this section). The console logs the water built, the arrival point and how long the Hollow took (most drums now take
2.5 to 4 s on a busy machine; most of that is the floor's own noise, the same in every drum). A quick look at the whole plan in node, before opening the game:
import `setProfile` from `src/core/profile.js`, set the profile, then import `src/world/land.js` and call
`bakeLandMap(1024, 408)`: it is the picture of the floor that hangs overhead, as RGBA bytes.
