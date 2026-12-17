const rankOf = (p) => {
  let r = 0;
  RANKS.forEach(([v], i) => {
    if (p >= v) r = i;
  });
  return r;
};
/* ---------- advisor & news ---------- */
const FUN = [
  'Local cat elected honorary mayor of Elm Street.',
  'Bakery reports record croissant sales.',
  'Kids petition for a bigger slide.',
  'Retired teacher wins the town pie contest.',
  'Mysterious garden gnome appears in the park.',
  'Mayor spotted eating ice cream. Approval soars.',
  'Pigeons demand more benches.',
];

function taxHint() {
  const el = $('#taxOk');
  if (el)
    el.textContent =
      `With your services (${Math.round(serviceCoverage * 100)}% coverage), people accept up to ${acceptedTaxRate}% tax. Build police, schools, clinics and fire stations near homes to raise this (up to 15%).` +
      (st.taxF != null && Math.abs(st.taxF - st.tax) > 0.5
        ? ` People still feel it as about ${Math.round(st.taxF)}%; residents adjust to increases over several years and respond faster to cuts.`
        : '');
  $('#tax').style.setProperty('--ok', (acceptedTaxRate / 20) * 100 + '%');
}
/* shortage messages say only that more is needed: working out how much is part of the game */
/* power, water, and waste amounts are shown at 1/100 of the game's internal numbers so they stay short */
const uN = (x) => {
  const v = (x || 0) / 100;
  return (v > 0 && v < 10 ? Math.round(v * 10) / 10 : Math.round(v)).toLocaleString('en-US');
};
function wasteMsg() {
  return 'Waste is piling up. Expand your Waste zone or paint a new one beside a road.';
}
{
  const q = $('#taxQ'),
    p = $('#taxPop'),
    show = (v) => {
      p.hidden = !v;
      q.setAttribute('aria-expanded', v);
      if (!v) return;
      /* the popup floats over the page next to the ? button: below it when there is room on screen, otherwise above */
      const qr = q.getBoundingClientRect(),
        w = Math.min(360, innerWidth - 16);
      p.style.width = w + 'px';
      p.style.left = Math.max(8, Math.min(qr.left - 12, innerWidth - w - 8)) + 'px';
      const h = p.offsetHeight;
      p.style.top =
        (qr.bottom + 6 + h <= innerHeight - 8 ? qr.bottom + 6 : Math.max(8, qr.top - 6 - h)) + 'px';
    };
  q.onclick = (e) => {
    e.stopPropagation();
    show(p.hidden);
  };
  $('#taxPopX').onclick = () => {
    show(false);
    q.focus();
  };
  p.onclick = (e) => e.stopPropagation();
  document.addEventListener('click', () => {
    if (!p.hidden) show(false);
  });
  addEventListener('resize', () => {
    if (!p.hidden) show(false);
  });
  document.addEventListener(
    'scroll',
    (e) => {
      if (!p.hidden && !p.contains(e.target)) show(false);
    },
    true
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !p.hidden) {
      show(false);
      q.focus();
    }
  });
}

