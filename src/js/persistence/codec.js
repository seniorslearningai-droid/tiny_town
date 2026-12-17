/* saves pack each map layer as runs of equal values ("3*40,0*12,..."); the anchor layer is stored as offsets so it packs too */
const PKEYS = [
  'ter',
  'el',
  'tree',
  'kind',
  'zt',
  'lv',
  'tech',
  'bid',
  'fam',
  'aban',
  'outageMonths',
  'pline',
  'den',
  'age',
  'anc',
  'lw',
  'lh',
  'cons',
  'pz',
  'xr',
  'bt',
  'her',
  'rbn',
  'rdv',
  'hv',
  'charred',
];
function pk(a) {
  let o = [],
    v = a[0],
    n = 1;
  for (let i = 1; i <= a.length; i++) {
    if (i < a.length && a[i] === v) {
      n++;
      continue;
    }
    o.push(n > 1 ? v + '*' + n : '' + v);
    v = a[i];
    n = 1;
  }
  return o.join(',');
}
function upk(s) {
  const o = [];
  for (const t of s.split(',')) {
    const k = t.indexOf('*');
    if (k < 0) o.push(+t);
    else {
      const v = +t.slice(0, k),
        n = +t.slice(k + 1);
      for (let j = 0; j < n; j++) o.push(v);
    }
  }
  return o;
}
function unpackSave(d) {
  if (!d || d.v !== 2) return d;
  for (const k of PKEYS) if (typeof d[k] === 'string') d[k] = upk(d[k]);
  if (d.anc) d.anc = d.anc.map((x, i) => x + i);
  delete d.v;
  return d;
}
function growSave(d) {
  d = unpackSave(d);
  if (!d || !d.kind) return d;
  const oc = d.cols || 44,
    or = d.rows || 30;
  if (!d.sz && (oc < MAPW || or < MAPH)) {
    const nc = Math.max(MAPW, oc),
      nr = Math.max(MAPH, or),
      ox = (nc - oc) >> 1,
      oy = (nr - or) >> 1,
      NN = nc * nr,
      re = (a) => (((a / oc) | 0) + oy) * nc + (a % oc) + ox;
    const out = {};
    for (const k of PKEYS) {
      if (!d[k]) continue;
      const a = new Array(NN);
      for (let Y = 0; Y < nr; Y++)
        for (let X = 0; X < nc; X++) {
          const n = Y * nc + X,
            sx = X - ox,
            sy = Y - oy,
            inside = sx >= 0 && sy >= 0 && sx < oc && sy < or,
            src = Math.min(or - 1, Math.max(0, sy)) * oc + Math.min(oc - 1, Math.max(0, sx));
          a[n] = inside
            ? k === 'anc'
              ? re(d.anc[src])
              : d[k][src]
            : k === 'ter' || k === 'el'
              ? d[k][src]
              : k === 'bid'
                ? -1
                : k === 'anc'
                  ? n
                  : k === 'lw' || k === 'lh'
                    ? 1
                    : k === 'tree'
                      ? !d.ter[src] && Math.random() < 0.18
                        ? 1
                        : 0
                      : 0;
        }
      out[k] = a;
    }
    if (d.st && Array.isArray(d.st.origTree) && d.st.origTree.length === oc * or) {
      const a = new Array(NN);
      for (let n = 0; n < NN; n++) {
        const X = n % nc,
          Y = (n / nc) | 0,
          sx = X - ox,
          sy = Y - oy;
        a[n] = sx >= 0 && sy >= 0 && sx < oc && sy < or ? d.st.origTree[sy * oc + sx] : out.tree[n];
      }
      d.st.origTree = a;
    }
    Object.assign(d, out);
    d.cols = nc;
    d.rows = nr;
    for (const b of d.blds || [])
      if (b) {
        b.x += ox;
        b.y += oy;
        delete b._s;
      }
  }
  if (!d.st?.seen?.water2) {
    const t2 = Uint8Array.from(d.ter),
      k2 = Uint8Array.from(d.kind);
    fixWater(t2, k2, d.cols, d.rows);
    for (let i = 0; i < t2.length; i++)
      if (t2[i] && !d.ter[i]) {
        d.ter[i] = 1;
        if (d.tree) d.tree[i] = 0;
      }
    if (d.st) {
      d.st.seen = d.st.seen || {};
      d.st.seen.water2 = 1;
    }
  }
  return d;
}
/* ---- reading a save safely: a city file may come from another player, so its size, map and numbers are checked before the game uses any of it.
   Step 1 (here) checks the size of the file and the map, then unpacks each map layer with a hard limit; step 2 (checkCity, in the save code) checks the city's numbers and buildings. ---- */
const SAVEMAX = 8e6 /* characters: the biggest real cities are well under 1 MB */,
  MAPMIN = 10,
  MAPMAX = 240,
  NMAX = 40000; /* the biggest map is 200x200 */
