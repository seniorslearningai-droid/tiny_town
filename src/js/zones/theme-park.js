/* theme park helpers */
const TPC = ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c', '#7a5cd6', '#f28c28', '#ffffff', '#14a3a3'];
function tpCrowd(c, cx, cy, rx, ry, n, t, sd, S) {
  for (let k = 0; k < n; k++) {
    const sp = 0.25 + hh(sd + k, 700) * 0.3,
      an = t * sp * (k % 2 ? 1 : -1) + hh(sd + k, 701) * 6.3,
      px = cx + Math.cos(an) * rx * (0.4 + 0.6 * hh(sd + k, 702)),
      py = cy + Math.sin(an) * ry * (0.4 + 0.6 * hh(sd + k, 703));
    sdot(c, P(px, py, S * 0.04), Math.max(1, S * 0.03), TPC[(sd + k) % TPC.length]);
    sdot(c, P(px, py, S * 0.08), Math.max(0.8, S * 0.022), '#f1c27d');
  }
}
function tpQueue(c, x, y, w, d, S, t, sd) {
  Rc(c, x, y, w, d, '#d6cdbd');
  const rows = Math.max(2, Math.round(d / (S * 0.1)));
  for (let r = 1; r < rows; r++) {
    const ry = y + (d * r) / rows;
    seg(
      c,
      P(r % 2 ? x : x + w * 0.15, ry, S * 0.06),
      P(r % 2 ? x + w * 0.85 : x + w, ry, S * 0.06),
      '#9aa0a8',
      Math.max(0.6, S * 0.012)
    );
  }
  for (let k = 0; k < rows * 3; k++) {
    const r = k % rows,
      f = (k * 0.37 + t * 0.05) % 1,
      px = x + w * (0.08 + 0.84 * f),
      py = y + (d * (r + 0.5)) / rows;
    sdot(c, P(px, py, S * 0.04), Math.max(0.9, S * 0.026), TPC[(sd + k) % TPC.length]);
    sdot(c, P(px, py, S * 0.07), Math.max(0.7, S * 0.019), '#f1c27d');
  }
}
function tpKiosk(c, x, y, S, col, kind) {
  box3(c, x, y, S * 0.22, S * 0.16, 0, S * 0.16, '#ffffff', '#e6e6e6', 1);
  faceDo(c, x, y, S * 0.22, S * 0.16, () => {
    c.fillStyle = 'rgba(43,47,54,.8)';
    c.fillRect(x + S * 0.03, y + S * 0.16 - S * 0.12, S * 0.16, S * 0.06);
  });
  for (let k = 0; k < 4; k++)
    box3(
      c,
      x - S * 0.01 + k * S * 0.06,
      y - S * 0.01,
      S * 0.06,
      S * 0.2,
      S * 0.16,
      S * 0.03,
      k % 2 ? '#ffffff' : col,
      k % 2 ? '#e6e6e6' : shade(col, -0.2),
      0
    );
  if (kind === 1) {
    const p = P(x + S * 0.11, y + S * 0.08, S * 0.32);
    sdot(c, p, Math.max(2, S * 0.07), '#f5c518');
    sdot(c, P(x + S * 0.11, y + S * 0.08, S * 0.36), Math.max(1.2, S * 0.04), '#e5484d');
  } else if (kind === 2) {
    const p = P(x + S * 0.11, y + S * 0.08, S * 0.3);
    sdot(c, p, Math.max(2, S * 0.06), '#ff8fa3');
  }
}
function tpLamp(c, x, y, S, t) {
  seg(c, P(x, y, 0), P(x, y, S * 0.34), '#2b2f36', Math.max(1, S * 0.025));
  sdot(c, P(x, y, S * 0.36), Math.max(1.3, S * 0.045), '#ffe9a8');
  for (const s2 of [-1, 1]) sdot(c, P(x + s2 * S * 0.05, y, S * 0.26), Math.max(1.2, S * 0.04), '#ff8fa3');
}
function drawThemeParkModule(c, tp, v, x, y, W, S, t, sd, D, X, Y, lw2) {
  Rc(c, X(0.03), Y(0.03), W * 0.94, W * 0.94, '#e8d5b0');
  if (v === 0) {
    /* big wheel */ tpQueue(c, X(0.06), Y(0.84), W * 0.34, W * 0.12, S, t, sd);
    D.add(X(0.82), Y(0.86), () => tpKiosk(c, X(0.78), Y(0.82), S, '#3d8bfd', 1));
    const cx = X(0.5),
      cy = Y(0.5),
      R = W * 0.36,
      hz = R + W * 0.06;
    D.add(cx, cy, () => {
      for (const s2 of [-1, 1])
        seg(c, P(cx - W * 0.15 * s2, cy, 0), P(cx, cy, hz), '#9aa3ab', Math.max(1.5, S * 0.04));
      const ctr = P(cx, cy, hz);
      for (let k = 0; k < 10; k++) {
        const a = t * 0.4 + k * 0.628,
          p = P(cx + Math.cos(a) * R, cy, hz + Math.sin(a) * R);
        seg(c, ctr, p, '#cfd6dc', lw2);
        sdot(c, p, Math.max(1.5, S * 0.06), ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c', '#7a5cd6'][k % 5]);
      }
      scr(c, () => {
        c.strokeStyle = '#e5484d';
        c.lineWidth = Math.max(1.2, S * 0.03);
        c.beginPath();
        for (let k = 0; k <= 24; k++) {
          const a = (k / 24) * 6.283,
            p = P(cx + Math.cos(a) * R, cy, hz + Math.sin(a) * R);
          k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
        }
        c.stroke();
      });
    });
  } else if (v === 1) {
    /* roller coaster loop and lift hill */ D.add(X(0.5), Y(0.55), () =>
      tpCrowd(c, X(0.5), Y(0.5), W * 0.2, W * 0.16, 6, t, sd, S)
    );
    const path = [];
    for (let k = 0; k <= 48; k++) {
      const a = (k / 48) * 6.283;
      path.push([
        X(0.5) + Math.cos(a) * W * 0.38,
        Y(0.5) + Math.sin(a) * W * 0.32,
        W *
          (0.18 +
            0.16 * Math.max(0, Math.sin(a)) +
            (Math.abs(a - 4.7) < 0.6 ? 0.25 * Math.cos((a - 4.7) * 2.6) : 0)),
      ]);
    }
    D.add(X(0.5), Y(0.5), () => {
      for (let k = 0; k < 48; k += 4) {
        const [px2, py2, pz2] = path[k];
        seg(c, P(px2, py2, 0), P(px2, py2, pz2), '#8a939c', Math.max(0.8, S * 0.02));
      }
      scr(c, () => {
        c.strokeStyle = '#f28c28';
        c.lineWidth = Math.max(1.5, S * 0.05);
        c.beginPath();
        path.forEach(([px2, py2, pz2], k) => {
          const p = P(px2, py2, pz2);
          k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
        });
        c.stroke();
      });
      const n = ((t * 8) % 48) | 0;
      for (let q = 0; q < 3; q++) {
        const [px2, py2, pz2] = path[(n + q) % 48];
        sdot(c, P(px2, py2, pz2 + S * 0.04), Math.max(1.5, S * 0.05), '#e5484d');
      }
    });
  } else if (v === 2) {
    /* drop tower */ tpQueue(c, X(0.56), Y(0.06), W * 0.38, W * 0.14, S, t, sd);
    D.add(X(0.15), Y(0.2), () => tpKiosk(c, X(0.08), Y(0.12), S, '#f28c28', 2));
    const cx = X(0.5),
      cy = Y(0.5),
      hz = W * 1.1;
    D.add(cx, cy, () => {
      cyl(c, cx, cy, W * 0.16, W * 0.05, '#cfd6dc');
      cyl(c, cx, cy, W * 0.04, hz, '#9aa3ab', 0, W * 0.05);
      cyl(c, cx, cy, W * 0.06, W * 0.06, '#e5484d', 1, hz);
      const ph = (t * 0.35) % 1,
        zz =
          ph < 0.6
            ? W * 0.15 + (ph / 0.6) * (hz - W * 0.3)
            : hz - W * 0.15 - ((ph - 0.6) / 0.4) * (hz - W * 0.3);
      cyl(c, cx, cy, W * 0.09, W * 0.05, '#f5c518', 0, zz);
    });
    for (const f of [0.15, 0.85]) D.add(X(f), Y(0.85), () => treeAt(c, X(f), Y(0.85), S * 0.14));
  } else if (v === 3) {
    /* log flume */ for (let k = 0; k < 3; k++) {
      const a = t * 0.5 + k * 2.1 + 0.5,
        sx = X(0.5) + Math.cos(a) * W * 0.36,
        sy = Y(0.5) + Math.sin(a) * W * 0.3;
      if (Math.sin(t * 3 + k) > 0.6)
        D.add(sx, sy, () => sdot(c, P(sx, sy, S * 0.12), Math.max(2, S * 0.06), 'rgba(230,246,255,.85)'));
    }
    setM(c, GM);
    c.strokeStyle = '#4fa8de';
    c.lineWidth = W * 0.08;
    c.beginPath();
    c.ellipse(X(0.5), Y(0.5), W * 0.36, W * 0.3, 0, 0, 7);
    c.stroke();
    CURM = null;
    D.add(X(0.2), Y(0.5), () => {
      box3(c, X(0.08), Y(0.4), W * 0.2, W * 0.2, 0, W * 0.35, '#8a5a3c', '#6b4430', 1);
      seg(c, P(X(0.28), Y(0.5), W * 0.35), P(X(0.5), Y(0.8), 0), '#4fa8de', Math.max(2, S * 0.08));
    });
    for (let k = 0; k < 3; k++) {
      const a = t * 0.5 + k * 2.1;
      const px2 = X(0.5) + Math.cos(a) * W * 0.36,
        py2 = Y(0.5) + Math.sin(a) * W * 0.3;
      D.add(px2, py2, () =>
        box3(c, px2 - W * 0.04, py2 - W * 0.02, W * 0.08, W * 0.04, 0, W * 0.03, '#a0522d', '#8b4513', 0)
      );
    }
    D.add(X(0.5), Y(0.5), () => treeAt(c, X(0.5), Y(0.5), S * 0.18));
  } else if (v === 4) {
    /* bumper cars pavilion and carousel */ D.add(X(0.75), Y(0.25), () =>
      tpKiosk(c, X(0.66), Y(0.16), S, '#7a5cd6', 1)
    );
    D.add(X(0.3), Y(0.82), () => tpCrowd(c, X(0.3), Y(0.8), W * 0.2, W * 0.1, 6, t, sd, S));
    D.add(X(0.3), Y(0.3), () => {
      box3(c, X(0.08), Y(0.08), W * 0.44, W * 0.44, 0, W * 0.04, '#3a3f4a', '#2b2f36', 0);
      for (let k = 0; k < 4; k++) {
        const a = t * 0.8 + k * 1.6;
        box3(
          c,
          X(0.3) + Math.cos(a * 1.3) * W * 0.12 - W * 0.03,
          Y(0.3) + Math.sin(a) * W * 0.12 - W * 0.02,
          W * 0.06,
          W * 0.04,
          W * 0.04,
          W * 0.03,
          ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c'][k],
          '#333',
          0
        );
      }
      for (const [fx, fy] of [
        [0.08, 0.08],
        [0.52, 0.08],
        [0.08, 0.52],
        [0.52, 0.52],
      ])
        seg(c, P(X(fx), Y(fy), 0), P(X(fx), Y(fy), W * 0.2), '#cfd6dc', lw2);
      box3(c, X(0.08), Y(0.08), W * 0.44, W * 0.44, W * 0.2, W * 0.02, '#e5484d', '#c33a3f', 0);
    });
    D.add(X(0.72), Y(0.72), () => {
      const cx = X(0.72),
        cy = Y(0.72);
      cyl(c, cx, cy, W * 0.18, W * 0.04, '#f2e6c9');
      for (let k = 0; k < 6; k++) {
        const a = t + k * 1.05;
        sdot(
          c,
          P(cx + Math.cos(a) * W * 0.13, cy + Math.sin(a) * W * 0.13, W * 0.08),
          Math.max(1.2, S * 0.04),
          ['#e5484d', '#3d8bfd', '#f5c518'][k % 3]
        );
      }
      cyl(c, cx, cy, W * 0.025, W * 0.18, '#d4a017', 0, W * 0.04);
      cyl(c, cx, cy, W * 0.2, W * 0.07, '#3d8bfd', 1, W * 0.22);
    });
  } else if (v === 5) {
    /* fairy-tale castle */ const st2 = '#f2e6f0';
    D.add(X(0.5), Y(0.45), () => {
      box3(c, X(0.2), Y(0.2), W * 0.6, W * 0.45, 0, W * 0.3, st2, '#e0cce0', 1);
      for (const [fx, fy] of [
        [0.2, 0.2],
        [0.8, 0.2],
        [0.2, 0.65],
        [0.8, 0.65],
      ]) {
        cyl(c, X(fx), Y(fy), W * 0.07, W * 0.45, st2);
        cyl(c, X(fx), Y(fy), W * 0.08, W * 0.14, '#7a5cd6', 1, W * 0.45);
      }
      cyl(c, X(0.5), Y(0.42), W * 0.1, W * 0.6, st2);
      cyl(c, X(0.5), Y(0.42), W * 0.11, W * 0.2, '#e5484d', 1, W * 0.6);
      for (const [fx, fy] of [
        [0.2, 0.2],
        [0.8, 0.2],
        [0.5, 0.42],
      ]) {
        const p = P(X(fx), Y(fy), W * (fx === 0.5 ? 0.82 : 0.62));
        const wv = Math.sin(t * 3 + fx * 5) * S * 0.02;
        scr(c, () => {
          c.fillStyle = '#f5c518';
          c.beginPath();
          c.moveTo(p[0], p[1]);
          c.lineTo(p[0] + S * 0.12, p[1] + S * 0.03 + wv);
          c.lineTo(p[0], p[1] + S * 0.06);
          c.fill();
        });
      }
      faceDo(c, X(0.2), Y(0.2), W * 0.6, W * 0.45, () => {
        const fy = Y(0.65);
        c.fillStyle = '#5b3a26';
        c.beginPath();
        c.arc(X(0.5), fy - W * 0.1, W * 0.06, Math.PI, 0);
        c.fill();
        c.fillRect(X(0.44), fy - W * 0.1, W * 0.12, W * 0.1);
        c.fillStyle = '#bfe0f5';
        for (const f of [0.28, 0.68]) {
          c.beginPath();
          c.arc(X(f) + W * 0.02, fy - W * 0.2, W * 0.02, Math.PI, 0);
          c.fill();
          c.fillRect(X(f), fy - W * 0.2, W * 0.04, W * 0.06);
        }
      });
    });
    Ci(c, X(0.5), Y(0.8), W * 0.1, '#64b8ec');
    for (const f of [0.12, 0.88]) D.add(X(f), Y(0.88), () => treeAt(c, X(f), Y(0.88), S * 0.14));
    D.add(X(0.5), Y(0.85), () => tpCrowd(c, X(0.5), Y(0.86), W * 0.3, W * 0.06, 8, t, sd, S));
  } else if (v === 6) {
    /* wooden coaster: a white lattice of supports under a twisting out-and-back track */
    const path = [];
    for (let k = 0; k <= 60; k++) {
      const a = (k / 60) * 6.283;
      path.push([
        X(0.5) + Math.cos(a) * W * 0.4,
        Y(0.5) + Math.sin(a * 2) * W * 0.18 + Math.sin(a) * W * 0.15,
        W * (0.12 + 0.35 * Math.pow(Math.max(0, Math.sin(a + 0.6)), 2) + 0.08 * Math.cos(a * 3)),
      ]);
    }
    tpQueue(c, X(0.06), Y(0.8), W * 0.3, W * 0.14, S, t, sd);
    D.add(X(0.75), Y(0.88), () => tpKiosk(c, X(0.75), Y(0.82), S, '#e5484d', 0));
    D.add(X(0.5), Y(0.5), () => {
      for (let k = 0; k < 60; k += 3) {
        const [px2, py2, pz2] = path[k];
        seg(c, P(px2, py2, 0), P(px2, py2, pz2), '#efe6d6', Math.max(1, S * 0.03));
        if (k % 6 === 0) {
          const [qx, qy, qz] = path[(k + 3) % 60];
          seg(c, P(px2, py2, 0), P(qx, qy, qz * 0.7), '#d9ccb6', Math.max(0.6, S * 0.015));
          seg(c, P(px2, py2, pz2 * 0.5), P(qx, qy, qz * 0.5), '#d9ccb6', Math.max(0.6, S * 0.015));
        }
      }
      scr(c, () => {
        c.strokeStyle = '#7a4e2d';
        c.lineWidth = Math.max(2, S * 0.06);
        c.beginPath();
        path.forEach(([px2, py2, pz2], k) => {
          const p = P(px2, py2, pz2);
          k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
        });
        c.stroke();
      });
      const n = ((t * 10) % 60) | 0;
      for (let q = 0; q < 4; q++) {
        const [px2, py2, pz2] = path[(n + q) % 60];
        sdot(c, P(px2, py2, pz2 + S * 0.05), Math.max(1.6, S * 0.055), q ? '#3d8bfd' : '#e5484d');
      }
    });
  } else if (v === 7) {
    /* water park: a wave pool with a beach, three twisting slides from a tower, loungers and umbrellas */
    RR(c, X(0.06), Y(0.36), W * 0.6, W * 0.56, S * 0.12, '#f2dfb0');
    RR(c, X(0.1), Y(0.4), W * 0.52, W * 0.48, S * 0.1, '#3fb4ea');
    setM(c, GM);
    c.strokeStyle = 'rgba(255,255,255,.7)';
    c.lineWidth = Math.max(0.8, S * 0.02);
    for (let k = 0; k < 4; k++) {
      const yy = Y(0.44) + ((t * 0.08 + k / 4) % 1) * W * 0.4;
      c.beginPath();
      c.moveTo(X(0.12), yy);
      c.lineTo(X(0.6), yy);
      c.stroke();
    }
    CURM = null;
    for (let k = 0; k < 5; k++) {
      const lx = X(0.7) + (k % 2) * W * 0.12,
        ly = Y(0.5) + (k >> 1) * W * 0.12;
      D.add(lx, ly, () => {
        box3(c, lx, ly, S * 0.06, S * 0.12, S * 0.02, S * 0.02, '#ffffff', '#e0e0e0', 0);
      });
    }
    D.add(X(0.88), Y(0.7), () => zUmb(c, X(0.88), Y(0.7), S * 0.6, '#f28c28', t));
    D.add(X(0.75), Y(0.2), () => {
      const tx = X(0.7),
        ty = Y(0.08),
        tw = W * 0.16,
        th = W * 0.45;
      for (const [ex, ey] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ])
        seg(
          c,
          P(tx + tw * ex, ty + tw * ey, 0),
          P(tx + tw * ex, ty + tw * ey, th),
          '#9aa0a8',
          Math.max(1, S * 0.03)
        );
      box3(c, tx, ty, tw, tw, th, S * 0.03, '#f5c518', '#d9a90f', 0);
      box3(c, tx, ty, tw, tw, th + S * 0.2, S * 0.03, '#3d8bfd', '#2a6fd6', 0);
      for (const [k, col] of [
        [0, '#e5484d'],
        [1, '#3fb85c'],
        [2, '#7a5cd6'],
      ]) {
        const pts = [];
        for (let q = 0; q <= 20; q++) {
          const f = q / 20,
            an = f * (5 + k) + k * 2;
          pts.push(
            P(
              tx + tw / 2 - f * W * (0.25 + k * 0.12) + Math.cos(an) * W * 0.07,
              ty + tw / 2 + f * W * (0.3 + k * 0.05) + Math.sin(an) * W * 0.05,
              th * (1 - f)
            )
          );
        }
        scr(c, () => {
          c.strokeStyle = col;
          c.lineWidth = Math.max(2, S * 0.07);
          c.lineCap = 'round';
          c.beginPath();
          pts.forEach((p, q) => (q ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
          c.stroke();
          c.lineCap = 'butt';
        });
      }
    });
    D.add(X(0.35), Y(0.65), () => tpCrowd(c, X(0.36), Y(0.64), W * 0.22, W * 0.18, 10, t, sd, S));
  } else if (v === 8) {
    /* swing ride: a tall pole with a spinning crown and chairs flying out on chains */
    Ci(c, X(0.5), Y(0.5), W * 0.36, '#d6cdbd');
    Ci(c, X(0.5), Y(0.5), W * 0.3, '#e8d5b0');
    const cx = X(0.5),
      cy = Y(0.5),
      hz = W * 0.55,
      R = W * 0.3;
    tpQueue(c, X(0.06), Y(0.84), W * 0.36, W * 0.12, S, t, sd);
    D.add(cx, cy, () => {
      cyl(c, cx, cy, W * 0.04, hz, '#f2e6c9');
      const tilt = Math.sin(t * 0.5) * W * 0.03;
      cyl(c, cx, cy, W * 0.14, W * 0.05, '#e5484d', 1, hz);
      for (let k = 0; k < 12; k++) {
        const an = t * 1.6 + k * 0.524,
          top = P(cx + Math.cos(an) * W * 0.12, cy + Math.sin(an) * W * 0.12, hz),
          ch = P(cx + Math.cos(an) * R, cy + Math.sin(an) * R, hz * 0.45 + tilt * Math.cos(an));
        seg(c, top, ch, '#cfd6dc', Math.max(0.5, S * 0.01));
        sdot(c, ch, Math.max(1.3, S * 0.045), TPC[k % 6]);
      }
      sdot(c, P(cx, cy, hz + W * 0.12), Math.max(1.5, S * 0.05), '#f5c518');
    });
    for (const [fx, fy] of [
      [0.88, 0.12],
      [0.9, 0.88],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.13));
  } else if (v === 9) {
    /* haunted house: a crooked dark mansion with a tower, glowing windows, bare trees, gravestones and fog */
    Rc(c, X(0.06), Y(0.06), W * 0.88, W * 0.88, '#5a6b4a');
    const gl = 0.6 + 0.4 * Math.abs(Math.sin(t * 2.3));
    D.add(X(0.5), Y(0.4), () => {
      const bx = X(0.18),
        by = Y(0.14),
        bw = W * 0.56,
        bd = W * 0.38,
        h = W * 0.3;
      box3(c, bx, by, bw, bd, 0, h, '#4b3f5a', '#3a3048', 1);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        for (let r = 0; r < 2; r++)
          for (let q = 0; q < 4; q++) {
            c.fillStyle = (q + r) % 2 ? 'rgba(255,214,90,' + gl + ')' : '#2a2236';
            c.fillRect(bx + bw * (0.1 + q * 0.22), fy - h * (0.4 + r * 0.38), bw * 0.1, h * 0.2);
          }
        c.fillStyle = '#1d1626';
        c.beginPath();
        c.arc(bx + bw * 0.5, fy - h * 0.2, bw * 0.06, Math.PI, 0);
        c.fill();
        c.fillRect(bx + bw * 0.44, fy - h * 0.2, bw * 0.12, h * 0.2);
      });
      gable(
        c,
        bx - S * 0.02,
        by - S * 0.02,
        bw + S * 0.04,
        bd + S * 0.04,
        h,
        W * 0.16,
        '#2a2236',
        '#1d1626',
        '#4b3f5a'
      );
      const tx = X(0.66),
        ty = Y(0.1);
      box3(c, tx, ty, W * 0.12, W * 0.12, 0, h * 1.5, '#4b3f5a', '#3a3048', 1);
      const ap = P(tx + W * 0.06, ty + W * 0.06, h * 1.5 + W * 0.2);
      setM(c, SCR);
      poly(c, [P(tx, ty + W * 0.12, h * 1.5), P(tx + W * 0.12, ty + W * 0.12, h * 1.5), ap], '#2a2236');
      poly(c, [P(tx + W * 0.12, ty, h * 1.5), P(tx + W * 0.12, ty + W * 0.12, h * 1.5), ap], '#1d1626');
      CURM = null;
    });
    for (let k = 0; k < 6; k++) {
      const gx = X(0.12 + k * 0.13),
        gy = Y(0.68 + (k % 2) * 0.08);
      D.add(gx, gy, () => {
        box3(c, gx, gy, S * 0.06, S * 0.02, 0, S * 0.08, '#9aa0a8', '#7d868f', 0);
      });
    }
    for (const [fx, fy] of [
      [0.1, 0.3],
      [0.88, 0.6],
      [0.85, 0.85],
    ])
      D.add(X(fx), Y(fy), () => {
        const b0 = P(X(fx), Y(fy), 0),
          b1 = P(X(fx), Y(fy), S * 0.3);
        seg(c, b0, b1, '#3a2a20', Math.max(1.2, S * 0.04));
        for (const s2 of [-1, 1]) {
          seg(
            c,
            P(X(fx), Y(fy), S * 0.22),
            P(X(fx) + s2 * S * 0.1, Y(fy), S * 0.34),
            '#3a2a20',
            Math.max(0.8, S * 0.02)
          );
        }
      });
    setM(c, GM);
    c.fillStyle = 'rgba(235,235,250,.35)';
    for (let k = 0; k < 3; k++) {
      c.beginPath();
      c.ellipse(X(0.3 + k * 0.2) + Math.sin(t * 0.3 + k) * W * 0.04, Y(0.82), W * 0.12, W * 0.04, 0, 0, 7);
      c.fill();
    }
    CURM = null;
    tpQueue(c, X(0.55), Y(0.86), W * 0.36, W * 0.1, S, t, sd);
  } else if (v === 10) {
    /* main street: a row of coloured shop fronts with awnings, a food court with umbrellas, a balloon seller and a parade mascot */
    Rc(c, X(0.06), Y(0.06), W * 0.88, W * 0.88, '#ead9bd');
    for (let k = 0; k < 4; k++) {
      const bx = X(0.06 + k * 0.22),
        bw = W * 0.2,
        col = ['#f28c8c', '#8cc8f2', '#f2d68c', '#a8e0a0'][k],
        h = W * (0.24 + 0.06 * (k % 2));
      D.add(bx + bw / 2, Y(0.2), () => {
        box3(c, bx, Y(0.08), bw, W * 0.22, 0, h, col, shade(col, -0.12), 1);
        faceDo(c, bx, Y(0.08), bw, W * 0.22, () => {
          const fy = Y(0.3);
          c.fillStyle = '#bfe0f5';
          c.fillRect(bx + bw * 0.1, fy - h * 0.45, bw * 0.5, h * 0.3);
          c.fillStyle = '#5b3a26';
          c.fillRect(bx + bw * 0.68, fy - h * 0.45, bw * 0.2, h * 0.45);
          c.fillStyle = '#ffffff';
          c.fillRect(bx + bw * 0.1, fy - h * 0.72, bw * 0.8, h * 0.1);
          c.fillStyle = '#ffffff';
          c.fillRect(bx + bw * 0.15, fy - h * 0.95, bw * 0.2, h * 0.14);
          c.fillRect(bx + bw * 0.6, fy - h * 0.95, bw * 0.2, h * 0.14);
        });
        box3(c, bx, Y(0.08), bw, W * 0.22, h, S * 0.04, shade(col, -0.25), shade(col, -0.3), 0);
        for (let q = 0; q < 4; q++)
          box3(
            c,
            bx + (bw * q) / 4,
            Y(0.3),
            bw / 4,
            S * 0.08,
            h * 0.5,
            S * 0.025,
            q % 2 ? '#ffffff' : shade(col, -0.2),
            '#ddd',
            0
          );
      });
    }
    for (let q = 0; q < 4; q++) {
      const ux = X(0.2 + q * 0.2),
        uy = Y(0.62 + (q % 2) * 0.12);
      D.add(ux, uy, () => {
        zUmb(c, ux, uy, S * 0.55, TPC[q], t);
        box3(c, ux - S * 0.06, uy - S * 0.06, S * 0.12, S * 0.12, S * 0.08, S * 0.015, '#ffffff', '#ddd', 0);
      });
    }
    D.add(X(0.88), Y(0.85), () => {
      const bx = X(0.88),
        by = Y(0.85);
      sdot(c, P(bx, by, S * 0.06), Math.max(1.1, S * 0.035), '#3d8bfd');
      for (let k = 0; k < 5; k++) {
        const bz = S * (0.35 + 0.05 * Math.sin(t * 2 + k)),
          ox = (k - 2) * S * 0.035;
        seg(c, P(bx, by, S * 0.1), P(bx + ox, by, bz), '#ffffff', Math.max(0.5, S * 0.008));
        sdot(c, P(bx + ox, by, bz), Math.max(1.4, S * 0.045), TPC[k]);
      }
    });
    const mx = X(0.5) + Math.sin(t * 0.4) * W * 0.3;
    D.add(mx, Y(0.45), () => {
      sdot(c, P(mx, Y(0.45), S * 0.08), Math.max(2, S * 0.07), '#8a5a3c');
      sdot(c, P(mx, Y(0.45), S * 0.18), Math.max(1.8, S * 0.06), '#8a5a3c');
      for (const s2 of [-1, 1])
        sdot(c, P(mx + s2 * S * 0.04, Y(0.45), S * 0.23), Math.max(1, S * 0.03), '#8a5a3c');
    });
    D.add(X(0.5), Y(0.5), () => tpCrowd(c, X(0.5), Y(0.5), W * 0.36, W * 0.1, 12, t, sd, S));
  } else {
    /* pirate lagoon: a galleon swing ride on an A-frame beside a lagoon with a moored pirate ship and palm trees */
    RR(c, X(0.06), Y(0.5), W * 0.6, W * 0.42, S * 0.1, '#2f9fd6');
    setM(c, GM);
    c.fillStyle = '#f2dfb0';
    c.beginPath();
    c.ellipse(X(0.36), Y(0.71), W * 0.32, W * 0.23, 0, 0, 7);
    c.fill();
    c.fillStyle = '#2f9fd6';
    c.beginPath();
    c.ellipse(X(0.36), Y(0.71), W * 0.27, W * 0.18, 0, 0, 7);
    c.fill();
    CURM = null;
    D.add(X(0.36), Y(0.72), () => {
      const sx = X(0.24),
        sy = Y(0.66),
        bob = Math.sin(t * 1.5) * S * 0.01;
      box3(c, sx, sy, W * 0.26, W * 0.1, bob, S * 0.1, '#7a4e2d', '#5b3a20', 0);
      seg(
        c,
        P(sx + W * 0.13, sy + W * 0.05, S * 0.1),
        P(sx + W * 0.13, sy + W * 0.05, S * 0.5),
        '#5b3a20',
        Math.max(1, S * 0.03)
      );
      const p = P(sx + W * 0.13, sy + W * 0.05, S * 0.45);
      scr(c, () => {
        c.fillStyle = '#f2ecdf';
        c.fillRect(p[0] - S * 0.1, p[1], S * 0.2, S * 0.14);
        c.fillStyle = '#2b2f36';
        c.fillRect(p[0] - S * 0.03, p[1] - S * 0.12, S * 0.08, S * 0.05);
      });
    });
    D.add(X(0.78), Y(0.3), () => {
      const ax = X(0.78),
        ay = Y(0.3),
        hz = W * 0.4;
      for (const s2 of [-1, 1]) {
        seg(
          c,
          P(ax - W * 0.12, ay + s2 * W * 0.1, 0),
          P(ax, ay + s2 * W * 0.1, hz),
          '#9aa0a8',
          Math.max(1.2, S * 0.035)
        );
        seg(
          c,
          P(ax + W * 0.12, ay + s2 * W * 0.1, 0),
          P(ax, ay + s2 * W * 0.1, hz),
          '#9aa0a8',
          Math.max(1.2, S * 0.035)
        );
      }
      seg(c, P(ax, ay - W * 0.1, hz), P(ax, ay + W * 0.1, hz), '#9aa0a8', Math.max(1.2, S * 0.035));
      const sw = Math.sin(t * 1.4) * 1.1,
        L = hz * 0.8,
        bx = ax + Math.sin(sw) * L,
        bz = hz - Math.cos(sw) * L;
      seg(c, P(ax, ay, hz), P(bx, ay, bz), '#5b3a20', Math.max(1, S * 0.03));
      box3(
        c,
        bx - W * 0.12,
        ay - W * 0.06,
        W * 0.24,
        W * 0.12,
        bz - S * 0.06,
        S * 0.1,
        '#a0522d',
        '#7a3e22',
        0
      );
      const mp = P(bx, ay, bz + S * 0.04);
      scr(c, () => {
        c.fillStyle = '#2b2f36';
        c.fillRect(mp[0] - S * 0.02, mp[1] - S * 0.2, S * 0.04, S * 0.16);
        c.fillStyle = '#e5484d';
        c.fillRect(mp[0], mp[1] - S * 0.2, S * 0.08, S * 0.05);
      });
    });
    for (const [fx, fy] of [
      [0.72, 0.62],
      [0.88, 0.8],
      [0.6, 0.9],
    ])
      D.add(X(fx), Y(fy), () => {
        const b0 = P(X(fx), Y(fy), 0),
          b1 = P(X(fx) + S * 0.03, Y(fy), S * 0.36);
        seg(c, b0, b1, '#8a5a3c', Math.max(1.2, S * 0.035));
        for (let k = 0; k < 5; k++) {
          const an = k * 1.26;
          scr(c, () => {
            c.strokeStyle = '#3fb85c';
            c.lineWidth = Math.max(1.2, S * 0.035);
            c.beginPath();
            c.moveTo(b1[0], b1[1]);
            c.quadraticCurveTo(
              b1[0] + Math.cos(an) * S * 0.1,
              b1[1] - S * 0.05,
              b1[0] + Math.cos(an) * S * 0.16,
              b1[1] + S * 0.04 + Math.sin(an) * S * 0.03
            );
            c.stroke();
          });
        }
      });
    tpQueue(c, X(0.62), Y(0.06), W * 0.32, W * 0.1, S, t, sd);
  }
  /* every attraction gets lamps with hanging flowers at its corners */
  for (const [fx, fy] of [
    [0.05, 0.05],
    [0.95, 0.95],
  ])
    D.add(X(fx), Y(fy), () => tpLamp(c, X(fx), Y(fy), S, t));
}
/* theme park: a figure-eight roller coaster, a big wheel, a carousel, a drop tower, a fairy-tale castle, food stalls, balloons and crowds */
function theme3d(c, x, y, W, S, t) {
  lot(c, x, y, W, '#6dd056');
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + W * f,
    lw = Math.max(0.8, S * 0.015);
  Rc(c, X(0.05), Y(0.47), W * 0.9, W * 0.06, '#e9d8b0');
  Rc(c, X(0.47), Y(0.05), W * 0.06, W * 0.9, '#e9d8b0');
  prim(c, X(0.5), Y(0.5), () => {
    c.fillStyle = '#e9d8b0';
    c.beginPath();
    c.ellipse(X(0.5), Y(0.5), W * 0.11, W * 0.11, 0, 0, 7);
    c.fill();
  });
  /* roller coaster */
  D.add(X(0.75), Y(0.25), () => {
    const n = 72,
      cpt = (u) => {
        const a = u * Math.PI * 2;
        return [
          X(0.75) + Math.sin(a) * W * 0.18,
          Y(0.25) + Math.sin(2 * a) * W * 0.13,
          W * (0.08 + 0.14 * (0.5 + 0.5 * Math.sin(3 * a + 1))),
        ];
      };
    for (let k = 0; k < n; k += 3) {
      const [px, py, pz] = cpt(k / n);
      seg(c, P(px, py, 0), P(px, py, pz), '#9aa3ab', Math.max(0.8, S * 0.012));
    }
    const pts = [];
    for (let k = 0; k <= n; k++) {
      const [px, py, pz] = cpt(k / n);
      pts.push(P(px, py, pz));
    }
    scr(c, () => {
      c.lineJoin = 'round';
      c.strokeStyle = '#b8322a';
      c.lineWidth = Math.max(2, W * 0.012);
      c.beginPath();
      pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
      c.stroke();
      c.strokeStyle = '#e5484d';
      c.lineWidth = Math.max(1, W * 0.005);
      c.stroke();
    });
    const u0 = (t * 0.09) % 1;
    for (let k = 0; k < 4; k++) {
      const [px, py, pz] = cpt((u0 + k * 0.012) % 1);
      box3(
        c,
        px - W * 0.012,
        py - W * 0.01,
        W * 0.024,
        W * 0.02,
        pz,
        W * 0.014,
        ['#f5c518', '#3d8bfd', '#3fb85c', '#7a5cd6'][k],
        '#333',
        0
      );
    }
  });
  /* big wheel */
  D.add(X(0.25), Y(0.25), () => {
    const cx = X(0.25),
      cy = Y(0.25),
      R = W * 0.17,
      zc = W * 0.22;
    for (const e of [-1, 1])
      for (const a of [-1, 1])
        seg(
          c,
          P(cx + a * W * 0.09, cy + e * W * 0.04, 0),
          P(cx, cy + e * W * 0.015, zc),
          '#7d868f',
          Math.max(1.2, S * 0.025)
        );
    const rim = [];
    for (let k = 0; k <= 36; k++) {
      const a = (k / 36) * Math.PI * 2;
      rim.push(P(cx + Math.cos(a) * R, cy, zc + Math.sin(a) * R));
    }
    const hub = P(cx, cy, zc);
    scr(c, () => {
      c.strokeStyle = '#7a5cd6';
      c.lineWidth = Math.max(1.5, W * 0.008);
      c.beginPath();
      rim.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
      c.stroke();
      c.lineWidth = 0.8;
      c.strokeStyle = '#b8a6f0';
      for (let k = 0; k < 12; k++) {
        const a = t * 0.25 + (k / 12) * Math.PI * 2,
          q = P(cx + Math.cos(a) * R, cy, zc + Math.sin(a) * R);
        c.beginPath();
        c.moveTo(hub[0], hub[1]);
        c.lineTo(q[0], q[1]);
        c.stroke();
      }
    });
    for (let k = 0; k < 12; k++) {
      const a = t * 0.25 + (k / 12) * Math.PI * 2;
      box3(
        c,
        cx + Math.cos(a) * R - W * 0.012,
        cy - W * 0.012,
        W * 0.024,
        W * 0.024,
        zc + Math.sin(a) * R - W * 0.03,
        W * 0.025,
        ['#e5484d', '#f5c518', '#3d8bfd', '#3fb85c'][k % 4],
        '#555',
        0
      );
    }
    cyl(c, cx, cy, W * 0.015, W * 0.01, '#555', 0, zc - W * 0.005);
  });
  /* carousel */
  D.add(X(0.25), Y(0.75), () => {
    const cx = X(0.25),
      cy = Y(0.75),
      R = W * 0.12;
    cyl(c, cx, cy, R, W * 0.02, '#f2e8d5');
    const hs = [];
    for (let k = 0; k < 10; k++) {
      const a = t * 0.6 + (k / 10) * Math.PI * 2;
      hs.push([P(cx + Math.cos(a) * R * 0.8, cy + Math.sin(a) * R * 0.8, 0)[1], a, k]);
    }
    hs.sort((p, q) => p[0] - q[0]);
    for (const [, a, k] of hs) {
      const hx = cx + Math.cos(a) * R * 0.8,
        hy = cy + Math.sin(a) * R * 0.8,
        b = Math.sin(t * 3 + k) * W * 0.01;
      seg(c, P(hx, hy, W * 0.02), P(hx, hy, W * 0.12), '#e8c35a', Math.max(0.8, S * 0.012));
      box3(
        c,
        hx - W * 0.012,
        hy - W * 0.006,
        W * 0.024,
        W * 0.012,
        W * 0.05 + b,
        W * 0.018,
        ['#fff', '#ff8fa3', '#7fd3ff', '#f5c518'][k % 4],
        '#ccc',
        0
      );
    }
    cyl(c, cx, cy, W * 0.02, W * 0.1, '#e5484d', 0, W * 0.02);
    coneAt(c, cx, cy, R * 1.05, W * 0.12, W * 0.08, ['#e5484d', '#fff']);
    seg(c, P(cx, cy, W * 0.2), P(cx, cy, W * 0.25), '#ccc', 1);
    zDot(c, cx + W * 0.01, cy, W * 0.245, W * 0.008, '#f5c518');
  });
  /* drop tower */
  D.add(X(0.75), Y(0.75), () => {
    const cx = X(0.75),
      cy = Y(0.75),
      H = W * 0.6;
    box3(c, cx - W * 0.06, cy - W * 0.06, W * 0.12, W * 0.12, 0, W * 0.02, '#c9ccd1', '#9aa3ab', 0);
    box3(c, cx - W * 0.018, cy - W * 0.018, W * 0.036, W * 0.036, W * 0.02, H, '#c9ccd1', '#9aa3ab', 0);
    const f = (t * 0.35) % 1,
      zc = W * 0.03 + (f < 0.6 ? f / 0.6 : 1 - ((f - 0.6) / 0.4) * ((f - 0.6) / 0.4)) * (H - W * 0.08);
    cyl(c, cx, cy, W * 0.05, W * 0.03, '#f5c518', 0, zc);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      zDot(
        c,
        cx + Math.cos(a) * W * 0.05,
        cy + Math.sin(a) * W * 0.05,
        zc + W * 0.03,
        W * 0.006,
        CROWD[k % CROWD.length]
      );
    }
    box3(
      c,
      cx - W * 0.03,
      cy - W * 0.03,
      W * 0.06,
      W * 0.06,
      H + W * 0.02,
      W * 0.03,
      '#e5484d',
      '#c0392b',
      0
    );
    cbLamp(c, cx, cy, H + W * 0.06, ((t * 2) | 0) % 2 ? '#ff3b30' : '#ffd23f', 1, S);
  });
  /* castle in the middle */
  D.add(X(0.5), Y(0.5), () => {
    const cx = X(0.5),
      cy = Y(0.5);
    box3(c, cx - W * 0.06, cy - W * 0.05, W * 0.12, W * 0.1, 0, W * 0.1, '#f6e6f0', '#e3c6d9', 1);
    box3(
      c,
      cx - W * 0.02,
      cy + W * 0.05 - W * 0.001,
      W * 0.04,
      W * 0.002,
      0,
      W * 0.05,
      '#7a4f3a',
      '#7a4f3a',
      0
    );
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      const tx = cx + a * W * 0.06,
        ty = cy + b * W * 0.05;
      cyl(c, tx, ty, W * 0.022, W * 0.15, '#f6e6f0');
      coneAt(c, tx, ty, W * 0.028, W * 0.15, W * 0.07, ['#ff8fa3', '#e86f9a']);
    }
    cyl(c, cx, cy, W * 0.03, W * 0.18, '#f6e6f0', 0, W * 0.02);
    coneAt(c, cx, cy, W * 0.038, W * 0.2, W * 0.09, ['#7fa7ff', '#5a86e6']);
    cbFlag(c, cx, cy, W * 0.33, '#f5c518', t, S);
  });
  /* stalls, balloons, people */
  for (const [a, b, k] of [
    [0.42, 0.4, 0],
    [0.58, 0.62, 1],
    [0.4, 0.6, 2],
    [0.62, 0.38, 3],
    [0.12, 0.52, 4],
    [0.88, 0.46, 5],
  ])
    D.add(X(a), Y(b), () =>
      zUmb(c, X(a), Y(b), W * 0.3, ['#e5484d', '#f5c518', '#3d8bfd', '#3fb85c', '#ff8fa3', '#7a5cd6'][k], t)
    );
  for (let k = 0; k < 3; k++) {
    const bx = X(0.56 + k * 0.02),
      by = Y(0.45);
    D.add(bx, by, () => {
      const z = W * (0.08 + Math.sin(t * 2 + k) * 0.005);
      seg(c, P(bx, by, W * 0.02), P(bx, by, z), '#888', 0.6);
      zDot(c, bx, by, z + W * 0.01, W * 0.012, ['#e5484d', '#3d8bfd', '#f5c518'][k]);
    });
  }
  for (let k = 0; k < 16; k++) {
    const u = (t * 0.025 + k / 16) % 1,
      on = k % 2,
      px = on ? X(0.5) + (k % 4 < 2 ? -1 : 1) * W * 0.012 : X(0.06 + u * 0.88),
      py = on ? Y(0.06 + u * 0.88) : Y(0.5) + (k % 4 < 2 ? -1 : 1) * W * 0.012;
    Ci(c, px, py, W * 0.007, CROWD[k % CROWD.length]);
  }
  for (const [a, b] of [
    [0.04, 0.04],
    [0.96, 0.96],
    [0.04, 0.96],
    [0.5, 0.04],
    [0.96, 0.6],
  ])
    D.add(X(a), Y(b), () => treeAt(c, X(a), Y(b), W * 0.035));
  D.run();
}
function drawThemeParkBuilding(c, x, y, W, S, t) {
  if (W >= S * 3.5) {
    theme3d(c, x, y, W, S, t);
    return;
  }
  lot(c, x, y, W, '#6dd056');
  c.strokeStyle = '#e5484d';
  c.lineWidth = Math.max(1.5, W * 0.025);
  c.beginPath();
  for (let k = 0; k <= 30; k++) {
    const px = x + W * (0.1 + (k / 30) * 0.8),
      py = y + W * (0.86 - Math.abs(Math.sin((k / 30) * 7)) * 0.22);
    k ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.stroke();
  {
    const k = (t * 0.25) % 1,
      px = x + W * (0.1 + k * 0.8),
      py = y + W * (0.86 - Math.abs(Math.sin(k * 7)) * 0.22);
    RR(c, px - W * 0.03, py - W * 0.03, W * 0.06, W * 0.04, 2, '#3d8bfd');
  }
  withBB(c, x + W * 0.32, y + W * 0.64, () => {
    const cx = x + W * 0.32,
      cy = y + W * 0.34,
      r = W * 0.22;
    Rc(c, cx - W * 0.02, cy, W * 0.04, W * 0.3, '#888');
    c.strokeStyle = '#7a5cd6';
    c.lineWidth = Math.max(1, W * 0.015);
    c.beginPath();
    c.arc(cx, cy, r, 0, 7);
    c.stroke();
    for (let k = 0; k < 8; k++) {
      const a = t * 0.6 + k * 0.785;
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      c.stroke();
      Ci(
        c,
        cx + Math.cos(a) * r,
        cy + Math.sin(a) * r,
        W * 0.03,
        ['#e5484d', '#f5c518', '#3d8bfd', '#3fb85c'][k % 4]
      );
    }
  });
  for (const [a, col] of [
    [0.7, '#e5484d'],
    [0.86, '#f5c518'],
  ])
    withBB(c, x + W * a, y + W * 0.56, () => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(x + W * (a - 0.08), y + W * 0.5);
      c.lineTo(x + W * a, y + W * 0.3);
      c.lineTo(x + W * (a + 0.08), y + W * 0.5);
      c.fill();
      Rc(c, x + W * (a - 0.07), y + W * 0.5, W * 0.14, W * 0.06, '#fff');
    });
}
