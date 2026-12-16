/* the smaller blocks round the main plant */
function drawUtilityModule(c, tp, v, x, y, W, S, t, sd, D, X, Y) {
  const lw2 = Math.max(0.8, S * 0.015),
    k = v % 4;
  Rc(c, X(0.03), Y(0.03), W * 0.94, W * 0.94, ['#c9c6bd', '#cdd7d9', '#c3c9b2', '#c9bda4'][tp - 8]);
  if (showCloseDetail()) {
    surfaceFinish(c, X(0.03), Y(0.03), W * 0.94, W * 0.94, 0, 'stone');
    servicePad(c, x, y, W, tp);
  }
  const wf = () => {
    const n = Math.round(W / S);
    for (let a = 0; a < n; a++)
      for (let b = 0; b < n; b++)
        if ((a + b) % 2 === 0 || n < 3) drawBuilding(c, 'wind', x + a * S, y + b * S, S, t + sd * 0.1 + a);
  };
  if (tp === 8) {
    const k8 = v % 8;
    if (k8 >= 4) {
      drawPowerModule(c, k8, x, y, W, S, t, sd, D, X, Y);
      return;
    }
    const pick = [
      ['coal', 'wind', 'coal', 'sub'],
      ['solar', 'wind', 'batt', 'sub'],
      ['solar', 'wind', 'batt', 'solar'],
    ][ETIER][k];
    if (pick === 'wind') {
      wf();
      return;
    }
    if (pick === 'coal' || pick === 'solar') {
      drawBuilding(c, pick, x, y, S, t, -1, W);
      return;
    }
    if (pick === 'batt') {
      for (let r = 0; r < 3; r++)
        for (let q = 0; q < 2; q++)
          D.add(X(0.15 + q * 0.42), Y(0.15 + r * 0.25), () => {
            box3(
              c,
              X(0.1 + q * 0.42),
              Y(0.12 + r * 0.25),
              W * 0.36,
              W * 0.16,
              0,
              W * 0.12,
              '#f2f4f6',
              '#cfd5db',
              0
            );
            faceDo(c, X(0.1 + q * 0.42), Y(0.12 + r * 0.25), W * 0.36, W * 0.16, () => {
              c.fillStyle = ((t * 2 + r + q) | 0) % 3 ? '#3fb85c' : '#9be59b';
              c.fillRect(X(0.12 + q * 0.42), Y(0.28 + r * 0.25) - W * 0.07, W * 0.04, W * 0.03);
            });
          });
      return;
    }
    /* substation: transformers, a steel gantry and wires */ for (let q = 0; q < 3; q++)
      D.add(X(0.2 + q * 0.28), Y(0.6), () => {
        box3(c, X(0.12 + q * 0.28), Y(0.5), W * 0.18, W * 0.16, 0, W * 0.12, '#8a9a8a', '#6f7f6f', 0);
        for (let r = 0; r < 3; r++)
          seg(
            c,
            P(X(0.15 + q * 0.28 + r * 0.05), Y(0.6), W * 0.12),
            P(X(0.15 + q * 0.28 + r * 0.05), Y(0.6), W * 0.2),
            '#c9a96a',
            Math.max(1, S * 0.03)
          );
      });
    D.add(X(0.5), Y(0.25), () => {
      const h = W * 0.4;
      for (const f of [0.1, 0.9])
        for (const g of [0.15, 0.3]) seg(c, P(X(f), Y(g), 0), P(X(f), Y(g), h), '#8a929a', lw2);
      seg(c, P(X(0.1), Y(0.22), h), P(X(0.9), Y(0.22), h), '#8a929a', lw2 * 1.5);
      for (let q = 0; q < 3; q++)
        seg(c, P(X(0.25 + q * 0.25), Y(0.22), h), P(X(0.2 + q * 0.28), Y(0.58), W * 0.2), '#3a3f45', 1);
    });
    return;
  }
  if (tp === 9) {
    const k8 = v % 8;
    if (k8 >= 4) {
      drawWaterModule(c, k8, x, y, W, S, t, sd, D, X, Y);
      return;
    }
    if (k === 0) {
      drawBuilding(c, 'pump', x, y, S, t, -1, W);
      return;
    }
    if (k === 1) {
      /* water tower */ D.add(X(0.5), Y(0.5), () => {
        const h = W * 0.55;
        for (const [a, b] of [
          [0.35, 0.35],
          [0.65, 0.35],
          [0.35, 0.65],
          [0.65, 0.65],
        ])
          seg(
            c,
            P(X(a), Y(b), 0),
            P(X(0.5) + ((a - 0.5) * 0.5 * W) / W, Y(0.5) + (b - 0.5) * 0.5, h),
            '#9aa0a8',
            Math.max(1.2, S * 0.03)
          );
        for (const z of [h * 0.35, h * 0.68])
          seg(c, P(X(0.38), Y(0.38), z), P(X(0.62), Y(0.62), z), '#b9bfc6', Math.max(0.8, S * 0.015));
        {
          const lx = X(0.5) + W * 0.05,
            ly = Y(0.5) + W * 0.05;
          seg(c, P(lx - W * 0.02, ly, 0), P(lx - W * 0.02, ly, h), '#c9ccd1', Math.max(0.6, S * 0.01));
          seg(c, P(lx + W * 0.02, ly, 0), P(lx + W * 0.02, ly, h), '#c9ccd1', Math.max(0.6, S * 0.01));
          for (let r = 1; r < 8; r++)
            seg(
              c,
              P(lx - W * 0.02, ly, (h * r) / 8),
              P(lx + W * 0.02, ly, (h * r) / 8),
              '#c9ccd1',
              Math.max(0.5, S * 0.008)
            );
        }
        cyl(c, X(0.5), Y(0.5), W * 0.28, W * 0.015, '#8a929a', 0, h - W * 0.015);
        cyl(c, X(0.5), Y(0.5), W * 0.22, W * 0.2, '#e8f2f8', 1, h);
        sdot(
          c,
          P(X(0.5), Y(0.5), h + W * 0.36),
          Math.max(1, S * 0.025),
          ((t * 1.5) | 0) % 2 ? '#e5484d' : '#7a1f22'
        );
        cyl(c, X(0.5), Y(0.5), W * 0.23, W * 0.03, '#2a8fd0', 0, h + W * 0.08);
        const q = P(X(0.5), Y(0.72), h + W * 0.12);
        scr(c, () => {
          c.fillStyle = '#2a8fd0';
          c.font = '700 ' + Math.max(5, W * 0.07) + 'px Fredoka';
          c.textAlign = 'center';
          c.fillText('WATER', q[0], q[1]);
        });
      });
      return;
    }
    if (k === 2) {
      /* reservoir with a dam wall */ Rc(c, X(0.08), Y(0.08), W * 0.84, W * 0.84, '#9aa0a8');
      Rc(c, X(0.12), Y(0.12), W * 0.76, W * 0.7, '#3f9ad8');
      setM(c, GM);
      c.strokeStyle = 'rgba(255,255,255,.5)';
      c.lineWidth = 1;
      for (let q = 0; q < 4; q++) {
        const ph = (t * 0.3 + q * 0.25) % 1;
        c.beginPath();
        c.moveTo(X(0.2 + q * 0.15), Y(0.3 + ph * 0.4));
        c.lineTo(X(0.3 + q * 0.15), Y(0.3 + ph * 0.4));
        c.stroke();
      }
      CURM = null;
      for (let q = 0; q < 7; q++)
        D.add(X(0.18 + q * 0.1), Y(0.66), () =>
          sdot(
            c,
            P(X(0.18 + q * 0.1), Y(0.66) + Math.sin(t + q) * S * 0.01, S * 0.02),
            Math.max(1, S * 0.022),
            q % 2 ? '#ffffff' : '#e5484d'
          )
        );
      D.add(X(0.5), Y(0.85), () =>
        box3(c, X(0.1), Y(0.82), W * 0.8, W * 0.06, 0, W * 0.1, '#c9ccd1', '#a8adb3', 0)
      );
      D.add(X(0.6), Y(0.45), () => {
        box3(c, X(0.585), Y(0.45), W * 0.03, W * 0.37, W * 0.1, W * 0.015, '#c9ccd1', '#a8adb3', 0);
        seg(
          c,
          P(X(0.585), Y(0.45), W * 0.15),
          P(X(0.585), Y(0.82), W * 0.15),
          '#f5c518',
          Math.max(0.8, S * 0.012)
        );
        cyl(c, X(0.6), Y(0.4), W * 0.07, W * 0.2, '#d9dde1', 0, 0);
        box3(c, X(0.55), Y(0.35), W * 0.1, W * 0.1, W * 0.2, W * 0.05, '#2a8fd0', '#1f6fa8', 0);
      });
      return;
    }
    /* filter beds */ for (let q = 0; q < 2; q++)
      for (let r = 0; r < 3; r++) {
        Rc(c, X(0.1 + q * 0.42), Y(0.1 + r * 0.28), W * 0.38, W * 0.24, '#a8946a');
        Rc(
          c,
          X(0.12 + q * 0.42),
          Y(0.12 + r * 0.28),
          W * 0.34,
          W * 0.2,
          ((t * 0.5 + q + r) | 0) % 3 ? '#6cbbe8' : '#c9b48a'
        );
      }
    if (S >= 14) {
      Rc(c, X(0.475), Y(0.08), W * 0.05, W * 0.84, '#d3d8dd');
      D.add(X(0.5), Y(0.5), () => {
        const rl = (a, b, z) =>
          seg(c, P(a[0], a[1], z), P(b[0], b[1], z), '#f5c518', Math.max(0.8, S * 0.012));
        rl([X(0.475), Y(0.08)], [X(0.475), Y(0.92)], W * 0.05);
        rl([X(0.525), Y(0.08)], [X(0.525), Y(0.92)], W * 0.05);
        for (let r = 0; r < 3; r++)
          for (const q of [0.46, 0.54])
            scr(c, () => {
              const p = P(X(q), Y(0.2 + r * 0.28), W * 0.04);
              c.strokeStyle = '#e5484d';
              c.lineWidth = Math.max(0.8, S * 0.012);
              c.beginPath();
              c.arc(p[0], p[1], Math.max(1, W * 0.018), 0, 7);
              c.stroke();
            });
      });
      D.add(X(0.5), Y(0.94), () =>
        box3(c, X(0.44), Y(0.9), W * 0.12, W * 0.06, 0, W * 0.09, '#e8ebee', '#c9ccd1', 0)
      );
    }
    return;
  }
  if (tp === 10) {
    const k8 = v % 8;
    if (k8 !== 1 && k8 !== 2 && k8 !== 0 && k8 !== 3) {
      drawSewageModule(c, k8, x, y, W, S, t, sd, D, X, Y);
      return;
    }
    if (k === 1) {
      drawBuilding(c, 'sewage', x, y, S, t, -1, W);
      return;
    }
    if (k === 0 || k === 3) {
      /* round settling tanks with slowly turning bridges */ const n = W >= S * 2.5 ? 2 : 1;
      for (let a = 0; a < n; a++)
        for (let b = 0; b < n; b++) {
          const cx = X((a + 0.5) / n),
            cy = Y((b + 0.5) / n),
            r = (W * 0.42) / n;
          Ci(c, cx, cy, r, '#9aa0a8');
          Ci(c, cx, cy, r * 0.86, k ? '#8a9a5a' : '#6a8a6a');
          D.add(cx, cy, () => {
            const an = t * 0.4 + a + b * 2;
            if (showCloseDetail()) tankWalk(c, cx, cy, r * 0.93, 0);
            seg(c, P(cx - r, cy, S * 0.07), P(cx, cy, S * 0.07), '#c9ccd1', Math.max(1.2, S * 0.03));
            seg(c, P(cx - r, cy, S * 0.12), P(cx, cy, S * 0.12), '#f5c518', Math.max(0.6, S * 0.01));
            box3(c, cx - S * 0.03, cy - S * 0.03, S * 0.06, S * 0.06, 0, S * 0.1, '#c9ccd1', '#a8adb3', 0);
            seg(
              c,
              P(cx, cy, S * 0.08),
              P(cx + Math.cos(an) * r * 0.86, cy + Math.sin(an) * r * 0.86, S * 0.06),
              '#e8e8e8',
              Math.max(1.5, S * 0.04)
            );
          });
        }
      return;
    }
    /* reed beds and two egg digesters */ Rc(c, X(0.08), Y(0.08), W * 0.5, W * 0.84, '#6fa64a');
    for (let q = 0; q < 14; q++) {
      const fx = 0.12 + (q % 3) * 0.15,
        fy = 0.12 + ((q / 3) | 0) * 0.17;
      D.add(X(fx), Y(fy), () =>
        seg(
          c,
          P(X(fx), Y(fy), 0),
          P(X(fx) + S * 0.02 * Math.sin(t + q), Y(fy), S * 0.2),
          '#4f8a3a',
          Math.max(1, S * 0.02)
        )
      );
    }
    for (let q = 0; q < 2; q++)
      D.add(X(0.78), Y(0.3 + q * 0.4), () => {
        cyl(c, X(0.78), Y(0.3 + q * 0.4), W * 0.12, W * 0.3, '#d9dde1', 1, 0);
        sdot(c, P(X(0.78), Y(0.3 + q * 0.4), W * 0.33), Math.max(2, W * 0.1), '#c9ced3');
        for (let r = 0; r < 6; r++)
          seg(
            c,
            P(X(0.78) + W * 0.13 * Math.cos(r * 1.05), Y(0.3 + q * 0.4) + W * 0.13 * Math.sin(r * 1.05), 0),
            P(
              X(0.78) + W * 0.13 * Math.cos(r * 1.05),
              Y(0.3 + q * 0.4) + W * 0.13 * Math.sin(r * 1.05),
              W * 0.3
            ),
            'rgba(120,128,136,.5)',
            Math.max(0.6, S * 0.008)
          );
      });
    D.add(X(0.62), Y(0.9), () => {
      cyl(c, X(0.62), Y(0.9), W * 0.07, W * 0.06, '#7d8d7d', 1, 0);
      seg(c, P(X(0.93), Y(0.92), 0), P(X(0.93), Y(0.92), W * 0.32), '#9aa0a8', Math.max(1, S * 0.025));
      const f = (Math.sin(t * 8) + 1) / 2;
      sdot(c, P(X(0.93), Y(0.92), W * (0.35 + f * 0.02)), Math.max(1.2, W * (0.025 + f * 0.01)), '#ff9a2e');
    });
    return;
  }
  /* waste */ {
    const k8 = v % 12;
    if (k8 >= 4) {
      drawWasteModule(c, k8, x, y, W, S, t, sd, D, X, Y);
      return;
    }
  }
  const pick = (ETIER ? ['recycle', 'sort', 'compost', 'recycle'] : ['dump', 'dump', 'compost', 'recycle'])[
    k
  ];
  if (pick === 'dump' || pick === 'recycle') {
    drawBuilding(c, pick, x, y, S, t, -1, W);
    return;
  }
  if (pick === 'compost') {
    Rc(c, X(0.06), Y(0.06), W * 0.88, W * 0.88, '#a8946a');
    for (let q = 0; q < 4; q++)
      D.add(X(0.5), Y(0.15 + q * 0.2), () => {
        box3(c, X(0.1), Y(0.1 + q * 0.2), W * 0.8, W * 0.1, 0, W * 0.06, '#6b4a2a', '#5a3a20', 0);
        for (let r = 0; r < 3; r++) {
          const ph = (t * 0.4 + r / 3 + q * 0.2) % 1;
          c.globalAlpha = 0.4 * (1 - ph);
          sdot(
            c,
            P(X(0.2 + r * 0.3), Y(0.15 + q * 0.2), W * (0.07 + ph * 0.12)),
            Math.max(1, W * 0.025 * (1 + ph)),
            '#ffffff'
          );
          c.globalAlpha = 1;
        }
        seg(
          c,
          P(X(0.82), Y(0.15 + q * 0.2), W * 0.06),
          P(X(0.82), Y(0.15 + q * 0.2), W * 0.12),
          '#c9ccd1',
          Math.max(0.6, S * 0.01)
        );
      });
    const u = (Math.sin(t * 0.4 + sd) + 1) / 2;
    D.add(X(0.1 + u * 0.8), Y(0.88), () => {
      box3(c, X(0.06 + u * 0.8), Y(0.84), W * 0.12, W * 0.08, 0, W * 0.06, '#f5c518', '#c9a00f', 0);
      box3(c, X(0.04 + u * 0.8), Y(0.83), W * 0.04, W * 0.1, 0, W * 0.04, '#9aa0a8', '#7d868f', 0);
    });
    return;
  }
  /* sorting yard: a shed, colour-coded containers and trucks coming and going */ D.add(
    X(0.35),
    Y(0.3),
    () => {
      box3(c, X(0.08), Y(0.08), W * 0.55, W * 0.4, 0, W * 0.22, '#3fb85c', '#2f8a3f', 1);
      box3(c, X(0.08), Y(0.08), W * 0.55, W * 0.4, W * 0.22, W * 0.03, '#e8ebee', '#c9ccd1', 0);
      faceDo(c, X(0.08), Y(0.08), W * 0.55, W * 0.4, () => {
        c.fillStyle = '#2b2f36';
        c.fillRect(X(0.25), Y(0.48) - W * 0.16, W * 0.2, W * 0.16);
      });
    }
  );
  Rc(c, X(0.1), Y(0.55), W * 0.3, W * 0.1, '#6f7780');
  D.add(X(0.45), Y(0.6), () => {
    box3(c, X(0.42), Y(0.52), W * 0.1, W * 0.08, 0, W * 0.09, '#e8ebee', '#c9ccd1', 0);
    box3(c, X(0.42), Y(0.52), W * 0.1, W * 0.08, W * 0.09, W * 0.015, '#3fb85c', '#2f8a3f', 0);
  });
  D.add(X(0.66), Y(0.3), () =>
    seg(c, P(X(0.63), Y(0.28), W * 0.15), P(X(0.7), Y(0.3), W * 0.11), '#4a5560', Math.max(1.5, S * 0.04))
  );
  for (let q = 0; q < 4; q++) {
    const col = ['#3d8bfd', '#3fb85c', '#f5c518', '#e5484d'][q];
    D.add(X(0.75), Y(0.12 + q * 0.2), () =>
      box3(c, X(0.7), Y(0.08 + q * 0.2), W * 0.22, W * 0.14, 0, W * 0.1, col, shade(col, -0.2), 0)
    );
  }
  const u = (t * 0.06 + sd * 0.1) % 1;
  D.add(X(0.1 + u * 0.8), Y(0.75), () => {
    box3(c, X(0.08 + u * 0.8), Y(0.7), W * 0.16, W * 0.1, 0, W * 0.1, '#3fb85c', '#2f8a3f', 0);
    box3(c, X(0.2 + u * 0.8), Y(0.7), W * 0.06, W * 0.1, 0, W * 0.08, '#e8ebee', '#c9ccd1', 0);
  });
}
