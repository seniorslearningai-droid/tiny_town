/* station reach: full effect next to the station, fading gently to nothing 33 squares away */
let FLATV = false;
function toggleFlat() {
  FLATV = !FLATV;
  const b = $('#zFlat');
  if (b) {
    b.classList.toggle('on', FLATV);
    b.style.background = FLATV ? '#ff6b4a' : '';
    b.style.color = FLATV ? '#fff' : '';
  }
  dirty();
}
const FLATC = { 1: '#7fcf6a', 2: '#6fa8e8', 3: '#e8c35a' };
function flatTile(c, i, px, py, S) {
  const a = anc[i],
    z = zt[i],
    col = cons[a]
      ? '#d9b46a'
      : z === 3 && tech[a]
        ? '#5fc9b8'
        : shade(FLATC[z] || '#ccc', -0.09 * (lv[a] - 1) - (den[a] ? 0.06 : 0));
  Rc(c, px, py, S, S, col);
  if (her[a]) Ci(c, px + S * 0.5, py + S * 0.5, S * 0.12, '#e8b81c');
  if (i === a) {
    const w = lw[a] * S,
      h = lh[a] * S;
    c.strokeStyle = 'rgba(30,40,50,.55)';
    c.lineWidth = Math.max(1, S * 0.05);
    c.strokeRect(px + S * 0.04, py + S * 0.04, w - S * 0.08, h - S * 0.08);
  }
}
