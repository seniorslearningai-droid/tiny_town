/* ---------- inspect ---------- */
function closeInspect() {
  insp = -1;
  $('#inspect').hidden = true;
}
function showInspect(i) {
  insp = i;
  const el = $('#inspect');
  el.hidden = false;
  const z = zt[i];
  let title,
    sub = '';
  if (kind[i] === 4) {
    const b = blds[bid[i]];
    title = B[b.t].n;
    sub =
      b.t === 'park'
        ? [
            'A brand new park.',
            'Flower gardens have been planted.',
            'Gardens and a running track.',
            'Gardens, running track, fountain and play corner.',
          ][b.stage || 0] + (b.pier ? ' Has a pier!' : '')
        : b.t === 'station'
          ? b.active
            ? `Trains running! They take up to ${Math.round(Math.min(0.95, b.rail || 0.5) * 100)}% of car trips off the roads near this station (strongest nearby, fading out about ${b.reach || 33} squares away; more connected stations reach further). Longer lines take more.`
            : 'Needs a railway to a second station.'
          : b.pow === false
            ? 'No power!'
            : '';
  } else if (kind[i] === 3 && charred[i]) {
    title = 'Burned-out lot';
    sub =
      'No tax income. Cleanup has ' +
      charred[i] +
      ' month' +
      (charred[i] === 1 ? '' : 's') +
      ' left before development can resume.';
  } else if (kind[i] === 3) {
    const a = anc[i],
      n = lw[a] * lh[a];
    title =
      (ULT(i) ? (z === 1 ? 'Supertall apartment tower' : 'Supertall office tower') : ZN[z][den[i] ? 1 : 0]) +
      (lv[i] ? (lv[i] === 4 ? ' · landmark' : ` · level ${lv[i]}`) : ' · empty lot') +
      (n > 1 ? ` · ${lw[a]}×${lh[a]} lot` : '');
    sub = fire[i]
      ? 'On fire!'
      : aban[i]
        ? aban[i] >= 24
          ? 'Crumbling and abandoned. It will collapse unless the area improves.'
          : 'Abandoned. Nobody lives or works here.'
        : M.rd[i] > 5
          ? 'Too far from a road (more than 5 tiles).'
          : !pow[i]
            ? 'No power.'
            : !wat[i]
              ? 'No water.'
              : z === 1 && lv[i]
                ? `${Math.round(popOf(i) * lotA(i))} residents${fam[i] ? ', a family home' : ''}`
                : z === 3 && tech[i]
                  ? `Clean tech industry, ${Math.round(jobsOf(i) * lotA(i))} jobs`
                  : lv[i]
                    ? `${Math.round(jobsOf(i) * lotA(i))} jobs` +
                      (z === 3
                        ? den[i]
                          ? '. Factories make lots of smog.'
                          : '. Hires workers with little schooling.'
                        : '')
                    : WHY[whyNot(i)] || 'Waiting to grow.';
    if (outageMonths[a] && (!pow[a] || !wat[a])) {
      const left = outageLimit(a) - outageMonths[a];
      sub += ` Restore ${!pow[a] && !wat[a] ? 'power and water' : !pow[a] ? 'power' : 'water'} within ${left} more month${left === 1 ? '' : 's'} to prevent abandonment.`;
    }
    if (z === 2 && lv[i] && !aban[i] && M.edu[i] < (den[i] ? 55 : 15))
      sub += ' Needs more education nearby to grow (build a school).';
  } else if (kind[i] === 6) {
    title = 'Park zone';
    sub =
      M.rd[i] > 3
        ? 'Too far from a road. Parks need a road within 3 tiles.'
        : 'The parks department will build something fun here when the city can afford it.';
  } else if (kind[i] === 5) {
    const C = PCOMP[PCI[i]];
    title = PNAME[pz[i]][C ? C.stage : 0];
    sub = C ? portHint(C) : '';
  } else
    title =
      kind[i] === 1 && xr[i]
        ? den[i] === 2
          ? 'Railway bridge over highway'
          : den[i]
            ? 'Avenue level crossing'
            : 'Level crossing'
        : kind[i] === 1
          ? den[i] === 2
            ? ter[i]
              ? 'Highway bridge'
              : 'Highway'
            : den[i]
              ? ter[i]
                ? 'Avenue bridge'
                : 'Avenue'
              : ter[i]
                ? 'Bridge'
                : 'Road'
          : kind[i] === 2
            ? ter[i]
              ? 'Rail bridge'
              : 'Railway'
            : ter[i]
              ? 'River'
              : tree[i]
                ? 'Woods'
                : 'Open land';
  if (kind[i] === 4) {
    const b = blds[bid[i]];
    const load = facilityLoads.get(b);
    if (load)
      sub +=
        ' Serves ' +
        nf(load.residents) +
        ' nearby residents. Capacity is ' +
        nf(load.capacity) +
        '. Coverage strength is ' +
        nf(load.efficiency * 100) +
        '%.';
    if (b && b.pk) title += ' · park zone';
    if (b && b.born != null)
      sub += ` ${b.pk ? 'Built by the parks department' : 'Opened'} in ${1900 + Math.floor(b.born / 12)}.`;
  }
  if (!ter[i] && (!kind[i] || kind[i] === 6) && age[i] >= 12)
    sub += ` Undisturbed for ${Math.floor(age[i] / 12)} year${age[i] >= 24 ? 's' : ''}.`;
  if (kind[i] === 3 && lv[i]) {
    const a = anc[i];
    if (zt[i] === 1 && !aban[i]) {
      const loss = expectationPenalty(i, cityPressure);
      if (loss >= 0.5)
        sub +=
          ' Unmet expectations cost ' +
          nf(loss) +
          ' happiness points. Check local services, pollution and traffic.';
    }
    sub += her[a]
      ? ' Heritage landmark: the city looks after it, so it will never be torn down.'
      : ` Built in ${1900 + Math.floor(bt[a] / 12)}. Expected lifespan is about ${Math.round(lifeY(a))} years. Strong demand can bring denser development after ${DENSE_WAIT / 12} years.`;
  }
  if (!ter[i] && elev[i] < 4 && (!kind[i] || (kind[i] === 3 && !lv[i])) && sceneryTax(i))
    sub += ' Potential tax bonus +' + Math.round(sceneryTax(i) * 100) + '%.';
  el.innerHTML =
    `<button class="x" aria-label="Close">×</button><canvas class="ipic" width="520" height="280" aria-hidden="true"></canvas><h3></h3><p class="hint" style="margin:0 0 6px"></p>` +
    (kind[i] === 3 && zt[i] === 1 && lv[i] && !aban[i]
      ? meter('Happiness', M.hap[i], '#f5c518', Math.round(M.hap[i]) + '/100') + resLine(i)
      : '') +
    (kind[i] === 3 && (z === 2 || z === 3) && lv[i] && !aban[i] && sceneryTax(i)
      ? '<p class="hint">' + sceneryInfo(i) + '</p>'
      : '') +
    (prot[i] ? '<p class="hint" style="color:var(--bad)">Protest on this street!</p>' : '') +
    (litter[i] > 1 ? '<p class="hint" style="color:var(--bad)">Litter on the ground.</p>' : '') +
    (graf[i] ? '<p class="hint" style="color:var(--bad)">Graffiti on the walls.</p>' : '') +
    meter('Land value', M.lval[i], '#3fb85c') +
    meter('Crime', M.crime[i], '#e5484d') +
    meter('Pollution', M.pol[i], '#8a6d4f') +
    meter('Fun', M.fun[i], '#ff6b4a') +
    meter('Education', M.edu[i], '#7a5cd6') +
    meter('Police', M.police[i], '#3d8bfd') +
    meter('Fire safety', M.fire[i], '#f08a24') +
    meter('Health', M.health[i], '#2bb3a3');
  if (!ter[i]) {
    const parts = lvParts(i)
      .slice(1)
      .filter((p) => Math.abs(p[1]) >= 1)
      .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
      .slice(0, 5);
    if (parts.length) {
      const w = document.createElement('div');
      w.className = 'chips';
      const h = document.createElement('p');
      h.className = 'hint';
      h.style.margin = '8px 0 0';
      h.textContent = 'Land value comes from:';
      for (const [n, v] of parts) {
        const s = document.createElement('span');
        s.className = 'chip ' + (v > 0 ? 'good' : 'bad');
        s.style.background = 'var(--bg)';
        s.textContent = `${n} ${v > 0 ? '+' : '−'}${Math.round(Math.abs(v))}`;
        w.append(s);
      }
      el.append(h, w);
    }
  }
  el.querySelector('h3').textContent = title;
  el.querySelector('p').textContent = sub;
  el.querySelector('.x').onclick = closeInspect;
}
