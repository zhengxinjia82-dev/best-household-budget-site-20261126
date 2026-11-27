// pages/charts.js — the charts page: the big category donut, the 12-month trend
// with the budget line, and the 12-month average spend per category.
import { fmt, pct } from '../lib/money.js';
import { donutSvg } from '../charts/donut.js';
import { trendSvg, averageBarsSvg } from '../charts/trend.js';

export function renderCharts(state) {
  const { totals } = state;
  const sorted = Object.entries(totals.byCategory)
    .map(([name, cents]) => ({ name, cents, color: state.colors[name], label: fmt(cents) }))
    .sort((a, b) => b.cents - a.cents);
  const averages = state.categories.map((cat) => {
    const values = state.monthlyByCategory.map((row) => row[1 + state.categories.indexOf(cat)]);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    return { name: cat.name, avg, color: state.colors[cat.name] };
  }).sort((a, b) => b.avg - a.avg);

  return `<section class="page-head">
      <h1>Charts</h1>
      <p>Three views of the same ledger, all drawn from the live numbers &mdash; add an expense and
      the donut grows, the November bar rises and the averages move.</p>
    </section>
    <div class="two-col">
      <section class="card">
        <h2>November spending by category</h2>
        ${donutSvg(sorted, totals.spent, 320)}
        <ul class="legend">${sorted.map((c) => `<li><span class="swatch" style="background:${c.color}"></span>
          ${c.name} <strong>${fmt(c.cents)}</strong> <span class="muted">${pct(c.cents, totals.spent)}%</span></li>`).join('')}</ul>
      </section>
      <section class="card">
        <h2>Twelve-month trend</h2>
        ${trendSvg(state.monthlyTotals, 640, 300)}
        <p class="muted">Monthly totals, Dec 2025 &ndash; Nov 2026. The dashed line is the $3,590 monthly
        budget. November is the month to date (through Nov 26). June peaked at $3,745.80 with summer
        camp; February was the lightest month at $3,298.40.</p>
        <table class="data-table compact">
          <thead><tr><th>Month</th><th>Spent</th><th>Saved</th><th>Savings rate</th></tr></thead>
          <tbody>${state.monthlyTotals.map((m) => {
            const saved = 485000 - Math.round(m.total * 100);
            return `<tr><td>${m.month}${m.mtd ? ' (MTD)' : ''}</td><td>${fmt(Math.round(m.total * 100))}</td>
              <td>${fmt(saved)}</td><td>${pct(saved, 485000)}%</td></tr>`;
          }).join('')}</tbody>
        </table>
      </section>
    </div>
    <section class="card">
      <h2>Average month, by category (12 months)</h2>
      ${averageBarsSvg(averages)}
      <p class="muted">Housing is flat at $1,450 &mdash; the rent never moves. Childcare averages $372.76
      because June and July carry summer camp ($520.20 and $479.40). Groceries average $525.68 a month.</p>
    </section>`;
}
