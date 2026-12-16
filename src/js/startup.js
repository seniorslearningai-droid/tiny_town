function init() {
  undos = [];
  pre = null;
  clearHint();
  $('#undoBtn').disabled = true;
  for (let i = 0; i < N; i++) {
    const x = i % COLS,
      y = (i / COLS) | 0;
    let w = 0;
    for (let dy = -5; dy <= 5; dy++)
      for (let dx = -5; dx <= 5; dx++) {
        const j = T(x + dx, y + dy);
        if (j >= 0 && ter[j])
          w = Math.max(w, [1, 1, 0.75, 0.55, 0.35, 0.18][Math.max(Math.abs(dx), Math.abs(dy))]);
      }
    M.wnear[i] = ter[i] ? 0 : w;
  }
  M.crime.fill(0);
  $('#tax').value = st.tax;
  $('#taxV').textContent = st.tax + '%';
  setSpeed(st.speed);
  closeInspect();
  buildTools();
  dirty();
  advise();
}
migrate();
if (_NEW) {
  try {
    sessionStorage.removeItem('tt-new');
  } catch (e) {}
  fresh();
} else {
  const cur = localStorage.getItem(CUR),
    t = cur && localStorage.getItem(CK(cur));
  let bad = '';
  if (t && loadData(t)) st.name = cur;
  else {
    if (t) bad = `Could not open "${cur}". ${LOADERR} It is still in Cities.`;
    const k = localStorage.getItem(KEY);
    if (!(k && loadData(k))) fresh();
  }
  if (bad) {
    try {
      localStorage.removeItem(CUR);
    } catch (e) {}
    setTimeout(() => toast(bad), 600);
  }
}
st.speed = 0;
// always open paused
/* after a reload the city opens where you left it: same spot, zoom, turn and flat view (kept per city, only for the city last played) */
if (!_NEW)
  try {
    const v = JSON.parse(localStorage.getItem('tt-view') || 'null');
    if (v && v.name === st.name && [v.cx, v.cy, v.z, v.ang].every(Number.isFinite)) VIEWR = v;
  } catch (e) {}
function saveView() {
  if (!(W > 0 && S > 0 && S0 > 0) || !st.name) return;
  setG(viewM());
  const w = unP(W / 2, H / 2);
  try {
    localStorage.setItem(
      'tt-view',
      JSON.stringify({ name: st.name, cx: w[0] / S, cy: w[1] / S, z: S / S0, ang: ANGT, flat: FLATV })
    );
  } catch (e) {}
}
addEventListener('pagehide', saveView);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveView();
});
init();
requestAnimationFrame(frame);
showCityName();
/* a city from an older version gets a name; a brand new game starts by naming the city and choosing its valley */
if (_NEW) {
  $('#nW').value = _NEW.wt;
  $('#nH').value = _NEW.hl;
  $('#nR').checked = !!_NEW.r;
  newCityDlg(!!_NEW.first, _NEW.prev || null, _NEW.fromCities);
  $('#nName').value = _NEW.name || '';
} else if (!st.name) {
  if (st.month > 0 || kind.some((k) => k)) {
    let n = 'My city',
      k = 2;
    while (hasCity(n)) n = 'My city ' + k++;
    askName(
      'Name your city',
      'Cities now save themselves under their own name. Give this one a name to keep playing.',
      n,
      (n2) => {
        st.name = n2;
        save();
        showCityName();
        toast(`Saved as "${n2}".`);
      }
    );
  } else newCityDlg(true);
} else {
  try {
    const returning = sessionStorage.getItem('tt-return-cities');
    sessionStorage.removeItem('tt-return-cities');
    if (returning === st.name) openCities();
  } catch {}
}
