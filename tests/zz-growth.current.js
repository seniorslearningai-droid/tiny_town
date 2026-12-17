{
  check(Z.WZ.cost === 60 && Z.GZ.cost === 86, 'Water and waste construction costs');
  fresh();
  st.name = 'Growth test';
  init();
  check(
    largeCityCosts(20000, 100, 100) === 0 &&
      largeCityCosts(120000, 100, 100) === 17.5 &&
      largeCityCosts(500000, 100, 100) > 21,
    'Progressive overhead'
  );
  for (const [pop, wages] of [
    [0, 0],
    [5000, 650],
    [20000, 4200],
    [40000, 10800],
    [120000, 43200],
  ]) {
    check(Math.abs(cityWorkerWages(pop) - wages) < 0.001, 'Gradual worker wages at ' + pop);
  }
  const totalWages = (pop) => cityWorkerWages(pop) + largeCityCosts(pop, cityWorkerWages(pop), 0);
  check(
    Math.abs(totalWages(20001) - 2 * totalWages(20000) + totalWages(19999)) < 0.0001,
    'No sudden wage increase at 20,000'
  );
  for (let pop = 1000; pop <= 1000000; pop += 1000) {
    check(
      totalWages(pop) > totalWages(pop - 1000) && totalWages(pop) < pop * 0.56,
      'Rising, bounded payroll at ' + pop
    );
  }
  settleBudget({
    pop: 120000,
    lvW: 0,
    happy: 70,
    air: false,
    act: 0,
    hInc: 0,
    cS: 0,
    cO: 0,
    svc: 0,
    avgEdu: 0,
    cPv: 0,
    ji: 0,
    industryTaxBase: 0,
  });
  const premium = st.budget.cost.metro;
  check(
    st.budget.cost.staff === 45360 &&
      premium === 4536 &&
      st.lastOut === Object.values(st.budget.cost).reduce((a, b) => a + b, 0),
    'Large city budget includes staffing premium once'
  );
  check(loadData(snap()) && st.budget.cost.metro === premium, 'Restore large city budget');
  fresh();
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  hillsPrep();
  PCOMP = [];
  const home = T(20, 20);
  for (let y = 16; y < 26; y++)
    for (let x = 16; x < 26; x++) {
      const i = T(x, y);
      kind[i] = 3;
      zt[i] = 1;
      lv[i] = 4;
      den[i] = 1;
      tech[i] = 4;
    }
  for (const type of ['school', 'clinic', 'police']) {
    const site = { t: type, s: 2, x: 20, y: 14, pow: true };
    const far = { ...site, x: 80, y: 50 },
      near = { ...site, x: 22 };
    blds = [site, far];
    maps();
    const field = Object.keys(B[type].fx)[0],
      before = M[field][home];
    check(
      cityPressure === 1 &&
        facilityLoads.get(site).efficiency < 0.4 &&
        facilityLoads.get(far).residents === 0,
      type + ' local overload'
    );
    const issue = collectAdvice().find((i) => i.topic === 'capacity');
    check(
      issue?.facility === site && adviceActions(issue).A.length >= 2,
      type + ' advisor locates site and offers construction'
    );
    blds.push(near);
    maps();
    check(
      M[field][home] > before &&
        Math.abs(facilityLoads.get(site).residents + facilityLoads.get(near).residents - 50000) < 0.001,
      type + ' nearby coverage improves without double counting'
    );
    near.pow = false;
    maps();
    check(
      !facilityLoads.has(near) && M[field][home] === before,
      type + ' unpowered buildings cannot share demand'
    );
  }
  den.fill(0);
  maps();
  check(cityPressure === 0 && facilityLoads.get(blds[0]).efficiency === 1, 'Small town exempt');
  for (const k of ['edu', 'health', 'police', 'fire', 'lval']) M[k][home] = 100;
  M.pol[home] = M.traf[home] = 0;
  check(expectationPenalty(home, 1) === 0, 'Good services and environment meet expectations');
  M.traf[home] = 40;
  const trafficLoss = expectationPenalty(home, 1);
  M.pol[home] = 50;
  const both = expectationPenalty(home, 1);
  M.edu[home] = 0;
  check(
    trafficLoss > 0 &&
      both > trafficLoss &&
      expectationPenalty(home, 1) > both &&
      expectationPenalty(home, 0) === 0,
    'All three neighborhood factors affect larger cities'
  );
  M.lval[home] = 0;
  check(expectationPenalty(home, 1) < both, 'Wealthier neighborhoods expect more');
}
