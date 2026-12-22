# Brief for the designer of a drum

Guest-Right began as three nights in one block of Chervil and grew into the whole of that drum: 65,807 generated blocks you can walk, and two dozen places built by hand. It is now being grown again, into **sixteen drums of Merrow**. The same engine will run any of them, one drum to a visit: you arrive by the Glide at a station ring, guest-right lends you a flat for three nights, and the whole drum is there to walk, with its own streets, its own rooms, its own Hollow, its own great places, and its own people, who do not all agree with each other.

You are designing **one drum**. You write no code. You write one document, `content/drums/<id>.md`, that four or five builders will then build from without talking to each other, so it has to be exact: names, sizes, decks, prices, what the signs say, who is standing where. Other designers are writing the other drums at the same time.

## The one thing that matters most

**A drum is a country, and no country is one thing.** Read `docs/merrow-rows.md`, the section "A drum is a country", twice. A nation drum holds about two hundred million people in about 69,000 blocks. What it is known for along its row is a national sport, not a uniform. If a player walks ten blocks of your drum and every block is doing the famous thing, you have failed, however good the famous thing is.

So, for your drum:

- **Do not restate its one line.** Decide how many people actually do the famous thing (give the number), who makes it and never uses it, who votes against it, whom it does not suit, who never joined, who wants a rest from it, who is on the other side of the day from it, and who is simply doing the washing.
- **Give it regions that differ from each other** as much as a port differs from a hill town in one country on Earth: different trades, light, noise, age, money, manners, food, and a different opinion of the famous thing. Some of them should be proud, some bored, some against.
- **Let people disagree in writing.** Notices answered by other notices, tallies, petitions with both counts, a club for the people who do not. This world settles things out loud and in minutes, and it keeps score.
- **Ordinary life is most of it.** Schools, laundries, clinics, allotment lamps, a league table, a choir that is not very good, somebody's birthday. The famous thing should be met the way a visitor meets cricket: often on the notices, sometimes in the street, now and then in full.
- **At least one person who is tired of hearing about it.**

## Read first

Canon is `docs/` at the repository root. Read, in this order:

