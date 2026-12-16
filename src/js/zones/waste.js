function wasteYard(c, x, y, w, recycle) {
  servicePad(c, x, y, w, 11);
  outdoorPlane(c, x, y, w, w, 0, () => {
    const road = recycle ? '#81898c' : '#9e815e';
    c.fillStyle = road;
    c.fillRect(0.05 * w, 0.81 * w, w * 0.9, w * 0.12);
    if (recycle) c.fillRect(0.66 * w, 0.39 * w, w * 0.27, w * 0.45);
    c.fillStyle = recycle ? '#f7e9ba' : '#82694d';
    for (let j = 0; j < 12; j++) c.fillRect((0.07 + j * 0.073) * w, w * 0.87, w * 0.04, w * 0.008);
    c.strokeStyle = '#efe0ae';
    c.lineWidth = Math.max(0.85, S * 0.018);
    c.strokeRect(0.065 * w, 0.65 * w, 0.56 * w, 0.15 * w);
    if (recycle)
      for (let j = 0; j < 6; j++) {
        c.fillStyle = j % 2 ? '#ffd24e' : '#454b52';
        c.fillRect((0.67 + j * 0.04) * w, 0.57 * w, 0.04 * w, 0.024 * w);
      }
  });
  if (recycle) {
    for (let j = 0; j < 3; j++)
      box3(
        c,
        x + w * (0.12 + j * 0.18),
        y + w * 0.59,
        w * 0.093,
        w * 0.026,
        0,
        w * 0.035,
        '#f6c444',
        '#bb8d22',
        0
      );
  } else {
    for (let j = 0; j < 6; j++)
      seg(
        c,
        P(x + w * (0.45 + j * 0.02), y + 0.93 * w, 0),
        P(x + w * (0.47 + j * 0.02), y + 0.89 * w, 0),
        '#705c45',
        1.5
      );
  }
}
/* more sewage works blocks: aeration lanes with bubbles, a control building with a lab, sludge drying beds with a loader, and a clean outfall with UV huts and a pond */
function drawSewageModule(c, k8, x, y, W, S, t, sd, D, X, Y) {
  const lw2 = Math.max(0.8, S * 0.015),
    rail = (x0, y0, x1, y1, z) => seg(c, P(x0, y0, z), P(x1, y1, z), '#f5c518', Math.max(0.8, S * 0.012));
  if (k8 === 4) {
    /* aeration lanes: long concrete basins, the water churned by air with bubbles rising, walkways with yellow rails and a blower house */
    const n = W >= S * 2.5 ? 4 : 3;
    for (let q = 0; q < n; q++) {
      const ly = 0.1 + q * (0.62 / n);
      Rc(c, X(0.08), Y(ly), W * 0.62, W * (0.62 / n - 0.03), '#9aa0a8');
      Rc(c, X(0.1), Y(ly + 0.015), W * 0.58, W * (0.62 / n - 0.06), '#7d9a7a');
      for (let b = 0; b < 9; b++) {
        const fx = 0.12 + b * 0.062,
          ph = (t * 1.5 + b * 0.37 + q) % 1;
        D.add(X(fx), Y(ly + 0.04), () =>
          sdot(
            c,
            P(X(fx) + Math.sin(b + q) * S * 0.02, Y(ly + 0.035), S * (0.01 + ph * 0.05)),
            Math.max(0.8, S * 0.018 * (1 - ph * 0.5)),
            'rgba(235,245,240,' + (1 - ph).toFixed(2) + ')'
          )
        );
      }
      D.add(X(0.4), Y(ly + 0.62 / n - 0.02), () =>
        rail(X(0.08), Y(ly + 0.62 / n - 0.025), X(0.7), Y(ly + 0.62 / n - 0.025), S * 0.06)
      );
    }
    D.add(X(0.84), Y(0.35), () => {
      box3(c, X(0.74), Y(0.1), W * 0.2, W * 0.5, 0, W * 0.2, '#d9dde1', '#b9bfc6', 1);
      box3(c, X(0.74), Y(0.1), W * 0.2, W * 0.5, W * 0.2, W * 0.02, '#3d8bfd', '#2f6fd0', 0);
      for (let q = 0; q < 3; q++)
        seg(
          c,
          P(X(0.84), Y(0.18 + q * 0.14), W * 0.22),
          P(X(0.84), Y(0.18 + q * 0.14), W * 0.3),
          '#8a929a',
          Math.max(1, S * 0.03)
        );
    });
    D.add(X(0.4), Y(0.88), () => {
      for (let q = 0; q < 2; q++)
        zPpl(c, X(0.25 + q * 0.3) + Math.sin(t * 0.3 + q) * S * 0.1, Y(0.86), S * 0.8, '#f28c28');
    });
    return;
  }
  if (k8 === 5) {
    /* control building and lab: a two storey block with a sign, a sample bench outside, a car park and a tanker at the intake */
    Rc(c, X(0.05), Y(0.55), W * 0.9, W * 0.4, '#8f969d');
    for (let q = 1; q < 5; q++)
      Rc(c, X(0.05 + q * 0.17), Y(0.6), Math.max(0.6, S * 0.01), W * 0.14, '#e8ebee');
    for (let q = 0; q < 3; q++)
      if (hh(sd + q, 860) < 0.7)
        miniCar(c, X(0.1 + q * 0.17), Y(0.6), W * 0.12, W * 0.07, CARC[(sd + q) % CARC.length], 0);
    D.add(X(0.35), Y(0.3), () => {
      const bx = X(0.08),
        by = Y(0.1),
        bw = W * 0.55,
        bd = W * 0.36,
        h = W * 0.3;
      box3(c, bx, by, bw, bd, 0, h, '#e8ebee', '#d3d8dd', 1);
      owins(c, bx, by, bw, bd, 0, h, 1, '#9fc8ea');
      box3(c, bx, by, bw, bd, h, W * 0.025, '#2f8a8a', '#256f6f', 0);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#2f8a8a';
        c.fillRect(bx, fy - h * 0.95, bw, h * 0.14);
        c.fillStyle = '#ffffff';
        c.font = '700 ' + Math.max(5, W * 0.05) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('TREATMENT WORKS', bx + bw / 2, fy - h * 0.85);
        c.fillStyle = '#4a5560';
        c.fillRect(bx + bw * 0.44, fy - h * 0.42, bw * 0.12, h * 0.42);
      });
      seg(
        c,
        P(bx + bw * 0.85, by + bd * 0.3, h),
        P(bx + bw * 0.85, by + bd * 0.3, h + W * 0.2),
        '#9aa0a8',
        Math.max(1, S * 0.02)
      );
      sdot(
        c,
        P(bx + bw * 0.85, by + bd * 0.3, h + W * 0.2),
        Math.max(1, S * 0.025),
        ((t * 2) | 0) % 2 ? '#e5484d' : '#ffd23f'
      );
    });
    D.add(X(0.82), Y(0.3), () => {
      cyl(c, X(0.82), Y(0.25), W * 0.08, W * 0.18, '#d9dde1', 0, 0);
      box3(c, X(0.72), Y(0.42), W * 0.18, W * 0.06, 0, W * 0.07, '#ffffff', '#e3e8ee', 0);
      zPpl(c, X(0.8), Y(0.5), S * 0.8, '#ffffff');
    });
    const ph = (Math.sin(t * 0.15 + sd) + 1) / 2;
    D.add(X(0.15 + ph * 0.6), Y(0.9), () => {
      box3(c, X(0.1 + ph * 0.6), Y(0.86), W * 0.24, W * 0.08, S * 0.02, W * 0.07, '#9aa0a8', '#7d868f', 0);
      cyl(c, X(0.18 + ph * 0.6), Y(0.9), W * 0.04, W * 0.16, '#e8ebee', 0, S * 0.05);
      box3(c, X(0.28 + ph * 0.6), Y(0.86), W * 0.07, W * 0.08, S * 0.02, W * 0.1, '#f5c518', '#c9a00f', 0);
    });
    return;
  }
  if (k8 === 6) {
    /* sludge drying beds: rows of brown beds at different stages, a front loader turning the cake, a covered store and gulls overhead */
    for (let q = 0; q < 4; q++) {
      const dry = (q + ((t * 0.02 + sd) | 0)) % 4;
      Rc(c, X(0.06), Y(0.06 + q * 0.16), W * 0.6, W * 0.13, '#8a8f94');
      Rc(
        c,
        X(0.08),
        Y(0.075 + q * 0.16),
        W * 0.56,
        W * 0.1,
        ['#5a4632', '#6e5a40', '#8a7454', '#a8916a'][dry]
      );
      if (dry === 3)
        for (let r = 0; r < 6; r++)
          Rc(c, X(0.1 + r * 0.09), Y(0.09 + q * 0.16), W * 0.05, Math.max(0.6, S * 0.01), '#7a6648');
    }
    const u = (Math.sin(t * 0.35 + sd) + 1) / 2;
    D.add(X(0.1 + u * 0.5), Y(0.2), () => {
      box3(c, X(0.08 + u * 0.5), Y(0.17), W * 0.1, W * 0.07, S * 0.04, W * 0.06, '#f5c518', '#c9a00f', 0);
      box3(c, X(0.06 + u * 0.5), Y(0.16), W * 0.03, W * 0.09, 0, W * 0.04, '#4a5560', '#3a3f45', 0);
    });
    D.add(X(0.82), Y(0.5), () => {
      box3(c, X(0.72), Y(0.1), W * 0.22, W * 0.78, 0, W * 0.18, '#b9c0c7', '#9aa3ab', 0);
      box3(c, X(0.71), Y(0.09), W * 0.24, W * 0.8, W * 0.18, W * 0.03, '#5d6670', '#4a5560', 0);
    });
    D.add(X(0.5), Y(0.9), () => {
      for (let g = 0; g < 3; g++) {
        const an = t * (0.8 + g * 0.15) + g * 2,
          q = P(
            X(0.35) + Math.cos(an) * W * 0.25,
            Y(0.4) + Math.sin(an) * W * 0.2,
            W * (0.5 + 0.1 * Math.sin(an * 2))
          );
        scr(c, () => {
          c.strokeStyle = '#ffffff';
          c.lineWidth = Math.max(1, S * 0.012);
          const f = Math.sin(t * 9 + g) * S * 0.02;
          c.beginPath();
          c.moveTo(q[0] - S * 0.04, q[1] - f);
          c.quadraticCurveTo(q[0] - S * 0.015, q[1] - S * 0.015, q[0], q[1]);
          c.quadraticCurveTo(q[0] + S * 0.015, q[1] - S * 0.015, q[0] + S * 0.04, q[1] - f);
          c.stroke();
        });
      }
    });
    return;
  }
  /* k8===7: clean outfall: a channel of treated water through UV huts, a cascade into a pond with ducks and reeds, and a sampling hut */
  Rc(c, X(0.06), Y(0.06), W * 0.88, W * 0.88, '#8fcf6a');
  Rc(c, X(0.1), Y(0.12), W * 0.14, W * 0.5, '#9aa0a8');
  Rc(c, X(0.12), Y(0.12), W * 0.1, W * 0.5, '#7ec4ee');
  for (let q = 0; q < 2; q++)
    D.add(X(0.17), Y(0.2 + q * 0.2), () => {
      box3(c, X(0.08), Y(0.16 + q * 0.2), W * 0.18, W * 0.1, W * 0.02, W * 0.08, '#e8ebee', '#c9ccd1', 0);
      sdot(
        c,
        P(X(0.17), Y(0.21 + q * 0.2), W * 0.11),
        Math.max(1, S * 0.02),
        ((t * 3 + q) | 0) % 2 ? '#7a5cd6' : '#c38bff'
      );
    });
  setM(c, GM);
  c.fillStyle = '#4aa3dc';
  c.beginPath();
  c.ellipse(X(0.58), Y(0.62), W * 0.32, W * 0.24, 0, 0, 7);
  c.fill();
  c.strokeStyle = 'rgba(255,255,255,.55)';
  c.lineWidth = 1;
  for (let q = 0; q < 3; q++) {
    const r = (t * 0.4 + q / 3) % 1;
    c.beginPath();
    c.ellipse(X(0.3), Y(0.62), W * 0.05 + r * W * 0.15, W * 0.04 + r * W * 0.1, 0, -1, 1);
    c.stroke();
  }
  CURM = null;
  Rc(c, X(0.17), Y(0.6), W * 0.14, W * 0.05, '#9aa0a8');
  for (let q = 0; q < 3; q++) {
    const an = t * 0.25 + q * 2.1 + sd,
      dx = X(0.6) + Math.cos(an) * W * 0.16,
      dy = Y(0.64) + Math.sin(an) * W * 0.1;
    D.add(dx, dy, () => {
      sdot(c, P(dx, dy, S * 0.02), Math.max(1, S * 0.03), q ? '#8a6a40' : '#2f7a3f');
      sdot(c, P(dx + S * 0.025, dy, S * 0.04), Math.max(0.8, S * 0.018), q ? '#8a6a40' : '#2f7a3f');
    });
  }
  for (let q = 0; q < 10; q++) {
    const fx = 0.82 + (q % 2) * 0.06,
      fy = 0.4 + ((q / 2) | 0) * 0.1;
    D.add(X(fx), Y(fy), () =>
      seg(
        c,
        P(X(fx), Y(fy), 0),
        P(X(fx) + S * 0.015 * Math.sin(t + q), Y(fy), S * 0.16),
        '#4f8a3a',
        Math.max(1, S * 0.018)
      )
    );
  }
  D.add(X(0.75), Y(0.18), () => {
    box3(c, X(0.66), Y(0.1), W * 0.18, W * 0.14, 0, W * 0.14, '#e8ebee', '#d3d8dd', 1);
    gable(c, X(0.66), Y(0.1), W * 0.18, W * 0.14, W * 0.14, W * 0.05, '#2f8a8a', '#256f6f', '#e8ebee');
  });
  return;
}
function wTruck(c, x, y, W, S, col, tip) {
  box3(c, x, y, W * 0.2, W * 0.09, S * 0.02, W * 0.09, col, shade(col, -0.2), 0);
  box3(c, x + W * 0.2, y, W * 0.07, W * 0.09, S * 0.02, W * 0.08, '#e8ebee', '#c9ccd1', 0);
  if (tip)
    box3(c, x, y, W * 0.2, W * 0.09, S * 0.02 + W * 0.09, W * 0.04, shade(col, 0.1), shade(col, -0.1), 0);
}
function drawWasteModule(c, k8, x, y, W, S, t, sd, D, X, Y) {
  if (k8 === 4) {
    /* transfer station: a big open-fronted hall where bin lorries tip, a compactor and long trailers that carry the waste away */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#8f969d');
    for (let q = 1; q < 5; q++)
      Rc(c, X(0.05 + q * 0.18), Y(0.62), Math.max(0.6, S * 0.01), W * 0.3, '#e8ebee');
    D.add(X(0.4), Y(0.3), () => {
      const bx = X(0.08),
        by = Y(0.08),
        bw = W * 0.62,
        bd = W * 0.42,
        h = W * 0.26;
      box3(c, bx, by, bw, bd, 0, h, '#5d8a6a', '#4a7055', 1);
      gable(c, bx, by, bw, bd, h, W * 0.08, '#9aa3ab', '#7d868f', '#5d8a6a');
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#2b2f36';
        for (let q = 0; q < 3; q++)
          c.fillRect(bx + bw * (0.08 + q * 0.31), fy - h * 0.75, bw * 0.24, h * 0.75);
        c.fillStyle = '#f5c518';
        for (let q = 0; q < 3; q++)
          for (let r = 0; r < 4; r++)
            c.fillRect(bx + bw * (0.08 + q * 0.31) + r * bw * 0.06, fy - h * 0.8, bw * 0.03, h * 0.05);
        c.fillStyle = '#ffffff';
        c.font = '700 ' + Math.max(5, W * 0.045) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('TRANSFER STATION', bx + bw / 2, fy - h * 0.86);
      });
    });
    const u = (t * 0.05 + sd * 0.1) % 1,
      tip = u > 0.4 && u < 0.6;
    D.add(X(0.3), Y(0.6), () =>
      wTruck(c, X(0.12 + (u < 0.4 ? u : u > 0.6 ? u - 0.2 : 0.4) * 0.8), Y(0.55), W, S, '#3fb85c', tip)
    );
    for (let q = 0; q < 2; q++)
      D.add(X(0.85), Y(0.2 + q * 0.35), () => {
        box3(c, X(0.76), Y(0.08 + q * 0.35), W * 0.12, W * 0.32, S * 0.02, W * 0.1, '#8a929a', '#6f7780', 0);
        box3(
          c,
          X(0.76),
          Y(0.08 + q * 0.35),
          W * 0.12,
          W * 0.32,
          W * 0.1 + S * 0.02,
          W * 0.01,
          '#4a5560',
          '#3a3f45',
          0
        );
      });
    D.add(X(0.7), Y(0.85), () => {
      box3(c, X(0.6), Y(0.75), W * 0.16, W * 0.12, 0, W * 0.12, '#f5c518', '#c9a00f', 0);
      seg(c, P(X(0.68), Y(0.81), W * 0.12), P(X(0.68), Y(0.81), W * 0.2), '#4a5560', Math.max(1, S * 0.02));
    });
    return;
  }
  if (k8 === 5) {
    /* landfill cell: a stepped mound being capped with soil and grass, a compactor driving over it, gas wells and a burning gas flare */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#8a7a5a');
    D.add(X(0.45), Y(0.45), () => {
      for (let q = 0; q < 3; q++) {
        const m = 0.08 + q * 0.1;
        box3(
          c,
          X(m),
          Y(m),
          W * (0.78 - q * 0.2),
          W * (0.72 - q * 0.2),
          W * q * 0.06,
          W * 0.06,
          q === 2 ? '#7a6a4a' : q === 1 ? '#8fbf5a' : '#7cb34a',
          q === 2 ? '#6a5a3a' : '#6a9a3a',
          0
        );
      }
      for (let q = 0; q < 9; q++) {
        const gx = X(0.18 + hh(sd + q, 911) * 0.5),
          gy = Y(0.16 + hh(sd + q, 912) * 0.5);
        sdot(c, P(gx, gy, W * 0.19), Math.max(1, S * 0.025), hh(sd + q, 913) < 0.5 ? '#c9b48a' : '#a89068');
      }
      const u = (Math.sin(t * 0.4 + sd) + 1) / 2;
      box3(c, X(0.3 + u * 0.18), Y(0.3), W * 0.1, W * 0.08, W * 0.18, W * 0.06, '#f5c518', '#c9a00f', 0);
      box3(c, X(0.28 + u * 0.18), Y(0.29), W * 0.03, W * 0.1, W * 0.18, W * 0.05, '#9aa0a8', '#7d868f', 0);
    });
    for (let q = 0; q < 4; q++)
      D.add(X(0.15 + q * 0.2), Y(0.88), () => {
        seg(
          c,
          P(X(0.15 + q * 0.2), Y(0.88), 0),
          P(X(0.15 + q * 0.2), Y(0.88), W * 0.08),
          '#c9ccd1',
          Math.max(1, S * 0.025)
        );
        sdot(c, P(X(0.15 + q * 0.2), Y(0.88), W * 0.09), Math.max(1, S * 0.02), '#e5484d');
      });
    D.add(X(0.88), Y(0.2), () => {
      cyl(c, X(0.88), Y(0.2), W * 0.03, W * 0.4, '#9aa0a8', 0, 0);
      const f = (Math.sin(t * 9) + 1) / 2;
      sdot(c, P(X(0.88), Y(0.2), W * (0.43 + f * 0.02)), Math.max(1.5, W * (0.035 + f * 0.01)), '#ff9a2e');
      sdot(c, P(X(0.88), Y(0.2), W * 0.42), Math.max(1, W * 0.02), '#ffe08a');
    });
    return;
  }
  if (k8 === 6) {
    /* materials recovery: a shed with a conveyor climbing to the sorting line, bales of paper, cans and plastic stacked outside, and a forklift */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#a8adb3');
    D.add(X(0.3), Y(0.3), () => {
      box3(c, X(0.08), Y(0.08), W * 0.45, W * 0.4, 0, W * 0.24, '#3d8bfd', '#2f6fd0', 1);
      box3(c, X(0.08), Y(0.08), W * 0.45, W * 0.4, W * 0.24, W * 0.03, '#e8ebee', '#c9ccd1', 0);
      faceDo(c, X(0.08), Y(0.08), W * 0.45, W * 0.4, () => {
        c.fillStyle = '#ffffff';
        c.font = '700 ' + Math.max(5, W * 0.05) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('RECYCLING', X(0.3), Y(0.48) - W * 0.17);
      });
    });
    D.add(X(0.65), Y(0.3), () => {
      const a = P(X(0.85), Y(0.3), W * 0.03),
        b = P(X(0.53), Y(0.3), W * 0.2);
      seg(c, a, b, '#4a5560', Math.max(2, S * 0.05));
      for (let q = 0; q < 5; q++) {
        const f = (t * 0.3 + q / 5) % 1;
        sdot(
          c,
          [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - S * 0.02],
          Math.max(0.8, S * 0.018),
          ['#3d8bfd', '#f5c518', '#e5484d', '#3fb85c', '#ffffff'][q]
        );
      }
      seg(c, P(X(0.7), Y(0.3), 0), P(X(0.7), Y(0.3), W * 0.12), '#7d868f', Math.max(0.8, S * 0.015));
    });
    const bc = ['#c9b48a', '#9aa0a8', '#3d8bfd', '#3fb85c', '#e5484d'];
    for (let q = 0; q < 5; q++)
      for (let r = 0; r < 2; r++)
        D.add(X(0.12 + q * 0.15), Y(0.65 + r * 0.14), () => {
          for (let z = 0; z < 1 + ((q + r + sd) % 2); z++)
            box3(
              c,
              X(0.1 + q * 0.15),
              Y(0.62 + r * 0.14),
              W * 0.1,
              W * 0.1,
              W * 0.08 * z,
              W * 0.08,
              bc[q],
              shade(bc[q], -0.2),
              0
            );
        });
    const u = (Math.sin(t * 0.5 + sd) + 1) / 2;
    D.add(X(0.2 + u * 0.6), Y(0.92), () => {
      box3(c, X(0.18 + u * 0.6), Y(0.9), W * 0.08, W * 0.06, 0, W * 0.05, '#f5c518', '#c9a00f', 0);
      seg(
        c,
        P(X(0.26 + u * 0.6), Y(0.9), 0),
        P(X(0.26 + u * 0.6), Y(0.9), W * 0.1),
        '#4a5560',
        Math.max(0.8, S * 0.015)
      );
    });
    return;
  }
  if (k8 === 8) {
    /* energy from waste: a tall boiler hall with a waste bunker, a chimney with a steam plume, a turbine hall, an ash trailer and a lorry tipping into the bunker */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#9aa0a8');
    D.add(X(0.35), Y(0.35), () => {
      const bx = X(0.1),
        by = Y(0.1),
        bw = W * 0.5,
        bd = W * 0.4,
        h = W * 0.4;
      box3(c, bx, by, bw, bd, 0, h, '#d9dde1', '#b9bfc6', 1);
      box3(c, bx, by, bw * 0.45, bd, h, W * 0.02, '#3d8bfd', '#2f6fd0', 0);
      box3(c, bx + bw * 0.45, by, bw * 0.55, bd, h, W * 0.12, '#c9ccd1', '#a8adb3', 0);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#3d8bfd';
        c.fillRect(bx, fy - h * 0.62, bw, h * 0.06);
        c.fillStyle = '#4a5560';
        for (let q = 0; q < 3; q++)
          c.fillRect(bx + bw * (0.06 + q * 0.14), fy - h * 0.38, bw * 0.1, h * 0.38);
        c.fillStyle = '#ffffff';
        c.font = '700 ' + Math.max(5, W * 0.045) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('WASTE TO ENERGY', bx + bw * 0.62, fy - h * 0.75);
      });
    });
    D.add(X(0.72), Y(0.2), () => {
      cyl(c, X(0.72), Y(0.2), W * 0.045, W * 0.8, '#e8ebee', 0, 0);
      for (const z of [0.55, 0.7]) cyl(c, X(0.72), Y(0.2), W * 0.047, W * 0.02, '#e5484d', 0, W * z);
      for (let q = 0; q < 3; q++) {
        const ph = (t * 0.35 + q / 3) % 1;
        c.globalAlpha = 0.4 * (1 - ph);
        sdot(
          c,
          P(X(0.72) + ph * W * 0.15, Y(0.2), W * (0.84 + ph * 0.35)),
          Math.max(1.5, W * (0.04 + ph * 0.06)),
          '#ffffff'
        );
        c.globalAlpha = 1;
      }
    });
    D.add(X(0.82), Y(0.55), () => {
      box3(c, X(0.68), Y(0.42), W * 0.26, W * 0.24, 0, W * 0.16, '#c9ccd1', '#a8adb3', 1);
      box3(c, X(0.68), Y(0.42), W * 0.26, W * 0.24, W * 0.16, W * 0.02, '#4a5560', '#3a3f45', 0);
    });
    const u = (t * 0.05 + sd * 0.1) % 1;
    D.add(X(0.3), Y(0.68), () =>
      wTruck(c, X(0.1 + Math.min(u, 0.5) * 0.5), Y(0.6), W, S, '#3fb85c', u > 0.45 && u < 0.6)
    );
    D.add(X(0.75), Y(0.85), () => {
      box3(c, X(0.6), Y(0.8), W * 0.28, W * 0.1, S * 0.02, W * 0.07, '#6f7780', '#5a6068', 0);
      box3(c, X(0.6), Y(0.8), W * 0.28, W * 0.1, W * 0.07 + S * 0.02, W * 0.02, '#3a3f45', '#2b2f36', 0);
    });
    return;
  }
  if (k8 === 9) {
    /* food waste digester: two green digester tanks with gas domes, a gas holder, an engine container that makes power, a flare and a reception shed */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#b7b2a6');
    for (let q = 0; q < 2; q++)
      D.add(X(0.28 + q * 0.32), Y(0.32), () => {
        cyl(c, X(0.28 + q * 0.32), Y(0.32), W * 0.14, W * 0.2, '#4f8a5a', 0, 0);
        cyl(c, X(0.28 + q * 0.32), Y(0.32), W * 0.14, W * 0.05, '#e8ebee', 1, W * 0.2);
        seg(
          c,
          P(X(0.28 + q * 0.32) + W * 0.14, Y(0.32), 0),
          P(X(0.28 + q * 0.32) + W * 0.14, Y(0.32), W * 0.2),
          '#c9ccd1',
          Math.max(0.6, S * 0.01)
        );
      });
    D.add(X(0.82), Y(0.3), () => {
      cyl(c, X(0.82), Y(0.3), W * 0.1, W * 0.06, '#9aa0a8', 0, 0);
      cyl(c, X(0.82), Y(0.3), W * 0.1, W * 0.08, '#3a6a4a', 1, W * 0.06);
    });
    D.add(X(0.3), Y(0.75), () => {
      box3(c, X(0.08), Y(0.62), W * 0.42, W * 0.28, 0, W * 0.18, '#e8ebee', '#c9ccd1', 1);
      gable(c, X(0.08), Y(0.62), W * 0.42, W * 0.28, W * 0.18, W * 0.06, '#3fb85c', '#2f8a3f', '#e8ebee');
      faceDo(c, X(0.08), Y(0.62), W * 0.42, W * 0.28, () => {
        c.fillStyle = '#4a5560';
        c.fillRect(X(0.2), Y(0.9) - W * 0.13, W * 0.16, W * 0.13);
      });
    });
    D.add(X(0.68), Y(0.75), () => {
      box3(c, X(0.58), Y(0.68), W * 0.22, W * 0.1, 0, W * 0.1, '#3fb85c', '#2f8a3f', 0);
      seg(c, P(X(0.62), Y(0.72), W * 0.1), P(X(0.62), Y(0.72), W * 0.2), '#9aa0a8', Math.max(1, S * 0.02));
      const ph = (t * 0.5) % 1;
      c.globalAlpha = 0.3 * (1 - ph);
      sdot(c, P(X(0.62), Y(0.72), W * (0.22 + ph * 0.15)), Math.max(1, W * 0.03 * (1 + ph)), '#c9ccd1');
      c.globalAlpha = 1;
    });
    D.add(X(0.9), Y(0.85), () => {
      seg(c, P(X(0.9), Y(0.85), 0), P(X(0.9), Y(0.85), W * 0.3), '#9aa0a8', Math.max(1, S * 0.025));
      const f = (Math.sin(t * 8) + 1) / 2;
      sdot(c, P(X(0.9), Y(0.85), W * (0.33 + f * 0.02)), Math.max(1.2, W * (0.025 + f * 0.01)), '#ff9a2e');
    });
    return;
  }
  if (k8 === 10) {
    /* household drop-off centre: a raised drive-through deck with steps, a row of open skips below it, labelled bays, cars dropping off and a canopy */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#8f969d');
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.2, '#6f7780');
    D.add(X(0.5), Y(0.12), () => {
      box3(c, X(0.08), Y(0.06), W * 0.84, W * 0.16, 0, W * 0.1, '#9aa0a8', '#7d868f', 0);
      for (let q = 0; q < 10; q++)
        seg(
          c,
          P(X(0.09 + q * 0.09), Y(0.22), W * 0.1),
          P(X(0.09 + q * 0.09), Y(0.22), W * 0.16),
          '#f5c518',
          Math.max(0.6, S * 0.01)
        );
      seg(
        c,
        P(X(0.08), Y(0.22), W * 0.16),
        P(X(0.92), Y(0.22), W * 0.16),
        '#f5c518',
        Math.max(0.8, S * 0.012)
      );
    });
    const sk = ['#3fb85c', '#3d8bfd', '#4a5560', '#f5c518', '#e5484d'];
    for (let q = 0; q < 5; q++)
      D.add(X(0.15 + q * 0.17), Y(0.32), () => {
        box3(c, X(0.08 + q * 0.17), Y(0.24), W * 0.15, W * 0.14, 0, W * 0.08, sk[q], shade(sk[q], -0.2), 0);
        for (let r = 0; r < 3; r++)
          sdot(
            c,
            P(X(0.11 + q * 0.17 + r * 0.04), Y(0.3), W * 0.085),
            Math.max(0.8, S * 0.018),
            ['#c9b48a', '#9aa0a8', '#ffffff'][(q + r) % 3]
          );
      });
    for (let q = 0; q < 3; q++) {
      const ph = (t * 0.08 + q / 3 + sd * 0.1) % 1;
      D.add(X(0.1 + ph * 0.8), Y(0.16), () =>
        miniCar(c, X(0.06 + ph * 0.8), Y(0.1), W * 0.12, W * 0.07, CARC[(sd + q) % CARC.length], 0)
      );
    }
    D.add(X(0.7), Y(0.7), () => {
      for (const [a, b] of [
        [0.5, 0.55],
        [0.9, 0.55],
        [0.5, 0.85],
        [0.9, 0.85],
      ])
        seg(c, P(X(a), Y(b), 0), P(X(a), Y(b), W * 0.16), '#9aa0a8', Math.max(0.8, S * 0.015));
      box3(c, X(0.5), Y(0.55), W * 0.4, W * 0.3, W * 0.16, W * 0.02, '#3fb85c', '#2f8a3f', 0);
      for (let q = 0; q < 4; q++)
        box3(
          c,
          X(0.54 + q * 0.09),
          Y(0.66),
          W * 0.06,
          W * 0.08,
          0,
          W * 0.08,
          ['#e5484d', '#f28c28', '#3d8bfd', '#4a5560'][q],
          shade(['#e5484d', '#f28c28', '#3d8bfd', '#4a5560'][q], -0.2),
          0
        );
    });
    D.add(X(0.2), Y(0.75), () => {
      box3(c, X(0.1), Y(0.62), W * 0.22, W * 0.2, 0, W * 0.12, '#e8ebee', '#c9ccd1', 1);
      zPpl(c, X(0.36), Y(0.82), S * 0.8, '#f28c28');
    });
    return;
  }
  if (k8 === 11) {
    /* glass and metal yard: heaps of crushed glass by colour, a scrap metal pile with a grab crane swinging over it, a baler and stacked can bales */
    Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#a8a396');
    for (let q = 0; q < 3; q++)
      Rc(c, X(0.08 + q * 0.15), Y(0.06), Math.max(0.8, S * 0.02), W * 0.3, '#7d868f');
    const gc = ['#5fae6a', '#8a5a2a', '#d8eef0'];
    for (let q = 0; q < 3; q++)
      D.add(X(0.15 + q * 0.15), Y(0.2), () => {
        cbCone(c, X(0.15 + q * 0.15), Y(0.2), W * 0.07, W * 0.08, gc[q]);
        for (let r = 0; r < 4; r++)
          sdot(
            c,
            P(X(0.13 + q * 0.15 + r * 0.015), Y(0.2), W * (0.02 + r * 0.012)),
            Math.max(0.6, S * 0.01),
            'rgba(255,255,255,.7)'
          );
      });
    D.add(X(0.7), Y(0.35), () => {
      cbCone(c, X(0.7), Y(0.35), W * 0.2, W * 0.16, '#7d6a5a');
      for (let r = 0; r < 10; r++)
        sdot(
          c,
          P(
            X(0.6 + hh(sd + r, 921) * 0.2),
            Y(0.28 + hh(sd + r, 922) * 0.14),
            W * (0.03 + hh(sd + r, 923) * 0.08)
          ),
          Math.max(0.8, S * 0.02),
          ['#9aa0a8', '#b5523a', '#5d6670', '#c9a96a'][r % 4]
        );
    });
    D.add(X(0.45), Y(0.6), () => {
      const an = Math.sin(t * 0.4 + sd) * 1.2,
        bx = X(0.45),
        by = Y(0.6);
      box3(c, bx - W * 0.06, by - W * 0.05, W * 0.12, W * 0.1, 0, W * 0.08, '#f5c518', '#c9a00f', 0);
      const tip = [bx + Math.cos(an) * W * 0.3, by - Math.sin(an) * W * 0.25, W * 0.35];
      seg(c, P(bx, by, W * 0.1), P(...tip), '#e5a81a', Math.max(1.5, S * 0.04));
      seg(c, P(...tip), P(tip[0], tip[1], W * 0.2), '#4a5560', Math.max(0.8, S * 0.015));
      sdot(c, P(tip[0], tip[1], W * 0.19), Math.max(1.2, S * 0.03), '#5d6670');
    });
    D.add(X(0.2), Y(0.75), () => {
      box3(c, X(0.08), Y(0.62), W * 0.24, W * 0.14, 0, W * 0.12, '#3d8bfd', '#2f6fd0', 0);
      seg(c, P(X(0.2), Y(0.69), W * 0.12), P(X(0.2), Y(0.69), W * 0.2), '#9aa0a8', Math.max(1, S * 0.02));
    });
    for (let q = 0; q < 4; q++)
      for (let r = 0; r < 2; r++)
        D.add(X(0.6 + q * 0.09), Y(0.75 + r * 0.1), () => {
          for (let z = 0; z < 1 + ((q + r) % 2); z++)
            box3(
              c,
              X(0.56 + q * 0.09),
              Y(0.7 + r * 0.1),
              W * 0.08,
              W * 0.08,
              W * 0.07 * z,
              W * 0.07,
              '#b9bfc6',
              '#9aa3ab',
              0
            );
        });
    return;
  }
  /* k8===7: bin depot: rows of new wheelie bins and skips, a lorry wash, a workshop and the bin lorries parked up ready for their rounds */
  Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.9, '#8f969d');
  for (let q = 0; q < 3; q++)
    D.add(X(0.2), Y(0.2 + q * 0.2), () =>
      wTruck(c, X(0.08), Y(0.15 + q * 0.2), W, S, ['#3fb85c', '#3d8bfd', '#3fb85c'][q], 0)
    );
  for (let r = 0; r < 3; r++)
    for (let q = 0; q < 5; q++) {
      const bx = X(0.5 + q * 0.08),
        by = Y(0.12 + r * 0.1),
        col = ['#3fb85c', '#3d8bfd', '#4a5560', '#f5c518'][(q + r) % 4];
      D.add(bx, by, () => box3(c, bx, by, W * 0.05, W * 0.05, 0, W * 0.07, col, shade(col, -0.2), 0));
    }
  D.add(X(0.7), Y(0.65), () => {
    box3(c, X(0.5), Y(0.48), W * 0.4, W * 0.3, 0, W * 0.18, '#d9dde1', '#b9bfc6', 1);
    box3(c, X(0.5), Y(0.48), W * 0.4, W * 0.3, W * 0.18, W * 0.02, '#3fb85c', '#2f8a3f', 0);
    faceDo(c, X(0.5), Y(0.48), W * 0.4, W * 0.3, () => {
      c.fillStyle = '#4a5560';
      c.fillRect(X(0.56), Y(0.78) - W * 0.13, W * 0.12, W * 0.13);
      c.fillRect(X(0.72), Y(0.78) - W * 0.13, W * 0.12, W * 0.13);
    });
  });
  for (let q = 0; q < 2; q++)
    D.add(X(0.2 + q * 0.2), Y(0.88), () =>
      box3(c, X(0.1 + q * 0.2), Y(0.84), W * 0.16, W * 0.08, 0, W * 0.06, '#f28c28', '#c96f1a', 0)
    );
  return;
}
function drawTreatmentPlantBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#c4c7c0');
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + W * f,
    lwp = Math.max(1, S * 0.03);
  if (showCloseDetail()) servicePad(c, x, y, W, 10);
  /* treatment works: inlet screens, primary settling tanks, aeration basins, round clarifiers, egg digesters, gas holder with flare, control building */
  Rc(c, X(0.03), Y(0.6), W * 0.94, W * 0.04, '#d6d8d2');
  Rc(c, X(0.56), Y(0.04), W * 0.04, W * 0.56, '#d6d8d2'); // service roads
  const tank = (fx, fy, fw, fd, hz, water, bub) =>
    D.add(X(fx + fw / 2), Y(fy + fd / 2), () => {
      box3(c, X(fx), Y(fy), W * fw, W * fd, 0, hz, '#a9b0b6', '#8f979f', 0);
      setM(c, roofM(hz));
      c.fillStyle = water;
      c.fillRect(X(fx) + W * 0.008, Y(fy) + W * 0.008, W * fw - W * 0.016, W * fd - W * 0.016);
      if (bub) {
        c.fillStyle = 'rgba(255,255,255,.65)';
        for (let k = 0; k < 14; k++) {
          const u = (hh(k + fx * 50, 7) + t * 0.05 * ((k % 3) + 1)) % 1,
            v = hh(k + fy * 40, 8);
          c.beginPath();
          c.arc(
            X(fx) + W * fw * (0.05 + u * 0.9),
            Y(fy) + W * fd * (0.15 + v * 0.7),
            W * 0.005 * (1 + ((t * 3 + k) % 1)),
            0,
            7
          );
          c.fill();
        }
      }
      CURM = null;
    });
  for (let k = 0; k < 3; k++) tank(0.05, 0.05 + k * 0.12, 0.47, 0.1, W * 0.06, '#7a8f6a', 1); // aeration basins
  D.add(X(0.28), Y(0.2), () => {
    box3(c, X(0.04), Y(0.19), W * 0.49, W * 0.02, W * 0.07, W * 0.012, '#d6d8d2', '#9aa3ab', 0);
    for (const fx of [0.1, 0.3, 0.48])
      seg(c, P(X(fx), Y(0.2), W * 0.07), P(X(fx), Y(0.2), W * 0.11), '#e5484d', lwp * 0.7);
  }); // walkway with handrail posts
  for (let k = 0; k < 2; k++) tank(0.05 + k * 0.25, 0.43, 0.22, 0.13, W * 0.05, '#8a7f5f', 0); // primary settling tanks
  const clar = (fx, fy, r) =>
    D.add(X(fx), Y(fy), () => {
      const px = X(fx),
        py = Y(fy),
        hz = W * 0.05;
      cyl(c, px, py, W * r, hz, '#9aa3ab');
      setM(c, roofM(hz));
      c.fillStyle = '#6d9fb5';
      c.beginPath();
      c.arc(px, py, W * r * 0.9, 0, 7);
      c.fill();
      c.strokeStyle = '#b9d6e4';
      c.lineWidth = Math.max(1, S * 0.02);
      c.beginPath();
      c.arc(px, py, W * r * 0.8, 0, 7);
      c.stroke();
      const an = t * 0.6 + fx * 7;
      c.strokeStyle = '#e8ebee';
      c.lineWidth = Math.max(1.2, S * 0.035);
      c.beginPath();
      c.moveTo(px, py);
      c.lineTo(px + Math.cos(an) * W * r * 0.9, py + Math.sin(an) * W * r * 0.9);
      c.stroke();
      c.fillStyle = '#5d6670';
      c.beginPath();
      c.arc(px, py, W * r * 0.12, 0, 7);
      c.fill();
      CURM = null;
    });
  clar(0.72, 0.16, 0.1);
  clar(0.89, 0.3, 0.08);
  clar(0.73, 0.42, 0.1);
  D.add(X(0.2), Y(0.8), () => {
    for (const fx of [0.12, 0.3]) {
      const px = X(fx),
        py = Y(0.8);
      cyl(c, px, py, W * 0.07, W * 0.06, '#b9c0c7', 0, 0);
      cyl(c, px, py, W * 0.085, W * 0.22, '#d9dde2', 1, W * 0.06);
      box3(
        c,
        px - W * 0.035,
        py - W * 0.035,
        W * 0.07,
        W * 0.07,
        W * 0.3,
        W * 0.012,
        '#8a939c',
        '#6f777f',
        0
      );
    }
  }); // egg-shaped digesters with a roof platform and stair
  D.add(X(0.46), Y(0.84), () => {
    const px = X(0.46),
      py = Y(0.84);
    cyl(c, px, py, W * 0.08, W * 0.08, '#e8ebee', 1, 0);
  }); // gas holder
  D.add(X(0.47), Y(0.7), () => {
    const px = X(0.47),
      py = Y(0.7),
      hz = W * 0.32;
    seg(c, P(px, py, 0), P(px, py, hz), '#5d6670', lwp);
    const q = P(px, py, hz),
      f = 1 + Math.sin(t * 14) * 0.15;
    scr(c, () => {
      c.fillStyle = '#ff9a3c';
      c.beginPath();
      c.moveTo(q[0], q[1] - S * 0.22 * f);
      c.quadraticCurveTo(q[0] + S * 0.07, q[1] - S * 0.05, q[0], q[1]);
      c.quadraticCurveTo(q[0] - S * 0.07, q[1] - S * 0.05, q[0], q[1] - S * 0.22 * f);
      c.fill();
      c.fillStyle = '#ffe08a';
      c.beginPath();
      c.arc(q[0], q[1] - S * 0.05, S * 0.03, 0, 7);
      c.fill();
    });
  }); // gas flare
  D.add(X(0.78), Y(0.8), () => {
    box3(c, X(0.62), Y(0.68), W * 0.33, W * 0.26, 0, W * 0.2, '#c9ced3', '#e3e6ea', 1);
    owins(c, X(0.62), Y(0.68), W * 0.33, W * 0.26, 0, W * 0.2, 1, '#9fc8ea');
    box3(c, X(0.66), Y(0.72), W * 0.1, W * 0.08, W * 0.2, W * 0.05, '#9aa3ab', '#8a939c', 0);
  }); // control building
  D.add(X(0.82), Y(0.08), () => {
    box3(c, X(0.66), Y(0.02), W * 0.3, W * 0.05, 0, W * 0.12, '#b48a5a', '#9a7448', 1);
  }); // inlet screens house
  D.add(X(0.55), Y(0.4), () => {
    const z = W * 0.04;
    for (const [p, q2] of [
      [
        [0.52, 0.12],
        [0.64, 0.16],
      ],
      [
        [0.52, 0.48],
        [0.63, 0.42],
      ],
      [
        [0.8, 0.18],
        [0.85, 0.27],
      ],
      [0.27, 0.56].length
        ? [
            [0.27, 0.56],
            [0.2, 0.7],
          ]
        : [],
    ])
      if (p) seg(c, P(X(p[0]), Y(p[1]), z), P(X(q2[0]), Y(q2[1]), z), '#4f7a8a', lwp);
  }); // pipework
  D.run();
}
function drawLandfillBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#a8916b');
  if (showCloseDetail()) wasteYard(c, x, y, W, false);
  const D = createDrawQueue();
  if (S >= 14) {
    Rc(c, x + W * 0.06, y + W * 0.06, W * 0.16, W * 0.12, '#5a7a6a');
    Rc(c, x + W * 0.07, y + W * 0.07, W * 0.14, W * 0.1, '#4a6a5a');
    for (let k = 0; k < 4; k++) {
      const gx = x + W * (0.45 + k * 0.12),
        gy = y + W * (0.2 + (k % 2) * 0.1);
      D.add(gx, gy, () => {
        seg(c, P(gx, gy, 0), P(gx, gy, W * 0.12), '#c9ccd1', Math.max(1, S * 0.02));
        sdot(c, P(gx, gy, W * 0.13), Math.max(1, S * 0.018), '#e5484d');
      });
    }
    D.add(x + W * 0.98, y + W * 0.5, () => {
      for (let k = 0; k <= 8; k++)
        seg(
          c,
          P(x + W * 0.97, y + (W * k) / 8, 0),
          P(x + W * 0.97, y + (W * k) / 8, W * 0.12),
          '#8a929a',
          Math.max(0.6, S * 0.008)
        );
      seg(
        c,
        P(x + W * 0.97, y, W * 0.12),
        P(x + W * 0.97, y + W, W * 0.12),
        '#9aa0a8',
        Math.max(0.6, S * 0.008)
      );
      seg(
        c,
        P(x + W * 0.97, y, W * 0.06),
        P(x + W * 0.97, y + W, W * 0.06),
        'rgba(154,160,168,.6)',
        Math.max(0.6, S * 0.008)
      );
    });
    D.add(x + W * 0.12, y + W * 0.92, () => {
      box3(c, x + W * 0.04, y + W * 0.86, W * 0.14, W * 0.1, 0, W * 0.1, '#e8ebee', '#c9ccd1', 0);
      Rc(c, x + W * 0.2, y + W * 0.88, W * 0.2, W * 0.08, '#6f7780');
    });
  }
  for (const [fx, fy, r, hh3] of [
    [0.3, 0.35, 0.24, 0.22],
    [0.68, 0.6, 0.26, 0.26],
    [0.28, 0.78, 0.14, 0.12],
  ])
    D.add(x + W * fx, y + W * fy, () => {
      cbCone(c, x + W * fx, y + W * fy, W * r, W * hh3, '#8a7350');
      for (let k = 0; k < 6; k++) {
        const a = k * 1.1 + fx * 9,
          rr = r * 0.5 * hh(k + fx * 30, 3);
        Ci(
          c,
          x + W * (fx + Math.cos(a) * rr),
          y + W * (fy + Math.sin(a) * rr * 0.5),
          W * 0.015,
          ['#3d8bfd', '#e5484d', '#f5c518', '#ffffff', '#3fb85c'][k % 5]
        );
      }
    });
  const p = Math.sin(t * 0.4),
    bx = x + W * (0.55 + p * 0.15),
    by = y + W * 0.88;
  D.add(bx, by, () => {
    box3(c, bx - W * 0.06, by - W * 0.04, W * 0.12, W * 0.08, W * 0.02, W * 0.06, '#f5c518', '#d9a800', 0);
    box3(
      c,
      bx + (p > 0 ? W * 0.06 : -W * 0.09),
      by - W * 0.05,
      W * 0.03,
      W * 0.1,
      0,
      W * 0.05,
      '#5d6670',
      '#4a5560',
      0
    );
  });
  for (let k = 0; k < 3; k++) {
    const a = t * 0.8 + k * 2.1,
      q = P(x + W * (0.5 + Math.cos(a) * 0.3), y + W * (0.5 + Math.sin(a) * 0.25), W * (0.6 + k * 0.08));
    D.add(x + W, y, () =>
      scr(c, () => {
        c.strokeStyle = '#ffffff';
        c.lineWidth = 1.2;
        c.beginPath();
        const f = Math.sin(t * 8 + k) * 2;
        c.moveTo(q[0] - 4, q[1] - f);
        c.lineTo(q[0], q[1]);
        c.lineTo(q[0] + 4, q[1] - f);
        c.stroke();
      })
    );
  }
  D.run();
}
function drawRecyclingCenterBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#cdd5c0');
  if (showCloseDetail()) wasteYard(c, x, y, W, true);
  const D = createDrawQueue(),
    bx = x + W * 0.08,
    by = y + W * 0.1,
    bw = W * 0.56,
    bd = W * 0.44,
    h = W * 0.32;
  D.add(bx + bw / 2, by + bd / 2, () => {
    box3(c, bx, by, bw, bd, 0, h, '#3fa860', '#e8efe6', 1);
    saw(c, bx, by, bw, bd, h, 3, '#2f8a3f', '#bfe3f5', '#e8efe6');
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#3fa860';
      c.font = '700 ' + Math.max(7, W * 0.12) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('♻', bx + bw * 0.3, fy - h * 0.35);
      c.fillStyle = '#5a6a7a';
      c.fillRect(bx + bw * 0.55, fy - h * 0.6, bw * 0.3, h * 0.6);
    });
  });
  const bc = ['#3fb85c', '#3d8bfd', '#f5c518', '#e5484d'];
  for (let k = 0; k < 4; k++) {
    const px = x + W * (0.72 + (k % 2) * 0.12),
      py = y + W * (0.14 + (k >> 1) * 0.16);
    D.add(px, py, () => {
      box3(c, px, py, W * 0.09, W * 0.1, 0, W * 0.09, shade(bc[k], 0.2), bc[k], 0);
      if (showCloseDetail()) {
        box3(
          c,
          px + W * 0.009,
          py + W * 0.009,
          W * 0.072,
          W * 0.082,
          W * 0.09,
          W * 0.004,
          '#343c42',
          '#293033',
          0
        );
        for (let i = 0; i < 4; i++)
          sdot(
            c,
            P(px + W * (0.024 + (i % 2) * 0.036), py + W * (0.03 + (i >> 1) * 0.04), W * 0.096),
            W * 0.015,
            ['#e6d4ac', '#81b09f', '#cdd7df', '#a6ada9'][(k + i) % 4]
          );
      }
    });
  }
  for (let k = 0; k < 5; k++) {
    const px = x + W * (0.1 + k * 0.11),
      py = y + W * 0.7,
      z = (k % 2) * W * 0.06;
    D.add(px + W * 0.04, py + W * 0.04, () =>
      box3(
        c,
        px,
        py,
        W * 0.09,
        W * 0.09,
        z,
        W * 0.06,
        ['#c9b38a', '#9fb4c8', '#a3b18a'][k % 3],
        shade(['#c9b38a', '#9fb4c8', '#a3b18a'][k % 3], -0.15),
        0
      )
    );
  }
  if (Math.sin(t * 0.3) > -0.4)
    D.add(x + W * 0.8, y + W * 0.85, () =>
      miniCar(c, x + W * 0.7, y + W * 0.82, W * 0.24, W * 0.1, '#3fa860', 0)
    );
  if (S >= 14) {
    D.add(x + W * 0.68, y + W * 0.4, () => {
      const a = P(x + W * 0.9, y + W * 0.45, W * 0.02),
        b = P(x + W * 0.64, y + W * 0.35, W * 0.22);
      seg(c, a, b, '#4a5560', Math.max(1.5, S * 0.035));
      for (let k = 0; k < 4; k++) {
        const f = (t * 0.3 + k / 4) % 1;
        sdot(
          c,
          [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - S * 0.015],
          Math.max(0.8, S * 0.015),
          ['#3d8bfd', '#f5c518', '#e5484d', '#ffffff'][k]
        );
      }
    });
    D.add(x + W * 0.9, y + W * 0.6, () => {
      box3(c, x + W * 0.84, y + W * 0.52, W * 0.12, W * 0.12, 0, W * 0.1, '#3d8bfd', '#2f6fd0', 0);
      sdot(
        c,
        P(x + W * 0.9, y + W * 0.58, W * 0.11),
        Math.max(1, S * 0.02),
        ((t * 2) | 0) % 2 ? '#3fb85c' : '#9be59b'
      );
    });
  }
  D.run();
}