const LAYR = {
    ter: [0, 1],
    el: [0, 5],
    tree: [0, 1],
    kind: [0, 6],
    zt: [0, 3],
    lv: [0, 4],
    tech: [0, 4],
    bid: [-1, 32767],
    fam: [0, 255],
    aban: [0, 255],
    outageMonths: [0, 8],
    pline: [0, 1],
    den: [0, 2],
    age: [0, 65535],
    anc: [0, 0],
    lw: [1, 8],
    lh: [1, 8],
    cons: [0, 255],
    pz: [0, 15],
    xr: [0, 255],
    bt: [-2147483647, 2147483647],
    her: [0, 255],
    rbn: [0, 255],
    rdv: [0, 255],
    hv: [0, 255],
    charred: [0, 12],
  },
  LREQ = ['ter', 'tree', 'kind', 'zt', 'lv', 'tech', 'bid', 'fam'];
class SaveError extends Error {}
const SE = (m) => new SaveError(m),
  BADMAP = 'Part of the map in this city is damaged.',
  NOTCITY = 'That is not a Tinytown city.';
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
/* a packed layer ("3*40,0*12,...") is unpacked into exactly n squares; anything longer, shorter or odd stops straight away */
function upkSafe(s, n) {
  if (s.length > n * 24) throw SE(BADMAP);
  const a = new Int32Array(n);
  let p = 0;
  for (const t of s.split(',')) {
    const m = /^(-?\d{1,10})(?:\*(\d{1,6}))?$/.exec(t);
    if (!m) throw SE(BADMAP);
    const v = +m[1],
      c = m[2] ? +m[2] : 1;
    if (c < 1 || p + c > n) throw SE(BADMAP);
    a.fill(v, p, p + c);
    p += c;
  }
  if (p !== n) throw SE(BADMAP);
  return a;
}
function parseSave(text) {
  if (typeof text !== 'string' || !text) throw SE(NOTCITY);
  if (text.length > SAVEMAX) throw SE('That city file is too big to be a Tinytown city.');
  let d;
  try {
    d = JSON.parse(text);
  } catch (e) {
    throw SE(NOTCITY);
  }
  if (!isObj(d) || !isObj(d.st) || d.kind == null) throw SE(NOTCITY);
  if (d.v != null && d.v !== 2)
    throw SE('This city was saved by a newer Tinytown. Press F5 to get the newest game, then try again.');
  const c = d.cols ?? 44,
    r = d.rows ?? 30;
  if (
    !Number.isInteger(c) ||
    !Number.isInteger(r) ||
    c < MAPMIN ||
    r < MAPMIN ||
    c > MAPMAX ||
    r > MAPMAX ||
    c * r > NMAX
  )
    throw SE('The map size of this city is not one Tinytown can open.');
  if (
    !Array.isArray(d.blds) ||
    d.blds.length > 32000 /* building numbers are 16-bit; bulldozed ones leave an empty slot */ ||
    d.blds.some((b) => b !== null && !isObj(b))
  )
    throw SE('The buildings in this city are damaged.');
  if (d.st.seen != null && !isObj(d.st.seen)) throw SE('This city is damaged.');
  const n = c * r,
    o = { cols: c, rows: r, sz: d.sz === 1 ? 1 : 0, st: d.st, blds: d.blds };
  for (const k of PKEYS) {
    let a = d[k];
    if (a == null) {
      if (LREQ.includes(k) || ((k === 'lw' || k === 'lh') && d.anc != null)) throw SE(BADMAP);
      continue;
    }
    if (typeof a === 'string' && d.v === 2) a = upkSafe(a, n);
    else if (Array.isArray(a) && a.length === n) {
      const b = new Int32Array(n);
      for (let i = 0; i < n; i++) {
        const x = a[i];
        if (!Number.isInteger(x) || Math.abs(x) > 2147483647) throw SE(BADMAP);
        b[i] = x;
      }
      a = b;
    } else throw SE(BADMAP);
    if (k === 'anc' && d.v === 2) for (let i = 0; i < n; i++) a[i] += i;
    const [lo, hi] = k === 'anc' ? [0, n - 1] : LAYR[k];
    for (let i = 0; i < n; i++) {
      const x = a[i];
      if (x < lo || x > hi) throw SE(BADMAP);
    }
    o[k] = a;
  }
  if (!(
    Array.isArray(d.st.origTree) &&
    d.st.origTree.length === n &&
    d.st.origTree.every((x) => x === 0 || x === 1)
  ))
    d.st.origTree = Array.from(o.tree);
  const g = growSave(o);
  if (g.cols * g.rows > NMAX) throw SE('The map size of this city is not one Tinytown can open.');
  return g;
}
function snap() {
  const L = {
      ter,
      tree,
      kind,
      zt,
      lv,
      tech,
      bid,
      fam,
      aban,
      outageMonths,
      pline,
      den,
      age,
      lw,
      lh,
      cons,
      pz,
      xr,
      bt,
      her,
      rbn,
      rdv,
      hv,
      charred,
      el: elev,
    },
    d = { v: 2, sz: 1, cols: COLS, rows: ROWS, st, blds };
  for (const k in L) d[k] = pk(L[k]);
  d.anc = pk(Array.from(anc, (x, i) => x - i));
  return JSON.stringify(d);
}
