// charts/donut.js — a hand-drawn SVG donut of November spending by category.
// No chart library: each slice is an SVG arc path computed from the live totals,
// so adding an expense grows its slice on the next render.
import { fmt } from '../lib/money.js';

const PALETTE = ['#2e7d4f', '#3f8f6b', '#d97706', '#2563eb', '#7c3aed', '#0891b2', '#db2777', '#65a30d', '#b45309', '#64748b'];

export function categoryColors(categories) {
  const colors = {};
  categories.forEach((name, i) => { colors[name] = PALETTE[i % PALETTE.length]; });
  return colors;
}

function polar(cx, cy, r, angleDeg) {
  const angle = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

function arcPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, rOuter, startAngle);
  const [x2, y2] = polar(cx, cy, rOuter, endAngle);
  const [x3, y3] = polar(cx, cy, rInner, endAngle);
  const [x4, y4] = polar(cx, cy, rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

// entries: [{name, cents, color}] — slices in the given order, largest first looks best.
export function donutSvg(entries, totalCents, size = 300) {
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 6;
  const rInner = size / 2 - 62;
  let angle = 0;
  const slices = entries.filter((e) => e.cents > 0).map((entry) => {
    const sweep = (entry.cents / totalCents) * 360;
    const path = arcPath(cx, cy, rOuter, rInner, angle, angle + sweep);
    const labelAngle = angle + sweep / 2;
    const [lx, ly] = polar(cx, cy, (rOuter + rInner) / 2, labelAngle);
    angle += sweep;
    return { entry, path, lx, ly, sweep };
  });
  const paths = slices.map((s) => {
    const label = s.sweep > 14
      ? `<text x="${s.lx.toFixed(1)}" y="${s.ly.toFixed(1)}" class="donut-label">${Math.round((s.entry.cents / totalCents) * 100)}%</text>`
      : '';
    return `<path d="${s.path}" fill="${s.entry.color}"><title>${s.entry.name}: ${s.entry.label}</title></path>${label}`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="November spending by category">${paths}
    <text x="${cx}" y="${cy - 8}" class="donut-center-top">Spent in Nov</text>
    <text x="${cx}" y="${cy + 18}" class="donut-center-main">${fmt(totalCents)}</text>
    <text x="${cx}" y="${cy + 38}" class="donut-center-sub">of $3,590 budget</text></svg>`;
}
