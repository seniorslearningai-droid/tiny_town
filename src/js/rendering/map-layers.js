// Map layers read the current simulation. Keep the score before the 100-point
// gameplay cap so overlap between service areas remains visible.
const serviceViews = ['fun', 'edu', 'police', 'fire', 'health'];
const mapScores = Object.fromEntries(
  [...serviceViews, 'lval', 'cong'].map((key) => [key, new Float32Array(N)])
);
let hasMonthlyMapData = false;
const landColors = ['#70359c', '#ca5070', '#ffab52', '#ffea83', '#72df91', '#12b4b2', '#1261b6'];
const riskColors = ['#a3e4d5', '#fff19a', '#ffac42', '#fe603e', '#cb1958', '#720d60'];
const coverageColors = ['#e33552', '#ff973f', '#ffe586', '#92e68c', '#0eb889', '#1aadd9', '#4644b6'];
const utilityStates = [
  ['Both supplied', '#2bd391'],
  ['No power', '#ffb526'],
  ['No water', '#ea72e4'],
  ['Neither', '#ff354b'],
  ['Powered site', '#61bdf6'],
];
function utilityState(i) {
  if (kind[i] === 3 && !aban[i] && !charred[i]) return (pow[i] ? 0 : 1) + (wat[i] ? 0 : 2);
  // Civic facilities and districts track power at the building level.
  if (kind[i] === 4 && blds[bid[i]]) return blds[bid[i]].pow === false ? 1 : 4;
  if (kind[i] === 5 && PCOMP[PCI[i]]) return pz[i] === 8 || PCOMP[PCI[i]].pw ? 4 : 1;
  return -1;
}
function mappedTile(key, i) {
  if (key === 'cong') return kind[i] === 1;
  if (key === 'crime') return kind[i] === 3 && lv[i] > 0;
  if (key === 'util') return utilityState(i) >= 0;
  return !ter[i] && kind[i] !== 1 && kind[i] !== 2;
}
function mapScale(key, values) {
  const percentile = (p) => values[Math.floor(p * (values.length - 1))] ?? 0;
  if (key === 'lval') {
    // Trim outliers while preserving a meaningful range for uniform cities.
    const low = percentile(0.05),
      high = percentile(0.95);
    const width = Math.max(18, Math.ceil((high - low) / 6) * 6),
      start = Math.round((low + high - width) / 2);
    return { colors: landColors, stops: landColors.map((_, i) => start + (i * width) / 6) };
  }
  if (serviceViews.includes(key)) {
    const peak = Math.max(150, Math.ceil(percentile(0.95) / 20) * 20);
    return { colors: coverageColors, stops: [0, 25, 50, 75, 100, (100 + peak) / 2, peak] };
  }
  if (key === 'cong')
    return {
      colors: ['#51dba6', '#c8ec70', '#ffe454', '#ff972b', '#fb414d', '#ce167c', '#631273'],
      stops: [
        0,
        50,
        80,
        100,
        150,
        Math.max(200, Math.ceil(percentile(0.75) / 50) * 50),
        Math.max(250, Math.ceil(percentile(0.75) / 50) * 50 + 50, Math.ceil(percentile(0.95) / 50) * 50),
      ],
    };
  return { colors: riskColors, stops: [0, 10, 25, 40, 70, 100] };
}
function makeMapPalette({ colors, stops }) {
  const rgb = colors.map((hex) =>
    hex
      .slice(1)
      .match(/../g)
      .map((c) => parseInt(c, 16))
  );
  const palette = [];
  for (let j = 1; j < rgb.length; j++)
    for (let step = 0; step < 32; step++) {
      const mix = rgb[j].map((v, k) => Math.round(rgb[j - 1][k] + ((v - rgb[j - 1][k]) * step) / 32));
      palette.push('rgb(' + mix.join(',') + ')');
    }
  palette.push(colors.at(-1));
  return (value) => {
    for (let j = 1; j < stops.length; j++)
      if (value <= stops[j]) {
        const f = clamp((value - stops[j - 1]) / (stops[j] - stops[j - 1]), 0, 1);
        return palette[Math.round((j - 1 + f) * 32)];
      }
    return palette.at(-1);
  };
}
function buildMapLayer(key) {
  const utility = key === 'util',
    traffic = key === 'cong',
    service = serviceViews.includes(key);
  const scores = utility ? Int8Array.from(kind, (_, i) => utilityState(i)) : mapScores[key] || M[key];
  const tiles = [],
    samples = [];
  const waiting = (traffic || key === 'crime') && !hasMonthlyMapData;
  if (!waiting)
    for (let i = 0; i < N; i++) {
      if (!mappedTile(key, i)) continue;
      tiles.push(i);
      if (utility || traffic || kind[i] === 3) samples.push(i);
    }
  const ranked = (samples.length ? samples : tiles.slice()).sort((a, b) => scores[a] - scores[b]);
  const values = ranked.map((i) => scores[i]);
  const scale = utility ? null : mapScale(key, values);
  const color = utility ? (v) => utilityStates[v][1] : makeMapPalette(scale);
  const paint = new Array(N);
  for (const i of tiles) paint[i] = color(scores[i]);
  let summary,
    targets = ranked,
    action;
  const count = (fn) => values.filter(fn).length.toLocaleString('en-US');
  if (waiting) summary = 'Press play for one month to collect data.';
  else if (!values.length)
    summary = traffic ? 'No roads yet.' : key === 'crime' ? 'No developed zones yet.' : 'No matching tiles.';
  else if (utility) {
    targets = ranked.filter((i) => scores[i] > 0 && scores[i] < 4).reverse();
    summary = targets.length
      ? targets.length.toLocaleString('en-US') + ' tiles missing service'
      : 'All mapped sites supplied';
    action = 'Find outage';
  } else if (key === 'lval') {
    summary = 'Land score before the 100-point cap';
    action = 'Find low';
  } else if (service) {
    summary = count((v) => v < 50) + ' ' + (samples.length ? 'zoned' : 'land') + ' tiles below 50';
    action = 'Find gaps';
    targets = ranked.filter((i) => scores[i] < 50);
  } else {
    const limit = traffic ? 100 : 40;
    summary = traffic
      ? count((v) => v > 100) + ' road tiles over capacity'
      : count((v) => v > limit) + ' ' + (samples.length ? 'zoned' : 'land') + ' tiles above ' + limit;
    targets = ranked.filter((i) => scores[i] > 0).reverse();
    action = traffic ? 'Busiest roads' : 'Find highest';
  }
  return { key, paint, scale, scores, summary, action, targets, revision: WV, month: st.month };
}
const mapLegend = $('#mapLegend'),
  mapReading = $('#mapReading');
