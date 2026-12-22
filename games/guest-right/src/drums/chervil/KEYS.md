# Chervil: the keys of its regions

Chervil is the finished drum: Candlewick, Station Ring 2, its Hollow, story, landmarks and lots are built by hand and
come out as they always did. What this folder adds is regions for its 65,807 generated blocks, from
`content/drums/chervil.md` (sections 1 to 5, 10 and 11). The regions and their mixes are in `regions.js`, their looks in
`looks.js`, their word lists, notices, overheard lines and the places records of the new keys in `content_regions.js`.
`profile.js` imports them; nothing else in the profile changed but `regions`, `pinned`, one trade added to `TRADES`,
the new `PLACES` records and the new `CHATTER`.

## Regions (section 3)

`cell` is the block `nearestOfRegion(id, { L: 1, i: 0, j: 3 })` returns (`?drum=chervil&cell=L:i:j`). Blocks and
quarters are counted over the whole drum from the shares.

| id | name | share low / middle / high | tags | cell | quarter there | blocks | design |
|---|---|---|---|---|---|---|---|
| `ringside` | Ringside | 20 / 6 / 0 | guests | `cell=1:0:3` (Hassock) | Aunts' Court | 7,623 | 3.1 |
| `sittings` | the Sittings | 26 / 36 / 4 | ordinary | `cell=1:6:3` | Spinball Rise | 17,984 | 3.2 |
| `lidworks` | the Lidworks | 18 / 8 / 0 | makers | `cell=4:0:3` | Glostside | 7,725 | 3.3 |
| `smalltables` | the Small Tables | 14 / 14 / 10 | kitchens | `cell=1:81:3` | Ladle Home | 7,814 | 3.4 |
| `lent` | the Lent Decks | 22 / 12 / 0 | margin | `cell=1:0:7` | Long Wait | 10,283 | 3.5 |
| `lamplough` | Lamplough | 0 / 22 / 30 | painters | `cell=19:6:3` | Sunside | 8,861 | 3.6 |
| `aprons` | the Aprons | 0 / 2 / 56 | volunteers | `cell=22:66:3` | Apron Hill | 5,517 | 3.7 |

Overheard lines for a region carry its id as their tag (`content_regions.js`, `CHATTER_REGIONS`); the tags column is
there for later builders' lines and collides with none of Chervil's own tags.

**Ringside is Chervil as it stands.** No look, no word lists, and on the Low decks a mix that is the engine's own tables
in the same order (`ROOMS0`, `XL0`, `L0` in `regions.js`, and every trade of `src/content/city.js` in its order), so
that every Low-deck Ringside block, Candlewick's neighbours among them, is drawn lot for lot as before. Its Middle-deck
quarters take the design's mix: the seat desk among the rooms, inns and schools among the big lots. Do not give
Ringside a look, a plan, a court list, word lists or a different Low-deck list: Ropewalk, Pennyfold and the rest would
change name, cook, dish or lots.

### Pinned quarters (section 3, Pinned)

| cell | region | quarter | why |
|---|---|---|---|
| `0:0:3` | ringside | Aunts' Court | Candlewick, the home block (canon names the Ring 2 hall's court Aunts' Court) |
| `0:1:3`, `0:-1:3`, `0:0:2`, `0:0:4`, `1:0:3`, `1:1:3`, `0:2:3`, `0:-2:3` | ringside | Aunts' Court | Ropewalk, Pennyfold, Lindenhall, Saffron Yard, Hassock, Copperdown, Marrowfield, Tessera: the neighbours `named` in the profile and on Candlewick's signs |

All nine fall in one quarter (layers 0 to 2, round from i = -2 to 2, rings One and Two); each is pinned so that it
stays so if quarters are ever cut differently. The first other quarters begin three blocks away: `0:3:3` is the
Sittings (Spinball Rise), `0:-3:3` the Small Tables (Ladle Home).

### Lamp hours (README, Regions)

| region | `lamps` | why |
|---|---|---|
| `lidworks` | 05:45 to 06:30 full; 18:15 to 22:15 at 0.55; 22:15 to 00:30 full | work starts at six, quiet after six, the late table at half past ten |
| `lamplough` | 04:30 to 06:30 full; 21:45 to 23:00 at 0.4 | up at half past four for the dawn, in bed by ten |

### People's hours (`people.shift`)

| region | `shift`, `shiftShare` | why |
|---|---|---|
| `lidworks` | 2, 0.7 | work at six, the floor eats at eleven; the other three in ten (carriers, hall cooks) keep the drum's hours |
| `lamplough` | 3, 0.8 | up at half past four for the dawn, in bed by ten |
| `aprons` | 1.5, 0.7 | down by cab at three to cook, supper at five, early to bed |

Ringside, the Sittings, the Small Tables and the Lent Decks keep the drum's hours.

## New lot keys (section 5)

