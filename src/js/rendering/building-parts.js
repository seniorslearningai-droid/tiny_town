const tc_ = (col) => (buildingTint && col[0] === '#' ? mix(col, buildingTint, 0.3) : col);
// upright cylinder (tanks, silos, chimneys); optional dome
function cyl(c, px, py, r, h, col, dome = 0, z0 = 0) {
  drawCylinderBody(c, px, py, r, h, col, dome, z0);
  const m0 = CURM;
  if (IHD === 1 && r >= S * 0.05 && h >= S * 0.18) {
    IHD = 2;
    try {
      hvyCyl(c, px, py, r, h, z0);
    } finally {
      IHD = 1;
      if (m0) setM(c, m0);
    }
  }
}
function hvyBox(c, x, y, w, d, z0, h) {
  const sd = ((x * 7 + y * 13) | 0) & 1023;
  {
    const e2 = S * 0.018,
      pc2 = '#8a8f96',
      ps2 = '#6f747a';
    drawBoxFaces(c, x, y, w, e2, z0 + h, e2, pc2, ps2, 0);
    drawBoxFaces(c, x, y, e2, d, z0 + h, e2, pc2, ps2, 0);
    drawBoxFaces(c, x + w - e2, y, e2, d, z0 + h, e2, pc2, ps2, 0);
    drawBoxFaces(c, x, y + d - e2, w, e2, z0 + h, e2, pc2, ps2, 0);
  }
  faceDo(c, x, y, w, d, () => {
    const fy = y + d - z0;
    c.fillStyle = 'rgba(140,80,40,.16)';
    for (let k = 0; k < 3; k++) {
      const rx = x + w * (0.15 + 0.3 * k + 0.05 * ((sd >> k) & 1));
      c.fillRect(rx, fy - h * 0.78, Math.max(1, S * 0.02), h * (0.25 + 0.1 * k));
    }
    if (h > S * 0.2)
      for (let k = 0; k < 2; k++) {
        const fx = x + w * (0.55 + k * 0.14),
          fz = fy - h * 0.62,
          fr = Math.min(S * 0.035, h * 0.09);
        c.fillStyle = '#4a4e57';
        c.beginPath();
        c.arc(fx, fz, fr, 0, 7);
        c.fill();
        const an = Date.now() / 150 + k;
        c.strokeStyle = '#9aa0a8';
        c.lineWidth = Math.max(0.6, fr * 0.3);
        c.beginPath();
        c.moveTo(fx + Math.cos(an) * fr * 0.8, fz + Math.sin(an) * fr * 0.8);
        c.lineTo(fx - Math.cos(an) * fr * 0.8, fz - Math.sin(an) * fr * 0.8);
        c.moveTo(fx + Math.sin(an) * fr * 0.8, fz - Math.cos(an) * fr * 0.8);
        c.lineTo(fx - Math.sin(an) * fr * 0.8, fz + Math.cos(an) * fr * 0.8);
        c.stroke();
      }
    if (h > S * 0.32 && w > S * 0.35) {
      const sx = x + w * 0.68,
        sw = w * 0.16,
        fl = Math.max(2, Math.round(h / (S * 0.14)));
      c.strokeStyle = '#3f444b';
      c.lineWidth = Math.max(0.7, S * 0.012);
      c.beginPath();
      for (let k = 0; k < fl; k++) {
        const z1 = fy - (h * k) / fl,
          z2 = fy - (h * (k + 1)) / fl;
        k % 2 ? (c.moveTo(sx + sw, z1), c.lineTo(sx, z2)) : (c.moveTo(sx, z1), c.lineTo(sx + sw, z2));
        c.moveTo(sx - S * 0.01, z2);
        c.lineTo(sx + sw + S * 0.01, z2);
      }
      c.stroke();
    }
    if (w > S * 0.3) {
      c.fillStyle = '#c9ced3';
      const ax = x + w * 0.3,
        az = fy - h * 0.4;
      c.fillRect(ax, az, S * 0.07, S * 0.05);
      c.fillStyle = '#7d868f';
      for (let k = 0; k < 3; k++)
        c.fillRect(ax + S * 0.01, az + S * 0.01 + k * S * 0.013, S * 0.05, Math.max(0.5, S * 0.006));
    }
  });
  faceDo(c, x, y, w, d, () => {
    const fy = y + d - z0;
    c.fillStyle = 'rgba(0,0,0,.10)';
    for (let k = 1; k < w / (S * 0.045); k++)
      c.fillRect(x + k * S * 0.045, fy - h, Math.max(0.5, S * 0.008), h);
    if (h > S * 0.22) {
      c.fillStyle = 'rgba(205,228,242,.9)';
      const n = Math.max(2, Math.round(w / (S * 0.12)));
      for (let k = 0; k < n; k++)
        c.fillRect(x + (w * (k + 0.2)) / n, fy - h * 0.86, (w * 0.55) / n, h * 0.08);
    }
    c.fillStyle = '#f5c518';
    c.fillRect(x, fy - S * 0.03, w, S * 0.03);
    c.fillStyle = '#2b2f36';
    for (let k = 0; k < w / (S * 0.05); k++) c.fillRect(x + k * S * 0.05, fy - S * 0.03, S * 0.02, S * 0.03);
    c.strokeStyle = '#4a4e57';
    c.lineWidth = Math.max(0.6, S * 0.01);
    const lx = x + w * 0.9;
    c.beginPath();
    c.moveTo(lx, fy);
    c.lineTo(lx, fy - h);
    c.moveTo(lx + S * 0.03, fy);
    c.lineTo(lx + S * 0.03, fy - h);
    for (let k = 1; k < h / (S * 0.035); k++) {
      c.moveTo(lx, fy - k * S * 0.035);
      c.lineTo(lx + S * 0.03, fy - k * S * 0.035);
    }
    c.stroke();
  });
  faceDo(c, x, y, w, d, () => {
    const fy = y + d - z0;
    c.fillStyle = 'rgba(60,64,70,.7)';
    for (const f of [0, 1])
      c.fillRect(x + (f ? w - S * 0.02 : S * 0.005), fy - h, Math.max(0.8, S * 0.015), h);
    if (w > S * 0.45 && h > S * 0.2) {
      const cols = ['#1f5fbf', '#c0392b', '#2f7a4a', '#e8a91c', '#5b3fa0', '#14808a'],
        cc = cols[sd % cols.length],
        sw = Math.min(w * 0.4, S * 0.4),
        sx = x + w * 0.1,
        sy = fy - h * 0.72;
      c.fillStyle = cc;
      c.fillRect(sx, sy, sw, h * 0.14);
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(sx + h * 0.07, sy + h * 0.07, h * 0.045, 0, 7);
      c.fill();
      c.fillRect(sx + h * 0.15, sy + h * 0.04, sw - h * 0.2, h * 0.025);
      c.fillRect(sx + h * 0.15, sy + h * 0.085, (sw - h * 0.2) * 0.6, h * 0.02);
    }
  });
  if (w * d > S * S * 0.18) {
    const n = Math.max(2, Math.round(w / (S * 0.18)));
    for (let k = 0; k < n; k++)
      drawBoxFaces(
        c,
        x + (w * (k + 0.3)) / n,
        y + d * 0.3,
        (w * 0.4) / n,
        d * 0.4,
        z0 + h,
        S * 0.012,
        '#bfe0f5',
        '#9cc3d8',
        0
      );
  }
  for (let k = 0; k < (w * d > S * S * 0.15 ? 2 : 1); k++) {
    const vx = x + w * (0.25 + k * 0.4),
      vy = y + d * (0.35 + 0.2 * (k % 2));
    cyl(c, vx, vy, S * 0.03, S * 0.05, '#9aa0a8', 1, z0 + h);
    if (k === 0) {
      const tt = Date.now() / 1000;
      for (let q = 0; q < 3; q++) {
        const p = (tt * 0.35 + q / 3 + sd * 0.01) % 1;
        c.globalAlpha = (1 - p) * 0.55;
        sdot(
          c,
          P(vx + p * S * 0.06, vy, z0 + h + S * 0.07 + p * S * 0.35),
          Math.max(1.5, S * (0.03 + p * 0.06)),
          '#ffffff'
        );
      }
      c.globalAlpha = 1;
    }
  }
  if (w * d > S * S * 0.2)
    drawBoxFaces(c, x + w * 0.55, y + d * 0.15, S * 0.14, S * 0.1, z0 + h, S * 0.06, '#b9bcc0', '#8a939c', 0);
}
function hvyCyl(c, px, py, r, h, z0) {
  const cp = P(px, py, z0),
    ring = (z) => {
      const pts = [];
      for (let k = 0; k <= 24; k++) {
        const a = (k / 24) * 6.283;
        pts.push(P(px + Math.cos(a) * r, py + Math.sin(a) * r, z));
      }
      return pts;
    };
  scr(c, () => {
    c.strokeStyle = 'rgba(0,0,0,.22)';
    c.lineWidth = Math.max(0.6, S * 0.012);
    for (let q = 1; q < 4; q++) {
      const pts = ring(z0 + (h * q) / 4),
        cy = P(px, py, z0 + (h * q) / 4)[1];
      c.beginPath();
      let on = 0;
      for (const p of pts) {
        if (p[1] >= cy - 0.5) {
          on ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
          on = 1;
        } else on = 0;
      }
      c.stroke();
    }
    let fp = null,
      bestY = -1e9;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * 6.283,
        p = P(px + Math.cos(a) * r, py + Math.sin(a) * r, z0);
      if (p[1] > bestY) {
        bestY = p[1];
        fp = [px + Math.cos(a + 0.5) * r, py + Math.sin(a + 0.5) * r];
      }
    }
    const b0 = P(fp[0], fp[1], z0),
      b1 = P(fp[0], fp[1], z0 + h);
    c.strokeStyle = '#4a4e57';
    c.lineWidth = Math.max(0.6, S * 0.012);
    c.beginPath();
    c.moveTo(b0[0] - S * 0.015, b0[1]);
    c.lineTo(b1[0] - S * 0.015, b1[1]);
    c.moveTo(b0[0] + S * 0.015, b0[1]);
    c.lineTo(b1[0] + S * 0.015, b1[1]);
    c.stroke();
    if (h > S * 0.4 && r >= S * 0.07) {
      const gz = z0 + h * 0.55,
        g = [];
      for (let k = 0; k <= 24; k++) {
        const a = (k / 24) * 6.283;
        g.push(P(px + Math.cos(a) * (r + S * 0.03), py + Math.sin(a) * (r + S * 0.03), gz));
      }
      const gcy = P(px, py, gz)[1];
      c.strokeStyle = '#5a6068';
      c.lineWidth = Math.max(1, S * 0.022);
      c.beginPath();
      let on = 0;
      for (const p of g) {
        if (p[1] >= gcy - 0.5) {
          on ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
          on = 1;
        } else on = 0;
      }
      c.stroke();
      c.strokeStyle = '#e8c11c';
      c.lineWidth = Math.max(0.6, S * 0.01);
      c.beginPath();
      on = 0;
      for (const p of g) {
        if (p[1] >= gcy - 0.5) {
          on ? c.lineTo(p[0], p[1] - S * 0.05) : c.moveTo(p[0], p[1] - S * 0.05);
          on = 1;
        } else on = 0;
      }
      c.stroke();
      const lp = P(fp[0], fp[1], z0 + h * 0.8);
      c.fillStyle = 'rgba(255,255,255,.85)';
      c.fillRect(lp[0] - S * 0.09, lp[1] - S * 0.03, S * 0.07, S * 0.05);
      c.fillStyle = '#2b2f36';
      c.fillRect(lp[0] - S * 0.08, lp[1] - S * 0.02, S * 0.015, S * 0.03);
      c.fillRect(lp[0] - S * 0.055, lp[1] - S * 0.02, S * 0.015, S * 0.03);
    }
    if (h > S * 0.55 && r < S * 0.09) {
      for (const [z, col] of [
        [0.86, '#e5484d'],
        [0.9, '#ffffff'],
        [0.94, '#e5484d'],
      ]) {
        const pts = ring(z0 + h * z),
          cy = P(px, py, z0 + h * z)[1];
        c.strokeStyle = col;
        c.lineWidth = Math.max(1.5, h * ZK * 0.035);
        c.beginPath();
        let on = 0;
        for (const p of pts) {
          if (p[1] >= cy - 0.5) {
            on ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
            on = 1;
          } else on = 0;
        }
        c.stroke();
      }
      const bp = P(px, py, z0 + h + S * 0.06);
      c.fillStyle = ((Date.now() / 700) | 0) % 2 ? '#ff3b30' : '#7a1f1f';
      c.beginPath();
      c.arc(bp[0], bp[1], Math.max(1.2, S * 0.025), 0, 7);
      c.fill();
    } else if (r > S * 0.08) {
      const dp = P(fp[0], fp[1], z0 + h * 0.45),
        q = Math.max(2, S * 0.05);
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(dp[0] + S * 0.05, dp[1] - q);
      c.lineTo(dp[0] + S * 0.05 + q, dp[1]);
      c.lineTo(dp[0] + S * 0.05, dp[1] + q);
      c.lineTo(dp[0] + S * 0.05 - q, dp[1]);
      c.fill();
      c.fillStyle = '#e5484d';
      c.beginPath();
      c.moveTo(dp[0] + S * 0.05, dp[1] - q * 0.7);
      c.lineTo(dp[0] + S * 0.05 + q * 0.7, dp[1]);
      c.lineTo(dp[0] + S * 0.05, dp[1] + q * 0.7);
      c.lineTo(dp[0] + S * 0.05 - q * 0.7, dp[1]);
      c.fill();
      const p0 = P(fp[0], fp[1], z0 + S * 0.06),
        p1 = P(fp[0] + S * 0.15, fp[1] + S * 0.1, z0 + S * 0.06);
      c.strokeStyle = '#8a939c';
      c.lineWidth = Math.max(1, S * 0.025);
      c.beginPath();
      c.moveTo(p0[0], p0[1]);
      c.lineTo(p1[0], p1[1]);
      c.stroke();
    }
    const top = ring(z0 + h + S * 0.04);
    c.strokeStyle = '#e8c11c';
    c.lineWidth = Math.max(0.6, S * 0.012);
    c.beginPath();
    top.forEach((p, k) => (k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
    c.stroke();
  });
}
function drawCylinderBody(c, px, py, r, h, col, dome = 0, z0 = 0) {
  col = tc_(col);
  const b = P(px, py, z0),
    ry = r * 0.55,
    tH = h * ZK;
  scr(c, () => {
    if (!z0) {
      c.fillStyle = 'rgba(20,40,20,.18)';
      c.beginPath();
      c.ellipse(b[0] + r * 0.5, b[1] + ry * 0.3, r * 1.1, ry, 0, 0, 7);
      c.fill();
    }
    c.fillStyle = shade(col, -0.12);
    c.beginPath();
    c.moveTo(b[0] - r, b[1]);
    c.ellipse(b[0], b[1], r, ry, 0, Math.PI, 0, true);
    c.lineTo(b[0] + r, b[1] - tH);
    c.ellipse(b[0], b[1] - tH, r, ry, 0, 0, Math.PI, true);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)';
    c.fillRect(b[0] - r * 0.62, b[1] - tH, r * 0.28, tH);
    c.fillStyle = 'rgba(0,0,0,.12)';
    c.fillRect(b[0] + r * 0.5, b[1] - tH, r * 0.5, tH);
    c.fillStyle = shade(col, 0.12);
    c.beginPath();
    c.ellipse(b[0], b[1] - tH, r, ry, 0, 0, 7);
    c.fill();
    if (showCloseDetail() && r >= 7 && tH >= 9) {
      c.save();
      c.lineWidth = Math.max(0.75, S * 0.012);
      for (const f of [0.18, 0.82]) {
        c.strokeStyle = 'rgba(19,30,44,.34)';
        c.beginPath();
        c.ellipse(b[0], b[1] - tH * f, r, ry, 0, 0, Math.PI);
        c.stroke();
        c.strokeStyle = 'rgba(255,255,245,.6)';
        c.beginPath();
        c.ellipse(b[0], b[1] - tH * f - 1, r, ry, 0, 0, Math.PI);
        c.stroke();
      }
      if (!dome) {
        c.strokeStyle = 'rgba(20,34,50,.28)';
        c.beginPath();
        c.ellipse(b[0], b[1] - tH, r * 0.79, ry * 0.79, 0, 0, 7);
        c.stroke();
      }
      c.restore();
    }
    if (dome) {
      c.fillStyle = shade(col, 0.2);
      c.beginPath();
      c.ellipse(b[0], b[1] - tH, r, r * 0.75, 0, Math.PI, 0);
      c.fill();
    }
  });
}
// sawtooth-roof factory hall
function saw(c, x, y, w, d, h, n, roof, glass, wall) {
  roof = tc_(roof);
  box3(c, x, y, w, d, 0, h, wall, wall);
  const r = Math.min(w / n, d) * 0.55;
  const ks = [...Array(n).keys()];
  if (GM[1] < 0) ks.reverse();
  for (const k of ks) {
    const x0 = x + (k * w) / n,
      x1 = x0 + w / n;
    const gl = () => poly(c, [P(x1, y, h), P(x1, y, h + r), P(x1, y + d, h + r), P(x1, y + d, h)], '#9cc3dd');
    const sl = () => poly(c, [P(x0, y, h), P(x1, y, h + r), P(x1, y + d, h + r), P(x0, y + d, h)], roof);
    if (GM[1] > 0) {
      sl();
      gl();
    } else {
      gl();
      sl();
    }
    const ey = GM[3] > 0 ? y + d : y;
    poly(c, [P(x0, ey, h), P(x1, ey, h), P(x1, ey, h + r)], shade(wall[0] === '#' ? wall : '#c8bfae', -0.15));
  }
}
// big doors on the visible walls of a box
function doors(c, x, y, w, d, h, n, col) {
  for (const m of faceMs({ x, y, w, d })) {
    setM(c, m);
    c.fillStyle = col;
    for (let k = 0; k < n; k++) {
      const a = x + ((k + 0.2) * w) / n;
      c.fillRect(a, y + d - h * 0.62, (w / n) * 0.6, h * 0.62);
    }
    if (S >= 18) {
      const tn = Math.max(0.5, S * 0.008);
      for (let k = 0; k < n; k++) {
        const a = x + ((k + 0.2) * w) / n,
          dw = (w / n) * 0.6,
          top = y + d - h * 0.62;
        if (showCloseDetail(FINE_ZOOM) && dw >= 10) {
          c.fillStyle = '#385467';
          c.fillRect(a + dw * 0.12, top + h * 0.13, dw * 0.76, h * 0.095);
          c.fillStyle = '#bfdde7';
          for (let j = 0; j < 3; j++)
            c.fillRect(a + dw * (0.15 + j * 0.245), top + h * 0.14, dw * 0.2, h * 0.06);
          c.fillStyle = '#ffc952';
          c.fillRect(a, top + h * 0.58, dw, h * 0.035);
        }
        c.fillStyle = 'rgba(0,0,0,.16)';
        for (let s = 1; s < 6; s++) c.fillRect(a, top + (s * h * 0.62) / 6, dw, tn);
        c.fillStyle = 'rgba(255,255,255,.35)';
        c.fillRect(a - tn * 2, top - tn * 2, dw + tn * 4, tn * 2);
        c.fillRect(a - tn * 2, top, tn * 2, h * 0.62);
        c.fillRect(a + dw, top, tn * 2, h * 0.62);
      }
      c.fillStyle = col;
    }
  }
  CURM = null;
}
const CONT = [
  '#f15bb5',
  '#00bbf9',
  '#fee440',
  '#9b2226',
  '#6a994e',
  '#bc4749',
  '#5e548e',
  '#ffffff',
  '#e5484d',
  '#3d8bfd',
  '#3fb85c',
  '#e8a91c',
  '#7a5cd6',
  '#14a3a3',
  '#ff6b4a',
  '#2f4f8f',
];
function truck(c, x, y, S, col, vert) {
  if (vert) {
    box3(c, x, y, S * 0.13, S * 0.34, 0, S * 0.12, '#f2f2f2', col, 1);
    box3(c, x, y + S * 0.36, S * 0.13, S * 0.1, 0, S * 0.1, col, shade(col, -0.2), 0);
  } else {
    box3(c, x, y, S * 0.34, S * 0.13, 0, S * 0.12, '#f2f2f2', col, 1);
    box3(c, x + S * 0.36, y, S * 0.1, S * 0.13, 0, S * 0.1, col, shade(col, -0.2), 0);
  }
}
