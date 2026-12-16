// the main reason an empty zone tile is not growing (null if it should grow soon)
function whyNot(i) {
  if (charred[i] || kind[i] !== 3 || lv[i] || aban[i] || cons[i] || fire[i]) return null;
  const z = zt[i],
    d = D[['', 'R', 'C', 'I'][z]];
  if (lotT(i).every((j) => M.rd[j] > 5)) return 'road';
  if (!pow[i]) return 'power';
  if (!wat[i]) return 'water';
  if (M.crime[i] > (z === 3 ? 75 : 62)) return 'crime';
  if (z === 1 && M.pol[i] > 60) return 'smog';
  if (d <= 0) return 'demand';
  return null;
}
const WHY = {
  road: 'Not growing: too far from a road. Zones need a road within 5 tiles.',
  power: 'Not growing: no power. Connect it to a power zone with power lines.',
  water: 'Not growing: no water. Paint a water zone.',
  crime: 'Not growing: too much crime here. Build a police station nearby.',
  smog: 'Not growing: the air is too dirty for homes. Move industry away or plant parks.',
  demand:
    'Not growing: nobody wants this kind of zone right now (see "What people want"). It will fill in as the town grows.',
};
function complaint(i, unemp) {
  return !pow[i]
    ? 'power'
    : !wat[i]
      ? 'water'
      : M.crime[i] > 35
        ? 'safe streets'
        : M.pol[i] > 35
          ? 'clean air'
          : M.traf[i] > 25
            ? 'less traffic'
            : M.edu[i] < 25
              ? 'schools'
              : st.tax > acceptedTaxRate + 2
                ? 'lower taxes'
                : unemp > 0.12
                  ? 'jobs'
                  : M.fun[i] < 20
                    ? 'parks'
                    : U.wasteShort
                      ? 'waste collection'
                      : 'a better town';
}
