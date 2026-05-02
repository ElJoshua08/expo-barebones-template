import { useStopLines } from '@/features/nearby/hooks/use-stop-lines';
import { useMultipleStopEstimations } from '@/features/stops/hooks/use-multiple-stop-time-estimations';
import { useTheme } from '@/hooks/use-theme';
import { FavoriteStop } from '@/features/favorites/store/favorites-store';
import { FavoriteButton } from './favorite-button';
import { Button } from '@/components/ui/button';
import { Stop } from '@/types/types';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Text, View } from 'react-native';

type FavoriteStopCardProps = {
  favorite: FavoriteStop;
  stop?: Stop;
};

export function FavoriteStopCard({ favorite, stop }: FavoriteStopCardProps) {
  const router = useRouter();
  const { getThemedValue } = useTheme();
  const { lineInfos } = useStopLines(favorite.stopCode);
  const estimations = useMultipleStopEstimations([favorite.stopCode]);
  const data = estimations[0]?.data as
    | { type: 'estimation'; value: number }
    | { type: 'message'; message: string }
    | undefined;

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

  if (!stop) return null;

  return (
    <Button
      unstyled
      onPress={() =>
        router.push({ pathname: '/stops/[stopCode]', params: { stopCode: stop.code } })
      }
      className="border-border bg-card rounded-lg border px-5 py-4">
      <View>
        <View className="flex-row items-start justify-between">
          <Text className="text-card-foreground flex-1 text-base font-medium">{stop.name}</Text>
          <FavoriteButton favorite={favorite} />
        </View>
        <View className="mt-4 flex-row items-end justify-between">
          <View className="flex-row items-center gap-x-2">
            {stop.distance !== undefined && (
              <View className="bg-muted rounded-full px-2.5 py-1">
                <Text className="text-muted-foreground text-xs">
                  {stop.distance.toLocaleString('es-ES', { style: 'unit', unit: 'meter' })}
                </Text>
              </View>
            )}
            {lineInfos.map((line) => (
              <View
                key={line.id}
                style={getLineStyle(line.id)}
                className="aspect-square items-center justify-center rounded px-2 py-0.5">
                <Text style={getLineTextStyle(line.id)} className="text-xs font-semibold">
                  {line.name}
                </Text>
              </View>
            ))}
          </View>
          <View className="items-end">
            {data?.type === 'estimation' ? (
              <View
                style={{ backgroundColor: `${getThemedValue('--accent')}1A` }}
                className="rounded-full px-3 py-1.5">
                <Text style={{ color: getThemedValue('--accent') }} className="text-lg font-bold">
                  {data.value <= 0 ? 'Llegando' : `${data.value} min`}
                </Text>
              </View>
            ) : (
              <View
                style={{ backgroundColor: `${getThemedValue('--destructive')}1A` }}
                className="rounded-full px-3 py-1.5">
                <Text
                  style={{ color: getThemedValue('--destructive') }}
                  className="text-xs font-medium">
                  No hay buses
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </Button>
  );
}
