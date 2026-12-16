function bolt(c, cx, cy, r) {
  const P = [
    [0.05, -1],
    [0.55, -1],
    [0.15, -0.15],
    [0.55, -0.15],
    [-0.3, 1],
    [-0.05, 0.2],
    [-0.45, 0.2],
  ];
  c.beginPath();
  P.forEach(([a, b], k) => (k ? c.lineTo(cx + a * r, cy + b * r) : c.moveTo(cx + a * r, cy + b * r)));
  c.closePath();
  c.fillStyle = '#ffd23f';
  c.fill();
  c.strokeStyle = '#7a4a00';
  c.lineWidth = Math.max(1, r * 0.12);
  c.stroke();
}
function whyIcon(c, x, y, r, w, z) {
  c.lineWidth = Math.max(1, r * 0.14);
  const bg = {
    road: '#4f555d',
    crime: '#e5484d',
    smog: '#8a8f6a',
    demand: ['', '#3fb85c', '#3d8bfd', '#e8a91c'][z],
  }[w];
  c.fillStyle = bg;
  c.strokeStyle = '#fff';
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
  c.stroke();
  c.fillStyle = '#fff';
  c.strokeStyle = '#fff';
  if (w === 'road') {
    c.fillRect(x - r * 0.12, y - r * 0.7, r * 0.24, r * 0.3);
    c.fillRect(x - r * 0.12, y - r * 0.15, r * 0.24, r * 0.3);
    c.fillRect(x - r * 0.12, y + r * 0.4, r * 0.24, r * 0.3);
    c.strokeStyle = '#ff6b6b';
    c.lineWidth = Math.max(1.5, r * 0.22);
    c.beginPath();
    c.moveTo(x - r * 0.6, y - r * 0.6);
    c.lineTo(x + r * 0.6, y + r * 0.6);
    c.stroke();
  } else if (w === 'demand') {
    c.beginPath();
    c.moveTo(x - r * 0.55, y);
    c.lineTo(x + r * 0.55, y);
    c.lineTo(x, y + r * 0.6);
    c.closePath();
    c.fill();
    c.fillRect(x - r * 0.18, y - r * 0.6, r * 0.36, r * 0.62);
  } else if (w === 'crime') {
    c.fillRect(x - r * 0.13, y - r * 0.62, r * 0.26, r * 0.75);
    c.beginPath();
    c.arc(x, y + r * 0.45, r * 0.15, 0, 7);
    c.fill();
  } else {
    for (let k = 0; k < 3; k++) {
      c.beginPath();
      c.arc(x - r * 0.35 + k * r * 0.35, y + (k % 2 ? -r * 0.15 : r * 0.1), r * 0.28, 0, 7);
      c.fill();
    }
  }
}
function drop(c, cx, cy, r) {
  c.beginPath();
  c.moveTo(cx, cy - r);
  c.quadraticCurveTo(cx + r * 0.9, cy + r * 0.1, cx, cy + r * 0.8);
  c.quadraticCurveTo(cx - r * 0.9, cy + r * 0.1, cx, cy - r);
  c.fillStyle = '#4aa8e8';
  c.fill();
  c.strokeStyle = '#fff';
  c.lineWidth = Math.max(1, r * 0.12);
  c.stroke();
}
let coins = [];
function spawnCoins(inc) {
  const now = performance.now(),
    cand = [];
  for (let n = 0; n < 40 && cand.length < 6; n++) {
    const i = (Math.random() * N) | 0;
    if (kind[i] === 3 && lv[i] && !aban[i]) cand.push(i);
  }
  for (const i of cand) coins.push({ x: (i % COLS) + 0.5, y: ((i / COLS) | 0) + 0.3, t: now });
  for (const b of blds)
    if (b && (B[b.t].up < 0 || B[b.t].tour) && Math.random() < 0.5)
      coins.push({ x: b.x + b.s / 2, y: b.y, t: now });
  if (coins.length > 80) coins = coins.slice(-80);
}
function drawCoins(c, S) {
  const now = performance.now();
  coins = coins.filter((k) => now - k.t < 1500);
  for (const k of coins) {
    const a = (now - k.t) / 1500,
      pp = P(k.x * S, k.y * S, S * 0.8 + (a * S * 1.3) / ZK),
      x = pp[0],
      y = pp[1],
      r = Math.max(4, S * 0.18);
    c.globalAlpha = 1 - a;
    Ci(c, x, y, r, '#f5c518');
    Ci(c, x, y, r * 0.75, '#ffd84d');
    c.fillStyle = '#8a6500';
    c.font = `800 ${r * 1.3}px Nunito`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('$', x, y + r * 0.05);
  }
  c.globalAlpha = 1;
}
function protesters(c, x, y, S, t, i) {
  withBB(c, x + S * 0.5, y + S * 0.8, () => drawProtesterSprites(c, x, y, S, t, i));
}
function drawProtesterSprites(c, x, y, S, t, i) {
  const shirts = ['#e5484d', '#7a5cd6', '#3d8bfd', '#e8a91c'];
  for (let k = 0; k < 3; k++) {
    const bx = x + S * (0.2 + k * 0.3),
      by = y + S * 0.62 + Math.sin(t * 6 + k * 2 + i) * S * 0.04,
      up = Math.abs(Math.sin(t * 3 + k)) * S * 0.06;
    Ci(c, bx + S * 0.04, y + S * 0.86, S * 0.08, 'rgba(0,0,0,.2)');
    RR(c, bx - S * 0.07, by - S * 0.1, S * 0.14, S * 0.2, S * 0.05, shirts[(k + i) % 4]);
    Ci(c, bx, by - S * 0.16, S * 0.065, '#f0c8a0');
    Rc(c, bx + S * 0.07, by - S * 0.42 - up, Math.max(1, S * 0.025), S * 0.34, '#7a5238');
    Rc(c, bx - S * 0.02, by - S * 0.52 - up, S * 0.2, S * 0.13, '#fff');
    Rc(c, bx + S * 0.01, by - S * 0.47 - up, S * 0.14, Math.max(1, S * 0.03), '#e5484d');
  }
}
