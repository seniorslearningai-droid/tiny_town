// what makes a tile valuable: each part is [label, points]
function resLine(i) {
  const rt = isRet(i),
    w = wealth(i),
    e = resEdu(i),
    r = 0.5 + e / 130 + Math.pow(w, 1.5) * 1.3 + (rt ? 0.6 : 0);
  return (
    '<p class="hint" style="margin:2px 0 6px">' +
    (rt
      ? "<b>Retirement estate.</b> Far from jobs with a fine view, so wealthy retirees live here. They don't commute or need jobs, and pay well from savings and pensions. "
      : '') +
    'Residents: <b>' +
    (w > 0.75 ? 'wealthy' : w > 0.55 ? 'well-off' : w > 0.35 ? 'middle income' : 'modest income') +
    '</b>, <b>' +
    (e > 75 ? 'highly educated' : e > 50 ? 'well educated' : e > 25 ? 'some schooling' : 'little schooling') +
    '</b>. They pay ' +
    (r / 0.72).toFixed(1) +
    'x the tax of a modest household.</p>'
  );
}
function isRet(i) {
  return (
    kind[i] === 3 &&
    zt[i] === 1 &&
    !den[i] &&
    M.work[i] < 6 &&
    (M.wnear[i] > 0.3 || elev[i] >= 2 || M.nat[i] > 12)
  );
}
/* the same sum as lvParts, in the same order, without building the list (used every month for every square) */
function lvSum(i) {
  return (
    0 +
    20 +
    (isRet(i) ? 24 : 0) +
    Math.min(age[i], 120) / 12 +
    M.wnear[i] * 35 +
    elev[i] * 6 +
    M.nat[i] +
    M.lv[i] * 0.6 +
    M.fun[i] * 0.2 +
    M.work[i] * 0.12 +
    M.shop[i] * 0.08 +
    M.edu[i] * 0.18 +
    M.health[i] * 0.06 +
    M.police[i] * 0.06 -
    M.ugly[i] * 0.45 -
    M.pol[i] * 0.4 -
    M.crime[i] * 0.3 -
    M.lit[i] * 0.35 -
    M.traf[i] * 0.3 -
    Math.min(M.ab[i], 50) * 0.25 +
    (graf[i] ? -8 : 0)
  );
}
function lvParts(i) {
  return [
    ['Base', 20],
    ['Quiet retreat for retirees', isRet(i) ? 24 : 0],
    ['Established neighbourhood', Math.min(age[i], 120) / 12],
    ['Waterfront', M.wnear[i] * 35],
    ['Hilltop view', elev[i] * 6],
    ['Nature view', M.nat[i]],
    ['Nice buildings nearby', M.lv[i] * 0.6],
    ['Fun nearby', M.fun[i] * 0.2],
    ['Jobs within reach', M.work[i] * 0.12],
    ['Shops nearby', M.shop[i] * 0.08],
    ['Good schools', M.edu[i] * 0.18],
    ['Health care', M.health[i] * 0.06],
    ['Police', M.police[i] * 0.06],
    ['Ugly neighbours', -M.ugly[i] * 0.45],
    ['Pollution', -M.pol[i] * 0.4],
    ['Crime', -M.crime[i] * 0.3],
    ['Litter', -M.lit[i] * 0.35],
    ['Traffic', -M.traf[i] * 0.3],
    ['Empty buildings nearby', -Math.min(M.ab[i], 50) * 0.25],
    ['Graffiti', graf[i] ? -8 : 0],
  ];
}
function maps() {
  for (const k of [
    'police',
    'fire',
    'edu',
    'health',
    'fun',
    'lv',
    'pol',
    'ugly',
    'nat',
    'lit',
    'ab',
    'crim',
    'work',
    'shop',
  ])
    M[k].fill(0);
  for (let i = 0; i < N; i++)
    if (her[i] && anc[i] === i && kind[i] === 3 && lv[i])
      stamp(M.lv, (i % COLS) + lw[i] / 2, ((i / COLS) | 0) + lh[i] / 2, 4, 15);
  for (let i = 0; i < N; i++)
    if (aban[i]) stamp(M.ab, (i % COLS) + 0.5, ((i / COLS) | 0) + 0.5, 2.5, aban[i] >= 24 ? 22 : 14);
  for (let i = 0; i < N; i++)
    if (litter[i]) stamp(M.lit, (i % COLS) + 0.5, ((i / COLS) | 0) + 0.5, 1.6, litter[i] * 5);
  for (let i = 0; i < N; i++) M.lit[i] = Math.min(M.lit[i], 60);
  NUKE = blds.some((b) => b && b.t === 'nuclear');
  const eduAll =
    (blds.some((b) => b && b.t === 'univ') || PCOMP.some((C) => C.type === 3 && C.stage) ? 10 : 0) +
    (NUKE ? 12 : 0);
  calculateServiceLoads();
  zoneFx();
  parkReach(); /* whole park areas: the bigger the park, the further its fun reaches */
  for (const b of blds) {
    if (!b) continue;
    const d = B[b.t],
      c = b.s / 2;
    if (b.t === 'park') {
      b.stage = Math.min(3, Math.floor((st.month - (b.born ?? -999)) / 36));
      stamp(M.fun, b.x + c, b.y + c, d.r, b.stage * 10);
      stamp(M.lv, b.x + c, b.y + c, d.r, b.stage * 5);
    }
    if (d.fx && b.pow !== false) {
      const efficiency = facilityLoads.get(b)?.efficiency ?? 1;
      for (const k in d.fx)
        (k === 'police' || d.soft ? stampSoft : stamp)(M[k], b.x + c, b.y + c, d.r, d.fx[k] * efficiency);
    }
    if (b.t === 'station' && b.active)
      stampFade(M.lv, b.x + 1, b.y + 1, Math.max(12, (b.reach || 65) * 0.2), 25);
    if (b.t === 'park') {
      b.pier = [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0],
      ].some(([dx, dy]) => {
        const j = T(b.x + dx, b.y + dy);
        return j >= 0 && ter[j];
      });
      if (b.pier) {
        stamp(M.lv, b.x + 0.5, b.y + 0.5, 4, 15);
        stamp(M.fun, b.x + 0.5, b.y + 0.5, 4, 10);
      }
    }
  }
  for (let i = 0; i < N; i++) {
    const x = i % COLS,
      y = (i / COLS) | 0;
    if (kind[i] === 3 && zt[i] === 3 && lv[i] && !aban[i]) {
      const hv = den[i];
      stamp(M.pol, x + 0.5, y + 0.5, tech[i] ? 2 : hv ? 5 : 3, lv[i] * (tech[i] ? 4 : hv ? 20 : 9));
      if (!tech[i]) stamp(M.ugly, x + 0.5, y + 0.5, hv ? 3.5 : 2.5, lv[i] * (hv ? 12 : 6));
    }
    if (kind[i] === 5 && lv[i] && pz[i] <= 2) {
      if (pz[i] === 1) stamp(M.ugly, x + 0.5, y + 0.5, 3.5, lv[i] * 5);
      else {
        stamp(M.ugly, x + 0.5, y + 0.5, 2.5, lv[i] * 4);
        stamp(M.pol, x + 0.5, y + 0.5, 2.5, lv[i] * 4);
      }
    }
    if (tree[i] && !kind[i]) {
      M.pol[i] -= 6;
      stamp(M.nat, x + 0.5, y + 0.5, 2.5, 4);
    }
  }
  for (let i = 0; i < N; i++)
    if (kind[i] === 3 && anc[i] === i && lv[i] && !aban[i] && zt[i] !== 1) {
      const x = (i % COLS) + lw[i] / 2,
        y = ((i / COLS) | 0) + lh[i] / 2,
        ar = Math.sqrt(lw[i] * lh[i]);
      stamp(M.work, x, y, 9, lv[i] * ar * (den[i] ? 6 : 3.5));
      if (zt[i] === 2) stamp(M.shop, x, y, 6, lv[i] * ar * (den[i] ? 5 : 8));
    }
  const gp = U.wasteShort ? 15 : 0;
  for (const key of serviceViews) mapScores[key].set(M[key]);
  const CL6 = [M.police, M.fire, M.edu, M.health, M.fun, M.ugly];
  for (let i = 0; i < N; i++) {
    for (const m of CL6) m[i] = clamp(m[i], 0, 100);
    M.nat[i] = Math.min(M.nat[i], 12);
    M.work[i] = Math.min(M.work[i], 100);
    M.shop[i] = Math.min(M.shop[i], 100);
    M.lv[i] = Math.min(M.lv[i], 60);
    mapScores.edu[i] += eduAll;
    M.edu[i] = Math.min(100, M.edu[i] + eduAll);
    M.pol[i] = clamp(M.pol[i] + gp + M.traf[i] * 0.6, 0, 100);
    const score = lvSum(i);
    mapScores.lval[i] = score;
    M.lval[i] = clamp(score, 0, 100);
  }
  // road distance
  M.rd.fill(9);
  const q = [];
  for (let i = 0; i < N; i++)
    if (kind[i] === 1) {
      M.rd[i] = 0;
      q.push(i);
    }
  for (let h = 0; h < q.length; h++) {
    const j = q[h],
      x = j % COLS,
      y = (j / COLS) | 0,
      d = M.rd[j];
    if (d >= 5) continue;
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const k = T(x + dx, y + dy);
      if (k >= 0 && M.rd[k] > d + 1) {
        M.rd[k] = d + 1;
        q.push(k);
      }
    }
  }
}
