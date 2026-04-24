import { loadInvestments, loadFavorites, saveFavorites } from './services/investment-service.js';
import { getState, setState, subscribe, applyFilters, toggleFavorite } from './state/investment-store.js';
import { renderSummary } from './ui/render-summary.js';
import { renderInvestmentList } from './ui/render-investment-list.js';
import { openDetail, closeDetail } from './ui/render-detail-panel.js';

const loadingState = document.getElementById('loading-state');
const errorState = document.getElementById('error-state');
const contentContainer = document.getElementById('content-container');
const summaryContainer = document.getElementById('summary-metrics');
const investmentsList = document.getElementById('investments-list');
const searchInput = document.getElementById('search-input');
const riskSelect = document.getElementById('risk-select');
const sortSelect = document.getElementById('sort-select');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const emptyResetBtn = document.getElementById('empty-reset-btn');
const retryBtn = document.getElementById('retry-btn');

async function init() {
  showLoading();

  try {
    const investments = await loadInvestments();
    const favorites = loadFavorites();

    setState({
      investments,
      filtered: investments,
      favorites,
      filters: {
        search: '',
        riskLevel: 'Todos',
        sortBy: 'none',
      },
      ui: {
        loading: false,
        error: null,
        detailId: null,
      },
    });

    showContent();
  } catch (error) {
    console.error('Error al cargar:', error);
    setState({
      investments: [],
      filtered: [],
      ui: {
        loading: false,
        error: error.message,
        detailId: null,
      },
    });
    showError();
  }
}

function showLoading() {
  loadingState.classList.remove('hidden');
  errorState.classList.add('hidden');
  contentContainer.classList.add('hidden');
}

function showError() {
  loadingState.classList.add('hidden');
  errorState.classList.remove('hidden');
  contentContainer.classList.add('hidden');
}

function showContent() {
  loadingState.classList.add('hidden');
  errorState.classList.add('hidden');
  contentContainer.classList.remove('hidden');
}

function render() {
  const state = getState();

  renderSummary(state.filtered, summaryContainer);
  renderInvestmentList(state.filtered, investmentsList, state.favorites);
}

function setupEventListeners() {
  searchInput.addEventListener('input', (e) => {
    setState({
      filters: {
        ...getState().filters,
        search: e.target.value,
      },
    });
    setState({ filtered: applyFilters() });
    render();
  });

  riskSelect.addEventListener('change', (e) => {
    setState({
      filters: {
        ...getState().filters,
        riskLevel: e.target.value,
      },
    });
    setState({ filtered: applyFilters() });
    render();
  });

  sortSelect.addEventListener('change', (e) => {
    setState({
      filters: {
        ...getState().filters,
        sortBy: e.target.value,
      },
    });
    setState({ filtered: applyFilters() });
    render();
  });

  resetFiltersBtn.addEventListener('click', resetFilters);
  emptyResetBtn.addEventListener('click', resetFilters);
  retryBtn.addEventListener('click', init);

  investmentsList.addEventListener('click', (e) => {
    const card = e.target.closest('[data-investment-id]');
    if (!card) return;

    const investmentId = card.dataset.investmentId;
    const state = getState();

    if (e.target.closest('[data-action="favorite"]')) {
      const newFavorites = toggleFavorite(investmentId);
      saveFavorites(newFavorites);
      render();
    } else if (e.target.closest('[data-action="detail"]')) {
      const investment = state.investments.find(inv => inv.id === investmentId);
      if (investment) {
        openDetail(investment, state.favorites.includes(investmentId));
      }
    }
  });

  const detailModal = document.getElementById('detail-modal');
  detailModal.addEventListener('click', (e) => {
    if (e.target.closest('#detail-favorite-btn')) {
      const btn = e.target.closest('#detail-favorite-btn');
      const investmentId = btn.dataset.investmentId;
      const newFavorites = toggleFavorite(investmentId);
      saveFavorites(newFavorites);
      render();
    }
  });
}

function resetFilters() {
  searchInput.value = '';
  riskSelect.value = 'Todos';
  sortSelect.value = 'none';

  setState({
    filters: {
      search: '',
      riskLevel: 'Todos',
      sortBy: 'none',
    },
  });
  setState({ filtered: applyFilters() });
  render();
}

subscribe(render);

setupEventListeners();
init();