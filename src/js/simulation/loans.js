// Fixed payments on the original principal, with interest on the declining balance.
// Keep full precision like other monthly expenses. Round only for display.
const LOAN_PRINCIPAL = 250000;
const MAX_LOANS = 4;
const LOAN_MONTHS = 40 * 12;
const ANNUAL_LOAN_RATE = 0.04;
const monthlyRate = ANNUAL_LOAN_RATE / 12;
const LOAN_PAYMENT = (LOAN_PRINCIPAL * monthlyRate) / (1 - (1 + monthlyRate) ** -LOAN_MONTHS);
function canBorrow() {
  return (st.loans?.length ?? 0) < MAX_LOANS;
}
function borrow() {
  if (!canBorrow()) return;
  (st.loans ??= []).push({ left: LOAN_MONTHS, pay: LOAN_PAYMENT });
  st.money += LOAN_PRINCIPAL;
  logCityEvent('loan', LOAN_MONTHS + ' months at ' + ANNUAL_LOAN_RATE * 100 + '% annually', LOAN_PRINCIPAL);
  news('Took out a ' + fmt(LOAN_PRINCIPAL) + ' loan.');
  ui();
}
function collectLoanPayments() {
  let amount = 0;
  // Older loans retain their saved payment and remaining term.
  st.loans = (st.loans || []).filter((loan) => {
    amount += loan.pay;
    if (--loan.left === 0) logCityEvent('loan paid off', 'Final payment ' + fmt(loan.pay));
    return loan.left > 0;
  });
  return amount;
}
