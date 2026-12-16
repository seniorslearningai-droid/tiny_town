// water: a sea coast on one side, a winding river (sometimes with a branch), lakes and ponds; every map is different
let RV = null;
/* while a valley is made: 1 on river squares */
function genTerrain() {
  HF = hillField();
  RV = new Uint8Array(N);
  let RIV = 0;
  const hAt = (x, y) => HF[clamp(Math.floor(y), 0, ROWS - 1) * COLS + clamp(Math.floor(x), 0, COLS - 1)];
  const R = Math.random,
    W = (x, y) => {
      const i = T(x, y);
      if (i >= 0) {
        if (RIV && !ter[i]) RV[i] = 1;
        ter[i] = 1;
      }
    },
    disc = (cx, cy, r) => {
      for (let y = Math.floor(cy - r); y <= cy + r; y++)
        for (let x = Math.floor(cx - r); x <= cx + r; x++)
          if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= r) W(x, y);
    };
  for (let tries = 0; tries < 20; tries++) {
    ter.fill(0);
    RV.fill(0);
    const side = R() < 0.8 ? (R() * 4) | 0 : -1,
      L = side % 2 ? ROWS : COLS,
      ph = R() * 9,
      ph2 = R() * 9,
      dep = [];
    let drift = 0;
    for (let k = 0; k < L; k++) {
      drift = drift * 0.9 + (R() - 0.5) * 1.1;
      dep.push(
        side < 0
          ? 0
          : Math.max(5, 10 + 3.5 * Math.sin(k * 0.11 + ph) + 1.8 * Math.sin(k * 0.33 + ph2) + drift * 1.6)
      );
    }
    if (side >= 0)
      for (let k = 0; k < L; k++)
        for (let j = 0; j < dep[k]; j++) {
          if (side === 0) W(k, j);
          else if (side === 1) W(COLS - 1 - j, k);
          else if (side === 2) W(k, ROWS - 1 - j);
          else W(j, k);
        }
    // bays and inlets along the coast
    if (side >= 0)
      for (let b = 0; b < 3 + ((R() * 3) | 0); b++) {
        const k = 4 + R() * (L - 8),
          r = 2 + R() * 3,
          d = dep[k | 0] + r * 0.6;
        const [cx, cy] =
          side === 0 ? [k, d] : side === 1 ? [COLS - d, k] : side === 2 ? [k, ROWS - d] : [d, k];
        disc(cx, cy, r);
      }
    // river: one main channel from a far edge to the coast (or across the map), wider as it goes downstream.
    // Near the sea it may split into a small delta. No tributaries.
    {
      const out = (x, y) => x < -2 || y < -2 || x > COLS + 1 || y > ROWS + 1;
      const from = side < 0 ? (R() * 4) | 0 : (side + 2) % 4,
        st0 = (k) => {
          const u = 0.2 + (k * 0.6) / 7;
          return from === 0
            ? hAt(COLS * u, 0)
            : from === 1
              ? hAt(COLS - 1, ROWS * u)
              : from === 2
                ? hAt(COLS * u, ROWS - 1)
                : hAt(0, ROWS * u);
        };
      let t0 = 0.2 + R() * 0.6,
        lo = 9;
      for (let k = 0; k < 8; k++) {
        const v = st0(k) + R() * 0.15;
        if (v < lo) {
          lo = v;
          t0 = 0.2 + (k * 0.6) / 7;
        }
      }
      let x, y;
      if (from === 0) {
        x = COLS * t0;
        y = -1;
      } else if (from === 1) {
        x = COLS;
        y = ROWS * t0;
      } else if (from === 2) {
        x = COLS * t0;
        y = ROWS;
      } else {
        x = -1;
        y = ROWS * t0;
      }
      const tx =
          side === 0 || (side < 0 && from === 2)
            ? COLS * (0.2 + R() * 0.6)
            : side === 2 || (side < 0 && from === 0)
              ? COLS * (0.2 + R() * 0.6)
              : from === 1
                ? -2
                : COLS + 1,
        ty =
          side === 0
            ? -2
            : side === 2
              ? ROWS + 1
              : side < 0 && from === 0
                ? ROWS + 1
                : side < 0 && from === 2
                  ? -2
                  : ROWS * (0.2 + R() * 0.6),
        TX = side === 1 ? COLS + 1 : side === 3 ? -2 : tx,
        TY = side === 1 || side === 3 ? ROWS * (0.2 + R() * 0.6) : ty;
      const pts = [];
      let a = Math.atan2(TY - y, TX - x),
        wob = 0;
      for (let k = 0; k < 1400 && !out(x, y); k++) {
        const want = Math.atan2(TY - y, TX - x);
        wob += (R() - 0.5) * 0.35;
        wob *= 0.94;
        a += (((want - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 0.06 + wob * 0.12;
        {
          const gx = (hAt(x + 1.5, y) - hAt(x - 1.5, y)) / 3,
            gy = (hAt(x, y + 1.5) - hAt(x, y - 1.5)) / 3,
            gm = Math.hypot(gx, gy);
          if (gm > 0.005) {
            const da = Math.atan2(-gy, -gx);
            a += (((da - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * Math.min(0.14, gm * 1.8);
          }
        } /* water runs around hills, not over them */
        {
          const e0 = Math.min(x, y, COLS - x, ROWS - y);
          if (e0 < 10 && e0 > 0 && Math.hypot(TX - x, TY - y) > 16) {
            const ia = Math.atan2(ROWS / 2 - y, COLS / 2 - x);
            a += ((((ia - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 0.045 * (10 - e0)) / 10;
          }
        } /* and keeps off the map edges */
        {
          const nx = x + Math.cos(a) * 0.35,
            ny = y + Math.sin(a) * 0.35;
          const ed = (p, q) => Math.min(p, q, COLS - p, ROWS - q);
          if (k > 12 && ed(nx, ny) < 1.5 && ed(nx, ny) < ed(x, y) && Math.hypot(TX - nx, TY - ny) > 10) {
            a = want;
            continue;
          } /* stays on the map until it reaches the coast */
        }
        x += Math.cos(a) * 0.35;
        y += Math.sin(a) * 0.35;
        pts.push([x, y, a]);
      }
      const n = pts.length,
        w0 = 1.6 + R() * 0.4,
        w1 = 3 + R() * 0.5,
        wAt = (f) => w0 + (w1 - w0) * f,
        sea0 = pts.findIndex(([px, py]) => {
          const i = T(Math.floor(px), Math.floor(py));
          return i >= 0 && ter[i];
        }),
        delta =
          side >= 0 && sea0 > 60 && R() < 0.45
            ? sea0 - 30 - ((R() * 25) | 0)
            : -1; /* a delta starts 10-20 squares before the sea */
      RIV = 1;
      pts.forEach(([px, py], k) => disc(px, py, delta >= 0 && k > delta ? wAt(k / n) * 0.72 : wAt(k / n)));
      // delta: a second channel peels off near the mouth and reaches the sea on its own
      if (delta >= 0) {
        const [dx0, dy0, da] = pts[delta],
          sg = R() < 0.5 ? 1 : -1;
        let bx = dx0,
          by = dy0,
          ba = da + sg * 0.7,
          bw = wAt(delta / n) * 0.62;
        const dp = [];
        let ok = false;
        for (let k = 0; k < 200 && !out(bx, by); k++) {
          const w2 = Math.atan2(TY - by, TX - bx),
            gx = (hAt(bx + 1.5, by) - hAt(bx - 1.5, by)) / 3,
            gy = (hAt(bx, by + 1.5) - hAt(bx, by - 1.5)) / 3;
          ba += (((w2 + sg * 0.35 - ba + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 0.05 + (R() - 0.5) * 0.06;
          if (Math.hypot(gx, gy) > 0.005)
            ba +=
              (((Math.atan2(-gy, -gx) - ba + Math.PI * 3) % (Math.PI * 2)) - Math.PI) *
              Math.min(0.14, Math.hypot(gx, gy) * 1.8);
          bx += Math.cos(ba) * 0.35;
          by += Math.sin(ba) * 0.35;
          dp.push([bx, by]);
          const i = T(Math.floor(bx), Math.floor(by));
          if (k > 10 && i >= 0 && ter[i] && !pts.some(([qx, qy]) => Math.hypot(qx - bx, qy - by) < 4)) {
            ok = true;
            break;
          }
        }
        if (ok) dp.forEach(([px, py]) => disc(px, py, bw));
      }
      RIV = 0;
    }
    // lakes: a wandering trail of round blobs of different sizes that leans downhill, so every lake has its own long, lobed shape; plus small ponds
    const lowSpot = () => {
      let b = null,
        bv = 9;
      for (let k = 0; k < 10; k++) {
        const px = 4 + R() * (COLS - 8),
          py = 4 + R() * (ROWS - 8),
          v = hAt(px, py);
        if (v < bv) {
          bv = v;
          b = [px, py];
        }
      }
      return b;
    };
    /* the wetter the valley (Water slider), the better the odds of more and bigger lakes; each lake still rolls its own dice */
    const wf = clamp(((GENW ?? 0.22) - 0.1) / 0.3, 0, 1);
    let lakes = R() < 0.25 * (1 - wf) ? 0 : 1;
    for (let e = 0; e < 4; e++) if (R() < 0.12 + wf * 0.5) lakes++;
    const dry = (px, py, r) => {
        for (let b = -r; b <= r; b++)
          for (let a = -r; a <= r; a++) {
            const i = T(Math.floor(px) + a, Math.floor(py) + b);
            if (i >= 0 && ter[i]) return false;
          }
        return true;
      },
      lakeSpot = () => {
        let b = null,
          bv = 9;
        for (let k = 0; k < 40; k++) {
          const px = 5 + R() * (COLS - 10),
            py = 5 + R() * (ROWS - 10);
          if (!dry(px, py, 7)) continue;
          const v = hAt(px, py);
          if (v < bv) {
            bv = v;
            b = [px, py];
          }
        }
        return b || lowSpot();
      };
    for (let l = 0; l < lakes; l++) {
      let [x, y] = lakeSpot(),
        a = R() * 6.283;
      const steps = 3 + ((R() * (7 + wf * 9)) | 0),
        big = (1.1 + R() * 1.5) * (1 + wf * R() * 0.9);
      for (let s = 0; s < steps; s++) {
        disc(x, y, big * (0.45 + R() * 0.8));
        if (R() < 0.3)
          disc(x + (R() - 0.5) * 3, y + (R() - 0.5) * 3, 0.8 + R() * 1.2); /* a side bay now and then */
        let ba = a,
          bh = 9;
        for (const t of [-0.9, -0.3, 0.3, 0.9]) {
          const c = a + t + (R() - 0.5) * 0.5,
            h = hAt(x + Math.cos(c) * 2, y + Math.sin(c) * 2) + R() * 0.08;
          if (h < bh) {
            bh = h;
            ba = c;
          }
        }
        a = ba;
        const d = 1.1 + R() * 1.4;
        x = clamp(x + Math.cos(a) * d, 2, COLS - 3);
        y = clamp(y + Math.sin(a) * d, 2, ROWS - 3);
      }
    }
    for (let p = 0; p < 2 + ((R() * 4) | 0); p++) {
      const [px, py] = lowSpot();
      disc(px, py, 0.7 + R() * 0.6);
    }
    fixWater(ter, null, COLS, ROWS);
    let n = 0;
    for (let i = 0; i < N; i++) n += ter[i];
    if (GENW != null || (n < N * 0.4 && n > N * 0.08)) break;
  }
  if (GENW != null) waterTo(GENW);
  roughShore();
  RV = null;
}
/* bring the water to a chosen share of the map: too much, and the squares nearest the shore dry up first (streams and ponds go before the sea);
   too little, and the sea, lakes and river spread into the lowest ground next to them */
/* sea and lake shores get a ragged edge of coves and points; river banks (and 2 squares around them) are left smooth */
function roughShore() {
  const R = Math.random,
    wv = [0, 1, 2, 3].map(() => {
      const a = R() * 6.283,
        f = 0.35 + R() * 0.5;
      return [Math.cos(a) * f, Math.sin(a) * f, R() * 6.283];
    }),
    nz = new Float32Array(N),
    nearR = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const x = i % COLS,
      y = (i / COLS) | 0;
    let v = 0;
    for (const [fx, fy, ph] of wv) v += Math.sin(x * fx + y * fy + ph);
    nz[i] = v / 2;
    if (RV[i])
      for (let b = -2; b <= 2; b++)
        for (let a = -2; a <= 2; a++) {
          const j = T(x + a, y + b);
          if (j >= 0) nearR[j] = 1;
        }
  }
  for (let pass = 0; pass < 2; pass++) {
    const nt = ter.slice();
    for (let i = 0; i < N; i++) {
      if (nearR[i]) continue;
      const x = i % COLS,
        y = (i / COLS) | 0;
      let c = 0;
      for (let b = -1; b <= 1; b++)
        for (let a = -1; a <= 1; a++) {
          const j = T(x + a, y + b);
          c += j < 0 ? ter[i] : ter[j];
        }
      if (c > 0 && c < 9) nt[i] = c + nz[i] * 1.7 + (R() - 0.5) * 0.9 > 4.5 ? 1 : 0;
    }
    ter.set(nt);
  }
  fixWater(ter, null, COLS, ROWS);
}
function waterTo(p) {
  const R = Math.random,
    tN = Math.round(N * p),
    D2 = Math.SQRT2;
  /* smooth random patterns over the map, values about -4..4 */
  const wave = () => {
      const wv = [0, 1, 2, 3].map(() => {
          const a = R() * 6.283,
            f = 0.18 + R() * 0.35;
          return [Math.cos(a) * f, Math.sin(a) * f, R() * 6.283];
        }),
        z = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const x = i % COLS,
          y = (i / COLS) | 0;
        let v = 0;
        for (const [fx, fy, ph] of wv) v += Math.sin(x * fx + y * fy + ph);
        z[i] = v;
      }
      return z;
    },
    NZ = wave(),
    NL = wave(),
    NB = wave(),
    u = (v) => clamp((v + 4) / 8, 0, 1);
  /* distance to the nearest square of a kind, counting diagonal steps as 1.41, in two sweeps over the map: round shores, not diamonds */
  const dist = (src) => {
    const d = new Float32Array(N).fill(1e9);
    for (let i = 0; i < N; i++) if (src(i)) d[i] = 0;
    const at = (x, y) => (x < 0 || y < 0 || x >= COLS || y >= ROWS ? 1e9 : d[y * COLS + x]);
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        const i = y * COLS + x;
        d[i] = Math.min(
          d[i],
          at(x - 1, y) + 1,
          at(x, y - 1) + 1,
          at(x - 1, y - 1) + D2,
          at(x + 1, y - 1) + D2
        );
      }
    for (let y = ROWS - 1; y >= 0; y--)
      for (let x = COLS - 1; x >= 0; x--) {
        const i = y * COLS + x;
        d[i] = Math.min(
          d[i],
          at(x + 1, y) + 1,
          at(x, y + 1) + 1,
          at(x + 1, y + 1) + D2,
          at(x - 1, y + 1) + D2
        );
      }
    return d;
  };
  /* lakes (water off the map edge and away from the river) stay lakes when the water rises: a lake grows a little, by a random amount from place
    to place, and the sea and the river stop short of it, so a band of land 3 to 8 squares wide (also changing from place to place) stays around it */
  let lakeD = null,
    seaD = null;
  {
    let n = 0;
    for (let i = 0; i < N; i++) n += ter[i];
    if (n < tN) {
      const lk = new Uint8Array(N),
        seen = new Uint8Array(N);
      for (let i = 0; i < N; i++)
        if (ter[i] && !seen[i]) {
          const q = [i],
            part = [];
          let open = false;
          seen[i] = 1;
          while (q.length) {
            const j = q.pop(),
              x = j % COLS,
              y = (j / COLS) | 0;
            part.push(j);
            if (RV[j] || x < 2 || y < 2 || x >= COLS - 2 || y >= ROWS - 2) open = true;
            for (let b = -1; b <= 1; b++)
              for (let a = -1; a <= 1; a++) {
                const k = T(x + a, y + b);
                if (k >= 0 && ter[k] && !seen[k]) {
                  seen[k] = 1;
                  q.push(k);
                }
              }
          }
          if (!open) for (const j of part) lk[j] = 1;
        }
      lakeD = dist((i) => lk[i]);
      seaD = dist((i) => ter[i] && !lk[i]);
    }
  }
  const lakeOK = (i, pass) => {
    if (!lakeD || lakeD[i] >= 1e9 || pass > 1)
      return true; /* the last round may use the land kept around lakes, if the valley still needs water */
    const reach = 1 + u(NL[i]) * 6,
      band = 3.5 + u(NB[i]) * 4.5,
      x = i % COLS,
      y = (i / COLS) | 0;
    return lakeD[i] < seaD[i]
      ? lakeD[i] <= reach && x >= 3 && y >= 3 && x < COLS - 3 && y < ROWS - 3
      : lakeD[i] >= reach + band;
  };
  for (let pass = 0; pass < 3; pass++) {
    let n = 0;
    for (let i = 0; i < N; i++) n += ter[i];
    if (Math.abs(n - tN) < N * 0.005) break;
    /* rising water floods the lowest ground: past 5 squares from the shore only the height of the land (and a smooth random pattern of dips) counts,
    so the land left over is hills and rises, not even strips between two shores. The distance to river water is kept apart, so a river widens evenly along both banks */
    const grow = n < tN,
      d = grow ? dist((i) => ter[i] && !RV[i]) : dist((i) => !ter[i]),
      dR = grow ? dist((i) => RV[i]) : null;
    const L = [];
    for (let i = 0; i < N; i++)
      if (grow ? !ter[i] : ter[i])
        L.push([
          grow
            ? Math.min(
                Math.min(d[i], 5) + HF[i] * 4 + NZ[i] * 1.6 + R() * 1.2,
                dR[i] * 1.15 + HF[i] * 1.5 + R() * 0.12
              )
            : RV[i]
              ? d[i] + R() * 0.1
              : d[i] + NZ[i] * 0.8 + R() * 0.9,
          i,
        ]);
    L.sort((a, b) => a[0] - b[0]);
    for (let k = 0, m = 0; m < Math.abs(n - tN) && k < L.length; k++) {
      const i = L[k][1];
      if (grow && !lakeOK(i, pass)) continue;
      ter[i] = grow ? 1 : 0;
      m++;
      if (grow && dR[i] < d[i]) RV[i] = 1;
    }
    /* no thin walls: land 1 or 2 squares wide with water on both sides goes under */
    if (grow)
      for (let rep = 0; rep < 2; rep++) {
        const thin = [];
        for (let i = 0; i < N; i++) {
          if (ter[i]) continue;
          const x = i % COLS,
            y = (i / COLS) | 0;
          for (const [a, b] of [
            [1, 0],
            [0, 1],
            [1, 1],
            [1, -1],
          ]) {
            let r = 1,
              ok = true;
            for (const s of [1, -1]) {
              let k = 1;
              for (; k <= 2; k++) {
                const j = T(x + a * s * k, y + b * s * k);
                if (j < 0) {
                  ok = false;
                  break;
                }
                if (ter[j]) break;
                r++;
              }
              if (k > 2) ok = false;
            }
            if (ok && r <= 2) {
              thin.push(i);
              break;
            }
          }
        }
        for (const i of thin) ter[i] = 1;
      }
    fixWater(ter, null, COLS, ROWS);
  }
}
// ---- hills: terraces of flat ground joined by slopes, plus a few rocky peaks ----
// a square is flat when its four corners sit at its own level; corners take the lowest of the squares around them,
// so the square on the high side of a level change becomes the slope. Only flat squares take zones and buildings.
const EHK = 0.45;
// height of one level, in tiles
function hillsPrep() {
  CORN = new Uint8Array((COLS + 1) * (ROWS + 1));
  FLAT = new Uint8Array(N);
  MAXE = 0;
  for (let y = 0; y <= ROWS; y++)
    for (let x = 0; x <= COLS; x++) {
      let m = 99;
      for (const [a, b] of [
        [x - 1, y - 1],
        [x, y - 1],
        [x - 1, y],
        [x, y],
      ]) {
        const i = T(a, b);
        if (i >= 0) m = Math.min(m, elev[i]);
      }
      CORN[y * (COLS + 1) + x] = m === 99 ? 0 : m;
    }
  for (let i = 0; i < N; i++) {
    const x = i % COLS,
      y = (i / COLS) | 0,
      e = elev[i],
      C1 = COLS + 1;
    MAXE = Math.max(MAXE, e);
    FLAT[i] =
      e < 4 &&
      CORN[y * C1 + x] === e &&
      CORN[y * C1 + x + 1] === e &&
      CORN[(y + 1) * C1 + x] === e &&
      CORN[(y + 1) * C1 + x + 1] === e
        ? 1
        : 0;
  }
}
let HF = null,
  GENW = null,
  GENH = null;
/* for a new map: share of the map that is water and share of the land that is hilly (null: the valley decides) */
function hillField() {
  const R = Math.random,
    f = new Float32Array(N);
  const add = (cx, cy, r, amp) => {
    for (let y = Math.max(0, (cy - r * 2) | 0); y < Math.min(ROWS, cy + r * 2); y++)
      for (let x = Math.max(0, (cx - r * 2) | 0); x < Math.min(COLS, cx + r * 2); x++) {
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / r;
        f[y * COLS + x] += amp * Math.exp(-d * d);
      }
  };
  // each hill is a cluster of stretched, turned bumps, and a layer of rolling noise breaks up the outlines
  const addE = (cx, cy, rx, ry, th, amp) => {
    const co = Math.cos(th),
      si = Math.sin(th),
      rr = Math.max(rx, ry) * 2;
    for (let y = Math.max(0, (cy - rr) | 0); y < Math.min(ROWS, cy + rr); y++)
      for (let x = Math.max(0, (cx - rr) | 0); x < Math.min(COLS, cx + rr); x++) {
        const dx = x + 0.5 - cx,
          dy = y + 0.5 - cy,
          u = (dx * co + dy * si) / rx,
          v = (-dx * si + dy * co) / ry,
          i = y * COLS + x;
        f[i] = Math.max(f[i], amp * Math.exp(-(u * u + v * v)));
      }
  }; /* bumps merge rather than pile up */
  const nh = 1 + Math.round(N / 1400);
  for (let k = 0; k < nh; k++) {
    const cx = -6 + R() * (COLS + 12),
      cy = -6 + R() * (ROWS + 12),
      amp = 1.3 + R() * 1.3,
      th0 = R() * Math.PI,
      nb = 3 + ((R() * 3) | 0);
    for (let j = 0; j < nb; j++) {
      const d = R() * 12,
        t2 = R() * Math.PI * 2,
        th = th0 + (R() - 0.5) * 1.4,
        rl = 8 + R() * 9;
      addE(
        cx + Math.cos(t2) * d,
        cy + Math.sin(t2) * d,
        rl,
        rl * (0.35 + R() * 0.45),
        th,
        amp * (0.7 + R() * 0.35)
      );
    }
  }
  const vnoise = (sc) => {
    const gw = Math.ceil(COLS / sc) + 2,
      gh = Math.ceil(ROWS / sc) + 2,
      gv = Array.from({ length: gw * gh }, () => R()),
      sm = (t) => t * t * (3 - 2 * t);
    return (x, y) => {
      const fx = x / sc,
        fy = y / sc,
        ix = fx | 0,
        iy = fy | 0,
        tx = sm(fx - ix),
        ty = sm(fy - iy),
        g = (a, b) => gv[(iy + b) * gw + ix + a];
      return (g(0, 0) * (1 - tx) + g(1, 0) * tx) * (1 - ty) + (g(0, 1) * (1 - tx) + g(1, 1) * tx) * ty;
    };
  };
  {
    const n1 = vnoise(14),
      n2 = vnoise(7);
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        const i = y * COLS + x,
          v = (n1(x, y) - 0.5) * 1.1 + (n2(x, y) - 0.5) * 0.5;
        f[i] = Math.max(0, f[i] + v * Math.min(0.8, f[i] * 1.1 + 0.15));
      }
  }
  // blur the field: smooth terrace edges mean fewer slope squares
  for (let p = 0; p < 3; p++) {
    const g = Float32Array.from(f);
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        let t = 0,
          n = 0;
        for (let b = -1; b <= 1; b++)
          for (let a = -1; a <= 1; a++) {
            const k = T(x + a, y + b);
            if (k >= 0) {
              t += g[k];
              n++;
            }
          }
        f[y * COLS + x] = t / n;
      }
  }
  const np = 1 + ((R() * 3) | 0);
  for (let k = 0; k < np; k++) {
    const side = (R() * 4) | 0,
      u = R(),
      m = -2 + R() * 10;
    const [cx, cy] =
      side === 0
        ? [8 + u * (COLS - 16), m]
        : side === 1
          ? [COLS - m, 8 + u * (ROWS - 16)]
          : side === 2
            ? [8 + u * (COLS - 16), ROWS - m]
            : [m, 8 + u * (ROWS - 16)];
    add(cx, cy, 2.8 + R() * 1.4, 4.9 + R() * 0.9);
  }
  return f;
}
function genElev() {
  const R = Math.random,
    f = HF && HF.length === N ? HF : hillField();
  elev.fill(0);
  // distance to water keeps valleys low
  const dw = new Int16Array(N).fill(999),
    q = [];
  for (let i = 0; i < N; i++)
    if (ter[i]) {
      dw[i] = 0;
      q.push(i);
    }
  for (let h = 0; h < q.length; h++) {
    const j = q[h],
      x = j % COLS,
      y = (j / COLS) | 0;
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const k = T(x + a, y + b);
      if (k >= 0 && dw[k] > dw[j] + 1) {
        dw[k] = dw[j] + 1;
        q.push(k);
      }
    }
  }
  /* a chosen hill amount scales the hills until about that share of the land is raised */
  let hs = 1;
  if (GENH != null) {
    const land = [];
    for (let i = 0; i < N; i++) if (!ter[i]) land.push(i);
    const want = GENH * land.length,
      cnt = (s) => {
        let c = 0;
        for (const i of land) if (Math.min(Math.floor(f[i] * s), dw[i] - 2) >= 1) c++;
        return c;
      };
    if (want < 1) hs = 0;
    else {
      let lo = 0,
        hi = 6;
      for (let k = 0; k < 20; k++) {
        const m = (lo + hi) / 2;
        if (cnt(m) < want) lo = m;
        else hi = m;
      }
      hs = hi;
    }
  }
  for (let i = 0; i < N; i++) {
    elev[i] = ter[i] ? 0 : Math.max(0, Math.min(5, Math.floor(f[i] * hs), dw[i] - 2));
  }
  for (let ch = 1, g = 0; ch && g < 12; g++) {
    ch = 0;
    for (let i = 0; i < N; i++) {
      const x = i % COLS,
        y = (i / COLS) | 0;
      for (let b = -1; b <= 1; b++)
        for (let a = -1; a <= 1; a++) {
          const k = T(x + a, y + b);
          if (k >= 0 && elev[i] > elev[k] + 1) {
            elev[i] = elev[k] + 1;
            ch = 1;
          }
        }
    }
  }
  hillsPrep();
  for (let i = 0; i < N; i++) {
    if (ter[i]) continue;
    if (elev[i] >= 4) tree[i] = 0;
    else if (!FLAT[i] && R() < 0.4) tree[i] = 1;
  }
}
