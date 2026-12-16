// one big building on a combined lot, drawn from the lot's top-left corner
const TL = {
  '1x2': [[0.12, 0.5, 0.76, 0.42, 1]],
  '2x1': [
    [0.06, 0.3, 0.4, 0.6, 1],
    [0.54, 0.4, 0.4, 0.5, 0.75],
  ],
  '2x2': [
    [0.08, 0.5, 0.5, 0.42, 1.25],
    [0.64, 0.62, 0.3, 0.3, 0.8],
  ],
  '2x3': [
    [0.08, 0.2, 0.5, 0.26, 1],
    [0.5, 0.68, 0.42, 0.26, 1.35],
  ],
  '3x2': [
    [0.05, 0.45, 0.3, 0.45, 1],
    [0.38, 0.5, 0.3, 0.42, 1.45],
    [0.72, 0.55, 0.24, 0.35, 0.8],
  ],
  '3x3': [
    [0.06, 0.25, 0.3, 0.24, 0.9],
    [0.38, 0.62, 0.3, 0.3, 1.6],
    [0.72, 0.4, 0.24, 0.26, 1.1],
  ],
  '4x4': [
    [0.06, 0.2, 0.26, 0.22, 1],
    [0.68, 0.2, 0.26, 0.2, 1.1],
    [0.06, 0.7, 0.24, 0.22, 1.2],
    [0.38, 0.6, 0.28, 0.32, 2.1],
    [0.72, 0.72, 0.22, 0.2, 0.9],
  ],
};
// big high-density lots: a few towers set in open space with lawns, trees, a plaza, fountain, sculpture and people
const TL2 = {
  '2x3': [
    [
      [0.1, 0.06, 0.5, 0.28, 1.2],
      [0.5, 0.64, 0.4, 0.28, 1.5],
    ],
    [[0.25, 0.36, 0.5, 0.3, 1.7]],
  ],
  '3x2': [
    [
      [0.06, 0.1, 0.28, 0.42, 1],
      [0.6, 0.48, 0.32, 0.42, 1.5],
    ],
    [
      [0.36, 0.3, 0.3, 0.45, 1.8],
      [0.06, 0.62, 0.2, 0.3, 0.7],
    ],
  ],
  '3x3': [
    [
      [0.08, 0.08, 0.28, 0.28, 1.1],
      [0.6, 0.56, 0.3, 0.3, 1.7],
    ],
    [[0.36, 0.36, 0.3, 0.3, 2]],
    [
      [0.08, 0.56, 0.26, 0.34, 1.2],
      [0.56, 0.08, 0.34, 0.26, 1.4],
      [0.64, 0.64, 0.24, 0.24, 0.9],
    ],
  ],
  '4x4': [
    [
      [0.08, 0.08, 0.24, 0.24, 1.2],
      [0.66, 0.1, 0.24, 0.22, 1],
      [0.38, 0.56, 0.26, 0.3, 2.3],
    ],
    [
      [0.08, 0.6, 0.22, 0.3, 1.3],
      [0.6, 0.6, 0.3, 0.3, 1.8],
      [0.4, 0.1, 0.22, 0.22, 1.4],
    ],
    [[0.38, 0.38, 0.24, 0.24, 2.6]],
  ],
};
/* keeps towers from getting absurdly tall: anything above 2 squares high grows only half as fast, so the tallest are about 40% lower */
function tallK(h, S) {
  const k = S * 2;
  return Math.min(h <= k ? h : k + (h - k) * 0.5, CAPH);
}
let CAPH = Infinity;
const HCAP = (area) => 1.3 + (Math.sqrt(area) - 1) * 1.6,
  capLot = (area, S) => {
    CAPH = S * HCAP(area);
  };
