const APN = [0, 30, 48, 60, 84];
function portCap(C) {
  if (C.type >= 3) {
    const a = C.tiles.length;
    return a >= 36 ? 4 : a >= 25 ? 3 : a >= 16 ? 2 : a >= 9 ? 1 : 0;
  }
  if (C.type === 1) {
    const a = C.tiles.length,
      W = C.W - 2,
      L = C.L - 2;
    if (L < 4 || W < 2) return 0;
    let k = 0;
    for (let s2 = 1; s2 <= 4; s2++) if (a >= APN[s2] && (s2 < 2 || W >= 3)) k = s2;
    return k;
  }
  if (!C.quay.length) return 0;
  const a = C.tiles.length;
  return a >= 20 ? 4 : a >= 12 ? 3 : a >= 6 ? 2 : a >= 2 ? 1 : 0;
}
const PGATE = {
    1: [0, 0, 600, 2500, 7000],
    2: [0, 0, 500, 2000, 6000],
    3: [0, 1500, 4000, 9000, 20000],
    4: [0, 1500, 4000, 9000, 18000],
    5: [0, 3000, 7000, 14000, 30000],
    6: [0, 1000, 3000, 8000, 16000],
    7: [0, 2000, 5000, 11000, 22000],
    8: [0, 0, 0, 0, 0],
    9: [0, 0, 0, 0, 0],
    10: [0, 0, 0, 0, 0],
    11: [0, 0, 0, 0, 0],
  },
  PWAIT = [0, 3, 18, 24, 36],
  UWAIT = [0, 1, 3, 5, 7];
