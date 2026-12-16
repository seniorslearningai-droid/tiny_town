// Each suspended cache redraw and property preview owns its drawing state.
function captureDrawState() {
  return {
    ox,
    oy,
    W,
    H,
    GM,
    GMA,
    BOXES,
    BBM,
    VG,
    LIT,
    drawQueue,
    deferredQueue,
    queuedLots,
    CURM,
    buildingAgeFactor,
    buildingTint,
    designSeedOffset,
    DPR,
  };
}
function restoreDrawState(state) {
  ({
    ox,
    oy,
    W,
    H,
    GM,
    GMA,
    BOXES,
    BBM,
    VG,
    LIT,
    drawQueue,
    deferredQueue,
    queuedLots,
    CURM,
    buildingAgeFactor,
    buildingTint,
    designSeedOffset,
    DPR,
  } = state);
}
