const tileAt = (e) => {
  const r = cv.getBoundingClientRect(),
    mx = e.clientX - r.left,
    my = e.clientY - r.top;
  setG(viewM());
  for (let L = MAXE; L >= 0; L--) {
    const w = unP(mx, my + L * S * EHK * ZK),
      x = Math.floor(w[0] / S),
      y = Math.floor(w[1] / S),
      i = T(x, y);
    if (!L || (i >= 0 && elev[i] === L)) return { x, y };
  }
};
cv.addEventListener('contextmenu', (e) => e.preventDefault());
let padT = 0,
  WB = 0,
  WBt = 0;
/* a pinch (or Ctrl + wheel) over the panels would zoom the whole page out, shrinking everything: only the map zooms */
addEventListener(
  'wheel',
  (e) => {
    if (e.ctrlKey && e.target !== cv) e.preventDefault();
  },
  { passive: false }
);
cv.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    const r = cv.getBoundingClientRect(),
      mx = e.clientX - r.left,
      my = e.clientY - r.top,
      now = performance.now();
    if (e.ctrlKey) {
      ZT = 0;
      zoomNow(Math.exp(-clamp(e.deltaY, -25, 25) * 0.01), mx, my);
      return;
    } // pinch on a touchpad (and Ctrl + wheel)
    const k = e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? 400 : 1,
      dx = e.deltaX * k,
      dy = e.deltaY * k;
    const wheel =
      e.deltaMode !== 0 || (dx === 0 && Math.abs(dy) >= 50 && Number.isInteger(dy) && now - padT > 400); // a mouse wheel clicks in big whole steps
    if (wheel) {
      if (now - WBt > 300) WB = ZT || S;
      WBt = now;
      zoomAt(dy < 0 ? 1.12 : 0.89, mx, my);
      return;
    }
    /* a fast two-finger swipe can start with a step that looks like a wheel click: when the swipe goes on, undo that zoom */
    if (WB && now - WBt < 300) {
      ZT = WB;
      ZX = mx;
      ZY = my;
    }
    WB = 0;
    padT = now;
    ox -= dx;
    oy -= dy;
  },
  { passive: false }
);
// holding Ctrl (Cmd on a Mac) works like the Look tool: drag to move the map, click to look at a tile
let CTRL = false;
const setCtrl = (v) => {
  if (CTRL === v) return;
  CTRL = v;
  cv.style.cursor = v ? (drag?.m === 'pan' ? 'grabbing' : 'grab') : '';
};
addEventListener('keydown', (e) => {
  if (e.key === 'Control' || e.key === 'Meta') setCtrl(true);
});
addEventListener('keyup', (e) => {
  if (e.key === 'Control' || e.key === 'Meta') setCtrl(false);
});
addEventListener('blur', () => setCtrl(false));
cv.addEventListener('pointerdown', (e) => {
  cv.setPointerCapture(e.pointerId);
  const t = tileAt(e);
  hover = t;
  const look = e.ctrlKey || e.metaKey;
  setCtrl(look);
  if (e.button === 1 || e.button === 2 || tool === 'inspect' || (look && e.button === 0)) {
    drag = { m: 'pan', x: e.clientX, y: e.clientY, mv: 0, t, look };
    if (look) cv.style.cursor = 'grabbing';
    return;
  }
  if (e.button !== 0) return;
  if (
    tool === 'road' ||
    tool === 'bridge' ||
    tool === 'avenue' ||
    tool === 'highway' ||
    tool === 'rail' ||
    tool === 'pline'
  )
    drag = { m: 'line', a: t, b: t };
  else if (tool === 'bulldoze') drag = { m: 'rect', a: t, b: t };
  else if (Z[tool])
    drag = { m: !Z[tool].port && !Z[tool].park && kind[T(t.x, t.y)] === 1 ? 'along' : 'rect', a: t, b: t };
  else if (B[tool]) {
    const s = B[tool].s;
    beginAction();
    place(tool, t.x - ((s - 1) >> 1), t.y - ((s - 1) >> 1));
    endAction();
  }
});
/* a press that ended where the map never heard about it (released outside, or the browser took the pointer): drop it so nothing keeps building */
function dropDrag() {
  if (drag && drag.m === 'paint') endAction();
  drag = null;
}
cv.addEventListener('pointercancel', dropDrag);
cv.addEventListener('pointermove', (e) => {
  const t = tileAt(e);
  hover = t;
  setCtrl(e.ctrlKey || e.metaKey);
  if (!drag) return;
  if (e.pointerType === 'mouse' && e.buttons === 0) {
    dropDrag();
    return;
  }
  if (drag.m === 'pan') {
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    ox += dx;
    oy += dy;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.mv += Math.abs(dx) + Math.abs(dy);
  } else if (drag.m === 'paint') {
    let { x, y } = drag.last;
    while (x !== t.x || y !== t.y) {
      if (Math.abs(t.x - x) >= Math.abs(t.y - y)) x += Math.sign(t.x - x);
      else y += Math.sign(t.y - y);
      paint(T(x, y));
    }
    drag.last = t;
  } else if (drag.m === 'rect' || drag.m === 'line' || drag.m === 'along') drag.b = t;
});
cv.addEventListener('pointerup', (e) => {
  if (!drag) return;
  try {
    /* whatever happens while building, the press always ends here */
    if (CTRL) cv.style.cursor = 'grab';
    if (drag.m === 'pan' && drag.mv < 6 && (tool === 'inspect' || drag.look) && e.button === 0) {
      const i = T(drag.t.x, drag.t.y);
      if (i >= 0) showInspect(i);
    }
    if (drag.m === 'rect') {
      beginAction();
      if (tool === 'bulldoze') dozeRect(drag.a, drag.b);
      else if (Z[tool].park) parkRect(drag.a, drag.b);
      else if (Z[tool].port) portRect(drag.a, drag.b, Z[tool].port);
      else zoneRect(drag.a, drag.b, Z[tool].z, Z[tool].den || 0);
      endAction();
    }
    if (drag.m === 'line') {
      beginAction();
      buildLine(drag.a, drag.b);
      endAction();
    }
    if (drag.m === 'along') {
      beginAction();
      zoneCells(alongCells(drag.a, drag.b, Z[tool].den || 0), Z[tool].z, Z[tool].den || 0);
      endAction();
    }
    if (drag.m === 'paint') endAction();
  } finally {
    drag = null;
  }
});
cv.addEventListener('pointerleave', () => {
  if (!drag) hover = null;
});
const PANK = {
    ArrowLeft: [1, 0],
    ArrowRight: [-1, 0],
    ArrowUp: [0, 1],
    ArrowDown: [0, -1],
    a: [1, 0],
    d: [-1, 0],
    w: [0, 1],
    s: [0, -1],
  },
  HELD = new Set();
