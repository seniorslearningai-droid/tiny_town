const IROOF = [
    '#8f7f66',
    '#7d8a96',
    '#a0704f',
    '#4f7a8a',
    '#7a4f4f',
    '#5f7a4f',
    '#6b6b8a',
    '#2f5d7a',
    '#b85c4a',
    '#3f6f5f',
    '#c9a23a',
    '#5a6f8f',
    '#8a3f3f',
    '#4a7a6a',
    '#9a8a4a',
    '#6a5a7a',
    '#c0703a',
    '#3a4a5a',
  ],
  IROOF2 = [
    '#d8d2c4',
    '#e6e8ea',
    '#c9ccd1',
    '#e0cfa8',
    '#cfe0d8',
    '#e8d0c8',
    '#d0d8e8',
    '#ddd8b8',
    '#bfc6cc',
    '#f0ece2',
  ],
  IWALL = [
    '#d9cbb0',
    '#c9b08a',
    '#b85c4a',
    '#8f4a3a',
    '#4f7a8a',
    '#2f5d7a',
    '#6b7f4f',
    '#8a8f4f',
    '#c9a23a',
    '#7a3f4a',
    '#e8dcc4',
    '#9cb3a3',
    '#5f6f8f',
    '#d08c60',
    '#7fb3a8',
    '#a0a7ae',
    '#c4b6d4',
    '#e0a458',
    '#5a8f7b',
    '#b0b8a0',
    '#cf6f5a',
    '#3f5f6f',
    '#e8e1d0',
    '#8a6e5a',
  ],
  IACC = [
    '#e5484d',
    '#3d8bfd',
    '#f5c518',
    '#3fb85c',
    '#7a5cd6',
    '#f28c28',
    '#1fa3a3',
    '#d94f8a',
    '#ffffff',
    '#333a44',
  ];
