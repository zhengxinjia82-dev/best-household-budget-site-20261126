// charts/trend.js — hand-drawn SVG bars for the 12-month spending trend, with a
// dashed line for the $3,590 monthly budget. November is the month to date and is
// hatched by a lighter fill plus a "(through Nov 26)" caption from the caller.
export function trendSvg(months, width = 640, height = 260) {
  const padL = 8;
  const padR = 8;
  const padT = 18;
  const padB = 26;
  const max = 4000;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const slot = innerW / months.length;
  const barW = Math.min(34, slot * 0.62);
  const budgetY = padT + innerH * (1 - 3590 / max);
  const maxTotal = Math.max(...months.map((m) => m.total));
  const minTotal = Math.min(...months.map((m) => m.total));
  const bars = months.map((month, i) => {
    const h = (month.total / max) * innerH;
    const x = padL + i * slot + (slot - barW) / 2;
    const y = padT + innerH - h;
    const fill = month.mtd ? '#2e7d4f' : '#7fb89a';
    const label = month.month.replace(' 20', ' \u2019');
    // Value labels only on the highest, lowest and current month, so they never collide.
    const showValue = month.total === maxTotal || month.total === minTotal || month.mtd;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" rx="3">
      <title>${month.month}: $${month.total.toFixed(2)}${month.mtd ? ' (through Nov 26)' : ''}</title></rect>
      ${showValue ? `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" class="trend-value">$${Math.round(month.total).toLocaleString('en-US')}</text>` : ''}
      <text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" class="trend-month">${label}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="trend" role="img" aria-label="Monthly spending, December 2025 to November 2026">
    <line x1="${padL}" y1="${budgetY.toFixed(1)}" x2="${width - padR}" y2="${budgetY.toFixed(1)}" class="trend-budget-line" />
    <text x="${padL + 4}" y="${(budgetY - 5).toFixed(1)}" class="trend-budget-label-left">Budget $3,590</text>
    ${bars}</svg>`;
}

// Horizontal bars for the 12-month average per category, used on the charts page.
export function averageBarsSvg(rows, width = 640) {
  const rowH = 34;
  const height = rows.length * rowH + 14;
  const max = Math.max(...rows.map((r) => r.avg));
  const bars = rows.map((row, i) => {
    const y = 8 + i * rowH;
    const w = (row.avg / max) * (width - 210);
    return `<text x="0" y="${y + 15}" class="avg-name">${row.name}</text>
      <rect x="150" y="${y}" width="${w.toFixed(1)}" height="20" fill="${row.color}" rx="3">
      <title>${row.name}: $${row.avg.toFixed(2)} a month on average</title></rect>
      <text x="${(155 + w).toFixed(1)}" y="${y + 15}" class="avg-value">$${row.avg.toFixed(0)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="avg-bars" role="img" aria-label="Average monthly spending by category over 12 months">${bars}</svg>`;
}
