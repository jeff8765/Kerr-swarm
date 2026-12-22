# Borage: the keys

Every id a later builder of Borage needs, with the design section it comes from (`content/drums/borage.md`).
The profile is `profile.js`; regions and their mixes are in `regions.js`, looks and dress in `looks.js`, sound in
`sound.js`, the Hollow in `hollow.js`, word lists and notices in `content_city.js`, cast, places, discoveries, customs,
items and tips in `content_world.js`, overheard lines in `content_chatter.js`.

## Regions (section 3)

`cell` is the block `nearestOfRegion(id, { L: 1, i: 0, j: 3 })` returns (go there with `game.city.go({L, i, j})`).
Shares are the design's, low / middle / high.

| id | name | share | tags | cell | design |
|---|---|---|---|---|---|
| `weekday` | the Weekday quarters | 26 / 34 / 18 | ordinary, families | `cell=1:0:3` | 3, Weekday quarters |
| `lantern` | the Lantern quarters | 22 / 12 / 6 | fairfolk, lanterns | `cell=1:0:7` | 3, Lantern quarters |
| `gantry` | the Gantries | 20 / 12 / 0 | makers, works | `cell=4:0:3` | 3, Gantries |
| `arrivals` | Arrivals | 18 / 4 / 0 | receiving, kitchens | `cell=1:6:3` | 3, Arrivals |
| `early` | the Early quarters | 14 / 12 / 4 | firstshift, quiet | `cell=1:81:3` | 3, Early quarters |
| `evens` | the Evens | 0 / 22 / 22 | evenlight, gardeners | `cell=19:0:11` | 3, The Evens |
| `lease` | the Lease quarters | 0 / 4 / 50 | leaseholders, elders | `cell=19:11:3` | 3, Lease quarters |

Chatter for the Early quarters is tagged `firstshift` and `quiet`, never `morning` or `night` (the chatter reads those as
the hour). The fair is tagged `fairfolk`; `lanterns` is for any lantern talk.

### Pinned quarters (sections 6, 8, 9)

| cell | region | quarter | why |
|---|---|---|---|
| `0:0:3` | weekday | Glintholt | Gleamhurst, the home block (named: Cobalt Crescent, Relay True, cook Maren Jaspers, sour dumplings) |
| `0:0:5` | lantern | Lanternfold | the fair, deck 16, Ring Three: the arcade, the fair court, the swing ride |
| `0:6:3` | arrivals | Arrivals | the receiving trades round the station ring |
| `0:-6:3` | early | Grey Hour | Ottoline Barre's quarter |
| `4:0:7` | gantry | Cablegate | the Ride Shop, decks 41 to 44 (layer 4 is 40 to 45), Ring Four |
| `28:0:11` | evens | Evenholme | Evenholme Court, decks 190 to 195, Ring Six |
| `54:0:3` | lease | Fountain Crest | the High decks' leases; the Seat Stair is in the Hollow, not here |

The engine puts the home at `0:0:3`, which is decks 16 to 21 and Ring Two; the design says Gleamhurst is decks 22 to 27,
Ring Three. Block cards follow the engine, so the station is Station Ring Two. Answer Pool (Yusra), Chainmount (Augustin)
are in their regions' quarter name lists and are not pinned: pin them if the story needs fixed cells.

## Centres (section 5)

| key | what | where | design |
|---|---|---|---|
| **`centre.tasting`** | the tasting hall: rounds of ten, the hatch, the lid racks, the card rack, the light board | weekday, lantern, arrivals, lease | 5, `tasting` |
| **`centre.breakfast`** | the breakfast hall: six lidded pots on the loop, urn, benches, shift board, tray pegs | early, gantry | 5, `breakfast` |
| **`centre.brighthall`** | the bright hall: long tables with planted troughs, the Light Account, the vote slate | evens | 5, `brighthall` |

Places: `borage-tasting`, `borage-breakfast`, `borage-brighthall`; the home block's own hall is `borage-gleamhurst-hall`.

## New lot kinds (section 5)

Most important first, in bold: the kinds that are **not** about the fair, the light or the fountains, so that most blocks
of Borage read as ordinary, kept, fed blocks. The fair's kinds sit mostly in the Lantern quarters (22% of the Low decks
at most). All are built, in `lots_own_small.js` and `lots_own_large.js`, with the room kit (`../roomkit.js`, `../roomkit_props.js`).

