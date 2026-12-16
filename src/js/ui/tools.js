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
  den,
  age,
  pline,
  tree,
  graf,
  litter,
  fire,
});
let pre = null,
  undos = [];
function beginAction() {
  pre = {
    a: Object.fromEntries(Object.entries(UA()).map(([k, v]) => [k, v.slice()])),
    n: blds.length,
    b: blds.map((b) => b && { ...b }),
    money: st.money,
  };
}
function endAction() {
  if (!pre) return;
  const cur = UA(),
    tiles = [];
  for (let i = 0; i < N; i++)
    for (const k in cur)
      if (cur[k][i] !== pre.a[k][i]) {
        tiles.push(i);
        break;
      }
  const removed = pre.b.map((b, id) => (b && !blds[id] ? id : -1)).filter((id) => id >= 0);
  if (tiles.length || removed.length || blds.length > pre.n) {
    undos.push({
      tiles: tiles.map((i) => [i, Object.fromEntries(Object.keys(cur).map((k) => [k, pre.a[k][i]]))]),
      n: pre.n,
      m: blds.length,
      removed: removed.map((id) => [id, pre.b[id]]),
      cost: pre.money - st.money,
    });
    if (undos.length > 30) undos.shift();
  }
  pre = null;
  $('#undoBtn').disabled = !undos.length;
}
function undo(quiet) {
  const u = undos.pop();
  $('#undoBtn').disabled = !undos.length;
  if (!u) {
    if (!quiet) toast('Nothing to undo.');
    return;
  }
  const cur = UA();
  for (const [i, v] of u.tiles) for (const k in v) cur[k][i] = v[k];
  for (let id = u.n; id < (u.m ?? blds.length); id++) blds[id] = null;
  for (const [id, b] of u.removed) blds[id] = b;
  fixBlds(); /* only buildings made by this action go; ones the city built since stay */
  st.money += u.cost;
  dirty();
  if (!quiet) toast(u.cost > 0 ? 'Undone. Refunded ' + fmt(u.cost) + '.' : 'Undone.');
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
  if (d.up) ch.push([d.up < 0 ? `Earns ${fmt(-d.up)}/mo` : `${fmt(d.up)}/mo upkeep`, d.up < 0 ? 'good' : '']);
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
