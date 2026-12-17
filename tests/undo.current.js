{
  fresh();
  st.name = 'History test';
  ter.fill(0);
  tree.fill(0);
  elev.fill(0);
  hillsPrep();
  init();
  const key = (shift = false, meta = false) =>
    document.body.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: shift ? 'Z' : 'z',
        ctrlKey: !meta,
        metaKey: meta,
        shiftKey: shift,
        bubbles: true,
        cancelable: true,
      })
    );
  const editTile = (t, i) => {
    tool = t;
    beginAction();
    paint(i);
    endAction();
  };
  const start = st.money,
    a = T(10, 10),
    b = T(20, 20);
  editTile('road', a);
  const afterRoad = st.money;
  beginAction();
  place('school', 20, 20);
  endAction();
  const afterSchool = st.money;
  key();
  key();
  check(
    !kind[a] && !kind[b] && st.money === start && $('#undoBtn').disabled,
    'Two keyboard undos refund edits'
  );
  key(true);
  check(
    kind[a] === 1 && !kind[b] && st.money === afterRoad && !$('#undoBtn').disabled,
    'Ctrl Shift Z restores first edit and cost'
  );
  st.money = 0;
  key(true);
  check(!kind[b] && st.money === 0, 'Cannot redo a purchase without funds');
  st.money = afterRoad;
  key(true, true);
  check(
    blds[bid[b]]?.t === 'school' && kind[T(21, 21)] === 4 && st.money === afterSchool,
    'Command Shift Z restores building and cost'
  );
  editTile('bulldoze', b);
  $('#undoBtn').click();
  check(blds[bid[b]]?.t === 'school', 'Button restores demolished school');
  key(true);
  check(!kind[b] && !kind[T(21, 21)], 'Redo demolition');
  key();
  beginAction();
  endAction(true);
  check(kind[b] === 4, 'Cancel empty stroke preserves prior edit');
  tool = 'road';
  beginAction();
  paint(T(15, 15));
  endAction(true);
  key(true);
  check(!kind[b] && !kind[T(15, 15)], 'Cancelled stroke preserves redo');
  key();
  editTile('rail', a);
  key(true);
  check(xr[a] && kind[b] === 4, 'New edit clears redo');
  key();
  check(!xr[a], 'Undo crossing');
  key(true);
  check(xr[a], 'Redo crossing');
  key();
  init();
  key(true);
  check(!xr[a] && $('#undoBtn').disabled, 'City initialization clears history');
}
