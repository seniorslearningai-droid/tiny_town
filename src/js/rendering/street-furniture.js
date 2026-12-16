// small street-level details on homes and offices (drawn before the building so it hides them when in front)
/* small things in the side yard of a house: shed, barbecue, greenhouse, dog kennel, hot tub, chicken coop, vegetable beds, swing seat */
function yardExtra(c, x, y, S, i, t, l) {
  const v = (hh(i, 141) * 9) | 0,
    lw2 = Math.max(0.7, S * 0.012);
  if (hh(i, 142) < 0.15) return;
  if (v === 0) {
    box3(c, x, y, S * 0.13, S * 0.1, 0, S * 0.08, '#c9a27e', '#a0703f', 1);
    gable(c, x, y, S * 0.13, S * 0.1, S * 0.08, S * 0.05, '#6b4a30', '#5a3d22', '#a0703f');
  } else if (v === 1) {
    Rc(c, x, y, S * 0.18, S * 0.14, '#d9cfb8');
    cyl(c, x + S * 0.05, y + S * 0.05, S * 0.03, S * 0.07, '#333');
    for (let k = 0; k < 2; k++)
      box3(
        c,
        x + S * (0.09 + k * 0.05),
        y + S * 0.08,
        S * 0.035,
        S * 0.035,
        0,
        S * 0.035,
        '#f2f2f2',
        '#ccc',
        0
      );
    if (((t * 2) | 0) % 2) {
      const q = P(x + S * 0.05, y + S * 0.05, S * 0.09);
      scr(c, () => smoke(c, q[0], q[1], S * 0.5, t + i, '#bbb', 0.4));
    }
  } else if (v === 2) {
    box3(c, x, y, S * 0.16, S * 0.1, 0, S * 0.08, 'rgba(200,235,250,.7)', 'rgba(160,210,235,.7)', 0);
    gable(c, x, y, S * 0.16, S * 0.1, S * 0.08, S * 0.04, '#dff4fb', '#c6e8f5', '#bfe3f5');
    for (let k = 0; k < 3; k++) Ci(c, x + S * (0.03 + k * 0.05), y + S * 0.05, S * 0.02, '#3fa860');
  } else if (v === 3) {
    box3(c, x, y, S * 0.08, S * 0.07, 0, S * 0.05, '#c0392b', '#a0302a', 1);
    gable(c, x, y, S * 0.08, S * 0.07, S * 0.05, S * 0.03, '#6b4a30', '#5a3d22', '#c0392b');
    const dx = Math.sin(t * 1.3 + i) * S * 0.04;
    box3(
      c,
      x + S * 0.11 + dx,
      y + S * 0.05,
      S * 0.05,
      S * 0.025,
      0,
      S * 0.03,
      ['#8a5f3a', '#f2e8d5', '#333'][i % 3],
      '#6b4a30',
      0
    );
  } else if (v === 4 && l >= 2) {
    Rc(c, x, y, S * 0.18, S * 0.14, '#c9a27e');
    cyl(c, x + S * 0.09, y + S * 0.07, S * 0.06, S * 0.04, '#a0703f');
    Ci(c, x + S * 0.09, y + S * 0.07, S * 0.05, '#7fd3ff');
  } else if (v === 5) {
    box3(c, x, y, S * 0.1, S * 0.07, 0, S * 0.07, '#e8d5a3', '#c9a27e', 1);
    gable(c, x, y, S * 0.1, S * 0.07, S * 0.07, S * 0.03, '#a0302a', '#8a2a24', '#c9a27e');
    for (let k = 0; k < 3; k++)
      Ci(
        c,
        x + S * (0.12 + Math.sin(t + k * 2) * 0.02),
        y + S * (0.03 + k * 0.04),
        S * 0.015,
        k % 2 ? '#fff' : '#c97f5a'
      );
  } else if (v === 6) {
    for (let k = 0; k < 3; k++) {
      box3(c, x + k * S * 0.06, y, S * 0.05, S * 0.13, 0, S * 0.025, '#8a5f3a', '#6b4a30', 0);
      for (let m = 0; m < 3; m++)
        Ci(
          c,
          x + k * S * 0.06 + S * 0.025,
          y + S * (0.025 + m * 0.04),
          S * 0.012,
          ['#3fa860', '#e5484d', '#f5c518'][(k + m) % 3]
        );
    }
  } else if (v === 7) {
    for (const [a, b] of [
      [0, 0],
      [0.14, 0],
    ])
      seg(c, P(x + S * a, y + S * 0.05, 0), P(x + S * a, y + S * 0.05, S * 0.1), '#6b4a30', lw2);
    seg(c, P(x, y + S * 0.05, S * 0.1), P(x + S * 0.14, y + S * 0.05, S * 0.1), '#6b4a30', lw2);
    const sw = Math.sin(t * 2 + i) * S * 0.015;
    box3(c, x + S * 0.03, y + S * 0.04 + sw, S * 0.08, S * 0.03, S * 0.04, S * 0.01, '#e5484d', '#c0392b', 0);
  } else {
    seg(c, P(x + S * 0.05, y + S * 0.05, 0), P(x + S * 0.05, y + S * 0.05, S * 0.22), '#ddd', lw2);
    const fl = Math.sin(t * 3 + i) * S * 0.01;
    box3(
      c,
      x + S * 0.05,
      y + S * 0.05,
      S * 0.07,
      S * 0.005,
      S * 0.17 + fl,
      S * 0.045,
      ['#3d8bfd', '#e5484d', '#3fb85c', '#f5c518'][i % 4],
      ['#3d8bfd', '#e5484d', '#3fb85c', '#f5c518'][i % 4],
      0
    );
  }
}
/* little 3D street things around apartments, shops and offices */
const CARC = ['#e5484d', '#3d8bfd', '#f5c518', '#f2f2f2', '#333a44', '#3fb85c', '#9aa3ab', '#7a5cd6'];
function zDot(c, x, y, z, r, f) {
  const q = P(x, y, z);
  scr(c, () => {
    c.fillStyle = f;
    c.beginPath();
    c.arc(q[0], q[1], Math.max(0.5, r), 0, 7);
    c.fill();
  });
}
function zCar3(c, px, py, S, col, vert) {
  const L = S * 0.16,
    Wd = S * 0.08,
    w = vert ? Wd : L,
    d = vert ? L : Wd;
  box3(c, px, py, w, d, S * 0.01, S * 0.04, col, shade(col, 0.2), 1);
  box3(
    c,
    px + (vert ? Wd * 0.12 : L * 0.25),
    py + (vert ? L * 0.25 : Wd * 0.12),
    vert ? Wd * 0.76 : L * 0.5,
    vert ? L * 0.5 : Wd * 0.76,
    S * 0.05,
    S * 0.03,
    '#bfe0f5',
    shade(col, 0.1),
    0
  );
}
function zUmb(c, px, py, S, col, t) {
  seg(c, P(px, py, 0), P(px, py, S * 0.11), '#ddd', Math.max(0.6, S * 0.01));
  const pts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    pts.push(P(px + Math.cos(a) * S * 0.06, py + Math.sin(a) * S * 0.06, S * 0.1));
  }
  const tp = P(px, py, S * 0.13);
  scr(c, () => {
    poly(c, pts, col);
    poly(c, [pts[0], pts[2], tp], shade(col, 0.12));
    poly(c, [pts[4], pts[6], tp], shade(col, -0.05));
  });
  box3(c, px - S * 0.03, py - S * 0.03, S * 0.06, S * 0.06, S * 0.035, S * 0.008, '#f2f2f2', '#ccc', 0);
  for (const a of [-1, 1])
    box3(
      c,
      px + a * S * 0.05 - S * 0.012,
      py - S * 0.012,
      S * 0.024,
      S * 0.024,
      0,
      S * 0.03,
      '#8a5f3a',
      '#6b4a30',
      0
    );
}
function zStop(c, px, py, S) {
  box3(c, px, py, S * 0.18, S * 0.05, 0, S * 0.13, 'rgba(190,225,245,.55)', 'rgba(150,200,230,.55)', 0);
  box3(c, px - S * 0.01, py - S * 0.01, S * 0.2, S * 0.07, S * 0.13, S * 0.015, '#3d8bfd', '#2f6fd0', 0);
  seg(c, P(px + S * 0.22, py, 0), P(px + S * 0.22, py, S * 0.16), '#777', Math.max(0.6, S * 0.01));
  zDot(c, px + S * 0.22, py, S * 0.17, S * 0.025, '#3d8bfd');
}
function zmore(c, k, x, y, S, i, t, l) {
  const v = hh(i, 151),
    v2 = hh(i, 152),
    v3 = hh(i, 153),
    cc = (n) => CARC[(hh(i, 160 + n) * CARC.length) | 0];
  if (k === 'apt') {
    /* parking bay, playground corner, bus stop, laundry, bikes */
    if (v < 0.55) {
      Rc(c, x + S * 0.04, y + S * 0.83, S * 0.5, S * 0.14, '#8c9096');
      for (let n = 0; n < 3; n++) {
        Rc(c, x + S * (0.05 + n * 0.165), y + S * 0.83, S * 0.008, S * 0.14, '#f2f2f2');
        if (hh(i, 170 + n) < 0.75) zCar3(c, x + S * (0.08 + n * 0.165), y + S * 0.85, S, cc(n), 1);
      }
    } else if (v < 0.8) {
      RR(c, x + S * 0.05, y + S * 0.84, S * 0.3, S * 0.12, S * 0.03, '#ecd9a4');
      box3(c, x + S * 0.08, y + S * 0.86, S * 0.05, S * 0.05, 0, S * 0.1, '#e5484d', '#c0392b', 0);
      seg(
        c,
        P(x + S * 0.13, y + S * 0.9, S * 0.1),
        P(x + S * 0.2, y + S * 0.92, 0),
        '#f5c518',
        Math.max(1, S * 0.02)
      );
      const sw = Math.sin(t * 3 + i) * 0.03;
      for (const a of [0.24, 0.32])
        seg(
          c,
          P(x + S * a, y + S * 0.88, 0),
          P(x + S * a, y + S * 0.88, S * 0.1),
          '#555',
          Math.max(0.6, S * 0.01)
        );
      seg(
        c,
        P(x + S * 0.28, y + S * 0.88, S * 0.1),
        P(x + S * (0.28 + sw), y + S * 0.92, S * 0.03),
        '#555',
        Math.max(0.5, S * 0.008)
      );
    } else zStop(c, x + S * 0.08, y + S * 0.86, S);
    if (v2 < 0.4) {
      seg(
        c,
        P(x + S * 0.9, y + S * 0.3, S * 0.1),
        P(x + S * 0.9, y + S * 0.7, S * 0.1),
        '#999',
        Math.max(0.5, S * 0.006)
      );
      for (let n = 0; n < 4; n++)
        box3(
          c,
          x + S * 0.895,
          y + S * (0.33 + n * 0.09),
          S * 0.01,
          S * 0.04,
          S * 0.05,
          S * 0.045,
          ['#e5484d', '#fff', '#3d8bfd', '#f5c518'][(n + i) % 4],
          ['#e5484d', '#fff', '#3d8bfd', '#f5c518'][(n + i) % 4],
          0
        );
    }
    if (v3 < 0.5) for (let n = 0; n < 2; n++) zBike(c, x + S * (0.62 + n * 0.07), y + S * 0.92, S, cc(n + 4));
  } else if (k === 'shop') {
    /* café tables, sandwich board, delivery van, flower stall */
    if (v < 0.45) {
      for (let n = 0; n < 2; n++)
        zUmb(
          c,
          x + S * (0.15 + n * 0.2),
          y + S * 0.93,
          S,
          ['#e5484d', '#3fb85c', '#3d8bfd', '#f5c518', '#f28ab2'][(i + n) % 5],
          t
        );
    } else if (v < 0.7) {
      box3(c, x + S * 0.06, y + S * 0.88, S * 0.22, S * 0.09, 0, S * 0.1, '#f2f2f2', cc(1), 1);
      box3(c, x + S * 0.2, y + S * 0.88, S * 0.07, S * 0.09, 0, S * 0.07, '#f2f2f2', '#bfe0f5', 0);
    } else {
      box3(c, x + S * 0.08, y + S * 0.9, S * 0.16, S * 0.06, 0, S * 0.05, '#8a5f3a', '#6b4a30', 0);
      for (let n = 0; n < 6; n++)
        zDot(
          c,
          x + S * (0.1 + n * 0.025),
          y + S * 0.92,
          S * 0.06,
          S * 0.014,
          ['#e5484d', '#f5c518', '#f28ab2', '#fff'][n % 4]
        );
    }
    if (v2 < 0.6) {
      const bx = x + S * 0.62,
        by = y + S * 0.93;
      box3(c, bx, by, S * 0.04, S * 0.025, 0, S * 0.07, '#333', '#222', 0);
      zDot(c, bx + S * 0.02, by, S * 0.05, S * 0.01, '#fff');
    }
    if (v3 < 0.45) zCar3(c, x + S * 0.75, y + S * 0.88, S, cc(2), 0);
  } else if (k === 'office') {
    /* plaza fountain or sculpture, taxis, food truck, flags */
    if (v < 0.4) {
      cyl(c, x + S * 0.5, y + S * 0.91, S * 0.07, S * 0.03, '#d8d2c2');
      zDot(c, x + S * 0.5, y + S * 0.91, S * 0.031, S * 0.045, '#4aa8de');
      seg(
        c,
        P(x + S * 0.5, y + S * 0.91, S * 0.03),
        P(x + S * 0.5, y + S * 0.91, S * (0.08 + Math.sin(t * 6) * 0.01)),
        '#cfe8f8',
        Math.max(1, S * 0.015)
      );
    } else if (v < 0.7) {
      box3(c, x + S * 0.46, y + S * 0.88, S * 0.06, S * 0.06, 0, S * 0.04, '#c9ccd1', '#9ea4ab', 0);
      const a = t * 0.3 + i;
      for (let n = 0; n < 3; n++)
        box3(
          c,
          x + S * (0.47 + Math.cos(a + n * 2) * 0.01),
          y + S * (0.89 + Math.sin(a + n * 2) * 0.01),
          S * 0.04,
          S * 0.04,
          S * (0.04 + n * 0.05),
          S * 0.05,
          ['#e5484d', '#f5c518', '#3d8bfd'][(n + i) % 3],
          shade(['#e5484d', '#f5c518', '#3d8bfd'][(n + i) % 3], 0.2),
          0
        );
    } else {
      box3(c, x + S * 0.42, y + S * 0.86, S * 0.2, S * 0.09, 0, S * 0.1, cc(3), shade(cc(3), 0.2), 1);
      box3(c, x + S * 0.44, y + S * 0.86, S * 0.12, S * 0.01, S * 0.05, S * 0.04, '#ffd23f', '#ffd23f', 0);
    }
    if (v2 < 0.6) zCar3(c, x + S * 0.74, y + S * 0.9, S, '#f5c518', 0);
    if (v3 < 0.5)
      for (let n = 0; n < 3; n++) {
        seg(
          c,
          P(x + S * (0.08 + n * 0.04), y + S * 0.9, 0),
          P(x + S * (0.08 + n * 0.04), y + S * 0.9, S * 0.25),
          '#ddd',
          Math.max(0.6, S * 0.01)
        );
        box3(
          c,
          x + S * (0.08 + n * 0.04),
          y + S * 0.9,
          S * 0.035,
          S * 0.003,
          S * 0.2,
          S * 0.035,
          ['#e5484d', '#3d8bfd', '#3fb85c'][n],
          ['#e5484d', '#3d8bfd', '#3fb85c'][n],
          0
        );
      }
  }
}
function zprops(c, kind2, x, y, S, i, t) {
  const v = hh(i, 131);
  if (kind2 === 'house') {
    seg(
      c,
      P(x + S * 0.66, y + S * 0.95, 0),
      P(x + S * 0.66, y + S * 0.95, S * 0.07),
      '#6b4a30',
      Math.max(0.8, S * 0.012)
    );
    box3(c, x + S * 0.64, y + S * 0.93, S * 0.04, S * 0.03, S * 0.07, S * 0.03, '#e5484d', '#c0392b', 0);
    if (v > 0.3) zBins(c, x + S * 0.86, y + S * 0.9, S);
    if (v > 0.6)
      seg(
        c,
        P(x + S * 0.05, y + S * 0.97, S * 0.04),
        P(x + S * 0.6, y + S * 0.97, S * 0.04),
        '#ffffff',
        Math.max(0.8, S * 0.012)
      );
  } else if (kind2 === 'apt') {
    zBench(c, x + S * 0.08, y + S * 0.9, S);
    if (v > 0.25) {
      zBike(c, x + S * 0.3, y + S * 0.93, S, '#e5484d');
      zBike(c, x + S * 0.38, y + S * 0.93, S, '#3d8bfd');
    }
    zLamp(c, x + S * 0.06, y + S * 0.08, S, S * 0.22);
    if (v > 0.5) zBins(c, x + S * 0.84, y + S * 0.08, S);
    if (v > 0.7) zPlanter(c, x + S * 0.5, y + S * 0.88, S, i);
  } else if (kind2 === 'office') {
    zPlanter(c, x + S * 0.06, y + S * 0.86, S, i);
    zPlanter(c, x + S * 0.86, y + S * 0.06, S, i + 1);
    zLamp(c, x + S * 0.06, y + S * 0.08, S, S * 0.24);
    zLamp(c, x + S * 0.92, y + S * 0.92, S, S * 0.24);
    if (v > 0.4)
      for (let k = 0; k < 3; k++)
        cbFlag(
          c,
          x + S * (0.3 + k * 0.1),
          y + S * 0.95,
          S * 0.3,
          ['#e5484d', '#3d8bfd', '#f5c518'][k],
          t + k,
          S
        );
  }
}