1. `games/guest-right/content/brief.md`: the drum in one page, the never-break rules, the voice. All of it.
2. `docs/merrow-rows.md`: Summary, "A drum is a country", "The road", "The drums at a glance", **your drum's own section**, "Between the drums", "What is not adopted", "Open questions", "Method" (how the sums are done). Skim two other drums' sections so that yours does not sound like them.
3. `docs/wander-year.md` (Marit Vell's year: every drum here is one she slept in), `docs/open-drums.md` (the kinds of drum, guest-right, Booking Day), `docs/people.md` (open, steady and counted drums; Counts, shares, par), `docs/families.md` (tables, aunts, the fitting), `docs/governance.md`, `docs/economy.md`, `docs/work.md`.
4. For texture and numbers: `docs/daily-life.md`, `docs/eating-out.md`, `docs/cuisine.md`, `docs/food-system.md`, `docs/raft-habitat.md` (deck bands, the Hollow, open height, flying), `docs/drum-transport.md`, `docs/raft-transport.md`, `docs/third-chair.md`, `docs/element-cycles.md`, `docs/glossary.md`. Sorrel's designer also reads `docs/sorrel.md` and `docs/ashgrove.md` in full; everybody else reads `docs/sorrel.md` for what a drum written at length looks like.
5. What earlier games made of your drum (not canon unless `docs/` took it up, but written with care and worth mining):
   - `games/three-nights/src/15-canon.js`: sixteen hand-written drums (mottoes, neighbourhoods, people, sayings). Find yours.
   - `games/every-row/src/worlds/<your drum>_*.js`: the flight's scenes in your drum. Read each file's header comment, its "Invented here" list and every sign text in it.
   - `games/guest-right/content/drum-digest.md`: a sourced digest of what the docs say about the inside of any nation drum. Sections 9 to 11 are full of true small things.
   - `games/guest-right/content/not-canon.md`: what this game invented for Chervil, so you can see the scale of invention that is acceptable.
6. `games/guest-right/ARCHITECTURE.md`, the section **The whole drum**, and `games/guest-right/content/expansion-brief.md`: what a generated block is, what a lot is, what a landmark is. You are designing for exactly these.

Where the docs are silent you may invent, modestly and in keeping, and you must list every invention at the end. Where two sources disagree, `docs/` wins, `merrow-rows.md` wins over the games, and you say so.

## What the game is, so you design things it can build

**The player** is the same wanderer as in Chervil: twenty, from Spelt, on a wander year, a guest with three nights. They hold nothing in your drum and cannot vote. Nobody names them. Decide how your drum takes in a stranger: an open drum grants guest-right outright; a steady or counted drum may lodge travellers differently (an inn at a price, a bed for work, a sponsor). Find what `docs/` says and say what you chose. (Spelt's designer: the player is coming home.)

**The drum in the game** is 3,000 m in radius at the rim and 3,750 m long, in nine rings of 417 m. (The docs have since made the nation drum 4.1 km long; the game keeps its own length. Do not quote the length.) Deck n is at radius 3,000 - 4(n - 1) m and weighs r / 3,000 of a g. Bands: the Keel, decks 1 to 15; the Low decks 16 to 113; the Middle decks 114 to 301; the High decks 302 to 375; the Hollow's floor at radius 1,500 m and half a g; end walls climbing in terraces to the Third, the Quarter, the Tenth, the Twentieth; the Spindle on the axis. Fifteen pairs of line decks (13 and 14, 38 and 39, and every 25 after) where nobody lives.

**Every drum is the same size and turns at the same rate** (the Glide, the cabs and the station rings depend on it). What differs is the inside. Nearly every block keeps a **court** of some kind: people get to the Hollow only every so often, so the court is the open air of daily life, and a drum that gave its courts up would need a very good reason. What you may change, region by region, is the court's size (up to about 56 m by 40 m in an ordinary block), its height (two to six decks; a landmark may go taller), its light, and above all what stands in it.

**The generated city.** Every residential block of your drum is generated from its address. A block is about 210 m round the drum by 208 m along it and has:

- an **avenue** (8 m wide, running spinward) and a **street** (6 m wide, running along the axis), both under a 3.4 m ceiling, crossing in
- a **court**: an atrium 40 to 56 m by 28 to 34 m and two to six decks tall, with planted terraces round it, a luminous ceiling, and something in its middle (Chervil has six middles: a fountain, a bandstand, a garden, a market, games, tables);
- a **centre**: one long lot, 56 to 84 m by 13.5 m, on the court's front side. In Chervil it is the block's hall with one long table. In your drum it is whatever a block of ~3,000 keeps at its heart, and that may differ by region;
- a **lift lobby** with cab berths and a stair;
- about a dozen **shops** (8 to 10 m of front, 9.5 to 11 m deep), four to six **block rooms** (9 to 26 m by 9.5 to 13.5 m: Chervil has a clinic, a choir room, a block office, a laundry, a nursery, a toy library, a world room, a letter room, a tea dance, a note room), one or two **large specials** (24 by 20 m: Chervil has a dim wood, a bright square, naming rooms, a cradle arcade, a still room, light studios, a lamp row) and one or two **extra-large specials** (36 to 58 m by 32 to 36 m, which may be up to 7 m tall inside: Chervil has a school, baths, a play hall, an inn, a second-hand market, workshops, a theatre, reading rooms, a lamp garden, a tea-dance hall);
- and house fronts: doors with name plates, windows, plants, benches, things left out.

All of Chervil's kinds of lot exist as code already and are yours to keep, drop, rename or re-weight region by region: bakers, greengrocers, larders, herb shops, noodle benches, tea shops, menders, tailors, dyers, chair remakers, lamp shops, flute makers, felt shops, book rooms, toy libraries, second-hand shops, sleeve makers, kite shops, crock shops, laundries, and every room and special named above. **Your drum's own kinds of lot are new code**, so choose them well: each is used in thousands of blocks.

**Landmarks** are places built once, by hand, anywhere in the drum, each in its own frame at its own deck and weight: a room of any size up to a few hundred metres, several decks tall if you like, with a cab stop, people at work, things to do and read, and if it earns one a ride or other set piece (Chervil has slides, a rope ferry, a wall lift, a glide, a heavy mile). A landmark may be in the Keel, on a line deck, on an end wall, on the axis, or in the Hollow.

**The Hollow** is one piece of land 9.4 km round and 3.75 km long that the player can walk. It is described by a plan: where water is (any number of lakes, pools, canals, mirrors), which ground is lawn, meadow, orchard, wood, garden, sand, paving or path, how the paths run, how bright the sunline is and what hours it keeps, plus hand-built places set on it.

**People** are a drawn crowd with builds (slight, medium, broad, child, elder), skin and hair of every kind, clothes in colours you choose, and small accents (kerchief, apron, satchel, shawl, spectacles, cane, hat, scarf). They sit, stand, queue, browse, chat in groups, work at something (you say what), play, perform, bathe and sleep, wherever a builder leaves a "spot" for it. They can be given overheard lines by place, hour and age. A few named people can have conversations.

**Sound** is synthesised: footsteps by surface, room tone by kind of place (station, arcade, court, hall, feast, shop, flat, baths, school, the Hollow by day, dusk and night, terrace, spindle, quiet), reverbs (room, a bare ringing arcade, felt, hall, tile, station, open), and small sounds (doors, lids, cups, pours, bells, chimes, splashes, balls, applause, laughter, flute notes, plucks, drum taps, a gong, shutters, brushes, chalk, scissors). Music is generative: a small band, one flute, a choir, a reel, a feast, a slow many-voiced piece. Say what your drum sounds like in these terms.

**Never** (the build fails or the canon breaks): animals or anything made from them; fire, candles, smoke; a sun, sky, weather, seasons or stars inside a drum; money other than kWh; weapons, villains or violence; robots as characters; screens showing moving pictures in public; real Earth religions, brands or places; windows to an outside in any ordinary room or street (the one exception is canon's Windows, the dark galleries where a drum looks out, as Chervil's own landmark `src/places/lm_window.js` shows: a drum may have its Window as a landmark if the docs give it one). Everything is old, mended, lent and labelled. Food comes under a lid.

**Voice**, for every word a player could read (you will be writing hundreds): plain, exact, dry, warm, quietly funny. British spelling. No em dashes or en dashes, no exclamation marks, no rhetorical questions, none of the banned phrases in `content/brief.md`. Prices in kWh from the docs. Capital letters on signs are fine. People speak in translation: no Earth slang.

**Sums.** Every landmark and at least half your new lots should be **built round one thing the drum's turning, weight, air or energy does there**, with the number: which way a dropped thing lands and by how much at that deck, what a jump does at that weight, why the long thing is laid along the axis, what the thing costs to light. Use the docs' formulas (see `docs/merrow-rows.md`, Method, and `games/guest-right/src/core/drum.js`): weight at deck n is r / 3,000 g; the floor moves at 0.0572 r m/s; a thing dropped h metres at radius r lands (2h)^1.5 / (3 sqrt(r)) metres anti; moving spinward at v you weigh more by about 2v / (0.0572 r) of your weight... show each sum in one line so a builder can check it. Do not invent physics.

## What you write

One file: `games/guest-right/content/drums/<id>.md` (`<id>` is your drum's name in lower case). Aim for 600 to 900 lines. Write it in pieces of at most 200 lines per tool call (a longer single write can fail and save nothing): create the file with the first sections, then append. Use these headings exactly, in this order.

### 1. The drum in a page
Its row, its kind (open, steady, counted; hall, wood, fair, maker), its motto, its lamp hours, how it shares out its Hollow and High decks, what its row says of it, how it holds its numbers, how it lodges a stranger, its price of an hour, and three things a visitor gets wrong about it. Then **the famous thing and its numbers**: how many do it, how many make it, how many are against, how many could not say. Sources in brackets.

### 2. Look, light and sound
- **Palette**: ten to fourteen colours as hex, named and given jobs (walls, dados, doors, awnings, cloth, sign grounds, sign lettering, metal, floor). It must be recognisably not Chervil (warm plaster, teal, brick red, ochre, dark wood) and not any other drum; your drum's regions vary it.
- **Materials** from the kit only: plaster, paint, planks, wood, terrazzo, tile, mosaic, pattern, hex, stone, concrete, block, brushed, cast, deckplate, panel, flute, felt, weave, stripe, knit, motif, carpet, rush, cane, paper, speckle, glaze, slate, diffuser, plain, grass, soil, gravel, sand, bark; leaves, fern, blossom, grille.
- **Light**: street lamp colour (2,700 K warm to 4,000 K cool) and level by region, how the courts are lit, what glows, what is kept dark on purpose, the lamp hours.
- **Sound**: what a street sounds like there, room tones, what music is heard and where.
- **Dress**: eight to twelve clothing colours, what people wear and carry, how regions and ages differ.

### 3. Regions
Five to seven **kinds of neighbourhood**, each a real place with its own life. The city is cut into quarters of a few dozen blocks; each quarter is one of your kinds, by the weights you give, so a walker crosses into a different kind every kilometre or so. For each kind:
- its name as a kind, and what share of the drum it is in each band (Low, Middle, High), adding to about 100% a band;
- **at least twenty quarter names** (the canon neighbourhood names from `merrow-rows.md` are among them and are marked as canon);
- who lives there, what they do, their age and money, **what they think of the famous thing**;
- what its streets look and sound like (which of your palette, lamp level, hangings, what is left outside doors);
- its **centre** (what stands at the court's front), its court middles, and its mix of shops, rooms and specials, by name, from Chervil's kinds and your new ones;
- eight lines for its notice boards and six overheard lines, in voice.

At least **two** of your kinds are places the famous thing leaves out (the makers, the against, the unsuited, the never-joined, the resting, the night side). At least one kind is plainly ordinary. Use the canon place where there is one (the Din, the Long Shed, Farthing Walk and so on are single places and belong under Landmarks; the kind of neighbourhood round them is yours to write).

### 4. Names
Lists a generator will draw from, all in your drum's own manner and none copied from Chervil's (`games/guest-right/src/content/city.js` has Chervil's: read it and sound different): forty first halves and twenty second halves for block names, plus thirty whole names; ten words for an avenue and ten for a street, with thirty first words; forty family names and forty given names (the world's names from every language, worn smooth); twenty-four things a block's centre offers today, each with one line (in a hall drum, dishes: no animals); twenty lines of "what this block is proud of", each with a number in it.

### 5. New kinds of lot
Eight to twelve, each used in thousands of blocks: two or three extra-large specials, two or three large specials, two or three block rooms, two or three shops, and the centre or centres if yours is not a hall with one long table. For each: its key (lower case, one word), its size class, which regions have it and how often, **what it is for and who uses it**, the layout in a few lines a builder can draw (bays, what is against which wall, heights), the people in it and what they are doing, four to six things a player can do or read there with the words, what varies from block to block, its sum if it has one, its room tone. Two or three court middles of your own, the same way.

### 6. Landmarks
**Four to six** places built by hand. Take the places `docs/merrow-rows.md` gives your drum first (all of them, at the decks and sizes given there), and add your own until the drum has at least: one in the Keel or on a line deck (where its work is done), one on the residential decks in each of two different regions (one of them a place the famous thing leaves out), one on an end wall, the axis or high up, and one in the Hollow. For each: name; region id for the code (`<drum>-<word>`); deck, ring, weight; size; **the one big view** that could only be here; three or four smaller places inside it; who is there at what hours and what they are doing; **eight or more things to do or read, with the words**; any ride or set piece, step by step; its sum; its sound; what the cab's list calls it.

### 7. The Hollow
Its plan in words and numbers a builder can turn into a function of position: water (where, how big, what shape), each kind of ground and where it lies along the length and round the floor, where the woods are, how the paths run, what stands at the foot of each end wall, the sunline's hours and brightness, who is allowed where and when, and what is on the far bank when you look up. Then what a walker meets in a kilometre of it.

### 8. Arriving
The station ring where the Glide sets the player down (every drum's is built alike: a platform, glide berths behind glass, cab galleries, a ring counter, a guest desk or whatever your drum has instead, a board). What your drum's board is and what it reads today, exactly. The counter's free cup and what comes with it. What the desk says to a stranger, what it gives them, and where it sends them. The home block: its name, region, deck, avenue, street, and the flat or bed.

### 9. Three nights
The thread a player can follow if they want one: **seven to ten steps** over three days that take them to every landmark and through at least three kinds of neighbourhood, hung on something small and human (a thing to deliver, a person to find, a thing to learn, an argument to hear both sides of), ending with a card home. Give the three days a calendar (what happens in the drum on each: a vote, a market, a rehearsal, a match, nothing much). **Four to six named people** with ages, looks (build, height, skin and hair as hex, hair style, clothes colours as hex, one accent), where they are at which hours, and what each says: write their lines, twelve to twenty each, in voice. They do not agree with each other about the drum.

### 10. Things said and things found
- **Sixty overheard lines**, tagged by region kind, place kind, hour (morning, midday, evening, night) and who (children, elders, anyone): single lines and two-line exchanges.
- **Twenty-four discoveries** for the journal: a title, one to three crisp sentences true to the docs with their numbers, where it is found, a hint.
- **Twelve customs** for the journal's glossary: the term and two sentences.
- **Twelve loading-screen lines.**
- **Forty notices** for boards and doors beyond those in section 3: rules, tallies, petitions, lost things, league tables, thanks, complaints, replies.

### 11. Canon ledger
Three lists: what you took from `docs/` (with the file), what you took from the earlier games (with the file), and **every invention**, one line each. Then any place where the sources disagree and what you chose, and any sum you could not make come out.

## How to work

- Read before you write. Take the reading seriously: the design is only as good as what you found.
- Write the regions (section 3) before the landmarks. The landmarks are the easy part.
- After drafting, read your own sections 3, 5 and 10 again and count how many items are about the famous thing. If it is more than a third, rewrite the rest about something else people there care about.
- Check every number against the docs and every sum by doing it.
- Touch no file but your own. No git commands. Do not write the repository's local path, anybody's real name or an email address into the file.
- When you have finished, reply with: the file's line count, your six region kinds in a line each, your landmarks in a line each, and the three inventions you are least sure of. Keep the reply under forty lines.
