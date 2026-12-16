// construction site: fenced dirt lot, a frame rising floor by floor, crane, cement truck and workers
function seg(c, a, b, col, w) {
  setM(c, SCR);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(a[0], a[1]);
  c.lineTo(b[0], b[1]);
  c.stroke();
}
function site(c, a, x, y, S, t) {
  const w = lw[a],
    h = lh[a],
    W = w * S,
    H = h * S,
    ar = w * h,
    z = zt[a],
    dn = den[a],
    tot = consTot(a),
    p = clamp(1 - cons[a] / tot, 0, 1),
    sd = hh(a, 7);
  const big = dn || ar >= 4;
  // ground: dirt, tyre tracks, fence
  lotSurface(c, x + S * 0.04, y + S * 0.04, W - S * 0.08, H - S * 0.08, '#c9a46e');
  Rc(c, x + W * 0.15, y + H * 0.55, W * 0.5, H * 0.3, '#b48c57');
  const fz = S * 0.07;
  for (const [fx, fy, fw, fd] of [
    [x + S * 0.03, y + S * 0.03, W - S * 0.06, S * 0.025],
    [x + S * 0.03, y + H - S * 0.055, W - S * 0.06, S * 0.025],
    [x + S * 0.03, y + S * 0.03, S * 0.025, H - S * 0.06],
    [x + W - S * 0.055, y + S * 0.03, S * 0.025, H - S * 0.06],
  ])
    box3(c, fx, fy, fw, fd, 0, fz, '#ff8a3d', '#f26b1d', 0);
  // building footprint and final height
  const bx = x + W * 0.2,
    by = y + H * 0.18,
    bw = W * 0.6,
    bd = H * 0.55,
    lvT = Math.max(1, lv[a]);
  const Hf = S * (dn ? 0.45 + 0.35 * lvT : 0.24 + 0.07 * lvT) * (1 + Math.sqrt(ar) * 0.3),
    fl = Math.max(2, Math.round(Hf / (S * 0.13))),
    fh = Hf / fl;
  const parts = [];
  const add = (px, py, fn) => parts.push([GM[1] * px + GM[3] * py, fn]);
  add(bx + bw / 2, by + bd / 2, () => {
    buildingTint = null;
    box3(c, bx - S * 0.03, by - S * 0.03, bw + S * 0.06, bd + S * 0.06, 0, S * 0.04, '#bdb8ae', '#9e998f', 0); // foundation slab
    const built = Math.floor(p * 1.15 * fl),
      hb = built * fh;
    buildingTint = ZTN[z];
    if (built > 0) box3(c, bx, by, bw, bd, S * 0.04, hb, '#cfc9bd', '#b5ad9c', 1); // finished floors wrapped in zone-coloured safety netting
    buildingTint = null;
    const top = S * 0.04 + hb,
      cz = top + fh * Math.min(1, ((p * 1.15 * fl) % 1) + 0.3);
    if (built < fl) {
      for (const [cx2, cy2] of [
        [bx, by],
        [bx + bw, by],
        [bx, by + bd],
        [bx + bw, by + bd],
      ])
        seg(c, P(cx2, cy2, top), P(cx2, cy2, cz), '#8a8580', Math.max(1, S * 0.04)); // steel columns
      seg(c, P(bx, by + bd, cz), P(bx + bw, by + bd, cz), '#8a8580', Math.max(1, S * 0.03));
      seg(c, P(bx + bw, by, cz), P(bx + bw, by + bd, cz), '#8a8580', Math.max(1, S * 0.03));
    }
    // scaffolding on the front faces
    const sh2 = Math.max(top, S * 0.1),
      o = S * 0.05;
    for (let k = 0; k <= 3; k++) {
      const u = k / 3;
      seg(
        c,
        P(bx - o + u * (bw + 2 * o), by + bd + o, 0),
        P(bx - o + u * (bw + 2 * o), by + bd + o, sh2),
        '#d9a03a',
        Math.max(0.7, S * 0.018)
      );
      seg(
        c,
        P(bx + bw + o, by - o + u * (bd + 2 * o), 0),
        P(bx + bw + o, by - o + u * (bd + 2 * o), sh2),
        '#d9a03a',
        Math.max(0.7, S * 0.018)
      );
    }
    for (let zz = fh; zz <= sh2 + 0.01; zz += fh) {
      seg(
        c,
        P(bx - o, by + bd + o, zz),
        P(bx + bw + o, by + bd + o, zz),
        '#d9a03a',
        Math.max(0.7, S * 0.018)
      );
      seg(
        c,
        P(bx + bw + o, by - o, zz),
        P(bx + bw + o, by + bd + o, zz),
        '#d9a03a',
        Math.max(0.7, S * 0.018)
      );
    }
  });
  // materials: lumber stack and pipes
  add(x + W * 0.12, y + H * 0.86, () => {
    box3(c, x + W * 0.06, y + H * 0.8, S * 0.2, S * 0.1, 0, S * 0.05, '#d8b47a', '#b48a52', 1);
    box3(c, x + W * 0.08, y + H * 0.82, S * 0.16, S * 0.07, S * 0.05, S * 0.04, '#e2c08a', '#b48a52', 0);
  });
  // cement mixer truck rolling slowly back and forth along the front
  const tr = (Math.sin(t * 0.35 + sd * 6) * 0.5 + 0.5) * (W - S * 0.75) + S * 0.12,
    ty = y + H - S * 0.3;
  add(x + tr + S * 0.25, ty + S * 0.1, () => {
    box3(c, x + tr, ty, S * 0.48, S * 0.17, S * 0.03, S * 0.05, '#666a70', '#4d5157', 1);
    box3(c, x + tr + S * 0.36, ty, S * 0.13, S * 0.17, S * 0.08, S * 0.11, '#ffffff', '#e4e7ec', 0);
    const dc = P(x + tr + S * 0.17, ty + S * 0.085, S * 0.16);
    scr(c, () => {
      const r = S * 0.1;
      c.save();
      c.translate(dc[0], dc[1]);
      c.fillStyle = '#f08a24';
      c.beginPath();
      c.ellipse(0, 0, r * 1.5, r, 0, 0, 7);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = Math.max(1, r * 0.25);
      const ph = (t * 3) % 1;
      for (const k of [0, 0.5]) {
        const u = ((ph + k) % 1) * 2 - 1;
        c.beginPath();
        c.moveTo(u * r * 1.4, -r * 0.92 * Math.sqrt(1 - u * u * 0.5));
        c.lineTo(u * r * 1.4, r * 0.92 * Math.sqrt(1 - u * u * 0.5));
        c.stroke();
      }
      c.restore();
    });
  });
  // workers in hard hats
  for (let k = 0; k < Math.min(4, 1 + ar); k++) {
    const wx = x + W * (0.15 + hh(a, 30 + k) * 0.7),
      wy = y + H * (0.78 + hh(a, 40 + k) * 0.1) + Math.sin(t * 0.8 + k * 2) * S * 0.04;
    add(wx, wy, () => {
      const q = P(wx, wy);
      scr(c, () => {
        const r = S * 0.05,
          bob = Math.abs(Math.sin(t * 4 + k)) * r * 0.4;
        c.fillStyle = '#2f6fd6';
        c.fillRect(q[0] - r * 0.5, q[1] - r * 2 - bob, r, r * 1.4);
        c.fillStyle = '#f3c79a';
        c.fillRect(q[0] - r * 0.4, q[1] - r * 2.8 - bob, r * 0.8, r * 0.8);
        c.fillStyle = '#ffd21f';
        c.fillRect(q[0] - r * 0.55, q[1] - r * 3.1 - bob, r * 1.1, r * 0.4);
      });
    });
  }
  // tower crane for bigger jobs
  if (big) {
    const mx = x + W * 0.88,
      my = y + S * 0.14,
      mh = Hf + S * (0.7 + ar * 0.04),
      ms = S * 0.07;
    add(mx, my, () => {
      box3(c, mx - ms / 2, my - ms / 2, ms, ms, 0, mh, '#f2b705', '#e0a400', 1);
      for (let zz = ms; zz < mh; zz += ms * 1.6)
        seg(
          c,
          P(mx - ms / 2, my + ms / 2, zz),
          P(mx + ms / 2, my + ms / 2, zz + ms * 0.8),
          '#b07c00',
          Math.max(0.6, S * 0.012)
        ); // lattice
      const ang = t * 0.25 + sd * 6,
        co = Math.cos(ang),
        si = Math.sin(ang),
        L = Math.max(W, H) * 0.75 + S * 0.3,
        top = P(mx, my, mh);
      const tip = P(mx + co * L, my + si * L, mh),
        back = P(mx - co * L * 0.3, my - si * L * 0.3, mh);
      box3(c, mx - ms * 0.7, my - ms * 0.7, ms * 1.4, ms * 1.4, mh, ms * 0.9, '#ffe08a', '#f2b705', 0); // operator cab
      seg(c, back, tip, '#f2b705', Math.max(1.2, S * 0.045));
      seg(c, P(mx, my, mh + S * 0.25), tip, '#b07c00', Math.max(0.6, S * 0.015));
      seg(c, P(mx, my, mh + S * 0.25), back, '#b07c00', Math.max(0.6, S * 0.015));
      const cw = P(mx - co * L * 0.28, my - si * L * 0.28, mh);
      scr(c, () => {
        c.fillStyle = '#8f8a84';
        c.fillRect(cw[0] - S * 0.06, cw[1] - S * 0.02, S * 0.12, S * 0.08);
      });
      const d = L * (0.45 + 0.3 * Math.sin(t * 0.6 + sd * 3)),
        hz = mh * (0.45 + 0.25 * Math.sin(t * 0.9 + sd)),
        hx = mx + co * d,
        hy = my + si * d,
        tr2 = P(hx, hy, mh),
        hk = P(hx, hy, hz);
      seg(c, tr2, hk, '#333', Math.max(0.6, S * 0.012));
      scr(c, () => {
        c.fillStyle = '#8a5a2b';
        c.fillRect(hk[0] - S * 0.1, hk[1], S * 0.2, S * 0.06);
      });
    });
  } else
    add(x + W * 0.85, y + H * 0.25, () => {
      const q = P(x + W * 0.85, y + H * 0.25);
      scr(c, () => {
        c.fillStyle = '#c8c2b5';
        c.beginPath();
        c.moveTo(q[0] - S * 0.12, q[1]);
        c.lineTo(q[0], q[1] - S * 0.12);
        c.lineTo(q[0] + S * 0.12, q[1]);
        c.fill();
      });
    }); // gravel heap
  parts.sort((u, v) => u[0] - v[0]);
  for (const [, fn] of parts) fn();
  buildingTint = null;
}
// little animated extras
function dog(c, x, y, r, t, dir) {
  withBB(c, x, y + r * 0.5, () => drawDogSprite(c, x, y, r, t, dir));
}
function drawDogSprite(c, x, y, r, t, dir) {
  const run = Math.sin(t * 14) * r * 0.25;
  c.fillStyle = 'rgba(0,0,0,.18)';
  c.fillRect(x - r * 0.9, y + r * 0.45, r * 1.8, r * 0.25);
  c.strokeStyle = '#6b4423';
  c.lineWidth = Math.max(1, r * 0.22);
  c.beginPath();
  c.moveTo(x - dir * r * 0.7, y - r * 0.1);
  c.lineTo(x - dir * r * 1.2, y - r * 0.6 + Math.sin(t * 18) * r * 0.25);
  c.stroke(); // wagging tail
  Rc(c, x - r * 0.55 + run * 0.4, y, r * 0.2, r * 0.5, '#6b4423');
  Rc(c, x + r * 0.35 - run * 0.4, y, r * 0.2, r * 0.5, '#6b4423'); // legs
  c.fillStyle = '#a0662d';
  c.beginPath();
  c.ellipse(x, y - r * 0.05, r * 0.8, r * 0.38, 0, 0, 7);
  c.fill();
  Ci(c, x + dir * r * 0.75, y - r * 0.45, r * 0.36, '#a0662d');
  Ci(c, x + dir * r * 0.62, y - r * 0.62, r * 0.16, '#6b4423');
  Ci(c, x + dir * r * 1.05, y - r * 0.4, r * 0.08, '#222');
}
function miniCar(c, x, y, w, h, col, vert) {
  RR(c, x, y, w, h, Math.min(w, h) * 0.3, col);
  const g = '#bfe0ff';
  if (vert) {
    Rc(c, x + w * 0.15, y + h * 0.22, w * 0.7, h * 0.18, g);
    Rc(c, x + w * 0.15, y + h * 0.62, w * 0.7, h * 0.12, g);
  } else {
    Rc(c, x + w * 0.6, y + h * 0.15, w * 0.18, h * 0.7, g);
    Rc(c, x + w * 0.22, y + h * 0.15, w * 0.12, h * 0.7, g);
  }
}
function paneTrim(c, x, y, w, h) {
  if (w < 5 || h < 4 || FLATV) return;
  const old = c.fillStyle;
  c.fillStyle = 'rgba(21,43,66,.42)';
  c.fillRect(x, y, w, 0.85);
  if (w >= 8) c.fillRect(x + w * 0.5 - 0.45, y, 0.9, h);
  c.fillStyle = 'rgba(255,255,248,.63)';
  c.fillRect(x, y + 1, w * 0.12, h - 1);
  if (h >= 8) c.fillRect(x, y + h * 0.35, w, 0.7);
  c.fillStyle = old;
}
function wins(c, x, y, w, h, cols, rows) {
  const gw = w / cols,
    gh = h / rows;
  for (const m of auto(x + w / 2, y + h / 2)) {
    setM(c, m);
    c.fillStyle = '#8fc3e8';
    for (let r = 0; r < rows; r++)
      for (let k = 0; k < cols; k++) {
        const a = x + k * gw + gw * 0.18,
          b = y + r * gh + gh * 0.2,
          ww = gw * 0.64,
          hh2 = gh * 0.6;
        c.fillRect(a, b, ww, hh2);
        if (S >= FINE_ZOOM) paneTrim(c, a, b, ww, hh2);
        if (LIT && hh(a * 7 + b + m[4]) > 0.3) LIT.push([m, a, b, ww, hh2]);
      }
    if (S >= 18) {
      const st = hh(x * 2.3 + y * 1.7, 650);
      if (st > 0.55) {
        c.fillStyle = ['#2f6b4a', '#2f4f8a', '#7a3b2e', '#4a4f58', '#8a6a2a'][((st * 97) | 0) % 5];
        for (let r = 0; r < rows; r++)
          for (let k = 0; k < cols; k++) {
            const a = x + k * gw,
              b = y + r * gh + gh * 0.2;
            c.fillRect(a + gw * 0.07, b, gw * 0.1, gh * 0.6);
            c.fillRect(a + gw * 0.83, b, gw * 0.1, gh * 0.6);
          }
      } else if (st < 0.3) {
        for (let r = 0; r < rows; r++)
          for (let k = 0; k < cols; k++) {
            const a = x + k * gw + gw * 0.16,
              b = y + r * gh + gh * 0.8;
            c.fillStyle = '#8a5a3c';
            c.fillRect(a, b, gw * 0.68, gh * 0.09);
            for (let f = 0; f < 4; f++) {
              c.fillStyle = ['#e5484d', '#ff8fd0', '#f5c518', '#ffffff'][(f + r + k) % 4];
              c.fillRect(a + gw * (0.06 + f * 0.16), b - gh * 0.05, gw * 0.08, gh * 0.06);
            }
          }
      }
    }
    if (S > 9) {
      c.fillStyle = 'rgba(255,255,255,.6)';
      for (let r = 0; r < rows; r++)
        for (let k = 0; k < cols; k++)
          c.fillRect(x + k * gw + gw * 0.14, y + r * gh + gh * 0.8, gw * 0.72, gh * 0.07);
      c.fillStyle = 'rgba(255,255,255,.28)';
      for (let r = 0; r < rows; r++)
        for (let k = 0; k < cols; k++)
          c.fillRect(x + k * gw + gw * 0.18, y + r * gh + gh * 0.2, gw * 0.22, gh * 0.6);
      c.fillStyle = '#8fc3e8';
    }
  }
}
function smoke(c, x, y, S, t, col, big = 1) {
  for (let k = 0; k < 3; k++) {
    const p = (t * 0.5 + k / 3) % 1;
    c.globalAlpha = (1 - p) * 0.55;
    Ci(c, x + p * S * 0.4 * big, y - p * S * 0.8 * big, S * (0.08 + p * 0.14) * big, col);
  }
  c.globalAlpha = 1;
}
