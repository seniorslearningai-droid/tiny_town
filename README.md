# Tinytown

A small, friendly city builder in a single web page. Paint zones, lay roads and watch the town grow.

## Play

Double-click `index.html` to open it in your browser. Nothing to install.

## Saving

Your current city saves itself automatically in the browser.

Open **Cities → Download file** for a JSON copy of the current city, including its recorded history. Use **Cities → Open file** to load a copy. Browser storage is shared between cities and can fill up. If saving fails, download the city before switching or reloading. Clearing browser data removes local saves.

### Diagnosing a city

The Cities dialog shows when recording began and how many reports and events are in the file. New cities record from January 1900. Older saves start with an opening snapshot when first loaded by a history-aware version. A restart starts a new history. The game never discards reports by age or replaces them with annual summaries.

In the JSON, `st.history` contains two tables. Pair each row in `months` with `monthlyColumns`, and each row in `events` with `eventColumns`. Month 0 is January 1900. Tile IDs are zero-based, with `x = id % cols` and `y = floor(id / cols)`. The history describes decisions and outcomes. It does not store a complete map for every month.

- Each monthly report includes the closing balance, income and costs by category, loan payments, tax response, population, jobs, demand, services, utilities and new vacancies by primary cause. Demand runs from −1 to 1. The debt counter resets to six when the bankruptcy prompt grants another six months.
- The event log records edits by tool and affected tiles, undo and redo by zero-based event index, tax changes, loans, grants, money cheats, fires and city news. Events after the last report include decisions made while paused.
- To reconcile cash, start with the previous closing balance or `openingBalance`. Add `operatingNet` and signed `cashChange` values since the previous report through the current report’s cumulative `eventCount`. Grants are already included in those events. Loan payments are already included in expenses. Reports round to cents. Opening loans are pairs of remaining months and monthly payment in dollars.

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
