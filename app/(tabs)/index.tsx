import { useStops } from '@/features/stops/hooks/use-stops';
import { useFavorites } from '@/features/favorites/hooks/use-favorites';
import { FavoriteStopCard } from '@/features/favorites/components/favorite-stop-card';
import { FavoriteLineAtStopCard } from '@/features/favorites/components/favorite-line-at-stop-card';
import { SearchStop } from '@/features/stops/components/search-stop';
import { useTheme } from '@/hooks/use-theme';
import { Button } from '@/components/ui/button';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';

type Tab = 'favorites' | 'lines';

export default function RootScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>('favorites');
  const { getThemedValue } = useTheme();
  const { getStopFavorites, getLineAtStopFavorites } = useFavorites();
  const { stops, loading } = useStops();

  const stopFavorites = getStopFavorites();
  const lineAtStopFavorites = getLineAtStopFavorites();

  const getStopByCode = (code: string) => stops.find((s) => s.code === code);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-foreground">Cargando...</Text>
      </View>
    );
  }

  return (
    <View className="bg-background flex-1">
      <View
        className="bg-secondary border-border w-full border-b pb-6 pl-6"
        style={{
          paddingTop: insets.top + 8,
        }}>
        <Text className="text-foreground text-4xl font-bold tracking-wider">
          <Text className="text-accent font-bold italic">Better </Text>TorreBus
        </Text>
        <Text className="text-muted-foreground text-sm">
          Simplemente va mejor que el original :)
        </Text>
      </View>
      <View className="p-4">
        <SearchStop />
      </View>
      <View className="flex-row gap-x-1 px-4">
        {(['favorites', 'lines'] as Tab[]).map((tab) => (
          <Button
            key={tab}
            unstyled
            onPress={() => setActiveTab(tab)}
            style={{
              backgroundColor: activeTab === tab ? getThemedValue('--accent') : 'transparent',
            }}
            className="rounded-md px-4 py-2">
            <Text
              style={{
                color:
                  activeTab === tab
                    ? getThemedValue('--accent-foreground')
                    : getThemedValue('--muted-foreground'),
              }}
              className="text-sm font-medium">
              {tab === 'favorites' ? 'Favoritos' : 'Líneas'}
            </Text>
          </Button>
        ))}
      </View>
      <View className="flex-1 p-4">
        {activeTab === 'favorites' && (
          <View className="gap-y-3">
            {stopFavorites.map((fav) => (
              <FavoriteStopCard
                key={fav.stopCode}
                favorite={fav}
                stop={getStopByCode(fav.stopCode)}
              />
            ))}
            {lineAtStopFavorites.map((fav) => (
              <FavoriteLineAtStopCard
                key={`${fav.stopCode}-${fav.lineId}`}
                favorite={fav}
                stop={getStopByCode(fav.stopCode)}
              />
            ))}
            {stopFavorites.length === 0 && lineAtStopFavorites.length === 0 && (
              <Text className="text-muted-foreground mt-8 text-center">
                No tienes favoritos aún
              </Text>
            )}
          </View>
        )}
        {activeTab === 'lines' && (
          <View>
            <Text className="text-muted-foreground">Líneas content coming soon</Text>
          </View>
        )}
      </View>
    </View>
  );
}
