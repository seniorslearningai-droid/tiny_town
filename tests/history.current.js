{
  fresh();
  st.name = 'History test';
  st.speed = 0;
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  hillsPrep();
  init();
  const h = st.history;
  check(!h.legacy && h.startMonth === 0 && h.openingBalance === 100000, 'New history starts at founding');
  const road = T(12, 12);
  tool = 'road';
  beginAction();
  paint(road);
  endAction();
  const editId = h.events.findIndex((e) => e[1] === 'edit');
  check(h.events[editId][5][0] === road && h.events[editId][3] === -MISC.road.cost, 'Road location and cost');
  undo();
  undo(true);
  const edits = h.events.filter((e) => ['undo', 'redo'].includes(e[1]));
  check(
    edits.length === 2 && edits[0][2] === 'edit #' + editId && edits[0][3] === -edits[1][3],
    'Undo and redo linked to edit'
  );
  tool = 'school';
  beginAction();
  place(tool, 20, 20);
  endAction();
  tool = 'bulldoze';
  beginAction();
  paint(T(20, 20));
  endAction();
  check(
    h.events.some((e) => e[2] === 'bulldoze removed school'),
    'Record removed services'
  );
  const count = h.events.length;
  beginAction();
  endAction();
  check(h.events.length === count, 'No action for empty edit');
  $('#tax').value = '12';
  $('#tax').dispatchEvent(new Event('input'));
  borrow();
  $('#moneyBox').click();
  cashAmount.value = '500000';
  $('#cashForm').requestSubmit();
  check(
    h.events.some((e) => e[1] === 'tax' && e[2] === '9% to 12%') &&
      h.events.some((e) => e[1] === 'loan' && e[3] === 250000) &&
      h.events.some((e) => e[1] === 'money cheat' && e[3] === 500000),
    'Paused decisions'
  );
  check(
    JSON.parse(localStorage.getItem(CK(st.name))).st.history.events.length === h.events.length,
    'Autosave includes pending events'
  );
  tick();
  const first = Object.fromEntries(h.monthlyColumns.map((k, i) => [k, h.months[0][i]]));
  check(
    first.month === 0 &&
      first.taxPercent === 12 &&
      first.activeLoans === 1 &&
      first['cost.loans'] === 1044.85,
    'First budget and payment'
  );
  check(
    Math.abs(h.openingBalance + h.events.reduce((a, e) => a + e[3], 0) + first.operatingNet - first.balance) <
      0.02,
    'Ledger reconciles'
  );
  const firstRow = JSON.stringify(h.months[0]);
  for (let i = 1; i < 252; i++) tick();
  check(
    h.months.length === 252 && JSON.stringify(h.months[0]) === firstRow && h.events[editId][5][0] === road,
    'Beyond twenty years retains founding records'
  );
  check(save(), 'Long history stored in browser');
  openCities();
  check($('#cLast').textContent.includes('252 monthly reports'), 'Cities shows history coverage');
  $('#cClose').click();
  const file = snap();
  check(loadData(file), LOADERR);
  check(JSON.stringify(st.history) === JSON.stringify(h), 'All history round trips');
  init();
  tick();
  check(st.history.months.length === 253 && st.history.months.at(-1)[0] === 252, 'Resume without duplicates');
  const invalid = JSON.parse(file);
  invalid.st.history.months[0][1] = 'bad';
  check(
    !loadData(JSON.stringify(invalid)) && st.history.months.length === 253,
    'Reject malformed history before replacing city'
  );
  delete invalid.st.history;
  check(
    loadData(JSON.stringify(invalid)) &&
      st.history.legacy &&
      st.history.startMonth === 252 &&
      st.history.months.length === 0,
    'Legacy city starts at import'
  );
  init();
  tick();
  check(
    st.history.months[0][0] === 252 && st.history.openingLoans[0][0] === 228,
    'Legacy baseline preserves loans'
  );
  fresh();
  st.name = 'Debt test';
  init();
  const site = T(10, 10);
  kind[site] = 3;
  zt[site] = 1;
  lv[site] = 1;
  fire[site] = 9;
  M.fire[site] = 0;
  updateFires();
  check(
    st.history.events.some((e) => e[1] === 'burned down' && e[5].includes(site)),
    'History locates a destroyed building'
  );
  st.money = -1000;
  for (let i = 0; i < 12; i++) tick();
  check(
    st.history.events.some((e) => e[1] === 'debt warning') &&
      st.history.events.some((e) => e[1] === 'bankruptcy'),
    'Debt warning and bankruptcy recorded'
  );
  $('#mNo').click();
}
