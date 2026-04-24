import { formatCurrency, formatPercent } from '../utils/dom.js';

export function renderInvestmentList(investments, container, favorites) {
  container.innerHTML = '';

  if (investments.length === 0) {
    const emptyState = document.getElementById('empty-state');
    const listSection = document.getElementById('list-section');
    const normalList = listSection.querySelector('.grid');
    if (normalList) normalList.classList.add('hidden');
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  const emptyState = document.getElementById('empty-state');
  if (emptyState) emptyState.classList.add('hidden');

  const fragment = document.createDocumentFragment();

  investments.forEach(inv => {
    const card = createInvestmentCard(inv, favorites.includes(inv.id));
    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

function createInvestmentCard(investment, isFavorite) {
  const card = document.createElement('article');
  card.className = 'card flex flex-col h-full';
  card.dataset.investmentId = investment.id;

  const isPositive = investment.dailyChangePercent >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const changeIcon = isPositive
    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>'
    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>';

  const riskBadgeClass = getRiskBadgeClass(investment.riskLevel);

  card.innerHTML = `
    <div class="flex justify-between items-start mb-4">
      <div>
        <h3 class="text-lg font-semibold text-white">${escapeHtml(investment.name)}</h3>
        <p class="text-sm text-gray-400">${escapeHtml(investment.symbol)} · ${escapeHtml(investment.category)}</p>
      </div>
      <span class="badge ${riskBadgeClass}">${escapeHtml(investment.riskLevel)}</span>
    </div>

    <div class="space-y-2 mb-4 flex-grow">
      <div class="flex justify-between text-sm">
        <span class="text-gray-400">Invertido</span>
        <span class="text-white font-medium">${formatCurrency(investment.investedAmount)}</span>
      </div>
      <div class="flex justify-between text-sm">
        <span class="text-gray-400">Valor actual</span>
        <span class="text-white font-medium">${formatCurrency(investment.currentValue)}</span>
      </div>
      <div class="flex justify-between text-sm">
        <span class="text-gray-400">Variación diaria</span>
        <span class="font-medium ${changeColor} flex items-center gap-1">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            ${changeIcon}
          </svg>
          ${formatPercent(investment.dailyChangePercent)}
        </span>
      </div>
    </div>

    <div class="flex gap-2 mt-auto pt-4 border-t border-gray-700">
      <button class="btn-favorite flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-gray-600 hover:border-yellow-500 hover:text-yellow-500 transition-colors ${isFavorite ? 'text-yellow-500 border-yellow-500' : 'text-gray-400'}"
              data-action="favorite"
              aria-label="${isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}"
              aria-pressed="${isFavorite}">
        <svg class="w-5 h-5" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
        </svg>
        <span class="text-sm font-medium">${isFavorite ? 'Favorito' : 'Favorito'}</span>
      </button>
      <button class="btn btn-primary flex-1 flex items-center justify-center gap-2" data-action="detail">
        Ver detalle
      </button>
    </div>
  `;

  return card;
}

function getRiskBadgeClass(riskLevel) {
  switch (riskLevel) {
    case 'Bajo':
      return 'badge-bajo';
    case 'Medio':
      return 'badge-medio';
    case 'Alto':
      return 'badge-alto';
    default:
      return 'badge-bajo';
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}