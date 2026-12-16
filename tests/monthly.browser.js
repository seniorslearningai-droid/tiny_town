{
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
  const months = [];
  for (let n = 1; n <= 12; n++) {
    tick();
    check(st.month === n && Number.isFinite(st.money) && st.pop > 0, 'Monthly update ' + n);
    months.push([
      st.pop,
      st.money,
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
