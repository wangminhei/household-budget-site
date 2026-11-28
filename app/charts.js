// High-performance SVG visualization module for HomeBudget
export function renderTrendChart(months, incomeData, expenseData, width = 640, height = 260) {
  const padL = 50, padR = 25, padT = 30, padB = 35;
  const w = width - padL - padR;
  const h = height - padT - padB;

  const maxVal = Math.max(...incomeData, ...expenseData) * 1.15;
  const xStep = w / (months.length - 1);

  let gridSvg = '';
  const yTicks = 4;
  for (let i = 0; i <= yTicks; i++) {
    const val = Math.round((maxVal * i) / yTicks);
    const yPos = padT + h - (h * i) / yTicks;
    gridSvg += `<line x1="${padL}" y1="${yPos}" x2="${padL + w}" y2="${yPos}" stroke="#e2e8f0" stroke-dasharray="3,3" />`;
    gridSvg += `<text x="${padL - 8}" y="${yPos + 4}" fill="#64748b" font-size="11" text-anchor="end">$${(val/1000).toFixed(1)}k</text>`;
  }

  let xLabels = '';
  for (let i = 0; i < months.length; i++) {
    const x = padL + i * xStep;
    xLabels += `<text x="${x}" y="${padT + h + 20}" fill="#64748b" font-size="11" text-anchor="middle">${months[i]}</text>`;
  }

  const buildPath = (data) => {
    let d = '';
    data.forEach((v, i) => {
      const x = padL + i * xStep;
      const y = padT + h - (v / maxVal) * h;
      d += (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`);
    });
    return d;
  };

  const incPath = buildPath(incomeData);
  const expPath = buildPath(expenseData);

  return `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" preserveAspectRatio="xMidYMid meet">
      ${gridSvg}
      ${xLabels}
      <path d="${incPath}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" />
      <path d="${expPath}" fill="none" stroke="#e11d48" stroke-width="2.5" stroke-linecap="round" />
      <g transform="translate(${padL}, 15)">
        <circle cx="0" cy="-4" r="4" fill="#16a34a" />
        <text x="10" y="0" fill="#0f172a" font-size="11" font-weight="600">Monthly Income</text>
        <circle cx="120" cy="-4" r="4" fill="#e11d48" />
        <text x="130" y="0" fill="#0f172a" font-size="11" font-weight="600">Total Outflow</text>
      </g>
    </svg>
  `;
}

export function renderDonutChart(categories, size = 200) {
  const total = categories.reduce((acc, c) => acc + c.spent, 0);
  const cx = size / 2, cy = size / 2, r = size * 0.38, strokeW = size * 0.16;
  const circ = 2 * Math.PI * r;

  let offset = 0;
  let slices = '';

  categories.forEach(cat => {
    const pct = cat.spent / total;
    const dash = pct * circ;
    slices += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${cat.color}" stroke-width="${strokeW}"
      stroke-dasharray="${dash} ${circ}" stroke-dashoffset="${-offset}" />`;
    offset += dash;
  });

  return `
    <svg viewBox="0 0 ${size} ${size}" class="donut-svg">
      <g transform="rotate(-90 ${cx} ${cy})">
        ${slices}
      </g>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="11" fill="#64748b" font-weight="500">TOTAL SPENT</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="16" fill="#0f172a" font-weight="700">$${total.toLocaleString()}</text>
    </svg>
  `;
}
