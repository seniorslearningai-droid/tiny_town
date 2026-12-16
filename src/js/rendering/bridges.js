/* ---------- world drawing ---------- */
function brG(i) {
  const x = i % COLS,
    y = (i / COLS) | 0,
    zb = S * 0.32,
    D = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ],
    k = kind[i],
    same = (j) =>
      kind[j] === k ||
      (k === 2 && kind[j] === 1 && xr[j]) ||
      (k === 2 && kind[j] === 4 && blds[bid[j]]?.t === 'station'),
    land = D.map(([a, b]) => {
      const j = T(x + a, y + b);
      return j >= 0 && !ter[j] && same(j);
    });
  const nL = land.filter(Boolean).length;
  let gx = 0,
    gy = 0,
    zc = zb;
  if (nL === 1) {
    const [a, b] = D[land.indexOf(true)];
    gx = (-a * zb) / S;
    gy = (-b * zb) / S;
    zc = zb / 2;
  } else if (nL > 1) zc = S * 0.14;
  const V = VG,
    cx = (x + 0.5) * S,
    cy = (y + 0.5) * S;
  return {
    m: [V[0], V[1] - ZK * gx, V[2], V[3] - ZK * gy, V[4], V[5] - ZK * (zc - gx * cx - gy * cy)],
    flat: nL === 0,
    zc,
  };
}
function drawBridge(c, i, x, y, S) {
  const xx = i % COLS,
    yy = (i / COLS) | 0,
    k = kind[i],
    nb = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ].map(([a, b]) => {
      const j = T(xx + a, yy + b);
      return (
        j >= 0 &&
        (kind[j] === k ||
          (k === 2 && kind[j] === 1 && xr[j]) ||
          (k === 2 && kind[j] === 4 && blds[bid[j]]?.t === 'station'))
      );
    }),
    Bg = brG(i),
    hz = nb[1] || nb[3];
  if (Bg.flat) {
    const pw = S * 0.16;
    if (hz) box3(c, x + S * 0.42, y + S * 0.18, pw, S * 0.64, 0, Bg.zc - S * 0.07, '#a7acb3', '#878c93');
    else box3(c, x + S * 0.18, y + S * 0.42, S * 0.64, pw, 0, Bg.zc - S * 0.07, '#a7acb3', '#878c93');
    box3(c, x, y, S, S, Bg.zc - S * 0.08, S * 0.08, '#9aa0a8', '#7b8189');
  }
  setG(Bg.m);
  setM(c, GM);
  if (k === 2) Rc(c, x, y, S, S, '#8d939b');
  drawRoad(c, i, x, y, S, k);
  for (const [d, rx, ry, rw, rh] of [
    [0, 0, 0, 1, 0.05],
    [1, 0.95, 0, 0.05, 1],
    [2, 0, 0.95, 1, 0.05],
    [3, 0, 0, 0.05, 1],
  ])
    if (!nb[d]) box3(c, x + rx * S, y + ry * S, rw * S, rh * S, 0, S * 0.09, '#eef0f2', '#b4b9bf');
  suspension(c, i, hz);
  setG(VG);
  setM(c, GM);
}
// suspension bridge: each straight run over water gets two towers, main cables that sag between them and
// run down to the banks, and hangers to the deck. Drawn square by square so boats and depth order still work.
function suspension(c, i, hz) {
  const x = i % COLS,
    y = (i / COLS) | 0,
    k = kind[i],
    ok = (j) => j >= 0 && kind[j] === k && ter[j];
  let a = hz ? x : y,
    b = a;
  const at = (u) => (hz ? T(u, y) : T(x, u));
  while (ok(at(a - 1))) a--;
  while (ok(at(b + 1))) b++;
  // a highway's two lanes share one bridge: span both rows, towers reach across, cables only on the outer edges
  const hw = k === 1 && den[i] === 2,
    isH = (j) => j >= 0 && kind[j] === 1 && den[j] === 2,
    pv = !hw ? 0 : isH(hz ? T(x, y - 1) : T(x - 1, y)) ? -1 : isH(hz ? T(x, y + 1) : T(x + 1, y)) ? 1 : 0;
  if (pv) {
    const at2 = (u) => (hz ? T(u, y + pv) : T(x + pv, u));
    let a2 = a,
      b2 = b;
    while (ok(at2(a2 - 1)) || ok(at(a2 - 1))) a2--;
    while (ok(at2(b2 + 1)) || ok(at(b2 + 1))) b2++;
    for (let u = a; u >= a2; u--) if (ok(at2(u))) a = Math.min(a, u);
    for (let u = b; u <= b2; u++) if (ok(at2(u))) b = Math.max(b, u);
    a = Math.min(a, a2);
    b = Math.max(b, b2);
  }
  const L = b - a + 1;
  if (L < 3) return;
  const legV = pv < 0 ? [0.84] : pv > 0 ? [0.06] : [0.06, 0.84],
    cabV = pv < 0 ? [0.89] : pv > 0 ? [0.11] : [0.11, 0.89],
    bv0 = pv < 0 ? 0 : 0.06,
    bvl = pv ? 0.94 : 0.88;
  const me = hz ? x : y,
    zd = S * 0.32,
    inset = Math.max(0.7, Math.min(2.5, L * 0.2)),
    t1 = a + inset,
    t2 = b + 1 - inset,
    H = S * (1.05 + Math.min(L, 14) * 0.07),
    low = zd + S * 0.14;
  const cz = (u) =>
    u <= t1
      ? zd * 0.55 + ((H - zd * 0.55) * (u - a)) / (t1 - a)
      : u >= t2
        ? zd * 0.55 + ((H - zd * 0.55) * (b + 1 - u)) / (b + 1 - t2)
        : low + (H - low) * ((2 * (u - (t1 + t2) / 2)) / (t2 - t1)) ** 2;
  const W = (u, v, z) => (hz ? P(u * S, (y + v) * S, z) : P((x + v) * S, u * S, z));
  setG(VG);
  setM(c, SCR);
  // towers stand on the square that holds them: two legs, a beam under the deck and two up top
  for (const tu of [t1, t2])
    if (Math.floor(tu) === me) {
      const lw = S * 0.1;
      for (const v of legV) {
        if (hz) box3(c, tu * S - lw / 2, (y + v) * S, lw, S * 0.1, 0, H, '#e4e7eb', '#b9c0c8');
        else box3(c, (x + v) * S, tu * S - lw / 2, S * 0.1, lw, 0, H, '#e4e7eb', '#b9c0c8');
      }
      for (const z of [H * 0.72, H * 0.93]) {
        if (hz)
          box3(c, tu * S - lw * 0.4, (y + bv0) * S, lw * 0.8, S * bvl, z, S * 0.06, '#d5dae0', '#aab2bb');
        else box3(c, (x + bv0) * S, tu * S - lw * 0.4, S * bvl, lw * 0.8, z, S * 0.06, '#d5dae0', '#aab2bb');
      }
      setM(c, SCR);
    }
  c.lineCap = 'round';
  for (const v of cabV) {
    c.strokeStyle = '#59636e';
    c.lineWidth = Math.max(0.6, S * 0.022);
    c.beginPath();
    for (let q = 0; q <= 6; q++) {
      const u = me + q / 6,
        p = W(u, v, cz(u));
      q ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
    }
    c.stroke();
    c.strokeStyle = 'rgba(89,99,110,.75)';
    c.lineWidth = Math.max(0.5, S * 0.012);
    c.beginPath();
    for (const u of [me + 0.25, me + 0.75]) {
      if (u <= a + 0.1 || u >= b + 0.9) continue;
      const top = cz(u);
      if (top < zd + S * 0.05) continue;
      const p0 = W(u, v, zd + S * 0.08),
        p1 = W(u, v, top);
      c.moveTo(p0[0], p0[1]);
      c.lineTo(p1[0], p1[1]);
    }
    c.stroke();
  }
  c.lineCap = 'butt';
}
