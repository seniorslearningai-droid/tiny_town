function seaPath(w, n) {
  const par = new Int32Array(N).fill(-2),
    dist = new Int16Array(N),
    q = [w];
  par[w] = -1;
  let best = -1,
    bs = -1;
  for (let h = 0; h < q.length; h++) {
    const j = q[h],
      x = j % COLS,
      y = (j / COLS) | 0;
    if (dist[j] >= 4) {
      let o = 0;
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1],
      ]) {
        const k = T(x + a, y + b);
        if (k >= 0 && ter[k] === 1 && kind[k] !== 5) o++;
      }
      const sc = Math.min(dist[j], 18) + (o === 8 ? 5 : 0) + hh(j + n * 31, 9) * 3;
      if (sc > bs) {
        bs = sc;
        best = j;
      }
    }
    if (dist[j] >= 22) continue;
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      if (x + a < 0 || x + a >= COLS || y + b < 0 || y + b >= ROWS) continue;
      const k = T(x + a, y + b);
      if (ter[k] === 1 && kind[k] !== 5 && par[k] === -2 && !SHIPAT.has(k)) {
        par[k] = j;
        dist[k] = dist[j] + 1;
        q.push(k);
      }
    }
  }
  if (best < 0) return null;
  const p = [];
  for (let j = best; j >= 0; j = par[j]) p.push(j);
  return p.reverse();
}
function shipAt(c, wi, px, py, S, t) {
  const e = SHIPAT.get(wi);
  if (!e || shipPos(e, t)) return;
  const { C, dx, dy } = e,
    s = C.stage,
    bob = Math.sin(t * 1.2 + wi) * S * 0.01;
  if (s === 1) {
    for (let k = 0; k < 2; k++) {
      const bx = px + S * (0.25 + k * 0.4),
        by = py + S * (0.4 + k * 0.15) + Math.sin(t + k) * S * 0.02;
      box3(
        c,
        bx - S * 0.12,
        by - S * 0.05,
        S * 0.24,
        S * 0.1,
        0,
        S * 0.05,
        '#f2f2f2',
        ['#3d8bfd', '#e5484d'][k],
        0
      );
      seg(c, P(bx, by, S * 0.05), P(bx, by, S * 0.3), '#8a5f3a', Math.max(1, S * 0.015));
    }
    return;
  }
  const len = S * (s === 2 ? 1.3 : s === 3 ? 2 : 2.6),
    wd = S * (s === 2 ? 0.36 : 0.46),
    cx = px + S * 0.5 + dx * S * 0.1,
    cy = py + S * 0.5 + dy * S * 0.1,
    along = dx ? 0 : 1;
  const x = along ? cx - len / 2 : cx - wd / 2,
    y = along ? cy - wd / 2 : cy - len / 2,
    w = along ? len : wd,
    d = along ? wd : len,
    hull = ['#2f4f8f', '#c0392b', '#264653', '#3a3f4a'][(hh(wi, 2) * 4) | 0];
  box3(c, x, y, w, d, bob, S * 0.12, '#7d868f', hull, 0);
  if (s >= 3) {
    const n = Math.floor(len / (S * 0.26)),
      D = createDrawQueue();
    for (let k = 1; k < n; k++)
      for (let r = 0; r < 2; r++) {
        const ox = along ? x + k * S * 0.26 - S * 0.1 : x + wd * (r * 0.5) + S * 0.02,
          oy = along ? y + wd * (r * 0.5) + S * 0.02 : y + k * S * 0.26 - S * 0.1,
          cw = along ? S * 0.2 : wd * 0.44,
          cd = along ? wd * 0.44 : S * 0.2,
          hgt = 1 + ((hh(wi * 7 + k * 3 + r, 4) * 3) | 0);
        D.add(ox + cw / 2, oy + cd / 2, () => {
          for (let z = 0; z < hgt; z++)
            box3(
              c,
              ox,
              oy,
              cw,
              cd,
              S * 0.12 + z * S * 0.07 + bob,
              S * 0.07,
              shade(CONT[(hh(wi + k * 5 + r + z, 6) * CONT.length) | 0], 0.1),
              CONT[(hh(wi + k * 5 + r + z, 6) * CONT.length) | 0],
              0
            );
        });
      }
    D.run();
  } else {
    const ox = along ? x + len * 0.3 : x + wd * 0.2,
      oy = along ? y + wd * 0.2 : y + len * 0.3;
    box3(
      c,
      ox,
      oy,
      along ? len * 0.4 : wd * 0.6,
      along ? wd * 0.6 : len * 0.4,
      S * 0.12 + bob,
      S * 0.06,
      '#b48a52',
      '#8a5f3a',
      0
    );
  }
  const sx = along ? x + len * 0.06 : x + wd * 0.15,
    sy = along ? y + wd * 0.15 : y + len * 0.06;
  box3(
    c,
    sx,
    sy,
    along ? S * 0.22 : wd * 0.7,
    along ? wd * 0.7 : S * 0.22,
    S * 0.12 + bob,
    S * 0.26,
    '#ffffff',
    '#e6e8ea',
    0
  );
  const fx = along ? sx + S * 0.05 : sx + wd * 0.25,
    fy = along ? sy + wd * 0.25 : sy + S * 0.05;
  box3(c, fx, fy, S * 0.08, S * 0.08, S * 0.38 + bob, S * 0.12, '#e5484d', '#c0392b', 0);
  const sp = P(fx + S * 0.04, fy + S * 0.04, S * 0.5);
  scr(c, () => smoke(c, sp[0], sp[1], S, t + wi, '#9a9a9a', 0.8));
}
// sailing ships join the depth queue so buildings in front hide them
function queueShips(c, t) {
  for (const e of SHIPAT.values()) {
    const p = shipPos(e, t);
    if (p) queueObject(p.x, p.y, () => shipBody(c, p.x, p.y, p.hx, p.hy, e.C.stage, e.n + e.j, t), null, VG);
  }
  sortQueue();
}
function portMovers(c, t) {
  for (const C0 of PCOMP) {
    if (C0.type !== 1 || C0.stage < 1) continue;
    setG(tileG(C0.tiles[0]));
    const C = C0.L >= 3 && C0.W >= 3 ? (apIn(C0, C0.tiles[0]), C0.inn) : C0;
    if (C.L < 4) continue;
    const s = C.stage,
      Tp = s === 1 ? 30 : 40,
      ly = apLay(C);
    ly.heli.forEach((h, k) => {
      const q = heliSt(C, k, t);
      if (q && !q.pad) heliDraw(c, q);
    });
    if (ly.strips) {
      // Taxi from the terminal side up to the hold line. Keep this traffic clear of the crossing.
      const stop = C.cols[C.cols.length - 1] + 1.5,
        far = (C.wing?.axis.L ?? C.L) - 1.5;
      const phase = (t / 24 + hh(C.k, 71)) % 1;
      const f = Math.min(1, Math.max(0, (phase < 0.5 ? phase : 1 - phase) * 2.6 - 0.15));
      const [tx, ty] = pRect(C, 0, 0, far + (stop - far) * f, C.wing ? ly.vl + 0.5 : 1.5, 0, 0);
      const sign = phase < 0.5 ? -1 : 1;
      plane(c, tx, ty, S * 0.78, C.horiz ? sign : 0, C.horiz ? 0 : sign, 0, '#3d8bfd', 0);
    }
    // Ground phases span .78 through .14. Half a cycle separates perpendicular traffic.
    const strips =
      ly.strips ||
      (ly.rw2
        ? [
            [C, 0, 1, 0],
            [C, C.W - 1, -1, 0.5],
          ]
        : [[C, 0, 1, 0]]);
    for (const [axis, row, dir, off] of strips) {
      const dx = axis.horiz ? 1 : 0,
        dy = 1 - dx,
        ph = (t / Tp + hh(C.k, 1) + off) % 1;
      const [sx, sy] = pXY(axis, 0, row),
        Lp = axis.L * S,
        len = S * (s === 1 ? 0.42 : s === 2 ? 0.6 : 0.9),
        col = ['#e5484d', '#3d8bfd', '#7a5cd6', '#3fb85c'][((t / Tp) | 0) % 4];
      let a, z;
      const nsg = row === 0 || axis === C.wing?.axis ? -1 : 1,
        nx = nsg * dy,
        ny = nsg * dx,
        x0 = sx + (dx ? 0 : S * 0.5),
        y0 = sy + (dy ? 0 : S * 0.5),
        W2 = (a, b) => {
          const pos = dir > 0 ? S * 0.1 + a : Lp - S * 0.1 - a;
          return [x0 + dx * pos + nx * b, y0 + dy * pos + ny * b];
        };
      const R = Math.max(S * 3, Lp * 0.3),
        a1 = Lp * 0.9,
        a2 = Lp * 1.25,
        a0 = -Lp * 0.35,
        segs = [a2 - a1, Math.PI * R, a2 - a0, Math.PI * R],
        tot = segs[0] + segs[1] + segs[2] + segs[3];
      const loop = (f) => {
        let d = f * tot;
        if (d < segs[0]) return [a1 + d, 0];
        d -= segs[0];
        if (d < segs[1]) {
          const th = -Math.PI / 2 + d / R;
          return [a2 + Math.cos(th) * R, R + Math.sin(th) * R];
        }
        d -= segs[1];
        if (d < segs[2]) return [a2 - d, 2 * R];
        d -= segs[2];
        const th = Math.PI / 2 + Math.min(d, segs[3]) / R;
        return [a0 + Math.cos(th) * R, R + Math.sin(th) * R];
      };
      let A;
      if (ph < 0.14) {
        const p = ph / 0.14;
        A = [a1 * p * p, 0];
        z = Math.max(0, (p - 0.55) / 0.45) * S * 1.6;
      } else if (ph < 0.78) {
        const f = (ph - 0.14) / 0.64;
        A = loop(f);
        z = S * (1.6 + 1.6 * Math.sin(Math.PI * f) + 0.4 * f);
      } else if (ph < 0.9) {
        const q = (ph - 0.78) / 0.12;
        A = [a0 + (Lp * 0.08 - a0) * q, 0];
        z = S * 2 * (1 - q);
      } else {
        const r = (ph - 0.9) / 0.1;
        A = [Lp * 0.08 + Lp * 0.62 * (1 - (1 - r) * (1 - r)), 0];
        z = 0;
        if (r > 0.97) continue;
      }
      const [px, py] = W2(A[0], A[1]);
      let hx = dx * dir,
        hy = dy * dir;
      if (ph >= 0.14 && ph < 0.78) {
        const f = (ph - 0.14) / 0.64,
          B = loop(Math.min(1, f + 0.002)),
          [qx, qy] = W2(B[0], B[1]),
          l = Math.hypot(qx - px, qy - py);
        if (l > 1e-6) {
          hx = (qx - px) / l;
          hy = (qy - py) / l;
        }
      }
      plane(c, px, py, len, hx, hy, z, col, s === 1);
    }
  }
}
// ships: wait at the quay, then sail out along open water and come back
function shipPos(e, t) {
  const pa = e.path;
  if (!pa || pa.length < 4) return null;
  const n = pa.length - 1,
    leg = n * 1.1,
    dock = 16,
    tot = dock + leg * 2,
    ph = (t + hh(e.j, 5) * tot) % tot;
  if (ph < dock) return null;
  let q = ph - dock,
    out = q < leg;
  if (!out) q -= leg;
  let f = q / leg;
  f = f * f * (3 - 2 * f);
  if (!out) f = 1 - f;
  const at = (g) => {
    const p = Math.min(n - 1e-6, Math.max(0, g * n)),
      k = p | 0,
      r = p - k,
      ix = (m) => {
        const j = pa[Math.max(0, Math.min(n, m))];
        return [((j % COLS) + 0.5) * S, (((j / COLS) | 0) + 0.5) * S];
      },
      p0 = ix(k - 1),
      p1 = ix(k),
      p2 = ix(k + 1),
      p3 = ix(k + 2),
      cr = (a, b, c2, d) =>
        0.5 *
        (2 * b + (c2 - a) * r + (2 * a - 5 * b + 4 * c2 - d) * r * r + (3 * b - a - 3 * c2 + d) * r * r * r);
    return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])];
  };
  const a = at(f),
    b = at(f + (out ? 0.01 : -0.01));
  let hx = b[0] - a[0],
    hy = b[1] - a[1],
    l = Math.hypot(hx, hy) || 1;
  hx /= l;
  hy /= l;
  let px = e.dx ? 0 : 1,
    py = e.dx ? 1 : 0;
  if (px * hx + py * hy < 0) {
    px = -px;
    py = -py;
  }
  const m = Math.min(1, f * 5);
  hx = px * (1 - m) + hx * m;
  hy = py * (1 - m) + hy * m;
  l = Math.hypot(hx, hy) || 1;
  return { x: a[0], y: a[1], hx: hx / l, hy: hy / l };
}
function shipBody(c, x, y, hx, hy, s, seed, t) {
  const ox = -hy,
    oy = hx,
    w = (a, b) => [x + (hx * a + ox * b) * S, y + (hy * a + oy * b) * S],
    rf = (a0, a1, b0, b1) => [w(a0, b0), w(a1, b0), w(a1, b1), w(a0, b1)],
    bob = Math.sin(t * 1.2 + seed) * S * 0.01;
  if (s === 1) {
    for (const off of [0.22, -0.22]) {
      const bx = (a, b) => w(a, b + off);
      prism(
        c,
        [bx(0.18, 0), bx(0.08, 0.06), bx(-0.14, 0.06), bx(-0.14, -0.06), bx(0.08, -0.06)],
        bob,
        S * 0.05,
        '#f2f2f2',
        '#3d8bfd'
      );
      const m0 = bx(0.02, 0),
        b0 = P(m0[0], m0[1], S * 0.05),
        b1 = P(m0[0], m0[1], S * 0.34),
        st = bx(-0.12, 0),
        sb = P(st[0], st[1], S * 0.07);
      seg(c, b0, b1, '#8a5f3a', Math.max(1, S * 0.015));
      setM(c, SCR);
      poly(c, [b1, P(m0[0], m0[1], S * 0.07), sb], '#ffffff');
    }
    return;
  }
  const L = s === 2 ? 1.3 : s === 3 ? 2 : 2.6,
    Wd = s === 2 ? 0.36 : 0.46,
    hl = ['#2f4f8f', '#c0392b', '#264653', '#3a3f4a'][(hh(seed, 2) * 4) | 0];
  c.globalAlpha = 0.35;
  setM(c, SCR);
  poly(
    c,
    [
      P(...w(-L * 0.5, Wd * 0.4), 0),
      P(...w(-L * 0.5 - 0.9, Wd * 1.6), 0),
      P(...w(-L * 0.5 - 0.9, -Wd * 1.6), 0),
      P(...w(-L * 0.5, -Wd * 0.4), 0),
    ],
    '#ffffff'
  );
  c.globalAlpha = 1;
  prism(
    c,
    [
      w(L * 0.5, 0),
      w(L * 0.36, Wd * 0.5),
      w(-L * 0.5, Wd * 0.5),
      w(-L * 0.5, -Wd * 0.5),
      w(L * 0.36, -Wd * 0.5),
    ],
    bob,
    S * 0.12,
    '#7d868f',
    hl
  );
  const it = [],
    add = (pts, z0, h, top, side) => {
      const m = pts.reduce((p, q) => [p[0] + q[0] / 4, p[1] + q[1] / 4], [0, 0]);
      it.push([GM[1] * m[0] + GM[3] * m[1], () => prism(c, pts, z0, h, top, side)]);
    };
  if (s >= 3) {
    const n = Math.floor(L / 0.26);
    for (let k = 1; k < n - 1; k++)
      for (let r = 0; r < 2; r++) {
        const a0 = -L * 0.5 + 0.1 + k * 0.26,
          col = CONT[(hh(seed * 7 + k * 3 + r, 6) * CONT.length) | 0];
        add(
          rf(a0, a0 + 0.22, r ? 0.02 : -Wd * 0.46, r ? Wd * 0.46 : -0.02),
          S * 0.12 + bob,
          S * 0.07 * (1 + ((hh(seed + k * 5 + r, 4) * 3) | 0)),
          shade(col, 0.1),
          col
        );
      }
  } else add(rf(-L * 0.2, L * 0.2, -Wd * 0.3, Wd * 0.3), S * 0.12 + bob, S * 0.06, '#b48a52', '#8a5f3a');
  add(
    rf(-L * 0.5 + 0.04, -L * 0.5 + 0.26, -Wd * 0.35, Wd * 0.35),
    S * 0.12 + bob,
    S * 0.26,
    '#ffffff',
    '#e6e8ea'
  );
  it.sort((p, q) => p[0] - q[0]);
  for (const [, fn] of it) fn();
  const fn = w(-L * 0.5 + 0.1, 0);
  prism(c, rf(-L * 0.5 + 0.06, -L * 0.5 + 0.14, -0.04, 0.04), S * 0.38 + bob, S * 0.12, '#e5484d', '#c0392b');
  const sp = P(fn[0], fn[1], S * 0.5 + bob);
  scr(c, () => smoke(c, sp[0], sp[1], S, t + seed, '#9a9a9a', 0.8));
}
