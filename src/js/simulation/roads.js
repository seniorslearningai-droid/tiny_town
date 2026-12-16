/* roads laid side by side join into one wide road: a road square joins the neighbour beside it when both run the same way
   (returns joins to the north, east, south and west) */
const isRd = (j) => j >= 0 && kind[j] === 1;
/* which way each road square runs, from the longer straight stretch through it: 1 east-west, 2 north-south, 3 both (a square block of road). Worked out whenever roads change. */
const RAX = new Uint8Array(N);
function roadAxes() {
  for (let i = 0; i < N; i++) {
    if (kind[i] !== 1) {
      RAX[i] = 0;
      continue;
    }
    const x = i % COLS,
      y = (i / COLS) | 0;
    let h = 1,
      v = 1;
    for (let k = 1; k < 12 && isRd(T(x + k, y)); k++) h++;
    for (let k = 1; k < 12 && isRd(T(x - k, y)); k++) h++;
    for (let k = 1; k < 12 && isRd(T(x, y + k)); k++) v++;
    for (let k = 1; k < 12 && isRd(T(x, y - k)); k++) v++;
    RAX[i] = h > v ? 1 : v > h ? 2 : 3;
  }
}
function roadMerge(i) {
  const x = i % COLS,
    y = (i / COLS) | 0,
    a = RAX[i],
    V = (j) => isRd(j) && a !== 2 && RAX[j] !== 2,
    H = (j) => isRd(j) && a !== 1 && RAX[j] !== 1;
  /* two roads only join into a wide road where they run side by side for at least two squares: a road that just jogs over by one square stays a plain road */
  const R = (p, q) => isRd(T(p, q)),
    pv = (b) => (R(x + 1, y) && R(x + 1, y + b)) || (R(x - 1, y) && R(x - 1, y + b)),
    ph = (b) => (R(x, y + 1) && R(x + b, y + 1)) || (R(x, y - 1) && R(x + b, y - 1));
  return [
    V(T(x, y - 1)) && pv(-1),
    H(T(x + 1, y)) && ph(1),
    V(T(x, y + 1)) && pv(1),
    H(T(x - 1, y)) && ph(-1),
  ];
}
const roadWide = (i) => {
  const m = roadMerge(i);
  return m[0] || m[1] || m[2] || m[3];
};
/* ---------- simulation ---------- */
let U = {},
  D = { R: 1, C: 0.6, I: 1 },
  stats = {};
