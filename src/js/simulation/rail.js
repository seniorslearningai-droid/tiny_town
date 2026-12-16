function stTrk(b) {
  const R = (x, y) => {
    const i = T(x, y);
    return i >= 0 && isRail(i);
  };
  const W2 = R(b.x - 1, b.y) && R(b.x - 1, b.y + 1),
    E2 = R(b.x + 2, b.y) && R(b.x + 2, b.y + 1),
    N2 = R(b.x, b.y - 1) && R(b.x + 1, b.y - 1),
    S2 = R(b.x, b.y + 2) && R(b.x + 1, b.y + 2);
  /* a railway meeting one end of a row or column runs straight through; one running past a whole side gets a parallel platform track on that side */
  for (const r of [1, 0])
    if ((!W2 && R(b.x - 1, b.y + r)) || (!E2 && R(b.x + 2, b.y + r))) return { ax: 'h', r };
  for (const r of [0, 1])
    if ((!N2 && R(b.x + r, b.y - 1)) || (!S2 && R(b.x + r, b.y + 2))) return { ax: 'v', r };
  if (N2) return { ax: 'h', r: 0 };
  if (S2) return { ax: 'h', r: 1 };
  if (W2) return { ax: 'v', r: 0 };
  if (E2) return { ax: 'v', r: 1 };
  return { ax: 'h', r: 1 };
}
/* a railway square joins up to a station only where it meets the station's track end on */
function stLink(j, xx, yy) {
  const b = blds[bid[j]];
  if (!b || b.t !== 'station') return false;
  const k = stTrk(b);
  return k.ax === 'h'
    ? yy === b.y + k.r && (xx === b.x - 1 || xx === b.x + 2)
    : xx === b.x + k.r && (yy === b.y - 1 || yy === b.y + 2);
}
function isRail(i) {
  return kind[i] === 2 || (kind[i] === 1 && xr[i] === 1);
}
/* share of car trips a station takes off the roads (0.5 to 0.85): longer lines carry people farther, so more of them leave the car at home */
/* a bigger network reaches further: 65 squares with two stations, +25% for each extra connected station, up to three times */
function railN(b) {
  let n = 1;
  for (const o of blds)
    if (o && o !== b && o.t === 'station' && o.active && [...o.comps].some((c) => b.comps.has(c))) n++;
  return n;
}
function railReach(b) {
  return Math.round(Math.min(195, 65 * (1 + 0.25 * Math.max(0, railN(b) - 2))));
}
/* station strength: twice the old pull (1.0 to 1.7 for two stations), +20% for each extra connected station; trips near stations can fall by up to 95% */
function railShare(b) {
  let reach = 0;
  for (const o of blds)
    if (o && o !== b && o.t === 'station' && o.active && [...o.comps].some((c) => b.comps.has(c)))
      reach = Math.max(reach, Math.hypot(o.x - b.x, o.y - b.y));
  return Math.min(4, 2 * Math.min(0.85, 0.5 + reach / 80) * (1 + 0.2 * Math.max(0, railN(b) - 2)));
}
function railNet() {
  // which stations share a railway
  const comp = new Int32Array(N).fill(-1);
  let c = 0;
  for (let i = 0; i < N; i++)
    if (isRail(i) && comp[i] < 0) {
      const q = [i];
      comp[i] = c;
      while (q.length) {
        const j = q.pop(),
          x = j % COLS,
          y = (j / COLS) | 0;
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const k = T(x + dx, y + dy);
          if (k >= 0 && isRail(k) && comp[k] < 0) {
            comp[k] = c;
            q.push(k);
          }
        }
      }
      c++;
    }
  const sc = new Map();
  blds.forEach((b, id) => {
    if (!b || b.t !== 'station') return;
    b.comps = new Set();
    for (let k = -1; k <= 2; k++)
      for (const [x, y] of [
        [b.x + k, b.y - 1],
        [b.x + k, b.y + 2],
        [b.x - 1, b.y + k],
        [b.x + 2, b.y + k],
      ]) {
        const i = T(x, y);
        if (i >= 0 && comp[i] >= 0) b.comps.add(comp[i]);
      }
    for (const cc of b.comps) sc.set(cc, (sc.get(cc) || 0) + 1);
  });
  let act = 0;
  blds.forEach((b) => {
    if (b && b.t === 'station') {
      b.active = [...b.comps].some((cc) => sc.get(cc) > 1);
      if (b.active) act++;
    }
  });
  return act;
}
