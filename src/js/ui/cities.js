/* switch to another saved city: the page reloads and opens it */
function openCity(name) {
  NOSAVE = 1;
  try {
    localStorage.setItem(CUR, name);
  } catch (e) {}
  location.reload();
}
function showCityName() {
  const n = st.name || '';
  $('#cityName').textContent = n;
  $('#cityName').hidden = !n;
  document.title = n ? n + ' · Tinytown' : 'Tinytown';
}
/* every city needs a name before play starts; it is the name the city saves under */
let NAMEFN = null;
function askName(title, text, start, fn, o = {}) {
  if (!o.gen) $('#nOpen').hidden = true;
  $('#nT').textContent = title;
  $('#nP').textContent = text;
  $('#nName').value = start || '';
  $('#nErr').textContent = '';
  NAMEFN = fn;
  $('#nGen').hidden = !o.gen;
  $('#nNo').hidden = !o.cancel;
  $('#nGo').textContent = o.gen ? 'Start building' : 'OK';
  $('#nameDlg').hidden = false;
  setTimeout(() => {
    $('#nName').focus();
    $('#nName').select();
  }, 30);
}
$('#nNo').onclick = () => {
  $('#nameDlg').hidden = true;
  NAMEFN = null;
  clearTimeout(PREVT);
  if (PREVNAME) {
    const t = localStorage.getItem(CK(PREVNAME));
    let d = null;
    try {
      d = JSON.parse(t);
    } catch (e) {}
    if (d && d.cols === COLS && d.rows === ROWS && loadData(t)) {
      st.name = PREVNAME;
      init();
      showCityName();
      if (returnToCities) openCities();
    } else {
      // A different preview size requires a reload to restore the previous map.
      if (returnToCities)
        try {
          sessionStorage.setItem('tt-return-cities', PREVNAME);
        } catch {}
      openCity(PREVNAME);
    }
    PREVNAME = null;
  }
};
/* new valleys: the player picks how much of the map is water and how much of the land is hilly, or lets it be random */
const genSync = () => {
  const r = $('#nR').checked;
  $('#nWv').textContent = r ? '?' : $('#nW').value + '%';
  $('#nHv').textContent = r ? '?' : $('#nH').value + '%';
  $('#nW').disabled = $('#nH').disabled = r;
};
/* the new valley is made as soon as the window opens and remade when the sliders move, so the player sees the map before building;
   Start building keeps exactly that valley. Cancel goes back to the city being played. */
let PREVNAME = null,
  PREVT = 0;
