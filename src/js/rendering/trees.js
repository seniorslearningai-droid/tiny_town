// trees are pre-drawn once per size (circles are slow to draw thousands of times), canopy sways in the breeze
let buildingAgeFactor = 1,
  TT = 0;
const TREEC = new Map();
function treeImg(R, part, tp) {
  const k = R + '|' + part + '|' + tp + '|' + DPR;
  let im = TREEC.get(k);
  if (im) return im;
  const sz = Math.ceil(R * 4.6) + 4,
    cv2 = document.createElement('canvas');
  cv2.width = cv2.height = Math.ceil(sz * DPR);
  const g = cv2.getContext('2d');
  g.scale(DPR, DPR);
  const cx = sz / 2,
    by = sz - 2 - R * 0.4,
    ci = (x, y, r, f) => {
      g.fillStyle = f;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    },
    el = (x, y, rx, ry, f) => {
      g.fillStyle = f;
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, 0, 7);
      g.fill();
    };
  if (!part) {
    el(cx + R * 0.35, by, R * (tp === 2 ? 0.6 : 1), R * 0.4, 'rgba(20,50,20,.25)');
    g.fillStyle = '#7a5238';
    g.fillRect(cx - R * 0.11, by - R * (tp === 1 ? 0.5 : 0.9), R * 0.22, R * (tp === 1 ? 0.5 : 0.9));
  } else if (tp === 1) {
    for (const [w2, y2, col] of [
      [1.05, 0, '#2d6e3e'],
      [0.82, 0.85, '#357d47'],
      [0.56, 1.6, '#3f8a50'],
    ]) {
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(cx - R * w2, by - R * 0.4 - R * y2);
      g.lineTo(cx, by - R * 1.6 - R * y2);
      g.lineTo(cx + R * w2, by - R * 0.4 - R * y2);
      g.fill();
    }
  } else if (tp === 2) {
    el(cx, by - R * 2, R * 0.5, R * 1.35, '#3f8f45');
    el(cx - R * 0.15, by - R * 2.3, R * 0.25, R * 0.8, '#57a85a');
  } else if (tp === 3) {
    ci(cx - R * 0.45, by - R * 1.2, R * 0.7, '#3a9a4a');
    ci(cx + R * 0.45, by - R * 1.25, R * 0.66, '#348d44');
    ci(cx, by - R * 1.75, R * 0.68, '#45a856');
    ci(cx - R * 0.2, by - R * 1.95, R * 0.3, '#5cba68');
  } else if (tp === 4) {
    ci(cx, by - R * 1.55, R * 0.9, '#f0a3c0');
    for (let q = 0; q < 6; q++)
      ci(cx + Math.cos(q) * R * 0.5, by - R * 1.55 + Math.sin(q * 2) * R * 0.4, R * 0.16, '#fbd3e2');
  } else if (tp === 5) {
    ci(cx, by - R * 1.55, R * 0.92, '#d99a33');
    ci(cx - R * 0.3, by - R * 1.85, R * 0.42, '#efc15a');
  } else {
    ci(cx, by - R * 1.5, R * 0.95, '#2f8a3f');
    ci(cx - R * 0.3, by - R * 1.8, R * 0.48, '#46a855');
  }
  im = { cv: cv2, sz, by };
  if (TREEC.size > 400) TREEC.clear();
  /* tree pictures for every zoom level would pile up */ TREEC.set(k, im);
  return im;
}
const TTP = [0, 0, 0, 1, 1, 2, 3, 3, 4, 5];
/* a tree's kind and size come from where it stands in map squares, not screen pixels, so zooming never turns a pine into a round tree */
function treeAt(c, x, y, r, tp) {
  const hk = hh(Math.round((x / S) * 8 + 0.25) + Math.round((y / S) * 8 + 0.25) * 977, 7);
  if (tp == null) tp = TTP[(hk * TTP.length) | 0];
  const R = Math.max(1, Math.round(r * buildingAgeFactor * 0.85 * (0.7 + hh(hk * 97, 8) * 0.45) * 2) / 2),
    p = P(x, y),
    w = Math.sin(TT * 1.3 + x * 0.07 + y * 0.05) * R * 0.1,
    b = treeImg(R, 0, tp),
    f = treeImg(R, 1, tp),
    x0 = p[0] - b.sz / 2,
    y0 = p[1] - b.by;
  if (CURM !== SCR) setM(c, SCR);
  c.drawImage(b.cv, x0, y0, b.sz, b.sz);
  c.drawImage(f.cv, x0 + w * 0.6, y0, f.sz, f.sz);
}
function shrub(c, x, y, r, fl) {
  const p = P(x, y);
  scr(c, () => {
    c.fillStyle = 'rgba(20,50,20,.2)';
    c.beginPath();
    c.ellipse(p[0] + r * 0.3, p[1], r * 1.3, r * 0.45, 0, 0, 7);
    c.fill();
    for (const [dx, dy, k, col] of [
      [-0.55, -0.4, 0.65, '#2f8a3f'],
      [0.55, -0.4, 0.6, '#3a9a4a'],
      [0, -0.75, 0.7, '#46a855'],
    ]) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(p[0] + dx * r, p[1] + dy * r, r * k, 0, 7);
      c.fill();
    }
    if (fl) {
      c.fillStyle = fl;
      for (let q = 0; q < 4; q++)
        c.fillRect(
          p[0] + (q - 1.5) * r * 0.45,
          p[1] - r * (0.6 + (q % 2) * 0.35),
          Math.max(1, r * 0.22),
          Math.max(1, r * 0.22)
        );
    }
  });
}
/* a cone roof standing at height z, faces drawn back to front */
function coneAt(c, cx, cy, r, z, h, cols) {
  const n = 10,
    pts = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    pts.push(P(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z));
  }
  const ap = P(cx, cy, z + h),
    F = [];
  for (let k = 0; k < n; k++) {
    const p = pts[k],
      q = pts[(k + 1) % n];
    F.push([(p[1] + q[1]) / 2, p, q, k]);
  }
  F.sort((a, b) => a[0] - b[0]);
  scr(c, () => {
    for (const [, p, q, k] of F) poly(c, [p, q, ap], shade(cols[k % cols.length], k < n / 2 ? -0.08 : 0.05));
  });
}
