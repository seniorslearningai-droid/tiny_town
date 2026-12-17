{
  fresh();
  st.name = 'Scenery test';
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  ter[T(20, 20)] = ter[T(19, 20)] = 1;
  elev[T(60, 20)] = 3;
  elev[T(90, 20)] = 2;
  hillsPrep();
  for (let d = 1; d <= 10; d++) {
    const i = T(20 + d, 20);
    kind[i] = 3;
    zt[i] = 1;
    lv[i] = 1;
    den[i] = 1;
  }
  init();
  M.traf.fill(0);
  maps();
  const ordinary = homeTaxBase(T(30, 20));
  let expected = 0;
  for (let d = 1; d <= 10; d++) {
    const i = T(20 + d, 20),
      bonus = [0, 400, 300, 200, 100, 75, 50, 25, 10, 5, 0][d];
    check(Math.abs(homeTaxBase(i) - ordinary * (1 + bonus / 100)) < 1e-6, 'Water premium at distance ' + d);
    check(sceneryTax(T(20 + d, 20 + d)) === bonus / 100, 'Diagonal water premium ' + d);
    check(sceneryTax(T(60 + d, 20)) === bonus / 100, 'Mountain premium ' + d);
    check(
      d === 10 ? !resLine(i).includes('Home tax bonus') : resLine(i).includes('+' + bonus + '%'),
      'Inspector premium ' + d
    );
    expected += popOf(i) * ordinary * (1 + bonus / 100);
  }
  check(sceneryTax(T(91, 20)) === 0, 'Elevation two is not a mountain');
  st.taxF = st.tax = 5;
  tick();
  check(
    Math.abs(st.budget.inc.homes - expected * 0.05 * 4.5 * 0.36) < 0.001,
    'Collected residential waterfront tax'
  );
  elev[T(22, 20)] = 4;
  measureScenery();
  check(
    sceneryTax(T(21, 20)) === 8 && sceneryTax(T(23, 20)) === 6,
    'Water and mountain bonuses add at equal and different distances'
  );
  check(
    sceneryInfo(T(23, 20)).includes('+600%') &&
      sceneryInfo(T(23, 20)).includes('water +200%, mountain +400%'),
    'Inspector explains combined tax'
  );
  ter.fill(0);
  elev.fill(0);
  for (let h = 1; h <= 5; h++) elev[T(h * 20, 40)] = h;
  init();
  M.traf.fill(0);
  maps();
  check(sceneryTax(T(21, 20)) === 0, 'Reset shoreline on city change');
  for (let h = 1; h <= 5; h++) {
    const i = T(h * 20, 40),
      bonus = [0, 1, 4, 9, 16, 25][h];
    check(
      sceneryTax(i) === bonus && Math.abs(homeTaxBase(i) - homeTaxBase(T(10, 40)) * (1 + bonus)) < 0.00001,
      'Elevation bonus ' + h
    );
  }
  ter[T(61, 40)] = 1;
  elev[T(59, 40)] = 4;
  measureScenery();
  check(
    sceneryTax(T(60, 40)) === 13 &&
      sceneryInfo(T(60, 40)).includes('+1300%') &&
      Math.abs(homeTaxBase(T(60, 40)) - 14 * homeTaxBase(T(10, 40))) < 0.00001,
    'Water stacks with elevation without double counting nearby mountains'
  );
}
{
  fresh();
  st.name = 'Business tax test';
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  ter[T(20, 20)] = 1;
  elev[T(22, 20)] = 3;
  hillsPrep();
  const shop = T(21, 20),
    office = T(21, 21),
    factory = T(21, 19),
    inland = T(50, 20);
  for (const i of [shop, office, factory, inland]) {
    kind[i] = 3;
    zt[i] = i === factory || i === inland ? 3 : 2;
    den[i] = i === office || i === factory ? 1 : 0;
    lv[i] = 1;
  }
  init();
  M.traf.fill(0);
  maps();
  check(
    sceneryInfo(shop).includes('Commercial tax bonus <b>+800%') &&
      sceneryInfo(factory).includes('Industrial tax bonus <b>+800%'),
    'Business inspectors show stacked premiums'
  );
  const jobs = jobsOf(shop) + jobsOf(office) + jobsOf(factory) + jobsOf(inland);
  const sales = (jobsOf(shop) + 0.4 * jobsOf(office)) * 9;
  const offices = jobsOf(office) * 9;
  const property = ((M.taxLand[shop] + 1.8 * M.taxLand[office]) * 9) / 2;
  const industry = jobsOf(factory) * 9 + jobsOf(inland);
  st.taxF = st.tax = 5;
  tick();
  const inc = st.budget.inc,
    k = 0.05 * 4.5;
  check(stats.jobs === jobs, 'Tax premiums do not create jobs');
  check(Math.abs(inc.sales - sales * 1.2 * k * (0.6 + st.happy / 120)) < 0.001, 'Shop and office sales tax');
  check(Math.abs(inc.offices - offices * 1.2 * k * 0.5) < 0.001, 'Office income tax');
  check(property > 0 && Math.abs(inc.cprop - property * 0.2 * k) < 0.001, 'Commercial property tax');
  check(
    Math.abs(inc.industry - industry * 1.6 * k) < 0.001,
    'Industrial tax premium only on eligible properties'
  );
}
