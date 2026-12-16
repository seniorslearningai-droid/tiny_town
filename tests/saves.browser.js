{
  const old = { cols: 44, rows: 30, st: { seen: { water2: 1 } }, blds: [] };
  const source = 225;
  for (const k of LREQ) old[k] = Array(1320).fill(k === 'bid' ? -1 : 0);
  old.kind[source] = 3;
  old.zt[source] = 1;
  const minimal = parseSave(JSON.stringify(old));
  check(!minimal.charred && !minimal.rdv, 'Missing optional layers should stay absent');
  const markers = { charred: 8, rbn: 2, rdv: 4 };
  for (const [key, value] of Object.entries(markers)) {
    old[key] = Array(1320).fill(0);
    old[key][source] = value;
  }
  const small = parseSave(JSON.stringify({ ...old, sz: 1 }));
  check(small.cols === 44 && small.rows === 30 && small.charred[source] === 8, 'Explicit small size');
  const grown = parseSave(JSON.stringify(old));
  check(grown.kind[3643] === 3, 'Original lot is centered');
  for (const key of PKEYS) {
    if (grown[key]) check(grown[key].length === grown.cols * grown.rows, 'Wrong expanded length for ' + key);
  }
  for (const [key, value] of Object.entries(markers)) {
    check(grown[key][3643] === value && grown[key][source] === 0, 'Misplaced ' + key);
  }
  for (const data of [
    { ...old, v: 3 },
    { ...old, v: 2, kind: '0*1321' },
    { ...old, v: 2, kind: '0*1319' },
  ]) {
    let rejected = false;
    try {
      parseSave(JSON.stringify(data));
    } catch (err) {
      rejected = err instanceof SaveError;
    }
    check(rejected, 'Invalid save accepted');
  }
  fresh();
  st.name = 'Test City';
  const a = T(5, 5);
  for (const i of [a, a + 1]) {
    kind[i] = 3;
    zt[i] = lv[i] = 1;
    anc[i] = a;
  }
  lw[a] = 2;
  charred[a + 2] = 7;
  kind[a + 2] = 3;
  zt[a + 2] = 1;
  const data = snap();
  check(loadData(data), LOADERR);
  check(
    st.name === 'Test City' && anc[a + 1] === a && lw[a] === 2 && charred[a + 2] === 7,
    'Save round trip'
  );
  results.push('Saves: expansion, validation, named city, lot anchors and fire recovery');
}
