{
  fresh();
  ter.fill(0);
  elev.fill(0);
  hillsPrep();
  tree.fill(0);
  const a = T(2, 2),
    b = T(12, 12),
    road = T(4, 4);
  for (const i of [a, b]) {
    kind[i] = 3;
    zt[i] = lv[i] = 1;
  }
  kind[road] = 1;
  fit();
  init();
  closeInspect();
  const g = document.createElement('canvas').getContext('2d');
  const view = (key) => {
    document.querySelector('[data-ov="' + key + '"]').click();
    drawMapLayer(g, selectedMapView());
  };
  view('crime');
  check(activeLayer.summary.includes('Press play'), 'No invented crime data after loading');
  hasMonthlyMapData = true;
  mapScores.lval[a] = 102;
  mapScores.lval[b] = 121;
  M.lval[a] = M.lval[b] = 100;
  mapScores.cong[road] = 245;
  M.crime[a] = 72;
  pow[a] = 1;
  wat[a] = 0;
  pow[b] = 0;
  wat[b] = 1;
  for (const [key] of OV.slice(1)) {
    view(key);
    check(!mapLegend.hidden && activeLayer.key === key, 'Map layer ' + key);
    check(activeLayer.paint[key === 'cong' ? road : a], 'Color for ' + key);
  }
  view('lval');
  check(activeLayer.paint[a] !== activeLayer.paint[b], 'Distinct colors above cap');
  $('#mapFind').click();
  check(mapFocus === a, 'Find low');
  $('#mapHigh').click();
  check(mapFocus === b, 'Find high');
  hover = { x: 2, y: 2 };
  drawMapLayer(g, 'lval');
  check(mapReading.textContent.includes('102'), 'Uncapped score');
  view('util');
  check(
    mapTileLabel(activeLayer, a) === 'No water' && mapTileLabel(activeLayer, b) === 'No power',
    'Separate outages'
  );
  view('cong');
  check(!activeLayer.paint[a] && mapTileLabel(activeLayer, road).includes('245%'), 'Road load');
  view('crime');
  check(!activeLayer.paint[road] && activeLayer.targets[0] === a, 'Crime focus');
  view('none');
  check(mapLegend.hidden, 'Return to normal');
  hover = null;
}
