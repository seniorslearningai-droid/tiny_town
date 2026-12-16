/* mega blocks (20-30 squares): a perimeter apartment block, a cul-de-sac village, a mall with office towers, a retail park, a steelworks or a logistics hub */
/* the rare 5x6 and 6x6 lots: grand designs with far more going on than a single big block */
function grandBlock(c, a, x, y, W, H, S, t, z, dn, l) {
  const T0 = buildingTint;
  buildingTint = null;
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + H * f,
    pc = (k, A) => A[(hh(a, k) * A.length) | 0],
    m = Math.min(W, H),
    lw2 = Math.max(0.8, S * 0.015);
  const flat = (fx, fy, fw, fd, z0, col) => box3(c, X(fx), Y(fy), W * fw, H * fd, z0, S * 0.006, col, col, 0);
  /* a podium sorts by its corner furthest back in this view, so the towers standing on it are drawn after it whichever way the map is turned */
  const back = (fx, fy, fw, fd) => {
    let b = null,
      bd = Infinity;
    for (const u of [fx, fx + fw])
      for (const v of [fy, fy + fd]) {
        const d = GM[1] * X(u) + GM[3] * Y(v);
        if (d < bd) {
          bd = d;
          b = [X(u), Y(v)];
        }
      }
    return b;
  };
  const tree = (fx, fy, r = 0.13, tp) => D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * r, tp));
  const pot = (fx, fy, z0, r = 0.05) =>
    D.add(X(fx), Y(fy) + 0.01, () => {
      cyl(c, X(fx), Y(fy), S * r * 0.7, S * 0.04, '#a7896b', 0, z0);
      cyl(c, X(fx), Y(fy), S * r, S * 0.06, '#4f9a3f', 1, z0 + S * 0.04);
    });
  const court = (fx, fy, fw, fd, z0, col) => {
    flat(fx, fy, fw, fd, z0, col);
    if (showCloseDetail()) return terraceCourt(c, X(fx), Y(fy), W * fw, H * fd, z0 + S * 0.01);
    const a1 = P(X(fx + fw * 0.08), Y(fy + fd * 0.5), z0 + S * 0.01),
      a2 = P(X(fx + fw * 0.92), Y(fy + fd * 0.5), z0 + S * 0.01);
    scr(c, () => {
      c.strokeStyle = '#fff';
      c.lineWidth = lw2;
      c.beginPath();
      c.moveTo(a1[0], a1[1]);
      c.lineTo(a2[0], a2[1]);
      c.stroke();
    });
  };
  const tower = (fx, fy, fw, fd, h, body, glass, crown, steps) =>
    D.add(X(fx + fw / 2), Y(fy + fd / 2), () => {
      let z0 = 0,
        ix = 0,
        iy = 0,
        ww = fw,
        dd = fd;
      const seg = h / steps;
      for (let k = 0; k < steps; k++) {
        const hk = k === steps - 1 ? h - z0 : seg;
        box3(c, X(fx + ix), Y(fy + iy), W * ww, H * dd, z0, hk, body, glass, 0);
        owins(c, X(fx + ix), Y(fy + iy), W * ww, H * dd, z0, hk, 1, shade(glass, -0.22));
        z0 += hk;
        if (k < steps - 1) {
          box3(c, X(fx + ix), Y(fy + iy), W * ww, H * dd, z0, S * 0.02, '#f2f2f2', '#d8d8d8', 0);
          ix += fw * 0.09;
          iy += fd * 0.09;
          ww -= fw * 0.18;
          dd -= fd * 0.18;
        }
      }
      box3(
        c,
        X(fx + ix) + W * ww * 0.2,
        Y(fy + iy) + H * dd * 0.2,
        W * ww * 0.6,
        H * dd * 0.6,
        z0,
        S * 0.12,
        crown,
        shade(crown, -0.15),
        0
      );
      return z0;
    });
  const NG = NIGHT;
  if (z === 1 && dn) {
    /* residential estate: shops along a podium, three stepped towers with a sky bridge, a roof deck with pool, court and gardens */
    const br = pc(301, ['#c9785a', '#d9b48f', '#e3d6c4', '#b9a0c9', '#a8c49a', '#e8c39e']),
      gl = pc(302, TGLASS),
      ac = pc(303, IACC),
      hp = S * 0.32,
      h1 = tallK(S * (2.6 + l * 0.5) * LVH(a), S);
    lotSurface(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, '#d9d4c8');
    lotSurface(c, X(0.04), Y(0.86), W * 0.92, H * 0.1, '#cfc6b2');
    for (let q = 0; q < 7; q++) tree(0.08 + q * 0.14, 0.93, 0.1);
    for (let q = 0; q < 6; q++) {
      const fx = 0.15 + q * 0.14;
      D.add(X(fx), Y(0.965), () => uLamp(c, X(fx), Y(0.965), S, t));
    }
    for (let q = 0; q < 8; q++) {
      const sp = 0.015 + hh(a + q, 750) * 0.02,
        u = (((t * sp * (q % 2 ? 1 : -1) + hh(a + q, 751)) % 1) + 1) % 1;
      D.add(X(0.05 + 0.9 * u), Y(0.885), () => {
        const b = P(X(0.05 + 0.9 * u), Y(0.885), 0),
          col = ['#e5484d', '#3d8bfd', '#f5c518', '#7a5cd6', '#3fb85c', '#2b2f36'][(a + q) % 6];
        scr(c, () => {
          c.fillStyle = 'rgba(0,0,0,.18)';
          c.beginPath();
          c.ellipse(b[0], b[1], S * 0.03, S * 0.015, 0, 0, 7);
          c.fill();
          c.fillStyle = col;
          c.fillRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.04, S * 0.08);
          c.fillStyle = '#e8b88a';
          c.beginPath();
          c.arc(b[0], b[1] - S * 0.12, S * 0.022, 0, 7);
          c.fill();
        });
      });
    }
    for (let q = 0; q < 3; q++) {
      const fx = 0.7 + q * 0.08;
      D.add(X(fx), Y(0.9), () => {
        cyl(c, X(fx), Y(0.9), S * 0.04, S * 0.05, '#ffffff');
        zUmb(c, X(fx), Y(0.9), S * 0.4, pc(370 + q, IACC), t);
      });
    }
    D.add(X(0.5), Y(0.92), () => {
      cyl(c, X(0.5), Y(0.92), S * 0.16, S * 0.05, '#cfd6dc');
      cyl(c, X(0.5), Y(0.92), S * 0.11, S * 0.02, '#64b8ec', 0, S * 0.05);
    });
    D.add(...back(0.05, 0.05, 0.9, 0.8), () => {
      box3(c, X(0.05), Y(0.05), W * 0.9, H * 0.8, 0, hp, '#b9b2a6', br, 1);
      owins(c, X(0.05), Y(0.05), W * 0.9, H * 0.8, 0, hp * 0.7, 0, '#bfe0f5');
      faceDo(c, X(0.05), Y(0.05), W * 0.9, H * 0.8, () => {
        for (let q = 0; q < 6; q++) {
          const sx = X(0.08 + q * 0.145),
            sw = W * 0.11,
            ac2 = pc(360 + q, IACC);
          c.fillStyle = ac2;
          c.fillRect(sx, Y(0.85) - hp * 0.78, sw, hp * 0.14);
          c.fillStyle = '#ffffff';
          c.fillRect(sx + sw * 0.15, Y(0.85) - hp * 0.73, sw * 0.7, hp * 0.04);
          c.fillStyle = 'rgba(255,233,168,.9)';
          c.fillRect(sx + sw * 0.05, Y(0.85) - hp * 0.5, sw * 0.9, hp * 0.45);
          c.fillStyle = '#2b3a4a';
          c.fillRect(sx + sw * 0.4, Y(0.85) - hp * 0.42, sw * 0.2, hp * 0.42);
          for (let k = 0; k < 6; k++) {
            c.fillStyle = k % 2 ? '#ffffff' : ac2;
            c.fillRect(sx + (sw * k) / 6, Y(0.85) - hp * 0.6, sw / 6, hp * 0.1);
          }
        }
      });
      const close = showCloseDetail();
      if (close) surfaceFinish(c, X(0.05), Y(0.05), W * 0.9, H * 0.8, hp, 'stone');
      flat(0.4, 0.5, 0.3, 0.3, hp, '#7fcf5f');
      if (close) {
        surfaceFinish(c, X(0.4), Y(0.5), W * 0.3, H * 0.3, hp + S * 0.006, 'grass');
        terracePool(c, X(0.44), Y(0.55), W * 0.14, H * 0.18, hp + S * 0.012, t);
      } else flat(0.44, 0.55, 0.14, 0.18, hp + S * 0.004, '#47b3ea');
      court(0.62, 0.55, 0.2, 0.24, hp, '#4f9a5f');
      flat(0.08, 0.6, 0.28, 0.2, hp, '#c9a27a');
      if (close) surfaceFinish(c, X(0.08), Y(0.6), W * 0.28, H * 0.2, hp + S * 0.006, 'wood');
      flat(0.41, 0.12, 0.18, 0.3, hp, '#7fcf5f');
      if (close) surfaceFinish(c, X(0.41), Y(0.12), W * 0.18, H * 0.3, hp + S * 0.006, 'grass');
      flat(0.48, 0.12, 0.04, 0.3, hp + S * 0.003, '#e9e4da');
      for (const [fx, fy] of [
        [0.44, 0.17],
        [0.56, 0.22],
        [0.44, 0.3],
        [0.56, 0.36],
        [0.45, 0.4],
      ]) {
        cyl(c, X(fx), Y(fy), S * 0.085, S * 0.03, '#4f9a3f', 1, hp);
        sdot(c, P(X(fx), Y(fy), hp + S * 0.07), Math.max(2, S * 0.07), '#5fae4a');
        sdot(c, P(X(fx) - S * 0.02, Y(fy), hp + S * 0.09), Math.max(1.5, S * 0.045), '#7fcf5f');
      }
      flat(0.64, 0.35, 0.28, 0.12, hp, '#8a6a4a');
      if (close) terracePlanting(c, X(0.64), Y(0.35), W * 0.28, H * 0.12, hp);
      else
        for (let q = 0; q < 4; q++)
          for (let r = 0; r < 6; r++)
            sdot(
              c,
              P(X(0.66 + r * 0.045), Y(0.37 + q * 0.025), hp + S * 0.02),
              Math.max(1, S * 0.02),
              ['#4fae3a', '#e5484d', '#f5c518', '#8ad06a'][q]
            );
      for (let q = 0; q < 4; q++) {
        const lx = X(0.45 + q * 0.035);
        box3(c, lx, Y(0.75), W * 0.025, H * 0.05, hp, S * 0.02, '#ffffff', '#d6d6d6', 0);
        if (close)
          box3(
            c,
            lx,
            Y(0.755),
            W * 0.025,
            H * 0.015,
            hp + S * 0.02,
            S * 0.02,
            q % 2 ? '#ef937a' : '#45a6aa',
            '#ebdfd0',
            0
          );
      }
      for (let q = 0; q < 3; q++) {
        const u = (t * 0.04 + q / 3) % 1;
        sdot(
          c,
          P(X(0.46) + W * 0.1 * u, Y(0.6 + q * 0.04), hp + S * 0.01),
          Math.max(1, S * 0.025),
          '#e8b88a'
        );
      }
      for (const [fx, fy] of [
        [0.1, 0.62],
        [0.32, 0.62],
        [0.1, 0.78],
        [0.32, 0.78],
      ])
        seg(c, P(X(fx), Y(fy), hp), P(X(fx), Y(fy), hp + S * 0.22), '#8a5a3c', Math.max(1, S * 0.02));
      for (let q = 0; q < 6; q++)
        seg(
          c,
          P(X(0.1), Y(0.62 + q * 0.032), hp + S * 0.22),
          P(X(0.32), Y(0.62 + q * 0.032), hp + S * 0.22),
          '#a0703f',
          Math.max(1, S * 0.02)
        );
      box3(c, X(0.18), Y(0.68), W * 0.06, H * 0.04, hp, S * 0.06, '#3a3f4a', '#2b2f36', 0);
      for (let q = 0; q < 3; q++) {
        const pp = P(X(0.2), Y(0.69), hp + S * 0.1 + ((t * 0.6 + q / 3) % 1) * S * 0.3);
        c.globalAlpha = 0.4;
        sdot(c, pp, Math.max(1, S * 0.03), '#dddddd');
        c.globalAlpha = 1;
      }
      box3(c, X(0.13), Y(0.74), W * 0.12, H * 0.04, hp, S * 0.04, '#a0703f', '#7d5530', 0);
      for (let q = 0; q < 4; q++)
        sdot(
          c,
          P(X(0.14 + q * 0.03), Y(0.73), hp + S * 0.08),
          Math.max(1, S * 0.025),
          ['#3d8bfd', '#e5484d', '#3fb85c', '#f5c518'][q]
        );
      for (let q = 0; q < 3; q++) {
        const an = t * 0.8 + q * 2;
        sdot(
          c,
          P(X(0.72) + Math.cos(an) * W * 0.06, Y(0.67) + Math.sin(an) * H * 0.07, hp + S * 0.04),
          Math.max(1, S * 0.025),
          ['#ffffff', '#e5484d', '#3d8bfd'][q]
        );
      }
    });
    for (const [fx, fy] of [
      [0.42, 0.52],
      [0.6, 0.52],
      [0.42, 0.8],
      [0.1, 0.62],
      [0.34, 0.62],
      [0.1, 0.78],
    ])
      pot(fx, fy, hp);
    for (const [k, fx, fy, hk] of [
      [0, 0.07, 0.07, 1],
      [1, 0.62, 0.07, 0.82],
      [2, 0.07, 0.32, 0.68],
    ])
      D.add(X(fx + 0.15), Y(fy + 0.12), () => {
        const top = (() => {
          let z0 = hp;
          const hh3 = (h1 - hp) * hk,
            n = 3,
            sg = hh3 / n;
          let ix = 0,
            ww = 0.3,
            dd = 0.24;
          for (let q = 0; q < n; q++) {
            box3(c, X(fx + ix), Y(fy + ix), W * ww, H * dd, z0, sg, '#eeeae2', br, 0);
            owins(c, X(fx + ix), Y(fy + ix), W * ww, H * dd, z0, sg, 1, '#bfe0f5');
            faceDo(c, X(fx + ix), Y(fy + ix), W * ww, H * dd, () => {
              const bx0 = X(fx + ix),
                bw0 = W * ww,
                by0 = Y(fy + ix) + H * dd - z0;
              c.fillStyle = 'rgba(255,255,255,.55)';
              for (let r = 1; r < 6; r++) c.fillRect(bx0, by0 - (sg * r) / 6, bw0, Math.max(1, S * 0.012));
              const nb = Math.max(2, Math.round(bw0 / (S * 0.16)));
              for (let r = 0; r < 6; r++)
                for (let b = 0; b < nb; b++) {
                  if ((r + b + k) % 2) continue;
                  const px = bx0 + (bw0 * (b + 0.15)) / nb,
                    pw = (bw0 * 0.7) / nb,
                    py = by0 - (sg * r) / 6;
                  c.fillStyle = 'rgba(190,230,250,.65)';
                  c.fillRect(px, py - sg * 0.06, pw, sg * 0.06);
                  c.fillStyle = '#ffffff';
                  c.fillRect(px, py - sg * 0.065, pw, Math.max(0.6, S * 0.008));
                  if (hh(a + k * 7 + q, r * 9 + b) < 0.25) {
                    c.fillStyle = '#4fae3a';
                    c.beginPath();
                    c.arc(px + pw * 0.2, py - sg * 0.07, Math.max(0.8, S * 0.02), 0, 7);
                    c.fill();
                  }
                }
              c.fillStyle = ac;
              c.fillRect(bx0, by0 - sg, Math.max(1.5, S * 0.035), sg);
              c.fillStyle = 'rgba(255,233,168,.75)';
              for (let r = 0; r < 6; r++)
                for (let b = 0; b < nb * 2; b++)
                  if (hh(a + k + q * 3, b * 13 + r) < 0.12)
                    c.fillRect(
                      bx0 + (bw0 * (b + 0.3)) / (nb * 2),
                      by0 - (sg * (r + 0.75)) / 6,
                      (bw0 * 0.35) / (nb * 2),
                      sg * 0.08
                    );
            });
            z0 += sg;
            if (q < n - 1) {
              for (let r = 0; r < 3; r++)
                cyl(
                  c,
                  X(fx + ix + ww * (0.25 + r * 0.25)),
                  Y(fy + ix + dd * 0.5),
                  S * 0.05,
                  S * 0.05,
                  '#4f9a3f',
                  1,
                  z0
                );
              ix += 0.025;
              ww -= 0.05;
              dd -= 0.05;
            }
          }
          box3(
            c,
            X(fx + ix) + W * ww * 0.25,
            Y(fy + ix) + H * dd * 0.25,
            W * ww * 0.5,
            H * dd * 0.5,
            z0,
            S * 0.1,
            ac,
            shade(ac, -0.2),
            0
          );
          for (let r = 0; r < 4; r++)
            cyl(
              c,
              X(fx + ix + ww * (0.12 + r * 0.25)),
              Y(fy + ix + dd * 0.85),
              S * 0.04,
              S * 0.04,
              '#4f9a3f',
              1,
              z0
            );
          cyl(c, X(fx + ix + ww * 0.85), Y(fy + ix + dd * 0.2), S * 0.06, S * 0.12, '#c9ced3', 0, z0);
          {
            const mp = [X(fx + ix + ww * 0.15), Y(fy + ix + dd * 0.2)];
            seg(
              c,
              P(mp[0], mp[1], z0),
              P(mp[0], mp[1], z0 + S * (0.3 + 0.15 * k)),
              '#9aa3ab',
              Math.max(0.8, S * 0.015)
            );
            if (((t * 1.3) | 0) % 2)
              sdot(c, P(mp[0], mp[1], z0 + S * (0.32 + 0.15 * k)), Math.max(1, S * 0.025), '#ff3b30');
          }
          return z0;
        })();
        if (k === 0) {
          const b1 = P(X(fx + 0.3), Y(fy + 0.1), top * 0.6),
            b2 = P(X(0.62), Y(0.17), top * 0.6);
        }
      });
    D.add(X(0.5), Y(0.19), () =>
      box3(
        c,
        X(0.37),
        Y(0.15),
        W * 0.25,
        H * 0.06,
        (h1 - hp) * 0.55 + hp,
        S * 0.12,
        '#dfe6ec',
        'rgba(170,215,240,.9)',
        0
      )
    );
  } else if (z === 1) {
    /* country estate: a manor with wings, a gravel drive, formal garden, hedge maze, orchard, tennis court, pond with boathouse and stables */
    const wl = pc(305, ['#f3ead8', '#e8dcc8', '#dfe7ef', '#d9c3a5', '#f2e2e2']),
      rf = pc(306, ROOF);
    lotSurface(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, '#7fcf5f');
    yardFence(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, S, 7, X(0.44), X(0.56));
    Rc(c, X(0.46), Y(0.6), W * 0.08, H * 0.38, '#e3d8bf');
    Rc(c, X(0.32), Y(0.52), W * 0.36, H * 0.1, '#e3d8bf');
    Ci(c, X(0.5), Y(0.68), m * 0.07, '#7fcf5f');
    D.add(X(0.5), Y(0.68), () => {
      cyl(c, X(0.5), Y(0.68), S * 0.12, S * 0.06, '#cfd6dc');
      cyl(c, X(0.5), Y(0.68), S * 0.04, S * 0.2, '#e8eef2', 0, S * 0.06);
    });
    D.add(X(0.5), Y(0.4), () => {
      house(c, X(0.36), Y(0.32), W * 0.28, H * 0.18, S * 0.42, wl, rf[0], rf[1]);
      owins(c, X(0.36), Y(0.32), W * 0.28, H * 0.18, 0, S * 0.4, 1, '#bfe0f5');
      for (let q = 0; q < 4; q++) cyl(c, X(0.39 + q * 0.073), Y(0.505), S * 0.025, S * 0.3, '#fbfbf6');
    });
    for (const fx of [0.2, 0.64])
      D.add(X(fx + 0.08), Y(0.4), () => {
        house(c, X(fx), Y(0.35), W * 0.16, H * 0.14, S * 0.3, wl, rf[0], rf[1]);
        owins(c, X(fx), Y(0.35), W * 0.16, H * 0.14, 0, S * 0.28, 1, '#bfe0f5');
      });
    Rc(c, X(0.08), Y(0.62), W * 0.3, H * 0.28, '#5c9e46');
    for (let q = 0; q < 3; q++)
      for (let r = 0; r < 2; r++) {
        RR(c, X(0.1 + q * 0.095), Y(0.65 + r * 0.12), W * 0.08, H * 0.09, S * 0.02, '#3f7f35');
        Rc(
          c,
          X(0.115 + q * 0.095),
          Y(0.675 + r * 0.12),
          W * 0.05,
          H * 0.04,
          ['#ff8fa3', '#c38bff', '#f5c518', '#ffffff'][(q + r) % 4]
        );
      }
    {
      const mx = 0.66,
        my = 0.62,
        n = 6;
      Rc(c, X(mx), Y(my), W * 0.28, H * 0.28, '#8fd16a');
      c.fillStyle = '#2f6f2c';
      for (let q = 0; q <= n; q++) {
        if (q !== 3)
          Rc(
            c,
            X(mx + (q * 0.28) / n),
            Y(my),
            Math.max(1, S * 0.04),
            H * 0.28 * (q % 2 ? 0.8 : 1),
            '#2f6f2c'
          );
        Rc(c, X(mx), Y(my + (q * 0.28) / n), W * 0.28 * (q % 2 ? 0.7 : 1), Math.max(1, S * 0.04), '#2f6f2c');
      }
    }
    for (let q = 0; q < 5; q++) for (let r = 0; r < 3; r++) tree(0.06 + q * 0.06, 0.07 + r * 0.07, 0.07, 1);
    court(0.62, 0.05, 0.18, 0.12, 0, '#c7743f');
    Ci(c, X(0.88), Y(0.18), m * 0.08, '#64b8ec');
    D.add(X(0.9), Y(0.08), () => {
      house(c, X(0.84), Y(0.04), W * 0.1, H * 0.06, S * 0.14, '#a7896b', '#6d4c33', '#56391f');
    });
    D.add(X(0.3), Y(0.13), () => {
      house(c, X(0.38), Y(0.06), W * 0.18, H * 0.1, S * 0.2, '#b8643f', '#5d4c3e', '#493b30');
      for (let q = 0; q < 3; q++)
        sdot(
          c,
          P(X(0.4 + q * 0.05), Y(0.22), S * 0.05),
          Math.max(1.5, S * 0.04),
          ['#6d4c33', '#3a2c22', '#c7a27a'][q]
        );
    });
    for (const [fx, fy] of [
      [0.12, 0.45],
      [0.88, 0.45],
      [0.1, 0.95],
      [0.9, 0.95],
      [0.3, 0.95],
      [0.7, 0.95],
    ])
      tree(fx, fy, 0.12);
    D.add(X(0.6), Y(0.8), () => miniCar(c, X(0.56), Y(0.56), S * 0.18, S * 0.1, pc(360, CARC), 0));
  } else if (z === 2 && dn) {
    /* downtown complex: a glass podium, a spire tower, a stepped tower and a twin with a sky bridge, a plaza with fountain and a video wall */
    const gl = pc(302, TGLASS),
      gl2 = pc(307, TGLASS),
      ac = pc(303, IACC),
      hp = S * (0.4 + l * 0.05),
      ht = tallK(S * (3.2 + l * 0.6) * LVH(a), S);
    lotSurface(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, '#e4e1da');
    for (let q = 0; q < 10; q++) Rc(c, X(0.04 + q * 0.095), Y(0.62), W * 0.04, H * 0.34, '#d6d0c4');
    D.add(X(0.5), Y(0.78), () => {
      cyl(c, X(0.5), Y(0.8), S * 0.3, S * 0.06, '#cfd6dc');
      cyl(c, X(0.5), Y(0.8), S * 0.24, S * 0.02, '#64b8ec', 0, S * 0.06);
      for (let q = 0; q < 5; q++) {
        const ph = t * 3 + q * 1.3,
          hz = S * (0.15 + 0.12 * Math.abs(Math.sin(ph)));
        sdot(
          c,
          P(X(0.5) + Math.cos(q * 1.26) * S * 0.12, Y(0.8) + Math.sin(q * 1.26) * S * 0.12, hz),
          Math.max(1, S * 0.03),
          'rgba(220,240,255,.9)'
        );
      }
    });
    for (let q = 0; q < 6; q++) {
      tree(0.08 + q * 0.17, 0.66, 0.11);
      tree(0.12 + q * 0.16, 0.94, 0.1);
    }
    for (let q = 0; q < 4; q++)
      D.add(X(0.15 + q * 0.22), Y(0.86), () =>
        zUmb(c, X(0.15 + q * 0.22), Y(0.86), S * 0.9, pc(350 + q, IACC), t)
      );
    D.add(...back(0.05, 0.05, 0.9, 0.52), () => {
      box3(c, X(0.05), Y(0.05), W * 0.9, H * 0.52, 0, hp, '#9aa0a8', gl, 1);
      owins(c, X(0.05), Y(0.05), W * 0.9, H * 0.52, 0, hp, 0, shade(gl, -0.25));
      faceDo(c, X(0.05), Y(0.05), W * 0.9, H * 0.52, () => {
        c.fillStyle = ac;
        c.fillRect(X(0.07), Y(0.57) - hp * 0.95, W * 0.86, hp * 0.1);
      });
    });
    tower(0.08, 0.08, 0.24, 0.24, ht, '#dfe6ec', gl, ac, 1);
    D.add(X(0.2), Y(0.2) + 0.5, () => {
      const p1 = P(X(0.2), Y(0.2), ht + S * 0.12),
        p2 = P(X(0.2), Y(0.2), ht + S * 0.9);
      scr(c, () => {
        c.strokeStyle = '#c9d1d8';
        c.lineWidth = Math.max(1.5, S * 0.05);
        c.beginPath();
        c.moveTo(p1[0], p1[1]);
        c.lineTo(p2[0], p2[1]);
        c.stroke();
        c.fillStyle = ((t * 2) | 0) % 2 ? '#ff4d4d' : '#7a1f1f';
        c.beginPath();
        c.arc(p2[0], p2[1], Math.max(1.5, S * 0.04), 0, 7);
        c.fill();
      });
    });
    tower(0.38, 0.1, 0.26, 0.22, ht * 0.78, '#eef1f4', gl2, '#f2f2f2', 4);
    tower(0.7, 0.08, 0.12, 0.2, ht * 0.62, '#e3d6c4', gl, ac, 1);
    tower(0.7, 0.33, 0.12, 0.2, ht * 0.62, '#e3d6c4', gl, ac, 1);
    D.add(X(0.76), Y(0.3), () =>
      box3(c, X(0.73), Y(0.28), W * 0.06, H * 0.05, ht * 0.45, S * 0.14, '#dfe6ec', 'rgba(170,215,240,.9)', 0)
    );
    D.add(X(0.66), Y(0.66), () => {
      const hz = hp + S * 0.15,
        p = [
          P(X(0.86), Y(0.6), hz),
          P(X(0.86), Y(0.6), hz + S * 0.7),
          P(X(0.92), Y(0.6), hz + S * 0.7),
          P(X(0.92), Y(0.6), hz),
        ];
      scr(c, () => {
        const g = c.createLinearGradient(p[0][0], p[1][1], p[2][0], p[0][1]);
        const hu = (t * 40) % 360;
        g.addColorStop(0, 'hsl(' + hu + ',80%,55%)');
        g.addColorStop(1, 'hsl(' + ((hu + 120) % 360) + ',80%,55%)');
        c.fillStyle = g;
        c.beginPath();
        p.forEach((q, k) => (k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
        c.closePath();
        c.fill();
        c.strokeStyle = '#222';
        c.lineWidth = lw2;
        c.stroke();
      });
    });
    D.add(X(0.95), Y(0.95), () => {
      for (let q = 0; q < 4; q++)
        miniCar(c, X(0.1 + q * 0.08), Y(0.585), S * 0.16, S * 0.1, pc(370 + q, CARC), 0);
    });
  } else if (z === 2) {
    /* lifestyle centre: shop rows with awnings along a tree-lined walk, a cinema with a lit marquee, a carousel, a fountain and a parking deck */
    const ac = pc(303, IACC);
    lotSurface(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, '#e8e2d4');
    Rc(c, X(0.44), Y(0.04), W * 0.12, H * 0.92, '#d9cdb4');
    Rc(c, X(0.04), Y(0.44), W * 0.6, H * 0.12, '#d9cdb4');
    const shop = (fx, fy, fw, fd, k) => {
      const col = pc(500 + k, IWALL),
        aw = pc(520 + k, IACC),
        hs = S * (0.38 + hh(a, 540 + k) * 0.18);
      D.add(X(fx + fw / 2), Y(fy + fd / 2), () => {
        box3(c, X(fx), Y(fy), W * fw, H * fd, 0, hs, '#d8d2c4', col, 1);
        owins(c, X(fx), Y(fy), W * fw, H * fd, hs * 0.45, hs * 0.45, 0, '#bfe0f5');
        faceDo(c, X(fx), Y(fy), W * fw, H * fd, () => {
          const by = Y(fy) + H * fd;
          c.fillStyle = '#bfe0f5';
          c.fillRect(X(fx) + W * fw * 0.08, by - hs * 0.38, W * fw * 0.84, hs * 0.34);
          for (let q = 0; q < 6; q++) {
            c.fillStyle = q % 2 ? '#fff' : aw;
            c.fillRect(X(fx) + W * fw * (0.05 + q * 0.15), by - hs * 0.5, W * fw * 0.15, hs * 0.12);
          }
          c.fillStyle = aw;
          c.fillRect(X(fx) + W * fw * 0.25, by - hs * 0.95, W * fw * 0.5, hs * 0.14);
        });
      });
    };
    let k = 0;
    for (const [fx, fy, fw, fd] of [
      [0.05, 0.05, 0.17, 0.15],
      [0.24, 0.05, 0.17, 0.15],
      [0.05, 0.24, 0.17, 0.17],
      [0.24, 0.24, 0.17, 0.17],
      [0.05, 0.6, 0.17, 0.15],
      [0.24, 0.6, 0.17, 0.15],
      [0.59, 0.05, 0.16, 0.15],
    ])
      shop(fx, fy, fw, fd, k++);
    D.add(X(0.88), Y(0.2), () => {
      const hc = S * 0.7;
      box3(c, X(0.78), Y(0.05), W * 0.18, H * 0.34, 0, hc, '#3a3348', '#4b4160', 1);
      faceDo(c, X(0.78), Y(0.05), W * 0.18, H * 0.34, () => {
        const by = Y(0.39);
        c.fillStyle = '#f5c518';
        c.fillRect(X(0.79), by - hc * 0.6, W * 0.16, hc * 0.14);
        for (let q = 0; q < 9; q++) {
          c.fillStyle = (((t * 5) | 0) + q) % 2 ? '#fff6c0' : '#a8892a';
          c.fillRect(
            X(0.795) + q * W * 0.017,
            by - hc * 0.64,
            Math.max(1, S * 0.025),
            Math.max(1, S * 0.025)
          );
        }
        c.fillStyle = '#2b2b33';
        c.fillRect(X(0.84), by - hc * 0.3, W * 0.06, hc * 0.3);
      });
    });
    D.add(X(0.5), Y(0.5), () => {
      cyl(c, X(0.5), Y(0.5), S * 0.22, S * 0.05, '#cfd6dc');
      cyl(c, X(0.5), Y(0.5), S * 0.16, S * 0.02, '#64b8ec', 0, S * 0.05);
      cyl(c, X(0.5), Y(0.5), S * 0.04, S * 0.22, '#e8eef2', 0, S * 0.05);
    });
    D.add(X(0.27), Y(0.88), () => {
      const cx = X(0.27),
        cy = Y(0.88);
      cyl(c, cx, cy, S * 0.26, S * 0.06, '#f2e6c9');
      for (let q = 0; q < 8; q++) {
        const an = t * 1.2 + q * 0.785,
          p = P(cx + Math.cos(an) * S * 0.19, cy + Math.sin(an) * S * 0.19, S * 0.12);
        sdot(c, p, Math.max(1.2, S * 0.035), ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c'][q % 4]);
      }
      cyl(c, cx, cy, S * 0.04, S * 0.28, '#d4a017', 0, S * 0.06);
      cyl(c, cx, cy, S * 0.28, S * 0.08, '#e5484d', 1, S * 0.34);
    });
    D.add(X(0.8), Y(0.78), () => {
      const hz = S * 0.16;
      for (let q = 0; q < 3; q++) {
        box3(c, X(0.6), Y(0.6), W * 0.36, H * 0.36, q * hz, hz * 0.25, '#c9c3b8', '#a9a39a', 0);
        box3(c, X(0.6), Y(0.6), W * 0.36, H * 0.36, q * hz + hz * 0.25, hz * 0.75, '#8d9096', '#9aa0a8', 0);
      }
      box3(c, X(0.6), Y(0.6), W * 0.36, H * 0.36, hz * 3, S * 0.02, '#9aa0a8', '#8d9096', 0);
      for (let q = 0; q < 5; q++)
        for (let r = 0; r < 3; r++)
          if (hh(a, 560 + q + r * 7) < 0.65)
            box3(
              c,
              X(0.63 + q * 0.065),
              Y(0.63 + r * 0.1),
              W * 0.03,
              H * 0.045,
              hz * 3 + S * 0.02,
              S * 0.04,
              pc(580 + q + r, CARC),
              shade(pc(580 + q + r, CARC), -0.2),
              0
            );
    });
    for (const [fx, fy] of [
      [0.42, 0.1],
      [0.58, 0.1],
      [0.42, 0.3],
      [0.58, 0.3],
      [0.1, 0.5],
      [0.3, 0.5],
      [0.42, 0.7],
      [0.58, 0.7],
      [0.42, 0.9],
    ])
      tree(fx, fy, 0.1);
    for (let q = 0; q < 3; q++)
      D.add(X(0.12 + q * 0.12), Y(0.53), () =>
        zUmb(c, X(0.12 + q * 0.12), Y(0.53), S * 0.8, pc(600 + q, IACC), t)
      );
  }
  D.run();
  buildingTint = T0;
}
function megaBlock(c, a, x, y, W, H, S, t, z, dn, l) {
  capLot(lw[a] * lh[a], S);
  if (lw[a] * lh[a] >= 30 && z !== 3 && !(z === 1 && !dn && lw[a] * lh[a] < 36)) {
    grandBlock(c, a, x, y, W, H, S, t, z, dn, l);
    return;
  }
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + H * f,
    pc = (k, A) => A[(hh(a, k) * A.length) | 0],
    lw2 = Math.max(0.8, S * 0.015),
    m = Math.min(W, H);
  const BR = ['#c9785a', '#d9b48f', '#9fb0c2', '#e3d6c4', '#b9a0c9', '#a8c49a', '#e8c39e', '#8fa9c9'],
    br = pc(301, BR),
    gl = pc(302, TGLASS),
    ac = pc(303, IACC),
    rf = pc(304, IROOF2),
    wl = pc(305, IWALL);
  const bx = (fx, fy, fw, fd, h, top, side, win) =>
    D.add(X(fx + fw / 2), Y(fy + fd / 2), () => {
      box3(c, X(fx), Y(fy), W * fw, H * fd, 0, h, top, side, 1);
      if (win) owins(c, X(fx), Y(fy), W * fw, H * fd, 0, h, 1, win);
    });
  if (z === 1 && dn) {
    /* perimeter block: four wings of different heights round a courtyard garden with a pool and playground, shops with awnings at street level, balconies, roof gardens, solar panels and two corner towers with lit crowns */
    const T0 = buildingTint;
    buildingTint = null;
    const hw = tallK(S * (0.8 + l * 0.3) * LVH(a), S),
      acc = pc(306, ['#e5484d', '#f28c28', '#3d8bfd', '#1fb5b0', '#7a5cd6', '#3fb85c']),
      wall = pc(307, ['#f3ead8', '#e8dcc8', '#dfe7ef', '#f2e2e2', '#e6eee0', '#d9c3a5']),
      wall2 = shade(wall, -0.08);
    lotSurface(c, X(0.02), Y(0.02), W * 0.96, H * 0.96, '#d9d4c8');
    lotSurface(c, X(0.24), Y(0.24), W * 0.52, H * 0.52, '#7fcf5f');
    RR(c, X(0.32), Y(0.3), W * 0.2, H * 0.14, S * 0.05, '#cfd6dc');
    RR(c, X(0.335), Y(0.315), W * 0.17, H * 0.11, S * 0.04, '#47b3ea');
    Rc(c, X(0.56), Y(0.56), W * 0.16, H * 0.14, '#e8c39e');
    for (const [fx, fy, col] of [
      [0.6, 0.6, '#e5484d'],
      [0.66, 0.64, '#f5c518'],
    ])
      D.add(X(fx), Y(fy), () =>
        box3(c, X(fx), Y(fy), S * 0.12, S * 0.08, 0, S * 0.1, col, shade(col, -0.2), 0)
      );
    D.add(X(0.6), Y(0.62), () => {
      seg(c, P(X(0.58), Y(0.66), 0), P(X(0.58), Y(0.66), S * 0.2), '#888', lw2);
      seg(c, P(X(0.7), Y(0.66), 0), P(X(0.7), Y(0.66), S * 0.2), '#888', lw2);
      seg(c, P(X(0.58), Y(0.66), S * 0.2), P(X(0.7), Y(0.66), S * 0.2), '#888', lw2);
    });
    for (const [fx, fy] of [
      [0.3, 0.5],
      [0.45, 0.66],
      [0.68, 0.32],
      [0.3, 0.68],
      [0.56, 0.46],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.14));
    for (let q = 0; q < 4; q++)
      D.add(X(0.38 + q * 0.06), Y(0.48), () => {
        zUmb(c, X(0.38 + q * 0.06), Y(0.48), S * 0.5, pc(330 + q, IACC), t);
      });
    const wing = (fx, fy, fw, fd, k, side) => {
      const h = hw * (0.75 + hh(a, 360 + k) * 0.6);
      D.add(X(fx + fw / 2), Y(fy + fd / 2), () => {
        const sh2 = S * 0.28;
        box3(c, X(fx), Y(fy), W * fw, H * fd, 0, sh2, '#c9c3b8', '#b9b2a6', 1);
        faceDo(c, X(fx), Y(fy), W * fw, H * fd, () => {
          const by = Y(fy) + H * fd,
            n = Math.max(2, Math.round((W * fw) / (S * 0.4)));
          for (let q = 0; q < n; q++) {
            const sx = X(fx) + (W * fw * (q + 0.1)) / n,
              sw = (W * fw * 0.8) / n;
            c.fillStyle = '#bfe0f5';
            c.fillRect(sx, by - sh2 * 0.75, sw, sh2 * 0.55);
            c.fillStyle = pc(370 + q + k * 5, IACC);
            c.fillRect(sx - sw * 0.05, by - sh2 * 0.88, sw * 1.1, sh2 * 0.13);
          }
        });
        box3(c, X(fx), Y(fy), W * fw, H * fd, sh2, h - sh2, wall, wall2, 0);
        owins(c, X(fx), Y(fy), W * fw, H * fd, sh2, h - sh2, 1, '#bfe0f5');
        faceDo(c, X(fx), Y(fy), W * fw, H * fd, () => {
          const by = Y(fy) + H * fd,
            fl = Math.max(2, Math.round((h - sh2) / (S * 0.16)));
          for (let r = 1; r < fl; r++) {
            c.fillStyle = 'rgba(255,255,255,.75)';
            c.fillRect(X(fx), by - sh2 - ((h - sh2) * r) / fl, W * fw, Math.max(1, S * 0.025));
          }
          c.fillStyle = acc;
          for (let q = 0; q < 3; q++)
            c.fillRect(X(fx) + W * fw * (0.15 + q * 0.3), by - h, Math.max(2, S * 0.05), h - sh2);
        });
        box3(c, X(fx), Y(fy), W * fw, H * fd, h, S * 0.03, shade(wall, -0.15), shade(wall, -0.2), 0);
        box3(
          c,
          X(fx) + S * 0.06,
          Y(fy) + S * 0.06,
          W * fw - S * 0.12,
          H * fd - S * 0.12,
          h + S * 0.03,
          S * 0.015,
          side ? '#7fcf5f' : '#2a3b52',
          side ? '#5fae4a' : '#1f2b3d',
          0
        );
        if (showCloseDetail())
          surfaceFinish(
            c,
            X(fx) + S * 0.06,
            Y(fy) + S * 0.06,
            W * fw - S * 0.12,
            H * fd - S * 0.12,
            h + S * 0.045,
            side ? 'grass' : 'stone'
          );
        if (side) {
          for (let q = 0; q < 3; q++)
            cyl(
              c,
              X(fx) + W * fw * (0.2 + q * 0.3),
              Y(fy) + H * fd * 0.5,
              S * 0.05,
              S * 0.06,
              '#4f9a3f',
              1,
              h + S * 0.045
            );
        } else
          box3(
            c,
            X(fx) + W * fw * 0.75,
            Y(fy) + H * fd * 0.3,
            S * 0.1,
            S * 0.1,
            h + S * 0.03,
            S * 0.12,
            '#9aa0a8',
            '#7d868f',
            0
          );
      });
    };
    wing(0.04, 0.04, 0.92, 0.18, 0, 1);
    wing(0.04, 0.78, 0.92, 0.18, 1, 0);
    wing(0.04, 0.22, 0.18, 0.56, 2, 0);
    wing(0.78, 0.22, 0.18, 0.56, 3, 1);
    const th = tallK(hw * 2.4, S);
    for (const [fx, fy, k] of [
      [0.04, 0.04, 0],
      [0.78, 0.78, 1],
    ])
      D.add(X(fx + 0.09), Y(fy + 0.09), () => {
        const z0 = hw * 1.1,
          hh3 = th - z0;
        box3(c, X(fx), Y(fy), W * 0.18, H * 0.18, z0, hh3, '#eef1f4', pc(310 + k, TGLASS), 0);
        owins(c, X(fx), Y(fy), W * 0.18, H * 0.18, z0, hh3, 1, shade(pc(310 + k, TGLASS), -0.2));
        faceDo(c, X(fx), Y(fy), W * 0.18, H * 0.18, () => {
          c.fillStyle = acc;
          c.fillRect(X(fx), Y(fy) + H * 0.18 - th, W * 0.18, Math.max(2, S * 0.05));
        });
        box3(
          c,
          X(fx) + S * 0.06,
          Y(fy) + S * 0.06,
          W * 0.18 - S * 0.12,
          H * 0.18 - S * 0.12,
          th,
          S * 0.14,
          acc,
          shade(acc, -0.2),
          0
        );
        const p = P(X(fx + 0.09), Y(fy + 0.09), th + S * 0.3);
        seg(c, P(X(fx + 0.09), Y(fy + 0.09), th + S * 0.14), p, '#c9d1d8', Math.max(1, S * 0.025));
        sdot(c, p, Math.max(1.2, S * 0.035), ((t * 2) | 0) % 2 ? '#ff4d4d' : '#7a1f1f');
      });
    for (const [fx, fy] of [
      [0.5, 0.98],
      [0.98, 0.5],
    ])
      D.add(X(fx), Y(fy), () => {
        box3(c, X(fx) - S * 0.12, Y(fy) - S * 0.04, S * 0.24, S * 0.02, 0, S * 0.3, acc, shade(acc, -0.2), 0);
      });
    for (let q = 0; q < 5; q++)
      D.add(X(0.1 + q * 0.2), Y(0.99), () => treeAt(c, X(0.1 + q * 0.2), Y(0.99), S * 0.1));
    D.run();
    buildingTint = T0;
    return;
  }
  if (z === 1 && !dn) {
    const pv = (hh(a, 391) * 4) | 0;
    if (pv && plannedComm(c, a, x, y, W, H, S, t, l, pv)) return;
  }
  if (z === 1 && !dn) {
    /* cul-de-sac village: houses with gardens, driveways and cars round a loop lane; in the middle a clubhouse with a pool, a playground, a pond with a fountain, benches and street lamps */
    const T0v = buildingTint;
    buildingTint = null;
    lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#8fd16a');
    Rc(c, X(0.2), Y(0.2), W * 0.6, H * 0.6, '#c9ccd1');
    setM(c, GM);
    c.strokeStyle = '#e8ebee';
    c.lineWidth = Math.max(0.6, S * 0.012);
    c.setLineDash([S * 0.08, S * 0.08]);
    c.strokeRect(X(0.235), Y(0.235), W * 0.53, H * 0.53);
    c.setLineDash([]);
    CURM = null;
    Rc(c, X(0.27), Y(0.27), W * 0.46, H * 0.46, '#7fcf5f');
    Rc(c, X(0.46), Y(0.8), W * 0.08, H * 0.17, '#c9ccd1');
    /* clubhouse with a pool deck */
    const cbx = X(0.3),
      cby = Y(0.3),
      cbw = W * 0.17,
      cbd = H * 0.11,
      cbh = S * 0.3;
    D.add(cbx + cbw / 2, cby + cbd / 2, () => {
      box3(c, cbx, cby, cbw, cbd, 0, cbh, '#f7f3ea', '#ddd6c8', 1);
      faceDo(c, cbx, cby, cbw, cbd, () => {
        const fy = cby + cbd;
        c.fillStyle = '#bfe0f5';
        for (let q = 0; q < 4; q++)
          c.fillRect(cbx + cbw * (0.08 + q * 0.24), fy - cbh * 0.75, cbw * 0.14, cbh * 0.45);
        c.fillStyle = '#2f6f5a';
        c.fillRect(cbx + cbw * 0.06, fy - cbh * 0.98, cbw * 0.88, cbh * 0.12);
        c.fillStyle = '#8a5a3c';
        c.fillRect(cbx + cbw * 0.44, fy - cbh * 0.5, cbw * 0.12, cbh * 0.5);
      });
      gable(
        c,
        cbx - S * 0.02,
        cby - S * 0.02,
        cbw + S * 0.04,
        cbd + S * 0.04,
        cbh,
        S * 0.16,
        '#2f6f5a',
        '#245a46',
        '#f7f3ea'
      );
      box3(c, cbx + cbw * 0.75, cby + cbd * 0.3, S * 0.06, S * 0.06, cbh, S * 0.2, '#b8643f', '#9c4f30', 0);
    });
    RR(c, X(0.29), Y(0.44), W * 0.2, H * 0.15, S * 0.05, '#e8dcc0');
    RR(c, X(0.31), Y(0.46), W * 0.16, H * 0.11, S * 0.04, '#47b3ea');
    const sh = Math.sin(t * 2) * S * 0.02;
    setM(c, GM);
    c.strokeStyle = 'rgba(255,255,255,.6)';
    c.lineWidth = Math.max(0.6, S * 0.012);
    for (let q = 0; q < 3; q++) {
      c.beginPath();
      c.moveTo(X(0.33) + sh, Y(0.48) + H * 0.03 * q);
      c.lineTo(X(0.37) + sh, Y(0.48) + H * 0.03 * q);
      c.stroke();
    }
    CURM = null;
    for (let q = 0; q < 3; q++) {
      const lx = X(0.31) + W * 0.05 * q;
      D.add(lx, Y(0.6), () =>
        box3(c, lx, Y(0.595), S * 0.05, S * 0.1, S * 0.02, S * 0.02, '#ffffff', '#e0e0e0', 0)
      );
    }
    D.add(X(0.46), Y(0.6), () => zUmb(c, X(0.46), Y(0.6), S * 0.6, '#e5484d', t));
    /* playground on sand */
    RR(c, X(0.54), Y(0.3), W * 0.17, H * 0.15, S * 0.05, '#ecd9a4');
    D.add(X(0.58), Y(0.35), () => {
      box3(c, X(0.56), Y(0.32), S * 0.14, S * 0.14, 0, S * 0.22, '#3d8bfd', '#2a6fd6', 0);
      box3(
        c,
        X(0.56) - S * 0.01,
        Y(0.32) - S * 0.01,
        S * 0.16,
        S * 0.16,
        S * 0.22,
        S * 0.03,
        '#e5484d',
        '#c33a3e',
        0
      );
      seg(
        c,
        P(X(0.56) + S * 0.14, Y(0.39), S * 0.2),
        P(X(0.56) + S * 0.34, Y(0.39), 0),
        '#f5c518',
        Math.max(1.5, S * 0.05)
      );
    });
    D.add(X(0.66), Y(0.4), () => {
      const sx = X(0.6),
        sy = Y(0.42);
      for (const f of [0, 1])
        seg(c, P(sx + f * S * 0.3, sy, 0), P(sx + f * S * 0.3, sy, S * 0.22), '#888', lw2);
      seg(c, P(sx, sy, S * 0.22), P(sx + S * 0.3, sy, S * 0.22), '#888', lw2);
      for (const f of [0.3, 0.7]) {
        const sw = Math.sin(t * 2.5 + f * 5) * S * 0.05;
        seg(
          c,
          P(sx + S * 0.3 * f, sy, S * 0.22),
          P(sx + S * 0.3 * f, sy + sw, S * 0.06),
          '#555',
          Math.max(0.6, S * 0.01)
        );
        box3(
          c,
          sx + S * 0.3 * f - S * 0.03,
          sy + sw - S * 0.015,
          S * 0.06,
          S * 0.03,
          S * 0.05,
          S * 0.01,
          '#e5484d',
          '#c33a3e',
          0
        );
      }
    });
    /* pond with fountain, benches, lamps, trees, children */
    Ci(c, X(0.62), Y(0.62), m * 0.07, '#64b8ec');
    D.add(X(0.62), Y(0.62), () => {
      const j = Math.abs(Math.sin(t * 3)) * S * 0.08;
      sdot(c, P(X(0.62), Y(0.62), S * 0.06 + j), Math.max(1.2, S * 0.03), '#e6f6ff');
      sdot(c, P(X(0.62), Y(0.62), S * 0.02), Math.max(1, S * 0.04), '#cfe9f7');
    });
    for (const [fx, fy] of [
      [0.53, 0.66],
      [0.7, 0.55],
    ])
      D.add(X(fx), Y(fy), () => uBench(c, X(fx), Y(fy), S));
    for (const [fx, fy] of [
      [0.28, 0.28],
      [0.72, 0.28],
      [0.28, 0.72],
      [0.72, 0.72],
    ])
      D.add(X(fx), Y(fy), () => uLamp(c, X(fx), Y(fy), S, t));
    for (const [fx, fy] of [
      [0.5, 0.5],
      [0.68, 0.7],
    ])
      D.add(X(fx), Y(fy), () => treeAt(c, X(fx), Y(fy), S * 0.13));
    for (let q = 0; q < 4; q++) {
      const an = t * 0.5 + q * 1.6,
        px = X(0.6) + Math.cos(an) * W * 0.08,
        py = Y(0.52) + Math.sin(an) * H * 0.07;
      D.add(px, py, () => {
        sdot(c, P(px, py, S * 0.04), Math.max(1, S * 0.03), ['#e5484d', '#3d8bfd', '#f5c518', '#3fb85c'][q]);
        sdot(c, P(px, py, S * 0.08), Math.max(0.8, S * 0.022), '#f1c27d');
      });
    }
    /* houses: two sizes, porches, chimneys, some with a garage; a driveway to the lane, sometimes a car, and a garden tree */
    const nx = Math.max(3, Math.round((W / S) * 1.1)),
      ny = Math.max(3, Math.round((H / S) * 1.1)),
      house = (px, py, k, o) => {
        const big = hh(a + k, 355) < 0.4,
          hs = S * (big ? 0.5 : 0.44),
          hd = hs * 0.8,
          hh2 = S * (big ? 0.28 : 0.2),
          col = pc(320 + k, BR),
          rf = pc(340 + k, ROOF);
        const cx = px + hs / 2,
          cy = py + hd / 2,
          lane = o === 'n' ? Y(0.2) : o === 's' ? Y(0.8) : o === 'w' ? X(0.2) : X(0.8);
        if (o === 'n') Rc(c, cx - S * 0.06, py + hd, S * 0.12, lane - (py + hd), '#d5d8dc');
        else if (o === 's') Rc(c, cx - S * 0.06, lane, S * 0.12, py - lane, '#d5d8dc');
        else if (o === 'w') Rc(c, px + hs, cy - S * 0.06, lane - (px + hs), S * 0.12, '#d5d8dc');
        else Rc(c, lane, cy - S * 0.06, px - lane, S * 0.12, '#d5d8dc');
        D.add(cx, cy, () => {
          yardFence(
            c,
            px - S * 0.06,
            py - S * 0.06,
            hs + S * 0.12,
            hd + S * 0.2,
            S,
            fenceType(a * 31 + k, l >= 3) || 2,
            px + hs * 0.38,
            px + hs * 0.62
          );
          box3(c, px, py, hs, hd, 0, hh2, col, shade(col, -0.1), 1);
          faceDo(c, px, py, hs, hd, () => {
            const fy = py + hd;
            c.fillStyle = '#bfe0f5';
            for (const f of [0.12, 0.66]) c.fillRect(px + hs * f, fy - hh2 * 0.75, hs * 0.2, hh2 * 0.35);
            if (big)
              for (const f of [0.12, 0.66]) c.fillRect(px + hs * f, fy - hh2 * 0.35, hs * 0.2, hh2 * 0.25);
            c.fillStyle = shade(col, -0.4);
            c.fillRect(px + hs * 0.42, fy - hh2 * 0.5, hs * 0.14, hh2 * 0.5);
          });
          gable(c, px, py, hs, hd, hh2, S * 0.16, rf, shade(rf, -0.15), col);
          box3(c, px + hs * 0.72, py + hd * 0.3, S * 0.05, S * 0.05, hh2, S * 0.16, '#9c4f30', '#7d3d25', 0);
          if (hh(a + k, 356) < 0.5) {
            const gx = px + hs,
              gw = S * 0.16;
            box3(c, gx, py + hd * 0.2, gw, hd * 0.8, 0, S * 0.14, shade(col, 0.05), shade(col, -0.08), 0);
            box3(
              c,
              gx,
              py + hd * 0.2,
              gw,
              hd * 0.8,
              S * 0.14,
              S * 0.015,
              shade(rf, -0.1),
              shade(rf, -0.2),
              0
            );
          }
          if (hh(a + k, 357) < 0.5) {
            const cc = pc(360 + k, ['#e5484d', '#3d8bfd', '#f5f5f5', '#2b2f36', '#f5c518', '#3fb85c']),
              ox = o === 'w' || o === 'e' ? (o === 'w' ? px + hs + S * 0.06 : px - S * 0.22) : cx - S * 0.05,
              oy = o === 'n' ? py + hd + S * 0.06 : o === 's' ? py - S * 0.22 : cy - S * 0.05,
              vw = o === 'n' || o === 's' ? S * 0.1 : S * 0.16,
              vd = o === 'n' || o === 's' ? S * 0.16 : S * 0.1;
            box3(c, ox, oy, vw, vd, S * 0.02, S * 0.05, cc, shade(cc, -0.2), 0);
            box3(
              c,
              ox + vw * 0.15,
              oy + vd * 0.15,
              vw * 0.7,
              vd * 0.7,
              S * 0.07,
              S * 0.04,
              '#bfe0f5',
              shade(cc, -0.2),
              0
            );
          }
        });
        const tx = o === 'n' || o === 's' ? px - S * 0.05 : cx,
          ty = o === 'n' || o === 's' ? cy : py - S * 0.04;
        if (hh(a + k, 358) < 0.6) D.add(tx, ty, () => treeAt(c, tx, ty, S * 0.09));
      };
    let k = 0;
    for (let q = 0; q < nx; q++) {
      house(X(0.06) + (W * 0.88 * (q + 0.2)) / nx, Y(0.05), k++, 'n');
      if (Math.abs((q + 0.5) / nx - 0.5) > 0.12)
        house(X(0.06) + (W * 0.88 * (q + 0.2)) / nx, Y(0.83), k++, 's');
    }
    for (let q = 1; q < ny - 1; q++) {
      house(X(0.04), Y(0.06) + (H * 0.88 * (q + 0.2)) / ny, k++, 'w');
      house(X(0.84), Y(0.06) + (H * 0.88 * (q + 0.2)) / ny, k++, 'e');
    }
    D.run();
    buildingTint = T0v;
    return;
  } else if (z === 2 && dn) {
    /* mall with office towers: a shopping podium with a glass atrium and rooftop parking, towers behind, a plaza in front */
    lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#e4e1da');
    const hp = S * (0.45 + l * 0.06),
      ht = tallK(S * (1.4 + l * 0.55) * LVH(a), S);
    D.add(X(0.5), Y(0.6), () => {
      box3(c, X(0.05), Y(0.36), W * 0.9, H * 0.46, 0, hp, '#9aa0a8', wl, 1);
      owins(c, X(0.05), Y(0.36), W * 0.9, H * 0.46, 0, hp, 0, gl);
      for (let q = 0; q < 6; q++)
        box3(c, X(0.1 + q * 0.14), Y(0.42), W * 0.1, H * 0.34, hp, S * 0.005, '#b8bec6', '#9aa0a8', 0);
      if (showCloseDetail()) {
        // Parallel bays on both sides of the glass atrium, linked by an access lane.
        const slots = Math.min(8, Math.floor((H * 0.34) / (S * 0.21))),
          pitch = (H * 0.34) / slots;
        for (const fx of [0.1, 0.29, 0.61, 0.8]) {
          const bx = X(fx),
            by = Y(0.42),
            bw = W * 0.1;
          outdoorPlane(c, bx, by, bw, H * 0.34, hp + S * 0.009, () => {
            c.fillStyle = '#808b98';
            c.fillRect(0, 0, bw, H * 0.34);
            c.fillStyle = '#f4f0d4';
            for (let j = 0; j < slots; j++) c.fillRect(0, j * pitch, bw, S * 0.016);
          });
          for (let j = 0; j < slots; j++) {
            const seed = a + Math.round(fx * 100) + j;
            if (hh(seed, 843) > 0.62) continue;
            const carW = Math.min(S * 0.31, bw * 0.86),
              carD = pitch * 0.62,
              cx = bx + (bw - carW) / 2,
              cy = by + j * pitch + pitch * 0.2;
            box3(c, cx, cy, carW, carD, hp + S * 0.01, S * 0.052, CARC[seed % CARC.length], '#455364', 0);
            box3(
              c,
              cx + carW * 0.22,
              cy + carD * 0.09,
              carW * 0.54,
              carD * 0.82,
              hp + S * 0.062,
              S * 0.036,
              '#c8dfed',
              '#415870',
              0
            );
          }
        }
        for (const fx of [0.245, 0.755])
          for (let j = 0; j < 6; j++)
            box3(c, X(fx), Y(0.43 + j * 0.055), S * 0.016, H * 0.025, hp, S * 0.008, '#f9df89', '#f9df89', 0);
      }
      box3(
        c,
        X(0.4),
        Y(0.4),
        W * 0.2,
        H * 0.38,
        hp,
        S * 0.25,
        'rgba(200,235,250,.8)',
        'rgba(150,205,235,.8)',
        0
      );
      faceDo(c, X(0.05), Y(0.36), W * 0.9, H * 0.46, () => {
        c.fillStyle = ac;
        c.fillRect(X(0.3), Y(0.36) + H * 0.46 - hp * 0.9, W * 0.4, hp * 0.22);
      });
    });
    const n = W >= 5 * S ? 3 : 2;
    for (let q = 0; q < n; q++) {
      const fx = 0.08 + q * (0.84 / n),
        fw = 0.84 / n - 0.08;
      D.add(X(fx + fw / 2), Y(0.18), () => {
        box3(c, X(fx), Y(0.06), W * fw, H * 0.26, 0, ht * (1 - q * 0.15), rf, pc(310 + q, TGLASS), 1);
        owins(
          c,
          X(fx),
          Y(0.06),
          W * fw,
          H * 0.26,
          0,
          ht * (1 - q * 0.15),
          1,
          shade(pc(310 + q, TGLASS), -0.2)
        );
      });
    }
    Rc(c, X(0.06), Y(0.85), W * 0.88, H * 0.1, '#cfc6b2');
    for (let q = 0; q < 4; q++) {
      const px = X(0.15 + q * 0.22);
      D.add(px, Y(0.9), () => {
        zUmb(c, px, Y(0.9), S * 0.9, pc(350 + q, IACC), t);
      });
    }
  } else if (z === 2) {
    /* retail park: a row of big-box stores, each in its own colours, with a big car park and a drive-through */
    lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#8a8f96');
    const n = Math.max(3, Math.round((W / S) * 0.7)),
      hs = S * (0.35 + l * 0.04);
    for (let q = 0; q < n; q++) {
      const fx = 0.05 + q * (0.9 / n),
        fw = 0.9 / n - 0.02,
        col = pc(360 + q, IWALL),
        sg = pc(370 + q, IACC);
      D.add(X(fx + fw / 2), Y(0.2), () => {
        box3(c, X(fx), Y(0.05), W * fw, H * 0.32, 0, hs, '#d8d2c4', col, 1);
        faceDo(c, X(fx), Y(0.05), W * fw, H * 0.32, () => {
          c.fillStyle = sg;
          c.fillRect(X(fx) + W * fw * 0.2, Y(0.05) + H * 0.32 - hs * 0.85, W * fw * 0.6, hs * 0.25);
          c.fillStyle = '#2f3a44';
          c.fillRect(X(fx) + W * fw * 0.4, Y(0.05) + H * 0.32 - hs * 0.45, W * fw * 0.2, hs * 0.45);
        });
      });
    }
    const rows = Math.max(2, Math.round((H / S) * 0.8));
    for (let r = 0; r < rows; r++)
      for (let q = 0; q < Math.round((W / S) * 3); q++)
        if (hh(a, 400 + q + r * 31) < 0.7) {
          const px = X(0.06) + q * S * 0.32,
            py = Y(0.45) + (r * H * 0.42) / rows;
          if (px < X(0.9))
            D.add(px, py, () =>
              miniCar(c, px, py, S * 0.16, S * 0.1, CARC[(q + r * 3 + a) % CARC.length], 1)
            );
        }
    for (let r = 0; r < rows; r++)
      D.add(X(0.92), Y(0.48 + (r * 0.4) / rows), () =>
        treeAt(c, X(0.93), Y(0.48 + (r * 0.4) / rows), S * 0.1)
      );
    D.add(X(0.88), Y(0.9), () => {
      box3(c, X(0.8), Y(0.84), W * 0.14, H * 0.1, 0, S * 0.18, '#e5484d', '#c33a3f', 1);
      cbFlag(c, X(0.78), Y(0.92), S * 0.4, '#f5c518', t, S);
    });
  } else if (dn) {
    /* steelworks: rolling-mill hall, two blast furnaces, coke ovens, ore piles, a conveyor and rail sidings */
    lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#a8a196');
    const hh2 = S * (0.5 + l * 0.08);
    D.add(X(0.5), Y(0.16), () => {
      saw(
        c,
        X(0.05),
        Y(0.05),
        W * 0.9,
        H * 0.22,
        hh2,
        Math.max(4, Math.round((W / S) * 2)),
        pc(380, IROOF),
        0,
        wl
      );
    });
    for (const fx of [0.22, 0.46]) {
      const cx = X(fx),
        cy = Y(0.5);
      D.add(cx, cy, () => {
        cyl(c, cx, cy, m * 0.07, S * 1.1, '#6f6a64');
        cyl(c, cx, cy, m * 0.05, S * 0.5, '#8a8178', 0, S * 1.1);
        for (let k = 0; k < 3; k++)
          cyl(c, cx + m * (0.1 + k * 0.06), cy - m * 0.08, m * 0.025, S * 0.9, '#b8b1a7', 1);
        const q2 = P(cx, cy, S * 1.6);
        scr(c, () => smoke(c, q2[0], q2[1], S, t + fx * 9, '#8a8a8a', 1.6));
        const g2 = P(cx, cy, S * 0.15);
        scr(c, () => {
          c.fillStyle = ((t * 4) | 0) % 2 ? '#ff8a3d' : '#ffb347';
          c.fillRect(g2[0] - 2, g2[1] - 2, 4, 4);
        });
      });
    }
    D.add(X(0.8), Y(0.48), () => {
      box3(c, X(0.66), Y(0.38), W * 0.28, H * 0.18, 0, S * 0.3, '#4a4038', '#3a322c', 1);
      for (let k = 0; k < 3; k++) {
        const q2 = P(X(0.7 + k * 0.08), Y(0.47), S * 0.3);
        scr(c, () => smoke(c, q2[0], q2[1], S, t + k, '#bbbbbb', 0.8));
      }
    });
    for (const [fx, fy, col] of [
      [0.15, 0.78, '#9a5b47'],
      [0.32, 0.82, '#5a5550'],
      [0.5, 0.78, '#8a7a6a'],
    ])
      D.add(X(fx), Y(fy), () => cbCone(c, X(fx), Y(fy), m * 0.09, S * 0.3, col));
    D.add(X(0.5), Y(0.66), () =>
      seg(c, P(X(0.15), Y(0.78), S * 0.25), P(X(0.46), Y(0.52), S * 0.9), '#b8b1a7', Math.max(2, S * 0.06))
    );
    Rc(c, X(0.62), Y(0.72), W * 0.34, H * 0.03, '#6d4c33');
    Rc(c, X(0.62), Y(0.86), W * 0.34, H * 0.03, '#6d4c33');
    for (let k = 0; k < 3; k++)
      D.add(X(0.66 + k * 0.1), Y(0.73), () =>
        box3(c, X(0.63 + k * 0.1), Y(0.7), W * 0.08, H * 0.06, S * 0.03, S * 0.1, '#5d6670', '#4a525a', 0)
      );
  } else {
    /* logistics hub: one huge warehouse with a long row of loading docks, a truck yard, container stacks and a gatehouse */
    lotSurface(c, X(0.03), Y(0.03), W * 0.94, H * 0.94, '#9ea3a8');
    const hw = S * (0.4 + l * 0.05);
    D.add(X(0.36), Y(0.3), () => {
      box3(c, X(0.05), Y(0.05), W * 0.62, H * 0.52, 0, hw, rf, wl, 1);
      doors(c, X(0.05), Y(0.05), W * 0.62, H * 0.52, hw, Math.max(5, Math.round((W / S) * 2.2)), '#5d6670');
      faceDo(c, X(0.05), Y(0.05), W * 0.62, H * 0.52, () => {
        c.fillStyle = ac;
        c.fillRect(X(0.08), Y(0.05) + H * 0.52 - hw * 0.95, W * 0.25, hw * 0.18);
      });
    });
    const nt = Math.max(4, Math.round((W / S) * 1.3));
    for (let q = 0; q < nt; q++)
      if (hh(a, 420 + q) < 0.8) {
        const px = X(0.07) + (q * W * 0.6) / nt;
        D.add(px, Y(0.66), () => truck(c, px, Y(0.6), S, pc(430 + q, CONT), 1));
      }
    for (let r = 0; r < 3; r++)
      for (let q = 0; q < 3; q++) {
        const px = X(0.72 + q * 0.08),
          py = Y(0.08 + r * 0.15),
          n = 1 + ((hh(a, 440 + q + r * 3) * 3) | 0);
        D.add(px, py, () => {
          for (let k = 0; k < n; k++)
            box3(
              c,
              px,
              py,
              W * 0.07,
              H * 0.12,
              k * S * 0.1,
              S * 0.1,
              pc(450 + q + r * 3 + k, CONT),
              shade(pc(450 + q + r * 3 + k, CONT), -0.2),
              0
            );
        });
      }
    D.add(X(0.85), Y(0.88), () => {
      box3(c, X(0.78), Y(0.82), W * 0.1, H * 0.08, 0, S * 0.18, '#f2efe8', '#cfc8b8', 1);
      seg(c, P(X(0.7), Y(0.86), S * 0.12), P(X(0.78), Y(0.86), S * 0.12), '#e5484d', lw2 * 1.5);
    });
  }
  D.run();
}
