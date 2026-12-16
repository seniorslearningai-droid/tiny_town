function lot(c, x, y, w, col) {
  lotSurface(c, x, y, w, w, col);
}
const PARKG = '#62b956';
/* park boundary: one wall round the whole park area (no walls between neighbouring park squares). Each park area is either a stone wall
   with coping and piers, or wrought-iron railings with spear tips on a stone plinth. Gates with grand piers sit where the wall meets a road. */
const PKS = new Set(PKOPT.map((o) => o[0])),
  isPark = (j) => j >= 0 && (kind[j] === 6 || (kind[j] === 4 && PKS.has(blds[bid[j]]?.t))),
  isRoad = (j) => j >= 0 && kind[j] === 1;
const PSC = new Map();
function parkStyle(tx, ty) {
  const j0 = T(tx, ty);
  let root = PSC.get(j0);
  if (root == null) {
    const q = [j0],
      seen = new Set([j0]);
    root = j0; /* the whole connected park shares one style, keyed on its lowest square */
    for (let h = 0; h < q.length; h++) {
      const j = q[h];
      if (j < root) root = j;
      const x = j % COLS,
        y = (j / COLS) | 0;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        if (x + dx < 0 || x + dx >= COLS || y + dy < 0 || y + dy >= ROWS) continue;
        const k = T(x + dx, y + dy);
        if (!seen.has(k) && isPark(k)) {
          seen.add(k);
          q.push(k);
        }
      }
    }
    for (const j of seen) PSC.set(j, root);
  }
  const mx = root % COLS,
    my = (root / COLS) | 0;
  return [hh(mx * 31 + my * 17, 88) < 0.45, mx * 31 + my * 17];
}
function parkGate(tx, ty, dx, dy) {
  const ex = dy ? 1 : 0,
    ey = dx ? 1 : 0,
    ok = (px, py) => isPark(T(px, py)) && isRoad(T(px + dx, py + dy));
  let s0 = 0,
    s1 = 0;
  while (s0 < 12 && ok(tx - ex * (s0 + 1), ty - ey * (s0 + 1))) s0++;
  while (s1 < 12 && ok(tx + ex * (s1 + 1), ty + ey * (s1 + 1))) s1++;
  const n = s0 + s1 + 1,
    mid = (n - 1) >> 1;
  return (((s0 - mid) % 4) + 4) % 4 === 0;
}
function parkFence(c, b, front, W) {
  const [stone, sd] = parkStyle(b.x, b.y),
    bs = b.s || B[b.t].s,
    iron = '#1f2a26',
    gold = '#c9a227',
    lw = Math.max(1, W * 0.02),
    ST = ['#d8cfbd', '#c9bfa8', '#bdb6a6', '#cbb89a'][(hh(sd, 89) * 4) | 0],
    STs = shade(ST, -0.14),
    wallH = W * 0.12,
    plH = W * 0.04,
    fh = W * 0.18,
    th = W * 0.06,
    gw = W * 0.14;
  const pier = (px, py, pw, ph, fin) => {
    box3(c, px - pw / 2, py - pw / 2, pw, pw, 0, ph, ST, STs, 0);
    box3(c, px - pw * 0.62, py - pw * 0.62, pw * 1.24, pw * 1.24, ph, W * 0.014, shade(ST, 0.08), STs, 0);
    if (fin === 'urn') cyl(c, px, py, pw * 0.32, W * 0.03, gold, 1, ph + W * 0.014);
    else if (fin === 'lamp') {
      const q = P(px, py, ph + W * 0.014),
        q2 = P(px, py, ph + W * 0.07);
      scr(c, () => {
        c.strokeStyle = iron;
        c.lineWidth = lw;
        c.beginPath();
        c.moveTo(q[0], q[1]);
        c.lineTo(q2[0], q2[1]);
        c.stroke();
        c.fillStyle = NIGHT ? '#ffe9a8' : '#f4efe0';
        c.fillRect(q2[0] - W * 0.018, q2[1] - W * 0.04, W * 0.036, W * 0.04);
      });
    } else cyl(c, px, py, pw * 0.28, W * 0.01, shade(ST, 0.05), 1, ph + W * 0.014);
  };
  for (let ty = b.y; ty < b.y + bs; ty++)
    for (let tx = b.x; tx < b.x + bs; tx++) {
      const x = tx * W,
        y = ty * W,
        edges = front
          ? [
              [x, y + W, x + W, y + W, 0, 1],
              [x + W, y, x + W, y + W, 1, 0],
            ]
          : [
              [x, y, x + W, y, 0, -1],
              [x, y, x, y + W, -1, 0],
            ];
      for (const [x0, y0, x1, y1, dx, dy] of edges) {
        if (isPark(T(tx + dx, ty + dy))) continue;
        const vert = x0 === x1,
          ex = (x1 - x0) / W,
          ey = (y1 - y0) / W,
          gate = isRoad(T(tx + dx, ty + dy)) && parkGate(tx, ty, dx, dy),
          gu = gw / W;
        const spans = gate
          ? [
              [0, 0.5 - gu],
              [0.5 + gu, 1],
            ]
          : [[0, 1]];
        for (const [u0, u1] of spans) {
          const ax = x0 + (x1 - x0) * u0,
            ay = y0 + (y1 - y0) * u0,
            bx = x0 + (x1 - x0) * u1,
            by = y0 + (y1 - y0) * u1;
          const rx = Math.min(ax, bx) - (vert ? th / 2 : 0),
            ry = Math.min(ay, by) - (vert ? 0 : th / 2),
            rw = vert ? th : Math.abs(bx - ax),
            rd = vert ? Math.abs(by - ay) : th;
          if (stone) {
            box3(c, rx, ry, rw, rd, 0, wallH, ST, STs, 0);
            box3(
              c,
              rx - (vert ? th * 0.2 : 0),
              ry - (vert ? 0 : th * 0.2),
              rw + (vert ? th * 0.4 : 0),
              rd + (vert ? 0 : th * 0.4),
              wallH,
              W * 0.014,
              shade(ST, 0.1),
              STs,
              0
            );
            scr(c, () => {
              c.strokeStyle = 'rgba(90,75,55,.25)';
              c.lineWidth = Math.max(0.5, W * 0.006);
              for (const hz of [wallH * 0.35, wallH * 0.7]) {
                const p = P(ax, ay, hz),
                  q = P(bx, by, hz);
                c.beginPath();
                c.moveTo(p[0], p[1]);
                c.lineTo(q[0], q[1]);
                c.stroke();
              }
            });
          } else {
            box3(c, rx, ry, rw, rd, 0, plH, ST, STs, 0);
            scr(c, () => {
              c.strokeStyle = iron;
              c.fillStyle = iron;
              c.lineWidth = lw;
              const n = Math.max(3, Math.round((u1 - u0) * 14));
              for (let k = 0; k <= n; k++) {
                const u = u0 + ((u1 - u0) * k) / n,
                  px = x0 + (x1 - x0) * u,
                  py = y0 + (y1 - y0) * u,
                  p = P(px, py, plH),
                  q = P(px, py, fh);
                c.beginPath();
                c.moveTo(p[0], p[1]);
                c.lineTo(q[0], q[1]);
                c.stroke();
                c.beginPath();
                c.moveTo(q[0] - lw * 1.3, q[1]);
                c.lineTo(q[0], q[1] - lw * 3);
                c.lineTo(q[0] + lw * 1.3, q[1]);
                c.fill();
              }
              for (const hz of [plH + W * 0.018, fh * 0.82]) {
                const p = P(ax, ay, hz),
                  q = P(bx, by, hz);
                c.beginPath();
                c.moveTo(p[0], p[1]);
                c.lineTo(q[0], q[1]);
                c.stroke();
              }
            });
          }
        }
        for (const u of [0, 1])
          pier(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, W * 0.06, stone ? wallH * 1.3 : fh * 1.05, 'ball');
        if (gate) {
          const gx = (x0 + x1) / 2,
            gy = (y0 + y1) / 2,
            ph = W * 0.26,
            fin = hh(sd, 90) < 0.5 ? 'urn' : 'lamp',
            G = (s2, z) => P(gx + ex * s2, gy + ey * s2, z);
          for (const d of [-1, 1]) pier(gx + ex * d * gw, gy + ey * d * gw, W * 0.085, ph, fin);
          scr(c, () => {
            c.strokeStyle = iron;
            c.lineWidth = lw;
            const top = (u) => fh * 1.1 + Math.sin(Math.PI * u) * W * 0.06;
            for (let k = 0; k <= 10; k++) {
              const u = k / 10,
                sv = -gw * 0.85 + gw * 1.7 * u,
                p = G(sv, 0),
                q = G(sv, top(u));
              c.beginPath();
              c.moveTo(p[0], p[1]);
              c.lineTo(q[0], q[1]);
              c.stroke();
            }
            c.beginPath();
            for (let k = 0; k <= 12; k++) {
              const u = k / 12,
                p = G(-gw * 0.85 + gw * 1.7 * u, top(u));
              k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
            }
            c.stroke();
            for (const hz of [W * 0.03, fh * 0.55]) {
              const p = G(-gw * 0.85, hz),
                q = G(gw * 0.85, hz);
              c.beginPath();
              c.moveTo(p[0], p[1]);
              c.lineTo(q[0], q[1]);
              c.stroke();
            }
            c.strokeStyle = gold;
            c.lineWidth = Math.max(0.8, W * 0.012);
            for (const d of [-1, 1]) {
              const m = G(d * gw * 0.45, fh * 0.75);
              c.beginPath();
              c.arc(m[0], m[1], W * 0.025, 0, 7);
              c.stroke();
            }
            c.strokeStyle = iron;
            c.lineWidth = Math.max(1, W * 0.02);
            const a2 = G(-gw, ph * 1.02),
              b2 = G(gw, ph * 1.02),
              m2 = G(0, ph * 1.4);
            c.beginPath();
            c.moveTo(a2[0], a2[1]);
            c.quadraticCurveTo(
              m2[0] * 2 - (a2[0] + b2[0]) / 2,
              m2[1] * 2 - (a2[1] + b2[1]) / 2,
              b2[0],
              b2[1]
            );
            c.stroke();
            c.fillStyle = gold;
            c.beginPath();
            c.arc(m2[0], m2[1] - W * 0.005, Math.max(1.2, W * 0.022), 0, 7);
            c.fill();
          });
        }
      }
    }
}
function cross(c, x, y, r, col) {
  A(c, x, y);
  Rc(c, x - r * 0.3, y - r, r * 0.6, r * 2, col);
  Rc(c, x - r, y - r * 0.3, r * 2, r * 0.6, col);
}
function star(c, x, y, r, col) {
  A(c, x, y);
  c.fillStyle = col;
  c.beginPath();
  for (let k = 0; k < 10; k++) {
    const a = (k * Math.PI) / 5 - Math.PI / 2,
      rr = k % 2 ? r * 0.45 : r;
    c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  c.fill();
}
function flame(c, x, y, r, t) {
  A(c, x, y);
  const f = 1 + Math.sin(t * 20 + x) * 0.12;
  c.fillStyle = '#ff7a1a';
  c.beginPath();
  c.moveTo(x, y - r * 1.4 * f);
  c.quadraticCurveTo(x + r, y, x, y + r * 0.6);
  c.quadraticCurveTo(x - r, y, x, y - r * 1.4 * f);
  c.fill();
  c.fillStyle = '#ffd23f';
  c.beginPath();
  c.moveTo(x, y - r * 0.6 * f);
  c.quadraticCurveTo(x + r * 0.5, y + r * 0.2, x, y + r * 0.5);
  c.quadraticCurveTo(x - r * 0.5, y + r * 0.2, x, y - r * 0.6 * f);
  c.fill();
}
