function servicePad(c, x, y, w, type) {
  if (!showCloseDetail()) return;
  const accent = type === 8 ? '#ffd260' : type === 9 ? '#80d7ff' : '#a3dc82';
  outdoorPlane(c, x, y, w, w, 0, () => {
    const edge = Math.min(w * 0.08, S * 0.14);
    c.lineWidth = edge;
    c.strokeStyle = '#848b8e';
    c.strokeRect(edge / 2, edge / 2, w - edge, w - edge);
    c.lineWidth = Math.max(0.7, edge * 0.15);
    c.strokeStyle = accent;
    c.setLineDash([edge * 1.6, edge * 1.15]);
    c.strokeRect(edge / 2, edge / 2, w - edge, w - edge);
    c.setLineDash([]);
    c.strokeStyle = 'rgba(48,54,60,.28)';
    c.strokeRect(edge, edge, w - 2 * edge, w - 2 * edge);
    c.fillStyle = '#515a60';
    for (let j = 0; j < 4; j++)
      c.fillRect(w * 0.19 + j * edge * 0.34, w - edge * 0.85, edge * 0.18, edge * 0.7);
  });
}
// Each section follows the actual direction of the pipe, including its collars.
function servicePipe(c, x, y, w, points, col) {
  const thick = Math.min(S * 0.082, w * 0.026);
  for (let j = 1; j < points.length; j++) {
    const [a, b] = points[j - 1],
      [u, v] = points[j],
      pt = (p, h) => P(x + w * (a + p * (u - a)), y + w * (b + p * (v - b)), h * thick);
    seg(c, pt(0, 0), pt(1, 0), 'rgba(34,47,58,.3)', thick * 1.4);
    seg(c, pt(0, 1), pt(1, 1), col, thick);
    seg(c, pt(0, 1.28), pt(1, 1.28), 'rgba(244,253,255,.65)', thick * 0.26);
    for (const p of [0.18, 0.78]) seg(c, pt(p, 1), pt(p + 0.045, 1), '#616d74', thick * 1.27);
  }
}
function utilityRail(c, x, y, w, d, z) {
  const h = Math.min(S * 0.105, w * 0.2),
    p = (u, v, l) => P(x + w * u, y + d * v, z + l * h);
  for (const [a, b, f, g] of [
    [0, 0, 1, 0],
    [1, 0, 1, 1],
    [1, 1, 0, 1],
    [0, 1, 0, 0],
  ]) {
    for (const k of [0, 0.5])
      seg(c, p(a + (f - a) * k, b + (g - b) * k, 0), p(a + (f - a) * k, b + (g - b) * k, 1), '#59646c', 1);
    seg(c, p(a, b, 1), p(f, g, 1), '#f5bb43', Math.max(1, S * 0.021));
  }
}
function tankWalk(c, x, y, r, h) {
  const ring = (a, z) => P(x + r * Math.cos(a), y + r * Math.sin(a), h + z);
  const rail = Math.min(r * 0.33, S * 0.09);
  scr(c, () => {
    c.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      c.moveTo(...ring(a, 0));
      c.lineTo(...ring(a, rail));
    }
    c.strokeStyle = '#56636a';
    c.lineWidth = 0.9;
    c.stroke();
    c.beginPath();
    for (let i = 0; i < 12; i++) c.lineTo(...ring((i * Math.PI) / 6, rail));
    c.closePath();
    c.strokeStyle = '#f8bd47';
    c.lineWidth = Math.max(0.9, S * 0.018);
    c.stroke();
  });
}
/* the odd squares between the big blocks: pylons, pipes, tanks, gravel */
function utilFill(c, C, i, px, py, S, t, v) {
  const tp = C.type === 11 && i % 2 ? 10 : C.type,
    X = (f) => px + S * f,
    Y = (f) => py + S * f,
    lw2 = Math.max(0.8, S * 0.02);
  Rc(c, X(0.06), Y(0.06), S * 0.88, S * 0.88, ['#c9c6bd', '#cdd7d9', '#c3c9b2', '#c9bda4'][tp - 8]);
  if (showCloseDetail()) {
    servicePad(c, px, py, S, tp);
    if (tp === 9 || tp === 10)
      servicePipe(
        c,
        px,
        py,
        S,
        [
          [0.12, 0.82],
          [0.49, 0.82],
          [0.49, 0.55],
        ],
        tp === 9 ? '#3b95c5' : '#539982'
      );
    if (tp === 8 && v < 0.5) {
      for (const h of [0.12, 0.28, 0.44])
        for (const f of [-1, 1]) {
          const off = 0.15 * (1 - h / 0.7),
            end = 0.15 * (1 - (h + 0.16) / 0.7);
          seg(
            c,
            P(X(0.5 + f * off), Y(0.5 + off), S * h),
            P(X(0.5 - f * end), Y(0.5 + end), S * (h + 0.16)),
            '#636d74',
            0.9
          );
        }
      for (const u of [0.28, 0.72])
        for (let j = 0; j < 3; j++) sdot(c, P(X(u), Y(0.5), S * (0.54 - j * 0.04)), S * 0.026, '#45778a');
    }
  }
  if (tp === 8) {
    if (v < 0.5) {
      const h = S * 0.7;
      for (const [a, b] of [
        [0.35, 0.35],
        [0.65, 0.35],
        [0.35, 0.65],
        [0.65, 0.65],
      ])
        seg(c, P(X(a), Y(b), 0), P(X(0.5), Y(0.5), h), '#8a929a', lw2);
      seg(c, P(X(0.25), Y(0.5), h * 0.8), P(X(0.75), Y(0.5), h * 0.8), '#8a929a', lw2);
      for (const f of [0.25, 0.75])
        seg(c, P(X(f), Y(0.5), h * 0.8), P(X(f + (f < 0.5 ? -0.3 : 0.3)), Y(0.5), h * 0.7), '#3a3f45', 1);
    } else {
      for (let k = 0; k < 2; k++) {
        box3(c, X(0.15 + k * 0.4), Y(0.3), S * 0.3, S * 0.3, 0, S * 0.22, '#8a9a8a', '#6f7f6f', 0);
        for (let q = 0; q < 3; q++)
          seg(
            c,
            P(X(0.2 + k * 0.4 + q * 0.1), Y(0.45), S * 0.22),
            P(X(0.2 + k * 0.4 + q * 0.1), Y(0.45), S * 0.34),
            '#c9a96a',
            Math.max(1, S * 0.03)
          );
      }
      if (ETIER && Math.sin(t * 3 + i) > 0)
        sdot(c, P(X(0.5), Y(0.8), S * 0.05), Math.max(1, S * 0.03), '#3fb85c');
    }
  } else if (tp === 9) {
    if (v < 0.5) {
      cyl(c, X(0.5), Y(0.5), S * 0.25, S * 0.3, '#d9e6ee', 0, 0);
      cyl(c, X(0.5), Y(0.5), S * 0.26, S * 0.02, '#2a8fd0', 0, S * 0.3);
    } else {
      for (let k = 0; k < 2; k++)
        box3(c, X(0.1), Y(0.3 + k * 0.25), S * 0.8, S * 0.08, S * 0.05, S * 0.08, '#2a8fd0', '#1f6fa8', 0);
      box3(c, X(0.4), Y(0.25), S * 0.2, S * 0.5, 0, S * 0.18, '#9aa0a8', '#7d868f', 0);
    }
  } else if (tp === 10) {
    if (v >= 0.5 && v < 0.7) {
      /* pipe gallery: pipes on low supports with red valve wheels */ for (let q = 0; q < 3; q++) {
        seg(
          c,
          P(X(0.1), Y(0.3 + q * 0.2), S * 0.08),
          P(X(0.9), Y(0.3 + q * 0.2), S * 0.08),
          ['#8a929a', '#3d8bfd', '#7a8a5a'][q],
          Math.max(1.5, S * 0.05)
        );
        for (const f of [0.2, 0.8])
          seg(
            c,
            P(X(f), Y(0.3 + q * 0.2), 0),
            P(X(f), Y(0.3 + q * 0.2), S * 0.08),
            '#5d6670',
            Math.max(1, S * 0.02)
          );
      }
      for (let q = 0; q < 2; q++)
        sdot(c, P(X(0.5), Y(0.3 + q * 0.4), S * 0.13), Math.max(1.2, S * 0.035), '#e5484d');
    } else if (v >= 0.85) {
      /* pump hut with a tanker backed up to it */ box3(
        c,
        X(0.12),
        Y(0.15),
        S * 0.35,
        S * 0.3,
        0,
        S * 0.22,
        '#d9dde1',
        '#b9bfc6',
        1
      );
      box3(c, X(0.12), Y(0.15), S * 0.35, S * 0.3, S * 0.22, S * 0.02, '#2f8a8a', '#256f6f', 0);
      box3(c, X(0.55), Y(0.55), S * 0.32, S * 0.12, S * 0.02, S * 0.08, '#9aa0a8', '#7d868f', 0);
      cyl(c, X(0.67), Y(0.61), S * 0.06, S * 0.22, '#e8ebee', 0, S * 0.06);
      box3(c, X(0.55), Y(0.55), S * 0.08, S * 0.12, S * 0.02, S * 0.12, '#f5c518', '#c9a00f', 0);
    } else if (v < 0.5) {
      Ci(c, X(0.5), Y(0.5), S * 0.32, '#9aa0a8');
      Ci(c, X(0.5), Y(0.5), S * 0.27, '#7a8a5a');
      const an = t * 0.6 + i;
      seg(
        c,
        P(X(0.5), Y(0.5), S * 0.03),
        P(X(0.5) + Math.cos(an) * S * 0.27, Y(0.5) + Math.sin(an) * S * 0.27, S * 0.03),
        '#e8e8e8',
        lw2
      );
    } else {
      Rc(c, X(0.12), Y(0.12), S * 0.76, S * 0.76, '#6fa64a');
      for (let k = 0; k < 12; k++) {
        const fx = 0.18 + (k % 4) * 0.2,
          fy = 0.2 + ((k / 4) | 0) * 0.25;
        seg(c, P(X(fx), Y(fy), 0), P(X(fx) + S * 0.02, Y(fy), S * 0.15), '#4f8a3a', 1);
      }
    }
  } else {
    if (v < 0.4) {
      for (let k = 0; k < 4; k++) {
        const col = ['#3d8bfd', '#3fb85c', '#f5c518', '#e5484d'][k];
        box3(c, X(0.1 + k * 0.2), Y(0.35), S * 0.17, S * 0.3, 0, S * 0.16, col, shade(col, -0.2), 0);
      }
    } else if (v < 0.7) {
      cyl(c, X(0.5), Y(0.5), S * 0.32, S * 0.16, '#8a6a40', 1, 0);
    } else {
      for (let k = 0; k < 3; k++)
        box3(c, X(0.15 + k * 0.25), Y(0.3), S * 0.2, S * 0.2, 0, S * 0.2, '#c9b48a', '#a8946a', 0);
    }
  }
}
