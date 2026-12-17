{
  const mild = housingExitChance(-0.61, -0.1, 45, 16);
  const severe = housingExitChance(-1, 0, 25, 28);
  check(
    mild >= 0.005 && mild < severe && severe <= 0.015,
    'Tax-driven departures increase gradually with stress'
  );
  check(
    housingExitChance(0, 0.2, 12, 12) < 0.015,
    'Tax-driven unhappiness also gives households time to move'
  );
  check(housingExitChance(-1, -1, 40, 20) === 0.15, 'Independent housing slump retains normal exit rate');
  check(housingExitChance(-1, 0, 5, 10) === 0.15, 'Independent unhappiness retains normal exit rate');
  check(
    housingExitChance(-0.7, -0.7, 40, 0) === 0.15,
    'No tax pressure leaves ordinary departures unchanged'
  );
}
{
  fresh();
  st.name = 'Tax response test';
  init();
  st.taxF = acceptedTaxRate = 15;
  st.tax = 20;
  const budget = {
    pop: 1000,
    lvW: 50000,
    happy: 60,
    air: false,
    act: 0,
    hInc: 1000,
    cS: 0,
    cO: 0,
    svc: 0,
    avgEdu: 0,
    cPv: 0,
    ji: 0,
    industryTaxBase: 0,
  };
  const revenue = () => {
    settleBudget(budget);
    return st.budget.inc.homes;
  };
  const initial = revenue();
  check(Math.abs(initial - 540) < 0.001, 'Higher bill applied immediately');
  for (let i = 0; i < 36; i++) adjustTaxResponse();
  check(
    st.taxF > st.taxLongTerm && st.taxF < 20 && revenue() > initial * 0.75,
    'Higher receipts after three years on the same tax base'
  );
  const saved = snap(),
    felt = st.taxF,
    longTerm = st.taxLongTerm;
  check(
    loadData(saved) && st.taxLongTerm === longTerm && st.taxF === felt,
    'Save preserves both tax effects'
  );
  for (let i = 0; i < 144; i++) adjustTaxResponse();
  check(revenue() < initial * 0.75, 'Persistent high taxes eventually reduce collections');
  st.tax = 12;
  for (let i = 0; i < 24; i++) adjustTaxResponse();
  check(st.taxF < 13 && st.taxLongTerm < 13, 'A cut unwinds high tax pressure');
  const market = {
    broke: false,
    act: 0,
    pop: 1000,
    ji: 250,
    jobs: 500,
    workers: 590,
    happy: 50,
    jc: 250,
    unemp: 0,
    avgEdu: 30,
  };
  updateDemand(market);
  const afterCut = D.R;
  st.taxF = acceptedTaxRate;
  updateDemand(market);
  check(afterCut > D.R + 0.25, 'Lower taxes attract households even at fixed happiness and employment');
}
