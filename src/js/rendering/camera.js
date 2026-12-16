/* ---------- camera & input ---------- */
let W = 0,
  H = 0,
  dpr = 1,
  S = 20,
  ox = 0,
  oy = 0,
  hover = null,
  drag = null,
  insp = -1;
/* 3D camera: the map is tilted and turned; ox,oy is where the map's centre sits on screen */
const TILT = 0.58,
  SCR = [1, 0, 0, 1, 0, 0];
let ZK = 0.9;
let ANG = Math.PI / 6,
  ANGT = ANG,
  DPR = 1,
  GM = [1, 0, 0, 1, 0, 0],
  GMA = [GM],
  CURM = null,
  BOXES = [],
  BBM = null;
function setG(m) {
  GM = m;
  GMA = [m];
}
function setM(c, m) {
  CURM = m;
  c.setTransform(DPR * m[0], DPR * m[1], DPR * m[2], DPR * m[3], DPR * m[4], DPR * m[5]);
}
function viewM() {
  const co = Math.cos(ANG),
    si = Math.sin(ANG),
    C1 = (COLS * S) / 2,
    C2 = (ROWS * S) / 2;
  return [co, TILT * si, -si, TILT * co, ox - co * C1 + si * C2, oy - TILT * (si * C1 + co * C2)];
}
const P = (x, y, z = 0) => [GM[0] * x + GM[2] * y + GM[4], GM[1] * x + GM[3] * y + GM[5] - z * ZK];
function unP(mx, my) {
  const [a, b, c2, d, e, f] = GM,
    det = a * d - b * c2,
    X = mx - e,
    Y = my - f;
  return [(d * X - c2 * Y) / det, (a * Y - b * X) / det];
}
function rotateView(d) {
  ANGT += (d * Math.PI) / 2;
}
let VIEWR = null;
/* a view to bring back once the map has its size */
function restoreView() {
  const v = VIEWR;
  VIEWR = null;
  ANG = ANGT = v.ang;
  fit();
  S = clamp(S0 * v.z, S0 * 0.8, MAX_ZOOM);
  setG(viewM());
  const p = P(clamp(v.cx, -5, COLS + 5) * S, clamp(v.cy, -5, ROWS + 5) * S);
  ox += W / 2 - p[0];
  oy += H / 2 - p[1];
  if (!!v.flat !== FLATV) toggleFlat();
}
function fit() {
  const co = Math.abs(Math.cos(ANGT)),
    si = Math.abs(Math.sin(ANGT));
  S0 = Math.min(W / (COLS * co + ROWS * si), H / (TILT * (COLS * si + ROWS * co) + 1.2)) * 0.96;
  S = S0;
  ZT = 0;
  ox = W / 2;
  oy = H / 2 + S * 0.5;
}
let MPOS = null;
/* where the map's top-left corner was on the page */
/* the map moved on the page without changing size (something above it got taller or shorter): move the view the other way so the city stays still on the screen */
function keepPlace() {
  const r = wrap.getBoundingClientRect();
  if (Math.abs(r.width - W) > 0.5 || Math.abs(r.height - H) > 0.5) return;
  if (MPOS) {
    ox -= r.left - MPOS[0];
    oy -= r.top - MPOS[1];
  }
  MPOS = [r.left, r.top];
}
const ro = new ResizeObserver(() => {
  const r = wrap.getBoundingClientRect(),
    W0 = W,
    H0 = H,
    t0 = MPOS;
  MPOS = [r.left, r.top];
  if (r.width < 2 || r.height < 2) return;
  dpr = devicePixelRatio || 1;
  W = r.width;
  H = r.height;
  cv.width = W * dpr;
  cv.height = H * dpr;
  if (!(W0 > 0 && H0 > 0 && S > 1 && S0)) {
    fit();
    return;
  }
  const s0 = S,
    x0 = ox,
    y0 = oy,
    z0 = ZT;
  fit();
  S = Math.max(s0, S0 * 0.8);
  ZT = z0;
  ox = x0 + (W - W0) / 2;
  oy = y0 + (H - H0) / 2;
  /* only the top edge moved (the header above got taller or shorter): keep the city still on the screen instead of re-centring it */
  if (t0 && W === W0 && Math.abs(r.bottom - (t0[1] + H0)) < 1) {
    ox = x0;
    oy = y0 - (r.top - t0[1]);
  }
});
ro.observe(wrap);
let ZT = 0,
  ZX = 0,
  ZY = 0;
function zoomAt(f, mx, my) {
  ZT = clamp(clamp((ZT || S) * f, S * 0.5, S * 2), S0 * 0.8, MAX_ZOOM);
  ZX = mx;
  ZY = my;
}
function zoomStep(dt) {
  if (!ZT) return;
  const r = ZT / S;
  if (Math.abs(r - 1) < 0.003) {
    zoomNow(ZT / S, ZX, ZY);
    ZT = 0;
    return;
  }
  zoomNow(Math.pow(r, Math.min(0.5, dt / 80)), ZX, ZY);
}
let ZLAST = 0;
function zoomNow(f, mx, my) {
  ZLAST = performance.now();
  const ns = clamp(S * f, S0 * 0.8, MAX_ZOOM);
  setG(viewM());
  const w = unP(mx, my),
    wx = w[0] / S,
    wy = w[1] / S;
  S = ns;
  setG(viewM());
  const p = P(wx * S, wy * S);
  ox += mx - p[0];
  oy += my - p[1];
}
$('#zIn').onclick = () => zoomAt(1 / ZOOM_OUT_FACTOR, W / 2, H / 2);
$('#zOut').onclick = () => zoomAt(ZOOM_OUT_FACTOR, W / 2, H / 2);
$('#zFit').onclick = fit;
$('#rL').onclick = () => rotateView(-1);
$('#zFlat').onclick = toggleFlat;
$('#rR').onclick = () => rotateView(1);
