// Pixels per tile. Two zoom-out clicks from maximum give 36.864 pixels.
const MAX_ZOOM = 90,
  ZOOM_OUT_FACTOR = 0.64,
  DETAIL_ZOOM = 36,
  FINE_ZOOM = 66,
  PREVIEW_ZOOM = 48;
function showCloseDetail(threshold = DETAIL_ZOOM) {
  return !FLATV && S >= threshold;
}
