{
  const before = st;
  for (const [income, cost, text, color] of [
    [20000, 2106, '+$17,894', 'g'],
    [100, 125, '−$25', 'r'],
    [1, 1, '+$0', 'g'],
  ]) {
    st = {
      ...before,
      lastIn: income,
      lastOut: cost,
      budget: { inc: { homes: income }, cost: { staff: cost } },
    };
    renderBudget();
    const [label, amount, next] = $('#bud').children;
    check(
      label.textContent === 'Each month' && amount.textContent === text && amount.classList.contains(color),
      'Budget total first'
    );
    check(
      next.textContent === 'Taxes from homes' && $('#bud').querySelectorAll('dt.tot').length === 1,
      'Budget detail order'
    );
  }
  st = before;
  renderBudget();
}