const INDW = [
  'lab',
  'garage',
  'bottle',
  'furn',
  'cold',
  'data',
  'nursery',
  'mini',
  'cement',
  'smelt',
  'tyre',
  'pulp',
  'glass',
  'sphere',
  'magnet',
  'subst',
];
/* sixteen more kinds of factory: eight light, eight heavy, each in its own colours */
function drawIndustrialFacilities(c, m, bx, by, bw, bd, S, t, sd, l) {
  const pc = (k, A) => A[(hh(sd, k) * A.length) | 0],
    wl = pc(41, IWALL),
    rf = pc(42, IROOF2),
    ac = pc(43, IACC),
    lw = Math.max(0.8, S * 0.015),
    D = createDrawQueue(),
    X = (f) => bx + bw * f,
    Y = (f) => by + bd * f;
  if (m === 'lab') {
    const h = S * (0.28 + l * 0.06);
    D.add(X(0.38), Y(0.45), () => {
      box3(c, X(0.04), Y(0.12), bw * 0.68, bd * 0.62, 0, h, rf, wl, 1);
      owins(c, X(0.04), Y(0.12), bw * 0.68, bd * 0.62, 0, h, 1, '#9fd3f0');
      cyl(c, X(0.25), Y(0.4), Math.min(bw, bd) * 0.12, S * 0.06, '#eef1f4', 1, h);
      box3(c, X(0.46), Y(0.2), bw * 0.14, bd * 0.14, h, S * 0.06, '#cfd4d8', '#9aa3ab', 0);
    });
    D.add(X(0.84), Y(0.5), () => {
      box3(
        c,
        X(0.74),
        Y(0.3),
        bw * 0.22,
        bd * 0.4,
        0,
        h * 0.7,
        'rgba(200,235,250,.7)',
        'rgba(150,205,235,.7)',
        0
      );
    });
    D.add(X(0.5), Y(0.88), () => {
      miniCar(c, X(0.1), Y(0.82), S * 0.1, S * 0.06, ac, 0);
      miniCar(c, X(0.35), Y(0.82), S * 0.1, S * 0.06, pc(44, CARC), 0);
    });
  } else if (m === 'garage') {
    const h = S * (0.2 + l * 0.03);
    D.add(X(0.45), Y(0.35), () => {
      box3(c, X(0.04), Y(0.06), bw * 0.9, bd * 0.5, 0, h, rf, wl, 1);
      doors(c, X(0.04), Y(0.06), bw * 0.9, bd * 0.5, h, 3, '#5d6670');
      box3(c, X(0.3), Y(0.06), bw * 0.4, S * 0.01, h, S * 0.07, ac, ac, 0);
    });
    const up = (Math.sin(t * 0.5 + sd) * 0.5 + 0.5) * S * 0.08;
    D.add(X(0.25), Y(0.75), () => {
      for (const a of [0.12, 0.36]) seg(c, P(X(a), Y(0.72), 0), P(X(a), Y(0.72), S * 0.12), '#e8c35a', lw);
      box3(c, X(0.12), Y(0.66), bw * 0.24, S * 0.07, up, S * 0.05, pc(45, CARC), shade(pc(45, CARC), 0.2), 0);
    });
    D.add(X(0.72), Y(0.8), () => {
      box3(c, X(0.58), Y(0.72), S * 0.16, S * 0.08, 0, S * 0.05, pc(46, CARC), shade(pc(46, CARC), 0.2), 0);
      for (let k = 0; k < 3; k++)
        cyl(c, X(0.9), Y(0.65 + k * 0.0), S * 0.04, S * 0.02, '#222', 0, k * S * 0.02);
    });
  } else if (m === 'bottle') {
    const h = S * (0.24 + l * 0.05);
    D.add(X(0.35), Y(0.3), () => {
      box3(c, X(0.04), Y(0.06), bw * 0.62, bd * 0.48, 0, h, rf, wl, 1);
      owins(c, X(0.04), Y(0.06), bw * 0.62, bd * 0.48, 0, h, 1, '#bfe0f5');
    });
    D.add(X(0.82), Y(0.3), () => {
      for (let k = 0; k < 2; k++)
        cyl(c, X(0.78 + k * 0.12), Y(0.25), Math.min(bw, bd) * 0.07, S * (0.35 + l * 0.05), '#e6e8ea', 1);
    });
    D.add(X(0.5), Y(0.74), () => {
      box3(c, X(0.06), Y(0.7), bw * 0.88, S * 0.05, 0, S * 0.05, '#9aa3ab', '#7d868f', 0);
      const n = 9;
      for (let k = 0; k < n; k++) {
        const u = (t * 0.15 + k / n) % 1;
        zDot(c, X(0.08 + u * 0.84), Y(0.72), S * 0.07, S * 0.012, ac === '#ffffff' ? '#3fa860' : ac);
      }
    });
    D.add(X(0.5), Y(0.92), () => truck(c, X(0.3), Y(0.84), S, pc(47, CONT), 0));
  } else if (m === 'furn') {
    const h = S * (0.22 + l * 0.04);
    D.add(X(0.4), Y(0.32), () =>
      saw(
        c,
        X(0.04),
        Y(0.06),
        bw * 0.7,
        bd * 0.5,
        h,
        Math.max(2, Math.round((bw / S) * 3)),
        pc(48, IROOF),
        0,
        wl
      )
    );
    for (let k = 0; k < 3; k++) {
      const px = X(0.08 + k * 0.22),
        py = Y(0.66);
      D.add(px, py, () => {
        for (let z = 0; z < 3 + (k % 2); z++)
          box3(
            c,
            px,
            py,
            bw * 0.18,
            bd * 0.2,
            z * S * 0.035,
            S * 0.03,
            z % 2 ? '#d9b07a' : '#c4935a',
            '#a0703f',
            0
          );
      });
    }
    const f = Math.sin(t * 0.7 + sd) * 0.5 + 0.5;
    D.add(X(0.8), Y(0.75), () =>
      box3(c, X(0.72 + f * 0.1), Y(0.7), S * 0.08, S * 0.06, 0, S * 0.06, '#f5c518', '#d9a800', 0)
    );
  } else if (m === 'cold') {
    const h = S * (0.32 + l * 0.06);
    D.add(X(0.45), Y(0.35), () => {
      box3(c, X(0.04), Y(0.06), bw * 0.9, bd * 0.55, 0, h, '#f2f4f6', '#dfe4e8', 1);
      box3(c, X(0.04), Y(0.06) + bd * 0.55 - S * 0.01, bw * 0.9, S * 0.01, h * 0.85, h * 0.1, ac, ac, 0);
      for (let k = 0; k < 3; k++) {
        cyl(c, X(0.2 + k * 0.28), Y(0.33), S * 0.05, S * 0.03, '#5d6670', 0, h);
        zDot(c, X(0.2 + k * 0.28), Y(0.33), h + S * 0.032, S * 0.03, '#333a44');
      }
    });
    for (let k = 0; k < 2; k++)
      D.add(X(0.25 + k * 0.4), Y(0.85), () => truck(c, X(0.12 + k * 0.42), Y(0.76), S, '#f2f2f2', 0));
  } else if (m === 'data') {
    const h = S * (0.2 + l * 0.03);
    D.add(X(0.42), Y(0.4), () => {
      box3(c, X(0.04), Y(0.08), bw * 0.76, bd * 0.66, 0, h, '#c9ccd1', '#5d6670', 1);
      for (let r = 0; r < 2; r++)
        for (let k = 0; k < 4; k++) {
          const px = X(0.1 + k * 0.17),
            py = Y(0.2 + r * 0.25);
          box3(c, px, py, bw * 0.12, bd * 0.14, h, S * 0.05, '#e6e8ea', '#aab3bd', 0);
          zDot(c, px + bw * 0.06, py + bd * 0.07, h + S * 0.052, S * 0.022, '#333a44');
        }
      const q = P(X(0.78), Y(0.1), h + S * 0.02);
      scr(c, () => {
        c.fillStyle = ((t * 3) | 0) % 2 ? '#3fb85c' : '#1f5f3a';
        c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
      });
    });
    D.add(X(0.88), Y(0.6), () => {
      for (let k = 0; k < 2; k++)
        box3(c, X(0.84), Y(0.3 + k * 0.25), bw * 0.12, bd * 0.18, 0, S * 0.1, '#e8c35a', '#c9a227', 0);
    });
    D.add(X(0.5), Y(0.92), () => {
      for (let k = 0; k <= 10; k++)
        seg(
          c,
          P(X(0.04 + k * 0.09), Y(0.94), 0),
          P(X(0.04 + k * 0.09), Y(0.94), S * 0.07),
          '#9aa3ab',
          lw * 0.8
        );
      seg(c, P(X(0.04), Y(0.94), S * 0.07), P(X(0.94), Y(0.94), S * 0.07), '#9aa3ab', lw * 0.8);
    });
  } else if (m === 'nursery') {
    for (let k = 0; k < 2; k++)
      D.add(X(0.25 + k * 0.45), Y(0.3), () => {
        const gx = X(0.06 + k * 0.46),
          gy = Y(0.08);
        box3(c, gx, gy, bw * 0.4, bd * 0.4, 0, S * 0.12, 'rgba(210,240,250,.65)', 'rgba(160,210,235,.65)', 0);
        gable(
          c,
          gx,
          gy,
          bw * 0.4,
          bd * 0.4,
          S * 0.12,
          S * 0.08,
          'rgba(225,245,252,.8)',
          'rgba(190,228,245,.8)',
          '#bfe3f5'
        );
        for (let m2 = 0; m2 < 4; m2++)
          zDot(c, gx + bw * (0.06 + m2 * 0.09), gy + bd * 0.2, S * 0.05, S * 0.025, '#3fa860');
      });
    for (let r = 0; r < 3; r++)
      for (let k = 0; k < 8; k++)
        Ci(
          c,
          X(0.08 + k * 0.11),
          Y(0.6 + r * 0.12),
          S * 0.025,
          ['#3fa860', '#e5484d', '#f5c518', '#ff8fa3', '#c38bff'][(k + r + sd) % 5]
        );
  } else if (m === 'mini') {
    const n = 2;
    for (let r = 0; r < n; r++) {
      const py = Y(0.08 + r * 0.45);
      D.add(X(0.5), py + bd * 0.15, () => {
        box3(c, X(0.04), py, bw * 0.92, bd * 0.3, 0, S * 0.13, rf, wl, 1);
        faceDo(c, X(0.04), py, bw * 0.92, bd * 0.3, () => {
          const k2 = Math.max(3, Math.round((bw / S) * 6));
          for (let k = 0; k < k2; k++) {
            c.fillStyle = ac === '#ffffff' ? '#e5484d' : ac;
            c.fillRect(
              X(0.04) + (bw * 0.92 * (k + 0.15)) / k2,
              py + bd * 0.3 - S * 0.1,
              ((bw * 0.92) / k2) * 0.7,
              S * 0.09
            );
          }
        });
      });
    }
  } else if (m === 'cement') {
    const h = S * (1 + l * 0.2);
    D.add(X(0.3), Y(0.3), () => {
      box3(c, X(0.18), Y(0.18), bw * 0.24, bd * 0.24, 0, h, '#c9ccd1', '#9aa3ab', 1);
      for (let z = 1; z < 5; z++)
        box3(c, X(0.16), Y(0.16), bw * 0.28, bd * 0.28, (h * z) / 5, S * 0.02, '#8a939c', '#6f777f', 0);
      const q = P(X(0.3), Y(0.3), h);
      scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#d8d2c4', 1.2));
    });
    D.add(X(0.65), Y(0.6), () => {
      seg(c, P(X(0.36), Y(0.42), S * 0.15), P(X(0.92), Y(0.82), S * 0.08), '#b8b1a7', Math.max(3, S * 0.09));
      for (const f of [0.25, 0.55, 0.85]) {
        const px = X(0.36 + 0.56 * f),
          py = Y(0.42 + 0.4 * f);
        seg(c, P(px, py, 0), P(px, py, S * 0.1), '#6f777f', lw * 2);
      }
    });
    D.add(X(0.78), Y(0.2), () => {
      for (let k = 0; k < 2; k++)
        cyl(c, X(0.7 + k * 0.16), Y(0.18), Math.min(bw, bd) * 0.08, S * (0.5 + l * 0.08), '#e0dcd2', 1);
    });
  } else if (m === 'smelt') {
    const h = S * (0.22 + l * 0.04);
    for (let r = 0; r < 2; r++) {
      const py = Y(0.08 + r * 0.34);
      D.add(X(0.4), py + bd * 0.12, () => {
        box3(c, X(0.04), py, bw * 0.7, bd * 0.25, 0, h, rf, wl, 1);
        for (let k = 0; k < 5; k++)
          box3(
            c,
            X(0.08 + k * 0.13),
            py + bd * 0.08,
            bw * 0.06,
            bd * 0.1,
            h,
            S * 0.04,
            '#8a939c',
            '#6f777f',
            0
          );
      });
    }
    D.add(X(0.86), Y(0.3), () => {
      cyl(c, X(0.86), Y(0.3), S * 0.06, S * (1.1 + l * 0.15), '#b8b1a7');
      const q = P(X(0.86), Y(0.3), S * (1.1 + l * 0.15));
      scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#8a8a8a', 1.4));
    });
    D.add(X(0.4), Y(0.84), () => {
      cyl(c, X(0.25), Y(0.84), Math.min(bw, bd) * 0.1, S * 0.4, '#c9ccd1', 1);
      for (let k = 0; k < 3; k++)
        box3(c, X(0.5 + k * 0.12), Y(0.8), S * 0.08, S * 0.08, 0, S * 0.04, '#d9dde1', '#aab3bd', 0);
    });
  } else if (m === 'tyre') {
    const h = S * (0.26 + l * 0.05);
    D.add(X(0.38), Y(0.32), () => {
      saw(
        c,
        X(0.04),
        Y(0.06),
        bw * 0.66,
        bd * 0.52,
        h,
        Math.max(2, Math.round((bw / S) * 3)),
        pc(49, IROOF),
        0,
        wl
      );
      box3(c, X(0.1), Y(0.06), bw * 0.3, S * 0.01, h, S * 0.08, '#222', '#222', 0);
    });
    for (let k = 0; k < 5; k++) {
      const px = X(0.12 + k * 0.17),
        py = Y(0.78),
        n = 2 + ((hh(sd, k + 50) * 4) | 0);
      D.add(px, py, () => {
        for (let z = 0; z < n; z++) {
          cyl(c, px, py, S * 0.05, S * 0.025, '#2a2a2a', 0, z * S * 0.026);
          zDot(c, px, py, z * S * 0.026 + S * 0.026, S * 0.02, '#555');
        }
      });
    }
    D.add(X(0.85), Y(0.3), () => cyl(c, X(0.85), Y(0.3), S * 0.05, S * (0.6 + l * 0.1), pc(51, IWALL)));
  } else if (m === 'pulp') {
    D.add(X(0.2), Y(0.25), () => {
      for (let r = 0; r < 3; r++)
        box3(c, X(0.04), Y(0.08 + r * 0.1), bw * 0.32, bd * 0.08, 0, S * 0.07, '#a5774d', '#8a5f3a', 1);
    });
    D.add(X(0.55), Y(0.3), () => {
      cyl(c, X(0.55), Y(0.3), Math.min(bw, bd) * 0.12, S * (0.9 + l * 0.15), '#d9dde1', 1);
      const q = P(X(0.55), Y(0.3), S * (0.95 + l * 0.15));
      scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#f2f2f2', 1.6));
    });
    D.add(X(0.6), Y(0.75), () => {
      box3(c, X(0.2), Y(0.55), bw * 0.74, bd * 0.38, 0, S * (0.3 + l * 0.05), rf, wl, 1);
      owins(c, X(0.2), Y(0.55), bw * 0.74, bd * 0.38, 0, S * (0.3 + l * 0.05), 0, '#cfe8f8');
    });
    D.add(X(0.85), Y(0.2), () => {
      for (let z = 0; z < 4; z++)
        box3(c, X(0.78), Y(0.1), bw * 0.16, bd * 0.18, z * S * 0.04, S * 0.035, '#f2efe8', '#d9d4c8', 0);
    });
  } else if (m === 'glass') {
    const h = S * (0.26 + l * 0.05);
    D.add(X(0.4), Y(0.4), () => {
      box3(c, X(0.04), Y(0.1), bw * 0.66, bd * 0.6, 0, h, rf, wl, 1);
      const g = Math.sin(t * 4 + sd) * 0.5 + 0.5;
      faceDo(c, X(0.04), Y(0.1), bw * 0.66, bd * 0.6, () => {
        c.fillStyle = g > 0.5 ? '#ff8a3d' : '#ffb347';
        c.fillRect(X(0.25), Y(0.1) + bd * 0.6 - h * 0.5, bw * 0.12, h * 0.5);
      });
    });
    D.add(X(0.82), Y(0.3), () => {
      const cx = X(0.82),
        cy = Y(0.3),
        hh2 = S * (0.8 + l * 0.15);
      cyl(c, cx, cy, S * 0.09, hh2 * 0.3, '#b85c4a');
      cyl(c, cx, cy, S * 0.06, hh2 * 0.7, '#a04a3a', 0, hh2 * 0.3);
      const q = P(cx, cy, hh2);
      scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#9a9a9a', 1.1));
    });
    for (let k = 0; k < 3; k++)
      D.add(X(0.15 + k * 0.25), Y(0.85), () => {
        for (let z = 0; z < 4; z++)
          box3(
            c,
            X(0.08 + k * 0.25),
            Y(0.8) + z * S * 0.006,
            bw * 0.18,
            S * 0.005,
            0,
            S * 0.1,
            'rgba(170,220,240,.7)',
            'rgba(130,190,220,.7)',
            0
          );
      });
  } else if (m === 'sphere') {
    const n = bw > S * 0.7 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const px = X((k + 0.5) / n),
        py = Y(0.4 + (k % 2) * 0.2),
        r = Math.min(bw / n, bd) * 0.32,
        lz = S * 0.12;
      D.add(px, py, () => {
        for (const [a, b] of [
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ])
          seg(
            c,
            P(px + a * r * 0.6, py + b * r * 0.6, 0),
            P(px + a * r * 0.5, py + b * r * 0.5, lz + r * 0.3),
            '#7d868f',
            lw * 1.4
          );
        cyl(c, px, py, r, r * 0.3, '#eef0f2', 0, lz);
        cyl(c, px, py, r, r * 0.25, '#f6f7f8', 1, lz + r * 0.3);
        box3(c, px - r * 0.05, py - r * 0.05, r * 0.1, r * 0.1, lz + r * 0.9, S * 0.02, ac, ac, 0);
      });
    }
    D.add(X(0.5), Y(0.92), () =>
      seg(c, P(X(0.06), Y(0.92), S * 0.05), P(X(0.94), Y(0.92), S * 0.05), '#e8a91c', lw * 2)
    );
  } else if (m === 'magnet') {
    for (let k = 0; k < 3; k++) {
      const px = X(0.2 + k * 0.3),
        py = Y(0.3 + (k % 2) * 0.35);
      D.add(px, py, () =>
        cyl(c, px, py, Math.min(bw, bd) * 0.16, S * 0.12, ['#8a7a6a', '#7d868f', '#9a5b47'][k], 1)
      );
    }
    const a = t * 0.4 + sd;
    D.add(X(0.6), Y(0.6), () => {
      box3(c, X(0.55), Y(0.55), S * 0.14, S * 0.12, 0, S * 0.1, '#f5c518', '#d9a800', 1);
      const tx = X(0.62) + Math.cos(a) * bw * 0.3,
        ty = Y(0.61) + Math.sin(a) * bd * 0.25;
      seg(c, P(X(0.62), Y(0.61), S * 0.12), P(tx, ty, S * 0.45), '#f5c518', Math.max(2, S * 0.04));
      seg(c, P(tx, ty, S * 0.45), P(tx, ty, S * 0.22), '#333', lw);
      cyl(c, tx, ty, S * 0.05, S * 0.03, '#555', 0, S * 0.19);
    });
  } else if (m === 'subst') {
    Rc(c, bx, by, bw, bd, '#b8b4a8');
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < 3; k++) {
        const px = X(0.12 + k * 0.3),
          py = Y(0.15 + r * 0.42);
        D.add(px, py, () => {
          box3(c, px, py, bw * 0.16, bd * 0.18, 0, S * 0.14, '#8a939c', '#6f777f', 1);
          for (let f = 0; f < 3; f++)
            box3(
              c,
              px + bw * (0.02 + f * 0.05),
              py - S * 0.015,
              bw * 0.03,
              S * 0.015,
              S * 0.02,
              S * 0.1,
              '#6f777f',
              '#5d6670',
              0
            );
          for (const q of [0.04, 0.12])
            seg(
              c,
              P(px + bw * q, py + bd * 0.09, S * 0.14),
              P(px + bw * q, py + bd * 0.09, S * 0.24),
              '#d9dde1',
              lw
            );
        });
      }
    D.add(X(0.5), Y(0.5), () => {
      for (const a of [0.06, 0.94])
        for (const b of [0.08, 0.92]) seg(c, P(X(a), Y(b), 0), P(X(a), Y(b), S * 0.35), '#9aa3ab', lw);
      seg(c, P(X(0.06), Y(0.08), S * 0.35), P(X(0.94), Y(0.08), S * 0.35), '#9aa3ab', lw);
      seg(c, P(X(0.06), Y(0.92), S * 0.35), P(X(0.94), Y(0.92), S * 0.35), '#9aa3ab', lw);
    });
  }
  D.run();
}
