/* ---------- sprites ---------- */
const ROOF = [
  ['#d9a441', '#b5852a'],
  ['#9b5de5', '#7a3fc4'],
  ['#2a9d8f', '#1f7a6f'],
  ['#e76f51', '#c0533a'],
  ['#6d597a', '#52425c'],
  ['#b56576', '#8f4d5c'],
  ['#7f8c3a', '#626d2b'],
  ['#355070', '#263a52'],
  ['#a3423c', '#7d302b'],
  ['#d4a373', '#b0845a'],
  ['#e0603f', '#b9472c'],
  ['#e58a3c', '#bf6a26'],
  ['#8d7bc4', '#6d5ca3'],
  ['#5e8fc9', '#4571a8'],
  ['#c75a5a', '#a04343'],
  ['#4f8a5b', '#3b6b45'],
  ['#5b5f66', '#43474d'],
  ['#7a5638', '#5e4029'],
  ['#3c8c8c', '#2c6b6b'],
  ['#3a3a3a', '#262626'],
  ['#c4622d', '#9c4a1f'],
  ['#56708f', '#415670'],
  ['#b58d3a', '#8f6d25'],
  ['#9b4f7a', '#7a3b5f'],
];
const HWALL = [
  '#ffb4a2',
  '#cdb4db',
  '#bde0fe',
  '#a2d2ff',
  '#ffc8dd',
  '#caffbf',
  '#fdffb6',
  '#9bf6ff',
  '#ffadad',
  '#ffd6a5',
  '#e9c46a',
  '#f4a261',
  '#84a59d',
  '#f28482',
  '#b5838d',
  '#6d9dc5',
  '#c9ada7',
  '#a5a58d',
  '#ddbea9',
  '#ffe8d6',
  '#b7e4c7',
  '#ffcad4',
  '#d0f4de',
  '#fcf6bd',
  '#6fa8dc',
  '#e06666',
  '#f6b26b',
  '#93c47d',
  '#8e7cc3',
  '#c27ba0',
  '#ffd966',
  '#76a5af',
  '#ea9999',
  '#b4a7d6',
  '#f6eedd',
  '#f0dcc8',
  '#eef3f7',
  '#fbf3e4',
  '#ffffff',
  '#ffe0e6',
  '#e0f0ff',
  '#e6f5d9',
  '#fff1c1',
  '#e8def8',
  '#ffd9c2',
  '#d7efe9',
  '#c9d8e8',
  '#f4cccc',
  '#fde9b8',
  '#b6d7a8',
  '#a4c2f4',
  '#e6b8af',
  '#7d9bb5',
  '#c9a27e',
  '#9fc5a8',
  '#f9cb9c',
];
// The game picks a random look for every building, and a new one each time it grows a level.
/* neighbour-aware variety: each square takes its random pick unless a neighbour already has it, then moves on to the next unused one */
const NVAR = new Map();
function nVar(i, k, n) {
  const key = k * 1000 + n;
  let A = NVAR.get(key);
  if (!A || A.length !== N) {
    A = new Int16Array(N);
    const raw = (j) => (hh(j, k) * n) | 0;
    for (let j = 0; j < N; j++) {
      const x = j % COLS,
        y = (j / COLS) | 0,
        used = new Set();
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const xx = x + dx,
            yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= COLS || yy >= ROWS) continue;
          const m = yy * COLS + xx;
          used.add(m < j ? A[m] : raw(m));
        }
      let v = raw(j);
      for (let q = 0; q < n && used.has(v); q++) v = (v + 1 + ((hh(j, k + 7) * 3) | 0)) % n;
      A[j] = v;
    }
    NVAR.set(key, A);
  }
  return A[i];
}
function drawSingleTileLot(c, z, l, dn, tc, fm, x, y, S, i, t) {
  const h0 = designSeedOffset;
  designSeedOffset = (rbn[i] || 0) * 1013.7;
  try {
    drawSingleTileStructure(c, z, l, dn, tc, fm, x, y, S, i, t);
    if ((z === 2 || z === 3) && l && t && i >= 0 && i < N && kind[i] === 3) {
      const m0 = CURM;
      try {
        (z === 2 ? bizLife : indLife)(c, x, y, S, S, i, l, dn, t);
      } finally {
        if (m0) setM(c, m0);
      }
    }
  } finally {
    designSeedOffset = h0;
  }
}
function drawSingleTileStructure(c, z, l, dn, tc, fm, x, y, S, i, t) {
  buildingTint = ZTN[z];
  capLot(1, S);
  const v = hh(i, 1),
    q = (hh(i * 3 + l, 2) * 3) | 0,
    ri = z === 1 && !dn ? nVar(i, 1, ROOF.length) : (v * ROOF.length) | 0;
  const r = ROOF[ri],
    r2 = ROOF[(ri + 5) % ROOF.length],
    r3 = ROOF[(ri + 9) % ROOF.length];
  const sideWins = (bx, by, w, d, h, cols, rows) =>
    wins(c, bx + w * 0.06, by + d - h + h * 0.08, w * 0.88, h * 0.84, cols, rows);
  if (l === 4 && z === 1 && !dn) {
    // landmark mansion; other landmarks use the normal tower designs at full height so a valuable district is not all one building
    {
      Rc(c, x, y, S, S, '#6fcf55');
      c.strokeStyle = '#2f8a3f';
      c.lineWidth = Math.max(1, S * 0.06);
      c.strokeRect(x + S * 0.04, y + S * 0.04, S * 0.92, S * 0.92);
      {
        const my = (hh(i, 605) * 3) | 0;
        if (my === 0) RR(c, x + S * 0.1, y + S * 0.08, S * 0.36, S * 0.18, S * 0.05, '#47b3ea');
        else if (my === 1) {
          Rc(c, x + S * 0.08, y + S * 0.07, S * 0.4, S * 0.2, '#4f9a3f');
          Rc(c, x + S * 0.1, y + S * 0.09, S * 0.36, S * 0.16, '#e8dcc0');
          for (let k = 0; k < 4; k++)
            shrub(
              c,
              x + S * (0.13 + k * 0.1),
              y + S * 0.17,
              S * 0.03,
              ['#ff8fa3', '#c38bff', '#f5c518', '#ffffff'][k]
            );
        } else
          for (const [fx, fy] of [
            [0.12, 0.12],
            [0.26, 0.1],
            [0.4, 0.14],
          ])
            treeAt(c, x + S * fx, y + S * fy, S * 0.08, 2);
      }
      Ci(c, x + S * 0.78, y + S * 0.18, S * 0.08, '#bfb6a5');
      Ci(c, x + S * 0.78, y + S * 0.18, S * 0.05, '#64b8ec');
      yardFence(c, x, y, S, S, S, 1, x + S * 0.42, x + S * 0.58);
      {
        const tx = i % COLS,
          ty = (i / COLS) | 0;
        for (const [dx, dy] of [
          [0, 1],
          [1, 0],
          [0, -1],
          [-1, 0],
        ]) {
          const j = T(tx + dx, ty + dy);
          if (j < 0 || ter[j] !== 1) continue;
          houseDock(c, x, y, S, dx, dy, i, t);
          break;
        }
      }
      {
        const MW = ['#fffaf0', '#f3ead8', '#e8dcc8', '#dfe7ef', '#f2e2e2', '#e6eee0', '#d9c3a5', '#c9b8a8'];
        drawHouseWithActivity(
          c,
          x + S * 0.28,
          y + S * 0.52,
          S * 0.42,
          S * 0.24,
          S * 0.2,
          MW[nVar(i, 23, MW.length)],
          r[0],
          r[1],
          i,
          3,
          t
        );
      }
      treeAt(c, x + S * 0.15, y + S * 0.9, S * 0.1);
      treeAt(c, x + S * 0.85, y + S * 0.85, S * 0.1);
    }
    return;
  }
  if (z === 1 && dn) {
    // high density: apartment buildings in many styles
    lotSurface(c, x + S * 0.04, y + S * 0.04, S * 0.92, S * 0.92, '#cfe3b8');
    zprops(c, 'apt', x, y, S, i, t);
    zmore(c, 'apt', x, y, S, i, t, l);
    treeAt(c, x + S * 0.86, y + S * 0.88, S * 0.09);
    drawApartment(
      c,
      x + S * 0.14,
      y + S * 0.24,
      S * 0.72,
      S * 0.56,
      S *
        (l === 1 ? 0.45 : l === 2 ? 0.72 : 1.1) *
        (0.9 + hh(i, 81) * 0.3) *
        LVH(i) *
        (1 + tech[i] * 0.22) *
        (tech[i] >= 4 ? 1.5 : 1),
      i * 11 + 5,
      l,
      t
    );
  } else if (z === 1) {
    // low density: a house with a yard, a driveway and maybe a pool, playground or dog
    const wall = HWALL[nVar(i, 23, HWALL.length)],
      k2 = hh(i, 21);
    const k3 = hh(i, 604),
      yard =
        l >= 2 && k3 < (M.lval[i] > 70 ? 0.3 : 0.12)
          ? 'pool'
          : fm && k2 > 0.5
            ? 'play'
            : ['veg', 'flowers', 'trees', 'garden', 'play', 'tramp', 'veg', 'flowers', 'trees'][
                (k2 * 9) | 0
              ]; /* not everyone wants a pool: vegetable plots, flower beds or just trees */
    lotSurface(c, x + S * 0.02, y + S * 0.02, S * 0.96, S * 0.96, LAWNC[(hh(i, 600) * LAWNC.length) | 0]);
    if (hh(i, 603) < 0.35)
      for (let k = 1; k < 4; k += 2)
        Rc(c, x + S * 0.03, y + S * k * 0.24, S * 0.94, S * 0.24, 'rgba(255,255,255,.07)');
    Rc(c, x + S * 0.74, y + S * 0.6, S * 0.12, S * 0.4, '#c4c6c9'); // driveway
    yardFence(c, x, y, S, S, S, fenceType(i, M.lval[i] > 65 || l >= 3), x + S * 0.72, x + S * 0.88);
    if (M.lval[i] > 65 || l >= 3) {
      const tx = i % COLS,
        ty = (i / COLS) | 0;
      for (const [dx, dy] of [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ]) {
        const j = T(tx + dx, ty + dy);
        if (j < 0 || ter[j] !== 1) continue;
        houseDock(c, x, y, S, dx, dy, i, t);
        break;
      }
    } // waterfront homes in rich areas get a little dock and a boat
    if (Math.sin(t * 0.12 + i * 1.7) < 0.75)
      miniCar(
        c,
        x + S * 0.755,
        y + S * 0.68,
        S * 0.09,
        S * 0.15,
        ['#e5484d', '#3d8bfd', '#f5c518', '#fff', '#3fb85c'][(i + l) % 5],
        1
      ); // the car comes and goes
    if (yard === 'pool') yardPool(c, x, y, S, t, i);
    else if (yard === 'play') {
      Rc(c, x + S * 0.08, y + S * 0.06, S * 0.48, S * 0.22, '#ecd9a4');
      c.strokeStyle = '#3d8bfd';
      c.lineWidth = Math.max(1, S * 0.025);
      c.beginPath();
      c.moveTo(x + S * 0.1, y + S * 0.26);
      c.lineTo(x + S * 0.16, y + S * 0.08);
      c.lineTo(x + S * 0.22, y + S * 0.26);
      c.moveTo(x + S * 0.16, y + S * 0.08);
      c.lineTo(x + S * 0.36, y + S * 0.08);
      c.moveTo(x + S * 0.3, y + S * 0.26);
      c.lineTo(x + S * 0.36, y + S * 0.08);
      c.lineTo(x + S * 0.42, y + S * 0.26);
      c.stroke();
      const sw = Math.sin(t * 3 + i) * 0.5;
      c.strokeStyle = '#555';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x + S * 0.26, y + S * 0.08);
      c.lineTo(x + S * (0.26 + sw * 0.08), y + S * 0.2);
      c.stroke();
      Ci(c, x + S * (0.26 + sw * 0.08), y + S * 0.19, S * 0.03, '#e5484d');
      Rc(c, x + S * 0.46, y + S * 0.08, S * 0.06, S * 0.18, '#f5c518');
      Rc(c, x + S * 0.45, y + S * 0.08, S * 0.02, S * 0.18, '#999');
    } else if (yard === 'veg') {
      Rc(c, x + S * 0.07, y + S * 0.06, S * 0.5, S * 0.24, '#8a6440');
      for (let r = 0; r < 4; r++) {
        Rc(c, x + S * 0.09, y + S * (0.08 + r * 0.055), S * 0.46, S * 0.035, '#6b4a2e');
        const cr = ['#3fa860', '#7fcf5f', '#e5484d', '#f59a3c'][(hh(i, 620 + r) * 4) | 0];
        for (let m = 0; m < 7; m++)
          Ci(
            c,
            x + S * (0.11 + m * 0.065),
            y + S * (0.095 + r * 0.055),
            S * 0.018,
            m % 2 && cr !== '#3fa860' ? cr : '#3fa860'
          );
      }
      box3(c, x + S * 0.5, y + S * 0.08, S * 0.06, S * 0.08, 0, S * 0.07, '#7d5530', '#5d3f24', 0);
      if (hh(i, 625) < 0.5)
        box3(
          c,
          x + S * 0.08,
          y + S * 0.32,
          S * 0.16,
          S * 0.1,
          0,
          S * 0.08,
          'rgba(220,240,245,.7)',
          'rgba(180,215,225,.7)',
          0
        );
    } // raised beds, a water butt and sometimes a little greenhouse
    else if (yard === 'flowers') {
      const F = ['#ff8fa3', '#f5c518', '#c38bff', '#e5484d', '#ffffff', '#ff9a3c'];
      Rc(c, x + S * 0.07, y + S * 0.06, S * 0.5, S * 0.22, '#6ccd52');
      Ci(c, x + S * 0.32, y + S * 0.17, S * 0.04, '#cfc8ba');
      for (let k = 0; k < 16; k++) {
        const an = (k / 16) * 6.283,
          rr = S * (0.08 + (k % 2) * 0.04);
        shrub(
          c,
          x + S * 0.32 + Math.cos(an) * rr * 1.8,
          y + S * 0.17 + Math.sin(an) * rr * 0.9,
          S * 0.022,
          F[(k + ((hh(i, 630) * 6) | 0)) % 6]
        );
      }
      Rc(c, x + S * 0.07, y + S * 0.3, S * 0.3, S * 0.03, '#d8cfb8');
    } // round flower beds with a birdbath in the middle
    else if (yard === 'trees') {
      for (const [fx, fy, r] of [
        [0.14, 0.12, 0.1],
        [0.3, 0.2, 0.12],
        [0.48, 0.1, 0.09],
        [0.2, 0.32, 0.08],
      ])
        treeAt(c, x + S * fx, y + S * fy, S * r);
      shrub(c, x + S * 0.55, y + S * 0.24, S * 0.04);
    } // just a little orchard of trees
    else if (yard === 'garden') {
      Rc(c, x + S * 0.08, y + S * 0.07, S * 0.46, S * 0.2, '#9b7653');
      for (let k = 0; k < 3; k++)
        for (let m = 0; m < 5; m++)
          Ci(
            c,
            x + S * (0.12 + m * 0.09),
            y + S * (0.11 + k * 0.06),
            S * 0.025,
            ['#3fa860', '#e5484d', '#f5c518'][k]
          );
    } else {
      const bo = Math.abs(Math.sin(t * 4 + i)) * S * 0.08;
      Ci(c, x + S * 0.3, y + S * 0.17, S * 0.11, '#333');
      Ci(c, x + S * 0.3, y + S * 0.17, S * 0.09, '#3d8bfd');
      Ci(c, x + S * 0.3, y + S * 0.15 - bo, S * 0.03, '#f0c8a0');
    }
    for (let k = 0; k < 4; k++)
      if (k % 2) Rc(c, x + S * 0.05, y + S * (0.05 + k * 0.225), S * 0.62, S * 0.225, '#6ccd52'); // big mowed lawn
    const lvk = M.lval[i] > 75 ? 1.25 : M.lval[i] > 60 ? 1.12 : 1,
      hw = S * (l === 1 ? 0.17 : l === 2 ? 0.2 : 0.23) * lvk,
      hd = S * (l === 1 ? 0.12 : l === 2 ? 0.13 : 0.14) * lvk,
      hh2 = S * (l === 1 ? 0.1 : l === 2 ? 0.13 : 0.15) * (lvk > 1 ? lvk + 0.15 : 1);
    for (const [tx, ty] of [
      [0.1, 0.42],
      [0.58, 0.36],
      [0.12, 0.9],
    ])
      if (hh(i * 5 + tx * 9, 24) > 0.35) treeAt(c, x + S * tx, y + S * ty, S * 0.09);
    zprops(c, 'house', x, y, S, i, t);
    yardExtra(c, x + S * 0.06, y + S * 0.5, S, i, t, l);
    drawHouseWithActivity(
      c,
      x + S * 0.3,
      y + S * 0.56,
      hw,
      hd,
      hh2,
      wall,
      (l === 3 ? r2 : r)[0],
      (l === 3 ? r2 : r)[1],
      i,
      l,
      t
    );
    if (l === 3) Rc(c, x + S * 0.3, y + S * 0.72, hw, S * 0.02, '#ff8fa3'); // flower bed
    treeAt(c, x + S * 0.84, y + S * 0.2, S * 0.11);
    if (hh(i, 22) > 0.45) {
      const p = Math.sin(t * 0.9 + i),
        dir = Math.cos(t * 0.9 + i) > 0 ? 1 : -1;
      dog(c, x + S * (0.34 + p * 0.26), y + S * 0.93, S * 0.06, t, dir);
    }
    if (fm) {
      Ci(c, x + S * 0.62, y + S * 0.94, S * 0.04, '#ff6b4a');
      Ci(c, x + S * 0.56, y + S * 0.95, S * 0.035, '#7a5cd6');
    }
  } else if (z === 2 && dn) {
    const h = S * (0.5 + l * 0.3),
      gl = ['#5aa2e6', '#2bb3a3', '#7f98b3', '#3f78b8'][(v * 4) | 0],
      rw = (m) => Math.max(1, Math.round(((h * m) / S) * 5)); // office towers
    lotSurface(c, x + S * 0.04, y + S * 0.04, S * 0.92, S * 0.92, '#d6dbe1');
    zprops(c, 'office', x, y, S, i, t);
    zmore(c, 'office', x, y, S, i, t, l);
    drawOfficeTower(
      c,
      x + S * 0.18,
      y + S * 0.22,
      S * 0.64,
      S * 0.6,
      h * (0.85 + hh(i, 59) * 0.35) * LVH(i) * (1 + tech[i] * 0.22) * (tech[i] >= 4 ? 1.5 : 1),
      i * 7 + 3,
      l,
      t
    );
  } else if (z === 2) {
    const sw = SHOPW[(hh(i, 61) * SHOPW.length) | 0],
      sw2 = SHOPW[(hh(i, 63) * SHOPW.length) | 0],
      aw = SHOPA[(hh(i, 62) * SHOPA.length) | 0],
      aw2 = SHOPA[(hh(i, 64) * SHOPA.length) | 0],
      rf = SHOPR[(hh(i, 65) * SHOPR.length) | 0],
      gA = OGL[(hh(i, 66) * OGL.length) | 0],
      gB = OFR[(hh(i, 67) * OFR.length) | 0];
    if (l <= 2 && hh(i, 91) < 0.85) {
      shop(c, x, y, S, i, l, t);
      zmore(c, 'shop', x, y, S, i, t, l);
    } else if (l === 1) {
      if (q === 0) {
        block(c, x + S * 0.14, y + S * 0.52, S * 0.72, S * 0.38, S * 0.26, rf, sw);
        awn(c, x + S * 0.14, y + S * 0.9 - S * 0.26, S * 0.72, S * 0.08, aw);
        wins(c, x + S * 0.2, y + S * 0.9 - S * 0.16, S * 0.6, S * 0.12, 2, 1);
      } else if (q === 1) {
        block(c, x + S * 0.1, y + S * 0.45, S * 0.55, S * 0.3, S * 0.24, rf, sw);
        awn(c, x + S * 0.1, y + S * 0.75 - S * 0.24, S * 0.55, S * 0.07, aw);
        for (const [a, b] of [
          [0.25, 0.86],
          [0.55, 0.86],
          [0.82, 0.6],
        ]) {
          Ci(c, x + S * a, y + S * b, S * 0.09, '#e5484d');
          Ci(c, x + S * a, y + S * b, S * 0.03, '#fff');
        }
      } else {
        block(c, x + S * 0.12, y + S * 0.5, S * 0.76, S * 0.4, S * 0.28, rf, sw);
        awn(c, x + S * 0.12, y + S * 0.9 - S * 0.28, S * 0.76, S * 0.08, aw);
        wins(c, x + S * 0.18, y + S * 0.9 - S * 0.18, S * 0.64, S * 0.14, 3, 1);
      }
    } else if (l === 2) {
      if (q === 0) {
        block(c, x + S * 0.08, y + S * 0.5, S * 0.84, S * 0.42, S * 0.42, rf, sw);
        wins(c, x + S * 0.12, y + S * 0.92 - S * 0.38, S * 0.76, S * 0.22, 4, 2);
        awn(c, x + S * 0.08, y + S * 0.92 - S * 0.14, S * 0.84, S * 0.08, aw);
      } else if (q === 1) {
        Rc(c, x, y + S * 0.66, S, S * 0.34, '#a9afb6');
        for (let k = 0; k < 3; k++)
          RR(
            c,
            x + S * (0.1 + k * 0.3),
            y + S * 0.8,
            S * 0.16,
            S * 0.1,
            2,
            ['#e5484d', '#3d8bfd', '#f5c518'][k]
          );
        block(c, x + S * 0.04, y + S * 0.4, S * 0.92, S * 0.24, S * 0.26, rf, sw);
        wins(c, x + S * 0.08, y + S * 0.64 - S * 0.22, S * 0.84, S * 0.14, 5, 1);
      } else {
        for (const [a, col, ac] of [
          [0.05, sw, aw],
          [0.52, sw2, aw2],
        ]) {
          block(c, x + S * a, y + S * 0.52, S * 0.43, S * 0.38, S * 0.38, rf, col);
          wins(c, x + S * a + S * 0.04, y + S * 0.9 - S * 0.32, S * 0.35, S * 0.2, 2, 2);
          awn(c, x + S * a, y + S * 0.9 - S * 0.1, S * 0.43, S * 0.06, ac);
        }
      }
    } else {
      if (q === 0) {
        block(c, x + S * 0.2, y + S * 0.62, S * 0.6, S * 0.3, S * 0.95, gB, gA);
        wins(c, x + S * 0.24, y + S * 0.92 - S * 0.9, S * 0.52, S * 0.84, 3, 6);
      } else if (q === 1) {
        for (const [a, h] of [
          [0.08, 0.85],
          [0.54, 1.05],
        ]) {
          block(c, x + S * a, y + S * 0.66, S * 0.38, S * 0.26, S * h, gB, gA);
          wins(c, x + S * a + S * 0.03, y + S * 0.92 - S * h + S * 0.05, S * 0.32, S * h * 0.88, 2, 6);
        }
      } else {
        block(c, x + S * 0.18, y + S * 0.62, S * 0.64, S * 0.3, S * 0.9, gB, gA);
        wins(c, x + S * 0.22, y + S * 0.92 - S * 0.85, S * 0.56, S * 0.8, 3, 6);
        Rc(c, x + S * 0.48, y + S * 0.62 - S * 0.9 - S * 0.25, S * 0.04, S * 0.25, '#bbb');
      }
    }
  } else {
    if (!tc && hh(i, 98) < 0.8) {
      indOne(c, x, y, S, i, l, dn, t);
      return;
    }
    if (dn && !tc) {
      l = Math.min(3, l + 1);
      for (const [a, b] of [
        [0.84, 0.18],
        [0.64, 0.12],
      ]) {
        Ci(c, x + S * a, y + S * b, S * 0.13, '#7d868f');
        Ci(c, x + S * a, y + S * b, S * 0.1, '#c4ccd3');
      }
    } // heavy: bigger works and tanks
    if (tc) {
      lotSurface(c, x + S * 0.03, y + S * 0.03, S * 0.94, S * 0.94, '#cfd8cc');
      drawTechCell(c, x + S * 0.04, y + S * 0.04, S * 0.92, S * 0.92, S, t, i * 7 + 3, l, 0, techV(i));
      return;
    }
    if (false) {
      Ci(c, x + S * 0.7, y + S * 0.52 - S * (0.16 + l * 0.07) + S * 0.14, S * 0.1, '#3d8bfd');
      wins(c, x + S * 0.14, y + S * 0.92 - S * 0.14, S * 0.72, S * 0.1, 4, 1);
      return;
    }
    if (l === 1) {
      if (q === 0) block(c, x + S * 0.15, y + S * 0.52, S * 0.7, S * 0.38, S * 0.22, '#b7a58b', '#ddd2bc');
      else if (q === 1) {
        block(c, x + S * 0.08, y + S * 0.5, S * 0.6, S * 0.38, S * 0.26, '#8c9aa6', '#c9d1d8');
        for (let k = 0; k < 3; k++)
          Rc(c, x + S * (0.72 + (k % 2) * 0.1), y + S * (0.6 + k * 0.1), S * 0.12, S * 0.1, '#b8864f');
      } else {
        for (const a of [0.3, 0.68]) {
          Rc(c, x + S * (a - 0.14), y + S * 0.3, S * 0.28, S * 0.55, '#c9c2b0');
          Ci(c, x + S * a, y + S * 0.3, S * 0.14, '#e3dccb');
          Ci(c, x + S * a, y + S * 0.85, S * 0.14, '#b9b2a0');
        }
      }
    } else {
      const h = S * (l === 2 ? 0.3 : 0.38);
      if (q === 1) {
        block(c, x + S * 0.06, y + S * 0.6, S * 0.5, S * 0.32, h, '#9aa3ab', '#d5dade');
        for (const [a, b] of [
          [0.74, 0.3],
          [0.74, 0.7],
        ]) {
          Ci(c, x + S * a, y + S * b, S * 0.16, '#7d868f');
          Ci(c, x + S * a, y + S * b, S * 0.12, '#c4ccd3');
        }
        chim(c, x + S * 0.3, y + S * 0.12, S, t);
      } else {
        const col = q === 2 ? '#b85a46' : '#c9a64a',
          dk = q === 2 ? '#8f4535' : '#a7862f';
        block(c, x + S * 0.06, y + S * 0.55, S * 0.7, S * 0.38, h, col, '#e3d7bf');
        A(c, x + S * 0.4, y + S * 0.55 - h + S * 0.2);
        for (let k = 0; k < 3; k++) {
          c.fillStyle = dk;
          c.beginPath();
          const bx = x + S * 0.06 + k * S * 0.233;
          c.moveTo(bx, y + S * 0.55 - h + S * 0.3);
          c.lineTo(bx + S * 0.233, y + S * 0.55 - h + S * 0.3);
          c.lineTo(bx + S * 0.233, y + S * 0.55 - h + S * 0.08);
          c.fill();
        }
        chim(c, x + S * 0.8, y + S * 0.2, S, t);
        if (l === 3) chim(c, x + S * 0.64, y + S * 0.12, S, t + 0.4);
      }
    }
  }
}
