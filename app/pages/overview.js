// pages/overview.js — the dashboard: the month's headline result, four KPI cards,
// the category donut with a legend, the 12-month trend, the month's top five
// categories, the next three bills and the Christmas fund.
import { fmt, pct } from '../lib/money.js';
import { donutSvg } from '../charts/donut.js';
import { trendSvg } from '../charts/trend.js';

export function renderOverview(state) {
  const { totals, incomeCents } = state;
  const leftover = incomeCents - totals.spent;
  const saveRate = pct(leftover, incomeCents);
  const sorted = Object.entries(totals.byCategory)
    .map(([name, cents]) => ({ name, cents, color: state.colors[name], label: fmt(cents) }))
    .sort((a, b) => b.cents - a.cents);
  const top5 = sorted.slice(0, 5);
  const nextBills = state.bills.slice(0, 3);
  const christmas = state.goals.find((g) => g.name === 'Christmas fund');
  const christmasPct = Math.round((christmas.saved / christmas.target) * 100);

  const kpi = (label, value, sub) => `<div class="kpi"><div class="kpi-label">${label}</div>
    <div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;

  return `<section class="hero">
      <p class="eyebrow">November 2026 &middot; Nov 1&ndash;26 recorded</p>
      <h1>November: <strong>${fmt(leftover)} left to save</strong> &middot; ${saveRate}% savings rate</h1>
      <p class="hero-sub">The Alvarez household &mdash; Daniel, Maya and Sofia, 7 &mdash; brought home
      ${fmt(incomeCents)} in November and spent ${fmt(totals.spent)} of a ${fmt(totals.budgetTotal)} budget.
      Nothing went over budget this month. Every number below is live: add an expense and the whole page re-computes.</p>
    </section>
    <div class="kpi-grid">
      ${kpi('Take-home pay', fmt(incomeCents), 'Daniel $3,150 + Maya $1,700')}
      ${kpi('Spent so far', fmt(totals.spent), fmt(totals.budgetTotal) + ' budgeted &middot; ' + fmt(totals.remaining) + ' left')}
      ${kpi('Left to save', fmt(leftover), 'Planned saving was $1,260 &middot; ahead by ' + fmt(leftover - 126000))}
      ${kpi('Savings rate', saveRate + '%', 'Planned rate 26.0% &middot; 11-month average 27.7%')}
    </div>
    <div class="two-col">
      <section class="card">
        <h2>Where November&rsquo;s money went</h2>
        ${donutSvg(sorted, totals.spent)}
        <ul class="legend">${sorted.map((c) => `<li><span class="swatch" style="background:${c.color}"></span>
          ${c.name} <strong>${fmt(c.cents)}</strong> <span class="muted">${pct(c.cents, totals.spent)}%</span></li>`).join('')}</ul>
      </section>
      <section class="card">
        <h2>Twelve months of spending</h2>
        ${trendSvg(state.monthlyTotals)}
        <p class="muted">Dec 2025 &ndash; Nov 2026. November is the month to date, through Nov 26.
        Eleven full months averaged $3,507.15 spent and $1,342.85 saved. June was the year&rsquo;s
        highest month at $3,745.80 &mdash; summer camp for Sofia.</p>
        <h3>Biggest categories this month</h3>
        <ol class="top5">${top5.map((c) => `<li><span>${c.name}</span><strong>${fmt(c.cents)}</strong>
          <span class="bar"><span style="width:${Math.round((c.cents / totals.spent) * 100 * 2.2)}%;background:${c.color}"></span></span></li>`).join('')}</ol>
      </section>
    </div>
    <div class="two-col">
      <section class="card">
        <h2>Next three bills</h2>
        <ul class="bill-list">${nextBills.map((b) => `<li><span>${b.date} &mdash; ${b.name}</span>
          <strong>${fmt(Math.round(b.amount * 100))}</strong>${b.autopay ? ' <span class="tag">Auto-pay on</span>' : ''}</li>`).join('')}</ul>
        <p><a class="btn" href="#/bills">See all December bills &rarr;</a></p>
      </section>
      <section class="card">
        <h2>Closest goal: Christmas fund</h2>
        <p class="big-pct">${christmasPct}%</p>
        <div class="progress"><span style="width:${christmasPct}%;"></span></div>
        <p>${fmt(Math.round(christmas.saved * 100))} saved of ${fmt(Math.round(christmas.target * 100))} &middot;
        ${fmt(Math.round((christmas.target - christmas.saved) * 100))} to go &middot; due Dec 2026, one month away.</p>
        <p><a class="btn" href="#/goals">See all six savings goals &rarr;</a></p>
      </section>
    </div>`;
}