function drawPreview() {
  const cv = $('#nMap');
  cv.width = COLS;
  cv.height = ROWS;
  const c = cv.getContext('2d'),
    w = 1,
    h = 1; /* one pixel per square, scaled up sharply */
  for (let i = 0; i < N; i++) {
    c.fillStyle = ter[i]
      ? '#3a9ad9'
      : tree[i]
        ? '#4f9a3f'
        : ['#b9c46b', '#a2b25a', '#8c9d4e', '#7a8a49', '#8d8676', '#b5b2a6'][elev[i]] || '#b9c46b';
    c.fillRect((i % COLS) * w, ((i / COLS) | 0) * h, Math.ceil(w), Math.ceil(h));
  }
}
function genPreview() {
  clearTimeout(PREVT);
  PREVT = 0;
  const r = $('#nR').checked;
  GENW = r ? null : +$('#nW').value / 100;
  GENH = r ? null : +$('#nH').value / 100;
  fresh();
  GENW = GENH = null;
  init();
  showCityName();
  drawPreview();
}
const curSize = () => {
  let b = 0,
    bd = 1e9;
  MSIZES.forEach((_, k) => {
    const d = Math.abs(mapDims(k)[0] - COLS);
    if (d < bd) {
      bd = d;
      b = k;
    }
  });
  return b;
};
const sizeSync = () => {
  const k = +$('#nS').value,
    [w, h] = mapDims(k);
  $('#nSv').textContent = w + '×' + h;
};
function sizeGo() {
  sizeSync();
  const [w, h] = mapDims(+$('#nS').value);
  if (w === COLS && h === ROWS) return;
  try {
    sessionStorage.setItem(
      'tt-new',
      JSON.stringify({
        w,
        h,
        s: +$('#nS').value,
        wt: +$('#nW').value,
        hl: +$('#nH').value,
        r: $('#nR').checked,
        name: $('#nName').value,
        prev: PREVNAME,
        fromCities: returnToCities,
        first: !PREVNAME,
      })
    );
  } catch (e) {}
  NOSAVE = 1;
  location.reload();
}
$('#nS').oninput = sizeSync;
$('#nS').onchange = sizeGo;
const previewSoon = () => {
  genSync();
  clearTimeout(PREVT);
  PREVT = setTimeout(genPreview, 180);
};
$('#nW').oninput = $('#nH').oninput = $('#nR').onchange = previewSoon;
$('#nAgain').onclick = genPreview;
let returnToCities = false;
function startNewCity(fromCities = false) {
  save();
  $('#cities').hidden = true;
  newCityDlg(false, undefined, fromCities);
}
function newCityDlg(first, prev, fromCities = false) {
  returnToCities = fromCities;
  genSync();
  $('#nS').value = curSize();
  sizeSync();
  PREVNAME = prev !== undefined ? prev : st.name || null;
  genPreview();
  const L = idx();
  $('#nOpen').hidden = !L.length;
  $('#nOpenL').innerHTML = '';
  for (const c of L) {
    const b = document.createElement('button');
    b.textContent = c.name;
    const sm = document.createElement('small');
    sm.textContent = ' ' + Math.max(0, Math.round(num0(c.pop))).toLocaleString() + ' people';
    b.appendChild(sm);
    b.onclick = () => {
      if (!cityOk(c.name)) return;
      $('#nameDlg').hidden = true;
      if (st.name && c.name !== st.name) save();
      openCity(c.name);
    };
    $('#nOpenL').appendChild(b);
  }
  askName(
    first ? 'Welcome, mayor!' : 'Start a new city',
    (first ? 'Name your city and choose its valley. ' : 'Name the new city and choose its valley. ') +
      'The city saves itself under this name as you play.',
    '',
    (n) => {
      if (PREVT) genPreview();
      PREVNAME = null;
      returnToCities = false;
      st.name = n;
      init();
      save();
      showCityName();
      toast(`Welcome to ${n}! Start with a road, some homes and a power zone.`);
    },
    { gen: true, cancel: !first }
  );
}
function nameOk(n, except) {
  if (!n) return 'Type a name for your city.';
  if (n.toLowerCase() !== String(except || '').toLowerCase() && hasCity(n))
    return `You already have a city called "${n}". Pick another name.`;
  return '';
}
$('#nGo').onclick = () => {
  const n = cleanName($('#nName').value),
    err = nameOk(n, NAMEFN?.except);
  if (err) {
    $('#nErr').textContent = err;
    $('#nName').focus();
    return;
  }
  $('#nameDlg').hidden = true;
  const f = NAMEFN;
  NAMEFN = null;
  f?.(n);
};
$('#nName').onkeydown = (e) => {
  if (e.key === 'Enter') $('#nGo').click();
};
function nameNewCity() {
  askName(
    'Name your city',
    'Every city needs a name. Your city saves itself under this name as you play, and you can find it again under Cities.',
    '',
    (n) => {
      st.name = n;
      save();
      showCityName();
      toast(`Welcome to ${n}, mayor!`);
    }
  );
}
// ---- the Save and load window ----
const cityLine = (c) => {
  const p = Math.max(0, Math.round(num0(c.pop))),
    m = Math.max(0, Math.round(num0(c.month)));
  return `${p.toLocaleString('en-US')} people · ${MON[m % 12]} ${1900 + Math.floor(m / 12)} · ${num0(c.cols)}×${num0(c.rows)}`;
};
let CL = [];
const fmtAt = (t) =>
  new Date(num0(t)).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