function portHint(C) {
  const cap = portCap(C),
    s = C.stage,
    nm = PNAME[C.type];
  if (s >= 4)
    return C.type >= 3
      ? [
          '',
          '',
          '',
          'Fully grown. Students come from all over the country.',
          'Fully grown. Visitors come from far away to see the animals.',
          'Fully grown. Tourists pour in for the rides.',
          'Fully grown. High rollers fly in from all over.',
          'Fully grown. Big games fill the city with fans.',
        ][C.type] || 'Fully grown: running at full output.'
      : 'Fully grown. Planes and ships keep the town busy.';
  if (C.rd > 5) return 'Needs a road within 5 tiles.';
  if (!C.pw && C.type !== 8) return 'Needs power.';
  if (C.type >= 3 && cap <= s)
    return C.tiles.length < 9
      ? 'Make the zone at least 3x3 to open.'
      : 'Make the zone bigger to grow: the next stage needs ' +
          [9, 16, 25, 36][s] +
          ' squares (now ' +
          C.tiles.length +
          ').';
  if (C.type >= 3 && PGATE[C.type][s + 1] > st.pop)
    return nm[s + 1] + ' needs ' + PGATE[C.type][s + 1].toLocaleString('en-US') + ' people.';
  if (cap <= s)
    return C.type === 1
      ? C.L < 6 || C.W < (s >= 1 ? 5 : 4)
        ? 'Make the zone at least 6 tiles long and ' +
          (s >= 1 ? 5 : 4) +
          ' wide (the outer ring is a fenced grass buffer).'
        : 'Make the zone bigger to grow: ' +
          nm[s + 1] +
          ' needs ' +
          APN[s + 1] +
          ' squares (now ' +
          C.tiles.length +
          ').'
      : !C.quay.length
        ? 'Must touch the water.'
        : 'Make the zone bigger to grow into a ' + nm[s + 1].toLowerCase() + '.';
  const need = PGATE[C.type][s + 1];
  if (need > st.pop && C.type === 1) return nm[s + 1] + ' needs ' + need.toLocaleString('en-US') + ' people.';
  return C.cons ? 'Under construction!' : 'Growing: ' + nm[s + 1].toLowerCase() + ' coming soon.';
}
function growDistricts(pop, ji) {
  for (const C of PCOMP) {
    if (C.cons || C.rd > 5 || (!C.pw && C.type !== 8)) continue;
    const cap = portCap(C);
    if (C.stage >= cap) continue;
    const s = C.stage + 1;
    const gate = C.type === 2 ? pop + ji * 3 : pop;
    if (gate < PGATE[C.type][s] || C.age < (C.type >= 8 ? UWAIT : PWAIT)[s] || Math.random() > 0.18) continue;
    for (const j of C.tiles) {
      lv[j] = s;
      cons[j] = 4 + s * 2;
      age[j] = 0;
    }
    C.stage = s;
    C.cons = 4 + s * 2;
    news(
      C.type >= 3
        ? {
            8: [
              '',
              'A power station starts up in the power zone.',
              'The power zone grows into a power plant.',
              'More generators come online in the power zone.',
              'The power zone is now a huge power park!',
            ],
            9: [
              '',
              'A water station starts pumping.',
              'The water zone grows into a waterworks.',
              'The waterworks adds reservoirs and towers.',
              'The water zone is now a huge waterworks!',
            ],
            11: [
              '',
              'A waste station opens.',
              'The waste center expands treatment capacity.',
              'The waste works adds recycling and composting.',
              'The city now has a major waste complex!',
            ],
            3: [
              '',
              'A college opens its doors round a green quad!',
              'The college becomes a university, with new lecture halls and labs!',
              'The university campus keeps growing!',
              'We have a grand university, famous far and wide!',
            ],
            4: [
              '',
              'A small animal park opens. Children love it!',
              'The animal park grows into a proper zoo!',
              'The zoo adds new enclosures: it is now a city zoo!',
              'The zoo becomes a safari zoo with animals from every continent!',
            ],
            6: [
              '',
              'A card club opens its doors. Place your bets!',
              'The card club grows into a real casino!',
              'Our casino becomes a resort with a hotel and a show!',
              'A whole casino strip lights up the night!',
            ],
            7: [
              '',
              'A sports ground opens: the first match is on!',
              'The sports ground grows into a stadium!',
              'The stadium becomes a sports park with arenas and pitches!',
              'We have a mega stadium complex. Fans pour in on game day!',
            ],
            5: [
              '',
              'A funfair opens with its first rides!',
              'The funfair grows into a theme park!',
              'New roller coasters: our theme park is getting big!',
              'The theme park is now a mega resort park. Tourists pour in!',
            ],
          }[C.type][s]
        : C.type === 1
          ? [
              '',
              'A grass airstrip opens. Small planes are flying in!',
              'Our airport gets a paved runway and a terminal!',
              'Jets arrive: the airport is now a city airport!',
              'The airport goes international!',
            ][s]
          : [
              '',
              'Fishing boats tie up at the new dock.',
              'A cargo wharf opens with its first crane!',
              'Container ships arrive: we have a container port!',
              'The port is now a mega port!',
            ][s]
    );
  }
}
/* ---------- university, zoo and theme park zones: they grow in stages like the ports ---------- */
const zScale = (C) => (C.stage / 4) * Math.min(1.8, Math.max(0.6, Math.sqrt(C.tiles.length / 16)));
function zoneFx() {
  for (const C of PCOMP) {
    if (C.type < 3 || !C.stage) continue;
    const d = C.type >= 8 ? utilityEffects(C) : B[PZK[C.type]];
    let sx = 0,
      sy = 0;
    for (const j of C.tiles) {
      sx += (j % COLS) + 0.5;
      sy += ((j / COLS) | 0) + 0.5;
    }
    const n = C.tiles.length,
      cx = sx / n,
      cy = sy / n;
    const sz = Math.min(1.7, Math.max(0.8, Math.sqrt(n / 16))),
      r = d.r * (0.7 + 0.1 * C.stage) * sz,
      k = 0.45 + 0.15 * C.stage;
    for (const f in d.fx) (d.soft ? stampSoft : stamp)(M[f], cx, cy, r, d.fx[f] * k);
  }
}