| key | what | where it appears (weight) | design |
|---|---|---|---|
| **`room.returndesk`** | the return desk: bid boxes, clearing board, slip printer | every region | 5, `returndesk` |
| **`special.keptroom`** | the kept room: 24 plates, three listening booths (L) | weekday 4, evens 4, early 4, lease 5 | 5, `keptroom` |
| **`room.recipedesk`** | the recipe desk: OUT and IN boxes, the wall of answers | arrivals (twice); weekday as `special.recipedesk` (L, about one block in ten) | 5, `recipedesk` |
| **`special.culturehouse`** | the culture house: benches, sequencer bay, vat floor (XL) | arrivals 4, weekday 0.4 | 5, `culturehouse` |
| **`shop.phials`** | stands and engraving for a phial come home | weekday, early, lease | 5, `phials` |
| `shop.lightstall` | one received dish, eaten standing | arrivals (three times), lantern (twice), weekday | 5, `lightstall` |
| `special.lanternroom` | lanterns lent, mended, counted back (L) | lantern 6, arrivals 0.6, gantry 0.6, weekday 0.3 | 5, `lanternroom` |
| `special.fairhall` | a block's own fair; by day the play hall (XL) | lantern 5, weekday 0.8 | 5, `fairhall` |
| `special.rigshop` | the test wall, stitching tables, nozzle bench, chain rail (XL) | gantry 4, lantern 1 | 5, `rigshop` |
| `shop.shades` | lantern skins, shades and gels | lantern, gantry, lease | 5, `shades` |

Weekday's recipe desk (one block in ten in the design) is in its `l` list as `['recipedesk', 0.8]` of 8.1, so its key
there is **`special.recipedesk`**: register the same builder under both `room.recipedesk` and `special.recipedesk`.
Rooms are dealt round-robin and take no weights, which is why it is not a room there. The design's "one block in three" for shops cannot be said exactly either; trades are
dealt round-robin, so a trade listed twice comes up about twice as often.

Places: `borage-returndesk`, `borage-keptroom`, `borage-recipedesk`, `borage-culturehouse`, `borage-phials`,
`borage-lightstall`, `borage-lanternroom`, `borage-fairhall`, `borage-rigshop`, `borage-shades`. Shared kinds the mixes
also use (all built): school, baths, theatre, inn, market, workshops, reading, garden, playhall, dancehall, naming,
cradle, stillroom, studio, square, dimwood, lamprow; rooms clinic, office, nursery, laundry, choir, worlds, letters,
notes, tea; trades baker, greens, herbs, larder, laundry, noodles, tea, mender, tailor, chairs, lamps, books, toys,
second, kites, crocks, felt.

## Court middles (section 5)

| key | what | where (weight) | design |
|---|---|---|---|
| **`leanjets`** | a round basin, jets set anti of its middle, the brass plate | lantern 4, gantry 4, weekday 2, arrivals 2, lease 2 | 5, `leanjets` |
| **`brightbed`** | a raised bed at 10,000 lux round a bench | evens 5 | 5, `brightbed` |
| `swingride` | a fair court: a swing ride of Lanternfold's cut, sleeping under a cover by day | lantern 3 (one court in four there) | 5, `swingride` |

Places: `borage-leanjets`, `borage-brightbed`, `borage-swingride`. The home block is given `middle: 'leanjets'` in
`profile.named`; until `leanjets` is registered Gleamhurst's court shows the plain fallback.

## Landmarks (section 6)

| id | what | where | places | design |
|---|---|---|---|---|
| `borage-fair` | the Lightfall Arcade and the fair court, with the swing ride and the shies | Lanternfold, deck 16, Ring Three | `-arcade`, `-reading`, `-court`, `-shies`, `-wheel`, `-stair` | 6.1 |
| **`borage-names`** | the Hall of Names: the white gallery of phials, a bay a day | the Keel, deck 9, Ring Three | `-desk`, `-booths`, `-bay`, `-school` | 6.2 |
| `borage-fountains` | the fountain squares and the Great Fountain (in the Hollow, hollow.js) | every canal; the Great on canal A at z 2660 | `-great`, `-kiosk`, `-dancing`, `-quay` | 6.3 |
| `borage-rides` | the Ride Shop: five test crowns, the tuning office | Cablegate, decks 41 to 44, Ring Four | `-office`, `-chains`, `-mending`, `-bags` | 6.4 |
| **`borage-evens`** | Evenholme Court at the full light | Evenholme, decks 190 to 195, Ring Six | `-society`, `-terrace`, `-seeds` | 6.5 |
| `borage-seats` | the Seat Stair at the back wall's Third | the Hollow's back wall | `-booth`, `-rail`, `-landing`, `-kiosk` | 6.6 |

