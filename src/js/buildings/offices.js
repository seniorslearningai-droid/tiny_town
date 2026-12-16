const roofM = (z) => [GM[0], GM[1], GM[2], GM[3], GM[4], GM[5] - z * ZK];
function drawOfficeTower(c, bx, by, bw, bd, th, seed, l, t) {
  drawOfficeStructure(c, bx, by, bw, bd, th, seed, l, t);
  const m0 = CURM;
  try {
    towerLife(c, bx, by, bw, bd, Math.min(th, CAPH), seed, t);
  } finally {
    if (m0) setM(c, m0);
  }
}
/* street life in front of shops and offices: shoppers with bags, café tables, sandwich boards, a lit OPEN sign at night, delivery vans, an ice-cream cart in summer and a lit tree in December; offices get flags, taxis, a lunchtime food truck and window cleaners on a cradle going up and down the tower */
function bizLife(c, x, y, W, H, i, l, dn, t) {
  if (!st || S < 26) return;
  const S2 = S,
    big = S >= 40,
    m = ((st.month % 12) + 12) % 12,
    r = (k) => hh(i, 800 + k),
    fy = y + H - S2 * 0.07;
  const np = (dn ? 3 : 2) + Math.min(3, Math.round(W / S2) - 1);
  for (let k = 0; k < np; k++) {
    const u = (((t * 0.035 * (k % 2 ? 1 : -1) + r(k)) % 1) + 1) % 1,
      px = x + S2 * 0.05 + u * (W - S2 * 0.1),
      py = fy + (k % 2 ? S2 * 0.025 : -S2 * 0.015);
    zPpl(c, px, py, S2 * 0.8, CROWD[(i + k) % CROWD.length]);
    if (!dn && big && k % 2 === 0)
      sdot(c, P(px + S2 * 0.025, py, S2 * 0.05), Math.max(1, S2 * 0.016), LIGHTC[(k + i) % 5]);
  }
  if (m === 11 && r(10) < (dn ? 0.6 : 0.45)) {
    const tx = x + S2 * 0.1,
      ty = fy - S2 * 0.02;
    treeAt(c, tx, ty, S2 * 0.09, 4);
    for (let k = 0; k < 6; k++) {
      const an = k * 1.05;
      if ((((t * 2) | 0) + k) % 3 || !NIGHT)
        sdot(
          c,
          P(tx + Math.cos(an) * S2 * 0.04, ty + Math.sin(an) * S2 * 0.03, S2 * (0.06 + k * 0.025)),
          Math.max(1, S2 * 0.012),
          LIGHTC[k % 5]
        );
    }
    sdot(c, P(tx, ty, S2 * 0.24), Math.max(1.2, S2 * 0.02), '#ffd23f');
  }
  if (!dn) {
    if (big && r(11) < 0.5) {
      const bx = x + W * 0.62,
        by2 = fy - S2 * 0.01;
      box3(c, bx, by2, S2 * 0.05, S2 * 0.012, 0, S2 * 0.07, '#2b2f36', '#1d2026', 0);
      sdot(c, P(bx + S2 * 0.025, by2 + S2 * 0.012, S2 * 0.045), Math.max(0.8, S2 * 0.01), '#ffffff');
    }
    if (r(12) < 0.3) {
      for (let k = 0; k < 2; k++) {
        const cx = x + W * (0.74 + k * 0.13),
          cy = fy - S2 * 0.04;
        box3(
          c,
          cx - S2 * 0.025,
          cy - S2 * 0.02,
          S2 * 0.05,
          S2 * 0.04,
          S2 * 0.04,
          S2 * 0.01,
          '#f2f4f6',
          '#cfd5db',
          0
        );
        seg(c, P(cx, cy, 0), P(cx, cy, S2 * 0.04), '#9aa0a8', Math.max(0.8, S2 * 0.01));
        zUmb(c, cx, cy, S2 * 0.35, LIGHTC[(k + i) % 5], t);
      }
    }
    if (NIGHT && r(13) < 0.55) {
      const q = P(x + W * 0.4, fy - S2 * 0.02, S2 * 0.16),
        on = ((t * 1.5) | 0) % 4 !== 0;
      scr(c, () => {
        c.font = '700 ' + Math.max(5, S2 * 0.07) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillStyle = on ? '#ff4d8d' : '#7a2a45';
        c.fillText('OPEN', q[0], q[1]);
      });
    }
    if (Math.sin(t * 0.1 + i) > 0.75) {
      const vx = x + W * 0.08,
        vy = fy + S2 * 0.035;
      box3(c, vx, vy, S2 * 0.2, S2 * 0.07, S2 * 0.01, S2 * 0.08, '#f2f4f6', '#cfd5db', 0);
      box3(
        c,
        vx + S2 * 0.2,
        vy,
        S2 * 0.05,
        S2 * 0.07,
        S2 * 0.01,
        S2 * 0.055,
        LIGHTC[i % 5],
        shade(LIGHTC[i % 5], -0.2),
        0
      );
      const u = (Math.sin(t * 1.1 + i) + 1) / 2;
      zPpl(c, vx + S2 * 0.1, vy - u * S2 * 0.09, S2 * 0.8, '#7a5cd6');
      box3(
        c,
        vx + S2 * 0.08,
        vy - u * S2 * 0.09 - S2 * 0.01,
        S2 * 0.04,
        S2 * 0.03,
        S2 * 0.06,
        S2 * 0.04,
        '#c9a27a',
        '#a07850',
        0
      );
    }
    if (m >= 5 && m <= 7 && r(14) < 0.18) {
      const u = (Math.sin(t * 0.15 + i) + 1) / 2,
        cx = x + S2 * 0.1 + u * (W - S2 * 0.2),
        cy = fy + S2 * 0.05;
      box3(
        c,
        cx - S2 * 0.05,
        cy - S2 * 0.025,
        S2 * 0.1,
        S2 * 0.05,
        S2 * 0.02,
        S2 * 0.06,
        '#ffffff',
        '#e8e8e8',
        0
      );
      zUmb(c, cx, cy, S2 * 0.4, '#ff8fb3', t);
      for (const o of [-0.035, 0.035])
        sdot(c, P(cx + o * S2, cy + S2 * 0.025, S2 * 0.015), Math.max(0.8, S2 * 0.014), '#2b2f36');
    }
  } else {
    if (r(15) < 0.6)
      for (let k = 0; k < 3; k++) {
        const px = x + W * 0.06 + k * S2 * 0.06,
          py = fy - S2 * 0.03,
          b = P(px, py, S2 * 0.32),
          wv = Math.sin(t * 3 + k + i) * S2 * 0.012;
        seg(c, P(px, py, 0), b, '#c9ced3', Math.max(0.8, S2 * 0.012));
        scr(c, () => {
          c.fillStyle = LIGHTC[(k + i) % 5];
          c.beginPath();
          c.moveTo(b[0], b[1]);
          c.lineTo(b[0] + S2 * 0.07, b[1] + S2 * 0.01 + wv);
          c.lineTo(b[0] + S2 * 0.07, b[1] + S2 * 0.05 + wv);
          c.lineTo(b[0], b[1] + S2 * 0.04);
          c.fill();
        });
      }
    if (Math.sin(t * 0.13 + i * 2) > 0)
      miniCar(c, x + W * 0.55, fy + S2 * 0.02, S2 * 0.16, S2 * 0.07, '#f5c518', 0);
    if (Math.sin(t * 0.07 + i) > 0.45) {
      const vx = x + W * 0.3,
        vy = fy + S2 * 0.03,
        col = LIGHTC[(i + 2) % 5];
      box3(c, vx, vy, S2 * 0.24, S2 * 0.09, S2 * 0.01, S2 * 0.12, col, shade(col, -0.2), 0);
      box3(
        c,
        vx + S2 * 0.02,
        vy - S2 * 0.04,
        S2 * 0.2,
        S2 * 0.04,
        S2 * 0.1,
        S2 * 0.012,
        '#ffffff',
        '#e0e0e0',
        0
      );
      for (let k = 0; k < 3; k++)
        zPpl(c, vx + S2 * (0.04 + k * 0.07), vy - S2 * 0.08, S2 * 0.8, CROWD[(i + k + 3) % CROWD.length]);
    }
  }
}
function towerLife(c, bx, by, bw, bd, th, seed, t) {
  if (!st || S < 40 || NIGHT || th < S * 0.7 || hh(seed, 830) > 0.35) return;
  const S2 = S,
    zc = th * (0.15 + 0.75 * (0.5 + 0.5 * Math.sin(t * 0.04 + seed))),
    x0 = bx + bw * 0.3,
    x1 = bx + bw * 0.62,
    fy = by + bd + S2 * 0.01;
  for (const xx of [x0 + S2 * 0.02, x1 - S2 * 0.02])
    seg(c, P(xx, fy, th), P(xx, fy, zc + S2 * 0.05), '#5a5f66', Math.max(0.7, S2 * 0.008));
  box3(c, x0, fy, x1 - x0, S2 * 0.03, zc, S2 * 0.035, '#e8ebee', '#9aa0a8', 0);
  for (const f of [0.3, 0.7]) {
    const px = x0 + (x1 - x0) * f;
    seg(
      c,
      P(px, fy + S2 * 0.015, zc + S2 * 0.035),
      P(px, fy + S2 * 0.015, zc + S2 * 0.08),
      '#3d8bfd',
      Math.max(1, S2 * 0.02)
    );
    sdot(c, P(px, fy + S2 * 0.015, zc + S2 * 0.095), Math.max(1, S2 * 0.016), '#f5c518');
  }
}
function drawOfficeStructure(c, bx, by, bw, bd, th, seed, l, t) {
  th = Math.min(th, CAPH);
  const sty = (hh(seed, 51) * 28) | 0;
  if (sty >= 22) {
    drawOfficeStyles22To27(c, bx, by, bw, bd, th, seed, l, t, sty);
    return;
  }
  if (sty >= 9) {
    drawOfficeStyles9To21(c, bx, by, bw, bd, th, seed, l, t, sty);
    return;
  }
  const gl = OGL[(hh(seed, 52) * OGL.length) | 0],
    gl2 = OGL[(hh(seed, 56) * OGL.length) | 0],
    fr = OFR[(hh(seed, 54) * OFR.length) | 0],
    ws = (hh(seed, 53) * 3) | 0,
    wc = ['#cfe8f8', '#e8f4fc', '#a9d2ee', '#bfe0f5'][(hh(seed, 55) * 4) | 0],
    S2 = S;
  const parts = [];
  let peak = [bx + bw / 2, by + bd / 2, th];
  const tier = (x, y, w, d, z0, h, top, side, w2 = ws, wcol = wc) => {
    parts.push([
      GM[1] * (x + w / 2) + GM[3] * (y + d / 2),
      z0,
      () => {
        box3(c, x, y, w, d, z0, h, top, side, z0 ? 0 : 1);
        owins(c, x, y, w, d, z0, h, w2, wcol);
      },
    ]);
    if (z0 + h > peak[2] || parts.length === 1) peak = [x + w / 2, y + d / 2, z0 + h];
  };
  if (sty === 1) {
    const h1 = th * 0.55;
    tier(bx, by, bw, bd, 0, h1, fr, gl);
    tier(bx + bw * 0.12, by + bd * 0.12, bw * 0.76, bd * 0.76, h1, th * 0.28, fr, gl);
    tier(bx + bw * 0.25, by + bd * 0.25, bw * 0.5, bd * 0.5, h1 + th * 0.28, th * 0.17, fr, gl);
  } else if (sty === 2) {
    const ph = Math.min(th * 0.25, S2 * 0.3);
    tier(bx, by, bw, bd, 0, ph, '#e9edf1', OST[(hh(seed, 57) * OST.length) | 0], 1, gl);
    tier(bx + bw * 0.2, by + bd * 0.15, bw * 0.6, bd * 0.6, ph, th - ph, fr, gl);
  } else if (sty === 3) {
    const ax = bw >= bd;
    const [a, b] = ax
      ? [
          [bx, by, bw * 0.42, bd],
          [bx + bw * 0.58, by, bw * 0.42, bd],
        ]
      : [
          [bx, by, bw, bd * 0.42],
          [bx, by + bd * 0.58, bw, bd * 0.42],
        ];
    tier(...a, 0, th, fr, gl);
    tier(...b, 0, th * 0.78, fr, gl2);
    const br = ax
      ? [bx + bw * 0.42, by + bd * 0.3, bw * 0.16, bd * 0.4]
      : [bx + bw * 0.3, by + bd * 0.42, bw * 0.4, bd * 0.16];
    parts.push([
      GM[1] * (br[0] + br[2] / 2) + GM[3] * (br[1] + br[3] / 2),
      th * 0.5,
      () => box3(c, ...br, th * 0.5, S2 * 0.08, fr, gl, 0),
    ]);
  } else if (sty === 4) {
    const h1 = th * 0.82;
    tier(bx, by, bw, bd, 0, h1, fr, gl);
    parts.push([
      GM[1] * (bx + bw / 2) + GM[3] * (by + bd / 2),
      h1,
      () => {
        box3(c, bx + bw * 0.15, by + bd * 0.15, bw * 0.7, bd * 0.7, h1, th * 0.08, '#f0d27a', '#d9b44a', 0);
        box3(
          c,
          bx + bw * 0.3,
          by + bd * 0.3,
          bw * 0.4,
          bd * 0.4,
          h1 + th * 0.08,
          th * 0.07,
          '#f5dd8f',
          '#d9b44a',
          0
        );
        seg(
          c,
          P(bx + bw / 2, by + bd / 2, h1 + th * 0.15),
          P(bx + bw / 2, by + bd / 2, th + S2 * 0.35),
          '#d9b44a',
          Math.max(1, S2 * 0.03)
        );
      },
    ]);
    peak = [bx + bw / 2, by + bd / 2, th + S2 * 0.35];
  } else if (sty === 5) tier(bx, by, bw, bd, 0, th, '#eef1f5', OST[(hh(seed, 57) * OST.length) | 0], 1, gl);
  else if (sty === 6) {
    const n = 5;
    for (let k = 0; k < n; k++) {
      const ins = k * 0.085;
      tier(
        bx + bw * ins,
        by + bd * ins,
        bw * (1 - 2 * ins),
        bd * (1 - 2 * ins),
        (th * k) / n,
        th / n,
        fr,
        gl
      );
    }
  } else if (sty === 7) {
    tier(bx, by, bw * 0.62, bd * 0.7, 0, th, fr, gl);
    tier(bx + bw * 0.38, by + bd * 0.4, bw * 0.62, bd * 0.6, 0, th * 0.55, fr, gl2);
  } else tier(bx, by, bw, bd, 0, th, fr, gl);
  parts.sort((u, v) => u[0] - v[0] || u[1] - v[1]);
  for (const p of parts) p[2]();
  // rooftop extras
  const rt = (hh(seed, 58) * 4) | 0,
    [px2, py2, pz] = peak;
  if (sty === 8) {
    setM(c, roofM(th));
    c.fillStyle = '#4a5560';
    c.beginPath();
    c.arc(bx + bw / 2, by + bd / 2, Math.min(bw, bd) * 0.36, 0, 7);
    c.fill();
    c.strokeStyle = '#f5c518';
    c.lineWidth = Math.max(1, S2 * 0.025);
    c.stroke();
    c.strokeStyle = '#fff';
    c.lineWidth = Math.max(1, S2 * 0.03);
    const u = Math.min(bw, bd) * 0.14,
      cx = bx + bw / 2,
      cy = by + bd / 2;
    c.beginPath();
    c.moveTo(cx - u, cy - u);
    c.lineTo(cx - u, cy + u);
    c.moveTo(cx + u, cy - u);
    c.lineTo(cx + u, cy + u);
    c.moveTo(cx - u, cy);
    c.lineTo(cx + u, cy);
    c.stroke();
    CURM = null;
  } else if (sty !== 4 && sty !== 6) {
    if (rt === 0) {
      for (let k = 0; k < 3; k++)
        box3(
          c,
          px2 - bw * 0.25 + k * bw * 0.17,
          py2 - bd * 0.1,
          bw * 0.1,
          bd * 0.1,
          pz,
          S2 * 0.05,
          '#dfe3e8',
          '#aab3bd',
          0
        );
    } else if (rt === 1)
      box3(c, px2 - bw * 0.1, py2 - bd * 0.1, bw * 0.18, bd * 0.18, pz, S2 * 0.12, '#9c7a5a', '#7d5f43', 0);
    else if (rt === 2) {
      setM(c, roofM(pz));
      c.fillStyle = '#8fd16a';
      c.fillRect(px2 - bw * 0.22, py2 - bd * 0.2, bw * 0.44, bd * 0.4);
      CURM = null;
    } else
      seg(c, P(px2, py2, pz), P(px2, py2, pz + S2 * (0.25 + l * 0.08)), '#b8c0c8', Math.max(1, S2 * 0.025));
  }
  if (l >= 2 && ((t * 1.5 + seed) | 0) % 2) {
    const q = P(px2, py2, pz + (sty === 4 || rt === 3 ? S2 * 0.3 : 0));
    scr(c, () => {
      c.fillStyle = '#ff3b30';
      c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
    });
  }
}
