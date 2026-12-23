# North Pole Detective

A pixel-style browser-game prototype based on Mady's North Pole detective story.

## Run it

No build step and no dependencies.

- Open `index.html` directly, or
- Serve the folder with any static web server.
- GitHub Pages works as-is.

## Controls

- Move: arrow keys or WASD
- Interact: Space or E
- Mobile/tablet: on-screen D-pad + ACT button below the game (beside it in landscape), or tap anywhere to walk there. Tap a building to walk in; tap a clue, Cupcake or Santa to walk over and act.
- Phones zoom in and follow the detective.
- Use BAG and CHART buttons for clues and suspect elimination

## Current prototype

The prototype includes:

- Explorable pixel-art North Pole village with solid buildings
- Enterable interiors (walk up into a door; walk onto the EXIT mat to leave):
  - Stable: hay bales, feed trough, 8 named reindeer chambers + 2 baby chambers, reindeer gumdrop-and-bell collars
  - Library: shelves of Christmas/magic books floating into elves' hands
  - Bedchamber: two rows of elf beds + big Santa and Mrs. Claus beds
  - Lockers: red/green/white lockers, some open with spare elf clothing
- Magical snow floats characters outdoors; gingerbread tiles stop the floating indoors
- Sparkles over the doors of buildings that still hide a clue
- Save state in localStorage (PLAY AGAIN clears it)
- Snowman detective and Pivot
- Cupcake Jingles opening conversation
- Scarlet Sugarplum's suspicious reindeer-shepherd story
- Four clue locations
- Pivot's trap scan: a trip wire inside the stable that only shows when Pivot is close, and blocks the path so you go around it
- Detective bag
- Five-suspect chart
- Highlighter / NOT THE CULPRIT mechanic
- Evidence table with Santa
- Scarlet Sugarplum culprit reveal
- Christmas-saved ending

## Canon / design notes

Mady is the creative director. Treat the game as an iterative prototype and preserve her decisions.

### Detective
Snowman detective; tan outfit and hat; red/green/white scarf; dark-brown boots; magnifying glass; bag; highlighter.

### Pivot
Small fluffy Goldendoodle with a bell collar. The collar secretly scans traps that only Pivot can see, including buried or nearly invisible trip wires/yarn. Pivot barks toward danger, wags, points a paw, and can safely fetch clues.

### World
Magical nighttime North Pole with blue/pink/green aurora-like swirls and falling snow. Magical snow makes living characters, reindeer, and sleigh float about one inch. Gingerbread indoor tiles stop the floating. Candy/gingerbread construction is stale and indestructible. Gumdrop paths have Nerds edging and pretzel/licorice railings.

### Reindeer
Peppermint Pudding; Bingles the Jingles; Moonbeam Marshmallow; Sickle Moon; Cupcake Comet; Twizzle Taffy; Toffee Tumble; Icing Lacing. Their gumdrop-and-bell collars whisper their words.

### Mystery
Five suspects:
1. Cupcake Jingles
2. Gumdrop Silver Bell
3. Bonbon Sticky Ribbon
4. Marshmallow Ladrizzle
5. Scarlet Sugarplum

Scarlet Sugarplum is the culprit. Keep this secret from players until the reveal.

Four evidence categories:
- green hat
- shoe with no bell
- green fabric
- yellow hair

Prototype mapping:
- Reindeer stable → green hat
- Bedchamber → shoe with no bell
- Library → green fabric
- Lockers → yellow hair

This mapping came from the original story notes and can be changed when Mady reviews it.

## Suggested next steps for Claude

Keep this dependency-free unless there is a strong reason to add a framework.

Done: interior scenes (stable, library, bedchamber, lockers), save state, wall collision.

Mady's December 22 edits (done):
- Reindeer collars whisper a hint toward a clue the detective still needs (SPACE / ACT next to a stall).
- STAMP THE CULPRIT stays locked until all four other elves are marked NOT THE CULPRIT on the chart.
- Santa's Workshop is open to explore (presents, workbenches, elves). No mystery clue inside.
- Christmas trees have collision; the detective and Pivot walk around them.
- Elf break area east of the buildings: picnic blanket, baskets of food, and the North Pole basketball court
  (snowy ground, blue-dyed-snow markings, pretzel-stick poles, gummy candy rims, licorice nets, two-gumdrop ball you can push).
- Gentle drifting snow across the whole outdoor village.
- Pixel icicles under every gingerbread roof.


Mady's December 23 update (stars, done):
- Each door asks a story addition or subtraction problem (answers 0 to 100). Solving it opens the room and earns one golden star; wrong answers give a hint, and Go back leaves without a star.
- Christmas Kitchen at the east end of the village: baking table, microwave, oven, Pivot's treats, and a secret passage to Santa's Workshop.
- Star shop: a doggy donut for Pivot (1 star) and decorations for the big village tree (2 stars each, once each). Regular food is free.
- Saved progress includes stars and tree decorations; resuming a saved room does not award a second star.

Next:
6. Add questioning igloos and branching suspect conversations.
7. Add proper sprite sheets and pixel animations while preserving the existing game logic.
8. Add sound effects/music using original or appropriately licensed assets only.
9. Improve clue ordering, accessibility, and mobile controls.

## Hosting

Live at https://francesmcnally.com/northpole-detective/ (a copy in the `northpole-detective/` folder of the portfolio repo). After changing the game here, copy index.html, game.js and style.css into that folder too.
Also served at https://mcnallyfrances.github.io/northpole-detective/.

## Hosting on GitHub Pages

For a repository named `northpole-detective`, place these files at the repository root. In GitHub, enable Pages for the main branch/root folder. No compile step is needed.

## December 23 complete update (current version)

The complete build replaces the earlier five-suspect rules. Current canon:
- Fifteen elf suspects; a different culprit each new case, with evidence generated to match. Find four clues, mark the fourteen innocent elves, then Santa's stamp unlocks. New Case keeps stars, purchases and creations.
- Each correct doorway maths puzzle gives two golden stars (second-grade addition and subtraction, hints, unlimited retries). Mall buildings cost six stars each.
- Las Luces Christmas mall (Elf Outfits, Tree Treasures, Guest House, Ice Rink, Lost & Found, Grocery, Sleigh & Skate, Aurora Tower; Igloo Yard and Candy Garden are free), rooftop lights on the music's beat, dancing elves.
- Christmas Kitchen with baking, Mimi's Meatballs, Pivot's treats and the secret passage.
- Donut river, Oreo road with gingerbread cars, block igloo building, candy-cane gardening.
- Snow park: Snowbell giant piano with song recording, Candy Mountain sledding, marshmallow trampoline.
- Swirling pink and blue sky, twinkling stars, gentle snow, background music after the first tap, speech bubbles, softer indoor floors.

Added while deploying:
- Pivot redrawn as a fluffy golden teddy-bear Goldendoodle (same collar and bell).
- Village strip under the game: shows where you are and taps to travel to Village, Kitchen, River, Mall or Snow park.
- An arrow at the screen edge points to the next mystery step (Cupcake, a clue building, or Santa) when it is off screen.
- Tablets held sideways: the game fits the screen height and the arrows and ACT sit in the game's lower corners.
- Map stop for Santa's Workshop no longer lands inside the big tree.
- File links carry a version (?v=) so browsers load the newest files.
