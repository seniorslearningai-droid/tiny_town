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
| `src/js/core/` | Map sizing, definitions, city state and terrain |
| `src/js/persistence/` | Save encoding, validation, loading and browser storage |
| `src/js/simulation/` | Monthly update, demand, finances, fires, development and infrastructure |
| `src/js/rendering/` | Camera, drawing helpers, terrain, world, cache and previews |
| `src/js/buildings/` | Building drawing, residential, commercial, industrial and civic styles |
| `src/js/zones/` | District layout and drawing, utilities, attractions, ports and vehicles |
| `src/js/ui/` | Tools, input, placement, inspector, advisor and city dialogs |
| `src/js/startup.js` | Initial city selection and game startup |

The scripts share one scope. Add each JavaScript file under `src/js/` to `src/scripts.txt` in execution order. The build checks nested directories and parses the combined script before writing the page.

After editing, rebuild with [Node.js](https://nodejs.org):

```
node build.js
```

`node build.js --check` tells you whether `index.html` is up to date with `src/`.

Rendering starts in `rendering/frame.js`. The map and inspector use `depth-order.js` for footprints and `draw-queue.js` for raised objects. The cache and preview save and restore their drawing state through `rendering/state.js`. Zoom thresholds live in `rendering/detail-levels.js`.
