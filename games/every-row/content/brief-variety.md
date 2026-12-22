# Brief for the third round: twelve more rooms, and the two hundred million

Read `ARCHITECTURE.md` (the contract), `content/brief.md` (the setting and its hard limits) and `content/brief-rooms.md` (what a room needs, kit notes, what makes the flight stutter, how to work) first. All three still hold. This file adds what the third round is for, and gives each of the twelve new rooms its place.

## What was asked

After forty worlds the user asked for "more interior scenes. Be creative!", and added: "I worry some drums are starting to drift into 'Planet of Hats' territory. They have 200 million people each. Nations have distinctive cultures but they also have a great deal of variety within them."

That is a fair charge against the piece as it stands. Sloe is silent in its Hollow and silent again indoors. Carillon is choirs and then bells. Kittiwake flies and then learns to fly. Spelt bakes twice. Each drum was given one idea and its room said the idea again. A drum is not a village with a custom: it is a country the size of Brazil, with the deaf and the loud in it, the people who make the famous thing and have never used it, the people who vote against it every year, the old who cannot be bothered with it, and a great many who are doing the washing.

So the twelve new rooms are not more of each drum's famous thing. Each one shows people of that drum whom the first two rounds left out.

## What that means for your room

1. **The drum's famous thing is not your subject.** It may be in the room the way a national sport is in a country: on a notice, through a door left ajar, in a joke somebody has chalked up. It is never what the people in your picture are doing. Where your spec gives it a place (the Count on the rink's wall with a coat hung over it), keep it that size.
2. **The people differ from each other.** Ages, trades, moods. In any crowd put someone who is not joining in: asleep, reading, arguing, minding a child, eating. A room where two hundred people all do one thing with one face is the fault we are mending.
3. **Opinion shows.** Use the words (signs, slates, notices, placards, things chalked on walls) to show that people here disagree with each other, grumble about their own drum, and make jokes about its reputation. This is where the variety is cheapest to show and funniest.
4. **The ordinary is welcome.** Washing, supper, a queue, a club night, a funeral, a row about a trombone. The first two rounds were all festivals. Make the ordinary as much of a picture as a festival: that is the craft of this round.
5. **It is still a place that could only exist here.** Everything in `brief-rooms.md` under "What every room needs" holds: a subject, a reveal, one piece of the drum's physics worked out in your header and drawn as the sums say, at least three kinds of motion, words, its own light, wear. Your spec gives the physics and the first sums. Check them, and correct them if they are wrong: a wrong sum drawn carefully is worse than none.
6. **The card.** Marit Vell writes home. Twice or three times this round she catches herself: she has been sending home one thing about each drum, as if two hundred million people could be one thing. Your spec gives a title and a line. Build the world so the line is true of it. You may improve the line within the rules in `brief-rooms.md` ("The card").

## A note on people since the second round

`brief-rooms.md` says the figures cannot move their arms and read badly from close to. They were remade after it was written (`kit/human.js`; ARCHITECTURE.md, "Trees and people"): eight people to cast a crowd from, each at four levels of detail, who walk with legs and arms in step with the ground they cover and can be looked at from a couple of metres. Someone standing or sitting still does not gesture, so the old advice holds for hands: show what hands do through the thing they hold or move (the glove, the placard, the slide of a trombone, the lifted partner).

## Rooms already in the piece (do not make another of these)

The seven in `brief-rooms.md`, and the thirteen of the second round: Lovage's stair of ever grander lobbies (gold, vertical); Yarrow's court hung with first tries (workshop white); Borage's fair with a swing ride that leans (dark, bulbs); Sloe's silent hall and indoor wood (grey-green, chalk); Kittiwake's swing school over a net (feather grey); Gloaming's model drum (black, then green); Squall's street under the lake's glass floor (rippling daylight); Carillon's bell tower through eight decks (bronze, vertical); Dulse's kelp in glass in the Keel (green-gold); Madder's dye court hung with six storeys of red cloth, and a flat with a cradle (reds); Ochre's spinball derby (floodlit, red against yellow); Ochre's baths under a tiled River (brown-violet, steam); Spelt's bakehouse at half past four (dark, then crust gold).

