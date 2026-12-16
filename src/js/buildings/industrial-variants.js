const INDN = ['dock', 'pallets', 'wtower', 'yardco', 'column', 'fuel', 'blast'];
function drawIndustrialYard(c, m, bx, by, bw, bd, S, t, sd, l) {
  const lw2 = Math.max(0.8, S * 0.02),
    cl = ['#8f7f66', '#7d8a96', '#a0704f', '#4f7a8a', '#7a4f4f', '#5f7a4f', '#6b6b8a', '#b38b5a'][
      (hh(sd, 4) * 8) | 0
    ];
  if (m === 'dock') {
    /* distribution warehouse: long shed, roll-up doors, a truck backed up to each bay */ const h =
      S * (0.2 + l * 0.04);
    box3(c, bx, by, bw, bd * 0.62, 0, h, '#d9d6cf', cl, 1);
    box3(c, bx, by, bw, bd * 0.62, h, S * 0.02, '#b9bcc0', '#9aa0a8', 0);
    for (let k = 0; k < 3; k++)
      box3(
        c,
        bx + bw * (0.1 + k * 0.3),
        by + bd * 0.08,
        bw * 0.12,
        bw * 0.1,
        h + S * 0.02,
        S * 0.04,
        '#c9ced3',
        '#aab0b7',
        0
      );
    faceDo(c, bx, by, bw, bd * 0.62, () => {
      for (let k = 0; k < 4; k++) {
        c.fillStyle = '#6b7580';
        c.fillRect(bx + bw * (0.06 + k * 0.24), by + bd * 0.62 - h * 0.75, bw * 0.16, h * 0.75);
      }
    });
    for (let k = 0; k < 2 + (l > 1 ? 1 : 0); k++) {
      const tx = bx + bw * (0.08 + k * 0.3);
      box3(
        c,
        tx,
        by + bd * 0.66,
        bw * 0.18,
        bd * 0.28,
        0,
        S * 0.13,
        '#f2f2f2',
        ['#e5484d', '#3d8bfd', '#3fb85c'][(k + sd) % 3],
        0
      );
    }
    return;
  }
  if (m === 'pallets') {
    /* stacked pallets and crates, with a forklift shuttling between them */ Rc(c, bx, by, bw, bd, '#b5ad98');
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < 3; k++) {
        const px = bx + bw * (0.06 + k * 0.3),
          py = by + bd * (0.08 + r * 0.45),
          n = 1 + ((hh(sd + r * 3 + k, 6) * 3) | 0);
        for (let z = 0; z < n; z++)
          box3(
            c,
            px,
            py,
            bw * 0.22,
            bd * 0.3,
            z * S * 0.07,
            S * 0.06,
            z % 2 ? '#c79a63' : '#a87a45',
            '#8a5f3a',
            z ? 0 : 1
          );
      }
    const f = Math.sin(t * 0.8 + sd) * 0.5 + 0.5,
      fx = bx + bw * (0.1 + f * 0.7),
      fy = by + bd * 0.42;
    box3(c, fx, fy, S * 0.1, S * 0.07, 0, S * 0.06, '#f5c518', '#d9a800', 0);
    seg(c, P(fx + S * 0.1, fy, 0), P(fx + S * 0.1, fy, S * 0.14), '#333', lw2);
    seg(c, P(fx + S * 0.1, fy + S * 0.07, 0), P(fx + S * 0.1, fy + S * 0.07, S * 0.14), '#333', lw2);
    return;
  }
  if (m === 'wtower') {
    /* a tall industrial water tower on legs */ const cx = bx + bw / 2,
      cy = by + bd / 2,
      lz = S * (0.5 + l * 0.08),
      r = Math.min(bw, bd) * 0.32;
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      seg(
        c,
        P(cx + a * r * 0.9, cy + b * r * 0.9, 0),
        P(cx + a * r * 0.6, cy + b * r * 0.6, lz),
        '#7d868f',
        lw2
      );
    for (const z of [lz * 0.4, lz * 0.75]) {
      seg(c, P(cx - r * 0.8, cy - r * 0.8, z), P(cx + r * 0.8, cy + r * 0.8, z), '#9aa3ab', lw2 * 0.7);
      seg(c, P(cx + r * 0.8, cy - r * 0.8, z), P(cx - r * 0.8, cy + r * 0.8, z), '#9aa3ab', lw2 * 0.7);
    }
    cyl(c, cx, cy, r, S * 0.22, ['#e6e8ea', '#e5484d', '#3d8bfd'][(hh(sd, 5) * 3) | 0], 0, lz);
    cyl(c, cx, cy, r * 1.02, S * 0.06, '#9aa3ab', 1, lz + S * 0.22);
    return;
  }
  if (m === 'yardco') {
    /* a builder's yard: sand and gravel heaps, a small digger and a site office */ Rc(
      c,
      bx,
      by,
      bw,
      bd,
      '#c2b59b'
    );
    for (const [a, b, r2, col] of [
      [0.25, 0.3, 0.2, '#e0c27a'],
      [0.6, 0.28, 0.18, '#9a9a9a'],
      [0.3, 0.72, 0.16, '#8a6a4a'],
    ]) {
      cyl(c, bx + bw * a, by + bd * b, bw * r2, S * 0.12, col, 1);
    }
    const dx2 = bx + bw * 0.62,
      dy2 = by + bd * 0.62;
    box3(c, dx2, dy2, bw * 0.18, bd * 0.14, 0, S * 0.1, '#f5c518', '#d9a800', 0);
    seg(
      c,
      P(dx2 + bw * 0.18, dy2 + bd * 0.07, S * 0.1),
      P(dx2 + bw * 0.32, dy2 + bd * 0.07, S * (0.18 + Math.sin(t + sd) * 0.04)),
      '#d9a800',
      lw2 * 1.5
    );
    box3(c, bx + bw * 0.06, by + bd * 0.82, bw * 0.3, bd * 0.14, 0, S * 0.12, '#f2f2f2', '#3d8bfd', 0);
    return;
  }
  if (m === 'column') {
    /* refinery: tall distillation columns with platforms and pipe racks */ const n = bw > S * 0.6 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const cx = bx + bw * (0.2 + (k * 0.6) / (n - 1 || 1)),
        cy = by + bd * (0.35 + (k % 2) * 0.3),
        h = S * (0.9 + hh(sd + k, 7) * 0.5),
        r = Math.min(bw, bd) * 0.1;
      cyl(c, cx, cy, r, h, '#d9dde1');
      for (let z = 1; z < 4; z++) cyl(c, cx, cy, r * 1.35, S * 0.02, '#9aa3ab', 0, (h * z) / 4);
      if (k === 0) {
        const q = P(cx, cy, h + S * 0.05);
        scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#c8c8c8', 0.6));
      }
    }
    for (const z of [S * 0.15, S * 0.25])
      seg(c, P(bx + bw * 0.1, by + bd * 0.9, z), P(bx + bw * 0.9, by + bd * 0.9, z), '#7d868f', lw2 * 1.5);
    return;
  }
  if (m === 'fuel') {
    /* fuel depot: big round tanks inside a containment wall */ Rc(c, bx, by, bw, bd, '#a8a69e');
    box3(c, bx, by, bw, bd, 0, S * 0.03, '#bdbab0', '#9a978e', 0);
    for (const [a, b] of [
      [0.28, 0.3],
      [0.72, 0.3],
      [0.5, 0.72],
    ]) {
      const r = Math.min(bw, bd) * 0.2;
      cyl(c, bx + bw * a, by + bd * b, r, S * (0.26 + l * 0.04), '#eef0f2', 0, S * 0.03);
      cyl(c, bx + bw * a, by + bd * b, r * 1.01, S * 0.03, '#e5484d', 0, S * (0.14 + l * 0.02));
    }
    return;
  }
  if (m === 'blast') {
    /* blast furnace: a tall tapering tower, hot-blast stoves and a glowing tap */ const cx = bx + bw * 0.4,
      cy = by + bd * 0.5,
      h = S * (1 + l * 0.15),
      r = Math.min(bw, bd) * 0.2;
    box3(c, bx + bw * 0.1, by + bd * 0.2, bw * 0.6, bd * 0.6, 0, S * 0.18, '#7a6a5a', '#5f5246', 1);
    cyl(c, cx, cy, r, h, '#4a4e57', 0, S * 0.18);
    cyl(c, cx, cy, r * 0.7, S * 0.25, '#5d6670', 0, S * 0.18 + h);
    for (let k = 0; k < 3; k++)
      cyl(c, bx + bw * 0.82, by + bd * (0.2 + k * 0.3), Math.min(bw, bd) * 0.09, S * 0.7, '#8a939c', 1);
    seg(c, P(cx, cy, S * 0.18 + h), P(bx + bw * 0.82, by + bd * 0.2, S * 0.7), '#5d6670', lw2 * 2);
    const g = Math.sin(t * 3 + sd) * 0.5 + 0.5;
    Rc(c, bx + bw * 0.25, by + bd * 0.82, bw * 0.3, bd * 0.06, g > 0.5 ? '#ff8a3d' : '#ffb347');
    const q = P(cx, cy, S * 0.43 + h);
    scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#8a8a8a', 1));
    return;
  }
}
const INDY = ['brew', 'steel', 'gas', 'conv', 'robot', 'quarry', 'kiln', 'flare', 'bake', 'recy'],
  INDZ = ['saw', 'dairy', 'paint', 'chip', 'textile', 'print'];
