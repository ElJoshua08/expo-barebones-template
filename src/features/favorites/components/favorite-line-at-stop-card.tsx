import { useStopTimeEstimation } from '@/features/stops/hooks/use-stop-time-estimation';
import { useTheme } from '@/hooks/use-theme';
import { FavoriteLineAtStop } from '@/features/favorites/store/favorites-store';
import { FavoriteButton } from './favorite-button';
import { Button } from '@/components/ui/button';
import { useLines } from '@/features/lines/hooks/use-lines';
import { Stop } from '@/types/types';
import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

type FavoriteLineAtStopCardProps = {
  favorite: FavoriteLineAtStop;
  stop?: Stop;
};

export function FavoriteLineAtStopCard({ favorite, stop }: FavoriteLineAtStopCardProps) {
  const router = useRouter();
  const { getThemedValue } = useTheme();
  const { estimation, hasEstimation } = useStopTimeEstimation(favorite.stopCode);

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

  const formatEstimation = (mins: number) => {
    if (mins <= 0) return 'Llegando';
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hours}h ${remainingMins}min`;
  };

  const { lines } = useLines();

  const getDestination = () => {
    const line = lines?.find((l) => l.id === favorite.lineId);
    if (!line || !stop) return undefined;
    const lastStop = line.stops[line.stops.length - 1];
    return lastStop?.name;
  };

  const destination = getDestination();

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
          <View className="flex-1 flex-row items-start">
            <View
              style={getLineStyle(favorite.lineId)}
              className="mr-3 aspect-square items-center justify-center rounded px-4 py-2">
              <Text style={getLineTextStyle(favorite.lineId)} className="text-3xl font-bold">
                {favorite.lineId}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="text-card-foreground text-base font-medium">{stop.name}</Text>
              {destination && (
                <Text className="text-muted-foreground mt-0.5 text-sm font-medium">
                  Destino: {destination}
                </Text>
              )}
            </View>
          </View>
          <FavoriteButton favorite={favorite} size="md" />
        </View>
        <View className="mt-4 flex-row items-end justify-between">
          <View className="items-start">
            {hasEstimation && estimation !== undefined ? (
              <View
                style={{ backgroundColor: `${getThemedValue('--accent')}1A` }}
                className="rounded-full px-3 py-1.5">
                <Text style={{ color: getThemedValue('--accent') }} className="text-lg font-bold">
                  {estimation <= 0 ? 'Llegando' : `${estimation} min`}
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
          <View className="items-end"></View>
        </View>
      </View>
    </Button>
  );
}
