// Start at nine cents per resident. At 40,000 residents the rate is halfway
// to the long-run 45-cent ceiling, with no abrupt change in marginal cost.
function cityWorkerWages(pop) {
  return pop * (0.09 + 0.36 * (pop / (pop + 40000)));
}

// Ease the surcharge in from zero so its slope is also zero at 20,000.
// At 120,000 residents it adds 10% of wages and 7.5% of building upkeep.
function largeCityCosts(pop, wages, upkeep) {
  const extra = Math.max(0, pop - 20000);
  const phase = (extra / (extra + 20000)) * (extra / (extra + 100000));
  return phase * (wages * 0.24 + upkeep * 0.18);
}

// Capacity is in residents served, not pupils, visits or arrests. Use a separate
// demand pool per service. A household can use more than one nearby facility,
// but its residents count only once toward that service's total workload.
const facilityLoads = new Map();
const residentDemand = new Float64Array(N),
  localWeights = new Float64Array(N);
let cityPressure = 0;
function growthPressure(pop) {
  return clamp((pop - 10000) / 40000, 0, 1);
}
function visitServiceArea(b, visit) {
  const x0 = b.x + b.s / 2,
    y0 = b.y + b.s / 2;
  // Police use the wider, softly fading reach from stampSoft.
  const radius = B[b.t].r * (b.t === 'police' ? 1.8 : 1);
  const r2 = radius * radius;
  for (let y = Math.max(0, Math.floor(y0 - radius)); y < ROWS && y <= y0 + radius; y++)
    for (let x = Math.max(0, Math.floor(x0 - radius)); x < COLS && x <= x0 + radius; x++) {
      const i = T(x, y);
      if (!residentDemand[i]) continue;
      const d2 = (x + 0.5 - x0) ** 2 + (y + 0.5 - y0) ** 2;
      if (d2 < r2) visit(i, 1 / (4 + d2));
    }
}
function calculateServiceLoads() {
  facilityLoads.clear();
  let pop = 0;
  for (let i = 0; i < N; i++) {
    residentDemand[i] = kind[i] === 3 && zt[i] === 1 && lv[i] && !charred[i] ? popOf(i) : 0;
    pop += residentDemand[i];
  }
  cityPressure = growthPressure(pop);
  for (const type of ['school', 'clinic', 'police']) {
    const powered = blds.filter((b) => b?.t === type && b.pow !== false);
    if (!powered.length) continue;
    localWeights.fill(0);
    for (const b of powered)
      visitServiceArea(b, (i, w) => {
        localWeights[i] += w;
      });
    for (const b of powered) {
      let residents = 0;
      visitServiceArea(b, (i, w) => {
        residents += (residentDemand[i] * w) / localWeights[i];
      });
      const capacity = B[type].capacity;
      // Blend in the shortage so a town crossing the threshold has time to build.
      const efficiency = 1 - cityPressure * (1 - capacity / Math.max(residents, capacity));
      facilityLoads.set(b, { residents, capacity, efficiency });
    }
  }
}

// Wealthier neighborhoods expect broader services, cleaner air and shorter trips.
// No penalty applies where those standards are met.
function expectationPenalty(i, pressure) {
  if (!pressure) return 0;
  const affluence = wealth(i);
  const coverage = (M.edu[i] + M.health[i] + M.police[i] + M.fire[i]) / 4;
  const serviceGap = Math.max(0, 45 + 40 * affluence - coverage);
  const pollutionGap = Math.max(0, M.pol[i] - (35 - 25 * affluence));
  const trafficGap = Math.max(0, M.traf[i] - (25 - 20 * affluence));
  return (
    pressure *
    (0.35 + 0.65 * affluence) *
    Math.min(18, serviceGap * 0.16 + pollutionGap * 0.12 + trafficGap * 0.16)
  );
}
