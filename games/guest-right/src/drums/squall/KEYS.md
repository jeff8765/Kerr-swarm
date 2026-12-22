# Squall: the ids

Written by the drum's first builder (p-squall). Every builder after uses these ids exactly. Section numbers are those of
`content/drums/squall.md`. Profile: `profile.js` (regions, mixes, station, Hollow, sound), `looks.js` (region looks),
`content_city.js` (name lists, trades, Mill table, notices, pride), `content_world.js` (places, cast, finds, customs,
items, tips), `content_chatter.js` (overheard lines).

## Where things are (engine facts that differ from the design)
- The home block **Saltings** is the engine's fixed home cell `0:0:3` (decks 16 to 21, **Ring Two**), Staithe quarter,
  the Quays, on Ballast Front and Laver Steps. The design put it at cell 0:0:9 over Station Ring Five; the engine fixes
  every drum's home at `[0, 0, 3]` and its station under Ring Two (frame `station`, z 625). So the station is called
  **Station Ring Two** everywhere (`words.station`), and the Lodge desk's Lodge is the Ring Two Lodge. The lake is in
  Ring Five (z 1,600 to 2,150), not over the station.
- Saltings is pinned in `PROFILE.named` with `middle: 'market'` and `centre: 'millroom'` (the design's home court).
- The Quays keep lamp hours of their own: `lamps: [{ from: 23, to: 6.5, level: 0.5 }]` ("never below half").
- Region floors (`look.street`): Shore terrazzo with a mosaic runner; Calms tile throughout; Walks stone (shingle)
  with a plank runner; Rows terrazzo; Quays concrete with a deckplate runner and a slate court; Plots terrazzo with a
  rush runner and a stone court (the design's gravel).
- The visits are not a chain: no line here assumes the drum the player came from. Talk of Gloaming is about other
  guests and the next car; use `game.travel.cameFrom` for anything about the player.
- Hollow coordinates are the design's: x round the floor from the home meridian (spinward +), z along the axis.

## Regions (section 3)
| id | name | a cell in it | notes |
|---|---|---|---|
| `shore` | the Shore | `43:0:7` (Wavecut), `57:-6:9` (Paddleside, pinned) | High decks under the lake; Middle decks 277 to 312 under it only (pinned). Centre `millroom` |
| `calms` | the Calms | `4:6:3` (Doldrum), `21:0:13` (Tern, pinned), `21:12:13` (Breakwater, pinned) | anywhere. Centre `longbath` |
| `walks` | the Walks | `1:6:3` (Whipping), `7:0:3` (Long Walk, pinned) | Low and Middle. Centre `millroom` |
| `rows` | the Rows | `1:81:3` (Mizzle) | everywhere; most of Squall. Centre `millroom` |
| `quays` | the Quays | `0:0:3` (Staithe, home, pinned), `1:0:3` | Low only; 60% of decks 16 to 32 and 40% of 33 to 51 are pinned Quays. Centre `millroom` |
| `plots` | the Plots | `19:6:3` (Seedtray), `50:25:9` (Lampfield, pinned) | Middle and High. Centre `millroom` |

Measured shares by band (quarters): Low quays 20, walks 37, calms 15, rows 28; Middle calms 25, rows 49, plots 16,
walks 7, shore 3; High plots 43, shore 35, calms 12, rows 10. The design's table: within a few points everywhere.

## Lot keys the mixes name (section 5; all built)
All of these are built. The ones in `lots_own_small.js` and `lots_own_large.js` use the room kit (`../roomkit.js`, `../roomkit_props.js`).
Most blocks show these, so they matter most (marked ★):
- ★ `centre.millroom`: the Mill Room (5.1). Every block in the Shore, Walks, Rows, Quays and Plots. Variants by region
  (`LOOK.region.id`): Shore rack at the door and a second sitting at 15:15; Plots seed library drawers; Quays clock with
  06:30 and 16:30. Place id `squall-millroom`.
- ★ `centre.longbath`: the Long Bath (5.1). Every Calms block; the Mill table moves into the court. Place `squall-longbath`.
- ★ `room.scoreroom`: the score room (5.5). In every region's room list. Place `squall-scoreroom`.
- ★ `special.ropewalk`: the block rope walk (5.2, XL). Walks weight 7 of 11 (about 70% of blocks with the XL slot), Rows
  0.4. Place `squall-blockwalk` (not `squall-ropewalk`, which is the Long Walk landmark).
- ★ `special.lamplot`: the lamp allotment (5.4, large). Plots L weight 5 of 7, and also in the Plots' XL list (weight 2
  of 8) so a Plots block can have two, as the design asks: **a lamplot may be asked to build in an XL footprint**
  (36 to 58 m by 32 to 36 m). Rows L 2.5, Walks L 2. Place `squall-lamplot`.
- ★ `room.dayroom`: the day room (5.5). Quays room list (about 70% of blocks), Walks. Place `squall-dayroom`.
- `special.openwater` (5.2, XL): Calms 5 of 9, Rows 1. Place `squall-openwater`.
- `special.boardworks` (5.2, XL): Shore 3 of 5. Place `squall-boardworks`.
- `special.turnroom` (5.4, large): Shore 3 of 4, Rows 3 of 7, Calms 2 of 6. Place `squall-turnroom`.
- `shop.dings` (5.6): Shore trades (twice). Place `squall-dings`.
- `shop.chandler` (5.6): Walks (twice), Shore. Place `squall-chandler`.
- `shop.cress` (5.6): Plots (twice), Rows, Calms. Place `squall-cress`.
- The Lodge is Chervil's `special.inn` in the Quays' XL list for now (the design: "Chervil's inn, renamed"; the shared
  inn still says THREE NIGHTS). A builder may register Squall's own `special.inn` or a `special.lodge` (then change
  the Quays' xl). Place `squall-lodge`.

Shared kinds the mixes also use (already built): `special.baths`, `reading`, `stillroom`, `naming`, `workshops`,
`school`, `playhall`, `market`, `square`, `dimwood`, `garden` (the Plots' "lamp garden"); rooms `clinic`, `choir`,
`office`, `laundry`, `nursery`, `toys`, `letters`, `notes`; shops by trade id (below).

Trades (`content_city.js` TRADES): `baker greens larder herbs noodles tea mender tailor chairs lamps felt books toys
second kites crocks laundry sleeves dings chandler cress`. `laundry` is "Robes and towels" and `sleeves` is "Caps and
goggles" (Chervil's kinds renamed by the design).

## Court middles (section 5)
- ★ `ripple`: the ripple tank. Shore weight 5 of 9, Rows 1.
- ★ `tallyboard`: the tally board. Walks 3 of 9, Quays 3 of 9, Rows 3 of 16.
- ★ `plunge`: the cold plunge. Calms 6 of 11.
Shared middles used: fountain, bandstand, garden, market, games, tables.

## Landmarks (section 6)
| id | what | where | region of the drum |
|---|---|---|---|
| `squall-swell` | Swell hour: the lake, the paddle works, Paddle Square, the banks, the beach | Hollow frame; lake x -1,300 to 1,300, z 1,600 to 2,150; works x -1,340 to -1,300; Paddle Square x -1,420 to -1,340 | the Hollow |
| `squall-under` | Swell Street, under the lake's back shelf | Paddleside (pinned `57:-6:9`), r 1,505.5, z 2,118, x -1,380 to -1,180 | Shore |
| `squall-march` | Tern Avenue on the day of the swell vote | deck 150 (layer 21), Tern quarter pinned at `21:0:13`, Ring Seven | Calms |
| `squall-lettuce` | The Lettuce Tanks | the Keel, decks 6 to 8, Ring Five, frame `squall-lettuce` | Quays crews |
| `squall-ropewalk` | The Long Walk | deck 60 (layer 7), Long Walk quarter pinned at `7:0:3`, Ring Two, z 420 to 820 | Walks |
| `squall-tenth` | The Tenth Pool | front end wall, rho 300, frame `squall-tenth` | the end walls |

Their PLACES records exist under the same ids; the CHATTER has the design's lines for each (tags = these ids).
The Hollow profile already draws the plain lake (a `pool` rect with a stone edge), sand and promenades on both banks,
Paddle Square and the beach as named greens, the still pools, the Glass, the Grounds, the kite field, the orchards,
the formal gardens, the Hollow Plots (10 m patches) and the two woods. The landmark builder adds the swell, the works,
the racks, huts, boathouses and lawn steps (see the report for what the Hollow options cannot do).

## Places (content_world.js PLACES)
`station`, `station-lobby`, `hollow`; `city-avenue city-street city-court city-hall city-shop city-room city-lobby
city-special`; centres `squall-millroom`, `squall-longbath`; lots `squall-blockwalk squall-openwater squall-boardworks
squall-turnroom squall-lamplot squall-scoreroom squall-dayroom squall-chandler squall-cress squall-dings squall-lodge`;
landmarks (above); Hollow grounds `squall-paddle-square squall-beach squall-still-pools squall-glass squall-grounds
squall-kite-field squall-hollow-plots squall-lee-wood` (the first five are the named greens' zones already).

## Cast (section 9; content_world.js CAST, looks from the design)
- `ilari`: Ilari Ndiaye, 52, keeper of the Lodge. Behind the station's Lodge desk (`station.desk.who`). Work `station`.
- `pilar`: Pilar Sato, 23, lake warden at Paddle Square. Work `squall-swell`.
- `haakon`: Haakon Adewale, 86, retired teacher, Breakwater; Flat Water's sixty-two marches. Work `squall-longbath`.
- `rasa`: Rasa Delmonte, 41, rope walker at the Long Walk. Work `squall-ropewalk`.
- `wenna`: Wenna Iqbal, 67, cress grower, Lampfield. Work `squall-lamplot`.
- `kofi`: Kofi Brandvold, 35, night crew at the Lettuce Tanks, Staithe. Work `squall-lettuce`.
Story flags (section 6 and 9): `squallStood`, `squallRace`, `squallWalk`, `squallCress`, `squallCount`, `squallCrate`,
`squallCalm`, `squallFloat`.

## Items (content_world.js ITEMS)
`lodge-key` (room 3.14), `towel-chit`, `turn-card`, `pilar-slate`, `banner-cord`, `cress-trays`, `crate-chit`,
`tally-card`. Base items `tomato`, `lidded-cup`, `host-sprig` remain.

## Discoveries (content_world.js DISCOVERIES)
The design's 24 (section 10), in order: `squall-wave-lid squall-two-to-three squall-school-count squall-board-41-112
squall-the-stake squall-bay-seven squall-not-yet squall-still-pools-plaque squall-the-rest squall-cups-poured
squall-quietest squall-hut-nine squall-swap-card squall-tray-ledger squall-ninety-one squall-sisters-leash
squall-light-one-back squall-brass-ring squall-race-all-time squall-marrow-board squall-noon-beans squall-wherever
squall-crank-handle squall-still-here`. More from the sums: `squall-heavy-length squall-dive-line squall-walk-axis
squall-lid-wall squall-heliox-lids squall-fifty-five squall-board-price squall-tank-ripple squall-tenth-dive
squall-swell-cost squall-crest-speed squall-tray-light squall-light-pool`. Base ids reworded for Squall: `flat-draw`
(Draw Day), `blocks-leave` (a third by naming or by the draw).

## Customs (content_world.js CUSTOMS, by term)
The design's 12: Stand up slowly · Have you been in yet? · The lid wall · Chalk it and it happened · Draw Day ·
Swapping turns · Sandwiches for both sides · The Calm Swim · Ears under · Two sittings · Lift days · The Set Call.
General, in Squall's words: Guest-right · Lids · The waste-heat loop · Drawn holdings · The Lodges · Hollow turns ·
Swell hour · The swell vote · Kays · The price of an hour · New mass · The Mill · The Nine · The Glide · A cab ·
Spinward and anti · Out and up · Decks and Rings.
`PROFILE.customs` is `['lids']` only: Squall keeps no Margin, Ledger, hall cooks or Long Flight.

## Chatter tags in use
`any`, `station`, `hollow`, `city`, region ids, region tags (`swell wet boards`, `flat baths quiet`, `rope works gong`,
`families draw school`, `night lodges crews`, `growers lamps dusk`), every place id above, landmark ids, `day1`
(Monday, placards), `day2` (Tuesday, the swell vote), `day3` (Wednesday, the Calm Swim), parts of day, `kids`, `elders`.

## The calendar
`clock.days`: Monday, Tuesday (the swell vote), Wednesday (the Calm Swim), the fourth morning. Start Day 1 09:40.
Lamps 06:30 to 23:00, the standard sunline (dawn 6 to 9, dusk 15 to 18), no festive or quiet day in the engine's
sense (the vote day's bunting belongs to Tern Avenue only).
