{
  // Exercise every building dispatcher with deterministic camera and time.
  const clock = Date.now;
  Date.now = () => 12000;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 384;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  S = 48;
  DPR = 1;
  ANG = Math.PI / 6;
  ETIER = 0;
  setG([0.866, 0.275, -0.5, 0.476, 140, 165]);
  VG = GM;
  let hash = 2166136261,
    count = 0;
  function render(draw) {
    g.resetTransform();
    g.clearRect(0, 0, 384, 384);
    spr(g, draw);
    const pixels = new Uint32Array(g.getImageData(0, 0, 384, 384).data.buffer);
    let visible = false;
    for (const p of pixels) {
      if (p) visible = true;
      hash = Math.imul(hash ^ p, 16777619);
    }
    check(visible, 'Empty drawing ' + count);
    count++;
  }
  for (const key of Object.keys(B)) render(() => drawBuilding(g, key, 0, 0, S, 12, -1, 3 * S));
  for (let v = 0; v < 14; v++) {
    const a = anc.findIndex((_, i) => Math.floor(hh(i, 208) * 14) === v);
    render(() => drawTechCampus(g, a, 0, 0, 4 * S, 4 * S, S, 3, 12));
  }
  for (const type of [3, 4, 5, 6, 7, 8, 9, 11]) {
    for (let v = 0; v < (type === 11 ? 20 : type === 4 ? 18 : type >= 6 ? 8 : 12); v++)
      render(() => drawZoneModule(g, type, v, 0, 0, 3 * S, S, 12, 42));
  }
  Date.now = clock;
  results.push('Catalog: ' + count + ' drawings, pixel checksum ' + (hash >>> 0));
}
