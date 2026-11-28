// Verified household budget dataset
export const BUDGET_DATA = {
  currency: 'USD',
  symbol: '$',
  month: 'November 2024',
  incomes: [
    { id: 'inc-1', source: 'Primary Employment (Salary)', amount: 5600, frequency: 'Monthly', date: '2024-11-01' },
    { id: 'inc-2', source: 'Secondary / Freelance Consulting', amount: 1450, frequency: 'Bi-weekly', date: '2024-11-15' },
    { id: 'inc-3', source: 'High-Yield Savings & Dividend Yield', amount: 400, frequency: 'Monthly', date: '2024-11-20' }
  ],
  categories: [
    { id: 'cat-housing', name: 'Housing & Mortgage', type: 'Needs', budget: 2100, spent: 2100, icon: '🏠', color: '#2563eb' },
    { id: 'cat-groceries', name: 'Groceries & Household', type: 'Needs', budget: 750, spent: 685, icon: '🛒', color: '#3b82f6' },
    { id: 'cat-utilities', name: 'Utilities & High-Speed Net', type: 'Needs', budget: 320, spent: 305, icon: '⚡', color: '#60a5fa' },
    { id: 'cat-transport', name: 'Transportation & Fuel', type: 'Needs', budget: 450, spent: 410, icon: '🚗', color: '#0284c7' },
    { id: 'cat-healthcare', name: 'Healthcare & Insurance', type: 'Needs', budget: 380, spent: 350, icon: '🩺', color: '#0ea5e9' },
    { id: 'cat-dining', name: 'Dining Out & Social', type: 'Wants', budget: 400, spent: 440, icon: '🍽️', color: '#f59e0b' },
    { id: 'cat-entertainment', name: 'Entertainment & Subs', type: 'Wants', budget: 220, spent: 195, icon: '🎬', color: '#fbbf24' },
    { id: 'cat-shopping', name: 'Apparel & Personal Care', type: 'Wants', budget: 250, spent: 210, icon: '🛍️', color: '#d97706' },
    { id: 'cat-savings', name: 'Emergency Fund Transfer', type: 'Savings', budget: 1500, spent: 1500, icon: '🛡️', color: '#16a34a' },
    { id: 'cat-investment', name: 'Index Fund Investment (Roth)', type: 'Savings', budget: 830, spent: 830, icon: '📈', color: '#22c55e' }
  ],
  recentTransactions: [
    { id: 'tx-1', date: '2024-11-26', title: 'Whole Foods Market', category: 'Groceries & Household', amount: 142.50, type: 'expense' },
    { id: 'tx-2', date: '2024-11-25', title: 'Shell Express Fuel', category: 'Transportation & Fuel', amount: 54.20, type: 'expense' },
    { id: 'tx-3', date: '2024-11-24', title: 'The Olive Bistro Dinner', category: 'Dining Out & Social', amount: 88.00, type: 'expense' },
    { id: 'tx-4', date: '2024-11-22', title: 'Consolidated Electric & Gas', category: 'Utilities & High-Speed Net', amount: 165.40, type: 'expense' },
    { id: 'tx-5', date: '2024-11-20', title: 'Vanguard Dividend Distribution', category: 'Income', amount: 400.00, type: 'income' },
    { id: 'tx-6', date: '2024-11-18', title: 'Target Family Essentials', category: 'Groceries & Household', amount: 96.15, type: 'expense' },
    { id: 'tx-7', date: '2024-11-15', title: 'Client Consulting Invoice #104', category: 'Income', amount: 1450.00, type: 'income' },
    { id: 'tx-8', date: '2024-11-12', title: 'City Pediatric Care Co-pay', category: 'Healthcare & Insurance', amount: 45.00, type: 'expense' },
    { id: 'tx-9', date: '2024-11-05', title: 'Monthly Home Mortgage Draft', category: 'Housing & Mortgage', amount: 2100.00, type: 'expense' },
    { id: 'tx-10', date: '2024-11-01', title: 'Monthly Payroll Direct Deposit', category: 'Income', amount: 5600.00, type: 'income' }
  ],
  goals: [
    { id: 'g-1', title: '6-Month Emergency Reserve', target: 30000, current: 24500, deadline: '2025-06-30', color: '#16a34a' },
    { id: 'g-2', title: 'Home Energy / Solar Upgrade', target: 12000, current: 8400, deadline: '2025-10-31', color: '#2563eb' },
    { id: 'g-3', title: 'Annual Family Summer Vacation', target: 5000, current: 3750, deadline: '2025-05-15', color: '#f59e0b' }
  ],
  trends: {
    months: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    income: [7200, 7400, 7350, 7500, 7450, 7450],
    expenses: [4950, 5200, 4880, 5350, 5020, 5125],
    savings: [2250, 2200, 2470, 2150, 2430, 2325]
  }
};
