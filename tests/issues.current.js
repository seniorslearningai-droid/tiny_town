{
  const previous = { stats, st, D, U };
  const road = T(5, 5),
    home = T(5, 6);
  kind[road] = 1;
  kind[home] = 3;
  zt[home] = 1;
  lv[home] = 1;
  stats = {
    jam: 9,
    abN: 8,
    litN: 17,
    grafN: 12,
    prot: 2,
    crime: 50,
    pol: 53,
    unemp: 0.23,
    fires: 1,
    fam: 0.1,
    eduCap: 7,
  };
  st = { ...st, pop: 450, money: -1000, tax: 8 };
  U = {
    ...U,
    sup: { pw: 100, wa: 100, waste: 70 },
    use: { pw: 130, wa: 110, waste: 112 },
    netShort: true,
    unconn: 1,
    rp: 0.8,
    rw: 0.9,
    wasteShort: true,
  };
  D = { R: 0.8, C: 0.8, I: 0.8 };
  advise();
  $('#advBtn').click();
  const buttons = () => Array.from($('#issueList').children);
  const choose = (title) =>
    buttons()
      .find((b) => b.textContent === title)
      .click();
  const names = buttons().map((b) => b.textContent);
  check(names.length >= 20 && names.length === new Set(names).size, 'All active issues, no duplicates');
  check($('#ticker').textContent === $('#aP').textContent, 'Keep top issue in ticker');
  for (const title of names) {
    choose(title);
    check($('#aT').textContent === title && $('#aL').children.length > 0, 'Advice for ' + title);
    check(!/undefined|NaN/.test($('#advH').textContent), 'Valid facts for ' + title);
  }
  choose('Abandoned buildings');
  check($('#aF').textContent.includes('8 buildings'), 'Abandonment advice despite mention of utilities');
  choose('Crime');
  check($('#aActs').textContent.includes('police'), 'Police actions for crime');
  choose('Budget deficit');
  $('#aActs button').click();
  check(st.tax === 9 && $('#aT').textContent === 'Budget deficit', 'Keep selection after tax change');
  choose('Housing demand');
  $('#aActs button').click();
  check(tool === 'R' && $('#advH').hidden, 'Housing action');
  openHappy();
  check($('#issuePanel').hidden, 'Happiness panel has no issue list');
  stats = {};
  st = { ...st, pop: 0, money: 1000 };
  U = { sup: { pw: 1, wa: 1, waste: 2 }, use: { pw: 0, wa: 0, waste: 1 }, rp: 2, rw: 2 };
  D = { R: 0, C: 0, I: 0 };
  openAdvice();
  check(
    $('#issuePanel').hidden && !buttons().length && $('#aT').textContent === 'Advisor',
    'No stale issues'
  );
  $('#aNo').click();
  ({ stats, st, D, U } = previous);
}
