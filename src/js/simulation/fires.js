// Resolve destroyed buildings before counting residents, jobs and taxable income.
function updateFires() {
  let fires = 0;
  // Advance existing sites before assigning a shared timer to newly burned lots.
  for (let i = 0; i < N; i++) if (charred[i]) charred[i]--;
  for (let i = 0; i < N; i++) {
    if (fire[i]) {
      fires++;
      fire[i]++;
      if (Math.random() < M.fire[i] / 110) {
        logCityEvent('fire out', '', 0, [i]);
        fire[i] = 0;
        continue;
      }
      if (fire[i] > 9) {
        const months = 6 + Math.floor(Math.random() * 7),
          a = anc[i];
        logCityEvent('burned down', months + ' months cleanup', 0, lotT(a));
        for (const j of lotT(a)) {
          charred[j] = months;
          fire[j] =
            lv[j] =
            cons[j] =
            outageMonths[j] =
            aban[j] =
            her[j] =
            fam[j] =
            age[j] =
            tech[j] =
            hv[j] =
            graf[j] =
            litter[j] =
              0;
        }
        breakLot(a);
        if (st.month - (st.lastBurn ?? -99) > 6) {
          st.lastBurn = st.month;
          news(
            'A building burned down. Cleanup will take ' +
              months +
              ' months. The site pays no taxes during cleanup.'
          );
        }
        continue;
      }
      if (Math.random() < 0.09 * (1 - M.fire[i] / 100)) {
        const x = i % COLS,
          y = (i / COLS) | 0,
          [dx, dy] = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ][(Math.random() * 4) | 0],
          k = T(x + dx, y + dy);
        if (k >= 0 && kind[k] === 3 && lv[k] && !fire[k]) {
          fire[k] = 1;
          logCityEvent('fire spread', '', 0, [i, k]);
        }
      }
    } else if (
      kind[i] === 3 &&
      lv[i] &&
      Math.random() < 0.00018 * lv[i] * (zt[i] === 3 ? (den[i] ? 2.2 : 1.6) : 1) * (1 - M.fire[i] / 100)
    ) {
      fire[i] = 1;
      logCityEvent('fire started', '', 0, [i]);
      if (!M.fire[i]) news('Fire! A building is burning.');
    }
  }
  return fires;
}
