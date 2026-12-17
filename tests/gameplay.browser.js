{
  check(!$('#nameDlg').hidden, 'New city dialog');
  $('#nName').value = 'Test Valley';
  $('#nGo').click();
  check(st.name === 'Test Valley' && cityOk(st.name), 'Create city');
  const tile = kind.findIndex((k, i) => !k && !ter[i] && FLAT[i]);
  selectTool('road');
  paint(tile);
  check(kind[tile] === 1, 'Place road');
  selectTool('inspect');
  showInspect(tile);
  check(!$('#inspect').hidden && insp === tile, 'Use inspector');
  closeInspect();
  const angle = ANGT;
  $('#rR').click();
  check(ANGT !== angle, 'Rotate');
  $('#rL').click();
  check(save(), 'Persist road');
  const first = localStorage.getItem(CK(st.name));
  fresh();
  st.name = 'Second City';
  check(save() && cityOk(st.name) && cityOk('Test Valley'), 'Named city storage');
  check(loadData(first) && st.name === 'Test Valley' && kind[tile] === 1, 'Switch saved city');
  results.push('Offline controls: create, place road, inspect, rotate and switch cities');
}
{
  for (const [type, rate] of [
    [8, 675 * 1.15],
    [9, 990],
    [11, 726],
  ])
    for (const tier of [0, 1, 2])
      for (let stage = 0; stage <= 4; stage++)
        for (const cons of [false, true]) {
          ETIER = tier;
          const capacity = utilityOutput({ type, tiles: Array(20), stage, cons });
          const target =
            ((rate * (type === 11 && tier ? 1.35 : 1) * 20 * Math.max(0, stage - Number(cons))) / 4) * 1.1;
          check(Math.abs(capacity - target) < 1e-7, 'Utility capacity ' + type);
        }
  fresh();
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  hillsPrep();
  const a = T(6, 6);
  kind[a] = 3;
  zt[a] = 1;
  lv[a] = 2;
  st.month = 59;
  check(!canDensify(a, 1), 'Premature densification');
  st.month = 60;
  check(canDensify(a, 1) && !canDensify(a, 0.3), 'Strong demand threshold');
  st.month = 240;
  check(canDensify(a, 0.3), 'Old building eligible');
  kind[a + 1] = 3;
  zt[a + 1] = 1;
  lv[a + 1] = 2;
  anc[a + 1] = a;
  lw[a] = 2;
  init();
  fire[a + 1] = 9;
  tick();
  const delay = charred[a];
  check(delay >= 6 && delay <= 12 && charred[a + 1] === delay, 'Shared cleanup timer');
  for (let left = delay; left > 0; left--) {
    check(!lv[a] && !lv[a + 1] && !canDensify(a, 1) && charred[a] === left, 'Fire recovery');
    check(st.budget.inc.homes === 0 && st.pop === 0, 'Burned lot tax and population');
    tick();
  }
  check(!charred[a] && !charred[a + 1] && canDensify(a, 1), 'Cleanup completed');
  results.push('Gameplay: 90 utility cases, redevelopment, fire recovery and tax exclusion');
}
