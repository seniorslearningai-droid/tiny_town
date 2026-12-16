function growParks() {
  const cand = [];
  for (let i = 0; i < N; i++) if (kind[i] === 6) cand.push(i);
  if (!cand.length) return;
  const tries = 1 + Math.min(5, (cand.length / 25) | 0);
  for (let n = 0; n < tries; n++) {
    if (Math.random() > 0.4) continue;
    const i = cand[(Math.random() * cand.length) | 0];
    if (kind[i] !== 6) continue;
    const x = i % COLS,
      y = (i / COLS) | 0;
    const far =
      M.rd[i] > 3; /* squares deep inside a park, far from roads, become lawn, trees or a monument */
    const opts = PKOPT.filter(
      ([t]) =>
        (!far || B[t].fill) && (B[t].un || 0) <= st.peak && st.money >= B[t].cost + (B[t].fill ? 0 : 1000)
    );
    if (!opts.length) continue;
    /* only choose among things that fit here; big ones get extra weight while there is room for them */
    const fitAt = (t) => {
      const sz = B[t].s,
        all6 = (ax, ay) => {
          for (let dy = 0; dy < sz; dy++)
            for (let dx = 0; dx < sz; dx++) {
              const j = T(ax + dx, ay + dy);
              if (j < 0 || kind[j] !== 6 || ((dx || dy) && Math.abs(((j / COLS) | 0) - ay - dy) > 0))
                return false;
            }
          return ax >= 0 && ay >= 0 && ax + sz <= COLS && ay + sz <= ROWS;
        };
      const tries2 = [];
      for (let oy2 = 0; oy2 < sz; oy2++) for (let ox2 = 0; ox2 < sz; ox2++) tries2.push([x - ox2, y - oy2]);
      return tries2.find(([ax, ay]) => all6(ax, ay));
    };
    let fit = opts.map(([t, w]) => [t, w * (B[t].s >= 4 ? 3 : 1), fitAt(t)]).filter((o) => o[2]);
    if (!fit.length) continue;
    /* a lone square with no room for anything bigger mostly becomes lawn, trees or a monument */
    if (!fit.some((o) => B[o[0]].s > 1)) fit = fit.map((o) => [o[0], o[1] * (B[o[0]].fill ? 4 : 1), o[2]]);
    let r = Math.random() * fit.reduce((a, o) => a + o[1], 0),
      pk = fit[0];
    for (const o of fit)
      if ((r -= o[1]) < 0) {
        pk = o;
        break;
      }
    place(pk[0], pk[2][0], pk[2][1]);
  }
  if (Math.random() < 0.12) mergeParks();
}
function mergeParks() {
  const big = PKOPT.map((o) => o[0]).filter(
    (t) => B[t].s === 4 && (B[t].un || 0) <= st.peak && st.money >= B[t].cost + 1000
  );
  if (!big.length) return;
  const small = [];
  blds.forEach((b, id) => {
    if (b && b.pk && b.s <= 2) small.push(id);
  });
  if (!small.length) return;
  const b0 = blds[small[(Math.random() * small.length) | 0]];
  for (let oy = b0.y + b0.s - 4; oy <= b0.y; oy++)
    for (let ox = b0.x + b0.s - 4; ox <= b0.x; ox++) {
      if (ox < 0 || oy < 0 || ox + 4 > COLS || oy + 4 > ROWS) continue;
      const ids = new Set();
      let ok = true;
      for (let dy = 0; dy < 4 && ok; dy++)
        for (let dx = 0; dx < 4 && ok; dx++) {
          const i = T(ox + dx, oy + dy);
          if (ter[i] || !FLAT[i]) ok = false;
          else if (kind[i] === 4) {
            const b = blds[bid[i]];
            if (
              !b ||
              !b.pk ||
              age[T(b.x, b.y)] < DISTRICT_WAIT ||
              b.s > 2 ||
              b.x < ox ||
              b.y < oy ||
              b.x + b.s > ox + 4 ||
              b.y + b.s > oy + 4
            )
              ok = false;
            else ids.add(bid[i]);
          } else if (kind[i] !== 6) ok = false;
        }
      if (!ok || ids.size < 2) continue;
      const t = big[(Math.random() * big.length) | 0];
      ids.forEach(removeB);
      place(t, ox, oy);
      if (kind[T(ox, oy)] === 4) news(`Small parks joined up into a new ${B[t].n.toLowerCase()}.`);
      return;
    }
}
