# Ochre: the keys

Every id a later builder of Ochre needs, with the design section it comes from (`content/drums/ochre.md`).
The profile is `profile.js`; regions and their mixes are in `regions.js`, looks in `looks.js`, people, the station, the
Hollow and the drum's sound in `setting.js`, word lists and dishes in `content_city.js`, boards, notices, band and stair
lines and court cards in `content_boards.js`, places, cast, discoveries, customs, items and tips in `content_world.js`,
overheard lines in `content_chatter.js`. `places.json` lists the two lot modules.

## Regions (section 3)

`cell` is the block `nearestOfRegion(id, { L: 1, i: 0, j: 3 })` returns (go there with
`game.city.go(game.city.nearestOfRegion(id, { L: 1, i: 0, j: 3 }), null)`). Shares are the design's, low / middle / high.
Every region's centre is the mill room (`centre.millroom`); its form changes by region (see Centres).

| id | name | share | tags | cell | look | design |
|---|---|---|---|---|---|---|
| `grounds` | the Grounds | 26 / 10 / 0 | works, colour | `1:0:7` | grey fins, a colour tide-line dado at shoulder height, terrazzo, 4000 K | 3.1 |
| `heat` | the Heat Yards | 12 / 6 / 4 | crews, pumps | `4:73:3` | slate and panel black, copper trim, deckplate, bruise lanterns | 3.2 |
| `undercoat` | the Undercoat | 32 / 30 / 30 | glide, ordinary | `1:6:3` | bone plaster, ultramarine doors and rails, cobalt awnings | 3.3 |
| `foster` | the Fosterage | 16 / 14 / 0 | aunts, children | `1:0:3` | bone, green earth doors, vermilion and straw, planks, bunting | 3.4 |
| `painted` | the Painted Courts | 8 / 24 / 26 | murals, evenings | `1:23:7` | every flat front a chart hue, strip by strip; mosaic floors; ultramarine sign grounds | 3.5 |
| `limewash` | the Limewash | 6 / 16 / 40 | white, petition | `1:12:3` | lime white everywhere, bare wood or white doors, slate dados, cut letters, 10 lamp power | 3.6 |

Region lamp hours: the Heat Yards keep a 0.4 night level from 22:15 to 05:30 (somebody is always on shift); the
Fosterage dims to 0.67 from 19:30 to 22:00 (bedtime). The others follow the drum (05:30 to 22:00).
Their people agree: the Heat Yards have `people.shift: -8.5` for four in ten (night hands asleep 07:00 to 14:00), the
Fosterage `shift: 1` (an hour earlier) for seven in ten (in by ten).

### Pinned quarters (sections 6, 8, 9)

| cell | region | quarter | why |
|---|---|---|---|
| `0:0:3` | foster | Second Kitchen | Settleford, the home block (named: Cone Brae, Sieve Level, leaving board middle, keeper Dilys Okonjo, red-roast mycelium) |
| `0:0:8` | grounds | Grindstone | over the Wet Floors, Ring Five (6.1) |
| `1:0:16` | heat | Panel Yard | near the back end's lift cores; the block Back Shift has a crew hall (3.2) |
| `35:0:6` | painted | Brushfall | deck 236, Ring Four: the league hall (6.4) |
| `56:0:16` | heat | Backhithe | deck 366, Ring Nine: the block Night Seat on Crew Street, a crew hall, the crews' baths (6.6) |
| `17:0:3` | limewash | Serif Row | decks 121 to 126: Plumbsett (namestones middle), Ama's home (9) |
| `17:6:3` | undercoat | Madderside | walked through on the way to Serif Row (9) |

The engine puts home at `0:0:3` (decks 16 to 21, Ring Two) and the station is Station Ring Two; the design's Ring Three
for Settleford is not kept. Crew halls are one block in ninety in the design; the engine takes one centre per region, so
crew halls stand only on the two pinned named blocks (`1:0:16` Back Shift, `56:0:16` Night Seat). A builder who wants more
can add named blocks with `centre: 'crewhall'`.

## Centres (section 5)

| key | what | where | design |
|---|---|---|---|
| **`centre.millroom`** | the mill room: bays of two tables of twelve, the hatch with lid racks, the block board, the block's book on a chain by the door. Five forms by region: **works** (grounds: a wash bay by the door, enamel tables), **crew** (heat: shift boards, one GUEST hook), **family** (undercoat: the glide clock, a pram bay), **foster** (foster: low tables, pegs, "Not at the table" over the hatch), **mural** (painted: one painted wall), **plain** (limewash: slate tables, white walls, cut letters) | every block | 5, `millroom` |
| `centre.crewhall` | the crew hall: long bench under the dose board, the crew's page of the Book, the urn, the GUEST cup | the two pinned named blocks | 5, `crewhall` |

