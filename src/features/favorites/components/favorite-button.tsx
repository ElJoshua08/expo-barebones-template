import { useTheme } from '@/hooks/use-theme';
import { Favorite } from '@/features/favorites/store/favorites-store';
import { useFavoritesStore } from '../store/favorites-store';
import { useToggleFavorite } from '@/features/favorites/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import * as Haptics from 'expo-haptics';
import { Text } from 'react-native';

type FavoriteButtonProps = {
  favorite: Favorite;
  size?: 'sm' | 'md';
};

export function FavoriteButton({ favorite, size = 'md' }: FavoriteButtonProps) {
  const { getThemedValue } = useTheme();
  const toggleFavorite = useToggleFavorite();
  const isFav = useFavoritesStore((state) =>
    state.isFavorite(
      favorite.stopCode,
      favorite.type === 'line-at-stop' ? favorite.lineId : undefined
    )
  );

  const iconSize = size === 'sm' ? 16 : 20;

  return (
    <Button
      unstyled
      onPress={() => {
        Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Confirm);
        toggleFavorite(favorite);
      }}>
      <Text
        style={{
          color: isFav ? getThemedValue('--destructive') : getThemedValue('--muted-foreground'),
          fontSize: iconSize,
        }}>
        {isFav ? '★' : '☆'}
      </Text>
    </Button>
  );
}