let ZKEY = 0;
addEventListener('keyup', (e) => {
  if (ZKEY && '+=-_'.includes(e.key)) {
    ZKEY = 0;
    ZT = 0;
  }
  HELD.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
});
addEventListener('blur', () => {
  HELD.clear();
  if (ZKEY) {
    ZKEY = 0;
    ZT = 0;
  }
});
addEventListener('keydown', (e) => {
  if (cashDialog.open) return;
  const typing =
    e.target.tagName === 'TEXTAREA' ||
    (e.target.tagName === 'INPUT' && !/^(range|checkbox|radio|button|file)$/.test(e.target.type));
  if (e.target.tagName === 'INPUT' && e.target.type === 'range' && e.key.startsWith('Arrow')) return;
  if (typing && e.key !== 'Escape') return;
  const k = e.key,
    kk = k.length === 1 ? k.toLowerCase() : k;
  if (PANK[kk] && !e.ctrlKey && !e.metaKey && !e.altKey) {
    HELD.add(kk);
    e.preventDefault();
    return;
  }
  if (!e.ctrlKey && !e.metaKey && (k === '+' || k === '=' || k === '-' || k === '_')) {
    e.preventDefault();
    const f = k === '+' || k === '=' ? 1.44 : 1 / 1.44;
    if (e.repeat) {
      ZKEY = 1;
      ZT = clamp(S * Math.pow(f, 0.35), S0 * 0.8, 90);
      ZX = W / 2;
      ZY = H / 2;
    } else {
      ZKEY = 0;
      zoomAt(f, W / 2, H / 2);
    }
    return;
  }
  if (!e.ctrlKey && !e.metaKey && (k === '0' || k === 'Home')) {
    fit();
    return;
  }
  if (k === ' ') {
    setSpeed(st.speed ? 0 : 1);
    e.preventDefault();
  } else if (k === 'Escape') {
    if (!$('#nameDlg').hidden) {
      if (!$('#nNo').hidden)
        $(
          '#nNo'
        ).click(); /* same as Cancel: back to the city being played; the very first window has no Cancel */
    } else if (!$('#advH').hidden) {
      $('#advH').hidden = true;
    } else if (!$('#cities').hidden) {
      $('#cities').hidden = true;
    } else if (!$('#modal').hidden) {
      $('#mNo').click();
    } else if (drag && drag.m !== 'pan') {
      if (drag.m === 'paint') {
        endAction(true);
      }
      drag = null;
      toast('Cancelled.');
    } else if (tool !== 'inspect') selectTool('inspect');
    else closeInspect();
  } else if (!e.ctrlKey && !e.metaKey && (k === 'f' || k === 'F')) toggleFS();
  else if (!e.ctrlKey && !e.metaKey && !e.altKey && (k === 'l' || k === 'L')) selectTool('inspect');
  else if (!e.ctrlKey && !e.metaKey && !e.altKey && (k === 'b' || k === 'B')) selectTool('bulldoze');
  else if (!e.ctrlKey && !e.metaKey && 'qQeE'.includes(k)) rotateView(k.toLowerCase() === 'q' ? -1 : 1);
  else if (!e.ctrlKey && !e.metaKey && 'fF'.includes(k)) toggleFlat();
  else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'z') {
    e.preventDefault();
    if (drag?.m === 'paint') {
      endAction();
      drag = null;
    }
    undo(e.shiftKey);
  }
});
