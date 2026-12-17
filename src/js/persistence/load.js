/* step 2 of reading a save: the city's numbers and buildings. Only fields the game knows are kept, each checked for its type and range */
const BIN = ['homes', 'sales', 'offices', 'cprop', 'industry', 'tourism', 'exports', 'power', 'business'],
  BOUT = ['services', 'staff', 'utilRun', 'roads', 'heritage', 'loans', 'metro'],
  BADKEY = new Set(['__proto__', 'constructor', 'prototype']);
function checkCity(d) {
  const s = d.st,
    n = d.cols * d.rows,
    o = {},
    bad = (w) => {
      throw SE('This city is damaged (' + w + ').');
    },
    isN = (v, lo, hi) => typeof v === 'number' && isFinite(v) && v >= lo && v <= hi;
  if (!isN(s.money, -1e15, 1e15)) bad('money');
  if (!Number.isInteger(s.month) || s.month < 0 || s.month > 1e7) bad('date');
  o.money = s.money;
  o.month = s.month;
  for (const [k, lo, hi] of [
    ['tax', 0, 100],
    ['taxF', 0, 100],
    ['taxLongTerm', 0, 100],
    ['peak', 0, 1e9],
    ['pop', 0, 1e9],
    ['happy', -1000, 1000],
    ['debtM', 0, 1e7],
    ['dodge', 0, 10],
  ])
    if (s[k] != null) {
      if (!isN(s[k], lo, hi)) bad(k);
      o[k] = s[k];
    }
  for (const k of Object.keys(s))
    if (/^last[A-Za-z0-9]{1,20}$/.test(k) && s[k] != null) {
      if (!isN(s[k], -1e15, 1e15)) bad(k);
      o[k] = s[k];
    }
  if (s.name != null) {
    if (typeof s.name !== 'string') bad('name');
    o.name = cleanName(s.name);
  }
  if (typeof s.why === 'string' && /^[A-Za-z ]{1,40}$/.test(s.why)) o.why = s.why;
  o.seen = {};
  if (s.seen != null) {
    const ks = Object.keys(s.seen);
    if (ks.length > 1000) bad('progress');
    for (const k of ks) if (/^[A-Za-z0-9_]{1,40}$/.test(k) && !BADKEY.has(k) && s.seen[k]) o.seen[k] = 1;
  }
  o.news = [];
  if (Array.isArray(s.news))
    for (const e of s.news.slice(0, 6))
      if (Array.isArray(e) && Number.isInteger(e[0]) && e[0] >= 0 && typeof e[1] === 'string')
        o.news.push([e[0], e[1].slice(0, 300)]);
  o.origTree = Array.from(s.origTree);
  if (s.loans != null) {
    // Saves from the old ten-loan limit remain playable. New borrowing stops at four.
    if (!Array.isArray(s.loans) || s.loans.length > 10) bad('loans');
    o.loans = s.loans.map((l) => {
      if (!isObj(l) || !Number.isInteger(l.left) || l.left < 1 || l.left > LOAN_MONTHS || !isN(l.pay, 0, 1e6))
        bad('loans');
      return { left: l.left, pay: l.pay };
    });
  }
  o.history = readHistory(s.history, o, n, bad);
  if (isObj(s.budget) && isObj(s.budget.inc) && isObj(s.budget.cost)) {
    const pick = (src, keys) => {
      const r = {};
      for (const k of keys)
        if (src[k] != null) {
          if (!isN(src[k], -1e15, 1e15)) bad('budget');
          r[k] = src[k];
        }
      return r;
    };
    o.budget = { inc: pick(s.budget.inc, BIN), cost: pick(s.budget.cost, BOUT) };
  }
  if (isObj(s.hiD)) {
    o.hiD = { 1: 0, 2: 0 };
    for (const z of [1, 2])
      if (s.hiD[z] != null) {
        if (!isN(s.hiD[z], 0, 1e6)) bad('demand');
        o.hiD[z] = s.hiD[z];
      }
  }
  const bl = d.blds.map((b) => {
    if (b === null) return null;
    const t = b.t;
    if (typeof t !== 'string' || !Object.hasOwn(B, t)) bad('a building');
    const r = { t };
    for (const [k, lo, hi] of [
      ['x', 0, d.cols - 1],
      ['y', 0, d.rows - 1],
      ['s', 1, Math.max(8, B[t].s)],
    ])
      if (Number.isInteger(b[k]) && b[k] >= lo && b[k] <= hi) r[k] = b[k];
      else bad('a building');
    if (b.born != null) {
      if (!isN(b.born, -1e7, 1e7)) bad('a building');
      r.born = b.born;
    }
    if (b.stage != null) {
      if (!Number.isInteger(b.stage) || b.stage < 0 || b.stage > 20) bad('a building');
      r.stage = b.stage;
    }
    if (b.pk != null) {
      if (b.pk !== 0 && b.pk !== 1) bad('a building');
      r.pk = b.pk;
    }
    for (const k of ['pow', 'pier'])
      if (b[k] != null) {
        if (typeof b[k] !== 'boolean') bad('a building');
        r[k] = b[k];
      }
    return r;
  });
  for (let i = 0; i < n; i++) {
    const v = d.bid[i];
    if (v >= bl.length) bad('a building');
    if (v >= 0 && !bl[v]) d.bid[i] = -1;
  }
  return { st: o, blds: bl };
}
let LOADERR = '';
const errText = (e) =>
  e instanceof SaveError ? e.message : 'This city could not be read. It may be damaged.';
