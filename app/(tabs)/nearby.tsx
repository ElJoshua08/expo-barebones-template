import { NearbyStopCard } from '@/features/nearby/components/nearby-stop-card';
import { useMultipleStopEstimations } from '@/features/stops/hooks/use-multiple-stop-time-estimations';
import { useStops } from '@/features/stops/hooks/use-stops';
import { getDistanceBetweenPoints } from '@/features/stops/utils/get-distance';
import { Stop } from '@/types/types';
import * as Location from 'expo-location';
import { useEffect, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NearbyStops() {
  const insets = useSafeAreaInsets();
  const { stops, loading } = useStops();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [nearbyStops, setNearbyStops] = useState<Stop[]>([]);

  useEffect(() => {
    async function getCurrentLocation() {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permission not granted. ');
        return;
      }

      let location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
      setLocation(location);
    }

    getCurrentLocation();
  }, []);

  useEffect(() => {
    if (loading || !location) return;

    const nearestStops = stops
      .map((stop) => ({
        ...stop,
        distance: Math.floor(getDistanceBetweenPoints(location.coords, stop)),
      }))
      .sort((a, b) => a.distance - b.distance)
      .filter((_, idx) => idx < 10);

    setNearbyStops(nearestStops);
  }, [stops, location, loading]);

  const stopCodes = useMemo(() => nearbyStops.map((stop) => stop.code), [nearbyStops]);
  const estimations = useMultipleStopEstimations(stopCodes);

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
        className="w-full p-6"
        style={{
          paddingTop: insets.top + 16,
        }}>
        <Text className="text-foreground text-4xl font-medium">Paradas Cercanas</Text>
        <View className="flex-row items-center">
          <View className="bg-success mr-2 h-2 w-2 animate-pulse rounded-full" />
          <Text className="text-muted-foreground text-sm">Ubicacion Activa</Text>
        </View>
      </View>
      <ScrollView
        className="p-6"
        contentContainerClassName="gap-y-3"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => {
              setRefreshing(true);
              const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Low,
              });
              setLocation(location);
              setRefreshing(false);
            }}
            tintColor="#5C5CFF"
          />
        }>
        {nearbyStops.map((stop, index) => {
          const queryResult = estimations[index];
          const data = queryResult?.data as
            | { type: 'estimation'; value: number }
            | { type: 'message'; message: string }
            | undefined;

          return (
            <NearbyStopCard
              key={stop.code}
              stop={stop}
              estimation={data?.type === 'estimation' ? data.value : undefined}
              hasEstimation={data?.type === 'estimation'}
              message={data?.type === 'message' ? data.message : undefined}
            />
          );
        })}
      </ScrollView>
    </View>
  );
}
