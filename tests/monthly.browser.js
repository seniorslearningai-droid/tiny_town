{
  seed = 7452;
  fresh();
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  hillsPrep();
  st.name = 'Monthly Test';
  for (let y = 4; y < 24; y++)
    for (let x = 4; x < 32; x++) {
      const i = T(x, y);
      if (y % 5 === 0 || x % 7 === 0) {
        kind[i] = pline[i] = 1;
      } else if (y < 9 && x < 21) {
        kind[i] = 5;
        pz[i] = x < 7 ? 8 : x < 14 ? 9 : 11;
        lv[i] = 3;
      } else {
        kind[i] = 3;
        zt[i] = x < 18 ? 1 : x < 26 ? 2 : 3;
        lv[i] = 1 + (i % 3);
        den[i] = i % 2;
      }
    }
  init();
  if (benchmark) {
    const canvas = document.createElement('canvas');
    W = canvas.width = 640;
    H = canvas.height = 440;
    DPR = 1;
    S = 48;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    ANG = ANGT = Math.PI / 6;
    ox = oy = 0;
    setG(viewM());
    const center = P(16 * S, 14 * S);
    ox = W / 2 - center[0];
    oy = H / 2 - center[1];
    const durations = [];
    for (let i = -6; i < 40; i++) {
      setG(viewM());
      const start = performance.now();
      drawWorld(g, 12);
      // Force rasterization before taking the end time.
      g.getImageData(320, 220, 1, 1);
      if (i >= 0) durations.push(performance.now() - start);
    }
    durations.sort((a, b) => a - b);
    results.push(
      'Benchmark: median ' +
        ((durations[19] + durations[20]) / 2).toFixed(2) +
        ' ms, p95 ' +
        durations[37].toFixed(2) +
        ' ms'
    );
  }
  // Compare operating results independently of starting funds and one-time grants.
  const initialMoney = st.money;
  let earnedGrants = 0;
  const months = [];
  for (let n = 1; n <= 12; n++) {
    const before = rankOf(st.peak);
    const previousMoney = st.money;
    tick();
    const grant = RANKCASH.slice(before + 1, rankOf(st.peak) + 1).reduce((a, b) => a + b, 0);
    earnedGrants += grant;
    check(
      Math.abs(st.money - previousMoney - st.lastIn + st.lastOut - grant) < 1e-6,
      'Rank grant and operating balance'
    );
    check(st.month === n && Number.isFinite(st.money) && st.pop > 0, 'Monthly update ' + n);
    months.push([
      st.pop,
      Math.round((st.money - initialMoney - earnedGrants) * 100),
      st.lastIn,
      st.lastOut,
      D.R,
      D.C,
      D.I,
      U.sup.pw,
      U.sup.wa,
      U.sup.waste,
      pow.reduce((a, b) => a + b, 0),
      wat.reduce((a, b) => a + b, 0),
    ]);
  }
  let hash = 2166136261;
  for (const c of JSON.stringify(months)) hash = Math.imul(hash ^ c.charCodeAt(0), 16777619);
  results.push('Monthly: 12 months, state checksum ' + (hash >>> 0));
}
