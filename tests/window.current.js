{
  fresh();
  st.name = 'Menu Test';
  st.money = 12345;
  const tile = kind.findIndex((k, i) => !ter[i] && FLAT[i]);
  kind[tile] = 1;
  init();
  const terrain = ter.slice();
  for (const id of ['restartBtn', 'newBtn']) {
    check(
      document.querySelectorAll('#' + id).length === 1 && $('#cities #' + id),
      'City action only in dialog'
    );
  }
  $('#citiesBtn').click();
  $('#restartBtn').click();
  check($('#cities').hidden && !$('#modal').hidden && kind[tile] === 1, 'Ask before restart');
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  check(!$('#cities').hidden && $('#modal').hidden && kind[tile] === 1, 'Escape cancels restart');
  $('#newBtn').click();
  check($('#cities').hidden && !$('#nameDlg').hidden && !$('#nGen').hidden, 'New city setup');
  $('#nNo').click();
  check(
    !$('#cities').hidden && st.name === 'Menu Test' && kind[tile] === 1 && st.money === 12345,
    'Cancel restores city'
  );
  $('#restartBtn').click();
  $('#mYes').click();
  check(
    $('#cities').hidden &&
      $('#modal').hidden &&
      st.name === 'Menu Test' &&
      kind[tile] === 0 &&
      st.money === 100000 &&
      terrain.every((v, i) => v === ter[i]),
    'Restart current map'
  );
  $('#citiesBtn').click();
  $('#newBtn').click();
  $('#nName').value = 'New Town';
  $('#nGo').click();
  check(
    st.name === 'New Town' && cityOk('Menu Test') && cityOk(st.name) && $('#cities').hidden,
    'New city preserves prior save'
  );
}
