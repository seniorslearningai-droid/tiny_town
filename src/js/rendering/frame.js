function frame(now) {
  const dt = now - lastT;
  lastT = now;
  const t = now / 1000;
  TT = t;
  PSC.clear();
  if (HELD.size) {
    let mx = 0,
      my = 0;
    for (const k of HELD) {
      mx += PANK[k][0];
      my += PANK[k][1];
    }
    const v = Math.min(dt, 50) * 0.75;
    ox += mx * v;
    oy += my * v;
  }
  const iv = [0, 1000, 333, 100, 33][st.speed];
  if (iv) {
    acc += dt;
    if (acc > iv * 3) acc = iv;
    if (performance.now() >= TKNEXT)
      while (acc >= iv) {
        acc -= iv;
        const a0 = performance.now();
        tick();
        WV++;
        const d = performance.now() - a0;
        if (d > 20) {
          TKNEXT = performance.now() + d;
          acc = Math.min(acc, iv);
          break;
        }
      }
  } /* a big city whose months take a while to work out gets them no faster than half the time, so the screen keeps moving */
  NIGHT =
    (document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  DPR = dpr;
  keepPlace();
  if (W > 0 && !(S > 1 && isFinite(ox) && isFinite(oy))) fit();
  if (VIEWR && W > 0) restoreView();
  zoomStep(dt);
  if (ANG !== ANGT) {
    setG(viewM());
    const w = unP(W / 2, H / 2),
      d = ANGT - ANG;
    ANG = Math.abs(d) < 0.004 ? ANGT : ANG + d * Math.min(1, dt / 120);
    setG(viewM());
    const p = P(w[0], w[1]);
    ox += W / 2 - p[0];
    oy += H / 2 - p[1];
  }
  setG(viewM());
  const c = ctx;
  if (worldCache(c, t, now)) {
    calcVIS();
    liveMovers(c, t);
  } else {
    drawWorld(c, t);
    liveMovers(c, t);
    nightShade(c);
  }
  scr(c, () => drawCoins(c, S));
  LIT = null;
  if (FW.length || now < FWEND) scr(c, () => drawFW(c, now));
  // warnings
  const blink = ((t * 2.5) | 0) % 2,
    br = Math.max(5, S * 0.28); // flashing lightning bolt = no power, water drop = no water
  if (blink)
    scr(c, () => {
      for (let i = 0; i < N; i++)
        if (kind[i] === 3 && !aban[i] && (lv[i] || !pow[i]) && (!pow[i] || (lv[i] && !wat[i]))) {
          setG(tileG(i));
          const p = P(((i % COLS) + 0.5) * S, (((i / COLS) | 0) + 0.5) * S, S * 0.7);
          if (!pow[i]) bolt(c, p[0], p[1], br);
          else drop(c, p[0], p[1], br * 0.8);
        }
      for (const b of blds)
        if (b && b.pow === false) {
          setG(tileG(T(b.x, b.y)));
          const p = P((b.x + b.s / 2) * S, (b.y + b.s / 2) * S, S * 1.1);
          bolt(c, p[0], p[1], br * 1.3);
        }
      for (const C of PCOMP)
        if (!C.pw && C.type !== 8)
          for (const i of C.tiles) {
            setG(tileG(i));
            const p = P(((i % COLS) + 0.5) * S, (((i / COLS) | 0) + 0.5) * S, S * 0.7);
            bolt(c, p[0], p[1], br);
          }
    }); // unpowered airports and seaports
  if (!blink && S > 6)
    scr(c, () => {
      for (let i = 0; i < N; i++) {
        if (!VIS[i] || kind[i] !== 3 || lv[i] || age[i] < 8) continue;
        const w = whyNot(i);
        if (!w || w === 'power' || w === 'water') continue;
        if ((w === 'demand' && hh(i, 9) > 0.2) || (w !== 'demand' && ((i % COLS) + ((i / COLS) | 0)) % 2))
          continue;
        setG(tileG(i));
        const p = P(((i % COLS) + 0.5) * S, (((i / COLS) | 0) + 0.5) * S, S * 0.6);
        whyIcon(c, p[0], p[1], br * 0.85, w, zt[i]);
      }
    });
  setG(VG);
  // overlays
  setM(c, GM);
  const ovv = ov === 'none' && tool === 'pline' ? 'util' : ov;
  if (ovv !== 'none') {
    for (let i = 0; i < N; i++) {
      const px = (i % COLS) * S,
        py = ((i / COLS) | 0) * S;
      let v, col;
      if (ovv === 'util') {
        if (kind[i] !== 3 && kind[i] !== 4) continue;
        const ok = kind[i] === 4 ? blds[bid[i]]?.pow !== false : pow[i] && wat[i];
        col = ok ? 'rgba(63,184,92,.45)' : 'rgba(229,72,77,.6)';
      } else {
        v = M[ov][i];
        const bad = ov === 'crime' || ov === 'pol' || ov === 'cong';
        if (v < 3) continue;
        col = bad
          ? `rgba(229,72,77,${v / 130})`
          : `rgba(${ov === 'lval' ? '255,200,40' : '60,140,255'},${v / 150})`;
      }
      setG(tileG(i));
      Rc(c, px, py, S + 0.5, S + 0.5, col);
    }
    setG(VG);
  }
  // preview
  setM(c, GM);
  if (
    hover &&
    !(CTRL && !drag) &&
    !drag?.look &&
    hover.x >= 0 &&
    hover.y >= 0 &&
    hover.x < COLS &&
    hover.y < ROWS
  ) {
    c.lineWidth = 2;
    if (drag?.m === 'along') {
      const dn = Z[tool].den || 0,
        L = alongCells(drag.a, drag.b, dn).filter((i) => zoneOK(i, Z[tool].z, dn));
      c.fillStyle = {
        R: 'rgba(63,184,92,.4)',
        RH: 'rgba(20,128,74,.45)',
        C: 'rgba(61,139,253,.4)',
        CH: 'rgba(31,79,168,.45)',
        I: 'rgba(232,169,28,.45)',
        IH: 'rgba(154,106,8,.5)',
      }[tool];
      for (const i of L) {
        atT(c, i);
        c.fillRect((i % COLS) * S, ((i / COLS) | 0) * S, S, S);
      }
      for (const i of linePath(drag.a, drag.b)) {
        if (i < 0 || kind[i] !== 1) continue;
        atT(c, i);
        c.strokeStyle = '#fff';
        c.strokeRect((i % COLS) * S + 1, ((i / COLS) | 0) * S + 1, S - 2, S - 2);
      }
      const q = P((drag.b.x + 1) * S, drag.b.y * S),
        cost = L.length * Z[tool].cost;
      scr(c, () => {
        c.font = '700 14px Fredoka';
        c.textAlign = 'left';
        c.lineWidth = 3;
        c.strokeStyle = 'rgba(0,0,0,.55)';
        c.strokeText(fmt(cost), q[0] + 6, q[1] + 14);
        c.fillStyle = st.money >= cost ? '#fff' : '#ff8a8d';
        c.fillText(fmt(cost), q[0] + 6, q[1] + 14);
      });
    } else if (drag?.m === 'rect' && tool === 'bulldoze') {
      const L = rectCells(drag.a, drag.b),
        x = Math.min(drag.a.x, drag.b.x),
        y = Math.min(drag.a.y, drag.b.y),
        w = Math.abs(drag.a.x - drag.b.x) + 1;
      let n = 0;
      for (const i of L) {
        if (i < 0) continue;
        atT(c, i);
        const d = dozeable(i);
        if (d && kind[i] !== 4) n++;
        c.fillStyle = d ? 'rgba(229,72,77,.5)' : 'rgba(229,72,77,.15)';
        c.fillRect((i % COLS) * S, ((i / COLS) | 0) * S, S, S);
      }
      c.strokeStyle = '#e5484d';
      c.strokeRect(x * S, y * S, w * S, (Math.abs(drag.a.y - drag.b.y) + 1) * S);
      const cost = n * MISC.bulldoze.cost,
        q = P((x + w) * S, y * S);
      scr(c, () => {
        c.font = '700 14px Fredoka';
        c.textAlign = 'left';
        c.lineWidth = 3;
        c.strokeStyle = 'rgba(0,0,0,.55)';
        c.strokeText(fmt(cost), q[0] + 6, q[1] + 14);
        c.fillStyle = st.money >= cost ? '#fff' : '#ff8a8d';
        c.fillText(fmt(cost), q[0] + 6, q[1] + 14);
      });
    } else if (drag?.m === 'rect') {
      const a = drag.a,
        b = drag.b,
        x = Math.min(a.x, b.x),
        y = Math.min(a.y, b.y),
        w = Math.abs(a.x - b.x) + 1,
        h = Math.abs(a.y - b.y) + 1;
      c.fillStyle = {
        PK: 'rgba(95,194,74,.45)',
        AP: 'rgba(122,92,214,.38)',
        SP: 'rgba(20,163,163,.38)',
        R: 'rgba(63,184,92,.35)',
        RH: 'rgba(20,128,74,.4)',
        C: 'rgba(61,139,253,.35)',
        CH: 'rgba(31,79,168,.42)',
        I: 'rgba(232,169,28,.4)',
        IH: 'rgba(154,106,8,.45)',
      }[tool];
      let n = 0;
      for (const i of rectCells(a, b)) {
        if (i < 0 || ter[i]) continue;
        atT(c, i);
        if (kind[i] || !FLAT[i]) {
          const f = c.fillStyle;
          c.fillStyle = 'rgba(229,72,77,.3)';
          c.fillRect((i % COLS) * S, ((i / COLS) | 0) * S, S, S);
          c.fillStyle = f;
        } else {
          n++;
          c.fillRect((i % COLS) * S, ((i / COLS) | 0) * S, S, S);
        }
      }
      c.strokeStyle = 'rgba(255,255,255,.8)';
      c.strokeRect(x * S, y * S, w * S, h * S);
      const q = P((x + w) * S, y * S);
      scr(c, () => {
        c.fillStyle = '#fff';
        c.font = '700 14px Fredoka';
        c.textAlign = 'left';
        c.fillText(fmt(n * Z[tool].cost), q[0] + 6, q[1] + 14);
      });
    } else if (drag?.m === 'line') {
      let cost = 0,
        last = null;
      for (const i of pathFor(drag.a, drag.b)) {
        const k = lineCost(i),
          x = i % COLS,
          y = (i / COLS) | 0;
        atT(c, i);
        if (k > 0) cost += k;
        last = [x, y];
        c.fillStyle =
          k < 0
            ? 'rgba(229,72,77,.45)'
            : k === 0
              ? 'rgba(255,255,255,.18)'
              : tool === 'pline'
                ? 'rgba(255,214,90,.5)'
                : 'rgba(60,60,72,.55)';
        c.fillRect(x * S, y * S, S, S);
        c.strokeStyle = k < 0 ? '#e5484d' : '#fff';
        c.lineWidth = 1.5;
        c.strokeRect(x * S + 1, y * S + 1, S - 2, S - 2);
      }
      if (cost && last) {
        const q = P((last[0] + 1) * S, last[1] * S);
        scr(c, () => {
          c.font = '700 14px Fredoka';
          c.textAlign = 'left';
          c.lineWidth = 3;
          c.strokeStyle = 'rgba(0,0,0,.55)';
          c.strokeText(fmt(cost), q[0] + 6, q[1] + 14);
          c.fillStyle = st.money >= cost ? '#fff' : '#ff8a8d';
          c.fillText(fmt(cost), q[0] + 6, q[1] + 14);
        });
      }
    } else if (B[tool]) {
      const s = B[tool].s,
        x = hover.x - ((s - 1) >> 1),
        y = hover.y - ((s - 1) >> 1),
        ok = fits(tool, x, y);
      if (B[tool].r) {
        c.strokeStyle = 'rgba(255,255,255,.7)';
        c.setLineDash([6, 5]);
        c.beginPath();
        c.arc((x + s / 2) * S, (y + s / 2) * S, B[tool].r * S, 0, 7);
        c.stroke();
        c.setLineDash([]);
      }
      atT(c, T(x, y));
      c.globalAlpha = 0.75;
      spr(c, () => drawBuilding(c, tool, x * S, y * S, S, t));
      c.globalAlpha = 1;
      c.strokeStyle = ok ? '#fff' : '#e5484d';
      c.strokeRect(x * S, y * S, s * S, s * S);
    } else if (tool === 'highway' && !drag) {
      for (const i of hwPath(hover, hover)) {
        if (i < 0) continue;
        atT(c, i);
        c.fillStyle = 'rgba(60,60,72,.35)';
        c.fillRect((i % COLS) * S, ((i / COLS) | 0) * S, S, S);
        c.strokeStyle = lineCost(i) < 0 ? '#e5484d' : '#fff';
        c.lineWidth = 1.5;
        c.strokeRect((i % COLS) * S + 1, ((i / COLS) | 0) * S + 1, S - 2, S - 2);
      }
    } /* a highway is two squares wide */
    else if (tool !== 'inspect' || !drag) {
      atT(c, T(hover.x, hover.y));
      c.strokeStyle = tool === 'bulldoze' ? '#e5484d' : '#fff';
      c.strokeRect(hover.x * S, hover.y * S, S, S);
    }
  }
  if (HINT) {
    const pl = 0.5 + 0.5 * Math.sin(t * 4);
    c.lineWidth = 2;
    let left = 0;
    for (const i of HINT.red) {
      atT(c, i);
      const px = (i % COLS) * S,
        py = ((i / COLS) | 0) * S;
      c.fillStyle = `rgba(229,72,77,${0.15 + 0.2 * pl})`;
      c.fillRect(px, py, S, S);
      c.strokeStyle = '#e5484d';
      c.strokeRect(px + 1, py + 1, S - 2, S - 2);
    }
    for (const i of HINT.green) {
      if (!emptyOK(i)) continue;
      left++;
      atT(c, i);
      const px = (i % COLS) * S,
        py = ((i / COLS) | 0) * S;
      c.fillStyle = `rgba(40,240,110,${0.45 + 0.3 * pl})`;
      c.fillRect(px, py, S, S);
      c.strokeStyle = '#fff';
      c.strokeRect(px + 1, py + 1, S - 2, S - 2);
    }
    if (HINT.green.length && !left) {
      clearHint();
      toast('Nice work!');
    }
  } /* every green square used: the hint is done */
  setG(VG);
  setM(c, GM);
  if (insp >= 0) drawInspectorPreview(c);
  if (insp >= 0) {
    const a = kind[insp] === 3 ? anc[insp] : insp,
      w = kind[insp] === 3 ? lw[a] : 1,
      h = kind[insp] === 3 ? lh[a] : 1;
    atT(c, a);
    c.strokeStyle = '#ff6b4a';
    c.lineWidth = 3;
    c.strokeRect((a % COLS) * S, ((a / COLS) | 0) * S, S * w, S * h);
  }
  requestAnimationFrame(frame);
}
