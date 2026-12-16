// a convex prism of any footprint (world points), faces drawn back to front
function prism(c, pts, z0, h, top, side) {
  setM(c, SCR);
  const n = pts.length,
    z1 = z0 + h,
    f = [];
  for (let k = 0; k < n; k++) {
    const a = pts[k],
      b = pts[(k + 1) % n];
    f.push([GM[1] * (a[0] + b[0]) + GM[3] * (a[1] + b[1]), a, b]);
  }
  f.sort((p, q) => p[0] - q[0]);
  for (const [, a, b] of f) {
    const ex = b[0] - a[0],
      ey = b[1] - a[1],
      l = Math.hypot(ex, ey) || 1;
    poly(
      c,
      [P(a[0], a[1], z0), P(b[0], b[1], z0), P(b[0], b[1], z1), P(a[0], a[1], z1)],
      shade(side, ((ex * 0.6 - ey * 0.8) / l) * 0.12)
    );
  }
  poly(
    c,
    pts.map((p) => P(p[0], p[1], z1)),
    top
  );
}
// helicopters: parked, spin up, lift off, fly away, come back and land
function heliSt(C, i, t) {
  const h = apLay(C).heli[i];
  if (!h) return null;
  const [x, y] = pXY(C, h[0], h[1]),
    cx = x + S * 0.5,
    cy = y + S * 0.5,
    ph = (t / 22 + hh(C.k * 5 + i, 3)) % 1,
    an = hh(C.k + i * 3, 7) * 6.283,
    ax = Math.cos(an),
    ay = Math.sin(an);
  let d = 0,
    z = 0,
    spin = 0,
    back = 0;
  if (ph < 0.3) spin = 0;
  else if (ph < 0.4) spin = (ph - 0.3) / 0.1;
  else if (ph < 0.52) {
    spin = 1;
    z = ((ph - 0.4) / 0.12) ** 2 * S * 1.1;
  }
  let px = cx,
    py = cy,
    hx = Math.sin(an),
    hy = -Math.cos(an);
  if (ph >= 0.52 && ph < 0.86) {
    spin = 1;
    const q = (ph - 0.52) / 0.34,
      Rr = S * 7,
      th = an + Math.PI + q * 6.283;
    px = cx + ax * Rr + Math.cos(th) * Rr;
    py = cy + ay * Rr + Math.sin(th) * Rr;
    hx = -Math.sin(th);
    hy = Math.cos(th);
    z = S * (1.1 + 2.2 * Math.sin(Math.PI * q));
  } else if (ph >= 0.86) {
    spin = 1;
    const q = (ph - 0.86) / 0.14;
    z = q > 0.97 ? 0 : (1 - q) ** 1.4 * S * 1.1;
  }
  return {
    x: px,
    y: py,
    z,
    hx,
    hy,
    spin,
    rot: t * 14 * spin + i,
    col: ['#e5484d', '#f2f4f6', '#3d8bfd', '#f5c518'][(hh(C.k + i, 5) * 4) | 0],
    pad: z < S * 0.35 && d < S * 0.1,
  };
}
function heliDraw(c, h) {
  const { x, y, z, hx, hy, spin, rot, col } = h,
    ox = -hy,
    oy = hx,
    w = (a, b) => [x + (hx * a + ox * b) * S, y + (hy * a + oy * b) * S],
    pp = (a, b, zz) => {
      const q = w(a, b);
      return P(q[0], q[1], zz);
    },
    lw = Math.max(1, S * 0.02);
  if (z > S * 0.05) {
    c.globalAlpha = 0.22;
    Ci(c, x, y, S * 0.2, '#1a2a1a');
    c.globalAlpha = 1;
  }
  for (const sg of [1, -1]) {
    seg(c, pp(0.2, 0.1 * sg, z), pp(-0.18, 0.1 * sg, z), '#3a4048', lw);
    seg(c, pp(0.08, 0.1 * sg, z), pp(0.08, 0.06 * sg, z + S * 0.06), '#3a4048', lw);
    seg(c, pp(-0.1, 0.1 * sg, z), pp(-0.1, 0.06 * sg, z + S * 0.06), '#3a4048', lw);
  }
  seg(c, pp(-0.15, 0, z + S * 0.13), pp(-0.48, 0, z + S * 0.15), col, Math.max(1.2, S * 0.045));
  seg(c, pp(-0.46, 0, z + S * 0.13), pp(-0.51, 0, z + S * 0.27), col, Math.max(1, S * 0.03));
  prism(
    c,
    [w(0.22, 0), w(0.14, 0.09), w(-0.12, 0.09), w(-0.18, 0), w(-0.12, -0.09), w(0.14, -0.09)],
    z + S * 0.05,
    S * 0.13,
    col,
    col[0] === '#' ? col : '#888888'
  );
  prism(
    c,
    [w(0.24, 0), w(0.16, 0.07), w(0.07, 0.07), w(0.07, -0.07), w(0.16, -0.07)],
    z + S * 0.08,
    S * 0.12,
    '#9fd3f5',
    '#5a9cc8'
  );
  const zr = z + S * 0.24;
  seg(c, pp(0, 0, z + S * 0.18), pp(0, 0, zr), '#333', lw);
  if (spin > 0.5) {
    c.globalAlpha = 0.16;
    setM(c, SCR);
    poly(
      c,
      Array.from({ length: 16 }, (_, k) =>
        pp(Math.cos((k / 16) * 6.283) * 0.46, Math.sin((k / 16) * 6.283) * 0.46, zr)
      ),
      '#cfd5db'
    );
    c.globalAlpha = 1;
  }
  c.globalAlpha = spin > 0.5 ? 0.65 : 1;
  for (let k = 0; k < 2; k++) {
    const a = rot + (k * Math.PI) / 2,
      ca = Math.cos(a) * 0.46,
      sa = Math.sin(a) * 0.46;
    seg(c, pp(ca, sa, zr), pp(-ca, -sa, zr), '#2b3036', Math.max(1, S * 0.025));
  }
  c.globalAlpha = 1;
}
