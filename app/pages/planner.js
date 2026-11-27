// pages/planner.js — the budget planner: the ten-category budget table with
// editable monthly budgets, live remaining amounts and over-budget warnings, plus
// the October review showing the two categories that went over last month.
import { fmt, pct, cents } from '../lib/money.js';

export function renderPlanner(state) {
  const { totals } = state;
  const rows = state.categories.map((cat) => {
    const spent = totals.byCategory[cat.name] || 0;
    const budget = cents(state.budgets[cat.name]);
    const remaining = budget - spent;
    const used = pct(spent, budget);
    const over = remaining < 0;
    return `<tr class="${over ? 'over' : ''}">
      <td><strong>${cat.name}</strong><br><span class="muted">${cat.note}</span></td>
      <td><label class="sr-only" for="budget-${cat.name}">Monthly budget for ${cat.name}</label>
        <input id="budget-${cat.name}" class="budget-input" type="number" min="0" step="1"
          value="${state.budgets[cat.name]}" data-budget="${cat.name}" inputmode="decimal"> </td>
      <td>${fmt(spent)}</td>
      <td class="${over ? 'over-text' : ''}">${over ? '−' + fmt(-remaining) : fmt(remaining)}</td>
      <td><div class="progress small"><span style="width:${Math.min(100, used)}%;${over ? 'background:#c0392b;' : ''}"></span></div>
        ${used}%${over ? ' <strong class="over-text">Over budget!</strong>' : ''}</td>
    </tr>`;
  }).join('');

  const overNow = state.categories.filter((cat) => (totals.byCategory[cat.name] || 0) > cents(state.budgets[cat.name]));

  return `<section class="page-head">
      <h1>Budget planner</h1>
      <p>Ten categories, ${fmt(totals.budgetTotal)} a month, against ${fmt(126000)} of planned saving.
      Change any budget number and the remaining amounts, the warnings and every other page re-compute at once.</p>
    </section>
    ${overNow.length ? `<div class="alert bad" role="alert"><strong>Over budget:</strong>
      ${overNow.map((c) => `${c.name} is ${fmt((totals.byCategory[c.name] || 0) - cents(state.budgets[c.name]))} over`).join('; ')}.
      Move money from a category with room left, or cut a planned spend.</div>`
    : `<div class="alert good"><strong>On track:</strong> no category is over budget in November.
      ${fmt(totals.remaining)} of the budget is still unspent.</div>`}
    <section class="card">
      <table class="data-table">
        <thead><tr><th>Category</th><th>Monthly budget</th><th>Spent (Nov 1&ndash;26)</th><th>Remaining</th><th>Used</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr><td><strong>Total</strong></td><td><strong>${fmt(totals.budgetTotal)}</strong></td>
          <td><strong>${fmt(totals.spent)}</strong></td><td><strong>${fmt(totals.remaining)}</strong></td><td></td></tr></tfoot>
      </table>
      <p class="muted">Budget edits stay on this page while you work; the planner always shows the
      family&rsquo;s November ledger underneath. Planned saving: income $4,850 &minus; budget
      ${fmt(totals.budgetTotal)} = ${fmt(485000 - totals.budgetTotal)} a month.</p>
    </section>
    <section class="card">
      <h2>October review &mdash; last month, two categories went over</h2>
      <ul class="review-list">
        ${state.octoberReview.map((r) => `<li><strong>${r.category}:</strong> spent ${fmt(Math.round(r.spent * 100))}
          against a ${fmt(Math.round(r.budget * 100))} budget &mdash; <span class="over-text">${fmt(Math.round(r.over * 100))} over</span>.
          October&rsquo;s total was $3,476.85, and dining out was the month&rsquo;s lesson: two takeout weekends in a row.</li>`).join('')}
      </ul>
      <p class="muted">November fixed it: dining out is $132.40 against $150, and groceries $486.35 against $560.</p>
    </section>`;
}