Nobody has built these yet; each falls back to the plain lot of its kind until it is registered. Most important first
(the share of blocks is from `plan.js` over a sample of 1,746 blocks).

| key | what | where it appears | blocks | place record | design |
|---|---|---|---|---|---|
| **`centre.cookhouse`** | the Small Tables' centre in place of a hall: stoves booked by the half hour, a wash-up trough, the swap shelf of pots under felt cosies, the guest's chair rota, the Mill table at the far end | every Small Tables block (mix `centre: 'cookhouse'`), about one block in eight | 12% | `chervil-cookhouse` | 5.1 |
| **`shop.standing`** | the standing counter: a counter at 1.1 m, brass foot rail, no stools; toast 0.04, toast and vat butter 0.08, broth 0.10, the Nine free | the Lidworks and the Lent Decks, listed twice in their trades (so nearly every block there has one or two) | 27% | `chervil-standing` | 5.3 |
| `special.lidfloor` | the lid floor (XL): lathes on a plinth, burnishing benches, racks IN · DENTED and OUT · TRUE, a gauge table, the tally | the Lidworks, xl weight 0.8, about one Lidworks block in six | 16% of Lidworks | `chervil-lidfloor` | 5.2 |
| `room.seats` | the seat desk: a counter, a peg board of 400 pegs in the shape of the table (red block, green guests, white visitors), a bench for the queue, the complaint book | Ringside's Middle decks (first in its room list) | 26% of Ringside | `chervil-seats` | 5.4 |
| middle `modelhollow` | the model Hollow at one to five hundred: an open half-cylinder 6 m across and 7.5 m long on a 0.9 m plinth, a wire sunline, a desk of dimmers, the brass button | Lamplough courts, weight 3 of 7 | 41% of Lamplough | `chervil-modelhollow` | 5.5 |
| middle `settles` | four high-backed settles round a warm tiled slab over the baths' return pipe, a tea urn, the Apron board facing the Sit Down club's | the Aprons' courts, weight 4 of 7; High-deck Sittings courts, weight 0.42 (one in twenty) | 48% of Aprons | `chervil-settles` | 5.6 |

`TRADES` gains one trade, `standing` (`regions.js`, `TRADE_STANDING`: eight names from the design's list, sub "toast
0.04 · broth 0.10 · the Nine, free · no stools"), after Chervil's own. A builder of `shop.standing` registers that key.

Not done from section 5, and why:
- **The standing counter in one Sittings block in eight.** Shops take the region's trades in a shuffled cycle, so any
  trade a region lists turns up in nearly every block of it. The Sittings do without.
- **The model Hollow in one Ringside court in forty.** Ringside keeps the engine's own court choice so that Candlewick's
  neighbours keep their middles; a court list would change them.
- **Hall kinds by region** (the pass hall of the Lidworks, the Lent Decks' felt tables, Lamplough's whitewash morning hall,
  the Aprons' elders' halls). The hall's kind is chosen by `src/places/lots_halls_rooms.js` `pickKind` from the block's
  style, band and seed; no region can lean it. The High decks already give elders' halls four times in five, which suits
  the Aprons. The region's dishes and centre names say the rest ("The Pass at {block}", "The Morning Hall",
  "{block} Thursdays", "The Aunts' Hall").

Shared kinds the mixes use (all built): school, baths, playhall, market, inn, workshops, theatre, reading, garden,
dancehall, square, naming, cradle, dimwood, stillroom, studio, lamprow; trades baker, greens, larder, herbs, noodles,
tea, mender, tailor, dyer, chairs, lamps, flutes, felt, books, toys, second, sleeves, kites, crocks, laundry; rooms
clinic, choir, office, laundry, nursery, toys, worlds, letters, tea, notes.

## Words (sections 4 and 10)

- Six regions carry `names` (block, avenue and street words, centre names, six dishes, five prides): the design's,
  except Sponge (Sittings, a sea animal) for Dustpan and Kelvin (Lamplough, a real person's name) for Glimmer; and
  Toast (Lent street words) for Carton, as Chervil's own street list has Toast. `FAMILY` and `GIVEN` stay Chervil's.
- Each of the six regions posts its six notices (section 10) on its court and street pillars (`names.NOTICES`, each
  `[title, line, line...]`).
- Ringside's notices, four added dishes and five added prides (sections 4 and 10) are not in the game: in Ringside's
  lists they would change the pillars, dishes and prides of Candlewick's neighbours. The notices are kept in
  `content_regions.js` (`RINGSIDE_NOTICES`, not used) for a later way to add them to Ringside's Middle decks only.
- 85 overheard lines in 38 entries, twelve a region and thirteen for Ringside, tagged by region id and hour. They are
  added to Chervil's own, which are still heard everywhere. The overheard talk has two voices at most, so the
  design's three- and four-turn exchanges are folded into two turns.
