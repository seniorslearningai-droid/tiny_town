function can(cost) {
  if (st.money >= cost) return true;
  toast('Not enough money!');
  return false;
}
function clearTile(i) {
  tree[i] = 0;
}
function lineCost(i) {
  if (i >= 0 && elev[i] >= 4) return -1;
  const c0 = lineCost0(i);
  return c0 > 0 && !ter[i] && !FLAT[i] ? Math.round(c0 * 1.5) : c0;
}
function lineCost0(i) {
  if (i < 0) return -1;
  if (tool === 'highway') {
    if (kind[i] === 1) return den[i] === 2 ? 0 : xr[i] ? 300 : 80;
    if (kind[i] === 2) return ter[i] ? -1 : 300;
    if (kind[i] === 4 || (kind[i] === 3 && lv[i]) || (kind[i] && kind[i] !== 3 && kind[i] !== 6)) return -1;
    return ter[i] ? 400 : 120;
  }
  if (tool === 'pline') return pline[i] || (kind[i] && kind[i] !== 1) ? -1 : ter[i] ? 40 : 15;
  if (tool === 'avenue') {
    if (kind[i] === 1) return den[i] ? 0 : ter[i] ? 100 : 35;
    if (kind[i] === 2 && !ter[i]) return 60;
    if (kind[i] === 4 || (kind[i] === 3 && lv[i]) || (kind[i] && kind[i] !== 3 && kind[i] !== 6)) return -1;
    return ter[i] ? -1 : 60;
  }
  if (tool === 'rail' && kind[i] === 1)
    return ter[i] ? -1 : xr[i] ? 0 : den[i] === 2 ? MISC.rail.cost * 4 : MISC.rail.cost;
  if ((tool === 'road' || tool === 'bridge') && kind[i] === 2 && !ter[i]) return MISC.road.cost;
  const k = tool === 'road' || tool === 'bridge' ? 1 : 2;
  if (kind[i] === k) return 0;
  if (kind[i] === 4 || (kind[i] === 3 && lv[i]) || (kind[i] && kind[i] !== 3 && kind[i] !== 6)) return -1;
  return ter[i] ? (k === 1 ? 150 : 200) : k === 1 ? MISC.road.cost : MISC[tool].cost;
}
function hwPath(a, b) {
  const L = linePath(a, b),
    out = new Set(),
    on = new Set(L);
  for (const i of L) {
    const x = i % COLS,
      y = (i / COLS) | 0,
      hH = on.has(T(x - 1, y)) || on.has(T(x + 1, y)),
      hV = on.has(T(x, y - 1)) || on.has(T(x, y + 1)),
      h = hH || (!hV && Math.abs(b.x - a.x) >= Math.abs(b.y - a.y)),
      v = hV;
    out.add(i);
    if (h && y + 1 < ROWS) out.add(T(x, y + 1));
    if (v && x + 1 < COLS) out.add(T(x + 1, y));
    if (h && v && x + 1 < COLS && y + 1 < ROWS) out.add(T(x + 1, y + 1));
  }
  return [...out];
}
const pathFor = (a, b) => (tool === 'highway' ? hwPath(a, b) : linePath(a, b));
function linePath(a, b) {
  const cl = (p) => ({ x: clamp(p.x, 0, COLS - 1), y: clamp(p.y, 0, ROWS - 1) });
  a = cl(a);
  b = cl(b);
  const out = [];
  let { x, y } = a;
  const xf = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
  out.push(T(x, y));
  for (const leg of xf ? ['x', 'y'] : ['y', 'x'])
    if (leg === 'x')
      while (x !== b.x) {
        x += Math.sign(b.x - x);
        out.push(T(x, y));
      }
    else
      while (y !== b.y) {
        y += Math.sign(b.y - y);
        out.push(T(x, y));
      }
  return out;
}
function buildLine(a, b) {
  const path = pathFor(a, b);
  let cost = 0;
  if (tool === 'avenue' && path.some((i) => i >= 0 && ter[i] && kind[i] !== 1))
    toast('Avenues stop at water. Drag a road across first (it becomes a bridge), then widen it.');
  for (const i of path) {
    const c = lineCost(i);
    if (c > 0) cost += c;
  }

  if (!cost) return;
  if (st.money < cost) {
    toast(`Not enough money! This costs ${fmt(cost)}.`);
    return;
  }
  for (const i of path) if (lineCost(i) > 0) paint(i);
}
function paint(i) {
  if (i < 0) return;
  if (tool === 'pline') {
    if (pline[i] || (kind[i] && kind[i] !== 1)) return;
    const c = ter[i] ? 40 : 15;
    if (!can(c)) return;
    st.money -= c;
    pline[i] = 1;
    if (!kind[i]) tree[i] = 0;
    dirty();
    return;
  }
  if (tool === 'avenue' || tool === 'highway') {
    const c = lineCost(i);
    if (c <= 0 || !can(c)) return;
    st.money -= c;
    if (kind[i] === 2) {
      kind[i] = 1;
      xr[i] = 1;
    } else if (kind[i] !== 1) {
      clearTile(i);
      kind[i] = 1;
      zt[i] = 0;
      lv[i] = 0;
      age[i] = 0;
    }
    den[i] = tool === 'highway' ? 2 : 1;
    dirty();
    return;
  }
  if (tool === 'rail' && kind[i] === 1 && !ter[i]) {
    if (xr[i]) return;
    const c = lineCost(i);
    if (c <= 0 || !can(c)) return;
    st.money -= c;
    xr[i] = 1;
    dirty();
    return;
  }
  if ((tool === 'road' || tool === 'bridge') && kind[i] === 2 && !ter[i]) {
    const c = lineCost(i);
    if (c <= 0 || !can(c)) return;
    st.money -= c;
    kind[i] = 1;
    xr[i] = 1;
    den[i] = 0;
    dirty();
    return;
  }
  if (tool === 'road' || tool === 'bridge' || tool === 'rail') {
    const k = tool === 'rail' ? 2 : 1;
    if (kind[i] === k) return;
    if (kind[i] === 4 || (kind[i] === 3 && lv[i]) || (kind[i] && kind[i] !== 3 && kind[i] !== 6)) return;
    const c = ter[i] ? (k === 1 ? 150 : 200) : k === 1 ? MISC.road.cost : MISC[tool].cost;
    if (!can(c)) return;
    st.money -= c;
    clearTile(i);
    kind[i] = k;
    zt[i] = 0;
    lv[i] = 0;
    age[i] = 0;
    den[i] = 0;
    dirty();
  } else if (tool === 'bulldoze') {
    if (kind[i] === 4) {
      removeB(bid[i]);
      if (kind[i] !== 6) return;
    } /* a park comes down and its park zone goes with it */
    if (!kind[i] && !tree[i] && !pline[i]) return;
    if (!can(MISC.bulldoze.cost)) return;
    st.money -= MISC.bulldoze.cost;
    breakLot(i);
    kind[i] = 0;
    zt[i] = 0;
    lv[i] = 0;
    tech[i] = 0;
    fam[i] = 0;
    fire[i] = 0;
    charred[i] = 0;
    tree[i] = 0;
    age[i] = 0;
    aban[i] = 0;
    outageMonths[i] = 0;
    graf[i] = 0;
    pline[i] = 0;
    pz[i] = 0;
    xr[i] = 0;
    her[i] = 0;
    hv[i] = 0;
    dirty();
  }
}
function rectCells(a, b) {
  const L = [];
  for (let y = Math.min(a.y, b.y); y <= Math.max(a.y, b.y); y++)
    for (let x = Math.min(a.x, b.x); x <= Math.max(a.x, b.x); x++) L.push(T(x, y));
  return L;
}
const dozeable = (i) => i >= 0 && (kind[i] || tree[i] || pline[i]);
function dozeRect(a, b) {
  const L = rectCells(a, b).filter(dozeable);
  const t0 = tool;
  tool = 'bulldoze';
  for (const i of L) paint(i);
  tool = t0;
}
function zoneRect(a, b, z, dn = 0) {
  const L = [];
  for (let y = Math.min(a.y, b.y); y <= Math.max(a.y, b.y); y++)
    for (let x = Math.min(a.x, b.x); x <= Math.max(a.x, b.x); x++) L.push(T(x, y));
  zoneCells(L, z, dn);
}
const zoneOK = (i, z, dn) => !(i < 0 || ter[i] || kind[i] || !FLAT[i]);
const busyMsg = (L) => {
  if (L.some((i) => i >= 0 && !ter[i] && !FLAT[i]))
    toast('Too steep here: zones and buildings need flat ground. Roads and power lines can climb slopes.');
  else if (L.some((i) => i >= 0 && !ter[i] && kind[i]))
    toast('Only empty land can be zoned. Bulldoze it first (press B and drag).');
};
// dragging a zone tool along a road zones both sides of it, deep enough for big lots
function alongCells(a, b, dn) {
  const path = linePath(a, b).filter((i) => i >= 0 && kind[i] === 1),
    out = new Set(),
    dep = dn ? 4 : 3;
  path.forEach((i, k) => {
    const x = i % COLS,
      y = (i / COLS) | 0,
      nx = path[k + 1] ?? path[k - 1];
    let hz;
    if (nx !== undefined && nx !== i) hz = ((nx / COLS) | 0) === y;
    else {
      const h = [
          [1, 0],
          [-1, 0],
        ].some(([dx, dy]) => kind[T(x + dx, y + dy)] === 1),
        v = [
          [0, 1],
          [0, -1],
        ].some(([dx, dy]) => kind[T(x + dx, y + dy)] === 1);
      hz = h || !v;
    }
    for (const sg of [-1, 1])
      for (let d = 1; d <= dep; d++) {
        const j = hz ? T(x, y + sg * d) : T(x + sg * d, y);
        if (j < 0 || ter[j] || (kind[j] && kind[j] !== 3)) break;
        out.add(j);
      }
  });
  return [...out];
}
function zoneCells(L, z, dn = 0) {
  let cost = 0;
  const pc2 = Z[['', 'R', 'C', 'I'][z] + (dn ? 'H' : '')].cost;
  const cells = [];
  for (const i of L) {
    if (!zoneOK(i, z, dn)) continue;
    cells.push(i);
    cost += pc2;
  }
  if (!cells.length) {
    busyMsg(L);
    return;
  }
  if (!can(cost)) return;
  st.money -= cost;
  for (const i of cells) {
    breakLot(i);
    pline[i] = 0;
    her[i] = 0;
    hv[i] = 0;
    kind[i] = 3;
    zt[i] = z;
    den[i] = dn;
    age[i] = 0;
    aban[i] = 0;
    outageMonths[i] = 0;
    graf[i] = 0;
    lv[i] = 0;
    tech[i] = 0;
    fam[i] = 0;
    tree[i] = 0;
  }
  dirty();
}
// park zones: kind 6, filled over time by the parks department
function parkRect(a, b) {
  const cells = [];
  for (let y = Math.min(a.y, b.y); y <= Math.max(a.y, b.y); y++)
    for (let x = Math.min(a.x, b.x); x <= Math.max(a.x, b.x); x++) {
      const i = T(x, y);
      if (i < 0 || ter[i] || kind[i] || !FLAT[i]) continue;
      cells.push(i);
    }
  const cost = cells.length * Z.PK.cost;
  if (!cells.length) {
    busyMsg(rectCells(a, b));
    return;
  }
  if (!can(cost)) return;
  st.money -= cost;
  for (const i of cells) {
    breakLot(i);
    kind[i] = 6;
    zt[i] = 0;
    den[i] = 0;
    lv[i] = 0;
    aban[i] = 0;
    outageMonths[i] = 0;
    graf[i] = 0;
    tech[i] = 0;
    fam[i] = 0;
    tree[i] = 0;
    pline[i] = 0;
    age[i] = 0;
    cons[i] = 0;
  }
  dirty();
  toast('Park zone painted. Parks will appear here near roads.');
}
const PKOPT = [
  ['lawn', 2],
  ['grove', 2],
  ['monument', 1],
  ['park', 5],
  ['meadow', 4],
  ['playground', 4],
  ['rosegarden', 2],
  ['fountain', 2],
  ['formal', 2],
  ['pool', 2],
  ['ballfield', 2],
  ['track', 2],
  ['rink', 1],
];
