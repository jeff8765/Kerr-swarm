# Tansy: the ids

Written by the drum's first builder (p-tansy). Everyone after uses these ids exactly. Section numbers are those of the
design, `content/drums/tansy.md`. Files: `profile.js` (drum-wide fields, pins, the home block), `looks.js` (colours),
`regions.js` (the seven regions: mixes, people, sound), `setting.js` (people palette, station, Hollow, drum sound),
`content_city.js` (names, dishes, notices, boards), `content_world.js` (PLACES, CAST, DISCOVERIES, CUSTOMS, ITEMS,
TIPS), `content_chatter.js`.

A lot module reads where it stands from `LOOK.region` (`src/world/look.js`): `LOOK.region.id` is one of the region ids
below. Use it to vary one kind by region.

Tansy is the one drum on Herb Row with animals: forty hens in the Henhouse on deck 16 (`tansy-hens`). No other lot,
landmark, court or Hollow may show an animal.

## Regions (section 3)

| id | name | a block in it (`cell=L:i:j`) | shares low / middle / high | centre | court middles |
|---|---|---|---|---|---|
| `lines` | the Line Quarters | `1:12:3`; Coopside is pinned at `0:12:3`, Runnerfield at `0:18:3` | 24 / 8 / 0 | `centre.boardhall` | games 3, runnerbed 3, bandstand 2 |
| `holdings` | the Holdings | `1:6:3`, `7:0:3`; Copythorpe (Hartsease) pinned at `6:0:8` | 38 / 36 / 0 | `centre.registerhall` | garden 3, runnerbed 3, games 2, turndial 2 |
| `stacks` | the Stacks | `10:0:3`; Strainhouse pinned at `2:0:6` | 10 / 12 / 6 | `centre.registerhall` | garden 3, readingsteps 3, tables 2 |
| `houses` | the Houses | `1:0:3`; the home block `0:0:3` (Clock Nook) is in it | 12 / 12 / 10 | `centre.househall` | tables 3, readingsteps 3, bandstand 2 |
| `stayers` | the Stayers | `19:6:3` | 0 / 30 / 14 | `centre.registerhall` | garden 3, tables 3, fountain 2, turndial 1 |
| `faircopy` | the Fair Copy | `52:0:3`, `49:0:3`; Cuffmark pinned at `52:0:8` | 0 / 0 / 70 | `centre.fairhall` | garden 3, readingsteps 3, fountain 2 |
| `packing` | the Packing Rows | `1:29:3` | 16 / 2 / 0 | `centre.boardhall` | market 3, games 2, tables 2, runnerbed 1 |

Region `tags` (heard by chatter as well as the id): lines `line shift`; holdings `holding heirs`; stacks `keeper quiet`;
houses `house guests`; stayers `dryhands petition`; faircopy `caller old`; packing `packer gate`.

