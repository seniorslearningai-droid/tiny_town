function apRole(C, u, v) {
  const y = apLay(C),
    lot = y.parking.get(u * 64 + v);
  if (lot && v >= 0 && v < C.W) return lot.role;
  const role = apBaseRole(C, u, v, y);
  if (role === 'carpark') return 'thangar';
  if (role === 'park' || role === 'mstorey' || role === 'garage' || role === 'lstay') return 'capron';
  return role;
}
function apBaseRole(C, u, v, y) {
  const s = C.stage,
    L = C.L,
    W = C.W;
  if (C.wing) {
    const { row, axis, arm } = C.wing;
    if (C.cols.includes(u) && v < C.transverse.L) return 'cross';
    if (v === row) return u < axis.L ? 'run' : 'capron';
    if (v === y.vl) return 'lane';
    if (v < row) {
      if (u === 2 || u === arm - 3) return 'taxc';
      if (v === 0 || v === row - 1) return 'buffer';
      if (u === 0 || u >= arm) return ['hangar', 'cdolly', 'plane', 'capron'][v % 4];
      if (u === arm - 1) return v % 3 === 0 ? 'plane' : 'stand';
      return v % 4 === 1 ? 'plane' : v % 4 === 3 ? 'cdolly' : 'stand';
    }
    if (v < C.transverse.L && u < arm) return v === y.vl + 1 ? 'capron' : 'cdolly';
  }
  if (C.pad) {
    if (C.cols.includes(u)) return 'cross';
    if (v < 0 || v >= W) return 'buffer';
    if (u < C.cols[C.cols.length - 1] && v >= 2 && v < W - (W >= 9 ? 2 : 0))
      return v === apLay(C).vl ? 'lane' : 'buffer';
  }
  if (v === 0) return 'run';
  if (y.rw2 && v === W - 1) return 'run';
  if (W >= 3 && s >= 2 && (v === 1 || (y.rw2 && v === W - 2))) return 'taxi';
  const tr = y.tr,
    top = y.top,
    inB = v >= top && v <= tr;
  if (inB && u >= y.tu && u < y.tu + y.tw) return 'tower';
  if (s === 1) {
    if (v !== tr) return apGA(C, u, v, y);
    const k = u - y.t0;
    return k === 0 ? 'term' : k === 1 ? 'hangar' : k === 2 ? 'sock' : k > 2 && u < y.e ? 'plane' : 'thangar';
  }
  const span = y.span,
    t0 = y.t0,
    mo = y.mono;
  if (mo && inB && (u === mo.m0 || u === mo.m0 + 1)) return v === tr ? 'monost' : 'tplaza';
  if (inB && u >= t0 && u < t0 + span) return 'term';
  if (y.heli.some((h) => h[0] === u && h[1] === v)) return 'heli';
  if (v === tr) {
    if (u >= L - 2) return mo ? (u === L - 1 ? 'mhang' : 'mhang0') : 'hangar';
    if (s === 4 && u === 0) return mo ? 'lstay' : 'garage';
    if (s >= 3 && u === t0 + span) return 'fuel';
  }
  if (mo && inB && u === mo.a) return v === tr ? 'monost' : 'hotel';
  if (mo && inB && v < tr && u === t0 + span) return 'mstorey';
  if (mo && inB && u === mo.a + 1 && v < tr) return 'rental';
  if (C.pad && inB && u === y.tu - 1) return 'garage';
  if (s >= 3 && inB && (u < y.tu || (u > t0 + span && u < L - 4)))
    return u === y.tu - 1 || u === t0 + span + 1 ? 'mstorey' : 'park';
  if (mo) {
    const pc = apPiers(C, y);
    if (pc && v >= pc.v0 && v < top && u <= pc.cols[0] - 3)
      return v === top - 1
        ? 'cshed'
        : v === top - 2
          ? 'cdolly'
          : v === top - 3 && u % 2 === 0 && u + 1 <= pc.cols[0] - 3
            ? 'freight'
            : 'capron';
  }
  if (mo) {
    const pc = apPiers(C, y);
    if (pc && v >= pc.v0 && v < top) {
      if (pc.cols.includes(u)) return v === pc.v0 ? 'apron' : v === pc.v0 + 1 ? 'sat' : 'pier';
      if (pc.cols.some((c) => Math.abs(c - u) === 1)) return 'apron';
    }
  }
  if (s >= 3 && !mo) {
    const pc = apPiers(C, y);
    if (pc && v >= pc.v0 && v < top) {
      if (pc.cols.includes(u)) return 'pier';
      if (pc.cols.includes(u - 1) || pc.cols.includes(u + 1)) return 'pgate';
    }
  }
  const vl = y.vl;
  if (mo && v === top - 1 && v > vl && (u === mo.m0 || u === mo.m0 + 1)) return 'apron';
  if (v === top - 1 && v > vl && u >= t0 && u < t0 + span)
    return y.pc
      ? (u - t0) % 2 === 1 && !y.pc.cols.some((c) => Math.abs(c - u) <= 2)
        ? 'gate'
        : 'apron'
      : (u - t0) % 2 === 0
        ? 'gate'
        : 'apron';
  if (s >= 3 && v === tr && u >= L - 4) return 'cargo';
  /* planes taxi along one lane in front of the gates; between it and the runway's taxiway lies grass, crossed by a few taxiways */
  if (v === vl) return 'lane';
  if (v < vl) return u === 1 || u === L - 2 || (L >= 14 && u === L >> 1) ? 'taxc' : 'grass';
  return v === top - 1 && (u < t0 || u >= t0 + span)
    ? hh(C.k * 7 + u * 3 + v, 5) < 0.4
      ? 'plane'
      : 'stand'
    : 'apron';
}
/* large airport extras: an airport hotel, a car rental lot, monorail stations and the plaza between the two terminals */
function apExtra(c, C, u, v, r, S, t, i) {
  if (r === 'sat') {
    /* round satellite terminal: a glass drum with a white roof, jet bridges going out all round and planes parked nose-in at each one; the walkway joins on the terminal side */
    const [cx, cy] = pRect(C, u, v, 0.5, 0, 0, 0),
      A = [0, 1, 2, 3, 4, 5].map((k) => ((k * 60 + 30) * Math.PI) / 180).filter((a) => Math.sin(a) < 0.9),
      wd = (du, dv) => (C.horiz ? [du, dv] : [dv, du]),
      AL = apAir(C),
      ab = u === apLay(C).pc.cols[0] ? 0 : 2,
      cl = (k) => AL[ab + (k % 2)][1];
    const gate = (a, k) => {
      const cs = Math.cos(a),
        sn = Math.sin(a),
        [b0x, b0y] = pRect(C, u, v, 0.5 + cs * 0.42, sn * 0.42, 0, 0);
      /* each gate goes round a cycle: pushed back by a tug, empty, the next plane taxis in, then fuel truck and baggage carts while it waits */
      const at = (rr, lat) => pRect(C, u, v, 0.5 + cs * rr - sn * lat, sn * rr + cs * lat, 0, 0),
        ph = (((t * 0.025 + hh(C.k + u * 7 + k, 33)) % 1) + 1) % 1,
        ez = (q) => q * q * (3 - 2 * q);
      let d = -1,
        tug = false;
      if (ph < 0.2) {
        d = ez(ph / 0.2) * 0.75;
        tug = true;
      } else if (ph < 0.32) d = -1;
      else if (ph < 0.45) d = (1 - ez((ph - 0.32) / 0.13)) * 0.75;
      else d = 0;
      /* the jet bridge swings out to the door once the plane has stopped, and pulls back in before it is pushed back */
      const ex =
          d === 0 && ph >= 0.45
            ? ph < 0.49
              ? ez((ph - 0.45) / 0.04)
              : ph > 0.95
                ? ez((1 - ph) / 0.05)
                : 1
            : 0,
        re = 0.58 + 0.32 * ex,
        [b1x, b1y] = pRect(C, u, v, 0.5 + cs * re, sn * re, 0, 0);
      seg(c, P(b0x, b0y, S * 0.13), P(b1x, b1y, S * 0.13), '#c9d2da', Math.max(1.5, S * 0.07));
      box3(c, b1x - S * 0.04, b1y - S * 0.04, S * 0.08, S * 0.08, S * 0.06, S * 0.1, '#e9eef2', '#aab3bd', 0);
      seg(c, P(b1x, b1y, 0), P(b1x, b1y, S * 0.07), '#5d636a', Math.max(1, S * 0.025));
      const [gx, gy] = pRect(C, u, v, 0.5 + cs * 0.5, sn * 0.5, 0, 0);
      box3(
        c,
        gx - S * 0.03,
        gy - S * 0.03,
        S * 0.06,
        S * 0.06,
        S * 0.2,
        S * 0.05,
        cl(k),
        shade(cl(k), -0.2),
        0
      );
      if (d >= 0 && hh(C.k + u * 7 + k, 32) < 0.85) {
        const [px2, py2] = at(1.12 + d, 0),
          [dx, dy] = wd(cs, sn);
        plane(c, px2, py2, S * 0.66, dx, dy, 0, cl(k), 0);
        if (tug) {
          const [tx, ty] = at(1.12 + d - 0.42, 0);
          box3(c, tx - S * 0.05, ty - S * 0.05, S * 0.1, S * 0.1, 0, S * 0.06, '#f5c518', '#c9a00f', 0);
        }
        if (d === 0) {
          if (ph > 0.5 && ph < 0.72) {
            const [fx, fy] = at(1.05, 0.42);
            box3(c, fx - S * 0.08, fy - S * 0.06, S * 0.16, S * 0.12, 0, S * 0.1, '#f2f2f2', '#c9ced3', 0);
            box3(
              c,
              fx - S * 0.04,
              fy - S * 0.05,
              S * 0.08,
              S * 0.1,
              S * 0.1,
              S * 0.03,
              '#3d8bfd',
              '#2f6fd0',
              0
            );
          }
          if (ph > 0.55 && ph < 0.92) {
            const [lx, ly] = at(1.3, -0.3);
            seg(c, P(lx, ly, 0), P(lx, ly, S * 0.14), '#2b2f36', Math.max(1, S * 0.03));
            for (let q = 0; q < 3; q++) {
              const [cx2, cy2] = at(1.5 + q * 0.14, -0.38);
              box3(
                c,
                cx2 - S * 0.04,
                cy2 - S * 0.035,
                S * 0.08,
                S * 0.07,
                S * 0.01,
                S * 0.06,
                q ? LIGHTC[(k + q) % 5] : '#f5c518',
                '#7d868f',
                0
              );
            }
          }
          const m = ((st.month % 12) + 12) % 12;
          if ((m === 11 || m <= 1) && k === 0) {
            const [ix, iy] = at(1.0, 0.5);
            box3(c, ix - S * 0.07, iy - S * 0.06, S * 0.14, S * 0.12, 0, S * 0.09, '#e5484d', '#c33a3f', 0);
            const tip = P(ix, iy, S * 0.42);
            seg(c, P(ix, iy, S * 0.09), tip, '#c9ced3', Math.max(1, S * 0.025));
            for (let q = 0; q < 6; q++) {
              const f = (t * 1.5 + q / 6) % 1,
                [sx, sy] = at(1.0 - f * 0.35, 0.5 - f * 0.3);
              c.globalAlpha = 0.5 * (1 - f);
              sdot(c, P(sx, sy, S * (0.42 - f * 0.2)), Math.max(1, S * 0.04), '#ffb347');
              c.globalAlpha = 1;
            }
          }
        }
      }
    };
    A.forEach((a, k) => {
      if (Math.sin(a) < 0) gate(a, k);
    });
    cyl(c, cx, cy, S * 0.46, S * 0.2, '#8fc3e8', 0, 0);
    cyl(c, cx, cy, S * 0.46, S * 0.04, '#e9eef2', 0, S * 0.2);
    cyl(c, cx, cy, S * 0.36, S * 0.06, '#f2f4f6', 0, S * 0.24);
    cyl(c, cx, cy, S * 0.1, S * 0.08, '#3d8bfd', 0, S * 0.3);
    const [kx, ky, kw, kh] = pRect(C, u, v, 0.26, 0.4, 0.48, 0.62);
    box3(c, kx, ky, kw, kh, S * 0.08, S * 0.22, '#e9eef2', '#9cc8e8', 0);
    A.forEach((a, k) => {
      if (Math.sin(a) >= 0) gate(a, k);
    });
    return;
  }
  if (r === 'hotel') {
    const [x, y, w, h] = pRect(C, u, v, 0.14, 0.14, 0.72, 0.72),
      th = S * 1.7;
    box3(c, x, y, w, h, 0, th, '#ece6da', '#6fa8d6', 1);
    owins(c, x, y, w, h, 0, th, 1, NIGHT ? '#ffe9a8' : '#dff0fb');
    box3(c, x - S * 0.03, y - S * 0.03, w + S * 0.06, h + S * 0.06, th, S * 0.06, '#c9ced3', '#9aa3ab', 0);
    box3(c, x + w * 0.25, y + h * 0.25, w * 0.5, h * 0.5, th + S * 0.06, S * 0.14, '#e5484d', '#c33a3f', 0);
    const [ex, ey, ew, eh] = pRect(C, u, v, 0.3, 0.86, 0.4, 0.1);
    box3(c, ex, ey, ew, eh, S * 0.14, S * 0.02, '#e5484d', '#c33a3f', 0);
    return;
  }
  if (r === 'lstay') {
    /* long-stay car park: rows of parked cars and a shuttle bus that calls at its shelter and runs to the terminals */
    for (let k = 0; k < 8; k++)
      if (hh(C.k + u * 3 + k, 48) < 0.8) {
        const [a, b, ww, dd] = pRect(C, u, v, 0.08 + (k % 4) * 0.22, 0.06 + ((k / 4) | 0) * 0.3, 0.14, 0.22);
        box3(c, a, b, ww, dd, 0, S * 0.06, CARC[(k + u) % CARC.length], '#555', 0);
      }
    const [sx, sy, sw, sh] = pRect(C, u, v, 0.55, 0.9, 0.32, 0.06);
    box3(c, sx, sy, sw, sh, 0, S * 0.15, '#cfe9f7', '#9cc8e8', 0);
    box3(
      c,
      sx - S * 0.01,
      sy - S * 0.02,
      sw + S * 0.02,
      sh + S * 0.04,
      S * 0.15,
      S * 0.02,
      '#3d8bfd',
      '#2f6fd0',
      0
    );
    const ph = (((t * 0.05 + C.k * 0.3) % 1) + 1) % 1;
    let bu = null;
    if (ph < 0.3) bu = 1.05 - (ph / 0.3) * 0.75;
    else if (ph < 0.6) bu = 0.3;
    else if (ph < 0.85) bu = 0.3 - ((ph - 0.6) / 0.25) * 1.4;
    if (bu != null && bu >= -0.02 && bu <= 0.6) {
      const [bx, by, bw, bh] = pRect(C, u, v, bu, 0.68, 0.4, 0.14);
      box3(c, bx, by, bw, bh, S * 0.02, S * 0.14, '#ffffff', '#3fb85c', 0);
      const [wx, wy, ww, wh] = pRect(C, u, v, bu + 0.02, 0.67, 0.36, 0.16);
      box3(c, wx, wy, ww, wh, S * 0.09, S * 0.03, '#2f3a45', '#9cc8e8', 0);
    }
    const [px2, py2] = pRect(C, u, v, 0.92, 0.62, 0, 0);
    seg(c, P(px2, py2, 0), P(px2, py2, S * 0.36), '#5d636a', Math.max(1, S * 0.025));
    const q = P(px2, py2, S * 0.36);
    scr(c, () => {
      const r = Math.max(3, S * 0.1);
      c.fillStyle = '#2f6fd0';
      c.fillRect(q[0] - r, q[1] - r * 2, r * 2, r * 2);
      if (r >= 5) {
        c.fillStyle = '#fff';
        c.font = 'bold ' + Math.round(r * 1.6) + 'px sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('P', q[0], q[1] - r);
      }
      if (S >= 60) {
        c.font = '700 ' + Math.round(S * 0.07) + 'px sans-serif';
        c.fillStyle = '#2f6fd0';
        c.fillText('LONG STAY', q[0], q[1] - r * 2 - S * 0.05);
      }
    });
    return;
  }
  if (r === 'rental') {
    for (let k = 0; k < 8; k++)
      if (hh(C.k + u * 5 + k, 50) < 0.85) {
        const [a, b, ww, dd] = pRect(C, u, v, 0.08 + (k % 4) * 0.22, 0.45 + ((k / 4) | 0) * 0.27, 0.14, 0.2);
        box3(c, a, b, ww, dd, 0, S * 0.06, ['#ffffff', '#f5c518', '#d9dde2'][k % 3], '#777', 0);
      }
    const [x, y, w, h] = pRect(C, u, v, 0.1, 0.08, 0.42, 0.3),
      th = S * 0.18;
    box3(c, x, y, w, h, 0, th, '#ffffff', '#e8eef2', 1);
    box3(c, x, y, w, h, th, S * 0.05, '#f5c518', '#d9a800', 0);
    for (const fu of [0.62, 0.78]) {
      const [fx, fy] = pRect(C, u, v, fu, 0.16, 0, 0);
      seg(c, P(fx, fy, 0), P(fx, fy, S * 0.3), '#9aa3ab', Math.max(1, S * 0.015));
      box3(c, fx, fy, S * 0.08, S * 0.01, S * 0.24, S * 0.06, fu < 0.7 ? '#f5c518' : '#3fb85c', '#888', 0);
    }
    return;
  }
  if (r === 'tplaza') {
    /* airport rail station: an open cut between the two terminals with platforms, a train that comes out from under one terminal and runs on under the other, and an arched glass roof */
    const y0 = apLay(C),
      a = y0.mono.m0,
      b = a + 2,
      ph = (((t * 0.03) % 1) + 1) % 1,
      ez = (q) => q * q * (3 - 2 * q),
      tl = 1.6;
    let p0;
    if (ph < 0.25) p0 = a - tl + ez(ph / 0.25) * (tl + 0.2);
    else if (ph < 0.6) p0 = a + 0.2;
    else if (ph < 0.85) p0 = a + 0.2 + ez((ph - 0.6) / 0.25) * (b - a - 0.2 + 0.05);
    else p0 = -99;
    for (let q = 0; q < 4; q++) {
      const s0 = p0 + q * 0.4,
        s1 = s0 + 0.37,
        c0 = Math.max(s0, u),
        c1 = Math.min(s1, u + 1);
      if (c1 <= c0 || c0 < a || c1 > b) continue;
      const [x, yy, w, h] = pRect(C, u, v, c0 - u, 0.4, c1 - c0, 0.2);
      box3(c, x, yy, w, h, 0, S * 0.12, '#f2f2f2', q === 0 || q === 3 ? '#e5484d' : '#3d8bfd', 0);
    }
    for (const fv of [0.3, 0.62]) {
      const [x, yy, w, h] = pRect(C, u, v, 0, fv, 1.01, 0.08);
      box3(c, x, yy, w, h, 0, S * 0.04, '#d9dde2', '#aab3bd', 0);
    }
    for (let q = 0; q < 3; q++) {
      const [ax, ay] = pRect(C, u, v, 0.15 + q * 0.35, 0.28, 0, 0),
        [bx, by] = pRect(C, u, v, 0.15 + q * 0.35, 0.72, 0, 0);
      seg(c, P(ax, ay, 0), P(ax, ay, S * 0.3), '#9aa3ab', Math.max(1, S * 0.02));
      seg(c, P(bx, by, 0), P(bx, by, S * 0.3), '#9aa3ab', Math.max(1, S * 0.02));
    }
    const [rx, ry, rw, rh] = pRect(C, u, v, -0.01, 0.26, 1.02, 0.5);
    c.globalAlpha = 0.55;
    box3(c, rx, ry, rw, rh, S * 0.3, S * 0.04, '#cfe9f7', '#a9d4ee', 0);
    c.globalAlpha = 1;
    for (let q = 0; q < 2; q++)
      zPpl(c, ...pRect(C, u, v, 0.3 + q * 0.4, 0.34 + q * 0.3, 0, 0), S * 0.8, CROWD[(u + q) % CROWD.length]);
    return;
  }
  /* cargo area: a long cargo shed with lorries at its loading docks, container dollies and tractors, freighters with their nose doors open, and a forklift */
  if (r === 'cshed') {
    const [x, y, w, h] = pRect(C, u, v, 0, 0.12, 1.01, 0.48);
    box3(c, x, y, w, h, 0, S * 0.38, '#d9dde2', '#aab3bd', 1);
    const [x2, y2, w2, h2] = pRect(C, u, v, 0, 0.12, 1.01, 0.48);
    box3(c, x2, y2, w2, h2, S * 0.38, S * 0.04, '#f28c28', '#c96f1c', 0);
    if (hh(C.k + u, 41) < 0.75) {
      const col = ['#3d8bfd', '#e5484d', '#3fb85c', '#f2f2f2'][(u + C.k) % 4],
        [tx, ty, tw, th2] = pRect(C, u, v, 0.25, 0.62, 0.5, 0.26);
      box3(c, tx, ty, tw, th2, S * 0.03, S * 0.16, col, shade(col, -0.2), 0);
      const [kx, ky, kw, kh] = pRect(C, u, v, 0.3, 0.88, 0.4, 0.1);
      box3(c, kx, ky, kw, kh, 0, S * 0.14, '#2b2f36', '#1d2026', 0);
    }
    return;
  }
  if (r === 'cdolly') {
    for (let q = 0; q < 3; q++) {
      if (hh(C.k + u * 5 + q, 42) < 0.35) continue;
      const [x, y] = pRect(C, u, v, 0.08 + q * 0.3, 0.6, 0, 0);
      box3(
        c,
        x,
        y,
        S * 0.22,
        S * 0.2,
        S * 0.03,
        S * 0.16,
        ['#c9ced3', '#b8bec5', '#d9dde2'][q],
        '#8a939c',
        0
      );
    }
    const f = (((t * 0.07 + u * 0.31) % 1) + 1) % 1;
    for (let q = 0; q < 4; q++) {
      const fu = f * 1.3 - 0.15 - q * 0.17;
      if (fu < 0 || fu > 1) continue;
      const [x, y] = pRect(C, u, v, fu, 0.22, 0, 0);
      if (!q) box3(c, x - S * 0.05, y - S * 0.04, S * 0.1, S * 0.08, 0, S * 0.07, '#f5c518', '#c9a00f', 0);
      else box3(c, x - S * 0.05, y - S * 0.05, S * 0.1, S * 0.1, S * 0.02, S * 0.09, '#c9ced3', '#8a939c', 0);
    }
    return;
  }
  if (r === 'capron') {
    if (hh(C.k + u * 3 + v, 43) < 0.5) {
      const f = (Math.sin(t * 0.5 + u) + 1) / 2,
        [x, y] = pRect(C, u, v, 0.2 + f * 0.6, 0.5, 0, 0);
      box3(c, x - S * 0.06, y - S * 0.05, S * 0.12, S * 0.1, 0, S * 0.08, '#f28c28', '#c96f1c', 0);
      seg(c, P(x, y, S * 0.08), P(x, y, S * 0.22), '#2b2f36', Math.max(1, S * 0.02));
      box3(c, x - S * 0.05, y - S * 0.05, S * 0.1, S * 0.1, S * 0.08, S * 0.08, '#c9ced3', '#8a939c', 0);
    }
    return;
  }
  if (r === 'freight') {
    const [x, y] = pRect(C, u, v, 1, 0.55, 0, 0),
      [dx, dy] = C.horiz ? [0, 1] : [1, 0],
      len = S * 1.15,
      col = ['#f28c28', '#6b4f37', '#ffffff', '#3d5a80'][(hh(C.k + u, 44) * 4) | 0];
    plane(c, x, y, len, dx, dy, 0, col, 0);
    const nx = x + dx * len * 0.52,
      ny = y + dy * len * 0.52;
    box3(c, nx - S * 0.06, ny - S * 0.06, S * 0.12, S * 0.12, S * 0.2, S * 0.12, col, shade(col, -0.2), 0);
    const [kx, ky] = pRect(C, u, v, 1, 1.05, 0, 0);
    box3(c, kx - S * 0.1, ky - S * 0.08, S * 0.2, S * 0.16, 0, S * 0.1, '#f5c518', '#c9a00f', 0);
    box3(c, kx - S * 0.08, ky - S * 0.06, S * 0.16, S * 0.12, S * 0.1, S * 0.04, '#c9ced3', '#8a939c', 0);
    return;
  }
  /* maintenance hangar: open to the taxiway, a plane inside with a work platform round its tail, and engineers */
  if (r === 'mhang0') return;
  if (r === 'mhang') {
    const n = apRole(C, u - 1, v) === 'mhang0' ? 2 : 1,
      R = (fu, fv, wu, wv) => pRect(C, u - n + 1, v, (fu * n) / 2, fv, (wu * n) / 2, wv),
      H = S * (n === 2 ? 0.62 : 0.45);
    let [x, y, w, h] = R(0.04, 0.06, 1.92, 0.04);
    box3(c, x, y, w, h, 0, H, '#c4ccd3', '#aab3bd', 0);
    [x, y, w, h] = R(0.04, 0.06, 0.05, 0.84);
    box3(c, x, y, w, h, 0, H, '#c4ccd3', '#aab3bd', 0);
    const [px2, py2] = R(1, 0.5, 0, 0),
      [dx, dy] = C.horiz ? [0, 1] : [1, 0];
    plane(c, px2, py2, S * (n === 2 ? 1.05 : 0.62), dx, dy, 0, '#ffffff', 0);
    const [tx, ty, tw, th2] = R(0.8, 0.1, 0.4, 0.22);
    box3(c, tx, ty, tw, th2, 0, S * 0.3, '#f28c28', '#c96f1c', 0);
    for (let q = 0; q < 2; q++) zPpl(c, ...R(0.5 + q * 0.9, 0.75, 0, 0), S * 0.8, '#f28c28');
    [x, y, w, h] = R(1.91, 0.06, 0.05, 0.84);
    box3(c, x, y, w, h, 0, H, '#c4ccd3', '#aab3bd', 0);
    [x, y, w, h] = R(0.02, 0.04, 1.96, 0.5);
    box3(c, x, y, w, h, H, S * 0.05, '#9aa3ab', '#7d868f', 0);
    for (let q = 0; q < 5; q++) {
      const [a1, b1] = R(0.04 + q * 0.47, 0.54, 0, 0),
        [a2, b2] = R(0.04 + q * 0.47, 0.9, 0, 0);
      seg(c, P(a1, b1, H), P(a2, b2, H), '#8a939c', Math.max(1, S * 0.02));
    }
    {
      const [a1, b1] = R(0.04, 0.9, 0, 0),
        [a2, b2] = R(1.96, 0.9, 0, 0);
      seg(c, P(a1, b1, H), P(a2, b2, H), '#8a939c', Math.max(1, S * 0.03));
    }
    return;
  }
  if (r === 'monost') {
    const ZM = S * 0.72,
      [x, y, w, h] = pRect(C, u, v, 0, 0.62, 1, 0.36);
    for (const fu of [0.08, 0.92]) {
      const [qx, qy] = pRect(C, u, v, fu, 0.92, 0, 0);
      seg(c, P(qx, qy, 0), P(qx, qy, ZM), '#9aa3ab', Math.max(1, S * 0.035));
    }
    box3(c, x, y, w, h, ZM - S * 0.06, S * 0.06, '#d9dde2', '#9aa3ab', 0);
    const [lx, ly, lw, lh] = pRect(C, u, v, 0.42, 0.36, 0.16, 0.22);
    box3(c, lx, ly, lw, lh, 0, ZM + S * 0.3, '#e9eef2', '#8fc3e8', 0);
    const [rx, ry, rw, rh] = pRect(C, u, v, -0.02, 0.6, 1.04, 0.4);
    box3(c, rx, ry, rw, rh, ZM + S * 0.32, S * 0.04, '#3d8bfd', '#2f6fd0', 0);
  }
}
/* the monorail: a beam on T-shaped pillars over the kerb road, and a three-car train shuttling between the stations */
function apMono(c, C, u, y, S, t) {
  const ZM = S * 0.72,
    a = y.mono.a,
    b = y.mono.m0 + 1,
    v = y.tr,
    [px0, py0] = pRect(C, u, v, 0.5, 0.86, 0, 0);
  seg(c, P(px0, py0, 0), P(px0, py0, ZM - S * 0.08), '#b9c0c7', Math.max(1.5, S * 0.06));
  const [bx, by, bw, bh] = pRect(C, u, v, u === a ? 0.3 : 0, 0.82, u === b ? 0.7 : 1, 0.08);
  box3(c, bx, by, bw, bh, ZM - S * 0.08, S * 0.08, '#e3e7eb', '#aab3bd', 0);
  const len = 1.5,
    span = b + 1 - a - len;
  if (span <= 0) return;
  const q = (t * 0.05) % 2,
    f0 = q < 1 ? q : 2 - q,
    f = clamp((f0 - 0.12) / 0.76, 0, 1),
    pos = a + span * (f * f * (3 - 2 * f));
  for (let k = 0; k < 3; k++) {
    const c0 = pos + k * 0.5,
      cu = Math.floor(c0 + 0.25);
    if (cu !== u) continue;
    const [x, yy, w, h] = pRect(C, u, v, c0 - u + 0.03, 0.8, 0.44, 0.12);
    box3(c, x, yy, w, h, ZM, S * 0.16, '#ffffff', '#e5484d', 0);
    const [wx, wy, ww, wh] = pRect(C, u, v, c0 - u + 0.06, 0.79, 0.38, 0.14);
    box3(c, wx, wy, ww, wh, ZM + S * 0.08, S * 0.05, '#2f3a45', '#9cc8e8', 0);
  }
}
// Open concrete parking decks with twin round ramp towers on the street facade.
function apCarPark(c, C, u, v, S, n) {
  const R = (a, b, w = 0, d = 0) =>
      pRect(C, u, v, AP_PARK_WIDTH * a, AP_PARK_DEPTH * b, AP_PARK_WIDTH * w, AP_PARK_DEPTH * d),
    hz = S * 0.125,
    slab = S * 0.045;
  const [x, y, w, d] = R(0.04, 0.05, 0.92, 0.5),
    [px, py, pw, pd] = R(0, 0, 1, 1);
  Rc(c, px, py, pw, pd, '#777e84');
  const ramps = [R(0.265, 0.62), R(0.735, 0.62)];
  for (let l = 0; l <= n; l++) {
    const z = l * hz;
    box3(c, x, y, w, d, z, slab, '#dddcd6', '#b2b3b0', 0);
    if (l < n) {
      const [a, b, ww, dd] = R(0.07, 0.08, 0.86, 0.43);
      box3(c, a, b, ww, dd, z + slab, hz - slab, '#42474c', '#292f36', 0);
      for (const f of [0.07, 0.5, 0.93]) {
        const [sx, sy] = R(f, 0.53);
        seg(c, P(sx, sy, z + slab), P(sx, sy, z + hz), '#acaaa4', Math.max(1, S * 0.022));
      }
    }
    for (const [cx, cy] of ramps) {
      cyl(c, cx, cy, S * 0.222, slab, '#dedbd4', 0, z);
      if (l < n) cyl(c, cx, cy, S * 0.196, hz - slab, '#343940', 0, z + slab);
      else cyl(c, cx, cy, S * 0.16, S * 0.009, '#777d82', 0, z + slab);
    }
  }
  for (let k = 0; k < 11; k++)
    if (hh(C.k + u * 5 + v + k, 30) < 0.72) {
      const [a, b, ww, dd] = R(0.075 + k * 0.08, 0.12, 0.052, 0.2);
      box3(c, a, b, ww, dd, n * hz + slab, S * 0.055, CARC[(u + k) % CARC.length], '#555', 0);
    }
  const [a, b, ww, dd] = R(0.03, 0.84, 0.94, 0.1);
  box3(c, a, b, ww, dd, S * 0.12, S * 0.04, '#cccac2', '#9a9c99', 0);
  for (const f of [0.09, 0.54, 0.91]) {
    const [tx, ty] = R(f, 0.92);
    treeAt(c, tx, ty, S * 0.095);
  }
  const [sx, sy] = R(0.12, 0.12, 0, 0),
    top = n * hz + S * 0.06;
  seg(c, P(sx, sy, n * hz), P(sx, sy, top + S * 0.12), '#5d636a', Math.max(1, S * 0.025));
  const p = P(sx, sy, top + S * 0.12);
  scr(c, () => {
    const r = Math.max(3, S * 0.1);
    c.fillStyle = '#2f6fd0';
    c.fillRect(p[0] - r, p[1] - r * 2, r * 2, r * 2);
    if (r >= 5) {
      c.fillStyle = '#fff';
      c.font = 'bold ' + Math.round(r * 1.6) + 'px sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('P', p[0], p[1] - r);
    }
  });
}
function apLife4(c, C, u, v, r, y, S, t, last) {
  const m = ((st.month % 12) + 12) % 12,
    winter = m === 11 || m <= 1,
    wd = (du, dv) => (C.horiz ? [du, dv] : [dv, du]);
  if (r === 'grass' && v === 2 && u === 3) {
    /* airport fire station beside the runway: two bays, fire engines, and now and then a drill with lights flashing */ const R =
      (a, b, w, d) => pRect(C, u, v, a, b, w, d);
    let [x, yy, w, h] = R(0.12, 0.4, 0.76, 0.48);
    box3(c, x, yy, w, h, 0, S * 0.28, '#f2f2f2', '#d9dde2', 1);
    box3(c, x, yy, w, h, S * 0.28, S * 0.04, '#e5484d', '#c33a3f', 0);
    for (let q = 0; q < 2; q++) {
      [x, yy, w, h] = R(0.18 + q * 0.36, 0.38, 0.28, 0.03);
      box3(c, x, yy, w, h, 0, S * 0.2, '#3a3f45', '#2b2f36', 0);
    }
    const drill = (t * 0.02 + C.k) % 1 < 0.25;
    for (let q = 0; q < 2; q++) {
      const out = drill && q === 0 ? 0.12 : 0;
      [x, yy, w, h] = R(0.2 + q * 0.36, 0.08 - out, 0.24, 0.24);
      box3(c, x, yy, w, h, S * 0.02, S * 0.12, '#e5484d', '#c33a3f', 0);
      if (drill && q === 0) {
        const on = ((t * 6) | 0) % 2;
        box3(
          c,
          x + w * 0.2,
          yy + h * 0.3,
          w * 0.6,
          h * 0.3,
          S * 0.14,
          S * 0.03,
          on ? '#3d8bfd' : '#e5484d',
          '#999',
          0
        );
      }
    }
    if (S >= 60) {
      const [lx, ly] = R(0.5, 0.4, 0, 0),
        q = P(lx, ly, S * 0.22);
      scr(c, () => {
        c.fillStyle = '#e5484d';
        c.font = '700 ' + Math.round(S * 0.07) + 'px sans-serif';
        c.textAlign = 'center';
        c.fillText('FIRE', q[0], q[1]);
      });
    }
  }
  if (r === 'grass' && v === 2 && u === C.L - 3) {
    /* windsock: an orange and white cone that swings with the wind */ const [sx, sy] = pRect(
        C,
        u,
        v,
        0.5,
        0.5,
        0,
        0
      ),
      H = S * 0.5;
    seg(c, P(sx, sy, 0), P(sx, sy, H), '#d9dde2', Math.max(1, S * 0.025));
    const w = 0.8 + 0.5 * Math.sin(t * 0.15) + 0.1 * Math.sin(t * 1.7),
      fl = 0.85 + 0.15 * Math.sin(t * 2.3),
      dx = Math.cos(w) * S * 0.07 * fl,
      dy = Math.sin(w) * S * 0.07 * fl;
    for (let q = 0; q < 4; q++)
      seg(
        c,
        P(sx + dx * q, sy + dy * q, H - q * S * 0.01),
        P(sx + dx * (q + 1), sy + dy * (q + 1), H - (q + 1) * S * 0.01),
        q % 2 ? '#ffffff' : '#f28c28',
        Math.max(1, S * (0.07 - q * 0.012))
      );
  }
  if (r === 'run' && v === 0 && u === 0) {
    /* approach lights: bars of lights on posts leading in to the runway end */ for (let q = 0; q < 4; q++) {
      const fu = -0.12 - q * 0.22;
      for (let k = 0; k < 5; k++) {
        const [lx, ly] = pRect(C, u, v, fu, 0.3 + k * 0.1, 0, 0);
        if (k === 2) seg(c, P(lx, ly, 0), P(lx, ly, S * 0.08), '#8a939c', Math.max(1, S * 0.02));
        const on = NIGHT && ((t * 8) | 0) % 4 === 3 - q;
        sdot(
          c,
          P(lx, ly, S * 0.08),
          Math.max(1, S * (on ? 0.05 : 0.022)),
          NIGHT ? (on ? '#ffffff' : '#ffd27a') : '#c9ced3'
        );
      }
      const [ax, ay] = pRect(C, u, v, fu, 0.3, 0, 0),
        [bx, by] = pRect(C, u, v, fu, 0.7, 0, 0);
      seg(c, P(ax, ay, S * 0.08), P(bx, by, S * 0.08), '#8a939c', Math.max(1, S * 0.015));
    }
  }
  if (r === 'run' && v === 0 && u === C.L - 1) {
    /* blast fence behind the runway end: slanted slats that turn jet blast upwards */ for (
      let q = 0;
      q < 9;
      q++
    ) {
      const [ax, ay] = pRect(C, u, v, 1.06, 0.12 + q * 0.095, 0, 0),
        [bx, by] = pRect(C, u, v, 1.16, 0.12 + q * 0.095, 0, 0);
      seg(c, P(ax, ay, 0), P(bx, by, S * 0.22), '#b9c0c7', Math.max(1, S * 0.05));
    }
    const [ax, ay] = pRect(C, u, v, 1.16, 0.1, 0, 0),
      [bx, by] = pRect(C, u, v, 1.16, 0.9, 0, 0);
    seg(c, P(ax, ay, S * 0.22), P(bx, by, S * 0.22), '#8a939c', Math.max(1, S * 0.02));
  }
  if (r === 'term' && v === y.tr) {
    /* check-in signs in each airline's colour, and a departures board, on the front of the terminals */ const T2 =
        u > y.mono.m0 + 1,
      th = S * (0.4 + 4 * 0.12) * (T2 ? 1.12 : 1),
      A = apAir(C);
    if (u === y.t0 || u === y.mono.m0 + 2) {
      const [ax, ay] = pRect(C, u, v, 0.12, 0.6, 0, 0),
        [bx, by] = pRect(C, u, v, 0.88, 0.6, 0, 0),
        z0 = th * 0.52,
        hb = S * 0.22;
      setM(c, SCR);
      poly(c, [P(ax, ay, z0), P(bx, by, z0), P(bx, by, z0 + hb), P(ax, ay, z0 + hb)], '#1d2026');
      for (let k = 0; k < 5; k++) {
        const z = z0 + hb * (0.15 + k * 0.17);
        for (let q = 0; q < 4; q++) {
          const f0 = 0.15 + q * 0.18,
            on = hh(k * 5 + q + ((t * 0.5) | 0) * 3, 51) < 0.85;
          if (!on) continue;
          const [p1x, p1y] = pRect(C, u, v, f0, 0.6, 0, 0),
            [p2x, p2y] = pRect(C, u, v, f0 + 0.13, 0.6, 0, 0);
          seg(
            c,
            P(p1x, p1y, z),
            P(p2x, p2y, z),
            q === 3 ? (hh(k + ((t * 0.2) | 0), 52) < 0.2 ? '#e5484d' : '#7fff8a') : '#ffd27a',
            Math.max(0.8, S * 0.018)
          );
        }
      }
      if (S >= 60) {
        const p = P((ax + bx) / 2, (ay + by) / 2, z0 + hb + S * 0.05);
        scr(c, () => {
          c.fillStyle = '#1d2026';
          c.font = '700 ' + Math.round(S * 0.06) + 'px sans-serif';
          c.textAlign = 'center';
          c.fillText('DEPARTURES', p[0], p[1]);
        });
      }
    } else {
      const al = A[(T2 ? 2 : 0) + (u % 2)],
        [ax, ay] = pRect(C, u, v, 0.2, 0.6, 0, 0),
        [bx, by] = pRect(C, u, v, 0.8, 0.6, 0, 0),
        z0 = th * 0.62,
        hb = S * 0.08;
      setM(c, SCR);
      poly(c, [P(ax, ay, z0), P(bx, by, z0), P(bx, by, z0 + hb), P(ax, ay, z0 + hb)], al[1]);
      if (S >= 60) {
        const p = P((ax + bx) / 2, (ay + by) / 2, z0 + hb * 0.25);
        scr(c, () => {
          c.fillStyle = '#ffffff';
          c.font = '700 ' + Math.round(S * 0.055) + 'px sans-serif';
          c.textAlign = 'center';
          c.fillText(al[0], p[0], p[1]);
        });
      }
    }
  }
  if (NIGHT && r === 'run') {
    for (const fv of [0.14, 0.84]) {
      const [lx, ly] = pRect(C, u, v, 0.5, fv, 0, 0);
      sdot(c, P(lx, ly, S * 0.02), Math.max(1, S * 0.03), '#fff3a0');
    }
    if (u === 0 || u === C.L - 1)
      for (let q = 0; q < 4; q++) {
        const on = ((t * 8) | 0) % 4 === q,
          [lx, ly] = pRect(C, u, v, u === 0 ? 0.8 - q * 0.2 : 0.2 + q * 0.2, 0.49, 0, 0);
        sdot(c, P(lx, ly, S * 0.03), Math.max(1, S * (on ? 0.06 : 0.025)), on ? '#ffffff' : '#ffd27a');
      }
  }
  if (r === 'term' && v === y.top && (u === y.t0 || u === y.t0 + 1)) {
    /* viewing terrace on the roof of terminal 1 */ const th = S * (0.4 + 4 * 0.12),
      [ax, ay] = pRect(C, u, v, 0, 0.14, 0, 0),
      [bx, by] = pRect(C, u, v, 1, 0.14, 0, 0);
    seg(c, P(ax, ay, th + S * 0.07), P(bx, by, th + S * 0.07), '#e9eef2', Math.max(1, S * 0.02));
    for (let q = 0; q < 3; q++) {
      const [qx, qy] = pRect(C, u, v, 0.2 + q * 0.3, 0.2 + (q % 2) * 0.1, 0, 0);
      const p = P(qx, qy, th);
      scr(c, () => {
        c.fillStyle = CROWD[(u + q) % CROWD.length];
        c.fillRect(p[0] - S * 0.02, p[1] - S * 0.07, S * 0.04, S * 0.06);
        c.fillStyle = '#f1c27d';
        c.beginPath();
        c.arc(p[0], p[1] - S * 0.09, S * 0.022, 0, 7);
        c.fill();
      });
    }
    if (u === y.t0) {
      const [kx, ky] = pRect(C, u, v, 0.7, 0.55, 0, 0);
      box3(c, kx - S * 0.08, ky - S * 0.08, S * 0.16, S * 0.16, th, S * 0.12, '#ffffff', '#e8eef2', 0);
      box3(c, kx - S * 0.1, ky - S * 0.1, S * 0.2, S * 0.2, th + S * 0.12, S * 0.03, '#e5484d', '#c33a3f', 0);
    }
  }
  if (r === 'term' && v === y.tr) {
    /* buses and a taxi rank at the kerb */ if ((u - y.t0) % 3 === 0) {
      const [bx, by, bw, bh] = pRect(C, u, v, 0.08, 0.72, 0.66, 0.1);
      box3(c, bx, by, bw, bh, S * 0.02, S * 0.12, '#ffffff', '#3fb85c', 0);
      const [wx, wy, ww, wh] = pRect(C, u, v, 0.1, 0.71, 0.62, 0.12);
      box3(c, wx, wy, ww, wh, S * 0.08, S * 0.03, '#2f3a45', '#9cc8e8', 0);
    } else
      for (let q = 0; q < 2; q++) {
        const [tx, ty, tw, th2] = pRect(C, u, v, 0.12 + q * 0.42, 0.73, 0.24, 0.08);
        box3(c, tx, ty, tw, th2, S * 0.02, S * 0.06, '#f5c518', '#d9a800', 0);
        const [sx, sy] = pRect(C, u, v, 0.22 + q * 0.42, 0.77, 0, 0);
        box3(c, sx - S * 0.02, sy - S * 0.015, S * 0.04, S * 0.03, S * 0.08, S * 0.02, '#ffffff', '#ddd', 0);
      }
  }
  if (!C.pad && r === 'taxi' && v === 1 && (u === 3 || u === 5) && hh(C.k + u, 45) < 0.7) {
    /* planes waiting their turn to take off */ const [px2, py2] = pRect(C, u, v, 0.5, 0.5, 0, 0),
      [dx, dy] = wd(-1, 0);
    plane(c, px2, py2, S * 0.78, dx, dy, 0, ['#e5484d', '#3d8bfd', '#3fb85c', '#7a5cd6'][(u + C.k) % 4], 0);
  }
  if (winter && !C.pad && r === 'taxi' && v === 1) {
    const f = (((t * 0.04) % 1) + 1) % 1,
      pu = f * C.L;
    if (Math.floor(pu) === u) {
      const [x, yy] = pRect(C, u, v, pu - u, 0.5, 0, 0);
      box3(c, x - S * 0.08, yy - S * 0.07, S * 0.16, S * 0.14, 0, S * 0.12, '#f28c28', '#c96f1c', 0);
      const [bx, by] = pRect(C, u, v, pu - u + 0.14, 0.5, 0, 0);
      box3(c, bx - S * 0.02, by - S * 0.12, S * 0.04, S * 0.24, 0, S * 0.06, '#f5c518', '#c9a00f', 0);
      for (let q = 0; q < 4; q++) {
        const [sx, sy] = pRect(C, u, v, pu - u + 0.18, 0.25 + q * 0.17, 0, 0);
        sdot(
          c,
          P(sx, sy, S * (0.08 + 0.06 * Math.abs(Math.sin(t * 6 + q)))),
          Math.max(1, S * 0.03),
          '#ffffff'
        );
      }
    }
  }
  if (last) {
    /* arrivals lined up in the sky beyond the runway end, landing lights on */ for (let q = 0; q < 3; q++) {
      const k = (((t * 0.04 + q / 3) % 1) + 1) % 1,
        du = -1.5 - (1 - k) * 5 - q * 0.4,
        [ax, ay] = pRect(C, du, 0, 0, 0.5, 0, 0),
        z = S * (0.4 + (1 - k) * 3.2),
        [dx, dy] = wd(1, 0);
      plane(c, ax, ay, S * 0.55, dx, dy, z, '#ffffff', 0);
      if (NIGHT || ((t * 2) | 0) % 2) {
        const p = P(ax + dx * S * 0.3, ay + dy * S * 0.3, z);
        scr(c, () => {
          c.fillStyle = 'rgba(255,255,230,.9)';
          c.beginPath();
          c.arc(p[0], p[1], Math.max(1.2, S * 0.05), 0, 7);
          c.fill();
        });
      }
    }
  }
}
// Both orientations share markings in local strip coordinates.
function apRunway(c, C, u, v, S, t, paired, first) {
  const [x, y, w, h] = pRect(C, u, v, 0, 0.12, 1.02, 0.76);
  Rc(c, x, y, w, h, '#4d535a');
  for (const fv of [0.15, 0.83]) {
    const [ea, eb, ew, eh] = pRect(C, u, v, 0, fv, 1.02, 0.015);
    Rc(c, ea, eb, ew, eh, '#e8e8e8');
  }
  const [a, b, ww, hh2] = pRect(C, u, v, 0.15, 0.48, 0.4, 0.04);
  Rc(c, a, b, ww, hh2, '#ffffff');
  if (u === 1 || u === C.L - 2)
    for (const fv of [0.28, 0.62]) {
      const [a4, b4, w4, h4] = pRect(C, u, v, 0.2, fv, 0.6, 0.1);
      Rc(c, a4, b4, w4, h4, '#ffffff');
    }
  if (u === 2 || u === C.L - 3)
    for (const fv of [0.3, 0.36, 0.58, 0.64]) {
      const [a4, b4, w4, h4] = pRect(C, u, v, 0.3, fv, 0.35, 0.03);
      Rc(c, a4, b4, w4, h4, '#ffffff');
    }
  if (u === 0 || u === C.L - 1)
    for (let k = 0; k < 5; k++) {
      const [a2, b2, w2, h2] = pRect(C, u, v, u === 0 ? 0.08 : 0.72, 0.18 + k * 0.13, 0.2, 0.06);
      Rc(c, a2, b2, w2, h2, '#ffffff');
    }
  /* runway numbers at each end, written to be read by a pilot coming in to land; on two runways, left and right */
  if ((u === 0 || u === C.L - 1) && S >= 12) {
    const a = u === 0,
      hz = C.horiz,
      num = hz ? (a ? '09' : '27') : a ? '18' : '36',
      suf = paired ? (v > first === a ? 'R' : 'L') : '',
      [nx, ny] = pRect(C, u, v, a ? 0.6 : 0.4, 0.5, 0, 0);
    setM(c, GM);
    c.save();
    c.translate(nx, ny);
    c.rotate(hz ? (a ? Math.PI / 2 : -Math.PI / 2) : a ? Math.PI : 0);
    c.fillStyle = '#ffffff';
    c.font = '700 ' + S * 0.24 + 'px sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(num + suf, 0, 0);
    c.restore();
  }
  if ((((t * 2) | 0) + u) % 3 === 0)
    for (const fv of [0.14, 0.84]) {
      const [a3, b3] = pRect(C, u, v, 0.5, fv, 0, 0);
      Rc(c, a3 - S * 0.02, b3 - S * 0.02, S * 0.04, S * 0.04, '#fff3a0');
    }
}
// A paved patrol road follows the fenced perimeter. Join adjacent edge tiles at corners.
function apServiceRoad(c, C, u, v) {
  const [x, y] = pXY(C, u, v);
  Rc(c, x + 0.09 * S, y + 0.09 * S, 0.82 * S, 0.82 * S, '#989e9f');
  for (const [du, dv] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    const a = u + du,
      b = v + dv;
    if (a < 0 || a >= C.L || b < 0 || b >= C.W || (a !== 0 && a !== C.L - 1 && b !== 0 && b !== C.W - 1))
      continue;
    const [tx, ty] = pXY(C, a, b);
    if (PCI[T(Math.round(tx / S), Math.round(ty / S))] !== C.k) continue;
    const [rx, ry, rw, rh] = pRect(
      C,
      u,
      v,
      du < 0 ? 0 : du ? 0.5 : 0.09,
      dv < 0 ? 0 : dv ? 0.5 : 0.09,
      du ? 0.51 : 0.82,
      dv ? 0.51 : 0.82
    );
    Rc(c, rx, ry, rw, rh, '#989e9f');
    const [lx, ly, lw, lh] = pRect(
      C,
      u,
      v,
      0.5 + du * 0.31 - (du ? 0.11 : 0.014),
      0.5 + dv * 0.31 - (dv ? 0.11 : 0.014),
      du ? 0.22 : 0.028,
      dv ? 0.22 : 0.028
    );
    Rc(c, lx, ly, lw, lh, '#f3efdf');
  }
}
