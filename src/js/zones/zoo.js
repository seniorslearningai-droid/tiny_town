/* split the zone into squares: one main attraction first, then smaller ones; leftover squares become paths and gardens */
/* a mega zoo (64 squares or more) is laid out like a big real zoo: two main paths cross it, and each quarter is a themed area with its own animals */
/* each area has its own exhibits and none is shared, so a mega zoo shows each exhibit once (its showpiece first) */
const ZAREA = [
  { n: 'AFRICA', col: '#e8a91c', v: [13, 0, 1, 6, 10, 19, 26, 24, 20] },
  { n: 'ASIA & AUSTRALIA', col: '#e5484d', v: [11, 7, 9, 25, 18, 3] },
  { n: 'OCEANS', col: '#3d8bfd', v: [16, 2, 4, 15, 21, 8] },
  { n: 'AMERICAS', col: '#3fb85c', v: [17, 22, 23, 14, 12, 27, 5] },
];
const zArea = (C, x, y) => ZAREA[((x > C.zq.mx ? 1 : 0) + (y > C.zq.my ? 2 : 0) + C.zq.rot) % 4];
/* the main paths of a mega zoo: lamps with banners in the colour of the area beside them, benches, kiosks and visitors; where they cross, a fountain and a signpost to the four areas */
function zooPath(c, C, i, px, py, S, t) {
  const x = i % COLS,
    y = (i / COLS) | 0,
    { mx, my } = C.zq;
  if (x === mx && y === my) {
    cyl(c, px + S * 0.5, py + S * 0.5, S * 0.34, S * 0.06, '#cfd6dc');
    cyl(c, px + S * 0.5, py + S * 0.5, S * 0.28, S * 0.02, '#64b8ec', 0, S * 0.06);
    cyl(c, px + S * 0.5, py + S * 0.5, S * 0.06, S * 0.2, '#e9eef2', 0, S * 0.06);
    const j = Math.abs(Math.sin(t * 3)) * S * 0.1;
    sdot(c, P(px + S * 0.5, py + S * 0.5, S * 0.3 + j), Math.max(1.2, S * 0.035), '#e6f6ff');
    const sx = px + S * 0.85,
      sy = py + S * 0.85;
    seg(c, P(sx, sy, 0), P(sx, sy, S * 0.5), '#6b4a30', Math.max(1, S * 0.03));
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].forEach(([a, b], k) => {
      const A = zArea(C, mx + a, my + b),
        q = P(sx, sy, S * (0.46 - k * 0.09));
      scr(c, () => {
        /* the area's name only shows when zoomed in far enough to read it; otherwise just its coloured flag */ const big =
            S >= 55,
          fs = S * 0.075;
        c.font = '700 ' + fs + 'px Fredoka';
        const bw = big ? Math.max(S * 0.3, c.measureText(A.n).width + S * 0.06) : S * 0.3,
          bh = big ? fs * 1.4 : S * 0.07;
        c.fillStyle = A.col;
        c.fillRect(q[0] + (a < 0 ? -bw : 0), q[1] - bh / 2, bw, bh);
        if (!big) return;
        c.fillStyle = '#fff';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(A.n, q[0] + (a < 0 ? -bw / 2 : bw / 2), q[1] + fs * 0.05);
      });
    });
    return;
  }
  const vert = x === mx,
    A1 = vert ? zArea(C, x - 1, y) : zArea(C, x, y - 1),
    A2 = vert ? zArea(C, x + 1, y) : zArea(C, x, y + 1),
    k = hh(i, 84);
  for (const [f, A] of [
    [0.1, A1],
    [0.9, A2],
  ])
    if ((x + y) % 2 === 0) {
      const lx = vert ? px + S * f : px + S * 0.5,
        ly = vert ? py + S * 0.5 : py + S * f;
      uLamp(c, lx, ly, S, t);
      const q = P(lx, ly, S * 0.32);
      scr(c, () => {
        c.fillStyle = A.col;
        c.fillRect(q[0] + S * 0.01, q[1] - S * 0.02, S * 0.06, S * 0.1);
      });
    }
  if (k < 0.25) {
    const bx = vert ? px + S * 0.12 : px + S * 0.4,
      by = vert ? py + S * 0.4 : py + S * 0.12;
    box3(c, bx, by, S * 0.2, S * 0.2, 0, S * 0.18, '#ffffff', '#e8eef2', 1);
    box3(
      c,
      bx - S * 0.02,
      by - S * 0.02,
      S * 0.24,
      S * 0.24,
      S * 0.18,
      S * 0.04,
      A1.col,
      shade(A1.col, -0.2),
      0
    );
  } else if (k < 0.5) uBench(c, vert ? px + S * 0.12 : px + S * 0.5, vert ? py + S * 0.5 : py + S * 0.12, S);
  for (let q = 0; q < 2; q++) {
    const u = (((t * 0.05 * (q ? 1 : -1) + hh(i + q, 85)) % 1) + 1) % 1,
      wx = vert ? px + S * (0.38 + q * 0.24) : px + u * S,
      wy = vert ? py + u * S : py + S * (0.38 + q * 0.24);
    zPpl(c, wx, wy, S, CROWD[(i + q) % CROWD.length]);
  }
}
/* a picnic spot: tables with benches on the grass, umbrellas, a barbecue and families */
function zPicnic(c, px, py, S, t, i) {
  Rc(c, px + S * 0.04, py + S * 0.04, S * 0.92, S * 0.92, '#7fcf5f');
  for (const [fx, fy] of [
    [0.28, 0.3],
    [0.7, 0.62],
  ]) {
    const tx = px + S * fx,
      ty = py + S * fy;
    box3(c, tx - S * 0.14, ty - S * 0.13, S * 0.28, S * 0.04, 0, S * 0.05, '#a0703f', '#7d5530', 0);
    box3(c, tx - S * 0.14, ty + S * 0.09, S * 0.28, S * 0.04, 0, S * 0.05, '#a0703f', '#7d5530', 0);
    box3(c, tx - S * 0.14, ty - S * 0.07, S * 0.28, S * 0.14, S * 0.09, S * 0.02, '#b8844f', '#8a5f3a', 0);
    zUmb(c, tx, ty, S * 0.5, ['#e5484d', '#3d8bfd', '#f5c518'][((i + fx * 10) | 0) % 3], t);
    for (let q = 0; q < 2; q++)
      zPpl(c, tx - S * 0.08 + q * S * 0.16, ty + S * 0.16, S, CROWD[(i + q) % CROWD.length]);
  }
  box3(c, px + S * 0.68, py + S * 0.18, S * 0.1, S * 0.1, 0, S * 0.1, '#2b2f36', '#1d2026', 0);
  for (let q = 0; q < 3; q++) {
    const pp = P(px + S * 0.73, py + S * 0.22, S * 0.14 + ((t * 0.6 + q / 3) % 1) * S * 0.3);
    c.globalAlpha = 0.4;
    sdot(c, pp, Math.max(1, S * 0.03), '#dddddd');
    c.globalAlpha = 1;
  }
  treeAt(c, px + S * 0.15, py + S * 0.82, S * 0.12);
}
/* zoo animals drawn as side-view figures that face where they walk: elephant, giraffe, zebra, rhino, lion, lioness, tiger, brown and polar bear, panda, penguin, flamingo, monkey, hippo, crocodile, sheep, goat, pig and parrot */
function zAnimal(c, k, px, py, u, f, t, ph, z) {
  const b = P(px, py, z || 0);
  scr(c, () => {
    c.save();
    c.translate(b[0], b[1]);
    const E = (x, y, rx, ry, col, rot) => {
        c.fillStyle = col;
        c.beginPath();
        c.ellipse(x * u, y * u, rx * u, ry * u, rot || 0, 0, 7);
        c.fill();
      },
      L = (x0, y0, x1, y1, w, col) => {
        c.strokeStyle = col;
        c.lineWidth = Math.max(1, w * u);
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(x0 * u, y0 * u);
        c.lineTo(x1 * u, y1 * u);
        c.stroke();
      },
      Q = (x0, y0, cx, cy, x1, y1, w, col) => {
        c.strokeStyle = col;
        c.lineWidth = Math.max(1, w * u);
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(x0 * u, y0 * u);
        c.quadraticCurveTo(cx * u, cy * u, x1 * u, y1 * u);
        c.stroke();
      },
      wk = Math.sin(t * 5 + ph) * 0.05,
      legs = (xs, y0, len, w, col) =>
        xs.forEach((x, i) => L(x + (i % 2 ? wk : -wk), y0, x + (i % 2 ? -wk : wk), y0 + len, w, col)),
      eye = (x, y) => E(x, y, 0.025, 0.025, '#1d2026');
    if (k !== 'parrot') E(0, 0, k === 'croc' ? 0.6 : 0.4, 0.07, 'rgba(0,0,0,.18)');
    if (k === 'peng' || k === 'kid') c.rotate(Math.sin(t * 6 + ph) * 0.12);
    c.scale(f < 0 ? -1 : 1, 1);
    if (k === 'ele') {
      const g = '#9aa0a8',
        g2 = '#80868d';
      legs([-0.3, -0.14, 0.12, 0.28], -0.4, 0.4, 0.12, g2);
      L(-0.4, -0.55, -0.47, -0.3, 0.03, g2);
      E(0, -0.52, 0.42, 0.27, g);
      E(0.42, -0.64, 0.2, 0.2, g);
      E(0.31, -0.62, 0.13, 0.2, g2);
      const sw = Math.sin(t * 1.5 + ph) * 0.1;
      Q(0.56, -0.6, 0.7, -0.35, 0.62 + sw, -0.08, 0.09, g);
      L(0.52, -0.5, 0.63, -0.44, 0.035, '#fffbe8');
      eye(0.48, -0.7);
    } else if (k === 'gir') {
      const g = '#e8b84a',
        d = '#a8642a',
        n = Math.sin(t * 0.8 + ph) * 0.05;
      legs([-0.24, -0.12, 0.14, 0.26], -0.6, 0.6, 0.05, '#c4932f');
      L(-0.33, -0.7, -0.4, -0.45, 0.025, '#c4932f');
      E(0, -0.7, 0.34, 0.17, g);
      L(0.22, -0.76, 0.42, -1.5 + n, 0.11, g);
      E(0.5, -1.52 + n, 0.14, 0.06, g, 0.25);
      L(0.44, -1.58 + n, 0.43, -1.7 + n, 0.025, d);
      L(0.48, -1.58 + n, 0.48, -1.7 + n, 0.025, d);
      eye(0.5, -1.56 + n);
      for (const [x, y] of [
        [-0.2, -0.72],
        [-0.05, -0.78],
        [0.1, -0.7],
        [0.2, -0.78],
        [-0.12, -0.62],
        [0.05, -0.62],
        [0.28, -0.95],
        [0.34, -1.15],
        [0.38, -1.35],
      ])
        E(x, y, 0.05, 0.035, d);
    } else if (k === 'zeb') {
      const w = '#f4f4f4',
        d = '#1d2026';
      legs([-0.24, -0.12, 0.14, 0.26], -0.4, 0.4, 0.06, w);
      E(0, -0.48, 0.36, 0.18, w);
      for (const x of [-0.24, -0.13, -0.02, 0.09, 0.2]) {
        const h = 0.17 * Math.sqrt(Math.max(0, 1 - (x / 0.36) ** 2));
        L(x, -0.48 - h * 0.9, x + 0.03, -0.48 + h * 0.6, 0.035, d);
      }
      L(0.24, -0.56, 0.4, -0.84, 0.12, w);
      L(0.21, -0.62, 0.36, -0.9, 0.035, d);
      L(0.3, -0.68, 0.36, -0.66, 0.025, d);
      E(0.47, -0.84, 0.13, 0.06, w, 0.6);
      E(0.54, -0.77, 0.045, 0.04, d);
      L(-0.35, -0.5, -0.42, -0.3, 0.025, d);
      eye(0.44, -0.87);
    } else if (k === 'rhino') {
      const g = '#9a9590',
        g2 = '#7d7873';
      legs([-0.28, -0.12, 0.12, 0.26], -0.3, 0.3, 0.11, g2);
      E(0, -0.42, 0.4, 0.22, g);
      E(0.42, -0.42, 0.18, 0.13, g);
      c.fillStyle = '#e8e2d4';
      c.beginPath();
      c.moveTo(0.5 * u, -0.5 * u);
      c.lineTo(0.56 * u, -0.72 * u);
      c.lineTo(0.6 * u, -0.48 * u);
      c.fill();
      E(0.36, -0.56, 0.03, 0.05, g2);
      eye(0.42, -0.48);
    } else if (k === 'lion' || k === 'lioness' || k === 'tiger') {
      const g = k === 'tiger' ? '#f28c28' : '#d9a55a',
        g2 = k === 'tiger' ? '#c96f1c' : '#b9873f';
      legs([-0.26, -0.12, 0.14, 0.26], -0.3, 0.3, 0.08, g2);
      Q(-0.34, -0.4, -0.55, -0.55, -0.5, -0.25, 0.04, g2);
      if (k !== 'tiger') E(-0.5, -0.25, 0.05, 0.05, '#6b3a1a');
      E(0, -0.38, 0.36, 0.16, g);
      if (k === 'tiger') {
        E(0, -0.3, 0.28, 0.06, '#fff5e6');
        for (const x of [-0.24, -0.12, 0, 0.12, 0.22]) L(x, -0.52, x + 0.04, -0.36, 0.04, '#1d2026');
      }
      if (k === 'lion') E(0.34, -0.48, 0.21, 0.21, '#8a4a1c');
      E(0.38, -0.48, 0.13, 0.12, g);
      E(0.47, -0.44, 0.06, 0.05, '#f2d9a8');
      E(0.3, -0.58, 0.04, 0.04, g2);
      E(0.44, -0.58, 0.04, 0.04, g2);
      eye(0.42, -0.5);
      if (k === 'tiger') {
        L(0.33, -0.53, 0.36, -0.45, 0.02, '#1d2026');
        L(0.41, -0.56, 0.41, -0.5, 0.02, '#1d2026');
      }
    } else if (k === 'bear' || k === 'polar') {
      const g = k === 'bear' ? '#6b4428' : '#f4f4ef',
        g2 = k === 'bear' ? '#523218' : '#d9dbd6';
      legs([-0.26, -0.12, 0.14, 0.26], -0.25, 0.25, 0.12, g2);
      E(0, -0.4, 0.38, 0.24, g);
      E(0.4, -0.52, 0.16, 0.15, g);
      E(0.33, -0.66, 0.05, 0.05, g2);
      E(0.46, -0.67, 0.05, 0.05, g2);
      E(0.54, -0.48, 0.08, 0.06, k === 'bear' ? '#a07850' : '#e8e8e2');
      E(0.6, -0.5, 0.03, 0.025, '#1d2026');
      eye(0.44, -0.56);
    } else if (k === 'panda') {
      const w = '#f4f4f4',
        d = '#1d2026',
        ch = Math.sin(t * 3 + ph) * 0.03;
      E(0, -0.35, 0.25, 0.3, w);
      E(0.12, -0.07, 0.13, 0.08, d);
      E(-0.12, -0.07, 0.13, 0.08, d);
      E(0, -0.44, 0.27, 0.08, d);
      L(0.15, -0.45, 0.28, -0.7 + ch, 0.12, d);
      L(0.3, -0.2, 0.26, -1.0, 0.035, '#5fae3a');
      E(0.33, -0.95, 0.08, 0.03, '#7fcf5f', 0.5);
      E(0.2, -0.9, 0.07, 0.03, '#7fcf5f', -0.5);
      E(0, -0.78 + ch, 0.2, 0.17, w);
      E(-0.14, -0.93 + ch, 0.06, 0.06, d);
      E(0.14, -0.93 + ch, 0.06, 0.06, d);
      E(-0.07, -0.79 + ch, 0.05, 0.04, d, 0.5);
      E(0.07, -0.79 + ch, 0.05, 0.04, d, -0.5);
      E(0, -0.72 + ch, 0.03, 0.02, d);
    } else if (k === 'peng') {
      const d = '#1d2026';
      E(0.02, 0, 0.08, 0.03, '#f5a623');
      E(0, -0.32, 0.13, 0.3, d);
      E(0.04, -0.3, 0.08, 0.23, '#ffffff');
      L(-0.1, -0.48, -0.17, -0.22, 0.05, d);
      E(0.02, -0.63, 0.1, 0.09, d);
      c.fillStyle = '#f5a623';
      c.beginPath();
      c.moveTo(0.1 * u, -0.66 * u);
      c.lineTo(0.19 * u, -0.63 * u);
      c.lineTo(0.1 * u, -0.6 * u);
      c.fill();
      E(0.05, -0.66, 0.025, 0.025, '#ffffff');
    } else if (k === 'flam') {
      const p = '#ff8fb3',
        bn = Math.sin(t * 0.7 + ph) * 0.06;
      L(0, -0.55, 0, 0, 0.025, '#e27a9a');
      L(0, -0.55, 0.08, -0.35, 0.025, '#e27a9a');
      L(0.08, -0.35, 0, -0.32, 0.025, '#e27a9a');
      E(0, -0.62, 0.16, 0.09, p);
      E(-0.1, -0.62, 0.08, 0.05, '#f06292');
      Q(0.12, -0.66, 0.28, -0.85, 0.12 + bn, -1.0, 0.035, p);
      E(0.14 + bn, -1.0, 0.05, 0.04, p);
      L(0.17 + bn, -1.0, 0.23 + bn, -0.93, 0.03, '#1d2026');
    } else if (k === 'monkey') {
      const g = '#8a5a3c';
      Q(-0.12, -0.25, -0.35, -0.1, -0.3, -0.45, 0.03, g);
      legs([-0.06, 0.06], -0.2, 0.2, 0.05, g);
      E(0, -0.33, 0.13, 0.17, g);
      L(0.08, -0.42, 0.2, -0.25 + wk * 2, 0.04, g);
      E(0.06, -0.58, 0.11, 0.1, g);
      E(0.1, -0.56, 0.07, 0.06, '#e8c39e');
      E(-0.04, -0.6, 0.03, 0.035, '#e8c39e');
      eye(0.11, -0.6);
    } else if (k === 'hippo') {
      const g = '#8b7d8a',
        g2 = '#a8979f';
      legs([-0.26, -0.1, 0.12, 0.26], -0.18, 0.18, 0.12, '#76687a');
      E(0, -0.3, 0.42, 0.22, g);
      E(0.42, -0.32, 0.18, 0.14, g);
      E(0.56, -0.26, 0.11, 0.1, g2);
      E(0.36, -0.46, 0.03, 0.04, '#76687a');
      E(0.46, -0.46, 0.03, 0.04, '#76687a');
      eye(0.44, -0.4);
      E(0.62, -0.28, 0.02, 0.015, '#5a4c5a');
    } else if (k === 'croc') {
      const g = '#4f7a3a',
        g2 = '#3d6230',
        o = Math.max(0, Math.sin(t * 0.5 + ph)) * 0.06;
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(-0.25 * u, -0.12 * u);
      c.lineTo(-0.8 * u, -0.03 * u);
      c.lineTo(-0.25 * u, -0.02 * u);
      c.fill();
      E(0, -0.08, 0.32, 0.08, g);
      legs([-0.18, 0.16], -0.04, 0.05, 0.05, g2);
      E(0.42, -0.08 - o / 2, 0.2, 0.045, g, -o);
      E(0.45, -0.05, 0.2, 0.035, g2);
      for (let i = 0; i < 6; i++) E(-0.25 + i * 0.1, -0.15, 0.025, 0.02, g2);
      E(0.3, -0.15 - o, 0.03, 0.03, g2);
    } else if (k === 'sheep') {
      legs([-0.12, -0.04, 0.08, 0.14], -0.22, 0.22, 0.04, '#2b2f36');
      for (const [x, y] of [
        [-0.15, -0.38],
        [0, -0.42],
        [0.12, -0.38],
        [-0.07, -0.3],
        [0.07, -0.3],
        [0, -0.34],
      ])
        E(x, y, 0.12, 0.1, '#f5f5f0');
      E(0.26, -0.4, 0.07, 0.09, '#2b2f36');
      E(0.2, -0.46, 0.04, 0.02, '#2b2f36');
    } else if (k === 'goat') {
      const g = '#c9a27a';
      legs([-0.16, -0.06, 0.08, 0.16], -0.25, 0.25, 0.04, '#7a5a3a');
      E(0, -0.38, 0.24, 0.13, g);
      L(0.18, -0.42, 0.27, -0.55, 0.07, g);
      E(0.31, -0.56, 0.08, 0.07, g);
      L(0.28, -0.62, 0.22, -0.72, 0.025, '#5a4a3a');
      L(0.32, -0.62, 0.3, -0.73, 0.025, '#5a4a3a');
      L(0.35, -0.5, 0.35, -0.44, 0.025, '#f4f4f0');
      eye(0.32, -0.58);
    } else if (k === 'pig') {
      const p = '#f7a8b8';
      legs([-0.14, -0.05, 0.08, 0.15], -0.17, 0.17, 0.05, '#e88aa0');
      E(0, -0.3, 0.28, 0.17, p);
      E(0.28, -0.32, 0.11, 0.1, p);
      E(0.38, -0.3, 0.045, 0.045, '#e88aa0');
      c.fillStyle = '#e88aa0';
      c.beginPath();
      c.moveTo(0.22 * u, -0.4 * u);
      c.lineTo(0.26 * u, -0.5 * u);
      c.lineTo(0.3 * u, -0.4 * u);
      c.fill();
      c.strokeStyle = '#e88aa0';
      c.lineWidth = Math.max(1, 0.02 * u);
      c.beginPath();
      c.arc(-0.3 * u, -0.33 * u, 0.04 * u, 0, 5);
      c.stroke();
      eye(0.31, -0.35);
    } else if (k === 'kid') {
      const col = ['#e5484d', '#3d8bfd', '#f5c518'][(ph | 0) % 3];
      L(-0.04, -0.2, -0.04, 0, 0.05, '#2b2f36');
      L(0.04, -0.2, 0.04, 0, 0.05, '#2b2f36');
      E(0, -0.35, 0.09, 0.16, col);
      E(0, -0.6, 0.08, 0.08, '#e8b88a');
      E(0, -0.65, 0.08, 0.04, '#5a3a1a');
    } else if (k === 'kang') {
      c.translate(0, -Math.abs(Math.sin(t * 4 + ph)) * 0.22 * u);
      const g = '#b97a4a',
        g2 = '#9a6236';
      L(-0.05, -0.08, 0.2, 0, 0.07, g2);
      Q(-0.12, -0.25, -0.4, -0.15, -0.58, 0, 0.07, g);
      E(0, -0.45, 0.17, 0.28, g, -0.35);
      E(0.06, -0.38, 0.09, 0.16, '#e0b48a', -0.35);
      L(0.12, -0.55, 0.22, -0.45, 0.04, g2);
      E(0.2, -0.82, 0.1, 0.075, g);
      E(0.29, -0.8, 0.05, 0.035, g2);
      L(0.15, -0.88, 0.12, -1.02, 0.045, g);
      L(0.2, -0.89, 0.2, -1.03, 0.045, g);
      eye(0.24, -0.84);
    } else if (k === 'gor') {
      const g = '#2b2f36',
        g2 = '#454b54';
      L(-0.16, -0.25, -0.2, 0, 0.12, g);
      L(0.04, -0.25, 0.06, 0, 0.12, g);
      E(0, -0.42, 0.3, 0.26, g);
      L(0.2, -0.52, 0.34 + wk, -0.04, 0.13, g);
      E(-0.06, -0.45, 0.16, 0.12, g2);
      E(0.27, -0.72, 0.14, 0.14, g);
      E(0.34, -0.7, 0.08, 0.08, '#5a5f66');
      eye(0.33, -0.75);
    } else if (k === 'camel') {
      const g = '#c9a26a',
        g2 = '#a8834e';
      legs([-0.25, -0.12, 0.15, 0.27], -0.38, 0.38, 0.06, g2);
      E(0, -0.52, 0.32, 0.15, g);
      E(-0.1, -0.66, 0.12, 0.11, g);
      E(0.1, -0.67, 0.12, 0.11, g);
      Q(0.27, -0.5, 0.47, -0.58, 0.43, -0.86, 0.09, g);
      E(0.5, -0.87, 0.1, 0.06, g);
      L(-0.32, -0.5, -0.38, -0.32, 0.03, g2);
      eye(0.5, -0.9);
    } else if (k === 'ostr') {
      const s = '#e8b88a';
      L(-0.04, -0.46, -0.06 + wk, 0, 0.035, s);
      L(0.05, -0.46, 0.07 - wk, 0, 0.035, s);
      E(0, -0.56, 0.22, 0.14, '#2b2f36');
      E(-0.2, -0.62, 0.09, 0.07, '#f4f4f4');
      L(0.15, -0.6, 0.26, -1.0, 0.04, s);
      E(0.29, -1.02, 0.06, 0.05, s);
      L(0.33, -1.01, 0.39, -1.0, 0.025, '#d99a4a');
      eye(0.3, -1.04);
    } else if (k === 'seal') {
      const g = '#5a4a3e',
        g2 = '#463a30';
      E(-0.08, -0.14, 0.34, 0.12, g);
      E(0.24, -0.32, 0.12, 0.2, g, 0.3);
      E(0.34, -0.54, 0.1, 0.08, g);
      E(0.43, -0.52, 0.04, 0.03, '#2b2f36');
      E(0.2, -0.1, 0.1, 0.04, g2, 0.6);
      E(-0.42, -0.06, 0.1, 0.04, g2);
      eye(0.35, -0.58);
    } else if (k === 'wolf') {
      const g = '#8a8f96',
        g2 = '#6d737b';
      legs([-0.22, -0.1, 0.12, 0.24], -0.3, 0.3, 0.06, g2);
      Q(-0.28, -0.42, -0.5, -0.36, -0.55, -0.18, 0.07, g);
      E(0, -0.4, 0.3, 0.13, g);
      E(0.02, -0.32, 0.22, 0.06, '#c9ccd0');
      E(0.33, -0.52, 0.11, 0.09, g);
      E(0.44, -0.49, 0.07, 0.04, '#c9ccd0');
      L(0.3, -0.6, 0.29, -0.7, 0.045, g2);
      L(0.36, -0.6, 0.37, -0.7, 0.045, g2);
      eye(0.36, -0.54);
    } else if (k === 'bison') {
      const g = '#5a3a22',
        g2 = '#3a2412';
      legs([-0.26, -0.12, 0.12, 0.24], -0.26, 0.26, 0.09, g2);
      E(0, -0.42, 0.36, 0.2, g);
      E(0.16, -0.56, 0.22, 0.18, '#4a2e18');
      E(0.4, -0.38, 0.13, 0.14, g2);
      L(0.36, -0.5, 0.4, -0.6, 0.03, '#e8e2d0');
      E(0.42, -0.24, 0.06, 0.07, g2);
      eye(0.45, -0.42);
    } else if (k === 'meer') {
      const g = '#c9a26a';
      L(-0.03, -0.08, -0.18, 0, 0.03, g);
      E(0, -0.3, 0.07, 0.22, g);
      E(0.02, -0.25, 0.04, 0.12, '#e8cfa0');
      L(0.04, -0.4, 0.09, -0.32, 0.03, g);
      E(0, -0.58, 0.06, 0.06, g);
      E(0.03, -0.59, 0.04, 0.016, '#523218');
      E(0.07, -0.57, 0.03, 0.02, g);
      eye(0.03, -0.6);
    } else if (k === 'redp') {
      const g = '#c0532a',
        d = '#3a2412';
      legs([-0.18, -0.08, 0.1, 0.2], -0.2, 0.2, 0.06, d);
      Q(-0.22, -0.3, -0.45, -0.38, -0.55, -0.15, 0.1, g);
      for (const x of [-0.38, -0.48]) L(x, -0.33, x - 0.02, -0.25, 0.035, '#7a3418');
      E(0, -0.3, 0.24, 0.12, g);
      E(0.27, -0.4, 0.1, 0.09, g);
      E(0.33, -0.38, 0.05, 0.04, '#f4efe6');
      E(0.23, -0.5, 0.04, 0.04, '#f4efe6');
      eye(0.3, -0.42);
    } else if (k === 'cheet') {
      const g = '#e2b25a',
        d = '#3a2a1a';
      legs([-0.24, -0.12, 0.12, 0.24], -0.32, 0.32, 0.04, g);
      Q(-0.32, -0.42, -0.55, -0.45, -0.6, -0.25, 0.035, g);
      E(0, -0.4, 0.33, 0.1, g);
      for (const [x, y] of [
        [-0.2, -0.42],
        [-0.08, -0.45],
        [0.05, -0.42],
        [0.17, -0.45],
        [-0.14, -0.36],
        [0.1, -0.36],
      ])
        E(x, y, 0.025, 0.02, d);
      E(0.35, -0.48, 0.09, 0.075, g);
      L(0.38, -0.46, 0.41, -0.38, 0.015, d);
      eye(0.38, -0.5);
    } else if (k === 'tort') {
      const g = '#6b5a3a';
      for (const x of [-0.18, 0.15]) L(x, -0.06, x, 0, 0.07, '#8a8a6a');
      E(0, -0.16, 0.3, 0.16, g);
      E(0, -0.2, 0.2, 0.1, '#857048');
      E(-0.08, -0.26, 0.06, 0.04, '#9a8458');
      E(0.08, -0.26, 0.06, 0.04, '#9a8458');
      E(0.34, -0.12, 0.07, 0.06, '#8a8a6a');
      eye(0.37, -0.14);
    } else if (k === 'otter') {
      const g = '#6b4a30';
      L(-0.28, -0.1, -0.5, -0.04, 0.05, g);
      E(0, -0.12, 0.3, 0.09, g);
      E(0.05, -0.08, 0.2, 0.04, '#a07850');
      E(0.3, -0.18, 0.08, 0.07, g);
      E(0.37, -0.16, 0.04, 0.03, '#a07850');
      eye(0.32, -0.2);
    } else if (k === 'parrot') {
      const cols = [
          ['#e5484d', '#3d8bfd'],
          ['#3fb85c', '#f5c518'],
          ['#3d8bfd', '#f5c518'],
          ['#f28c28', '#3fb85c'],
        ][(ph | 0) % 4],
        fl = Math.sin(t * 14 + ph) * 0.18;
      E(0, 0, 0.16, 0.07, cols[0]);
      E(0.15, -0.03, 0.06, 0.05, cols[0]);
      L(-0.15, 0, -0.3, 0.05, 0.04, cols[1]);
      c.fillStyle = cols[1];
      c.beginPath();
      c.moveTo(-0.05 * u, 0);
      c.lineTo(0.02 * u, (-0.25 - fl) * u);
      c.lineTo(0.08 * u, 0);
      c.fill();
      c.fillStyle = '#f5c518';
      c.beginPath();
      c.moveTo(0.2 * u, -0.04 * u);
      c.lineTo(0.25 * u, -0.01 * u);
      c.lineTo(0.2 * u, 0);
      c.fill();
    }
    c.restore();
  });
}
/* zoo enclosures: each one has its own ground, a fence, a name board, a visitor walk along the front and animals that wander about */
function drawZooModule(c, v, x, y, W, S, t, sd, D, X, Y) {
  const lw2 = Math.max(0.8, S * 0.015),
    U = W * 0.2;
  const wander = (k, fx, fy, rx, ry, sp, ph, us, z) => {
    const a = t * sp + ph,
      px = X(fx + Math.cos(a) * rx),
      py = Y(fy + Math.sin(a) * ry),
      q0 = P(px, py),
      q1 = P(X(fx + Math.cos(a + 0.05) * rx), Y(fy + Math.sin(a + 0.05) * ry)),
      f = q1[0] >= q0[0] ? 1 : -1;
    D.add(px, py, () => zAnimal(c, k, px, py, U * (us || 1), f, t, ph, z));
  };
  const still = (k, fx, fy, f, us, ph, z) =>
    D.add(X(fx), Y(fy), () => zAnimal(c, k, X(fx), Y(fy), U * (us || 1), f, t, ph || 0, z));
  const tree = (fx, fy, s2) => D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * (s2 || 0.16)));
  const rock = (fx, fy, w, h, col) =>
    D.add(X(fx), Y(fy), () => {
      box3(
        c,
        X(fx) - (W * w) / 2,
        Y(fy) - (W * w) / 3,
        W * w,
        W * w * 0.66,
        0,
        W * h,
        col,
        shade(col, -0.2),
        0
      );
      box3(
        c,
        X(fx) - W * w * 0.3,
        Y(fy) - W * w * 0.2,
        W * w * 0.6,
        W * w * 0.4,
        W * h,
        W * h * 0.5,
        shade(col, 0.06),
        shade(col, -0.15),
        0
      );
    });
  const sign = (txt) =>
    D.add(X(0.75), Y(0.95), () => {
      for (const ox of [0.66, 0.84])
        seg(c, P(X(ox), Y(0.93), 0), P(X(ox), Y(0.93), W * 0.1), '#6b4a30', Math.max(1, S * 0.025));
      box3(c, X(0.64), Y(0.925), W * 0.22, W * 0.015, W * 0.08, W * 0.07, '#8a5a3c', '#6b4a30', 0);
      const q = P(X(0.75), Y(0.94), W * 0.105);
      if (W * 0.045 >= 6)
        scr(c, () => {
          c.fillStyle = '#fff8e6';
          c.font = '700 ' + W * 0.045 + 'px Fredoka';
          c.textAlign = 'center';
          c.fillText(txt, q[0], q[1]);
        });
    });
  const walk = () => {
    Rc(c, X(0.04), Y(0.85), W * 0.92, W * 0.11, '#e3d3a8');
    D.add(X(0.5), Y(0.85), () => {
      seg(c, P(X(0.04), Y(0.85), W * 0.05), P(X(0.96), Y(0.85), W * 0.05), '#6b4a30', lw2);
      for (let k = 0; k < 7; k++)
        seg(c, P(X(0.05 + k * 0.15), Y(0.85), 0), P(X(0.05 + k * 0.15), Y(0.85), W * 0.05), '#6b4a30', lw2);
    });
    for (let k = 0; k < 4; k++) {
      const u = (((t * 0.03 * (k % 2 ? 1 : -1) + hh(sd + k, 890)) % 1) + 1) % 1;
      /* kept in 0..1: a plain %1 goes negative once the clock passes a few minutes and walkers left the path */ D.add(
        X(0.08 + u * 0.84),
        Y(0.9),
        () => zPpl(c, X(0.08 + u * 0.84), Y(0.9), S, CROWD[(sd + k) % CROWD.length])
      );
    }
  };
  if (v === 0) {
    /* elephants: a dusty yard with a bathing pond, a log pile and a big tree */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#c9a26a'
    );
    setM(c, GM);
    c.fillStyle = '#8a6a40';
    c.beginPath();
    c.ellipse(X(0.3), Y(0.3), W * 0.2, W * 0.14, 0, 0, 7);
    c.fill();
    c.fillStyle = '#5aa8de';
    c.beginPath();
    c.ellipse(X(0.3), Y(0.3), W * 0.17, W * 0.11, 0, 0, 7);
    c.fill();
    D.add(X(0.75), Y(0.2), () => {
      for (let k = 0; k < 3; k++)
        seg(
          c,
          P(X(0.65), Y(0.2 + k * 0.03), S * 0.04 + k * S * 0.03),
          P(X(0.85), Y(0.2 + k * 0.03), S * 0.04 + k * S * 0.03),
          '#7a5a3a',
          Math.max(2, S * 0.06)
        );
    });
    tree(0.85, 0.45, 0.22);
    wander('ele', 0.55, 0.55, 0.15, 0.1, 0.15, 0, 1.1);
    wander('ele', 0.45, 0.62, 0.12, 0.08, 0.12, 2, 1);
    wander('ele', 0.5, 0.6, 0.13, 0.09, 0.15, 0.6, 0.55);
    walk();
    sign('ELEPHANTS');
  } else if (v === 1) {
    /* savanna: giraffes, zebras and a rhino round an acacia and a termite mound */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#d9c77a'
    );
    D.add(X(0.22), Y(0.2), () => {
      seg(c, P(X(0.22), Y(0.2), 0), P(X(0.22), Y(0.2), W * 0.32), '#7a5a3a', Math.max(1.5, S * 0.04));
      cyl(c, X(0.22), Y(0.2), W * 0.16, W * 0.04, '#5f9a3a', 0, W * 0.32);
      cyl(c, X(0.22), Y(0.2), W * 0.12, W * 0.03, '#6fb04a', 0, W * 0.36);
    });
    D.add(X(0.8), Y(0.2), () => {
      cyl(c, X(0.8), Y(0.2), W * 0.05, W * 0.16, '#b9824a', 1);
    });
    wander('gir', 0.5, 0.4, 0.12, 0.08, 0.1, 0, 0.9);
    wander('gir', 0.65, 0.5, 0.1, 0.06, 0.08, 3, 0.8);
    wander('zeb', 0.35, 0.62, 0.12, 0.08, 0.14, 1, 0.8);
    wander('zeb', 0.45, 0.66, 0.1, 0.06, 0.14, 1.4, 0.75);
    wander('zeb', 0.3, 0.7, 0.08, 0.05, 0.14, 1.8, 0.7);
    wander('rhino', 0.72, 0.68, 0.1, 0.05, 0.07, 4, 0.9);
    walk();
    sign('SAVANNA');
  } else if (v === 2) {
    /* penguin coast: an icy shore with rocks, a pool with swimmers and a keeper with a bucket of fish */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#eef4f8'
    );
    RR(c, X(0.12), Y(0.38), W * 0.76, W * 0.42, S * 0.1, '#4fa8de');
    RR(c, X(0.16), Y(0.42), W * 0.68, W * 0.34, S * 0.08, '#7cc4ec');
    rock(0.25, 0.15, 0.22, 0.06, '#ffffff');
    rock(0.7, 0.18, 0.2, 0.09, '#e6f0f6');
    for (let k = 0; k < 6; k++)
      D.add(X(0.15 + k * 0.12), Y(0.3), () =>
        zAnimal(c, 'peng', X(0.15 + k * 0.12), Y(0.3 + (k % 2) * 0.03), U * 0.8, k % 3 ? 1 : -1, t, k)
      );
    for (let k = 0; k < 4; k++) {
      const a = t * 0.6 + k * 1.6,
        px = X(0.5 + Math.cos(a) * 0.26),
        py = Y(0.6 + Math.sin(a) * 0.12);
      D.add(px, py, () => {
        const q = P(px, py);
        scr(c, () => {
          c.fillStyle = '#1d2026';
          c.beginPath();
          c.ellipse(q[0], q[1], S * 0.05, S * 0.02, 0, 0, 7);
          c.fill();
          c.strokeStyle = 'rgba(255,255,255,.7)';
          c.lineWidth = 1;
          c.beginPath();
          c.ellipse(q[0] - S * 0.06 * Math.sign(-Math.sin(a)), q[1], S * 0.06, S * 0.02, 0, 0, 7);
          c.stroke();
        });
      });
    }
    D.add(X(0.88), Y(0.3), () => {
      zPpl(c, X(0.88), Y(0.3), S, '#3fb85c');
      box3(c, X(0.85), Y(0.31), S * 0.06, S * 0.06, 0, S * 0.06, '#9aa0a8', '#7d868f', 0);
    });
    walk();
    sign('PENGUINS');
  } else if (v === 3) {
    /* aviary: a net dome over trees with parrots flying, and a flamingo lagoon in front */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#8fd16a'
    );
    setM(c, GM);
    c.fillStyle = '#5aa8de';
    c.beginPath();
    c.ellipse(X(0.5), Y(0.7), W * 0.32, W * 0.1, 0, 0, 7);
    c.fill();
    for (let k = 0; k < 5; k++) {
      const f = k % 2 ? 1 : -1;
      still('flam', 0.25 + k * 0.12, 0.7 + (k % 2) * 0.03, f, 0.8, k);
    }
    D.add(X(0.5), Y(0.35), () => {
      treeAt(c, X(0.4), Y(0.32), S * 0.16);
      treeAt(c, X(0.6), Y(0.38), S * 0.14);
      for (let k = 0; k < 6; k++) {
        const a = t * 1.2 + k,
          px = X(0.5 + Math.cos(a) * 0.2),
          py = Y(0.33 + Math.sin(a * 1.3) * 0.12),
          z = W * (0.2 + 0.08 * Math.sin(a * 2));
        zAnimal(c, 'parrot', px, py, U * 0.6, -Math.sin(a) >= 0 ? 1 : -1, t, k, z);
      }
      c.globalAlpha = 0.35;
      cyl(c, X(0.5), Y(0.33), W * 0.32, W * 0.04, '#cfe3ef', 1, W * 0.2);
      c.globalAlpha = 1;
      for (let k = 0; k < 10; k++) {
        const a = k * 0.628,
          p0 = P(X(0.5) + Math.cos(a) * W * 0.32, Y(0.33) + Math.sin(a) * W * 0.32, 0),
          p1 = P(X(0.5), Y(0.33), W * 0.45);
        seg(c, p0, p1, 'rgba(80,90,100,.55)', lw2);
      }
    });
    walk();
    sign('BIRDS');
  } else if (v === 4) {
    /* aquarium: a blue hall with a giant glass tank on the front where fish, a shark and a turtle swim, and a queue */ D.add(
      X(0.5),
      Y(0.45),
      () => {
        const bx = X(0.1),
          by = Y(0.12),
          bw = W * 0.8,
          bd = W * 0.5,
          h = W * 0.34;
        box3(c, bx, by, bw, bd, 0, h, '#bfe0f5', '#3d8bfd', 1);
        cyl(c, X(0.5), Y(0.37), W * 0.16, W * 0.08, '#7fc6f0', 1, h);
        faceDo(c, bx, by, bw, bd, () => {
          const fy = by + bd,
            tx = bx + bw * 0.08,
            tw = bw * 0.84,
            ty = fy - h * 0.85,
            th2 = h * 0.6;
          c.fillStyle = '#1f6fb0';
          c.fillRect(tx, ty, tw, th2);
          c.fillStyle = '#2a8fd0';
          c.fillRect(tx, ty, tw, th2 * 0.4);
          c.fillStyle = '#e8d29a';
          c.fillRect(tx, ty + th2 * 0.85, tw, th2 * 0.15);
          for (let k = 0; k < 4; k++) {
            c.fillStyle = '#3fb85c';
            c.fillRect(tx + tw * (0.1 + k * 0.25), ty + th2 * 0.55, Math.max(1, S * 0.015), th2 * 0.32);
          }
          for (let k = 0; k < 7; k++) {
            const u = (((t * 0.08 * (k % 2 ? 1 : -1) + k * 0.37) % 1) + 1) % 1,
              fx = tx + tw * u,
              fyy = ty + th2 * (0.2 + 0.6 * hh(k, 891)),
              dir = k % 2 ? -1 : 1,
              col = ['#f5c518', '#f28c28', '#e5484d', '#ffffff', '#f5c518', '#ff8fb3', '#7fd0ff'][k],
              r = S * 0.03;
            c.fillStyle = col;
            c.beginPath();
            c.ellipse(fx, fyy, r * 1.4, r * 0.8, 0, 0, 7);
            c.fill();
            c.beginPath();
            c.moveTo(fx - dir * r * 1.2, fyy);
            c.lineTo(fx - dir * r * 2.2, fyy - r);
            c.lineTo(fx - dir * r * 2.2, fyy + r);
            c.fill();
          }
          const su = (t * 0.05) % 1,
            sx = tx + tw * su,
            sy = ty + th2 * 0.35;
          c.fillStyle = '#7d8a99';
          c.beginPath();
          c.ellipse(sx, sy, S * 0.12, S * 0.04, 0, 0, 7);
          c.fill();
          c.beginPath();
          c.moveTo(sx - S * 0.02, sy - S * 0.03);
          c.lineTo(sx + S * 0.02, sy - S * 0.09);
          c.lineTo(sx + S * 0.05, sy - S * 0.03);
          c.fill();
          c.beginPath();
          c.moveTo(sx - S * 0.1, sy);
          c.lineTo(sx - S * 0.17, sy - S * 0.05);
          c.lineTo(sx - S * 0.17, sy + S * 0.05);
          c.fill();
          c.strokeStyle = 'rgba(255,255,255,.7)';
          c.lineWidth = Math.max(1, S * 0.02);
          c.strokeRect(tx, ty, tw, th2);
        });
      }
    );
    tpQueue(c, X(0.2), Y(0.68), W * 0.5, W * 0.12, S, t, sd);
    walk();
    sign('AQUARIUM');
  } else if (v === 5) {
    /* petting farm: a red barn, hay bales, sheep, goats and pigs, and children */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#9fd67a'
    );
    D.add(X(0.3), Y(0.3), () => {
      box3(c, X(0.1), Y(0.1), W * 0.4, W * 0.28, 0, W * 0.2, '#c0392b', '#a93226', 1);
      gable(c, X(0.1), Y(0.1), W * 0.4, W * 0.28, W * 0.2, W * 0.12, '#5d4c3e', '#493b30', '#c0392b');
      faceDo(c, X(0.1), Y(0.1), W * 0.4, W * 0.28, () => {
        const fy = Y(0.38);
        c.fillStyle = '#ffffff';
        c.fillRect(X(0.24), fy - W * 0.16, W * 0.12, W * 0.16);
        c.fillStyle = '#8a2a20';
        c.fillRect(X(0.25), fy - W * 0.15, W * 0.1, W * 0.15);
      });
    });
    for (const [fx, fy] of [
      [0.65, 0.2],
      [0.75, 0.24],
    ])
      D.add(X(fx), Y(fy), () => cyl(c, X(fx), Y(fy), W * 0.05, W * 0.06, '#e8c35a', 0, 0));
    wander('sheep', 0.6, 0.5, 0.1, 0.06, 0.12, 0, 0.8);
    wander('sheep', 0.4, 0.6, 0.08, 0.05, 0.1, 2, 0.75);
    wander('goat', 0.7, 0.65, 0.08, 0.06, 0.15, 1, 0.8);
    wander('pig', 0.3, 0.68, 0.08, 0.04, 0.1, 3, 0.8);
    wander('pig', 0.5, 0.7, 0.06, 0.04, 0.12, 4, 0.6);
    for (let k = 0; k < 3; k++)
      D.add(X(0.45 + k * 0.1), Y(0.78), () =>
        zAnimal(c, 'kid', X(0.45 + k * 0.1), Y(0.78), U * 0.5, 1, t, k)
      );
    walk();
    sign('FARM');
  } else if (v === 6) {
    /* lions: golden grass, a big rock with the male on top, lionesses and a shade tree */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#d9c26a'
    );
    rock(0.35, 0.3, 0.36, 0.12, '#b9a07a');
    still('lion', 0.35, 0.3, 1, 0.9, 0, W * 0.18);
    wander('lioness', 0.62, 0.55, 0.12, 0.08, 0.08, 1, 0.85);
    still('lioness', 0.3, 0.65, -1, 0.8, 2);
    tree(0.82, 0.22, 0.2);
    walk();
    sign('LIONS');
  } else if (v === 7) {
    /* tigers: a jungle with a stream, logs, ferns and two tigers */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#6fb04a'
    );
    setM(c, GM);
    c.strokeStyle = '#5aa8de';
    c.lineWidth = W * 0.08;
    c.beginPath();
    c.moveTo(X(0.05), Y(0.25));
    c.quadraticCurveTo(X(0.5), Y(0.5), X(0.95), Y(0.3));
    c.stroke();
    D.add(X(0.6), Y(0.7), () =>
      seg(c, P(X(0.5), Y(0.72), S * 0.05), P(X(0.75), Y(0.68), S * 0.05), '#7a5a3a', Math.max(2, S * 0.08))
    );
    tree(0.15, 0.12, 0.2);
    tree(0.85, 0.55, 0.18);
    tree(0.2, 0.6, 0.15);
    wander('tiger', 0.5, 0.62, 0.14, 0.06, 0.1, 0, 0.9);
    still('tiger', 0.75, 0.2, -1, 0.8, 1);
    walk();
    sign('TIGERS');
  } else if (v === 8) {
    /* bears: a brown bear den with rocks and a stream, and a polar bear on white rocks by a cold pool */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.45,
      W * 0.8,
      '#8fb86a'
    );
    Rc(c, X(0.5), Y(0.05), W * 0.45, W * 0.8, '#eef4f8');
    RR(c, X(0.55), Y(0.45), W * 0.36, W * 0.3, S * 0.08, '#4fa8de');
    rock(0.2, 0.2, 0.22, 0.1, '#8a8074');
    tree(0.38, 0.15, 0.16);
    rock(0.72, 0.22, 0.25, 0.08, '#ffffff');
    wander('bear', 0.25, 0.55, 0.1, 0.08, 0.1, 0, 0.9);
    still('polar', 0.72, 0.24, -1, 0.85, 1, W * 0.12);
    D.add(X(0.75), Y(0.6), () => {
      const a = t * 0.5,
        q = P(X(0.73 + Math.cos(a) * 0.1), Y(0.6 + Math.sin(a) * 0.06));
      scr(c, () => {
        c.fillStyle = '#f4f4ef';
        c.beginPath();
        c.ellipse(q[0], q[1], S * 0.08, S * 0.03, 0, 0, 7);
        c.fill();
      });
    });
    walk();
    sign('BEARS');
  } else if (v === 9) {
    /* monkey island: a moat round an island with a climbing frame, ropes and swinging monkeys */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#5aa8de'
    );
    RR(c, X(0.15), Y(0.12), W * 0.7, W * 0.6, S * 0.15, '#8fd16a');
    D.add(X(0.5), Y(0.4), () => {
      for (const [fx, fy] of [
        [0.3, 0.25],
        [0.7, 0.25],
        [0.3, 0.55],
        [0.7, 0.55],
      ])
        seg(c, P(X(fx), Y(fy), 0), P(X(fx), Y(fy), W * 0.4), '#8a5a3c', Math.max(1.5, S * 0.04));
      seg(c, P(X(0.3), Y(0.25), W * 0.4), P(X(0.7), Y(0.25), W * 0.4), '#8a5a3c', Math.max(1.5, S * 0.04));
      seg(c, P(X(0.3), Y(0.55), W * 0.4), P(X(0.7), Y(0.55), W * 0.4), '#8a5a3c', Math.max(1.5, S * 0.04));
      box3(c, X(0.3), Y(0.25), W * 0.4, W * 0.3, W * 0.25, W * 0.02, '#a0703f', '#7d5530', 0);
      for (let k = 0; k < 3; k++) {
        const sw = Math.sin(t * 1.5 + k * 2) * 0.5,
          ax = X(0.38 + k * 0.12),
          ay = Y(0.55),
          top = P(ax, ay, W * 0.4),
          hx = ax + Math.sin(sw) * W * 0.12,
          hz = W * 0.4 - Math.cos(sw) * W * 0.2,
          bot = P(hx, ay, hz);
        seg(c, top, bot, '#c9a27a', Math.max(1, S * 0.015));
        zAnimal(c, 'monkey', hx, ay, U * 0.6, Math.cos(t * 1.5 + k * 2) > 0 ? 1 : -1, t, k, hz - W * 0.12);
      }
      zAnimal(c, 'monkey', X(0.45), Y(0.4), U * 0.6, 1, t, 5, W * 0.27);
    });
    wander('monkey', 0.5, 0.62, 0.15, 0.05, 0.3, 1, 0.6);
    D.add(X(0.75), Y(0.65), () => zPalm(c, X(0.75), Y(0.65), S, t));
    walk();
    sign('MONKEYS');
  } else if (v === 10) {
    /* river: hippos wallowing and crocodiles basking on a sandbank among reeds */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#5aa8de'
    );
    setM(c, GM);
    c.fillStyle = '#e3c98a';
    c.beginPath();
    c.ellipse(X(0.62), Y(0.62), W * 0.25, W * 0.12, 0, 0, 7);
    c.fill();
    c.fillStyle = '#6fb04a';
    c.beginPath();
    c.ellipse(X(0.2), Y(0.2), W * 0.15, W * 0.1, 0, 0, 7);
    c.fill();
    for (const [fx, fy] of [
      [0.3, 0.38],
      [0.45, 0.3],
    ]) {
      const bob = Math.sin(t + fx * 9) * W * 0.01;
      D.add(X(fx), Y(fy), () => {
        zAnimal(c, 'hippo', X(fx), Y(fy), U * 0.95, fx < 0.4 ? 1 : -1, t, fx * 9, -W * 0.05 + bob);
        const q = P(X(fx), Y(fy));
        scr(c, () => {
          c.fillStyle = 'rgba(90,168,222,.85)';
          c.fillRect(q[0] - U * 0.6, q[1] - U * 0.12, U * 1.2, U * 0.2);
        });
      });
    }
    still('croc', 0.55, 0.62, 1, 0.9, 0);
    still('croc', 0.72, 0.66, -1, 0.8, 2);
    for (let k = 0; k < 7; k++) {
      const fx = 0.1 + k * 0.04;
      D.add(X(fx), Y(0.28), () =>
        seg(c, P(X(fx), Y(0.28), 0), P(X(fx) + S * 0.02, Y(0.28), S * 0.25), '#4f8a3a', Math.max(1, S * 0.02))
      );
    }
    walk();
    sign('RIVER');
  } else if (v === 11) {
    /* panda grove: bamboo clumps, a small pagoda shelter and pandas munching */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#7fc65a'
    );
    for (const [fx, fy] of [
      [0.15, 0.15],
      [0.85, 0.2],
      [0.15, 0.6],
      [0.85, 0.65],
    ])
      D.add(X(fx), Y(fy), () => {
        for (let k = 0; k < 6; k++) {
          const ox = Math.cos(k * 1.1) * W * 0.04,
            oy = Math.sin(k * 1.1) * W * 0.03,
            h = W * (0.35 + 0.1 * hh(k, 892)),
            sw = Math.sin(t + k) * S * 0.02;
          seg(
            c,
            P(X(fx) + ox, Y(fy) + oy, 0),
            P(X(fx) + ox + sw, Y(fy) + oy, h),
            '#5fae3a',
            Math.max(1, S * 0.025)
          );
          sdot(c, P(X(fx) + ox + sw, Y(fy) + oy, h), Math.max(1.5, S * 0.05), '#7fcf5f');
        }
      });
    D.add(X(0.5), Y(0.25), () => {
      for (const [fx, fy] of [
        [0.4, 0.15],
        [0.6, 0.15],
        [0.4, 0.32],
        [0.6, 0.32],
      ])
        seg(c, P(X(fx), Y(fy), 0), P(X(fx), Y(fy), W * 0.18), '#c0392b', Math.max(1, S * 0.03));
      box3(c, X(0.37), Y(0.12), W * 0.26, W * 0.23, W * 0.18, W * 0.03, '#c0392b', '#a93226', 0);
      box3(c, X(0.4), Y(0.15), W * 0.2, W * 0.17, W * 0.21, W * 0.06, '#2f6b4a', '#24553a', 0);
    });
    still('panda', 0.4, 0.55, 1, 0.85, 0);
    still('panda', 0.62, 0.62, -1, 0.7, 2);
    wander('panda', 0.55, 0.45, 0.06, 0.03, 0.05, 1, 0.6);
    walk();
    sign('PANDAS');
  }
  /* the big zoos only: a butterfly house, a safari jeep ride, a reptile house and a penguin show */
  else if (v === 12) {
    /* butterfly house: a glass dome over flower beds with butterflies fluttering inside and out */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#8fd16a'
    );
    for (let k = 0; k < 14; k++) {
      const a = k * 2.4,
        r = 0.3 + 0.08 * (k % 3);
      Ci(
        c,
        X(0.5 + Math.cos(a) * r),
        Y(0.45 + Math.sin(a) * r * 0.8),
        S * 0.05,
        ['#ff8fa3', '#f5c518', '#c38bff', '#ffffff', '#ff6b4a'][k % 5]
      );
    }
    D.add(X(0.5), Y(0.45), () => {
      for (let k = 0; k < 6; k++)
        cyl(
          c,
          X(0.5),
          Y(0.45),
          W * (0.3 - k * 0.045),
          W * 0.055,
          k % 2 ? 'rgba(205,238,250,.6)' : 'rgba(225,246,252,.6)',
          0,
          W * 0.055 * k
        );
      seg(c, P(X(0.5), Y(0.45), W * 0.33), P(X(0.5), Y(0.45), W * 0.4), '#9aa3ab', lw2);
    });
    for (let k = 0; k < 7; k++) {
      const a = t * (0.6 + k * 0.07) + k * 1.7,
        px = X(0.5 + Math.cos(a) * 0.25),
        py = Y(0.45 + Math.sin(a * 1.3) * 0.2),
        z = W * (0.08 + 0.06 * Math.abs(Math.sin(t * 2 + k))),
        fl = Math.abs(Math.sin(t * 14 + k));
      D.add(px, py, () => {
        const q = P(px, py, z);
        scr(c, () => {
          c.fillStyle = ['#ff6b4a', '#f5c518', '#3d8bfd', '#c38bff', '#ff8fa3'][k % 5];
          const s2 = Math.max(1.2, S * 0.035);
          c.fillRect(q[0] - s2 * (0.3 + fl), q[1] - s2 * 0.5, s2 * (0.3 + fl), s2);
          c.fillRect(q[0], q[1] - s2 * 0.5, s2 * (0.3 + fl), s2);
        });
      });
    }
    walk();
    sign('BUTTERFLIES');
  } else if (v === 13) {
    /* safari ride: a dirt loop through the savanna with an open jeep full of visitors driving round giraffes, zebras, a rhino and elephants */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#d8c27a'
    );
    setM(c, GM);
    c.strokeStyle = '#b58a52';
    c.lineWidth = W * 0.06;
    c.beginPath();
    c.ellipse(X(0.5), Y(0.45), W * 0.33, W * 0.27, 0, 0, 7);
    c.stroke();
    CURM = null;
    tree(0.5, 0.42, 0.18);
    tree(0.2, 0.2, 0.12);
    wander('gir', 0.62, 0.42, 0.08, 0.05, 0.05, 0, 0.9);
    wander('zeb', 0.38, 0.5, 0.07, 0.05, 0.07, 2, 0.7);
    still('rhino', 0.5, 0.62, 1, 0.75, 1);
    still('ele', 0.25, 0.4, -1, 0.9, 3);
    {
      const a = t * 0.25,
        px = X(0.5 + Math.cos(a) * 0.33),
        py = Y(0.45 + Math.sin(a) * 0.27);
      D.add(px, py, () => {
        box3(c, px - S * 0.1, py - S * 0.07, S * 0.2, S * 0.14, S * 0.03, S * 0.08, '#4f7a3a', '#3d6130', 0);
        box3(c, px - S * 0.1, py - S * 0.07, S * 0.2, S * 0.14, S * 0.17, S * 0.015, '#f2e6c4', '#d9c79a', 0);
        for (let k = 0; k < 3; k++)
          sdot(c, P(px - S * 0.06 + k * S * 0.06, py, S * 0.14), Math.max(1, S * 0.025), '#f1c27d');
      });
    }
    walk();
    sign('SAFARI RIDE');
  } else if (v === 14) {
    /* reptile house: a low hall with a glass front and a green roof, and crocodiles basking by its outdoor pool */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#9bc46a'
    );
    setM(c, GM);
    c.fillStyle = '#e3d3a8';
    c.beginPath();
    c.ellipse(X(0.66), Y(0.6), W * 0.24, W * 0.16, 0, 0, 7);
    c.fill();
    c.fillStyle = '#4f9ab5';
    c.beginPath();
    c.ellipse(X(0.66), Y(0.6), W * 0.18, W * 0.11, 0, 0, 7);
    c.fill();
    CURM = null;
    D.add(X(0.35), Y(0.25), () => {
      box3(c, X(0.08), Y(0.1), W * 0.55, W * 0.28, 0, W * 0.16, '#e9dcc0', '#7fb8a0', 1);
      box3(c, X(0.06), Y(0.08), W * 0.59, W * 0.32, W * 0.16, W * 0.04, '#3f8f3a', '#2f7a30', 0);
      faceDo(c, X(0.08), Y(0.1), W * 0.55, W * 0.28, () => {
        c.fillStyle = 'rgba(170,220,200,.85)';
        c.fillRect(X(0.12), Y(0.38) - W * 0.13, W * 0.47, W * 0.09);
      });
    });
    still('croc', 0.55, 0.55, 1, 0.7, 0);
    still('croc', 0.8, 0.68, -1, 0.6, 2);
    wander('croc', 0.66, 0.6, 0.08, 0.04, 0.04, 1, 0.5);
    tree(0.15, 0.6, 0.13);
    walk();
    sign('REPTILES');
  } else if (v === 15) {
    /* penguin show: rows of seats facing a pool where penguins dive and leap, with a keeper throwing fish */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#cfe3ee'
    );
    RR(c, X(0.1), Y(0.1), W * 0.8, W * 0.36, S * 0.08, '#e9f4fa');
    RR(c, X(0.14), Y(0.13), W * 0.72, W * 0.3, S * 0.06, '#3fa0d8');
    for (let k = 0; k < 3; k++) {
      const fy = 0.52 + k * 0.09;
      D.add(X(0.5), Y(fy), () => {
        box3(c, X(0.12), Y(fy), W * 0.76, W * 0.07, 0, W * (0.03 + k * 0.03), '#3d8bfd', '#2f6fd0', 0);
        for (let q = 0; q < 7; q++)
          if (hh(sd + k * 9 + q, 893) < 0.7) D0p(X(0.16 + q * 0.11), Y(fy + 0.03), W * (0.06 + k * 0.03));
      });
    }
    const D0p = (px, py, z) => {
      const q = P(px, py, z);
      scr(c, () => {
        c.fillStyle = CROWD[((px * 7 + py) | 0) % CROWD.length];
        c.fillRect(q[0] - S * 0.02, q[1] - S * 0.06, S * 0.04, S * 0.05);
        c.fillStyle = '#f1c27d';
        c.beginPath();
        c.arc(q[0], q[1] - S * 0.08, S * 0.02, 0, 7);
        c.fill();
      });
    };
    for (let k = 0; k < 3; k++) {
      const ph = t * 1.6 + k * 2.1,
        j = Math.max(0, Math.sin(ph)) * W * 0.12;
      still('peng', 0.3 + k * 0.2, 0.28, k % 2 ? 1 : -1, 0.5, k, j);
    }
    still('peng', 0.82, 0.2, -1, 0.5, 4);
    D.add(X(0.88), Y(0.3), () => zPpl(c, X(0.88), Y(0.3), S, '#2f6b4a'));
    walk();
    sign('PENGUIN SHOW');
  } else if (v === 16) {
    /* dolphin show: a big blue show pool with a stage and a trainer, dolphins leaping through a hoop, and a curved grandstand full of people */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#d9e6ee'
    );
    RR(c, X(0.08), Y(0.07), W * 0.84, W * 0.42, S * 0.1, '#f2f6f8');
    RR(c, X(0.11), Y(0.1), W * 0.78, W * 0.36, S * 0.08, '#1f8fd6');
    RR(c, X(0.14), Y(0.13), W * 0.72, W * 0.3, S * 0.07, '#2fa6e8');
    D.add(X(0.5), Y(0.08), () => {
      box3(c, X(0.3), Y(0.06), W * 0.4, W * 0.06, 0, W * 0.06, '#ffffff', '#cfd5db', 0);
      zPpl(c, X(0.5), Y(0.09), S, '#1f6fb8');
      seg(c, P(X(0.68), Y(0.27), W * 0.06), P(X(0.68), Y(0.27), W * 0.26), '#9aa3ab', lw2);
    });
    {
      const q = P(X(0.68), Y(0.27), W * 0.3);
      D.add(X(0.68), Y(0.27), () =>
        scr(c, () => {
          c.strokeStyle = '#f5c518';
          c.lineWidth = Math.max(1.2, S * 0.03);
          c.beginPath();
          c.ellipse(q[0], q[1], W * 0.05, W * 0.06, 0, 0, 7);
          c.stroke();
        })
      );
    }
    for (let k = 0; k < 3; k++) {
      const ph = (t * 0.35 + k / 3) % 1,
        fx = 0.25 + ph * 0.5,
        j = Math.sin(ph * Math.PI) * W * 0.25,
        fy = 0.27 + (k - 1) * 0.06;
      D.add(X(fx), Y(fy), () => {
        const a = P(X(fx - 0.04), Y(fy), Math.max(0, j - W * 0.03)),
          b2 = P(X(fx + 0.04), Y(fy), j);
        scr(c, () => {
          c.strokeStyle = '#5f7d96';
          c.lineCap = 'round';
          c.lineWidth = Math.max(2, S * 0.08);
          c.beginPath();
          c.moveTo(a[0], a[1]);
          c.lineTo(b2[0], b2[1]);
          c.stroke();
          c.fillStyle = '#dbe6ee';
          c.beginPath();
          c.arc(b2[0], b2[1] + S * 0.01, Math.max(0.8, S * 0.02), 0, 7);
          c.fill();
        });
      });
    }
    for (let r = 0; r < 3; r++) {
      const fy = 0.52 + r * 0.1;
      D.add(X(0.5), Y(fy), () => {
        box3(
          c,
          X(0.1 - r * 0.02),
          Y(fy),
          W * (0.8 + r * 0.04),
          W * 0.08,
          0,
          W * (0.04 + r * 0.04),
          '#e5e8eb',
          '#bfc5cb',
          0
        );
        for (let q = 0; q < 9; q++)
          if (hh(sd + r * 11 + q, 894) < 0.75) {
            const p2 = P(X(0.14 + q * 0.09), Y(fy + 0.04), W * (0.05 + r * 0.04));
            scr(c, () => {
              c.fillStyle = CROWD[(sd + r + q) % CROWD.length];
              c.fillRect(p2[0] - S * 0.02, p2[1] - S * 0.06, S * 0.04, S * 0.05);
              c.fillStyle = '#f1c27d';
              c.beginPath();
              c.arc(p2[0], p2[1] - S * 0.08, S * 0.02, 0, 7);
              c.fill();
            });
          }
      });
    }
    walk();
    sign('DOLPHIN SHOW');
  } else if (v === 17) {
    /* picnic grove: shady lawn with picnic tables, umbrellas, a barbecue shelter and a playground */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#7fcf5f'
    );
    for (const [fx, fy] of [
      [0.12, 0.12],
      [0.88, 0.15],
      [0.12, 0.7],
      [0.5, 0.12],
      [0.88, 0.7],
    ])
      tree(fx, fy, 0.14);
    for (const [fx, fy] of [
      [0.3, 0.32],
      [0.62, 0.3],
      [0.3, 0.6],
      [0.62, 0.6],
    ])
      D.add(X(fx), Y(fy), () => {
        box3(c, X(fx) - S * 0.14, Y(fy) - S * 0.13, S * 0.28, S * 0.04, 0, S * 0.05, '#a0703f', '#7d5530', 0);
        box3(c, X(fx) - S * 0.14, Y(fy) + S * 0.09, S * 0.28, S * 0.04, 0, S * 0.05, '#a0703f', '#7d5530', 0);
        box3(
          c,
          X(fx) - S * 0.14,
          Y(fy) - S * 0.07,
          S * 0.28,
          S * 0.14,
          S * 0.09,
          S * 0.02,
          '#b8844f',
          '#8a5f3a',
          0
        );
        zUmb(
          c,
          X(fx),
          Y(fy),
          S * 0.5,
          ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c'][(((fx + fy) * 10) | 0) % 4],
          t
        );
        zPpl(c, X(fx) + S * 0.06, Y(fy) + S * 0.17, S, CROWD[((fx * 13 + fy * 7) | 0) % CROWD.length]);
      });
    D.add(X(0.8), Y(0.42), () => {
      for (const [a, b] of [
        [0.72, 0.36],
        [0.88, 0.36],
        [0.72, 0.5],
        [0.88, 0.5],
      ])
        seg(c, P(X(a), Y(b), 0), P(X(a), Y(b), W * 0.12), '#6b4a30', lw2);
      box3(c, X(0.7), Y(0.34), W * 0.2, W * 0.18, W * 0.12, W * 0.03, '#c0392b', '#a93226', 0);
      box3(c, X(0.77), Y(0.41), S * 0.1, S * 0.08, 0, S * 0.1, '#2b2f36', '#1d2026', 0);
    });
    for (let q = 0; q < 3; q++) {
      const pp = P(X(0.8), Y(0.45), W * 0.17 + ((t * 0.6 + q / 3) % 1) * S * 0.3);
      D.add(X(0.8), Y(0.46), () => {
        c.globalAlpha = 0.4;
        sdot(c, pp, Math.max(1, S * 0.03), '#dddddd');
        c.globalAlpha = 1;
      });
    }
    walk();
    sign('PICNIC GROVE');
  }
  /* more exhibits for mega zoos */
  else if (v === 18) {
    /* outback: red sand, gum trees and kangaroos hopping about */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#d98a4a'
    );
    for (const [fx, fy] of [
      [0.2, 0.2],
      [0.78, 0.25],
      [0.3, 0.7],
    ])
      tree(fx, fy, 0.15);
    rock(0.62, 0.62, 0.16, 0.08, '#b8643f');
    wander('kang', 0.5, 0.4, 0.18, 0.1, 0.12, 0, 0.8);
    wander('kang', 0.45, 0.55, 0.14, 0.08, 0.1, 2, 0.7);
    still('kang', 0.7, 0.45, -1, 0.55, 4);
    walk();
    sign('OUTBACK');
  } else if (v === 19) {
    /* gorilla forest: a leafy slope with rocks, logs and a gorilla family */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#5fa84a'
    );
    for (const [fx, fy] of [
      [0.15, 0.15],
      [0.85, 0.2],
      [0.2, 0.6],
      [0.8, 0.65],
    ])
      tree(fx, fy, 0.17);
    rock(0.5, 0.3, 0.22, 0.1, '#8a8f96');
    D.add(X(0.6), Y(0.55), () =>
      box3(c, X(0.45), Y(0.52), W * 0.3, W * 0.05, 0, W * 0.05, '#6b4428', '#523218', 0)
    );
    still('gor', 0.5, 0.28, 1, 0.8, 0, W * 0.18);
    still('gor', 0.35, 0.55, -1, 0.7, 1);
    wander('gor', 0.6, 0.45, 0.08, 0.05, 0.05, 2, 0.45);
    walk();
    sign('GORILLAS');
  } else if (v === 20) {
    /* desert: sand dunes, palms by a small oasis, camels and ostriches */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#e8cf8a'
    );
    setM(c, GM);
    c.fillStyle = '#dcbf76';
    for (const [fx, fy, rx] of [
      [0.3, 0.3, 0.2],
      [0.7, 0.6, 0.16],
    ]) {
      c.beginPath();
      c.ellipse(X(fx), Y(fy), W * rx, W * rx * 0.5, 0, 0, 7);
      c.fill();
    }
    c.fillStyle = '#5aa8de';
    c.beginPath();
    c.ellipse(X(0.72), Y(0.25), W * 0.1, W * 0.06, 0, 0, 7);
    c.fill();
    CURM = null;
    for (const [fx, fy] of [
      [0.82, 0.2],
      [0.62, 0.2],
    ])
      D.add(X(fx), Y(fy), () => zPalm(c, X(fx), Y(fy), S, t));
    wander('camel', 0.4, 0.45, 0.12, 0.08, 0.05, 0, 0.85);
    still('camel', 0.25, 0.6, 1, 0.75, 2);
    wander('ostr', 0.6, 0.55, 0.14, 0.1, 0.09, 1, 0.7);
    walk();
    sign('DESERT');
  } else if (v === 21) {
    /* sea lion rocks: a pool with rocky islands, sea lions sunning and otters swimming */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#d9e6ee'
    );
    RR(c, X(0.08), Y(0.08), W * 0.84, W * 0.66, S * 0.1, '#3fa0d8');
    rock(0.3, 0.3, 0.2, 0.06, '#9aa0a8');
    rock(0.7, 0.5, 0.18, 0.05, '#9aa0a8');
    still('seal', 0.3, 0.3, 1, 0.7, 0, W * 0.09);
    still('seal', 0.7, 0.5, -1, 0.65, 2, W * 0.08);
    wander('seal', 0.5, 0.45, 0.15, 0.1, 0.12, 1, 0.55);
    wander('otter', 0.4, 0.6, 0.12, 0.06, 0.2, 3, 0.5);
    walk();
    sign('SEA LIONS');
  } else if (v === 22) {
    /* wolf woods: pines, a rocky den and a wolf pack */ Rc(c, X(0.05), Y(0.05), W * 0.9, W * 0.8, '#6f9a55');
    for (const [fx, fy] of [
      [0.15, 0.15],
      [0.4, 0.12],
      [0.85, 0.18],
      [0.18, 0.62],
      [0.82, 0.66],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.16, 1));
    rock(0.6, 0.32, 0.22, 0.1, '#8a8f96');
    wander('wolf', 0.5, 0.5, 0.16, 0.08, 0.08, 0, 0.7);
    wander('wolf', 0.45, 0.5, 0.14, 0.1, 0.08, 1.2, 0.65);
    still('wolf', 0.62, 0.3, -1, 0.6, 2, W * 0.15);
    walk();
    sign('WOLVES');
  } else if (v === 23) {
    /* bison prairie: tall grass, a wallow and a grazing herd */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#b9c46a'
    );
    setM(c, GM);
    c.fillStyle = '#a08a5a';
    c.beginPath();
    c.ellipse(X(0.7), Y(0.3), W * 0.1, W * 0.06, 0, 0, 7);
    c.fill();
    CURM = null;
    tree(0.15, 0.2, 0.13);
    wander('bison', 0.45, 0.45, 0.12, 0.06, 0.03, 0, 0.85);
    still('bison', 0.3, 0.6, 1, 0.8, 1);
    still('bison', 0.68, 0.58, -1, 0.7, 2);
    walk();
    sign('BISON');
  } else if (v === 24) {
    /* meerkat mounds: sandy burrows with meerkats standing guard */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#e3c98a'
    );
    for (const [fx, fy] of [
      [0.3, 0.3],
      [0.6, 0.4],
      [0.4, 0.62],
    ]) {
      Ci(c, X(fx), Y(fy), W * 0.08, '#c9a56a');
      Ci(c, X(fx), Y(fy), W * 0.03, '#5a3a1a');
    }
    rock(0.75, 0.25, 0.12, 0.06, '#b8a07a');
    for (const [fx, fy, f] of [
      [0.33, 0.34, 1],
      [0.27, 0.35, -1],
      [0.63, 0.44, 1],
      [0.43, 0.66, -1],
      [0.48, 0.62, 1],
    ])
      still('meer', fx, fy, f, 0.6, fx * 7);
    wander('meer', 0.55, 0.55, 0.1, 0.06, 0.2, 1, 0.5);
    walk();
    sign('MEERKATS');
  } else if (v === 25) {
    /* red panda trees: a big tree with a platform, bamboo and red pandas */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#7fc65a'
    );
    tree(0.4, 0.35, 0.22);
    D.add(X(0.6), Y(0.45), () => {
      for (const [fx, fy] of [
        [0.55, 0.4],
        [0.7, 0.4],
        [0.55, 0.52],
        [0.7, 0.52],
      ])
        seg(c, P(X(fx), Y(fy), 0), P(X(fx), Y(fy), W * 0.16), '#8a5a3c', lw2);
      box3(c, X(0.53), Y(0.38), W * 0.2, W * 0.16, W * 0.16, W * 0.02, '#a0703f', '#7d5530', 0);
    });
    still('redp', 0.62, 0.46, 1, 0.6, 0, W * 0.18);
    wander('redp', 0.4, 0.6, 0.1, 0.06, 0.06, 1, 0.6);
    for (const [fx, fy] of [
      [0.82, 0.25],
      [0.15, 0.65],
    ])
      D.add(X(fx), Y(fy), () => {
        for (let k = 0; k < 5; k++)
          seg(
            c,
            P(X(fx) + k * S * 0.02, Y(fy), 0),
            P(X(fx) + k * S * 0.02, Y(fy), W * 0.3),
            '#5fae3a',
            Math.max(1, S * 0.02)
          );
      });
    walk();
    sign('RED PANDAS');
  } else if (v === 26) {
    /* cheetah run: a long grassy run where cheetahs sprint */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#c9c26a'
    );
    tree(0.15, 0.2, 0.14);
    rock(0.8, 0.3, 0.14, 0.06, '#b8a07a');
    wander('cheet', 0.5, 0.45, 0.32, 0.2, 0.5, 0, 0.75);
    still('cheet', 0.78, 0.28, -1, 0.6, 2, W * 0.06);
    walk();
    sign('CHEETAHS');
  } else {
    /* giant tortoises: a grassy yard with a muddy pond, tortoises plodding and otters in a stream */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.8,
      '#a9c46a'
    );
    setM(c, GM);
    c.fillStyle = '#5aa8de';
    c.beginPath();
    c.ellipse(X(0.7), Y(0.3), W * 0.14, W * 0.08, 0, 0, 7);
    c.fill();
    CURM = null;
    tree(0.2, 0.2, 0.14);
    wander('tort', 0.4, 0.5, 0.1, 0.06, 0.02, 0, 0.8);
    still('tort', 0.6, 0.6, -1, 0.75, 1);
    wander('otter', 0.7, 0.3, 0.08, 0.04, 0.25, 2, 0.5);
    walk();
    sign('TORTOISES');
  }
}
/* zoo: elephants by a pool, giraffes and zebras on the savanna, penguins on the ice, a big walk-through aviary, paths full of visitors and a gate */
function zoo3d(c, x, y, W, S, t) {
  lot(c, x, y, W, '#5cc24a');
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + W * f,
    lw = Math.max(0.8, S * 0.015);
  Rc(c, X(0.46), Y(0.03), W * 0.08, W * 0.94, '#e3d3a8');
  Rc(c, X(0.03), Y(0.46), W * 0.94, W * 0.08, '#e3d3a8');
  const fence = (a, b, c2, d) => {
    for (const [p0, p1] of [
      [
        [a, b],
        [c2, b],
      ],
      [
        [a, d],
        [c2, d],
      ],
      [
        [a, b],
        [a, d],
      ],
      [
        [c2, b],
        [c2, d],
      ],
    ]) {
      const mx = X((p0[0] + p1[0]) / 2),
        my = Y((p0[1] + p1[1]) / 2);
      D.add(mx, my, () => {
        const n = 8;
        for (let k = 0; k <= n; k++) {
          const fx = X(p0[0] + ((p1[0] - p0[0]) * k) / n),
            fy = Y(p0[1] + ((p1[1] - p0[1]) * k) / n);
          seg(c, P(fx, fy, 0), P(fx, fy, W * 0.025), '#8a5a3c', lw);
        }
        seg(c, P(X(p0[0]), Y(p0[1]), W * 0.022), P(X(p1[0]), Y(p1[1]), W * 0.022), '#8a5a3c', lw);
      });
    }
  };
  /* elephants */
  Rc(c, X(0.06), Y(0.06), W * 0.36, W * 0.36, '#c9a06a');
  prim(c, X(0.3), Y(0.3), () => {
    c.fillStyle = '#5aa9de';
    c.beginPath();
    c.ellipse(X(0.3), Y(0.32), W * 0.08, W * 0.06, 0, 0, 7);
    c.fill();
  });
  fence(0.06, 0.06, 0.42, 0.42);
  D.add(X(0.12), Y(0.14), () => {
    box3(c, X(0.09), Y(0.1), W * 0.08, W * 0.06, 0, W * 0.05, '#9aa3ab', '#7d868f', 0);
    box3(c, X(0.11), Y(0.11), W * 0.05, W * 0.04, W * 0.05, W * 0.03, '#a8b0b8', '#8a929a', 0);
  });
  const ele = (ex, ey, sc, ph) =>
    D.add(ex, ey, () =>
      zAnimal(c, 'ele', ex, ey, W * 0.1 * sc, Math.cos(t * 0.25 + ph * 3) > 0 ? 1 : -1, t, ph)
    );
  ele(X(0.14 + Math.sin(t * 0.25) * 0.04), Y(0.24), 1, 0);
  ele(X(0.24 + Math.sin(t * 0.2 + 2) * 0.03), Y(0.16), 0.8, 1);
  ele(X(0.18), Y(0.34), 0.5, 2);
  /* savanna: giraffes, zebras and an acacia */
  Rc(c, X(0.58), Y(0.06), W * 0.36, W * 0.36, '#d9c26a');
  fence(0.58, 0.06, 0.94, 0.42);
  D.add(X(0.85), Y(0.15), () => {
    seg(c, P(X(0.85), Y(0.15), 0), P(X(0.85), Y(0.15), W * 0.13), '#7a5a3a', Math.max(1.2, W * 0.012));
    cyl(c, X(0.85), Y(0.15), W * 0.07, W * 0.02, '#5f9a3a', 0, W * 0.13);
  });
  const gir = (gx, gy, ph) =>
    D.add(gx, gy, () => zAnimal(c, 'gir', gx, gy, W * 0.08, Math.cos(t * 0.2 + ph) > 0 ? 1 : -1, t, ph));
  gir(X(0.64 + Math.sin(t * 0.2) * 0.04), Y(0.22), 0);
  gir(X(0.74), Y(0.32 + Math.sin(t * 0.15) * 0.03), 2);
  const zeb = (zx, zy) =>
    D.add(zx, zy, () => zAnimal(c, 'zeb', zx, zy, W * 0.065, Math.cos(t * 0.3) > 0 ? 1 : -1, t, zx));
  zeb(X(0.82 + Math.sin(t * 0.3) * 0.03), Y(0.32));
  zeb(X(0.86), Y(0.37));
  /* penguins */
  Rc(c, X(0.06), Y(0.58), W * 0.36, W * 0.36, '#5aa9de');
  fence(0.06, 0.58, 0.42, 0.94);
  for (const [a, b, w2, h2] of [
    [0.08, 0.6, 0.14, 0.1],
    [0.24, 0.72, 0.15, 0.08],
    [0.1, 0.8, 0.1, 0.12],
  ])
    D.add(X(a + w2 / 2), Y(b + h2 / 2), () => {
      box3(c, X(a), Y(b), W * w2, W * h2, 0, W * 0.025, '#f2f8fb', '#cfe3ee', 0);
      box3(
        c,
        X(a + 0.02),
        Y(b + 0.02),
        W * w2 * 0.5,
        W * h2 * 0.5,
        W * 0.025,
        W * 0.02,
        '#ffffff',
        '#dbeaf2',
        0
      );
    });
  for (let k = 0; k < 7; k++) {
    const px = X(0.1 + (k % 4) * 0.035 + (k > 3 ? 0.16 : 0)),
      py = Y(0.63 + (k > 3 ? 0.12 : 0) + ((k * 7) % 3) * 0.012);
    D.add(px, py, () => zAnimal(c, 'peng', px, py, W * 0.05, k % 2 ? 1 : -1, t, k, W * 0.025));
  }
  {
    const a = t * 0.6;
    Ci(c, X(0.3 + Math.cos(a) * 0.06), Y(0.88 + Math.sin(a) * 0.03), W * 0.01, '#222');
  }
  /* walk-through aviary */
  Rc(c, X(0.58), Y(0.58), W * 0.36, W * 0.36, '#7fcf5f');
  for (const [a, b] of [
    [0.65, 0.7],
    [0.85, 0.66],
    [0.72, 0.86],
  ])
    D.add(X(a), Y(b), () => treeAt(c, X(a), Y(b), W * 0.05));
  D.add(X(0.76), Y(0.76), () => {
    const cx = X(0.76),
      cy = Y(0.76),
      R = W * 0.16,
      H = W * 0.24;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      let p = P(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 0);
      for (let m = 1; m <= 6; m++) {
        const ph = ((m / 6) * Math.PI) / 2,
          q = P(cx + Math.cos(a) * R * Math.cos(ph), cy + Math.sin(a) * R * Math.cos(ph), H * Math.sin(ph));
        scr(c, () => {
          c.strokeStyle = 'rgba(90,100,110,.55)';
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(p[0], p[1]);
          c.lineTo(q[0], q[1]);
          c.stroke();
        });
        p = q;
      }
    }
    for (const z of [0.35, 0.7]) {
      const pts = [];
      for (let k = 0; k <= 24; k++) {
        const a = (k / 24) * Math.PI * 2,
          rr = R * Math.cos(Math.asin(z));
        pts.push(P(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, H * z));
      }
      scr(c, () => {
        c.strokeStyle = 'rgba(90,100,110,.45)';
        c.lineWidth = 1;
        c.beginPath();
        pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
        c.stroke();
      });
    }
    for (let k = 0; k < 6; k++) {
      const a = t * (0.8 + k * 0.1) + k,
        q = P(cx + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.5, H * (0.4 + 0.2 * Math.sin(a * 2)));
      scr(c, () => {
        c.fillStyle = ['#e5484d', '#f5c518', '#3d8bfd', '#ff8fa3', '#3fb85c', '#fff'][k];
        c.beginPath();
        c.moveTo(q[0] - 3, q[1] - 1 - Math.sin(t * 12 + k) * 2);
        c.lineTo(q[0], q[1] + 1);
        c.lineTo(q[0] + 3, q[1] - 1 - Math.sin(t * 12 + k) * 2);
        c.fill();
      });
    }
  });
  /* gate, kiosk, visitors and trees */
  D.add(X(0.5), Y(0.97), () => {
    for (const a of [0.43, 0.55])
      box3(c, X(a), Y(0.95), W * 0.02, W * 0.03, 0, W * 0.12, '#8a5a3c', '#6b4a30', 0);
    box3(c, X(0.42), Y(0.95), W * 0.16, W * 0.03, W * 0.12, W * 0.035, '#3fa860', '#2f8a3f', 0);
    const q = P(X(0.5), Y(0.98), W * 0.135);
    scr(c, () => {
      c.fillStyle = '#fff';
      c.font = '700 ' + Math.max(5, W * 0.03) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('ZOO', q[0], q[1]);
    });
  });
  D.add(X(0.58), Y(0.52), () => {
    box3(c, X(0.56), Y(0.5), W * 0.06, W * 0.04, 0, W * 0.05, '#f2e8d5', '#e5484d', 0);
    box3(c, X(0.555), Y(0.495), W * 0.07, W * 0.05, W * 0.05, W * 0.01, '#e5484d', '#c0392b', 0);
  });
  for (let k = 0; k < 12; k++) {
    const u = (t * 0.03 + k / 12) % 1,
      on = k % 2,
      px = on ? X(0.5) + (k % 4 < 2 ? -1 : 1) * W * 0.015 : X(0.05 + u * 0.9),
      py = on ? Y(0.05 + u * 0.9) : Y(0.5) + (k % 4 < 2 ? -1 : 1) * W * 0.015;
    Ci(c, px, py, W * 0.007, CROWD[k % CROWD.length]);
  }
  for (const [a, b] of [
    [0.03, 0.5],
    [0.97, 0.5],
    [0.5, 0.03],
    [0.03, 0.97],
    [0.97, 0.97],
    [0.97, 0.03],
  ])
    D.add(X(a), Y(b), () => treeAt(c, X(a), Y(b), W * 0.035));
  D.run();
}
function drawZooBuilding(c, x, y, W, S, t) {
  if (W >= S * 2.5) {
    zoo3d(c, x, y, W, S, t);
    return;
  }
  lot(c, x, y, W, '#52bf3e');
  c.strokeStyle = '#8a5a3c';
  c.lineWidth = Math.max(1, W * 0.012);
  c.strokeRect(x + W * 0.04, y + W * 0.04, W * 0.92, W * 0.92);
  c.beginPath();
  c.moveTo(x + W * 0.5, y + W * 0.04);
  c.lineTo(x + W * 0.5, y + W * 0.96);
  c.moveTo(x + W * 0.04, y + W * 0.5);
  c.lineTo(x + W * 0.96, y + W * 0.5);
  c.stroke();
  /* the small zoo: an elephant, a giraffe and a lion standing in their pens (the same figures as the big zoos), plus a pond */
  Rc(c, x + W * 0.56, y + W * 0.06, W * 0.38, W * 0.38, '#d9c26a');
  Rc(c, x + W * 0.56, y + W * 0.56, W * 0.38, W * 0.38, '#c9b070');
  Ci(c, x + W * 0.26, y + W * 0.74, W * 0.13, '#5aa9de');
  Ci(c, x + W * 0.29, y + W * 0.7, W * 0.05, '#7cc4f0');
  {
    const D = createDrawQueue();
    D.add(x + W * 0.4, y + W * 0.14, () => treeAt(c, x + W * 0.4, y + W * 0.14, W * 0.06));
    D.add(x + W * 0.9, y + W * 0.9, () => treeAt(c, x + W * 0.9, y + W * 0.9, W * 0.06));
    D.add(x + W * 0.08, y + W * 0.56, () => treeAt(c, x + W * 0.08, y + W * 0.56, W * 0.05));
    const an = (k, ax, ay, sz, sp, ph) => {
      const m = Math.sin(t * sp + ph) * W * 0.05,
        px = ax + m,
        py = ay;
      D.add(px, py, () => zAnimal(c, k, px, py, W * sz, Math.cos(t * sp + ph) > 0 ? 1 : -1, t, ph));
    };
    an('ele', x + W * 0.22, y + W * 0.3, 0.15, 0.25, 0);
    an('gir', x + W * 0.75, y + W * 0.3, 0.13, 0.2, 1);
    an('lion', x + W * 0.74, y + W * 0.76, 0.11, 0.3, 2);
    D.run();
  }
}
