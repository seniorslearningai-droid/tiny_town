// full screen: the real thing where the browser allows it; the side panel tucks away for a bigger map either way
// full screen hides only the browser's own bars; the side panel with demand always stays
function toggleFS() {
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
    return;
  }
  const r = document.documentElement.requestFullscreen?.();
  if (!r) {
    toast('Full screen is not available here.');
    return;
  }
  r.catch(() => toast('Full screen is blocked here. Open the game in its own browser tab to use it.'));
}
$('#fsBtn').onclick = toggleFS;
document.addEventListener('fullscreenchange', () => {
  const on = !!document.fullscreenElement;
  $('#fsBtn').setAttribute('aria-pressed', on);
  $('#fsBtn').title = on ? 'Exit full screen (F)' : 'Full screen (F)';
});
let onYes = null,
  onCancel = null;
function ask(title, text, yes, fn, cancel = null) {
  $('#mT').textContent = title;
  $('#mP').textContent = text;
  $('#mYes').textContent = yes;
  onYes = fn;
  onCancel = cancel;
  $('#mNo').textContent = cancel ? 'Cancel' : 'Keep playing';
  $('#modal').hidden = false;
  $('#mNo').focus();
}
$('#mNo').onclick = () => {
  $('#modal').hidden = true;
  onCancel?.();
};
$('#mYes').onclick = () => {
  $('#modal').hidden = true;
  onYes?.();
};
$('#newBtn').onclick = () => startNewCity(true);
$('#restartBtn').onclick = () => {
  $('#cities').hidden = true;
  ask(
    'Restart this city?',
    'Everything you built will be cleared and your money reset to the start. You keep the same map.',
    'Restart',
    () => {
      const t0 = ter.slice(),
        tr0 = (st.origTree || tree).slice ? Uint8Array.from(st.origTree || tree) : tree.slice();
      const e0 = elev.slice(),
        nm = st.name;
      fresh();
      st.name = nm;
      ter.set(t0);
      tree.set(tr0);
      elev.set(e0);
      hillsPrep();
      st.origTree = [...tr0];
      st.news = [];
      news('Back to the drawing board. Same valley, fresh start!');
      init();
      save();
      toast('City restarted.');
    },
    openCities
  );
};
$('#undoBtn').onclick = () => undo();

const cashDialog = $('#cashDialog'),
  cashAmount = $('#cashAmount');
$('#moneyBox').onclick = () => {
  $('#cashBalance').textContent = fmt(st.money);
  cashAmount.value = '';
  cashAmount.setCustomValidity('');
  cashDialog.showModal();
};
$('#cashCancel').onclick = () => cashDialog.close();
cashAmount.oninput = () => cashAmount.setCustomValidity('');
$('#cashForm').onsubmit = (event) => {
  event.preventDefault();
  if (!cashDialog.open) return;
  const text = cashAmount.value.trim().replace(/^\$\s*/, '');
  const amount = Number(text.replaceAll(',', ''));
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text) || amount < 1) {
    cashAmount.setCustomValidity('Enter a positive whole dollar amount.');
  } else if (!Number.isSafeInteger(amount) || st.money + amount > 1e15) {
    cashAmount.setCustomValidity('The city balance cannot exceed ' + fmt(1e15) + '.');
  }
  if (!cashAmount.reportValidity()) return;
  st.money += amount;
  logCityEvent('money cheat', '', amount);
  cashDialog.close();
  ui();
  save();
  toast('Added ' + fmt(amount) + ' to city funds.');
};
