// data/household.js — the Alvarez household, its monthly budgets, the 12-month
// spending history by category, the six savings goals, December bills and the
// money-saving tips. Every number below is the site's own data: the budget and
// November figures come from the family's real November ledger, and each earlier
// month's category split is scaled from that month's budget so every row adds up
// to the month's recorded total (checked by scripts/check-monthly.mjs in the repo
// root during the build; the checker is not shipped in app/).
export const HOUSEHOLD = {
  name: 'The Alvarez household',
  members: [
    { name: 'Daniel Alvarez', role: 'Software support specialist', income: 3150 },
    { name: 'Maya Alvarez', role: 'Part-time dental hygienist', income: 1700 },
    { name: 'Sofia Alvarez', role: '2nd grade, age 7', income: 0 },
  ],
  home: 'Two-bedroom apartment, Maple Court Apartments — renting, no mortgage',
  car: '2013 Honda Civic',
  monthlyIncome: 4850,
  monthLabel: 'November 2026',
  monthNote: 'Nov 1–26 recorded; Nov 27–30 are bills still to come',
};

// Monthly budget by category. Planned saving is income minus budget: $4,850 - $3,590
// = $1,260, a 26.0% planned savings rate.
export const CATEGORIES = [
  { name: 'Housing', budget: 1450, note: 'Rent, Maple Court Apartments' },
  { name: 'Groceries', budget: 560, note: 'Trader Joe\u2019s, Whole Foods, Costco' },
  { name: 'Dining out', budget: 150, note: 'Takeout and restaurants' },
  { name: 'Transport', budget: 380, note: 'Gas + Metro pass $98 + car insurance $112.40' },
  { name: 'Utilities', budget: 290, note: 'Electric + water + internet $60.15 + phones $85 + heating' },
  { name: 'Childcare & school', budget: 340, note: 'Little Acorns After-School' },
  { name: 'Health', budget: 140, note: 'Pharmacy, dental and urgent care copays' },
  { name: 'Entertainment & subscriptions', budget: 85, note: 'Netflix, Spotify, Disney+, Audible, movies' },
  { name: 'Clothing & household', budget: 110, note: 'Kids\u2019 clothes and home goods' },
  { name: 'Personal & misc', budget: 85, note: 'Haircuts and toiletries' },
];

export const BUDGETS = {};
for (const category of CATEGORIES) BUDGETS[category.name] = category.budget;

// 12-month spending by category, dollars. Column order matches CATEGORIES.
// Each row sums to its month total; November is the month to date (through Nov 26).
// Monthly totals: Dec $3,486.20, Jan $3,412.75, Feb $3,298.40, Mar $3,524.10,
// Apr $3,389.55, May $3,601.30, Jun $3,745.80 (summer camp, the year's highest),
// Jul $3,682.15, Aug $3,558.90, Sep $3,402.60, Oct $3,476.85, Nov $3,334.75 (MTD).
// Eleven full months total $38,578.60, averaging $3,507.15 spent and $1,342.85 saved.
export const MONTHLY_BY_CATEGORY = [
  ['Dec 2025', 1450.00, 506.17, 156.99, 343.47, 303.51, 340.00, 113.22, 84.92, 115.13, 72.79],
  ['Jan 2026', 1450.00, 499.71, 131.09, 321.61, 314.80, 340.00, 141.67, 66.46, 80.95, 66.46],
  ['Feb 2026', 1450.00, 478.74, 124.10, 307.40, 287.91, 340.00, 109.39, 62.51, 75.84, 62.51],
  ['Mar 2026', 1450.00, 536.47, 158.06, 356.74, 283.36, 340.00, 134.11, 77.36, 110.64, 77.36],
  ['Apr 2026', 1450.00, 509.25, 149.19, 338.36, 252.73, 340.00, 106.09, 72.47, 98.99, 72.47],
  ['May 2026', 1450.00, 580.97, 181.31, 382.76, 257.05, 340.00, 133.97, 89.90, 99.72, 85.62],
  ['Jun 2026', 1450.00, 552.56, 188.64, 389.65, 266.51, 520.20, 115.12, 94.56, 90.45, 78.11],
  ['Jul 2026', 1450.00, 534.28, 171.74, 369.80, 290.52, 479.40, 140.25, 89.21, 83.96, 72.99],
  ['Aug 2026', 1450.00, 514.10, 154.57, 352.41, 271.66, 380.80, 118.03, 79.63, 170.02, 67.68],
  ['Sep 2026', 1450.00, 521.37, 139.65, 335.16, 255.78, 340.00, 116.62, 74.97, 102.41, 66.64],
  ['Oct 2026', 1450.00, 588.20, 186.40, 314.24, 239.81, 340.00, 121.87, 73.99, 95.75, 66.59],
  ['Nov 2026', 1450.00, 486.35, 132.40, 351.30, 290.00, 340.00, 118.20, 79.45, 52.80, 34.25],
];

