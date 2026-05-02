import { useLines } from '@/features/lines/hooks/use-lines';
import { useMultipleStopEstimations } from '@/features/stops/hooks/use-multiple-stop-time-estimations';
import { useTheme } from '@/hooks/use-theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { Text, View, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMemo } from 'react';

export default function LinePage() {
  const { lineId } = useLocalSearchParams<{ lineId: string }>();
  const { lines, loading } = useLines();
  const { getThemedValue } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const line = lines?.find((l) => l.id === lineId);

  const lineNum = line?.id?.replace('L', '') || '1';
  const lineStyle = {
    backgroundColor: getThemedValue(`--line-l${lineNum}-bg` as any),
    borderColor: getThemedValue(`--line-l${lineNum}-border` as any),
    borderWidth: 1,
  };
  const lineTextStyle = {
    color: getThemedValue(`--line-l${lineNum}-fg` as any),
  };

  const stopCodes = useMemo(() => line?.stops?.map((s) => s.code) || [], [line]);
  const estimations = useMultipleStopEstimations(stopCodes);

  if (loading || !line) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-foreground">Cargando...</Text>
      </View>
    );
  }

  const getDestination = () => {
    const lastStop = line.stops[line.stops.length - 1];
    return lastStop?.name;
  };

  const formatEstimation = (mins: number) => {
    if (mins <= 0) return 'Llegando';
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hours}h ${remainingMins}min`;
  };

  return (
    <View className="bg-background flex-1">
      <View className="w-full p-6" style={{ paddingTop: insets.top + 16 }}>
        <View className="flex-row items-center">
          <Button unstyled onPress={() => router.back()} className="mr-2">
            <Text style={{ color: getThemedValue('--foreground') }} className="text-2xl">
              ←
            </Text>
          </Button>
          <View
            style={lineStyle}
            className="mr-3 aspect-square items-center justify-center rounded px-4 py-2">
            <Text style={lineTextStyle} className="text-3xl font-bold">
              {line.id}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-foreground text-3xl font-bold">{line.name}</Text>
            <Text className="text-muted-foreground mt-1 text-sm">Destino: {getDestination()}</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 p-6" contentContainerClassName="gap-y-3">
        <Text className="text-foreground mb-4 text-xl font-semibold">Paradas</Text>
        {line.stops.map((stop, index) => {
          const data = estimations[index]?.data as
            | { type: 'estimation'; value: number }
            | { type: 'message'; message: string }
            | undefined;

          const estimation = data?.type === 'estimation' ? data.value : undefined;

          return (
            <Button
              key={stop.code}
              unstyled
              onPress={() =>
                router.push({ pathname: '/stops/[stopCode]', params: { stopCode: stop.code } })
              }
              className="border-border bg-card rounded-lg border px-5 py-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-card-foreground text-base font-medium">{stop.name}</Text>
                  <Text className="text-muted-foreground mt-1 text-xs">
                    Parada {index + 1} de {line.stops.length}
                  </Text>
                </View>
                <View className="ml-4 items-end">
                  {data?.type === 'estimation' ? (
                    <View
                      style={{ backgroundColor: `${getThemedValue('--accent')}1A` }}
                      className="rounded-full px-3 py-1.5">
                      <Text
                        style={{ color: getThemedValue('--accent') }}
                        className="text-lg font-bold">
                        {formatEstimation(estimation!)}
                      </Text>
                    </View>
                  ) : (
                    <View
                      style={{ backgroundColor: `${getThemedValue('--destructive')}1A` }}
                      className="rounded-full px-3 py-1.5">
                      <Text
                        style={{ color: getThemedValue('--destructive') }}
                        className="text-xs font-medium">
                        {data?.type === 'message' ? data.message : 'No hay buses'}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </Button>
          );
        })}
      </ScrollView>
    </View>
  );
}
