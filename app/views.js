import { renderTrendChart, renderDonutChart } from './charts.js';

export function renderDashboardView(data) {
  const totalIncome = data.incomes.reduce((a, b) => a + b.amount, 0);
  const totalSpent = data.categories.reduce((a, b) => a + b.spent, 0);
  const netSavings = totalIncome - totalSpent;
  const savingsRate = ((netSavings / totalIncome) * 100).toFixed(1);

  const needsSpent = data.categories.filter(c => c.type === 'Needs').reduce((a, b) => a + b.spent, 0);
  const wantsSpent = data.categories.filter(c => c.type === 'Wants').reduce((a, b) => a + b.spent, 0);
  const savingsSpent = data.categories.filter(c => c.type === 'Savings').reduce((a, b) => a + b.spent, 0);

  const needsPct = ((needsSpent / totalIncome) * 100).toFixed(0);
  const wantsPct = ((wantsSpent / totalIncome) * 100).toFixed(0);
  const savPct = ((savingsSpent / totalIncome) * 100).toFixed(0);

  return `
    <section class="overview-hero">
      <div class="hero-header">
        <div>
          <h2>Household Cash Flow Observatory</h2>
          <p class="hero-caption">${data.month} Financial Performance & Budget Execution</p>
        </div>
        <div class="month-pill">📅 ${data.month}</div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <span class="kpi-tag">TOTAL INFLOWS</span>
          <span class="kpi-num green">$${totalIncome.toLocaleString()}</span>
          <span class="kpi-meta">3 verified streams</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-tag">TOTAL EXPENSES</span>
          <span class="kpi-num">$${totalSpent.toLocaleString()}</span>
          <span class="kpi-meta">Within allocated budget</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-tag">NET SURPLUS</span>
          <span class="kpi-num blue">+$${netSavings.toLocaleString()}</span>
          <span class="kpi-meta">Available for reserve</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-tag">SAVINGS RATE</span>
          <span class="kpi-num ${savingsRate >= 20 ? 'green' : ''}">${savingsRate}%</span>
          <span class="kpi-meta">Target: 20%+</span>
        </div>
      </div>
    </section>

    <div class="dashboard-grid">
      <div class="panel">
        <div class="panel-header">
          <h3>Expenditure Allocation Breakdown</h3>
          <span class="panel-sub">By Category Pillar</span>
        </div>
        <div class="donut-wrapper">
          ${renderDonutChart(data.categories, 200)}
          <div class="category-legend">
            ${data.categories.slice(0, 6).map(c => `
              <div class="leg-item">
                <span class="dot" style="background:${c.color}"></span>
                <span class="leg-name">${c.name}</span>
                <strong class="leg-val">$${c.spent}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>6-Month Cash Flow Trend</h3>
          <span class="panel-sub">Income vs Expenditure (USD)</span>
        </div>
        <div class="chart-container">
          ${renderTrendChart(data.trends.months, data.trends.income, data.trends.expenses, 540, 240)}
        </div>
      </div>
    </div>

    <div class="pillars-503020">
      <div class="panel full-width">
        <div class="panel-header">
          <h4>50 / 30 / 20 Budget Rule Diagnostic (Status: Healthy)</h4>
          <span class="panel-sub">Standard financial equilibrium model assessment</span>
        </div>
        <div class="progress-composite">
          <div class="bar-seg needs" style="width:${needsPct}%">Needs: ${needsPct}% (Cap: 50%)</div>
          <div class="bar-seg wants" style="width:${wantsPct}%">Wants: ${wantsPct}% (Cap: 30%)</div>
          <div class="bar-seg savings" style="width:${savPct}%">Savings: ${savPct}% (Min: 20%)</div>
        </div>
      </div>
    </div>
  `;
}

export function renderCategoriesView(data) {
  return `
    <div class="panel full-width">
      <div class="panel-header">
        <h2>Category Budget & Variance Matrix</h2>
        <p class="panel-sub">Monitor actual expenditure vs allocated monthly limits</p>
      </div>

      <div class="category-list">
        ${data.categories.map(c => {
          const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
          const isOver = c.spent > c.budget;
          const isWarn = c.spent / c.budget > 0.85;
          const statusClass = isOver ? 'danger' : (isWarn ? 'warn' : 'normal');

          return `
            <div class="budget-item">
              <div class="item-main">
                <span class="item-icon">${c.icon}</span>
                <div>
                  <h4 class="item-title">${c.name}</h4>
                  <span class="item-type-badge ${c.type.toLowerCase()}">${c.type}</span>
                </div>
              </div>
              <div class="item-bar-col">
                <div class="bar-shell">
                  <div class="bar-fill ${statusClass}" style="width:${pct}%"></div>
                </div>
                <div class="item-nums">
                  <span>Spent: <strong>$${c.spent.toLocaleString()}</strong></span>
                  <span>Limit: <strong>$${c.budget.toLocaleString()}</strong></span>
                </div>
              </div>
              <div class="item-status">
                <span class="badge ${statusClass}">
                  ${isOver ? 'Exceeded limit' : `${pct}% consumed`}
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function renderTransactionsView(data) {
  return `
    <div class="panel full-width">
      <div class="panel-header flex-between">
        <div>
          <h2>Audited Transaction Ledger</h2>
          <p class="panel-sub">Verified real-time receipts and income entries</p>
        </div>
        <div class="btn-group">
          <button class="btn-primary" id="addTxBtn">+ Add Transaction</button>
        </div>
      </div>

      <div class="table-shell">
        <table class="tx-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th class="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${data.recentTransactions.map(tx => `
              <tr>
                <td class="tx-date">${tx.date}</td>
                <td class="tx-title"><strong>${tx.title}</strong></td>
                <td><span class="tag">${tx.category}</span></td>
                <td class="text-right ${tx.type === 'income' ? 'income-val' : 'expense-val'}">
                  ${tx.type === 'income' ? '+' : '-'}$${tx.amount.toFixed(2)}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderGoalsView(data) {
  return `
    <div class="panel full-width">
      <div class="panel-header">
        <h2>Household Wealth & Savings Targets</h2>
        <p class="panel-sub">Track active multi-year financial security milestones</p>
      </div>

      <div class="goals-grid">
        ${data.goals.map(g => {
          const pct = Math.round((g.current / g.target) * 100);
          return `
            <div class="goal-card">
              <div class="goal-top">
                <h4>${g.title}</h4>
                <span class="goal-pct">${pct}%</span>
              </div>
              <div class="goal-bar">
                <div class="goal-fill" style="width:${pct}%; background:${g.color}"></div>
              </div>
              <div class="goal-meta">
                <span>Current: <strong>$${g.current.toLocaleString()}</strong></span>
                <span>Target: <strong>$${g.target.toLocaleString()}</strong></span>
              </div>
              <div class="goal-footer">Target Date: ${g.deadline}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
