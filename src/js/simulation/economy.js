const OPERATING_COST_FACTOR = 1.05;
function settleBudget({ pop, lvW, happy, air, act, hInc, cS, cO, svc, avgEdu, cPv, ji, industryTaxBase }) {
  // money
  let roads = 0;
  for (let i = 0; i < N; i++) {
    if (kind[i] === 1) roads += ter[i] ? 2 : 0.6;
    if (kind[i] === 2) roads += ter[i] ? 2 : 0.8;
    if (kind[i] === 1 && xr[i]) roads += 0.8;
  }
  const avgLv = pop ? lvW / pop : 0; // pricier homes attract richer residents who pay more tax
  // where the money comes from: every resident and business pays tax, plus tourism, exports and side income
  /* the longer taxes are felt above what people accept, the more income is hidden or moved out of town */
  const TFk = st.taxLongTerm ?? st.taxF ?? st.tax,
    dodge = 1 / (1 + Math.pow(Math.max(0, TFk - acceptedTaxRate), 2) * 0.03);
  st.dodge = dodge;
  const k = (st.tax / 100) * 4.5 * dodge,
    svcUp =
      blds.reduce((a, b) => a + (b && B[b.t].up > 0 ? B[b.t].up : 0), 0) +
      PCOMP.reduce(
        (a, C) =>
          a +
          (C.type >= 8
            ? utilityOutput(C) * UTILITY_COSTS[C.type]
            : C.type >= 3 && C.stage
              ? Math.max(0, B[PZK[C.type]].up) * zScale(C)
              : 0),
        0
      ),
    biz =
      blds.reduce((a, b) => a + (b && B[b.t].up < 0 ? -B[b.t].up : 0), 0) +
      PCOMP.reduce(
        (a, C) => a + (C.type >= 3 && C.stage && B[PZK[C.type]].up < 0 ? -B[PZK[C.type]].up * zScale(C) : 0),
        0
      );
  const tf = st.tax / 9;
  let tour = 0,
    hN = 0;
  for (let i = 0; i < N; i++) if (her[i] && anc[i] === i && kind[i] === 3 && lv[i]) hN++;
  tour += hN * 2;
  for (const C of PCOMP) if (C.type >= 3 && C.stage) tour += (B[PZK[C.type]].tour || 0) * zScale(C);
  for (const b of blds)
    if (b) {
      tour += B[b.t].tour || 0;
      if (b.t === 'park' && b.pier) tour += 6;
    }
  tour *= (0.4 + happy / 100) * (air ? 1.6 : 1) * (act ? 1.2 : 1);
  // Calibrated for similar contributions in a mixed city. Commercial taxes
  // include shop sales, office income and property tax together.
  const inc0 = {
      homes: hInc * k * 0.36,
      sales: (cS + cO * 0.4 + svc * 0.5) * 1.2 * k * (0.6 + happy / 120),
      offices: cO * 1.2 * k * (0.5 + avgEdu / 60),
      cprop: cPv * 0.2 * k,
      industry: industryTaxBase * 1.6 * k,
      tourism: tour * 3 * (1 + pop / 50000),
      exports:
        ji *
        0.35 *
        Math.min(
          1.6,
          (blds.some((b) => b && b.t === 'seaport') ? 1 : 0) +
            PCOMP.reduce((a, C) => a + (C.type === 2 ? C.stage * 0.3 : 0), 0)
        ),
      power: Math.min(250, Math.max(0, U.sup.pw - U.use.pw) * 0.06),
      business: biz,
    },
    inc = { ...inc0, tourism: inc0.tourism * tf, exports: inc0.exports * tf, business: inc0.business * tf };
  const loanPay = collectLoanPayments();
  const ramp = 0.15 + 0.85 * Math.min(1, pop / 20000),
    Uu = U.use || {}; // running a big city costs more per person than a village
  const cost = {
    services: svcUp * (1 + ramp),
    staff: cityWorkerWages(pop),
    utilRun: ((Uu.pw || 0) * 0.45 + (Uu.wa || 0) * 0.33 + (Uu.waste || 0) * 0.26) * ramp,
    roads: roads * (1 + 2 * ramp),
    heritage: hN * 30 * (1 + ramp),
    loans: loanPay,
  };
  cost.metro = largeCityCosts(pop, cost.staff, cost.services);
  // Apply once after computing the surcharge. Contractual loan payments are fixed.
  for (const key in cost) if (key !== 'loans') cost[key] *= OPERATING_COST_FACTOR;
  const tin = Object.values(inc).reduce((a, b) => a + b, 0),
    tout = Object.values(cost).reduce((a, b) => a + b, 0);
  st.money += tin - tout;
  st.lastIn = tin;
  st.lastOut = tout;
  st.budget = { inc, cost };
  if (st.money < 0) {
    st.debtM = (st.debtM || 0) + 1;
    if (st.debtM === 1)
      news('We are in the red! Workers go unpaid, people are unhappy and fewer want to move here.');
    if (st.debtM === 6) {
      logCityEvent('debt warning', '6 months in debt');
      toast('6 months in the red. After a year the town goes bankrupt!');
    }
    if (st.debtM >= 12) {
      st.debtM = 6;
      setSpeed(0);
      logCityEvent('bankruptcy', '12 months in debt');
      news('Tinytown went bankrupt.');
      ask(
        'Tinytown is bankrupt',
        'The town has been in the red for a whole year. Start a new city, or keep playing for 6 more months to turn things around (raise taxes, take a loan or bulldoze costly buildings).',
        'Start a new city',
        () => startNewCity()
      );
    }
  } else st.debtM = 0;
  if (st.speed) spawnCoins(inc);
  return avgLv;
}
