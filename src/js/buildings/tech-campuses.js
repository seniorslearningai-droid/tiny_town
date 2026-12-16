function drawHeadquartersCampus({ c, W, H, S, gl, ac, rf, D, X, Y, m, h0, wing, cars }) {
  /* headquarters: a U of glass wings round a garden courtyard, a taller corner block, solar car park in front */
  Rc(c, X(0.3), Y(0.3), W * 0.4, H * 0.36, '#7fcf5f');
  Ci(c, X(0.5), Y(0.48), m * 0.08, '#64b8ec');
  for (const [fx, fy] of [
    [0.36, 0.36],
    [0.62, 0.38],
    [0.4, 0.6],
    [0.6, 0.6],
  ])
    D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.1));
  wing(0.08, 0.08, 0.84, 0.2, h0, 1);
  wing(0.08, 0.28, 0.2, 0.42, h0 * 0.9, 1);
  wing(0.72, 0.28, 0.2, 0.42, h0 * 0.9, 1);
  D.add(X(0.17), Y(0.17), () => {
    box3(c, X(0.08), Y(0.08), W * 0.18, H * 0.18, h0, h0 * 0.9, rf, gl, 0);
    owins(c, X(0.08), Y(0.08), W * 0.18, H * 0.18, h0, h0 * 0.9, 1, shade(gl, -0.18));
    box3(c, X(0.08), Y(0.08), W * 0.18, H * 0.18, h0 * 1.9, S * 0.03, ac, ac, 0);
  });
  cars(0.08, 0.76, 0.84, 0.18);
  for (let q = 0; q < 3; q++)
    D.add(X(0.5), Y(0.85), () =>
      box3(c, X(0.1), Y(0.77 + q * 0.06), W * 0.8, S * 0.02, S * 0.12, S * 0.01, '#2b4c86', '#1e3a6b', 0)
    );
}
function drawChipFabCampus({ c, a, W, H, S, ac, D, X, Y, m, h0, wing, cars }) {
  /* chip fab: one huge white clean-room block with rows of roof vents, a glass office wing and gas tanks */
  const hf = h0 * 0.85;
  D.add(X(0.38), Y(0.4), () => {
    box3(c, X(0.05), Y(0.08), W * 0.64, H * 0.64, 0, hf, '#f4f6f8', '#dfe4e8', 1);
    faceDo(c, X(0.05), Y(0.08), W * 0.64, H * 0.64, () => {
      c.fillStyle = ac;
      c.fillRect(X(0.05), Y(0.08) + H * 0.64 - hf * 0.8, W * 0.64, Math.max(1, S * 0.03));
    });
    const nx = Math.max(3, Math.round((W * 0.6) / (S * 0.22))),
      ny = Math.max(2, Math.round((H * 0.6) / (S * 0.25)));
    for (let r = 0; r < ny; r++)
      for (let q = 0; q < nx; q++)
        box3(
          c,
          X(0.08) + (W * 0.58 * (q + 0.15)) / nx,
          Y(0.11) + (H * 0.58 * (r + 0.2)) / ny,
          ((W * 0.58) / nx) * 0.6,
          ((H * 0.58) / ny) * 0.5,
          hf,
          S * 0.05,
          '#c9ccd1',
          '#9aa3ab',
          0
        );
  });
  wing(0.72, 0.08, 0.22, 0.4, h0 * 1.3, 0);
  for (let q = 0; q < 4; q++)
    D.add(X(0.76 + (q % 2) * 0.1), Y(0.56 + (q >> 1) * 0.14), () =>
      cyl(
        c,
        X(0.76 + (q % 2) * 0.1),
        Y(0.56 + (q >> 1) * 0.14),
        m * 0.05,
        S * 0.45,
        ['#9fd8d2', '#eef1f4', '#f2c9a0'][(hh(a, 209) * 3) | 0],
        1
      )
    );
  cars(0.05, 0.78, 0.64, 0.16);
}
function drawCarFactoryCampus({ c, a, W, H, S, t, wl, ac, D, X, Y, h0 }) {
  /* electric car gigafactory: one long hall with solar roof and a test track with cars going round */
  const hf = h0 * 0.75;
  D.add(X(0.5), Y(0.3), () => {
    saw(c, X(0.05), Y(0.06), W * 0.9, H * 0.48, hf, Math.max(3, Math.round((W / S) * 2)), '#2b4c86', 0, wl);
    faceDo(c, X(0.05), Y(0.06), W * 0.9, H * 0.48, () => {
      const fy = Y(0.54);
      c.fillStyle = ac;
      c.fillRect(X(0.4), fy - hf * 0.75, W * 0.2, hf * 0.35);
      c.fillStyle = '#ffffff';
      c.fillRect(X(0.42), fy - hf * 0.62, W * 0.16, hf * 0.06);
      c.fillRect(X(0.42), fy - hf * 0.52, W * 0.1, hf * 0.04);
      c.fillStyle = 'rgba(200,235,250,.95)';
      c.fillRect(X(0.64), fy - hf * 0.6, W * 0.28, hf * 0.6);
      c.fillStyle = 'rgba(255,255,255,.8)';
      for (let k = 1; k < 6; k++)
        c.fillRect(X(0.64) + (W * 0.28 * k) / 6, fy - hf * 0.6, Math.max(0.6, S * 0.01), hf * 0.6);
      for (let k = 0; k < 3; k++) {
        const cc = CARC[(a + k * 3) % CARC.length],
          cx = X(0.66) + k * W * 0.09;
        c.fillStyle = cc;
        c.fillRect(cx, fy - hf * 0.16, W * 0.06, hf * 0.1);
        c.fillRect(cx + W * 0.012, fy - hf * 0.24, W * 0.035, hf * 0.08);
        c.fillStyle = '#2b2f36';
        c.fillRect(cx + W * 0.006, fy - hf * 0.07, S * 0.04, hf * 0.05);
        c.fillRect(cx + W * 0.045, fy - hf * 0.07, S * 0.04, hf * 0.05);
      }
      c.fillStyle = '#3d4450';
      for (let k = 0; k < 3; k++) c.fillRect(X(0.08) + k * W * 0.09, fy - hf * 0.55, W * 0.07, hf * 0.55);
      c.fillStyle = '#f5c518';
      for (let k = 0; k < 3; k++) c.fillRect(X(0.08) + k * W * 0.09, fy - hf * 0.6, W * 0.07, hf * 0.04);
    });
  });
  for (let k = 0; k < 7; k++) {
    const px = X(0.08) + k * W * 0.11;
    if (hh(a + k, 800) < 0.85)
      D.add(px, Y(0.56), () => miniCar(c, px, Y(0.545), S * 0.16, S * 0.08, CARC[(a + k) % CARC.length], 0));
  }
  const tx = X(0.08),
    ty = Y(0.6),
    tw2 = W * 0.84,
    td = H * 0.34;
  Rc(c, tx, ty, tw2, td, '#5f6670');
  Rc(c, tx + S * 0.14, ty + S * 0.14, tw2 - S * 0.28, td - S * 0.28, '#7fcf5f');
  {
    const ix = tx + S * 0.14,
      iy = ty + S * 0.14,
      iw = tw2 - S * 0.28,
      id = td - S * 0.28,
      kl = S * 0.06;
    for (let k = 0; k < iw / kl; k++) {
      Rc(c, ix + k * kl, iy - S * 0.025, kl, S * 0.025, k % 2 ? '#ffffff' : '#e5484d');
      Rc(c, ix + k * kl, iy + id, kl, S * 0.025, k % 2 ? '#ffffff' : '#e5484d');
    }
    for (let k = 0; k < id / kl; k++) {
      Rc(c, ix - S * 0.025, iy + k * kl, S * 0.025, kl, k % 2 ? '#ffffff' : '#e5484d');
      Rc(c, ix + iw, iy + k * kl, S * 0.025, kl, k % 2 ? '#ffffff' : '#e5484d');
    }
    for (let r = 0; r < 4; r++)
      for (let k = 0; k < 2; k++)
        Rc(
          c,
          tx + tw2 * 0.5 + k * S * 0.035,
          ty + r * S * 0.035,
          S * 0.035,
          S * 0.035,
          (r + k) % 2 ? '#ffffff' : '#2b2f36'
        );
    for (let k = 0; k < 5; k++)
      Rc(c, tx + S * 0.2 + k * S * 0.25, ty + S * 0.065, S * 0.12, Math.max(0.6, S * 0.01), '#ffffff');
    const cx = ix + iw * 0.5,
      cy = iy + id * 0.5;
    Ci(c, cx, cy, Math.min(iw, id) * 0.32, '#6fbf4f');
    Ci(c, cx, cy, Math.min(iw, id) * 0.22, ac);
    Ci(c, cx, cy, Math.min(iw, id) * 0.12, '#ffffff');
    for (let k = 0; k < 4; k++) {
      const px = ix + iw * 0.12 + k * S * 0.15,
        py = iy + id * 0.6;
      D.add(px, py, () => {
        box3(c, px, py, S * 0.04, S * 0.03, 0, S * 0.12, '#f2f4f6', '#cfd5db', 0);
        sdot(
          c,
          P(px + S * 0.02, py + S * 0.03, S * 0.09),
          Math.max(1, S * 0.016),
          ((t * 2 + k) | 0) % 2 ? '#3fb85c' : '#3d8bfd'
        );
        if (k % 2 === 0)
          miniCar(c, px - S * 0.02, py + S * 0.06, S * 0.15, S * 0.08, CARC[(a + k + 5) % CARC.length], 0);
      });
    }
    D.add(ix + iw * 0.85, iy + id * 0.3, () => {
      const px = ix + iw * 0.8,
        py = iy + id * 0.2;
      box3(c, px, py, S * 0.1, S * 0.1, 0, S * 0.4, '#f2f4f6', '#cfd5db', 0);
      box3(
        c,
        px - S * 0.02,
        py - S * 0.02,
        S * 0.14,
        S * 0.14,
        S * 0.4,
        S * 0.1,
        'rgba(170,220,240,.9)',
        'rgba(120,190,225,.9)',
        0
      );
      box3(c, px - S * 0.03, py - S * 0.03, S * 0.16, S * 0.16, S * 0.5, S * 0.02, '#e5484d', '#c0392b', 0);
    });
    for (let k = 0; k < 4; k++) {
      const px = tx + S * 0.25 + k * S * 0.3;
      D.add(px, ty + td + S * 0.02, () => {
        const b = P(px, ty + td + S * 0.04, 0);
        scr(c, () => {
          c.fillStyle = 'rgba(0,0,0,.18)';
          c.beginPath();
          c.ellipse(b[0], b[1], S * 0.03, S * 0.015, 0, 0, 7);
          c.fill();
          c.fillStyle = ['#2b2f36', '#e5484d', '#3d8bfd', '#ffffff'][k];
          c.fillRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.04, S * 0.08);
          c.fillStyle = '#e8b88a';
          c.beginPath();
          c.arc(b[0], b[1] - S * 0.12, S * 0.022, 0, 7);
          c.fill();
        });
      });
    }
  }
  for (let q = 0; q < 4; q++) {
    const u = (t * 0.08 + q / 4) % 1,
      per = 2 * (tw2 + td),
      d = u * per;
    let px, py;
    if (d < tw2) {
      px = tx + d;
      py = ty + S * 0.07;
    } else if (d < tw2 + td) {
      px = tx + tw2 - S * 0.07;
      py = ty + d - tw2;
    } else if (d < 2 * tw2 + td) {
      px = tx + tw2 - (d - tw2 - td);
      py = ty + td - S * 0.07;
    } else {
      px = tx + S * 0.07;
      py = ty + td - (d - 2 * tw2 - td);
    }
    D.add(px, py, () =>
      miniCar(c, px - S * 0.08, py - S * 0.05, S * 0.16, S * 0.1, CARC[(q * 4 + a) % CARC.length], 0)
    );
  }
}
function drawDataCenterCampus({ c, W, H, S, lw2, D, X, Y, h0 }) {
  /* data centre campus: long data halls with rooftop coolers, a substation and backup generators inside a fence */
  const n = Math.max(2, Math.min(3, Math.round(H / S)));
  for (let r = 0; r < n; r++) {
    const fy = 0.08 + r * (0.84 / n),
      fd = 0.84 / n - 0.06;
    D.add(X(0.36), Y(fy + fd / 2), () => {
      box3(c, X(0.05), Y(fy), W * 0.62, H * fd, 0, h0 * 0.55, '#5d6670', '#3f4852', 1);
      const q2 = Math.max(3, Math.round((W * 0.6) / (S * 0.2)));
      for (let q = 0; q < q2; q++) {
        box3(
          c,
          X(0.07) + (W * 0.58 * (q + 0.2)) / q2,
          Y(fy) + H * fd * 0.25,
          ((W * 0.58) / q2) * 0.55,
          H * fd * 0.5,
          h0 * 0.55,
          S * 0.05,
          '#e6e8ea',
          '#aab3bd',
          0
        );
      }
    });
  }
  for (let r = 0; r < 2; r++)
    for (let q = 0; q < 2; q++)
      D.add(X(0.76 + q * 0.1), Y(0.12 + r * 0.14), () =>
        box3(
          c,
          X(0.74 + q * 0.1),
          Y(0.1 + r * 0.14),
          W * 0.07,
          H * 0.08,
          0,
          S * 0.14,
          '#8a939c',
          '#6f777f',
          0
        )
      );
  for (let q = 0; q < 3; q++)
    D.add(X(0.84), Y(0.5 + q * 0.13), () =>
      box3(c, X(0.74), Y(0.46 + q * 0.13), W * 0.2, H * 0.08, 0, S * 0.1, '#e8c35a', '#c9a227', 0)
    );
  D.add(X(0.5), Y(0.99), () => {
    for (const [p, q, r2, s2] of [
      [0.03, 0.03, 0.97, 0.03],
      [0.03, 0.97, 0.97, 0.97],
      [0.03, 0.03, 0.03, 0.97],
      [0.97, 0.03, 0.97, 0.97],
    ])
      seg(c, P(X(p), Y(q), S * 0.08), P(X(r2), Y(s2), S * 0.08), '#9aa3ab', lw2 * 0.8);
  });
}
function drawBiotechCampus({ c, W, H, S, gl, ac, rf, D, X, Y, m, h0 }) {
  /* biotech campus: a ribbed glass lab tower with rooftop plant, a second lab block with fume stacks, a glass greenhouse dome on a podium, pond, lawn, bike racks and nitrogen tanks */
  Rc(c, X(0.05), Y(0.5), W * 0.46, H * 0.44, '#7fcf5f');
  Ci(c, X(0.3), Y(0.8), m * 0.08, '#64b8ec');
  Rc(c, X(0.05), Y(0.46), W * 0.9, H * 0.04, '#e4e1da');
  Rc(c, X(0.5), Y(0.05), W * 0.04, H * 0.9, '#e4e1da');
  for (const [fx, fy] of [
    [0.1, 0.58],
    [0.44, 0.9],
    [0.12, 0.9],
    [0.44, 0.6],
  ])
    D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.09));
  D.add(X(0.27), Y(0.25), () => {
    box3(c, X(0.08), Y(0.08), W * 0.38, H * 0.34, 0, S * 0.14, '#e8ebee', '#cfd5db', 1);
    owins(c, X(0.08), Y(0.08), W * 0.38, H * 0.34, 0, S * 0.14, 0, '#8fc3e8');
    cyl(c, X(0.27), Y(0.25), m * 0.15, S * 0.08, '#dfe9ee', 0, S * 0.14);
    cyl(c, X(0.27), Y(0.25), m * 0.14, S * 0.18, 'rgba(170,220,240,.85)', 1, S * 0.22);
    const p = P(X(0.27), Y(0.25), S * 0.22);
    scr(c, () => {
      c.strokeStyle = 'rgba(255,255,255,.55)';
      c.lineWidth = Math.max(0.6, S * 0.012);
      for (let k = -2; k <= 2; k++) {
        c.beginPath();
        c.ellipse(
          p[0] + k * m * 0.05,
          p[1],
          Math.max(1, m * 0.03 * (3 - Math.abs(k))),
          m * 0.08,
          0,
          Math.PI,
          0
        );
        c.stroke();
      }
    });
  }); // greenhouse dome on a podium
  D.add(X(0.73), Y(0.24), () => {
    const th2 = h0 * 2.2,
      bx = X(0.58),
      by = Y(0.08),
      bw = W * 0.3,
      bd = H * 0.3;
    box3(c, bx, by, bw, bd, 0, th2, rf, gl, 1);
    owins(c, bx, by, bw, bd, 0, th2, 1, shade(gl, -0.18));
    faceDo(c, bx, by, bw, bd, () => {
      c.fillStyle = 'rgba(255,255,255,.5)';
      for (let k = 1; k < 6; k++) c.fillRect(bx + (bw * k) / 6, by + bd - th2, Math.max(0.8, S * 0.02), th2);
    }); // vertical fins
    box3(c, bx + bw * 0.15, by + bd * 0.15, bw * 0.45, bd * 0.5, th2, S * 0.1, '#c9ced3', '#9aa3ab', 0);
    for (let k = 0; k < 2; k++)
      cyl(c, bx + bw * 0.75, by + bd * (0.3 + k * 0.35), S * 0.04, S * 0.12, '#9aa3ab', 0, th2);
    box3(c, bx, by + bd - S * 0.02, bw, S * 0.04, th2 * 0.3, S * 0.03, ac, ac, 0);
  }); // lab tower with fins, roof plant and a coloured band
  D.add(X(0.75), Y(0.74), () => {
    const bx = X(0.6),
      by = Y(0.56),
      bw = W * 0.32,
      bd = H * 0.34,
      h2 = h0 * 1.1;
    box3(c, bx, by, bw, bd, 0, h2, '#f4f6f8', shade(gl, 0.25), 1);
    owins(c, bx, by, bw, bd, 0, h2, 1, shade(gl, -0.1));
    for (let k = 0; k < 4; k++) {
      const px = bx + bw * (0.15 + k * 0.22),
        py = by + bd * 0.3;
      seg(c, P(px, py, h2), P(px, py, h2 + S * 0.22), '#9aa3ab', Math.max(1, S * 0.035));
      sdot(c, P(px, py, h2 + S * 0.22), Math.max(0.8, S * 0.02), '#5d6670');
    }
  }); // lab block with fume stacks
  for (let k = 0; k < 2; k++)
    D.add(X(0.56 + k * 0.06), Y(0.5), () =>
      cyl(c, X(0.56 + k * 0.06), Y(0.5), S * 0.05, S * 0.22, '#eef1f4', 1)
    ); // nitrogen tanks
  for (let k = 0; k < 5; k++)
    D.add(X(0.08 + k * 0.04), Y(0.47), () =>
      seg(
        c,
        P(X(0.08 + k * 0.04), Y(0.47), 0),
        P(X(0.08 + k * 0.04), Y(0.47), S * 0.06),
        '#5d6670',
        Math.max(0.6, S * 0.015)
      )
    );
}
function drawResearchParkCampus({ c, W, H, S, gl, rf, D, X, Y, m, h0, wing }) {
  /* research park: three lab buildings joined by glass sky-bridges round a green, with a tall research tower */
  Rc(c, X(0.3), Y(0.3), W * 0.4, H * 0.4, '#7fcf5f');
  for (const [fx, fy] of [
    [0.4, 0.45],
    [0.58, 0.55],
  ])
    D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.1));
  wing(0.06, 0.06, 0.4, 0.22, h0 * 0.8, 0);
  wing(0.56, 0.06, 0.38, 0.22, h0 * 0.8, 1);
  wing(0.06, 0.72, 0.4, 0.22, h0 * 0.8, 1);
  D.add(X(0.51), Y(0.17), () =>
    box3(
      c,
      X(0.46),
      Y(0.12),
      W * 0.1,
      H * 0.08,
      h0 * 0.45,
      S * 0.08,
      'rgba(200,235,250,.8)',
      'rgba(150,205,235,.8)',
      0
    )
  );
  D.add(X(0.17), Y(0.5), () =>
    box3(
      c,
      X(0.12),
      Y(0.28),
      W * 0.08,
      H * 0.44,
      h0 * 0.45,
      S * 0.08,
      'rgba(200,235,250,.8)',
      'rgba(150,205,235,.8)',
      0
    )
  );
  D.add(X(0.75), Y(0.8), () => {
    box3(c, X(0.62), Y(0.66), W * 0.26, H * 0.26, 0, h0 * 2, rf, gl, 1);
    owins(c, X(0.62), Y(0.66), W * 0.26, H * 0.26, 0, h0 * 2, 1, shade(gl, -0.2));
    box3(c, X(0.66), Y(0.7), W * 0.18, H * 0.18, h0 * 2, h0 * 0.4, rf, shade(gl, 0.1), 0);
    cyl(c, X(0.75), Y(0.79), m * 0.05, S * 0.04, '#eef1f4', 1, h0 * 2.4);
  });
}