function loadData(text) {
  try {
    const d = parseSave(text);
    if (d.cols !== COLS || d.rows !== ROWS) throw SE('The map size of this city does not match.');
    const c = checkCity(d);
    fresh();
    st = Object.assign(st, c.st);
    if (c.st.taxF == null) st.taxF = st.tax;
    ter.set(d.ter);
    elev.fill(0);
    if (d.el) elev.set(d.el);
    hillsPrep();
    tree.set(d.tree);
    kind.set(d.kind);
    zt.set(d.zt);
    lv.set(d.lv);
    tech.set(d.tech);
    bid.set(d.bid);
    fam.set(d.fam);
    if (d.den) den.set(d.den);
    if (d.aban) aban.set(d.aban);
    if (d.outageMonths) outageMonths.set(d.outageMonths);
    if (d.pline) pline.set(d.pline);
    else for (let i = 0; i < N; i++) if (kind[i] === 1) pline[i] = 1; // older saves: lines along every road
    if (d.age) age.set(d.age);
    if (d.anc) {
      anc.set(d.anc);
      lw.set(d.lw);
      lh.set(d.lh);
    }
    if (d.cons) cons.set(d.cons);
    if (d.pz) {
      // Old sewage (10) and garbage (11) tiles now form a single Waste district.
      pz.set(d.pz);
      for (let i = 0; i < N; i++) if (pz[i] === 10) pz[i] = 11;
    }
    if (d.xr) xr.set(d.xr);
    if (d.her) her.set(d.her);
    if (d.rbn) rbn.set(d.rbn);
    if (d.rdv) rdv.set(d.rdv);
    if (d.hv) hv.set(d.hv);
    if (d.charred) charred.set(d.charred);
    if (d.bt) bt.set(d.bt);
    else
      for (let i = 0; i < N; i++)
        bt[i] =
          st.month -
          Math.floor(
            hh(anc[i], 610) * Math.min(age[i], 900)
          ); /* older saves: spread out when things were built */
    blds = c.blds;
    for (const b of blds)
      if (b && b.t === 'restaurant') {
        b.t = 'park';
        b.stage = b.stage || 1;
      } /* restaurants are part of commercial zones now */
    for (let i = 0; i < N; i++)
      if (kind[i] === 1)
        den[i] =
          0; /* avenues and highways are gone: they are plain roads now (an old highway is two roads side by side, so it stays a wide road) */
    fixBlds();
    LOADERR = '';
    return true;
  } catch (e) {
    LOADERR = errText(e);
    return false;
  }
}
/* check a saved city before switching to it, so a damaged one never replaces the city being played */
function cityOk(name) {
  try {
    const d = parseSave(localStorage.getItem(CK(name)) || '');
    checkCity(d);
    return true;
  } catch (e) {
    toast(`Could not open "${name}". ${errText(e)}`);
    return false;
  }
}
setInterval(save, 10000);
addEventListener('visibilitychange', () => {
  if (document.hidden) save();
});
addEventListener('pagehide', save);
