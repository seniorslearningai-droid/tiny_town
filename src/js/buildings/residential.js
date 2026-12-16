// light residential houses: five styles plus bushes, path and mailbox
function drawHouseWithActivity(c, x, y, w, d, h, wall, r0, r1, i, l, t) {
  drawHouseStructure(c, x, y, w, d, h, wall, r0, r1, i, l, t);
  const m0 = CURM;
  try {
    houseLife(c, x, y, w, d, h, i, l, t);
  } finally {
    if (m0) setM(c, m0);
  }
}
function drawHouseStructure(c, x, y, w, d, h, wall, r0, r1, i, l, t) {
  const sty = i >= 0 && i < N ? nVar(i, 96, 34) : (hh(i, 96) * 34) | 0,
    S2 = S;
  Rc(c, x + w * 0.42, y + d, w * 0.16, S2 * 0.3, '#e3dccb'); // front path
  if (showCloseDetail()) {
    // Paving stones and a low garden lamp beside the path.
    const mid = x + w * 0.5,
      fy = y + d,
      step = S * 0.045;
    for (let k = 0; k < 6; k++) {
      const py = fy + k * step;
      Rc(c, mid - w * 0.11, py, w * 0.22, step * 0.85, k % 2 ? '#d8d0be' : '#eee9db');
      Rc(c, mid - w * 0.11, py + step * 0.85, w * 0.22, step * 0.15, '#999184');
    }
    if (S >= FINE_ZOOM) {
      const lx = mid + w * 0.23,
        ly = fy + S * 0.16;
      box3(c, lx, ly, S * 0.021, S * 0.021, 0, S * 0.075, '#485261', '#374251', 0);
      box3(
        c,
        lx - S * 0.007,
        ly - S * 0.007,
        S * 0.035,
        S * 0.035,
        S * 0.075,
        S * 0.027,
        '#fff0c5',
        NIGHT ? '#ffcd69' : '#d3e1e8',
        0
      );
      box3(
        c,
        lx - S * 0.011,
        ly - S * 0.011,
        S * 0.043,
        S * 0.043,
        S * 0.102,
        S * 0.01,
        '#536373',
        '#2e3944',
        0
      );
    }
  }
  const bush = () => {
    const n = Math.max(2, Math.round((w / S2) * 5));
    for (let k = 0; k < n; k++) {
      const bx2 = x + ((k + 0.5) * w) / n,
        by2 = y + d + S2 * 0.04;
      if (Math.abs(bx2 - (x + w / 2)) < w * 0.1) continue;
      withBB(c, bx2, by2, () => Ci(c, bx2, by2 - S2 * 0.03, S2 * 0.04, k % 3 ? '#3fa860' : '#2f8a3f'));
    }
  };
  const mail = () => {
    const mx = x - S2 * 0.06,
      my = y + d + S2 * 0.22;
    withBB(c, mx, my, () => {
      Rc(c, mx - S2 * 0.008, my - S2 * 0.08, S2 * 0.016, S2 * 0.08, '#6b4a30');
      Rc(c, mx - S2 * 0.03, my - S2 * 0.11, S2 * 0.06, S2 * 0.035, ['#3d8bfd', '#e5484d', '#333'][i % 3]);
    });
  };
  if (sty === 1) {
    house(c, x, y, w * 0.8, d, h, wall, r0, r1);
    const gx = x + w * 0.8,
      gy = y + d * 0.25,
      gw = w * 0.32,
      gd = d * 0.75,
      gh = h * 0.7;
    block(c, gx, gy, gw, gd, gh, shade(r0, -0.1), wall);
    Rc(c, gx + gw * 0.12, gy + gd - gh * 0.75, gw * 0.76, gh * 0.75, '#cfd3d8');
    for (let k = 1; k < 4; k++)
      Rc(
        c,
        gx + gw * 0.12,
        gy + gd - gh * 0.75 + k * gh * 0.18,
        gw * 0.76,
        Math.max(0.5, S2 * 0.008),
        '#aab1b8'
      );
  } else if (sty === 2) {
    const h1 = h * 0.75,
      ww = tc_('#b07a4a');
    block(c, x, y, w, d, h1, '#e9e9e9', wall);
    Rc(c, x + w * 0.08, y + d - h1 * 0.75, w * 0.5, h1 * 0.55, '#8fc3e8');
    Rc(c, x + w * 0.68, y + d - h1 * 0.7, w * 0.14, h1 * 0.7, '#5b4636');
    box3(c, x + w * 0.35, y, w * 0.65, d * 0.85, h1, h * 0.55, '#f0f0f0', ww, 0);
    setM(c, roofM(h1 + h * 0.55));
    c.fillStyle = '#2b4c86';
    for (let k = 0; k < 3; k++) c.fillRect(x + w * (0.42 + k * 0.18), y + d * 0.15, w * 0.14, d * 0.5);
    CURM = null;
  } else if (sty === 3) {
    const fv = GM[3] > 0,
      porch = () => {
        const py2 = fv ? y + d : y - S2 * 0.09;
        for (const px2 of [x + w * 0.12, x + w * 0.88])
          seg(
            c,
            P(px2, py2 + (fv ? S2 * 0.08 : 0), 0),
            P(px2, py2 + (fv ? S2 * 0.08 : 0), h * 0.6),
            '#f4f2ec',
            Math.max(1, S2 * 0.02)
          );
        box3(c, x + w * 0.08, py2, w * 0.84, S2 * 0.09, h * 0.6, S2 * 0.025, r0, r1, 0);
      };
    if (!fv) porch();
    house(c, x, y, w, d, h, wall, r0, r1);
    if (fv) porch();
  } else if (sty === 4) {
    house(c, x + w * 0.08, y, w * 0.84, d, h * 1.45, wall, r0, r1);
    box3(c, x + w * 0.3, y + d * 0.55, w * 0.16, d * 0.2, h * 1.45, h * 0.25, shade(r0, -0.1), wall, 0);
  } else if (sty >= 26) drawHouseStyles26To33(c, x, y, w, d, h, wall, r0, r1, i, l, t, sty);
  else if (sty >= 5) drawHouseStyles5To25(c, x, y, w, d, h, wall, r0, r1, i, l, t, sty);
  else house(c, x, y, w, d, h, wall, r0, r1);
  if (GM[3] > 0) bush();
  if (hh(i, 97) > 0.3) mail();
}
// apartments: slab, balconies, townhouses, terraces, twin towers, courtyard block
const ABR = [
  '#9c6644',
  '#7f5539',
  '#b08968',
  '#e6ccb2',
  '#a3b18a',
  '#588157',
  '#457b9d',
  '#a8dadc',
  '#e63946',
  '#f1faee',
  '#ffb703',
  '#8338ec',
  '#3a86ff',
  '#fb5607',
  '#ff006e',
  '#606c38',
  '#dda15e',
  '#bc6c25',
  '#cdb4db',
  '#264653',
  '#e06666',
  '#6fa8dc',
  '#ffd966',
  '#8e7cc3',
  '#45818e',
  '#bf9000',
  '#a64d79',
  '#38761d',
  '#f4cccc',
  '#cfe2f3',
  '#fff2cc',
  '#d9d2e9',
  '#ead1dc',
  '#c27ba0',
  '#93c47d',
  '#76a5af',
  '#e69138',
  '#6fa8dc',
  '#c9785a',
  '#d9b48f',
  '#9fb0c2',
  '#e3d6c4',
  '#b9a0c9',
  '#a8c29a',
  '#d6a2a2',
  '#e8d7b0',
  '#8fa8a0',
  '#cf9f7a',
  '#f0e6d2',
  '#b5c7d3',
];
const ARF = [
  '#8a6e5c',
  '#6d7a86',
  '#5e6b5a',
  '#7a6a8a',
  '#4a4e69',
  '#9a8c98',
  '#5e503f',
  '#3d405b',
  '#6b705c',
  '#a5a58d',
  '#7f5539',
  '#2b2d42',
  '#b08968',
  '#585123',
];
function drawApartment(c, bx, by, bw, bd, th, seed, l, t) {
  drawApartmentStructure(c, bx, by, bw, bd, th, seed, l, t);
  const m0 = CURM;
  try {
    aptLife(c, bx, by, bw, bd, Math.min(th, CAPH), seed, l, t);
  } finally {
    if (m0) setM(c, m0);
  }
}
/* everyday life round homes, added on top of every house and apartment style: the seasons (chimney smoke in winter, lights in December, pumpkins in October, bunting in July), mailboxes, bins on collection day, someone mowing, a sprinkler, a kid on a bike; on apartments pigeons, dishes, aerials with warning lights, delivery vans, bike racks and the odd moving day */
const LIGHTC = ['#ff4d4d', '#ffd23f', '#3fb85c', '#3d8bfd', '#ff8fd0'];
function eaveLights(c, pts, t, sd, S2) {
  for (let s2 = 0; s2 < pts.length - 1; s2++) {
    const [a, b] = [pts[s2], pts[s2 + 1]],
      n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (S2 * 0.07)));
    for (let k = 0; k <= n; k++) {
      const u = k / n,
        on = (((t * 2) | 0) + k + sd) % 3 !== 0;
      if (!on && !NIGHT) continue;
      sdot(
        c,
        P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2]),
        Math.max(1, S2 * 0.012),
        LIGHTC[(k + sd) % 5]
      );
    }
  }
}
function houseLife(c, x, y, w, d, h, i, l, t) {
  if (t === 0 || !st || S < 26) return;
  const big = S >= 40;
  const m = ((st.month % 12) + 12) % 12,
    r = (k) => hh(i, 700 + k),
    S2 = S,
    fy = y + d,
    lw2 = Math.max(0.7, S2 * 0.012);
  /* chimney smoke on cold months */
  if ((m >= 10 || m <= 2) && r(0) < 0.55)
    for (let k = 0; k < 3; k++) {
      const ph = (t * 0.35 + k / 3 + r(1)) % 1,
        p = P(x + w * 0.72 + ph * S2 * 0.1, y + d * 0.5, h + S2 * 0.1 + ph * S2 * 0.35);
      scr(c, () => {
        c.fillStyle = 'rgba(225,228,232,' + (0.6 * (1 - ph)).toFixed(2) + ')';
        c.beginPath();
        c.arc(p[0], p[1], Math.max(1.5, S2 * (0.025 + 0.045 * ph)), 0, 7);
        c.fill();
      });
    }
  /* seasonal decorations */
  if (m === 11 && r(2) < 0.75)
    eaveLights(
      c,
      [
        [x, fy, h],
        [x + w, fy, h],
        [x + w, y, h],
      ],
      t,
      i & 7,
      S2
    );
  if (m === 9 && r(3) < 0.55)
    for (let k = 0; k < (r(4) < 0.5 ? 1 : 2); k++) {
      const px = x + w * (0.3 - k * 0.12),
        py = fy + S2 * 0.05;
      sdot(c, P(px, py, S2 * 0.02), Math.max(1.5, S2 * 0.03), '#f28c28');
      sdot(c, P(px, py, S2 * 0.05), Math.max(0.8, S2 * 0.01), '#3f7a2a');
      if (NIGHT) sdot(c, P(px, py, S2 * 0.022), Math.max(0.8, S2 * 0.012), '#ffe066');
    }
  if (m === 6 && r(5) < 0.4) {
    const a = [x, fy, h * 0.95],
      b = [x + w, fy, h * 0.95],
      n = 7;
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5) / n,
        q = P(a[0] + (b[0] - a[0]) * u, fy, h * 0.95 - Math.sin(u * Math.PI) * S2 * 0.03),
        wv = Math.sin(t * 3 + k) * S2 * 0.006;
      scr(c, () => {
        c.fillStyle = LIGHTC[k % 5];
        c.beginPath();
        c.moveTo(q[0] - S2 * 0.018, q[1]);
        c.lineTo(q[0] + S2 * 0.018, q[1]);
        c.lineTo(q[0] + wv, q[1] + S2 * 0.04);
        c.fill();
      });
    }
  }
  /* mailbox by the path */
  if (big && r(6) < 0.6) {
    const mx = x + w * 0.3,
      my = fy + S2 * 0.22,
      col = ['#2b2f36', '#3d8bfd', '#e5484d', '#f2f4f6'][(r(7) * 4) | 0];
    seg(c, P(mx, my, 0), P(mx, my, S2 * 0.08), '#8a5a3c', Math.max(1, S2 * 0.015));
    box3(
      c,
      mx - S2 * 0.02,
      my - S2 * 0.012,
      S2 * 0.04,
      S2 * 0.024,
      S2 * 0.08,
      S2 * 0.026,
      col,
      shade(col, -0.2),
      0
    );
    if ((t * 0.05 + r(8)) % 1 < 0.5)
      sdot(c, P(mx + S2 * 0.022, my, S2 * 0.11), Math.max(0.8, S2 * 0.012), '#e5484d');
  }
  /* wheelie bins out on collection day */
  if (big && (st.month + i) % 4 === 0 && r(9) < 0.7)
    for (let k = 0; k < 2; k++) {
      const bx = x + w + S2 * 0.03 + k * S2 * 0.045,
        by2 = fy + S2 * 0.12,
        col = k ? '#3d8bfd' : '#3f7a4a';
      box3(c, bx, by2, S2 * 0.035, S2 * 0.035, 0, S2 * 0.06, col, shade(col, -0.2), 0);
    }
  /* summer: someone mowing the lawn, or a sprinkler */
  if (m >= 4 && m <= 8) {
    if (r(10) < 0.14 && Math.sin(t * 0.2 + i * 3) > 0.1) {
      const u = (Math.sin(t * 0.7 + i) + 1) / 2,
        mx = x - w * 0.4 + u * w * 1.6,
        my = fy + S2 * 0.13,
        dir = Math.cos(t * 0.7 + i) > 0 ? 1 : -1;
      box3(
        c,
        mx + dir * S2 * 0.04 - S2 * 0.02,
        my - S2 * 0.015,
        S2 * 0.04,
        S2 * 0.03,
        0,
        S2 * 0.025,
        '#e5484d',
        '#c0392b',
        0
      );
      zPpl(c, mx, my, S2 * 0.85, '#3fb85c');
    } else if (r(11) < 0.12) {
      const sx = x - w * 0.25,
        sy = fy + S2 * 0.12,
        an = Math.sin(t * 1.2 + i) * 1.2;
      for (let k = 1; k <= 5; k++) {
        const q = P(
          sx + Math.cos(an) * S2 * 0.04 * k,
          sy + Math.sin(an) * S2 * 0.02 * k,
          S2 * (0.02 + 0.06 * Math.sin((k / 5) * Math.PI))
        );
        sdot(c, q, Math.max(0.8, S2 * 0.01), 'rgba(190,230,255,.9)');
      }
    }
  }
  /* a kid riding a bike along the pavement */
  if (big && r(12) < 0.08 && !NIGHT) {
    const u = (t * 0.12 + r(13)) % 1,
      bx = x - w * 0.6 + u * w * 2.6,
      by2 = fy + S2 * 0.33,
      wj = T(Math.floor(bx / S2), Math.floor(by2 / S2));
    if (!(wj >= 0 && ter[wj] && kind[wj] !== 1)) {
      /* the bike rides past the neighbours; not over water */ for (const o of [-0.025, 0.025])
        sdot(c, P(bx + o * S2, by2, S2 * 0.015), Math.max(1, S2 * 0.018), '#2b2f36');
      seg(
        c,
        P(bx - S2 * 0.025, by2, S2 * 0.03),
        P(bx + S2 * 0.025, by2, S2 * 0.03),
        ['#e5484d', '#3d8bfd', '#f5c518'][(r(14) * 3) | 0],
        Math.max(1, S2 * 0.012)
      );
      zPpl(c, bx, by2, S2 * 0.6, '#f28c28');
    }
  }
}
function aptLife(c, bx, by, bw, bd, th, seed, l, t) {
  if (t === 0 || !st || S < 26) return;
  const big = S >= 40;
  const m = ((st.month % 12) + 12) % 12,
    r = (k) => hh(seed, 720 + k),
    S2 = S,
    fy = by + bd;
  if (m === 11 && r(0) < 0.6)
    eaveLights(
      c,
      [
        [bx, fy, th],
        [bx + bw, fy, th],
        [bx + bw, by, th],
      ],
      t,
      seed & 7,
      S2
    );
  /* roof: satellite dishes, an aerial with a red light on tall blocks, pigeons wheeling */
  if (big && r(1) < 0.4)
    for (let k = 0; k < 2; k++) {
      const px = bx + bw * (0.2 + k * 0.15),
        py = by + bd * 0.25;
      seg(c, P(px, py, th), P(px, py, th + S2 * 0.05), '#9aa0a8', Math.max(0.8, S2 * 0.01));
      sdot(c, P(px, py, th + S2 * 0.06), Math.max(1.5, S2 * 0.03), '#e8ebee');
    }
  if (th > S2 * 0.9 && r(2) < 0.55) {
    const px = bx + bw * 0.8,
      py = by + bd * 0.3,
      top = th + S2 * 0.35;
    seg(c, P(px, py, th), P(px, py, top), '#8a929a', Math.max(1, S2 * 0.015));
    for (const f of [0.4, 0.7])
      seg(
        c,
        P(px - S2 * 0.05, py, th + (top - th) * f),
        P(px + S2 * 0.05, py, th + (top - th) * f),
        '#8a929a',
        Math.max(0.7, S2 * 0.01)
      );
    if (((t * 1.5) | 0) % 2 || !NIGHT)
      sdot(c, P(px, py, top), Math.max(1.2, S2 * 0.025), NIGHT ? '#ff3b3b' : '#c0392b');
  }
  if (r(3) < 0.3) {
    const cx = bx + bw / 2,
      cy = by + bd / 2;
    for (let k = 0; k < 5; k++) {
      const an = t * 0.8 + k * 1.25 + r(4) * 6,
        q = P(
          cx + Math.cos(an) * bw * 0.55,
          cy + Math.sin(an) * bd * 0.55,
          th + S2 * (0.3 + 0.08 * Math.sin(an * 2))
        );
      scr(c, () => {
        c.strokeStyle = '#4a4e57';
        c.lineWidth = Math.max(0.8, S2 * 0.012);
        const f = Math.sin(t * 10 + k) * S2 * 0.012;
        c.beginPath();
        c.moveTo(q[0] - S2 * 0.025, q[1] - f);
        c.lineTo(q[0], q[1]);
        c.lineTo(q[0] + S2 * 0.025, q[1] - f);
        c.stroke();
      });
    }
  }
  /* ground: a bike rack, a delivery van now and then, and once in a while someone moving in */
  if (big && r(5) < 0.5)
    for (let k = 0; k < 3; k++) {
      const px = bx + bw * 0.08 + k * S2 * 0.05,
        py = fy + S2 * 0.05;
      for (const o of [-0.018, 0.018])
        sdot(c, P(px, py + o * S2, S2 * 0.015), Math.max(0.8, S2 * 0.014), '#2b2f36');
      seg(
        c,
        P(px, py - S2 * 0.018, S2 * 0.03),
        P(px, py + S2 * 0.018, S2 * 0.03),
        LIGHTC[(k + seed) % 5],
        Math.max(0.8, S2 * 0.01)
      );
    }
  if (Math.sin(t * 0.12 + seed) > 0.55) {
    const vx = bx + bw * 0.55,
      vy = fy + S2 * 0.07;
    box3(c, vx, vy, S2 * 0.2, S2 * 0.08, S2 * 0.01, S2 * 0.09, '#f2f4f6', '#cfd5db', 0);
    box3(c, vx + S2 * 0.2, vy, S2 * 0.06, S2 * 0.08, S2 * 0.01, S2 * 0.06, '#f2f4f6', '#cfd5db', 0);
    const u = (Math.sin(t * 0.9 + seed) + 1) / 2;
    zPpl(c, vx + S2 * 0.05, vy - u * S2 * 0.07, S2 * 0.8, '#f28c28');
    box3(
      c,
      vx + S2 * 0.03,
      vy - u * S2 * 0.07 - S2 * 0.01,
      S2 * 0.04,
      S2 * 0.03,
      S2 * 0.06,
      S2 * 0.03,
      '#c9a27a',
      '#a07850',
      0
    );
  } else if (r(6) < 0.06 && Math.sin(t * 0.05 + seed * 2) > 0.4) {
    const vx = bx + bw * 0.3,
      vy = fy + S2 * 0.07;
    box3(c, vx, vy, S2 * 0.3, S2 * 0.12, S2 * 0.01, S2 * 0.16, '#ffffff', '#dfe3e7', 0);
    box3(
      c,
      vx + S2 * 0.3,
      vy + S2 * 0.01,
      S2 * 0.08,
      S2 * 0.1,
      S2 * 0.01,
      S2 * 0.09,
      '#e5484d',
      '#c0392b',
      0
    );
    for (let k = 0; k < 3; k++)
      box3(
        c,
        vx - S2 * 0.12 + k * S2 * 0.035,
        vy + S2 * 0.02,
        S2 * 0.03,
        S2 * 0.03,
        k % 2 ? S2 * 0.03 : 0,
        S2 * 0.03,
        '#c9a27a',
        '#a07850',
        0
      );
    for (let k = 0; k < 2; k++) {
      const u = (Math.sin(t * 0.8 + k * 3) + 1) / 2;
      zPpl(c, vx - S2 * 0.05 - u * S2 * 0.05, vy - u * S2 * 0.1, S2 * 0.8, LIGHTC[k + 1]);
    }
  }
}
function drawApartmentStructure(c, bx, by, bw, bd, th, seed, l, t) {
  th = Math.min(th, CAPH);
  const sty = (hh(seed, 95) * 33) | 0;
  if (sty >= 25) {
    drawApartmentStyles25To32(c, bx, by, bw, bd, th, seed, l, t, sty);
    return;
  }
  if (sty >= 6) {
    drawApartmentStyles6To24(c, bx, by, bw, bd, th, seed, l, t, sty);
    return;
  }
  const br = ABR[(hh(seed, 94) * ABR.length) | 0],
    rf = ARF[(hh(seed, 93) * ARF.length) | 0],
    S2 = S,
    ws = hh(seed, 92) < 0.5 ? 0 : 2;
  const roofTop = (px, py, z) => {
    const rt = (hh(seed, 91) * 4) | 0;
    if (rt === 0) cyl(c, px, py, Math.min(bw, bd) * 0.14, S2 * 0.14, '#9c7a5a', 0, z);
    else if (rt === 1) {
      setM(c, roofM(z));
      c.fillStyle = '#7cc36a';
      c.fillRect(px - bw * 0.3, py - bd * 0.3, bw * 0.6, bd * 0.6);
      CURM = null;
      treeAt(c, px, py, S2 * 0.08);
    } else if (rt === 2)
      for (let k = 0; k < 2; k++)
        box3(
          c,
          px - bw * 0.2 + k * bw * 0.25,
          py - bd * 0.1,
          bw * 0.14,
          bd * 0.14,
          z,
          S2 * 0.05,
          '#dfe3e8',
          '#aab3bd',
          0
        );
  };
  const blink = (px, py, z) => {
    if (l >= 3 && ((t * 1.5 + seed) | 0) % 2) {
      const q = P(px, py, z);
      scr(c, () => {
        c.fillStyle = '#ff3b30';
        c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
      });
    }
  };
  if (sty === 2 && th < S2 * 0.9) {
    const ax = bw >= bd,
      n = 3,
      cols = [br, ABR[(hh(seed, 90) * ABR.length) | 0], ABR[(hh(seed, 89) * ABR.length) | 0]],
      D = createDrawQueue();
    for (let k = 0; k < n; k++) {
      const hx = ax ? bx + (k * bw) / n : bx,
        hy = ax ? by : by + (k * bd) / n,
        hw = ax ? bw / n : bw,
        hd = ax ? bd : bd / n,
        r = ROOF[(hh(seed, k + 80) * 5) | 0];
      D.add(hx + hw / 2, hy + hd / 2, () =>
        house(c, hx + hw * 0.04, hy, hw * 0.92, hd, th * 0.9, cols[k], r[0], r[1])
      );
    }
    D.run();
    return;
  }
  if (sty === 3) {
    const n = 3,
      D = createDrawQueue();
    let z = 0;
    for (let k = 0; k < n; k++) {
      const dd = bd * (1 - k * 0.25),
        th2 = th / n,
        z0 = z;
      D.add(bx + bw / 2, by + dd / 2 + k * 0.001, () => {
        box3(c, bx, by, bw, dd, z0, th2, rf, br, z0 ? 0 : 1);
        owins(c, bx, by, bw, dd, z0, th2, ws, '#8fc3e8');
        if (k < n - 1) {
          setM(c, roofM(z0 + th2));
          c.fillStyle = '#8fd16a';
          c.fillRect(bx + bw * 0.05, by + bd * (1 - (k + 1) * 0.25), bw * 0.9, bd * 0.2);
          CURM = null;
        }
      });
      z += th2;
    }
    const L = [];
    D.run();
    blink(bx + bw / 2, by + bd * 0.25, th);
    return;
  }
  if (sty === 4) {
    const ax = bw >= bd,
      [A1, B1] = ax
        ? [
            [bx, by, bw * 0.42, bd],
            [bx + bw * 0.58, by, bw * 0.42, bd],
          ]
        : [
            [bx, by, bw, bd * 0.42],
            [bx, by + bd * 0.58, bw, bd * 0.42],
          ],
      D = createDrawQueue();
    for (const [q, m] of [
      [A1, 1],
      [B1, 0.8],
    ])
      D.add(q[0] + q[2] / 2, q[1] + q[3] / 2, () => {
        box3(c, ...q, 0, th * m, rf, br, 1);
        owins(c, ...q, 0, th * m, ws, '#8fc3e8');
        roofTop(q[0] + q[2] / 2, q[1] + q[3] / 2, th * m);
      });
    D.run();
    blink(A1[0] + A1[2] / 2, A1[1] + A1[3] / 2, th);
    return;
  }
  if (sty === 5 && bw > S2 * 0.5 && bd > S2 * 0.4) {
    const D = createDrawQueue(),
      wd = Math.min(bw, bd) * 0.3,
      parts = [
        [bx, by, bw, wd],
        [bx, by + wd, wd, bd - wd],
        [bx + bw - wd, by + wd, wd, bd - wd],
      ];
    for (const q of parts)
      D.add(q[0] + q[2] / 2, q[1] + q[3] / 2, () => {
        box3(c, ...q, 0, th, rf, br, 1);
        owins(c, ...q, 0, th, ws, '#8fc3e8');
      });
    D.add(bx + bw / 2, by + bd * 0.7, () => treeAt(c, bx + bw / 2, by + bd * 0.7, S2 * 0.1));
    D.run();
    blink(bx + bw / 2, by + wd / 2, th);
    return;
  }
  // slab (0) or balconies (1)
  box3(c, bx, by, bw, bd, 0, th, rf, br, 1);
  owins(c, bx, by, bw, bd, 0, th, ws, '#8fc3e8');
  if (sty === 1 || sty === 5) {
    const fl = Math.max(1, Math.round((th / S2) * 5)),
      fh = th / fl,
      o = S2 * 0.05;
    for (const [nx, ny] of [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ]) {
      if (GM[1] * nx + GM[3] * ny <= 0.001) continue;
      for (let k = 1; k <= fl; k++) {
        const z = k * fh - fh * 0.95;
        if (ny)
          box3(
            c,
            bx + bw * 0.06,
            ny > 0 ? by + bd : by - o,
            bw * 0.88,
            o,
            z,
            S2 * 0.015,
            '#f4f4f4',
            '#d0d0d0',
            0
          );
        else
          box3(
            c,
            nx > 0 ? bx + bw : bx - o,
            by + bd * 0.06,
            o,
            bd * 0.88,
            z,
            S2 * 0.015,
            '#f4f4f4',
            '#d0d0d0',
            0
          );
      }
    }
  }
  roofTop(bx + bw / 2, by + bd / 2, th);
  blink(bx + bw / 2, by + bd / 2, th);
}
