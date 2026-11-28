import { BUDGET_DATA } from './data.js';
import { renderDashboardView, renderCategoriesView, renderTransactionsView, renderGoalsView } from './views.js';

function updateNav(route) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === route || (route === '#/' && href === '#/')) {
      link.classList.add('active');
    }
  });
}

function handleRoute() {
  const hash = window.location.hash || '#/';
  const container = document.getElementById('appContainer');

  if (hash === '#/' || hash === '') {
    updateNav('#/');
    container.innerHTML = renderDashboardView(BUDGET_DATA);
  } else if (hash === '#/categories') {
    updateNav('#/categories');
    container.innerHTML = renderCategoriesView(BUDGET_DATA);
  } else if (hash === '#/transactions') {
    updateNav('#/transactions');
    container.innerHTML = renderTransactionsView(BUDGET_DATA);
    attachTransactionEvents();
  } else if (hash === '#/goals') {
    updateNav('#/goals');
    container.innerHTML = renderGoalsView(BUDGET_DATA);
  }
}

function attachTransactionEvents() {
  const btn = document.getElementById('addTxBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      const title = prompt('Enter expense title:');
      if (!title) return;
      const amtStr = prompt('Enter expense amount ($):');
      const amount = parseFloat(amtStr);
      if (isNaN(amount) || amount <= 0) return;

      BUDGET_DATA.recentTransactions.unshift({
        id: 'tx-' + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        title,
        category: 'Groceries & Household',
        amount,
        type: 'expense'
      });
      handleRoute();
    });
  }
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', () => {
  handleRoute();
  console.log('[HomeBudget] Offline budget app initialized.');
});
handleRoute();
