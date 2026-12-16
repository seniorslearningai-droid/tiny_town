function closeFacade(c, x, y, w, d, z, h) {
  const base = y + d - z,
    top = base - h,
    trim = Math.min(S * 0.023, h * 0.075);
  c.save();
  for (const m of faceMs({ x, y, w, d })) {
    if (Math.abs(m[0]) * w < 9) continue;
    setM(c, m);
    // Recessed foundation, fascia and the shadow immediately below the eaves.
    c.fillStyle = 'rgba(21,29,42,.21)';
    c.fillRect(x, base - 2 * trim, w, 2 * trim);
    c.fillRect(x, top + trim, w, trim * 1.35);
    c.fillStyle = 'rgba(255,250,232,.48)';
    c.fillRect(x, top, w, trim);
    c.fillRect(x + trim, top, trim * 0.65, h);
    if (S < FINE_ZOOM) continue;
    if (h > S * 0.48 && w > S * 0.35) {
      // Short rainwater outlet and fasteners at the foot of the downpipe.
      c.fillStyle = 'rgba(41,51,60,.52)';
      c.fillRect(x + w - 4 * trim, base - 2.2 * trim, 2.5 * trim, trim);
      c.fillStyle = 'rgba(255,255,250,.66)';
      c.fillRect(x + w - 4 * trim, base - 2.2 * trim, trim * 0.4, trim);
    }
    const pipe = x + w - trim * 2.6;
    c.fillStyle = 'rgba(30,44,60,.42)';
    c.fillRect(pipe, top, trim, h);
    c.fillStyle = 'rgba(239,245,250,.66)';
    c.fillRect(pipe, top, trim * 0.42, h);
    c.fillStyle = 'rgba(33,41,50,.55)';
    for (let j = top + trim * 4; j < base - trim; j += S * 0.28)
      c.fillRect(pipe - trim * 0.35, j, trim * 1.7, trim * 0.42);
    // Panel joints on taller buildings, behind the glass.
    if (h > S * 0.6) {
      c.fillStyle = 'rgba(12,34,54,.12)';
      const bays = Math.min(14, Math.ceil(w / (S * 0.27)));
      for (let k = 1; k < bays; k++) c.fillRect(x + (w * k) / bays, top + 2 * trim, 0.8, h - 3 * trim);
    }
  }
  c.restore();
  CURM = SCR;
}
function roofTrim(c, x, y, w, d, z) {
  const edge = Math.min(w, d) * 0.065;
  c.save();
  setM(c, roofM(z));
  c.lineWidth = Math.max(0.7, S * 0.012);
  c.strokeStyle = 'rgba(23,39,52,.25)';
  c.strokeRect(x + edge, y + edge, w - edge * 2, d - edge * 2);
  c.fillStyle = 'rgba(255,255,255,.44)';
  c.fillRect(x, y, w, S * 0.015);
  c.fillRect(x, y, S * 0.015, d);
  if (S >= FINE_ZOOM && Math.min(w, d) > S * 0.42) {
    // Flush ventilation grille with louvres and a sunlit rim.
    const a = x + w * 0.14,
      b = y + d * 0.16,
      size = Math.min(S * 0.14, w * 0.25, d * 0.25);
    c.fillStyle = 'rgba(18,31,43,.52)';
    c.fillRect(a, b, size, size);
    c.fillStyle = 'rgba(241,247,249,.66)';
    for (let j = 0; j < 4; j++) c.fillRect(a, b + j * size * 0.24, size, size * 0.09);
  }
  c.restore();
  CURM = SCR;
}
function drawBoxFaces(c, x, y, w, d, z0, h, top, side, sh = 1) {
  setM(c, SCR);
  if (buildingTint) {
    const ta = buildingTint === ZTN[2] ? 0.36 : buildingTint === ZTN[1] ? 0.36 : 0.27;
    top = mix(top, buildingTint, ta);
    side = mix(side, buildingTint, ta);
  }
  const z1 = z0 + h;
  if (sh && !z0 && h > 0) {
    const o = h * 0.45;
    poly(
      c,
      [
        P(x, y),
        P(x + w, y),
        P(x + w + o, y + o * 0.6),
        P(x + w + o, y + d + o * 0.6),
        P(x + o, y + d + o * 0.6),
        P(x, y + d),
      ],
      'rgba(20,40,20,.2)'
    );
  }
  for (const [x1, y1, x2, y2, nx, ny] of SIDES(x, y, w, d)) {
    if (GM[1] * nx + GM[3] * ny <= 0.001) continue;
    const sx = GM[0] * nx + GM[2] * ny;
    poly(c, [P(x1, y1, z0), P(x2, y2, z0), P(x2, y2, z1), P(x1, y1, z1)], shade(side, -0.08 - 0.2 * sx));
  }
  const detail = showCloseDetail() && z0 >= 0 && h >= S * 0.14 && w >= S * 0.22 && d >= S * 0.18;
  if (detail) closeFacade(c, x, y, w, d, z0, h);
  poly(c, [P(x, y, z1), P(x + w, y, z1), P(x + w, y + d, z1), P(x, y + d, z1)], top);
  if (detail) roofTrim(c, x, y, w, d, z1);
}
function block(c, x, y, w, d, h, top, side) {
  BOXES.push({ x, y, w, d, h });
  box3(c, x, y, w, d, 0, h, top, side);
  if (S > 9 && h > S * 0.15) bDetail(c, x, y, w, d, h, top);
}