function openCities() {
  const saved = save();
  $('#cities').hidden = false;
  $('#cities .card').scrollTop = 0;
  const ul = $('#cList');
  CL = idx();
  ul.innerHTML = '';
  $('#cCur').textContent = st.name || '';
  const h = st.history;
  $('#cLast').textContent =
    (saved
      ? 'Last saved ' + fmtAt(LASTSAVE) + '. '
      : 'Not saved. Download a file before switching cities. ') +
    'History since ' +
    MON[h.startMonth % 12] +
    ' ' +
    (1900 + Math.floor(h.startMonth / 12)) +
    ' · ' +
    nf(h.months.length) +
    ' monthly reports · ' +
    nf(h.events.length) +
    ' events';
  const others = CL.filter((c) => c.name !== st.name);
  if (!others.length) ul.innerHTML = '<li class="empty">No other saved cities yet.</li>';
  CL.forEach((c, k) => {
    if (c.name === st.name) return;
    const li = document.createElement('li');
    li.innerHTML =
      '<div><b></b><small></small></div><button data-a="load">Open</button><button data-a="del" title="Delete" aria-label="Delete">✕</button>';
    li.querySelector('b').textContent = c.name;
    li.querySelector('small').textContent = cityLine(c) + ' · saved ' + fmtAt(c.at);
    li.dataset.k = k;
    ul.append(li);
  });
}
$('#citiesBtn').onclick = openCities;
$('#cityName').onclick = openCities;
$('#cClose').onclick = () => ($('#cities').hidden = true);
$('#cNow').onclick = () => {
  if (save()) {
    toast(`Saved "${st.name}".`);
    openCities();
  }
};
$('#cRen').onclick = () => {
  const old = st.name;
  $('#cities').hidden = true;
  askName(
    'Rename your city',
    'Pick a new name. The city keeps saving itself under the new name.',
    old,
    (n) => {
      if (n === old) return;
      st.name = n;
      logCityEvent('rename', old + ' to ' + n);
      if (save()) delCity(old);
      else {
        st.history.events.pop();
        st.name = old;
      }
      showCityName();
      if (st.name === n) toast(`Renamed to "${n}".`);
    }
  );
  NAMEFN.except = old;
};
$('#cList').onclick = (e) => {
  const b = e.target.closest('button'),
    li = e.target.closest('li');
  if (!b || !li) return;
  const c = CL[+li.dataset.k];
  if (!c) return;
  if (b.dataset.a === 'load') {
    if (!cityOk(c.name)) return;
    save();
    openCity(c.name);
  } else {
    $('#cities').hidden = true;
    ask(
      `Delete "${c.name}"?`,
      'This city will be removed from this browser for good. Download it as a file first if you might want it back.',
      'Delete',
      () => {
        delCity(c.name);
        toast(`Deleted "${c.name}".`);
        openCities();
      }
    );
  }
};
// in the Claude viewer files go through its downloads capability; elsewhere a plain download link
let DL;
const dlReady = window.claude?.use
  ? window.claude
      .use('downloads')
      .then((d) => (DL = d))
      .catch(() => (DL = null))
  : Promise.resolve((DL = null));
$('#cExport').onclick = async () => {
  const name = (cleanName(st.name) || 'tinytown') + '.json',
    data = snap();
  if (window.claude?.use) {
    await dlReady;
    if (DL) {
      try {
        await DL.save({ filename: name, data });
        toast('City file saved.');
      } catch (e) {
        toast(e?.code === 'declined' ? 'Download cancelled.' : 'Could not save the file here.');
      }
      return;
    }
  }
  const u = URL.createObjectURL(new Blob([data], { type: 'application/json' })),
    a = document.createElement('a');
  a.href = u;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 2000);
  toast('City file downloaded.');
};
$('#cImport').onclick = () => $('#cFile').click();
/* opening a file adds it to the saved cities under its own name (with a number added if that name is taken) and switches to it */
$('#cFile').onchange = (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  if (f.size > SAVEMAX) {
    toast('That file is too big to be a Tinytown city.');
    return;
  }
  const r = new FileReader();
  r.onload = () => {
    const text = String(r.result);
    let d;
    try {
      checkCity(parseSave(text));
      d = JSON.parse(text);
    } catch (err) {
      toast(errText(err));
      return;
    }
    const base = cleanName(d.st.name) || cleanName(f.name.replace(/\.json$/i, '')) || 'My city';
    let n = base,
      k = 2;
    while (hasCity(n)) n = `${base} (${k++})`;
    d.st.name = n;
    save();
    if (!writeCity(n, JSON.stringify(d), cityMeta(d))) return;
    openCity(n);
  };
  r.readAsText(f);
};
