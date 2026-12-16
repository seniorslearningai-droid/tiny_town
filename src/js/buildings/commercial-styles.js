function drawShopStyles25To32(c, x, y, S, i, l, t, sty) {
  const hf = l === 2 ? 1.5 : 1,
    aw = SHOPA[(hh(i, 62) * SHOPA.length) | 0],
    rf = SHOPR[(hh(i, 65) * SHOPR.length) | 0];
  lotSurface(c, x + S * 0.03, y + S * 0.03, S * 0.94, S * 0.94, '#e4e0d6');
  const D = createDrawQueue(),
    bx = x + S * 0.14,
    by = y + S * 0.24,
    bw = S * 0.72,
    bd = S * 0.46,
    h = S * 0.26 * hf,
    front = (fn) => faceDo(c, bx, by, bw, bd, fn),
    fy = by + bd;
  const base = (top, side, glass) => {
    box3(c, bx, by, bw, bd, 0, h, top, tc_(side), 1);
    front(() => {
      c.fillStyle = glass || '#bfe0f5';
      c.fillRect(bx + bw * 0.08, fy - h * 0.6, bw * 0.5, h * 0.45);
      c.fillStyle = '#5b4636';
      c.fillRect(bx + bw * 0.7, fy - h * 0.62, bw * 0.16, h * 0.62);
    });
  };
  const sign = (txt, col, bg) =>
    front(() => {
      c.fillStyle = bg;
      c.fillRect(bx + bw * 0.05, fy - h * 0.95, bw * 0.9, h * 0.22);
      c.fillStyle = col;
      c.font = '700 ' + Math.max(5, h * 0.17) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText(txt, bx + bw / 2, fy - h * 0.79);
    });
  if (sty === 25) {
    D.add(bx + bw / 2, by + bd / 2, () => {
      base(rf, '#f4f6f8');
      sign('PHARMACY', '#fff', '#2f8a3f');
    });
    const px = x + S * 0.88,
      py = y + S * 0.9;
    D.add(px, py, () => {
      seg(c, P(px, py, 0), P(px, py, S * 0.38), '#7d868f', Math.max(0.8, S * 0.012));
      const q = P(px, py, S * 0.42);
      scr(c, () => {
        c.fillStyle = ((t * 2) | 0) % 2 ? '#3fb85c' : '#2f8a3f';
        const u = Math.max(2, S * 0.03);
        c.fillRect(q[0] - u, q[1] - u * 3, u * 2, u * 6);
        c.fillRect(q[0] - u * 3, q[1] - u, u * 6, u * 2);
      });
    });
  } else if (sty === 26) {
    D.add(bx + bw / 2, by + bd / 2, () => {
      base(rf, '#e8c9a0', '#ffe8b8');
      front(() => {
        for (let k = 0; k < 8; k++) {
          c.fillStyle = k % 2 ? '#fff' : '#c96f4a';
          c.fillRect(bx + (bw * k) / 8, fy - h * 0.78, bw / 8, h * 0.14);
        }
        c.fillStyle = '#d9a45a';
        c.beginPath();
        c.ellipse(bx + bw / 2, fy - h * 0.9, bw * 0.14, h * 0.09, 0, 0, 7);
        c.fill();
      });
      box3(c, bx + bw * 0.8, by + bd * 0.2, bw * 0.1, bd * 0.18, h, h * 0.5, '#a0583f', '#8b4a35', 0);
      const q = P(bx + bw * 0.85, by + bd * 0.3, h * 1.55);
      scr(c, () => smoke(c, q[0], q[1], S, t + i, '#f0f0f0', 0.35));
    });
  } else if (sty === 27) {
    D.add(bx + bw / 2, by + bd / 2, () => {
      base(rf, '#bfe3d5');
      sign('PETS', '#fff', '#14a3a3');
      front(() => {
        c.fillStyle = '#64b8ec';
        c.beginPath();
        c.arc(bx + bw * 0.33, fy - h * 0.35, h * 0.14, 0, 7);
        c.fill();
        c.fillStyle = '#ff8a3c';
        const f = Math.sin(t * 2 + i) * h * 0.06;
        c.beginPath();
        c.ellipse(bx + bw * 0.33 + f, fy - h * 0.35, h * 0.05, h * 0.03, 0, 0, 7);
        c.fill();
      });
    });
  } else if (sty === 28) {
    D.add(bx + bw / 2, by + bd / 2, () => {
      box3(c, bx, by, bw, bd, 0, h * 1.2, rf, tc_('#d9d2c4'), 1);
      faceDo(c, bx, by, bw, bd, () => {
        c.fillStyle = '#e8762c';
        c.fillRect(bx, fy - h * 1.2, bw, h * 0.25);
        c.fillStyle = '#fff';
        c.font = '700 ' + Math.max(5, h * 0.18) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('HARDWARE', bx + bw / 2, fy - h * 1.02);
        c.fillStyle = '#5a6a7a';
        c.fillRect(bx + bw * 0.3, fy - h * 0.6, bw * 0.4, h * 0.6);
      });
    });
    for (let k = 0; k < 3; k++) {
      const lx = x + S * (0.1 + k * 0.06),
        ly = y + S * 0.8;
      D.add(lx, ly, () =>
        box3(c, lx, ly, S * 0.05, S * 0.14, 0, S * (0.05 + k * 0.02), '#e0c08a', '#c9a27e', 0)
      );
    }
  } else if (sty === 29) {
    D.add(bx + bw / 2, by + bd / 2, () => {
      base(rf, '#e6f0fa', '#ffffff');
      sign('LAUNDRY', '#3d8bfd', '#ffffff');
      front(() => {
        for (let k = 0; k < 4; k++) {
          const cx = bx + bw * (0.12 + k * 0.15),
            cy = fy - h * 0.35;
          c.fillStyle = '#9aa3ab';
          c.beginPath();
          c.arc(cx, cy, h * 0.1, 0, 7);
          c.fill();
          c.fillStyle = '#64b8ec';
          c.beginPath();
          c.arc(cx, cy, h * 0.07, 0, 7);
          c.fill();
          c.fillStyle = '#fff';
          const a = t * 6 + k;
          c.beginPath();
          c.arc(cx + Math.cos(a) * h * 0.04, cy + Math.sin(a) * h * 0.04, h * 0.02, 0, 7);
          c.fill();
        }
      });
    });
  } else if (sty === 30) {
    D.add(bx + bw / 2, by + bd / 2, () => {
      base(rf, '#f6eedd', '#ffd88a');
      front(() => {
        for (let k = 0; k < 8; k++) {
          c.fillStyle = k % 2 ? '#fff' : '#e5484d';
          c.fillRect(bx + (bw * k) / 8, fy - h * 0.78, bw / 8, h * 0.14);
        }
      });
      const q = P(bx + bw * 0.3, by + bd * 0.5, h + S * 0.12);
      box3(c, bx + bw * 0.75, by + bd * 0.15, bw * 0.12, bd * 0.2, h, h * 0.45, '#a0583f', '#8b4a35', 0);
      cyl(c, bx + bw * 0.3, by + bd * 0.5, bw * 0.14, S * 0.02, '#f5c518', 0, h + S * 0.06);
      scr(c, () => {
        c.fillStyle = '#e5484d';
        for (let k = 0; k < 5; k++) {
          c.beginPath();
          c.arc(
            q[0] + Math.cos(k * 1.3) * S * 0.05,
            q[1] + Math.sin(k * 1.3) * S * 0.025,
            Math.max(1, S * 0.012),
            0,
            7
          );
          c.fill();
        }
      });
    });
    const sx = x + S * 0.82,
      sy = y + S * 0.86,
      dr = Math.sin(t * 0.4 + i) > 0;
    if (dr)
      D.add(sx, sy, () => {
        box3(c, sx, sy, S * 0.04, S * 0.1, S * 0.02, S * 0.05, '#e5484d', '#c0392b', 0);
        box3(c, sx, sy + S * 0.06, S * 0.05, S * 0.05, S * 0.07, S * 0.05, '#ffffff', '#e6e8ea', 0);
      });
  } else if (sty === 31) {
    D.add(bx + bw / 2, by + bd / 2, () => {
      base(rf, '#ffe1b0');
      sign('BIKES', '#222', '#f5c518');
    });
    for (let k = 0; k < 3; k++) {
      const px = x + S * (0.12 + k * 0.12),
        py = y + S * 0.86;
      D.add(px, py, () => zBike(c, px, py, S, ['#e5484d', '#3d8bfd', '#3fb85c'][k]));
    }
  } else {
    const on = ((t * 4) | 0) % 2;
    lotSurface(c, x + S * 0.03, y + S * 0.03, S * 0.94, S * 0.94, '#3a2d52');
    D.add(bx + bw / 2, by + bd / 2, () => {
      box3(c, bx, by, bw, bd, 0, h * 1.15, '#2b2140', tc_('#3a2d52'), 1);
      faceDo(c, bx, by, bw, bd, () => {
        const cols = ['#ff5ac8', '#00e5ff', '#ffe600', '#7cff5a'];
        for (let k = 0; k < 4; k++) {
          c.fillStyle = cols[(k + ((t * 3) | 0)) % 4];
          c.fillRect(bx, fy - h * (0.2 + k * 0.25), bw, Math.max(1, h * 0.04));
        }
        c.fillStyle = on ? '#ff5ac8' : '#00e5ff';
        c.font = '700 ' + Math.max(5, h * 0.2) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('ARCADE', bx + bw / 2, fy - h * 0.9);
        c.fillStyle = '#111';
        c.fillRect(bx + bw * 0.4, fy - h * 0.5, bw * 0.2, h * 0.5);
      });
    });
  }
  D.run();
}
function drawOfficeStyles22To27(c, bx, by, bw, bd, th, seed, l, t, sty) {
  const gl = OGL[(hh(seed, 52) * OGL.length) | 0],
    fr = OFR[(hh(seed, 54) * OFR.length) | 0],
    ac = SHOPA[(hh(seed, 57) * SHOPA.length) | 0],
    S2 = S;
  const blink = (px, py, z) => {
    if (l >= 3 && ((t * 1.5 + seed) | 0) % 2) {
      const q = P(px, py, z);
      scr(c, () => {
        c.fillStyle = '#ff3b30';
        c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
      });
    }
  };
  if (sty === 22) {
    box3(c, bx, by, bw, bd, 0, th, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 0, '#cfe8f8');
    zPyr(c, bx, by, bw, bd, th, Math.min(bw, bd) * 0.7, gl);
    blink(bx + bw / 2, by + bd / 2, th + Math.min(bw, bd) * 0.72);
  } else if (sty === 23) {
    const cx = bx + bw / 2,
      cy = by + bd / 2,
      r = Math.min(bw, bd) * 0.5;
    cyl(c, cx, cy, r, th, tc_(gl));
    const n = Math.max(3, Math.round(th / (r * 1.4)));
    for (let k = 1; k < n; k++) zRing(c, cx, cy, r * 1.01, (th * k) / n, fr, Math.max(1, S2 * 0.025));
    cyl(c, cx, cy, r * 0.9, S2 * 0.05, fr, 0, th);
    seg(c, P(cx, cy, th), P(cx, cy, th + S2 * 0.4), '#cfd5db', Math.max(1, S2 * 0.015));
    blink(cx, cy, th + S2 * 0.4);
  } else if (sty === 24) {
    box3(c, bx, by, bw, bd, 0, th, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 0, '#cfe8f8');
    faceDo(c, bx, by, bw, bd, () => {
      const ph = (t * 0.3 + hh(seed, 3)) % 1;
      for (let k = 0; k < 3; k++) {
        const yy = by + bd - th * ((ph + k / 3) % 1);
        c.fillStyle = ['#ff5ac8', '#00e5ff', '#ffe600'][k];
        c.fillRect(bx, yy, bw, Math.max(1.2, S2 * 0.03));
      }
    });
  } else if (sty === 25) {
    const D = createDrawQueue(),
      h1 = th * 0.55,
      ox = bw * 0.25;
    D.add(bx + bw / 2, by + bd / 2, () => {
      box3(c, bx, by, bw, bd, 0, h1, fr, gl, 1);
      owins(c, bx, by, bw, bd, 0, h1, 0, '#cfe8f8');
    });
    D.add(bx + bw / 2 + ox, by + bd / 2, () => {
      box3(c, bx + ox, by, bw, bd, h1, th - h1, fr, tc_(ac), 1);
      owins(c, bx + ox, by, bw, bd, h1, th - h1, 1, '#cfe8f8');
      blink(bx + ox + bw / 2, by + bd / 2, th + S2 * 0.05);
    });
    D.run();
  } else if (sty === 26) {
    const D = createDrawQueue(),
      tw = bw * 0.48;
    for (const [ox, hf] of [
      [0, 1],
      [bw - tw, 0.78],
    ])
      D.add(bx + ox + tw / 2, by + bd / 2, () => {
        box3(c, bx + ox, by, tw, bd, 0, th * hf, fr, gl, 1);
        owins(c, bx + ox, by, tw, bd, 0, th * hf, 0, '#cfe8f8');
        faceDo(c, bx + ox, by, tw, bd, () => {
          c.fillStyle = ac;
          c.fillRect(bx + ox, by + bd - th * hf * 0.55, tw, Math.max(1.5, S2 * 0.06));
        });
      });
    D.run();
  } else {
    let z = 0,
      w = bw,
      d = bd,
      x0 = bx,
      y0 = by;
    const segs = [0.55, 0.2, 0.12, 0.08];
    for (const f of segs) {
      const hh3 = th * f;
      box3(c, x0, y0, w, d, z, hh3, fr, gl, 1);
      owins(c, x0, y0, w, d, z, hh3, 0, '#cfe8f8');
      z += hh3;
      x0 += w * 0.12;
      y0 += d * 0.12;
      w *= 0.76;
      d *= 0.76;
    }
    seg(
      c,
      P(bx + bw / 2, by + bd / 2, z),
      P(bx + bw / 2, by + bd / 2, z + th * 0.3),
      '#dfe6ee',
      Math.max(1.2, S2 * 0.025)
    );
    blink(bx + bw / 2, by + bd / 2, z + th * 0.3);
  }
}
function drawShopStyles8To24(c, x, y, S, i, l, t, sty) {
  const hf = l === 2 ? 1.5 : 1,
    sw = SHOPW[(hh(i, 61) * SHOPW.length) | 0],
    aw = SHOPA[(hh(i, 62) * SHOPA.length) | 0],
    aw2 = SHOPA[(hh(i, 64) * SHOPA.length) | 0],
    rf = SHOPR[(hh(i, 65) * SHOPR.length) | 0];
  lotSurface(c, x + S * 0.03, y + S * 0.03, S * 0.94, S * 0.94, '#e4e0d6');
  if (sty === 8) {
    const h = S * 0.3 * hf,
      bx = x + S * 0.14,
      by = y + S * 0.3,
      bw = S * 0.72,
      bd = S * 0.4;
    block(c, bx, by, bw, bd, h, '#d8d2c4', '#f2efe8');
    for (let k = 0; k < 5; k++)
      Rc(c, bx + bw * (0.08 + k * 0.2), by + bd - h * 0.85, bw * 0.06, h * 0.85, '#ffffff');
    Rc(c, bx - S * 0.02, by + bd - h - S * 0.03, bw + S * 0.04, S * 0.04, '#e6e0d2');
    A(c, bx + bw / 2, by - h - S * 0.05);
    c.fillStyle = tc_('#ece6d8');
    c.beginPath();
    c.moveTo(bx, by - h);
    c.lineTo(bx + bw / 2, by - h - S * 0.14);
    c.lineTo(bx + bw, by - h);
    c.fill();
    Rc(c, bx + bw * 0.3, by + bd - h * 0.95, bw * 0.4, S * 0.03, '#d9b44a');
  } else if (sty === 9) {
    const h = S * 0.26 * hf;
    block(c, x + S * 0.12, y + S * 0.36, S * 0.76, S * 0.42, h, '#e6f2ea', '#ffffff');
    wins(c, x + S * 0.18, y + S * 0.78 - h * 0.6, S * 0.64, h * 0.35, 4, 1);
    Rc(c, x + S * 0.12, y + S * 0.78 - h * 0.95, S * 0.76, S * 0.04, '#3fb85c');
    cross(c, x + S * 0.5, y + S * 0.36 - h - S * 0.18, S * 0.1, '#3fb85c');
  } else if (sty === 10) {
    const h = S * 0.26 * hf;
    block(c, x + S * 0.12, y + S * 0.2, S * 0.66, S * 0.4, h, rf, '#b5654a');
    wins(c, x + S * 0.18, y + S * 0.6 - h * 0.6, S * 0.54, h * 0.3, 3, 1);
    awn(c, x + S * 0.12, y + S * 0.6 - h * 0.72, S * 0.66, S * 0.07, '#3fb85c');
    chim(c, x + S * 0.7, y + S * 0.05, S * 0.6, t);
    for (let k = 0; k < 2; k++) {
      const ux = x + S * (0.25 + k * 0.4),
        uy = y + S * 0.82;
      withBB(c, ux, uy, () => {
        Rc(c, ux - S * 0.07, uy - S * 0.06, S * 0.14, S * 0.02, '#fff');
        Rc(c, ux - S * 0.006, uy - S * 0.06, S * 0.012, S * 0.06, '#666');
        Ci(c, ux, uy - S * 0.08, S * 0.015, '#e5484d');
      });
    }
  } else if (sty === 11) {
    const h = S * 0.2 * hf,
      D = createDrawQueue(),
      dc = ['#e5484d', '#3d8bfd', '#3fb85c', '#f5c518', '#7a5cd6'];
    D.add(x + S * 0.5, y + S * 0.2, () => {
      block(c, x + S * 0.08, y + S * 0.08, S * 0.84, S * 0.24, h, rf, sw);
      for (let k = 0; k < 5; k++)
        Rc(c, x + S * (0.12 + k * 0.16), y + S * 0.32 - h * 0.75, S * 0.06, h * 0.75, dc[(i + k) % 5]);
      BOXES = [];
    });
    D.add(x + S * 0.2, y + S * 0.6, () => {
      block(c, x + S * 0.08, y + S * 0.34, S * 0.24, S * 0.5, h, rf, sw);
      BOXES = [];
    });
    RR(c, x + S * 0.45, y + S * 0.45, S * 0.36, S * 0.22, S * 0.04, '#47b3ea');
    D.run();
    const sx = x + S * 0.9,
      sy = y + S * 0.9;
    withBB(c, sx, sy, () => {
      Rc(c, sx - S * 0.01, sy - S * 0.45, S * 0.02, S * 0.45, '#888');
      Rc(c, sx - S * 0.1, sy - S * 0.56, S * 0.2, S * 0.12, aw);
      Rc(c, sx - S * 0.07, sy - S * 0.52, S * 0.14, S * 0.04, '#fff');
    });
  } else if (sty === 12) {
    const h = S * 0.24 * hf,
      bx = x + S * 0.25,
      by = y + S * 0.25,
      bw = S * 0.5,
      bd = S * 0.5;
    block(c, bx, by, bw, bd, h, aw, '#e6f2fa');
    Rc(c, bx + bw * 0.2, by + bd - h * 0.7, bw * 0.6, h * 0.7, '#5a6a7a');
    const u = (t * 0.12 + hh(i, 5)) % 1;
    miniCar(c, bx + bw * 0.38, y + S * 0.05 + u * S * 0.85, S * 0.1, S * 0.16, CONT[i % 8], 1);
    for (let k = 0; k < 5; k++) {
      const p = (t * 0.7 + k / 5) % 1;
      withBB(c, bx + bw / 2, by + bd, () => {
        c.globalAlpha = 1 - p;
        Ci(
          c,
          bx + bw * (0.3 + k * 0.1),
          by + bd - h * 0.3 - p * S * 0.3,
          S * 0.025 + p * S * 0.02,
          '#e8f6ff'
        );
        c.globalAlpha = 1;
      });
    }
  } else if (sty === 14) {
    const h = S * 0.2 * hf,
      bx = x + S * 0.1,
      by = y + S * 0.28,
      bw = S * 0.78,
      bd = S * 0.34;
    block(c, bx, by, bw, bd, h, '#d9dde2', '#eef1f4');
    Rc(c, bx, by + bd - h * 0.5, bw, h * 0.12, aw);
    wins(c, bx + bw * 0.06, by + bd - h * 0.9, bw * 0.88, h * 0.32, 6, 1);
    Rc(c, bx + bw * 0.44, by + bd - h * 0.36, bw * 0.12, h * 0.36, '#5b4636');
    const sx = x + S * 0.88,
      sy = y + S * 0.22;
    withBB(c, sx, sy, () => {
      Rc(c, sx - S * 0.01, sy - S * 0.5, S * 0.02, S * 0.5, '#888');
      RR(c, sx - S * 0.12, sy - S * 0.66, S * 0.24, S * 0.14, S * 0.03, aw);
      Rc(c, sx - S * 0.08, sy - S * 0.61, S * 0.16, S * 0.04, ((t * 2) | 0) % 2 ? '#fff' : '#ffe066');
    });
    for (let k = 0; k < 3; k++)
      if (hh(i, k + 20) > 0.35)
        miniCar(
          c,
          x + S * (0.08 + k * 0.28),
          y + S * 0.72,
          S * 0.22,
          S * 0.12,
          CONT[(i + k) % CONT.length],
          0
        );
  } else if (sty === 15) {
    const h = S * 0.4 * hf,
      bx = x + S * 0.14,
      by = y + S * 0.24,
      bw = S * 0.72,
      bd = S * 0.4,
      w2 = SHOPW[(hh(i, 66) * SHOPW.length) | 0];
    block(c, bx, by, bw / 2, bd, h, rf, sw);
    block(c, bx + bw / 2, by, bw / 2, bd, h * 0.85, rf, w2);
    for (const [ox, h2] of [
      [0, h],
      [bw / 2, h * 0.85],
    ]) {
      wins(c, bx + ox + bw * 0.06, by + bd - h2 * 0.85, bw * 0.38, h2 * 0.25, 2, 1);
      Rc(c, bx + ox + bw * 0.04, by + bd - h2 * 0.5, bw * 0.42, h2 * 0.04, '#fff');
      wins(c, bx + ox + bw * 0.08, by + bd - h2 * 0.42, bw * 0.34, h2 * 0.3, 1, 1);
    }
    awn(c, bx, by + bd - h * 0.48, bw / 2, S * 0.05, aw);
    awn(c, bx + bw / 2, by + bd - h * 0.85 * 0.48, bw / 2, S * 0.05, aw2);
    for (let k = 0; k < 4; k++) {
      const fx = x + S * (0.2 + k * 0.18),
        fy = y + S * 0.76;
      withBB(c, fx, fy, () => {
        Rc(c, fx - S * 0.025, fy - S * 0.04, S * 0.05, S * 0.04, '#c9785a');
        Ci(c, fx, fy - S * 0.06, S * 0.03, ['#3fa860', '#e85d8a', '#f5c518', '#7a5cd6'][k]);
      });
    }
  } else if (sty === 16) {
    const h = S * 0.18 * hf,
      bx = x + S * 0.56,
      by = y + S * 0.14,
      bw = S * 0.32,
      bd = S * 0.3;
    Rc(c, x + S * 0.08, y + S * 0.08, S * 0.84, S * 0.84, '#efe6d6');
    block(c, bx, by, bw, bd, h, aw, '#fff7ea');
    Rc(c, bx + bw * 0.15, by + bd - h * 0.75, bw * 0.7, h * 0.4, '#bfe3f5');
    awn(c, bx, by + bd - h * 0.95, bw, S * 0.05, aw2);
    const U = [
      [0.25, 0.3],
      [0.25, 0.7],
      [0.62, 0.7],
    ];
    for (let k = 0; k < 3; k++) {
      const ux = x + S * U[k][0],
        uy = y + S * U[k][1],
        uc = [aw, aw2, '#3fb85c'][k];
      withBB(c, ux, uy, () => {
        Rc(c, ux - S * 0.1, uy - S * 0.015, S * 0.2, S * 0.03, '#fff');
        Rc(c, ux - S * 0.006, uy - S * 0.2, S * 0.012, S * 0.2, '#777');
        c.fillStyle = uc;
        c.beginPath();
        c.moveTo(ux - S * 0.15, uy - S * 0.18);
        c.quadraticCurveTo(ux, uy - S * 0.3, ux + S * 0.15, uy - S * 0.18);
        c.fill();
      });
    }
  } else if (sty === 17) {
    const h = S * 0.22 * hf,
      bx = x + S * 0.12,
      by = y + S * 0.3,
      bw = S * 0.76,
      bd = S * 0.38; // diner
    box3(c, bx, by, bw, bd, 0, h, '#e6e8ea', '#cfd5db', 1);
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#e5484d';
      c.fillRect(bx, fy - h * 0.35, bw, h * 0.12);
      c.fillStyle = '#bfe3f5';
      c.fillRect(bx + bw * 0.06, fy - h * 0.85, bw * 0.88, h * 0.42);
      c.fillStyle = '#5a6a7a';
      c.fillRect(bx + bw * 0.44, fy - h * 0.6, bw * 0.12, h * 0.6);
    });
    const q = P(bx + bw / 2, by + bd * 0.5, h + S * 0.12);
    scr(c, () => {
      c.font = '700 ' + Math.max(7, S * 0.13) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillStyle = ((t * 2) | 0) % 2 ? '#ff6b9a' : '#ff3b7a';
      c.fillText('DINER', q[0], q[1]);
    });
    for (let k = 0; k < 2; k++)
      if (hh(i, k + 30) > 0.3)
        miniCar(c, x + S * (0.15 + k * 0.4), y + S * 0.78, S * 0.2, S * 0.11, CONT[(i + k) % CONT.length], 0);
  } else if (sty === 18) {
    const h = S * 0.2; // gas station
    for (const [a, b] of [
      [0.12, 0.5],
      [0.62, 0.5],
      [0.12, 0.85],
      [0.62, 0.85],
    ])
      seg(
        c,
        P(x + S * a + S * 0.1, y + S * b, 0),
        P(x + S * a + S * 0.1, y + S * b, h),
        '#f2f2f2',
        Math.max(1, S * 0.025)
      );
    box3(c, x + S * 0.12, y + S * 0.42, S * 0.72, S * 0.5, h, S * 0.05, '#ffffff', aw, 0);
    for (const a of [0.3, 0.6])
      box3(c, x + S * a, y + S * 0.64, S * 0.06, S * 0.08, 0, S * 0.1, '#e6e8ea', aw, 0);
    box3(c, x + S * 0.2, y + S * 0.06, S * 0.6, S * 0.3, 0, S * 0.18, rf, '#f4f4f4', 1);
    faceDo(c, x + S * 0.2, y + S * 0.06, S * 0.6, S * 0.3, () => {
      c.fillStyle = '#bfe3f5';
      c.fillRect(x + S * 0.25, y + S * 0.36 - S * 0.14, S * 0.3, S * 0.1);
    });
    const sx = x + S * 0.92,
      sy = y + S * 0.2;
    seg(c, P(sx, sy, 0), P(sx, sy, S * 0.4), '#888', Math.max(1, S * 0.02));
    box3(c, sx - S * 0.06, sy - S * 0.02, S * 0.12, S * 0.04, S * 0.4, S * 0.14, aw, aw, 0);
    if (hh(i, 31) > 0.4) miniCar(c, x + S * 0.32, y + S * 0.6, S * 0.1, S * 0.18, CONT[i % CONT.length], 1);
  } else if (sty === 19) {
    const h = S * 0.42 * hf,
      bx = x + S * 0.12,
      by = y + S * 0.2,
      bw = S * 0.76,
      bd = S * 0.5; // cinema
    box3(c, bx, by, bw, bd, 0, h, '#4a4e69', '#5e548e', 1);
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#ffd23f';
      c.fillRect(bx + bw * 0.05, fy - h * 0.62, bw * 0.9, h * 0.18);
      c.fillStyle = '#22223b';
      c.font = '700 ' + Math.max(6, S * 0.09) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('CINEMA', bx + bw / 2, fy - h * 0.48);
      for (let k = 0; k < 12; k++) {
        c.fillStyle = (((t * 4) | 0) + k) % 3 ? '#fff3a0' : '#ff8a3d';
        c.fillRect(
          bx + bw * (0.06 + k * 0.075),
          fy - h * 0.66,
          Math.max(1, S * 0.015),
          Math.max(1, S * 0.015)
        );
      }
      c.fillStyle = '#e5484d';
      c.fillRect(bx + bw * 0.08, fy - h * 0.4, bw * 0.18, h * 0.3);
      c.fillStyle = '#3d8bfd';
      c.fillRect(bx + bw * 0.74, fy - h * 0.4, bw * 0.18, h * 0.3);
      c.fillStyle = '#2d3440';
      c.fillRect(bx + bw * 0.38, fy - h * 0.35, bw * 0.24, h * 0.35);
    });
  } else if (sty === 20) {
    const h = S * 0.24 * hf,
      bx = x + S * 0.14,
      by = y + S * 0.14,
      bw = S * 0.72,
      bd = S * 0.36; // café with outdoor tables
    box3(c, bx, by, bw, bd, 0, h, rf, sw, 1);
    faceDo(c, bx, by, bw, bd, () => {
      c.fillStyle = '#bfe3f5';
      c.fillRect(bx + bw * 0.08, by + bd - h * 0.7, bw * 0.5, h * 0.45);
      c.fillStyle = '#5b4636';
      c.fillRect(bx + bw * 0.68, by + bd - h * 0.7, bw * 0.16, h * 0.7);
    });
    for (let k = 0; k < 6; k++) {
      faceDo(c, bx, by, bw, bd, () => {
        c.fillStyle = k % 2 ? '#ffffff' : aw;
        c.fillRect(bx + (bw * k) / 6, by + bd - h * 0.95, bw / 6, h * 0.14);
      });
    }
    for (let k = 0; k < 3; k++) {
      const tx = x + S * (0.22 + k * 0.28),
        ty = y + S * 0.72;
      seg(c, P(tx, ty, 0), P(tx, ty, S * 0.2), '#888', Math.max(0.8, S * 0.012));
      const q = P(tx, ty, S * 0.2);
      scr(c, () => {
        c.fillStyle = [aw, aw2, '#ffffff'][k];
        c.beginPath();
        c.ellipse(q[0], q[1], S * 0.11, S * 0.045, 0, 0, 7);
        c.fill();
      });
      Ci(c, tx, ty, S * 0.05, '#f4f4f4');
    }
  } else if (sty === 21) {
    const h = S * 0.26 * hf,
      bx = x + S * 0.1,
      by = y + S * 0.1,
      bw = S * 0.8,
      bd = S * 0.42; // car showroom
    box3(c, bx, by, bw, bd, 0, h, '#e6ecf2', '#9fd3f5', 1);
    faceDo(c, bx, by, bw, bd, () => {
      c.fillStyle = 'rgba(255,255,255,.5)';
      for (let k = 1; k < 5; k++) c.fillRect(bx + (bw * k) / 5, by + bd - h, Math.max(0.6, S * 0.01), h);
      c.fillStyle = aw;
      c.fillRect(bx, by + bd - h * 0.95, bw, h * 0.12);
    });
    for (let k = 0; k < 3; k++)
      miniCar(
        c,
        x + S * (0.12 + k * 0.27),
        y + S * 0.66,
        S * 0.2,
        S * 0.12,
        ['#e5484d', '#3d8bfd', '#f5c518', '#ffffff', '#3a3f4a'][(i + k) % 5],
        0
      );
    for (const fx of [0.08, 0.92]) {
      const fx2 = x + S * fx,
        fy = y + S * 0.92;
      seg(c, P(fx2, fy, 0), P(fx2, fy, S * 0.45), '#ccc', Math.max(0.8, S * 0.012));
      const q = P(fx2, fy, S * 0.45),
        w = Math.sin(t * 3 + fx * 9) * S * 0.02;
      scr(c, () => {
        c.fillStyle = aw2;
        c.beginPath();
        c.moveTo(q[0], q[1]);
        c.lineTo(q[0] + S * 0.12, q[1] + S * 0.03 + w);
        c.lineTo(q[0], q[1] + S * 0.08);
        c.fill();
      });
    }
  } else if (sty === 22) {
    const h = S * 0.26 * hf,
      bx = x + S * 0.14,
      by = y + S * 0.22,
      bw = S * 0.72,
      bd = S * 0.46; // flower shop with greenhouse
    box3(c, bx, by, bw * 0.45, bd, 0, h, rf, sw, 1);
    faceDo(c, bx, by, bw * 0.45, bd, () => {
      c.fillStyle = '#bfe3f5';
      c.fillRect(bx + bw * 0.05, by + bd - h * 0.7, bw * 0.3, h * 0.45);
    });
    box3(
      c,
      bx + bw * 0.47,
      by,
      bw * 0.53,
      bd,
      0,
      h * 0.75,
      'rgba(220,245,255,.7)',
      'rgba(180,225,245,.6)',
      1
    );
    gable(c, bx + bw * 0.47, by, bw * 0.53, bd, h * 0.75, S * 0.1, '#d6f0fb', '#bfe3f5', '#bfe3f5');
    for (let k = 0; k < 6; k++)
      Ci(
        c,
        bx + bw * (0.52 + (k % 3) * 0.15),
        by + bd * (0.3 + (k > 2 ? 0.4 : 0)),
        S * 0.04,
        ['#3fa860', '#e85d8a', '#f5c518', '#ff8fa3', '#7a5cd6', '#3fa860'][k]
      );
    for (let k = 0; k < 5; k++) {
      const fx = x + S * (0.16 + k * 0.15),
        fy = y + S * 0.8;
      Rc(c, fx - S * 0.04, fy - S * 0.02, S * 0.08, S * 0.05, '#a0703f');
      Ci(c, fx, fy, S * 0.035, ['#ff8fa3', '#f5c518', '#e5484d', '#c38bff', '#ff6b4a'][k]);
    }
  } else if (sty === 23) {
    const h = S * 0.42 * hf,
      bx = x + S * 0.18,
      by = y + S * 0.24,
      bw = S * 0.64,
      bd = S * 0.44; // two-storey bookshop with a bay window
    box3(c, bx, by, bw, bd, 0, h, '#5e503f', '#8f4a35', 1);
    gable(c, bx, by, bw, bd, h, S * 0.12, '#3a3f4a', '#2b2f36', '#8f4a35');
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#2f5e38';
      c.fillRect(bx, fy - h * 0.5, bw, h * 0.08);
      c.fillStyle = '#f3e6c4';
      c.fillRect(bx + bw * 0.1, fy - h * 0.9, bw * 0.2, h * 0.25);
      c.fillRect(bx + bw * 0.7, fy - h * 0.9, bw * 0.2, h * 0.25);
      c.fillStyle = '#2d3440';
      c.fillRect(bx + bw * 0.7, fy - h * 0.4, bw * 0.15, h * 0.4);
    });
    const fy = GM[3] > 0 ? by + bd : by - S * 0.08;
    box3(c, bx + bw * 0.1, fy, bw * 0.45, S * 0.08, 0, h * 0.4, '#f3e6c4', '#2f5e38', 0);
  } else if (sty === 24) {
    const cx = x + S * 0.5,
      cy = y + S * 0.45; // ice-cream kiosk
    cyl(c, cx, cy, S * 0.18, S * 0.2, '#fde2e4');
    cyl(c, cx, cy, S * 0.2, S * 0.03, aw, 0, S * 0.2);
    const q = P(cx, cy, S * 0.23);
    scr(c, () => {
      c.fillStyle = '#e0a96d';
      c.beginPath();
      c.moveTo(q[0] - S * 0.06, q[1] - S * 0.1);
      c.lineTo(q[0] + S * 0.06, q[1] - S * 0.1);
      c.lineTo(q[0], q[1] + S * 0.02);
      c.fill();
      for (const [dx, col] of [
        [-0.03, '#ff8fa3'],
        [0.03, '#c9f0e1'],
        [0, '#fff3b0'],
      ]) {
        c.fillStyle = col;
        c.beginPath();
        c.arc(q[0] + S * dx, q[1] - S * (0.12 + (dx ? 0 : 0.04)), S * 0.04, 0, 7);
        c.fill();
      }
    });
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * 6.28 + 0.4,
        bx2 = cx + Math.cos(a) * S * 0.32,
        by2 = cy + Math.sin(a) * S * 0.3;
      Rc(c, bx2 - S * 0.03, by2 - S * 0.02, S * 0.06, S * 0.04, '#c9785a');
    }
  } else {
    const h = S * 0.22 * hf;
    block(c, x + S * 0.15, y + S * 0.25, S * 0.6, S * 0.36, h, rf, sw);
    wins(c, x + S * 0.2, y + S * 0.61 - h * 0.6, S * 0.5, h * 0.4, 2, 1);
    awn(c, x + S * 0.15, y + S * 0.61 - h * 0.7, S * 0.6, S * 0.06, aw2);
    for (let k = 0; k < 7; k++) {
      const fx = x + S * (0.15 + k * 0.1),
        fy = y + S * (0.72 + (k % 2) * 0.08);
      withBB(c, fx, fy, () => {
        Rc(c, fx - S * 0.03, fy - S * 0.04, S * 0.06, S * 0.04, '#a0703f');
        Ci(
          c,
          fx,
          fy - S * 0.06,
          S * 0.03,
          ['#ff8fa3', '#f5c518', '#c38bff', '#ff6b4a', '#fff', '#e5484d', '#3d8bfd'][k]
        );
      });
    }
    withBB(c, x + S * 0.85, y + S * 0.85, () => {
      c.strokeStyle = '#333';
      c.lineWidth = 1;
      Ci(c, x + S * 0.8, y + S * 0.83, S * 0.03, '#333');
      Ci(c, x + S * 0.9, y + S * 0.83, S * 0.03, '#333');
      Rc(c, x + S * 0.8, y + S * 0.8, S * 0.1, S * 0.01, aw);
    });
  }
}
function drawShopLotStyles3To4(c, a, x, y, W, H, S, t, sty) {
  const l = lv[a],
    aw = SHOPA[(hh(a, 62) * SHOPA.length) | 0],
    aw2 = SHOPA[(hh(a, 64) * SHOPA.length) | 0],
    rf = SHOPR[(hh(a, 65) * SHOPR.length) | 0],
    sw = SHOPW[(hh(a, 61) * SHOPW.length) | 0];
  lotSurface(c, x + S * 0.03, y + S * 0.03, W - S * 0.06, H - S * 0.06, '#d9d2c3');
  if (sty === 3) {
    const h = S * (0.36 + l * 0.05),
      bx = x + W * 0.08,
      by = y + H * 0.08,
      bw = W * 0.84,
      bd = H * 0.5;
    box3(c, bx, by, bw, bd, 0, h, rf, sw, 1);
    for (const [fx, col] of [
      [0.02, aw],
      [0.78, aw2],
    ])
      box3(c, bx + bw * fx, by + bd * 0.1, bw * 0.2, bd * 0.9, 0, h * 1.25, shade(col, 0.1), col, 0);
    const n = 4;
    for (let k = 0; k < n; k++) {
      const ins = k * 0.08;
      box3(
        c,
        bx + bw * (0.35 + ins / 2),
        by + bd * (0.25 + ins),
        bw * (0.3 - ins),
        bd * (0.5 - 2 * ins),
        h + k * S * 0.05,
        S * 0.05,
        '#cfe8f8',
        '#9cc8e8',
        0
      );
    }
    for (let r = 0; r < Math.max(1, Math.round(H / S)); r++)
      for (let k = 0; k < Math.round((W / S) * 3); k++) {
        const py = y + H * 0.66 + r * S * 0.25;
        if (py > y + H - S * 0.15 || hh(a + k, r + 9) < 0.3) continue;
        miniCar(c, x + W * 0.06 + k * S * 0.33, py, S * 0.24, S * 0.13, CONT[(a + k + r) % 8], 0);
      }
  } else {
    const h = S * (0.8 + l * 0.12),
      bx = x + W * 0.15,
      by = y + H * 0.12,
      bw = W * 0.7,
      bd = H * 0.36;
    box3(c, bx - S * 0.04, by - S * 0.04, bw + S * 0.08, bd + S * 0.08, 0, S * 0.12, '#f2efe8', aw, 1);
    box3(c, bx, by, bw, bd, S * 0.12, h - S * 0.12, rf, sw, 0);
    owins(c, bx, by, bw, bd, S * 0.12, h - S * 0.12, 0, '#8fc3e8');
    RR(c, x + W * 0.25, y + H * 0.62, W * 0.5, H * 0.2, S * 0.05, '#47b3ea');
    for (let k = 0; k < 3; k++) {
      const fx = x + W * (0.2 + k * 0.3),
        fy = y + H * 0.92;
      withBB(c, fx, fy, () => {
        Rc(c, fx - S * 0.008, fy - S * 0.4, S * 0.016, S * 0.4, '#bbb');
        const wv = Math.sin(t * 3 + k) * S * 0.02;
        c.fillStyle = [aw, aw2, '#3d8bfd'][k];
        c.beginPath();
        c.moveTo(fx, fy - S * 0.4);
        c.lineTo(fx + S * 0.14, fy - S * 0.36 + wv);
        c.lineTo(fx, fy - S * 0.31);
        c.fill();
      });
    }
  }
}
function drawOfficeStyles9To21(c, bx, by, bw, bd, th, seed, l, t, sty) {
  const gl = OGL[(hh(seed, 52) * OGL.length) | 0],
    fr = OFR[(hh(seed, 54) * OFR.length) | 0],
    ac = SHOPA[(hh(seed, 57) * SHOPA.length) | 0],
    S2 = S;
  const blink = (px, py, z) => {
    if (l >= 3 && ((t * 1.5 + seed) | 0) % 2) {
      const q = P(px, py, z);
      scr(c, () => {
        c.fillStyle = '#ff3b30';
        c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
      });
    }
  };
  if (sty === 9) {
    box3(c, bx, by, bw, bd, 0, th, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 1, '#cfe8f8');
    const nb = Math.max(2, Math.round((th / S2) * 1.5));
    faceDo(c, bx, by, bw, bd, () => {
      c.fillStyle = ac;
      for (let k = 1; k <= nb; k++) c.fillRect(bx, by + bd - (th * k) / nb, bw, Math.max(1, S2 * 0.035));
    });
  } else if (sty === 10) {
    const h1 = th * 0.85;
    box3(c, bx, by, bw, bd, 0, h1, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, h1, 0, '#cfe8f8');
    const r = th * 0.3,
      R = [
        [bx, by, h1],
        [bx + bw, by, h1],
        [bx + bw, by + bd, h1 + r],
        [bx, by + bd, h1 + r],
      ];
    poly(
      c,
      R.map((q) => P(q[0], q[1], q[2])),
      tc_(fr)
    );
    for (const [a2, b2] of [
      [1, 2],
      [3, 0],
    ]) {
      const A2 = R[a2],
        B2 = R[b2];
      const nx = a2 === 1 ? 1 : -1;
      if (GM[1] * nx > 0)
        poly(
          c,
          [P(A2[0], A2[1], h1), P(A2[0], A2[1], A2[2]), P(B2[0], B2[1], B2[2]), P(B2[0], B2[1], h1)],
          shade(tc_(gl), -0.15)
        );
    }
    if (GM[3] > 0)
      poly(
        c,
        [P(bx, by + bd, h1), P(bx + bw, by + bd, h1), P(bx + bw, by + bd, h1 + r), P(bx, by + bd, h1 + r)],
        shade(tc_(gl), -0.05)
      );
  } else if (sty === 11) {
    box3(c, bx, by, bw, bd, 0, th, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 0, '#cfe8f8');
    const nb = Math.max(1, Math.round(th / (bw * 1.2)));
    faceDo(c, bx, by, bw, bd, () => {
      c.strokeStyle = '#3a3f4a';
      c.lineWidth = Math.max(1, S2 * 0.03);
      c.beginPath();
      const y0 = by + bd - th,
        sh = th / nb;
      for (let k = 0; k < nb; k++) {
        c.moveTo(bx, y0 + k * sh);
        c.lineTo(bx + bw, y0 + (k + 1) * sh);
        c.moveTo(bx + bw, y0 + k * sh);
        c.lineTo(bx, y0 + (k + 1) * sh);
      }
      c.stroke();
    });
  } else if (sty === 13) {
    const n = Math.max(3, Math.min(6, Math.round((th / S2) * 1.6))),
      gl2 = OGL[(hh(seed, 59) * OGL.length) | 0],
      hs = th / n;
    for (let k = 0; k < n; k++) {
      const o = (k % 2 ? 1 : -1) * 0.07,
        x2 = bx + bw * (0.08 + o),
        y2 = by + bd * (0.08 - o),
        w2 = bw * 0.84,
        d2 = bd * 0.84,
        col = k % 2 ? gl2 : gl;
      box3(c, x2, y2, w2, d2, k * hs, hs, fr, col, k ? 0 : 1);
      owins(c, x2, y2, w2, d2, k * hs, hs, k % 2 ? 1 : 0, '#cfe8f8');
    }
  } else if (sty === 14) {
    const h1 = th * 0.88;
    box3(c, bx, by, bw, bd, 0, h1, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, h1, 2, '#cfe8f8');
    const cx = bx + bw / 2,
      cy = by + bd / 2,
      az = th + S2 * 0.2,
      C = [
        [bx, by],
        [bx + bw, by],
        [bx + bw, by + bd],
        [bx, by + bd],
      ],
      F = [];
    for (let k = 0; k < 4; k++) {
      const a = C[k],
        b = C[(k + 1) % 4];
      F.push([(GM[1] * (a[0] + b[0])) / 2 + (GM[3] * (a[1] + b[1])) / 2, a, b, k]);
    }
    F.sort((u, v) => u[0] - v[0]);
    for (const [, a, b, k] of F)
      poly(c, [P(a[0], a[1], h1), P(b[0], b[1], h1), P(cx, cy, az)], shade(tc_(ac), k % 2 ? -0.12 : 0.05));
    seg(c, P(cx, cy, az), P(cx, cy, az + S2 * 0.25), '#d9b44a', Math.max(1, S2 * 0.025));
  } else if (sty === 15) {
    box3(c, bx, by, bw, bd, 0, th, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 0, '#cfe8f8');
    const fl = Math.max(2, Math.round((th / S2) * 5)),
      fh = th / fl;
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd,
        n = Math.max(4, Math.round((bw / S2) * 7));
      for (let k = 1; k < fl; k++)
        for (let j = 0; j < n; j++) {
          if (hh(seed + k * 13 + j, 77) < 0.4) continue;
          c.fillStyle = ['#3fa860', '#2f8a3f', '#5fbf6a', '#7cc36a'][(hh(seed + j * 7, k) * 4) | 0];
          c.beginPath();
          c.arc(
            bx + ((j + 0.5) * bw) / n,
            fy - k * fh,
            Math.max(0.8, Math.min((bw / n) * 0.55, fh * 0.35)),
            Math.PI,
            0
          );
          c.fill();
        }
    });
    setM(c, roofM(th));
    for (let k = 0; k < 5; k++) {
      c.fillStyle = k % 2 ? '#2f8a3f' : '#3fa860';
      c.beginPath();
      c.arc(
        bx + bw * (0.2 + hh(seed, k + 60) * 0.6),
        by + bd * (0.2 + hh(seed, k + 70) * 0.6),
        Math.min(bw, bd) * 0.13,
        0,
        7
      );
      c.fill();
    }
    CURM = null;
  } else if (sty === 16) {
    const fl = Math.max(3, Math.round((th / S2) * 2.5)),
      fh = th / fl,
      D = createDrawQueue(); // zig-zag stacked slabs
    for (let k = 0; k < fl; k++) {
      const o = (k % 2 ? 1 : -1) * bw * 0.08,
        x2 = bx + bw * 0.08 + o,
        z = k * fh;
      D.add(x2 + bw * 0.42, by + bd / 2 + k * 0.001, () => {
        box3(c, x2, by, bw * 0.84, bd, z, fh * 0.96, fr, gl, k ? 0 : 1);
        owins(c, x2, by, bw * 0.84, bd, z, fh * 0.96, 1, '#cfe8f8');
      });
    }
    D.run();
    blink(bx + bw / 2, by + bd / 2, th);
  } else if (sty === 17) {
    box3(c, bx, by, bw, bd, 0, th, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 2, '#d8ecf8'); // diagonal-braced facade
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd,
        seg2 = Math.max(2, Math.round(th / bw)),
        sh = th / seg2;
      c.strokeStyle = ac;
      c.lineWidth = Math.max(1, S2 * 0.03);
      c.beginPath();
      for (let k = 0; k < seg2; k++) {
        const z0 = fy - k * sh,
          z1 = z0 - sh;
        c.moveTo(bx, z0);
        c.lineTo(bx + bw, z1);
        c.moveTo(bx + bw, z0);
        c.lineTo(bx, z1);
      }
      c.stroke();
    });
    blink(bx + bw / 2, by + bd / 2, th);
  } else if (sty === 18) {
    const D = createDrawQueue();
    for (const [ins, z0, h2] of [
      [0, 0, th * 0.55],
      [0.12, th * 0.55, th * 0.22],
      [0.24, th * 0.77, th * 0.13],
      [0.36, th * 0.9, th * 0.1],
    ]) {
      const x2 = bx + bw * ins,
        y2 = by + bd * ins,
        w2 = bw * (1 - 2 * ins),
        d2 = bd * (1 - 2 * ins); // setbacks with a glowing crown
      D.add(x2 + w2 / 2, y2 + d2 / 2 + z0 * 0.001, () => {
        box3(c, x2, y2, w2, d2, z0, h2, fr, gl, z0 ? 0 : 1);
        owins(c, x2, y2, w2, d2, z0, h2, 1, '#cfe8f8');
      });
    }
    D.run();
    const tp = P(bx + bw / 2, by + bd / 2, th);
    seg(c, tp, P(bx + bw / 2, by + bd / 2, th + S2 * 0.45), '#d9dde1', Math.max(1, S2 * 0.03));
    if (NIGHT) {
      const q = P(bx + bw / 2, by + bd / 2, th + S2 * 0.05);
      scr(c, () => {
        c.fillStyle = 'rgba(255,230,140,.5)';
        c.beginPath();
        c.arc(q[0], q[1], S2 * 0.18, 0, 7);
        c.fill();
      });
    }
    blink(bx + bw / 2, by + bd / 2, th + S2 * 0.45);
  } else if (sty === 19) {
    const z1 = th * 0.5,
      gh = S2 * 0.18; // sky garden half way up
    box3(c, bx, by, bw, bd, 0, z1, fr, gl, 1);
    owins(c, bx, by, bw, bd, 0, z1, 0, '#cfe8f8');
    box3(c, bx + bw * 0.1, by + bd * 0.1, bw * 0.8, bd * 0.8, z1, gh, '#7cc36a', '#3fa860', 0);
    for (const [a, b] of [
      [0.25, 0.3],
      [0.7, 0.6],
    ]) {
      const q = P(bx + bw * a, by + bd * b, z1 + gh);
      scr(c, () => {
        c.fillStyle = '#2f8a3f';
        c.beginPath();
        c.arc(q[0], q[1] - S2 * 0.06, S2 * 0.07, 0, 7);
        c.fill();
      });
    }
    box3(c, bx, by, bw, bd, z1 + gh, th - z1 - gh, fr, gl, 0);
    owins(c, bx, by, bw, bd, z1 + gh, th - z1 - gh, 0, '#cfe8f8');
    blink(bx + bw / 2, by + bd / 2, th);
  } else if (sty === 20) {
    box3(c, bx + bw * 0.1, by + bd * 0.1, bw * 0.8, bd * 0.8, 0, th, fr, gl, 1);
    owins(c, bx + bw * 0.1, by + bd * 0.1, bw * 0.8, bd * 0.8, 0, th, 2, '#d8ecf8'); // helipad on the roof
    box3(c, bx, by, bw, bd, th, S2 * 0.04, '#5d6670', '#4a5560', 0);
    setM(c, roofM(th + S2 * 0.04));
    c.strokeStyle = '#f5c518';
    c.lineWidth = Math.max(1, S2 * 0.02);
    c.beginPath();
    c.arc(bx + bw / 2, by + bd / 2, Math.min(bw, bd) * 0.36, 0, 7);
    c.stroke();
    c.fillStyle = '#ffffff';
    const hw = Math.min(bw, bd) * 0.08;
    c.fillRect(bx + bw / 2 - hw * 1.5, by + bd / 2 - hw * 2, hw * 0.7, hw * 4);
    c.fillRect(bx + bw / 2 + hw * 0.8, by + bd / 2 - hw * 2, hw * 0.7, hw * 4);
    c.fillRect(bx + bw / 2 - hw * 1.5, by + bd / 2 - hw * 0.35, hw * 3, hw * 0.7);
    CURM = null;
    blink(bx, by, th + S2 * 0.04);
  } else if (sty === 21) {
    const gold = ['#c9a227', '#b87333', '#d4af37', '#a67c52'][(hh(seed, 58) * 4) | 0];
    box3(c, bx, by, bw, bd, 0, th, gold, gl, 1); // metal tower with vertical fins
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd,
        n = Math.max(4, Math.round((bw / S2) * 8));
      c.fillStyle = tc_(gold);
      for (let k = 0; k <= n; k++)
        c.fillRect(bx + (bw * k) / n - Math.max(0.6, S2 * 0.012), fy - th, Math.max(1.2, S2 * 0.025), th);
      c.fillStyle = 'rgba(0,0,0,.15)';
      const fl = Math.max(2, Math.round((th / S2) * 5));
      for (let k = 1; k < fl; k++) c.fillRect(bx, fy - (th * k) / fl, bw, Math.max(0.6, S2 * 0.01));
    });
    box3(c, bx + bw * 0.2, by + bd * 0.2, bw * 0.6, bd * 0.6, th, S2 * 0.12, gold, shade(gold, -0.15), 0);
    blink(bx + bw / 2, by + bd / 2, th + S2 * 0.12);
  } else {
    const px = bx + bw / 2,
      py = by + bd / 2,
      r = Math.min(bw, bd) * 0.48;
    cyl(c, px, py, r, th, gl);
    const b = P(px, py);
    scr(c, () => {
      c.fillStyle = 'rgba(220,240,255,.55)';
      const n = Math.max(3, Math.round((th / S2) * 5));
      for (let k = 1; k < n; k++) {
        c.fillRect(b[0] - r * 0.95, b[1] - (th * ZK * k) / n, r * 1.9, Math.max(1, S2 * 0.02));
      }
    });
    const tp = P(px, py, th);
    scr(c, () => {
      c.fillStyle = tc_(fr);
      c.beginPath();
      c.ellipse(tp[0], tp[1], r * 0.6, r * 0.33, 0, 0, 7);
      c.fill();
    });
    seg(c, tp, P(px, py, th + S2 * 0.3), '#b8c0c8', Math.max(1, S2 * 0.025));
  }
  if (l >= 2 && ((t * 1.5 + seed) | 0) % 2) {
    const q = P(bx + bw / 2, by + bd / 2, th + (sty === 12 ? S2 * 0.3 : 0));
    scr(c, () => {
      c.fillStyle = '#ff3b30';
      c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
    });
  }
}
