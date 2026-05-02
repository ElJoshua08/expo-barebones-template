import { useStopTimeEstimation } from '@/features/stops/hooks/use-stop-time-estimation';
import { useStopLines } from '@/features/nearby/hooks/use-stop-lines';
import { Favorite } from '@/features/favorites/store/favorites-store';
import { FavoriteButton } from '@/features/favorites/components/favorite-button';
import { useStops } from '@/features/stops/hooks/use-stops';
import { useTheme } from '@/hooks/use-theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { Ionicons } from '@expo/vector-icons';
import { Text, View, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLines } from '@/features/lines/hooks/use-lines';

export default function StopPage() {
  const { stopCode } = useLocalSearchParams<{ stopCode: string }>();
  const { stopCode: code } = useLocalSearchParams();
  const router = useRouter();
  const { stops } = useStops();
  const { lineInfos } = useStopLines(code!.toString());
  const { linesEstimations } = useStopTimeEstimation(code!.toString());
  const { lines } = useLines();
  const { getThemedValue } = useTheme();
  const insets = useSafeAreaInsets();

  const getLineStyle = (lineId: string) => {
    const lineNum = lineId.replace('L', '');
    return {
      backgroundColor: getThemedValue(`--line-l${lineNum}-bg` as any),
      borderColor: getThemedValue(`--line-l${lineNum}-border` as any),
      borderWidth: 1,
    };
  };

  const getLineTextStyle = (lineId: string) => {
    const lineNum = lineId.replace('L', '');
    return {
      color: getThemedValue(`--line-l${lineNum}-fg` as any),
    };
  };

  const stop = stops.find((s) => s.code === code);
  const favorite: Favorite = {
    type: 'stop',
    stopCode: code!.toString(),
    addedAt: Date.now(),
  };

  const getLineDestination = (lineId: string) => {
    const line = lines?.find((l) => l.id === lineId);
    if (!line || !stop) return undefined;
    const stopInLine = line.stops.find((s) => s.code === stop.code);
    if (!stopInLine) return undefined;
    const lastStop = line.stops[line.stops.length - 1];
    return lastStop?.name;
  };

  return (
    <View className="bg-background flex-1">
      <View className="w-full p-6" style={{ paddingTop: insets.top + 16 }}>
        <View className="flex-row items-center justify-between">
          <View className="flex-1 flex-row items-center">
            <Button unstyled onPress={() => router.back()} className="mr-2">
              <Ionicons
                name="chevron-back-outline"
                size={24}
                color={getThemedValue('--foreground')}
              />
            </Button>
            <Text className="text-foreground flex-1 text-3xl font-bold">
              {stop?.name || `Parada ${stopCode}`}
            </Text>
          </View>
          <FavoriteButton favorite={favorite} size="md" />
        </View>
        {stop && (
          <Text className="text-muted-foreground mt-1 text-sm">
            {stop.distance !== undefined
              ? stop.distance.toLocaleString('es-ES', { style: 'unit', unit: 'meter' })
              : stop.code}
          </Text>
        )}
      </View>

      <ScrollView className="flex-1 p-6" contentContainerClassName="gap-y-3">
        <Text className="text-foreground mb-4 text-xl font-semibold">Líneas</Text>
        {lineInfos.map((line) => {
          const lineEst = linesEstimations?.[line.id];
          const lineStyle = getLineStyle(line.id);
          const lineTextStyle = getLineTextStyle(line.id);
          return (
            <Button
              key={line.id}
              unstyled
              onPress={() =>
                router.push({ pathname: '/lines/[lineId]', params: { lineId: line.id } })
              }
              className="border-border bg-card rounded-lg border px-5 py-4">
              <View>
                <View className="flex-row items-start justify-between">
                  <View
                    style={lineStyle}
                    className="mr-3 aspect-square items-center justify-center rounded px-4 py-2">
                    <Text style={lineTextStyle} className="text-3xl font-bold">
                      {line.name}
                    </Text>
                  </View>
                  <FavoriteButton
                    favorite={{
                      type: 'line-at-stop',
                      stopCode: code!.toString(),
                      lineId: line.id,
                      addedAt: Date.now(),
                    }}
                    size="md"
                  />
                </View>
                <View className="mt-4 flex-row items-end justify-between">
                  <View className="flex-row items-center gap-x-2">
                    {getLineDestination(line.id) && (
                      <Text className="text-muted-foreground text-sm font-medium">
                        Destino: {getLineDestination(line.id)}
                      </Text>
                    )}
                  </View>
                  <View className="items-end">
                    {lineEst?.estimation !== undefined ? (
                      <View
                        style={{ backgroundColor: `${getThemedValue('--accent')}1A` }}
                        className="rounded-full px-3 py-1.5">
                        <Text
                          style={{ color: getThemedValue('--accent') }}
                          className="text-lg font-bold">
                          {lineEst.estimation <= 0 ? 'Llegando' : `${lineEst.estimation} min`}
                        </Text>
                      </View>
                    ) : (
                      <View
                        style={{ backgroundColor: `${getThemedValue('--destructive')}1A` }}
                        className="rounded-full px-3 py-1.5">
                        <Text
                          style={{ color: getThemedValue('--destructive') }}
                          className="text-xs font-medium">
                          {lineEst?.message || 'No hay buses'}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            </Button>
          );
        })}
      </ScrollView>
    </View>
  );
}
