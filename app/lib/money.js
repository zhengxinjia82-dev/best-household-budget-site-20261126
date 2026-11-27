// lib/money.js — money formatting and totals for the Alvarez household ledger.
// Every figure on the site flows through these helpers so a single added expense
// re-computes every total the same way. All amounts are dollars, kept in cents
// internally to avoid floating-point drift.
export function cents(dollars) {
  return Math.round(dollars * 100);
}

export function dollars(c) {
  return c / 100;
}

// "$1,515.25" — always two decimals, thousands separated.
export function fmt(c) {
  const sign = c < 0 ? '-' : '';
  const abs = Math.abs(c);
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, '0');
  return sign + '$' + whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + frac;
}

// "$1,515" — whole dollars for big display numbers.
export function fmtWhole(c) {
  const sign = c < 0 ? '-' : '';
  const abs = Math.round(Math.abs(c) / 100);
  return sign + '$' + abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// One decimal percent, e.g. 31.2.
export function pct(partCents, wholeCents) {
  if (wholeCents === 0) return 0;
  return Math.round((partCents / wholeCents) * 1000) / 10;
}

export function sumCents(list) {
  return list.reduce((total, item) => total + cents(item.amount), 0);
}

// Totals for a list of expenses against a budget map (category -> monthly budget $).
export function totalsFor(expenses, budgets) {
  const byCategory = {};
  for (const name of Object.keys(budgets)) byCategory[name] = 0;
  for (const expense of expenses) {
    if (byCategory[expense.category] === undefined) byCategory[expense.category] = 0;
    byCategory[expense.category] += cents(expense.amount);
  }
  const spent = Object.values(byCategory).reduce((a, b) => a + b, 0);
  const budgetTotal = Object.values(budgets).reduce((a, b) => a + cents(b), 0);
  return { byCategory, spent, budgetTotal, remaining: budgetTotal - spent };
}
