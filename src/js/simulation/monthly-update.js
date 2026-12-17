let NUKE = false;
function tick() {
  reportingMonth = st.month;
  INTICK = 1;
  try {
    advanceMonth();
  } finally {
    reportingMonth = null;
    INTICK = 0;
    if (DIRTYQ) {
      DIRTYQ = 0;
      dirty();
      UV--;
    }
  }
}
function advanceMonth() {
  INDC.clear();
  countFP();
  for (let i = 0; i < N; i++)
    if (cons[i]) {
      cons[i]--;
      if (cons[i]) continue;
      if (kind[i] === 3) for (const j of lotT(i)) bt[j] = st.month;
      else if (kind[i] === 5) bt[i] = st.month;
    }
  fixLots();
  utilities();
  const act = railNet();
  maps();
  scanDistricts();
  if (NUKE)
    for (let i = 0; i < N; i++)
      if (
        kind[i] === 3 &&
        zt[i] === 3 &&
        lv[i] &&
        !tech[i] &&
        !aban[i] &&
        anc[i] === i &&
        M.edu[i] > 25 &&
        Math.random() < 0.04
      ) {
        for (const j of lotT(i)) tech[j] = 1;
        dirty();
      }
  let retP = 0,
    hInc = 0,
    cS = 0,
    cO = 0,
    cPv = 0,
    pop = 0,
    jc = 0,
    ji = 0,
    industryTaxBase = 0,
    nR = 0,
    famN = 0,
    eduW = 0,
    lvW = 0,
    hap = 0,
    crimeS = 0,
    crimeN = 0,
    polS = 0,
    fires = updateFires();
  for (let i = 0; i < N; i++)
    if (kind[i] === 3 && lv[i] && !aban[i]) {
      const z = zt[i];
      if (z === 1) {
        const p = popOf(i),
          re = resEdu(i),
          rt = isRet(i);
        pop += p;
        if (rt) retP += p;
        eduW += re * p;
        lvW += M.lval[i] * p;
        hInc += p * homeTaxBase(i);
        nR++;
        if (fam[i]) famN++;
      } else if (z === 2) {
        const j = jobsOf(i),
          factor = 1 + sceneryTax(i);
        jc += j;
        if (den[i]) cO += j * factor;
        else cS += j * factor;
        cPv += (M.taxLand[i] * (den[i] ? 1.8 : 1) * lv[i] * factor) / 2;
      } else {
        // Keep actual jobs for demand, employment and seaport exports.
        const j = jobsOf(i);
        ji += j;
        industryTaxBase += j * (1 + sceneryTax(i));
      }
    }
  const svc =
    blds.reduce(
      (a, b) => a + (b ? (B[b.t].jobs ?? (['park', 'playground', 'fountain'].includes(b.t) ? 0 : 8)) : 0),
      0
    ) + PCOMP.reduce((a, C) => a + C.stage * (C.type === 1 ? 30 : 25) * (1 + C.tiles.length / 16), 0);
  const jobs = jc + ji + svc,
    workers = (pop - retP) * 0.55,
    unemp = workers > 0 ? Math.max(0, (workers - jobs) / workers) : 0;
  const avgEdu = pop ? eduW / pop : 0;
  // how much tax people put up with depends on the services they get: police, schools, health care and fire stations near their homes
  {
    let sw = 0,
      ss = 0;
    for (let i = 0; i < N; i++)
      if (kind[i] === 3 && zt[i] === 1 && lv[i] && !aban[i]) {
        const w = popOf(i);
        sw += w;
        ss +=
          (w *
            (Math.min(100, M.police[i]) +
              Math.min(100, M.edu[i]) +
              Math.min(100, M.health[i]) +
              Math.min(100, M.fire[i]))) /
          400;
      }
    serviceCoverage = sw ? ss / sw : 0.33;
    acceptedTaxRate = Math.round(6 + 9 * serviceCoverage);
  } /* no homes yet: the usual 9% */
  // happiness
  let hw = 0;
  const pressure = growthPressure(pop);
  M.hap.fill(0);
  const broke = st.money < 0,
    TF = st.taxF ?? st.tax,
    taxPenalty = 4 * Math.max(0, TF - acceptedTaxRate),
    g =
      (TF <= acceptedTaxRate ? (acceptedTaxRate - TF) * 2 : -taxPenalty) -
      (broke ? 10 : 0) -
      unemp * 40 -
      (U.wasteShort ? 8 : 0);
  for (let i = 0; i < N; i++)
    if (kind[i] === 3 && zt[i] === 1 && lv[i] && !aban[i]) {
      const w = popOf(i),
        h =
          62 +
          M.fun[i] * 0.22 +
          M.police[i] * 0.08 +
          M.health[i] * 0.12 +
          M.edu[i] * 0.1 -
          M.pol[i] * 0.35 -
          M.crime[i] * 0.25 -
          (pow[i] ? 0 : 25) -
          (wat[i] ? 0 : 25) -
          M.lit[i] * 0.15 -
          M.traf[i] * 0.25 -
          (graf[i] ? 4 : 0) +
          (isRet(i) ? 8 : 0) -
          expectationPenalty(i, pressure);
      M.hap[i] = clamp(h + g, 0, 100);
      hap += w * h;
      hw += w;
    }
  const rawHappy = (hw ? hap / hw : 50) + g;
  const happy = clamp(rawHappy, 0, 100);
  // protests: unhappy neighbourhoods march onto nearby roads
  let protN = 0;
  for (let i = 0; i < N; i++)
    if (prot[i]) {
      if (kind[i] !== 1 || (M.police[i] > 50 && Math.random() < 0.35)) prot[i] = 0;
      else {
        prot[i]--;
        if (prot[i]) protN++;
      }
    }
  const sad = [];
  for (let i = 0; i < N; i++) if (M.hap[i] && M.hap[i] < 40) sad.push(i);
  if (st.pop > 250 && sad.length) {
    const why = {},
      n = Math.min(sad.length, Math.ceil(sad.length / 12 + (45 - happy) / 8));
    let started = 0;
    for (let k = 0; k < n; k++) {
      const i = sad[(Math.random() * sad.length) | 0];
      if (Math.random() > (45 - M.hap[i]) / 45) continue;
      const x = i % COLS,
        y = (i / COLS) | 0,
        roads = [];
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const j = T(x + dx, y + dy);
          if (j >= 0 && kind[j] === 1 && !ter[j]) roads.push(j);
        }
      if (!roads.length) continue;
      const j = roads[(Math.random() * roads.length) | 0];
      if (!prot[j]) {
        prot[j] = 5 + ((Math.random() * 6) | 0);
        started++;
        protN++;
      }
      const w = complaint(i, unemp);
      why[w] = (why[w] || 0) + 1;
    }
    const top = Object.entries(why).sort((a, b) => b[1] - a[1])[0];
    if (top) st.why = top[0];
    if (started && st.month - (st.lastProt ?? -99) > 8) {
      st.lastProt = st.month;
      news(`Protestors march down the street: "We want ${st.why}!"`);
    }
  }
  // unhappy people drop trash, and rough blocks get tagged with graffiti
  const hasBins = U.sup.waste > 0,
    clean = !hasBins ? 0.03 : U.wasteShort ? 0.05 : 0.18;
  let litN = 0,
    grafN = 0;
  for (let i = 0; i < N; i++) {
    if (litter[i] && Math.random() < clean) litter[i]--;
    if (
      graf[i] &&
      (kind[i] !== 3 || !lv[i] || Math.random() < M.police[i] / 400 + (M.hap[i] > 60 ? 0.05 : 0))
    )
      graf[i] = 0;
    if (
      kind[i] === 3 &&
      lv[i] &&
      !graf[i] &&
      (M.crime[i] > 35 || (M.hap[i] && M.hap[i] < 30) || aban[i]) &&
      Math.random() < (aban[i] ? 0.12 : 0.03)
    )
      graf[i] = 1;
  }
  const drop = (i) => {
    const x = i % COLS,
      y = (i / COLS) | 0,
      j = T(x + ((Math.random() * 5) | 0) - 2, y + ((Math.random() * 5) | 0) - 2);
    if (j >= 0 && !ter[j] && kind[j] !== 4 && litter[j] < 10) litter[j]++;
  };
  for (const i of sad) if (Math.random() < (40 - M.hap[i]) / 60) drop(i);
  if (U.wasteShort) for (let i = 0; i < N; i++) if (kind[i] === 3 && lv[i] && Math.random() < 0.04) drop(i);
  for (let i = 0; i < N; i++) {
    if (litter[i] > 2) litN++;
    if (graf[i]) grafN++;
  }
  if (litN > 12 && st.month - (st.lastLit ?? -99) > 18) {
    st.lastLit = st.month;
    news(
      U.wasteShort
        ? 'Waste is overflowing onto the sidewalks!'
        : 'Grumpy residents are dropping litter in the streets.'
    );
  }
  if (grafN > 8 && st.month - (st.lastGraf ?? -99) > 18) {
    st.lastGraf = st.month;
    news('Graffiti is spreading across rough neighbourhoods.');
  }
  const pc = new Float32Array(N);
  for (let i = 0; i < N; i++) if (prot[i]) stamp(pc, (i % COLS) + 0.5, ((i / COLS) | 0) + 0.5, 3, 14);
  const air = updateDemand({ broke, act, pop, ji, jobs, workers, happy, jc, unemp, avgEdu });
  // growth
  const dz = [0, D.R, D.C, D.I];
  const demandWithoutExcessTax = housingDemand(
    jobs,
    workers,
    clamp(rawHappy + taxPenalty, 0, 100),
    broke ? -0.3 : 0
  );
  // traffic: every home, shop and factory sends cars onto the roads near it
  const trips = new Float32Array(N),
    stn = new Float32Array(N);
  for (const b of blds)
    if (b && b.t === 'station' && b.active) {
      b.rail = railShare(b);
      b.reach = railReach(b);
      stampFade(stn, b.x + 1, b.y + 1, b.reach, b.rail);
    }
  for (let i = 0; i < N; i++)
    if (kind[i] === 3 && lv[i] && !aban[i]) {
      const z = zt[i],
        x = i % COLS,
        y = (i / COLS) | 0;
      let tr =
        (z === 1 ? popOf(i) * (isRet(i) ? 0.12 : den[i] ? 0.5 : 0.33) : jobsOf(i) * 0.6) *
        (1 - Math.min(0.95, stn[i]));
      const rs = [];
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) {
          const j = T(x + dx, y + dy);
          if (j >= 0 && kind[j] === 1 && Math.abs(dx) + Math.abs(dy) <= 4) rs.push(j);
        }
      for (const j of rs) trips[j] += tr / rs.length;
    }
  for (let pass = 0; pass < 3; pass++) {
    const nx = trips.slice();
    for (let i = 0; i < N; i++)
      if (kind[i] === 1) {
        let sm = 0,
          n = 0;
        const x = i % COLS,
          y = (i / COLS) | 0;
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const j = T(x + dx, y + dy);
          if (j >= 0 && kind[j] === 1) {
            sm += trips[j];
            n++;
          }
        }
        if (n) nx[i] = trips[i] * 0.5 + (sm / n) * 0.5;
      }
    trips.set(nx);
  }
  /* quiet streets: through traffic avoids roads lined mostly with houses */
  for (let i = 0; i < N; i++)
    if (kind[i] === 1 && den[i] !== 2) {
      const x = i % COLS,
        y = (i / COLS) | 0;
      let lt = 0,
        zn = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const j = T(x + dx, y + dy);
          if (j < 0 || kind[j] !== 3 || !lv[j]) continue;
          zn++;
          if (zt[j] === 1 && !den[j]) lt++;
        }
      if (zn) trips[i] *= 1 - (0.45 * lt) / zn;
    }
  for (let i = 0; i < N; i++)
    if (kind[i] === 1 && stn[i] > 0)
      trips[i] *=
        1 - Math.min(0.85, stn[i]) * 0.6; /* people passing through near a station ride the train too */
  M.traf.fill(0);
  let jam = 0;
  {
    const hw = [],
      dh = new Int16Array(N).fill(99),
      src = new Int32Array(N).fill(-1);
    for (let i = 0; i < N; i++)
      if (kind[i] === 1 && den[i] === 2) {
        hw.push(i);
        dh[i] = 0;
        src[i] = i;
      }
    if (hw.length) {
      const q = hw.slice();
      for (let h = 0; h < q.length; h++) {
        const j = q[h];
        if (dh[j] >= 8) continue;
        const x = j % COLS,
          y = (j / COLS) | 0;
        for (const [a, b] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const k = T(x + a, y + b);
          if (k >= 0 && kind[k] === 1 && dh[k] > dh[j] + 1) {
            dh[k] = dh[j] + 1;
            src[k] = src[j];
            q.push(k);
          }
        }
      }
      for (let i = 0; i < N; i++)
        if (dh[i] > 0 && dh[i] <= 8) {
          const mv = trips[i] * 0.6 * (1 - dh[i] / 9);
          trips[i] -= mv;
          trips[src[i]] += mv;
        } // drivers head for the nearest highway
      for (let p = 0; p < 8; p++) {
        const nx = trips.slice();
        for (const i of hw) {
          const x = i % COLS,
            y = (i / COLS) | 0;
          let sm = 0,
            n = 0;
          for (const [a, b] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            const k = T(x + a, y + b);
            if (k >= 0 && kind[k] === 1 && den[k] === 2) {
              sm += trips[k];
              n++;
            }
          }
          if (n) nx[i] = trips[i] * 0.4 + (sm / n) * 0.6;
        }
        trips.set(nx);
      }
    }
  }
  for (let i = 0; i < N; i++) {
    const cap = kind[i] === 1 ? (roadWide(i) ? 60 : 30) : 30;
    M.cong[i] = kind[i] === 1 ? Math.min(100, (trips[i] / cap) * 50) : 0;
    const cg = trips[i] / cap;
    mapScores.cong[i] = kind[i] === 1 ? cg * 100 : 0;
    if (kind[i] === 1 && cg > 0.8) {
      stamp(M.traf, (i % COLS) + 0.5, ((i / COLS) | 0) + 0.5, 2, (cg - 0.8) * 40);
      if (cg > 1) jam++;
    }
  }
  for (let i = 0; i < N; i++) M.traf[i] = Math.min(M.traf[i], 60);
  let abN = 0,
    crumN = 0,
    collapsed = 0,
    eduCap = 0;
  // New vacancies by primary cause, then reoccupations, in history column order.
  const vacancies = [0, 0, 0, 0, 0, 0, 0];
  const grow = (i) => {
    if (waitingForUtilities(i)) return;
    const L = lotT(i),
      z = zt[i],
      ok = Math.min(...L.map((j) => M.rd[j])) <= 5 && pow[i] && wat[i],
      d = dz[z];
    // bad areas: people move out, the building is boarded up, then it crumbles and finally collapses
    const unsafe = !ok || M.crime[i] > (z === 3 ? 75 : 62);
    const bad = unsafe || (z === 1 && M.hap[i] && M.hap[i] < 18) || d < -0.6;
    const exitChance =
      z === 1 && !unsafe ? housingExitChance(d, demandWithoutExcessTax, M.hap[i], taxPenalty) : 0.15;
    if (lv[i] && (aban[i] || bad)) {
      const wasEmpty = aban[i] > 0;
      const cut = !pow[i] || !wat[i];
      if (bad) {
        if (aban[i] || cut || Math.random() < exitChance) aban[i] += cut ? 2 : 1;
      } else aban[i] = Math.max(0, aban[i] - 3);
      if (!wasEmpty && aban[i]) {
        if (!pow[i]) vacancies[0]++;
        else if (!wat[i]) vacancies[1]++;
        else if (!ok) vacancies[2]++;
        else if (unsafe) vacancies[3]++;
        else if (z === 1 && M.hap[i] && M.hap[i] < 18) vacancies[4]++;
        else vacancies[5]++;
      } else if (wasEmpty && !aban[i]) vacancies[6]++;
      if (cut && aban[i] >= 24) {
        for (const j of L) {
          aban[j] = 0;
          lv[j] = 0;
          fam[j] = 0;
          graf[j] = 0;
          age[j] = 0;
        }
        breakLot(i);
        collapsed++;
        if (st.month - (st.lastCut ?? -99) > 12) {
          st.lastCut = st.month;
          news(
            !pow[i]
              ? 'After prolonged power loss, a building was abandoned and torn down. It will be rebuilt once power is back.'
              : 'After prolonged water loss, a building was abandoned and torn down. It will be rebuilt once water is back.'
          );
        }
        return;
      }
      if (aban[i] >= 48) {
        for (const j of L) {
          aban[j] = 0;
          lv[j] = 0;
          fam[j] = 0;
          graf[j] = 0;
          age[j] = 0;
          litter[j] = Math.min(10, litter[j] + 4);
        }
        breakLot(i);
        collapsed++;
        return;
      }
      if (aban[i]) {
        abN += L.length;
        if (aban[i] >= 24) crumN += L.length;
        return;
      }
    }
    const eNeed = den[i] ? 35 : 15;
    if (z === 2 && lv[i] && M.edu[i] < eNeed) eduCap += L.length;
    if (z === 1) fam[i] = lv[i] && !den[i] && M.fun[i] > 35 && M.crime[i] < 40 ? 1 : 0;
    if (!canDensify(i, d)) return;
    const rich = z === 1 && !den[i] && age[i] >= 36;
    if (
      ok &&
      !cons[i] &&
      (d > -0.2 || rich) &&
      lv[i] >= 1 &&
      Math.random() < 0.3 + Math.max(0, d) * 0.7 + (rich ? 0.4 : 0)
    ) {
      if (tryMerge(i, Math.max(0, d))) return;
      /* a single house boxed in by bigger lots is bought up by a neighbour instead */
      if (rich && lw[i] * lh[i] === 1) {
        const x = i % COLS,
          y = (i / COLS) | 0;
        for (const [a2, b2] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const j = T(x + a2, y + b2);
          if (j < 0 || kind[j] !== 3 || zt[j] !== 1 || den[j]) continue;
          const n2 = anc[j];
          if (n2 !== i && lv[n2] && !cons[n2] && !aban[n2] && !her[n2] && tryMerge(n2, Math.max(0, d)))
            return;
        }
      }
    } // settled neighbours combine lots into bigger buildings
    if (Math.random() > 0.35) return;
    if (!ok) return;
    let cap = z === 3 ? 3 : M.lval[i] < 30 ? 1 : M.lval[i] < 55 ? 2 : 3;
    if (z === 1 && M.crime[i] > 65) cap = 1;
    if (z === 2) {
      if (M.edu[i] < eNeed) cap = 1;
      else if (den[i] && M.edu[i] < 55) cap = Math.min(cap, 2);
    } // commerce needs schooling
    if (z !== 3 && cap === 3 && age[i] >= (d > 0.5 ? 30 : 96) && M.lval[i] > (d > 0.5 ? 50 : 58)) cap = 4; // strong demand pushes buildings taller sooner
    if ((lv[i] > cap && Math.random() < 0.08) || (d < -0.3 && Math.random() < -d * exitChance)) {
      if (lv[i] && buildingOld(i)) lv[i]--;
    } else if (d > 0 && lv[i] < cap && Math.random() < d * 0.6 * (den[i] ? 0.45 : 1)) {
      let g = i;
      if (!lv[i] && (den[i] || z === 3) && lw[i] * lh[i] === 1) {
        const A = bigStart(i, d);
        if (A >= 0) g = A;
      }
      lv[g]++;
      startCons(g);
      if (z === 3) tech[g] = M.edu[i] > (NUKE ? 25 : 45) ? 1 : 0;
      else if (den[i]) {
        const tb = d > 0.6 ? 3 : d > 0.35 ? 2 : d > 0.15 ? 1 : 0;
        for (const j of lotT(g)) tech[j] = tech[j] >= 4 ? tech[j] : tb;
      }
      if (lv[i] === 4 && !st.seen.lv4) {
        st.seen.lv4 = 1;
        news('A grand new building rises in an established neighbourhood!');
      }
    }
    if (
      den[i] &&
      z !== 3 &&
      lv[i] >= 3 &&
      !cons[i] &&
      !ULT(i) &&
      (st.hiD?.[z] || 0) >= 120 &&
      st.pop >= 2000 &&
      d > 0.2 &&
      M.lval[i] > 55 &&
      Math.random() < 0.12
    ) {
      for (const j of lotT(i)) tech[j] = 4;
      startCons(i);
      if (!st.seen.ultra) {
        st.seen.ultra = 1;
        news('Our first ultra-dense supertall tower is going up!');
      }
    }
  };
  for (let i = 0; i < N; i++) {
    if (kind[i] !== 3 || fire[i] || anc[i] !== i) continue;
    grow(i);
    syncLot(anc[i]);
  }
  for (let i = 0; i < N; i++) if (age[i] < 60000) age[i]++;
  /* buildings wear out after 10 to 20 years (luxury ones 30 to 100); they are rebuilt a few at a time, and a few old ones become heritage landmarks */
  /* older saves made many small houses heritage, which froze whole suburbs; they lose the status so they can merge and rebuild */
  let HERN = 0,
    LOTN = 0;
  for (let i = 0; i < N; i++) {
    if (kind[i] !== 3 || anc[i] !== i) continue;
    LOTN++;
    if (her[i] && zt[i] === 1 && !den[i] && lw[i] * lh[i] < 4) {
      for (const j of lotT(i)) her[j] = 0;
    } else if (her[i]) HERN++;
  }
  const HERMAX = Math.max(3, LOTN * 0.1);
  if (HERN > HERMAX * 1.5) {
    const keep = HERMAX / HERN;
    HERN = 0;
    for (let i = 0; i < N; i++) {
      if (kind[i] !== 3 || anc[i] !== i || !her[i]) continue;
      if (hh(i, 656) > keep) {
        for (const j of lotT(i)) her[j] = 0;
      } else HERN++;
    }
  } /* too many landmarks: keep a fair sample, the rest can renew again */
  /* landmarks must be varied: each kind of building (zone, density, height, footprint) holds at most 15% of the heritage places */
  const HKEY = (i) =>
      zt[i] +
      '-' +
      den[i] +
      '-' +
      Math.min(4, lv[i]) +
      '-' +
      (lw[i] * lh[i] < 4 ? 0 : lw[i] * lh[i] < 9 ? 1 : lw[i] * lh[i] < 20 ? 2 : 3) +
      '-' +
      (zt[i] === 3 && tech[i] ? 1 : 0) +
      (ULT(i) ? 'u' : ''),
    HKC = new Map(),
    HKMAX = Math.max(1, Math.ceil(HERMAX * 0.15));
  for (let i = 0; i < N; i++) {
    if (kind[i] !== 3 || anc[i] !== i || !her[i]) continue;
    const k = HKEY(i),
      n = HKC.get(k) || 0;
    if (n >= HKMAX) {
      for (const j of lotT(i)) her[j] = 0;
      HERN--;
    } else HKC.set(k, n + 1);
  }
  for (let i = 0; i < N; i++) {
    if (kind[i] !== 3 || anc[i] !== i || !lv[i] || cons[i] || aban[i] || her[i] || fire[i]) continue;
    const z = zt[i],
      yrs = (st.month - bt[i]) / 12;
    if (!buildingOld(i) || Math.random() > 0.04) continue;
    if (
      yrs >= 30 &&
      !(z === 1 && !den[i] && lw[i] * lh[i] < 4) &&
      HERN < HERMAX &&
      (HKC.get(HKEY(i)) || 0) < HKMAX &&
      Math.random() <
        (0.03 + (M.lval[i] > 70 ? 0.06 : 0) + (lv[i] >= 3 ? 0.04 : 0)) * (HKC.get(HKEY(i)) ? 1 : 3)
    ) {
      HERN++;
      HKC.set(HKEY(i), (HKC.get(HKEY(i)) || 0) + 1);
      for (const j of lotT(i)) her[j] = 1;
      if (st.month - (st.lastHer ?? -99) > 24) {
        st.lastHer = st.month;
        news(
          `A ${Math.round(yrs)}-year-old building is now a heritage landmark. The city will look after it for good.`
        );
      }
    } else {
      const L = lotT(i);
      for (const j of L) rbn[j] = (rbn[j] % 250) + 1 + ((Math.random() * 3) | 0);
      if (lw[i] * lh[i] > 1 && (den[i] || z === 3 || M.lval[i] > 40)) {
        if (dz[z] > 0.3 && lv[i] < 4) lv[i]++;
        startCons(i);
        syncLot(i);
      } else {
        breakLot(i);
        for (const j of L) if (lv[j]) startCons(j);
      }
      if (st.month - (st.lastRe ?? -99) > 36) {
        st.lastRe = st.month;
        news('An old building is being torn down and rebuilt.');
      }
    }
  }
  if (collapsed && st.month - (st.lastCol ?? -99) > 12) {
    st.lastCol = st.month;
    news('An abandoned building collapsed into rubble.');
  } else if (abN > 4 && st.month - (st.lastAb ?? -99) > 24) {
    st.lastAb = st.month;
    news('People are moving out of rough areas. Buildings stand empty.');
  }
  // crime
  for (let i = 0; i < N; i++) {
    if (kind[i] === 3 && lv[i]) {
      M.crime[i] = clamp(
        6 +
          lv[i] * (zt[i] === 1 && den[i] ? 9 : 6) +
          (M.edu[i] < 25 && st.pop > 150 ? 14 : 0) -
          M.edu[i] * 0.1 +
          unemp * 60 -
          M.police[i] * 0.7 -
          M.fun[i] * 0.08 +
          M.crim[i] * 0.6 +
          pc[i] +
          Math.min(M.ab[i], 50) * 0.2 +
          (zt[i] === 1 && !aban[i] ? Math.max(0, 40 - M.hap[i]) * 0.3 : 0),
        0,
        100
      );
      crimeS += M.crime[i];
      crimeN++;
      polS += M.pol[i];
    } else M.crime[i] = 0;
  }
  const avgLv = settleBudget({
    pop,
    lvW,
    happy,
    air,
    act,
    hInc,
    cS,
    cO,
    svc,
    avgEdu,
    cPv,
    ji,
    industryTaxBase,
  });

  st.pop = Math.round(pop);
  st.happy = happy;
  hasMonthlyMapData = true;
  st.month++;
  redevelopDistricts();
  growParks();
  let grant = 0;
  stats = {
    eduCap,
    jobs,
    unemp,
    fam: nR ? famN / nR : 0,
    crime: crimeN ? crimeS / crimeN : 0,
    pol: crimeN ? polS / crimeN : 0,
    avgEdu,
    avgLv,
    fires,
    act,
    prot: protN,
    litN,
    grafN,
    abN,
    crumN,
    jam,
  };
  // milestones
  if (st.pop > st.peak) {
    const before = rankOf(st.peak);
    st.peak = st.pop;
    const after = rankOf(st.peak);
    if (after > before) {
      const all = { ...MISC, ...Z, ...B },
        un = Object.keys(all)
          .filter(
            (k) =>
              CATS.some((c) => c[1].includes(k)) &&
              (all[k].un || 0) <= st.peak &&
              (all[k].un || 0) > RANKS[before][0]
          )
          .map((k) => all[k].n);
      let cash = 0;
      for (let r = before + 1; r <= after; r++) cash += RANKCASH[r] || 0;
      st.money += cash;
      grant = cash;
      logCityEvent('rank grant', RANKS[after][1], cash);
      const m =
        `Tinytown is now a ${RANKS[after][1]}! The state sends a ${fmt(cash)} grant.` +
        (un.length ? ` New: ${un.join(', ')}.` : '');
      toast(m);
      news(m);
      celebrate(RANKS[after][1], cash, un);
      buildTools();
    }
  }
  reportMonth({ workers, collapsed, vacancies, grant });
  adjustTaxResponse();
  advise();
  ui();
}
