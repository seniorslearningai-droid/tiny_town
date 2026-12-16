function pier(c, x, y, S, dx, dy) {
  c.save();
  c.translate(x + S / 2, y + S / 2);
  c.rotate(Math.atan2(dy, dx));
  Rc(c, S * 0.5 - S * 0.8, -S * 0.14, S * 0.8, S * 0.28, '#a87b4f');
  for (let k = 0; k < 5; k++)
    Rc(c, S * 0.5 - S * 0.8 + k * S * 0.16, -S * 0.14, Math.max(1, S * 0.02), S * 0.28, '#7a5238');
  for (const yy of [-0.17, 0.13])
    for (const xx of [-0.2, 0.1]) Rc(c, S * xx, S * yy, S * 0.05, S * 0.05, '#5a3d28');
  Ci(c, -S * 0.25, 0, S * 0.05, '#ffd66b');
  c.restore();
}
function ship(c, x, y, S, t) {
  const b = Math.sin(t * 1.5) * S * 0.03;
  RR(c, x + S * 0.08, y + S * 0.3 + b, S * 0.84, S * 0.4, S * 0.15, '#c94f3d');
  Rc(c, x + S * 0.18, y + S * 0.24 + b, S * 0.5, S * 0.16, '#f4f2ec');
  for (let k = 0; k < 3; k++)
    Rc(
      c,
      x + S * (0.2 + k * 0.16),
      y + S * 0.12 + b,
      S * 0.13,
      S * 0.12,
      ['#3d8bfd', '#f5c518', '#3fb85c'][k]
    );
}
// small trees on the sidewalk corners of ordinary roads; back ones before the cars, front ones after
// backyard pools come in many shapes
function yardPool(c, x, y, S, t, i) {
  const pv = (hh(i, 24) * 15) | 0;
  if (pv >= 7) {
    bigPool(c, null, x + S * 0.06, y + S * 0.02, S * 0.58, S * 0.34, S, t, i * 3 + pv);
    return;
  }
  const wat = ['#47b3ea', '#3fc6e0', '#5ab8f0', '#2fa7d6'][(hh(i, 25) * 4) | 0],
    deck = ['#e9e4da', '#d9c4a0', '#c9ccd1', '#b98a62'][(hh(i, 26) * 4) | 0];
  const wave = (x0, x1, yy) => {
    c.strokeStyle = 'rgba(255,255,255,.75)';
    c.lineWidth = 1;
    c.beginPath();
    for (let k = 0; k <= 8; k++) {
      const px = x0 + ((x1 - x0) * k) / 8,
        py = yy + Math.sin(t * 3 + k) * S * 0.01;
      k ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.stroke();
  };
  const ring = (fx, fy) => {
    Ci(c, fx, fy, S * 0.03, ['#ff6b4a', '#f5c518', '#ff8fa3', '#3fb85c'][i % 4]);
    Ci(c, fx, fy, S * 0.013, wat);
  };
  const chair = (cx, cy, col) => {
    Rc(c, cx, cy, S * 0.05, S * 0.1, '#fff');
    Rc(c, cx + S * 0.005, cy + S * 0.005, S * 0.04, S * 0.06, col);
  };
  if (pv === 0) {
    RR(c, x + S * 0.2, y + S * 0.1, S * 0.3, S * 0.14, S * 0.04, deck);
    RR(c, x + S * 0.22, y + S * 0.115, S * 0.26, S * 0.11, S * 0.04, wat);
    wave(x + S * 0.23, y + S * 0.47, y + S * 0.17);
    ring(x + S * (0.35 + Math.sin(t * 0.7 + i) * 0.08), y + S * 0.17);
  } else if (pv === 1) {
    c.fillStyle = deck;
    c.beginPath();
    c.ellipse(x + S * 0.34, y + S * 0.18, S * 0.2, S * 0.11, 0, 0, 7);
    c.fill();
    c.fillStyle = wat;
    c.beginPath();
    c.ellipse(x + S * 0.3, y + S * 0.18, S * 0.13, S * 0.08, 0, 0, 7);
    c.ellipse(x + S * 0.42, y + S * 0.19, S * 0.07, S * 0.06, 0, 0, 7);
    c.fill();
    wave(x + S * 0.2, y + S * 0.4, y + S * 0.18);
    Rc(c, x + S * 0.48, y + S * 0.08, S * 0.04, S * 0.12, '#f5c518');
    Rc(c, x + S * 0.465, y + S * 0.06, S * 0.07, S * 0.03, '#e5484d');
  } else if (pv === 2) {
    Rc(c, x + S * 0.12, y + S * 0.08, S * 0.42, S * 0.2, deck);
    Rc(c, x + S * 0.14, y + S * 0.1, S * 0.26, S * 0.1, wat);
    Rc(c, x + S * 0.14, y + S * 0.1, S * 0.1, S * 0.16, wat);
    Ci(c, x + S * 0.47, y + S * 0.2, S * 0.055, '#d9d4c8');
    Ci(c, x + S * 0.47, y + S * 0.2, S * 0.04, '#8fe3f0');
    for (let k = 0; k < 4; k++) {
      const a = t * 4 + k * 1.6;
      Ci(c, x + S * (0.47 + Math.cos(a) * 0.02), y + S * (0.2 + Math.sin(a) * 0.02), S * 0.007, '#fff');
    }
    wave(x + S * 0.15, y + S * 0.39, y + S * 0.15);
  } else if (pv === 3) {
    Ci(c, x + S * 0.32, y + S * 0.18, S * 0.13, '#8a9aa8');
    Ci(c, x + S * 0.32, y + S * 0.18, S * 0.115, '#d6dde3');
    Ci(c, x + S * 0.32, y + S * 0.18, S * 0.1, wat);
    ring(x + S * (0.32 + Math.sin(t * 0.6 + i) * 0.04), y + S * (0.18 + Math.cos(t * 0.6 + i) * 0.03));
    Rc(c, x + S * 0.44, y + S * 0.15, S * 0.03, S * 0.07, '#9aa3ab');
    Rc(c, x + S * 0.445, y + S * 0.16, S * 0.02, S * 0.01, '#fff');
    Rc(c, x + S * 0.445, y + S * 0.19, S * 0.02, S * 0.01, '#fff');
  } else if (pv === 4) {
    Rc(c, x + S * 0.08, y + S * 0.08, S * 0.52, S * 0.12, deck);
    Rc(c, x + S * 0.1, y + S * 0.095, S * 0.48, S * 0.09, wat);
    for (const q of [0.12, 0.14, 0.16])
      Rc(c, x + S * 0.1, y + S * q, S * 0.48, Math.max(0.5, S * 0.004), 'rgba(255,255,255,.55)');
    const sw = (t * 0.15 + hh(i, 27)) % 1;
    Ci(c, x + S * (0.12 + sw * 0.44), y + S * 0.13, S * 0.018, '#f0c8a0');
    chair(x + S * 0.14, y + S * 0.22, '#ff8fa3');
    chair(x + S * 0.24, y + S * 0.22, '#3d8bfd');
  } else if (pv === 5) {
    RR(c, x + S * 0.16, y + S * 0.08, S * 0.36, S * 0.16, S * 0.02, deck);
    RR(c, x + S * 0.18, y + S * 0.095, S * 0.32, S * 0.13, S * 0.02, '#2f8fd0');
    RR(c, x + S * 0.28, y + S * 0.095, S * 0.22, S * 0.13, S * 0.02, wat);
    wave(x + S * 0.2, y + S * 0.48, y + S * 0.16);
    Rc(c, x + S * 0.1, y + S * 0.15, S * 0.12, S * 0.025, '#f2f2f2');
    const bob = Math.sin(t * 5) * S * 0.004;
    Rc(c, x + S * 0.2, y + S * 0.15 + bob, S * 0.02, S * 0.025, '#3d8bfd');
    withBB(c, x + S * 0.56, y + S * 0.28, () => {
      Rc(c, x + S * 0.555, y + S * 0.12, S * 0.01, S * 0.16, '#888');
      c.fillStyle = ['#e5484d', '#f5c518', '#3fb85c'][i % 3];
      c.beginPath();
      c.moveTo(x + S * 0.48, y + S * 0.13);
      c.quadraticCurveTo(x + S * 0.56, y + S * 0.05, x + S * 0.64, y + S * 0.13);
      c.fill();
    });
  } else {
    Rc(c, x + S * 0.1, y + S * 0.07, S * 0.46, S * 0.2, '#a0703f');
    for (let k = 0; k < 6; k++)
      Rc(c, x + S * 0.1, y + S * (0.08 + k * 0.033), S * 0.46, Math.max(0.5, S * 0.004), 'rgba(0,0,0,.15)');
    RR(c, x + S * 0.14, y + S * 0.1, S * 0.24, S * 0.13, S * 0.06, wat);
    wave(x + S * 0.15, y + S * 0.37, y + S * 0.16);
    c.fillStyle = 'rgba(120,200,140,.9)';
    Ci(c, x + S * 0.45, y + S * 0.14, S * 0.05, '#3fa860');
    Ci(c, x + S * 0.5, y + S * 0.21, S * 0.04, '#2f8a3f');
    chair(x + S * 0.42, y + S * 0.18, '#f5c518');
    ring(x + S * (0.26 + Math.sin(t * 0.7 + i) * 0.06), y + S * 0.165);
  }
}
function streetTrees(c, i, x, y, S, front) {
  const v = hh(i, 41);
  if (v < 0.15) return;
  const [mN, mE, mS, mW] = roadMerge(i);
  for (const [u, w] of v < 0.55
    ? [
        [0.13, 0.13],
        [0.87, 0.87],
      ]
    : [
        [0.87, 0.13],
        [0.13, 0.87],
      ]) {
    if (GM[1] * (u - 0.5) + GM[3] * (w - 0.5) > 0 !== !!front) continue;
    if ((w < 0.5 && mN) || (w > 0.5 && mS) || (u < 0.5 && mW) || (u > 0.5 && mE)) continue;
    /* no trees in the middle of a wide road */ treeAt(
      c,
      x + S * u,
      y + S * w,
      S * 0.075,
      hh(i, 42) < 0.5 ? 3 : 0
    );
  }
}
function cars(c, x, y, S, t, i) {
  const cg = M.cong[i] / 50,
    xx = i % COLS,
    yy = (i / COLS) | 0,
    jam = cg > 1;
  const av = den[i],
    n = Math.min(av ? 14 : 8, Math.max(1, Math.round(cg * (av ? 9 : 5)))),
    hz = [
      [1, 0],
      [-1, 0],
    ].some(([a, b]) => {
      const j = T(xx + a, yy + b);
      return j >= 0 && kind[j] === 1;
    }),
    vt = [
      [0, 1],
      [0, -1],
    ].some(([a, b]) => {
      const j = T(xx + a, yy + b);
      return j >= 0 && kind[j] === 1;
    }),
    sp = jam ? 0.04 : 0.7 / (1 + cg * 2.5);
  /* highways are two squares wide: run along the longer stretch, each square one carriageway going one way */
  let hwH = -1,
    hwD = 1;
  if (av === 2) {
    const run = (a, b) => {
      let n = 0;
      for (let k = 1; k < 5; k++) {
        const j = T(xx + a * k, yy + b * k);
        if (j < 0 || kind[j] !== 1 || den[j] !== 2) break;
        n++;
      }
      return n;
    };
    hwH = run(1, 0) + run(-1, 0) >= run(0, 1) + run(0, -1) ? 1 : 0;
    const isH = (j) => j >= 0 && kind[j] === 1 && den[j] === 2,
      p1 = hwH ? T(xx, yy + 1) : T(xx + 1, yy),
      p0 = hwH ? T(xx, yy - 1) : T(xx - 1, yy);
    hwD = isH(p1) ? -1 : isH(p0) ? 1 : 0;
  } /* a lone (old one-square) highway keeps both directions */
  if (jam) {
    c.fillStyle = 'rgba(229,72,77,.18)';
    c.fillRect(x, y, S, S);
  } // jammed roads glow red
  for (let k = 0; k < n; k++) {
    const ln = k % 2,
      h2 = hwH >= 0 ? hwH === 1 : hz && (!vt || (k >> 1) % 2 === 0),
      dirn = hwH >= 0 && hwD ? hwD : ln ? -1 : 1,
      jit = jam ? Math.sin(t * 2 + k) * 0.01 : 0,
      f = (((t * sp * dirn + (k >> 1) / Math.ceil(n / 2) + hh(i, k) * (jam ? 0.1 : 1) + jit) % 1) + 1) % 1,
      col = ['#e5484d', '#3d8bfd', '#f5c518', '#f4f2ec', '#3fb85c', '#7a5cd6', '#ff8a3d'][(i + k) % 7];
    const q = (k >> 2) % 2,
      L = S * 0.18,
      Wd = S * 0.11,
      cx = h2
        ? x + f * S
        : x +
          S *
            (hwH >= 0 && hwD
              ? ln
                ? 0.68
                : 0.32
              : av
                ? ln
                  ? 0.6 + 0.2 * q
                  : 0.4 - 0.2 * q
                : ln
                  ? 0.61
                  : 0.39),
      cy = h2
        ? y +
          S *
            (hwH >= 0 && hwD
              ? ln
                ? 0.68
                : 0.32
              : av
                ? ln
                  ? 0.4 - 0.2 * q
                  : 0.6 + 0.2 * q
                : ln
                  ? 0.39
                  : 0.61)
        : y + f * S,
      w = h2 ? L : Wd,
      hgt = h2 ? Wd : L,
      bx = cx - w / 2,
      by = cy - hgt / 2;
    c.fillStyle = 'rgba(0,0,0,.2)';
    c.fillRect(bx + S * 0.02, by + S * 0.03, w, hgt);
    c.fillStyle = col;
    c.fillRect(bx, by, w, hgt);
    c.fillStyle = shade(col, -0.25);
    c.fillRect(
      h2 ? bx + w * 0.28 : bx + w * 0.12,
      h2 ? by + hgt * 0.12 : by + hgt * 0.28,
      h2 ? w * 0.44 : w * 0.76,
      h2 ? hgt * 0.76 : hgt * 0.44
    ); // roof
    const fx = h2 ? (dirn > 0 ? bx + w : bx) : cx,
      fy = h2 ? cy : dirn > 0 ? by + hgt : by,
      rx = h2 ? (dirn > 0 ? bx : bx + w) : cx,
      ry = h2 ? cy : dirn > 0 ? by : by + hgt;
    const L2 = S * 0.05;
    if (NIGHT) {
      c.fillStyle = '#fff6c2';
      c.fillRect(fx - L2 / 2, fy - L2 / 2, L2, L2);
    }
    if (jam || cg > 0.8) {
      c.fillStyle = ((t * 3 + k) | 0) % 2 || jam ? '#ff2a2a' : '#a33';
      c.fillRect(rx - L2 / 2, ry - L2 / 2, L2, L2);
    }
  }
}
function poleAt(c, i, x, y, S) {
  const xx = i % COLS,
    yy = (i / COLS) | 0,
    pt = (a, b) => {
      const p = P(a, b);
      return [p, [p[0], p[1] - S * 0.5 * ZK]];
    },
    [b0, tp] = pt(x + S * 0.25, y + S * 0.25);
  setM(c, SCR);
  c.strokeStyle = '#3a3a3a';
  c.lineWidth = Math.max(1, S * 0.025);
  for (const [dx, dy] of [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ]) {
    const j = T(xx + dx, yy + dy);
    if (j < 0) continue;
    if (pline[j] && (dx > 0 || dy > 0)) {
      const q = pt(x + S * 0.25 + dx * S, y + S * 0.25 + dy * S)[1];
      c.beginPath();
      c.moveTo(tp[0], tp[1]);
      c.quadraticCurveTo((tp[0] + q[0]) / 2, (tp[1] + q[1]) / 2 + S * 0.1, q[0], q[1]);
      c.stroke();
    } else if (!pline[j] && (kind[j] === 3 || kind[j] === 4)) {
      const q = P(x + S * (0.25 + dx * 0.55), y + S * (0.25 + dy * 0.55), S * 0.28);
      c.beginPath();
      c.moveTo(tp[0], tp[1]);
      c.lineTo(q[0], q[1]);
      c.stroke();
    }
  }
  c.fillStyle = '#7a5238';
  c.fillRect(tp[0] - S * 0.03, tp[1], S * 0.06, b0[1] - tp[1]);
  c.fillStyle = '#5a3d28';
  c.fillRect(tp[0] - S * 0.12, tp[1] + S * 0.03, S * 0.24, S * 0.04);
  c.fillStyle = '#9ad';
  c.fillRect(tp[0] - S * 0.11, tp[1] + S * 0.01, S * 0.03, S * 0.03);
  c.fillRect(tp[0] + S * 0.08, tp[1] + S * 0.01, S * 0.03, S * 0.03);
}
