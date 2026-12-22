# Carillon: the ids

Written by the drum's first builder (p-carillon). Everyone after uses these ids exactly. Section numbers are those of
the design, `content/drums/carillon.md`. Files: `profile.js` (drum-wide fields and regions), `looks.js` (colours),
`sound.js` (the drum's and each region's sound), `station_hollow.js` (station and Hollow data), `content_city.js`,
`content_lists.js`, `content_boards.js` (city words), `content_places.js` (PLACES, CAST, ITEMS), `content_chatter.js`,
`content_world.js` (DISCOVERIES, CUSTOMS, TIPS).

A lot module reads where it stands from `LOOK.region` (`src/world/look.js`): `LOOK.region.id` is one of the region ids
below. Use that to vary one kind by region (the facing hall's felt and ringside variants; the bell post tied in felt).

## Regions (section 3)

| id | name | a block in it (`cell=L:i:j`) | shares low / middle / high | centre | court middles |
|---|---|---|---|---|---|
| `peal` | the peal quarters | `1:12:7` (Headstocks); Peal Court is pinned at `34:10:10` | 8 / 24 / 10 | `centre.facing` | foursteps 40, bellpost 30, bandstand 20, tables 10 |
| `felt` | the felt quarters | `4:6:3` (Pillowside) | 12 / 24 / 14 | `centre.facing` (felt variant) | garden 40, tables 30, bellpost 30 (tied, lamp only) |
| `hands` | the hand quarters | `1:70:3` (Fingerspell); Rounds is pinned at `31:-8:4` | 2 / 2 / 1 | `centre.arc` | bellpost 50, tables 30, games 20 |
| `lending` | the lending quarters | `1:0:3` (Sixty Doors; the home block `0:0:3` is in it) | 48 / 37 / 10 | `centre.lending` | games 30, tables 25, fountain 15, bandstand 15, foursteps 15 |
| `ringside` | ringside | `1:0:7` (Shift Change) | 30 / 8 / 0 | `centre.facing` (ringside variant) | tables 50, market 30, bellpost 20 |
| `listening` | the listening decks | `19:6:3` (Final Bar); most are High decks, e.g. `49:0:3` | 0 / 5 / 65 | none: the plain hall, called "the long table" | garden 40, tables 30, bandstand 20, bellpost 10 |

Region `tags` (heard by chatter as well as the id): peal `bells choirs ringers`; felt `quiet nineoclock sleepers`;
hands `signed bright`; lending `families spinball lending`; ringside `shifts works inns`; listening `listeners audience`.

Pinned quarters and named blocks: `0:0:3` Treacleloft (Sixty Doors, lending; Wicker Sweep, Lilt Chare; cook Dorota
Nwosu; hall "The Treacleloft Lending Hall"); `34:10:10` the Belfry (Peal Court, peal; Tenor Sweep, Choir Street);
`31:-8:4` Glovehouse (Rounds, hands; Unison Course, Plait Aisle).

## Lot keys the mixes name that nobody has built yet

Most blocks will show these; they matter most, in this order: **`centre.lending`** (every lending block: about half
the Low decks and a third of the Middle), **`centre.facing`** (every peal, felt and ringside block), **`shop.broth`**,
**`shop.quiet`**, **`room.ears`**, **`special.copyhouse`**, **`special.quiethouse`**, **`special.ringwell`**, the two
middles. Until then each falls back to the plain hall, shop, room or special in the region's colours.

Centres (section 5):
- `centre.facing`: the facing hall. Two tiers of stalls down each long side facing across a 3 m middle, choir step at
  one end, lid wall at the other, answer slates at both ends. Variants by `LOOK.region.id`: `felt` (felt screens into
  bays of twelve, "Quiet hall. Talk to your bay."), `ringside` (a counter with sixty stools open all hours, night stew
  from midnight). Place record `carillon-hall-facing`.
- `centre.arc`: the arc hall of the hand quarters. A U of tables open to the court, diners on the outside only,
  lamps low at 4,000 K, a slate every eighth seat, a lamp by the pass that flashes when food is up. `carillon-hall-arc`.
- `centre.lending`: the lending hall. Facing stalls along the court, 3 m shelves of lent things along the inner wall,
  one hatch for lids and one for loans, six copy desks at the far end. `carillon-hall-lending`.
- The listening decks give no centre: Chervil's hall, one long table (`carillon-long-table` holds its record).

Extra-large specials (`special.<kind>`):
- `special.ringwell`: the practice tower, six bells half-muffled, dumb bell for learners (peal 3). `carillon-ringwell`.
- `special.quiethouse`: the quiet house, rooms by the hour (felt 4, ringside 3). `carillon-quiethouse`.
- `special.copyhouse`: the copy house, parts copied by hand and lent (lending 3, peal 2). `carillon-copyhouse`.
- `special.spinball`: the spinball court along the axis (lending 3, ringside 2, hands 1). `carillon-spinball`.

Large specials:
- `special.bellshelf`: the bell shelf, a hand bell for every child (peal 3, lending 1). `carillon-bellshelf`.
- `special.answers`: the answer room, Selkie's answers on request (peal 2, listening 2, hands 1, ringside 1; ringside's
  open all night, hands' with a written wall). `carillon-answers`.
- `special.lending`: the lending house as a lot of its own (felt 2, listening 2, ringside 1; in lending blocks it is
  part of `centre.lending` instead). `carillon-lending`.

Block rooms (`room.<use>`):
- `room.ears`: the ear room (listening nearly every block, peal and ringside about one in two, felt, lending one in
  four). Sign "EAR ROOM". `carillon-room-ears`.
- `room.hands`: the hand room (hands every block, listed twice; lending). Sign "HAND ROOM". `carillon-room-hands`.
- `room.aunts`: the aunts' room (peal, felt, hands, lending). Sign "AUNTS’ ROOM". `carillon-room-aunts`.
- Existing rooms reused with Carillon's signs: `room.choir` (peal "PART ROOM", lending "CHOIR ROOM", listening
  "ELDERS’ CHOIR"), clinic, office, laundry, letters, nursery, toys, worlds, tea, notes.

