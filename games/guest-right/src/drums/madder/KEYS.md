# Madder: the ids, for the builders after the first

Everything here is exactly as `profile.js` and its modules use it. Section numbers (§) are `content/drums/madder.md`'s.
A cell is `L:i:j` (layer, spinward index, axial row); visit one from the console with
`game.city.go({L, i, j})`, or find one with `game.city.nearestOfRegion(id, {L, i, j})`.

Home and the arrival station are Ring Two in every drum, so the design's "Ring 4" (the station, Board Day, the Settling
Hall beside the water works) is **Ring Two** here, in every line. Nothing may say the player came from Ochre: the
First-Year Desk asks `game.travel.cameFrom` and `game.travel.nameOf(id)` and reads well when they are null.

## Regions (§3; `regions.js`, looks in `looks.js`)

| id | name | a cell in it | quarters pinned | what it is |
|---|---|---|---|---|
| `vats` | the Vatcourts | `4:6:3` (low), `19:0:3` (middle), `55:41:3` (high) | Dye House `21:0:10` (deck 150, for `madder-cradle`) | the dyers: madder red and crimson on rinse pink, vat steel, cold bright light, wet lengths over the avenue (§3.1) |
| `rootyards` | the Rootyards | `1:6:3` (low), `25:0:3` (middle) | Rootyard `1:6:4` (deck 22, for `madder-wash`) | root lifters and grinders: dust grey block with rose seams, dim, lit again 00:30 to 02:45 for the wash house (§3.2) |
| `pegs` | the Pegs | `1:0:3` (low), `22:6:3` (middle), `55:0:3` (high) | Clothes Prop `0:0:3` (home), Airing Bank `31:0:3` (Olek, §9) | most of Madder, plainly ordinary: rinse pink and rose, oxblood dados, washing on every court (§3.3) |
| `waits` | the Waits | `1:75:3` (low), `19:6:7` (middle), `46:0:3` (high) | | couples who waited fourteen years: leaf purple doors, felt in the arcades, lamps down a third after 20:00 (§3.4) |
| `blues` | the Blues | `19:68:3` (middle), `43:45:3`, `55:6:3` (high) | Woad Ridge `52:0:12` (deck 340, for `madder-blue`) | woad and indigo on unbleached, no red anywhere, very quiet; the Asides (§3.5) |
| `swatches` | the Swatches | `1:0:7` (low), `19:6:3` (middle), `52:0:3` (high) | Glideside `0:0:6` (round the home station ring) | the colour exchange: unbleached walls, every colour a little, 4,000 K and brightest (§3.6) |

Region tags (heard in chatter): vats `vatcourt`, `dyers`; rootyards `rootyard`, `nightside`; pegs `ordinary`;
waits `babies`; blues `blue`, `aside`; swatches `swatch`, `trade`.

