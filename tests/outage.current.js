{
  fresh();
  st.name = 'Outage test';
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  hillsPrep();
  const sites = new Map();
  for (let x = 5; x < COLS - 2 && sites.size < 5; x += 3) {
    const a = T(x, 10),
      deadline = outageLimit(a);
    check(deadline >= 4 && deadline <= 8, 'Outage deadline in range');
    if (sites.has(deadline)) continue;
    sites.set(deadline, a);
    lw[a] = 2;
    for (const i of [a, a + 1]) {
      anc[i] = a;
      kind[i] = 3;
      zt[i] = 1 + (deadline % 3);
      lv[i] = 1;
    }
    kind[T(x, 11)] = 1;
  }
  check(sites.size === 5, 'All outage grace periods represented');
  init();
  const legacy = JSON.parse(snap());
  delete legacy.outageMonths;
  check(loadData(JSON.stringify(legacy)), 'Legacy cities can start tracking outages');
  init();
  for (let m = 1; m <= 8; m++) {
    tick();
    for (const [limit, a] of sites) {
      check(!pow[a] && !wat[a], 'Test lot has no utilities');
      check(
        Boolean(aban[a]) === m >= limit && aban[a] === aban[a + 1],
        'Entire lot abandoned on month ' + limit
      );
      if (m < limit)
        check(outageMonths[a] === m && outageMonths[a + 1] === m, 'Entire lot shares outage timer');
    }
    if (m === 3) {
      check(loadData(snap()), 'Save and reload during outage');
      init();
      dirty();
      dirty();
      check(
        [...sites.values()].every((i) => outageMonths[i] === 3),
        'Refresh does not advance outage'
      );
    }
  }
  const a = sites.get(4);
  aban[a] = 0;
  pow[a] = 1;
  wat[a] = 0;
  for (let m = 1; m <= 3; m++) check(waitingForUtilities(a), 'Water-only shortage grace');
  wat[a] = 1;
  check(!waitingForUtilities(a) && outageMonths[a] === 0, 'Restored service resets timer');
  pow[a] = 0;
  check(waitingForUtilities(a) && outageMonths[a] === 1, 'New power outage starts at one');
  tool = 'bulldoze';
  beginAction();
  paint(a);
  endAction();
  check(!outageMonths[a], 'Demolition clears outage');
  undo();
  check(outageMonths[a] === 1, 'Undo restores outage timer');
}
