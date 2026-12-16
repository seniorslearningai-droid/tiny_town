/* the smaller buildings and attractions that fill out a campus, zoo or theme park */
/* casino and stadium zone helpers: a palm, a person, team colours */
function zPalm(c, px, py, S, t) {
  const h = S * 0.6;
  seg(c, P(px, py, 0), P(px + S * 0.02, py, h), '#8a5f3a', Math.max(1, S * 0.04));
  const q = P(px + S * 0.02, py, h);
  scr(c, () => {
    c.strokeStyle = '#3fa860';
    c.lineWidth = Math.max(1.2, S * 0.05);
    for (let k = 0; k < 6; k++) {
      const an = (k / 6) * 6.283 + Math.sin(t + px) * 0.1;
      c.beginPath();
      c.moveTo(q[0], q[1]);
      c.quadraticCurveTo(
        q[0] + Math.cos(an) * S * 0.15,
        q[1] + Math.sin(an) * S * 0.06 - S * 0.08,
        q[0] + Math.cos(an) * S * 0.26,
        q[1] + Math.sin(an) * S * 0.12 + S * 0.04
      );
      c.stroke();
    }
  });
}
function zPpl(c, px, py, S, col) {
  const b = P(px, py, 0);
  scr(c, () => {
    c.fillStyle = 'rgba(0,0,0,.18)';
    c.beginPath();
    c.ellipse(b[0], b[1], S * 0.03, S * 0.015, 0, 0, 7);
    c.fill();
    c.fillStyle = col;
    c.fillRect(b[0] - S * 0.02, b[1] - S * 0.1, S * 0.04, S * 0.08);
    c.fillStyle = '#e8b88a';
    c.beginPath();
    c.arc(b[0], b[1] - S * 0.12, S * 0.022, 0, 7);
    c.fill();
  });
}
const zTeam = (sd) =>
  [
    ['#e5484d', '#ffffff'],
    ['#2a6cd0', '#f5c518'],
    ['#14804a', '#ffffff'],
    ['#7a3fbf', '#f5c518'],
    ['#f28c28', '#2b2f36'],
    ['#111111', '#e5484d'],
  ][(hh(sd, 820) * 6) | 0];
