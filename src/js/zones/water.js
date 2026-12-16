function waterWorksYard(c, x, y, w) {
  surfaceFinish(c, x + 0.03 * w, y + 0.03 * w, w * 0.94, w * 0.94, 0, 'stone');
  servicePad(c, x, y, w, 9);
  servicePipe(
    c,
    x,
    y,
    w,
    [
      [0.22, 0.22],
      [0.22, 0.46],
      [0.54, 0.46],
      [0.54, 0.17],
    ],
    '#2474a9'
  );
  servicePipe(
    c,
    x,
    y,
    w,
    [
      [0.54, 0.46],
      [0.54, 0.73],
      [0.67, 0.73],
    ],
    '#3478ae'
  );
  for (const [u, v] of [
    [0.22, 0.46],
    [0.54, 0.46],
    [0.54, 0.73],
  ]) {
    const px = x + w * u,
      py = y + w * v;
    cyl(c, px, py, S * 0.04, S * 0.12, '#687a89');
    cyl(c, px, py, S * 0.07, S * 0.026, '#e34c3c', 0, S * 0.12);
  }
}
function drawWaterModule(c, k8, x, y, W, S, t, sd, D, X, Y) {
  const rail = (x0, y0, x1, y1, z) => seg(c, P(x0, y0, z), P(x1, y1, z), '#f5c518', Math.max(0.8, S * 0.012)),
    wheel = (p, r) =>
      scr(c, () => {
        c.strokeStyle = '#e5484d';
        c.lineWidth = Math.max(0.8, S * 0.012);
        c.beginPath();
        c.arc(p[0], p[1], r, 0, 7);
        c.moveTo(p[0] - r, p[1]);
        c.lineTo(p[0] + r, p[1]);
        c.stroke();
      });
  if (k8 === 4) {
    /* clarifiers: two round tanks of clear water with turning bridges and a weir ring, and a chemical dosing hut with drums and a lime silo */
    for (let q = 0; q < 2; q++) {
      const cx = X(0.3 + q * 0.36),
        cy = Y(0.32 + q * 0.3),
        r = W * 0.2;
      Ci(c, cx, cy, r, '#9aa0a8');
      Ci(c, cx, cy, r * 0.88, '#5fb3e6');
      setM(c, GM);
      c.strokeStyle = 'rgba(255,255,255,.6)';
      c.lineWidth = Math.max(0.6, S * 0.01);
      c.beginPath();
      c.ellipse(cx, cy, r * 0.72, r * 0.72, 0, 0, 7);
      c.stroke();
      CURM = null;
      D.add(cx, cy, () => {
        const an = t * 0.35 + q * 2 + sd;
        box3(c, cx - S * 0.03, cy - S * 0.03, S * 0.06, S * 0.06, 0, S * 0.1, '#c9ccd1', '#a8adb3', 0);
        const e = P(cx + Math.cos(an) * r * 0.88, cy + Math.sin(an) * r * 0.88, S * 0.07);
        seg(c, P(cx, cy, S * 0.09), e, '#e8ebee', Math.max(1.5, S * 0.045));
        seg(
          c,
          P(cx, cy, S * 0.13),
          P(cx + Math.cos(an) * r * 0.88, cy + Math.sin(an) * r * 0.88, S * 0.11),
          '#f5c518',
          Math.max(0.8, S * 0.012)
        );
        sdot(c, e, Math.max(1, S * 0.02), '#4a5560');
      });
    }
    D.add(X(0.8), Y(0.2), () => {
      box3(c, X(0.7), Y(0.08), W * 0.22, W * 0.16, 0, W * 0.14, '#e8ebee', '#d3d8dd', 1);
      box3(c, X(0.7), Y(0.08), W * 0.22, W * 0.16, W * 0.14, W * 0.02, '#2a8fd0', '#1f6fa8', 0);
      cyl(c, X(0.9), Y(0.32), W * 0.05, W * 0.3, '#d9dde1', 1, 0);
      seg(c, P(X(0.9), Y(0.32), W * 0.3), P(X(0.8), Y(0.16), W * 0.17), '#9aa0a8', Math.max(1, S * 0.02));
    });
    for (let q = 0; q < 4; q++)
      D.add(X(0.12 + q * 0.06), Y(0.9), () =>
        cyl(
          c,
          X(0.12 + q * 0.06),
          Y(0.9),
          W * 0.025,
          W * 0.06,
          ['#2a8fd0', '#f5c518', '#2a8fd0', '#e8ebee'][q],
          0,
          0
        )
      );
    return;
  }
  if (k8 === 5) {
    /* intake pump house: a brick hall with a pitched roof, three big blue pipes with red valve wheels, a gantry crane and a worker */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#b9bfc6');
    for (let q = 0; q < 3; q++) {
      const py = 0.58 + q * 0.12;
      D.add(X(0.7), Y(py), () => {
        box3(c, X(0.45), Y(py), W * 0.5, W * 0.07, W * 0.02, W * 0.07, '#2a8fd0', '#1f6fa8', 0);
        box3(c, X(0.62), Y(py - 0.01), W * 0.05, W * 0.09, W * 0.015, W * 0.1, '#1f6fa8', '#174f7a', 0);
        wheel(P(X(0.645), Y(py + 0.035), W * 0.16), Math.max(1.2, W * 0.03));
      });
    }
    D.add(X(0.3), Y(0.35), () => {
      const bx = X(0.08),
        by = Y(0.1),
        bw = W * 0.4,
        bd = W * 0.75,
        h = W * 0.26;
      box3(c, bx, by, bw, bd, 0, h, '#b5523a', '#94422f', 1);
      owins(c, bx, by, bw, bd, 0, h, 2, '#9fc8ea');
      gable(c, bx, by, bw, bd, h, W * 0.12, '#5d6670', '#4a5560', '#b5523a');
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#ffffff';
        c.font = '700 ' + Math.max(5, W * 0.045) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('PUMP HOUSE', bx + bw / 2, fy - h * 0.82);
      });
    });
    D.add(X(0.75), Y(0.3), () => {
      for (const a of [0.55, 0.92])
        seg(c, P(X(a), Y(0.3), 0), P(X(a), Y(0.3), W * 0.32), '#f5c518', Math.max(1, S * 0.025));
      seg(c, P(X(0.55), Y(0.3), W * 0.32), P(X(0.92), Y(0.3), W * 0.32), '#f5c518', Math.max(1.2, S * 0.03));
      const u = (Math.sin(t * 0.3 + sd) + 1) / 2,
        hx = X(0.58 + u * 0.3);
      seg(c, P(hx, Y(0.3), W * 0.32), P(hx, Y(0.3), W * 0.18), '#4a5560', Math.max(0.6, S * 0.008));
      box3(c, hx - W * 0.03, Y(0.27), W * 0.06, W * 0.06, W * 0.12, W * 0.06, '#2a8fd0', '#1f6fa8', 0);
    });
    D.add(X(0.6), Y(0.9), () =>
      zPpl(c, X(0.55) + Math.sin(t * 0.25 + sd) * S * 0.1, Y(0.92), S * 0.8, '#f28c28')
    );
    return;
  }
  if (k8 === 6) {
    /* covered clean water tanks: two grassed domes with air vents and hatches, a fenced path and a small lab with a radio mast */
    for (let q = 0; q < 2; q++) {
      const cx = X(0.3 + q * 0.4),
        cy = Y(0.35 + q * 0.25);
      D.add(cx, cy, () => {
        cyl(c, cx, cy, W * 0.19, W * 0.07, '#9aa0a8', 0, 0);
        cyl(c, cx, cy, W * 0.19, W * 0.04, '#7cc35a', 1, W * 0.07);
        for (let v = 0; v < 3; v++) {
          const an = v * 2.1 + q,
            vx = cx + Math.cos(an) * W * 0.1,
            vy = cy + Math.sin(an) * W * 0.1;
          seg(c, P(vx, vy, W * 0.1), P(vx, vy, W * 0.16), '#c9ccd1', Math.max(1, S * 0.02));
          sdot(c, P(vx, vy, W * 0.17), Math.max(1, S * 0.025), '#e8ebee');
        }
        box3(
          c,
          cx - W * 0.03,
          cy - W * 0.03,
          W * 0.06,
          W * 0.06,
          W * 0.11,
          W * 0.02,
          '#4a5560',
          '#3a3f45',
          0
        );
      });
    }
    Rc(c, X(0.06), Y(0.86), W * 0.88, W * 0.04, '#d8cfb8');
    for (let q = 0; q < 9; q++)
      D.add(X(0.08 + q * 0.1), Y(0.92), () =>
        seg(
          c,
          P(X(0.08 + q * 0.1), Y(0.93), 0),
          P(X(0.08 + q * 0.1), Y(0.93), W * 0.06),
          '#8a929a',
          Math.max(0.6, S * 0.01)
        )
      );
    D.add(X(0.82), Y(0.2), () => {
      box3(c, X(0.72), Y(0.08), W * 0.2, W * 0.14, 0, W * 0.1, '#ffffff', '#e3e8ee', 1);
      seg(
        c,
        P(X(0.88), Y(0.12), W * 0.1),
        P(X(0.88), Y(0.12), W * 0.36),
        '#9aa0a8',
        Math.max(0.8, S * 0.015)
      );
      sdot(
        c,
        P(X(0.88), Y(0.12), W * 0.37),
        Math.max(1, S * 0.02),
        ((t * 2) | 0) % 2 ? '#e5484d' : '#ffd23f'
      );
    });
    return;
  }
  /* k8===7: aeration lagoon: a pond with fountain jets, a stepped cascade feeding it, a footbridge with rails, reeds and a worker taking samples */
  Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#8fcf6a');
  Rc(c, X(0.12), Y(0.2), W * 0.72, W * 0.62, '#9aa0a8');
  Rc(c, X(0.14), Y(0.22), W * 0.68, W * 0.58, '#4aa8e8');
  for (let q = 0; q < 3; q++)
    D.add(X(0.88), Y(0.25 + q * 0.1), () =>
      box3(c, X(0.84), Y(0.22 + q * 0.1), W * 0.1, W * 0.1, 0, W * (0.12 - q * 0.04), '#9aa0a8', '#7d868f', 0)
    );
  for (let q = 0; q < 3; q++) {
    const fx = X(0.3 + q * 0.2),
      fy = Y(0.4 + (q % 2) * 0.2);
    D.add(fx, fy, () => {
      sdot(c, P(fx, fy, S * 0.01), Math.max(1, S * 0.03), '#d9eef8');
      for (let d = 0; d < 8; d++) {
        const an = d * 0.785,
          ph = (t * 1.2 + d / 8 + q * 0.3) % 1,
          r = W * 0.08 * ph;
        sdot(
          c,
          P(fx + Math.cos(an) * r, fy + Math.sin(an) * r, W * 0.18 * Math.sin(ph * Math.PI)),
          Math.max(0.8, S * 0.02 * (1 - ph * 0.5)),
          'rgba(235,248,255,' + (1 - ph * 0.7).toFixed(2) + ')'
        );
      }
    });
  }
  D.add(X(0.5), Y(0.5), () => {
    box3(c, X(0.48), Y(0.2), W * 0.05, W * 0.62, W * 0.05, W * 0.02, '#c9ccd1', '#a8adb3', 0);
    rail(X(0.48), Y(0.2), X(0.48), Y(0.82), W * 0.11);
    rail(X(0.53), Y(0.2), X(0.53), Y(0.82), W * 0.11);
  });
  for (let q = 0; q < 8; q++) {
    const fx = 0.08 + (q % 2) * 0.03,
      fy = 0.25 + ((q / 2) | 0) * 0.14;
    D.add(X(fx), Y(fy), () =>
      seg(
        c,
        P(X(fx), Y(fy), 0),
        P(X(fx) + S * 0.015 * Math.sin(t + q), Y(fy), S * 0.15),
        '#4f8a3a',
        Math.max(1, S * 0.018)
      )
    );
  }
  D.add(X(0.5), Y(0.9), () => zPpl(c, X(0.5), Y(0.88), S * 0.8, '#f28c28'));
  return;
}
/* a water treatment plant: intake tower, settling tanks with turning arms, filter beds, a pump hall and a water tower */
function drawWaterPlant(c, x, y, W, S, t) {
  lot(c, x, y, W, '#cdd5c0');
  Rc(c, x + W * 0.03, y + W * 0.03, W * 0.94, W * 0.94, '#bfc6b6');
  Rc(c, x, y + W * 0.48, W, W * 0.05, '#a8ae9f');
  Rc(c, x + W * 0.48, y, W * 0.05, W * 0.48, '#a8ae9f');
  if (showCloseDetail()) waterWorksYard(c, x, y, W);
  /* filter beds */
  for (let r = 0; r < 2; r++)
    for (let q = 0; q < 3; q++) {
      const bx = x + W * (0.56 + q * 0.135),
        by = y + W * (0.06 + r * 0.2),
        bw = W * 0.12,
        bd = W * 0.17;
      box3(c, bx, by, bw, bd, 0, S * 0.08, '#9aa3ab', '#8a939c', 0);
      setM(c, roofM(S * 0.08));
      c.fillStyle = (t * 0.5 + q + r * 2) % 6 < 1 ? '#7cc4f0' : '#3a9ad9';
      c.fillRect(bx + bw * 0.08, by + bd * 0.08, bw * 0.84, bd * 0.84);
      if (showCloseDetail()) {
        c.fillStyle = 'rgba(218,249,255,.66)';
        for (let k = 1; k <= 5; k++)
          c.fillRect(
            bx + bw * (0.18 + 0.1 * Math.sin(k + t + r)),
            by + (bd * k) / 6,
            bw * (0.34 + 0.14 * (k % 2)),
            S * 0.017
          );
        utilityRail(c, bx, by, bw, bd, S * 0.08);
      }
      CURM = null;
    }
  /* round settling tanks with turning arms */
  for (const [fx, fy] of [
    [0.2, 0.7],
    [0.44, 0.8],
    [0.2, 0.92],
  ].slice(0, 2)) {
    const px = x + W * fx,
      py = y + W * fy,
      r = W * 0.13;
    cyl(c, px, py, r, S * 0.12, '#9aa3ab');
    setM(c, roofM(S * 0.12));
    c.fillStyle = '#4aa8e8';
    c.beginPath();
    c.arc(px, py, r * 0.9, 0, 7);
    c.fill();
    c.strokeStyle = '#e6e8ea';
    c.lineWidth = Math.max(1, S * 0.03);
    c.beginPath();
    const a = t * 0.4 + fx * 9;
    c.moveTo(px - Math.cos(a) * r * 0.9, py - Math.sin(a) * r * 0.9);
    c.lineTo(px + Math.cos(a) * r * 0.9, py + Math.sin(a) * r * 0.9);
    c.stroke();
    c.fillStyle = '#d9dde1';
    c.beginPath();
    c.arc(px, py, r * 0.12, 0, 7);
    c.fill();
    if (showCloseDetail()) {
      c.lineWidth = 1;
      c.strokeStyle = 'rgba(186,240,255,.68)';
      for (const f of [0.42, 0.71]) {
        c.beginPath();
        c.arc(px, py, r * f, a + 0.2, a + 4.9);
        c.stroke();
      }
      tankWalk(c, px, py, r * 0.96, S * 0.12);
    }
    CURM = null;
  }
  /* pump hall and offices */
  const hx = x + W * 0.6,
    hy = y + W * 0.58,
    hw = W * 0.34,
    hd = W * 0.3,
    h = S * 0.45;
  box3(c, hx, hy, hw, hd, 0, h, '#c9785a', '#b5654a', 1);
  gable(c, hx, hy, hw, hd, h, S * 0.18, '#6b7580', '#59626b', '#c9785a');
  doors(c, hx, hy, hw, hd, h, 3, '#5b4636');
  box3(c, x + W * 0.62, y + W * 0.9, W * 0.18, W * 0.06, 0, S * 0.25, '#e6e2d8', '#cfc9bb', 1);
  /* water tower */
  const cx = x + W * 0.22,
    cy = y + W * 0.22,
    lz = S * 1.1,
    tr = S * 0.32,
    th = S * 0.4,
    lw = Math.max(1, S * 0.05);
  for (const [dx, dy] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    seg(
      c,
      P(cx + dx * S * 0.3, cy + dy * S * 0.3, 0),
      P(cx + dx * S * 0.2, cy + dy * S * 0.2, lz),
      '#7d868f',
      lw
    );
  for (const z of [lz * 0.35, lz * 0.7])
    for (const [p, q] of [
      [
        [-1, -1],
        [1, -1],
      ],
      [
        [1, -1],
        [1, 1],
      ],
      [
        [1, 1],
        [-1, 1],
      ],
      [
        [-1, 1],
        [-1, -1],
      ],
    ]) {
      const f = 0.3 - (z / lz) * 0.09;
      seg(
        c,
        P(cx + p[0] * S * f, cy + p[1] * S * f, z),
        P(cx + q[0] * S * f, cy + q[1] * S * f, z),
        '#9aa3ab',
        Math.max(0.6, S * 0.02)
      );
    }
  if (showCloseDetail()) {
    seg(c, P(cx, cy, 0), P(cx, cy, lz), '#3478ae', S * 0.085);
    for (const sign of [-1, 1])
      for (const j of [-1, 1]) {
        seg(
          c,
          P(cx + sign * 0.3 * S, cy + j * 0.3 * S, 0),
          P(cx - sign * 0.2 * S, cy + j * 0.2 * S, lz),
          '#637786',
          S * 0.025
        );
        seg(
          c,
          P(cx + j * 0.3 * S, cy + sign * 0.3 * S, 0),
          P(cx + j * 0.2 * S, cy - sign * 0.2 * S, lz),
          '#637786',
          S * 0.025
        );
      }
  }
  cyl(c, cx, cy, tr, th, '#4aa8e8', 0, lz);
  cyl(c, cx, cy, tr * 1.01, S * 0.06, '#f2f4f6', 0, lz + th * 0.45);
  cyl(c, cx, cy, tr * 1.04, S * 0.12, '#3a7fc0', 1, lz + th);
  if (showCloseDetail()) {
    tankWalk(c, cx, cy, tr * 1.02, lz + th);
    servicePipe(
      c,
      x,
      y,
      W,
      [
        [0.22, 0.48],
        [0.2, 0.57],
      ],
      '#267bb3'
    );
    servicePipe(
      c,
      x,
      y,
      W,
      [
        [0.3, 0.78],
        [0.33, 0.78],
      ],
      '#267bb3'
    );
    servicePipe(
      c,
      x,
      y,
      W,
      [
        [0.55, 0.8],
        [0.6, 0.8],
      ],
      '#267bb3'
    );
    return;
  }
  /* pipes joining it all */
  for (const [a, b, c2, d] of [
    [0.22, 0.22, 0.22, 0.7],
    [0.22, 0.7, 0.44, 0.8],
    [0.44, 0.8, 0.6, 0.72],
    [0.6, 0.2, 0.6, 0.6],
  ])
    seg(
      c,
      P(x + W * a, y + W * b, S * 0.05),
      P(x + W * c2, y + W * d, S * 0.05),
      '#3a7fc0',
      Math.max(1.2, S * 0.06)
    );
}
function drawPumpStationBuilding(c, x, y, W, S, t) {
  if (W >= S * 3) {
    drawWaterPlant(c, x, y, W, S, t);
    return;
  }
  lot(c, x, y, W, '#cdd5c0');
  Rc(c, x + W * 0.04, y + W * 0.04, W * 0.92, W * 0.92, '#bfc6b6'); // waterworks: tower, pump house, pipes and a well
  const cx = x + W * 0.32,
    cy = y + W * 0.32,
    lz = W * 0.5,
    tr = W * 0.17,
    th = W * 0.2,
    lw2 = Math.max(1, W * 0.025);
  const pq = Math.sin(t * 1.5) * 0.5 + 0.5;
  Ci(c, x + W * 0.25, y + W * 0.76, W * 0.17, '#8e948c');
  Ci(c, x + W * 0.25, y + W * 0.76, W * 0.14, '#3d8bfd');
  c.globalAlpha = 0.5 * (1 - pq);
  c.strokeStyle = '#cfe8f8';
  c.lineWidth = 1;
  setM(c, GM);
  c.beginPath();
  c.arc(x + W * 0.25, y + W * 0.76, W * (0.03 + pq * 0.1), 0, 7);
  c.stroke();
  c.globalAlpha = 1;
  CURM = null;
  for (const [dx, dy] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    seg(
      c,
      P(cx + dx * W * 0.13, cy + dy * W * 0.13, 0),
      P(cx + dx * W * 0.09, cy + dy * W * 0.09, lz),
      '#7d868f',
      lw2
    );
  for (const z of [lz * 0.35, lz * 0.7])
    for (const [p, q] of [
      [
        [-1, -1],
        [1, -1],
      ],
      [
        [1, -1],
        [1, 1],
      ],
      [
        [1, 1],
        [-1, 1],
      ],
      [
        [-1, 1],
        [-1, -1],
      ],
    ]) {
      const f = 0.13 - (z / lz) * 0.04;
      seg(
        c,
        P(cx + p[0] * W * f, cy + p[1] * W * f, z),
        P(cx + q[0] * W * f, cy + q[1] * W * f, z),
        '#9aa3ab',
        Math.max(0.6, W * 0.012)
      );
    }
  seg(c, P(cx, cy, lz), P(cx, cy, W * 0.04), '#5d6670', Math.max(1.2, W * 0.035));
  seg(c, P(cx, cy, W * 0.04), P(x + W * 0.6, y + W * 0.7, W * 0.04), '#5d6670', Math.max(1.2, W * 0.035));
  seg(
    c,
    P(x + W * 0.25, y + W * 0.76, W * 0.04),
    P(x + W * 0.55, y + W * 0.76, W * 0.04),
    '#3a7fc0',
    Math.max(1.2, W * 0.035)
  );
  cyl(c, cx, cy, tr, th, '#4aa8e8', 0, lz);
  cyl(c, cx, cy, tr * 1.01, W * 0.035, '#f2f4f6', 0, lz + th * 0.45);
  cyl(c, cx, cy, tr * 1.04, W * 0.07, '#3a7fc0', 1, lz + th);
  seg(c, P(cx + tr, cy, lz), P(cx + tr, cy, lz + th), '#5d6670', Math.max(0.6, W * 0.012));
  const hx = x + W * 0.52,
    hy = y + W * 0.55,
    hw = W * 0.38,
    hd = W * 0.32,
    hh2 = W * 0.22;
  box3(c, hx, hy, hw, hd, 0, hh2, '#c9785a', '#b5654a', 1);
  gable(c, hx, hy, hw, hd, hh2, W * 0.1, '#6b7580', '#59626b', '#c9785a');
  faceDo(c, hx, hy, hw, hd, () => {
    c.fillStyle = '#5b4636';
    c.fillRect(hx + hw * 0.15, hy + hd - hh2 * 0.75, hw * 0.22, hh2 * 0.75);
    c.fillStyle = '#8fc3e8';
    c.fillRect(hx + hw * 0.55, hy + hd - hh2 * 0.7, hw * 0.3, hh2 * 0.35);
  });
  const vw = P(hx + hw * 0.5, hy + hd + W * 0.02, hh2 * 0.25);
  scr(c, () => {
    c.strokeStyle = '#e5484d';
    c.lineWidth = Math.max(1, W * 0.02);
    c.beginPath();
    c.arc(vw[0], vw[1], Math.max(1.5, W * 0.045), 0, 7);
    c.stroke();
    const an = t * 2;
    c.beginPath();
    c.moveTo(vw[0] - Math.cos(an) * W * 0.045, vw[1] - Math.sin(an) * W * 0.045);
    c.lineTo(vw[0] + Math.cos(an) * W * 0.045, vw[1] + Math.sin(an) * W * 0.045);
    c.stroke();
  });
}
