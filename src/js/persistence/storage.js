const KEY = 'tinytown-v1' /* older versions kept the current city here */,
  IDX = 'tt-index',
  CUR = 'tt-current',
  CK = (n) => 'tt-city:' + n;
/* ---- saved cities: each city is kept under its own name, with a small list of names for the Save and load window ---- */
const cleanName = (n) =>
  String(n || '')
    .replace(/[^A-Za-z0-9 '_-]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40);
const idx = () => {
  try {
    return JSON.parse(localStorage.getItem(IDX)) || [];
  } catch (e) {
    return [];
  }
};
function setIdx(L) {
  try {
    localStorage.setItem(IDX, JSON.stringify(L));
    return true;
  } catch (e) {
    return false;
  }
}
const hasCity = (n) => idx().some((c) => c.name.toLowerCase() === String(n).toLowerCase());
let FULLWARN = 0;
function writeCity(name, data, meta) {
  try {
    localStorage.setItem(CK(name), data);
  } catch (e) {
    if (Date.now() - FULLWARN > 60000) {
      FULLWARN = Date.now();
      toast(
        'Browser storage is full, so the city could not be saved. Delete an old city in Cities, or download this one as a file.'
      );
    }
    return false;
  }
  const L = idx().filter((c) => c.name !== name);
  L.unshift({ name, at: Date.now(), ...meta });
  setIdx(L);
  return true;
}
const num0 = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
function cityMeta(d) {
  return {
    pop: Math.max(0, Math.round(num0(d.st?.pop))),
    month: Math.max(0, Math.round(num0(d.st?.month))),
    cols: num0(d.cols) || 44,
    rows: num0(d.rows) || 30,
  };
}
function delCity(n) {
  localStorage.removeItem(CK(n));
  setIdx(idx().filter((c) => c.name !== n));
}
/* cities saved by older versions sit in one big list; move each into its own place once */
function migrate() {
  try {
    const old = JSON.parse(localStorage.getItem('tinytown-cities'));
    if (!Array.isArray(old)) return;
    const L = idx();
    let skip = 0;
    for (const c of old) {
      if (!isObj(c)) continue;
      const nm = cleanName(c.name) || 'Old city';
      if (L.some((x) => x.name === nm)) continue;
      let d;
      try {
        d = parseSave(c.data);
        checkCity(d);
      } catch (e) {
        skip++;
        continue;
      }
      try {
        localStorage.setItem(CK(nm), c.data);
      } catch (e) {
        skip++;
        continue;
      }
      L.push({ name: nm, at: num0(c.at) || Date.now(), ...cityMeta(d) });
    }
    L.sort((a, b) => b.at - a.at);
    if (setIdx(L) && !skip) localStorage.removeItem('tinytown-cities');
  } catch (e) {}
}
/* the city being played saves itself under its name every 10 seconds, when the tab is hidden, and before another city opens */
function save() {
  if (NOSAVE || !st.name) return false;
  const ok = writeCity(st.name, snap(), { pop: st.pop, month: st.month, cols: COLS, rows: ROWS });
  $('#cityName').textContent = st.name + (ok ? '' : ' ⚠ not saved');
  $('#cityName').classList.toggle('unsaved', !ok);
  if (ok) {
    LASTSAVE = Date.now();
    try {
      localStorage.setItem(CUR, st.name);
      localStorage.removeItem(KEY);
    } catch (e) {}
  }
  return ok;
}
let LASTSAVE = 0;
