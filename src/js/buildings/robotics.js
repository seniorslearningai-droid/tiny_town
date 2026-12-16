function drawRoboticsCampus({ c, a, x, y, W, H, S, t, gl, wl, rf, D, X, Y, h0, cars }) {
  /* robotics: a stepped building with planted terraces and an orange robot arm working in the yard */
  D.add(X(0.41), Y(0.38), () => {
    for (let q = 0; q < 3; q++) {
      const f = q * 0.09,
        bx2 = X(0.06 + f),
        by2 = Y(0.08 + f),
        bw2 = W * (0.7 - 2 * f),
        bd2 = H * (0.6 - 2 * f),
        z0 = h0 * 0.5 * q;
      box3(c, bx2, by2, bw2, bd2, z0, h0 * 0.5, rf, wl, 1);
      owins(c, bx2, by2, bw2, bd2, z0, h0 * 0.5, 1, shade(gl, -0.1));
      faceDo(c, bx2, by2, bw2, bd2, () => {
        const fy = by2 + bd2 - z0,
          hh2 = h0 * 0.5,
          nf = Math.max(4, Math.round(bw2 / (S * 0.12)));
        c.fillStyle = 'rgba(255,255,255,.75)';
        for (let k = 0; k <= nf; k++)
          c.fillRect(bx2 + (bw2 * k) / nf - S * 0.006, fy - hh2, Math.max(0.8, S * 0.012), hh2);
        c.fillStyle = 'rgba(255,233,168,.8)';
        for (let k = 0; k < nf; k++)
          for (let r = 0; r < 2; r++)
            if (hh(a + q * 5 + r, k + 770) < 0.22)
              c.fillRect(
                bx2 + (bw2 * (k + 0.2)) / nf,
                fy - hh2 * (0.8 - r * 0.4),
                (bw2 * 0.6) / nf,
                hh2 * 0.18
              );
        if (q === 0) {
          const gx = bx2 + bw2 * 0.72,
            gw = bw2 * 0.2;
          c.fillStyle = '#4f9a3f';
          c.fillRect(gx, fy - hh2 * 0.95, gw, hh2 * 0.9);
          for (let k = 0; k < 40; k++) {
            c.fillStyle = ['#6fbf4f', '#3d7f32', '#8ad06a', '#ff8fa3', '#f5c518'][k % 5];
            c.beginPath();
            c.arc(
              gx + gw * hh(a + k, 780),
              fy - hh2 * (0.1 + 0.8 * hh(a + k, 781)),
              Math.max(1, S * 0.018),
              0,
              7
            );
            c.fill();
          }
          const ex = bx2 + bw2 * 0.4,
            ew = bw2 * 0.14;
          c.fillStyle = '#2b3a4a';
          c.fillRect(ex, fy - hh2 * 0.7, ew, hh2 * 0.7);
          c.fillStyle = 'rgba(190,230,250,.9)';
          c.fillRect(ex + ew * 0.08, fy - hh2 * 0.62, ew * 0.84, hh2 * 0.62);
          c.fillStyle = '#2b3a4a';
          const rd = Date.now() / 600;
          for (let k = 0; k < 2; k++) {
            const w2 = Math.abs(Math.cos(rd + k * 1.57)) * ew * 0.3;
            c.fillRect(ex + ew * 0.5 - w2, fy - hh2 * 0.55 + k * S * 0.002, w2 * 2, Math.max(0.8, S * 0.012));
          }
          c.fillRect(ex + ew * 0.49, fy - hh2 * 0.62, Math.max(0.8, S * 0.012), hh2 * 0.62);
          c.fillStyle = '#ffffff';
          c.fillRect(ex - ew * 0.25, fy - hh2 * 0.78, ew * 1.5, hh2 * 0.08);
          c.fillStyle = '#f08a24';
          c.fillRect(ex - ew * 0.25, fy - hh2 * 0.7, ew * 1.5, Math.max(1, S * 0.012));
        }
      });
      box3(c, bx2, by2, bw2, bd2, z0 + h0 * 0.5, S * 0.015, '#7fcf5f', '#5fae4a', 0);
    }
    for (let q = 0; q < 3; q++) {
      const f = q * 0.09,
        bx2 = X(0.06 + f),
        by2 = Y(0.08 + f),
        bw2 = W * (0.7 - 2 * f),
        bd2 = H * (0.6 - 2 * f),
        zt2 = h0 * 0.5 * (q + 1) + S * 0.015,
        fy2 = by2 + bd2 - H * 0.03,
        rx2 = bx2 + bw2 - W * 0.03;
      seg(
        c,
        P(bx2, by2 + bd2, zt2 + S * 0.05),
        P(bx2 + bw2, by2 + bd2, zt2 + S * 0.05),
        'rgba(200,235,250,.9)',
        Math.max(1, S * 0.02)
      );
      seg(
        c,
        P(bx2 + bw2, by2, zt2 + S * 0.05),
        P(bx2 + bw2, by2 + bd2, zt2 + S * 0.05),
        'rgba(200,235,250,.9)',
        Math.max(1, S * 0.02)
      );
      if (q < 2) {
        const n = Math.max(4, Math.round(bw2 / (S * 0.3)));
        for (let k = 0; k < n; k++) {
          const px = bx2 + (bw2 * (k + 0.5)) / n;
          if (k % 3 === 1)
            box3(
              c,
              px - S * 0.08,
              fy2 - S * 0.02,
              S * 0.16,
              S * 0.04,
              zt2,
              S * 0.04,
              '#a0703f',
              '#7d5530',
              0
            );
          else {
            cyl(c, px, fy2, S * 0.05, S * 0.03, '#5fae4a', 1, zt2);
            sdot(c, P(px, fy2, zt2 + S * 0.07), Math.max(1.5, S * 0.05), k % 2 ? '#4f9a3f' : '#7fcf5f');
            if (hh(a + k, 760) < 0.3)
              sdot(
                c,
                P(px + S * 0.03, fy2, zt2 + S * 0.07),
                Math.max(1, S * 0.025),
                ['#ff8fa3', '#f5c518', '#c38bff'][k % 3]
              );
          }
        }
        const m2 = Math.max(2, Math.round(bd2 / (S * 0.4)));
        for (let k = 0; k < m2; k++) {
          const py = by2 + (bd2 * (k + 0.5)) / m2;
          cyl(c, rx2, py, S * 0.05, S * 0.03, '#5fae4a', 1, zt2);
          sdot(c, P(rx2, py, zt2 + S * 0.07), Math.max(1.5, S * 0.05), '#6fbf4f');
        }
        for (let k = 0; k < 2; k++) {
          const u = (t * 0.03 + hh(a + q, 761 + k)) % 1,
            px = bx2 + bw2 * (0.1 + 0.8 * u),
            b = P(px, fy2 - H * 0.02, zt2);
          scr(c, () => {
            c.fillStyle = ['#3d8bfd', '#e5484d', '#2b2f36', '#7a5cd6'][(q * 2 + k) % 4];
            c.fillRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.04, S * 0.08);
            c.fillStyle = '#e8b88a';
            c.beginPath();
            c.arc(b[0], b[1] - S * 0.12, S * 0.022, 0, 7);
            c.fill();
          });
        }
      } else {
        const cx2 = bx2 + bw2 * 0.3,
          cy2 = by2 + bd2 * 0.5;
        cyl(c, cx2, cy2, S * 0.2, S * 0.005, '#3a3f4a', 0, zt2);
        scr(c, () => {
          const p = P(cx2, cy2, zt2 + S * 0.01);
          c.strokeStyle = '#f5c518';
          c.lineWidth = Math.max(1, S * 0.02);
          c.beginPath();
          c.ellipse(p[0], p[1], S * 0.14, S * 0.077, 0, 0, 7);
          c.stroke();
          c.fillStyle = '#ffffff';
          c.font = 'bold ' + Math.max(6, (S * 0.12) | 0) + 'px sans-serif';
          c.textAlign = 'center';
          c.fillText('H', p[0], p[1] + S * 0.04);
        });
        const hz = zt2 + S * (0.35 + 0.08 * Math.sin(t * 2)),
          dx = cx2 + Math.sin(t * 0.7) * S * 0.1,
          dp = P(dx, cy2, hz);
        scr(c, () => {
          c.fillStyle = 'rgba(0,0,0,.2)';
          const sp = P(dx, cy2, zt2);
          c.beginPath();
          c.ellipse(sp[0], sp[1], S * 0.08, S * 0.04, 0, 0, 7);
          c.fill();
          c.fillStyle = '#2b2f36';
          c.fillRect(dp[0] - S * 0.05, dp[1] - S * 0.02, S * 0.1, S * 0.03);
          c.strokeStyle = '#9aa3ab';
          c.lineWidth = Math.max(0.8, S * 0.012);
          for (const o of [-1, 1]) {
            c.beginPath();
            c.ellipse(dp[0] + o * S * 0.08, dp[1] - S * 0.03, S * 0.05, S * 0.015, 0, 0, 7);
            c.stroke();
          }
          if (((t * 3) | 0) % 2) {
            c.fillStyle = '#3fb85c';
            c.beginPath();
            c.arc(dp[0], dp[1] - S * 0.005, Math.max(1, S * 0.015), 0, 7);
            c.fill();
          }
        });
        box3(
          c,
          bx2 + bw2 * 0.6,
          by2 + bd2 * 0.2,
          bw2 * 0.3,
          bd2 * 0.35,
          zt2,
          S * 0.16,
          'rgba(220,245,255,.8)',
          'rgba(170,220,240,.85)',
          0
        );
      }
    }
  });
  D.add(X(0.85), Y(0.8), () => {
    const bx2 = X(0.85),
      by2 = Y(0.8),
      a1 = t * 1.2,
      ex = bx2 + Math.cos(a1) * S * 0.18,
      ey = by2 + Math.sin(a1) * S * 0.18,
      lw3 = Math.max(1.5, S * 0.05);
    box3(c, bx2 - S * 0.08, by2 - S * 0.08, S * 0.16, S * 0.16, 0, S * 0.08, '#f5c518', '#d9a800', 0);
    seg(c, P(bx2, by2, S * 0.08), P(bx2, by2, S * 0.42), '#f08a24', lw3);
    seg(c, P(bx2, by2, S * 0.42), P(ex, ey, S * 0.5 + Math.sin(t * 2.4) * S * 0.08), '#f08a24', lw3);
  });
  D.add(X(0.8), Y(0.32), () => {
    box3(
      c,
      X(0.74),
      Y(0.1),
      W * 0.2,
      H * 0.44,
      0,
      h0 * 1.2,
      'rgba(200,235,250,.85)',
      'rgba(150,205,235,.85)',
      1
    );
    for (let k = 1; k < 4; k++)
      seg(
        c,
        P(X(0.74), Y(0.54), (h0 * 1.2 * k) / 4),
        P(X(0.94), Y(0.54), (h0 * 1.2 * k) / 4),
        'rgba(255,255,255,.6)',
        Math.max(0.6, S * 0.012)
      );
    {
      const rb = P(X(0.84), Y(0.5), 0),
        hr = h0 * 0.9 * ZK;
      scr(c, () => {
        c.fillStyle = 'rgba(240,138,36,.85)';
        c.fillRect(rb[0] - S * 0.06, rb[1] - hr * 0.45, S * 0.12, hr * 0.3);
        c.fillRect(rb[0] - S * 0.05, rb[1] - hr * 0.15, S * 0.035, hr * 0.15);
        c.fillRect(rb[0] + S * 0.015, rb[1] - hr * 0.15, S * 0.035, hr * 0.15);
        c.fillRect(rb[0] - S * 0.1, rb[1] - hr * 0.44, S * 0.035, hr * 0.22);
        c.fillRect(rb[0] + S * 0.065, rb[1] - hr * 0.44, S * 0.035, hr * 0.22);
        c.fillStyle = 'rgba(245,246,248,.9)';
        c.fillRect(rb[0] - S * 0.045, rb[1] - hr * 0.6, S * 0.09, hr * 0.13);
        c.fillStyle = 'rgba(61,139,253,.95)';
        c.fillRect(rb[0] - S * 0.03, rb[1] - hr * 0.56, S * 0.06, hr * 0.04);
      });
      for (let k = 0; k < 4; k++) {
        const u = (t * 0.04 + k * 0.25) % 1,
          pb = P(X(0.76) + W * 0.16 * u, Y(0.52), (h0 * 1.2 * (k % 2)) / 4);
        scr(c, () => {
          c.fillStyle = 'rgba(43,47,54,.7)';
          c.fillRect(pb[0] - S * 0.015, pb[1] - S * 0.08, S * 0.03, S * 0.07);
          c.beginPath();
          c.arc(pb[0], pb[1] - S * 0.1, S * 0.018, 0, 7);
          c.fill();
        });
      }
      {
        const gz = h0 * 1.2 * (0.15 + 0.7 * (0.5 + 0.5 * Math.sin(t * 0.3)));
        seg(
          c,
          P(X(0.8), Y(0.54), h0 * 1.2),
          P(X(0.8), Y(0.54), gz + S * 0.08),
          '#555',
          Math.max(0.6, S * 0.008)
        );
        seg(
          c,
          P(X(0.88), Y(0.54), h0 * 1.2),
          P(X(0.88), Y(0.54), gz + S * 0.08),
          '#555',
          Math.max(0.6, S * 0.008)
        );
        box3(c, X(0.79), Y(0.54), W * 0.1, S * 0.05, gz, S * 0.06, '#f5c518', '#d9a90f', 0);
        sdot(c, P(X(0.83), Y(0.56), gz + S * 0.12), Math.max(1, S * 0.022), '#e8b88a');
        sdot(c, P(X(0.86), Y(0.56), gz + S * 0.12), Math.max(1, S * 0.022), '#e8b88a');
      }
      faceDo(c, X(0.74), Y(0.1), W * 0.2, H * 0.44, () => {
        const fy = Y(0.54);
        c.fillStyle = 'rgba(240,138,36,.9)';
        c.fillRect(X(0.75), fy - h0 * 0.75, S * 0.06, h0 * 0.5);
        c.fillStyle = '#ffffff';
        for (let k = 0; k < 4; k++)
          c.fillRect(X(0.75) + S * 0.015, fy - h0 * 0.7 + k * h0 * 0.1, S * 0.03, h0 * 0.04);
      });
      faceDo(c, X(0.74), Y(0.1), W * 0.2, H * 0.44, () => {
        const lx = X(0.76),
          ly = Y(0.54) - h0 * 1.12;
        c.fillStyle = '#f08a24';
        c.beginPath();
        c.arc(lx + S * 0.06, ly + S * 0.06, S * 0.06, 0, 7);
        c.fill();
        c.fillStyle = '#ffffff';
        c.fillRect(lx + S * 0.035, ly + S * 0.04, S * 0.05, S * 0.04);
        c.fillStyle = '#2b2f36';
        c.fillRect(lx + S * 0.15, ly + S * 0.035, W * 0.1, S * 0.05);
      });
    }
  }); // glass atrium
  for (let k = 0; k < 5; k++) {
    const u = (t * 0.08 + k * 0.2) % 1,
      px = X(0.06 + u * 0.6),
      py = Y(0.72);
    D.add(px, py, () => {
      box3(c, px, py, S * 0.07, S * 0.05, 0, S * 0.05, '#f4f6f8', '#cfd5db', 1);
      sdot(c, P(px + S * 0.035, py + S * 0.025, S * 0.065), Math.max(0.8, S * 0.015), '#f5c518');
    });
  } // little delivery robots trundling along
  D.add(X(0.7), Y(0.9), () => {
    const bx2 = X(0.7),
      by2 = Y(0.9),
      a1 = -t * 0.9 + 1,
      ex = bx2 + Math.cos(a1) * S * 0.14,
      ey = by2 + Math.sin(a1) * S * 0.14,
      lw3 = Math.max(1.2, S * 0.04);
    box3(c, bx2 - S * 0.06, by2 - S * 0.06, S * 0.12, S * 0.12, 0, S * 0.06, '#3d8bfd', '#2a6cd0', 0);
    seg(c, P(bx2, by2, S * 0.06), P(bx2, by2, S * 0.32), '#9aa3ab', lw3);
    seg(c, P(bx2, by2, S * 0.32), P(ex, ey, S * 0.38 + Math.cos(t * 2) * S * 0.06), '#9aa3ab', lw3);
  });
  Rc(c, X(0.66), Y(0.62), W * 0.3, H * 0.35, '#8a939c');
  D.add(X(0.6), Y(0.6), () => {
    const pts = [
      [0.66, 0.62],
      [0.96, 0.62],
      [0.96, 0.97],
      [0.66, 0.97],
      [0.66, 0.62],
    ];
    for (let k = 0; k < 4; k++)
      seg(
        c,
        P(X(pts[k][0]), Y(pts[k][1]), S * 0.003),
        P(X(pts[k + 1][0]), Y(pts[k + 1][1]), S * 0.003),
        k % 2 ? '#f5c518' : '#2b2f36',
        Math.max(1.5, S * 0.03)
      );
  });
  for (const [fx, fy] of [
    [0.67, 0.63],
    [0.95, 0.63],
    [0.67, 0.96],
    [0.95, 0.96],
  ])
    D.add(X(fx), Y(fy), () => {
      const b = P(X(fx), Y(fy), 0);
      scr(c, () => {
        c.fillStyle = '#f28c28';
        c.beginPath();
        c.moveTo(b[0] - S * 0.03, b[1]);
        c.lineTo(b[0], b[1] - S * 0.09);
        c.lineTo(b[0] + S * 0.03, b[1]);
        c.fill();
        c.fillStyle = '#ffffff';
        c.fillRect(b[0] - S * 0.015, b[1] - S * 0.05, S * 0.03, S * 0.012);
      });
    });
  {
    const u = (t * 0.06) % 1,
      per = 2 * (0.26 + 0.31),
      d = u * per;
    let fx, fy;
    if (d < 0.26) {
      fx = 0.68 + d;
      fy = 0.64;
    } else if (d < 0.57) {
      fx = 0.94;
      fy = 0.64 + (d - 0.26);
    } else if (d < 0.83) {
      fx = 0.94 - (d - 0.57);
      fy = 0.95;
    } else {
      fx = 0.68;
      fy = 0.95 - (d - 0.83);
    }
    D.add(X(fx), Y(fy), () => {
      const b = P(X(fx), Y(fy), 0),
        st = Math.sin(t * 12) * S * 0.01;
      scr(c, () => {
        c.fillStyle = 'rgba(0,0,0,.2)';
        c.beginPath();
        c.ellipse(b[0], b[1], S * 0.06, S * 0.025, 0, 0, 7);
        c.fill();
        c.strokeStyle = '#2b2f36';
        c.lineWidth = Math.max(1, S * 0.015);
        for (const o of [-1, 1]) {
          c.beginPath();
          c.moveTo(b[0] + o * S * 0.04, b[1] - S * 0.05);
          c.lineTo(b[0] + o * S * 0.04 + st, b[1]);
          c.stroke();
        }
        c.fillStyle = '#f2f2f2';
        c.fillRect(b[0] - S * 0.055, b[1] - S * 0.08, S * 0.11, S * 0.04);
        c.fillStyle = '#2b2f36';
        c.fillRect(b[0] + S * 0.045, b[1] - S * 0.1, S * 0.035, S * 0.03);
        c.fillStyle = '#3d8bfd';
        c.fillRect(b[0] + S * 0.06, b[1] - S * 0.095, S * 0.015, S * 0.01);
      });
    });
  }
  for (let k = 0; k < 3; k++) {
    const px = X(0.06) + k * S * 0.12,
      py = Y(0.7);
    D.add(px, py, () => {
      box3(c, px, py - S * 0.04, S * 0.09, S * 0.03, 0, S * 0.1, '#3a3f4a', '#2b2f36', 0);
      sdot(
        c,
        P(px + S * 0.045, py - S * 0.01, S * 0.08),
        Math.max(1, S * 0.018),
        ((t * 2 + k) | 0) % 2 ? '#3fb85c' : '#1d5f2f'
      );
    });
  }
  for (let k = 0; k < 4; k++) {
    const px = X(0.1) + k * W * 0.15,
      py = Y(0.77);
    D.add(px, py, () => {
      box3(c, px, py, S * 0.04, S * 0.03, 0, S * 0.12, '#f2f4f6', '#cfd5db', 0);
      sdot(c, P(px + S * 0.02, py + S * 0.03, S * 0.09), Math.max(1, S * 0.015), '#3d8bfd');
    });
  }
  D.add(X(0.4), Y(0.66), () => {
    const u = (t * 0.05) % 1,
      mx = X(0.08) + W * 0.66 * (u < 0.5 ? u * 2 : 2 - u * 2),
      mz = h0 * 0.5 + S * 0.015,
      my = Y(0.65);
    box3(c, mx, my, S * 0.08, S * 0.05, mz, S * 0.03, '#3fb85c', '#2f8f45', 0);
    sdot(c, P(mx + S * 0.04, my + S * 0.025, mz + S * 0.045), Math.max(0.8, S * 0.015), '#ffffff');
  });
  for (const [fx, fy, col] of [
    [0.8, 0.7, '#3d8bfd'],
    [0.9, 0.86, '#ffffff'],
    [0.74, 0.94, '#7a5cd6'],
  ])
    D.add(X(fx), Y(fy), () => {
      const b = P(X(fx), Y(fy), 0);
      scr(c, () => {
        c.fillStyle = 'rgba(0,0,0,.18)';
        c.beginPath();
        c.ellipse(b[0], b[1], S * 0.03, S * 0.015, 0, 0, 7);
        c.fill();
        c.fillStyle = col;
        c.fillRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.04, S * 0.08);
        c.fillStyle = '#e8b88a';
        c.beginPath();
        c.arc(b[0], b[1] - S * 0.12, S * 0.022, 0, 7);
        c.fill();
        c.fillStyle = '#f5c518';
        c.beginPath();
        c.arc(b[0], b[1] - S * 0.135, S * 0.022, Math.PI, 0);
        c.fill();
        c.fillStyle = '#2b2f36';
        c.fillRect(b[0] + S * 0.02, b[1] - S * 0.08, S * 0.03, S * 0.025);
      });
    });
  D.add(X(0.56), Y(0.73), () => {
    box3(c, X(0.5), Y(0.7), S * 0.22, S * 0.12, 0, S * 0.16, '#f2f4f6', '#cfd5db', 0);
    box3(c, X(0.49), Y(0.69), S * 0.24, S * 0.15, S * 0.16, S * 0.02, '#f08a24', '#c96f1c', 0);
    faceDo(c, X(0.5), Y(0.7), S * 0.22, S * 0.12, () => {
      c.fillStyle = '#2b3a4a';
      c.fillRect(X(0.5) + S * 0.03, Y(0.7) + S * 0.12 - S * 0.13, S * 0.16, S * 0.07);
      const ap = X(0.5) + S * 0.06 + Math.sin(t * 2) * S * 0.04;
      c.fillStyle = '#f08a24';
      c.fillRect(ap, Y(0.7) + S * 0.12 - S * 0.11, S * 0.02, S * 0.04);
    });
  });
  for (let k = 0; k < 3; k++)
    D.add(X(0.52) + k * S * 0.07, Y(0.76), () => {
      const b = P(X(0.52) + k * S * 0.07, Y(0.75) + S * 0.06, 0);
      scr(c, () => {
        c.fillStyle = ['#e5484d', '#3fb85c', '#2b2f36'][k];
        c.fillRect(b[0] - S * 0.018, b[1] - S * 0.09, S * 0.036, S * 0.075);
        c.fillStyle = '#e8b88a';
        c.beginPath();
        c.arc(b[0], b[1] - S * 0.11, S * 0.02, 0, 7);
        c.fill();
      });
    });
  {
    const u = (t * 0.04) % 1,
      sx = x + S * 0.2 + (W - S * 0.6) * u,
      sy = y + H - S * 0.16;
    D.add(sx, sy + S * 0.1, () => {
      box3(c, sx, sy, S * 0.26, S * 0.12, S * 0.02, S * 0.14, '#f2f4f6', '#d6dbe0', 0);
      box3(
        c,
        sx + S * 0.02,
        sy + S * 0.01,
        S * 0.22,
        S * 0.1,
        S * 0.08,
        S * 0.05,
        'rgba(140,200,235,.9)',
        'rgba(110,175,215,.9)',
        0
      );
      for (const f of [0.15, 0.85])
        cyl(c, sx + S * 0.26 * f, sy + S * 0.12, S * 0.025, S * 0.02, '#2b2f36', 0, 0);
      sdot(c, P(sx + S * 0.26, sy + S * 0.06, S * 0.1), Math.max(0.8, S * 0.02), '#ffe9a8');
    });
  }
  for (let k = 0; k < 5; k++) {
    const px = X(0.06) + k * S * 0.07,
      py = Y(0.6) + H * 0.005;
    D.add(px, py + H * 0.08, () => {
      seg(c, P(px, py + H * 0.08, 0), P(px, py + H * 0.08, S * 0.07), '#3a3f4a', Math.max(0.8, S * 0.015));
      if (hh(a + k, 790) < 0.7)
        scr(c, () => {
          const p = P(px, py + H * 0.08 + S * 0.03, S * 0.04);
          c.strokeStyle = '#3fb85c';
          c.lineWidth = Math.max(0.8, S * 0.012);
          c.beginPath();
          c.arc(p[0] - S * 0.025, p[1], S * 0.022, 0, 7);
          c.arc(p[0] + S * 0.025, p[1], S * 0.022, 0, 7);
          c.stroke();
        });
    });
  }
  cars(0.06, 0.78, 0.6, 0.16);
}
