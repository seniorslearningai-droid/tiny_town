function drawManufacturingPlant(c, m, bx, by, bw, bd, S, t, sd, l) {
  const lw2 = Math.max(1, S * 0.02),
    h = S * (0.24 + l * 0.03);
  if (m === 'saw') {
    box3(c, bx, by, bw * 0.6, bd, 0, h, '#8a5a3c', '#a0703f', 1);
    gable(c, bx, by, bw * 0.6, bd, h, S * 0.1, '#5d6670', '#4a5560', '#a0703f');
    for (let r = 0; r < 3; r++)
      for (let k = 0; k < 4 - r; k++) {
        const px = bx + bw * (0.68 + k * 0.075 + r * 0.04),
          py = by + bd * 0.75;
        box3(c, px, py - bd * 0.5, bw * 0.06, bd * 0.5, r * S * 0.05, S * 0.05, '#c9a27e', '#8a5a3c', 0);
      }
    const q = P(bx + bw * 0.3, by + bd, h * 0.5);
    scr(c, () => {
      c.strokeStyle = '#cfd5db';
      c.lineWidth = Math.max(1, S * 0.02);
      c.beginPath();
      const a = t * 8;
      for (let k = 0; k < 6; k++) {
        c.moveTo(q[0], q[1]);
        c.lineTo(q[0] + Math.cos(a + k) * S * 0.05, q[1] + Math.sin(a + k) * S * 0.05);
      }
      c.stroke();
    });
  } else if (m === 'dairy') {
    const r = Math.min(bw, bd) * 0.16;
    for (let k = 0; k < 3; k++) {
      cyl(c, bx + bw * (0.18 + k * 0.3), by + bd * 0.3, r, S * 0.5, '#f4f6f8', 0);
      cyl(c, bx + bw * (0.18 + k * 0.3), by + bd * 0.3, r, S * 0.05, '#3d8bfd', 1, S * 0.5);
    }
    box3(c, bx, by + bd * 0.55, bw, bd * 0.42, 0, h * 0.8, '#dfe6ee', '#ffffff', 1);
    faceDo(c, bx, by + bd * 0.55, bw, bd * 0.42, () => {
      c.fillStyle = '#3d8bfd';
      c.fillRect(bx, by + bd * 0.97 - h * 0.6, bw, h * 0.12);
    });
  } else if (m === 'paint') {
    box3(c, bx, by, bw, bd * 0.55, 0, h, '#b9c0c7', '#e6e8ea', 1);
    faceDo(c, bx, by, bw, bd * 0.55, () => {
      const C = ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c', '#7a5cd6'];
      for (let k = 0; k < 5; k++) {
        c.fillStyle = C[k];
        c.fillRect(bx + (bw * k) / 5, by + bd * 0.55 - h * 0.9, bw / 5, h * 0.14);
      }
    });
    for (let k = 0; k < 8; k++)
      cyl(
        c,
        bx + bw * (0.1 + (k % 4) * 0.24),
        by + bd * (0.68 + (k >> 2) * 0.16),
        Math.min(bw, bd) * 0.06,
        S * 0.08,
        ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c', '#7a5cd6', '#ff8a3c', '#14a3a3', '#ff5ac8'][k],
        0
      );
  } else if (m === 'chip') {
    box3(c, bx, by, bw, bd, 0, h * 1.1, '#eef2f6', '#ffffff', 1);
    faceDo(c, bx, by, bw, bd, () => {
      c.fillStyle = '#3d8bfd';
      c.fillRect(bx, by + bd - h * 0.75, bw, h * 0.25);
      c.fillStyle = '#9fd0ff';
      c.fillRect(bx + bw * 0.05, by + bd - h * 0.72, bw * 0.9, h * 0.18);
    });
    for (let k = 0; k < 3; k++)
      cyl(
        c,
        bx + bw * (0.2 + k * 0.3),
        by + bd * 0.4,
        Math.min(bw, bd) * 0.06,
        S * 0.12,
        '#cfd5db',
        0,
        h * 1.1
      );
    box3(c, bx + bw * 0.1, by + bd * 0.65, bw * 0.3, bd * 0.25, h * 1.1, S * 0.05, '#b9c0c7', '#9aa3ab', 0);
  } else if (m === 'textile') {
    box3(c, bx, by, bw, bd * 0.7, 0, h, '#d9c7b0', '#efe1cc', 1);
    saw(c, bx, by, bw, bd * 0.7, h, 3, '#c96f4a', '#bfe3f5', '#efe1cc');
    for (let k = 0; k < 6; k++)
      box3(
        c,
        bx + bw * (0.05 + k * 0.15),
        by + bd * 0.78,
        bw * 0.12,
        bd * 0.16,
        0,
        S * 0.06,
        ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c', '#7a5cd6', '#ff8fa3'][k],
        shade(['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c', '#7a5cd6', '#ff8fa3'][k], -0.2),
        0
      );
  } else {
    box3(c, bx, by, bw, bd * 0.6, 0, h, '#9aa3ab', '#c9d1d9', 1);
    faceDo(c, bx, by, bw, bd * 0.6, () => {
      c.fillStyle = '#e5484d';
      c.fillRect(bx, by + bd * 0.6 - h * 0.85, bw, h * 0.1);
    });
    for (let k = 0; k < 5; k++)
      cyl(c, bx + bw * (0.1 + k * 0.2), by + bd * 0.82, Math.min(bw, bd) * 0.08, S * 0.1, '#f4f4f4', 0);
    seg(c, P(bx, by + bd * 0.72, S * 0.12), P(bx + bw, by + bd * 0.72, S * 0.12), '#5d6670', lw2);
  }
}