The dish tables for each form are in `content_city.js`: `WORKS_TABLE`, `CREW_TABLE`, `FOSTER_TABLE`, `MURAL_TABLE`,
`PLAIN_TABLE` (ten each, `[name, line]`), set on each region as `names.HALL_DISHES`. Places: `ochre-millroom`,
`ochre-crewhall`; the home block's own is `ochre-settleford`.

## New lot kinds (section 5)

Most important first, in bold. These are what makes a block read as Ochre's: the colour trades, the heat trades and the
foster houses. All are built, in `lots_own_small.js` and `lots_own_large.js`, with the room kit
(`../roomkit.js`, `../roomkit_props.js`). `special.drab` stands on one block only, `4:12:6` (Low Yellow, in the pinned quarter
Undertone; place `ochre-drab`; docs/merrow-rows.md).

| key | what | where (weight) | place | design |
|---|---|---|---|---|
| **`special.wetshop`** | twelve settling tanks in two tiers, troughs, sieve racks, muller benches, the pour clock, a half door | grounds xl 8, heat xl 1 | `ochre-wetshop` | 5 |
| **`special.pumpshop`** | four benches of open pumps, the parts wall, a 6 m test column, the returned shelf with notes, the Floor Club slate | heat xl 8 | `ochre-pumpshop` | 5 |
| **`special.kitchenschool`** | eight stations on the loop, the pass, the lid wall, trolleys, the book of second kitchens | foster xl 6, undercoat xl 1 | `ochre-kitchenschool` | 5 |
| **`special.dryingloft`** | 400 trays over the 65 °C loop, a dim lamp, high louvres, one sprung door | grounds l 7, foster l 2 | `ochre-dryingloft` | 5 |
| `special.betroom` | the River in chalk from memory, the slate of occultations with odds, benches, an urn | heat l 6, painted l 2, undercoat l 1 | `ochre-betroom` | 5 |
| `room.fosterroom` | tables, a reading corner, the letter box (08:00, 16:00), the pegboard | foster (3 of 10 rooms), undercoat (1 of 9) | `ochre-fosterroom` | 5 |
| `room.limeroom` | three dated lidded pits, wide brushes, buckets, the sign-up slate | limewash (2 of 6) | `ochre-limeroom` | 5 |
| `room.satchelroom` | satchel lockers, the glide board, the swap board for Hollow turns, the urn lit at 05:40 | undercoat (2 of 9) | `ochre-satchelroom` | 5 |
| `shop.matcher` | the diffuser, slab and muller, the twelve chart pigments, the chip book, the chair that faces away | painted 2 of 14, grounds, undercoat | `ochre-matcher` | 5 |
| `shop.jars` | jars in chart order round three walls, a scale, the deposit slate | painted 2 of 14, every region but limewash | `ochre-jars` | 5 |
| `shop.cutter` | a bench by the window, slates on edge, chisels, a tray of offcuts | limewash 2 of 10, painted | `ochre-cutter` | 5 |

The other new trades are ordinary shops with Ochre names (`TRADES` in `content_city.js`): `shop.mender`, `shop.second`,
`shop.tailor`, `shop.toys`, `shop.books`, `shop.dyer`, `shop.lamps`, `shop.crocks`, `shop.chairs`, `shop.felt`. The
existing kinds Ochre uses: shops `baker`, `greens`, `herbs`, `larder`, `laundry`, `noodles`, `tea`; specials `baths`,
`school`, `workshops`, `playhall`, `theatre`, `market`, `dancehall`, `reading`, `stillroom`, `naming`, `cradle`, `studio`,
`lamprow`, `garden`; rooms `clinic`, `office`, `laundry`, `nursery`, `choir`, `letters`, `notes`, `toys`, `tea`.

### Court middles

| key | what | where (weight) | place |
|---|---|---|---|
| **`court.settlingpan`** | a 6 m round pan under a glass lid, the week's colour settling, a clock on a post | grounds 4, heat 1 | `ochre-settlingpan` |
| `court.leavingboard` | the long board of painted chips under its own lamp, one per fosterling gone home | foster 3; the home block | `ochre-leavingboard` |
| `court.namestones` | a low garden of white stones cut with every child's name, a bench | limewash 4; Plumbsett | `ochre-namestones` |

Built-in middles also used: `market`, `games`, `tables`, `garden`, `fountain`, `bandstand`.

## Landmarks (section 6)

None is built. Each has a PLACES record a builder can use as the zone's place (add more with the same prefix).

