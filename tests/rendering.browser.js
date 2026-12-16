{
  const canvas = document.createElement('canvas');
  canvas.width = W = 640;
  canvas.height = H = 440;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const clock = Date.now;
  Date.now = () => 12000;
  fresh();
  tree.fill(0);
  ter.fill(0);
  elev.fill(0);
  hillsPrep();
  st.name = 'Drawing Test';
  PCI = new Int16Array(N).fill(-1);
  PCOMP = [];
  SHIPAT = new Map();
  S = 56;
  ETIER = 0;
  ANG = Math.PI / 6;
  const C = { x0: 5, y0: 4, x1: 13, y1: 9, type: 8, stage: 4, tiles: [], k: 0 };
  PCOMP[0] = C;
  for (let y = 4; y <= 9; y++)
    for (let x = 5; x <= 13; x++) {
      const i = T(x, y);
      C.tiles.push(i);
      kind[i] = 5;
      pz[i] = 8;
      lv[i] = 4;
      PCI[i] = 0;
    }
  layoutDistrict(C);
  for (const b of C.blocks) b.v = 0;

  for (let i = 0; i < N; i++) if (!C.tiles.includes(i)) kind[i] = 0;
  const visible = new Uint8Array(N).fill(1);
  let seq = [];
  const original = drawPortObjects;
  drawPortObjects = (c, i, ...args) => {
    seq.push(i);
    original(c, i, ...args);
  };
  let count = 0;
  for (let a = 0; a < 12; a++)
    for (const vis of [visible, null]) {
      ANG = (a * Math.PI) / 6;
      setG(viewM());
      VG = GM;
      const ord = tilesByDepth().filter((i) => C.tiles.includes(i)),
        painted = new Set();
      seq = [];
      for (const i of ord) drawPortTile(g, i, 1, painted, vis);
      const anchor = (i) => {
        const b = C.bAt.get(i);
        return b ? frontTile(b.x, b.y, b.k, b.k) : i;
      };
      if (seq.length !== new Set(ord.map(anchor)).size) throw Error('missing blocks');
      for (const i of ord)
        for (const j of [i + 1, i + COLS])
          if (ord.includes(j) && anchor(i) !== anchor(j) && Math.abs(DEP[i] - DEP[j]) > 1e-5) {
            if ((DEP[i] - DEP[j]) * (seq.indexOf(anchor(i)) - seq.indexOf(anchor(j))) <= 0)
              throw Error('incorrect draw order at angle step ' + a);
          }
      count++;
    }

  drawPortObjects = original;
  const detail = typeof showCloseDetail === 'function' ? showCloseDetail : utilityDetail;
  S = 90;
  ZT = 0;
  for (let j = 0; j < 4; j++) {
    check(detail() === j < 3, 'Zoom level ' + j);
    $('#zOut').click();
    for (let k = 0; k < 30; k++) zoomStep(40);
  }
  FLATV = true;
  S = 90;
  check(!detail(), 'Flat view');
  FLATV = false;
  // An estate next to commercial towers, with utility blocks partially in view.
  for (const [x, y, w, h, z] of [
    [5, 10, 6, 6, 1],
    [11, 10, 4, 5, 2],
  ]) {
    const a = T(x, y);
    lw[a] = w;
    lh[a] = h;
    for (const i of rectT(a)) {
      anc[i] = a;
      kind[i] = 3;
      zt[i] = z;
      lv[i] = 3;
      den[i] = z === 2 ? 1 : 0;
    }
  }
  const checksum = () => {
    let hash = 2166136261;
    for (const pixel of new Uint32Array(g.getImageData(0, 0, W, H).data.buffer))
      hash = Math.imul(hash ^ pixel, 16777619);
    return hash >>> 0;
  };
  const images = [];
  S = 48;
  for (let j = 0; j < 12; j++) {
    ANG = ANGT = (j * Math.PI) / 6;
    ox = oy = 0;
    setG(viewM());
    const p = P(11 * S, 11 * S);
    ox = W / 2 - p[0];
    oy = H / 2 - p[1];
    setG(viewM());
    drawWorld(g, 12);
    images.push(checksum());
  }
  // Force a redraw to yield at each deadline and compare to the uninterrupted frame.
  setG(viewM());
  const job = drawWorldSlices(g, 12, { t: -1 }, new Uint8Array(N));
  let slices = 0;
  while (!job.next().done) slices++;
  check(slices > 1 && images.at(-1) === checksum(), 'Resumed drawing');
  const live = drawQueue;
  const el = document.createElement('canvas');
  el.width = el.height = 640;
  insp = C.tiles[0];
  renderInspectorScene(g, el);
  check(
    drawQueue === live &&
      el
        .getContext('2d')
        .getImageData(0, 0, 640, 640)
        .data.some((v) => v),
    'Inspector queue and image'
  );
  Date.now = clock;
  results.push(
    'Rendering: ' +
      count +
      ' utility order checks, zoom, flat map, inspector, paused redraw, world frames ' +
      images.join(',')
  );
}
