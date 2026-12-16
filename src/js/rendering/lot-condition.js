function trash(c, x, y, S, i, n) {
  for (let k = 0; k < Math.min(n, 7); k++) {
    const a = x + S * (0.12 + hh(i, 30 + k) * 0.76),
      b = y + S * (0.12 + hh(i, 40 + k) * 0.76),
      kd = k % 3;
    if (kd === 0) Ci(c, a, b, S * 0.045, '#f4f1ea');
    else if (kd === 1) Rc(c, a, b, S * 0.07, S * 0.04, ['#e5484d', '#3d8bfd', '#3fb85c'][k % 3]);
    else Ci(c, a, b, S * 0.06, '#4a4f57');
  }
}
function tag(c, x, y, S, i) {
  withBB(c, x + S * 0.5, y + S * 0.85, () => drawGraffitiSprite(c, x, y, S, i));
}
function drawGraffitiSprite(c, x, y, S, i) {
  const cols = ['#ff3fa4', '#7a5cd6', '#21c7c7', '#f5c518'];
  c.lineWidth = Math.max(1, S * 0.05);
  c.lineCap = 'round';
  for (let k = 0; k < 2; k++) {
    c.strokeStyle = cols[(i + k) % 4];
    c.beginPath();
    const bx = x + S * (0.18 + k * 0.32),
      by = y + S * (0.8 + k * 0.03);
    for (let s2 = 0; s2 <= 6; s2++) {
      const px = bx + s2 * S * 0.045,
        py = by + Math.sin(s2 * 1.7 + i) * S * 0.05;
      s2 ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.stroke();
  }
  c.lineCap = 'butt';
}
function drawBurnSite(c, x, y, S, i) {
  // Scorched slab, broken walls, upright beams and scattered ash.
  Rc(c, x, y, S + 0.4, S + 0.4, '#312f30');
  Rc(c, x + S * 0.08, y + S * 0.08, S * 0.84, S * 0.84, '#18181c');
  if (S < 8) return;
  const r = (k) => hh(i, k + 843);
  for (let k = 0; k < 16; k++) {
    const a = x + S * (0.12 + r(k) * 0.7),
      b = y + S * (0.12 + r(k + 20) * 0.7);
    Rc(
      c,
      a,
      b,
      S * (0.035 + 0.1 * r(k + 40)),
      S * 0.055,
      ['#08090c', '#48474a', '#736d66', '#252528'][k % 4]
    );
  }
  if (FLATV) return;
  for (let k = 0; k < 5; k++) {
    const h = S * (0.04 + 0.18 * r(k + 60));
    box3(c, x + S * (0.12 + k * 0.15), y + S * 0.13, S * 0.145, S * 0.08, 0, h, '#716b67', '#222125', 0);
  }
  for (const [a, b, k] of [
    [0.14, 0.18, 71],
    [0.85, 0.19, 72],
    [0.15, 0.8, 73],
  ]) {
    const h = S * (0.18 + 0.28 * r(k));
    box3(c, x + S * a, y + S * b, S * 0.046, S * 0.046, 0, h, '#99918a', '#101013', 0);
  }
  seg(
    c,
    P(x + 0.2 * S, y + 0.78 * S, 0),
    P(x + 0.75 * S, y + 0.3 * S, 0.06 * S),
    '#080809',
    Math.max(1, S * 0.05)
  );
}
function ruin(c, x, y, S, i, crumb) {
  withBB(c, x + S * 0.5, y + S * 0.92, () => drawRuinSprite(c, x, y, S, i, crumb));
}
function drawRuinSprite(c, x, y, S, i, crumb) {
  c.strokeStyle = '#6b4a30';
  c.lineWidth = Math.max(1, S * 0.05);
  c.beginPath(); // boarded-up door
  c.moveTo(x + S * 0.38, y + S * 0.72);
  c.lineTo(x + S * 0.62, y + S * 0.9);
  c.moveTo(x + S * 0.62, y + S * 0.72);
  c.lineTo(x + S * 0.38, y + S * 0.9);
  c.stroke();
  for (let k = 0; k < 4; k++)
    Ci(c, x + S * (0.1 + hh(i, 50 + k) * 0.8), y + S * (0.88 + hh(i, 60 + k) * 0.08), S * 0.035, '#5c8f3a'); // weeds
  if (!crumb) return;
  c.strokeStyle = '#3b3430';
  c.lineWidth = Math.max(1, S * 0.03);
  c.beginPath();
  c.moveTo(x + S * 0.2, y + S * 0.3);
  c.lineTo(x + S * 0.32, y + S * 0.45);
  c.lineTo(x + S * 0.26, y + S * 0.6);
  c.moveTo(x + S * 0.75, y + S * 0.4);
  c.lineTo(x + S * 0.68, y + S * 0.55);
  c.stroke();
  Ci(c, x + S * 0.6, y + S * 0.25, S * 0.09, 'rgba(60,50,40,.55)');
  for (let k = 0; k < 5; k++)
    Ci(
      c,
      x + S * (0.15 + hh(i, 70 + k) * 0.7),
      y + S * (0.86 + hh(i, 80 + k) * 0.1),
      S * (0.04 + hh(i, 90 + k) * 0.04),
      ['#9a948c', '#b5aea4', '#7d776f'][k % 3]
    );
}