Shops (`shop.<trade>`; trades in `content_lists.js` TRADES):
- `shop.quiet`: felt for doors, plugs for ears (felt twice, peal, ringside, listening). `carillon-shop-quiet`.
- `shop.broth`: pepper broth stalls (peal, hands, lending, ringside twice). `carillon-shop-broth`.
- `shop.sallies`: ropes spliced, sallies rewoven, washing line (peal only). `carillon-shop-sallies`.
- `shop.lids`: the lid mender (peal, felt, lending, ringside). `carillon-shop-lids`.
- Existing trades used: baker, greens, larder, herbs, noodles, tea, mender, tailor (cuts sashes), flutes, lamps, felt,
  books, toys, second, kites, laundry.

Court middles (`registerMiddle`):
- `foursteps`: four curved steps, TREBLE, ALTO, TENOR, BASS; start a round. `carillon-foursteps`.
- `bellpost`: a small bronze bell on a post swinging fore and aft, a violet lamp beside it; tied in felt quarters
  (`LOOK.region.id === 'felt'`). `carillon-bellpost`.

## Landmarks (section 6)

| id (region and place) | what | where |
|---|---|---|
| `carillon-peal` | the Belfry, Peal Court: twelve bells, galleries, Choir Street | decks 229 to 236, Ring Six: block `34:10:10` |
| `carillon-gloves` | the glove choir of Rounds | deck 210 through 208, Ring Three: block `31:-8:4` |
| `carillon-choirs` | the choir bowl, the Reach, Coda Lake, the Little Bowl | the Hollow floor, bowl at x 0, z 1,560 (a named green there already carries place `carillon-choirs`) |
| `carillon-window` | the Windows | outside, behind the back wall, by the back lift to the axle |
| `carillon-felt` | the Felt Mill | the Keel, decks 5 to 9, Ring Five |
| `carillon-tenth` | the Quiet Tenth | the front wall's Tenth tier, r = 300 m |

