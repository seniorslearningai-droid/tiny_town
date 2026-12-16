function drawParkBuilding(c, x, y, W, t, id) {
  const g = blds[id]?.stage || 0;
  lot(c, x, y, W, PARKG); // parks grow new features every 3 years
  if (g >= 2) {
    c.strokeStyle = '#d9774f';
    c.lineWidth = Math.max(1, W * 0.07);
    c.beginPath();
    c.roundRect(x + W * 0.07, y + W * 0.07, W * 0.86, W * 0.86, W * 0.3);
    c.stroke();
  }
  c.strokeStyle = '#e7d7a6';
  c.lineWidth = W * 0.1;
  c.beginPath();
  c.moveTo(x, y + W * 0.7);
  c.quadraticCurveTo(x + W * 0.5, y + W * 0.3, x + W, y + W * 0.55);
  c.stroke();
  if (g >= 1)
    for (let k = 0; k < 6; k++)
      Ci(
        c,
        x + W * (0.36 + (k % 3) * 0.08),
        y + W * (0.72 + (k > 2 ? 0.08 : 0)),
        W * 0.035,
        ['#ff8fa3', '#f5c518', '#ff6b4a', '#c38bff', '#fff', '#ff8fa3'][k]
      );
  if (g >= 3) {
    Ci(c, x + W * 0.5, y + W * 0.48, W * 0.09, '#bfb6a5');
    Ci(c, x + W * 0.5, y + W * 0.48, W * 0.065, '#64b8ec');
    Ci(c, x + W * 0.5, y + W * 0.46 - Math.abs(Math.sin(t * 3)) * W * 0.04, W * 0.02, '#e6f6ff');
    Rc(c, x + W * 0.74, y + W * 0.6, W * 0.06, W * 0.16, '#e5484d');
    Rc(c, x + W * 0.8, y + W * 0.6, W * 0.08, W * 0.04, '#f5c518');
  }
  treeAt(c, x + W * 0.25, y + W * 0.28, W * 0.16);
  treeAt(c, x + W * 0.72, y + W * 0.22, W * 0.13);
  if (g < 1) treeAt(c, x + W * 0.62, y + W * 0.82, W * 0.12);
  Rc(c, x + W * 0.14, y + W * 0.84, W * 0.18, W * 0.05, '#8a5a3c');
}
function drawPlaygroundBuilding(c, x, y, W, t) {
  lot(c, x, y, W, '#8fd16a');
  RR(c, x + W * 0.06, y + W * 0.06, W * 0.88, W * 0.88, W * 0.12, '#ecd9a4');
  Rc(c, x + W * 0.18, y + W * 0.18, W * 0.14, W * 0.5, '#e5484d');
  Rc(c, x + W * 0.18, y + W * 0.18, W * 0.14, W * 0.1, '#c33a3e');
  c.strokeStyle = '#3d8bfd';
  c.lineWidth = Math.max(1, W * 0.04);
  c.strokeRect(x + W * 0.48, y + W * 0.18, W * 0.36, W * 0.22);
  Rc(c, x + W * 0.56, y + W * 0.4, W * 0.06, W * 0.06, '#f5c518');
  Rc(c, x + W * 0.72, y + W * 0.4, W * 0.06, W * 0.06, '#f5c518');
  c.save();
  c.translate(x + W * 0.66, y + W * 0.7);
  c.rotate(t);
  Ci(c, 0, 0, W * 0.16, '#ff6b4a');
  Rc(c, -W * 0.16, -W * 0.02, W * 0.32, W * 0.04, '#fff');
  c.restore();
}
function drawFountainBuilding(c, x, y, W, t) {
  lot(c, x, y, W, '#ddd6c8');
  Ci(c, x + W * 0.5, y + W * 0.52, W * 0.4, '#bfb6a5');
  Ci(c, x + W * 0.5, y + W * 0.52, W * 0.32, '#64b8ec');
  Ci(c, x + W * 0.5, y + W * 0.52, W * 0.08, '#e9e4da');
  for (let k = 0; k < 6; k++) {
    const a = k * 1.047 + t,
      p = (t * 1.5 + k / 6) % 1;
    Ci(
      c,
      x + W * 0.5 + Math.cos(a) * W * 0.22 * p,
      y + W * 0.52 + Math.sin(a) * W * 0.22 * p - W * 0.2 * Math.sin(p * 3.14),
      W * 0.03,
      '#e6f6ff'
    );
  }
}
function drawPoolBuilding(c, x, y, W, t) {
  lot(c, x, y, W, '#e6e2d8');
  RR(c, x + W * 0.08, y + W * 0.08, W * 0.84, W * 0.5, W * 0.04, '#47b3ea');
  c.strokeStyle = 'rgba(255,255,255,.8)';
  c.lineWidth = 1;
  c.beginPath();
  for (let k = 1; k < 4; k++) {
    c.moveTo(x + W * 0.1, y + W * (0.08 + k * 0.125));
    c.lineTo(x + W * 0.9, y + W * (0.08 + k * 0.125));
  }
  c.stroke();
  Ci(c, x + W * (0.2 + ((t * 0.15) % 1) * 0.6), y + W * 0.27, W * 0.025, '#f5c518');
  block(c, x + W * 0.1, y + W * 0.92, W * 0.8, W * 0.1, W * 0.18, '#2bb3a3', '#eef1f4');
}
function drawGroveOrLawnBuilding(c, x, y, W, S, k) {
  const x0 = Math.round(x / S),
    y0 = Math.round(y / S),
    i = x0 * 7 + y0 * 131;
  lot(c, x, y, W, '#86cf62');
  for (let k = 0; k < 5; k++)
    Rc(c, x + W * hh(i + k, 3) * 0.85, y + W * hh(i + k, 4) * 0.85, W * 0.1, W * 0.07, '#7cc458');
  const pv = (a, b) => {
    const j = T(x0 + a, y0 + b);
    return j >= 0 && (kind[j] === 1 || (kind[j] === 4 && blds[bid[j]]?.pk) || kind[j] === 6);
  };
  const dirs = [
    [0, -1, 0.5, 0],
    [1, 0, 1, 0.5],
    [0, 1, 0.5, 1],
    [-1, 0, 0, 0.5],
  ].filter((d) => pv(d[0], d[1]));
  if (k === 'lawn' || dirs.length >= 2) {
    c.strokeStyle = '#e6d7a8';
    c.lineWidth = Math.max(1, W * 0.1);
    c.lineCap = 'round';
    c.beginPath();
    const use = dirs.length
      ? dirs
      : [
          [0, 0, 0, 0.5],
          [0, 0, 1, 0.5],
        ];
    for (const d of k === 'lawn' ? use : use.slice(0, 2)) {
      c.moveTo(x + W * 0.5, y + W * 0.5);
      c.lineTo(x + W * d[2], y + W * d[3]);
    }
    c.stroke();
    c.lineCap = 'butt';
  }
  if (k === 'grove') {
    for (const [a, b, r] of [
      [0.25, 0.28, 0.2],
      [0.72, 0.3, 0.17],
      [0.3, 0.74, 0.17],
      [0.74, 0.72, 0.2],
    ])
      if (hh(i, a * 10 + b * 7) > 0.15) treeAt(c, x + W * a, y + W * b, W * r);
  } else {
    Ci(c, x + W * 0.2, y + W * 0.8, W * 0.04, '#f4f4f4');
    Ci(c, x + W * 0.8, y + W * 0.22, W * 0.04, '#f5c518');
    if (hh(i, 5) > 0.5) treeAt(c, x + W * 0.78, y + W * 0.78, W * 0.15);
    block(c, x + W * 0.15, y + W * 0.2, W * 0.2, W * 0.07, W * 0.05, '#8a6a4a', '#6d5238');
  }
}
function drawMonumentBuilding(c, x, y, W, S) {
  const i = Math.round(x / S) * 7 + Math.round(y / S) * 131;
  lot(c, x, y, W, '#86cf62');
  RR(c, x + W * 0.15, y + W * 0.15, W * 0.7, W * 0.7, W * 0.08, '#e3dccb');
  Rc(c, x + W * 0.46, y + W * 0.85, W * 0.08, W * 0.15, '#e6d7a8');
  if (hh(i, 2) > 0.5) {
    box3(c, x + W * 0.38, y + W * 0.38, W * 0.24, W * 0.24, 0, W * 0.08, '#cfc7b4', '#b3ab97');
    box3(c, x + W * 0.43, y + W * 0.43, W * 0.14, W * 0.14, W * 0.08, W * 0.55, '#ece6d6', '#cbc3b0');
    zCone(c, x + W * 0.5, y + W * 0.5, W * 0.08, W * 0.63, W * 0.12, '#ece6d6');
  } else {
    box3(c, x + W * 0.35, y + W * 0.35, W * 0.3, W * 0.3, 0, W * 0.18, '#cfc7b4', '#b3ab97');
    cyl(c, x + W * 0.5, y + W * 0.5, W * 0.07, W * 0.22, '#5f8f7a', 0, W * 0.18);
    cyl(c, x + W * 0.5, y + W * 0.5, W * 0.06, W * 0.06, '#5f8f7a', 1, W * 0.4);
  }
  for (const [a, b] of [
    [0.2, 0.2],
    [0.8, 0.2],
    [0.2, 0.8],
    [0.8, 0.8],
  ])
    Ci(c, x + W * a, y + W * b, W * 0.04, '#e5484d');
}
function drawMeadowBuilding(c, x, y, W, S) {
  const x0 = Math.round(x / S),
    y0 = Math.round(y / S),
    i = x0 * 7 + y0 * 131;
  lot(c, x, y, W, '#86cf62');
  for (let k = 0; k < 9; k++)
    Rc(
      c,
      x + W * hh(i + k, 3) * 0.9,
      y + W * hh(i + k, 4) * 0.9,
      W * 0.07,
      W * 0.05,
      k % 3 ? '#7cc458' : '#93d76e'
    );
  const nbP = (a, b) => {
    const j = T(
      x0 + (a > 0 ? 2 : a < 0 ? -1 : hh(i, a + b + 3) > 0.5 ? 1 : 0),
      y0 + (b > 0 ? 2 : b < 0 ? -1 : hh(i, a + b + 4) > 0.5 ? 1 : 0)
    );
    return (
      j >= 0 &&
      (kind[j] === 1 || kind[j] === 6 || (kind[j] === 4 && PKOPT.some((o) => o[0] === blds[bid[j]]?.t)))
    );
  }; /* paths lead to the roads and parks next door */
  Rc(c, x, y, 1, 1, '#86cf62');
  c.strokeStyle = '#e6d7a8';
  c.lineWidth = Math.max(1, W * 0.07);
  c.lineCap = 'round';
  c.beginPath();
  const mx = x + W * 0.5,
    my = y + W * 0.52;
  for (const [a, b, ex, ey] of [
    [0, -1, 0.45, 0],
    [1, 0, 1, 0.55],
    [0, 1, 0.55, 1],
    [-1, 0, 0, 0.45],
  ])
    if (nbP(a, b) || (a === 0 && b === 1) || a === -1) {
      c.moveTo(mx, my);
      c.quadraticCurveTo(
        x + W * (ex * 0.5 + 0.3 * hh(i, a + 5)),
        y + W * (ey * 0.5 + 0.3 * hh(i, b + 7)),
        x + W * ex,
        y + W * ey
      );
    }
  c.stroke();
  c.lineCap = 'butt';
  for (let k = 0; k < 5; k++)
    Ci(
      c,
      x + W * (0.1 + hh(i, k + 20) * 0.8),
      y + W * (0.1 + hh(i, k + 30) * 0.8),
      W * 0.025,
      ['#f4f4f4', '#f5c518', '#e889b5'][k % 3]
    );
  treeAt(c, x + W * 0.2, y + W * 0.25, W * 0.11);
  treeAt(c, x + W * 0.78, y + W * 0.7, W * 0.1);
  if (hh(i, 9) > 0.4) treeAt(c, x + W * 0.25, y + W * 0.8, W * 0.09);
  block(c, x + W * 0.55, y + W * 0.3, W * 0.14, W * 0.05, W * 0.04, '#8a6a4a', '#6d5238');
}
function drawRosegardenBuilding(c, x, y, W) {
  lot(c, x, y, W, '#7cc458');
  Rc(c, x + W * 0.45, y, W * 0.1, W, '#e6d7a8');
  Rc(c, x, y + W * 0.45, W, W * 0.1, '#e6d7a8');
  for (const [bx, by] of [
    [0.06, 0.06],
    [0.58, 0.06],
    [0.06, 0.58],
    [0.58, 0.58],
  ]) {
    RR(c, x + W * bx, y + W * by, W * 0.36, W * 0.36, W * 0.05, '#4f8f3a');
    for (let k = 0; k < 6; k++) {
      const rx = x + W * (bx + 0.06 + (k % 3) * 0.12),
        ry = y + W * (by + 0.08 + ((k / 3) | 0) * 0.16);
      cyl(c, rx, ry, W * 0.045, W * 0.05, '#3f7d32', 1);
      Ci(c, rx, ry, W * 0.028, ['#e5484d', '#f28ab2', '#fff1f4', '#c2185b'][(k + Math.round(bx * 10)) % 4]);
    }
  }
  Ci(c, x + W * 0.5, y + W * 0.5, W * 0.07, '#d8cfb8');
  for (const v of [0.42, 0.58])
    box3(c, x + W * v - W * 0.015, y + W * 0.47, W * 0.03, W * 0.03, 0, W * 0.28, '#f4f4f4', '#cfd3d8');
  box3(c, x + W * 0.4, y + W * 0.47, W * 0.2, W * 0.03, W * 0.28, W * 0.03, '#e85d8a', '#c2466f');
}
function drawFormalBuilding(c, x, y, W) {
  lot(c, x, y, W, '#ece3cc');
  const hd = '#3d7a35',
    hs = '#2f6229';
  for (const [bx, by] of [
    [0.08, 0.08],
    [0.56, 0.08],
    [0.08, 0.56],
    [0.56, 0.56],
  ]) {
    box3(c, x + W * bx, y + W * by, W * 0.36, W * 0.36, 0, W * 0.035, hd, hs);
    Rc(c, x + W * (bx + 0.05), y + W * (by + 0.05), W * 0.26, W * 0.26, '#86cf62');
    for (let k = 0; k < 4; k++)
      Ci(
        c,
        x + W * (bx + 0.1 + (k % 2) * 0.16),
        y + W * (by + 0.1 + ((k / 2) | 0) * 0.16),
        W * 0.04,
        k % 2 ? '#f5c518' : '#e5484d'
      );
  }
  for (const [tx, ty] of [
    [0.06, 0.06],
    [0.94, 0.06],
    [0.06, 0.94],
    [0.94, 0.94],
    [0.5, 0.06],
    [0.5, 0.94],
  ])
    zCone(c, x + W * tx, y + W * ty, W * 0.035, 0, W * 0.14, '#2f6a2b');
  cyl(c, x + W * 0.5, y + W * 0.5, W * 0.11, W * 0.04, '#d8d2c2');
  Ci(c, x + W * 0.5, y + W * 0.5, W * 0.085, '#4aa8de');
  cyl(c, x + W * 0.5, y + W * 0.5, W * 0.02, W * 0.12, '#d8d2c2', 0, W * 0.04);
  Ci(c, x + W * 0.5, y + W * 0.5 - W * 0.02, W * 0.025, '#bfe6fb');
}
function drawBallfieldBuilding(c, x, y, W) {
  lot(c, x, y, W, '#79c656');
  for (let k = 0; k < 8; k++) if (k % 2) Rc(c, x, y + (W * k) / 8, W, W / 8, '#83cf5f');
  const hx = x + W * 0.2,
    hy = y + W * 0.8;
  c.fillStyle = '#c79a63';
  Rc(c, hx, hy, 1, 1, '#c79a63');
  c.beginPath();
  c.moveTo(hx, hy);
  c.lineTo(hx + W * 0.3, hy);
  c.lineTo(hx + W * 0.3, hy - W * 0.3);
  c.lineTo(hx, hy - W * 0.3);
  c.closePath();
  c.fill();
  c.fillStyle = '#79c656';
  c.beginPath();
  c.moveTo(hx + W * 0.05, hy - W * 0.05);
  c.lineTo(hx + W * 0.24, hy - W * 0.05);
  c.lineTo(hx + W * 0.24, hy - W * 0.24);
  c.lineTo(hx + W * 0.05, hy - W * 0.24);
  c.closePath();
  c.fill();
  c.strokeStyle = '#fff';
  c.lineWidth = Math.max(0.8, W * 0.008);
  c.beginPath();
  c.moveTo(hx, hy);
  c.lineTo(x + W * 0.95, hy);
  c.moveTo(hx, hy);
  c.lineTo(hx, y + W * 0.05);
  c.stroke();
  for (const [a, b] of [
    [0, 0],
    [0.3, 0],
    [0.3, -0.3],
    [0, -0.3],
  ])
    Rc(c, hx + W * a - W * 0.015, hy + W * b - W * 0.015, W * 0.03, W * 0.03, '#fff');
  Ci(c, hx + W * 0.15, hy - W * 0.15, W * 0.03, '#c79a63');
  // a small soccer pitch in the far corner
  c.strokeStyle = 'rgba(255,255,255,.9)';
  c.strokeRect(x + W * 0.55, y + W * 0.08, W * 0.38, W * 0.5);
  c.beginPath();
  c.moveTo(x + W * 0.55, y + W * 0.33);
  c.lineTo(x + W * 0.93, y + W * 0.33);
  c.stroke();
  block(c, x + W * 0.04, y + W * 0.88, W * 0.4, W * 0.08, W * 0.07, '#c9ccd1', '#9ea4ab');
  block(c, x + W * 0.04, y + W * 0.84, W * 0.4, W * 0.04, W * 0.12, '#d9dce0', '#aab0b7');
  for (const [px, py] of [
    [0.03, 0.03],
    [0.97, 0.03],
    [0.97, 0.97],
    [0.5, 0.97],
  ]) {
    box3(
      c,
      x + W * px - W * 0.01,
      y + W * py - W * 0.01,
      W * 0.02,
      W * 0.02,
      0,
      W * 0.55,
      '#9aa0a8',
      '#7d838b',
      0
    );
    box3(
      c,
      x + W * px - W * 0.035,
      y + W * py - W * 0.02,
      W * 0.07,
      W * 0.04,
      W * 0.55,
      W * 0.04,
      '#f4f4f4',
      '#d0d4d9',
      0
    );
  }
}
function drawTrackBuilding(c, x, y, W, S, t) {
  const i = Math.round(x / S) * 7 + Math.round(y / S) * 131;
  lot(c, x, y, W, '#7cc458');
  RR(c, x + W * 0.05, y + W * 0.12, W * 0.9, W * 0.76, W * 0.38, '#f4f4f4');
  RR(c, x + W * 0.055, y + W * 0.125, W * 0.89, W * 0.75, W * 0.375, '#c4553e');
  for (let k = 1; k < 4; k++) {
    const e = W * (0.055 + k * 0.028);
    RR(c, x + e, y + W * 0.07 + e, W - 2 * e, W * 0.86 - 2 * e, W * 0.375 - k * W * 0.028, '#f4f4f4');
    RR(
      c,
      x + e + 0.8,
      y + W * 0.07 + e + 0.8,
      W - 2 * e - 1.6,
      W * 0.86 - 2 * e - 1.6,
      W * 0.375 - k * W * 0.028,
      '#c4553e'
    );
  }
  const e2 = W * 0.17;
  RR(c, x + e2, y + W * 0.07 + e2, W - 2 * e2, W * 0.86 - 2 * e2, W * 0.26, '#79c656');
  c.strokeStyle = '#fff';
  c.lineWidth = Math.max(0.8, W * 0.007);
  c.strokeRect(x + W * 0.27, y + W * 0.32, W * 0.46, W * 0.36);
  c.beginPath();
  c.moveTo(x + W * 0.5, y + W * 0.32);
  c.lineTo(x + W * 0.5, y + W * 0.68);
  c.stroke();
  for (let k = 0; k < 3; k++) {
    const ph = (t * 0.05 + k * 0.33 + hh(i, k)) % 1,
      a = ph * Math.PI * 2,
      rx = W * 0.4,
      ry = W * 0.33;
    Ci(
      c,
      x + W * 0.5 + Math.cos(a) * rx,
      y + W * 0.5 + Math.sin(a) * ry,
      W * 0.018,
      ['#2f80ed', '#f5c518', '#e5484d'][k]
    );
  }
  block(c, x + W * 0.25, y + W * 0.9, W * 0.5, W * 0.07, W * 0.09, '#c9ccd1', '#9ea4ab');
}
function drawRinkBuilding(c, x, y, W, t) {
  lot(c, x, y, W, '#d5dde3');
  RR(c, x + W * 0.06, y + W * 0.08, W * 0.88, W * 0.56, W * 0.2, '#7fb6d9');
  RR(c, x + W * 0.08, y + W * 0.1, W * 0.84, W * 0.52, W * 0.18, '#f4fbff');
  c.strokeStyle = '#e5484d';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(x + W * 0.5, y + W * 0.1);
  c.lineTo(x + W * 0.5, y + W * 0.62);
  c.stroke();
  for (let k = 0; k < 4; k++) {
    const a = t * 0.8 + k * 1.57;
    Ci(
      c,
      x + W * 0.5 + Math.cos(a) * W * 0.3,
      y + W * 0.36 + Math.sin(a) * W * 0.16,
      W * 0.025,
      ['#e5484d', '#3d8bfd', '#7a5cd6', '#3fb85c'][k]
    );
  }
  block(c, x + W * 0.1, y + W * 0.94, W * 0.8, W * 0.1, W * 0.18, '#4a7fb0', '#eef1f4');
}
