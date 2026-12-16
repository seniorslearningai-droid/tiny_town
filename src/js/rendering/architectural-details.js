// ---------- more styles ----------
// a gable roof of any height sitting on a box top at height z
// Interpolate within the projected slopes so courses follow the roof as the view rotates.
function roofTiles(c, p, w, rise) {
  if (w < 11 || rise < 3) return;
  c.save();
  if (p.length === 3) {
    const x = (p[0][0] + p[1][0] + p[2][0]) / 3,
      y = (p[0][1] + p[1][1] + p[2][1]) / 3;
    const r = Math.min(3, Math.abs(p[1][0] - p[0][0]) * 0.085, rise * 0.14);
    if (r >= 1) {
      c.fillStyle = '#4d5157';
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
      c.strokeStyle = '#efe7d4';
      c.lineWidth = 0.8;
      c.stroke();
    }
  } else {
    const rows = Math.min(9, Math.max(3, Math.round(rise / 4))),
      cols = Math.min(24, Math.ceil(w / 8));
    const point = (u, v) => [
      p[0][0] + u * (p[1][0] - p[0][0]) + v * (p[3][0] - p[0][0]),
      p[0][1] + u * (p[1][1] - p[0][1]) + v * (p[3][1] - p[0][1]),
    ];
    c.lineWidth = 0.72;
    c.strokeStyle = 'rgba(38,19,12,.27)';
    c.beginPath();
    for (let j = 0; j < rows; j++) {
      c.moveTo(...point(0, j / rows));
      c.lineTo(...point(1, j / rows));
      if (S >= FINE_ZOOM)
        for (let k = j % 2 ? 0.5 : 1; k < cols; k++) {
          c.moveTo(...point(k / cols, j / rows));
          c.lineTo(...point(k / cols, (j + 1) / rows));
        }
    }
    c.stroke();
    c.strokeStyle = 'rgba(255,239,206,.55)';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(...p[2]);
    c.lineTo(...p[3]);
    c.stroke();
  }
  c.restore();
}
function gable(c, x, y, w, d, z, rh, roof, roof2, wall) {
  if (buildingTint) {
    roof = mix(roof, buildingTint, 0.28);
    roof2 = mix(roof2, buildingTint, 0.28);
  }
  const e = w * 0.05,
    ym = y + d / 2,
    z2 = z + rh,
    x0 = x - e,
    x1 = x + w + e,
    y0 = y - e * 0.7,
    y1 = y + d + e * 0.7;
  const Fs = [
    [[x0, y0, z], [x1, y0, z], [x1, ym, z2], [x0, ym, z2], 0, -1],
    [[x0, y1, z], [x1, y1, z], [x1, ym, z2], [x0, ym, z2], 0, 1],
    [[x, y, z], [x, y + d, z], [x, ym, z2], null, -1, 0],
    [[x + w, y, z], [x + w, y + d, z], [x + w, ym, z2], null, 1, 0],
  ];
  const dp = (q) => {
    let t2 = 0,
      n = 0;
    for (let k = 0; k < 4; k++)
      if (q[k]) {
        t2 += GM[1] * q[k][0] + GM[3] * q[k][1];
        n++;
      }
    return t2 / n;
  };
  Fs.sort((a, b) => dp(a) - dp(b));
  for (const q of Fs) {
    const pts = q
        .slice(0, 4)
        .filter(Boolean)
        .map((p) => P(p[0], p[1], p[2])),
      front = GM[1] * q[4] + GM[3] * q[5] > 0,
      sx = GM[0] * q[4] + GM[2] * q[5];
    poly(c, pts, q[3] ? shade(front ? roof : roof2, -0.1 * sx) : shade(wall, -0.1 - 0.15 * sx));
    if (showCloseDetail()) roofTiles(c, pts, w, rh);
    else if (q[3] && S >= 16) {
      const L = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f],
        n = Math.max(3, Math.min(7, Math.round((rh / S) * 12)));
      c.strokeStyle = 'rgba(0,0,0,.14)';
      c.lineWidth = Math.max(0.6, S * 0.01);
      c.beginPath();
      for (let k = 1; k < n; k++) {
        const f = k / n,
          p = L(pts[0], pts[3], f),
          r = L(pts[1], pts[2], f);
        c.moveTo(p[0], p[1]);
        c.lineTo(r[0], r[1]);
      }
      c.stroke();
      c.strokeStyle = 'rgba(0,0,0,.25)';
      c.lineWidth = Math.max(0.8, S * 0.018);
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1]);
      c.lineTo(pts[1][0], pts[1][1]);
      c.stroke();
    }
  }
  if (S >= 16) {
    const a = P(x0, ym, z2),
      b = P(x1, ym, z2);
    c.strokeStyle = shade(roof, 0.12);
    c.lineWidth = Math.max(1, S * 0.025);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(b[0], b[1]);
    c.stroke();
    c.lineCap = 'butt';
  }
}
// coloured fill rectangles on the visible faces of a box (panels, bands, logs, bracing)
function faceDo(c, x, y, w, d, fn) {
  for (const m of faceMs({ x, y, w, d })) {
    setM(c, m);
    fn(m);
  }
  setM(c, SCR);
}
/* back to screen space so roofs drawn next land in the right place */

