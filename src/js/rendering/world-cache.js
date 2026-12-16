/* zoomed out, the whole city is drawn once into a picture and that picture is shown each frame, so a wide view stays smooth.
   It is redrawn straight away when the player changes the city, and at most a few times a second as the city grows by itself.
   Planes and fires still move on top. Zoomed in, the city is drawn live as before. */
let WV = 0,
  UV = 0;
const WC = { cv: null, key: '', dx: 0, dy: 0, at: 0, wv: -1, uv: -1, job: null },
  WCMAX = 16;
function wcDrop() {
  if (WC.cv) {
    WC.cv.width = WC.cv.height = 0;
    WC.cv = null;
  }
  WC.key = '';
  wcJobDrop();
}
function wcJobDrop() {
  const j = WC.job;
  if (j) {
    j.cv.width = j.cv.height = 0;
    WC.job = null;
  }
}
/* one slice of the background redraw: about 8 ms of drawing in its own state, then the live view's state is put back */
function wcJobStep(now) {
  const j = WC.job,
    live = captureDrawState();
  restoreDrawState(j.st);
  j.dl.t = performance.now() + 8;
  let done = false;
  try {
    done = j.gen.next().done;
    if (done) nightShade(j.g);
  } catch (e) {
    done = null;
  } finally {
    j.st = captureDrawState();
    restoreDrawState(live);
  }
  if (done === null) {
    wcJobDrop();
    return;
  }
  if (done) {
    const old = WC.cv;
    WC.cv = j.cv;
    WC.key = j.key;
    WC.s = j.s;
    WC.ang = j.ang;
    WC.nk = j.nk;
    WC.uv = j.uv;
    WC.wv = j.wv;
    WC.at = now;
    WC.dx = j.dx;
    WC.dy = j.dy;
    WC.job = null;
    if (old) old.width = old.height = 0;
  }
}
function worldCache(c, t, now) {
  if (
    (ZT || now - ZLAST < 220) &&
    WC.cv &&
    WC.s &&
    ANG === ANGT &&
    WC.ang === ANG &&
    WC.nk === [NIGHT, DPR, FLATV].join() &&
    W > 0
  ) {
    const k = S / WC.s;
    setM(c, SCR);
    c.fillStyle = NIGHT ? '#173a5c' : '#2f7fb8';
    c.fillRect(0, 0, W, H);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(WC.cv, (ox + WC.dx * k) * DPR, (oy + WC.dy * k) * DPR, WC.cv.width * k, WC.cv.height * k);
    BOXES = [];
    BBM = null;
    VG = GM;
    setM(c, GM);
    return true;
  }
  if (!(S <= WCMAX && ANG === ANGT && W > 0)) {
    wcDrop();
    return false;
  }
  let x0 = 1e9,
    y0 = 1e9,
    x1 = -1e9,
    y1 = -1e9;
  for (const [a, b] of [
    [0, 0],
    [COLS * S, 0],
    [0, ROWS * S],
    [COLS * S, ROWS * S],
  ]) {
    const p = P(a, b);
    x0 = Math.min(x0, p[0]);
    x1 = Math.max(x1, p[0]);
    y0 = Math.min(y0, p[1]);
    y1 = Math.max(y1, p[1]);
  }
  x0 -= S * 4;
  x1 += S * 4;
  y0 -= S * 18;
  y1 += S * 4;
  const bw = Math.ceil(x1 - x0),
    bh = Math.ceil(y1 - y0);
  if (bw * DPR > 8192 || bh * DPR > 8192 || bw * bh * DPR * DPR > 16e6) {
    wcDrop();
    return false;
  } /* keep the picture under about 64 MB */
  const key = [
    S,
    ANG,
    NIGHT,
    DPR,
    bw,
    bh,
    FLATV,
  ].join(); /* flat view is cached too, so it stays fast zoomed out */
  if (WC.job && (WC.job.key !== key || WC.job.uv !== UV)) wcJobDrop();
  if (key === WC.key && WC.uv === UV && WC.wv !== WV && now - WC.at > 400 && WC.cv) {
    /* only time has passed: rebuild in the background and keep showing the current picture */
    if (!WC.job) {
      const cv2 = document.createElement('canvas');
      cv2.width = WC.cv.width;
      cv2.height = WC.cv.height;
      const g = cv2.getContext('2d'),
        live = captureDrawState(),
        dx0 = x0 - ox,
        dy0 = y0 - oy;
      ox -= x0;
      oy -= y0;
      W = bw;
      H = bh;
      setG(viewM());
      BOXES = [];
      BBM = null;
      resetDrawQueue();
      CURM = null;
      buildingAgeFactor = 1;
      buildingTint = null;
      const st0 = captureDrawState();
      restoreDrawState(live);
      WC.job = {
        cv: cv2,
        g,
        key,
        s: S,
        ang: ANG,
        nk: [NIGHT, DPR, FLATV].join(),
        uv: UV,
        wv: WV,
        dx: dx0,
        dy: dy0,
        dl: { t: 0 },
        st: st0,
        gen: null,
      };
      const j = WC.job;
      const l2 = captureDrawState();
      restoreDrawState(j.st);
      try {
        j.gen = drawWorldSlices(g, t, j.dl, new Uint8Array(N));
      } finally {
        j.st = captureDrawState();
        restoreDrawState(l2);
      }
    }
    wcJobStep(now);
  } else if (key !== WC.key || WC.uv !== UV) {
    wcJobDrop();
    if (!WC.cv) WC.cv = document.createElement('canvas');
    const cc = WC.cv,
      cw = Math.ceil(bw * DPR),
      ch = Math.ceil(bh * DPR);
    if (cc.width !== cw || cc.height !== ch) {
      cc.width = cw;
      cc.height = ch;
    }
    const g = cc.getContext('2d');
    const sv = [ox, oy, W, H];
    ox -= x0;
    oy -= y0;
    W = bw;
    H = bh;
    setG(viewM());
    try {
      drawWorld(g, t);
      nightShade(g);
    } finally {
      [ox, oy, W, H] = sv;
      setG(viewM());
    }
    WC.key = key;
    WC.s = S;
    WC.ang = ANG;
    WC.nk = [NIGHT, DPR, FLATV].join();
    WC.uv = UV;
    WC.wv = WV;
    WC.at = now;
    WC.dx = x0 - ox;
    WC.dy = y0 - oy;
  }
  setM(c, SCR);
  c.fillStyle = NIGHT ? '#173a5c' : '#2f7fb8';
  c.fillRect(0, 0, W, H);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.drawImage(WC.cv, Math.round((ox + WC.dx) * DPR), Math.round((oy + WC.dy) * DPR));
  BOXES = [];
  BBM = null;
  VG = GM;
  setM(c, GM);
  return true;
}