Each has a PLACES record of the same id whose `area` is the id, so chatter tagged with it is heard there
(`content_chatter.js` already has a few lines for each).

## People (section 9)

All in `CAST` with looks from the design, `offstage: true` and no home or work until a story builder places them.

| cast id | who |
|---|---|
| `maren` | Maren Vass, 52, Felt Mill tester, Teodor's granddaughter; lives in Treacleloft |
| `benedek` | Benedek Brannock, 71, captain of the Peal Court Ringers; splices at Sallies on Choir Street |
| `svetla` | Svetla Kaminska, 29, deaf, conducts the glove choir |
| `hollis` | Hollis Lindqvist, 104, retired copyist, Nine O'Clock committee, the Quiet Tenth |
| `dorota` | Dorota Nwosu, 47, cook of the Treacleloft lending hall (also the home block's `cook`) |
| `mina` | Mina Akinola, 8, goes to the Window on Friday |

Teodor Vass (died at 118) and the baby Teodor Mbatha are named in the story but have no cast entry.

## Discoveries (section 10), in `content_world.js`

`bright-voices` (1), `long-flute` (2), `carillon-lids` (3), `ledger-tick` (4), `gap-kept` (5), `hour-price` (6),
`cup-lands-back` (7), `spinward-heavier` (8), `slow-bell` (9), `fore-and-aft` (10), `felt-off-wall` (11), `same-felt` (12),
`free-heat` (13), `gap-grows` (14), `fingers-then-grain` (15), `thirty-three` (16), `floor-echo` (17), `hop-spinward` (18),
`late-from-top` (19), `seventy-five` (20), `lent-sheets` (21), `light-for-hands` (22), `named-for-dead` (23), `mass-dear` (24).
Nothing calls `game.journal.find` on them yet: the lots and landmarks that hold them should.

## Customs (terms for `game.journal.custom`)

The design's twelve: `Sing it back`, `Lids home`, `The answering round`, `The bell post`, `Same felt`, `The Thursday cup`,
`Shoes outside`, `Plugs at the desk`, `The grain`, `Lent things come back`, `Nobody is selling`, `The long letter`.
Added: `The forty hands`, `Nine O’Clock` (curly apostrophe), `Gap evening`, `The Margin`, `The Ledger`, `Selkie’s Passing`.
The shared base adds `Guest-right`, `Lids`, `The waste-heat loop`.

## Items (`game.inv.give`)

`ear-plugs`, `hollow-ticket` (the Window seat), `forty-sheet` (the lent sheet of the forty hands), `lozenge`,
`hand-lamp` (lent at the bowl's rim), `grain-of-rice`.

## Clock and sound, for anyone timing things

- Days of the visit: 1 `Wednesday`, 2 `Thursday`, 3 `Friday`, 4 `Saturday`. Arrival day 1 at 11:00. Lamps 07:00 to
  23:30; the sunline dawns 07:00 to 10:00 and dusks 16:00 to 19:00. No festive days, no quiet day.
- The felt quarters keep lamp hours of their own (`lamps` on the region): 0.55 from 22:00 (about 60 lux against
  110), 0.16 from 23:30 to 07:00. A lot in a felt block that lights itself should dim with them.
- Treacleloft (`0:0:3`) is pinned in `named` to court middle `games` and centre `lending` (section 8).
- Chatter day tags: `day1` Wednesday, `day2` Thursday, `day3` Friday.
- Sound (in `sound.js`): the Thursday bells are a `bells` layer of twelve (midi 72 down to 53, F major), `row: 3.12`,
  19:00 to 22:00 on `Thursday`, loud in peal, through the floor (lowpass 180 Hz) in hands, faint in felt, lending and
  listening, absent in ringside. Music is in F ionian with the naming round "Sing It Back" as the theme.
