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
- Mobile/tablet: on-screen D-pad + ACT button
- Use BAG and CHART buttons for clues and suspect elimination

## Current prototype

The prototype includes:

- Explorable pixel-art North Pole village
- Snowman detective and Pivot
- Cupcake Jingles opening conversation
- Scarlet Sugarplum's suspicious reindeer-shepherd story
- Four clue locations
- Pivot's trap scan near the stable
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

1. Split the single village into proper enterable interior scenes.
2. Add the stable: hay, 8 occupied reindeer chambers + 2 baby chambers.
3. Add the library: Christmas/magic books floating into elves' hands.
4. Add the bedchamber: rows of elf beds + large Santa/Mrs. Claus beds.
5. Add red/green/white lockers with spare elf clothing.
6. Add questioning igloos and branching suspect conversations.
7. Add proper sprite sheets and pixel animations while preserving the existing game logic.
8. Add sound effects/music using original or appropriately licensed assets only.
9. Add save state/localStorage.
10. Improve collision, entrances, clue ordering, accessibility, and mobile controls.

## Hosting on GitHub Pages

For a repository named `northpole-detective`, place these files at the repository root. In GitHub, enable Pages for the main branch/root folder. No compile step is needed.
