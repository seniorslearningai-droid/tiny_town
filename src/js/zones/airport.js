// tile helpers: u along the long side, v across
function pUV(C, i) {
  const x = i % COLS,
    y = (i / COLS) | 0;
  return C.horiz ? [x - C.x0, y - C.y0] : [y - C.y0, x - C.x0];
}
function pXY(C, u, v) {
  return C.horiz ? [(C.x0 + u) * S, (C.y0 + v) * S] : [(C.x0 + v) * S, (C.y0 + u) * S];
}
function pRect(C, u, v, fu, fv, wu, wv) {
  const [x, y] = pXY(C, u, v);
  return C.horiz ? [x + fu * S, y + fv * S, wu * S, wv * S] : [x + fv * S, y + fu * S, wv * S, wu * S];
}
const AP_PARK_WIDTH = 4,
  AP_PARK_DEPTH = 2;
function apIn(C, i) {
  const [u, v] = pUV(C, i);
  if (C.type !== 1 || C.L < 3 || C.W < 3) return [C, u, v, false];
  // Inset the parallel strips so crosswind runways continue past their intersections.
  // Keep the full fenced perimeter, even when the runway ends extend beyond the core.
  if (!C.inn || C.inn.layoutStage !== C.stage) {
    const L = C.L - 2,
      W = C.W - 2,
      inner = (C.inn = Object.create(C));
    const cross = C.stage === 4 && L >= 8 && W >= 7 && C.tiles.length === C.L * C.W;
    const pad = cross ? Math.min(3, Math.floor((W - (W >= 11 ? 9 : 5)) / 2)) : 0;
    const cols = !cross
      ? []
      : L >= 16 && W >= 11
        ? [3, 6]
        : [Math.max(1, Math.min(3, L - AP_PARK_WIDTH - 4))];
    Object.assign(inner, {
      layoutStage: C.stage,
      L,
      W: W - 2 * pad,
      pad,
      cols,
      x0: C.x0 + 1 + (C.horiz ? 0 : pad),
      y0: C.y0 + 1 + (C.horiz ? pad : 0),
    });
    if (cross) inner.transverse = { horiz: !C.horiz, L: W, W: L, x0: C.x0 + 1, y0: C.y0 + 1 };
  }
  return u === 0 || v === 0 || u === C.L - 1 || v === C.W - 1
    ? [C, u, v, true]
    : [C.inn, u - 1, v - 1 - C.inn.pad, false];
}
function apFence(c, i, px, py, S) {
  const h = S * 0.42,
    o = S * 0.1,
    post = Math.max(1, S * 0.025);
  for (const [dx, dy] of [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ]) {
    const j = T((i % COLS) + dx, ((i / COLS) | 0) + dy);
    if (j >= 0 && kind[j] === 5 && pz[j] === 1 && PCI[j] === PCI[i]) continue;
    const [ax, ay, bx, by] = dx
      ? [dx > 0 ? px + S - o : px + o, py, dx > 0 ? px + S - o : px + o, py + S]
      : [px, dy > 0 ? py + S - o : py + o, px + S, dy > 0 ? py + S - o : py + o];
    setM(c, SCR);
    c.globalAlpha = 0.38;
    poly(c, [P(ax, ay, 0), P(bx, by, 0), P(bx, by, h), P(ax, ay, h)], '#9aa6b2');
    c.globalAlpha = 1;
    c.strokeStyle = 'rgba(90,100,110,.5)';
    c.lineWidth = 0.6;
    c.beginPath();
    for (let k = 0; k <= 6; k++) {
      const f = k / 6,
        p = P(ax + (bx - ax) * f, ay + (by - ay) * f, 0),
        q = P(ax + (bx - ax) * Math.min(1, f + 0.17), ay + (by - ay) * Math.min(1, f + 0.17), h);
      c.moveTo(p[0], p[1]);
      c.lineTo(q[0], q[1]);
    }
    c.stroke();
    seg(c, P(ax, ay, h), P(bx, by, h), '#6b7580', Math.max(1, S * 0.02));
    seg(c, P(ax, ay, h * 1.12), P(bx, by, h * 1.12), '#8a939c', Math.max(0.6, S * 0.01));
    for (const f of [0, 0.5, 1]) {
      const x = ax + (bx - ax) * f,
        y = ay + (by - ay) * f;
      seg(c, P(x, y, 0), P(x, y, h * 1.15), '#5d6670', post);
    }
  }
}
// where the tower and terminal go: the row furthest from the runway that has a long enough stretch of real
// airport tiles (zones painted around existing buildings have gaps), terminal centred in that stretch
// where the tower and terminal go: the row(s) furthest from the runway with a long enough stretch of real
// airport tiles (zones painted around existing buildings have gaps). Two rows deep when there is room:
// a 2x2 control tower and a two-deep terminal; otherwise one row.
function apLay(C) {
  const s = C.stage;
  if (Object.prototype.hasOwnProperty.call(C, 'lay') && C.lay.s === s) return C.lay;
  const L = C.L,
    W = C.W,
    has = new Set();
  for (const j of C.tiles) {
    const [u, v] = pUV(C, j);
    if (u >= 0 && v >= 0 && u < L && v < W) has.add(u * 64 + v);
  }
  const reserve = C.pad ? C.cols[C.cols.length - 1] + 1 + AP_PARK_WIDTH : 0;
  const rw2 = s >= 2 && W >= 9,
    vmax = rw2 ? W - 3 : W - 1,
    minRow = s >= 2 && W >= 3 ? 2 : 1,
    tsp =
      s === 1
        ? 1
        : s === 2
          ? 3
          : s === 3
            ? Math.max(4, (L * 0.5) | 0)
            : L >= 14
              ? L - 6 - (L >= 20 ? 2 : 0)
              : Math.max(6, L - 6);
  const find = (D, need) => {
    let best = null;
    for (let v = vmax; v >= minRow + D - 1; v--) {
      const ok = (x) => {
        for (let d = 0; d < D; d++) if (!has.has(x * 64 + v - d)) return false;
        return true;
      };
      for (let u = reserve; u < L;) {
        if (!ok(u)) {
          u++;
          continue;
        }
        let e = u;
        while (e < L && ok(e)) e++;
        const r = { v, a: u, e, len: e - u };
        if (!best || (r.len > best.len && best.len < need)) best = r;
        u = e;
      }
      if (best && best.len >= need) break;
    }
    return best;
  };
  let D = 2,
    tw = 2,
    b = find(2, s === 1 ? 4 : 2 + tsp);
  if (reserve && b && b.len === 2) tw = 1;
  else if (!b || b.len < 3) {
    D = 1;
    tw = 1;
    b = find(1, s === 1 ? 3 : 1 + tsp);
  }
  if (!b) {
    D = 1;
    tw = 1;
    b = { v: vmax, a: 0, e: L, len: L };
  }
  if (reserve) b.len -= Math.min(2, Math.max(0, b.len - 4)); // space for hangars
  let span, tu, t0;
  if (s === 1) {
    tu = b.a;
    t0 = b.a + tw;
    span = 1;
  } else {
    span = Math.max(1, Math.min(tsp, b.len - tw - (reserve && b.len >= 14 ? 4 : 0)));
    tu = b.a + Math.max(0, s === 4 && L >= 14 ? b.len - tw - span - 1 : Math.floor((b.len - tw - span) / 2));
    t0 = tu + tw;
  }
  // Leave room for the garage beside the hotel without moving the far terminal end.
  if (s === 4 && !reserve && D === 2 && span >= 9 && tu - b.a === AP_PARK_WIDTH + 1) {
    tu++;
    t0++;
    span--;
  }
  const heli = [],
    want = s >= 4 ? 2 : s >= 2 ? 1 : 0,
    okH = (u, v) =>
      u >= reserve &&
      has.has(u * 64 + v) &&
      !heli.some((h) => Math.abs(h[0] - u) < 2 && Math.abs(h[1] - v) < 2);
  if (want) {
    for (let u = L - 3; u >= t0 + span + (s >= 3 ? 1 : 0) && heli.length < want; u--)
      if (okH(u, b.v) && !(s === 4 && u === 0)) heli.push([u, b.v]);
    for (let v = b.v - D; v >= 2 && heli.length < want; v--)
      for (let u = L - 1; u >= 0 && heli.length < want; u--) {
        if (v === b.v - D && u >= t0 && u < t0 + span) continue;
        if (okH(u, v)) heli.push([u, v]);
      }
    if (!heli.length && okH(L - 2, b.v)) heli.push([L - 2, b.v]);
  }
  const lay = { s, tr: b.v, D, tw, tu, a: b.a, e: b.e, t0, span, top: b.v - D + 1, rw2, heli };
  /* a large airport has two terminals with a plaza and monorail station between them; the monorail runs along the kerb to a station by the car parks and hotel */
  lay.mono =
    s === 4 && D === 2 && tu >= reserve + 3 && span >= 8 ? { a: tu - 2, m0: t0 + (span >> 1) - 1 } : null;
  if (C.pad) {
    lay.strips = [[C, 0, 1, 0]];
    if (rw2) lay.strips.push([C, W - 1, -1, 0.06]);
    C.cols.forEach((col, i) => lay.strips.push([C.transverse, col, i ? -1 : 1, 0.5 + i * 0.06]));
  }
  lay.pc = s >= 3 ? apPiers(C, lay) : null;
  lay.vl = Math.max(2, lay.pc ? lay.pc.v0 - 1 : lay.top - 2);
  if (s === 4 && !C.pad && rw2 && lay.vl >= 8 && C.tiles.length < (L + 2) * (W + 2)) {
    // An L-shaped airport can use the narrow arm for crosswind traffic.
    // Only use continuous pavement. Keep the established terminal and its gate lane.
    const width = (v) => {
      let u = 0;
      while (u < L && has.has(u * 64 + v)) u++;
      return u;
    };
    const row = lay.vl - 1,
      end = lay.vl + 3,
      len = width(row);
    let arm = L;
    for (let v = 0; v < end; v++) arm = Math.min(arm, width(v));
    if (arm >= 6 && arm < len && len >= 12 && width(lay.vl) >= len && width(W - 1) === L && end < lay.top) {
      const axis = { x0: C.x0, y0: C.y0, horiz: C.horiz, L: len };
      C.cols = [1, arm - 2];
      C.transverse = { ...axis, horiz: !C.horiz, L: end };
      C.wing = { row, axis, arm };
      lay.strips = [
        [axis, row, 1, 0],
        [C, W - 1, -1, 0.06],
        [C.transverse, 1, 1, 0.5],
        [C.transverse, arm - 2, -1, 0.56],
      ];
    }
  }
  C.lay = lay;
  // Reserve four tiles along the terminal and two deep. A leftover strip becomes a service apron.
  lay.parking = new Map();
  const free = new Set(['garage', 'park', 'lstay', 'mstorey', 'carpark']);
  for (let v = lay.tr - 1; v >= 2; v--) {
    if (s !== 1 && v !== lay.tr - 1) break;
    for (let u = 0; u <= L - AP_PARK_WIDTH; u++) {
      const cells = [];
      for (let a = 0; a < AP_PARK_WIDTH; a++)
        for (let b = 0; b < AP_PARK_DEPTH; b++) cells.push([u + a, v + b]);
      if (!cells.every(([a, b]) => has.has(a * 64 + b) && !lay.parking.has(a * 64 + b))) continue;
      const roles = cells.map(([a, b]) => apBaseRole(C, a, b, lay));
      if (!roles.every((r) => free.has(r) || (s === 1 && r === 'gapark'))) continue;
      const lot = { u, v, role: s === 1 ? 'carpark' : 'garage' };
      for (const [a, b] of cells) lay.parking.set(a * 64 + b, lot);
    }
  }
  return lay;
}
function apTower(c, cx, cy, s, t, k) {
  const m = k === 2 ? 1.75 : 1,
    th = S * (s === 1 ? 0.55 : 0.75 + s * 0.2) * (k === 2 ? 1.4 : 1),
    cw = S * (s === 1 ? 0.13 : 0.16 + s * 0.02) * m;
  if (s === 1) {
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      seg(
        c,
        P(cx + a * S * 0.14 * m, cy + b * S * 0.14 * m, 0),
        P(cx + a * S * 0.08 * m, cy + b * S * 0.08 * m, th),
        '#9aa3ab',
        Math.max(1, S * 0.025 * m)
      );
    for (const f of [0.33, 0.66])
      seg(
        c,
        P(cx - S * 0.12 * m, cy, th * f),
        P(cx + S * 0.12 * m, cy, th * f),
        '#9aa3ab',
        Math.max(1, S * 0.018 * m)
      );
    box3(
      c,
      cx - S * 0.3 * m,
      cy + S * 0.2 * m,
      S * 0.6 * m,
      S * 0.3 * m,
      0,
      S * 0.18,
      '#e9e2d0',
      '#d9cfb8',
      1
    );
  } else {
    const bw = S * 0.36 * m,
      bd = S * 0.3 * m;
    box3(c, cx - bw, cy - bd, bw * 2, bd * 2, 0, S * 0.22 * m, '#d9dde1', '#b9c0c7', 1);
    owins(c, cx - bw, cy - bd, bw * 2, bd * 2, 0, S * 0.22 * m, 1, '#dff0fb');
    cyl(c, cx, cy, S * 0.1 * m, th - S * 0.22 * m, '#eef0f2', 0, S * 0.22 * m);
  }
  box3(c, cx - cw * 1.15, cy - cw * 1.15, cw * 2.3, cw * 2.3, th, S * 0.03 * m, '#cfd5db', '#aab3bd', 0);
  box3(c, cx - cw, cy - cw, cw * 2, cw * 2, th + S * 0.03 * m, S * 0.14 * m, '#2f3a45', '#7fc0ea', 0);
  const top = th + S * 0.17 * m;
  box3(c, cx - cw * 1.05, cy - cw * 1.05, cw * 2.1, cw * 2.1, top, S * 0.025, '#4a5560', '#4a5560', 0);
  seg(c, P(cx, cy, top), P(cx, cy, top + S * 0.22 * m), '#5d6670', Math.max(1, S * 0.02 * m));
  if (s >= 3) {
    const a = t * 2,
      rx = Math.cos(a) * S * 0.1 * m,
      ry = Math.sin(a) * S * 0.1 * m;
    seg(
      c,
      P(cx - rx, cy - ry, top + S * 0.08 * m),
      P(cx + rx, cy + ry, top + S * 0.08 * m),
      '#e6e8ea',
      Math.max(1.2, S * 0.035 * m)
    );
  }
  if (((t * 2) | 0) % 2) {
    const q = P(cx, cy, top + S * 0.22 * m);
    scr(c, () => {
      c.fillStyle = '#e5484d';
      c.fillRect(q[0] - 2, q[1] - 2, 4, 4);
    });
  }
}
function drawAirportBuilding(c, x, y, W, t) {
  lot(c, x, y, W, '#5fc24a');
  Rc(c, x, y + W * 0.62, W, W * 0.18, '#555b63');
  for (let k = 0; k < 8; k++) Rc(c, x + W * (0.06 + k * 0.12), y + W * 0.705, W * 0.06, W * 0.012, '#fff');
  for (let k = 0; k < 4; k++) {
    Rc(c, x + W * 0.015, y + W * (0.64 + k * 0.04), W * 0.03, W * 0.02, '#fff');
    Rc(c, x + W * 0.955, y + W * (0.64 + k * 0.04), W * 0.03, W * 0.02, '#fff');
  }
  Rc(c, x + W * 0.2, y + W * 0.5, W * 0.08, W * 0.12, '#6d737b');
  block(c, x + W * 0.06, y + W * 0.46, W * 0.48, W * 0.22, W * 0.12, '#dfe6ee', '#b8c4d0');
  wins(c, x + W * 0.08, y + W * 0.46 - W * 0.1, W * 0.44, W * 0.08, 6, 1);
  withBB(c, x + W * 0.755, y + W * 0.46, () => {
    Rc(c, x + W * 0.74, y + W * 0.12, W * 0.03, W * 0.34, '#c9ced3');
    Ci(c, x + W * 0.755, y + W * 0.12, W * 0.06, '#3a5f7f');
    Ci(c, x + W * 0.755, y + W * 0.12, W * 0.04, '#8fc3e8');
  });
  {
    const p = (t * 0.08) % 1.4,
      px = x + W * (0.05 + p * 0.9),
      lift = p > 0.7 ? (p - 0.7) * W * 0.5 : 0,
      sc = 1 + (p > 0.7 ? (p - 0.7) * 0.8 : 0);
    if (p < 1.25) {
      setM(c, GM);
      c.save();
      c.translate(px, y + W * 0.71 - lift);
      c.scale(sc, sc);
      c.fillStyle = 'rgba(0,0,0,.15)';
      if (lift) c.fillRect(-W * 0.06, lift / sc, W * 0.12, W * 0.02);
      RR(c, -W * 0.08, -W * 0.015, W * 0.16, W * 0.03, W * 0.015, '#fff');
      Rc(c, -W * 0.02, -W * 0.07, W * 0.035, W * 0.14, '#e6ebf0');
      Rc(c, -W * 0.08, -W * 0.03, W * 0.02, W * 0.06, '#e5484d');
      c.restore();
    }
  }
}
