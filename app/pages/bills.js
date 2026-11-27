// pages/bills.js — the December bill calendar: every bill, its amount, whether
// it is on autopay, and how soon it is due from Nov 26, 2026. Due within 3 days
// shows amber, due today or overdue shows red.
import { fmt } from '../lib/money.js';

// Days from Nov 26 to each December date (2026 is not a leap year).
const DAY_OF = { 'Dec 1': 5, 'Dec 3': 7, 'Dec 5': 9, 'Dec 10': 14, 'Dec 15': 19, 'Dec 20': 24, 'Dec 28': 32 };

export function renderBills(state) {
  const total = state.bills.reduce((a, b) => a + Math.round(b.amount * 100), 0);
  const rows = state.bills.map((bill) => {
    const days = DAY_OF[bill.date];
    const status = days <= 0 ? 'Due now' : days <= 3 ? 'Due soon' : `Due in ${days} days`;
    const cls = days <= 0 ? 'over-text' : days <= 3 ? 'soon-text' : '';
    return `<tr class="${days <= 3 ? 'soon' : ''}"><td><strong>${bill.date}</strong></td>
      <td>${bill.name}</td><td class="amount">${fmt(Math.round(bill.amount * 100))}</td>
      <td>${bill.autopay ? '<span class="tag">Auto-pay on</span>' : 'Pay manually'}</td>
      <td class="${cls}">${status}</td></tr>`;
  }).join('');

  return `<section class="page-head">
      <h1>Bill calendar &mdash; December 2026</h1>
      <p>Eight bills, <strong>${fmt(total)}</strong> in all. Rent and after-school land on Dec 1, five days
      from now. Anything due within 3 days turns amber; anything due today or overdue turns red.
      Autopay bills are marked so the family knows what takes care of itself.</p>
    </section>
    <section class="card">
      <table class="data-table">
        <thead><tr><th>Date</th><th>Bill</th><th>Amount</th><th>Payment</th><th>Status (from Nov 26)</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr><td colspan="2"><strong>December total</strong></td><td class="amount"><strong>${fmt(total)}</strong></td><td></td><td></td></tr></tfoot>
      </table>
      <p class="muted">The credit card statement ($412.80 on Dec 5) is the only bill that needs a manual
      payment and a decision: pay it in full from the $1,515.25 November surplus and the card never
      carries interest. The November bills are all paid &mdash; rent, after-school, internet, water,
      phones and heating are already in the expense ledger.</p>
    </section>
    <section class="card">
      <h2>How reminders work</h2>
      <ul>
        <li><span class="soon-text"><strong>Amber &mdash; due within 3 days:</strong></span> check the account balance and make sure autopay can clear.</li>
        <li><span class="over-text"><strong>Red &mdash; due today or overdue:</strong></span> pay it now; a missed rent or insurance payment costs more than the bill.</li>
        <li><strong>Auto-pay on:</strong> the money leaves on its own. The family reviews the autopay list once a month so nothing renews unnoticed.</li>
      </ul>
    </section>`;
}
