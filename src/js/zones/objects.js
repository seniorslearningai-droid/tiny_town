function zGround(c, C, i, px, py, S) {
  if (!C.stage) {
    const [f, s2] = ZEM[C.type];
    Rc(c, px, py, S + 0.5, S + 0.5, f);
    c.strokeStyle = s2;
    c.lineWidth = Math.max(1, S * 0.06);
    c.setLineDash([S * 0.15, S * 0.1]);
    setM(c, GM);
    c.strokeRect(px + S * 0.12, py + S * 0.12, S * 0.76, S * 0.76);
    c.setLineDash([]);
    CURM = null;
    return;
  }
  const [g, p] = ZGR[C.type];
  Rc(c, px, py, S + 0.5, S + 0.5, g);
  const b = C.bAt.get(i);
  if (b && b.on) return;
  if (C.mainP && C.mainP.has(i)) {
    Rc(c, px, py, S + 0.5, S + 0.5, '#e9dcb8');
    const x = i % COLS,
      y = (i / COLS) | 0;
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const j = T(x + dx, y + dy);
      if (j >= 0 && C.mainP.has(j)) continue;
      Rc(
        c,
        dx > 0 ? px + S * 0.94 : px,
        dy > 0 ? py + S * 0.94 : py,
        dx ? S * 0.06 : S + 0.5,
        dy ? S * 0.06 : S + 0.5,
        '#7fc65a'
      );
    }
    if ((x + y) % 2) Rc(c, px + S * 0.3, py + S * 0.3, S * 0.4, S * 0.4, '#e2d2a8');
    return;
  }
  const x = i % COLS,
    y = (i / COLS) | 0,
    inn = (dx, dy) => {
      const j = T(x + dx, y + dy);
      return j >= 0 && PCI[j] === PCI[i];
    };
  Rc(c, px + S * 0.38, py + S * 0.38, S * 0.24, S * 0.24, p);
  if (inn(1, 0)) Rc(c, px + S * 0.5, py + S * 0.38, S * 0.5 + 0.5, S * 0.24, p);
  if (inn(-1, 0)) Rc(c, px, py + S * 0.38, S * 0.5, S * 0.24, p);
  if (inn(0, 1)) Rc(c, px + S * 0.38, py + S * 0.5, S * 0.24, S * 0.5 + 0.5, p);
  if (inn(0, -1)) Rc(c, px + S * 0.38, py, S * 0.24, S * 0.5, p);
}
function drawDistrictTile(c, C, i, px, py, S, t) {
  if (!C.stage) return;
  const b = C.bAt.get(i),
    inB = C.type === 3 && b && b.on;
  if (C.type === 3) zWall(c, C, i, px, py, S, false);
  drawDistrictContents(c, C, i, px, py, S, t);
  if (C.type === 3 && !inB) zWall(c, C, i, px, py, S, true);
  if (inB && i === frontTile(b.x, b.y, b.k, b.k))
    for (const fr of [true])
      for (const j of b.tiles) zWall(c, C, j, (j % COLS) * S, ((j / COLS) | 0) * S, S, fr);
}
function drawDistrictContents(c, C, i, px, py, S, t) {
  const b = C.bAt.get(i);
  if (b && b.on) {
    if (i !== frontTile(b.x, b.y, b.k, b.k)) return;
    const x = b.x * S,
      y = b.y * S,
      W = b.k * S;
    if (
      b.redo ||
      (C.cons && b === C.blocks[Math.min(C.blocks.length - 1, C.blocks.filter((q) => q.on).length - 1)])
    ) {
      zBuild(c, x, y, W, S, t);
      return;
    }
    if (b.main) {
      if (C.type === 3) {
        Rc(c, x, y, W, W, '#7fcf5f');
        drawBuilding(c, 'univ', x + S * 0.07, y + S * 0.07, S, t, -1, W - S * 0.14);
      } else drawBuilding(c, C.type >= 8 ? mainUtilityBuilding(C) : PZK[C.type], x, y, S, t, -1, W);
      return;
    }
    drawZoneModule(c, C.type, b.v, x, y, W, S, t, b.x * 7 + b.y);
    return;
  }
  if (b && !b.on) {
    if (i === frontTile(b.x, b.y, b.k, b.k)) {
      const x = b.x * S,
        y = b.y * S,
        W = b.k * S;
      Rc(c, x + S * 0.08, y + S * 0.08, W - S * 0.16, W - S * 0.16, '#c9b98a');
      yardFence(c, x, y, W, W, S, 5, x + W * 0.4, x + W * 0.6);
    }
    return;
  }
  if (C.type === 4 && C.mainP) {
    if (C.mainP.has(i)) {
      zooPath(c, C, i, px, py, S, t);
      return;
    }
    if (hh(i, 82) < 0.45) {
      zPicnic(c, px, py, S, t, i);
      return;
    }
  }
  const v = hh(i, 81),
    cx = px + S * 0.18,
    cy = py + S * 0.2;
  if (C.type === 3) {
    if (v < 0.3) {
      treeAt(c, cx, cy, S * 0.14);
      uLamp(c, px + S * 0.8, py + S * 0.8, S, t);
      shrub(c, px + S * 0.75, py + S * 0.25, S * 0.06);
    } else if (v < 0.48) {
      treeAt(c, px + S * 0.2, py + S * 0.8, S * 0.12);
      uBench(c, px + S * 0.66, py + S * 0.22, S);
      uLamp(c, px + S * 0.85, py + S * 0.15, S, t);
      sdot(c, P(px + S * 0.6, py + S * 0.22, S * 0.08), Math.max(1, S * 0.03), '#3d8bfd');
    } else if (v < 0.62) {
      for (let k = 0; k < 5; k++) {
        const bx = px + S * (0.62 + k * 0.06);
        seg(
          c,
          P(bx, py + S * 0.72, S * 0.03),
          P(bx, py + S * 0.84, S * 0.03),
          ['#e5484d', '#3d8bfd', '#f5c518', '#2b2f36', '#3fb85c'][k],
          Math.max(1, S * 0.03)
        );
      }
      seg(
        c,
        P(px + S * 0.6, py + S * 0.78, S * 0.05),
        P(px + S * 0.92, py + S * 0.78, S * 0.05),
        '#888',
        Math.max(0.6, S * 0.012)
      );
      treeAt(c, cx, cy, S * 0.12);
    } else if (v < 0.78) {
      Rc(c, px + S * 0.12, py + S * 0.12, S * 0.3, S * 0.3, '#6fc455');
      for (const [fx, fy, fw, fd] of [
        [0.1, 0.1, 0.34, 0.04],
        [0.1, 0.1, 0.04, 0.34],
      ])
        box3(c, px + S * fx, py + S * fy, S * fw, S * fd, 0, S * 0.07, '#3f8f3a', '#2f7a30', 0);
      for (let k = 0; k < 5; k++)
        Ci(
          c,
          px + S * (0.2 + k * 0.04),
          py + S * 0.3,
          S * 0.02,
          ['#ff8fa3', '#f5c518', '#c38bff', '#ff6b4a', '#fff'][k]
        );
      treeAt(c, px + S * 0.78, py + S * 0.78, S * 0.12);
    } else if (v < 0.9) {
      box3(c, px + S * 0.66, py + S * 0.2, S * 0.18, S * 0.03, 0, S * 0.2, '#6b4428', '#4d301c', 0);
      box3(c, px + S * 0.64, py + S * 0.18, S * 0.22, S * 0.06, S * 0.2, S * 0.06, '#8c1d2b', '#6b1520', 0);
      treeAt(c, px + S * 0.22, py + S * 0.78, S * 0.12);
      for (let k = 0; k < 3; k++) {
        const an = t * 0.4 + k * 2 + i;
        sdot(
          c,
          P(px + S * (0.5 + Math.cos(an) * 0.12), py + S * (0.6 + Math.sin(an) * 0.1), S * 0.06),
          Math.max(1, S * 0.03),
          ['#e5484d', '#3d8bfd', '#f5c518'][k]
        );
      }
    } else {
      for (let k = 0; k < 3; k++)
        treeAt(c, px + S * (0.25 + k * 0.25), py + S * (0.3 + (k % 2) * 0.4), S * 0.11, k === 1 ? 1 : 0);
    }
  } else if (C.type >= 8) utilFill(c, C, i, px, py, S, t, v);
  else if (C.type === 6) {
    if (v < 0.3) {
      zPalm(c, cx, cy, S, t);
      tpLamp(c, px + S * 0.8, py + S * 0.8, S, t);
    } else if (v < 0.5) {
      Ci(c, px + S * 0.5, py + S * 0.5, S * 0.3, '#bfb6a5');
      Ci(c, px + S * 0.5, py + S * 0.5, S * 0.25, '#3f8fd0');
      for (let k = 0; k < 5; k++) {
        const an = (k / 5) * 6.283;
        seg(
          c,
          P(px + S * 0.5 + Math.cos(an) * S * 0.12, py + S * 0.5 + Math.sin(an) * S * 0.12, 0),
          P(
            px + S * 0.5 + Math.cos(an) * S * 0.12,
            py + S * 0.5 + Math.sin(an) * S * 0.12,
            S * (0.1 + 0.12 * Math.abs(Math.sin(t * 2 + k)))
          ),
          'rgba(220,240,255,.85)',
          Math.max(0.8, S * 0.02)
        );
      }
    } else if (v < 0.68) {
      const sx = px + S * 0.5,
        sy = py + S * 0.5;
      seg(c, P(sx, sy, 0), P(sx, sy, S * 0.5), '#c9a227', Math.max(1, S * 0.03));
      box3(c, sx - S * 0.15, sy - S * 0.03, S * 0.3, S * 0.06, S * 0.45, S * 0.2, '#6b3fa0', '#ff5ac8', 0);
      for (let k = 0; k < 4; k++)
        sdot(
          c,
          P(sx - S * 0.12 + k * S * 0.08, sy + S * 0.03, S * 0.55),
          Math.max(1, S * 0.025),
          (k + ((t * 5) | 0)) % 2 ? '#fff3a0' : '#ff5ac8'
        );
    } else if (v < 0.84) {
      miniCar(c, px + S * 0.15, py + S * 0.4, S * 0.6, S * 0.16, '#111111', 0);
      zPpl(c, px + S * 0.6, py + S * 0.75, S, '#2b2f36');
      zPpl(c, px + S * 0.7, py + S * 0.78, S, '#e5484d');
    } else {
      for (let k = 0; k < 2; k++) zPalm(c, px + S * (0.25 + k * 0.5), py + S * (0.3 + k * 0.4), S, t);
    }
  } else if (C.type === 7) {
    if (v < 0.25) {
      treeAt(c, cx, cy, S * 0.13);
      tpLamp(c, px + S * 0.8, py + S * 0.8, S, t);
    } else if (v < 0.45) {
      const tc = zTeam(C.tiles[0]);
      box3(c, px + S * 0.2, py + S * 0.3, S * 0.6, S * 0.2, 0, S * 0.2, '#ffffff', '#dfe3e7', 1);
      faceDo(c, px + S * 0.2, py + S * 0.3, S * 0.6, S * 0.2, () => {
        c.fillStyle = tc[0];
        c.fillRect(px + S * 0.2, py + S * 0.5 - S * 0.2, S * 0.6, S * 0.05);
        c.fillStyle = '#2b3a4a';
        for (let k = 0; k < 3; k++)
          c.fillRect(px + S * (0.26 + k * 0.18), py + S * 0.5 - S * 0.13, S * 0.1, S * 0.08);
      });
      tpCrowd(c, px + S * 0.5, py + S * 0.75, S * 0.3, S * 0.12, 5, t, i, S);
    } else if (v < 0.62) {
      const tc = zTeam(C.tiles[0]);
      box3(
        c,
        px + S * 0.15,
        py + S * 0.35,
        S * 0.45,
        S * 0.22,
        S * 0.03,
        S * 0.2,
        tc[0],
        shade(tc[0], -0.2),
        0
      );
      box3(c, px + S * 0.6, py + S * 0.35, S * 0.15, S * 0.22, S * 0.03, S * 0.15, '#f2f2f2', '#cfd5db', 0);
      for (const f of [0.25, 0.65]) cyl(c, px + S * f, py + S * 0.57, S * 0.04, S * 0.02, '#2b2f36', 0, 0);
      zUmb(c, px + S * 0.3, py + S * 0.8, S * 0.45, tc[1], t);
      tpCrowd(c, px + S * 0.5, py + S * 0.8, S * 0.25, S * 0.1, 4, t, i, S);
    } else if (v < 0.8) {
      const tc = zTeam(C.tiles[0]);
      for (let k = 0; k < 3; k++) {
        const fx = px + S * (0.2 + k * 0.3),
          fy = py + S * 0.5,
          b = P(fx, fy, S * 0.6);
        seg(c, P(fx, fy, 0), b, '#c9ced3', Math.max(0.8, S * 0.015));
        scr(c, () => {
          const wv = Math.sin(t * 3 + k) * S * 0.02;
          c.fillStyle = tc[k % 2];
          c.beginPath();
          c.moveTo(b[0], b[1]);
          c.lineTo(b[0] + S * 0.16, b[1] + S * 0.03 + wv);
          c.lineTo(b[0] + S * 0.16, b[1] + S * 0.12 + wv);
          c.lineTo(b[0], b[1] + S * 0.09);
          c.fill();
        });
      }
    } else {
      tpCrowd(c, px + S * 0.5, py + S * 0.5, S * 0.35, S * 0.3, 8, t, i, S);
      tpLamp(c, px + S * 0.15, py + S * 0.15, S, t);
    }
  } else if (C.type === 4) {
    if (v < 0.6) {
      treeAt(c, cx, cy, S * 0.15);
      shrub(c, px + S * 0.8, py + S * 0.78, S * 0.07);
    } else {
      box3(c, px + S * 0.66, py + S * 0.12, S * 0.2, S * 0.16, 0, S * 0.16, '#e9d8b4', '#c9a27a', 1);
      gable(
        c,
        px + S * 0.64,
        py + S * 0.1,
        S * 0.24,
        S * 0.2,
        S * 0.16,
        S * 0.08,
        '#3f8f3a',
        '#2f7a30',
        '#c9a27a'
      );
      treeAt(c, px + S * 0.2, py + S * 0.8, S * 0.12);
    }
  } else {
    if (v < 0.2) {
      treeAt(c, cx, cy, S * 0.13);
      shrub(c, px + S * 0.8, py + S * 0.8, S * 0.06, '#ff8fa3');
      tpLamp(c, px + S * 0.8, py + S * 0.2, S, t);
    } else if (v < 0.32) {
      tpKiosk(c, px + S * 0.6, py + S * 0.15, S, TPC[(i * 7) % 5], i % 3);
      tpCrowd(c, px + S * 0.5, py + S * 0.6, S * 0.3, S * 0.2, 4, t, i, S);
    } else if (v < 0.4) {
      for (let k = 0; k < 6; k++) Ci(c, px + S * (0.2 + k * 0.1), py + S * 0.3, S * 0.035, TPC[k]);
      treeAt(c, px + S * 0.75, py + S * 0.75, S * 0.12);
      const mx = px + S * (0.5 + 0.25 * Math.sin(t * 0.5 + i));
      sdot(c, P(mx, py + S * 0.6, S * 0.1), Math.max(1.8, S * 0.07), '#f5c518');
      sdot(c, P(mx, py + S * 0.6, S * 0.2), Math.max(1.5, S * 0.055), '#f5c518');
    } else if (v < 0.75) {
      box3(c, px + S * 0.66, py + S * 0.12, S * 0.18, S * 0.14, 0, S * 0.14, '#ffffff', '#e6e6e6', 1);
      box3(c, px + S * 0.64, py + S * 0.1, S * 0.22, S * 0.18, S * 0.14, S * 0.03, '#e5484d', '#c33a3f', 0);
      treeAt(c, px + S * 0.2, py + S * 0.8, S * 0.12);
    } else {
      for (let k = 0; k < 4; k++) {
        const bx = px + S * (0.7 + k * 0.04),
          by = py + S * 0.75,
          bz = S * (0.3 + 0.04 * Math.sin(t * 2 + k));
        seg(c, P(bx, by, S * 0.06), P(bx, by, bz), '#ffffff', Math.max(0.6, S * 0.01));
        sdot(c, P(bx, by, bz), Math.max(1.2, S * 0.04), ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c'][k]);
      }
      treeAt(c, cx, cy, S * 0.12);
    }
  }
}
function zBuild(c, x, y, W, S, t) {
  Rc(c, x + S * 0.08, y + S * 0.08, W - S * 0.16, W - S * 0.16, '#c9b98a');
  yardFence(c, x, y, W, W, S, 5, x + W * 0.4, x + W * 0.6);
  const h = W * 0.35;
  box3(
    c,
    x + W * 0.3,
    y + W * 0.3,
    W * 0.4,
    W * 0.4,
    0,
    h * (0.4 + 0.1 * Math.sin(t * 0.2)),
    '#d8d2c4',
    '#bdb6a8',
    1
  );
  for (let k = 0; k < 4; k++)
    seg(
      c,
      P(x + W * (0.3 + (k & 1) * 0.4), y + W * (0.3 + (k >> 1) * 0.4), 0),
      P(x + W * (0.3 + (k & 1) * 0.4), y + W * (0.3 + (k >> 1) * 0.4), h * 0.6),
      '#f2b705',
      Math.max(1, S * 0.03)
    );
  seg(
    c,
    P(x + W * 0.8, y + W * 0.2, 0),
    P(x + W * 0.8, y + W * 0.2, W * 0.6),
    '#f2b705',
    Math.max(1.5, S * 0.05)
  );
  const a = t * 0.4;
  seg(
    c,
    P(x + W * 0.8, y + W * 0.2, W * 0.6),
    P(x + W * (0.8 - 0.5 * Math.cos(a)), y + W * (0.2 + 0.5 * Math.sin(a) * 0.6), W * 0.6),
    '#f2b705',
    Math.max(1, S * 0.035)
  );
}
function drawZoneModule(c, tp, v, x, y, W, S, t, sd) {
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + W * f,
    lw2 = Math.max(0.8, S * 0.015);
  if (tp >= 8) {
    if (tp === 11 && v >= 12) drawUtilityModule(c, 10, v - 12, x, y, W, S, t, sd, D, X, Y);
    else drawUtilityModule(c, tp, v, x, y, W, S, t, sd, D, X, Y);
    D.run();
    return;
  }
  if (tp === 6) {
    drawCasinoModule(c, v, x, y, W, S, t, sd, D, X, Y);
    D.run();
    return;
  }
  if (tp === 7) {
    drawStadiumModule(c, v, x, y, W, S, t, sd, D, X, Y);
    D.run();
    return;
  }
  if (tp === 3) {
    drawUniversityModule(c, tp, v, x, y, W, S, t, sd, D, X, Y, lw2);
  } else if (tp === 4) {
    Rc(c, X(0.03), Y(0.03), W * 0.94, W * 0.94, '#cfae55');
    yardFence(c, x, y, W, W, S, 5, X(0.4), X(0.6));
    drawZooModule(c, v, x, y, W, S, t, sd, D, X, Y);
  } else {
    drawThemeParkModule(c, tp, v, x, y, W, S, t, sd, D, X, Y, lw2);
  }
  D.run();
}
