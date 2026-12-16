/* 2x2 blocks behind the quay (aligned to the port's corner) for big buildings */
function portBlock(C, i) {
  const x = i % COLS,
    y = (i / COLS) | 0,
    bx = C.x0 + ((x - C.x0) & ~1),
    by = C.y0 + ((y - C.y0) & ~1),
    cs = [];
  for (const [a, b] of [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
  ]) {
    const j = T(bx + a, by + b);
    if (j < 0 || kind[j] !== 5 || PCI[j] !== PCI[i] || C.quay.some((e) => e[0] === j)) return null;
    cs.push(j);
  }
  if (hh(cs[0], 17) < 0.2) return null;
  return { a: cs[0], x: bx, y: by };
}
/* port machines: a reach stacker carrying a container, a forklift with a pallet, a yard tractor */
function D0(c, x, y, S, k) {
  truck(c, x, y, S * 0.9, ['#e5484d', '#3fb85c'][k % 2], 0);
}
function reachStk(c, x, y, S, t, seed, vert) {
  const col = ['#f5c518', '#e8762c', '#3d8bfd'][(hh(seed, 40) * 3) | 0],
    u = Math.sin(t * 0.4 + seed) * 0.5 + 0.5,
    L = S * 0.9,
    px = vert ? x : x + u * L,
    py = vert ? y + u * L : y,
    ch = CONT[(hh(seed, 41) * CONT.length) | 0],
    up = S * (0.1 + 0.1 * Math.abs(Math.sin(t * 0.8 + seed)));
  box3(
    c,
    px,
    py,
    vert ? S * 0.14 : S * 0.24,
    vert ? S * 0.24 : S * 0.14,
    0,
    S * 0.08,
    col,
    shade(col, -0.15),
    1
  );
  box3(
    c,
    px + (vert ? S * 0.03 : S * 0.04),
    py + (vert ? S * 0.04 : S * 0.03),
    S * 0.08,
    S * 0.08,
    S * 0.08,
    S * 0.08,
    '#cfe8f8',
    '#5d6670',
    0
  );
  seg(
    c,
    P(px + (vert ? S * 0.07 : S * 0.2), py + (vert ? S * 0.2 : S * 0.07), S * 0.1),
    P(px + (vert ? S * 0.07 : S * 0.34), py + (vert ? S * 0.34 : S * 0.07), up + S * 0.08),
    col,
    Math.max(1, S * 0.035)
  );
  box3(
    c,
    px + (vert ? -S * 0.04 : S * 0.26),
    py + (vert ? S * 0.26 : -S * 0.04),
    vert ? S * 0.22 : S * 0.16,
    vert ? S * 0.16 : S * 0.22,
    up,
    S * 0.08,
    shade(ch, 0.1),
    ch,
    0
  );
}
function forklift(c, x, y, S, t, seed) {
  const u = (t * 0.15 + hh(seed, 42)) % 1,
    px = x + S * 0.6 * (u < 0.5 ? u * 2 : 2 - u * 2);
  box3(c, px, y, S * 0.1, S * 0.08, 0, S * 0.06, '#f5c518', '#d9a400', 1);
  seg(
    c,
    P(px + S * 0.02, y + S * 0.04, S * 0.06),
    P(px + S * 0.02, y + S * 0.04, S * 0.15),
    '#333',
    Math.max(0.6, S * 0.015)
  );
  box3(c, px + S * 0.1, y, S * 0.08, S * 0.08, S * 0.02, S * 0.05, '#b48a52', '#8a5f3a', 0);
}
function portBig(c, x, y, S, t, k, s, seed) {
  const W = S * 2,
    lw2 = Math.max(1, S * 0.03);
  if (k === 'cold') {
    /* cold store: insulated white shed, roof fans, rows of refrigerated containers plugged in on racks */
    const h = S * (0.55 + s * 0.05);
    box3(c, x + W * 0.06, y + W * 0.06, W * 0.6, W * 0.55, 0, h, '#f4f6f8', '#e3e8ec', 1);
    faceDo(c, x + W * 0.06, y + W * 0.06, W * 0.6, W * 0.55, () => {
      c.fillStyle = '#3d8bfd';
      c.fillRect(x + W * 0.06, y + W * 0.61 - h * 0.85, W * 0.6, Math.max(1, S * 0.05));
      for (let k2 = 0; k2 < 3; k2++) {
        c.fillStyle = '#5d6670';
        c.fillRect(x + W * (0.1 + k2 * 0.19), y + W * 0.61 - h * 0.5, W * 0.12, h * 0.5);
      }
    });
    for (let k2 = 0; k2 < 3; k2++) {
      const fx = x + W * (0.14 + k2 * 0.18),
        fy = y + W * 0.2;
      cyl(c, fx, fy, S * 0.08, S * 0.04, '#9aa3ab', 0, h);
      const p = P(fx, fy, h + S * 0.04);
      scr(c, () => {
        c.strokeStyle = '#5d6670';
        c.lineWidth = Math.max(1, S * 0.02);
        const a = t * 6 + k2;
        c.beginPath();
        c.moveTo(p[0] - Math.cos(a) * S * 0.07, p[1] - Math.sin(a) * S * 0.03);
        c.lineTo(p[0] + Math.cos(a) * S * 0.07, p[1] + Math.sin(a) * S * 0.03);
        c.stroke();
      });
    }
    for (let r = 0; r < 3; r++)
      for (let z = 0; z < 2; z++)
        box3(
          c,
          x + W * 0.72,
          y + W * (0.08 + r * 0.17),
          W * 0.22,
          W * 0.12,
          z * S * 0.13,
          S * 0.13,
          '#f4f6f8',
          z ? '#e5484d' : '#ffffff',
          z ? 0 : 1
        );
    seg(c, P(x + W * 0.7, y + W * 0.06, S * 0.3), P(x + W * 0.7, y + W * 0.6, S * 0.3), '#5d6670', lw2);
    forklift(c, x + W * 0.1, y + W * 0.8, S, t, seed);
    box3(c, x + W * 0.7, y + W * 0.72, W * 0.24, W * 0.1, 0, S * 0.14, '#f4f6f8', '#3d8bfd', 1);
    return;
  }
  if (k === 'silo') {
    /* grain terminal: a row of tall silos, an elevator tower and a covered conveyor out to the quay */
    for (let q = 0; q < 4; q++)
      for (let r = 0; r < 2; r++) {
        const cx = x + W * (0.16 + q * 0.18),
          cy = y + W * (0.22 + r * 0.2);
        cyl(c, cx, cy, W * 0.085, S * (1.1 + s * 0.1), '#e6e2d8', 0, 0);
        cyl(c, cx, cy, W * 0.087, S * 0.04, '#cfc9bb', 0, S * (1.1 + s * 0.1) * 0.5);
      }
    box3(c, x + W * 0.76, y + W * 0.12, W * 0.16, W * 0.16, 0, S * (1.6 + s * 0.1), '#d8d2c4', '#b8b0a2', 1);
    owins(c, x + W * 0.76, y + W * 0.12, W * 0.16, W * 0.16, 0, S * (1.6 + s * 0.1), 1, '#9aa3ab');
    box3(
      c,
      x + W * 0.06,
      y + W * 0.34,
      W * 0.86,
      W * 0.05,
      S * (1.1 + s * 0.1),
      S * 0.08,
      '#9aa3ab',
      '#7d868f',
      0
    ); // gallery on top of the silos
    box3(c, x + W * 0.82, y + W * 0.3, W * 0.06, W * 0.66, S * 0.5, S * 0.08, '#9aa3ab', '#7d868f', 0);
    for (const fy of [0.5, 0.75, 0.95])
      seg(c, P(x + W * 0.85, y + W * fy, 0), P(x + W * 0.85, y + W * fy, S * 0.5), '#7d868f', lw2); // conveyor towards the quay
    for (let q = 0; q < 2; q++) {
      const u = (t * 0.12 + q * 0.5) % 1;
      D0(c, x + W * (0.1 + u * 0.6), y + W * 0.78, S, q);
    }
    return;
  }
  if (k === 'tanks') {
    /* oil terminal: big tanks inside a bund wall, pipe racks and a pump house */
    Rc(c, x + W * 0.04, y + W * 0.04, W * 0.92, W * 0.72, '#c9c3b4');
    for (const [a, b, c2, d] of [
      [0.04, 0.04, 0.96, 0.04],
      [0.04, 0.76, 0.96, 0.76],
      [0.04, 0.04, 0.04, 0.76],
      [0.96, 0.04, 0.96, 0.76],
    ])
      box3(
        c,
        x + W * Math.min(a, c2),
        y + W * Math.min(b, d),
        Math.max(S * 0.04, W * Math.abs(c2 - a)),
        Math.max(S * 0.04, W * Math.abs(d - b)),
        0,
        S * 0.08,
        '#bdb6a8',
        '#a39a88',
        0
      );
    for (const [fx, fy, r, col] of [
      [0.27, 0.25, 0.19, '#f4f6f8'],
      [0.7, 0.25, 0.19, '#f4f6f8'],
      [0.27, 0.58, 0.15, '#e8e2d0'],
      [0.7, 0.58, 0.15, '#f4f6f8'],
    ]) {
      const cx = x + W * fx,
        cy = y + W * fy;
      cyl(c, cx, cy, W * r, S * 0.55, col, 0, 0);
      cyl(c, cx, cy, W * r * 0.96, S * 0.02, '#c9ced3', 0, S * 0.55);
      seg(
        c,
        P(cx + W * r * 0.7, cy, 0),
        P(cx + W * r * 0.7, cy, S * 0.55),
        '#8a939c',
        Math.max(0.6, lw2 * 0.6)
      );
    }
    for (let q = 0; q < 2; q++)
      seg(
        c,
        P(x + W * 0.08, y + W * (0.86 + q * 0.04), S * 0.12),
        P(x + W * 0.92, y + W * (0.86 + q * 0.04), S * 0.12),
        ['#e8a91c', '#5d6670'][q],
        lw2 * 1.3
      );
    for (const fx of [0.15, 0.5, 0.85])
      box3(c, x + W * fx, y + W * 0.84, S * 0.04, W * 0.1, 0, S * 0.12, '#7d868f', '#5d6670', 0);
    box3(c, x + W * 0.4, y + W * 0.8, W * 0.18, W * 0.12, 0, S * 0.22, '#c9785a', '#b5654a', 1);
    return;
  }
  if (k === 'cars') {
    /* car terminal: a multi-deck car park and rows of new cars waiting to ship */
    const dh = S * 0.18;
    for (let z = 0; z < 3; z++) {
      box3(
        c,
        x + W * 0.06,
        y + W * 0.06,
        W * 0.5,
        W * 0.86,
        z * dh,
        S * 0.04,
        '#c9ced3',
        '#9aa3ab',
        z ? 0 : 1
      );
      if (z)
        for (const [a, b] of [
          [0.06, 0.06],
          [0.56, 0.06],
          [0.06, 0.92],
          [0.56, 0.92],
        ])
          seg(c, P(x + W * a, y + W * b, (z - 1) * dh), P(x + W * a, y + W * b, z * dh), '#9aa3ab', lw2);
    }
    box3(c, x + W * 0.06, y + W * 0.06, W * 0.5, W * 0.86, 3 * dh, S * 0.04, '#c9ced3', '#9aa3ab', 0);
    for (let r = 0; r < 4; r++)
      for (let q = 0; q < 4; q++)
        if (hh(seed + r * 5 + q, 44) < 0.75)
          box3(
            c,
            x + W * (0.09 + q * 0.12),
            y + W * (0.12 + r * 0.2),
            W * 0.08,
            W * 0.05,
            3 * dh + S * 0.04,
            S * 0.05,
            '#f4f6f8',
            CARC[(seed + r * 3 + q) % CARC.length],
            0
          );
    for (let r = 0; r < 6; r++)
      for (let q = 0; q < 3; q++)
        if (hh(seed + r * 7 + q, 45) < 0.85)
          miniCar(
            c,
            x + W * (0.62 + q * 0.11),
            y + W * (0.08 + r * 0.14),
            S * 0.1,
            S * 0.16,
            ['#ffffff', '#2b2f36', '#c9ced3', '#e5484d'][(r + q + seed) % 4],
            1
          );
    const u = (t * 0.1) % 1;
    miniCar(c, x + W * (0.6 + u * 0.3), y + W * 0.95, S * 0.16, S * 0.09, '#ffffff', 0);
    return;
  }
  if (k === 'bulk') {
    /* bulk terminal: coal and ore piles with a stacker-reclaimer machine running along its rails */
    for (const [fy, col, col2] of [
      [0.25, '#3a3a3a', '#2a2a2a'],
      [0.65, '#a0522d', '#7d4022'],
    ])
      for (let q = 0; q < 3; q++) {
        const cx = x + W * (0.2 + q * 0.3),
          cy = y + W * fy;
        const p0 = P(cx - W * 0.14, cy, 0),
          p1 = P(cx + W * 0.14, cy, 0),
          p2 = P(cx, cy, S * (0.35 + hh(seed + q, 46) * 0.2)),
          p3 = P(cx, cy + W * 0.1, 0);
        scr(c, () => {
          c.fillStyle = col;
          c.beginPath();
          c.moveTo(p0[0], p0[1]);
          c.lineTo(p2[0], p2[1]);
          c.lineTo(p1[0], p1[1]);
          c.lineTo(p3[0], p3[1]);
          c.fill();
          c.fillStyle = col2;
          c.beginPath();
          c.moveTo(p2[0], p2[1]);
          c.lineTo(p1[0], p1[1]);
          c.lineTo(p3[0], p3[1]);
          c.fill();
        });
      }
    for (const fy of [0.44, 0.48])
      Rc(c, x + W * 0.04, y + W * fy, W * 0.92, Math.max(0.6, S * 0.015), '#5d6670');
    const u = Math.sin(t * 0.25 + seed) * 0.5 + 0.5,
      mx = x + W * (0.1 + u * 0.7),
      my = y + W * 0.46;
    box3(c, mx - S * 0.12, my - S * 0.1, S * 0.24, S * 0.2, 0, S * 0.3, '#f5c518', '#d9a400', 1);
    box3(c, mx - S * 0.06, my - S * 0.06, S * 0.12, S * 0.12, S * 0.3, S * 0.12, '#e6e8ea', '#c9ced3', 0);
    const an = Math.sin(t * 0.4 + seed) * 0.6;
    seg(
      c,
      P(mx, my, S * 0.38),
      P(mx + Math.sin(an) * S * 0.7, my - Math.cos(an) * S * 0.7, S * 0.18),
      '#f5c518',
      Math.max(1.4, S * 0.05)
    );
    seg(
      c,
      P(mx, my, S * 0.38),
      P(mx - Math.sin(an) * S * 0.4, my + Math.cos(an) * S * 0.4, S * 0.5),
      '#d9a400',
      lw2
    );
    const wp = P(mx + Math.sin(an) * S * 0.7, my - Math.cos(an) * S * 0.7, S * 0.18);
    scr(c, () => {
      c.fillStyle = '#5d6670';
      c.beginPath();
      c.arc(wp[0], wp[1], Math.max(2, S * 0.08), 0, 7);
      c.fill();
    });
    return;
  }

  if (k === 'shed') {
    const h = S * (0.5 + s * 0.08),
      col = ['#d8d2c4', '#c9d6df', '#e3d3b8', '#cfd8cf'][(hh(seed, 3) * 4) | 0];
    box3(c, x + W * 0.06, y + W * 0.08, W * 0.88, W * 0.84, 0, h, col, shade(col, 0.12), 1);
    gable(
      c,
      x + W * 0.06,
      y + W * 0.08,
      W * 0.88,
      W * 0.84,
      h,
      S * 0.22,
      '#7d8a96',
      '#6b7782',
      shade(col, 0.12)
    );
    doors(c, x + W * 0.06, y + W * 0.08, W * 0.88, W * 0.84, h, 4, '#5d5a55');
    const q = P(x + W * 0.5, y + W * 0.92, h * 0.75);
    scr(c, () => {
      c.fillStyle = 'rgba(255,255,255,.85)';
      c.font = '700 ' + Math.max(5, S * 0.16) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('PORT ' + (1 + ((hh(seed, 5) * 9) | 0)), q[0], q[1]);
    });
    return;
  }
  /* container yard: rows of stacks with an overhead gantry crane rolling along them */
  const D = createDrawQueue();
  for (let r = 0; r < 4; r++)
    for (let k2 = 0; k2 < 3; k2++) {
      const ox = x + W * (0.08 + k2 * 0.3),
        oy = y + W * (0.1 + r * 0.21),
        hgt = 1 + ((hh(seed * 7 + r * 5 + k2, 4) * (s === 4 ? 4 : 3)) | 0);
      D.add(ox + W * 0.12, oy + W * 0.07, () => {
        for (let z = 0; z < hgt; z++) {
          const col = CONT[(hh(seed + r * 11 + k2 * 3 + z, 6) * CONT.length) | 0];
          box3(c, ox, oy, W * 0.26, W * 0.15, z * S * 0.13, S * 0.13, shade(col, 0.1), col, z ? 0 : 1);
        }
      });
    }
  D.add(x + W * 0.5, y + W * 0.96, () => reachStk(c, x + W * 0.04, y + W * 0.88, S, t, seed, 0));
  D.run();
  const g = (Math.sin(t * 0.35 + seed) * 0.5 + 0.5) * W * 0.7,
    gx = x + W * 0.08 + g,
    gh = S * (s === 4 ? 1 : 0.85),
    col = '#e8a91c';
  for (const [a, b] of [
    [0, 0.04],
    [0, 0.92],
    [0.14, 0.04],
    [0.14, 0.92],
  ])
    box3(c, gx + W * a * 0.5, y + W * b, S * 0.05, S * 0.05, 0, gh, col, shade(col, 0.15), 0);
  for (const a of [0, 0.14])
    box3(c, gx + W * a * 0.5, y + W * 0.04, S * 0.05, W * 0.92, gh, S * 0.07, col, shade(col, 0.15), 0);
  box3(
    c,
    gx,
    y + W * (0.3 + Math.sin(t * 0.6 + seed) * 0.25),
    S * 0.12,
    S * 0.12,
    gh + S * 0.07,
    S * 0.08,
    '#f2f2f2',
    '#ccc',
    0
  );
}
/* a ship-to-shore container crane: four legs on the quay, a tall A-frame, boom far out over the water */
function stsCrane(c, px, py, dx, dy, S, t, qi, s) {
  const col = s === 4 ? '#e5484d' : '#3d8bfd',
    sd = shade(col, 0.15),
    lh = S * (s === 4 ? 1.5 : 1.25),
    wl = Math.max(1, S * 0.045);
  const L = (a, b) => [px + S * (dx < 0 ? 1 - a : a), py + S * (dy < 0 ? 1 - b : b)];
  const legs = dx
    ? [
        [0.1, 0.12],
        [0.1, 0.88],
        [0.8, 0.12],
        [0.8, 0.88],
      ]
    : [
        [0.12, 0.1],
        [0.88, 0.1],
        [0.12, 0.8],
        [0.88, 0.8],
      ];
  for (const [a, b] of legs) {
    const [lx, ly] = L(a, b);
    box3(c, lx - S * 0.03, ly - S * 0.03, S * 0.06, S * 0.06, 0, lh, col, sd, 0);
  }
  for (const [a, b, a2, b2] of dx
    ? [
        [0.1, 0.12, 0.1, 0.88],
        [0.8, 0.12, 0.8, 0.88],
      ]
    : [
        [0.12, 0.1, 0.88, 0.1],
        [0.12, 0.8, 0.88, 0.8],
      ]) {
    const [x1, y1] = L(a, b),
      [x2, y2] = L(a2, b2);
    seg(c, P(x1, y1, S * 0.35), P(x2, y2, S * 0.35), sd, wl);
    seg(c, P(x1, y1, lh), P(x2, y2, lh), sd, wl);
  }
  /* boom: from behind the crane out over the water */
  const out = S * 2.4,
    back = S * 0.7,
    mid = L(0.5, 0.5),
    bx0 = mid[0] - (dx || 0) * (S * 0.45 + back),
    by0 = mid[1] - (dy || 0) * (S * 0.45 + back),
    bx1 = mid[0] + (dx || 0) * (S * 0.5 + out),
    by1 = mid[1] + (dy || 0) * (S * 0.5 + out),
    bw = S * 0.14;
  box3(
    c,
    Math.min(bx0, bx1) - (dx ? 0 : bw / 2),
    Math.min(by0, by1) - (dy ? 0 : bw / 2),
    dx ? Math.abs(bx1 - bx0) : bw,
    dy ? Math.abs(by1 - by0) : bw,
    lh,
    S * 0.1,
    shade(col, 0.05),
    sd,
    0
  );
  const ap = P(mid[0], mid[1], lh + S * 0.75);
  seg(
    c,
    P(
      mid[0] - (dx || 0) * S * 0.35 - (dy ? S * 0.3 : 0),
      mid[1] - (dy || 0) * S * 0.35 - (dx ? S * 0.3 : 0),
      lh + S * 0.1
    ),
    ap,
    col,
    wl
  );
  seg(
    c,
    P(
      mid[0] - (dx || 0) * S * 0.35 + (dy ? S * 0.3 : 0),
      mid[1] - (dy || 0) * S * 0.35 + (dx ? S * 0.3 : 0),
      lh + S * 0.1
    ),
    ap,
    col,
    wl
  );
  seg(c, ap, P(bx1, by1, lh + S * 0.1), '#555', Math.max(0.6, S * 0.015));
  seg(c, ap, P(bx0, by0, lh + S * 0.1), '#555', Math.max(0.6, S * 0.015));
  box3(
    c,
    bx0 - (dx ? 0 : S * 0.15) + (dx < 0 ? -S * 0.3 : 0),
    by0 - (dy ? 0 : S * 0.15) + (dy < 0 ? -S * 0.3 : 0),
    dx ? S * 0.3 : S * 0.3,
    dy ? S * 0.3 : S * 0.3,
    lh - S * 0.05,
    S * 0.2,
    '#e6e8ea',
    '#c9ced3',
    0
  );
  const f = Math.sin(t * 0.5 + qi) * 0.5 + 0.5,
    tx = mid[0] + (dx || 0) * (-S * 0.2 + f * (S * 0.6 + out)),
    ty = mid[1] + (dy || 0) * (-S * 0.2 + f * (S * 0.6 + out));
  box3(c, tx - S * 0.08, ty - S * 0.08, S * 0.16, S * 0.16, lh - S * 0.1, S * 0.1, '#f2f2f2', '#bbb', 0);
  const hz = lh * (0.45 + 0.35 * Math.abs(Math.sin(t * 0.9 + qi)));
  seg(c, P(tx, ty, lh - S * 0.1), P(tx, ty, hz), '#333', Math.max(0.6, S * 0.012));
  box3(
    c,
    tx - S * 0.1,
    ty - S * 0.05,
    S * 0.2,
    S * 0.1,
    hz - S * 0.08,
    S * 0.08,
    CONT[qi % CONT.length],
    shade(CONT[qi % CONT.length], 0.15),
    0
  );
}
function drawSeaportBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#b8bcc0');
  const D = createDrawQueue(),
    lw2 = Math.max(1, S * 0.025),
    CC = ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c', '#e8762c', '#2f8f8a', '#8a5cd6', '#c9ced3'];
  /* a working harbour laid out in local coordinates (v=0 is the quay) and turned to face the water: quay with bollards, two gantry cranes, container stacks, straddle carrier, transit shed, office with radar, fuel tanks, lorries */
  const tx0 = Math.round(x / S),
    ty0 = Math.round(y / S),
    wet = (px, py) => {
      const j = T(px, py);
      return j >= 0 && ter[j] === 1;
    },
    side = [0, 1, 2, 3].map((o) => {
      let n = 0;
      for (let k = 0; k < 3; k++) {
        if (o === 0 && wet(tx0 + k, ty0 - 1)) n++;
        if (o === 1 && wet(tx0 - 1, ty0 + k)) n++;
        if (o === 2 && wet(tx0 + k, ty0 + 3)) n++;
        if (o === 3 && wet(tx0 + 3, ty0 + k)) n++;
      }
      return n;
    }),
    o = side.indexOf(Math.max(...side));
  const M2 = (u, v, fw = 0, fd = 0) =>
    o === 0
      ? [u, v, fw, fd]
      : o === 1
        ? [v, u, fd, fw]
        : o === 2
          ? [u, 1 - v - fd, fw, fd]
          : [1 - v - fd, u, fd, fw];
  const R = (u, v, fw, fd, col) => {
      const [p, q, w, d] = M2(u, v, fw, fd);
      Rc(c, x + W * p, y + W * q, W * w, W * d, col);
    },
    Q = (u, v, z = 0) => {
      const [p, q] = M2(u, v);
      return P(x + W * p, y + W * q, z);
    },
    XY = (u, v) => {
      const [p, q] = M2(u, v);
      return [x + W * p, y + W * q];
    },
    B3 = (u, v, fw, fd, z, h, top, side2, sh) => {
      const [p, q, w, d] = M2(u, v, fw, fd);
      box3(c, x + W * p, y + W * q, W * w, W * d, z, h, top, side2, sh);
    },
    add = (u, v, fn) => {
      const [px, py] = XY(u, v);
      D.add(px, py, fn);
    };
  R(0, 0, 1, 0.12, '#7d848b');
  R(0, 0.11, 1, 0.015, '#f5c518');
  for (let k = 0; k < 8; k++) {
    const [px, py] = XY(0.06 + k * 0.125, 0.04);
    Ci(c, px, py, Math.max(1, S * 0.035), '#2b2f36');
    R(0.03 + k * 0.125, 0.003, 0.05, 0.012, '#3a3f45');
  } // quay, bollards, fenders
  for (let k = 0; k < 2; k++) R(0, 0.15 + k * 0.04, 0.7, 0.012, '#5d6670');
  R(0.02, 0.92, 0.96, 0.06, '#9aa0a6'); // crane rails, gate road
  const crane = (cu, ph) =>
    add(cu, 0.2, () => {
      const hz = W * 0.42,
        mv = Math.sin(t * 0.5 + ph);
      for (const u of [cu - 0.08, cu + 0.08])
        for (const v of [0.13, 0.27]) seg(c, Q(u, v, 0), Q(u, v, hz), '#e8762c', Math.max(1.4, S * 0.04));
      for (const u of [cu - 0.08, cu + 0.08])
        seg(c, Q(u, 0.13, hz * 0.5), Q(u, 0.27, hz * 0.5), '#c95f1c', lw2);
      B3(cu - 0.09, 0.12, 0.18, 0.03, hz, W * 0.03, '#e8762c', '#c95f1c', 0);
      B3(cu - 0.09, 0.26, 0.18, 0.03, hz, W * 0.03, '#e8762c', '#c95f1c', 0);
      B3(cu - 0.03, -0.14, 0.06, 0.5, hz + W * 0.03, W * 0.035, '#e8762c', '#c95f1c', 0);
      B3(cu - 0.035, 0.3, 0.07, 0.06, hz + W * 0.065, W * 0.05, '#f2efe8', '#cfc8b8', 0);
      seg(c, Q(cu, 0.2, hz), Q(cu, 0.2, hz + W * 0.1), '#c95f1c', lw2);
      seg(c, Q(cu, 0.2, hz + W * 0.1), Q(cu, -0.12, hz + W * 0.03), '#8a939c', Math.max(0.6, lw2 * 0.5));
      seg(c, Q(cu, 0.2, hz + W * 0.1), Q(cu, 0.36, hz + W * 0.03), '#8a939c', Math.max(0.6, lw2 * 0.5));
      const tv = 0.02 + mv * 0.12;
      B3(cu - 0.04, tv - 0.02, 0.08, 0.04, hz - W * 0.03, W * 0.03, '#5d6670', '#3f4852', 0);
      const cz = hz * (0.45 + 0.35 * Math.abs(Math.cos(t * 0.5 + ph)));
      seg(c, Q(cu, tv, hz - W * 0.03), Q(cu, tv, cz + W * 0.04), '#333', Math.max(0.6, lw2 * 0.5));
      B3(
        cu - 0.05,
        tv - 0.02,
        0.1,
        0.04,
        cz,
        W * 0.04,
        CC[((Math.floor(t * 0.16 + ph) % 8) + 8) % 8],
        '#4a4f55',
        0
      );
    }); // gantry crane with a moving trolley and container
  crane(0.16, 0);
  crane(0.46, 2);
  const a0 = tx0 * 7 + ty0 * 3,
    stack = (fu, fv, nu, nv, sd) => {
      for (let r = 0; r < nv; r++)
        for (let q = 0; q < nu; q++) {
          const h = 1 + ((hh(a0 + sd + q * 7 + r * 13, 9) * 3) | 0),
            u = fu + q * 0.095,
            v = fv + r * 0.05;
          add(u + 0.04, v + 0.02, () => {
            for (let k = 0; k < h; k++) {
              const col = CC[(hh(a0 + sd + q + r * 5 + k * 3, 11) * 8) | 0];
              B3(u, v, 0.085, 0.04, k * W * 0.04, W * 0.04, shade(col, 0.08), col, k === 0 ? 1 : 0);
            }
          });
        }
    };
  stack(0.04, 0.36, 6, 4, 0);
  stack(0.04, 0.6, 4, 3, 50); // container stacks
  {
    const w = (t * 0.07) % 1,
      u = 0.05 + 0.55 * (w < 0.5 ? w * 2 : 2 - w * 2);
    add(u, 0.555, () => {
      for (const du of [0, 0.07])
        for (const dv of [0, 0.05])
          seg(c, Q(u + du, 0.555 + dv, 0), Q(u + du, 0.555 + dv, W * 0.16), '#f5c518', lw2);
      B3(u - 0.005, 0.55, 0.08, 0.06, W * 0.16, W * 0.02, '#f5c518', '#d9a400', 0);
      B3(u + 0.01, 0.56, 0.05, 0.04, W * 0.06, W * 0.04, CC[2], '#4a4f55', 0);
    });
  } // straddle carrier
  add(0.84, 0.45, () => {
    B3(0.72, 0.3, 0.25, 0.3, 0, W * 0.16, '#b9c0c7', '#dfe3e8', 1);
    B3(0.73, 0.31, 0.23, 0.28, W * 0.16, W * 0.03, '#5d7d96', '#4a6a82', 0);
    B3(0.76, 0.36, 0.17, 0.18, W * 0.19, W * 0.03, '#6d8da6', '#4a6a82', 0);
  }); // transit shed with a stepped roof
  add(0.84, 0.74, () => {
    const [p, q, w, d] = M2(0.76, 0.66, 0.18, 0.14);
    box3(c, x + W * p, y + W * q, W * w, W * d, 0, W * 0.22, '#e8ebee', '#f4f6f8', 1);
    owins(c, x + W * p, y + W * q, W * w, W * d, 0, W * 0.22, 1, '#8fc3e8');
    seg(c, Q(0.85, 0.73, W * 0.22), Q(0.85, 0.73, W * 0.34), '#8a939c', lw2);
    const an = t * 2,
      pp = Q(0.85, 0.73, W * 0.34);
    scr(c, () => {
      c.strokeStyle = '#e5484d';
      c.lineWidth = Math.max(1, S * 0.03);
      c.beginPath();
      c.moveTo(pp[0] - Math.cos(an) * S * 0.1, pp[1] - Math.sin(an) * S * 0.04);
      c.lineTo(pp[0] + Math.cos(an) * S * 0.1, pp[1] + Math.sin(an) * S * 0.04);
      c.stroke();
    });
  }); // port office with spinning radar
  for (const [u, v] of [
    [0.58, 0.74],
    [0.66, 0.84],
  ])
    add(u, v, () => {
      const [px, py] = XY(u, v);
      cyl(c, px, py, W * 0.045, W * 0.1, '#eef1f4', 1);
    }); // fuel tanks
  for (let k = 0; k < 2; k++) {
    const u = 0.04 + ((t * 0.05 + k * 0.5) % 1) * 0.8;
    add(u, 0.95, () => {
      const [px, py] = XY(u, 0.925);
      truck(c, px, py, S * 0.9, CC[(k * 3 + 1) % 8], o === 1 || o === 3);
    });
  } // lorries on the gate road
  D.run();
}
