// main.js — routing and render orchestration for Home Ledger. One state object
// holds the November expenses, the editable budgets and the savings goals; every
// page renders from it, so any change re-computes every total on the site.
import { totalsFor, fmt, cents } from './lib/money.js';
import { HOUSEHOLD, CATEGORIES, BUDGETS, MONTHLY_BY_CATEGORY, MONTHLY_TOTALS, OCTOBER_REVIEW, GOALS, BILLS, TIPS } from './data/household.js';
import { EXPENSES } from './data/expenses.js';
import { categoryColors } from './charts/donut.js';
import { renderOverview } from './pages/overview.js';
import { renderPlanner } from './pages/planner.js';
import { renderExpenses } from './pages/expenses.js';
import { renderCharts } from './pages/charts.js';
import { renderGoals } from './pages/goals.js';
import { renderBills } from './pages/bills.js';
import { renderTips } from './pages/tips.js';

const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);

const state = {
  household: HOUSEHOLD,
  categories: CATEGORIES,
  budgets: { ...BUDGETS },
  monthlyByCategory: MONTHLY_BY_CATEGORY,
  monthlyTotals: MONTHLY_TOTALS,
  octoberReview: OCTOBER_REVIEW,
  goals: GOALS.map((g) => ({ ...g })),
  bills: BILLS,
  tips: TIPS,
  expenses: EXPENSES.map((e) => ({ ...e })),
  colors: categoryColors(CATEGORY_NAMES),
  incomeCents: HOUSEHOLD.monthlyIncome * 100,
  totals: null,
  expenseFilter: 'All',
  lastAdded: null,
};

function recompute() {
  state.totals = totalsFor(state.expenses, state.budgets);
}

const PAGES = {
  '/': { title: 'Overview', render: renderOverview },
  '/planner': { title: 'Budget planner', render: renderPlanner },
  '/expenses': { title: 'Expense ledger', render: renderExpenses },
  '/charts': { title: 'Charts', render: renderCharts },
  '/goals': { title: 'Savings goals', render: renderGoals },
  '/bills': { title: 'Bill calendar', render: renderBills },
  '/tips': { title: 'Money-saving moves', render: renderTips },
};

const NAV = [
  ['#/', 'Overview'],
  ['#/planner', 'Budget planner'],
  ['#/expenses', 'Expense ledger'],
  ['#/charts', 'Charts'],
  ['#/goals', 'Savings goals'],
  ['#/bills', 'Bill calendar'],
  ['#/tips', 'Money-saving moves'],
];

function route() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return PAGES[hash] ? hash : '/';
}

function renderSidebar() {
  const leftover = state.incomeCents - state.totals.spent;
  const over = state.categories.filter((c) => (state.totals.byCategory[c.name] || 0) > cents(state.budgets[c.name]));
  const nextBills = state.bills.slice(0, 3);
  const christmas = state.goals.find((g) => g.name === 'Christmas fund');
  const christmasPct = Math.round((christmas.saved / christmas.target) * 100);
  const aside = document.getElementById('sidebar');
  aside.innerHTML = `${over.length
    ? `<div class="alert bad"><strong>Over budget:</strong> ${over.map((c) => c.name).join(', ')}.</div>`
    : `<div class="alert good"><strong>On track:</strong> no category over budget.</div>`}
    <section class="card">
      <h2>Left to save</h2>
      <p class="big-number">${fmt(leftover)}</p>
      <p class="muted">of ${fmt(state.incomeCents)} take-home pay in November.</p>
    </section>
    <section class="card">
      <h2>Next bills</h2>
      <ul class="bill-list">${nextBills.map((b) => `<li><span>${b.date} &mdash; ${b.name}</span><strong>${fmt(Math.round(b.amount * 100))}</strong></li>`).join('')}</ul>
    </section>
    <section class="card">
      <h2>Christmas fund</h2>
      <div class="progress"><span style="width:${christmasPct}%;"></span></div>
      <p>${christmasPct}% &middot; ${fmt(Math.round(christmas.saved * 100))} of ${fmt(Math.round(christmas.target * 100))} &middot; due Dec 2026.</p>
    </section>`;
}

function render() {
  recompute();
  const path = route();
  const page = PAGES[path];
  document.title = `${page.title} — Home Ledger · Alvarez family budget`;
  document.getElementById('view').innerHTML = page.render(state);
  document.querySelectorAll('#main-nav a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + path);
    if (link.getAttribute('href') === '#' + path) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.getElementById('top-leftover').textContent = fmt(state.incomeCents - state.totals.spent);
  document.getElementById('top-spent').textContent = fmt(state.totals.spent);
  renderSidebar();
  window.__shotReady = true;
}

function bindEvents() {
  const view = document.getElementById('view');

  view.addEventListener('submit', (event) => {
    if (event.target.id !== 'add-expense') return;
    event.preventDefault();
    const date = document.getElementById('exp-date').value.trim() || 'Nov 26';
    const merchant = document.getElementById('exp-merchant').value.trim();
    const category = document.getElementById('exp-category').value;
    const amount = parseFloat(document.getElementById('exp-amount').value);
    if (!merchant || !(amount > 0) || !CATEGORY_NAMES.includes(category)) return;
    const expense = { date, merchant, category, amount: Math.round(amount * 100) / 100 };
    state.expenses.push(expense);
    state.lastAdded = {
      ...expense,
      over: (state.totals.byCategory[category] || 0) + cents(expense.amount) > cents(state.budgets[category]),
    };
    render();
  });

  view.addEventListener('click', (event) => {
    const del = event.target.closest('[data-delete]');
    if (del) {
      state.expenses.splice(Number(del.dataset.delete), 1);
      state.lastAdded = null;
      render();
      return;
    }
    const dep = event.target.closest('[data-deposit]');
    if (dep) {
      const goal = state.goals[Number(dep.dataset.deposit)];
      goal.saved = Math.min(goal.target, Math.round((goal.saved + 50) * 100) / 100);
      render();
    }
  });

  view.addEventListener('change', (event) => {
    const target = event.target;
    if (target.id === 'exp-filter') {
      state.expenseFilter = target.value;
      render();
      return;
    }
    if (target.dataset.budget) {
      const value = parseFloat(target.value);
      if (!Number.isNaN(value) && value >= 0) state.budgets[target.dataset.budget] = Math.round(value * 100) / 100;
      render();
      return;
    }
    if (target.classList.contains('goal-monthly')) {
      const value = parseFloat(target.value);
      if (!Number.isNaN(value) && value >= 0) state.goals[Number(target.dataset.goal)].monthly = value;
      render();
    }
  });

  document.getElementById('add-expense-btn').addEventListener('click', () => {
    if (route() !== '/expenses') window.location.hash = '#/expenses';
    setTimeout(() => {
      const field = document.getElementById('exp-merchant');
      if (field) field.focus();
    }, 50);
  });
  document.getElementById('print-btn').addEventListener('click', () => window.print());
  window.addEventListener('hashchange', render);
}

document.getElementById('main-nav').innerHTML = NAV.map(([href, label]) =>
  `<a href="${href}">${label}</a>`).join('');
bindEvents();
render();