## The twelve

Each has a file, an export, an id, the card, the deck it stands on, a palette nobody else has, a subject, a reveal, its physics, and the worlds before and after it in the journey (so that your first picture and your way out can be made to suit). Decks and street names are this page's inventions unless a source is given: list yours under "Invented here". Do the sums again yourself with `deckRadius(n)`; the drum turns at 0.0572 rad/s, so a deck at radius r moves at V = 0.0572 r, weighs r ÷ 3,000 of a g, and someone moving round the drum at speed u weighs 2u/V more (spinward) or less (anti). A thing that falls a height h in time t lands anti of plumb by very nearly (1/3) x 0.0572 x g x t cubed, with g the deck's own.

### 1. `rue_rink.js` · `rueRink` · `rue-rink` · Rue, Herb Row, a counted drum, light 0.0

- **Card:** *Rue skates* · "Rue skates. The Roundhouse stays open till the first train, three hundred going round under a mirror ball, heavy up one side and light down the other. I fell on the light side, which is the side to fall on."
- **Where and when:** deck 17 (0.98 g), in the Quaysides over Station Ring 3, about four in the morning.
- **Light:** a black polished floor, magenta and cyan floods, and the white flecks of a mirror ball sliding over everything.
- **Subject:** three hundred skaters going round a round rink some 45 m across. A rail of people watching, a skate hire that keeps your shoes as the deposit, a record booth or a small band, a counter selling broth. Rue's Count is on the wall here as it is everywhere in Rue, small, with somebody's coat hung on the corner of it, and nobody is looking at it. A board: FIRST TRAIN 05:00.
- **Reveal:** along a low corridor past the coats and the hire counter, through a door, and the floor opens out under the ball.
- **Physics:** V is about 168 m/s here, so a skater at 8 m/s weighs 9.5% more going spinward and 9.5% less going anti. Going round, one side of the rink is the heavy side and the other the light side (the two ends, where you travel along the axis, are true). Jumps are done on the light side and hang longer: work out how much. The barrier is lettered HEAVY and LIGHT. A mirror ball hangs plumb.
- **Moving:** the skaters (a round rink lets you carry each ring of them round as one, turning in flat co-ordinates before the bend: see `brief-rooms.md` on rigid things, or write the circle into a vertex shader), the ball's flecks, a few who fall.
- **Before:** the Sleepers (a dark depot, green lights). **After:** `rue_count` (the morning rush on the platform). A way out that suits: the door marked TO THE PLATFORMS, as a doorway.

### 2. `lovage_lemon.js` · `lovageLemon` · `lovage-lemon` · Lovage, Herb Row, a steady drum, light 0.0

- **Card:** *One lemon tree* · "Nobody bids for anything on Lovage's deck 31. The street keeps its lamps low and spends the saving on one lemon tree, lit like noon, and of an evening everyone brings a chair out and sits round it."
- **Where and when:** deck 31 (0.96 g), a Low-deck street, evening. Lovage auctions its high decks and its Hollow hours, and "a bright home is the plainest sign of wealth" (daily-life.md, Light). These are the people who never bid.
- **Light:** the street at an ordinary living-room 200 lux, which Lovage calls dim (old blue-grey paint, cream, patched), and in the middle of it one shaft of full noon coming down on a lemon tree: white light, glossy dark leaves, yellow fruit, and the faces of the people sitting round it.
- **Subject:** the whole street out on its own chairs round the tree. The week's lemon goes by draw: a slate of names, a picker with a long pole. Boules along the paving. A table of things with a card: NOTHING HERE IS FOR SALE. An auction notice for a garden hour on deck 370 pasted on a wall, with something chalked across it. Nobody here has eaten at Noon.
- **Reveal:** along the lamp-lit arcade, shops shut and plain, round a corner into the widening where the light is; then up into the crown and look down on the ring of chairs.
- **Physics:** the light's sums, from daily-life.md: a 10 m2 garden lit like an overcast day costs 4.8 kWh a day. Full sun is ten times that. Work out what the tree costs, and what each of the street's people gives up to pay for it against a wallet of 21.6 kWh a day. And the boules: "axis flies true, spin sinks, anti floats" (ashgrove.md), so the pitch is laid along the axis and the old hands blame the spin anyway. A lemon let fall from the pole lands a little anti: how much.
- **Before:** `lovage_noon` (the Hollow at full noon). **After:** `tansy_rain` (a dark playhouse). A way out that suits: up the shaft of light.

