// pages/expenses.js — the expense ledger: all 37 November expenses with a
// category filter and a delete button on each row, plus the add-expense form.
// Adding or deleting an expense re-computes every total on the site.
import { fmt, cents } from '../lib/money.js';

export function renderExpenses(state) {
  const filter = state.expenseFilter || 'All';
  const shown = state.expenses.filter((e) => filter === 'All' || e.category === filter);
  const shownTotal = shown.reduce((a, e) => a + cents(e.amount), 0);
  const options = ['All', ...state.categories.map((c) => c.name)]
    .map((name) => `<option value="${name}"${name === filter ? ' selected' : ''}>${name}</option>`).join('');

  const rows = shown.map((expense) => {
    const id = state.expenses.indexOf(expense);
    return `<tr><td>${expense.date}</td><td>${expense.merchant}</td><td>${expense.category}</td>
      <td class="amount">${fmt(cents(expense.amount))}</td>
      <td><button class="btn small danger" data-delete="${id}" type="button">Delete</button></td></tr>`;
  }).join('');

  const added = state.lastAdded;
  return `<section class="page-head">
      <h1>Expense ledger</h1>
      <p>${state.expenses.length} expenses, Nov 1&ndash;26, totalling <strong>${fmt(state.totals.spent)}</strong>.
      Filter by category, delete a mistake, or add a new expense below &mdash; the dashboard,
      the planner, the charts and the savings rate all update with it.</p>
    </section>
    ${added ? `<div class="alert ${added.over ? 'bad' : 'good'}" role="status"><strong>Added:</strong>
      ${added.date} &mdash; ${added.merchant}, ${added.category}, ${fmt(cents(added.amount))}.
      ${added.category} is now ${fmt(state.totals.byCategory[added.category])} of
      ${fmt(cents(state.budgets[added.category]))} budgeted${added.over ? ` &mdash; <strong>${fmt(state.totals.byCategory[added.category] - cents(state.budgets[added.category]))} over budget!</strong>` : ''}.
      Spent so far ${fmt(state.totals.spent)}, left to save ${fmt(state.incomeCents - state.totals.spent)}.</div>` : ''}
    <section class="card">
      <form id="add-expense" class="add-form">
        <h2>Add an expense</h2>
        <label>Date <input id="exp-date" type="text" value="Nov 26" required></label>
        <label>Merchant <input id="exp-merchant" type="text" value="Olive Garden" placeholder="e.g. Olive Garden" required></label>
        <label>Category <select id="exp-category">${state.categories.map((c) => `<option value="${c.name}"${c.name === 'Dining out' ? ' selected' : ''}>${c.name}</option>`).join('')}</select></label>
        <label>Amount ($) <input id="exp-amount" type="number" min="0.01" step="0.01" value="42.50" required inputmode="decimal"></label>
        <button class="btn primary" id="exp-add-btn" type="submit">Add expense</button>
        <p class="muted">Try it: Nov 26, Olive Garden, Dining out, $42.50 &mdash; dining out jumps to $174.90,
        $24.90 over its $150 budget, and the savings rate drops to 30.4%.</p>
      </form>
    </section>
    <section class="card">
      <div class="filter-row">
        <label for="exp-filter">Show category:</label>
        <select id="exp-filter">${options}</select>
        <span class="muted">Showing ${shown.length} of ${state.expenses.length} &middot; ${fmt(shownTotal)}</span>
      </div>
      <table class="data-table">
        <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th><th></th></tr></thead>
        <tbody>${rows || '<tr><td colspan="5">No expenses in this category yet.</td></tr>'}</tbody>
        <tfoot><tr><td colspan="3"><strong>Shown total</strong></td><td class="amount"><strong>${fmt(shownTotal)}</strong></td><td></td></tr></tfoot>
      </table>
    </section>`;
}
