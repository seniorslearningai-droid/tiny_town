const CROWD = ['#e5484d', '#f5c518', '#ffffff', '#3d8bfd', '#f0c8a0', '#3fb85c', '#7a5cd6'];
/* small sports ground: a striped pitch with goals and players, a covered main stand full of fans, an open terrace, a clubhouse in team colours, a scoreboard, turnstiles with a queue and four floodlights */
function sportsGround(c, x, y, W, S, t) {
  const D = createDrawQueue(),
    X = (f) => x + W * f,
    Y = (f) => y + W * f,
    tc = zTeam(((x * 7 + y * 13) | 0) & 1023),
    lw2 = Math.max(0.8, S * 0.02);
  Rc(c, x, y, W, W, '#c9ccd1');
  Rc(c, X(0.1), Y(0.2), W * 0.8, W * 0.48, '#5fb84a');
  for (let k = 0; k < 8; k++) if (k % 2) Rc(c, X(0.1) + W * 0.1 * k, Y(0.2), W * 0.1, W * 0.48, '#6fc455');
  setM(c, GM);
  c.strokeStyle = '#ffffff';
  c.lineWidth = Math.max(0.8, S * 0.02);
  c.strokeRect(X(0.13), Y(0.23), W * 0.74, W * 0.42);
  c.beginPath();
  c.moveTo(X(0.5), Y(0.23));
  c.lineTo(X(0.5), Y(0.65));
  c.stroke();
  c.beginPath();
  c.ellipse(X(0.5), Y(0.44), W * 0.07, W * 0.07, 0, 0, 7);
  c.stroke();
  c.strokeRect(X(0.13), Y(0.34), W * 0.1, W * 0.2);
  c.strokeRect(X(0.77), Y(0.34), W * 0.1, W * 0.2);
  for (const fx of [0.13, 0.87])
    D.add(X(fx), Y(0.44), () => {
      seg(c, P(X(fx), Y(0.4), 0), P(X(fx), Y(0.4), W * 0.06), '#ffffff', lw2);
      seg(c, P(X(fx), Y(0.48), 0), P(X(fx), Y(0.48), W * 0.06), '#ffffff', lw2);
      seg(c, P(X(fx), Y(0.4), W * 0.06), P(X(fx), Y(0.48), W * 0.06), '#ffffff', lw2);
    });
  for (let k = 0; k < 10; k++) {
    const an = t * (0.3 + hh(k, 860) * 0.5) * (k % 2 ? 1 : -1) + k,
      px = X(0.5) + Math.cos(an) * W * 0.3 * (0.3 + 0.7 * hh(k, 861)),
      py = Y(0.44) + Math.sin(an * 1.3) * W * 0.17 * (0.3 + 0.7 * hh(k, 862));
    D.add(px, py, () => zPpl(c, px, py, S, k === 9 ? '#f5c518' : k % 2 ? tc[0] : '#ffffff'));
  }
  {
    const bu = (t * 0.15) % 1,
      bx = X(0.2 + 0.6 * Math.abs(Math.sin(t * 0.7))),
      by = Y(0.44 + 0.15 * Math.sin(t * 1.1));
    D.add(bx, by, () =>
      sdot(c, P(bx, by, S * 0.03 + Math.abs(Math.sin(t * 3)) * S * 0.1), Math.max(1, S * 0.025), '#ffffff')
    );
  }
  D.add(X(0.5), Y(0.14), () => {
    for (let r = 0; r < 4; r++)
      box3(
        c,
        X(0.1),
        Y(0.04) + r * W * 0.03,
        W * 0.8,
        W * 0.03,
        0,
        W * (0.12 - r * 0.025),
        r % 2 ? tc[0] : shade(tc[0], 0.2),
        shade(tc[0], -0.25),
        0
      );
    for (let k = 0; k < 40; k++) {
      const fx = 0.11 + (k % 20) * 0.04,
        r = (k / 20) | 0;
      sdot(
        c,
        P(
          X(fx),
          Y(0.06) + r * W * 0.03,
          W * (0.11 - r * 0.025) + S * 0.03 + ((t * 3 + k) % 2 < 1 && hh(k, 863) < 0.3 ? S * 0.03 : 0)
        ),
        Math.max(1, S * 0.025),
        ['#ffffff', tc[0], tc[1], '#f5c518', '#e8b88a'][k % 5]
      );
    }
    for (const fx of [0.12, 0.5, 0.88])
      seg(c, P(X(fx), Y(0.05), 0), P(X(fx), Y(0.05), W * 0.2), '#9aa0a8', lw2);
    box3(c, X(0.1), Y(0.03), W * 0.8, W * 0.14, W * 0.2, W * 0.02, '#e6eaee', '#c9ced3', 0);
    faceDo(c, X(0.1), Y(0.03), W * 0.8, W * 0.14, () => {
      c.fillStyle = tc[0];
      c.fillRect(X(0.1), Y(0.17) - W * 0.22, W * 0.8, W * 0.02);
    });
  });
  D.add(X(0.95), Y(0.44), () => {
    for (let r = 0; r < 3; r++)
      box3(
        c,
        X(0.92) - r * W * 0.0 + r * W * 0.025,
        Y(0.22),
        W * 0.025,
        W * 0.44,
        0,
        W * (0.03 + r * 0.03),
        '#b9bcc0',
        '#9aa0a8',
        0
      );
    for (let k = 0; k < 12; k++)
      sdot(
        c,
        P(X(0.94), Y(0.24 + k * 0.035), W * 0.07),
        Math.max(1, S * 0.025),
        [tc[0], tc[1], '#ffffff'][k % 3]
      );
  });
  D.add(X(0.25), Y(0.86), () => {
    box3(c, X(0.06), Y(0.76), W * 0.36, W * 0.16, 0, W * 0.16, '#f2f2f2', '#dfe3e7', 1);
    gable(c, X(0.06), Y(0.76), W * 0.36, W * 0.16, W * 0.16, W * 0.07, tc[0], shade(tc[0], -0.2), '#f2f2f2');
    faceDo(c, X(0.06), Y(0.76), W * 0.36, W * 0.16, () => {
      const fy = Y(0.92);
      c.fillStyle = tc[0];
      c.fillRect(X(0.06), fy - W * 0.15, W * 0.36, W * 0.03);
      c.fillStyle = '#bfe0f5';
      for (let k = 0; k < 3; k++) c.fillRect(X(0.09 + k * 0.1), fy - W * 0.1, W * 0.06, W * 0.05);
      c.fillStyle = '#5d6670';
      c.fillRect(X(0.21), fy - W * 0.08, W * 0.04, W * 0.08);
    });
  });
  D.add(X(0.7), Y(0.8), () => {
    seg(c, P(X(0.7), Y(0.8), 0), P(X(0.7), Y(0.8), W * 0.22), '#555', lw2);
    seg(c, P(X(0.82), Y(0.8), 0), P(X(0.82), Y(0.8), W * 0.22), '#555', lw2);
    box3(c, X(0.68), Y(0.79), W * 0.16, W * 0.02, W * 0.22, W * 0.1, '#2b2f36', '#1d2026', 0);
    faceDo(c, X(0.68), Y(0.79), W * 0.16, W * 0.02, () => {
      c.fillStyle = '#ffd23f';
      c.font = '700 ' + Math.max(6, W * 0.06) + 'px Fredoka';
      c.textAlign = 'center';
      c.fillText((((t / 20) | 0) % 4) + '-' + (((t / 31) | 0) % 3), X(0.76), Y(0.81) - W * 0.25);
    });
  });
  for (let k = 0; k < 3; k++)
    D.add(X(0.5 + k * 0.05), Y(0.9), () =>
      box3(c, X(0.48 + k * 0.05), Y(0.88), W * 0.02, W * 0.04, 0, W * 0.05, '#9aa0a8', '#7d868f', 0)
    );
  D.add(X(0.55), Y(0.96), () => tpCrowd(c, X(0.55), Y(0.95), W * 0.08, W * 0.02, 5, t, x | 0, S));
  for (const [fx, fy] of [
    [0.04, 0.04],
    [0.96, 0.04],
    [0.04, 0.7],
    [0.96, 0.7],
  ])
    D.add(X(fx), Y(fy), () => {
      const h = W * 0.75;
      seg(c, P(X(fx), Y(fy), 0), P(X(fx), Y(fy), h), '#9aa3ab', Math.max(1, S * 0.035));
      box3(c, X(fx) - W * 0.05, Y(fy) - W * 0.01, W * 0.1, W * 0.02, h, W * 0.06, '#fff3b0', '#e6eaee', 0);
    });
  D.run();
}