function collectAdvice() {
  const any = (t) => blds.some((b) => b && b.t === t),
    zones = kind.includes(3),
    roads = kind.includes(1);
  const issues = [];
  const add = (topic, title, message) => issues.push({ topic, title, message });
  // Priority order drives both the ticker and the list. Distinguish missing service from inadequate capacity.
  if (!roads) add('roads', 'Build a road', 'Draw a road first. Zones only grow near roads.');
  if (!zones) add('homes', 'Zone homes', 'Zone some homes (green) next to your road.');
  if (!U.sup.pw)
    add(
      'power',
      'No power supply',
      'Nothing grows without power. Open Utilities and paint a power zone (at least 3x3) next to a road.'
    );
  if (!U.sup.wa)
    add('water', 'No water supply', 'People need water. Paint a water zone (at least 3x3) next to a road.');
  if (U.sup.pw && U.unconn)
    add(
      'power',
      'Power connections',
      'Some buildings are not connected to power. Draw power lines from a power zone to them (look for the flashing bolts).'
    );
  if (U.sup.pw && (U.netShort || U.rp < 1))
    add(
      'power',
      'Power shortage',
      'Brownouts! Some buildings have no power. Make your power zone bigger or paint another one.'
    );
  if (U.sup.wa && U.rw < 1)
    add('water', 'Water shortage', 'Taps are running dry. Make your water zone bigger or paint another one.');
  if (U.use.waste > U.sup.waste * 1.5) add('waste', 'Waste capacity', wasteMsg());
  if (stats.prot)
    add(
      'protests',
      'Protests',
      `Protestors are on the streets! They want ${st.why || 'a better town'}. Protests bring crime, and police calm them down.`
    );
  if (stats.jam > 4)
    add(
      'traffic',
      'Traffic jams',
      'Traffic jams! Too few roads for all these cars. Add more roads so traffic spreads out, or connect train stations.'
    );
  if (stats.abN > 4)
    add(
      'abandoned',
      'Abandoned buildings',
      'Buildings are being abandoned in rough areas. Fix crime, power, water, roads or jobs and people will move back.'
    );
  if (stats.litN > 15)
    add(
      'waste',
      'Street litter',
      'Unhappy people are dropping litter. Cheer them up, and keep spare waste-zone space so crews can clean.'
    );
  if (stats.grafN > 10)
    add(
      'graffiti',
      'Graffiti',
      'Graffiti is popping up in rough areas. Police and happier residents make it go away.'
    );
  if (st.money < 0)
    add('money', 'Budget deficit', 'We are in the red! Raise taxes a little or cut back on buildings.');
  if (stats.fires && !any('firest'))
    add('fire', 'Fire protection', 'Fire! Fire stations put out fires and stop them spreading.');
  if (U.wasteShort && U.use.waste <= U.sup.waste * 1.5) add('waste', 'Waste capacity', wasteMsg());
  const worst = new Map();
  for (const [b, load] of facilityLoads) {
    if (load.efficiency < (worst.get(b.t)?.load.efficiency ?? 0.995)) worst.set(b.t, { facility: b, load });
  }
  for (const { facility, load } of worst.values()) {
    issues.push({
      topic: 'capacity',
      facility,
      title: B[facility.t].n + ' over capacity',
      message:
        'This site serves ' +
        nf(load.residents) +
        ' residents with capacity for ' +
        nf(load.capacity) +
        '. Coverage strength has fallen to ' +
        nf(load.efficiency * 100) +
        '%.',
    });
  }
  if (st.pop > 150 && !any('school'))
    add('schools', 'No schools', 'No schools: kids hang around, crime goes up and wages go down.');
  if (stats.eduCap > 3)
    add(
      'schools',
      'Worker education',
      'Shops and offices need educated workers to grow. Build schools near them (offices need even more schooling).'
    );
  if (stats.crime > 40)
    add('crime', 'Crime', 'Crime is rising. Police stations help, and so do schools and parks.');
  if (stats.pol > 40)
    add(
      'smog',
      'Air pollution',
      'Smog alert! Paint park zones, and build schools: an educated city runs cleaner power zones.'
    );
  if (st.pop > 200 && stats.fam < 0.2)
    add('families', 'Too few families', 'Few families here. Park zones near homes bring them in.');
  if (stats.unemp > 0.15)
    add('jobs', 'Unemployment', 'Lots of people need work. Zone more industry or shops.');
  if (zones && D.R > 0.5) add('housing', 'Housing demand', 'People want to move here. Zone more homes!');
  if (D.C > 0.5) add('shops', 'Shop demand', 'Residents want somewhere to shop. Zone more commercial.');
  if (D.I > 0.5) add('jobs', 'Industrial demand', 'Workers want jobs. Zone more industry.');

  return issues;
}
function townTip() {
  return st.happy > 75
    ? 'Citizens are delighted with their town.'
    : FUN[Math.floor(st.month / 6) % FUN.length];
}
function advise() {
  taxHint();
  const issues = collectAdvice();
  $('#ticker').textContent = issues[0]?.message ?? townTip();
  $('#advBtn').title = issues.length ? 'View all city issues (' + issues.length + ')' : 'View city advice';
}
const adviceGuides = {
  roads: {
    steps: [
      'Pick Road in the Build menu.',
      'Drag across the map to draw a road.',
      'Zones only grow within 5 squares of a road.',
    ],
  },
  homes: {
    steps: [
      'Pick Houses (green).',
      'Drag beside your road to paint a zone. Dragging along a road zones both sides of it.',
      'Homes need power and water before they grow.',
    ],
  },
  power: {
    steps: [
      'Open the Utilities menu and paint a power zone (at least 3x3) next to a road. Bigger zones make much more power.',
      'The better educated the city, the cleaner the power: coal at first, then wind and solar, then nuclear.',
      'Power reaches buildings through anything that touches: zones, roads and buildings pass it on. Draw power lines across gaps.',
      'Buildings with a flashing lightning bolt have no power.',
      'The Power bar on the right shows what you make and what you use; build more before it fills up.',
    ],
    overlay: 'util',
  },
  water: {
    steps: [
      'Paint a water zone from the Utilities menu (at least 3x3, next to a road). Bigger zones pump much more.',
      'Water zones need power to grow.',
      'Buildings with a flashing water drop have no water.',
      'Keep the Water bar on the right below full.',
    ],
    overlay: 'util',
  },
  protests: {
    steps: [
      'The message above says what people want.',
      'Fix that complaint: often jobs, taxes, safety, clean air or fun.',
      'Police stations calm protests down and stop crime spreading.',
    ],
    overlay: 'crime',
  },
  traffic: {
    steps: [
      'Open the Traffic map: red roads are jammed.',
      'Add more roads beside busy ones so cars can spread out.',
      'Lay a second road right beside a busy one: together they make a wide road that carries twice the cars.',
      'Train stations and railways take cars off the roads.',
      'Mix homes, shops and jobs close together so trips are short.',
    ],
    overlay: 'cong',
  },
  abandoned: {
    steps: [
      'Click an abandoned building with Look to see why people left.',
      'Usual causes: crime, no power or water, no road, or no jobs.',
      'Fix the cause and people move back in.',
    ],
    overlay: 'crime',
  },
  waste: {
    steps: [
      'Paint a waste zone from the Utilities menu (at least 3x3, next to a road). An educated city recycles, so the zone takes more.',
      'Keep spare space so crews can clean the streets.',
      'Happier people drop less litter: parks and fun help.',
    ],
  },
  graffiti: {
    steps: [
      'Build police stations near the graffiti.',
      'Parks and fun places make residents happier, and graffiti fades.',
    ],
    overlay: 'police',
  },
  money: {
    steps: [
      'Raise the tax slider a little, up to the rate shown under it. Good police, schools, health care and fire coverage near homes lets you charge more.',
      'Check Budget per month on the right: find big costs and cut back.',
      'Bulldoze services that cover nobody.',
      'You can borrow money, but you must pay it back each month.',
    ],
  },
  fire: {
    steps: [
      'Build a fire station (Civic menu) near the fire.',
      'Fire stations cover the area around them: check the Fire safety map for gaps.',
    ],
    overlay: 'fire',
  },
  schools: {
    steps: [
      'Build schools (Civic menu) near homes.',
      'Shops need some schooling and offices need a lot: libraries and universities help.',
      'Check the Schools map for areas with little education.',
    ],
    overlay: 'edu',
  },
  crime: {
    steps: [
      'Build police stations where the Crime map is red.',
      'Schools, parks and jobs also bring crime down.',
    ],
    overlay: 'crime',
  },
  capacity: {
    steps: [
      'Find the overloaded site and check the dense housing nearby.',
      'Build another facility of the same kind near those homes. Once powered, it will share the workload.',
    ],
  },
  smog: {
    steps: [
      '<b>Educate the city.</b> When average schooling reaches 35, power zones stop burning coal and switch to solar, and waste zones turn from smoky dumps into recycling. Schools, libraries and colleges raise schooling.',
      '<b>Move industry away from homes.</b> Factories are the worst and their smog spreads the furthest. Workshops near good schools slowly turn into clean tech industry.',
      '<b>Put parks and trees between industry and homes.</b> Park zones, groves and meadows clean the air around them, and woods left standing help too.',
      '<b>Paint enough waste zone.</b> When waste piles up, the whole city gets smoggier.',
      '<b>Ease traffic.</b> Busy roads pollute the homes beside them. Wide roads (two roads side by side) and train stations help.',
      'Open the Pollution map to see where the air is dirty.',
    ],
    overlay: 'pol',
  },
  families: {
    steps: [
      'Paint park zones near homes: families want parks, playgrounds and gardens.',
      'Good schools and low crime also attract families.',
    ],
    overlay: 'fun',
  },
  jobs: {
    steps: [
      'Zone more industry (yellow) or commercial (blue).',
      'Look at "What people want" on the right to see which zone is in demand.',
    ],
  },
  demand: {
    steps: [
      'Look at "What people want" on the right.',
      'Zone more of whatever has the tallest bar.',
      'Yellow arrow markers on zones mean nobody wants that kind of zone right now.',
    ],
  },
};
function goTile(i) {
  if (i < 0) return;
  ZT = 0;
  S = Math.max(S, Math.min(40, S0 * 3.5));
  setG(viewM());
  const p = P(((i % COLS) + 0.5) * S, (((i / COLS) | 0) + 0.5) * S);
  ox += W / 2 - p[0];
  oy += H / 2 - p[1];
}
function worst(f) {
  let b = -1,
    bv = -1e9;
  for (let i = 0; i < N; i++) {
    const v = f(i);
    if (v != null && v > bv) {
      bv = v;
      b = i;
    }
  }
  return b;
}
const nf = (n) => Math.round(n).toLocaleString('en-US');
/* ---------- map hints: "Show me on the map" marks what causes a problem in red and good spots for the fix in green,
   picks the right tool and keeps a short instruction on screen. Green squares disappear as they are used. ---------- */
