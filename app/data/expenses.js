// data/expenses.js — every November 2026 expense, Nov 1–26: 37 entries totalling
// $3,334.75. Each entry carries its date, merchant, category and amount; the
// expenses page lists them, filters them by category, deletes them, and adds new
// ones, and every total on the site is computed from this list.
export const EXPENSES = [
  { date: 'Nov 1', merchant: 'Maple Court Apartments', category: 'Housing', amount: 1450.00 },
  { date: 'Nov 1', merchant: 'Little Acorns After-School', category: 'Childcare & school', amount: 340.00 },
  { date: 'Nov 1', merchant: 'Netflix', category: 'Entertainment & subscriptions', amount: 15.49 },
  { date: 'Nov 2', merchant: "Trader Joe's", category: 'Groceries', amount: 86.40 },
  { date: 'Nov 2', merchant: 'Shell', category: 'Transport', amount: 42.30 },
  { date: 'Nov 3', merchant: 'Chipotle', category: 'Dining out', amount: 28.75 },
  { date: 'Nov 3', merchant: 'Spotify', category: 'Entertainment & subscriptions', amount: 11.99 },
  { date: 'Nov 4', merchant: 'City Power & Light', category: 'Utilities', amount: 86.20 },
  { date: 'Nov 5', merchant: 'Whole Foods', category: 'Groceries', amount: 74.25 },
  { date: 'Nov 5', merchant: 'CVS Pharmacy', category: 'Health', amount: 24.60 },
  { date: 'Nov 6', merchant: 'Metro monthly pass', category: 'Transport', amount: 98.00 },
  { date: 'Nov 6', merchant: 'Great Clips haircut', category: 'Personal & misc', amount: 22.00 },
  { date: 'Nov 7', merchant: 'Water Dept', category: 'Utilities', amount: 41.30 },
  { date: 'Nov 8', merchant: "Domino's", category: 'Dining out', amount: 24.60 },
  { date: 'Nov 9', merchant: "Trader Joe's", category: 'Groceries', amount: 92.10 },
  { date: 'Nov 9', merchant: 'AMC movie night', category: 'Entertainment & subscriptions', amount: 32.00 },
  { date: 'Nov 10', merchant: 'Spectrum internet', category: 'Utilities', amount: 60.15 },
  { date: 'Nov 10', merchant: "Target, kids' shoes", category: 'Clothing & household', amount: 38.50 },
  { date: 'Nov 11', merchant: 'Shell', category: 'Transport', amount: 38.45 },
  { date: 'Nov 12', merchant: 'Bright Smile Dental copay', category: 'Health', amount: 45.00 },
  { date: 'Nov 13', merchant: 'Costco', category: 'Groceries', amount: 118.60 },
  { date: 'Nov 14', merchant: 'Olive Garden', category: 'Dining out', amount: 46.20 },
  { date: 'Nov 15', merchant: 'State Farm car insurance', category: 'Transport', amount: 112.40 },
  { date: 'Nov 15', merchant: 'Disney+', category: 'Entertainment & subscriptions', amount: 9.99 },
  { date: 'Nov 16', merchant: "Trader Joe's", category: 'Groceries', amount: 63.45 },
  { date: 'Nov 17', merchant: 'IKEA storage bins', category: 'Clothing & household', amount: 14.30 },
  { date: 'Nov 18', merchant: 'Uber', category: 'Transport', amount: 22.15 },
  { date: 'Nov 19', merchant: 'CVS', category: 'Health', amount: 18.60 },
  { date: 'Nov 20', merchant: 'Panda Express', category: 'Dining out', amount: 18.35 },
  { date: 'Nov 20', merchant: 'T-Mobile phones', category: 'Utilities', amount: 85.00 },
  { date: 'Nov 21', merchant: 'Whole Foods', category: 'Groceries', amount: 51.55 },
  { date: 'Nov 21', merchant: 'Drugstore toiletries', category: 'Personal & misc', amount: 12.25 },
  { date: 'Nov 22', merchant: 'Audible', category: 'Entertainment & subscriptions', amount: 9.98 },
  { date: 'Nov 23', merchant: 'Shell', category: 'Transport', amount: 38.00 },
  { date: 'Nov 24', merchant: 'Starbucks', category: 'Dining out', amount: 14.50 },
  { date: 'Nov 24', merchant: 'City Gas heating', category: 'Utilities', amount: 17.35 },
  { date: 'Nov 25', merchant: 'Urgent care copay', category: 'Health', amount: 30.00 },
];

// October's two over-budget categories, shown on the planner as last month's review.
export const OCTOBER_OVER = [
  { category: 'Dining out', spent: 186.40, budget: 150 },
  { category: 'Groceries', spent: 588.20, budget: 560 },
];
