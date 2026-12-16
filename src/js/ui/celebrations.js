let FW = [],
  FWEND = 0;
function celebrate(name, cash, un) {
  FWEND = performance.now() + 7000;
  const el = $('#cele');
  el.innerHTML = `<b>${name}!</b><span>+${fmt(cash)} grant</span>${un.length ? `<small>Unlocked: ${un.join(', ')}</small>` : ''}`;
  el.hidden = false;
  el.classList.remove('go');
  void el.offsetWidth;
  el.classList.add('go');
  clearTimeout(celebrate.t);
  celebrate.t = setTimeout(() => (el.hidden = true), 6000);
}
function drawFW(c, now) {
  if (now < FWEND && Math.random() < 0.12) {
    const x = W * (0.2 + Math.random() * 0.6),
      y = H * (0.12 + Math.random() * 0.3),
      col = ['#ff5d73', '#ffd23f', '#5fd3ff', '#7cf29c', '#c38bff', '#ffffff'][(Math.random() * 6) | 0];
    for (let k = 0; k < 36; k++) {
      const a = (k / 36) * Math.PI * 2,
        v = 1.2 + Math.random() * 1.4;
      FW.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: now, col });
    }
  }
  FW = FW.filter((p) => now - p.t < 1400);
  for (const p of FW) {
    const a = (now - p.t) / 1400,
      k = (now - p.t) / 16;
    c.globalAlpha = 1 - a;
    c.fillStyle = p.col;
    c.fillRect(p.x + p.vx * k - 1.75, p.y + p.vy * k + 0.012 * k * k - 1.75, 3.5, 3.5);
  }
  c.globalAlpha = 1;
}
