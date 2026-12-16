let lastT = performance.now(),
  acc = 0,
  TKNEXT = 0;
/* the city itself, without anything that sits on top (coins, warnings, overlays, the tool preview) */
function drawWorld(c, t) {
  const g = drawWorldSlices(c, t, null, VIS);
  while (!g.next().done) {}
}
/* the whole-world drawing; it can pause between squares (dl = {t: deadline}) so a big zoomed-out picture can be redrawn a little each frame */
function* drawWorldSlices(c, t, dl, vis) {
  let yc = 0;
  BOXES = [];
  BBM = null;
  setM(c, SCR);
  c.fillStyle = NIGHT ? '#173a5c' : '#2f7fb8';
  c.fillRect(0, 0, W, H);
  box3(c, 0, 0, COLS * S, ROWS * S, -S * 0.6, S * 0.6, '#b9c46b', '#a07a52', 0);
  setM(c, GM);
  for (let i = 0; i < N; i++) {
    const p = P(((i % COLS) + 0.5) * S, (((i / COLS) | 0) + 0.5) * S);
    vis[i] = p[0] > -S * 4 && p[0] < W + S * 4 && p[1] > -S * 3 && p[1] < H + S * 8 ? 1 : 0;
  }
  const ord = tilesByDepth();
  VG = GM;
  for (const i of ord) {
    if (!vis[i]) continue;
    if (dl && ++yc % 32 === 0 && performance.now() > dl.t) yield;
    const x = i % COLS,
      y = (i / COLS) | 0,
      px = x * S,
      py = y * S;
    if (elev[i] && (!x || !y || x === COLS - 1 || y === ROWS - 1)) edgeWall(c, i);
    if (!ter[i] && !FLAT[i]) slopeGround(c, i);
    atT(c, i);
    if (!ter[i] && FLAT[i] && elev[i]) Rc(c, px, py, S + 0.5, S + 0.5, LVC[elev[i]]);
    if (ter[i]) {
      Rc(c, px, py, S + 0.5, S + 0.5, '#3a9ad9');
      const w = Math.sin(t * 1.5 + x * 1.3 + y * 0.7);
      if (w > 0.3) Rc(c, px + S * 0.2, py + S * (0.3 + w * 0.2), S * 0.3, Math.max(1, S * 0.05), '#7cc4f0');
      for (const [a, b, rx, ry, rw, rh] of [
        [0, -1, 0, 0, 1, 0.1],
        [0, 1, 0, 0.9, 1, 0.1],
        [-1, 0, 0, 0, 0.1, 1],
        [1, 0, 0.9, 0, 0.1, 1],
      ]) {
        const j = T(x + a, y + b);
        if (j >= 0 && !ter[j]) Rc(c, px + rx * S, py + ry * S, rw * S, rh * S, '#e8d9a0');
      }
    } else if (!kind[i] && FLAT[i]) {
      const v = hh(i, 5);
      if (v > 0.62) Rc(c, px, py, S + 0.5, S + 0.5, '#aebb62');
      else if (v < 0.12) Rc(c, px, py, S + 0.5, S + 0.5, '#c6c779');
      if (S > 10 && hh(i, 6) > 0.55) {
        for (let k = 0; k < 3; k++)
          Rc(
            c,
            px + S * hh(i, k + 7) * 0.85,
            py + S * hh(i, k + 11) * 0.9,
            S * 0.12,
            Math.max(1, S * 0.03),
            '#d2c98a'
          );
      }
    }
    if (ter[i])
      for (const [dx, dy] of [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0],
      ]) {
        const j = T(x + dx, y + dy);
        if (j >= 0 && kind[j] === 4 && blds[bid[j]]?.t === 'park' && !kind[i]) {
          setM(c, GM);
          pier(c, px, py, S, dx, dy);
        }
      }
    if ((kind[i] === 1 || kind[i] === 2) && ter[i])
      Rc(c, px + S * 0.06, py + S * 0.06, S, S, 'rgba(15,45,80,.28)');
    else if (kind[i] === 1 || kind[i] === 2) {
      setM(c, GM);
      drawRoad(c, i, px, py, S, kind[i]);
      if (kind[i] === 1 && xr[i] && den[i] !== 2) drawXing(c, i, px, py, S);
    } else if (kind[i] === 5) portGround(c, i, px, py, S, t);
    else if (kind[i] === 6) {
      Rc(c, px, py, S + 0.5, S + 0.5, hh(i, 5) > 0.5 ? '#86cf62' : '#7dc85a');
      c.strokeStyle = '#2f8a3f';
      c.lineWidth = Math.max(1, S * 0.07);
      c.setLineDash([S * 0.15, S * 0.1]);
      c.strokeRect(px + S * 0.12, py + S * 0.12, S * 0.76, S * 0.76);
      c.setLineDash([]);
      if (S > 10) Ci(c, px + S * 0.5, py + S * 0.5, S * 0.12, '#3fa860');
    } else if (kind[i] === 3) {
      const z = zt[i],
        dn = den[i] ? 1 : 0;
      Rc(c, px, py, S + 0.5, S + 0.5, ZG[z][dn]);
      if (!lv[i]) {
        c.strokeStyle = ZM[z][dn];
        if (dn) Rc(c, px + S * 0.4, py + S * 0.4, S * 0.2, S * 0.2, ZM[z][1]);
        c.lineWidth = Math.max(1, S * 0.07);
        c.setLineDash([S * 0.15, S * 0.1]);
        c.strokeRect(px + S * 0.12, py + S * 0.12, S * 0.76, S * 0.76);
        c.setLineDash([]);
      }
    }
  }
  setG(VG);
  setM(c, GM);
  if (S > 6)
    for (let i = 0; i < N; i++)
      if (vis[i] && litter[i] && (atT(c, i), 1))
        trash(c, (i % COLS) * S, ((i / COLS) | 0) * S, S, i, litter[i]);
  setG(VG);
  setM(c, GM);
  LIT = NIGHT ? [] : null;
  // Paint estate ground before neighboring towers. Queue the individual houses,
  // trees and other raised features at their own depths, not the nearest corner.
  if (!FLATV)
    for (const i of ord) {
      if (!vis[i] || kind[i] !== 3 || zt[i] !== 1 || den[i] || !lv[i]) continue;
      const a = anc[i];
      if (lw[a] * lh[a] < 2 || cons[a] || aban[a] || queuedLots.has(a)) continue;
      if (dl && ++yc % 8 === 0 && performance.now() > dl.t) yield;
      queuedLots.add(a);
      atT(c, a);
      const age0 = buildingAgeFactor;
      try {
        buildingAgeFactor = 1 + (Math.min(age[a], 180) / 180) * 0.8;
        deferLot(c, a, (a % COLS) * S, Math.floor(a / COLS) * S, t);
      } finally {
        buildingAgeFactor = age0;
      }
    }
  setG(VG);
  setM(c, GM);
  queueShips(c, t);
  const painted = new Set();
  for (const i of ord) {
    if (!vis[i]) continue;
    if (dl && ++yc % 16 === 0 && performance.now() > dl.t) yield;
    const x = i % COLS,
      y = (i / COLS) | 0,
      px = x * S,
      py = y * S;
    flushQueue(c, projectedDepth(px + S / 2, py + S / 2, VG));
    atT(c, i);
    if ((kind[i] === 1 || kind[i] === 2) && ter[i]) {
      drawBridge(c, i, px, py, S);
      atT(c, i);
    }
    buildingAgeFactor = 1 + (Math.min(age[i], 180) / 180) * 0.8;
    if (kind[i] === 5) {
      drawPortTile(c, i, t, painted, vis);
      continue;
    }
    if (ter[i] && SHIPAT.has(i)) spr(c, () => shipAt(c, i, px, py, S, t));
    if (kind[i] === 3 && lv[i] && age[i] >= 48 && zt[i] !== 3 && lotA(i) < 2 && hh(i, 6) > 0.4)
      treeAt(c, px + S * 0.1, py + S * 0.9, S * 0.09);
    if (tree[i] && !kind[i]) {
      const n = 1 + ((hh(i, 4) * 3) | 0),
        tr = [];
      for (let k = 0; k < n; k++)
        tr.push([
          px + S * (0.25 + hh(i, k + 10) * 0.5),
          py + S * (0.3 + hh(i, k + 20) * 0.5),
          S * (0.16 + hh(i, k) * 0.08),
        ]);
      tr.sort((a, b) => P(a[0], a[1])[1] - P(b[0], b[1])[1]);
      for (const [a, b, r] of tr) treeAt(c, a, b, r);
    }
    if (kind[i] === 3 && charred[i]) {
      drawBurnSite(c, px, py, S, i);
      continue;
    }
    if (FLATV && kind[i] === 3 && lv[i]) {
      spr(c, () => flatTile(c, i, px, py, S));
      continue;
    }
    if (kind[i] === 3 && lv[i]) {
      const a = anc[i];
      const dfr =
        lw[a] * lh[a] > 1 &&
        !aban[a] &&
        !cons[a] &&
        (zt[a] === 1 || (den[a] && zt[a] === 2) || (zt[a] === 3 && !tech[a]));
      if (dfr) {
        if (!queuedLots.has(a)) {
          queuedLots.add(a);
          const ax = (a % COLS) * S,
            ay = ((a / COLS) | 0) * S;
          deferLot(c, a, ax, ay, t);
          sortQueue();
        }
      } else if (lw[a] * lh[a] > 1) {
        if (i === frontTile(a % COLS, (a / COLS) | 0, lw[a], lh[a])) {
          const ax = (a % COLS) * S,
            ay = ((a / COLS) | 0) * S;
          if (aban[a]) {
            const L = LIT;
            LIT = null;
            c.save();
            c.globalAlpha = 0.55;
            spr(c, () => drawLargeLot(c, a, ax, ay, S, 0));
            c.restore();
            CURM = null;
            LIT = L;
            for (const j of rectT(a)) ruin(c, (j % COLS) * S, ((j / COLS) | 0) * S, S, j, aban[a] >= 24);
          } else if (cons[a]) spr(c, () => site(c, a, ax, ay, S, t));
          else spr(c, () => drawLargeLot(c, a, ax, ay, S, t));
        }
      } else if (aban[i]) {
        const L = LIT;
        LIT = null;
        c.save();
        c.globalAlpha = 0.55;
        spr(c, () => drawSingleTileLot(c, zt[i], lv[i], den[i], tech[i], 0, px, py, S, i, 0));
        c.restore();
        CURM = null;
        LIT = L;
        ruin(c, px, py, S, i, aban[i] >= 24);
      } else if (cons[i]) spr(c, () => site(c, i, px, py, S, t));
      else spr(c, () => drawSingleTileLot(c, zt[i], lv[i], den[i], tech[i], fam[i], px, py, S, i, t));
      if (
        her[a] &&
        !cons[a] &&
        S > 5 &&
        i === (lw[a] * lh[a] > 1 ? frontTile(a % COLS, (a / COLS) | 0, lw[a], lh[a]) : a)
      )
        spr(c, () => cbFlag(c, px + S * 0.12, py + S * 0.88, S * 0.45, '#e8b81c', t, S));
    }
    if (kind[i] === 6) {
      const pb = { x: i % COLS, y: (i / COLS) | 0, s: 1 };
      spr(c, () => {
        parkFence(c, pb, 0, S);
        parkFence(c, pb, 1, S);
      });
    } /* empty park-zone grass is part of the park too */
    if (kind[i] === 4) {
      const b = blds[bid[i]];
      if (b && i === frontTile(b.x, b.y, b.s, b.s))
        spr(c, () => {
          const pk = PKS.has(b.t);
          if (pk) parkFence(c, b, 0, S);
          drawBuilding(c, b.t, b.x * S, b.y * S, S, t, bid[i]);
          if (pk) parkFence(c, b, 1, S);
        });
      if (b && b.t === 'seaport') {
        for (let k = 0; k < 3; k++)
          for (const [a, bb2] of [
            [b.x + k, b.y - 1],
            [b.x + k, b.y + 3],
            [b.x - 1, b.y + k],
            [b.x + 3, b.y + k],
          ]) {
            const j = T(a, bb2);
            if (j >= 0 && ter[j] && !b._s) {
              b._s = [a, bb2];
            }
          }
        if (b._s && ter[T(...b._s)] && i === frontTile(b.x, b.y, b.s, b.s))
          spr(c, () => ship(c, b._s[0] * S, b._s[1] * S, S, t));
      }
    }
    buildingAgeFactor = 1;
    if (pline[i]) poleAt(c, i, px, py, S);
    if (graf[i] && kind[i] === 3 && lv[i] && S > 7) tag(c, px, py, S, i);
    if (kind[i] === 1 && !den[i] && !ter[i] && !xr[i] && S > 6) streetTrees(c, i, px, py, S, 0);
    if (kind[i] === 1 && M.cong[i] > 0.3 && S > 7) {
      if (ter[i]) setG(brG(i).m);
      setM(c, GM);
      cars(c, px, py, S, t, i);
      if (ter[i]) atT(c, i);
    }
    if (kind[i] === 1 && !den[i] && !ter[i] && !xr[i] && S > 6) streetTrees(c, i, px, py, S, 1);
    if (kind[i] === 1 && xr[i] && den[i] === 2) spr(c, () => railBridge(c, i, px, py, S));
    if (prot[i] && kind[i] === 1 && S > 7) protesters(c, px, py, S, t, i);
  }
  flushQueue(c);
  queuedLots.clear();
  setG(VG);
  setM(c, GM);
}
function liveMovers(c, t) {
  const ord = tilesByDepth();
  portMovers(c, t);
  setG(VG);
  setM(c, GM);
  for (const i of ord)
    if (VIS[i] && fire[i]) {
      const px = (i % COLS) * S,
        py = ((i / COLS) | 0) * S;
      setG(tileG(i));
      withBB(c, px + S * 0.5, py + S * 0.75, () => {
        flame(c, px + S * 0.35, py + S * 0.55, S * 0.18, t);
        flame(c, px + S * 0.65, py + S * 0.45, S * 0.15, t + 1);
        smoke(c, px + S * 0.5, py + S * 0.2, S, t, '#555');
      });
    }
}
function nightShade(c) {
  if (NIGHT) {
    setM(c, SCR);
    c.fillStyle = 'rgba(10,16,48,.5)';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#ffd66b';
    for (const [m, a, b, w, h] of LIT) {
      if (m !== CURM) setM(c, m);
      c.fillRect(a, b, w, h);
    }
  }
}
function calcVIS() {
  for (let i = 0; i < N; i++) {
    const p = P(((i % COLS) + 0.5) * S, (((i / COLS) | 0) + 0.5) * S);
    VIS[i] = p[0] > -S * 4 && p[0] < W + S * 4 && p[1] > -S * 3 && p[1] < H + S * 8 ? 1 : 0;
  }
}