### 3. `tansy_rain.js` · `tansyRain` · `tansy-rain` · Tansy, Herb Row, a steady drum, light 0.0

- **Card:** *What rain was* · "A vat crew's company in Tansy is doing a play with rain in it. Real water, ten metres of it, and it falls a little anti, so the street on the stage is built leaning to match. The programme explains umbrellas."
- **Where and when:** a playhouse cut through decks 60 to 63 (0.92 g), an evening performance. Sorrel has a stage where "the programme explains what rain was" (sorrel.md, the Long Stage); this is Tansy's, kept by people who work the vat lines by day.
- **Light:** a dark house, a silver-blue stage, one yellow street lamp on the set, black and red umbrellas.
- **Subject:** the rain scene. Real water falls from the grid onto a set of an Earth street: a kerb, a lamp post, a door. Six actors with umbrellas. Five hundred people watching, some of the children with a hand held out. The water runs off through a grating: every drop is the drum's and goes back.
- **Reveal:** in at the back of the stalls under a low balcony, heads in the dark, then out from under it into the full height and the rain. Over the heads, up through the proscenium, through the rain with the drops close to, round the lamp post.
- **Physics:** a drop falling 10 m at 0.92 g takes about 1.5 s and lands about 0.57 m anti of plumb, so the rain slants some three degrees, every drop the same. The set-builders have dealt with it somehow (the trough in the grid hung spinward of the gutter, or the whole street raked to match): choose, do the sums, and let a notice or the programme say so. In thin air a drop falls nearly free over ten metres. A splash at 0.92 g: a little taller, a little slower.
- **Moving:** the rain and its splashes, the actors, umbrellas turning, water running on the stage.
- **Before:** `lovage_lemon`. **After:** `tansy_hens` (red racks and steel). A way out that suits: the door in the set, which opens on light.

### 4. `yarrow_idle.js` · `yarrowIdle` · `yarrow-idle` · Yarrow, Herb Row, a maker drum, light 0.0

- **Card:** *No making here* · "Yarrow has one court where it is rude to make anything. Two hundred hammocks slung six storeys up, and a warden at the door who took my knitting. I slept through two changes of the lamps."
- **Where and when:** a court through decks 180 to 185 (0.76 g), a long afternoon.
- **Light:** faded rose, lavender shade, old linen. The court's lamps are kept at late afternoon all day.
- **Subject:** the Idle Court. Two hundred hammocks slung across a six-storey court on lines from terrace to terrace, at every height. People asleep, reading, one with a hat over the face. At the door a warden and a shelf of confiscated work, each piece with a tag: knitting, a half-carved spoon, "one flute, unfinished". Signs: NO MAKING. NO MENDING. NO IMPROVING. WHITTLING COUNTS.
- **Reveal:** the door and the shelf, no higher than a room; then out, and up among the hammocks.
- **Physics:** the Lazy Clock, a lamp on a cord hung the height of the court. Small swings of a bob at distance R from the axis on a cord of length L have two rates: along the axis, the square of the rate is 0.0572 squared x R/L; round the drum it is 0.0572 squared x (R/L - 1). (Write the bob's centrifugal potential to second order with the cord's constraint and you get it.) They differ by a part in 2R/L, so a swing started on the diagonal opens into an oval, closes onto the other diagonal and comes back: the whole figure takes 2 pi divided by (0.0286 x the square root of L/R), near 39 minutes for a 20 m cord on deck 180, ten minutes from a line to its widest oval. Check this and draw it honestly: a flight of one minute sees an oval that hardly changes, and a card at its foot can say when it was a line. A book that slips out of a top hammock falls 20 m in about 2.3 s and lands some 1.7 m anti, so the net under the hammocks is hung a stride anti of them.
- **Moving:** the hammocks (slow, out of step), the lamp, a book falling into the net, people along the terraces with tea.
- **Before:** `yarrow_firsts` (workshop white). **After:** `borage_fountains` (the Hollow at night, lit water).

