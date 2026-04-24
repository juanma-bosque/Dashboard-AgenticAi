import { formatCurrency, formatPercent, trapFocus } from '../utils/dom.js';

let currentFocusTrap = null;
let lastFocusedElement = null;

export function openDetail(investment, isFavorite) {
  const modal = document.getElementById('detail-modal');
  const content = document.getElementById('detail-content');
  const title = document.getElementById('detail-title');

  lastFocusedElement = document.activeElement;

  const isPositive = investment.dailyChangePercent >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';

  title.textContent = investment.symbol;

  content.innerHTML = `
    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-bold text-white mb-2">${escapeHtml(investment.name)}</h2>
        <p class="text-gray-400">${escapeHtml(investment.category)} · ${escapeHtml(investment.symbol)}</p>
      </div>

      <div class="bg-gray-700/50 rounded-lg p-4">
        <p class="text-gray-300 leading-relaxed">${escapeHtml(investment.description)}</p>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="bg-gray-700/30 rounded-lg p-4">
          <p class="text-sm text-gray-400 mb-1">Monto Invertido</p>
          <p class="text-xl font-semibold text-white">${formatCurrency(investment.investedAmount)}</p>
        </div>
        <div class="bg-gray-700/30 rounded-lg p-4">
          <p class="text-sm text-gray-400 mb-1">Valor Actual</p>
          <p class="text-xl font-semibold text-white">${formatCurrency(investment.currentValue)}</p>
        </div>
        <div class="bg-gray-700/30 rounded-lg p-4">
          <p class="text-sm text-gray-400 mb-1">Perfil de Riesgo</p>
          <p class="text-xl font-semibold text-white">${escapeHtml(investment.riskLevel)}</p>
        </div>
        <div class="bg-gray-700/30 rounded-lg p-4">
          <p class="text-sm text-gray-400 mb-1">Variación Diaria</p>
          <p class="text-xl font-semibold ${changeColor}">${formatPercent(investment.dailyChangePercent)}</p>
        </div>
      </div>

      <div class="flex items-center justify-between pt-4 border-t border-gray-700">
        <button id="detail-favorite-btn" class="btn flex items-center gap-2 px-4 py-2 rounded-lg border ${isFavorite ? 'border-yellow-500 text-yellow-500' : 'border-gray-600 text-gray-400 hover:border-yellow-500 hover:text-yellow-500'} transition-colors" data-investment-id="${investment.id}">
          <svg class="w-5 h-5" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
          </svg>
          <span>${isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}</span>
        </button>
        <span class="text-sm text-gray-500">ID: ${escapeHtml(investment.id)}</span>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('close-detail-btn');
  const backdrop = document.getElementById('modal-backdrop');

  const handleClose = () => closeDetail();

  closeBtn.addEventListener('click', handleClose);
  backdrop.addEventListener('click', handleClose);

  const handleKeydown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDetail();
    }
  };
  document.addEventListener('keydown', handleKeydown);

  currentFocusTrap = trapFocus(modal.querySelector('.bg-gray-800'));
}

export function closeDetail() {
  const modal = document.getElementById('detail-modal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';

  if (currentFocusTrap) {
    currentFocusTrap();
    currentFocusTrap = null;
  }

  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}