export const MONTHLY_TOTALS = MONTHLY_BY_CATEGORY.map((row) => ({
  month: row[0],
  total: row.slice(1).reduce((a, b) => a + b, 0),
  mtd: row[0] === 'Nov 2026',
}));

// October review: the two categories that went over budget last month.
export const OCTOBER_REVIEW = [
  { category: 'Dining out', spent: 186.40, budget: 150, over: 36.40 },
  { category: 'Groceries', spent: 588.20, budget: 560, over: 28.20 },
];

// Six savings goals. Saved so far totals $17,500; the monthly deposits total
// $1,260, exactly the planned monthly saving, so every planned dollar is assigned.
export const GOALS = [
  { name: 'Emergency fund', target: 6000, saved: 4250, monthly: 250, due: 'Jun 2027', note: '3–6 months of essentials' },
  { name: 'Sofia\u2019s college fund', target: 10000, saved: 2300, monthly: 150, due: 'no fixed date', note: 'Small and steady since 2024' },
  { name: 'New car', target: 8000, saved: 3150, monthly: 200, due: 'Dec 2028', note: 'Replace the 2013 Civic' },
  { name: 'Summer vacation — Orlando', target: 2400, saved: 1680, monthly: 180, due: 'Mar 2027', note: 'Flights and four park days' },
  { name: 'Home down-payment top-up', target: 15000, saved: 5400, monthly: 300, due: 'Jul 2029', note: 'Toward a first house' },
  { name: 'Christmas fund', target: 900, saved: 720, monthly: 180, due: 'Dec 2026', note: 'Gifts and the tree — due next month' },
];

// December bills. "Today" on the site is Nov 26, 2026, so every bill below is
// upcoming; anything due within 3 days shows amber, due today or overdue shows red.
export const BILLS = [
  { date: 'Dec 1', name: 'Rent — Maple Court Apartments', amount: 1450.00, autopay: true },
  { date: 'Dec 1', name: 'Little Acorns After-School', amount: 340.00, autopay: true },
  { date: 'Dec 3', name: 'Netflix', amount: 15.49, autopay: true },
  { date: 'Dec 5', name: 'Credit card statement', amount: 412.80, autopay: false },
  { date: 'Dec 10', name: 'Water Dept', amount: 41.30, autopay: false },
  { date: 'Dec 15', name: 'State Farm car insurance', amount: 112.40, autopay: true },
  { date: 'Dec 20', name: 'T-Mobile phones', amount: 85.00, autopay: true },
  { date: 'Dec 28', name: 'Spectrum internet', amount: 60.15, autopay: true },
];

// Six money-saving moves the family actually uses, with what each saves a month.
// Total: $173 a month.
export const TIPS = [
  { title: 'Sunday meal-plan', save: 26, text: 'Dining out averaged $158 a month over the last 11 months; November\u2019s Sunday meal plan held it to $132. Plan five dinners on Sunday, shop once, and the week cooks itself.' },
  { title: 'Costco bulk pantry run', save: 42, text: 'One monthly Costco run for rice, oats, canned tomatoes and paper goods instead of weekly top-ups at the corner store. November\u2019s Costco trip was $118.60 and covered three weeks of pantry staples.' },
  { title: 'Metro pass instead of driving', save: 64, text: 'Daniel takes the Metro to work on the $98 monthly pass instead of driving every day. Gas and parking together used to run about $64 a month higher.' },
  { title: 'Cancelled 2 unused subscriptions', save: 23, text: 'Two streaming and app subscriptions the family had not opened since summer were cancelled in September. The money now goes to the Christmas fund instead.' },
  { title: 'LED bulbs + thermostat at 68°F', save: 18, text: 'Swapped the last old bulbs for LEDs and set the thermostat to 68°F. The electric bill runs about $18 a month lower than last winter.' },
  { title: 'Library + free museum days', save: 0, text: 'Saturday mornings at the public library and the museum\u2019s free first Sunday replaced paid outings. Entertainment was $79.45 in November against $140 the same month last year — the saving is real, just not a fixed monthly figure.' },
];
