function drawPoliceBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#cfd6dd');
  Rc(c, x + W * 0.62, y + W * 0.55, W * 0.34, W * 0.4, '#8f969d');
  for (let k = 1; k < 3; k++) Rc(c, x + W * (0.62 + k * 0.11), y + W * 0.57, W * 0.01, W * 0.36, '#e6e8ea');
  const D = createDrawQueue(),
    bx = x + W * 0.06,
    by = y + W * 0.1,
    bw = W * 0.54,
    bd = W * 0.48,
    h = W * 0.36;
  D.add(bx + bw / 2, by + bd / 2, () => {
    box3(c, bx, by, bw, bd, 0, h, '#d5dde6', '#e6ecf3', 1);
    owins(c, bx, by, bw, bd, 0, h, 1, '#9fc8ea');
    faceDo(c, bx, by, bw, bd, () => {
      c.fillStyle = '#2f5ec4';
      c.fillRect(bx, by + bd - h * 0.62, bw, h * 0.1);
      c.fillStyle = '#ffd23f';
      c.font = '700 ' + Math.max(6, W * 0.06) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('POLICE', bx + bw / 2, by + bd - h * 0.53);
    });
    box3(c, bx - W * 0.01, by - W * 0.01, bw + W * 0.02, bd + W * 0.02, h, W * 0.03, '#9fb0c4', '#8a9bb0', 0);
    box3(
      c,
      bx + bw * 0.15,
      by + bd * 0.2,
      bw * 0.25,
      bd * 0.3,
      h + W * 0.03,
      W * 0.06,
      '#b9c0c7',
      '#9aa3ab',
      0
    );
    seg(
      c,
      P(bx + bw * 0.8, by + bd * 0.3, h),
      P(bx + bw * 0.8, by + bd * 0.3, h + W * 0.28),
      '#7d868f',
      Math.max(1, S * 0.02)
    );
    cbLamp(c, bx + bw * 0.8, by + bd * 0.3, h + W * 0.28, ((t * 3) | 0) % 2 ? '#3d8bfd' : '#e5484d', 1, S);
  });
  D.add(bx + bw * 0.5, by + bd + W * 0.04, () =>
    box3(c, bx + bw * 0.38, by + bd, bw * 0.24, W * 0.08, h * 0.55, W * 0.03, '#2f5ec4', '#2f5ec4', 0)
  );
  for (let k = 0; k < 2; k++) {
    const cx = x + W * (0.66 + k * 0.15),
      cy = y + W * 0.62;
    D.add(cx, cy, () => {
      miniCar(c, cx, cy, W * 0.09, W * 0.17, '#ffffff', 1);
      cbLamp(c, cx + W * 0.045, cy + W * 0.08, W * 0.07, ((t * 4 + k) | 0) % 2 ? '#3d8bfd' : '#e5484d', 1, S);
    });
  }
  D.add(x + W * 0.9, y + W * 0.15, () => cbFlag(c, x + W * 0.9, y + W * 0.15, W * 0.5, '#3d8bfd', t, S));
  D.run();
}
function drawFireStationBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#d6d0cb');
  Rc(c, x + W * 0.08, y + W * 0.66, W * 0.62, W * 0.32, '#b9b2aa');
  for (let k = 0; k < 3; k++) Rc(c, x + W * (0.12 + k * 0.2), y + W * 0.7, W * 0.01, W * 0.26, '#f5c518');
  const D = createDrawQueue(),
    bx = x + W * 0.06,
    by = y + W * 0.16,
    bw = W * 0.66,
    bd = W * 0.48,
    h = W * 0.34,
    out = Math.sin(t * 0.25) > 0.2;
  D.add(bx + bw / 2, by + bd / 2, () => {
    box3(c, bx, by, bw, bd, 0, h, '#8f3b2b', '#c0392b', 1);
    gable(c, bx, by, bw, bd, h, W * 0.1, '#5d6670', '#4a5560', '#c0392b');
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      for (let k = 0; k < 3; k++) {
        c.fillStyle = k === 1 && out ? '#2b2f36' : '#e9e4da';
        c.fillRect(bx + bw * (0.06 + k * 0.32), fy - h * 0.62, bw * 0.26, h * 0.62);
        if (!(k === 1 && out)) {
          c.fillStyle = 'rgba(0,0,0,.18)';
          for (let r = 1; r < 4; r++)
            c.fillRect(
              bx + bw * (0.06 + k * 0.32),
              fy - h * 0.62 + r * h * 0.15,
              bw * 0.26,
              Math.max(0.6, S * 0.01)
            );
        }
      }
      c.fillStyle = '#ffffff';
      c.fillRect(bx, fy - h * 0.8, bw, h * 0.06);
      c.fillStyle = '#f5c518';
      c.beginPath();
      c.arc(bx + bw / 2, fy - h * 0.9, Math.max(2, W * 0.03), 0, 7);
      c.fill();
    });
  });
  const tx = x + W * 0.78,
    ty = y + W * 0.14;
  D.add(tx + W * 0.07, ty + W * 0.07, () => {
    box3(c, tx, ty, W * 0.14, W * 0.14, 0, W * 0.72, '#8f3b2b', '#c0392b', 1);
    owins(c, tx, ty, W * 0.14, W * 0.14, 0, W * 0.72, 2, '#f3e6c4');
    gable(
      c,
      tx - W * 0.01,
      ty - W * 0.01,
      W * 0.16,
      W * 0.16,
      W * 0.72,
      W * 0.06,
      '#5d6670',
      '#4a5560',
      '#c0392b'
    );
  });
  if (out) {
    const fx = bx + bw * 0.5,
      fy = y + W * 0.78;
    D.add(fx, fy, () => {
      box3(c, fx - W * 0.07, fy - W * 0.12, W * 0.14, W * 0.26, W * 0.02, W * 0.1, '#e5484d', '#c0392b', 0);
      seg(
        c,
        P(fx, fy - W * 0.1, W * 0.13),
        P(fx, fy + W * 0.12, W * 0.16),
        '#e6e8ea',
        Math.max(1, S * 0.025)
      );
      cbLamp(c, fx, fy - W * 0.1, W * 0.13, ((t * 4) | 0) % 2 ? '#e5484d' : '#ffd23f', 1, S);
    });
  }
  D.run();
}
function drawClinicBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#d7dee4');
  Rc(c, x + W * 0.6, y + W * 0.62, W * 0.36, W * 0.34, '#8f969d');
  const D = createDrawQueue(),
    bx = x + W * 0.08,
    by = y + W * 0.08,
    bw = W * 0.5,
    bd = W * 0.5,
    h = W * 0.62;
  D.add(bx + bw / 2, by + bd / 2, () => {
    box3(c, bx, by, bw, bd, 0, h, '#f4f6f8', '#e3e8ee', 1);
    owins(c, bx, by, bw, bd, 0, h, 0, '#9fc8ea');
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#e5484d';
      c.fillRect(bx + bw * 0.42, fy - h * 0.96, bw * 0.16, h * 0.14);
      c.fillRect(bx + bw * 0.36, fy - h * 0.92, bw * 0.28, h * 0.06);
    });
    setM(c, roofM(h));
    c.strokeStyle = '#f5c518';
    c.lineWidth = Math.max(1, S * 0.02);
    c.beginPath();
    c.arc(bx + bw / 2, by + bd / 2, bw * 0.32, 0, 7);
    c.stroke();
    c.fillStyle = '#e5484d';
    c.fillRect(bx + bw * 0.44, by + bd * 0.3, bw * 0.12, bd * 0.4);
    c.fillRect(bx + bw * 0.3, by + bd * 0.44, bw * 0.4, bd * 0.12);
    CURM = null;
  });
  const wx = x + W * 0.6,
    wy = y + W * 0.1;
  D.add(wx + W * 0.16, wy + W * 0.22, () => {
    box3(c, wx, wy, W * 0.32, W * 0.44, 0, W * 0.3, '#eef2f6', '#dfe6ee', 1);
    owins(c, wx, wy, W * 0.32, W * 0.44, 0, W * 0.3, 1, '#9fc8ea');
    faceDo(c, wx, wy, W * 0.32, W * 0.44, () => {
      c.fillStyle = '#e5484d';
      c.fillRect(wx, wy + W * 0.44 - W * 0.26, W * 0.32, W * 0.03);
    });
  });
  D.add(x + W * 0.35, y + W * 0.62, () =>
    box3(c, x + W * 0.22, y + W * 0.58, W * 0.26, W * 0.1, W * 0.14, W * 0.03, '#e5484d', '#c0392b', 0)
  );
  const am = Math.sin(t * 0.3) > -0.2;
  if (am) {
    const ax = x + W * 0.72,
      ay = y + W * 0.7;
    D.add(ax, ay, () => {
      miniCar(c, ax, ay, W * 0.1, W * 0.18, '#ffffff', 1);
      cbLamp(c, ax + W * 0.05, ay + W * 0.08, W * 0.08, ((t * 5) | 0) % 2 ? '#e5484d' : '#3d8bfd', 1, S);
    });
  }
  D.run();
}
