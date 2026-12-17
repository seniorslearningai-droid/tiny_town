/* ---------- tools ---------- */
let tool = 'R',
  cat = 0;
const info = (k) => B[k] || Z[k] || MISC[k];
function buildTools() {
  $('#tabs').innerHTML = CATS.map(
    ([n], i) => `<button data-c="${i}" aria-pressed="${i === cat}">${n}</button>`
  ).join('');
  const L = $('#tlist');
  L.innerHTML = '';
  const GRP = {
    R: 'Residential',
    C: 'Commercial',
    I: 'Industrial',
    road: 'Other',
  }; /* small headings over each pair of zone tools, matching the demand bars */
  for (const k of CATS[cat][1]) {
    if (GRP[k]) {
      const h = document.createElement('div');
      h.className = 'tgrp';
      h.textContent = GRP[k];
      L.append(h);
    }
    const d = info(k),
      lock = (d.un || 0) > st.peak,
      b = document.createElement('button');
    b.className = 'tool';
    b.dataset.t = k;
    b.setAttribute('aria-pressed', k === tool);
    b.disabled = lock;
    const c = document.createElement('canvas');
    c.width = 80;
    c.height = 80;
    b.append(c);
    const nm = document.createElement('span');
    nm.className = 'nm';
    nm.textContent = d.n;
    if (lock) {
      const s = document.createElement('small');
      s.textContent = `At ${d.un.toLocaleString('en-US')} people`;
      nm.append(s);
    }
    const cs = document.createElement('span');
    cs.className = 'cs';
    cs.textContent = d.cost ? fmt(d.cost) : '';
    b.append(nm, cs);
    L.append(b);
    icon(c, k);
  }
  showInfo(tool);
}
$('#tabs').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) {
    cat = +b.dataset.c;
    buildTools();
  }
};
/* ---------- undo: every action remembers the tiles it changed and the money it cost ---------- */
const UA = () => ({
  pz,
  cons,
  anc,
  lw,
  lh,
  kind,
  zt,
  lv,
  tech,
  bid,
  fam,
  aban,
  outageMonths,
  den,
  age,
  pline,
  tree,
  graf,
  litter,
  fire,
  charred,
  xr,
  her,
  hv,
  bt,
});
let pre = null,
  undos = [],
  redos = [];
function beginAction() {
  pre = {
    tool,
    a: Object.fromEntries(Object.entries(UA()).map(([k, v]) => [k, v.slice()])),
    n: blds.length,
    b: blds.map((b) => b && { ...b }),
    money: st.money,
  };
}
function endAction(cancel = false) {
  if (!pre) return;
  const cur = UA(),
    tiles = [];
  for (let i = 0; i < N; i++)
    for (const k in cur)
      if (cur[k][i] !== pre.a[k][i]) {
        tiles.push(i);
        break;
      }
  const buildings = [];
  for (let id = 0; id < blds.length; id++)
    if (id >= pre.n || (pre.b[id] && !blds[id])) buildings.push([id, pre.b[id] ?? null]);
  if (tiles.length || buildings.length || pre.money !== st.money) {
    const action = {
      tool: pre.tool,
      tiles: tiles.map((i) => [i, Object.fromEntries(Object.keys(cur).map((k) => [k, pre.a[k][i]]))]),
      buildings,
      cost: pre.money - st.money,
    };
    if (cancel) swapAction(action);
    else {
      recordEdit(action);
      undos.push(action);
      if (undos.length > 30) undos.shift();
      redos.length = 0;
    }
  }
  pre = null;
  $('#undoBtn').disabled = !undos.length;
}
// Exchange only the affected tiles and building slots. The same record now
// holds the inverse edit without rolling back the rest of the simulation.
function swapAction(action) {
  const cur = UA();
  for (const [i, values] of action.tiles)
    for (const k in values) [cur[k][i], values[k]] = [values[k], cur[k][i]];
  for (const slot of action.buildings) {
    const id = slot[0];
    [blds[id], slot[1]] = [slot[1], blds[id]];
  }
  fixBlds();
  st.money += action.cost;
  action.cost = -action.cost;
  dirty();
}
function undo(redo = false) {
  const from = redo ? redos : undos;
  const action = from.at(-1);
  if (!action) return toast(redo ? 'Nothing to redo.' : 'Nothing to undo.');
  const refund = action.cost;
  if (redo && refund < 0 && !can(-refund)) return;
  swapAction(action);
  logCityEvent(redo ? 'redo' : 'undo', 'edit #' + action.eventId, refund);
  (redo ? undos : redos).push(from.pop());
  $('#undoBtn').disabled = !undos.length;
  if (redo) toast(refund < 0 ? 'Redone. Spent ' + fmt(-refund) + '.' : 'Redone.');
  else toast(refund > 0 ? 'Undone. Refunded ' + fmt(refund) + '.' : 'Undone.');
}
function selectTool(k) {
  tool = k;
  cat = CATS.findIndex((c) => c[1].includes(k));
  buildTools();
}
$('#tlist').onclick = (e) => {
  const b = e.target.closest('.tool');
  if (!b || b.disabled) return;
  tool = b.dataset.t;
  $('#tlist')
    .querySelectorAll('.tool')
    .forEach((x) => x.setAttribute('aria-pressed', x === b));
  showInfo(tool);
  if (tool !== 'inspect') closeInspect();
};
$('#tlist').onmouseover = (e) => {
  const b = e.target.closest('.tool');
  if (b) showInfo(b.dataset.t);
};
$('#tlist').onmouseleave = () => showInfo(tool);
function showInfo(k) {
  const d = info(k),
    el = $('#tinfo');
  el.innerHTML = '';
  const h = document.createElement('h3');
  h.textContent = d.n;
  const p = document.createElement('p');
  p.textContent =
    d.d +
    (d.capacity
      ? ' Capacity is ' +
        nf(d.capacity) +
        ' nearby residents. Overcrowding gradually reduces coverage as the city grows beyond 10,000 residents.'
      : '');
  el.append(h, p);
  const ch = [];
  if (d.cost) ch.push(['Costs ' + fmt(d.cost) + (Z[k] ? ' a tile' : ''), '']);
  if (d.up)
    ch.push([
      d.up < 0 ? `Earns ${fmt(-d.up)}/mo` : `${fmt(d.up * OPERATING_COST_FACTOR)}/mo upkeep`,
      d.up < 0 ? 'good' : '',
    ]);
  for (const [a, n] of [
    ['pw', 'power'],
    ['wa', 'water'],
    ['waste', 'waste'],
  ])
    if (d[a]) ch.push([`+${uN(d[a])} ${n}`, 'good']);
  if (d.fx)
    for (const f in d.fx)
      ch.push([
        (f === 'pol' ? (d.fx[f] > 0 ? '+ ' : '− ') : f === 'ugly' ? '' : '+ ') + FXN[f],
        (f === 'pol' || f === 'ugly' || f === 'crim') === d.fx[f] > 0 ? 'bad' : 'good',
      ]);
  if (ch.length) {
    const c = document.createElement('div');
    c.className = 'chips';
    for (const [t, cl] of ch) {
      const s = document.createElement('span');
      s.className = 'chip ' + cl;
      s.textContent = t;
      c.append(s);
    }
    el.append(c);
  }
}
