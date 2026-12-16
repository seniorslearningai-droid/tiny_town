// cities are 120x80; older, smaller saves are grown to that size with the old map in the middle
// (the new border copies the old edge outward: sea stays sea, rivers run on, land gets a few trees)
const MAPW = 120,
  MAPH = 80;
function fixWater(ter, kind, C, R) {
  const T2 = (x, y) => (x < 0 || y < 0 || x >= C || y >= R ? -1 : y * C + x),
    free = (i) => i >= 0 && !ter[i] && (!kind || !kind[i]);
  for (let pass = 0; pass < 2; pass++)
    for (let y = 0; y < R; y++)
      for (let x = 0; x < C; x++) {
        const i = T2(x, y);
        if (!ter[i]) continue;
        for (const [dx, dy] of [
          [1, 1],
          [-1, 1],
        ]) {
          const j = T2(x + dx, y + dy);
          if (j < 0 || !ter[j]) continue;
          const a = T2(x + dx, y),
            b = T2(x, y + dy);
          if (ter[a] || ter[b]) continue;
          if (free(a)) ter[a] = 1;
          else if (free(b)) ter[b] = 1;
        }
      }
  for (let y = 0; y < R; y++)
    for (let x = 0; x < C; x++) {
      const i = T2(x, y);
      if (!free(i)) continue;
      const w = (a, b) => {
        const j = T2(a, b);
        return j < 0 || ter[j];
      };
      if (
        (w(x - 1, y) && w(x + 1, y) && ter[T2(x - 1, y)] && ter[T2(x + 1, y)]) ||
        (ter[T2(x, y - 1)] && ter[T2(x, y + 1)] && T2(x, y - 1) >= 0 && T2(x, y + 1) >= 0)
      )
        ter[i] = 1;
    }
}
