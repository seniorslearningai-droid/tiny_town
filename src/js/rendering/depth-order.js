const VIS = new Uint8Array(N),
  DEP = new Float32Array(N);
let ORD = null,
  ORDA = null;
function tilesByDepth() {
  if (ORD && ORDA === ANG) return ORD;
  ORDA = ANG;
  const co = Math.cos(ANG),
    si = Math.sin(ANG);
  for (let i = 0; i < N; i++) DEP[i] = si * ((i % COLS) + 0.5) + co * (((i / COLS) | 0) + 0.5);
  ORD = Array.from({ length: N }, (_, i) => i).sort((a, b) => DEP[a] - DEP[b]);
  return ORD;
}
// a big building is drawn when we reach its front-most tile
const frontTile = (x, y, w, h) => {
  let best = -1,
    bd = -1e9;
  for (const [a, b] of [
    [x, y],
    [x + w - 1, y],
    [x, y + h - 1],
    [x + w - 1, y + h - 1],
  ]) {
    const j = T(a, b);
    if (j >= 0 && DEP[j] > bd) {
      bd = DEP[j];
      best = j;
    }
  }
  return best;
};
// A large utility pad's nearest corner can be closer than a smaller
// building in front of it. Paint neighbors along both rear edges first.
// Keep the visited set local to each map pass or inspector image.
function drawPortTile(c, i, t, painted, vis) {
  const C = PCOMP[PCI[i]];
  if (C && C.type >= 8 && C.stage) {
    const b = C.bAt.get(i);
    if (painted.has(i) || (b && i !== frontTile(b.x, b.y, b.k, b.k))) return;
    painted.add(i);
    const view = vis ? VG : GM,
      x = b ? b.x : i % COLS,
      y = b ? b.y : Math.floor(i / COLS),
      n = b ? b.k : 1;
    const rear = (j) => {
      if (j < 0 || kind[j] !== 5 || painted.has(j)) return;
      const other = PCOMP[PCI[j]];
      if (!other || other.type < 8 || !other.stage || (!vis && other !== C)) return;
      const r = other.bAt.get(j),
        anchor = r ? frontTile(r.x, r.y, r.k, r.k) : j;
      if (painted.has(anchor) || (vis && !vis[anchor])) return;
      drawPortTile(c, anchor, t, painted, vis);
    };
    for (let k = 0; k < n; k++) {
      if (Math.abs(view[1]) > 1e-8) rear(T(view[1] > 0 ? x - 1 : x + n, y + k));
      if (Math.abs(view[3]) > 1e-8) rear(T(x + k, view[3] > 0 ? y - 1 : y + n));
    }
    if (vis) atT(c, i);
  }
  spr(c, () => drawPortObjects(c, i, (i % COLS) * S, Math.floor(i / COLS) * S, S, t));
}
