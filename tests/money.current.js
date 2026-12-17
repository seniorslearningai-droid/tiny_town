{
  fresh();
  st.name = 'Money test';
  init();
  const before = st.money;
  const enterCash = (value) => {
    cashAmount.value = value;
    cashAmount.dispatchEvent(new Event('input'));
    $('#cashForm').requestSubmit();
  };
  $('#sMoney').click();
  check(cashDialog.open && document.activeElement === cashAmount, 'Money amount opens a focused dialog');
  for (const invalid of ['', '0', '-100', '1.25', '1,2', '1000000000000000']) {
    enterCash(invalid);
    check(
      cashDialog.open && st.money === before && !cashAmount.validity.valid,
      'Invalid money amount ' + invalid
    );
  }
  enterCash('$250,000');
  check(
    !cashDialog.open && st.money === before + 250000 && $('#sMoney').textContent === fmt(st.money),
    'Money cheat adds funds to existing balance'
  );
  check(JSON.parse(localStorage.getItem(CK(st.name))).st.money === st.money, 'Cheat saved to active city');
  $('#moneyBox').click();
  check(cashAmount.value === '', 'Opening cheat clears previous entry');
  cashAmount.value = '125';
  $('#cashCancel').click();
  check(!cashDialog.open && st.money === before + 250000, 'Cancel keeps balance');
  $('#moneyBox').click();
  enterCash('125');
  check(st.money === before + 250125, 'Repeat cheat adds only the new amount');
}