/* life inside the special zones, square by square: baggage trains and travellers at the airport, gulls and dock workers at the seaport, students, cyclists and frisbee on campus (caps thrown in June), balloons and a mascot in the theme park, fireworks over the theme park and stadium at night, searchlights over the casino */
function zoneLife(c, C, i, px, py, S, t) {
  const r = (k) => hh(i, 900 + k),
    X = (f) => px + S * f,
    Y = (f) => py + S * f,
    m = ((st.month % 12) + 12) % 12,
    last = i === C.tiles[C.tiles.length - 1];
  if (C.type === 1) {
    let [u, v] = pUV(C, i),
      C2 = C,
      bd = false;
    [C2, u, v, bd] = apIn(C, i);
    if (bd) return;
    const role = apRole(C2, u, v);
    if (role === 'apron' && r(0) < 0.35) {
      const hz = C.horiz,
        ph = (t * 0.08 + r(1)) % 1,
        k0 = ph * 1.4 - 0.2;
      for (let k = 0; k < 4; k++) {
        const f = k0 - k * 0.16;
        if (f < 0 || f > 1) continue;
        const cx = hz ? X(f) : X(0.7),
          cy = hz ? Y(0.7) : Y(f);
        if (!k)
          box3(c, cx - S * 0.04, cy - S * 0.03, S * 0.08, S * 0.06, 0, S * 0.05, '#f5c518', '#c9a00f', 0);
        else {
          box3(
            c,
            cx - S * 0.035,
            cy - S * 0.03,
            S * 0.07,
            S * 0.06,
            S * 0.01,
            S * 0.03,
            '#9aa0a8',
            '#7d868f',
            0
          );
          box3(
            c,
            cx - S * 0.03,
            cy - S * 0.025,
            S * 0.06,
            S * 0.05,
            S * 0.04,
            S * 0.03,
            LIGHTC[(k + i) % 5],
            shade(LIGHTC[(k + i) % 5], -0.2),
            0
          );
        }
      }
      if (r(2) < 0.5) {
        zPpl(c, X(0.3), Y(0.3), S * 0.85, '#f28c28');
        const w = Math.sin(t * 4) * S * 0.04;
        sdot(c, P(X(0.3) + S * 0.04, Y(0.3), S * 0.12 + w), Math.max(1, S * 0.02), '#ff8a3d');
        sdot(c, P(X(0.3) - S * 0.04, Y(0.3), S * 0.12 - w), Math.max(1, S * 0.02), '#ff8a3d');
      }
    }
    if (role === 'carpark' && r(3) < 0.5) {
      for (let k = 0; k < 2; k++) {
        const u2 = (((t * 0.05 * (k ? 1 : -1) + r(4 + k)) % 1) + 1) % 1,
          hz = C.horiz,
          ppx = hz ? X(u2) : X(0.4 + k * 0.2),
          ppy = hz ? Y(0.4 + k * 0.2) : Y(u2);
        zPpl(c, ppx, ppy, S * 0.8, CROWD[(i + k) % CROWD.length]);
        box3(
          c,
          ppx + S * 0.03,
          ppy - S * 0.015,
          S * 0.035,
          S * 0.03,
          0,
          S * 0.05,
          LIGHTC[(i + k + 2) % 5],
          shade(LIGHTC[(i + k + 2) % 5], -0.2),
          0
        );
      }
    }
    return;
  }
  if (C.type === 2) {
    if (r(6) < 0.25)
      for (let k = 0; k < 2; k++) {
        const an = t * (0.7 + k * 0.2) + r(7) * 6 + k * 3,
          q = P(
            X(0.5) + Math.cos(an) * S * 0.4,
            Y(0.5) + Math.sin(an) * S * 0.3,
            S * (0.7 + 0.15 * Math.sin(an * 1.7))
          );
        scr(c, () => {
          c.strokeStyle = '#ffffff';
          c.lineWidth = Math.max(1, S * 0.015);
          const f = Math.sin(t * 9 + k) * S * 0.025;
          c.beginPath();
          c.moveTo(q[0] - S * 0.05, q[1] - f);
          c.quadraticCurveTo(q[0] - S * 0.02, q[1] - S * 0.02, q[0], q[1]);
          c.quadraticCurveTo(q[0] + S * 0.02, q[1] - S * 0.02, q[0] + S * 0.05, q[1] - f);
          c.stroke();
        });
      }
    if (r(8) < 0.2 && !NIGHT) {
      const u2 = (Math.sin(t * 0.4 + i) + 1) / 2;
      zPpl(c, X(0.2 + u2 * 0.6), Y(0.75), S * 0.85, '#f28c28');
    }
    return;
  }
  if (C.type < 3) return;
  const b = C.bAt && C.bAt.get(i);
  /* sky shows, one per zone, drawn from its last square so they sit on top */
  if (last && NIGHT && C.stage >= 2 && (C.type === 5 || (C.type === 7 && Math.sin(t * 0.05 + C.k) > 0.3))) {
    const cx = ((C.x0 + C.x1 + 1) / 2) * S,
      cy = ((C.y0 + C.y1 + 1) / 2) * S;
    for (let k = 0; k < 3; k++) {
      const f = t * 0.35 + k / 3,
        ph = f % 1,
        sd2 = Math.floor(f) * 3 + k,
        bx = cx + (hh(sd2, 910) - 0.5) * (C.x1 - C.x0 + 1) * S * 0.8,
        by = cy + (hh(sd2, 911) - 0.5) * (C.y1 - C.y0 + 1) * S * 0.8,
        bz = S * (3 + hh(sd2, 912) * 2),
        col = LIGHTC[sd2 % 5];
      if (ph < 0.25) {
        const q = P(bx, by, (bz * ph) / 0.25);
        sdot(c, q, Math.max(1, S * 0.02), '#fff3c0');
      } else {
        const g = (ph - 0.25) / 0.75;
        for (let n = 0; n < 14; n++) {
          const an = (n / 14) * 6.283,
            q = P(
              bx + Math.cos(an) * S * 0.9 * g,
              by + Math.sin(an) * S * 0.9 * g,
              bz - g * g * S * 0.6 + Math.sin(an) * S * 0.5 * g
            );
          scr(c, () => {
            c.globalAlpha = Math.max(0, 1 - g);
            c.fillStyle = col;
            c.beginPath();
            c.arc(q[0], q[1], Math.max(1, S * 0.03), 0, 7);
            c.fill();
            c.globalAlpha = 1;
          });
        }
      }
    }
  }
  if (last && NIGHT && C.type === 6 && C.stage >= 2) {
    const cx = ((C.x0 + C.x1 + 1) / 2) * S,
      cy = ((C.y0 + C.y1 + 1) / 2) * S,
      b0 = P(cx, cy, S * 0.3);
    for (let k = 0; k < 2; k++) {
      const an = t * 0.5 + k * Math.PI,
        tp = P(cx + Math.cos(an) * S * 3, cy + Math.sin(an) * S * 2, S * 9),
        tp2 = P(cx + Math.cos(an + 0.12) * S * 3, cy + Math.sin(an + 0.12) * S * 2, S * 9);
      scr(c, () => {
        c.fillStyle = 'rgba(255,250,210,.13)';
        c.beginPath();
        c.moveTo(b0[0], b0[1]);
        c.lineTo(tp[0], tp[1]);
        c.lineTo(tp2[0], tp2[1]);
        c.fill();
      });
    }
  }

  /* stadium by day: a blimp in team colours circling on game days (a plane towing a banner on other days), fans in scarves streaming in with flags, scarf sellers, and joggers on quiet days */
  if (C.type === 7 && !NIGHT) {
    const tc = zTeam(C.k),
      gd = Math.sin(t * 0.04 + C.k) > -0.2,
      cx = ((C.x0 + C.x1 + 1) / 2) * S,
      cy = ((C.y0 + C.y1 + 1) / 2) * S,
      Rz = Math.max(1.5, (C.x1 - C.x0 + 1) * 0.35) * S;
    if (last) {
      const an = t * 0.12,
        bx = cx + Math.cos(an) * Rz,
        by = cy + Math.sin(an) * Rz * 0.7,
        bz = S * 5,
        hd = an + Math.PI / 2,
        ux = Math.cos(hd),
        uy = Math.sin(hd);
      if (gd) {
        const L = S * 1.1,
          Hh = S * 0.32,
          q = P(bx, by, bz),
          q1 = P(bx + ux * L * 0.5, by + uy * L * 0.5, bz),
          q0 = P(bx - ux * L * 0.5, by - uy * L * 0.5, bz),
          rot = Math.atan2(q1[1] - q0[1], q1[0] - q0[0]),
          len = Math.max(S * 0.3, Math.hypot(q1[0] - q0[0], q1[1] - q0[1]));
        scr(c, () => {
          c.save();
          c.translate(q[0], q[1]);
          c.rotate(rot);
          c.fillStyle = '#eef1f4';
          c.beginPath();
          c.ellipse(0, 0, len * 0.55, Hh, 0, 0, 7);
          c.fill();
          c.fillStyle = tc[0];
          c.fillRect(-len * 0.3, -Hh * 0.25, len * 0.6, Hh * 0.5);
          c.fillStyle = tc[1] === '#ffffff' ? '#2b2f36' : tc[1];
          c.fillRect(-len * 0.3, -Hh * 0.06, len * 0.6, Hh * 0.12);
          c.fillStyle = '#9aa3ab';
          c.beginPath();
          c.moveTo(-len * 0.55, 0);
          c.lineTo(-len * 0.7, -Hh * 0.6);
          c.lineTo(-len * 0.62, 0);
          c.lineTo(-len * 0.7, Hh * 0.6);
          c.fill();
          c.fillStyle = '#2b2f36';
          c.fillRect(-len * 0.08, Hh * 0.9, len * 0.16, Hh * 0.3);
          c.restore();
        });
      } else {
        const z = bz * 0.8,
          pt = (f, dz = 0) => P(bx - ux * S * f, by - uy * S * f, z + dz),
          q = pt(0),
          wv = (k) => Math.sin(t * 6 + k) * S * 0.04;
        scr(c, () => {
          const n0 = pt(-0.3),
            t0 = pt(0.3);
          c.lineCap = 'round';
          c.strokeStyle = '#5d6670';
          c.lineWidth = Math.max(3, S * 0.13);
          c.beginPath();
          c.moveTo(n0[0], n0[1]);
          c.lineTo(t0[0], t0[1]);
          c.stroke();
          c.strokeStyle = '#ffffff';
          c.lineWidth = Math.max(2, S * 0.09);
          c.beginPath();
          c.moveTo(n0[0], n0[1]);
          c.lineTo(t0[0], t0[1]);
          c.stroke();
          c.strokeStyle = '#e5484d';
          c.lineWidth = Math.max(1.5, S * 0.05);
          const w0 = P(bx - uy * S * 0.35, by + ux * S * 0.35, z),
            w1 = P(bx + uy * S * 0.35, by - ux * S * 0.35, z);
          c.beginPath();
          c.moveTo(w0[0], w0[1]);
          c.lineTo(w1[0], w1[1]);
          c.stroke();
          c.lineCap = 'butt';
          const r0 = pt(0.9),
            r1 = pt(3);
          c.strokeStyle = '#888';
          c.lineWidth = Math.max(0.6, S * 0.01);
          c.beginPath();
          c.moveTo(t0[0], t0[1]);
          c.lineTo(r0[0], r0[1]);
          c.stroke();
          const a0 = pt(0.9, S * 0.18),
            a1 = pt(3, S * 0.18 + wv(1)),
            b1 = pt(3, -S * 0.18 + wv(1)),
            b0 = pt(0.9, -S * 0.18);
          c.fillStyle = tc[0];
          c.beginPath();
          c.moveTo(a0[0], a0[1]);
          c.lineTo(a1[0], a1[1]);
          c.lineTo(b1[0], b1[1]);
          c.lineTo(b0[0], b0[1]);
          c.fill();
          const m0 = pt(1.1, S * 0.03),
            m1 = pt(2.8, S * 0.03 + wv(1) * 0.8),
            m2 = pt(2.8, -S * 0.03 + wv(1) * 0.8),
            m3 = pt(1.1, -S * 0.03);
          c.fillStyle = tc[1] === '#ffffff' ? '#ffffff' : tc[1];
          c.beginPath();
          c.moveTo(m0[0], m0[1]);
          c.lineTo(m1[0], m1[1]);
          c.lineTo(m2[0], m2[1]);
          c.lineTo(m3[0], m3[1]);
          c.fill();
        });
      }
    }
    if (!b) {
      if (gd) {
        if (r(21) < 0.6)
          for (let k = 0; k < 3; k++) {
            const hz = r(22) < 0.5,
              u2 = (t * 0.06 + k / 3 + r(23)) % 1,
              ppx = hz ? X(u2) : X(0.35 + k * 0.15),
              ppy = hz ? Y(0.35 + k * 0.15) : Y(u2),
              col = tc[k % 2];
            zPpl(c, ppx, ppy, S * 0.8, col);
            if (k === 1) {
              const fq = P(ppx, ppy, S * 0.42),
                wv = Math.sin(t * 5 + i) * S * 0.03;
              seg(c, P(ppx + S * 0.02, ppy, S * 0.15), fq, '#8a5a3c', Math.max(0.6, S * 0.01));
              scr(c, () => {
                c.fillStyle = tc[0];
                c.fillRect(fq[0], fq[1] + wv * 0.3, S * 0.09, S * 0.03);
                c.fillStyle = tc[1];
                c.fillRect(fq[0], fq[1] + S * 0.03 + wv * 0.3, S * 0.09, S * 0.03);
              });
            }
          }
        else if (r(24) < 0.35) {
          const sx = X(0.6),
            sy = Y(0.4);
          box3(c, sx - S * 0.12, sy - S * 0.06, S * 0.24, S * 0.12, 0, S * 0.1, '#8a5a3c', '#6b4428', 0);
          zUmb(c, sx, sy, S * 0.6, tc[0], t);
          for (let k = 0; k < 4; k++) {
            const q = P(sx - S * 0.1 + k * S * 0.065, sy + S * 0.06, S * 0.1);
            seg(c, q, [q[0], q[1] + S * 0.06], tc[k % 2], Math.max(1, S * 0.03));
          }
          zPpl(c, sx, sy - S * 0.1, S * 0.8, '#2b2f36');
          zPpl(c, X(0.4), Y(0.7), S * 0.8, tc[0]);
        }
      } else if (r(25) < 0.4) {
        const an = t * 0.4 + r(26) * 6;
        zPpl(
          c,
          X(0.5) + Math.cos(an) * S * 0.3,
          Y(0.5) + Math.sin(an) * S * 0.25,
          S * 0.8,
          CROWD[i % CROWD.length]
        );
      }
    }
  }
  if (b) return;
  if (C.type === 3) {
    if (NIGHT) return;
    if (r(9) < 0.45) {
      const hz = r(10) < 0.5,
        u2 = (((t * 0.04 * (r(11) < 0.5 ? 1 : -1) + r(12)) % 1) + 1) % 1,
        ppx = hz ? X(u2) : X(0.5),
        ppy = hz ? Y(0.5) : Y(u2),
        col = CROWD[i % CROWD.length];
      zPpl(c, ppx, ppy, S * 0.8, col);
      box3(
        c,
        ppx - S * 0.035,
        ppy - S * 0.01,
        S * 0.025,
        S * 0.03,
        S * 0.07,
        S * 0.04,
        LIGHTC[i % 5],
        shade(LIGHTC[i % 5], -0.2),
        0
      );
    } else if (r(13) < 0.2) {
      const u2 = (t * 0.09 + r(14)) % 1,
        cx = X(u2),
        cy = Y(0.3);
      for (const o of [-0.025, 0.025])
        sdot(c, P(cx + o * S, cy, S * 0.015), Math.max(1, S * 0.016), '#2b2f36');
      seg(
        c,
        P(cx - S * 0.025, cy, S * 0.03),
        P(cx + S * 0.025, cy, S * 0.03),
        '#3d8bfd',
        Math.max(1, S * 0.012)
      );
      zPpl(c, cx, cy, S * 0.6, CROWD[(i + 2) % CROWD.length]);
    } else if (r(15) < 0.2) {
      zPpl(c, X(0.25), Y(0.6), S * 0.85, '#e5484d');
      zPpl(c, X(0.75), Y(0.4), S * 0.85, '#3d8bfd');
      const f = (Math.sin(t * 1.2) + 1) / 2;
      sdot(
        c,
        P(X(0.25 + f * 0.5), Y(0.6 - f * 0.2), S * (0.12 + 0.12 * Math.sin(f * Math.PI))),
        Math.max(1.2, S * 0.025),
        '#f5c518'
      );
    }
    if (m === 5 && r(16) < 0.3) {
      for (let k = 0; k < 4; k++) {
        zPpl(c, X(0.3 + k * 0.13), Y(0.75), S * 0.8, '#1d2026');
        const up = (t * 0.5 + k * 0.25) % 1,
          q = P(X(0.3 + k * 0.13), Y(0.75), S * (0.15 + up * 0.5));
        scr(c, () => {
          c.fillStyle = '#1d2026';
          c.save();
          c.translate(q[0], q[1]);
          c.rotate(t * 3 + k);
          c.fillRect(-S * 0.03, -S * 0.012, S * 0.06, S * 0.024);
          c.restore();
        });
      }
    }
    return;
  }
  if (C.type === 5) {
    if (r(17) < 0.35) {
      const cx = X(0.4),
        cy = Y(0.6);
      zPpl(c, cx, cy, S * 0.6, CROWD[(i + 1) % CROWD.length]);
      const bob = Math.sin(t * 2 + i) * S * 0.02,
        q = P(cx + S * 0.03, cy, S * 0.42 + bob);
      seg(c, P(cx + S * 0.02, cy, S * 0.12), q, '#ffffff', Math.max(0.6, S * 0.006));
      sdot(c, q, Math.max(2, S * 0.045), LIGHTC[i % 5]);
    }
    if (r(18) < 0.15) {
      const up = (t * 0.08 + r(19)) % 1,
        q = P(X(0.6) + Math.sin(up * 9) * S * 0.05, Y(0.4), S * (0.4 + up * 3.5));
      scr(c, () => {
        c.globalAlpha = 1 - up;
        c.fillStyle = LIGHTC[(i + 3) % 5];
        c.beginPath();
        c.arc(q[0], q[1], Math.max(2, S * 0.045), 0, 7);
        c.fill();
        c.globalAlpha = 1;
      });
    }
    if (r(20) < 0.12 && !NIGHT) {
      const u2 = (Math.sin(t * 0.3 + i) + 1) / 2,
        mx = X(0.2 + u2 * 0.6),
        my = Y(0.5);
      sdot(c, P(mx, my, S * 0.08), Math.max(2, S * 0.07), '#f5c518');
      sdot(c, P(mx, my, S * 0.22), Math.max(2, S * 0.07), '#f5c518');
      for (const o of [-0.04, 0.04]) sdot(c, P(mx + o * S, my, S * 0.3), Math.max(1.2, S * 0.03), '#c9a00f');
      sdot(c, P(mx, my + S * 0.02, S * 0.22), Math.max(0.8, S * 0.012), '#1d2026');
      for (let k = 0; k < 2; k++)
        zPpl(c, mx + S * (0.1 + k * 0.06), my + S * 0.06, S * 0.55, CROWD[(i + k) % CROWD.length]);
    }
  }
}
