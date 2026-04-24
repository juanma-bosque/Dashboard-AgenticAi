const STORAGE_KEY = 'investmentFavorites';

export async function loadInvestments() {
  const response = await fetch('./src/data/investments.json');
  if (!response.ok) {
    throw new Error(`Error al cargar los datos: ${response.status}`);
  }
  return response.json();
}

export function saveFavorites(favoriteIds) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
}

export function loadFavorites() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function addFavorite(id) {
  const favorites = loadFavorites();
  if (!favorites.includes(id)) {
    favorites.push(id);
    saveFavorites(favorites);
  }
  return favorites;
}

export function removeFavorite(id) {
  const favorites = loadFavorites();
  const filtered = favorites.filter(fav => fav !== id);
  saveFavorites(filtered);
  return filtered;
}