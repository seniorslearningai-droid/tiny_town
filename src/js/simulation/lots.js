// tiles that share one big building: anc = top-left tile, lw x lh = lot size (stored on the top-left tile)
const rectT = (a) => {
  const ax = a % COLS,
    ay = (a / COLS) | 0,
    r = [];
  for (let dy = 0; dy < lh[a]; dy++) for (let dx = 0; dx < lw[a]; dx++) r.push(T(ax + dx, ay + dy));
  return r;
};
const lotT = (i) => rectT(anc[i]),
  lotA = (i) => lw[anc[i]] * lh[anc[i]],
  lotMul = (i) => 1 + 0.05 * (lotA(i) - 1);
const ULT = (i) => den[i] && zt[i] !== 3 && tech[i] >= 4,
  resEdu = (i, value = M.lval[i]) => clamp(M.edu[i] * 0.75 + value * 0.45 - 10, 0, 100),
  wealth = (i) => M.lval[i] / 100,
  HMIX = (i) => {
    const a = anc[i],
      v = hh(a, 733),
      ax = a % COLS,
      ay = (a / COLS) | 0,
      sky = hh(((ax / 6) | 0) * 977 + ((ay / 6) | 0) * 131, 734);
    return v < 0.35 ? 0.4 : v < 0.6 ? 0.6 : v < 0.82 ? 0.85 : sky > 0.55 ? 1.3 : 0.85;
  } /* dense blocks mix low-rise, mid-rise and towers; towers only in some 6x6 districts so they stand apart */,
  LVH = (i) => {
    if (!hv[i]) hv[i] = Math.max(1, Math.min(255, M.lval[i] | 0));
    return (1 + Math.min(1.1, Math.max(0, hv[i] - 55) / 110)) * HMIX(i);
  },
  popOf = (i) =>
    aban[i] ? 0 : (den[i] ? POPH[lv[i]] * (ULT(i) ? 2.5 : 1) : POP[lv[i]] * (fam[i] ? 1.25 : 1)) * lotMul(i);
const jobsOf = (i) =>
  aban[i]
    ? 0
    : (zt[i] === 2 ? (den[i] ? JCH : JC) : den[i] ? JIH : JI)[lv[i]] * lotMul(i) * (ULT(i) ? 2.5 : 1);
function breakLot(i) {
  const a = anc[i];
  if (a < 0 || a >= N) return;
  for (const j of rectT(a))
    if (j >= 0 && anc[j] === a) {
      anc[j] = j;
      lw[j] = 1;
      lh[j] = 1;
    }
  lw[a] = 1;
  lh[a] = 1;
  anc[a] = a;
  anc[i] = i;
  lw[i] = 1;
  lh[i] = 1;
}
function fixLots() {
  // keeps lots tidy after undo, bulldozing or rezoning
  for (let a = 0; a < N; a++) {
    if (anc[a] !== a || lw[a] * lh[a] < 2) continue;
    if (rectT(a).some((j) => j < 0 || anc[j] !== a || kind[j] !== 3 || zt[j] !== zt[a] || den[j] !== den[a]))
      breakLot(a);
  }
  for (let i = 0; i < N; i++) {
    const a = anc[i];
    if (a !== i && (anc[a] !== a || lw[a] * lh[a] < 2 || !rectT(a).includes(i))) {
      anc[i] = i;
      lw[i] = 1;
      lh[i] = 1;
    }
  }
}
function syncLot(a) {
  if (lw[a] * lh[a] < 2) return;
  for (const j of rectT(a))
    if (j !== a) {
      lv[j] = lv[a];
      aban[j] = aban[a];
      outageMonths[j] = outageMonths[a];
      tech[j] = tech[a];
      fam[j] = fam[a];
      her[j] = her[a];
      bt[j] = bt[a];
      hv[j] = hv[a];
    }
}
const consTot = (a) =>
  Math.round(2 + lw[a] * lh[a] * 0.5 + (den[a] ? 2 : 0) + (lw[a] * lh[a] >= 16 ? 12 : 0) + (ULT(a) ? 18 : 0));
// megas take about 2 years to build
// Use the completion date of the current building, not the age of the zoning.
function lifeY(a) {
  const r = hh(a + (bt[a] || 0) * 7, 611),
    lux = lv[a] >= 4 || (lv[a] >= 3 && M.lval[a] > 75) || (typeof ULT === 'function' && ULT(a));
  return lux ? 30 + 70 * r : 10 + 10 * r;
}
/* ordinary buildings last 10 to 20 years, luxury ones 30 to 100; each new building rolls its own lifespan */
const DENSE_WAIT = 5 * 12,
  STRONG_DEMAND = 0.6,
  DISTRICT_WAIT = 15 * 12;
