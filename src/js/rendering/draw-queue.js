// Lot-local queues can defer raised objects until the map reaches their depth.
let deferredQueue = null,
  drawQueue = [],
  queuedLots = new Set();
const createDrawQueue = () => {
  const L = [];
  return {
    add: (px, py, fn) => L.push([projectedDepth(px, py), L.length, fn]),
    run: () => {
      if (deferredQueue) {
        const tn = buildingTint;
        for (const p of L)
          deferredQueue.push({
            d: p[0],
            k: deferredQueue.length,
            fn: p[2],
            tint: tn,
            gm: GM,
            ageFactor: buildingAgeFactor,
            salt: designSeedOffset,
          });
        return;
      }
      L.sort((u, v) => u[0] - v[0] || u[1] - v[1]);
      for (const p of L) p[2]();
    },
  };
};
function drawQueuedObject(c, q) {
  BOXES = [];
  BBM = null;
  buildingTint = q.tint;
  CURM = null;
  if (q.gm) setG(q.gm);
  setM(c, GM);
  const prevAge = buildingAgeFactor,
    prevSalt = designSeedOffset;
  try {
    buildingAgeFactor = q.ageFactor ?? prevAge;
    designSeedOffset = q.salt ?? prevSalt;
    q.fn();
  } finally {
    buildingAgeFactor = prevAge;
    designSeedOffset = prevSalt;
  }
  BOXES = [];
  BBM = null;
  buildingTint = null;
  setM(c, GM);
}

function projectedDepth(x, y, view = GM) {
  return view[1] * x + view[3] * y;
}
function queueObject(x, y, fn, tint = buildingTint, gm = GM) {
  drawQueue.push({ d: projectedDepth(x, y), k: drawQueue.length, fn, tint, gm });
}
function sortQueue() {
  drawQueue.sort((a, b) => a.d - b.d || a.k - b.k);
}
function flushQueue(c, through = Infinity) {
  while (drawQueue.length && (through === Infinity || drawQueue[0].d <= through))
    drawQueuedObject(c, drawQueue.shift());
}
function deferLot(c, a, x, y, t) {
  const previous = deferredQueue;
  try {
    deferredQueue = drawQueue;
    spr(c, () => drawLargeLot(c, a, x, y, S, t));
  } finally {
    deferredQueue = previous;
  }
}
function resetDrawQueue() {
  drawQueue = [];
  deferredQueue = null;
  queuedLots = new Set();
}