function drawBuilding(c, k, x, y, S, t, id = -1, Wo = 0) {
  drawBuildingStructure(c, k, x, y, S, t, id, Wo);
  if (t && SVCL[k] && S >= 26) {
    const W = Wo || S * ((id >= 0 && blds[id]?.t === k && blds[id].s) || B[k].s),
      m0 = CURM;
    try {
      SVCL[k](c, x, y, W, S, t, id);
    } finally {
      if (m0) setM(c, m0);
    }
  }
}
/* life round the city services: officers on foot and a bike patrol at the police station, firefighters washing the engine and drilling with a hose, an air ambulance landing on the clinic roof, kids at play time in the schoolyard, story time on the library lawn, a guided tour queueing at the museum */
const SVCL = {
  police: (c, x, y, W, S, t, id) => {
    const X = (f) => x + W * f,
      Y = (f) => y + W * f;
    for (let k = 0; k < 2; k++) {
      const u = (((t * 0.03 * (k ? 1 : -1) + k * 0.5) % 1) + 1) % 1;
      zPpl(c, X(0.06 + u * 0.5), Y(0.96), S * 0.85, '#1f3f8a');
    }
    {
      const an = t * 0.35 + (id || 0),
        bx = X(0.33) + Math.cos(an) * W * 0.3,
        by2 = Y(0.8) + Math.sin(an) * W * 0.06;
      for (const o of [-0.02, 0.02])
        sdot(c, P(bx + o * S, by2, S * 0.015), Math.max(1, S * 0.016), '#2b2f36');
      seg(
        c,
        P(bx - S * 0.02, by2, S * 0.03),
        P(bx + S * 0.02, by2, S * 0.03),
        '#2f5ec4',
        Math.max(1, S * 0.012)
      );
      zPpl(c, bx, by2, S * 0.6, '#1f3f8a');
      sdot(c, P(bx, by2, S * 0.14), Math.max(1, S * 0.012), ((t * 4) | 0) % 2 ? '#3d8bfd' : '#e5484d');
    }
  },
  firest: (c, x, y, W, S, t, id) => {
    const X = (f) => x + W * f,
      Y = (f) => y + W * f,
      home = Math.sin(t * 0.25) <= 0.2;
    if (!home) return;
    const ph = Math.sin(t * 0.4 + (id || 0));
    for (const [fx, col] of [
      [0.25, '#f5c518'],
      [0.55, '#2b2f36'],
    ])
      zPpl(c, X(fx), Y(0.9), S * 0.85, col);
    if (ph > 0.2) {
      const a = [X(0.55), Y(0.9), S * 0.08],
        b = [X(0.85), Y(0.25), W * 0.5];
      for (let k = 0; k < 12; k++) {
        const u = (k / 12 + t * 0.8) % 1,
          q = P(
            a[0] + (b[0] - a[0]) * u,
            a[1] + (b[1] - a[1]) * u,
            a[2] + (b[2] - a[2]) * u + Math.sin(u * Math.PI) * W * 0.18
          );
        sdot(c, q, Math.max(1, S * 0.018 * (1 - u * 0.4)), 'rgba(170,215,255,.9)');
      }
    } else {
      for (let k = 0; k < 6; k++) {
        const an = t * 3 + k;
        sdot(
          c,
          P(X(0.3) + Math.cos(an) * S * 0.06, Y(0.88), S * (0.05 + 0.05 * Math.abs(Math.sin(an)))),
          Math.max(1, S * 0.014),
          'rgba(220,240,255,.9)'
        );
      }
    }
    const dx = X(0.7) + Math.sin(t * 0.6) * W * 0.06;
    sdot(c, P(dx, Y(0.93), S * 0.03), Math.max(1.2, S * 0.025), '#ffffff');
    sdot(c, P(dx + S * 0.03, Y(0.93), S * 0.05), Math.max(1, S * 0.016), '#ffffff');
    sdot(c, P(dx - S * 0.005, Y(0.93), S * 0.035), Math.max(0.8, S * 0.01), '#2b2f36');
  },
  clinic: (c, x, y, W, S, t, id) => {
    const X = (f) => x + W * f,
      Y = (f) => y + W * f,
      h = W * 0.62,
      ph = (((t * 0.04 + (id || 0) * 0.13) % 1) + 1) % 1;
    if (ph > 0.9) return;
    const z =
        ph < 0.3 ? h + W * 0.9 * (1 - ph / 0.3) : ph < 0.6 ? h + W * 0.02 : h + W * 0.9 * ((ph - 0.6) / 0.3),
      hx = X(0.33) + (ph < 0.3 ? (1 - ph / 0.3) * W * 0.5 : ph > 0.6 ? (-(ph - 0.6) / 0.3) * W * 0.5 : 0),
      hy = Y(0.33);
    box3(c, hx - W * 0.07, hy - W * 0.035, W * 0.14, W * 0.07, z, W * 0.06, '#ffffff', '#e5484d', 0);
    seg(
      c,
      P(hx + W * 0.07, hy, z + W * 0.04),
      P(hx + W * 0.17, hy, z + W * 0.05),
      '#e5484d',
      Math.max(1, S * 0.02)
    );
    const r = P(hx, hy, z + W * 0.08),
      an = t * 25;
    scr(c, () => {
      c.strokeStyle = 'rgba(40,45,52,.8)';
      c.lineWidth = Math.max(1, S * 0.015);
      c.beginPath();
      c.moveTo(r[0] - Math.cos(an) * W * 0.14, r[1] - Math.sin(an) * W * 0.04);
      c.lineTo(r[0] + Math.cos(an) * W * 0.14, r[1] + Math.sin(an) * W * 0.04);
      c.stroke();
    });
    sdot(c, P(hx, hy, z + W * 0.065), Math.max(1, S * 0.015), ((t * 4) | 0) % 2 ? '#e5484d' : '#ffffff');
  },
  school: (c, x, y, W, S, t, id) => {
    const X = (f) => x + W * f,
      Y = (f) => y + W * f;
    if (Math.sin(t * 0.12 + (id || 0)) < -0.2 || NIGHT) return;
    for (let k = 0; k < 7; k++) {
      const an = t * (0.6 + k * 0.07) + k * 0.9,
        px = X(0.74) + Math.cos(an) * W * 0.15,
        py = Y(0.24) + Math.sin(an * 1.3) * W * 0.1;
      zPpl(c, px, py, S * 0.6, CROWD[(k + 3) % CROWD.length]);
    }
    const bx = X(0.74) + Math.sin(t * 0.9) * W * 0.12,
      by2 = Y(0.24) + Math.cos(t * 0.7) * W * 0.08;
    sdot(c, P(bx, by2, S * 0.02 + Math.abs(Math.sin(t * 4)) * S * 0.12), Math.max(1.2, S * 0.022), '#ffffff');
  },
  library: (c, x, y, W, S, t, id) => {
    const X = (f) => x + W * f,
      Y = (f) => y + W * f,
      cx = X(0.85),
      cy = Y(0.9);
    if (!NIGHT && Math.sin(t * 0.1 + (id || 0)) > -0.3) {
      zPpl(c, cx, cy - S * 0.08, S * 0.85, '#7a5cd6');
      sdot(c, P(cx + S * 0.02, cy - S * 0.08, S * 0.09), Math.max(1, S * 0.02), '#e5484d');
      for (let k = 0; k < 4; k++) {
        const an = Math.PI * 0.15 + k * 0.25;
        zPpl(
          c,
          cx + Math.cos(an) * S * 0.14 - S * 0.07,
          cy + Math.sin(an) * S * 0.06,
          S * 0.5,
          CROWD[(k + 1) % CROWD.length]
        );
      }
    }
    for (let k = 0; k < 2; k++) {
      const u = (((t * 0.025 * (k ? 1 : -1) + k * 0.4) % 1) + 1) % 1;
      zPpl(c, X(0.08 + u * 0.6), Y(0.97), S * 0.85, CROWD[(k + 5) % CROWD.length]);
    }
  },
  museum: (c, x, y, W, S, t, id) => {
    const X = (f) => x + W * f,
      Y = (f) => y + W * f;
    if (NIGHT) return;
    const gx = X(0.3) + Math.sin(t * 0.2) * W * 0.1,
      gy = Y(0.8);
    zPpl(c, gx, gy, S * 0.85, '#3fb85c');
    const b = P(gx + S * 0.03, gy, S * 0.32);
    seg(c, P(gx + S * 0.03, gy, S * 0.1), b, '#8a5a3c', Math.max(1, S * 0.012));
    scr(c, () => {
      c.fillStyle = '#f5c518';
      c.fillRect(b[0], b[1], S * 0.07, S * 0.045);
    });
    for (let k = 0; k < 6; k++)
      zPpl(c, gx - S * (0.08 + k * 0.06), gy + S * ((k % 2) * 0.04), S * 0.8, CROWD[(k + 2) % CROWD.length]);
    if (Math.sin(t * 0.08 + (id || 0)) > 0.5) {
      const vx = X(0.55),
        vy = Y(0.92);
      box3(c, vx, vy, W * 0.35, W * 0.1, S * 0.02, W * 0.12, '#3d8bfd', '#2f6fd0', 0);
      faceDo(c, vx, vy, W * 0.35, W * 0.1, () => {
        c.fillStyle = '#bfe0f5';
        for (let q = 0; q < 5; q++)
          c.fillRect(vx + W * (0.02 + q * 0.065), vy + W * 0.1 - W * 0.11, W * 0.05, W * 0.04);
      });
    }
  },
};
function drawBuildingStructure(c, k, x, y, S, t, id = -1, Wo = 0) {
  const W = Wo || S * ((id >= 0 && blds[id]?.t === k && blds[id].s) || B[k].s);
  switch (k) {
    case 'coal':
      return drawCoalPlantBuilding(c, x, y, W, S, t);
    case 'wind':
      return drawWindTurbineBuilding(c, x, y, W, t);
    case 'nuclear':
      drawNuclearPlant(c, x, y, W, S, t);
      break;
    case 'solar':
      return drawSolarPlantBuilding(c, x, y, W, S, t);
    case 'pump':
      return drawPumpStationBuilding(c, x, y, W, S, t);
    case 'sewage':
      return drawTreatmentPlantBuilding(c, x, y, W, S, t);
    case 'dump':
      return drawLandfillBuilding(c, x, y, W, S, t);
    case 'recycle':
      return drawRecyclingCenterBuilding(c, x, y, W, S, t);
    case 'police':
      return drawPoliceBuilding(c, x, y, W, S, t);
    case 'firest':
      return drawFireStationBuilding(c, x, y, W, S, t);
    case 'clinic':
      return drawClinicBuilding(c, x, y, W, S, t);
    case 'school':
      return drawSchoolBuilding(c, x, y, W, S, t);
    case 'library':
      return drawLibraryBuilding(c, x, y, W, S);
    case 'museum':
      return drawMuseumBuilding(c, x, y, W);
    case 'univ':
      return drawUniversityBuilding(c, x, y, W, S, t);
    case 'park':
      return drawParkBuilding(c, x, y, W, t, id);
    case 'playground':
      return drawPlaygroundBuilding(c, x, y, W, t);
    case 'fountain':
      return drawFountainBuilding(c, x, y, W, t);
    case 'restaurant':
      return drawRestaurantBuilding(c, x, y, W, S, t);
    case 'pool':
      return drawPoolBuilding(c, x, y, W, t);
    case 'lawn':
    case 'grove':
      return drawGroveOrLawnBuilding(c, x, y, W, S, k);
    case 'monument':
      return drawMonumentBuilding(c, x, y, W, S);
    case 'meadow':
      return drawMeadowBuilding(c, x, y, W, S);
    case 'rosegarden':
      return drawRosegardenBuilding(c, x, y, W);
    case 'formal':
      return drawFormalBuilding(c, x, y, W);
    case 'ballfield':
      return drawBallfieldBuilding(c, x, y, W);
    case 'track':
      return drawTrackBuilding(c, x, y, W, S, t);
    case 'rink':
      return drawRinkBuilding(c, x, y, W, t);
    case 'zoo':
      return drawZooBuilding(c, x, y, W, S, t);
    case 'theme':
      return drawThemeParkBuilding(c, x, y, W, S, t);
    case 'casino':
      return drawCasinoBuilding(c, x, y, W, S, t);
    case 'stadium':
      return drawStadiumBuilding(c, x, y, W, S, t);
    case 'seaport':
      return drawSeaportBuilding(c, x, y, W, S, t);
    case 'airport':
      return drawAirportBuilding(c, x, y, W, t);
    case 'station':
      return drawStationBuilding(c, x, y, W, S, t, id);
  }
}
