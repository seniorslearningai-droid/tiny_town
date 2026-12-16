/* the taller the building, the bigger the lot it needs */
// Outdoor finishes shared by ground lots and elevated terraces. Work in the
// plane of the surface so the joints, planting and shadows rotate together.
function outdoorPlane(c, x, y, w, d, z, paint) {
  const prev = CURM;
  c.save();
  try {
    setM(c, z ? roofM(z) : GM);
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, w, d);
    c.clip();
    paint();
  } finally {
    c.restore();
    CURM = prev;
  }
}
function lotSurface(c, x, y, w, d, col) {
  Rc(c, x, y, w, d, col);
  if (!showCloseDetail() || Math.min(w, d) < 9) return;
  const lawn =
    LAWNC.includes(col) ||
    ['#62c44a', '#63c24c', '#7fcf5f', '#8fd16a', '#cfe3b8', '#7fc65a', '#6fcf55', '#cfd8cc'].includes(col);
  surfaceFinish(c, x, y, w, d, 0, lawn ? 'grass' : 'stone');
}
function surfaceFinish(c, x, y, w, d, z, kind) {
  const seed = Math.round((x / S) * 100) + Math.round((y / S) * 100) * 97;
  outdoorPlane(c, x, y, w, d, z, () => {
    if (kind === 'grass') {
      const stripes = Math.max(3, Math.round(w / (S * 0.25)));
      c.fillStyle = 'rgba(32,111,48,.095)';
      for (let j = 0; j < stripes; j += 2) c.fillRect((j * w) / stripes, 0, w / stripes, d);
      // Small clusters of leaf blades and clover, fixed to this lot.
      const n = Math.min(90, Math.ceil((9 * w * d) / (S * S)));
      for (let k = 0; k < 2; k++) {
        c.strokeStyle = k ? 'rgba(245,255,186,.57)' : 'rgba(29,102,50,.34)';
        c.lineWidth = Math.max(0.75, S * 0.014);
        c.beginPath();
        for (let j = 0; j < n; j++) {
          const px = w * hh(seed + j, 809),
            py = d * hh(seed + j, 811) - k * 0.016 * S;
          c.moveTo(px - S * 0.028, py - S * 0.035);
          c.lineTo(px, py);
          c.lineTo(px + S * 0.027, py - S * 0.044);
        }
        c.stroke();
      }
      c.strokeStyle = 'rgba(44,92,40,.2)';
      c.lineWidth = S * 0.035;
      c.strokeRect(0, 0, w, d);
      return;
    }
    const wood = kind === 'wood',
      nx = Math.max(1, Math.round(w / (S * (wood ? 0.63 : 0.34)))),
      ny = Math.max(1, Math.round(d / (S * (wood ? 0.105 : 0.31))));
    const dx = w / nx,
      dy = d / ny;
    c.fillStyle = wood ? 'rgba(116,54,21,.12)' : 'rgba(255,255,248,.16)';
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) if (hh(seed + j * 61 + i, 812) < 0.27) c.fillRect(i * dx, j * dy, dx, dy);
    c.lineWidth = Math.max(0.65, S * 0.011);
    c.strokeStyle = wood ? 'rgba(87,47,29,.42)' : 'rgba(71,71,68,.2)';
    c.beginPath();
    for (let j = 1; j < ny; j++) {
      c.moveTo(0, j * dy);
      c.lineTo(w, j * dy);
    }
    for (let i = 1; i < nx; i++) {
      c.moveTo(i * dx, 0);
      c.lineTo(i * dx, d);
    }
    c.stroke();
    const rim = Math.min(S * 0.035, w * 0.03, d * 0.03);
    c.lineWidth = rim;
    c.strokeStyle = 'rgba(255,252,228,.48)';
    c.strokeRect(rim, rim, w - 2 * rim, d - 2 * rim);
  });
}
function terraceCourt(c, x, y, w, d, z) {
  outdoorPlane(c, x, y, w, d, z, () => {
    c.fillStyle = '#377e63';
    c.fillRect(w * 0.1, d * 0.08, w * 0.8, d * 0.84);
    c.strokeStyle = '#f5f6e9';
    c.lineWidth = Math.max(0.8, S * 0.016);
    c.strokeRect(w * 0.1, d * 0.08, w * 0.8, d * 0.84);
    c.strokeRect(w * 0.19, d * 0.08, w * 0.62, d * 0.84);
    c.beginPath();
    for (const v of [0.24, 0.76]) {
      c.moveTo(0.19 * w, v * d);
      c.lineTo(0.81 * w, v * d);
    }
    c.moveTo(0.5 * w, 0.24 * d);
    c.lineTo(0.5 * w, 0.76 * d);
    c.stroke();
    c.fillStyle = 'rgba(18,43,50,.35)';
    c.fillRect(0.06 * w, 0.5 * d, 0.88 * w, S * 0.04);
  });
  const mid = y + d * 0.5;
  for (const u of [0.06, 0.94]) seg(c, P(x + w * u, mid, z), P(x + w * u, mid, z + 0.09 * S), '#364852', 1.5);
  seg(
    c,
    P(x + 0.06 * w, mid, z + 0.035 * S),
    P(x + 0.94 * w, mid, z + 0.035 * S),
    'rgba(30,44,56,.65)',
    S * 0.052
  );
  seg(c, P(x + 0.06 * w, mid, z + 0.075 * S), P(x + 0.94 * w, mid, z + 0.075 * S), '#faf6ed', 1);
}
function terracePool(c, x, y, w, d, z, t) {
  outdoorPlane(c, x, y, w, d, z, () => {
    const water = c.createLinearGradient(0, 0, w, d);
    water.addColorStop(0, '#1e89be');
    water.addColorStop(1, '#64e4e2');
    c.fillStyle = water;
    c.fillRect(0, 0, w, d);
    c.strokeStyle = 'rgba(9,92,136,.64)';
    c.lineWidth = S * 0.026;
    c.beginPath();
    for (const u of [0.27, 0.5, 0.73]) {
      c.moveTo(w * u, 0.12 * d);
      c.lineTo(w * u, 0.88 * d);
    }
    c.stroke();
    c.strokeStyle = 'rgba(240,255,255,.77)';
    c.lineWidth = 0.95;
    c.beginPath();
    for (let j = 0; j < 14; j++) {
      const a = (0.09 + hh(j, 817) * 0.68) * w,
        b = (0.1 + hh(j, 818) * 0.8) * d + Math.sin(t + j) * S * 0.015;
      c.moveTo(a, b);
      c.lineTo(a + w * 0.07, b - S * 0.02);
      c.lineTo(a + w * 0.15, b);
    }
    c.stroke();
    c.strokeStyle = '#fffaf1';
    c.lineWidth = S * 0.068;
    c.strokeRect(0, 0, w, d);
  });
}
function terracePlanting(c, x, y, w, d, z) {
  for (let j = 0; j < 4; j++) {
    const v = y + (j * d) / 4;
    box3(c, x, v, w, d * 0.21, z, S * 0.045, '#624937', '#bf9162', 0);
    for (let k = 0; k < 6; k++) {
      const u = x + (w * (k + 0.45)) / 6,
        p = v + d * 0.11;
      sdot(c, P(u, p, z + S * 0.065), S * 0.053, j % 2 ? '#387444' : '#588f42');
      sdot(c, P(u - S * 0.017, p, z + S * 0.09), S * 0.029, ['#a5d669', '#fa7560', '#f9d054', '#91d18b'][j]);
    }
  }
}
function plazaLot(c, a, x, y, W, H, S, t) {
  const theme = zt[a] === 2 ? (hh(a, 140) * 5) | 0 : -1;
  const w = lw[a],
    h = lh[a],
    z = zt[a],
    l = lv[a],
    key = w + 'x' + h,
    LS = TL2[key] || TL2['3x3'],
    lay = LS[(hh(a, 70) * LS.length) | 0],
    area = w * h;
  const hb = S * (0.35 + l * 0.28) * (1 + area * 0.03) * LVH(a) * (1 + tech[a] * 0.22),
    pave = z === 1 ? '#e7dcc0' : '#e4e1da';
  capLot(area, S);
  const fp = lay.map(([fx, fy, fw, fd, m]) => {
    const est = tallK(hb * m, S),
      k = Math.max(0.6, Math.min(1, 1 - (est / S - 1.5) * 0.07)),
      cx = fx + fw / 2,
      cy = fy + fd / 2;
    return [x + W * (cx - (fw * k) / 2), y + H * (cy - (fd * k) / 2), W * fw * k, H * fd * k, m];
  });
  // ground: lawn, paths, paved aprons around each tower
  lotSurface(c, x + S * 0.03, y + S * 0.03, W - S * 0.06, H - S * 0.06, theme === 1 ? '#e4e1da' : '#62c44a');
  if (theme === 1) {
    c.strokeStyle = 'rgba(0,0,0,.07)';
    c.lineWidth = 1;
    setM(c, GM);
    c.beginPath();
    for (let gx = x; gx < x + W; gx += S * 0.25) {
      c.moveTo(gx, y + S * 0.03);
      c.lineTo(gx, y + H - S * 0.03);
    }
    for (let gy = y; gy < y + H; gy += S * 0.25) {
      c.moveTo(x + S * 0.03, gy);
      c.lineTo(x + W - S * 0.03, gy);
    }
    c.stroke();
    CURM = null;
  }
  Rc(c, x + S * 0.03, y + H * 0.5 - S * 0.08, W - S * 0.06, S * 0.16, pave);
  Rc(c, x + W * 0.5 - S * 0.08, y + S * 0.03, S * 0.16, H - S * 0.06, pave);
  for (const [bx, by, bw, bd] of fp)
    lotSurface(c, bx - S * 0.12, by - S * 0.12, bw + S * 0.24, bd + S * 0.24, pave);
  const free = (px, py, m) =>
    px > x + m &&
    py > y + m &&
    px < x + W - m &&
    py < y + H - m &&
    fp.every(([bx, by, bw, bd]) => px < bx - m || px > bx + bw + m || py < by - m || py > by + bd + m);
  const pts = [];
  for (let gy = y + S * 0.3; gy < y + H - S * 0.2; gy += S * 0.42)
    for (let gx = x + S * 0.3; gx < x + W - S * 0.2; gx += S * 0.42)
      pts.push([gx + (hh(a + gx, 71) - 0.5) * S * 0.12, gy + (hh(a + gy, 72) - 0.5) * S * 0.12]);
  pts.sort((p, q) => hh(p[0] * 3 + p[1], 73) - hh(q[0] * 3 + q[1], 73));
  const items = [],
    used = [];
  const take = (m) => {
    for (const p of pts) {
      if (used.includes(p) || !free(p[0], p[1], m)) continue;
      used.push(p);
      return p;
    }
    return null;
  };
  const add = (px, py, fn) => items.push([GM[1] * px + GM[3] * py, fn]);
  const fountain = () => {
    const fo = take(S * 0.38);
    if (!fo) return;
    const [fx, fy] = fo;
    Rc(c, fx - S * 0.34, fy - S * 0.34, S * 0.68, S * 0.68, pave);
    Ci(c, fx, fy, S * 0.28, '#cfc8ba');
    Ci(c, fx, fy, S * 0.22, '#64b8ec');
    add(fx, fy, () =>
      withBB(c, fx, fy, () => {
        Rc(c, fx - S * 0.03, fy - S * 0.16, S * 0.06, S * 0.16, '#cfc8ba');
        for (let k = 0; k < 6; k++) {
          const p = (t * 0.9 + k / 6) % 1,
            ang = k * 1.047;
          c.globalAlpha = 1 - p * 0.7;
          Ci(
            c,
            fx + Math.cos(ang) * p * S * 0.18,
            fy - S * 0.16 - Math.sin(p * Math.PI) * S * 0.2 + p * S * 0.08,
            S * 0.025,
            '#bfe6ff'
          );
        }
        c.globalAlpha = 1;
      })
    );
  };
  const sculpt = (big) => {
    const sc = take(S * (big ? 0.3 : 0.22));
    if (!sc) return;
    const [sx, sy] = sc,
      kind2 = (hh(a, 74) * 4) | 0,
      k = big ? 1.8 : 1;
    add(sx, sy, () => {
      box3(
        c,
        sx - S * 0.08 * k,
        sy - S * 0.08 * k,
        S * 0.16 * k,
        S * 0.16 * k,
        0,
        S * 0.06,
        '#d8d2c6',
        '#b8b0a2',
        0
      );
      if (kind2 === 0)
        withBB(c, sx, sy, () => {
          c.strokeStyle = '#e5484d';
          c.lineWidth = Math.max(1.5, S * 0.05 * k);
          c.beginPath();
          c.arc(sx, sy - S * 0.12 * k, S * 0.13 * k, Math.PI, 0);
          c.stroke();
        });
      else if (kind2 === 1) {
        box3(
          c,
          sx - S * 0.05 * k,
          sy - S * 0.05 * k,
          S * 0.1 * k,
          S * 0.1 * k,
          S * 0.06,
          S * 0.1 * k,
          '#f5c518',
          '#d9a400',
          0
        );
        box3(
          c,
          sx - S * 0.03 * k,
          sy - S * 0.06 * k,
          S * 0.07 * k,
          S * 0.07 * k,
          S * 0.06 + S * 0.1 * k,
          S * 0.08 * k,
          '#3d8bfd',
          '#2a6cd0',
          0
        );
      } else if (kind2 === 2)
        withBB(c, sx, sy, () => {
          Ci(c, sx, sy - S * 0.16 * k, S * 0.09 * k, '#e8c35a');
          Ci(c, sx - S * 0.03 * k, sy - S * 0.19 * k, S * 0.03 * k, '#fff3c4');
        });
      else
        withBB(c, sx, sy, () => {
          Rc(c, sx - S * 0.025 * k, sy - S * 0.24 * k, S * 0.05 * k, S * 0.14 * k, '#6f7780');
          Ci(c, sx, sy - S * 0.27 * k, S * 0.035 * k, '#6f7780');
          Rc(c, sx + S * 0.02 * k, sy - S * 0.24 * k, S * 0.06 * k, S * 0.02 * k, '#6f7780');
        });
    });
  };
  if (theme === -1 || theme === 0) {
    fountain();
    sculpt(0);
  } else if (theme === 1) {
    sculpt(1);
    const fo = take(S * 0.3);
    if (fo) {
      const [fx, fy] = fo;
      for (let k = 0; k < 4; k++) {
        const px = fx + ((k % 2) - 0.5) * S * 0.36,
          py = fy + ((k >> 1) - 0.5) * S * 0.36;
        add(px, py, () =>
          box3(c, px - S * 0.05, py - S * 0.03, S * 0.1, S * 0.06, 0, S * 0.04, '#a0703f', '#7d5530', 0)
        );
      }
    }
  } else if (theme === 2) {
    const po = take(S * 0.42);
    if (po) {
      const [px, py] = po,
        pw = S * 0.8,
        pd = S * 0.3;
      Rc(c, px - pw / 2 - S * 0.04, py - pd / 2 - S * 0.04, pw + S * 0.08, pd + S * 0.08, '#cfc8ba');
      Rc(c, px - pw / 2, py - pd / 2, pw, pd, '#4fa8de');
      for (let k = 0; k < 5; k++) {
        const jx = px - pw * 0.4 + k * pw * 0.2;
        add(jx, py, () =>
          withBB(c, jx, py, () => {
            const hj = S * (0.08 + 0.05 * Math.abs(Math.sin(t * 2 + k)));
            c.globalAlpha = 0.8;
            Rc(c, jx - S * 0.01, py - hj, S * 0.02, hj, '#d8f0ff');
            c.globalAlpha = 1;
          })
        );
      }
      setM(c, GM);
      c.fillStyle = 'rgba(255,255,255,.35)';
      for (let k = 0; k < 3; k++)
        c.fillRect(
          px - pw * 0.4 + ((t * 0.1 + k * 0.33) % 1) * pw * 0.7,
          py - pd * 0.2 + k * pd * 0.15,
          pw * 0.12,
          S * 0.012
        );
      CURM = null;
    }
    fountain();
  } else if (theme === 3) {
    const am = take(S * 0.42);
    if (am) {
      const [ax2, ay2] = am;
      setM(c, GM);
      for (let k = 0; k < 4; k++) {
        c.strokeStyle = k % 2 ? '#cfc8ba' : '#bdb6a8';
        c.lineWidth = S * 0.06;
        c.beginPath();
        c.arc(ax2, ay2 - S * 0.1, S * (0.18 + k * 0.07), 0.15 * Math.PI, 0.85 * Math.PI);
        c.stroke();
      }
      CURM = null;
      add(ax2, ay2 - S * 0.2, () =>
        box3(c, ax2 - S * 0.16, ay2 - S * 0.3, S * 0.32, S * 0.14, 0, S * 0.05, '#8a6e5c', '#6b5444', 0)
      );
      for (let k = 0; k < 7; k++) {
        const ang = 0.2 * Math.PI + k * 0.09 * Math.PI,
          rr = S * (0.22 + (k % 3) * 0.07),
          px = ax2 + Math.cos(ang) * rr,
          py = ay2 - S * 0.1 + Math.sin(ang) * rr;
        add(px, py, () =>
          withBB(c, px, py, () => {
            Ci(c, px, py - S * 0.04, S * 0.022, CONT[(a + k) % 8]);
            Ci(c, px, py - S * 0.075, S * 0.016, '#f3c79a');
          })
        );
      }
      const pr = ax2 + Math.sin(t * 1.5) * S * 0.08;
      add(ax2, ay2 - S * 0.25, () =>
        withBB(c, pr, ay2 - S * 0.25, () => {
          Rc(c, pr - S * 0.015, ay2 - S * 0.25 - S * 0.17, S * 0.03, S * 0.06, '#e5484d');
          Ci(c, pr, ay2 - S * 0.25 - S * 0.19, S * 0.017, '#f3c79a');
        })
      );
    }
  } else {
    const mk = take(S * 0.35);
    if (mk) {
      const [mx, my] = mk;
      for (let k = 0; k < 4; k++) {
        const px = mx + ((k % 2) - 0.5) * S * 0.34,
          py = my + ((k >> 1) - 0.5) * S * 0.3,
          col = SHOPA[(hh(a, k + 150) * SHOPA.length) | 0];
        add(px, py, () => {
          box3(c, px - S * 0.08, py - S * 0.05, S * 0.16, S * 0.1, 0, S * 0.07, '#e8dcc0', '#b48a52', 0);
          withBB(c, px, py, () => {
            c.fillStyle = col;
            c.beginPath();
            c.moveTo(px - S * 0.12, py - S * 0.13);
            c.lineTo(px, py - S * 0.2);
            c.lineTo(px + S * 0.12, py - S * 0.13);
            c.fill();
            Rc(c, px - S * 0.12, py - S * 0.13, S * 0.24, S * 0.02, '#fff');
          });
        });
      }
    }
    sculpt(0);
  }
  // trees, benches and flower planters on the lawns
  const com = zt[a] === 2;
  for (let k = 0; k < pts.length; k++) {
    const p = take(S * 0.16);
    if (!p) break;
    const r = hh(p[0] + p[1], 75),
      [px, py] = p;
    if (com) {
      if (r < 0.32)
        add(px, py, () =>
          treeAt(c, px, py, S * (0.06 + hh(px, 76) * 0.03), hh(py, 77) < 0.5 ? 2 : hh(py, 78) < 0.5 ? 0 : 3)
        );
      else if (r < 0.62)
        add(px, py, () => {
          shrub(
            c,
            px,
            py,
            S * 0.05,
            hh(px, 79) < 0.4 ? ['#ff8fa3', '#f5c518', '#c38bff'][(hh(py, 80) * 3) | 0] : 0
          );
          if (hh(px, 81) < 0.5) shrub(c, px + S * 0.1, py + S * 0.03, S * 0.04);
        });
      else if (r < 0.72)
        add(px, py, () =>
          box3(c, px - S * 0.1, py - S * 0.03, S * 0.2, S * 0.06, 0, S * 0.05, '#a0703f', '#7d5530', 0)
        );
      else if (r < 0.82)
        add(px, py, () =>
          withBB(c, px, py, () => {
            Rc(c, px - S * 0.008, py - S * 0.22, S * 0.016, S * 0.22, '#4a5560');
            Ci(c, px, py - S * 0.23, S * 0.025, '#fff3b0');
          })
        );
      else
        add(px, py, () => {
          box3(c, px - S * 0.07, py - S * 0.07, S * 0.14, S * 0.14, 0, S * 0.05, '#c9b79a', '#a8977b', 0);
          treeAt(c, px, py, S * 0.05, 2);
        });
      continue;
    }
    if (r < 0.6) add(px, py, () => treeAt(c, px, py, S * (0.1 + hh(px, 76) * 0.05)));
    else if (r < 0.75)
      add(px, py, () =>
        box3(c, px - S * 0.1, py - S * 0.03, S * 0.2, S * 0.06, 0, S * 0.05, '#a0703f', '#7d5530', 0)
      );
    else if (r < 0.88)
      add(px, py, () => {
        box3(c, px - S * 0.08, py - S * 0.08, S * 0.16, S * 0.16, 0, S * 0.06, '#c9b79a', '#a8977b', 0);
        withBB(c, px, py, () => {
          for (let q = 0; q < 3; q++)
            Ci(c, px + (q - 1) * S * 0.05, py - S * 0.08, S * 0.035, ['#ff8fa3', '#f5c518', '#c38bff'][q]);
        });
      });
  }
  if (com)
    for (let k = 0; k < Math.round((W / S) * 3); k++) {
      const px = x + S * 0.2 + k * S * 0.33,
        py = y + H * 0.5 + S * 0.12;
      if (free(px, py, S * 0.05)) add(px, py, () => shrub(c, px, py, S * 0.035));
    }
  // the towers themselves
  const brick = ['#c9785a', '#d9b48f', '#9fb0c2', '#e3d6c4', '#b9a0c9', '#a8c29a', '#d6a2a2'][
    (hh(a, 77) * 7) | 0
  ];
  fp.forEach(([bx, by, bw, bd, m], k) =>
    add(bx + bw / 2, by + bd / 2, () => {
      capLot(area, S);
      const th = tallK(hb * m, S) * (0.9 + hh(a, 60 + k) * 0.25);
      if (z === 2) drawOfficeTower(c, bx, by, bw, bd, th, a * 13 + k * 5, l, t);
      else drawApartment(c, bx, by, bw, bd, th, a * 13 + k * 5, l, t);
    })
  );
  // people strolling along the paths
  for (let k = 0; k < Math.min(6, 2 + area / 3); k++) {
    const alongX = k % 2 === 0,
      u = (t * 0.04 * (k % 3 === 0 ? -1 : 1) + hh(a, 80 + k)) % 1,
      uu = u < 0 ? u + 1 : u,
      px = alongX ? x + S * 0.1 + uu * (W - S * 0.2) : x + W * 0.5 + (k % 4 < 2 ? -1 : 1) * S * 0.04,
      py = alongX ? y + H * 0.5 + (k % 4 < 2 ? -1 : 1) * S * 0.04 : y + S * 0.1 + uu * (H - S * 0.2);
    add(px, py, () =>
      withBB(c, px, py, () => {
        const r = S * 0.04,
          bob = Math.abs(Math.sin(t * 5 + k)) * r * 0.3;
        Rc(
          c,
          px - r * 0.5,
          py - r * 2.2 - bob,
          r,
          r * 1.5,
          ['#e5484d', '#3d8bfd', '#3fb85c', '#7a5cd6', '#e8a91c', '#14a3a3'][(a + k) % 6]
        );
        Ci(c, px, py - r * 2.6 - bob, r * 0.45, '#f3c79a');
      })
    );
  }
  items.sort((u, v) => u[0] - v[0]);
  for (const [, fn] of items) fn();
  buildingTint = null;
}
