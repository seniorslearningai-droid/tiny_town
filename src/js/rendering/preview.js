// the Look panel shows the selected property on its own, drawn live in its own little scene
function drawInspectorPreview(c) {
  const el = document.querySelector('#inspect .ipic');
  if (!el || $('#inspect').hidden) return;
  const S0 = S,
    G0 = GM,
    GA0 = GMA;
  S = PREVIEW_ZOOM;
  setG([GM[0], GM[1], GM[2], GM[3], 0, 0]);
  const off = IPOFF || (IPOFF = document.createElement('canvas'));
  off.width = off.height = 640;
  try {
    renderInspectorScene(c, off);
  } finally {
    S = S0;
    GM = G0;
    GMA = GA0;
    setM(c, GM);
  }
  if (IPC.i !== insp || !(IPC.n++ % 15)) {
    IPC.i = insp;
    const D = off.getContext('2d').getImageData(0, 0, 640, 640).data;
    let x0 = 640,
      y0 = 640,
      x1 = -1,
      y1 = -1;
    for (let y = 0; y < 640; y += 2)
      for (let x = 0; x < 640; x += 2)
        if (D[(y * 640 + x) * 4 + 3] > 8) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
    if (x1 > x0) {
      const p = Math.max(x1 - x0, y1 - y0) * 0.03;
      IPC.r = [x0 - p, y0 - p, x1 - x0 + 2 * p, y1 - y0 + 2 * p];
    }
  }
  const g = el.getContext('2d'),
    r = IPC.r || [0, 0, 640, 640],
    want = Math.round(Math.max(240, Math.min(700, (520 * r[3]) / r[2])));
  if (el.height !== want) el.height = want;
  const EW = el.width,
    EH = el.height,
    k = Math.min(EW / r[2], EH / r[3]);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = NIGHT ? '#1d3350' : '#bfe4f5';
  g.fillRect(0, 0, EW, EH);
  g.imageSmoothingEnabled = true;
  g.drawImage(off, r[0], r[1], r[2], r[3], (EW - r[2] * k) / 2, (EH - r[3] * k) / 2, r[2] * k, r[3] * k);
}
let IPOFF = null;
const IPC = { i: -1, n: 0, r: null };
function renderInspectorScene(c, el) {
  const i = insp;
  let x0 = i % COLS,
    y0 = (i / COLS) | 0,
    w = 1,
    h = 1,
    ht = S * 0.6;
  if (kind[i] === 3) {
    const a = anc[i];
    x0 = a % COLS;
    y0 = (a / COLS) | 0;
    w = lw[a];
    h = lh[a];
    const l = lv[a];
    ht =
      zt[a] === 3
        ? S * (0.8 + l * 0.25) * (1 + w * h * 0.06)
        : den[a]
          ? S * (0.6 + l * 0.55) * (1 + w * h * 0.06) * (1 + tech[a] * 0.22) * (ULT(a) ? 1.7 : 1)
          : S * (0.5 + l * 0.15) * Math.max(1, w * 0.7);
  } else if (kind[i] === 4) {
    const b = blds[bid[i]];
    if (b) {
      x0 = b.x;
      y0 = b.y;
      w = h = b.s;
      ht = S * (0.55 + b.s * 0.3) * (b.t === 'coal' ? 1.7 : 1);
    }
  } else if (kind[i] === 5) {
    const C = PCOMP[PCI[i]];
    if (C) {
      x0 = C.x0;
      y0 = C.y0;
      w = C.x1 - C.x0 + 1;
      h = C.y1 - C.y0 + 1;
      ht = S * 1.2;
    }
  }
  let mx = 1e9,
    my = 1e9,
    Mx = -1e9,
    My = -1e9;
  for (const z of [0, ht])
    for (const [px, py] of [
      [x0, y0],
      [x0 + w, y0],
      [x0, y0 + h],
      [x0 + w, y0 + h],
    ]) {
      const p = P(px * S, py * S, z);
      mx = Math.min(mx, p[0]);
      my = Math.min(my, p[1]);
      Mx = Math.max(Mx, p[0]);
      My = Math.max(My, p[1]);
    }
  const pad = (Mx - mx) * 0.07;
  mx -= pad;
  Mx += pad;
  my -= (My - my) * 0.3 + pad;
  My += pad * 0.6;
  const g = el.getContext('2d'),
    EW = el.width,
    EH = el.height,
    k = Math.min(EW / (Mx - mx), EH / (My - my)),
    ex = (EW / k - (Mx - mx)) / 2,
    ey = (EH / k - (My - my)) / 2;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, EW, EH);
  const sv = captureDrawState(),
    t = TT;
  resetDrawQueue();
  /* the picture keeps its own draw queue so nothing leaks onto the map */ DPR = k;
  LIT = null;
  BOXES = [];
  BBM = null;
  const m = GM.slice();
  m[4] += ex - mx;
  m[5] += ey - my;
  setG(m);
  setM(g, GM);
  try {
    // ground under the property
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        const j = T(x, y);
        if (j < 0) continue;
        const px = x * S,
          py = y * S;
        setM(g, GM);
        if (kind[j] === 3) Rc(g, px, py, S + 0.5, S + 0.5, ZG[zt[j]][den[j] ? 1 : 0]);
        else if (kind[j] === 5) portGround(g, j, px, py, S, t);
        else if (kind[j] !== 4) Rc(g, px, py, S + 0.5, S + 0.5, '#b9c46b');
      }
    if (kind[i] === 3) {
      const a = anc[i],
        ax = (a % COLS) * S,
        ay = ((a / COLS) | 0) * S;
      buildingAgeFactor = 1 + (Math.min(age[a], 180) / 180) * 0.8;
      if (charred[a]) drawBurnSite(g, ax, ay, S, a);
      else if (!lv[a]) {
      } else if (lw[a] * lh[a] > 1) {
        if (aban[a]) {
          g.save();
          g.globalAlpha = 0.55;
          spr(g, () => drawLargeLot(g, a, ax, ay, S, 0));
          g.restore();
          for (const j of rectT(a)) ruin(g, (j % COLS) * S, ((j / COLS) | 0) * S, S, j, aban[a] >= 24);
        } else if (cons[a]) spr(g, () => site(g, a, ax, ay, S, t));
        else spr(g, () => drawLargeLot(g, a, ax, ay, S, t));
      } else if (aban[a]) {
        g.save();
        g.globalAlpha = 0.55;
        spr(g, () => drawSingleTileLot(g, zt[a], lv[a], den[a], tech[a], 0, ax, ay, S, a, 0));
        g.restore();
        ruin(g, ax, ay, S, a, aban[a] >= 24);
      } else if (cons[a]) spr(g, () => site(g, a, ax, ay, S, t));
      else spr(g, () => drawSingleTileLot(g, zt[a], lv[a], den[a], tech[a], fam[a], ax, ay, S, a, t));
    } else if (kind[i] === 4) {
      const b = blds[bid[i]];
      if (b) spr(g, () => drawBuilding(g, b.t, b.x * S, b.y * S, S, t, bid[i]));
    } else if (kind[i] === 5) {
      const C = PCOMP[PCI[i]];
      if (C) {
        const set = new Set(C.tiles),
          painted = new Set();
        for (const j of tilesByDepth()) if (set.has(j)) drawPortTile(g, j, t, painted, null);
      }
    }
    flushQueue(g);
  } catch (e) {
    console.error('Property preview failed', e);
  } finally {
    restoreDrawState(sv);
    setM(c, GM);
  }
}
