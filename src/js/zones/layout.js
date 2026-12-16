function layoutDistrict(C) {
  const set = new Set(C.tiles),
    used = new Set(),
    B2 = [];
  C.mainP = null;
  if (C.type === 4 && C.tiles.length >= 64) {
    let x0 = 1e9,
      x1 = -1,
      y0 = 1e9,
      y1 = -1;
    for (const j of C.tiles) {
      const x = j % COLS,
        y = (j / COLS) | 0;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    const mx = (x0 + x1) >> 1,
      my = (y0 + y1) >> 1;
    C.zq = { mx, my, rot: (hh(C.tiles[0], 83) * 4) | 0 };
    C.mainP = new Set();
    for (const j of C.tiles) {
      const x = j % COLS,
        y = (j / COLS) | 0;
      if (x === mx || y === my) {
        used.add(j);
        C.mainP.add(j);
      }
    }
  }
  const fit = (x, y, k) => {
    for (let dy = 0; dy < k; dy++)
      for (let dx = 0; dx < k; dx++) {
        const j = T(x + dx, y + dy);
        if (j < 0 || x + dx >= COLS || !set.has(j) || used.has(j)) return false;
      }
    return true;
  };
  const take = (x, y, k) => {
    const b = { x, y, k, tiles: [] };
    for (let dy = 0; dy < k; dy++)
      for (let dx = 0; dx < k; dx++) {
        const j = T(x + dx, y + dy);
        used.add(j);
        b.tiles.push(j);
      }
    B2.push(b);
  };
  const ord = [...C.tiles].sort((a, b) => a - b);
  let main = 0;
  const n0 = C.tiles.length,
    mk = C.type >= 6 ? (n0 >= 64 ? [6, 5, 4, 3] : n0 >= 36 ? [5, 4, 3] : [4, 3]) : C.mainP ? [3] : [4, 3];
  for (const k of mk)
    if (!main)
      for (const j of ord) {
        const x = j % COLS,
          y = (j / COLS) | 0;
        if (fit(x, y, k)) {
          take(x, y, k);
          main = 1;
          break;
        }
      }
  for (const k of [3, 2])
    for (const j of ord) {
      const x = j % COLS,
        y = (j / COLS) | 0;
      if (fit(x, y, k) && (k === 2 || hh(j, 77) < 0.5)) take(x, y, k);
    }
  B2.forEach((b, n) => {
    b.main = n === 0;
    b.v = (hh(b.x * 31 + b.y * 17, 78) * 6) | 0;
  });
  const mods = B2.slice(1);
  const NV =
    C.type === 4 && mods.length >= 6
      ? C.mainP
        ? 18
        : 16
      : C.type === 11
        ? 20
        : C.type === 3 || C.type === 4 || C.type === 5
          ? 12
          : C.type >= 6
            ? 8
            : 6;
  mods.forEach((b, n) => {
    b.v = (n + ((hh(C.tiles[0], 79) * NV + rbn[b.tiles[0]]) | 0)) % NV; // Interleave treatment modules (12-19) with solid waste modules (0-11).
    if (C.type === 11) b.v = (b.v * 9) % 20;
    b.redo = rdv[b.tiles[0]] > 0;
  });
  if (C.mainP) {
    const cnt = new Map();
    for (const b of mods) {
      const A = zArea(C, b.x + (b.k - 1) / 2, b.y + (b.k - 1) / 2),
        n = cnt.get(A) || 0;
      cnt.set(A, n + 1);
      const m = n + rbn[b.tiles[0]];
      b.v = A.v[m < A.v.length ? m : 1 + ((m - 1) % (A.v.length - 1))];
    }
  }
  const built = C.stage ? 1 + Math.ceil((mods.length * (C.stage - 1)) / 3) : 0;
  C.blocks = B2;
  C.bAt = new Map();
  B2.forEach((b, n) => {
    b.on = n < built;
    for (const j of b.tiles) C.bAt.set(j, b);
  });
}
const ZGR = {
    8: ['#b9bcb4', '#d9d2c0'],
    9: ['#a9cfe0', '#d9d2c0'],
    10: ['#a8b48a', '#d9d2c0'],
    11: ['#b8a98a', '#d9d2c0'],
    3: ['#7fcf5f', '#e9dcc0'],
    4: ['#d8bd68', '#b9773f'],
    5: ['#8bd46a', '#e8d5b0'],
    6: ['#5b4a7a', '#d9c38a'],
    7: ['#8fcf6a', '#c9ccd1'],
  },
  ZEM = {
    8: ['#fff3c4', '#c99a00'],
    9: ['#dff1fb', '#2a8fd0'],
    10: ['#e8eedb', '#6b7a3a'],
    11: ['#efe6d6', '#8a6a3a'],
    3: ['#dde8f6', '#3d6fb8'],
    4: ['#f6e7bf', '#b9773f'],
    5: ['#fbe3ef', '#d6457a'],
    6: ['#efe3fb', '#7a3fbf'],
    7: ['#e3f1fb', '#2a6cd0'],
  };
