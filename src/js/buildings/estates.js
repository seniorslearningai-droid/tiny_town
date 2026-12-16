/* planned communities for big light-residential lots: 1 lakeside cottages, 2 village green with terraced houses, 3 golf community with bungalows (0 is the cul-de-sac village) */
function pcHouse(c, px, py, hs, hd, hh2, col, rf, S, rh, chim) {
  box3(c, px, py, hs, hd, 0, hh2, col, shade(col, -0.1), 1);
  faceDo(c, px, py, hs, hd, () => {
    const fy = py + hd;
    c.fillStyle = '#bfe0f5';
    for (const f of [0.1, 0.68]) c.fillRect(px + hs * f, fy - hh2 * 0.75, hs * 0.2, hh2 * 0.35);
    c.fillStyle = '#ffffff';
    for (const f of [0.1, 0.68]) c.fillRect(px + hs * f, fy - hh2 * 0.42, hs * 0.2, Math.max(1, hh2 * 0.05));
    c.fillStyle = shade(col, -0.45);
    c.fillRect(px + hs * 0.42, fy - hh2 * 0.58, hs * 0.15, hh2 * 0.58);
  });
  gable(c, px, py, hs, hd, hh2, rh || S * 0.16, rf, shade(rf, -0.15), col);
  if (chim)
    box3(
      c,
      px + hs * 0.75,
      py + hd * 0.3,
      S * 0.05,
      S * 0.05,
      hh2,
      (rh || S * 0.16) + S * 0.04,
      '#9c4f30',
      '#7d3d25',
      0
    );
}
function plannedComm(c, a, x, y, W, H, S, t, l, pv) {
  const T0 = buildingTint;
  buildingTint = null;
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + H * f,
    pc = (k, A) => A[(hh(a, k) * A.length) | 0],
    lw2 = Math.max(0.8, S * 0.015),
    m = Math.min(W, H);
  const COLS = ['#f3ead8', '#cfe3f0', '#f2d6d0', '#e3efd6', '#f5e6b8', '#d9d0ec', '#f0dcc4', '#cfe8e4'],
    ROOFS = ['#5d6b7a', '#8a4a3a', '#3f5a4a', '#6b5a4a', '#4a5570', '#7a3f3f'],
    gm = (fn) => {
      setM(c, GM);
      fn();
      CURM = null;
    };
  const walker = (path, k, sp, col) => {
    const u = (((t * sp + hh(a + k, 930)) % 1) + 1) % 1,
      [px, py] = path(u);
    D.add(px, py, () => zPpl(c, px, py, S, col));
  };
  if (pv === 1) {
    /* lakeside: cottages with docks round a lake, a boardwalk, a boathouse, an island gazebo, boats, ducks and someone fishing */
    lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#8fd16a');
    const lx = X(0.5),
      ly = Y(0.52),
      rx = W * 0.3,
      ry = H * 0.23;
    gm(() => {
      c.strokeStyle = '#e3d3a8';
      c.lineWidth = Math.max(2, S * 0.12);
      c.beginPath();
      c.ellipse(lx, ly, rx + S * 0.32, ry + S * 0.3, 0, 0, 7);
      c.stroke();
      c.fillStyle = '#d9c99a';
      c.beginPath();
      c.ellipse(lx, ly, rx + S * 0.08, ry + S * 0.08, 0, 0, 7);
      c.fill();
      c.fillStyle = '#4fa8de';
      c.beginPath();
      c.ellipse(lx, ly, rx, ry, 0, 0, 7);
      c.fill();
      c.fillStyle = '#6cbbe8';
      c.beginPath();
      c.ellipse(lx, ly, rx * 0.7, ry * 0.65, 0, 0, 7);
      c.fill();
      c.strokeStyle = 'rgba(255,255,255,.5)';
      c.lineWidth = 1;
      for (let k = 0; k < 5; k++) {
        const ph = (t * 0.3 + k * 0.2) % 1,
          wx = lx + Math.cos(k * 1.7) * rx * 0.5,
          wy = ly + Math.sin(k * 1.7) * ry * 0.5;
        c.beginPath();
        c.moveTo(wx - S * 0.1 * ph, wy);
        c.lineTo(wx + S * 0.1 * ph, wy);
        c.stroke();
      }
      c.fillStyle = '#7fcf5f';
      c.beginPath();
      c.ellipse(lx + rx * 0.15, ly - ry * 0.05, S * 0.3, S * 0.22, 0, 0, 7);
      c.fill();
    });
    D.add(lx + rx * 0.15, ly - ry * 0.05, () => {
      const gx = lx + rx * 0.15,
        gy = ly - ry * 0.05;
      for (let k = 0; k < 6; k++) {
        const an = (k * Math.PI) / 3;
        seg(
          c,
          P(gx + Math.cos(an) * S * 0.14, gy + Math.sin(an) * S * 0.1, 0),
          P(gx + Math.cos(an) * S * 0.14, gy + Math.sin(an) * S * 0.1, S * 0.22),
          '#f7f3ea',
          lw2
        );
      }
      cyl(c, gx, gy, S * 0.18, S * 0.04, '#2f6f5a', 0, S * 0.22);
      cyl(c, gx, gy, S * 0.1, S * 0.05, '#245a46', 0, S * 0.26);
    });
    /* boathouse */ D.add(X(0.82), Y(0.5), () => {
      box3(c, X(0.76), Y(0.44), S * 0.4, S * 0.32, 0, S * 0.26, '#a0703f', '#7d5530', 1);
      gable(c, X(0.76), Y(0.44), S * 0.4, S * 0.32, S * 0.26, S * 0.14, '#3f5a4a', '#2f4a3a', '#a0703f');
      faceDo(c, X(0.76), Y(0.44), S * 0.4, S * 0.32, () => {
        c.fillStyle = '#3a2a1f';
        c.fillRect(X(0.76) + S * 0.1, Y(0.44) + S * 0.32 - S * 0.2, S * 0.2, S * 0.2);
      });
    });
    /* boats: a sailing dinghy and two rowing boats going round */
    for (let k = 0; k < 3; k++) {
      const an = t * (0.12 + k * 0.05) * (k % 2 ? -1 : 1) + k * 2.1,
        px = lx + Math.cos(an) * rx * (0.55 + k * 0.1),
        py = ly + Math.sin(an) * ry * (0.5 + k * 0.1),
        col = ['#ffffff', '#e5484d', '#f5c518'][k];
      D.add(px, py, () => {
        box3(c, px - S * 0.1, py - S * 0.04, S * 0.2, S * 0.08, 0, S * 0.04, col, shade(col, -0.25), 0);
        if (!k) {
          const b = P(px, py, S * 0.05),
            tp = P(px, py, S * 0.42),
            r2 = P(px + S * 0.16, py, S * 0.07);
          scr(c, () => {
            c.fillStyle = '#ffffff';
            c.beginPath();
            c.moveTo(b[0], b[1]);
            c.lineTo(tp[0], tp[1]);
            c.lineTo(r2[0], r2[1]);
            c.fill();
            c.strokeStyle = '#8a5a3c';
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(b[0], b[1]);
            c.lineTo(tp[0], tp[1]);
            c.stroke();
          });
        } else {
          zPpl(c, px, py, S * 0.8, CROWD[(a + k) % CROWD.length]);
          const o = Math.sin(t * 4 + k) * S * 0.06;
          seg(
            c,
            P(px - S * 0.12, py + o, S * 0.03),
            P(px + S * 0.12, py - o, S * 0.03),
            '#8a5a3c',
            Math.max(1, S * 0.015)
          );
        }
      });
    }
    for (let k = 0; k < 4; k++) {
      const an = t * 0.25 + k * 0.4,
        px = lx - rx * 0.4 + Math.cos(an) * S * 0.15 + k * S * 0.06,
        py = ly + ry * 0.3 + Math.sin(an) * S * 0.08;
      D.add(px, py, () => {
        sdot(c, P(px, py, S * 0.02), Math.max(1, S * 0.03), '#ffffff');
        sdot(c, P(px + S * 0.03, py, S * 0.05), Math.max(0.8, S * 0.018), k ? '#ffffff' : '#2f8a3f');
      });
    }
    /* cottages round the lake, each with a dock to the water */
    const nx = Math.max(3, Math.round((W / S) * 0.95));
    let k = 0;
    const cot = (px, py, dock) => {
      const kk = k++,
        col = COLS[(hh(a + kk, 931) * COLS.length) | 0],
        rf = ROOFS[(hh(a + kk, 932) * ROOFS.length) | 0],
        hs = S * 0.46,
        hd = S * 0.38;
      D.add(px + hs / 2, py + hd / 2, () => {
        pcHouse(c, px, py, hs, hd, S * 0.24, col, rf, S, S * 0.18, 1);
        box3(c, px - S * 0.04, py + hd, hs + S * 0.08, S * 0.08, 0, S * 0.03, '#c9a27a', '#a07850', 0);
      });
      if (hh(a + kk, 933) < 0.5)
        D.add(px - S * 0.08, py + hd * 0.5, () => treeAt(c, px - S * 0.08, py + hd * 0.5, S * 0.1));
      if (dock) {
        const dx = px + hs * 0.5;
        D.add(dx, ly - ry * 0.8, () => {
          const top = py < ly,
            y0 = top ? ly - ry * Math.sqrt(Math.max(0, 1 - ((dx - lx) / rx) ** 2)) - S * 0.12 : 0,
            y1 = top ? y0 + S * 0.4 : 0;
          if (!top) return;
          box3(c, dx - S * 0.05, y0, S * 0.1, S * 0.4, 0, S * 0.03, '#b98a5a', '#8a6040', 0);
          for (const f2 of [0, 1])
            seg(
              c,
              P(dx - S * 0.05 + f2 * S * 0.1, y1, -S * 0.04),
              P(dx - S * 0.05 + f2 * S * 0.1, y1, S * 0.03),
              '#6b4a30',
              1
            );
          if (hh(a + kk, 934) < 0.4) {
            zPpl(c, dx, y1, S, '#3d8bfd');
            const sw = Math.sin(t * 0.7 + kk) * S * 0.02;
            seg(
              c,
              P(dx + S * 0.03, y1, S * 0.18),
              P(dx + S * 0.25, y1 + S * 0.12 + sw, S * 0.3),
              '#5a4030',
              1
            );
          }
        });
      }
    };
    for (let q = 0; q < nx; q++) {
      cot(X(0.05) + (W * 0.9 * (q + 0.15)) / nx, Y(0.04), q % 2 === 0);
      if (Math.abs((q + 0.5) / nx - 0.5) > 0.15)
        cot(X(0.05) + (W * 0.9 * (q + 0.15)) / nx, Y(0.84), q % 2 === 1);
    }
    for (const fy of [0.36, 0.56]) cot(X(0.04), Y(fy), 0);
    walker(
      (u) => [lx + Math.cos(u * 6.283) * (rx + S * 0.32), ly + Math.sin(u * 6.283) * (ry + S * 0.3)],
      1,
      0.02,
      '#e5484d'
    );
    walker(
      (u) => [lx + Math.cos(-u * 6.283) * (rx + S * 0.32), ly + Math.sin(-u * 6.283) * (ry + S * 0.3)],
      2,
      0.015,
      '#7a5cd6'
    );
    for (const [fx, fy] of [
      [0.15, 0.3],
      [0.88, 0.3],
      [0.15, 0.75],
      [0.85, 0.75],
      [0.3, 0.8],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.13));
  } else if (pv === 2) {
    /* village green: rows of terraced houses in bright colours face a green with crossing paths, a bandstand with a band, a hall with a steeple, a café and a market */
    lotSurface(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, '#d9d4c8');
    Rc(c, X(0.18), Y(0.24), W * 0.64, H * 0.52, '#7fcf5f');
    gm(() => {
      c.strokeStyle = '#e3d3a8';
      c.lineWidth = Math.max(1.5, S * 0.08);
      c.beginPath();
      c.moveTo(X(0.18), Y(0.24));
      c.lineTo(X(0.82), Y(0.76));
      c.moveTo(X(0.82), Y(0.24));
      c.lineTo(X(0.18), Y(0.76));
      c.stroke();
      c.beginPath();
      c.ellipse(X(0.5), Y(0.5), S * 0.42, S * 0.38, 0, 0, 7);
      c.fillStyle = '#e3d3a8';
      c.fill();
    });
    const row = (fx, fy, fw, fd, n, k0, horiz) => {
      for (let q = 0; q < n; q++) {
        const k = k0 + q,
          col = pc(940 + k, [
            '#f28c8c',
            '#8cc8f2',
            '#f2d48c',
            '#a8e0a0',
            '#d4a8f2',
            '#f2b48c',
            '#f7f3ea',
            '#8ce0d4',
          ]),
          rf = pc(960 + k, ROOFS),
          h2 = S * (0.32 + hh(a + k, 961) * 0.12);
        const px = horiz ? X(fx) + (W * fw * q) / n : X(fx),
          py = horiz ? Y(fy) : Y(fy) + (H * fd * q) / n,
          pw = horiz ? (W * fw) / n : W * fw,
          pd = horiz ? H * fd : (H * fd) / n;
        D.add(px + pw / 2, py + pd / 2, () => {
          pcHouse(c, px, py, pw, pd, h2, col, rf, S, S * 0.15, q % 2 === 0);
          if (hh(a + k, 962) < 0.4)
            box3(c, px + pw * 0.2, py + pd, pw * 0.6, S * 0.06, h2 * 0.35, S * 0.02, '#2b2f36', '#1d2026', 0);
        });
      }
    };
    const n = Math.max(4, Math.round((W / S) * 1.4));
    row(0.04, 0.04, 0.92, 0.14, n, 0, 1);
    row(0.04, 0.82, 0.92, 0.14, n, 20, 1);
    const nv = Math.max(2, Math.round((H / S) * 0.9));
    row(0.04, 0.26, 0.1, 0.48, nv, 40, 0);
    /* hall with a steeple on the east side */ D.add(X(0.9), Y(0.5), () => {
      const hx = X(0.85),
        hy = Y(0.36),
        hw = W * 0.12,
        hd = H * 0.28,
        h2 = S * 0.4;
      box3(c, hx, hy, hw, hd, 0, h2, '#f7f3ea', '#ddd6c8', 1);
      gable(c, hx, hy, hw, hd, h2, S * 0.2, '#5d6b7a', '#4a5570', '#f7f3ea');
      box3(c, hx + hw * 0.25, hy + hd * 0.75, hw * 0.5, hw * 0.5, 0, h2 + S * 0.45, '#f7f3ea', '#ddd6c8', 0);
      const b = P(hx + hw * 0.5, hy + hd * 0.75 + hw * 0.25, h2 + S * 0.45),
        tp = P(hx + hw * 0.5, hy + hd * 0.75 + hw * 0.25, h2 + S * 0.95);
      scr(c, () => {
        c.fillStyle = '#5d6b7a';
        c.beginPath();
        c.moveTo(b[0] - hw * 0.3, b[1]);
        c.lineTo(tp[0], tp[1]);
        c.lineTo(b[0] + hw * 0.3, b[1]);
        c.fill();
      });
      sdot(c, P(hx + hw * 0.5, hy + hd * 0.75 + hw * 0.5, h2 + S * 0.3), Math.max(1.5, S * 0.05), '#f5c518');
    });
    /* bandstand with a band and listeners */ D.add(X(0.5), Y(0.5), () => {
      const bx = X(0.5),
        by = Y(0.5);
      cyl(c, bx, by, S * 0.26, S * 0.06, '#f7f3ea', 0, 0);
      for (let k = 0; k < 8; k++) {
        const an = (k * Math.PI) / 4;
        seg(
          c,
          P(bx + Math.cos(an) * S * 0.22, by + Math.sin(an) * S * 0.2, S * 0.06),
          P(bx + Math.cos(an) * S * 0.22, by + Math.sin(an) * S * 0.2, S * 0.34),
          '#ffffff',
          lw2
        );
      }
      for (let k = 0; k < 3; k++) {
        const an = k * 2.1 + 0.5;
        zPpl(
          c,
          bx + Math.cos(an) * S * 0.1,
          by + Math.sin(an) * S * 0.08,
          S * 0.9,
          ['#e5484d', '#3d8bfd', '#2b2f36'][k]
        );
      }
      cyl(c, bx, by, S * 0.3, S * 0.05, '#c0392b', 0, S * 0.34);
      cyl(c, bx, by, S * 0.16, S * 0.06, '#a93226', 0, S * 0.39);
      const q = P(bx + S * 0.05, by, S * 0.55 + Math.abs(Math.sin(t * 3)) * S * 0.08);
      scr(c, () => {
        c.fillStyle = '#2b2f36';
        c.font = '700 ' + Math.max(6, S * 0.14) + 'px Fredoka';
        c.fillText('♪', q[0], q[1]);
      });
    });
    for (let k = 0; k < 6; k++) {
      const an = k * 1.05 + 0.3,
        px = X(0.5) + Math.cos(an) * S * 0.55,
        py = Y(0.5) + Math.sin(an) * S * 0.45;
      D.add(px, py, () => zPpl(c, px, py, S, CROWD[(a + k) % CROWD.length]));
    }
    /* café with umbrellas and a small market */ for (let q = 0; q < 3; q++)
      D.add(X(0.24 + q * 0.07), Y(0.3), () =>
        zUmb(
          c,
          X(0.24 + q * 0.07),
          Y(0.3),
          S * 0.6,
          pc(970 + q, ['#e5484d', '#3fb85c', '#3d8bfd', '#f5c518']),
          t
        )
      );
    for (let q = 0; q < 3; q++)
      D.add(X(0.62 + q * 0.06), Y(0.7), () => {
        const mx = X(0.6 + q * 0.06),
          my = Y(0.66),
          col = pc(975 + q, ['#e5484d', '#3fb85c', '#f28c28', '#3d8bfd']);
        box3(c, mx, my, S * 0.22, S * 0.16, 0, S * 0.12, '#c9a27a', '#a07850', 0);
        box3(
          c,
          mx - S * 0.02,
          my - S * 0.02,
          S * 0.26,
          S * 0.2,
          S * 0.24,
          S * 0.02,
          col,
          shade(col, -0.2),
          0
        );
        for (const f of [0, 1])
          seg(
            c,
            P(mx + f * S * 0.22, my + S * 0.16, 0),
            P(mx + f * S * 0.22, my + S * 0.16, S * 0.24),
            '#8a5a3c',
            1
          );
      });
    for (const [fx, fy] of [
      [0.26, 0.6],
      [0.72, 0.32],
      [0.35, 0.38],
      [0.66, 0.6],
      [0.22, 0.45],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.15));
    for (const [fx, fy] of [
      [0.18, 0.24],
      [0.82, 0.24],
      [0.18, 0.76],
      [0.82, 0.76],
    ])
      D.add(X(fx), Y(fy), () => uLamp(c, X(fx), Y(fy), S, t));
    walker((u) => [X(0.18 + 0.64 * u), Y(0.24 + 0.52 * u)], 3, 0.03, '#3fb85c');
    walker((u) => [X(0.82 - 0.64 * u), Y(0.24 + 0.52 * u)], 4, 0.025, '#f28c28');
    walker((u) => [X(0.06 + 0.88 * u), Y(0.21)], 5, 0.02, '#7a5cd6');
    walker((u) => [X(0.94 - 0.88 * u), Y(0.79)], 6, 0.022, '#e5484d');
    if (hh(a, 980) > 0.3) {
      const u = (t * 0.04) % 1;
      dog(c, X(0.2 + 0.6 * u), Y(0.79), S * 0.07, t, 1);
    }
  } else {
    /* golf community: a fairway winding past a pond and bunker to a flag green, a cart path with moving golf carts, golfers, a clubhouse with a veranda and low bungalows with flower beds */
    lotSurface(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, '#7fc65a');
    const p0 = [X(0.18), Y(0.68)],
      p1 = [X(0.45), Y(0.2)],
      p2 = [X(0.78), Y(0.5)],
      B = (u, o = 0) => {
        const v = 1 - u;
        return [
          v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0],
          v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1] + o,
        ];
      };
    gm(() => {
      c.lineCap = 'round';
      c.strokeStyle = '#a8e07a';
      c.lineWidth = H * 0.2;
      c.beginPath();
      c.moveTo(p0[0], p0[1]);
      c.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
      c.stroke();
      for (let k = 0; k < 8; k++) {
        c.strokeStyle = k % 2 ? '#a8e07a' : '#b5e88a';
        c.lineWidth = H * 0.2;
        const u0 = k / 8,
          u1 = (k + 0.5) / 8,
          a0 = B(u0),
          a1 = B(u1);
        c.beginPath();
        c.moveTo(a0[0], a0[1]);
        c.lineTo(a1[0], a1[1]);
        c.stroke();
      }
      c.strokeStyle = '#c9ccd1';
      c.lineWidth = Math.max(1.5, S * 0.07);
      c.beginPath();
      c.moveTo(p0[0], p0[1] + H * 0.14);
      c.quadraticCurveTo(p1[0], p1[1] + H * 0.14, p2[0], p2[1] + H * 0.14);
      c.stroke();
      c.fillStyle = '#c8f09a';
      c.beginPath();
      c.ellipse(p2[0], p2[1], S * 0.5, S * 0.38, 0, 0, 7);
      c.fill();
      c.fillStyle = '#ecd9a4';
      c.beginPath();
      c.ellipse(p2[0] - S * 0.55, p2[1] - S * 0.35, S * 0.22, S * 0.14, 0.4, 0, 7);
      c.fill();
      c.fillStyle = '#4fa8de';
      c.beginPath();
      c.ellipse(X(0.4), Y(0.52), S * 0.42, S * 0.26, -0.3, 0, 7);
      c.fill();
      c.fillStyle = '#b5e88a';
      c.fillRect(p0[0] - S * 0.2, p0[1] - S * 0.12, S * 0.4, S * 0.24);
      c.fillStyle = '#2b2f36';
      c.beginPath();
      c.ellipse(p2[0] + S * 0.12, p2[1] + S * 0.05, S * 0.03, S * 0.02, 0, 0, 7);
      c.fill();
    });
    D.add(p2[0] + S * 0.12, p2[1] + S * 0.05, () => {
      const fx = p2[0] + S * 0.12,
        fy = p2[1] + S * 0.05,
        tp = P(fx, fy, S * 0.55),
        wv = Math.sin(t * 4) * S * 0.04;
      seg(c, P(fx, fy, 0), tp, '#f7f3ea', Math.max(1, S * 0.02));
      scr(c, () => {
        c.fillStyle = '#e5484d';
        c.beginPath();
        c.moveTo(tp[0], tp[1]);
        c.lineTo(tp[0] + S * 0.2, tp[1] + S * 0.05 + wv);
        c.lineTo(tp[0], tp[1] + S * 0.12);
        c.fill();
      });
    });
    /* golfers: one swinging on the tee, two on the green */ {
      const gx = p0[0],
        gy = p0[1];
      D.add(gx, gy, () => {
        zPpl(c, gx, gy, S, '#3d8bfd');
        const an = Math.sin(t * 1.5) * 1.6,
          q0 = P(gx + S * 0.03, gy, S * 0.14),
          q1 = P(gx + S * 0.03 + Math.sin(an) * S * 0.18, gy, S * 0.14 - Math.cos(an) * S * 0.14);
        seg(c, q0, q1, '#9aa0a8', Math.max(1, S * 0.012));
      });
    }
    for (const [ox, oy, col] of [
      [-0.25, 0.12, '#e5484d'],
      [0.3, -0.1, '#f7f3ea'],
    ])
      D.add(p2[0] + S * ox, p2[1] + S * oy, () => zPpl(c, p2[0] + S * ox, p2[1] + S * oy, S, col));
    for (let k = 0; k < 2; k++) {
      const u = k ? 1 - ((t * 0.035) % 1) : (t * 0.035 + 0.5) % 1,
        [cx, cy] = B(u, H * 0.14);
      D.add(cx, cy, () => {
        box3(
          c,
          cx - S * 0.09,
          cy - S * 0.06,
          S * 0.18,
          S * 0.12,
          S * 0.02,
          S * 0.07,
          '#f7f3ea',
          '#ddd6c8',
          0
        );
        for (const f of [0, 1])
          seg(
            c,
            P(cx - S * 0.07 + f * S * 0.14, cy, S * 0.09),
            P(cx - S * 0.07 + f * S * 0.14, cy, S * 0.22),
            '#9aa0a8',
            1
          );
        box3(
          c,
          cx - S * 0.1,
          cy - S * 0.07,
          S * 0.2,
          S * 0.14,
          S * 0.22,
          S * 0.02,
          k ? '#3fb85c' : '#e5484d',
          k ? '#2f8a3f' : '#c0392b',
          0
        );
        zPpl(c, cx, cy, S * 0.8, CROWD[k + 3]);
      });
    }
    /* clubhouse with a veranda */ D.add(X(0.12), Y(0.4), () => {
      const hx = X(0.04),
        hy = Y(0.26),
        hw = W * 0.16,
        hd = H * 0.2,
        h2 = S * 0.32;
      box3(c, hx, hy, hw, hd, 0, h2, '#f7f3ea', '#ddd6c8', 1);
      faceDo(c, hx, hy, hw, hd, () => {
        const fy = hy + hd;
        c.fillStyle = '#bfe0f5';
        for (let q = 0; q < 4; q++)
          c.fillRect(hx + hw * (0.08 + q * 0.23), fy - h2 * 0.75, hw * 0.14, h2 * 0.5);
      });
      gable(c, hx, hy, hw, hd, h2, S * 0.18, '#3f5a4a', '#2f4a3a', '#f7f3ea');
      box3(c, hx + hw, hy, S * 0.22, hd, S * 0.02, S * 0.02, '#b98a5a', '#8a6040', 0);
      for (let q = 0; q < 4; q++)
        seg(
          c,
          P(hx + hw + S * 0.2, hy + (hd * (q + 0.5)) / 4, 0),
          P(hx + hw + S * 0.2, hy + (hd * (q + 0.5)) / 4, S * 0.26),
          '#ffffff',
          lw2
        );
      box3(c, hx + hw, hy, S * 0.24, hd, S * 0.26, S * 0.03, '#3f5a4a', '#2f4a3a', 0);
    });
    for (let q = 0; q < 2; q++)
      D.add(X(0.2), Y(0.3 + q * 0.08), () => zUmb(c, X(0.2), Y(0.3 + q * 0.08), S * 0.5, '#3fb85c', t));
    /* bungalows along the top and bottom, low and wide, with flower beds */ const nb = Math.max(
      3,
      Math.round((W / S) * 0.85)
    );
    for (const fy of [0.03, 0.85])
      for (let q = 0; q < nb; q++) {
        const k = q + (fy > 0.5 ? 20 : 0),
          px = X(0.28) + (W * 0.7 * q) / nb,
          py = Y(fy),
          hs = (W * 0.6) / nb,
          hd = S * 0.36,
          col = pc(990 + k, COLS),
          rf = pc(1010 + k, ROOFS);
        if (fy < 0.5 && px + hs > p1[0] - S * 0.3 && px < p1[0] + S * 0.3 && py + hd > Y(0.15)) continue;
        D.add(px + hs / 2, py + hd / 2, () => {
          pcHouse(c, px, py, hs, hd, S * 0.2, col, rf, S, S * 0.1, 0);
          box3(
            c,
            px + hs * 0.05,
            fy < 0.5 ? py + hd + S * 0.02 : py - S * 0.08,
            hs * 0.9,
            S * 0.06,
            0,
            S * 0.03,
            '#6b4a30',
            '#5a3a20',
            0
          );
        });
        for (let r = 0; r < 4; r++)
          sdot(
            c,
            P(px + hs * (0.15 + r * 0.22), fy < 0.5 ? py + hd + S * 0.05 : py - S * 0.05, S * 0.05),
            Math.max(1, S * 0.025),
            ['#e5484d', '#f5c518', '#ff8fb3', '#ffffff'][r]
          );
        if (hh(a + k, 1030) < 0.35) {
          const cx2 = px + hs * 0.85,
            cy2 = fy < 0.5 ? py + hd + S * 0.18 : py - S * 0.24;
          D.add(cx2, cy2, () => {
            box3(
              c,
              cx2 - S * 0.07,
              cy2 - S * 0.05,
              S * 0.14,
              S * 0.1,
              S * 0.02,
              S * 0.06,
              '#f7f3ea',
              '#ddd6c8',
              0
            );
            box3(
              c,
              cx2 - S * 0.08,
              cy2 - S * 0.06,
              S * 0.16,
              S * 0.12,
              S * 0.18,
              S * 0.015,
              '#ffffff',
              '#ddd',
              0
            );
          });
        }
      }
    for (const [fx, fy] of [
      [0.3, 0.3],
      [0.6, 0.68],
      [0.9, 0.2],
      [0.9, 0.7],
      [0.55, 0.36],
      [0.25, 0.82],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.14));
    walker((u) => B(u, H * 0.18), 7, 0.015, '#f5c518');
    walker((u) => B(1 - u, H * 0.18), 8, 0.012, '#7a5cd6');
  }
  D.run();
  buildingTint = T0;
  return true;
}
function estate(c, a, x, y, W, H, S, t, w, h, l, r) {
  const area = w * h;
  const lc = LAWNC[(hh(a, 600) * LAWNC.length) | 0];
  lotSurface(c, x + S * 0.04, y + S * 0.04, W - S * 0.08, H - S * 0.08, lc);
  for (let k = 1; k < h * 4 - 1; k += 2)
    Rc(c, x + S * 0.06, y + (k * S) / 4, W - S * 0.12, S / 4, shade(lc, 0.05));
  {
    const ft = fenceType(a, 1) || 2;
    yardFence(c, x, y, W, H, S, ft, x + W * 0.42, x + W * 0.58);
  }
  const used = {},
    wall = HWALL[(hh(a, 23) * HWALL.length) | 0],
    occ = new Uint8Array(area),
    D = createDrawQueue();
  const hcw = w >= 3 ? 2 : w === 2 && hh(a, 170) < 0.5 ? 2 : 1,
    hx = (hh(a, 172) * (w - hcw + 1)) | 0,
    hy = h - 1;
  for (let k = 0; k < hcw; k++) occ[hy * w + hx + k] = 1;
  const sc = (1 + (l - 1) * 0.1) * (M.lval[a] > 75 ? 1.15 : 1),
    hw = S * (hcw === 2 ? 1.2 : 0.46) * sc,
    hd = S * (area >= 9 ? 0.34 : 0.26) * sc,
    th = S * (0.3 + l * 0.06) * 0.6 * (area >= 9 ? 1.5 : area >= 4 ? 1.2 : 1);
  const hx0 = x + (hx + hcw / 2) * S - hw / 2 - S * 0.1,
    hy0 = y + hy * S + S * 0.62 - hd,
    dx = hx0 + hw + S * 0.06;
  Rc(c, dx, hy0 + hd * 0.2, S * 0.14, y + H - (hy0 + hd * 0.2) - S * 0.04, '#c4c6c9');
  if (Math.sin(t * 0.12 + a) < 0.75)
    miniCar(
      c,
      dx + S * 0.02,
      hy0 + hd * 0.35,
      S * 0.1,
      S * 0.17,
      ['#e5484d', '#3d8bfd', '#f5c518', '#fff'][a % 4],
      1
    );
  D.add(hx0 + hw / 2, hy0 + hd / 2, () =>
    drawHouseWithActivity(c, hx0, hy0, hw, hd, th, wall, r[0], r[1], a, l, t)
  );
  let pools = 0;
  const maxP = (area >= 9 ? 2 : 1) + (M.lval[a] > 75 ? 1 : 0),
    pp = M.lval[a] > 70 ? 0.45 : 0.28;
  for (let cy = 0; cy < h; cy++)
    for (let cx = 0; cx < w; cx++) {
      const j = cy * w + cx;
      if (occ[j]) continue;
      occ[j] = 1;
      const f = hh(a * 31 + j * 7, 77),
        sd = a * 17 + j * 5,
        x0 = x + cx * S,
        y0 = y + cy * S;
      if (f < pp && pools < maxP && l >= 2) {
        let cw = S;
        if (cx + 1 < w && !occ[j + 1] && hh(sd, 78) < 0.5) {
          occ[j + 1] = 1;
          cw = 2 * S;
        }
        pools++;
        bigPool(c, D, x0 + S * 0.06, y0 + S * 0.08, cw - S * 0.12, S * 0.84, S, t, sd);
        continue;
      }
      let v = (hh(sd, 79) * 11) | 0;
      if ((area >= 6 && hh(sd, 84) < 0.35) || (used[v] && v !== 1 && v !== 10)) v = hh(sd, 85) < 0.5 ? 1 : 10;
      used[v] = 1; /* big estates keep plenty of open lawn and trees, and one of each building at most */
      estFeat(c, D, v, x0, y0, S, t, sd, l, area);
    }
  D.run();
  if (hh(a, 22) > 0.3) {
    const p = Math.sin(t * 0.8 + a),
      dir = Math.cos(t * 0.8 + a) > 0 ? 1 : -1;
    dog(c, x + W * (0.35 + p * 0.25), y + H - S * 0.06, S * 0.07, t, dir);
  }
  if (fam[a]) {
    Ci(c, x + W * 0.9, y + H - S * 0.06, S * 0.05, '#ff6b4a');
    Ci(c, x + W * 0.84, y + H - S * 0.05, S * 0.04, '#3d8bfd');
  }
}
/* one square of a home estate: vegetable patch, orchard, duck pond, tennis court, guest cottage, barn and paddock, play area, gazebo, rose garden, greenhouse or lawn */
function estFeat(c, D, v, x0, y0, S, t, s, l, area) {
  const lw = Math.max(0.7, S * 0.015),
    add = (px, py, fn) => D.add(px, py, fn),
    X = (f) => x0 + S * f,
    Y = (f) => y0 + S * f;
  if (v === 3 && l < 2) v = 10;
  if (v === 5 && area < 4) v = 1;
  if (v === 0) {
    Rc(c, X(0.12), Y(0.12), S * 0.76, S * 0.7, '#9b7653');
    for (let r = 0; r < 4; r++) {
      Rc(c, X(0.16), Y(0.16 + r * 0.17), S * 0.68, S * 0.06, '#7a5a3a');
      for (let m = 0; m < 6; m++)
        Ci(
          c,
          X(0.2 + m * 0.11),
          Y(0.19 + r * 0.17),
          S * 0.035,
          ['#3fa860', '#e5484d', '#f5c518', '#2f8a3f'][r]
        );
    }
    add(X(0.5), Y(0.5), () => {
      seg(c, P(X(0.5), Y(0.5), 0), P(X(0.5), Y(0.5), S * 0.24), '#8a5f3a', lw * 1.5);
      seg(c, P(X(0.43), Y(0.5), S * 0.17), P(X(0.57), Y(0.5), S * 0.17), '#c0392b', lw * 2);
      zDot(c, X(0.5), Y(0.5), S * 0.26, S * 0.03, '#f5d6a0');
      zDot(c, X(0.5), Y(0.5), S * 0.29, S * 0.03, '#6b4a30');
    });
  } else if (v === 1) {
    lotSurface(c, X(0.08), Y(0.08), S * 0.84, S * 0.84, '#63c24c');
    for (const [a, b] of [
      [0.28, 0.28],
      [0.72, 0.28],
      [0.28, 0.72],
      [0.72, 0.72],
    ])
      add(X(a), Y(b), () => treeAt(c, X(a), Y(b), S * 0.13));
  } else if (v === 2) {
    prim(c, X(0.5), Y(0.5), () => {
      c.fillStyle = '#c9b58a';
      c.beginPath();
      c.ellipse(X(0.5), Y(0.5), S * 0.38, S * 0.3, 0, 0, 7);
      c.fill();
      c.fillStyle = '#5aa8d8';
      c.beginPath();
      c.ellipse(X(0.5), Y(0.5), S * 0.33, S * 0.25, 0, 0, 7);
      c.fill();
    });
    for (const [a, b] of [
      [0.32, 0.42],
      [0.62, 0.62],
      [0.4, 0.66],
    ])
      Ci(c, X(a), Y(b), S * 0.035, '#3fa860');
    const q = t * 0.4 + s,
      dx = X(0.5 + Math.cos(q) * 0.2),
      dy = Y(0.5 + Math.sin(q) * 0.13);
    Ci(c, dx, dy, S * 0.032, '#fff');
    Ci(c, dx + S * 0.025, dy - S * 0.012, S * 0.016, '#2f8a3f');
    for (let k = 0; k < 4; k++)
      add(X(0.78 + k * 0.03), Y(0.3 + k * 0.02), () =>
        seg(
          c,
          P(X(0.78 + k * 0.03), Y(0.3 + k * 0.02), 0),
          P(X(0.78 + k * 0.03), Y(0.3 + k * 0.02), S * 0.12),
          '#5f8a3a',
          lw
        )
      );
  } else if (v === 3) {
    Rc(c, X(0.06), Y(0.06), S * 0.88, S * 0.88, '#3f8a5f');
    Rc(c, X(0.16), Y(0.18), S * 0.68, S * 0.64, ['#4a7fc9', '#c96f4a', '#3fa860'][(hh(s, 5) * 3) | 0]);
    prim(c, X(0.5), Y(0.5), () => {
      c.strokeStyle = '#fff';
      c.lineWidth = lw;
      c.strokeRect(X(0.2), Y(0.22), S * 0.6, S * 0.56);
      c.beginPath();
      c.moveTo(X(0.5), Y(0.22));
      c.lineTo(X(0.5), Y(0.78));
      c.stroke();
    });
    const b = Math.sin(t * 2 + s);
    Ci(c, X(0.5 + b * 0.25), Y(0.4 + Math.cos(t * 2 + s) * 0.1), S * 0.018, '#e8f542');
    add(X(0.5), Y(0.5), () =>
      box3(c, X(0.12), Y(0.49), S * 0.76, S * 0.012, 0, S * 0.06, 'rgba(255,255,255,.85)', '#eee', 0)
    );
  } else if (v === 4) {
    const wc = HWALL[(hh(s, 6) * HWALL.length) | 0],
      rf = ROOF[(hh(s, 7) * ROOF.length) | 0];
    Rc(c, X(0.45), Y(0.66), S * 0.1, S * 0.3, '#e3dccb');
    add(X(0.47), Y(0.48), () => {
      box3(c, X(0.22), Y(0.3), S * 0.5, S * 0.36, 0, S * 0.2, wc, shade(wc, 0.15), 1);
      gable(c, X(0.22), Y(0.3), S * 0.5, S * 0.36, S * 0.2, S * 0.12, rf[0], rf[1], wc);
    });
    for (const a of [0.14, 0.82]) add(X(a), Y(0.8), () => treeAt(c, X(a), Y(0.8), S * 0.08));
  } else if (v === 5) {
    const posts = [];
    for (let k = 0; k <= 4; k++) {
      posts.push([0.5 + k * 0.1, 0.5], [0.5 + k * 0.1, 0.9], [0.5, 0.5 + k * 0.1], [0.9, 0.5 + k * 0.1]);
    }
    Rc(c, X(0.5), Y(0.5), S * 0.4, S * 0.4, '#b5c96a');
    add(X(0.7), Y(0.7), () => {
      for (const [a, b] of posts) seg(c, P(X(a), Y(b), 0), P(X(a), Y(b), S * 0.06), '#fff', lw);
      const q = t * 0.3 + s,
        hx = X(0.66 + Math.cos(q) * 0.1),
        hy = Y(0.7 + Math.sin(q) * 0.08);
      box3(c, hx, hy, S * 0.12, S * 0.05, S * 0.04, S * 0.05, '#8a5f3a', '#6b4a30', 0);
      box3(c, hx + S * 0.1, hy, S * 0.04, S * 0.04, S * 0.08, S * 0.05, '#8a5f3a', '#6b4a30', 0);
    });
    add(X(0.3), Y(0.3), () => {
      box3(c, X(0.1), Y(0.1), S * 0.36, S * 0.3, 0, S * 0.24, '#b8463a', '#8f342a', 1);
      gable(c, X(0.1), Y(0.1), S * 0.36, S * 0.3, S * 0.24, S * 0.14, '#5a4a42', '#463a33', '#b8463a');
    });
  } else if (v === 6) {
    Rc(c, X(0.12), Y(0.14), S * 0.76, S * 0.72, '#ecd9a4');
    add(X(0.35), Y(0.35), () => {
      box3(c, X(0.2), Y(0.22), S * 0.16, S * 0.16, 0, S * 0.22, '#3d8bfd', '#2f6fd0', 0);
      box3(c, X(0.2), Y(0.22), S * 0.16, S * 0.16, S * 0.22, S * 0.04, '#e5484d', '#c0392b', 0);
      seg(c, P(X(0.36), Y(0.3), S * 0.18), P(X(0.58), Y(0.3), 0), '#f5c518', Math.max(1.5, S * 0.04));
    });
    const sw = Math.sin(t * 3 + s) * 0.05;
    add(X(0.7), Y(0.65), () => {
      for (const a of [0.56, 0.84]) seg(c, P(X(a), Y(0.65), 0), P(X(a), Y(0.65), S * 0.2), '#555', lw);
      seg(c, P(X(0.56), Y(0.65), S * 0.2), P(X(0.84), Y(0.65), S * 0.2), '#555', lw);
      seg(c, P(X(0.7), Y(0.65), S * 0.2), P(X(0.7 + sw), Y(0.65 + sw), S * 0.06), '#555', lw * 0.7);
      zDot(c, X(0.7 + sw), Y(0.65 + sw), S * 0.06, S * 0.025, '#e5484d');
    });
    Ci(c, X(0.3), Y(0.72), S * 0.1, '#333');
    Ci(c, X(0.3), Y(0.72), S * 0.085, '#3fb85c');
  } else if (v === 7) {
    Rc(c, X(0.45), Y(0.08), S * 0.1, S * 0.84, '#e3dccb');
    Rc(c, X(0.08), Y(0.45), S * 0.84, S * 0.1, '#e3dccb');
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      Ci(
        c,
        X(0.5 + Math.cos(a) * 0.34),
        Y(0.5 + Math.sin(a) * 0.34),
        S * 0.035,
        ['#ff8fa3', '#f5c518', '#c38bff', '#fff'][k % 4]
      );
    }
    add(X(0.5), Y(0.5), () => {
      cyl(c, X(0.5), Y(0.5), S * 0.2, S * 0.03, '#d9c4a0');
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        seg(
          c,
          P(X(0.5 + Math.cos(a) * 0.17), Y(0.5 + Math.sin(a) * 0.17), S * 0.03),
          P(X(0.5 + Math.cos(a) * 0.17), Y(0.5 + Math.sin(a) * 0.17), S * 0.22),
          '#f2f2f2',
          lw * 1.4
        );
      }
      const pts = [];
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        pts.push(P(X(0.5 + Math.cos(a) * 0.24), Y(0.5 + Math.sin(a) * 0.24), S * 0.22));
      }
      const tp = P(X(0.5), Y(0.5), S * 0.36);
      scr(c, () => {
        poly(c, pts, '#7a5a4a');
        for (let k = 0; k < 8; k++) poly(c, [pts[k], pts[(k + 1) % 8], tp], k < 4 ? '#8f6a56' : '#6b4e40');
      });
    });
  } else if (v === 8) {
    Rc(c, X(0.08), Y(0.46), S * 0.84, S * 0.08, '#e3dccb');
    for (const [a, b] of [
      [0.1, 0.12],
      [0.55, 0.12],
      [0.1, 0.6],
      [0.55, 0.6],
    ]) {
      Rc(c, X(a), Y(b), S * 0.35, S * 0.3, '#5fae4a');
      for (let k = 0; k < 6; k++)
        Ci(
          c,
          X(a + 0.06 + (k % 3) * 0.11),
          Y(b + 0.08 + (k > 2 ? 0.14 : 0)),
          S * 0.04,
          ['#e5484d', '#ff8fa3', '#fff', '#c0392b'][(k + ((a * 10) | 0)) % 4]
        );
    }
    add(X(0.5), Y(0.5), () => {
      cyl(c, X(0.5), Y(0.5), S * 0.03, S * 0.12, '#d8d2c2');
      cyl(c, X(0.5), Y(0.5), S * 0.08, S * 0.02, '#d8d2c2', 0, S * 0.12);
    });
  } else if (v === 9) {
    Rc(c, X(0.08), Y(0.62), S * 0.84, S * 0.28, '#9b7653');
    for (let k = 0; k < 7; k++) Ci(c, X(0.14 + k * 0.12), Y(0.76), S * 0.04, '#3fa860');
    add(X(0.5), Y(0.35), () => {
      box3(
        c,
        X(0.16),
        Y(0.16),
        S * 0.66,
        S * 0.36,
        0,
        S * 0.18,
        'rgba(210,240,250,.65)',
        'rgba(160,210,235,.65)',
        0
      );
      gable(
        c,
        X(0.16),
        Y(0.16),
        S * 0.66,
        S * 0.36,
        S * 0.18,
        S * 0.1,
        'rgba(225,245,252,.8)',
        'rgba(190,228,245,.8)',
        '#bfe3f5'
      );
    });
  } else {
    const k = (hh(s, 8) * 3) | 0;
    add(X(0.5), Y(0.45), () => treeAt(c, X(0.5), Y(0.45), S * 0.17));
    if (k === 0) add(X(0.3), Y(0.75), () => zBench(c, X(0.3), Y(0.75), S));
    else if (k === 1) {
      Ci(c, X(0.3), Y(0.75), S * 0.12, '#333');
      Ci(c, X(0.3), Y(0.75), S * 0.1, '#3d8bfd');
    }
  }
}
/* swimming pools: lagoon, infinity, water slide, spa and cabana, lap pool, kidney with diving board, natural pond, fountain jets, L-shape with fire pit, pool party, rock grotto */
function bigPool(c, D, x0, y0, cw, cd, S, t, s) {
  const add = (px, py, fn) => (D ? D.add(px, py, fn) : fn()),
    v = (hh(s, 80) * 11) | 0,
    u = Math.min(cw, cd),
    m = u * 0.06,
    px = x0 + m,
    py = y0 + m,
    pw = cw - 2 * m,
    pd = cd - 2 * m,
    cx = px + pw / 2,
    cy = py + pd / 2;
  const wat = ['#47b3ea', '#3fc6e0', '#5ab8f0', '#2fa7d6', '#4fd1d9'][(hh(s, 81) * 5) | 0],
    deck = ['#e9e4da', '#d9c4a0', '#c9ccd1', '#b98a62', '#f2efe8'][(hh(s, 82) * 5) | 0],
    lw = Math.max(0.6, u * 0.012),
    RG = ['#ff6b4a', '#f5c518', '#ff8fa3', '#3fb85c', '#c38bff'];
  const shape = (col, fn) =>
      prim(c, cx, cy, () => {
        c.fillStyle = col;
        c.beginPath();
        fn();
        c.fill();
      }),
    ell = (ex, ey, rx, ry) => {
      c.moveTo(ex + rx, ey);
      c.ellipse(ex, ey, rx, ry, 0, 0, 7);
    };
  const wave = (x1, x2, yy) =>
    prim(c, x1, yy, () => {
      c.strokeStyle = 'rgba(255,255,255,.75)';
      c.lineWidth = 1;
      c.beginPath();
      for (let k = 0; k <= 8; k++) {
        const qx = x1 + ((x2 - x1) * k) / 8,
          qy = yy + Math.sin(t * 3 + k + s) * u * 0.015;
        k ? c.lineTo(qx, qy) : c.moveTo(qx, qy);
      }
      c.stroke();
    });
  const swim = (sx, sy, k) => {
    const q = t * 0.5 + k * 2 + s,
      qx = sx + Math.cos(q) * u * 0.05,
      qy = sy + Math.sin(q) * u * 0.03;
    Ci(c, qx, qy, u * 0.05, 'rgba(255,255,255,.35)');
    Ci(c, qx, qy, u * 0.022, '#f0c8a0');
  };
  const ring = (rx, ry, col) => {
    Ci(c, rx, ry, u * 0.045, col);
    Ci(c, rx, ry, u * 0.02, wat);
  };
  const lounger = (lx, ly, col) =>
    add(lx, ly, () => {
      box3(c, lx, ly, u * 0.07, u * 0.15, 0, u * 0.02, col, '#ddd', 0);
      box3(c, lx, ly, u * 0.07, u * 0.04, u * 0.02, u * 0.04, col, '#ddd', 0);
    });
  const umb = (ux, uy, col) => add(ux, uy, () => zUmb(c, ux, uy, u * 1.2, col, t));
  const palm = (tx, ty, h) =>
    add(tx, ty, () => {
      seg(c, P(tx, ty, 0), P(tx + u * 0.03, ty, h), '#8a5f3a', Math.max(1, u * 0.025));
      const q = P(tx + u * 0.03, ty, h);
      scr(c, () => {
        c.fillStyle = '#3fa860';
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + Math.sin(t + s) * 0.1;
          c.beginPath();
          c.ellipse(
            q[0] + Math.cos(a) * u * 0.07,
            q[1] + Math.sin(a) * u * 0.035,
            u * 0.07,
            u * 0.022,
            a,
            0,
            7
          );
          c.fill();
        }
      });
    });
  if (v === 0) {
    shape('#ecd9a4', () => ell(cx, cy, pw * 0.5, pd * 0.5));
    shape(wat, () => {
      ell(cx - pw * 0.12, cy, pw * 0.32, pd * 0.36);
      ell(cx + pw * 0.18, cy + pd * 0.06, pw * 0.26, pd * 0.3);
    });
    Ci(c, cx + pw * 0.1, cy - pd * 0.04, u * 0.08, '#ecd9a4');
    for (let k = 0; k < 5; k++)
      Ci(c, cx + pw * (-0.4 + k * 0.2), cy + pd * (k % 2 ? 0.4 : -0.4), u * 0.035, '#9aa3ab');
    swim(cx - pw * 0.2, cy + pd * 0.08, 0);
    wave(cx - pw * 0.38, cx - pw * 0.05, cy + pd * 0.2);
    palm(cx + pw * 0.1, cy - pd * 0.04, u * 0.38);
  } else if (v === 1) {
    Rc(c, px, py, pw, pd, deck);
    Rc(c, px, py + pd * 0.06, pw, pd * 0.5, wat);
    Rc(c, px, py + pd * 0.56, pw, pd * 0.04, '#2f8fd0');
    wave(px + pw * 0.1, px + pw * 0.9, py + pd * 0.3);
    swim(px + pw * 0.3, py + pd * 0.3, 1);
    for (let k = 0; k < 3; k++)
      lounger(px + pw * (0.1 + k * 0.2), py + pd * 0.68, ['#fff', '#f5c518', '#ff8fa3'][k]);
    umb(px + pw * 0.85, py + pd * 0.8, '#e5484d');
  } else if (v === 2) {
    RR(c, px, py, pw, pd, u * 0.06, deck);
    RR(c, px + pw * 0.06, py + pd * 0.08, pw * 0.7, pd * 0.62, u * 0.08, wat);
    swim(px + pw * 0.3, py + pd * 0.4, 2);
    ring(px + pw * (0.45 + Math.sin(t * 0.6 + s) * 0.12), py + pd * 0.25, RG[s % 5]);
    const tx = px + pw * 0.86,
      ty = py + pd * 0.8;
    add(tx, ty, () => {
      box3(c, tx - u * 0.06, ty - u * 0.06, u * 0.12, u * 0.12, 0, u * 0.26, '#f5c518', '#e0a800', 0);
      const a = P(tx, ty - u * 0.06, u * 0.26),
        b = P(px + pw * 0.55, py + pd * 0.5, 0),
        mm = P(px + pw * 0.95, py + pd * 0.3, u * 0.14);
      scr(c, () => {
        c.strokeStyle = '#e5484d';
        c.lineWidth = Math.max(2, u * 0.05);
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.quadraticCurveTo(mm[0], mm[1], b[0], b[1]);
        c.stroke();
        c.lineCap = 'butt';
      });
    });
  } else if (v === 3) {
    Rc(c, px, py, pw, pd, deck);
    Rc(c, px + pw * 0.06, py + pd * 0.08, pw * 0.56, pd * 0.5, wat);
    wave(px + pw * 0.1, px + pw * 0.58, py + pd * 0.3);
    const sx = px + pw * 0.8,
      sy = py + pd * 0.3;
    Ci(c, sx, sy, u * 0.13, '#d9d4c8');
    Ci(c, sx, sy, u * 0.1, '#8fe3f0');
    for (let k = 0; k < 5; k++) {
      const a = t * 4 + k * 1.3;
      Ci(c, sx + Math.cos(a) * u * 0.05, sy + Math.sin(a) * u * 0.04, u * 0.01, '#fff');
    }
    const bx = px + pw * 0.5,
      by = py + pd * 0.66,
      col = RG[(s + 2) % 5];
    add(bx + pw * 0.2, by + pd * 0.15, () => {
      for (const [a, b] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ])
        seg(
          c,
          P(bx + a * pw * 0.4, by + b * pd * 0.28, 0),
          P(bx + a * pw * 0.4, by + b * pd * 0.28, u * 0.18),
          '#fff',
          lw
        );
      box3(c, bx, by, pw * 0.4, pd * 0.28, u * 0.18, u * 0.03, '#fff', col, 0);
      box3(c, bx + pw * 0.05, by + pd * 0.05, pw * 0.12, pd * 0.18, 0, u * 0.03, '#f2f2f2', col, 0);
    });
  } else if (v === 4) {
    Rc(c, px, py, pw, pd, deck);
    Rc(c, px + pw * 0.04, py + pd * 0.25, pw * 0.92, pd * 0.42, wat);
    for (const q of [0.39, 0.53])
      for (let k = 0; k < 12; k++)
        Rc(
          c,
          px + pw * (0.05 + k * 0.075),
          py + pd * q,
          pw * 0.05,
          Math.max(0.6, u * 0.012),
          k % 2 ? '#fff' : '#e5484d'
        );
    const f = (t * 0.12 + hh(s, 83)) % 1,
      g = f < 0.5 ? f * 2 : 2 - f * 2;
    swim(px + pw * (0.1 + g * 0.8), py + pd * 0.32, 3);
    for (let k = 0; k < 3; k++) lounger(px + pw * (0.15 + k * 0.3), py + pd * 0.74, '#fff');
  } else if (v === 5) {
    shape(deck, () => ell(cx, cy, pw * 0.49, pd * 0.47));
    shape(wat, () => {
      ell(cx - pw * 0.15, cy, pw * 0.25, pd * 0.32);
      ell(cx + pw * 0.15, cy + pd * 0.06, pw * 0.2, pd * 0.26);
    });
    wave(cx - pw * 0.35, cx + pw * 0.25, cy);
    const fx = cx + Math.sin(t * 0.5 + s) * pw * 0.15,
      fy = cy + pd * 0.1;
    Ci(c, fx, fy, u * 0.045, '#ff8fa3');
    add(fx, fy, () => {
      seg(c, P(fx, fy, u * 0.01), P(fx + u * 0.03, fy, u * 0.08), '#ff8fa3', Math.max(1, u * 0.02));
      zDot(c, fx + u * 0.03, fy, u * 0.09, u * 0.02, '#ff8fa3');
    });
    add(cx + pw * 0.32, cy - pd * 0.3, () => {
      box3(c, cx + pw * 0.3, cy - pd * 0.42, u * 0.05, u * 0.2, u * 0.04, u * 0.015, '#fff', '#ddd', 0);
      box3(c, cx + pw * 0.3, cy - pd * 0.44, u * 0.05, u * 0.04, 0, u * 0.04, '#9aa3ab', '#7d868f', 0);
    });
  } else if (v === 6) {
    shape('#c9b58a', () => ell(cx, cy, pw * 0.48, pd * 0.46));
    shape('#5fb3a8', () => ell(cx, cy, pw * 0.4, pd * 0.36));
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      Ci(
        c,
        cx + Math.cos(a) * pw * 0.43,
        cy + Math.sin(a) * pd * 0.4,
        u * 0.04,
        k % 2 ? '#9aa3ab' : '#b8bec4'
      );
    }
    for (const [a, b] of [
      [-0.2, -0.1],
      [0.15, 0.12],
      [-0.05, 0.18],
    ]) {
      Ci(c, cx + pw * a, cy + pd * b, u * 0.04, '#3fa860');
      Ci(c, cx + pw * a, cy + pd * b, u * 0.012, '#ff8fa3');
    }
    Rc(c, cx + pw * 0.2, cy - pd * 0.08, pw * 0.3, u * 0.08, '#a0703f');
    swim(cx - pw * 0.1, cy, 4);
  } else if (v === 7) {
    Rc(c, px, py, pw, pd, deck);
    RR(c, px + pw * 0.08, py + pd * 0.1, pw * 0.84, pd * 0.6, u * 0.05, wat);
    swim(cx, py + pd * 0.4, 5);
    add(cx, py + pd * 0.4, () => {
      for (let k = 0; k < 4; k++) {
        const sx = px + pw * (0.15 + k * 0.23),
          a = P(sx, py + pd * 0.72, 0),
          b = P(sx + pw * 0.08, py + pd * 0.4, 0),
          mm = P(sx + pw * 0.04, py + pd * 0.56, u * (0.16 + Math.sin(t * 3 + k) * 0.03));
        scr(c, () => {
          c.strokeStyle = 'rgba(220,240,252,.95)';
          c.lineWidth = Math.max(1, u * 0.015);
          c.setLineDash([2, 2]);
          c.lineDashOffset = -t * 20;
          c.beginPath();
          c.moveTo(a[0], a[1]);
          c.quadraticCurveTo(mm[0], mm[1], b[0], b[1]);
          c.stroke();
          c.setLineDash([]);
        });
      }
    });
  } else if (v === 8) {
    Rc(c, px, py, pw, pd, deck);
    Rc(c, px + pw * 0.05, py + pd * 0.08, pw * 0.62, pd * 0.26, wat);
    Rc(c, px + pw * 0.05, py + pd * 0.08, pw * 0.22, pd * 0.62, wat);
    wave(px + pw * 0.3, px + pw * 0.62, py + pd * 0.2);
    swim(px + pw * 0.16, py + pd * 0.45, 6);
    const fx = px + pw * 0.68,
      fy = py + pd * 0.68;
    Ci(c, fx, fy, u * 0.09, '#8a8f96');
    Ci(c, fx, fy, u * 0.06, '#3a3a3a');
    for (let k = 0; k < 3; k++)
      Ci(
        c,
        fx + Math.sin(t * 9 + k * 2) * u * 0.015,
        fy + Math.cos(t * 7 + k) * u * 0.012,
        u * 0.025,
        k ? '#ffb347' : '#ff6b3d'
      );
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4;
      Ci(c, fx + Math.cos(a) * u * 0.18, fy + Math.sin(a) * u * 0.14, u * 0.035, '#a0703f');
    }
  } else if (v === 9) {
    RR(c, px, py, pw, pd, u * 0.05, deck);
    RR(c, px + pw * 0.06, py + pd * 0.1, pw * 0.88, pd * 0.62, u * 0.12, wat);
    for (let k = 0; k < 5; k++) {
      const a = t * 0.3 + k * 1.7 + s;
      ring(cx + Math.cos(a) * pw * 0.3, py + pd * (0.4 + Math.sin(a * 1.3) * 0.2), RG[k]);
    }
    swim(cx - pw * 0.2, py + pd * 0.3, 7);
    add(cx, py + pd * 0.98, () => {
      const tops = [
        [px, py + pd],
        [px + pw, py + pd],
        [px + pw, py],
      ].map(([a, b]) => {
        seg(c, P(a, b, 0), P(a, b, u * 0.3), '#6b4a30', lw);
        return P(a, b, u * 0.3);
      });
      scr(c, () => {
        for (let k = 0; k < 2; k++) {
          const A = tops[k],
            B = tops[k + 1];
          c.strokeStyle = '#444';
          c.lineWidth = 0.7;
          c.beginPath();
          c.moveTo(A[0], A[1]);
          c.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + u * 0.06, B[0], B[1]);
          c.stroke();
          for (let n = 1; n < 8; n++) {
            const f = n / 8,
              qx = A[0] + (B[0] - A[0]) * f,
              qy = A[1] + (B[1] - A[1]) * f + u * 0.06 * 4 * f * (1 - f) * 0.5;
            c.fillStyle = (((t * 2) | 0) + n) % 2 ? RG[n % 5] : '#fff6c0';
            c.beginPath();
            c.arc(qx, qy, Math.max(1, u * 0.015), 0, 7);
            c.fill();
          }
        }
      });
    });
  } else {
    shape(deck, () => ell(cx, cy, pw * 0.49, pd * 0.46));
    RR(c, px + pw * 0.12, py + pd * 0.3, pw * 0.76, pd * 0.52, u * 0.15, wat);
    wave(px + pw * 0.2, px + pw * 0.8, py + pd * 0.6);
    swim(cx + pw * 0.15, py + pd * 0.55, 8);
    add(px + pw * 0.3, py + pd * 0.2, () => {
      box3(c, px + pw * 0.1, py + pd * 0.06, pw * 0.45, pd * 0.24, 0, u * 0.12, '#8a8f96', '#6f747a', 0);
      box3(c, px + pw * 0.2, py + pd * 0.1, pw * 0.25, pd * 0.16, u * 0.12, u * 0.1, '#9aa0a6', '#7a7f85', 0);
      const a = P(px + pw * 0.32, py + pd * 0.26, u * 0.2),
        b = P(px + pw * 0.32, py + pd * 0.34, 0);
      scr(c, () => {
        c.strokeStyle = 'rgba(200,235,250,.95)';
        c.lineWidth = Math.max(2, u * 0.04);
        c.setLineDash([3, 2]);
        c.lineDashOffset = -t * 25;
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.lineTo(b[0], b[1]);
        c.stroke();
        c.setLineDash([]);
      });
    });
    palm(px + pw * 0.85, py + pd * 0.2, u * 0.35);
  }
}
