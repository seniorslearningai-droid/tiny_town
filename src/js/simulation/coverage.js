function parkReach() {
  const seen = new Uint8Array(N);
  PARKS = [];
  for (let i = 0; i < N; i++) {
    if (seen[i] || !isPark(i)) continue;
    const q = [i];
    seen[i] = 1;
    let n = 0,
      sx = 0,
      sy = 0;
    for (let h = 0; h < q.length; h++) {
      const j = q[h],
        x = j % COLS,
        y = (j / COLS) | 0;
      n++;
      sx += x + 0.5;
      sy += y + 0.5;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        if (x + dx < 0 || x + dx >= COLS || y + dy < 0 || y + dy >= ROWS) continue;
        const k = T(x + dx, y + dy);
        if (!seen[k] && isPark(k)) {
          seen[k] = 1;
          q.push(k);
        }
      }
    }
    const r = 3 + Math.sqrt(n) * 1.6,
      v = Math.min(35, 4 + Math.sqrt(n) * 3);
    PARKS.push({ n, r: Math.round(r) });
    stampFade(M.fun, sx / n, sy / n, r + Math.sqrt(n) / 2, v);
  }
}
/* 1 square: reach 4.6, fun +7; 16 squares: reach 9.4, +16; 64 squares: reach 16, +28; 100+ squares: reach 19+, +34 */
let PARKS = [];
function stampFade(m, cx, cy, r, v) {
  for (let y = Math.floor(cy - r); y <= cy + r; y++)
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      const i = T(x, y);
      if (i < 0) continue;
      const ex = x + 0.5 - cx,
        ey = y + 0.5 - cy,
        d = Math.sqrt(ex * ex + ey * ey);
      if (d < r) m[i] += v * Math.min(1, 1.1 * Math.pow(1 - d / r, 0.9));
    }
}
function stamp(m, cx, cy, r, v) {
  for (let y = Math.floor(cy - r); y <= cy + r; y++)
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      const i = T(x, y);
      if (i < 0) continue;
      const ex = x + 0.5 - cx,
        ey = y + 0.5 - cy,
        d = Math.sqrt(ex * ex + ey * ey);
      if (d <= r) m[i] += v * Math.min(1, 1.3 - d / r);
    }
}
// a softer spread: strongest at the centre, fading gently far beyond the main circle
function stampSoft(m, cx, cy, r, v) {
  const R = r * 1.8,
    s2 = r * 0.7;
  for (let y = Math.floor(cy - R); y <= cy + R; y++)
    for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      const i = T(x, y);
      if (i < 0) continue;
      const ex = x + 0.5 - cx,
        ey = y + 0.5 - cy,
        d = Math.sqrt(ex * ex + ey * ey);
      if (d <= R)
        m[i] += ((v * 1.15) / (1 + (d / s2) * (d / s2))) * (1 - (Math.max(0, d - r) / (R - r)) * 0.5);
    }
}
