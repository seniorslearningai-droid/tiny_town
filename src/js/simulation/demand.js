let acceptedTaxRate = 9,
  serviceCoverage = 0.33;
// Tax bills change immediately. Moving takes time, and reorganizing a
// business to avoid sustained high rates takes longer. Cuts unwind both sooner.
function adjustTaxResponse() {
  const felt = st.taxF ?? st.tax;
  const longTerm = st.taxLongTerm ?? felt;
  st.taxF = felt + (st.tax - felt) / (st.tax > felt ? 36 : 9);
  st.taxLongTerm = longTerm + (st.tax - longTerm) / (st.tax > longTerm ? 150 : 9);
}

function housingDemand(jobs, workers, happy, adjustment) {
  return clamp((jobs * 1.1 + 40 - workers) / (workers * 0.3 + 40) + (happy - 50) / 80 + adjustment, -1, 1);
}

// Households relocate gradually when tax pressure alone pushes them over
// the threshold. Keep the usual response to independent local problems.
function housingExitChance(demand, demandWithoutExcessTax, happiness, taxPenalty) {
  if (!taxPenalty || demandWithoutExcessTax < -0.6 || happiness + taxPenalty < 18) return 0.15;
  const stress = clamp(Math.max((-0.6 - demand) / 0.4, (18 - happiness) / 18), 0, 1);
  return 0.005 + 0.01 * stress;
}

function updateDemand({ broke, act, pop, ji, jobs, workers, happy, jc, unemp, avgEdu }) {
  const TF2 = st.taxF ?? st.tax,
    tx =
      (TF2 <= acceptedTaxRate
        ? (acceptedTaxRate - TF2) * 0.05
        : -Math.pow(TF2 - acceptedTaxRate, 1.4) * 0.07) - (broke ? 0.3 : 0),
    trains = Math.min(0.3, act * 0.08),
    airB = blds.some((b) => b && b.t === 'airport'),
    seaB = blds.some((b) => b && b.t === 'seaport'),
    airS = PCOMP.reduce((a, C) => a + (C.type === 1 ? C.stage : 0), 0),
    seaS = PCOMP.reduce((a, C) => a + (C.type === 2 ? C.stage : 0), 0),
    air = (airB ? 0.15 : 0) + Math.min(0.3, airS * 0.06),
    sea = (seaB ? 0.2 : 0) + Math.min(0.35, seaS * 0.08);
  growDistricts(pop, ji);
  // Lower rates draw new households to available housing near jobs.
  const attraction = Math.min(0.5, Math.max(0, acceptedTaxRate - TF2) * 0.12);
  D.R = housingDemand(jobs, workers, happy, tx + attraction);
  D.C = clamp(
    (pop * 0.22 + 10 - jc) / (pop * 0.1 + 15) + tx + trains + air + unemp + (avgEdu - 30) / 90,
    -1,
    1
  ); // shops and offices want educated workers
  D.I = clamp(
    (pop * 0.28 + 20 - ji) / (pop * 0.12 + 20) + tx + trains + air + sea + unemp * 2 + (35 - avgEdu) / 110,
    -1,
    1
  ); // factories hire people with less schooling
  // ten years of strong demand for homes or shops unlocks ultra-dense supertall towers
  st.hiD = st.hiD || { 1: 0, 2: 0 };
  for (const z of [1, 2]) {
    const v = z === 1 ? D.R : D.C,
      was = st.hiD[z];
    st.hiD[z] = v > 0.35 ? was + 1 : Math.max(0, was - 2);
    if (
      was < 120 &&
      st.hiD[z] >= 120 &&
      st.pop >= 2000 &&
      !st.seen['ultraOn' + z] &&
      (st.seen['ultraOn' + z] = 1)
    )
      news(
        z === 1
          ? 'Ten years of people wanting homes: ultra-dense apartment towers can now rise!'
          : 'Ten years of strong demand for shops and offices: ultra-dense commercial towers can now rise!'
      );
  }
  return air;
}
