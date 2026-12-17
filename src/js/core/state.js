const FXN = {
  police: 'Police',
  fire: 'Fire safety',
  edu: 'Education',
  health: 'Health',
  fun: 'Fun',
  lv: 'Land value',
  pol: 'Pollution',
  crim: 'Crime',
  ugly: 'Eyesore (lowers land value)',
};
/* ---------- state ---------- */
let rdv,
  rbn,
  hv,
  bt,
  her,
  xr,
  pz,
  cons,
  anc,
  lw,
  lh,
  pline,
  aban,
  outageMonths,
  den,
  age,
  ter,
  tree,
  kind,
  zt,
  lv,
  tech,
  bid,
  fire,
  charred,
  fam,
  prot,
  litter,
  graf,
  pow,
  wat,
  blds,
  S0,
  elev,
  FLAT,
  CORN,
  MAXE = 0,
  VG = [1, 0, 0, 1, 0, 0];
let st = {};
const M = {
  work: 0,
  shop: 0,
  police: 0,
  fire: 0,
  edu: 0,
  health: 0,
  fun: 0,
  lv: 0,
  pol: 0,
  lval: 0,
  crime: 0,
  rd: 0,
  wnear: 0,
  waterDistance: 0,
  mountainDistance: 0,
  taxLand: 0,
  hap: 0,
  ugly: 0,
  nat: 0,
  lit: 0,
  ab: 0,
  traf: 0,
  cong: 0,
  crim: 0,
};
for (const k in M) M[k] = new Float32Array(N);
function fresh() {
  hasMonthlyMapData = false;
  ter = new Uint8Array(N);
  elev = new Uint8Array(N);
  tree = new Uint8Array(N);
  kind = new Uint8Array(N);
  zt = new Uint8Array(N);
  lv = new Uint8Array(N);
  tech = new Uint8Array(N);
  bid = new Int16Array(N).fill(-1);
  fire = new Uint8Array(N);
  charred = new Uint8Array(N);
  fam = new Uint8Array(N);
  pline = new Uint8Array(N);
  aban = new Uint8Array(N);
  outageMonths = new Uint8Array(N);
  den = new Uint8Array(N);
  age = new Uint16Array(N);
  anc = Int32Array.from({ length: N }, (_, i) => i); /* square numbers go past 32,767 on big maps */
  lw = new Uint8Array(N).fill(1);
  lh = new Uint8Array(N).fill(1);
  prot = new Uint8Array(N);
  litter = new Uint8Array(N);
  graf = new Uint8Array(N);
  cons = new Uint8Array(N);
  pz = new Uint8Array(N);
  xr = new Uint8Array(N);
  bt = new Int32Array(N);
  her = new Uint8Array(N);
  rbn = new Uint8Array(N);
  rdv = new Uint8Array(N);
  hv = new Uint8Array(N);
  blds = [];
  st = {
    money: 100000,
    month: 0,
    tax: 9,
    taxF: 9,
    speed: 0,
    peak: 0,
    news: [],
    pop: 0,
    happy: 50,
    lastIn: 0,
    lastOut: 0,
    seen: {},
  };
  st.history = startHistory(st);
  genTerrain();
  genElev();
  const nf = Math.round((9 * N) / 1320);
  for (let f = 0; f < nf; f++) {
    const cx = Math.random() * COLS,
      cy = Math.random() * ROWS,
      r = 2 + Math.random() * 3.5;
    for (let y = Math.max(0, (cy - r) | 0); y <= Math.min(ROWS - 1, cy + r); y++)
      for (let x2 = Math.max(0, (cx - r) | 0); x2 <= Math.min(COLS - 1, cx + r); x2++) {
        const i = y * COLS + x2;
        if (!ter[i] && Math.hypot(x2 - cx, y - cy) < r && Math.random() < 0.75) tree[i] = 1;
      }
  }
  st.origTree = [...tree];
  news('Welcome to Tinytown! Start with a road, some homes and a power zone.');
}
const T = (x, y) => (x < 0 || y < 0 || x >= COLS || y >= ROWS ? -1 : y * COLS + x);
