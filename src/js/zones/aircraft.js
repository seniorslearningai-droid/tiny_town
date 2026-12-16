/* a large airport's four airlines (made-up names): the first two fly from terminal 1, the others from terminal 2; their colours go on tails, check-in signs and gates */
const AIRL = [
  ['LARKAIR', '#e5484d'],
  ['TEALSKY', '#14a3a3'],
  ['POPJET', '#f28c28'],
  ['HONEYWING', '#e8a91c'],
  ['BLUEFINCH', '#3d8bfd'],
  ['PLUMLINE', '#7a5cd6'],
  ['FERNWAY', '#3fb85c'],
  ['CLOUDBERRY', '#c2185b'],
];
function apAir(C) {
  if (C.air) return C.air;
  const o = AIRL.map((a, k) => [hh(C.k * 3 + k, 49), a])
    .sort((p, q) => p[0] - q[0])
    .map((p) => p[1]);
  return (C.air = o.slice(0, 4));
}
function apPiers(C, y) {
  const top = y.top,
    v0 = Math.max(top - 4, 3);
  if (top - 1 < v0) return null;
  if (y.mono) {
    const m = y.mono;
    return top - 1 >= v0 + 2
      ? {
          cols: [Math.floor((y.t0 + m.m0 - 1) / 2), Math.floor((m.m0 + 2 + y.t0 + y.span - 1) / 2)],
          v0,
          sat: 1,
        }
      : null;
  }
  const cols = [];
  for (let k = 0; ; k++) {
    const cu = y.t0 + 1 + k * 4;
    if (cu + 1 >= y.t0 + y.span || cu + 1 >= C.L - 1) break;
    cols.push(cu);
  }
  if (!cols.length && y.span >= 3) cols.push(y.t0 + 1);
  return cols.length ? { cols, v0 } : null;
}
/* one plane's round trip: it waits in front of the terminal, taxis out across the grass, lines up, speeds down the runway
   and climbs away; a little later it comes back in to land, slows down, and taxis back to the terminal */