Hours of their own: the Rootyards' people `shift: -6, shiftShare: 0.6` (up at four, lift till ten, sleep till three, wash
at one: courts thin at noon, full at 01:00), with lamps back up 00:30 to 02:45 and the crowd up 00:30 to 03:00. The Waits'
people `shift: 2, shiftShare: 0.7` (babies' hours: abed early), with lamps down a third from 20:00 and sound quiet from 20:00.

The home block: `0:0:3`, **Twice Dipped**, Clothes Prop (Pegs), avenue Blush Sweep, street Alum Leat, the Twice Dipped
trial hall, cook Gwilym Sarpong (§8), pinned `centre: 'trialhall'` and `middle: 'pegging'`. The guest's flat is
`flat-guest`, renamed **flat 3-14** (keep the name, §8, discovery `keep-the-name`).

Region dishes: Vatcourts `FOLD_TABLE`, Rootyards `NIGHT_TABLE`, Blues `BLUE_TABLE` (all in `content_city.js`, given as
each region's `names.HALL_DISHES`); everyone else the drum's `HALL_DISHES`.

## Lot keys that do not exist yet (§5)

Most important first: these are the ones most blocks will show. Until each is registered the city builds a plain one.

| key | where (by `mix`) | what it is |
|---|---|---|
| **`centre.boardroom`** | Pegs, Rootyards (night form), Waits, Blues (quiet form), Swatches (trade form), and the drum default | the block's free Mill table, tables of twelve, the hatch with lid racks, the block board (crimson, cream tiles) with two empty brass hooks and a card beside it, a rate board over the door. Place `madder-boardroom`. Forms by `info.region.id`. |
| **`centre.foldroom`** | Vatcourts (every block) | two 20 m folding tables along the axis, racks of lengths by colour, order slate, Mill hatch at the clear end; dishes `FOLD_TABLE`. Place `madder-foldroom`. |
| **`special.washhouse`** | nearly every Rootyards block; most blocks elsewhere | machines in four ranks, axles along the axis, rate board flipping to NIGHT RATE at 01:00, dyers' rank under an indigo plate. Place `madder-washhouse`. |
| **`room.rateroom`** | every region | counter, rate board weld on crimson (rate green at night), slot grid, meter dial. Place `madder-rateroom`. |
| **`room.whites`** | every region | six machines, salt, lemons in a locked box, a felt wall; "Salt, a lemon and no talking". Place `madder-whites`. |
| **`shop.beetbroth`** | every region | red broth by the cup, open 05:00 and again 00:30. Place `madder-beetbroth`. |
| **`middle dyevats`**, **`middle pegging`** | dyevats: Vatcourts (most courts), Blues (blue form); pegging: Pegs (most courts), Waits, the home block | see court middles below |
| `centre.trialhall` | the home block (pinned); by weighted `mix.centre`, one Waits block in three, one Pegs block in six, one Swatches block in five (§5) | one table of thirty to forty tables shimmed with card, an open kitchen, KEEP THE COOK? tally board. Place `madder-trialhall`. |
| `special.rootshed` | Rootyards (most), Vatcourts (one in five) | five bays: troughs, drying racks, chopping, querns, the chute with its bin 9 cm anti. Place `madder-rootshed`. |
| `special.swatchhall` | Swatches (most), Vatcourts (one in eight) | four hundred shade cards, eight matching booths at 4,000 K, lots board. Place `madder-swatchhall`. |
| `special.steeproom` | Vatcourts, Rootyards, Pegs, Waits, Blues (blue form), the drum default | four baths on the loop with dials, a drip rail over a sand tray, a jar shelf. Place `madder-steeproom`. |
| `special.pramhouse` | Waits (most), Pegs (one in ten) | berths, a mending bench, a card by every pram. Place `madder-pramhouse`. |
| `shop.matcher` | Swatches (two to a block), Vatcourts, Blues | a thread matched while you wait. Place `madder-matcher`. |
| `shop.rootstall` | Rootyards (two), Vatcourts, Swatches | root by the bundle, powder by the twist. Place `madder-rootstall`. |

## Court middles that do not exist yet (§5 Court middles)

| key | where | what it is |
|---|---|---|
| **`dyevats`** | Vatcourts (most courts), Blues (blue form) | four steel vats on the loop, a hoist at the spinward end of each, rails at the third terrace hung with lengths |
| **`pegging`** | Pegs (most courts), Waits, the home block | washing lines strung spinward at 2 m, a sand drip bed a little anti under each, benches, a peg basket |
| `rinsepool` | Rootyards, Vatcourts, Swatches, the drum default | a round pool 10 m across, 20 cm deep, faintly the colour the block dyed most today |

## Landmarks (§6)

| id | where | region | what it is |
|---|---|---|---|
| `madder-settling` | the Settling Hall, the Keel, deck 8, beside the water works at **Ring Two** | (the Keel) | eighteen glass-sided settling tanks, the dosing gallery, paste floor, jar wall (§6.1) |
| `madder-wash` | the Rootyard Wash House, deck 22, Ring Three, 0.97 g | `rootyards` (Rootyard pinned `1:6:4`) | three hundred machines in four ranks; the start at 01:00; No. 301 (§6.2) |
| `madder-cradle` | the Dye House, decks 150 to 155, Ring Six, 0.80 g | `vats` (Dye House pinned `21:0:10`) | twelve vats and twenty rails of lengths; the cradle with twenty-seven tacks (§6.3) |
| `madder-blue` | the Blue House, decks 340 to 345, Ring Seven, 0.55 g | `blues` (Woad Ridge pinned `52:0:12`) | eight sunk indigo vats, airing rails four storeys up, the Aside terrace (§6.4) |
| `madder-gardens` | the Ledger square, Hollow floor, x 0 to 80, z 1,700 to 1,780 | the Hollow | paved 80 m square, the Ledger copy and the old board, the drying grounds (§6.5); `HOLLOW.greens[0]` already lays the square with this place |

## People (§9)

| cast id | who |
|---|---|
| `magdalena` | Magdalena Okwu, 58, master of vats at the Dye House; lives on its fifth terrace |
| `bente` | Bente Truong, 14, at the Dye House after school; one of the first numbers; lives in Dipwater (Vatcourts) |
| `brannagh` | Brannagh Teale, 66, root lifter forty years, now dyes at home; the wash house 00:30 to 03:00 |
| `rosalba` | Rosalba Lindo, 54, indigo dyer at the Blue House; an Aside, behind an indigo door on deck 344 |
| `ruairi` | Ruairi Dorsey, 47, cab engineer; fourteen draws; father of Ilona, three weeks; lives in At Last (Waits) |
| `olek` | Olek Varnier, 101, retired dyer; on the bench by the board in the Ledger square 07:00 to 10:00; Airing Bank |
| `gwilym` | Gwilym Sarpong, the cook on trial at the Twice Dipped trial hall (home) |

## Places (`content_world.js` PLACES)

Station: `station`, `station-lobby`, `madder-desk` (the First-Year Desk), `madder-ringcounter`. Lots: `madder-boardroom`,
`madder-trialhall`, `madder-foldroom`, `madder-washhouse`, `madder-rootshed`, `madder-swatchhall`, `madder-steeproom`,
`madder-pramhouse`, `madder-rateroom`, `madder-whites`, `madder-matcher`, `madder-rootstall`, `madder-beetbroth`.
Landmarks as above, plus `hollow` and `flat-guest`. The `city-*` kinds are said Madder's way.

## Discoveries (§10; `content_finds.js` DISCOVERIES)

`keep-the-difference` (station), `empty-hooks` (boardroom), `walk-in`, `twenty-seven-tacks`, `which-red`,
`stand-spinward`, `the-lean` (Dye House), `sixty-five` (steeproom), `the-start`, `no-301` (Rootyard Wash House),
`eight-hundredths` (washhouse), `not-crooked` (rootshed), `a-week-down`, `nothing-leaves-coloured`, `jar-of-the-ledger`
(Settling Hall), `the-turning`, `half-a-weight`, `blue-doors` (Blue House), `the-common`, `ring-of-water` (Hollow),
`six-seconds` (Ledger square), `prams-home` (pramhouse), `keep-the-name` (flat 3-14), `hollow-in-the-school` (a school).

## Customs (`content_finds.js` CUSTOMS; `profile.customs` is `['guestRight', 'ledger', 'lids']`)

Keep the difference · The night rate · Stand spinward · Whites at your own risk · Which red · A dip is three verses ·
The guest white · Board Day · Numbers · The cradle tack · Keep the name · Pink.

## Things (`content_finds.js` ITEMS)

| id | given by |
|---|---|
| `guest-white` | the First-Year Desk on arrival; dyed in a steep room; tied under the old board on Board Day (§8, §9) |
| `flat-key` | the First-Year Desk (flat 3-14, Twice Dipped) |
| `floor-token` | the First-Year Desk (an hour a day on the Hollow floor) |
| `rate-card` | any rate room |
| `alum-twist`, `root-twist` | a root stall or a steep room shelf |
| `lake-twist` | the Settling Hall paste floor |
| `red-riceball` | the Ring Counter |
| `pram-card` | any pram house |

## Sound

Drum: water and machines (drips, channels, a clunk), a bell at 00:59 and two at 01:00 everywhere; music A mixolydian,
choir up. Vatcourts: drips, splashes, scissors, the reel at 15:00 and 23:00. Rootyards: grinding, ringing reverb, a
crowd and fan 00:30 to 03:00, quiet by day. Pegs: sleeves flapping, lids, choir on Tuesday evenings. Waits: felt, low
voices, quieter still after 20:00. Blues: very quiet, the court bed `quiet`, a slow swell. Swatches: talk, paper, coins.