Each sub-place is `<landmark id><suffix>`, with `area` set to the landmark id so its chatter can be tagged by it.

A phial holds a pinch of somebody's salts, in the world bible's words (`docs/glossary.md`, `docs/merrow-rows.md`): "a
pinch of each one's salts in glass, with name and age". Say nothing of it that implies fire.

### The Hollow's coordinates (section 7)

Engine x runs round the floor, z along it. Canals A to F stand at x = 785, 2356, 3927, -3927, -2356, -785, 22 m wide,
z 300 to 3450, with round pools at both ends. Squares at z = 420 + 320 j (j 0 to 9); kind (j + canal) mod 3: ring,
long basin, dancing. Canal A: z 2020 is a dancing square, z 2660 the Great Fountain (basin 250 m). `hollow.js` exports
`CANALS`, `SQUARE_Z`, `GREAT`, `DANCE_A` and `squareKind(c, j)` for the fountain builder. All sixty
squares are named zones (`borage-fountains`, `-great`, `-dancing`). On Sundays (day 3) from the blue hour (19:20) to
01:00, canal A's ten squares are laid in rose paving (`showlit`, an area with `at`), the show. The end walls are in
`HOLLOW.walls`: the back wall has the Seat Stair as bands at 458 to 542 m up above canal A.

## Station (section 8)

| id | what |
|---|---|
| `station`, `station-lobby` | the glide platform and the cab berths |
| `borage-board` | the Arrivals Board, both faces (in `profile.station.notices`) |
| `borage-arrivals-desk` | the Arrivals Desk, "Arrivals · people too" |
| `borage-counter` | the Ring Counter: counter broth, the 23-year card |

## Cast (section 9)

| id | who | work place |
|---|---|---|
| `yusra` | Yusra Teague, cook at Lightfall, reader at its Reading Counter | `borage-fair-reading` |
| `dele` | Dele Abara, ride hand at Lanternfold, plays the swing ride's organ | `borage-fair-court` |
| `ottoline` | Ottoline Barre, attendant at the Hall of Names | `borage-names-desk` |
| `augustin` | Augustin Fell, ride fitter, keeper of the tuning cards | `borage-rides-office` |
| `hedy` | Hedy Oduya, slate-keeper of the Even Light Society | `borage-evens-terrace` |
| `mira`, `nell` | Dele's wife and their baby, who carries Ansel Oduya's name | |
| `maren` | Maren Jaspers, cook of the Gleamhurst tasting hall | `borage-gleamhurst-hall` |

The home flat is `borage-flat` (25-14, the court's fourth terrace).

## Discoveries, customs, items (section 10)

Discoveries (24): `borage-jets-lean`, `borage-great-jet`, `borage-dated-light`, `borage-answer-twice`,
`borage-swing-lean`, `borage-light-decks`, `borage-lids-on`, `borage-warm-tap`, `borage-the-return`,
`borage-hours-sale`, `borage-every-three`, `borage-year-day`, `borage-run-anti`, `borage-even-society`,
`borage-full-light`, `borage-nine-tenths`, `borage-yeast-week`, `borage-lent-lanterns`, `borage-trough-off`,
`borage-twentieth`, `borage-hands-width`, `borage-births-deaths`, `borage-twenty-three`, `borage-forty-grams`.
Each names the place id a builder should zone it in.

Customs (journal terms, 20): The Return, The Sale, The arrival, Lights separately, Leaving a recipe, Eleven fifty-nine,
Lent lanterns, Pale for a naming, Carried now by, Home or the loop, The guest hour, The six o'clock water, Walking anti,
Guest-right, The Margin, Received light, The Lantern Tally, The Even Light Society, Lamp-down, Selkie week.
`profile.customs` is `['guestRight']`: Borage keeps no Ledger, long table, Long Flight or lent cups.

Items (11): `borage-arrival-card`, `borage-hand-lantern`, `borage-key`, `borage-counter-card`, `borage-dish-card`,
`borage-answer`, `borage-leaves`, `borage-tuning-copy`, `borage-return-slip`, `borage-ride-ticket`,
`borage-dish-answer-card`.
