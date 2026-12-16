const LVC = ['#b9c46b', '#b1c066', '#a8b963', '#9fb064', '#a9a48f', '#c9c7bb'];
const hz = (i) => (elev && i >= 0 ? elev[i] * S * EHK : 0);
function tileG(i) {
  if (i < 0 || !elev || !FLAT || (!elev[i] && FLAT[i])) return VG;
  const V = VG;
  if (FLAT[i]) return [V[0], V[1], V[2], V[3], V[4], V[5] - elev[i] * S * EHK * ZK];
  const x = i % COLS,
    y = (i / COLS) | 0,
    C1 = COLS + 1,
    E = S * EHK,
    h00 = CORN[y * C1 + x] * E,
    h10 = CORN[y * C1 + x + 1] * E,
    h01 = CORN[(y + 1) * C1 + x] * E,
    h11 = CORN[(y + 1) * C1 + x + 1] * E;
  const gx = (h10 - h00 + (h11 - h01)) / (2 * S),
    gy = (h01 - h00 + (h11 - h10)) / (2 * S),
    zm = (h00 + h10 + h01 + h11) / 4,
    cx = (x + 0.5) * S,
    cy = (y + 0.5) * S;
  return [V[0], V[1] - ZK * gx, V[2], V[3] - ZK * gy, V[4], V[5] - ZK * (zm - gx * cx - gy * cy)];
}
const atT = (c, i) => {
  setG(tileG(i));
  setM(c, GM);
};
function edgeWall(c, i) {
  const x = i % COLS,
    y = (i / COLS) | 0,
    C1 = COLS + 1,
    E = S * EHK;
  setG(VG);
  setM(c, SCR);
  for (const [on, x1, y1, x2, y2, nx, ny] of [
    [y === 0, x, y, x + 1, y, 0, -1],
    [x === COLS - 1, x + 1, y, x + 1, y + 1, 1, 0],
    [y === ROWS - 1, x + 1, y + 1, x, y + 1, 0, 1],
    [x === 0, x, y + 1, x, y, -1, 0],
  ]) {
    if (!on || VG[1] * nx + VG[3] * ny <= 0.001) continue;
    const h1 = CORN[y1 * C1 + x1] * E,
      h2 = CORN[y2 * C1 + x2] * E;
    if (!h1 && !h2) continue;
    poly(
      c,
      [P(x1 * S, y1 * S, 0), P(x2 * S, y2 * S, 0), P(x2 * S, y2 * S, h2), P(x1 * S, y1 * S, h1)],
      shade('#a07a52', nx + ny > 0 ? -0.06 : 0.04)
    );
  }
}
function slopeGround(c, i) {
  const x = i % COLS,
    y = (i / COLS) | 0,
    C1 = COLS + 1,
    E = S * EHK,
    px = x * S,
    py = y * S,
    a = CORN[y * C1 + x],
    b = CORN[y * C1 + x + 1],
    d = CORN[(y + 1) * C1 + x],
    e = CORN[(y + 1) * C1 + x + 1];
  setG(VG);
  setM(c, SCR);
  const top = Math.max(a, b, d, e),
    col = tc_(top >= 4 ? LVC[Math.min(5, top)] : '#a39d5c'),
    dzx = (b + e - a - d) / 2,
    dzy = (d + e - a - b) / 2;
  const A = P(px, py, a * E),
    B2 = P(px + S, py, b * E),
    D2 = P(px, py + S, d * E),
    E2 = P(px + S, py + S, e * E);
  const sh = clamp(0.2 * dzx - 0.22 * dzy - 0.06, -0.38, 0.2),
    f = shade(col, sh);
  c.lineJoin = 'round';
  c.strokeStyle = f;
  c.lineWidth = 0.8;
  poly(c, [A, B2, E2, D2], f);
  c.beginPath();
  c.moveTo(...A);
  c.lineTo(...B2);
  c.lineTo(...E2);
  c.lineTo(...D2);
  c.closePath();
  c.stroke();
  // downhill hatch marks: the usual map sign for a slope, so steep (unbuildable) ground stands out
  const gl = Math.hypot(dzx, dzy);
  if (S < 6 || !gl) return;
  const ux = -dzx / gl,
    uy = -dzy / gl,
    zt = (u, v) => (a * (1 - u) * (1 - v) + b * u * (1 - v) + d * (1 - u) * v + e * u * v) * E;
  c.strokeStyle = shade(f, -0.22);
  c.lineWidth = Math.max(1, S * 0.045);
  c.lineCap = 'round';
  c.beginPath();
  for (const o of [-0.28, 0, 0.28]) {
    const u0 = 0.5 - ux * 0.2 - uy * o,
      v0 = 0.5 - uy * 0.2 + ux * o,
      u1 = u0 + ux * 0.34,
      v1 = v0 + uy * 0.34;
    if (Math.min(u0, v0, u1, v1) < 0.04 || Math.max(u0, v0, u1, v1) > 0.96) continue;
    c.moveTo(...P(px + u0 * S, py + v0 * S, zt(u0, v0)));
    c.lineTo(...P(px + u1 * S, py + v1 * S, zt(u1, v1)));
  }
  c.stroke();
  c.lineCap = 'butt';
}
