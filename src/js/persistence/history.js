// Compact, self-describing rows. Month zero is January 1900. Money is in dollars.
// The monthly snapshot closes after grants. Changes between ticks belong to
// the upcoming month and remain in the log even when the game is paused.
let reportingMonth = null;
const historyRound = (n) => Math.round(n * 100) / 100;
const historyColumns = [
  'month',
  'balance',
  'income',
  'expenses',
  'operatingNet',
  'grants',
  'debtCounter',
  'activeLoans',
  'remainingLoanPaymentsDollars',
  ...BIN.map((k) => 'income.' + k),
  ...BOUT.map((k) => 'cost.' + k),
  'taxPercent',
  'acceptedTaxPercent',
  'feltTaxPercent',
  'longTermTaxPercent',
  'collectionPercent',
  'population',
  'jobs',
  'workers',
  'unemploymentPercent',
  'happiness',
  'residentialDemand',
  'commercialDemand',
  'industrialDemand',
  'powerSupply',
  'powerUse',
  'waterSupply',
  'waterUse',
  'wasteCapacity',
  'wasteUse',
  'serviceCoveragePercent',
  'overloadedSchools',
  'overloadedHospitals',
  'overloadedPolice',
  'education',
  'landValue',
  'crime',
  'pollution',
  'congestedRoads',
  'fires',
  'protests',
  'abandonedTiles',
  'crumblingTiles',
  'collapsedBuildings',
  'abandonedNoPower',
  'abandonedNoWater',
  'abandonedNoRoad',
  'abandonedCrime',
  'abandonedUnhappy',
  'abandonedLowDemand',
  'reoccupiedLots',
  'eventCount',
];
const eventColumns = ['month', 'type', 'detail', 'cashChange', 'balance', 'tiles'];
function startHistory(s, legacy = false) {
  return {
    version: 1,
    legacy,
    startMonth: s.month,
    openingBalance: s.money,
    openingPopulation: s.pop ?? 0,
    openingTax: s.tax ?? 9,
    openingLoans: (s.loans || []).map((l) => [l.left, l.pay]),
    monthlyColumns: historyColumns,
    eventColumns,
    months: [],
    events: [],
  };
}
function logCityEvent(type, detail = '', cash = 0, tiles = []) {
  const h = st.history;
  if (!h) return;
  h.events.push([
    reportingMonth ?? st.month,
    type,
    detail,
    historyRound(cash),
    historyRound(st.money),
    tiles,
  ]);
}
function changeTax(rate) {
  if (rate === st.tax) return;
  logCityEvent('tax', st.tax + '% to ' + rate + '%');
  st.tax = rate;
}
function recordEdit(action) {
  const { tool, tiles, buildings, cost } = action;
  const removed = buildings.filter(([, b]) => b).map(([, b]) => b.t);
  action.eventId = st.history.events.length;
  logCityEvent(
    'edit',
    tool + (removed.length ? ' removed ' + removed.join(', ') : ''),
    -cost,
    tiles.map(([i]) => i)
  );
}
function reportMonth({ workers, collapsed, vacancies, grant }) {
  const { inc, cost } = st.budget;
  const overload = { school: 0, clinic: 0, police: 0 };
  for (const [b, load] of facilityLoads) if (load.efficiency < 0.995) overload[b.t]++;
  const loans = st.loans || [];
  const row = [
    reportingMonth,
    st.money,
    st.lastIn,
    st.lastOut,
    st.lastIn - st.lastOut,
    grant,
    st.debtM || 0,
    loans.length,
    loans.reduce((a, l) => a + l.left * l.pay, 0),
    ...BIN.map((k) => inc[k] ?? 0),
    ...BOUT.map((k) => cost[k] ?? 0),
    st.tax,
    acceptedTaxRate,
    st.taxF ?? st.tax,
    st.taxLongTerm ?? st.taxF ?? st.tax,
    100 * st.dodge,
    st.pop,
    stats.jobs,
    workers,
    100 * stats.unemp,
    st.happy,
    D.R,
    D.C,
    D.I,
    U.sup.pw,
    U.use.pw,
    U.sup.wa,
    U.use.wa,
    U.sup.waste,
    U.use.waste,
    serviceCoverage * 100,
    overload.school,
    overload.clinic,
    overload.police,
    stats.avgEdu,
    stats.avgLv,
    stats.crime,
    stats.pol,
    stats.jam,
    stats.fires,
    stats.prot,
    stats.abN,
    stats.crumN,
    collapsed,
    ...vacancies,
    st.history.events.length,
  ];
  st.history.months.push(row.map(historyRound));
}
function readHistory(h, s, n, bad) {
  if (h === undefined) return startHistory(s, true);
  const finite = Number.isFinite;
  const same = (a, b) => Array.isArray(a) && a.length === b.length && a.every((v, i) => v === b[i]);
  if (
    !isObj(h) ||
    h.version !== 1 ||
    typeof h.legacy !== 'boolean' ||
    !Number.isInteger(h.startMonth) ||
    h.startMonth < 0 ||
    h.startMonth > s.month ||
    ![h.openingBalance, h.openingPopulation, h.openingTax].every(finite) ||
    !Array.isArray(h.openingLoans) ||
    h.openingLoans.length > 10 ||
    !h.openingLoans.every((l) => Array.isArray(l) && l.length === 2 && l.every(finite)) ||
    !same(h.monthlyColumns, historyColumns) ||
    !same(h.eventColumns, eventColumns) ||
    !Array.isArray(h.months) ||
    !Array.isArray(h.events)
  )
    bad('history');
  let last = h.startMonth - 1,
    count = 0;
  for (const row of h.months) {
    if (
      !Array.isArray(row) ||
      row.length !== historyColumns.length ||
      !row.every(finite) ||
      !Number.isInteger(row[0]) ||
      row[0] <= last ||
      row[0] >= s.month ||
      !Number.isInteger(row.at(-1)) ||
      row.at(-1) < count ||
      row.at(-1) > h.events.length
    )
      bad('monthly history');
    last = row[0];
    count = row.at(-1);
  }
  last = h.startMonth;
  for (const e of h.events) {
    if (
      !Array.isArray(e) ||
      e.length !== eventColumns.length ||
      !Number.isInteger(e[0]) ||
      e[0] < last ||
      e[0] > s.month ||
      typeof e[1] !== 'string' ||
      e[1].length > 64 ||
      typeof e[2] !== 'string' ||
      e[2].length > 1e6 ||
      !finite(e[3]) ||
      !finite(e[4]) ||
      !Array.isArray(e[5]) ||
      e[5].length > n ||
      !e[5].every((i) => Number.isInteger(i) && i >= 0 && i < n)
    )
      bad('event history');
    last = e[0];
  }
  return {
    ...startHistory(s, h.legacy),
    startMonth: h.startMonth,
    openingBalance: h.openingBalance,
    openingPopulation: h.openingPopulation,
    openingTax: h.openingTax,
    openingLoans: h.openingLoans,
    months: h.months,
    events: h.events,
  };
}
