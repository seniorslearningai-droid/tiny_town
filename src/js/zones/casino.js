/* casino zone attractions: hotel tower, pool and cabanas, show theatre, parking garage, wedding chapel, fountain lake, nightclub, buffet hall */
function drawCasinoModule(c, v, x, y, W, S, t, sd, D, X, Y) {
  const on = ((t * 3) | 0) % 2,
    gold = '#e8c35a',
    gold2 = '#c9a227',
    pur = '#6b3fa0',
    pink = '#ff5ac8',
    lit = NIGHT ? '#ffe9a8' : '#f5e3a8';
  Rc(c, X(0.03), Y(0.03), W * 0.94, W * 0.94, '#4a3a66');
  for (const [fx, fy] of [
    [0.06, 0.94],
    [0.94, 0.06],
  ])
    D.add(X(fx), Y(fy), () => tpLamp(c, X(fx), Y(fy), S, t));
  if (v === 0) {
    /* hotel tower with a lit crown and a pool, palms at the door */ const th = W * 1.15,
      bx = X(0.15),
      by = Y(0.12),
      bw = W * 0.5,
      bd = W * 0.4,
      hc = ['#e8c35a', '#d9dde1', '#c9785a', '#1f3f6b'][sd % 4];
    D.add(X(0.4), Y(0.32), () => {
      box3(c, bx, by, bw, bd, 0, th, hc, shade(hc, -0.18), 1);
      owins(c, bx, by, bw, bd, 0, th, 1, lit);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = pink;
        c.font = '700 ' + Math.max(6, W * 0.06) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('HOTEL', bx + bw / 2, fy - th * 0.92);
      });
      box3(c, bx + bw * 0.1, by + bd * 0.1, bw * 0.8, bd * 0.8, th, W * 0.05, pur, pink, 0);
      box3(c, bx + bw * 0.3, by + bd * 0.3, bw * 0.4, bd * 0.4, th + W * 0.05, W * 0.06, gold, gold2, 0);
      const q = P(bx + bw / 2, by + bd / 2, th + W * 0.14);
      scr(c, () => {
        c.fillStyle = on ? pink : '#ffd23f';
        c.beginPath();
        c.arc(q[0], q[1], Math.max(2, S * 0.06), 0, 7);
        c.fill();
      });
    });
    Rc(c, X(0.12), Y(0.62), W * 0.6, W * 0.26, '#e8dcc0');
    RR(c, X(0.16), Y(0.66), W * 0.4, W * 0.16, S * 0.05, '#47b3ea');
    for (let k = 0; k < 4; k++)
      D.add(X(0.2 + k * 0.09), Y(0.86), () =>
        box3(c, X(0.18 + k * 0.09), Y(0.84), W * 0.06, W * 0.03, 0, S * 0.03, '#ffffff', '#d6d6d6', 0)
      );
    for (const [fx, fy] of [
      [0.8, 0.3],
      [0.82, 0.75],
    ])
      D.add(X(fx), Y(fy), () => zPalm(c, X(fx), Y(fy), S, t));
    D.add(X(0.7), Y(0.9), () => miniCar(c, X(0.6), Y(0.88), W * 0.22, W * 0.06, '#111111', 0));
  } else if (v === 1) {
    /* pool deck: a lagoon pool with an island bar, loungers, umbrellas, cabanas and palms */ Rc(
      c,
      X(0.06),
      Y(0.06),
      W * 0.88,
      W * 0.88,
      '#efe2c4'
    );
    setM(c, GM);
    c.fillStyle = '#47b3ea';
    c.beginPath();
    c.ellipse(X(0.48), Y(0.5), W * 0.3, W * 0.22, 0.3, 0, 7);
    c.fill();
    c.fillStyle = '#8fd8f8';
    c.beginPath();
    c.ellipse(X(0.46), Y(0.48), W * 0.22, W * 0.15, 0.3, 0, 7);
    c.fill();
    D.add(X(0.5), Y(0.5), () => {
      cyl(c, X(0.5), Y(0.5), W * 0.06, S * 0.08, '#c9a27a', 0, 0);
      zUmb(c, X(0.5), Y(0.5), W * 0.25, '#f5c518', t);
    });
    for (let k = 0; k < 5; k++) {
      const u = (t * 0.05 + k / 5) % 1,
        an = u * 6.283;
      sdot(
        c,
        P(X(0.48) + Math.cos(an) * W * 0.2, Y(0.5) + Math.sin(an) * W * 0.13, S * 0.01),
        Math.max(1, S * 0.025),
        '#e8b88a'
      );
    }
    for (let k = 0; k < 5; k++)
      D.add(X(0.12 + k * 0.15), Y(0.88), () => {
        box3(c, X(0.1 + k * 0.15), Y(0.85), W * 0.08, W * 0.04, 0, S * 0.03, '#ffffff', '#d6d6d6', 0);
        if (k % 2 === 0)
          zUmb(c, X(0.14 + k * 0.15), Y(0.82), W * 0.25, ['#e5484d', '#3d8bfd', '#f5c518'][k % 3], t);
      });
    for (let k = 0; k < 2; k++)
      D.add(X(0.85), Y(0.2 + k * 0.3), () => {
        box3(c, X(0.78), Y(0.12 + k * 0.3), W * 0.14, W * 0.14, 0, W * 0.12, '#ffffff', '#e6e6e6', 0);
        for (let q = 0; q < 4; q++)
          box3(
            c,
            X(0.77) + q * W * 0.04,
            Y(0.11 + k * 0.3),
            W * 0.04,
            W * 0.16,
            W * 0.12,
            W * 0.02,
            q % 2 ? '#ffffff' : '#ff5ac8',
            q % 2 ? '#e6e6e6' : '#c93f9c',
            0
          );
      });
    for (const [fx, fy] of [
      [0.1, 0.12],
      [0.12, 0.6],
      [0.7, 0.65],
    ])
      D.add(X(fx), Y(fy), () => zPalm(c, X(fx), Y(fy), S, t));
  } else if (v === 2) {
    /* show theatre: a big box with a lit marquee, a rotating billboard, chase lights and a queue */ const bx =
        X(0.08),
      by = Y(0.08),
      bw = W * 0.84,
      bd = W * 0.5,
      h = W * 0.38;
    D.add(X(0.5), Y(0.33), () => {
      box3(c, bx, by, bw, bd, 0, h, '#2a1d3d', '#3a2a55', 1);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#ffd23f';
        c.fillRect(bx + bw * 0.2, fy - h * 0.7, bw * 0.6, h * 0.3);
        c.fillStyle = '#2a1d3d';
        c.font = '700 ' + Math.max(6, W * 0.07) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('TONIGHT', bx + bw / 2, fy - h * 0.48);
        for (let k = 0; k < 30; k++) {
          c.fillStyle = (k + ((t * 6) | 0)) % 3 ? '#fff3a0' : pink;
          c.fillRect(bx + (bw * k) / 30, fy - h * 0.98, Math.max(1.2, S * 0.02), Math.max(1.2, S * 0.02));
          c.fillRect(bx + (bw * k) / 30, fy - h * 0.36, Math.max(1.2, S * 0.02), Math.max(1.2, S * 0.02));
        }
        c.fillStyle = '#d6457a';
        c.fillRect(bx + bw * 0.38, fy - h * 0.3, bw * 0.24, h * 0.3);
      });
      box3(c, bx, by, bw, bd, h, W * 0.02, gold, gold2, 0);
      const bb = ((t * 0.3) | 0) % 3;
      box3(
        c,
        bx + bw * 0.25,
        by + bd * 0.3,
        bw * 0.5,
        W * 0.04,
        h,
        W * 0.22,
        ['#e5484d', '#3d8bfd', '#3fb85c'][bb],
        '#2b2f36',
        0
      );
    });
    tpQueue(c, X(0.2), Y(0.66), W * 0.6, W * 0.12, S, t, sd);
    D.add(X(0.5), Y(0.86), () => tpCrowd(c, X(0.5), Y(0.86), W * 0.3, W * 0.06, 8, t, sd, S));
    for (const fx of [0.1, 0.9]) D.add(X(fx), Y(0.8), () => zPalm(c, X(fx), Y(0.8), S, t));
  } else if (v === 3) {
    /* parking garage: open decks with cars, a spiral ramp and a lit sign */ const bx = X(0.08),
      by = Y(0.1),
      bw = W * 0.7,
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
          if (hh(sd + k * 7, q + 830) < 0.7) {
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
      box3(
        c,
        bx + bw * 0.3,
        by + bd * 0.4,
        bw * 0.4,
        W * 0.05,
        fl * fh + fh * 0.25,
        W * 0.12,
        '#2a6cd0',
        '#1f4fa8',
        0
      );
    });
    D.add(X(0.88), Y(0.5), () => {
      cyl(c, X(0.88), Y(0.5), W * 0.1, fl * fh, '#c9ced3', 0, 0);
      for (let k = 1; k < fl; k++) cyl(c, X(0.88), Y(0.5), W * 0.105, W * 0.01, '#f5c518', 0, k * fh);
    });
    D.add(X(0.3), Y(0.93), () => miniCar(c, X(0.2), Y(0.9), W * 0.14, W * 0.05, CARC[sd % CARC.length], 0));
  } else if (v === 4) {
    /* wedding chapel: white chapel with a steeple, a neon heart, a flower arch, a limo and a wedding party */ const bx =
        X(0.2),
      by = Y(0.15),
      bw = W * 0.5,
      bd = W * 0.4,
      h = W * 0.22;
    Rc(c, X(0.1), Y(0.6), W * 0.8, W * 0.3, '#9fd67a');
    D.add(X(0.45), Y(0.35), () => {
      box3(c, bx, by, bw, bd, 0, h, '#ffffff', '#e9e4ef', 1);
      gable(c, bx, by, bw, bd, h, W * 0.14, '#f7a8c8', '#e07aa6', '#ffffff');
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = '#8a5a3c';
        c.fillRect(bx + bw * 0.42, fy - h * 0.6, bw * 0.16, h * 0.6);
        c.fillStyle = '#bfe0f5';
        c.fillRect(bx + bw * 0.15, fy - h * 0.7, bw * 0.1, h * 0.4);
        c.fillRect(bx + bw * 0.75, fy - h * 0.7, bw * 0.1, h * 0.4);
      });
      box3(c, bx + bw * 0.4, by + bd * 0.3, bw * 0.2, bw * 0.2, h, W * 0.2, '#ffffff', '#e9e4ef', 0);
      const sp = P(bx + bw * 0.5, by + bd * 0.3 + bw * 0.1, h + W * 0.42);
      const b0 = P(bx + bw * 0.4, by + bd * 0.3 + bw * 0.2, h + W * 0.2),
        b1 = P(bx + bw * 0.6, by + bd * 0.3 + bw * 0.2, h + W * 0.2);
      scr(c, () => {
        c.fillStyle = '#f7a8c8';
        c.beginPath();
        c.moveTo(b0[0], b0[1]);
        c.lineTo(b1[0], b1[1]);
        c.lineTo(sp[0], sp[1]);
        c.fill();
      });
      const hp = P(X(0.85), Y(0.4), W * 0.45);
      seg(c, P(X(0.85), Y(0.4), 0), P(X(0.85), Y(0.4), W * 0.38), '#c9a227', Math.max(1, S * 0.03));
      scr(c, () => {
        c.fillStyle = on ? pink : '#e5484d';
        const r = Math.max(3, W * 0.06);
        c.beginPath();
        c.moveTo(hp[0], hp[1] + r);
        c.bezierCurveTo(
          hp[0] - r * 1.6,
          hp[1] - r * 0.2,
          hp[0] - r * 0.6,
          hp[1] - r * 1.4,
          hp[0],
          hp[1] - r * 0.4
        );
        c.bezierCurveTo(hp[0] + r * 0.6, hp[1] - r * 1.4, hp[0] + r * 1.6, hp[1] - r * 0.2, hp[0], hp[1] + r);
        c.fill();
      });
    });
    D.add(X(0.45), Y(0.7), () => {
      for (const ex of [0, 1])
        seg(
          c,
          P(X(0.37 + ex * 0.16), Y(0.7), 0),
          P(X(0.37 + ex * 0.16), Y(0.7), W * 0.18),
          '#ffffff',
          Math.max(1, S * 0.03)
        );
      for (let k = 0; k < 7; k++) {
        const u = k / 6;
        sdot(
          c,
          P(X(0.37 + u * 0.16), Y(0.7), W * (0.18 + 0.05 * Math.sin(u * Math.PI))),
          Math.max(1.2, S * 0.035),
          ['#ff8fa3', '#ffffff', '#f7a8c8'][k % 3]
        );
      }
    });
    D.add(X(0.45), Y(0.8), () => {
      zPpl(c, X(0.43), Y(0.78), S, '#ffffff');
      zPpl(c, X(0.48), Y(0.78), S, '#2b2f36');
      for (let k = 0; k < 4; k++)
        zPpl(c, X(0.3 + k * 0.1), Y(0.88), S, ['#f7a8c8', '#3d8bfd', '#2b2f36', '#f5c518'][k]);
    });
    D.add(X(0.8), Y(0.9), () => miniCar(c, X(0.62), Y(0.88), W * 0.28, W * 0.06, '#ffffff', 0));
  } else if (v === 5) {
    /* fountain lake: a balustraded lake with dancing water jets and a crowd watching */ Rc(
      c,
      X(0.06),
      Y(0.06),
      W * 0.88,
      W * 0.88,
      '#d9c38a'
    );
    setM(c, GM);
    c.fillStyle = '#bfb6a5';
    c.beginPath();
    c.ellipse(X(0.5), Y(0.45), W * 0.4, W * 0.3, 0, 0, 7);
    c.fill();
    c.fillStyle = '#2f7fc0';
    c.beginPath();
    c.ellipse(X(0.5), Y(0.45), W * 0.37, W * 0.27, 0, 0, 7);
    c.fill();
    D.add(X(0.5), Y(0.45), () => {
      for (let k = 0; k < 14; k++) {
        const u = k / 13,
          px = X(0.2 + u * 0.6),
          py = Y(0.45 + Math.sin(u * 6.28 + t) * 0.08),
          hj = W * (0.08 + 0.3 * Math.abs(Math.sin(t * 1.8 + k * 0.5)));
        seg(c, P(px, py, 0), P(px, py, hj), 'rgba(220,240,255,.85)', Math.max(1, S * 0.025));
        sdot(
          c,
          P(px, py, hj),
          Math.max(1, S * 0.03),
          NIGHT ? ['#ff5ac8', '#7fd0ff', '#ffd23f'][k % 3] : 'rgba(255,255,255,.9)'
        );
      }
    });
    D.add(X(0.5), Y(0.88), () => tpCrowd(c, X(0.5), Y(0.86), W * 0.38, W * 0.06, 12, t, sd, S));
    for (const fx of [0.08, 0.92]) D.add(X(fx), Y(0.85), () => zPalm(c, X(fx), Y(0.85), S, t));
  } else if (v === 6) {
    /* nightclub: a black box with neon stripes, two sweeping searchlights and a queue behind a velvet rope */ const bx =
        X(0.12),
      by = Y(0.12),
      bw = W * 0.7,
      bd = W * 0.5,
      h = W * 0.3;
    D.add(X(0.47), Y(0.37), () => {
      box3(c, bx, by, bw, bd, 0, h, '#1d1b26', '#2b2836', 1);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        for (let k = 0; k < 3; k++) {
          c.fillStyle = ['#ff5ac8', '#7fd0ff', '#9b5cff'][(k + ((t * 2) | 0)) % 3];
          c.fillRect(bx, fy - h * (0.25 + k * 0.25), bw, Math.max(1.2, S * 0.025));
        }
        c.fillStyle = '#7fd0ff';
        c.font = '700 ' + Math.max(6, W * 0.07) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('CLUB', bx + bw * 0.5, fy - h * 0.55);
        c.fillStyle = '#000';
        c.fillRect(bx + bw * 0.45, fy - h * 0.35, bw * 0.12, h * 0.35);
      });
      for (const [k, ox] of [
        [0, 0.25],
        [1, 0.75],
      ]) {
        const q = P(bx + bw * ox, by + bd * 0.5, h),
          an = -Math.PI / 2 + Math.sin(t * 0.8 + k * 2) * 0.6;
        scr(c, () => {
          c.strokeStyle = NIGHT ? 'rgba(200,230,255,.35)' : 'rgba(200,230,255,.15)';
          c.lineWidth = Math.max(2, S * 0.08);
          c.beginPath();
          c.moveTo(q[0], q[1]);
          c.lineTo(q[0] + Math.cos(an) * S * 3, q[1] + Math.sin(an) * S * 3);
          c.stroke();
        });
      }
    });
    D.add(X(0.6), Y(0.78), () => {
      for (let k = 0; k < 6; k++)
        seg(
          c,
          P(X(0.3 + k * 0.08), Y(0.72), 0),
          P(X(0.3 + k * 0.08), Y(0.72), S * 0.08),
          '#c9a227',
          Math.max(0.8, S * 0.02)
        );
      seg(c, P(X(0.3), Y(0.72), S * 0.07), P(X(0.7), Y(0.72), S * 0.07), '#c0392b', Math.max(1, S * 0.025));
      for (let k = 0; k < 6; k++)
        zPpl(
          c,
          X(0.3 + k * 0.08),
          Y(0.8),
          S,
          ['#ff5ac8', '#2b2f36', '#f5c518', '#7a5cd6', '#ffffff', '#e5484d'][k]
        );
    });
  } else {
    /* buffet hall: a gold box with a giant spinning chip on the roof and a neon BUFFET sign, diners on a terrace */ const bx =
        X(0.1),
      by = Y(0.15),
      bw = W * 0.75,
      bd = W * 0.45,
      h = W * 0.24;
    D.add(X(0.47), Y(0.37), () => {
      box3(c, bx, by, bw, bd, 0, h, gold, gold2, 1);
      owins(c, bx, by, bw, bd, 0, h, 0, lit);
      faceDo(c, bx, by, bw, bd, () => {
        const fy = by + bd;
        c.fillStyle = pur;
        c.fillRect(bx + bw * 0.2, fy - h * 0.95, bw * 0.6, h * 0.3);
        c.fillStyle = on ? '#fff3a0' : pink;
        c.font = '700 ' + Math.max(6, W * 0.065) + 'px Fredoka';
        c.textAlign = 'center';
        c.fillText('BUFFET', bx + bw / 2, fy - h * 0.72);
      });
      const cq = P(bx + bw * 0.5, by + bd * 0.5, h + W * 0.22),
        rw = W * 0.14 * Math.abs(Math.cos(t * 1.2)) + S * 0.02;
      seg(
        c,
        P(bx + bw * 0.5, by + bd * 0.5, h),
        P(bx + bw * 0.5, by + bd * 0.5, h + W * 0.1),
        '#c9a227',
        Math.max(1, S * 0.03)
      );
      scr(c, () => {
        c.fillStyle = '#e5484d';
        c.beginPath();
        c.ellipse(cq[0], cq[1], rw, W * 0.14, 0, 0, 7);
        c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.ellipse(cq[0], cq[1], rw * 0.6, W * 0.085, 0, 0, 7);
        c.fill();
        c.fillStyle = '#e5484d';
        c.beginPath();
        c.ellipse(cq[0], cq[1], rw * 0.4, W * 0.055, 0, 0, 7);
        c.fill();
      });
    });
    for (let k = 0; k < 3; k++)
      D.add(X(0.25 + k * 0.25), Y(0.82), () => {
        cyl(c, X(0.25 + k * 0.25), Y(0.82), W * 0.04, S * 0.08, '#ffffff');
        zUmb(c, X(0.25 + k * 0.25), Y(0.82), W * 0.25, [pink, '#ffd23f', '#7fd0ff'][k], t);
      });
    D.add(X(0.5), Y(0.9), () => tpCrowd(c, X(0.5), Y(0.9), W * 0.35, W * 0.04, 6, t, sd, S));
  }
}
function drawCasinoBuilding(c, x, y, W, S, t) {
  lot(c, x, y, W, '#3a2d52');
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + W * f,
    on = ((t * 3) | 0) % 2,
    lw2 = Math.max(1, S * 0.025);
  /* casino resort: hotel tower with a lit crown, a gaming podium with marquee lights, a porte-cochere drop-off, a dancing fountain, palms and the pylon sign */
  Rc(c, X(0.04), Y(0.58), W * 0.8, W * 0.38, '#2f2540');
  Rc(c, X(0.3), Y(0.56), W * 0.26, W * 0.4, '#4a3a66'); // forecourt and driveway
  setM(c, GM);
  c.fillStyle = '#bfb6a5';
  c.beginPath();
  c.ellipse(X(0.62), Y(0.8), W * 0.17, W * 0.1, 0, 0, 7);
  c.fill();
  c.fillStyle = '#3f8fd0';
  c.beginPath();
  c.ellipse(X(0.62), Y(0.8), W * 0.15, W * 0.085, 0, 0, 7);
  c.fill();
  D.add(X(0.62), Y(0.8), () => {
    const lwj = Math.max(1, S * 0.02);
    for (let k = 0; k < 9; k++) {
      const u = k / 8,
        px = X(0.5 + u * 0.24),
        py = Y(0.8 + Math.sin(u * 6.28) * 0.03),
        hj = W * (0.08 + 0.14 * Math.abs(Math.sin(t * 2.2 + k * 0.7)));
      seg(c, P(px, py, 0), P(px, py, hj), 'rgba(220,240,255,.85)', lwj);
    }
  }); // fountain show
  const palm = (fx, fy) =>
    D.add(X(fx), Y(fy), () => {
      const px = X(fx),
        py = Y(fy),
        h = W * 0.3;
      seg(c, P(px, py, 0), P(px + W * 0.01, py, h), '#8a5f3a', Math.max(1, S * 0.035));
      const q = P(px + W * 0.01, py, h);
      scr(c, () => {
        c.fillStyle = '#3fa860';
        for (let k = 0; k < 6; k++) {
          const an = (k / 6) * 6.283 + Math.sin(t + fx * 9) * 0.1;
          c.beginPath();
          c.ellipse(
            q[0] + Math.cos(an) * S * 0.14,
            q[1] + Math.sin(an) * S * 0.06,
            S * 0.14,
            S * 0.04,
            an,
            0,
            7
          );
          c.fill();
        }
      });
    });
  for (const [fx, fy] of [
    [0.08, 0.66],
    [0.08, 0.9],
    [0.24, 0.92],
    [0.88, 0.66],
    [0.9, 0.9],
  ])
    palm(fx, fy);
  D.add(X(0.24), Y(0.18), () => {
    const th = W * 0.85,
      bx = X(0.08),
      by = Y(0.06),
      bw = W * 0.32,
      bd = W * 0.22;
    box3(c, bx, by, bw, bd, 0, th, '#e8c35a', '#c9a227', 1);
    owins(c, bx, by, bw, bd, 0, th, 1, NIGHT ? '#ffe9a8' : '#f5e3a8');
    box3(c, bx + bw * 0.15, by + bd * 0.15, bw * 0.7, bd * 0.7, th, W * 0.1, '#6b3fa0', '#ff5ac8', 0);
    box3(
      c,
      bx + bw * 0.35,
      by + bd * 0.35,
      bw * 0.3,
      bd * 0.3,
      th + W * 0.1,
      W * 0.08,
      '#ffd23f',
      '#c9a227',
      0
    );
    const q = P(bx + bw / 2, by + bd / 2, th + W * 0.18);
    scr(c, () => {
      c.fillStyle = on ? '#ff5ac8' : '#ffd23f';
      c.beginPath();
      c.arc(q[0], q[1], Math.max(2, S * 0.06), 0, 7);
      c.fill();
    });
  }); // hotel tower with a lit crown
  D.add(X(0.52), Y(0.16), () => {
    box3(c, X(0.42), Y(0.06), W * 0.2, W * 0.18, 0, W * 0.58, '#d9b44a', '#b8932c', 1);
    owins(c, X(0.42), Y(0.06), W * 0.2, W * 0.18, 0, W * 0.58, 1, NIGHT ? '#ffe9a8' : '#f5e3a8');
  }); // second hotel wing
  D.add(X(0.42), Y(0.43), () => {
    const bx = X(0.05),
      by = Y(0.3),
      bw = W * 0.74,
      bd = W * 0.26,
      h = W * 0.26;
    box3(c, bx, by, bw, bd, 0, h, '#6b3fa0', '#4f2d7a', 1);
    faceDo(c, bx, by, bw, bd, () => {
      const fy = by + bd;
      c.fillStyle = '#ffd23f';
      c.fillRect(bx + bw * 0.36, fy - h * 0.55, bw * 0.28, h * 0.55);
      c.fillStyle = '#2a1d3d';
      c.fillRect(bx + bw * 0.4, fy - h * 0.45, bw * 0.2, h * 0.45);
      for (let k = 0; k < 22; k++) {
        c.fillStyle = (k + ((t * 6) | 0)) % 2 ? '#fff3a0' : '#ff5ac8';
        c.fillRect(bx + (bw * k) / 22, fy - h * 0.98, Math.max(1.2, S * 0.018), Math.max(1.2, S * 0.018));
      }
      c.fillStyle = on ? '#ff5ac8' : '#ffd23f';
      c.font = '700 ' + Math.max(6, W * 0.075) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText('CASINO', bx + bw / 2, fy - h * 0.65);
    });
    box3(c, bx, by, bw, bd, h, W * 0.02, '#ffd23f', '#c9a227', 0);
  }); // gaming podium with chase lights
  D.add(X(0.43), Y(0.62), () => {
    const z = W * 0.13;
    for (const [fx, fy] of [
      [0.32, 0.58],
      [0.54, 0.58],
      [0.32, 0.66],
      [0.54, 0.66],
    ])
      seg(c, P(X(fx), Y(fy), 0), P(X(fx), Y(fy), z), '#e8c35a', lw2);
    box3(c, X(0.3), Y(0.56), W * 0.26, W * 0.12, z, W * 0.03, '#ffd23f', '#c9a227', 0);
    miniCar(c, X(0.34), Y(0.6), W * 0.2, W * 0.05, '#111111', 0);
    if (hh(Math.floor(t / 7), 3) < 0.6) miniCar(c, X(0.36), Y(0.72), W * 0.1, W * 0.05, '#f5c518', 0);
  }); // porte-cochere with a limo and a taxi
  const sx = X(0.9),
    sy = Y(0.36);
  D.add(sx, sy, () => {
    seg(c, P(sx, sy, 0), P(sx, sy, W * 0.7), '#c9a227', Math.max(1.2, S * 0.03));
    box3(c, sx - W * 0.06, sy - W * 0.02, W * 0.12, W * 0.04, W * 0.62, W * 0.28, '#6b3fa0', '#ff5ac8', 0);
    for (let k = 0; k < 6; k++)
      cbLamp(
        c,
        sx,
        sy + W * 0.02,
        W * (0.64 + k * 0.045),
        (k + ((t * 5) | 0)) % 2 ? '#fff3a0' : '#ffd23f',
        1,
        S
      );
  }); // pylon sign
  if (NIGHT)
    for (const [fx, fy, ph] of [
      [0.12, 0.5, 0],
      [0.8, 0.5, 2],
    ])
      D.add(X(fx), Y(fy), () => {
        const q = P(X(fx), Y(fy), W * 0.27),
          an = -Math.PI / 2 + Math.sin(t * 0.6 + ph) * 0.5;
        scr(c, () => {
          const g = c.createLinearGradient(
            q[0],
            q[1],
            q[0] + Math.cos(an) * S * 4,
            q[1] + Math.sin(an) * S * 4
          );
          g.addColorStop(0, 'rgba(255,250,210,.45)');
          g.addColorStop(1, 'rgba(255,250,210,0)');
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(q[0], q[1]);
          c.lineTo(q[0] + Math.cos(an - 0.06) * S * 4, q[1] + Math.sin(an - 0.06) * S * 4);
          c.lineTo(q[0] + Math.cos(an + 0.06) * S * 4, q[1] + Math.sin(an + 0.06) * S * 4);
          c.fill();
        });
      }); // searchlights
  D.run();
}
