const LAWNC = [
  '#6fcf55',
  '#7ad35a',
  '#83d867',
  '#8bd46a',
  '#74c95a',
  '#7fce63',
  '#90d870',
  '#78cc4e',
  '#86d25c',
  '#9ad874',
  '#6dd062',
  '#80c95c',
  '#a2d77a',
  '#72c065',
];
/* fence round a yard: 0 none, 1 white picket, 2 hedge, 3 black iron, 4 low stone wall, 5 ranch rails, 6 wooden boards; gap is the drive or gate on the front edge */
function houseDock(c, x, y, S, dx, dy, i, t) {
  const tn = buildingTint;
  buildingTint = null;
  const L = S * 0.5,
    wd = S * 0.13,
    o = 0.62,
    pl = '#b58a5c',
    dk = '#8a6440',
    z = S * 0.03;
  const ax = dx ? (dx > 0 ? x + S * 0.9 : x - L + S * 0.1) : x + S * o,
    ay = dy ? (dy > 0 ? y + S * 0.9 : y - L + S * 0.1) : y + S * o,
    w = dx ? L : wd,
    d = dy ? L : wd;
  box3(c, ax, ay, w, d, 0, z, pl, dk, 0);
  c.strokeStyle = 'rgba(0,0,0,.18)';
  c.lineWidth = Math.max(0.5, S * 0.008);
  setM(c, GM);
  for (let k = 1; k < 7; k++) {
    const u = k / 7;
    c.beginPath();
    if (dx) {
      c.moveTo(ax + w * u, ay);
      c.lineTo(ax + w * u, ay + d);
    } else {
      c.moveTo(ax, ay + d * u);
      c.lineTo(ax + w, ay + d * u);
    }
    c.stroke();
  }
  CURM = null;
  for (const u of [0.15, 0.55, 0.95])
    for (const v of [0, 1]) {
      const px = dx ? ax + w * u : ax + w * v,
        py = dy ? ay + d * u : ay + d * v;
      seg(c, P(px, py, -S * 0.02), P(px, py, z + S * 0.05), dk, Math.max(0.8, S * 0.02));
    }
  const bob = Math.sin(t * 1.6 + i) * S * 0.008,
    col = ['#ffffff', '#e5484d', '#3d8bfd', '#f5c518'][(hh(i, 611) * 4) | 0],
    far = dx ? ax + (dx > 0 ? w * 0.55 : w * 0.05) : ax + w + S * 0.03,
    fy = dy ? ay + (dy > 0 ? d * 0.55 : d * 0.05) : ay + d + S * 0.03;
  const bw = dx ? S * 0.32 : S * 0.12,
    bd = dy ? S * 0.32 : S * 0.12,
    bx = dx ? far : far,
    by = dy ? fy : fy;
  box3(c, bx, by, bw, bd, bob, S * 0.04, col, shade(col, -0.25), 0);
  box3(
    c,
    bx + bw * 0.25,
    by + bd * 0.25,
    bw * 0.4,
    bd * 0.4,
    bob + S * 0.04,
    S * 0.04,
    '#f4f6f8',
    '#cfd5db',
    0
  ); // moored motor boat with a little cabin
  buildingTint = tn;
}
function yardFence(c, x, y, W, H, S, type, g0, g1) {
  if (!type || S < 7) return;
  const e = S * 0.04,
    x0 = x + e,
    y0 = y + e,
    x1 = x + W - e,
    y1 = y + H - e,
    lw = Math.max(0.7, S * 0.018);
  const edges = [
    [x0, y0, x1, y0],
    [x0, y0, x0, y1],
    [x1, y0, x1, y1],
    [x0, y1, g0, y1],
    [g1, y1, x1, y1],
  ];
  const C = {
      1: ['#ffffff', '#e6e6e6', S * 0.08],
      2: ['#3f8f3a', '#2f7a30', S * 0.1],
      3: ['#2b2f36', '#2b2f36', S * 0.09],
      4: ['#cfc3ad', '#b3a68f', S * 0.06],
      5: ['#a87a52', '#8a5f3c', S * 0.08],
      6: ['#b98a5e', '#9a6c45', S * 0.12],
      7: ['#c9c0ad', '#a39a88', S * 0.07],
      8: ['#b8643f', '#94502f', S * 0.075],
    }[type],
    [col, dk, fh] = C;
  scr(c, () => {
    for (const [ax, ay, bx, by] of edges) {
      const L = Math.hypot(bx - ax, by - ay);
      if (L < S * 0.05) continue;
      if (type === 2 || type === 4 || type === 6 || type === 7 || type === 8) {
        const t = type === 2 ? S * 0.07 : S * 0.035;
        setM(c, SCR);
        box3(
          c,
          Math.min(ax, bx) - (ax === bx ? t / 2 : 0),
          Math.min(ay, by) - (ay === by ? t / 2 : 0),
          ax === bx ? t : L,
          ay === by ? t : L,
          0,
          fh,
          dk,
          col,
          0
        );
        if (type === 6) {
          c.strokeStyle = 'rgba(0,0,0,.18)';
          c.lineWidth = lw * 0.6;
          const n = Math.round(L / (S * 0.06));
          for (let k = 1; k < n; k++) {
            const u = k / n,
              p0 = P(ax + (bx - ax) * u, ay + (by - ay) * u, 0),
              p1 = P(ax + (bx - ax) * u, ay + (by - ay) * u, fh);
            c.beginPath();
            c.moveTo(p0[0], p0[1]);
            c.lineTo(p1[0], p1[1]);
            c.stroke();
          }
        }
        if (type === 4 || type === 7 || type === 8) {
          c.strokeStyle = 'rgba(0,0,0,.14)';
          c.lineWidth = lw * 0.6;
          const p0 = P(ax, ay, fh * 0.5),
            p1 = P(bx, by, fh * 0.5);
          c.beginPath();
          c.moveTo(p0[0], p0[1]);
          c.lineTo(p1[0], p1[1]);
          c.stroke();
        }
        continue;
      }
      c.strokeStyle = col;
      c.lineWidth = lw;
      const n = Math.max(1, Math.round(L / (S * (type === 5 ? 0.2 : 0.06))));
      for (let k = 0; k <= n; k++) {
        const u = k / n,
          px = ax + (bx - ax) * u,
          py = ay + (by - ay) * u,
          p0 = P(px, py, 0),
          p1 = P(px, py, fh * (type === 3 && k % 2 ? 0.85 : 1));
        c.beginPath();
        c.moveTo(p0[0], p0[1]);
        c.lineTo(p1[0], p1[1]);
        c.stroke();
        if (type === 1 || type === 3) {
          c.fillStyle = col;
          c.fillRect(p1[0] - lw * 0.7, p1[1] - lw * 1.2, lw * 1.4, lw * 1.4);
        }
      }
      for (const hz of type === 5
        ? [fh * 0.45, fh * 0.9]
        : type === 3
          ? [fh * 0.3, fh * 0.8]
          : [fh * 0.35, fh * 0.7]) {
        const p0 = P(ax, ay, hz),
          p1 = P(bx, by, hz);
        c.lineWidth = lw * (type === 5 ? 1.3 : 0.9);
        c.beginPath();
        c.moveTo(p0[0], p0[1]);
        c.lineTo(p1[0], p1[1]);
        c.stroke();
      }
    }
  });
}
const fenceType = (i, rich) => {
  const v = hh(i, 601);
  if (v < 0.18) return rich ? 7 : 8;
  /* every house has a boundary: low stone or brick walls replace the old open yards */ return rich
    ? [1, 4, 2, 1, 2, 1][(hh(i, 602) * 6) | 0]
    : [1, 1, 2, 5, 6, 1, 4][(hh(i, 602) * 7) | 0];
};
function hDetail(c, x, y, w, d, h, wall) {
  setM(c, SCR);
  for (const [x1, y1, x2, y2, nx, ny] of SIDES(x, y, w, d)) {
    if (GM[1] * nx + GM[3] * ny <= 0.001) continue;
    const q = (u) => [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u],
      L = Math.hypot(x2 - x1, y2 - y1);
    if (showCloseDetail() && L >= 9) {
      const left = q(0.36),
        right = q(0.64);
      seg(c, P(...left, h * 0.7), P(...right, h * 0.7), 'rgba(32,34,40,.48)', 1.8);
      seg(c, P(...left, h * 0.76), P(...right, h * 0.76), '#f2e5cd', 1);
      for (const u of [0.23, 0.77]) {
        seg(c, P(...q(u), h * 0.4), P(...q(u), h * 0.78), 'rgba(32,51,74,.32)', 1);
      }
    }
    if (L < S * 0.15) continue;
    poly(
      c,
      [P(...q(0.42), 0), P(...q(0.58), 0), P(...q(0.58), h * 0.62), P(...q(0.42), h * 0.62)],
      '#7a4e36'
    );
    for (const u of [0.14, 0.68])
      poly(
        c,
        [P(...q(u), h * 0.4), P(...q(u + 0.18), h * 0.4), P(...q(u + 0.18), h * 0.78), P(...q(u), h * 0.78)],
        '#cfe6f5'
      );
    for (const u of [0.14, 0.68])
      poly(
        c,
        [
          P(...q(u - 0.02), h * 0.37),
          P(...q(u + 0.2), h * 0.37),
          P(...q(u + 0.2), h * 0.41),
          P(...q(u - 0.02), h * 0.41),
        ],
        '#ffffff'
      );
  }
}
function bDetail(c, x, y, w, d, h, top) {
  const k = hh(x * 3.1 + y * 7.3, 77),
    fl = S * 0.24,
    lw = Math.max(0.6, S * 0.012);
  setM(c, SCR);
  for (const [x1, y1, x2, y2, nx, ny] of SIDES(x, y, w, d)) {
    if (GM[1] * nx + GM[3] * ny <= 0.001) continue;
    const bh = Math.min(h * 0.22, S * 0.2);
    poly(c, [P(x1, y1, 0), P(x2, y2, 0), P(x2, y2, bh), P(x1, y1, bh)], 'rgba(30,35,45,.16)');
    const L = Math.hypot(x2 - x1, y2 - y1),
      dw = Math.min(S * 0.12, L * 0.3),
      u0 = 0.5 - dw / L / 2,
      u1 = 0.5 + dw / L / 2,
      q = (u) => [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u];
    poly(c, [P(...q(u0), 0), P(...q(u1), 0), P(...q(u1), bh * 0.85), P(...q(u0), bh * 0.85)], '#3b4450');
    c.strokeStyle = 'rgba(0,0,0,.09)';
    c.lineWidth = lw;
    c.beginPath();
    let n = 0;
    for (let z = bh + fl; z < h - fl * 0.4 && n < 40; z += fl, n++) {
      const a = P(x1, y1, z),
        b = P(x2, y2, z);
      c.moveTo(a[0], a[1]);
      c.lineTo(b[0], b[1]);
    }
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)';
    c.beginPath();
    const a = P(x1, y1, h),
      b = P(x2, y2, h);
    c.moveTo(a[0], a[1]);
    c.lineTo(b[0], b[1]);
    c.stroke();
  }
  const e = Math.min(w, d) * 0.1;
  poly(
    c,
    [P(x + e, y + e, h), P(x + w - e, y + e, h), P(x + w - e, y + d - e, h), P(x + e, y + d - e, h)],
    shade(top, -0.07)
  );
  if (w < S * 0.3 || d < S * 0.3) return;
  if (k < 0.35) {
    for (let j = 0; j < 2; j++)
      box3(c, x + w * (0.2 + j * 0.35), y + d * 0.3, w * 0.2, d * 0.22, h, S * 0.07, '#d4d8dc', '#9aa3ab', 0);
  } else if (k < 0.6) {
    const cx = x + w * 0.65,
      cy = y + d * 0.35,
      r = Math.min(w, d) * 0.13;
    for (const [a, b] of [
      [-1, -1],
      [1, 1],
    ]) {
      const p0 = P(cx + a * r * 0.6, cy + b * r * 0.6, h),
        p1 = P(cx + a * r * 0.6, cy + b * r * 0.6, h + S * 0.1);
      c.strokeStyle = '#5d4a3a';
      c.lineWidth = lw * 1.5;
      c.beginPath();
      c.moveTo(p0[0], p0[1]);
      c.lineTo(p1[0], p1[1]);
      c.stroke();
    }
    box3(c, cx - r, cy - r, r * 2, r * 2, h + S * 0.1, S * 0.16, '#8a6a4c', '#7a5a3e', 0);
    poly(
      c,
      [P(cx - r, cy - r, h + S * 0.26), P(cx + r, cy - r, h + S * 0.26), P(cx, cy, h + S * 0.33)],
      '#6b4f37'
    );
  } else if (k < 0.8) {
    const p0 = P(x + w * 0.7, y + d * 0.6, h),
      p1 = P(x + w * 0.7, y + d * 0.6, h + S * 0.45);
    c.strokeStyle = '#5d6670';
    c.lineWidth = lw * 1.3;
    c.beginPath();
    c.moveTo(p0[0], p0[1]);
    c.lineTo(p1[0], p1[1]);
    c.stroke();
    const p2 = P(x + w * 0.7, y + d * 0.6, h + S * 0.3);
    c.beginPath();
    c.moveTo(p2[0] - S * 0.06, p2[1]);
    c.lineTo(p2[0] + S * 0.06, p2[1]);
    c.stroke();
    if (((TT * 2) | 0) % 2) {
      c.fillStyle = '#ff4a4a';
      c.fillRect(p1[0] - 1.5, p1[1] - 1.5, 3, 3);
    }
  } else
    box3(c, x + w * 0.25, y + d * 0.55, w * 0.26, d * 0.24, h, S * 0.13, shade(top, -0.12), '#9aa0a8', 0);
}
function house(c, x, y, w, d, h, wall, roof, roof2) {
  if (buildingTint) {
    roof = mix(roof, buildingTint, 0.28);
    roof2 = mix(roof2, buildingTint, 0.28);
  }
  BOXES.push({ x, y, w, d, h });
  box3(c, x, y, w, d, 0, h, wall, wall);
  if (S > 9) hDetail(c, x, y, w, d, h, wall);
  const e = w * 0.06,
    rh = Math.min(d * 0.5, w * 0.4),
    ym = y + d / 2,
    z = h,
    z2 = h + rh,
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
  const dp = (f) => {
    let t2 = 0,
      n = 0;
    for (let k = 0; k < 4; k++)
      if (f[k]) {
        t2 += GM[1] * f[k][0] + GM[3] * f[k][1];
        n++;
      }
    return t2 / n;
  };
  Fs.sort((a, b) => dp(a) - dp(b));
  for (const f of Fs) {
    const pts = f
        .slice(0, 4)
        .filter(Boolean)
        .map((q) => P(q[0], q[1], q[2])),
      front = GM[1] * f[4] + GM[3] * f[5] > 0,
      sx = GM[0] * f[4] + GM[2] * f[5];
    poly(c, pts, f[3] ? shade(front ? roof : roof2, -0.1 * sx) : shade(wall, -0.1 - 0.15 * sx));
    if (showCloseDetail()) roofTiles(c, pts, w, rh);
  }
  if (S > 9) {
    const cw = w * 0.11;
    box3(c, x + w * 0.7, y + d * 0.25, cw, cw, h + rh * 0.35, rh * 0.95, '#8a4f3c', '#a85f48', 0);
  }
  if (w > d * 1.2)
    box3(c, x + w * 0.72, y + d * 0.25, w * 0.08, d * 0.18, h, rh * 0.95, shade(roof, -0.35), '#9a6b52', 0);
  Rc(c, x + w * 0.42, y + d - h * 0.6, w * 0.16, h * 0.6, '#7a5238');
  wins(c, x + w * 0.12, y + d - h * 0.75, w * 0.22, h * 0.35, 1, 1);
  wins(c, x + w * 0.66, y + d - h * 0.75, w * 0.22, h * 0.35, 1, 1);
}
