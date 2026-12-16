const IBIG = ['bighall', 'distrib', 'arch', 'brewery', 'mfg', 'lumber', 'grain', 'foundry', 'refinery'];
function indBig(c, m, bx, by, bw, bd, S, t, sd, l) {
  const pc = (k, A) => A[(hh(sd, k) * A.length) | 0],
    X = (f) => bx + bw * f,
    Y = (f) => by + bd * f,
    lw = Math.max(0.8, S * 0.02),
    along = bw >= bd;
  if (m === 'distrib') {
    /* distribution centre: one long low box, a row of dock doors with trucks backed up to them */
    const h = S * (0.28 + l * 0.04),
      wl = pc(1, ['#e8e4dc', '#d9dde2', '#cfd6dc', '#e6dccb']);
    box3(c, X(0), Y(0), bw, bd * 0.62, 0, h, '#c9ccd1', wl, 1);
    doors(c, X(0), Y(0), bw, bd * 0.62, h, Math.max(4, Math.round((bw / S) * 4)), '#5d6670');
    faceDo(c, X(0), Y(0), bw, bd * 0.62, () => {
      c.fillStyle = pc(2, ['#3d8bfd', '#e5484d', '#3fb85c', '#e8a91c']);
      c.fillRect(X(0.05), Y(0.62) - h * 0.95, bw * 0.25, h * 0.16);
    });
    const n = Math.max(2, Math.round((bw / S) * 2));
    for (let k = 0; k < n; k++)
      if (hh(sd, 10 + k) < 0.7)
        truck(
          c,
          X((k + 0.3) / n),
          Y(0.68),
          S,
          pc(20 + k, ['#e5484d', '#f2f2f2', '#3d8bfd', '#3fb85c', '#e8a91c']),
          1
        );
  } else if (m === 'arch') {
    /* barrel-roof hall: curved roof built from stepped slices, big end door */
    const h = S * (0.2 + l * 0.03),
      rf = pc(1, ['#9aa3ab', '#7d8a96', '#b5864f', '#6f8f6a']),
      wl = pc(2, ['#d9dde2', '#c9b69a', '#e6e8ea']);
    box3(c, X(0), Y(0), bw, bd, 0, h, rf, wl, 1);
    const r = (along ? bd : bw) / 2,
      N = 6;
    for (let k = 1; k <= N; k++) {
      const a = ((k / N) * Math.PI) / 2,
        inset = r * (1 - Math.cos(a)),
        z = h + r * 0.7 * Math.sin(a) - r * 0.7 * Math.sin((((k - 1) / N) * Math.PI) / 2);
      const zb = h + r * 0.7 * Math.sin((((k - 1) / N) * Math.PI) / 2);
      if (along)
        box3(c, X(0), by + inset, bw, bd - inset * 2, zb, z, shade(rf, 0.04 * k), shade(rf, -0.03 * k), 0);
      else box3(c, bx + inset, Y(0), bw - inset * 2, bd, zb, z, shade(rf, 0.04 * k), shade(rf, -0.03 * k), 0);
    }
    doors(c, X(0), Y(0), bw, bd, h, 1, '#4a525a');
  } else if (m === 'brewery') {
    /* brewery: brick brewhouse with a gable roof and chimney, copper kettles and tall steel fermenters */
    const h = S * (0.32 + l * 0.04),
      br = pc(1, ['#a85a3c', '#9a4f3a', '#b8704a']);
    box3(c, X(0), Y(0.3), bw * 0.55, bd * 0.7, 0, h, br, br, 1);
    gable(c, X(0), Y(0.3), bw * 0.55, bd * 0.7, h, S * 0.16, '#5d4a3a', '#4a3a2e', br);
    owins(c, X(0), Y(0.3), bw * 0.55, bd * 0.7, 0, h, 2, '#ffd88a');
    box3(c, X(0.4), Y(0.35), S * 0.08, S * 0.08, h, S * 0.35, '#7a4030', '#6a3528', 0);
    for (let k = 0; k < 3; k++)
      cyl(
        c,
        X(0.68 + (k % 2) * 0.16),
        Y(0.3 + (k >> 1) * 0.3 + (k % 2) * 0.08),
        S * 0.11,
        S * 0.28,
        '#c8783e',
        1
      );
    for (let k = 0; k < 4; k++) cyl(c, X(0.12 + k * 0.2), Y(0.12), S * 0.08, S * 0.5, '#d9dde2', 1);
  } else if (m === 'mfg') {
    /* modern factory: big flat box with rooftop units, a glass office at the front and a car park */
    const h = S * (0.34 + l * 0.05),
      wl = pc(1, ['#eef1f4', '#d9dde2', '#cfd6dc', '#e3e9ee']);
    box3(c, X(0), Y(0), bw, bd * 0.6, 0, h, '#c9ccd1', wl, 1);
    faceDo(c, X(0), Y(0), bw, bd * 0.6, () => {
      c.fillStyle = pc(2, ['#3d8bfd', '#14a3a3', '#7a5cd6', '#e5484d']);
      c.fillRect(X(0), Y(0.6) - h * 0.75, bw, h * 0.12);
    });
    for (let k = 0; k < Math.max(2, Math.round((bw / S) * 2)); k++)
      box3(c, X(0.08 + k * 0.22), Y(0.15), S * 0.12, S * 0.12, h, S * 0.06, '#b9bec4', '#8f969d', 0);
    box3(c, X(0.05), Y(0.6), bw * 0.3, bd * 0.16, 0, h * 1.2, '#9aa0a8', pc(3, TGLASS), 1);
    owins(c, X(0.05), Y(0.6), bw * 0.3, bd * 0.16, 0, h * 1.2, 1, '#dff0fb');
    Rc(c, X(0.4), Y(0.7), bw * 0.58, bd * 0.28, '#8a8f96');
    for (let k = 0; k < 5; k++)
      if (hh(sd, 30 + k) < 0.7)
        miniCar(c, X(0.42 + k * 0.11), Y(0.74), S * 0.1, S * 0.06, CARC[(k + sd) % CARC.length], 1);
  } else if (m === 'lumber') {
    /* lumber yard: open-sided sheds on posts over timber stacks, log piles */
    const h = S * 0.3;
    for (let k = 0; k < 2; k++) {
      const y0 = Y(0.08 + k * 0.45),
        d0 = bd * 0.34;
      for (let q = 0; q < 4; q++)
        box3(c, X(0.06 + q * 0.28), y0 + d0 * 0.3, S * 0.12, d0 * 0.4, 0, S * 0.1, '#e0c08a', '#c9a46a', 0);
      for (const [fx, fy] of [
        [0.05, 0],
        [0.93, 0],
        [0.05, 1],
        [0.93, 1],
      ]) {
        const p0 = P(X(fx), y0 + d0 * fy, 0),
          p1 = P(X(fx), y0 + d0 * fy, h);
        seg(c, p0, p1, '#6b4f37', lw * 1.4);
      }
      box3(c, X(0.02), y0 - S * 0.02, bw * 0.96, d0 + S * 0.04, h, S * 0.025, '#8a949e', '#6f7882', 0);
    }
    for (let q = 0; q < 3; q++)
      cyl(c, X(0.85), Y(0.9) - q * S * 0.05, S * 0.05, S * 0.02, '#a0703f', 0, q * S * 0.05);
  } else if (m === 'grain') {
    /* grain elevator: a row of tall joined concrete silos with a head house on top and a loading conveyor */
    const n = Math.max(3, Math.round((along ? bw : bd) / (S * 0.24))),
      r = Math.min((along ? bw : bd) / n / 2, (along ? bd : bw) * 0.3),
      hs = S * (0.9 + l * 0.15),
      col = pc(1, ['#e3ddd0', '#d9d2c2', '#cfc8b8']);
    for (let k = 0; k < n; k++) {
      const cx = along ? X((k + 0.5) / n) : X(0.4),
        cy = along ? Y(0.4) : Y((k + 0.5) / n);
      cyl(c, cx, cy, r, hs, col, 0);
    }
    const [hx, hy, hw, hd] = along
      ? [X(0.3), Y(0.4) - r * 0.6, bw * 0.25, r * 1.2]
      : [X(0.4) - r * 0.6, Y(0.3), r * 1.2, bd * 0.25];
    box3(c, hx, hy, hw, hd, hs, S * 0.3, '#b9b09c', col, 0);
    seg(c, P(hx + hw, hy + hd / 2, hs + S * 0.15), P(X(0.95), Y(0.95), S * 0.1), '#7d868f', lw * 2);
  } else if (m === 'foundry') {
    /* foundry: tall dark brick shed with a raised roof lantern, glowing doors and a tall chimney */
    const h = S * (0.5 + l * 0.08),
      br = pc(1, ['#5d4a3e', '#6b4f42', '#4a4038']);
    box3(c, X(0), Y(0), bw, bd, 0, h, '#3d3a36', br, 1);
    if (along) box3(c, X(0.05), Y(0.38), bw * 0.9, bd * 0.24, h, S * 0.12, '#2f2c29', '#8fa3b5', 0);
    else box3(c, X(0.38), Y(0.05), bw * 0.24, bd * 0.9, h, S * 0.12, '#2f2c29', '#8fa3b5', 0);
    faceDo(c, X(0), Y(0), bw, bd, () => {
      const g = ((t * 3) | 0) % 2 ? '#ff8a3d' : '#ffb347';
      c.fillStyle = g;
      for (let k = 0; k < 3; k++) c.fillRect(X(0.12 + k * 0.3), Y(1) - h * 0.45, bw * 0.12, h * 0.45);
    });
    const cx = X(0.88),
      cy = Y(0.15);
    cyl(c, cx, cy, S * 0.07, h + S * 1.1, '#6f625a', 0);
    const q = P(cx, cy, h + S * 1.15);
    scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#8a8a8a', 1.3));
  } else if (m === 'refinery') {
    /* refinery: distillation columns with platforms, a pipe rack, a flare stack */
    for (let k = 0; k < 3; k++) {
      const cx = X(0.18 + k * 0.22),
        cy = Y(0.3 + (k % 2) * 0.15),
        hh2 = S * (1 + k * 0.35 + l * 0.1);
      cyl(c, cx, cy, S * 0.07, hh2, '#d9dde2', 1);
      for (let p = 1; p < 4; p++) cyl(c, cx, cy, S * 0.1, S * 0.015, '#e8a91c', 0, (hh2 * p) / 4);
    }
    for (let k = 0; k < 2; k++)
      seg(
        c,
        P(X(0.05), Y(0.75 + k * 0.06), S * 0.2),
        P(X(0.95), Y(0.75 + k * 0.06), S * 0.2),
        k ? '#e8a91c' : '#7d868f',
        lw * 2.2
      );
    for (let k = 0; k < 4; k++)
      seg(c, P(X(0.1 + k * 0.27), Y(0.78), 0), P(X(0.1 + k * 0.27), Y(0.78), S * 0.2), '#5d6670', lw * 1.2);
    const fx = X(0.88),
      fy = Y(0.2),
      fh = S * (1.4 + l * 0.15);
    seg(c, P(fx, fy, 0), P(fx, fy, fh), '#9aa3ab', lw * 1.6);
    const q = P(fx, fy, fh);
    scr(c, () => {
      const f = 1 + Math.sin(t * 9 + sd) * 0.25;
      c.fillStyle = '#ff8a3d';
      c.beginPath();
      c.ellipse(q[0], q[1] - S * 0.08 * f, S * 0.05, S * 0.1 * f, 0, 0, 6.3);
      c.fill();
      c.fillStyle = '#ffd34d';
      c.beginPath();
      c.ellipse(q[0], q[1] - S * 0.05 * f, S * 0.025, S * 0.05 * f, 0, 0, 6.3);
      c.fill();
    });
  }
}
function drawIndustrialModule(c, m, bx, by, bw, bd, S, t, sd, l) {
  if (INDN.includes(m)) {
    drawIndustrialYard(c, m, bx, by, bw, bd, S, t, sd, l);
    return;
  }
  if (INDW.includes(m)) {
    drawIndustrialFacilities(c, m, bx, by, bw, bd, S, t, sd, l);
    return;
  }
  if (['pump', 'solar', 'vats', 'green', 'mill', 'chem'].includes(m)) {
    drawProcessingPlant(c, m, bx, by, bw, bd, S, t, sd, l);
    return;
  }
  if (INDY.includes(m)) {
    drawHeavyIndustry(c, m, bx, by, bw, bd, S, t, sd, l);
    return;
  }
  if (INDZ.includes(m)) {
    drawManufacturingPlant(c, m, bx, by, bw, bd, S, t, sd, l);
    return;
  }
  const LC = [
      '#d08c60',
      '#a4ac86',
      '#b6ad90',
      '#7d8597',
      '#c2c5aa',
      '#e9d8a6',
      '#94d2bd',
      '#ee9b00',
      '#ca6702',
      '#bb3e03',
      '#005f73',
      '#0a9396',
      '#9b2226',
      '#adb5bd',
      '#6c584c',
      '#a98467',
      '#b7a58b',
      '#a9b4bd',
      '#c7b08a',
      '#9fa8a0',
      '#c9a98a',
      '#8fa9b8',
      '#b38b8b',
      '#9db59a',
      '#c4b6d4',
      '#d9c27a',
      '#7f9aa8',
      '#c97f5a',
      '#6f8f7a',
      '#e0d6c2',
      '#2f5d7a',
      '#8f4a3a',
      '#c9a23a',
      '#5a8f7b',
      '#7a3f4a',
      '#e8b4a0',
      '#3f6f5f',
      '#b5c99a',
      '#d4a373',
      '#6d6875',
      '#457b9d',
      '#e76f51',
      '#2a9d8f',
      '#f4a261',
      '#8d99ae',
      '#a3b18a',
      '#bc6c25',
      '#588157',
    ],
    lowC = LC[(hh(sd, 1) * LC.length) | 0];
  if (m === 'hall') {
    const h = S * (0.24 + l * 0.04);
    saw(
      c,
      bx,
      by,
      bw,
      bd,
      h,
      Math.max(2, Math.round((bw / S) * 3)),
      IROOF[(hh(sd, 2) * IROOF.length) | 0],
      0,
      lowC
    );
    doors(c, bx, by, bw, bd, h, Math.max(1, Math.round((bw / S) * 2)), '#5d5a55');
    for (let k = 0; k < 2; k++)
      box3(
        c,
        bx + bw * (0.2 + k * 0.4),
        by + bd * 0.3,
        S * 0.06,
        S * 0.06,
        h + S * 0.1,
        S * 0.05,
        '#cfd4d8',
        '#9aa3ab',
        0
      );
  } else if (m === 'box') {
    const h = S * (0.22 + l * 0.05);
    box3(c, bx, by, bw, bd, 0, h, IROOF2[(hh(sd, 9) * IROOF2.length) | 0], lowC);
    doors(c, bx, by, bw, bd, h, Math.max(2, Math.round((bw / S) * 3)), '#6d6458');
    for (let k = 0; k < 3; k++)
      box3(
        c,
        bx + bw * (0.15 + k * 0.28),
        by + bd * 0.35,
        S * 0.08,
        S * 0.08,
        h,
        S * 0.05,
        '#e6e8ea',
        '#aab3bd',
        0
      );
    const ly = GM[3] > 0 ? by + bd + S * 0.03 : by - S * 0.05;
    Rc(c, bx, ly, bw, S * 0.03, ['#f5c518', '#e5484d', '#3d8bfd'][(hh(sd, 3) * 3) | 0]);
  } else if (m === 'tanks') {
    const n = bw * bd > S * S * 0.3 ? 4 : 2,
      r = Math.min(bw, bd) * (n === 4 ? 0.2 : 0.28),
      D = createDrawQueue();
    for (let k = 0; k < n; k++) {
      const px = bx + bw * (n === 4 ? (k % 2 ? 0.72 : 0.28) : k ? 0.72 : 0.28),
        py = by + bd * (n === 4 ? (k > 1 ? 0.72 : 0.28) : 0.5);
      D.add(px, py, () =>
        cyl(
          c,
          px,
          py,
          r,
          S * (0.28 + hh(sd, k) * 0.2 + l * 0.04),
          ['#c4ccd3', '#e8e4da', '#9fb0bf', '#d9d2c3', '#f2f2f2', '#e8c35a', '#9ec9a1', '#e5484d', '#6fa8dc'][
            (hh(sd, k + 5) * 9) | 0
          ],
          0
        )
      );
    }
    D.run();
    seg(
      c,
      P(bx + bw * 0.28, by + bd * 0.5, S * 0.2),
      P(bx + bw * 0.72, by + bd * 0.5, S * 0.2),
      '#8a8580',
      Math.max(1, S * 0.03)
    );
  } else if (m === 'silos') {
    const n = 3,
      r = Math.min((bw / n) * 0.42, bd * 0.4),
      D = createDrawQueue();
    for (let k = 0; k < n; k++) {
      const px = bx + (bw * (k + 0.5)) / n,
        py = by + bd * 0.5;
      D.add(px, py, () => cyl(c, px, py, r, S * (0.6 + l * 0.08), '#d8d2c4', 1));
    }
    D.run();
    seg(
      c,
      P(bx - S * 0.05, by + bd, 0),
      P(bx + (bw * 0.5) / n, by + bd * 0.5, S * (0.6 + l * 0.08)),
      '#7d6a52',
      Math.max(1, S * 0.035)
    );
  } else if (m === 'stack') {
    const px = bx + bw / 2,
      py = by + bd / 2,
      h = S * (0.9 + l * 0.15),
      r = S * 0.07;
    cyl(c, px, py, r, h, '#b8b1a7');
    const b = P(px, py);
    scr(c, () => {
      c.fillStyle = '#e5484d';
      for (let k = 0; k < 3; k++) c.fillRect(b[0] - r, b[1] - h * ZK + k * S * 0.1, r * 2, S * 0.05);
    });
    const tp = P(px, py, h);
    withBB(c, tp[0], tp[1], () => {});
    const L0 = LIT;
    scr(c, () => smoke(c, tp[0], tp[1], S, t + sd, '#7a7a7a', 1.7));
  } else if (m === 'cool') {
    const px = bx + bw / 2,
      py = by + bd / 2,
      r = Math.min(bw, bd) * 0.42,
      h = S * (0.75 + l * 0.1),
      b = P(px, py);
    scr(c, () => {
      const tH = h * ZK,
        ry = r * 0.5,
        col = tc_('#d6d2ca');
      c.fillStyle = 'rgba(20,40,20,.18)';
      c.beginPath();
      c.ellipse(b[0] + r * 0.5, b[1] + ry * 0.3, r * 1.2, ry, 0, 0, 7);
      c.fill();
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(b[0] - r, b[1]);
      c.ellipse(b[0], b[1], r, ry, 0, Math.PI, 0, true);
      c.quadraticCurveTo(b[0] + r * 0.55, b[1] - tH * 0.6, b[0] + r * 0.72, b[1] - tH);
      c.lineTo(b[0] - r * 0.72, b[1] - tH);
      c.quadraticCurveTo(b[0] - r * 0.55, b[1] - tH * 0.6, b[0] - r, b[1]);
      c.fill();
      c.fillStyle = 'rgba(0,0,0,.12)';
      c.beginPath();
      c.moveTo(b[0] + r * 0.3, b[1] + ry * 0.9);
      c.quadraticCurveTo(b[0] + r * 0.3, b[1] - tH * 0.5, b[0] + r * 0.4, b[1] - tH);
      c.lineTo(b[0] + r * 0.72, b[1] - tH);
      c.quadraticCurveTo(b[0] + r * 0.55, b[1] - tH * 0.6, b[0] + r, b[1]);
      c.fill();
      c.fillStyle = '#8f8a84';
      c.beginPath();
      c.ellipse(b[0], b[1] - tH, r * 0.72, ry * 0.72, 0, 0, 7);
      c.fill();
      c.fillStyle = 'rgba(40,40,40,.55)';
      for (let k = 0; k < 7; k++) {
        const f = -1 + k / 3;
        c.beginPath();
        c.moveTo(b[0] + f * r * 0.95, b[1] + ry * 0.85 * Math.sqrt(Math.max(0, 1 - f * f)));
        c.lineTo(
          b[0] + f * r * 0.9 + S * 0.015,
          b[1] + ry * 0.85 * Math.sqrt(Math.max(0, 1 - f * f)) - tH * 0.06
        );
        c.lineTo(b[0] + f * r * 0.9 + S * 0.035, b[1] + ry * 0.85 * Math.sqrt(Math.max(0, 1 - f * f)));
        c.fill();
      }
      for (const [z, colB] of [
        [0.9, '#e5484d'],
        [0.95, '#ffffff'],
      ]) {
        const rr = r * (0.72 + 0.02 * (1 - z));
        c.strokeStyle = colB;
        c.lineWidth = Math.max(1, tH * 0.04);
        c.beginPath();
        c.ellipse(b[0], b[1] - tH * z, rr, ry * 0.72, 0, 0, Math.PI);
        c.stroke();
      }
      c.strokeStyle = 'rgba(60,60,60,.6)';
      c.lineWidth = Math.max(0.6, S * 0.01);
      c.beginPath();
      c.moveTo(b[0] - r * 0.15, b[1] + ry * 0.95);
      c.quadraticCurveTo(b[0] - r * 0.12, b[1] - tH * 0.5, b[0] - r * 0.1, b[1] - tH * 0.9);
      c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.25)';
      for (let k = 1; k < 6; k++) {
        const f = -0.9 + k * 0.3;
        c.beginPath();
        c.moveTo(b[0] + f * r, b[1] + ry * 0.6);
        c.quadraticCurveTo(b[0] + f * r * 0.55, b[1] - tH * 0.6, b[0] + f * r * 0.72, b[1] - tH * 0.9);
        c.stroke();
      }
      for (let k = 0; k < 4; k++) {
        const p = (t * 0.25 + k / 4 + sd) % 1;
        c.globalAlpha = (1 - p) * 0.7;
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(b[0] + p * S * 0.3 * Math.sin(k), b[1] - tH - p * S * 0.9, r * (0.35 + p * 0.6), 0, 7);
        c.fill();
      }
      c.globalAlpha = 1;
    });
  } else if (m === 'cont') {
    const cw = S * 0.24,
      cd = S * 0.1,
      nx = Math.max(1, Math.floor(bw / (cw + S * 0.03))),
      ny = Math.max(1, Math.floor(bd / (cd + S * 0.04))),
      D = createDrawQueue();
    for (let yy = 0; yy < ny; yy++)
      for (let xx = 0; xx < nx; xx++) {
        const px = bx + xx * (cw + S * 0.03),
          py = by + yy * (cd + S * 0.04),
          st2 = 1 + ((hh(sd + xx * 7 + yy * 13, 4) * 3) | 0);
        D.add(px + cw / 2, py + cd / 2, () => {
          for (let k = 0; k < st2; k++) {
            const col = CONT[(hh(sd + xx + yy * 5 + k * 11, 6) * CONT.length) | 0];
            box3(c, px, py, cw, cd, k * S * 0.09, S * 0.09, shade(col, 0.1), col, k ? 0 : 1);
          }
        });
      }
    D.run();
  } else if (m === 'crane') {
    drawIndustrialModule(c, 'cont', bx + bw * 0.08, by + bd * 0.15, bw * 0.84, bd * 0.7, S, t, sd, l);
    const lh2 = S * (0.55 + l * 0.05),
      u = Math.sin(t * 0.4 + sd) * 0.5 + 0.5;
    for (const lx of [bx, bx + bw - S * 0.06])
      (box3(c, lx, by + bd * 0.1, S * 0.06, S * 0.06, 0, lh2, '#f2b705', '#e0a400', 1),
        box3(c, lx, by + bd * 0.84, S * 0.06, S * 0.06, 0, lh2, '#f2b705', '#e0a400', 1));
    for (const ly of [by + bd * 0.1, by + bd * 0.84])
      box3(c, bx, ly, bw, S * 0.06, lh2, S * 0.06, '#f2b705', '#e0a400', 0);
    const tx = bx + bw * (0.15 + u * 0.7);
    box3(
      c,
      tx - S * 0.05,
      by + bd * 0.1,
      S * 0.1,
      bd * 0.8,
      lh2 + S * 0.06,
      S * 0.05,
      '#3d8bfd',
      '#2a6cd0',
      0
    );
    seg(c, P(tx, by + bd * 0.5, lh2), P(tx, by + bd * 0.5, lh2 * 0.45), '#333', Math.max(0.7, S * 0.015));
  } else if (m === 'logs') {
    const D = createDrawQueue(),
      rows = Math.max(1, Math.floor(bd / (S * 0.22)));
    for (let k = 0; k < rows; k++) {
      const py = by + (bd * (k + 0.5)) / rows;
      D.add(bx + bw / 2, py, () => {
        box3(c, bx, py - S * 0.07, bw, S * 0.14, 0, S * 0.1, '#a5774d', '#8a5f3a', 1);
        const fy2 = GM[3] > 0 ? py + S * 0.07 : py - S * 0.07;
        for (let q = 0; q < Math.round((bw / S) * 5); q++) {
          const lx = bx + ((q + 0.5) * bw) / Math.round((bw / S) * 5);
          withBB(c, lx, fy2, () => {
            Ci(c, lx, fy2 - S * 0.05, S * 0.04, '#d9b07a');
            Ci(c, lx, fy2 - S * 0.05, S * 0.015, '#a5774d');
          });
        }
      });
    }
    D.run();
  } else if (m === 'trucks') {
    box3(c, bx, by, bw, bd * 0.25, 0, S * 0.12, '#c9c2b0', '#a89f8c', 1);
    const n = Math.max(1, Math.round((bw / S) * 2.2)),
      D = createDrawQueue();
    for (let k = 0; k < n; k++) {
      const tx = bx + (k * bw) / n + S * 0.04,
        mv = k === 0 ? Math.max(0, Math.sin(t * 0.3 + sd)) * bd * 0.4 : 0;
      D.add(tx, by + bd * 0.6 + mv, () =>
        truck(c, tx, by + bd * 0.27 + mv, S, CONT[(hh(sd, k + 20) * CONT.length) | 0], 1)
      );
    }
    D.run();
  } else if (m === 'water') {
    const px = bx + bw / 2,
      py = by + bd / 2,
      h = S * (0.55 + l * 0.05),
      r = Math.min(bw, bd) * 0.35;
    for (const [dx, dy] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      seg(
        c,
        P(px + dx * r * 0.7, py + dy * r * 0.7, 0),
        P(px + dx * r * 0.5, py + dy * r * 0.5, h),
        '#7d868f',
        Math.max(1, S * 0.025)
      );
    cyl(c, px, py, r, S * 0.18, '#9fb0bf', 1, h);
  } else if (m === 'office') {
    const h = S * (0.3 + l * 0.05);
    box3(c, bx, by, bw, bd, 0, h, '#e6e8ea', '#c9d1d8', 1);
    owins(c, bx, by, bw, bd, 0, h, 1, '#8fc3e8');
  } else if (m === 'scrap') {
    const D = createDrawQueue();
    for (let k = 0; k < 3; k++) {
      const px = bx + bw * (0.25 + k * 0.25),
        py = by + bd * (0.35 + hh(sd, k + 30) * 0.3);
      D.add(px, py, () =>
        withBB(c, px, py, () => {
          c.fillStyle = tc_(['#8a7a6a', '#9a5b47', '#7d868f'][k]);
          c.beginPath();
          c.moveTo(px - S * 0.16, py);
          c.lineTo(px - S * 0.04, py - S * 0.16);
          c.lineTo(px + S * 0.06, py - S * 0.12);
          c.lineTo(px + S * 0.16, py);
          c.fill();
        })
      );
    }
    D.run();
  } else if (m === 'pipes') {
    for (let k = 0; k < 3; k++) {
      const z = S * (0.12 + k * 0.06),
        col = ['#c96f4a', '#7d868f', '#e8a91c'][k];
      seg(
        c,
        P(bx, by + bd * (0.3 + k * 0.2), z),
        P(bx + bw, by + bd * (0.3 + k * 0.2), z),
        col,
        Math.max(1, S * 0.035)
      );
    }
    for (let k = 0; k <= 3; k++)
      seg(
        c,
        P(bx + (bw * k) / 3, by + bd * 0.5, 0),
        P(bx + (bw * k) / 3, by + bd * 0.5, S * 0.25),
        '#5d5a55',
        Math.max(1, S * 0.025)
      );
  }
}
const IND_L = [
  [['lab', 0.06, 0.06, 0.88, 0.88]],
  [['garage', 0.06, 0.06, 0.88, 0.88]],
  [['bottle', 0.06, 0.06, 0.88, 0.88]],
  [['furn', 0.06, 0.06, 0.88, 0.88]],
  [['cold', 0.06, 0.06, 0.88, 0.88]],
  [['data', 0.06, 0.06, 0.88, 0.88]],
  [['nursery', 0.06, 0.06, 0.88, 0.88]],
  [['mini', 0.06, 0.06, 0.88, 0.88]],
  [
    ['lab', 0.06, 0.06, 0.88, 0.5],
    ['nursery', 0.06, 0.6, 0.88, 0.36],
  ],
  [
    ['garage', 0.06, 0.06, 0.5, 0.88],
    ['mini', 0.6, 0.06, 0.34, 0.88],
  ],
  [
    ['saw', 0.06, 0.08, 0.88, 0.5],
    ['trucks', 0.1, 0.64, 0.5, 0.3],
  ],
  [['dairy', 0.06, 0.06, 0.88, 0.88]],
  [
    ['chip', 0.1, 0.1, 0.8, 0.55],
    ['solar', 0.1, 0.7, 0.8, 0.24],
  ],
  [
    ['green', 0.06, 0.06, 0.88, 0.5],
    ['office', 0.1, 0.64, 0.36, 0.28],
    ['trucks', 0.52, 0.62, 0.42, 0.32],
  ],
  [
    ['solar', 0.06, 0.32, 0.88, 0.6],
    ['water', 0.1, 0.04, 0.22, 0.22],
  ],
  [['mill', 0.06, 0.06, 0.88, 0.88]],
  [
    ['solar', 0.06, 0.06, 0.5, 0.5],
    ['cont', 0.6, 0.1, 0.34, 0.8],
    ['trucks', 0.06, 0.62, 0.5, 0.32],
  ],
  [
    ['hall', 0.08, 0.38, 0.84, 0.52],
    ['cont', 0.08, 0.06, 0.6, 0.26],
  ],
  [
    ['box', 0.1, 0.42, 0.58, 0.48],
    ['trucks', 0.7, 0.3, 0.24, 0.62],
    ['water', 0.12, 0.08, 0.24, 0.24],
  ],
  [
    ['logs', 0.08, 0.08, 0.84, 0.36],
    ['hall', 0.1, 0.52, 0.62, 0.4],
  ],
  [['crane', 0.06, 0.08, 0.88, 0.84]],
  [
    ['office', 0.08, 0.6, 0.36, 0.3],
    ['hall', 0.5, 0.32, 0.44, 0.6],
    ['scrap', 0.08, 0.08, 0.38, 0.36],
  ],
  [
    ['box', 0.08, 0.08, 0.84, 0.4],
    ['trucks', 0.08, 0.55, 0.84, 0.38],
  ],
  [
    ['green', 0.06, 0.06, 0.4, 0.88],
    ['solar', 0.5, 0.06, 0.44, 0.4],
    ['office', 0.52, 0.56, 0.4, 0.36],
  ],
  [
    ['scrap', 0.06, 0.06, 0.88, 0.4],
    ['crane', 0.06, 0.5, 0.5, 0.44],
    ['trucks', 0.6, 0.55, 0.34, 0.38],
  ],
  [
    ['water', 0.06, 0.06, 0.3, 0.3],
    ['box', 0.4, 0.06, 0.54, 0.5],
    ['cont', 0.06, 0.62, 0.88, 0.3],
  ],
  [
    ['brew', 0.06, 0.08, 0.88, 0.5],
    ['trucks', 0.08, 0.62, 0.84, 0.32],
  ],
  [['robot', 0.06, 0.06, 0.88, 0.88]],
  [['bake', 0.06, 0.06, 0.88, 0.88]],
  [['recy', 0.06, 0.06, 0.88, 0.88]],
  [['quarry', 0.06, 0.06, 0.88, 0.88]],
  [
    ['kiln', 0.06, 0.06, 0.6, 0.6],
    ['office', 0.6, 0.6, 0.34, 0.32],
  ],
  [['conv', 0.06, 0.06, 0.88, 0.88]],
];
const IND_H = [
  [['cement', 0.06, 0.06, 0.88, 0.88]],
  [['smelt', 0.06, 0.06, 0.88, 0.88]],
  [['tyre', 0.06, 0.06, 0.88, 0.88]],
  [['pulp', 0.06, 0.06, 0.88, 0.88]],
  [['glass', 0.06, 0.06, 0.88, 0.88]],
  [['sphere', 0.06, 0.06, 0.88, 0.88]],
  [['magnet', 0.06, 0.06, 0.88, 0.88]],
  [['subst', 0.06, 0.06, 0.88, 0.88]],
  [
    ['sphere', 0.06, 0.06, 0.88, 0.44],
    ['glass', 0.06, 0.52, 0.88, 0.42],
  ],
  [
    ['paint', 0.06, 0.06, 0.88, 0.6],
    ['tanks', 0.1, 0.7, 0.3, 0.26],
  ],
  [['textile', 0.06, 0.06, 0.88, 0.88]],
  [['print', 0.06, 0.06, 0.88, 0.88]],
  [
    ['vats', 0.06, 0.06, 0.88, 0.4],
    ['hall', 0.1, 0.55, 0.8, 0.38],
  ],
  [
    ['pump', 0.08, 0.08, 0.4, 0.4],
    ['pump', 0.54, 0.5, 0.4, 0.4],
    ['tanks', 0.54, 0.04, 0.4, 0.4],
  ],
  [
    ['chem', 0.06, 0.06, 0.55, 0.62],
    ['tanks', 0.62, 0.08, 0.34, 0.34],
    ['pipes', 0.06, 0.74, 0.88, 0.2],
  ],
  [
    ['tanks', 0.06, 0.06, 0.5, 0.5],
    ['hall', 0.08, 0.62, 0.84, 0.3],
    ['stack', 0.72, 0.2, 0.12, 0.12],
  ],
  [
    ['silos', 0.08, 0.08, 0.84, 0.32],
    ['box', 0.1, 0.52, 0.8, 0.4],
  ],
  [
    ['cool', 0.12, 0.06, 0.76, 0.7],
    ['pipes', 0.08, 0.78, 0.84, 0.16],
  ],
  [
    ['hall', 0.06, 0.38, 0.6, 0.54],
    ['stack', 0.78, 0.6, 0.1, 0.1],
    ['stack', 0.78, 0.3, 0.1, 0.1],
    ['tanks', 0.66, 0.04, 0.3, 0.22],
  ],
  [
    ['scrap', 0.06, 0.06, 0.5, 0.4],
    ['tanks', 0.5, 0.5, 0.44, 0.44],
    ['pipes', 0.06, 0.55, 0.4, 0.3],
  ],
  [
    ['silos', 0.06, 0.06, 0.4, 0.88],
    ['mill', 0.5, 0.06, 0.44, 0.6],
    ['trucks', 0.5, 0.7, 0.44, 0.24],
  ],
  [
    ['chem', 0.06, 0.06, 0.4, 0.5],
    ['vats', 0.5, 0.06, 0.44, 0.4],
    ['stack', 0.2, 0.7, 0.1, 0.1],
    ['pipes', 0.5, 0.6, 0.44, 0.3],
  ],
  [
    ['cool', 0.06, 0.06, 0.5, 0.5],
    ['tanks', 0.6, 0.06, 0.34, 0.34],
    ['hall', 0.06, 0.62, 0.88, 0.32],
  ],
  [['steel', 0.06, 0.06, 0.88, 0.88]],
  [['gas', 0.06, 0.06, 0.88, 0.88]],
  [
    ['flare', 0.06, 0.06, 0.44, 0.88],
    ['tanks', 0.52, 0.06, 0.42, 0.42],
    ['pipes', 0.52, 0.55, 0.42, 0.38],
  ],
  [
    ['steel', 0.06, 0.06, 0.6, 0.88],
    ['gas', 0.66, 0.06, 0.3, 0.4],
    ['conv', 0.66, 0.5, 0.3, 0.44],
  ],
  [
    ['quarry', 0.06, 0.06, 0.5, 0.88],
    ['conv', 0.56, 0.06, 0.38, 0.88],
  ],
];
/* single-square factories: varied ground, and nearly half of them pair two random kinds of works, so neighbours rarely match */
const IND_MIX_H = [
    'tanks',
    'stack',
    'silos',
    'pipes',
    'box',
    'scrap',
    'hall',
    'pump',
    'vats',
    'chem',
    'steel',
    'gas',
    'flare',
    'conv',
    'kiln',
    'paint',
    'textile',
    'print',
    'column',
    'fuel',
    'blast',
    'wtower',
    'cement',
    'smelt',
    'tyre',
    'pulp',
    'glass',
    'sphere',
    'magnet',
    'subst',
    'robot',
    'brew',
  ],
  IND_MIX_L = [
    'cont',
    'logs',
    'trucks',
    'box',
    'water',
    'office',
    'hall',
    'scrap',
    'green',
    'solar',
    'mill',
    'brew',
    'robot',
    'bake',
    'recy',
    'saw',
    'dairy',
    'chip',
    'dock',
    'pallets',
    'yardco',
    'lab',
    'garage',
    'bottle',
    'furn',
    'cold',
    'data',
    'nursery',
    'mini',
    'print',
    'paint',
  ],
  IND_GND_H = ['#bdb4a0', '#9ea3a8', '#b8ab92', '#a8a196', '#c2b49a', '#8f949a', '#b5a48c', '#a59b8b'],
  IND_GND_L = ['#cfc6b2', '#c4c8cc', '#d6cbb4', '#c9c0ae', '#bfc4b8', '#d3c7b8'];
