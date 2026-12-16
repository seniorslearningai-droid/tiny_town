function drawAerospaceCampus({ c, W, H, S, t, wl, ac, D, X, Y, m, h0 }) {
  /* aerospace and drone works: a big hangar with open doors and a drone inside, a test apron with markings, a landing pad, a control tower, antenna mast and drones flying circuits */
  const hh2 = h0 * 0.8;
  D.add(X(0.38), Y(0.34), () => {
    box3(c, X(0.06), Y(0.08), W * 0.64, H * 0.5, 0, hh2, wl, shade(wl, -0.08), 1);
    gable(c, X(0.06), Y(0.08), W * 0.64, H * 0.5, hh2, h0 * 0.5, '#3d6fb0', '#2f5a90', wl);
    faceDo(c, X(0.06), Y(0.08), W * 0.64, H * 0.5, () => {
      const fy = Y(0.58);
      c.fillStyle = '#2b2f36';
      c.fillRect(X(0.16), fy - hh2 * 0.85, W * 0.44, hh2 * 0.85);
      c.fillStyle = '#dfe3e8';
      c.fillRect(X(0.3), fy - hh2 * 0.35, W * 0.16, hh2 * 0.1);
      c.fillRect(X(0.36), fy - hh2 * 0.45, W * 0.04, hh2 * 0.3);
      c.fillStyle = ac;
      c.fillRect(X(0.06), fy - hh2 * 0.98, W * 0.64, Math.max(1, S * 0.03));
    });
    for (let k = 0; k < 4; k++)
      box3(
        c,
        X(0.12 + k * 0.15),
        Y(0.15),
        W * 0.05,
        H * 0.05,
        hh2 + h0 * 0.35,
        S * 0.04,
        '#c9ced3',
        '#9aa3ab',
        0
      );
  }); // hangar with open doors, a craft inside and roof vents
  Rc(c, X(0.06), Y(0.64), W * 0.64, H * 0.3, '#9aa0a6');
  for (let q = 0; q < 4; q++)
    Rc(c, X(0.1 + q * 0.15), Y(0.78), W * 0.08, Math.max(0.6, S * 0.015), '#f5c518');
  Rc(c, X(0.06), Y(0.64), W * 0.64, Math.max(0.6, S * 0.015), '#f5c518');
  for (let k = 0; k < 3; k++) {
    const px = X(0.14 + k * 0.2),
      py = Y(0.86);
    D.add(px, py, () => {
      box3(c, px - S * 0.06, py - S * 0.06, S * 0.12, S * 0.12, 0, S * 0.03, '#2f3a45', '#3a434d', 0);
      for (const [a2, b2] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        sdot(
          c,
          P(px + a2 * S * 0.07, py + b2 * S * 0.07, S * 0.04),
          Math.max(1, S * 0.03),
          'rgba(40,40,40,.5)'
        );
    });
  } // parked drones
  Ci(c, X(0.84), Y(0.78), m * 0.11, '#5d636a');
  Ci(c, X(0.84), Y(0.78), m * 0.08, '#f5c518');
  Ci(c, X(0.84), Y(0.78), m * 0.06, '#5d636a');
  for (let k = 0; k < 8; k++) {
    const an = (k / 8) * 6.283,
      px = X(0.84) + Math.cos(an) * m * 0.12,
      py = Y(0.78) + Math.sin(an) * m * 0.12;
    D.add(px, py, () =>
      sdot(c, P(px, py, S * 0.01), Math.max(1, S * 0.018), ((t * 4) | 0) % 8 === k ? '#ffffff' : '#3fb85c')
    );
  }
  for (let k = 0; k < 12; k++) {
    const px = X(0.07) + (W * 0.62 * k) / 11;
    D.add(px, Y(0.645), () =>
      sdot(
        c,
        P(px, Y(0.645), S * 0.01),
        Math.max(1, S * 0.016),
        ((t * 6) | 0) % 12 === k ? '#ffffff' : '#3d8bfd'
      )
    );
  }
  D.add(X(0.45), Y(0.74), () => {
    const px = X(0.45),
      py = Y(0.72);
    box3(c, px - S * 0.05, py - S * 0.04, S * 0.32, S * 0.08, S * 0.06, S * 0.07, '#f2f4f6', '#cfd5db', 0);
    box3(
      c,
      px + S * 0.18,
      py - S * 0.035,
      S * 0.07,
      S * 0.07,
      S * 0.13,
      S * 0.05,
      'rgba(120,190,225,.95)',
      'rgba(90,160,200,.95)',
      0
    );
    seg(
      c,
      P(px + S * 0.08, py - S * 0.25, S * 0.12),
      P(px + S * 0.08, py + S * 0.25, S * 0.12),
      '#f2f4f6',
      Math.max(1.5, S * 0.04)
    );
    seg(
      c,
      P(px - S * 0.04, py - S * 0.12, S * 0.13),
      P(px - S * 0.04, py + S * 0.12, S * 0.13),
      '#f2f4f6',
      Math.max(1, S * 0.03)
    );
    box3(c, px - S * 0.07, py - S * 0.005, S * 0.04, S * 0.01, S * 0.13, S * 0.1, ac, shade(ac, -0.2), 0);
    for (const [ox, oy] of [
      [0.08, -0.25],
      [0.08, 0.25],
      [-0.04, -0.12],
      [-0.04, 0.12],
    ]) {
      const p = P(px + S * ox, py + S * oy, S * 0.16);
      scr(c, () => {
        c.fillStyle = 'rgba(60,60,60,.35)';
        c.beginPath();
        c.ellipse(p[0], p[1], S * 0.07, S * 0.035, 0, 0, 7);
        c.fill();
        const an = t * 20;
        c.strokeStyle = '#2b2f36';
        c.lineWidth = Math.max(0.8, S * 0.012);
        c.beginPath();
        c.moveTo(p[0] - Math.cos(an) * S * 0.07, p[1] - Math.sin(an) * S * 0.035);
        c.lineTo(p[0] + Math.cos(an) * S * 0.07, p[1] + Math.sin(an) * S * 0.035);
        c.stroke();
      });
    }
    for (let k = 0; k < 3; k++) {
      const b = P(px + S * (-0.1 + k * 0.18), py + S * 0.16, 0);
      scr(c, () => {
        c.fillStyle = 'rgba(0,0,0,.18)';
        c.beginPath();
        c.ellipse(b[0], b[1], S * 0.03, S * 0.015, 0, 0, 7);
        c.fill();
        c.fillStyle = ['#f28c28', '#f28c28', '#ffffff'][k];
        c.fillRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.04, S * 0.08);
        c.fillStyle = '#e8b88a';
        c.beginPath();
        c.arc(b[0], b[1] - S * 0.12, S * 0.022, 0, 7);
        c.fill();
      });
    }
  });
  D.add(X(0.2), Y(0.72), () => {
    const px = X(0.12),
      py = Y(0.69);
    box3(c, px, py, S * 0.3, S * 0.1, S * 0.03, S * 0.1, '#e5484d', '#c0392b', 0);
    box3(c, px + S * 0.3, py, S * 0.09, S * 0.1, S * 0.03, S * 0.12, '#f2f4f6', '#cfd5db', 0);
    faceDo(c, px, py, S * 0.3, S * 0.1, () => {
      c.fillStyle = '#ffffff';
      c.fillRect(px + S * 0.04, py + S * 0.1 - S * 0.11, S * 0.22, S * 0.03);
    });
    for (const f of [0.15, 0.55, 0.9])
      cyl(c, px + S * 0.39 * f, py + S * 0.1, S * 0.025, S * 0.02, '#2b2f36', 0, 0);
  });
  {
    const u = (t * 0.05) % 1,
      tx2 = X(0.1) + W * 0.5 * (u < 0.5 ? u * 2 : 2 - u * 2);
    D.add(tx2, Y(0.92), () => {
      box3(c, tx2, Y(0.89), S * 0.12, S * 0.07, S * 0.02, S * 0.05, '#f5c518', '#d9a90f', 0);
      box3(
        c,
        tx2 + S * 0.02,
        Y(0.9),
        S * 0.05,
        S * 0.05,
        S * 0.07,
        S * 0.05,
        'rgba(120,190,225,.9)',
        '#d9a90f',
        0
      );
    });
  }
  D.add(X(0.74), Y(0.62), () => {
    const b = P(X(0.74), Y(0.62), S * 0.5);
    seg(c, P(X(0.74), Y(0.62), 0), b, '#9aa3ab', Math.max(0.8, S * 0.015));
    scr(c, () => {
      const wv = Math.sin(t * 4) * S * 0.015;
      for (let k = 0; k < 4; k++) {
        c.fillStyle = k % 2 ? '#ffffff' : '#f28c28';
        c.beginPath();
        c.moveTo(b[0] + k * S * 0.035, b[1] - S * 0.025 + k * S * 0.004);
        c.lineTo(b[0] + (k + 1) * S * 0.035, b[1] - S * 0.022 + (k + 1) * S * 0.004 + (wv * (k + 1)) / 4);
        c.lineTo(b[0] + (k + 1) * S * 0.035, b[1] + S * 0.022 - (k + 1) * S * 0.004 + (wv * (k + 1)) / 4);
        c.lineTo(b[0] + k * S * 0.035, b[1] + S * 0.025 - k * S * 0.004);
        c.fill();
      }
    });
  });
  D.add(X(0.85), Y(0.28), () => {
    box3(c, X(0.78), Y(0.12), W * 0.14, H * 0.14, 0, h0 * 1.6, '#e8ebee', '#cfd5db', 1);
    box3(
      c,
      X(0.76),
      Y(0.1),
      W * 0.18,
      H * 0.18,
      h0 * 1.6,
      S * 0.14,
      'rgba(170,220,240,.9)',
      'rgba(120,190,225,.9)',
      0
    );
    box3(c, X(0.76), Y(0.1), W * 0.18, H * 0.18, h0 * 1.6 + S * 0.14, S * 0.03, '#5d6670', '#3f4852', 0);
    seg(
      c,
      P(X(0.85), Y(0.19), h0 * 1.6 + S * 0.17),
      P(X(0.85), Y(0.19), h0 * 1.6 + S * 0.6),
      '#9aa3ab',
      Math.max(1, S * 0.025)
    );
    if (((t * 1.5) | 0) % 2) {
      const q = P(X(0.85), Y(0.19), h0 * 1.6 + S * 0.6);
      scr(c, () => {
        c.fillStyle = '#e5484d';
        c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
      });
    }
  }); // control tower with a blinking mast
  for (let q = 0; q < 4; q++) {
    const an = t * 0.7 + q * 1.57,
      px = X(0.5 + 0.32 * Math.cos(an)),
      py = Y(0.6 + 0.3 * Math.sin(an)),
      dz = S * (0.6 + 0.15 * Math.sin(t * 2.3 + q * 2));
    D.add(px, py, () => {
      box3(c, px - S * 0.04, py - S * 0.04, S * 0.08, S * 0.08, dz, S * 0.025, '#2f3a45', '#3a434d', 0);
      const p = P(px, py, dz + S * 0.03);
      scr(c, () => {
        c.fillStyle = 'rgba(60,60,60,.35)';
        for (const [a2, b2] of [
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ]) {
          c.beginPath();
          c.arc(p[0] + a2 * S * 0.06, p[1] + b2 * S * 0.03, Math.max(1, S * 0.035), 0, 7);
          c.fill();
        }
        c.fillStyle = ((t * 3) | 0) % 2 ? '#3fb85c' : '#e5484d';
        c.fillRect(p[0] - 1, p[1] - 1, 2, 2);
      });
    });
  }
}
function drawBatteryPlantCampus({ c, W, H, S, l, t, gl, wl, ac, rf, lw2, D, X, Y, h0 }) {
  /* battery and solar plant: assembly hall with a panelled roof, loading docks and office, battery container yard, substation with transformers, tilted solar field, two wind turbines */
  const hf = h0 * 0.6,
    pv = '#2b4c86',
    pvl = '#9cc3ff';
  Rc(c, X(0.04), Y(0.42), W * 0.92, H * 0.05, '#a9afb5');
  Rc(c, X(0.72), Y(0.42), W * 0.05, H * 0.54, '#a9afb5'); // service roads
  D.add(X(0.36), Y(0.22), () => {
    box3(c, X(0.05), Y(0.06), W * 0.6, H * 0.3, 0, hf, '#d6dade', wl, 1);
    faceDo(c, X(0.05), Y(0.06), W * 0.6, H * 0.3, () => {
      const fy = Y(0.06) + H * 0.3;
      c.fillStyle = ac;
      c.fillRect(X(0.05), fy - hf * 0.9, W * 0.6, Math.max(1, S * 0.03));
      for (let q = 0; q < 4; q++) {
        c.fillStyle = '#5d6670';
        c.fillRect(X(0.1 + q * 0.13), fy - hf * 0.55, W * 0.08, hf * 0.55);
        c.fillStyle = 'rgba(255,255,255,.25)';
        c.fillRect(X(0.1 + q * 0.13), fy - hf * 0.55, W * 0.08, Math.max(0.6, S * 0.01));
      }
    });
    setM(c, roofM(hf));
    const nr = Math.max(3, Math.round((H * 0.26) / (S * 0.14))),
      nc = Math.max(4, Math.round((W * 0.56) / (S * 0.2)));
    for (let r = 0; r < nr; r++)
      for (let q = 0; q < nc; q++) {
        c.fillStyle = pv;
        c.fillRect(
          X(0.07) + (W * 0.56 * q) / nc + S * 0.01,
          Y(0.08) + (H * 0.26 * r) / nr + S * 0.01,
          (W * 0.56) / nc - S * 0.02,
          (H * 0.26) / nr - S * 0.03
        );
        c.fillStyle = pvl;
        c.fillRect(
          X(0.07) + (W * 0.56 * q) / nc + S * 0.01,
          Y(0.08) + (H * 0.26 * r) / nr + S * 0.01,
          (W * 0.56) / nc - S * 0.02,
          Math.max(0.5, S * 0.012)
        );
      }
    CURM = null;
    for (let q = 0; q < 3; q++)
      box3(c, X(0.1 + q * 0.2), Y(0.31), W * 0.06, H * 0.03, hf, S * 0.06, '#c9ced3', '#9aa3ab', 0);
  }); // hall with solar roof, dock doors, roof vents
  D.add(X(0.82), Y(0.18), () => {
    box3(c, X(0.7), Y(0.06), W * 0.25, H * 0.24, 0, h0 * 1.2, rf, gl, 1);
    owins(c, X(0.7), Y(0.06), W * 0.25, H * 0.24, 0, h0 * 1.2, 1, shade(gl, -0.18));
    box3(c, X(0.73), Y(0.09), W * 0.19, H * 0.18, h0 * 1.2, S * 0.02, '#7fcf5f', '#5fae4a', 0);
  }); // office with green roof
  for (let q = 0; q < 2; q++)
    D.add(X(0.2 + q * 0.25), Y(0.39), () =>
      truck(c, X(0.12 + q * 0.25), Y(0.37), S, ['#e5484d', '#3f7fd0'][q], 0)
    ); // lorries at the docks
  const nb = Math.max(3, Math.round((W * 0.3) / (S * 0.22)));
  for (let r = 0; r < 2; r++)
    for (let q = 0; q < nb; q++)
      D.add(X(0.06) + (W * 0.3 * (q + 0.5)) / nb, Y(0.56 + r * 0.1), () => {
        const bx = X(0.06) + (W * 0.3 * q) / nb + S * 0.02,
          by = Y(0.52 + r * 0.1),
          bw = (W * 0.3) / nb - S * 0.04,
          bd = H * 0.07;
        box3(c, bx, by, bw, bd, 0, S * 0.14, '#f4f6f8', '#dfe4e8', 1);
        faceDo(c, bx, by, bw, bd, () => {
          c.fillStyle = '#9aa3ab';
          for (let v = 1; v < 4; v++)
            c.fillRect(bx + (bw * v) / 4, by + bd - S * 0.12, Math.max(0.5, S * 0.01), S * 0.09);
          c.fillStyle = (t * 2 + q + r) % 2 < 1.6 ? '#5fd36a' : '#2f7a30';
          c.fillRect(bx + bw * 0.08, by + bd - S * 0.12, S * 0.025, S * 0.025);
        });
        box3(
          c,
          bx + bw * 0.3,
          by + bd * 0.3,
          bw * 0.4,
          bd * 0.4,
          S * 0.14,
          S * 0.03,
          '#9aa3ab',
          '#6f777f',
          0
        );
      }); // battery containers with status lights
  Rc(c, X(0.4), Y(0.51), W * 0.3, H * 0.2, '#b8bcb4');
  D.add(X(0.55), Y(0.61), () => {
    for (let q = 0; q < 2; q++) {
      box3(c, X(0.43 + q * 0.13), Y(0.54), W * 0.09, H * 0.09, 0, S * 0.16, '#7d8a94', '#5d6670', 1);
      for (let k = 0; k < 3; k++)
        seg(
          c,
          P(X(0.45 + q * 0.13 + k * 0.025), Y(0.58), S * 0.16),
          P(X(0.45 + q * 0.13 + k * 0.025), Y(0.58), S * 0.26),
          '#c9a227',
          lw2
        );
    }
    const px = X(0.66),
      py = Y(0.6),
      hz = S * 0.75;
    seg(c, P(px - S * 0.05, py, 0), P(px, py, hz), '#8a939c', lw2);
    seg(c, P(px + S * 0.05, py, 0), P(px, py, hz), '#8a939c', lw2);
    seg(c, P(px - S * 0.12, py, hz * 0.85), P(px + S * 0.12, py, hz * 0.85), '#8a939c', lw2);
    seg(c, P(px - S * 0.08, py, hz * 0.65), P(px + S * 0.08, py, hz * 0.65), '#8a939c', lw2);
    for (const v of [-0.12, 0.12])
      seg(
        c,
        P(px + S * v, py, hz * 0.85),
        P(X(0.98), Y(0.6) + S * v, hz * 0.75),
        'rgba(60,60,60,.5)',
        Math.max(0.5, lw2 * 0.5)
      );
    seg(c, P(X(0.4), Y(0.51), S * 0.1), P(X(0.7), Y(0.51), S * 0.1), '#9aa3ab', lw2 * 0.8);
    seg(c, P(X(0.4), Y(0.71), S * 0.1), P(X(0.7), Y(0.71), S * 0.1), '#9aa3ab', lw2 * 0.8);
  }); // substation: transformers, insulators, pylon, fence
  for (let r = 0; r < 2; r++)
    for (let q = 0; q < 3; q++)
      D.add(X(0.13 + q * 0.2), Y(0.82 + r * 0.08), () => {
        const bx = X(0.05 + q * 0.2),
          by = Y(0.78 + r * 0.08),
          bw = W * 0.18,
          bd = H * 0.05,
          z0 = S * 0.04,
          z1 = S * 0.11;
        seg(c, P(bx + bw * 0.15, by + bd, 0), P(bx + bw * 0.15, by + bd, z0), '#5d6670', lw2 * 0.7);
        seg(c, P(bx + bw * 0.85, by + bd, 0), P(bx + bw * 0.85, by + bd, z0), '#5d6670', lw2 * 0.7);
        const p = [P(bx, by + bd, z0), P(bx + bw, by + bd, z0), P(bx + bw, by, z1), P(bx, by, z1)];
        c.fillStyle = pv;
        c.beginPath();
        p.forEach((v, j) => (j ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])));
        c.fill();
        c.strokeStyle = pvl;
        c.lineWidth = Math.max(0.5, lw2 * 0.5);
        for (let v = 1; v < 5; v++) {
          const u = v / 5,
            s0 = P(bx + bw * u, by + bd, z0),
            s1 = P(bx + bw * u, by, z1);
          c.beginPath();
          c.moveTo(s0[0], s0[1]);
          c.lineTo(s1[0], s1[1]);
          c.stroke();
        }
        c.beginPath();
        c.moveTo(p[3][0], p[3][1]);
        c.lineTo(p[2][0], p[2][1]);
        c.stroke();
      }); // tilted solar panels on legs
  for (const [fx, fy, hk, ph] of [
    [0.86, 0.74, 1, 0],
    [0.86, 0.92, 0.8, 1.3],
  ])
    D.add(X(fx), Y(fy), () => {
      const hz = S * (1.6 + l * 0.15) * hk,
        q = P(X(fx), Y(fy), hz);
      cyl(c, X(fx), Y(fy), S * 0.07, S * 0.05, '#c9ced3');
      seg(c, P(X(fx), Y(fy), 0), q, '#eef1f4', Math.max(1.5, S * 0.05));
      scr(c, () => {
        c.fillStyle = '#e6e9ec';
        c.fillRect(q[0] - S * 0.04, q[1] - S * 0.03, S * 0.1, S * 0.05);
        c.strokeStyle = '#f4f6f8';
        c.lineWidth = Math.max(1.2, S * 0.035);
        for (let b2 = 0; b2 < 3; b2++) {
          const an = t * 2 + ph + b2 * 2.094;
          c.beginPath();
          c.moveTo(q[0], q[1]);
          c.lineTo(q[0] + Math.cos(an) * S * 0.6 * hk, q[1] + Math.sin(an) * S * 0.6 * hk);
          c.stroke();
        }
        c.fillStyle = '#c9d2da';
        c.beginPath();
        c.arc(q[0], q[1], Math.max(1.5, S * 0.05), 0, 7);
        c.fill();
        if (((t * 1.2) | 0) % 2) {
          c.fillStyle = '#e5484d';
          c.beginPath();
          c.arc(q[0] + S * 0.05, q[1] - S * 0.04, Math.max(1, S * 0.02), 0, 7);
          c.fill();
        }
      });
    });
}
function drawStudioCampus({ c, a, W, H, S, t, D, X, Y, h0 }) {
  /* media and games studio: bright cube pavilions of different heights, some with a cube stacked on top, round a plaza */
  Rc(c, X(0.04), Y(0.04), W * 0.92, H * 0.92, '#e4e1da');
  const CC = ['#e5484d', '#f5c518', '#3d8bfd', '#3fb85c', '#7a5cd6', '#f08a24', '#1fb5b0'];
  for (let q = 0; q < 6; q++) {
    const fx = 0.07 + (q % 3) * 0.3,
      fy = 0.08 + ((q / 3) | 0) * 0.46,
      fw = 0.24,
      fd = 0.32,
      col = CC[(hh(a, 250 + q) * CC.length) | 0],
      col2 = CC[(hh(a, 280 + q) * CC.length) | 0],
      hq = h0 * (0.5 + hh(a, 260 + q) * 1.3);
    D.add(X(fx + fw / 2), Y(fy + fd / 2), () => {
      box3(c, X(fx), Y(fy), W * fw, H * fd, 0, hq, shade(col, 0.2), col, 1);
      owins(c, X(fx), Y(fy), W * fw, H * fd, 0, hq, 1, '#dff0fb');
      if (hh(a, 270 + q) < 0.5) {
        box3(
          c,
          X(fx + 0.03),
          Y(fy + 0.06),
          W * fw * 0.85,
          H * fd * 0.7,
          hq,
          h0 * 0.45,
          shade(col2, 0.2),
          col2,
          0
        );
        owins(c, X(fx + 0.03), Y(fy + 0.06), W * fw * 0.85, H * fd * 0.7, hq, h0 * 0.45, 1, '#dff0fb');
      }
    });
  }
  for (const [fx, fy] of [
    [0.5, 0.45],
    [0.2, 0.46],
    [0.8, 0.46],
  ])
    D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.09));
  D.add(X(0.95), Y(0.46), () => {
    const px = X(0.95),
      py = Y(0.46),
      hz = h0 * 1.4;
    seg(c, P(px, py - S * 0.1, 0), P(px, py - S * 0.1, hz), '#5d6670', Math.max(1, S * 0.03));
    seg(c, P(px, py + S * 0.1, 0), P(px, py + S * 0.1, hz), '#5d6670', Math.max(1, S * 0.03));
    const p0 = P(px, py - S * 0.3, hz),
      p1 = P(px, py + S * 0.3, hz),
      p2 = P(px, py + S * 0.3, hz + S * 0.4),
      p3 = P(px, py - S * 0.3, hz + S * 0.4),
      hue = (t * 40) % 360;
    scr(c, () => {
      c.fillStyle = '#1f232a';
      c.beginPath();
      [p0, p1, p2, p3].forEach((v, j) => (j ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])));
      c.fill();
      const g = c.createLinearGradient(p0[0], p0[1], p2[0], p2[1]);
      g.addColorStop(0, 'hsl(' + hue + ',80%,60%)');
      g.addColorStop(1, 'hsl(' + ((hue + 120) % 360) + ',80%,55%)');
      c.fillStyle = g;
      const k2 = 0.1;
      c.beginPath();
      c.moveTo(p0[0] + (p1[0] - p0[0]) * k2, p0[1] + (p3[1] - p0[1]) * k2 + (p1[1] - p0[1]) * k2);
      c.lineTo(p1[0] - (p1[0] - p0[0]) * k2, p1[1] + (p2[1] - p1[1]) * k2 - (p1[1] - p0[1]) * k2);
      c.lineTo(p2[0] - (p1[0] - p0[0]) * k2, p2[1] - (p2[1] - p1[1]) * k2 - (p1[1] - p0[1]) * k2);
      c.lineTo(p3[0] + (p1[0] - p0[0]) * k2, p3[1] - (p2[1] - p1[1]) * k2 + (p1[1] - p0[1]) * k2);
      c.fill();
    });
  }); // giant video wall with shifting colours
  for (let q = 0; q < 6; q++)
    if (hh(a, 290 + q) < 0.45) {
      const fx = 0.07 + (q % 3) * 0.3 + 0.08,
        fy = 0.08 + ((q / 3) | 0) * 0.46 + 0.1,
        hq = h0 * (0.5 + hh(a, 260 + q) * 1.3) + (hh(a, 270 + q) < 0.5 ? h0 * 0.45 : 0);
      D.add(X(fx + 0.1), Y(fy + 0.2), () => {
        const p = P(X(fx), Y(fy), hq + S * 0.08);
        seg(c, P(X(fx), Y(fy), hq), P(X(fx), Y(fy), hq + S * 0.08), '#9aa3ab', Math.max(0.8, S * 0.02));
        scr(c, () => {
          c.fillStyle = '#eef1f4';
          c.strokeStyle = '#9aa3ab';
          c.lineWidth = Math.max(0.6, S * 0.012);
          c.beginPath();
          c.ellipse(p[0], p[1] - S * 0.04, S * 0.1, S * 0.06, -0.5, 0, 7);
          c.fill();
          c.stroke();
        });
      });
    } // rooftop satellite dishes
  for (let q = 0; q < 6; q++)
    if (hh(a, 300 + q) < 0.5) {
      const fx = 0.07 + (q % 3) * 0.3,
        fy = 0.08 + ((q / 3) | 0) * 0.46;
      D.add(X(fx + 0.12), Y(fy + 0.33), () =>
        faceDo(c, X(fx), Y(fy), W * 0.24, H * 0.32, () => {
          c.fillStyle = 'rgba(255,255,255,.9)';
          c.fillRect(X(fx) + W * 0.04, Y(fy) + H * 0.32 - h0 * 0.42, W * 0.16, h0 * 0.08);
        })
      );
    }
}
function drawRocketWorksCampus({ c, W, H, S, t, gl, rf, D, X, Y, m, h0 }) {
  /* rocket works: a tall vehicle assembly hall with a huge door, a rocket on a test stand with a service tower, fuel spheres and a mission-control block */
  lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#d6d0c4');
  const hv = h0 * 2.4;
  D.add(X(0.28), Y(0.35), () => {
    box3(c, X(0.06), Y(0.08), W * 0.42, H * 0.5, 0, hv, '#eef1f4', '#cfd6dc', 1);
    faceDo(c, X(0.06), Y(0.08), W * 0.42, H * 0.5, () => {
      const fy = Y(0.58);
      c.fillStyle = '#8a949e';
      c.fillRect(X(0.16), fy - hv * 0.85, W * 0.2, hv * 0.85);
      c.fillStyle = '#3d8bfd';
      c.fillRect(X(0.06), fy - hv, W * 0.42, hv * 0.06);
      c.fillStyle = '#e5484d';
      c.fillRect(X(0.08), fy - hv * 0.95, W * 0.1, hv * 0.06);
    });
    for (let k = 0; k < 3; k++)
      box3(c, X(0.12 + k * 0.12), Y(0.2), W * 0.06, H * 0.06, hv, S * 0.06, '#aab4be', '#8a949e', 0);
  });
  D.add(X(0.76), Y(0.3), () => {
    const cx = X(0.76),
      cy = Y(0.3),
      rh = h0 * 3.4;
    box3(c, cx - W * 0.1, cy - H * 0.1, W * 0.2, H * 0.2, 0, S * 0.08, '#9aa0a8', '#7d868f', 0);
    for (let k = 0; k < 6; k++) {
      const z = S * 0.08 + (k * rh) / 6;
      box3(c, cx + W * 0.05, cy - H * 0.04, W * 0.04, H * 0.08, z, rh / 6, 'rgba(0,0,0,0)', '#e5484d', 0);
    }
    cyl(c, cx, cy, W * 0.04, rh, '#f6f6f6', 0, S * 0.08);
    cyl(c, cx, cy, W * 0.04, S * 0.25, '#2b2f36', 1, rh + S * 0.08);
    for (const d2 of [-1, 1]) cyl(c, cx + d2 * W * 0.055, cy, W * 0.022, rh * 0.45, '#f6f6f6', 1, S * 0.08);
    if ((t * 0.15) % 1 < 0.25) {
      const p = P(cx, cy, S * 0.05);
      scr(c, () => {
        const g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], S * 0.6);
        g.addColorStop(0, 'rgba(255,240,180,.95)');
        g.addColorStop(0.4, 'rgba(255,150,60,.7)');
        g.addColorStop(1, 'rgba(200,200,200,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(p[0], p[1], S * 0.6, 0, 7);
        c.fill();
      });
    }
  });
  for (const [fx, fy] of [
    [0.62, 0.66],
    [0.78, 0.7],
  ])
    D.add(X(fx), Y(fy), () => {
      for (let k = 0; k < 4; k++)
        seg(
          c,
          P(X(fx) + Math.cos(k * 1.57) * m * 0.06, Y(fy) + Math.sin(k * 1.57) * m * 0.06, 0),
          P(X(fx) + Math.cos(k * 1.57) * m * 0.06, Y(fy) + Math.sin(k * 1.57) * m * 0.06, S * 0.2),
          '#9aa3ab',
          Math.max(1, S * 0.025)
        );
      cyl(c, X(fx), Y(fy), m * 0.08, m * 0.13, '#f2f2f2', 1, S * 0.16);
    });
  D.add(X(0.25), Y(0.82), () => {
    box3(c, X(0.08), Y(0.7), W * 0.34, H * 0.2, 0, h0 * 0.8, rf, gl, 1);
    owins(c, X(0.08), Y(0.7), W * 0.34, H * 0.2, 0, h0 * 0.8, 1, shade(gl, -0.2));
    for (let k = 0; k < 2; k++) {
      cyl(c, X(0.15 + k * 0.14), Y(0.78), S * 0.1, S * 0.04, '#e8eef2', 0, h0 * 0.8);
      cyl(c, X(0.15 + k * 0.14), Y(0.78), S * 0.08, S * 0.04, '#dfe6ec', 1, h0 * 0.8 + S * 0.04);
    }
  });
  D.add(X(0.5), Y(0.92), () => truck(c, X(0.45), Y(0.88), S, '#f5c518', 0));
}
function drawVerticalFarmCampus({ c, a, x, y, W, H, S, t, D, X, Y, m, h0 }) {
  /* vertical farm: a glass growing tower with green floors, rooftop wind turbines, a packing shed, rainwater tanks and delivery vans */
  lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#cfe3b8');
  const ht = h0 * 3;
  if (showCloseDetail() && Math.min(W, H) >= S * 2) farmPlaza(c, D, x, y, W, H, S, t);
  D.add(X(0.35), Y(0.35), () => {
    const n = 8,
      fh = ht / n;
    for (let k = 0; k < n; k++) {
      box3(c, X(0.12), Y(0.12), W * 0.46, H * 0.46, k * fh, fh * 0.15, '#e6eaee', '#cfd6dc', 0);
      box3(
        c,
        X(0.13),
        Y(0.13),
        W * 0.44,
        H * 0.44,
        k * fh + fh * 0.15,
        fh * 0.85,
        'rgba(150,215,120,.9)',
        'rgba(110,190,90,.85)',
        0
      );
      faceDo(c, X(0.13), Y(0.13), W * 0.44, H * 0.44, () => {
        const fy0 = Y(0.57) - k * fh,
          cr = ['#4fae3a', '#e5484d', '#f5c518', '#2f7a4a', '#8ad06a'][(k + a) % 5];
        c.fillStyle = 'rgba(200,120,255,.45)';
        c.fillRect(X(0.13), fy0 - fh * 0.98, W * 0.44, fh * 0.08);
        for (let r = 0; r < 2; r++) {
          c.fillStyle = '#8a6a4a';
          c.fillRect(X(0.13), fy0 - fh * (0.18 + r * 0.34), W * 0.44, fh * 0.05);
          c.fillStyle = cr;
          const nq = Math.max(6, Math.round((W * 0.44) / (S * 0.035)));
          for (let q = 0; q < nq; q++) {
            c.beginPath();
            c.arc(X(0.13) + (W * 0.44 * (q + 0.5)) / nq, fy0 - fh * (0.23 + r * 0.34), fh * 0.07, 0, 7);
            c.fill();
          }
        }
        c.fillStyle = 'rgba(255,255,255,.55)';
        for (let q = 1; q < 6; q++)
          c.fillRect(X(0.13) + (W * 0.44 * q) / 6, fy0 - fh * 0.85, Math.max(0.5, S * 0.008), fh * 0.85);
        if (hh(a + k, 740) < 0.5) {
          const wx = X(0.13) + W * 0.44 * (0.2 + 0.6 * ((t * 0.05 + hh(a + k, 741)) % 1));
          c.fillStyle = '#ffffff';
          c.fillRect(wx, fy0 - fh * 0.7, S * 0.03, fh * 0.45);
          c.fillStyle = '#e8b88a';
          c.beginPath();
          c.arc(wx + S * 0.015, fy0 - fh * 0.76, S * 0.018, 0, 7);
          c.fill();
        }
      });
    }
    box3(c, X(0.58), Y(0.2), W * 0.06, H * 0.08, 0, ht, 'rgba(200,235,250,.75)', 'rgba(150,205,235,.8)', 0);
    {
      const lz = ht * (0.5 + 0.45 * Math.sin(t * 0.4));
      box3(c, X(0.585), Y(0.21), W * 0.05, H * 0.06, lz, S * 0.08, '#f5c518', '#d9a90f', 0);
    }
    box3(c, X(0.12), Y(0.12), W * 0.46, H * 0.46, ht, S * 0.03, '#e6eaee', '#cfd6dc', 0);
    const rz = ht + S * 0.03;
    if (showCloseDetail()) surfaceFinish(c, X(0.12), Y(0.12), W * 0.46, H * 0.46, rz, 'stone');
    for (let r = 0; r < 3; r++) {
      box3(c, X(0.15), Y(0.36 + r * 0.07), W * 0.18, H * 0.04, rz, S * 0.04, '#5fae4a', '#8a6a4a', 0);
      if (showCloseDetail())
        for (let j = 0; j < 7; j++)
          sdot(
            c,
            P(X(0.165 + j * 0.025), Y(0.38 + r * 0.07), rz + 0.06 * S),
            S * 0.043,
            (j + r) % 2 ? '#346f3e' : '#a9d96a'
          );
    }
    box3(
      c,
      X(0.34),
      Y(0.3),
      W * 0.2,
      H * 0.24,
      rz,
      S * 0.2,
      'rgba(220,245,255,.55)',
      'rgba(170,220,240,.7)',
      0
    );
    {
      const g0 = P(X(0.34), Y(0.3), rz + S * 0.2),
        g1 = P(X(0.54), Y(0.3), rz + S * 0.2),
        g2 = P(X(0.54), Y(0.54), rz + S * 0.2),
        g3 = P(X(0.34), Y(0.54), rz + S * 0.2);
      scr(c, () => {
        c.strokeStyle = 'rgba(255,255,255,.9)';
        c.lineWidth = Math.max(0.6, S * 0.01);
        c.beginPath();
        c.moveTo(g0[0], g0[1]);
        c.lineTo(g1[0], g1[1]);
        c.lineTo(g2[0], g2[1]);
        c.lineTo(g3[0], g3[1]);
        c.closePath();
        c.stroke();
      });
      for (let q = 0; q < 4; q++)
        sdot(c, P(X(0.37 + q * 0.045), Y(0.44), rz + S * 0.06), Math.max(1, S * 0.03), '#4fae3a');
    }
    for (const [fx, fy] of [
      [0.2, 0.2],
      [0.5, 0.48],
    ]) {
      const p0 = P(X(fx), Y(fy), ht),
        p1 = P(X(fx), Y(fy), ht + S * 0.7);
      seg(c, p0, p1, '#ffffff', Math.max(1.2, S * 0.035));
      scr(c, () => {
        c.fillStyle = '#e6eaee';
        c.fillRect(p1[0] - S * 0.05, p1[1] - S * 0.03, S * 0.1, S * 0.06);
        c.strokeStyle = '#ffffff';
        c.lineWidth = Math.max(1.2, S * 0.03);
        for (let q = 0; q < 3; q++) {
          const an = t * 3 + fx * 9 + q * 2.09;
          c.beginPath();
          c.moveTo(p1[0], p1[1]);
          c.lineTo(p1[0] + Math.cos(an) * S * 0.3, p1[1] + Math.sin(an) * S * 0.3);
          c.stroke();
        }
        c.fillStyle = '#e5484d';
        c.beginPath();
        c.arc(p1[0], p1[1], Math.max(1, S * 0.025), 0, 7);
        c.fill();
      });
    }
  });
  D.add(X(0.78), Y(0.3), () => {
    box3(c, X(0.66), Y(0.12), W * 0.28, H * 0.36, 0, h0 * 0.6, '#d8d2c4', '#3fb85c', 1);
    doors(c, X(0.66), Y(0.12), W * 0.28, H * 0.36, h0 * 0.6, 2, '#5d6670');
  });
  for (let k = 0; k < 3; k++)
    D.add(X(0.72 + k * 0.08), Y(0.62), () =>
      cyl(c, X(0.72 + k * 0.08), Y(0.62), m * 0.035, S * 0.3, '#5fa8d3', 1)
    );
  for (let k = 0; k < 3; k++)
    D.add(X(0.2 + k * 0.2), Y(0.82), () =>
      miniCar(c, X(0.14 + k * 0.2), Y(0.78), S * 0.22, S * 0.12, '#ffffff', 0)
    );
  for (const fx of [0.08, 0.92]) D.add(X(fx), Y(0.92), () => treeAt(c, X(fx), Y(0.92), S * 0.12));
  D.add(X(0.75), Y(0.82), () => {
    box3(c, X(0.66), Y(0.76), W * 0.16, H * 0.08, 0, S * 0.14, '#f2e2c4', '#c9a27a', 0);
    box3(c, X(0.65), Y(0.75), W * 0.18, H * 0.1, S * 0.14, S * 0.02, '#3fb85c', '#2f8f45', 0);
    for (let q = 0; q < 4; q++)
      box3(c, X(0.66) + q * S * 0.09, Y(0.86), S * 0.07, S * 0.05, 0, S * 0.05, '#c9a27a', '#a8845c', 0);
  });
  for (let q = 0; q < 4; q++)
    D.add(X(0.66) + q * S * 0.09, Y(0.87), () =>
      sdot(
        c,
        P(X(0.66) + q * S * 0.09 + S * 0.035, Y(0.86) + S * 0.025, S * 0.06),
        Math.max(1, S * 0.03),
        ['#e5484d', '#4fae3a', '#f28c28', '#f5c518'][q]
      )
    );
}
function drawFusionLabCampus({ c, W, H, S, t, gl, rf, D, X, Y, m, h0 }) {
  /* fusion research lab: a ring-shaped reactor hall with a glowing torus, cooling towers, a magnet test building, power lines and a visitor centre */
  lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#d9dde2');
  const hr = h0 * 1.1;
  D.add(X(0.38), Y(0.38), () => {
    cyl(c, X(0.38), Y(0.38), m * 0.3, hr, '#eef1f4');
    cyl(c, X(0.38), Y(0.38), m * 0.3, m * 0.12, '#cfd6dc', 1, hr);
    const p = P(X(0.38), Y(0.38), hr + m * 0.13);
    scr(c, () => {
      const k = 0.6 + 0.4 * Math.sin(t * 2);
      c.strokeStyle = 'rgba(180,120,255,' + k + ')';
      c.lineWidth = Math.max(2, S * 0.07);
      c.beginPath();
      c.ellipse(p[0], p[1], m * 0.14 * VG[0] * 1.2 + S * 0.15, m * 0.07 + S * 0.06, 0, 0, 7);
      c.stroke();
      c.strokeStyle = 'rgba(255,255,255,' + k * 0.8 + ')';
      c.lineWidth = Math.max(1, S * 0.025);
      c.stroke();
    });
  });
  for (const [fx, fy] of [
    [0.8, 0.2],
    [0.82, 0.5],
  ])
    D.add(X(fx), Y(fy), () => {
      cyl(c, X(fx), Y(fy), m * 0.09, h0 * 1.3, '#cfd6dc');
      const q = P(X(fx), Y(fy), h0 * 1.4);
      scr(c, () => smoke(c, q[0], q[1], S, t + fx * 7, '#ffffff', 0.9));
    });
  D.add(X(0.3), Y(0.85), () => {
    box3(c, X(0.06), Y(0.75), W * 0.5, H * 0.18, 0, h0 * 0.6, rf, gl, 1);
    owins(c, X(0.06), Y(0.75), W * 0.5, H * 0.18, 0, h0 * 0.6, 1, shade(gl, -0.2));
    box3(c, X(0.06), Y(0.75), W * 0.5, H * 0.18, h0 * 0.6, S * 0.03, '#7fcf5f', '#5fae4a', 0);
  });
  D.add(X(0.8), Y(0.82), () => {
    box3(c, X(0.66), Y(0.7), W * 0.28, H * 0.24, 0, h0 * 0.9, '#8a949e', '#5d6670', 1);
    for (let k = 0; k < 3; k++) cyl(c, X(0.7 + k * 0.08), Y(0.8), S * 0.05, S * 0.15, '#b87333', 0, h0 * 0.9);
  });
  for (let k = 0; k < 3; k++) {
    const fx = 0.62 + k * 0.12;
    D.add(X(fx), Y(0.6), () => {
      seg(c, P(X(fx), Y(0.6), 0), P(X(fx), Y(0.6), h0 * 1.2), '#8a939c', Math.max(1, S * 0.03));
      seg(
        c,
        P(X(fx) - S * 0.12, Y(0.6), h0 * 1.15),
        P(X(fx) + S * 0.12, Y(0.6), h0 * 1.15),
        '#8a939c',
        Math.max(1, S * 0.025)
      );
    });
  }
}
function drawTurbineWorksCampus({ c, W, H, S, t, wl, ac, D, X, Y, m, h0 }) {
  /* wind turbine works: a long blade hall, giant blades on trailers, finished nacelles, towers lying in the yard and a test turbine turning */
  lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#d6d0c4');
  const hb = h0 * 1.2;
  D.add(X(0.5), Y(0.2), () => {
    box3(c, X(0.05), Y(0.06), W * 0.9, H * 0.28, 0, hb, '#eef1f4', wl, 1);
    doors(c, X(0.05), Y(0.06), W * 0.9, H * 0.28, hb, 4, '#5d6670');
    faceDo(c, X(0.05), Y(0.06), W * 0.9, H * 0.28, () => {
      c.fillStyle = ac;
      c.fillRect(X(0.1), Y(0.34) - hb * 0.95, W * 0.3, hb * 0.15);
    });
    box3(c, X(0.05), Y(0.06), W * 0.9, H * 0.28, hb, S * 0.01, '#2a3b52', '#2a3b52', 0);
  });
  {
    const u = (t * 0.03) % 1,
      gx = X(0.1) + W * 0.5 * (u < 0.5 ? u * 2 : 2 - u * 2);
    D.add(gx, Y(0.76), () => {
      for (const gy of [0.42, 0.74]) {
        seg(c, P(gx, Y(gy), 0), P(gx, Y(gy), S * 0.55), '#f5c518', Math.max(1.5, S * 0.04));
        seg(
          c,
          P(gx + S * 0.15, Y(gy), 0),
          P(gx + S * 0.15, Y(gy), S * 0.55),
          '#f5c518',
          Math.max(1.5, S * 0.04)
        );
      }
      box3(c, gx - S * 0.02, Y(0.42), S * 0.19, H * 0.32, S * 0.55, S * 0.06, '#f5c518', '#d9a90f', 0);
      const hy = Y(0.5 + 0.14 * (0.5 + 0.5 * Math.sin(t * 0.5)));
      box3(c, gx + S * 0.03, hy, S * 0.09, S * 0.08, S * 0.48, S * 0.07, '#2b2f36', '#1d2026', 0);
      seg(
        c,
        P(gx + S * 0.075, hy + S * 0.04, S * 0.48),
        P(gx + S * 0.075, hy + S * 0.04, S * 0.15),
        '#333',
        Math.max(0.6, S * 0.01)
      );
    });
  }
  for (let k = 0; k < 3; k++) {
    const px = X(0.2 + k * 0.17),
      py = Y(0.57);
    D.add(px, py, () => {
      const b = P(px, py, 0);
      scr(c, () => {
        c.fillStyle = 'rgba(0,0,0,.18)';
        c.beginPath();
        c.ellipse(b[0], b[1], S * 0.03, S * 0.015, 0, 0, 7);
        c.fill();
        c.fillStyle = ['#f28c28', '#f28c28', '#ffffff'][k];
        c.fillRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.04, S * 0.08);
        c.fillStyle = '#e8b88a';
        c.beginPath();
        c.arc(b[0], b[1] - S * 0.12, S * 0.022, 0, 7);
        c.fill();
      });
    });
  }
  for (let k = 0; k < 2; k++) {
    const ty2 = Y(0.78 + k * 0.08);
    D.add(X(0.6), ty2, () => {
      seg(c, P(X(0.5), ty2, S * 0.07), P(X(0.7), ty2, S * 0.07), '#e3e8ec', Math.max(3, S * 0.13));
      for (let q = 0; q < 4; q++) {
        const qx = X(0.5) + (W * 0.2 * q) / 3;
        seg(c, P(qx, ty2, S * 0.01), P(qx, ty2, S * 0.13), '#b9c0c7', Math.max(0.8, S * 0.015));
      }
      box3(c, X(0.49), ty2 - S * 0.04, S * 0.05, S * 0.08, 0, S * 0.03, '#5d6670', '#4a525a', 0);
      box3(c, X(0.69), ty2 - S * 0.04, S * 0.05, S * 0.08, 0, S * 0.03, '#5d6670', '#4a525a', 0);
    });
  }
  for (let k = 0; k < 2; k++) {
    const fy = 0.48 + k * 0.16;
    D.add(X(0.4), Y(fy), () => {
      box3(c, X(0.08), Y(fy), W * 0.6, H * 0.04, S * 0.05, S * 0.04, '#ffffff', '#e3e8ec', 0);
      box3(c, X(0.62), Y(fy), W * 0.06, H * 0.04, S * 0.05, S * 0.041, '#e5484d', '#c0392b', 0);
      box3(c, X(0.08), Y(fy), W * 0.12, H * 0.05, 0, S * 0.05, '#5d6670', '#4a525a', 0);
      box3(c, X(0.56), Y(fy), W * 0.12, H * 0.05, 0, S * 0.05, '#5d6670', '#4a525a', 0);
    });
  }
  for (let k = 0; k < 3; k++)
    D.add(X(0.15 + k * 0.14), Y(0.84), () => {
      box3(c, X(0.08 + k * 0.14), Y(0.8), W * 0.1, H * 0.08, 0, S * 0.12, '#ffffff', '#dfe6ec', 0);
      cyl(c, X(0.18 + k * 0.14), Y(0.84), S * 0.04, S * 0.04, '#dfe6ec', 1, S * 0.04);
    });
  D.add(X(0.78), Y(0.6), () => {
    for (let k = 0; k < 2; k++) cyl(c, X(0.74 + k * 0.1), Y(0.6), m * 0.04, S * 0.06, '#f2f2f2', 0, 0);
  });
  D.add(X(0.85), Y(0.85), () => {
    const px = X(0.85),
      py = Y(0.85),
      ht = h0 * 3;
    seg(c, P(px, py, 0), P(px, py, ht), '#f2f2f2', Math.max(2, S * 0.08));
    const hub = P(px, py, ht);
    box3(
      c,
      px - S * 0.05,
      py - S * 0.04,
      S * 0.12,
      S * 0.08,
      ht - S * 0.03,
      S * 0.07,
      '#ffffff',
      '#dfe6ec',
      0
    );
    scr(c, () => {
      c.strokeStyle = '#ffffff';
      c.lineWidth = Math.max(1.5, S * 0.04);
      for (let q = 0; q < 3; q++) {
        const an = t * 1.4 + q * 2.094;
        c.beginPath();
        c.moveTo(hub[0], hub[1]);
        c.lineTo(hub[0] + Math.cos(an) * ht * 0.55, hub[1] + Math.sin(an) * ht * 0.55);
        c.stroke();
        c.strokeStyle = '#e5484d';
        c.beginPath();
        c.moveTo(hub[0] + Math.cos(an) * ht * 0.47, hub[1] + Math.sin(an) * ht * 0.47);
        c.lineTo(hub[0] + Math.cos(an) * ht * 0.55, hub[1] + Math.sin(an) * ht * 0.55);
        c.stroke();
        c.strokeStyle = '#ffffff';
      }
      c.fillStyle = ((t * 1.3) | 0) % 2 ? '#ff3b30' : '#7a1f1f';
      c.beginPath();
      c.arc(hub[0] + S * 0.03, hub[1] - S * 0.07, Math.max(1, S * 0.02), 0, 7);
      c.fill();
    });
    box3(c, px - S * 0.15, py + S * 0.08, S * 0.12, S * 0.1, 0, S * 0.1, '#8a939c', '#6f777f', 0);
  });
}
