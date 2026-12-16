/* ---------- drawing helpers ---------- */
let LIT = null,
  NIGHT = false;
/* Sprites are drawn in flat map coordinates. Each 3D box remembers itself, and anything drawn on its front band
   (windows, doors, awnings) lands on its visible walls, anything on its top band lands on the roof, and anything
   above it (spires, signs) stands on the roof. Billboards (trees, people, chimneys) stand upright on the ground. */
function auto(x, y) {
  if (BBM) return [BBM];
  for (let k = BOXES.length - 1; k >= 0; k--) {
    const b = BOXES[k];
    if (x < b.x - 0.5 || x > b.x + b.w + 0.5) continue;
    const fy = b.y + b.d,
      ty = fy - b.h;
    if (y >= ty - 0.5 && y <= fy + 0.5) return b.fm || (b.fm = faceMs(b));
    if (y >= b.y - b.h - 0.5 && y < ty)
      return (
        b.rm || (b.rm = [[GM[0], GM[1], GM[2], GM[3], GM[4] + GM[2] * b.h, GM[5] + GM[3] * b.h - b.h * ZK]])
      );
    if (y < b.y - b.h && y > b.y - b.h - Math.max(b.h, b.d) * 2) {
      if (!b.am) {
        const p = P(b.x + b.w / 2, b.y + b.d / 2, b.h);
        b.am = [[1, 0, 0, 1, p[0] - (b.x + b.w / 2), p[1] - (b.y - b.h + b.d / 2)]];
      }
      return b.am;
    }
  }
  return GMA;
}
function faceMs(b) {
  const r = [];
  for (const [x1, y1, x2, y2, nx, ny] of [
    [b.x, b.y, b.x + b.w, b.y, 0, -1],
    [b.x + b.w, b.y, b.x + b.w, b.y + b.d, 1, 0],
    [b.x + b.w, b.y + b.d, b.x, b.y + b.d, 0, 1],
    [b.x, b.y + b.d, b.x, b.y, -1, 0],
  ]) {
    if (GM[1] * nx + GM[3] * ny <= 0.001) continue;
    let A = P(x1, y1),
      Q = P(x2, y2);
    if (A[0] > Q[0]) [A, Q] = [Q, A];
    const a = (Q[0] - A[0]) / b.w,
      bb = (Q[1] - A[1]) / b.w;
    r.push([a, bb, 0, ZK, A[0] - b.x * a, A[1] - b.x * bb - (b.y + b.d) * ZK]);
  }
  return r.length ? r : GMA;
}
function prim(c, x, y, fn) {
  const ms = auto(x, y);
  if (ms.length === 1) {
    if (ms[0] !== CURM) setM(c, ms[0]);
    fn();
  } else
    for (const m of ms) {
      setM(c, m);
      fn();
    }
}
function A(c, x, y) {
  const m = auto(x, y)[0];
  if (m !== CURM) setM(c, m);
}
function bb(c, x, y) {
  const p = P(x, y);
  BBM = [1, 0, 0, 1, p[0] - x, p[1] - y];
  setM(c, BBM);
}
function withBB(c, x, y, fn) {
  const pv = BBM;
  bb(c, x, y);
  fn();
  BBM = pv;
  setM(c, pv || GM);
}
function spr(c, fn) {
  BOXES = [];
  BBM = null;
  buildingTint = null;
  setM(c, GM);
  fn();
  BOXES = [];
  BBM = null;
  buildingTint = null;
  setM(c, GM);
}
function scr(c, fn) {
  const pv = BBM;
  BBM = SCR;
  setM(c, SCR);
  fn();
  BBM = pv;
  setM(c, pv || GM);
}
const Rc = (c, x, y, w, h, f) => {
  c.fillStyle = f;
  prim(c, x + w / 2, y + h / 2, () => c.fillRect(x, y, w, h));
};
const Ci = (c, x, y, r, f) => {
  c.fillStyle = f;
  prim(c, x, y, () => {
    c.beginPath();
    c.arc(x, y, Math.max(0.5, r), 0, 7);
    c.fill();
  });
};
const RR = (c, x, y, w, h, r, f) => {
  c.fillStyle = f;
  prim(c, x + w / 2, y + h / 2, () => {
    c.beginPath();
    c.roundRect(x, y, w, h, Math.max(0, r));
    c.fill();
  });
};
const SHD = new Map();
function shade(col, k) {
  if (col[0] !== '#') return col;
  const key = col + k;
  let r = SHD.get(key);
  if (r) return r;
  let h = col.slice(1);
  if (h.length === 3) h = [...h].map((q) => q + q).join('');
  const n = parseInt(h, 16),
    f = (v) => Math.round(clamp(k < 0 ? v * (1 + k) : v + (255 - v) * k, 0, 255));
  r = `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  if (SHD.size > 20000) SHD.clear();
  SHD.set(key, r);
  return r;
}
let buildingTint = null;
const ZTN = [null, '#2fae55', '#2f7df0', '#e8b81c'],
  MIXC = new Map();
function mix(col, tc, a) {
  if (!tc || !col || col[0] !== '#') return col || '#999999';
  const k = col + tc + a;
  let r = MIXC.get(k);
  if (r) return r;
  const hx = (h) => {
      h = h.slice(1);
      if (h.length === 3) h = [...h].map((q) => q + q).join('');
      const n = parseInt(h, 16);
      return [n >> 16, (n >> 8) & 255, n & 255];
    },
    A = hx(col),
    B2 = hx(tc);
  r =
    '#' +
    A.map((v, i) =>
      Math.round(v * (1 - a) + B2[i] * a)
        .toString(16)
        .padStart(2, '0')
    ).join('');
  if (MIXC.size > 20000) MIXC.clear();
  MIXC.set(k, r);
  return r;
}
function poly(c, p, f) {
  c.fillStyle = f;
  c.beginPath();
  c.moveTo(p[0][0], p[0][1]);
  for (let k = 1; k < p.length; k++) c.lineTo(p[k][0], p[k][1]);
  c.closePath();
  c.fill();
}
const SIDES = (x, y, w, d) => [
  [x, y, x + w, y, 0, -1],
  [x + w, y, x + w, y + d, 1, 0],
  [x + w, y + d, x, y + d, 0, 1],
  [x, y + d, x, y, -1, 0],
];
/* inside heavy industry, every big box and tank gets dressed up: siding, high windows, hazard stripes, ladders, vents, weld rings and railings */
let IHD = 0;
function box3(c, x, y, w, d, z0, h, top, side, sh = 1) {
  drawBoxFaces(c, x, y, w, d, z0, h, top, side, sh);
  if (IHD !== 1 && IHD !== 3) return;
  const m0 = CURM;
  try {
    drawBoxDetails(c, x, y, w, d, z0, h);
  } finally {
    if (m0) setM(c, m0);
  }
}
function drawBoxDetails(c, x, y, w, d, z0, h) {
  if (IHD === 1 && w >= S * 0.22 && d >= S * 0.12 && h >= S * 0.14 && z0 < S * 0.05) {
    IHD = 2;
    try {
      hvyBox(c, x, y, w, d, z0, h);
    } finally {
      IHD = 1;
    }
  } else if (IHD === 3 && w >= S * 0.2 && d >= S * 0.14 && h >= S * 0.14 && z0 < S * 0.05) {
    IHD = 2;
    try {
      techBox(c, x, y, w, d, z0, h);
    } finally {
      IHD = 3;
    }
  }
}