/* one candidate layout for a single-square factory; try n gives a different roll */
function indPick(i, dn, l, n) {
  const q = n * 41,
    set = dn ? IND_H : IND_L;
  let k = (hh(i, 92 + q) * set.length) | 0;
  if (dn && k === 14 && l < 2) k = 0;
  if (hh(i, 93 + q) >= 0.45) return set[k];
  const L2 = dn ? IND_MIX_H : IND_MIX_L,
    a1 = L2[(hh(i, 94 + q) * L2.length) | 0];
  let a2 = L2[(hh(i, 95 + q) * L2.length) | 0];
  if (a2 === a1) a2 = L2[(L2.indexOf(a1) + 5) % L2.length];
  const r = 0.3 + hh(i, 98 + q) * 0.4;
  return hh(i, 96 + q) < 0.5
    ? [
        [a1, 0.06, 0.06, r * 0.88, 0.88],
        [a2, 0.06 + r * 0.88 + 0.04, 0.06, 0.84 - r * 0.88, 0.88],
      ]
    : [
        [a1, 0.06, 0.06, 0.88, r * 0.88],
        [a2, 0.06, 0.06 + r * 0.88 + 0.04, 0.88, 0.84 - r * 0.88],
      ];
}
/* the same kind of works within 2 squares makes a layout unlikely: each clash is kept only 15% of the time; remembered until the next month */
const INDC = new Map();
function industrialLayout(i, dn, l) {
  const key = i * 8 + dn * 4 + l;
  let r = INDC.get(key);
  if (r) return r;
  const x = i % COLS,
    y = (i / COLS) | 0,
    near = new Set();
  for (let b = -2; b <= 2; b++)
    for (let a = -2; a <= 2; a++) {
      if (!a && !b) continue;
      const j = T(x + a, y + b);
      if (j < 0 || j > i || kind[j] !== 3 || zt[j] !== 3 || tech[j] || anc[j] !== j || lw[j] * lh[j] !== 1)
        continue;
      for (const e of j < i ? industrialLayout(j, den[j] ? 1 : 0, Math.max(1, lv[j])) : []) near.add(e[0]);
    } /* squares are settled in order, each avoiding the ones already chosen around it */
  let best = null,
    bc = 1e9;
  for (let n = 0; n < 8; n++) {
    const L = indPick(i, dn, l, n);
    let cl = 0;
    for (const e of L) if (near.has(e[0]) && hh(i, 300 + n * 7 + cl) >= 0.15) cl++;
    if (cl < bc) {
      bc = cl;
      best = L;
    }
    if (!cl) break;
  }
  INDC.set(key, best);
  return best;
}
/* heavy industry detail: concrete joints and oil stains, a hazard-striped walkway, drums and gas bottles, workers in hi-vis; bigger works add a barbed-wire fence with a gatehouse and barrier, an overhead pipe rack, floodlight masts with beacons and a truck coming and going */
function indHvy(c, x, y, W, H, S, t, a, l, D) {
  const lw2 = Math.max(0.8, S * 0.015),
    big = W > S * 1.5 || H > S * 1.5,
    e = S * 0.04;
  for (let k = 1; k < Math.round((W / S) * 3); k++)
    Rc(
      c,
      x + (W * k) / Math.round((W / S) * 3),
      y + S * 0.05,
      Math.max(0.5, S * 0.008),
      H - S * 0.1,
      'rgba(60,60,60,.18)'
    );
  for (let k = 1; k < Math.round((H / S) * 3); k++)
    Rc(
      c,
      x + S * 0.05,
      y + (H * k) / Math.round((H / S) * 3),
      W - S * 0.1,
      Math.max(0.5, S * 0.008),
      'rgba(60,60,60,.18)'
    );
  for (let k = 0; k < 2 + l; k++)
    Ci(
      c,
      x + W * (0.15 + 0.7 * hh(a + k, 710)),
      y + H * (0.2 + 0.6 * hh(a + k, 711)),
      S * (0.04 + 0.04 * hh(a + k, 712)),
      'rgba(40,35,30,.22)'
    );
  const wy = y + H - S * 0.13;
  Rc(c, x + S * 0.07, wy, W - S * 0.14, S * 0.06, '#f5c518');
  for (let k = 0; k < (W - S * 0.14) / (S * 0.07); k++)
    Rc(c, x + S * 0.08 + k * S * 0.07, wy + S * 0.005, S * 0.025, S * 0.05, '#2b2f36');
  /* drums and gas bottles */ const dx = x + S * 0.14,
    dy = y + H - S * 0.3;
  D.add(dx, dy, () => {
    for (let k = 0; k < 4; k++)
      cyl(
        c,
        dx + (k % 2) * S * 0.06,
        dy + (k >> 1) * S * 0.06,
        S * 0.026,
        S * 0.07,
        ['#2f6fd6', '#f5c518', '#2f6fd6', '#e5484d'][(k + a) % 4]
      );
    for (let k = 0; k < 3; k++)
      cyl(c, dx + S * 0.16 + k * S * 0.035, dy + S * 0.02, S * 0.014, S * 0.1, '#3fb85c', 1);
  });
  /* workers in hi-vis vests and white hard hats walking the walkway */ for (let k = 0; k < 1 + l; k++) {
    const f = (((t * 0.03 * (k % 2 ? 1 : -1) + hh(a + k, 713)) % 1) + 1) % 1,
      px = x + S * 0.1 + (W - S * 0.2) * f,
      py = wy + S * 0.03;
    D.add(px, py, () => {
      sdot(c, P(px, py, S * 0.04), Math.max(1, S * 0.03), '#f28c28');
      sdot(c, P(px, py, S * 0.075), Math.max(0.9, S * 0.024), '#f1c27d');
      sdot(c, P(px, py, S * 0.095), Math.max(0.8, S * 0.02), '#ffffff');
    });
  }
  /* yard clutter: a skip, stacked pallets, a cable drum and puddles */ const kx = x + W - S * 0.3,
    ky = y + H - S * 0.32;
  Ci(
    c,
    x + W * (0.3 + 0.4 * hh(a, 720)),
    y + H * (0.4 + 0.3 * hh(a, 721)),
    S * 0.05,
    'rgba(140,170,190,.35)'
  );
  D.add(kx, ky, () => {
    box3(c, kx, ky, S * 0.14, S * 0.09, 0, S * 0.07, '#f5c518', '#d9a90f', 0);
    box3(c, kx + S * 0.01, ky + S * 0.01, S * 0.12, S * 0.07, S * 0.07, S * 0.01, '#6b5d4f', '#5a4d40', 0);
    for (let k = 0; k < 3; k++)
      box3(
        c,
        kx - S * 0.14,
        ky + S * 0.02,
        S * 0.1,
        S * 0.08,
        k * S * 0.025,
        S * 0.02,
        '#c9a27a',
        '#a8845c',
        0
      );
    cyl(c, kx + S * 0.2, ky + S * 0.12, S * 0.04, S * 0.03, '#8a5a3c', 0, 0);
    cyl(c, kx + S * 0.2, ky + S * 0.12, S * 0.015, S * 0.032, '#2b2f36', 0, S * 0.0);
  });
  const mast = (mx, my, h) => {
    D.add(mx, my, () => {
      for (const [ox, oy] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        seg(
          c,
          P(mx + ox * S * 0.025, my + oy * S * 0.025, 0),
          P(mx, my, h),
          '#7d868f',
          Math.max(0.6, S * 0.012)
        );
      seg(c, P(mx, my, 0), P(mx, my, h), '#9aa0a8', Math.max(1, S * 0.025));
      box3(c, mx - S * 0.07, my - S * 0.02, S * 0.14, S * 0.04, h, S * 0.06, '#5a6068', '#3f444b', 0);
      faceDo(c, mx - S * 0.07, my - S * 0.02, S * 0.14, S * 0.04, () => {
        c.fillStyle = '#fff6c8';
        for (let q = 0; q < 3; q++)
          c.fillRect(mx - S * 0.06 + q * S * 0.045, my + S * 0.02 - h - S * 0.05, S * 0.035, S * 0.04);
      });
      sdot(c, P(mx, my, h + S * 0.1), Math.max(1.2, S * 0.03), ((t * 1.5) | 0) % 2 ? '#ff3b30' : '#7a1f1f');
    });
  };
  if (!big) {
    if (hh(a, 714) < 0.35) mast(x + W - S * 0.1, y + S * 0.1, S * 0.7);
    return;
  }
  /* barbed-wire fence on posts with a gate gap at the front */
  const fence = (x0, y0, x1, y1, gap) => {
    const L = Math.hypot(x1 - x0, y1 - y0),
      n = Math.max(2, Math.round(L / (S * 0.22)));
    D.add((x0 + x1) / 2, (y0 + y1) / 2, () => {
      for (let k = 0; k <= n; k++) {
        const f = k / n;
        if (gap && Math.abs(f - 0.5) < 0.09) continue;
        const px = x0 + (x1 - x0) * f,
          py = y0 + (y1 - y0) * f;
        seg(c, P(px, py, 0), P(px, py, S * 0.16), '#7d868f', Math.max(0.6, S * 0.014));
      }
      for (const z of [0.05, 0.1, 0.15]) {
        if (gap) {
          seg(
            c,
            P(x0, y0, S * z),
            P(x0 + (x1 - x0) * 0.41, y0 + (y1 - y0) * 0.41, S * z),
            '#9aa0a8',
            Math.max(0.5, S * 0.008)
          );
          seg(
            c,
            P(x0 + (x1 - x0) * 0.59, y0 + (y1 - y0) * 0.59, S * z),
            P(x1, y1, S * z),
            '#9aa0a8',
            Math.max(0.5, S * 0.008)
          );
        } else seg(c, P(x0, y0, S * z), P(x1, y1, S * z), '#9aa0a8', Math.max(0.5, S * 0.008));
      }
    });
  };
  fence(x + e, y + e, x + W - e, y + e);
  fence(x + e, y + e, x + e, y + H - e);
  fence(x + W - e, y + e, x + W - e, y + H - e);
  fence(x + e, y + H - e, x + W - e, y + H - e, 1);
  /* gatehouse and barrier */ const gx = x + W * 0.5 + S * 0.16,
    gy = y + H - S * 0.24;
  D.add(gx, gy, () => {
    box3(c, gx, gy, S * 0.14, S * 0.12, 0, S * 0.14, '#e8e4dc', '#c9c3b8', 1);
    faceDo(c, gx, gy, S * 0.14, S * 0.12, () => {
      c.fillStyle = '#8fc4de';
      c.fillRect(gx + S * 0.02, gy + S * 0.12 - S * 0.11, S * 0.1, S * 0.05);
    });
    box3(c, gx - S * 0.01, gy - S * 0.01, S * 0.16, S * 0.14, S * 0.14, S * 0.02, '#e5484d', '#c33a3e', 0);
    const up = Math.max(0, Math.sin(t * 0.7)) > 0.6,
      bz = S * 0.08;
    seg(c, P(gx - S * 0.02, y + H - S * 0.05, 0), P(gx - S * 0.02, y + H - S * 0.05, bz), '#555', lw2);
    const end = up
      ? P(gx - S * 0.06, y + H - S * 0.05, bz + S * 0.28)
      : P(gx - S * 0.32, y + H - S * 0.05, bz);
    scr(c, () => {
      const p0 = P(gx - S * 0.02, y + H - S * 0.05, bz);
      c.lineCap = 'butt';
      for (let k = 0; k < 6; k++) {
        const f0 = k / 6,
          f1 = (k + 1) / 6;
        c.strokeStyle = k % 2 ? '#ffffff' : '#e5484d';
        c.lineWidth = Math.max(1.2, S * 0.025);
        c.beginPath();
        c.moveTo(p0[0] + (end[0] - p0[0]) * f0, p0[1] + (end[1] - p0[1]) * f0);
        c.lineTo(p0[0] + (end[0] - p0[0]) * f1, p0[1] + (end[1] - p0[1]) * f1);
        c.stroke();
      }
    });
  });
  /* overhead pipe rack along the back */ const ry = y + S * 0.12,
    rz = S * 0.34;
  D.add(x + W / 2, ry, () => {
    for (let k = 0; k <= Math.round(W / (S * 0.45)); k++) {
      const px = x + S * 0.1 + ((W - S * 0.2) * k) / Math.round(W / (S * 0.45));
      for (const oy of [-0.03, 0.03])
        seg(c, P(px, ry + S * oy, 0), P(px, ry + S * oy, rz), '#6b7179', Math.max(0.8, S * 0.018));
      seg(c, P(px, ry - S * 0.04, rz), P(px, ry + S * 0.04, rz), '#6b7179', Math.max(0.8, S * 0.018));
    }
    [
      ['#c9ced3', 0],
      ['#c0392b', 0.025],
      ['#3f8f3a', -0.025],
    ].forEach(([col, oy], q) =>
      seg(
        c,
        P(x + S * 0.08, ry + S * oy, rz + S * (0.03 + q * 0.025)),
        P(x + W - S * 0.08, ry + S * oy, rz + S * (0.03 + q * 0.025)),
        col,
        Math.max(1.2, S * 0.03)
      )
    );
  });
  mast(x + S * 0.12, y + S * 0.3, S * 0.9);
  mast(x + W - S * 0.12, y + H - S * 0.4, S * 0.9);
  /* electrical substation: a fenced gravel pad with transformers and insulators; a parked lorry trailer */ const ssx =
      x + W - S * 0.55,
    ssy = y + S * 0.25;
  Rc(c, ssx, ssy, S * 0.42, S * 0.32, '#a59b8b');
  D.add(ssx + S * 0.2, ssy + S * 0.16, () => {
    for (let k = 0; k < 2; k++) {
      const tx2 = ssx + S * 0.06 + k * S * 0.18;
      box3(c, tx2, ssy + S * 0.08, S * 0.12, S * 0.12, 0, S * 0.12, '#7d868f', '#5f666e', 0);
      for (let q = 0; q < 3; q++) {
        const ix = tx2 + S * 0.02 + q * S * 0.04;
        seg(
          c,
          P(ix, ssy + S * 0.14, S * 0.12),
          P(ix, ssy + S * 0.14, S * 0.2),
          '#c9a27a',
          Math.max(0.8, S * 0.015)
        );
        sdot(c, P(ix, ssy + S * 0.14, S * 0.2), Math.max(0.8, S * 0.018), '#8a5a3c');
      }
    }
    for (const [f0, f1] of [
      [
        [0, 0],
        [1, 0],
      ],
      [
        [1, 0],
        [1, 1],
      ],
      [
        [0, 1],
        [1, 1],
      ],
      [
        [0, 0],
        [0, 1],
      ],
    ]) {
      seg(
        c,
        P(ssx + S * 0.42 * f0[0], ssy + S * 0.32 * f0[1], S * 0.1),
        P(ssx + S * 0.42 * f1[0], ssy + S * 0.32 * f1[1], S * 0.1),
        '#9aa0a8',
        Math.max(0.5, S * 0.008)
      );
      seg(
        c,
        P(ssx + S * 0.42 * f0[0], ssy + S * 0.32 * f0[1], 0),
        P(ssx + S * 0.42 * f0[0], ssy + S * 0.32 * f0[1], S * 0.1),
        '#7d868f',
        Math.max(0.5, S * 0.01)
      );
    }
  });
  const trx = x + S * 0.25,
    try_ = y + H - S * 0.55;
  D.add(trx + S * 0.3, try_, () => {
    box3(c, trx, try_, S * 0.6, S * 0.14, S * 0.05, S * 0.18, '#f2f2f2', '#d6d6d6', 0);
    faceDo(c, trx, try_, S * 0.6, S * 0.14, () => {
      c.fillStyle = ['#1f5fbf', '#c0392b', '#2f7a4a'][a % 3];
      c.fillRect(trx + S * 0.05, try_ + S * 0.14 - S * 0.18, S * 0.5, S * 0.05);
    });
    for (const f of [0.1, 0.2])
      cyl(c, trx + S * 0.6 * f, try_ + S * 0.14, S * 0.025, S * 0.02, '#2b2f36', 0, 0);
    seg(
      c,
      P(trx + S * 0.55, try_ + S * 0.07, 0),
      P(trx + S * 0.55, try_ + S * 0.07, S * 0.05),
      '#555',
      Math.max(0.8, S * 0.015)
    );
  });
  /* staff car park by the gate and a forklift shuttling along the walkway */ const cpx =
    x + W * 0.5 - S * 0.7;
  Rc(c, cpx, y + H - S * 0.32, S * 0.5, S * 0.16, '#7d8288');
  for (let k = 0; k < 4; k++) {
    Rc(c, cpx + k * S * 0.125, y + H - S * 0.32, Math.max(0.5, S * 0.01), S * 0.16, '#ffffff');
    if (hh(a + k, 716) < 0.7) {
      const cx2 = cpx + S * 0.02 + k * S * 0.125,
        cc = ['#e5484d', '#3d8bfd', '#f5f5f5', '#2b2f36', '#9aa0a8'][(a + k) % 5];
      D.add(cx2, y + H - S * 0.25, () => {
        box3(c, cx2, y + H - S * 0.3, S * 0.08, S * 0.12, S * 0.015, S * 0.04, cc, shade(cc, -0.2), 0);
        box3(
          c,
          cx2 + S * 0.01,
          y + H - S * 0.28,
          S * 0.06,
          S * 0.07,
          S * 0.055,
          S * 0.03,
          '#bfe0f5',
          shade(cc, -0.2),
          0
        );
      });
    }
  }
  const fp2 = (t * 0.05 + hh(a, 717)) % 1,
    fx2 = x + S * 0.2 + (W - S * 0.4) * (fp2 < 0.5 ? fp2 * 2 : 2 - fp2 * 2),
    fy2 = wy - S * 0.12;
  D.add(fx2, fy2, () => {
    box3(c, fx2, fy2, S * 0.1, S * 0.07, S * 0.01, S * 0.06, '#f5c518', '#d9a90f', 0);
    seg(c, P(fx2 + S * 0.1, fy2, S * 0.01), P(fx2 + S * 0.1, fy2, S * 0.16), '#333', Math.max(0.8, S * 0.02));
    seg(
      c,
      P(fx2 + S * 0.1, fy2 + S * 0.07, S * 0.01),
      P(fx2 + S * 0.1, fy2 + S * 0.07, S * 0.16),
      '#333',
      Math.max(0.8, S * 0.02)
    );
    box3(c, fx2 + S * 0.11, fy2, S * 0.08, S * 0.07, S * 0.03, S * 0.04, '#a0704f', '#7a5235', 0);
    box3(
      c,
      fx2 + S * 0.01,
      fy2 + S * 0.01,
      S * 0.05,
      S * 0.05,
      S * 0.07,
      S * 0.06,
      'rgba(0,0,0,0)',
      '#555',
      0
    );
  });
  /* a truck driving in through the gate and out again */ const ph = (t * 0.06 + hh(a, 715)) % 1,
    tp = ph < 0.5 ? ph * 2 : 2 - ph * 2,
    tx = x + W * 0.5 - S * 0.06,
    ty = y + H - S * 0.05 - tp * H * 0.35;
  D.add(tx, ty, () => {
    box3(c, tx, ty, S * 0.12, S * 0.24, S * 0.02, S * 0.1, '#e5484d', '#c33a3e', 0);
    box3(c, tx + S * 0.01, ty + S * 0.18, S * 0.1, S * 0.06, S * 0.12, S * 0.06, '#bfe0f5', '#8fc4de', 0);
    box3(c, tx, ty - S * 0.02, S * 0.12, S * 0.16, S * 0.12, S * 0.1, '#9aa0a8', '#7d868f', 0);
  });
}
function indOne(c, x, y, S, i, l, dn, t) {
  const GL = dn ? IND_GND_H : IND_GND_L;
  Rc(c, x + S * 0.03, y + S * 0.03, S * 0.94, S * 0.94, GL[(hh(i, 97) * GL.length) | 0]);
  const lay = industrialLayout(i, dn ? 1 : 0, l);
  const D = createDrawQueue();
  for (const [m, fx, fy, fw, fd] of lay) {
    const bx = x + S * fx,
      by = y + S * fy,
      bw = S * fw,
      bd = S * fd;
    D.add(bx + bw / 2, by + bd / 2, () =>
      drawIndustrialModule(c, m, bx, by, bw, bd, S, t, i * 3 + fx * 7, l)
    );
  }
  if (dn) indHvy(c, x, y, S, S, S, t, i, l, D);
  const zk0 = ZK;
  if (dn) {
    ZK *= INDZK[l] || 1;
    IHD = 1;
  }
  try {
    D.run();
  } finally {
    ZK = zk0;
    IHD = 0;
  }
}
const INDZK = [1, 1.1, 1.4, 1.8];
/* heavy industry grows much taller than light */
// big industrial complexes: halls, tank farms, stacks, cooling towers, container yards with cranes
function drawIndustrialLot(c, a, x, y, W, H, S, t) {
  const w = lw[a],
    h = lh[a],
    dn = den[a],
    l = lv[a],
    area = w * h;
  Rc(c, x + S * 0.03, y + S * 0.03, W - S * 0.06, H - S * 0.06, dn ? '#b9b09c' : '#cbc2ae');
  for (let k = 1; k < h; k++) Rc(c, x + S * 0.05, y + k * S - S * 0.06, W - S * 0.1, S * 0.12, '#8c8f93');
  const occ = new Uint8Array(area),
    mods = [],
    put = (cx, cy, cw, ch, m) => {
      for (let yy = cy; yy < cy + ch; yy++) for (let xx = cx; xx < cx + cw; xx++) occ[yy * w + xx] = 1;
      mods.push([m, cx, cy, cw, ch]);
    };
  const fitsC = (cx, cy, cw, ch) => {
    if (cx + cw > w || cy + ch > h) return false;
    for (let yy = cy; yy < cy + ch; yy++)
      for (let xx = cx; xx < cx + cw; xx++) if (occ[yy * w + xx]) return false;
    return true;
  };
  const BIGL = ['bighall', 'distrib', 'arch', 'brewery', 'mfg', 'lumber', 'grain'],
    BIGH = ['bighall', 'foundry', 'refinery', 'grain', 'bighall', 'foundry'],
    big = [];
  if (area >= 4) big.push((dn ? BIGH : BIGL)[(hh(a, 711) * (dn ? BIGH : BIGL).length) | 0]);
  if (dn && area >= 9 && l >= 2) big.push('cool');
  if (!dn && area >= 6) big.push('crane');
  if (dn && area >= 6) big.push('tankfarm');
  let n = 0;
  for (const m of big) {
    const [cw, ch] = IBIG.includes(m)
      ? area >= 9 && hh(a, 1) < 0.6
        ? [2, 2]
        : w >= 2
          ? [2, 1]
          : [1, 2]
      : m === 'crane'
        ? w >= 2
          ? [2, 1]
          : [1, 2]
        : [2, 2];
    for (let tries = 0; tries < 12; tries++) {
      const cx = (hh(a, 10 + tries + n * 13) * (w - cw + 1)) | 0,
        cy = (hh(a, 30 + tries + n * 13) * (h - ch + 1)) | 0;
      if (fitsC(cx, cy, cw, ch)) {
        put(cx, cy, cw, ch, m);
        break;
      }
    }
    n++;
  }
  const singles = dn
    ? [
        'tanks',
        'stack',
        'silos',
        'pipes',
        'box',
        'scrap',
        'tanks',
        'hall',
        'pump',
        'vats',
        'chem',
        'solar',
        'steel',
        'gas',
        'flare',
        'conv',
        'kiln',
        'paint',
        'textile',
        'print',
        'column',
        'fuel',
        'blast',
        'wtower',
        'column',
        'blast',
        'cement',
        'smelt',
        'tyre',
        'pulp',
        'glass',
        'sphere',
        'magnet',
        'subst',
        'cement',
        'smelt',
        'tyre',
        'pulp',
        'glass',
        'sphere',
        'magnet',
        'subst',
      ]
    : [
        'cont',
        'logs',
        'trucks',
        'box',
        'water',
        'office',
        'hall',
        'scrap',
        'green',
        'solar',
        'mill',
        'brew',
        'robot',
        'bake',
        'recy',
        'quarry',
        'saw',
        'dairy',
        'chip',
        'dock',
        'pallets',
        'wtower',
        'dock',
        'yardco',
        'lab',
        'garage',
        'bottle',
        'furn',
        'cold',
        'data',
        'nursery',
        'mini',
        'lab',
        'garage',
        'bottle',
        'furn',
        'cold',
        'data',
        'nursery',
        'mini',
      ];
  for (let yy = 0; yy < h; yy++)
    for (let xx = 0; xx < w; xx++)
      if (!occ[yy * w + xx])
        put(xx, yy, 1, 1, singles[(hh(a * 7 + xx * 3 + yy * 11, 50) * singles.length) | 0]);
  const D = createDrawQueue();
  for (const [m, cx, cy, cw, ch] of mods) {
    const bx = x + cx * S + S * 0.08,
      by = y + cy * S + S * 0.1,
      bw = cw * S - S * 0.16,
      bd = ch * S - S * 0.2,
      sd = a * 5 + cx * 17 + cy * 29;
    const mm = m === 'bighall' ? 'hall' : m === 'tankfarm' ? 'tanks' : m;
    if (IBIG.includes(m) && m !== 'bighall') {
      D.add(bx + bw / 2, by + bd / 2, () => indBig(c, m, bx, by, bw, bd, S, t, sd, l));
      continue;
    }
    D.add(bx + bw / 2, by + bd / 2, () => drawIndustrialModule(c, mm, bx, by, bw, bd, S, t, sd, l));
    if (m === 'bighall' && dn)
      D.add(bx + bw * 0.9, by + bd * 0.15, () =>
        drawIndustrialModule(c, 'stack', bx + bw * 0.85, by + bd * 0.08, S * 0.1, S * 0.1, S, t, sd + 1, l)
      );
  }
  if (!dn)
    for (const [px, py] of [
      [x + S * 0.15, y + H - S * 0.12],
      [x + W - S * 0.15, y + S * 0.15],
    ])
      D.add(px, py, () => treeAt(c, px, py, S * 0.12));
  else indHvy(c, x, y, W, H, S, t, a, l, D);
  const zk0 = ZK;
  if (dn) {
    ZK *= INDZK[l] || 1;
    IHD = 1;
  }
  try {
    D.run();
  } finally {
    ZK = zk0;
    IHD = 0;
  }
}
/* yard life round factories: a forklift shuttling pallets, a lorry that arrives, waits at the dock and leaves, workers in hi-vis, pallet stacks, shift changes, floodlights at night; clean-tech works get a delivery drone and a little delivery robot */
function indLife(c, x, y, W, H, i, l, dn, t) {
  if (!st || S < 26) return;
  const S2 = S,
    big = S >= 40,
    r = (k) => hh(i, 850 + k),
    fy = y + H - S2 * 0.07,
    tc = tech[i] || 0;
  /* forklift */ if (r(0) < 0.7) {
    const u = (Math.sin(t * 0.5 + i) + 1) / 2,
      fx = x + S2 * 0.12 + u * (W - S2 * 0.35),
      dir = Math.cos(t * 0.5 + i) > 0 ? 1 : -1,
      col = tc ? '#3fb85c' : '#f5c518';
    box3(c, fx, fy - S2 * 0.03, S2 * 0.08, S2 * 0.05, S2 * 0.01, S2 * 0.05, col, shade(col, -0.25), 0);
    box3(
      c,
      fx + S2 * 0.01,
      fy - S2 * 0.025,
      S2 * 0.04,
      S2 * 0.04,
      S2 * 0.06,
      S2 * 0.04,
      'rgba(40,45,52,.85)',
      '#2b2f36',
      0
    );
    const mx = dir > 0 ? fx + S2 * 0.09 : fx - S2 * 0.02;
    seg(c, P(mx, fy - S2 * 0.005, 0), P(mx, fy - S2 * 0.005, S2 * 0.12), '#4a4e57', Math.max(1, S2 * 0.015));
    if (dir > 0 === u < 0.5)
      box3(
        c,
        dir > 0 ? mx + S2 * 0.005 : mx - S2 * 0.06,
        fy - S2 * 0.03,
        S2 * 0.055,
        S2 * 0.05,
        S2 * 0.02,
        S2 * 0.05,
        '#c9a27a',
        '#a07850',
        0
      );
  }
  /* pallet stacks */ if (big && r(1) < 0.6)
    for (let k = 0; k < (r(2) < 0.5 ? 2 : 3); k++) {
      const px = x + W - S2 * (0.16 + k * 0.07),
        py = fy - S2 * 0.06;
      box3(c, px, py, S2 * 0.06, S2 * 0.06, 0, S2 * 0.015, '#a07850', '#7d5530', 0);
      box3(
        c,
        px + S2 * 0.005,
        py + S2 * 0.005,
        S2 * 0.05,
        S2 * 0.05,
        S2 * 0.015,
        S2 * (0.03 + 0.02 * ((k + i) % 3)),
        k % 2 ? '#c9a27a' : '#8fb0d0',
        shade(k % 2 ? '#c9a27a' : '#8fb0d0', -0.2),
        0
      );
    }
  /* lorry: drives in, waits at the dock, drives off */ {
    const ph = (((t * 0.03 + r(3)) % 1) + 1) % 1;
    if (ph < 0.85) {
      const park = x + W * 0.2,
        tx =
          ph < 0.2
            ? park - (1 - ph / 0.2) * W * 0.5
            : ph < 0.65
              ? park
              : park + ((ph - 0.65) / 0.2) * W * 0.6;
      if (tx > x - S2 * 0.1 && tx < x + W) {
        const ty = fy + S2 * 0.035,
          col = LIGHTC[(i + 1) % 5];
        box3(c, tx, ty, S2 * 0.32, S2 * 0.09, S2 * 0.02, S2 * 0.13, '#e8ebee', '#c9ccd1', 0);
        box3(
          c,
          tx + S2 * 0.33,
          ty + S2 * 0.005,
          S2 * 0.09,
          S2 * 0.08,
          S2 * 0.02,
          S2 * 0.1,
          col,
          shade(col, -0.2),
          0
        );
        for (const o of [0.05, 0.25, 0.38])
          sdot(c, P(tx + S2 * o, ty + S2 * 0.09, S2 * 0.02), Math.max(1, S2 * 0.02), '#2b2f36');
      }
    }
  }
  /* workers in hi-vis; a crowd at shift change */ const sh = Math.sin(t * 0.025 + i * 1.3) > 0.85,
    nw = sh ? 6 : 2;
  for (let k = 0; k < nw; k++) {
    const u = (((t * (sh ? 0.05 : 0.03) * (k % 2 ? 1 : -1) + r(10 + k)) % 1) + 1) % 1;
    zPpl(
      c,
      x + S2 * 0.05 + u * (W - S2 * 0.1),
      fy + (k % 2 ? S2 * 0.02 : -S2 * 0.015),
      S2 * 0.8,
      k % 2 ? '#f28c28' : '#f5d33f'
    );
  }
  /* floodlights at night */ if (NIGHT && r(4) < 0.7)
    for (const fx of [x + S2 * 0.05, x + W - S2 * 0.05]) {
      const b = P(fx, fy - S2 * 0.02, S2 * 0.5);
      seg(c, P(fx, fy - S2 * 0.02, 0), b, '#8a929a', Math.max(1, S2 * 0.015));
      const g0 = P(fx + (fx < x + W / 2 ? 1 : -1) * S2 * 0.25, fy - S2 * 0.25, 0);
      scr(c, () => {
        c.fillStyle = 'rgba(255,236,160,.18)';
        c.beginPath();
        c.moveTo(b[0], b[1]);
        c.lineTo(g0[0] - S2 * 0.25, g0[1]);
        c.lineTo(g0[0] + S2 * 0.25, g0[1]);
        c.fill();
        c.fillStyle = '#fff3c0';
        c.beginPath();
        c.arc(b[0], b[1], Math.max(1.5, S2 * 0.025), 0, 7);
        c.fill();
      });
    }
  /* clean tech: a drone and a delivery robot */ if (tc) {
    const an = t * 0.9 + i,
      dx = x + W / 2 + Math.cos(an) * W * 0.35,
      dy = y + H / 2 + Math.sin(an) * H * 0.3,
      dz = S2 * (0.7 + 0.1 * Math.sin(t * 2));
    const q = P(dx, dy, dz);
    scr(c, () => {
      c.strokeStyle = '#2b2f36';
      c.lineWidth = Math.max(1, S2 * 0.012);
      c.beginPath();
      c.moveTo(q[0] - S2 * 0.05, q[1]);
      c.lineTo(q[0] + S2 * 0.05, q[1]);
      c.moveTo(q[0], q[1] - S2 * 0.025);
      c.lineTo(q[0], q[1] + S2 * 0.025);
      c.stroke();
      c.fillStyle = ((t * 4) | 0) % 2 ? '#3fb85c' : '#e5484d';
      c.beginPath();
      c.arc(q[0], q[1], Math.max(1, S2 * 0.015), 0, 7);
      c.fill();
    });
    if (big) {
      const u = (t * 0.06 + r(5)) % 1,
        rx = x + S2 * 0.05 + u * (W - S2 * 0.1),
        ry = fy + S2 * 0.045;
      box3(c, rx, ry, S2 * 0.05, S2 * 0.04, S2 * 0.01, S2 * 0.04, '#f2f4f6', '#cfd5db', 0);
      sdot(c, P(rx + S2 * 0.025, ry, S2 * 0.07), Math.max(0.8, S2 * 0.01), '#e5484d');
    }
  }
}