// more industry: brewery, steel mill, gas spheres, conveyor, robot factory, gravel quarry, brick kilns, refinery flare, food plant, recycling yard
function drawHeavyIndustry(c, m, bx, by, bw, bd, S, t, sd, l) {
  const lw2 = Math.max(1, S * 0.02),
    mn = Math.min(bw, bd);
  if (m === 'brew') {
    const hw = bw * 0.55,
      h = S * (0.26 + l * 0.03);
    box3(c, bx, by + bd * 0.2, hw, bd * 0.8, 0, h, '#8f4a35', '#a0583f', 1);
    gable(c, bx, by + bd * 0.2, hw, bd * 0.8, h, S * 0.1, '#4a4e57', '#3a3f4a', '#a0583f');
    doors(c, bx, by + bd * 0.2, hw, bd * 0.8, h, 1, '#5d4030');
    const kr = Math.min(bw * 0.12, bd * 0.18);
    for (let k = 0; k < 3; k++) {
      const kx = bx + hw + kr * 1.3 + (k % 2) * kr * 1.6,
        ky = by + bd * (0.22 + k * 0.28);
      cyl(c, kx, ky, kr, S * 0.3, '#c9783a', 1);
    }
    seg(
      c,
      P(bx + hw, by + bd * 0.4, S * 0.2),
      P(bx + hw + kr * 1.3, by + bd * 0.22, S * 0.2),
      '#b0b8c0',
      lw2
    );
    const sp = P(bx + hw * 0.3, by + bd * 0.5, h + S * 0.1);
    scr(c, () => smoke(c, sp[0], sp[1], S, t + sd, '#e8e8e8', 0.5));
    return;
  }
  if (m === 'steel') {
    const h = S * (0.38 + l * 0.05);
    box3(c, bx, by + bd * 0.25, bw * 0.8, bd * 0.75, 0, h, '#3a3f4a', '#4a4e57', 1);
    faceDo(c, bx, by + bd * 0.25, bw * 0.8, bd * 0.75, () => {
      const fy = by + bd,
        g = 0.6 + 0.4 * Math.sin(t * 7 + sd);
      c.fillStyle = `rgba(255,${(120 + 60 * g) | 0},40,1)`;
      c.fillRect(bx + bw * 0.25, fy - h * 0.5, bw * 0.3, h * 0.5);
      c.fillStyle = '#2b2f36';
      c.fillRect(bx, fy - h * 0.75, bw * 0.8, h * 0.04);
    });
    for (let k = 0; k < 4; k++) {
      const ph = (t * 1.3 + k * 0.25 + sd) % 1,
        q = P(bx + bw * (0.3 + k * 0.06), by + bd + S * 0.05 * ph, h * 0.2 + S * 0.25 * ph * (1 - ph) * 2);
      scr(c, () => {
        c.fillStyle = '#ffcf5a';
        c.fillRect(q[0] - 1, q[1] - 1, 2, 2);
      });
    }
    for (const fx of [0.86, 0.95]) {
      cyl(c, bx + bw * fx, by + bd * 0.3, S * 0.045, S * (0.85 + l * 0.1), '#5d6670');
      const q = P(bx + bw * fx, by + bd * 0.3, S * (0.85 + l * 0.1));
      scr(c, () => smoke(c, q[0], q[1], S, t + fx * 5 + sd, '#6b6b6b', 0.7));
    }
    return;
  }
  if (m === 'gas') {
    const r = mn * 0.28;
    for (const [fx, fy] of [
      [0.3, 0.32],
      [0.7, 0.68],
    ]) {
      const cx = bx + bw * fx,
        cy = by + bd * fy,
        zc = r * 1.15;
      for (const [a, b] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        seg(
          c,
          P(cx + a * r * 0.6, cy + b * r * 0.6, 0),
          P(cx + a * r * 0.5, cy + b * r * 0.5, zc),
          '#8a939c',
          lw2
        );
      const q = P(cx, cy, zc),
        e = P(cx + r, cy, zc),
        rr = Math.hypot(e[0] - q[0], e[1] - q[1]) * 1.05;
      scr(c, () => {
        const g = c.createRadialGradient(q[0] - rr * 0.35, q[1] - rr * 0.4, rr * 0.1, q[0], q[1], rr);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(1, tc_(hh(sd, 3) < 0.5 ? '#cfd8e0' : '#9fd3c7'));
        c.fillStyle = g;
        c.beginPath();
        c.arc(q[0], q[1], rr, 0, 7);
        c.fill();
        c.strokeStyle = 'rgba(0,0,0,.25)';
        c.lineWidth = 1;
        c.stroke();
      });
    }
    return;
  }
  if (m === 'conv') {
    const ax = bw >= bd,
      L = ax ? bw : bd;
    box3(c, bx + bw * 0.62, by + bd * 0.05, bw * 0.34, bd * 0.4, 0, S * 0.35, '#b0b8c0', '#8a939c', 1);
    const pts = [
      P(bx + bw * 0.1, by + bd * 0.85, 0),
      P(bx + bw * 0.35, by + bd * 0.85, 0),
      P(bx + bw * 0.22, by + bd * 0.85, S * 0.22),
    ];
    setM(c, SCR);
    poly(c, pts, '#a39887');
    const z = S * 0.12,
      x0 = bx + bw * 0.15,
      y0 = by + bd * 0.6,
      x1 = bx + bw * 0.75,
      y1 = by + bd * 0.3;
    seg(c, P(x0, y0, z), P(x1, y1, z + S * 0.2), '#3a3f4a', Math.max(2, S * 0.05));
    for (let k = 0; k < 4; k++) {
      const f = (t * 0.15 + k / 4) % 1,
        px = x0 + (x1 - x0) * f,
        py = y0 + (y1 - y0) * f,
        q = P(px, py, z + S * 0.2 * f + S * 0.02);
      scr(c, () => {
        c.fillStyle = '#8a5f3a';
        c.fillRect(q[0] - 2, q[1] - 3, 4, 3);
      });
    }
    for (const f of [0, 0.5, 1])
      seg(
        c,
        P(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 0),
        P(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, z + S * 0.2 * f),
        '#8a939c',
        lw2
      );
    return;
  }
  if (m === 'robot') {
    const h = S * (0.3 + l * 0.04);
    box3(c, bx, by, bw, bd * 0.62, 0, h, '#f4f6f8', '#e3e8ee', 1);
    setM(c, roofM(h));
    c.fillStyle = '#8fc3e8';
    const n = Math.max(2, Math.round((bw / S) * 4));
    for (let k = 0; k < n; k++)
      c.fillRect(bx + (bw * (k + 0.2)) / n, by + bd * 0.08, (bw / n) * 0.4, bd * 0.46);
    CURM = null;
    faceDo(c, bx, by, bw, bd * 0.62, () => {
      c.fillStyle = '#3d8bfd';
      c.fillRect(bx, by + bd * 0.62 - h * 0.85, bw, h * 0.08);
      c.fillStyle = '#2d3440';
      c.fillRect(bx + bw * 0.6, by + bd * 0.62 - h * 0.6, bw * 0.25, h * 0.6);
    });
    const ax2 = bx + bw * 0.3,
      ay = by + bd * 0.82,
      a1 = Math.sin(t * 1.6 + sd) * 0.6,
      j = [ax2 + Math.cos(a1) * S * 0.12, ay, S * 0.2 + Math.sin(a1) * S * 0.05];
    cyl(c, ax2, ay, S * 0.05, S * 0.06, '#555');
    seg(c, P(ax2, ay, S * 0.06), P(j[0], j[1], j[2]), '#ff8a3d', Math.max(1.5, S * 0.035));
    seg(
      c,
      P(j[0], j[1], j[2]),
      P(j[0] + S * 0.1, j[1], j[2] - S * 0.1 - Math.abs(a1) * S * 0.05),
      '#ff8a3d',
      Math.max(1.2, S * 0.028)
    );
    box3(c, bx + bw * 0.5, by + bd * 0.75, bw * 0.2, bd * 0.15, 0, S * 0.06, '#9fb4c8', '#7d8a96', 0);
    return;
  }
  if (m === 'quarry') {
    Rc(c, bx, by, bw, bd, '#cdb98f');
    const cols = ['#a39887', '#c2a878', '#8e8a80'];
    for (let k = 0; k < 3; k++) {
      const cx = bx + bw * (0.25 + k * 0.25),
        cy = by + bd * (0.3 + (k % 2) * 0.35),
        r = mn * 0.18,
        hh3 = S * (0.18 + hh(sd, k) * 0.1);
      const L0 = P(cx - r, cy, 0),
        R0 = P(cx + r, cy, 0),
        T0 = P(cx, cy, hh3);
      setM(c, SCR);
      poly(c, [L0, R0, T0], tc_(cols[k]));
      poly(c, [P(cx, cy + r * 0.6, 0), R0, T0], shade(cols[k], -0.15));
    }
    const ex = bx + bw * 0.75,
      ey = by + bd * 0.78;
    box3(c, ex - S * 0.08, ey - S * 0.06, S * 0.16, S * 0.12, S * 0.03, S * 0.1, '#f5c518', '#d9a800', 0);
    const sw = Math.sin(t + sd) * 0.3;
    seg(
      c,
      P(ex, ey, S * 0.12),
      P(ex - S * 0.15, ey - S * 0.1 * sw, S * 0.25),
      '#d9a800',
      Math.max(1.2, S * 0.03)
    );
    seg(
      c,
      P(ex - S * 0.15, ey - S * 0.1 * sw, S * 0.25),
      P(ex - S * 0.25, ey, S * 0.08),
      '#d9a800',
      Math.max(1.2, S * 0.03)
    );
    return;
  }
  if (m === 'kiln') {
    const r = mn * 0.17;
    for (let k = 0; k < 3; k++) {
      const cx = bx + bw * (0.22 + k * 0.28),
        cy = by + bd * (0.4 + (k % 2) * 0.25);
      cyl(c, cx, cy, r, S * 0.1, '#b5654a', 1);
    }
    cyl(c, bx + bw * 0.85, by + bd * 0.2, S * 0.05, S * 0.7, '#8f4a35');
    const q = P(bx + bw * 0.85, by + bd * 0.2, S * 0.7);
    scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#8a8a8a', 0.6));
    for (let k = 0; k < 4; k++)
      box3(
        c,
        bx + bw * (0.1 + k * 0.15),
        by + bd * 0.82,
        bw * 0.12,
        bd * 0.12,
        0,
        S * 0.06,
        '#c9785a',
        '#a0583f',
        0
      );
    return;
  }
  if (m === 'flare') {
    const cx = bx + bw * 0.5,
      cy = by + bd * 0.5,
      h = S * (1 + l * 0.15);
    for (const [dx, dy] of [
      [-1, 0],
      [1, 0],
      [0, 1],
    ])
      seg(c, P(cx + dx * mn * 0.35, cy + dy * mn * 0.35, 0), P(cx, cy, h * 0.6), '#9aa3ab', lw2);
    cyl(c, cx, cy, S * 0.05, h, '#c9ced4');
    for (const f of [0.35, 0.7]) cyl(c, cx, cy, S * 0.09, S * 0.02, '#e5484d', 0, h * f);
    const q = P(cx, cy, h);
    scr(c, () => flame(c, q[0], q[1] - S * 0.05, S * 0.12, t + sd));
    box3(c, bx + bw * 0.05, by + bd * 0.7, bw * 0.3, bd * 0.25, 0, S * 0.12, '#d9dde1', '#b9c0c7', 1);
    return;
  }
  if (m === 'bake') {
    const h = S * (0.24 + l * 0.03);
    box3(c, bx, by, bw, bd * 0.6, 0, h, '#fffaf0', '#f1e6d2', 1);
    gable(c, bx, by, bw, bd * 0.6, h, S * 0.06, '#e8a91c', '#c98d10', '#f1e6d2');
    faceDo(c, bx, by, bw, bd * 0.6, () => {
      c.fillStyle = '#e5484d';
      c.fillRect(bx + bw * 0.08, by + bd * 0.6 - h * 0.88, bw * 0.84, h * 0.16);
      c.fillStyle = '#8fc3e8';
      for (let k = 0; k < 3; k++)
        c.fillRect(bx + bw * (0.1 + k * 0.3), by + bd * 0.6 - h * 0.6, bw * 0.18, h * 0.3);
    });
    for (let k = 0; k < 2; k++) {
      if (Math.sin(t * 0.3 + sd + k * 2) < -0.3) continue;
      miniCar(c, bx + bw * (0.2 + k * 0.4), by + bd * 0.72, S * 0.16, S * 0.1, '#ffffff', 0);
    }
    const q = P(bx + bw * 0.8, by + bd * 0.3, h + S * 0.12);
    scr(c, () => smoke(c, q[0], q[1], S, t + sd, '#f4f4f4', 0.4));
    return;
  }
  if (m === 'recy') {
    box3(c, bx + bw * 0.45, by, bw * 0.55, bd * 0.55, 0, S * 0.28, '#3fb85c', '#2f8a3f', 1);
    faceDo(c, bx + bw * 0.45, by, bw * 0.55, bd * 0.55, () => {
      c.fillStyle = '#ffffff';
      c.font = '700 ' + Math.max(6, S * 0.14) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('♻', bx + bw * 0.72, by + bd * 0.55 - S * 0.08);
    });
    const bc = ['#3fb85c', '#3d8bfd', '#f5c518', '#e5484d'];
    for (let k = 0; k < 8; k++) {
      const px = bx + bw * (0.05 + (k % 4) * 0.1),
        py = by + bd * (0.2 + (k >> 2) * 0.25);
      box3(c, px, py, bw * 0.08, bd * 0.12, 0, S * 0.08, shade(bc[k % 4], 0.2), bc[k % 4], 0);
    }
    const pts = [
      P(bx + bw * 0.5, by + bd * 0.9, 0),
      P(bx + bw * 0.9, by + bd * 0.9, 0),
      P(bx + bw * 0.7, by + bd * 0.9, S * 0.16),
    ];
    setM(c, SCR);
    poly(c, pts, '#8a7f6e');
    return;
  }
}
function drawProcessingPlant(c, m, bx, by, bw, bd, S, t, sd, l) {
  if (m === 'pump') {
    const px = bx + bw / 2,
      py = by + bd / 2,
      h = S * 0.22;
    box3(c, bx + bw * 0.1, by + bd * 0.35, bw * 0.8, bd * 0.3, 0, S * 0.04, '#7d868f', '#5d5a55', 1);
    seg(c, P(px, py, 0), P(px, py, h), '#3a3f4a', Math.max(1, S * 0.04));
    const an = Math.sin(t * 1.6 + sd) * 0.35,
      dx = Math.cos(an) * bw * 0.4,
      dz = Math.sin(an) * bw * 0.4;
    const A2 = P(px - dx, py, h - dz),
      B2 = P(px + dx, py, h + dz);
    seg(c, A2, B2, '#e8a91c', Math.max(1.5, S * 0.05));
    scr(c, () => {
      c.fillStyle = tc_('#e8a91c');
      c.beginPath();
      c.arc(B2[0], B2[1] + S * 0.03, S * 0.05, 0, 7);
      c.fill();
    });
    seg(c, P(px + dx, py, h + dz), P(px + bw * 0.4, py, S * 0.03), '#333', Math.max(0.7, S * 0.012));
    box3(c, px - bw * 0.42, py - S * 0.04, S * 0.08, S * 0.08, 0, S * 0.1, '#5d5a55', '#3a3f4a', 0);
  } else if (m === 'solar') {
    const h = S * (0.2 + l * 0.04);
    box3(c, bx, by, bw, bd, 0, h, '#d8d2c4', '#c9cfd6', 1);
    doors(c, bx, by, bw, bd, h, Math.max(1, Math.round((bw / S) * 2)), '#5d5a55');
    setM(c, roofM(h));
    const nx = Math.max(2, Math.round((bw / S) * 4)),
      ny = Math.max(1, Math.round((bd / S) * 3));
    for (let a = 0; a < nx; a++)
      for (let b = 0; b < ny; b++) {
        c.fillStyle = '#2b4c86';
        c.fillRect(
          bx + (bw * (a + 0.1)) / nx,
          by + (bd * (b + 0.12)) / ny,
          (bw * 0.8) / nx,
          (bd * 0.76) / ny
        );
        c.fillStyle = 'rgba(255,255,255,.25)';
        c.fillRect(bx + (bw * (a + 0.1)) / nx, by + (bd * (b + 0.12)) / ny, (bw * 0.8) / nx, (bd * 0.1) / ny);
      }
    CURM = null;
  } else if (m === 'vats') {
    const n = Math.max(2, Math.round((bw / S) * 3)),
      r = Math.min((bw / n) * 0.4, bd * 0.4),
      D = createDrawQueue();
    for (let k = 0; k < n; k++) {
      const px = bx + (bw * (k + 0.5)) / n,
        py = by + bd * 0.5;
      D.add(px, py, () =>
        cyl(c, px, py, r, S * (0.3 + l * 0.05), ['#c87533', '#d9a066', '#b8b1a7'][k % 3], 1)
      );
    }
    D.run();
    seg(
      c,
      P(bx, by + bd * 0.5, S * 0.25),
      P(bx + bw, by + bd * 0.5, S * 0.25),
      '#8a8580',
      Math.max(1, S * 0.025)
    );
  } else if (m === 'green') {
    const h = S * 0.18;
    Rc(c, bx, by, bw, bd, '#7fbf6a');
    const rows = Math.max(2, Math.round((bd / S) * 4));
    setM(c, GM);
    for (let r = 0; r < rows; r++) {
      c.fillStyle = r % 2 ? '#4f9e3a' : '#6fb85a';
      c.fillRect(bx + bw * 0.05, by + (bd * (r + 0.2)) / rows, bw * 0.9, (bd * 0.5) / rows);
    }
    CURM = null;
    c.globalAlpha = 0.55;
    box3(c, bx, by, bw, bd, 0, h, '#e8f6ef', '#cfeedd', 0);
    gable(c, bx, by, bw, bd, h, h * 0.5, '#e8f6ef', '#d6efe2', '#cfeedd');
    c.globalAlpha = 1;
  } else if (m === 'mill') {
    const h = S * (0.26 + l * 0.04);
    box3(c, bx + bw * 0.45, by + bd * 0.1, bw * 0.5, bd * 0.5, 0, h, '#9a7b4f', '#b48a52', 1);
    gable(c, bx + bw * 0.45, by + bd * 0.1, bw * 0.5, bd * 0.5, h, h * 0.4, '#6b6b6b', '#555', '#b48a52');
    drawIndustrialModule(c, 'logs', bx, by + bd * 0.62, bw, bd * 0.36, S, t, sd, l);
    seg(
      c,
      P(bx + bw * 0.1, by + bd * 0.35, S * 0.02),
      P(bx + bw * 0.45, by + bd * 0.35, h * 0.6),
      '#5d5a55',
      Math.max(1, S * 0.035)
    );
    const sm = P(bx + bw * 0.8, by + bd * 0.3, h + h * 0.4);
    scr(c, () => smoke(c, sm[0], sm[1], S, t + sd, '#d8d2c4', 1));
  } else if (m === 'chem') {
    const D = createDrawQueue();
    for (let k = 0; k < 3; k++) {
      const px = bx + bw * (0.2 + k * 0.3),
        py = by + bd * (0.3 + (k % 2) * 0.35),
        hc = S * (0.6 + k * 0.15 + l * 0.05);
      D.add(px, py, () => {
        cyl(c, px, py, S * 0.06, hc, ['#e6e8ea', '#c4ccd3', '#f2f2f2'][k]);
        for (let q = 1; q < 4; q++) {
          const b = P(px, py, (hc * q) / 4);
          scr(c, () => {
            c.fillStyle = '#7d868f';
            c.fillRect(b[0] - S * 0.075, b[1] - 1, S * 0.15, 2);
          });
        }
      });
    }
    const fx = bx + bw * 0.9,
      fy = by + bd * 0.15,
      fh = S * (1 + l * 0.1);
    D.add(fx, fy, () => {
      seg(c, P(fx, fy, 0), P(fx, fy, fh), '#5d5a55', Math.max(1, S * 0.03));
      const tp = P(fx, fy, fh);
      scr(c, () => {
        const fl = S * (0.1 + 0.05 * Math.sin(t * 9 + sd));
        c.fillStyle = '#ff8a1f';
        c.beginPath();
        c.moveTo(tp[0] - S * 0.03, tp[1]);
        c.quadraticCurveTo(tp[0], tp[1] - fl * 2, tp[0] + S * 0.03, tp[1]);
        c.fill();
        c.fillStyle = '#ffd34a';
        c.beginPath();
        c.moveTo(tp[0] - S * 0.015, tp[1]);
        c.quadraticCurveTo(tp[0], tp[1] - fl, tp[0] + S * 0.015, tp[1]);
        c.fill();
      });
    });
    D.run();
  }
}
