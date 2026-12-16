function drawSchoolBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#6bcb54');
  Rc(c, x + W * 0.52, y + W * 0.06, W * 0.44, W * 0.36, '#c96f4a');
  setM(c, GM);
  c.strokeStyle = '#fff';
  c.lineWidth = Math.max(1, S * 0.015);
  c.strokeRect(x + W * 0.56, y + W * 0.1, W * 0.36, W * 0.28);
  c.beginPath();
  c.moveTo(x + W * 0.74, y + W * 0.1);
  c.lineTo(x + W * 0.74, y + W * 0.38);
  c.stroke();
  c.beginPath();
  c.arc(x + W * 0.74, y + W * 0.24, W * 0.06, 0, 7);
  c.stroke();
  CURM = null;
  const D = createDrawQueue(),
    bx = x + W * 0.06,
    by = y + W * 0.48,
    bw = W * 0.62,
    bd = W * 0.3,
    h = W * 0.3,
    wl = tc_('#f8e7c9');
  D.add(bx + bw / 2, by + bd / 2, () => {
    box3(c, bx, by, bw, bd, 0, h, wl, wl, 1);
    gable(c, bx, by, bw, bd, h, W * 0.1, '#c96f4a', '#a8553a', '#f8e7c9');
    owins(c, bx, by, bw, bd, 0, h, 1, '#9fc8ea');
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#f29b38';
      c.fillRect(bx, fy - h * 0.08, bw, h * 0.08);
      c.fillStyle = '#5b4636';
      c.fillRect(bx + bw * 0.45, fy - h * 0.5, bw * 0.1, h * 0.5);
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(bx + bw * 0.5, fy - h * 0.75, Math.max(2, W * 0.035), 0, 7);
      c.fill();
      c.strokeStyle = '#333';
      c.lineWidth = 1;
      const a = t * 0.5;
      c.beginPath();
      c.moveTo(bx + bw * 0.5, fy - h * 0.75);
      c.lineTo(bx + bw * 0.5 + Math.cos(a) * W * 0.025, fy - h * 0.75 + Math.sin(a) * W * 0.025);
      c.stroke();
    });
  });
  const wx = x + W * 0.06,
    wy = y + W * 0.14;
  D.add(wx + W * 0.12, wy + W * 0.17, () => {
    box3(c, wx, wy, W * 0.24, W * 0.34, 0, W * 0.26, wl, wl, 1);
    gable(c, wx, wy, W * 0.24, W * 0.34, W * 0.26, W * 0.08, '#c96f4a', '#a8553a', '#f8e7c9');
    owins(c, wx, wy, W * 0.24, W * 0.34, 0, W * 0.26, 1, '#9fc8ea');
  });
  const sx = x + W * 0.82,
    sy = y + W * 0.62;
  D.add(sx, sy, () => {
    box3(c, sx - W * 0.06, sy - W * 0.02, W * 0.12, W * 0.04, W * 0.12, W * 0.02, '#3d8bfd', '#2f6fd0', 0);
    seg(c, P(sx + W * 0.06, sy, W * 0.12), P(sx + W * 0.12, sy, 0), '#f5c518', Math.max(1, S * 0.03));
  });
  if (Math.sin(t * 0.2) > -0.3)
    D.add(x + W * 0.82, y + W * 0.9, () =>
      miniCar(c, x + W * 0.7, y + W * 0.86, W * 0.26, W * 0.09, '#f5c518', 0)
    );
  D.add(x + W * 0.04, y + W * 0.92, () => cbFlag(c, x + W * 0.04, y + W * 0.92, W * 0.5, '#e5484d', t, S));
  D.run();
}
function drawLibraryBuilding(c, x, y, W, S) {
  if (W >= S * 3) {
    /* grand library: domed reading hall with a portico, two book wings, a reading garden, fountain, kids' corner and bike racks */
    lot(c, x, y, W, '#cfd6dd');
    const D = createDrawQueue(),
      X = (f) => x + W * f,
      Y = (f) => y + W * f,
      stone = tc_('#efe1cc'),
      trim = '#d6c4a8',
      lw2 = Math.max(0.8, S * 0.015);
    Rc(c, X(0.04), Y(0.58), W * 0.92, W * 0.38, '#8fd16a');
    Rc(c, X(0.46), Y(0.58), W * 0.08, W * 0.4, '#e6dccb');
    Rc(c, X(0.08), Y(0.74), W * 0.84, W * 0.06, '#e6dccb');
    D.add(X(0.5), Y(0.77), () => {
      cyl(c, X(0.5), Y(0.77), W * 0.08, W * 0.025, '#cfd6dc');
      cyl(c, X(0.5), Y(0.77), W * 0.06, W * 0.01, '#64b8ec', 0, W * 0.025);
      cyl(c, X(0.5), Y(0.77), W * 0.012, W * 0.06, '#e8eef2', 0, W * 0.025);
    });
    for (const [fx, fy] of [
      [0.12, 0.64],
      [0.3, 0.66],
      [0.7, 0.66],
      [0.88, 0.64],
      [0.14, 0.9],
      [0.86, 0.9],
      [0.33, 0.9],
      [0.67, 0.9],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.16));
    for (const fx of [0.2, 0.38, 0.62, 0.8])
      D.add(X(fx), Y(0.72), () =>
        box3(c, X(fx) - W * 0.03, Y(0.715), W * 0.06, W * 0.012, W * 0.01, W * 0.008, '#8a5a3c', '#6b4430', 0)
      );
    for (const [fx, fy, col] of [
      [0.2, 0.84, '#ff8fa3'],
      [0.26, 0.85, '#f5c518'],
      [0.74, 0.84, '#c38bff'],
      [0.8, 0.85, '#ffffff'],
    ])
      shrub(c, X(fx), Y(fy), W * 0.02, col);
    D.add(X(0.88), Y(0.8), () => {
      cyl(c, X(0.86), Y(0.78), W * 0.025, W * 0.06, '#e5484d', 1);
      box3(c, X(0.9), Y(0.76), W * 0.04, W * 0.04, 0, W * 0.03, '#3d8bfd', '#2f6fd0', 0);
    });
    for (let q = 0; q < 5; q++)
      D.add(X(0.06 + q * 0.02), Y(0.6), () =>
        seg(c, P(X(0.06 + q * 0.02), Y(0.6), 0), P(X(0.06 + q * 0.02), Y(0.6), W * 0.03), '#555', lw2 * 1.5)
      );
    for (const fx of [0.04, 0.68])
      D.add(X(fx + 0.14), Y(0.3), () => {
        const bx = X(fx),
          by = Y(0.14),
          bw = W * 0.28,
          bd = W * 0.34,
          h = W * 0.16;
        box3(c, bx, by, bw, bd, 0, h, stone, stone, 1);
        faceDo(c, bx, by, bw, bd, () => {
          const fy = by + bd;
          c.fillStyle = '#f3e6c4';
          for (let k = 0; k < 4; k++)
            c.fillRect(bx + bw * (0.08 + k * 0.23), fy - h * 0.75, bw * 0.13, h * 0.5);
          c.fillStyle = trim;
          c.fillRect(bx, fy - h * 0.1, bw, h * 0.1);
        });
        box3(
          c,
          bx - W * 0.01,
          by - W * 0.01,
          bw + W * 0.02,
          bd + W * 0.02,
          h,
          W * 0.015,
          trim,
          shade(trim, -0.1),
          0
        );
        box3(
          c,
          bx + bw * 0.15,
          by + bd * 0.15,
          bw * 0.7,
          bd * 0.7,
          h + W * 0.015,
          W * 0.004,
          '#8fbf6a',
          '#8fbf6a',
          0
        );
      });
    D.add(X(0.5), Y(0.32), () => {
      const bx = X(0.3),
        by = Y(0.08),
        bw = W * 0.4,
        bd = W * 0.42,
        h = W * 0.24;
      box3(c, bx, by, bw, bd, 0, h, stone, stone, 1);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#f3e6c4';
        for (let k = 0; k < 3; k++) {
          c.fillRect(bx + bw * (0.12 + k * 0.28), fy - h * 0.85, bw * 0.16, h * 0.3);
          c.fillRect(bx + bw * (0.12 + k * 0.28), fy - h * 0.45, bw * 0.16, h * 0.25);
        }
      });
      box3(
        c,
        bx - W * 0.01,
        by - W * 0.01,
        bw + W * 0.02,
        bd + W * 0.02,
        h,
        W * 0.02,
        trim,
        shade(trim, -0.1),
        0
      );
      cyl(c, bx + bw / 2, by + bd / 2, W * 0.12, W * 0.08, stone, 0, h + W * 0.02);
      for (let k = 0; k < 8; k++) {
        const an = k * 0.785,
          p = P(bx + bw / 2 + Math.cos(an) * W * 0.12, by + bd / 2 + Math.sin(an) * W * 0.12, h + W * 0.06);
        sdot(c, p, Math.max(1, W * 0.008), '#f3e6c4');
      }
      cyl(c, bx + bw / 2, by + bd / 2, W * 0.12, W * 0.1, '#5f8fa8', 1, h + W * 0.1);
      cyl(c, bx + bw / 2, by + bd / 2, W * 0.015, W * 0.04, '#c9a227', 0, h + W * 0.2);
    });
    D.add(X(0.5), Y(0.56), () => {
      const px = X(0.34),
        py = Y(0.5),
        pw = W * 0.32,
        pd = W * 0.06,
        h = W * 0.2;
      for (let k = 0; k < 3; k++)
        box3(
          c,
          px - W * 0.02 + k * W * 0.01,
          py + pd + W * 0.035 - k * W * 0.012,
          pw + W * 0.04 - k * W * 0.02,
          W * 0.015,
          k * W * 0.008,
          W * 0.008,
          '#e6dccb',
          '#d6c4a8',
          0
        );
      for (let k = 0; k < 6; k++)
        cyl(c, px + pw * (0.08 + k * 0.168), py + pd * 0.6, W * 0.012, h, '#fbfbf6');
      box3(
        c,
        px - W * 0.01,
        py - W * 0.01,
        pw + W * 0.02,
        pd + W * 0.02,
        h,
        W * 0.025,
        trim,
        shade(trim, -0.1),
        0
      );
      gable(
        c,
        px - W * 0.01,
        py - W * 0.01,
        pw + W * 0.02,
        pd + W * 0.02,
        h + W * 0.025,
        W * 0.05,
        stone,
        shade(stone, -0.1),
        trim
      );
    });
    for (let k = 0; k < 4; k++) {
      const px = X(0.36 + k * 0.093),
        py = Y(0.62);
      D.add(px, py, () => {
        seg(c, P(px, py, 0), P(px, py, W * 0.06), '#555', lw2);
        cbLamp(c, px, py, W * 0.065, '#ffe39a', NIGHT, S);
      });
    }
    D.run();
    return;
  }
  {
    lot(c, x, y, W, '#cfd6dd');
    const D = createDrawQueue(),
      bx = x + W * 0.12,
      by = y + W * 0.16,
      bw = W * 0.76,
      bd = W * 0.5,
      h = W * 0.38,
      stone = tc_('#efe1cc');
    for (let k = 0; k < 3; k++)
      box3(
        c,
        bx - W * 0.04 + k * W * 0.02,
        by + bd + W * 0.12 - k * W * 0.04,
        bw + W * 0.08 - k * W * 0.04,
        W * 0.05,
        k * W * 0.025,
        W * 0.025,
        '#e6dccb',
        '#d6c4a8',
        0
      );
    D.add(bx + bw / 2, by + bd / 2, () => {
      box3(c, bx, by, bw, bd, 0, h, stone, stone, 1);
      gable(
        c,
        bx - W * 0.02,
        by - W * 0.02,
        bw + W * 0.04,
        bd + W * 0.04,
        h,
        W * 0.12,
        '#8a5a3c',
        '#6b4430',
        '#efe1cc'
      );
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#d6c4a8';
        for (let k = 0; k < 5; k++) c.fillRect(bx + bw * (0.06 + k * 0.21), fy - h, bw * 0.06, h);
        c.fillStyle = '#5b4636';
        c.fillRect(bx + bw * 0.43, fy - h * 0.6, bw * 0.14, h * 0.6);
        c.fillStyle = '#f3e6c4';
        c.fillRect(bx + bw * 0.15, fy - h * 0.75, bw * 0.18, h * 0.35);
        c.fillRect(bx + bw * 0.67, fy - h * 0.75, bw * 0.18, h * 0.35);
      });
    });
    for (let k = 0; k < 4; k++) {
      const px = x + W * (0.2 + k * 0.2),
        py = y + W * 0.9;
      D.add(px, py, () => {
        seg(c, P(px, py, 0), P(px, py, W * 0.2), '#555', Math.max(0.8, S * 0.012));
        cbLamp(c, px, py, W * 0.22, '#ffe39a', NIGHT, S);
      });
    }
    D.add(x + W * 0.08, y + W * 0.08, () => treeAt(c, x + W * 0.08, y + W * 0.08, W * 0.1));
    D.run();
  }
}
function drawMuseumBuilding(c, x, y, W) {
  lot(c, x, y, W, '#dcd6ca');
  const D = createDrawQueue(),
    bx = x + W * 0.08,
    by = y + W * 0.12,
    bw = W * 0.84,
    bd = W * 0.5,
    h = W * 0.36,
    st2 = tc_('#f7f3ea');
  for (let k = 0; k < 3; k++)
    box3(
      c,
      bx + W * 0.1 + k * W * 0.03,
      by + bd + W * 0.14 - k * W * 0.04,
      bw - W * 0.2 - k * W * 0.06,
      W * 0.05,
      k * W * 0.025,
      W * 0.025,
      '#e9e4da',
      '#d9d1c2',
      0
    );
  D.add(bx + bw / 2, by + bd / 2, () => {
    box3(c, bx, by, bw, bd, 0, h, st2, st2, 1);
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#d9d1c2';
      for (let k = 0; k < 8; k++) c.fillRect(bx + bw * (0.05 + k * 0.125), fy - h, bw * 0.045, h);
      c.fillStyle = '#4a3f35';
      c.fillRect(bx + bw * 0.45, fy - h * 0.55, bw * 0.1, h * 0.55);
      const bc = ['#e5484d', '#3d8bfd'];
      for (let k = 0; k < 2; k++) {
        c.fillStyle = bc[k];
        c.fillRect(bx + bw * (k ? 0.7 : 0.22), fy - h * 0.9, bw * 0.07, h * 0.5);
      }
    });
    box3(c, bx - W * 0.02, by - W * 0.02, bw + W * 0.04, bd + W * 0.04, h, W * 0.04, '#e9e4da', '#d9d1c2', 0);
    gable(
      c,
      bx + bw * 0.1,
      by + bd * 0.1,
      bw * 0.8,
      bd * 0.8,
      h + W * 0.04,
      W * 0.12,
      '#cfc6b4',
      '#bfb6a5',
      '#e9e4da'
    );
    cyl(c, bx + bw / 2, by + bd / 2, W * 0.13, W * 0.12, '#e9e4da', 0, h + W * 0.1);
    cyl(c, bx + bw / 2, by + bd / 2, W * 0.13, W * 0.06, '#7aa0c4', 1, h + W * 0.22);
  });
  for (const fx of [0.12, 0.88]) {
    const px = x + W * fx,
      py = y + W * 0.85;
    D.add(px, py, () => {
      box3(c, px - W * 0.04, py - W * 0.04, W * 0.08, W * 0.08, 0, W * 0.08, '#d9d1c2', '#bfb6a5', 0);
      cyl(c, px, py, W * 0.025, W * 0.1, '#9aa3ab', 1, W * 0.08);
    });
  }
  D.run();
}
