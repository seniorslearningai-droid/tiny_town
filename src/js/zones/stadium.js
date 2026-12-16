/* stadium zone attractions: training pitch, tailgate car park, indoor arena, fan zone, running track, tennis centre, baseball diamond, basketball and skate park */
function drawStadiumModule(c, v, x, y, W, S, t, sd, D, X, Y) {
  const tc = zTeam(sd >> 3),
    lw2 = Math.max(0.8, S * 0.018);
  Rc(c, X(0.03), Y(0.03), W * 0.94, W * 0.94, '#c9ccd1');
  for (const [fx, fy] of [
    [0.06, 0.94],
    [0.94, 0.06],
  ])
    D.add(X(fx), Y(fy), () => tpLamp(c, X(fx), Y(fy), S, t));
  const lines = (pts, col) => {
    setM(c, GM);
    c.strokeStyle = col;
    c.lineWidth = Math.max(0.8, S * 0.02);
    c.beginPath();
    pts.forEach((p, k) => (k ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]))));
    c.stroke();
  };
  const mast = (fx, fy) =>
    D.add(X(fx), Y(fy), () => {
      const h = W * 0.7;
      seg(c, P(X(fx), Y(fy), 0), P(X(fx), Y(fy), h), '#9aa3ab', Math.max(1, S * 0.03));
      box3(c, X(fx) - W * 0.05, Y(fy) - W * 0.01, W * 0.1, W * 0.02, h, W * 0.06, '#ffffff', '#e6eaee', 0);
    });
  const players = (cx, cy, rx, ry, n, cols) => {
    for (let k = 0; k < n; k++) {
      const an = t * (0.3 + hh(sd + k, 840) * 0.4) * (k % 2 ? 1 : -1) + k,
        px = cx + Math.cos(an) * rx * (0.3 + 0.7 * hh(sd + k, 841)),
        py = cy + Math.sin(an * 1.3) * ry * (0.3 + 0.7 * hh(sd + k, 842));
      D.add(px, py, () => zPpl(c, px, py, S, cols[k % cols.length]));
    }
  };
  if (v === 0) {
    /* game-day car park: painted bays full of cars, an attendant booth with a barrier, a pay machine and fans walking to the ground */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.9,
      '#7d858c'
    );
    for (let r = 0; r < 4; r++) {
      Rc(c, X(0.08), Y(0.08 + r * 0.22), W * 0.84, Math.max(0.6, S * 0.012), '#ffffff');
      for (let k = 0; k < 7; k++) {
        Rc(c, X(0.08 + k * 0.12), Y(0.08 + r * 0.22), Math.max(0.6, S * 0.012), W * 0.09, '#ffffff');
        if (hh(sd + r * 11, k + 870) < 0.85)
          miniCar(
            c,
            X(0.095 + k * 0.12),
            Y(0.095 + r * 0.22),
            W * 0.09,
            W * 0.06,
            CARC[(sd + r * 7 + k) % CARC.length],
            0
          );
      }
    }
    D.add(X(0.88), Y(0.9), () => {
      box3(c, X(0.84), Y(0.84), W * 0.08, W * 0.08, 0, W * 0.1, '#f2f2f2', '#dfe3e7', 0);
      box3(c, X(0.83), Y(0.83), W * 0.1, W * 0.1, W * 0.1, W * 0.015, tc[0], shade(tc[0], -0.2), 0);
      const an = Math.sin(t * 0.8) > 0.6 ? 1.2 : 0;
      seg(
        c,
        P(X(0.82), Y(0.9), W * 0.06),
        P(X(0.82) - Math.cos(an) * W * 0.2, Y(0.9), W * 0.06 + Math.sin(an) * W * 0.2),
        '#e5484d',
        Math.max(1, S * 0.025)
      );
    });
    D.add(X(0.1), Y(0.92), () =>
      box3(c, X(0.08), Y(0.9), W * 0.03, W * 0.03, 0, W * 0.07, '#2a6cd0', '#1f4fa8', 0)
    );
    {
      const u = (t * 0.1) % 1;
      D.add(X(0.3 + u * 0.5), Y(0.94), () =>
        miniCar(c, X(0.3 + u * 0.5), Y(0.92), W * 0.09, W * 0.05, CARC[(sd + 3) % CARC.length], 0)
      );
    }
    players(X(0.5), Y(0.5), W * 0.4, W * 0.4, 6, [tc[0], tc[1], '#2b2f36']);
  } else if (v === 1) {
    /* tailgate car park: rows of cars, gazebos, grills smoking and fans in team colours */ Rc(
      c,
      X(0.06),
      Y(0.06),
      W * 0.88,
      W * 0.88,
      '#8a939c'
    );
    for (let r = 0; r < 3; r++)
      for (let k = 0; k < 5; k++) {
        if (hh(sd + r * 9, k + 850) < 0.75)
          miniCar(
            c,
            X(0.1 + k * 0.17),
            Y(0.1 + r * 0.18),
            W * 0.12,
            W * 0.07,
            CARC[(sd + r * 5 + k) % CARC.length],
            0
          );
        Rc(c, X(0.08 + k * 0.17), Y(0.1 + r * 0.18), Math.max(0.6, S * 0.012), W * 0.08, '#ffffff');
      }
    for (let k = 0; k < 3; k++)
      D.add(X(0.2 + k * 0.3), Y(0.75), () => {
        zUmb(c, X(0.2 + k * 0.3), Y(0.72), W * 0.3, tc[k % 2], t);
        box3(c, X(0.25 + k * 0.3), Y(0.8), W * 0.05, W * 0.04, 0, S * 0.08, '#2b2f36', '#1d2026', 0);
        for (let q = 0; q < 3; q++) {
          const pp = P(X(0.27 + k * 0.3), Y(0.81), S * 0.12 + ((t * 0.6 + q / 3) % 1) * S * 0.35);
          c.globalAlpha = 0.4;
          sdot(c, pp, Math.max(1, S * 0.035), '#dddddd');
          c.globalAlpha = 1;
        }
      });
    players(X(0.5), Y(0.82), W * 0.4, W * 0.08, 7, [tc[0], tc[1]]);
  } else if (v === 2) {
    /* indoor arena: a big round drum with a dome roof, a ring of lights, a video board and an entrance plaza */ const cx =
        X(0.5),
      cy = Y(0.42),
      r = W * 0.36,
      h = W * 0.22;
    Rc(c, X(0.1), Y(0.75), W * 0.8, W * 0.18, '#e4e1da');
    D.add(cx, cy, () => {
      cyl(c, cx, cy, r, h, '#d9dde1');
      cyl(c, cx, cy, r * 1.01, W * 0.03, tc[0], 0, h * 0.75);
      cyl(c, cx, cy, r * 0.98, W * 0.12, '#bfe0f5', 1, h);
      for (let k = 0; k < 12; k++) {
        const an = (k / 12) * Math.PI;
        sdot(
          c,
          P(cx + Math.cos(an) * r, cy + Math.sin(an) * r, h * 0.4),
          Math.max(1, S * 0.025),
          (k + ((t * 4) | 0)) % 2 ? '#ffffff' : tc[1]
        );
      }
      box3(
        c,
        cx - W * 0.15,
        cy + r - W * 0.02,
        W * 0.3,
        W * 0.03,
        h * 0.3,
        W * 0.14,
        '#2b2f36',
        '#1d2026',
        0
      );
      faceDo(c, cx - W * 0.15, cy + r - W * 0.02, W * 0.3, W * 0.03, () => {
        c.fillStyle = ['#e5484d', '#3d8bfd', '#3fb85c', '#f5c518'][((t * 0.5) | 0) % 4];
        c.fillRect(cx - W * 0.14, cy + r + W * 0.01 - h * 0.3 - W * 0.13, W * 0.28, W * 0.12);
      });
    });
    D.add(X(0.5), Y(0.88), () => tpCrowd(c, X(0.5), Y(0.85), W * 0.35, W * 0.05, 10, t, sd, S));
  } else if (v === 3) {
    /* fan zone: a big screen on posts, food trucks, flags and a crowd */ Rc(
      c,
      X(0.06),
      Y(0.06),
      W * 0.88,
      W * 0.88,
      '#d6cdbd'
    );
    D.add(X(0.5), Y(0.2), () => {
      for (const fx of [0.25, 0.75])
        seg(c, P(X(fx), Y(0.15), 0), P(X(fx), Y(0.15), W * 0.3), '#555', Math.max(1, S * 0.03));
      box3(c, X(0.2), Y(0.13), W * 0.6, W * 0.04, W * 0.3, W * 0.28, '#2b2f36', '#1d2026', 0);
      faceDo(c, X(0.2), Y(0.13), W * 0.6, W * 0.04, () => {
        const fy = Y(0.17) - W * 0.3;
        c.fillStyle = '#5fb84a';
        c.fillRect(X(0.22), fy - W * 0.26, W * 0.56, W * 0.24);
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(X(0.3) + ((t * 0.2) % 1) * W * 0.4, fy - W * 0.14, Math.max(1, W * 0.02), 0, 7);
        c.fill();
        c.fillStyle = tc[0];
        c.fillRect(X(0.22), fy - W * 0.26, W * 0.56, W * 0.04);
      });
    });
    for (let k = 0; k < 2; k++)
      D.add(X(0.15 + k * 0.6), Y(0.75), () => {
        box3(
          c,
          X(0.08 + k * 0.6),
          Y(0.68),
          W * 0.24,
          W * 0.12,
          S * 0.02,
          W * 0.12,
          ['#f28c28', '#3d8bfd'][k],
          shade(['#f28c28', '#3d8bfd'][k], -0.2),
          0
        );
        faceDo(c, X(0.08 + k * 0.6), Y(0.68), W * 0.24, W * 0.12, () => {
          c.fillStyle = '#ffe9a8';
          c.fillRect(X(0.11 + k * 0.6), Y(0.8) - S * 0.02 - W * 0.09, W * 0.18, W * 0.05);
        });
      });
    for (let k = 0; k < 4; k++) {
      const fx = 0.12 + k * 0.25,
        b = P(X(fx), Y(0.5), W * 0.45);
      D.add(X(fx), Y(0.5), () => {
        seg(c, P(X(fx), Y(0.5), 0), b, '#c9ced3', lw2);
        scr(c, () => {
          c.fillStyle = tc[k % 2];
          c.beginPath();
          c.moveTo(b[0], b[1]);
          c.lineTo(b[0] + S * 0.15, b[1] + S * 0.03 + Math.sin(t * 3 + k) * S * 0.02);
          c.lineTo(b[0], b[1] + S * 0.1);
          c.fill();
        });
      });
    }
    D.add(X(0.5), Y(0.5), () => tpCrowd(c, X(0.5), Y(0.45), W * 0.35, W * 0.2, 16, t, sd, S));
  } else if (v === 4) {
    /* vendor street: two rows of food and merch stalls with striped awnings, smoke from the grills, a crowd and strings of bunting */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.9,
      '#d6cdbd'
    );
    const ac = ['#e5484d', '#f5c518', '#3d8bfd', '#3fb85c', '#f28c28', tc[0]];
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < 4; k++) {
        const sx = X(0.08 + k * 0.22),
          sy = Y(r ? 0.62 : 0.1);
        D.add(sx + W * 0.08, sy + W * 0.12, () => {
          const col = ac[(k + r * 2 + sd) % 6];
          box3(c, sx, sy, W * 0.17, W * 0.14, 0, W * 0.1, '#f2f2f2', '#dfe3e7', 0);
          faceDo(c, sx, sy, W * 0.17, W * 0.14, () => {
            c.fillStyle = '#ffe9a8';
            c.fillRect(sx + W * 0.02, sy + W * 0.14 - W * 0.08, W * 0.13, W * 0.04);
            c.fillStyle = '#2b2f36';
            c.fillRect(sx + W * 0.03, sy + W * 0.14 - W * 0.1, W * 0.11, W * 0.015);
          });
          for (let q = 0; q < 4; q++)
            box3(
              c,
              sx - W * 0.005 + q * W * 0.045,
              sy + W * 0.12,
              W * 0.045,
              W * 0.05,
              W * 0.09,
              W * 0.015,
              q % 2 ? '#ffffff' : col,
              q % 2 ? '#e6e6e6' : shade(col, -0.2),
              0
            );
          if ((k + r) % 2 === 0)
            for (let q = 0; q < 3; q++) {
              const pp = P(sx + W * 0.12, sy + W * 0.04, W * 0.14 + ((t * 0.6 + q / 3) % 1) * W * 0.25);
              c.globalAlpha = 0.35;
              sdot(c, pp, Math.max(1, S * 0.03), '#dddddd');
              c.globalAlpha = 1;
            }
        });
      }
    D.add(X(0.5), Y(0.5), () => {
      for (let k = 0; k < 12; k++) {
        const u = k / 11;
        sdot(
          c,
          P(X(0.08 + u * 0.84), Y(0.48), W * (0.25 - 0.04 * Math.sin(u * Math.PI * 3))),
          Math.max(1, S * 0.025),
          ac[k % 6]
        );
      }
      seg(
        c,
        P(X(0.08), Y(0.48), W * 0.25),
        P(X(0.92), Y(0.48), W * 0.25),
        'rgba(80,80,80,.5)',
        Math.max(0.5, S * 0.008)
      );
    });
    D.add(X(0.5), Y(0.45), () => tpCrowd(c, X(0.5), Y(0.45), W * 0.4, W * 0.12, 16, t, sd, S));
    for (let k = 0; k < 4; k++)
      D.add(X(0.12 + k * 0.22), Y(0.36), () =>
        zPpl(c, X(0.12 + k * 0.22), Y(0.36), S, [tc[0], tc[1], '#2b2f36', tc[0]][k])
      );
  } else if (v === 5) {
    /* team store and ticket office: a glass-fronted shop in team colours with a giant shirt, ticket windows with a queue and a bronze statue of a star player */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.9,
      '#e4e1da'
    );
    const bx = X(0.1),
      by = Y(0.1),
      bw = W * 0.8,
      bd = W * 0.38,
      h = W * 0.26;
    D.add(X(0.5), Y(0.3), () => {
      box3(c, bx, by, bw, bd, 0, h, tc[0], shade(tc[0], -0.2), 1);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = 'rgba(200,235,250,.95)';
        c.fillRect(bx + bw * 0.05, fy - h * 0.6, bw * 0.5, h * 0.6);
        c.fillStyle = 'rgba(255,255,255,.8)';
        for (let k = 1; k < 5; k++)
          c.fillRect(bx + bw * 0.05 + bw * 0.1 * k, fy - h * 0.6, Math.max(0.6, S * 0.01), h * 0.6);
        for (let k = 0; k < 3; k++) {
          c.fillStyle = k % 2 ? tc[1] : tc[0];
          const sx = bx + bw * (0.1 + k * 0.15),
            sy = fy - h * 0.45;
          c.fillRect(sx, sy, bw * 0.08, h * 0.25);
          c.fillRect(sx - bw * 0.025, sy, bw * 0.13, h * 0.08);
        }
        c.fillStyle = '#2b3a4a';
        for (let k = 0; k < 3; k++) c.fillRect(bx + bw * (0.62 + k * 0.11), fy - h * 0.5, bw * 0.07, h * 0.3);
        c.fillStyle = tc[1];
        c.font = '700 ' + Math.max(6, W * 0.06) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('TICKETS', bx + bw * 0.78, fy - h * 0.65);
        c.fillText('STORE', bx + bw * 0.3, fy - h * 0.7);
      });
      box3(c, bx, by, bw, bd, h, W * 0.02, tc[1], shade(tc[1], -0.2), 0);
      const sx = bx + bw * 0.3,
        sy = by + bd * 0.5;
      box3(c, sx - W * 0.08, sy - W * 0.06, W * 0.16, W * 0.03, h, W * 0.22, tc[0], shade(tc[0], -0.2), 0);
      box3(
        c,
        sx - W * 0.13,
        sy - W * 0.06,
        W * 0.26,
        W * 0.03,
        h + W * 0.15,
        W * 0.07,
        tc[0],
        shade(tc[0], -0.2),
        0
      );
    });
    tpQueue(c, X(0.58), Y(0.52), W * 0.34, W * 0.14, S, t, sd);
    D.add(X(0.75), Y(0.6), () => tpCrowd(c, X(0.75), Y(0.59), W * 0.15, W * 0.05, 7, t, sd, S));
    D.add(X(0.28), Y(0.75), () => {
      box3(c, X(0.22), Y(0.69), W * 0.12, W * 0.12, 0, W * 0.08, '#9aa0a8', '#7d868f', 0);
      const b = P(X(0.28), Y(0.75), W * 0.08);
      scr(c, () => {
        c.fillStyle = '#a0703f';
        c.fillRect(b[0] - S * 0.05, b[1] - S * 0.3, S * 0.1, S * 0.22);
        c.fillRect(b[0] - S * 0.12, b[1] - S * 0.3, S * 0.07, S * 0.05);
        c.fillRect(b[0] + S * 0.05, b[1] - S * 0.4, S * 0.05, S * 0.15);
        c.beginPath();
        c.arc(b[0], b[1] - S * 0.36, S * 0.05, 0, 7);
        c.fill();
      });
      sdot(c, P(X(0.33), Y(0.75), W * 0.08 + S * 0.45), Math.max(1.5, S * 0.04), '#ffffff');
    });
    for (const fx of [0.1, 0.9]) D.add(X(fx), Y(0.9), () => treeAt(c, X(fx), Y(0.9), S * 0.12));
  } else if (v === 6) {
    /* parking garage in team colours: open decks with cars, a lit P sign and a ramp tower */ const bx =
        X(0.08),
      by = Y(0.1),
      bw = W * 0.68,
      bd = W * 0.75,
      fl = 4,
      fh = W * 0.12;
    D.add(X(0.45), Y(0.5), () => {
      for (let k = 0; k < fl; k++) {
        box3(c, bx, by, bw, bd, k * fh, fh * 0.25, '#b9bcc0', '#8a939c', 0);
        for (const [ex, ey] of [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
        ])
          box3(
            c,
            bx + ex * (bw - W * 0.04),
            by + ey * (bd - W * 0.04),
            W * 0.04,
            W * 0.04,
            k * fh + fh * 0.25,
            fh * 0.75,
            '#9aa0a8',
            '#7d868f',
            0
          );
        for (let q = 0; q < 5; q++)
          if (hh(sd + k * 7, q + 880) < 0.75) {
            const cc = CARC[(sd + k + q) % CARC.length];
            box3(
              c,
              bx + W * 0.05 + q * W * 0.12,
              by + bd - W * 0.18,
              W * 0.08,
              W * 0.14,
              k * fh + fh * 0.25,
              W * 0.04,
              cc,
              shade(cc, -0.2),
              0
            );
          }
      }
      box3(c, bx, by, bw, bd, fl * fh, fh * 0.25, '#b9bcc0', '#8a939c', 0);
      faceDo(c, bx, by, bw, bd, () => {
        c.fillStyle = tc[0];
        c.fillRect(bx, by + bd - fl * fh - fh * 0.25, bw, fh * 0.12);
      });
      const ps = P(bx + bw * 0.85, by + bd * 0.9, fl * fh + fh * 0.25);
      seg(
        c,
        P(bx + bw * 0.85, by + bd * 0.9, fl * fh + fh * 0.25),
        P(bx + bw * 0.85, by + bd * 0.9, fl * fh + fh * 0.25 + W * 0.12),
        '#555',
        Math.max(1, S * 0.025)
      );
      scr(c, () => {
        const q = [ps[0], ps[1] - W * 0.18];
        c.fillStyle = '#2a6cd0';
        c.fillRect(q[0] - W * 0.05, q[1] - W * 0.05, W * 0.1, W * 0.1);
        c.fillStyle = '#ffffff';
        c.font = '700 ' + Math.max(6, W * 0.08) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('P', q[0], q[1] + W * 0.03);
      });
    });
    D.add(X(0.88), Y(0.5), () => {
      box3(c, X(0.8), Y(0.4), W * 0.15, W * 0.2, 0, fl * fh + fh * 0.25, '#c9ced3', '#9aa0a8', 0);
      for (let k = 1; k <= fl; k++)
        box3(c, X(0.8), Y(0.4), W * 0.15, W * 0.2, k * fh, W * 0.01, '#f5c518', '#d9a90f', 0);
    });
    players(X(0.5), Y(0.93), W * 0.3, W * 0.03, 4, [tc[0], tc[1]]);
  } else {
    /* shuttle bus terminal: a canopy over bus bays, buses in team colours coming and going, a queue of fans and an info sign */ Rc(
      c,
      X(0.05),
      Y(0.05),
      W * 0.9,
      W * 0.9,
      '#8a939c'
    );
    for (let k = 0; k < 3; k++)
      Rc(c, X(0.1), Y(0.18 + k * 0.25), W * 0.8, Math.max(0.6, S * 0.015), '#f5c518');
    D.add(X(0.5), Y(0.12), () => {
      for (const fx of [0.12, 0.5, 0.88])
        seg(c, P(X(fx), Y(0.12), 0), P(X(fx), Y(0.12), W * 0.2), '#9aa0a8', Math.max(1, S * 0.025));
      box3(c, X(0.08), Y(0.06), W * 0.84, W * 0.14, W * 0.2, W * 0.02, '#ffffff', '#dfe3e7', 0);
      faceDo(c, X(0.08), Y(0.06), W * 0.84, W * 0.14, () => {
        c.fillStyle = tc[0];
        c.fillRect(X(0.08), Y(0.2) - W * 0.22, W * 0.84, W * 0.02);
      });
    });
    for (let k = 0; k < 3; k++) {
      const ph = (t * 0.05 + k / 3) % 1,
        bx = X(0.1) + (ph < 0.15 ? (0.15 - ph) * W * 3 : ph > 0.85 ? -(ph - 0.85) * W * 3 : 0) + W * 0.1 * k,
        by = Y(0.25 + k * 0.25);
      D.add(bx + W * 0.25, by + W * 0.08, () => {
        const col = k % 2 ? tc[0] : '#f2f2f2';
        box3(c, bx, by, W * 0.5, W * 0.12, S * 0.03, W * 0.14, col, shade(col, -0.15), 0);
        faceDo(c, bx, by, W * 0.5, W * 0.12, () => {
          c.fillStyle = 'rgba(140,200,235,.95)';
          c.fillRect(bx + W * 0.03, by + W * 0.12 - S * 0.03 - W * 0.11, W * 0.44, W * 0.05);
          c.fillStyle = k % 2 ? tc[1] : tc[0];
          c.fillRect(bx, by + W * 0.12 - S * 0.03 - W * 0.04, W * 0.5, W * 0.015);
        });
        for (const f of [0.15, 0.8])
          cyl(c, bx + W * 0.5 * f, by + W * 0.12, W * 0.025, W * 0.02, '#2b2f36', 0, 0);
      });
    }
    D.add(X(0.5), Y(0.14), () => {
      for (let k = 0; k < 8; k++)
        zPpl(c, X(0.15 + k * 0.09), Y(0.15), S, [tc[0], tc[1], '#2b2f36', '#3d8bfd'][k % 4]);
    });
    D.add(X(0.92), Y(0.92), () => {
      seg(c, P(X(0.92), Y(0.92), 0), P(X(0.92), Y(0.92), W * 0.25), '#555', Math.max(1, S * 0.025));
      box3(c, X(0.88), Y(0.91), W * 0.08, W * 0.02, W * 0.18, W * 0.1, '#2a6cd0', '#1f4fa8', 0);
    });
  }
}
function stadium3d(c, x, y, W, S, t) {
  lot(c, x, y, W, '#b9bdc2');
  const cx = x + W * 0.5,
    cy = y + W * 0.5,
    ro = [W * 0.46, W * 0.4],
    ri = [W * 0.29, W * 0.23],
    rm = [W * 0.38, W * 0.32],
    zT = W * 0.17,
    z1 = W * 0.03,
    n = 36,
    lw = Math.max(0.8, S * 0.015);
  for (const [a, b] of [
    [0.02, 0.02],
    [0.8, 0.02],
    [0.02, 0.86],
    [0.8, 0.86],
  ])
    for (let k = 0; k < 3; k++)
      miniCar(
        c,
        x + W * (a + k * 0.06),
        y + W * (b + 0.02),
        W * 0.04,
        W * 0.025,
        CONT[((k + a * 10) | 0) % 8],
        0
      );
  const pt = (r, a, z) => P(cx + Math.cos(a) * r[0], cy + Math.sin(a) * r[1], z),
    cy0 = P(cx, cy, 0)[1],
    segs = [];
  for (let k = 0; k < n; k++) {
    const a0 = (k / n) * Math.PI * 2,
      a1 = ((k + 1) / n) * Math.PI * 2,
      am = (a0 + a1) / 2;
    segs.push([a0, a1, am, pt(ro, am, 0)[1] < cy0, k]);
  }
  const flood = (fx, fy) => {
    seg(c, P(fx, fy, 0), P(fx, fy, W * 0.45), '#7d868f', Math.max(1.2, S * 0.035));
    box3(c, fx - W * 0.03, fy - W * 0.01, W * 0.06, W * 0.02, W * 0.45, W * 0.04, '#fff8c4', '#c9ccd1', 0);
  };
  const corners = [
    [0.06, 0.06],
    [0.94, 0.06],
    [0.06, 0.94],
    [0.94, 0.94],
  ].map(([a, b]) => [x + W * a, y + W * b]);
  for (const [fx, fy] of corners) if (P(fx, fy, 0)[1] < cy0) flood(fx, fy);
  prim(c, cx, cy, () => {
    c.fillStyle = '#8e949b';
    c.beginPath();
    c.ellipse(cx, cy, ri[0] + W * 0.01, ri[1] + W * 0.01, 0, 0, 7);
    c.fill();
    c.fillStyle = '#c94f3d';
    c.beginPath();
    c.ellipse(cx, cy, ri[0], ri[1], 0, 0, 7);
    c.fill();
    const fw = W * 0.42,
      fd = W * 0.3;
    c.fillStyle = '#4caf50';
    c.fillRect(cx - fw / 2, cy - fd / 2, fw, fd);
    c.fillStyle = '#5cbf5a';
    for (let k = 0; k < 10; k += 2) c.fillRect(cx - fw / 2 + (k * fw) / 10, cy - fd / 2, fw / 10, fd);
    c.strokeStyle = '#fff';
    c.lineWidth = lw;
    c.strokeRect(cx - fw / 2 + W * 0.01, cy - fd / 2 + W * 0.01, fw - W * 0.02, fd - W * 0.02);
    c.beginPath();
    c.moveTo(cx, cy - fd / 2 + W * 0.01);
    c.lineTo(cx, cy + fd / 2 - W * 0.01);
    c.stroke();
    c.beginPath();
    c.arc(cx, cy, W * 0.04, 0, 7);
    c.stroke();
    c.strokeRect(cx - fw / 2 + W * 0.01, cy - W * 0.07, W * 0.06, W * 0.14);
    c.strokeRect(cx + fw / 2 - W * 0.07, cy - W * 0.07, W * 0.06, W * 0.14);
  });
  for (let k = 0; k < 14; k++) {
    const a = t * 0.5 + k * 1.9,
      px = cx + Math.sin(a * 0.7 + k) * W * 0.16,
      py = cy + Math.cos(a * 0.9 + k * 2) * W * 0.11;
    Ci(c, px, py, W * 0.009, k < 7 ? '#e5484d' : '#3d8bfd');
  }
  Ci(c, cx + Math.sin(t * 1.3) * W * 0.15, cy + Math.sin(t * 1.7) * W * 0.1, W * 0.006, '#fff');
  for (const s2 of [-1, 1])
    box3(
      c,
      cx + s2 * W * 0.2 - W * 0.005,
      cy - W * 0.03,
      W * 0.01,
      W * 0.06,
      0,
      W * 0.025,
      '#fff',
      '#ddd',
      0
    );
  const home = '#2f6fd0',
    away = '#e5484d';
  scr(c, () => {
    for (const [a0, a1, am, bk, k] of segs)
      if (bk) {
        poly(
          c,
          [pt(ri, a0, z1), pt(ri, a1, z1), pt(ro, a1, zT), pt(ro, a0, zT)],
          k % 9 < 5 ? home : shade(home, 0.12)
        );
        for (let r = 1; r < 6; r++) {
          const f = r / 6,
            rr = [ri[0] + (ro[0] - ri[0]) * f, ri[1] + (ro[1] - ri[1]) * f],
            z = z1 + (zT - z1) * f;
          for (let m = 0; m < 3; m++) {
            const a = a0 + ((a1 - a0) * (m + 0.5)) / 3,
              q = pt(rr, a, z);
            c.fillStyle = CROWD[(k * 7 + r * 3 + m + (((t * 2) | 0) & (r === 3 ? 1 : 0))) % CROWD.length];
            c.fillRect(q[0] - 0.9, q[1] - 1.8, 1.8, 1.8);
          }
        }
        poly(c, [pt(ri, a0, 0), pt(ri, a1, 0), pt(ri, a1, z1), pt(ri, a0, z1)], '#7d868f');
      }
    for (const [a0, a1, am, bk] of segs)
      if (bk) {
        const zr = zT + W * 0.08;
        poly(
          c,
          [pt(ro, a0, zr), pt(ro, a1, zr), pt(rm, a1, zr - W * 0.015), pt(rm, a0, zr - W * 0.015)],
          'rgba(240,244,248,.93)'
        );
        const q0 = pt(ro, a0, zT),
          q1 = pt(ro, a0, zr);
        c.strokeStyle = '#c9ccd1';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(q0[0], q0[1]);
        c.lineTo(q1[0], q1[1]);
        c.stroke();
      }
  });
  {
    let ba = 0,
      by2 = 1e9;
    for (const [, , am] of segs) {
      const yy = pt(ro, am, 0)[1];
      if (yy < by2) {
        by2 = yy;
        ba = am;
      }
    }
    const bx = cx + Math.cos(ba) * ro[0] * 1.02,
      byy = cy + Math.sin(ba) * ro[1] * 1.02;
    seg(c, P(bx, byy, 0), P(bx, byy, zT + W * 0.1), '#555', Math.max(1, S * 0.03));
    box3(c, bx - W * 0.09, byy - W * 0.01, W * 0.18, W * 0.02, zT + W * 0.1, W * 0.09, '#222', '#333', 0);
    const q = P(bx, byy + W * 0.01, zT + W * 0.145);
    scr(c, () => {
      c.fillStyle = ((t * 2) | 0) % 2 ? '#ffd23f' : '#7fe0ff';
      c.font = '700 ' + Math.max(5, W * 0.035) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('2 - 1', q[0], q[1]);
    });
  }
  scr(c, () => {
    for (const [a0, a1, am, bk, k] of segs)
      if (!bk) {
        const col = Math.cos(am) > 0 ? '#d9dde1' : '#bcc2c9';
        poly(c, [pt(ro, a0, 0), pt(ro, a1, 0), pt(ro, a1, zT), pt(ro, a0, zT)], col);
        const ar = [ro[0] * 1.001, ro[1] * 1.001],
          m0 = a0 + (a1 - a0) * 0.25,
          m1 = a0 + (a1 - a0) * 0.75;
        poly(c, [pt(ar, m0, 0), pt(ar, m1, 0), pt(ar, m1, zT * 0.35), pt(ar, m0, zT * 0.35)], '#5a6068');
        poly(
          c,
          [pt(ar, a0, zT * 0.72), pt(ar, a1, zT * 0.72), pt(ar, a1, zT * 0.84), pt(ar, a0, zT * 0.84)],
          k % 2 ? home : away
        );
        poly(
          c,
          [
            pt(ro, a0, zT),
            pt(ro, a1, zT),
            pt([ro[0] * 0.94, ro[1] * 0.94], a1, zT),
            pt([ro[0] * 0.94, ro[1] * 0.94], a0, zT),
          ],
          '#eef1f4'
        );
        if (k % 6 === 0) {
          const p = pt(ro, am, zT),
            q = pt(ro, am, zT + W * 0.09),
            w = Math.sin(t * 3 + k) * W * 0.01;
          c.strokeStyle = '#ddd';
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(p[0], p[1]);
          c.lineTo(q[0], q[1]);
          c.stroke();
          c.fillStyle = k % 12 ? home : away;
          c.beginPath();
          c.moveTo(q[0], q[1]);
          c.lineTo(q[0] + W * 0.05, q[1] + W * 0.01 + w);
          c.lineTo(q[0], q[1] + W * 0.025);
          c.fill();
        }
      }
  });
  for (const [fx, fy] of corners) if (P(fx, fy, 0)[1] >= cy0) flood(fx, fy);
  for (let k = 0; k < 6; k++) {
    const u = (t * 0.04 + k / 6) % 1;
    Ci(c, x + W * (0.1 + u * 0.8), y + W * 0.97, W * 0.008, CROWD[k % CROWD.length]);
  }
}
function drawStadiumBuilding(c, x, y, W, S, t) {
  if (W >= S * 3.5) {
    stadium3d(c, x, y, W, S, t);
    return;
  }
  sportsGround(c, x, y, W, S, t);
  return;
  lot(c, x, y, W, '#b9bdc2');
  c.fillStyle = '#8e949b';
  c.beginPath();
  c.ellipse(x + W * 0.5, y + W * 0.52, W * 0.47, W * 0.4, 0, 0, 7);
  c.fill();
  c.fillStyle = '#c94f3d';
  c.beginPath();
  c.ellipse(x + W * 0.5, y + W * 0.52, W * 0.42, W * 0.35, 0, 0, 7);
  c.fill();
  c.fillStyle = '#4caf50';
  c.beginPath();
  c.ellipse(x + W * 0.5, y + W * 0.52, W * 0.3, W * 0.23, 0, 0, 7);
  c.fill();
  c.strokeStyle = '#fff';
  c.lineWidth = Math.max(1, W * 0.008);
  c.beginPath();
  c.moveTo(x + W * 0.5, y + W * 0.29);
  c.lineTo(x + W * 0.5, y + W * 0.75);
  c.stroke();
  c.beginPath();
  c.arc(x + W * 0.5, y + W * 0.52, W * 0.06, 0, 7);
  c.stroke();
  for (let k = 0; k < 12; k++) {
    const a = k * 0.524;
    Ci(
      c,
      x + W * 0.5 + Math.cos(a) * W * 0.36,
      y + W * 0.52 + Math.sin(a) * W * 0.3,
      W * 0.012,
      ['#fff', '#f5c518', '#3d8bfd'][(k + Math.floor(t * 3)) % 3]
    );
  }
  for (const [a, b] of [
    [0.08, 0.08],
    [0.92, 0.08],
    [0.08, 0.94],
    [0.92, 0.94],
  ]) {
    Rc(c, x + W * a - W * 0.01, y + W * b - W * 0.06, W * 0.02, W * 0.08, '#666');
    Rc(c, x + W * a - W * 0.03, y + W * b - W * 0.08, W * 0.06, W * 0.03, '#fff8c4');
  }
}
