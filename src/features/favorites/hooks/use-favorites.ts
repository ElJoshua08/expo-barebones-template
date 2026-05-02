import { useFavoritesStore } from '../store/favorites-store';
import { Favorite, FavoriteLineAtStop, FavoriteStop } from '../store/favorites-store';

export function useFavorites() {
  const favorites = useFavoritesStore((state) => state.favorites);
  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);
  const isFavorite = useFavoritesStore((state) => state.isFavorite);
  const getStopFavorites = useFavoritesStore((state) => state.getStopFavorites);
  const getLineAtStopFavorites = useFavoritesStore((state) => state.getLineAtStopFavorites);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    getStopFavorites,
    getLineAtStopFavorites,
  };
}

export function useIsFavorite(stopCode: string, lineId?: string) {
  return useFavoritesStore((state) => state.isFavorite(stopCode, lineId));
}

export function useToggleFavorite() {
  const isFavorite = useFavoritesStore((state) => state.isFavorite);
  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  return (favorite: Favorite) => {
    if (
      isFavorite(favorite.stopCode, favorite.type === 'line-at-stop' ? favorite.lineId : undefined)
    ) {
      removeFavorite(
        favorite.stopCode,
        favorite.type === 'line-at-stop' ? favorite.lineId : undefined
      );
    } else {
      addFavorite(favorite);
    }
  };
}
