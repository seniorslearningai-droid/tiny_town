function drawStationBuilding(c, x, y, W, S, t, id) {
  lot(c, x, y, W, '#cfd2d6');
  const b = blds[id],
    k = b ? stTrk(b) : { ax: 'h', r: 1 },
    h = k.ax === 'h',
    cl = (k.r + 0.5) / 2,
    t1 = S,
    g = t1 * 0.42;
  /* in the station's own frame: u runs along the track, v across it; F maps back to the ground */
  const F = (u, v, du, dv) =>
      h ? [x + W * u, y + W * v, W * du, W * dv] : [x + W * v, y + W * u, W * dv, W * du],
    R4 = (u, v, du, dv, col) => {
      const q = F(u, v, du, dv);
      Rc(c, q[0], q[1], q[2], q[3], col);
    };
  R4(0, cl - g / 2 / W, 1, g / W, '#b9a68e');
  for (let q = 0; q < 12; q++) R4(q / 12 + 0.015, cl - g / 2 / W, 0.025, g / W, '#6d4c33');
  R4(0, cl - (g * 0.3) / W, 1, Math.max(1, t1 * 0.05) / W, '#666');
  R4(0, cl + (g * 0.25) / W, 1, Math.max(1, t1 * 0.05) / W, '#666');
  const side = k.r ? -1 : 1,
    pv = cl + side * (g / 2 / W),
    pw = 0.14;
  R4(0, side > 0 ? pv : pv - pw, 1, pw, '#d9d4c8');
  R4(0, side > 0 ? pv : pv + pw - 0.02, 1, 0.02, '#f5c518');
  if (blds[id]?.active) {
    const p = ((t * 0.25) % 1.6) - 0.3,
      u0 = Math.max(0, p),
      u1 = Math.min(1, p + 0.55);
    if (u1 > u0) {
      R4(u0, cl - (g * 0.35) / W, u1 - u0, (g * 0.7) / W, '#3d8bfd');
      R4(u0 + 0.02, cl - (g * 0.18) / W, Math.max(0, u1 - u0 - 0.04), (g * 0.18) / W, '#bfe0ff');
    }
  }
  const bv = side > 0 ? pv + pw + 0.04 : 0.08,
    bd = side > 0 ? 1 - bv - 0.06 : pv - pw - 0.04 - 0.08,
    q = F(0.1, bv, 0.8, bd);
  block(c, q[0], q[1], q[2], q[3], W * 0.2, '#c94f3d', '#efe3d3');
  if (S >= 14) {
    const pz = W * 0.13;
    for (const u of [0.15, 0.5, 0.85]) {
      const a = F(u, side > 0 ? pv + pw * 0.8 : pv - pw * 0.8, 0, 0);
      seg(c, P(a[0], a[1], 0), P(a[0], a[1], pz), '#7d868f', Math.max(0.8, S * 0.015));
    }
    const cq = F(0.08, side > 0 ? pv : pv - pw, 0.84, pw);
    box3(c, cq[0], cq[1], cq[2], cq[3], pz, W * 0.015, '#8a929a', '#6f7780', 0);
    const cl2 = F(0.5, side > 0 ? pv + pw * 0.5 : pv - pw * 0.5, 0, 0);
    sdot(c, P(cl2[0], cl2[1], pz - W * 0.03), Math.max(1.2, S * 0.03), '#ffffff');
  }
}
