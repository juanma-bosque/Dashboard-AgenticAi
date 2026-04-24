import { formatCurrency } from '../utils/dom.js';

export function renderSummary(investments, container) {
  const totalInvested = investments.reduce((sum, inv) => sum + inv.investedAmount, 0);
  const totalCurrent = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const count = investments.length;

  container.innerHTML = '';

  const totalInvestedCard = createMetricCard(
    'Total Invertido',
    formatCurrency(totalInvested),
    'bg-blue-900/30 border-blue-800'
  );

  const totalCurrentCard = createMetricCard(
    'Valor Actual',
    formatCurrency(totalCurrent),
    'bg-green-900/30 border-green-800'
  );

  const countCard = createMetricCard(
    'Activos en Cartera',
    count.toString(),
    'bg-purple-900/30 border-purple-800'
  );

  container.appendChild(totalInvestedCard);
  container.appendChild(totalCurrentCard);
  container.appendChild(countCard);
}

function createMetricCard(label, value, colorClass) {
  const card = document.createElement('div');
  card.className = `metric-card ${colorClass}`;

  const labelEl = document.createElement('p');
  labelEl.className = 'text-sm font-medium text-gray-400';
  labelEl.textContent = label;

  const valueEl = document.createElement('p');
  valueEl.className = 'text-2xl font-bold text-white mt-1';
  valueEl.textContent = value;

  card.appendChild(labelEl);
  card.appendChild(valueEl);

  return card;
}