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

### Common changes

- For a new building, start with the definition in `core/catalog.js`. Add its drawing function in the relevant building or zone file, register it in `buildings/dispatch.js` and check the catalog rendering test.
- For a utility, keep production and costs in `simulation/utility-zones.js` and consumption in `simulation/utilities.js`. District layouts select the modules in `zones/utility-layout.js`. Power, Water and Waste each have their own drawing file.
- For a new map layer, allocate it in `core/state.js`. Update PKEYS, validation limits, snapshot encoding and any special expansion defaults in `persistence/codec.js`. Restore it in `persistence/load.js`. Test old cities without the layer and new cities with it.
- For decorative detail, use `showCloseDetail()` for three-dimensional views. Keep any minimum screen-size checks for the specific feature. Exercise zoom, flat view and previews.

### Development checks

Use Node.js 22 or later and Chrome. Set the CHROME environment variable to the browser executable if it is outside the default location. Tests run in disposable profiles with synthetic cities.

```
node build.js
node build.js --check
node tests/build.js
node tests/run.js
node tests/run.js --compare
```

The optional comparison requires Git history containing 458677e. It renders that build in the same browser and compares pixel checksums and simulation results. Use the ordinary tests alone for intentional gameplay or graphics changes that differ from this reference.

Format JavaScript with Prettier 3.10.3 and the checked-in configuration. Rebuild after formatting. No formatter or package install is needed to play or build the game.

Use `node tests/run.js --compare --benchmark` for a timed run. This uses a dense synthetic city, a 640 × 440 canvas at 48 pixels per tile, six warmup draws and forty measured draws per build. It reports median and 95th percentile times including a pixel readback. Headless timings vary with machine load and do not measure interactive frame rate. The tests also reopen the unmodified offline build after saving a named city.