function buildingOld(a) {
  return st.month - bt[a] >= 12 * lifeY(a);
}
function canDensify(a, demand) {
  if (charred[a] || cons[a] || her[a] || fire[a] || aban[a]) return false;
  return !lv[a] || buildingOld(a) || (demand > STRONG_DEMAND && st.month - bt[a] >= DENSE_WAIT);
}
function startCons(a) {
  cons[a] = consTot(a);
  const v = Math.max(1, Math.min(255, M.lval[a] | 0));
  for (const j of lotT(a)) {
    bt[j] = st.month;
    hv[j] = v;
  }
  if (!st.seen.cons) {
    st.seen.cons = 1;
    news('Cranes are up! New buildings take a few months to finish.');
  }
}
// heavy zones may start a big project straight away on empty neighbouring tiles
const FPC = [{}, {}, {}, {}],
  FPT = [0, 0, 0, 0];
const fpk = (w, h) => Math.min(w, h) + 'x' + Math.max(w, h);
function countFP() {
  for (let z = 1; z < 4; z++) {
    FPC[z] = {};
    FPT[z] = 0;
  }
  for (let a = 0; a < N; a++)
    if (kind[a] === 3 && anc[a] === a && lv[a]) {
      const z = zt[a],
        k = fpk(lw[a], lh[a]);
      FPC[z][k] = (FPC[z][k] || 0) + 1;
      FPT[z]++;
    }
}
/* weight that favours footprints this zone has few of, so sizes even out */
const fpW = (z, w, h) => 1 / Math.pow(1 + (FPC[z][fpk(w, h)] || 0), 1.5);
const BIGW = [
  [[1, 1], 0.3],
  [[1, 2], 0.1],
  [[2, 1], 0.1],
  [[2, 2], 0.14],
  [[2, 3], 0.07],
  [[3, 2], 0.07],
  [[3, 3], 0.1],
  [[4, 4], 0.12],
];
function bigStart(i, dm = 0) {
  const z0 = zt[i],
    C2 = [
      [1, 1],
      [1, 2],
      [2, 1],
      [1, 3],
      [3, 1],
      [2, 2],
      [2, 3],
      [3, 2],
      [3, 3],
    ],
    wt = C2.map(([w, h]) => fpW(z0, w, h) * (1 + dm * w * h * 0.15));
  let r = Math.random() * wt.reduce((p, q) => p + q, 0),
    sz = C2[0];
  for (let n = 0; n < C2.length; n++) {
    if ((r -= wt[n]) < 0) {
      sz = C2[n];
      break;
    }
  }
  const [w, h] = sz;
  if (w * h === 1) return -1;
  const z = zt[i],
    dn = den[i],
    ix = i % COLS,
    iy = (i / COLS) | 0,
    pl = [];
  for (let y = iy - h + 1; y <= iy; y++)
    for (let x = ix - w + 1; x <= ix; x++)
      if (x >= 0 && y >= 0 && x + w <= COLS && y + h <= ROWS) pl.push([x, y]);
  pl.sort(() => Math.random() - 0.5);
  for (const [x, y] of pl) {
    const L = [];
    let ok = true;
    for (let dy = 0; dy < h && ok; dy++)
      for (let dx = 0; dx < w; dx++) {
        const j = T(x + dx, y + dy);
        if (
          kind[j] !== 3 ||
          zt[j] !== z ||
          den[j] !== dn ||
          lv[j] ||
          fire[j] ||
          charred[j] ||
          aban[j] ||
          anc[j] !== j ||
          lw[j] * lh[j] !== 1 ||
          !pow[j] ||
          !wat[j] ||
          M.rd[j] > 5
        ) {
          ok = false;
          break;
        }
        L.push(j);
      }
    if (!ok) continue;
    const A = T(x, y);
    for (const j of L) {
      anc[j] = A;
      lw[j] = 1;
      lh[j] = 1;
      cons[j] = 0;
    }
    lw[A] = w;
    lh[A] = h;
    if (w * h >= 9 && !st.seen.bigNew) {
      st.seen.bigNew = 1;
      news('Developers broke ground on a big new project on empty land!');
    }
    return A;
  }
  return -1;
}
/* a negative radius makes the browser throw and the whole frame stops, which freezes the game; turned views can flip a radius, so always draw with its size */
{
  const CP = CanvasRenderingContext2D.prototype,
    el = CP.ellipse,
    ar = CP.arc;
  CP.ellipse = function (x, y, rx, ry, ...r) {
    return el.call(this, x, y, Math.abs(rx), Math.abs(ry), ...r);
  };
  CP.arc = function (x, y, r, ...q) {
    return ar.call(this, x, y, Math.abs(r), ...q);
  };
}
const BRK = new Set();
function tryMerge(a, dm = 0) {
  if (!canDensify(a, dm)) return false;
  const cw = lw[a],
    ch = lh[a],
    z = zt[a],
    dn = den[a];
  // 4x4 mega developments only grow slowly out of an established big lot (3x3 heavy, 2x2 light) that has stood 2 years
  const cap =
    !dn && z === 1 && cw * ch >= 20
      ? Math.max(30, LCAP[Math.min(LCAP.length - 1, (hh(a, 171) * LCAP.length) | 0)])
      : dn
        ? 99
        : LCAP[
            Math.min(
              LCAP.length - 1,
              ((hh(a, 171) * LCAP.length) | 0) +
                ((age[a] / 240) | 0) +
                (M.lval[a] > 80 ? 7 : M.lval[a] > 70 ? 5 : M.lval[a] > 60 ? 2 : 0)
            )
          ]; /* low density lots settle at a size of their own; very old ones slowly reach for more */
  if (
    !(z === 1 && !dn && age[a] >= 36) &&
    FPT[z] > 20 &&
    (FPC[z][fpk(cw, ch)] || 0) < (FPT[z] / FPS.length) * 0.9 &&
    Math.random() < 0.85
  )
    return;
  const sz = (dn ? HSZ : LSZ).filter(
    ([w, h]) =>
      w * h > cw * ch &&
      w * h <= cap &&
      w >= cw &&
      h >= ch &&
      (w * h < 16 || (cw * ch >= (dn ? 9 : 4) && age[a] >= 24 && lv[a] >= 3)) &&
      (w * h < 20 || (cw * ch >= 12 && age[a] >= 48 && lv[a] >= 3)) &&
      (w * h < 36 || (cw * ch >= 20 && age[a] >= 96 && lv[a] >= 3 && Math.random() < 0.15))
  );
  if (!sz.length) return;
  const mA = Math.min(...sz.map(([w, h]) => w * h));
  if (age[a] < Math.min(10, 2 + mA * 0.5) * (1 - dm * 0.6) || (mA >= 16 && lv[a] < 2)) return; // bigger buildings take a little longer
  const pool = sz.filter(
      ([w, h]) =>
        age[a] >= Math.min(10, 2 + w * h * 0.4) * (1 - dm * 0.6) &&
        (dn || Math.max(w, h) <= 2 * Math.min(w, h) || Math.random() < 0.2)
    ),
    sc = new Map(
      pool.map((p) => [
        p,
        ((Math.random() + 0.3) * fpW(z, p[0], p[1])) /
          (1 +
            (p[0] * p[1] - cw * ch) * 0.04 * (1 - Math.min(0.8, age[a] / 300 + (M.lval[a] > 70 ? 0.3 : 0)))),
      ])
    ),
    order = pool.sort((p, q) => sc.get(q) - sc.get(p)),
    ax = a % COLS,
    ay = (a / COLS) | 0;
  for (const [w, h] of order) {
    const pl = [];
    for (let y = ay - (h - ch); y <= ay; y++)
      for (let x = ax - (w - cw); x <= ax; x++)
        if (x >= 0 && y >= 0 && x + w <= COLS && y + h <= ROWS) pl.push([x, y]);
    pl.sort(() => Math.random() - 0.5);
    for (const [x, y] of pl) {
      const A = T(x, y),
        L = [];
      let ok = true;
      for (let dy = 0; dy < h && ok; dy++)
        for (let dx = 0; dx < w; dx++) {
          const j = T(x + dx, y + dy);
          if (kind[j] !== 3 || zt[j] !== z || den[j] !== dn || fire[j] || !canDensify(anc[j], dm)) {
            ok = false;
            break;
          }
          const b = anc[j],
            bx = b % COLS,
            by = (b / COLS) | 0;
          if (bx < x || by < y || bx + lw[b] > x + w || by + lh[b] > y + h) {
            if (
              (dn
                ? lw[b] * lh[b] <= Math.max(1, w * h >= 16 ? cw * ch - 1 : (cw * ch) / 2)
                : lw[b] * lh[b] <= (age[a] >= 36 ? Math.max(1, Math.floor((cw * ch) / 2)) : 1)) &&
              b !== a &&
              (!lv[b] || buildingOld(b))
            )
              BRK.add(b);
            else {
              ok = false;
              break;
            }
          }
          L.push(j);
        }
      if (!ok) {
        BRK.clear();
        continue;
      }
      for (const b of BRK) breakLot(b);
      BRK.clear();
      const nl = Math.max(...L.map((j) => lv[j]));
      for (const j of L) {
        anc[j] = A;
        lw[j] = 1;
        lh[j] = 1;
        lv[j] = nl;
        tech[j] = tech[a];
        fam[j] = fam[a];
        aban[j] = 0;
        outageMonths[j] = 0;
      }
      lw[A] = w;
      lh[A] = h;
      for (const j of L) cons[j] = 0;
      if (z !== 3) {
        const tb = Math.max(tech[a], dm > 0.6 ? 3 : dm > 0.35 ? 2 : dm > 0.15 ? 1 : 0);
        for (const j of L) tech[j] = tb;
      }
      startCons(A);
      if (!st.seen.merge) {
        st.seen.merge = 1;
        news('Neighbours combined their lots. Bigger buildings are going up!');
      }
      if (w * h >= 16 && !st.seen.mega) {
        st.seen.mega = 1;
        news(
          dn && z !== 3
            ? 'A huge 4x4 tower complex now dominates the skyline!'
            : 'A giant 4x4 development opens in town!'
        );
      }
      return true;
    }
  }
  return false;
}
