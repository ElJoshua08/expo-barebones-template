import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type FavoriteType = 'stop' | 'line-at-stop';

export type FavoriteStop = {
  type: 'stop';
  stopCode: string;
  addedAt: number;
};

export type FavoriteLineAtStop = {
  type: 'line-at-stop';
  stopCode: string;
  lineId: string;
  addedAt: number;
};

export type Favorite = FavoriteStop | FavoriteLineAtStop;

type FavoritesStore = {
  favorites: Favorite[];
  addFavorite: (favorite: Favorite) => void;
  removeFavorite: (stopCode: string, lineId?: string) => void;
  isFavorite: (stopCode: string, lineId?: string) => boolean;
  getStopFavorites: () => FavoriteStop[];
  getLineAtStopFavorites: () => FavoriteLineAtStop[];
};

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (favorite) =>
        set((state) => ({
          favorites: [
            ...state.favorites.filter((f) => {
              if (f.type === 'stop' && favorite.type === 'stop') {
                return f.stopCode !== favorite.stopCode;
              }
              if (f.type === 'line-at-stop' && favorite.type === 'line-at-stop') {
                return !(f.stopCode === favorite.stopCode && f.lineId === favorite.lineId);
              }
              return true;
            }),
            favorite,
          ],
        })),
      removeFavorite: (stopCode, lineId) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => {
            if (lineId) {
              return !(f.type === 'line-at-stop' && f.stopCode === stopCode && f.lineId === lineId);
            }
            return !(f.type === 'stop' && f.stopCode === stopCode);
          }),
        })),
      isFavorite: (stopCode, lineId) => {
        const { favorites } = get();
        return favorites.some((f) => {
          if (lineId) {
            return f.type === 'line-at-stop' && f.stopCode === stopCode && f.lineId === lineId;
          }
          return f.type === 'stop' && f.stopCode === stopCode;
        });
      },
      getStopFavorites: () => {
        const { favorites } = get();
        return favorites.filter((f): f is FavoriteStop => f.type === 'stop');
      },
      getLineAtStopFavorites: () => {
        const { favorites } = get();
        return favorites.filter((f): f is FavoriteLineAtStop => f.type === 'line-at-stop');
      },
    }),
    {
      name: 'better-torrebus-favorites',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
