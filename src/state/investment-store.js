const initialState = {
  investments: [],
  filtered: [],
  favorites: [],
  filters: {
    search: '',
    riskLevel: 'Todos',
    sortBy: 'none',
  },
  ui: {
    loading: true,
    error: null,
    detailId: null,
  },
};

let state = { ...initialState };
const subscribers = [];

export function getState() {
  return { ...state };
}

export function updateState(path, value) {
  const keys = path.split('.');
  let current = state;
  
  for (let i = 0; i < keys.length - 1; i++) {
    current = current[keys[i]];
  }
  
  current[keys[keys.length - 1]] = value;
  notifySubscribers();
}

export function setState(newState) {
  state = { ...state, ...newState };
  notifySubscribers();
}

export function subscribe(fn) {
  subscribers.push(fn);
  return () => {
    const index = subscribers.indexOf(fn);
    if (index > -1) subscribers.splice(index, 1);
  };
}

function notifySubscribers() {
  subscribers.forEach(fn => fn(state));
}

export function applyFilters() {
  let result = [...state.investments];

  if (state.filters.search.length >= 2) {
    const search = state.filters.search.toLowerCase();
    result = result.filter(inv =>
      inv.name.toLowerCase().includes(search) ||
      inv.symbol.toLowerCase().includes(search)
    );
  }

  if (state.filters.riskLevel !== 'Todos') {
    result = result.filter(inv => inv.riskLevel === state.filters.riskLevel);
  }

  switch (state.filters.sortBy) {
    case 'amount':
      result.sort((a, b) => b.investedAmount - a.investedAmount);
      break;
    case 'change':
      result.sort((a, b) => b.dailyChangePercent - a.dailyChangePercent);
      break;
  }

  return result;
}

export function toggleFavorite(id) {
  const favorites = state.favorites.includes(id)
    ? state.favorites.filter(fav => fav !== id)
    : [...state.favorites, id];
  
  updateState('favorites', favorites);
  return favorites;
}