let HINT = null;
function showHint(h) {
  HINT = h;
  $('#advH').hidden = true;
  if (h.tool) selectTool(h.tool);
  if (h.at >= 0) goTile(h.at);
  $('#hintTxt').innerHTML = h.text;
  $('#hintBar').hidden = false;
  $('#tickBox').hidden = true;
}
/* the hint bar stands in for the advisor bar, which would cover the marks */
function clearHint() {
  HINT = null;
  $('#hintBar').hidden = true;
  $('#tickBox').hidden = false;
}
$('#hintDone').onclick = clearHint;
const emptyOK = (i) => i >= 0 && !kind[i] && !ter[i] && FLAT[i];
const nearT = (i, r, f) => {
  const x = i % COLS,
    y = (i / COLS) | 0,
    o = [];
  for (let b = -r; b <= r; b++)
    for (let a = -r; a <= r; a++) {
      const j = T(x + a, y + b);
      if (j >= 0 && f(j)) o.push(j);
    }
  return o;
};
const tDist = (i, j) => Math.hypot((i % COLS) - (j % COLS), ((i / COLS) | 0) - ((j / COLS) | 0));
const RG = '<b class="hr">Red</b>',
  GG = '<b class="hg">green</b>';
function smogHint() {
  const home = (j) => kind[j] === 3 && zt[j] === 1 && lv[j] && !aban[j],
    i = worst((j) => (home(j) ? M.pol[j] : null));
  if (i < 0) return null;
  const src = (j) =>
    (kind[j] === 3 && zt[j] === 3 && lv[j] && !aban[j] && !tech[j]) ||
    (kind[j] === 5 && lv[j] && ((pz[j] === 8 && !ETIER) || pz[j] === 11 || pz[j] <= 2)) ||
    (kind[j] === 1 && M.cong[j] > 50);
  const red = nearT(i, 7, src)
    .sort((a, b) => tDist(a, i) - tDist(b, i))
    .slice(0, 80);
  const pick = (c, r) =>
    nearT(c, r, emptyOK)
      .sort((a, b) => M.pol[b] - tDist(b, c) * 4 - (M.pol[a] - tDist(a, c) * 4))
      .slice(0, 14);
  let green = pick(i, 5);
  if (!green.length) green = pick(i, 9);
  let at = i;
  /* no room there: find the smokiest empty land beside homes anywhere in the city */
  if (!green.length) {
    let b = -1,
      bv = 0;
    for (let j = 0; j < N; j++) {
      if (!emptyOK(j) || M.pol[j] < 25) continue;
      const h = nearT(j, 3, home).length;
      if (h < 2) continue;
      const v = M.pol[j] * h;
      if (v > bv) {
        bv = v;
        b = j;
      }
    }
    if (b >= 0) {
      green = pick(b, 4);
      at = b;
    }
  }
  let text =
    (red.length ? RG + ': what makes the smog here. ' : 'The smog drifts in from further away. ') +
    (green.length
      ? 'Paint <b>park zone</b> on the ' + GG + ' squares: parks clean the air around them.'
      : 'There is no empty land next to these homes: bulldoze some of the red squares, or paint parks nearby.');
  if (at !== i && green.length)
    text =
      RG +
      ': what makes the smog. The land next to the smoggiest homes is full, so the ' +
      GG +
      ' squares are the smokiest free land beside other homes: paint <b>park zone</b> there.';
  if (!ETIER)
    text += ` For good: build schools. At average schooling 35 (now ${Math.round(EDUAVG)}) power zones stop burning coal.`;
  return { red, green, text, tool: green.length ? 'PK' : null, at };
}
function trafficHint() {
  const j = worst((k) => (kind[k] === 1 ? M.cong[k] : null));
  if (j < 0 || M.cong[j] < 50) return null;
  const red = nearT(j, 9, (k) => kind[k] === 1 && M.cong[k] > 70),
    g = new Set();
  for (const r of red) {
    const x = r % COLS,
      y = (r / COLS) | 0,
      ax = RAX[r],
      ds =
        ax === 1
          ? [
              [0, -1],
              [0, 1],
            ]
          : ax === 2
            ? [
                [-1, 0],
                [1, 0],
              ]
            : [
                [0, -1],
                [0, 1],
                [-1, 0],
                [1, 0],
              ];
    for (const [a, b] of ds) {
      const k = T(x + a, y + b);
      if (emptyOK(k)) g.add(k);
    }
  }
  const green = [...g].slice(0, 60);
  return {
    red,
    green,
    text:
      RG +
      ' roads are jammed. ' +
      (green.length
        ? 'Draw a <b>road</b> along the ' +
          GG +
          ' squares, right beside the busy one: the two join into a wide road that carries twice the cars.'
        : 'There is no room beside them for a second road: add roads on other routes, or a train station.'),
    tool: green.length ? 'road' : 'station',
    at: j,
  };
}
const UZ = { pw: ['EZ', 8, 'power'], wa: ['WZ', 9, 'water'], waste: ['GZ', 11, 'waste'] };
function utilHint(k) {
  const [zk, port, name] = UZ[k],
    sp = U.sup[k] || 0,
    us = U.use[k] || 0,
    per = UTILITY_RATES[k] * (k === 'waste' && ETIER ? 1.35 : 1),
    need = Math.max(0, Math.ceil((us * 1.1 - sp) / per));
  const red = [];
  if (k === 'pw' || k === 'wa')
    for (let i = 0; i < N && red.length < 120; i++)
      if (kind[i] === 3 && lv[i] && !aban[i] && !(k === 'pw' ? pow[i] : wat[i])) red.push(i);
  let green = [];
  if (need > 0) {
    const want = 9 /* a starting patch, not the exact amount */,
      seen = new Set(),
      q = [];
    for (let i = 0; i < N; i++)
      if (kind[i] === 5 && pz[i] === port) {
        seen.add(i);
        q.push(i);
      }
    /* grow the zone you already have; with none yet, start a new 3x3 next to a road, away from homes for smoky kinds */
    if (!q.length) {
      const smoky = k !== 'wa';
      let best = -1,
        bv = -1e9;
      for (let y = 0; y < ROWS - 2; y++)
        for (let x = 0; x < COLS - 2; x++) {
          let ok = true,
            rd = false;
          for (let b = 0; b < 3 && ok; b++)
            for (let a = 0; a < 3 && ok; a++) if (!emptyOK(T(x + a, y + b))) ok = false;
          if (!ok) continue;
          for (let a = -1; a <= 3 && !rd; a++)
            for (const b of [-1, 3]) {
              const t2 = T(x + a, y + b),
                t3 = T(x + b, y + a);
              if ((t2 >= 0 && kind[t2] === 1) || (t3 >= 0 && kind[t3] === 1)) rd = true;
            }
          if (!rd) continue;
          let hm = 0;
          if (smoky)
            for (const j of nearT(T(x + 1, y + 1), 6, (j) => kind[j] === 3 && zt[j] === 1 && lv[j])) hm++;
          const v = -hm * 3 - Math.hypot(x - COLS / 2, y - ROWS / 2) * 0.05;
          if (v > bv) {
            bv = v;
            best = T(x, y);
          }
        }
      if (best >= 0)
        for (let b = 0; b < 3; b++)
          for (let a = 0; a < 3; a++) {
            const t2 = best + b * COLS + a;
            green.push(t2);
            seen.add(t2);
            q.push(t2);
          }
    }
    for (let h = 0; h < q.length && green.length < want; h++) {
      const x = q[h] % COLS,
        y = (q[h] / COLS) | 0;
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const j = T(x + a, y + b);
        if (j >= 0 && !seen.has(j) && emptyOK(j)) {
          seen.add(j);
          q.push(j);
          green.push(j);
          if (green.length >= want) break;
        }
      }
    }
  }
  if (!red.length && !green.length) return null;
  let text = '';
  if (red.length) text += RG + `: buildings with no ${name}. `;
  if (green.length)
    text +=
      `Paint more <b>${Z[zk].n.toLowerCase()}</b>: the ${GG} squares are a good place to start.` +
      (k !== 'wa' ? ' Keep it away from homes.' : '');
  else if (k === 'pw')
    text += 'You make enough power: draw <b>power lines</b> from a powered area to the red buildings.';
  else text += 'They need to be joined to the rest of the city by road.';
  return {
    red,
    green,
    text,
    tool: green.length ? zk : k === 'pw' ? 'pline' : null,
    at: green[0] ?? red[0] ?? -1,
  };
}
/* the best place for a police station, school or fire station: covers the most homes that need it */
function serviceHint(k, need, what) {
  const s = B[k].s,
    r = B[k].r || 8,
    H = [];
  for (let j = 0; j < N; j++)
    if (kind[j] === 3 && lv[j] && !aban[j]) {
      const v = need(j);
      if (v > 0) H.push([(j % COLS) + 0.5, ((j / COLS) | 0) + 0.5, v, j]);
    }
  if (!H.length) return null;
  let best = null,
    bv = 0;
  for (let y = 0; y <= ROWS - s; y++)
    for (let x = 0; x <= COLS - s; x++) {
      if (!fits(k, x, y)) continue;
      const cx = x + s / 2,
        cy = y + s / 2;
      let v = 0;
      for (const h of H) {
        const d = Math.hypot(h[0] - cx, h[1] - cy);
        if (d < r) v += h[2] * (1 - d / r);
      }
      if (v > bv) {
        bv = v;
        best = [x, y];
      }
    }
  if (!best) return null;
  const green = [];
  for (let b = 0; b < s; b++) for (let a = 0; a < s; a++) green.push(T(best[0] + a, best[1] + b));
  const red = H.filter((h) => Math.hypot(h[0] - best[0] - s / 2, h[1] - best[1] - s / 2) < r)
    .sort((a, b) => b[2] - a[2])
    .slice(0, 120)
    .map((h) => h[3]);
  return {
    red,
    green,
    text:
      RG +
      `: ${what}. Build a <b>${B[k].n.toLowerCase()}</b> on the ${GG} spot (${fmt(B[k].cost)}): it covers the most of them.`,
    tool: k,
    at: green[0],
  };
}
function adviceActions({ topic, title, facility }) {
  const F = [],
    A = [],
    tool = (k, lab) =>
      A.push([
        lab || 'Build ' + B[k].n.toLowerCase() + ' (' + fmt(B[k].cost) + ')',
        () => {
          selectTool(k);
          $('#advH').hidden = true;
        },
      ]),
    go = (i, lab, ovk) => {
      if (i >= 0)
        A.push([
          lab,
          () => {
            $('#advH').hidden = true;
            if (ovk) $('#ovl').querySelector(`[data-ov="${ovk}"]`)?.click();
            goTile(i);
            showInspect(i);
          },
        ]);
    };
  const home = (i) => kind[i] === 3 && zt[i] === 1 && lv[i] && !aban[i];
  const util = (k, name, zk) => {
      const sp = U.sup[k] || 0,
        us = U.use[k] || 0,
        per = UTILITY_RATES[k] * (k === 'waste' && ETIER ? 1.35 : 1),
        need = Math.max(0, Math.ceil((us * 1.1 - sp) / per));
      F.push(
        need
          ? (k === 'waste'
              ? `Your city makes more ${name} than it can handle.`
              : `Your city uses more ${name} than it makes.`) +
              ` Paint more <b>${Z[zk].n.toLowerCase()}</b>. Zones take a few years to grow fully, so give it time before painting even more.`
          : k === 'waste'
            ? `Your city handles all its ${name} right now, with a little to spare.`
            : `Your city makes enough ${name} right now, with a little to spare.`
      );
    },
    ztool = (k, lab) =>
      A.push([
        lab,
        () => {
          selectTool(k);
          $('#advH').hidden = true;
        },
      ]),
    hint = (fn) =>
      A.unshift([
        '📍 Show me on the map',
        () => {
          const h = fn();
          if (h) showHint(h);
          else {
            $('#advH').hidden = true;
            toast('Nothing to point at right now.');
          }
        },
      ]);
  if (topic === 'capacity') {
    go(T(facility.x, facility.y), 'Show overloaded site');
    tool(facility.t);
  }
  if (topic === 'smog') {
    const i = worst((j) => (home(j) ? M.pol[j] : null));
    if (i >= 0) {
      F.push(`The smoggiest homes have pollution <b>${Math.round(M.pol[i])}</b> out of 100.`);
      /* what is near those homes (within 5 squares) that dirties the air */
      const hx = i % COLS,
        hy = (i / COLS) | 0,
        c = { hi: 0, li: 0, pw: 0, waste: 0, port: 0, road: 0, green: 0 };
      for (let y = hy - 5; y <= hy + 5; y++)
        for (let x = hx - 5; x <= hx + 5; x++) {
          const j = T(x, y);
          if (j < 0) continue;
          if (kind[j] === 3 && zt[j] === 3 && lv[j] && !aban[j] && !tech[j]) den[j] ? c.hi++ : c.li++;
          else if (kind[j] === 5 && lv[j]) {
            if (pz[j] === 8 && !ETIER) c.pw++;
            else if (pz[j] === 11) c.waste++;
            else if (pz[j] <= 2) c.port++;
          } else if (kind[j] === 1 && M.traf[j] > 40) c.road++;
          else if (kind[j] === 6 || (kind[j] === 4 && blds[bid[j]]?.pk) || (tree[j] && !kind[j])) c.green++;
        }
      const near = [
        [c.hi, 'factories'],
        [c.li, 'workshops'],
        [c.pw, 'coal-burning power zone'],
        [c.waste, 'waste zone'],
        [c.port, 'seaport or airport'],
        [c.road, 'busy road'],
      ]
        .filter((a) => a[0])
        .sort((a, b) => b[0] - a[0])
        .map(([n, w]) => `<b>${n}</b> square${n > 1 ? 's' : ''} of ${w}`);
      F.push(
        near.length
          ? 'Close to them: ' + near.join(', ') + '.'
          : 'Nothing big pollutes right next to them; the smog drifts in from further away.'
      );
      F.push(
        c.green < 6
          ? 'There is almost no park or woodland near them to clean the air.'
          : `There are <b>${c.green}</b> squares of park and woodland near them.`
      );
    }
    F.push(
      ETIER
        ? 'Your power zones run clean (solar or nuclear) because the city is educated.'
        : `Your power zones burn <b>coal</b>. They switch to clean solar when average schooling reaches <b>35</b>; it is <b>${Math.round(EDUAVG)}</b> now.`
    );
    if (U.wasteShort)
      F.push('Waste is piling up, which makes the air dirtier <b>everywhere</b>. Paint more waste zone.');
    {
      let hi = 0;
      for (let j = 0; j < N; j++) if (kind[j] === 3 && zt[j] === 3 && den[j] && lv[j] && !aban[j]) hi++;
      if (hi) F.push(`The city has <b>${hi}</b> squares of factories, the dirtiest kind of industry.`);
    }
    go(i, 'Show the smoggiest homes', 'pol');
    tool('PK', 'Paint park zones');
    tool('school');
    if (U.wasteShort) ztool('GZ', 'Paint a waste zone');
    hint(smogHint);
  } else if (topic === 'power') {
    util('pw', 'power', 'EZ');
    const i = worst((j) => (kind[j] === 3 && !aban[j] && (lv[j] || j % 3 === 0) && !pow[j] ? 1 : null));
    if (i >= 0) {
      F.push('Buildings without power flash a lightning bolt.');
      go(i, 'Show a building with no power', 'util');
    }
    ztool('EZ', 'Paint a power zone');
    tool('pline', 'Draw power lines');
    hint(() => utilHint('pw'));
  } else if (topic === 'water') {
    util('wa', 'water', 'WZ');
    const i = worst((j) => (kind[j] === 3 && lv[j] && !wat[j] ? 1 : null));
    if (i >= 0) go(i, 'Show a building with no water', 'util');
    ztool('WZ', 'Paint a water zone');
    hint(() => utilHint('wa'));
  } else if (topic === 'waste') {
    util('waste', 'waste', 'GZ');
    ztool('GZ', 'Paint a waste zone');
    hint(() => utilHint('waste'));
  } else if (topic === 'traffic') {
    const i = worst((j) => (kind[j] === 1 ? M.cong[j] : null));
    let n = 0;
    for (let j = 0; j < N; j++) if (kind[j] === 1 && M.cong[j] > 70) n++;
    F.push(
      `<b>${n}</b> road squares are badly jammed.` +
        (i >= 0 ? ' The worst one is shown by the button below.' : '')
    );
    go(i, 'Show the worst jam', 'cong');
    tool('road', 'Add roads beside busy ones');
    tool('station', 'Build a train station');
    hint(trafficHint);
  } else if (topic === 'abandoned') {
    const i = worst((j) => (aban[j] ? 1 + M.crime[j] : null));
    F.push(`<b>${stats.abN}</b> buildings stand empty. Click one with Look to see why people left.`);
    go(i, 'Show an empty building');
  } else if (topic === 'money') {
    F.push(
      `Money: <b>${fmt(st.money)}</b>. Tax is <b>${st.tax}%</b>; people accept up to <b>${acceptedTaxRate}%</b> with your services.` +
        (st.tax < acceptedTaxRate
          ? ' You can raise taxes a little without people leaving.'
          : ' Raising taxes further will make people leave, so cut costs or add services first.')
    );
    A.push([
      'Raise tax by 1%',
      () => {
        changeTax(Math.min(20, st.tax + 1));
        $('#tax').value = st.tax;
        $('#taxV').textContent = st.tax + '%';
        taxHint();
        openAdvice(title);
      },
    ]);
  } else if (topic === 'fire') {
    const i = worst((j) => (fire[j] ? 1 : null));
    go(i, 'Show the fire');
    tool('firest');
    hint(() =>
      serviceHint(
        'firest',
        (j) => (fire[j] ? 300 : Math.max(0, 40 - M.fire[j])),
        'burning or poorly protected buildings'
      )
    );
  } else if (topic === 'schools') {
    const i = worst((j) => (home(j) ? 100 - M.edu[j] : null));
    if (i >= 0) F.push(`The least-schooled homes have education <b>${Math.round(M.edu[i])}</b> out of 100.`);
    go(i, 'Show where schools are needed', 'edu');
    tool('school');
    tool('library');
    hint(() =>
      serviceHint(
        'school',
        (j) => (zt[j] === 1 ? Math.max(0, 60 - M.edu[j]) : 0),
        'homes with little schooling'
      )
    );
  } else if (topic === 'crime') {
    const i = worst((j) => (home(j) ? M.crime[j] : null));
    if (i >= 0)
      F.push(
        `Average crime is <b>${Math.round(stats.crime)}</b>; the worst homes have <b>${Math.round(M.crime[i])}</b>.`
      );
    go(i, 'Show the worst area', 'crime');
    tool('police');
    hint(() => serviceHint('police', (j) => Math.max(0, M.crime[j] - 15), 'the worst crime'));
  } else if (topic === 'graffiti') {
    const i = worst((j) => (graf[j] ? 1 : null));
    go(i, 'Show graffiti');
    tool('police');
    hint(() =>
      serviceHint('police', (j) => (graf[j] ? 60 : Math.max(0, M.crime[j] - 25)), 'graffiti and crime')
    );
  } else if (topic === 'protests') {
    const i = worst((j) => (home(j) ? 100 - M.hap[j] : null));
    go(i, 'Show the unhappiest homes');
  } else if (topic === 'families') {
    tool('PK', 'Paint park zones');
    tool('school');
  } else if (topic === 'jobs') {
    F.push(`<b>${Math.round((stats.unemp ?? 0) * 100)}%</b> of workers have no job.`);
    tool('I', 'Paint workshops');
    tool('C', 'Paint shops');
  } else if (topic === 'housing') tool('R', 'Paint houses');
  else if (topic === 'shops') tool('C', 'Paint shops');
  else if (topic === 'roads') tool('road', 'Draw a road');
  else if (topic === 'homes') tool('R', 'Paint houses');
  const z = [
    ['R', 'homes', D.R],
    ['C', 'shops', D.C],
    ['I', 'industry', D.I],
  ].sort((a, b) => b[2] - a[2])[0];
  if (z[2] > 0.3 && !['jobs', 'housing', 'shops'].includes(topic))
    F.push(`Right now people most want more <b>${z[1]}</b>.`);
  return { F, A };
}