| place | what | where | region | design |
|---|---|---|---|---|
| `ochre-wetfloors` | the Wet Floors: 96 edge-runners, wash channels, the Levels, Roasting Row, a guest bench | the Keel under Grindstone, Ring Five | grounds (`0:0:8`) | 6.1 |
| `ochre-pans` | the Pans at Settle Water: 240 pans, drying floors, four grinding pavilions, the keepers' hut | the Hollow, x -952 to -552, z 1350 to 1600 (a `pans` ground kind is laid there, no pavilion stands inside 210 m of (-752, 1475)) | hollow | 6.2 |
| `ochre-chart` | the chart wall: thirty terraces, each house a swatch | the Hollow's front end wall | hollow | 6.3 |
| `ochre-tenminutes` | Anand's yard, Ten Minutes | the chart wall's foot, the vermilion spoke | hollow | 6.3, 9 |
| `ochre-derby` | the league hall, Pigment Row's spinball | Brushfall, deck 236 (`35:0:6`) | painted | 6.4 |
| `ochre-signing` | the Signing Room, the dose clinic | the foot of the back wall | hollow | 6.5 |
| `ochre-backcrew` | the dock, the Windows, Sled 31 behind the radiators | the back axle, outside | outside | 6.5 |
| `ochre-baths` | the crews' baths, the River in tile | Crew Street, deck 366 (`56:0:16`) | heat | 6.6 |

Station places: `station` (Station Ring Two), `station-lobby`, `ochre-guestdesk`, `ochre-ringcounter`, `ochre-back`.
Story rooms: `ochre-settleford` (the home block's mill room), `ochre-hesterroom` (flat 3-07), `ochre-plumbsett` (Ilka's).

## Cast (section 9)

All `offstage: true`, `home` and `work` null until a story builder places them; `from` says where each lives.
`hester` (Hester Oyelaran, foster aunt), `ama` (Ama Restrepo, 13, going home Thursday), `tilde` (back-crew hand, Sled 31),
`anand` (Anand Kovach, matcher, Ten Minutes), `wim` (Wim Saarinen, 97, the setter at the baths), `ilka` (Ilka Restrepo,
letter-cutter, Ama's mother).

## Discoveries, customs, items (section 10)

Discoveries: `sign-for-the-dose`, `four-hundred-gw`, `eight-visits`, `forty-two-years`, `up-at-seventy`, `weight-grinds`,
`made-earth`, `every-grain-falls`, `twice-as-forgiving`, `true-colour`, `thirty-terraces`, `down-sideways`,
`back-to-the-counter`, `anti-floats`, `thirteen-seconds`, `tile-a-shift`, `white-wall`, `two-thirds-light`,
`short-fosterling`, `seven-to-fourteen`, `the-book`, `starch-barley`, `lids-at-the-glide`, `inside-is-your-own`. Each
names a place id where it belongs; nothing awards them yet.

Customs (glossary terms): Guest-right, Lids, Sign for it, The night seat, No sky talk till the soup's done, The leaving
jar, Short fosterling, Not at the table, Limewash day, Paint what you have seen, Back to the counter, Birthday lamps-up,
A tile a shift, Out of the book, Colour is stock, The Floor Club, Holdings, The Back, The price of an hour. The shared
base adds The waste-heat loop. `PROFILE.customs` is `['lids']` only: no halls, no Margin, no Ledger, no Long Flight.

Items: `host-card`, `hollow-token`, `clinic-slip`, `ochre-map`, `pencil` (the guest desk); `chip-of-the-day` (the ring
counter); `dose-card`, `guest-badge` (the Signing Room); `guest-can`, `paste-tray`, `leaving-jar` (the jar the player
grinds over the three nights). Nothing gives them yet.

## Chatter place tags

Region lines carry the region id (`grounds`, `heat`, `undercoat`, `foster`, `painted`, `limewash`). Lines for a single
kind of place carry only these ids, so they are heard once a builder's zone carries the place: `ochre-wetshop`,
`ochre-dryingloft`, `ochre-settlingpan`, `ochre-crewhall`, `ochre-pumpshop`, `ochre-betroom`, `ochre-satchelroom`,
`ochre-fosterroom`, `ochre-kitchenschool`, `ochre-leavingboard`, `ochre-matcher`, `ochre-jars`, `ochre-limeroom`,
`ochre-cutter`, `ochre-namestones`, `ochre-millroom` (also `city-hall`, so mill-room lines are heard in every centre now),
`ochre-ringcounter`, `ochre-guestdesk`, and the landmarks `ochre-wetfloors`, `ochre-pans`, `ochre-chart`,
`ochre-tenminutes`, `ochre-derby`, `ochre-signing`, `ochre-backcrew`, `ochre-baths`. Area lines: `city`, `station`,
`hollow`. No line says the player came from Madder; one exchange names Hester ("Who signed for you?" "Hester.").

## Chapters

`arrival` (start, Tuesday 10:40), `home` (Settleford, 12:30), `hollow` (the Hollow by the Pans, 11:30). The story's
chapters (the Pans, the night seat, the derby, Serif Row on Thursday) are for the story builder to add.
