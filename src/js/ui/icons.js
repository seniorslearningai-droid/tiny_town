/* ---------- toolbar icons ---------- */
function icon(cv2, k) {
  const c = cv2.getContext('2d'),
    S = 80,
    t = 1,
    sv = [DPR, GM, LIT];
  DPR = 1;
  LIT = null;
  BOXES = [];
  BBM = null;
  setG(SCR);
  setM(c, SCR);
  c.fillStyle = '#86c463';
  c.fillRect(0, 0, S, S);
  if (B[k] || Z[k]) {
    const Wd = B[k] && B[k].s > 1 ? 50 : 44,
      co = Math.cos(Math.PI / 6),
      si = Math.sin(Math.PI / 6);
    setG([co, TILT * si, -si, TILT * co, 0, 0]);
    const p = P(Wd / 2, Wd / 2);
    GM[4] = 40 - p[0];
    GM[5] = (Z[k] ? 62 : 56) - p[1];
    setM(c, GM);
    if (B[k]) drawBuilding(c, k, 0, 0, Wd / B[k].s, t);
    else if (Z[k].park) {
      Rc(c, 0, 0, Wd, Wd, '#86cf62');
      drawBuilding(c, 'park', 0, 0, Wd / 2, t);
      drawBuilding(c, 'playground', Wd / 2, Wd / 2, Wd / 2, t);
    } else if (Z[k].port) {
      const bk = {
        1: 'airport',
        2: 'seaport',
        3: 'univ',
        4: 'zoo',
        5: 'theme',
        6: 'casino',
        7: 'stadium',
        8: 'coal',
        9: 'pump',
        11: 'recycle',
      }[Z[k].port];
      drawBuilding(c, bk, 0, 0, Wd / B[bk].s, t);
    } else {
      const dn = Z[k].den || 0;
      Rc(c, 0, 0, Wd, Wd, ZG[Z[k].z][dn]);
      drawSingleTileLot(c, Z[k].z, dn ? 3 : 2, dn, 0, 0, 0, 0, Wd, 3, t);
    }
    BOXES = [];
    BBM = null;
    setG(SCR);
    setM(c, SCR);
  } else if (k === 'highway') {
    Rc(c, 0, 10, S, 60, '#4a5058');
    Rc(c, 0, 38, S, 5, '#c9ccd1');
    Rc(c, 0, 35, S, 2, '#f1d36b');
    Rc(c, 0, 44, S, 2, '#f1d36b');
    Rc(c, 0, 14, S, 2, '#fff');
    Rc(c, 0, 64, S, 2, '#fff');
    for (let q = 0; q < 4; q++) {
      Rc(c, q * 22 + 4, 24, 12, 2, '#fff');
      Rc(c, q * 22 + 4, 54, 12, 2, '#fff');
    }
  } else if (k === 'avenue') {
    Rc(c, 0, 16, S, 48, '#4f555d');
    Rc(c, 0, 16, S, 4, '#d4d6da');
    Rc(c, 0, 60, S, 4, '#d4d6da');
    Rc(c, 0, 37, S, 2, '#f1d36b');
    Rc(c, 0, 41, S, 2, '#f1d36b');
    for (let q = 0; q < 4; q++) {
      Rc(c, q * 22 + 4, 27, 12, 2, '#fff');
      Rc(c, q * 22 + 4, 51, 12, 2, '#fff');
    }
  } else if (k === 'road') {
    Rc(c, 0, 24, S, 32, '#5f6670');
    Rc(c, 0, 24, S, 5, '#c9ccd1');
    Rc(c, 0, 51, S, 5, '#c9ccd1');
    for (let q = 0; q < 4; q++) Rc(c, q * 22 + 4, 38, 12, 4, '#f1d36b');
  } else if (k === 'bridge') {
    Rc(c, 0, 50, S, 30, '#4d9fdc');
    Rc(c, 0, 58, S, 3, '#8cc7ee');
    Rc(c, 10, 68, 22, 3, '#8cc7ee');
    for (const px of [14, 40, 66]) Rc(c, px - 4, 34, 8, 40, '#9aa0a8');
    Rc(c, 0, 24, S, 14, '#5f6670');
    Rc(c, 0, 22, S, 4, '#c9ccd1');
    Rc(c, 0, 36, S, 3, '#7d848d');
    for (let q = 0; q < 4; q++) Rc(c, q * 22 + 4, 29, 12, 3, '#f1d36b');
  } else if (k === 'rail') {
    Rc(c, 0, 26, S, 28, '#b9a68e');
    for (let q = 0; q < 8; q++) Rc(c, q * 10 + 3, 26, 4, 28, '#6d4c33');
    Rc(c, 0, 31, S, 4, '#555');
    Rc(c, 0, 45, S, 4, '#555');
  } else if (k === 'bulldoze') {
    RR(c, 14, 30, 44, 22, 4, '#f5b400');
    Rc(c, 40, 20, 14, 14, '#f5b400');
    Rc(c, 43, 23, 8, 8, '#bfe0ff');
    Rc(c, 6, 26, 8, 30, '#7a7a7a');
    Ci(c, 24, 58, 8, '#333');
    Ci(c, 48, 58, 8, '#333');
  } else if (k === 'pline') {
    c.strokeStyle = '#333';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(18, 22);
    c.quadraticCurveTo(40, 34, 62, 22);
    c.stroke();
    for (const px of [18, 62]) {
      Rc(c, px - 3, 20, 6, 48, '#7a5238');
      Rc(c, px - 11, 20, 22, 5, '#5a3d28');
    }
    bolt(c, 40, 52, 12);
  } else if (k === 'inspect') {
    c.strokeStyle = '#fff';
    c.lineWidth = 8;
    c.beginPath();
    c.arc(34, 34, 16, 0, 7);
    c.stroke();
    c.beginPath();
    c.moveTo(46, 46);
    c.lineTo(64, 64);
    c.stroke();
  }
  DPR = sv[0];
  setG(sv[1]);
  LIT = sv[2];
  CURM = null;
  buildingTint = null;
}
