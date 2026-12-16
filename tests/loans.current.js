{
  fresh();
  check(st.money === 100000, 'Starting funds');
  check(RANKCASH.join(',') === '0,10000,20000,30000,50000,80000,120000,200000', 'All rank grants doubled');
  st.name = 'Finance test';
  init();
  for (let k = 0; k < 4; k++) {
    $('#loanBtn').click();
    check(!$('#modal').hidden && $('#mP').textContent.includes('$1,044.85'), 'Loan terms');
    $('#mYes').click();
    check(st.money === 100000 + (k + 1) * 250000, 'Loan credit');
  }
  borrow();
  check(
    st.loans.length === 4 && st.money === 1100000 && $('#loanBtn').disabled,
    'Cannot borrow five times before first month'
  );
  const saved = snap();
  check(loadData(saved) && st.loans.every((l) => l.left === 480), 'Save and restore 40-year term');
  init();
  tick();
  check(Math.abs(st.budget.cost.loans - 4 * LOAN_PAYMENT) < 1e-6 && st.loans[0].left === 479, 'Monthly bill');
  let remaining = 250000;
  for (let n = 1; n <= 480; n++) {
    const payment = n === 1 ? st.budget.cost.loans : collectLoanPayments();
    remaining = remaining * (1 + 0.04 / 12) - payment / 4;
    if (n < 480) check(!canBorrow() && remaining > 0, 'Payment schedule');
  }
  check(
    Math.abs(remaining) < 0.00001 && canBorrow() && collectLoanPayments() === 0,
    'Debt retired after 480 payments'
  );
  const legacy = JSON.parse(saved);
  legacy.st.loans = Array.from({ length: 10 }, () => ({ left: 1, pay: 1100 }));
  check(
    loadData(JSON.stringify(legacy)) && !canBorrow() && collectLoanPayments() === 11000 && canBorrow(),
    'Grandfather older loans'
  );
  legacy.st.loans = [{ left: 481, pay: 1000 }];
  check(!loadData(JSON.stringify(legacy)), 'Reject oversized loan term');
}
