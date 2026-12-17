function news(m) {
  logCityEvent('news', m);
  st.news.unshift([st.month || 0, m]);
  st.news.length = Math.min(st.news.length, 6);
  if (st.month !== undefined) renderNews();
}
function renderNews() {
  $('#news').innerHTML = '';
  for (const [mo, m] of st.news) {
    const li = document.createElement('li'),
      s = document.createElement('small');
    s.textContent = MON[mo % 12] + ' ' + (1900 + ((mo / 12) | 0));
    li.append(s, m);
    $('#news').append(li);
  }
}
let tt;
function toast(m, ms) {
  if (!m) return;
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('on'), ms || (m.length > 90 ? 7000 : 2600));
}
/* long messages stay up longer */

/* ---------- UI panels ---------- */
function meter(label, v, col, right, cls) {
  return `<div class="mrow"><span>${label}</span><div class="meter"><b${cls ? ` class="${cls}"` : ''} style="width:${clamp(v, 0, 100)}%;background:${col}"></b></div><em>${right ?? Math.round(v)}</em></div>`;
}
function ui() {
  $('#sDate').textContent = MON[st.month % 12] + ' ' + (1900 + ((st.month / 12) | 0));
  const sm = $('#sMoney');
  sm.textContent = fmt(st.money);
  sm.style.color = st.money < 0 ? '#ff8a80' : '';
  $('#sPop').textContent = st.pop.toLocaleString('en-US');
  $('#sHappy').textContent = st.pop ? Math.round(st.happy) + ' / 100' : '–';
  {
    const f = $('#hFill');
    f.style.width = (st.pop ? st.happy : 0) + '%';
    f.style.background = st.happy < 35 ? '#ff6b6b' : st.happy < 60 ? '#f5c518' : '#5fd37a';
  }
  $('#rank').textContent = RANKS[rankOf(st.peak)][1];
  {
    const r = rankOf(st.peak),
      nx = RANKS[r + 1];
    if (nx) {
      const lo = RANKS[r][0];
      $('#sGoal').textContent = `${nx[1]} at ${nx[0].toLocaleString('en-US')}`;
      $('#gFill').style.width = clamp((st.pop - lo) / (nx[0] - lo), 0, 1) * 100 + '%';
    } else {
      $('#sGoal').textContent = 'Top rank!';
      $('#gFill').style.width = '100%';
    }
  }
  /* the numbers up top only ever get wider: in this font a 1 is much narrower than an 8, so without this the header could re-wrap
    as money changes and push the map up or down while you build */
  for (const id of ['sDate', 'sMoney', 'sPop', 'sGoal', 'sHappy']) {
    const e = $('#' + id),
      w = Math.ceil(e.getBoundingClientRect().width);
    if (w > (e._mw || 0)) {
      e._mw = w;
      e.style.minWidth = w + 'px';
    }
  }
  for (const [k, col] of [
    ['R', 'var(--r)'],
    ['C', 'var(--c)'],
    ['I', 'var(--i)'],
  ]) {
    const v = D[k],
      b = $('#d' + k);
    b.style.background = v < 0 ? 'var(--bad)' : col;
    b.style.height = Math.abs(v) * 50 + '%';
    b.style.top = v >= 0 ? 50 - v * 50 + '%' : '50%';
  }
  const rows = [
    ['Power', 'pw', '#f5c518'],
    ['Water', 'wa', '#4aa8e8'],
    ['Waste', 'waste', '#a0805a'],
  ];
  $('#util').innerHTML = rows
    .map(([n, k, c]) => {
      const s = U.sup?.[k] || 0,
        u = U.use?.[k] || 0;
      /* green below 80% used, yellow to 90%, red to 100%, flashing red when the city uses more than it has */ const p =
        s ? (u / s) * 100 : u ? 101 : 0;
      return meter(
        n,
        p,
        p > 100 ? '#e5484d' : p >= 90 ? '#e5484d' : p >= 80 ? '#f5c518' : '#3fb85c',
        '',
        p > 100 ? 'flash' : ''
      );
    })
    .join('');
  const kv = [
    ['Jobs', Math.round(stats.jobs || 0)],
    ['Out of work', Math.round((stats.unemp || 0) * 100) + '%'],
    ['Family homes', Math.round((stats.fam || 0) * 100) + '%'],
    ['Crime', Math.round(stats.crime || 0)],
    ['Pollution', Math.round(stats.pol || 0)],
    ['Education', Math.round(stats.avgEdu || 0)],
    ['Home values', Math.round(stats.avgLv || 0)],
  ];
  renderBudget();
  $('#kv').innerHTML = kv.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  renderNews();
  if (insp >= 0) showInspect(insp);
}
function renderBudget() {
  renderLoans();
  const b = st.budget;
  const el = $('#bud');
  el.innerHTML = '';
  if (!b) {
    el.innerHTML = '<dt>Press play to collect taxes.</dt><dd></dd>';
    return;
  }
  const IN = [
      ['Taxes from homes', 'homes'],
      ['Sales tax (shops)', 'sales'],
      ['Office income tax', 'offices'],
      ['Property tax (shops & offices)', 'cprop'],
      ['Taxes from industry', 'industry'],
      ['Tourism', 'tourism'],
      ['Exports (seaport)', 'exports'],
      ['Selling spare power', 'power'],
      ['Restaurants & casinos', 'business'],
    ],
    OUT = [
      ['Building upkeep', 'services'],
      ['City workers (wages)', 'staff'],
      ['Large-city staffing & services', 'metro'],
      ['Running power, water & waste', 'utilRun'],
      ['Roads & rail', 'roads'],
      ['Heritage upkeep', 'heritage'],
      ['Loan payments', 'loans'],
    ];
  const row = (n, v, cl, tot) => {
    const dt = document.createElement('dt'),
      dd = document.createElement('dd');
    dt.textContent = n;
    dd.textContent = (v < 0 ? '−' : '+') + fmt(Math.abs(v));
    dd.className = cl;
    if (tot) {
      dt.className = 'tot';
      dd.classList.add('tot');
    }
    el.append(dt, dd);
  };
  const net = st.lastIn - st.lastOut;
  row('Each month', net, net >= 0 ? 'g' : 'r', 1);
  for (const [n, k] of IN) if (b.inc[k] >= 1) row(n, b.inc[k], 'g');
  for (const [n, k] of OUT) if (b.cost[k] >= 1) row(n, -b.cost[k], 'r');
}
const dollarsWithCents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
function renderLoans() {
  const loans = st.loans || [];
  const button = $('#loanBtn');
  button.disabled = !canBorrow();
  button.textContent = 'Borrow ' + fmt(LOAN_PRINCIPAL);
  const next = loans.reduce((sum, loan) => sum + loan.pay, 0);
  const terms =
    dollarsWithCents.format(LOAN_PAYMENT) +
    '/month for ' +
    LOAN_MONTHS / 12 +
    ' years at ' +
    ANNUAL_LOAN_RATE * 100 +
    '% annually.';
  $('#loanHint').textContent = loans.length
    ? loans.length +
      ' active · ' +
      dollarsWithCents.format(next) +
      '/month. ' +
      (canBorrow() ? MAX_LOANS - loans.length + ' more available.' : 'Loan limit reached.')
    : terms + ' Up to ' + MAX_LOANS + ' active loans.';
}
$('#loanBtn').onclick = () => {
  if (!canBorrow()) return;
  ask(
    'Borrow ' + fmt(LOAN_PRINCIPAL) + '?',
    'Pay ' +
      dollarsWithCents.format(LOAN_PAYMENT) +
      ' per month for ' +
      LOAN_MONTHS / 12 +
      ' years at ' +
      ANNUAL_LOAN_RATE * 100 +
      '% annual interest. Total repayment is ' +
      fmt(LOAN_PAYMENT * LOAN_MONTHS) +
      ', including ' +
      fmt(LOAN_PAYMENT * LOAN_MONTHS - LOAN_PRINCIPAL) +
      ' in interest.',
    'Borrow',
    borrow
  );
};
const OV = [
  ['none', 'Normal'],
  ['lval', 'Land value'],
  ['crime', 'Crime'],
  ['pol', 'Pollution'],
  ['fun', 'Fun'],
  ['edu', 'Schools'],
  ['police', 'Police'],
  ['fire', 'Fire safety'],
  ['health', 'Health'],
  ['cong', 'Traffic'],
  ['util', 'Power & water'],
];
let ov = 'none';
$('#ovl').innerHTML = OV.map(
  ([k, n]) => `<button data-ov="${k}" aria-pressed="${k === 'none'}">${n}</button>`
).join('');
$('#ovl').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  ov = b.dataset.ov;
  hideLineMap = ov === 'none' && tool === 'pline';
  if (ov !== 'none') closeInspect();
  $('#ovl')
    .querySelectorAll('button')
    .forEach((x) => x.setAttribute('aria-pressed', x === b));
};
$('#tax').oninput = (e) => {
  changeTax(+e.target.value);
  $('#taxV').textContent = st.tax + '%';
};