// ---------- third wave of building styles ----------
function zCone(c, cx, cy, r, z, h, col) {
  setM(c, SCR);
  col = tc_(col);
  const pts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  const tp = P(cx, cy, z + h);
  for (let k = 0; k < 8; k++) {
    const a = pts[k],
      b = pts[(k + 1) % 8],
      m = (a[1] + b[1]) / 2;
    poly(c, [P(a[0], a[1], z), P(b[0], b[1], z), tp], shade(col, m > cy ? -0.05 : -0.18));
  }
  for (let k = 0; k < 8; k++) {
    const a = pts[k],
      b = pts[(k + 1) % 8];
    if ((a[1] + b[1]) / 2 > cy)
      poly(c, [P(a[0], a[1], z), P(b[0], b[1], z), tp], shade(col, (a[0] + b[0]) / 2 > cx ? -0.12 : 0));
  }
}
function zRing(c, cx, cy, r, z, col, w) {
  const ctr = P(cx, cy, z);
  setM(c, SCR);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  let on = false;
  for (let k = 0; k <= 32; k++) {
    const a = (k / 32) * Math.PI * 2,
      q = P(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z);
    if (q[1] >= ctr[1] - 0.5) {
      on ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]);
      on = true;
    } else on = false;
  }
  c.stroke();
}
function zPyr(c, x, y, w, d, z, h, col) {
  setM(c, SCR);
  col = tc_(col);
  const tp = P(x + w / 2, y + d / 2, z + h),
    A = P(x, y, z),
    B = P(x + w, y, z),
    C = P(x + w, y + d, z),
    D = P(x, y + d, z);
  poly(c, [A, B, tp], shade(col, -0.2));
  poly(c, [D, A, tp], shade(col, -0.15));
  poly(c, [B, C, tp], shade(col, -0.08));
  poly(c, [C, D, tp], col);
}
function zBike(c, px, py, S, col) {
  const a = P(px, py, S * 0.03),
    b = P(px + S * 0.06, py, S * 0.03);
  scr(c, () => {
    c.strokeStyle = '#333';
    c.lineWidth = Math.max(0.7, S * 0.008);
    for (const q of [a, b]) {
      c.beginPath();
      c.arc(q[0], q[1], Math.max(1.2, S * 0.022), 0, 7);
      c.stroke();
    }
    c.strokeStyle = col;
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo((a[0] + b[0]) / 2, a[1] - S * 0.03);
    c.lineTo(b[0], b[1]);
    c.stroke();
  });
}
function zBench(c, px, py, S) {
  box3(c, px, py, S * 0.12, S * 0.04, S * 0.025, S * 0.012, '#a0703f', '#8a5a3c', 0);
  box3(c, px, py, S * 0.12, S * 0.008, S * 0.025, S * 0.04, '#a0703f', '#8a5a3c', 0);
}
function zLamp(c, px, py, S, h) {
  seg(c, P(px, py, 0), P(px, py, h), '#4a4e57', Math.max(0.8, S * 0.012));
  const q = P(px, py, h);
  scr(c, () => {
    c.fillStyle = NIGHT ? '#ffe39a' : '#f2f4f6';
    c.beginPath();
    c.arc(q[0], q[1], Math.max(1.3, S * 0.018), 0, 7);
    c.fill();
  });
}
function zBins(c, px, py, S) {
  box3(c, px, py, S * 0.05, S * 0.05, 0, S * 0.06, '#2f8a3f', '#3fa860', 0);
  box3(c, px + S * 0.06, py, S * 0.05, S * 0.05, 0, S * 0.06, '#3d6fd8', '#3d8bfd', 0);
}
function zPlanter(c, px, py, S, k) {
  box3(c, px, py, S * 0.08, S * 0.08, 0, S * 0.04, '#9aa3ab', '#b9c0c7', 0);
  cyl(
    c,
    px + S * 0.04,
    py + S * 0.04,
    S * 0.04,
    S * 0.05,
    ['#3fa860', '#2f8a3f', '#6ccd52'][k % 3],
    1,
    S * 0.04
  );
}
function awn(c, x, y, w, h, col = '#ff6b4a') {
  for (let k = 0; k < 6; k++) Rc(c, x + (k * w) / 6, y, w / 6, h, k % 2 ? '#fff' : col);
}
function chim(c, x, y, S, t) {
  withBB(c, x + S * 0.05, y + S * 0.62, () => drawChimneySprite(c, x, y, S, t));
}
function drawChimneySprite(c, x, y, S, t) {
  Rc(c, x, y, S * 0.1, S * 0.62, '#9a5b47');
  Rc(c, x, y + S * 0.08, S * 0.1, S * 0.05, '#e8e2d8');
  smoke(c, x + S * 0.05, y, S, t, '#8c8c8c');
}
// little shared details for civic buildings
function cbFlag(c, fx, fy, h, col, t, S) {
  seg(c, P(fx, fy, 0), P(fx, fy, h), '#cfd5db', Math.max(0.8, S * 0.015));
  const q = P(fx, fy, h),
    w = Math.sin(t * 3 + fx) * S * 0.015;
  scr(c, () => {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(q[0], q[1]);
    c.lineTo(q[0] + S * 0.16, q[1] + S * 0.03 + w);
    c.lineTo(q[0], q[1] + S * 0.08);
    c.fill();
  });
}
function cbLamp(c, px, py, z, col, on, S) {
  if (!on) return;
  const q = P(px, py, z);
  scr(c, () => {
    c.fillStyle = col;
    c.beginPath();
    c.arc(q[0], q[1], Math.max(1.5, S * 0.03), 0, 7);
    c.fill();
  });
}
function cbCone(c, cx, cy, r, h, col) {
  setM(c, SCR);
  col = tc_(col);
  poly(c, [P(cx - r, cy, 0), P(cx, cy + r * 0.7, 0), P(cx + r, cy, 0), P(cx, cy, h)], shade(col, -0.15));
  poly(c, [P(cx - r, cy, 0), P(cx, cy - r * 0.7, 0), P(cx + r, cy, 0), P(cx, cy, h)], col);
  poly(c, [P(cx - r, cy, 0), P(cx, cy + r * 0.7, 0), P(cx, cy, h)], shade(col, -0.05));
}