let lastSearchHigh = false,
  hideLineMap = false;
let activeLayer = null,
  mapFocus = -1;
function mapTileLabel(layer, i) {
  if (!layer.paint[i]) return '';
  const { key, scores } = layer;
  if (key === 'util') return utilityStates[scores[i]][0];
  const n = Math.round(scores[i]);
  if (key === 'cong') return n + '% of road capacity';
  const actual = Math.round(M[key][i]);
  if (key === 'lval') return 'Value ' + actual + '/100 · score ' + n;
  if (serviceViews.includes(key) && n > 100) return '100/100 · ' + n + ' combined';
  return actual + '/100';
}
function moveMapFocus(high) {
  const { targets } = activeLayer;
  if (!targets.length) return;
  const step = high ? -1 : 1;
  let pos = high === lastSearchHigh ? targets.indexOf(mapFocus) : -1;
  lastSearchHigh = high;
  const first = pos < 0;
  if (first) pos = high ? targets.length : -1;
  // Skip adjacent squares of the same block on repeat clicks.
  for (let n = 1; n <= targets.length; n++) {
    const i = targets[(pos + step * n + targets.length) % targets.length];
    if (
      first ||
      Math.hypot((i % COLS) - (mapFocus % COLS), Math.floor(i / COLS) - Math.floor(mapFocus / COLS)) >= 5 ||
      n === targets.length
    ) {
      mapFocus = i;
      closeInspect();
      goTile(i);
      hover = null;
      break;
    }
  }
}
function updateMapLegend(layer) {
  const { key, scale, targets, action } = layer;
  $('#mapTitle').textContent = OV.find(([k]) => k === key)[1];
  const bar = $('#mapScale');
  bar.replaceChildren();
  if (scale) {
    const ticks = document.createElement('div');
    ticks.className = 'mapTicks';
    const gradient = document.createElement('div');
    gradient.className = 'mapGradient';
    gradient.style.background = 'linear-gradient(to right,' + scale.colors.join(',') + ')';
    for (const value of scale.stops) {
      const label = document.createElement('span');
      label.textContent = value + (key === 'cong' ? '%' : '');
      ticks.append(label);
    }
    bar.append(gradient, ticks);
  } else {
    const labels = document.createElement('div');
    labels.className = 'mapStates';
    for (const [name, color] of utilityStates) {
      const item = document.createElement('span');
      item.style.setProperty('--swatch', color);
      item.textContent = name;
      labels.append(item);
    }
    bar.append(labels);
  }
  $('#mapFind').hidden = !action || !targets.length;
  $('#mapFind').textContent = action || '';
  $('#mapHigh').hidden = key !== 'lval' || !targets.length;
  $('#mapCaption').textContent =
    key === 'lval'
      ? 'Low → High · city scale'
      : key === 'cong'
        ? 'Road load'
        : key === 'util'
          ? ''
          : 'Low → High';
  if (serviceViews.includes(key)) $('#mapCaption').textContent = '100+ overlap';
}
$('#mapFind').onclick = () => moveMapFocus(false);
$('#mapHigh').onclick = () => moveMapFocus(true);
$('#mapNormal').onclick = () => $('#ovl [data-ov="none"]').click();
function selectedMapView() {
  if (tool !== 'pline') hideLineMap = false;
  return ov === 'none' && tool === 'pline' && !hideLineMap ? 'util' : ov;
}
function landFactors(i) {
  const parts = lvParts(i)
    .slice(1)
    .filter(([, v]) => Math.abs(v) >= 1);
  const best = parts.filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])[0];
  const worst = parts.filter(([, v]) => v < 0).sort((a, b) => a[1] - b[1])[0];
  return [best, worst]
    .filter(Boolean)
    .map(([name, v]) => name + ' ' + (v > 0 ? '+' : '') + Math.round(v))
    .join(' · ');
}
function drawMapLayer(c, key) {
  if (key === 'none') {
    if (activeLayer) {
      mapLegend.hidden = true;
      activeLayer = null;
      mapFocus = -1;
    }
    return;
  }
  if (
    !activeLayer ||
    activeLayer.key !== key ||
    activeLayer.revision !== WV ||
    activeLayer.month !== st.month
  ) {
    if (activeLayer?.key !== key) mapFocus = -1;
    activeLayer = buildMapLayer(key);
    if (!activeLayer.targets.includes(mapFocus)) mapFocus = -1;
    updateMapLegend(activeLayer);
  }
  const { paint, summary } = activeLayer;
  const hidden = insp >= 0 || !!HINT;
  if (mapLegend.hidden !== hidden) mapLegend.hidden = hidden;
  const hovered = hover ? T(hover.x, hover.y) : -1;
  const selected = paint[hovered] ? hovered : mapFocus;
  const reading = mapTileLabel(activeLayer, selected) || summary;
  if (activeLayer.readingTile !== selected) {
    activeLayer.readingTile = selected;
    $('#mapFactors').textContent = key === 'lval' && selected >= 0 ? landFactors(selected) : '';
  }
  if (mapReading.textContent !== reading) mapReading.textContent = reading;
  c.save();
  setM(c, SCR);
  c.fillStyle = 'rgba(13,27,45,.38)';
  c.fillRect(0, 0, W, H);
  let previous = null;
  for (const i of tilesByDepth()) {
    if (!VIS[i] || !paint[i]) continue;
    const matrix = tileG(i);
    if (previous !== matrix) {
      setM(c, matrix);
      previous = matrix;
    }
    c.globalAlpha = kind[i] === 0 ? 0.63 : 0.85;
    c.fillStyle = paint[i];
    c.fillRect((i % COLS) * S, Math.floor(i / COLS) * S, S + 0.4, S + 0.4);
  }
  c.globalAlpha = 1;
  for (const i of [mapFocus, hovered]) {
    if (i < 0 || !paint[i]) continue;
    setM(c, tileG(i));
    const x = (i % COLS) * S,
      y = Math.floor(i / COLS) * S;
    c.lineWidth = 4;
    c.strokeStyle = '#182335';
    c.strokeRect(x, y, S, S);
    c.lineWidth = 2;
    c.strokeStyle = '#fff';
    c.strokeRect(x, y, S, S);
  }
  c.restore();
  setM(c, VG);
}