function apFP(C) {
  if (Object.prototype.hasOwnProperty.call(C, 'fp') && C.fp.s === C.stage) return C.fp;
  const y = apLay(C),
    L = C.L,
    vl = y.vl + 0.5,
    um = Math.min(L - 2.5, Math.max(2.5, y.t0 + (y.span >> 1) + 0.5)),
    a = 1.5,
    b = L - 1.5,
    sg = [];
  const add = (p, q, d, e, dir) => sg.push({ p, q, d, e, dir }),
    tx = (p, q) => add(p, q, Math.max(0.3, Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.7), 0);
  add([um, vl, 0], [um, vl, 0], 6, 0, [-1, 0]);
  tx([um, vl, 0], [a, vl, 0]);
  tx([a, vl, 0], [a, 1.5, 0]);
  tx([a, 1.5, 0], [a, 0.5, 0]);
  add([a, 0.5, 0], [a, 0.5, 0], 1.2, 0, [1, 0]);
  add([a, 0.5, 0], [L * 0.6, 0.5, 0], 5, 1);
  add([L * 0.6, 0.5, 0], [L + 8, 0.5, 4], 4, 0);
  add(null, null, 6, 0);
  add([-8, 0.5, 4], [a, 0.5, 0], 6, 0);
  add([a, 0.5, 0], [b, 0.5, 0], 6, 2);
  tx([b, 0.5, 0], [b, 1.5, 0]);
  tx([b, 1.5, 0], [b, vl, 0]);
  tx([b, vl, 0], [um, vl, 0]);
  let T0 = 0;
  for (const g of sg) {
    g.t0 = T0;
    T0 += g.d;
  }
  return (C.fp = { s: C.stage, sg, T: T0 });
}
function apFly(c, C, u, v, S, t, col) {
  const f = apFP(C),
    tc = (((t + C.k * 7.3) % f.T) + f.T) % f.T;
  let g = null;
  for (const q of f.sg)
    if (tc >= q.t0 && tc < q.t0 + q.d) {
      g = q;
      break;
    }
  if (!g || !g.p) return;
  let p = (tc - g.t0) / g.d;
  p =
    g.e === 1
      ? p * p
      : g.e === 2
        ? 1 - (1 - p) * (1 - p)
        : p; /* speeds up for take-off, slows down after landing */
  const U = g.p[0] + (g.q[0] - g.p[0]) * p,
    V = g.p[1] + (g.q[1] - g.p[1]) * p,
    Zt = g.p[2] + (g.q[2] - g.p[2]) * p;
  if (
    Math.min(C.L - 1, Math.max(0, Math.floor(U))) !== u ||
    Math.min(C.W - 1, Math.max(0, Math.floor(V))) !== v
  )
    return; /* drawn with the square under it (or the nearest edge square once it is off the field) */
  let du = g.q[0] - g.p[0],
    dv = g.q[1] - g.p[1];
  if (g.dir) [du, dv] = g.dir;
  const n = Math.hypot(du, dv) || 1;
  du /= n;
  dv /= n;
  const [x, y] = pRect(C, 0, 0, U, V, 0, 0);
  plane(
    c,
    x,
    y,
    S * 0.85,
    C.horiz ? du : dv,
    C.horiz ? dv : du,
    Zt * S,
    col || ['#e5484d', '#3d8bfd', '#3fb85c'][Math.abs(C.k | 0) % 3],
    0
  );
}
function apTaxi(C, v, t) {
  const k = v === 1 ? 0 : v === C.W - 2 ? 1 : 2,
    sp = [0.03, 0.026, 0.02][k],
    p = ((t * sp + C.k * 0.37 + k * 0.41) % 1) * (C.L + 3) - 1.5;
  return { pu: k === 0 ? p : C.L - 1 - p, sg: k === 0 ? 1 : -1 };
}
/* a small airfield fills its spare grass with general aviation: rows of small hangars, tied-down light planes, a flying school, fuel, a helipad and a car park */
function apGA(C, u, v, y) {
  if (v <= 1) return 'grass';
  const L = C.L;
  if (v > y.tr) return u % 4 === 3 ? 'carpark' : 'thangar';
  if (v === 2 && u === 1) return 'heli1';
  if (v === 2 && u === L - 2) return 'school';
  if (v === y.tr - 1 && u === y.t0 + 2) return 'fuel1';
  if (v === 2) return 'thangar';
  return 'gapark';
}
function plane(c, cx, cy, len, dx, dy, z, col, small) {
  const ox = -dy,
    oy = dx,
    pt = (a, b, zz) => P(cx + dx * a * len + ox * b * len, cy + dy * a * len + oy * b * len, zz);
  const fus = (zz) => [
      pt(0.5, 0, zz),
      pt(0.44, 0.07, zz),
      pt(-0.38, 0.07, zz),
      pt(-0.5, 0.02, zz),
      pt(-0.5, -0.02, zz),
      pt(-0.38, -0.07, zz),
      pt(0.44, -0.07, zz),
    ],
    wing = (sg, zz) => [
      pt(0.14, 0.07 * sg, zz),
      pt(-0.12, 0.5 * sg, zz),
      pt(-0.2, 0.5 * sg, zz),
      pt(-0.08, 0.07 * sg, zz),
    ],
    tail = (sg, zz) => [
      pt(-0.36, 0.06 * sg, zz),
      pt(-0.47, 0.2 * sg, zz),
      pt(-0.52, 0.2 * sg, zz),
      pt(-0.47, 0.05 * sg, zz),
    ];
  const lw = Math.max(0.7, len * 0.014),
    pf = (p, f) => {
      poly(c, p, f);
      c.strokeStyle = 'rgba(35,45,58,.6)';
      c.lineWidth = lw;
      c.beginPath();
      c.moveTo(p[0][0], p[0][1]);
      for (let k = 1; k < p.length; k++) c.lineTo(p[k][0], p[k][1]);
      c.closePath();
      c.stroke();
    };
  setM(c, SCR);
  const sh = len * 0.04;
  c.globalAlpha = z > 0 ? 0.22 : 0.3;
  for (const p of [fus(0), wing(1, 0), wing(-1, 0)])
    poly(
      c,
      p.map((q) => [q[0] + sh, q[1] + sh * 0.6]),
      '#1d2630'
    );
  c.globalAlpha = 1; /* ground shadow lifts the plane off the tarmac */
  for (const sg of [1, -1]) {
    pf(wing(sg, z), small ? '#e5484d' : '#aeb7c1');
    pf(tail(sg, z), small ? '#e5484d' : col);
  }
  if (!small)
    for (const sg of [1, -1]) {
      const ez = z + len * 0.015,
        e = [
          pt(0.13, 0.17 * sg - 0.035, ez),
          pt(0.13, 0.17 * sg + 0.035, ez),
          pt(-0.03, 0.17 * sg + 0.035, ez),
          pt(-0.03, 0.17 * sg - 0.035, ez),
        ];
      pf(e, '#e9edf1');
      const n0 = pt(0.13, 0.17 * sg, ez);
      c.fillStyle = '#3a434d';
      c.beginPath();
      c.arc(n0[0], n0[1], Math.max(0.8, len * 0.028), 0, 7);
      c.fill();
    } /* engine pods match the body, dark intake at the front */
  const zf = z + len * 0.05;
  pf(fus(zf), '#ffffff');
  poly(c, [pt(0.42, 0.04, zf), pt(-0.4, 0.04, zf), pt(-0.4, 0.06, zf), pt(0.42, 0.06, zf)], col);
  poly(c, [pt(0.42, -0.04, zf), pt(-0.4, -0.04, zf), pt(-0.4, -0.06, zf), pt(0.42, -0.06, zf)], col);
  poly(c, [pt(0.5, 0, zf), pt(0.43, 0.055, zf), pt(0.41, 0, zf), pt(0.43, -0.055, zf)], '#2f3a45');
  pf([pt(-0.36, 0, zf), pt(-0.5, 0, zf), pt(-0.53, 0, zf + len * 0.24), pt(-0.44, 0, zf + len * 0.24)], col);
  poly(
    c,
    [
      pt(-0.4, 0, zf + len * 0.12),
      pt(-0.5, 0, zf + len * 0.12),
      pt(-0.52, 0, zf + len * 0.2),
      pt(-0.43, 0, zf + len * 0.2),
    ],
    '#ffffff'
  );
}
