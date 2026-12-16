# Tinytown

A small, friendly city builder in a single web page. Paint zones, lay roads and watch the town grow.

## Play

Double-click `index.html` to open it in your browser. Nothing to install.

## Saving

Your current city saves itself automatically in the browser.

Click **💾 Save** to keep named cities in the browser too. Use **Download file** to save a copy of your city to your computer (it goes to Downloads), and **Open file** to load one back. Download a file now and then: clearing your browser's data would wipe cities kept only in the browser.

## Changing the game

The game you play is `index.html`, one file with everything in it. It is built from the pieces in `src/`, so edit those, never `index.html` itself:

| File | What's in it |
|---|---|
| `src/page.html` | the page: header, menus, dialogs, version label |
| `src/style.css` | how the page looks |
| `src/js/01-core.js` | map size, building list, terrain, starting a fresh city |
| `src/js/02-simulation.js` | growth, demand, utilities, happiness, money, events |
| `src/js/03-ui.js` | advisor, panels, tools, painting and placing |
| `src/js/04-view-and-input.js` | camera, zoom, rotate, mouse and keys, drawing basics |
| `src/js/05-building-parts.js` | shared building pieces: walls, roofs, doors, houses, shops |
| `src/js/06-building-styles.js` | apartments, shopfronts, factories, clean-tech works |
| `src/js/07-zones.js` | university, zoo, theme park, casino, stadium, utility zones |
| `src/js/08-airport-seaport.js` | airport, seaport, planes, ships, helicopters |
| `src/js/09-details-and-parks.js` | trees, people, pets, sports grounds, parks |
| `src/js/10-lots-and-buildings.js` | big lots, estates, civic buildings, everyday life details |
| `src/js/11-world-drawing.js` | drawing the whole city each frame, the Look panel |
| `src/js/12-save-and-start.js` | game speed, saving, loading, new city |

The scripts share one scope. Add each JavaScript file under `src/js/` to `src/scripts.txt` in execution order. The build checks nested directories and parses the combined script before writing the page.

After editing, rebuild with [Node.js](https://nodejs.org):

```
node build.js
```

`node build.js --check` tells you whether `index.html` is up to date with `src/`.
