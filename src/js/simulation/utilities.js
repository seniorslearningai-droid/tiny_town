// Stable per lot so saving and loading never rerolls the grace period.
function outageLimit(anchor) {
  return 4 + Math.floor(hh(anchor, 817) * 5);
}
// Called once per simulated month, never during map or UI refreshes.
function waitingForUtilities(i) {
  if (!lv[i] || aban[i] || (pow[i] && wat[i])) {
    outageMonths[i] = 0;
    return false;
  }
  outageMonths[i]++;
  if (outageMonths[i] < outageLimit(i)) return true;
  outageMonths[i] = 0;
  return false;
}

// wind blows harder up high; pumps draw more water down in the valleys
function hillMul(b, k) {
  const e = elev[T(b.x, b.y)] || 0;
  if (b.t === 'wind' && k === 'pw') return 1 + 0.25 * e;
  if (b.t === 'pump' && k === 'wa') return e ? Math.max(0.7, 1 - 0.1 * e) : 1.25;
  return 1;
}
function utilities() {
  const sup = { pw: 0, wa: 0, waste: 0 },
    use = { pw: 0, wa: 0, waste: 0 };
  for (const b of blds) {
    if (!b) continue;
    const d = B[b.t];
    const szm =
      b.s && b.s < d.s
        ? b.t === 'sewage'
          ? (b.s / d.s) ** 2
          : b.t === 'solar' || b.t === 'pump'
            ? 0.1
            : 1
        : 1;
    /* older saves keep their smaller sewage plants and solar farms at their old strength */ for (const k in sup)
      sup[k] += (d[k] || 0) * hillMul(b, k) * szm;
    if (!UTIL.includes(b.t)) {
      use.pw += d.use ?? 5;
      use.wa += d.wuse ?? 3;
    }
  }
  for (let i = 0; i < N; i++)
    if (kind[i] === 3 && !aban[i] && !charred[i]) {
      const l = Math.max(lv[i], 0.5),
        z = zt[i];
      const dn = den[i] ? 2.5 : 1;
      const ux = ULT(i) ? 2.5 : 1;
      use.pw += l * (z === 1 ? 2 : z === 2 ? 3 : 4) * dn * ux;
      use.wa += l * (z === 2 ? 2 : 3) * dn * ux;
      use.waste += lv[i] * (z === 3 ? 3 : 2);
    }
  for (let i = 0; i < N; i++)
    if (kind[i] === 5 && pz[i] < 8) {
      use.pw += Math.max(lv[i], 0.3) * 5;
      use.wa += lv[i] * 2;
    }
  updateUtilitySupply(sup);
  // Keep both demand thresholds, with one shared pool of treatment capacity.
  if (st.peak < 150) use.waste = 0;
  if (st.peak >= 300) use.waste += Math.round(use.wa * 0.8);
  const ratio = (k) => (use[k] ? sup[k] / use[k] : sup[k] ? 9 : 0);
  U = { sup, use, rp: ratio('pw'), rw: ratio('wa'), wasteShort: use.waste > sup.waste };
  // power travels through connected zones, buildings, roads, railways and power lines; each network shares only its own plants
  const net = new Int32Array(N).fill(-1),
    nS = [],
    nU = [];
  let nn = 0;
  const cond = (i) =>
    kind[i] === 1 ||
    kind[i] === 2 ||
    kind[i] === 3 ||
    kind[i] === 4 ||
    kind[i] === 5 ||
    kind[i] === 6 ||
    pline[i];
  for (let i = 0; i < N; i++)
    if (cond(i) && net[i] < 0) {
      const q = [i];
      net[i] = nn;
      nS.push(0);
      nU.push(0);
      while (q.length) {
        const j = q.pop(),
          x = j % COLS,
          y = (j / COLS) | 0;
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const k = T(x + dx, y + dy);
          if (k >= 0 && net[k] < 0 && cond(k)) {
            net[k] = nn;
            q.push(k);
          }
        }
      }
      nn++;
    }
  blds.forEach((b) => {
    if (!b) return;
    const d = B[b.t],
      n = net[T(b.x, b.y)];
    if (d.pw) nS[n] += d.pw * hillMul(b, 'pw');
    else if (!UTIL.includes(b.t)) nU[n] += d.use ?? 5;
  });
  for (let i = 0; i < N; i++) if (kind[i] === 5 && pz[i] < 8) nU[net[i]] += Math.max(lv[i], 0.3) * 5;
  for (const C of PCOMP) if (C.type === 8 && C.out) nS[net[C.tiles[0]]] += C.out;
  for (let i = 0; i < N; i++)
    if (kind[i] === 3 && !aban[i]) {
      const l = Math.max(lv[i], 0.5),
        z = zt[i];
      nU[net[i]] += l * (z === 1 ? 2 : z === 2 ? 3 : 4) * (den[i] ? 2.5 : 1) * (ULT(i) ? 2.5 : 1);
    }
  const nr = nS.map((sv, k) => (nU[k] ? sv / nU[k] : sv ? 9 : 0));
  pow = new Uint8Array(N);
  wat = new Uint8Array(N);
  let unconn = 0;
  for (let i = 0; i < N; i++) {
    pow[i] = net[i] >= 0 && hh(i, 7) < nr[net[i]];
    wat[i] = hh(i, 9) < U.rw;
    if (kind[i] === 3 && !aban[i] && net[i] >= 0 && !nS[net[i]]) unconn++;
  }
  blds.forEach((b, id) => {
    if (b) {
      const n = net[T(b.x, b.y)];
      b.pow = UTIL.includes(b.t) || B[b.t].use === 0 || hh(id, 3) < nr[n];
      if (!b.pow && !nS[n]) unconn++;
    }
  });
  for (const C of PCOMP)
    C.pw = C.tiles.some((j) => pow[j])
      ? 1
      : 0; /* zones learn straight away whether they have power, so no false lightning bolts after loading */
  U.unconn = unconn;
  U.netShort = nS.some((sv, k) => sv && nU[k] > sv);
}
