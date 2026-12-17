function portRect(a, b, pt) {
  const cost1 = Object.values(Z).find((z) => z.port === pt).cost;
  let cells = [];
  for (let y = Math.min(a.y, b.y); y <= Math.max(a.y, b.y); y++)
    for (let x = Math.min(a.x, b.x); x <= Math.max(a.x, b.x); x++) {
      const i = T(x, y);
      if (i < 0 || kind[i]) continue;
      if (ter[i] ? pt === 2 && ter[i] === 1 : FLAT[i]) cells.push(i);
    }
  if (pt === 2 && cells.some((i) => ter[i])) {
    /* piers must join land or an existing seaport */ const set = new Set(cells),
      ok = new Set(cells.filter((i) => !ter[i])),
      q = [...ok];
    for (const i of cells)
      if (ter[i] && !ok.has(i)) {
        const x = i % COLS,
          y = (i / COLS) | 0;
        if (
          [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ].some(([dx, dy]) => {
            const j = T(x + dx, y + dy);
            return j >= 0 && kind[j] === 5 && pz[j] === 2;
          })
        ) {
          ok.add(i);
          q.push(i);
        }
      }
    for (let h = 0; h < q.length; h++) {
      const x = q[h] % COLS,
        y = (q[h] / COLS) | 0;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const j = T(x + dx, y + dy);
        if (j >= 0 && set.has(j) && !ok.has(j)) {
          ok.add(j);
          q.push(j);
        }
      }
    }
    const n0 = cells.length;
    cells = cells.filter((i) => ok.has(i));
    if (cells.length < n0 && !cells.length) {
      toast('Piers must start from the shore or from a seaport.');
      return;
    }
  }
  const cost = cells.reduce((a, i) => a + cost1 * (ter[i] ? 3 : 1), 0);
  if (!cells.length) {
    busyMsg(rectCells(a, b));
    return;
  }
  if (!can(cost)) return;
  st.money -= cost;
  for (const i of cells) {
    breakLot(i);
    kind[i] = 5;
    pz[i] = pt;
    bt[i] = st.month;
    rdv[i] = 0;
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
  const C = PCOMP[PCI[cells[0]]];
  if (pt >= 3)
    toast(
      C && C.tiles.length < 9
        ? 'Make the zone at least 3x3 so it can open.'
        : [
            '',
            '',
            '',
            'University zone painted. A campus grows here as the town grows.',
            'Zoo zone painted. It opens as the town grows.',
            'Theme park zone painted. Rides go up as the town grows.',
          ][pt]
    );
  else if (pt === 2 && C && !C.quay.length) toast('Seaports must touch the water to grow.');
  else if (pt === 1 && C && C.tiles.length < 30)
    toast('An airport needs at least 30 squares of zone to open.');
  else
    toast(
      pt === 1
        ? 'Airport zone painted. It grows as the town grows.'
        : 'Seaport zone painted. Ships will come as industry grows.'
    );
}
const openT = (i) =>
  !kind[i] || kind[i] === 6 || (kind[i] === 3 && !lv[i] && !cons[i] && !aban[i] && !fire[i] && !charred[i]);
// empty land, or a zone with nothing built yet
function fits(t, x, y) {
  const s = B[t].s;
  for (let dy = 0; dy < s; dy++)
    for (let dx = 0; dx < s; dx++) {
      const i = T(x + dx, y + dy);
      if (i < 0 || ter[i] || !openT(i) || !FLAT[i]) return false;
    }
  const touches = (f) => {
    for (let k = -1; k <= s; k++)
      for (const [a, b] of [
        [x + k, y - 1],
        [x + k, y + s],
        [x - 1, y + k],
        [x + s, y + k],
      ]) {
        const i = T(a, b);
        if (i >= 0 && f(i)) return true;
      }
    return false;
  };
  if (t === 'seaport') return touches((i) => ter[i] === 1);
  return true;
}
function place(t, x, y) {
  const d = B[t];
  if (!fits(t, x, y)) {
    toast(
      steepAt(t, x, y)
        ? 'Too steep here: buildings need flat ground.'
        : !fitsIgnoringRail(t, x, y)
          ? 'No room here.'
          : t === 'station'
            ? 'Stations go right next to a railway.'
            : t === 'seaport'
              ? 'Seaports must touch the water.'
              : 'No room here.'
    );
    return;
  }
  if (blds.length >= 32000) {
    toast('This city has reached the most buildings it can hold.');
    return;
  }
  if (!can(d.cost)) return;
  st.money -= d.cost;
  const id = blds.length,
    pk = kind[T(x, y)] === 6 ? 1 : 0;
  blds.push({ t, x, y, s: d.s, born: st.month, pk });
  for (let dy = 0; dy < d.s; dy++)
    for (let dx = 0; dx < d.s; dx++) {
      const i = T(x + dx, y + dy);
      if (kind[i] === 3) breakLot(i);
      zt[i] = 0;
      den[i] = 0;
      lv[i] = 0;
      kind[i] = 4;
      bid[i] = id;
      tree[i] = 0;
      age[i] = 0;
      pline[i] = 0;
    }
  if (!st.seen[t]) {
    st.seen[t] = 1;
    news(`Ribbon cut on the first ${d.n.toLowerCase()}!`);
  }
  dirty();
  if (t === 'station') {
    const b = blds[id];
    if (!b.comps || !b.comps.size)
      toast('Station built. Draw a railway into either end of its track to connect it.');
  }
}
function fitsIgnoringRail(t, x, y) {
  const s = B[t].s;
  for (let dy = 0; dy < s; dy++)
    for (let dx = 0; dx < s; dx++) {
      const i = T(x + dx, y + dy);
      if (i < 0 || ter[i] || !openT(i) || !FLAT[i]) return false;
    }
  return true;
}
function steepAt(t, x, y) {
  const s = B[t].s;
  for (let dy = 0; dy < s; dy++)
    for (let dx = 0; dx < s; dx++) {
      const i = T(x + dx, y + dy);
      if (i >= 0 && !ter[i] && !FLAT[i]) return true;
    }
  return false;
}
/* keep buildings and their squares in step: a square marked as built with no building is cleared, and a building whose squares are gone is removed (older saves could have these after an undo) */
function fixBlds() {
  let n = 0;
  for (let i = 0; i < N; i++)
    if (kind[i] === 4 && !blds[bid[i]]) {
      kind[i] = 0;
      bid[i] = -1;
      n++;
    }
  blds.forEach((b, id) => {
    if (!b) return;
    let ok = true;
    for (let dy = 0; dy < b.s; dy++)
      for (let dx = 0; dx < b.s; dx++) {
        const i = T(b.x + dx, b.y + dy);
        if (i < 0 || kind[i] !== 4 || bid[i] !== id) ok = false;
      }
    if (ok) return;
    for (let dy = 0; dy < b.s; dy++)
      for (let dx = 0; dx < b.s; dx++) {
        const i = T(b.x + dx, b.y + dy);
        if (i >= 0 && kind[i] === 4 && bid[i] === id) {
          kind[i] = b.pk ? 6 : 0;
          bid[i] = -1;
        }
      }
    blds[id] = null;
    n++;
  });
  return n;
}
function removeB(id) {
  const b = blds[id];
  if (!b) return;
  for (let dy = 0; dy < b.s; dy++)
    for (let dx = 0; dx < b.s; dx++) {
      const i = T(b.x + dx, b.y + dy);
      kind[i] = b.pk ? 6 : 0;
      bid[i] = -1;
      age[i] = 0;
    }
  blds[id] = null;
  dirty();
}