Floors (`street.floor / runnerMat / courtFloor / surf`, from the design's §2 materials): lines deckplate / concrete /
concrete / metal; holdings terrazzo / pattern / terrazzo / tile; stacks concrete (the design's speckle) / tile / slate /
stone; houses planks / felt / block / wood; stayers tile / carpet / stone / carpet; faircopy stone / carpet / mosaic /
carpet; packing deckplate / block / block / metal. Lamp hours: the Stayers dim at 21:30 (`lamps`), everyone else keeps
the drum's 06:30 to 23:00. Nothing in any line assumes which drum the player came from: use `game.travel.cameFrom`.

Pinned quarters and the named blocks: `0:0:3` Quiremore (Clock Nook, houses; Ribbon Climb, Stencil Spine; hall Clock
House; cook Pilar Hovland, braised mycelium, greens and a crumble; middle `readingsteps`, centre `househall`). Home and
the arrival station are Ring Two in every drum (the brief's "Rings"): the design's "Ring Three, decks 40 to 45" yields
to decks 16 to 21, Ring Two, and the station is **Station Ring Two**. Landmarks keep their design's rings. `6:0:8`
Hartsease (Copythorpe, holdings, decks 52 to 57, Ring Five; middle `runnerbed`, centre `registerhall`; the playhouse
`tansy-rain` is beside it). `2:0:6` Strainhouse (stacks: Library Walk and `tansy-house`). `0:12:3` Coopside and
`0:18:3` Runnerfield (lines: the Henhouse, `tansy-hens`). `52:0:8` Cuffmark (faircopy: `tansy-cuffmark`).

## Lot keys the mixes name (all built)

They matter most in this order: **`centre.househall`** (every Houses block, and the home block), **`centre.registerhall`**
(Holdings, Stacks, Stayers: nearly four fifths of the Middle decks, half the Low), **`centre.boardhall`** (Lines and Packing: two fifths of the Low
decks), **`centre.fairhall`** (seven in ten of the High decks), **`special.house`** (ten in a Houses block; the guest rooms
the player sleeps in), **`special.copyroom`**, **`special.company`**, **`special.packhall`**, then the three middles.
All of these are built. The ones in `lots_own.js` use the room kit (`../roomkit.js`, `../roomkit_props.js`).

Centres (section 5). The place records are in `content_world.js`:
- `centre.registerhall`: bays of long tables, a hatch with lid racks, the register board at the court end (born, died,
  places passed, third by leave, placed), readings at six. `tansy-registerhall`.
- `centre.boardhall`: long benches, urns at both ends, boot racks, a copy of the Board along the back wall (412 green or
  white lights). Breakfast at the shift changes. `tansy-boardhall`.
- `centre.househall`: one table down the room, no two chairs alike, brass plates, two or three kept seats with folded
  napkins, guests on stools. A person cooks. `tansy-househall`. In the home block it is Clock House, `tansy-clockhouse`.
- `centre.fairhall`: a Mill table at the court end, then two rows of desks for two (caller and hand), the disagreement
  board at the far end. `tansy-fairhall`.

Extra-large specials (`special.<kind>`):
- `special.house`: a house's ground floor, hall seven metres tall with a gallery, guest-room corridor (houses 10, lines
  1, holdings 2, stacks 3, stayers 1). `tansy-guesthouse`. Room 7 of Clock House is `tansy-room7`.
- `special.company`: a line company's rehearsal hall and playhouse of 200 seats (lines 8, holdings 1, faircopy 2).
  `tansy-company`.
- `special.packhall`: a cool hall at eight degrees, pressing lines, the honest scale (packing 7, lines 1).
  `tansy-packhall`.

Large specials:
- `special.copyroom`: counter, two hand presses, pigeonholes, key-cutting bench (stacks 8, lines 5, packing 4, holdings
  3, houses 2, faircopy 2; drum mix 3). `tansy-copyroom`.
- `special.dryhands`: card tables, green-shaded lamps, the petition table (stayers 7, holdings 1, stacks 1).
  `tansy-dryhands`.

Rooms (`room.<use>`; the plain room stands in): `room.bunks` (line-year bunks: lines, packing; `tansy-bunks`),
`room.swaps` (the swap room: holdings, houses, stayers, drum mix; `tansy-swaps`), `room.sequencer` (holdings, stacks,
houses; `tansy-sequencer`). The others the rooms name already exist or fall back: clinic, office, laundry, choir,
nursery, toys, letters, worlds, notes, tea.

Shops (`shop.<trade>`): `shop.runners` (punnets and runner plants, `tansy-runnershop`), `shop.labels` (`tansy-labels`),
`shop.vintages` (`tansy-vintages`). Also named by the trades and plain shops until someone builds them: second, nibs,
crocks, chairs, boots, mender, tailor, toys, books, felt.

Court middles (`court.<kind>`):
- `court.runnerbed`: a raised bed of thirty strawberry plants under a lamp on a brass arm. `tansy-runnerbed`.
- `court.readingsteps`: six broad stone steps, a cushion box. `tansy-readingsteps`.
- `court.turndial`: a brass dial on a pillar ruled into 375 decks. `tansy-turndial`.

## Landmarks (section 6)

Each has a place record now; a landmark's builder may add more records with the same prefix.
- `tansy-hens`: the Henhouse, deck 16, Coopside (§6.1). The only animals in Tansy.
- `tansy-vats`: the vat hall of line four, the Keel, decks 5 to 11 (§6.2).
- `tansy-rain`: the Line Four Players' playhouse, Copythorpe, decks 60 to 63, and its leaning rain (§6.3).
- `tansy-house`: Library House on Library Walk, Strainhouse, deck 30 (§6.4).
- `tansy-spare`: the Spare on the front wall's Tenth (§6.5).
- `tansy-runners`: the Runner Rows, the Hollow's front edge (§6.6). The Hollow data in `setting.js` already lays 36
  glasshouse strips (kind `glass`) at z 175 to 575; the landmark builds the glasshouses on them.
- `tansy-cuffmark`: the Cuffmark fair hall, deck 341, desk 12 (§9, night three).

Station records (§8): `station`, `station-lobby`, `tansy-housesdesk`, `tansy-ringcounter`, `tansy-lineboard`,
`tansy-gate`. The station data's three Line Board signs and the Houses' Desk are in `setting.js`.

## The story's ids (section 9)

Cast (`CAST` in `content_world.js`): `dagny`, `ottavio`, `casimir`, `halvard`, `bettany`, `pilar`, `nell`, `sigrun`.

Items: `house-token`, `guest-card`, `slip-book`, `tansy-map`, `punnet`, `weather-programme`, `disagreement-card`,
`carbon-receipt`, `second-berry`, `blue-copy`.

Discoveries (§10): `two-copies`, `green-white`, `forty-hens`, `lay-when-they-like`, `over-the-top`, `rain-leans`,
`caller-and-hand`, `by-service`, `line-year`, `dry-hands`, `kept-seat`, `guests-of-a-house`, `the-spare`,
`a-tenth-of-a-g`, `glass-for-air`, `first-berry`, `same-price`, `varga-person`, `register-aloud`, `paper-is-mass`,
`honest-scale`, `carts-along`, `turn-eight-weeks`, `bark-boats`.

Customs are terms, not ids (`CUSTOMS`): Guest-right, Keep a copy, Line year, Dry Hands, Cuff bars, No vat talk after
the bell, The kept seat, Lids off when it reaches you, Two keys, First berry, The guest's hour, Neither copy, The
reading, Draw Day, A third chair, The Board, The Spare, The price of an hour. Shared customs kept: `lids` only.

Chatter for places that do not exist yet is already written and tagged with these place ids (`tansy-company`,
`tansy-bunks`, `tansy-boardhall`, `tansy-registerhall`, `tansy-househall`, `tansy-guesthouse`, `tansy-fairhall`,
`tansy-cuffmark`, `tansy-copyroom`, `tansy-labels`, `tansy-vintages`, `tansy-dryhands`, `tansy-turndial`,
`tansy-readingsteps`, `tansy-runnerbed`, `tansy-packhall`, `tansy-swaps`, `tansy-sequencer`, `tansy-rain`,
`tansy-ringcounter`, `tansy-runnershop`): give your zone that `place` and it is heard there.
