// pages/goals.js — the six savings goals: progress bars, months to go computed
// from the monthly deposit, and two live controls per goal — change the monthly
// deposit, or deposit $50 now and watch the bar move.
import { fmt } from '../lib/money.js';

export function renderGoals(state) {
  const savedTotal = state.goals.reduce((a, g) => a + Math.round(g.saved * 100), 0);
  const targetTotal = state.goals.reduce((a, g) => a + Math.round(g.target * 100), 0);
  const monthlyTotal = state.goals.reduce((a, g) => a + g.monthly, 0);

  const cards = state.goals.map((goal, i) => {
    const saved = Math.round(goal.saved * 100);
    const target = Math.round(goal.target * 100);
    const remaining = target - saved;
    const progress = Math.round((saved / target) * 1000) / 10;
    const monthsLeft = goal.monthly > 0 ? Math.round(remaining / (goal.monthly * 100)) : null;
    return `<article class="goal-card">
      <h3>${goal.name}</h3>
      <p class="muted">${goal.note}</p>
      <p class="goal-numbers"><strong>${fmt(saved)}</strong> of ${fmt(target)} &middot; ${progress}%</p>
      <div class="progress"><span style="width:${Math.min(100, progress)}%;"></span></div>
      <p>${fmt(remaining)} to go &middot; due ${goal.due}${monthsLeft !== null ? ` &middot; about ${monthsLeft} month${monthsLeft === 1 ? '' : 's'} at the current deposit` : ''}.</p>
      <label>Monthly deposit ($) <input class="goal-monthly" type="number" min="0" step="5"
        value="${goal.monthly}" data-goal="${i}" inputmode="decimal"></label>
      <button class="btn small" type="button" data-deposit="${i}">Deposit $50 now</button>
    </article>`;
  }).join('');

  return `<section class="page-head">
      <h1>Savings goals</h1>
      <p>Six goals, ${fmt(savedTotal)} saved toward ${fmt(targetTotal)}. The family deposits
      <strong>${fmt(monthlyTotal * 100)} a month</strong> across the goals &mdash; exactly the $1,260 of planned monthly
      saving, so every planned dollar already has a job. Change a monthly deposit and the
      &ldquo;months to go&rdquo; re-computes; press &ldquo;Deposit $50 now&rdquo; and the bar moves.</p>
    </section>
    <div class="goal-grid">${cards}</div>
    <section class="card">
      <h2>How the $1,260 is split</h2>
      <p>Emergency fund $250 &middot; Sofia&rsquo;s college fund $150 &middot; New car $200 &middot;
      Summer vacation $180 &middot; Home down-payment $300 &middot; Christmas fund $180.
      The Christmas fund is closest to done at 80% and due next month; the college fund is the
      longest road at about 51 months, and that is fine &mdash; Sofia is seven.</p>
    </section>`;
}
