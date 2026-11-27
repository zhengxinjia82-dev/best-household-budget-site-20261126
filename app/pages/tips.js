// pages/tips.js — six money-saving moves the Alvarez family actually uses, each
// with what it saves a month, and the total.
import { fmt } from '../lib/money.js';

export function renderTips(state) {
  const total = state.tips.reduce((a, t) => a + t.save, 0);
  const cards = state.tips.map((tip, i) => `<article class="tip-card">
      <p class="tip-number">Move ${i + 1}</p>
      <h3>${tip.title}</h3>
      <p>${tip.text}</p>
      <p class="tip-save">${tip.save > 0 ? `Saves about $${tip.save} a month` : 'Saves money, varies by month'}</p>
    </article>`).join('');

  return `<section class="page-head">
      <h1>Money-saving moves</h1>
      <p>Six things this family actually does, worth about <strong>$${total} a month</strong> together.
      None of them needs a new app or a lecture &mdash; each one is a habit the Alvarez household
      already keeps, with the November numbers to prove it.</p>
    </section>
    <div class="tip-grid">${cards}</div>
    <section class="card">
      <h2>What $173 a month buys</h2>
      <p>Put the whole $173 into the Christmas fund and it is full in just over a month; put it into
      the emergency fund and the fund reaches its $6,000 target three months sooner. The family sends
      it to the home down-payment top-up instead &mdash; $300 a month becomes $473, and the Jul 2029
      date moves closer by about eight months.</p>
      <p class="muted">Savings counted: meal-plan $26 + Costco $42 + Metro $64 + cancelled subscriptions $23
      + LEDs and thermostat $18 = $173 a month. The library and museum move is not in the total
      because its saving changes with the season.</p>
    </section>`;
}