function showAdviceDetails(issue) {
  const guideKey = ['housing', 'shops'].includes(issue.topic) ? 'demand' : issue.topic;
  const h = adviceGuides[guideKey];
  $('#aT').textContent = issue.title;
  $('#aP').textContent = issue.message;
  $('#aL').innerHTML = '';
  (h?.steps ?? ['Nothing urgent right now. Keep growing your town!']).forEach((t) => {
    const li = document.createElement('li');
    li.innerHTML = t;
    $('#aL').appendChild(li);
  });
  const X = adviceActions(issue);
  $('#aF').innerHTML = X.F.join('<br>');
  $('#aActs').innerHTML = '';
  for (const [lab, fn] of X.A) {
    const b = document.createElement('button');
    b.className = 'go';
    b.textContent = lab;
    b.onclick = fn;
    $('#aActs').appendChild(b);
  }
  const mp = h?.overlay;
  $('#aMap').hidden = !mp || X.A.length > 0;
  $('#aMap').onclick = () => {
    $('#advH').hidden = true;
    $('#ovl').querySelector(`[data-ov="${mp}"]`)?.click();
  };

  $('#adviceDetail').scrollTop = 0;
}
function openAdvice(selectedTitle) {
  const issues = collectAdvice();
  const list = $('#issueList');
  list.replaceChildren();
  $('#issuePanel').hidden = !issues.length;
  $('#issueCount').textContent = issues.length + ' ' + (issues.length === 1 ? 'issue' : 'issues');
  const select = (index) => {
    for (const [i, button] of Array.from(list.children).entries())
      button.setAttribute('aria-pressed', String(index === i));
    showAdviceDetails(issues[index] ?? { topic: 'tip', title: 'Advisor', message: townTip() });
  };
  issues.forEach((issue, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = issue.title;
    button.onclick = () => select(index);
    list.append(button);
  });
  const selected = Math.max(
    0,
    issues.findIndex((issue) => issue.title === selectedTitle)
  );
  select(selected);
  $('#advH').hidden = false;
  const active = list.children[selected];
  (active ?? $('#aNo')).focus({ preventScroll: true });
  if (active) active.scrollIntoView({ block: 'nearest' });
}
$('#tickBox').onclick = () => openAdvice();
/* happiness breakdown: what pushes it up and down across all homes, and the biggest ways to raise it */
function openHappy() {
  $('#issuePanel').hidden = true;
  $('#adviceDetail').scrollTop = 0;
  let w = 0;
  const A = {
    expectations: 0,
    fun: 0,
    police: 0,
    health: 0,
    edu: 0,
    pol: 0,
    crime: 0,
    lit: 0,
    traf: 0,
    nopow: 0,
    nowat: 0,
    graf: 0,
  };
  for (let i = 0; i < N; i++)
    if (kind[i] === 3 && zt[i] === 1 && lv[i] && !aban[i]) {
      const p = popOf(i);
      w += p;
      A.expectations += p * expectationPenalty(i, cityPressure);
      A.fun += p * M.fun[i];
      A.police += p * M.police[i];
      A.health += p * M.health[i];
      A.edu += p * M.edu[i];
      A.pol += p * M.pol[i];
      A.crime += p * M.crime[i];
      A.lit += p * M.lit[i];
      A.traf += p * M.traf[i];
      if (!pow[i]) A.nopow += p;
      if (!wat[i]) A.nowat += p;
      if (graf[i]) A.graf += p;
    }
  if (w) for (const k in A) A[k] /= w;
  const un = stats.unemp || 0,
    TF = st.taxF ?? st.tax,
    tx = TF <= acceptedTaxRate ? (acceptedTaxRate - TF) * 2 : -(TF - acceptedTaxRate) * 4;
  /* [name, effect now, most it could add, tool, tool label, map view, advice] */
  const R = [
    [
      'Unmet expectations',
      -A.expectations,
      A.expectations,
      null,
      null,
      null,
      'As the city grows, especially in high-value neighborhoods, improve education, health, police and fire coverage and reduce pollution and traffic.',
    ],
    [
      'Fun and parks',
      A.fun * 0.22,
      (100 - A.fun) * 0.22,
      'PK',
      'Paint park zones',
      'fun',
      'Build parks, playgrounds, a zoo, a stadium zone or a theme park near homes.',
    ],
    [
      'Health care',
      A.health * 0.12,
      (100 - A.health) * 0.12,
      'clinic',
      'Build a hospital',
      'health',
      'Build hospitals so every neighbourhood is covered.',
    ],
    [
      'Schools',
      A.edu * 0.1,
      (100 - A.edu) * 0.1,
      'school',
      'Build a school',
      'edu',
      'Build schools and libraries near homes.',
    ],
    [
      'Police',
      A.police * 0.08,
      (100 - A.police) * 0.08,
      'police',
      'Build a police station',
      'police',
      'Build police stations: people feel safer and crime drops.',
    ],
    [
      'Pollution',
      -A.pol * 0.35,
      A.pol * 0.35,
      'PK',
      'Paint park zones',
      'pol',
      'Keep industry and busy roads away from homes; parks and trees clean the air; better schools make power zones cleaner.',
    ],
    [
      'Crime',
      -A.crime * 0.25,
      A.crime * 0.25,
      'police',
      'Build a police station',
      'crime',
      'Add police stations where crime is high; jobs and schools also cut crime.',
    ],
    [
      'Traffic',
      -A.traf * 0.25,
      A.traf * 0.25,
      'road',
      'Add roads beside busy ones',
      'cong',
      'Add roads, wide roads (two side by side) or trains so streets near homes are calmer.',
    ],
    [
      'Litter',
      -A.lit * 0.15,
      A.lit * 0.15,
      'GZ',
      'Paint a waste zone',
      null,
      'Expand your Waste zone so crews can clean the streets.',
    ],
    [
      'No power',
      -A.nopow * 25,
      A.nopow * 25,
      'pline',
      'Draw power lines',
      'util',
      'Connect every home to a power zone with power lines.',
    ],
    [
      'No water',
      -A.nowat * 25,
      A.nowat * 25,
      'WZ',
      'Paint a water zone',
      'util',
      'Make your water zone bigger so every home has water.',
    ],
    [
      'Graffiti',
      -A.graf * 4,
      A.graf * 4,
      'police',
      'Build a police station',
      'crime',
      'Police clean up graffiti; happier, busier neighbourhoods get less of it.',
    ],
    [
      'Taxes',
      tx,
      st.tax > acceptedTaxRate ? (st.tax - acceptedTaxRate) * 4 : 0,
      null,
      null,
      null,
      st.tax > acceptedTaxRate
        ? `Tax is ${st.tax}%, above the ${acceptedTaxRate}% people accept with your services. Lower it, or add police, schools, hospitals and fire stations so people accept more.`
        : `Tax is ${st.tax}%, within the ${acceptedTaxRate}% people accept. Lower taxes would add a little more happiness.`,
    ],
    [
      'Jobs',
      -un * 40,
      un * 40,
      'I',
      'Zone industry',
      null,
      'Zone more industry, shops and offices so everyone has a job.',
    ],
    [
      'City in debt',
      st.money < 0 ? -10 : 0,
      st.money < 0 ? 10 : 0,
      null,
      null,
      null,
      'Get back above $0: raise taxes a little, cut costly buildings or take a loan.',
    ],
    [
      'Waste piling up',
      U.wasteShort ? -8 : 0,
      U.wasteShort ? 8 : 0,
      'GZ',
      'Paint a waste zone',
      null,
      'Make your waste zone bigger, or paint another one.',
    ],
  ];
  const tot = 62 + R.reduce((a, r) => a + r[1], 0),
    mx = Math.max(10, ...R.map((r) => Math.abs(r[1])));
  $('#aT').textContent = 'Happiness';
  $('#aP').textContent = w
    ? `Happiness is ${Math.round(st.happy)} out of 100. Every home starts at 62, then these push it up or down (averaged over all residents):`
    : 'Nobody lives here yet. Once people move in, this shows what makes them happy or unhappy.';
  $('#aF').innerHTML = w
    ? R.filter((r) => Math.abs(r[1]) >= 0.5)
        .sort((a, b) => b[1] - a[1])
        .map(
          (r) =>
            `<div class="hrow"><b>${r[0]}</b><i style="width:${Math.round((Math.abs(r[1]) / mx) * 100)}%;background:${r[1] > 0 ? '#3fb85c' : '#e5484d'}"></i><span class="${r[1] > 0 ? 'hgood' : 'hbad'}">${r[1] > 0 ? '+' : '−'}${Math.abs(r[1]).toFixed(1)}</span></div>`
        )
        .join('')
    : '';
  const top = R.filter((r) => r[2] >= 1)
    .sort((a, b) => b[2] - a[2])
    .slice(0, 3);
  $('#aL').innerHTML = '';
  if (w)
    (top.length
      ? top
      : [[0, 0, 0, 0, 0, 0, 'People are about as happy as they can be. Keep it up!']]
    ).forEach((r) => {
      const li = document.createElement('li');
      li.innerHTML = (r[0] ? `<b>${r[0]}</b> (up to +${Math.round(r[2])}): ` : '') + r[6];
      $('#aL').appendChild(li);
    });
  $('#aActs').innerHTML = '';
  const seen = new Set();
  for (const r of top) {
    if (r[3] && !seen.has(r[3])) {
      seen.add(r[3]);
      const b = document.createElement('button');
      b.className = 'go';
      b.textContent = r[4];
      b.onclick = () => {
        selectTool(r[3]);
        $('#advH').hidden = true;
      };
      $('#aActs').appendChild(b);
    }
    if (r[5]) {
      const b = document.createElement('button');
      b.textContent = 'Show ' + r[0].toLowerCase() + ' on map';
      b.onclick = () => {
        $('#advH').hidden = true;
        $('#ovl').querySelector(`[data-ov="${r[5]}"]`)?.click();
      };
      $('#aActs').appendChild(b);
    }
    if (r[0] === 'Taxes' && st.tax > 0) {
      const b = document.createElement('button');
      b.className = 'go';
      b.textContent = 'Lower tax by 1%';
      b.onclick = () => {
        changeTax(Math.max(0, st.tax - 1));
        $('#tax').value = st.tax;
        $('#taxV').textContent = st.tax + '%';
        taxHint();
        openHappy();
      };
      $('#aActs').appendChild(b);
    }
  }
  $('#aMap').hidden = true;
  $('#advH').hidden = false;
  $('#aNo').focus();
}
$('#happyBox').onclick = openHappy;
$('#happyBox').onkeydown = (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openHappy();
  }
};
$('#aNo').onclick = () => ($('#advH').hidden = true);
$('#advH').onclick = (e) => {
  if (e.target.id === 'advH') $('#advH').hidden = true;
};
