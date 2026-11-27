[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zhengxinjia82-dev/best-household-budget-site-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zhengxinjia82-dev/best-household-budget-site-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
# Home Ledger — Alvarez family budget

A household budget site for the Alvarez family — Daniel, Maya and Sofia, 7 — living
on $4,850 take-home pay a month in a rented two-bedroom apartment. November 2026
is the month in progress (Nov 1–26 recorded): $3,334.75 spent of a $3,590 budget,
$1,515.25 left to save, a 31.2% savings rate.

## What is inside

- **Overview** — the month's headline result, income / spent / left-to-save / savings-rate
  cards, a hand-drawn SVG donut of spending by category, the 12-month trend, the top five
  categories, the next three bills and the Christmas fund.
- **Budget planner** — the ten-category budget table with editable budgets, live remaining
  amounts and over-budget warnings, plus the October review (dining out $36.40 over,
  groceries $28.20 over).
- **Expense ledger** — all 37 November expenses with a category filter, delete buttons and
  an add-expense form. Add Olive Garden, Dining out, $42.50 and dining out goes $24.90
  over budget while the savings rate drops to 30.4% — every total on the site re-computes.
- **Charts** — the big category donut, the 12-month trend against the $3,590 budget line,
  and the 12-month average spend per category.
- **Savings goals** — six goals ($17,500 saved toward $42,300), with editable monthly
  deposits and a "Deposit $50 now" button on each.
- **Bill calendar** — the eight December bills ($2,517.14) with autopay marks and due-date
  warnings.
- **Money-saving moves** — six habits worth about $173 a month.

## How it is built

Pure static files under `app/` — no build step, no network requests, no framework, no
chart library. Charts are hand-drawn inline SVG. Run it with `node serve.ts` and open
http://localhost:8080. Hand it in with `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## License

MIT — see `LICENSE`.
