function drawHwy(c, i, x, y, S) {
  const xx = i % COLS,
    yy = (i / COLS) | 0,
    H = (a, b) => {
      const j = T(xx + a, yy + b);
      return j >= 0 && kind[j] === 1 && den[j] === 2;
    },
    run = (a, b) => {
      let n = 0;
      for (let q = 1; q <= 3 && H(a * q, b * q); q++) n++;
      return n;
    };
  const ax = run(1, 0) + run(-1, 0) >= run(0, 1) + run(0, -1);
  Rc(c, x, y, S + 0.3, S + 0.3, '#4a5058');
  const w = Math.max(0.8, S * 0.035);
  /* where highways cross or meet, leave the junction open: no barrier or lane lines */
  const J = (a, b) => H(a, b) && H(a + 1, b) && H(a - 1, b) && H(a, b + 1) && H(a, b - 1);
  if (J(0, 0) || (ax ? J(0, 1) || J(0, -1) : J(1, 0) || J(-1, 0))) {
    const R = (a, b) => {
      const j = T(xx + a, yy + b);
      return j >= 0 && kind[j] === 1;
    };
    if (!R(0, -1)) Rc(c, x, y + S * 0.06, S, w, '#f4f4f4');
    if (!R(0, 1)) Rc(c, x, y + S * 0.94 - w, S, w, '#f4f4f4');
    if (!R(-1, 0)) Rc(c, x + S * 0.06, y, w, S, '#f4f4f4');
    if (!R(1, 0)) Rc(c, x + S * 0.94 - w, y, w, S, '#f4f4f4');
    return;
  }
  const rd = (a, b) => {
    const j = T(xx + a, yy + b);
    return j >= 0 && kind[j] === 1 && den[j] !== 2;
  }; /* a road joining from the side breaks the edge line */
  const side = (med, horiz, lo) => {
    if (horiz) {
      const yy2 = lo ? y : y + S;
      if (med) {
        Rc(c, x, lo ? y : y + S - S * 0.07, S, S * 0.07, '#c9ccd1');
        Rc(c, x, lo ? y + S * 0.08 : y + S * 0.92 - w, S, w, '#f1d36b');
      } else if (!rd(0, lo ? -1 : 1)) Rc(c, x, lo ? y + S * 0.06 : y + S * 0.94 - w, S, w, '#f4f4f4');
    } else {
      if (med) {
        Rc(c, lo ? x : x + S - S * 0.07, y, S * 0.07, S, '#c9ccd1');
        Rc(c, lo ? x + S * 0.08 : x + S * 0.92 - w, y, w, S, '#f1d36b');
      } else if (!rd(lo ? -1 : 1, 0)) Rc(c, lo ? x + S * 0.06 : x + S * 0.94 - w, y, w, S, '#f4f4f4');
    }
  };
  if (ax) {
    side(H(0, -1), 1, 1);
    side(H(0, 1), 1, 0);
    for (let q = 0; q < 2; q++) Rc(c, x + S * (0.1 + q * 0.5), y + S * 0.5 - w / 2, S * 0.28, w, '#f4f4f4');
  } else {
    side(H(-1, 0), 0, 1);
    side(H(1, 0), 0, 0);
    for (let q = 0; q < 2; q++) Rc(c, x + S * 0.5 - w / 2, y + S * (0.1 + q * 0.5), w, S * 0.28, '#f4f4f4');
  }
}
/* level crossing: track set into the road, white stop lines, and red lights that blink */
/* railway bridge over a highway: concrete deck on piers, two rails, low parapets */
function railBridge(c, i, x, y, S) {
  const xx = i % COLS,
    yy = (i / COLS) | 0,
    ew = [T(xx - 1, yy), T(xx + 1, yy)].some(
      (j) => j >= 0 && (isRail(j) || (kind[j] === 4 && blds[bid[j]]?.t === 'station'))
    ),
    ns = [T(xx, yy - 1), T(xx, yy + 1)].some(
      (j) => j >= 0 && (isRail(j) || (kind[j] === 4 && blds[bid[j]]?.t === 'station'))
    );
  const alongX = ew || !ns,
    z = S * 0.3,
    dw = S * 0.42,
    lw = Math.max(0.8, S * 0.02);
  setM(c, SCR);
  const bx = alongX ? x : x + S / 2 - dw / 2,
    by = alongX ? y + S / 2 - dw / 2 : y,
    bw = alongX ? S : dw,
    bd = alongX ? dw : S;
  for (const f of [0.5]) {
    const px2 = alongX ? x + S * f - S * 0.06 : x + S / 2 - dw * 0.35,
      py2 = alongX ? y + S / 2 - dw * 0.35 : y + S * f - S * 0.06;
    box3(
      c,
      px2,
      py2,
      alongX ? S * 0.12 : dw * 0.7,
      alongX ? dw * 0.7 : S * 0.12,
      0,
      z,
      '#b9bec4',
      '#9aa3ab',
      1
    );
  }
  box3(c, bx, by, bw, bd, z, S * 0.08, '#7d7a74', '#c9ccd1', 0);
  for (const o of [0.3, 0.62]) {
    const rx = alongX ? bx : bx + bw * o,
      ry = alongX ? by + bd * o : by;
    Rc2(rx, ry);
  }
  function Rc2(rx, ry) {
    const a = P(rx, ry, z + S * 0.085),
      b = P(alongX ? rx + bw : rx, alongX ? ry : ry + bd, z + S * 0.085);
    c.strokeStyle = '#c3c9d0';
    c.lineWidth = lw * 1.2;
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(b[0], b[1]);
    c.stroke();
  }
  for (const o of [0, 1]) {
    const a = P(alongX ? bx : bx + bw * o, alongX ? by + bd * o : by, z + S * 0.08),
      b = P(alongX ? bx + bw : bx + bw * o, alongX ? by + bd * o : by + bd, z + S * 0.08),
      a2 = P(alongX ? bx : bx + bw * o, alongX ? by + bd * o : by, z + S * 0.14),
      b2 = P(alongX ? bx + bw : bx + bw * o, alongX ? by + bd * o : by + bd, z + S * 0.14);
    poly(c, [a, b, b2, a2], '#d9dde2');
  }
}
function drawXing(c, i, x, y, S) {
  const xx = i % COLS,
    yy = (i / COLS) | 0,
    D4 = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ],
    J = D4.map(([a, b]) => T(xx + a, yy + b)),
    arms = J.map((j) => j >= 0 && (isRail(j) || (kind[j] === 4 && blds[bid[j]]?.t === 'station')));
  if (!arms.some(Boolean)) {
    const rv = [0, 2].some((d) => J[d] >= 0 && kind[J[d]] === 1);
    arms[rv ? 1 : 0] = arms[rv ? 3 : 2] = true;
  }
  for (let d = 0; d < 4; d++)
    if (arms[d] && !arms[(d + 1) % 4] && !arms[(d + 2) % 4] && !arms[(d + 3) % 4]) arms[(d + 2) % 4] = true;
  const cx = x + S / 2,
    cy = y + S / 2,
    g = S * 0.42,
    rw = Math.max(1, S * 0.05),
    on = ((TT * 2) | 0) % 2,
    av = den[i] ? 0.5 : 0.24;
  /* u runs along direction d from the centre, v runs across it; both turned into a world rectangle or point */
  const R = (d, u0, u1, v0, v1, f) => {
      const [a2, b2] = D4[d];
      if (a2) {
        const p = cx + a2 * u0,
          q = cx + a2 * u1;
        Rc(c, Math.min(p, q), cy + v0, Math.abs(q - p), v1 - v0, f);
      } else {
        const p = cy + b2 * u0,
          q = cy + b2 * u1;
        Rc(c, cx + v0, Math.min(p, q), v1 - v0, Math.abs(q - p), f);
      }
    },
    Pt = (d, u, v, r, f) => {
      const [a2, b2] = D4[d];
      Ci(c, a2 ? cx + a2 * u : cx + v, a2 ? cy + v : cy + b2 * u, r, f);
    };
  for (let d = 0; d < 4; d++)
    if (arms[d]) {
      R(d, -g / 2, S / 2 + 0.5, -g / 2, g / 2, '#585d64');
      for (let q = 0; q < 3; q++)
        R(d, (q * S) / 6 + S * 0.03, (q * S) / 6 + S * 0.07, -g / 2, g / 2, '#4a4038');
      R(d, -g / 2, S / 2 + 0.5, -g * 0.3, -g * 0.3 + rw, '#c3c9d0');
      R(d, -g / 2, S / 2 + 0.5, g * 0.25, g * 0.25 + rw, '#c3c9d0');
    }
  for (let d = 0; d < 4; d++)
    if (!arms[d] && J[d] >= 0 && kind[J[d]] === 1) {
      R(d, g * 0.62, g * 0.62 + S * 0.04, -S * av, S * av, '#f4f4f4');
      for (let q = 0; q < 4; q++)
        R(
          d,
          g * 0.78,
          g * 0.78 + S * 0.03,
          -S * av - S * 0.02 + q * S * av * 0.5,
          -S * av - S * 0.02 + (q + 0.5) * S * av * 0.5,
          q % 2 ? '#f4f4f4' : '#e5484d'
        );
      Pt(d, g * 0.95, -S * av - S * 0.06, S * 0.05, on ? '#ff3b30' : '#5a1a16');
      Pt(d, g * 0.95, S * av + S * 0.06, S * 0.05, on ? '#5a1a16' : '#ff3b30');
    }
}
function drawRoad(c, i, x, y, S, k) {
  if (k === 1 && den[i] === 2) {
    drawHwy(c, i, x, y, S);
    return;
  }
  const xx = i % COLS,
    yy = (i / COLS) | 0,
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
          (k === 2 && kind[j] === 4 && stLink(j, xx + a, yy + b)))
      );
    });
  if (k === 1 && den[i]) {
    Rc(c, x, y, S, S, '#4f555d');
    const sw = ter[i] ? '#b9bdc3' : '#d4d6da',
      e = S * 0.07;
    if (!nb[0]) Rc(c, x, y, S, e, sw);
    if (!nb[2]) Rc(c, x, y + S - e, S, e, sw);
    if (!nb[3]) Rc(c, x, y, e, S, sw);
    if (!nb[1]) Rc(c, x + S - e, y, e, S, sw);
    const w = Math.max(0.8, S * 0.035),
      cx = x + S / 2,
      cy = y + S / 2,
      o = S * 0.035,
      hz = nb[1] || nb[3],
      vt = nb[0] || nb[2],
      X = nb.filter(Boolean).length > 2;
    if (!X) {
      if ((vt && !hz) || (!hz && !vt)) {
        for (const s2 of [-1, 1]) Rc(c, cx + s2 * o - w / 2, y, w, S, '#f1d36b');
        for (const lx of [0.3, 0.7])
          for (let q = 0; q < 2; q++)
            Rc(c, x + S * lx - w / 2, y + S * (0.1 + q * 0.5), w, S * 0.25, '#f4f4f4');
      } else if (hz && !vt) {
        for (const s2 of [-1, 1]) Rc(c, x, cy + s2 * o - w / 2, S, w, '#f1d36b');
        for (const ly of [0.3, 0.7])
          for (let q = 0; q < 2; q++)
            Rc(c, x + S * (0.1 + q * 0.5), y + S * ly - w / 2, S * 0.25, w, '#f4f4f4');
      } else {
        for (const s2 of [-1, 1]) {
          if (nb[0]) Rc(c, cx + s2 * o - w / 2, y, w, S * 0.5, '#f1d36b');
          if (nb[2]) Rc(c, cx + s2 * o - w / 2, cy, w, S * 0.5, '#f1d36b');
          if (nb[3]) Rc(c, x, cy + s2 * o - w / 2, S * 0.5, w, '#f1d36b');
          if (nb[1]) Rc(c, cx, cy + s2 * o - w / 2, S * 0.5, w, '#f1d36b');
        }
      }
    } else
      for (let q = 0; q < 5; q++) {
        Rc(c, x + S * (0.12 + q * 0.16), y + S * 0.04, S * 0.08, S * 0.1, '#f4f4f4');
        Rc(c, x + S * (0.12 + q * 0.16), y + S * 0.86, S * 0.08, S * 0.1, '#f4f4f4');
      }
  } else if (k === 1) {
    /* road: a roadway between sidewalks. Roads side by side join into one wide road: the sidewalk between them goes,
   and a double yellow line runs down the middle (extra lanes get white dashes). Street trees are drawn with the objects. */
    const [mN, mE, mS, mW] = roadMerge(i),
      mv = mN || mS,
      mh = mE || mW;
    /* a wide road that shifts over by a square: the end square runs on to the shift, so the road keeps its full width instead of pinching to half */
    if (mv !== mh) {
      const pr = mv ? (mS ? T(xx, yy + 1) : T(xx, yy - 1)) : mE ? T(xx + 1, yy) : T(xx - 1, yy);
      for (const d of mv ? [1, 3] : [0, 2]) {
        if (nb[d]) continue;
        const [a, b] = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0],
          ][d],
          q = T((pr % COLS) + a, ((pr / COLS) | 0) + b);
        if (!isRd(q)) continue;
        const qm = roadMerge(q);
        if (mv ? (mS ? qm[2] && !qm[0] : qm[0] && !qm[2]) : mE ? qm[1] && !qm[3] : qm[3] && !qm[1])
          nb[d] = true;
      }
    }
    const sw = ter[i] ? '#b9bdc3' : '#d4d6da',
      asp = '#5f6670',
      a0 = 0.27,
      a1 = 0.73;
    Rc(c, x, y, S, S, sw);
    const y0 = mN ? 0 : a0,
      y1 = mS ? 1 : a1,
      x0 = mW ? 0 : a0,
      x1 = mE ? 1 : a1;
    /* asphalt reaches half a pixel past each joined edge so no seam shows between squares */
    const ar = (l, t, r, b) => Rc(c, l, t, r - l, b - t, asp),
      L = x + S * x0,
      Rr = x + S * x1,
      Tp = y + S * y0,
      Bm = y + S * y1;
    ar(mW ? L - 0.5 : L, mN ? Tp - 0.5 : Tp, mE ? Rr + 0.5 : Rr, mS ? Bm + 0.5 : Bm);
    if (nb[0] && !mN) ar(L, y - 0.5, Rr, Tp + 0.5);
    if (nb[2] && !mS) ar(L, Bm - 0.5, Rr, y + S + 0.5);
    if (nb[3] && !mW) ar(x - 0.5, Tp, L + 0.5, Bm);
    if (nb[1] && !mE) ar(Rr - 0.5, Tp, x + S + 0.5, Bm);
    if (!ter[i] && S > 6 && !mv && !mh) {
      c.fillStyle = 'rgba(0,0,0,.08)';
      for (let q = 1; q < 4; q++) {
        c.fillRect(x + (S * q) / 4, y, Math.max(0.5, S * 0.01), S * a0);
        c.fillRect(x + (S * q) / 4, y + S * a1, Math.max(0.5, S * 0.01), S * a0);
      }
    }
    const lc = '#f1d36b',
      w = Math.max(1, S * 0.06),
      cx = x + S / 2,
      cy = y + S / 2;
    c.fillStyle = lc;
    if (!mv && !mh) {
      if (nb[0]) c.fillRect(cx - w / 2, y, w, S * 0.3);
      if (nb[2]) c.fillRect(cx - w / 2, y + S * 0.7, w, S * 0.3);
      if (nb[3]) c.fillRect(x, cy - w / 2, S * 0.3, w);
      if (nb[1]) c.fillRect(x + S * 0.7, cy - w / 2, S * 0.3, w);
    } else if (mv !== mh) {
      /* a single road crossing the wide one keeps its centre line up to the middle, and the wide road's lines stop at the crossing */
      const perp = mv
        ? [0, 2].filter((d) => nb[d] && !(d ? mS : mN))
        : [1, 3].filter((d) => nb[d] && !(d === 1 ? mE : mW));
      for (const d of perp) {
        if (d === 0) c.fillRect(cx - w / 2, y, w, S * 0.5);
        if (d === 2) c.fillRect(cx - w / 2, cy, w, S * 0.5);
        if (d === 3) c.fillRect(x, cy - w / 2, S * 0.5, w);
        if (d === 1) c.fillRect(cx, cy - w / 2, S * 0.5, w);
      }
      if (!perp.length) {
        /* where this square sits across the wide road decides each shared edge: the middle edge gets the double yellow line, the others white lane dashes */
        let p = 0,
          q = 0,
          k = i;
        if (mv) {
          while (p < 8 && roadMerge(k)[0]) {
            k -= COLS;
            p++;
          }
          k = i;
          while (q < 8 && roadMerge(k)[2]) {
            k += COLS;
            q++;
          }
        } else {
          while (p < 8 && roadMerge(k)[3]) {
            k--;
            p++;
          }
          k = i;
          while (q < 8 && roadMerge(k)[1]) {
            k++;
            q++;
          }
        }
        const wd = p + q + 1,
          mid = wd >> 1,
          lw2 = Math.max(0.8, S * 0.035),
          o = S * 0.03;
        for (const [on, e, d] of mv
          ? [
              [mN, p, 0],
              [mS, p + 1, 2],
            ]
          : [
              [mW, p, 3],
              [mE, p + 1, 1],
            ]) {
          if (!on) continue;
          const yel = e === mid;
          if (d === 0 || d === 2) {
            const ex0 = nb[3] || mW ? 0 : a0,
              ex1 = nb[1] || mE ? 1 : a1,
              ey = d === 0 ? y : y + S;
            if (yel) {
              c.fillStyle = lc;
              c.fillRect(x + S * ex0, d === 0 ? ey + o : ey - o - lw2, S * (ex1 - ex0), lw2);
            } else {
              c.fillStyle = '#f4f4f4';
              for (const s2 of [0.12, 0.62])
                c.fillRect(x + S * s2, d === 0 ? ey : ey - lw2 / 2, S * 0.25, lw2 / 2);
            }
          } else {
            const ey0 = nb[0] || mN ? 0 : a0,
              ey1 = nb[2] || mS ? 1 : a1,
              ex = d === 3 ? x : x + S;
            if (yel) {
              c.fillStyle = lc;
              c.fillRect(d === 3 ? ex + o : ex - o - lw2, y + S * ey0, lw2, S * (ey1 - ey0));
            } else {
              c.fillStyle = '#f4f4f4';
              for (const s2 of [0.12, 0.62])
                c.fillRect(d === 3 ? ex : ex - lw2 / 2, y + S * s2, lw2 / 2, S * 0.25);
            }
          }
        }
      }
    }
  } else {
    if (!ter[i]) Rc(c, x, y, S, S, '#b2bd68');
    const cx = x + S / 2,
      cy = y + S / 2,
      arms = nb.some(Boolean) ? nb : [true, false, true, false],
      g = S * 0.42;
    for (let d = 0; d < 4; d++)
      if (arms[d]) {
        const [a, b] = [
          [0, -1],
          [1, 0],
          [0, 1],
          [-1, 0],
        ][d];
        c.save();
        c.translate(cx, cy);
        c.rotate(Math.atan2(b, a));
        Rc(c, 0, -g / 2, S / 2 + 0.5, g, '#b9a68e');
        for (let q = 0; q < 3; q++) Rc(c, (q * S) / 6 + S * 0.03, -g * 0.5, S * 0.05, g, '#6d4c33');
        Rc(c, 0, -g * 0.3, S / 2 + 0.5, Math.max(1, S * 0.05), '#666');
        Rc(c, 0, g * 0.25, S / 2 + 0.5, Math.max(1, S * 0.05), '#666');
        c.restore();
      }
  }
}
