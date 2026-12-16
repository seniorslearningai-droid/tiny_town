/* slow redevelopment: now and then a university (or, more slowly, any other special zone) tears down one of its older buildings and puts up a different one (it takes about 8 months), and the parks department clears a worn-out park so something new can be built there */
function redevelopDistricts() {
  let ch = 0;
  for (let i = 0; i < N; i++)
    if (rdv[i]) {
      rdv[i]--;
      if (!rdv[i]) {
        bt[i] = st.month;
        ch = 1;
      }
    }
  for (const C of PCOMP) {
    const ut = C.type !== 3;
    if (C.type < 3 || C.stage < 2 || C.cons || !C.blocks || Math.random() > (ut ? 1 / 240 : 1 / 90)) continue;
    /* every other special zone (zoo, theme park, casino, stadium, power, water, waste) modernises too, but more slowly (about once every 20 years each); airports and seaports have no separate blocks to rebuild */ const mods =
      C.blocks.filter(
        (b) => b.on && !b.main && !b.redo && b.tiles.every((j) => st.month - bt[j] >= DISTRICT_WAIT)
      );
    if (!mods.length) continue;
    const b = mods[(Math.random() * mods.length) | 0];
    const bump = () => {
      for (const j of b.tiles) rbn[j] = (rbn[j] % 250) + 1;
    };
    for (const j of b.tiles) rdv[j] = ut ? 10 : 8;
    bump();
    const k0 = b.x + ',' + b.y;
    for (let n = 0; n < 12; n++) {
      layoutDistrict(C);
      const nb = C.blocks.find((q) => q.x + ',' + q.y === k0);
      if (!nb || !C.blocks.some((q) => q !== nb && !q.main && q.v === nb.v)) break;
      bump();
    }
    ch = 1;
    if (ut) {
      const kk = 'lastR' + C.type;
      if (st.month - (st[kk] ?? -99) > 48) {
        st[kk] = st.month;
        news(
          {
            4: 'The zoo is rebuilding one of its old enclosures as something new.',
            5: 'The theme park is tearing down an old attraction to build a new one.',
            6: 'The casino is renovating part of its resort.',
            7: 'The stadium district is rebuilding part of its grounds.',
            8: 'The power works is replacing some of its old equipment with something newer.',
            9: 'The waterworks is replacing some of its old equipment with something newer.',
            11: 'The waste works is rebuilding part of its site with newer equipment.',
          }[C.type]
        );
      }
    } else if (st.month - (st.lastUR ?? -99) > 36) {
      st.lastUR = st.month;
      news('The university is replacing one of its old buildings with something new.');
    }
  }
  if (ch) scanDistricts();
  const old = [];
  blds.forEach((b, id) => {
    if (b && b.pk && age[T(b.x, b.y)] >= DISTRICT_WAIT) old.push(id);
  });
  if (old.length && Math.random() < Math.min(0.35, old.length / 250)) {
    removeB(old[(Math.random() * old.length) | 0]);
    if (st.month - (st.lastPR ?? -99) > 36) {
      st.lastPR = st.month;
      news('The parks department is clearing a worn-out old park to build something new.');
    }
  }
}
