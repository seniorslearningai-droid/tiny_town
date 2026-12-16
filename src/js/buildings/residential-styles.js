function drawHouseStyles26To33(c, x, y, w, d, h, wall, r0, r1, i, l, t, sty) {
  const S2 = S,
    wl = tc_(wall),
    fd = () => (GM[3] > 0 ? y + d + w * 0.035 : y - w * 0.035);
  if (sty === 26) {
    const wood = tc_('#a0703f');
    box3(c, x, y, w, d, 0, h * 0.2, wood, wood, 1);
    gable(c, x, y, w, d, h * 0.2, h * 1.7, '#4a4e57', '#3a3f4a', '#a0703f');
    const fy = fd();
    setM(c, SCR);
    poly(
      c,
      [P(x + w * 0.25, fy, h * 0.25), P(x + w * 0.75, fy, h * 0.25), P(x + w * 0.5, fy, h * 1.5)],
      '#9cc8e8'
    );
    box3(c, x - w * 0.05, y + d, w * 1.1, d * 0.35, 0, h * 0.12, '#c9a27e', '#a0703f', 0);
  } else if (sty === 27) {
    box3(c, x, y, w, d, 0, h * 0.8, wl, wl, 1);
    box3(c, x - w * 0.1, y - d * 0.1, w * 1.2, d * 1.2, h * 0.8, h * 0.07, '#4a4e57', '#3a3f4a', 0);
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#9cc8e8';
      c.fillRect(x + w * 0.08, y + d - h * 0.7, w * 0.55, h * 0.55);
      c.fillStyle = '#e6a23c';
      c.fillRect(x + w * 0.72, y + d - h * 0.6, w * 0.16, h * 0.6);
    });
    for (const [a, b] of [
      [1.05, 0.1],
      [1.45, 0.1],
      [1.05, 0.9],
      [1.45, 0.9],
    ])
      seg(
        c,
        P(x + w * a, y + d * b, 0),
        P(x + w * a, y + d * b, h * 0.65),
        '#7d868f',
        Math.max(0.8, S2 * 0.01)
      );
    box3(c, x + w * 1.02, y, w * 0.48, d, h * 0.65, h * 0.05, '#5d6670', '#4a5560', 0);
  } else if (sty === 28) {
    const tw = w * 0.65;
    box3(c, x, y, tw, d, 0, h * 0.9, wl, wl, 1);
    setM(c, SCR);
    poly(
      c,
      [P(x, y, h * 0.9), P(x + tw, y, h * 1.25), P(x + tw, y + d, h * 1.25), P(x, y + d, h * 0.9)],
      tc_(r0)
    );
    faceDo(c, x, y, tw, d, () => {
      c.fillStyle = '#9cc8e8';
      c.fillRect(x + tw * 0.15, y + d - h * 0.7, tw * 0.35, h * 0.4);
      c.fillStyle = '#6b4a30';
      c.fillRect(x + tw * 0.62, y + d - h * 0.7, tw * 0.22, h * 0.7);
    });
    box3(c, x + tw, y + d * 0.1, w * 0.45, d * 0.8, 0, h * 0.12, '#c9a27e', '#a0703f', 0);
    for (let k = 0; k < 5; k++)
      if ((t * 2 + k) % 3 < 2 || !NIGHT)
        cbLamp(
          c,
          x + tw + w * 0.08 * k,
          y + d * 0.12,
          h * 0.55,
          ['#ffd23f', '#ff8fa3', '#7fd3ff'][k % 3],
          1,
          S2
        );
  } else if (sty === 29) {
    const D = createDrawQueue();
    D.add(x + w / 2, y + d / 2, () => {
      box3(c, x, y, w, d, 0, h, wl, wl, 1);
      gable(c, x, y, w, d, h, h * 0.7, r0, r1, wall);
      owins(c, x, y, w, d, 0, h, 1, '#f3e6c4');
      faceDo(c, x, y, w, d, () => {
        c.fillStyle = '#fff';
        c.fillRect(x, y + d - h * 0.52, w, Math.max(1, h * 0.05));
        c.fillRect(x, y + d - h, w, Math.max(1, h * 0.05));
      });
    });
    const tr = Math.min(w, d) * 0.22,
      tx = x + w + tr * 0.2,
      ty = y + d + tr * 0.2;
    D.add(tx, ty + tr, () => {
      cyl(c, tx, ty, tr, h * 1.25, wl);
      zCone(c, tx, ty, tr * 1.15, h * 1.25, h * 0.7, r0);
    });
    D.add(x + w * 0.3, y + d + d * 0.2, () => {
      box3(c, x + w * 0.05, y + d, w * 0.55, d * 0.25, h * 0.45, h * 0.05, '#fff', '#e6e8ea', 0);
      for (const a of [0.07, 0.58])
        seg(
          c,
          P(x + w * a, y + d * 1.22, 0),
          P(x + w * a, y + d * 1.22, h * 0.45),
          '#fff',
          Math.max(0.8, S2 * 0.012)
        );
    });
    D.run();
  } else if (sty === 30) {
    box3(c, x, y, w, d, 0, h * 0.7, wl, wl, 1);
    gable(c, x, y, w, d, h * 0.7, h * 0.75, r0, r1, wall);
    owins(c, x, y, w, d, 0, h * 0.7, 1, '#9cc8e8');
    for (const a of [0.2, 0.62]) {
      const dx = x + w * a,
        dw = w * 0.18,
        dz = h * 0.85;
      box3(c, dx, y + d * 0.62, dw, d * 0.24, h * 0.7, dz - h * 0.7 + h * 0.2, wl, wl, 0);
      gable(c, dx, y + d * 0.62, dw, d * 0.24, dz + h * 0.2, h * 0.15, r0, r1, wall);
    }
    box3(c, x + w * 0.85, y + d * 0.3, w * 0.1, d * 0.15, h * 0.9, h * 0.5, '#9a5a3c', '#7d4a30', 0);
  } else if (sty === 31) {
    for (const [a, b] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ])
      seg(c, P(x + w * a, y + d * b, 0), P(x + w * a, y + d * b, h * 0.5), '#8a5a3c', Math.max(1, S2 * 0.02));
    box3(c, x, y, w, d, h * 0.5, h * 0.75, wl, wl, 1);
    gable(c, x, y, w, d, h * 1.25, h * 0.45, r0, r1, wall);
    owins(c, x, y, w, d, h * 0.5, h * 0.75, 1, '#9cc8e8');
    seg(
      c,
      P(x + w * 0.8, y + d * 1.4, 0),
      P(x + w * 0.8, y + d, h * 0.5),
      '#a0703f',
      Math.max(1, S2 * 0.025)
    );
    box3(c, x - w * 0.02, y + d, w * 1.04, d * 0.2, h * 0.5, h * 0.03, '#c9a27e', '#a0703f', 0);
  } else if (sty === 32) {
    const st2 = tc_('#b8ad9a');
    box3(c, x, y, w, d, 0, h * 0.6, '#6fbf4a', st2, 1);
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#9cc8e8';
      for (const a of [0.25, 0.75]) {
        c.beginPath();
        c.arc(x + w * a, y + d - h * 0.32, h * 0.15, 0, 7);
        c.fill();
      }
      c.fillStyle = '#6b4a30';
      c.fillRect(x + w * 0.45, y + d - h * 0.5, w * 0.1, h * 0.5);
    });
    for (let k = 0; k < 4; k++)
      cyl(
        c,
        x + w * (0.2 + k * 0.2),
        y + d * (0.3 + (k % 2) * 0.4),
        w * 0.07,
        h * 0.04,
        ['#3fa860', '#2f8a3f', '#f5c518', '#ff8fa3'][k],
        1,
        h * 0.6
      );
  } else {
    const D = createDrawQueue(),
      w2 = w * 0.52,
      c2 = tc_(['#c97f5a', '#7fa8c9', '#e0c97a', '#9db59a'][(hh(i, 34) * 4) | 0]);
    for (const [ox, col] of [
      [0, wl],
      [w2, c2],
    ])
      D.add(x + ox + w2 / 2, y + d / 2, () => {
        box3(c, x + ox, y, w2, d, 0, h * 1.1, col, col, 1);
        gable(c, x + ox, y, w2, d, h * 1.1, h * 0.5, r0, r1, col === wl ? wall : '#c97f5a');
        owins(c, x + ox, y, w2, d, 0, h * 1.1, 1, '#f3e6c4');
        box3(
          c,
          x + ox + w2 * 0.7,
          y + d * 0.25,
          w2 * 0.16,
          d * 0.18,
          h * 1.3,
          h * 0.45,
          '#8a5a3c',
          '#6b4430',
          0
        );
        const q = P(x + ox + w2 * 0.78, y + d * 0.34, h * 1.8);
        scr(c, () => smoke(c, q[0], q[1], S2, t + ox, '#e8e8e8', 0.25));
      });
    D.run();
  }
}
function drawApartmentStyles25To32(c, bx, by, bw, bd, th, seed, l, t, sty) {
  const S2 = S,
    br = ABR[(hh(seed, 94) * ABR.length) | 0],
    rf = ARF[(hh(seed, 93) * ARF.length) | 0];
  const blink = (px, py, z) => {
    if (l >= 3 && ((t * 1.5 + seed) | 0) % 2) {
      const q = P(px, py, z);
      scr(c, () => {
        c.fillStyle = '#ff3b30';
        c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
      });
    }
  };
  if (sty === 25) {
    const n = Math.max(3, Math.round((th / S2) * 2.2)),
      fh = th / n,
      cA = tc_(br),
      cB = tc_(shade(br, 0.15));
    for (let k = 0; k < n; k++) {
      const o = (k % 2 ? 1 : -1) * bw * 0.07;
      box3(c, bx + o, by - o, bw, bd, k * fh, fh * 0.96, rf, k % 2 ? cA : cB, 1);
      owins(c, bx + o, by - o, bw, bd, k * fh, fh * 0.9, 1, '#cfe8f8');
    }
  } else if (sty === 26) {
    const cx = bx + bw / 2,
      cy = by + bd / 2,
      r = Math.min(bw, bd) * 0.5,
      col = tc_(br);
    cyl(c, cx, cy, r, th, col);
    const n = Math.max(3, Math.round(th / (r * 1.2)));
    for (let k = 1; k < n; k++) zRing(c, cx, cy, r * 1.01, (th * k) / n, '#f2f4f6', Math.max(1.5, S2 * 0.05));
    cyl(c, cx, cy, r * 0.6, S2 * 0.1, rf, 1, th);
    blink(cx, cy, th + S2 * 0.12);
  } else if (sty === 27) {
    const n = 4,
      fh = th / n;
    for (let k = 0; k < n; k++) {
      const dd = bd * (1 - k * 0.2);
      box3(c, bx, by, bw, dd, k * fh, fh, rf, tc_(br), 1);
      owins(c, bx, by, bw, dd, k * fh, fh, 1, '#cfe8f8');
      if (k < n - 1)
        box3(c, bx, by + dd - bd * 0.2, bw, bd * 0.06, (k + 1) * fh, S2 * 0.03, '#3fa860', '#2f8a3f', 0);
    }
  } else if (sty === 28) {
    const con = tc_('#a9a59c');
    box3(c, bx, by, bw, bd, 0, th, '#8f8b82', con, 1);
    faceDo(c, bx, by, bw, bd, () => {
      const rows = Math.max(2, Math.round((th / S2) * 4)),
        cols = 4;
      for (let r = 0; r < rows; r++)
        for (let q = 0; q < cols; q++) {
          c.fillStyle = '#4a4a48';
          c.fillRect(
            bx + (bw * (q + 0.15)) / cols,
            by + bd - (th * (r + 0.75)) / rows,
            (bw * 0.7) / cols,
            (th * 0.5) / rows
          );
          c.fillStyle = NIGHT && hh(seed + r, q) > 0.5 ? '#ffd66b' : '#7f98b3';
          c.fillRect(
            bx + (bw * (q + 0.22)) / cols,
            by + bd - (th * (r + 0.7)) / rows,
            (bw * 0.56) / cols,
            (th * 0.36) / rows
          );
        }
    });
    box3(c, bx + bw * 0.15, by + bd * 0.2, bw * 0.3, bd * 0.3, th, S2 * 0.14, '#8f8b82', con, 0);
    box3(c, bx + bw * 0.6, by + bd * 0.5, bw * 0.25, bd * 0.3, th, S2 * 0.08, '#8f8b82', con, 0);
  } else if (sty === 29) {
    const wood = tc_('#c9a27e');
    box3(c, bx, by, bw, bd, 0, th, rf, wood, 1);
    owins(c, bx, by, bw, bd, 0, th, 1, '#cfe8f8');
    faceDo(c, bx, by, bw, bd, () => {
      const n = Math.max(2, Math.round((th / S2) * 3));
      for (let k = 1; k <= n; k++) {
        const yy = by + bd - (th * k) / n + th * 0.02;
        c.fillStyle = '#ffffff';
        c.fillRect(bx, yy, bw, Math.max(1, S2 * 0.02));
        for (let m = 0; m < 6; m++) {
          c.fillStyle = ['#3fa860', '#2f8a3f', '#6ccd52'][(m + k) % 3];
          c.beginPath();
          c.arc(bx + (bw * (m + 0.5)) / 6, yy - S2 * 0.015, Math.max(1.2, S2 * 0.03), 0, 7);
          c.fill();
        }
      }
    });
    box3(c, bx + bw * 0.1, by + bd * 0.1, bw * 0.8, bd * 0.8, th, S2 * 0.03, '#6fbf4a', '#3fa860', 0);
  } else if (sty === 30) {
    const D = createDrawQueue(),
      tw = bw * 0.4,
      h2 = th * 0.85;
    for (const [ox, hh3] of [
      [0, th],
      [bw - tw, h2],
    ])
      D.add(bx + ox + tw / 2, by + bd / 2, () => {
        box3(c, bx + ox, by, tw, bd, 0, hh3, rf, tc_(br), 1);
        owins(c, bx + ox, by, tw, bd, 0, hh3, 0, '#cfe8f8');
        blink(bx + ox + tw / 2, by + bd / 2, hh3 + S2 * 0.05);
      });
    D.add(bx + bw / 2, by + bd / 2, () => {
      box3(c, bx + tw, by + bd * 0.3, bw - 2 * tw, bd * 0.4, th * 0.55, S2 * 0.16, '#dfe6ee', '#9fc8ea', 1);
    });
    D.run();
  } else if (sty === 31) {
    const brick = tc_('#a0583f');
    box3(c, bx, by, bw, bd, 0, th, rf, brick, 1);
    owins(c, bx, by, bw, bd, 0, th, 1, '#f3e6c4');
    faceDo(c, bx, by, bw, bd, () => {
      const n = Math.max(2, Math.round((th / S2) * 3));
      c.strokeStyle = '#222';
      c.lineWidth = Math.max(0.8, S2 * 0.012);
      c.beginPath();
      for (let k = 0; k < n; k++) {
        const y1 = by + bd - (th * k) / n,
          y2 = by + bd - (th * (k + 1)) / n;
        c.moveTo(bx + bw * 0.62, y1 - th * 0.02);
        c.lineTo(bx + bw * 0.9, y1 - th * 0.02);
        c.moveTo(bx + bw * (k % 2 ? 0.62 : 0.9), y1 - th * 0.02);
        c.lineTo(bx + bw * (k % 2 ? 0.9 : 0.62), y2);
      }
      c.stroke();
    });
    const wx = bx + bw * 0.3,
      wy = by + bd * 0.4;
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      seg(
        c,
        P(wx + a * bw * 0.07, wy + b * bd * 0.07, th),
        P(wx + a * bw * 0.07, wy + b * bd * 0.07, th + S2 * 0.12),
        '#555',
        Math.max(0.8, S2 * 0.012)
      );
    cyl(c, wx, wy, bw * 0.1, S2 * 0.16, '#8a5a3c', 0, th + S2 * 0.12);
    zCone(c, wx, wy, bw * 0.11, th + S2 * 0.28, S2 * 0.07, '#6b4430');
  } else {
    const gl = tc_('#7fb4d8');
    box3(c, bx, by, bw, bd, 0, th, rf, gl, 1);
    faceDo(c, bx, by, bw, bd, () => {
      c.strokeStyle = '#e6ecf3';
      c.lineWidth = Math.max(1, S2 * 0.02);
      const n = Math.max(2, Math.round(th / (bw * 0.6)));
      c.beginPath();
      for (let k = -n; k <= n * 2; k++) {
        const y0 = by + bd - (th * k) / n;
        c.moveTo(bx, y0);
        c.lineTo(bx + bw, y0 - (th / n) * 1.2);
        c.moveTo(bx + bw, y0);
        c.lineTo(bx, y0 - (th / n) * 1.2);
      }
      c.save();
      c.rect(bx, by + bd - th, bw, th);
      c.clip();
      c.stroke();
      c.restore();
    });
    setM(c, SCR);
    poly(
      c,
      [
        P(bx, by, th),
        P(bx + bw, by, th + S2 * 0.15),
        P(bx + bw, by + bd, th + S2 * 0.15),
        P(bx, by + bd, th),
      ],
      tc_('#dfe6ee')
    );
    blink(bx + bw, by + bd / 2, th + S2 * 0.2);
  }
}
function drawHouseStyles5To25(c, x, y, w, d, h, wall, r0, r1, i, l, t, sty) {
  const S2 = S,
    wl = tc_(wall);
  if (sty === 5) {
    box3(c, x, y, w, d, 0, h * 0.25, wl, wl);
    gable(c, x, y, w, d, h * 0.25, h * 1.5, r0, r1, wall);
    const fy = GM[3] > 0 ? y + d + w * 0.035 : y - w * 0.035;
    poly(
      c,
      [P(x + w * 0.3, fy, h * 0.3), P(x + w * 0.7, fy, h * 0.3), P(x + w * 0.5, fy, h * 1.2)],
      '#9cc8e8'
    );
  } else if (sty === 6) {
    const ww = w * 1.3;
    box3(c, x - w * 0.15, y, ww, d, 0, h * 0.7, wl, wl);
    gable(c, x - w * 0.15, y, ww, d, h * 0.7, h * 0.35, r0, r1, wall);
    faceDo(c, x - w * 0.15, y, ww, d, () => {
      c.fillStyle = '#8fc3e8';
      for (let k = 0; k < 3; k++)
        c.fillRect(x - w * 0.1 + k * ww * 0.32, y + d - h * 0.55, ww * 0.16, h * 0.25);
    });
    const cx2 = x + w * 1.18;
    for (const [px, py] of [
      [cx2, y + d * 0.1],
      [cx2 + w * 0.3, y + d * 0.1],
      [cx2, y + d],
      [cx2 + w * 0.3, y + d],
    ])
      seg(c, P(px, py, 0), P(px, py, h * 0.6), '#e6e1d6', Math.max(1, S2 * 0.015));
    box3(c, cx2 - w * 0.02, y, w * 0.34, d * 1.05, h * 0.6, h * 0.06, shade(r0, -0.1), r1, 0);
  } else if (sty === 7) {
    const w2 = HWALL[(hh(i, 31) * HWALL.length) | 0];
    box3(c, x, y, w / 2, d, 0, h, wl, wl);
    box3(c, x + w / 2, y, w / 2, d, 0, h, tc_(w2), tc_(w2));
    gable(c, x, y, w, d, h, Math.min(d * 0.5, w * 0.35), r0, r1, wall);
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#7a5238';
      c.fillRect(x + w * 0.2, y + d - h * 0.6, w * 0.1, h * 0.6);
      c.fillRect(x + w * 0.7, y + d - h * 0.6, w * 0.1, h * 0.6);
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.05, y + d - h * 0.8, w * 0.1, h * 0.3);
      c.fillRect(x + w * 0.85, y + d - h * 0.8, w * 0.1, h * 0.3);
    });
  } else if (sty === 8) {
    const tx = x + w * 0.9,
      ty = y + d * 0.75,
      tr = Math.min(w, d) * 0.22,
      th2 = h * 1.4,
      D = createDrawQueue();
    D.add(x + w / 2, y + d / 2, () => house(c, x, y, w * 0.85, d, h, wall, r0, r1));
    D.add(tx, ty, () => {
      cyl(c, tx, ty, tr, th2, wall);
      const p = P(tx, ty, th2);
      scr(c, () => {
        c.fillStyle = tc_(r0);
        c.beginPath();
        c.moveTo(p[0] - tr * 1.2, p[1]);
        c.lineTo(p[0], p[1] - tr * 2.4);
        c.lineTo(p[0] + tr * 1.2, p[1]);
        c.fill();
      });
    });
    D.run();
  } else if (sty === 9) {
    const D = createDrawQueue(),
      bx = x + w * 1.05,
      by = y - d * 0.9,
      bw = w * 0.55,
      bd = d * 0.7,
      red = ['#b5432f', '#8f3b2b', '#c96f4a', '#5b6b8a'][(hh(i, 32) * 4) | 0];
    D.add(x + w / 2, y + d / 2, () => house(c, x, y, w, d, h, wall, r0, r1));
    D.add(bx + bw / 2, by + bd / 2, () => {
      box3(c, bx, by, bw, bd, 0, h * 0.8, tc_(red), tc_(red));
      gable(c, bx, by, bw, bd, h * 0.8, h * 0.5, '#6b6b6b', '#555', red);
      faceDo(c, bx, by, bw, bd, () => {
        c.fillStyle = '#fff';
        c.fillRect(bx + bw * 0.3, by + bd - h * 0.6, bw * 0.4, h * 0.6);
      });
    });
    D.add(bx - w * 0.15, by + bd * 0.4, () =>
      cyl(c, bx - w * 0.15, by + bd * 0.4, Math.min(w, d) * 0.1, h * 1.6, '#c9c2b0', 1)
    );
    D.run();
  } else if (sty === 11) {
    for (const [px, py] of [
      [x + w * 0.08, y + d * 0.1],
      [x + w * 0.92, y + d * 0.1],
      [x + w * 0.08, y + d * 0.95],
      [x + w * 0.92, y + d * 0.95],
    ])
      seg(c, P(px, py, 0), P(px, py, h * 0.45), '#8a6e5c', Math.max(1, S2 * 0.02));
    box3(c, x - w * 0.05, y - d * 0.05, w * 1.1, d * 1.1, h * 0.42, h * 0.05, '#c9a27e', '#a0703f', 0);
    box3(c, x + w * 0.05, y + d * 0.05, w * 0.9, d * 0.85, h * 0.47, h * 0.6, wl, wl, 0);
    gable(c, x + w * 0.05, y + d * 0.05, w * 0.9, d * 0.85, h * 1.07, h * 0.35, r0, r1, wall);
    faceDo(c, x + w * 0.05, y + d * 0.05, w * 0.9, d * 0.85, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.15, y + d * 0.9 - h * 0.95, w * 0.25, h * 0.3);
      c.fillRect(x + w * 0.6, y + d * 0.9 - h * 0.95, w * 0.25, h * 0.3);
    });
  } else if (sty === 12) {
    const wd = tc_('#a0703f');
    box3(c, x, y + d * 0.1, w * 0.7, d * 0.9, 0, h * 0.6, '#f4f4f4', '#f4f4f4');
    box3(c, x + w * 0.25, y, w * 0.8, d * 0.85, h * 0.6, h * 0.5, '#3a3f4a', wd, 0);
    faceDo(c, x, y + d * 0.1, w * 0.7, d * 0.9, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.06, y + d - h * 0.5, w * 0.4, h * 0.4);
    });
    faceDo(c, x + w * 0.25, y, w * 0.8, d * 0.85, () => {
      c.fillStyle = 'rgba(0,0,0,.25)';
      for (let k = 1; k < 8; k++)
        c.fillRect(x + w * 0.25 + k * w * 0.1, y + d * 0.85 - h * 1.1, Math.max(0.6, w * 0.012), h * 0.5);
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.55, y + d * 0.85 - h * 1.0, w * 0.4, h * 0.3);
    });
  } else if (sty === 13) {
    house(c, x, y, w, d, h * 0.85, wall, r0, r1);
    box3(c, x + w * 0.72, y + d * 0.3, w * 0.12, d * 0.14, h * 0.85, h * 0.75, '#b5654a', '#8f4a35', 0);
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#fff';
      c.fillRect(x + w * 0.12, y + d - h * 0.62, w * 0.22, h * 0.3);
      c.fillRect(x + w * 0.66, y + d - h * 0.62, w * 0.22, h * 0.3);
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.14, y + d - h * 0.6, w * 0.18, h * 0.26);
      c.fillRect(x + w * 0.68, y + d - h * 0.6, w * 0.18, h * 0.26);
      c.fillStyle = '#e5484d';
      c.fillRect(x + w * 0.12, y + d - h * 0.32, w * 0.22, h * 0.06);
      c.fillStyle = '#f5c518';
      c.fillRect(x + w * 0.66, y + d - h * 0.32, w * 0.22, h * 0.06);
    });
    if (GM[3] > 0) {
      const fy = y + d + S2 * 0.18,
        n = Math.max(4, Math.round((w / S2) * 14)),
        lw2 = Math.max(0.6, S2 * 0.008);
      for (let k = 0; k <= n; k++) {
        const px = x - w * 0.05 + (k * w * 1.1) / n;
        if (Math.abs(px - (x + w / 2)) < w * 0.1) continue;
        seg(c, P(px, fy, 0), P(px, fy, S2 * 0.06), '#ffffff', Math.max(0.8, S2 * 0.012));
      }
      seg(c, P(x - w * 0.05, fy, S2 * 0.04), P(x + w * 0.4, fy, S2 * 0.04), '#ffffff', lw2);
      seg(c, P(x + w * 0.6, fy, S2 * 0.04), P(x + w * 1.05, fy, S2 * 0.04), '#ffffff', lw2);
    }
  } else if (sty === 14) {
    const g = tc_('#f4f4f2'),
      g2 = tc_('#d9dde1');
    box3(c, x, y, w * 0.7, d, 0, h * 0.8, g, g);
    box3(c, x + w * 0.3, y + d * 0.1, w * 0.75, d * 0.8, h * 0.8, h * 0.7, g2, g2, 0); // modern cubes
    faceDo(c, x, y, w * 0.7, d, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.05, y + d - h * 0.7, w * 0.42, h * 0.55);
      c.fillStyle = '#5b4636';
      c.fillRect(x + w * 0.52, y + d - h * 0.6, w * 0.1, h * 0.6);
    });
    faceDo(c, x + w * 0.3, y + d * 0.1, w * 0.75, d * 0.8, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.36, y + d * 0.9 - h * 1.4, w * 0.62, h * 0.35);
    });
    const rz = h * 0.8;
    for (let k = 0; k <= 4; k++) {
      const px = x + k * w * 0.06;
      seg(c, P(px, y + d, rz), P(px, y + d, rz + h * 0.2), '#9aa3ab', Math.max(0.6, S2 * 0.01));
    }
    seg(
      c,
      P(x, y + d, rz + h * 0.2),
      P(x + w * 0.25, y + d, rz + h * 0.2),
      '#9aa3ab',
      Math.max(0.8, S2 * 0.012)
    );
  } else if (sty === 15) {
    house(c, x - w * 0.15, y, w * 1.3, d, h * 0.7, wall, r0, r1);
    box3(c, x + w * 0.05, y + d * 0.3, w * 0.1, d * 0.15, h * 0.7, h * 0.6, '#8f4a35', '#b5654a', 0);
  } // wide bungalow
  else if (sty === 16) {
    house(c, x, y, w, d, h * 1.25, wall, r0, r1);
    const fy = GM[3] > 0 ? y + d * 0.62 : y + d * 0.2; // dormers
    for (const fx of [0.22, 0.62]) {
      box3(c, x + w * fx, fy, w * 0.16, d * 0.18, h * 1.25, h * 0.3, shade(r0, -0.1), wall, 0);
      faceDo(c, x + w * fx, fy, w * 0.16, d * 0.18, () => {
        c.fillStyle = '#8fc3e8';
        c.fillRect(x + w * (fx + 0.04), fy + d * 0.18 - h * 1.48, w * 0.08, h * 0.16);
      });
    }
  } else if (sty === 17) {
    house(c, x, y, w, d, h * 1.1, '#f3ead8', r0, r1);
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#4a3426';
      const lw2 = Math.max(0.8, w * 0.035),
        fy = y + d; // timber frame
      for (const k of [0, 0.33, 0.67, 1]) c.fillRect(x + w * k - lw2 / 2, fy - h * 1.1, lw2, h * 1.1);
      c.fillRect(x, fy - h * 0.55, w, lw2);
      c.fillRect(x, fy - h * 1.1, w, lw2);
    });
  } else if (sty === 18) {
    house(c, x, y, w * 0.65, d, h, wall, r0, r1);
    const gx = x + w * 0.62,
      gy = y - d * 0.35,
      gw = w * 0.4,
      gd = d * 1.35,
      gh = h * 0.75,
      gr = tc_('#7cc36a'); // L-shape with a green roof wing
    box3(c, gx, gy, gw, gd, 0, gh, gr, wl);
    faceDo(c, gx, gy, gw, gd, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(gx + gw * 0.15, gy + gd - gh * 0.7, gw * 0.7, gh * 0.4);
    });
  } else if (sty === 19) {
    const wh = tc_('#fbf7ef');
    box3(c, x, y, w, d, 0, h * 0.9, tc_('#c96f4a'), wh);
    box3(
      c,
      x - w * 0.03,
      y - d * 0.03,
      w * 1.06,
      d * 1.06,
      h * 0.9,
      h * 0.06,
      tc_('#c96f4a'),
      tc_('#b5654a'),
      0
    ); // villa
    box3(c, x + w * 0.62, y + d * 0.1, w * 0.3, d * 0.35, h * 0.96, h * 0.55, tc_('#c96f4a'), wh, 0);
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#3d5a80';
      for (const k of [0.1, 0.4, 0.7]) {
        c.fillRect(x + w * k, y + d - h * 0.65, w * 0.16, h * 0.5);
        c.beginPath();
        c.arc(x + w * (k + 0.08), y + d - h * 0.65, w * 0.08, Math.PI, 0);
        c.fill();
      }
    });
  } else if (sty === 20) {
    box3(c, x, y, w, d, 0, h, wl, wl);
    const rz = h;
    box3(c, x - w * 0.04, y - d * 0.04, w * 1.08, d * 1.08, rz, h * 0.08, '#e8e8e8', '#cfcfcf', 0); // flat roof with solar panels
    setM(c, roofM(rz + h * 0.08));
    for (let k = 0; k < 3; k++)
      for (let m = 0; m < 2; m++) {
        c.fillStyle = '#243b6b';
        c.fillRect(x + w * (0.08 + k * 0.3), y + d * (0.12 + m * 0.42), w * 0.26, d * 0.34);
        c.fillStyle = 'rgba(255,255,255,.25)';
        c.fillRect(x + w * (0.08 + k * 0.3), y + d * (0.12 + m * 0.42), w * 0.26, d * 0.06);
      }
    CURM = null;
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.1, y + d - h * 0.75, w * 0.3, h * 0.4);
      c.fillRect(x + w * 0.6, y + d - h * 0.75, w * 0.3, h * 0.4);
    });
  } else if (sty === 21) {
    const fv = GM[3] > 0,
      hb = h * 1.35;
    box3(c, x, y, w, d, 0, hb, wl, wl);
    gable(c, x, y, w, d, hb, Math.min(d * 0.5, w * 0.38), r0, r1, wall); // two storeys with a balcony
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.12, y + d - hb * 0.85, w * 0.22, hb * 0.25);
      c.fillRect(x + w * 0.66, y + d - hb * 0.85, w * 0.22, hb * 0.25);
      c.fillRect(x + w * 0.12, y + d - hb * 0.4, w * 0.22, hb * 0.25);
      c.fillStyle = '#5b4636';
      c.fillRect(x + w * 0.62, y + d - hb * 0.45, w * 0.14, hb * 0.45);
    });
    const by2 = fv ? y + d : y - S2 * 0.08;
    box3(c, x + w * 0.3, by2, w * 0.4, S2 * 0.08, hb * 0.5, S2 * 0.02, '#ffffff', '#e0e0e0', 0);
    for (let k = 0; k <= 4; k++) {
      const px = x + w * (0.3 + k * 0.1);
      seg(
        c,
        P(px, by2 + (fv ? S2 * 0.08 : 0), hb * 0.52),
        P(px, by2 + (fv ? S2 * 0.08 : 0), hb * 0.66),
        '#ffffff',
        Math.max(0.6, S2 * 0.01)
      );
    }
  } else if (sty === 22) {
    box3(c, x, y, w, d, 0, h * 0.75, wl, wl);
    gable(
      c,
      x - w * 0.05,
      y - d * 0.05,
      w * 1.1,
      d * 1.1,
      h * 0.75,
      Math.min(d * 0.6, w * 0.45),
      tc_('#d9b76a'),
      tc_('#c4a052'),
      wall
    ); // thatched cottage
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#8fc3e8';
      for (const k of [0.2, 0.75]) {
        c.beginPath();
        c.arc(x + w * k, y + d - h * 0.45, Math.min(w * 0.08, h * 0.18), 0, 7);
        c.fill();
      }
      c.fillStyle = '#5b4636';
      c.beginPath();
      c.arc(x + w * 0.48, y + d - h * 0.3, w * 0.07, Math.PI, 0);
      c.fill();
      c.fillRect(x + w * 0.41, y + d - h * 0.3, w * 0.14, h * 0.3);
    });
  } else if (sty === 23) {
    const bk = tc_('#2b2f36');
    box3(c, x, y, w, d, 0, h, bk, bk);
    gable(c, x, y, w, d, h, Math.min(d * 0.6, w * 0.45), tc_('#3a3f4a'), tc_('#2b2f36'), '#2b2f36'); // black modern barn
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#ffd88a';
      c.fillRect(x + w * 0.3, y + d - h * 0.85, w * 0.4, h * 0.85);
      c.strokeStyle = '#ffffff';
      c.lineWidth = Math.max(0.6, S2 * 0.01);
      c.strokeRect(x + w * 0.3, y + d - h * 0.85, w * 0.4, h * 0.85);
    });
  } else if (sty === 24) {
    const w2 = tc_(HWALL[(hh(i, 34) * HWALL.length) | 0]);
    box3(c, x - w * 0.1, y, w * 0.6, d, 0, h, wl, wl);
    box3(c, x + w * 0.5, y, w * 0.6, d, 0, h, w2, w2);
    gable(c, x - w * 0.1, y, w * 1.2, d, h, Math.min(d * 0.5, w * 0.35), r0, r1, wall); // duplex
    faceDo(c, x - w * 0.1, y, w * 1.2, d, () => {
      c.fillStyle = '#5b4636';
      c.fillRect(x + w * 0.05, y + d - h * 0.6, w * 0.12, h * 0.6);
      c.fillRect(x + w * 0.83, y + d - h * 0.6, w * 0.12, h * 0.6);
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.22, y + d - h * 0.75, w * 0.18, h * 0.35);
      c.fillRect(x + w * 0.6, y + d - h * 0.75, w * 0.18, h * 0.35);
    });
    for (const fx of [0.05, 0.85])
      box3(c, x + w * fx, y + d * 0.3, w * 0.08, d * 0.14, h, h * 0.55, '#8f4a35', '#b5654a', 0);
  } else if (sty === 25) {
    const wd = tc_('#b08a5a');
    box3(c, x, y, w * 0.55, d, 0, h * 1.3, wd, wd);
    box3(c, x + w * 0.5, y + d * 0.15, w * 0.55, d * 0.85, 0, h * 0.7, wl, wl); // split level with flat roofs
    box3(c, x - w * 0.03, y - d * 0.03, w * 0.61, d * 1.06, h * 1.3, h * 0.06, '#4a4e57', '#3a3f4a', 0);
    box3(c, x + w * 0.48, y + d * 0.12, w * 0.6, d * 0.91, h * 0.7, h * 0.06, '#4a4e57', '#3a3f4a', 0);
    faceDo(c, x, y, w * 0.55, d, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.06, y + d - h * 1.15, w * 0.4, h * 0.4);
    });
    faceDo(c, x + w * 0.5, y + d * 0.15, w * 0.55, d * 0.85, () => {
      c.fillStyle = '#8fc3e8';
      c.fillRect(x + w * 0.58, y + d - h * 0.55, w * 0.38, h * 0.35);
    });
  } else {
    const lg = ['#8a5a3c', '#a0703f', '#6b4a30'][(hh(i, 33) * 3) | 0];
    box3(c, x, y, w, d, 0, h, tc_(lg), tc_(lg));
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = 'rgba(0,0,0,.22)';
      for (let k = 1; k < 6; k++) c.fillRect(x, y + d - (h * k) / 6, w, Math.max(0.6, h * 0.03));
    });
    gable(c, x, y, w, d, h, Math.min(d * 0.55, w * 0.42), '#3f7a4a', '#2f5e38', lg);
    faceDo(c, x, y, w, d, () => {
      c.fillStyle = '#ffd88a';
      c.fillRect(x + w * 0.15, y + d - h * 0.7, w * 0.18, h * 0.3);
      c.fillRect(x + w * 0.65, y + d - h * 0.7, w * 0.18, h * 0.3);
    });
    box3(c, x + w * 0.75, y + d * 0.3, w * 0.1, d * 0.2, h, h * 0.7, '#9a8a7a', '#7d6e60', 0);
  }
}
function drawApartmentStyles6To24(c, bx, by, bw, bd, th, seed, l, t, sty) {
  const S2 = S,
    br = ABR[(hh(seed, 94) * ABR.length) | 0],
    rf = ARF[(hh(seed, 93) * ARF.length) | 0];
  const blink = (px, py, z) => {
    if (l >= 3 && ((t * 1.5 + seed) | 0) % 2) {
      const q = P(px, py, z);
      scr(c, () => {
        c.fillStyle = '#ff3b30';
        c.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3);
      });
    }
  };
  if (sty === 6) {
    const ax = bw >= bd,
      n = ax ? Math.max(3, Math.round((bw / S2) * 4)) : Math.max(3, Math.round((bd / S2) * 4)),
      D = createDrawQueue(),
      hb = Math.min(th, S2 * 0.7);
    for (let k = 0; k < n; k++) {
      const qx = ax ? bx + (k * bw) / n : bx,
        qy = ax ? by : by + (k * bd) / n,
        qw = ax ? bw / n : bw,
        qd = ax ? bd : bd / n,
        col = ['#8b4a35', '#a0583f', '#7a4a3a', '#b5654a', '#c9a27e', '#6b5b4b', '#9b6b5a', '#d9b48f'][
          (hh(seed, k + 40) * 8) | 0
        ],
        h2 = hb * (0.85 + hh(seed, k + 50) * 0.3);
      D.add(qx + qw / 2, qy + qd / 2, () => {
        box3(c, qx, qy, qw, qd, 0, h2, '#6b5b4b', col, 1);
        owins(c, qx, qy, qw, qd, 0, h2, 0, '#f3e6c4');
        box3(
          c,
          qx - qw * 0.03,
          qy - qd * 0.03,
          qw * 1.06,
          qd * 1.06,
          h2,
          S2 * 0.025,
          '#e6dccb',
          '#cfc3ae',
          0
        );
      });
    }
    D.run();
    return;
  }
  if (sty === 7) {
    box3(c, bx, by, bw, bd, 0, th, rf, '#f2f2f2', 1);
    const P2 = [
        '#e5484d',
        '#3d8bfd',
        '#3fb85c',
        '#e8a91c',
        '#7a5cd6',
        '#14a3a3',
        '#ff8fa3',
        '#f5c518',
        '#ff6b4a',
      ],
      rows = Math.max(2, Math.round((th / S2) * 5)),
      cols = Math.max(2, Math.round((Math.max(bw, bd) / S2) * 3));
    faceDo(c, bx, by, bw, bd, (m) => {
      const y0 = by + bd - th,
        gw = bw / cols,
        gh = th / rows;
      for (let r = 0; r < rows; r++)
        for (let k = 0; k < cols; k++) {
          const hv = hh(seed * 3 + r * 7 + k * 13, 60);
          c.fillStyle = hv < 0.35 ? P2[((hv * 25) | 0) % P2.length] : '#8fc3e8';
          c.fillRect(bx + k * gw + gw * 0.12, y0 + r * gh + gh * 0.15, gw * 0.76, gh * 0.7);
        }
    });
    blink(bx + bw / 2, by + bd / 2, th);
    return;
  }
  if (sty === 8) {
    const gl = OGL[(hh(seed, 96) * OGL.length) | 0];
    box3(c, bx, by, bw, bd, 0, th, '#e6ecf2', gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 2, '#d8ecf8');
    const fl = Math.max(1, Math.round((th / S2) * 5)),
      fh = th / fl,
      o = S2 * 0.06;
    for (const [nx, ny] of [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ]) {
      if (GM[1] * nx + GM[3] * ny <= 0.001) continue;
      for (let k = 1; k < fl; k++) {
        const z = k * fh;
        if (ny) box3(c, bx, ny > 0 ? by + bd : by - o, bw, o, z, S2 * 0.02, '#ffffff', '#e0e6ec', 0);
        else box3(c, nx > 0 ? bx + bw : bx - o, by, o, bd, z, S2 * 0.02, '#ffffff', '#e0e6ec', 0);
      }
    }
    blink(bx + bw / 2, by + bd / 2, th);
    return;
  }
  if (sty === 10) {
    box3(c, bx, by, bw, bd, 0, th, rf, br, 1);
    owins(c, bx, by, bw, bd, 0, th, 0, '#f3e6c4');
    const fl = Math.max(2, Math.round((th / S2) * 5)),
      fh = th / fl;
    faceDo(c, bx, by, bw, bd, () => {
      const fx = bx + bw * 0.62,
        fw = bw * 0.3,
        fy = by + bd,
        lw2 = Math.max(0.6, S2 * 0.012);
      c.fillStyle = '#2b2b2b';
      c.strokeStyle = '#2b2b2b';
      c.lineWidth = lw2;
      for (let k = 1; k < fl; k++) {
        const z = k * fh;
        c.fillRect(fx, fy - z, fw, Math.max(0.8, S2 * 0.02));
        c.beginPath();
        c.moveTo(fx + (k % 2 ? 0 : fw), fy - z);
        c.lineTo(fx + (k % 2 ? fw : 0), fy - z - fh);
        c.stroke();
      }
      c.fillRect(fx, fy - th + fh * 0.2, lw2, th - fh * 1.2);
      c.fillRect(fx + fw, fy - th + fh * 0.2, lw2, th - fh * 1.2);
    });
    const px = bx + bw * 0.3,
      py = by + bd * 0.4;
    for (const [ox, oy] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      seg(
        c,
        P(px + ox * S2 * 0.05, py + oy * S2 * 0.05, th),
        P(px + ox * S2 * 0.05, py + oy * S2 * 0.05, th + S2 * 0.1),
        '#5a4a3a',
        Math.max(0.8, S2 * 0.015)
      );
    cyl(c, px, py, S2 * 0.08, S2 * 0.13, '#9c7a5a', 0, th + S2 * 0.1);
    const pz = P(px, py, th + S2 * 0.23);
    scr(c, () => {
      c.fillStyle = tc_('#6b4a30');
      c.beginPath();
      c.moveTo(pz[0] - S2 * 0.09, pz[1]);
      c.lineTo(pz[0], pz[1] - S2 * 0.06);
      c.lineTo(pz[0] + S2 * 0.09, pz[1]);
      c.fill();
    });
    blink(bx + bw / 2, by + bd / 2, th);
    return;
  }
  if (sty === 11) {
    const gl = OGL[(hh(seed, 97) * OGL.length) | 0];
    box3(c, bx, by, bw, bd, 0, th, '#f4f4f4', gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 1, '#e3f2fb');
    const fl = Math.max(2, Math.round((th / S2) * 5)),
      fh = th / fl;
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      for (let k = 1; k <= fl; k++) {
        const z = k * fh - fh * 0.1;
        c.fillStyle = '#ffffff';
        c.fillRect(bx, fy - z, bw, Math.max(0.8, fh * 0.08));
        const n = Math.max(3, Math.round((bw / S2) * 8));
        for (let j = 0; j < n; j++) {
          if (hh(seed + k * 17 + j, 71) < 0.45) continue;
          c.fillStyle = ['#3fa860', '#2f8a3f', '#7cc36a', '#e85d8a'][(hh(seed + j, k + 3) * 4) | 0];
          c.beginPath();
          c.arc(bx + ((j + 0.5) * bw) / n, fy - z, Math.max(0.8, fh * 0.16), Math.PI, 0);
          c.fill();
        }
      }
    });
    setM(c, roofM(th));
    c.fillStyle = '#8fd16a';
    c.fillRect(bx + bw * 0.1, by + bd * 0.1, bw * 0.8, bd * 0.8);
    for (let k = 0; k < 4; k++) {
      c.fillStyle = k % 2 ? '#2f8a3f' : '#3fa860';
      c.beginPath();
      c.arc(
        bx + bw * (0.2 + hh(seed, k + 60) * 0.6),
        by + bd * (0.2 + hh(seed, k + 70) * 0.6),
        Math.min(bw, bd) * 0.1,
        0,
        7
      );
      c.fill();
    }
    CURM = null;
    blink(bx + bw / 2, by + bd / 2, th);
    return;
  }
  if (sty === 12) {
    const h0 = Math.min(th * 0.3, S2 * 0.22),
      sw = SHOPW[(hh(seed, 98) * SHOPW.length) | 0],
      aw = SHOPA[(hh(seed, 99) * SHOPA.length) | 0];
    box3(c, bx, by, bw, bd, 0, h0, rf, sw, 1);
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd,
        n = Math.max(2, Math.round((bw / S2) * 4));
      for (let k = 0; k < n; k++) {
        c.fillStyle = '#bfe3f5';
        c.fillRect(bx + ((k + 0.12) * bw) / n, fy - h0 * 0.75, (bw / n) * 0.76, h0 * 0.6);
        for (let j = 0; j < 4; j++) {
          c.fillStyle = j % 2 ? '#fff' : aw;
          c.fillRect(bx + ((k + 0.05 + j * 0.225) * bw) / n, fy - h0 * 0.95, (bw / n) * 0.225, h0 * 0.18);
        }
      }
    });
    box3(c, bx + bw * 0.03, by + bd * 0.03, bw * 0.94, bd * 0.94, h0, th - h0, rf, br, 0);
    owins(c, bx + bw * 0.03, by + bd * 0.03, bw * 0.94, bd * 0.94, h0, th - h0, 0, '#8fc3e8');
    box3(c, bx, by, bw, bd, th, S2 * 0.03, shade(br, -0.15), shade(br, -0.15), 0);
    blink(bx + bw / 2, by + bd / 2, th);
    return;
  }
  const pyr = (x, y, w, d, z, h2, col) => {
    const ap = [x + w / 2, y + d / 2],
      cs = [
        [x, y],
        [x + w, y],
        [x + w, y + d],
        [x, y + d],
      ],
      fs = [];
    for (let k = 0; k < 4; k++) {
      const a = cs[k],
        b = cs[(k + 1) % 4];
      fs.push([GM[1] * (a[0] + b[0]) + GM[3] * (a[1] + b[1]), a, b, k]);
    }
    fs.sort((p, q) => p[0] - q[0]);
    setM(c, SCR);
    for (const [, a, b, k] of fs)
      poly(
        c,
        [P(a[0], a[1], z), P(b[0], b[1], z), P(ap[0], ap[1], z + h2)],
        shade(col, k % 2 ? -0.12 : 0.05)
      );
  };
  if (sty === 13) {
    const cx = bx + bw / 2,
      cy = by + bd / 2,
      r = Math.min(bw, bd) * 0.5,
      fl = Math.max(2, Math.round((th / S2) * 5)),
      fh = th / fl,
      gl = OGL[(hh(seed, 71) * OGL.length) | 0]; // round tower with ring balconies
    cyl(c, cx, cy, r * 0.9, th, gl);
    for (let k = 1; k <= fl; k++) cyl(c, cx, cy, r, S2 * 0.025, '#f4f4f4', 0, k * fh - S2 * 0.02);
    cyl(c, cx, cy, r * 0.4, S2 * 0.12, '#dfe3e8', 0, th + S2 * 0.005);
    blink(cx, cy, th + S2 * 0.12);
    return;
  }
  if (sty === 14) {
    const D = createDrawQueue(),
      cols = ['#f4a261', '#e9c46a', '#2a9d8f', '#e76f51', '#8ecae6', '#f1faee', '#a8dadc'],
      n = 3 + ((hh(seed, 72) * 3) | 0),
      bh = Math.min(th / 2.2, S2 * 0.35); // stacked boxes
    for (let k = 0; k < n * 2; k++) {
      const lvl = k % 2 ? Math.min(2, (k >> 1) % 3) : 0,
        w2 = bw * (0.4 + hh(seed, k + 73) * 0.2),
        d2 = bd * (0.4 + hh(seed, k + 83) * 0.2),
        x2 = bx + (bw - w2) * hh(seed, k + 93),
        y2 = by + (bd - d2) * hh(seed, k + 103),
        z0 = lvl * bh * 0.95,
        col = cols[(hh(seed, k + 113) * cols.length) | 0];
      if (z0 + bh > th * 1.05) continue;
      D.add(x2 + w2 / 2, y2 + d2 / 2 + z0 * 0.01, () => {
        box3(c, x2, y2, w2, d2, z0, bh, '#f4f4f4', col, z0 ? 0 : 1);
        owins(c, x2, y2, w2, d2, z0, bh, 1, '#cfe8f8');
      });
    }
    D.run();
    return;
  }
  if (sty === 15) {
    const ax = bw >= bd,
      n = Math.max(3, Math.round(((ax ? bw : bd) / S2) * 5)),
      D = createDrawQueue(),
      pal = [
        '#f6bd60',
        '#f7ede2',
        '#f5cac3',
        '#84a59d',
        '#f28482',
        '#b8c0ff',
        '#ffd6a5',
        '#caffbf',
        '#9bf6ff',
        '#cdb4db',
      ],
      hb = Math.min(th, S2 * 0.8); // canal houses
    for (let k = 0; k < n; k++) {
      const qx = ax ? bx + (k * bw) / n : bx,
        qy = ax ? by : by + (k * bd) / n,
        qw = ax ? bw / n : bw,
        qd = ax ? bd : bd / n,
        col = pal[(hh(seed, k + 120) * pal.length) | 0],
        h2 = hb * (0.85 + hh(seed, k + 130) * 0.3);
      D.add(qx + qw / 2, qy + qd / 2, () => {
        box3(c, qx, qy, qw, qd, 0, h2, col, col, 1);
        owins(c, qx, qy, qw, qd, 0, h2, 0, '#ffffff');
        gable(c, qx, qy, qw, qd, h2, Math.min(qw, qd) * 0.45, '#5e503f', '#4a3f32', col);
      });
    }
    D.run();
    return;
  }
  if (sty === 16) {
    box3(c, bx, by, bw, bd, 0, th, '#b9b4aa', '#a8a399', 1);
    owins(c, bx, by, bw, bd, 0, th, 0, '#4a4e57');
    faceDo(c, bx, by, bw, bd, () => {
      c.fillStyle = 'rgba(0,0,0,.18)';
      const fl = Math.max(2, Math.round((th / S2) * 5));
      for (let k = 1; k < fl; k++) c.fillRect(bx, by + bd - (th * k) / fl, bw, Math.max(1, (th / fl) * 0.18));
    }); // brutalist
    box3(c, bx + bw * 0.15, by + bd * 0.2, bw * 0.35, bd * 0.4, th, S2 * 0.14, '#9a958c', '#8a857c', 0);
    box3(c, bx + bw * 0.6, by + bd * 0.3, bw * 0.2, bd * 0.3, th, S2 * 0.08, '#9a958c', '#8a857c', 0);
    blink(bx + bw * 0.3, by + bd * 0.4, th + S2 * 0.14);
    return;
  }
  if (sty === 17) {
    box3(c, bx, by, bw, bd, 0, th, rf, br, 1);
    owins(c, bx, by, bw, bd, 0, th, 2, '#f3e6c4');
    box3(
      c,
      bx - bw * 0.03,
      by - bd * 0.03,
      bw * 1.06,
      bd * 1.06,
      th,
      S2 * 0.04,
      shade(br, -0.1),
      shade(br, -0.1),
      0
    ); // pointed crown
    pyr(bx, by, bw, bd, th + S2 * 0.04, Math.min(bw, bd) * 0.7, '#3d6b5a');
    blink(bx + bw / 2, by + bd / 2, th + S2 * 0.04 + Math.min(bw, bd) * 0.7);
    return;
  }
  if (sty === 18) {
    const D = createDrawQueue(),
      h2 = Math.min(th, S2 * 0.9); // L-block around a courtyard garden
    setM(c, GM);
    Rc(c, bx + bw * 0.45, by, bw * 0.55, bd * 0.55, '#7cc36a');
    for (let k = 0; k < 3; k++)
      treeAt(c, bx + bw * (0.6 + k * 0.12), by + bd * (0.15 + (k % 2) * 0.2), S2 * 0.07);
    D.add(bx + bw * 0.22, by + bd / 2, () => {
      box3(c, bx, by, bw * 0.45, bd, 0, h2, rf, br, 1);
      owins(c, bx, by, bw * 0.45, bd, 0, h2, 0, '#8fc3e8');
    });
    D.add(bx + bw * 0.72, by + bd * 0.78, () => {
      box3(c, bx + bw * 0.45, by + bd * 0.55, bw * 0.55, bd * 0.45, 0, h2 * 0.8, rf, br, 1);
      owins(c, bx + bw * 0.45, by + bd * 0.55, bw * 0.55, bd * 0.45, 0, h2 * 0.8, 0, '#8fc3e8');
    });
    D.run();
    return;
  }
  if (sty === 19) {
    const wd = tc_('#c49a6c');
    box3(c, bx, by, bw, bd, 0, th, '#8a6a4a', wd, 1);
    owins(c, bx, by, bw, bd, 0, th, 1, '#dcefd8'); // timber tower with planted balconies
    faceDo(c, bx, by, bw, bd, () => {
      const fl = Math.max(2, Math.round((th / S2) * 5));
      for (let k = 1; k <= fl; k++) {
        const yy = by + bd - (th * k) / fl + (th / fl) * 0.75;
        for (let j = 0; j < 6; j++) {
          c.fillStyle = (j + k) % 3 ? '#3fa860' : '#2f8a3f';
          c.beginPath();
          c.arc(bx + bw * (0.08 + j * 0.17), yy, Math.max(0.8, S2 * 0.03), 0, 7);
          c.fill();
        }
      }
    });
    setM(c, roofM(th));
    c.fillStyle = '#8fd16a';
    c.fillRect(bx + bw * 0.1, by + bd * 0.1, bw * 0.8, bd * 0.8);
    CURM = null;
    treeAt(c, bx + bw * 0.5, by + bd * 0.5, S2 * 0.09);
    return;
  }
  if (sty === 20) {
    const gl = OGL[(hh(seed, 74) * OGL.length) | 0];
    box3(c, bx, by, bw, bd, 0, th, '#eef2f6', gl, 1);
    owins(c, bx, by, bw, bd, 0, th, 2, '#d8ecf8'); // colourful pop-out balconies
    const fl = Math.max(2, Math.round((th / S2) * 5)),
      fh = th / fl,
      P3 = ['#e5484d', '#f5c518', '#3fb85c', '#3d8bfd', '#ff8fa3', '#ff6b4a'],
      fv = GM[3] > 0,
      o = S2 * 0.07,
      yb = fv ? by + bd : by - o;
    for (let k = 0; k < fl; k++)
      for (let j = 0; j < 2; j++) {
        if (hh(seed * 5 + k * 3 + j, 75) < 0.35) continue;
        const col = P3[(hh(seed + k * 7 + j, 76) * P3.length) | 0];
        box3(
          c,
          bx + bw * ((k + j) % 2 ? 0.12 : 0.55),
          yb,
          bw * 0.3,
          o,
          k * fh + fh * 0.1,
          fh * 0.35,
          shade(col, 0.15),
          col,
          0
        );
      }
    blink(bx + bw / 2, by + bd / 2, th);
    return;
  }
  if (sty === 21) {
    const brk = ['#8f4a35', '#a0583f', '#7a4a3a'][(hh(seed, 77) * 3) | 0];
    box3(c, bx, by, bw, bd, 0, th, '#5e503f', brk, 1); // brick loft with arched windows and water tanks
    faceDo(c, bx, by, bw, bd, () => {
      const fl = Math.max(2, Math.round((th / S2) * 4)),
        fh = th / fl,
        n = Math.max(2, Math.round((bw / S2) * 4)),
        fy = by + bd;
      for (let r = 0; r < fl; r++)
        for (let k = 0; k < n; k++) {
          const wx = bx + (bw * (k + 0.2)) / n,
            ww = (bw / n) * 0.6,
            wy = fy - (r + 1) * fh + fh * 0.25,
            wh = fh * 0.55;
          c.fillStyle = '#f3e6c4';
          c.fillRect(wx, wy + ww * 0.5, ww, wh - ww * 0.5);
          c.beginPath();
          c.arc(wx + ww / 2, wy + ww * 0.5, ww / 2, Math.PI, 0);
          c.fill();
        }
    });
    for (const fx of [0.25, 0.7]) {
      const px = bx + bw * fx,
        py = by + bd * 0.4;
      for (const [a, b] of [
        [-1, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
      ])
        seg(
          c,
          P(px + a * S2 * 0.04, py + b * S2 * 0.04, th),
          P(px + a * S2 * 0.04, py + b * S2 * 0.04, th + S2 * 0.1),
          '#5a4a3a',
          Math.max(0.6, S2 * 0.012)
        );
      cyl(c, px, py, S2 * 0.07, S2 * 0.12, '#9c7a5a', 0, th + S2 * 0.1);
    }
    return;
  }
  if (sty === 22) {
    const D = createDrawQueue(),
      h2 = Math.min(th, S2 * 0.85); // U-shaped block around a pool
    setM(c, GM);
    RR(c, bx + bw * 0.38, by + bd * 0.12, bw * 0.24, bd * 0.5, S2 * 0.03, '#47b3ea');
    CURM = null;
    for (const [fx, fy, fw, fd] of [
      [0, 0, 0.32, 1],
      [0.68, 0, 0.32, 1],
      [0.32, 0.7, 0.36, 0.3],
    ])
      D.add(bx + bw * (fx + fw / 2), by + bd * (fy + fd / 2), () => {
        box3(c, bx + bw * fx, by + bd * fy, bw * fw, bd * fd, 0, h2, rf, br, 1);
        owins(c, bx + bw * fx, by + bd * fy, bw * fw, bd * fd, 0, h2, 1, '#cfe8f8');
      });
    D.run();
    return;
  }
  if (sty === 23) {
    const pc = ['#fde2e4', '#e2f0cb', '#cdeac0', '#ffe5c4', '#d6ecfa', '#f2d7ee'][(hh(seed, 78) * 6) | 0],
      r = Math.min(bw, bd) * 0.18; // pastel deco with round corners
    box3(c, bx + r, by, bw - 2 * r, bd, 0, th, pc, pc, 1);
    box3(c, bx, by + r, bw, bd - 2 * r, 0, th, pc, pc, 1);
    for (const [a, b] of [
      [bx + r, by + r],
      [bx + bw - r, by + r],
      [bx + r, by + bd - r],
      [bx + bw - r, by + bd - r],
    ])
      cyl(c, a, b, r, th, pc);
    owins(c, bx + r, by, bw - 2 * r, bd, 0, th, 1, '#8fc3e8');
    box3(
      c,
      bx + bw * 0.3,
      by + bd * 0.3,
      bw * 0.4,
      bd * 0.4,
      th,
      S2 * 0.1,
      shade(pc, -0.1),
      shade(pc, -0.15),
      0
    );
    return;
  }
  if (sty === 24) {
    box3(c, bx, by, bw * 0.82, bd, 0, th, rf, br, 1);
    owins(c, bx, by, bw * 0.82, bd, 0, th, 0, '#8fc3e8'); // tower with a glass lift running up the side
    const ex = bx + bw * 0.82,
      ez = (Math.sin(t * 0.4 + seed) * 0.5 + 0.5) * (th - S2 * 0.15);
    box3(
      c,
      ex,
      by + bd * 0.35,
      bw * 0.16,
      bd * 0.3,
      0,
      th,
      'rgba(200,235,255,.45)',
      'rgba(160,210,240,.45)',
      0
    );
    box3(c, ex + bw * 0.02, by + bd * 0.38, bw * 0.12, bd * 0.24, ez, S2 * 0.12, '#f5c518', '#e8a91c', 0);
    blink(bx + bw / 2, by + bd / 2, th);
    return;
  }
  // art-deco setbacks with vertical piers
  const D = createDrawQueue();
  for (const [ins, z0, h2] of [
    [0, 0, th * 0.6],
    [0.14, th * 0.6, th * 0.25],
    [0.28, th * 0.85, th * 0.15],
  ]) {
    const x2 = bx + bw * ins,
      y2 = by + bd * ins,
      w2 = bw * (1 - 2 * ins),
      d2 = bd * (1 - 2 * ins);
    D.add(x2 + w2 / 2, y2 + d2 / 2 + z0 * 0.001, () => {
      box3(c, x2, y2, w2, d2, z0, h2, '#d9c9a8', br, z0 ? 0 : 1);
      owins(c, x2, y2, w2, d2, z0, h2, 2, '#f3e6c4');
    });
  }
  D.run();
  const tp = P(bx + bw / 2, by + bd / 2, th);
  seg(c, tp, P(bx + bw / 2, by + bd / 2, th + S2 * 0.25), '#d9b44a', Math.max(1, S2 * 0.025));
  blink(bx + bw / 2, by + bd / 2, th + S2 * 0.25);
}
