// ---------- airports and seaports grown from zones ----------
let PCOMP = [],
  PCI = new Int16Array(0),
  SHIPAT = new Map();
const PZK = {
    3: 'univ',
    4: 'zoo',
    5: 'theme',
    6: 'casino',
    7: 'stadium',
    8: 'coal',
    9: 'pump',
    11: 'recycle',
  },
  PNAME = {
    8: ['Power zone (empty)', 'Power station', 'Power plant', 'Power complex', 'Power park'],
    9: ['Water zone (empty)', 'Water station', 'Waterworks', 'Big waterworks', 'Water park works'],
    11: ['Waste zone (empty)', 'Waste station', 'Waste center', 'Waste works', 'Waste complex'],
    3: ['University zone (empty)', 'College', 'University', 'Campus university', 'Grand university'],
    4: ['Zoo zone (empty)', 'Animal park', 'Zoo', 'City zoo', 'Safari zoo'],
    5: ['Theme park zone (empty)', 'Funfair', 'Theme park', 'Big theme park', 'Mega resort park'],
    1: [
      'Airport zone (empty)',
      'Grass airstrip',
      'Regional airport',
      'City airport',
      'International airport',
    ],
    2: ['Seaport zone (empty)', 'Fishing dock', 'Cargo wharf', 'Container port', 'Mega port'],
  };
function scanDistricts() {
  PCOMP = [];
  PCI = new Int16Array(N).fill(-1);
  SHIPAT = new Map();
  for (let i = 0; i < N; i++) {
    if (kind[i] !== 5 || PCI[i] >= 0) continue;
    const type = pz[i],
      k = PCOMP.length,
      q = [i],
      tiles = [];
    PCI[i] = k;
    while (q.length) {
      const j = q.pop();
      tiles.push(j);
      const x = j % COLS,
        y = (j / COLS) | 0;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        if (x + dx < 0 || x + dx >= COLS || y + dy < 0 || y + dy >= ROWS) continue;
        const n = T(x + dx, y + dy);
        if (kind[n] === 5 && pz[n] === type && PCI[n] < 0) {
          PCI[n] = k;
          q.push(n);
        }
      }
    }
    let x0 = 99,
      y0 = 99,
      x1 = -1,
      y1 = -1,
      stg = 0,
      ag = 1e9,
      cn = 0,
      pw = 0,
      rd = 9;
    for (const j of tiles) {
      const x = j % COLS,
        y = (j / COLS) | 0;
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
      stg = Math.max(stg, lv[j]);
      ag = Math.min(ag, age[j]);
      cn = Math.max(cn, cons[j]);
      if (pow && pow[j]) pw = 1;
      rd = Math.min(rd, M.rd[j]);
    }
    const horiz = x1 - x0 >= y1 - y0,
      L = horiz ? x1 - x0 + 1 : y1 - y0 + 1,
      W = horiz ? y1 - y0 + 1 : x1 - x0 + 1,
      quay = [];
    if (type === 2)
      for (const j of tiles) {
        const x = j % COLS,
          y = (j / COLS) | 0;
        for (const [dx, dy] of [
          [0, 1],
          [1, 0],
          [0, -1],
          [-1, 0],
        ]) {
          if (x + dx < 0 || x + dx >= COLS || y + dy < 0 || y + dy >= ROWS) continue;
          const n = T(x + dx, y + dy);
          if (ter[n] === 1 && kind[n] !== 5) {
            quay.push([j, dx, dy]);
            break;
          }
        }
      }
    const C = { type, tiles, x0, y0, x1, y1, horiz, L, W, stage: stg, age: ag, cons: cn, pw, rd, quay, k };
    for (const j of tiles) lv[j] = stg;
    PCOMP.push(C);
    if (type >= 3) layoutDistrict(C);
    if (type === 2 && stg >= 1 && quay.length) {
      const ships = stg >= 4 && quay.length >= 4 ? 2 : 1;
      for (let n = 0; n < ships; n++) {
        const [j, dx, dy] = quay[Math.floor((quay.length * (n + 1)) / (ships + 1))];
        const w = T((j % COLS) + dx, ((j / COLS) | 0) + dy);
        if (w >= 0) SHIPAT.set(w, { C, j, dx, dy, n, path: seaPath(w, n) });
      }
    }
  }
}
