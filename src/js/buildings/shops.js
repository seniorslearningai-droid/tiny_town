// shops: storefront, cafe, gas station, diner, corner store, fast food, twin shops, market
function shop(c, x, y, S, i, l, t) {
  const sty = (hh(i, 90) * 33) | 0;
  if (sty >= 25) {
    drawShopStyles25To32(c, x, y, S, i, l, t, sty);
    return;
  }
  if (sty >= 8) {
    drawShopStyles8To24(c, x, y, S, i, l, t, sty);
    return;
  }
  const hf = l === 2 ? 1.5 : 1,
    sw = SHOPW[(hh(i, 61) * SHOPW.length) | 0],
    sw2 = SHOPW[(hh(i, 63) * SHOPW.length) | 0],
    aw = SHOPA[(hh(i, 62) * SHOPA.length) | 0],
    aw2 = SHOPA[(hh(i, 64) * SHOPA.length) | 0],
    rf = SHOPR[(hh(i, 65) * SHOPR.length) | 0];
  Rc(c, x + S * 0.03, y + S * 0.03, S * 0.94, S * 0.94, '#e4e0d6');
  const upper = (bx, by, bw, bd, h) => {
    if (l === 2)
      wins(
        c,
        bx + bw * 0.08,
        by + bd - h + h * 0.08,
        bw * 0.84,
        h * 0.3,
        Math.max(2, Math.round((bw / S) * 4)),
        1
      );
  };
  const front = (bx, by, bw, bd, h, col) => {
    block(c, bx, by, bw, bd, h, rf, sw);
    wins(c, bx + bw * 0.1, by + bd - h * 0.55, bw * 0.8, h * 0.3, Math.max(2, Math.round((bw / S) * 4)), 1);
    awn(c, bx, by + bd - h * 0.68, bw, S * 0.07, col || aw);
    upper(bx, by, bw, bd, h);
  };
  const pl = (px, py, col) =>
    withBB(c, px, py, () => {
      Rc(c, px - S * 0.04, py - S * 0.05, S * 0.08, S * 0.05, '#b48a52');
      Ci(c, px, py - S * 0.07, S * 0.04, col);
    });
  if (sty === 1) {
    front(x + S * 0.1, y + S * 0.2, S * 0.7, S * 0.36, S * 0.24 * hf);
    for (let k = 0; k < 3; k++) {
      const ux = x + S * (0.2 + k * 0.27),
        uy = y + S * 0.78;
      withBB(c, ux, uy, () => {
        Rc(c, ux - S * 0.006, uy - S * 0.16, S * 0.012, S * 0.16, '#666');
        c.fillStyle = [aw, '#fff', aw2][k];
        c.beginPath();
        c.moveTo(ux - S * 0.11, uy - S * 0.13);
        c.lineTo(ux, uy - S * 0.2);
        c.lineTo(ux + S * 0.11, uy - S * 0.13);
        c.fill();
        Rc(c, ux - S * 0.06, uy - S * 0.06, S * 0.12, S * 0.02, '#fff');
      });
    }
  } else if (sty === 2) {
    const D = createDrawQueue();
    D.add(x + S * 0.74, y + S * 0.25, () => {
      block(c, x + S * 0.55, y + S * 0.1, S * 0.38, S * 0.3, S * 0.2 * hf, rf, sw);
      wins(c, x + S * 0.6, y + S * 0.4 - S * 0.15, S * 0.28, S * 0.08, 2, 1);
    });
    const cz = S * 0.24;
    for (const [px, py] of [
      [0.15, 0.5],
      [0.6, 0.5],
      [0.15, 0.85],
      [0.6, 0.85],
    ])
      D.add(x + S * px, y + S * py, () =>
        seg(c, P(x + S * px, y + S * py, 0), P(x + S * px, y + S * py, cz), '#dcdcdc', Math.max(1, S * 0.025))
      );
    for (const px of [0.28, 0.47])
      D.add(x + S * px, y + S * 0.68, () =>
        box3(c, x + S * px, y + S * 0.62, S * 0.06, S * 0.1, 0, S * 0.1, aw, '#f2f2f2', 0)
      );
    D.add(x + S * 0.36, y + S * 0.8, () =>
      miniCar(c, x + S * 0.3, y + S * 0.74, S * 0.14, S * 0.24, CONT[i % 8], 1)
    );
    D.run();
    box3(c, x + S * 0.1, y + S * 0.44, S * 0.56, S * 0.46, cz, S * 0.05, '#ffffff', aw, 0);
    const sx = x + S * 0.9,
      sy = y + S * 0.9;
    withBB(c, sx, sy, () => {
      Rc(c, sx - S * 0.01, sy - S * 0.4, S * 0.02, S * 0.4, '#888');
      Rc(c, sx - S * 0.07, sy - S * 0.5, S * 0.14, S * 0.12, aw);
      Rc(c, sx - S * 0.05, sy - S * 0.46, S * 0.1, S * 0.05, '#fff');
    });
  } else if (sty === 3) {
    const h = S * 0.22 * hf;
    block(c, x + S * 0.08, y + S * 0.22, S * 0.84, S * 0.34, h, rf, sw);
    Rc(c, x + S * 0.08, y + S * 0.56 - h * 0.5, S * 0.84, S * 0.035, '#dfe6ec');
    wins(c, x + S * 0.12, y + S * 0.56 - h * 0.85, S * 0.76, h * 0.3, 6, 1);
    upper(x + S * 0.08, y + S * 0.22, S * 0.84, S * 0.34, h);
    Rc(c, x + S * 0.3, y + S * 0.22 - h - S * 0.14, S * 0.4, S * 0.12, aw);
    Rc(c, x + S * 0.33, y + S * 0.22 - h - S * 0.12, S * 0.34, S * 0.04, '#fff');
    for (let k = 0; k < 2; k++)
      miniCar(c, x + S * (0.18 + k * 0.4), y + S * 0.7, S * 0.24, S * 0.13, CONT[(i + k) % 8], 0);
  } else if (sty === 4) {
    const h = S * 0.3 * hf;
    front(x + S * 0.15, y + S * 0.3, S * 0.7, S * 0.42, h);
    Rc(c, x + S * 0.22, y + S * 0.3 - h - S * 0.26, S * 0.56, S * 0.2, aw2);
    Rc(c, x + S * 0.26, y + S * 0.3 - h - S * 0.22, S * 0.48, S * 0.06, '#fff');
    pl(x + S * 0.1, y + S * 0.86, '#ff8fa3');
    pl(x + S * 0.9, y + S * 0.86, '#f5c518');
  } else if (sty === 5) {
    Rc(c, x + S * 0.05, y + S * 0.05, S * 0.12, S * 0.9, '#b9bcc0');
    const h = S * 0.24 * hf;
    block(c, x + S * 0.25, y + S * 0.35, S * 0.5, S * 0.36, h, aw, sw);
    wins(c, x + S * 0.3, y + S * 0.71 - h * 0.6, S * 0.4, h * 0.35, 3, 1);
    upper(x + S * 0.25, y + S * 0.35, S * 0.5, S * 0.36, h);
    const sx = x + S * 0.86,
      sy = y + S * 0.86;
    withBB(c, sx, sy, () => {
      Rc(c, sx - S * 0.012, sy - S * 0.5, S * 0.024, S * 0.5, '#888');
      Ci(c, sx, sy - S * 0.56, S * 0.1, aw);
      Ci(c, sx, sy - S * 0.56, S * 0.06, '#fff3b0');
    });
    miniCar(
      c,
      x + S * 0.07,
      y + S * 0.3 + ((t * 0.15 + hh(i, 3)) % 1) * S * 0.5,
      S * 0.08,
      S * 0.14,
      CONT[(i + 3) % 8],
      1
    );
  } else if (sty === 6) {
    for (const [a, col, ac] of [
      [0.05, sw, aw],
      [0.52, sw2, aw2],
    ]) {
      const h = S * (0.34 + hh(i + a, 5) * 0.1) * hf;
      block(c, x + S * a, y + S * 0.42, S * 0.43, S * 0.4, h, rf, col);
      wins(c, x + S * a + S * 0.04, y + S * 0.82 - h * 0.85, S * 0.35, h * 0.35, 2, 2);
      awn(c, x + S * a, y + S * 0.82 - h * 0.3, S * 0.43, S * 0.06, ac);
    }
  } else if (sty === 7) {
    front(x + S * 0.12, y + S * 0.22, S * 0.76, S * 0.36, S * 0.25 * hf);
    for (let k = 0; k < 5; k++)
      RR(
        c,
        x + S * (0.16 + k * 0.14),
        y + S * 0.64,
        S * 0.1,
        S * 0.08,
        1,
        ['#e5484d', '#f5c518', '#3fb85c', '#ff8f3d', '#7a5cd6'][k]
      );
    pl(x + S * 0.12, y + S * 0.88, '#3fa860');
    pl(x + S * 0.88, y + S * 0.88, '#ff8fa3');
  } else {
    front(x + S * 0.12, y + S * 0.45, S * 0.76, S * 0.4, S * 0.26 * hf);
    withBB(c, x + S * 0.5, y + S * 0.92, () => {
      Rc(c, x + S * 0.38, y + S * 0.9, S * 0.24, S * 0.03, '#a0703f');
    });
  }
}
// big light commercial lots: plaza mall, cinema, car dealership
function shopLot(c, a, x, y, W, H, S, t) {
  drawShopLotStructure(c, a, x, y, W, H, S, t);
  zmore(c, 'shop', x + W - S, y + H - S, S, a, t, lv[a]);
}
function drawShopLotStructure(c, a, x, y, W, H, S, t) {
  const sty = (hh(a, 94) * 5) | 0;
  if (sty >= 3) {
    drawShopLotStyles3To4(c, a, x, y, W, H, S, t, sty);
    return;
  }
  const l = lv[a],
    sw = SHOPW[(hh(a, 61) * SHOPW.length) | 0],
    aw = SHOPA[(hh(a, 62) * SHOPA.length) | 0],
    aw2 = SHOPA[(hh(a, 64) * SHOPA.length) | 0],
    rf = SHOPR[(hh(a, 65) * SHOPR.length) | 0];
  Rc(c, x + S * 0.03, y + S * 0.03, W - S * 0.06, H - S * 0.06, '#d9d2c3');
  if (sty === 0) {
    const n = Math.max(2, Math.round((W / S) * 2)),
      h = S * (0.32 + l * 0.05);
    for (let k = 0; k < n; k++) {
      const bw = (W - S * 0.2) / n,
        bx = x + S * 0.1 + k * bw,
        col = SHOPW[(hh(a, k + 100) * SHOPW.length) | 0],
        ac = SHOPA[(hh(a, k + 110) * SHOPA.length) | 0],
        hk = h * (0.85 + hh(a, k + 120) * 0.35);
      block(c, bx, y + S * 0.1, bw * 0.96, H * 0.4, hk, rf, col);
      wins(c, bx + bw * 0.1, y + S * 0.1 + H * 0.4 - hk * 0.55, bw * 0.76, hk * 0.3, 2, 1);
      awn(c, bx, y + S * 0.1 + H * 0.4 - hk * 0.68, bw * 0.96, S * 0.07, ac);
      BOXES = [];
    }
    const D = createDrawQueue();
    for (let k = 0; k < Math.round((W / S) * 1.5); k++) {
      const px = x + S * 0.3 + k * S * 0.66,
        py = y + H * 0.75;
      D.add(px, py, () => treeAt(c, px, py, S * 0.1));
    }
    for (let k = 0; k < 3; k++) {
      const u = (t * 0.05 + hh(a, k + 130)) % 1,
        px = x + S * 0.1 + u * (W - S * 0.2),
        py = y + H * 0.58 + k * S * 0.06;
      D.add(px, py, () =>
        withBB(c, px, py, () => {
          Rc(c, px - S * 0.02, py - S * 0.09, S * 0.04, S * 0.06, CONT[(a + k) % 8]);
          Ci(c, px, py - S * 0.11, S * 0.018, '#f3c79a');
        })
      );
    }
    D.run();
  } else if (sty === 1) {
    const h = S * (0.5 + l * 0.06);
    block(c, x + W * 0.08, y + H * 0.1, W * 0.84, H * 0.5, h, rf, '#2f2f45');
    Rc(c, x + W * 0.15, y + H * 0.6 - h * 0.75, W * 0.7, h * 0.25, aw);
    for (let k = 0; k < 8; k++)
      if ((((t * 4) | 0) + k) % 2)
        Rc(c, x + W * (0.17 + k * 0.085), y + H * 0.6 - h * 0.79, W * 0.03, S * 0.03, '#fff3b0');
    Rc(c, x + W * 0.35, y + H * 0.6 - h * 0.42, W * 0.3, h * 0.42, '#5a6a7a');
    for (let k = 0; k < Math.round((W / S) * 3); k++)
      miniCar(c, x + W * 0.06 + k * S * 0.33, y + H * 0.8, S * 0.24, S * 0.13, CONT[(a + k) % 8], 0);
  } else {
    const h = S * (0.3 + l * 0.05);
    block(c, x + W * 0.08, y + H * 0.08, W * 0.5, H * 0.36, h, rf, '#dfe9f3');
    wins(c, x + W * 0.1, y + H * 0.44 - h * 0.85, W * 0.46, h * 0.7, 4, 1);
    Rc(c, x + W * 0.62, y + H * 0.08 - S * 0.02, W * 0.3, S * 0.12, aw);
    BOXES = [];
    for (let r = 0; r < Math.max(1, Math.round((H / S) * 1.4)); r++)
      for (let k = 0; k < Math.round((W / S) * 3); k++) {
        const px = x + W * 0.06 + k * S * 0.33,
          py = y + H * 0.55 + r * S * 0.3;
        if (py > y + H - S * 0.2) continue;
        miniCar(c, px, py, S * 0.24, S * 0.13, CONT[(a + k + r * 3) % 8], 0);
      }
    for (let k = 0; k < 6; k++)
      Rc(c, x + W * (0.1 + k * 0.15), y + H * 0.5, S * 0.06, S * 0.02, k % 2 ? aw : aw2);
  }
}
function drawRestaurantBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#d9cfc1');
  const D = createDrawQueue(),
    bx = x + W * 0.12,
    by = y + W * 0.12,
    bw = W * 0.76,
    bd = W * 0.42,
    h = W * 0.3;
  D.add(bx + bw / 2, by + bd / 2, () => {
    box3(c, bx, by, bw, bd, 0, h, '#7b4a3a', '#f6eedd', 1);
    gable(c, bx, by, bw, bd, h, W * 0.1, '#7b4a3a', '#5e382c', '#f6eedd');
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#ffd88a';
      c.fillRect(bx + bw * 0.08, fy - h * 0.6, bw * 0.3, h * 0.35);
      c.fillRect(bx + bw * 0.62, fy - h * 0.6, bw * 0.3, h * 0.35);
      c.fillStyle = '#5b4636';
      c.fillRect(bx + bw * 0.44, fy - h * 0.6, bw * 0.12, h * 0.6);
      for (let k = 0; k < 8; k++) {
        c.fillStyle = k % 2 ? '#fff' : '#e5484d';
        c.fillRect(bx + (bw * k) / 8, fy - h * 0.75, bw / 8, h * 0.12);
      }
    });
    box3(c, bx + bw * 0.75, by + bd * 0.2, W * 0.06, W * 0.06, h, W * 0.18, '#8a5a3c', '#6b4430', 0);
    const q = P(bx + bw * 0.78, by + bd * 0.23, h + W * 0.2);
    scr(c, () => smoke(c, q[0], q[1], S, t, '#e8e8e8', 0.4));
  });
  for (let k = 0; k < 3; k++) {
    const tx = x + W * (0.22 + k * 0.28),
      ty = y + W * 0.76;
    D.add(tx, ty, () => {
      Ci(c, tx, ty, W * 0.05, '#f4f4f4');
      seg(c, P(tx, ty, 0), P(tx, ty, W * 0.2), '#888', Math.max(0.8, S * 0.012));
      const q = P(tx, ty, W * 0.2);
      scr(c, () => {
        c.fillStyle = ['#e5484d', '#3fb85c', '#f5c518'][k];
        c.beginPath();
        c.ellipse(q[0], q[1], W * 0.1, W * 0.04, 0, 0, 7);
        c.fill();
      });
    });
  }
  D.run();
}