### 5. `borage_names.js` · `borageNames` · `borage-names` · Borage, Herb Row, a fair drum, light 0.0

- **Card:** *The hall of names* · "Borage is not all bulbs. Under the fair is a white hall where the dead are kept, a name and a pinch of salts in glass. A man was reading a name off the wall to the baby who has it now."
- **Where and when:** the Keel, deck 9 (1 g), under the fair by the station ring. Any hour: it does not close.
- **Light:** pearl white. Walls of small glass lit from behind, a pale celadon floor. The brightest quiet room in the piece, between two worlds of bulbs in the dark.
- **Subject:** "The dead come home": bodies go back into the loop, and "funerals are about what's kept: a name, a voice, a pinch of ash in glass" (element-cycles.md). Sorrel's Down Halls have "a steel bell, a pinch of salts in glass" (sorrel.md). This is Borage's: a gallery laid spinward, two decks high, its walls racks of small phials, each with a plate. Borage is an open drum, where a newborn takes a dead person's share and their name is posted beside it (open-drums.md, the Ledger): so a man holds a baby up to one phial and reads the plate aloud. An attendant on a rolling ladder. A row of listening booths (Sorrel's Sound Archive keeps "a booth of the old air"), one person in each with their eyes shut. A steel bell, rung once for each one who comes home. A notice by the door: THE FAIR IS OVERHEAD. THEY WOULD NOT HAVE MINDED.
- **Reveal:** begin on one phial and its plate at the scale of a hand; draw back and back until the wall is ten thousand of them and climbing out of sight.
- **Physics:** the hall is laid round the drum, so its floor climbs ahead and behind until its own ceiling hides it: with 7 m of height at this radius that is about 200 m each way (the sightline is the square root of 2 x R x height). Nobody can see the end of it. And the numbers: a drum of 200 million buries about 1.6 million a year (open-drums.md gives Chervil 1,617,000). Work out how much wall a year takes and say honestly what this gallery is (a year's, for one Ring, or whatever the sums allow). The bell is hung to swing along the axis.
- **Words:** plates need names. Invent given names in the docs' manner, sparingly, and list them under "Invented here"; letter most plates too small to read.
- **Moving:** the ladder, the bell, people walking slowly, a child running (children run everywhere), the glints passing as the camera moves.
- **Before:** `borage_fountains` (night, lit water). **After:** `borage_fair` (dark, bulbs). A way out that suits: a door at the gallery's end with bulbs beyond it.

### 6. `sloe_horns.js` · `sloeHorns` · `sloe-horns` · Sloe, Hedge Row, a wood drum, light 8.7

- **Card:** *Behind three felt doors* · "I told you Sloe was the quiet drum. It has two hundred million people in it and some of them play the horn. Behind three felt doors is a street that never signed the hush. I heard about it by slate."
- **Where and when:** deck 44 (0.94 g), Friday band night.
- **Light:** charcoal felt and chalk grey on the quiet side; then brass, vermilion and hot lamp orange.
- **Subject:** a street that is as loud as it likes. Forty horn players in the middle of it, a crowd dancing and shouting, stalls calling prices, children shrieking, neighbours leaning out to argue and enjoying it.
- **Reveal:** the quiet side first: a felt-hung corridor, a slate reading LAST QUIET STEP, then three felt doors, each thicker than the last and each with something chalked on it (YOU WERE WARNED. EAR WOOL 0.02. IT IS NOT A FAULT, THEY LIKE IT.), opening one after another as the camera reaches them, with more light and colour through each. Then the street.
- **Physics:** sound runs about 1.8 times as fast in heliox, so any air column gives a note some ten semitones sharp (habitat-design.md), and for the old pitch every horn is 1.8 times as long: Sorrel's flutes are 1.2 m and its biggest organ pipe nearly 18 m (sorrel.md). A trombone's 2.7 m of tube is 4.9 m here and its slide reaches past an arm, so slides are worked with a rod or by a second player (a child running the slide is a good picture). A tuba's 5.5 m is 10 m: coiled twice round the player, or laid along the street on trestles. A straight horn stands five metres with its bell on the paving. Every horn in the street is longer than its player. Drums are the size they are anywhere: a skin does not care what the air is.
- **Words:** shops that shout their names; a complaints box nailed shut; QUIET HOUR 3 TO 4 A.M. (TRY IT).
- **Moving:** slides going in and out, dancers, a conductor, bunting hauled across, walkers.
- **Before:** `sloe_wood` (the silent wood). **After:** `kittiwake_looms` (a night shed). A way out that suits: into the bell of the biggest horn.

### 7. `kittiwake_looms.js` · `kittiwakeLooms` · `kittiwake-looms` · Kittiwake, Gull Row, a maker drum, light 18.9

- **Card:** *The ones who stay down* · "Sleeve cloth is woven on the Low decks, a thousand looms in one shed, every shuttle thrown along the axis so it flies true. The weaver I asked has never been up to the hall. She gets dizzy on a step ladder."
- **Where and when:** deck 27 (0.97 g), the night shift.
- **Light:** slate blue, with a lamp on every loom lighting one strip of cloth in a feather colour, so the shed is a field of coloured strips.
- **Subject:** the Long Shed: a thousand looms under a 3 m ceiling, in ranks that climb the deck's curve until the ceiling hides them (about 130 m: do the sum). Weavers walking their sets of looms. Bolts riding an overhead line to the hoist. A tea trolley. A tally board: BEEN UP: 212. NOT BOTHERED: 1,946. A notice board of the shed's own clubs, none of them flying.
- **Reveal:** begin at one loom, close enough to see the shuttle cross; rise until the ranks show; fly down an aisle to the hoist.
- **Physics:** every loom is set so its shuttle flies along the axis. Thrown round the drum at 12 m/s it would weigh about 14% more one way and 14% less the other (V is about 166 m/s), and over a 2 m shed that is some 2 cm low going spinward and 2 cm high coming back: enough to miss the box. Check it.
- **Moving:** shuttles, heddles rising and falling, cloth creeping onto its beam, bolts on the line, weavers.
- **Before:** `sloe_horns` (hot brass). **After:** `kittiwake_fin_yard` (the swing school, feather grey). A way out that suits: up the hoist with a bolt of cloth.

### 8. `gloaming_tea.js` · `gloamingTea` · `gloaming-tea` · Gloaming, Weather Row, a fair drum, light 28.0

- **Card:** *The tea dance wins* · "Hesk's dusk was at five and so was the tea dance on deck 355, and up there the tea dance wins. At half a g a woman of a hundred and three can be lifted over her partner's head. I saw it done twice."
- **Where and when:** deck 355 (0.53 g), five in the afternoon, while the famous dusk is being painted in the Hollow a few decks up.
- **Light:** ivory, old gold, mint. A ballroom's lamps that have not changed in a century.
- **Subject:** two hundred very old people at a tea dance (Sorrel has one in the Lark Rooms "at 0.55 g", sorrel.md; this is Gloaming's own). A waltz that is half leaping. Lifts. A band of six. Tables along the walls with tea and cake stands, and people sitting one out. A notice: TONIGHT'S DUSK: HESK. (WE SHALL NOT BE GOING.) A door ajar on a corridor where green light is coming from somewhere, and nobody looking at it.
- **Reveal:** a cloakroom corridor, sticks in a rack and a row of outdoor shoes, then double doors and the whole room.
- **Physics:** at 0.53 g a spring that lifts you 0.3 m at home lifts you 0.57 m and keeps you up nearly a second. A leap comes down a little spinward (ashgrove.md: "a hand's width" at a third of a g): work out how much here, and whether a whole floor of dancers creeps round the room through an afternoon. If it does, the caller turns the dance against it and a notice says so. Chandeliers hang plumb. Tea poured from a height bends (eating-out.md).
- **Moving:** couples turning and travelling round the room, the leaps, a lift, the band, a trolley of cakes.
- **Before:** `kittiwake_crosswise` (the flying hall). **After:** `gloaming_rehearsal` (a black room with a model drum in it). A way out that suits: the door ajar.

### 9. `squall_march.js` · `squallMarch` · `squall-march` · Squall, Weather Row, a steady drum, light 28.0

- **Card:** *The other end of the mile* · "Squall votes every year to keep the paddles, by a mile. The other end of the mile is fifty-eight million people, and four thousand of them were in Tern Avenue today asking for flat water. They lose every year and bring sandwiches."
- **Where and when:** deck 150 (0.80 g), an avenue coming out into a six-storey court, the afternoon of the vote.
- **Light:** a court's plain overcast white on slate grey paving; placards in signal yellow and black against the other side's sea blue.
- **Subject:** the yearly march of the Flat Water side down the avenue to the court where the vote is posted. Placards: FLAT WATER. THREE HOURS IS A LOT OF LAKE. MY GRAN SWAM HERE. IT IS NOT THE KAYS. I JUST LIKE IT QUIET. The other side in blue along the terraces: KEEP THE SWELL. SURF OR SULK. A few people carrying one of each. Marshals in sashes, a drum, a table of sandwiches, a child on somebody's shoulders with a very small placard. In the court a board with last year's count: 71 to 29, which is where the fifty-eight million comes from.
- **Reveal:** begin low in the march among placards and legs; rise over the heads until it fills the avenue up the curve; out into the court, where both sides meet under the board.
- **Physics:** there is no wind in a drum, so a banner hangs dead: banners are carried stretched between two poles, and a flag on a staff flies only while its bearer walks. The paddles' sums (wander-year.md, Method): half to one megawatt for three hours a day, against 160 kW of park light a block. Per head that is some fifteen millionths of a kWh a day: so it is not the kays, and a placard says so. Marching spinward everyone weighs a little more (how much, at walking pace on this deck), so the march goes anti: "it is far enough already."
- **Moving:** the march (thousands: the far level of detail is cheap, see ARCHITECTURE.md on people), placards bobbing, flags that fly only on the move, people along the terraces.
- **Before:** `squall_swell` (the lake in swell hour). **After:** `carillon_gloves` (a black and violet theatre). A way out that suits: through the O of a banner.

### 10. `carillon_gloves.js` · `carillonGloves` · `carillon-gloves` · Carillon, Bell Row, a hall drum, light 32.6

- **Card:** *The glove choir* · "Carillon has a choir that makes no sound. Sixty people in white gloves sign the evening's piece, and the clapping is hands held up and shaken. They say it is the one choir on Bell Row that sounds the same in any air."
- **Where and when:** deck 210 (0.72 g), a small theatre hung in felt, evening, in the week of the Passing.
- **Light:** black and deep violet under near-ultraviolet lamps; white gloves and collars glowing; nothing else bright.
- **Subject:** Carillon's signing choir. Sixty people on a raked stage signing the piece the big choirs are sending to Selkie tonight, in four parts a bar apart, so the hands make the round that the voices make (wander-year.md, Day 140). A conductor with one small lamp. Two hundred in the seats, many signing along. At the end, hands up and shaken everywhere.
- **Reveal:** a foyer with a bill (TONIGHT: THE PIECE FOR SELKIE, IN HANDS), a felt curtain, dark, and then the gloves.
- **Physics:** this is the room where the air does not matter, and that is its point: heliox puts every voice ten semitones up, and hands are the same in any air. What the drum does give it is the gap: Selkie is seventeen light-minutes off, so a clock over the stage counts the thirty-three minutes to the answer.
- **Moving:** sixty pairs of gloves (each a small bright shape moved in a vertex shader of your own: a part's hands move as one, the four parts a phrase apart), the conductor's lamp, the audience's hands, the clock.
- **Before:** `squall_march` (overcast white, placards). **After:** `carillon_peal` (a bronze bell tower). A way out that suits: into the conductor's lamp.

### 11. `dulse_windows.js` · `dulseWindows` · `dulse-windows` · Dulse, Kelp Row, a hall drum, light 36.9

- **Card:** *Sixty windows at supper* · "Abelone's flat looks onto a court of sixty windows, and at supper nobody draws a curtain. I counted four tables of noodles. The rest was dumplings, a man eating toast standing up, and a row about a trombone."
- **Where and when:** a court through decks 90 to 95 (0.88 g), supper time, the court's own lamps down to night. Flats on a court's terraces are the only homes with windows (ashgrove.md, The flat).
- **Light:** navy, with sixty windows each its own colour of lamp (amber, a green shade, rose, bare white, the blue of a screen, the pink of a grow lamp), like a wall of stained glass.
- **Subject:** a wall of lit rooms, each with its own life in it. Four tables of noodles, and then everything else: six people folding dumplings; a man eating toast standing up; two people rowing about a trombone, which is nearly five metres long in this air and has its bell out of the window; a child at homework; an old woman and a tomato vine under a grow lamp; someone asleep in a chair; twenty people in a room for six; a room half painted; one flat dark, with a black thread tied to its door handle (ashgrove.md: going dark); a kitchen full of steam; two at a board game. Model a dozen or so rooms in full where the camera passes close, and the rest as lit boxes with a figure or two.
- **Reveal:** begin inside one room over a bowl; go out by its window and keep going back until the whole wall shows; drift up and along the face close to chosen windows; cross the court.
- **Physics:** what falls from the top terrace (20 m at 0.88 g, about 2.15 s) lands some 1.6 m anti of plumb, so the planting trough on the anti side of every terrace is full of other people's pegs and spoons, and a line of found things is pegged up under a card: FOUND IN THE ANTI TROUGH. Steam from a kitchen window rises and leans spinward as it climbs. Check both.
- **Moving:** people in their rooms, steam, a screen's flicker, a spoon falling the long way, walkers on the terraces.
- **Before:** `dulse_kelp` (green-gold glass in the Keel). **After:** `madder_gardens` (a Hollow by day). A way out that suits: in at one lit window.

### 12. `madder_wash.js` · `madderWash` · `madder-wash` · Madder, Pigment Row, a counted drum, newly open, light 33.1

- **Card:** *The price drops at one* · "At one in the morning the kays are cheapest, so three hundred people stand in the wash house with a thumb on the button, watching the board. Then every drum in the room starts at once. The whites here come out pink."
- **Where and when:** deck 22 (0.97 g), a Low-deck wash house, from a little before one in the morning. Energy costs "most at lamp-noon and least in the lamp-night" (economy.md), and Ashgrove sets its laundry for 01:00 "when kWh are cheapest" (ashgrove.md).
- **Light:** tube-lamp white on mint and cream tile, a little steam, and washing in every pink there is.
- **Subject:** three hundred machines in ranks up the curve of the floor, round glass doors, a price board over them counting down to the night rate. People standing each with a thumb over a button. About a third of the way into the flight the board turns over and every drum starts at once. The one o'clock people: night crews coming off, people who cannot sleep, a card game on a folding table, someone asleep on a bench beside a slate: WAKE ME AT SPIN. A line overhead carries sheets off to be dried. This is a low wide room: do not build a tall well hung with cloth (Madder's dye court is that picture already).
- **Reveal:** begin on the board's figures and one thumb; draw back down the rank; at one o'clock everything starts; then along the ranks as they climb.
- **Physics:** every machine stands with its drum's axle along the big drum's axis. A wheel spinning at 1,200 turns a minute and carried round once in 110 s with its axle crosswise is twisted by its own gyroscopic couple (the wheel's moment of inertia x its spin x 0.0572): work it out for a drum of washing, and say what it comes to in terms a person would feel. "They say a machine set crosswise walks." The whites come out pink because this is Pigment Row and nothing here was ever only white.
- **Moving:** the board, three hundred drums spinning behind glass, sheets on the line, steam, people.
- **Before:** `madder_cradle` (reds, a dye court). **After:** `ochre_chart` (a Hollow, its front wall a colour chart). A way out that suits: in at a machine's round door.

## What the first six rooms of this round got wrong on their first pass

- **No ceiling.** Three rooms left everything overhead flat black or dark blue, and the place read as outdoors at night. There is no outdoors in a drum. Every room has a ceiling the viewer can see: ribs, pipes, lamp panels, patched paint, and the light of whatever is bright in the room thrown up onto it.
- **People built by hand.** One room modelled its main figures from boxes and they looked like nothing else in the piece. Use the kit's people (`deck.people`, `crowd()`), who have faces and hands and stand being looked at from two metres, and show what they hold.
- **The subject kept at a distance.** Two rooms had the thing the card is about (a band, a game of boules) as specks at the far end for the whole flight. Bring the camera to head height and go past it close, once, for several seconds.
- **Everybody the same.** Rings of people all facing one way with one mood. Put the particular people in by hand where the camera passes: the one asleep, the one complaining, the one who came for something else.
- **Too empty for the sums.** A hall that takes 492 names a day is never quiet. Work out how many people the place would really hold at that hour and put them in.
- **One colour.** A palette is a key, not a wash: let things keep their own colours under the room's light.
- **Test runs left in the background.** Run `shot.mjs` and `gaze.mjs` in the foreground and read what they print. A builder who waited for a background run stopped for forty minutes.

And what turned up in the second six, and afterwards:

- **A dead second between two good pictures.** Shots every four seconds stepped over a second and a half of blank dark wall on the way to one room's exit, and over a black corner in another. `python tools/dull.py --file <your_file>` takes a picture every second and lists the ones with little in them: run it before you report. Turning the camera away was worse than the wall (the view whipped), so the cure was to put something on the wall: stair windows with people on the stairs, a painted notice, a latecomer standing in the wings.
- **A mend that broke another view.** A board made three times larger so it could be read from the aisle became a black rectangle across the house when seen from behind. After any change, look again at every stretch of the flight that can see the thing you changed, from every side.
- **A room of coloured boxes.** Rooms seen through windows were first four walls in one bright colour with a figure in each. Walls are cream and old white; the colour comes from the lamp and falls off into the corners; and a room wants twenty or thirty things in it that say who lives there.
- **The moment the card is about passed unseen.** One o'clock struck in the wash house and the picture did not change. If the card turns on an instant, be looking down the whole room when it comes, and let it show in lamps, in windows and in what three hundred people do next.
- **One view held too long.** Twenty seconds down one aisle, or over one crowd from one height, is one picture however good. Turn off into a cross alley, come down to head height among the people, read what is pinned up.
- **The kit's figures can pose their arms.** `borage_names.js` poses them at shoulder and elbow and `carillon_gloves.js` bends arms and fingers in its own vertex shader. Do not add a second pair of arms.

## How to work

As in `brief-rooms.md`, "How to work", every line of it: one file; pieces of no more than about 250 lines to a tool call; LF line endings; scripts in files under `out/<your_file>/`, never pasted into the shell; `shot.mjs` every four seconds and read every picture; `gaze.mjs` for how fast the view turns; `python tools/build.py --file src/worlds/<your_file>.js` clean; a contact sheet at `out/<your_file>/sheet.png`; a live run through your own opening; no build step over 40 ms; a report at `out/<your_file>/report.txt`.

- The dev server is already running on port 5210. Do not start another and do not stop it.
- Do not use git. Do not edit `src/worlds/index.js` or any shared file: `dev.html?file=<your_file>` and `shot.mjs --file <your_file>` fly a file that is not yet in the list.
- Six builders share the machine. Frame rates read low while others test: report triangles and draw calls, and say when you measured.
- The card's words and every word on a sign are read by the viewer and checked by `build.py`: no dashes of any kind, no exclamation marks, British spelling.
