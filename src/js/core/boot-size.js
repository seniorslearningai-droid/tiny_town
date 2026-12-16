/* a new city of another size: the page reloads at that size and reopens the New city window (settings kept for this tab only) */
const MSIZES = [100, 125, 150, 175, 200] /* square maps, squares a side */,
  mapDims = (k) => [MSIZES[k], MSIZES[k]],
  _NEW = (() => {
    try {
      const v = JSON.parse(sessionStorage.getItem('tt-new'));
      return isObj(v) && MSIZES.some((_, k) => mapDims(k)[0] === v.w && mapDims(k)[1] === v.h) ? v : null;
    } catch (e) {
      return null;
    }
  })();
const _SV = _NEW
    ? null
    : (() => {
        try {
          return parseSave(
            (() => {
              const c = localStorage.getItem('tt-current');
              return (c && localStorage.getItem('tt-city:' + c)) || localStorage.getItem('tinytown-v1');
            })()
          );
        } catch (e) {
          return null;
        }
      })(),
  COLS = _NEW ? _NEW.w : _SV ? _SV.cols || 44 : MAPW,
  ROWS = _NEW ? _NEW.h : _SV ? _SV.rows || 30 : MAPH,
  N = COLS * ROWS;
let NOSAVE = 0;
